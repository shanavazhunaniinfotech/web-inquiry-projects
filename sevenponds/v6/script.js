/* =========================================================
   SevenPonds — Version 2 "Calm Cinematic"
   ========================================================= */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const G = window.gsap, ST = window.ScrollTrigger;
const isTouch = matchMedia('(hover:none),(pointer:coarse)').matches;
const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
const params = new URLSearchParams(location.search);
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
if (G && ST) G.registerPlugin(ST);
const anim = !!(G && ST && !reduced);

/* ---------------- Smooth scroll ---------------- */
let lenis = null;
if (window.Lenis && !reduced) {
  lenis = new Lenis({ lerp: 0.085 });
  if (G) { lenis.on('scroll', () => ST && ST.update()); G.ticker.add(t => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0); }
  else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
}
const scrollToEl = (el, off = -70) => { if (!el) return; lenis ? lenis.scrollTo(el, { offset: off, duration: 1.5 }) : el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); };
const lockScroll = on => { if (lenis) on ? lenis.stop() : lenis.start(); document.documentElement.style.overflow = on ? 'hidden' : ''; };

/* ---------------- Toast ---------------- */
const toastEl = $('.toast'); let toastT;
const toast = html => { toastEl.innerHTML = html; toastEl.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('is-on'), 3200); };

/* ---------------- Data ---------------- */
const PATHS = [
  { t: 'Someone has just died', s: 'The first hours and days', img: '../images/p-connect.jpg',
    steps: [['Get a legal pronouncement', 'A doctor or hospice nurse confirms the death.'], ['Tell close family', 'Ask one person to help share the news.'], ['Choose a funeral home', 'Compare options. You can take your time.']],
    cta: 'Open the 48-hour checklist', href: '#urgent', add: 'when-dies' },
  { t: 'I\'m planning a memorial', s: 'Funeral or celebration of life', img: '../images/p-gather.jpg',
    steps: [['Pick a date and place', 'Gardens, halls, beaches or home.'], ['Choose music and readings', 'Rituals that tell their story.'], ['Invite and share', 'Keepsakes and a memory table.']],
    cta: 'Get the free celebration ebook', href: '#ebook', add: 'celebration' },
  { t: 'I\'m grieving', s: 'Support for the weeks ahead', img: '../images/e-meadow.jpg',
    steps: [['Understand what you feel', 'Grief has no timeline and no right way.'], ['Join a support circle', 'Free groups, online and in person.'], ['Find words that help', 'Books, films, music and poetry.']],
    cta: 'Read the grief guide', href: '#guides', guide: 4, add: 'grief' },
  { t: 'I\'m planning ahead', s: 'For myself or a loved one', img: '../images/p-plan.jpg',
    steps: [['Write down your wishes', 'Burial, cremation, service and music.'], ['Talk with your family', 'A gentle guide to starting the talk.'], ['Compare options and costs', 'Know your choices and your rights.']],
    cta: 'Start planning ahead', href: '#guides', guide: 1, add: 'funeral' },
  { t: 'I\'m caring for someone', s: 'Serious illness and hospice', img: '../images/e-tree.jpg',
    steps: [['Learn about hospice care', 'What it is and when to ask for it.'], ['Set up advance directives', 'Make sure their wishes are known.'], ['Care for yourself too', 'Support for caregivers.']],
    cta: 'Explore end-of-life care', href: 'https://sevenponds.com/learn-about-end-of-life', add: 'contacts' }
];
const GUIDES = [
  { id: 'when-dies', t: 'What to Do When Someone Dies', img: '../images/lake.jpg', time: '8 min read', tag: 'Most read', d: 'A calm plan for the first hours, days and weeks after a loss.', steps: ['Pronouncement & first calls', 'Funeral home & paperwork', 'Banks, benefits & accounts'], href: 'https://sevenponds.com/planning-guides/when-someone-dies' },
  { id: 'funeral', t: 'Funeral Arrangements & Disposition', img: '../images/p-find.jpg', time: '10 min read', tag: 'Compare options', d: 'Burial, cremation, green burial and more, with honest guidance on costs.', steps: ['Burial or cremation?', 'Costs & your rights', 'Planning the service'], href: 'https://sevenponds.com/planning-guides/funeral-arrangements-disposition' },
  { id: 'estate', t: 'Settling an Estate', img: '../images/p-heal.jpg', time: '12 min read', tag: 'Checklist', d: 'Wills, probate, executors and accounts, in plain English.', steps: ['Find the will & executor', 'List assets & debts', 'Close accounts & distribute'], href: 'https://sevenponds.com/planning-guides/settling-an-estate' },
  { id: 'celebration', t: 'Celebration of Life & Remembrance', img: '../images/p-gather.jpg', time: '9 min read', tag: 'Free ebook', d: 'Create a gathering that truly reflects the person you love.', steps: ['Venue & theme', 'Music, readings & rituals', 'Keepsakes & memory tables'], href: 'https://sevenponds.com/planning-guides/celebration-of-life-remembrance-event' },
  { id: 'grief', t: 'The Grieving Process', img: '../images/e-meadow.jpg', time: '7 min read', tag: 'Gentle support', d: 'Understand grief, care for yourself and find support.', steps: ['What grief feels like', 'Caring for yourself', 'Finding support'], href: 'https://sevenponds.com/planning-guides/grieving-process' }
];
const CATALOG = {
  'when-dies': { t: 'First 48 hours checklist', s: 'Guide · printable', img: '../images/lake.jpg' },
  'funeral': { t: 'Funeral & disposition planner', s: 'Guide · compare options', img: '../images/p-find.jpg' },
  'estate': { t: 'Estate settlement checklist', s: 'Guide · step by step', img: '../images/p-heal.jpg' },
  'celebration': { t: 'Celebration of life planner', s: 'Guide · ideas & timeline', img: '../images/p-gather.jpg' },
  'grief': { t: 'Grief journal & guide', s: 'Guide · gentle prompts', img: '../images/e-meadow.jpg' },
  'ebook': { t: '7 Ways ebook (PDF)', s: 'Free ebook · 24 pages', img: '../images/flowers.jpg' },
  'obituary': { t: 'Obituary writing template', s: 'Template · fill-in', img: '../images/e-peony.jpg' },
  'contacts': { t: 'Who-to-notify contact sheet', s: 'Template · printable', img: '../images/p-connect.jpg' }
};
const PAIRS = { 'when-dies': ['contacts', 'funeral'], 'funeral': ['obituary', 'celebration'], 'estate': ['contacts', 'when-dies'], 'celebration': ['ebook', 'obituary'], 'grief': ['celebration', 'ebook'], 'ebook': ['celebration', 'obituary'], 'obituary': ['celebration', 'ebook'], 'contacts': ['estate', 'when-dies'] };

