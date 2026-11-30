import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const S = window.DISC; // shared state, tweened by script.js
const canvas = document.getElementById('disc3d');

function fail() { document.documentElement.classList.add('no-webgl'); }

try {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  const DPR = Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.5 : 2);
  renderer.setPixelRatio(DPR);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), 0.04).texture;
  scene.environmentIntensity = 0.28;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 7);

  /* ---------- lights ---------- */
  scene.add(new THREE.HemisphereLight(0xffe7c4, 0x1a0d07, 0.35));
  const key = new THREE.DirectionalLight(0xffdcb0, 2.0);
  key.position.set(-3, 4, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xc9a35c, 3.2);
  rim.position.set(4, 2, -4);
  scene.add(rim);
  const rim2 = new THREE.DirectionalLight(0xe3c58a, 2.5);
  rim2.position.set(-4, -2, -3);
  scene.add(rim2);
  const glint = new THREE.PointLight(0xfff1d6, 2.5, 10, 2);
  glint.position.set(1.5, 1.6, 2.5);
  scene.add(glint);

  /* ---------- disc profile (concentric ripples, centre dome, thick rim) ---------- */
  const R = 1;
  const pts = [];
  const N = 260;
  const height = r => {
    const base = 0.16;
    const dome = 0.15 * Math.exp(-Math.pow(r / 0.13, 2));
    const t = Math.max(0, (r - 0.13) / 0.8);
    const rings = r > 0.13 && r < 0.93 ? 0.06 * Math.pow(Math.sin(Math.PI * t * 5.5), 2) * (1 - 0.2 * t) : 0;
    const lip = r > 0.9 ? 0.03 * Math.sin(Math.PI * Math.min(1, (r - 0.9) / 0.09)) : 0;
    return base + dome + rings + lip;
  };
  pts.push(new THREE.Vector2(0.0001, height(0)));
  for (let i = 1; i <= N; i++) { const r = (i / N) * 0.975 * R; pts.push(new THREE.Vector2(r, height(r))); }
  // rounded outer edge
  const eTop = height(0.975), cx = 0.975, cy = eTop * 0.5, rad = eTop * 0.5;
  for (let i = 0; i <= 16; i++) {
    const a = Math.PI / 2 - (i / 16) * Math.PI;
    pts.push(new THREE.Vector2(cx + Math.cos(a) * (R - cx), cy + Math.sin(a) * rad));
  }
  pts.push(new THREE.Vector2(0.0001, 0));

  const latheAPts = pts.slice().reverse();
  const choc = new THREE.MeshPhysicalMaterial({
    color: 0x2a1209, roughness: 0.42, metalness: 0.0,
    clearcoat: 0.3, clearcoatRoughness: 0.4,
    sheen: 0.35, sheenColor: new THREE.Color(0x6b3a1f), sheenRoughness: 0.5,
  });
  const snap = new THREE.MeshStandardMaterial({ color: 0x3a1d10, roughness: 0.9, side: THREE.DoubleSide });

  const capShape = new THREE.Shape(pts.map(p => new THREE.Vector2(p.x, p.y)));
  const capGeo = new THREE.ShapeGeometry(capShape, 1);

  function wedge(phiStart, phiLength) {
    const g = new THREE.Group();
    const segs = Math.max(8, Math.round(220 * phiLength / (Math.PI * 2)));
    const lathe = new THREE.LatheGeometry(latheAPts, segs, phiStart, phiLength);
    lathe.computeVertexNormals();
    g.add(new THREE.Mesh(lathe, choc));
    [phiStart, phiStart + phiLength].forEach(phi => {
      const cap = new THREE.Mesh(capGeo, snap);
      cap.rotation.y = phi - Math.PI / 2;
      g.add(cap);
    });
    return g;
  }

  // one serving = 1/3 disc (as printed on the pack)
  const PIECE = (Math.PI * 2) / 3;
  const pieceStart = Math.PI / 6;
  const body = wedge(pieceStart + PIECE, Math.PI * 2 - PIECE);
  const piece = wedge(pieceStart, PIECE);
  const mid = pieceStart + PIECE / 2;
  const outward = new THREE.Vector3(Math.sin(mid), 0, Math.cos(mid));

  const spinner = new THREE.Group();   // spins around its own axis
  spinner.add(body, piece);
  spinner.position.y = -0.09;
  const tilt = new THREE.Group();      // tilt toward camera
  tilt.add(spinner);
  const root = new THREE.Group();      // position / scale on screen
  root.add(tilt);
  scene.add(root);

  /* ---------- gold dust ---------- */
  const dustN = window.innerWidth < 700 ? 160 : 340;
  const dGeo = new THREE.BufferGeometry();
  const pos = new Float32Array(dustN * 3), seed = new Float32Array(dustN);
  for (let i = 0; i < dustN; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 12;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 4 - 1;
    seed[i] = Math.random();
  }
  dGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  dGeo.setAttribute('seed', new THREE.BufferAttribute(seed, 1));
  const dMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uPx: { value: DPR }, uAlpha: { value: 1 } },
    vertexShader: `attribute float seed; uniform float uTime; uniform float uPx; varying float vA;
      void main(){ vec3 p = position; p.y += mod(uTime*0.06*(0.4+seed) + seed*8.0, 8.0) - 4.0;
        p.x += sin(uTime*0.3 + seed*20.0)*0.15;
        vec4 mv = modelViewMatrix*vec4(p,1.0); gl_Position = projectionMatrix*mv;
        gl_PointSize = (2.0 + seed*4.0) * uPx * (5.0 / -mv.z);
        vA = 0.25 + 0.75*abs(sin(uTime*0.8 + seed*30.0)); }`,
    fragmentShader: `uniform float uAlpha; varying float vA; void main(){ float d = length(gl_PointCoord-0.5); if(d>0.5) discard;
        gl_FragColor = vec4(0.95,0.78,0.48, (1.0-d*2.0)*vA*0.55*uAlpha); }`,
  });
  scene.add(new THREE.Points(dGeo, dMat));

  /* ---------- resize ---------- */
  let W = 0, H = 0;
  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  /* ---------- loop ---------- */
  const rimTarget = new THREE.Color(0xc9a35c);
  const clock = new THREE.Clock();
  let spinAngle = 0, mx = 0, my = 0;
  window.addEventListener('pointermove', e => { S.mx = (e.clientX / W - 0.5) * 2; S.my = (e.clientY / H - 0.5) * 2; }, { passive: true });

  function frame() {
    requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    const op = +S.opacity;
    canvas.style.opacity = op;
    if (op < 0.01) return;

    const visH = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    const visW = visH * camera.aspect;
    const minSide = Math.min(visW, visH);
    root.position.set(S.x * visW / 2, S.y * visH / 2 + Math.sin(t * 0.9) * 0.04, 0);
    root.scale.setScalar(S.scale * minSide * 0.36);

    mx += ((S.mx || 0) - mx) * 0.05;
    my += ((S.my || 0) - my) * 0.05;
    tilt.rotation.set(S.tilt + my * 0.18, mx * 0.3, S.roll);
    spinAngle += dt * S.spin;
    spinner.rotation.y = spinAngle + S.turn;

    // break / place / melt
    const b = S.breakT, l = S.liftT, m = S.meltT;
    piece.position.copy(outward).multiplyScalar(b * 0.55 + l * 0.25);
    piece.position.y = b * 0.1 + l * 0.3;
    piece.rotation.set(0, 0, 0);
    piece.rotateOnAxis(new THREE.Vector3(Math.cos(mid), 0, -Math.sin(mid)), -b * 0.35 - l * 0.5);
    const ms = 1 - m * 0.92;
    piece.scale.set(ms, Math.max(0.05, 1 - m), ms);
    piece.visible = m < 0.98;

    rimTarget.set(S.rim);
    rim.color.lerp(rimTarget, 0.06);
    dMat.uniforms.uTime.value = t;
    dMat.uniforms.uAlpha.value = S.dust;
    renderer.render(scene, camera);
  }
  frame();
  document.documentElement.classList.add('webgl-ready');
} catch (e) {
  console.warn('WebGL disc unavailable', e);
  fail();
}
