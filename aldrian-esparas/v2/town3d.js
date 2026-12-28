// Version 2 look: the same town blocks, redrawn as a clean miniature with softened edges,
// a lighter palette and an open lake edge.
import { World, Person, T } from '../world.js';
import { PARTS, SIGNS, WATER } from '../town.js';

const L = {
  morning:   { top: '#c3daee', low: '#eef3f7', sun: '#fff0e0', power: 2.7, at: [-80, 74, 62], sky: '#eef4ff', ground: '#cfd6cf', fill: 1.8, water: '#7cc4d8' },
  afternoon: { top: '#a9d3f0', low: '#e6f0f7', sun: '#fff8ea', power: 3.1, at: [62, 96, 56], sky: '#eaf3ff', ground: '#c9d3c6', fill: 1.75, water: '#5fb9d6' },
  golden:    { top: '#f0b7a2', low: '#fbe3d4', sun: '#ffc79a', power: 3.2, at: [-96, 46, 60], sky: '#ffe9df', ground: '#cdb9ae', fill: 1.75, water: '#6aa9c4' },
  night:     { top: '#0a1230', low: '#1a2756', sun: '#a8c0ff', power: 1.05, at: [-50, 90, 70], sky: '#6f86d0', ground: '#2a335c', fill: 1.35, water: '#20386f', night: 1 },
  blackout:  { top: '#04081a', low: '#0a1130', sun: '#8ea9f0', power: 0.75, at: [-50, 90, 70], sky: '#475aa0', ground: '#141b3a', fill: 1.05, water: '#122150', night: 1, out: 1 },
};
const DAY = [[0, 'night'], [5.4, 'night'], [7, 'morning'], [10.5, 'afternoon'], [15, 'afternoon'], [18, 'golden'], [20.4, 'night'], [24, 'night']];

const HUE = {
  '#7fb069': '#b7d9a8', '#74a55f': '#acd19c', '#565d66': '#a3acbe', '#d9c9a5': '#f5eddf', '#d8cbb0': '#f3eee5', '#cbbb9b': '#e8e0d2', '#cfc7b6': '#f6f3ec', '#f3ead2': '#ffffff', '#7a5238': '#a27a60', '#b9b4a7': '#e2e4e8', '#a9a294': '#d5d8de',
  '#4f8a4b': '#62b58f', '#5d9b52': '#79c497', '#3f7a52': '#3f9684', '#478559': '#4fa893', '#6bab5e': '#8dd4a8', '#457f45': '#51a184', '#d98a3a': '#f5a9b8', '#e39d4d': '#fac3cd', '#c97a30': '#ec94a7', '#5c8f52': '#73bd96',
  '#e9dcc0': '#ffffff', '#d9a8a0': '#f9c9c1', '#a9c4b0': '#c6e6d9', '#f0cf8e': '#ffe2a6', '#b5c7d6': '#cbe0f5', '#e7b59a': '#fbd2ba', '#cfd8b8': '#e6eecd', '#f3e3cf': '#fff6e9', '#59666f': '#40548a', '#6b4a55': '#b0637a', '#54636b': '#56789b', '#7a5046': '#d27a66', '#4d5b68': '#4f6a9c', '#5d5148': '#94736b', '#3d6f78': '#3a979d',
  '#c8694f': '#f58667', '#b95c44': '#e87455', '#2f74b8': '#2456ff', '#dcc892': '#fbecc8', '#c9b27c': '#f0dbac', '#a9774d': '#d3a07a', '#b38257': '#dfb08a', '#8d5f3b': '#b3835f', '#2f3a44': '#3a4769', '#5b7f95': '#9cc3dc', '#f7f3e8': '#ffffff', '#e2614a': '#ff6f52', '#2a9d8f': '#2fb3a4', '#7d8f8a': '#5a72a8', '#4b5f61': '#3d5288', '#8f9a94': '#93a3c4', '#a9b3ac': '#aebcd9', '#4b6a66': '#45609a', '#557873': '#5270ad', '#d6cfbf': '#eceae4', '#b9745c': '#f0a78d',
};
const hue = c => HUE[c] || c;
export const EDGE = { x: 154, n: -126, s: 238 };

