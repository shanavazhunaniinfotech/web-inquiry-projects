/* =========================================================
   TideStyles — homepage concept
   ========================================================= */
(() => {
'use strict';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const money = n => '$' + n.toFixed(2);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine)').matches;
const hasGSAP = typeof window.gsap !== 'undefined';
if (hasGSAP && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

/* ---------------- data ---------------- */
const PRICE = 349.99;
const SUITS = {
  nightbreak: {
    name: 'Nightbreak', img: 'nightbreak',
    tag: 'Deep navy with sand-cream side panels, made for dawn patrol.',
    tide: 'High tide · 05:42 · 5.8 ft', short: '05:42 · High 5.8 ft',
    colors: [['#2c4a63', 'Navy'], ['#e7dcc0', 'Sand cream']],
    card: ['#e9dcbf', '#1f3a52'],
    temp: '60–68°F',
    scene: { skyTop: '#bcdfe0', skyBot: '#f4dfc4', sun: '#f6b36b', sea1: '#24707e', sea2: '#5fb3ad', sand1: '#ead7b2', sand2: '#d9bf93' },
    preset: { zYoke: ['#2c4a63'], zSleeve: ['#2c4a63'], zBody: ['#2c4a63'], zSide: ['#e7dcc0'], zCollar: ['#22394d'] }
  },
  autumn: {
    name: 'Autumn Tide', img: 'autumn',
    tag: 'Mocha body, terracotta yoke and cream sleeves — warm as a fall glass-off.',
    tide: 'Low tide · 11:58 · 0.9 ft', short: '11:58 · Low 0.9 ft',
    colors: [['#5a3b37', 'Mocha'], ['#b8695a', 'Terracotta'], ['#ebdfc8', 'Cream']],
    card: ['#e9b79c', '#3d2522'],
    temp: '60–68°F',
    scene: { skyTop: '#f1cdb1', skyBot: '#f7e4cb', sun: '#ee8556', sea1: '#2f6c6a', sea2: '#7bb3a2', sand1: '#eed6b6', sand2: '#dcb88f' },
    preset: { zYoke: ['#b8695a'], zSleeve: ['#ebdfc8'], zBody: ['#5a3b37'], zSide: ['#5a3b37'], zCollar: ['#b8695a'] }
  },
  slate: {
    name: 'Misted Slate', img: 'slate',
    tag: 'Soft slate blue, head to toe. Quiet — but never black.',
    tide: 'High tide · 17:20 · 5.1 ft', short: '17:20 · High 5.1 ft',
    colors: [['#7590ad', 'Slate blue']],
    card: ['#dce6ec', '#30475f'],
    temp: '60–68°F',
    scene: { skyTop: '#c6dae6', skyBot: '#eef0ea', sun: '#f2d6a6', sea1: '#3a6684', sea2: '#88b6c6', sand1: '#e5ddcd', sand2: '#cfc4ad' },
    preset: { zYoke: ['#7590ad'], zSleeve: ['#7590ad'], zBody: ['#7590ad'], zSide: ['#7590ad'], zCollar: ['#64809d'] }
  },
  bloom: {
    name: 'Retro Bloom', img: 'bloom',
    tag: '70s florals across the yoke and sleeves, on a cocoa body.',
    tide: 'Low tide · 22:36 · 1.4 ft', short: '22:36 · Low 1.4 ft',
    colors: [['#5c2c27', 'Cocoa'], ['#ec8a3c', 'Marigold'], ['#e3a3c9', 'Orchid']],
    card: ['#f3a865', '#3a1714'],
    temp: '60–68°F',
    scene: { skyTop: '#f5c4ad', skyBot: '#fbe4ca', sun: '#f08a3c', sea1: '#2f747b', sea2: '#86b9ad', sand1: '#f1d4b3', sand2: '#e0b48c' },
    preset: { zYoke: ['#5c2c27', 'bloom', '#ec8a3c', '#e3a3c9'], zSleeve: ['#5c2c27', 'bloom', '#ec8a3c', '#e3a3c9'], zBody: ['#5c2c27'], zSide: ['#5c2c27'], zCollar: ['#5c2c27'] }
  }
};
const ORDER = ['nightbreak', 'autumn', 'slate', 'bloom'];
const TIDE_PTS = [[-150, 175], [150, 38], [450, 188], [750, 55], [1050, 172], [1350, 40]];
let current = 'nightbreak';

/* ---------------- smooth scroll ---------------- */
let lenis = null;
if (!reduce && window.Lenis) {
  lenis = new Lenis({ lerp: 0.11, smoothWheel: true });
  if (hasGSAP) {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
}
const scrollToEl = (target) => {
  const el = typeof target === 'string' ? $(target) : target;
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.4 });
  else el.scrollIntoView({ behavior: 'smooth' });
};
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href');
  if (id.length < 2) { e.preventDefault(); lenis ? lenis.scrollTo(0) : scrollTo({ top: 0, behavior: 'smooth' }); return; }
  const el = $(id);
  if (el) { e.preventDefault(); scrollToEl(el); closeMenu(); }
});

/* ---------------- mobile menu ---------------- */
const burger = $('#burger'), mnav = $('#mnav');
function closeMenu() { mnav.classList.remove('is-on'); burger.setAttribute('aria-expanded', 'false'); }
burger.addEventListener('click', () => {
  const on = !mnav.classList.contains('is-on');
  mnav.classList.toggle('is-on', on); burger.setAttribute('aria-expanded', String(on));
});

/* ---------------- toast ---------------- */
let toastT;
function toast(msg) {
  const t = $('#toast'); t.innerHTML = msg; t.classList.add('is-on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-on'), 3200);
}

/* =========================================================
   HERO — monochrome lineup, color bleeds in through water
   ========================================================= */
