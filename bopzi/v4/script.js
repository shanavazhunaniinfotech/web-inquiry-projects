/* ==========================================================
   BOPZI homepage, concept 4 · rev 3 (prototype logic)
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

/* ---------------- toast ---------------- */
let tt;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2600); }
document.addEventListener('click', e => { const b = e.target.closest('[data-toast]'); if (b) { e.preventDefault(); toast(b.dataset.toast); } });

/* ---------------- header ---------------- */
const hdr = $('#top');
const onScroll = () => hdr.classList.toggle('is-scrolled', scrollY > 10);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* ---------------- hero: auto-changing card deck (never pauses on hover) ---------------- */
const cards = $$('#deck .hc'), tabs = $$('#deckTabs .hx__tab'), N = cards.length, DUR = 6000;
let cur = 0, busy = false, auto;
function layout() {
  cards.forEach((c, i) => {
    const p = (i - cur + N) % N;
    c.style.setProperty('--p', p);
    c.classList.toggle('is-front', p === 0);
    c.setAttribute('aria-hidden', p !== 0);
  });
  tabs.forEach((t, i) => { t.classList.remove('is-on'); t.classList.toggle('is-done', i < cur); });
  void tabs[cur].offsetWidth; tabs[cur].classList.add('is-on');
}
function go(n, user) {
  n = (n + N) % N;
  if (n === cur || busy) return;
  const old = cards[cur];
  if ((n - cur + N) % N === 1) {
    busy = true; old.classList.add('is-leaving');
    setTimeout(() => { old.classList.remove('is-leaving'); busy = false; }, 1120);
  }
  cur = n; layout();
  if (user) restart();
}
function restart() { clearInterval(auto); auto = setInterval(() => go(cur + 1), DUR); }
document.documentElement.style.setProperty('--dur', DUR + 'ms');
tabs.forEach((t, i) => t.addEventListener('click', () => go(i, true)));
$('#deckNext').addEventListener('click', () => go(cur + 1, true));
$('#deckPrev').addEventListener('click', () => go(cur - 1, true));
cards.forEach((c, i) => c.addEventListener('click', e => { if (!c.classList.contains('is-front')) { e.preventDefault(); go(i, true); } }));
let tx = 0;
$('#deck').addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
$('#deck').addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 45) go(cur + (dx < 0 ? 1 : -1), true); });
layout(); restart();

