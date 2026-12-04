/* Russell's Medical — home page concept v2 */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const gbp = n => '£' + n.toFixed(2);
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(pointer: fine)').matches;
const G = window.gsap, ST = window.ScrollTrigger;
if (G && ST) G.registerPlugin(ST); else document.documentElement.classList.add('no-gsap');

/* ---------- toast ---------- */
let tt;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2800); }

/* ---------- smooth scroll ---------- */
let lenis = null;
if (window.Lenis && !RM) {
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  if (G && ST) { lenis.on('scroll', ST.update); G.ticker.add(t => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0); }
  else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
}
const lockScroll = on => { if (lenis) on ? lenis.stop() : lenis.start(); document.body.style.overflow = on ? 'hidden' : ''; };
function goTo(sel) { const el = typeof sel === 'string' ? $(sel) : sel; if (!el) return; if (lenis) lenis.scrollTo(el, { offset: -20, duration: 1.4 }); else el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); }
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const h = a.getAttribute('href'); if (h.length < 2) return;
  const el = $(h); if (!el) return;
  e.preventDefault(); closeMenu(); goTo(el);
});

/* ---------- WebGL hero ---------- */
(function hero() {
  const c = $('#gl'); if (!c) return;
  const gl = c.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!gl) { c.remove(); return; }
  const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs = `precision mediump float;uniform vec2 r;uniform float t;uniform vec2 m;
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.02;a*=.5;}return v;}
  void main(){vec2 uv=gl_FragCoord.xy/r;vec2 p=uv*2.-1.;p.x*=r.x/r.y;float T=t*.05;
  vec2 q=vec2(fbm(p*1.2+T),fbm(p*1.2+vec2(5.2,1.3)-T));
  vec2 s=vec2(fbm(p+2.*q+vec2(1.7,9.2)+T*1.3+m*.25),fbm(p+2.*q+vec2(8.3,2.8)-T));
  float f=fbm(p+2.2*s);
  vec3 night=vec3(.039,.086,.075),forest=vec3(.086,.227,.196),sage=vec3(.184,.49,.42),mint=vec3(.62,.88,.78),amber=vec3(.91,.71,.36);
  vec3 col=mix(night,forest,smoothstep(.15,.65,f));
  col=mix(col,sage,smoothstep(.45,.85,f)*.7);
  col=mix(col,mint,smoothstep(.62,.98,f*q.x*1.6)*.55);
  col=mix(col,amber,smoothstep(.55,.95,s.y*q.y*1.8)*.28);
  float v=smoothstep(1.6,.2,length(p*vec2(.8,1.)));col*=mix(.55,1.,v);
  col=mix(col,night,smoothstep(.55,1.,uv.y*0.)+(1.-uv.x)*.25);
  gl_FragColor=vec4(col,1.);}`;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; };
  const v = sh(gl.VERTEX_SHADER, vs), f = sh(gl.FRAGMENT_SHADER, fs);
  if (!v || !f) { c.remove(); return; }
  const pr = gl.createProgram(); gl.attachShader(pr, v); gl.attachShader(pr, f); gl.linkProgram(pr); gl.useProgram(pr);
  const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uR = gl.getUniformLocation(pr, 'r'), uT = gl.getUniformLocation(pr, 't'), uM = gl.getUniformLocation(pr, 'm');
  const SC = 0.5; let mx = 0, my = 0, tx = 0, ty = 0, vis = true, t0 = performance.now();
  function size() { const w = c.clientWidth, h = c.clientHeight; c.width = Math.max(1, w * SC); c.height = Math.max(1, h * SC); gl.viewport(0, 0, c.width, c.height); gl.uniform2f(uR, c.width, c.height); }
  size(); addEventListener('resize', size);
  addEventListener('pointermove', e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; });
  new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis) loop(); }).observe(c);
  function draw(now) { mx += (tx - mx) * .04; my += (ty - my) * .04; gl.uniform1f(uT, (now - t0) / 1000 + 20); gl.uniform2f(uM, mx, -my); gl.drawArrays(gl.TRIANGLES, 0, 6); }
  function loop(now = performance.now()) { draw(now); if (vis && !RM) requestAnimationFrame(loop); }
  loop();
})();

