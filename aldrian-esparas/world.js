// Draws the town and its people with three.js.
import * as T from './lib/three.module.min.js';
import { PARTS, SIGNS, LAMPS, WALLS, BLOCKERS, WATER, floorAt } from './town.js';

const LIGHT = {
  afternoon: { top: '#4fa3cc', low: '#f6e7c4', sun: '#fff1d2', power: 3.3, at: [70, 90, 60], sky: '#d5ecf2', ground: '#93a878', fill: 1.9, water: '#4fa3ad' },
  morning:   { top: '#79bcd8', low: '#fde5d0', sun: '#ffeedd', power: 3.1, at: [-70, 70, 70], sky: '#dceaf2', ground: '#93a878', fill: 1.95, water: '#66b0b8' },
  golden:    { top: '#5d97bd', low: '#ffc78a', sun: '#ffc988', power: 3.4, at: [-90, 52, 70], sky: '#e8dccf', ground: '#9c9468', fill: 1.7, water: '#5a98a0' },
  night:     { top: '#08182a', low: '#27506a', sun: '#a9c9f2', power: 0.75, at: [-50, 90, 70], sky: '#46698f', ground: '#22323a', fill: 1.4, water: '#123447', night: 1 },
  blackout:  { top: '#030a14', low: '#0f2a3a', sun: '#8fb3e0', power: 0.8, at: [-50, 90, 70], sky: '#2d4a68', ground: '#101a20', fill: 1.5, water: '#0a2432', night: 1, out: 1 },
};
const rad = d => d * Math.PI / 180;

function wedgeGeo() {
  const g = new T.BufferGeometry(), h = 0.5, n = 1 / Math.SQRT2;
  const v = [], m = [];
  const tri = (a, b, c, k) => { v.push(...a, ...b, ...c); for (let i = 0; i < 3; i++) m.push(...k); };
  const A = [-h, -h, -h], B = [h, -h, -h], Cc = [h, -h, h], D = [-h, -h, h], E = [-h, h, h], F = [h, h, h];
  tri(A, B, Cc, [0, -1, 0]); tri(A, Cc, D, [0, -1, 0]); tri(D, Cc, F, [0, 0, 1]); tri(D, F, E, [0, 0, 1]);
  tri(A, E, F, [0, n, -n]); tri(A, F, B, [0, n, -n]); tri(A, D, E, [-1, 0, 0]); tri(B, F, Cc, [1, 0, 0]);
  g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(m, 3)); return g;
}
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; }