const hero = (() => {
  const canvas = $('#heroGL');
  const labelsEl = $('#heroLabels');
  const LINEUP_WIDE = ['bloom-side', 'nightbreak-front', 'autumn-back', 'slate-front', 'bloom-front', 'nightbreak-side', 'autumn-front'];
  const LINEUP_MID = ['nightbreak-front', 'autumn-side', 'slate-front', 'bloom-back', 'nightbreak-side'];
  const LINEUP_SMALL = ['nightbreak-front', 'autumn-side', 'slate-front', 'bloom-front'];
  const imgs = {};
  const need = new Set([...LINEUP_WIDE, ...LINEUP_MID, ...LINEUP_SMALL]);
  const bgC = document.createElement('canvas'), fgC = document.createElement('canvas');
  let W = 0, H = 0, dpr = 1, figs = [];
  let prog = 0, target = 0, hover = 0, hoverT = 0, mouse = [0.5, 0.5];
  const ripples = new Array(10).fill(0).map(() => [0, 0, -99, 0]);
  let ripI = 0, lastRip = [0, 0], lastRipT = 0;
  let gl = null, prog_ = null, uni = {}, texBg, texFg, start = performance.now();
  let fallback = false, ready = false;

  function loadImages() {
    return Promise.all([...need].map(k => new Promise(res => {
      const im = new Image(); im.decoding = 'async';
      im.onload = () => { imgs[k] = im; res(); }; im.onerror = res;
      im.src = `assets/${k}.webp`;
    })));
  }

  function drawScene() {
    const sc = SUITS[current].scene;
    const w = W, h = H;
    bgC.width = fgC.width = w; bgC.height = fgC.height = h;
    const b = bgC.getContext('2d'), f = fgC.getContext('2d');
    const horizon = h * 0.52, shore = h * 0.8;
    // sky
    let g = b.createLinearGradient(0, 0, 0, horizon);
    g.addColorStop(0, sc.skyTop); g.addColorStop(1, sc.skyBot);
    b.fillStyle = g; b.fillRect(0, 0, w, horizon + 2);
    // sun
    const sx = w * 0.8, sy = horizon - h * 0.09, sr = h * 0.065;
    const glow = b.createRadialGradient(sx, sy, sr * 0.4, sx, sy, sr * 4);
    glow.addColorStop(0, sc.sun + 'aa'); glow.addColorStop(1, sc.sun + '00');
    b.fillStyle = glow; b.fillRect(0, 0, w, horizon);
    b.fillStyle = sc.sun; b.beginPath(); b.arc(sx, sy, sr, 0, Math.PI * 2); b.fill();
    // sea
    g = b.createLinearGradient(0, horizon, 0, shore);
    g.addColorStop(0, sc.sea1); g.addColorStop(1, sc.sea2);
    b.fillStyle = g; b.fillRect(0, horizon, w, shore - horizon + 2);
    // sun glitter path
    b.save(); b.globalAlpha = 0.5; b.fillStyle = sc.sun;
    for (let i = 0; i < 40; i++) {
      const yy = horizon + (shore - horizon) * (i / 40) ** 1.4;
      const ww = sr * (0.6 + i * 0.09) * (0.5 + Math.random());
      b.fillRect(sx - ww / 2 + (Math.random() - .5) * sr, yy, ww, Math.max(1, h * 0.002));
    }
    b.restore();
    // swell lines
    b.strokeStyle = 'rgba(255,255,255,.22)'; b.lineWidth = Math.max(1, h * 0.0016);
    for (let i = 0; i < 14; i++) {
      const yy = horizon + (shore - horizon) * (i / 14) ** 1.5 + 4;
      b.beginPath();
      for (let x = 0; x <= w; x += 12) b.lineTo(x, yy + Math.sin(x * 0.012 + i) * (1 + i * 0.4));
      b.stroke();
    }
    // the lineup out back — tiny black suits waiting on a set
    b.fillStyle = '#0d0d0d';
    const outback = [0.08, 0.17, 0.29, 0.43, 0.56, 0.66, 0.9];
    outback.forEach((p, i) => {
      const x = w * p, y = horizon + h * (0.03 + (i % 3) * 0.012), s = h * 0.012;
      b.beginPath(); b.ellipse(x, y + s * 0.9, s * 2.4, s * 0.35, 0, 0, Math.PI * 2); b.fill();
      b.fillRect(x - s * 0.35, y - s * 0.6, s * 0.7, s * 1.4);
      b.beginPath(); b.arc(x, y - s * 0.9, s * 0.42, 0, Math.PI * 2); b.fill();
    });
    // shore foam
    b.fillStyle = 'rgba(255,255,255,.85)';
    b.beginPath(); b.moveTo(0, shore - 6);
    for (let x = 0; x <= w; x += 10) b.lineTo(x, shore + Math.sin(x * 0.01) * h * 0.008 + Math.sin(x * 0.037) * 3);
    b.lineTo(w, shore + h * 0.03); b.lineTo(0, shore + h * 0.03); b.fill();
    // sand
    g = b.createLinearGradient(0, shore, 0, h);
    g.addColorStop(0, sc.sand1); g.addColorStop(1, sc.sand2);
    b.fillStyle = g; b.beginPath(); b.moveTo(0, shore + h * 0.012);
    for (let x = 0; x <= w; x += 10) b.lineTo(x, shore + h * 0.014 + Math.sin(x * 0.01 + 1) * h * 0.006);
    b.lineTo(w, h); b.lineTo(0, h); b.fill();
    // sand texture
    for (let i = 0; i < w * 0.6; i++) {
      b.fillStyle = Math.random() > .5 ? 'rgba(255,255,255,.18)' : 'rgba(90,60,30,.08)';
      b.fillRect(Math.random() * w, shore + Math.random() * (h - shore), 1.5 * dpr, 1.5 * dpr);
    }

    // figures
    const list = w / dpr > 1000 ? LINEUP_WIDE : (w / dpr > 640 ? LINEUP_MID : LINEUP_SMALL);
    const n = list.length;
    const spacing = (w * 0.92) / n;
    const narrow = w / dpr <= 640;
    const Hf = Math.min(h * (narrow ? 0.5 : 0.58), spacing * (narrow ? 3.3 : 2.5));
    const scales = [0.92, 1, 0.95, 1.02, 0.97, 0.94, 0.99];
    const feet = h * 0.985;
    figs = [];
    f.clearRect(0, 0, w, h);
    list.forEach((k, i) => {
      const im = imgs[k]; if (!im) return;
      const s = scales[i % scales.length];
      const fh = Hf * s, fw = fh * (im.width / im.height);
      const cx = w * 0.04 + spacing * (i + 0.5) + (i % 2 ? 1 : -1) * spacing * 0.04;
      const fy = feet - (1 - s) * h * 0.04;
      // shadow on the sand
      b.fillStyle = 'rgba(40,25,10,.22)';
      b.beginPath(); b.ellipse(cx + fw * 0.12, fy - fh * 0.005, fw * 0.55, fh * 0.018, 0, 0, Math.PI * 2); b.fill();
      f.drawImage(im, cx - fw / 2, fy - fh, fw, fh);
      figs.push({ key: k.split('-')[0], x: cx / dpr, y: (fy - fh) / dpr - (narrow && i % 2 ? 30 : 0) });
    });
    buildLabels();
  }

  function buildLabels() {
    labelsEl.innerHTML = '';
    const seen = new Set();
    figs.forEach(fg => {
      if (seen.has(fg.key)) return; seen.add(fg.key);
      const s = SUITS[fg.key];
      const a = document.createElement('a');
      a.className = 'hero__label'; a.href = '#collection'; a.dataset.suit = fg.key;
      a.style.left = fg.x + 'px'; a.style.top = (fg.y - 10) + 'px';
      a.innerHTML = `<i style="background:conic-gradient(${s.colors.map((c, i, arr) => `${c[0]} ${i / arr.length * 100}% ${(i + 1) / arr.length * 100}%`).join(',')})"></i>${s.name}`;
      a.addEventListener('click', () => setSuit(fg.key));
      labelsEl.appendChild(a);
    });
  }

  const VS = `attribute vec2 p; varying vec2 vUv; void main(){ vUv = p*.5+.5; gl_Position = vec4(p,0.,1.); }`;
  const FS = `precision highp float;
  varying vec2 vUv;
  uniform sampler2D uBg; uniform sampler2D uFig;
  uniform float uTime; uniform float uProg; uniform float uAspect; uniform float uHover;
  uniform vec2 uMouse; uniform vec4 uRip[10];
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x), mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x), f.y); }
  void main(){
    vec2 uv = vUv; vec2 asp = vec2(uAspect, 1.);
    vec2 disp = vec2(0.); float reveal = 0.;
    for (int i=0; i<10; i++){
      vec4 r = uRip[i]; float t = uTime - r.z;
      if (r.w <= 0. || t < 0. || t > 3.5) continue;
      vec2 dv = (uv - r.xy) * asp; float d = length(dv);
      float rad = t * .30; float life = 1. - t/3.5;
      float ring = sin((d - rad) * 70.) * exp(-pow((d - rad) * 9., 2.));
      disp += normalize(dv + 1e-5) * ring * .0075 * life * r.w;
      reveal = max(reveal, smoothstep(rad + .04, rad - .06, d) * smoothstep(rad - .26, rad - .08, d) * life * r.w);
    }
    vec2 md = (uv - uMouse) * asp; float dm = length(md);
    float lens = smoothstep(.26, 0., dm) * uHover;
    disp += normalize(md + 1e-5) * sin(dm * 80. - uTime * 5.) * .0045 * lens;
    reveal = max(reveal, smoothstep(.21, .04, dm + (noise(uv * 9. + uTime) - .5) * .06) * uHover);
    float sea = smoothstep(.17, .22, uv.y) * smoothstep(.5, .46, uv.y);
    disp.x += sin(uv.y * 240. + uTime * 2.) * .0013 * sea;
    float n = noise(vec2(uv.x * 4., uTime * .35));
    float level = uProg * 1.28 - .12 + sin(uv.x * 13. + uTime * 1.6) * .018 + (n - .5) * .07;
    float tide = smoothstep(level + .018, level - .018, uv.y);
    float edge = exp(-pow((uv.y - level) * 85., 2.)) * step(.001, uProg) * (1. - smoothstep(.93, 1., uProg));
    disp.y += edge * .007 * sin(uv.x * 60. + uTime * 4.);
    disp += tide * (1. - smoothstep(.9, 1., uProg)) * vec2(sin(uv.y * 90. + uTime * 3.), cos(uv.x * 70. + uTime * 2.)) * .0016;
    float m = clamp(max(tide, reveal), 0., 1.);
    vec4 bg = texture2D(uBg, uv + disp);
    vec4 fg = texture2D(uFig, uv + disp * 1.3);
    float lb = dot(bg.rgb, vec3(.299,.587,.114));
    vec3 bgM = vec3(lb) * vec3(.97,.99,1.02); bgM = (bgM - .5) * 1.1 + .5;
    float lf = dot(fg.rgb, vec3(.299,.587,.114));
    vec3 fgM = vec3(.03 + lf * .17);
    vec3 col = mix(mix(bgM, bg.rgb, m), mix(fgM, fg.rgb, m), fg.a);
    col += edge * .6;
    col += (hash(uv * vec2(1733., 977.) + fract(uTime)) - .5) * .035;
    float vig = smoothstep(1.25, .35, length((uv - .5) * vec2(1.1, 1.3)));
    col *= mix(.86, 1., vig);
    gl_FragColor = vec4(col, 1.);
  }`;

  function initGL() {
    try { gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false }); } catch (e) { gl = null; }
    if (!gl) return false;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; } return s; };
    const v = sh(gl.VERTEX_SHADER, VS), fr = sh(gl.FRAGMENT_SHADER, FS);
    if (!v || !fr) return false;
    prog_ = gl.createProgram(); gl.attachShader(prog_, v); gl.attachShader(prog_, fr); gl.linkProgram(prog_);
    if (!gl.getProgramParameter(prog_, gl.LINK_STATUS)) return false;
    gl.useProgram(prog_);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog_, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    ['uBg', 'uFig', 'uTime', 'uProg', 'uAspect', 'uHover', 'uMouse', 'uRip'].forEach(n => uni[n] = gl.getUniformLocation(prog_, n));
    const mk = (unit) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); return t; };
    texBg = mk(0); texFg = mk(1);
    gl.uniform1i(uni.uBg, 0); gl.uniform1i(uni.uFig, 1);
    return true;
  }

  function upload() {
    if (!gl) return;
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, texBg); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bgC);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, texFg); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, fgC);
  }

  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    W = Math.max(2, Math.round(r.width * dpr)); H = Math.max(2, Math.round(r.height * dpr));
    canvas.width = W; canvas.height = H;
    if (!ready) return;
    drawScene();
    if (gl) { gl.viewport(0, 0, W, H); upload(); }
    else paintFallback();
  }

  function paintFallback() {
    const c = canvas.getContext('2d'); if (!c) return;
    c.clearRect(0, 0, W, H); c.drawImage(bgC, 0, 0); c.drawImage(fgC, 0, 0);
  }

  function addRipple(x, y, s) {
    const t = (performance.now() - start) / 1000;
    ripples[ripI] = [x, y, t, s]; ripI = (ripI + 1) % ripples.length;
    lastRip = [x, y]; lastRipT = t;
  }

  const sticky = $('.hero__sticky');
  function onMove(e) {
    const r = sticky.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = 1 - (e.clientY - r.top) / r.height;
    mouse = [x, y]; hoverT = 1;
    const t = (performance.now() - start) / 1000;
    const d = Math.hypot((x - lastRip[0]) * (r.width / r.height), y - lastRip[1]);
    if (d > 0.07 || (t - lastRipT > 0.5 && d > 0.01)) addRipple(x, y, 0.75);
    if (finePointer) hintGone = true;
  }
  sticky.addEventListener('pointermove', onMove);
  sticky.addEventListener('pointerdown', e => { onMove(e); addRipple(mouse[0], mouse[1], 1.1); });
  sticky.addEventListener('pointerleave', () => { hoverT = 0; });

  // copy + gauge
  const l1 = $('.hero__title'), after = $('.hero__after'), eyebrow = $('.hero__eyebrow');
  const gaugeFill = $('#gaugeFill'), gaugeVal = $('#gaugeVal');
  const hint = $('#heroHint'); let hintGone = false;
  if (!finePointer) hint.lastChild.textContent = ' Tap to make waves · swipe up to raise the tide';
  function updateCopy(p) {
    const out = smooth(0.32, 0.52, p), inn = smooth(0.58, 0.8, p);
    l1.style.opacity = 1 - out; l1.style.transform = `translateY(${-out * 40}px)`;
    l1.style.filter = `blur(${out * 6}px)`;
    eyebrow.style.opacity = 1 - out;
    after.style.opacity = inn; after.style.transform = `translateY(${(1 - inn) * 30}px)`;
    after.style.pointerEvents = inn > 0.5 ? 'auto' : 'none';
    const lp = smooth(0.82, 0.97, p);
    $$('.hero__label', labelsEl).forEach((el, i) => {
      const q = clamp(lp * 1.6 - i * 0.18, 0, 1);
      el.style.opacity = q; el.style.transform = `translate(-50%, ${-100 + (1 - q) * 40}%)`;
    });
    hint.style.opacity = p > 0.04 || hintGone ? 0 : 1;
    gaugeFill.style.height = (p * 100) + '%';
    gaugeVal.textContent = (p * 6.2).toFixed(1) + ' ft';
    if (fallback) canvas.style.setProperty('--gray', String(1 - smooth(0.05, 0.95, p)));
  }

  let heroVisible = true;
  new IntersectionObserver(es => { heroVisible = es[0].isIntersecting; }).observe(sticky);
  function frame() {
    requestAnimationFrame(frame);
    if (!heroVisible) return;
    prog += (target - prog) * 0.08;
    hover += (hoverT - hover) * 0.06;
    updateCopy(prog);
    if (gl && ready) {
      const t = (performance.now() - start) / 1000;
      gl.uniform1f(uni.uTime, t); gl.uniform1f(uni.uProg, prog);
      gl.uniform1f(uni.uAspect, W / H); gl.uniform1f(uni.uHover, hover);
      gl.uniform2f(uni.uMouse, mouse[0], mouse[1]);
      gl.uniform4fv(uni.uRip, new Float32Array(ripples.flat()));
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }
  }

  async function init() {
    fallback = !initGL();
    if (fallback) canvas.classList.add('is-fallback');
    await loadImages();
    ready = true; resize();
    if (hasGSAP && window.ScrollTrigger) {
      ScrollTrigger.create({ trigger: '#hero', start: 'top top', end: 'bottom bottom', onUpdate: s => { target = s.progress; } });
    } else {
      addEventListener('scroll', () => { const r = $('#hero').getBoundingClientRect(); target = clamp(-r.top / (r.height - innerHeight), 0, 1); }, { passive: true });
    }
    // intro ripples to show the idea
    if (!reduce) [[0.36, 0.3, 3200], [0.64, 0.26, 4400]].forEach(([x, y, d]) => setTimeout(() => { if (target < 0.05 && hoverT === 0) addRipple(x, y, 0.7); }, d));
    requestAnimationFrame(frame);
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(resize, 150); });
  }
  init();

  return { redraw() { if (!ready) return; drawScene(); gl ? upload() : paintFallback(); } };
})();

