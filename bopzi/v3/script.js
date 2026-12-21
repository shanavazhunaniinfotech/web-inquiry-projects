/* ==========================================================
   BOPZI homepage, concept 3 (prototype logic)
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
  { id: 'bopzi-cheese', brand: 'BOPZI', name: 'BOPZI Jumbo Cheese Squishy', price: 13.74, was: 24.99, ages: A, badge: ['sale', 'Sale'] },
  { id: 'bopzi-strawberry', brand: 'BOPZI', name: 'BOPZI Jumbo Strawberry Squishy', price: 13.74, was: 24.99, ages: A, rating: 4.5, reviews: 6, badge: ['sale', 'Sale'] },
  { id: 'bopzi-dumpling-jumbo', brand: 'BOPZI', name: 'BOPZI Jumbo Glitter Dumpling Squishy', price: 13.74, was: 24.99, ages: A, rating: 5, reviews: 3, badge: ['best', 'Bestseller'] },
  { id: 'bopzi-ghost-bow', brand: 'BOPZI', name: 'BOPZI Jumbo Ghost Squishy with Bow', price: 13.74, was: 24.99, ages: A, badge: ['new', 'New'] },
  { id: 'bopzi-peach', brand: 'BOPZI', name: 'BOPZI Jumbo Peach Squishy', price: 13.74, was: 24.99, ages: A, rating: 4, reviews: 5 },
  { id: 'bopzi-peanut', brand: 'BOPZI', name: 'BOPZI Jumbo Peanut Squishy', price: 13.74, was: 24.99, ages: A, rating: 5, reviews: 1 },
  { id: 'bopzi-gold-coin', brand: 'BOPZI', name: 'BOPZI Gold Coin Slow-Rising Squishy', price: 13.74, was: 24.99, ages: A },
  { id: 'bopzi-glitter-coin', brand: 'BOPZI', name: 'BOPZI Golden Glitter Coin Squishy', price: 13.74, was: 24.99, ages: A, badge: ['new', 'New'] },
  { id: 'needoh-nice-cube', brand: 'NeeDoh', name: 'NeeDoh Nice Cube Squish Toy', price: 29.90, ages: A, rating: 4.6, reviews: 3213, badge: ['best', 'Bestseller'] },
  { id: 'needoh-color-change', brand: 'NeeDoh', name: 'NeeDoh Color Change Fidget Toy', price: 33.90, ages: [5, 8, 13], rating: 4.7, reviews: 4477 },
  { id: 'needoh-nice-ice-baby', brand: 'NeeDoh', name: 'NeeDoh Nice Ice Baby Mini Cube', price: 16.99, ages: [5, 8, 13], rating: 4.3, reviews: 1277 },
  { id: 'needoh-gumdrop', brand: 'NeeDoh', name: 'NeeDoh Gumdrop Sensory Toy', price: 29.99, ages: [3, 5, 8], rating: 4.3, reviews: 589 },
  { id: 'needoh-gummy-bear', brand: 'NeeDoh', name: 'NeeDoh Gummy Bear Jumbo Squishy', price: 34.99, ages: [3, 5, 8], rating: 4.4, reviews: 129 },
  { id: 'needoh-nice-cream-cone', brand: 'NeeDoh', name: 'NeeDoh Nice Cream Cone', price: 32.90, was: 42.90, ages: [5, 8, 13], rating: 4.5, reviews: 360, badge: ['sale', 'Sale'] },
  { id: 'needoh-teenie-cool-cats', brand: 'NeeDoh', name: 'NeeDoh Teenie Cool Cats, 3 Pack', price: 39.99, ages: [5, 8, 13], rating: 4.6, reviews: 509 },
  { id: 'needoh-nice-ice-baby-4pk', brand: 'NeeDoh', name: 'NeeDoh Nice Ice Baby, 4 Pack', price: 41.99, ages: [8, 13], rating: 4.6, reviews: 2895 },
  { id: 'mt-coral-reef', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Coral Reef 25-Piece Set', price: 27.99, was: 39.99, ages: [3, 5, 8], rating: 4.9, reviews: 69, badge: ['sale', 'Sale'] },
  { id: 'mt-rail-racers', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Rail Racers 33-Piece Set', price: 34.97, was: 39.98, ages: [5, 8], rating: 4.7, reviews: 216 },
  { id: 'mt-classic32', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Classic 32-Piece Set', price: 49.99, ages: [3, 5], rating: 4.9, reviews: 1021, badge: ['best', 'Bestseller'] },
  { id: 'mt-combo62', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Combo 62-Piece Set', price: 49.99, ages: [3, 5, 8], rating: 4.8, reviews: 63 },
  { id: 'mt-travel', brand: 'MAGNA-TILES', name: 'MAGNA-TILES microMAGS Travel Set', price: 19.97, ages: [5, 8, 13], rating: 4.8, reviews: 388 },
  { id: 'mt-castle25', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Castle 25-Piece Set', price: 39.99, ages: [3, 5, 8], rating: 4.8, reviews: 99 },
  { id: 'mt-space', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Space 32-Piece Set', price: 49.99, ages: [5, 8], rating: 4.8, reviews: 412 },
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

/* ---------------- announcement ---------------- */
const MSGS = ['Free US shipping on orders over $49', 'Order by 2pm ET and it ships today', 'Easy 30-day returns on every toy', 'Shop Pay, Apple Pay & Google Pay accepted'];
let mi = 0; const at = $('#anncText');
const rot = d => { mi = (mi + d + MSGS.length) % MSGS.length; at.classList.add('is-out'); setTimeout(() => { at.textContent = MSGS[mi]; at.classList.remove('is-out'); }, 280); };
let aT = setInterval(() => rot(1), 4500);
$$('[data-annc]').forEach(b => b.addEventListener('click', () => { clearInterval(aT); rot(+b.dataset.annc); aT = setInterval(() => rot(1), 4500); }));

