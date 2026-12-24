/* ==========================================================
   BOPZI homepage, concept 4 · rev 4 (prototype logic)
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
const SOFT = { BOPZI: '#FFC7DE', NeeDoh: '#A9E6EA', 'MAGNA-TILES': '#D9C3F5' };
const NOTE = ['squeeze me!', 'so soft', 'kids pick', 'top pick!', 'fan fave'];

/* ---------------- toast ---------------- */
let tt;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2600); }
document.addEventListener('click', e => { const b = e.target.closest('[data-toast]'); if (b) { e.preventDefault(); toast(b.dataset.toast); } });

/* ---------------- header: glass over the hero, cream after ---------------- */
const hdr = $('#top'), heroEl = $('#hero');
const onScroll = () => {
  hdr.classList.toggle('is-scrolled', scrollY > 10);
  hdr.classList.toggle('is-over', heroEl.getBoundingClientRect().bottom > 90);
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* ---------------- hero: 4 slides, auto every 6s (never pauses on hover) ---------------- */
const slides = $$('.sl'), copies = $$('.hcopy'), stabs = $$('#slTabs button'), SN = slides.length, SDUR = 6000;
let si = 0, sTimer;
document.documentElement.style.setProperty('--dur', SDUR + 'ms');
function showSlide(n, user) {
  si = (n + SN) % SN;
  slides.forEach((s, i) => s.classList.toggle('is-on', i === si));
  copies.forEach((c, i) => { c.classList.toggle('is-on', i === si); c.setAttribute('aria-hidden', i !== si); });
  stabs.forEach((t, i) => { t.classList.remove('is-on'); t.classList.toggle('is-done', i < si); t.setAttribute('aria-selected', i === si); });
  void stabs[si].offsetWidth; stabs[si].classList.add('is-on');
  if (user) startSlides();
}
function startSlides() { clearInterval(sTimer); sTimer = setInterval(() => showSlide(si + 1), SDUR); }
stabs.forEach((t, i) => t.addEventListener('click', () => showSlide(i, true)));
let tx = 0;
heroEl.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
heroEl.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) showSlide(si + (dx < 0 ? 1 : -1), true); });
showSlide(0); startSlides();

/* ---------------- trust ribbon: seamless loop ---------------- */
{ const t = $('#tTrack'), one = t.innerHTML; t.innerHTML = one + one + one.replace(/<li /g, '<li aria-hidden="true" ') + one.replace(/<li /g, '<li aria-hidden="true" '); }

/* ---------------- brands rail: arrows, drag, progress ---------------- */
const rail = $('#rail'), dot = $('#dragDot');
const railStep = () => ($('.cat', rail).offsetWidth + 22) * (innerWidth > 1100 ? 2 : 1);
const railUI = () => {
  const max = rail.scrollWidth - rail.clientWidth, f = max > 0 ? rail.scrollLeft / max : 0, w = Math.max(.15, rail.clientWidth / rail.scrollWidth);
  $('#railBar').style.width = w * 100 + '%'; $('#railBar').style.left = f * (1 - w) * 100 + '%';
  $('#railPrev').disabled = rail.scrollLeft < 8; $('#railNext').disabled = rail.scrollLeft > max - 8;
};
$('#railPrev').addEventListener('click', () => rail.scrollBy({ left: -railStep(), behavior: 'smooth' }));
$('#railNext').addEventListener('click', () => rail.scrollBy({ left: railStep(), behavior: 'smooth' }));
rail.addEventListener('scroll', railUI, { passive: true }); addEventListener('resize', railUI); railUI();
let drag = null, moved = false;
rail.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button) return; drag = { x: e.clientX, s: rail.scrollLeft }; moved = false; dot.classList.add('is-press'); });
addEventListener('pointermove', e => {
  if (e.pointerType === 'mouse') { dot.style.translate = `${e.clientX}px ${e.clientY}px`; }
  if (!drag) return; const dx = e.clientX - drag.x;
  if (Math.abs(dx) > 5) { moved = true; rail.classList.add('is-drag'); }
  if (moved) rail.scrollLeft = drag.s - dx;
});
addEventListener('pointerup', () => {
  if (!drag) return; drag = null; dot.classList.remove('is-press');
  if (moved) { const w = $('.cat', rail).offsetWidth + 22, t = Math.round(rail.scrollLeft / w) * w; rail.classList.remove('is-drag'); rail.scrollTo({ left: t, behavior: 'smooth' }); }
});
rail.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
rail.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') dot.classList.add('is-on'); });
rail.addEventListener('pointerleave', () => dot.classList.remove('is-on'));

