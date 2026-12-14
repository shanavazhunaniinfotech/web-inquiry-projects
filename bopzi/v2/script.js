/* ==========================================================
   BOPZI: homepage concept v2 (prototype logic)
   ========================================================== */
(() => {
'use strict';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const fmt = n => '$' + n.toFixed(2);
const INK = '#0A0812';
const img = f => `../images/products/${f}.jpg`;

/* ----------------------------------------------------------
   PRODUCTS
   BOPZI + NeeDoh: names, prices, ratings and photos from the client's
   Walmart listings. MAGNA-TILES: Walmart prices where listed, photos from
   the official MAGNA-TILES catalogue.
   ---------------------------------------------------------- */
const ALLAGES = [3, 5, 8, 13];
const P = [
  // ---- BOPZI (own brand)
  { id: 'bopzi-dumpling-jumbo', brand: 'BOPZI', name: 'BOPZI Jumbo Glitter Dumpling Squishy', price: 13.74, was: 24.99, img: 'bopzi-dumpling-jumbo', ages: ALLAGES, rating: 5, reviews: 3, badge: ['deal', 'Deal'], pop: 99, type: 'squish', calm: 1 },
  { id: 'bopzi-cheese', brand: 'BOPZI', name: 'BOPZI Jumbo Cheese Squishy, Yellow', price: 13.74, was: 24.99, img: 'bopzi-cheese', ages: ALLAGES, badge: ['deal', 'Deal'], pop: 98, type: 'squish', calm: 1 },
  { id: 'bopzi-strawberry', brand: 'BOPZI', name: 'BOPZI Jumbo Strawberry Squishy, Red', price: 13.74, was: 24.99, img: 'bopzi-strawberry', ages: ALLAGES, rating: 4.5, reviews: 6, badge: ['deal', 'Deal'], pop: 96, type: 'squish', calm: 1 },
  { id: 'bopzi-peach', brand: 'BOPZI', name: 'BOPZI Jumbo Peach Squishy', price: 13.74, was: 24.99, img: 'bopzi-peach', ages: ALLAGES, rating: 4, reviews: 5, badge: ['deal', 'Deal'], pop: 90, type: 'squish', calm: 1 },
  { id: 'bopzi-ghost-bow', brand: 'BOPZI', name: 'BOPZI Jumbo Ghost Squishy with Bow, White', price: 13.74, was: 24.99, img: 'bopzi-ghost-bow', ages: ALLAGES, badge: ['new', 'New'], pop: 92, type: 'squish', calm: 1 },
  { id: 'bopzi-peanut', brand: 'BOPZI', name: 'BOPZI Jumbo Peanut Squishy, Brown', price: 13.74, was: 24.99, img: 'bopzi-peanut', ages: ALLAGES, rating: 5, reviews: 1, badge: ['deal', 'Deal'], pop: 84, type: 'squish', calm: 1 },
  { id: 'bopzi-gold-coin', brand: 'BOPZI', name: 'BOPZI Gold Coin Slow-Rising Squishy', price: 13.74, was: 24.99, img: 'bopzi-gold-coin', ages: ALLAGES, badge: ['deal', 'Deal'], pop: 80, type: 'squish', calm: 1 },
  { id: 'bopzi-glitter-coin', brand: 'BOPZI', name: 'BOPZI Golden Glitter Coin Squishy', price: 13.74, was: 24.99, img: 'bopzi-glitter-coin', ages: ALLAGES, badge: ['new', 'New'], pop: 82, type: 'squish', calm: 1 },
  { id: 'bopzi-ghost', brand: 'BOPZI', name: 'BOPZI Jumbo Ghost Squishy, White', price: 13.74, was: 24.99, img: 'bopzi-ghost', ages: ALLAGES, pop: 60, type: 'squish', calm: 1, hidden: 1 },
  { id: 'bopzi-dumpling-small', brand: 'BOPZI', name: 'BOPZI Glitter Dumpling Squishy, Small', price: 13.74, was: 24.99, img: 'bopzi-dumpling-small', ages: ALLAGES, pop: 58, type: 'squish', calm: 1, hidden: 1 },
  { id: 'bopzi-butter-4pk', brand: 'BOPZI', name: 'BOPZI Butter Squishy, 4 Pack', price: 13.74, img: 'bopzi-butter-4pk', ages: ALLAGES, rating: 5, reviews: 2, pop: 40, type: 'squish', oos: 1 },
  // ---- NeeDoh
  { id: 'needoh-nice-cube', brand: 'NeeDoh', name: 'NeeDoh Nice Cube Squish Toy, Blue', price: 29.90, img: 'needoh-nice-cube', ages: ALLAGES, rating: 4.6, reviews: 3213, badge: ['best', 'Best seller'], pop: 97, type: 'squish', calm: 1 },
  { id: 'needoh-color-change', brand: 'NeeDoh', name: 'NeeDoh Color Change Fidget Toy', price: 33.90, img: 'needoh-color-change', ages: [5, 8, 13], rating: 4.7, reviews: 4477, pop: 93, type: 'squish', calm: 1 },
  { id: 'needoh-nice-ice-baby', brand: 'NeeDoh', name: 'NeeDoh Nice Ice Baby Mini Cube', price: 16.99, img: 'needoh-nice-ice-baby', ages: [5, 8, 13], rating: 4.3, reviews: 1277, badge: ['carts', 'In 2K+ carts'], pop: 91, type: 'squish', calm: 1 },
  { id: 'needoh-nice-cube-glow', brand: 'NeeDoh', name: 'NeeDoh Nice Cube Glow, 2.25-Inch', price: 29.99, was: 34.99, img: 'needoh-nice-cube-glow', ages: [5, 8, 13], rating: 4.5, reviews: 208, pop: 85, type: 'squish', calm: 1 },
  { id: 'needoh-gummy-bear', brand: 'NeeDoh', name: 'NeeDoh Gummy Bear Jumbo Squishy', price: 34.99, img: 'needoh-gummy-bear', ages: [3, 5, 8], rating: 4.4, reviews: 129, stock: 5, pop: 83, type: 'squish', calm: 1 },
  { id: 'needoh-gumdrop', brand: 'NeeDoh', name: 'NeeDoh Gumdrop Sensory Toy', price: 29.99, img: 'needoh-gumdrop', ages: [3, 5, 8], rating: 4.3, reviews: 589, pop: 81, type: 'squish', calm: 1 },
  { id: 'needoh-nice-cream-cone', brand: 'NeeDoh', name: 'NeeDoh Nice Cream Cone', price: 32.90, was: 42.90, img: 'needoh-nice-cream-cone', ages: [5, 8, 13], rating: 4.5, reviews: 360, stock: 4, pop: 79, type: 'squish', calm: 1 },
  { id: 'needoh-nice-ice-baby-4pk', brand: 'NeeDoh', name: 'NeeDoh Nice Ice Baby, 4 Pack', price: 41.99, img: 'needoh-nice-ice-baby-4pk', ages: [8, 13], rating: 4.6, reviews: 2895, badge: ['best', 'Best seller'], pop: 78, type: 'squish', calm: 1 },
  { id: 'needoh-teenie-cool-cats', brand: 'NeeDoh', name: 'NeeDoh Teenie Cool Cats, 3 Pack', price: 39.99, img: 'needoh-teenie-cool-cats', ages: [5, 8, 13], rating: 4.6, reviews: 509, badge: ['best', 'Best seller'], pop: 74, type: 'squish', calm: 1 },
  { id: 'needoh-mello-mallow', brand: 'NeeDoh', name: 'NeeDoh Mello Mallow', price: 37.99, img: 'needoh-mello-mallow', ages: [8, 13], rating: 4.6, reviews: 125, pop: 70, type: 'squish', calm: 1 },
  { id: 'needoh-nice-sicle', brand: 'NeeDoh', name: 'NeeDoh Nice-Sicle Stress Ball', price: 39.00, img: 'needoh-nice-sicle', ages: [8, 13], rating: 4.6, reviews: 289, pop: 66, type: 'squish', calm: 1 },
  { id: 'needoh-fuzz-ball', brand: 'NeeDoh', name: 'NeeDoh Fuzz Ball, Flower Power', price: 39.90, img: 'needoh-fuzz-ball', ages: [8, 13], rating: 4.5, reviews: 240, stock: 6, pop: 62, type: 'squish', calm: 1 },
  { id: 'needoh-cloud-pleaser', brand: 'NeeDoh', name: 'NeeDoh Cloud Pleaser Squish', price: 46.99, img: 'needoh-cloud-pleaser', ages: [8, 13], rating: 4.5, reviews: 76, stock: 8, pop: 55, type: 'squish', calm: 1 },
  // ---- MAGNA-TILES
  { id: 'mt-coral-reef', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Coral Reef 25-Piece Set', price: 27.99, was: 39.99, img: 'mt-coral-reef', ages: [3, 5, 8], rating: 4.9, reviews: 69, badge: ['carts', 'In 200+ carts'], pop: 95, type: 'build' },
  { id: 'mt-rail-racers', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Rail Racers 33-Piece Set', price: 34.97, was: 39.98, img: 'mt-rail-racers', ages: [5, 8], rating: 4.7, reviews: 216, badge: ['deal', 'Rollback'], pop: 94, type: 'build' },
  { id: 'mt-combo62', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Combo 62-Piece Set', price: 49.99, img: 'mt-combo62', ages: [3, 5, 8], rating: 4.8, reviews: 63, pop: 89, type: 'build' },
  { id: 'mt-travel', brand: 'MAGNA-TILES', name: 'MAGNA-TILES microMAGS Travel Set', price: 19.97, img: 'mt-travel', ages: [5, 8, 13], rating: 4.8, reviews: 388, badge: ['carts', '100+ bought yesterday'], pop: 88, type: 'build' },
  { id: 'mt-classic32', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Classic 32-Piece Set', price: 49.99, img: 'mt-classic32', ages: [3, 5], rating: 4.9, reviews: 1021, pop: 87, type: 'build' },
  { id: 'mt-combo20', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Combo 20-Piece Set', price: 19.97, img: 'mt-combo20', ages: [3, 5], rating: 4.8, reviews: 238, pop: 86, type: 'build' },
  { id: 'mt-castle25', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Castle 25-Piece Set', price: 39.99, img: 'mt-castle25', ages: [3, 5, 8], rating: 4.8, reviews: 99, pop: 77, type: 'build' },
  { id: 'mt-classic100', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Classic 100-Piece Set', price: 119.99, img: 'mt-classic100', ages: [3, 5, 8], rating: 4.9, reviews: 1308, badge: ['best', 'Top gift'], pop: 76, type: 'build' },
  { id: 'mt-cubes', brand: 'MAGNA-TILES', name: 'MAGNA-TILES microMAGS Cubes 9-Piece', price: 13.99, img: 'mt-cubes', ages: [5, 8, 13], rating: 4.7, reviews: 53, pop: 73, type: 'build' },
  { id: 'mt-space', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Space 32-Piece Set', price: 49.99, img: 'mt-space', ages: [5, 8], rating: 4.8, reviews: 412, pop: 72, type: 'build' },
  { id: 'mt-castle-dlx', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Castle Deluxe 48-Piece Set', price: 69.99, img: 'mt-castle-dlx', ages: [5, 8], rating: 4.8, reviews: 335, pop: 68, type: 'build' },
  { id: 'mt-downhill', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Downhill Duo 40-Piece Set', price: 69.97, img: 'mt-downhill', ages: [5, 8], rating: 4.7, reviews: 31, pop: 64, type: 'build' },
  { id: 'mt-builder-xl', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Builder XL 50-Piece Set', price: 99.99, img: 'mt-builder-xl', ages: [3, 5, 8], rating: 4.8, reviews: 17, pop: 52, type: 'build' }
];
// side-cart add-ons
const EXTRA = [
  { id: 'mt-cars', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Cars Expansion, 2 Piece', price: 14.99, img: 'mt-cars', tag: 'Add-on' },
  { id: 'mt-bin', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Storage Bin', price: 24.99, img: 'mt-bin', tag: 'Pairs well' }
];
const ALL = [...P, ...EXTRA];
const byId = id => ALL.find(p => p.id === id);
const UPSELL = ['bopzi-glitter-coin', 'needoh-nice-ice-baby', 'mt-cubes', 'mt-cars', 'mt-bin', 'bopzi-gold-coin'];
const GIFT = byId('bopzi-dumpling-small');
const visible = P.filter(p => !p.hidden);

/* ----------------------------------------------------------
   MINI MONSTER (Bop avatar, drawn from the logo's "O")
   ---------------------------------------------------------- */
const monster = (() => {
  let n = 0;
  return () => {
    const u = 'm' + (++n), cx = 150, cy = 150, r = 136, k = 34; let d = '';
    for (let i = 0; i <= k * 2; i++) { const a = Math.PI * 2 * i / (k * 2) - Math.PI / 2, rr = i % 2 ? r * .86 : r; d += (i ? (i % 2 ? 'Q' : ' ') : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1) + ' '; }
    return `<svg viewBox="0 0 300 300" aria-hidden="true"><defs><radialGradient id="${u}" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#FF9BCB"/><stop offset="1" stop-color="#E01F7E"/></radialGradient></defs>
    <path d="${d}Z" fill="url(#${u})" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>
    <circle cx="100" cy="138" r="36" fill="#fff" stroke="${INK}" stroke-width="9"/><circle cx="200" cy="138" r="38" fill="#fff" stroke="${INK}" stroke-width="9"/>
    <circle cx="108" cy="144" r="19" fill="${INK}"/><circle cx="208" cy="144" r="20" fill="${INK}"/><circle cx="114" cy="136" r="6" fill="#fff"/><circle cx="214" cy="136" r="6.5" fill="#fff"/>
    <path d="M122 196 Q150 228 178 196Z" fill="${INK}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M134 198 l7 15 l7 -15Z" fill="#fff"/></svg>`;
  };
})();
$$('[data-art="mini-monster"]').forEach(el => el.innerHTML = monster());

/* ----------------------------------------------------------
   UTILITY BAR ROTATOR + HEADER
   ---------------------------------------------------------- */
const rot = $$('.annc__msgs p'); let ri = 0, rotT;
function annc(dir = 1) {
  const cur = rot[ri];
  cur.classList.toggle('rev', dir < 0); cur.classList.add('is-out'); cur.classList.toggle('is-on', false);
  setTimeout(() => { cur.classList.toggle('is-out', false); cur.classList.toggle('rev', false); }, 650);
  ri = (ri + dir + rot.length) % rot.length; rot[ri].classList.add('is-on');
  clearInterval(rotT); rotT = setInterval(annc, 4200);
}
rotT = setInterval(annc, 4200);
$$('[data-annc]').forEach(b => b.addEventListener('click', () => annc(+b.dataset.annc)));
$('.annc__loc').addEventListener('click', () => toast('🇺🇸 Shipping to the United States in USD'));

/* ----------------------------------------------------------
   HERO SLIDER (auto-advance with ring progress, swipe, keys)
   ---------------------------------------------------------- */
(() => {
  const hero = $('#hero'), slides = $$('.hslide', hero), dots = $$('.hero__dots button', hero), DUR = 7000;
  let cur = 0, t0 = Date.now(), left = DUR, timer, paused = false;
  function go(n) {
    slides[cur].classList.toggle('is-on', false); dots[cur].classList.toggle('is-on', false);
    cur = (n + slides.length) % slides.length;
    slides[cur].classList.add('is-on');
    const d = dots[cur]; void d.offsetWidth; d.classList.add('is-on');
    $$('img[loading="lazy"]', slides[(cur + 1) % slides.length]).forEach(i => i.loading = 'eager');
    schedule(DUR);
  }
  function schedule(ms) { clearTimeout(timer); left = ms; t0 = Date.now(); if (!paused) timer = setTimeout(() => go(cur + 1), ms); }
  function pause(p) {
    if (p === paused) return; paused = p; hero.classList.toggle('is-paused', p);
    if (p) { clearTimeout(timer); left -= Date.now() - t0; } else schedule(Math.max(left, 600));
  }
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  hero.addEventListener('mouseenter', () => pause(true));
  hero.addEventListener('mouseleave', () => pause(false));
  document.addEventListener('visibilitychange', () => pause(document.hidden));
  let sx = null;
  hero.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); sx = null; });
  hero.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1); });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { paused = true; hero.classList.add('is-paused'); }
  schedule(DUR);
})();
const header = $('.header');
addEventListener('scroll', () => header.classList.toggle('is-stuck', scrollY > 30), { passive: true });

const menu = $('#menu');
const closeMenu = () => { menu.classList.remove('is-open'); menu.setAttribute('aria-hidden', 'true'); };
$('[data-open-menu]').addEventListener('click', () => { menu.classList.add('is-open'); menu.setAttribute('aria-hidden', 'false'); });
$$('[data-close-menu]').forEach(b => b.addEventListener('click', closeMenu));
menu.addEventListener('click', e => { if (e.target === menu) closeMenu(); });

/* ----------------------------------------------------------
   SEARCH OVERLAY
   ---------------------------------------------------------- */
const search = $('#search'), sIn = $('#searchInput'), sOut = $('#searchResults');
const openSearch = () => { search.classList.add('is-open'); search.setAttribute('aria-hidden', 'false'); renderSearch(); setTimeout(() => sIn.focus(), 80); };
const closeSearch = () => { search.classList.remove('is-open'); search.setAttribute('aria-hidden', 'true'); };
function renderSearch() {
  const q = sIn.value.trim().toLowerCase();
  let hits = q ? visible.filter(p => (p.name + ' ' + p.brand).toLowerCase().includes(q) || (q.includes('under') && p.price < 20)) : [...visible].sort((a, b) => b.pop - a.pop);
  hits = hits.slice(0, 8);
  sOut.innerHTML = hits.length ? hits.map(p => `<div class="sr" data-add="${p.id}" data-no-open><img src="${img(p.img)}" alt=""><span><b>${p.name}</b><small>${fmt(p.price)} · tap to add</small></span></div>`).join('') : `<p class="sr-none">No matches for “${sIn.value.replace(/</g, '')}”. Try “cube”, “squishy” or “tiles”.</p>`;
}
sIn.addEventListener('input', renderSearch);
$$('.search__chips button').forEach(b => b.addEventListener('click', () => { sIn.value = b.textContent; renderSearch(); }));
$$('[data-open-search]').forEach(b => b.addEventListener('click', openSearch));
$$('[data-close-search]').forEach(b => b.addEventListener('click', closeSearch));
search.addEventListener('click', e => { if (e.target === search) closeSearch(); });
document.addEventListener('keydown', e => {
  if (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
  if (e.key === 'Escape') { closeSearch(); closeCart(); closeOffer(); closeMenu(); }
});

/* ----------------------------------------------------------
   PRODUCT GRID
   ---------------------------------------------------------- */
const F = { brand: 'all', age: 'all', u20: false, sort: 'pop', q: '' };
const PAGE = 8; let shown = PAGE;
const grid = $('#productGrid');
const favs = new Set(JSON.parse(localStorage.getItem('bopzi-favs') || '[]'));
const stars = r => '★★★★★'.slice(0, Math.round(r)) + '☆☆☆☆☆'.slice(0, 5 - Math.round(r));
const plus = '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>';

function cardHTML(p) {
  const save = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
  const badges = [];
  if (p.badge) badges.push(`<span class="pb pb--${p.badge[0]}">${p.badge[1]}</span>`);
  if (p.oos) badges.push('<span class="pb">Sold out</span>');
  const rating = p.rating && p.rating >= 4 ? `<div class="pcard__rating"><span class="stars">${stars(p.rating)}</span>${p.rating.toFixed(1)} <small>(${p.reviews.toLocaleString()})</small></div>` : `<div class="pcard__new">✦ New arrival</div>`;
  return `<article class="pcard${p.oos ? ' pcard--out' : ''}">
    <div class="pcard__media">
      <img src="${img(p.img)}" alt="${p.name}" loading="lazy">
      <div class="pbadges">${badges.join('')}</div>
      <button class="pfav ${favs.has(p.id) ? 'is-on' : ''}" data-fav="${p.id}" aria-label="Save ${p.name}"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></button>
      ${p.oos ? `<button class="padd" data-notify="${p.id}">Notify me when back</button>` : `<button class="padd" data-add="${p.id}">${plus} Add to bag · ${fmt(p.price)}</button><button class="pcard__mob" data-add="${p.id}" aria-label="Add ${p.name}">${plus}</button>`}
    </div>
    <div class="pcard__body">
      <span class="pcard__brand">${p.brand}</span>
      <h3 class="pcard__name">${p.name}</h3>
      ${rating}
      <div class="pcard__price"><b class="${p.was ? 'is-now' : ''}">${p.was ? 'Now ' : ''}${fmt(p.price)}</b>${p.was ? `<s>${fmt(p.was)}</s><em>-${save}%</em>` : ''}</div>
      ${p.stock ? `<div class="pcard__stock">Only ${p.stock} left</div>` : p.oos ? '<div class="pcard__stock">Out of stock</div>' : `<div class="pcard__ship">Arrives <b>${arrive()}</b></div>`}
    </div>
  </article>`;
}
function filtered() {
  const list = visible.filter(p =>
    (F.brand === 'all' || p.brand === F.brand) &&
    (F.age === 'all' || p.ages.includes(+F.age)) &&
    (!F.u20 || p.price < 20) &&
    (!F.q || p.name.toLowerCase().includes(F.q.toLowerCase())));
  const s = {
    pop: (a, b) => (a.oos - b.oos) || b.pop - a.pop,
    low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price,
    save: (a, b) => ((b.was || b.price) - b.price) - ((a.was || a.price) - a.price),
    rating: (a, b) => ((b.rating || 0) * Math.log10((b.reviews || 1) + 9)) - ((a.rating || 0) * Math.log10((a.reviews || 1) + 9))
  }[F.sort];
  return list.sort((a, b) => (a.oos || 0) - (b.oos || 0) || s(a, b));
}
function renderGrid() {
  const list = filtered();
  const page = list.slice(0, shown);
  grid.innerHTML = page.map(cardHTML).join('');
  $$('.pcard', grid).forEach((c, i) => c.style.animationDelay = (i % PAGE * 0.04) + 's');
  $('#gridEmpty').hidden = list.length > 0;
  $('#shopCount').textContent = `${list.length} toys`;
  const more = $('.grid__more');
  more.hidden = !list.length;
  $('#moreText').textContent = `Showing ${page.length} of ${list.length} toys`;
  $('#moreBar').style.width = (page.length / Math.max(1, list.length) * 100) + '%';
  $('#loadMore').hidden = page.length >= list.length;
}
$('#loadMore').addEventListener('click', () => { shown += PAGE; renderGrid(); });

// brand segmented control
const seg = $('.seg'), pill = $('.seg__pill');
function moveSeg() { const on = $('.seg button.is-on'); pill.style.width = on.offsetWidth + 'px'; pill.style.transform = `translateX(${on.offsetLeft - 5}px)`; }
function setBrand(b) { F.brand = b; $$('.seg button').forEach(x => x.classList.toggle('is-on', x.dataset.brand === b)); moveSeg(); }
seg.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; setBrand(b.dataset.brand); shown = PAGE; renderGrid(); });
addEventListener('resize', moveSeg);
document.fonts && document.fonts.ready.then(moveSeg);

function setAge(v) { F.age = v; $$('.toolbar__chips .chip').forEach(c => c.classList.toggle('is-on', c.dataset.val === String(v))); }
$('.toolbar__chips').addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; setAge(c.dataset.val); shown = PAGE; renderGrid(); });
$('#under20').addEventListener('change', e => { F.u20 = e.target.checked; shown = PAGE; renderGrid(); });
$('#sortSelect').addEventListener('change', e => { F.sort = e.target.value; shown = PAGE; renderGrid(); });
function resetFilters() { setBrand('all'); setAge('all'); F.u20 = false; F.q = ''; F.sort = 'pop'; $('#under20').checked = false; $('#sortSelect').value = 'pop'; shown = PAGE; }
$('#resetFilters').addEventListener('click', () => { resetFilters(); renderGrid(); });

// links anywhere that pre-filter the grid
document.addEventListener('click', e => {
  const a = e.target.closest('[data-filter-brand],[data-filter-age],[data-filter-price],[data-filter-sort],[data-filter-q]');
  if (!a) return;
  resetFilters();
  if (a.dataset.filterBrand) setBrand(a.dataset.filterBrand);
  if (a.dataset.filterAge) setAge(a.dataset.filterAge);
  if (a.dataset.filterPrice) { F.u20 = true; $('#under20').checked = true; }
  if (a.dataset.filterSort) { F.sort = a.dataset.filterSort; $('#sortSelect').value = F.sort; }
  if (a.dataset.filterQ) F.q = a.dataset.filterQ;
  renderGrid();
});
$$('.agecard').forEach(b => b.addEventListener('click', () => {
  resetFilters(); setAge(b.dataset.age); renderGrid();
  $('#shop').scrollIntoView({ behavior: 'smooth' });
}));
$$('[data-age-count]').forEach(el => el.textContent = visible.filter(p => p.ages.includes(+el.dataset.ageCount)).length);

grid.addEventListener('click', e => {
  const f = e.target.closest('[data-fav]');
  if (f) {
    const id = f.dataset.fav;
    favs.has(id) ? favs.delete(id) : favs.add(id);
    f.classList.toggle('is-on', favs.has(id)); f.classList.remove('pop'); void f.offsetWidth; f.classList.add('pop');
    localStorage.setItem('bopzi-favs', JSON.stringify([...favs])); updateFavDot();
    toast(favs.has(id) ? '♥ Saved to your wishlist' : 'Removed from wishlist');
  }
  const n = e.target.closest('[data-notify]');
  if (n) { n.textContent = '✓ We\'ll email you'; toast('We\'ll let you know the moment it\'s back'); }
});
function updateFavDot() { const d = $('[data-fav-count]'); if (d) d.hidden = !favs.size; }

/* ----------------------------------------------------------
   HERO: press & hold to squish
   ---------------------------------------------------------- */
$$('.squishy').forEach(im => {
  const on = () => im.classList.add('is-squished'), off = () => im.classList.remove('is-squished');
  im.parentElement.addEventListener('pointerdown', on);
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => im.parentElement.addEventListener(ev, off));
});

/* ----------------------------------------------------------
   CART
   ---------------------------------------------------------- */
const FREE_SHIP = 49, GIFT_AT = 75, SHIP_FEE = 5.99, WRAP = 3.99;
let cart = JSON.parse(localStorage.getItem('bopzi-dark-cart') || '[]').filter(l => byId(l.id));
let code = localStorage.getItem('bopzi-code') || '';
let lastRemoved = null, prevSub = null, reserveEnd = 0;
const body = document.body;
const sub = () => cart.reduce((s, l) => s + l.price * l.qty, 0);
const save = () => localStorage.setItem('bopzi-dark-cart', JSON.stringify(cart));

function addToCart(id, o = {}) {
  const p = byId(id); if (!p || p.oos) return;
  const price = o.price ?? p.price;
  const ex = cart.find(l => l.id === id && l.price === price);
  ex ? ex.qty++ : cart.push({ id, qty: 1, price, was: p.was || (price < p.price ? p.price : null), tag: o.tag || '' });
  if (!reserveEnd) reserveEnd = Date.now() + 6e5;
  save(); renderCart(); bump();
}
function bump() { $$('[data-cart-count]').forEach(c => { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }); }
function totals() {
  const s = sub(), disc = code === 'WILD20' ? s * .2 : 0, after = s - disc;
  const wrap = $('#giftWrap').checked ? WRAP : 0, ship = after >= FREE_SHIP || !cart.length ? 0 : SHIP_FEE;
  const savings = cart.reduce((t, l) => t + ((l.was || l.price) - l.price) * l.qty, 0) + disc + (after >= GIFT_AT ? GIFT.price : 0);
  return { s, disc, after, wrap, ship, total: after + wrap + ship, savings };
}
const trash = '<svg viewBox="0 0 24 24"><path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/></svg>';
function renderCart() {
  const t = totals(), count = cart.reduce((s, l) => s + l.qty, 0);
  $$('[data-cart-count]').forEach(c => c.textContent = count);
  $$('[data-cart-sub]').forEach(c => c.textContent = fmt(t.after));
  $('.appbar__count').style.display = count ? '' : 'none';
  $('#cartQty').textContent = count ? `(${count})` : '';
  body.classList.toggle('cart-empty', !cart.length);
  $('#cartEmpty').hidden = !!cart.length;

  const rows = cart.map((l, i) => {
    const p = byId(l.id);
    return `<li class="ci" data-i="${i}"><div class="ci__img"><img src="${img(p.img)}" alt=""></div>
      <div><div class="ci__sub">${p.brand}</div><div class="ci__name">${p.name}</div>${l.tag ? `<span class="ci__tag">${l.tag}</span>` : ''}
      <div class="qty"><button data-q="-1" aria-label="Decrease">−</button><span>${l.qty}</span><button data-q="1" aria-label="Increase">+</button></div></div>
      <div class="ci__right"><div class="ci__price"><b>${fmt(l.price * l.qty)}</b>${l.was ? `<s>${fmt(l.was * l.qty)}</s>` : ''}</div><button class="ci__rm" data-rm aria-label="Remove">${trash}</button></div></li>`;
  });
  if (t.after >= GIFT_AT) rows.push(`<li class="ci ci--gift"><div class="ci__img"><img src="${img(GIFT.img)}" alt=""></div><div><div class="ci__sub">Free gift unlocked</div><div class="ci__name">${GIFT.name}</div><span class="ci__tag">🎁 On us</span></div><div class="ci__right"><div class="ci__price"><b>FREE</b><s>${fmt(GIFT.price)}</s></div></div></li>`);
  $('#cartItems').innerHTML = rows.join('');

  $('#goalFill').style.width = Math.min(100, t.after / GIFT_AT * 100) + '%';
  $('#pt1').classList.toggle('is-hit', t.after >= FREE_SHIP);
  $('#pt2').classList.toggle('is-hit', t.after >= GIFT_AT);
  const gm = $('#goalMsg'), goal = $('#cartGoal');
  goal.classList.toggle('is-win', t.after >= GIFT_AT);
  gm.innerHTML = t.after < FREE_SHIP ? `You're <b>${fmt(FREE_SHIP - t.after)}</b> away from <b>free shipping</b>`
    : t.after < GIFT_AT ? `Free shipping unlocked ✓ Add <b>${fmt(GIFT_AT - t.after)}</b> for a <b>free BOPZI squishy</b>`
    : '🎉 Free shipping + a free BOPZI squishy unlocked!';
  if (prevSub !== null && cart.length) {
    if (prevSub < FREE_SHIP && t.after >= FREE_SHIP) { confetti(); toast('🚚 Free shipping unlocked!'); }
    else if (prevSub < GIFT_AT && t.after >= GIFT_AT) { confetti(); toast('🎁 Free squishy added to your bag'); }
  }
  prevSub = t.after;

  // smart add: the cheapest item that closes the gap
  const sm = $('#smartAdd'), target = t.after < FREE_SHIP ? FREE_SHIP : t.after < GIFT_AT ? GIFT_AT : 0;
  if (cart.length && target) {
    const gap = target - t.after;
    const pick = [...UPSELL.map(byId), ...visible].filter(p => p && !p.oos && !cart.some(l => l.id === p.id) && p.price >= gap).sort((a, b) => a.price - b.price)[0];
    if (pick && pick.price - gap < 22) {
      sm.innerHTML = `<img src="${img(pick.img)}" alt=""><p>Add <b>${pick.name}</b> (${fmt(pick.price)}) and unlock <em>${target === FREE_SHIP ? 'free shipping' : 'a free squishy'}</em></p><button class="btn btn--ink" data-add="${pick.id}" data-no-open>Add</button>`;
      sm.hidden = false;
    } else sm.hidden = true;
  } else sm.hidden = true;

  $('#upsellTrack').innerHTML = UPSELL.map(byId).map(p => {
    const added = cart.some(l => l.id === p.id);
    return `<div class="up"><div class="up__img">${p.tag ? `<em>${p.tag}</em>` : p.was ? `<em>-${Math.round((1 - p.price / p.was) * 100)}%</em>` : ''}<img src="${img(p.img)}" alt=""></div><b>${p.name}</b><div class="up__price">${fmt(p.price)}${p.was ? `<s>${fmt(p.was)}</s>` : ''}</div><button data-add="${p.id}" data-no-open class="${added ? 'is-added' : ''}">${added ? '✓ Added' : '+ Add'}</button></div>`;
  }).join('');

  $('#sumSub').textContent = fmt(t.s);
  $('#sumSave').textContent = '−' + fmt(t.savings);
  $('#sumSaveRow').style.display = t.savings > 0 ? '' : 'none';
  $('#sumShip').innerHTML = t.ship ? fmt(t.ship) : '<b style="color:var(--green)">FREE</b>';
  $('#sumTotal').textContent = fmt(t.total);
  $('#codeMsg').textContent = code ? `✓ ${code} applied: 20% off (−${fmt(t.disc)})` : '';
}
$('#cartItems').addEventListener('click', e => {
  const li = e.target.closest('.ci[data-i]'); if (!li) return;
  const i = +li.dataset.i, q = e.target.closest('[data-q]');
  if (q) { cart[i].qty += +q.dataset.q; if (cart[i].qty < 1) return removeLine(i, li); save(); renderCart(); }
  if (e.target.closest('[data-rm]')) removeLine(i, li);
});
function removeLine(i, li) {
  lastRemoved = { line: cart[i], i }; li.classList.add('is-out');
  setTimeout(() => {
    cart.splice(i, 1); save(); renderCart();
    $('#undoText').textContent = `Removed ${byId(lastRemoved.line.id).name.replace(/^(BOPZI|NeeDoh|MAGNA-TILES) /, '')}`;
    $('#cartUndo').hidden = false; clearTimeout(removeLine.t); removeLine.t = setTimeout(() => $('#cartUndo').hidden = true, 5000);
  }, 260);
}
$('#undoBtn').addEventListener('click', () => { if (!lastRemoved) return; cart.splice(lastRemoved.i, 0, lastRemoved.line); lastRemoved = null; $('#cartUndo').hidden = true; save(); renderCart(); });
$$('[data-up]').forEach(b => b.addEventListener('click', () => $('#upsellTrack').scrollBy({ left: b.dataset.up * 200, behavior: 'smooth' })));
$('#giftWrap').addEventListener('change', renderCart);
$('#codeForm').addEventListener('submit', e => {
  e.preventDefault();
  const v = $('#codeInput').value.trim().toUpperCase();
  if (v === 'WILD20') { applyCode(); toast('🎉 20% off applied'); }
  else { const m = $('#codeMsg'); m.textContent = 'That code didn\'t work. Try WILD20'; m.style.color = 'var(--red)'; setTimeout(() => m.style.color = '', 2500); }
});
function applyCode() { code = 'WILD20'; localStorage.setItem('bopzi-code', code); renderCart(); $('#offerChip').hidden = true; }
$('#checkoutBtn').addEventListener('click', () => toast('🔒 Prototype: continues to Shopify checkout'));
$$('.xp').forEach(b => b.addEventListener('click', () => toast(`⚡ Prototype: opens ${b.getAttribute('aria-label')}`)));

const openCart = () => { body.classList.add('cart-open'); $('#cart').setAttribute('aria-hidden', 'false'); };
function closeCart() { body.classList.remove('cart-open'); $('#cart').setAttribute('aria-hidden', 'true'); }
document.addEventListener('click', e => {
  if (e.target.closest('[data-open-cart]')) { e.preventDefault(); openCart(); }
  if (e.target.closest('[data-close-cart]')) closeCart();
  const add = e.target.closest('[data-add]');
  if (add) {
    e.preventDefault();
    const p = byId(add.dataset.add);
    flyToCart(add, p); addToCart(p.id);
    if (add.classList.contains('padd') || add.classList.contains('pcard__mob')) {
      const old = add.innerHTML; add.classList.add('is-done'); add.innerHTML = add.classList.contains('padd') ? '✓ Added' : '✓';
      setTimeout(() => { add.classList.remove('is-done'); add.innerHTML = old; }, 1400);
    }
    if (add.dataset.noOpen === undefined) setTimeout(openCart, 480); else toast(`Added ${p.name.replace(/^(BOPZI|NeeDoh|MAGNA-TILES) /, '')}`);
  }
});
let ty = null;
$('.cart__head').addEventListener('touchstart', e => ty = e.touches[0].clientY, { passive: true });
$('.cart__head').addEventListener('touchend', e => { if (ty !== null && e.changedTouches[0].clientY - ty > 60) closeCart(); ty = null; });

function flyToCart(from, p) {
  const src = from.closest('.pcard')?.querySelector('.pcard__media') || from;
  const r = src.getBoundingClientRect();
  const tgt = [...$$('.appbar [data-open-cart]'), $('.bagbtn')].find(t => t && t.offsetParent);
  if (!tgt || !p) return;
  const tr = tgt.getBoundingClientRect();
  const f = document.createElement('div'); f.className = 'fly'; f.innerHTML = `<img src="${img(p.img)}" alt="">`;
  f.style.left = (r.left + r.width / 2 - 36) + 'px'; f.style.top = (r.top + r.height / 2 - 36) + 'px';
  document.body.appendChild(f);
  requestAnimationFrame(() => { f.style.transform = `translate(${tr.left + tr.width / 2 - r.left - r.width / 2}px,${tr.top + tr.height / 2 - r.top - r.height / 2}px) scale(.25) rotate(20deg)`; f.style.opacity = '.3'; });
  setTimeout(() => f.remove(), 850);
}

// delivery estimate + reservation timer
function arrive(n = 2) { const d = new Date(); let c = 0; while (c < n) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) c++; } return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }); }
$('#etaDate').textContent = `${arrive(2)} – ${arrive(4)}`;
function tick() {
  if (cart.length) {
    if (!reserveEnd || reserveEnd < Date.now()) reserveEnd = Date.now() + 6e5;
    const l = reserveEnd - Date.now();
    $('#reserveTimer').textContent = `${Math.floor(l / 6e4)}:${String(Math.floor(l / 1e3) % 60).padStart(2, '0')}`;
  }
  const c = new Date(); c.setHours(14, 0, 0, 0); const ms = c - new Date();
  $('#cutoff').textContent = ms > 0 ? `order in ${Math.floor(ms / 36e5)}h ${Math.floor(ms / 6e4) % 60}m to ship today` : 'ships first thing tomorrow';
  if (offerEnd) { const l = Math.max(0, offerEnd - Date.now()); $('#offerTimer').textContent = `${Math.floor(l / 6e4)}:${String(Math.floor(l / 1e3) % 60).padStart(2, '0')}`; }
}

/* ----------------------------------------------------------
   TOY FINDER
   ---------------------------------------------------------- */
const Q = {}; let picks = [], step = 0;
const steps = $$('.quiz__step'), sideSteps = $$('#finderSteps li');
function goStep(n) {
  step = n;
  steps.forEach(s => s.classList.toggle('is-on', +s.dataset.step === n));
  sideSteps.forEach((li, i) => { li.classList.toggle('is-on', i === n); li.classList.toggle('is-done', i < n); });
  $('#quizBar').style.width = [10, 40, 70, 100][n] + '%';
  $('#quizStepLabel').textContent = n < 3 ? `Question ${n + 1} of 3` : 'Your matches';
  $('#quizBack').hidden = n === 0;
}
$('#quiz').addEventListener('click', e => {
  const b = e.target.closest('[data-q]'); if (!b) return;
  $$('button', b.parentElement).forEach(x => x.classList.toggle('is-picked', x === b));
  Q[b.dataset.q] = b.dataset.v;
  if (step < 2) return setTimeout(() => goStep(step + 1), 220);
  const age = +Q.age, budget = +Q.budget;
  const score = p => p.pop + (Q.vibe === p.type ? 70 : 0) + (Q.vibe === 'calm' && p.calm ? 50 : 0) + (p.brand === 'BOPZI' ? 10 : 0) + (p.rating || 4.5) * 4;
  picks = visible.filter(p => !p.oos && p.ages.includes(age) && p.price <= budget).sort((a, b) => score(b) - score(a));
  // keep the picks varied: max 2 from one brand
  const out = [];
  for (const p of picks) { if (out.filter(x => x.brand === p.brand).length < 2) out.push(p); if (out.length === 3) break; }
  picks = out.length === 3 ? out : [...out, ...visible.filter(p => !p.oos && p.price <= Math.max(budget, 20) && !out.includes(p))].slice(0, 3);
  const why = p => Q.vibe === 'build' && p.type === 'build' ? 'Builds creativity' : Q.vibe === 'calm' && p.calm ? 'Calm-down favorite' : p.brand === 'BOPZI' ? 'Our own fan favorite' : 'Top rated for this age';
  $('#quizPicks').innerHTML = picks.map(p => `<div class="qp"><img src="${img(p.img)}" alt=""><b>${p.name}</b><span>${fmt(p.price)}</span><small>${why(p)}</small></div>`).join('');
  const total = picks.reduce((s, p) => s + p.price, 0);
  $('#quizAddAll').innerHTML = `Add all 3 for ${fmt(total * .9)} <s style="opacity:.7;font-weight:600">${fmt(total)}</s>`;
  setTimeout(() => goStep(3), 220);
});
$('#quizBack').addEventListener('click', () => goStep(Math.max(0, step - 1)));
$('#quizRestart').addEventListener('click', () => { $$('.is-picked').forEach(x => x.classList.remove('is-picked')); goStep(0); });
$('#quizAddAll').addEventListener('click', e => {
  picks.forEach(p => addToCart(p.id, { price: +(p.price * .9).toFixed(2), tag: 'Finder pick −10%' }));
  flyToCart(e.currentTarget, picks[0]); confetti(60); setTimeout(openCart, 450);
});

/* ----------------------------------------------------------
   SQUISH SQUAD BUNDLE
   ---------------------------------------------------------- */
const squishies = visible.filter(p => p.brand === 'BOPZI' && !p.oos);
let squad = [];
const tierPct = n => n >= 4 ? .2 : n === 3 ? .15 : n === 2 ? .1 : 0;
const tick2 = '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>';
$('#bundlePick').innerHTML = squishies.map(p => `<button class="bp" data-b="${p.id}"><span class="bp__check">${tick2}</span><span class="bp__img"><img src="${img(p.img)}" alt="" loading="lazy"></span><b>${p.name.replace('BOPZI ', '').replace(/, .*$/, '')}</b><small>${fmt(p.price)}</small></button>`).join('');
$('#bundlePick').addEventListener('click', e => {
  const b = e.target.closest('[data-b]'); if (!b) return;
  const id = b.dataset.b;
  if (squad.includes(id)) squad = squad.filter(x => x !== id);
  else if (squad.length < 8) squad.push(id);
  renderBundle();
});
function renderBundle() {
  $$('.bp').forEach(b => b.classList.toggle('is-on', squad.includes(b.dataset.b)));
  const n = squad.length, pct = tierPct(n), was = squad.reduce((s, id) => s + byId(id).price, 0);
  $('#bundleSlots').innerHTML = Array.from({ length: 4 }, (_, i) => {
    const p = squad[i] && byId(squad[i]);
    return p ? `<div class="slot is-full"><img src="${img(p.img)}" alt=""></div>` : '<div class="slot">+</div>';
  }).join('');
  $('#squadCount').textContent = `${n} picked`;
  $('#bundleBar').style.width = Math.min(100, n / 4 * 100) + '%';
  $$('.tier').forEach(t => t.classList.toggle('is-hit', +t.dataset.tier === Math.min(4, n)));
  $('#bundleMsg').innerHTML = n < 2 ? `Pick ${2 - n} more to unlock <b>10% off</b>` : n === 2 ? 'Nice! Add 1 more for <b>15% off</b>' : n === 3 ? 'One more for the max <b>20% off</b> 🔥' : 'Max savings unlocked: <b>20% off</b> 🎉';
  $('#bundleWas').textContent = pct ? fmt(was) : '';
  $('#bundleNow').textContent = fmt(was * (1 - pct));
  const btn = $('#bundleAdd'); btn.disabled = n < 2;
  btn.textContent = n < 2 ? 'Pick at least 2' : `Add squad to bag · save ${fmt(was * pct)}`;
}
$('#bundleAdd').addEventListener('click', e => {
  const pct = tierPct(squad.length);
  squad.forEach(id => addToCart(id, { price: +(byId(id).price * (1 - pct)).toFixed(2), tag: `Squad −${pct * 100}%` }));
  flyToCart(e.currentTarget, byId(squad[0])); squad = []; renderBundle(); confetti(); setTimeout(openCart, 450);
});

/* ----------------------------------------------------------
   UGC REELS (built from real product shots)
   ---------------------------------------------------------- */
const reels = [
  ['bopzi-cheese', 'The squish is UNREAL 🧀', '@momof3_lauren', '48K'], ['mt-coral-reef', 'Rainy day reef build', '@thebuildingbunch', '21K'],
  ['bopzi-glitter-coin', 'Glitter coin ASMR ✨', '@fidgetfam', '112K'], ['needoh-nice-ice-baby', 'Mini cube haul', '@giftswithjen', '9K'],
  ['bopzi-peanut', 'He hasn\'t put it down', '@dad.of.twins', '33K'], ['bopzi-peach', 'Calm corner essentials', '@teach.play.love', '17K'],
  ['bopzi-dumpling-jumbo', 'Mystery dumpling unboxing', '@unboxwithmia', '64K'], ['bopzi-gold-coin', 'Slow-rise test ⏱️', '@squishlab', '27K']
];
const reelHTML = r => `<div class="reel"><img src="${img(r[0])}" alt="" loading="lazy"><span class="reel__views">▶ ${r[3]}</span><span class="reel__play"><svg viewBox="0 0 24 24"><path d="M7 5l12 7-12 7z"/></svg></span><span class="reel__cap"><b>${r[1]}</b><small>${r[2]}</small></span></div>`;
$('#ugcTrack').innerHTML = [...reels, ...reels].map(reelHTML).join('');
$('#ugcTrack').addEventListener('click', e => { if (e.target.closest('.reel')) toast('▶ Customer videos play here (TikTok / Instagram feed)'); });

/* ----------------------------------------------------------
   MYSTERY OFFER (capsule pop-up)
   ---------------------------------------------------------- */
const offer = $('#offer'), chip = $('#offerChip'); let offerEnd = 0;
function openOffer() { offer.classList.add('is-open'); offer.setAttribute('aria-hidden', 'false'); chip.hidden = true; sessionStorage.setItem('bopzi-offer', 1); }
function closeOffer() {
  if (!offer.classList.contains('is-open')) return;
  offer.classList.remove('is-open'); offer.setAttribute('aria-hidden', 'true');
  if (!code && !sessionStorage.getItem('bopzi-chip-x')) setTimeout(() => chip.hidden = false, 500);
}
$$('[data-close-offer]').forEach(b => b.addEventListener('click', closeOffer));
offer.addEventListener('click', e => { if (e.target === offer) closeOffer(); });
chip.addEventListener('click', e => {
  if (e.target.closest('[data-chip-x]')) { chip.hidden = true; sessionStorage.setItem('bopzi-chip-x', 1); return; }
  openOffer();
});
$$('.cap').forEach(c => c.addEventListener('click', () => {
  c.classList.add('is-open'); $('.caps').classList.add('is-done'); confetti(50);
  setTimeout(() => {
    $('#offerStage').hidden = true; $('#offerWon').hidden = false;
    offerEnd = Date.now() + 15 * 6e4;
    let n = 0; const num = $('#offerNum'); const t = setInterval(() => { n += 1; num.textContent = n; if (n >= 20) clearInterval(t); }, 35);
  }, 480);
}));
$('#offerForm').addEventListener('submit', e => { e.preventDefault(); applyCode(); $('#offerWon').hidden = true; $('#offerDone').hidden = false; confetti(); });
if (!code) {
  if (!sessionStorage.getItem('bopzi-offer')) {
    const t = setTimeout(openOffer, 8000);
    document.addEventListener('mouseout', function exit(e) {
      if (!e.relatedTarget && e.clientY < 8 && !sessionStorage.getItem('bopzi-offer')) { clearTimeout(t); openOffer(); document.removeEventListener('mouseout', exit); }
    });
  } else if (!sessionStorage.getItem('bopzi-chip-x')) chip.hidden = false;
}

/* ----------------------------------------------------------
   ASK BOP (scripted preview of the AI helper)
   ---------------------------------------------------------- */
const bop = $('#bop'), log = $('#bopLog');
const quick = ['🎁 Gift for a 4-year-old', '📦 When will it arrive?', '🔎 Track my order', '↩️ Returns', '🧲 Are MAGNA-TILES real?'];
$('#bopQuick').innerHTML = quick.map(q => `<button>${q}</button>`).join('');
let bopStarted = false;
const say = (h, who = 'bot') => { const m = document.createElement('div'); m.className = 'msg msg--' + who; m.innerHTML = h; log.appendChild(m); log.scrollTop = log.scrollHeight; };
function reply(h) { const t = document.createElement('div'); t.className = 'msg msg--bot typing'; t.innerHTML = '<i></i><i></i><i></i>'; log.appendChild(t); log.scrollTop = log.scrollHeight; setTimeout(() => { t.remove(); say(h); }, 700 + Math.random() * 500); }
function answer(q) {
  const s = q.toLowerCase(), n = (s.match(/\d+/) || [])[0];
  if (/track|where.*order|#\d/.test(s)) return 'Sure! In the live store I\'ll pull it up instantly, e.g. <b>Order #10482</b> shipped yesterday with USPS and is <b>out for delivery today</b> 🚚';
  if (/arriv|ship|deliver|when/.test(s)) return `Orders placed before 2pm ET ship <b>today</b>. Standard delivery arrives <b>${arrive(2)} – ${arrive(4)}</b>, and it's <b>free over $49</b>.`;
  if (/return|refund|exchange/.test(s)) return 'Easy: <b>30-day happy returns</b>. Share your order number and I\'ll email a prepaid label 💛';
  if (/magna|tile|real|authentic|fake/.test(s)) return 'Yes, 100% genuine MAGNA-TILES®. Every set connects with every other set, so the collection grows with your kiddo.';
  if (n || /gift|age|old|year|recommend|kid|son|daughter/.test(s)) {
    const age = n ? +n : 5, band = age <= 4 ? 3 : age <= 7 ? 5 : age <= 12 ? 8 : 13;
    const recs = visible.filter(p => !p.oos && p.ages.includes(band)).sort((a, b) => b.pop - a.pop);
    const r = [recs.find(p => p.brand === 'BOPZI'), recs.find(p => p.brand === 'MAGNA-TILES') || recs[1]].filter(Boolean);
    return `For a ${n ? age + '-year-old' : 'kiddo that age'}, families love:${r.map(p => `<div class="msg__prod"><img src="${img(p.img)}" alt=""><span><b>${p.name}</b><br>${fmt(p.price)}</span></div>`).join('')}<button class="btn btn--pink" data-add="${r[0].id}" data-no-open>Add to bag</button>`;
  }
  return 'I can help with gift ideas by age, delivery dates, tracking and returns. Try a button below 👇';
}
function openBop() { bop.classList.add('is-open'); bop.setAttribute('aria-hidden', 'false'); if (!bopStarted) { bopStarted = true; reply('Hey! I\'m <b>Bop</b> 👋 Need a gift idea, a delivery date or help with an order?'); } }
const closeBop = () => { bop.classList.remove('is-open'); bop.setAttribute('aria-hidden', 'true'); };
$('#bopBtn').addEventListener('click', () => bop.classList.contains('is-open') ? closeBop() : openBop());
$$('[data-open-bop]').forEach(b => b.addEventListener('click', openBop));
$('#bopClose').addEventListener('click', closeBop);
$('#bopQuick').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; say(b.textContent, 'me'); reply(answer(b.textContent)); });
$('#bopForm').addEventListener('submit', e => { e.preventDefault(); const i = e.target.querySelector('input'), v = i.value.trim(); if (!v) return; say(v.replace(/</g, '&lt;'), 'me'); i.value = ''; reply(answer(v)); });

