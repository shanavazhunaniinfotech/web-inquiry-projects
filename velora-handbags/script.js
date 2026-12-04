(function () {
  'use strict';

  var IMG = function (id, w) { return 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=' + (w || 700) + '&q=78'; };
  var money = function (n) { return '$' + n.toFixed(2); };
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Catalogue ---------- */
  var P = {
    maren:  { name: 'Maren Top Handle', price: 289, img: '1594223274512-ad4803739b7c', alt: '1606522754091-a3bbf9ad4cb3', variant: 'Teal · Pebbled leather', badge: 'Bestseller', rating: 4.9, reviews: 612, colors: ['#1f6f73', '#1b1613', '#c8875a'] },
    soleil: { name: 'Soleil Woven Tote', price: 245, img: '1598532163257-ae3c6b2524b6', alt: '1564422170194-896b89110ef8', variant: 'Cognac · Woven leather', badge: 'Bestseller', rating: 4.9, reviews: 538, colors: ['#9a5a2e', '#1b1613', '#d8c3a5'] },
    aria:   { name: 'Aria Crossbody', price: 179, img: '1600857062241-98e5dba7f214', alt: '1619086303291-0ef7699e4b31', variant: 'Tan · Smooth leather', badge: 'Top rated', rating: 4.8, reviews: 441, colors: ['#a5623a', '#1b1613', '#e9dccb'] },
    noir:   { name: 'Noir Work Tote', price: 325, was: 365, img: '1614179689702-355944cd0918', alt: '1584273143981-41c073dfe8f8', variant: 'Black · Fits 14" laptop', badge: 'Save $40', hot: true, rating: 4.9, reviews: 327, colors: ['#1b1613', '#5b4033'] },
    blush:  { name: 'Blush Chain Bag', price: 159, img: '1566150905458-1bf1fc113f0d', alt: '1485462537746-965f33f7f6a7', variant: 'Blush · Chain strap', badge: 'New', rating: 4.8, reviews: 96, colors: ['#e8b9b4', '#f1e6da'] },
    cleo:   { name: 'Cleo Croc Mini', price: 199, img: '1575032617751-6ddec2089882', alt: '1632149877166-f75d49000351', variant: 'Bordeaux · Croc-embossed', badge: 'New', rating: 4.9, reviews: 74, colors: ['#5e1f24', '#1b1613', '#3d4b3b'] },
    ivory:  { name: 'Ivory Lock Bag', price: 269, img: '1606522754091-a3bbf9ad4cb3', alt: '1611042553484-d61f84d22784', variant: 'Ivory · Turn-lock', badge: 'New', rating: 4.8, reviews: 58, colors: ['#efe7da', '#1b1613'] },
    sunny:  { name: 'Sunny Flap Bag', price: 189, img: '1612902456551-333ac5afa26e', alt: '1591561954557-26941169b49e', variant: 'Butter · Smooth leather', badge: 'Just landed', rating: 4.7, reviews: 41, colors: ['#e3c06b', '#efe7da'] },
    slate:  { name: 'Slate Satchel', price: 219, img: '1605733513597-a8f8341084e6', alt: '1584273143981-41c073dfe8f8', variant: 'Slate grey · Satchel', badge: 'Low stock', rating: 4.8, reviews: 203, colors: ['#6d6a68', '#1b1613'] },
    /* upsells */
    wallet: { name: 'Leather Card Wallet', price: 59, img: '1627123424574-724758594e93', variant: 'Cognac · 6 card slots', short: 'Fits every bag' },
    clutch: { name: 'Python Evening Clutch', price: 129, img: '1563904092230-7ec217b65fe2', variant: 'Embossed · Ring clasp', short: 'Evening essential' },
    basket: { name: 'Market Basket Bag', price: 89, img: '1554342872-034a06541bad', variant: 'Natural straw', short: 'Weekend favourite' },
    care:   { name: 'Leather Care Balm', price: 24, img: '1608571423902-eed4a5ad8108', variant: 'Nourish & protect', short: 'Keeps leather supple' }
  };
  var TABS = {
    best: ['maren', 'soleil', 'aria', 'noir'],
    new: ['cleo', 'ivory', 'blush', 'sunny'],
    under: ['aria', 'cleo', 'sunny', 'blush']
  };
  var UPSELLS = ['wallet', 'care', 'clutch', 'basket'];
  var FREE_SHIP = 300;

  /* ---------- Topbar ticker ---------- */
  var msgs = $$('.topbar__msgs span'), mi = 0;
  function showMsg(d) { msgs[mi].classList.remove('is-active'); mi = (mi + d + msgs.length) % msgs.length; msgs[mi].classList.add('is-active'); }
  $$('.topbar__arrow').forEach(function (b) { b.addEventListener('click', function () { showMsg(+b.dataset.dir); }); });
  setInterval(function () { showMsg(1); }, 4500);

  /* ---------- Sticky header ---------- */
  var header = $('#header');
  window.addEventListener('scroll', function () { header.classList.toggle('is-scrolled', window.scrollY > 10); }, { passive: true });

  /* ---------- Hero slider ---------- */
  var hero = $('#hero'), slides = $$('.hero__slide'), dots = $$('.hero__dot'), cur = 0, timer, DUR = 6500;
  var feat = $('#heroFeature');
  function setFeature(i) {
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
  }
  function go(i) {
    slides[cur].classList.remove('is-active'); dots[cur].classList.remove('is-active');
    cur = (i + slides.length) % slides.length;
    slides[cur].classList.add('is-active');
    void dots[cur].offsetWidth; dots[cur].classList.add('is-active');
    setFeature(cur);
    clearTimeout(timer); timer = setTimeout(function () { if (!hero.classList.contains('paused')) go(cur + 1); else waitResume(); }, DUR);
  }
  function waitResume() { timer = setTimeout(function () { hero.classList.contains('paused') ? waitResume() : go(cur + 1); }, 400); }
  dots.forEach(function (d, i) { d.addEventListener('click', function () { go(i); }); });
  hero.style.setProperty('--hero-dur', DUR / 1000 + 's');
  feat.addEventListener('mouseenter', function () { hero.classList.add('paused'); });
  feat.addEventListener('mouseleave', function () { hero.classList.remove('paused'); });
  $('#heroFeatureAdd').addEventListener('click', function () { addToCart(feat.dataset.id); });
  // swipe
  var sx = null;
  hero.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener('touchend', function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); sx = null; });
  go(0);

  /* ---------- Product grid ---------- */
  var grid = $('#productGrid');
  var wishes = {};
  function stars(r) { return '★★★★★'.slice(0, Math.round(r)); }
  function card(id) {
    var p = P[id];
    return '<article class="card">' +
      '<div class="card__media">' +
        '<span class="badge' + (p.hot ? ' badge--hot' : '') + '">' + p.badge + '</span>' +
        '<button class="wish' + (wishes[id] ? ' is-on' : '') + '" data-wish="' + id + '" aria-label="Save ' + p.name + '"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg></button>' +
        '<img src="' + IMG(p.img) + '" alt="' + p.name + '" loading="lazy">' +
        '<img src="' + IMG(p.alt) + '" alt="" loading="lazy" aria-hidden="true">' +
        '<button class="quick" data-add="' + id + '"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><span class="q-text">Quick add — ' + money(p.price) + '</span></button>' +
      '</div>' +
      '<div class="card__info">' +
        '<div class="card__top"><h3 class="card__name">' + p.name + '</h3><span class="card__price">' + (p.was ? '<s>$' + p.was + '</s>' : '') + '$' + p.price + '</span></div>' +
        '<div class="card__meta"><span><span class="stars">' + stars(p.rating) + '</span> ' + p.rating + ' (' + p.reviews + ')</span>' +
        '<span class="swatches">' + p.colors.map(function (c, i) { return '<i style="background:' + c + '"' + (i === 0 ? ' class="is-on"' : '') + ' title="Colour option"></i>'; }).join('') + '</span></div>' +
      '</div></article>';
  }
  function renderTab(t) { grid.innerHTML = TABS[t].map(card).join(''); }
  $$('.tab').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.tab').forEach(function (x) { x.classList.remove('is-active'); });
      b.classList.add('is-active'); renderTab(b.dataset.tab);
    });
  });
  renderTab('best');
  grid.addEventListener('click', function (e) {
    var sw = e.target.closest('.swatches i');
    if (sw) { $$('i', sw.parentNode).forEach(function (x) { x.classList.remove('is-on'); }); sw.classList.add('is-on'); return; }
    var w = e.target.closest('[data-wish]');
    if (w) { var id = w.dataset.wish; wishes[id] = !wishes[id]; w.classList.toggle('is-on', wishes[id]); toast(wishes[id] ? 'Saved to your wishlist ♡' : 'Removed from wishlist'); }
  });

  /* ---------- Shop the look ---------- */
  var LOOK = ['slate', 'wallet'];
  var lookList = $('#lookList');
  lookList.innerHTML = LOOK.map(function (id) {
    var p = P[id];
    return '<div class="look-item" data-look="' + id + '"><img src="' + IMG(p.img, 200) + '" alt="' + p.name + '"><div><strong>' + p.name + '</strong><span>' + p.variant + ' · ' + money(p.price) + '</span></div><button data-add="' + id + '">Add</button></div>';
  }).join('') + '<div class="look__total"><p>Complete look: <b>' + money(P.slate.price + P.wallet.price) + '</b></p><button class="btn btn--light" id="addLook">Add both to bag</button></div>';
  $('#addLook').addEventListener('click', function () { addToCart('slate', true); addToCart('wallet'); });
  $$('.hotspot').forEach(function (h) {
    h.addEventListener('click', function () {
      $$('.hotspot').forEach(function (x) { x.classList.remove('is-on'); });
      $$('.look-item').forEach(function (x) { x.classList.toggle('is-on', x.dataset.look === h.dataset.id); });
      h.classList.add('is-on');
    });
  });

  /* ---------- Bag finder ---------- */
  var FINDER = {
    noir: 'Fits a 14" laptop, water bottle and planner — with a zip pocket for your keys.',
    aria: 'Adjustable strap, three card slots and room for a phone. Hands-free and featherlight.',
    cleo: 'Compact, polished and sized for the essentials — phone, cards and a lipstick.',
    soleil: 'Roomy enough for a weekend away and soft enough to tuck under a plane seat.'
  };
  function finder(id) {
    var p = P[id];
    $('#finderResult').outerHTML = '<div class="finder__result" id="finderResult"><img src="' + IMG(p.img, 400) + '" alt="' + p.name + '"><div><small>Your perfect match</small><h4>' + p.name + ' — ' + money(p.price) + '</h4><p>' + FINDER[id] + '</p><button class="btn btn--dark" data-add="' + id + '">Add to bag</button></div></div>';
  }
  $$('.chip').forEach(function (c) {
    c.addEventListener('click', function () {
      $$('.chip').forEach(function (x) { x.classList.remove('is-active'); });
      c.classList.add('is-active'); finder(c.dataset.match);
    });
  });
  finder('noir');

  /* ---------- Cart ---------- */
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem('velora-cart')) || null; } catch (e) { cart = null; }
  if (!Array.isArray(cart)) cart = [{ id: 'aria', qty: 1 }];
  var giftOn = false;
  function save() { try { localStorage.setItem('velora-cart', JSON.stringify(cart)); } catch (e) {} }

  var cartEl = $('#cart'), overlay = $('#overlay');
  function openCart() { closeAll(); cartEl.classList.add('is-open'); cartEl.setAttribute('aria-hidden', 'false'); overlay.classList.add('is-on'); document.body.classList.add('locked'); }
  function closeAll() {
    cartEl.classList.remove('is-open'); cartEl.setAttribute('aria-hidden', 'true');
    $('#mnav').classList.remove('is-open'); $('#search').classList.remove('is-open');
    overlay.classList.remove('is-on'); document.body.classList.remove('locked');
  }
  $('#cartOpen').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeAll);
  overlay.addEventListener('click', closeAll);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAll();
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); openSearch(); }
  });

  function addToCart(id, silent) {
    var line = cart.filter(function (l) { return l.id === id; })[0];
    if (line) line.qty++; else cart.push({ id: id, qty: 1 });
    save(); renderCart();
    var b = $('#cartOpen'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
    if (!silent) openCart();
  }
  function renderCart() {
    var count = 0, sub = 0;
    $('#cartItems').innerHTML = cart.map(function (l) {
      var p = P[l.id]; count += l.qty; sub += p.price * l.qty;
      return '<li class="ci"><img src="' + IMG(p.img, 240) + '" alt="' + p.name + '"><div>' +
        '<div class="ci__top"><p class="ci__name">' + p.name + '</p><span class="ci__price">' + money(p.price * l.qty) + '</span></div>' +
        '<p class="ci__var">' + p.variant + '</p>' +
        '<div class="ci__row"><div class="qty"><button data-q="-1" data-id="' + l.id + '" aria-label="Decrease">−</button><span>' + l.qty + '</span><button data-q="1" data-id="' + l.id + '" aria-label="Increase">+</button></div>' +
        '<button class="ci__rm" data-rm="' + l.id + '">Remove</button></div></div></li>';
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
      return '<div class="up"><img src="' + IMG(p.img, 300) + '" alt="' + p.name + '"><strong>' + p.name + '</strong><small>' + p.short + '</small>' +
        '<div class="up__row"><b>' + money(p.price) + '</b><button data-up-add="' + id + '"' + (has ? ' class="added"' : '') + '>' + (has ? 'Added ✓' : '+ Add') + '</button></div></div>';
    }).join('');
  }
  cartEl.addEventListener('click', function (e) {
    var q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]'), up = e.target.closest('[data-up-add]'), arr = e.target.closest('[data-up]');
    if (q) {
      var l = cart.filter(function (x) { return x.id === q.dataset.id; })[0];
      l.qty += +q.dataset.q; if (l.qty < 1) cart.splice(cart.indexOf(l), 1);
      save(); renderCart();
    } else if (rm) {
      cart = cart.filter(function (x) { return x.id !== rm.dataset.rm; }); save(); renderCart();
    } else if (up) {
      addToCart(up.dataset.upAdd, true); toast(P[up.dataset.upAdd].name + ' added to your bag');
    } else if (arr) {
      $('#upsellTrack').scrollBy({ left: +arr.dataset.up * 184, behavior: 'smooth' });
    } else if (e.target.closest('[data-close-cart]')) {
      closeAll(); document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
    }
  });
  $('#giftWrap').addEventListener('change', function (e) { giftOn = e.target.checked; renderCart(); });
  $('#checkoutBtn').addEventListener('click', function () { toast('Checkout is a demo in this prototype'); });

  // global add buttons
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-add]');
    if (a) { e.preventDefault(); addToCart(a.dataset.add); }
  });
  renderCart();

  /* ---------- Mobile menu ---------- */
  $('#menuOpen').addEventListener('click', function () { closeAll(); $('#mnav').classList.add('is-open'); overlay.classList.add('is-on'); document.body.classList.add('locked'); });
  $('#menuClose').addEventListener('click', closeAll);
  $$('#mnav a').forEach(function (a) { a.addEventListener('click', closeAll); });

  /* ---------- Search ---------- */
  var searchable = ['maren', 'soleil', 'aria', 'noir', 'blush', 'cleo', 'ivory', 'sunny', 'slate', 'wallet', 'clutch', 'basket'];
  function openSearch() { closeAll(); $('#search').classList.add('is-open'); overlay.classList.add('is-on'); setTimeout(function () { $('#searchInput').focus(); }, 300); runSearch(''); }
  function runSearch(q) {
    q = q.toLowerCase().trim();
    var hits = searchable.filter(function (id) { var p = P[id]; return !q || (p.name + ' ' + p.variant).toLowerCase().indexOf(q) > -1; }).slice(0, 8);
    $('#searchResults').innerHTML = hits.length ? hits.map(function (id) {
      var p = P[id];
      return '<a href="#shop" class="sr" data-add="' + id + '"><img src="' + IMG(p.img, 150) + '" alt=""><div><strong>' + p.name + '</strong><span>' + money(p.price) + ' · Add to bag</span></div></a>';
    }).join('') : '<p class="micro">No bags match "' + q.replace(/[<>&"]/g, '') + '" — try "tote" or "black".</p>';
  }
  $('#searchOpen').addEventListener('click', openSearch);
  $('#searchClose').addEventListener('click', closeAll);
  $('#searchInput').addEventListener('input', function (e) { runSearch(e.target.value); });

  /* ---------- Newsletter ---------- */
  $('#newsForm').addEventListener('submit', function (e) {
    e.preventDefault();
    $('#newsMsg').textContent = 'Welcome to the Circle — your code WELCOME10 is on its way.';
    e.target.reset();
  });

  /* ---------- Toast ---------- */
  var tt;
  function toast(m) { var t = $('#toast'); t.textContent = m; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('is-on'); }, 2200); }

  /* ---------- Reveal + counters ---------- */
  var revealEls = $$('.section__head, .cats, .story__media, .story__copy, .look__copy, .look__media, .finder, .reviews, .perks, .ugc, .news');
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
  if ('IntersectionObserver' in window) {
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
    $$('[data-count]').forEach(countUp);
  }
})();