/* ---------------- Hero: WebGL water ripple ---------------- */
function heroWater() {
  const hero = $('.hero'), cv = $('.hero__gl'), img = $('.hero__img');
  if (reduced) return;
  const gl = cv.getContext('webgl', { alpha: false, antialias: false, premultipliedAlpha: false });
  if (!gl) return;
  const VS = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
  const FS = `precision mediump float;uniform sampler2D u_t;uniform vec2 u_res,u_img,u_m;uniform float u_time,u_mi;varying vec2 v;
void main(){float rs=u_res.x/u_res.y,ri=u_img.x/u_img.y;vec2 s=rs>ri?vec2(1.,ri/rs):vec2(rs/ri,1.);vec2 iuv=(v-.5)*s+.5;
float w=smoothstep(.5,.66,iuv.y);float t=u_time;
vec2 d=vec2(sin(iuv.y*120.-t*1.4)*.0016+sin(iuv.x*12.+t*.6)*.0012,sin(iuv.x*18.+t*.9)*.0018+sin(iuv.y*60.+t)*.0008)*w;
vec2 p=(v-u_m)*vec2(rs,1.);float r=length(p);d+=(p/(r+.0001))*sin(r*70.-t*5.)*exp(-r*6.)*.007*u_mi;
gl_FragColor=texture2D(u_t,clamp(iuv+d,.001,.999));}`;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; };
  const vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS); if (!vs || !fs) return;
  const pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(pr, n);
  const uRes = U('u_res'), uImg = U('u_img'), uT = U('u_time'), uM = U('u_m'), uMi = U('u_mi');
  const start = () => {
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img); } catch { return; }
    gl.uniform2f(uImg, img.naturalWidth, img.naturalHeight);
    const size = () => { const d = Math.min(devicePixelRatio || 1, 1.5); cv.width = hero.clientWidth * d; cv.height = hero.clientHeight * d; gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(uRes, cv.width, cv.height); };
    size(); addEventListener('resize', size);
    let m = [.5, .7], mt = [.5, .7], mi = 0, mit = 0, vis = true, raf = 0; const t0 = performance.now();
    if (!isTouch) hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); mt = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; mit = 1; });
    hero.addEventListener('pointerleave', () => { mit = 0; });
    const frame = now => {
      m[0] += (mt[0] - m[0]) * .08; m[1] += (mt[1] - m[1]) * .08; mi += (mit - mi) * .04;
      gl.uniform1f(uT, (now - t0) / 1000); gl.uniform2f(uM, m[0], m[1]); gl.uniform1f(uMi, mi);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = vis ? requestAnimationFrame(frame) : 0;
    };
    new IntersectionObserver(([en]) => { vis = en.isIntersecting; if (vis && !raf) raf = requestAnimationFrame(frame); }).observe(hero);
    raf = requestAnimationFrame(frame);
    hero.classList.add('gl-on');
  };
  img.complete && img.naturalWidth ? start() : img.addEventListener('load', start, { once: true });
}
heroWater();

