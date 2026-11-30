(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Header ---------- */
  var header = $('.header');
  var stickyCta = $('.sticky-cta');
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 40 || header.classList.contains('menu-open'));
    if (stickyCta) stickyCta.classList.toggle('show', y > window.innerHeight * 0.8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var burger = $('.burger');
  var mobileNav = $('.mobile-nav');
  function setMenu(open) {
    header.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    mobileNav.hidden = !open;
    onScroll();
  }
  burger.addEventListener('click', function () { setMenu(mobileNav.hidden); });
  $$('a', mobileNav).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  /* ---------- Reveal on scroll ---------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  $$('.reveal, .nutri__chart').forEach(function (el, i) {
    el.style.transitionDelay = ((i % 4) * 80) + 'ms';
    io.observe(el);
  });

  /* ---------- Count-up stats ---------- */
  var countIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target, end = +el.dataset.count, pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
      var start = null;
      function tick(t) {
        if (!start) start = t;
        var p = Math.min((t - start) / 1400, 1), eased = 1 - Math.pow(1 - p, 3);
        el.textContent = pre + Math.round(end * eased) + suf;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      countIO.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach(function (el) { countIO.observe(el); });

  /* ---------- Capacity planner ---------- */
  var range = $('#lbs');
  if (range) {
    var LBS_PER_TRAY = 17.5, TRAYS_PER_CYCLE = 24 * 40, CYCLES_PER_DAY = 3;
    var update = function () {
      var lbs = +range.value;
      var trays = Math.ceil(lbs / LBS_PER_TRAY);
      var cycles = Math.max(1, Math.ceil(trays / TRAYS_PER_CYCLE));
      var days = Math.ceil(cycles / CYCLES_PER_DAY);
      $('#lbsOut').textContent = lbs.toLocaleString() + ' lbs';
      $('#rTrays').textContent = trays.toLocaleString();
      $('#rCycles').textContent = cycles;
      $('#rReady').textContent = days <= 1 ? 'Next day' : 'In ' + (days) + ' days';
      range.style.setProperty('--p', ((lbs - range.min) / (range.max - range.min) * 100) + '%');
    };
    range.addEventListener('input', update);
    update();
  }

  /* ---------- Draggable produce rail ---------- */
  var rail = $('.produce__rail');
  if (rail) {
    var down = false, sx = 0, sl = 0;
    rail.addEventListener('mousedown', function (e) { down = true; sx = e.pageX; sl = rail.scrollLeft; rail.style.scrollSnapType = 'none'; });
    window.addEventListener('mouseup', function () { down = false; rail.style.scrollSnapType = ''; });
    rail.addEventListener('mousemove', function (e) { if (down) { e.preventDefault(); rail.scrollLeft = sl - (e.pageX - sx); } });
  }

  /* ---------- Quote builder (side cart) ---------- */
  var SERVICES = {
    dehydration: { name: 'Commercial air-drying', note: 'Dried to your exact moisture spec', img: 'images/facility-tunnel.jpg', pairs: ['vacuum', 'milling', 'slicing'] },
    slicing:     { name: 'Slicing & prep', note: 'Uniform cuts for even drying', img: 'images/tomatoes.jpg', pairs: ['dehydration', 'seasoning'] },
    milling:     { name: 'Milling & powdering', note: 'Coarse flakes to fine powder', img: 'images/onions.jpg', pairs: ['retail', 'vacuum'] },
    seasoning:   { name: 'Seasoning', note: 'Your blend, applied in-house', img: 'images/apples.jpg', pairs: ['retail', 'slicing'] },
    frozen:      { name: 'Frozen-to-dry', note: 'No thawing, out of cold storage', img: 'images/blueberries.jpg', pairs: ['dehydration', 'vacuum'] },
    vacuum:      { name: 'Vacuum-sealed packaging', note: 'Air-tight, sealed on site', img: 'images/facility-trays.jpg', pairs: ['pallet', 'retail'] },
    retail:      { name: 'Retail bagging & labeling', note: 'Weighed, bagged & labeled', img: 'images/currants.jpg', pairs: ['pallet', 'vacuum'] },
    pallet:      { name: 'Boxing & palletizing', note: 'Wrapped and ready to ship', img: 'images/facility-dryer.jpg', pairs: ['retail', 'vacuum'] }
  };
  var ORDER = Object.keys(SERVICES);
  var GOAL = 3;
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem('ecd-quote') || '[]').filter(function (k) { return SERVICES[k]; }); } catch (e) { cart = []; }

  var itemsEl = $('#cartItems'), emptyEl = $('#cartEmpty'), upsellEl = $('#upsellList'), upsellWrap = $('#cartUpsell');
  var toastEl = $('.toast'), toastTimer;

  function save() { try { localStorage.setItem('ecd-quote', JSON.stringify(cart)); } catch (e) {} }
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2200);
  }
  function openCart() { document.body.classList.add('cart-open'); $('.cart').setAttribute('aria-hidden', 'false'); }
  function closeCart() { document.body.classList.remove('cart-open'); $('.cart').setAttribute('aria-hidden', 'true'); }

  function upsells() {
    var picks = [];
    cart.forEach(function (k) { SERVICES[k].pairs.forEach(function (p) { if (cart.indexOf(p) < 0 && picks.indexOf(p) < 0) picks.push(p); }); });
    if (!cart.length) picks = ['dehydration', 'milling'];
    ORDER.forEach(function (k) { if (picks.length < 2 && cart.indexOf(k) < 0 && picks.indexOf(k) < 0) picks.push(k); });
    return picks.slice(0, 2);
  }

  function render() {
    $$('[data-cart-count]').forEach(function (el) { el.textContent = cart.length; });
    itemsEl.innerHTML = cart.map(function (k) {
      var s = SERVICES[k];
      return '<li class="cart-item"><img src="' + s.img + '" alt=""><div><b>' + s.name + '</b><span>' + s.note + '</span></div>' +
        '<button data-remove="' + k + '" aria-label="Remove ' + s.name + '">✕</button></li>';
    }).join('');
    emptyEl.hidden = cart.length > 0;

    var ups = upsells();
    upsellWrap.hidden = ups.length === 0;
    $('.cart__upsell-title').textContent = cart.length ? 'Often added together' : 'Most requested';
    upsellEl.innerHTML = ups.map(function (k) {
      var s = SERVICES[k];
      return '<div class="upsell__card"><img src="' + s.img + '" alt=""><div><b>' + s.name + '</b><span>' + s.note + '</span>' +
        '<button data-add="' + k + '">+ Add</button></div></div>';
    }).join('');

    var left = Math.max(0, GOAL - cart.length);
    $('#progressText').innerHTML = left
      ? 'Add <b>' + left + ' more</b> service' + (left > 1 ? 's' : '') + ' for a complete <b>seed-to-sale plan</b>'
      : '✓ You’ve built a complete <b>seed-to-sale plan</b>';
    $('#progressFill').style.width = Math.min(100, cart.length / GOAL * 100) + '%';

    $$('[data-add]').forEach(function (b) {
      if (b.closest('.cart')) return;
      var added = cart.indexOf(b.dataset.add) > -1;
      b.classList.toggle('is-added', added);
      if (b.classList.contains('svc__add')) b.textContent = added ? '✓ Added' : '+ Add';
      else if (b.closest('.svc--hero')) b.textContent = added ? '✓ Added to quote' : '+ Add to quote';
    });

    var field = $('#servicesField');
    if (field && cart.length) field.value = cart.map(function (k) { return SERVICES[k].name; }).join(', ');
    save();
  }

  function add(key, openAfter) {
    if (cart.indexOf(key) < 0) {
      cart.push(key);
      toast('✓ ' + SERVICES[key].name + ' added to your quote');
      $$('.quote-btn__count').forEach(function (c) { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); });
    }
    render();
    if (openAfter) openCart();
  }

  document.addEventListener('click', function (e) {
    var addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      var inCart = !!addBtn.closest('.cart');
      add(addBtn.dataset.add, inCart || addBtn.hasAttribute('data-open-after') || addBtn.closest('.svc--hero'));
      return;
    }
    var rm = e.target.closest('[data-remove]');
    if (rm) { cart = cart.filter(function (k) { return k !== rm.dataset.remove; }); render(); return; }
    if (e.target.closest('[data-open-cart]')) { openCart(); return; }
    if (e.target.closest('[data-close-cart]')) closeCart();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeCart(); });

  $('#cartSubmit').addEventListener('click', function () {
    closeCart();
    var msg = $('#contactForm textarea');
    if (msg && !msg.value) msg.value = 'Estimated weekly volume: ' + $('#cartVol').value + '.';
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    setTimeout(function () { $('#contactForm input[name=first]').focus({ preventScroll: true }); }, 700);
  });

  render();

  /* ---------- Forms (prototype only: no data is sent) ---------- */
  function validate(form) {
    var ok = true;
    $$('[required]', form).forEach(function (f) {
      var bad = !f.value || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value));
      f.closest('.field').classList.toggle('is-error', bad);
      if (bad && ok) { f.focus(); ok = false; }
    });
    return ok;
  }

  $('#heroForm').addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate(this)) return;
    var cf = $('#contactForm');
    cf.email.value = this.email.value;
    cf.product.value = this.product.value;
    var vol = $('input[name=vol]:checked', this).value;
    if (!cf.message.value) cf.message.value = 'Weekly wet volume: ' + vol + '.';
    toast('Great, just a few more details');
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    setTimeout(function () { cf.first.focus({ preventScroll: true }); }, 700);
  });

  $('#contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate(this)) return;
    $('.form-success', this).hidden = false;
    cart = []; render();
  });

  /* ---------- Who we work with: expanding panels ---------- */
  var panels = $$('.panel');
  function activate(p) {
    panels.forEach(function (x) { var on = x === p; x.classList.toggle('is-active', on); x.setAttribute('aria-selected', String(on)); });
  }
  panels.forEach(function (p) {
    p.addEventListener('click', function () { activate(p); });
    p.addEventListener('focus', function () { activate(p); });
    p.addEventListener('mouseenter', function () { if (window.matchMedia('(hover: hover) and (min-width: 901px)').matches) activate(p); });
    p.addEventListener('keydown', function (e) {
      var i = panels.indexOf(p);
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); panels[(i + 1) % panels.length].focus(); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); panels[(i - 1 + panels.length) % panels.length].focus(); }
    });
  });

  /* ---------- Science: fresh vs dried toggle ---------- */
  var meter = $('.sci-meter');
  if (meter) {
    var STATES = {
      fresh: { pct: '~90%', life: 'Days', store: 'Refrigerated', ship: 'Heavy' },
      dried: { pct: '<10%', life: 'Months', store: 'Pantry-stable', ship: 'Up to 90% lighter' }
    };
    var setSci = function (k) {
      meter.dataset.state = k;
      meter.closest('.sci-visual').classList.toggle('is-dried', k === 'dried');
      $$('[data-sci]', meter).forEach(function (b) { b.classList.toggle('is-on', b.dataset.sci === k); });
      $('#sciPct').textContent = STATES[k].pct;
      $('#sciLife').textContent = STATES[k].life;
      $('#sciStore').textContent = STATES[k].store;
      $('#sciShip').textContent = STATES[k].ship;
    };
    $$('[data-sci]', meter).forEach(function (b) { b.addEventListener('click', function () { setSci(b.dataset.sci); auto = false; }); });
    // Auto-play the transformation once when it scrolls into view
    var auto = true;
    new IntersectionObserver(function (en, obs) {
      if (en[0].isIntersecting) { obs.disconnect(); setTimeout(function () { if (auto) setSci('dried'); }, 1200); }
    }, { threshold: 0.6 }).observe(meter);
  }

  /* ---------- Reviews slider: drag, arrows, progress ---------- */
  var track = $('#reviewsTrack');
  if (track) {
    var bar = $('#reviewsBar'), prevB = $('[data-rnav="-1"]'), nextB = $('[data-rnav="1"]');
    var cursor = $('.drag-cursor');
    var syncBar = function () {
      var max = track.scrollWidth - track.clientWidth;
      var ratio = track.clientWidth / track.scrollWidth;
      var p = max > 0 ? track.scrollLeft / max : 0;
      bar.style.width = (ratio * 100) + '%';
      bar.style.transform = 'translateX(' + (p * (1 / ratio - 1) * 100) + '%)';
      prevB.disabled = track.scrollLeft < 5;
      nextB.disabled = track.scrollLeft > max - 5;
    };
    track.addEventListener('scroll', syncBar, { passive: true });
    window.addEventListener('resize', syncBar);
    syncBar();

    var step = function () { var c = $('.rcard', track); return c ? c.offsetWidth + 22 : 400; };
    $$('[data-rnav]').forEach(function (b) {
      b.addEventListener('click', function () { track.scrollBy({ left: step() * +b.dataset.rnav, behavior: 'smooth' }); });
    });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') track.scrollBy({ left: step(), behavior: 'smooth' });
      if (e.key === 'ArrowLeft') track.scrollBy({ left: -step(), behavior: 'smooth' });
    });

    var dragging = false, moved = false, startX = 0, startL = 0, lastX = 0, vel = 0, raf;
    track.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse') return; // touch uses native scrolling
      dragging = true; moved = false; startX = lastX = e.clientX; startL = track.scrollLeft; vel = 0;
      cancelAnimationFrame(raf);
      track.classList.add('is-dragging'); cursor.classList.add('down');
    });
    window.addEventListener('pointermove', function (e) {
      if (cursor) { cursor.style.left = e.clientX + 'px'; cursor.style.top = e.clientY + 'px'; }
      if (!dragging) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      vel = e.clientX - lastX; lastX = e.clientX;
      track.scrollLeft = startL - dx;
    });
    window.addEventListener('pointerup', function () {
      if (!dragging) return;
      dragging = false; cursor.classList.remove('down');
      // momentum, then let scroll-snap settle
      var v = vel * 1.6;
      (function glide() {
        if (Math.abs(v) < 0.6) { track.classList.remove('is-dragging'); return; }
        track.scrollLeft -= v; v *= 0.92; raf = requestAnimationFrame(glide);
      })();
    });
    track.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
    track.addEventListener('mouseenter', function () { cursor.classList.add('show'); });
    track.addEventListener('mouseleave', function () { cursor.classList.remove('show'); });
  }

  /* ---------- All reviews modal ---------- */
  var modal = $('#reviewsModal');
  if (modal && track) {
    $('#rmodalGrid').innerHTML = $$('.rcard', track).map(function (c) { return c.outerHTML; }).join('');
    var openM = function () { modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); document.body.classList.add('modal-open'); setTimeout(function () { $('.cart__close', modal).focus(); }, 300); };
    var closeM = function () { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); document.body.classList.remove('modal-open'); };
    $$('[data-open-reviews]').forEach(function (b) { b.addEventListener('click', openM); });
    $$('[data-close-reviews]', modal).forEach(function (b) { b.addEventListener('click', closeM); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('open')) closeM(); });
  }

  /* ---------- Footer newsletter (prototype) ---------- */
  var news = $('#newsForm');
  if (news) news.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = news.email;
    if (!/^\S+@\S+\.\S+$/.test(f.value)) { f.focus(); news.style.borderColor = '#e5753a'; return; }
    news.classList.add('done'); f.value = '✓ You’re on the list'; f.disabled = true; news.style.borderColor = '';
  });

  $('#year').textContent = new Date().getFullYear();
})();
