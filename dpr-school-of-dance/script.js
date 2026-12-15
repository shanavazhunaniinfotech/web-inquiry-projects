/* DPR School of Dance — Concept V1 "Opening Night" */
(() => {
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const money = n => '$' + n.toFixed(n % 1 ? 2 : 0);
const desktop = () => matchMedia('(min-width: 821px)').matches;
const hasGsap = typeof gsap !== 'undefined';
if (hasGsap && typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);

/* ---------- data ---------- */
const PRODUCTS = [
  { id: 'leo', name: 'DPR Leotard', price: 35, img: 'assets/11fffb.webp', badge: 'Best seller' },
  { id: 'tee', name: 'DPR Gold Tee', price: 35, img: 'assets/86757f.webp', badge: 'New' },
  { id: 'hood', name: 'DPR Hoodie', price: 70, img: 'assets/c20d8c.webp', badge: 'New' },
  { id: 'junior', name: 'Preschool + Junior Uniform', price: 65, img: 'assets/d0182e.webp' },
  { id: 'shorts', name: 'DPR Dance Shorts', price: 28, img: 'assets/aeb3f6.webp' },
  { id: 'legg', name: 'DPR Leggings', price: 45, img: 'assets/1efeb7.webp' },
  { id: 'track', name: 'DPR Trackies', price: 55, img: 'assets/72309.webp' },
  { id: 'wwb', name: 'Winter Warmer Bundle ×3', price: 160, img: 'assets/b_6ed285.webp', badge: 'Bundle' },
  { id: 'gwb', name: 'Gold DPR Winter Bundle', price: 120, img: 'assets/b_119d9b.webp', badge: 'Bundle' },
  { id: 'owb', name: 'OG White Winter Bundle', price: 110, img: 'assets/b_04d031.webp', badge: 'Bundle' }
];
const SHOP_SHOW = ['leo', 'tee', 'hood', 'junior', 'wwb'];
const TT = [
  ['Mon','9:30am','Early Years Dance','18mths–3yrs','ey','Orchard Rd',30],
  ['Mon','10:15am','Kindy Jazz & Ballet','3–5yrs','ey','Orchard Rd',45],
  ['Mon','4:00pm','Junior Jazz & Tap','5–7yrs','sa','Mernda',45],
  ['Mon','4:45pm','Acrobatics','5–10yrs','sa','Mernda',60],
  ['Mon','5:45pm','Hip Hop','11–14yrs','tn','Mernda',60],
  ['Tue','4:00pm','Ballet & Contemporary','5–10yrs','sa','Painted Hills',60],
  ['Tue','5:00pm','Musical Theatre Juniors','5–10yrs','sa','Painted Hills',60],
  ['Tue','6:00pm','Teens Jazz','11–18yrs','tn','Painted Hills',60],
  ['Tue','7:00pm','Teens Contemporary','11–18yrs','tn','Painted Hills',60],
  ['Wed','9:30am','Early Years Dance','18mths–3yrs','ey','Orchard Rd',30],
  ['Wed','4:00pm','Teens Acrobatics','11–18yrs','tn','Mernda',60],
  ['Wed','5:00pm','Hip Hop','5–10yrs','sa','Mernda',45],
  ['Wed','6:00pm','Extensions Performance Team','By invitation','tn','Mernda',90],
  ['Thu','4:00pm','Tap','5–10yrs','sa','Painted Hills',30],
  ['Thu','4:30pm','Jazz','8–10yrs','sa','Painted Hills',45],
  ['Thu','5:30pm','Stage Masters Theatre Co.','8–18yrs','tn','Painted Hills',90],
  ['Thu','7:00pm','Senior & Advanced','14yrs+ · invitation','tn','Painted Hills',60],
  ['Sat','9:00am','Early Years Dance','18mths–3yrs','ey','Orchard Rd',30],
  ['Sat','9:30am','Kindy Jazz & Ballet','3–5yrs','ey','Orchard Rd',45],
  ['Sat','10:30am','Acrobatics','5–10yrs','sa','Orchard Rd',60],
  ['Sat','11:30am','Musical Theatre','5–10yrs','sa','Orchard Rd',60],
  ['Sat','12:30pm','Hip Hop','11–18yrs','tn','Orchard Rd',60]
];
const FEE = { 30: 160, 45: 190, 60: 220, 90: 280 };
const lenLabel = m => m === 90 ? '1.5 hrs' : m + ' min';

/* ---------- smooth scroll ---------- */
let lenis = null;
if (typeof Lenis !== 'undefined' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  lenis = new Lenis({ lerp: 0.1 });
  if (hasGsap) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
  else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
}
const goTo = target => { const el = typeof target === 'string' ? $(target) : target; if (!el) return; lenis ? lenis.scrollTo(el, { offset: -70 }) : el.scrollIntoView({ behavior: 'smooth' }); };
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href'); if (id.length < 2) return; e.preventDefault(); closeMenu(); goTo(id);
}));

