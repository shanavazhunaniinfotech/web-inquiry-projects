import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const gsap = window.gsap;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = t => t * t * (3 - 2 * t);
const isTouch = matchMedia('(pointer:coarse)').matches;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

const stageEl = $('#foundry');
const fxCanvas = $('#fx');
const fx = fxCanvas.getContext('2d');

/* =========================================================
   SOUND (all synthesised, no files)
   ========================================================= */
const Snd = (() => {
  let ctx, master, nbuf, on = true;
  const loops = {};
  function ac() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = on ? 0.55 : 0;
      master.connect(ctx.destination);
      nbuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const d = nbuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function noise({ dur = .3, type = 'bandpass', freq = 1000, q = 1, gain = .4, attack = .004, to }) {
    const c = ac(); if (!c) return;
    const s = c.createBufferSource(); s.buffer = nbuf; s.loop = true;
    const f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    if (to) f.frequency.exponentialRampToValueAtTime(to, c.currentTime + dur);
    const g = c.createGain(); const t = c.currentTime;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(f).connect(g).connect(master); s.start(t, Math.random()); s.stop(t + dur + .05);
  }
  function tone({ freq = 440, to, dur = .3, type = 'sine', gain = .2, attack = .004, delay = 0 }) {
    const c = ac(); if (!c) return;
    const o = c.createOscillator(); o.type = type; const t = c.currentTime + delay;
    o.frequency.setValueAtTime(freq, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g).connect(master); o.start(t); o.stop(t + dur + .05);
  }
  function loop(name) {
    if (loops[name]) return loops[name];
    const c = ac(); if (!c) return null;
    const g = c.createGain(); g.gain.value = 0; g.connect(master);
    if (name === 'hum') {
      [48, 72.3].forEach((fq, i) => { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = fq; const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 260 + i * 120; o.connect(f).connect(g); o.start(); });
    } else if (name === 'laser') {
      const o = c.createOscillator(); o.type = 'square'; o.frequency.value = 2100;
      const lfo = c.createOscillator(); lfo.frequency.value = 37; const lg = c.createGain(); lg.gain.value = 240; lfo.connect(lg).connect(o.frequency); lfo.start();
      const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 2600; f.Q.value = 2;
      const og = c.createGain(); og.gain.value = .25; o.connect(f).connect(og).connect(g); o.start();
      const s = c.createBufferSource(); s.buffer = nbuf; s.loop = true; const nf = c.createBiquadFilter(); nf.type = 'highpass'; nf.frequency.value = 5000; s.connect(nf).connect(g); s.start();
    } else if (name === 'pour') {
      const s = c.createBufferSource(); s.buffer = nbuf; s.loop = true;
      const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 700; f.Q.value = 1.4;
      const lfo = c.createOscillator(); lfo.frequency.value = 9; const lg = c.createGain(); lg.gain.value = 260; lfo.connect(lg).connect(f.frequency); lfo.start();
      s.connect(f).connect(g); s.start();
    }
    loops[name] = { set(v) { g.gain.setTargetAtTime(v, ctx.currentTime, .05); } };
    return loops[name];
  }
  return {
    unlock: ac,
    toggle() { on = !on; if (master) master.gain.setTargetAtTime(on ? .55 : 0, ctx.currentTime, .05); return on; },
    set(name, v) { const l = loop(name); if (l) l.set(v); },
    thunk() { tone({ freq: 90, to: 38, dur: .5, gain: .6, type: 'sine' }); noise({ dur: .35, type: 'lowpass', freq: 400, gain: .5 }); tone({ freq: 1800, dur: .9, gain: .05, delay: .02 }); tone({ freq: 2710, dur: .7, gain: .035, delay: .02 }); },
    shing() { noise({ dur: 1.1, type: 'bandpass', freq: 1800, to: 9000, q: 3, gain: .25, attack: .05 }); tone({ freq: 3200, dur: 1.2, gain: .04, delay: .1 }); tone({ freq: 4790, dur: 1, gain: .025, delay: .15 }); },
    slap() { noise({ dur: .14, type: 'lowpass', freq: 1500, gain: .7 }); tone({ freq: 160, to: 70, dur: .18, gain: .35 }); },
    peel() { noise({ dur: .35, type: 'highpass', freq: 3000, to: 1200, gain: .14, attack: .1 }); },
    crack() { noise({ dur: .06, type: 'highpass', freq: 2500, gain: .8 }); tone({ freq: 1400, to: 500, dur: .08, gain: .3, type: 'triangle' }); },
    hiss(f = .7) { noise({ dur: 1.3 + f, type: 'bandpass', freq: 5200, to: 2600, q: .7, gain: .35 + f * .25, attack: .01 }); },
    crimp() { [930, 1370, 2210, 3010].forEach((fq, i) => tone({ freq: fq, dur: .8 - i * .12, gain: .08, delay: i * .01 })); noise({ dur: .12, type: 'lowpass', freq: 900, gain: .4 }); },
    clink(d = 0) { tone({ freq: 2400, dur: .4, gain: .08, delay: d }); tone({ freq: 3630, dur: .3, gain: .05, delay: d }); },
    tick() { tone({ freq: 1200, dur: .05, gain: .06, type: 'square' }); },
    zap() { noise({ dur: .08, type: 'highpass', freq: 4000, gain: .25 }); }
  };
})();

/* =========================================================
   RENDERER / SCENE
   ========================================================= */
const glCanvas = $('#gl');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas: glCanvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
} catch (e) {
  stageEl.insertAdjacentHTML('beforeend', '<p class="noscript">Your browser blocked WebGL, so the foundry press can\'t run here. Try Chrome, Safari or Edge.</p>');
  throw e;
}
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(30, 1, .1, 200);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), .04).texture;

const key = new THREE.DirectionalLight('#ffffff', 1.5); key.position.set(5, 9, 7); scene.add(key);
const rim = new THREE.DirectionalLight('#c8ff2e', 2.4); rim.position.set(-6, 4, -5); scene.add(rim);
const sweepL = new THREE.PointLight('#ffffff', 0, 14, 1.4); sweepL.position.set(-6, 3, 4); scene.add(sweepL);

/* ---------- can geometry (deep-draw morph) ---------- */
const H = 3.7, M = 96, SEG = 128, RD = 2.6;
const keysP = [[0, .32], [.25, .31], [.5, .26], [.7, .14], [.8, .04], [.86, 0], [.93, .02], [.985, .1], [1, .3], [1, .9], [1, 1.6], [1, 2.3], [1, H - .6], [1, H - .42], [.975, H - .26], [.92, H - .12], [.87, H - .05], [.86, H]];
const canProf = new THREE.SplineCurve(keysP.map(([x, y]) => new THREE.Vector2(x, y))).getSpacedPoints(M - 1);
const COLS = SEG + 1;
const posArr = new Float32Array(M * COLS * 3);
const uvArr = new Float32Array(M * COLS * 2);
const sinT = [], cosT = [];
for (let j = 0; j < COLS; j++) { const th = j / SEG * Math.PI * 2 + Math.PI; sinT.push(Math.sin(th)); cosT.push(Math.cos(th)); }
for (let i = 0; i < M; i++) {
  const v = clamp((canProf[i].y - .3) / (H - .72));
  for (let j = 0; j < COLS; j++) { const k = (i * COLS + j) * 2; uvArr[k] = j / SEG; uvArr[k + 1] = v; }
}
const idx = [];
for (let i = 0; i < M - 1; i++) for (let j = 0; j < SEG; j++) {
  const a = i * COLS + j, b = a + 1, c = a + COLS, d = c + 1;
  idx.push(a, b, c, b, d, c);
}
const canGeo = new THREE.BufferGeometry();
canGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
canGeo.setAttribute('uv', new THREE.BufferAttribute(uvArr, 2));
canGeo.setIndex(idx);
let morphY0 = 0;
function setMorph(t) {
  for (let i = 0; i < M; i++) {
    const u = i / (M - 1);
    const p = smooth(clamp((t - u * .5) / .5));
    const r = lerp(RD * u, canProf[i].x, p);
    const y = lerp(0, canProf[i].y - H, p);
    if (i === 0) morphY0 = y;
    for (let j = 0; j < COLS; j++) { const k = (i * COLS + j) * 3; posArr[k] = r * sinT[j]; posArr[k + 1] = y; posArr[k + 2] = r * cosT[j]; }
  }
  canGeo.attributes.position.needsUpdate = true;
  canGeo.computeVertexNormals();
  canGeo.computeBoundingSphere();
}
setMorph(0);

/* ---------- textures ---------- */
const TW = 2048, TH = 1024;
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const mapC = mk(TW, TH), artC = mk(TW, TH), burnC = mk(TW, TH), cutC = mk(TW, TH), stickC = mk(TW, TH), hotC = mk(TW / 2, TH / 2);
const mapX = mapC.getContext('2d'), artX = artC.getContext('2d'), burnX = burnC.getContext('2d'), cutX = cutC.getContext('2d'), stickX = stickC.getContext('2d'), hotX = hotC.getContext('2d');
const maxAniso = renderer.capabilities.getMaxAnisotropy();
const mapTex = new THREE.CanvasTexture(mapC); mapTex.colorSpace = THREE.SRGBColorSpace; mapTex.anisotropy = maxAniso;
const bumpTex = new THREE.CanvasTexture(cutC);
const hotTex = new THREE.CanvasTexture(hotC); hotTex.colorSpace = THREE.SRGBColorSpace;
const brushC = mk(512, 512); {
  const b = brushC.getContext('2d'); b.fillStyle = '#c8c8c8'; b.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2600; i++) { const g = 140 + Math.random() * 115 | 0; b.fillStyle = `rgba(${g},${g},${g},.55)`; b.fillRect(Math.random() * 512, Math.random() * 512, 30 + Math.random() * 300, Math.random() < .2 ? 2 : 1); }
}
const brushTex = new THREE.CanvasTexture(brushC); brushTex.wrapS = brushTex.wrapT = THREE.RepeatWrapping; brushTex.repeat.set(2, 4);

const canMat = new THREE.MeshPhysicalMaterial({
  color: 0xffffff, map: mapTex, metalness: 1, roughness: .3, side: THREE.DoubleSide,
  emissive: 0xffffff, emissiveMap: hotTex, emissiveIntensity: 2.4,
  bumpMap: bumpTex, bumpScale: -1.4, envMapIntensity: 1.2
});
const canMesh = new THREE.Mesh(canGeo, canMat);
const pivot = new THREE.Group(); pivot.position.y = H; pivot.add(canMesh); scene.add(pivot);

