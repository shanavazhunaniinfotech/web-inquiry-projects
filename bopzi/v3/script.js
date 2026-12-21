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
const msgs = $$('.annc p'); let mi = 0;
setInterval(() => { msgs[mi].classList.remove('is-on'); mi = (mi + 1) % msgs.length; msgs[mi].classList.add('is-on'); }, 4000);

const header = $('.header');
addEventListener('scroll', () => header.classList.toggle('is-stuck', scrollY > 10), { passive: true });

/* ---------------- toast ---------------- */
let tT;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('is-on'); clearTimeout(tT); tT = setTimeout(() => t.classList.remove('is-on'), 2200); }
$$('[data-toast]').forEach(b => b.addEventListener('click', () => toast(b.dataset.toast)));

/* ---------------- bestsellers grid ---------------- */
const F = { brand: 'all', age: 0, all: false };
const favs = new Set(JSON.parse(localStorage.getItem('bopzi-v3-favs') || '[]'));
const BR = { BOPZI: { t: 'var(--pink-50)', c: 'var(--pink)' }, NeeDoh: { t: 'var(--teal-50)', c: 'var(--teal)' }, 'MAGNA-TILES': { t: 'var(--purple-50)', c: 'var(--purple)' } };
const PLUS = '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>';
const CHECK = '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>';
const stars = r => '★★★★★'.slice(0, Math.round(r)) + '☆☆☆☆☆'.slice(0, 5 - Math.round(r));
function cardHTML(p) {
  const off = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
  const B = BR[p.brand];
  return `<article class="card" style="--t:${B.t};--c:${B.c}">
    <div class="card__media">
      ${p.badge ? `<span class="badge badge--${p.badge[0]}">${p.badge[1]}</span>` : ''}
      <button class="fav ${favs.has(p.id) ? 'is-on' : ''}" data-fav="${p.id}" aria-label="Save ${p.name}"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></button>
      <img src="${img(p.id)}" alt="${p.name}" loading="lazy">
      <button class="card__quick" data-add="${p.id}">Quick add</button>
    </div>
    <p class="card__brand"><i></i>${p.brand}</p>
    <h3 class="card__name">${p.name}</h3>
    ${p.rating ? `<p class="card__rate"><span class="stars">${stars(p.rating)}</span> ${p.rating} (${p.reviews.toLocaleString()})</p>` : '<p class="card__rate">New arrival</p>'}
    <div class="card__row">
      <p class="card__price">${fmt(p.price)}${p.was ? ` <s>${fmt(p.was)}</s> <em>-${off}%</em>` : ''}</p>
      <button class="card__add" data-add="${p.id}" aria-label="Add ${p.name} to cart">${PLUS}</button>
    </div>
  </article>`;
}
function renderGrid() {
  let list = P.filter(p => (F.brand === 'all' || p.brand === F.brand) && (!F.age || p.ages.includes(F.age)));
  if (F.brand === 'all' && !F.age && !F.all) {
    // mixed bestsellers: interleave brands
    const by = b => P.filter(p => p.brand === b);
    const [a, b, c] = [by('BOPZI'), by('NeeDoh'), by('MAGNA-TILES')];
    list = []; for (let i = 0; i < 9; i++) [a[i], b[i], c[i]].forEach(x => x && list.push(x));
  }
  const shown = F.all ? list : list.slice(0, 8);
  $('#grid').innerHTML = shown.map(cardHTML).join('');
  $('#moreBtn').hidden = F.all || list.length <= 8;
  $('#bestCount').textContent = `Showing ${shown.length} of ${list.length} toys`;
  const chip = $('#ageChip');
  chip.hidden = !F.age;
  if (F.age) chip.innerHTML = `Showing toys for ${({ 3: 'ages 3–4', 5: 'ages 5–7', 8: 'ages 8–12', 13: 'teens & up' })[F.age]} <button aria-label="Clear age filter">✕</button>`;
}
function setBrand(b) {
  F.brand = b; F.all = false;
  $$('.tabs button').forEach(t => t.classList.toggle('is-on', t.dataset.tab === b));
  renderGrid();
}
$$('.tabs button').forEach(t => t.addEventListener('click', () => setBrand(t.dataset.tab)));
$$('[data-brand]').forEach(a => a.addEventListener('click', () => { F.age = 0; setBrand(a.dataset.brand); }));
$$('[data-age]').forEach(a => a.addEventListener('click', () => {
  F.age = +a.dataset.age; setBrand('all');
  $('#bestsellers').scrollIntoView({ behavior: 'smooth' });
}));
$('#ageChip').addEventListener('click', e => { if (e.target.closest('button')) { F.age = 0; renderGrid(); } });
$('#moreBtn').addEventListener('click', () => { F.all = true; renderGrid(); });
$('#grid').addEventListener('click', e => {
  const f = e.target.closest('[data-fav]'); if (!f) return;
  const id = f.dataset.fav;
  favs.has(id) ? favs.delete(id) : favs.add(id);
  f.classList.toggle('is-on', favs.has(id));
  localStorage.setItem('bopzi-v3-favs', JSON.stringify([...favs]));
  toast(favs.has(id) ? '♥ Saved to your wishlist' : 'Removed from wishlist');
});