/* ---------- curtain + hero intro ---------- */
const curtain = $('#curtain');
function intro() {
  if (!hasGsap) { curtain.classList.add('done'); return; }
  const tl = gsap.timeline();
  tl.from('.curtain__logo', { scale: .7, opacity: 0, duration: .6, ease: 'power3.out' })
    .to('.curtain__logo', { opacity: 0, scale: 1.2, duration: .4, delay: .35 })
    .to('.curtain__panel--l', { xPercent: -100, duration: 1.1, ease: 'power4.inOut' }, '-=.1')
    .to('.curtain__panel--r', { xPercent: 100, duration: 1.1, ease: 'power4.inOut' }, '<')
    .add(() => curtain.classList.add('done'))
    .from('.hero__title .w', { yPercent: 110, duration: 1.1, stagger: .12, ease: 'power4.out' }, '-=.6')
    .from('.hero .eyebrow, .hero__lede, .hero__ctas', { y: 30, opacity: 0, duration: .8, stagger: .1, ease: 'power3.out' }, '-=.7')
    .from('.ticket', { y: 60, rotate: 8, opacity: 0, duration: .9, ease: 'back.out(1.6)' }, '-=.5')
    .from('.hero__meta span, .nav', { opacity: 0, y: -10, duration: .6, stagger: .05 }, '-=.6');
}
window.addEventListener('load', intro);
setTimeout(() => curtain.classList.add('done'), 4500);

/* hero spotlight */
const hero = $('#hero');
hero.addEventListener('pointermove', e => {
  const r = hero.getBoundingClientRect();
  hero.style.setProperty('--x', ((e.clientX - r.left) / r.width * 100) + '%');
  hero.style.setProperty('--y', ((e.clientY - r.top) / r.height * 100) + '%');
});
$('#spot').style.cssText = '';
hero.style.setProperty('--x', '62%');

/* ---------- nav ---------- */
const nav = $('#nav'), mbar = $('.mbar');
const onScroll = () => {
  const y = window.scrollY;
  nav.classList.toggle('scrolled', y > 40);
  mbar && mbar.classList.toggle('on', y > window.innerHeight * .6);
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const burger = $('#burger'), mmenu = $('#mmenu');
function closeMenu() { mmenu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
burger.addEventListener('click', () => { const o = !mmenu.classList.contains('open'); mmenu.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); });

/* ---------- statement words ---------- */
const st = $('.statement__text');
if (st) {
  st.childNodes.forEach(node => {
    if (node.nodeType === 3) {
      const frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(t => { if (!t.trim()) frag.append(t); else { const s = document.createElement('span'); s.className = 'word'; s.textContent = t; frag.append(s); } });
      node.replaceWith(frag);
    } else if (node.nodeType === 1) node.classList.add('word');
  });
  if (hasGsap) gsap.to('.statement__text .word', { opacity: 1, stagger: .05, ease: 'none', scrollTrigger: { trigger: st, start: 'top 80%', end: 'bottom 45%', scrub: true } });
  else $$('.statement__text .word').forEach(w => w.style.opacity = 1);
}

/* counters */
const counters = $$('[data-count]');
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; io.unobserve(e.target);
  const end = +e.target.dataset.count; let cur = 0; const step = () => { cur++; e.target.textContent = cur; if (cur < end) setTimeout(step, 900 / end); }; step();
}), { threshold: .6 });
counters.forEach(c => io.observe(c));