// A box with softened edges. The bevel stays the same width however the block is stretched.
function bevelled(size) {
  const pos = [], nor = [], ins = [], one = size || [1, 1, 1], b = size ? Math.min(0.09, Math.min(...size) * 0.2) : 0;
  const at = (c, a) => ({ p: c.map((s, i) => s * one[i] / 2 - (size && i !== a ? s * b : 0)), i: c.map((s, i) => (i === a ? 0 : -s)) });
  const tri = (A, B, C, n) => { const u = B.p.map((v, i) => v - A.p[i] + (B.i[i] - A.i[i]) * 0.1), w = C.p.map((v, i) => v - A.p[i] + (C.i[i] - A.i[i]) * 0.1); const cr = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; if (cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] < 0) [B, C] = [C, B]; for (const v of [A, B, C]) { pos.push(...v.p); nor.push(...n); ins.push(...v.i); } };
  const S = [-1, 1], mk = (a, s, b2, t, d, r) => { const c = []; c[a] = s; c[b2] = t; c[d] = r; return c; };
  for (const [a, x, y] of [[0, 1, 2], [1, 2, 0], [2, 0, 1]]) for (const s of S) { const n = [0, 0, 0]; n[a] = s; const q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([t, r]) => at(mk(a, s, x, t, y, r), a)); tri(q[0], q[1], q[2], n); tri(q[0], q[2], q[3], n); }
  for (const [a, x, d] of [[0, 1, 2], [1, 2, 0], [2, 0, 1]]) for (const s of S) for (const t of S) { const n = [0, 0, 0]; n[a] = s * Math.SQRT1_2; n[x] = t * Math.SQRT1_2; const c0 = mk(a, s, x, t, d, -1), c1 = mk(a, s, x, t, d, 1), q = [at(c0, a), at(c0, x), at(c1, x), at(c1, a)]; tri(q[0], q[1], q[2], n); tri(q[0], q[2], q[3], n); }
  for (const x of S) for (const y of S) for (const z of S) { const c = [x, y, z], k = 1 / Math.sqrt(3); tri(at(c, 0), at(c, 1), at(c, 2), [x * k, y * k, z * k]); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('inset', new T.Float32BufferAttribute(ins, 3)); return g;
}
function wedge() {
  const h = 0.5, n = Math.SQRT1_2, v = [], m = [], tri = (a, b, c, k) => { v.push(...a, ...b, ...c); for (let i = 0; i < 3; i++) m.push(...k); };
  const A = [-h, -h, -h], B = [h, -h, -h], C = [h, -h, h], D = [-h, -h, h], E = [-h, h, h], F = [h, h, h];
  tri(A, B, C, [0, -1, 0]); tri(A, C, D, [0, -1, 0]); tri(D, C, F, [0, 0, 1]); tri(D, F, E, [0, 0, 1]); tri(A, E, F, [0, n, -n]); tri(A, F, B, [0, n, -n]); tri(A, D, E, [-1, 0, 0]); tri(B, F, C, [1, 0, 0]);
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(m, 3)); return g;
}
const cut = { uEye: { value: new T.Vector3() }, uAim: { value: new T.Vector3() }, uCut: { value: 0 } };
// Softens the edges, and opens a hole in anything that stands between the camera and the player.
function patch(mat, bevel) {
  mat.customProgramCacheKey = () => (bevel ? 'b' : 'w');
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, cut);
    const sc = 'vec3 sc=vec3(1.);\n#ifdef USE_INSTANCING\nsc=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));\n#endif\n';
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;\n' + (bevel ? 'attribute vec3 inset;' : ''));
    if (bevel) s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', sc + 'vec3 objectNormal=normal*sc;').replace('#include <begin_vertex>', 'vec3 transformed=position+inset*min(.24,min(sc.x,min(sc.y,sc.z))*.22)/sc;');
    s.vertexShader = s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvec4 wq=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwq=instanceMatrix*wq;\n#endif\nvW=(modelMatrix*wq).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;uniform vec3 uEye;uniform vec3 uAim;uniform float uCut;')
      .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif(uCut>.01&&vW.y>2.9){vec3 ab=uAim-uEye;float t=dot(vW-uEye,ab)/dot(ab,ab);if(t>0.&&t<.95){float d=length(vW-uEye-ab*t);float k=smoothstep(uCut*1.25,uCut*.8,d)*smoothstep(.95,.88,t);vec2 g=mod(floor(gl_FragCoord.xy),4.);float th=mod(g.x*5.+g.y*7.+g.x*g.y*3.,16.)/16.;if(k>th+.03)discard;}}');
  };
  return mat;
}
const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };

export class Figure extends Person {
  setLook(l) {
    super.setLook(l); const skin = new T.MeshLambertMaterial({ color: l.skin }); const plane = new T.Mesh(new T.PlaneGeometry(1.24, 1.24), this.faceMat); plane.position.set(0, 0.78, 0.706);
    this.body.traverse(m => { if (!m.isMesh) return; const { width, height, depth } = m.geometry.parameters; m.geometry.dispose(); m.geometry = bevelled([width, height, depth]); if (Array.isArray(m.material)) m.material = skin; }); this.head.add(plane);
  }
}

export class Town extends World {
  constructor(canvas, opts) { super(canvas, opts); this.cam.far = 4600; this.scene.fog.near = 1500; this.scene.fog.far = 4000; this.wide(true); }
  mat(m) {
    if (this.mats[m]) return this.mats[m]; const b = m !== 'wedge';
    const glow = { window: '#ffd27a', lamp: '#ffd27a', bell: '#ffd27a', deep: '#ffd27a', deepown: '#7fa2ff' }[m];
    return (this.mats[m] = patch(new T.MeshLambertMaterial(glow ? { emissive: glow, emissiveIntensity: 0 } : {}), b));
  }
  build() {
    const box = bevelled(), wed = wedge(), groups = {}, add = p => (groups[p.k === 'w' ? 'wedge' : p.m || 'solid'] ||= []).push(p);
    for (const p of PARTS) {
      if (p.far) continue; let [x, y, z] = p.p, [w, h, d] = p.d;
      if (w > 300 || (d > 120 && h > 5)) { const x0 = Math.max(-EDGE.x, x - w / 2), x1 = Math.min(EDGE.x, x + w / 2), z0 = Math.max(EDGE.n, z - d / 2), z1 = Math.min(EDGE.s, z + d / 2); x = (x0 + x1) / 2; w = x1 - x0; z = (z0 + z1) / 2; d = z1 - z0; }
      else if (Math.abs(x) + (y < 1 ? w / 2 : 0) > EDGE.x - 2 || z - (y < 1 ? d / 2 : 0) < EDGE.n) { if (y < 1 && Math.abs(x) < 8) { const z1 = z + d / 2; z = (EDGE.n + z1) / 2; d = z1 - EDGE.n; } else continue; }
      add({ ...p, p: [x, y, z], d: [w, h, d], c: hue(p.c) });
    }
    const X = EDGE.x * 2, zs = 90.6, zl = EDGE.s; // the slab the town stands on
    add({ k: 'b', p: [0, -17, (EDGE.n + zs) / 2], d: [X, 20, zs - EDGE.n], r: 0, c: '#f3e9da' }); add({ k: 'b', p: [0, -29, (EDGE.n + zl) / 2], d: [X, 5, zl - EDGE.n], r: 0, c: '#d9cfc4' }); add({ k: 'b', p: [0, -25, (zs + zl) / 2], d: [X, 3.4, zl - zs], r: 0, c: '#8fa6cf' });
    const M = new T.Matrix4(), q = new T.Quaternion(), up = new T.Vector3(0, 1, 0), col = new T.Color(); this.solid = [];
    for (const [k, list] of Object.entries(groups)) {
      const mesh = new T.InstancedMesh(k === 'wedge' ? wed : box, this.mat(k), list.length); list.forEach((p, i) => { q.setFromAxisAngle(up, p.r * Math.PI / 180); M.compose(new T.Vector3(...p.p), q, new T.Vector3(...p.d)); mesh.setMatrixAt(i, M); mesh.setColorAt(i, col.set(p.c)); });
      mesh.castShadow = ['solid', 'wedge', 'bell'].includes(k); mesh.receiveShadow = true; mesh.frustumCulled = false; this.scene.add(mesh); this.solid.push(mesh);
    }
    this.signs = []; for (const s of SIGNS) {
      if (s.d[0] < 1) continue; const t = tex(Math.round(s.d[0] * 48), Math.round(s.d[1] * 48), (c, w, h) => { c.fillStyle = s.t === "PEARL'S" ? '#ffffff' : hue(s.bg); c.fillRect(0, 0, w, h); c.fillStyle = s.t === "PEARL'S" ? '#ff6f52' : s.c; c.textAlign = 'center'; c.textBaseline = 'middle'; const lines = s.d[0] < 4 && s.t.length > 9 ? [s.t.slice(0, 10), s.t.slice(11)] : [s.t]; let f = h / lines.length * 0.8; c.font = `800 ${f}px Gabarito,sans-serif`; f *= Math.min(1, w * 0.86 / Math.max(...lines.map(l => c.measureText(l).width))); c.font = `800 ${f}px Gabarito,sans-serif`; lines.forEach((l, i) => c.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * f * 1.05)); });
      const m = new T.Mesh(new T.PlaneGeometry(...s.d), new T.MeshLambertMaterial({ map: t, emissive: '#fff', emissiveMap: t, emissiveIntensity: 0 })); m.position.set(...s.p); m.rotation.y = s.r * Math.PI / 180; m.translateZ(0.06); this.scene.add(m); this.signs.push(m.material);
    }
    this.faceTex = tex(256, 256, () => {}); this.faceMat = new T.MeshLambertMaterial({ map: this.faceTex, emissive: '#fff', emissiveMap: this.faceTex, emissiveIntensity: 0 });
    for (const [x, z, r] of [[0, 5.3, 0], [5.3, 0, 90], [0, -5.3, 180], [-5.3, 0, 270]]) { const m = new T.Mesh(new T.PlaneGeometry(7.6, 7.6), this.faceMat); m.position.set(x, 36, z); m.rotation.y = r * Math.PI / 180; this.scene.add(m); }
    this.setClock(7, 0);
    this.sky = new T.Mesh(new T.SphereGeometry(1900, 24, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: { a: { value: new T.Color() }, b: { value: new T.Color() } }, vertexShader: 'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 a;uniform vec3 b;varying float h;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(.0,.6,h)),1.);\n#include <colorspace_fragment>\n}' })); this.sky.renderOrder = -2; this.scene.add(this.sky);
    const sp = []; for (let i = 0; i < 320; i++) { const a = Math.random() * 6.28, y = 0.06 + Math.random() * 0.94, k = Math.sqrt(1 - y * y); sp.push(Math.cos(a) * k * 1700, y * 1700, Math.sin(a) * k * 1700); }
    const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3)); this.stars = new T.Points(sg, new T.PointsMaterial({ color: '#dfe7ff', size: 2.4, sizeAttenuation: false, transparent: true, fog: false })); this.scene.add(this.stars);
    this.water = new T.Mesh(new T.BoxGeometry(X - 0.4, 21, zl - 87.6), new T.MeshLambertMaterial({ transparent: true, opacity: 0.93, depthWrite: false })); this.water.position.set(0, WATER.y - 10.5, (87.6 + zl) / 2); this.water.renderOrder = 2; this.scene.add(this.water);
    this.dash = new T.InstancedMesh(box, new T.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: 0.4 }), 1); this.dash.count = 0; this.dashes = []; // the parent moves these; ours are below
    this.glint = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), this.dash.material, 90); this.glint.renderOrder = 3; this.glint.frustumCulled = false; this.glints = Array.from({ length: 90 }, () => [-146 + Math.random() * 292, 96 + Math.random() * 138, 3 + Math.random() * 7, Math.random() * 6]); this.scene.add(this.glint);
    this.clouds = [[-120, 86, -70, 1], [96, 98, -96, 1.25], [-150, 74, 60, 0.9], [20, 112, -120, 1.1]].map(([x, y, z, s]) => { const g = new T.Group(), m = new T.MeshLambertMaterial({ color: '#fff', emissive: '#fff', emissiveIntensity: 0.12 }); for (const [a, b, c, w, h, d] of [[0, 0, 0, 34, 8, 15], [-7, 6, 0, 16, 8, 12], [8, 5, 2, 14, 6, 11]]) { const k = new T.Mesh(bevelled([w, h, d]), m); k.position.set(a, b, c); g.add(k); } g.position.set(x, y, z); g.scale.setScalar(s); g.userData = { x, m }; this.scene.add(g); return g; });
    this.marker = new T.Mesh(new T.OctahedronGeometry(0.95), new T.MeshBasicMaterial({ color: '#2456ff' })); this.marker.scale.y = 1.35; this.marker.visible = false; this.scene.add(this.marker);
  }
  setClock(h, m) {
    const c = this.faceTex.image.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, 256, 256); c.save(); c.translate(128, 128); c.fillStyle = '#10182b'; for (let i = 0; i < 12; i++) { c.save(); c.rotate(i * Math.PI / 6); c.fillRect(-4, -112, 8, i % 3 ? 12 : 26); c.restore(); }
    const hand = (a, l, w, k) => { c.save(); c.rotate(a); c.fillStyle = k; c.beginPath(); c.roundRect(-w / 2, -l, w, l + 14, 6); c.fill(); c.restore(); }; hand((h % 12 + m / 60) * Math.PI / 6, 60, 14, '#10182b'); hand(m * Math.PI / 30, 92, 9, '#2456ff'); c.restore(); this.faceTex.needsUpdate = true;
  }
  setLight(name, now) { this.goalL = L[name]; if (now || !this.cur) this.cur = this.blend(this.goalL, this.goalL, 1); this.apply(); }
  setHour(h, now) { h = ((h % 24) + 24) % 24; let i = DAY.findIndex(d => d[0] > h); i = i < 1 ? DAY.length - 1 : i; const [a, b] = [DAY[i - 1], DAY[i]], t = Math.max(0, Math.min(1, (h - a[0]) / (b[0] - a[0]))); this.goalL = this.blend(L[a[1]], L[b[1]], t); if (now) this.cur = this.goalL; this.setClock(Math.floor(h), Math.floor(h % 1 * 60 + 0.01)); }
  apply() { super.apply(); const c = this.cur; this.water.material.opacity = 0.95 - c.out * 0.6; if (this.clouds) for (const g of this.clouds) { g.userData.m.color.set('#ffffff').lerp(new T.Color('#5468a8'), c.night); g.userData.m.emissiveIntensity = 0.12 * (1 - c.night); } }
  setPeople(map, cast) { for (const [id, p] of Object.entries(this.people)) if (!map[id]) { this.scene.remove(p.root); delete this.people[id]; } for (const [id, at] of Object.entries(map)) { if (!this.people[id]) { this.people[id] = new Figure(cast[id]); this.scene.add(this.people[id].root); } this.people[id].home = at; this.people[id].place(...at); } }
  wide(on) { if (this.isWide === on) return; this.isWide = on; const c = this.sun.shadow.camera, r = on ? 240 : 62, small = matchMedia('(pointer: coarse)').matches; Object.assign(c, { left: -r, right: r, top: r, bottom: -r, near: -420, far: 460 }); c.updateProjectionMatrix(); this.sun.shadow.mapSize.setScalar(on && !small ? 4096 : 2048); this.sun.shadow.normalBias = on ? 0.5 : 0.2; this.sun.shadow.map?.dispose(); this.sun.shadow.map = null; }
  opening(aim, r) { cut.uEye.value.copy(this.cam.position); if (aim) cut.uAim.value.copy(aim); cut.uCut.value = r; }
  resize(w, h) { this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  tick(dt, focus) {
    super.tick(dt, focus); this.sky.position.copy(this.cam.position); this.stars.position.copy(this.cam.position); const m = new T.Matrix4(), q = new T.Quaternion(); this.glints.forEach((d, i) => { const x = ((d[0] + this.time * 1.5 + 146) % 292) - 146, k = Math.min(1, (146 - Math.abs(x)) / 10); m.compose(new T.Vector3(x, WATER.y + 0.1, d[1]), q, new T.Vector3(d[2] * k * (0.6 + 0.4 * Math.sin(this.time + d[3])) + 0.01, 0.05, 0.4)); this.glint.setMatrixAt(i, m); }); this.glint.instanceMatrix.needsUpdate = true;
    this.clouds.forEach((g, i) => (g.position.x = g.userData.x + Math.sin(this.time * 0.05 + i * 2) * 16));
  }
}
export { T };
