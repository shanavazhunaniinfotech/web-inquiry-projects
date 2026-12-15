/* DPR School of Dance — Concept V2 "Rehearsal Pop" */
(() => {
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const money = n => '$' + Math.round(n);
const hasGsap = typeof gsap !== 'undefined';
if (hasGsap) gsap.registerPlugin(ScrollTrigger);
const A = '../assets/';

const PRODUCTS = [
  { id: 'leo', name: 'DPR Leotard', price: 35, img: A + '11fffb.webp', badge: 'Best seller' },
  { id: 'junior', name: 'Preschool + Junior Uniform', price: 65, img: A + 'd0182e.webp' },
  { id: 'tee', name: 'DPR Gold Tee', price: 35, img: A + '86757f.webp', badge: 'New' },
  { id: 'hood', name: 'DPR Hoodie', price: 70, img: A + 'c20d8c.webp', badge: 'New' },
  { id: 'shorts', name: 'DPR Dance Shorts', price: 28, img: A + 'aeb3f6.webp' },
  { id: 'legg', name: 'DPR Leggings', price: 45, img: A + '1efeb7.webp' },
  { id: 'track', name: 'DPR Trackies', price: 55, img: A + '72309.webp' },
  { id: 'wwb', name: 'Winter Warmer Bundle ×3', price: 160, img: A + 'b_6ed285.webp', badge: 'Bundle' },
  { id: 'gwb', name: 'Gold DPR Winter Bundle', price: 120, img: A + 'b_119d9b.webp', badge: 'Bundle' },
  { id: 'owb', name: 'OG White Winter Bundle', price: 110, img: A + 'b_04d031.webp', badge: 'Bundle' }
];
// day, time, class, label, minAge, maxAge, venue, minutes, colour
const TT = [
  ['Mon','9:30am','Early Years Dance','18mths–3yrs',1.5,3,'Orchard Rd',30,'#ff6fb5'],
  ['Mon','10:15am','Kindy Jazz & Ballet','3–5yrs',3,5,'Orchard Rd',45,'#ff6fb5'],
  ['Mon','4:00pm','Junior Jazz & Tap','5–7yrs',5,7,'Mernda',45,'#2340d8'],
  ['Mon','4:45pm','Acrobatics','5–10yrs',5,10,'Mernda',60,'#2340d8'],
  ['Mon','5:45pm','Hip Hop','11–14yrs',11,14,'Mernda',60,'#7c5cff'],
  ['Tue','4:00pm','Ballet & Contemporary','5–10yrs',5,10,'Painted Hills',60,'#2340d8'],
  ['Tue','5:00pm','Musical Theatre Juniors','5–10yrs',5,10,'Painted Hills',60,'#2340d8'],
  ['Tue','6:00pm','Teens Jazz','11–18yrs',11,18,'Painted Hills',60,'#7c5cff'],
  ['Tue','7:00pm','Teens Contemporary','11–18yrs',11,18,'Painted Hills',60,'#7c5cff'],
  ['Wed','9:30am','Early Years Dance','18mths–3yrs',1.5,3,'Orchard Rd',30,'#ff6fb5'],
  ['Wed','4:00pm','Teens Acrobatics','11–18yrs',11,18,'Mernda',60,'#7c5cff'],
  ['Wed','5:00pm','Hip Hop','5–10yrs',5,10,'Mernda',45,'#2340d8'],
  ['Wed','6:00pm','Extensions Performance Team','By invitation',9,18,'Mernda',90,'#ffb000'],
  ['Thu','4:00pm','Tap','5–10yrs',5,10,'Painted Hills',30,'#2340d8'],
  ['Thu','4:30pm','Jazz','8–10yrs',8,10,'Painted Hills',45,'#2340d8'],
  ['Thu','5:30pm','Stage Masters Theatre Co.','8–18yrs',8,18,'Painted Hills',90,'#ffb000'],
  ['Thu','7:00pm','Senior & Advanced','14yrs+ · invitation',14,18,'Painted Hills',60,'#ffb000'],
  ['Sat','9:00am','Early Years Dance','18mths–3yrs',1.5,3,'Orchard Rd',30,'#ff6fb5'],
  ['Sat','9:30am','Kindy Jazz & Ballet','3–5yrs',3,5,'Orchard Rd',45,'#ff6fb5'],
  ['Sat','10:30am','Acrobatics','5–10yrs',5,10,'Orchard Rd',60,'#2340d8'],
  ['Sat','11:30am','Musical Theatre','5–10yrs',5,10,'Orchard Rd',60,'#2340d8'],
  ['Sat','12:30pm','Hip Hop','11–18yrs',11,18,'Orchard Rd',60,'#7c5cff']
];
const FEE = { 30: 160, 45: 190, 60: 220, 90: 280 };
const AGES = [
  { r: [1.5, 3], label: '18mths–3', prog: 'Early Years Dance', img: 'a992f3.webp', blurb: 'Music, movement and imagination. Little ones build coordination, listening skills and confidence — and get to perform at the end-of-year showcase!', styles: ['Creative movement', 'Baby ballet', 'Music & rhythm'] },
  { r: [3, 5], label: '3–5', prog: 'Kindy Dance', img: 'd898e6.webp', blurb: 'Jazz and ballet basics with plenty of play. Kindy dancers learn two dances for the end-of-year show and make their first dance friends.', styles: ['Jazz', 'Ballet', 'Tap'] },
  { r: [5, 7], label: '5–7', prog: 'School Aged Dance', img: '81337d.webp', blurb: 'Real technique, heaps of fun. Mix and match styles to build the perfect week — acro and musical theatre are huge favourites.', styles: ['Jazz & Tap', 'Acro', 'Ballet', 'Musical Theatre', 'Hip Hop'] },
  { r: [8, 10], label: '8–10', prog: 'School Aged Dance + Acro', img: 'b3ba7c.webp', blurb: 'Stronger skills and bigger routines. Dancers 8+ can also audition for Stage Masters Theatre Company.', styles: ['Jazz', 'Acro', 'Hip Hop', 'Musical Theatre', 'Stage Masters'] },
  { r: [11, 13], label: '11–13', prog: 'Pre-Teens', img: '689481.webp', blurb: 'A crew that feels like family. Contemporary, jazz, hip hop and acro — plus musicals with Stage Masters.', styles: ['Contemporary', 'Jazz', 'Hip Hop', 'Acro', 'Stage Masters'] },
  { r: [14, 18], label: '14–18', prog: 'Teens & Seniors', img: '5f1ffc.webp', blurb: 'Push your technique and perform more. Invitation-only Senior & Advanced and our Extensions Performance Team for dancers wanting extra challenge.', styles: ['Contemporary', 'Jazz', 'Acro', 'Extensions Team', 'Senior & Advanced'] }
];

/* smooth scroll */
let lenis = null;
if (typeof Lenis !== 'undefined' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  lenis = new Lenis({ lerp: .11 });
  if (hasGsap) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
}
const goTo = sel => { const el = $(sel); if (!el) return; lenis ? lenis.scrollTo(el, { offset: -80 }) : el.scrollIntoView({ behavior: 'smooth' }); };
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return; const id = a.getAttribute('href'); if (id.length < 2) return;
  e.preventDefault(); closeMenu(); if (a.hasAttribute('data-close-bag')) closeBag(); if (a.hasAttribute('data-enrol')) setMode('enrol'); goTo(id);
});