/* ---------- acts horizontal ---------- */
if (hasGsap) {
  ScrollTrigger.matchMedia({
    '(min-width: 821px)': () => {
      const track = $('#actsTrack');
      const dist = () => track.scrollWidth - innerWidth;
      const tw = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '#actsPin', start: 'top 12%', end: () => '+=' + dist(), pin: true, scrub: .8, invalidateOnRefresh: true, onUpdate: s => gsap.set('#actsBar', { scaleX: s.progress }) } });
      return () => tw.kill();
    }
  });
  // generic reveals
  $$('.split-head, .center-head, .tkt, .member, .venue, .prod, .tl, .fees__extras > div, .acc details, .shows__collage img, blockquote, .quote__photos img, .stylelist li').forEach(el => el.classList.add('rv'));
  ScrollTrigger.batch('.rv', { start: 'top 88%', onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: .9, stagger: .08, ease: 'power3.out', overwrite: true }) });
  gsap.to('.hero__video', { yPercent: 12, scale: 1.12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  $$('.shows__collage img').forEach((img, i) => gsap.to(img, { y: (i % 2 ? -50 : 40), ease: 'none', scrollTrigger: { trigger: '.shows', start: 'top bottom', end: 'bottom top', scrub: true } }));
}

/* ---------- styles cursor image ---------- */
const cImg = $('#cursorImg'), cImgEl = $('img', cImg);
let cx = 0, cy = 0, tx = 0, ty = 0;
$$('#stylelist li').forEach(li => {
  li.addEventListener('pointerenter', () => { if (!desktop()) return; cImgEl.src = li.dataset.img; cImg.classList.add('show'); });
  li.addEventListener('pointerleave', () => cImg.classList.remove('show'));
  li.addEventListener('click', () => { const s = $('#styleSel'); const name = $('h3', li).textContent.replace(/\s+/g, ' ').trim(); [...s.options].forEach(o => { if (o.textContent.replace('&', '&').trim() === name) s.value = o.value; }); toast(name + ' — great choice! Book a free trial below'); goTo('#enrol'); });
});
addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; });
(function loop() { cx += (tx - cx) * .15; cy += (ty - cy) * .15; cImg.style.left = cx + 'px'; cImg.style.top = cy + 'px'; requestAnimationFrame(loop); })();

/* ---------- timetable ---------- */
const ttEl = $('#tt'); let day = 'all';
function renderTT() {
  const age = $('#fAge').value, ven = $('#fVenue').value;
  const rows = TT.filter(r => (day === 'all' || r[0] === day) && (age === 'all' || r[4] === age) && (ven === 'all' || r[5] === ven));
  $('#ttCount').textContent = rows.length + (rows.length === 1 ? ' class' : ' classes');
  if (!rows.length) { ttEl.innerHTML = '<p class="tt__empty">No classes match — try another day or venue, or <a href="#enrol" style="text-decoration:underline">ask us</a> and we\'ll find a fit.</p>'; return; }
  let html = '', last = '';
  rows.forEach(r => {
    const [d, t, c, a, , v, m] = r; const id = 'trial-' + (d + t + c).replace(/\W/g, '');
    if (d !== last) { html += `<h4 class="tt__day">${({ Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Sat: 'Saturday' })[d]}</h4>`; last = d; }
    const inv = /invitation/i.test(a);
    html += `<div class="tt__row"><span class="tt__time">${t}</span><span class="tt__cls"><b>${c}</b><small>${a}</small></span><span class="tt__venue">${v}</span><span class="tt__len">${lenLabel(m)} · ${money(FEE[m])}/term</span>${inv ? '<a class="tt__btn" href="#enrol">Enquire</a>' : `<button class="tt__btn${bag.has(id) ? ' added' : ''}" data-tt="${id}" data-name="${c}" data-sub="${d} ${t} · ${v} · ${a}">${bag.has(id) ? 'Added ✓' : 'Book trial'}</button>`}</div>`;
  });
  ttEl.innerHTML = html;
  if (hasGsap) gsap.from('.tt__row', { opacity: 0, x: -14, stagger: .025, duration: .4, ease: 'power2.out' });
}
$('#fAge').addEventListener('change', renderTT);
$('#fVenue').addEventListener('change', renderTT);
$$('#fDays button').forEach(b => b.addEventListener('click', () => { $$('#fDays button').forEach(x => x.classList.remove('on')); b.classList.add('on'); day = b.dataset.day; renderTT(); }));
ttEl.addEventListener('click', e => {
  const b = e.target.closest('[data-tt]'); if (!b) return;
  bag.add({ id: b.dataset.tt, name: 'Free trial · ' + b.dataset.name, sub: b.dataset.sub, price: 0, ico: 'T', trial: true });
  b.classList.add('added'); b.textContent = 'Added ✓';
});