const hdr = $('.hdr');
addEventListener('scroll', () => hdr.classList.toggle('is-scrolled', scrollY > 20), { passive: true });

/* ---------------- toast ---------------- */
let tT;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('is-on'); clearTimeout(tT); tT = setTimeout(() => t.classList.remove('is-on'), 2300); }
$$('[data-toast]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); toast(b.dataset.toast); }));

/* ---------------- brand accordion ---------------- */
const accs = $$('.acc');
accs.forEach(a => {
  a.addEventListener('click', e => { if (a.classList.contains('is-open')) return; e.preventDefault(); accs.forEach(x => x.classList.toggle('is-open', x === a)); });
  a.addEventListener('mouseenter', () => { if (matchMedia('(hover:hover) and (min-width: 900px)').matches) accs.forEach(x => x.classList.toggle('is-open', x === a)); });
});

/* ---------------- bestsellers grid ---------------- */
const F = { brand: 'all', age: 0, all: false };
const favs = new Set(JSON.parse(localStorage.getItem('bopzi-v3-favs') || '[]'));
const TINT = { BOPZI: '#FFE6F1', NeeDoh: '#DDF4F5', 'MAGNA-TILES': '#EFE4FA' };
const ARRIVE = (() => { const d = new Date(); let n = 0; while (n < 3) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) n++; } return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }); })();
const stars = r => '★★★★★'.slice(0, Math.round(r)) + '☆☆☆☆☆'.slice(0, 5 - Math.round(r));
const short = n => n.replace(/^(BOPZI|NeeDoh|MAGNA-TILES)\s/, '');
function cardHTML(p, i) {
  return `<article class="card" style="--t:${TINT[p.brand]};animation-delay:${(i % 6) * 60}ms">
    <div class="card__media">
      ${p.badge ? `<span class="mono badge badge--${p.badge[0]}">${p.badge[1]}</span>` : ''}
      <button class="fav ${favs.has(p.id) ? 'is-on' : ''}" data-fav="${p.id}" aria-label="Save ${p.name}"><svg><use href="#i-heart"/></svg></button>
      <img src="${img(p.id)}" alt="${p.name}" loading="lazy">
      <button class="card__add" data-add="${p.id}" aria-label="Add ${p.name} to bag"><svg><use href="#i-plus"/></svg><span>Add to bag</span></button>
    </div>
    <div class="card__info">
      <div class="card__row"><h3>${short(p.name)}</h3><b class="mono">${fmt(p.price)}</b></div>
      <p class="card__sub">${p.brand}${p.was ? ` · <s>${fmt(p.was)}</s>` : ''}</p>
      ${p.rating ? `<p class="card__rate"><span class="stars">${stars(p.rating)}</span> ${p.rating} (${p.reviews.toLocaleString()})</p>` : '<p class="card__rate">✨ New arrival</p>'}
      <p class="mono card__ship"><svg><use href="#i-truck"/></svg>Arrives ${ARRIVE}</p>
    </div>
  </article>`;
}
function renderGrid() {
  let list = P.filter(p => (F.brand === 'all' || p.brand === F.brand) && (!F.age || p.ages.includes(F.age)));
  if (F.brand === 'all' && !F.age) {
    const by = b => list.filter(p => p.brand === b);
    const [a, b, c] = [by('BOPZI'), by('NeeDoh'), by('MAGNA-TILES')];
    list = []; for (let i = 0; i < 9; i++) [a[i], b[i], c[i]].forEach(x => x && list.push(x));
  }
  const shown = F.all ? list : list.slice(0, 6);
  $('#grid').innerHTML = shown.map(cardHTML).join('');
  $('#moreBtn').hidden = F.all || list.length <= 6;
  $('#bestCount').textContent = `Showing ${shown.length} of ${list.length} toys`;
  const chip = $('#ageChip');
  chip.hidden = !F.age;
  if (F.age) chip.innerHTML = `Showing toys for ${({ 3: 'ages 3–4', 5: 'ages 5–7', 8: 'ages 8–12', 13: '13 & up' })[F.age]} <button aria-label="Clear age filter">✕</button>`;
}
const ink = $('.tabs__ink');
function moveInk() { const on = $('.tabs .is-active'); if (on) { ink.style.left = on.offsetLeft + 'px'; ink.style.width = on.offsetWidth + 'px'; } }
function setBrand(b) {
  F.brand = b; F.all = false;
  $$('.tabs button').forEach(t => t.classList.toggle('is-active', t.dataset.tab === b));
  moveInk(); renderGrid();
}
addEventListener('resize', moveInk);
$$('.tabs button').forEach(t => t.addEventListener('click', () => setBrand(t.dataset.tab)));
$$('a[data-brand], button[data-brand]').forEach(a => a.addEventListener('click', () => { F.age = 0; setBrand(a.dataset.brand); if (a.tagName === 'BUTTON') $('#shop').scrollIntoView({ behavior: 'smooth' }); }));
$$('[data-age]').forEach(a => a.addEventListener('click', () => {
  if ($('#waysTrack').dataset.moved === '1') return;
  F.age = +a.dataset.age; setBrand('all');
  $('#shop').scrollIntoView({ behavior: 'smooth' });
}));
$('#ageChip').addEventListener('click', e => { if (e.target.closest('button')) { F.age = 0; renderGrid(); } });
$('#moreBtn').addEventListener('click', () => { F.all = true; renderGrid(); });
$('#grid').addEventListener('click', e => {
  const f = e.target.closest('[data-fav]'); if (!f) return;
  const id = f.dataset.fav;
  favs.has(id) ? favs.delete(id) : favs.add(id);
  f.classList.toggle('is-on', favs.has(id));
  localStorage.setItem('bopzi-v3-favs', JSON.stringify([...favs])); $('#favDot').hidden = !favs.size;
  toast(favs.has(id) ? '♥ Saved to your wishlist' : 'Removed from wishlist');
});
$$('[data-count]').forEach(e => { e.textContent = P.filter(p => p.ages.includes(+e.dataset.count)).length + ' toys'; });

