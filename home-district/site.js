/* Home District — shared engine for the inner pages (Shop, Tailor-made, Home visit, About, Contact, FAQ, Cart).
   Used by both design versions. Same cart (localStorage "hd-cart2") as the home and product pages. */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const aed = n => 'AED ' + Number(n).toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
  const q4 = n => aed(Math.round((n / 4) * 100) / 100);
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const BASE = document.documentElement.dataset.base || '../';   // path to /home-district/
  const ROOT = document.documentElement.dataset.root || '../';   // path to this version's home
  const I = n => BASE + 'images/' + n;
  const PDP = (id, v) => `${ROOT}product/?id=${id}${v ? '&v=' + v : ''}`;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const page = document.body.dataset.page || '';

  /* ======================= CATALOG ======================= */
  const SOFA_LEGS = [{ label: 'Natural oak', c: '#B8916A', add: 0 }, { label: 'Black ash', c: '#1a1a1a', add: 150 }];
  const P = {
    'coast-sofa': { name: 'Coast 3-seater sofa', cat: 'sofas', room: 'Living', badge: 'Bestseller', rating: 4.9, reviews: 86, anchor: 9800,
      sub: 'Deep-seat sofa · kiln-dried oak frame · zip-off covers', mat: 'Kiln-dried oak frame',
      desc: 'A deep seat, a relaxed back and the space to settle in. Feather-wrapped cushions and zip-off, washable covers.',
      variants: [
        { label: 'Forest velvet', c: '#2f5a4a', img: 'p-sofa-green.jpg', price: 4290, gallery: ['pd-green.jpg', 'pd-green-arm.jpg', 'pd-green-cush.jpg', 'pd-green-leg.jpg', 'v2-hero.jpg'] },
        { label: 'Charcoal weave', c: '#3a3a3a', img: 'p-sofa-dark.jpg', price: 4290, gallery: ['pd-dark.jpg', 'pd-dark-arm.jpg', 'p-sofa-dark.jpg', 'v2-hero.jpg'] },
        { label: 'Cognac leather', c: '#9a5f37', img: 'p-sofa-tan.jpg', price: 5990, gallery: ['pd-tan.jpg', 'pd-tan-arm.jpg', 'pd-tan-cush.jpg', 'pd-tan-leg.jpg', 'v2-tansofa.jpg'] }
      ],
      sizes: [{ label: '180 cm', note: '2–3 seats', w: 180, add: -430 }, { label: '220 cm', note: '3 seats', w: 220, add: 0 }, { label: '260 cm', note: '3–4 seats', w: 260, add: 650 }],
      legs: SOFA_LEGS, dims: { d: 95, h: 78, seatH: 45, seatD: 60, armH: 62, legH: 14 }, shape: 'sofa',
      highlights: [['60 cm', 'Deep, relaxed seat', 'Room to curl up, with a back cushion that supports, not swallows.'], ['30°', 'Zip-off, washable covers', 'Every cover unzips and machine-washes, so it stays new for longer.'], ['5 yrs', 'Kiln-dried oak frame', 'Corner-blocked, glued and screwed. It will not warp in air-conditioning.']] },
    'mara-sofa': { name: 'Mara modular sofa', cat: 'sofas', room: 'Living', badge: 'Made to order', rating: 4.8, reviews: 41, anchor: 12400,
      sub: 'Low modular sofa · arrives in pieces · re-arrange any time', mat: 'Stone weave, oak plinth',
      desc: 'Low, generous and endlessly re-arrangeable. Start with three modules and add more as your home grows.',
      variants: [{ label: 'Stone weave', c: '#8d8d88', img: 'pp-mara.jpg', price: 5490, gallery: ['pp-mara.jpg', 'r-sofa.jpg', 'shop-room.jpg', 'v2-detail.jpg'] }],
      sizes: [{ label: '3 modules', note: '264 cm', w: 264, add: 0 }, { label: '4 modules', note: '352 cm', w: 352, add: 1690 }, { label: 'Corner', note: '264 × 200 cm', w: 264, add: 2200 }],
      legs: SOFA_LEGS, dims: { d: 100, h: 72, seatH: 42, seatD: 64, armH: 58, legH: 8 }, shape: 'sofa', modular: true,
      highlights: [['88 cm', 'Arrives in modules', 'Every piece fits through a standard door, lift or staircase.'], ['∞', 'Re-arrange any time', 'Hidden clips let you turn a sofa into a corner or a chaise.'], ['64 cm', 'Extra-deep seat', 'Low and lounge-y, made for long movie nights.']] },
    'nook-chair': { name: 'Nook lounge chair', cat: 'chairs', room: 'Living', badge: 'Bestseller', rating: 4.9, reviews: 64, anchor: 3900, sub: 'Rounded lounge chair · bouclé · solid beech legs', mat: 'Bouclé, solid beech',
      desc: 'A soft, rounded shell on solid beech legs. Small enough for a bedroom corner, comfortable enough for a long read.',
      variants: [{ label: 'Sky bouclé', c: '#86A6C9', img: 'p-chair-blue.jpg', price: 1890, gallery: ['p-chair-blue.jpg', 'v2-anatomy.jpg', 'room-armchairs.jpg'] }, { label: 'Mist bouclé', c: '#d9d6d0', img: 'v2-anatomy.jpg', price: 1890, gallery: ['v2-anatomy.jpg', 'texture.jpg'] }],
      dims: { w: 78, d: 74, h: 82, seatH: 42, legH: 16 }, shape: 'chair' },
    'orbit-chair': { name: 'Orbit swivel chair', cat: 'chairs', room: 'Workspace', badge: 'New', rating: 4.8, reviews: 22, anchor: 2700, sub: 'Swivel chair · woven fabric · oak base', mat: 'Woven fabric, oak base', desc: 'A gentle 360° swivel on a four-star oak base. Ideal for a reading corner or a desk.', variants: [{ label: 'Pebble', c: '#a59c90', img: 'pp-swivel.jpg', price: 1290, gallery: ['pp-swivel.jpg', 'v2-work.jpg'] }], dims: { w: 62, d: 60, h: 80, seatH: 46, legH: 30 }, shape: 'chair' },
    'sato-side': { name: 'Sato side table', cat: 'tables', room: 'Living', rating: 4.9, reviews: 28, anchor: 1200, sub: 'Solid oak · slides over the sofa arm', mat: 'Solid oak', desc: 'Solid oak with a cantilevered top that slides over the sofa arm, and a shelf for books.', variants: [{ label: 'Natural oak', c: '#b89068', img: 'pp-side.jpg', price: 590, gallery: ['pp-side.jpg', 'p-console.jpg'] }], dims: { w: 45, d: 35, h: 55 }, shape: 'box' },
    'dome-pendant': { name: 'Dome pendant', cat: 'lighting', room: 'Dining', rating: 4.8, reviews: 37, anchor: 990, sub: 'Brushed brass · warm downward glow', mat: 'Brushed brass', desc: 'Spun brushed-brass shade with a warm, downward glow. Hang alone or as a cluster.', variants: [{ label: 'Brushed brass', c: '#b8954a', img: 'pp-pendant.jpg', price: 490, gallery: ['pp-pendant.jpg', 'v2-lighting.jpg'] }], dims: { w: 32, d: 32, h: 28 }, shape: 'box' },
    'ochre-chair': { name: 'Ochre armchair', cat: 'chairs', room: 'Living', rating: 4.7, reviews: 19, anchor: 3300, sub: 'Button-tufted velvet · turned legs', mat: 'Velvet, turned legs', desc: 'Button-tufted back and turned black legs: a warm accent for a calm room.', variants: [{ label: 'Ochre velvet', c: '#c49a3c', img: 'pp-ochre.jpg', price: 1650, gallery: ['pp-ochre.jpg'] }], dims: { w: 70, d: 76, h: 88, seatH: 44, legH: 18 }, shape: 'chair' },
    'saddle-chair': { name: 'Saddle desk chair', cat: 'chairs', room: 'Workspace', rating: 4.7, reviews: 15, anchor: 2800, sub: 'Channel-stitched cognac leather', mat: 'Cognac leather', desc: 'Channel-stitched cognac leather on a smooth swivel base.', variants: [{ label: 'Cognac leather', c: '#8A5A3C', img: 'pp-saddle.jpg', price: 1390, gallery: ['pp-saddle.jpg'] }], dims: { w: 60, d: 58, h: 84, seatH: 47, legH: 30 }, shape: 'chair' },
    'wren-sideboard': { name: 'Wren sideboard', cat: 'tables', room: 'Dining', rating: 4.8, reviews: 19, anchor: 5800, sub: 'Matt lacquer · solid oak top · soft-close', mat: 'Lacquer & oak', desc: 'Matt white lacquer with a solid oak top and soft-close doors.', variants: [{ label: 'White & oak', c: '#f3f1ec', img: 'p-sideboard.jpg', price: 2890, gallery: ['p-sideboard.jpg', 'v2-storage.jpg'] }], dims: { w: 160, d: 45, h: 75 }, shape: 'box' },
    'halo-lamp': { name: 'Halo floor lamp', cat: 'lighting', room: 'Living', rating: 4.8, reviews: 31, anchor: 1400, sub: 'Adjustable reading light', mat: 'Powder-coated steel', desc: 'Adjustable head and a warm, focused reading light.', variants: [{ label: 'Graphite', c: '#5a5d60', img: 'p-lamp.jpg', price: 690, gallery: ['p-lamp.jpg', 'room-lighting.jpg'] }], dims: { w: 30, d: 30, h: 160 }, shape: 'box' },
    'teak-table': { name: 'Block coffee table', cat: 'tables', room: 'Living', rating: 4.8, reviews: 31, anchor: 3900, sub: 'Reclaimed teak · hand-oiled', mat: 'Reclaimed teak', desc: 'Reclaimed teak, oiled by hand. Every top is unique.', variants: [{ label: 'Reclaimed teak', c: '#8a5a3c', img: 'r-table.jpg', price: 1890, gallery: ['r-table.jpg', 'shop-room.jpg'] }], dims: { w: 120, d: 60, h: 40 }, shape: 'box' },
    'saddle-pouf': { name: 'Saddle leather pouf', cat: 'chairs', room: 'Living', rating: 4.9, reviews: 44, anchor: 1100, sub: 'Hand-stitched vegetable-tanned leather', mat: 'Vegetable-tanned leather', desc: 'Hand-stitched leather that softens beautifully with age.', variants: [{ label: 'Cognac', c: '#9a5f37', img: 'r-pouf.jpg', price: 490, gallery: ['r-pouf.jpg', 'shop-room.jpg'] }], dims: { w: 45, d: 45, h: 42 }, shape: 'box' },
    'arc-lamp': { name: 'Arc floor lamp', cat: 'lighting', room: 'Living', badge: 'New', rating: 4.8, reviews: 15, anchor: 1900, sub: 'Brushed brass · lights a sofa without a ceiling point', mat: 'Brushed brass', desc: 'A brushed-brass arc that lights a sofa without a ceiling point.', variants: [{ label: 'Brushed brass', c: '#b8954a', img: 'r-lamp.jpg', price: 890, gallery: ['r-lamp.jpg', 'shop-room.jpg'] }], dims: { w: 160, d: 35, h: 195 }, shape: 'box' },
    'ranch-chair': { name: 'Ranch lounge chair', cat: 'chairs', room: 'Living', rating: 4.7, reviews: 12, anchor: 4400, sub: 'Steel frame · slung saddle leather', mat: 'Steel & saddle leather', desc: 'Black steel frame with a slung saddle-leather seat.', variants: [{ label: 'Cognac & black', c: '#7a4a2c', img: 'r-chair.jpg', price: 2190, gallery: ['r-chair.jpg', 'shop-room.jpg'] }], dims: { w: 72, d: 80, h: 74, seatH: 38, legH: 20 }, shape: 'chair' }
  };
  const FEATURED = ['coast-sofa', 'nook-chair', 'orbit-chair', 'sato-side', 'dome-pendant', 'ochre-chair', 'mara-sofa', 'saddle-chair', 'wren-sideboard', 'halo-lamp', 'teak-table', 'saddle-pouf', 'arc-lamp', 'ranch-chair'];

  /* ======================= TOAST / PANELS ======================= */
  const toastEl = $('[data-toast]'); let toastT;
  function toast(msg) { if (!toastEl) return; toastEl.innerHTML = '<svg><use href="#i-check"/></svg><span></span>'; toastEl.querySelector('span').textContent = msg; toastEl.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('is-on'), 2800); }
  const scrim = $('[data-scrim]'); let openPanel = null;
  function open(name) {
    const el = $(`[data-panel="${name}"]`); if (!el) return;
    if (openPanel) close();
    el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false'); scrim && scrim.classList.add('is-on'); document.body.style.overflow = 'hidden'; openPanel = el;
    if (name === 'cart') renderDrawer();
    if (name === 'swatches') renderSwatchPick();
  }
  function close() { if (!openPanel) return; openPanel.classList.remove('is-open'); openPanel.setAttribute('aria-hidden', 'true'); openPanel = null; scrim && scrim.classList.remove('is-on'); document.body.style.overflow = ''; }
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); open(o.dataset.open); return; }
    if (e.target.closest('[data-close]')) { close(); return; }
    if (e.target.classList.contains('modal')) close();
  });
  scrim && scrim.addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  const header = $('[data-header]'); let lastY = 0;
  addEventListener('scroll', () => { const y = scrollY; if (!header) return; header.classList.toggle('is-scrolled', y > 10); header.classList.toggle('is-hidden', y > 600 && y > lastY + 4 && !openPanel); if (y < lastY - 4) header.classList.remove('is-hidden'); lastY = y; }, { passive: true });

  /* ======================= CART ======================= */
  let cart = store.get('hd-cart2', []);
  const unit = i => i.custom ? i.custom.price : (P[i.id] ? (P[i.id].variants[i.v] || P[i.id].variants[0]).price : 0);
  const subtotal = () => cart.reduce((a, i) => a + unit(i) * i.qty, 0);
  function save() { store.set('hd-cart2', cart); syncCount(); if (page === 'cart') renderCartPage(); }
  function syncCount(bump) {
    const n = cart.reduce((a, i) => a + i.qty, 0);
    $$('[data-cart-count]').forEach(c => { c.textContent = n; c.hidden = !n; if (bump) { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); } });
  }
  function addToCart(id, v = 0, qty = 1, opts = {}) {
    const key = id + ':' + v + ':' + (opts.label || '');
    const ex = cart.find(i => i.key === key);
    if (ex) ex.qty += qty; else cart.push({ key, id, v, qty, size: opts.size || '', custom: opts.price ? { name: opts.name || P[id].name, label: opts.label, price: opts.price } : null });
    save(); syncCount(true);
    if (opts.silent) toast(`${opts.name || P[id].name} added to your cart`); else open('cart');
  }
  function eta(days) { const d = new Date(); d.setDate(d.getDate() + days); return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); }
  function itemRow(i, idx, big) {
    const p = P[i.id]; if (!p) return '';
    const va = p.variants[i.v] || p.variants[0];
    return `<div class="cart-item${big ? ' cart-item--big' : ''}"><a href="${PDP(i.id, i.v)}"><img src="${I(va.img)}" alt=""></a>
      <div><strong>${i.custom ? i.custom.name : p.name}</strong><span class="muted">${i.custom ? i.custom.label : va.label + (i.size ? ' · ' + i.size : '')}</span>
      <div class="qty"><button type="button" aria-label="Decrease" data-cq="${idx}" data-d="-1"><svg><use href="#i-minus"/></svg></button><span>${i.qty}</span><button type="button" aria-label="Increase" data-cq="${idx}" data-d="1"><svg><use href="#i-plus"/></svg></button></div></div>
      <div><div class="cart-item__price">${aed(unit(i) * i.qty)}</div><button type="button" class="cart-item__remove" data-crm="${idx}">Remove</button></div></div>`;
  }
  function renderDrawer() {
    const box = $('[data-cart-items]'), foot = $('[data-cart-foot]'); if (!box) return;
    const n = cart.reduce((a, i) => a + i.qty, 0);
    const lab = $('[data-cart-label]'); lab && (lab.textContent = n ? `(${n})` : '');
    const et = $('[data-cart-eta]'); et && (et.textContent = 'by ' + eta(7));
    if (!cart.length) { box.innerHTML = `<div class="cart__empty"><p class="h3">Your cart is empty</p><p>Find something you'll love.</p><a href="${ROOT}collection/" class="btn btn--dark">Shop furniture</a></div>`; foot.hidden = true; return; }
    foot.hidden = false;
    box.innerHTML = cart.map((i, idx) => itemRow(i, idx)).join('');
    $('[data-cart-subtotal]').textContent = aed(subtotal());
    $('[data-cart-tabby]').textContent = q4(subtotal());
  }
  document.addEventListener('click', e => {
    const q = e.target.closest('[data-cq]'), rm = e.target.closest('[data-crm]');
    if (q) { const i = cart[+q.dataset.cq]; i.qty += +q.dataset.d; if (i.qty < 1) cart.splice(+q.dataset.cq, 1); }
    if (rm) cart.splice(+rm.dataset.crm, 1);
    if (q || rm) { save(); renderDrawer(); }
    if (e.target.closest('[data-checkout]')) toast('In Shopify this opens secure checkout: Apple Pay, cards, tabby & tamara');
  });
  syncCount();

  /* ======================= PRODUCT CARD ======================= */
  function card(id) {
    const p = P[id], v = p.variants[0];
    const dots = p.variants.length > 1 ? `<span class="mcard__dots">${p.variants.map((x, i) => `<button type="button" style="--c:${x.c}" aria-label="${x.label}" aria-pressed="${i === 0}" data-sw="${i}"></button>`).join('')}</span>` : '';
    return `<article class="pcard mcard" data-id="${id}" data-cat="${p.cat}">
      <a class="pcard__media" href="${PDP(id)}"><img src="${I(v.img)}" alt="${p.name} in ${v.label}" loading="lazy">${v.gallery && v.gallery[1] ? `<img class="alt" src="${I(v.gallery[1])}" alt="" loading="lazy">` : ''}${p.badge ? `<span class="pcard__badge">${p.badge}</span>` : ''}</a>
      <div class="mcard__info"><div><h3 class="pcard__name"><a href="${PDP(id)}">${p.name}</a></h3><span class="mcard__sub" data-vname>${v.label}</span></div>
      <div class="mcard__right"><span class="pcard__price" data-price>${aed(v.price)}</span>${dots}</div></div></article>`;
  }
  document.addEventListener('click', e => {
    const sw = e.target.closest('.mcard [data-sw]'); if (!sw) return;
    e.preventDefault();
    const c = sw.closest('.mcard'), id = c.dataset.id, vi = +sw.dataset.sw, v = P[id].variants[vi];
    $$('[data-sw]', c).forEach(b => b.setAttribute('aria-pressed', b === sw));
    const img = $('.pcard__media img', c); img.style.opacity = 0;
    setTimeout(() => { img.src = I(v.img); img.alt = `${P[id].name} in ${v.label}`; img.style.opacity = 1; }, 180);
    const alt = $('.pcard__media .alt', c); if (alt && v.gallery && v.gallery[1]) alt.src = I(v.gallery[1]);
    $('[data-price]', c).textContent = aed(v.price); $('[data-vname]', c).textContent = v.label;
    $$('a[href*="?id="]', c).forEach(a => a.href = PDP(id, vi));
  });

  /* ======================= SWATCHES ======================= */
  const FABRICS = [['Oat linen', '#E3DCCF'], ['Mist bouclé', '#C9C3B8'], ['Stone weave', '#8F8A82'], ['Olive velvet', '#5E6256'], ['Forest velvet', '#2F4A42'], ['Sky bouclé', '#86A6C9'], ['Cognac leather', '#8A5A3C'], ['Charcoal weave', '#3A3936']];
  let picked = [];
  function renderSwatchPick() {
    const box = $('[data-swatch-pick]'); if (!box) return;
    box.innerHTML = FABRICS.map(([n, c]) => `<button type="button" aria-pressed="${picked.includes(n)}" data-fab="${n}"><i style="--c:${c}"></i>${n}</button>`).join('');
    $('[data-swatch-submit]').textContent = `Send my swatches (${picked.length}/6)`;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-fab]'); if (!b) return;
    const n = b.dataset.fab; if (picked.includes(n)) picked = picked.filter(x => x !== n); else if (picked.length < 6) picked.push(n); else toast('Up to 6 swatches per order');
    renderSwatchPick();
  });
  const sf = $('[data-swatch-form]');
  sf && sf.addEventListener('submit', e => { e.preventDefault(); if (!picked.length) { toast('Pick at least one fabric'); return; } close(); toast(`${picked.length} swatch${picked.length > 1 ? 'es' : ''} on the way — arriving in 2–3 days`); picked = []; sf.reset(); });
  document.addEventListener('click', e => { const t = e.target.closest('[data-fab-tile]'); if (!t) return; if (!picked.includes(t.dataset.fabTile) && picked.length < 6) picked.push(t.dataset.fabTile); open('swatches'); });

  /* ======================= SHOP (collection) ======================= */
  function initCollection() {
    const grid = $('[data-coll-grid]'), count = $('[data-coll-count]'), sort = $('[data-coll-sort]');
    const params = new URLSearchParams(location.search);
    let cat = params.get('cat') || 'all';
    const NAMES = { all: 'All furniture', sofas: 'Sofas', chairs: 'Chairs & armchairs', tables: 'Tables & storage', lighting: 'Lighting' };
    function render() {
      let ids = FEATURED.filter(id => cat === 'all' || P[id].cat === cat);
      const s = sort.value;
      if (s === 'low') ids.sort((a, b) => P[a].variants[0].price - P[b].variants[0].price);
      if (s === 'high') ids.sort((a, b) => P[b].variants[0].price - P[a].variants[0].price);
      if (s === 'rated') ids.sort((a, b) => P[b].rating - P[a].rating);
      const cards = ids.map(card);
      if (cards.length > 4) cards.splice(4, 0, `<a class="coll-tile" href="${ROOT}tailor-made/"><img src="${I('texture.jpg')}" alt="" loading="lazy"><span><small>Tailor-made</small><strong>Can't find your size? We'll make it.</strong><em>Design yours <svg><use href="#i-arrow"/></svg></em></span></a>`);
      grid.innerHTML = cards.join('');
      count.textContent = `${ids.length} ${ids.length === 1 ? 'piece' : 'pieces'}`;
      $$('[data-cat]').forEach(b => b.setAttribute('aria-pressed', b.dataset.cat === cat));
      const t = $('[data-coll-title]'); t && (t.textContent = NAMES[cat]);
      reveal(grid);
    }
    $$('[data-cat]').forEach(b => b.addEventListener('click', () => { cat = b.dataset.cat; history.replaceState(null, '', cat === 'all' ? location.pathname : `?cat=${cat}`); render(); }));
    sort.addEventListener('change', render);
    render();
  }

  /* ======================= TAILOR-MADE configurator ======================= */
  function initTailor() {
    const builder = $('[data-builder]'), sofa = $('[data-sofa]'); if (!builder || !sofa) return;
    const S = k => sofa.querySelector(`[data-s="${k}"]`);
    function layout(model, W, n) {
      const cx = 320, L = cx - W / 2, R = cx + W / 2, coast = model === 'Coast';
      const armW = coast ? 54 : 34, armTop = coast ? 150 : 172, armR = coast ? 26 : 6, backTop = coast ? 96 : 128, cr = coast ? 18 : 6;
      const inL = L + armW - 6, inR = R - armW + 6, inner = inR - inL, r = {};
      r.back = { x: L + 10, y: backTop, width: W - 20, height: 150, rx: coast ? 30 : 8 };
      r.base = { x: L + 4, y: 236, width: W - 8, height: 30, rx: coast ? 10 : 4 };
      r.armL = { x: L, y: armTop, width: armW, height: 266 - armTop, rx: armR };
      r.armR = { x: R - armW, y: armTop, width: armW, height: 266 - armTop, rx: armR };
      const gap = 6, cw = (inner - gap * (n - 1)) / n;
      for (let i = 0; i < 4; i++) { const on = i < n, x = inL + i * (cw + gap); r['bc' + i] = { x: on ? x : cx, y: backTop + 14, width: on ? cw : 0, height: coast ? 104 : 74, rx: cr, o: on ? 1 : 0 }; r['sc' + i] = { x: on ? x : cx, y: 196, width: on ? cw : 0, height: 46, rx: coast ? 14 : 5, o: on ? 1 : 0 }; }
      r.backS = { ...r.back }; r.armLS = { ...r.armL }; r.armRS = { ...r.armR };
      [L + 22, L + W * .3, R - W * .3, R - 22].forEach((x, i) => { r['leg' + i] = { d: `M${x - 6} 266 L${x + 6} 266 L${x + 3} 292 L${x - 3} 292 Z`, o: (i === 1 || i === 2) && W < 420 ? 0 : 1 }; });
      r.floor = { rx: W / 2 + 40 }; r.dimL = { x1: L, x2: R }; r.tickL = { x1: L, x2: L }; r.tickR = { x1: R, x2: R };
      return r;
    }
    function build() {
      const m = $('input[name=model]:checked', builder), s = $('input[name=size]:checked', builder), fab = $('input[name=fabric]:checked', builder), leg = $('input[name=legs]:checked', builder);
      Object.entries(layout(m.value, +s.dataset.w, +s.dataset.n)).forEach(([k, a]) => { const el = S(k); if (!el) return; const { o, ...attr } = a; Object.entries(attr).forEach(([n, v]) => el.setAttribute(n, v)); if (o !== undefined) el.style.opacity = o; });
      sofa.style.setProperty('--fab', getComputedStyle(fab.parentElement).getPropertyValue('--c').trim());
      sofa.style.setProperty('--leg', leg.dataset.leg);
      $('[data-fabric-name]').textContent = fab.value; $('[data-dim-label]').textContent = s.value;
      const price = Math.round((+m.dataset.base * +s.dataset.mult + +fab.dataset.add + +leg.dataset.add) / 10) * 10;
      $('[data-build-price]').textContent = aed(price);
      $('[data-build-sum]').textContent = `or 4 × ${q4(price)} · ${m.value} · ${s.value} · ${fab.value} · ${leg.value} legs · made in 6–8 weeks`;
      builder.dataset.summary = `${m.value} sofa, ${s.value}, ${fab.value}, ${leg.value} legs`; builder.dataset.price = price; builder.dataset.model = m.value;
      const cta = $('[data-build-visit]'); cta && (cta.href = `${ROOT}home-visit/?design=${encodeURIComponent(builder.dataset.summary)}`);
    }
    builder.addEventListener('change', build); build();
    $('[data-build-add]').addEventListener('click', () => addToCart(builder.dataset.model === 'Mara' ? 'mara-sofa' : 'coast-sofa', 0, 1, { name: `${builder.dataset.model} sofa — tailor-made`, label: builder.dataset.summary, price: +builder.dataset.price }));
  }

  /* ======================= HOME VISIT booking ======================= */
  function initVisit() {
    const vf = $('[data-visit-form]'); if (!vf) return;
    const design = new URLSearchParams(location.search).get('design');
    if (design) { const n = $('[data-visit-design]'); if (n) { n.hidden = false; n.querySelector('b').textContent = design; } const lr = $('input[name=room][value="Living room"]', vf); lr && (lr.checked = true); }
    $('[data-dates]', vf).innerHTML = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i + 1); return `<label><input type="radio" name="date" value="${d.toISOString().slice(0, 10)}" ${i === 1 ? 'checked' : ''}><span>${d.toLocaleDateString('en-GB', { weekday: 'short' })}<b>${d.getDate()}</b></span></label>`; }).join('');
    let step = 1; const next = $('[data-step-next]', vf), back = $('[data-step-back]', vf);
    function go(n) {
      step = n;
      $$('[data-panel-step]', vf).forEach(p => p.classList.toggle('is-active', +p.dataset.panelStep === n));
      $('[data-step-bar]', vf).style.width = Math.min(n, 3) / 3 * 100 + '%';
      $$('[data-tab]', vf).forEach(t => { t.classList.toggle('is-active', +t.dataset.tab === n); t.classList.toggle('is-done', +t.dataset.tab < n); });
      back.hidden = n === 1 || n === 4; next.textContent = n === 3 ? 'Book my free visit' : 'Continue'; $('[data-steps-foot]', vf).hidden = n === 4;
    }
    next.addEventListener('click', () => {
      if (step === 1 && !$$('input[name=room]:checked', vf).length) { toast('Pick at least one room'); return; }
      if (step === 3) {
        const name = $('#v-name'), ph = $('#v-phone'); let ok = true;
        [[name, name.value.trim().length > 1], [ph, ph.value.replace(/\D/g, '').length >= 8]].forEach(([el, good]) => { el.closest('.field').classList.toggle('is-error', !good); if (!good && ok) { el.focus(); ok = false; } });
        if (!ok) { toast('Please add your name and mobile number'); return; }
        const d = new Date($('input[name=date]:checked', vf).value).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
        $('[data-visit-msg]', vf).textContent = `Thanks ${name.value.trim().split(' ')[0]} — your stylist will WhatsApp you within 2 hours to confirm a ${$('input[name=slot]:checked', vf).value.toLowerCase()} visit on ${d} in ${$('input[name=emirate]:checked', vf).value}.${design ? ' We’ll bring samples for your ' + design + '.' : ''}`;
        go(4); return;
      }
      go(step + 1);
    });
    back.addEventListener('click', () => go(step - 1));
    vf.addEventListener('input', e => { const f = e.target.closest('.field'); f && f.classList.remove('is-error'); });
  }

  /* ======================= FAQ ======================= */
  function initFaq() {
    const list = $('[data-faq-list]'); if (!list) return;
    let cat = 'all', q = '';
    const apply = () => { let shown = 0; $$('details', list).forEach(d => { const ok = (cat === 'all' || d.dataset.cat === cat) && (!q || d.textContent.toLowerCase().includes(q)); d.hidden = !ok; if (ok) shown++; }); $('[data-faq-empty]').hidden = !!shown; };
    $$('[data-faq-cat]').forEach(b => b.addEventListener('click', () => { cat = b.dataset.faqCat; $$('[data-faq-cat]').forEach(x => x.setAttribute('aria-pressed', x === b)); apply(); }));
    const s = $('[data-faq-search]'); s && s.addEventListener('input', () => { q = s.value.trim().toLowerCase(); apply(); });
  }

  /* ======================= CONTACT ======================= */
  function initContact() {
    const f = $('[data-contact-form]'); if (!f) return;
    f.addEventListener('submit', e => {
      e.preventDefault(); let ok = true;
      $$('[required]', f).forEach(i => { const good = i.type === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value) : i.value.trim().length > 1; i.closest('.field').classList.toggle('is-error', !good); if (!good && ok) { i.focus(); ok = false; } });
      if (!ok) { toast('Please complete the highlighted fields'); return; }
      $('[data-contact-done]').hidden = false; f.hidden = true;
    });
  }

  /* ======================= CART PAGE ======================= */
  function renderCartPage() {
    const box = $('[data-cartpage]'); if (!box) return;
    const n = cart.reduce((a, i) => a + i.qty, 0);
    $('[data-cp-count]').textContent = n ? `${n} ${n === 1 ? 'item' : 'items'}` : '';
    if (!cart.length) { box.innerHTML = `<div class="cp-empty"><p class="ttl">Your cart is empty.</p><p class="muted">Start with the pieces people choose first.</p><a class="btn btn--dark" href="${ROOT}collection/">Shop furniture</a></div>`; $('[data-cp-sum]').hidden = true; return; }
    $('[data-cp-sum]').hidden = false;
    box.innerHTML = cart.map((i, idx) => itemRow(i, idx, true)).join('');
    const sub = subtotal();
    $('[data-cp-sub]').textContent = aed(sub); $('[data-cp-total]').textContent = aed(sub); $('[data-cp-q4]').textContent = q4(sub); $('[data-cp-eta]').textContent = eta(7);
  }
  function initCart() {
    renderCartPage();
    const up = $('[data-cp-upsell]');
    if (up) {
      up.innerHTML = ['sato-side', 'dome-pendant', 'saddle-pouf', 'halo-lamp'].map(card).join('');
    }
  }

  /* ======================= REVEAL ======================= */
  function reveal(root = document) {
    const els = $$('[data-rv], .mcard, .coll-tile', root);
    if (reduce || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach((e, i) => { e.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(e); });
  }

  if (page === 'collection') initCollection();
  if (page === 'tailor') initTailor();
  if (page === 'visit') initVisit();
  if (page === 'faq') initFaq();
  if (page === 'contact') initContact();
  if (page === 'cart') initCart();
  reveal();
  document.documentElement.classList.add('site-ready');
})();
