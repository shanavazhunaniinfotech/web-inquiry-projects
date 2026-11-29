/* =========================================================
   ENA CLUB — interactions
   GSAP + ScrollTrigger + Lenis, side cart with upsells,
   booking widget, cursor, reveals.
   ========================================================= */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var fmt = function (n) { return 'AED ' + n.toLocaleString('en-US'); };

  if (!hasGsap) document.documentElement.classList.add('no-gsap');
  if (hasGsap) gsap.registerPlugin(ScrollTrigger);

  /* ---------- Storage (safe) ---------- */
  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- Smooth scroll ---------- */
  var lenis = null;
  if (!reduce && typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.15, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }, smoothWheel: true });
    if (hasGsap) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
    } else {
      var raf = function (t) { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }
  function scrollToEl(target) {
    var el = typeof target === 'string' ? $(target) : target;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -10, duration: 1.4 });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var href = a.getAttribute('href');
    if (a.hasAttribute('data-soon')) { e.preventDefault(); toast('That page arrives in the next phase.'); return; }
    if (href.length < 2) return;
    var el = $(href);
    if (!el) return;
    e.preventDefault();
    closeMenu();
    if (a.hasAttribute('data-close-cart')) closeCart();
    var tab = a.getAttribute('data-book-tab');
    if (tab) setTab(tab);
    scrollToEl(el);
  });

  /* ---------- Toast ---------- */
  var toastEl = $('#toast'), toastT;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2800);
  }

  /* ---------- Preloader + hero intro ---------- */
  function intro() {
    var loader = $('#loader');
    var done = function () {
      document.body.classList.remove('is-loading');
      if (loader) loader.style.display = 'none';
      if (lenis) lenis.start();
    };
    if (!hasGsap || reduce) { done(); return; }
    if (lenis) lenis.stop();
    var counter = { v: 0 };
    var tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.to('.loader__mask', { y: 0, duration: 1.1 })
      .to('.loader__base span', { y: 0, duration: 1 }, '-=.7')
      .to(counter, { v: 100, duration: 1.4, ease: 'power2.inOut', onUpdate: function () {
        $('#loaderCount').textContent = Math.round(counter.v);
        $('#loaderBar').style.transform = 'scaleX(' + counter.v / 100 + ')';
      } }, 0)
      .to('.loader__inner', { y: -40, opacity: 0, duration: .6, ease: 'power3.in' }, '+=.1')
      .to(loader, { yPercent: -100, duration: 1, ease: 'expo.inOut', onComplete: done }, '-=.2')
      .fromTo('.hero__img', { scale: 1.35 }, { scale: 1.15, duration: 2.2, ease: 'expo.out' }, '-=.8')
      .fromTo('[data-hero-panel]', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.3, ease: 'expo.inOut' }, '-=2')
      .from('.hero__title .line > span', { yPercent: 110, duration: 1.2, stagger: .1 }, '-=.7')
      .from('[data-hero-fade]', { y: 24, opacity: 0, duration: 1, stagger: .08 }, '-=.9')
      .from('.pillar', { y: 30, opacity: 0, duration: .9, stagger: .07 }, '-=.9')
      .from('.hdr', { yPercent: -100, duration: 1, clearProps: 'transform' }, '-=1');
  }
  if (document.readyState === 'complete') intro();
  else window.addEventListener('load', intro);
  // safety: never leave loader stuck
  setTimeout(function () { if (document.body.classList.contains('is-loading')) { document.body.classList.remove('is-loading'); var l = $('#loader'); if (l) l.style.display = 'none'; if (lenis) lenis.start(); } }, 6000);

  /* ---------- Open / closed status (Dubai time) ---------- */
  (function () {
    var now = new Date();
    var dubai = new Date(now.getTime() + (now.getTimezoneOffset() + 240) * 60000);
    var h = dubai.getHours() + dubai.getMinutes() / 60;
    var open = h >= 6 && h < 23;
    $('#openState').textContent = open ? 'Open now' : 'Closed now · opens 06:00';
    if (!open) $('.pulse').classList.add('is-closed');
    var next = Math.max(7, Math.ceil(h + 0.5));
    if (next > 21) next = 7;
    $('#nextSlot').textContent = (next < 10 ? '0' : '') + next + ':30';
  })();

  /* ---------- Header behaviour ---------- */
  var hdr = $('#hdr'), lastY = 0, mbar = $('#mbar');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    hdr.classList.toggle('is-solid', y > window.innerHeight * 0.75);
    var hide = y > lastY && y > window.innerHeight && !document.body.classList.contains('menu-open');
    hdr.classList.toggle('is-hidden', hide);
    mbar.classList.toggle('is-on', y > window.innerHeight * 0.6);
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // active nav link
  var navLinks = $$('.nav__link');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (l) { l.classList.toggle('is-active', l.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['play', 'move', 'recover', 'food', 'private'].forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* ---------- Mobile menu ---------- */
  var burger = $('#burger');
  function closeMenu() {
    document.body.classList.remove('menu-open');
    burger.setAttribute('aria-expanded', 'false');
    $('#mmenu').setAttribute('aria-hidden', 'true');
    if (lenis && !document.body.classList.contains('cart-open')) lenis.start();
  }
  burger.addEventListener('click', function () {
    var open = !document.body.classList.contains('menu-open');
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    $('#mmenu').setAttribute('aria-hidden', String(!open));
    if (lenis) open ? lenis.stop() : lenis.start();
  });

  /* ---------- Cursor ---------- */
  if (fine && !reduce) {
    var cur = $('.cursor'), dot = $('.cursor__dot'), ring = $('.cursor__ring');
    var mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    window.addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; dot.style.transform = 'translate(' + mx + 'px,' + my + 'px)'; });
    (function loop() { rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16; ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)'; requestAnimationFrame(loop); })();
    document.addEventListener('mouseover', function (e) {
      var v = e.target.closest('.moment, .person, .post, .manifesto__fig, .scard__media');
      var l = e.target.closest('a, button, summary, input, label');
      cur.classList.toggle('is-view', !!v && !l);
      cur.classList.toggle('is-link', !!l);
    });
  }

  /* ---------- Magnetic buttons ---------- */
  if (fine && !reduce) {
    $$('.magnetic').forEach(function (b) {
      b.addEventListener('mousemove', function (e) {
        var r = b.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * 0.25, y = (e.clientY - r.top - r.height / 2) * 0.35;
        b.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      });
      b.addEventListener('mouseleave', function () { b.style.transition = 'transform .6s cubic-bezier(.22,1,.36,1)'; b.style.transform = ''; setTimeout(function () { b.style.transition = ''; }, 600); });
    });
  }

  /* ---------- Hero mouse parallax ---------- */
  if (fine && !reduce) {
    var himg = $('.hero__img');
    $('#hero').addEventListener('mousemove', function (e) {
      var x = (e.clientX / innerWidth - 0.5) * -24, y = (e.clientY / innerHeight - 0.5) * -16;
      himg.style.translate = x + 'px ' + y + 'px';
    });
  }

  /* =========================================================
     SCROLL ANIMATIONS
     ========================================================= */
  function splitHeading(el) {
    var html = el.innerHTML.split(/<br\s*\/?>/i);
    el.innerHTML = html.map(function (part) {
      var words = part.trim().split(/\s+/);
      return '<span class="split-line">' + words.map(function (w) { return '<span>' + w + '</span>'; }).join(' ') + '</span>';
    }).join('');
  }

  if (hasGsap && !reduce) {
    // headings: word lines slide up
    $$('[data-split]').forEach(function (el) {
      splitHeading(el);
      gsap.from(el.querySelectorAll('.split-line > span'), {
        yPercent: 115, rotate: 4, duration: 1.2, ease: 'expo.out', stagger: 0.04,
        scrollTrigger: { trigger: el, start: 'top 85%' }
      });
    });

    // generic reveals
    $$('[data-reveal]').forEach(function (el) {
      gsap.from(el, { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
    });

    // manifesto: word-by-word ink
    var mt = $('[data-words]');
    if (mt) {
      mt.innerHTML = mt.textContent.trim().split(/\s+/).map(function (w) { return '<span class="w">' + w + '</span>'; }).join(' ');
      gsap.to(mt.querySelectorAll('.w'), {
        opacity: 1, stagger: 0.05, ease: 'none',
        scrollTrigger: { trigger: mt, start: 'top 80%', end: 'bottom 45%', scrub: true }
      });
    }

    // counters
    $$('[data-count]').forEach(function (el) {
      var o = { v: 0 }, end = +el.getAttribute('data-count');
      gsap.to(o, { v: end, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: function () { el.textContent = Math.round(o.v); } });
    });

    // image parallax
    $$('[data-parallax]').forEach(function (img) {
      gsap.fromTo(img, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: img.closest('[data-parallax-wrap]') || img, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    // hero image drifts on scroll
    gsap.to('.hero__media', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });

    var mm = gsap.matchMedia();

    // stacking cards scale back as the next one arrives
    mm.add('(min-width: 981px)', function () {
      var cards = $$('.scard');
      cards.forEach(function (card, i) {
        if (i === cards.length - 1) return;
        gsap.to(card, {
          scale: 0.92, filter: 'brightness(.7)', ease: 'none',
          scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top ' + (76 + 20) + 'px', scrub: true }
        });
      });
      cards.forEach(function (card) {
        var img = card.querySelectorAll('.scard__media img');
        gsap.fromTo(img, { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'top top', scrub: true } });
      });
    });

    // horizontal "day at ENA"
    mm.add('(min-width: 981px)', function () {
      var track = $('#dayTrack'), pin = $('.day__pin');
      var clock = $('#dayClock'), prog = $('#dayProg');
      var moments = $$('.moment');
      var dist = function () { return track.scrollWidth - window.innerWidth; };
      var tween = gsap.to(track, {
        x: function () { return -dist(); }, ease: 'none',
        scrollTrigger: {
          trigger: '#day', start: 'top top', end: function () { return '+=' + dist(); },
          pin: pin, scrub: 1, invalidateOnRefresh: true,
          onUpdate: function (self) {
            prog.style.transform = 'scaleX(' + self.progress + ')';
            var idx = Math.min(moments.length - 1, Math.floor(self.progress * (moments.length + 0.6)));
            clock.textContent = moments[Math.max(0, idx)].getAttribute('data-time');
          }
        }
      });
      moments.forEach(function (m) {
        gsap.fromTo(m.querySelector('img'), { scale: 1.25 }, { scale: 1.02, ease: 'none', scrollTrigger: { trigger: m, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
      });
    });

    // footer logo rise
    gsap.from('.ftr__logo span', { yPercent: 40, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.ftr__logo', start: 'top 95%' } });

    window.addEventListener('load', function () { ScrollTrigger.refresh(); });
  } else {
    $$('[data-count]').forEach(function (el) { el.textContent = el.getAttribute('data-count'); });
  }

  /* ---------- Places: floating image follows cursor ---------- */
  (function () {
    var list = $('#plist'), fl = $('#pfloat');
    if (!list || !fine || reduce) return;
    var fimg = fl.querySelector('img'), x = 0, y = 0, cx = 0, cy = 0, on = false, raf;
    function loop() {
      cx += (x - cx) * 0.14; cy += (y - cy) * 0.14;
      var rot = (x - cx) * 0.05;
      fl.style.transform = 'translate(' + cx + 'px,' + cy + 'px) translate(-50%,-50%) rotate(' + rot + 'deg) scale(' + (on ? 1 : .6) + ')';
      raf = requestAnimationFrame(loop);
    }
    list.addEventListener('mouseenter', function (e) { on = true; x = cx = e.clientX; y = cy = e.clientY; fl.style.opacity = 1; fl.style.transition = 'opacity .4s'; loop(); });
    list.addEventListener('mouseleave', function () { on = false; fl.style.opacity = 0; setTimeout(function () { if (!on) cancelAnimationFrame(raf); }, 400); });
    list.addEventListener('mousemove', function (e) { x = e.clientX + 170; y = e.clientY; });
    $$('.prow', list).forEach(function (r) {
      r.addEventListener('mouseenter', function () {
        var src = r.getAttribute('data-img');
        if (fimg.getAttribute('src') !== src) {
          fimg.src = src;
          if (hasGsap) gsap.fromTo(fimg, { scale: 1.3 }, { scale: 1, duration: .8, ease: 'expo.out' });
        }
      });
    });
  })();

  /* ---------- 3D member card ---------- */
  (function () {
    var wrap = $('#card3dWrap'), card = $('#card3d');
    if (!wrap || reduce) return;
    var shine = card.querySelector('.card3d__shine');
    wrap.addEventListener('mousemove', function (e) {
      var r = wrap.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      card.style.transform = 'rotateY(' + (px - .5) * 26 + 'deg) rotateX(' + (.5 - py) * 20 + 'deg)';
      shine.style.setProperty('--mx', px * 100 + '%'); shine.style.setProperty('--my', py * 100 + '%');
    });
    wrap.addEventListener('mouseleave', function () { card.style.transform = ''; });
    if (hasGsap) gsap.fromTo(card, { rotateY: -30, rotateX: 18, y: 60, opacity: 0 }, { rotateY: -8, rotateX: 6, y: 0, opacity: 1, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: wrap, start: 'top 80%' }, clearProps: 'transform' });
  })();

  /* ---------- FAQ accordion (smooth, one open) ---------- */
  $$('.acc__item').forEach(function (d) {
    var sum = d.querySelector('summary'), body = d.querySelector('.acc__body');
    sum.addEventListener('click', function (e) {
      if (reduce || !hasGsap) return;
      e.preventDefault();
      if (d.open) {
        gsap.to(body, { height: 0, duration: .5, ease: 'expo.inOut', onComplete: function () { d.open = false; body.style.height = ''; ScrollTrigger.refresh(); } });
      } else {
        $$('.acc__item[open]').forEach(function (o) { if (o !== d) { var b = o.querySelector('.acc__body'); gsap.to(b, { height: 0, duration: .5, ease: 'expo.inOut', onComplete: function () { o.open = false; b.style.height = ''; } }); } });
        d.open = true;
        gsap.fromTo(body, { height: 0 }, { height: 'auto', duration: .6, ease: 'expo.out', onComplete: function () { body.style.height = ''; ScrollTrigger.refresh(); } });
      }
    });
  });

  /* =========================================================
     CATALOGUE + SIDE CART
     ========================================================= */
  var P = {
    'day-pass':  { name: 'Day Pass', meta: 'Court hour or class · baths · café credit', price: 350, img: 'images/terrace.jpg', tag: 'Pass' },
    'club':      { name: 'Club Membership', meta: 'Monthly · studio, courts, baths', price: 2900, img: 'images/courts.jpg', tag: 'Membership' },
    'private':   { name: 'ENA PRIVATE Membership', meta: 'Monthly · lounge, concierge, 8 guests', price: 5500, img: 'images/obj-private.jpg', tag: 'Membership' },
    'cup':       { name: 'ENA CAFÉ cup & saucer', meta: 'Stoneware, ivory glaze', price: 120, img: 'images/obj-cafe.jpg', tag: 'Shop' },
    'notebook':  { name: 'ENA TABLE linen notebook', meta: 'Cognac cloth, debossed', price: 95, img: 'images/obj-table.jpg', tag: 'Shop' },
    'gift':      { name: 'ENA PRIVATE gift card', meta: 'AED 500 · courts, spa or table', price: 500, img: 'images/obj-private.jpg', tag: 'Gift' },
    'towel':     { name: 'ENA WELLNESS towel', meta: 'Heavy cotton terry, sand', price: 140, img: 'images/obj-wellness.jpg', tag: 'Shop' },
    'studio-kit':{ name: 'ENA STUDIO mat & bottle', meta: 'Amber mat, insulated bottle', price: 380, img: 'images/obj-studio.jpg', tag: 'Shop' },
    'tote-cap':  { name: 'ENA CLUB tote & cap', meta: 'Natural canvas set', price: 220, img: 'images/obj-club.jpg', tag: 'Shop' },
    'massage':   { name: 'Signature massage · 60 min', meta: 'ENA WELLNESS', price: 550, img: 'images/team-wellness.jpg', tag: 'Treatment' },
    'guest':     { name: 'Guest invitation', meta: 'Bring a friend for the day', price: 200, img: 'images/garden-night.jpg', tag: 'Guest' },
    'breakfast': { name: 'Garden breakfast for two', meta: 'ENA TABLE', price: 180, img: 'images/terrace.jpg', tag: 'Table' },
    'coaching':  { name: 'Private coaching · 60 min', meta: 'Padel or tennis pro', price: 450, img: 'images/team-studio.jpg', tag: 'Courts' }
  };
  var SHOP = ['cup', 'studio-kit', 'towel', 'tote-cap', 'notebook', 'gift'];
  var PERK = 1500;

  var cart = store.get('ena-cart') || [];
  var cartEl = $('#cart'), itemsEl = $('#cartItems'), upEl = $('#upsellRail');

  function save() { store.set('ena-cart', cart); }
  function count() { return cart.reduce(function (s, i) { return s + i.qty; }, 0); }
  function subtotal() { return cart.reduce(function (s, i) { return s + i.qty * i.price; }, 0); }

  function addItem(item) {
    var ex = cart.find(function (i) { return i.id === item.id; });
    if (ex) ex.qty += 1; else cart.push(Object.assign({ qty: 1 }, item));
    save(); render(); openCart();
    $$('.bag-btn__count').forEach(function (c) { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); });
  }
  function addProduct(key) { var p = P[key]; if (p) addItem({ id: key, name: p.name, meta: p.meta, price: p.price, img: p.img }); }

  function upsellKeys() {
    var ids = cart.map(function (i) { return i.id; });
    var has = function (s) { return cart.some(function (i) { return i.id.indexOf(s) === 0; }); };
    var pri = [];
    if (has('bk-court')) pri.push('coaching', 'guest', 'towel', 'studio-kit');
    if (has('bk-class')) pri.push('studio-kit', 'towel', 'breakfast');
    if (has('bk-treatment')) pri.push('towel', 'breakfast', 'gift');
    if (has('bk-table')) pri.push('guest', 'cup', 'gift');
    if (has('club') || has('private') || has('day-pass')) pri.push('guest', 'massage', 'studio-kit', 'tote-cap');
    pri = pri.concat(['massage', 'guest', 'studio-kit', 'gift', 'breakfast', 'towel', 'cup', 'tote-cap']);
    var out = [];
    pri.forEach(function (k) { if (out.indexOf(k) < 0 && ids.indexOf(k) < 0) out.push(k); });
    return out.slice(0, 4);
  }

  function render() {
    var n = count(), sub = subtotal();
    $$('[data-cart-count]').forEach(function (el) { el.textContent = n; });
    cartEl.classList.toggle('is-empty', n === 0);
    itemsEl.innerHTML = cart.map(function (i) {
      return '<li class="citem" data-id="' + i.id + '">' +
        '<img class="citem__img" src="' + i.img + '" alt="">' +
        '<div><p class="citem__name">' + i.name + '</p><p class="citem__meta">' + (i.meta || '') + '</p>' +
        '<div class="citem__qty"><button type="button" data-q="-1" aria-label="Decrease">−</button><span>' + i.qty + '</span><button type="button" data-q="1" aria-label="Increase">+</button></div></div>' +
        '<div class="citem__right"><span class="citem__price">' + (i.price ? fmt(i.price * i.qty) : 'Complimentary') + '</span><button type="button" class="citem__rm">Remove</button></div>' +
        '</li>';
    }).join('');
    upEl.innerHTML = upsellKeys().map(function (k) {
      var p = P[k];
      return '<div class="ucard"><div class="ucard__img"><img src="' + p.img + '" alt="" loading="lazy"><em>' + p.tag + '</em></div>' +
        '<div class="ucard__b"><strong>' + p.name + '</strong><span>' + fmt(p.price) + '</span>' +
        '<button type="button" class="ucard__add" data-up="' + k + '">+ Add</button></div></div>';
    }).join('');
    $('#cartSubtotal').textContent = fmt(sub);
    var left = PERK - sub, perk = $('#perk');
    perk.classList.toggle('is-done', left <= 0);
    $('#perkText').innerHTML = left > 0
      ? 'Add <b>' + fmt(left) + '</b> to unlock a complimentary garden breakfast for two.'
      : '<b>Unlocked:</b> a garden breakfast for two at ENA TABLE, on us.';
    $('#perkBar').style.transform = 'scaleX(' + Math.min(1, sub / PERK) + ')';
  }

  itemsEl.addEventListener('click', function (e) {
    var li = e.target.closest('.citem'); if (!li) return;
    var it = cart.find(function (i) { return i.id === li.getAttribute('data-id'); });
    if (!it) return;
    var q = e.target.closest('[data-q]');
    if (q) {
      it.qty += +q.getAttribute('data-q');
      if (it.qty < 1) { removeLi(li, it); return; }
      save(); render();
    } else if (e.target.closest('.citem__rm')) removeLi(li, it);
  });
  function removeLi(li, it) {
    li.classList.add('is-out');
    setTimeout(function () { cart = cart.filter(function (i) { return i !== it; }); save(); render(); }, 350);
  }
  upEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-up]'); if (!b) return;
    addProduct(b.getAttribute('data-up'));
    toast(P[b.getAttribute('data-up')].name + ' added to your bag');
  });

  function openCart() {
    document.body.classList.add('cart-open');
    cartEl.setAttribute('aria-hidden', 'false');
    if (lenis) lenis.stop();
    setTimeout(function () { $('.cart__close').focus({ preventScroll: true }); }, 400);
  }
  function closeCart() {
    document.body.classList.remove('cart-open');
    cartEl.setAttribute('aria-hidden', 'true');
    if (lenis && !document.body.classList.contains('menu-open')) lenis.start();
  }
  $$('[data-open-cart]').forEach(function (b) { b.addEventListener('click', openCart); });
  $$('[data-close-cart]').forEach(function (b) { if (b.tagName !== 'A') b.addEventListener('click', closeCart); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeCart(); closeMenu(); } });
  $$('[data-add]').forEach(function (b) { b.addEventListener('click', function () { addProduct(b.getAttribute('data-add')); }); });
  $('#checkout').addEventListener('click', function () {
    if (!cart.length) { toast('Your bag is empty — add an activity first.'); return; }
    toast('Secure checkout connects in the next phase of the build.');
  });

  /* ---------- Shop rail ---------- */
  var rail = $('#shopRail');
  rail.innerHTML = SHOP.map(function (k) {
    var p = P[k], parts = p.name.split(' ');
    var name = '<b>' + parts[0] + '</b> ' + parts.slice(1).join(' ');
    return '<article class="prod" data-reveal-prod><div class="prod__img"><img src="' + p.img + '" alt="' + p.name + '" loading="lazy">' +
      '<span class="prod__tag">' + (k === 'gift' ? 'Gift card' : 'Capsule') + '</span>' +
      '<button type="button" class="prod__add" data-add-prod="' + k + '">Add to bag <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button></div>' +
      '<div class="prod__info"><p class="prod__name" style="margin:0">' + name + '<small>' + p.meta + '</small></p><span class="prod__price">' + fmt(p.price) + '</span></div></article>';
  }).join('');
  rail.addEventListener('click', function (e) { var b = e.target.closest('[data-add-prod]'); if (b) addProduct(b.getAttribute('data-add-prod')); });
  var step = function () { var c = rail.querySelector('.prod'); return c ? c.offsetWidth + 24 : 300; };
  $('#shopNext').addEventListener('click', function () { rail.scrollBy({ left: step(), behavior: 'smooth' }); });
  $('#shopPrev').addEventListener('click', function () { rail.scrollBy({ left: -step(), behavior: 'smooth' }); });
  if (hasGsap && !reduce) gsap.from('.prod', { y: 60, opacity: 0, duration: 1.1, stagger: .08, ease: 'expo.out', scrollTrigger: { trigger: rail, start: 'top 85%' } });
  // drag to scroll on desktop
  (function () {
    var down = false, sx = 0, sl = 0, moved = false;
    rail.addEventListener('mousedown', function (e) { down = true; moved = false; sx = e.pageX; sl = rail.scrollLeft; rail.style.scrollSnapType = 'none'; });
    window.addEventListener('mouseup', function () { if (down) { down = false; rail.style.scrollSnapType = ''; } });
    rail.addEventListener('mousemove', function (e) { if (!down) return; var d = e.pageX - sx; if (Math.abs(d) > 4) moved = true; rail.scrollLeft = sl - d; });
    rail.addEventListener('click', function (e) { if (moved) { e.stopPropagation(); e.preventDefault(); } }, true);
  })();

  /* =========================================================
     BOOKING WIDGET
     ========================================================= */
  var ACTS = {
    court: { label: 'Players', per: false, min: 1, max: 4, def: 2, list: [
      { id: 'padel60', name: 'Padel court', d: '60 min', price: 400 },
      { id: 'padel90', name: 'Padel court', d: '90 min', price: 560 },
      { id: 'tennis', name: 'Tennis court', d: '60 min', price: 300 },
      { id: 'pickle', name: 'Pickleball', d: '60 min', price: 220 }] },
    class: { label: 'Guests', per: true, min: 1, max: 4, def: 1, list: [
      { id: 'reformer', name: 'Reformer Pilates', d: '50 min', price: 160 },
      { id: 'yoga', name: 'Yoga flow', d: '60 min', price: 120 },
      { id: 'lagree', name: 'Lagree', d: '45 min', price: 180 },
      { id: 'mobility', name: 'Mobility', d: '45 min', price: 110 }] },
    treatment: { label: 'Guests', per: true, min: 1, max: 2, def: 1, list: [
      { id: 'massage', name: 'Signature massage', d: '60 min', price: 550 },
      { id: 'baths', name: 'Thermal bath circuit', d: '90 min', price: 250 },
      { id: 'recovery', name: 'Recovery ritual', d: '75 min', price: 320 }] },
    table: { label: 'Guests', per: false, min: 1, max: 12, def: 2, list: [
      { id: 'cafe', name: 'ENA CAFÉ', d: 'Breakfast & coffee', price: 0 },
      { id: 'lunch', name: 'ENA TABLE', d: 'Lunch in the garden', price: 0 },
      { id: 'dinner', name: 'ENA TABLE', d: 'Dinner', price: 0 }] }
  };
  var TIMES = {
    court: ['07:00', '08:30', '10:00', '11:30', '13:00', '16:00', '17:30', '19:00', '20:30'],
    class: ['07:00', '08:30', '12:15', '17:30', '18:45', '20:00'],
    treatment: ['09:00', '10:30', '12:00', '14:00', '15:30', '17:00', '18:30', '20:00'],
    table: ['08:00', '09:30', '12:30', '13:30', '19:00', '20:00', '21:00']
  };
  var bk = { tab: 'court', act: 0, date: 0, time: null, guests: 2 };
  var days = (function () {
    var out = [], d = new Date();
    var wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], mo = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    for (var i = 0; i < 10; i++) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i); out.push({ wd: i === 0 ? 'Today' : wd[x.getDay()], n: x.getDate(), label: wd[x.getDay()] + ' ' + x.getDate() + ' ' + mo[x.getMonth()] }); }
    return out;
  })();
  function taken(i) { var h = (bk.date * 7 + i * 13 + bk.act * 5 + bk.tab.length * 3) % 10; return h < 3; }

  function setTab(tab) {
    if (!ACTS[tab]) return;
    bk.tab = tab; bk.act = 0; bk.time = null; bk.guests = ACTS[tab].def;
    $$('.bk__tabs button').forEach(function (b) { var on = b.getAttribute('data-tab') === tab; b.classList.toggle('is-active', on); b.setAttribute('aria-selected', String(on)); });
    renderBk(); moveInk();
  }
  function moveInk() {
    var b = $('.bk__tabs .is-active'), ink = $('#bkInk');
    if (!b) return;
    ink.style.width = b.offsetWidth + 'px'; ink.style.transform = 'translateX(' + b.offsetLeft + 'px)';
  }
  function renderBk() {
    var A = ACTS[bk.tab], a = A.list[bk.act];
    $('#bkActs').innerHTML = A.list.map(function (x, i) { return '<button type="button" class="opt' + (i === bk.act ? ' is-on' : '') + '" data-act="' + i + '">' + x.name + '<small>' + x.d + (x.price ? ' · ' + fmt(x.price) : '') + '</small></button>'; }).join('');
    $('#bkDates').innerHTML = days.map(function (d, i) { return '<button type="button" class="opt opt--date' + (i === bk.date ? ' is-on' : '') + '" data-date="' + i + '"><small>' + d.wd + '</small><b>' + d.n + '</b></button>'; }).join('');
    $('#bkTimes').innerHTML = TIMES[bk.tab].map(function (t, i) { var dis = taken(i); if (dis && bk.time === t) bk.time = null; return '<button type="button" class="opt opt--time' + (t === bk.time ? ' is-on' : '') + '" data-time="' + t + '"' + (dis ? ' disabled aria-disabled="true"' : '') + '>' + t + '</button>'; }).join('');
    $('#bkGuestsLabel').textContent = A.label;
    $('#bkGuests').textContent = bk.guests;
    var total = a.price * (A.per ? bk.guests : 1);
    $('#bkTotal').textContent = total ? fmt(total) : 'Complimentary';
    $('#bkSummary').textContent = a.name + ' · ' + a.d + ' — ' + days[bk.date].label + (bk.time ? ' at ' + bk.time : ' · choose a time') + ' · ' + bk.guests + ' ' + A.label.toLowerCase();
    $('#bkAdd span').textContent = bk.tab === 'table' ? 'Reserve table' : 'Add to bag';
  }
  $('#bk').addEventListener('click', function (e) {
    var t;
    if ((t = e.target.closest('[data-tab]'))) setTab(t.getAttribute('data-tab'));
    else if ((t = e.target.closest('[data-act]'))) { bk.act = +t.getAttribute('data-act'); renderBk(); }
    else if ((t = e.target.closest('[data-date]'))) { bk.date = +t.getAttribute('data-date'); renderBk(); }
    else if ((t = e.target.closest('[data-time]')) && !t.disabled) { bk.time = t.getAttribute('data-time'); renderBk(); }
    else if ((t = e.target.closest('[data-step]'))) { var A = ACTS[bk.tab]; bk.guests = Math.min(A.max, Math.max(A.min, bk.guests + +t.getAttribute('data-step'))); renderBk(); }
  });
  $('#bkAdd').addEventListener('click', function () {
    if (!bk.time) {
      toast('Choose a time to continue.');
      var tEl = $('#bkTimes');
      if (hasGsap) gsap.fromTo(tEl, { x: -8 }, { x: 0, duration: .5, ease: 'elastic.out(1,.3)' });
      return;
    }
    var A = ACTS[bk.tab], a = A.list[bk.act];
    var price = a.price * (A.per ? bk.guests : 1);
    addItem({
      id: 'bk-' + bk.tab + '-' + a.id + '-' + bk.date + '-' + bk.time,
      name: a.name + ' · ' + a.d,
      meta: days[bk.date].label + ' · ' + bk.time + ' · ' + bk.guests + ' ' + A.label.toLowerCase(),
      price: price,
      img: { court: 'images/courts.jpg', class: 'images/obj-studio.jpg', treatment: 'images/obj-wellness.jpg', table: bk.act === 0 ? 'images/obj-cafe.jpg' : 'images/garden-night.jpg' }[bk.tab]
    });
  });
  window.addEventListener('resize', moveInk);

  /* ---------- Newsletter ---------- */
  $('#newsForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var v = $('#newsEmail').value.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) { toast('Please enter a valid email address.'); return; }
    $('#newsEmail').value = '';
    toast('Welcome to the garden. See you soon.');
  });

  /* ---------- Init ---------- */
  setTab('court');
  render();
  requestAnimationFrame(moveInk);
})();