/* ---------------- age carousel ---------------- */
const track = $('#waysTrack'), bar = $('#waysBar');
const upd = () => { const m = track.scrollWidth - track.clientWidth; bar.style.width = (m > 0 ? 18 + 82 * track.scrollLeft / m : 100) + '%'; };
track.addEventListener('scroll', upd, { passive: true }); upd();
$$('[data-ways]').forEach(b => b.addEventListener('click', () => track.scrollBy({ left: +b.dataset.ways * 360, behavior: 'smooth' })));
let down = false, sx = 0, sl = 0;
track.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; sx = e.clientX; sl = track.scrollLeft; track.dataset.moved = '0'; });
addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 6) { track.dataset.moved = '1'; track.classList.add('is-drag'); } track.scrollLeft = sl - dx; });
addEventListener('pointerup', () => { if (!down) return; down = false; track.classList.remove('is-drag'); setTimeout(() => { track.dataset.moved = '0'; }, 30); });

/* ---------------- countdown ---------------- */
(() => {
  const end = new Date(new Date().getFullYear(), 11, 31, 23, 59, 59);
  if (end < new Date()) end.setFullYear(end.getFullYear() + 1);
  const pad = n => String(n).padStart(2, '0');
  const tick = () => {
    let s = Math.max(0, Math.floor((end - new Date()) / 1000));
    const v = { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
    for (const k in v) $(`[data-cd="${k}"]`).textContent = pad(v[k]);
  };
  tick(); setInterval(tick, 1000);
})();

/* ---------------- forms ---------------- */
$$('[data-form]').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  const em = $('input', f);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim())) { em.focus(); toast('Please enter a valid email address'); return; }
  f.hidden = true; f.nextElementSibling.hidden = false;
}));