/* ----------------------------------------------------------
   REVIEWS: read all + write a review
   ---------------------------------------------------------- */
const RV = [
  ['bopzi-cheese', 5, 'The squish is unreal', 'Bought it for my 6 year old and now the whole family fights over it. Rises back super slow and it feels so satisfying.', 'Danielle R.', 'Ohio', true],
  ['mt-coral-reef', 5, 'Hours of quiet building', 'My twins built an entire ocean on the coffee table. Magnets are strong and the colors are gorgeous in the window light.', 'Marcus T.', 'Texas', true],
  ['needoh-nice-cube', 5, 'Perfect calm-down tool', "My son squeezes it during homework. It holds up to a LOT of squishing and hasn't torn once.", 'Priya S.', 'California', false],
  ['bopzi-strawberry', 5, 'Huge and so cute', 'Way bigger than I expected and smells faintly sweet. Shipped in two days with a little thank-you note.', 'Kayla L.', 'Florida', true],
  ['bopzi-ghost-bow', 5, 'Spooky-cute favorite', "The bow ghost is my daughter's bedtime buddy now. Soft, slow-rise and the face didn't rub off.", 'Jess M.', 'Georgia', true],
  ['mt-rail-racers', 4, 'Great set, wish it had more track', 'Kids love racing the cars down the ramps. Would buy the add-on pack next time for longer tracks.', 'Andre W.', 'Illinois', false],
  ['needoh-color-change', 5, 'Colors change in your hands', 'Gifted to my niece, she showed it to her entire class. Great stocking stuffer at this size.', 'Hannah P.', 'Arizona', false],
  ['bopzi-glitter-coin', 5, 'Glitter everywhere (inside!)', 'All the sparkle with zero mess. Fits in a backpack pocket, perfect for car rides.', 'Sofia G.', 'New York', true],
  ['mt-castle-dlx', 5, 'Worth every penny', 'We already had the classic set and this doubled the fun. The arch and window pieces are a game changer.', 'Ben K.', 'Colorado', false],
  ['bopzi-peach', 4, 'Super soft', "Very squishy and cute. Took a day to fully puff up out of the bag but now it's perfect.", 'Leah D.', 'Washington', false]
];
const rvm = $('#rvm');
function rvList(f = 'all') {
  const rows = RV.filter(r => f === 'all' || (f === 'photo' ? r[6] : (byId(r[0]) || {}).brand === f));
  $('#rvmList').innerHTML = rows.map(r => {
    const p = byId(r[0]) || { name: r[0] };
    return `<article class="rvi"><div class="rvi__top"><span class="stars">${'★'.repeat(r[1])}${'☆'.repeat(5 - r[1])}</span><span>${r[4]} · ${r[5]}</span><span class="rvi__ver">✓ Verified buyer</span></div><h4>${r[2]}</h4><p>${r[3]}</p><div class="rvi__prod"><img src="${img(r[0])}" alt="">${p.name}</div>${r[6] ? `<img class="rvi__ph" src="${img(r[0])}" alt="Customer photo" loading="lazy">` : ''}</article>`;
  }).join('') || '<p>No reviews yet for this filter.</p>';
}
function rvTab(t) {
  $$('[data-rvm-tab]').forEach(b => b.classList.toggle('is-on', b.dataset.rvmTab === t));
  $$('.rvm__pane').forEach(p => p.classList.toggle('is-on', p.dataset.pane === t));
}
function openRv(t) {
  rvTab(t); rvm.classList.add('is-open'); rvm.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
  setTimeout(() => $('.rvm__x').focus(), 50);
}
function closeRv() {
  if (!rvm.classList.contains('is-open')) return;
  rvm.classList.toggle('is-open', false); rvm.setAttribute('aria-hidden', 'true'); document.body.style.overflow = '';
}
$$('[data-reviews]').forEach(b => b.addEventListener('click', () => openRv(b.dataset.reviews)));
$$('[data-rvm-close]').forEach(b => b.addEventListener('click', closeRv));
$$('[data-rvm-tab]').forEach(b => b.addEventListener('click', () => rvTab(b.dataset.rvmTab)));
$('#rvmFilters').addEventListener('click', e => {
  const b = e.target.closest('[data-rf]'); if (!b) return;
  $$('#rvmFilters .chip').forEach(c => c.classList.toggle('is-on', c === b)); rvList(b.dataset.rf);
});
addEventListener('keydown', e => { if (e.key === 'Escape') closeRv(); });
$('#rvmProduct').innerHTML = '<option value="">Choose the toy you bought</option>' + P.filter(p => !p.hidden).map(p => `<option value="${p.id}">${p.name}</option>`).join('');
let rate = 0;
const rateLbl = ['Tap a star', 'Not for us', "It's okay", 'Pretty good', 'Really good', 'Absolutely love it'];
const paint = n => { $$('#rvmRate button').forEach(b => b.classList.toggle('is-on', +b.dataset.r <= n)); $('#rvmRateLbl').textContent = rateLbl[n]; };
$$('#rvmRate button').forEach(b => {
  b.addEventListener('click', () => { rate = +b.dataset.r; paint(rate); });
  b.addEventListener('mouseenter', () => paint(+b.dataset.r));
});
$('#rvmRate').addEventListener('mouseleave', () => paint(rate));
$('.rvm__upload input').addEventListener('change', e => { const f = e.target.files[0]; if (f) $('.rvm__upload b').textContent = '✓ ' + f.name; });
$('#rvmForm').addEventListener('submit', e => {
  e.preventDefault();
  if (!rate) { toast('Tap the stars to rate it first ⭐'); return; }
  e.target.hidden = true; $('#rvmOk').hidden = false; confetti(60);
});
rvList();