const shadowTex = (() => { const c = mk(256, 256), x = c.getContext('2d'); const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(0,0,0,.85)'); g.addColorStop(.45, 'rgba(0,0,0,.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(c); })();
const shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
shadow.rotation.x = -Math.PI / 2; shadow.position.y = -H + .004; shadow.material.opacity = 0; pivot.add(shadow);

/* ---------- forge rig ---------- */
const steelMat = new THREE.MeshStandardMaterial({ color: '#2b2e34', metalness: .85, roughness: .32 });
const die = new THREE.Mesh(new THREE.LatheGeometry([[1.06, -.22], [3.3, -.22], [3.3, -.01], [1.06, -.01], [1.06, -.22]].map(([x, y]) => new THREE.Vector2(x, y)), 96), steelMat);
die.position.y = H; scene.add(die);
const dieGlow = new THREE.Mesh(new THREE.TorusGeometry(1.08, .012, 8, 128), new THREE.MeshBasicMaterial({ color: '#c8ff2e' }));
dieGlow.rotation.x = Math.PI / 2; dieGlow.position.y = H - .005; scene.add(dieGlow);
const punch = new THREE.Group();
const punchBody = new THREE.Mesh(new THREE.CylinderGeometry(.96, .96, 4, 64), new THREE.MeshStandardMaterial({ color: '#3a3e45', metalness: 1, roughness: .18 }));
punchBody.position.y = 2; punch.add(punchBody);
const punchBand = new THREE.Mesh(new THREE.CylinderGeometry(.965, .965, .05, 64), new THREE.MeshBasicMaterial({ color: '#c8ff2e' }));
punchBand.position.y = .6; punch.add(punchBand);
scene.add(punch);
let punchHover = 1;

/* ---------- fill: liquid + bubbles ---------- */
const liqGeo = new THREE.CylinderGeometry(.93, .93, 1, 64, 1, false); liqGeo.translate(0, .5, 0);
const liqMat = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: .55, roughness: .15, metalness: 0, transparent: true, opacity: .95 });
const liquid = new THREE.Mesh(liqGeo, liqMat); liquid.position.y = .3 - H; liquid.scale.y = .001; liquid.visible = false; pivot.add(liquid);
const NB = 520; const bPos = new Float32Array(NB * 3); const bSp = new Float32Array(NB);
for (let i = 0; i < NB; i++) { const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * .82; bPos[i * 3] = Math.sin(a) * r; bPos[i * 3 + 1] = .32 - H + Math.random() * .2; bPos[i * 3 + 2] = Math.cos(a) * r; bSp[i] = .35 + Math.random() * .9; }
const bubGeo = new THREE.BufferGeometry(); bubGeo.setAttribute('position', new THREE.BufferAttribute(bPos, 3)); bubGeo.setDrawRange(0, 0);
const bubbles = new THREE.Points(bubGeo, new THREE.PointsMaterial({ color: '#ffffff', size: .05, transparent: true, opacity: .85, depthWrite: false }));
bubbles.visible = false; pivot.add(bubbles);

/* ---------- seal: lid, tab, rollers ---------- */
const lidMat = new THREE.MeshPhysicalMaterial({ color: '#dfe3e8', metalness: 1, roughness: .26, side: THREE.DoubleSide, clearcoat: .4 });
const lid = new THREE.Group();
const lidBody = new THREE.Mesh(new THREE.LatheGeometry([[0, -.07], [.6, -.07], [.64, -.05], [.68, -.11], [.78, -.12], [.84, -.06], [.865, .03], [.9, .075], [.925, .045], [.905, -.02]].map(([x, y]) => new THREE.Vector2(x, y)), 96), lidMat);
lid.add(lidBody);
const rivet = new THREE.Mesh(new THREE.CylinderGeometry(.06, .07, .04, 24), lidMat); rivet.position.y = -.05; lid.add(rivet);
const score = new THREE.Mesh(new THREE.RingGeometry(.15, .175, 40), new THREE.MeshBasicMaterial({ color: '#555a61', side: THREE.DoubleSide }));
score.rotation.x = -Math.PI / 2; score.scale.set(1, 1.3, 1); score.position.set(0, -.066, .42); lid.add(score);
const opening = new THREE.Mesh(new THREE.CircleGeometry(.155, 40), new THREE.MeshBasicMaterial({ color: '#050505', side: THREE.DoubleSide }));
opening.rotation.x = -Math.PI / 2; opening.position.set(0, -.064, .42); opening.scale.set(.001, .001, .001); lid.add(opening);
const tabShape = new THREE.Shape();
(() => { const w = .17, y0 = -.44, y1 = .16, r = .1; tabShape.moveTo(-w + r, y0); tabShape.lineTo(w - r, y0); tabShape.quadraticCurveTo(w, y0, w, y0 + r); tabShape.lineTo(w * .8, y1 - .05); tabShape.quadraticCurveTo(w * .7, y1, 0, y1); tabShape.quadraticCurveTo(-w * .7, y1, -w * .8, y1 - .05); tabShape.lineTo(-w, y0 + r); tabShape.quadraticCurveTo(-w, y0, -w + r, y0); const hole = new THREE.Path(); hole.absellipse(0, -.29, .095, .075, 0, Math.PI * 2, true); tabShape.holes.push(hole); })();
const tabMat = new THREE.MeshPhysicalMaterial({ color: '#c8ff2e', metalness: 1, roughness: .25 });
const tab = new THREE.Mesh(new THREE.ExtrudeGeometry(tabShape, { depth: .02, bevelEnabled: true, bevelThickness: .006, bevelSize: .006, bevelSegments: 2 }), tabMat);
tab.rotation.x = Math.PI / 2;
const tabPivot = new THREE.Group(); tabPivot.position.set(0, -.03, .0); tabPivot.add(tab); lid.add(tabPivot);
lid.position.y = 2.6; lid.visible = false; pivot.add(lid);
const rollers = new THREE.Group();
[0, Math.PI].forEach(a => { const r = new THREE.Mesh(new THREE.CylinderGeometry(.17, .17, .34, 32), new THREE.MeshStandardMaterial({ color: '#4a4f57', metalness: 1, roughness: .2 })); r.position.set(Math.sin(a) * 1.12, -.02, Math.cos(a) * 1.12); rollers.add(r); });
rollers.visible = false; pivot.add(rollers);

/* ---------- line / turntable ---------- */
const lineGroup = new THREE.Group(); lineGroup.visible = false; scene.add(lineGroup);
const beltC = mk(256, 64); { const b = beltC.getContext('2d'); b.fillStyle = '#16171a'; b.fillRect(0, 0, 256, 64); for (let x = 0; x < 256; x += 32) { b.fillStyle = '#26282d'; b.fillRect(x, 0, 14, 64); b.fillStyle = '#ffffff10'; b.fillRect(x, 0, 2, 64); } }
const beltTex = new THREE.CanvasTexture(beltC); beltTex.wrapS = THREE.RepeatWrapping; beltTex.repeat.set(12, 1); beltTex.colorSpace = THREE.SRGBColorSpace;
const belt = new THREE.Mesh(new THREE.BoxGeometry(15, .3, 2.6), [steelMat, steelMat, new THREE.MeshStandardMaterial({ map: beltTex, roughness: .8 }), steelMat, steelMat, steelMat]);
belt.position.set(-1.5, -.15, 0); lineGroup.add(belt);
[-1.35, 1.35].forEach(z => { const r = new THREE.Mesh(new THREE.BoxGeometry(15, .08, .08), new THREE.MeshStandardMaterial({ color: '#cfd3d8', metalness: 1, roughness: .2 })); r.position.set(-1.5, .25, z); lineGroup.add(r); });
const railGlow = new THREE.Mesh(new THREE.BoxGeometry(15, .02, .02), new THREE.MeshBasicMaterial({ color: '#c8ff2e' })); railGlow.position.set(-1.5, .02, 1.32); lineGroup.add(railGlow);

const packGroup = new THREE.Group(); packGroup.position.x = 7; packGroup.visible = false; scene.add(packGroup);
const platterMat = new THREE.MeshStandardMaterial({ color: '#141518', metalness: .7, roughness: .35 });
const platter = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 4.5, .3, 96), platterMat); platter.position.y = -.15; packGroup.add(platter);
const platterRing = new THREE.Mesh(new THREE.TorusGeometry(4.46, .025, 8, 160), new THREE.MeshBasicMaterial({ color: '#c8ff2e' })); platterRing.rotation.x = Math.PI / 2; platterRing.position.y = -.01; packGroup.add(platterRing);
const bigShadow = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: .9 })); bigShadow.rotation.x = -Math.PI / 2; bigShadow.position.y = .004; packGroup.add(bigShadow);
const SLOTS = [[-2.1, -1.05], [0, -1.05], [2.1, -1.05], [-2.1, 1.05], [0, 1.05], [2.1, 1.05]];
const OUR_SLOT = 3;
const carrier = new THREE.Group(); carrier.visible = false; packGroup.add(carrier);
const ringMat = new THREE.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: .6, roughness: .1, metalness: 0, clearcoat: 1 });
SLOTS.forEach(([x, z]) => { const r = new THREE.Mesh(new THREE.TorusGeometry(1.05, .06, 10, 64), ringMat); r.rotation.x = Math.PI / 2; r.position.set(x, H - .62, z); carrier.add(r); });
const clones = [];

/* =========================================================
   STATE
   ========================================================= */
const S = {
  stage: 'idle', forgeT: 0, forgeDone: false, holdPress: false,
  finish: null, color: null, hex: null, fizz: 0, fizzBonus: 0, level: 0, vols: [],
  tool: 'free', band: 0, etches: 0, stickers: 0,
  seamT: 0, seamDone: false, holdSeam: false, cracked: false,
  rec: [], batch: String(1000 + (Math.random() * 8999 | 0)),
  spin: .35, flood: 0
};
const neon = new THREE.Color('#c8ff2e');
const LIQ = [
  { name: 'Yuzu Volt', hex: '#d7ff1f', fizz: .9 },
  { name: 'Blood Orange', hex: '#ff5a1f', fizz: .6 },
  { name: 'Ultraviolet', hex: '#8a4dff', fizz: .75 },
  { name: 'Glacier Tonic', hex: '#3fe0ff', fizz: 1 },
  { name: 'Hibiscus', hex: '#ff2d8a', fizz: .45 }
].map(l => ({ ...l, col: new THREE.Color(l.hex) }));
S.vols = LIQ.map(() => 0);

function setNeon(c) {
  neon.copy(c);
  const hex = '#' + c.getHexString();
  document.documentElement.style.setProperty('--neon', hex);
  rim.color.copy(c); dieGlow.material.color.copy(c); punchBand.material.color.copy(c);
  platterRing.material.color.copy(c); railGlow.material.color.copy(c); tabMat.color.copy(c).lerp(new THREE.Color('#ffffff'), .15);
}

/* =========================================================
   ART / ETCH / STICKER CANVAS
   ========================================================= */
