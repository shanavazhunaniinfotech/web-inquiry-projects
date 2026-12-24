/* ==========================================================
   BOPZI homepage, concept 4 · "The Squish Atelier" (prototype logic)
   ========================================================== */
(() => {
'use strict';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const fmt = n => '$' + n.toFixed(2);
const img = f => `../images/products/${f}.jpg`;

/* Products: names and prices from the client's Walmart listings */
const A = [3, 5, 8, 13];
const P = [
  { id: 'bopzi-strawberry', brand: 'BOPZI', name: 'BOPZI Jumbo Strawberry Squishy', price: 13.74, was: 24.99, ages: A, rating: 4.5, reviews: 6, badge: ['best', 'Bestseller'] },
  { id: 'needoh-nice-cube', brand: 'NeeDoh', name: 'NeeDoh Nice Cube Squish Toy', price: 29.90, ages: A, rating: 4.6, reviews: 3213, badge: ['best', 'Bestseller'] },
  { id: 'bopzi-cheese', brand: 'BOPZI', name: 'BOPZI Jumbo Cheese Squishy', price: 13.74, was: 24.99, ages: A, rating: 4.8, reviews: 4, badge: ['sale', 'Sale'] },
  { id: 'mt-classic32', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Classic 32-Piece Set', price: 49.99, ages: [3, 5], rating: 4.9, reviews: 1021, badge: ['best', 'Bestseller'] },
  { id: 'bopzi-ghost-bow', brand: 'BOPZI', name: 'BOPZI Jumbo Ghost Squishy with Bow', price: 13.74, was: 24.99, ages: A, badge: ['new', 'New'] },
  { id: 'needoh-color-change', brand: 'NeeDoh', name: 'NeeDoh Color Change Fidget Toy', price: 33.90, ages: [5, 8, 13], rating: 4.7, reviews: 4477 },
  { id: 'mt-coral-reef', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Coral Reef 25-Piece Set', price: 27.99, was: 39.99, ages: [3, 5, 8], rating: 4.9, reviews: 69, badge: ['sale', 'Sale'] },
  { id: 'bopzi-dumpling-jumbo', brand: 'BOPZI', name: 'BOPZI Jumbo Glitter Dumpling Squishy', price: 13.74, was: 24.99, ages: A, rating: 5, reviews: 3 },
  { id: 'bopzi-peach', brand: 'BOPZI', name: 'BOPZI Jumbo Peach Squishy', price: 13.74, was: 24.99, ages: A, rating: 4, reviews: 5 },
  { id: 'needoh-gummy-bear', brand: 'NeeDoh', name: 'NeeDoh Gummy Bear Jumbo Squishy', price: 34.99, ages: [3, 5, 8], rating: 4.4, reviews: 129 },
  { id: 'mt-castle25', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Castle 25-Piece Set', price: 39.99, ages: [3, 5, 8], rating: 4.8, reviews: 99 },
  { id: 'bopzi-peanut', brand: 'BOPZI', name: 'BOPZI Jumbo Peanut Squishy', price: 13.74, was: 24.99, ages: A, rating: 5, reviews: 1 },
  { id: 'needoh-nice-ice-baby', brand: 'NeeDoh', name: 'NeeDoh Nice Ice Baby Mini Cube', price: 16.99, ages: [5, 8, 13], rating: 4.3, reviews: 1277 },
  { id: 'mt-rail-racers', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Rail Racers 33-Piece Set', price: 34.97, was: 39.98, ages: [5, 8], rating: 4.7, reviews: 216 },
  { id: 'bopzi-gold-coin', brand: 'BOPZI', name: 'BOPZI Gold Coin Slow-Rising Squishy', price: 13.74, was: 24.99, ages: A },
  { id: 'needoh-gumdrop', brand: 'NeeDoh', name: 'NeeDoh Gumdrop Sensory Toy', price: 29.99, ages: [3, 5, 8], rating: 4.3, reviews: 589 },
  { id: 'mt-combo62', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Combo 62-Piece Set', price: 49.99, ages: [3, 5, 8], rating: 4.8, reviews: 63 },
  { id: 'bopzi-glitter-coin', brand: 'BOPZI', name: 'BOPZI Golden Glitter Coin Squishy', price: 13.74, was: 24.99, ages: A, badge: ['new', 'New'] },
  { id: 'needoh-nice-cream-cone', brand: 'NeeDoh', name: 'NeeDoh Nice Cream Cone', price: 32.90, was: 42.90, ages: [5, 8, 13], rating: 4.5, reviews: 360, badge: ['sale', 'Sale'] },
  { id: 'mt-space', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Space 32-Piece Set', price: 49.99, ages: [5, 8], rating: 4.8, reviews: 412 },
  { id: 'needoh-teenie-cool-cats', brand: 'NeeDoh', name: 'NeeDoh Teenie Cool Cats, 3 Pack', price: 39.99, ages: [5, 8, 13], rating: 4.6, reviews: 509 },
  { id: 'mt-travel', brand: 'MAGNA-TILES', name: 'MAGNA-TILES microMAGS Travel Set', price: 19.97, ages: [5, 8, 13], rating: 4.8, reviews: 388 },
  { id: 'needoh-nice-ice-baby-4pk', brand: 'NeeDoh', name: 'NeeDoh Nice Ice Baby, 4 Pack', price: 41.99, ages: [8, 13], rating: 4.6, reviews: 2895 },
  { id: 'mt-castle-dlx', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Castle Deluxe 48-Piece Set', price: 69.99, ages: [5, 8], rating: 4.8, reviews: 335 },
  { id: 'mt-cubes', brand: 'MAGNA-TILES', name: 'MAGNA-TILES microMAGS Cubes 9-Piece', price: 13.99, ages: [5, 8, 13], rating: 4.7, reviews: 53 }
];
const ADDONS = [
  { id: 'mt-cars', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Cars Expansion, 2 Piece', price: 14.99, ages: [3, 5, 8] },
  { id: 'mt-bin', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Storage Bin', price: 24.99, ages: [3, 5, 8] }
];
const ALL = [...P, ...ADDONS];
const byId = id => ALL.find(p => p.id === id);
const FREE_SHIP = 49;
const TINT = { BOPZI: ['#FFEFF5', '#E3237D'], NeeDoh: ['#E9F7F8', '#0E8E95'], 'MAGNA-TILES': ['#F3EDFC', '#7A35B5'] };
const TYPE = { BOPZI: 'squish', NeeDoh: 'fidget', 'MAGNA-TILES': 'build' };
const short = n => n.replace(/^(BOPZI|NeeDoh|MAGNA-TILES)\s/, '');
const brandLbl = b => b === 'MAGNA-TILES' ? 'MAGNA‑TILES®' : b;
const stars = r => '★★★★★'.slice(0, Math.round(r)) + '☆☆☆☆☆'.slice(0, 5 - Math.round(r));
const rank = p => (p.reviews || 0) + (p.badge && p.badge[0] === 'best' ? 1e5 : 0);

/* ---------------- toast ---------------- */
let tt;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2600); }
document.addEventListener('click', e => { const b = e.target.closest('[data-toast]'); if (b) { e.preventDefault(); toast(b.dataset.toast); } });

/* ---------------- header ---------------- */
const hdr = $('#top');
const onScroll = () => hdr.classList.toggle('is-scrolled', scrollY > 10);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* ---------------- hero: press to squish ---------------- */
const WORDS = ['squish!', 'boop!', 'so soft', 'again!', 'squeee', 'pop!'];
let wi = 0;
function popWord(x, y) {
  const p = document.createElement('span'); p.className = 'pop'; p.textContent = WORDS[wi++ % WORDS.length];
  p.style.left = x + 'px'; p.style.top = (y - 20) + 'px'; document.body.appendChild(p); setTimeout(() => p.remove(), 1000);
}
$$('[data-squish]').forEach(b => b.addEventListener('click', e => {
  b.classList.remove('is-squish'); void b.offsetWidth; b.classList.add('is-squish');
  const r = b.getBoundingClientRect(); popWord(e.clientX || r.left + r.width / 2, e.clientY || r.top);
}));

/* ---------------- bestsellers ---------------- */
const BLURB = {
  'bopzi-strawberry': 'Our No.1 for a reason. Giant, ultra-soft and slow to rise, it is the one every kid asks for first.',
  'needoh-nice-cube': 'The cult-favourite squish cube. Squeeze it, press it, watch it slowly bounce back.',
  'bopzi-cheese': 'A jumbo cheese block that squishes flat and puffs back up. Pure lunch-break fun.',
  'mt-classic32': 'The set that started it all. 32 magnetic tiles for endless castles, rockets and houses.'
};
const F = { brand: 'all', age: 0, show: 9 };
let favs = new Set(JSON.parse(localStorage.getItem('bopzi-v4-favs') || '[]'));
const TABS = [{ k: 'all', l: 'All toys' }, { k: 'BOPZI', l: 'BOPZI', i: 'bopzi-strawberry' }, { k: 'NeeDoh', l: 'NeeDoh', i: 'needoh-nice-cube' }, { k: 'MAGNA-TILES', l: 'MAGNA‑TILES', i: 'mt-classic32' }];
function renderTabs() {
  const byAge = P.filter(p => !F.age || p.ages.includes(F.age));
  $('#brandTabs').innerHTML = TABS.map(t => `<button class="tab${F.brand === t.k ? ' is-on' : ''}" data-seg="${t.k}" role="tab" aria-selected="${F.brand === t.k}" style="--t:${t.i ? TINT[t.k][0] : '#fff'}">${t.i ? `<img src="${img(t.i)}" alt="">` : '<span class="tab__all"><svg><use href="#i-grid"/></svg></span>'}${t.l}<sup>${t.k === 'all' ? byAge.length : byAge.filter(p => p.brand === t.k).length}</sup></button>`).join('');
}
function cardHTML(p, i, hero) {
  const [t, c] = TINT[p.brand];
  const save = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
  return `<article class="pcard${hero ? ' pcard--hero' : ''}" style="--t:${t};--c:${c}">
    <div class="pcard__media">
      <span class="pcard__rank">#${i + 1}</span>
      ${p.badge ? `<span class="pcard__badge pcard__badge--${p.badge[0]}">${p.badge[1]}</span>` : ''}
      <button class="fav${favs.has(p.id) ? ' is-on' : ''}" data-fav="${p.id}" aria-label="Save ${p.name}"><svg><use href="#i-heart"/></svg></button>
      <img src="${img(p.id)}" alt="${p.name}" loading="lazy">
      ${hero ? '<span class="pcard__ribbon">In stock · ships today</span>' : `<span class="pcard__age">Ages ${Math.min(...p.ages)}+</span>`}
    </div>
    <div class="pcard__body">
      <div class="pcard__meta"><b>${brandLbl(p.brand)}</b>${p.rating ? `<span><span class="stars">★</span>${p.rating} (${p.reviews.toLocaleString()})</span>` : '<span>New this season</span>'}</div>
      <h3 class="pcard__name">${short(p.name)}</h3>
      ${hero ? `<p class="pcard__blurb">${BLURB[p.id] || `A ${brandLbl(p.brand)} favourite, picked by parents and loved by kids. Ships today.`}</p>` : ''}
      <div class="pcard__buy">
        <div class="pcard__price"><b>${fmt(p.price)}</b>${p.was ? `<s>${fmt(p.was)}</s><i>−${save}%</i>` : ''}</div>
        <button class="pcard__add" data-add="${p.id}" aria-label="Add ${p.name} to bag"><span>Add to bag</span><svg><use href="#i-plus"/></svg></button>
      </div>
    </div>
  </article>`;
}
const filtered = () => P.filter(p => (F.brand === 'all' || p.brand === F.brand) && (!F.age || p.ages.includes(F.age)));
function renderGrid() {
  const list = filtered();
  $('#grid').innerHTML = list.length ? list.slice(0, F.show).map((p, i) => cardHTML(p, i, i === 0)).join('') : '<p class="empty">No toys match that filter yet. Try another age.</p>';
  $('#moreBtn').hidden = list.length <= F.show;
  $('#shopCount').textContent = `Showing ${Math.min(F.show, list.length)} of ${list.length} toys`;
  renderTabs();
}
function setBrand(b) { F.brand = b; F.show = 9; renderGrid(); }
$('#brandTabs').addEventListener('click', e => { const b = e.target.closest('[data-seg]'); if (b) setBrand(b.dataset.seg); });
$('#ageChips').addEventListener('click', e => {
  const b = e.target.closest('[data-age]'); if (!b) return;
  F.age = +b.dataset.age; F.show = 9; $$('#ageChips button').forEach(x => x.classList.toggle('is-on', x === b)); renderGrid();
});
$('#moreBtn').addEventListener('click', () => { F.show += 6; renderGrid(); });
document.addEventListener('click', e => { const a = e.target.closest('[data-brand]'); if (a) { closeMenu(); setBrand(a.dataset.brand); } });
$('#grid').addEventListener('click', e => {
  const f = e.target.closest('[data-fav]'); if (!f) return;
  const id = f.dataset.fav; favs.has(id) ? favs.delete(id) : favs.add(id);
  f.classList.toggle('is-on'); localStorage.setItem('bopzi-v4-favs', JSON.stringify([...favs]));
  toast(favs.has(id) ? '♥ Saved to your wishlist' : 'Removed from your wishlist');
});

/* ---------------- brand switcher ---------------- */
const BR = [
  { k: 'BOPZI', w: 'BOPZI', em: 'Squishies', kick: 'Our own brand', tag: 'Jumbo slow-rise squishies', t: '#FFE6F0', c: '#E3237D', desc: 'Jumbo, slow-rise and glitter-packed. Designed by us, squeezed by kids everywhere.', imgs: ['bopzi-strawberry', 'bopzi-cheese', 'bopzi-ghost-bow'], rail: ['bopzi-peach', 'bopzi-dumpling-jumbo', 'bopzi-glitter-coin'] },
  { k: 'NeeDoh', w: 'NeeDoh', em: 'Fidgets', kick: 'The fidget legend', tag: 'Squeezy, calming fidgets', t: '#DFF5F6', c: '#0E8E95', desc: 'Groovy, squeezy fidgets for busy hands and calm-down corners. Loved by kids and grown-ups.', imgs: ['needoh-nice-cube', 'needoh-color-change', 'needoh-gummy-bear'], rail: ['needoh-nice-ice-baby', 'needoh-gumdrop', 'needoh-nice-cream-cone'] },
  { k: 'MAGNA-TILES', w: 'MAGNA‑TILES®', em: 'Building', kick: 'STEM building', tag: 'Magnetic building sets', t: '#EFE6FB', c: '#7A35B5', desc: 'Magnetic tiles that click into castles, racers and reefs. Hours of screen-free building.', imgs: ['mt-classic32', 'mt-coral-reef', 'mt-castle25'], rail: ['mt-rail-racers', 'mt-space', 'mt-cubes'] }
];
const bTabs = $('#bswTabs'), bStage = $('#bswStage');
bTabs.innerHTML = BR.map((b, i) => `<button class="bsw__tab" role="tab" data-b="${i}" style="--t:${b.t};--c:${b.c}"><img src="${img(b.imgs[0])}" alt=""><div><b>${b.w}</b><small>${b.tag}</small></div><span>0${i + 1}</span><i></i></button>`).join('') +
  `<div class="bsw__more"><b>Can't decide?</b><p>Answer three quick questions and we'll pick the perfect toy.</p><a href="#finder">Try the gift finder <svg><use href="#i-arrow"/></svg></a></div>`;
bStage.innerHTML = BR.map(b => {
  const list = P.filter(p => p.brand === b.k);
  const from = Math.min(...list.map(p => p.price)), age = Math.min(...list.flatMap(p => p.ages));
  return `<article class="bsw__panel" style="--c:${b.c};--t:${b.t}">
    <div class="bsw__copy">
      <span class="bsw__kick">${b.kick}</span>
      <h3 class="bsw__word${b.w.length > 8 ? ' bsw__word--long' : ''}">${b.w}<em>${b.em}</em></h3>
      <p>${b.desc}</p>
      <ul class="bsw__facts"><li><b>${list.length}</b><small>${b.k === 'MAGNA-TILES' ? 'sets' : 'toys'}</small></li><li><b>${fmt(from)}</b><small>starting at</small></li><li><b>${age}+</b><small>ages</small></li></ul>
      <a href="#shop" class="btn bsw__cta" data-brand="${b.k}">Shop ${b.k === 'MAGNA-TILES' ? 'MAGNA‑TILES' : b.w} <svg><use href="#i-arrow"/></svg></a>
    </div>
    <div class="bsw__art"><i class="brush"></i>${b.imgs.map((id, k) => `<div class="bsw__img bsw__img--${k + 1}"><img src="${img(id)}" alt="" loading="lazy"></div>`).join('')}</div>
    <div class="bsw__rail">${b.rail.map(id => { const p = byId(id); return `<div class="bsw__mini"><img src="${img(id)}" alt=""><div><b>${short(p.name)}</b><span>${fmt(p.price)}</span></div><button data-add="${id}" aria-label="Add ${p.name} to bag"><svg><use href="#i-plus"/></svg></button></div>`; }).join('')}</div>
  </article>`;
}).join('');
let bi = 0, bTimer;
function showBrand(i) {
  bi = (i + BR.length) % BR.length;
  $$('.bsw__tab', bTabs).forEach((t, k) => { t.classList.remove('is-on'); void t.offsetWidth; t.classList.toggle('is-on', k === bi); t.setAttribute('aria-selected', k === bi); });
  $$('.bsw__panel', bStage).forEach((p, k) => p.classList.toggle('is-on', k === bi));
  bStage.style.setProperty('--st', BR[bi].t);
  clearTimeout(bTimer); bTimer = setTimeout(() => showBrand(bi + 1), 7000);
}
bTabs.addEventListener('click', e => { const t = e.target.closest('[data-b]'); if (t) showBrand(+t.dataset.b); });
showBrand(0);

/* ---------------- gift finder ---------------- */
const Q = { age: null, type: null, budget: null };
const KEYS = ['age', 'type', 'budget'];
const BUBBLE = ['Tell me about them!', 'Ooh, great age!', 'Love that.', 'These are perfect 🎁'];
const AGE_LBL = { 3: '3–4', 5: '5–7', 8: '8–12', 13: '13+' };
const TYPE_LBL = { squish: 'squishing', fidget: 'fidgeting', build: 'building' };
const TYPE_BRAND = { squish: 'BOPZI', fidget: 'NeeDoh', build: 'MAGNA-TILES' };
let gs = 0;
const inBudget = p => Q.budget == null || Q.budget === 999 || (Q.budget === 20 ? p.price < 20 : p.price <= 40);
function picks() {
  const base = P.filter(p => (!Q.type || TYPE[p.brand] === Q.type));
  let m = base.filter(p => (!Q.age || p.ages.includes(Q.age)) && inBudget(p));
  if (m.length < 3) m = m.concat(base.filter(p => (!Q.age || p.ages.includes(Q.age)) && !m.includes(p)).sort((a, b) => a.price - b.price));
  if (m.length < 3) m = m.concat(base.filter(p => !m.includes(p)));
  const exact = m.filter(p => inBudget(p) && (!Q.age || p.ages.includes(Q.age))).sort((a, b) => rank(b) - rank(a));
  return exact.concat(m.filter(p => !exact.includes(p))).slice(0, 3);
}
function renderStack() {
  const ps = gs === 0 && !Q.age ? ['bopzi-strawberry', 'needoh-nice-cube', 'mt-classic32'].map(byId) : picks();
  $('#gfStack').innerHTML = ps.map(p => `<div class="gf__card" style="--t:${TINT[p.brand][0]}"><img src="${img(p.id)}" alt=""><b>${short(p.name)}</b></div>`).join('');
  $('#gfBubble').textContent = BUBBLE[gs];
}
function goStep(s) {
  gs = s;
  $$('.gf__step').forEach(el => el.classList.toggle('is-on', +el.dataset.step === s));
  $$('#gfProg span').forEach((el, k) => { el.classList.toggle('is-on', k === s); el.classList.toggle('is-done', k < s); });
  $('#gfLine').style.width = (s / 3 * 100) + '%';
  $('#gfBack').hidden = s === 0 || s === 3;
  if (s === 3) {
    const ps = picks();
    $('#resTitle').textContent = `Top picks for ages ${AGE_LBL[Q.age]} who love ${TYPE_LBL[Q.type]}`;
    $('#res').innerHTML = ps.map(p => `<div class="gr" style="--t:${TINT[p.brand][0]}"><div class="gr__img"><img src="${img(p.id)}" alt=""></div><b>${short(p.name)}</b><div class="gr__row"><span>${fmt(p.price)}</span><button data-add="${p.id}" aria-label="Add ${p.name} to bag"><svg><use href="#i-plus"/></svg></button></div></div>`).join('');
    $('#gfAll').dataset.ids = ps.map(p => p.id).join(',');
  }
  renderStack();
}
$$('.gf__step:not(.gf__step--res)').forEach(step => step.addEventListener('click', e => {
  const b = e.target.closest('[data-v]'); if (!b) return;
  const s = +step.dataset.step, v = b.dataset.v;
  Q[KEYS[s]] = isNaN(+v) ? v : +v;
  $$('[data-v]', step).forEach(x => x.classList.toggle('is-on', x === b));
  renderStack();
  setTimeout(() => goStep(s + 1), 320);
}));
$('#gfBack').addEventListener('click', () => goStep(Math.max(0, gs - 1)));
$('#gfReset').addEventListener('click', () => { Q.age = Q.type = Q.budget = null; $$('.gf [data-v]').forEach(x => x.classList.remove('is-on')); goStep(0); });
$('#gfAll').addEventListener('click', e => { e.currentTarget.dataset.ids.split(',').forEach(id => addLine(id)); save(); renderCart(); bump(); openCart(); toast('🎁 All 3 picks added to your bag'); });
goStep(0);

/* ---------------- squish pack builder ---------------- */
const BZ = P.filter(p => p.brand === 'BOPZI');
const PRESET = { duo: ['bopzi-peach', 'bopzi-peanut'], trio: ['bopzi-strawberry', 'bopzi-cheese', 'bopzi-ghost-bow'], squad: ['bopzi-dumpling-jumbo', 'bopzi-gold-coin', 'bopzi-glitter-coin', 'bopzi-strawberry', 'bopzi-cheese'] };
let pack = [];
const packRate = n => n >= 5 ? .2 : n >= 3 ? .15 : n >= 2 ? .1 : 0;
const MSG = ['Pick 2 squishies to unlock 10% off', 'Add 1 more to unlock 10% off', '10% off unlocked! Add 1 more for 15%', '15% off unlocked! Add 2 more for 20%', 'So close! Add 1 more for 20% off', '🎉 Max savings: 20% off your pack'];
function renderPack() {
  const n = pack.length, sum = pack.reduce((s, id) => s + byId(id).price, 0), r = packRate(n);
  $('#pkSlots').innerHTML = Array.from({ length: 5 }, (_, k) => pack[k]
    ? `<div class="slot is-full"><img src="${img(pack[k])}" alt=""><button data-unslot="${k}" aria-label="Remove"><svg><use href="#i-x"/></svg></button></div>`
    : `<div class="slot"><svg><use href="#i-plus"/></svg></div>`).join('');
  $('#pkCount').textContent = `${n} of 5 picked`;
  $('#pkLine').style.width = (n / 5 * 100) + '%';
  $$('.pk__tiers span').forEach(s => s.classList.toggle('is-hit', n >= +s.dataset.n));
  $('#pkMsg').textContent = MSG[n];
  $('#pkNow').textContent = fmt(sum * (1 - r));
  $('#pkWas').textContent = r ? fmt(sum) : '';
  const sv = $('#pkSave'); sv.hidden = !r; sv.textContent = `You save ${fmt(sum * r)}`;
  $('#pkAdd').disabled = !n;
  $('#pkPick').innerHTML = BZ.map(p => { const c = pack.filter(x => x === p.id).length; return `<button class="pki${c ? ' is-on' : ''}" data-pick="${p.id}">
    ${c ? `<span class="pki__n">×${c}</span>` : ''}<div class="pki__img"><img src="${img(p.id)}" alt="" loading="lazy"></div>
    <b>${short(p.name).replace('Jumbo ', '').replace(' Squishy', '')}</b>
    <div class="pki__row"><span>${fmt(p.price)}<s>${fmt(p.was)}</s></span><i><svg><use href="#i-plus"/></svg></i></div></button>`; }).join('');
}
$('#pkPick').addEventListener('click', e => {
  const b = e.target.closest('[data-pick]'); if (!b) return;
  if (pack.length >= 5) { toast('Your pack is full. Add it to your bag!'); return; }
  pack.push(b.dataset.pick); renderPack();
});
$('#pkSlots').addEventListener('click', e => { const b = e.target.closest('[data-unslot]'); if (b) { pack.splice(+b.dataset.unslot, 1); renderPack(); } });
$('#pkClear').addEventListener('click', () => { pack = []; renderPack(); });
$$('[data-preset]').forEach(b => b.addEventListener('click', () => { pack = PRESET[b.dataset.preset].slice(); renderPack(); }));
$('#pkAdd').addEventListener('click', () => {
  const n = pack.length; pack.forEach(id => addLine(id)); pack = [];
  save(); renderCart(); renderPack(); bump(); openCart();
  toast(n >= 2 ? `🎉 Pack added, ${Math.round(packRate(n) * 100)}% off applied` : '✓ Added to your bag');
});

/* ---------------- why: scroll-lit manifesto ---------------- */
const mf = $('#manifesto');
[...mf.childNodes].forEach(n => {
  if (n.nodeType !== 3) return;
  const frag = document.createDocumentFragment();
  n.textContent.split(/(\s+)/).forEach(w => {
    if (!w) return;
    if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
    const s = document.createElement('span'); s.className = 'w' + (/squeezed|collect/.test(w) ? ' is-hl' : ''); s.textContent = w; frag.appendChild(s);
  });
  n.replaceWith(frag);
});
const mWords = $$('.w', mf);
function litWords() {
  const r = mf.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, (innerHeight * .9 - r.top) / (r.height + innerHeight * .35)));
  const k = Math.round(p * mWords.length);
  mWords.forEach((w, i) => w.classList.toggle('is-lit', i < k));
}
addEventListener('scroll', litWords, { passive: true }); litWords();

/* ---------------- reviews slider ---------------- */
const REV = [
  { t: 'My son took the Jumbo Cheese to school and now the whole class wants one. It is ridiculously soft.', n: 'Danielle R.', loc: 'Ohio', id: 'bopzi-cheese' },
  { t: 'My twins built a whole ocean on the coffee table. Strong magnets, and it arrived in two days.', n: 'Marcus T.', loc: 'Texas', id: 'mt-coral-reef' },
  { t: 'The Nice Cube is her go-to when she feels overwhelmed. Checkout with Apple Pay took seconds.', n: 'Priya S.', loc: 'New Jersey', id: 'needoh-nice-cube' },
  { t: 'Bought four for my nieces. The strawberry is unbelievably squishy. Best stocking stuffers ever.', n: 'Kayla L.', loc: 'Florida', id: 'bopzi-strawberry' },
  { t: 'The ghost with the bow is the cutest thing. It rises so slowly, my daughter just sits and watches.', n: 'Jen M.', loc: 'Oregon', id: 'bopzi-ghost-bow' },
  { t: 'Classic 32 was the best gift this year. Our 4-year-old builds something new every single morning.', n: 'Omar K.', loc: 'Illinois', id: 'mt-classic32' },
  { t: 'I built a Trio pack and the discount just showed up in the bag. Easy, and shipping was quick.', n: 'Lauren B.', loc: 'Georgia', id: 'bopzi-dumpling-jumbo' },
  { t: 'The Color Change NeeDoh is a hit with my 9-year-old. It survived a full week of non-stop squeezing.', n: 'Chris D.', loc: 'Arizona', id: 'needoh-color-change' }
];
const track = $('#revTrack');
track.innerHTML = REV.map(r => { const p = byId(r.id), [t, c] = TINT[p.brand]; return `<article class="rv" style="--t:${t};--c:${c}">
  <div class="rv__top"><img src="${img(p.id)}" alt=""><div><small>${brandLbl(p.brand)}</small><b>${short(p.name)}</b></div><span class="stars">★★★★★</span></div>
  <q>${r.t}</q>
  <footer><span class="rv__av">${r.n[0]}</span><div><b>${r.n}</b><small><svg><use href="#i-check"/></svg>Verified buyer · ${r.loc}</small></div></footer>
</article>`; }).join('');
let ri = 0, rTimer;
const perView = () => innerWidth <= 760 ? 1 : 2;
const maxRi = () => REV.length - perView();
function showRev(i) {
  const m = maxRi(); ri = i > m ? 0 : i < 0 ? m : i;
  const card = track.children[0], gap = parseFloat(getComputedStyle(track).gap) || 0;
  track.style.transform = `translateX(${-ri * (card.offsetWidth + gap)}px)`;
  $('#revCount').textContent = `${String(ri + 1).padStart(2, '0')} / ${String(REV.length).padStart(2, '0')}`;
  $('#revDots').innerHTML = Array.from({ length: m + 1 }, (_, k) => `<button data-rv="${k}" class="${k === ri ? 'is-on' : ''}" aria-label="Review ${k + 1}"></button>`).join('');
  clearTimeout(rTimer); rTimer = setTimeout(() => showRev(ri + 1), 5500);
}
$('#revPrev').addEventListener('click', () => showRev(ri - 1));
$('#revNext').addEventListener('click', () => showRev(ri + 1));
$('#revDots').addEventListener('click', e => { const d = e.target.closest('[data-rv]'); if (d) showRev(+d.dataset.rv); });
addEventListener('resize', () => showRev(Math.min(ri, maxRi())));
showRev(0);

/* ---------------- FAQ accordion ---------------- */
$$('.qa__q').forEach(q => q.addEventListener('click', () => {
  const it = q.parentElement, open = !it.classList.contains('is-open');
  $$('.qa').forEach(x => { x.classList.remove('is-open'); $('.qa__q', x).setAttribute('aria-expanded', 'false'); });
  if (open) { it.classList.add('is-open'); q.setAttribute('aria-expanded', 'true'); }
}));

/* ---------------- forms ---------------- */
$$('[data-form]').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  const em = $('input', f);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim())) { em.focus(); toast('Please enter a valid email address'); return; }
  f.hidden = true; f.nextElementSibling.hidden = false; sessionStorage.setItem('bopzi-v4-nudge', '1');
}));

/* ---------------- soft email nudge ---------------- */
const nudge = $('#nudge');
let nudged = sessionStorage.getItem('bopzi-v4-nudge');
function showNudge() { if (nudged || cartEl.classList.contains('is-open')) return; nudged = '1'; sessionStorage.setItem('bopzi-v4-nudge', '1'); nudge.hidden = false; }
setTimeout(showNudge, 20000);
addEventListener('scroll', () => { if (!nudged && scrollY > document.body.scrollHeight * .55) showNudge(); }, { passive: true });
$('[data-nudge-x]').addEventListener('click', () => { nudge.hidden = true; });

/* ---------------- cart ---------------- */
let cart = JSON.parse(localStorage.getItem('bopzi-v4-cart') || '[]').filter(l => byId(l.id));
const save = () => localStorage.setItem('bopzi-v4-cart', JSON.stringify(cart));
const sub = () => cart.reduce((s, l) => s + byId(l.id).price * l.q, 0);
const cartEl = $('#cart'), scrim = $('#scrim');
function bump() { const c = $('#cartCount'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
function addLine(id) { const l = cart.find(x => x.id === id); l ? l.q++ : cart.push({ id, q: 1 }); }
function add(id, btn) {
  const l = cart.find(x => x.id === id); l ? l.q++ : cart.push({ id, q: 1 });
  save(); renderCart(); bump();
  if (btn && btn.classList.contains('pcard__add')) { btn.classList.add('is-added'); setTimeout(() => btn.classList.remove('is-added'), 1200); }
  toast(`✓ ${short(byId(id).name)} added to your bag`);
}
function packInfo() {
  const units = cart.filter(l => byId(l.id).brand === 'BOPZI').reduce((s, l) => s + l.q, 0);
  const val = cart.filter(l => byId(l.id).brand === 'BOPZI').reduce((s, l) => s + byId(l.id).price * l.q, 0);
  const rate = units >= 5 ? .2 : units >= 3 ? .15 : units >= 2 ? .1 : 0;
  const next = units >= 5 ? null : units >= 3 ? [5 - units, '20%'] : units >= 2 ? [3 - units, '15%'] : units === 1 ? [1, '10%'] : null;
  return { units, disc: val * rate, rate, next };
}
function renderCart() {
  const n = cart.reduce((s, l) => s + l.q, 0), pk = packInfo(), total = sub() - pk.disc;
  $('#cartCount').textContent = n; $('#cartN').textContent = `(${n})`;
  $('#mbarCount').hidden = !n; $('#mbarCount').textContent = n;
  const d = $('#cartDisc'); d.hidden = !pk.disc; $('b', d).textContent = '−' + fmt(pk.disc); $('#cartDiscLbl').textContent = `Squish Pack savings (${Math.round(pk.rate * 100)}%)`;
  $('#packHint').innerHTML = pk.next ? `<i>+${pk.next[0]}</i>Add ${pk.next[0]} more BOPZI ${pk.next[0] > 1 ? 'squishies' : 'squishy'} to unlock ${pk.next[1]} off` : '';
  $('#cartItems').innerHTML = cart.map(l => { const p = byId(l.id); return `
    <div class="ci" style="--t:${TINT[p.brand][0]}">
      <img src="${img(p.id)}" alt="">
      <div><b>${p.name}</b><p class="ci__price">${fmt(p.price * l.q)}</p>
        <div class="qty"><button data-q="-1" data-id="${p.id}" aria-label="Less"><svg><use href="#i-minus"/></svg></button><span>${l.q}</span><button data-q="1" data-id="${p.id}" aria-label="More"><svg><use href="#i-plus"/></svg></button></div></div>
      <button class="ci__rm" data-rm="${p.id}" aria-label="Remove ${p.name}"><svg><use href="#i-x"/></svg></button>
    </div>`; }).join('');
  $('#cartEmpty').hidden = !!cart.length;
  $('#cartSub').textContent = fmt(total);
  const ship = $('.ship'); ship.classList.toggle('is-free', total >= FREE_SHIP);
  $('#shipMsg').innerHTML = total >= FREE_SHIP ? '🎉 Nice! You unlocked <b>free shipping</b>' : `You're <b>${fmt(FREE_SHIP - total)}</b> away from free shipping`;
  $('#shipBar').style.width = Math.min(100, total / FREE_SHIP * 100) + '%';
  const inCart = new Set(cart.map(l => l.id));
  const pool = pk.next ? ['bopzi-glitter-coin', 'bopzi-gold-coin', 'bopzi-peach', 'bopzi-peanut', 'mt-cars', 'needoh-nice-ice-baby'] : ['mt-cars', 'needoh-nice-ice-baby', 'mt-cubes', 'bopzi-glitter-coin', 'mt-bin', 'bopzi-gold-coin'];
  const ups = pool.map(byId).filter(p => !inCart.has(p.id)).slice(0, 3);
  $('#upsRow').innerHTML = ups.map(p => `<div class="up" style="--t:${TINT[p.brand][0]}"><img src="${img(p.id)}" alt=""><b>${short(p.name)}</b><span>${fmt(p.price)}</span><button data-add="${p.id}">+ Add</button></div>`).join('');
  $('#checkout').disabled = !cart.length;
}
$('#cartItems').addEventListener('click', e => {
  const q = e.target.closest('[data-q]'), r = e.target.closest('[data-rm]');
  if (q) { const l = cart.find(x => x.id === q.dataset.id); l.q += +q.dataset.q; if (l.q < 1) cart = cart.filter(x => x !== l); }
  if (r) cart = cart.filter(x => x.id !== r.dataset.rm);
  if (q || r) { save(); renderCart(); }
});
document.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) { e.preventDefault(); add(b.dataset.add, b); } });
function openCart() { cartEl.classList.add('is-open'); scrim.classList.add('is-on'); cartEl.setAttribute('aria-hidden', 'false'); nudge.hidden = true; }
function closeCart() { cartEl.classList.remove('is-open'); scrim.classList.remove('is-on'); cartEl.setAttribute('aria-hidden', 'true'); }
$$('[data-open-cart]').forEach(b => b.addEventListener('click', openCart));
$$('[data-close-cart]').forEach(b => b.addEventListener('click', closeCart));
scrim.addEventListener('click', closeCart);
$('#checkout').addEventListener('click', () => toast('🔒 Continues to secure Shopify checkout'));

/* ---------------- menu ---------------- */
const menu = $('#menu');
function closeMenu() { menu.classList.remove('is-open'); menu.setAttribute('aria-hidden', 'true'); }
$('#menuBtn').addEventListener('click', () => { menu.classList.add('is-open'); menu.setAttribute('aria-hidden', 'false'); });
$$('[data-close-menu], .menu__link').forEach(b => b.addEventListener('click', closeMenu));
menu.addEventListener('click', e => { if (e.target === menu) closeMenu(); });

/* ---------------- search ---------------- */
const srch = $('#search'), sIn = $('#searchIn');
function renderSearch(q) {
  const hits = (q ? P.filter(p => p.name.toLowerCase().includes(q.toLowerCase())) : P.filter(p => p.badge && p.badge[0] === 'best').concat(P.slice(4, 9))).slice(0, 8);
  $('#searchRes').innerHTML = hits.length ? hits.map(p => `<button class="sr" data-add="${p.id}" style="--t:${TINT[p.brand][0]}"><img src="${img(p.id)}" alt=""><span><b>${short(p.name)}</b><small>${fmt(p.price)} · tap to add</small></span></button>`).join('') : '<p>No toys found. Try "squishy" or "castle".</p>';
}
$('#searchBtn').addEventListener('click', () => { srch.classList.add('is-open'); srch.setAttribute('aria-hidden', 'false'); renderSearch(''); setTimeout(() => sIn.focus(), 200); });
$('[data-close-search]').addEventListener('click', () => { srch.classList.remove('is-open'); srch.setAttribute('aria-hidden', 'true'); });
srch.addEventListener('click', e => { if (e.target === srch) srch.classList.remove('is-open'); });
sIn.addEventListener('input', () => renderSearch(sIn.value.trim()));
addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); closeMenu(); srch.classList.remove('is-open'); } });

/* ---------------- mobile bar state ---------------- */
const mLinks = $$('.mbar a');
const secs = ['#top', '#shop', '#finder'].map(s => s === '#top' ? $('#hero') : $(s));
addEventListener('scroll', () => {
  let k = 0; secs.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .4) k = i; });
  mLinks.forEach((a, i) => a.classList.toggle('is-on', i === k));
}, { passive: true });


/* ---------------- reveal ---------------- */
$$('.trust__list, .best__head, .bgrid, .brands .head, .bsw, .gf, .packs .head, .pk, .why__bento, .love__sum, .love__view, .help__side, .faq, .club__card, .ftr__help, .ftr__main').forEach(el => el.classList.add('reveal'));
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .12 });
$$('.reveal').forEach(el => io.observe(el));
$$('.swash').forEach(el => io.observe(el));

/* ---------------- init ---------------- */
renderGrid(); renderPack(); renderCart();
})();