/* ---------------- bestsellers ---------------- */
const F = { brand: 'all', age: 0, show: 8 };
let favs = new Set(JSON.parse(localStorage.getItem('bopzi-v4-favs') || '[]'));
const SEGS = [['all', 'All toys'], ['BOPZI', 'Squishies'], ['NeeDoh', 'NeeDoh'], ['MAGNA-TILES', 'MAGNA‑TILES']];
const list = () => P.filter(p => (F.brand === 'all' || p.brand === F.brand) && (!F.age || p.ages.includes(F.age))).sort((a, b) => rank(b) - rank(a));
function movePill() {
  const on = $('#seg .is-on'), pill = $('#segPill');
  pill.style.width = on.offsetWidth + 'px'; pill.style.transform = `translateX(${on.offsetLeft - 6}px)`;
  pill.style.left = '6px'; pill.style.background = F.brand === 'all' ? 'var(--ink)' : TINT[F.brand][1];
}
function renderSeg() {
  const byAge = P.filter(p => !F.age || p.ages.includes(F.age));
  $('#seg').innerHTML = '<i class="seg__pill" id="segPill"></i>' + SEGS.map(([k, l]) => `<button class="${F.brand === k ? 'is-on' : ''}" data-seg="${k}" role="tab" aria-selected="${F.brand === k}">${l}<sup>${k === 'all' ? byAge.length : byAge.filter(p => p.brand === k).length}</sup></button>`).join('');
  requestAnimationFrame(movePill);
}
function cardHTML(p, i) {
  const [t, c] = TINT[p.brand];
  return `<article class="ac" style="--t:${t};--c:${c};--s:${SOFT[p.brand]};--k:${i % 8}">
    <div class="ac__win">
      <span class="ac__rank">No.${i + 1}</span>
      ${p.badge ? `<span class="ac__badge ac__badge--${p.badge[0]}">${p.badge[1]}</span>` : ''}
      <button class="ac__fav${favs.has(p.id) ? ' is-on' : ''}" data-fav="${p.id}" aria-label="Save ${short(p.name)}"><svg><use href="#i-heart"/></svg></button>
      <img src="${img(p.id)}" alt="${p.name}" loading="lazy">
      <button class="ac__quick" data-add="${p.id}" aria-label="Add ${short(p.name)} to bag"><svg><use href="#i-bag"/></svg>Add to bag · ${fmt(p.price)}</button>
    </div>
    <div class="ac__info"><small>${brandLbl(p.brand)} · Ages ${Math.min(...p.ages)}+</small><h3>${short(p.name)}</h3>
      <div class="ac__row"><b>${fmt(p.price)}</b>${p.was ? `<s>${fmt(p.was)}</s>` : ''}${p.rating ? `<span class="stars">★ ${p.rating} (${p.reviews.toLocaleString()})</span>` : '<span class="stars">★ New this season</span>'}</div></div>
  </article>`;
}
function renderGrid() {
  const all = list(), shown = all.slice(0, F.show);
  $('#grid').innerHTML = shown.map(cardHTML).join('');
  $('#shopCount').textContent = `Showing ${shown.length} of ${all.length} toys`;
  $('#moreBtn').hidden = shown.length >= all.length;
}
function setBrand(b) { F.brand = b; F.show = 8; renderSeg(); renderGrid(); }
$('#seg').addEventListener('click', e => { const b = e.target.closest('[data-seg]'); if (b) setBrand(b.dataset.seg); });
$('#ages').addEventListener('click', e => {
  const b = e.target.closest('[data-age]'); if (!b) return;
  F.age = +b.dataset.age; F.show = 8;
  $$('#ages button').forEach(x => x.classList.toggle('is-on', x === b));
  renderSeg(); renderGrid();
});
$('#moreBtn').addEventListener('click', () => { F.show += 4; renderGrid(); });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-brand]'); if (b) { closeMenu(); setBrand(b.dataset.brand); }
  const f = e.target.closest('[data-fav]');
  if (f) { const id = f.dataset.fav; favs.has(id) ? favs.delete(id) : favs.add(id); f.classList.toggle('is-on'); localStorage.setItem('bopzi-v4-favs', JSON.stringify([...favs])); toast(favs.has(id) ? '♥ Saved to your wishlist' : 'Removed from your wishlist'); }
});
addEventListener('resize', movePill);

/* ---------------- brands: expanding posters ---------------- */
const posters = $$('.bp'), wide = matchMedia('(min-width: 1101px)');
function openPoster(p) { posters.forEach(x => { x.classList.toggle('is-open', x === p); $('.bp__spine', x).setAttribute('aria-expanded', x === p); }); }
posters.forEach(p => {
  p.addEventListener('mouseenter', () => { if (wide.matches) openPoster(p); });
  $('.bp__spine', p).addEventListener('click', () => openPoster(p));
  p.addEventListener('click', e => { if (!p.classList.contains('is-open') && wide.matches) openPoster(p); });
});