/* ---------------- Intro: words light up, counters ---------------- */
const introT = $('[data-words]');
(function splitWords(el) {
  const walk = n => [...n.childNodes].forEach(c => {
    if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) f.append(w); else { const s = document.createElement('span'); s.className = 'w'; s.textContent = w; f.append(s); } }); c.replaceWith(f); }
    else walk(c);
  });
  walk(el);
})(introT);
const words = $$('.w', introT);
if (!anim) words.forEach(w => w.classList.add('is-on'));
const countUp = el => {
  const end = +el.dataset.count, t0 = performance.now(), dur = 1600;
  const step = now => { const p = Math.min(1, (now - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - p, 3))); el.textContent = v.toLocaleString('en-US'); if (p < 1) requestAnimationFrame(step); };
  reduced ? (el.textContent = end.toLocaleString('en-US')) : requestAnimationFrame(step);
};
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { countUp(e.target); io.unobserve(e.target); } }), { threshold: .6 });
  $$('[data-count]').forEach(el => io.observe(el));
} else $$('[data-count]').forEach(countUp);

/* ---------------- Router ---------------- */
const rlist = $('[data-rlist]'), rbg = $('[data-rbg]'), rcard = $('[data-rcard]');
rlist.innerHTML = PATHS.map((p, i) => `<li><button role="tab" aria-selected="false" data-i="${i}"><span class="mono">0${i + 1}</span><b>${p.t}</b><i>→</i></button></li>`).join('');
rbg.innerHTML = PATHS.map(p => `<img src="${p.img}" alt="" loading="lazy">`).join('');
const rBtns = $$('button', rlist), rImgs = $$('img', rbg);
let rI = -1;
function setPath(i) {
  if (i === rI) return; rI = i;
  const p = PATHS[i];
  rBtns.forEach((b, k) => b.setAttribute('aria-selected', k === i));
  rImgs.forEach((im, k) => { if (k === i) im.loading = 'eager'; im.classList.toggle('is-on', k === i); });
  rcard.innerHTML = `
    <p class="mono">0${i + 1} / 05 · ${p.s}</p>
    <h3>${p.t}</h3><p>Three gentle next steps, in order. Take them one at a time.</p>
    <ol class="rsteps">${p.steps.map((s, k) => `<li><span>0${k + 1}</span><div><b>${s[0]}</b><p>${s[1]}</p></div></li>`).join('')}</ol>
    <div class="rgo"><a class="btn btn--w" href="${p.href}" data-guide="${p.guide ?? ''}">${p.cta} <span class="arr">→</span></a><button class="btn btn--glass" data-add="${p.add}">+ Save to my kit</button></div>`;
  renderKitButtons();
  if (anim) G.from([...rcard.children, ...$$('.rsteps li', rcard)], { y: 16, opacity: 0, duration: .8, stagger: .04, ease: 'expo.out', clearProps: 'transform,opacity' });
}
rBtns.forEach((b, i) => {
  b.addEventListener('click', () => setPath(i));
  if (!isTouch) b.addEventListener('mouseenter', () => setPath(i));
  b.addEventListener('keydown', e => { const k = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!k) return; e.preventDefault(); const n = (rI + k + 5) % 5; setPath(n); rBtns[n].focus(); });
});
document.addEventListener('click', e => {
  const g = e.target.closest('[data-guide]');
  if (g && g.dataset.guide !== '') setTimeout(() => focusGuide(+g.dataset.guide), 50);
});

/* ---------------- Seven ponds panels ---------------- */
const pp = $$('.pp__i');
const setPond = el => pp.forEach(x => x.classList.toggle('is-on', x === el));
pp.forEach(el => {
  if (!isTouch) el.addEventListener('mouseenter', () => setPond(el));
  el.addEventListener('focus', () => setPond(el));
  el.addEventListener('click', e => { if (!el.classList.contains('is-on')) { e.preventDefault(); e.stopPropagation(); setPond(el); } }, true);
});

/* ---------------- Urgent checklist ---------------- */
const checks = $$('.check input');
const us = store.get('sp_urgent', []);
const C_SM = 2 * Math.PI * 18, hRing = $('[data-hero-ring]');
hRing.style.strokeDasharray = C_SM;
const MSGS = ['Start with step one. That\'s enough for now.', 'Good. One step at a time.', 'You\'re doing well.', 'Halfway there. Rest when you need to.', 'Nearly there.', 'Just one more.', 'All done. Be gentle with yourself.'];
checks.forEach((c, i) => { c.checked = !!us[i]; c.addEventListener('change', updU); });
function updU(e) {
  const st = checks.map(c => c.checked); store.set('sp_urgent', st);
  const n = st.filter(Boolean).length, f = n / checks.length;
  $('[data-urgent-count]').textContent = n;
  $('[data-hero-n]').textContent = `${n}/6`;
  $('[data-urgent-msg]').textContent = MSGS[n];
  $('[data-urgent-bar]').style.width = f * 100 + '%';
  hRing.style.strokeDashoffset = C_SM * (1 - f);
  if (e && n === checks.length) toast('<b>✦</b> You did it. One step at a time is enough.');
}
updU();
const bw = $('[data-breath]'); let inh = true;
setInterval(() => { inh = !inh; bw.textContent = inh ? 'Breathe in' : 'Breathe out'; }, 4000);