/* =========================================================
   STORY — crowd of black suits, four bloom into color
   ========================================================= */
(() => {
  const el = $('#crowd');
  const small = innerWidth <= 640;
  const total = small ? 36 : 48;
  const picks = small ? { 8: 'nightbreak-front', 15: 'autumn-front', 25: 'slate-front', 31: 'bloom-front' }
                      : { 9: 'nightbreak-front', 20: 'autumn-front', 29: 'slate-front', 42: 'bloom-front' };
  let html = '';
  for (let i = 0; i < total; i++) {
    const k = picks[i];
    const tilt = ((i * 37) % 7 - 3) * 0.8;
    html += `<div class="person" style="transform:rotate(${tilt}deg) translateY(${(i * 13) % 5}px)" ${k ? `data-suit="${k.split('-')[0]}" role="button" tabindex="0" aria-label="${SUITS[k.split('-')[0]].name}"` : ''}>
      <span class="person__sil"></span>${k ? `<img src="assets/${k}.webp" alt="" loading="lazy">` : ''}</div>`;
  }
  el.innerHTML = html;
  const colored = $$('.person[data-suit]', el);
  colored.forEach(p => {
    p.style.cursor = 'pointer';
    const go = () => { setSuit(p.dataset.suit); scrollToEl('#collection'); };
    p.addEventListener('click', go);
    p.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
  });
  const run = () => colored.forEach((p, i) => setTimeout(() => p.classList.add('is-color'), 350 + i * 420));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { run(); io.disconnect(); } }), { threshold: 0.4 });
    io.observe(el);
  } else run();
})();