/* ---------------- bundle builder ---------------- */
const SQ = P.filter(p => p.brand === 'BOPZI').slice(0, 6);
let picks = [];
$('#picks').innerHTML = SQ.map(p => `<button class="pick" data-pick="${p.id}"><span class="pick__img"><img src="${img(p.id)}" alt="" loading="lazy"></span><b>${short(p.name).replace('Jumbo ', '').replace(' Squishy', '')}</b><small class="mono">${fmt(p.price)}</small><i><svg><use href="#i-plus"/></svg></i></button>`).join('');
function renderBundle() {
  $$('.pick').forEach(b => b.classList.toggle('is-on', picks.includes(b.dataset.pick)));
  $$('#slots span').forEach((s, i) => { const id = picks[i]; s.innerHTML = id ? `<img src="${img(id)}" alt="">` : i + 1; s.classList.toggle('is-full', !!id); });
  const raw = picks.reduce((s, id) => s + byId(id).price, 0), full = picks.length === 3;
  $('#bTotal').innerHTML = full ? `${fmt(raw * .85)} <s>${fmt(raw)}</s>` : fmt(raw);
  $('#bNote').textContent = full ? '15% off unlocked 🎉' : `Pick ${3 - picks.length} more to unlock 15% off`;
  $('#bundleAdd').disabled = !full;
  $$('.steps li').forEach((l, i) => l.classList.toggle('is-on', i === (full ? 1 : 0)));
}
$('#picks').addEventListener('click', e => {
  const b = e.target.closest('[data-pick]'); if (!b) return;
  const id = b.dataset.pick;
  if (picks.includes(id)) picks = picks.filter(x => x !== id);
  else if (picks.length < 3) picks.push(id);
  else toast('Your squad is full. Tap one to swap it out.');
  renderBundle();
});
$('#bundleAdd').addEventListener('click', () => {
  picks.forEach(id => { const l = cart.find(x => x.id === id); l ? l.q++ : cart.push({ id, q: 1 }); });
  picks = []; renderBundle(); save(); renderCart(); openCart(); toast('🎉 Squish squad added, 15% off applied');
});