/* ---------------- Guides film strip ---------------- */
const strip = $('[data-strip]');
strip.innerHTML = GUIDES.map((g, i) => `
  <article class="gcard${i === 0 ? ' is-on' : ''}">
    <a class="gcard__img" href="${g.href}" draggable="false"><img src="${g.img}" alt="" loading="lazy" draggable="false"><span class="gcard__tag">${g.tag}</span><span class="gcard__n">0${i + 1}</span></a>
    <div class="gcard__c">
      <p class="mono">Guide ${i + 1} of 5 · ${g.time}</p>
      <h3>${g.t}</h3>
      <p>${g.d}</p>
      <ol>${g.steps.map((s, k) => `<li><span>0${k + 1}</span>${s}</li>`).join('')}</ol>
      <div class="gcard__ctas"><a class="btn btn--ink" href="${g.href}">Read the guide <span class="arr">→</span></a><button class="btn btn--line" data-add="${g.id}">+ Save checklist</button></div>
    </div>
  </article>`).join('');
const gcards = $$('.gcard', strip), gnow = $('[data-gnow]'), gbar = $('[data-gbar]');
let gI = 0;
const padL = () => parseFloat(getComputedStyle(strip).paddingLeft) || 0;
function updStrip() {
  const x = strip.scrollLeft; let best = 0, bd = Infinity;
  gcards.forEach((c, i) => { const d = Math.abs(c.offsetLeft - padL() - x); if (d < bd) { bd = d; best = i; } });
  const max = strip.scrollWidth - strip.clientWidth;
  if (max > 0 && x >= max - 4) best = gcards.length - 1;
  gI = best;
  gcards.forEach((c, i) => c.classList.toggle('is-on', i === best));
  gnow.textContent = '0' + (best + 1);
  gbar.style.width = ((best + 1) / gcards.length * 100) + '%';
}
strip.addEventListener('scroll', updStrip, { passive: true });
const goGuide = (i, smooth = true) => { i = Math.max(0, Math.min(gcards.length - 1, i)); strip.scrollTo({ left: gcards[i].offsetLeft - padL(), behavior: smooth && !reduced ? 'smooth' : 'auto' }); };
$$('[data-gstep]').forEach(b => b.addEventListener('click', () => goGuide(gI + +b.dataset.gstep)));
if (!isTouch) {
  let down = false, sx = 0, sl = 0, moved = false;
  strip.addEventListener('pointerdown', e => { if (e.button !== 0 || e.target.closest('button')) return; down = true; moved = false; sx = e.clientX; sl = strip.scrollLeft; });
  addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 5) { moved = true; strip.classList.add('is-drag'); } if (moved) strip.scrollLeft = sl - dx; });
  addEventListener('pointerup', () => { if (!down) return; down = false; if (moved) { strip.classList.remove('is-drag'); goGuide(gI); } });
  strip.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
}
function focusGuide(i) { scrollToEl($('#guides')); setTimeout(() => goGuide(i), reduced ? 0 : 700); }
$('[data-addall]').addEventListener('click', () => { const add = GUIDES.filter(g => !kit.includes(g.id)); add.forEach(g => kit.push(g.id)); renderKit(); if (add.length) toast(`<b>✦</b> Saved ${add.length} guide checklist${add.length > 1 ? 's' : ''}`); openDrawer(); });

/* ---------------- Ebook tilt ---------------- */
const book = $('[data-tilt]');
if (book && !isTouch) {
  const art = book.parentElement;
  art.addEventListener('mousemove', e => { const r = art.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; book.style.transform = `rotateY(${-16 + x * 26}deg) rotateX(${4 - y * 14}deg)`; });
  art.addEventListener('mouseleave', () => book.style.transform = '');
}

/* ---------------- Services ---------------- */
$('.finder').addEventListener('submit', () => { const w = $('#f-what').value, where = $('#f-where').value.trim().replace(/[<>]/g, ''); toast(`Searching <b>${w}</b>${where ? ' near ' + where : ''}…`); });
$$('.pop button').forEach(b => b.addEventListener('click', () => { $('#f-where').value = b.dataset.city; $('.finder').requestSubmit(); }));
$$('.srow').forEach(a => a.addEventListener('click', e => { e.preventDefault(); toast(`Showing <b>${$('b', a).textContent}</b> near you`); }));
const hov = $('.hover-img'), hovImg = $('img', hov);
if (!isTouch && innerWidth > 720) {
  let hx = 0, hy = 0, tx = 0, ty = 0, on = false;
  const loop = () => { hx += (tx - hx) * .16; hy += (ty - hy) * .16; hov.style.left = hx + 'px'; hov.style.top = hy + 'px'; if (on || Math.abs(tx - hx) > .5) requestAnimationFrame(loop); };
  $$('.srow').forEach(a => {
    a.addEventListener('mouseenter', e => { hovImg.src = a.dataset.img; if (!on) { hx = tx = e.clientX; hy = ty = e.clientY; } on = true; hov.classList.add('is-on'); requestAnimationFrame(loop); });
    a.addEventListener('mousemove', e => { tx = e.clientX + 170; ty = e.clientY; });
    a.addEventListener('mouseleave', () => { on = false; hov.classList.remove('is-on'); });
  });
  addEventListener('scroll', () => { if (on) { on = false; hov.classList.remove('is-on'); } }, { passive: true });
}