/* ---------- header / progress / mobile bar ---------- */
const hdr = $('#hdr'), mbar = $('#mbar'), prog = $('#progress');
const darkSecs = () => $$('.hero,.how,.why,.final,.foot');
let lastY = 0;
function onScroll() {
  const y = scrollY, H = document.documentElement.scrollHeight - innerHeight;
  prog.style.transform = `scaleX(${H > 0 ? y / H : 0})`;
  hdr.classList.toggle('is-stuck', y > 30);
  const menuOpen = $('#mnav').classList.contains('is-open');
  hdr.classList.toggle('is-hidden', !menuOpen && y > 600 && y > lastY + 4);
  if (y < lastY - 4 || y < 600) hdr.classList.remove('is-hidden');
  lastY = y;
  const probe = hdr.getBoundingClientRect().bottom - 20;
  const dark = darkSecs().some(s => { const r = s.getBoundingClientRect(); return r.top <= probe && r.bottom > probe; });
  hdr.classList.toggle('is-light', !dark && !menuOpen);
  const heroB = $('.hero').getBoundingClientRect().bottom, fin = $('.final').getBoundingClientRect().top;
  mbar.classList.toggle('is-on', heroB < 0 && fin > innerHeight * .6);
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* ---------- mobile menu ---------- */
const burger = $('#burger'), mnav = $('#mnav');
function openMenu() { mnav.hidden = false; requestAnimationFrame(() => mnav.classList.add('is-open')); burger.setAttribute('aria-expanded', 'true'); burger.setAttribute('aria-label', 'Close menu'); hdr.classList.remove('is-light'); lockScroll(true); }
function closeMenu() { if (!mnav.classList.contains('is-open')) return; mnav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Open menu'); lockScroll(false); setTimeout(() => { if (!mnav.classList.contains('is-open')) mnav.hidden = true; onScroll(); }, 700); }
burger.addEventListener('click', () => mnav.classList.contains('is-open') ? closeMenu() : openMenu());

/* ---------- split text ---------- */
function split(el) {
  const walk = node => {
    [...node.childNodes].forEach(ch => {
      if (ch.nodeType === 3) {
        const frag = document.createDocumentFragment();
        ch.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(' '));
          else { const w = document.createElement('span'); w.className = 'w'; const i = document.createElement('span'); i.textContent = part; w.appendChild(i); frag.appendChild(w); }
        });
        ch.replaceWith(frag);
      } else if (ch.nodeType === 1) walk(ch);
    });
  };
  walk(el);
}
$$('.split').forEach(split);

/* ---------- animations ---------- */
if (G && ST && !RM) {
  // hero intro
  const tl = G.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('.hero h1 .w>span', { yPercent: 115, duration: 1.4, stagger: .06 }, .1)
    .from('.kicker', { y: 20, opacity: 0, duration: 1 }, .2)
    .from('.hero__lead,.hero__rr', { y: 24, opacity: 0, duration: 1.1, stagger: .1 }, .5)
    .from('.quiz-wrap', { y: 60, opacity: 0, duration: 1.4 }, .45)
    .from('.hero__trust>span', { y: 16, opacity: 0, duration: .9, stagger: .06 }, .8);

  // headings
  $$('.split').forEach(el => { if (el.closest('.hero')) return; G.from(el.querySelectorAll('.w>span'), { yPercent: 115, duration: 1.2, ease: 'expo.out', stagger: .045, scrollTrigger: { trigger: el, start: 'top 86%' } }); });

  // batch reveals
  const R = $$('.ws,.why__proof li,.svc__card,.num,.gauge-card,.units,.sliders,.bmi-grid .lead,.cmp,.prod,.help,.acc details,.final__ctas,.final__s,.foot__top,.score,.sec-head--row>.lead,.app__stage');
  G.set(R, { opacity: 0, y: 50 });
  ST.batch(R, { start: 'top 90%', onEnter: b => G.to(b, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: .09, overwrite: true }) });

  // service card parallax
  $$('.svc__art').forEach(a => G.to(a, { yPercent: -10, ease: 'none', scrollTrigger: { trigger: a.parentElement, scrub: true } }));
  // marquee speed on scroll skew
  G.to('.marquee__t', { xPercent: -8, ease: 'none', scrollTrigger: { trigger: '.marquee', scrub: 1 } });

  const mm = G.matchMedia();
  mm.add('(min-width: 961px)', () => {
    // horizontal how
    const track = $('#howTrack');
    const dist = () => track.scrollWidth - innerWidth + 40;
    G.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.how', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 } });
    // app tilt
    G.fromTo('#appUi', { rotateX: 18, scale: .94 }, { rotateX: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: '.app__stage', start: 'top 90%', end: 'top 25%', scrub: 1 } });
    G.from('.callout', { opacity: 0, scale: .8, stagger: .15, duration: .8, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.app__stage', start: 'top 45%' } });
    // floating chips mouse parallax
    const mv = e => { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; G.to('.f1', { x: x * 30, y: y * 20, duration: 1 }); G.to('.f2', { x: x * -24, y: y * -18, duration: 1 }); };
    addEventListener('pointermove', mv);
    return () => removeEventListener('pointermove', mv);
  });
  addEventListener('load', () => ST.refresh());
}