/* ---------------- cart ---------------- */
let cart = JSON.parse(localStorage.getItem('bopzi-v3-cart') || '[]').filter(l => byId(l.id));
const save = () => localStorage.setItem('bopzi-v3-cart', JSON.stringify(cart));
const sub = () => cart.reduce((s, l) => s + byId(l.id).price * l.q, 0);
function add(id, btn) {
  const l = cart.find(x => x.id === id);
  l ? l.q++ : cart.push({ id, q: 1 });
  save(); renderCart();
  const cb = $('.cart-btn'); cb.classList.remove('bump'); void cb.offsetWidth; cb.classList.add('bump');
  if (btn && btn.classList.contains('card__add')) {
    btn.innerHTML = CHECK; btn.classList.add('is-done');
    setTimeout(() => { btn.innerHTML = PLUS; btn.classList.remove('is-done'); }, 1400);
  }
  if (btn && btn.classList.contains('card__quick')) {
    btn.textContent = '✓ Added'; btn.classList.add('is-done');
    setTimeout(() => { btn.textContent = 'Quick add'; btn.classList.remove('is-done'); }, 1400);
  }
  openCart();
}
function renderCart() {
  const n = cart.reduce((s, l) => s + l.q, 0), s = sub();
  $('#cartCount').textContent = n; $('#cartN').textContent = `(${n})`;
  $('#mbarCount').hidden = !n;
  $('#cartItems').innerHTML = cart.map(l => { const p = byId(l.id); return `
    <div class="ci">
      <img src="${img(p.id)}" alt="">
      <div><b>${p.name}</b><p class="ci__price">${fmt(p.price * l.q)}</p>
        <div class="qty"><button data-q="-1" data-id="${p.id}" aria-label="Less">−</button><span>${l.q}</span><button data-q="1" data-id="${p.id}" aria-label="More">+</button></div></div>
      <button class="ci__rm" data-rm="${p.id}" aria-label="Remove ${p.name}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    </div>`; }).join('');
  $('#cartEmpty').hidden = !!cart.length;
  $('#cartSub').textContent = fmt(s);
  $('#shipMsg').innerHTML = s >= FREE_SHIP ? '🎉 You unlocked <b>free shipping</b>!' : `You're <b>${fmt(FREE_SHIP - s)}</b> away from free shipping`;
  $('#shipBar').style.width = Math.min(100, s / FREE_SHIP * 100) + '%';
  // upsells: items not already in cart, cheapest add-ons first so they help reach free shipping
  const inCart = new Set(cart.map(l => l.id));
  const ups = ['mt-cars', 'bopzi-glitter-coin', 'needoh-nice-ice-baby', 'mt-cubes', 'mt-bin', 'bopzi-gold-coin'].map(byId).filter(p => !inCart.has(p.id)).slice(0, 3);
  $('#upsRow').innerHTML = ups.map(p => `<div class="up"><img src="${img(p.id)}" alt=""><b>${p.name}</b><span>${fmt(p.price)}</span><button data-add="${p.id}">Add</button></div>`).join('');
  $('#checkout').disabled = !cart.length; $('#checkout').style.opacity = cart.length ? 1 : .45;
}
$('#cartItems').addEventListener('click', e => {
  const q = e.target.closest('[data-q]'), r = e.target.closest('[data-rm]');
  if (q) { const l = cart.find(x => x.id === q.dataset.id); l.q += +q.dataset.q; if (l.q < 1) cart = cart.filter(x => x !== l); }
  if (r) cart = cart.filter(x => x.id !== r.dataset.rm);
  if (q || r) { save(); renderCart(); }
});
document.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) add(b.dataset.add, b); });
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