/* ---------------- bestsellers: rank grid ---------------- */
const F = { brand: 'all', age: 0, show: 9 };
let favs = new Set(JSON.parse(localStorage.getItem('bopzi-v4-favs') || '[]'));
const SEGS = [['all', 'All'], ['BOPZI', 'Squishies'], ['NeeDoh', 'NeeDoh'], ['MAGNA-TILES', 'MAGNA‑TILES']];
const BLURB = { squish: 'Jumbo, super soft and slow to rise. The squishy kids carry everywhere.', fidget: 'A calming squeeze for busy hands, at home, in the car or at school.', build: 'Magnetic tiles that click into anything they dream up. Real STEM play.' };
const list = () => P.filter(p => (F.brand === 'all' || p.brand === F.brand) && (!F.age || p.ages.includes(F.age))).sort((a, b) => rank(b) - rank(a));
function renderTabs() {
  const byAge = P.filter(p => !F.age || p.ages.includes(F.age));
  $('#ftabs').innerHTML = '<span class="seg__pill" id="segPill"></span>' + SEGS.map(([k, l]) => `<button class="${F.brand === k ? 'is-on' : ''}" data-seg="${k}" role="tab" aria-selected="${F.brand === k}">${l}<sup>${k === 'all' ? byAge.length : byAge.filter(p => p.brand === k).length}</sup></button>`).join('');
  movePill();
}
function movePill() { const b = $('#ftabs .is-on'), pill = $('#segPill'); if (b && pill) { pill.style.left = b.offsetLeft + 'px'; pill.style.width = b.offsetWidth + 'px'; } }
addEventListener('resize', movePill);
function cardHTML(p, i) {
  const [t, c] = TINT[p.brand], hero = i === 0, rk = String(i + 1).padStart(2, '0');
  return `<article class="bk${hero ? ' bk--hero' : ''}" style="--t:${t};--c:${c};--s:${SOFT[p.brand]};--k:${i % 9}">
    <div class="bk__img">
      <span class="bk__rank">${hero ? '#1' : rk}</span>
      ${hero ? '<span class="bk__badge">No.1<br>pick!</span>' : ''}
      <button class="pc__fav${favs.has(p.id) ? ' is-on' : ''}" data-fav="${p.id}" aria-label="Save ${short(p.name)}"><svg><use href="#i-heart"/></svg></button>
      <img src="${img(p.id)}" alt="${p.name}" loading="lazy" draggable="false">
      ${p.badge && !hero ? `<span class="bk__tag bk__tag--${p.badge[0]}">${p.badge[1]}</span>` : ''}
      <button class="bk__quick" data-add="${p.id}" aria-label="Add ${short(p.name)} to bag"><svg><use href="#i-bag"/></svg>Quick add · ${fmt(p.price)}</button>
    </div>
    <div class="bk__body">
      <span class="bk__brand">${brandLbl(p.brand)} · Ages ${Math.min(...p.ages)}+</span>
      <h3>${short(p.name)}</h3>
      ${hero ? `<p class="bk__blurb">${BLURB[TYPE[p.brand]]}</p>` : ''}
      <div class="bk__row"><span class="bk__price"><b>${fmt(p.price)}</b>${p.was ? `<s>${fmt(p.was)}</s>` : ''}</span><span class="bk__rate">${p.rating ? `<i class="stars">★</i> ${p.rating} (${p.reviews.toLocaleString()})` : 'New'}</span>${hero ? `<button class="btn btn--ink bk__cta" data-add="${p.id}"><svg><use href="#i-bag"/></svg>Add to bag</button>` : ''}</div>
    </div>
  </article>`;
}
function renderGrid() {
  const all = list(), shown = all.slice(0, F.show);
  $('#grid').innerHTML = shown.length ? shown.map(cardHTML).join('') : '<p class="empty">No toys match that filter yet. Try another age.</p>';
  $('#shopCount').textContent = `Showing ${shown.length} of ${all.length} toys`;
  $('#moreBtn').hidden = shown.length >= all.length;
}
function setBrand(b) { F.brand = b; F.show = 9; renderTabs(); renderGrid(); }
$('#ftabs').addEventListener('click', e => { const b = e.target.closest('[data-seg]'); if (b) setBrand(b.dataset.seg); });
$('#ages').addEventListener('click', e => {
  const b = e.target.closest('[data-age]'); if (!b) return;
  F.age = +b.dataset.age; F.show = 9;
  $$('#ages button').forEach(x => x.classList.toggle('is-on', x === b));
  renderTabs(); renderGrid();
});
$('#moreBtn').addEventListener('click', () => { F.show += 4; renderGrid(); });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-brand]'); if (b) { closeMenu(); setBrand(b.dataset.brand); }
  const f = e.target.closest('[data-fav]');
  if (f) { const id = f.dataset.fav; favs.has(id) ? favs.delete(id) : favs.add(id); f.classList.toggle('is-on'); localStorage.setItem('bopzi-v4-favs', JSON.stringify([...favs])); toast(favs.has(id) ? '♥ Saved to your wishlist' : 'Removed from your wishlist'); }
});