const BASE = { raw: '#c9cdd3', brushed: '#d0d4d9', matte: '#b1b6bd', holographic: '#e7ebf0' };
function hexA(hex, a) { const c = new THREE.Color(hex); return `rgba(${c.r * 255 | 0},${c.g * 255 | 0},${c.b * 255 | 0},${a})`; }
function srgb(hex) { const n = parseInt(hex.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
function rgbaS(hex, a) { const [r, g, b] = srgb(hex); return `rgba(${r},${g},${b},${a})`; }
function mixS(h1, h2, t) { const a = srgb(h1), b = srgb(h2); return '#' + a.map((v, i) => Math.round(lerp(v, b[i], t)).toString(16).padStart(2, '0')).join(''); }
function baseTone() {
  if (S.finish === 'anodized') return S.hex ? mixS(S.hex, '#1d232b', .4) : '#7f95b0';
  return BASE[S.finish || 'raw'];
}
function rng(seed) { return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
function drawArt(flood = S.flood) {
  const c = artX;
  c.globalCompositeOperation = 'source-over';
  c.fillStyle = baseTone(); c.fillRect(0, 0, TW, TH);
  if (S.hex && flood > 0) {
    const hex = S.hex, top = TH - TH * .66 * flood;
    const holo = S.finish === 'holographic';
    const g = c.createLinearGradient(0, top, 0, TH);
    g.addColorStop(0, rgbaS(hex, 0)); g.addColorStop(.16, rgbaS(hex, holo ? .7 : .96)); g.addColorStop(1, rgbaS(mixS(hex, '#000000', .45), holo ? .8 : 1));
    c.fillStyle = g; c.fillRect(0, top, TW, TH - top);
    const r = rng(77); const n = Math.round(40 + (S.fizz) * 190);
    for (let i = 0; i < n; i++) {
      const x = r() * TW, y = TH - Math.pow(r(), .8) * TH * .6, rad = 3 + Math.pow(r(), 3) * 30;
      if (y < top + 30) continue;
      c.beginPath(); c.arc(x, y, rad, 0, 6.283);
      c.fillStyle = 'rgba(255,255,255,.1)'; c.fill(); c.lineWidth = Math.max(1.5, rad * .12); c.strokeStyle = 'rgba(255,255,255,.4)'; c.stroke();
      c.beginPath(); c.arc(x - rad * .35, y - rad * .35, rad * .22, 0, 6.283); c.fillStyle = 'rgba(255,255,255,.55)'; c.fill();
    }
    if (flood >= 1) {
      const nh = '#' + neon.getHexString();
      c.fillStyle = nh; c.fillRect(0, TH * .34 - 8, TW, 8);
      c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(0, TH * .34 + 10, TW, 2);
      c.font = '700 22px "Space Mono"'; c.fillStyle = 'rgba(0,0,0,.6)'; c.textBaseline = 'alphabetic';
      c.fillText(`THE CAN FOUNDRY · BATCH ${S.batch} · ${hex.toUpperCase()} · ${(330).toString()} ML`, 40, TH - 36);
    }
  }
  S.dirty = true;
}
function composite() {
  mapX.drawImage(artC, 0, 0); mapX.drawImage(burnC, 0, 0); mapX.drawImage(cutC, 0, 0); mapX.drawImage(stickC, 0, 0);
  mapTex.needsUpdate = true; bumpTex.needsUpdate = true; S.dirty = false;
}
function wrapDraw(ctx, fn, w = TW) { for (const o of [-w, 0, w]) { ctx.save(); ctx.translate(o, 0); fn(ctx); ctx.restore(); } }
drawArt(0); composite();

/* =========================================================
   CAMERA RIG
   ========================================================= */
const CAM = {
  idle: [0, H + 5.6, 14.5, 0, H - .9, 0],
  forge: [0, H * .8 + 3, 17.5, 0, H * .62, 0],
  fill: [0, H + 5.6, 12, 0, H * .46, 0],
  dress: [0, H * .6 + 1.2, 12.6, 0, H * .58, 0],
  seal: [0, H + 4.4, 10.8, 0, H * .7, 0],
  line: [2.6, 7.4, 20, 3.2, 1.4, 0],
  done: [0, 8, 16.5, 0, 1.5, 0]
};
const rig = { px: 0, py: 0, pz: 0, lx: 0, ly: 0, lz: 0, off: .1, shake: 0 };
[rig.px, rig.py, rig.pz, rig.lx, rig.ly, rig.lz] = CAM.idle;
function camTo(name, dur = 1.4, ease = 'power3.inOut') {
  const c = CAM[name];
  return gsap.to(rig, { px: c[0], py: c[1], pz: c[2], lx: c[3], ly: c[4], lz: c[5], duration: dur, ease });
}
let W = 1, Hh = 1;
const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
function resize() {
  const r = stageEl.getBoundingClientRect();
  W = Math.max(1, r.width); Hh = Math.max(1, r.height);
  renderer.setSize(W, Hh, false);
  camera.aspect = W / Hh; camera.updateProjectionMatrix();
  const dpr = Math.min(devicePixelRatio, 2);
  fxCanvas.width = W * dpr; fxCanvas.height = Hh * dpr; fx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
function applyCamera() {
  const aspect = W / Hh;
  const k = aspect < 1 ? clamp(1 + (1 - aspect) * 1.35, 1, 1.95) : (aspect < 1.25 ? 1.12 : 1);
  const lx = rig.lx, ly = rig.ly, lz = rig.lz;
  const px = lx + (rig.px - lx) * k + mouse.sx * .5, py = ly + (rig.py - ly) * k + mouse.sy * .35, pz = lz + (rig.pz - lz) * k;
  camera.position.set(px + (Math.random() - .5) * rig.shake, py + (Math.random() - .5) * rig.shake, pz);
  camera.lookAt(lx, ly, lz);
  const off = W > 1000 ? rig.off : 0;
  if (aspect < 1) { camera.setViewOffset(W, Hh, 0, -Hh * .04, W, Hh); }
  else camera.setViewOffset(W, Hh, -W * off, 0, W, Hh);
}

/* =========================================================
   HUD
   ========================================================= */
const COPY = {
  idle: ['<span>Alexandra Zonaras</span> · Custom aluminium cans', "Make the can.<br><em>Don't pick it.</em>", 'No swatches. No sliders. A flat disc of raw aluminium is waiting on the press. Forge it, fill it, dress it and seal it with your own hands.'],
  forge: ['<span>Station 01</span> · Forge', 'Draw it from<br><em>a flat disc.</em>', 'Keep holding the press. 320 tonnes pull 0.27 mm of aluminium into one seamless body.'],
  finish: ['<span>Station 01</span> · Forge', 'Now strike<br><em>a finish.</em>', 'Choose how the metal meets the light and watch it sweep across the body. Strike another to compare.'],
  fill: ['<span>Station 02</span> · Fill', 'Pour your<br><em>colour in.</em>', isTouch ? 'Drag or tilt the can under a tap and hold to pour. Mix taps. Shake while it fills for more fizz. Whatever you pour becomes the can.' : 'Drag the can under a tap and hold to pour. Mix taps if you like, and shake it while it fills for more fizz. Whatever you pour becomes the can.'],
  dress: ['<span>Station 03</span> · Dress', 'Burn it.<br><em>Slap it.</em>', isTouch ? 'Your finger is the laser. Draw on the metal to etch, or burn a word. Drag stickers off the sheet and slap them on. Drag beside the can to turn it.' : 'Your cursor is the laser. Click and drag on the metal to etch, or burn a word. Peel stickers off the sheet and slap them on. Drag the empty stage to turn the can.'],
  seal: ['<span>Station 04</span> · Seal', 'Crimp.<br><em>Crack.</em> Pack.', 'Hold the seamer to roll the lid onto the neck.'],
  tab: ['<span>Station 04</span> · Seal', 'Sealed.<br>Now <em>crack it.</em>', 'Click the tab on the can, or hit the button. Listen for the hiss.'],
  line: ['<span>Station 04</span> · Seal', 'Onto<br><em>the line.</em>', 'Your can rides the conveyor into a six-pack with five of its twins.'],
  done: ['<span>Line complete</span> · Batch ' + S.batch, 'Yours, on<br><em>the turntable.</em>', 'Drag to spin it. Share the link, save the poster, or put the run on order.']
};
function hud(key) {
  const [eb, t, l] = COPY[key];
  const box = $('.hud__copy');
  $('#hudEyebrow').innerHTML = eb; $('#hudTitle').innerHTML = t; $('#hudLine').textContent = l;
  box.classList.remove('swap'); void box.offsetWidth; box.classList.add('swap');
}
const ORDER = ['forge', 'fill', 'dress', 'seal'];
function setStage(s) {
  S.stage = s;
  stageEl.dataset.stage = s;
  const railKey = s === 'idle' ? null : (s === 'line' || s === 'done') ? 'done' : s;
  $$('#rail li').forEach(li => {
    const i = ORDER.indexOf(li.dataset.s), cur = railKey === 'done' ? 4 : ORDER.indexOf(railKey);
    li.classList.toggle('on', i === cur); li.classList.toggle('done', i < cur);
  });
  $$('.dock__panel').forEach(p => p.classList.toggle('on', p.dataset.for.split(' ').includes(s)));
  readout();
}
function readout() {
  const r = $('#readout'); let rows = [];
  const hex = S.hex ? S.hex.toUpperCase() : '—';
  const fz = (2 + S.fizz * 2.2).toFixed(1);
  switch (S.stage) {
    case 'idle': case 'forge':
      rows = [['Disc Ø', '136 mm'], ['Gauge', '0.27 mm'], ['Alloy', '3104-H19'], ['Press', `<span class="n">${Math.round(S.forgeT * 320)} t</span>`]];
      if (S.forgeDone) rows = [['Body', '330 ml · seamless'], ['Wall', '0.097 mm'], ['Finish', `<span class="n">${S.finish ? S.finish.toUpperCase() : 'pick one'}</span>`]];
      break;
    case 'fill': {
      const tot = S.vols.reduce((a, b) => a + b, 0) || 1;
      const blend = LIQ.map((l, i) => S.vols[i] > .01 ? `${l.name.split(' ')[0]} ${Math.round(S.vols[i] / tot * 100)}%` : null).filter(Boolean).join(' · ') || 'empty';
      rows = [['Volume', `${Math.round(clamp(S.level, 0, 1) * 330)} ml`], ['CO₂', `${S.level > 0 ? fz : '0.0'} vol`], ['Colour', `<span class="n">${hex}</span>`], ['Blend', blend]];
      break;
    }
    case 'dress': rows = [['Laser', '50 W fibre'], ['Etches', S.etches], ['Stickers', S.stickers], ['Colour', `<span class="n">${hex}</span>`]]; break;
    default: rows = [['Finish', (S.finish || 'brushed').toUpperCase()], ['Colour', `<span class="n">${hex}</span>`], ['CO₂', `${fz} vol`], ['Dressing', `${S.etches} etch · ${S.stickers} stk`]];
  }
  r.innerHTML = rows.map(([a, b]) => `<div><span>${a}</span><b>${b}</b></div>`).join('');
}
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }

/* =========================================================
   PARTICLES (fx overlay)
   ========================================================= */
const parts = [];
function spark(x, y, n = 6, col = null, spread = 1, up = 1) {
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.6 * spread, sp = 160 + Math.random() * 420;
    parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * up, life: 0, max: .35 + Math.random() * .5, k: 'spark', col: col || (Math.random() < .5 ? '#ffd27a' : '#ffffff') });
  }
}
function smoke(x, y) { parts.push({ x, y, vx: (Math.random() - .5) * 20, vy: -30 - Math.random() * 30, life: 0, max: 1.2, k: 'smoke', r: 6 + Math.random() * 8 }); }
function drop(x, y, col, n = 3) { for (let i = 0; i < n; i++) parts.push({ x, y, vx: (Math.random() - .5) * 160, vy: -80 - Math.random() * 160, life: 0, max: .5 + Math.random() * .3, k: 'drop', col, r: 2 + Math.random() * 3 }); }
function mist(x, y, n, col) {
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (Math.random() - .5) * .9, sp = 200 + Math.random() * 700;
    parts.push({ x: x + (Math.random() - .5) * 10, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0, max: .6 + Math.random() * .9, k: Math.random() < .35 ? 'drop' : 'mist', col: Math.random() < .5 ? col : '#ffffff', r: 1.5 + Math.random() * 3.5 });
  }
}
function drawParts(dt) {
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i]; p.life += dt;
    if (p.life > p.max) { parts.splice(i, 1); continue; }
    const k = 1 - p.life / p.max;
    if (p.k === 'smoke') { p.x += p.vx * dt; p.y += p.vy * dt; p.r += dt * 18; fx.globalCompositeOperation = 'source-over'; fx.fillStyle = `rgba(160,165,175,${.12 * k})`; fx.beginPath(); fx.arc(p.x, p.y, p.r, 0, 6.283); fx.fill(); continue; }
    p.vy += (p.k === 'mist' ? 260 : 1100) * dt; p.vx *= (p.k === 'mist' ? .985 : 1);
    const ox = p.x, oy = p.y; p.x += p.vx * dt; p.y += p.vy * dt;
    fx.globalCompositeOperation = 'lighter';
    if (p.k === 'spark') { fx.strokeStyle = p.col; fx.globalAlpha = k; fx.lineWidth = 1.6; fx.beginPath(); fx.moveTo(ox, oy); fx.lineTo(p.x, p.y); fx.stroke(); fx.globalAlpha = 1; }
    else { fx.fillStyle = p.col; fx.globalAlpha = k * (p.k === 'mist' ? .5 : .9); fx.beginPath(); fx.arc(p.x, p.y, p.r * (p.k === 'mist' ? (1 + p.life * 2) : 1), 0, 6.283); fx.fill(); fx.globalAlpha = 1; }
  }
  fx.globalCompositeOperation = 'source-over';
}

