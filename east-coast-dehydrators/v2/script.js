(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var IMG = '../images/';

  /* ---------- Header: floating pill, hides on scroll down ---------- */
  var header = $('.header'), stickyCta = $('.sticky-cta'), lastY = 0;
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 30);
    var menuOpen = header.classList.contains('menu-open') || document.body.classList.contains('cart-open');
    header.classList.toggle('is-hidden', !menuOpen && y > 600 && y > lastY + 4);
    if (y < lastY - 4 || y < 600) header.classList.remove('is-hidden');
    lastY = y;
    if (stickyCta) stickyCta.classList.toggle('show', y > window.innerHeight * 0.8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var burger = $('.burger'), mobileNav = $('.mobile-nav');
  function setMenu(open) {
    header.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    mobileNav.hidden = !open;
  }
  burger.addEventListener('click', function () { setMenu(mobileNav.hidden); });
  $$('a', mobileNav).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  /* ---------- Reveal on scroll ---------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  $$('.reveal').forEach(function (el, i) { el.style.transitionDelay = ((i % 4) * 80) + 'ms'; io.observe(el); });

  /* ---------- Count-up ---------- */
  var countIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target, end = +el.dataset.count, start = null;
      (function tick(t) {
        if (!start) start = t;
        var p = Math.min((t - start) / 1400, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      })(performance.now());
      countIO.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach(function (el) { countIO.observe(el); });

  /* ---------- Services: preview image follows hovered row ---------- */
  var preview = $('#svcPreview');
  if (preview) {
    $$('.svc-row[data-img]').forEach(function (row) {
      row.addEventListener('mouseenter', function () {
        var src = row.dataset.img;
        if (preview.getAttribute('src') === src) return;
        preview.classList.add('swap');
        setTimeout(function () { preview.src = src; preview.classList.remove('swap'); }, 220);
      });
    });
  }

  /* ---------- Capacity planner ---------- */
  var range = $('#lbs');
  if (range) {
    var LBS_PER_TRAY = 17.5, TRAYS_PER_CYCLE = 24 * 40, CYCLES_PER_DAY = 3;
    var update = function () {
      var lbs = +range.value, trays = Math.ceil(lbs / LBS_PER_TRAY);
      var cycles = Math.max(1, Math.ceil(trays / TRAYS_PER_CYCLE)), days = Math.ceil(cycles / CYCLES_PER_DAY);
      $('#lbsOut').textContent = lbs.toLocaleString() + ' lbs';
      $('#rTrays').textContent = trays.toLocaleString();
      $('#rCycles').textContent = cycles;
      $('#rReady').textContent = days <= 1 ? 'Next day' : 'In ' + days + ' days';
      range.style.setProperty('--p', ((lbs - range.min) / (range.max - range.min) * 100) + '%');
    };
    range.addEventListener('input', update);
    update();
  }

  /* ---------- Partners tabs ---------- */
  var tabs = $$('.tab'), panes = $$('.pane'), inkBar = $('.tabs__ink');
  function moveInk(t) { inkBar.style.left = t.offsetLeft + 'px'; inkBar.style.width = t.offsetWidth + 'px'; }
  function selectTab(i, focus) {
    tabs.forEach(function (t, k) { var on = k === i; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
    panes.forEach(function (p, k) { p.hidden = k !== i; p.classList.toggle('is-active', k === i); });
    moveInk(tabs[i]);
    tabs[i].scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    if (focus) tabs[i].focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(i); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); selectTab((i + 1) % tabs.length, true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); selectTab((i - 1 + tabs.length) % tabs.length, true); }
    });
  });
  if (tabs.length) {
    var initInk = function () { moveInk($('.tab.is-active')); };
    window.addEventListener('resize', initInk);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(initInk);
    initInk();
  }

  /* ---------- Science: fresh vs dried compare slider ---------- */
  var compare = $('#compare'), meter = $('.meter');
  if (compare && meter) {
    var cr = $('.compare__range', compare);
    var FRESH = { life: 'Days', store: 'Refrigerated', ship: 'Heavy' };
    var DRIED = { life: 'Months', store: 'Pantry-stable', ship: 'Up to 90% lighter' };
    var setPos = function (pos) {
      compare.style.setProperty('--pos', pos + '%');
      cr.value = pos;
      var water = Math.round(Math.min(90, Math.max(10, pos))); // handle right = fresh (~90% water), left = dried (<10%)
      meter.style.setProperty('--water', water);
      $('#sciPct').textContent = water <= 12 ? '<10%' : '~' + water + '%';
      var dried = pos < 50, s = dried ? DRIED : FRESH;
      meter.dataset.state = dried ? 'dried' : 'fresh';
      $('#sciLife').textContent = s.life;
      $('#sciStore').textContent = s.store;
      $('#sciShip').textContent = s.ship;
    };
    var animTo = function (target, ms) {
      var from = +cr.value, t0 = null;
      (function step(t) {
        if (!t0) t0 = t;
        var p = Math.min((t - t0) / ms, 1), e = 1 - Math.pow(1 - p, 3);
        setPos(from + (target - from) * e);
        if (p < 1 && !compare.dataset.touched) requestAnimationFrame(step);
      })(performance.now());
    };
    cr.addEventListener('input', function () { compare.dataset.touched = '1'; setPos(+cr.value); });
    setPos(92);
    new IntersectionObserver(function (en, obs) {
      if (en[0].isIntersecting) { obs.disconnect(); setTimeout(function () { if (!compare.dataset.touched) animTo(8, 1800); }, 700); }
    }, { threshold: 0.5 }).observe(compare);
  }

  /* ---------- Quote builder (side cart) ---------- */
  var SERVICES = {
    dehydration: { name: 'Commercial air-drying', note: 'Dried to your exact moisture spec', img: IMG + 'facility-tunnel.jpg', pairs: ['vacuum', 'milling', 'slicing'] },
    slicing:     { name: 'Slicing & prep', note: 'Uniform cuts for even drying', img: IMG + 'tomatoes.jpg', pairs: ['dehydration', 'seasoning'] },
    milling:     { name: 'Milling & powdering', note: 'Coarse flakes to fine powder', img: IMG + 'onions.jpg', pairs: ['retail', 'vacuum'] },
    seasoning:   { name: 'Seasoning', note: 'Your blend, applied in-house', img: IMG + 'apples.jpg', pairs: ['retail', 'slicing'] },
    frozen:      { name: 'Frozen-to-dry', note: 'No thawing, out of cold storage', img: IMG + 'blueberries.jpg', pairs: ['dehydration', 'vacuum'] },
    vacuum:      { name: 'Vacuum-sealed packaging', note: 'Air-tight, sealed on site', img: IMG + 'facility-trays.jpg', pairs: ['pallet', 'retail'] },
    retail:      { name: 'Retail bagging & labeling', note: 'Weighed, bagged & labeled', img: IMG + 'currants.jpg', pairs: ['pallet', 'vacuum'] },
    pallet:      { name: 'Boxing & palletizing', note: 'Wrapped and ready to ship', img: IMG + 'facility-dryer.jpg', pairs: ['retail', 'vacuum'] }
  };
  var ORDER = Object.keys(SERVICES), GOAL = 3, cart = [];
  try { cart = JSON.parse(localStorage.getItem('ecd-quote-v2') || '[]').filter(function (k) { return SERVICES[k]; }); } catch (e) { cart = []; }

  var itemsEl = $('#cartItems'), emptyEl = $('#cartEmpty'), upsellEl = $('#upsellList'), upsellWrap = $('#cartUpsell');
  var toastEl = $('.toast'), toastTimer, cartEl = $('.cart');

  function save() { try { localStorage.setItem('ecd-quote-v2', JSON.stringify(cart)); } catch (e) {} }
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2200);
  }
  function openCart() { document.body.classList.add('cart-open'); cartEl.setAttribute('aria-hidden', 'false'); setMenu(false); }
  function closeCart() { document.body.classList.remove('cart-open'); cartEl.setAttribute('aria-hidden', 'true'); }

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
      if (b.classList.contains('svc-row__add')) b.textContent = added ? '✓' : '+';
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
    if (addBtn) { add(addBtn.dataset.add, !!addBtn.closest('.cart') || addBtn.hasAttribute('data-open-after')); return; }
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

  /* ---------- Reviews slider ---------- */
  var track = $('#reviewsTrack');
  if (track) {
    var bar = $('#reviewsBar'), prevB = $('[data-rnav="-1"]'), nextB = $('[data-rnav="1"]'), cursor = $('.drag-cursor');
    var syncBar = function () {
      var max = track.scrollWidth - track.clientWidth, ratio = track.clientWidth / track.scrollWidth;
      var p = max > 0 ? track.scrollLeft / max : 0;
      bar.style.width = (ratio * 100) + '%';
      bar.style.transform = 'translateX(' + (p * (1 / ratio - 1) * 100) + '%)';
      prevB.disabled = track.scrollLeft < 5;
      nextB.disabled = track.scrollLeft > max - 5;
    };
    track.addEventListener('scroll', syncBar, { passive: true });
    window.addEventListener('resize', syncBar);
    syncBar();

    var step = function () { var c = $('.rcard', track); return c ? c.offsetWidth + 18 : 380; };
    $$('[data-rnav]').forEach(function (b) { b.addEventListener('click', function () { track.scrollBy({ left: step() * +b.dataset.rnav, behavior: 'smooth' }); }); });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') track.scrollBy({ left: step(), behavior: 'smooth' });
      if (e.key === 'ArrowLeft') track.scrollBy({ left: -step(), behavior: 'smooth' });
    });

    var dragging = false, moved = false, startX = 0, startL = 0, lastX = 0, vel = 0, raf;
    track.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse') return;
      dragging = true; moved = false; startX = lastX = e.clientX; startL = track.scrollLeft; vel = 0;
      cancelAnimationFrame(raf); track.classList.add('is-dragging'); cursor.classList.add('down');
    });
    window.addEventListener('pointermove', function (e) {
      cursor.style.left = e.clientX + 'px'; cursor.style.top = e.clientY + 'px';
      if (!dragging) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      vel = e.clientX - lastX; lastX = e.clientX;
      track.scrollLeft = startL - dx;
    });
    window.addEventListener('pointerup', function () {
      if (!dragging) return;
      dragging = false; cursor.classList.remove('down');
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

  /* ---------- Forms (prototype only: nothing is sent) ---------- */
  function validate(form) {
    var ok = true;
    $$('[required]', form).forEach(function (f) {
      var bad = !f.value || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value));
      (f.closest('.field, .qfield') || f).classList.toggle('is-error', bad);
      if (bad && ok) { f.focus(); ok = false; }
    });
    return ok;
  }

  var heroForm = $('#heroForm');
  if (heroForm) heroForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate(this)) return;
    var cf = $('#contactForm');
    cf.email.value = this.email.value;
    cf.product.value = this.product.value;
    if (!cf.message.value) cf.message.value = 'Weekly wet volume: ' + $('input[name=vol]:checked', this).value + '.';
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

  var news = $('#newsForm');
  news.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = news.email;
    if (!/^\S+@\S+\.\S+$/.test(f.value)) { f.focus(); news.style.borderColor = '#f2b233'; return; }
    news.classList.add('done'); f.value = '✓ You’re on the list'; f.disabled = true; news.style.borderColor = '';
    $('button', news).disabled = true;
  });

  $('#year').textContent = new Date().getFullYear();
})();