/* ---------------- Events agenda ---------------- */
const aItems = $$('.alist li[data-type]');
const feat = { img: $('[data-feat-img]'), meta: $('[data-feat-meta]'), t: $('[data-feat-t]'), d: $('[data-feat-d]'), p: $('[data-feat-p]'), left: $('[data-feat-left]'), cd: $('[data-cd]'), k: $('.feat__k') };
let featEl = null;
function setFeat(li, animate) {
  featEl = li;
  aItems.forEach(x => x.classList.toggle('is-feat', x === li));
  const vis = aItems.filter(x => !x.classList.contains('is-out'));
  feat.k.textContent = li === vis[0] ? 'Next up' : li.dataset.type === 'online' ? 'Online' : 'In person';
  feat.img.src = li.dataset.img; feat.meta.textContent = li.dataset.meta; feat.t.textContent = $('.arow__t b', li).textContent;
  feat.d.textContent = li.dataset.d; feat.p.textContent = li.dataset.p; feat.left.textContent = li.dataset.left;
  tickCd();
  if (animate && anim) G.from(['.feat__img img', '.feat__b > *'], { opacity: 0, y: 14, duration: .7, stagger: .04, ease: 'expo.out', clearProps: 'transform,opacity' });
}
function tickCd() {
  if (!featEl) return;
  const ms = Math.max(0, new Date(featEl.dataset.date) - Date.now());
  feat.cd.classList.toggle('is-past', ms === 0);
  const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
  feat.cd.innerHTML = [['days', d], ['hrs', h], ['min', m], ['sec', s]].map(([k, v]) => `<span><b>${String(v).padStart(2, '0')}</b>${k}</span>`).join('');
}
setInterval(tickCd, 1000);
aItems.forEach(li => $('.arow', li).addEventListener('click', () => { if (li !== featEl) setFeat(li, true); if (innerWidth <= 1100) scrollToEl($('.feat'), -90); }));
$$('.pills button').forEach(b => b.addEventListener('click', () => {
  $$('.pills button').forEach(x => x.classList.toggle('is-on', x === b));
  aItems.forEach(li => li.classList.toggle('is-out', b.dataset.ev !== 'all' && li.dataset.type !== b.dataset.ev));
  const first = aItems.find(li => !li.classList.contains('is-out')); if (first) setFeat(first, true);
}));
$('[data-feat-btn]').addEventListener('click', () => toast(`Reserved a spot: <b>${feat.t.textContent}</b>`));
setFeat(aItems[0]);

/* ---------------- Stories ---------------- */
const tqs = $$('.tq'), tdots = $$('.tdots button'); let tI = 0, tT;
const setT = i => { tI = i; tqs.forEach((q, k) => q.classList.toggle('is-on', k === i)); tdots.forEach((d, k) => { d.classList.toggle('is-on', k === i); d.setAttribute('aria-selected', k === i); }); clearTimeout(tT); if (!reduced) tT = setTimeout(() => setT((tI + 1) % tqs.length), 6000); };
tdots.forEach((d, i) => d.addEventListener('click', () => setT(i)));
setT(0);