/* =========================================================
   PROJECTION HELPERS
   ========================================================= */
const _v = new THREE.Vector3();
function toScreen(v3) { _v.copy(v3).project(camera); return { x: (_v.x + 1) / 2 * W, y: (1 - _v.y) / 2 * Hh, z: _v.z }; }
function uvToWorld(u, v, r = 1.01) {
  const th = u * Math.PI * 2 + Math.PI;
  const p = new THREE.Vector3(Math.sin(th) * r, .3 + v * (H - .72) - H, Math.cos(th) * r);
  return canMesh.localToWorld(p);
}
const ray = new THREE.Raycaster();
const ndc = new THREE.Vector2();
function localXY(e) { const r = stageEl.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
function hitCan(x, y) {
  ndc.set(x / W * 2 - 1, -(y / Hh) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const hits = ray.intersectObject(canMesh, false);
  for (const h of hits) {
    const n = h.face.normal.clone().transformDirection(canMesh.matrixWorld);
    if (n.dot(ray.ray.direction) > 0) continue;
    if (!h.uv || h.uv.y < .015 || h.uv.y > .985) return null;
    return h;
  }
  return null;
}
const plane0 = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
function worldXAt(x, y) { ndc.set(x / W * 2 - 1, -(y / Hh) * 2 + 1); ray.setFromCamera(ndc, camera); const p = new THREE.Vector3(); return ray.ray.intersectPlane(plane0, p) ? p.x : 0; }

/* =========================================================
   STATION 01 — FORGE
   ========================================================= */
const pressBtn = $('#pressBtn');
pressBtn.classList.add('idle-pulse');
function pressDown(e) { if (e) { e.preventDefault(); pressBtn.setPointerCapture?.(e.pointerId); } if (S.forgeDone) return; Snd.unlock(); S.holdPress = true; pressBtn.classList.add('down'); pressBtn.classList.remove('idle-pulse'); if (S.stage === 'idle') { setStage('forge'); hud('forge'); } }
function pressUp() { S.holdPress = false; pressBtn.classList.remove('down'); Snd.set('hum', 0); }
pressBtn.addEventListener('pointerdown', pressDown);
['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => pressBtn.addEventListener(ev, pressUp));
pressBtn.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); pressDown(); } });
pressBtn.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') pressUp(); });
pressBtn.addEventListener('contextmenu', e => e.preventDefault());

function updateForge(dt) {
  if (S.forgeDone) return;
  if (S.holdPress) {
    if (punchHover > 0) punchHover = Math.max(0, punchHover - dt * 2.6);
    else S.forgeT = Math.min(1, S.forgeT + dt * .34);
    Snd.set('hum', .35);
    rig.shake = .03;
    if (punchHover <= 0 && Math.random() < .5) {
      const a = Math.random() * 6.283, rr = lerp(RD, 1.05, smooth(S.forgeT));
      const s = toScreen(new THREE.Vector3(Math.sin(a) * rr, H, Math.cos(a) * rr));
      spark(s.x, s.y, 2, null, .7);
    }
    if (isTouch && navigator.vibrate && Math.random() < .08) navigator.vibrate(12);
  } else rig.shake *= .85;
  setMorph(S.forgeT);
  punch.position.y = H + morphY0 + .01 + punchHover * 2.8 + (S.forgeT === 0 ? Math.sin(performance.now() / 600) * .05 : 0);
  const k = smooth(S.forgeT);
  const a = CAM.idle, b = CAM.forge;
  [rig.px, rig.py, rig.pz, rig.lx, rig.ly, rig.lz] = a.map((v, i) => lerp(v, b[i], k));
  shadow.material.opacity = k * .9;
  $('#pressArc').style.strokeDashoffset = 289 * (1 - S.forgeT);
  $('#pressLabel').textContent = S.forgeT > 0 ? `${Math.round(S.forgeT * 100)}% drawn` : 'Hold to press';
  $('#pressSub').textContent = S.forgeT > 0 ? `${Math.round(S.forgeT * 320)} t` : '320 t deep-draw';
  if (S.stage === 'forge' && Math.random() < .2) readout();
  if (S.forgeT >= 1) forgeComplete();
}
function forgeComplete() {
  S.forgeDone = true; pressUp(); rig.shake = 0;
  Snd.thunk();
  const s = toScreen(new THREE.Vector3(0, H, 1)); spark(s.x, s.y, 30);
  gsap.to(punch.position, { y: H + 9, duration: 1.2, ease: 'power2.in' });
  gsap.to(die.position, { y: -1, duration: 1.1, ease: 'power2.in', delay: .2 });
  gsap.to(dieGlow.position, { y: -1, duration: 1.1, ease: 'power2.in', delay: .2, onComplete: () => { die.visible = dieGlow.visible = punch.visible = false; } });
  gsap.to(pressBtn, { autoAlpha: 0, scale: .6, duration: .4, onComplete: () => { pressBtn.hidden = true; $('#finishes').hidden = false; $('#finishes').classList.add('pop'); } });
  gsap.to(pivot.rotation, { y: Math.PI * 2, duration: 1.6, ease: 'power3.out', onComplete: () => { pivot.rotation.y = 0; } });
  hud('finish'); readout();
}
const FIN = {
  brushed: { metalness: 1, roughness: .42, roughnessMap: brushTex, anisotropy: .8, clearcoat: 0, iridescence: 0, sheen: 0 },
  anodized: { metalness: 1, roughness: .2, roughnessMap: null, anisotropy: 0, clearcoat: .8, clearcoatRoughness: .12, iridescence: 0, sheen: 0 },
  matte: { metalness: .4, roughness: .78, roughnessMap: null, anisotropy: 0, clearcoat: 0, iridescence: 0, sheen: .4, sheenRoughness: .8, sheenColor: new THREE.Color('#ffffff') },
  holographic: { metalness: 1, roughness: .12, roughnessMap: null, anisotropy: 0, clearcoat: .6, clearcoatRoughness: .05, iridescence: 1, iridescenceIOR: 1.9, iridescenceThicknessRange: [120, 900], sheen: 0 }
};
function applyFinish(name, quiet = false) {
  S.finish = name;
  const f = FIN[name];
  Object.entries(f).forEach(([k, v]) => { canMat[k] = v; });
  canMat.needsUpdate = true;
  lidMat.iridescence = name === 'holographic' ? 1 : 0; lidMat.roughness = name === 'matte' ? .7 : .26; lidMat.needsUpdate = true;
  drawArt();
  if (quiet) return;
  Snd.shing();
  const sw = $('#sweep'); sw.classList.remove('go'); void sw.offsetWidth; sw.classList.add('go');
  gsap.fromTo(sweepL.position, { x: -7 }, { x: 7, duration: 1.2, ease: 'power2.inOut' });
  gsap.fromTo(sweepL, { intensity: 0 }, { intensity: 60, duration: .6, yoyo: true, repeat: 1, ease: 'sine.inOut' });
  gsap.to(pivot.rotation, { y: pivot.rotation.y + Math.PI, duration: 1.3, ease: 'power3.out' });
}
$$('#finishes .key').forEach(k => k.addEventListener('click', () => {
  $$('#finishes .key').forEach(x => x.classList.toggle('is-on', x === k));
  applyFinish(k.dataset.finish);
  $('#finishes .go').disabled = false;
  readout();
}));

/* =========================================================
   STATION 02 — FILL
   ========================================================= */