/* ---------------- gift finder: gift box builder ---------------- */
const Q = { age: null, type: null, budget: null }, QK = ['age', 'type', 'budget'];
const AGE_LBL = { 3: 'Ages 3–4', 5: 'Ages 5–7', 8: 'Ages 8–12', 13: 'Teens' }, TYPE_LBL = { squish: 'Squishing', fidget: 'Fidgeting', build: 'Building' }, BUD_LBL = { 20: 'Under $20', 40: '$20–$40', 999: 'Go big' };
const inBudget = p => Q.budget == null || Q.budget === 999 || (Q.budget === 20 ? p.price < 20 : p.price <= 40);
function picks() {
  if (!Q.age && !Q.type && !Q.budget) return ['bopzi-strawberry', 'needoh-nice-cube', 'mt-classic32'].map(byId);
  const base = P.filter(p => !Q.type || TYPE[p.brand] === Q.type);
  const fit = base.filter(p => !Q.age || p.ages.includes(Q.age));
  const exact = fit.filter(inBudget).sort((a, b) => rank(b) - rank(a));
  const near = fit.filter(p => !exact.includes(p)).sort((a, b) => a.price - b.price);
  return exact.concat(near, base.filter(p => !fit.includes(p))).slice(0, 3);
}
let gStep = 0;
function goStep(n) {
  gStep = n;
  $$('.gb__pane').forEach((p, i) => p.classList.toggle('is-on', i === n));
  $$('#gbSteps button').forEach((b, i) => b.classList.toggle('is-on', i === n));
}
function renderGift() {
  const ps = picks(), done = QK.filter(k => Q[k] != null).length;
  $('#giftPicks').innerHTML = ps.map((p, k) => `<li style="--k:${k};--t:${TINT[p.brand][0]}"><span class="gbox__img"><img src="${img(p.id)}" alt=""></span><span class="gbox__txt"><b>${short(p.name)}</b><small>${brandLbl(p.brand)} · Ages ${Math.min(...p.ages)}+</small></span><span class="gbox__p">${fmt(p.price)}</span><button data-add="${p.id}" aria-label="Add ${short(p.name)}"><svg><use href="#i-plus"/></svg></button></li>`).join('');
  $('#giftAll').dataset.ids = ps.map(p => p.id).join(',');
  $('#giftTotal').textContent = fmt(ps.reduce((s, p) => s + p.price, 0));
  $('#gbBar').style.width = done / 3 * 100 + '%';
  $('[data-sum="age"]').textContent = Q.age ? AGE_LBL[Q.age] : 'Pick one';
  $('[data-sum="type"]').textContent = Q.type ? TYPE_LBL[Q.type] : 'Pick one';
  $('[data-sum="budget"]').textContent = Q.budget ? BUD_LBL[Q.budget] : 'Pick one';
  $$('#gbSteps button').forEach((b, i) => b.classList.toggle('is-done', Q[QK[i]] != null));
  $('#giftSum').textContent = done === 3 ? 'packed and ready! 🎁' : done ? `${3 - done} more tap${done === 2 ? '' : 's'} to go…` : 'our top picks right now';
  $('.gbox').classList.toggle('is-full', done === 3);
}
$$('.gb__pane').forEach((pane, i) => pane.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const k = pane.dataset.k; Q[k] = k === 'type' ? b.dataset.v : +b.dataset.v;
  $$('button', pane).forEach(x => x.classList.toggle('is-on', x === b));
  renderGift();
  if (i < 2) setTimeout(() => goStep(i + 1), 380);
}));
$('#gbSteps').addEventListener('click', e => { const b = e.target.closest('[data-step]'); if (b) goStep(+b.dataset.step); });
$('#giftReset').addEventListener('click', () => { QK.forEach(k => Q[k] = null); $$('.tiles button').forEach(x => x.classList.remove('is-on')); goStep(0); renderGift(); });
$('#giftAll').addEventListener('click', e => { e.currentTarget.dataset.ids.split(',').forEach(addLine); save(); renderCart(); bump(); openCart(); toast('🎁 Gift box added to your bag'); });