/* ---------------- hero slider (keeps running on hover) ---------------- */
(() => {
  const slides = $$('.hs'), dots = $$('.hero__nav button'), DUR = 7000;
  if (!slides.length) return;
  let cur = 0, t;
  document.documentElement.style.setProperty('--dur', DUR / 1000 + 's');
  function go(n) {
    slides[cur].classList.remove('is-on'); dots[cur].classList.remove('is-on'); dots[cur].setAttribute('aria-selected', 'false');
    cur = (n + slides.length) % slides.length;
    slides[cur].classList.add('is-on');
    const d = dots[cur]; void d.offsetWidth; d.classList.add('is-on'); d.setAttribute('aria-selected', 'true');
    $$('img[loading="lazy"]', slides[(cur + 1) % slides.length]).forEach(i => i.loading = 'eager');
    clearTimeout(t); t = setTimeout(() => go(cur + 1), DUR);
  }
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  let x0 = null; const box = $('.hero__box');
  box.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 45) go(cur + (dx < 0 ? 1 : -1)); x0 = null; });
  t = setTimeout(() => go(1), DUR);
})();

/* ---------------- age counts ---------------- */
$$('[data-count]').forEach(el => { const n = P.filter(p => p.ages.includes(+el.dataset.count)).length; el.textContent = `${n} toys →`; });

/* ---------------- BOPZI picker ---------------- */
$$('[data-pick]').forEach(b => b.addEventListener('click', () => {
  const p = byId(b.dataset.pick), im = $('#pickImg');
  $$('[data-pick]').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-checked', x === b); });
  im.classList.add('is-swap');
  setTimeout(() => { im.src = img(p.id); im.alt = p.name; im.classList.remove('is-swap'); }, 180);
  $('#pickAdd').dataset.add = p.id;
  $('#pickName').textContent = b.querySelector('img').alt;
  $('#pickPrice').textContent = fmt(p.price);
}));

/* ---------------- reviews arrows ---------------- */
$$('[data-rnav]').forEach(b => b.addEventListener('click', () => {
  const tr = $('#rtrack'), card = tr.querySelector('.rv');
  tr.scrollBy({ left: +b.dataset.rnav * (card.offsetWidth + 22), behavior: 'smooth' });
}));

/* ---------------- newsletter ---------------- */
$$('[data-chip]').forEach(c => c.addEventListener('click', () => { c.classList.toggle('is-on'); c.setAttribute('aria-pressed', c.classList.contains('is-on')); }));
$('#clubForm').addEventListener('submit', e => {
  e.preventDefault();
  const em = $('#clubEmail');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim())) { $('#clubErr').hidden = false; em.focus(); return; }
  $('#clubErr').hidden = true; e.target.hidden = true; $('#clubOk').hidden = false;
});

/* ---------------- reveal on scroll ---------------- */
$$('.head, .bento, .grid, .feature__card, .ages__grid, .rwrap, .club__card').forEach(el => el.classList.add('rvl'));
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { threshold: .08 });
$$('.rvl').forEach(el => io.observe(el));

renderGrid(); renderCart();
})();
