/* SK Steel · real-time 3D steel (hero beam + product explorer) */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------- textures ---------- */
function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  return t;
}
const brushed = canvasTex(512, 512, (g, w, h) => {
  g.fillStyle = '#7a7a7a'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) {
    const y = Math.random() * h, v = 90 + Math.random() * 90 | 0;
    g.strokeStyle = `rgba(${v},${v},${v},${.25 + Math.random() * .4})`; g.lineWidth = Math.random() * 1.4;
    g.beginPath(); g.moveTo(Math.random() * w * .3 - 40, y); g.lineTo(w + 40, y + (Math.random() - .5) * 2); g.stroke();
  }
}, [2, 2]);
const glowTex = canvasTex(256, 256, (g, w) => {
  const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
  r.addColorStop(0, 'rgba(255,230,170,1)'); r.addColorStop(.2, 'rgba(255,140,40,.8)'); r.addColorStop(.5, 'rgba(255,77,0,.25)'); r.addColorStop(1, 'rgba(255,77,0,0)');
  g.fillStyle = r; g.fillRect(0, 0, w, w);
});
const shadowTex = canvasTex(256, 256, (g, w) => {
  const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
  r.addColorStop(0, 'rgba(11,11,12,.45)'); r.addColorStop(.6, 'rgba(11,11,12,.1)'); r.addColorStop(1, 'rgba(11,11,12,0)');
  g.fillStyle = r; g.fillRect(0, 0, w, w);
});
const ringsTex = canvasTex(512, 512, (g, w) => {
  g.fillStyle = '#9aa1aa'; g.fillRect(0, 0, w, w);
  for (let r = w / 2; r > 0; r -= 3.2) { const v = 120 + Math.random() * 80 | 0; g.strokeStyle = `rgb(${v},${v + 4},${v + 10})`; g.lineWidth = 1.4; g.beginPath(); g.arc(w / 2, w / 2, r, 0, Math.PI * 2); g.stroke(); }
});
ringsTex.colorSpace = THREE.SRGBColorSpace;

/* ---------- materials ---------- */
const steel = (o = {}) => new THREE.MeshPhysicalMaterial({ color: 0xc3c9d0, metalness: 1, roughness: .34, roughnessMap: brushed, clearcoat: .25, clearcoatRoughness: .35, envMapIntensity: 1.15, ...o });
const capDark = () => new THREE.MeshStandardMaterial({ color: 0x8c939c, metalness: .9, roughness: .5 });
const hotCap = () => new THREE.MeshStandardMaterial({ color: 0x220800, emissive: 0xff4a00, emissiveIntensity: 1.7, roughness: .6, metalness: .2 });

/* ---------- geometry helpers ---------- */
const ex = (shape, depth, bev = .012) => { const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 2, curveSegments: 56 }); g.center(); return g; };
function shp(pts) { const s = new THREE.Shape(); s.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach(p => s.lineTo(p[0], p[1])); s.closePath(); return s; }
function iShape(w = 1, h = 1.2, tf = .11, tw = .09) {
  const a = w / 2, b = h / 2, c = tw / 2;
  return shp([[-a, -b], [a, -b], [a, -b + tf], [c, -b + tf], [c, b - tf], [a, b - tf], [a, b], [-a, b], [-a, b - tf], [-c, b - tf], [-c, -b + tf], [-a, -b + tf]]);
}
function ringShape(R, r, seg) { const s = new THREE.Shape(); s.absarc(0, 0, R, 0, Math.PI * 2, false); const h = new THREE.Path(); h.absarc(0, 0, r, 0, Math.PI * 2, true); s.holes.push(h); return s; }
function boxShape(A, a) { const s = shp([[-A, -A], [A, -A], [A, A], [-A, A]]); const h = new THREE.Path(); h.moveTo(-a, -a); h.lineTo(-a, a); h.lineTo(a, a); h.lineTo(a, -a); h.closePath(); s.holes.push(h); return s; }
function rebarGeo(r = .11, L = 3.4) {
  const parts = [];
  const core = new THREE.CylinderGeometry(r, r, L, 28, 1); core.rotateX(Math.PI / 2); parts.push(core);
  for (let z = -L / 2 + .06; z < L / 2 - .04; z += .085) {
    const t = new THREE.TorusGeometry(r * .98, r * .14, 6, 28, Math.PI * .92); t.rotateX(.28); t.rotateZ(Math.random() * .2); t.translate(0, 0, z); parts.push(t);
    const t2 = new THREE.TorusGeometry(r * .98, r * .14, 6, 28, Math.PI * .92); t2.rotateZ(Math.PI); t2.rotateX(-.28); t2.translate(0, 0, z + .042); parts.push(t2);
  }
  [-1, 1].forEach(sgn => { const b = new THREE.BoxGeometry(r * .22, r * .22, L); b.translate(sgn * r, 0, 0); parts.push(b); });
  parts.forEach(p => { if (!p.index) p.setIndex([...Array(p.attributes.position.count).keys()]); });
  return mergeGeometries(parts.map(p => p.toNonIndexed()), false);
}