/* =========================================================
   COLLECTION — tide chart tabs re-theme the page
   ========================================================= */
const tideY = x => {
  for (let i = 0; i < TIDE_PTS.length - 1; i++) {
    const [x0, y0] = TIDE_PTS[i], [x1, y1] = TIDE_PTS[i + 1];
    if (x >= x0 && x <= x1) { const t = (x - x0) / (x1 - x0); return y0 + (y1 - y0) * (1 - Math.cos(Math.PI * t)) / 2; }
  }
  return 110;
};
(() => {
  let d = '';
  for (let x = 0; x <= 1200; x += 8) d += (x ? 'L' : 'M') + x + ' ' + tideY(x).toFixed(1);
  $('#tideLine').setAttribute('d', d);
  $('#tideArea').setAttribute('d', d + ' L1200 220 L0 220 Z');
  $('#tideTabs').innerHTML = ORDER.map((k, i) => {
    const s = SUITS[k];
    return `<button class="ttab" role="tab" id="tab-${k}" data-suit="${k}" aria-selected="${k === current}" aria-controls="pdp">
      <img src="assets/${s.img}-front.webp" alt="" width="44" height="58">
      <b>${s.name}</b><span>${s.short}</span>
      <span class="ttab__sw">${s.colors.map(c => `<i style="background:${c[0]}"></i>`).join('')}</span>
    </button>`;
  }).join('');
  $$('.ttab').forEach(b => b.addEventListener('click', () => setSuit(b.dataset.suit)));
  $('#tideTabs').addEventListener('keydown', e => {
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    const i = ORDER.indexOf(current) + (e.key === 'ArrowRight' ? 1 : -1);
    const k = ORDER[(i + 4) % 4]; setSuit(k); $('#tab-' + k).focus();
  });
})();

let tideX = 150, view = 'front';
function placeNow(x) { const c = $('#tideNow'); c.setAttribute('cx', x); c.setAttribute('cy', tideY(x)); }
placeNow(tideX);