/* nav */
const nav = $('#nav'), mbar = $('.mbar');
const onScroll = () => { nav.classList.toggle('scrolled', scrollY > 40); mbar.classList.toggle('on', scrollY > innerHeight * .7); };
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const burger = $('#burger'), mmenu = $('#mmenu');
function closeMenu() { mmenu.classList.remove('open'); burger.setAttribute('aria-expanded', false); }
burger.addEventListener('click', () => { const o = !mmenu.classList.contains('open'); mmenu.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); });

/* rotating word */
const rot = $('#rot'); let ri = 0;
setInterval(() => { ri = (ri + 1) % 4; rot.style.transition = 'transform .6s cubic-bezier(.7,0,.2,1)'; rot.style.transform = `translateY(-${ri * 0.98}em)`; }, 2200);

/* hero parallax */
const stage = $('#heroStage');
stage.addEventListener('pointermove', e => {
  const r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  $$('[data-depth]', stage).forEach(el => { const d = +el.dataset.depth; el.style.translate = `${x * d}px ${y * d}px`; });
});

if (hasGsap) {
  gsap.from('.hero__title .ln', { y: 80, opacity: 0, rotate: 4, duration: 1, stagger: .12, ease: 'back.out(1.6)' });
  gsap.from('.chip,.hero__lede,.hero__ctas,.proof', { y: 30, opacity: 0, duration: .8, stagger: .08, delay: .3 });
  gsap.from('.arch', { clipPath: 'inset(100% 0 0 0 round 400px 400px 36px 36px)', duration: 1.3, ease: 'power4.out', delay: .2 });
  gsap.from('.float,.sticker', { scale: 0, rotate: -20, duration: .8, stagger: .1, ease: 'back.out(2)', delay: .7 });
  gsap.from('.quick a', { y: 40, opacity: 0, stagger: .08, duration: .7, delay: .9 });
  $$('.head,.tile,.pc,.calc,.tm,.vlist button,.vcard,.acc details,.review,.trial__box,.stage__pics img').forEach(el => el.classList.add('rv'));
  ScrollTrigger.batch('.rv', { start: 'top 90%', onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: .8, stagger: .07, ease: 'back.out(1.3)', overwrite: true }) });
  $$('.hl').forEach(h => gsap.fromTo(h, { '--s': 0 }, { '--s': 1, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 85%' } }));
  gsap.to('.stage__type span', { xPercent: -30, ease: 'none', scrollTrigger: { trigger: '.stage', start: 'top bottom', end: 'bottom top', scrub: true } });
  ScrollTrigger.matchMedia({ '(min-width: 861px)': () => {
    const p = $('#polas'); const t = gsap.to(p, { x: () => -(p.scrollWidth - innerWidth), ease: 'none', scrollTrigger: { trigger: '.story', start: 'top top', end: () => '+=' + (p.scrollWidth - innerWidth), pin: true, scrub: .8, invalidateOnRefresh: true } });
    return () => t.kill();
  } });
}
// mobile: polaroids swipe
if (matchMedia('(max-width: 860px)').matches) { const p = $('#polas'); p.style.width = 'auto'; p.style.overflowX = 'auto'; p.style.scrollSnapType = 'x mandatory'; }

/* finder */
let ageI = 0;
function renderFinder() {
  const a = AGES[ageI];
  const slots = TT.filter(r => r[4] <= a.r[1] && r[5] >= a.r[0]);
  const from = Math.min(...slots.map(s => FEE[s[7]]));
  $('#result').innerHTML = `
    <div class="result__img"><img src="${A + a.img}" alt=""><span>Ages ${a.label}</span></div>
    <div class="result__b">
      <p class="kicker">We recommend…</p>
      <h3>${a.prog}</h3><p>${a.blurb}</p>
      <div class="result__styles">${a.styles.map(s => `<span>${s}</span>`).join('')}</div>
      <div class="result__slots">${slots.slice(0, 6).map(s => slotBtn(s)).join('')}</div>
      <div class="result__foot"><span class="price">From ${money(from)}<small>/term</small></span><a class="btn btn--sun" href="#trial">Book a free trial</a></div>
    </div>`;
  if (hasGsap) gsap.from('#result .result__b > *', { y: 20, opacity: 0, stagger: .05, duration: .5, ease: 'power2.out' });
}
const sid = s => 'tr-' + (s[0] + s[1] + s[2]).replace(/\W/g, '');
function slotBtn(s) { const inv = /invitation/i.test(s[3]); return `<div class="rs"><div><b>${s[2]}</b><small>${s[0]} ${s[1]} · ${s[6]}</small></div>${inv ? '<a class="btn btn--line btn--sm" href="#trial">Ask</a>' : `<button class="${bag.has(sid(s)) ? 'added' : ''}" data-slot="${TT.indexOf(s)}" aria-label="Book a trial">${bag.has(sid(s)) ? '✓' : '+'}</button>`}</div>`; }
$$('#ages button').forEach(b => b.addEventListener('click', () => { $$('#ages button').forEach(x => x.classList.remove('on')); b.classList.add('on'); ageI = +b.dataset.age; renderFinder(); }));
document.addEventListener('click', e => {
  const b = e.target.closest('[data-slot]'); if (!b) return;
  const s = TT[+b.dataset.slot];
  bag.add({ id: sid(s), name: 'Free trial · ' + s[2], sub: `${s[0]} ${s[1]} · ${s[6]}`, price: 0, trial: true });
  renderFinder(); renderSlots();
});

/* timetable */
const DAYS = { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Sat: 'Saturday' };
let day = 'Mon', venue = 'all';
function renderDays() {
  $('#dayTabs').innerHTML = Object.keys(DAYS).map(d => { const n = TT.filter(r => r[0] === d && (venue === 'all' || r[6] === venue)).length; return `<button class="${d === day ? 'on' : ''}" data-d="${d}"><b>${d}</b><small>${n} class${n === 1 ? '' : 'es'}</small></button>`; }).join('');
}
function renderSlots() {
  const rows = TT.filter(r => r[0] === day && (venue === 'all' || r[6] === venue));
  $('#slots').innerHTML = rows.length ? rows.map(s => { const inv = /invitation/i.test(s[3]); const added = bag.has(sid(s)); return `
    <article class="slot" style="--c:${s[8]}"><span class="slot__t">${s[1]}</span><h4>${s[2]}</h4><p>${s[3]} · ${s[6]} · ${s[7] === 90 ? '1.5 hrs' : s[7] + ' min'}</p>
    <div class="slot__f"><span>${money(FEE[s[7]])}/term</span>${inv ? '<a href="#trial">Enquire</a>' : `<button class="${added ? 'added' : ''}" data-slot="${TT.indexOf(s)}">${added ? 'Added ✓' : 'Free trial +'}</button>`}</div></article>`; }).join('')
    : `<p class="empty">No ${DAYS[day]} classes at this venue — try another day!</p>`;
  if (hasGsap) gsap.from('.slot', { y: 20, opacity: 0, stagger: .05, duration: .45, ease: 'back.out(1.5)' });
}
$('#dayTabs').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (!b) return; day = b.dataset.d; renderDays(); renderSlots(); });
$$('#venueToggle button').forEach(b => b.addEventListener('click', () => { $$('#venueToggle button').forEach(x => x.classList.remove('on')); b.classList.add('on'); venue = b.dataset.v; renderDays(); renderSlots(); }));

