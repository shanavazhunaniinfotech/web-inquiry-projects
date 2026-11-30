/* =========================================================
   EESHA PATEL — cut-and-paste zine
   Garment stickers, outfit slot machine, curling lookbook,
   scroll-stretched headlines, torn paper and the side cart.
   ========================================================= */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rand = function (a, b) { return a + Math.random() * (b - a); };
  var money = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };

  var INK = '#16141A', PAPER = '#F3EEE3', BUTTER = '#F8E08E';

  /* ---------------------------------------------------------
     Product catalogue: real product photography on clean backgrounds.
     pos/zoom frame each shot inside a square studio tile.
     --------------------------------------------------------- */
  function pexels(id, w) { return 'https://images.pexels.com/photos/' + id + '/pexels-photo-' + id + '.jpeg?auto=compress&cs=tinysrgb&w=' + w; }
  var PRODUCTS = [
    { id: 't1', name: 'Studio White Tee', type: 'top', ph: 11671964, pos: '50% 75%', zoom: 1.3, price: 38, vibe: 'soft', best: true },
    { id: 't2', name: 'Clementine Boxy Tee', type: 'top', ph: 8148577, pos: '42% 58%', zoom: 1.15, price: 42, vibe: 'loud', best: true },
    { id: 't3', name: 'Ink Heavyweight Tee', type: 'top', ph: 8532616, pos: '50% 55%', zoom: 1.05, price: 44, vibe: 'sharp' },
    { id: 't4', name: 'Blush Drop-Shoulder Tee', type: 'top', ph: 9558761, pos: '58% 55%', zoom: 1.25, price: 48, vibe: 'soft' },
    { id: 't5', name: 'Crisp Poplin Shirt', type: 'top', ph: 28576622, pos: '40% 60%', zoom: 1.1, price: 78, vibe: 'sharp', best: true },
    { id: 'b1', name: 'Faded Cut-Off Short', type: 'bottom', ph: 4554337, pos: '50% 50%', zoom: 1, price: 58, vibe: 'loud', best: true },
    { id: 'b2', name: 'Everyday Straight Jean', type: 'bottom', ph: 17630811, pos: '50% 50%', zoom: 1.35, price: 92, vibe: 'soft' },
    { id: 'b3', name: 'Check Wrap Mini', type: 'bottom', ph: 4120181, pos: '50% 90%', zoom: 1.9, price: 68, vibe: 'loud', best: true },
    { id: 'b4', name: 'Cloud Wide Trouser', type: 'bottom', ph: 19317139, pos: '52% 74%', zoom: 1.9, price: 96, vibe: 'sharp', best: true },
    { id: 'b5', name: 'Paper Poplin Short', type: 'bottom', ph: 20356179, pos: '50% 92%', zoom: 1.45, price: 64, vibe: 'soft' },
    { id: 'l1', name: 'Staple Denim Jacket', type: 'layer', ph: 16428589, pos: '50% 42%', zoom: 1.25, price: 118, vibe: 'loud', best: true },
    { id: 'l2', name: 'Editor Check Waistcoat', type: 'layer', ph: 5380086, pos: '50% 48%', zoom: 1.1, price: 96, vibe: 'sharp' },
    { id: 'l3', name: 'Ink Leather Biker', type: 'layer', ph: 6044127, pos: '50% 50%', zoom: 1.5, price: 168, vibe: 'sharp', best: true },
    { id: 'l4', name: 'Sage Studio Hoodie', type: 'layer', ph: 9594679, pos: '66% 45%', zoom: 1.45, price: 84, vibe: 'soft' },
    { id: 'l5', name: 'Cream Pinstripe Blazer', type: 'layer', ph: 7778886, pos: '50% 45%', zoom: 1.05, price: 148, vibe: 'soft' }
  ];
  var BY_ID = {};
  PRODUCTS.forEach(function (p) { BY_ID[p.id] = p; });
  var TYPE_LABEL = { top: 'Top', bottom: 'Bottom', layer: 'Layer' };

  function photo(p, w, eager) {
    return '<span class="ph"><img src="' + pexels(p.ph, w) + '" alt="' + p.name + '"' + (eager ? '' : ' loading="lazy"') +
      ' style="object-position:' + p.pos + ';transform-origin:' + p.pos + ';transform:scale(' + p.zoom + ')"></span>';
  }

  /* ---------------------------------------------------------
     Torn paper: clip-paths, section edges, cart edge
     --------------------------------------------------------- */
  function tornPolygon(amp) {
    var pts = [], n = 16, m = 20, i;
    for (i = 0; i <= n; i++) pts.push((i / n * 100).toFixed(2) + '% ' + rand(0, amp).toFixed(1) + 'px');
    for (i = 1; i < m; i++) pts.push('calc(100% - ' + rand(0, amp).toFixed(1) + 'px) ' + (i / m * 100).toFixed(2) + '%');
    for (i = n; i >= 0; i--) pts.push((i / n * 100).toFixed(2) + '% calc(100% - ' + rand(0, amp).toFixed(1) + 'px)');
    for (i = m - 1; i > 0; i--) pts.push(rand(0, amp).toFixed(1) + 'px ' + (i / m * 100).toFixed(2) + '%');
    return 'polygon(' + pts.join(',') + ')';
  }
  function applyTorn(root) {
    $$('[data-torn]', root).forEach(function (el) { el.style.clipPath = tornPolygon(7); });
  }
  applyTorn(document);

  $$('.edge').forEach(function (el) {
    el.style.background = el.getAttribute('data-edge');
    var pts = ['0 100%'], n = 70;
    for (var i = 0; i <= n; i++) pts.push((i / n * 100).toFixed(2) + '% ' + rand(4, 20).toFixed(1) + 'px');
    pts.push('100% 100%');
    el.style.clipPath = 'polygon(' + pts.join(',') + ')';
  });
  (function () {
    var e = $('.cart-edge'); if (!e) return;
    var pts = ['100% 0'], n = 60;
    for (var i = 0; i <= n; i++) pts.push(rand(0, 12).toFixed(1) + 'px ' + (i / n * 100).toFixed(2) + '%');
    pts.push('100% 100%');
    e.style.clipPath = 'polygon(' + pts.join(',') + ')';
  })();

  /* ---------------------------------------------------------
     Ransom-note lettering
     --------------------------------------------------------- */
  var RANSOM = [
    'background:#EE4B2B;color:#FFFDF8;font-family:var(--display)',
    'background:#F8E08E;color:#16141A;font-family:var(--body);font-weight:900;font-style:italic',
    'background:#1E40D8;color:#FFFDF8;font-family:var(--body);font-weight:900',
    'background:#FFFDF8;color:#16141A;font-family:var(--display)',
    'background:#FFFDF8;color:#EE4B2B;font-family:Georgia,serif;font-style:italic;font-weight:700',
    'background:#F3EEE3;color:#1E40D8;font-family:var(--display)'
  ];
  $$('[data-ransom]').forEach(function (el) {
    var txt = el.getAttribute('data-ransom'), html = '', k = 0;
    el.setAttribute('aria-label', txt);
    html += '<span class="rw">';
    txt.split('').forEach(function (ch) {
      if (ch === ' ') { html += '</span><span class="sp" aria-hidden="true"></span><span class="rw">'; return; }
      var st = RANSOM[(k * 7 + Math.floor(Math.random() * 3)) % RANSOM.length];
      html += '<span class="rl" aria-hidden="true" style="' + st + ';transform:rotate(' + rand(-7, 7).toFixed(1) + 'deg) translateY(' + rand(-4, 4).toFixed(1) + 'px);font-size:' + rand(.9, 1.15).toFixed(2) + 'em">' + ch + '</span>';
      k++;
    });
    el.innerHTML = html + '</span>';
  });

  /* ---------------------------------------------------------
     Reveal + scribble drawing on view
     --------------------------------------------------------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in', 'drawn'); io.unobserve(en.target); }
      });
    }, { threshold: .18, rootMargin: '0px 0px -40px 0px' });
    $$('.pop, .note').forEach(function (el) { io.observe(el); });
  } else {
    $$('.pop, .note').forEach(function (el) { el.classList.add('in', 'drawn'); });
  }

  /* ---------------------------------------------------------
     Oversized, cropped headlines that stretch with scroll
     --------------------------------------------------------- */
  var stretchEls = $$('[data-stretch]').map(function (el) {
    return { el: el, inner: el.firstElementChild, f: parseFloat(el.getAttribute('data-stretch')) || 1.6, anchor: 0 };
  });
  function measureStretch() {
    var vh = window.innerHeight, sy = window.scrollY;
    stretchEls.forEach(function (s) {
      var top = s.el.getBoundingClientRect().top + sy;
      s.anchor = Math.max(0, top - vh * .95);
    });
  }
  var ticking = false;
  function updateStretch() {
    ticking = false;
    var vh = window.innerHeight, y = window.scrollY;
    stretchEls.forEach(function (s) {
      var p = Math.min(1, Math.max(0, (y - s.anchor) / (vh * 1.1)));
      var e = p * p * (3 - 2 * p);
      s.inner.style.setProperty('--sy', (1 + (s.f - 1) * e).toFixed(3));
      s.inner.style.setProperty('--sx', (1 - .05 * e).toFixed(3));
    });
  }
  if (!reduceMotion) {
    measureStretch(); updateStretch();
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(updateStretch); } }, { passive: true });
    window.addEventListener('resize', function () { measureStretch(); updateStretch(); });
    window.addEventListener('load', function () { measureStretch(); updateStretch(); });
  }

  /* ---------------------------------------------------------
     Toast
     --------------------------------------------------------- */
  var toastEl = $('[data-toast]'), toastT;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  }

  /* ---------------------------------------------------------
     Cart state + bundle rule (top + bottom + layer = 10% off)
     --------------------------------------------------------- */
  var CART_KEY = 'ep_zine_cart_v1';
  var FREE_SHIP = 150;
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { cart = []; }
  cart = cart.filter(function (l) { return BY_ID[l.id] && l.qty > 0; });

  function saveCart() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} }
  function addToCart(id, qty, silent) {
    var line = cart.find(function (l) { return l.id === id; });
    if (line) line.qty += qty || 1; else cart.push({ id: id, qty: qty || 1 });
    saveCart(); renderCart();
    if (!silent) bumpBag();
  }
  function setQty(id, qty) {
    cart = cart.map(function (l) { return l.id === id ? { id: id, qty: qty } : l; }).filter(function (l) { return l.qty > 0; });
    saveCart(); renderCart();
  }
  function totals() {
    var sub = 0, units = { top: [], bottom: [], layer: [] }, count = 0;
    cart.forEach(function (l) {
      var p = BY_ID[l.id]; sub += p.price * l.qty; count += l.qty;
      for (var i = 0; i < l.qty; i++) units[p.type].push(p.price);
    });
    ['top', 'bottom', 'layer'].forEach(function (t) { units[t].sort(function (a, b) { return b - a; }); });
    var sets = Math.min(units.top.length, units.bottom.length, units.layer.length), save = 0;
    for (var s = 0; s < sets; s++) save += (units.top[s] + units.bottom[s] + units.layer[s]) * .1;
    return { sub: sub, save: Math.round(save), total: sub - Math.round(save), count: count };
  }
  function bumpBag() {
    var b = $('.bag-btn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
  }

  var cartEl = $('[data-cart]'), overlay = $('[data-cart-overlay]'), lastFocus = null;
  function openCart() {
    lastFocus = document.activeElement;
    overlay.hidden = false;
    requestAnimationFrame(function () { overlay.classList.add('show'); cartEl.classList.add('open'); });
    cartEl.setAttribute('aria-hidden', 'false'); cartEl.removeAttribute('inert');
    document.body.classList.add('cart-open');
    setTimeout(function () { var c = $('[data-close-cart]'); if (c) c.focus(); }, 60);
  }
  function closeCart() {
    overlay.classList.remove('show'); cartEl.classList.remove('open');
    cartEl.setAttribute('aria-hidden', 'true'); cartEl.setAttribute('inert', '');
    document.body.classList.remove('cart-open');
    setTimeout(function () { overlay.hidden = true; }, 350);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$('[data-open-cart]').forEach(function (b) { b.addEventListener('click', openCart); });
  $('[data-close-cart]').addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && cartEl.classList.contains('open')) closeCart(); });

  function renderCart() {
    var t = totals();
    $$('[data-cart-count]').forEach(function (el) { el.textContent = t.count; });
    $('[data-cart-count-2]').textContent = '(' + t.count + ')';
    var list = $('[data-cart-items]');
    list.innerHTML = cart.map(function (l) {
      var p = BY_ID[l.id];
      return '<li class="c-item">' +
        '<div class="c-thumb">' + photo(p, 200) + '</div>' +
        '<div><p class="c-name">' + p.name + '</p><p class="c-meta">' + TYPE_LABEL[p.type] + ' · one size fits most</p>' +
        '<div class="qty"><button type="button" data-dec="' + p.id + '" aria-label="Decrease quantity of ' + p.name + '">−</button><span>' + l.qty + '</span><button type="button" data-inc="' + p.id + '" aria-label="Increase quantity of ' + p.name + '">+</button></div></div>' +
        '<div class="c-right"><span class="c-price">' + money(p.price * l.qty) + '</span><button class="c-remove" type="button" data-remove="' + p.id + '">Remove</button></div>' +
        '</li>';
    }).join('');
    $('[data-cart-empty]').hidden = cart.length > 0;

    $('[data-subtotal]').textContent = money(t.sub);
    var bl = $('[data-bundle-line]');
    bl.hidden = t.save <= 0;
    $('[data-bundle-save]').textContent = '-' + money(t.save);
    $('[data-checkout]').textContent = t.count ? 'Checkout · ' + money(t.total) : 'Checkout';
    $('[data-pay4]').textContent = money(t.total / 4);

    var left = FREE_SHIP - t.total;
    $('[data-ship-msg]').innerHTML = left > 0
      ? "You're <b>" + money(left) + '</b> away from free shipping'
      : "✂ You've unlocked <b>free shipping</b>!";
    $('[data-ship-fill]').style.width = Math.min(100, t.total / FREE_SHIP * 100) + '%';
    renderUpsell();
  }
  function renderUpsell() {
    var inCart = {}, have = { top: 0, bottom: 0, layer: 0 };
    cart.forEach(function (l) { inCart[l.id] = 1; have[BY_ID[l.id].type] += l.qty; });
    var missing = ['layer', 'bottom', 'top'].filter(function (t) { return cart.length && !have[t]; });
    var pool = PRODUCTS.filter(function (p) { return !inCart[p.id]; });
    pool.sort(function (a, b) {
      var am = missing.indexOf(a.type) > -1 ? 0 : 1, bm = missing.indexOf(b.type) > -1 ? 0 : 1;
      return am - bm || (b.best ? 1 : 0) - (a.best ? 1 : 0);
    });
    $('[data-upsell]').innerHTML = pool.slice(0, 6).map(function (p) {
      return '<div class="u-card"><div class="u-art">' + photo(p, 300) + '</div>' +
        '<p class="u-name">' + p.name + '</p><div class="u-row"><b>' + money(p.price) + '</b><button class="u-add" type="button" data-upadd="' + p.id + '" aria-label="Add ' + p.name + ' to bag">+</button></div></div>';
    }).join('');
  }
  cartEl.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var id;
    if ((id = b.getAttribute('data-inc'))) setQty(id, cart.find(function (l) { return l.id === id; }).qty + 1);
    else if ((id = b.getAttribute('data-dec'))) setQty(id, cart.find(function (l) { return l.id === id; }).qty - 1);
    else if ((id = b.getAttribute('data-remove'))) { setQty(id, 0); toast('Removed from your bag'); }
    else if ((id = b.getAttribute('data-upadd'))) { addToCart(id, 1); toast(BY_ID[id].name + ' stuck in your bag ✂'); }
    else if (b.hasAttribute('data-checkout')) toast(cart.length ? 'Concept site: checkout is switched off' : 'Your bag is empty, add a piece first');
    else if (b.hasAttribute('data-empty-spin')) { closeCart(); document.getElementById('slot').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); setTimeout(spin, 900); }
  });
  renderCart();

  /* ---------------------------------------------------------
     Shop grid
     --------------------------------------------------------- */
  var grid = $('[data-grid]');
  function renderGrid(filter) {
    var list = filter === 'best' ? PRODUCTS.filter(function (p) { return p.best; }) : PRODUCTS.filter(function (p) { return p.type === filter; });
    grid.innerHTML = list.map(function (p, i) {
      var r = [-2, 1.5, -1, 2.2][i % 4];
      return '<article class="p-card enter" style="--r:' + r + 'deg;animation-delay:' + (i * 60) + 'ms">' +
        '<div class="p-paper" data-torn><div class="p-art">' + photo(p, 600) + '</div>' +
        '<div class="p-info"><h3>' + p.name + '</h3><p class="p-meta">' + TYPE_LABEL[p.type] + ' · ' + p.vibe + '</p>' +
        '<div class="p-row"><b>' + money(p.price) + '</b><button class="add-btn" type="button" data-add="' + p.id + '">Add +</button></div></div></div>' +
        '<span class="tape t-top"></span>' + (p.best && i % 3 === 0 ? '<span class="p-badge">Most clipped</span>' : '') +
        '</article>';
    }).join('');
    applyTorn(grid);
  }
  renderGrid('best');
  $$('[data-filter]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      $$('[data-filter]').forEach(function (c) { c.classList.remove('is-on'); c.setAttribute('aria-selected', 'false'); });
      chip.classList.add('is-on'); chip.setAttribute('aria-selected', 'true');
      renderGrid(chip.getAttribute('data-filter'));
    });
  });
  grid.addEventListener('click', function (e) {
    var b = e.target.closest('[data-add]'); if (!b) return;
    var id = b.getAttribute('data-add');
    addToCart(id, 1);
    b.classList.add('added'); b.textContent = 'Added ✓';
    setTimeout(function () { b.classList.remove('added'); b.textContent = 'Add +'; }, 1600);
    openCart();
  });

  /* ---------------------------------------------------------
     OUTFIT SLOT MACHINE
     --------------------------------------------------------- */
  var machine = $('[data-machine]');
  var REPEAT = 10;
  var reels = $$('[data-reel]').map(function (el) {
    var type = el.getAttribute('data-reel');
    var items = PRODUCTS.filter(function (p) { return p.type === type; });
    var strip = $('[data-strip]', el), html = '';
    for (var r = 0; r < REPEAT; r++) {
      items.forEach(function (p, i) {
        html += '<div class="reel-item"' + (r === 1 ? '' : ' aria-hidden="true"') + '>' + photo(p, 520, true) +
          '<span class="r-tag">' + p.name + '</span></div>';
      });
    }
    strip.innerHTML = html;
    return { el: el, type: type, items: items, strip: strip, idx: 0, pos: 0, locked: false, lockBtn: $('[data-lock]', el) };
  });
  var N = reels[0].items.length;
  function reelH(reel) { return reel.strip.firstElementChild.offsetHeight; }
  function setPos(reel, pos) {
    reel.pos = pos;
    reel.strip.style.transform = 'translate3d(0,' + (-pos * reelH(reel)).toFixed(1) + 'px,0)';
  }
  function settle(reel, idx) { reel.idx = idx; setPos(reel, N + idx); }
  reels.forEach(function (r) { settle(r, Math.floor(Math.random() * N)); });
  window.addEventListener('resize', function () { reels.forEach(function (r) { setPos(r, r.pos); }); });

  reels.forEach(function (reel) {
    reel.lockBtn.addEventListener('click', function () {
      if (spinning) return;
      reel.locked = !reel.locked;
      reel.el.classList.toggle('locked', reel.locked);
      reel.lockBtn.setAttribute('aria-pressed', String(reel.locked));
      reel.lockBtn.querySelector('.lock-txt').textContent = reel.locked ? 'Locked' : 'Lock';
      var allLocked = reels.every(function (r) { return r.locked; });
      if (allLocked) toast('All three locked. Unlock one to spin again');
    });
  });

  function easeOutBack(t) { var c1 = 0.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); }
  function tweenReel(reel, from, to, dur) {
    return new Promise(function (resolve) {
      if (reduceMotion) { resolve(); return; }
      var start = null;
      reel.strip.style.filter = 'blur(1.4px)';
      function step(ts) {
        if (start === null) start = ts;
        var t = Math.min(1, (ts - start) / dur);
        setPos(reel, from + (to - from) * easeOutBack(t));
        if (t > .72) reel.strip.style.filter = '';
        if (t < 1) requestAnimationFrame(step); else resolve();
      }
      requestAnimationFrame(step);
    });
  }

  var spinning = false, pulls = 0, history = [];
  var LOOK_A = ['Saturday', 'Gallery', 'Late-Night', 'Corner-Shop', 'Studio', 'Sunday', 'Rooftop', 'Flea-Market', 'Matinee', 'Bike-Lane'];
  var LOOK_B = ['Errand', 'Opening', 'Crush', 'Rebel', 'Mixtape', 'Daydream', 'Rumour', 'Detour', 'Encore'];

  function currentLook() { return reels.map(function (r) { return r.items[r.idx]; }); }

  function spin() {
    if (spinning) return;
    var active = reels.filter(function (r) { return !r.locked; });
    if (!active.length) { toast('All three locked. Unlock one to spin again'); return; }
    spinning = true;
    machine.classList.add('spinning');
    var lever = $('[data-lever]'), btn = $('[data-spin]');
    lever.classList.add('pulled'); btn.classList.add('pressed'); btn.disabled = true;
    setTimeout(function () { lever.classList.remove('pulled'); btn.classList.remove('pressed'); }, 380);

    var jobs = active.map(function (reel, k) {
      var target = Math.floor(Math.random() * N);
      if (target === reel.idx && Math.random() < .7) target = (target + 1 + Math.floor(Math.random() * (N - 1))) % N;
      var from = N + reel.idx, to = N * (2 + k + 2) + target;
      reel.el.classList.remove('landed');
      return tweenReel(reel, from, to, 1300 + k * 520).then(function () {
        settle(reel, target);
        reel.el.classList.add('landed');
        setTimeout(function () { reel.el.classList.remove('landed'); }, 400);
      });
    });
    Promise.all(jobs).then(function () {
      spinning = false; btn.disabled = false;
      machine.classList.remove('spinning');
      pulls++;
      history.unshift(reels.map(function (r) { return r.idx; }));
      history = history.slice(0, 5);
      updateReceipt(true);
    });
  }

  function updateReceipt(fromSpin) {
    var look = currentLook();
    var i0 = reels[0].idx, i1 = reels[1].idx, i2 = reels[2].idx;
    var name = 'The ' + LOOK_A[(i0 * 3 + i1 * 5 + i2) % LOOK_A.length] + ' ' + LOOK_B[(i0 + i1 * 2 + i2 * 4) % LOOK_B.length];
    var nameEl = $('[data-look-name]');
    nameEl.textContent = name;
    if (fromSpin) { nameEl.classList.remove('flash'); void nameEl.offsetWidth; nameEl.classList.add('flash'); }
    $('[data-pulls]').textContent = pulls + 1;
    $('[data-receipt-items]').innerHTML = look.map(function (p) {
      return '<li><span class="mini">' + photo(p, 120) + '</span><span>' + p.name + '<small>' + TYPE_LABEL[p.type] + ' · ' + p.vibe + '</small></span><span>' + money(p.price) + '</span></li>';
    }).join('');
    var total = look.reduce(function (s, p) { return s + p.price; }, 0);
    $('[data-look-total]').textContent = money(total);
    $('[data-look-save]').textContent = money(total * .1);
    $('[data-add-look]').textContent = 'Add whole look · ' + money(total * .9);

    var match = look[0].vibe === look[1].vibe && look[1].vibe === look[2].vibe;
    var stamp = $('[data-match]');
    stamp.hidden = !match;
    if (match && fromSpin) { confetti(); toast('Perfect match! All ' + look[0].vibe + '. Use ZINE10 at checkout'); }

    $('[data-history]').innerHTML = history.map(function (h, i) {
      var items = h.map(function (ix, r) { return reels[r].items[ix]; });
      return '<button class="hist" type="button" data-hist="' + i + '" aria-label="Restore look: ' + items.map(function (p) { return p.name; }).join(', ') + '">' +
        items.map(function (p) { return photo(p, 120); }).join('') + '</button>';
    }).join('');
  }
  updateReceipt(false);

  $('[data-history]').addEventListener('click', function (e) {
    var b = e.target.closest('[data-hist]'); if (!b || spinning) return;
    var h = history[+b.getAttribute('data-hist')];
    reels.forEach(function (r, i) { settle(r, h[i]); r.el.classList.add('landed'); setTimeout(function () { r.el.classList.remove('landed'); }, 400); });
    updateReceipt(true);
  });
  $('[data-spin]').addEventListener('click', spin);
  $('[data-lever]').addEventListener('click', spin);
  $('[data-add-look]').addEventListener('click', function () {
    currentLook().forEach(function (p) { addToCart(p.id, 1, true); });
    bumpBag();
    toast('Whole look added, 10% bundle saving applied ✂');
    openCart();
  });

  function confetti() {
    if (reduceMotion || !Element.prototype.animate) return;
    var colors = ['#EE4B2B', '#1E40D8', '#F8E08E', '#16141A', '#FFFDF8'];
    var rect = machine.getBoundingClientRect();
    for (var i = 0; i < 46; i++) {
      var c = document.createElement('span');
      c.className = 'confetti';
      c.style.background = colors[i % colors.length];
      c.style.clipPath = i % 3 ? 'polygon(0 0,100% 10%,90% 100%,6% 88%)' : 'circle(50%)';
      document.body.appendChild(c);
      var x = rect.left + rect.width / 2, y = rect.top + 60;
      var dx = rand(-260, 260), dy = rand(160, 520);
      c.animate([
        { transform: 'translate(' + x + 'px,' + y + 'px) rotate(0deg)', opacity: 1 },
        { transform: 'translate(' + (x + dx * .6) + 'px,' + (y - rand(80, 200)) + 'px) rotate(' + rand(90, 300) + 'deg)', opacity: 1, offset: .35 },
        { transform: 'translate(' + (x + dx) + 'px,' + (y + dy) + 'px) rotate(' + rand(300, 720) + 'deg)', opacity: 0 }
      ], { duration: rand(1100, 1800), easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = (function (el) { return function () { el.remove(); }; })(c);
    }
  }

  // bulbs
  (function () {
    var b = $('.bulbs'); if (!b) return;
    var h = ''; for (var i = 0; i < 18; i++) h += '<i></i>';
    b.innerHTML = h;
  })();

  /* ---------------------------------------------------------
     LOOKBOOK — curling magazine pages
     --------------------------------------------------------- */
  var book = $('[data-book]'), leaves = $$('[data-leaf]', book), L = leaves.length;
  var k = 0, side = 'right', touched = false;
  var mq = window.matchMedia('(max-width: 760px)');
  leaves[0].classList.add('hint');

  function zSort(active) {
    leaves.forEach(function (lf, i) {
      lf.style.zIndex = lf.classList.contains('flipped') ? 10 + i : 10 + (L - i);
    });
    if (active) active.style.zIndex = 100;
  }
  function renderBook(turned) {
    leaves.forEach(function (lf, i) { lf.classList.toggle('flipped', i < k); });
    zSort(turned);
    if (turned) {
      turned.classList.remove('turning'); void turned.offsetWidth; turned.classList.add('turning');
      setTimeout(function () { turned.classList.remove('turning'); zSort(); }, 1100);
    }
    book.setAttribute('data-pos', k === 0 ? 'closed' : (k === L ? 'end' : 'open'));
    book.setAttribute('data-side', side);
    var label;
    if (mq.matches) {
      var pg = side === 'right' ? 2 * k + 1 : 2 * k;
      label = pg === 1 ? 'Cover' : (pg === 2 * L ? 'Back cover' : 'Page ' + pg + ' of ' + 2 * L);
    } else {
      label = k === 0 ? 'Cover' : (k === L ? 'Back cover' : 'Pages ' + (2 * k) + '–' + (2 * k + 1));
    }
    $('[data-book-page]').textContent = label;
    $('[data-book-prev]').disabled = mq.matches ? (k === 0 && side === 'right') : k === 0;
    $('[data-book-next]').disabled = mq.matches ? (k === L && side === 'left') : k === L;
    leaves.forEach(function (lf, i) {
      lf.querySelectorAll('button, a').forEach(function (el) {
        var visible = mq.matches
          ? (side === 'left' ? i === k - 1 && lf.classList.contains('flipped') : i === k)
          : (i === k - 1 || i === k);
        el.tabIndex = visible ? 0 : -1;
      });
    });
  }
  function stopHint() { if (!touched) { touched = true; leaves[0].classList.remove('hint'); } }
  function next() {
    stopHint();
    if (mq.matches) {
      if (side === 'left' && k < L) { side = 'right'; renderBook(); return; }
      if (side === 'right' && k < L) { var lf = leaves[k]; k++; side = 'left'; renderBook(lf); }
      return;
    }
    if (k < L) { var t = leaves[k]; k++; renderBook(t); }
  }
  function prev() {
    stopHint();
    if (mq.matches) {
      if (side === 'right' && k > 0) { side = 'left'; renderBook(); return; }
      if (side === 'left' && k > 0) { k--; side = 'right'; renderBook(leaves[k]); }
      return;
    }
    if (k > 0) { k--; renderBook(leaves[k]); }
  }
  $('[data-book-next]').addEventListener('click', next);
  $('[data-book-prev]').addEventListener('click', prev);

  var vp = $('[data-book-viewport]'), px = null, py = null;
  vp.addEventListener('pointerdown', function (e) {
    if (e.target.closest('button, a')) return;
    px = e.clientX; py = e.clientY;
  });
  vp.addEventListener('pointerup', function (e) {
    if (px === null) return;
    var dx = e.clientX - px, dy = e.clientY - py; px = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { if (dx < 0) next(); else prev(); return; }
    if (Math.abs(dx) < 8 && Math.abs(dy) < 8) {
      var r = vp.getBoundingClientRect();
      if (e.clientX > r.left + r.width / 2) next(); else prev();
    }
  });
  vp.addEventListener('pointercancel', function () { px = null; });
  vp.addEventListener('dragstart', function (e) { e.preventDefault(); });
  book.addEventListener('click', function (e) {
    var b = e.target.closest('[data-shop]'); if (!b) return;
    var ids = b.getAttribute('data-shop').split(',');
    ids.forEach(function (id) { addToCart(id, 1, true); });
    bumpBag();
    toast(ids.length + ' pieces from this page added ✂');
    openCart();
  });
  document.addEventListener('keydown', function (e) {
    if (cartEl.classList.contains('open')) return;
    var r = vp.getBoundingClientRect();
    if (r.top > window.innerHeight || r.bottom < 0) return;
    if (e.target.closest('input, textarea')) return;
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });
  if (mq.addEventListener) mq.addEventListener('change', function () { side = k === 0 ? 'right' : 'left'; renderBook(); });
  renderBook();

  /* ---------------------------------------------------------
     Behind-the-seams video: plays muted only while on screen
     --------------------------------------------------------- */
  (function () {
    var v = $('[data-bts]'), btn = $('[data-bts-toggle]'); if (!v) return;
    var userPaused = reduceMotion;
    function sync() { btn.classList.toggle('paused', v.paused); btn.setAttribute('aria-label', v.paused ? 'Play video' : 'Pause video'); }
    v.addEventListener('play', sync); v.addEventListener('pause', sync);
    btn.addEventListener('click', function () {
      if (v.paused) { userPaused = false; v.play().catch(function () {}); } else { userPaused = true; v.pause(); }
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        en.forEach(function (e) {
          if (e.isIntersecting && !userPaused) v.play().catch(function () {});
          else if (!e.isIntersecting) v.pause();
        });
      }, { threshold: .35 }).observe(v);
    }
    sync();
  })();

  /* ---------------------------------------------------------
     Menu, search, newsletter
     --------------------------------------------------------- */
  var menuBtn = $('[data-menu]'), menu = $('[data-mobile-menu]');
  menuBtn.addEventListener('click', function () {
    var open = menu.hidden;
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) { menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); }
  });
  $('.search-btn').addEventListener('click', function () { toast('Search lands in the full build ✂'); });

  $('[data-club]').addEventListener('submit', function (e) {
    e.preventDefault();
    var input = $('#club-email'), msg = $('[data-club-msg]');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim())) {
      msg.textContent = 'hmm, that email looks off. try again?';
      msg.classList.add('err'); input.focus(); return;
    }
    msg.classList.remove('err');
    msg.textContent = "you're in! code CUT10 is on its way ✂";
    input.value = '';
  });
})();