/* in-view classes + counters (IO, works without GSAP) */
const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; e.target.classList.add('is-in'); if (e.target.dataset.count != null) count(e.target); io.unobserve(e.target); }), { threshold: .3 });
$$('.svc__card,.app,[data-count]').forEach(el => io.observe(el));
function count(el) {
  const to = +el.dataset.count; if (RM || to === 0) { el.textContent = to; return; }
  const d = 1600, s = performance.now();
  const step = n => { const p = Math.min(1, (n - s) / d), e = 1 - Math.pow(1 - p, 4); el.textContent = Math.round(to * e); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

/* ---------- cursor + magnetic ---------- */
if (FINE && !RM) {
  const cur = $('#cursor'), dot = cur.firstElementChild; let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
  addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; });
  (function f() { cx += (x - cx) * .2; cy += (y - cy) * .2; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(f); })();
  document.addEventListener('pointerover', e => { const t = e.target.closest('[data-cursor]'); if (t && !e.target.closest('button,a')) { cur.classList.add('is-lbl'); dot.textContent = t.dataset.cursor; } else { cur.classList.remove('is-lbl'); dot.textContent = ''; } });
  $$('.magnetic').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px,${(e.clientY - r.top - r.height / 2) * .32}px)`; });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
}

/* ---------- QUIZ ---------- */
const IC = {
  c: '<svg viewBox="0 0 24 24"><path d="M12 21V9M12 13c-2-2-5-2.5-8-2 2 2 5 3 8 2zm0 0c2-2 5-2.5 8-2-2 2-5 3-8 2zm0-4c-1-2.5-3-4.5-5-5.5 1 2.5 3 4.5 5 5.5zm0 0c1-2.5 3-4.5 5-5.5-1 2.5-3 4.5-5 5.5z"/></svg>',
  w: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 9.5a4 4 0 0 1 6 0M12 10l1.3-1.6"/></svg>',
};
function quiz(root) {
  const s = { svc: null, step: 0, a: null };
  const render = () => {
    let h = '';
    const pct = [18, 60, 100][s.step];
    h += `<div class="q-anim"><div class="q__top"><span>Eligibility check</span><span>${s.step < 2 ? `Step ${s.step + 1} of 2` : 'Your result'}</span></div><div class="q__bar"><i style="width:${pct}%"></i></div>`;
    if (s.step === 0) {
      h += `<h3 class="q__h">Let's see if we can help.</h3><p class="q__s">Under a minute. No sign-up needed.</p>
      <div class="q__opts"><button class="q__opt" data-q="svc" data-v="cannabis"><span class="q__ic q__ic--c">${IC.c}</span><span><b>Medicinal cannabis</b><small>Long-term pain, anxiety, sleep &amp; more</small></span><span class="arr">→</span></button>
      <button class="q__opt" data-q="svc" data-v="weight"><span class="q__ic q__ic--w">${IC.w}</span><span><b>Medical weight loss</b><small>A clinician-led programme with ongoing support</small></span><span class="arr">→</span></button></div>`;
    } else if (s.step === 1 && s.svc === 'cannabis') {
      h += `<h3 class="q__h">Have you tried at least two treatments for your condition?</h3><p class="q__s">For example, prescribed painkillers, physiotherapy or talking therapies.</p>
      <div class="q__chips"><button class="q__chip" data-q="a" data-v="ok">Yes, two or more</button><button class="q__chip" data-q="a" data-v="amber">Only one</button><button class="q__chip" data-q="a" data-v="no">Not yet</button></div>`;
    } else if (s.step === 1) {
      h += `<h3 class="q__h">Roughly, what's your BMI?</h3><p class="q__s">Not sure? Use our calculator, it takes 10 seconds.</p>
      <div class="q__chips"><button class="q__chip" data-q="a" data-v="ok">30 or over</button><button class="q__chip" data-q="a" data-v="amber">27 – 29.9</button><button class="q__chip" data-q="a" data-v="no">Under 27</button><button class="q__chip" data-q="calc">Calculate it →</button></div>`;
    } else {
      const C = s.svc === 'cannabis';
      const R = {
        ok: { b: 'Good news: you may be eligible', t: C ? 'A specialist can review whether medicinal cannabis is right for you.' : 'A clinician can review whether medical weight-loss treatment is right for you.', cta: 'Start my free assessment', cls: '' },
        amber: { b: 'You may still be eligible', t: C ? 'Specialists usually look for two or more tried treatments, but every case is reviewed individually.' : 'At this BMI, treatment may be suitable if you have a weight-related condition such as type 2 diabetes or high blood pressure.', cta: 'Continue to full assessment', cls: 'q__badge--a' },
        no: { b: C ? 'Your GP is the best first step' : 'This programme may not be right yet', t: C ? 'UK specialists need to see that licensed treatments have been tried first. We can send you a short guide on what to ask your GP.' : "Medical weight-loss treatment usually starts at a BMI of 27–30. Our health shop has everyday essentials that may still help.", cta: C ? 'Email me the guide' : 'Explore the health shop', cls: 'q__badge--a' },
      }[s.a];
      h += `<div class="q__res"><span class="q__badge ${R.cls}">${s.a === 'ok' ? '✓' : '•'} ${R.b}</span><h3 class="q__h">${s.a === 'no' ? 'Thanks for checking.' : 'Next: a 5-minute assessment.'}</h3><p class="q__s" style="margin:0">${R.t}</p>
      ${s.a !== 'no' ? `<ul><li><i class="ck"></i>Free, with no obligation</li><li><i class="ck"></i>Reviewed by a UK ${C ? 'specialist' : 'clinician'}</li><li><i class="ck"></i>Pay only if treatment is prescribed</li></ul>` : ''}
      <button class="btn ${s.a === 'no' ? 'btn--ghost' : 'btn--mint'}" style="${s.a === 'no' ? 'color:inherit;border-color:rgba(255,255,255,.3)' : ''}" data-q="go" data-v="${s.a}">${R.cta}<span class="btn__arr">→</span></button>
      <p class="q__fine">${s.a !== 'no' ? 'About 5 minutes · secure · UK-based team' : 'No spam. Unsubscribe any time.'}</p></div>`;
    }
    if (s.step > 0) h += `<button class="q__back" data-q="back">← Back</button>`;
    else h += `<p class="q__foot"><i class="ck" style="width:14px;height:14px"></i>Private &amp; secure · your answers aren't stored</p>`;
    h += '</div>';
    root.innerHTML = h;
  };
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-q]'); if (!b) return;
    const q = b.dataset.q, v = b.dataset.v;
    if (q === 'svc') { s.svc = v; s.step = 1; }
    else if (q === 'a') { s.a = v; s.step = 2; }
    else if (q === 'back') { s.step--; }
    else if (q === 'calc') { closeQuiz(); goTo('#bmi'); return; }
    else if (q === 'go') {
      if (v === 'no' && s.svc === 'weight') { closeQuiz(); goTo('#shop'); return; }
      toast(v === 'no' ? "Guide requested: we'll email it shortly (demo)" : `Opens the full ${s.svc === 'cannabis' ? 'medicinal cannabis' : 'weight-loss'} assessment (demo)`); return;
    }
    render();
  });
  render();
  return { set(svc) { s.svc = svc || null; s.step = svc ? 1 : 0; s.a = null; render(); } };
}
quiz($('#heroQuiz'));
const mq = quiz($('#modalQuiz'));
const qm = $('#qmodal');
function openQuiz(svc) { mq.set(svc); qm.hidden = false; requestAnimationFrame(() => qm.classList.add('is-on')); lockScroll(true); setTimeout(() => qm.querySelector('.x').focus(), 80); }
function closeQuiz() { if (qm.hidden) return; qm.classList.remove('is-on'); setTimeout(() => { qm.hidden = true; }, 350); if (!$('#cart').classList.contains('is-on')) lockScroll(false); }
qm.addEventListener('click', e => { if (e.target === qm) closeQuiz(); });