/* ---------- product models ---------- */
function model(key) {
  const g = new THREE.Group();
  const add = (geo, mats, pos = [0, 0, 0], rot = [0, 0, 0]) => { const m = new THREE.Mesh(geo, mats); m.position.set(...pos); m.rotation.set(...rot); g.add(m); return m; };
  const s = steel(), sc = [capDark(), s];
  switch (key) {
    case 'tmt': { const geo = rebarGeo(); [[-.16, -.12], [.16, -.12], [0, .15], [-.32, .15], [.32, .15]].forEach(([x, y]) => add(geo, s, [x, y, (Math.random() - .5) * .3])); g.rotation.set(.35, .6, .1); break; }
    case 'beams': add(ex(iShape(1, 1.2), 3.1), sc); g.rotation.set(.35, .75, 0); break;
    case 'channels': {
      const c = shp([[-.28, -.55], [.32, -.55], [.32, -.45], [-.18, -.45], [-.18, .45], [.32, .45], [.32, .55], [-.28, .55]]);
      add(ex(c, 2.9), sc, [-.45, 0, 0]);
      const l = shp([[-.4, -.4], [.4, -.4], [.4, -.31], [-.31, -.31], [-.31, .4], [-.4, .4]]);
      add(ex(l, 2.9), sc, [.55, -.12, .2]);
      g.rotation.set(.35, .7, 0); break;
    }
    case 'plates': { for (let i = 0; i < 6; i++) add(new RoundedBoxGeometry(2.3, .075, 1.55, 2, .012), steel({ roughness: .28 + i * .02 }), [(Math.random() - .5) * .08, i * .085 - .22, (Math.random() - .5) * .08], [0, (Math.random() - .5) * .06, 0]); g.rotation.set(.45, .55, 0); break; }
    case 'coils': { add(ex(ringShape(.95, .36), .95, .02), [new THREE.MeshPhysicalMaterial({ map: ringsTex, metalness: .95, roughness: .3, envMapIntensity: 1.1 }), s]); g.rotation.set(.15, .65, 0); break; }
    case 'pipes': { const geo = ex(ringShape(.3, .25), 3.1, .008); [[-.31, -.27], [.31, -.27], [0, .27], [-.62, .27], [.62, .27]].forEach(([x, y]) => add(geo, [capDark(), s], [x * 1.02, y * 1.04, (Math.random() - .5) * .2])); g.rotation.set(.3, .7, 0); break; }
    case 'hollow': { const geo = ex(boxShape(.3, .26), 3, .01); [[-.31, -.31], [.31, -.31], [0, .31]].forEach(([x, y]) => add(geo, sc, [x, y, (Math.random() - .5) * .25])); g.rotation.set(.35, .7, .05); break; }
    case 'stainless': { const ss = steel({ color: 0xe4e8ec, roughness: .12, roughnessMap: null, clearcoat: .8, clearcoatRoughness: .1 }); const geo = ex(ringShape(.24, .21), 3, .006); [[-.25, 0], [.25, 0], [0, .43]].forEach(([x, y]) => add(geo, [capDark(), ss], [x, y - .15, 0])); add(new RoundedBoxGeometry(2.6, .04, 1.4, 2, .01), ss, [0, -.5, 0]); g.rotation.set(.35, .7, 0); break; }
  }
  return g;
}

