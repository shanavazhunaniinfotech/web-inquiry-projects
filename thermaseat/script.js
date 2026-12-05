/* ThermaSeat homepage concept v2 — vanilla JS, no build step.
   Product data mirrors the live WooCommerce catalogue (names, prices, colours, sizes).
   Ratings/review counts are placeholders until a review app is connected. */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);
  const I = n => `images/${n}.webp`;
  const ico = id => `<svg><use href="#i-${id}"/></svg>`;
  const stars = n => `<span class="stars">${ico('star').repeat(n)}</span>`;

  /* ---------- Image preloading: swaps happen instantly instead of waiting on the network ---------- */
  const cache = new Map();
  const preload = src => {
    if (!src) return Promise.resolve();
    if (!cache.has(src)) {
      const im = new Image();
      im.decoding = 'async';
      im.src = src;
      cache.set(src, (im.decode ? im.decode() : new Promise(r => { im.onload = r; })).catch(() => {}));
    }
    return cache.get(src);
  };
  // Keep the current picture until the new one is decoded, then swap in one frame.
  const swapImg = (img, src) => {
    if (!img || img.getAttribute('src') === src) return;
    img.dataset.want = src;
    preload(src).then(() => { if (img.dataset.want === src) img.src = src; });
  };
  const idle = fn => ('requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 2000 }) : setTimeout(fn, 300));
  // Run fn once when an element comes within ~one screen of the viewport.
  const whenNear = (el, fn) => {
    if (!el) return;
    if (!('IntersectionObserver' in window)) return fn();
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); fn(); } }, { rootMargin: '900px 0px' });
    io.observe(el);
  };

  /* ---------- Product catalogue ---------- */
  const C = (l, sw, img) => ({ l, sw, img });
  const P = {
    s2: { n: 'S2 Self-Support Hunting Seat', t: 'Hunting seat', price: 63.99, r: 4.9, rc: 212, badge: 'Best seller',
      colors: [C('Realtree', 'realtree', 'v-s2-realtree'), C('Mossy Oak', 'mossy', 'v-s2-mossy'), C('Black', 'black', 'v-s2-black'), C('Coyote', 'coyote', 'v-s2-coyote')],
      d: 'Our most popular hunting seat. Self-support back, thick insulated foam and a frame that sets up anywhere: stand, blind or ground.',
      f: ['Built-in back support for long sits', 'Folds flat and carries on a strap', 'Waterproof, silent foam'] },
    s2s: { n: 'S2 Self-Support Stadium Seat', t: 'Stadium seat', price: 63.99, r: 4.8, rc: 94,
      colors: [C('Black', 'black', 'v-s2-black'), C('Coyote', 'coyote', 'v-s2-coyote')],
      d: 'The S2 frame in clean stadium colours. Back support and warmth for every bleacher, from Friday nights to tournament weekends.',
      f: ['Back support on any bleacher', 'Folds flat between games', 'Wipe-clean, waterproof'] },
    s3: { n: 'S3 Self-Support Stadium Seat', t: 'Stadium seat', price: 49.99, r: 4.8, rc: 131,
      colors: [C('Black', 'black', 'v-s3-black')],
      d: 'A lighter self-support seat built for bleachers and sidelines. Warm, padded and quick to grab on the way out the door.',
      f: ['Lightweight self-support frame', 'Insulated, padded seat', 'Carry strap included'] },
    s3fish: { n: 'S3 High-Back Fishing & Camping Seat', t: 'Fishing & camp seat', price: 49.99, r: 4.7, rc: 58,
      colors: [C('Black', 'black', 'v-s3-black')],
      d: 'High-back comfort for the dock, the shore and the campsite. Keeps the cold and damp out while you wait for the bite.',
      f: ['High-back support', 'Shrugs off water and slime', 'Packs flat'] },
    dwedge: { n: 'D-Wedge Supreme Ergonomic Cushion', t: 'Premium cushion', sizes: [['Compact', 75.29], ['Full', 94.0]], r: 4.9, rc: 87, badge: 'Premium',
      colors: [C('Mossy Oak', 'mossy', 'v-dwedge-mossy'), C('Realtree', 'realtree', 'v-dwedge-realtree'), C('Black', 'black', 'v-dwedge-black')],
      x: ['v-dwedge-open', 'v-dwedge-closed', 'v-dwedge-side'],
      d: 'Our plushest seat. An ergonomic wedge with self-support back that tilts you into a natural, all-day sitting position.',
      f: ['Ergonomic wedge reduces fatigue', 'Self-support back', 'Our thickest insulation'] },
    spin: { n: 'Spin Seat 360 Silent Swivel', t: 'Bucket swivel seat', sizes: [['1.5"', 32.0], ['3"', 35.3]], r: 4.8, rc: 168, badge: 'Fan favourite',
      colors: [C('Black', 'black', 'v-spin-black'), C('Black / Blaze', 'blaze', 'v-spin-blaze'), C('Mossy Oak / Coyote', 'mossycoyote', 'v-spin-mossy'), C('Realtree / Coyote', 'realtreecoyote', 'v-spin-realtree')],
      x: ['v-spin-cover', 'v-spin-back'],
      d: 'Turns any 5-gallon bucket into a padded seat that swivels a silent 360°, with room for gear inside the bucket.',
      f: ['Silent 360° swivel', 'Fits standard 5-gallon buckets', 'Insulated, padded top'] },
    heat: { n: 'Heat-A-Seat Self-Warming Cushion', t: 'Packable cushion', price: 10.99, r: 4.8, rc: 326, badge: 'Under $15',
      colors: [C('Blaze / Black', 'blaze', 'v-heat-blazeblack'), C('Coyote / Mossy Oak', 'mossycoyote', 'v-heat-coyotemossy'), C('Coyote / Realtree', 'realtreecoyote', 'v-heat-coyote'), C('Fluorescent Green / Black', 'fgreen', 'v-heat-green')],
      x: ['v-heat-blaze'],
      d: 'The original outdoor legend. Reflects your body heat back to you the second you sit. Clips to your belt and weighs next to nothing.',
      f: ['Warms with your own body heat', 'Belt clip, weighs ounces', 'Waterproof foam'] },
    e2: { n: 'E-Series 2" Infusion Seat', t: 'Hunting cushion', price: 49.99, r: 4.7, rc: 76,
      colors: [C('Mossy Oak', 'mossy', 'v-e2-mossy'), C('Realtree', 'realtree', 'v-e2-realtree'), C('Black', 'black', 'v-e2-black'), C('Coyote', 'coyote', 'v-e2-coyote')],
      x: ['v-e2-mossy2', 'v-e2-black2', 'v-e2-coyote2'],
      d: 'Two inches of infused comfort foam that stays soft in the cold. Our go-to for long sits on hard stand seats.',
      f: ['2" infused comfort foam', 'Stays soft in freezing temps', 'Quiet, water-resistant cover'] },
    ebucket: { n: 'E-Series 3" Bucket Seat', t: 'Bucket seat', price: 44.99, r: 4.7, rc: 64,
      colors: [C('Black', 'black', 'v-eb-black'), C('Black & Orange', 'blaze', 'v-eb-blaze'), C('Mossy Oak', 'mossy', 'v-eb-mossy'), C('Realtree', 'realtree', 'v-eb-realtree')],
      x: ['v-eb-black2', 'v-eb-blaze2', 'v-eb-mossy2'],
      d: 'A 3" padded lid that snaps onto a 5-gallon bucket. Warm, comfortable and ready for the ice or the dock.',
      f: ['3" thick padded seat', 'Snaps onto 5-gallon buckets', 'Insulated against ice and cold'] },
    pred: { n: 'Predator XT Hunting Cushion', t: 'Hunting cushion', sizes: [['Large ¾"', 14.99], ['Big Boy ¾"', 18.99], ['Large 1.5"', 20.19], ['Big Boy 1.5"', 25.99]], r: 4.8, rc: 142,
      colors: [C('Realtree', 'realtree', 'v-pred-realtree'), C('Mossy Oak', 'mossy', 'v-pred-mossy')],
      d: 'A tough, quiet cushion in two sizes and two thicknesses. Clips to your belt and goes everywhere you hunt.',
      f: ['Choose your size and thickness', 'Belt clip included', 'Silent, waterproof camo'] },
    inf: { n: 'Infusion Comfort Cushion', t: 'Comfort cushion', sizes: [['Large', 39.99], ['Big Boy', 53.99]], r: 4.7, rc: 49,
      colors: [C('Mossy Oak', 'mossy', 'v-inf-mossy'), C('Realtree', 'realtree', 'v-inf-realtree')], x: ['v-inf-back'],
      d: 'Infused comfort foam in a cushion that stays plush in the cold. Pair it with any stand or bench.',
      f: ['Infused comfort foam', 'Two sizes', 'Water-resistant cover'] },
    cmate: { n: 'Cushion Mate Foam Pad', t: 'Stadium cushion', price: 8.99, r: 4.7, rc: 203, badge: 'Team colours',
      colors: [C('Black', 'black', 'v-cm-black'), C('Navy', 'navy', 'v-cm-navy'), C('Royal Blue', 'royal', 'v-cm-royal'), C('Red', 'red', 'v-cm-red'), C('Orange', 'orange', 'v-cm-orange'), C('Green', 'green', 'v-cm-green'), C('Gold', 'gold', 'v-cm-gold')],
      d: 'The grab-and-go foam pad in seven team colours. Light, waterproof and warm on any bench, bleacher or log.',
      f: ['7 team colours', 'Ultralight, waterproof foam', 'Carry handle'] },
    kneel: { n: 'Kneeling Pad', t: 'Kneeling pad', sizes: [['¾"', 7.0], ['1.5"', 13.0]], r: 4.8, rc: 88,
      colors: [C('Gray', 'gray', 'v-kneel-gray')],
      d: 'Kneel on ice, gravel or garden soil without the cold, the wet or the sore knees.',
      f: ['Insulates from ice and ground', 'Two thicknesses', 'Wipe clean'] },
    tree3: { n: '3" Universal Tree Stand Seat', t: 'Stand seat', price: 62.0, r: 4.7, rc: 41,
      colors: [C('Realtree', 'realtree', 'v-tree3-realtree')],
      d: 'A 3" replacement seat that straps onto almost any tree stand. Say goodbye to cold metal and moose butt.',
      f: ['Fits most tree stands', '3" thick insulated foam', 'Silent camo cover'] },
    mat: { n: 'Treestand Therm-A-Mat', t: 'Stand mat', sizes: [['Large', 18.0], ['X-Large', 24.0]], r: 5.0, rc: 1,
      colors: [C('Mossy Oak', 'mossy', 'v-mat-mossy'), C('Realtree', 'realtree', 'v-mat-realtree')],
      d: 'An insulated mat for your stand platform. Keeps your feet warm and your movements silent.',
      f: ['Warm feet on cold platforms', 'Dampens noise', 'Two sizes'] },
    fc: { n: 'Quick-Dry Fishing Cushion', t: 'Fishing cushion', price: 9.49, r: 4.7, rc: 77,
      colors: [C('Black', 'black', 'v-fc-black'), C('Green', 'green', 'v-fc-green'), C('Red', 'red', 'v-fc-red')],
      d: 'A quick-dry cushion that sheds water, slime and spills. Perfect for boat benches and docks.',
      f: ['Quick-dry, waterproof', 'Floats', 'Light and packable'] },
    wedge: { n: 'Self-Support Wedge Seat', t: 'Hunting seat', price: 41.0, r: 4.8, rc: 66,
      colors: [C('Realtree', 'realtree', 'v-wedge-realtree'), C('Mossy Oak', 'mossy', 'v-wedge-mossy')], x: ['v-wedge-closed'],
      d: 'The turkey hunter\'s favourite. A wedge seat with self-support back that makes sitting at the base of a tree a pleasure.',
      f: ['Wedge shape for ground sits', 'Self-support back', 'Folds closed for carry'] },
    orig: { n: 'The Original Therm-a-Seat', t: 'Classic cushion', sizes: [['¾"', 8.99], ['1.5"', 16.99]], r: 4.8, rc: 184,
      colors: [C('Orange', 'orange', 'v-orig-orange'), C('Brown', 'brown', 'v-orig-brown'), C('Gray', 'gray', 'v-orig-gray')],
      d: 'Where it all started. The simple, warm foam seat that has kept millions off the cold ground.',
      f: ['The original design', 'Two thicknesses', 'Waterproof foam'] },
    hookm: { n: 'Hook-M Gear Hook', t: 'Accessory', price: 2.99, r: 4.6, rc: 39, img: 'v-hookm',
      d: 'Hang your seat, pack or pull-rope right where you need it.', f: ['Holds seats and gear', 'Quiet and light'] },
    bodymat: { n: 'Insulated Body Mat', t: 'Body mat', price: 21.0, r: 4.7, rc: 33, img: 'v-bodymat',
      d: 'A full-length insulated mat for laying out on cold ground, in the blind or at camp.', f: ['Full-body insulation', 'Rolls up small', 'Waterproof'] },
    ice: { n: 'Ice Hole Insulator', t: 'Ice fishing', sizes: [['Single', 8.29], ['3-pack', 23.99]], r: 4.6, rc: 27, img: 'v-ice-hole',
      d: 'Keeps your ice holes from freezing over between flags.', f: ['Slows hole freeze-over', 'Floats and stacks', 'Single or 3-pack'] },
    bed: { n: 'Thermabed Deluxe Pet Bed', t: 'Pet bed', sizes: [['Large', 41.49], ['X-Large', 65.99]], r: 5.0, rc: 1,
      colors: [C('Realtree', 'realtree', 'v-bed-realtree'), C('Mossy Oak', 'mossy', 'v-bed-mossy')], x: ['v-bed-bottom'],
      d: 'The same insulation, built for your best hunting buddy. Warm, tough and easy to clean.',
      f: ['Insulated from cold floors', 'Tough, chew-resistant cover', 'Two sizes'] }
  };
  const imgOf = (p, c = 0) => I(p.colors ? p.colors[c].img : p.img);
  const priceOf = (p, s = 0) => p.sizes ? p.sizes[s][1] : p.price;
  const fromPrice = p => p.sizes ? 'From ' + money(p.sizes[0][1]) : money(p.price);
  const sizeLbl = (p, s) => p.sizes ? p.sizes[s][0] : '';
  const colorLbl = (p, c) => p.colors ? p.colors[c].l : '';
  const altOf = (p, c) => {
    if (p.x && p.x.length) return I(p.x[0]);
    if (p.colors && p.colors.length > 1) return I(p.colors[(c + 1) % p.colors.length].img);
    return null;
  };

  /* ---------- Toast ---------- */
  const toast = $('#toast');
  let toastT;
  const say = msg => {
    $('#toastText').textContent = msg;
    toast.classList.add('is-show');
    clearTimeout(toastT);
    toastT = setTimeout(() => toast.classList.remove('is-show'), 2400);
  };

  /* ---------- Cart ---------- */
  const KEY = 'ts_cart_v2';
  const FREE = 50;
  const KIT_RATES = { 2: .05, 3: .10, 4: .15 };
  const KIT_NAMES = { hunter: 'Hunter kit', angler: 'Angler kit', sideline: 'Sideline kit' };
  let cart;
  try { cart = JSON.parse(localStorage.getItem(KEY)); } catch (e) { cart = null; }
  if (!Array.isArray(cart)) cart = [{ id: 'spin', c: 0, s: 0, q: 1, kit: '' }];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} };

  const kitDiscounts = () => {
    const groups = {};
    cart.forEach(l => { if (l.kit && P[l.id]) (groups[l.kit] = groups[l.kit] || []).push(l); });
    let total = 0;
    Object.values(groups).forEach(lines => {
      const n = Math.min(4, new Set(lines.map(l => l.id)).size);
      const rate = KIT_RATES[n] || 0;
      total += lines.reduce((a, l) => a + priceOf(P[l.id], l.s) * l.q, 0) * rate;
    });
    return total;
  };

  const cartEl = $('#cart'), overlay = $('#overlay');
  const lock = on => document.body.classList.toggle('lock', on);
  const openCart = () => { closeAllModals(); cartEl.classList.add('is-open'); overlay.classList.add('is-open'); cartEl.setAttribute('aria-hidden', 'false'); lock(true); };
  const closeCart = () => { cartEl.classList.remove('is-open'); overlay.classList.remove('is-open'); cartEl.setAttribute('aria-hidden', 'true'); lock(false); };

  const UPSELL = ['heat', 'cmate', 'kneel', 'mat', 'pred', 'fc', 'ice', 'hookm', 'orig'];
  const renderCart = () => {
    cart = cart.filter(l => P[l.id]);
    const items = $('#cartItems');
    items.innerHTML = cart.map((l, i) => {
      const p = P[l.id];
      const meta = [colorLbl(p, l.c), sizeLbl(p, l.s)].filter(Boolean).join(' · ');
      return `<div class="line">
        <img src="${imgOf(p, l.c)}" alt="">
        <div><h5>${p.n}</h5>${meta ? `<small>${meta}</small>` : ''}${l.kit ? `<span class="kit-tag">${KIT_NAMES[l.kit] || 'Kit'}</span>` : ''}
          <div class="qty"><button data-q="-1" data-i="${i}" aria-label="Decrease">${ico('minus')}</button><span>${l.q}</span><button data-q="1" data-i="${i}" aria-label="Increase">${ico('plus')}</button></div></div>
        <div class="line__right"><strong>${money(priceOf(p, l.s) * l.q)}</strong><button class="line__rm" data-rm="${i}">Remove</button></div>
      </div>`;
    }).join('');
    const count = cart.reduce((a, l) => a + l.q, 0);
    const sub = cart.reduce((a, l) => a + priceOf(P[l.id], l.s) * l.q, 0);
    const disc = kitDiscounts();
    const total = sub - disc;
    $$('[data-cart-count]').forEach(e => e.textContent = count);
    cartEl.classList.toggle('is-empty', !cart.length);
    $('#kitRow').hidden = disc <= 0;
    $('#cartKitSave').textContent = '−' + money(disc);
    $('#cartTotal').textContent = money(total);
    $('#checkoutTotal').textContent = money(total);
    const pct = Math.min(100, total / FREE * 100);
    $('#shipBar').style.width = pct + '%';
    $('#shipTruck').style.left = pct + '%';
    const ship = $('.ship');
    ship.classList.toggle('is-free', total >= FREE);
    $('#shipMsg').innerHTML = total >= FREE
      ? 'Nice! Your order ships <strong>free</strong>.'
      : `You're <strong>${money(FREE - total)}</strong> away from <strong>free shipping</strong>`;
    $('#shipCost').textContent = total >= FREE ? 'Free' : 'Calculated at checkout';
    const inBag = new Set(cart.map(l => l.id));
    $('#upsellTrack').innerHTML = UPSELL.filter(id => !inBag.has(id)).slice(0, 6).map(id => {
      const p = P[id];
      return `<div class="up"><img src="${imgOf(p)}" alt=""><div class="up__txt"><h6>${p.n}</h6><small>${p.f[0]}</small>
        <div class="up__row"><span>${money(priceOf(p))}</span><button class="up__add" data-add="${id}">${ico('plus')} Add</button></div></div></div>`;
    }).join('');
    save();
  };

  const addToCart = (id, c = 0, s = 0, q = 1, kit = '', open = true) => {
    const l = cart.find(x => x.id === id && x.c === c && x.s === s && x.kit === kit);
    if (l) l.q += q; else cart.push({ id, c, s, q, kit });
    renderCart();
    const bag = $('#openCart');
    bag.classList.remove('bump'); void bag.offsetWidth; bag.classList.add('bump');
    if (open) openCart(); else say(`${P[id].n} added to bag`);
  };

  $('#cartItems').addEventListener('click', e => {
    const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]');
    if (q) { const l = cart[+q.dataset.i]; l.q += +q.dataset.q; if (l.q < 1) cart.splice(+q.dataset.i, 1); renderCart(); }
    if (rm) { cart.splice(+rm.dataset.rm, 1); renderCart(); }
  });
  $('#openCart').addEventListener('click', openCart);
  $('#closeCart').addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);
  $('#emptyShop').addEventListener('click', closeCart);
  $$('[data-up]').forEach(b => b.addEventListener('click', () => {
    const t = $('#upsellTrack'); t.scrollBy({ left: +b.dataset.up * t.clientWidth * .88, behavior: 'smooth' });
  }));
  $('#checkout').addEventListener('click', () => say('Checkout connects to Shopify / WooCommerce in the live build'));

  // generic quick-add (upsells, picks)
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]');
    if (!a) return;
    e.preventDefault();
    addToCart(a.dataset.add, +(a.dataset.c || 0), +(a.dataset.s || 0), 1, '', !a.closest('.cart'));
  });

  /* ---------- Announcement ---------- */
  const msgs = $$('.announce__msgs p');
  let mi = 0;
  const showMsg = d => { msgs[mi].classList.remove('is-active'); mi = (mi + d + msgs.length) % msgs.length; msgs[mi].classList.add('is-active'); };
  let annT = setInterval(() => showMsg(1), 4000);
  $$('.announce__arrow').forEach(b => b.addEventListener('click', () => { clearInterval(annT); showMsg(+b.dataset.dir); annT = setInterval(() => showMsg(1), 4000); }));

  /* ---------- Header ---------- */
  const hdr = $('#hdr'), megaBtn = $('#megaBtn');
  const onScroll = () => {
    const fixed = window.scrollY > 140;
    if (fixed !== hdr.classList.contains('is-fixed')) {
      hdr.classList.toggle('is-fixed', fixed);
      if (!fixed) hdr.classList.remove('is-open');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  const setMega = on => { hdr.classList.toggle('is-open', on); megaBtn.setAttribute('aria-expanded', on); };
  megaBtn.addEventListener('click', e => { e.stopPropagation(); setMega(!hdr.classList.contains('is-open')); });
  hdr.addEventListener('mouseleave', () => setMega(false));
  document.addEventListener('click', e => { if (!e.target.closest('.hdr')) setMega(false); });
  $$('.mega a').forEach(a => a.addEventListener('click', () => setMega(false)));

  const mnav = $('#mnav');
  $('#burger').addEventListener('click', () => { mnav.classList.add('is-open'); mnav.setAttribute('aria-hidden', 'false'); lock(true); });
  const closeMnav = () => { mnav.classList.remove('is-open'); mnav.setAttribute('aria-hidden', 'true'); lock(false); };
  mnav.addEventListener('click', e => { if (e.target === mnav || e.target.closest('[data-close-mnav]')) closeMnav(); });

  /* ---------- Hero slider (auto every 5s, never pauses) ---------- */
  const slides = $$('.hs'), copies = $$('.hc'), chs = $$('.ch');
  let hi = 0, heroT;
  const goHero = n => {
    n = (n + slides.length) % slides.length;
    if (n === hi) return;
    slides.forEach(s => s.classList.remove('is-prev'));
    slides[hi].classList.add('is-prev');
    slides[hi].classList.remove('is-active');
    copies[hi].classList.remove('is-active');
    chs[hi].classList.remove('is-active');
    hi = n;
    const img = slides[hi].querySelector('img');
    img.loading = 'eager';
    void slides[hi].offsetWidth;
    slides[hi].classList.add('is-active');
    copies[hi].classList.add('is-active');
    chs[hi].classList.add('is-active');
  };
  const startHero = () => { clearInterval(heroT); heroT = setInterval(() => goHero(hi + 1), 5000); };
  const restartBar = () => { const b = chs[hi].querySelector('.ch__bar b'); b.style.animation = 'none'; void b.offsetWidth; b.style.animation = ''; };
  chs.forEach(b => b.addEventListener('click', () => { goHero(+b.dataset.i); restartBar(); startHero(); }));
  // swipe
  let sx = null;
  const heroEl = $('#hero');
  heroEl.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  heroEl.addEventListener('touchend', e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) { goHero(hi + (dx < 0 ? 1 : -1)); restartBar(); startHero(); }
  });
  // Preload the other slides as soon as the browser is idle, so every change is instant.
  idle(() => slides.forEach(s => { const im = s.querySelector('img'); im.loading = 'eager'; preload(im.getAttribute('src')); }));
  startHero();

  /* ---------- Drag-to-scroll helper (mouse; touch uses native scrolling) ---------- */
  const dragScroll = track => {
    let down = false, startX = 0, startL = 0, moved = false, raf = 0, nextL = 0;
    track.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true; moved = false; startX = e.clientX; startL = track.scrollLeft;
    });
    window.addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 6) { moved = true; track.classList.add('is-drag'); }
      if (moved) {
        nextL = startL - dx;
        if (!raf) raf = requestAnimationFrame(() => { raf = 0; track.scrollLeft = nextL; });
      }
    }, { passive: true });
    const end = () => {
      if (!down) return;
      down = false;
      if (!moved) return;
      track.classList.remove('is-drag');
      // snap to the nearest card start (works for cards of different widths)
      const pad = track.firstElementChild ? track.firstElementChild.offsetLeft : 0;
      let best = 0, bestD = Infinity;
      [...track.children].forEach(c => { const d = Math.abs(c.offsetLeft - pad - track.scrollLeft); if (d < bestD) { bestD = d; best = c.offsetLeft - pad; } });
      track.scrollTo({ left: best, behavior: 'smooth' });
      // let the click that follows this drag be swallowed, then accept clicks again
      setTimeout(() => { moved = false; }, 0);
    };
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
    track.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
    track.addEventListener('dragstart', e => e.preventDefault());
  };
  const stepOf = track => {
    const card = track.firstElementChild;
    return card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0) : 300;
  };

  /* ---------- Shop by activity ---------- */
  const ACTS = [
    { k: 'Hunting', chip: 'Stand · blind · ground', img: 'winter-hunt', ico: 'tree', cat: 'hunting', d: 'Self-support seats and silent cushions that keep you still, warm and in the stand until the shot.', picks: ['s2', 'dwedge', 'heat'], n: 14 },
    { k: 'Fishing', chip: 'Dock · boat · shore', img: 'fishing-pond', ico: 'fish', cat: 'fishing', d: 'Swivel bucket seats and quick-dry cushions that shrug off water, slime and long waits for the bite.', picks: ['spin', 'ebucket', 'fc'], n: 9 },
    { k: 'Ice fishing', chip: 'Hard water', img: 'ice-fishing', ico: 'snow', cat: 'fishing', d: 'Kneeling pads, bucket seats and hole insulators that keep the ice under you, not in you.', picks: ['kneel', 'ice', 'ebucket'], n: 7 },
    { k: 'Stadium', chip: 'Bleachers · sidelines', img: 'stadium', ico: 'stadium', cat: 'stadium', d: 'Back support and team-colour cushions that turn cold aluminum into the best seat in the house.', picks: ['s3', 'cmate', 's2s'], n: 8 },
    { k: 'Camping', chip: 'Trail · camp · picnic', img: 'camping-tent', ico: 'tent', cat: 'camping', d: 'Packable seats and mats that block cold, damp ground at camp, on the trail and around the fire.', picks: ['wedge', 'bodymat', 'cmate'], n: 9 },
    { k: 'Garden & pets', chip: 'Yard · garage · home', img: 'gardening', ico: 'heart', cat: 'camping', d: 'Kneeling pads for the garden and garage, and insulated Thermabeds for your four-legged hunting buddy.', picks: ['kneel', 'bed', 'orig'], n: 6 }
  ];
  const acts = $('#acts');
  acts.innerHTML = ACTS.map((a, i) => `
    <article class="act${i === 0 ? ' is-open' : ''}" data-i="${i}" tabindex="0">
      <img class="act__bg" src="${I(a.img)}" alt="" loading="lazy">
      <div class="act__closed"><span class="act__ico">${ico(a.ico)}</span><span class="act__vt">${a.k}</span><span class="act__n">0${i + 1}</span></div>
      <div class="act__open">
        <div class="act__top"><span class="act__ico">${ico(a.ico)}</span><span class="act__chip">${a.chip}</span></div>
        <h3>${a.k}</h3>
        <p class="act__desc">${a.d}</p>
        <div class="act__picks">${a.picks.map(id => `<button class="pick" data-qv="${id}"><img src="${imgOf(P[id])}" alt=""><span><b>${P[id].n}</b><small>${fromPrice(P[id])}</small></span></button>`).join('')}</div>
        <div class="act__cta"><a class="btn" href="#shop" data-cat-link="${a.cat}">Shop ${a.k.toLowerCase()} ${ico('arrow')}</a><span>${a.n} products · Free shipping $50+</span></div>
      </div>
    </article>`).join('');
  const openAct = el => { if (el.classList.contains('is-open')) return; $$('.act', acts).forEach(x => x.classList.remove('is-open')); el.classList.add('is-open'); };
  const canHover = matchMedia('(hover:hover) and (min-width:1025px)').matches;
  $$('.act', acts).forEach(el => {
    if (canHover) el.addEventListener('mouseenter', () => openAct(el));
    el.addEventListener('click', () => openAct(el));
    el.addEventListener('keydown', e => { if (e.key === 'Enter') openAct(el); });
  });

  /* ---------- Best sellers ---------- */
  const CATS = {
    best: ['s2', 'dwedge', 'spin', 'heat', 'e2', 'ebucket', 'pred', 'cmate', 's3', 'inf'],
    hunting: ['s2', 'dwedge', 'e2', 'heat', 'pred', 'tree3', 'wedge', 'inf', 'mat'],
    fishing: ['spin', 'ebucket', 'fc', 'kneel', 'ice', 's3fish', 'heat'],
    stadium: ['s3', 's2s', 'cmate', 'heat', 'orig', 'fc', 'dwedge'],
    camping: ['wedge', 'dwedge', 'cmate', 'kneel', 'bodymat', 's3fish', 'heat']
  };
  const track = $('#bsTrack'), seg = $('#seg'), pill = $('.seg__pill', seg);
  const bar = $('#bsBar'), prev = $('#bsPrev'), next = $('#bsNext');

  const cardHTML = (id, i) => {
    const p = P[id];
    const alt = altOf(p, 0);
    const badges = [p.badge ? `<span class="badge${/Best|Fan/.test(p.badge) ? ' badge--orange' : ''}">${p.badge}</span>` : '', '<span class="badge badge--light">Made in USA</span>'].join('');
    return `<article class="pc" data-id="${id}" data-c="0" data-s="0" style="animation-delay:${Math.min(i, 5) * 60}ms">
      <div class="pc__media${alt ? ' has-alt' : ''}">
        <div class="pc__badges">${badges}</div>
        <button class="pc__fav" aria-label="Save to wishlist">${ico('heart')}</button>
        <img class="pc__main" src="${imgOf(p)}" alt="${p.n}" loading="lazy" draggable="false">
        ${alt ? `<img class="pc__alt" src="${alt}" alt="" loading="lazy" draggable="false">` : ''}
        <button class="pc__qv" data-qvcard>${ico('eye')} Quick view</button>
      </div>
      <div class="pc__body">
        <div class="pc__rating">${stars(5)}<b>${p.r.toFixed(1)}</b>(${p.rc})</div>
        <h3 class="pc__name">${p.n}</h3>
        <div class="pc__price"><span class="pc__amt">${money(priceOf(p))}</span><small>${p.t}</small></div>
        ${p.colors || p.sizes ? `<div class="pc__opts">
          ${p.colors ? `<div><p class="pc__optlbl">Color: <b class="pc__clbl">${p.colors[0].l}</b></p><div class="swatches">${p.colors.map((c, k) => `<button class="sw sw--${c.sw}${k ? '' : ' is-active'}" data-c="${k}" title="${c.l}" aria-label="${c.l}"></button>`).join('')}</div></div>` : ''}
          ${p.sizes ? `<div><p class="pc__optlbl">Size</p><div class="sizes">${p.sizes.map((s, k) => `<button class="sz${k ? '' : ' is-active'}" data-s="${k}">${s[0]}</button>`).join('')}</div></div>` : ''}
        </div>` : ''}
        <div class="pc__add"><button class="btn" data-addcard>${ico('bag')} Add to bag</button></div>
      </div>
    </article>`;
  };

  const updateBar = () => {
    const max = track.scrollWidth - track.clientWidth;
    const w = Math.min(100, track.clientWidth / track.scrollWidth * 100);
    const l = max > 0 ? track.scrollLeft / max * (100 - w) : 0;
    bar.style.width = w + '%';
    bar.style.left = l + '%';
    prev.disabled = track.scrollLeft < 4;
    next.disabled = track.scrollLeft > max - 4;
  };
  const movePill = () => {
    const b = $('.is-active', seg);
    pill.style.left = b.offsetLeft + 'px';
    pill.style.width = b.offsetWidth + 'px';
  };
  const setCat = cat => {
    if (!CATS[cat]) return;
    $$('button', seg).forEach(b => b.classList.toggle('is-active', b.dataset.cat === cat));
    track.innerHTML = CATS[cat].map(cardHTML).join('');
    track.scrollLeft = 0;
    movePill();
    const ab = $('.is-active', seg);
    if (seg.scrollWidth > seg.clientWidth) seg.scrollTo({ left: ab.offsetLeft - 20, behavior: 'smooth' });
    requestAnimationFrame(updateBar);
  };
  seg.addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (b) setCat(b.dataset.cat); });
  prev.addEventListener('click', () => track.scrollBy({ left: -stepOf(track), behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: stepOf(track), behavior: 'smooth' }));
  track.addEventListener('scroll', updateBar, { passive: true });
  window.addEventListener('resize', () => { movePill(); updateBar(); });
  dragScroll(track);

  track.addEventListener('click', e => {
    const card = e.target.closest('.pc'); if (!card) return;
    const p = P[card.dataset.id];
    const sw = e.target.closest('.sw'), sz = e.target.closest('.sz');
    if (sw) {
      const c = +sw.dataset.c;
      card.dataset.c = c;
      $$('.sw', card).forEach(x => x.classList.toggle('is-active', x === sw));
      $('.pc__clbl', card).textContent = p.colors[c].l;
      swapImg($('.pc__main', card), imgOf(p, c));
      const alt = $('.pc__alt', card);
      if (alt && !p.x) swapImg(alt, altOf(p, c));
    }
    if (sz) {
      const s = +sz.dataset.s;
      card.dataset.s = s;
      $$('.sz', card).forEach(x => x.classList.toggle('is-active', x === sz));
      $('.pc__amt', card).textContent = money(priceOf(p, s));
    }
    if (e.target.closest('.pc__fav')) {
      const f = e.target.closest('.pc__fav'); f.classList.toggle('is-on');
      say(f.classList.contains('is-on') ? 'Saved to your wishlist' : 'Removed from wishlist');
    }
    if (e.target.closest('[data-qvcard]')) openQV(card.dataset.id, +card.dataset.c, +card.dataset.s);
    if (e.target.closest('[data-addcard]')) addToCart(card.dataset.id, +card.dataset.c, +card.dataset.s);
  });
  // Warm up a card's colour photos the moment the shopper points at it (or focuses it).
  const warmCard = e => {
    const card = e.target.closest && e.target.closest('.pc');
    if (!card || card.dataset.warm) return;
    card.dataset.warm = 1;
    const p = P[card.dataset.id];
    (p.colors || []).forEach(c => preload(I(c.img)));
    (p.x || []).forEach(x => preload(I(x)));
  };
  track.addEventListener('pointerover', warmCard, { passive: true });
  track.addEventListener('focusin', warmCard);
  setCat('best');
  if (document.fonts) document.fonts.ready.then(movePill);

  // category links anywhere on the page
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-cat-link]');
    if (a) setCat(a.dataset.catLink);
    if (e.target.closest('[data-close-mnav]') && mnav.classList.contains('is-open')) closeMnav();
  });

  /* ---------- Quick view ---------- */
  const qv = $('#qv');
  let qvState = null;
  const openModal = m => { m.classList.add('is-open'); m.setAttribute('aria-hidden', 'false'); lock(true); };
  const closeModal = m => { m.classList.remove('is-open'); m.setAttribute('aria-hidden', 'true'); if (!cartEl.classList.contains('is-open')) lock(false); };
  function closeAllModals() { $$('.modal.is-open').forEach(closeModal); }
  $$('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close-modal]')) closeModal(m); }));

  const renderQV = () => {
    const { id, c, s, q } = qvState, p = P[id];
    const gallery = [...(p.colors ? p.colors.map(x => x.img) : [p.img]), ...(p.x || [])];
    const qImg = $('#qvImg');
    if (qvState.fresh) { qImg.src = imgOf(p, c); qvState.fresh = false; } else swapImg(qImg, imgOf(p, c));
    qImg.alt = p.n;
    const cur = p.colors ? p.colors[c].img : p.img;
    $('#qvThumbs').innerHTML = gallery.map(g => `<button class="${g === cur ? 'is-active' : ''}" data-g="${g}"><img src="${I(g)}" alt=""></button>`).join('');
    $('#qvInfo').innerHTML = `
      <p class="kicker">${p.t}</p>
      <h3>${p.n}</h3>
      <div class="pc__rating">${stars(5)}<b>${p.r.toFixed(1)}</b>(${p.rc} reviews)</div>
      <div class="qv__price">${money(priceOf(p, s))}</div>
      <p class="qv__desc">${p.d}</p>
      <ul class="qv__feats">${p.f.map(f => `<li>${ico('check')}${f}</li>`).join('')}</ul>
      ${p.colors ? `<div class="qv__opt"><p class="pc__optlbl">Color: <b>${p.colors[c].l}</b></p><div class="swatches">${p.colors.map((x, k) => `<button class="sw sw--${x.sw}${k === c ? ' is-active' : ''}" data-qc="${k}" aria-label="${x.l}" title="${x.l}"></button>`).join('')}</div></div>` : ''}
      ${p.sizes ? `<div class="qv__opt"><p class="pc__optlbl">Size: <b>${p.sizes[s][0]}</b></p><div class="sizes">${p.sizes.map((x, k) => `<button class="sz${k === s ? ' is-active' : ''}" data-qs="${k}">${x[0]} · ${money(x[1])}</button>`).join('')}</div></div>` : ''}
      <div class="qv__buy"><div class="qty"><button data-qq="-1" aria-label="Decrease">${ico('minus')}</button><span>${q}</span><button data-qq="1" aria-label="Increase">${ico('plus')}</button></div>
        <button class="btn btn--orange" data-qvadd>${ico('bag')} Add to bag · ${money(priceOf(p, s) * q)}</button></div>
      <div class="qv__trust"><span>${ico('truck')} Free shipping $50+</span><span>${ico('shield')} Satisfaction guaranteed</span><span><svg class="flag"><use href="#i-flag"/></svg> Made in USA</span></div>`;
  };
  function openQV(id, c = 0, s = 0) {
    if (!P[id]) return;
    qvState = { id, c, s, q: 1, fresh: true };
    const pp = P[id];
    [...(pp.colors ? pp.colors.map(x => x.img) : [pp.img]), ...(pp.x || [])].forEach(g => preload(I(g)));
    renderQV();
    closeCart();
    openModal(qv);
  }
  qv.addEventListener('click', e => {
    if (!qvState) return;
    const p = P[qvState.id];
    const t = e.target.closest('[data-g]'), qc = e.target.closest('[data-qc]'), qs = e.target.closest('[data-qs]'), qq = e.target.closest('[data-qq]');
    if (t) {
      swapImg($('#qvImg'), I(t.dataset.g));
      $$('#qvThumbs button').forEach(b => b.classList.toggle('is-active', b === t));
      const ci = p.colors ? p.colors.findIndex(x => x.img === t.dataset.g) : -1;
      if (ci > -1 && ci !== qvState.c) { qvState.c = ci; renderQV(); }
    }
    if (qc) { qvState.c = +qc.dataset.qc; renderQV(); }
    if (qs) { qvState.s = +qs.dataset.qs; renderQV(); }
    if (qq) { qvState.q = Math.max(1, qvState.q + +qq.dataset.qq); renderQV(); }
    if (e.target.closest('[data-qvadd]')) { closeModal(qv); addToCart(qvState.id, qvState.c, qvState.s, qvState.q); }
  });
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-qv]');
    if (!t || t.closest('#qv')) return;
    e.preventDefault();
    setMega(false);
    openQV(t.dataset.qv);
  });

  /* ---------- Why: word rotator ---------- */
  const rotWords = $$('#rot b');
  let ri = 0;
  setInterval(() => {
    const cur = rotWords[ri];
    cur.classList.remove('is-on'); cur.classList.add('is-out');
    setTimeout(() => cur.classList.remove('is-out'), 650);
    ri = (ri + 1) % rotWords.length;
    rotWords[ri].classList.add('is-on');
  }, 2200);

  /* ---------- Seat finder ---------- */
  const FIND = {
    hunting: { back: ['s2', 'hero-hunting'], cushion: ['heat', 'winter-hunt'], premium: ['dwedge', 'turkey-hunt'] },
    fishing: { back: ['s3fish', 'gen-fishing-highback'], cushion: ['fc', 'fishing-kit'], premium: ['spin', 'hero-fishing'] },
    stadium: { back: ['s3', 'hero-sideline'], cushion: ['cmate', 'stadium'], premium: ['s2s', 'gen-stadium-s2'] },
    camping: { back: ['wedge', 'trailside'], cushion: ['cmate', 'camping-tent'], premium: ['dwedge', 'stargazing'] }
  };
  const WHY_WHERE = { hunting: 'Quiet in the stand, with no rustle to spook game', fishing: 'Shrugs off water, slime and spills', stadium: 'Turns cold aluminum bleachers warm', camping: 'Blocks cold, damp ground at camp and on the trail' };
  const WHY_STYLE = { back: 'Built-in back support for long sits', cushion: 'Packs flat and weighs next to nothing', premium: 'Our most comfortable pick for this spot' };
  const fs = { where: 'hunting', style: 'back', c: 0, s: 0, touched: 1 };
  const fImgs = $('#fndImgs');
  const lifestyle = [...new Set(Object.values(FIND).flatMap(o => Object.values(o).map(v => v[1])))];
  fImgs.innerHTML = lifestyle.map((k, i) => `<img ${i ? 'data-src' : 'src'}="${I(k)}" data-k="${k}" alt="" decoding="async">`).join('');
  const loadLazy = im => { if (im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } };
  // Load every finder photo + matched product before the shopper reaches the section,
  // so each tap changes the picture immediately.
  whenNear($('#finder'), () => {
    $$('img', fImgs).forEach(loadLazy);
    Object.values(FIND).forEach(o => Object.values(o).forEach(([id]) => (P[id].colors || [{ img: P[id].img }]).forEach(c => preload(I(c.img)))));
  });
  let lastFindId = null;

  const renderFinder = () => {
    const [id, scene] = FIND[fs.where][fs.style];
    const p = P[id];
    if (id !== lastFindId) { fs.c = 0; fs.s = 0; }
    $$('img', fImgs).forEach(im => { const on = im.dataset.k === scene; if (on) loadLazy(im); im.classList.toggle('is-on', on); });
    $$('.fnd__steps-ind span').forEach((s, i) => s.classList.toggle('is-on', i < fs.touched));
    // colours
    $('#fndColors').innerHTML = (p.colors || [{ l: 'Standard', sw: 'black' }]).map((c, k) => `<button class="fcol${k === fs.c ? ' is-active' : ''}" data-fc="${k}"><span class="sw sw--${c.sw}"></span>${c.l}</button>`).join('');
    // floating card
    const card = $('#fndCard');
    const newSrc = imgOf(p, fs.c);
    const curImg = $('.fnd__card-img img', card);
    if (curImg && id === lastFindId) {
      if (curImg.getAttribute('src') !== newSrc) {
        curImg.dataset.want = newSrc;
        preload(newSrc).then(() => {
          if (curImg.dataset.want !== newSrc) return;
          curImg.classList.add('is-swap');
          setTimeout(() => { curImg.src = newSrc; requestAnimationFrame(() => curImg.classList.remove('is-swap')); }, 160);
        });
      }
      $('.fnd__card-price', card).firstChild.textContent = money(priceOf(p, fs.s));
      $('.fnd__card-col', card).textContent = colorLbl(p, fs.c) || p.t;
    } else {
      card.innerHTML = `<div class="fnd__card-img"><img src="${newSrc}" alt="${p.n}"></div>
        <div><small>${ico('sparkle')} Your match</small><h4>${p.n}</h4><div class="pc__rating">${stars(5)}<b>${p.r.toFixed(1)}</b><span class="fnd__card-col">${colorLbl(p, fs.c) || p.t}</span></div></div>
        <div class="fnd__card-price">${money(priceOf(p, fs.s))}<small>${p.sizes ? sizeLbl(p, fs.s) : 'Made in USA'}</small></div>`;
      const im = $('.fnd__card-img img', card); im.classList.add('is-swap'); requestAnimationFrame(() => requestAnimationFrame(() => im.classList.remove('is-swap')));
    }
    if (p.sizes) $('.fnd__card-price small', card).textContent = sizeLbl(p, fs.s);
    // result panel
    $('#fndResult').innerHTML = `
      <ul class="fnd__why"><li>${ico('flame')}Reflects your body heat, with no batteries</li><li>${ico('check')}${WHY_STYLE[fs.style]}</li><li>${ico('check')}${WHY_WHERE[fs.where]}</li></ul>
      ${p.sizes ? `<div class="fnd__sizes"><p class="pc__optlbl" style="color:rgba(255,255,255,.6)">Size</p><div class="sizes">${p.sizes.map((x, k) => `<button class="sz${k === fs.s ? ' is-active' : ''}" data-fs="${k}">${x[0]} · ${money(x[1])}</button>`).join('')}</div></div>` : ''}
      <div class="fnd__btns"><button class="btn btn--orange" data-fadd>${ico('bag')} Add to bag · ${money(priceOf(p, fs.s))}</button><button class="btn btn--outline-light" data-qv="${id}">Quick view</button><button class="btn btn--outline-light" data-freset aria-label="Start over">${ico('refresh')}</button></div>`;
    lastFindId = id;
  };
  $$('.fnd__opts').forEach(g => g.addEventListener('click', e => {
    const b = e.target.closest('[data-val]'); if (!b) return;
    $$('[data-val]', g).forEach(x => x.classList.toggle('is-active', x === b));
    fs[g.dataset.group] = b.dataset.val;
    fs.touched = Math.max(fs.touched, g.dataset.group === 'where' ? 1 : 2);
    renderFinder();
  }));
  $('#fndColors').addEventListener('click', e => { const b = e.target.closest('[data-fc]'); if (!b) return; fs.c = +b.dataset.fc; fs.touched = 3; renderFinder(); });
  $('#fndResult').addEventListener('click', e => {
    const sz = e.target.closest('[data-fs]');
    if (sz) { fs.s = +sz.dataset.fs; renderFinder(); }
    if (e.target.closest('[data-fadd]')) addToCart(FIND[fs.where][fs.style][0], fs.c, fs.s);
    if (e.target.closest('[data-freset]')) {
      Object.assign(fs, { where: 'hunting', style: 'back', c: 0, s: 0, touched: 1 });
      $$('.fo').forEach((b, i) => b.classList.toggle('is-active', i === 0));
      $$('.fs').forEach((b, i) => b.classList.toggle('is-active', i === 0));
      lastFindId = null; renderFinder();
    }
  });
  renderFinder();

  /* ---------- Kit builder ---------- */
  const KITS = {
    hunter: { t: 'The Hunter kit', d: 'Everything for a warm, silent all-day sit in the stand.', bg: 'winter-hunt', items: ['s2', 'mat', 'heat', 'pred'] },
    angler: { t: 'The Angler kit', d: 'Bucket, ice and dock comfort, from first light to last cast.', bg: 'ice-fishing', items: ['spin', 'kneel', 'fc', 'ice'] },
    sideline: { t: 'The Sideline kit', d: 'Warm seats for the whole family, every game of the season.', bg: 'stadium', items: ['s3', 'cmate', 'heat', 'orig'] }
  };
  const POS = [
    { l: '6%', t: '24%', w: '46%', d: '0s' }, { l: '54%', t: '18%', w: '36%', d: '.05s' },
    { l: '57%', t: '56%', w: '31%', d: '.1s' }, { l: '22%', t: '62%', w: '30%', d: '.15s' }
  ];
  let kitKey = 'hunter';
  const kitOn = { hunter: [1, 1, 1, 1], angler: [1, 1, 1, 1], sideline: [1, 1, 1, 1] };
  const stage = $('#kitStage'), kitItems = $('#kitItems');
  const kitCalc = () => {
    const k = KITS[kitKey], on = kitOn[kitKey];
    const n = on.filter(Boolean).length;
    const sub = k.items.reduce((a, id, i) => a + (on[i] ? priceOf(P[id]) : 0), 0);
    const rate = KIT_RATES[n] || 0;
    return { n, sub, rate, save: sub * rate };
  };
  const updateKit = () => {
    const on = kitOn[kitKey], { n, sub, rate, save: sv } = kitCalc();
    $$('.kprod', stage).forEach((el, i) => el.classList.toggle('is-off', !on[i]));
    $$('.ki', kitItems).forEach((el, i) => {
      el.classList.toggle('is-off', !on[i]);
      const p = P[KITS[kitKey].items[i]], pr = priceOf(p);
      $('.ki__price', el).innerHTML = on[i] && rate ? `${money(pr * (1 - rate))}<s>${money(pr)}</s>` : money(pr);
    });
    $('#tierFill').style.width = ({ 0: 0, 1: 8, 2: 18, 3: 55, 4: 100 })[n] + '%';
    $$('.tiers__steps span').forEach(s => s.classList.toggle('is-hit', n >= +s.dataset.t));
    $('#kitSub').textContent = money(sub);
    $('#kitSaveLbl').textContent = rate ? `Kit savings (${rate * 100}%)` : 'Kit savings';
    $('#kitSave').textContent = '−' + money(sv);
    $('#kitTotal').textContent = money(sub - sv);
    const badge = $('#kitBadge');
    badge.textContent = sv ? `You save ${money(sv)}` : n === 1 ? 'Add 1 more to save 5%' : 'Pick 2+ items';
    badge.classList.remove('pop'); void badge.offsetWidth; badge.classList.add('pop');
    const pillEl = $('.kit__save-pill', stage); if (pillEl) pillEl.textContent = rate ? `${rate * 100}% off` : 'Bundle & save';
    $('#kitAdd').disabled = n === 0;
    $('#kitAdd').innerHTML = n ? `${ico('bag')} Add ${n} item${n > 1 ? 's' : ''} to bag · ${money(sub - sv)}` : 'Select at least one item';
  };
  const renderKit = () => {
    const k = KITS[kitKey];
    stage.innerHTML = `<img class="kit__bg" src="${I('kitbg-' + k.bg)}" alt="">
      <div class="kit__head"><div><h3>${k.t}</h3><p>${k.d}</p></div><span class="kit__save-pill">15% off</span></div>
      ${k.items.map((id, i) => `<div class="kprod" style="left:${POS[i].l};top:${POS[i].t};--w:${POS[i].w};--d:${POS[i].d}">
        <img src="${imgOf(P[id])}" alt="${P[id].n}">
        <button class="hot" data-ki="${i}" style="left:12%;top:8%" aria-label="Toggle ${P[id].n}">${i + 1}<span class="hot__tip">${P[id].n} · <b>${money(priceOf(P[id]))}</b></span></button></div>`).join('')}`;
    kitItems.innerHTML = k.items.map((id, i) => {
      const p = P[id];
      return `<div class="ki" data-ki="${i}" role="checkbox" tabindex="0" style="animation-delay:${i * 40}ms">
        <span class="ki__chk">${ico('check')}</span><img class="ki__img" src="${imgOf(p)}" alt="">
        <div class="ki__name">${i + 1}. ${p.n}<small>${[colorLbl(p, 0), sizeLbl(p, 0)].filter(Boolean).join(' · ') || p.t}</small></div>
        <div class="ki__price"></div></div>`;
    }).join('');
    updateKit();
  };
  const toggleKi = i => { kitOn[kitKey][i] = kitOn[kitKey][i] ? 0 : 1; updateKit(); };
  stage.addEventListener('click', e => { const h = e.target.closest('.hot'); if (h) toggleKi(+h.dataset.ki); });
  kitItems.addEventListener('click', e => { const k = e.target.closest('.ki'); if (k) toggleKi(+k.dataset.ki); });
  kitItems.addEventListener('keydown', e => { const k = e.target.closest('.ki'); if (k && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggleKi(+k.dataset.ki); } });
  kitItems.addEventListener('mouseover', e => {
    const k = e.target.closest('.ki');
    $$('.hot', stage).forEach(h => h.classList.toggle('is-hl', !!k && h.dataset.ki === k.dataset.ki));
  });
  kitItems.addEventListener('mouseleave', () => $$('.hot', stage).forEach(h => h.classList.remove('is-hl')));
  stage.addEventListener('mouseover', e => {
    const h = e.target.closest('.hot');
    $$('.ki', kitItems).forEach(k => k.classList.toggle('is-hl', !!h && k.dataset.ki === h.dataset.ki));
  });
  $('#kitTabs').addEventListener('click', e => {
    const b = e.target.closest('[data-kit]'); if (!b) return;
    if (b.dataset.kit === kitKey) return;
    $$('#kitTabs button').forEach(x => x.classList.toggle('is-active', x === b));
    kitKey = b.dataset.kit;
    // tab reacts instantly; content swaps as soon as its photos are ready (max 600ms wait)
    const want = kitKey;
    Promise.race([warmKit(want), new Promise(r => setTimeout(r, 600))]).then(() => { if (kitKey === want) renderKit(); });
  });
  const warmKit = key => { const k = KITS[key]; return Promise.all([preload(I('kitbg-' + k.bg)), ...k.items.map(id => preload(imgOf(P[id])))]); };
  $('#kitTabs').addEventListener('pointerover', e => { const b = e.target.closest('[data-kit]'); if (b) warmKit(b.dataset.kit); }, { passive: true });
  $('#kitAdd').addEventListener('click', () => {
    const k = KITS[kitKey], on = kitOn[kitKey];
    k.items.forEach((id, i) => {
      if (!on[i]) return;
      const l = cart.find(x => x.id === id && x.kit === kitKey && x.c === 0 && x.s === 0);
      if (l) l.q += 1; else cart.push({ id, c: 0, s: 0, q: 1, kit: kitKey });
    });
    renderCart(); openCart();
  });
  renderKit();
  // Kit tabs switch instantly: load all three kits' photos before the section is reached.
  whenNear($('#kits'), () => Object.values(KITS).forEach(k => { preload(I('kitbg-' + k.bg)); k.items.forEach(id => preload(imgOf(P[id]))); }));

  /* ---------- Pause looping animations in sections that are off screen ---------- */
  if ('IntersectionObserver' in window) {
    const pio = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('is-off', !e.isIntersecting)), { rootMargin: '100px 0px' });
    $$('.trustbar, #why, #kits, #usa, #community').forEach(el => pio.observe(el));
  }

  /* ---------- Reviews ---------- */
  const rvTrack = $('#rvTrack');
  dragScroll(rvTrack);
  const rvNav = () => {
    const max = rvTrack.scrollWidth - rvTrack.clientWidth;
    $('#rvPrev').disabled = rvTrack.scrollLeft < 4;
    $('#rvNext').disabled = rvTrack.scrollLeft > max - 4;
  };
  rvTrack.addEventListener('scroll', rvNav, { passive: true });
  $('#rvPrev').addEventListener('click', () => rvTrack.scrollBy({ left: -stepOf(rvTrack), behavior: 'smooth' }));
  $('#rvNext').addEventListener('click', () => rvTrack.scrollBy({ left: stepOf(rvTrack), behavior: 'smooth' }));
  rvNav();

  const STORIES = {
    grandpa: { t: "Grandpa's rock", img: 'story-grandpas-rock', p: 'wedge', text: [
      'My first and most-treasured hunting experiences were with my grandfather. Grandpa always got his deer, and once I was old enough, I was the lucky one who got to sit with him.',
      'On opening morning, we would always sit on the same rock that overlooked the convergence of two trails. I remember two things vividly. One, we always got a buck by 9:00 am. Grandpa never missed. And two, sitting on that rock was nothing short of a pain in the butt, literally. I didn\'t dare move, but, boy, did my butt hurt after awhile.',
      'Grandpa is gone now, but I still sit on that rock, and I frequently get my deer. But there is one thing I do differently from Grandpa: I always bring a Therm-A-Seat!'] },
    tree: { t: 'The Killing Tree', img: 'story-killing-tree', p: 'wedge', text: [
      'This tree is affectionately called the Killing Tree. Countless turkey hunters have killed their first tom while sitting against this tree. The spot is not a sure thing, but it\'s about as close as you can get. But only if you are patient.',
      'The birds roost nearby but almost always work their way out into an adjacent cornfield for a little breakfast. It\'s not until almost mid-morning that they filter back into the woods. When they do, they come by the Killing Tree. This means you need the patience and gumption to wait for the birds.',
      'So, bring your trusty shotgun, your favorite call, and, most important, a Wedge from Therm-A-Seat. Because when you sit at the Killing Tree, one thing is certain: you\'ll tag your turkey if you can sit long enough. And nothing makes it easier to sit than the supremely comfortable Wedge!'] },
    moose: { t: 'Moose butt', img: 'story-moose-butt', p: 'tree3', text: [
      'If you hunt from a treestand, you know what it\'s like to sit for long hours on a hard surface. Sure, most better stands come with cushions, but those cushions are usually low quality and don\'t last very long when left out in the elements, and few of us take them in.',
      'So, eventually, those cushions get tossed, and, invariably, you end up sitting on a hard metal seat. The result is a major case of moose butt, an affliction that causes discomfort and the "squirms," which isn\'t good if you\'re trying to sit still.',
      'The solution is a Therm-A-Seat. Therm-A-Seats are far more durable and comfortable than a cheap cushion. And they\'re easy to transport because they attach to your belt and weigh next to nothing. Best of all, you\'ll be able to sit longer and stay still, and that means you\'re more likely to bag a big buck!'] },
    legend: { t: 'Outdoor legend', img: 'story-outdoor-legend', p: 'heat', text: [
      'To me and my brothers, our father was an outdoor legend. It wasn\'t because he always bagged his buck, never missed a duck, or always got his limit of fish. Rather, Dad was an outdoor legend because he made sure we always had the latest equipment. That way, even as youngsters, we were able to enjoy our outdoor pursuits and better-than-average success.',
      'We were among the first to have a depth finder for fishing. We always had nice rods and reels. He helped us make treestands. He got us a power auger. The list goes on and on.',
      'Interestingly, of all those innovative products we used those decades ago, few have stood the test of time. One that has is the Heat-A-Seat. Sure, today\'s fabrics and insulations are better, but the concept really hasn\'t changed. We all used our Heat-A-Seats then and still do today. That\'s really saying something! It\'s testament to a good product. And, it\'s fair to say, Heat-A-Seat is an outdoor legend!'] }
  };
  rvTrack.addEventListener('click', e => {
    const f = e.target.closest('[data-story]');
    if (!f || !e.target.closest('.rv__more, .rv__img, h4')) return;
    const s = STORIES[f.dataset.story];
    $('#storyImg').src = I(s.img);
    $('#storyTitle').textContent = s.t;
    $('#storyText').innerHTML = s.text.map(t => `<p>${t}</p>`).join('') + `<button class="btn btn--dark" data-qv="${s.p}">Shop the ${P[s.p].n} ${ico('arrow')}</button>`;
    openModal($('#storyModal'));
  });
  $('#storyModal').addEventListener('click', e => { if (e.target.closest('[data-qv]')) closeModal($('#storyModal')); });

  // write a review
  const rvModal = $('#reviewModal'), rvForm = $('#rvForm');
  $('#rfProduct').innerHTML = Object.entries(P).map(([id, p]) => `<option value="${id}">${p.n}</option>`).join('');
  let rating = 5;
  const paintStars = n => $$('#rfStars button').forEach(b => b.classList.toggle('is-on', +b.dataset.s <= n));
  paintStars(rating);
  $('#rfStars').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) { rating = +b.dataset.s; paintStars(rating); } });
  $('#rfStars').addEventListener('mouseover', e => { const b = e.target.closest('[data-s]'); if (b) paintStars(+b.dataset.s); });
  $('#rfStars').addEventListener('mouseleave', () => paintStars(rating));
  $('#writeReview').addEventListener('click', () => { rvForm.classList.remove('is-done'); rvForm.reset(); paintStars(rating = 5); openModal(rvModal); });
  rvForm.addEventListener('submit', e => { e.preventDefault(); rvForm.classList.add('is-done'); setTimeout(() => closeModal(rvModal), 2200); });

  /* ---------- Reveal + counters ---------- */
  const countUp = el => {
    const to = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now(), dur = 1400;
    const tick = t => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-in');
      if (en.target.dataset.count) countUp(en.target);
      io.unobserve(en.target);
    }), { threshold: .15 });
    $$('.reveal, [data-count]').forEach(el => io.observe(el));
  } else $$('.reveal').forEach(el => el.classList.add('is-in'));

  /* ---------- Store finder ---------- */
  $('#zipForm').addEventListener('submit', e => {
    e.preventDefault();
    const v = $('input', e.target).value.trim();
    const msg = $('#zipMsg');
    if (!/^(\d{5}(-\d{4})?|[A-Za-z]\d[A-Za-z] ?\d[A-Za-z]\d)$/.test(v)) { msg.textContent = 'Please enter a valid US ZIP or Canadian postal code.'; return; }
    const ca = /^[A-Za-z]/.test(v);
    $$('.rt').forEach(r => r.classList.remove('is-near'));
    const pool = $$('.rt').filter(r => { const f = $('.rt__flag', r); return f && f.textContent === (ca ? 'CA' : 'US'); });
    pool.slice(0, 3).forEach(r => r.classList.add('is-near'));
    msg.textContent = `Store locator preview for ${v.toUpperCase()}: in the live build this lists the nearest dealers with stock.`;
  });

  /* ---------- Instagram rows ---------- */
  const IG = [
    ['hero-hunting', 'First light, warm seat. #StayOutdoors'], ['ice-fishing', 'Hard water, soft landing.'], ['hero-sideline', 'Game day on the sidelines.'],
    ['bucket-lifestyle', 'Bucket seat season is here.'], ['stargazing', 'Night skies, warm seats.'], ['turkey-hunt', 'Waiting on the Killing Tree.'],
    ['fishing-kit', 'Packed and ready for the pond.'], ['camping-tent', 'Base camp comfort.'], ['tailgate', 'Tailgate approved.'],
    ['birdwatching', 'Sit still. Stay warm. Look up.'], ['winter-hunt', 'Below freezing? No problem.'], ['thermabed-dog', 'The hunting buddy gets one too.'],
    ['beach', 'Rocky beaches, dry pants.'], ['trailside', 'Trailside break, done right.']
  ];
  const igTile = ([img, cap]) => `<a class="igp" href="https://www.instagram.com/thermaseat/" target="_blank" rel="noopener" tabindex="-1"><img src="${I(img)}" alt="" loading="lazy"><i>${ico('ig')}</i><span>${cap}</span></a>`;
  const half = Math.ceil(IG.length / 2);
  const rowA = IG.slice(0, half).map(igTile).join(''), rowB = IG.slice(half).map(igTile).join('');
  $$('.ig__row--a .ig__group').forEach(g => g.innerHTML = rowA);
  $$('.ig__row--b .ig__group').forEach(g => g.innerHTML = rowB);

  /* ---------- Footer lettering ---------- */
  const mega = $('#footerMega');
  const word = mega.textContent;
  mega.innerHTML = [...word].map(ch => ch === ' ' ? '<span class="ltr sp" aria-hidden="true"> </span>' : `<span class="ltr" aria-hidden="true">${ch}</span>`).join('');
  const ltrs = $$('.ltr', mega);
  mega.addEventListener('mouseover', e => {
    const l = e.target.closest('.ltr'); if (!l) return;
    const i = ltrs.indexOf(l);
    ltrs.forEach((x, k) => x.classList.toggle('near', Math.abs(k - i) === 1));
  });
  mega.addEventListener('mouseleave', () => ltrs.forEach(x => x.classList.remove('near')));

  /* ---------- Search ---------- */
  const search = $('#search'), sInput = $('#searchInput'), sRes = $('#searchResults');
  const renderSearch = q => {
    q = q.trim().toLowerCase();
    const ids = Object.keys(P).filter(id => !q || (P[id].n + ' ' + P[id].t).toLowerCase().includes(q)).slice(0, q ? 10 : 6);
    $('.search__label').textContent = q ? `${ids.length} result${ids.length === 1 ? '' : 's'}` : 'Popular';
    sRes.innerHTML = ids.map(id => `<button class="sres" data-qv="${id}"><img src="${imgOf(P[id])}" alt=""><span><strong>${P[id].n}</strong><span>${fromPrice(P[id])}</span></span></button>`).join('') || '<p style="padding:8px;color:var(--muted)">No matches. Try "cushion" or "bucket".</p>';
  };
  const openSearch = () => { renderSearch(''); search.classList.add('is-open'); search.setAttribute('aria-hidden', 'false'); sInput.focus(); requestAnimationFrame(() => sInput.focus()); };
  const closeSearch = () => { search.classList.remove('is-open'); search.setAttribute('aria-hidden', 'true'); sInput.value = ''; };
  $('#openSearch').addEventListener('click', openSearch);
  $('#closeSearch').addEventListener('click', closeSearch);
  search.addEventListener('click', e => { if (e.target === search || e.target.closest('[data-qv]')) closeSearch(); });
  sInput.addEventListener('input', () => renderSearch(sInput.value));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeSearch(); closeCart(); closeAllModals(); closeMnav(); setMega(false); }
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
  });

  renderCart();
})();