function setSuit(key, opts = {}) {
  if (!SUITS[key]) return;
  const changed = key !== current;
  current = key;
  const s = SUITS[key];
  document.documentElement.dataset.suit = key;
  $('#navSuit').textContent = s.name;
  $$('.ttab').forEach(b => b.setAttribute('aria-selected', String(b.dataset.suit === key)));
  // tide "now" marker travels along the curve
  const tx = 150 + ORDER.indexOf(key) * 300;
  if (hasGSAP && !reduce) { const o = { x: tideX }; gsap.to(o, { x: tx, duration: 1.1, ease: 'power3.inOut', onUpdate: () => placeNow(o.x) }); }
  else placeNow(tx);
  tideX = tx;
  // PDP
  $('#pdpTide').textContent = s.tide;
  $('#pdpTag').innerHTML = `<em>${s.tag}</em>`;
  $('#ringText').textContent = `${s.name.toUpperCase()} · LIMESTONE NEOPRENE · TIDALFLEX 3/2 · `;
  $('#pdpSwatches').innerHTML = s.colors.map(c => `<i style="background:${c[0]}" title="${c[1]}"></i>`).join('') + `<span>${s.colors.map(c => c[1]).join(' · ')}</span>`;
  $('#tempRange').textContent = s.temp;
  const name = $('#pdpName'), img = $('#pdpImg');
  const swap = () => { name.textContent = s.name; img.src = `assets/${s.img}-${view}.webp`; img.alt = `${s.name} women's wetsuit, ${view} view`; };
  if (hasGSAP && changed && !reduce) {
    gsap.timeline()
      .to([name, img], { opacity: 0, y: 20, duration: 0.25, ease: 'power2.in' })
      .add(swap)
      .to(img, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
      .to(name, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, '<0.05');
  } else swap();
  hero.redraw && hero.redraw();
  if (!opts.silent && changed) toast(`Page re-tuned to <b>${s.name}</b>`);
}
$$('.pdp__views button').forEach(b => b.addEventListener('click', () => {
  view = b.dataset.view;
  $$('.pdp__views button').forEach(x => x.classList.toggle('is-on', x === b));
  const img = $('#pdpImg');
  if (hasGSAP && !reduce) gsap.fromTo(img, { opacity: 0, rotateY: 40 }, { opacity: 1, rotateY: 0, duration: 0.6, ease: 'power3.out' });
  img.src = `assets/${SUITS[current].img}-${view}.webp`;
}));
let selSize = '6', selThick = '3/2mm';
$$('#optSize .chip').forEach(b => b.addEventListener('click', () => { selSize = b.dataset.v; $$('#optSize .chip').forEach(x => x.classList.toggle('is-on', x === b)); }));
$$('#optThick .chip').forEach(b => b.addEventListener('click', () => {
  selThick = b.dataset.v; $$('#optThick .chip').forEach(x => x.classList.toggle('is-on', x === b));
  const soon = selThick === '4/3mm';
  $('#waitNote').hidden = !soon;
  $('#addBtn').innerHTML = soon ? 'Join the 4/3 waitlist' : `Add to bag <span>· ${money(PRICE)}</span>`;
  $('#tempRange').textContent = soon ? '54–62°F' : SUITS[current].temp;
}));
$('#addBtn').addEventListener('click', () => {
  if (selThick === '4/3mm') { toast(`You're on the 4/3 <b>${SUITS[current].name}</b> waitlist 🌊`); return; }
  addToCart(current, selSize, '3/2mm');
});
setSuit('nightbreak', { silent: true });

/* =========================================================
   GALLERY — drag-to-explore lineup
   ========================================================= */
(() => {
  const cards = [
    { t: 'photo', src: 'life-1.webp', cap: 'Golden-hour check', sub: 'Dawn patrol · Southern California' },
    { t: 'suit', k: 'nightbreak', v: 'front' },
    { t: 'quote', q: '“Fits like a glove and is my favorite suit to wear!”', who: 'Sarah S. · San Clemente' },
    { t: 'suit', k: 'bloom', v: 'side' },
    { t: 'photo', wide: true, src: 'life-2.webp', cap: 'Built for long sessions', sub: 'Limestone neoprene · GBS seams' },
    { t: 'suit', k: 'autumn', v: 'back' },
    { t: 'suit', k: 'slate', v: 'side' },
    { t: 'quote', q: 'Stand out in the lineup. <br>Not in the parking lot.', who: 'The TideStyles crew' },
    { t: 'suit', k: 'bloom', v: 'back' },
    { t: 'suit', k: 'nightbreak', v: 'side' },
    { t: 'suit', k: 'autumn', v: 'front' },
    { t: 'suit', k: 'slate', v: 'back' }
  ];
  const views = { front: 'Front', side: '¾ view', back: 'Back' };
  $('#galTrack').innerHTML = cards.map((c, i) => {
    if (c.t === 'photo') return `<figure class="gcard gcard--photo${c.wide ? ' gcard--wide' : ''}"><img src="assets/${c.src}" alt="${c.cap}" loading="lazy" draggable="false"><figcaption class="gcard__cap"><em>${c.cap}</em><small>${c.sub}</small></figcaption></figure>`;
    if (c.t === 'quote') return `<div class="gcard gcard--quote"><p>${c.q}<b>${c.who}</b></p></div>`;
    const s = SUITS[c.k];
    return `<a class="gcard gcard--suit" href="#collection" data-suit="${c.k}" style="--c1:${s.card[0]};--c2:${s.card[1]}" draggable="false">
      <div class="gcard__top"><span>${String(i + 1).padStart(2, '0')} / ${cards.length}</span><span>${views[c.v]}</span></div>
      <img src="assets/${s.img}-${c.v}.webp" alt="${s.name} wetsuit ${views[c.v]}" loading="lazy" draggable="false">
      <div class="gcard__name">${s.name}<em>${money(PRICE)}</em></div></a>`;
  }).join('');

  const view = $('#galView'), track = $('#galTrack'), bar = $('#galBar'), cur = $('#dragCursor');
  let x = 0, tx = 0, min = 0, dragging = false, sx = 0, startX = 0, vel = 0, lastX = 0, lastT = 0, moved = 0;
  const bounds = () => { min = Math.min(0, view.clientWidth - track.scrollWidth - Math.max(24, (innerWidth - 1320) / 2)); tx = clamp(tx, min, 0); };
  bounds(); addEventListener('resize', bounds);
  addEventListener('load', bounds);
  view.addEventListener('pointerdown', e => {
    dragging = true; moved = 0; sx = e.clientX; startX = tx; lastX = e.clientX; lastT = performance.now(); vel = 0;
    cur.classList.add('is-down');
  });
  addEventListener('pointermove', e => {
    if (finePointer) { cur.style.left = e.clientX + 'px'; cur.style.top = e.clientY + 'px'; }
    if (!dragging) return;
    const dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx));
    if (moved > 6) view.setPointerCapture?.(e.pointerId);
    tx = startX + dx;
    if (tx > 0) tx *= 0.35; if (tx < min) tx = min + (tx - min) * 0.35;
    const now = performance.now(); vel = (e.clientX - lastX) / Math.max(1, now - lastT) * 16; lastX = e.clientX; lastT = now;
  });
  const up = () => { if (!dragging) return; dragging = false; cur.classList.remove('is-down'); tx = clamp(tx + vel * 18, min, 0); };
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
  view.addEventListener('click', e => {
    if (moved > 6) { e.preventDefault(); e.stopPropagation(); return; }
    const a = e.target.closest('[data-suit]'); if (a) setSuit(a.dataset.suit);
  }, true);
  if (finePointer) {
    view.addEventListener('pointerenter', () => cur.classList.add('is-on'));
    view.addEventListener('pointerleave', () => cur.classList.remove('is-on'));
  } else view.style.cursor = 'grab';
  view.addEventListener('wheel', e => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); tx = clamp(tx - e.deltaX, min, 0); }
  }, { passive: false });
  view.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') tx = clamp(tx - 320, min, 0);
    if (e.key === 'ArrowLeft') tx = clamp(tx + 320, min, 0);
  });
  $('#galPrev').addEventListener('click', () => tx = clamp(tx + 340, min, 0));
  $('#galNext').addEventListener('click', () => tx = clamp(tx - 340, min, 0));
  let galVisible = false;
  new IntersectionObserver(es => { galVisible = es[0].isIntersecting; }).observe(view);
  const cardsEls = $$('.gcard', track);
  const loop = () => {
    requestAnimationFrame(loop);
    if (!galVisible && Math.abs(tx - x) < 0.5) return;
    x += (tx - x) * (dragging ? 0.35 : 0.09);
    track.style.transform = `translate3d(${x}px,0,0)`;
    const ratio = view.clientWidth / track.scrollWidth;
    const p = min ? clamp(x / min, 0, 1) : 0;
    bar.style.width = (ratio * 100) + '%';
    bar.style.transform = `translateX(${p * (1 / ratio - 1) * 100}%)`;
    // subtle skew with speed
    const sk = clamp((tx - x) * 0.01, -4, 4);
    cardsEls.forEach(c => c.style.transform = `skewX(${sk.toFixed(2)}deg)`);
  };
  loop();
})();

