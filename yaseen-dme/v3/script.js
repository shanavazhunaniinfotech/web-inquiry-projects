(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function store(key, val) { try { localStorage.setItem(key, val); } catch (e) {} }
  function read(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]; }); }

  /* ---------- data ---------- */
  var COVER = {
    yes: ['pill--teal', 'Medicare may cover*'],
    part: ['pill--teal', 'Lift part may be covered*'],
    self: ['pill--plain', 'Usually self-pay'],
    bed: ['pill--teal', 'Often included with bed']
  };
  var P = {
    'grab-bars': { img: 'img/product-grabbar.jpg', photo: true, why: 'Steady hold by tub and toilet', name: 'Grab bars, installed', icon: 'e-bar', room: 'bathroom', price: 79, unit: ' installed', cover: 'self', desc: 'Sturdy wall bars by the tub and toilet for steady footing.', pairs: ['bath-mat', 'handheld-shower', 'night-lights'] },
    'shower-chair': { why: 'Sit safely while you wash', name: 'Shower chair or transfer bench', icon: 'e-chair', room: 'bathroom', price: 59, cover: 'self', desc: 'Sit safely while you wash. The bench lets you slide in without stepping over the tub.', pairs: ['handheld-shower', 'bath-mat', 'grab-bars'] },
    'toilet-seat': { why: 'Easier to sit and stand', name: 'Raised toilet seat with arms', icon: 'e-toilet', room: 'bathroom', price: 49, cover: 'self', desc: 'Adds height and arm rests so sitting and standing take less effort.', pairs: ['commode', 'grab-bars', 'night-lights'] },
    'hospital-bed': { img: 'img/product-bed.jpg', photo: true, why: 'Adjustable rest and recovery', name: 'Semi-electric hospital bed', icon: 'e-bed', room: 'bedroom', price: 129, unit: '/mo rental', cover: 'yes', desc: 'Raise the head and knees at the touch of a button. Easier to rest, read and get up.', pairs: ['mattress', 'overbed-table', 'commode'] },
    'bed-rails': { why: 'Safer getting in and out', name: 'Bed rails', icon: 'e-rail', room: 'bedroom', price: 69, cover: 'bed', desc: 'Helps prevent rolling out of bed and gives a firm handle to push up on.', pairs: ['night-lights', 'mattress'] },
    'overbed-table': { why: 'Meals and reading in bed', name: 'Over-bed table', icon: 'e-table', room: 'bedroom', price: 89, cover: 'self', desc: 'Rolls over the bed for meals, medicine and reading. Height adjusts.', pairs: ['reacher', 'night-lights'] },
    'lift-chair': { why: 'Helps you stand up', name: 'Power lift chair', icon: 'e-lift', room: 'living', price: 699, cover: 'part', desc: 'A comfortable recliner that gently tilts forward to help you stand.', pairs: ['reacher', 'cushion'] },
    'rollator': { img: 'img/product-rollator.jpg', why: 'Walk with a seat to rest', name: 'Rollator walker with seat', icon: 'e-walker', room: 'living', price: 99, cover: 'yes', desc: 'Four wheels, hand brakes and a seat for resting whenever you need it.', pairs: ['cane', 'reacher'] },
    'wheelchair': { why: 'Get around with ease', name: 'Lightweight wheelchair', icon: 'e-wheel', room: 'living', price: 49, unit: '/mo rental', cover: 'yes', desc: 'Folds for the car. Fitted to your height at delivery.', pairs: ['cushion', 'ramp'] },
    'stairlift': { img: 'img/product-stairlift.jpg', photo: true, why: 'Ride the stairs safely', name: 'Stairlift', icon: 'e-stairlift', room: 'stairs', price: 2900, unit: ' installed', cover: 'self', desc: 'A seat that rides smoothly up and down your stairs. Most installs take one visit.', pairs: ['handrail', 'night-lights'] },
    'handrail': { why: 'Support on both sides', name: 'Second stair handrail', icon: 'e-handrail', room: 'stairs', price: 149, unit: ' installed', cover: 'self', desc: 'A rail on both sides so either hand has support, going up or down.', pairs: ['night-lights', 'ramp'] },
    'ramp': { why: 'No bump at the door', name: 'Threshold ramp', icon: 'e-ramp', room: 'stairs', price: 79, cover: 'self', desc: 'Smooths the bump at the front door for walkers, wheelchairs and tired feet.', pairs: ['handrail', 'night-lights'] },
    'trapeze': { why: 'Pull yourself up with ease', name: 'Trapeze bar (patient helper)', icon: 'e-bed', room: 'bedroom', price: 119, cover: 'yes', desc: 'An overhead handle that makes it easier to sit up and change position in bed.', pairs: ['bed-rails', 'mattress'] },
    'walking-aid': { why: 'Steady support, hands-free stand', name: 'Wheeled walking aid', icon: 'e-cane', room: 'living', price: 89, cover: 'self', desc: 'A tall, stable handle on a wheeled base. More support than a cane, lighter than a walker.', pairs: ['rollator', 'night-lights'] },
    'rollator-transport': { img: 'img/product-transport.jpg', why: 'Walk, then ride when tired', name: '2-in-1 rollator and transport chair', icon: 'e-walker', room: 'living', price: 449, cover: 'yes', desc: 'Walk with it as a rollator, then flip the seat and be pushed like a wheelchair.', pairs: ['cushion', 'reacher'] },
    /* add-on only */
    'bath-mat': { name: 'Non-slip bath mat', icon: 'e-mat', room: 'bathroom', price: 19, cover: 'self', why: 'Less slipping on wet floors', addon: true },
    'handheld-shower': { name: 'Handheld shower head', icon: 'e-shower', room: 'bathroom', price: 35, cover: 'self', why: 'Wash seated, no reaching', addon: true },
    'night-lights': { name: 'Motion night lights (3)', icon: 'e-light', room: 'any room', price: 24, cover: 'self', why: 'Lights the path at night', addon: true },
    'commode': { name: 'Bedside commode', icon: 'e-commode', room: 'bedroom', price: 69, cover: 'yes', why: 'Fewer night-time trips', addon: true },
    'mattress': { name: 'Pressure-relief mattress pad', icon: 'e-mattress', room: 'bedroom', price: 89, cover: 'yes', why: 'Comfort for long rests', addon: true },
    'reacher': { name: 'Reacher grabber', icon: 'e-reacher', room: 'any room', price: 15, cover: 'self', why: 'Pick things up without bending', addon: true },
    'cushion': { name: 'Gel seat cushion', icon: 'e-cushion', room: 'living', price: 45, cover: 'self', why: 'Comfort for long sitting', addon: true },
    'cane': { name: 'Adjustable cane', icon: 'e-cane', room: 'living', price: 29, cover: 'yes', why: 'Light support for short trips', addon: true }
  };
  var ROOMS = {
    bathroom: { title: 'Bathroom', img: 'img/room-bathroom.jpg', alt: 'A bright walk-in shower bathroom with a grab bar inside the shower, a long grab bar on the wall and a handheld shower.',
      intro: 'Wet floors and low seats make the bathroom the most common place for falls at home. A few small changes help a lot.',
      spots: [{ id: 'grab-bars', x: 87, y: 63 }, { id: 'handheld-shower', x: 43, y: 43 }, { id: 'shower-chair', x: 29, y: 73, fit: true }, { id: 'toilet-seat', x: 79, y: 91, fit: true }] },
    bedroom: { title: 'Bedroom', img: 'img/room-bedroom.jpg', alt: 'An adjustable hospital bed with side rails, an overhead trapeze bar and a bedside cabinet.',
      intro: 'Rest well and get in and out of bed safely, for recovery after a hospital stay or for everyday comfort.',
      spots: [{ id: 'hospital-bed', x: 63, y: 46 }, { id: 'bed-rails', x: 44, y: 58 }, { id: 'trapeze', x: 50, y: 24 }, { id: 'overbed-table', x: 20, y: 50, fit: true }] },
    living: { title: 'Living spaces', img: 'img/room-living.jpg', alt: 'An older woman standing steady in her bright hallway with a wheeled walking aid.',
      intro: 'Move around the house with confidence, from the hallway to your favorite chair.',
      spots: [{ id: 'walking-aid', x: 48, y: 62 }, { id: 'rollator', x: 71, y: 86, fit: true }, { id: 'night-lights', x: 89, y: 62, fit: true }] },
    stairs: { title: 'Stairs', img: 'img/room-stairs.jpg', alt: 'A stairlift folded at the bottom of a curved staircase with an iron railing and wooden handrail.',
      intro: 'Keep using your whole home. A stairlift, a second handrail and better lighting make the stairs safer.',
      spots: [{ id: 'stairlift', x: 73, y: 50 }, { id: 'handrail', x: 50, y: 21 }, { id: 'night-lights', x: 15, y: 77, fit: true }] }
  };
  var PRODUCTS = ['hospital-bed', 'grab-bars', 'rollator', 'rollator-transport', 'stairlift'];
  var ROOM_LABEL = { bathroom: 'Bathroom', bedroom: 'Bedroom', living: 'Living spaces', stairs: 'Stairs', 'any room': 'Any room' };
  var FREE_AT = 99;

  function money(n) { return '$' + n.toLocaleString('en-US'); }
  function priceLabel(p) { return (p.unit && p.unit.indexOf('/mo') === 0 ? '' : 'from ') + money(p.price) + (p.unit || ''); }

  /* ---------- reading settings ---------- */
  var sizeBtns = $$('[data-text-size]');
  function setSize(v) {
    doc.dataset.text = v; store('sms-text', v);
    sizeBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.textSize === v)); });
  }
  sizeBtns.forEach(function (b) { b.addEventListener('click', function () { setSize(b.dataset.textSize); toast(b.dataset.textSize === 'md' ? 'Standard text size' : 'Text size increased'); }); });
  setSize(doc.dataset.text || 'md');

  var cBtn = $('#contrastBtn');
  function setContrast(on) {
    if (on) doc.dataset.contrast = 'more'; else delete doc.dataset.contrast;
    cBtn.setAttribute('aria-pressed', String(on)); store('sms-contrast', on ? 'more' : '');
  }
  cBtn.addEventListener('click', function () { setContrast(cBtn.getAttribute('aria-pressed') !== 'true'); });
  setContrast(doc.dataset.contrast === 'more');

  /* ---------- room explorer: photos + hotspots ---------- */
  var panel = $('#roomPanel');
  var tabs = $$('.room-tab');
  var stageImg = $('#stageImg'), spotsEl = $('#hotspots'), card = $('#spotCard'), frame = $('#stageFrame');
  var current = 'bathroom', openSpot = null;

  function addLabel(inList, name) {
    return inList
      ? '<svg class="ic" aria-hidden="true"><use href="#i-check"/></svg> On my list<span class="sr-only">: ' + esc(name) + '</span>'
      : '<svg class="ic" aria-hidden="true"><use href="#i-plus"/></svg> Add to my list<span class="sr-only">: ' + esc(name) + '</span>';
  }
  function spotLabel(s, i) { return (s.fit ? '+' : String(i + 1)); }

  function renderRoom(key) {
    var r = ROOMS[key];
    /* photo */
    function swap() {
      stageImg.src = r.img; stageImg.alt = r.alt;
      spotsEl.innerHTML = r.spots.map(function (s, i) {
        var p = P[s.id];
        return '<button type="button" class="spot' + (s.fit ? ' spot--fit' : '') + '" style="left:' + s.x + '%;top:' + s.y + '%;animation-delay:' + (i * 90) + 'ms" data-spot="' + i + '" aria-expanded="false" aria-controls="spotCard">' +
          '<span class="spot__dot" aria-hidden="true">' + spotLabel(s, i) + '</span><span class="sr-only">' + esc(p.name) + (s.fit ? ', would fit here' : ', shown in the photo') + '</span></button>';
      }).join('');
    }
    closeCard(false);
    if (stageImg.getAttribute('src') === r.img || reduceMotion.matches) swap();
    else {
      stageImg.classList.add('is-fading');
      var pre = new Image();
      pre.onload = pre.onerror = function () { setTimeout(function () { swap(); stageImg.classList.remove('is-fading'); }, 250); };
      pre.src = r.img;
    }
    /* side panel list */
    var html = '<div class="fade"><p class="eyebrow">' + r.spots.length + ' helpful items</p><h3>' + esc(r.title) + '</h3><p class="room-panel__intro">' + esc(r.intro) + '</p><ul class="room-list" role="list">';
    r.spots.forEach(function (s, i) {
      var p = P[s.id];
      html += '<li><button type="button" class="room-item' + (s.fit ? ' room-item--fit' : '') + '" data-spot="' + i + '" aria-expanded="false" aria-controls="spotCard">' +
        '<span class="room-item__num" aria-hidden="true">' + spotLabel(s, i) + '</span>' +
        '<span><strong>' + esc(p.name) + '</strong><small>' + (s.fit ? 'Would fit here' : 'In the photo') + ' · ' + esc(p.why) + '</small></span>' +
        '<span class="price">' + priceLabel(p) + '</span></button></li>';
    });
    html += '</ul><p class="room-panel__note">Prices are sample self-pay starting prices. We check your coverage before anything is delivered.</p></div>';
    panel.innerHTML = html;
  }

  function cardHTML(s) {
    var p = P[s.id], c = COVER[p.cover], inList = !!cart[s.id];
    var img = p.img ? '<div class="spot-card__img' + (p.photo ? ' spot-card__img--photo' : '') + '"><img src="' + p.img + '" alt="" loading="lazy"></div>'
      : '<div class="spot-card__img spot-card__img--icon"><svg class="ic" aria-hidden="true"><use href="#' + p.icon + '"/></svg></div>';
    return '<div class="spot-card__body"><div class="spot-card__head">' + img + '<div><span class="spot-card__badge">' + (s.fit ? 'Would fit here' : 'In this photo') + '</span>' +
      '<h3 id="spotTitle" tabindex="-1">' + esc(p.name) + '</h3><span class="price">' + priceLabel(p) + '</span></div></div>' +
      '<p>' + esc(p.desc) + '</p><div class="eq-card__meta"><span class="pill ' + c[0] + '">' + c[1] + '</span></div>' +
      '<button type="button" class="btn btn--coral add-btn" data-add="' + s.id + '" aria-pressed="' + inList + '">' + addLabel(inList, p.name) + '</button></div>' +
      '<button type="button" class="spot-card__close" data-close-spot aria-label="Close ' + esc(p.name) + ' details"><svg class="ic" aria-hidden="true"><use href="#i-x"/></svg></button>';
  }

  function openCard(i, from) {
    var s = ROOMS[current].spots[i];
    openSpot = { i: i, from: from };
    card.innerHTML = cardHTML(s);
    card.hidden = false;
    $$('[data-spot]').forEach(function (b) { b.setAttribute('aria-expanded', String(+b.dataset.spot === i)); });
    /* position next to the dot on wide screens */
    if (window.innerWidth > 760) {
      var fw = frame.clientWidth, fh = frame.clientHeight, cw = card.offsetWidth, ch = card.offsetHeight;
      var x = s.x / 100 * fw, y = s.y / 100 * fh;
      var left = s.x > 50 ? x - cw - 36 : x + 36;
      var top = Math.max(16, Math.min(y - ch / 2, fh - ch - 16));
      card.style.left = Math.max(16, Math.min(left, fw - cw - 16)) + 'px';
      card.style.top = top + 'px';
    } else { card.style.left = card.style.top = ''; }
    var h = $('#spotTitle'); if (h) h.focus({ preventScroll: window.innerWidth > 760 });
    if (window.innerWidth <= 760) card.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'nearest' });
  }
  function closeCard(restore) {
    if (card.hidden) return;
    card.hidden = true;
    $$('[data-spot]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    if (restore !== false && openSpot && openSpot.from && document.body.contains(openSpot.from)) openSpot.from.focus();
    openSpot = null;
  }

  function selectRoom(key) {
    if (!ROOMS[key]) return;
    current = key;
    tabs.forEach(function (t) { t.setAttribute('aria-pressed', String(t.dataset.room === key)); });
    renderRoom(key);
  }
  tabs.forEach(function (t) { t.addEventListener('click', function () { selectRoom(t.dataset.room); }); });
  document.addEventListener('click', function (e) {
    var sp = e.target.closest('[data-spot]');
    if (sp) {
      var i = +sp.dataset.spot;
      if (openSpot && openSpot.i === i) closeCard(); else openCard(i, sp);
      return;
    }
    if (e.target.closest('[data-close-spot]')) { closeCard(); return; }
    if (!card.hidden && !e.target.closest('#spotCard') && !e.target.closest('#cart') && window.innerWidth > 760) closeCard(false);
  });
  card.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeCard(); });
  window.addEventListener('resize', function () { if (openSpot) openCard(openSpot.i, openSpot.from); });

  /* ---------- products on white ---------- */
  $('#productGrid').innerHTML = PRODUCTS.map(function (id) {
    var p = P[id], c = COVER[p.cover];
    return '<li class="product reveal"><div class="product__img"><img src="' + p.img + '" alt="' + esc(p.name) + '" loading="lazy" width="800" height="800"></div>' +
      '<div class="product__body"><h3>' + esc(p.name) + '</h3><p>' + esc(p.why) + '</p>' +
      '<div class="eq-card__meta"><span class="price">' + priceLabel(p) + '</span><span class="pill ' + c[0] + '">' + c[1] + '</span></div>' +
      '<button type="button" class="btn btn--outline add-btn" data-add="' + id + '" aria-pressed="false">' + addLabel(false, p.name) + '</button></div></li>';
  }).join('');

  /* ---------- stepper ---------- */
  var steps = $$('.step-btn'), panels = $$('.step-panel');
  var prev = $('#stepPrev'), next = $('#stepNext'), statusEl = $('#stepStatus'), bar = $('#stepBar');
  var names = ['Prescription', 'Insurance or Medicare help', 'Delivery', 'Setup'];
  var step = 0;
  function goStep(n, focus) {
    step = Math.max(0, Math.min(3, n));
    steps.forEach(function (b, i) {
      if (i === step) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      b.classList.toggle('is-done', i < step);
    });
    panels.forEach(function (p, i) { p.hidden = i !== step; p.classList.toggle('is-active', i === step); });
    prev.disabled = step === 0;
    next.innerHTML = step === 3 ? 'Request a coverage call <svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg>' : 'Next step <svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg>';
    statusEl.textContent = 'Step ' + (step + 1) + ' of 4: ' + names[step];
    bar.style.width = ((step + 1) * 25) + '%';
    if (focus) { var h = panels[step].querySelector('h3'); h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  }
  steps.forEach(function (b) { b.addEventListener('click', function () { goStep(+b.dataset.step, true); }); });
  prev.addEventListener('click', function () { goStep(step - 1, true); });
  next.addEventListener('click', function () {
    if (step === 3) { $('#coverage').scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' }); setTimeout(function () { $('#cb-name').focus({ preventScroll: true }); }, reduceMotion.matches ? 0 : 600); return; }
    goStep(step + 1, true);
  });
  goStep(0);

  /* ---------- cart / my list ---------- */
  var cart = {};
  try { cart = JSON.parse(read('sms-list') || '{}') || {}; } catch (e) { cart = {}; }
  Object.keys(cart).forEach(function (k) { if (!P[k]) delete cart[k]; });

  var cartEl = $('#cart'), scrim = $('#scrim'), lastFocus = null;
  var itemsEl = $('#cartItems'), emptyEl = $('#cartEmpty'), footEl = $('#cartFoot'), upsellEl = $('#upsell'), upsellList = $('#upsellList');

  function count() { return Object.keys(cart).reduce(function (s, k) { return s + cart[k]; }, 0); }
  function total() { return Object.keys(cart).reduce(function (s, k) { return s + P[k].price * cart[k]; }, 0); }

  function renderCart() {
    store('sms-list', JSON.stringify(cart));
    var keys = Object.keys(cart), n = count();
    $$('[data-count]').forEach(function (c) {
      c.textContent = n; c.setAttribute('aria-label', n + (n === 1 ? ' item' : ' items'));
      c.classList.remove('bump'); void c.offsetWidth; if (n) c.classList.add('bump');
    });
    itemsEl.innerHTML = keys.map(function (k) {
      var p = P[k], c = COVER[p.cover];
      return '<li class="cart-item"><span class="thumb" aria-hidden="true"><svg><use href="#' + p.icon + '"/></svg></span><div>' +
        '<h3>' + esc(p.name) + '</h3><p class="room-name">' + ROOM_LABEL[p.room] + ' · ' + priceLabel(p) + ' · <span>' + c[1] + '</span></p>' +
        '<div class="cart-item__row"><div class="qty" role="group" aria-label="Quantity for ' + esc(p.name) + '">' +
        '<button type="button" data-dec="' + k + '" aria-label="One fewer"><svg class="ic" aria-hidden="true"><use href="#i-minus"/></svg></button>' +
        '<output aria-live="polite">' + cart[k] + '</output>' +
        '<button type="button" data-inc="' + k + '" aria-label="One more"><svg class="ic" aria-hidden="true"><use href="#i-plus"/></svg></button></div>' +
        '<button type="button" class="remove" data-remove="' + k + '">Remove<span class="sr-only"> ' + esc(p.name) + '</span></button></div></div></li>';
    }).join('');
    emptyEl.hidden = keys.length > 0;
    footEl.hidden = keys.length === 0;
    $('#cartTotal').textContent = money(total());

    /* free delivery progress */
    var t = total(), txt = $('#cartProgressText');
    if (!keys.length) txt.textContent = 'Free delivery and setup on orders over ' + money(FREE_AT) + '.';
    else if (t >= FREE_AT) txt.textContent = 'You’ve unlocked free delivery and in-home setup.';
    else txt.textContent = 'Add ' + money(FREE_AT - t) + ' more for free delivery and setup.';
    $('#cartProgressBar').style.width = Math.min(100, t / FREE_AT * 100) + '%';

    /* upsells: pairs of items in list, not already in list */
    var sugg = [];
    keys.forEach(function (k) { (P[k].pairs || []).forEach(function (s) { if (!cart[s] && sugg.indexOf(s) < 0) sugg.push(s); }); });
    if (!keys.length) sugg = [];
    sugg = sugg.slice(0, 3);
    upsellEl.hidden = !sugg.length;
    upsellList.innerHTML = sugg.map(function (s) {
      var p = P[s];
      var why = p.why || p.desc.split('.')[0];
      return '<li class="upsell-item"><span class="thumb" aria-hidden="true"><svg><use href="#' + p.icon + '"/></svg></span>' +
        '<div><strong>' + esc(p.name) + '</strong><small><span class="why">' + esc(why) + '</span> · ' + priceLabel(p) + '</small></div>' +
        '<button type="button" class="upsell-add" data-upsell="' + s + '" aria-label="Add ' + esc(p.name) + ' to my list"><svg class="ic" aria-hidden="true"><use href="#i-plus"/></svg></button></li>';
    }).join('');

    /* sync add buttons in panel */
    $$('[data-add]').forEach(function (b) {
      var on = !!cart[b.dataset.add];
      b.setAttribute('aria-pressed', String(on)); b.innerHTML = addLabel(on, P[b.dataset.add].name);
    });
  }

  function add(id, silent) { cart[id] = (cart[id] || 0) + 1; renderCart(); if (!silent) toast(P[id].name + ' added to your list'); }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-add]'); if (!b || b.closest('#cart')) return;
    var id = b.dataset.add;
    if (cart[id]) { openCart(b); return; }
    add(id, true); openCart(b);
  });
  cartEl.addEventListener('click', function (e) {
    var t;
    if ((t = e.target.closest('[data-inc]'))) { cart[t.dataset.inc]++; renderCart(); focusSame('[data-inc="' + t.dataset.inc + '"]'); }
    else if ((t = e.target.closest('[data-dec]'))) { var k = t.dataset.dec; if (--cart[k] <= 0) { delete cart[k]; renderCart(); $('#cartClose').focus(); } else { renderCart(); focusSame('[data-dec="' + k + '"]'); } }
    else if ((t = e.target.closest('[data-remove]'))) { var n = P[t.dataset.remove].name; delete cart[t.dataset.remove]; renderCart(); $('#cartClose').focus(); toast(n + ' removed'); }
    else if ((t = e.target.closest('[data-upsell]'))) { add(t.dataset.upsell, false); var first = cartEl.querySelector('[data-upsell]') || $('#cartCheckout'); if (first) first.focus(); }
    else if (e.target.closest('[data-close-cart]')) { closeCart(false); }
  });
  function focusSame(sel) { var el = cartEl.querySelector(sel); if (el) el.focus(); }

  function openCart(from) {
    lastFocus = from || document.activeElement;
    scrim.hidden = false; cartEl.hidden = false;
    requestAnimationFrame(function () { scrim.classList.add('is-open'); cartEl.classList.add('is-open'); });
    document.body.style.overflow = 'hidden';
    setTimeout(function () { $('#cartClose').focus(); }, 50);
  }
  function closeCart(restore) {
    scrim.classList.remove('is-open'); cartEl.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(function () { scrim.hidden = true; cartEl.hidden = true; }, reduceMotion.matches ? 0 : 450);
    if (restore !== false && lastFocus && document.body.contains(lastFocus)) lastFocus.focus();
  }
  $$('[data-open-cart]').forEach(function (b) { b.addEventListener('click', function () { openCart(b); }); });
  $('#cartClose').addEventListener('click', function () { closeCart(); });
  scrim.addEventListener('click', function () { closeCart(); });
  document.addEventListener('keydown', function (e) {
    if (cartEl.hidden) return;
    if (e.key === 'Escape') { closeCart(); return; }
    if (e.key === 'Tab') {
      var f = $$('button:not([disabled]), a[href], input, select, textarea', cartEl).filter(function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  $('#cartCheckout').addEventListener('click', function () {
    var lines = Object.keys(cart).map(function (k) { return cart[k] + ' × ' + P[k].name; });
    var msg = $('#cb-msg');
    msg.value = 'My list: ' + lines.join(', ') + (msg.value && msg.value.indexOf('My list:') !== 0 ? '\n' + msg.value : '');
    closeCart(false);
    $('#coverage').scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    setTimeout(function () { $('#cb-name').focus({ preventScroll: true }); }, reduceMotion.matches ? 0 : 600);
    toast('Your list was added to the call request');
  });

  /* ---------- callback form ---------- */
  var form = $('#callbackForm');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('#cb-name'), phone = $('#cb-phone'), err = $('#cbError');
    var bad = [];
    name.setAttribute('aria-invalid', String(!name.value.trim()));
    if (!name.value.trim()) bad.push(name);
    var digits = phone.value.replace(/\D/g, '');
    var phoneOk = digits.length >= 10;
    phone.setAttribute('aria-invalid', String(!phoneOk));
    if (!phoneOk) bad.push(phone);
    if (bad.length) {
      err.hidden = false;
      err.textContent = bad.length === 2 ? 'Please add your name and a 10-digit phone number.' : (bad[0] === name ? 'Please add your name.' : 'Please add a 10-digit phone number, like 555-123-4567.');
      bad[0].focus();
      return;
    }
    err.hidden = true;
    $$('.field, button[type="submit"]', form).forEach(function (el) { el.hidden = true; });
    var ok = $('#cbSuccess'); ok.hidden = false; ok.focus();
  });

  /* ---------- toast ---------- */
  var toastEl = $('#toast'), toastT;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2600);
  }

  /* ---------- gentle reveal ---------- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    reveals.forEach(function (r) { io.observe(r); });
  } else {
    reveals.forEach(function (r) { r.classList.add('is-in'); });
  }

  selectRoom('bathroom');
  renderCart();
})();
