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
const TINT = { BOPZI: ['#FFEFF5', '#E3237D'], NeeDoh: ['#E9F7F8', '#0E8E95'], 'MAGNA-TILES': ['#F3EDFC', '#8E44C9'] };
const TYPE = { BOPZI: 'squish', NeeDoh: 'fidget', 'MAGNA-TILES': 'build' };
const BRAND_LBL = { BOPZI: 'BOPZI Original', NeeDoh: 'NeeDoh', 'MAGNA-TILES': 'MAGNA‑TILES®' };
const short = n => n.replace(/^(BOPZI|NeeDoh|MAGNA-TILES)\s/, '');
const stars = r => '★★★★★'.slice(0, Math.round(r)) + '☆☆☆☆☆'.slice(0, 5 - Math.round(r));

/* ---------------- toast ---------------- */
let tt;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2600); }
$$('[data-toast]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); toast(b.dataset.toast); }));

/* ---------------- hero stage ---------------- */
const SLIDES = [
  { id: 'bopzi-strawberry', bg: '#FFE3EE', soft: '#FFC6DD', ac: '#E3237D', z: 1.45, o: '2% 5%', label: 'Strawberry' },
  { id: 'needoh-nice-cube', bg: '#DDF3F4', soft: '#A9E3E7', ac: '#0E8E95', z: .82, o: '50% 50%', label: 'Nice Cube' },
  { id: 'bopzi-cheese', bg: '#FFF0C7', soft: '#FFD66B', ac: '#B27A00', z: 1.7, o: '0% 0%', label: 'Cheese' },
  { id: 'mt-classic32', bg: '#EFE6FB', soft: '#D4C0F2', ac: '#7A35B5', z: .92, o: '50% 50%', label: 'Classic 32' }
];
const DUR = 5000;
const hero = $('#hero'), sImg = $('#stageImg'), sCard = $('#stageCard'), sNav = $('#stageNav');
sNav.innerHTML = SLIDES.map((s, i) => `<button role="tab" data-slide="${i}" aria-label="${s.label}"><img src="${img(s.id)}" alt="" style="object-position:${s.o}"><span>${s.label}</span><i></i></button>`).join('');
sNav.style.setProperty('--dur', DUR + 'ms');
let si = 0, sTimer;
function showSlide(i, first) {
  si = (i + SLIDES.length) % SLIDES.length;
  const s = SLIDES[si], p = byId(s.id);
  hero.style.setProperty('--bg', s.bg); hero.style.setProperty('--soft', s.soft); hero.style.setProperty('--ac', s.ac);
  $$('button', sNav).forEach((b, k) => { b.classList.remove('is-on'); void b.offsetWidth; b.classList.toggle('is-on', k === si); b.setAttribute('aria-selected', k === si); });
  $('#stageNum').textContent = String(si + 1).padStart(2, '0');
  const swap = () => {
    sImg.src = img(p.id); sImg.alt = p.name;
    sImg.parentElement.style.setProperty('--z', s.z); sImg.parentElement.style.setProperty('--o', s.o);
    sImg.style.setProperty('--z', s.z); sImg.style.setProperty('--o', s.o);
    $('#stageBrand').textContent = BRAND_LBL[p.brand];
    $('#stageName').textContent = short(p.name);
    $('#stagePrice').textContent = fmt(p.price);
    $('#stageWas').textContent = p.was ? fmt(p.was) : '';
    $('#stageAdd').dataset.add = p.id;
    sImg.classList.remove('is-out'); sCard.classList.remove('is-out');
  };
  if (first) swap(); else { sImg.classList.add('is-out'); sCard.classList.add('is-out'); setTimeout(swap, 420); }
  clearTimeout(sTimer); sTimer = setTimeout(() => showSlide(si + 1), DUR);
}
sNav.addEventListener('click', e => { const b = e.target.closest('[data-slide]'); if (b) showSlide(+b.dataset.slide); });
showSlide(0, true);

/* press to squish */
const WORDS = ['squish!', 'boop!', 'so soft', 'again!', 'squeee', 'pop!'];
let wi = 0;
$('#squish').addEventListener('click', e => {
  const b = e.currentTarget, disc = b.parentElement;
  b.classList.remove('is-squish'); void b.offsetWidth; b.classList.add('is-squish');
  const r = disc.getBoundingClientRect(), pop = document.createElement('span');
  pop.className = 'pop'; pop.textContent = WORDS[wi++ % WORDS.length];
  pop.style.left = ((e.clientX || r.left + r.width / 2) - r.left) + 'px';
  pop.style.top = ((e.clientY || r.top + r.height / 2) - r.top - 20) + 'px';
  disc.appendChild(pop); setTimeout(() => pop.remove(), 1000);
});

/* ---------------- product grid ---------------- */
const F = { brand: 'all', age: 0, show: 8 };
let favs = new Set(JSON.parse(localStorage.getItem('bopzi-v4-favs') || '[]'));
function cardHTML(p) {
  const [t, c] = TINT[p.brand];
  const save = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
  return `<article class="card" style="--t:${t};--c:${c}">
    <div class="card__media">
      ${p.badge ? `<span class="badge badge--${p.badge[0]}">${p.badge[1]}</span>` : ''}
      <button class="fav${favs.has(p.id) ? ' is-on' : ''}" data-fav="${p.id}" aria-label="Save ${p.name}"><svg><use href="#i-heart"/></svg></button>
      <img src="${img(p.id)}" alt="${p.name}" loading="lazy">
      <button class="quick" data-add="${p.id}" aria-label="Add ${p.name} to bag"><svg><use href="#i-plus"/></svg><span>Add to bag</span></button>
    </div>
    <div class="card__info">
      <span class="card__brand">${p.brand === 'MAGNA-TILES' ? 'MAGNA‑TILES®' : p.brand}</span>
      <h3 class="card__name">${short(p.name)}</h3>
      ${p.rating ? `<span class="card__rate"><span class="stars">${stars(p.rating)}</span>${p.rating} (${p.reviews.toLocaleString()})</span>` : `<span class="card__rate">New this season</span>`}
      <div class="card__row"><span class="card__price">${fmt(p.price)}</span>${p.was ? `<span class="card__was">${fmt(p.was)}</span><span class="card__save">−${save}%</span>` : ''}</div>
      <span class="card__ship">Ships today</span>
    </div>
  </article>`;
}
function filtered() { return P.filter(p => (F.brand === 'all' || p.brand === F.brand) && (!F.age || p.ages.includes(F.age))); }
function renderGrid() {
  const list = filtered();
  $('#grid').innerHTML = list.length ? list.slice(0, F.show).map(cardHTML).join('') : '<p class="empty">No toys match that filter yet. Try another age.</p>';
  $('#moreBtn').hidden = list.length <= F.show;
  $('#shopCount').textContent = `Showing ${Math.min(F.show, list.length)} of ${list.length} toys`;
}
const seg = $('#brandSeg'), ink = $('.seg__ink', seg);
function moveInk() { const b = $('.is-on', seg); if (!b) return; ink.style.width = b.offsetWidth + 'px'; ink.style.transform = `translateX(${b.offsetLeft}px)`; }
function setBrand(b) {
  F.brand = b; F.show = 8;
  $$('button', seg).forEach(x => x.classList.toggle('is-on', x.dataset.seg === b));
  moveInk(); renderGrid();
}
seg.addEventListener('click', e => { const b = e.target.closest('[data-seg]'); if (b) setBrand(b.dataset.seg); });
$('#ageSel').addEventListener('change', e => { F.age = +e.target.value; F.show = 8; renderGrid(); });
$('#moreBtn').addEventListener('click', () => { F.show += 4; renderGrid(); });
$$('a[data-brand]').forEach(a => a.addEventListener('click', () => { closeMenu(); setBrand(a.dataset.brand); }));
$('#grid').addEventListener('click', e => {
  const f = e.target.closest('[data-fav]'); if (!f) return;
  const id = f.dataset.fav; favs.has(id) ? favs.delete(id) : favs.add(id);
  f.classList.toggle('is-on'); localStorage.setItem('bopzi-v4-favs', JSON.stringify([...favs]));
  toast(favs.has(id) ? '♥ Saved to your wishlist' : 'Removed from your wishlist');
});
addEventListener('resize', moveInk);

/* ---------------- brand index peek ---------------- */
const peek = $('#peek'), pImgs = $$('img', peek);
let px = 0, py = 0, cx = 0, cy = 0, praf = 0;
function follow() { cx += (px - cx) * .16; cy += (py - cy) * .16; peek.style.left = cx + 'px'; peek.style.top = cy + 'px'; praf = Math.abs(px - cx) + Math.abs(py - cy) > .5 ? requestAnimationFrame(follow) : 0; }
if (matchMedia('(hover:hover) and (min-width: 1025px)').matches) $$('.bx__row').forEach(r => {
  r.addEventListener('mouseenter', e => {
    r.dataset.imgs.split(',').forEach((id, i) => { pImgs[i].src = img(id); pImgs[i].style.background = TINT[r.dataset.brand][0]; });
    cx = px = e.clientX; cy = py = e.clientY; peek.classList.add('is-on'); follow();
  });
  r.addEventListener('mousemove', e => { px = e.clientX + 170; py = e.clientY; if (!praf) praf = requestAnimationFrame(follow); });
  r.addEventListener('mouseleave', () => peek.classList.remove('is-on'));
});

/* ---------------- gift finder ---------------- */
const Q = { age: 3, type: 'squish' };
const AGE_LBL = { 3: '3–4', 5: '5–7', 8: '8–12', 13: '13+' };
const TYPE_LBL = { squish: 'squishing', fidget: 'fidgeting', build: 'building' };
const TYPE_BRAND = { squish: 'BOPZI', fidget: 'NeeDoh', build: 'MAGNA-TILES' };
function renderFinder() {
  const rank = p => (p.reviews || 0) + (p.badge && p.badge[0] === 'best' ? 1e5 : 0);
  let m = P.filter(p => TYPE[p.brand] === Q.type && p.ages.includes(Q.age)).sort((a, b) => rank(b) - rank(a));
  if (m.length < 3) m = m.concat(P.filter(p => TYPE[p.brand] === Q.type && !m.includes(p))).slice(0, 3);
  $('#resTitle').textContent = `Top picks for ages ${AGE_LBL[Q.age]} who love ${TYPE_LBL[Q.type]}`;
  $('#res').innerHTML = m.slice(0, 3).map(p => `<div class="rc" style="--t:${TINT[p.brand][0]}">
      <div class="rc__img"><img src="${img(p.id)}" alt="" loading="lazy"></div>
      <b>${short(p.name)}</b>
      <div class="rc__row"><span>${fmt(p.price)}</span><button data-add="${p.id}" aria-label="Add ${p.name} to bag"><svg><use href="#i-plus"/></svg></button></div>
    </div>`).join('');
}
$('#qAge').addEventListener('click', e => { const b = e.target.closest('[data-age]'); if (!b) return; Q.age = +b.dataset.age; $$('#qAge button').forEach(x => x.classList.toggle('is-on', x === b)); renderFinder(); });
$('#qType').addEventListener('click', e => { const b = e.target.closest('[data-type]'); if (!b) return; Q.type = b.dataset.type; $$('#qType button').forEach(x => x.classList.toggle('is-on', x === b)); renderFinder(); });
$('#resAll').addEventListener('click', () => { F.age = Q.age; $('#ageSel').value = Q.age; setBrand(TYPE_BRAND[Q.type]); });

/* ---------------- squish packs ---------------- */
const PACKS = {
  duo: ['bopzi-peach', 'bopzi-peanut'],
  trio: ['bopzi-strawberry', 'bopzi-cheese', 'bopzi-ghost-bow'],
  squad: ['bopzi-dumpling-jumbo', 'bopzi-gold-coin', 'bopzi-glitter-coin', 'bopzi-strawberry', 'bopzi-cheese']
};
$$('[data-pack]').forEach(b => b.addEventListener('click', () => {
  PACKS[b.dataset.pack].forEach(id => { const l = cart.find(x => x.id === id); l ? l.q++ : cart.push({ id, q: 1 }); });
  save(); renderCart(); bump(); openCart(); toast('🎉 Pack added, your discount is applied');
}));

/* ---------------- reviews marquee ---------------- */
const REV = [
  { t: 'My son took the Jumbo Cheese to school and now the whole class wants one.', n: 'Danielle R.', id: 'bopzi-cheese' },
  { t: 'My twins built a whole ocean on the coffee table. Strong magnets, and it came in two days.', n: 'Marcus T.', id: 'mt-coral-reef' },
  { t: 'The Nice Cube is her go-to when she feels overwhelmed. Checkout with Apple Pay took seconds.', n: 'Priya S.', id: 'needoh-nice-cube' },
  { t: 'Bought four for my nieces. The strawberry one is ridiculously soft. Best stocking stuffers.', n: 'Kayla L.', id: 'bopzi-strawberry' },
  { t: 'The ghost with the bow is the cutest thing. It rises so slowly, my daughter just watches it.', n: 'Jen M.', id: 'bopzi-ghost-bow' },
  { t: 'Classic 32 was the best gift this year. Our 4-year-old builds every single morning.', n: 'Omar K.', id: 'mt-classic32' },
  { t: 'Got the Trio pack and the discount just showed up in the bag. Easy and fast shipping.', n: 'Lauren B.', id: 'bopzi-dumpling-jumbo' },
  { t: 'Color Change NeeDoh is a hit with my 9-year-old. Survived a full week of squeezing.', n: 'Chris D.', id: 'needoh-color-change' }
];
const revCard = r => { const p = byId(r.id); return `<article class="rv" style="--t:${TINT[p.brand][0]}"><span class="stars">★★★★★</span><q>${r.t}</q><footer><img src="${img(p.id)}" alt=""><div><b>${r.n}</b><small>✓ Verified · ${short(p.name)}</small></div></footer></article>`; };
const half = (a) => a.map(revCard).join('');
$('#revA').innerHTML = half(REV.slice(0, 4)).repeat(2);
$('#revB').innerHTML = half(REV.slice(4)).repeat(2);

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
function add(id, btn) {
  const l = cart.find(x => x.id === id); l ? l.q++ : cart.push({ id, q: 1 });
  save(); renderCart(); bump();
  if (btn && btn.classList.contains('quick')) { btn.classList.add('is-added'); setTimeout(() => btn.classList.remove('is-added'), 1200); }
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
$$('.band__list, .head, .grid, .bx, .finder__card, .tiers, .story__media, .story__copy, .love__head, .marq, .faq, .club, .ftr__top').forEach(el => el.classList.add('reveal'));
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .12 });
$$('.reveal').forEach(el => io.observe(el));

/* ---------------- init ---------------- */
renderGrid(); renderFinder(); renderCart();
requestAnimationFrame(moveInk);
document.fonts && document.fonts.ready.then(moveInk);
})();