const tapsEl = $('#taps');
tapsEl.innerHTML = LIQ.map((l, i) => `<div class="tap" data-i="${i}" style="--c:${l.hex}"><span class="tap__pipe"></span><span class="tap__tank"><i class="tap__glass"></i></span><span class="tap__nozzle"></span><span class="tap__name">${l.name}</span></div>`).join('');
const tapEls = $$('.tap', tapsEl);
const fill = { x: 0, vx: 0, target: 0, holding: false, range: 3, tap: -1, lastWarn: 0 };
function enterFill() {
  setStage('fill'); hud('fill');
  camTo('fill', 1.6);
  gsap.to(pivot.rotation, { y: 0, duration: 1 });
  canMat.transparent = true; canMat.opacity = 1; canMat.depthWrite = false; canMat.side = THREE.FrontSide; canMat.needsUpdate = true;
  gsap.to(canMat, { opacity: .24, duration: 1, delay: .4 });
  bubbles.visible = true;
  setTimeout(() => { fill.range = calcFillRange(); }, 1700);
}
function calcFillRange() {
  if (!tapEls.length) return 3;
  const sr = stageEl.getBoundingClientRect();
  const a = tapEls[0].getBoundingClientRect(), b = tapEls[tapEls.length - 1].getBoundingClientRect();
  const y = Hh * .5;
  return Math.max(Math.abs(worldXAt(a.left + a.width / 2 - sr.left, y)), Math.abs(worldXAt(b.left + b.width / 2 - sr.left, y))) * 1.08;
}
const mixC = new THREE.Color();
function mixLiquid() {
  let tot = 0, r = 0, g = 0, b = 0, f = 0;
  LIQ.forEach((l, i) => { const v = S.vols[i]; if (!v) return; tot += v; r += l.col.r * v; g += l.col.g * v; b += l.col.b * v; f += l.fizz * v; });
  if (!tot) return;
  mixC.setRGB(r / tot, g / tot, b / tot);
  S.fizz = clamp(f / tot * .8 + S.fizzBonus, 0, 1);
  S.color = mixC.clone(); S.hex = '#' + mixC.getHexString();
  liqMat.color.copy(mixC); liqMat.emissive.copy(mixC);
  const hsl = {}; mixC.getHSL(hsl, THREE.SRGBColorSpace);
  const n = new THREE.Color().setHSL(hsl.h, Math.max(hsl.s, .88), clamp(hsl.l, .52, .64), THREE.SRGBColorSpace);
  setNeon(n);
}
function updateFill(dt) {
  if (S.stage !== 'fill') return;
  const prev = fill.x;
  fill.x += (fill.target - fill.x) * Math.min(1, dt * 9);
  fill.vx = (fill.x - prev) / Math.max(dt, .001);
  pivot.position.x = fill.x;
  liquid.rotation.z = lerp(liquid.rotation.z, clamp(-fill.vx * .05, -.25, .25), .15);
  const mouth = toScreen(new THREE.Vector3(fill.x, H + .02, 0));
  const sr = stageEl.getBoundingClientRect();
  let tap = -1;
  tapEls.forEach((t, i) => { const r = t.getBoundingClientRect(); const cx = r.left + r.width / 2 - sr.left; const on = Math.abs(cx - mouth.x) < 34; t.classList.toggle('live', on); if (on) tap = i; });
  fill.tap = tap;
  const pouring = fill.holding && tap >= 0 && S.level < 1.03;
  if (pouring) {
    S.vols[tap] += dt * .14; S.level += dt * .14;
    S.fizzBonus = Math.min(.45, S.fizzBonus + Math.abs(fill.vx) * dt * .02);
    mixLiquid();
    const r = tapEls[tap].querySelector('.tap__nozzle').getBoundingClientRect();
    const nx = r.left + r.width / 2 - sr.left, ny = r.bottom - sr.top;
    const surf = toScreen(new THREE.Vector3(fill.x, .3 + clamp(S.level, 0, 1) * (H - .75), 0));
    const col = LIQ[tap].hex, t = performance.now() / 1000;
    fx.globalCompositeOperation = 'source-over';
    fx.lineCap = 'round';
    for (const [lw, c, a] of [[12, col, .35], [7, col, 1], [2, '#ffffff', .55]]) {
      fx.globalAlpha = a; fx.strokeStyle = c; fx.lineWidth = lw; fx.beginPath(); fx.moveTo(nx, ny);
      fx.quadraticCurveTo(lerp(nx, surf.x, .5) + Math.sin(t * 30) * 3, lerp(ny, surf.y, .5), surf.x + Math.sin(t * 23) * 2, surf.y); fx.stroke();
    }
    fx.globalAlpha = 1;
    if (Math.random() < .6) drop(surf.x, surf.y, col, 2);
    Snd.set('pour', .32);
    if (Math.random() < .15) readout();
  } else {
    Snd.set('pour', 0);
    if (fill.holding && tap < 0 && performance.now() - fill.lastWarn > 4000 && S.level < .1) { fill.lastWarn = performance.now(); toast('Drag the can under a tap to pour'); }
  }
  if (S.level >= 1 && fill.holding && tap >= 0) { const m = toScreen(new THREE.Vector3(fill.x + (Math.random() - .5) * 1.6, H, 0)); drop(m.x, m.y, '#ffffff', 1); }
  S.level = Math.min(S.level, 1.03);
  liquid.visible = S.level > .004;
  liquid.scale.y = Math.max(.001, clamp(S.level, 0, 1) * (H - .75));
  const lvl = clamp(S.level, 0, 1);
  $('#gaugeFill').style.height = (lvl * 100) + '%';
  $('#gaugeV').textContent = Math.round(lvl * 330) + ' ml';
  const go = $('[data-go=lock]'); if (go.disabled && S.level > .82) { go.disabled = false; toast('Fill line reached. Lock the colour in.'); }
  // bubbles
  const surfY = .3 - H + lvl * (H - .75);
  const count = Math.floor(NB * clamp(S.fizz + .1) * clamp(lvl * 4));
  bubGeo.setDrawRange(0, count);
  for (let i = 0; i < count; i++) {
    bPos[i * 3 + 1] += bSp[i] * dt * (.6 + S.fizz * 1.4);
    if (bPos[i * 3 + 1] > surfY) bPos[i * 3 + 1] = .32 - H + Math.random() * .15;
  }
  bubGeo.attributes.position.needsUpdate = true;
}
function lockColour() {
  if (!S.hex) return;
  S.stage = 'locking';
  Snd.shing(); Snd.clink(.2);
  canMat.side = THREE.DoubleSide; canMat.needsUpdate = true;
  const o = { f: 0 };
  gsap.timeline()
    .to(pivot.position, { x: 0, duration: .8, ease: 'power3.inOut' })
    .to(o, { f: 1, duration: 1.6, ease: 'power2.inOut', onUpdate: () => { S.flood = o.f; drawArt(o.f); } }, '<')
    .to(canMat, { opacity: 1, duration: 1.2, ease: 'power2.in', onComplete: () => { canMat.transparent = false; canMat.depthWrite = true; canMat.needsUpdate = true; liquid.visible = bubbles.visible = false; pivot.remove(liquid); pivot.remove(bubbles); } }, '<.3')
    .add(() => { Snd.set('pour', 0); enterDress(); }, '+=.2');
  record();
}

/* =========================================================
   STATION 03 — DRESS
   ========================================================= */
const laserHead = $('#laserHead');
const dress = { mode: null, last: null, stroke: null, hover: null, hx: 0, firing: false, rot: false, rotX: 0, rotV: 0, beamTo: null, busy: false };
const BANDS = ['chevron', 'wave', 'rivets'];
let stickerImgs = [];
function enterDress() {
  setStage('dress'); hud('dress');
  camTo('dress', 1.4);
  buildStickers();
  laserHead.style.transform = `translateX(${W * .5}px)`;
  dress.hx = W * .5;
}
$$('.head').forEach(h => h.addEventListener('click', () => {
  S.tool = h.dataset.tool;
  $$('.head').forEach(x => x.classList.toggle('is-on', x === h));
  $('#stencil').hidden = S.tool !== 'text';
  if (S.tool === 'text') setTimeout(() => $('#stencilInput').focus(), 50);
  Snd.tick();
}));
$('#stencilInput').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.target.blur(); toast('Now click the can to burn it'); } });

function uvPx(uv) { return { x: uv.x * TW, y: (1 - uv.y) * TH }; }
function heat() { S.hotUntil = performance.now() + 2200; }
function etchSeg(a, b) {
  const A = uvPx(a), B = uvPx(b);
  let bx = B.x; if (bx - A.x > TW / 2) bx -= TW; else if (A.x - bx > TW / 2) bx += TW;
  const line = (ctx, lw, col, s = 1) => wrapDraw(ctx, c => { c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); c.moveTo(A.x * s, A.y * s); c.lineTo(bx * s, B.y * s); c.stroke(); }, TW * s);
  line(burnX, 20, 'rgba(28,18,10,.32)');
  line(cutX, 6.5, '#f3f5f7');
  line(hotX, 9, '#ff8a2a', .5);
  heat(); S.dirty = true;
}
function etchDot(uv) { etchSeg(uv, { x: uv.x + .0005, y: uv.y }); }
async function burnText(uv, text, instant = false) {
  await document.fonts.load('800 140px Unbounded').catch(() => { });
  let fs = 140; const f = s => `800 ${s}px Unbounded`;
  const meas = document.createElement('canvas').getContext('2d');
  meas.font = f(fs); let w = meas.measureText(text).width;
  if (w > TW * .42) { fs = fs * TW * .42 / w; meas.font = f(fs); w = meas.measureText(text).width; }
  const pad = 30, cw = Math.ceil(w + pad * 2), ch = Math.ceil(fs * 1.5);
  const mkT = (draw) => { const c = mk(cw, ch), x = c.getContext('2d'); x.font = f(fs); x.textAlign = 'center'; x.textBaseline = 'middle'; draw(x); return c; };
  const tBurn = mkT(x => { x.lineJoin = 'round'; x.lineWidth = 16; x.strokeStyle = 'rgba(28,18,10,.35)'; x.strokeText(text, cw / 2, ch / 2); });
  const tCut = mkT(x => { x.fillStyle = '#f3f5f7'; x.fillText(text, cw / 2, ch / 2); });
  const tHot = mkT(x => { x.fillStyle = '#ff8a2a'; x.fillText(text, cw / 2, ch / 2); });
  const P = uvPx(uv), x0 = P.x - cw / 2, y0 = P.y - ch / 2;
  const blit = (a, b) => {
    wrapDraw(burnX, c => c.drawImage(tBurn, a, 0, b - a, ch, x0 + a, y0, b - a, ch));
    wrapDraw(cutX, c => c.drawImage(tCut, a, 0, b - a, ch, x0 + a, y0, b - a, ch));
    wrapDraw(hotX, c => { c.scale(.5, .5); c.drawImage(tHot, a, 0, b - a, ch, x0 + a, y0, b - a, ch); }, TW / 2);
    heat(); S.dirty = true;
  };
  if (instant) { blit(0, cw); return; }
  dress.busy = true;
  const o = { p: 0 }; let prev = 0;
  Snd.set('laser', .22);
  await new Promise(res => gsap.to(o, {
    p: 1, duration: .45 + text.length * .09, ease: 'none',
    onUpdate: () => {
      const cur = Math.ceil(o.p * cw); if (cur > prev) { blit(prev, cur); prev = cur; }
      const fu = (x0 + cur) / TW, wp = uvToWorld(((fu % 1) + 1) % 1, uv.y);
      const s = toScreen(wp); dress.beamTo = s; spark(s.x, s.y + (Math.random() - .5) * 30, 3); if (Math.random() < .3) smoke(s.x, s.y);
    },
    onComplete: res
  }));
  Snd.set('laser', 0); dress.busy = false; dress.beamTo = null;
}
function bandStrip(kind) {
  const h = 120, c = mk(TW, h), x = c.getContext('2d');
  x.lineCap = 'round'; x.lineJoin = 'round';
  const path = (ctx) => {
    ctx.beginPath();
    if (kind === 'chevron') { for (let i = 0; i <= TW / 32; i++) { const px = i * 32, py = i % 2 ? 30 : 90; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } }
    else if (kind === 'wave') { for (const off of [-18, 18]) { for (let px = 0; px <= TW; px += 8) { const py = 60 + off + Math.sin(px / TW * Math.PI * 2 * 16) * 22; px ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } } }
    else { for (let px = 32; px < TW; px += 64) { ctx.moveTo(px + 9, 60); ctx.arc(px, 60, 9, 0, 6.283); } ctx.moveTo(0, 22); ctx.lineTo(TW, 22); ctx.moveTo(0, 98); ctx.lineTo(TW, 98); }
  };
  const burn = mk(TW, h), cut = mk(TW, h), hot = mk(TW, h);
  [[burn, 18, 'rgba(28,18,10,.32)'], [cut, 6, '#f3f5f7'], [hot, 9, '#ff8a2a']].forEach(([cv, lw, col]) => { const g = cv.getContext('2d'); g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = lw; g.strokeStyle = col; path(g); g.stroke(); });
  return { burn, cut, hot, h };
}
function blitRange(ctx, src, a, b, y, s = 1) {
  // a,b in absolute px (may exceed TW); src is TW wide
  const segs = [];
  let A = ((a % TW) + TW) % TW, len = b - a;
  while (len > 0) { const take = Math.min(len, TW - A); segs.push([A, take]); len -= take; A = 0; }
  segs.forEach(([sx, sw]) => ctx.drawImage(src, sx, 0, sw, src.height, sx * s, y * s, sw * s, src.height * s));
}
async function burnBand(v, kindIdx, u0, instant = false) {
  const st = bandStrip(BANDS[kindIdx]);
  const y = (1 - v) * TH - st.h / 2;
  const blit = (a, b) => { blitRange(burnX, st.burn, a, b, y); blitRange(cutX, st.cut, a, b, y); blitRange(hotX, st.hot, a, b, y, .5); heat(); S.dirty = true; };
  if (instant) { blit(0, TW); return; }
  dress.busy = true; Snd.set('laser', .22);
  const r0 = pivot.rotation.y, o = { p: 0 }; let prev = 0;
  const startPx = u0 * TW;
  await new Promise(res => gsap.to(o, {
    p: 1, duration: 2, ease: 'power1.inOut',
    onUpdate: () => {
      pivot.rotation.y = r0 - o.p * Math.PI * 2;
      const cur = o.p * TW; if (cur > prev) { blit(startPx + prev, startPx + cur); prev = cur; }
      const s = toScreen(uvToWorld(((u0 + o.p) % 1 + 1) % 1, v)); dress.beamTo = s; spark(s.x, s.y, 3); if (Math.random() < .25) smoke(s.x, s.y);
    }, onComplete: res
  }));
  pivot.rotation.y = r0;
  Snd.set('laser', 0); dress.busy = false; dress.beamTo = null;
}
function frontU() { return (((-pivot.rotation.y - Math.PI) / (Math.PI * 2)) % 1 + 1) % 1; }