/* calculator */
const counts = { 30: 0, 45: 0, 60: 1, 90: 0 };
function calc() {
  let t = Object.entries(counts).reduce((s, [l, n]) => s + FEE[l] * n, 0);
  if ($('#friend').checked) t *= .9;
  if ($('#rego').checked) t += 59;
  const el = $('#calcTotal'); const start = parseFloat(el.textContent.replace('$', '')) || 0;
  if (hasGsap) { const o = { v: start }; gsap.to(o, { v: t, duration: .5, ease: 'power2.out', onUpdate: () => el.textContent = money(o.v) }); } else el.textContent = money(t);
}
$$('.cr').forEach(r => r.addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (!b) return; const l = r.dataset.len; counts[l] = Math.max(0, Math.min(6, counts[l] + +b.dataset.d)); $('b', r).textContent = counts[l]; calc(); }));
$('#friend').addEventListener('change', calc); $('#rego').addEventListener('change', calc);

/* venues */
const V = [
  { n: 'Painted Hills Community Pavilion', d: 'Air-conditioned with wooden floors and a large space, plus a grassy area out front for siblings to enjoy.', img: 'bc0106.webp', q: '180W+Painted+Hills+Rd+Doreen+VIC' },
  { n: 'Mernda Community & Activity Centre', d: 'Air-conditioned and fully equipped with kitchen and toilet facilities — a big space for our students to shine.', img: 'b551b5.webp', q: 'Mernda+Community+and+Activity+Centre' },
  { n: 'Orchard Rd Community Centre', d: 'A bright early-learning & community centre, air-conditioned with kitchen and toilet facilities.', img: 'd898e6.webp', q: '121+Orchard+Rd+Doreen+VIC+3754' }
];
function setVenue(i) {
  $$('#vlist button').forEach((b, j) => b.classList.toggle('on', j === i));
  $$('.pin').forEach((p, j) => p.classList.toggle('on', j === i));
  const v = V[i]; $('#vimg').src = A + v.img; $('#vname').textContent = v.n; $('#vdesc').textContent = v.d; $('#vlink').href = 'https://maps.google.com/?q=' + v.q;
  if (hasGsap) gsap.from('#vimg,.vcard__b', { opacity: 0, y: 10, duration: .4 });
}
$$('#vlist button,.pin').forEach(b => b.addEventListener('click', () => setVenue(+b.dataset.i)));