/* ---------- bag ---------- */
const bag = {
  items: JSON.parse(localStorage.getItem('dpr-v1-bag') || '[]'),
  has(id) { return this.items.some(i => i.id === id); },
  save() { localStorage.setItem('dpr-v1-bag', JSON.stringify(this.items)); render(); },
  add(item, open = true) {
    const ex = this.items.find(i => i.id === item.id);
    if (ex) { if (!item.trial) ex.qty++; } else this.items.push({ qty: 1, ...item });
    this.save(); toast(item.trial ? 'Trial class added to your bag' : item.name + ' added'); if (open) openBag();
  },
  qty(id, d) { const i = this.items.find(x => x.id === id); if (!i) return; i.qty += d; if (i.qty < 1) this.items = this.items.filter(x => x.id !== id); this.save(); },
  remove(id) { this.items = this.items.filter(x => x.id !== id); this.save(); renderTT(); }
};
const bagEl = $('#bag'), scrim = $('#scrim');
function openBag() { bagEl.classList.add('open'); scrim.classList.add('on'); bagEl.setAttribute('aria-hidden', 'false'); lenis && lenis.stop(); }
function closeBag() { bagEl.classList.remove('open'); scrim.classList.remove('on'); bagEl.setAttribute('aria-hidden', 'true'); lenis && lenis.start(); }
$$('[data-open-bag]').forEach(b => b.addEventListener('click', openBag));
$$('[data-close-bag]').forEach(b => b.addEventListener('click', closeBag));
scrim.addEventListener('click', closeBag);
addEventListener('keydown', e => { if (e.key === 'Escape') { closeBag(); closeMenu(); } });

function render() {
  const items = bag.items;
  const count = items.reduce((s, i) => s + i.qty, 0);
  $$('[data-bag-count]').forEach(c => { c.textContent = count; c.classList.toggle('has', count > 0); });
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  $('#bagTotal').textContent = money(total);
  const box = $('#bagItems');
  box.innerHTML = items.length ? items.map(i => `
    <div class="bline">${i.img ? `<img src="${i.img}" alt="">` : `<span class="ico">${i.ico}</span>`}
      <div><h5>${i.name}</h5><small>${i.sub || ''}</small>${i.trial ? '' : `<span class="qty"><button data-q="-1" data-id="${i.id}" aria-label="Less">−</button>${i.qty}<button data-q="1" data-id="${i.id}" aria-label="More">+</button></span>`}</div>
      <div class="pr">${i.price ? money(i.price * i.qty) : 'Free'}<button class="rm" data-rm="${i.id}">Remove</button></div></div>`).join('')
    : `<div class="bag__empty"><b>Your bag is empty</b>Book a free trial from the timetable, or add DPR uniform for class day.</div>`;
  // perk
  const uniform = items.filter(i => !i.trial).reduce((s, i) => s + i.qty, 0);
  const trials = items.filter(i => i.trial).length;
  const pct = Math.min(100, uniform / 3 * 100);
  $('#bagPerk').innerHTML = trials
    ? (uniform >= 3 ? '<b>Stage-ready! ✦</b> Your dancer has a free trial and a full uniform set.' : `<b>Free trial booked ✓</b> Add ${3 - uniform} more uniform item${3 - uniform > 1 ? 's' : ''} for a complete class-day look.`) + `<div class="bar"><i style="width:${Math.max(8, pct)}%"></i></div>`
    : '<b>Bring a friend:</b> enrol together and you <i>both</i> get 10% off your first term.';
  // upsells
  const ups = PRODUCTS.filter(p => !bag.has(p.id)).slice(0, 6);
  $('#upsells').innerHTML = ups.map(p => `<div class="up"><img src="${p.img}" alt=""><div><h6>${p.name}</h6><div class="row"><b>${money(p.price)}</b><button data-add="${p.id}">Add</button></div></div></div>`).join('');
}
bagEl.addEventListener('click', e => {
  const q = e.target.closest('[data-q]'); if (q) bag.qty(q.dataset.id, +q.dataset.q);
  const r = e.target.closest('[data-rm]'); if (r) bag.remove(r.dataset.rm);
  const a = e.target.closest('[data-add]'); if (a) { const p = PRODUCTS.find(x => x.id === a.dataset.add); bag.add({ id: p.id, name: p.name, price: p.price, img: p.img, sub: 'DPR uniform' }, false); }
});