/* ---------- stickers ---------- */
const STK = ['fizz', 'bolt', 'star', 'seal', 'recycle', 'holo'];
function drawSticker(kind) {
  const c = mk(256, 256), x = c.getContext('2d'), nh = '#' + neon.getHexString();
  x.translate(128, 128); x.lineJoin = 'round';
  const die = (pathFn, fill) => { pathFn(); x.lineWidth = 18; x.strokeStyle = '#ffffff'; x.stroke(); x.fillStyle = fill; x.fill(); x.lineWidth = 5; x.strokeStyle = '#0b0b0b'; x.stroke(); };
  const txt = (t, size, col, y = 0, w = 800) => { x.font = `${w} ${size}px Unbounded`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = col; x.fillText(t, 0, y); };
  if (kind === 'fizz') {
    die(() => { x.beginPath(); for (let i = 0; i <= 64; i++) { const a = i / 64 * 6.283, r = 96 + Math.sin(a * 7) * 8; i ? x.lineTo(Math.cos(a) * r, Math.sin(a) * r * .8) : x.moveTo(Math.cos(a) * r, Math.sin(a) * r * .8); } x.closePath(); }, nh);
    x.rotate(-.12); txt('FIZZ', 52, '#0b0b0b', 4, 900);
  } else if (kind === 'bolt') {
    die(() => { x.beginPath(); [[20, -110], [-62, 12], [-6, 12], [-26, 110], [64, -18], [8, -18], [36, -110]].forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); }, '#fff04a');
  } else if (kind === 'star') {
    die(() => { x.beginPath(); for (let i = 0; i < 32; i++) { const a = i / 32 * 6.283, r = i % 2 ? 78 : 108; i ? x.lineTo(Math.cos(a) * r, Math.sin(a) * r) : x.moveTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); }, '#ff3b2f');
    x.rotate(-.2); txt('NEW', 46, '#ffffff', 2, 900);
  } else if (kind === 'seal') {
    die(() => { x.beginPath(); x.arc(0, 0, 104, 0, 6.283); }, '#0b0b0b');
    x.strokeStyle = '#c9cdd3'; x.lineWidth = 3; x.beginPath(); x.arc(0, 0, 66, 0, 6.283); x.stroke();
    x.font = '700 17px "Space Mono"'; x.fillStyle = '#dfe3e8'; x.textAlign = 'center'; x.textBaseline = 'middle';
    const s = 'THE CAN FOUNDRY · LINE 01 · '; for (let i = 0; i < s.length; i++) { x.save(); x.rotate(i / s.length * 6.283); x.fillText(s[i], 0, -84); x.restore(); }
    txt('01', 50, nh, 2, 900);
  } else if (kind === 'recycle') {
    die(() => { x.beginPath(); x.roundRect(-96, -96, 192, 192, 34); }, '#e9ecef');
    txt('∞', 92, '#0b0b0b', -24, 400); txt('100% ALU', 22, '#0b0b0b', 52, 800);
  } else if (kind === 'holo') {
    const g = x.createConicGradient ? x.createConicGradient(0, 0, 0) : null;
    if (g) { ['#ff9be4', '#9bf0ff', '#fff8a6', '#b7a0ff', '#9bffd0', '#ff9be4'].forEach((cc, i, a) => g.addColorStop(i / (a.length - 1), cc)); }
    die(() => { x.beginPath(); x.arc(0, 0, 100, 0, 6.283); }, g || '#b7a0ff');
    txt('AZ', 74, '#0b0b0b', 4, 900);
  }
  return c;
}
async function buildStickers() {
  await document.fonts.load('900 50px Unbounded').catch(() => { });
  stickerImgs = STK.map(drawSticker);
  $('#sheetGrid').innerHTML = stickerImgs.map((c, i) => `<button type="button" class="stk" data-i="${i}" aria-label="Sticker ${STK[i]}"><img src="${c.toDataURL()}" alt=""></button>`).join('');
}
function slapSticker(i, uv, rot) {
  const img = stickerImgs[i]; if (!img) return;
  const P = uvPx(uv), size = 290;
  wrapDraw(stickX, c => { c.translate(P.x, P.y); c.rotate(rot); c.drawImage(img, -size / 2, -size / 2, size, size); });
  S.dirty = true;
}
const fly = { el: null, i: -1, x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, rot: 0, s: .7, state: null };
$('#sheetGrid').addEventListener('pointerdown', e => {
  const b = e.target.closest('.stk'); if (!b || S.stage !== 'dress') return;
  e.preventDefault(); Snd.unlock(); Snd.peel();
  const el = document.createElement('div'); el.className = 'fly'; el.innerHTML = `<img src="${stickerImgs[b.dataset.i].toDataURL()}" alt="">`; document.body.appendChild(el);
  const r = b.getBoundingClientRect();
  Object.assign(fly, { el, i: +b.dataset.i, x: r.left + r.width / 2, y: r.top + r.height / 2, vx: 0, vy: 0, tx: e.clientX, ty: e.clientY, rot: 0, s: .4, state: 'drag' });
  gsap.to(fly, { s: 1.12, duration: .35, ease: 'back.out(3)' });
});
window.addEventListener('pointermove', e => { if (fly.state === 'drag') { fly.tx = e.clientX; fly.ty = e.clientY; } });
window.addEventListener('pointerup', e => {
  if (fly.state !== 'drag') return;
  const p = localXY(e), h = hitCan(p.x, p.y);
  if (h) {
    fly.state = 'slap';
    const uv = h.uv.clone(), rot = fly.rot * Math.PI / 180;
    gsap.timeline().to(fly, { s: 1.35, duration: .08 }).to(fly, { s: .82, duration: .1, ease: 'power3.in', onComplete: () => {
      slapSticker(fly.i, uv, rot); S.stickers++; S.rec.push(['k', fly.i, +uv.x.toFixed(3), +uv.y.toFixed(3), Math.round(fly.rot)]);
      Snd.slap(); spark(p.x, p.y, 10, '#ffffff'); readout();
      gsap.fromTo(pivot.rotation, { z: .07 }, { z: 0, duration: .9, ease: 'elastic.out(1,.3)' });
      fly.el.remove(); fly.state = null;
    } });
  } else { fly.state = 'fall'; fly.vy = -200; setTimeout(() => { fly.el?.remove(); fly.state = null; }, 1200); }
});
function updateFly(dt) {
  if (!fly.state) return;
  if (fly.state === 'drag') {
    const ax = (fly.tx - fly.x) * 260 - fly.vx * 22, ay = (fly.ty - fly.y) * 260 - fly.vy * 22;
    fly.vx += ax * dt; fly.vy += ay * dt; fly.x += fly.vx * dt; fly.y += fly.vy * dt;
    fly.rot = lerp(fly.rot, clamp(fly.vx * .035, -45, 45), .2);
  } else if (fly.state === 'fall') { fly.vy += 2400 * dt; fly.y += fly.vy * dt; fly.x += fly.vx * dt; fly.rot += fly.vx * dt * .3; }
  fly.el.style.transform = `translate(${fly.x - 60}px,${fly.y - 60}px) rotate(${fly.rot}deg) scale(${fly.s})`;
}

/* ---------- dress pointer ---------- */
function updateDress(dt) {
  if (S.stage !== 'dress') return;
  if (!dress.rot && !dress.busy) { pivot.rotation.y += dress.rotV * dt; dress.rotV *= Math.pow(.04, dt); }
  dress.hx = lerp(dress.hx, dress.hover ? dress.hover.sx : mouse.px ?? W / 2, .2);
  laserHead.style.transform = `translateX(${dress.hx}px)`;
  const target = dress.beamTo || (dress.hover && { x: dress.hover.sx, y: dress.hover.sy });
  if (target) {
    const r = laserHead.querySelector('.laser-head__nozzle').getBoundingClientRect(), sr = stageEl.getBoundingClientRect();
    const nx = r.left + r.width / 2 - sr.left, ny = r.bottom - sr.top + 2;
    const live = dress.firing || dress.busy, nh = '#' + neon.getHexString();
    fx.globalCompositeOperation = 'lighter'; fx.lineCap = 'round';
    const layers = live ? [[10, nh, .22], [4, nh, .8], [1.4, '#ffffff', 1]] : [[1, nh, .45]];
    if (!live) fx.setLineDash([4, 6]);
    for (const [lw, c, a] of layers) { fx.globalAlpha = a * (live ? (.8 + Math.random() * .2) : 1); fx.strokeStyle = c; fx.lineWidth = lw; fx.beginPath(); fx.moveTo(nx, ny); fx.lineTo(target.x, target.y); fx.stroke(); }
    fx.setLineDash([]); fx.globalAlpha = 1;
    const g = fx.createRadialGradient(target.x, target.y, 0, target.x, target.y, live ? 34 : 12);
    g.addColorStop(0, live ? 'rgba(255,255,255,.95)' : rgbaS(nh, .6)); g.addColorStop(.3, rgbaS(nh, live ? .6 : .2)); g.addColorStop(1, 'rgba(0,0,0,0)');
    fx.fillStyle = g; fx.beginPath(); fx.arc(target.x, target.y, live ? 34 : 12, 0, 6.283); fx.fill();
    fx.globalCompositeOperation = 'source-over';
  }
}
function updateHot(dt) {
  if (!S.hotUntil || performance.now() > S.hotUntil + 200) return;
  hotX.globalCompositeOperation = 'destination-out'; hotX.fillStyle = `rgba(0,0,0,${Math.min(1, dt * 1.6)})`; hotX.fillRect(0, 0, hotC.width, hotC.height);
  hotX.globalCompositeOperation = 'source-over';
  if (performance.now() > S.hotUntil) hotX.clearRect(0, 0, hotC.width, hotC.height);
  hotTex.needsUpdate = true;
}

/* =========================================================
   STATION 04 — SEAL
   ========================================================= */
