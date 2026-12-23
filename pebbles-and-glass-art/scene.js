/* 3D glass: the hero planter and the bouquet builder.
   Beads are faceted icosahedra with a thin iridescent coat, like AB crystal beads. */
import * as T from './vendor/three.module.min.js';

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const FLOWERS = { pink: '#ff4fae', red: '#ee1f45', blue: '#1fa6ee', cream: '#fff0c4', coral: '#ff6a4d', lilac: '#b48cff' };
const GREENS = ['#04573f', '#067a58', '#0a8f6c', '#046a63', '#0b5e3a', '#1c9a5a'];

/* repeatable randomness so every visit shows the same, checked arrangement */
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

function makeRenderer(canvas) {
  const r = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(devicePixelRatio || 1, innerWidth < 760 ? 1.75 : 2));
  r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.12;
  return r;
}
function makeEnv(renderer) {
  const s = new T.Scene();
  const panel = (c, k, w, h, x, y, z) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  s.add(new T.Mesh(new T.SphereGeometry(12, 24, 16), new T.MeshBasicMaterial({ color: '#28324a', side: T.BackSide })));
  panel('#ffffff', 9, 3, 5, -6, 4, 5); panel('#ffffff', 7, 1.2, 6, -2.4, 4, 7.5); panel('#fff1d8', 6, 4, 2, 5, 7, 3);
  panel('#7fd7ff', 4, 2, 5, 8, 0, 2); panel('#d9a8ff', 4, 4, 2, 2, -6, 5); panel('#ffffff', 5, 6, 2, 0, 8, -4);
  panel('#0a1c1a', 1, 5, 5, 5, -2, 7); panel('#0b1420', 1, 5, 4, -6, -4, 4);
  const p = new T.PMREMGenerator(renderer), t = p.fromScene(s, 0.012).texture; p.dispose(); return t;
}
const glass = (o = {}) => new T.MeshPhysicalMaterial(Object.assign({ color: '#fff', metalness: .5, roughness: .06, flatShading: true, iridescence: .85, iridescenceIOR: 1.6, iridescenceThicknessRange: [180, 420], clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: 1.5 }, o));

function flowerGeo(petals = 5, cup = .34, wide = .37) {
  const nu = 6, nv = 8, pos = [], col = [], idx = [];
  for (let p = 0; p < petals; p++) {
    const a = p / petals * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), b = pos.length / 3;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const v = j / nv, u = i / nu * 2 - 1;
      const w = wide * Math.pow(Math.sin(Math.PI * Math.min(.94, .06 + v * .84)), .7);
      const notch = v > .8 ? (1 - Math.abs(u)) * (v - .8) * .55 : 0;
      const r = .08 + v * .92 - notch - (v > .7 ? u * u * (v - .7) * .5 : 0), l = u * w;
      const z = cup * v * v + .13 * u * u * v - .05 * Math.cos(u * 6) * v + p * .004;
      pos.push(r * ca - l * sa, r * sa + l * ca, z);
      const k = .5 + .5 * Math.pow(v, .7), e = Math.pow(v, 3) * .5;
      col.push(k + e, k + e, k + e);
    }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const q = b + j * (nu + 1) + i; idx.push(q, q + 1, q + nu + 1, q + 1, q + nu + 2, q + nu + 1); }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const petalMat = (c = '#fff') => new T.MeshPhysicalMaterial({ color: c, vertexColors: true, side: T.DoubleSide, roughness: .2, metalness: 0, iridescence: .7, iridescenceIOR: 1.5, clearcoat: 1, clearcoatRoughness: .1, envMapIntensity: 1 });

function lights(s) {
  s.add(new T.HemisphereLight('#ffffff', '#6d5b98', 1.15));
  const k = new T.DirectionalLight('#fff4e0', 3); k.position.set(-3, 5, 6); s.add(k);
  const b = new T.DirectionalLight('#b9e6ff', 1.6); b.position.set(4, 1, -4); s.add(b);
}
function fit(canvas, renderer, camera, onFit) {
  const go = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; onFit && onFit(w, h); camera.updateProjectionMatrix(); };
  new ResizeObserver(go).observe(canvas); go();
}
function loop(canvas, renderer, frame) {
  let on = false, last = 0, id = 0;
  const tick = t => { id = 0; if (!on || document.hidden) return; const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; frame(dt, t / 1000); id = requestAnimationFrame(tick); };
  const kick = () => { if (!id && on) { last = performance.now(); id = requestAnimationFrame(tick); } };
  new IntersectionObserver(e => { on = e[0].isIntersecting; kick(); }, { rootMargin: '80px' }).observe(canvas);
  document.addEventListener('visibilitychange', kick);
}
function softDot() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.45, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c);
}