/* ---------- WHY feature switcher ---------- */
(function why() {
  const ws = $('#ws'); if (!ws) return;
  const items = $$('.ws__item', ws), panels = $$('.ws__p', ws), stage = $('.ws__stage', ws), num = $('#wsNum');
  let cur = 0, timers = [];
  if (RM) ws.classList.add('is-static');
  function scramble() {
    timers.forEach(t => { clearTimeout(t); clearInterval(t); }); timers = [];
    const dds = $$('#wp2 [data-scr]'), CH = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#*';
    dds.forEach(dd => { if (!dd.dataset.mask) dd.dataset.mask = dd.textContent; dd.textContent = dd.dataset.mask; });
    if (RM) return;
    timers.push(setTimeout(() => dds.forEach((dd, k) => {
      const target = dd.dataset.scr; let f = 0;
      const iv = setInterval(() => {
        f++; const n = Math.floor(f / 2);
        dd.textContent = target.split('').map((c, i) => i < n ? c : c === ' ' ? ' ' : CH[Math.floor(Math.random() * CH.length)]).join('');
        if (n >= target.length) { clearInterval(iv); timers.push(setTimeout(() => { dd.textContent = dd.dataset.mask; }, 1800)); }
      }, 28 + k * 6);
      timers.push(iv);
    }), 1300));
  }
  function set(i, user) {
    cur = (i + items.length) % items.length;
    items.forEach((b, k) => { const on = k === cur; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
    panels.forEach((p, k) => p.classList.toggle('is-on', k === cur));
    stage.dataset.p = cur; num.textContent = String(cur + 1).padStart(2, '0');
    if (cur === 2) scramble();
    if (user) ws.classList.add('is-static');
  }
  items.forEach((b, k) => {
    b.addEventListener('click', () => set(k, true));
    b.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); set(cur + 1, true); items[cur].focus(); }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); set(cur - 1, true); items[cur].focus(); }
    });
    b.querySelector('.ws__bar i').addEventListener('animationend', () => { if (!ws.classList.contains('is-static')) set(cur + 1); });
  });
  if (FINE) { ws.addEventListener('pointerenter', () => ws.classList.add('is-paused')); ws.addEventListener('pointerleave', () => ws.classList.remove('is-paused')); }
  ws.classList.add('is-paused');
  new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { if (!ws.matches(':hover')) ws.classList.remove('is-paused'); }
    else ws.classList.add('is-paused');
  }), { threshold: .35 }).observe(ws);
  set(0);
})();