/* styles tile -> wizard */
$$('[data-style]').forEach(b => b.addEventListener('click', () => {
  const pills = $$('[data-name="styles"] button'); pills.forEach(p => { if (p.textContent.replace('&amp;', '&') === b.dataset.style) p.classList.add('on'); });
  toast(b.dataset.style + ' — great pick! Let\'s book your free trial'); goTo('#trial');
}));

/* bag */
const bag = {
  items: JSON.parse(localStorage.getItem('dpr-v2-bag') || '[]'),
  has(id) { return this.items.some(i => i.id === id); },
  save() { localStorage.setItem('dpr-v2-bag', JSON.stringify(this.items)); renderBag(); },
  add(it, open = true) { const ex = this.items.find(i => i.id === it.id); if (ex) { if (!it.trial) ex.qty++; } else this.items.push({ qty: 1, ...it }); this.save(); toast(it.trial ? '🎟️ Trial added to your bag' : it.name + ' added'); if (open) openBag(); },
  q(id, d) { const i = this.items.find(x => x.id === id); if (!i) return; i.qty += d; if (i.qty < 1) this.items = this.items.filter(x => x.id !== id); this.save(); },
  rm(id) { this.items = this.items.filter(x => x.id !== id); this.save(); renderSlots(); renderFinder(); }
};
const bagEl = $('#bag'), scrim = $('#scrim');
function openBag() { bagEl.classList.add('open'); scrim.classList.add('on'); bagEl.setAttribute('aria-hidden', 'false'); lenis && lenis.stop(); }
function closeBag() { bagEl.classList.remove('open'); scrim.classList.remove('on'); bagEl.setAttribute('aria-hidden', 'true'); lenis && lenis.start(); }
$$('[data-open-bag]').forEach(b => b.addEventListener('click', openBag));
$$('[data-close-bag]').forEach(b => b.addEventListener('click', closeBag));
scrim.addEventListener('click', closeBag);
addEventListener('keydown', e => e.key === 'Escape' && (closeBag(), closeMenu()));
function renderBag() {
  const it = bag.items, n = it.reduce((s, i) => s + i.qty, 0), tot = it.reduce((s, i) => s + i.price * i.qty, 0);
  $$('[data-bag-count]').forEach(c => { c.textContent = n; c.classList.toggle('has', n > 0); });
  $('#bagN').textContent = `(${n})`; $('#bagTotal').textContent = money(tot);
  $('#bagItems').innerHTML = it.length ? it.map(i => `<div class="bi">${i.img ? `<img src="${i.img}" alt="">` : '<span class="ico">Trial</span>'}<div><h5>${i.name}</h5><small>${i.sub || ''}</small>${i.trial ? '' : `<span class="q"><button data-q="-1" data-id="${i.id}">−</button>${i.qty}<button data-q="1" data-id="${i.id}">+</button></span>`}</div><div class="pr">${i.price ? money(i.price * i.qty) : 'FREE'}<button class="rm" data-rm="${i.id}">remove</button></div></div>`).join('')
    : '<div class="empty-bag"><b>Your bag is empty 👟</b>Pick a class from the finder or timetable to book a free trial.</div>';
  const uni = it.filter(i => !i.trial).reduce((s, i) => s + i.qty, 0), trials = it.filter(i => i.trial).length;
  const steps = (trials ? 1 : 0) + Math.min(uni, 2);
  $('#bagGoal').innerHTML = `<b>${steps >= 3 ? '🎉 Class-day ready!' : 'Get class-day ready'}</b> — ${trials ? '✓ trial booked' : '① book a trial'} · ${uni >= 2 ? '✓ uniform sorted' : `② add ${2 - Math.min(uni, 2)} uniform item${uni === 1 ? '' : 's'}`}<div class="bar"><i style="width:${Math.max(6, steps / 3 * 100)}%"></i></div>`;
  $('#ups').innerHTML = PRODUCTS.filter(p => !bag.has(p.id)).slice(0, 6).map(p => `<div class="u"><img src="${p.img}" alt=""><div><h6>${p.name}</h6><div class="rr">${money(p.price)}<button data-add="${p.id}">+ Add</button></div></div></div>`).join('');
}
bagEl.addEventListener('click', e => {
  const q = e.target.closest('[data-q]'); if (q) bag.q(q.dataset.id, +q.dataset.q);
  const r = e.target.closest('[data-rm]'); if (r) bag.rm(r.dataset.rm);
  const a = e.target.closest('[data-add]'); if (a) { const p = PRODUCTS.find(x => x.id === a.dataset.add); bag.add({ id: p.id, name: p.name, price: p.price, img: p.img, sub: 'DPR uniform' }, false); }
});
$('#rail').innerHTML = PRODUCTS.map(p => `<article class="card"><div class="card__img">${p.badge ? `<em>${p.badge}</em>` : ''}<img src="${p.img}" alt="${p.name}" loading="lazy"></div><div class="card__b"><div><h4>${p.name}</h4><span>${money(p.price)}</span></div><button data-shop="${p.id}" aria-label="Add ${p.name}">+</button></div></article>`).join('');
$('#rail').addEventListener('click', e => { const b = e.target.closest('[data-shop]'); if (!b) return; const p = PRODUCTS.find(x => x.id === b.dataset.shop); bag.add({ id: p.id, name: p.name, price: p.price, img: p.img, sub: 'DPR uniform' }); });