/* =========================================================
   REVIEWS — surf-report cards
   ========================================================= */
(() => {
  const R = [
    { q: 'Fits like a glove and is my favorite suit to wear!', n: 'Sarah S.', spot: 'San Clemente, CA', swell: '3–4 ft · 12s', wind: 'Offshore 4 kt', wdeg: 200, water: '64°F', grade: 'Epic' },
    { q: 'Finally found a wetsuit that combines style and comfort. The floral detailing is beautiful, and the overall fit is fantastic.', n: 'Emily P.', spot: 'San Diego, CA', swell: '2–3 ft · 10s', wind: 'Light 3 kt', wdeg: 160, water: '66°F', grade: 'Clean' },
    { q: 'Really happy with my purchase. The wetsuit feels well-made, fits perfectly, and is great for my regular surfing sessions.', n: 'Mia M.', spot: 'Santa Cruz, CA', swell: '4–6 ft · 14s', wind: 'Offshore 6 kt', wdeg: 215, water: '57°F', grade: 'Firing' },
    { q: 'Such a beautiful design! I love how comfortable it feels, and the attention to detail makes it stand out.', n: 'Olivia B.', spot: 'Huntington Beach, CA', swell: '3–4 ft · 11s', wind: 'Glassy 1 kt', wdeg: 180, water: '63°F', grade: 'Glassy' },
    { q: 'Great design and a really comfortable fit. It feels flexible in the water and looks even better in person. Definitely impressed!', n: 'Amber P.', spot: 'Oakland, CA', swell: '2–4 ft · 13s', wind: 'Offshore 5 kt', wdeg: 230, water: '55°F', grade: 'Epic' }
  ];
  const arrow = deg => `<svg viewBox="0 0 16 16" style="transform:rotate(${deg}deg)" aria-hidden="true"><path d="M8 1 13 14 8 11 3 14Z"/></svg>`;
  const chart = (seed) => {
    let d = 'M0 54'; for (let i = 0; i <= 24; i++) { const y = 30 + Math.sin(i * 0.55 + seed) * 12 + Math.sin(i * 1.3 + seed * 2) * 5; d += ` L${i * (300 / 24)} ${y.toFixed(1)}`; }
    return `<svg class="rcard__chart" viewBox="0 0 300 54" preserveAspectRatio="none" aria-hidden="true"><path d="${d} L300 54 Z"/></svg>`;
  };
  $('#reportsGrid').innerHTML = R.map((r, i) => `
    <article class="rcard rv">
      <div class="rcard__head"><div class="rcard__spot"><small>Surf report · No. ${String(i + 1).padStart(3, '0')}</small>${r.spot}</div><span class="rcard__grade">${r.grade}</span></div>
      ${chart(i * 1.7)}
      <div class="rcard__stats">
        <div class="rcard__stat"><small>Swell</small><b>${r.swell}</b></div>
        <div class="rcard__stat"><small>Wind</small><b>${arrow(r.wdeg)}${r.wind}</b></div>
        <div class="rcard__stat"><small>Water</small><b>${r.water}</b></div>
      </div>
      <div class="rcard__body">
        <p class="rcard__q">“${r.q}”</p>
        <div class="rcard__who"><span class="rcard__av">${r.n[0]}</span><div><b>${r.n}</b><br><small style="opacity:.6">Verified buyer</small></div>
          <span class="rcard__rate" aria-label="Rated 5 out of 5"><i></i><i></i><i></i><i></i><i></i></span></div>
      </div>
    </article>`).join('') + `
    <article class="rcard rcard--cta rv">
      <p class="eyebrow" style="color:var(--foam)">File your own report</p>
      <h3>Surfed yours yet? <em>Tell us how the session went.</em></h3>
      <a class="btn" href="#join">Share a surf report →</a>
    </article>`;
})();

/* =========================================================
   REQUEST A STYLE — color mixer
   ========================================================= */
