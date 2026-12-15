(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (m) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m]; }); };
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var money = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };

  /* ---------- Logo (shares the ?logo=1|2|3 choice with Design 1) ---------- */
  var MARK_STACK = '<svg width="24" height="24" viewBox="0 0 26 26" aria-hidden="true"><rect x="5" y="2.5" width="18" height="5.5" rx="2.75" fill="#12B76A"/><rect x="2" y="10.25" width="18" height="5.5" rx="2.75" fill="currentColor" opacity=".45"/><rect x="6" y="18" width="18" height="5.5" rx="2.75" fill="currentColor"/></svg>';
  var MARK_MONO = '<svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true"><rect width="28" height="28" rx="8" fill="#0B0C0E"/><rect x="7" y="6.5" width="14" height="3.6" rx="1.8" fill="#7CF0B6"/><rect x="7" y="6.5" width="3.6" height="9" rx="1.8" fill="#7CF0B6"/><rect x="7" y="12.2" width="14" height="3.6" rx="1.8" fill="#7CF0B6"/><rect x="17.4" y="12.2" width="3.6" height="9.3" rx="1.8" fill="#7CF0B6"/><rect x="7" y="17.9" width="14" height="3.6" rx="1.8" fill="#7CF0B6"/></svg>';
  var LOGOS = {
    '1': MARK_STACK + '<span>Stacked<b>MD</b></span>',
    '2': '<span>Stacked</span><i class="sep"></i><span style="font-weight:300">MD</span>',
    '3': MARK_MONO + '<span style="font-weight:600">Stacked<span style="font-weight:300">MD</span></span>'
  };
  var logoId = new URLSearchParams(location.search).get('logo');
  try { if (LOGOS[logoId]) localStorage.setItem('smd-logo', logoId); else logoId = localStorage.getItem('smd-logo'); } catch (e) {}
  if (!LOGOS[logoId]) logoId = '1';
  $$('[data-logo]').forEach(function (el) { el.innerHTML = LOGOS[logoId]; });

  /* ---------- Brand theming ---------- */
  function soft(hex, amt) {
    var h = hex.replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&');
    var n = parseInt(h, 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255, a = amt || 0.88;
    var m = function (c) { return Math.round(c + (255 - c) * a); };
    return 'rgb(' + m(r) + ',' + m(g) + ',' + m(b) + ')';
  }
  function initial(name) { var m = String(name).trim().match(/[A-Za-z0-9]/); return m ? m[0].toUpperCase() : 'Y'; }
  function setBrand(color, name) {
    root.style.setProperty('--brand', color);
    root.style.setProperty('--brand-s', soft(color));
    if (name) $$('[data-brandname]').forEach(function (el) { el.textContent = name; });
  }

  /* ---------- Storefront mockup ---------- */
  var BRANDS = [
    { name: "Kate's Health and Wellness", short: "Kate's", color: '#C2577A', url: 'kateshealthandwellness.com', tag: "Women's Wellness", h: 'Feel Like Yourself Again', p: 'Doctor-prescribed hormone, weight and skin care, delivered to your door', products: [['Semaglutide', 'Weekly injection', '$249'], ['Estradiol', 'Hormone support', '$149'], ['GHK-Cu Cream', 'Skin and hair', '$175']] },
    { name: 'Summit Performance Health', short: 'Summit', color: '#2F62A8', url: 'summitperformance.health', tag: "Men's Health", h: 'Perform at Your Peak', p: 'Hormone, recovery and energy treatments, prescribed online by licensed providers', products: [['Testosterone', 'Includes labs', '$199'], ['BPC-157', 'Recovery and repair', '$199'], ['NAD+', 'Energy and aging', '$149']] },
    { name: 'Glow Aesthetics Co.', short: 'Glow', color: '#C27238', url: 'glowaesthetics.co', tag: 'Med Spa', h: 'Healthy Aging, Simplified', p: 'Clinical skin and longevity treatments your clients can continue at home', products: [['GHK-Cu Cream', 'Skin and hair', '$175'], ['Epitalon', 'Cellular health', '$199'], ['Glutathione', 'Healthy aging', '$149']] },
    { name: 'Ironline Fitness', short: 'Ironline', color: '#1E7A55', url: 'ironlinefitness.com', tag: 'Gym and Fitness', h: 'Train Hard. Recover Better', p: 'Weight loss and recovery support for members, prescribed online', products: [['Tirzepatide', 'Weekly injection', '$299'], ['Sermorelin', 'Body composition', '$199'], ['TB-500', 'Recovery and repair', '$199']] },
    { name: 'Northstar Primary Care', short: 'Northstar', color: '#4B4FC2', url: 'northstarcare.com', tag: 'Clinic', h: 'Care That Comes to You', p: 'Your trusted practice, now with online treatment plans and home delivery', products: [['Semaglutide', 'Weekly injection', '$249'], ['Testosterone', 'Includes labs', '$199'], ['NAD+', 'Energy and aging', '$149']] },
    { name: 'Bloom by Dr. Lena', short: 'Bloom', color: '#9A4FA8', url: 'bloombydrlena.com', tag: 'Creator Brand', h: 'Wellness, Made Personal', p: 'The treatments I recommend to my community, prescribed and shipped for you', products: [['Progesterone', 'Hormone support', '$129'], ['GHK-Cu Cream', 'Skin and hair', '$175'], ['Glutathione', 'Healthy aging', '$149']] }
  ];
  function vial(c) { return '<span class="vial"' + (c ? ' style="--vc:' + c + '"' : '') + '><i></i></span>'; }
  function storeHTML(b) {
    var cards = b.products.map(function (p) {
      return '<div class="pcard"><div class="pcard__img">' + vial() + '</div><b>' + esc(p[0]) + '</b><small>' + esc(p[1]) + '</small><div class="pcard__row"><span>' + esc(p[2]) + '/mo</span><em>Learn More</em></div></div>';
    }).join('');
    return '<div class="store__nav"><span class="store__logo"><span class="store__mark">' + esc(initial(b.name)) + '</span>' + esc(b.name) + '</span>' +
      '<span class="store__links"><span>Treatments</span><span>How It Works</span><span>FAQ</span></span><span class="store__cta">Get Started</span></div>' +
      '<div class="store__hero"><div><span class="store__tag">' + esc(b.tag) + '</span><div class="store__h">' + esc(b.h) + '</div><p class="store__p">' + esc(b.p) + '</p>' +
      '<div class="store__btns"><span>Shop Treatments</span><span>Free Consultation</span></div><div class="store__rate"><i></i>Loved by thousands of customers</div></div>' +
      '<div class="store__visual"><span class="store__badge">Doctor prescribed</span>' + vial() + vial() + vial() + '</div></div>' +
      '<div class="store__grid">' + cards + '</div>';
  }
  function paint(el, b, anim) {
    el.style.setProperty('--b', b.color);
    el.style.setProperty('--bs', soft(b.color));
    el.innerHTML = storeHTML(b);
    if (anim && !reduce) { el.classList.remove('swap'); void el.offsetWidth; el.classList.add('swap'); }
  }

  /* ---------- Header ---------- */
  var nav = $('#nav');
  var burger = $('#burger'), sheet = $('#sheet');
  burger.addEventListener('click', function () {
    var open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', open); sheet.classList.toggle('is-open', open);
  });
  $$('a', sheet).forEach(function (a) { a.addEventListener('click', function () { burger.setAttribute('aria-expanded', 'false'); sheet.classList.remove('is-open'); }); });

  /* ---------- Smooth scroll ---------- */
  var lenis = null;
  window.addEventListener('load', function () {
    if (window.Lenis && !reduce && window.innerWidth >= 980) {
      lenis = new window.Lenis({ duration: 1.1, smoothWheel: true });
      (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(0);
    }
  });
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href'); if (id.length < 2) return;
      var t = $(id); if (!t) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(t, { offset: -90 });
      else window.scrollTo({ top: t.getBoundingClientRect().top + window.pageYOffset - 84, behavior: reduce ? 'auto' : 'smooth' });
    });
  });

  /* ---------- Hero: brand tabs cycle ---------- */
  var heroStore = $('[data-store]'), tabsEl = $('#heroTabs'), heroSw = $('#heroSw');
  var heroIdx = 0, heroTimer = null, heroLocked = false, studioTouched = false, DUR = 5000;
  BRANDS.slice(0, 4).forEach(function (b, i) {
    var t = document.createElement('button');
    t.className = 'tab'; t.type = 'button'; t.setAttribute('role', 'tab');
    t.style.setProperty('--c', b.color); t.style.setProperty('--dur', DUR + 'ms');
    t.innerHTML = '<i></i>' + esc(b.short);
    t.addEventListener('click', function () { heroLocked = true; showHero(i, true); });
    tabsEl.appendChild(t);
    var s = document.createElement('i'); s.style.setProperty('--c', b.color); heroSw.appendChild(s);
  });
  function showHero(i, anim) {
    heroIdx = i; var b = BRANDS[i];
    paint(heroStore, b, anim);
    $$('.tab', tabsEl).forEach(function (t, k) { t.classList.toggle('is-on', k === i); t.classList.toggle('is-paused', heroLocked); t.setAttribute('aria-selected', k === i); });
    $$('i', heroSw).forEach(function (s, k) { s.classList.toggle('is-on', k === i); });
    $('[data-url]').textContent = b.url;
    $('[data-short]').textContent = b.short;
    if (!studioTouched) setBrand(b.color, b.name);
    clearTimeout(heroTimer);
    if (!heroLocked && !reduce) heroTimer = setTimeout(function () { if (heroVisible) showHero((heroIdx + 1) % 4, true); else heroWaiting = true; }, DUR);
  }
  var heroVisible = true, heroWaiting = false;
  new IntersectionObserver(function (es) {
    heroVisible = es[0].isIntersecting;
    if (heroVisible && heroWaiting) { heroWaiting = false; showHero((heroIdx + 1) % 4, true); }
  }).observe($('#stage'));
  showHero(0, false);

  /* ---------- Scroll-linked effects ---------- */
  var win = $('#win'), stage = $('#stage'), tlEl = $('#tl'), tlFill = $('#tlFill');
  function onScroll() {
    var vh = window.innerHeight, y = window.pageYOffset;
    nav.classList.toggle('is-stuck', y > 30);
    if (window.innerWidth > 980 && !reduce) {
      var r = stage.getBoundingClientRect();
      var p = Math.min(Math.max((vh - r.top) / (vh * 0.75), 0), 1);
      win.style.setProperty('--rx', (16 * (1 - p)).toFixed(2) + 'deg');
      win.style.setProperty('--sc', (0.94 + 0.06 * p).toFixed(4));
    }
    var t = tlEl.getBoundingClientRect();
    var tp = Math.min(Math.max((vh * 0.6 - t.top) / t.height, 0), 1);
    tlFill.style.setProperty('--p', tp.toFixed(3));
    mcta.classList.toggle('is-on', y > vh * 0.8 && !inBook);
  }
  var mcta = $('#mcta'), inBook = false;
  new IntersectionObserver(function (es) { inBook = es[0].isIntersecting; onScroll(); }, { threshold: 0.1 }).observe($('#book'));
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  /* ---------- Active nav link ---------- */
  var links = $$('.nav__links a');
  var spy = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (a) { a.classList.toggle('is-on', a.getAttribute('href') === '#' + e.target.id); });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['platform', 'studio', 'products', 'earn', 'how', 'faq'].forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });

  /* ---------- Layers explorer ---------- */
  var layerList = $('#layerList'), layerItems = $$('li', layerList), slabs = $$('.slab'), layerIdx = 0, layerTimer = null, layerSeen = false;
  function setLayer(i) {
    layerIdx = i;
    layerItems.forEach(function (li, k) { li.classList.toggle('is-on', k === i); var bar = $('.bar i', li); bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; });
    slabs.forEach(function (s) { s.classList.toggle('is-on', +s.getAttribute('data-l') === i); });
    clearTimeout(layerTimer);
    if (!layerList.classList.contains('is-paused') && layerSeen && !reduce) layerTimer = setTimeout(function () { setLayer((layerIdx + 1) % 5); }, 4500);
  }
  layerItems.forEach(function (li, i) {
    $('button', li).addEventListener('click', function () { layerList.classList.add('is-paused'); setLayer(i); });
  });
  new IntersectionObserver(function (es) {
    var vis = es[0].isIntersecting;
    if (vis && !layerSeen) { layerSeen = true; setLayer(0); }
    else if (!vis) { clearTimeout(layerTimer); layerSeen = false; }
  }, { threshold: 0.35 }).observe($('.layers'));
  setLayer(0);

  /* ---------- Brand Studio ---------- */
  var SWATCHES = ['#C2577A', '#2F62A8', '#C27238', '#1E7A55', '#4B4FC2', '#9A4FA8', '#B23A3A', '#0B0C0E'];
  var FOCUS = {
    wellness: { tag: "Women's Wellness", h: 'Feel Like Yourself Again', p: 'Doctor-prescribed hormone, weight and skin care, delivered to your door', products: BRANDS[0].products },
    men: { tag: "Men's Health", h: 'Perform at Your Peak', p: 'Hormone, recovery and energy treatments, prescribed online by licensed providers', products: BRANDS[1].products },
    aging: { tag: 'Healthy Aging', h: 'Healthy Aging, Simplified', p: 'Clinical skin and longevity treatments, prescribed online and delivered', products: BRANDS[2].products },
    fit: { tag: 'Fitness', h: 'Train Hard. Recover Better', p: 'Weight loss and recovery support, prescribed online by licensed providers', products: BRANDS[3].products }
  };
  var S = { name: "Kate's Health and Wellness", color: '#C2577A', focus: 'wellness' };
  var sName = $('#sName'), sSw = $('#sSw'), sFocus = $('#sFocus');
  var sStore = $('[data-studio]'), sPhone = $('[data-studio-phone]');
  SWATCHES.forEach(function (c) {
    var b = document.createElement('button'); b.type = 'button'; b.style.setProperty('--c', c); b.setAttribute('aria-label', 'Brand color ' + c);
    if (c === S.color) b.classList.add('is-on');
    b.addEventListener('click', function () { S.color = c; mark(sSw, b); touch(); renderStudio(true); });
    sSw.appendChild(b);
  });
  function mark(group, el) { $$('button', group).forEach(function (x) { x.classList.toggle('is-on', x === el); }); }
  function touch() { studioTouched = true; }
  function slug(n) { return (n.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '') || 'yourbrand') + '.com'; }
  function renderStudio(anim) {
    var f = FOCUS[S.focus];
    var b = { name: S.name || 'Your Brand', color: S.color, tag: f.tag, h: f.h, p: f.p, products: f.products };
    paint(sStore, b, anim); paint(sPhone, b, anim);
    $('#sUrl').textContent = slug(b.name);
    setBrand(S.color, b.name);
  }
  sName.addEventListener('input', function () { S.name = sName.value.trim(); touch(); renderStudio(false); });
  $$('button', sFocus).forEach(function (b) { b.addEventListener('click', function () { S.focus = b.getAttribute('data-v'); mark(sFocus, b); touch(); renderStudio(true); }); });
  $('#sRand').addEventListener('click', function () {
    var b = BRANDS[Math.floor(Math.random() * BRANDS.length)];
    var keys = Object.keys(FOCUS);
    S.name = b.name; S.color = b.color; S.focus = keys[Math.floor(Math.random() * keys.length)];
    sName.value = S.name;
    mark(sSw, $$('button', sSw).filter(function (x) { return x.style.getPropertyValue('--c') === b.color; })[0]);
    mark(sFocus, $('[data-v="' + S.focus + '"]', sFocus));
    touch(); renderStudio(true);
  });
  // Paint the studio without taking over the hero's brand until the visitor uses it
  (function () { var f = FOCUS[S.focus]; var b = { name: S.name, color: S.color, tag: f.tag, h: f.h, p: f.p, products: f.products }; paint(sStore, b); paint(sPhone, b); })();

  /* ---------- Products ---------- */
  var CAT = [
    { id: 'weight', n: 'Weight Loss', t: '#DDF6E9', a: '#0F7E55', items: ['Tirzepatide', 'Semaglutide', 'Sermorelin'] },
    { id: 'hormone', n: 'Hormone Health', t: '#F6E7EC', a: '#B04A6C', items: ['Testosterone', 'Estradiol', 'Progesterone', "Women's Hormone Health"] },
    { id: 'aging', n: 'Healthy Aging', t: '#ECE9FB', a: '#5A4FC2', items: ['NAD+', 'Glutathione', 'Epitalon', 'MOTS-C|soon'] },
    { id: 'recovery', n: 'Recovery and Repair', t: '#E3EEF8', a: '#2F62A8', items: ['BPC-157', 'TB-500', 'Recovery Blends'] },
    { id: 'skin', n: 'Hair and Skin', t: '#F8EDE2', a: '#C27238', items: ['GHK-Cu Body Cream', 'GHK-Cu Face Cream', 'GHK-Cu + Epitalon', 'Complete Skin Stack'] },
    { id: 'cog', n: 'Cognitive Health', t: '#EEF0EA', a: '#5B6B3A', items: ['Semax'] },
    { id: 'gut', n: 'Gut Health', t: '#FBF1D9', a: '#A07A12', items: ['BPC-157 + KPV + TB-500', 'BPC-157 Oral'] },
    { id: 'supp', n: 'Supplements', t: '#E9F1EE', a: '#1E7A55', rx: false, items: ['All-in-One Daily Supplement', 'Longevity Supplement|soon'] }
  ];
  var filters = $('#filters'), prods = $('#prods'), total = 0;
  CAT.forEach(function (c) { total += c.items.length; });
  function filterBtn(id, label, n) {
    var b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab');
    b.innerHTML = esc(label) + ' <em>' + n + '</em>';
    b.addEventListener('click', function () { mark(filters, b); renderProds(id); });
    filters.appendChild(b); return b;
  }
  var allBtn = filterBtn('all', 'All Products', total); allBtn.classList.add('is-on');
  CAT.forEach(function (c) { filterBtn(c.id, c.n, c.items.length); });
  function renderProds(id) {
    var html = '', k = 0;
    CAT.forEach(function (c) {
      if (id !== 'all' && id !== c.id) return;
      c.items.forEach(function (x) {
        var p = x.split('|');
        html += '<article class="pd" style="--t:' + c.t + ';--a:' + c.a + ';animation-delay:' + (Math.min(k++, 12) * 35) + 'ms">' +
          '<div class="pd__img"><span class="pd__tag">' + (c.rx === false ? 'No prescription' : 'Rx') + '</span>' + (p[1] ? '<span class="pd__soon">Coming soon</span>' : '') + vial() + vial() + vial() + '</div>' +
          '<small>' + esc(c.n) + '</small><h3>' + esc(p[0]) + '</h3></article>';
      });
    });
    prods.innerHTML = html;
  }
  renderProds('all');

  /* ---------- Earnings calculator ---------- */
  var rC = $('#rCust'), rA = $('#rAov'), rS = $('#rStay'), chart = $('#chart');
  for (var i = 0; i < 12; i++) chart.appendChild(document.createElement('i'));
  function fill(r) { r.style.setProperty('--v', ((r.value - r.min) / (r.max - r.min) * 100) + '%'); }
  function calc() {
    var c = +rC.value, a = +rA.value, s = +rS.value, months = [], year = 0;
    for (var m = 1; m <= 12; m++) { var act = c * Math.min(m, s); months.push(act * a); year += act * a; }
    $('#vCust').textContent = c; $('#vAov').textContent = '$' + a; $('#vStay').textContent = s;
    $('#oMonth').textContent = money(months[11]);
    $('#oYear').textContent = money(year);
    $('#oActive').textContent = (c * Math.min(12, s)).toLocaleString('en-US');
    var max = 200 * 499 * 12;
    var top = Math.max(months[11], 1);
    $$('i', chart).forEach(function (b, k) { b.style.setProperty('--h', Math.max(6, months[k] / top * 100) + '%'); });
    [rC, rA, rS].forEach(fill);
  }
  [rC, rA, rS].forEach(function (r) { r.addEventListener('input', calc); });
  calc();

  /* ---------- Partner showcase ---------- */
  var track = $('#showTrack');
  function showCard(b) {
    var d = document.createElement('a'); d.href = '#book'; d.className = 'shw';
    d.innerHTML = '<div class="shw__frame"><div class="store"></div></div><div class="shw__info"><i style="background:' + b.color + '">' + esc(initial(b.name)) + '</i><div><b>' + esc(b.name) + '</b><span>' + esc(b.tag) + ' · ' + esc(b.url) + '</span></div></div>';
    paint($('.store', d), b); return d;
  }
  function youCard() {
    var d = document.createElement('a'); d.href = '#book'; d.className = 'shw shw--you';
    d.innerHTML = '<div class="shw__frame"><div><b>Your Brand Here</b><span>Book a free consultation →</span></div></div><div class="shw__info"><i style="background:#0B0C0E">+</i><div><b>Your Business</b><span>Launching soon</span></div></div>';
    return d;
  }
  for (var r = 0; r < 2; r++) BRANDS.forEach(function (b, k) { track.appendChild(showCard(b)); if (k === 2) track.appendChild(youCard()); });

  /* ---------- Reveals + count-ups ---------- */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in'); io.unobserve(e.target);
      $$('[data-money]', e.target).forEach(function (el) { countUp(el, +el.getAttribute('data-money')); });
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('.rv').forEach(function (el) { io.observe(el); });
  function countUp(el, to) {
    if (reduce) { el.textContent = money(to); return; }
    var t0 = performance.now();
    (function f(t) { var p = Math.min((t - t0) / 1600, 1); el.textContent = money(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); })(t0);
  }

  /* ---------- Booking calendar ---------- */
  var mLabel = $('#mLabel'), mDays = $('#mDays'), slotsEl = $('#slots'), sDay = $('#sDay');
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var view = new Date(today.getFullYear(), today.getMonth(), 1), chosen = null, chosenTime = null;
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var TIMES = ['9:00 AM', '9:30 AM', '10:30 AM', '11:00 AM', '1:00 PM', '2:00 PM', '2:30 PM', '3:30 PM', '4:00 PM'];
  function bookable(d) { var dow = d.getDay(); var max = new Date(today); max.setDate(max.getDate() + 45); return d > today && d <= max && dow !== 0 && dow !== 6; }
  function renderMonth() {
    mLabel.textContent = MONTHS[view.getMonth()] + ' ' + view.getFullYear();
    mDays.innerHTML = '';
    var first = (view.getDay() + 6) % 7, dim = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    for (var i = 0; i < first; i++) mDays.appendChild(document.createElement('span')).className = 'pad';
    $$('.pad', mDays).forEach(function (p) { p.style.visibility = 'hidden'; });
    for (var d = 1; d <= dim; d++) {
      var date = new Date(view.getFullYear(), view.getMonth(), d);
      var el;
      if (bookable(date)) {
        el = document.createElement('button'); el.type = 'button';
        el.setAttribute('aria-label', DAYS[date.getDay()] + ' ' + MONTHS[date.getMonth()] + ' ' + d);
        (function (dt, btn) { btn.addEventListener('click', function () { chosen = dt; $$('button', mDays).forEach(function (x) { x.classList.toggle('is-on', x === btn); }); renderSlots(); }); })(date, el);
        if (chosen && +chosen === +date) el.classList.add('is-on');
      } else el = document.createElement('span');
      el.textContent = d; mDays.appendChild(el);
    }
    var minView = new Date(today.getFullYear(), today.getMonth(), 1);
    var maxD = new Date(today); maxD.setDate(maxD.getDate() + 45);
    $('#mPrev').disabled = +view <= +minView;
    $('#mNext').disabled = view.getFullYear() * 12 + view.getMonth() >= maxD.getFullYear() * 12 + maxD.getMonth();
  }
  $('#mPrev').addEventListener('click', function () { view.setMonth(view.getMonth() - 1); renderMonth(); });
  $('#mNext').addEventListener('click', function () { view.setMonth(view.getMonth() + 1); renderMonth(); });
  function renderSlots() {
    sDay.textContent = DAYS[chosen.getDay()] + ', ' + MONTHS[chosen.getMonth()] + ' ' + chosen.getDate();
    slotsEl.innerHTML = '';
    var seed = chosen.getDate();
    TIMES.filter(function (t, k) { return (k + seed) % 4 !== 0; }).forEach(function (t) {
      var row = document.createElement('div'); row.className = 'slot';
      row.innerHTML = '<button type="button" class="t">' + t + '</button><button type="button" class="go">Next</button>';
      $('.t', row).addEventListener('click', function () { $$('.slot', slotsEl).forEach(function (x) { x.classList.toggle('is-on', x === row); }); chosenTime = t; });
      $('.go', row).addEventListener('click', function () { goPane(2); });
      slotsEl.appendChild(row);
    });
  }
  function whenText() { return DAYS[chosen.getDay()] + ', ' + MONTHS[chosen.getMonth()] + ' ' + chosen.getDate() + ' at ' + chosenTime + ' CT'; }
  function goPane(n) {
    if (n === 2) $('#calWhen').textContent = whenText();
    $$('.cal__pane').forEach(function (p) { p.classList.toggle('is-on', p.getAttribute('data-pane') === String(n)); });
  }
  $('#calBack').addEventListener('click', function () { goPane(1); });
  $('#calForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, ok = true;
    ['n', 'e'].forEach(function (k) {
      var inp = f.elements[k], v = inp.value.trim();
      var bad = !v || (k === 'e' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
      inp.classList.toggle('err', bad); if (bad) ok = false;
    });
    if (!ok) return;
    var first = f.elements.n.value.trim().split(' ')[0];
    $('#doneTxt').textContent = 'Thanks ' + first + '. Your free consultation is set for ' + whenText() + '. A calendar invite is on its way to ' + f.elements.e.value.trim();
    goPane(3);
  });
  (function () { var d = new Date(today); do { d.setDate(d.getDate() + 1); } while (!bookable(d)); chosen = d; view = new Date(d.getFullYear(), d.getMonth(), 1); })();
  renderMonth(); renderSlots();

  /* ---------- Proof: live activity feed ---------- */
  var feedEl = $('#feed'), EV = [
    ['Rx', 'Prescription approved', 'Semaglutide · Kate\'s'], ['$', 'Subscription renewed', '$249 · Summit'], ['↗', 'Order shipped', 'Arrives Thursday · Glow'],
    ['+', 'New customer', 'Tirzepatide · Ironline'], ['Rx', 'Provider visit complete', 'NAD+ · Northstar'], ['$', 'New subscription', '$175 · Bloom']
  ], evI = 0;
  function pushEvent() {
    var e = EV[evI++ % EV.length], d = document.createElement('div'); d.className = 'feed__i';
    d.innerHTML = '<i>' + esc(e[0]) + '</i><div><b>' + esc(e[1]) + '</b><small>' + esc(e[2]) + '</small></div><span class="feed__t">just now</span>';
    var h = $('.feed__h', feedEl); feedEl.insertBefore(d, h.nextSibling);
    $$('.feed__i', feedEl).forEach(function (x, k) { if (k > 0) $('.feed__t', x).textContent = (k * 2) + ' min ago'; if (k > 3) x.remove(); });
  }
  for (var q = 0; q < 4; q++) pushEvent();
  var feedVis = false;
  new IntersectionObserver(function (es) { feedVis = es[0].isIntersecting; }).observe(feedEl);
  if (!reduce) setInterval(function () { if (feedVis) pushEvent(); }, 3200);

  onScroll();
})();