export class Person {
  constructor(look) {
    this.root = new T.Group(); this.body = new T.Group(); this.root.add(this.body); this.t = Math.random() * 6; this.speed = 0; this.setLook(look);
  }
  setLook(l) {
    this.look = l; this.body.clear(); this.body.scale.setScalar(l.h || 1);
    const mat = c => new T.MeshLambertMaterial({ color: c });
    const skin = mat(l.skin), shirt = mat(l.shirt), pants = mat(l.pants), hair = mat(l.hair), shoe = mat('#f4efe2');
    const add = (par, w, h, d, x, y, z, m) => { const b = new T.Mesh(new T.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = true; par.add(b); return b; };
    const limb = (x, y) => { const g = new T.Group(); g.position.set(x, y, 0); this.body.add(g); return g; };
    this.legL = limb(-0.52, 2); this.legR = limb(0.52, 2);
    for (const g of [this.legL, this.legR]) { add(g, 0.98, 1.6, 0.98, 0, -0.8, 0, pants); add(g, 1.02, 0.42, 1.2, 0, -1.8, 0.1, shoe); }
    add(this.body, 2.06, 2, 1.04, 0, 3, 0, shirt); add(this.body, 0.9, 0.12, 1.08, 0, 3.96, 0.02, skin);
    this.armL = limb(-1.52, 3.85); this.armR = limb(1.52, 3.85);
    for (const g of [this.armL, this.armR]) { add(g, 0.94, 1.15, 0.98, 0, -0.45, 0, shirt); add(g, 0.86, 0.85, 0.9, 0, -1.42, 0, skin); }
    this.head = new T.Group(); this.head.position.y = 4; this.body.add(this.head);
    this.faces = [0, 1].map(sad => canvasTex(128, 128, (c) => {
      c.fillStyle = l.skin; c.fillRect(0, 0, 128, 128);
      c.fillStyle = '#20181a'; for (const x of [38, 80]) { c.beginPath(); c.roundRect(x, 50, 11, 22, 5); c.fill(); }
      c.fillStyle = '#fff'; c.fillRect(44, 53, 4, 6); c.fillRect(86, 53, 4, 6);
      c.strokeStyle = l.hair; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(34, 41); c.lineTo(50, 39); c.moveTo(78, 39); c.lineTo(94, 41); c.stroke();
      c.strokeStyle = '#20181a'; c.lineWidth = 4.5; c.beginPath(); sad ? (c.moveTo(54, 93), c.lineTo(74, 93)) : c.arc(64, 80, 15, 0.35, Math.PI - 0.35); c.stroke();
      c.fillStyle = 'rgba(226,97,74,.28)'; c.beginPath(); c.arc(27, 84, 9, 0, 7); c.arc(101, 84, 9, 0, 7); c.fill();
    }));
    const fm = this.faceMat = new T.MeshLambertMaterial({ map: this.faces[this.serious ? 1 : 0] });
    const head = new T.Mesh(new T.BoxGeometry(1.5, 1.5, 1.4), [skin, skin, skin, skin, fm, skin]); head.position.y = 0.78; head.castShadow = true; this.head.add(head);
    const H = (...a) => add(this.head, ...a, hair);
    H(1.66, 0.42, 1.56, 0, 1.58, -0.02); H(1.66, 1.1, 0.4, 0, 1.0, -0.62);
    for (const s of [-1, 1]) H(0.16, 0.7, 0.9, s * 0.78, 1.24, -0.28);
    const st = l.hairStyle;
    if (st === 'long') { H(1.7, 1.9, 0.4, 0, 0.35, -0.68); for (const s of [-1, 1]) H(0.24, 1.5, 0.5, s * 0.82, 0.55, -0.45); H(1.0, 0.24, 0.2, -0.28, 1.36, 0.74); }
    if (st === 'puffs') for (const s of [-1, 1]) { H(0.8, 1.05, 0.95, s * 1.28, 0.92, -0.32); add(this.head, 0.22, 0.4, 0.4, s * 0.86, 1.08, -0.3, mat('#f2b52b')); }
    if (st === 'quiff') { H(1.4, 0.5, 0.6, 0.05, 1.92, 0.42); H(1.2, 0.3, 0.7, 0, 1.86, -0.1); }
    if (st === 'bun') { H(0.8, 0.75, 0.8, 0, 2.05, -0.35); add(this.body, 1.5, 2.2, 0.1, 0, 2.3, 0.58, mat('#fff8e6')); }
    if (st === 'short') { H(1.5, 0.22, 0.2, 0, 1.38, 0.72); H(0.5, 0.24, 0.6, 0.3, 1.86, 0.1); }
    if (st === 'curly') for (const [x, y, z] of [[-.5, 1.9, .3], [.1, 2.0, .4], [.6, 1.85, .2], [-.3, 2, -.3], [.4, 2, -.4], [-.85, 1.4, -.1], [.85, 1.4, -.1]]) H(0.7, 0.6, 0.7, x, y, z);
    if (l.torch) { add(this.armR, 0.4, 0.4, 1.3, 0, -1.7, 0.6, mat('#2f3a44')); }
  }
  mood(serious) { this.serious = serious; this.faceMat.map = this.faces[serious ? 1 : 0]; }
  place(x, z, deg) { this.root.position.set(x, floorAt(x, z), z); this.root.rotation.y = rad(deg); this.want = rad(deg); }
  face(x, z) { this.want = Math.atan2(x - this.root.position.x, z - this.root.position.z); }
  tick(dt) {
    this.t += dt; let d = (this.want ?? this.root.rotation.y) - this.root.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); this.root.rotation.y += d * Math.min(1, dt * 10);
    const w = this.speed > 0.5, sw = w ? Math.sin(this.t * 11) * 0.75 : 0, k = Math.min(1, dt * 14);
    this.legL.rotation.x += (sw - this.legL.rotation.x) * k; this.legR.rotation.x += (-sw - this.legR.rotation.x) * k;
    const talk = this.talking ? Math.sin(this.t * 5) * 0.25 - 0.45 : 0;
    this.armL.rotation.x += (-sw - this.armL.rotation.x) * k; this.armR.rotation.x += ((w ? sw : talk) - this.armR.rotation.x) * k;
    this.body.position.y = w ? Math.abs(Math.sin(this.t * 11)) * 0.18 : 0; this.head.rotation.z = this.talking ? Math.sin(this.t * 3.2) * 0.06 : 0; this.head.position.y = 4 + (w ? 0 : Math.sin(this.t * 2) * 0.03);
  }
}