(() => {
  const PIG = [
    ['Seafoam', '#7fc8b8'], ['Coral', '#ef7a63'], ['Deep Sea', '#1f3b57'], ['Sand', '#e8d6b5'], ['Marigold', '#f0a23a'], ['Orchid', '#d58ac0'],
    ['Kelp', '#4f6b3a'], ['Lagoon', '#2aa3b5'], ['Sunset', '#e9583f'], ['Lilac', '#b9a6e0'], ['Cocoa', '#5a3330'], ['Sea Glass', '#bfe3d7']
  ];
  const ZN = { zYoke: 'yoke', zSleeve: 'sleeves', zBody: 'body', zSide: 'side panels', zCollar: 'collar' };
  const svg = $('.mixer__zones'), defs = $('defs', svg);
  const suitEl = $('#mixSuit');
  let A = PIG[0], B = PIG[1], amt = 50, well = 'A', zone = 'zYoke', pat = 'solid';
  const state = {};

  const hex2rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const toLin = c => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
  const toS = c => Math.round(255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055));
  const mix = (a, b, t) => { const x = hex2rgb(a).map(toLin), y = hex2rgb(b).map(toLin); return '#' + x.map((v, i) => toS(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const mixed = () => mix(A[1], B[1], amt / 100);

  $('#pigments').innerHTML = PIG.map(([n, c]) => `<button class="pig" data-n="${n}" data-c="${c}" style="--c:${c}" aria-label="${n}"><i></i>${n}</button>`).join('');
  $('#mixPresets').innerHTML = ORDER.map(k => `<button data-suit="${k}" title="Start from ${SUITS[k].name}" aria-label="Start from ${SUITS[k].name}" style="background:conic-gradient(${SUITS[k].colors.map((c, i, a) => `${c[0]} ${i / a.length * 100}% ${(i + 1) / a.length * 100}%`).join(',')})"></button>`).join('');

  function patternFill(z, type, base, a, b) {
    const id = `p-${z}`;
    $('#' + id)?.remove();
    if (type === 'solid') return base;
    const tpl = { bloom: 'patBloom', stripe: 'patStripe', wave: 'patWave' }[type];
    const p = $('#' + tpl).cloneNode(true); p.id = id;
    p.style.setProperty('--pb-bg', base); p.style.setProperty('--pb-a', a); p.style.setProperty('--pb-b', b); p.style.setProperty('--pb-c', '#f6e6cc');
    p.style.setProperty('--ps-bg', base); p.style.setProperty('--ps-a', a);
    p.style.setProperty('--pw-bg', base); p.style.setProperty('--pw-a', a);
    // CSS vars don't flow into SVG presentation attributes in every browser — set explicitly
    p.querySelectorAll('[fill^="var("], [stroke^="var("]').forEach(el => {
      ['fill', 'stroke'].forEach(attr => {
        const v = el.getAttribute(attr); if (!v || !v.startsWith('var(')) return;
        const name = v.match(/--[\w-]+/)[0];
        const map = { '--pb-bg': base, '--pb-a': a, '--pb-b': b, '--pb-c': '#f6e6cc', '--ps-bg': base, '--ps-a': a, '--pw-bg': base, '--pw-a': a };
        el.setAttribute(attr, map[name] || base);
      });
    });
    defs.appendChild(p);
    return `url(#${id})`;
  }
  function paint(z, color, type = 'solid', a = '#fff', b = '#fff') {
    state[z] = { color, type, a, b };
    $('#' + z).setAttribute('fill', patternFill(z, type, color, a, b));
    renderRecipe();
  }
  function loadPreset(k) {
    Object.entries(SUITS[k].preset).forEach(([z, v]) => paint(z, v[0], v[1] || 'solid', v[2], v[3]));
    suitEl.classList.remove('flash'); void suitEl.offsetWidth; suitEl.classList.add('flash');
  }
  function renderRecipe() {
    $('#recipe').innerHTML = Object.entries(state).map(([z, s]) => `<span><i style="background:${s.color}"></i>${ZN[z]}${s.type !== 'solid' ? ' · ' + s.type : ''} <b>${s.color.toUpperCase()}</b></span>`).join('');
  }
  function renderMix() {
    const m = mixed();
    const root = $('.mixer');
    root.style.setProperty('--a', A[1]); root.style.setProperty('--b', B[1]); root.style.setProperty('--m', m);
    $('#wellA i').style.setProperty('--c', A[1]); $('#wellA b').textContent = A[0];
    $('#wellB i').style.setProperty('--c', B[1]); $('#wellB b').textContent = B[0];
    $('#wellA').classList.toggle('is-target', well === 'A'); $('#wellB').classList.toggle('is-target', well === 'B');
    $('#mixHex').textContent = m.toUpperCase();
    $('#mixName').textContent = amt <= 2 ? A[0] : amt >= 98 ? B[0] : `${A[0]} × ${B[0]} · ${100 - amt}/${amt}`;
    $$('.pig').forEach(p => { p.classList.toggle('is-a', p.dataset.n === A[0]); p.classList.toggle('is-b', p.dataset.n === B[0]); });
  }
  function setZone(z) {
    zone = z;
    $$('#zoneTabs .chip').forEach(c => c.classList.toggle('is-on', c.dataset.zone === z));
    $$('#mixHot button').forEach(c => c.classList.toggle('is-on', c.dataset.zone === z));
    $('#applyBtn').textContent = `Paint the ${ZN[z]}`;
  }
  function setWell(w) { well = w; $$('.mixer__target .chip').forEach(c => c.classList.toggle('is-on', c.dataset.well === w)); renderMix(); }

  $('#pigments').addEventListener('click', e => {
    const p = e.target.closest('.pig'); if (!p) return;
    if (well === 'A') { A = [p.dataset.n, p.dataset.c]; setWell('B'); } else { B = [p.dataset.n, p.dataset.c]; setWell('A'); }
    renderMix();
  });
  $$('.mixer__target .chip').forEach(c => c.addEventListener('click', () => setWell(c.dataset.well)));
  $('#wellA').addEventListener('click', () => setWell('A')); $('#wellB').addEventListener('click', () => setWell('B'));
  $('#mixRange').addEventListener('input', e => { amt = +e.target.value; renderMix(); });
  $$('#zoneTabs .chip, #mixHot button').forEach(c => c.addEventListener('click', () => setZone(c.dataset.zone)));
  $$('#patTabs .chip').forEach(c => c.addEventListener('click', () => { pat = c.dataset.pat; $$('#patTabs .chip').forEach(x => x.classList.toggle('is-on', x === c)); }));
  $('#applyBtn').addEventListener('click', () => {
    const m = mixed();
    paint(zone, pat === 'solid' ? m : m, pat, pat === 'solid' ? m : (A[1] === m ? '#f6e6cc' : A[1]), B[1]);
    const el = $('#' + zone);
    if (hasGSAP && !reduce) gsap.fromTo(el, { opacity: 0.2 }, { opacity: 1, duration: 0.7, ease: 'power2.out' });
    const order = ['zYoke', 'zSleeve', 'zBody', 'zSide', 'zCollar'];
    setZone(order[(order.indexOf(zone) + 1) % order.length]);
  });
  $('#mixPresets').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { loadPreset(b.dataset.suit); setSuit(b.dataset.suit); } });
  $('#mixRandom').addEventListener('click', () => {
    const r = () => PIG[Math.floor(Math.random() * PIG.length)][1];
    const pats = ['solid', 'solid', 'solid', 'bloom', 'stripe', 'wave'];
    ['zYoke', 'zSleeve', 'zBody', 'zSide', 'zCollar'].forEach(z => {
      const t = z === 'zBody' || z === 'zCollar' ? 'solid' : pats[Math.floor(Math.random() * pats.length)];
      paint(z, r(), t, r(), r());
    });
    suitEl.classList.remove('flash'); void suitEl.offsetWidth; suitEl.classList.add('flash');
  });
  $('#reqForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#reqName').value.trim() || 'your style';
    toast(`“${name}” is on its way to the TideStyles crew 🎨`);
    e.target.reset();
  });

  loadPreset('autumn'); setZone('zYoke'); renderMix();
})();