/* ---------- stage ---------- */
function stage(canvas, { fov = 32, z = 6, exposure = 1 } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = exposure;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(renderer), .04).texture;
  const cam = new THREE.PerspectiveCamera(fov, 1, .1, 100); cam.position.set(0, 0, z);
  let w = 0, h = 0;
  const size = () => { const r = canvas.getBoundingClientRect(); if (!r.width || !r.height) return; w = r.width; h = r.height; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  new ResizeObserver(size).observe(canvas); size();
  let vis = true;
  new IntersectionObserver(es => { vis = es[0].isIntersecting; }, { rootMargin: '100px' }).observe(canvas);
  return { renderer, scene, cam, get vis() { return vis; }, get w() { return w; }, get h() { return h; } };
}

const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
addEventListener('pointermove', e => { mouse.tx = e.clientX / innerWidth - .5; mouse.ty = e.clientY / innerHeight - .5; }, { passive: true });

/* ---------- HERO ---------- */
function hero() {
  const canvas = document.getElementById('heroGL'); if (!canvas) return;
  const S = stage(canvas, { fov: 30, z: 7.2, exposure: 1.05 });
  const { scene, cam, renderer } = S;
  const beamMat = steel({ envMapIntensity: .75, color: 0xb7bdc4 });
  const beam = new THREE.Mesh(ex(iShape(1.05, 1.3, .12, .095), 6.2, .015), [hotCap(), beamMat]);
  const pivot = new THREE.Group(); pivot.add(beam); scene.add(pivot);
  // glow sprite at the hot (front) cap
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  glow.scale.set(2.6, 2.6, 1); glow.position.set(0, 0, 3.15); beam.add(glow);
  const hot = new THREE.PointLight(0xff5a00, 9, 6, 1.6); hot.position.set(0, 0, 3.5); beam.add(hot);
  const key = new THREE.DirectionalLight(0xffe1c4, 2.4); key.position.set(-4, 5, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0xff6a1a, 5); rim.position.set(5, -2, -4); scene.add(rim);
  const fill = new THREE.DirectionalLight(0x8fb4ff, .6); fill.position.set(-6, -3, 2); scene.add(fill);
  scene.add(new THREE.AmbientLight(0xffffff, .15));

  let intro = window.SK_INTRO ? 1 : 0, introT = intro;
  addEventListener('sk:intro', () => { introT = 1; });
  if (window.SK_INTRO) introT = 1;
  const capLocal = new THREE.Vector3(0, 0, 3.1), v = new THREE.Vector3(), dir = new THREE.Vector3(), tgt = new THREE.Vector3();
  let t = 0;
  function layout() {
    if (S.w > 1020) return { x: 2.5, y: .9, s: .9 };
    if (S.w > 700) return { x: 2.2, y: 1.6, s: .8 };
    return { x: 1.5, y: 1.55, s: .48 };
  }
  function frame() {
    requestAnimationFrame(frame);
    if (!S.vis) return;
    t += reduce ? 0 : .006;
    intro += (introT - intro) * .03;
    mouse.x += (mouse.tx - mouse.x) * .05; mouse.y += (mouse.ty - mouse.y) * .05;
    const L = layout(), hero = canvas.parentElement, sp = Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / hero.offsetHeight));
    const k = 1 - intro;
    pivot.position.set(L.x + k * 3, L.y + k * 2 + sp * 1.4 + Math.sin(t * 1.3) * .05, 0);
    pivot.scale.setScalar(L.s);
    // aim the cut (hot) end down-left toward the viewer
    dir.set(-.75 + mouse.x * .35 + Math.sin(t) * .05, -.35 - mouse.y * .25 + sp * .4, .65).normalize();
    pivot.updateMatrixWorld();
    tgt.copy(pivot.position).add(dir);
    beam.lookAt(tgt);
    beam.rotateZ(.35 + Math.sin(t * .7) * .04 + k * 1.2 + sp * .8);
    hot.intensity = 8 + Math.sin(t * 9) * 1.2 + Math.random();
    glow.material.opacity = .55 + Math.sin(t * 7) * .08;
    renderer.render(scene, cam);
    // project hot cap for the spark emitter
    v.copy(capLocal); beam.localToWorld(v); v.project(cam);
    window.SK_HOT = { x: (v.x + 1) / 2 * S.w, y: (1 - v.y) / 2 * S.h };
  }
  frame();
}