/* ---------------- Planning Kit (side cart) ---------------- */
let kit = store.get('sp_kit', []).filter(id => CATALOG[id]);
const drawer = $('.drawer'), scrim = $('.scrim');
function renderKitButtons() {
  $$('button[data-add]:not([data-inkit])').forEach(b => {
    const on = kit.includes(b.dataset.add);
    if (!b.dataset.label) b.dataset.label = b.textContent;
    b.textContent = on ? '✓ Saved to kit' : b.dataset.label;
    b.classList.toggle('is-saved', on);
  });
  const all = $('[data-addall]'); if (all) { const done = GUIDES.every(g => kit.includes(g.id)); all.textContent = done ? '✓ All 5 saved' : 'Save all 5 guides'; all.classList.toggle('is-saved', done); }
}
function renderKit() {
  const n = kit.length;
  $$('[data-kit-count]').forEach(c => c.textContent = n);
  $('[data-kit-n]').textContent = Math.min(n, 5);
  $('[data-kit-bar]').style.width = Math.min(100, n / 5 * 100) + '%';
  $('[data-kit-gift]').classList.toggle('is-on', n >= 3);
  $('[data-kit-msg]').textContent = n >= 5 ? 'Complete! Your family share link is unlocked.' : n >= 3 ? `Binder cover unlocked ✦ Save ${5 - n} more for a family share link.` : `Save ${3 - n} more to unlock the printable binder cover.`;
  $('[data-kit-empty]').hidden = n > 0;
  $('[data-kit-list]').innerHTML = kit.map(id => { const c = CATALOG[id]; return `<li><img src="${c.img}" alt=""><div><b>${c.t}</b><small>${c.s}</small></div><button data-remove="${id}" aria-label="Remove ${c.t}">×</button></li>`; }).join('');
  let ups = [];
  if (!n) ups = ['when-dies', 'ebook'];
  else kit.slice().reverse().forEach(id => (PAIRS[id] || []).forEach(p => { if (!kit.includes(p) && !ups.includes(p)) ups.push(p); }));
  Object.keys(CATALOG).forEach(id => { if (ups.length < 2 && !kit.includes(id) && !ups.includes(id)) ups.push(id); });
  $('[data-upsell]').innerHTML = ups.slice(0, 2).map(id => { const c = CATALOG[id]; return `<div class="up"><img src="${c.img}" alt=""><div><b>${c.t}</b><small>${c.s}</small><button data-add="${id}" data-inkit>+ Add free</button></div></div>`; }).join('');
  $('.ups').hidden = ups.length === 0;
  renderKitButtons();
  store.set('sp_kit', kit);
}
function addKit(id, inDrawer) {
  if (!CATALOG[id]) return;
  if (kit.includes(id)) { if (!inDrawer) openDrawer(); return; }
  kit.push(id); renderKit();
  $$('[data-kit-count]').forEach(c => { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); });
  toast(`<b>✦</b> Saved: ${CATALOG[id].t}`);
  if (!inDrawer) openDrawer();
}
document.addEventListener('click', e => {
  const a = e.target.closest('[data-add]'); if (a) { e.preventDefault(); addKit(a.dataset.add, a.hasAttribute('data-inkit')); }
  const r = e.target.closest('[data-remove]'); if (r) { kit = kit.filter(k => k !== r.dataset.remove); renderKit(); }
});
function openDrawer() { closeAll(true); drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false'); scrim.classList.add('is-on'); lockScroll(true); setTimeout(() => $('.x', drawer).focus({ preventScroll: true }), 300); }

/* ---------------- Modal / search / menu ---------------- */
const modal = $('.modal'), search = $('.search'), mnav = $('.mnav'), burger = $('.burger'), header = $('.header');
function openModal(k) { closeAll(true); $('[data-modal-k]').textContent = k || 'Before you go'; modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false'); lockScroll(true); setTimeout(() => $('#md-email').focus({ preventScroll: true }), 400); }
function closeAll(keep) {
  [drawer, modal, search, mnav].forEach(el => { el.classList.remove('is-open'); el.setAttribute('aria-hidden', 'true'); });
  burger.setAttribute('aria-expanded', 'false'); header.classList.remove('is-menu'); $('.notes').classList.remove('is-open');
  if (!keep) scrim.classList.remove('is-on');
  lockScroll(false);
}
document.addEventListener('click', e => {
  const o = e.target.closest('[data-open]');
  if (o) {
    e.preventDefault(); const k = o.dataset.open;
    if (k === 'kit') openDrawer();
    if (k === 'ebook') openModal('Free ebook');
    if (k === 'search') { closeAll(true); search.classList.add('is-open'); search.setAttribute('aria-hidden', 'false'); scrim.classList.add('is-on'); setTimeout(() => $('#s-in').focus({ preventScroll: true }), 400); }
  }
  if (e.target.closest('[data-close]') || e.target === modal) closeAll();
  const a = e.target.closest('a[href^="#"]');
  if (a && !e.defaultPrevented && a.getAttribute('href').length > 1) {
    const t = $(a.getAttribute('href'));
    if (t) { e.preventDefault(); closeAll(); if (!a.dataset.guide) scrollToEl(t); }
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
$('#s-in').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.value.trim()) location.href = 'https://sevenponds.com/?s=' + encodeURIComponent(e.target.value.trim()); });
burger.addEventListener('click', () => { const open = !mnav.classList.contains('is-open'); closeAll(); if (open) { mnav.classList.add('is-open'); mnav.setAttribute('aria-hidden', 'false'); burger.setAttribute('aria-expanded', 'true'); header.classList.add('is-menu'); lockScroll(true); } });

const canExit = () => !store.get('sp_sub', false) && !sessionStorage.getItem('sp6_exit') && !$('.drawer.is-open,.modal.is-open');
const born = Date.now();
document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY <= 0 && Date.now() - born > 10000 && canExit()) { sessionStorage.setItem('sp6_exit', '1'); openModal('Before you go'); } });
if (isTouch) setTimeout(() => { if (canExit() && scrollY > innerHeight * 2) { sessionStorage.setItem('sp6_exit', '1'); openModal('A gift for you'); } }, 50000);
if (params.get('popup') === '1') setTimeout(() => openModal('Before you go'), 1800);

