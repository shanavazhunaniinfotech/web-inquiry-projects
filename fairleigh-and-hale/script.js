/* Fairleigh & Hale — interactions */
(function () {
  'use strict';

  var hasGSAP = typeof window.gsap !== 'undefined';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  if (hasGSAP && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  /* ---------- Split text into words / chars ---------- */
  $$('[data-split]').forEach(function (el) {
    var words = el.textContent.trim().split(/\s+/);
    el.setAttribute('aria-label', el.textContent.trim());
    el.innerHTML = words.map(function (w) {
      return '<span class="word" aria-hidden="true">' + w.split('').map(function (c) {
        return '<span class="char">' + c + '</span>';
      }).join('') + '</span>';
    }).join(' ');
  });

  /* ---------- Opening curtain + hero ---------- */
  var curtain = $('.curtain');
  var heroTitle = $('.hero__title');
  var rule = $('.hero__rule path');

  function finishIntro() {
    document.body.classList.remove('is-loading');
    if (curtain) curtain.style.display = 'none';
  }

  if (!hasGSAP || reduce) {
    finishIntro();
    $$('.hero__kicker, .hero__lede, .hero__actions').forEach(function (e) { e.style.opacity = 1; });
  } else {
    var len = rule.getTotalLength();
    gsap.set(rule, { strokeDasharray: len, strokeDashoffset: len });
    gsap.set(heroTitle.querySelectorAll('.char'), { opacity: 0, y: 18 });
    gsap.set(heroTitle, { letterSpacing: '.22em' });

    var tl = gsap.timeline({ defaults: { ease: 'power2.out' }, onComplete: function () { document.body.classList.remove('is-loading'); } });
    tl.to('.curtain__crest', { opacity: 1, duration: 1.2 })
      .to('.curtain__name', { opacity: 1, duration: 1.1 }, '-=.7')
      .to('.curtain__est', { opacity: 1, duration: 1 }, '-=.6')
      .to('.curtain__inner', { opacity: 0, y: -14, duration: .9, ease: 'power1.in' }, '+=.5')
      .to(curtain, { yPercent: -100, duration: 1.8, ease: 'power3.inOut' }, '-=.2')
      .from('.hero__video', { scale: 1.2, duration: 3.6, ease: 'power2.out' }, '<')
      .set(curtain, { display: 'none' })
      .to('.hero__kicker', { opacity: 1, duration: 1.4 }, '-=1.6')
      .to(heroTitle.querySelectorAll('.char'), { opacity: 1, y: 0, duration: 1.6, stagger: .035, ease: 'power3.out' }, '-=1.3')
      .to(heroTitle, { letterSpacing: '.005em', duration: 2.6, ease: 'power3.out' }, '<')
      .to(rule, { strokeDashoffset: 0, duration: 2.4, ease: 'power2.inOut' }, '-=1.4')
      .to('.hero__lede', { opacity: 1, y: 0, duration: 1.4 }, '-=1.6')
      .to('.hero__actions', { opacity: 1, duration: 1.4 }, '-=1.1');

    // Gentle hero parallax
    gsap.to('.hero__video', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero__content', { yPercent: -18, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }

  /* ---------- Header state ---------- */
  var header = $('.header');
  function onScroll() { header.classList.toggle('is-solid', window.scrollY > 80); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var menuBtn = $('.header__menu'), mnav = $('.mnav');
  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    document.body.classList.toggle('no-scroll', open);
    mnav.classList.toggle('is-open', open);
    mnav.setAttribute('aria-hidden', String(!open));
    menuBtn.setAttribute('aria-expanded', String(open));
  }
  menuBtn.addEventListener('click', function () { setMenu(!mnav.classList.contains('is-open')); });
  $$('.mnav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  /* ---------- Reveals ---------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: .05 });
  $$('.img-reveal, .reveal').forEach(function (el) { io.observe(el); });

  if (hasGSAP && !reduce) {
    // Room titles: letters ease out of wide tracking
    $$('.room-head__title').forEach(function (t) {
      var chars = t.querySelectorAll('.char');
      gsap.set(chars, { opacity: 0, y: 14 });
      gsap.set(t, { letterSpacing: '.32em' });
      ScrollTrigger.create({
        trigger: t, start: 'top 85%', once: true,
        onEnter: function () {
          gsap.to(chars, { opacity: 1, y: 0, duration: 1.4, stagger: .045, ease: 'power3.out' });
          gsap.to(t, { letterSpacing: '.04em', duration: 2.4, ease: 'power3.out' });
        }
      });
      var head = t.closest('.room-head');
      gsap.from(head.querySelectorAll('.room-head__no, .room-head__lede, .room-head__ivy'), {
        opacity: 0, y: 14, duration: 1.6, stagger: .2, ease: 'power2.out',
        scrollTrigger: { trigger: head, start: 'top 85%' }
      });
    });

    // Court lines draw themselves
    $$('.court-rule path.draw').forEach(function (p) {
      var l = p.getTotalLength ? p.getTotalLength() : 3000;
      gsap.set(p, { strokeDasharray: l, strokeDashoffset: l });
      gsap.to(p, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: p.closest('.court-rule'), start: 'top 92%', end: 'top 45%', scrub: 1.2 } });
    });

    // Botanicals draw in
    $$('.botanical').forEach(function (b) {
      if (b.closest('.cart')) return;
      gsap.from(b, { opacity: 0, y: 20, duration: 2.2, ease: 'power2.out', scrollTrigger: { trigger: b, start: 'top 90%' } });
    });

    // Subtle parallax
    $$('.parallax img').forEach(function (img) {
      gsap.fromTo(img, { yPercent: -8 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    $$('.product--offset').forEach(function (p) {
      gsap.fromTo(p, { y: 40 }, { y: -20, ease: 'none', scrollTrigger: { trigger: p, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    gsap.fromTo('.interlude__straw', { y: 60 }, { y: -60, ease: 'none', scrollTrigger: { trigger: '.interlude', start: 'top bottom', end: 'bottom top', scrub: true } });
  }

  /* ---------- The Pavilion: page-turning lookbook ---------- */
  var tpl = $('#spreads');
  var spreads = $$('[data-spread]', tpl.content).map(function (s) {
    var pages = s.querySelectorAll('.pg');
    return { name: s.getAttribute('data-spread'), l: pages[0].outerHTML, r: pages[1].outerHTML };
  });
  var pageL = $('[data-page="l"]'), pageR = $('[data-page="r"]');
  var folio = $('[data-folio]');
  var prevBtn = $('[data-turn="-1"]'), nextBtn = $('[data-turn="1"]');
  var cur = 0, turning = false;

  function paint(i) {
    pageL.innerHTML = spreads[i].l;
    pageR.innerHTML = spreads[i].r;
    folio.textContent = spreads[i].name;
    prevBtn.disabled = i === 0;
    nextBtn.disabled = i === spreads.length - 1;
  }
  paint(0);

  function turn(dir) {
    var next = cur + dir;
    if (turning || next < 0 || next >= spreads.length) return;
    if (!hasGSAP || reduce) { cur = next; paint(cur); return; }
    turning = true;
    var mobile = window.matchMedia('(max-width: 900px)').matches;
    var out = dir > 0 ? pageR : pageL;
    var inn = dir > 0 ? pageL : pageR;
    var prop = mobile ? 'rotateX' : 'rotateY';
    var a = {}; a[prop] = mobile ? (dir > 0 ? 90 : -90) : (dir > 0 ? -90 : 90);
    var b = {}; b[prop] = mobile ? (dir > 0 ? -90 : 90) : (dir > 0 ? 90 : -90);
    var z = {}; z[prop] = 0;

    gsap.timeline({ onComplete: function () { turning = false; gsap.set([pageL, pageR], { clearProps: 'transform,filter' }); } })
      .to(out, Object.assign({ duration: .95, ease: 'power2.in', filter: 'brightness(.82)' }, a))
      .to(inn, { opacity: .25, duration: .95, ease: 'power2.in' }, 0)
      .add(function () { cur = next; paint(cur); })
      .set(inn, Object.assign({ opacity: 1, filter: 'brightness(.82)' }, b))
      .set(out, Object.assign({ filter: 'none' }, z))
      .from(out, { opacity: .3, duration: 1, ease: 'power2.out' })
      .to(inn, Object.assign({ duration: 1.05, ease: 'power2.out', filter: 'brightness(1)' }, z), '<');
  }
  prevBtn.addEventListener('click', function () { turn(-1); });
  nextBtn.addEventListener('click', function () { turn(1); });
  $('[data-book]').addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') turn(1);
    if (e.key === 'ArrowLeft') turn(-1);
  });
  $('[data-book]').setAttribute('tabindex', '0');
  // swipe on touch
  var sx = null;
  $('[data-book]').addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  $('[data-book]').addEventListener('touchend', function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) turn(dx < 0 ? 1 : -1);
    sx = null;
  });

  /* ---------- Catalogue ---------- */
  var CATALOGUE = {
    'polo-ladies': { name: "The Ladies' Club Polo", desc: 'Ivory · Egyptian cotton piqué', price: 145, img: 'assets/whites-polo-her.jpg' },
    'skirt': { name: 'The Pleated Court Skirt', desc: 'Ivy · wool tropical', price: 225, img: 'assets/whites-skirt.jpg' },
    'cricket': { name: 'The Cricket-Knit Jumper', desc: 'Parchment · cabled merino', price: 395, img: 'assets/whites-cricket.jpg' },
    'polo-gents': { name: "The Gentlemen's Tipped Polo", desc: 'Ivory · Sea Island cotton', price: 155, img: 'assets/whites-polo-him.jpg' },
    'racket': { name: 'The Ash Heritage Racket', desc: 'Laminated ash · canvas press', price: 320, img: 'assets/racket-face.jpg' },
    'gut': { name: 'Natural Gut, 16 Gauge', desc: 'Strung by hand', price: 48, img: 'assets/racket-strings.jpg' },
    'grip': { name: 'The Calf-Leather Grip', desc: 'Vegetable-tanned, Somerset', price: 36, img: '' },
    'socks': { name: 'Cable Court Socks', desc: 'Sea Island cotton · ivy stripe', price: 28, img: 'assets/court-line.jpg' },
    'square': { name: 'Linen Pocket Square', desc: 'Hand-rolled edges', price: 45, img: 'assets/atelier-linen.jpg' },
    'cashmere': { name: 'The Cashmere Cardigan', desc: 'For the walk home', price: 495, img: 'assets/atelier-cable.jpg' }
  };
  // what pairs with what
  var PAIRS = {
    'polo-ladies': ['skirt', 'socks', 'cashmere'],
    'skirt': ['polo-ladies', 'cashmere', 'socks'],
    'cricket': ['polo-gents', 'square', 'socks'],
    'polo-gents': ['cricket', 'socks', 'square'],
    'racket': ['gut', 'grip', 'socks'],
    'gut': ['grip', 'racket', 'socks'],
    'grip': ['gut', 'racket', 'socks']
  };
  var DEFAULT_UPS = ['socks', 'gut', 'square'];
  var FREE_AT = 250, WRAP = 8;

  var state = { items: [], wrap: false };
  try { var saved = JSON.parse(localStorage.getItem('fh-bag') || 'null'); if (saved && saved.items) state = saved; } catch (e) {}
  function save() { try { localStorage.setItem('fh-bag', JSON.stringify(state)); } catch (e) {} }

  var cart = $('.cart'), scrim = $('.scrim');
  var list = $('.cart__items'), upList = $('.upsell__list');
  var countEl = $('.bag-btn__count'), subEl = $('.cart__sub'), shipMsg = $('.cart__ship-msg'), fill = $('.cart__court-fill'), delEl = $('.cart__del');
  var wrapBox = $('.wrapopt__box');
  var lastFocus = null;

  function money(n) { return '£' + n.toLocaleString('en-GB'); }
  function find(id) { return state.items.filter(function (i) { return i.id === id; })[0]; }

  function add(id, silent) {
    var it = find(id);
    if (it) it.qty++; else state.items.push({ id: id, qty: 1 });
    save(); render();
    var bb = $('.bag-btn'); bb.classList.remove('bump'); void bb.offsetWidth; bb.classList.add('bump');
    if (!silent) openCart();
  }
  function setQty(id, q) {
    var it = find(id); if (!it) return;
    it.qty = q;
    if (it.qty <= 0) state.items = state.items.filter(function (i) { return i.id !== id; });
    save(); render();
  }

  function imgHTML(p) {
    return p.img ? '<img src="' + p.img + '" alt="" loading="lazy">' : '<div class="slot" style="min-height:0;padding:4px"><span class="label" style="font-size:8px">Image slot</span></div>';
  }

  function render() {
    var count = 0, sub = 0;
    list.innerHTML = state.items.map(function (i) {
      var p = CATALOGUE[i.id]; if (!p) return '';
      count += i.qty; sub += p.price * i.qty;
      return '<li class="ci" data-id="' + i.id + '">' +
        '<div class="ci__img">' + imgHTML(p) + '</div>' +
        '<div><p class="ci__name">' + p.name + '</p><p class="ci__desc">' + p.desc + '</p>' +
        '<div class="qty"><button data-q="-1" aria-label="One fewer">−</button><span>' + i.qty + '</span><button data-q="1" aria-label="One more">+</button></div></div>' +
        '<div class="ci__right"><span class="ci__price">' + money(p.price * i.qty) + '</span><button class="ci__rm" data-rm>Remove</button></div></li>';
    }).join('');
    if (state.wrap && count) sub += WRAP;
    countEl.textContent = count;
    subEl.textContent = money(sub);
    cart.classList.toggle('is-empty', count === 0);
    wrapBox.checked = !!state.wrap;

    var left = FREE_AT - sub;
    if (count === 0) shipMsg.innerHTML = 'Orders over <b>' + money(FREE_AT) + '</b> travel with our compliments.';
    else if (left > 0) shipMsg.innerHTML = 'A further <b>' + money(left) + '</b> and delivery is with our compliments.';
    else shipMsg.innerHTML = 'Delivery is <b>with our compliments</b>. Thank you.';
    delEl.textContent = count && left <= 0 ? 'Complimentary' : 'Calculated at checkout';
    var pct = Math.max(0, Math.min(1, sub / FREE_AT));
    fill.style.strokeDashoffset = String(300 - 300 * pct);

    // upsells
    var inBag = state.items.map(function (i) { return i.id; });
    var pool = [];
    state.items.slice().reverse().forEach(function (i) { (PAIRS[i.id] || []).forEach(function (u) { pool.push(u); }); });
    pool = pool.concat(DEFAULT_UPS, ['cashmere', 'cricket', 'polo-ladies']);
    var ups = [];
    pool.forEach(function (u) { if (ups.length < 3 && inBag.indexOf(u) < 0 && ups.indexOf(u) < 0 && CATALOGUE[u].img) ups.push(u); });
    upList.innerHTML = ups.map(function (u) {
      var p = CATALOGUE[u];
      return '<li class="up"><div class="up__img"><img src="' + p.img + '" alt="" loading="lazy"></div>' +
        '<p class="up__name">' + p.name + '</p><p class="up__price">' + money(p.price) + '</p>' +
        '<button class="up__add" data-up="' + u + '">Add</button></li>';
    }).join('');
    $('.upsell__label').textContent = count ? 'To complete the set' : 'Members are presently choosing';

    $$('[data-add]').forEach(function (b) {
      var on = inBag.indexOf(b.getAttribute('data-add')) > -1;
      b.classList.toggle('is-added', on);
      b.querySelector('span').textContent = on ? 'In your bag' : 'Add to bag';
    });
  }

  function openCart() {
    lastFocus = document.activeElement;
    cart.classList.add('is-open'); scrim.classList.add('is-open');
    cart.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    setTimeout(function () { $('.cart__close').focus(); }, 400);
    if (hasGSAP && !reduce) {
      gsap.fromTo('.ci, .up, .wrapopt', { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 1, stagger: .07, delay: .35, ease: 'power2.out' });
    }
  }
  function closeCart() {
    cart.classList.remove('is-open'); scrim.classList.remove('is-open');
    cart.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    if (lastFocus) lastFocus.focus();
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-add]'); if (t) { add(t.getAttribute('data-add')); return; }
    var u = e.target.closest('[data-up]'); if (u) { add(u.getAttribute('data-up'), true); toast('Added to your bag'); return; }
    if (e.target.closest('.bag-btn')) { openCart(); return; }
    if (e.target.closest('[data-close]')) { closeCart(); return; }
    var q = e.target.closest('[data-q]');
    if (q) { var li = q.closest('.ci'); var it = find(li.getAttribute('data-id')); setQty(it.id, it.qty + Number(q.getAttribute('data-q'))); return; }
    var rm = e.target.closest('[data-rm]');
    if (rm) { setQty(rm.closest('.ci').getAttribute('data-id'), 0); }
  });
  wrapBox.addEventListener('change', function () { state.wrap = wrapBox.checked; save(); render(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (cart.classList.contains('is-open')) closeCart(); if (mnav.classList.contains('is-open')) setMenu(false); }
  });
  $('.cart__foot .btn').addEventListener('click', function () { toast('Checkout is not connected in this design preview'); });

  var toastEl = $('.toast'), tt;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add('is-on');
    clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2600);
  }

  render();

  /* ---------- Members' Book ---------- */
  var form = $('.form'), msg = $('.form__msg'), seal = $('.seal');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    ['name', 'email'].forEach(function (n) {
      var inp = form.elements[n];
      var valid = n === 'email' ? /\S+@\S+\.\S+/.test(inp.value) : inp.value.trim().length > 1;
      inp.closest('.field').classList.toggle('is-error', !valid);
      if (!valid) ok = false;
    });
    if (!ok) { msg.textContent = 'Kindly complete your name and correspondence address.'; return; }
    var first = form.elements.name.value.trim().split(/\s+/)[0];
    seal.classList.remove('is-stamped'); void seal.offsetWidth; seal.classList.add('is-stamped');
    msg.textContent = 'Thank you, ' + first + '. Your name has been entered in the book, and a card will follow by post.';
    form.querySelector('.btn span').textContent = 'Signed & sealed';
    form.querySelector('.btn').disabled = true;
  });
})();