/* ---------- EXPLORER ---------- */
function explorer() {
  const canvas = document.getElementById('exGL'); if (!canvas) return;
  const S = stage(canvas, { fov: 30, z: 7.4, exposure: 1.1 });
  const { scene, cam, renderer } = S;
  const keys = ['tmt', 'beams', 'channels', 'plates', 'coils', 'pipes', 'hollow', 'stainless'];
  const holder = new THREE.Group(); scene.add(holder);
  const items = keys.map(k => { const m = model(k); const base = m.rotation.clone(); m.visible = false; holder.add(m); return { m, base, v: 0 }; });
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(5, 5), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -1.45; scene.add(shadow);
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-3, 5, 5); scene.add(key);
  const warm = new THREE.DirectionalLight(0xff7a2a, 2.2); warm.position.set(4, -1, -3); scene.add(warm);
  scene.add(new THREE.AmbientLight(0xffffff, .3));
  let active = window.SK_ACTIVE || 0;
  addEventListener('sk:product', e => { active = e.detail; });
  // drag to spin
  let drag = false, lx = 0, spin = 0, vel = 0;
  const stageEl = canvas.parentElement; stageEl.dataset.cursor = 'Drag';
  canvas.style.touchAction = 'pan-y';
  canvas.addEventListener('pointerdown', e => { drag = true; lx = e.clientX; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => { if (!drag) return; vel = (e.clientX - lx) * .008; spin += vel; lx = e.clientX; });
  const up = () => { drag = false; }; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  let t = 0;
  function frame() {
    requestAnimationFrame(frame);
    if (!S.vis) return;
    t += reduce ? 0 : .01;
    if (!drag) { vel *= .94; spin += vel + (reduce ? 0 : .0035); }
    items.forEach((it, i) => {
      const target = i === active ? 1 : 0;
      it.v += (target - it.v) * .085;
      it.m.visible = it.v > .01;
      if (!it.m.visible) return;
      const e = 1 - Math.pow(1 - it.v, 3);
      it.m.scale.setScalar(.92 * e);
      it.m.rotation.set(it.base.x + mouse.y * .15, it.base.y + spin + (1 - e) * 2.2 * (i === active ? -1 : 1), it.base.z + mouse.x * .05);
      it.m.position.y = Math.sin(t) * .06 + (1 - e) * -.6;
    });
    shadow.material.opacity = .8 + Math.sin(t) * .1;
    renderer.render(scene, cam);
  }
  frame();
}

try {
  const test = document.createElement('canvas');
  if (!(test.getContext('webgl2') || test.getContext('webgl'))) throw new Error('no webgl');
  hero(); explorer();
  document.documentElement.classList.add('has-gl');
} catch (err) {
  console.warn('3D disabled:', err.message);
}

export { model, stage, mouse, THREE };