/* ---------------- gift finder: chat helper ---------------- */
const Q = { age: null, type: null, budget: null };
const AGE_LBL = { 3: '3–4', 5: '5–7', 8: '8–12', 13: '13+' };
const TYPE_LBL = { squish: 'squishing', fidget: 'fidgeting', build: 'building' };
const inBudget = p => Q.budget == null || Q.budget === 999 || (Q.budget === 20 ? p.price < 20 : p.price <= 40);
function picks() {
  const base = P.filter(p => (!Q.type || TYPE[p.brand] === Q.type));
  let m = base.filter(p => (!Q.age || p.ages.includes(Q.age)) && inBudget(p));
  if (m.length < 3) m = m.concat(base.filter(p => (!Q.age || p.ages.includes(Q.age)) && !m.includes(p)).sort((a, b) => a.price - b.price));
  if (m.length < 3) m = m.concat(base.filter(p => !m.includes(p)));
  const exact = m.filter(p => inBudget(p) && (!Q.age || p.ages.includes(Q.age))).sort((a, b) => rank(b) - rank(a));
  return exact.concat(m.filter(p => !exact.includes(p))).slice(0, 3);
}
const STEPS = [
  { k: 'age', q: "Hi! 👋 I'm Bopzi. Who's the lucky kid? How old are they?", o: [[3, '3–4 years'], [5, '5–7 years'], [8, '8–12 years'], [13, '13+']] },
  { k: 'type', q: 'Great age! What do they love most?', o: [['squish', '🍓 Squishing'], ['fidget', '🌀 Fidgeting'], ['build', '🏰 Building']] },
  { k: 'budget', q: "Perfect. And what's your budget?", o: [[20, 'Under $20'], [40, '$20–$40'], [999, 'Go big 🎁']] }
];
const log = $('#chatLog'), chips = $('#chatChips');
let cT = [];
const later = (fn, ms) => cT.push(setTimeout(fn, ms));
const scrollLog = () => { log.scrollTop = log.scrollHeight; };
function say(html, me) { const m = document.createElement('div'); m.className = 'msg' + (me ? ' msg--me' : ''); m.innerHTML = html; log.appendChild(m); scrollLog(); return m; }
function bot(html, then) {
  chips.innerHTML = '';
  const t = say('<i></i><i></i><i></i>'); t.classList.add('msg--typing');
  later(() => { t.remove(); say(html); if (then) then(); }, 800);
}
function ask(s) { bot(STEPS[s].q, () => { chips.innerHTML = STEPS[s].o.map(([v, l], k) => `<button class="chip" style="--k:${k}" data-s="${s}" data-v="${v}">${l}</button>`).join(''); }); }
function results() {
  const ps = picks();
  bot(`Here are my top 3 picks for a ${AGE_LBL[Q.age]} year old who loves ${TYPE_LBL[Q.type]} 🎁`, () => {
    const d = document.createElement('div'); d.className = 'picks';
    d.innerHTML = ps.map(p => `<div class="pick" style="--t:${TINT[p.brand][0]}"><img src="${img(p.id)}" alt=""><b>${short(p.name)}</b><span>${fmt(p.price)}<button data-add="${p.id}" aria-label="Add ${short(p.name)}"><svg><use href="#i-plus"/></svg></button></span></div>`).join('');
    log.appendChild(d); later(scrollLog, 60);
    chips.innerHTML = `<button class="chip chip--ac" data-all="${ps.map(p => p.id).join(',')}"><svg><use href="#i-bag"/></svg>Add all 3 to bag</button><button class="chip" data-restart>Start over</button>`;
  });
}
function resetChat() { cT.forEach(clearTimeout); cT = []; log.innerHTML = ''; Q.age = Q.type = Q.budget = null; ask(0); }
chips.addEventListener('click', e => {
  const c = e.target.closest('.chip'); if (!c) return;
  if (c.dataset.restart != null) return resetChat();
  if (c.dataset.all) {
    c.dataset.all.split(',').forEach(addLine); save(); renderCart(); bump(); openCart(); toast('✓ All 3 gifts added to your bag'); return;
  }
  const s = +c.dataset.s, st = STEPS[s];
  Q[st.k] = st.k === 'type' ? c.dataset.v : +c.dataset.v;
  say(c.textContent, true);
  s < 2 ? ask(s + 1) : results();
});
$('#chatReset').addEventListener('click', resetChat);
const chatIO = new IntersectionObserver(es => { if (es[0].isIntersecting) { resetChat(); chatIO.disconnect(); } }, { threshold: .35 });
chatIO.observe($('#chat'));

