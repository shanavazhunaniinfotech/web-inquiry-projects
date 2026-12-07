/* Alpha Xposed — homepage concept interactions */
(function () {
  'use strict';

  /* ---------- Product data (from the live store) ---------- */
  var P = {
    edge:       { name: 'Edge of Insanity', brand: 'Psycho Pharma', price: 48.99, img: 'p-psycho-pharma-edge', flavors: 7, tag: 'Best seller', cats: ['best', 'pre'] },
    burn:       { name: 'Superhuman Burn', brand: 'Alpha Lion', price: 52.99, was: 69.99, img: 'p-pre-burn', flavors: 4, cats: ['best', 'fat', 'pre'] },
    shpre:      { name: 'Superhuman Pre', brand: 'Alpha Lion', price: 42.99, was: 49.99, img: 'p-alpha-preworkout', flavors: 4, cats: ['pre'] },
    crucible:   { name: 'Crucible Extreme Pre', brand: 'Frontline Formulations', price: 54.99, img: 'p-frontline-formulations-crucible', flavors: 2, tag: 'High stim', cats: ['pre'] },
    isoject:    { name: 'IsoJect Whey Isolate', brand: 'Evogen', price: 64.95, img: 'p-evogen-isoject', flavors: 15, tag: 'Top rated', cats: ['best', 'muscle'] },
    shwhey:     { name: 'Superhuman Whey Isolate', brand: 'Alpha Lion', price: 51.99, was: 59.99, img: 'p-alpha-lion-protein', flavors: 7, cats: ['best', 'muscle'] },
    fuel:       { name: 'Fuel Premium Whey', brand: 'Panda Supps', price: 60.95, img: 'p-panda-supplements-fuel', flavors: 6, cats: ['muscle'] },
    creatine:   { name: 'Creatine Monohydrate', brand: 'Alpha Lion', price: 28.99, img: 'p-alpha-lion-creatine', flavors: 1, cats: ['muscle'] },
    gummies:    { name: 'Creatine Gummies', brand: 'Frontline Formulations', price: 39.99, img: 'p-creatine-gummies', flavors: 3, tag: 'New', cats: ['best', 'muscle'] },
    glycerol:   { name: 'Glycerol+ Liquid', brand: 'Alpha Supps', price: 34.99, img: 'p-alpha-supps-glycerol', flavors: 3, tag: 'Stim-free', cats: ['best', 'pre'] },
    aminoflood: { name: 'Amino Flood', brand: 'Frontline Formulations', price: 39.99, img: 'p-frontline-formulations-amino-flood', flavors: 7, cats: ['best', 'recovery'] },
    bcaa:       { name: '10:1:1 BCAA', brand: '5% Nutrition', price: 47.99, img: 'p-5-nutrition', flavors: 5, cats: ['best', 'recovery'] },
    hydration:  { name: 'Hydration Electrolytes', brand: 'Evogen', price: 38.95, img: 'p-evogen-hydration', flavors: 5, cats: ['recovery'] },
    glutamine:  { name: 'Glutamine', brand: 'Frontline Formulations', price: 22.99, img: 'p-frontline-glutamine', flavors: 1, cats: ['recovery'] },
    collagen:   { name: 'Multi-Source Collagen', brand: 'Frontline Formulations', price: 49.99, img: 'p-frontline-formulations-multi-collagen', flavors: 5, cats: ['recovery'] },
    burnmax:    { name: 'Burn Max Thermogenic', brand: 'Panda Supps', price: 58.99, img: 'p-panda-supplements-burn-max', flavors: 4, cats: ['fat'] },
    cuts:       { name: 'Cuts Thermogenic', brand: 'Alpha Supps', price: 54.99, img: 'p-alpha-supps-cuts', flavors: 3, cats: ['fat'] },
    lcarn:      { name: 'L-Carnitine 3000', brand: 'Alpha Supps', price: 34.99, img: 'p-alpha-supps-l-carnitine', flavors: 5, cats: ['fat'] },
    pumpstack:  { name: 'The Pump Stack', brand: 'Bundle · Save 15%', price: 96.02, was: 112.97, img: 'p-psycho-pharma-edge', cats: [] },
    shredstack: { name: 'The Shred Stack', brand: 'Bundle · Save 15%', price: 108.77, was: 127.97, img: 'p-pre-burn', cats: [] },
    massstack:  { name: 'The Lean Mass Stack', brand: 'Bundle · Save 15%', price: 129.99, was: 152.93, img: 'p-evogen-isoject', cats: [] }
  };
  var UPSELL_POOL = ['creatine', 'glycerol', 'aminoflood', 'glutamine', 'lcarn', 'gummies', 'hydration'];
  var FREE_SHIP = 89;
  var DOTS = ['#e0261c', '#f3a42b', '#3aa1e0', '#7c4ad6', '#43b36b'];

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var money = function (n) { return '$' + n.toFixed(2); };
  var img = function (k) { return 'images/' + P[k].img + '.webp'; };

  /* ---------- Announcement rotator ---------- */
  var annMsgs = $$('.announce__msgs span'), annI = 0;
  function ann(step) {
    annMsgs[annI].classList.remove('is-active');
    annI = (annI + step + annMsgs.length) % annMsgs.length;
    annMsgs[annI].classList.add('is-active');
  }
  var annTimer = setInterval(function () { ann(1); }, 4000);
  $$('[data-ann]').forEach(function (b) {
    b.addEventListener('click', function () { clearInterval(annTimer); ann(+b.dataset.ann); annTimer = setInterval(function () { ann(1); }, 4000); });
  });

  /* ---------- Sticky header ---------- */
  var header = $('#header');
  function onScroll() { header.classList.toggle('is-stuck', window.scrollY > 60); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Mobile menu ---------- */
  var mmenu = $('#mmenu');
  function menu(open) { mmenu.classList.toggle('is-open', open); mmenu.setAttribute('aria-hidden', !open); document.body.classList.toggle('no-scroll', open); }
  $('#menuOpen').addEventListener('click', function () { menu(true); });
  $('#menuClose').addEventListener('click', function () { menu(false); });
  mmenu.addEventListener('click', function (e) { if (e.target === mmenu || e.target.closest('a')) menu(false); });

  /* ---------- Hero slider ---------- */
  var slides = $$('.hero__slide'), tabs = $$('.hero__tab'), cur = 0, DUR = 6500, heroTimer;
  function go(i) {
    slides[cur].classList.remove('is-active'); tabs[cur].classList.remove('is-active');
    cur = (i + slides.length) % slides.length;
    slides[cur].classList.add('is-active');
    var t = tabs[cur]; t.classList.remove('is-active'); void t.offsetWidth; t.classList.add('is-active');
    var bg = slides[cur].querySelector('.hero__bg'); if (bg.loading === 'lazy') bg.loading = 'eager';
    clearTimeout(heroTimer); heroTimer = setTimeout(function () { go(cur + 1); }, DUR);
  }
  tabs.forEach(function (t) { t.addEventListener('click', function () { go(+t.dataset.go); }); });
  document.documentElement.style.setProperty('--dur', DUR + 'ms');
  heroTimer = setTimeout(function () { go(1); }, DUR);
  // swipe
  var sx = null, hero = $('#hero');
  hero.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener('touchend', function (e) { if (sx === null) return; var d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) go(cur + (d < 0 ? 1 : -1)); sx = null; });

  /* ---------- Product grid ---------- */
  var grid = $('#productGrid');
  function card(k) {
    var p = P[k];
    var tag = p.was ? '<span class="card__tag card__tag--sale">Save ' + Math.round((1 - p.price / p.was) * 100) + '%</span>'
      : p.tag ? '<span class="card__tag' + (p.tag === 'Best seller' || p.tag === 'Top rated' ? ' card__tag--gold' : '') + '">' + p.tag + '</span>' : '';
    var dots = '';
    for (var d = 0; d < Math.min(p.flavors, 3); d++) dots += '<b style="background:' + DOTS[(d + k.length) % DOTS.length] + '"></b>';
    return '<article class="card">' + tag +
      '<div class="card__media"><img src="' + img(k) + '" alt="' + p.name + '" loading="lazy">' +
      '<button class="btn btn--dark btn--block btn--sm card__quick" data-add="' + k + '">Quick add <svg class="ico"><use href="#i-plus"/></svg></button></div>' +
      '<div class="card__body"><span class="card__brand">' + p.brand + '</span><h3 class="card__name">' + p.name + '</h3>' +
      '<div class="card__meta"><div><span class="price">' + money(p.price) + (p.was ? ' <s>' + money(p.was) + '</s>' : '') + '</span>' +
      '<div class="card__flavors"><i>' + dots + '</i>' + (p.flavors > 1 ? p.flavors + ' flavors' : 'Unflavored') + '</div></div>' +
      '<button class="card__add" data-add="' + k + '" aria-label="Add ' + p.name + ' to bag"><svg class="ico"><use href="#i-plus"/></svg></button></div></div></article>';
  }
  function renderGrid(cat) {
    var keys = Object.keys(P).filter(function (k) { return P[k].cats.indexOf(cat) > -1; }).slice(0, 8);
    if (cat !== 'best') keys = keys.slice(0, 4);
    grid.innerHTML = keys.map(card).join('');
    grid.classList.remove('is-swap'); void grid.offsetWidth; grid.classList.add('is-swap');
  }
  function setTab(cat) {
    $$('#productTabs .tab').forEach(function (t) { t.classList.toggle('is-active', t.dataset.cat === cat); });
    renderGrid(cat);
  }
  $$('#productTabs .tab').forEach(function (t) { t.addEventListener('click', function () { setTab(t.dataset.cat); }); });
  $$('.goal[data-tab]').forEach(function (g) { g.addEventListener('click', function () { setTab(g.dataset.tab); }); });
  renderGrid('best');

  /* ---------- Spotlight tabs ---------- */
  var sTabs = $$('.spot__tab'), sPanels = $$('.spot__panel');
  sTabs.forEach(function (t) {
    t.addEventListener('click', function () {
      var i = +t.dataset.spot;
      sTabs.forEach(function (x, j) { x.classList.toggle('is-active', i === j); });
      sPanels.forEach(function (x, j) { x.classList.toggle('is-active', i === j); });
    });
  });

  /* ---------- Brand rail ---------- */
  var rail = $('#brandRail');
  $$('[data-scroll]').forEach(function (b) {
    b.addEventListener('click', function () { rail.scrollBy({ left: +b.dataset.scroll * rail.clientWidth * 0.6, behavior: 'smooth' }); });
  });

  /* ---------- Side cart ---------- */
  var cart = [{ k: 'edge', q: 1 }];
  var cartEl = $('#cart'), overlay = $('#cartOverlay');

  function openCart(open) {
    cartEl.classList.toggle('is-open', open); overlay.classList.toggle('is-open', open);
    cartEl.setAttribute('aria-hidden', !open); document.body.classList.toggle('no-scroll', open);
  }
  function add(k) {
    var line = cart.filter(function (l) { return l.k === k; })[0];
    if (line) line.q++; else cart.push({ k: k, q: 1 });
    renderCart();
    var bag = $('.bag-btn'); bag.classList.remove('bump'); void bag.offsetWidth; bag.classList.add('bump');
    openCart(true);
  }
  function renderCart() {
    var count = 0, sub = 0;
    $('#cartItems').innerHTML = cart.map(function (l) {
      var p = P[l.k]; count += l.q; sub += p.price * l.q;
      return '<li class="citem"><div class="citem__img"><img src="' + img(l.k) + '" alt=""></div>' +
        '<div><p class="citem__brand">' + p.brand + '</p><p class="citem__name">' + p.name + '</p>' +
        '<div class="qty"><button data-qty="-1" data-k="' + l.k + '" aria-label="Decrease"><svg class="ico"><use href="#i-minus"/></svg></button><span>' + l.q + '</span>' +
        '<button data-qty="1" data-k="' + l.k + '" aria-label="Increase"><svg class="ico"><use href="#i-plus"/></svg></button></div></div>' +
        '<div class="citem__right"><span class="price">' + money(p.price * l.q) + '</span><button class="citem__remove" data-remove="' + l.k + '">Remove</button></div></li>';
    }).join('');
    $('#cartCount').textContent = count;
    $('#cartHeadCount').textContent = '(' + count + ')';
    $('#cartSubtotal').textContent = money(sub);
    cartEl.classList.toggle('is-empty', !cart.length);

    var left = FREE_SHIP - sub, ship = $('.cart__ship');
    $('#shipBar').style.width = Math.min(100, sub / FREE_SHIP * 100) + '%';
    ship.classList.toggle('is-free', left <= 0);
    $('#shipMsg').innerHTML = left > 0 ? 'You\'re <b>' + money(left) + '</b> away from <b>free shipping</b>' : 'Nice! Your order ships <b>free</b>';

    var inCart = cart.map(function (l) { return l.k; });
    var ups = UPSELL_POOL.filter(function (k) { return inCart.indexOf(k) < 0; }).slice(0, 3);
    $('#upsellList').innerHTML = ups.map(function (k) {
      var p = P[k];
      return '<div class="upcard"><img src="' + img(k) + '" alt=""><div><strong>' + p.name + '</strong><small>' + p.brand + ' · </small><span class="upcard__price">' + money(p.price) + '</span></div>' +
        '<button data-add="' + k + '"><svg class="ico"><use href="#i-plus"/></svg>Add</button></div>';
    }).join('');
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-add]');
    if (a) { e.preventDefault(); add(a.dataset.add); return; }
    var q = e.target.closest('[data-qty]');
    if (q) {
      var l = cart.filter(function (x) { return x.k === q.dataset.k; })[0];
      l.q += +q.dataset.qty; if (l.q < 1) cart.splice(cart.indexOf(l), 1); renderCart(); return;
    }
    var r = e.target.closest('[data-remove]');
    if (r) { cart = cart.filter(function (x) { return x.k !== r.dataset.remove; }); renderCart(); return; }
    if (e.target.closest('[data-close-cart]')) openCart(false);
  });
  $('#cartOpen').addEventListener('click', function () { openCart(true); });
  $('#cartClose').addEventListener('click', function () { openCart(false); });
  overlay.addEventListener('click', function () { openCart(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { openCart(false); menu(false); } });
  renderCart();

  /* ---------- Newsletter ---------- */
  $('#newsForm').addEventListener('submit', function (e) {
    e.preventDefault();
    $('#newsMsg').textContent = 'Welcome to the Alpha family! Your 10% code is on its way.';
    e.target.reset();
  });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = $$('.section-head, .goal, .finder, .stack, .brand, .story__media, .story__text, .coach, .review, .faq__list details, .spot');
  revealEls.forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else revealEls.forEach(function (el) { el.classList.add('is-in'); });
})();