const seamBtn = $('#seamBtn');
function enterSeal() {
  setStage('seal'); hud('seal');
  camTo('seal', 1.4);
  gsap.to(pivot.rotation, { y: Math.round(pivot.rotation.y / (Math.PI * 2)) * Math.PI * 2, duration: 1.2, ease: 'power2.inOut' });
  lid.visible = true; lid.position.y = 2.6;
  gsap.from(lid.position, { y: 6, duration: 1.2, ease: 'power3.out' });
  record();
}
function seamDown(e) { if (e) { e.preventDefault(); seamBtn.setPointerCapture?.(e.pointerId); } if (S.seamDone) return; Snd.unlock(); S.holdSeam = true; seamBtn.classList.add('down'); }
function seamUp() { S.holdSeam = false; seamBtn.classList.remove('down'); Snd.set('hum', 0); }
seamBtn.addEventListener('pointerdown', seamDown);
['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => seamBtn.addEventListener(ev, seamUp));
seamBtn.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); seamDown(); } });
seamBtn.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') seamUp(); });
seamBtn.addEventListener('contextmenu', e => e.preventDefault());
function updateSeal(dt) {
  if (S.stage !== 'seal' || S.seamDone) { if (S.stage === 'seal' && !S.cracked && S.seamDone) lid.rotation.y += 0; return; }
  if (S.holdSeam) { S.seamT = Math.min(1, S.seamT + dt * .5); Snd.set('hum', .28); rig.shake = .015; }
  else { rig.shake *= .85; if (S.seamT === 0) lid.position.y = 2.6 + Math.sin(performance.now() / 500) * .08; }
  const a = clamp(S.seamT / .4), b = clamp((S.seamT - .4) / .6);
  if (S.seamT > 0) lid.position.y = lerp(2.6, 0, smooth(a));
  rollers.visible = S.seamT > .38 && S.seamT < 1;
  if (rollers.visible) {
    rollers.rotation.y += dt * 14;
    lid.scale.set(1 + (1 - b) * .03, 1, 1 + (1 - b) * .03);
    if (S.holdSeam && Math.random() < .7) { rollers.children.forEach(r => { const w = r.getWorldPosition(new THREE.Vector3()); const s = toScreen(w); spark(s.x, s.y, 2); }); }
  }
  $('#seamArc').style.strokeDashoffset = 289 * (1 - S.seamT);
  $('#seamLabel').textContent = S.seamT > 0 ? (S.seamT < .4 ? 'Lid down…' : 'Crimping…') : 'Hold to seam';
  if (S.seamT >= 1) seamComplete();
}
function seamComplete() {
  S.seamDone = true; seamUp(); rig.shake = 0; rollers.visible = false; lid.scale.set(1, 1, 1);
  Snd.crimp();
  const s = toScreen(new THREE.Vector3(0, H, 0)); spark(s.x, s.y, 26, null, 1.4);
  // twins for the six-pack, cloned before the tab is cracked
  for (let i = 0; i < 6; i++) { if (i === OUR_SLOT) continue; const c = pivot.clone(); c.rotation.set(0, Math.random() * 6.283, 0); c.position.set(SLOTS[i][0], H, SLOTS[i][1]); c.visible = true; packGroup.add(c); clones.push(c); }
  gsap.to(seamBtn, { autoAlpha: 0, scale: .6, duration: .35, onComplete: () => { seamBtn.hidden = true; $('#tabBtn').hidden = false; } });
  hud('tab');
}
function crackTab() {
  if (S.cracked || !S.seamDone) return;
  S.cracked = true; Snd.crack();
  gsap.timeline().to(tabPivot.rotation, { x: 1.05, duration: .16, ease: 'power4.out' }).to(tabPivot.rotation, { x: .12, duration: .7, ease: 'elastic.out(1,.5)' });
  gsap.to(opening.scale, { x: 1, y: 1.3, z: 1, duration: .15, delay: .05 });
  setTimeout(() => {
    Snd.hiss(S.fizz);
    const o = toScreen(opening.getWorldPosition(new THREE.Vector3()));
    mist(o.x, o.y, Math.round(70 + S.fizz * 180), '#' + neon.getHexString());
    rig.shake = .05; gsap.to(rig, { shake: 0, duration: .8 });
  }, 90);
  $('#tabBtn').hidden = true;
  setTimeout(startLine, 2000);
}
$('#tabBtn').addEventListener('click', crackTab);

/* ---------- conveyor & turntable ---------- */
function startLine() {
  setStage('line'); hud('line');
  gsap.to(rig, { off: 0, duration: 1.2 });
  camTo('line', 1.6);
  lineGroup.visible = true; packGroup.visible = true; packGroup.position.x = 7;
  platter.visible = platterRing.visible = false;
  gsap.from(lineGroup.position, { y: -3, duration: 1, ease: 'power3.out' });
  clones.forEach((c, i) => gsap.from(c.position, { y: -6, duration: .9, delay: .2 + i * .08, ease: 'back.out(1.4)' }));
  S.beltRun = true;
  const target = new THREE.Vector3(7 + SLOTS[OUR_SLOT][0], H, SLOTS[OUR_SLOT][1]);
  gsap.timeline({ delay: .9 })
    .to(pivot.position, { x: target.x, duration: 2.6, ease: 'power1.inOut', onStart: () => { [0, .5, 1, 1.5, 2].forEach(d => Snd.clink(d)); } })
    .to(pivot.position, { z: target.z, duration: .5, ease: 'power2.out' })
    .add(() => { S.beltRun = false; carrier.visible = true; gsap.from(carrier.position, { y: 3.5, duration: .55, ease: 'bounce.out', onComplete: () => Snd.slap() }); })
    .add(finishLine, '+=.9');
}
function finishLine() {
  packGroup.attach(pivot);
  platter.visible = platterRing.visible = true;
  gsap.from(platter.scale, { x: .2, z: .2, duration: 1, ease: 'power3.out' });
  gsap.to(lineGroup.position, { y: -5, duration: 1, ease: 'power2.in', onComplete: () => { lineGroup.visible = false; } });
  gsap.to(packGroup.position, { x: 0, duration: 1.6, ease: 'power3.inOut' });
  rig.off = W > 1000 ? .1 : 0;
  camTo('done', 1.8).then(() => { S.turn = true; });
  setStage('done'); hud('done');
  record();
}

/* =========================================================
   STAGE POINTER INPUT
   ========================================================= */
let ptr = { down: false, id: null, x: 0, y: 0, lx: 0 };
stageEl.addEventListener('pointermove', e => {
  const p = localXY(e); mouse.px = p.x;
  mouse.x = p.x / W * 2 - 1; mouse.y = p.y / Hh * 2 - 1;
  if (S.stage === 'fill' && ptr.down) fill.target = clamp(worldXAt(p.x, Hh * .5), -fill.range, fill.range);
  if (S.stage === 'dress') {
    const h = dress.busy ? null : hitCan(p.x, p.y);
    dress.hover = h ? { uv: h.uv.clone(), sx: p.x, sy: p.y } : null;
    if (dress.firing && h) {
      if (dress.last) etchSeg(dress.last, h.uv); dress.last = h.uv.clone();
      const st = dress.stroke; const lu = st[st.length - 2], lv = st[st.length - 1];
      if (st.length < 2 || Math.hypot(h.uv.x - lu, h.uv.y - lv) > .006) st.push(+h.uv.x.toFixed(3), +h.uv.y.toFixed(3));
      if (Math.random() < .8) spark(p.x, p.y, 3); if (Math.random() < .25) smoke(p.x, p.y);
    } else if (dress.firing && !h) dress.last = null;
    if (dress.rot) { dress.rotV = (p.x - ptr.lx) * .012 / Math.max(.016, 1 / 60); pivot.rotation.y += (p.x - ptr.lx) * .012; }
  }
  if (S.stage === 'done' && ptr.down) { S.spin = (p.x - ptr.lx) * .6; }
  ptr.lx = p.x;
});
stageEl.addEventListener('pointerdown', e => {
  if (e.target.closest('.dock__panel, .sheet, button, input, a, .shared-banner')) return;
  Snd.unlock();
  const p = localXY(e); ptr.down = true; ptr.lx = p.x; mouse.px = p.x;
  if (S.stage === 'fill') { fill.holding = true; fill.target = clamp(worldXAt(p.x, Hh * .5), -fill.range, fill.range); stageEl.setPointerCapture(e.pointerId); }
  if (S.stage === 'dress') {
    if (dress.busy) return;
    const h = hitCan(p.x, p.y);
    if (h) {
      if (S.tool === 'free') { dress.firing = true; dress.last = h.uv.clone(); dress.stroke = [+h.uv.x.toFixed(3), +h.uv.y.toFixed(3)]; etchDot(h.uv); Snd.set('laser', .22); Snd.zap(); }
      else if (S.tool === 'text') {
        const t = $('#stencilInput').value.trim().toUpperCase();
        if (!t) { toast('Type a word on the stencil plate first'); $('#stencilInput').focus(); return; }
        S.rec.push(['t', t, +h.uv.x.toFixed(3), +h.uv.y.toFixed(3)]); S.etches++; burnText(h.uv, t).then(readout);
      } else {
        const u0 = frontU(), v = +h.uv.y.toFixed(3), k = S.band;
        S.rec.push(['b', k, v, +u0.toFixed(3)]); S.etches++;
        S.band = (S.band + 1) % BANDS.length; $('#bandNext').textContent = 'next: ' + BANDS[S.band];
        burnBand(v, k, u0).then(readout);
      }
      stageEl.setPointerCapture(e.pointerId);
    } else { dress.rot = true; stageEl.setPointerCapture(e.pointerId); }
  }
  if (S.stage === 'seal' && S.seamDone && !S.cracked) {
    ndc.set(p.x / W * 2 - 1, -(p.y / Hh) * 2 + 1); ray.setFromCamera(ndc, camera);
    if (ray.intersectObjects([tab, lidBody, rivet], false).length || hitCan(p.x, p.y)) crackTab();
  }
  if (S.stage === 'done') stageEl.setPointerCapture(e.pointerId);
});
function ptrEnd() {
  ptr.down = false; fill.holding = false;
  if (dress.firing) { dress.firing = false; Snd.set('laser', 0); if (dress.stroke && dress.stroke.length >= 2) { S.rec.push(['s', dress.stroke]); S.etches++; readout(); } dress.stroke = null; dress.last = null; }
  dress.rot = false;
}
stageEl.addEventListener('pointerup', ptrEnd);
stageEl.addEventListener('pointercancel', ptrEnd);
stageEl.addEventListener('pointerleave', () => { mouse.x = mouse.y = 0; dress.hover = null; });
window.addEventListener('deviceorientation', e => {
  if (S.stage !== 'fill' || ptr.down || e.gamma == null) return;
  fill.target = clamp(e.gamma / 28, -1, 1) * fill.range;
});

/* ---------- dock buttons ---------- */
$$('[data-go]').forEach(b => b.addEventListener('click', () => {
  Snd.unlock();
  const g = b.dataset.go;
  if (g === 'fill') enterFill();
  else if (g === 'lock') lockColour();
  else if (g === 'seal') enterSeal();
}));

/* =========================================================
   SHARE / POSTER / REPLAY
   ========================================================= */
function record() { S.recSnap = { f: S.finish || 'brushed', c: (S.hex || '#c8ff2e').slice(1), z: +S.fizz.toFixed(2), b: S.batch, e: S.rec }; }
const b64e = s => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const b64d = s => decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/'))));
function shareURL() { record(); return location.origin + location.pathname + '#c=' + b64e(JSON.stringify(S.recSnap)); }
$('#shareBtn').addEventListener('click', async () => {
  const url = shareURL();
  if (navigator.share && isTouch) { try { await navigator.share({ title: 'My can from The Can Foundry', url }); return; } catch (e) { } }
  try { await navigator.clipboard.writeText(url); toast('Turntable link copied. Send it to anyone.'); }
  catch (e) { prompt('Copy your turntable link', url); }
});
function poster() {
  renderer.render(scene, camera);
  const c = mk(1080, 1350), x = c.getContext('2d');
  x.fillStyle = '#08080a'; x.fillRect(0, 0, 1080, 1350);
  const nh = '#' + neon.getHexString();
  const g = x.createRadialGradient(540, 760, 0, 540, 760, 700); g.addColorStop(0, rgbaS(nh, .22)); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 1080, 1350);
  const src = glCanvas, sw = src.width, sh = src.height, s = Math.max(1080 / sw, 1000 / sh);
  x.drawImage(src, (1080 - sw * s) / 2 + (W > 1000 ? sw * s * rig.off * .5 : 0), 260 + (1000 - sh * s) / 2, sw * s, sh * s);
  x.fillStyle = '#f1f2f4'; x.font = '800 74px Unbounded'; x.fillText('THE CAN', 64, 130); x.fillText('FOUNDRY', 64, 210);
  x.fillStyle = nh; x.fillRect(64, 240, 120, 8);
  x.font = '400 24px "Space Mono"'; x.fillStyle = '#9aa0a8';
  x.fillText(`BATCH ${S.batch} · ${(S.finish || 'brushed').toUpperCase()} · ${(S.hex || '').toUpperCase()}`, 64, 1290);
  x.textAlign = 'right'; x.fillText('FORGED · FILLED · DRESSED · SEALED', 1016, 1290);
  return c;
}
$('#posterBtn').addEventListener('click', () => {
  const a = document.createElement('a'); a.download = `can-foundry-batch-${S.batch}.png`; a.href = poster().toDataURL('image/png'); a.click(); toast('Poster saved');
});
$('#againBtn').addEventListener('click', () => { history.replaceState(null, '', location.pathname); location.reload(); });
$('#ownBtn').addEventListener('click', () => { history.replaceState(null, '', location.pathname); location.reload(); });