/* ---------- BMI ---------- */
const hR = $('#hR'), wR = $('#wR'); let unit = 'metric';
function fill(r) { r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%'); }
function bmi() {
  const h = +hR.value, w = +wR.value, b = w / Math.pow(h / 100, 2);
  fill(hR); fill(wR);
  if (unit === 'metric') { $('#hV').textContent = h + ' cm'; $('#wV').textContent = w + ' kg'; }
  else { const inch = h / 2.54, ft = Math.floor(inch / 12), i = Math.round(inch - ft * 12), lb = w * 2.20462, st = Math.floor(lb / 14); $('#hV').textContent = `${ft}′ ${i}″`; $('#wV').textContent = `${st} st ${Math.round(lb - st * 14)} lb`; }
  $('#bmiV').textContent = b.toFixed(1);
  $('#bmiL').textContent = 'BMI · ' + (b < 18.5 ? 'underweight' : b < 25 ? 'healthy' : b < 30 ? 'overweight' : b < 40 ? 'obese' : 'severely obese') + ' range';
  const pct = Math.max(0, Math.min(100, (b - 15) / 30 * 100));
  $('#gArc').setAttribute('stroke-dashoffset', 100 - pct);
  $('#gNeedle').style.transform = `rotate(${-90 + pct * 1.8}deg)`;
  const v = $('#verdict'), cta = $('#bmiCta');
  if (b >= 30) { v.className = 'verdict v-ok'; v.textContent = '✓ You may be eligible for our weight-loss programme.'; cta.dataset.quiz = 'weight'; cta.firstChild.textContent = 'Start my free assessment'; }
  else if (b >= 27) { v.className = 'verdict v-amber'; v.textContent = 'You may be eligible if you have a weight-related condition.'; cta.dataset.quiz = 'weight'; cta.firstChild.textContent = 'Check with a clinician'; }
  else { v.className = 'verdict v-no'; v.textContent = 'The programme is unlikely to be suitable at this BMI.'; cta.dataset.quiz = ''; cta.firstChild.textContent = 'Ask our pharmacy team'; }
}
[hR, wR].forEach(r => r.addEventListener('input', bmi));
$$('[data-unit]').forEach(b => b.addEventListener('click', () => { unit = b.dataset.unit; $$('[data-unit]').forEach(x => x.classList.toggle('is-on', x === b)); bmi(); }));
bmi();

/* ---------- PRODUCTS ---------- */
const ART = {
  scale: `<svg viewBox="0 0 200 200"><defs><linearGradient id="a1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#DCE3E0"/></linearGradient></defs><ellipse cx="100" cy="166" rx="74" ry="9" fill="rgba(10,22,19,.13)"/><rect x="30" y="48" width="140" height="114" rx="30" fill="url(#a1)"/><rect x="30" y="48" width="140" height="114" rx="30" fill="none" stroke="rgba(10,22,19,.08)"/><rect x="72" y="66" width="56" height="24" rx="7" fill="#0A1613"/><text x="100" y="83" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="13" fill="#9FE0C8">68.4</text><circle cx="58" cy="140" r="7" fill="#C9D3CF"/><circle cx="142" cy="140" r="7" fill="#C9D3CF"/><path d="M40 60 Q60 52 90 52" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9" fill="none"/></svg>`,
  bpm: `<svg viewBox="0 0 200 200"><defs><linearGradient id="a2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#DDE3EA"/></linearGradient></defs><ellipse cx="100" cy="168" rx="70" ry="8" fill="rgba(10,22,19,.13)"/><path d="M118 120 C150 120 164 104 164 84 C164 64 150 56 136 56" fill="none" stroke="#7E8E9E" stroke-width="5" stroke-linecap="round"/><rect x="120" y="40" width="52" height="34" rx="12" fill="#2F4A63"/><rect x="38" y="70" width="96" height="94" rx="22" fill="url(#a2)" stroke="rgba(10,22,19,.08)"/><rect x="52" y="84" width="68" height="40" rx="8" fill="#0A1613"/><text x="86" y="102" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="12" fill="#9FE0C8">128</text><text x="86" y="117" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9" fill="#E8B65C">82 · 64</text><circle cx="86" cy="143" r="9" fill="#2F7D6B"/></svg>`,
  case: `<svg viewBox="0 0 200 200"><defs><linearGradient id="a3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B4D47"/><stop offset="1" stop-color="#16231F"/></linearGradient></defs><ellipse cx="100" cy="160" rx="78" ry="9" fill="rgba(10,22,19,.15)"/><rect x="22" y="74" width="156" height="80" rx="40" fill="url(#a3)"/><path d="M38 114 H162" stroke="#9FE0C8" stroke-width="2" stroke-dasharray="4 4"/><rect x="150" y="106" width="18" height="16" rx="4" fill="#E8B65C"/><path d="M60 82 Q100 70 140 82" stroke="rgba(255,255,255,.25)" stroke-width="4" fill="none" stroke-linecap="round"/><text x="100" y="140" text-anchor="middle" font-family="Fraunces,serif" font-style="italic" font-size="14" fill="#9FE0C8">cool·case</text></svg>`,
  tub: `<svg viewBox="0 0 200 200"><defs><linearGradient id="a4" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E9DCC6"/><stop offset=".5" stop-color="#FBF5EA"/><stop offset="1" stop-color="#D9C8AA"/></linearGradient></defs><ellipse cx="100" cy="170" rx="58" ry="8" fill="rgba(10,22,19,.13)"/><rect x="50" y="60" width="100" height="108" rx="14" fill="url(#a4)"/><rect x="44" y="42" width="112" height="26" rx="10" fill="#0A1613"/><rect x="50" y="88" width="100" height="52" fill="#2F7D6B"/><text x="100" y="112" text-anchor="middle" font-family="Fraunces,serif" font-size="17" fill="#fff">Protein</text><text x="100" y="130" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8" fill="#9FE0C8">VANILLA · 14 SERVINGS</text></svg>`,
  bottle: `<svg viewBox="0 0 200 200"><defs><linearGradient id="a5" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C77A3E"/><stop offset=".45" stop-color="#E8A86C"/><stop offset="1" stop-color="#A8602A"/></linearGradient></defs><ellipse cx="100" cy="170" rx="44" ry="7" fill="rgba(10,22,19,.13)"/><rect x="62" y="64" width="76" height="104" rx="18" fill="url(#a5)"/><rect x="72" y="40" width="56" height="28" rx="8" fill="#F4F0E8"/><rect x="62" y="96" width="76" height="46" fill="#F4F0E8"/><text x="100" y="118" text-anchor="middle" font-family="Fraunces,serif" font-size="14" fill="#0A1613">Daily</text><text x="100" y="132" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="7" fill="#2F7D6B">MULTIVITAMIN · 90</text></svg>`,
  sachet: `<svg viewBox="0 0 200 200"><ellipse cx="100" cy="170" rx="56" ry="8" fill="rgba(10,22,19,.13)"/><path d="M56 44 H144 L150 166 H50 Z" fill="#B9AEDB"/><path d="M56 44 H144 L146 64 H54 Z" fill="#8F82C0"/><text x="100" y="118" text-anchor="middle" font-family="Fraunces,serif" font-size="17" fill="#0A1613">Fibre</text><text x="100" y="134" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="7.5" fill="#0A1613">30 DAY · GENTLE</text></svg>`,
  tape: `<svg viewBox="0 0 200 200"><ellipse cx="100" cy="164" rx="66" ry="8" fill="rgba(10,22,19,.13)"/><circle cx="86" cy="104" r="50" fill="#E8B65C"/><circle cx="86" cy="104" r="20" fill="#F4F0E8"/><path d="M130 124 H178 V146 H124" fill="#FBF3E1" stroke="#D9C8AA"/><path d="M140 124v8M150 124v12M160 124v8M170 124v12" stroke="#0A1613" stroke-width="1.5"/></svg>`,
  sharps: `<svg viewBox="0 0 200 200"><ellipse cx="100" cy="170" rx="54" ry="8" fill="rgba(10,22,19,.13)"/><path d="M56 70 H144 L136 166 H64 Z" fill="#F4D84A"/><rect x="50" y="52" width="100" height="22" rx="6" fill="#E5484D"/><path d="M84 108 l16 -10 l16 10 v20 l-16 10 l-16 -10 z" fill="none" stroke="#0A1613" stroke-width="3"/></svg>`,
  kit: `<svg viewBox="0 0 300 220"><ellipse cx="150" cy="196" rx="120" ry="10" fill="rgba(0,0,0,.35)"/><g transform="translate(20 40) scale(.8)"><rect x="30" y="48" width="140" height="114" rx="30" fill="#F4F0E8"/><rect x="72" y="66" width="56" height="24" rx="7" fill="#0A1613"/><text x="100" y="83" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="13" fill="#9FE0C8">68.4</text></g><g transform="translate(140 40) scale(.75)"><rect x="38" y="70" width="96" height="94" rx="22" fill="#E6EBF0"/><rect x="52" y="84" width="68" height="40" rx="8" fill="#0A1613"/><text x="86" y="108" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="12" fill="#9FE0C8">128</text></g><g transform="translate(200 110) scale(.45)"><circle cx="86" cy="104" r="50" fill="#E8B65C"/><circle cx="86" cy="104" r="20" fill="#F4F0E8"/></g></svg>`,
};
const P = {
  scale: { n: 'Smart body-composition scale', d: 'Syncs to your dashboard', p: 39, bg: '#DCEDE6', art: 'scale', badge: 'Best seller' },
  bpm: { n: 'Blood pressure monitor', d: 'Validated upper-arm cuff', p: 32, bg: '#E3EAF3', art: 'bpm', badge: 'Clinician pick' },
  case: { n: 'Insulated pen travel case', d: 'Cool for up to 36 hours', p: 14, bg: '#E5E0D4', art: 'case' },
  protein: { n: 'High-protein shake', d: '14 servings · vanilla', p: 24, bg: '#F1E6D6', art: 'tub', badge: 'New' },
  multi: { n: 'Daily multivitamin', d: '90 tablets', p: 12, bg: '#F6E4D3', art: 'bottle' },
  fibre: { n: 'Gentle fibre supplement', d: '30-day supply', p: 11, bg: '#ECE8F6', art: 'sachet' },
  tape: { n: 'Body tape measure', d: 'Waist & hip tracking', p: 4, bg: '#FBF0D8', art: 'tape' },
  sharps: { n: 'Sharps bin · 1 litre', d: 'Safe needle disposal', p: 6, bg: '#FBEFC4', art: 'sharps' },
  kit: { n: 'Weight-loss starter kit', d: 'Scale + BP monitor + tape', p: 63.75, was: 75, bg: '#163A32', art: 'kit' },
};
const UP = { scale: ['tape', 'bpm'], bpm: ['scale', 'tape'], case: ['sharps', 'protein'], protein: ['multi', 'fibre'], multi: ['fibre', 'protein'], fibre: ['multi'], tape: ['scale'], sharps: ['case'], kit: ['protein', 'multi', 'case'] };
const card = id => { const p = P[id]; return `<article class="prod"><div class="prod__img" style="background:${p.bg}">${p.badge ? `<span class="prod__badge">${p.badge}</span>` : ''}${ART[p.art]}<div class="prod__quick"><button class="btn btn--ink btn--sm" data-add="${id}">Add to basket<span class="btn__arr">+</span></button></div></div><div class="prod__b"><div><b>${p.n}</b><small>${p.d}</small></div><span class="prod__p">${gbp(p.p).replace('.00', '')}</span></div></article>`; };
$('#prods').innerHTML = ['scale', 'bpm'].map(card).join('') +
  `<article class="prod prod--bundle"><div class="prod__img">${ART.kit}</div><div class="bnd"><small>Bundle · save 15%</small><h3>The starter kit</h3><p>Everything you need to track progress from day one: smart scale, BP monitor and tape measure.</p><div class="bnd__p"><b>£63.75</b><s>£75.00</s><em>Save £11.25</em></div><button class="btn btn--amber magnetic" data-add="kit">Add the kit<span class="btn__arr">→</span></button></div></article>` +
  ['case', 'protein', 'multi', 'fibre'].map(card).join('');

/* ---------- CART ---------- */
const FREE = 40, DEL = 3.95;
let cart = [];
const cnt = () => cart.reduce((a, c) => a + c.q, 0);
const cartEl = $('#cart'), scrim = $('#scrim');
function openCart() { renderCart(); scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add('is-on')); cartEl.classList.add('is-on'); cartEl.setAttribute('aria-hidden', 'false'); lockScroll(true); setTimeout(() => cartEl.querySelector('.x').focus(), 80); }
function closeCart() { if (!cartEl.classList.contains('is-on')) return; scrim.classList.remove('is-on'); cartEl.classList.remove('is-on'); cartEl.setAttribute('aria-hidden', 'true'); lockScroll(false); setTimeout(() => { scrim.hidden = true; }, 400); }
function add(id, open = true) {
  if (id === 'kit') cart = cart.filter(c => !['scale', 'bpm', 'tape'].includes(c.id));
  const l = cart.find(c => c.id === id); l ? l.q++ : cart.push({ id, q: 1 });
  const b = $('#bagCount'); b.textContent = cnt(); b.classList.add('pop'); setTimeout(() => b.classList.remove('pop'), 350);
  renderCart(); if (open) openCart(); else toast('Added to basket');
}
function renderCart() {
  const items = cart.map(c => ({ id: c.id, ...P[c.id], q: c.q }));
  const sub = items.reduce((a, i) => a + i.p * i.q, 0), n = cnt();
  $('#bagCount').textContent = n;
  $('#cartTitle').textContent = n ? `${n} item${n > 1 ? 's' : ''}` : 'Empty';
  const left = Math.max(0, FREE - sub), done = n && left === 0;
  $('#cartMeter').innerHTML = (n ? (done ? '🎉 You\'ve unlocked <b>free tracked delivery</b>' : `You're <b>${gbp(left)}</b> away from <b>free tracked delivery</b>`) : 'Free tracked delivery on orders over <b>£40</b>') + `<div class="meter ${done ? 'done' : ''}"><i style="width:${Math.min(100, sub / FREE * 100)}%"></i><em>${done ? '✓' : '🚚'}</em></div>`;
  $('#cartBody').innerHTML = items.length ? items.map(i => `<div class="ci"><div class="ci__img" style="background:${i.bg}">${ART[i.art]}</div><div><b>${i.n}</b><small>${i.d}</small><div><span class="qty"><button data-qty="${i.id}" data-d="-1" aria-label="Decrease">−</button><span>${i.q}</span><button data-qty="${i.id}" data-d="1" aria-label="Increase">+</button></span></div></div><div class="ci__r"><span class="ci__p">${gbp(i.p * i.q)}</span>${i.was ? `<s class="ci__rm" style="text-decoration:line-through">${gbp(i.was * i.q)}</s>` : `<button class="ci__rm" data-qty="${i.id}" data-d="-99">Remove</button>`}</div></div>`).join('')
    : `<div class="cart-empty"><p>Your basket is empty.</p><button class="btn btn--ink btn--sm" data-go="#shop">Browse the health shop</button></div>`;
  const ids = new Set(cart.map(c => c.id));
  const kitParts = ['scale', 'bpm', 'tape'].filter(x => ids.has(x));
  $('#cartBundle').innerHTML = !ids.has('kit') && kitParts.length ? `<div class="ci__img">${ART.kit}</div><div><b>Upgrade to the starter kit</b><small>Scale + BP monitor + tape · save 15%</small></div><button data-add-up="kit">Upgrade</button>` : '';
  let ups = [...new Set(cart.flatMap(c => UP[c.id] || []))].filter(id => !ids.has(id) && !(ids.has('kit') && ['scale', 'bpm', 'tape'].includes(id)));
  ['scale', 'protein', 'multi', 'case', 'bpm', 'fibre'].forEach(id => { if (ups.length < 4 && !ids.has(id) && !ups.includes(id) && !(ids.has('kit') && ['scale', 'bpm', 'tape'].includes(id))) ups.push(id); });
  $('#cartUps').innerHTML = `<h4><span>${items.length ? 'Complete your routine' : 'Patient favourites'}</span><span>${ups.length} picks</span></h4><div class="ups">${ups.map(id => { const p = P[id]; return `<div class="up"><div class="ci__img" style="background:${p.bg}">${ART[p.art]}</div><div><b>${p.n}</b><small>${gbp(p.p)}</small><button data-add-up="${id}">+ Add</button></div></div>`; }).join('')}</div>`;
  const del = !items.length || sub >= FREE ? 0 : DEL, save = items.reduce((a, i) => a + (i.was ? (i.was - i.p) * i.q : 0), 0);
  $('#cartFoot').innerHTML = items.length ? `<div class="row"><span>Subtotal</span><span>${gbp(sub)}</span></div>${save ? `<div class="row" style="color:var(--sage)"><span>Bundle savings</span><span>−${gbp(save)}</span></div>` : ''}<div class="row"><span>Tracked delivery</span><span>${del ? gbp(del) : 'Free'}</span></div><div class="row row--t"><span>Total</span><span>${gbp(sub + del)}</span></div>
    <button class="btn btn--ink" data-checkout>Secure checkout<span class="btn__arr">→</span></button><div class="xpay"><button data-checkout>Apple Pay</button><button data-checkout>G Pay</button></div><p class="secure"><span>🔒 SSL secure</span><span>Discreet packaging</span><span>30-day returns</span></p>` : '';
}
renderCart();

