(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (m) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m]; }); };
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var money = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };

  /* ---------- Logos (?logo=1|2|3) ---------- */
  var MARK_STACK = '<svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><rect x="5" y="2.5" width="18" height="5.5" rx="2.75" fill="#3DE09E"/><rect x="2" y="10.25" width="18" height="5.5" rx="2.75" fill="currentColor" opacity=".5"/><rect x="6" y="18" width="18" height="5.5" rx="2.75" fill="currentColor"/></svg>';
  var MARK_MONO = '<svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><rect width="28" height="28" rx="8" fill="#3DE09E"/><rect x="7" y="6.5" width="14" height="3.6" rx="1.8" fill="#070D0B"/><rect x="7" y="6.5" width="3.6" height="9" rx="1.8" fill="#070D0B"/><rect x="7" y="12.2" width="14" height="3.6" rx="1.8" fill="#070D0B"/><rect x="17.4" y="12.2" width="3.6" height="9.3" rx="1.8" fill="#070D0B"/><rect x="7" y="17.9" width="14" height="3.6" rx="1.8" fill="#070D0B"/></svg>';
  var LOGOS = {
    '1': MARK_STACK + '<span>Stacked<b>MD</b></span>',
    '2': '<span>Stacked</span><i class="sep"></i><span style="font-weight:300">MD</span>',
    '3': MARK_MONO + '<span style="font-weight:600">Stacked<span style="font-weight:300">MD</span></span>'
  };
  var logoId = new URLSearchParams(location.search).get('logo');
  try { if (LOGOS[logoId]) localStorage.setItem('smd-logo', logoId); else logoId = localStorage.getItem('smd-logo'); } catch (e) {}
  if (!LOGOS[logoId]) logoId = '1';
  $$('[data-logo]').forEach(function (el) { el.innerHTML = LOGOS[logoId]; });
  $$('[data-logomark]').forEach(function (el) { el.innerHTML = logoId === '3' ? MARK_MONO : MARK_STACK.replace(/currentColor/g, '#fff'); });

  /* ---------- Brand theming ---------- */
  function soft(hex, amt) {
    var h = hex.replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&');
    var n = parseInt(h, 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255, a = amt || 0.9;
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
  function paint(el, b, style) {
    el.style.setProperty('--b', b.color);
    el.style.setProperty('--bs', soft(b.color));
    if (style) el.setAttribute('data-style', style); else el.removeAttribute('data-style');
    el.innerHTML = storeHTML(b);
  }

  /* ---------- Preloader ---------- */
  var pre = $('#pre'), preN = $('#preN'), started = performance.now();
  function finishLoad() {
    pre.classList.add('is-out');
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-ready');
    setTimeout(function () { pre.style.display = 'none'; }, 1100);
  }
  if (reduce) { pre.style.display = 'none'; document.body.classList.remove('is-loading'); document.body.classList.add('is-ready'); }
  else {
    (function tick(t) {
      var p = Math.min((t - started) / 1500, 1);
      preN.textContent = Math.round(100 * (1 - Math.pow(1 - p, 2)));
      if (p < 1) requestAnimationFrame(tick); else setTimeout(finishLoad, 150);
    })(started);
  }

  /* ---------- Smooth scroll (Lenis) ---------- */
  var lenis = null;
  function initLenis() {
    if (lenis || reduce || !window.Lenis || window.innerWidth < 980) return;
    lenis = new window.Lenis({ lerp: 0.1, smoothWheel: true });
    (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
    lenis.on('scroll', onScroll);
  }
  window.addEventListener('load', initLenis);
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href');
    if (id.length < 2) return;
    var t = document.querySelector(id);
    if (!t) return;
    e.preventDefault();
    nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', false);
    if (lenis) lenis.scrollTo(t, { offset: -90, duration: 1.4 });
    else window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 90, behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ---------- Top bar rotator ---------- */
  var rot = $$('#topRot span'), ri = 0;
  setInterval(function () {
    var cur = rot[ri]; ri = (ri + 1) % rot.length; var nx = rot[ri];
    cur.classList.remove('is-on'); cur.classList.add('is-out');
    nx.classList.remove('is-out'); nx.classList.add('is-on');
    setTimeout(function () { cur.classList.remove('is-out'); }, 700);
  }, 4200);

  /* ---------- Hero brand switcher ---------- */
  var heroStore = $('#heroBrowser [data-store]'), heroUrl = $('#heroBrowser [data-url]'), chips = $('#heroChips');
  var heroIdx = 0, heroTimer = null, CYCLE = 4800, heroVisible = true, toast = $('.t2'), toastBrand = $('#toastBrand');
  root.style.setProperty('--cycle', CYCLE + 'ms');
  BRANDS.slice(0, 4).forEach(function (b, i) {
    var c = document.createElement('button');
    c.className = 'chip'; c.type = 'button'; c.setAttribute('role', 'tab');
    c.innerHTML = '<i style="background:' + b.color + '">' + esc(initial(b.name)) + '</i>' + esc(b.short);
    c.addEventListener('click', function () { showHero(i, true); });
    chips.appendChild(c);
  });
  function showHero(i, manual) {
    heroIdx = i; var b = BRANDS[i];
    heroStore.classList.add('is-fade');
    setTimeout(function () {
      paint(heroStore, b); heroUrl.textContent = b.url; heroStore.classList.remove('is-fade');
      toastBrand.textContent = 'New customer · ' + b.short;
      toast.classList.remove('is-pop'); void toast.offsetWidth; toast.classList.add('is-pop');
    }, manual === 'init' ? 0 : 260);
    if (!studioTouched) setBrand(b.color, null);
    $$('.chip', chips).forEach(function (c, k) {
      c.classList.remove('is-on'); c.setAttribute('aria-selected', k === i);
      if (k === i) { void c.offsetWidth; c.classList.add('is-on'); }
    });
    clearTimeout(heroTimer);
    if (heroVisible) heroTimer = setTimeout(function () { showHero((heroIdx + 1) % 4); }, manual === true ? CYCLE * 2 : CYCLE);
  }
  var studioTouched = false;
  showHero(0, 'init');
  new IntersectionObserver(function (en) {
    heroVisible = en[0].isIntersecting;
    clearTimeout(heroTimer);
    if (heroVisible) heroTimer = setTimeout(function () { showHero((heroIdx + 1) % 4); }, CYCLE);
  }).observe($('#hero'));

  // 3D tilt
  var rig = $('#rig'), hero = $('#hero');
  if (!reduce && window.matchMedia('(hover:hover)').matches) {
    hero.addEventListener('mousemove', function (e) {
      var x = e.clientX / window.innerWidth - 0.5, y = e.clientY / window.innerHeight - 0.5;
      rig.style.setProperty('--ry', (-16 + x * 14).toFixed(2) + 'deg');
      rig.style.setProperty('--rx', (10 - y * 10).toFixed(2) + 'deg');
    });
    hero.addEventListener('mouseleave', function () { rig.style.removeProperty('--ry'); rig.style.removeProperty('--rx'); });
  }

  /* ---------- Brand Studio ---------- */
  var SW = ['#C2577A', '#2F62A8', '#C27238', '#1E7A55', '#9A4FA8', '#0E8A94', '#B8433A', '#1F2421'];
  var FOCUS = {
    wellness: { tag: "Women's Wellness", h: 'Feel Like Yourself Again', p: 'Doctor-prescribed hormone, weight and skin care, delivered to your door', products: [['Semaglutide', 'Weekly injection', '$249'], ['Estradiol', 'Hormone support', '$149'], ['GHK-Cu Cream', 'Skin and hair', '$175']] },
    men: { tag: "Men's Health", h: 'Perform at Your Peak', p: 'Hormone, recovery and energy treatments, prescribed online', products: [['Testosterone', 'Includes labs', '$199'], ['BPC-157', 'Recovery and repair', '$199'], ['Tirzepatide', 'Weekly injection', '$299']] },
    aging: { tag: 'Healthy Aging', h: 'Age Well, Feel Better', p: 'Longevity and cellular health treatments from licensed providers', products: [['NAD+', 'Energy and aging', '$149'], ['Epitalon', 'Cellular health', '$199'], ['Glutathione', 'Healthy aging', '$149']] },
    fit: { tag: 'Fitness', h: 'Train Hard. Recover Better', p: 'Weight loss and recovery support for your members, prescribed online', products: [['Tirzepatide', 'Weekly injection', '$299'], ['Sermorelin', 'Body composition', '$199'], ['TB-500', 'Recovery and repair', '$199']] }
  };
  var S = { name: "Kate's Health and Wellness", color: SW[0], style: 'modern', focus: 'wellness' };
  var sName = $('#sName'), sSw = $('#sSw'), sCta = $('#sCta'), bookBrand = $('#bookBrand'), wizBiz = $('#wizBiz');
  SW.forEach(function (c, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.style.setProperty('--c', c); b.setAttribute('aria-label', 'Brand color ' + c);
    if (i === 0) b.className = 'is-on';
    b.addEventListener('click', function () { pickColor(c); });
    sSw.appendChild(b);
  });
  var custom = document.createElement('label');
  custom.title = 'Pick any color';
  custom.innerHTML = '<input type="color" value="#C2577A" aria-label="Pick any brand color">';
  sSw.appendChild(custom);
  $('input', custom).addEventListener('input', function (e) { pickColor(e.target.value); });
  function pickColor(c) {
    S.color = c;
    $$('button', sSw).forEach(function (x) { x.classList.toggle('is-on', x.style.getPropertyValue('--c') === c); });
    touch(); renderStudio();
  }
  function bindSeg(id, key) {
    $$('#' + id + ' button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        S[key] = btn.getAttribute('data-v');
        $$('#' + id + ' button').forEach(function (x) { x.classList.toggle('is-on', x === btn); });
        touch(); renderStudio();
      });
    });
  }
  bindSeg('sStyle', 'style'); bindSeg('sFocus', 'focus');
  sName.addEventListener('input', function () { S.name = sName.value.trim() || 'Your Brand'; touch(); renderStudio(); });
  $('#sRand').addEventListener('click', function () {
    var names = ['Elevate Wellness Co.', 'Vital Peak Health', 'Luna Skin Clinic', 'Forge Performance', 'Harbor Health Studio', 'Radiant You Wellness'];
    var focus = ['aging', 'men', 'wellness', 'fit', 'wellness', 'aging'];
    var i = Math.floor(Math.random() * names.length);
    S.name = names[i]; sName.value = S.name;
    S.focus = focus[i]; $$('#sFocus button').forEach(function (x) { x.classList.toggle('is-on', x.getAttribute('data-v') === S.focus); });
    S.style = ['modern', 'classic', 'bold'][Math.floor(Math.random() * 3)]; $$('#sStyle button').forEach(function (x) { x.classList.toggle('is-on', x.getAttribute('data-v') === S.style); });
    pickColor(SW[Math.floor(Math.random() * (SW.length - 1))]);
  });
  function touch() { studioTouched = true; }
  function renderStudio() {
    var f = FOCUS[S.focus];
    var b = { name: S.name, color: S.color, tag: f.tag, h: f.h, p: f.p, products: f.products };
    paint($('.browser--studio [data-store]'), b, S.style);
    paint($('[data-store-phone]'), b, S.style);
    var slug = S.name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 26) || 'yourbrand';
    $('.browser--studio [data-url]').textContent = slug + '.com';
    sCta.innerHTML = 'Launch ' + esc(S.name) + ' <span class="btn__arr">→</span>';
    if (studioTouched) {
      setBrand(S.color, S.name);
      bookBrand.textContent = S.name;
      if (!wizBiz.dataset.edited) wizBiz.value = S.name;
    }
  }
  wizBiz.addEventListener('input', function () { wizBiz.dataset.edited = 1; });
  renderStudio();

  /* ---------- Earnings calculator ---------- */
  var rC = $('#rCust'), rA = $('#rAov'), rS = $('#rStay'), chart = $('#eChart');
  for (var i = 0; i < 12; i++) chart.appendChild(document.createElement('i'));
  var shown = { m: 0, y: 0 };
  function fill(r) { r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%'); }
  function calc() {
    var c = +rC.value, a = +rA.value, s = +rS.value, months = [], year = 0;
    for (var m = 1; m <= 12; m++) { var act = c * Math.min(m, s); months.push(act); year += act * a; }
    var last = months[11], max = Math.max.apply(null, months);
    $('#vCust').textContent = c; $('#vAov').textContent = '$' + a; $('#vStay').textContent = s;
    [rC, rA, rS].forEach(fill);
    $$('i', chart).forEach(function (bar, k) { bar.style.height = Math.max(4, months[k] / max * 100) + '%'; });
    tween(shown, 'm', last * a, $('#oMonth'), money);
    tween(shown, 'y', year, $('#oYear'), money);
    $('#oActive').textContent = last.toLocaleString('en-US');
  }
  function tween(obj, k, to, el, fmt) {
    var from = obj[k], t0 = performance.now();
    obj[k] = to;
    (function step(t) {
      var p = Math.min((t - t0) / 600, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(from + (to - from) * e);
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }
  [rC, rA, rS].forEach(function (r) { r.addEventListener('input', calc); });

  /* ---------- Product bento ---------- */
  var CAT = [
    { n: 'Weight Loss and Body Composition', k: 'Most requested', size: 'xl', t: '#DDF6E9', a: '#0F7E55', items: ['Tirzepatide', 'Semaglutide', 'Sermorelin'] },
    { n: 'Hormone Health', k: 'Men and women', size: 'w', t: '#F6E7EC', a: '#B04A6C', items: ['Testosterone', 'Estradiol', 'Progesterone', "Women's Hormone Health"] },
    { n: 'Healthy Aging', k: 'Longevity', t: '#ECE9FB', a: '#5A4FC2', items: ['NAD+', 'Glutathione', 'Epitalon', 'MOTS-C|soon'] },
    { n: 'Recovery and Repair', k: 'Active lifestyles', t: '#E3EEF8', a: '#2F62A8', items: ['BPC-157', 'TB-500', 'Blends'] },
    { n: 'Hair and Skin Health', k: 'Med spa favorite', size: 'w', t: '#F8EDE2', a: '#C27238', items: ['GHK-Cu Body Cream', 'GHK-Cu Face Cream', 'GHK-Cu + Epitalon', 'Complete Skin Stack'] },
    { n: 'Cognitive Health', k: 'Focus', t: '#EEF0EA', a: '#5B6B3A', items: ['Semax'] },
    { n: 'Gut Health', k: 'Inflammation', t: '#FBF1D9', a: '#A07A12', items: ['BPC-157 + KPV + TB-500', 'BPC-157'] },
    { n: 'Supplements', k: 'No prescription', size: 'w', t: '#E9F1EE', a: '#1E7A55', items: ['All-in-One Daily Supplement', 'Longevity Supplement|soon'] }
  ];
  var bento = $('#bento');
  CAT.forEach(function (c) {
    var t = document.createElement('article');
    t.className = 'tile rv' + (c.size ? ' tile--' + c.size : '');
    t.style.setProperty('--t', c.t); t.style.setProperty('--a', c.a);
    t.innerHTML = '<span class="tile__k">' + esc(c.k) + '</span><h3>' + esc(c.n) + '</h3><span class="tile__n">' + c.items.length + ' products</span>' +
      '<div class="tile__chips">' + c.items.map(function (x) { var p = x.split('|'); return '<span' + (p[1] ? ' class="soon"' : '') + '>' + esc(p[0]) + (p[1] ? ' · Soon' : '') + '</span>'; }).join('') + '</div>' +
      '<div class="tile__art">' + vial() + vial() + vial() + '</div>';
    bento.appendChild(t);
  });
  var ctaTile = document.createElement('article');
  ctaTile.className = 'tile tile--w tile--cta rv';
  ctaTile.innerHTML = '<span class="tile__k" style="color:var(--mint);opacity:1">New products added regularly</span><h3>Want a product that isn\'t listed? Ask us on your call</h3><a href="#book" class="btn btn--mint btn--sm" data-book>Book a Free Consultation <span class="btn__arr">→</span></a>';
  bento.appendChild(ctaTile);

  /* ---------- Partner showcase ---------- */
  var track = $('#showTrack');
  function showCard(b) {
    var d = document.createElement('a');
    d.href = '#book'; d.className = 'shw';
    d.innerHTML = '<div class="shw__frame"><div class="store"></div></div><div class="shw__info"><i style="background:' + b.color + '">' + esc(initial(b.name)) + '</i><div><b>' + esc(b.name) + '</b><span>' + esc(b.tag) + ' · ' + esc(b.url) + '</span></div></div>';
    paint($('.store', d), b);
    return d;
  }
  function youCard() {
    var d = document.createElement('a');
    d.href = '#book'; d.className = 'shw shw--you';
    d.innerHTML = '<span class="plus">+</span><b>Your Brand Here</b><span>Launch on StackedMD in weeks</span><span class="btn btn--ink btn--sm">Book a Consultation</span>';
    return d;
  }
  for (var rep = 0; rep < 2; rep++) {
    BRANDS.forEach(function (b, k) { track.appendChild(showCard(b)); if (k === 2) track.appendChild(youCard()); });
    track.appendChild(youCard());
  }
  $$('.shw', track).slice(track.children.length / 2).forEach(function (n) { n.setAttribute('aria-hidden', 'true'); n.tabIndex = -1; });

  /* ---------- Booking wizard ---------- */
  var wiz = { step: 0, type: '', when: '', day: '', time: '' };
  var panes = $$('.wiz__p'), back = $('#wizBack');
  function go(n) {
    wiz.step = n;
    panes.forEach(function (p) { p.classList.toggle('is-on', +p.getAttribute('data-p') === n); });
    $('#wizBar').style.width = Math.min(100, (n + 1) * 25) + '%';
    $('#wizStep').textContent = n < 4 ? 'Step ' + (n + 1) + ' of 4' : 'All set';
    back.hidden = n === 0 || n === 4;
  }
  $$('.wiz__opts').forEach(function (g) {
    var key = g.getAttribute('data-key');
    $$('button', g).forEach(function (b) {
      b.type = 'button';
      b.addEventListener('click', function () {
        wiz[key] = b.textContent;
        $$('button', g).forEach(function (x) { x.classList.toggle('is-on', x === b); });
        setTimeout(function () { go(wiz.step + 1); }, 260);
      });
    });
  });
  back.addEventListener('click', function () { go(Math.max(0, wiz.step - 1)); });
  var days = $('#calDays'), times = $('#calTimes'), next2 = $('#wizNext2');
  var DN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var d = new Date(), cnt = 0; d.setHours(12);
  while (cnt < 5) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0 || d.getDay() === 6) continue;
    (function (dd) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'cal__day';
      b.innerHTML = '<small>' + DN[dd.getDay()] + '</small><b>' + dd.getDate() + '</b>';
      b.addEventListener('click', function () { wiz.day = DN[dd.getDay()] + ', ' + MN[dd.getMonth()] + ' ' + dd.getDate(); $$('.cal__day', days).forEach(function (x) { x.classList.toggle('is-on', x === b); }); canNext(); });
      days.appendChild(b);
    })(new Date(d)); cnt++;
  }
  ['9:00 AM', '10:30 AM', '12:00 PM', '1:30 PM', '3:00 PM', '4:30 PM'].forEach(function (t) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'cal__time'; b.textContent = t;
    b.addEventListener('click', function () { wiz.time = t; $$('.cal__time', times).forEach(function (x) { x.classList.toggle('is-on', x === b); }); canNext(); });
    times.appendChild(b);
  });
  function canNext() {
    next2.disabled = !(wiz.day && wiz.time);
    if (wiz.day && wiz.time) next2.innerHTML = 'Continue with ' + esc(wiz.day) + ' at ' + esc(wiz.time) + ' <span class="btn__arr">→</span>';
  }
  next2.addEventListener('click', function () { go(3); });
  $('#wizForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, ok = true;
    [f.name, f.email].forEach(function (inp) {
      var bad = !inp.value.trim() || (inp.type === 'email' && !/^\S+@\S+\.\S+$/.test(inp.value));
      inp.classList.toggle('is-err', bad); if (bad) ok = false;
    });
    if (!ok) return;
    var first = f.name.value.trim().split(' ')[0];
    $('#wizSum').textContent = 'Thanks ' + first + '! Your free consultation is set for ' + wiz.day + ' at ' + wiz.time + ' (Central). We\'ll send the video link to ' + f.email.value.trim() + '.';
    go(4);
    try { sessionStorage.setItem('smd-booked', 1); } catch (er) {}
  });

  /* ---------- Reveals + counters ---------- */
  var io = new IntersectionObserver(function (en) {
    en.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      $$('[data-count]', e.target).forEach(countUp);
      $$('[data-money]', e.target).forEach(countUp);
      if (e.target.id === 'eTrigger') calc();
      io.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('.rv, .race').forEach(function (el) { io.observe(el); });
  var earnCard = $('.earn__card'); earnCard.id = 'eTrigger'; io.observe(earnCard);
  // stagger siblings
  $$('.stats__row, .bento, .obento, .steps').forEach(function (g) { $$('.rv', g).forEach(function (el, k) { el.style.transitionDelay = (k * 0.07) + 's'; }); });
  function countUp(el) {
    if (el.dataset.done) return; el.dataset.done = 1;
    var isMoney = el.hasAttribute('data-money'), end = +(el.getAttribute('data-count') || el.getAttribute('data-money')), t0 = performance.now();
    (function step(t) {
      var p = Math.min((t - t0) / 1600, 1), v = end * (1 - Math.pow(1 - p, 4));
      el.textContent = isMoney ? money(v) : Math.round(v);
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* ---------- Sticky scroll scenes ---------- */
  var stackx = $('#platform'), steps = $$('#stackSteps article'), layers = $$('#iso .iso__l'), stackBar = $('#stackBar');
  layers.forEach(function (l) { l.style.setProperty('--z', ((4 - +l.getAttribute('data-l')) * 64) + 'px'); });
  var hzSec = $('#care'), hzTrack = $('#hzTrack'), hzBar = $('#hzBar'), hzN = $('#hzN');
  var hdr = $('#hdr'), dock = $('#dock'), book = $('#book'), ftr = $('.ftr');
  var big = function () { return window.innerWidth > 980; };
  function prog(sec) {
    var r = sec.getBoundingClientRect(), total = sec.offsetHeight - window.innerHeight;
    return Math.min(1, Math.max(0, -r.top / total));
  }
  function onScroll() {
    var y = window.scrollY;
    hdr.classList.toggle('is-solid', y > 30);

    if (big()) {
      var p = prog(stackx), k = Math.min(4, Math.floor(p * 5.4));
      steps.forEach(function (s, i) { s.classList.toggle('is-on', i === k); });
      layers.forEach(function (l) { var step = 4 - +l.getAttribute('data-l'); l.classList.toggle('is-in', step <= k); l.classList.toggle('is-on', step === k); });
      stackBar.style.width = (p * 100) + '%';
      stackx.classList.toggle('is-done', p > 0.85);

      var hp = prog(hzSec), dist = hzTrack.scrollWidth - window.innerWidth + Math.max(32, (window.innerWidth - 1240) / 2 + 32);
      hzTrack.style.transform = 'translate3d(' + (-hp * Math.max(0, dist)) + 'px,0,0)';
      hzBar.style.width = (hp * 100) + '%';
      hzN.textContent = '0' + (Math.min(3, Math.floor(hp * 3.999)) + 1);
    }

    var heroBottom = hero.offsetTop + hero.offsetHeight - 120;
    var bookTop = book.getBoundingClientRect().top, ftrTop = ftr.getBoundingClientRect().top;
    dock.classList.toggle('is-on', y > heroBottom && bookTop > window.innerHeight * 0.85 && ftrTop > window.innerHeight);
  }
  function staticScenes() {
    if (big()) return;
    steps.forEach(function (s) { s.classList.remove('is-on'); });
    layers.forEach(function (l) { l.classList.add('is-in'); l.classList.toggle('is-on', l.getAttribute('data-l') === '0'); });
    hzTrack.style.transform = '';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { staticScenes(); onScroll(); });
  staticScenes(); onScroll();

  /* ---------- Menu ---------- */
  var burger = $('#burger'), nav = $('#nav');
  burger.addEventListener('click', function () { var o = nav.classList.toggle('is-open'); burger.setAttribute('aria-expanded', o); });

  /* ---------- Magnetic buttons ---------- */
  if (!reduce && window.matchMedia('(hover:hover)').matches) {
    $$('.btn--mag').forEach(function (b) {
      b.addEventListener('mousemove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.18) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.28) + 'px)';
      });
      b.addEventListener('mouseleave', function () { b.style.transform = ''; });
    });
  }

  /* ---------- Exit intent (desktop, once per session) ---------- */
  var exit = $('#exit'), armed = false;
  setTimeout(function () { armed = true; }, 12000);
  function seen() { try { return sessionStorage.getItem('smd-exit') || sessionStorage.getItem('smd-booked'); } catch (e) { return false; } }
  document.addEventListener('mouseout', function (e) {
    if (!armed || e.relatedTarget || e.clientY > 8 || seen() || window.innerWidth < 980) return;
    exit.hidden = false; try { sessionStorage.setItem('smd-exit', 1); } catch (er) {}
  });
  function closeExit() { exit.hidden = true; }
  $('#exitX').addEventListener('click', closeExit);
  exit.addEventListener('click', function (e) { if (e.target === exit) closeExit(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeExit(); });
  $('#exitForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var inp = $('input', e.target);
    if (!/^\S+@\S+\.\S+$/.test(inp.value)) { inp.focus(); return; }
    e.target.hidden = true; $('#exitOk').hidden = false;
    setTimeout(closeExit, 2600);
  });
})();