/* ---------------- squish pack builder ---------------- */
const BZ = P.filter(p => p.brand === 'BOPZI');
const PRESET = { duo: ['bopzi-peach', 'bopzi-peanut'], trio: ['bopzi-strawberry', 'bopzi-cheese', 'bopzi-ghost-bow'], squad: ['bopzi-dumpling-jumbo', 'bopzi-gold-coin', 'bopzi-glitter-coin', 'bopzi-strawberry', 'bopzi-cheese'] };
let pack = [];
const packRate = n => n >= 5 ? .2 : n >= 3 ? .15 : n >= 2 ? .1 : 0;
const MSG = ['pick 2 to unlock 10% off', 'add 1 more for 10% off', '10% off! add 1 more for 15%', '15% off! add 2 more for 20%', 'so close! 1 more for 20% off', 'max savings: 20% off! 🎉'];
const nick = p => short(p.name).replace(/^Jumbo\s|\sSquishy.*$|\sSlow-Rising.*$/g, '');
function renderPack() {
  const n = pack.length, was = pack.reduce((s, id) => s + byId(id).price, 0), now = was * (1 - packRate(n));
  $('#pkSlots').innerHTML = Array.from({ length: 5 }, (_, i) => pack[i] ? `<button class="slot is-full" data-unslot="${i}" aria-label="Remove ${nick(byId(pack[i]))}"><img src="${img(pack[i])}" alt=""></button>` : '<span class="slot"><svg><use href="#i-plus"/></svg></span>').join('');
  $('#pkCount').textContent = `${n} of 5`;
  $('#pkMsg').textContent = MSG[n];
  $('#pkNow').textContent = fmt(now);
  $('#pkWas').textContent = packRate(n) ? fmt(was) : '';
  $('#pkAdd').disabled = !n;
  $$('#stamps .stp').forEach(s => s.classList.toggle('is-on', n >= +s.dataset.n));
  $('#pkBar').style.width = n / 5 * 100 + '%';
  $$('.tray__prog span').forEach(s => s.classList.toggle('is-on', n >= +s.dataset.n));
  $('#pkPick').innerHTML = '<p class="board__hint hand">tap a squishy to add it to your pack ↓</p>' + BZ.map(p => { const c = pack.filter(x => x === p.id).length; return `<button class="pp2" data-pick="${p.id}" aria-label="Add ${nick(p)} to pack"><img src="${img(p.id)}" alt=""><span class="pp2__plus"><svg><use href="#i-plus"/></svg></span>${c ? `<span class="pp2__in">In pack ×${c}</span>` : ''}<figcaption><b>${nick(p)}</b><span>${fmt(p.price)}<s>${fmt(p.was)}</s></span></figcaption></button>`; }).join('');
}
$('#pkPick').addEventListener('click', e => { const b = e.target.closest('[data-pick]'); if (!b) return; if (pack.length >= 5) { toast('Your pack is full. Add it to your bag!'); return; } pack.push(b.dataset.pick); renderPack(); });
$('#pkSlots').addEventListener('click', e => { const b = e.target.closest('[data-unslot]'); if (b) { pack.splice(+b.dataset.unslot, 1); renderPack(); } });
$('#pkClear').addEventListener('click', () => { pack = []; renderPack(); });
$$('[data-preset]').forEach(b => b.addEventListener('click', () => { pack = [...PRESET[b.dataset.preset]]; renderPack(); }));
$('#pkAdd').addEventListener('click', () => {
  const r = packRate(pack.length);
  pack.forEach(addLine); save(); renderCart(); bump(); openCart();
  toast(`✓ Pack added${r ? `, ${r * 100}% off applied` : ''}`); pack = []; renderPack();
});