/* ----------------------------------------------------------
   NEWSLETTER, APP BAR, REVEAL, TOAST, CONFETTI
   ---------------------------------------------------------- */
$('#newsForm').addEventListener('submit', e => { e.preventDefault(); e.target.hidden = true; $('.news__ok').hidden = false; confetti(70); });

const appLinks = $$('.appbar a');
const io2 = new IntersectionObserver(es => es.forEach(en => {
  if (!en.isIntersecting) return;
  const id = en.target.classList.contains('hero') ? 'top' : en.target.id;
  appLinks.forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === '#' + id));
}), { threshold: .35 });
['.hero', '#shop', '#finder'].forEach(s => $(s) && io2.observe($(s)));

$$('.head, .ages__grid, .types, .footer__word, .quiz, .finder__intro, .bundle__in, .reviews__in, .acc, .news__card').forEach(el => el.classList.add('rv'));
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { threshold: .1 });
$$('.rv').forEach(el => io.observe(el));

let toastT;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-on'), 2400); }
function confetti(n = 90) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = $('#confetti'), cols = ['#3CCFCB', '#FC8200', '#A86EE6', '#C7DA20', '#FF3679'];
  for (let i = 0; i < n; i++) {
    const c = document.createElement('i');
    c.style.left = Math.random() * 100 + 'vw'; c.style.background = cols[i % 5];
    c.style.animationDuration = 1.6 + Math.random() * 1.6 + 's'; c.style.animationDelay = Math.random() * .3 + 's';
    if (i % 3 === 0) c.style.borderRadius = '50%';
    box.appendChild(c); setTimeout(() => c.remove(), 3600);
  }
}

/* hide floating chips while the hero is on screen (mobile CSS uses this) */
new IntersectionObserver(([en]) => document.body.classList.toggle('at-hero', en.isIntersecting), { threshold: .35 }).observe($('#hero'));

/* INIT */
renderGrid(); renderBundle(); renderCart(); updateFavDot(); moveSeg(); tick();
setInterval(tick, 1000);
})();