/* =========================================================
   SIDE CART with upsells
   ========================================================= */
const cart = [];
const cartEl = $('#cart'), scrim = $('#scrim');
const FREE_SHIP = 300, BONUS = 650;
function openCart() { cartEl.classList.add('is-on'); scrim.classList.add('is-on'); cartEl.setAttribute('aria-hidden', 'false'); lenis && lenis.stop(); }
function closeCart() { cartEl.classList.remove('is-on'); scrim.classList.remove('is-on'); cartEl.setAttribute('aria-hidden', 'true'); lenis && lenis.start(); }
$('#cartBtn').addEventListener('click', openCart);
$('#cartClose').addEventListener('click', closeCart);
scrim.addEventListener('click', closeCart);
addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });

function addToCart(key, size, thick) {
  const f = cart.find(i => i.key === key && i.size === size && i.thick === thick);
  if (f) f.qty++; else cart.push({ key, size, thick, qty: 1 });
  renderCart(); openCart();
  const b = $('#cartBtn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
}
function renderCart() {
  const count = cart.reduce((a, i) => a + i.qty, 0);
  const sub = cart.reduce((a, i) => a + i.qty * PRICE, 0);
  $('#cartCount').textContent = count; $('#cartTitleCount').textContent = count; $('#cartPlural').textContent = count === 1 ? '' : 's';
  $('#cartSub').textContent = money(sub);
  $('#shipBar').style.width = Math.min(100, sub / (BONUS + 50) * 100) + '%';
  $('#shipTxt').innerHTML = sub === 0 ? 'Add a suit to unlock <b>free shipping</b>'
    : sub < FREE_SHIP ? `You're ${money(FREE_SHIP - sub)} from <b>free shipping</b>`
    : sub < BONUS ? `<b>Free shipping unlocked.</b> Add a second suit for free key-pocket wax`
    : `<b>Quiver complete</b> — free shipping + key-pocket wax`;
  $('#cartItems').innerHTML = cart.length ? cart.map((it, idx) => {
    const s = SUITS[it.key];
    return `<div class="citem">
      <div class="citem__img" style="--c1:${s.card[0]}"><img src="assets/${s.img}-front.webp" alt=""></div>
      <div><b>${s.name}</b><small>Women's · Size ${it.size} · TidalFlex ${it.thick}</small>
        <div class="citem__qty"><button data-q="-1" data-i="${idx}" aria-label="Decrease">−</button><span>${it.qty}</span><button data-q="1" data-i="${idx}" aria-label="Increase">+</button></div></div>
      <div class="citem__right"><b>${money(it.qty * PRICE)}</b><button class="citem__rm" data-rm="${idx}">Remove</button></div>
    </div>`;
  }).join('') : `<div class="cart__empty"><em>A quiver of none.</em>Pick a tide above to add your first suit.</div>`;
  const inCart = new Set(cart.map(i => i.key));
  const ups = ORDER.filter(k => !inCart.has(k));
  $('#cartUps').innerHTML = ups.map(k => {
    const s = SUITS[k];
    return `<div class="ucard"><div class="ucard__img" style="--c1:${s.card[0]}"><span class="ucard__tag">${inCart.size ? 'Swap day' : 'Popular'}</span><img src="assets/${s.img}-front.webp" alt=""></div>
      <b>${s.name}</b><small>${money(PRICE)} · size ${selSize}</small><button data-up="${k}">+ Add</button></div>`;
  }).join('') + `<div class="ucard"><div class="ucard__img" style="--c1:var(--foam)"><span class="ucard__tag">Custom</span><svg viewBox="0 0 40 40" width="54" height="54" aria-hidden="true"><circle cx="15" cy="16" r="9" fill="#ef7a63"/><circle cx="25" cy="16" r="9" fill="#7fc8b8" opacity=".85"/><circle cx="20" cy="25" r="9" fill="#f0a23a" opacity=".8"/></svg></div>
      <b>Your own colorway</b><small>Request a Style</small><button data-mix="1">Open mixer</button></div>`;
}
cartEl.addEventListener('click', e => {
  const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]'), up = e.target.closest('[data-up]'), mx = e.target.closest('[data-mix]');
  if (q) { const it = cart[+q.dataset.i]; it.qty += +q.dataset.q; if (it.qty <= 0) cart.splice(+q.dataset.i, 1); renderCart(); }
  if (rm) { cart.splice(+rm.dataset.rm, 1); renderCart(); }
  if (up) { addToCart(up.dataset.up, selSize, '3/2mm'); toast(`${SUITS[up.dataset.up].name} added to your quiver`); }
  if (mx) { closeCart(); setTimeout(() => scrollToEl('#mixer'), 300); }
});
$('#checkoutBtn').addEventListener('click', () => toast(cart.length ? 'Checkout opens in Shopify on the live store' : 'Your bag is empty — pick a tide first'));
$('#giftChk').addEventListener('change', e => e.target.checked && toast('A handwritten tide card will be tucked in 💌'));
renderCart();

$('#joinForm').addEventListener('submit', e => { e.preventDefault(); toast("You're in the current. Watch your inbox 🌊"); e.target.reset(); });

/* =========================================================
   Reveal animations
   ========================================================= */
if (hasGSAP && window.ScrollTrigger && !reduce) {
  $$('.sec-head, .story__text, .story__crowd, .tide, .pdp__stage, .pdp__info, .pdp__specs, .diff__card, .mixer__stage, .step, .join__left, .faq').forEach(el => el.classList.add('rv'));
  ScrollTrigger.batch('.rv', {
    start: 'top 88%', once: true,
    onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out', stagger: 0.06 })
  });
  gsap.to('.foot__big', { xPercent: -6, ease: 'none', scrollTrigger: { trigger: '.foot', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  addEventListener('load', () => ScrollTrigger.refresh());
} else {
  $$('.rv').forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; });
}
})();
