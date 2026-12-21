(function () {
  'use strict';

  var ROOT = document.body.getAttribute('data-root') || '';
  var PAGE = document.body.getAttribute('data-page') || 'home';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var IMG = function (id, w, crop) {
    var u = 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=' + (w || 700) + '&q=78';
    if (crop) u += '&h=' + Math.round((w || 700) * (crop.r || 1.25)) + '&crop=focalpoint&fp-x=' + crop.x + '&fp-y=' + crop.y + '&fp-z=' + crop.z;
    return u;
  };
  var money = function (n) { return '$' + n.toFixed(2); };
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var link = function (id) { return ROOT + 'product/?p=' + id; };
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }

  /* ---------- Catalogue ---------- */
  // colors: [name, hex, family]
  var P = {
    maren:  { name: 'Maren Top Handle', cat: 'top-handle', price: 289, img: '1594223274512-ad4803739b7c', alt: '1606522754091-a3bbf9ad4cb3', variant: 'Teal · Pebbled leather', badge: 'Bestseller', rating: 4.9, reviews: 612, size: 'Medium', dims: 'H 22 × W 28 × D 12 cm', tags: ['best'], order: 1,
      colors: [['Teal', '#1f6f73', 'green'], ['Black', '#1b1613', 'black'], ['Cognac', '#c8875a', 'brown']], fp: [.45, .5],
      desc: 'A structured top-handle bag in pebbled full-grain leather, with a detachable crossbody strap and a polished gold clasp. Polished enough for the office, easy enough for the weekend.' },
    soleil: { name: 'Soleil Woven Tote', cat: 'totes', price: 245, img: '1598532163257-ae3c6b2524b6', alt: '1564422170194-896b89110ef8', variant: 'Cognac · Woven leather', badge: 'Bestseller', rating: 4.9, reviews: 538, size: 'Large', dims: 'H 30 × W 40 × D 15 cm', tags: ['best'], laptop: true, order: 2,
      colors: [['Cognac', '#9a5a2e', 'brown'], ['Black', '#1b1613', 'black'], ['Sand', '#d8c3a5', 'neutral']], fp: [.5, .5],
      desc: 'Wide bands of soft nappa, hand-woven into a slouchy tote that still holds its shape. Fits a 14" laptop, with a zipped inner pocket for the small things.' },
    aria:   { name: 'Aria Crossbody', cat: 'crossbody', price: 179, img: '1600857062241-98e5dba7f214', alt: '1619086303291-0ef7699e4b31', variant: 'Tan · Smooth leather', badge: 'Top rated', rating: 4.8, reviews: 441, size: 'Small', dims: 'H 16 × W 22 × D 7 cm', tags: ['best'], order: 3,
      colors: [['Tan', '#a5623a', 'brown'], ['Black', '#1b1613', 'black'], ['Bone', '#e9dccb', 'neutral']], fp: [.5, .45],
      desc: 'The hands-free bag you will reach for every day. An adjustable strap, three card slots and room for your phone, keys and a lipstick.' },
    noir:   { name: 'Noir Work Tote', cat: 'totes', price: 325, was: 365, img: '1614179689702-355944cd0918', alt: '1584273143981-41c073dfe8f8', variant: 'Black · Fits 14" laptop', badge: 'Save $40', hot: true, rating: 4.9, reviews: 327, size: 'Large', dims: 'H 29 × W 36 × D 14 cm', tags: ['best', 'sale'], laptop: true, stock: 4, order: 4,
      colors: [['Black', '#1b1613', 'black'], ['Espresso', '#5b4033', 'brown']], fp: [.5, .55],
      desc: 'A clean, structured work tote with a padded laptop sleeve, a zip top and feet on the base. Built for the commute and smart enough for the client meeting.' },
    blush:  { name: 'Blush Chain Bag', cat: 'shoulder', price: 159, img: '1566150905458-1bf1fc113f0d', alt: '1485462537746-965f33f7f6a7', variant: 'Blush · Chain strap', badge: 'New', rating: 4.8, reviews: 96, size: 'Small', dims: 'H 15 × W 23 × D 7 cm', tags: ['new'], order: 9,
      colors: [['Blush', '#e8b9b4', 'pink'], ['Cream', '#f1e6da', 'neutral']], fp: [.5, .5],
      desc: 'A soft, quilted shoulder bag on a polished chain strap. Wear it long, or double the chain for an evening look.' },
    cleo:   { name: 'Cleo Croc Mini', cat: 'mini', price: 199, img: '1575032617751-6ddec2089882', alt: '1632149877166-f75d49000351', variant: 'Bordeaux · Croc-embossed', badge: 'New', rating: 4.9, reviews: 74, size: 'Mini', dims: 'H 18 × W 15 × D 6 cm', tags: ['new'], stock: 3, order: 7,
      colors: [['Bordeaux', '#5e1f24', 'red'], ['Black', '#1b1613', 'black'], ['Forest', '#3d4b3b', 'green']], fp: [.5, .55],
      desc: 'A croc-embossed mini with a gold turn-lock and a slim top handle. Sized for the essentials, made to finish an outfit.' },
    ivory:  { name: 'Ivory Lock Bag', cat: 'top-handle', price: 269, img: '1606522754091-a3bbf9ad4cb3', alt: '1611042553484-d61f84d22784', variant: 'Ivory · Turn-lock', badge: 'New', rating: 4.8, reviews: 58, size: 'Medium', dims: 'H 19 × W 25 × D 10 cm', tags: ['new'], order: 6,
      colors: [['Ivory', '#efe7da', 'neutral'], ['Black', '#1b1613', 'black']], fp: [.5, .45],
      desc: 'Smooth box-calf leather with a scalloped flap and a solid brass turn-lock. Carry it by hand or clip on the long strap.' },
    sunny:  { name: 'Sunny Flap Bag', cat: 'shoulder', price: 189, img: '1612902456551-333ac5afa26e', alt: '1591561954557-26941169b49e', variant: 'Butter · Smooth leather', badge: 'Just landed', rating: 4.7, reviews: 41, size: 'Small', dims: 'H 16 × W 24 × D 8 cm', tags: ['new'], order: 10,
      colors: [['Butter', '#e3c06b', 'yellow'], ['Cream', '#efe7da', 'neutral']], fp: [.5, .5],
      desc: 'A soft flap bag in buttery yellow leather, with a magnetic closure and an adjustable shoulder strap. Sunshine for every outfit.' },
    slate:  { name: 'Slate Satchel', cat: 'crossbody', price: 219, img: '1605733513597-a8f8341084e6', alt: '1584273143981-41c073dfe8f8', variant: 'Slate grey · Satchel', badge: 'Low stock', rating: 4.8, reviews: 203, size: 'Medium', dims: 'H 21 × W 27 × D 10 cm', tags: [], stock: 2, order: 5,
      colors: [['Slate', '#6d6a68', 'grey'], ['Black', '#1b1613', 'black']], fp: [.5, .55],
      desc: 'A classic satchel in pebbled grey leather with twin buckle straps. Carry it by the handle or wear it crossbody.' },
    rafi:   { name: 'Rafi Rattan Top Handle', cat: 'top-handle', price: 235, img: '1590874103328-eac38a683ce7', alt: '1554342872-034a06541bad', variant: 'Terracotta · Rattan & leather', badge: 'New', rating: 4.8, reviews: 37, size: 'Medium', dims: 'H 20 × W 24 × D 12 cm', tags: ['new'], order: 8,
      colors: [['Terracotta', '#d9774a', 'brown'], ['Natural', '#d8b98d', 'neutral']], fp: [.5, .45],
      desc: 'Hand-woven rattan meets a smooth leather flap and handle. Light, summery and surprisingly roomy.' },
    stella: { name: 'Stella Studded Shoulder', cat: 'shoulder', price: 259, img: '1559563458-527698bf5295', alt: '1566150905458-1bf1fc113f0d', variant: 'Dove grey · Studded flap', badge: 'Bestseller', rating: 4.8, reviews: 189, size: 'Small', dims: 'H 17 × W 25 × D 9 cm', tags: ['best'], order: 11,
      colors: [['Dove', '#b7bcc0', 'grey'], ['Black', '#1b1613', 'black'], ['Blush', '#e8b9b4', 'pink']], fp: [.5, .4],
      desc: 'Smooth leather with a single line of pyramid studs and a chain-and-leather strap. Small, sharp and made for going out.' },
    plisse: { name: 'Plissé Tote', cat: 'totes', price: 299, img: '1564422170194-896b89110ef8', alt: '1598532163257-ae3c6b2524b6', variant: 'Ocean · Pleated leather', badge: 'Limited', rating: 4.9, reviews: 64, size: 'Large', dims: 'H 28 × W 42 × D 14 cm', tags: ['new'], laptop: true, order: 12,
      colors: [['Ocean', '#2a5a6a', 'green'], ['Sand', '#d8c3a5', 'neutral']], fp: [.6, .5],
      desc: 'A sculpted tote with hand-pressed pleats and a matching flat pouch. A statement bag that still fits your laptop.' },
    duo:    { name: 'Duo Laptop Bag', cat: 'totes', price: 279, img: '1608731267464-c0c889c2ff92', alt: '1584273143981-41c073dfe8f8', variant: 'Cognac & espresso · Two-tone', badge: 'Work edit', rating: 4.7, reviews: 112, size: 'Large', dims: 'H 30 × W 40 × D 8 cm', tags: [], laptop: true, order: 13,
      colors: [['Cognac', '#a5623a', 'brown'], ['Black', '#1b1613', 'black']], fp: [.55, .5],
      desc: 'A slim two-tone briefcase bag that fits a 15" laptop, with a detachable shoulder strap and a front slip pocket.' },
    clutch: { name: 'Python Evening Clutch', cat: 'clutch', price: 129, img: '1563904092230-7ec217b65fe2', alt: '1632149877166-f75d49000351', variant: 'Embossed · Ring clasp', badge: 'Evening', rating: 4.8, reviews: 88, size: 'Mini', dims: 'H 11 × W 20 × D 5 cm', tags: [], order: 14, short: 'Evening essential',
      colors: [['Natural', '#d9cfc2', 'neutral'], ['Black', '#1b1613', 'black']], fp: [.5, .45],
      desc: 'A python-embossed hard-case clutch with a sculpted ring clasp. Holds your phone, cards and a lipstick.' },
    basket: { name: 'Market Basket Bag', cat: 'totes', price: 89, img: '1554342872-034a06541bad', alt: '1590874103328-eac38a683ce7', variant: 'Natural straw', badge: 'Summer', rating: 4.7, reviews: 150, size: 'Large', dims: 'H 30 × W 38 × D 16 cm', tags: [], order: 15, short: 'Weekend favourite',
      colors: [['Natural', '#d8b98d', 'neutral']], fp: [.5, .55],
      desc: 'A hand-woven straw basket with rolled leather handles. Made for markets, beaches and long weekends.' },
    wallet: { name: 'Leather Card Wallet', cat: 'accessories', price: 59, img: '1627123424574-724758594e93', alt: '1608731267464-c0c889c2ff92', variant: 'Cognac · 6 card slots', badge: 'Gift idea', rating: 4.9, reviews: 302, size: 'Mini', dims: 'H 8 × W 11 × D 1 cm', tags: ['best'], order: 16, short: 'Fits every bag',
      colors: [['Cognac', '#a5623a', 'brown'], ['Black', '#1b1613', 'black']], fp: [.5, .5],
      desc: 'A slim card wallet with six slots and a centre pocket for notes, cut from the same full-grain leather as our bags.' },
    care:   { name: 'Leather Care Balm', cat: 'accessories', price: 24, img: '1608571423902-eed4a5ad8108', alt: '1627123424574-724758594e93', variant: 'Nourish & protect', badge: 'Essentials', rating: 4.8, reviews: 211, size: 'Mini', dims: '100 ml', tags: [], order: 17, short: 'Keeps leather supple',
      colors: [['Clear', '#e9e2da', 'neutral']], fp: [.5, .5],
      desc: 'Beeswax and natural oils that nourish, soften and protect full-grain leather. One tin lasts for years.' }
  };
  Object.keys(P).forEach(function (id) { P[id].id = id; });
  var BAGS = Object.keys(P).filter(function (id) { return P[id].cat !== 'accessories'; });
  var ALL = Object.keys(P).sort(function (a, b) { return P[a].order - P[b].order; });
  var CATS = { totes: 'Totes', crossbody: 'Crossbody', 'top-handle': 'Top handle', shoulder: 'Shoulder bags', mini: 'Mini bags', clutch: 'Clutches', accessories: 'Accessories' };
  var FAM = { black: ['Black', '#1b1613'], brown: ['Brown & tan', '#9a5a2e'], neutral: ['Neutral', '#e2d6c6'], green: ['Green & teal', '#1f6f73'], pink: ['Pink', '#e8b9b4'], red: ['Red', '#5e1f24'], grey: ['Grey', '#8d8f92'], yellow: ['Yellow', '#e3c06b'] };
  var TABS = { best: ['maren', 'soleil', 'aria', 'noir'], new: ['cleo', 'ivory', 'blush', 'sunny'], under: ['aria', 'cleo', 'sunny', 'blush'] };
  var UPSELLS = ['wallet', 'care', 'clutch', 'basket'];
  var FREE_SHIP = 300;

  /* ---------- Toast ---------- */
  var tt;
  function toast(m) { var t = $('#toast'); if (!t) return; t.textContent = m; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('is-on'); }, 2200); }

  /* ---------- Topbar ticker ---------- */
  var msgs = $$('.topbar__msgs span'), mi = 0;
  function showMsg(d) { if (!msgs.length) return; msgs[mi].classList.remove('is-active'); mi = (mi + d + msgs.length) % msgs.length; msgs[mi].classList.add('is-active'); }
  $$('.topbar__arrow').forEach(function (b) { b.addEventListener('click', function () { showMsg(+b.dataset.dir); }); });
  setInterval(function () { showMsg(1); }, 4500);

  /* ---------- Sticky header ---------- */
  var header = $('#header');
  window.addEventListener('scroll', function () { header.classList.toggle('is-scrolled', window.scrollY > 10); }, { passive: true });

  /* ---------- Wishlist ---------- */
  var wishes = store('velora-wish') || {};
  function syncWish() { $$('[data-wish]').forEach(function (w) { w.classList.toggle('is-on', !!wishes[w.dataset.wish]); w.setAttribute('aria-pressed', wishes[w.dataset.wish] ? 'true' : 'false'); }); }
  document.addEventListener('click', function (e) {
    var w = e.target.closest('[data-wish]'); if (!w) return;
    e.preventDefault();
    var id = w.dataset.wish; wishes[id] = !wishes[id]; store('velora-wish', wishes); syncWish();
    toast(wishes[id] ? 'Saved to your wishlist ♡' : 'Removed from wishlist');
  });

  /* ---------- Product card (shared) ---------- */
  function stars(r) { return '★★★★★'.slice(0, Math.round(r)); }
  function card(id, opts) {
    var p = P[id]; opts = opts || {};
    var low = p.stock && p.stock <= 4;
    return '<article class="card' + (opts.cls ? ' ' + opts.cls : '') + '" data-id="' + id + '">' +
      '<div class="card__media">' +
        '<span class="badge' + (p.hot ? ' badge--hot' : '') + (low && !p.hot ? ' badge--low' : '') + '">' + (low && !p.hot ? 'Only ' + p.stock + ' left' : p.badge) + '</span>' +
        '<button class="wish' + (wishes[id] ? ' is-on' : '') + '" data-wish="' + id + '" aria-label="Save ' + esc(p.name) + '"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg></button>' +
        '<a class="card__link" href="' + link(id) + '" aria-label="' + esc(p.name) + '">' +
          '<img src="' + IMG(p.img) + '" alt="' + esc(p.name) + '" loading="lazy">' +
          '<img src="' + IMG(p.alt) + '" alt="" loading="lazy" aria-hidden="true">' +
        '</a>' +
        (opts.quickView ? '<button class="qv-btn" data-qv="' + id + '" aria-label="Quick view ' + esc(p.name) + '"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg><span>Quick view</span></button>' : '') +
        '<button class="quick" data-add="' + id + '"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><span class="q-text">Quick add — ' + money(p.price) + '</span></button>' +
      '</div>' +
      '<div class="card__info">' +
        '<div class="card__top"><h3 class="card__name"><a href="' + link(id) + '">' + esc(p.name) + '</a></h3><span class="card__price">' + (p.was ? '<s>$' + p.was + '</s>' : '') + '$' + p.price + '</span></div>' +
        '<div class="card__meta"><span><span class="stars">' + stars(p.rating) + '</span> ' + p.rating + ' (' + p.reviews + ')</span>' +
        '<span class="swatches">' + p.colors.map(function (c, i) { return '<i style="background:' + c[1] + '"' + (i === 0 ? ' class="is-on"' : '') + ' title="' + c[0] + '"></i>'; }).join('') + '</span></div>' +
        (opts.variant ? '<p class="card__var">' + esc(p.variant) + (p.colors.length > 1 ? ' · ' + p.colors.length + ' colours' : '') + '</p>' : '') +
      '</div></article>';
  }
  document.addEventListener('click', function (e) {
    var sw = e.target.closest('.card .swatches i');
    if (sw) { e.preventDefault(); $$('i', sw.parentNode).forEach(function (x) { x.classList.remove('is-on'); }); sw.classList.add('is-on'); }
  });

  /* ---------- Cart ---------- */
  var cart = store('velora-cart');
  if (!Array.isArray(cart)) cart = PAGE === 'home' ? [{ id: 'aria', qty: 1 }] : [];
  cart = cart.filter(function (l) { return P[l.id]; });
  var giftOn = false;
  function save() { store('velora-cart', cart); }

  var cartEl = $('#cart'), overlay = $('#overlay');
  function openCart() { closeAll(); cartEl.classList.add('is-open'); cartEl.setAttribute('aria-hidden', 'false'); overlay.classList.add('is-on'); document.body.classList.add('locked'); }
  function closeAll() {
    cartEl.classList.remove('is-open'); cartEl.setAttribute('aria-hidden', 'true');
    $$('.drawer-l.is-open, .mnav.is-open, .search.is-open, .modal.is-open').forEach(function (x) { x.classList.remove('is-open'); x.setAttribute('aria-hidden', 'true'); });
    overlay.classList.remove('is-on'); document.body.classList.remove('locked');
  }
  function openPanel(el) { closeAll(); el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false'); overlay.classList.add('is-on'); document.body.classList.add('locked'); }
  $('#cartOpen').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeAll);
  overlay.addEventListener('click', closeAll);
  $$('[data-close-panel]').forEach(function (b) { b.addEventListener('click', closeAll); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeAll(); closeLb(); }
    if (e.key === '/' && ['INPUT', 'TEXTAREA', 'SELECT'].indexOf(document.activeElement.tagName) < 0) { e.preventDefault(); openSearch(); }
  });

  function addToCart(id, silent, qty, color) {
    qty = qty || 1;
    var key = id + (color ? '|' + color : '');
    var line = cart.filter(function (l) { return (l.id + (l.c ? '|' + l.c : '')) === key; })[0];
    if (line) line.qty += qty; else cart.push({ id: id, qty: qty, c: color || null });
    save(); renderCart();
    var b = $('#cartOpen'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
    if (!silent) openCart();
  }
  function renderCart() {
    var count = 0, sub = 0;
    $('#cartItems').innerHTML = cart.map(function (l, i) {
      var p = P[l.id]; count += l.qty; sub += p.price * l.qty;
      var rest = p.variant.split('·').slice(1).join('·').trim();
      var v = l.c ? l.c + (rest ? ' · ' + rest : '') : p.variant;
      return '<li class="ci"><a href="' + link(l.id) + '"><img src="' + IMG(p.img, 240) + '" alt="' + esc(p.name) + '"></a><div>' +
        '<div class="ci__top"><a class="ci__name" href="' + link(l.id) + '">' + esc(p.name) + '</a><span class="ci__price">' + money(p.price * l.qty) + '</span></div>' +
        '<p class="ci__var">' + esc(v) + '</p>' +
        '<div class="ci__row"><div class="qty"><button data-q="-1" data-i="' + i + '" aria-label="Decrease">−</button><span>' + l.qty + '</span><button data-q="1" data-i="' + i + '" aria-label="Increase">+</button></div>' +
        '<button class="ci__rm" data-rm="' + i + '">Remove</button></div></div></li>';
    }).join('');
    if (giftOn) sub += 8;
    $$('[data-cart-count]').forEach(function (el) { el.textContent = count; });
    cartEl.classList.toggle('is-empty', cart.length === 0);
    $('#cartSubtotal').textContent = money(sub);
    $('#cartInstall').textContent = money(sub / 4);
    var left = FREE_SHIP - sub, pct = Math.min(100, (sub / FREE_SHIP) * 100);
    $('#shipFill').style.width = pct + '%';
    $('#shipIcon').classList.toggle('done', left <= 0);
    var msg = $('#shipMsg');
    msg.classList.toggle('done', left <= 0);
    msg.innerHTML = left > 0 ? 'You\'re <b>' + money(left) + '</b> away from <b>free express shipping</b>' : '🎉 You\'ve unlocked <b>free express shipping</b>';
    $('#checkoutBtn').disabled = cart.length === 0;
    renderUpsells();
  }
  function renderUpsells() {
    var inCart = cart.map(function (l) { return l.id; });
    $('#upsellTrack').innerHTML = UPSELLS.map(function (id) {
      var p = P[id], has = inCart.indexOf(id) > -1;
      return '<div class="up"><a href="' + link(id) + '"><img src="' + IMG(p.img, 300) + '" alt="' + esc(p.name) + '"></a><strong>' + esc(p.name) + '</strong><small>' + p.short + '</small>' +
        '<div class="up__row"><b>' + money(p.price) + '</b><button data-up-add="' + id + '"' + (has ? ' class="added"' : '') + '>' + (has ? 'Added ✓' : '+ Add') + '</button></div></div>';
    }).join('');
  }
  cartEl.addEventListener('click', function (e) {
    var q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]'), up = e.target.closest('[data-up-add]'), arr = e.target.closest('[data-up]');
    if (q) {
      var l = cart[+q.dataset.i]; l.qty += +q.dataset.q; if (l.qty < 1) cart.splice(+q.dataset.i, 1);
      save(); renderCart();
    } else if (rm) {
      cart.splice(+rm.dataset.rm, 1); save(); renderCart();
    } else if (up) {
      addToCart(up.dataset.upAdd, true); toast(P[up.dataset.upAdd].name + ' added to your bag');
    } else if (arr) {
      $('#upsellTrack').scrollBy({ left: +arr.dataset.up * 184, behavior: 'smooth' });
    } else if (e.target.closest('[data-close-cart]')) {
      closeAll(); if (PAGE !== 'shop') location.href = ROOT + 'shop/';
    }
  });
  $('#giftWrap').addEventListener('change', function (e) { giftOn = e.target.checked; renderCart(); });
  $('#checkoutBtn').addEventListener('click', function () { toast('Checkout is a demo in this prototype'); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-add]');
    if (a) { e.preventDefault(); addToCart(a.dataset.add); }
  });

  /* ---------- Mobile menu ---------- */
  $('#menuOpen').addEventListener('click', function () { openPanel($('#mnav')); });
  $('#menuClose').addEventListener('click', closeAll);
  $$('#mnav a').forEach(function (a) { a.addEventListener('click', closeAll); });

  /* ---------- Search ---------- */
  function openSearch() { openPanel($('#search')); overlay.classList.add('is-on'); setTimeout(function () { $('#searchInput').focus(); }, 300); runSearch($('#searchInput').value); }
  function runSearch(q) {
    q = q.toLowerCase().trim();
    var hits = ALL.filter(function (id) { var p = P[id]; return !q || (p.name + ' ' + p.variant + ' ' + CATS[p.cat] + ' ' + p.colors.map(function (c) { return c[0]; }).join(' ')).toLowerCase().indexOf(q) > -1; }).slice(0, 8);
    $('#searchResults').innerHTML = hits.length ? hits.map(function (id) {
      var p = P[id];
      return '<a href="' + link(id) + '" class="sr"><img src="' + IMG(p.img, 150) + '" alt=""><div><strong>' + esc(p.name) + '</strong><span>' + money(p.price) + ' · ' + CATS[p.cat] + '</span></div></a>';
    }).join('') : '<p class="micro">No bags match "' + esc(q) + '" — try "tote" or "black".</p>';
  }
  $('#searchOpen').addEventListener('click', openSearch);
  $('#searchClose').addEventListener('click', closeAll);
  $('#searchInput').addEventListener('input', function (e) { runSearch(e.target.value); });

  /* ---------- Newsletter ---------- */
  var nf = $('#newsForm');
  if (nf) nf.addEventListener('submit', function (e) {
    e.preventDefault();
    $('#newsMsg').textContent = 'Welcome to the Circle — your code WELCOME10 is on its way.';
    e.target.reset();
  });

  /* =====================================================================
     HOME
     ===================================================================== */
  var hero = $('#hero');
  if (hero) {
    var slides = $$('.hero__slide'), dots = $$('.hero__dot'), cur = 0, timer, DUR = 6500;
    var feat = $('#heroFeature');
    var setFeature = function (i) {
      var p = P[slides[i].dataset.product];
      feat.classList.add('swap');
      setTimeout(function () {
        $('#heroFeatureImg').src = IMG(p.img, 200);
        $('#heroFeatureImg').alt = p.name;
        $('#heroFeatureName').textContent = p.name;
        $('#heroFeaturePrice').textContent = money(p.price);
        feat.dataset.id = slides[i].dataset.product;
        feat.classList.remove('swap');
      }, 250);
    };
    var waitResume = function () { timer = setTimeout(function () { hero.classList.contains('paused') ? waitResume() : go(cur + 1); }, 400); };
    var go = function (i) {
      slides[cur].classList.remove('is-active'); dots[cur].classList.remove('is-active');
      cur = (i + slides.length) % slides.length;
      slides[cur].classList.add('is-active');
      void dots[cur].offsetWidth; dots[cur].classList.add('is-active');
      setFeature(cur);
      clearTimeout(timer); timer = setTimeout(function () { if (!hero.classList.contains('paused')) go(cur + 1); else waitResume(); }, DUR);
    };
    dots.forEach(function (d, i) { d.addEventListener('click', function () { go(i); }); });
    hero.style.setProperty('--hero-dur', DUR / 1000 + 's');
    feat.addEventListener('mouseenter', function () { hero.classList.add('paused'); });
    feat.addEventListener('mouseleave', function () { hero.classList.remove('paused'); });
    $('#heroFeatureAdd').addEventListener('click', function () { addToCart(feat.dataset.id); });
    var sx = null;
    hero.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); sx = null; });
    go(0);
  }

  var grid = $('#productGrid');
  if (grid) {
    var renderTab = function (t) { grid.innerHTML = TABS[t].map(function (id) { return card(id); }).join(''); };
    $$('.tab').forEach(function (b) {
      b.addEventListener('click', function () {
        $$('.tab').forEach(function (x) { x.classList.remove('is-active'); });
        b.classList.add('is-active'); renderTab(b.dataset.tab);
      });
    });
    renderTab('best');
  }

  var lookList = $('#lookList');
  if (lookList) {
    var LOOK = ['slate', 'wallet'];
    lookList.innerHTML = LOOK.map(function (id) {
      var p = P[id];
      return '<div class="look-item" data-look="' + id + '"><a href="' + link(id) + '"><img src="' + IMG(p.img, 200) + '" alt="' + esc(p.name) + '"></a><div><strong>' + esc(p.name) + '</strong><span>' + p.variant + ' · ' + money(p.price) + '</span></div><button data-add="' + id + '">Add</button></div>';
    }).join('') + '<div class="look__total"><p>Complete look: <b>' + money(P.slate.price + P.wallet.price) + '</b></p><button class="btn btn--light" id="addLook">Add both to bag</button></div>';
    $('#addLook').addEventListener('click', function () { addToCart('slate', true); addToCart('wallet'); });
    $$('.hotspot').forEach(function (h) {
      h.addEventListener('click', function () {
        $$('.hotspot').forEach(function (x) { x.classList.remove('is-on'); });
        $$('.look-item').forEach(function (x) { x.classList.toggle('is-on', x.dataset.look === h.dataset.id); });
        h.classList.add('is-on');
      });
    });
  }

  if ($('#finderChips')) {
    var FINDER = {
      noir: 'Fits a 14" laptop, water bottle and planner — with a zip pocket for your keys.',
      aria: 'Adjustable strap, three card slots and room for a phone. Hands-free and featherlight.',
      cleo: 'Compact, polished and sized for the essentials — phone, cards and a lipstick.',
      soleil: 'Roomy enough for a weekend away and soft enough to tuck under a plane seat.'
    };
    var finder = function (id) {
      var p = P[id];
      $('#finderResult').outerHTML = '<div class="finder__result" id="finderResult"><a href="' + link(id) + '"><img src="' + IMG(p.img, 400) + '" alt="' + esc(p.name) + '"></a><div><small>Your perfect match</small><h4>' + esc(p.name) + ' — ' + money(p.price) + '</h4><p>' + FINDER[id] + '</p><div class="finder__btns"><button class="btn btn--dark" data-add="' + id + '">Add to bag</button><a class="link-arrow" href="' + link(id) + '">View details <span>&rarr;</span></a></div></div></div>';
    };
    $$('#finderChips .chip').forEach(function (c) {
      c.addEventListener('click', function () {
        $$('#finderChips .chip').forEach(function (x) { x.classList.remove('is-active'); });
        c.classList.add('is-active'); finder(c.dataset.match);
      });
    });
    finder('noir');
  }

  /* =====================================================================
     SHOP (product listing)
     ===================================================================== */
  var shopGrid = $('#shopGrid');
  if (shopGrid) {
    var qs = new URLSearchParams(location.search);
    var S = { cats: {}, fams: {}, sizes: {}, max: 400, flags: {}, sort: qs.get('sort') || 'featured', shown: 12, cols: 3 };
    if (qs.get('cat') && CATS[qs.get('cat')]) S.cats[qs.get('cat')] = true;
    if (qs.get('sort') === 'new') S.flags.new = true;
    if (qs.get('tag') === 'best') S.flags.best = true;

    // build filter UI
    var countBy = function (fn) { var o = {}; ALL.forEach(function (id) { [].concat(fn(P[id])).forEach(function (k) { o[k] = (o[k] || 0) + 1; }); }); return o; };
    var cc = countBy(function (p) { return p.cat; });
    var fc = countBy(function (p) { return p.colors.map(function (c) { return c[2]; }).filter(function (v, i, a) { return a.indexOf(v) === i; }); });
    var zc = countBy(function (p) { return p.size; });
    var catHTML = Object.keys(CATS).map(function (k) { return '<label class="fcheck"><input type="checkbox" data-f="cats" value="' + k + '"><span class="fcheck__box"></span>' + CATS[k] + '<small>' + (cc[k] || 0) + '</small></label>'; }).join('');
    var famHTML = Object.keys(FAM).filter(function (k) { return fc[k]; }).map(function (k) { return '<label class="fswatch" title="' + FAM[k][0] + '"><input type="checkbox" data-f="fams" value="' + k + '"><i style="background:' + FAM[k][1] + '"></i><span>' + FAM[k][0] + '</span></label>'; }).join('');
    var sizeHTML = ['Mini', 'Small', 'Medium', 'Large'].map(function (k) { return '<label class="fpill"><input type="checkbox" data-f="sizes" value="' + k + '"><span>' + k + ' <small>' + (zc[k] || 0) + '</small></span></label>'; }).join('');
    $$('[data-fill="cats"]').forEach(function (el) { el.innerHTML = catHTML; });
    $$('[data-fill="fams"]').forEach(function (el) { el.innerHTML = famHTML; });
    $$('[data-fill="sizes"]').forEach(function (el) { el.innerHTML = sizeHTML; });

    var syncInputs = function () {
      $$('[data-f]').forEach(function (i) {
        if (i.type === 'checkbox') i.checked = !!S[i.dataset.f][i.value];
        else if (i.type === 'range') { i.value = S.max; }
      });
      $$('[data-flag]').forEach(function (b) { b.classList.toggle('is-active', !!S.flags[b.dataset.flag]); b.setAttribute('aria-pressed', S.flags[b.dataset.flag] ? 'true' : 'false'); });
      $$('[data-price-out]').forEach(function (o) { o.textContent = S.max >= 400 ? 'Any price' : 'Up to $' + S.max; });
      $$('[data-range]').forEach(function (r) { r.style.setProperty('--p', ((S.max - 20) / (400 - 20) * 100) + '%'); });
      $$('.cat-chip').forEach(function (c) { var k = c.dataset.cat; c.classList.toggle('is-active', k === 'all' ? !Object.keys(S.cats).length : !!S.cats[k] && Object.keys(S.cats).length === 1); });
      $('#sortSel').value = S.sort;
    };
    var matches = function (p) {
      var cats = Object.keys(S.cats), fams = Object.keys(S.fams), sizes = Object.keys(S.sizes);
      if (cats.length && !S.cats[p.cat]) return false;
      if (fams.length && !p.colors.some(function (c) { return S.fams[c[2]]; })) return false;
      if (sizes.length && !S.sizes[p.size]) return false;
      if (p.price > S.max) return false;
      if (S.flags.new && p.tags.indexOf('new') < 0) return false;
      if (S.flags.best && p.tags.indexOf('best') < 0) return false;
      if (S.flags.laptop && !p.laptop) return false;
      if (S.flags.under && p.price >= 200) return false;
      return true;
    };
    var sorted = function (ids) {
      return ids.slice().sort(function (a, b) {
        var x = P[a], y = P[b];
        if (S.sort === 'price-asc') return x.price - y.price;
        if (S.sort === 'price-desc') return y.price - x.price;
        if (S.sort === 'rating') return y.rating - x.rating || y.reviews - x.reviews;
        if (S.sort === 'new') return (y.tags.indexOf('new') > -1) - (x.tags.indexOf('new') > -1) || x.order - y.order;
        return x.order - y.order;
      });
    };
    var PROMO = '<aside class="promo-tile"><img src="' + IMG('1584273143981-41c073dfe8f8', 700) + '" alt="" loading="lazy"><div><p class="eyebrow eyebrow--light">Bag finder · 20 sec</p><h3>Not sure which one? <em>We\'ll help.</em></h3><a class="btn btn--light" href="' + ROOT + '#finder">Find your bag</a></div></aside>';
    var EDIT = '<aside class="edit-tile"><img src="' + IMG('1632149877166-f75d49000351', 1200) + '" alt="Model carrying a black quilted chain bag" loading="lazy"><div><p class="eyebrow eyebrow--light">The evening edit</p><h3>Small bags. <em>Big</em> entrances.</h3><button class="link-arrow link-arrow--light" type="button" data-cat-jump="mini">Shop mini bags <span>&rarr;</span></button></div></aside>';
    var render = function (animate) {
      var ids = sorted(ALL.filter(function (id) { return matches(P[id]); }));
      var n = ids.length, show = ids.slice(0, S.shown);
      var filtered = Object.keys(S.cats).length || Object.keys(S.fams).length || Object.keys(S.sizes).length || S.max < 400 || Object.keys(S.flags).some(function (k) { return S.flags[k]; });
      var html = show.map(function (id, i) { return card(id, { quickView: true, variant: true, cls: animate ? 'card--in' : '' }); });
      if (!filtered && S.sort === 'featured') { if (html.length > 5) html.splice(5, 0, PROMO); if (html.length > 11) html.splice(11, 0, EDIT); }
      shopGrid.innerHTML = html.join('');
      $$('.card', shopGrid).forEach(function (c, i) { c.style.animationDelay = Math.min(i, 8) * 45 + 'ms'; });
      $('#shopEmpty').hidden = n > 0;
      $$('[data-count-out]').forEach(function (o) { o.textContent = n + (n === 1 ? ' bag' : ' bags'); });
      var more = $('#loadMore'); more.hidden = S.shown >= n;
      $('#loadInfo').textContent = 'Showing ' + Math.min(S.shown, n) + ' of ' + n;
      $('#loadBar').style.width = (n ? Math.min(S.shown, n) / n * 100 : 100) + '%';
      $('.load').hidden = n === 0;
      // active pills
      var pills = [];
      Object.keys(S.cats).forEach(function (k) { pills.push(['cats', k, CATS[k]]); });
      Object.keys(S.fams).forEach(function (k) { pills.push(['fams', k, FAM[k][0]]); });
      Object.keys(S.sizes).forEach(function (k) { pills.push(['sizes', k, k]); });
      if (S.max < 400) pills.push(['max', '', 'Up to $' + S.max]);
      var FL = { new: 'New in', best: 'Bestsellers', laptop: 'Fits a laptop', under: 'Under $200' };
      Object.keys(S.flags).forEach(function (k) { if (S.flags[k]) pills.push(['flags', k, FL[k]]); });
      $('#activePills').innerHTML = pills.map(function (p) { return '<button class="apill" data-rm-f="' + p[0] + '" data-v="' + p[1] + '">' + esc(p[2]) + ' <span aria-hidden="true">×</span></button>'; }).join('') + (pills.length ? '<button class="apill apill--clear" data-clear>Clear all</button>' : '');
      $('#activePills').hidden = !pills.length;
      $$('[data-filter-n]').forEach(function (b) { b.textContent = pills.length ? pills.length : ''; b.hidden = !pills.length; });
      var title = Object.keys(S.cats).length === 1 ? CATS[Object.keys(S.cats)[0]] : 'All handbags';
      $('#shopTitleTxt').textContent = title;
      syncInputs();
      syncWish();
    };
    var update = function () { S.shown = 12; render(true); };
    document.addEventListener('change', function (e) {
      var i = e.target.closest('[data-f]'); if (!i) return;
      if (i.type === 'checkbox') { if (i.checked) S[i.dataset.f][i.value] = true; else delete S[i.dataset.f][i.value]; update(); }
    });
    document.addEventListener('input', function (e) {
      var r = e.target.closest('[data-range]'); if (!r) return;
      S.max = +r.value; syncInputs(); clearTimeout(r._t); r._t = setTimeout(update, 160);
    });
    $$('[data-flag]').forEach(function (b) { b.addEventListener('click', function () { var k = b.dataset.flag; S.flags[k] = !S.flags[k]; if (!S.flags[k]) delete S.flags[k]; update(); }); });
    $$('.cat-chip').forEach(function (c) {
      c.addEventListener('click', function () {
        var k = c.dataset.cat; S.cats = {}; if (k !== 'all') S.cats[k] = true; update();
        history.replaceState(null, '', k === 'all' ? './' : './?cat=' + k);
      });
    });
    document.addEventListener('click', function (e) {
      var rm = e.target.closest('[data-rm-f]');
      if (rm) { var f = rm.dataset.rmF; if (f === 'max') S.max = 400; else delete S[f][rm.dataset.v]; update(); return; }
      if (e.target.closest('[data-clear]')) { S.cats = {}; S.fams = {}; S.sizes = {}; S.max = 400; S.flags = {}; update(); history.replaceState(null, '', './'); return; }
      var cj = e.target.closest('[data-cat-jump]');
      if (cj) { S.cats = {}; S.cats[cj.dataset.catJump] = true; update(); window.scrollTo({ top: $('#shopTop').getBoundingClientRect().top + scrollY - 90, behavior: 'smooth' }); }
    });
    $('#sortSel').addEventListener('change', function (e) { S.sort = e.target.value; update(); });
    $('#loadMore').addEventListener('click', function () { S.shown += 12; render(false); });
    $$('[data-cols]').forEach(function (b) {
      b.addEventListener('click', function () {
        shopGrid.classList.toggle('grid--4', b.dataset.cols === '4');
        $$('[data-cols]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      });
    });
    $$('[data-acc] > button').forEach(function (b) { b.addEventListener('click', function () { var g = b.parentNode; g.classList.toggle('is-closed'); b.setAttribute('aria-expanded', g.classList.contains('is-closed') ? 'false' : 'true'); }); });
    $('#filterOpen').addEventListener('click', function () { openPanel($('#filterDrawer')); });
    $('#filterApply').addEventListener('click', closeAll);
    render(false);

    // Quick view
    var qv = $('#qv'), qvColor = 0, qvId = null;
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-qv]'); if (!b) return;
      e.preventDefault(); qvId = b.dataset.qv; qvColor = 0;
      var p = P[qvId];
      $('#qvBody').innerHTML = '<div class="qv__media"><img src="' + IMG(p.img, 900) + '" alt="' + esc(p.name) + '"><span class="badge' + (p.hot ? ' badge--hot' : '') + '">' + p.badge + '</span></div>' +
        '<div class="qv__info"><p class="eyebrow">' + CATS[p.cat] + '</p><h2 class="qv__title">' + esc(p.name) + '</h2>' +
        '<div class="qv__price">' + (p.was ? '<s>$' + p.was + '</s>' : '') + '$' + p.price + '<span><span class="stars">' + stars(p.rating) + '</span> ' + p.rating + ' · ' + p.reviews + ' reviews</span></div>' +
        '<p class="qv__desc">' + esc(p.desc) + '</p>' +
        '<p class="opt-label">Colour — <b id="qvCName">' + p.colors[0][0] + '</b></p><div class="pswatch" id="qvSw">' + p.colors.map(function (c, i) { return '<button type="button" data-ci="' + i + '" aria-label="' + c[0] + '"' + (i === 0 ? ' class="is-on"' : '') + ' style="--c:' + c[1] + '"></button>'; }).join('') + '</div>' +
        '<ul class="qv__facts"><li>' + p.size + ' · ' + p.dims + '</li><li>' + (p.laptop ? 'Fits a 14" laptop' : 'Free monogramming') + '</li><li>Free 30-day returns</li></ul>' +
        '<div class="qv__btns"><button class="btn btn--dark" id="qvAdd">Add to bag — ' + money(p.price) + '</button><a class="link-arrow" href="' + link(qvId) + '">View full details <span>&rarr;</span></a></div></div>';
      openPanel(qv);
    });
    qv.addEventListener('click', function (e) {
      var s = e.target.closest('#qvSw button');
      if (s) { qvColor = +s.dataset.ci; $$('#qvSw button').forEach(function (x) { x.classList.toggle('is-on', x === s); }); $('#qvCName').textContent = P[qvId].colors[qvColor][0]; }
      if (e.target.closest('#qvAdd')) { addToCart(qvId, false, 1, P[qvId].colors[qvColor][0]); }
    });
  }

  /* =====================================================================
     PRODUCT DETAIL PAGE
     ===================================================================== */
  var pdp = $('#pdp');
  var closeLb = function () {};
  if (pdp) {
    var pid = new URLSearchParams(location.search).get('p');
    if (!P[pid]) pid = 'maren';
    var p = P[pid], ci = 0, qty = 1, mono = '';
    document.title = p.name + ' — Velora';
    var fx = p.fp[0], fy = p.fp[1];
    var SHOTS = [
      { src: IMG(p.img, 1100), th: IMG(p.img, 160), cap: 'Front' },
      { src: IMG(p.alt, 1100), th: IMG(p.alt, 160), cap: 'Styled' },
      { src: IMG(p.img, 1000, { x: fx, y: fy, z: 2.2, r: 1.25 }), th: IMG(p.img, 160, { x: fx, y: fy, z: 2.2, r: 1.25 }), cap: 'Leather close-up' },
      { src: IMG(p.img, 1000, { x: fx, y: Math.max(.2, fy - .18), z: 3, r: 1.25 }), th: IMG(p.img, 160, { x: fx, y: Math.max(.2, fy - .18), z: 3, r: 1.25 }), cap: 'Hardware & stitching' }
    ];

    // breadcrumbs / text
    $('#crumbCat').textContent = CATS[p.cat]; $('#crumbCat').href = ROOT + 'shop/?cat=' + p.cat;
    $('#crumbName').textContent = p.name;
    $('#pCat').textContent = CATS[p.cat];
    var words = p.name.split(' '), last = words.pop();
    $('#pTitle').innerHTML = esc(words.join(' ')) + ' <em>' + esc(last) + '</em>';
    $('#pPrice').innerHTML = (p.was ? '<s>$' + p.was + '</s>' : '') + '$' + p.price + (p.was ? '<span class="save">Save $' + (p.was - p.price) + '</span>' : '');
    $('#pKlarna').textContent = money(p.price / 4);
    $('#pStars').textContent = stars(p.rating); $('#pRating').textContent = p.rating; $('#pReviews').textContent = p.reviews + ' reviews';
    $('#pDesc').textContent = p.desc;
    $('#pDims').textContent = p.size + ' · ' + p.dims;
    $('#pBadge').textContent = p.badge; $('#pBadge').classList.toggle('badge--hot', !!p.hot);
    $$('[data-pname]').forEach(function (el) { el.textContent = p.name; });
    $$('[data-pprice]').forEach(function (el) { el.textContent = money(p.price); });
    $('#sbImg').src = IMG(p.img, 160);
    $('#atcPrice').textContent = money(p.price);

    // gallery
    var main = $('#galMain'), thumbs = $('#galThumbs'), dotsEl = $('#galDots'), gi = 0;
    main.innerHTML = SHOTS.map(function (s, i) { return '<figure class="gal__slide' + (i === 0 ? ' is-on' : '') + '" data-gi="' + i + '"><img src="' + s.src + '" alt="' + esc(p.name + ' — ' + s.cap) + '"' + (i ? ' loading="lazy"' : '') + '><figcaption>' + s.cap + '</figcaption></figure>'; }).join('');
    thumbs.innerHTML = SHOTS.map(function (s, i) { return '<button type="button" data-go="' + i + '" aria-label="Show ' + s.cap + '"' + (i === 0 ? ' aria-current="true"' : '') + '><img src="' + s.th + '" alt=""></button>'; }).join('');
    dotsEl.innerHTML = SHOTS.map(function (s, i) { return '<button type="button" data-go="' + i + '" aria-label="Image ' + (i + 1) + '"' + (i === 0 ? ' aria-current="true"' : '') + '></button>'; }).join('');
    var gslides = $$('.gal__slide', main);
    var mobile = window.matchMedia('(max-width: 960px)');
    var setG = function (i, scroll) {
      gi = (i + SHOTS.length) % SHOTS.length;
      gslides.forEach(function (s, k) { s.classList.toggle('is-on', k === gi); });
      $$('[data-go]').forEach(function (b) { b.setAttribute('aria-current', +b.dataset.go === gi ? 'true' : 'false'); });
      $('#galCount').textContent = (gi + 1) + ' / ' + SHOTS.length;
      if (scroll && mobile.matches) main.scrollTo({ left: gi * main.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
    };
    $$('[data-go]').forEach(function (b) { b.addEventListener('click', function () { setG(+b.dataset.go, true); }); });
    $('#galPrev').addEventListener('click', function () { setG(gi - 1, true); });
    $('#galNext').addEventListener('click', function () { setG(gi + 1, true); });
    var mst;
    main.addEventListener('scroll', function () { if (!mobile.matches) return; clearTimeout(mst); mst = setTimeout(function () { setG(Math.round(main.scrollLeft / main.clientWidth)); }, 60); }, { passive: true });
    // hover zoom (desktop)
    gslides.forEach(function (s) {
      var im = $('img', s);
      s.addEventListener('mousemove', function (e) {
        if (mobile.matches) return;
        var r = s.getBoundingClientRect();
        im.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + '% ' + ((e.clientY - r.top) / r.height * 100) + '%';
        s.classList.add('zoom');
      });
      s.addEventListener('mouseleave', function () { s.classList.remove('zoom'); });
      s.addEventListener('click', function () { openLb(gi); });
    });
    // lightbox
    var lb = $('#lb'), lbi = 0;
    var showLb = function (i) { lbi = (i + SHOTS.length) % SHOTS.length; $('#lbImg').src = SHOTS[lbi].src.replace(/w=1[01]00/, 'w=1600'); $('#lbImg').alt = p.name + ' — ' + SHOTS[lbi].cap; $('#lbCount').textContent = (lbi + 1) + ' / ' + SHOTS.length; };
    var openLb = function (i) { showLb(i); lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false'); document.body.classList.add('locked'); };
    closeLb = function () { if (!lb.classList.contains('is-open')) return; lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); if (!overlay.classList.contains('is-on')) document.body.classList.remove('locked'); };
    $('#lbClose').addEventListener('click', closeLb);
    $('#lbPrev').addEventListener('click', function () { showLb(lbi - 1); });
    $('#lbNext').addEventListener('click', function () { showLb(lbi + 1); });
    document.addEventListener('keydown', function (e) { if (!lb.classList.contains('is-open')) return; if (e.key === 'ArrowRight') showLb(lbi + 1); if (e.key === 'ArrowLeft') showLb(lbi - 1); });

    // colours
    var swEl = $('#pSw');
    swEl.innerHTML = p.colors.map(function (c, i) { return '<button type="button" role="radio" data-ci="' + i + '" aria-label="' + c[0] + '" aria-checked="' + (i === 0) + '"' + (i === 0 ? ' class="is-on"' : '') + ' style="--c:' + c[1] + '"></button>'; }).join('');
    $('#pColorsN').textContent = p.colors.length + (p.colors.length === 1 ? ' colour' : ' colours');
    var stockMsg = function () {
      var low = p.stock && p.stock <= 4 && ci === 0, el = $('#pStock');
      el.classList.toggle('low', !!low);
      $('span', el).innerHTML = low ? '<b>Only ' + p.stock + ' left</b> in ' + p.colors[ci][0] + ' — order soon' : 'In stock · ready to ship';
    };
    var setColor = function (i) {
      ci = i;
      $$('button', swEl).forEach(function (b, k) { b.classList.toggle('is-on', k === i); b.setAttribute('aria-checked', k === i ? 'true' : 'false'); });
      $('#pCName').textContent = p.colors[i][0];
      $$('[data-pcolor]').forEach(function (el) { el.textContent = p.colors[i][0]; });
      main.style.setProperty('--tint', p.colors[i][1]);
      stockMsg();
    };
    swEl.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) setColor(+b.dataset.ci); });
    setColor(0);

    // monogram
    var monoT = $('#monoToggle'), monoIn = $('#monoInput'), monoBox = $('#monoBox');
    monoT.addEventListener('change', function () { monoBox.hidden = !monoT.checked; if (monoT.checked) monoIn.focus(); else { mono = ''; monoIn.value = ''; $('#monoPrev').textContent = 'V.L'; } });
    monoIn.addEventListener('input', function () { monoIn.value = monoIn.value.toUpperCase().replace(/[^A-Z.]/g, '').slice(0, 3); mono = monoIn.value; $('#monoPrev').textContent = mono || 'V.L'; });

    // qty + ATC
    $$('#pQty button').forEach(function (b) { b.addEventListener('click', function () { qty = Math.max(1, Math.min(9, qty + +b.dataset.d)); $('#pQtyOut').textContent = qty; $('#atcPrice').textContent = money(p.price * qty); }); });
    var atc = $('#atcMain');
    var doAdd = function () {
      addToCart(pid, true, qty, p.colors[ci][0] + (mono ? ' · ' + mono : ''));
      atc.classList.add('done'); setTimeout(function () { atc.classList.remove('done'); }, 1800);
      setTimeout(openCart, reduce ? 0 : 550);
    };
    atc.addEventListener('click', doAdd);
    $('#sbAdd').addEventListener('click', doAdd);
    $('#buyNow').addEventListener('click', function () { toast('Express checkout is a demo in this prototype'); });
    $('#pWish').dataset.wish = pid;

    // sticky bar
    var sb = $('#stickyBar');
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { sb.classList.toggle('is-on', !en[0].isIntersecting && en[0].boundingClientRect.top < 0); }).observe(atc);

    // dispatch countdown (orders before 3pm ship today)
    var cd = function () {
      var now = new Date(), cut = new Date(now); cut.setHours(15, 0, 0, 0);
      var day = now.getDay(), weekend = day === 0 || day === 6;
      var el = $('#pCountdown');
      if (now < cut && !weekend) { var m = Math.floor((cut - now) / 60000); el.innerHTML = 'Order within <b>' + Math.floor(m / 60) + 'h ' + (m % 60) + 'm</b> for dispatch today'; }
      else el.innerHTML = 'Order now for dispatch <b>' + (day === 5 || day === 6 ? 'Monday' : 'tomorrow') + '</b>';
      var d1 = new Date(now), d2 = new Date(now), add = function (d, n) { while (n > 0) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) n--; } };
      add(d1, 2); add(d2, 4);
      var f = function (d) { return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }); };
      $('#pArrive').textContent = f(d1) + ' – ' + f(d2);
    };
    cd(); setInterval(cd, 30000);

    // details
    $('#dDims').innerHTML = '<b>' + p.dims + '</b><br>Size: ' + p.size + (p.laptop ? ' · Fits a 14" laptop' : '') + '<br>Strap drop: 22 cm handle · 55 cm adjustable strap';
    $('#dVariant').textContent = p.variant;

    // bundle (complete the look)
    var mates = ['wallet', 'care'].filter(function (x) { return x !== pid; });
    if (mates.length < 2) mates.push('clutch');
    var BUND = [pid].concat(mates);
    var bundleSel = { };
    BUND.forEach(function (id) { bundleSel[id] = true; });
    var renderBundle = function () {
      var tot = 0, was = 0, n = 0;
      BUND.forEach(function (id) { if (bundleSel[id]) { tot += P[id].price; n++; } });
      var disc = n === 3 ? Math.round(tot * .1) : 0;
      $('#bundleItems').innerHTML = BUND.map(function (id, i) {
        var q = P[id];
        return (i ? '<span class="bd__plus" aria-hidden="true">+</span>' : '') + '<label class="bd' + (bundleSel[id] ? ' is-on' : '') + '"><input type="checkbox" data-bd="' + id + '"' + (bundleSel[id] ? ' checked' : '') + (i === 0 ? ' disabled' : '') + '><span class="bd__img"><img src="' + IMG(q.img, 400) + '" alt="' + esc(q.name) + '" loading="lazy"><i class="bd__tick">✓</i></span><span class="bd__txt"><small>' + (i === 0 ? 'This bag' : CATS[q.cat]) + '</small><strong>' + esc(q.name) + '</strong><b>' + money(q.price) + '</b></span></label>';
      }).join('');
      $('#bundleTot').innerHTML = (disc ? '<s>' + money(tot) + '</s>' : '') + money(tot - disc);
      $('#bundleNote').textContent = disc ? 'You save ' + money(disc) + ' with the full set' : 'Add all three to save 10%';
      $('#bundleAdd').textContent = 'Add ' + n + ' to bag';
    };
    $('#bundleItems').addEventListener('change', function (e) { var c = e.target.closest('[data-bd]'); if (!c) return; bundleSel[c.dataset.bd] = c.checked; renderBundle(); });
    $('#bundleAdd').addEventListener('click', function () { BUND.forEach(function (id) { if (bundleSel[id]) addToCart(id, true, 1, id === pid ? p.colors[ci][0] : null); }); openCart(); });
    renderBundle();

    // feature close-ups
    $('#featA').src = IMG(p.img, 900, { x: fx, y: fy, z: 2.4, r: 1.2 });
    $('#featB').src = IMG(p.alt, 900);
    $('#featC').src = IMG(p.img, 900, { x: fx, y: Math.max(.2, fy - .15), z: 3.2, r: 1.2 });

    // reviews
    var RV = [
      { n: 'Hannah R.', loc: 'Chicago, IL', r: 5, t: 'Worth every penny', b: 'I have carried it almost every day for three months. The leather has softened beautifully and it still looks brand new. The colour is exactly like the photos.', d: '2 weeks ago', fit: 'Bought for work', img: p.alt, helpful: 24 },
      { n: 'Priya M.', loc: 'London, UK', r: 5, t: 'Better than designer bags I own', b: 'The stitching, the weight of the hardware and the packaging all feel genuinely luxurious. Delivery was fast and the gift box was lovely.', d: '1 month ago', fit: 'Everyday', helpful: 18 },
      { n: 'Sofia L.', loc: 'Austin, TX', r: 4, t: 'Lovely, slightly stiff at first', b: 'Took about a week to soften up. Now it is my go-to bag. I wish the inner pocket was a little bigger, but overall I am really happy.', d: '1 month ago', fit: 'Weekends', img: IMG(p.img, 300, { x: fx, y: fy, z: 2, r: 1 }), helpful: 9 },
      { n: 'Amara K.', loc: 'Toronto, ON', r: 5, t: 'Got so many compliments', b: 'Wore it to a wedding and then to the office on Monday. It works for both. The free monogram is a really nice touch.', d: '2 months ago', fit: 'Occasions', helpful: 12 }
    ];
    var rvFilter = 0;
    var renderRv = function () {
      var list = RV.filter(function (r) { return !rvFilter || r.r === rvFilter; });
      $('#rvList').innerHTML = list.length ? list.map(function (r) {
        var im = r.img ? (r.img.indexOf('http') === 0 ? r.img : IMG(r.img, 300)) : '';
        return '<article class="rv"><div class="rv__head"><span class="rv__av">' + r.n[0] + '</span><div><strong>' + r.n + '</strong><small>' + r.loc + ' · <span class="ok">✓ Verified buyer</span></small></div><time>' + r.d + '</time></div>' +
          '<span class="stars">' + stars(r.r) + '<span class="stars--off">' + '★★★★★'.slice(r.r) + '</span></span><h4>' + r.t + '</h4><p>' + r.b + '</p>' +
          (im ? '<img class="rv__img" src="' + im + '" alt="Customer photo" loading="lazy">' : '') +
          '<div class="rv__foot"><span class="rv__tag">' + r.fit + '</span><button type="button" data-helpful>Helpful (' + r.helpful + ')</button></div></article>';
      }).join('') : '<p class="micro">No reviews with that rating yet.</p>';
    };
    $$('[data-rv]').forEach(function (b) { b.addEventListener('click', function () { rvFilter = +b.dataset.rv; $$('[data-rv]').forEach(function (x) { x.classList.toggle('is-active', x === b); }); renderRv(); }); });
    document.addEventListener('click', function (e) { var h = e.target.closest('[data-helpful]'); if (h && !h.disabled) { h.textContent = h.textContent.replace(/\d+/, function (n) { return +n + 1; }); h.disabled = true; h.classList.add('done'); } });
    $('#writeRv').addEventListener('click', function () { toast('Reviews open once your order arrives'); });
    $('#rvScore').textContent = p.rating; $('#rvStars').textContent = stars(p.rating); $('#rvCount').textContent = 'Based on ' + p.reviews + ' reviews';
    var dist = [.82, .13, .03, .01, .01];
    $('#rvBars').innerHTML = dist.map(function (d, i) { return '<button type="button" class="bar" data-rv="' + (5 - i) + '"><span>' + (5 - i) + '★</span><i style="--w:' + d + '"></i><small>' + Math.round(p.reviews * d) + '</small></button>'; }).join('');
    $$('#rvBars [data-rv]').forEach(function (b) { b.addEventListener('click', function () { rvFilter = +b.dataset.rv; $$('.rv-chip').forEach(function (x) { x.classList.toggle('is-active', +x.dataset.rv === rvFilter); }); renderRv(); $('#rvList').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }); });
    renderRv();

    // related
    var rel = BAGS.filter(function (id) { return id !== pid; }).sort(function (a, b) { return (P[b].cat === p.cat) - (P[a].cat === p.cat) || P[a].order - P[b].order; }).slice(0, 8);
    $('#relTrack').innerHTML = rel.map(function (id) { return card(id); }).join('');
    $$('[data-rel]').forEach(function (b) { b.addEventListener('click', function () { var t = $('#relTrack'), c = t.firstElementChild; t.scrollBy({ left: +b.dataset.rel * (c ? c.getBoundingClientRect().width + 22 : 300), behavior: 'smooth' }); }); });

    // size guide
    $$('[data-open-size]').forEach(function (b) { b.addEventListener('click', function () { openPanel($('#sizeDrawer')); }); });
    $('#sgDims').textContent = p.dims; $('#sgSize').textContent = p.size;
    $$('.sg-size').forEach(function (el) { el.classList.toggle('is-on', el.dataset.s === p.size); });

    // recently viewed
    var rec = (store('velora-recent') || []).filter(function (x) { return P[x] && x !== pid; });
    store('velora-recent', [pid].concat(rec).slice(0, 6));
  }

  /* ---------- Accordions (details/summary animation-free) ---------- */
  $$('.acc details').forEach(function (d) { d.addEventListener('toggle', function () { if (d.open) $$('.acc details').forEach(function (x) { if (x !== d && x.closest('.acc') === d.closest('.acc')) x.open = false; }); }); });

  renderCart();
  syncWish();

  /* ---------- Reveal + counters ---------- */
  var revealEls = $$('.section__head, .cats, .story__media, .story__copy, .look__copy, .look__media, .finder, .reviews, .perks, .ugc, .news, [data-reveal]');
  revealEls.forEach(function (el) { el.classList.add('reveal'); });
  function countUp(el) {
    var end = parseFloat(el.dataset.count), dec = +(el.dataset.decimals || 0), suf = el.dataset.suffix || '', t0 = null;
    function step(t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / 1400), v = end * (1 - Math.pow(1 - k, 3));
      el.textContent = v.toFixed(dec) + suf;
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        $$('[data-count]', en.target).forEach(countUp);
        io.unobserve(en.target);
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
    $$('[data-count]').forEach(function (el) { el.textContent = el.dataset.count + (el.dataset.suffix || ''); });
  }
})();