/* ------------------------------------------------ hero planter */
export function planter(canvas, opt = {}) {
  const R = rng(11), renderer = makeRenderer(canvas), scene = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, .1, 60);
  scene.environment = makeEnv(renderer); lights(scene);
  const frameTo = (w, h) => { const need = opt.narrow && w / h < .8 ? 5.4 : 5.1; let d = need / 2 / Math.tan(13 * Math.PI / 180); if (w / h < .62) d *= .62 / (w / h); cam.position.set(0, -.42, d); cam.lookAt(0, -.62, 0); };
  fit(canvas, renderer, cam, frameTo);

  const swing = new T.Group(), spin = new T.Group(); swing.position.y = 4; spin.position.y = -4; swing.add(spin); scene.add(swing);
  /* pot */
  const prof = [[0, -.78], [.36, -.78], [.385, -.75], [.5, -.17], [.51, -.15], [.585, -.15], [.6, -.12], [.6, .06], [.58, .08], [.52, .08], [.5, 0], [0, -.04]].map(p => new T.Vector2(p[0], p[1]));
  spin.add(new T.Mesh(new T.LatheGeometry(prof, 56), new T.MeshStandardMaterial({ color: '#c8683f', roughness: .82, envMapIntensity: .55 })));
  /* moss */
  const M = new T.Object3D(), col = new T.Color();
  const moss = new T.InstancedMesh(new T.TorusGeometry(.075, .0075, 4, 10, 4), new T.MeshStandardMaterial({ roughness: .9, envMapIntensity: .6 }), 420);
  for (let i = 0; i < 420; i++) { const a = R() * 6.283, r = Math.sqrt(R()) * .56; M.position.set(Math.cos(a) * r, .1 + (.3 - r * .42) * R(), Math.sin(a) * r); M.rotation.set(R() * 6, R() * 6, R() * 6); M.scale.setScalar(.6 + R() * .8); M.updateMatrix(); moss.setMatrixAt(i, M.matrix); moss.setColorAt(i, col.set(['#a9bd2f', '#7f9a22', '#c9d24a', '#5d7a1e'][R() * 4 | 0])); }
  spin.add(moss);
  /* chain */
  const steel = new T.MeshStandardMaterial({ color: '#dfe3ea', metalness: 1, roughness: .2 });
  const L = 40, chain = new T.InstancedMesh(new T.TorusGeometry(.043, .0115, 8, 18), steel, L * 3), up = new T.Vector3(0, 1, 0), q = new T.Quaternion(), q2 = new T.Quaternion();
  for (let c = 0; c < 3; c++) { const a = c / 3 * 6.283 + .55, A = new T.Vector3(Math.cos(a) * .6, .04, Math.sin(a) * .6), B = new T.Vector3(0, 3.35, 0), D = B.clone().sub(A).normalize(); for (let i = 0; i < L; i++) { M.position.lerpVectors(A, B, i / (L - 1)); q.setFromUnitVectors(up, D); q2.setFromAxisAngle(up, i % 2 ? Math.PI / 2 : 0); M.quaternion.copy(q).multiply(q2); M.scale.set(.8, 1.32, 1); M.updateMatrix(); chain.setMatrixAt(c * L + i, M.matrix); } }
  spin.add(chain); M.rotation.set(0, 0, 0);

  /* strands: rope physics, two beads to a knot */
  const S = 13, GAP = .122, strands = [];
  for (let s = 0; s < S; s++) {
    const a = s / S * 6.283 + (R() - .5) * .25, n = 9 + Math.floor(R() * 5) + (s % 3 === 0 ? 11 : s % 3 === 1 ? 6 : 1), P = [];
    for (let i = 0; i < n; i++) { const r = i === 0 ? .4 : i === 1 ? .56 : .69; const y = i === 0 ? .2 : i === 1 ? .17 : .1 - (i - 2) * GAP; const x = Math.cos(a) * r, z = Math.sin(a) * r; P.push({ x, y, z, px: x, py: y, pz: z, r }); }
    strands.push({ a, P });
  }
  const beads = [], blooms = [];
  strands.forEach((s, si) => s.P.forEach((p, i) => {
    const t = i / s.P.length; for (let k = 0; k < 2; k++) { const an = R() * 6.283, o = k ? .075 : .03; beads.push({ p, ox: Math.cos(an) * o, oz: Math.sin(an) * o, oy: (R() - .5) * .05, s: (.088 - t * .022) * (.86 + R() * .3), rx: R() * 6, ry: R() * 6 }); }
    if (i > 1 && (i + si * 2) % 7 === 3) blooms.push({ p, s: .175 + R() * .05, t: R() * 6, k: (R() - .5) * .7 });
  }));
  for (let i = 0; i < 46; i++) { const a = R() * 6.283, r = .36 + R() * .26; beads.push({ fix: [Math.cos(a) * r, .13 + (.62 - r) * .75 * R() + .03, Math.sin(a) * r], s: .06 + R() * .035, rx: R() * 6, ry: R() * 6 }); }
  [[.9, .36, .3], [2.1, .3, .34], [3.4, .34, .3], [4.9, .36, .32], [5.8, .28, .3], [1.6, .05, .5]].forEach(b => blooms.push({ fix: [Math.cos(b[0]) * b[1], b[2], Math.sin(b[0]) * b[1]], s: .24, t: R() * 6, k: -.9 }));
  const bm = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), glass(), beads.length); bm.frustumCulled = false;
  beads.forEach((b, i) => bm.setColorAt(i, col.set(R() < .05 ? '#2d6cff' : R() < .06 ? '#9bd23a' : GREENS[R() * GREENS.length | 0]))); scene.add(bm);
  const fm = new T.InstancedMesh(flowerGeo(), petalMat(), blooms.length), cm = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), glass({ metalness: .1 }), blooms.length); fm.frustumCulled = cm.frustumCulled = false; scene.add(fm, cm);
  const now = new T.Color(FLOWERS[opt.color || 'pink']), goal = now.clone(), shade = blooms.map(() => .86 + R() * .28);

  /* coloured light the glass throws on the wall behind it */
  const gm = new T.InstancedMesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: softDot(), transparent: true, opacity: .2, depthWrite: false, toneMapped: false }), beads.length + blooms.length); gm.frustumCulled = false; gm.renderOrder = -1; scene.add(gm);
  beads.forEach((b, i) => gm.setColorAt(i, col.set(R() < .3 ? '#5fd0b0' : '#3fb08c')));

  let th = -.35, vth = 0, drag = false, lx = 0, sway = 0, vs = 0, time = 0; const ptr = { x: 9, y: 9, vx: 0, vy: 0, ok: false };
  const Z = new T.Vector3(), out = new T.Vector3(), zed = new T.Vector3(0, 0, 1);
  const potR = y => y > .1 ? 0 : y > -.16 ? .6 : y > -.78 ? .5 - (-.16 - y) * .2 : 0;
  function step(h) {
    time += h; vth += ((drag ? 0 : .09) - vth) * h * (drag ? 6 : 1.1); th += vth * h;
    vs += (-sway * 9 - vs * 1.1) * h; sway += vs * h;
    const wind = Math.sin(time * .8) * .35 + Math.sin(time * 1.9) * .2;
    for (const s of strands) {
      const P = s.P, c = Math.cos(s.a + th), n = Math.sin(s.a + th);
      for (let i = 0; i < P.length; i++) {
        const p = P[i]; if (i < 2) { p.x = c * p.r + sway * 4; p.z = n * p.r; p.y = i ? .17 : .2; continue; }
        let ax = wind * .5, az = Math.cos(time + s.a * 3) * .18; const ay = -9;
        if (ptr.ok) { const dx = p.x - ptr.x, dy = p.y - ptr.y, d = dx * dx + dy * dy; if (d < .3) { const f = (1 - d / .3); ax += ptr.vx * f * 9; az -= f * Math.min(4, Math.abs(ptr.vx) * 3); } }
        const vx = (p.x - p.px) * .985, vy = (p.y - p.py) * .985, vz = (p.z - p.pz) * .985; p.px = p.x; p.py = p.y; p.pz = p.z; p.x += vx + ax * h * h; p.y += vy + ay * h * h; p.z += vz + az * h * h;
      }
      for (let k = 0; k < 7; k++) for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-5, f = (d - GAP) / d; if (i < 2) continue; if (i === 2) { b.x -= dx * f; b.y -= dy * f; b.z -= dz * f; } else { const g = f * .5; a.x += dx * g; a.y += dy * g; a.z += dz * g; b.x -= dx * g; b.y -= dy * g; b.z -= dz * g; } }
      for (let i = 2; i < P.length; i++) { const p = P[i], m = potR(p.y) + (p.y > -.8 ? .1 : 0), x = p.x - sway * 4, r = Math.hypot(x, p.z) || 1e-4; if (m > .1 && r < m) { p.x = x / r * m + sway * 4; p.z = p.z / r * m; } }
    }
    ptr.vx *= .9; ptr.vy *= .9;
  }
  function draw(dt) {
    now.lerp(goal, Math.min(1, dt * 5)); swing.rotation.z = 0; spin.rotation.y = -th; swing.position.x = sway * 4;
    const ct = Math.cos(th), st = Math.sin(th), n = beads.length;
    const at = b => { if (b.p) return Z.set(b.p.x + (b.ox || 0), b.p.y + (b.oy || 0), b.p.z + (b.oz || 0)); const f = b.fix; return Z.set(f[0] * ct - f[2] * st + sway * 4, f[1], f[0] * st + f[2] * ct); };
    beads.forEach((b, i) => { at(b); M.position.copy(Z); M.rotation.set(b.rx, b.ry + th, 0); M.scale.setScalar(b.s); M.updateMatrix(); bm.setMatrixAt(i, M.matrix); M.position.set(Z.x * 1.02 + .5, Z.y - .28, -1.5); M.rotation.set(0, 0, 0); M.scale.setScalar(b.s * 5); M.updateMatrix(); gm.setMatrixAt(i, M.matrix); });
    blooms.forEach((b, i) => {
      at(b); out.set(Z.x - sway * 4, 0, Z.z).normalize(); if (b.fix) out.y = 1.1; else out.y = b.k * .5; out.normalize();
      if (!b.fix) Z.addScaledVector(out, .1); M.position.copy(Z); M.quaternion.setFromUnitVectors(zed, out); q.setFromAxisAngle(zed, b.t); M.quaternion.multiply(q); M.scale.setScalar(b.s); M.updateMatrix(); fm.setMatrixAt(i, M.matrix); fm.setColorAt(i, col.copy(now).multiplyScalar(shade[i]));
      M.position.addScaledVector(out, b.s * .14); M.scale.setScalar(b.s * .17); M.updateMatrix(); cm.setMatrixAt(i, M.matrix); cm.setColorAt(i, col.copy(now).multiplyScalar(.55));
      M.position.set(Z.x * 1.02 + .5, Z.y - .28, -1.5); M.quaternion.identity(); M.scale.setScalar(b.s * 3.4); M.updateMatrix(); gm.setMatrixAt(n + i, M.matrix); gm.setColorAt(n + i, col.copy(now));
    });
    [bm, fm, cm, gm].forEach(m => { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; });
    renderer.render(scene, cam);
  }
  for (let i = 0; i < 240; i++) step(1 / 60);
  draw(1);

  const ray = new T.Vector3(); let pt = 0;
  const move = e => {
    const b = canvas.getBoundingClientRect(); ray.set((e.clientX - b.left) / b.width * 2 - 1, -((e.clientY - b.top) / b.height * 2 - 1), .5).unproject(cam).sub(cam.position); const k = -cam.position.z / ray.z, x = cam.position.x + ray.x * k, y = cam.position.y + ray.y * k, t = performance.now(), d = Math.max(8, t - pt) / 1000;
    if (ptr.ok) { ptr.vx = T.MathUtils.clamp((x - ptr.x) / d, -5, 5); ptr.vy = (y - ptr.y) / d; if (Math.abs(x) < 1 && !drag) vs += ptr.vx * .0022; } ptr.x = x; ptr.y = y; ptr.ok = true; pt = t;
    if (drag) { vth = T.MathUtils.clamp((e.clientX - lx) * -.35, -5, 5); lx = e.clientX; }
  };
  if (!still) {
    (opt.area || canvas).addEventListener('pointermove', move);
    canvas.addEventListener('pointerdown', e => { drag = true; lx = e.clientX; canvas.classList.add('is-drag'); });
    addEventListener('pointerup', () => { drag = false; canvas.classList.remove('is-drag'); }); addEventListener('pointercancel', () => { drag = false; });
    let acc = 0; loop(canvas, renderer, dt => { acc += dt; let n = 0; while (acc > 1 / 60 && n++ < 3) { step(1 / 60); acc -= 1 / 60; } if (n > 3) acc = 0; draw(dt); });
  } else new ResizeObserver(() => draw(1)).observe(canvas);
  return { color(k) { goal.set(FLOWERS[k]); if (still) draw(1); else { vth -= 1.6; } }, still: () => { draw(1); return canvas.toDataURL('image/png'); } };
}

