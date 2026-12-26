import * as THREE from 'three';
import { buildGuide } from './model.js';
/* Driver's-seat scene in metres. The guide sits on the plane between the driver's eye and the
   painted edge line, so the line-up on screen is true perspective, not a trick. */
const EYE = new THREE.Vector3(-0.38, 1.22, 0), LANE = 1.8;
const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(77);
const dashY = (x, z) => 0.925 - 0.035 * x * x - 0.5 * Math.pow(Math.max(0, z + 0.72), 1.6) - 0.35 * Math.pow(Math.max(0, -z - 1.16), 1.2)
  + 0.05 * Math.exp(-Math.pow((x + 0.38) / 0.2, 4)) * Math.exp(-Math.pow((z + 0.6) / 0.17, 4));
function noiseTex(size, base, spread, rep, dots) {
  const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d'), im = x.createImageData(size, size);
  for (let i = 0; i < im.data.length; i += 4) { const n = (rnd() - 0.5) * spread; im.data[i] = base[0] + n; im.data[i + 1] = base[1] + n; im.data[i + 2] = base[2] + n; im.data[i + 3] = 255; }
  x.putImageData(im, 0, 0);
  if (dots) for (let i = 0; i < dots; i++) { x.fillStyle = `rgba(30,32,36,${rnd() * 0.25})`; x.fillRect(rnd() * size, rnd() * size, 1 + rnd() * 3, 10 + rnd() * 60); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
export function createRoad(canvas, { pixelRatio = 1, preserve = false } = {}) {
  const R = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: preserve, powerPreference: 'high-performance' });
  R.setPixelRatio(pixelRatio); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  const sc = new THREE.Scene(), HAZE = 0xe6eff0;
  sc.fog = new THREE.Fog(HAZE, 60, 420);
  const cam = new THREE.PerspectiveCamera(50, 1, 0.05, 1600); cam.position.copy(EYE);
  // sky
  sc.add(new THREE.Mesh(new THREE.SphereGeometry(1200, 32, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 p;void main(){float h=clamp(p.y*1.9,0.,1.);vec3 a=vec3(.905,.94,.935),b=vec3(.60,.83,.93),c=vec3(.40,.72,.90);
      vec3 k=mix(mix(a,b,smoothstep(0.,.38,h)),c,smoothstep(.35,1.,h));gl_FragColor=vec4(k,1.);}` })));
  sc.add(new THREE.HemisphereLight(0xdff1fb, 0xe3bd98, 2.1));
  const sun = new THREE.DirectionalLight(0xfff1dc, 2.9); sun.position.set(3.2, 5.5, -2.6); sun.target.position.set(0, 0.9, -1); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -1.3, right: 1.3, top: 1, bottom: -1, near: 1, far: 12 }); sun.shadow.radius = 5; sun.shadow.bias = -0.0004;
  sc.add(sun, sun.target);
  const W = new THREE.Group(); sc.add(W);
  const flat = c => new THREE.MeshLambertMaterial({ color: c, flatShading: true });
  const plane = (w, l, m, x, y, z) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, l), m); p.rotation.x = -Math.PI / 2; p.position.set(x, y, z); W.add(p); return p; };
  plane(1400, 1000, new THREE.MeshLambertMaterial({ color: 0xdda673 }), 0, -0.06, -480);
  const sand = noiseTex(256, [222, 170, 120], 22, [3, 80]); [-15.6, 12].forEach(x => plane(18, 480, new THREE.MeshLambertMaterial({ map: sand }), x, -0.03, -230));
  const asph = noiseTex(512, [104, 107, 112], 34, [2, 80], 260);
  plane(9.9, 480, new THREE.MeshLambertMaterial({ map: asph }), -1.8, 0, -230);
  const paint = new THREE.MeshBasicMaterial({ color: 0xffffff }), yellow = new THREE.MeshBasicMaterial({ color: 0xffc21f });
  plane(0.15, 480, paint, LANE, 0.012, -230); plane(0.15, 480, paint, -LANE * 3, 0.012, -230);
  const N = 32, M = new THREE.Object3D();
  const inst = (geo, mat, n) => { const i = new THREE.InstancedMesh(geo, mat, n); i.frustumCulled = false; W.add(i); return i; };
  const dg = new THREE.PlaneGeometry(0.15, 4); dg.rotateX(-Math.PI / 2); const dashes = inst(dg, yellow, N);
  for (let i = 0; i < N; i++) { M.position.set(-LANE, 0.012, 4 - i * 12); M.updateMatrix(); dashes.setMatrixAt(i, M.matrix); }
  // reflector posts
  const pg = new THREE.BoxGeometry(0.1, 1, 0.05); pg.translate(0, 0.5, 0); const posts = inst(pg, flat(0xf7f7f4), 20);
  const cg = new THREE.BoxGeometry(0.11, 0.16, 0.06); cg.translate(0, 0.84, 0); const caps = inst(cg, flat(0xff5314), 20);
  for (let i = 0; i < 20; i++) { M.position.set(i % 2 ? 4.4 : -8, 0, -6 - Math.floor(i / 2) * 36); M.updateMatrix(); posts.setMatrixAt(i, M.matrix); caps.setMatrixAt(i, M.matrix); }
  // utility poles
  const poleG = new THREE.CylinderGeometry(0.09, 0.13, 8, 7); poleG.translate(0, 4, 0); const poles = inst(poleG, flat(0x8a6047), 9);
  const armG = new THREE.BoxGeometry(2, 0.12, 0.12); armG.translate(0, 7.2, 0); const arms = inst(armG, flat(0x8a6047), 9);
  for (let i = 0; i < 9; i++) { M.position.set(13, 0, -10 - i * 40); M.updateMatrix(); poles.setMatrixAt(i, M.matrix); arms.setMatrixAt(i, M.matrix); }
  // sagebrush
  const sg = new THREE.IcosahedronGeometry(0.5, 1), sp = sg.attributes.position; for (let i = 0; i < sp.count; i++) sp.setY(i, Math.max(-0.1, sp.getY(i) * 0.8));
  sg.computeVertexNormals();
  const NS = 260, sage = inst(sg, flat(0xffffff), NS), col = new THREE.Color(), pal = [0x8d9a63, 0xa3a86f, 0x73834f, 0xc09a55];
  for (let i = 0; i < NS; i++) { const side = rnd() > 0.45 ? 1 : -1, off = Math.pow(rnd(), 1.7) * 60, k = 0.5 + rnd() * 1.4; M.position.set(side > 0 ? 5.2 + off : -9 - off, 0, -rnd() * 360 + 4); M.scale.set(k, k * (0.6 + rnd() * 0.5), k); M.rotation.y = rnd() * 6; M.updateMatrix(); sage.setMatrixAt(i, M.matrix); sage.setColorAt(i, col.setHex(pal[(rnd() * 4) | 0])); }
  M.scale.setScalar(1); M.rotation.y = 0;
  // mesas: stacked, hazier with distance
  const mesa = (x, z, w, h, d, c1, c2) => { const g = new THREE.Group(); let y = 0; [[1.25, 0.38, c2], [0.86, 0.5, c1], [0.8, 0.12, c2]].forEach(([k, hh, c], i) => { const geo = new THREE.CylinderGeometry(w * k * (i ? 0.95 : 0.7), w * k, h * hh, 15, 1), p = geo.attributes.position;
      for (let j = 0; j < p.count; j++) { const a = Math.atan2(p.getZ(j), p.getX(j)), n = 1 + 0.09 * Math.sin(a * 5 + x) + 0.06 * Math.sin(a * 11 + z); p.setX(j, p.getX(j) * n); p.setZ(j, p.getZ(j) * n * d); } geo.computeVertexNormals();
      const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: c, flatShading: true, fog: false })); m.position.y = y + h * hh / 2; y += h * hh; g.add(m); }); g.position.set(x, -1, z); sc.add(g); };
  mesa(150, -430, 62, 74, 0.6, 0xc96b45, 0xd98a5c); mesa(265, -470, 74, 98, 0.6, 0xc4633f, 0xd68457); mesa(-190, -520, 80, 62, 0.6, 0xd0805c, 0xdf9c74);
  mesa(48, -760, 60, 58, 0.6, 0xdb9f82, 0xe4b295); mesa(-60, -860, 90, 46, 0.5, 0xe1b39c, 0xe8c3ae); mesa(-330, -640, 110, 84, 0.6, 0xd88f6e, 0xe2a584); mesa(420, -640, 120, 90, 0.6, 0xd58a68, 0xe0a07d);
  // cabin
  const cab = new THREE.Group(); sc.add(cab);
  const G = new THREE.PlaneGeometry(2.6, 0.95, 160, 150); G.rotateX(-Math.PI / 2); const p = G.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i) - 0.79; p.setZ(i, z + 0.07 * x * x); p.setY(i, dashY(x, z)); } G.computeVertexNormals();
  // darker band where the dash meets the glass, plus a defroster slot
  const vc = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const zz = p.getZ(i) - 0.07 * p.getX(i) ** 2, k = zz < -1.215 ? 0.25 : (Math.abs(zz + 1.165) < 0.012 && Math.abs(p.getX(i)) < 0.85 ? 0.12 : 1); vc.set([k, k, k], i * 3); } G.setAttribute('color', new THREE.BufferAttribute(vc, 3));
  const grain = noiseTex(256, [128, 128, 128], 120, [16, 7]); grain.colorSpace = THREE.NoColorSpace;
  const dash = new THREE.Mesh(G, new THREE.MeshStandardMaterial({ color: 0x3b3f45, vertexColors: true, roughness: 0.82, bumpMap: grain, bumpScale: 0.5, side: THREE.DoubleSide })); dash.receiveShadow = dash.castShadow = true; cab.add(dash);
  const wheel = new THREE.Group(), wm = new THREE.MeshStandardMaterial({ color: 0x1f2124, roughness: 0.6 });
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.0155, 18, 80), wm); rim.castShadow = true;
  const tick = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.0161, 18, 8, 0.12), new THREE.MeshStandardMaterial({ color: 0xff5314, roughness: 0.6 })); tick.rotation.z = Math.PI / 2 - 0.06; wheel.add(rim, tick);
  wheel.position.set(EYE.x, 0.79, -0.5); const tilt = new THREE.Group(); tilt.position.copy(wheel.position); wheel.position.set(0, 0, 0); tilt.rotation.x = -0.38; tilt.add(wheel); cab.add(tilt);
  const guide = buildGuide(), K = 0.0185; guide.scale.setScalar(K); const gz = -1.02;
  let gx = 0; for (let i = 0; i < 6; i++) { const top = dashY(gx, gz) + 1.3 * K; gx = EYE.x + (LANE - EYE.x) / EYE.y * (EYE.y - top); }
  guide.position.set(gx, dashY(gx, gz) + 0.001, gz); cab.add(guide);
  const v = new THREE.Vector3(), view = { vx: 0.5, vy: 0.55, f: 0.9, w: 1, h: 1, free: false };
  const api = {
    guide, cam, THREE, scene: sc, renderer: R,
    layout(w, h, o) { Object.assign(view, { w, h }, o); R.setSize(w, h, false); cam.aspect = w / h; cam.fov = 2 * Math.atan(0.5 / view.f) * 180 / Math.PI; cam.updateProjectionMatrix();
      if (!view.free) { const e = cam.projectionMatrix.elements; e[8] = 1 - 2 * view.vx; e[9] = 2 * view.vy - 1; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); } },
    frame({ d = 0, travel = 0, steer = 0 }) {
      W.position.x = -d; const wrap = l => travel % l;
      dashes.position.z = wrap(12); posts.position.z = caps.position.z = wrap(36); poles.position.z = arms.position.z = wrap(40);
      asph.offset.y = (travel / 6) % 1; sand.offset.y = (travel / 6) % 1;
      sage.position.z = travel % 360 ; api.wrapSage(travel);
      wheel.rotation.z = -steer; if (!view.free) cam.rotation.z = -steer * 0.006;
      R.render(sc, cam);
    },
    wrapSage() {},
    guidePoint() { v.set(gx, guide.position.y + 0.02, gz - 0.09).project(cam); return [(v.x + 1) / 2 * view.w, (1 - v.y) / 2 * view.h]; }
  };
  // second copy of the sagebrush so the loop has no gap
  const sage2 = sage.clone(); sage2.instanceMatrix = sage.instanceMatrix; sage2.instanceColor = sage.instanceColor; W.add(sage2);
  api.wrapSage = t => { sage2.position.z = t % 360 - 360; };
  return api;
}