async function loadShared(data) {
  await document.fonts.load('800 140px Unbounded').catch(() => { });
  S.forgeT = 1; S.forgeDone = true; setMorph(1);
  die.visible = dieGlow.visible = punch.visible = false; pressBtn.hidden = true;
  shadow.material.opacity = .9;
  S.hex = '#' + (data.c || 'c8ff2e'); S.color = new THREE.Color(S.hex); S.fizz = data.z ?? .6; S.batch = data.b || S.batch;
  const hsl = {}; S.color.getHSL(hsl, THREE.SRGBColorSpace);
  setNeon(new THREE.Color().setHSL(hsl.h, Math.max(hsl.s, .88), clamp(hsl.l, .52, .64), THREE.SRGBColorSpace));
  applyFinish(FIN[data.f] ? data.f : 'brushed', true);
  S.flood = 1; drawArt(1);
  await buildStickers();
  for (const e of data.e || []) {
    if (e[0] === 's') { const p = e[1]; for (let i = 2; i < p.length; i += 2) etchSeg({ x: p[i - 2], y: p[i - 1] }, { x: p[i], y: p[i + 1] }); if (p.length === 2) etchDot({ x: p[0], y: p[1] }); S.etches++; }
    else if (e[0] === 't') { await burnText({ x: e[2], y: e[3] }, String(e[1]).slice(0, 16), true); S.etches++; }
    else if (e[0] === 'b') { await burnBand(e[2], e[1] % 3, e[3], true); S.etches++; }
    else if (e[0] === 'k') { slapSticker(e[1] % 6, { x: e[2], y: e[3] }, e[4] * Math.PI / 180); S.stickers++; }
  }
  hotX.clearRect(0, 0, hotC.width, hotC.height); hotTex.needsUpdate = true; S.hotUntil = 0;
  S.rec = data.e || [];
  composite();
  lid.visible = true; lid.position.y = 0; S.seamDone = true;
  for (let i = 0; i < 6; i++) { if (i === OUR_SLOT) continue; const c = pivot.clone(); c.rotation.set(0, Math.random() * 6.283, 0); c.position.set(SLOTS[i][0], H, SLOTS[i][1]); packGroup.add(c); clones.push(c); }
  S.cracked = true; tabPivot.rotation.x = .12; opening.scale.set(1, 1.3, 1);
  pivot.position.set(SLOTS[OUR_SLOT][0], H, SLOTS[OUR_SLOT][1]); packGroup.add(pivot);
  packGroup.visible = true; packGroup.position.x = 0; carrier.visible = true;
  [rig.px, rig.py, rig.pz, rig.lx, rig.ly, rig.lz] = CAM.done;
  gsap.from(rig, { pz: 30, py: 14, duration: 2, ease: 'power3.out' });
  S.turn = true;
  setStage('done'); hud('done');
  $('#sharedBanner').hidden = false;
  record();
}

/* =========================================================
   LOOP
   ========================================================= */
let visible = true;
new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 }).observe(stageEl);
const clock = new THREE.Clock();
function frame() {
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), .05);
  updateFly(dt);
  if (!visible) return;
  fx.clearRect(0, 0, W, Hh);
  mouse.sx = lerp(mouse.sx, mouse.x, .04); mouse.sy = lerp(mouse.sy, -mouse.y, .04);
  if (S.stage === 'idle' || S.stage === 'forge') { updateForge(dt); if (S.forgeT === 0) pivot.rotation.y += dt * .25; }
  if (S.stage === 'forge' && S.forgeDone && !S.finish) pivot.rotation.y += dt * .3;
  updateFill(dt); updateDress(dt); updateSeal(dt); updateHot(dt);
  if (S.beltRun) beltTex.offset.x -= dt * 1.6;
  if (S.stage === 'done' && S.turn) { if (!ptr.down) S.spin = lerp(S.spin, .35, dt * 1.5); packGroup.rotation.y += S.spin * dt; }
  if (S.dirty) composite();
  applyCamera();
  renderer.render(scene, camera);
  drawParts(dt);
}

/* =========================================================
   CART
   ========================================================= */
const PROD = {
  sample: { name: 'Sample Six', sub: '6 cans · digital print + laser', price: 89, c: '#c9cdd3' },
  short: { name: 'Short Run', sub: '500 cans · colour-matched print', price: 1450, c: '#3fe0ff' },
  full: { name: 'Full Line', sub: '5,000 cans · 7-colour dry offset', price: 8900, c: '#ff5a1f' },
  holo: { name: 'Holographic upgrade', sub: 'Thin-film finish on your run', price: 90, ico: '◐', flag: 'Popular' },
  rings: { name: 'Ring carriers × 100', sub: 'Recyclable six-pack rings in your colour', price: 39, ico: '◎' },
  tabs: { name: 'Coloured tabs', sub: 'Tabs anodized to match your liquid', price: 45, ico: '⌁' },
  box: { name: 'Gift box for six', sub: 'Rigid box with a foam cradle', price: 24, ico: '▣' },
  express: { name: 'Express line slot', sub: 'Jump the queue: 7 working days', price: 290, ico: '⚡', flag: 'Fast' },
  call: { name: 'Press-check video call', sub: '15 minutes live on the line with us', price: 0, ico: '◉' }
};
const UPS = ['holo', 'rings', 'tabs', 'express', 'box', 'call'];
const cart = [];
const money = n => n === 0 ? 'Free' : '$' + n.toLocaleString('en-AU');
function addToCart(id, extra) {
  const ex = cart.find(i => i.id === id && !extra);
  if (ex) ex.q++; else cart.push({ id, q: 1, ...(extra || {}) });
  renderCart(); openCart();
  const b = $('#cartBtn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
}
function renderCart() {
  const list = $('#cartItems');
  list.innerHTML = cart.map((it, k) => {
    const p = { ...PROD[it.id], ...it };
    const img = p.img ? `<div class="ci__img" style="background-image:url(${p.img})"></div>` : p.ico ? `<div class="ci__img"><span style="font-size:24px">${p.ico}</span></div>` : `<div class="ci__img"><span class="mini-can" style="--c:${p.c}"></span></div>`;
    return `<li class="ci">${img}<div><h4>${p.name}</h4><p>${p.sub}</p></div><div class="ci__r"><b>${money(p.price * it.q)}</b><div class="qty"><button type="button" data-k="${k}" data-d="-1" aria-label="Fewer">−</button><span>${it.q}</span><button type="button" data-k="${k}" data-d="1" aria-label="More">+</button></div></div></li>`;
  }).join('');
  const n = cart.reduce((a, i) => a + i.q, 0), sub = cart.reduce((a, i) => a + ({ ...PROD[i.id], ...i }).price * i.q, 0);
  $('#cartCount').textContent = n; $('#cartHeadCount').textContent = `(${n})`;
  $('#cartEmpty').hidden = n > 0;
  $('#cartSub').textContent = '$' + sub.toLocaleString('en-AU');
  const need = 1500 - sub, pct = clamp(sub / 1500) * 100;
  $('#shipFill').style.width = pct + '%'; $('.ship-can').style.left = pct + '%';
  $('#shipMsg').innerHTML = need > 0 ? `Add <b>${money(need)}</b> for free freight to your door` : '<b>Free freight unlocked.</b> The pallet ships on us.';
  $('#cartShip').textContent = need > 0 ? 'Calculated at proof' : 'Free';
  $('#upsRail').innerHTML = UPS.map(id => { const p = PROD[id], has = cart.some(i => i.id === id); return `<div class="up${has ? ' added' : ''}"><span class="up__ico">${p.ico}</span><div><h5>${p.name}</h5><p>${p.sub}</p></div>${p.flag ? `<span class="up__flag">${p.flag}</span>` : ''}<div class="up__b"><b>${money(p.price)}</b><button type="button" data-up="${id}">${has ? 'Added ✓' : 'Add'}</button></div></div>`; }).join('');
}
$('#cartItems').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; const it = cart[+b.dataset.k]; it.q += +b.dataset.d; if (it.q <= 0) cart.splice(+b.dataset.k, 1); renderCart(); });
$('#upsRail').addEventListener('click', e => { const b = e.target.closest('[data-up]'); if (!b) return; const id = b.dataset.up; const i = cart.findIndex(x => x.id === id); if (i >= 0) cart.splice(i, 1); else cart.push({ id, q: 1 }); renderCart(); });
function openCart() { $('#cart').classList.add('on'); $('#cart').setAttribute('aria-hidden', 'false'); const s = $('#scrim'); s.hidden = false; requestAnimationFrame(() => s.classList.add('on')); }
function closeCart() { $('#cart').classList.remove('on'); $('#cart').setAttribute('aria-hidden', 'true'); const s = $('#scrim'); s.classList.remove('on'); setTimeout(() => { s.hidden = true; }, 400); }
$('#cartBtn').addEventListener('click', openCart);
$('#cartClose').addEventListener('click', closeCart);
$('#scrim').addEventListener('click', closeCart);
$('#emptyGo').addEventListener('click', closeCart);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });
$$('[data-add]').forEach(b => b.addEventListener('click', () => addToCart(b.dataset.add)));
$('#orderRun').addEventListener('click', () => {
  const thumb = (() => { const p = poster(), c = mk(160, 160), x = c.getContext('2d'); x.drawImage(p, 140, 380, 800, 800, 0, 0, 160, 160); return c.toDataURL('image/jpeg', .8); })();
  addToCart('sample', { name: 'Your forged six-pack', sub: `${(S.finish || 'brushed')} · ${(S.hex || '').toUpperCase()} · ${S.etches} etch · ${S.stickers} stk`, price: 89, img: thumb, custom: true });
});
$('#checkoutBtn').addEventListener('click', e => { const b = e.currentTarget; if (!cart.length) return; const t = b.innerHTML; b.innerHTML = 'Proof request sent ✓'; setTimeout(() => { b.innerHTML = t; }, 2200); });
renderCart();

/* ---------- header bits ---------- */
$('#soundBtn').addEventListener('click', e => { Snd.unlock(); const on = Snd.toggle(); e.currentTarget.setAttribute('aria-pressed', on); e.currentTarget.setAttribute('aria-label', on ? 'Sound on' : 'Sound off'); });
setInterval(() => { $('#clock').textContent = new Date().toLocaleTimeString('en-GB'); }, 1000);

/* =========================================================
   BOOT
   ========================================================= */
resize();
window.addEventListener('resize', () => { resize(); if (S.stage === 'fill') fill.range = calcFillRange(); });
setStage('idle');
frame();
if (location.hash.startsWith('#c=')) {
  try { loadShared(JSON.parse(b64d(location.hash.slice(3)))); } catch (e) { console.warn('Bad share link', e); }
}
if (reduced) rig.shake = 0;
if (location.search.includes('qa')) window.__tcf = { scene, S, camera, rig, pivot, punch, die, dieGlow, lid, packGroup, lineGroup, startLine, finishLine };