/* ------------------------------------------------ bouquet builder */
export function bouquet(canvas) {
  const renderer = makeRenderer(canvas), scene = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, .1, 60); scene.environment = makeEnv(renderer); lights(scene);
  fit(canvas, renderer, cam, (w, h) => { let d = 3.55 / 2 / Math.tan(13 * Math.PI / 180); if (w / h < .84) d *= .84 / (w / h); cam.position.set(0, .85, d); cam.lookAt(0, .14, 0); });
  const root = new T.Group(); root.position.y = -.5; scene.add(root);
  const bead = new T.IcosahedronGeometry(1, 1), five = flowerGeo(5, .4, .38), cupG = flowerGeo(6, 1.05, .4), wire = new T.MeshStandardMaterial({ color: '#3f8f5b', metalness: .5, roughness: .35 }), rod = new T.CylinderGeometry(.011, .011, .6, 6);
  const potMat = new T.MeshPhysicalMaterial({ color: '#7f96f0', metalness: .25, roughness: .3, clearcoat: .7 });
  const pot = new T.Mesh(new T.LatheGeometry([[0, -.86], [.42, -.86], [.44, -.84], [.575, -.02], [.605, 0], [.605, .035], [.575, .05], [.55, .03], [.53, -.08], [0, -.1]].map(p => new T.Vector2(p[0], p[1])), 64), potMat); root.add(pot);
  const fill = new T.InstancedMesh(bead, glass({ metalness: .15 }), 130), M = new T.Object3D(), R = rng(5), col = new T.Color();
  for (let i = 0; i < 130; i++) { const a = R() * 6.283, r = Math.sqrt(R()) * .5; M.position.set(Math.cos(a) * r, -.06 + R() * .08, Math.sin(a) * r); M.rotation.set(R() * 6, R() * 6, 0); M.scale.setScalar(.04 + R() * .025); M.updateMatrix(); fill.setMatrixAt(i, M.matrix); fill.setColorAt(i, col.set(['#2fbf8f', '#b48cff', '#7fd7ff', '#ffffff', '#9bd23a'][R() * 5 | 0])); } root.add(fill);
  const sh = new T.Mesh(new T.PlaneGeometry(3, 1.1), new T.MeshBasicMaterial({ map: softDot(), color: '#12041f', transparent: true, opacity: .5, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = -.87; root.add(sh);

  /* seats run centre first, so three stems already look like a bunch */
  const seats = [[0, 0, 1.5], [.36, .5, 1.28], [.36, 2.7, 1.32], [.36, 4.6, 1.22], [.6, 1.6, 1.02], [.6, 3.6, 1.06], [.6, 5.6, 1.0], [.72, .1, .82], [.72, 2.2, .8], [.72, 4.1, .84], [.5, 3.1, 1.52], [.5, 6.1, 1.5]];
  const stems = [];
  function build(type, color) {
    const g = new T.Group(), head = new T.Group(), c = FLOWERS[color] || FLOWERS.pink, add = (geo, mat, x, y, z, s) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); if (s.length) m.scale.set(...s); else m.scale.setScalar(s); m.rotation.set(R() * 3, R() * 6, 0); head.add(m); return m; };
    const gl = glass({ color: c, metalness: .12 }), gr = glass({ color: '#0a8f6c' });
    if (type === 'bloom' || type === 'tulip') { const f = new T.Mesh(type === 'bloom' ? five : cupG, petalMat(c)); f.rotation.x = -Math.PI / 2 + (type === 'bloom' ? .75 : .12); f.scale.setScalar(type === 'bloom' ? .36 : .27); head.add(f); add(bead, glass({ color: type === 'bloom' ? '#ffd34d' : c }), 0, .06, .05, .06); if (type === 'bloom') for (let i = 0; i < 5; i++) add(bead, glass({ color: '#ffe9a0' }), Math.cos(i * 1.257) * .07, .06 + Math.sin(i) * .01, .05 + Math.sin(i * 1.257) * .06, .03); }
    if (type === 'berry') for (let i = 0; i < 28; i++) { const y = 1 - i / 27 * 2, r = Math.sqrt(1 - y * y), a = i * 2.4; add(bead, gl, Math.cos(a) * r * .135, y * .19 + .08, Math.sin(a) * r * .135, .056); }
    if (type === 'spray' || type === 'fern') { const w = new T.Mesh(rod, wire); w.position.y = .06; head.add(w); }
    if (type === 'spray') for (let i = 0; i < 11; i++) { const a = i * 2.4, r = i ? .055 + i * .006 : 0; const m = add(bead, i % 4 === 3 ? gr : gl, Math.cos(a) * r, .36 - i * .052, Math.sin(a) * r, [.045, .078, .045]); m.rotation.set(Math.sin(a) * .5, 0, -Math.cos(a) * .5); }
    if (type === 'fern') for (let i = 0; i < 15; i++) { const s = i % 3 - 1, k = i / 3 | 0, y = .36 - k * .1 + (s ? 0 : .05), r = .035 + k * .02; add(bead, gr, s * r, y, s ? 0 : .02, s ? [.05, .07, .035] : .034); }
    g.add(head); g.userData.head = head; return g;
  }
  function place(o) {
    const [r, a, len] = o.seat, tilt = r * .85, base = new T.Vector3(Math.cos(a) * r * .5, -.05, Math.sin(a) * r * .5), tip = new T.Vector3(Math.cos(a) * r * 1.35, len - tilt * .1, Math.sin(a) * r * 1.35), mid = new T.Vector3(base.x * 1.1, len * .55, base.z * 1.1);
    const cur = new T.QuadraticBezierCurve3(base, mid, tip), tube = new T.Mesh(new T.TubeGeometry(cur, 14, .016, 6), wire); o.g.add(tube);
    [.42, .66].forEach((t, i) => { const p = cur.getPoint(t), m = new T.Mesh(bead, o.leaf); m.position.set(p.x + (i ? .05 : -.05), p.y, p.z + .03); m.scale.set(.05, .1, .035); m.rotation.z = i ? -.8 : .8; o.g.add(m); });
    const h = o.g.userData.head; h.position.copy(tip); h.scale.setScalar(1.42); h.rotation.set(Math.sin(a) * tilt * .8, 0, -Math.cos(a) * tilt * .8);
  }
  let th = .2, vth = 0, drag = false, lx = 0; const pc = new T.Color('#7f96f0');
  const draw = (dt = 1, t = 0) => { vth += ((drag ? 0 : .22) - vth) * Math.min(1, dt * 2); if (!still || drag) th += vth * dt; root.rotation.y = th; potMat.color.lerp(pc, Math.min(1, dt * 6)); stems.forEach((s, i) => { s.k = Math.min(1, s.k + dt * 2.2); const e = 1 - Math.pow(1 - s.k, 3), b = 1 + Math.sin(s.k * Math.PI) * .12; s.g.position.y = (1 - e) * 1.5; s.g.scale.setScalar(Math.max(.001, e * b)); s.g.rotation.z = still ? 0 : Math.sin(t * 1.1 + i) * .012; }); renderer.render(scene, cam); };
  canvas.addEventListener('pointerdown', e => { drag = true; lx = e.clientX; }); addEventListener('pointerup', () => { drag = false; }); addEventListener('pointercancel', () => { drag = false; }); canvas.addEventListener('pointermove', e => { if (drag) { vth = (e.clientX - lx) * .5; lx = e.clientX; if (still) draw(.05); } });
  if (!still) loop(canvas, renderer, draw); else new ResizeObserver(() => draw(1)).observe(canvas);
  const drop = o => { root.remove(o.g); o.g.traverse(m => { if (m.isMesh && m.geometry.type === 'TubeGeometry') m.geometry.dispose(); }); };
  return {
    max: seats.length,
    add(type, color) { const used = stems.map(s => s.seat), seat = seats.find(s => !used.includes(s)); if (!seat) return false; const o = { g: build(type, color), seat, k: still ? 1 : 0, leaf: glass({ color: '#0a8f6c' }) }; place(o); root.add(o.g); stems.push(o); draw(still ? 1 : 0); return true; },
    remove(i) { const o = stems.splice(i, 1)[0]; if (o) drop(o); draw(0); }, clear() { stems.splice(0).forEach(drop); draw(0); }, pot(c) { pc.set(c); if (still) draw(1); },
    shot() { stems.forEach(s => s.k = 1); potMat.color.copy(pc); draw(0); const c = document.createElement('canvas'), s = Math.min(canvas.width, canvas.height); c.width = c.height = 240; c.getContext('2d').drawImage(canvas, (canvas.width - s) / 2, (canvas.height - s) / 2, s, s, 0, 0, 240, 240); return c.toDataURL('image/webp', .85); },
    still() { stems.forEach(s => s.k = 1); potMat.color.copy(pc); draw(0); return canvas.toDataURL('image/png'); }
  };
}