/* ---------------- reviews ---------------- */
const REV = [
  { t: 'My son took the Jumbo Cheese squishy to school and now the whole class wants one.', n: 'Danielle R.', id: 'bopzi-cheese', p: 'Jumbo Cheese Squishy' },
  { t: 'My twins built a whole ocean on the coffee table. Strong magnets, and it arrived in two days.', n: 'Marcus T.', id: 'mt-coral-reef', p: 'Coral Reef 25-Piece Set' },
  { t: 'The Nice Cube is her go-to when she\'s overwhelmed. Checkout with Apple Pay took 20 seconds.', n: 'Priya S.', id: 'needoh-nice-cube', p: 'NeeDoh Nice Cube' },
  { t: 'Bought four for my nieces. The strawberry one is ridiculously soft. Best stocking stuffers.', n: 'Kayla L.', id: 'bopzi-strawberry', p: 'Jumbo Strawberry Squishy' }
];
let ri = 0;
function showRev(d) {
  ri = (ri + d + REV.length) % REV.length; const r = REV[ri];
  const c = $('#revCard'), im = $('#revImg');
  c.classList.add('is-swap'); im.classList.add('is-swap');
  setTimeout(() => {
    $('#revText').textContent = r.t; $('#revName').textContent = r.n;
    const pb = $('#revProd'); pb.dataset.add = r.id; pb.textContent = `Reviewed: ${r.p} · Add +`;
    im.src = img(r.id); $('#revNum').textContent = `${ri + 1} / ${REV.length}`;
    c.classList.remove('is-swap'); im.classList.remove('is-swap');
  }, 320);
}
$$('[data-rev]').forEach(b => b.addEventListener('click', () => showRev(+b.dataset.rev)));
setInterval(() => { if (!document.hidden) showRev(1); }, 7000);

/* ---------------- cart ---------------- */
let cart = JSON.parse(localStorage.getItem('bopzi-v3-cart') || '[]').filter(l => byId(l.id));
const save = () => localStorage.setItem('bopzi-v3-cart', JSON.stringify(cart));
const sub = () => cart.reduce((s, l) => s + byId(l.id).price * l.q, 0);
function add(id, btn) {
  const l = cart.find(x => x.id === id);
  l ? l.q++ : cart.push({ id, q: 1 });
  save(); renderCart();
  const cc = $('#cartCount'); cc.classList.remove('bump'); void cc.offsetWidth; cc.classList.add('bump');
  if (btn && btn.classList.contains('card__add')) { btn.classList.add('is-done'); setTimeout(() => btn.classList.remove('is-done'), 1400); }
  openCart();
}
function renderCart() {
  const n = cart.reduce((s, l) => s + l.q, 0);
  const sqUnits = cart.filter(l => byId(l.id).brand === 'BOPZI').flatMap(l => Array(l.q).fill(byId(l.id).price)).sort((a, b) => a - b);
  const sets = Math.floor(sqUnits.length / 3), disc = sqUnits.slice(0, sets * 3).reduce((a, b) => a + b, 0) * .15;
  const s = sub() - disc;
  const dEl = $('#cartDisc'); dEl.hidden = !disc; $('b', dEl).textContent = '−' + fmt(disc);
  $('#cartCount').textContent = n; $('#cartN').textContent = `(${n})`;
  $('#mbarCount').hidden = !n;
  $('#cartItems').innerHTML = cart.map(l => { const p = byId(l.id); return `
    <div class="ci">
      <img src="${img(p.id)}" alt="">
      <div><b>${p.name}</b><p class="mono ci__price">${fmt(p.price * l.q)}</p>
        <div class="qty"><button data-q="-1" data-id="${p.id}" aria-label="Less">−</button><span>${l.q}</span><button data-q="1" data-id="${p.id}" aria-label="More">+</button></div></div>
      <button class="ci__rm" data-rm="${p.id}" aria-label="Remove ${p.name}"><svg><use href="#i-x"/></svg></button>
    </div>`; }).join('');
  $('#cartEmpty').hidden = !!cart.length;
  $('#cartSub').textContent = fmt(s);
  $('#shipMsg').innerHTML = s >= FREE_SHIP ? '🎉 You unlocked <b>free shipping</b>!' : `You're <b>${fmt(FREE_SHIP - s)}</b> away from free shipping`;
  $('#shipBar').style.width = Math.min(100, s / FREE_SHIP * 100) + '%';
  const inCart = new Set(cart.map(l => l.id));
  const ups = ['mt-cars', 'bopzi-glitter-coin', 'needoh-nice-ice-baby', 'mt-cubes', 'mt-bin', 'bopzi-gold-coin'].map(byId).filter(p => !inCart.has(p.id)).slice(0, 3);
  $('#upsRow').innerHTML = ups.map(p => `<div class="up"><img src="${img(p.id)}" alt=""><b>${p.name}</b><span class="mono">${fmt(p.price)}</span><button data-add="${p.id}">+ Add</button></div>`).join('');
  $('#checkout').disabled = !cart.length;
}
$('#cartItems').addEventListener('click', e => {
  const q = e.target.closest('[data-q]'), r = e.target.closest('[data-rm]');
  if (q) { const l = cart.find(x => x.id === q.dataset.id); l.q += +q.dataset.q; if (l.q < 1) cart = cart.filter(x => x !== l); }
  if (r) cart = cart.filter(x => x.id !== r.dataset.rm);
  if (q || r) { save(); renderCart(); }
});
document.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) { e.preventDefault(); add(b.dataset.add, b); } });
const cartEl = $('#cart'), scrim = $('#scrim');
function openCart() { cartEl.classList.add('is-open'); scrim.classList.add('is-on'); cartEl.setAttribute('aria-hidden', 'false'); }
function closeCart() { cartEl.classList.remove('is-open'); scrim.classList.remove('is-on'); cartEl.setAttribute('aria-hidden', 'true'); }
$$('[data-open-cart]').forEach(b => b.addEventListener('click', openCart));
$$('[data-close-cart]').forEach(b => b.addEventListener('click', closeCart));
scrim.addEventListener('click', closeCart);
$('#checkout').addEventListener('click', () => toast('🔒 Continues to secure Shopify checkout'));