/* wizard */
const wiz = $('#wiz'); let step = 0;
function setMode(m) { $$('.wiz__mode button').forEach(b => b.classList.toggle('on', b.dataset.m === m)); $('#wizSubmit').textContent = m === 'trial' ? 'Book free trial 🎉' : 'Start enrolment 🎉'; }
$$('.wiz__mode button').forEach(b => b.addEventListener('click', () => setMode(b.dataset.m)));
function show(s) { step = s; $$('.ws', wiz).forEach(f => f.classList.toggle('on', +f.dataset.s === s)); $('#wizBar').style.width = Math.min(100, (s + 1) / 3 * 100) + '%'; }
$$('.pills', wiz).forEach(p => p.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (!p.classList.contains('multi')) $$('button', p).forEach(x => x.classList.remove('on')); b.classList.toggle('on', p.classList.contains('multi') ? !b.classList.contains('on') : true); p.classList.remove('invalid'); }));
function valid(s) {
  const f = $(`.ws[data-s="${s}"]`); let ok = true;
  $$('input[required]', f).forEach(i => { const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)); i.classList.toggle('invalid', bad); if (bad) ok = false; });
  $$('.pills:not(.multi)', f).forEach(p => { if (!$('button.on', p)) { p.classList.add('invalid'); ok = false; } });
  if (!ok) toast('Just a couple more details 🙂'); return ok;
}
wiz.addEventListener('click', e => { if (e.target.closest('[data-next]') && valid(step)) show(step + 1); if (e.target.closest('[data-prev]')) show(step - 1); });
wiz.addEventListener('submit', e => { e.preventDefault(); if (!valid(2)) return; show(3); $('.wiz__bar').style.display = 'none'; });

let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2300); }

renderBag(); renderFinder(); renderDays(); renderSlots(); calc();
})();

/* concept switcher: keep it off the hero CTAs on small screens */
(() => { const v = document.querySelector('.version-switch'); if (!v) return; const f = () => v.classList.toggle('vs-hide', innerWidth < 821 && scrollY < 500); f(); addEventListener('scroll', f, { passive: true }); addEventListener('resize', f); })();