/* ---------------- reviews: tags + polaroid stack + quote (auto, never pauses) ---------------- */
const REV = [
  { t: 'My son took the Jumbo Cheese to school and now the whole class wants one. It is ridiculously soft.', n: 'Danielle R.', loc: 'Ohio', id: 'bopzi-cheese', cap: 'lunchbox hero', tags: ['soft', 'gift'] },
  { t: 'My twins built a whole ocean on the coffee table. Strong magnets, and it arrived in two days.', n: 'Marcus T.', loc: 'Texas', id: 'mt-coral-reef', cap: 'coffee table reef', tags: ['ship', 'stem'] },
  { t: 'The Nice Cube is her go-to when she feels overwhelmed. Checkout with Apple Pay took seconds.', n: 'Priya S.', loc: 'New Jersey', id: 'needoh-nice-cube', cap: 'calm-down cube', tags: ['calm'] },
  { t: 'Bought four for my nieces. The strawberry is unbelievably squishy. Best stocking stuffers ever.', n: 'Kayla L.', loc: 'Florida', id: 'bopzi-strawberry', cap: 'stocking stuffer', tags: ['soft', 'gift'] },
  { t: 'The ghost with the bow is the cutest thing. It rises so slowly, my daughter just sits and watches.', n: 'Jen M.', loc: 'Oregon', id: 'bopzi-ghost-bow', cap: 'bedtime buddy', tags: ['soft', 'calm'] },
  { t: 'Classic 32 was the best gift this year. Our 4-year-old builds something new every single morning.', n: 'Omar K.', loc: 'Illinois', id: 'mt-classic32', cap: 'morning builds', tags: ['gift', 'stem'] },
  { t: 'Ordered at lunch, it shipped the same day and was here in three. Packed so nicely too.', n: 'Rachel B.', loc: 'Georgia', id: 'bopzi-peach', cap: 'peachy keen', tags: ['ship', 'soft'] }
];
const RTAGS = [['all', 'All'], ['soft', 'So soft'], ['gift', 'Great gift'], ['ship', 'Fast shipping'], ['calm', 'Calming'], ['stem', 'STEM fun']];
let rTag = 'all', rSet = REV, ri = 0, rTimer;
$('#revTags').innerHTML = RTAGS.map(([k, l]) => `<button data-tag="${k}" class="${k === 'all' ? 'is-on' : ''}">${l}<em>${k === 'all' ? REV.length : REV.filter(r => r.tags.includes(k)).length}</em></button>`).join('');
function buildRev() {
  $('#revStack').innerHTML = rSet.map((r, i) => `<figure class="rpol" data-i="${i}"><img src="${img(r.id)}" alt="" loading="lazy"><figcaption>${r.cap}</figcaption></figure>`).join('');
  $('#revDots').innerHTML = rSet.map((_, i) => `<button data-r="${i}" aria-label="Review ${i + 1}"></button>`).join('');
  ri = 0; showRev(0, 'init');
}
function showRev(n, user) {
  const pols = $$('.rpol'), L = rSet.length, prev = ri; ri = (n + L) % L;
  pols.forEach((p, i) => { const d = (i - ri + L) % L; p.dataset.d = Math.min(d, 3); p.style.opacity = d > 3 ? 0 : 1; p.classList.remove('is-out'); });
  if (prev !== ri && user !== 'init' && pols[prev]) { const o = pols[prev]; o.classList.add('is-out'); setTimeout(() => o.classList.remove('is-out'), 700); }
  const r = rSet[ri], q = $('#revT'), pr = byId(r.id);
  q.classList.add('is-swap');
  setTimeout(() => {
    q.textContent = r.t; $('#revN').textContent = `${r.n} · ${r.loc}`;
    $('#revP').innerHTML = `<img src="${img(r.id)}" alt="" style="--t:${TINT[pr.brand][0]}"><span>${short(pr.name)} <small>· ${fmt(pr.price)}</small></span>`;
    $('#revP').dataset.brand = pr.brand;
    q.classList.remove('is-swap');
  }, user === 'init' ? 0 : 300);
  $$('#revDots button').forEach((b, i) => b.classList.toggle('is-on', i === ri));
  $('#revCt').textContent = `${String(ri + 1).padStart(2, '0')} / ${String(L).padStart(2, '0')}`;
  if (user === true || user === 'init') { clearInterval(rTimer); rTimer = setInterval(() => showRev(ri + 1), 6000); }
}
$('#revTags').addEventListener('click', e => {
  const b = e.target.closest('[data-tag]'); if (!b) return;
  rTag = b.dataset.tag; rSet = rTag === 'all' ? REV : REV.filter(r => r.tags.includes(rTag));
  $$('#revTags button').forEach(x => x.classList.toggle('is-on', x === b)); buildRev();
});
$('#revPrev').addEventListener('click', () => showRev(ri - 1, true));
$('#revNext').addEventListener('click', () => showRev(ri + 1, true));
$('#revDots').addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (b) showRev(+b.dataset.r, true); });
$('#revStack').addEventListener('click', () => showRev(ri + 1, true));
buildRev();