/* ---------------- menu ---------------- */
const menu = $('#menu');
$('#menuBtn').addEventListener('click', () => { menu.classList.add('is-open'); menu.setAttribute('aria-hidden', 'false'); });
const closeMenu = () => { menu.classList.remove('is-open'); menu.setAttribute('aria-hidden', 'true'); };
$$('[data-close-menu]').forEach(b => b.addEventListener('click', closeMenu));
menu.addEventListener('click', e => { if (e.target === menu) closeMenu(); });

/* ---------------- search ---------------- */
const search = $('#search'), sIn = $('#searchIn');
function openSearch() { search.classList.add('is-open'); search.setAttribute('aria-hidden', 'false'); setTimeout(() => sIn.focus(), 50); runSearch(); }
function closeSearch() { search.classList.remove('is-open'); search.setAttribute('aria-hidden', 'true'); }
function runSearch() {
  const q = sIn.value.trim().toLowerCase();
  $('#searchLabel').textContent = q ? 'Results' : 'Popular right now';
  const hits = (q ? P.filter(p => (p.name + ' ' + p.brand).toLowerCase().includes(q)) : P.filter(p => p.badge && p.badge[0] === 'best')).slice(0, 8);
  $('#searchRes').innerHTML = hits.length
    ? hits.map(p => `<button class="sr" data-add="${p.id}"><img src="${img(p.id)}" alt=""><span><b>${p.name}</b><small>${fmt(p.price)} · tap to add</small></span></button>`).join('')
    : `<p class="sr-none">No matches for “${sIn.value.replace(/</g, '')}”. Try “cube”, “squishy” or “tiles”.</p>`;
}
sIn.addEventListener('input', runSearch);
$$('[data-open-search]').forEach(b => b.addEventListener('click', openSearch));
$$('[data-close-search]').forEach(b => b.addEventListener('click', closeSearch));
search.addEventListener('click', e => { if (e.target === search) closeSearch(); if (e.target.closest('.sr')) closeSearch(); });
addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeCart(); closeMenu(); closeSearch(); }
  if (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
});

/* ---------------- reveal on scroll ---------------- */
$$('.sec-head, .accordion, .shop__grid, .ways__track, .drop__grid, .bundle__card, .story__big, .story__grid, .stats, .reviews__grid, .news__card, .ftr__top').forEach(el => el.classList.add('reveal'));
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { threshold: .08 });
$$('.reveal').forEach(el => io.observe(el));

renderGrid(); renderCart(); renderBundle(); $('#favDot').hidden = !favs.size;
requestAnimationFrame(moveInk);
document.fonts && document.fonts.ready.then(moveInk);
})();