/* ---------------- squish packs: tier boxes ---------------- */
const BZ = P.filter(p => p.brand === 'BOPZI');
const TIERS = [
  { n: 2, name: 'The Duo', sub: 'Any 2 jumbo squishies', off: .1, ids: ['bopzi-peach', 'bopzi-peanut'] },
  { n: 3, name: 'The Trio', sub: 'Any 3 jumbo squishies', off: .15, hot: 'Most loved', ids: ['bopzi-strawberry', 'bopzi-cheese', 'bopzi-ghost-bow'] },
  { n: 5, name: 'The Squad', sub: 'Any 5 jumbo squishies', off: .2, hot2: 'Best value', ids: ['bopzi-dumpling-jumbo', 'bopzi-gold-coin', 'bopzi-strawberry', 'bopzi-glitter-coin', 'bopzi-cheese'] }
];
function tierHTML(t, i) {
  const was = t.ids.reduce((s, id) => s + byId(id).price, 0), now = was * (1 - t.off), mid = (t.n - 1) / 2, w = t.n === 5 ? 78 : t.n === 3 ? 96 : 108;
  return `<article class="tier${t.hot ? ' tier--hot' : ''}" data-tier="${i}">
    ${t.hot || t.hot2 ? `<span class="tier__flag">${t.hot || t.hot2}</span>` : ''}
    <div class="tier__top"><span class="tier__name">${t.name}</span><span class="tier__off">${t.off * 100}% off</span></div>
    <p class="tier__sub">${t.sub}</p>
    <div class="box"><i class="box__lid"></i><div class="box__items">${t.ids.map((id, k) => `<span style="--k:${k};--w:${w}px;--r:${(k - mid) * 9}deg;--y:${Math.abs(k - mid) * 12}px"><img src="${img(id)}" alt="${short(byId(id).name)}"></span>`).join('')}</div><div class="box__body"></div></div>
    <div class="tier__price"><b>${fmt(now)}</b><s>${fmt(was)}</s><span class="tier__save">Save ${fmt(was - now)}</span></div>
    <p class="tier__names">${t.ids.map(id => short(byId(id).name).replace(/^Jumbo\s|\sSquishy.*$/g, '')).join(' · ')}</p>
    <div class="tier__btns"><button class="tier__shuf" data-shuffle="${i}" aria-label="Shuffle flavours"><svg><use href="#i-return"/></svg></button><button class="btn btn--ink" data-tier-add="${i}"><svg><use href="#i-bag"/></svg>Add ${t.name.replace('The ', '')}</button></div>
  </article>`;
}
function renderTiers() { $('#tiers').innerHTML = TIERS.map(tierHTML).join(''); }
$('#tiers').addEventListener('click', e => {
  const s = e.target.closest('[data-shuffle]'), a = e.target.closest('[data-tier-add]');
  if (s) {
    const t = TIERS[+s.dataset.shuffle], pool = [...BZ].sort(() => Math.random() - .5);
    t.ids = pool.slice(0, t.n).map(p => p.id);
    const el = s.closest('.tier'); el.outerHTML = tierHTML(t, +s.dataset.shuffle);
  }
  if (a) {
    const t = TIERS[+a.dataset.tierAdd];
    t.ids.forEach(addLine); save(); renderCart(); bump(); openCart(); toast(`✓ ${t.name} added, ${t.off * 100}% off applied`);
  }
});

/* ---------------- why: count-up stats ---------------- */
const statIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; statIO.unobserve(e.target);
  const to = +e.target.dataset.count, t0 = performance.now();
  const tick = now => { const k = Math.min(1, (now - t0) / 1200); e.target.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}), { threshold: .6 });
$$('[data-count]').forEach(el => statIO.observe(el));

/* ---------------- reviews: wall of love (never pauses) ---------------- */
const REV = [
  { t: 'My son took the Jumbo Cheese to school and now the whole class wants one. It is ridiculously soft.', n: 'Danielle R.', loc: 'Ohio', id: 'bopzi-cheese' },
  { t: 'My twins built a whole ocean on the coffee table. Strong magnets, and it arrived in two days.', n: 'Marcus T.', loc: 'Texas', id: 'mt-coral-reef' },
  { t: 'The Nice Cube is her go-to when she feels overwhelmed. Checkout with Apple Pay took seconds.', n: 'Priya S.', loc: 'New Jersey', id: 'needoh-nice-cube' },
  { t: 'Bought four for my nieces. The strawberry is unbelievably squishy. Best stocking stuffers ever.', n: 'Kayla L.', loc: 'Florida', id: 'bopzi-strawberry' },
  { t: 'The ghost with the bow is the cutest thing. It rises so slowly, my daughter just sits and watches.', n: 'Jen M.', loc: 'Oregon', id: 'bopzi-ghost-bow' },
  { t: 'Classic 32 was the best gift this year. Our 4-year-old builds something new every single morning.', n: 'Omar K.', loc: 'Illinois', id: 'mt-classic32' },
  { t: 'I built a Trio pack and the discount just showed up in the bag. Easy, and shipping was quick.', n: 'Lauren B.', loc: 'Georgia', id: 'bopzi-dumpling-jumbo' },
  { t: 'The Color Change NeeDoh is a hit with my 9-year-old. It survived a full week of non-stop squeezing.', n: 'Chris D.', loc: 'Arizona', id: 'needoh-color-change' },
  { t: 'Gold coin squishy is now the reward jar prize in our house. Works like magic for chores.', n: 'Tasha W.', loc: 'Michigan', id: 'bopzi-gold-coin' }
];
function rvHTML(r, k) {
  const p = byId(r.id);
  return `<article class="rv${k % 3 === 1 ? ' rv--tint' : ''}" style="--t:${TINT[p.brand][0]}"><span class="stars">★★★★★</span><p>“${r.t}”</p><footer><img src="${img(p.id)}" alt=""><span><b>${r.n} · ${r.loc}</b><small>✓ Verified buyer</small></span></footer></article>`;
}
function renderWall() {
  $('#wall').innerHTML = [0, 1, 2].map(c => { const set = REV.slice(c * 3).concat(REV.slice(0, c * 3)).slice(0, 5); const h = set.map(rvHTML).join(''); return `<div class="wall__col">${h}${h}</div>`; }).join('');
}