/* shop grid */
$('#products').innerHTML = SHOP_SHOW.map(id => PRODUCTS.find(p => p.id === id)).map(p => `
  <article class="prod"><div class="prod__img">${p.badge ? `<span class="prod__badge">${p.badge}</span>` : ''}<img src="${p.img}" alt="${p.name}" loading="lazy"></div>
  <div class="prod__b"><h4>${p.name}</h4><div class="row"><b>${money(p.price)}</b><button class="add" data-shop="${p.id}" aria-label="Add ${p.name} to bag">+</button></div></div></article>`).join('');
$('#products').addEventListener('click', e => { const b = e.target.closest('[data-shop]'); if (!b) return; const p = PRODUCTS.find(x => x.id === b.dataset.shop); bag.add({ id: p.id, name: p.name, price: p.price, img: p.img, sub: 'DPR uniform' }); });

/* trial buttons */
$$('[data-trial]').forEach(b => b.addEventListener('click', () => {
  closeMenu();
  const prog = b.dataset.trial;
  if (prog) { bag.add({ id: 'trial-' + prog.replace(/\W/g, ''), name: 'Free trial · ' + prog, sub: 'We\'ll match the best class & venue', price: 0, ico: 'T', trial: true }); return; }
  setMode('trial'); goTo('#enrol'); setTimeout(() => $('#trialForm input').focus({ preventScroll: true }), 900);
}));

/* ---------- form ---------- */
const form = $('#trialForm');
function setMode(m) { $$('.form__tabs button').forEach(b => b.classList.toggle('on', b.dataset.mode === m)); $('[data-submit-label]').textContent = m === 'trial' ? 'Book my free trial' : 'Start my 2027 enrolment'; form.dataset.mode = m; }
$$('.form__tabs button').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
$$('a[href="#enrol"]').forEach(a => a.addEventListener('click', () => { if (/enrol/i.test(a.textContent)) setMode('enrol'); }));
form.addEventListener('submit', e => {
  e.preventDefault(); let ok = true;
  $$('[required]', form).forEach(f => { const bad = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value)); f.classList.toggle('invalid', bad); if (bad) ok = false; });
  if (!ok) { toast('Please fill in the highlighted fields'); return; }
  $('.form__ok', form).hidden = false; $('button[type=submit]', form).disabled = true; $('button[type=submit]', form).style.opacity = .5;
  toast('Thanks! We\'ll be in touch shortly ✦');
});

/* toast */
let tt;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2200); }

/* bag footer CTA -> form */
render(); renderTT();
})();

/* concept switcher: keep it off the hero CTAs on small screens */
(() => { const v = document.querySelector('.version-switch'); if (!v) return; const f = () => v.classList.toggle('vs-hide', innerWidth < 821 && scrollY < 500); f(); addEventListener('scroll', f, { passive: true }); addEventListener('resize', f); })();