/* ---------------- Forms ---------------- */
const okEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
$$('form[data-form]').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  const inp = $('input[type=email]', f);
  if (!okEmail(inp.value.trim())) { inp.classList.remove('is-err'); void inp.offsetWidth; inp.classList.add('is-err'); inp.focus(); toast('Please enter a valid email address'); return; }
  inp.classList.remove('is-err'); store.set('sp_sub', true);
  const ok = $('.capture__ok', f); if (ok) ok.hidden = false; inp.value = '';
  const k = f.dataset.form;
  if ((k === 'ebook' || k === 'modal') && !kit.includes('ebook')) { kit.push('ebook'); renderKit(); }
  toast(k === 'kit' ? `<b>✦</b> Your kit is on its way (${kit.length} items)` : '<b>✦</b> Thank you. Check your inbox.');
  if (k === 'modal') setTimeout(closeAll, 1800);
}));

/* ---------------- Header + mobile bar ---------------- */
const mbar = $('.mbar'), heroEl = $('.hero'); let lastY = scrollY;
const onScroll = () => {
  const y = scrollY;
  header.classList.toggle('is-solid', y > heroEl.offsetHeight - 90);
  if (y > innerHeight && y > lastY + 4 && !mnav.classList.contains('is-open')) header.classList.add('is-hidden');
  else if (y < lastY - 4 || y < innerHeight) header.classList.remove('is-hidden');
  lastY = y;
  mbar.classList.toggle('is-on', y > innerHeight * .8 && y + innerHeight < document.documentElement.scrollHeight - innerHeight * .8);
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* ---------------- Motion ---------------- */
function setupMotion() {
  if (!anim) return;
  const mm = G.matchMedia();
  // Hero intro
  const tl = G.timeline({ defaults: { ease: 'expo.out' }, delay: .1 });
  tl.from('.hero__media', { scale: 1.12, duration: 2.6, ease: 'power3.out' }, 0)
    .from('.hero__k', { y: 16, opacity: 0, duration: 1 }, .3)
    .from('.hero__t .ln>span', { yPercent: 110, duration: 1.5, stagger: .12 }, .35)
    .from('.hero__lede, .hero__ctas', { y: 20, opacity: 0, duration: 1.2, stagger: .08 }, .8)
    .from('.hero__card, .hero__trust, .hero__scroll', { y: 16, opacity: 0, duration: 1.2, stagger: .08 }, 1);
  // Hero drifts back and fades as you scroll away
  G.to('.hero__in', { yPercent: -18, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  G.to('.hero__media', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  // Intro words light up with scroll
  ST.create({ trigger: introT, start: 'top 82%', end: 'bottom 45%', scrub: true, onUpdate: s => { const n = Math.round(s.progress * words.length); words.forEach((w, i) => w.classList.toggle('is-on', i < n)); } });
  // Reveals
  $$('.h2, .final__t, .quote blockquote').forEach(el => G.from(el, { y: 44, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
  const rise = '.kick, .head .lede, .guides__r, .stats li, .rlist li, .rcard, .pp__i, .ucard, .breath, .help, .gcard, .gall, .ebook__c, .finder, .pop, .srow, .join, .pills, .feat, .alist li, .jlead, .jcard, .jsub, .lib, .quote cite, .tstage, .tdots, .p3 li, .faq__list details, .contact, .final__l, .capture--glass, .footer__g > div';
  $$(rise).forEach(el => {
    if (el.closest('.hero') || el.closest('.drawer') || el.closest('.modal') || el.closest('.notes')) return;
    G.from(el, { y: 36, opacity: 0, duration: 1.2, ease: 'expo.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: el, start: 'top 92%' } });
  });
  // Framed sections open up from an inset frame
  $$('.router__frame, .ebook__frame, .final__frame').forEach(f => G.fromTo(f, { clipPath: 'inset(6% 5% 6% 5% round 48px)' }, { clipPath: 'inset(0% 0% 0% 0% round 36px)', ease: 'none', scrollTrigger: { trigger: f, start: 'top 95%', end: 'top 35%', scrub: true } }));
  // Parallax
  $$('[data-speed]').forEach(img => G.fromTo(img, { yPercent: -(+img.dataset.speed * 40) }, { yPercent: +img.dataset.speed * 40, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
  G.from('.book', { y: 80, rotateY: -50, opacity: 0, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: '.ebook__frame', start: 'top 70%' } });
  mm.add('(min-width:1101px)', () => {
    // Seven ponds panels fan out on entry
    G.from('.pp__i', { flexGrow: 1, duration: 1.6, ease: 'expo.out', stagger: .05, scrollTrigger: { trigger: '.pp', start: 'top 80%' }, clearProps: 'flexGrow' });
  });
}

/* ---------------- Design notes (?notes=1) ---------------- */
const NOTES = [
  ['Header + announcement', 'A clear header that sits over the hero photo, then turns solid white once you scroll. The free ebook sits in a slim bar on top, and "Someone just died?" is always one tap away.', 'Fast paths for people in crisis; first email capture.'],
  ['Hero', 'A full-screen photo of a still lake with a gentle, live water ripple (it follows the mouse on desktop). Their brand line "The end of life can be beautiful." is set very large, with two clear buttons, three trust points and a glass card that shows the 48-hour checklist progress.', 'A calm, cinematic first impression that sets the mood and builds trust in seconds.'],
  ['Intro statement', 'One sentence about what SevenPonds does. The words light up as you scroll, then three simple numbers count up.', 'Explains the site in five seconds and adds quiet proof.'],
  ['Where are you today?', 'A full-width scene: five situations as a big list on the left, a glass card with three next steps on the right, and the background photo changes to match each choice.', 'Every visitor finds their own path in one tap; feels personal, not like a menu.'],
  ['Seven ponds', 'The seven parts of the site as tall photo panels. Hover or tap one and it opens wide to show the text and a button.', 'Shows how much the site offers without a wall of text.'],
  ['First 48 hours', 'A calm mist-coloured section with a slow breathing circle, a real phone number and a checklist with a progress bar that remembers your ticks.', 'Trust and return visits; the first "Save to kit" moment.'],
  ['Planning guides', 'A film strip of five large guide cards you can swipe, drag or move with the arrows, with a counter and progress line. "Save all 5 guides" sits right under it.', 'Main engagement point; feeds the kit, which feeds email sign-ups.'],
  ['Free ebook', 'A full-width floral photo with a 3D book you can tilt and a frosted glass card holding the form.', 'Highest-converting form on the page, given a premium stage.'],
  ['Venues & services', 'A large search bar with popular cities, then the six categories as clean rows. On desktop a photo follows your mouse over each row.', 'Drives directory traffic, which is listing revenue.'],
  ['Events', 'An agenda layout: one big featured event with a live countdown, and the other events listed as date rows. Click a row to feature it. Filters for online and in person.', 'Urgency gets more sign-ups; the host row brings in new event partners.'],
  ['The Journal', 'One wide cover story with a dark panel, then two stories and a subscribe card in a row.', 'Second email capture; keeps SEO visitors reading.'],
  ['Healing Library quote', 'A full-width dawn photo with one large quote and the six library categories as glass buttons.', 'Emotional pause before the final asks.'],
  ['Reader stories', 'One large quote at a time that changes every few seconds, with small progress bars.', 'Social proof that is easy to read, just before the business asks.'],
  ['Partner Network', 'A dark panel with a photo on the left, three simple steps and one clear button.', 'B2B sign-ups without distracting families earlier on.'],
  ['FAQ', 'A clean accordion next to a "Talk to our team" card with call and contact buttons.', 'Removes doubts right before the last form.'],
  ['Final sign-up', 'A full-width sunrise with their line "We care. And we know you do too." and a glass email field.', 'Memorable, warm ending with a final sign-up.']
];
const EXTRA = [
  ['Planning Kit side drawer', 'Works like a premium shopping cart for free resources: a photo header, a progress bar with rewards at 3 and 5 items, "Families often add these too" suggestions, and one email field to send everything.'],
  ['Mobile', 'Big, thumb-friendly buttons, a sticky bar with the two key actions, and the kit drawer opens as a bottom sheet.']
];
if (params.get('notes') === '1') {
  const btn = $('.notes-btn'), panel = $('.notes'), list = $('.notes__l');
  btn.hidden = false;
  list.innerHTML = NOTES.map((n, i) => `<li data-go="${i + 1}"><b><i>${i + 1}</i>${n[0]}</b>${n[1]}<em>Goal: ${n[2]}</em></li>`).join('') + EXTRA.map(n => `<li><b><i>+</i>${n[0]}</b>${n[1]}</li>`).join('');
  $$('[data-note]').forEach(s => { const p = document.createElement('span'); p.className = 'pin'; p.textContent = s.dataset.note; if (getComputedStyle(s).position === 'static') s.style.position = 'relative'; s.appendChild(p); });
  btn.addEventListener('click', () => { panel.classList.toggle('is-open'); panel.setAttribute('aria-hidden', !panel.classList.contains('is-open')); });
  $('[data-notes-close]').addEventListener('click', () => panel.classList.remove('is-open'));
  list.addEventListener('click', e => { const li = e.target.closest('[data-go]'); if (!li) return; if (innerWidth < 900) panel.classList.remove('is-open'); scrollToEl($(`[data-note="${li.dataset.go}"]`)); });
}

/* ---------------- Init ---------------- */
setPath(0);
renderKit();
setupMotion();
addEventListener('load', () => { ST && ST.refresh(); updStrip(); });
if (document.fonts) document.fonts.ready.then(() => ST && ST.refresh());
})();