/* ---------------- FAQ: flip cards ---------------- */
const FAQ = [
  { q: 'How fast will my order arrive?', s: 'Shipping', a: 'Orders placed by 2pm ET ship the same business day. Most US orders arrive in 2–5 days, and shipping is free over $49.', i: 't-ship', t: '#FFE1EE', b: '#FFC7DE', c: '#D81B70' },
  { q: 'Are your toys safe for little kids?', s: 'Safety', a: 'Yes. Every toy meets US toy safety standards. Check the age on each product, and squishies are best for ages 3 and up.', i: 't-safe', t: '#DDF4F5', b: '#A9E6EA', c: '#0B7F86' },
  { q: 'How do Squish Packs work?', s: 'Squish Packs', a: 'Add any 2, 3 or 5 BOPZI squishies to your bag and you save 10%, 15% or 20%. No code needed, it applies for you.', i: 'i-gift', t: '#FFF0C2', b: '#FFE08A', c: '#A86A00' },
  { q: "What if they don't love it?", s: 'Returns', a: 'Send it back within 30 days for a full refund. Returns are free and we keep the whole thing simple.', i: 't-return', t: '#ECE3FB', b: '#D9C3F5', c: '#7A35B5' },
  { q: 'Are the NeeDoh and MAGNA‑TILES® genuine?', s: 'Genuine brands', a: 'Always. We only stock 100% genuine NeeDoh and MAGNA‑TILES® products, sourced through official channels.', i: 'i-check', t: '#FFE1EE', b: '#FFC7DE', c: '#D81B70' },
  { q: 'Which payment methods do you take?', s: 'Payments', a: 'All major cards, PayPal, Shop Pay, Apple Pay and Google Pay. Checkout is fully secure and only takes a few seconds.', i: 'i-lock', t: '#DDF4F5', b: '#A9E6EA', c: '#0B7F86' }
];
function renderFlips() {
  $('#flips').innerHTML = FAQ.map((f, k) => `<button class="fc" style="--t:${f.t};--s:${f.b};--c:${f.c}" aria-pressed="false">
    <span class="fc__in">
      <span class="fc__f"><i class="brush${k % 2 ? ' brush--2' : ''}"></i><span class="fc__ico"><svg><use href="#${f.i}"/></svg></span><b>${f.q}</b><small><svg><use href="#i-return"/></svg>Tap to see the answer</small></span>
      <span class="fc__b"><b>${f.s}</b><p>${f.a}</p></span>
    </span></button>`).join('');
}
$('#flips').addEventListener('click', e => { const c = e.target.closest('.fc'); if (c) { c.classList.toggle('is-flip'); c.setAttribute('aria-pressed', c.classList.contains('is-flip')); } });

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
  if (btn && btn.classList.contains('ac__quick')) { btn.classList.add('is-added'); setTimeout(() => btn.classList.remove('is-added'), 1200); }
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
$$('.tr__list, .best__head, .agrid, .brands .head, .bx, .gift__copy, .chat, .packs .head, .tiers, .why .head, .orb, .stats, .love__side, .wall, .faqs .head, .flips, .askbar, .card-post, .ft__top, .ft__grid').forEach(el => el.classList.add('reveal'));
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .12 });
$$('.reveal').forEach(el => io.observe(el));
$$('.swash').forEach(el => io.observe(el));

/* ---------------- init ---------------- */
renderSeg(); renderGrid(); renderTiers(); renderWall(); renderFlips(); renderCart();
})();
