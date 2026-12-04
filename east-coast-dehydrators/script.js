(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Header ---------- */
  var header = $('.header'), stickyCta = $('.sticky-cta');
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 40 || header.classList.contains('menu-open'));
    if (stickyCta) stickyCta.classList.toggle('show', y > window.innerHeight * 0.8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var burger = $('.burger'), mobileNav = $('.mobile-nav');
  function setMenu(open) {
    header.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    mobileNav.hidden = !open;
    onScroll();
  }
  burger.addEventListener('click', function () { setMenu(mobileNav.hidden); });
  $$('a', mobileNav).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  /* ---------- Reveal on scroll (maps to Wix entrance animations) ---------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  $$('.reveal').forEach(function (el, i) { el.style.transitionDelay = ((i % 4) * 80) + 'ms'; io.observe(el); });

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
  var ORDER = Object.keys(SERVICES), cart = [];
  try { cart = JSON.parse(localStorage.getItem('ecd-quote') || '[]').filter(function (k) { return SERVICES[k]; }); } catch (e) { cart = []; }

  var itemsEl = $('#cartItems'), emptyEl = $('#cartEmpty'), upsellEl = $('#upsellList'), upsellWrap = $('#cartUpsell');
  var toastEl = $('.toast'), toastTimer, cartEl = $('.cart');

  function save() { try { localStorage.setItem('ecd-quote', JSON.stringify(cart)); } catch (e) {} }
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2200);
  }
  function openCart() { document.body.classList.add('cart-open'); cartEl.setAttribute('aria-hidden', 'false'); }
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
    if (addBtn) { add(addBtn.dataset.add, !!addBtn.closest('.cart') || addBtn.hasAttribute('data-open-after') || !!addBtn.closest('.svc--hero')); return; }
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

  /* ---------- Reviews slider: arrows, progress, simple drag ---------- */
  var track = $('#reviewsTrack');
  if (track) {
    var bar = $('#reviewsBar'), prevB = $('[data-rnav="-1"]'), nextB = $('[data-rnav="1"]');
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
    var step = function () { var c = $('.rcard', track); return c ? c.offsetWidth + 22 : 400; };
    $$('[data-rnav]').forEach(function (b) { b.addEventListener('click', function () { track.scrollBy({ left: step() * +b.dataset.rnav, behavior: 'smooth' }); }); });

    var dragging = false, moved = false, startX = 0, startL = 0;
    track.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse') return;
      dragging = true; moved = false; startX = e.clientX; startL = track.scrollLeft; track.classList.add('is-dragging');
    });
    window.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      track.scrollLeft = startL - dx;
    });
    window.addEventListener('pointerup', function () { if (dragging) { dragging = false; track.classList.remove('is-dragging'); } });
    track.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  }

  /* ---------- All reviews (Wix lightbox) ---------- */
  var modal = $('#reviewsModal');
  if (modal && track) {
    $('#rmodalGrid').innerHTML = $$('.rcard', track).map(function (c) { return c.outerHTML; }).join('');
    var openM = function () { modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); document.body.classList.add('modal-open'); };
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

  $('#year').textContent = new Date().getFullYear();
})();