export class World {
  constructor(canvas, opts = {}) {
    this.r = new T.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: !!opts.keep });
    this.r.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75)); this.r.shadowMap.enabled = true; this.r.shadowMap.type = T.PCFSoftShadowMap;
    this.scene = new T.Scene(); this.scene.fog = new T.Fog('#ffffff', 130, 460);
    this.cam = new T.PerspectiveCamera(50, 1, 0.5, 900);
    this.hemi = new T.HemisphereLight(); this.sun = new T.DirectionalLight(); this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048);
    Object.assign(this.sun.shadow.camera, { left: -75, right: 75, top: 75, bottom: -75, near: 1, far: 320 }); this.sun.shadow.bias = -0.0006; this.sun.shadow.normalBias = 0.25;
    this.scene.add(this.hemi, this.sun, this.sun.target);
    this.pool = Array.from({ length: 5 }, () => { const l = new T.PointLight('#ffc766', 0, 46, 1.4); this.scene.add(l); return l; });
    this.mats = {}; this.people = {}; this.build(); this.setLight('afternoon', true); this.time = 0;
  }
  mat(m) {
    if (this.mats[m]) return this.mats[m];
    const o = m === 'solid' ? new T.MeshLambertMaterial() : new T.MeshLambertMaterial({ emissive: m === 'bell' ? '#ffcf6b' : '#ffc860', emissiveIntensity: 0 });
    if (m === 'far') o.fog = true; return (this.mats[m] = o);
  }
  build() {
    const groups = {}, geo = { b: new T.BoxGeometry(1, 1, 1), w: wedgeGeo() };
    for (const p of PARTS) (groups[p.k + (p.m || 'solid')] ||= []).push(p);
    const M = new T.Matrix4(), q = new T.Quaternion(), up = new T.Vector3(0, 1, 0), col = new T.Color();
    for (const list of Object.values(groups)) {
      const kind = list[0].m || 'solid', mesh = new T.InstancedMesh(geo[list[0].k], this.mat(kind), list.length);
      list.forEach((p, i) => { q.setFromAxisAngle(up, rad(p.r)); M.compose(new T.Vector3(...p.p), q, new T.Vector3(...p.d)); mesh.setMatrixAt(i, M); mesh.setColorAt(i, col.set(p.c)); });
      mesh.castShadow = kind === 'solid' || kind === 'bell'; mesh.receiveShadow = true; mesh.frustumCulled = false; this.scene.add(mesh);
    }
    for (const s of SIGNS) {
      if (s.d[0] < 1) continue;
      const tex = canvasTex(Math.round(s.d[0] * 48), Math.round(s.d[1] * 48), (c, w, h) => {
        c.fillStyle = s.bg; c.fillRect(0, 0, w, h); c.fillStyle = s.c; c.textAlign = 'center'; c.textBaseline = 'middle';
        const lines = s.d[0] < 4 && s.t.length > 6 ? s.t.split(' ').reduce((a, x) => { const l = a[a.length - 1]; if (l && (l + x).length < 8) a[a.length - 1] = l + ' ' + x; else a.push(x); return a; }, []) : [s.t];
        let f = h / lines.length * 0.86; c.font = `${f}px Lilita, sans-serif`; const widest = Math.max(...lines.map(l => c.measureText(l).width)); f *= Math.min(1, w * 0.88 / widest); c.font = `${f}px Lilita, sans-serif`;
        lines.forEach((l, i) => c.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * f * 1.05));
      });
      const m = new T.Mesh(new T.PlaneGeometry(...s.d), new T.MeshLambertMaterial({ map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0 })); m.position.set(...s.p); m.rotation.y = rad(s.r); this.scene.add(m); (this.signs ||= []).push(m.material);
    }
    this.faceTex = canvasTex(256, 256, () => {}); this.faceMat = new T.MeshLambertMaterial({ map: this.faceTex, emissive: '#fff', emissiveMap: this.faceTex, emissiveIntensity: 0 });
    for (const [x, z, r] of [[0, 5.3, 0], [5.3, 0, 90], [0, -5.3, 180], [-5.3, 0, 270]]) { const m = new T.Mesh(new T.PlaneGeometry(8, 8), this.faceMat); m.position.set(x, 36, z); m.rotation.y = rad(r); this.scene.add(m); }
    this.setClock(16, 40);
    // sky, stars, water
    this.sky = new T.Mesh(new T.SphereGeometry(600, 24, 16), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { a: { value: new T.Color() }, b: { value: new T.Color() } },
      vertexShader: 'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 a;uniform vec3 b;varying float h;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(-.02,.42,h)),1.);\n#include <colorspace_fragment>\n}' }));
    this.sky.renderOrder = -2; this.scene.add(this.sky);
    const sp = []; for (let i = 0; i < 420; i++) { const a = Math.random() * 6.28, y = 0.12 + Math.random() * 0.88, k = Math.sqrt(1 - y * y); sp.push(Math.cos(a) * k * 520, y * 520, Math.sin(a) * k * 520); }
    const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3)); this.stars = new T.Points(sg, new T.PointsMaterial({ color: '#fff3d0', size: 2.2, sizeAttenuation: false, transparent: true, fog: false })); this.scene.add(this.stars);
    this.water = new T.Mesh(new T.PlaneGeometry(WATER.w, WATER.d), new T.MeshLambertMaterial({ transparent: true, opacity: 0.92, depthWrite: false })); this.water.rotation.x = -Math.PI / 2; this.water.position.set(0, WATER.y, WATER.z); this.water.renderOrder = 2; this.scene.add(this.water);
    this.dash = new T.InstancedMesh(geo.b, new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.35 }), 150); this.dash.renderOrder = 3; this.dash.frustumCulled = false; this.dashes = Array.from({ length: 150 }, () => [-190 + Math.random() * 380, 94 + Math.random() * 190, 2 + Math.random() * 7, Math.random() * 6]); this.scene.add(this.dash);
    const mk = new T.MeshBasicMaterial({ color: '#ffc93c', fog: false }); this.marker = new T.Mesh(new T.ConeGeometry(0.9, 1.7, 4), mk); this.marker.rotation.x = Math.PI; this.marker.visible = false; this.scene.add(this.marker);
  }
  setClock(h, m) {
    const c = this.faceTex.image.getContext('2d'); c.fillStyle = '#fff8df'; c.fillRect(0, 0, 256, 256); c.save(); c.translate(128, 128); c.strokeStyle = '#2f3a44'; c.lineWidth = 9; c.beginPath(); c.arc(0, 0, 114, 0, 7); c.stroke(); c.fillStyle = '#2f3a44';
    for (let i = 0; i < 12; i++) { c.save(); c.rotate(i * Math.PI / 6); c.fillRect(-4, -102, 8, i % 3 ? 12 : 22); c.restore(); }
    const hand = (a, l, w, col) => { c.save(); c.rotate(a); c.fillStyle = col; c.fillRect(-w / 2, -l, w, l + 12); c.restore(); }; hand((h % 12 + m / 60) * Math.PI / 6, 58, 13, '#2f3a44'); hand(m * Math.PI / 30, 92, 8, '#d9553f'); c.restore(); this.faceTex.needsUpdate = true;
  }
  setLight(name, now) { this.goalL = LIGHT[name]; if (now || !this.cur) this.cur = this.blend(this.goalL, this.goalL, 1); this.apply(); }
  blend(a, b, t) {
    const o = {}; for (const k of ['top', 'low', 'sun', 'sky', 'ground', 'water']) o[k] = new T.Color(a[k]).lerp(new T.Color(b[k]), t);
    o.at = a.at.map((v, i) => v + (b.at[i] - v) * t); for (const k of ['power', 'fill', 'night', 'out']) o[k] = (a[k] || 0) + ((b[k] || 0) - (a[k] || 0)) * t; return o;
  }
  apply() {
    const c = this.cur, lit = c.night * (1 - c.out); this.sky.material.uniforms.a.value.copy(c.top); this.sky.material.uniforms.b.value.copy(c.low); this.scene.fog.color.copy(c.low); this.sun.color.copy(c.sun); this.sun.intensity = c.power; this.hemi.color.copy(c.sky); this.hemi.groundColor.copy(c.ground); this.hemi.intensity = c.fill;
    this.water.material.color.copy(c.water); this.water.material.opacity = 0.93 - c.out * 0.52; this.stars.material.opacity = c.night; this.stars.visible = c.night > 0.02; this.dash.material.opacity = 0.38 - c.night * 0.28;
    this.mat('window').emissiveIntensity = lit * 0.95; this.mat('lamp').emissiveIntensity = 0.15 * (1 - c.night) + lit * 1.1; this.mat('deep').emissiveIntensity = c.out * 1.5; this.mat('deepown').emissiveIntensity = c.out * 2.4; this.mat('bell').emissiveIntensity = c.out * 0.9; this.faceMat.emissiveIntensity = lit * 0.7; for (const s of this.signs) s.emissiveIntensity = lit * 0.75; this.lit = lit;
  }
  setPeople(map, cast) {
    for (const [id, p] of Object.entries(this.people)) if (!map[id]) { this.scene.remove(p.root); delete this.people[id]; }
    for (const [id, at] of Object.entries(map)) { if (!this.people[id]) { this.people[id] = new Person(cast[id]); this.scene.add(this.people[id].root); } this.people[id].home = at; this.people[id].place(...at); }
  }
  resize(w, h) { this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.fov = w < h ? 62 : 50; this.cam.updateProjectionMatrix(); }
  // Shortens the camera arm when a building is in the way.
  clearArm(from, dx, dz, len, pitch = 0) {
    for (let d = 2; d < len; d += 0.7) { const x = from.x + dx * d * Math.cos(pitch), z = from.z + dz * d * Math.cos(pitch), y = from.y + 5 + d * Math.sin(pitch); if (BLOCKERS.some(b => x > b[0] - 1 && x < b[2] + 1 && z > b[1] - 1 && z < b[3] + 1 && y > b[4] - 1 && y < b[5] + 1)) { len = Math.max(4.5, d - 0.7); break; } }
    for (let d = 3; d < len; d += 1) { const x = from.x + dx * d, z = from.z + dz * d; for (const b of WALLS) if ((b[2] - b[0]) * (b[3] - b[1]) > 150 && Math.abs(b[0]) < 390 && Math.abs(b[2]) < 390 && x > b[0] - 1 && x < b[2] + 1 && z > b[1] - 1 && z < b[3] + 1) return Math.max(3, d - 1); } return len;
  }
  tick(dt, focus) {
    this.time += dt; const g = this.goalL; this.cur = this.blend({ ...this.cur }, g, Math.min(1, dt * 2.6)); this.apply();
    this.sun.target.position.copy(focus); this.sun.position.set(focus.x + this.cur.at[0], this.cur.at[1], focus.z + this.cur.at[2]);
    const near = LAMPS.map(l => [Math.hypot(l[0] - focus.x, l[2] - focus.z), l]).sort((a, b) => a[0] - b[0]); this.pool.forEach((l, i) => { l.position.set(near[i][1][0], near[i][1][1] - 1, near[i][1][2]); l.intensity = this.lit * 95 * Math.max(0, 1 - near[i][0] / 90); });
    const m = new T.Matrix4(), q = new T.Quaternion(); this.dashes.forEach((d, i) => { const x = ((d[0] + this.time * 1.6 + 190) % 380) - 190; m.compose(new T.Vector3(x, WATER.y + 0.08, d[1]), q, new T.Vector3(d[2] * (0.7 + 0.3 * Math.sin(this.time + d[3])), 0.04, 0.35)); this.dash.setMatrixAt(i, m); }); this.dash.instanceMatrix.needsUpdate = true;
    this.marker.rotation.y += dt * 2; for (const p of Object.values(this.people)) p.tick(dt); this.sky.position.set(this.cam.position.x, 0, this.cam.position.z); this.stars.position.copy(this.sky.position);
  }
  draw(cam = this.cam) { this.r.render(this.scene, cam); }
}
export { T };