/* ---------------- FAQ: chat ---------------- */
const FAQ = [
  ['How fast will my order arrive?', 'Orders placed by 2pm ET ship the same business day. Most US orders arrive in 2–5 days, and shipping is free over $49. 📦'],
  ['Are your toys safe for little kids?', 'Yes! Every toy meets US toy safety standards. Each product shows its age guide, and squishies are best for ages 3 and up.'],
  ['How do Squish Packs work?', 'Add any 2, 3 or 5 BOPZI squishies to your bag and you save 10%, 15% or 20%. No code needed, it applies for you. 🍓'],
  ['What if they don\'t love it?', 'Send it back within 30 days for a full refund. Returns are free and simple.'],
  ['Are NeeDoh and MAGNA‑TILES® genuine?', 'Always. We only stock 100% genuine NeeDoh and MAGNA‑TILES® products from official channels.'],
  ['Which payment methods do you take?', 'All major cards, PayPal, Shop Pay, Apple Pay and Google Pay. Checkout is secure and takes seconds.']
];
const log = $('#faqLog');
const bub = (cls, html) => { const d = document.createElement('div'); d.className = 'bub ' + cls; d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; };
let faqBusy = false;
function ask(i, instant) {
  if (faqBusy) return; const [q, a] = FAQ[i];
  $$('#faqChips button')[i].classList.add('is-asked');
  bub('bub--q', q);
  if (instant) { bub('bub--a', a); return; }
  faqBusy = true; const t = bub('bub--a bub--typing', '<i></i><i></i><i></i>');
  setTimeout(() => { t.remove(); bub('bub--a', a); faqBusy = false; }, 750);
}
$('#faqChips').innerHTML = FAQ.map(([q], i) => `<button data-q="${i}">${q}</button>`).join('');
$('#faqChips').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (b) ask(+b.dataset.q); });
bub('bub--a', 'Hi! 👋 I\'m here to help. Tap any question below.');
ask(0, true);

/* ---------------- forms ---------------- */
$$('[data-form]').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  const em = $('input', f);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim())) { em.focus(); toast('Please enter a valid email address'); return; }
  f.hidden = true; f.nextElementSibling.hidden = false; sessionStorage.setItem('bopzi-v4-nudge', '1');
}));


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
  if (btn && btn.classList.contains('pc__add')) { btn.classList.add('is-added'); setTimeout(() => btn.classList.remove('is-added'), 1200); }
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
function openCart() { cartEl.classList.add('is-open'); scrim.classList.add('is-on'); cartEl.setAttribute('aria-hidden', 'false'); }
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
$$('.brands .shead, .rail, .best .shead, .bgrid, .gift .shead, .gb, .packs__side, .board, .why__art, .why__copy, .rsum, .revs__stack, .revs__copy, .ugc .shead, .steps, .faq__side, .chatw, .air, .ft__top').forEach(el => el.classList.add('reveal'));
const qio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-on'); qio.unobserve(e.target); } }), { threshold: .5 });
qio.observe($('.qtag'));
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .12 });
$$('.reveal').forEach(el => io.observe(el));

/* ---------------- init ---------------- */
renderTabs(); renderGrid(); renderGift(); renderPack(); renderCart();
if (document.fonts) document.fonts.ready.then(() => { movePill(); railUI(); });
})();