/* ---------- CRO notes ---------- */
const notesTg = $('#notesTg');
function setNotes(on) {
  notesTg.setAttribute('aria-pressed', on);
  $$('.note-pin').forEach(n => n.remove());
  if (on) $$('[data-note]').forEach((s, i) => { const d = document.createElement('div'); d.className = 'note-pin'; d.innerHTML = `<b>${i + 1}</b><strong>Why this works</strong>${s.dataset.note}`; s.appendChild(d); });
  try { const u = new URL(location); on ? u.searchParams.set('notes', '1') : u.searchParams.delete('notes'); history.replaceState(null, '', u); } catch (e) {}
}
notesTg.addEventListener('click', () => setNotes(notesTg.getAttribute('aria-pressed') !== 'true'));
if (new URLSearchParams(location.search).get('notes') === '1') setNotes(true);

/* ---------- delegated clicks ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-quiz],[data-add],[data-add-up],[data-qty],[data-action],[data-toast],[data-checkout],[data-go]');
  if (!t) return;
  if (t.hasAttribute('data-quiz')) {
    if (t.id === 'bmiCta' && !t.dataset.quiz) { toast('Opens secure chat with the pharmacy team (demo)'); return; }
    closeMenu(); openQuiz(t.dataset.quiz); return;
  }
  if (t.dataset.add) add(t.dataset.add);
  else if (t.dataset.addUp) add(t.dataset.addUp, false);
  else if (t.dataset.qty) { const l = cart.find(c => c.id === t.dataset.qty); if (l) { l.q += +t.dataset.d; if (l.q <= 0) cart = cart.filter(c => c !== l); } renderCart(); }
  else if (t.dataset.action === 'cart-open') openCart();
  else if (t.dataset.action === 'cart-close') closeCart();
  else if (t.dataset.action === 'quiz-close') closeQuiz();
  else if (t.hasAttribute('data-checkout')) toast('Demo checkout: secure payment page opens here');
  else if (t.dataset.go) { closeCart(); setTimeout(() => goTo(t.dataset.go), 300); }
  else if (t.dataset.toast) { e.preventDefault(); toast(t.dataset.toast); }
});
scrim.addEventListener('click', closeCart);
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); closeQuiz(); closeMenu(); } });
})();
