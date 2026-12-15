(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (m) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m]; }); };

  /* ---------- Logo concepts (switch with ?logo=1|2|3) ---------- */
  var MARK_STACK = '<svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><rect x="5" y="2.5" width="18" height="5.5" rx="2.75" fill="#35C98F"/><rect x="2" y="10.25" width="18" height="5.5" rx="2.75" fill="currentColor" opacity=".5"/><rect x="6" y="18" width="18" height="5.5" rx="2.75" fill="currentColor"/></svg>';
  var MARK_MONO = '<svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><rect width="28" height="28" rx="8" fill="#35C98F"/><rect x="7" y="6.5" width="14" height="3.6" rx="1.8" fill="#0C1613"/><rect x="7" y="6.5" width="3.6" height="9" rx="1.8" fill="#0C1613"/><rect x="7" y="12.2" width="14" height="3.6" rx="1.8" fill="#0C1613"/><rect x="17.4" y="12.2" width="3.6" height="9.3" rx="1.8" fill="#0C1613"/><rect x="7" y="17.9" width="14" height="3.6" rx="1.8" fill="#0C1613"/></svg>';
  var LOGOS = {
    '1': MARK_STACK + '<span>Stacked<b>MD</b></span>',
    '2': '<span>Stacked</span><i class="sep"></i><span style="font-weight:300">MD</span>',
    '3': MARK_MONO + '<span style="font-weight:600">Stacked<span style="font-weight:300">MD</span></span>'
  };
  var params = new URLSearchParams(location.search);
  var logoId = params.get('logo');
  try {
    if (logoId && LOGOS[logoId]) localStorage.setItem('smd-logo', logoId);
    else logoId = localStorage.getItem('smd-logo');
  } catch (e) {}
  if (!LOGOS[logoId]) logoId = '1';
  $$('[data-logo]').forEach(function (el) { if (!el.hasAttribute('data-logo-fixed')) el.innerHTML = LOGOS[logoId]; });
  $$('[data-logo-fixed]').forEach(function (el) { el.innerHTML = LOGOS[el.getAttribute('data-logo-fixed')]; });
  $$('[data-logo-mark]').forEach(function (el) { el.innerHTML = logoId === '3' ? MARK_MONO : MARK_STACK.replace(/currentColor/g, '#fff'); el.style.color = '#fff'; });

  /* ---------- Storefront mockup ---------- */
  var BRANDS = [
    { id: 'kate', name: "Kate's Health and Wellness", short: 'Kate’s', color: '#B5536B', soft: '#F8EAEE', url: 'kateshealthandwellness.com', tag: "Women's Wellness",
      h: 'Feel Like Yourself Again', p: 'Doctor-prescribed hormone, weight and skin care, delivered to your door',
      products: [['Semaglutide', 'Weekly injection', '$249'], ['Estradiol', 'Hormone support', '$149'], ['GHK-Cu Cream', 'Skin and hair', '$175']] },
    { id: 'summit', name: 'Summit Performance Health', short: 'Summit', color: '#2F5D8A', soft: '#E6EEF7', url: 'summitperformance.health', tag: "Men's Health",
      h: 'Perform at Your Peak', p: 'Hormone, recovery and energy treatments, prescribed online by licensed providers',
      products: [['Testosterone', 'Includes labs', '$199'], ['BPC-157', 'Recovery and repair', '$199'], ['NAD+', 'Energy and aging', '$149']] },
    { id: 'glow', name: 'Glow Aesthetics Co.', short: 'Glow', color: '#B9733F', soft: '#F7EDE3', url: 'glowaesthetics.co', tag: 'Med Spa',
      h: 'Healthy Aging, Simplified', p: 'Clinical skin and longevity treatments your clients can continue at home',
      products: [['GHK-Cu Cream', 'Skin and hair', '$175'], ['Epitalon', 'Cellular health', '$199'], ['Glutathione', 'Healthy aging', '$149']] },
    { id: 'iron', name: 'Ironline Fitness', short: 'Ironline', color: '#1F4D3A', soft: '#E3EEE8', url: 'ironlinefitness.com', tag: 'Gym and Fitness',
      h: 'Train Hard. Recover Better', p: 'Weight loss and recovery support for members, prescribed online',
      products: [['Tirzepatide', 'Weekly injection', '$299'], ['Sermorelin', 'Body composition', '$199'], ['TB-500', 'Recovery and repair', '$199']] }
  ];

  function initial(name) { var m = String(name).trim().match(/[A-Za-z0-9]/); return m ? m[0].toUpperCase() : 'Y'; }
  function vial() { return '<span class="vial"><i></i></span>'; }

  function storeHTML(b) {
    var cards = b.products.map(function (p) {
      return '<div class="pcard"><div class="pcard__img">' + vial() + '</div><b>' + esc(p[0]) + '</b><small>' + esc(p[1]) + '</small><div class="pcard__row"><span>' + esc(p[2]) + '/mo</span><em>Learn More</em></div></div>';
    }).join('');
    return '' +
      '<div class="store__nav"><span class="store__logo"><span class="store__mark">' + esc(initial(b.name)) + '</span>' + esc(b.name) + '</span>' +
      '<span class="store__links"><span>Products</span><span>How It Works</span><span>FAQ</span></span><span class="store__cta">Get Started</span></div>' +
      '<div class="store__hero"><div><span class="store__tag">' + esc(b.tag) + '</span><div class="store__h">' + esc(b.h) + '</div><p class="store__p">' + esc(b.p) + '</p>' +
      '<div class="store__btns"><span>Shop Treatments</span><span>Free Consultation</span></div></div>' +
      '<div class="store__visual"><span class="store__badge">Doctor prescribed</span>' + vial() + vial() + vial() + '</div></div>' +
      '<div class="store__grid">' + cards + '</div>';
  }
  function paint(el, b) {
    el.style.setProperty('--b', b.color);
    el.style.setProperty('--bs', b.soft);
    el.innerHTML = storeHTML(b);
  }
  function setUrl(scope, url) { $$('[data-url]', scope).forEach(function (u) { u.textContent = url; }); }

  /* ---------- Hero brand switcher ---------- */
  var heroStore = $('.hero [data-store]');
  var chipsWrap = $('#heroChips');
  var heroIdx = 0, heroTimer = null, CYCLE = 4500;
  BRANDS.forEach(function (b, i) {
    var c = document.createElement('button');
    c.className = 'chip';
    c.setAttribute('role', 'tab');
    c.innerHTML = '<i style="background:' + b.color + '">' + esc(initial(b.name)) + '</i>' + esc(b.short);
    c.addEventListener('click', function () { showHero(i, true); });
    chipsWrap.appendChild(c);
  });
  document.documentElement.style.setProperty('--cycle', CYCLE + 'ms');
  function showHero(i, manual) {
    heroIdx = i;
    var b = BRANDS[i];
    heroStore.classList.add('is-fading');
    setTimeout(function () {
      paint(heroStore, b);
      setUrl($('#heroBrowser'), b.url);
      heroStore.classList.remove('is-fading');
    }, manual === 'init' ? 0 : 220);
    $$('.chip', chipsWrap).forEach(function (c, k) {
      c.classList.remove('is-on');
      c.setAttribute('aria-selected', k === i);
      if (k === i) { void c.offsetWidth; c.classList.add('is-on'); }
    });
    clearTimeout(heroTimer);
    heroTimer = setTimeout(function () { showHero((heroIdx + 1) % BRANDS.length); }, manual === true ? CYCLE * 2 : CYCLE);
  }
  showHero(0, 'init');

  /* ---------- Website customiser ---------- */
  var SWATCHES = [['#B5536B', '#F8EAEE'], ['#2F5D8A', '#E6EEF7'], ['#B9733F', '#F7EDE3'], ['#1F4D3A', '#E3EEE8'], ['#6A4C9C', '#EFEAF6'], ['#0E7C86', '#E1F1F2'], ['#1D1F21', '#EDEDEB']];
  var FOCUS = {
    wellness: { tag: "Women's Wellness", h: 'Feel Like Yourself Again', p: 'Doctor-prescribed hormone, weight and skin care, delivered to your door',
      products: [['Semaglutide', 'Weekly injection', '$249'], ['Estradiol', 'Hormone support', '$149'], ['GHK-Cu Cream', 'Skin and hair', '$175']] },
    performance: { tag: "Men's Health", h: 'Perform at Your Peak', p: 'Hormone, recovery and energy treatments, prescribed online',
      products: [['Testosterone', 'Includes labs', '$199'], ['BPC-157', 'Recovery and repair', '$199'], ['Tirzepatide', 'Weekly injection', '$299']] },
    aging: { tag: 'Healthy Aging', h: 'Age Well, Feel Better', p: 'Longevity and cellular health treatments from licensed providers',
      products: [['NAD+', 'Energy and aging', '$149'], ['Epitalon', 'Cellular health', '$199'], ['Glutathione', 'Healthy aging', '$149']] }
  };
  var cState = { name: "Kate's Health and Wellness", sw: 0, focus: 'wellness' };
  var cName = $('#cName'), swWrap = $('#cSwatches');
  SWATCHES.forEach(function (s, i) {
    var b = document.createElement('button');
    b.className = 'sw' + (i === 0 ? ' is-on' : '');
    b.style.setProperty('--c', s[0]);
    b.setAttribute('aria-label', 'Brand color ' + s[0]);
    b.addEventListener('click', function () {
      cState.sw = i;
      $$('.sw', swWrap).forEach(function (x, k) { x.classList.toggle('is-on', k === i); });
      renderCustom();
    });
    swWrap.appendChild(b);
  });
  $$('#cFocus button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      cState.focus = btn.getAttribute('data-f');
      $$('#cFocus button').forEach(function (x) { x.classList.toggle('is-on', x === btn); });
      renderCustom();
    });
  });
  cName.addEventListener('input', function () { cState.name = cName.value || 'Your Brand'; renderCustom(); });
  function renderCustom() {
    var f = FOCUS[cState.focus], s = SWATCHES[cState.sw];
    var slug = cState.name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 24) || 'yourbrand';
    var b = { name: cState.name, color: s[0], soft: s[1], tag: f.tag, h: f.h, p: f.p, products: f.products };
    paint($('#website [data-store]'), b);
    paint($('[data-store-phone]'), b);
    setUrl($('#website'), slug + '.com');
  }
  renderCustom();

  /* ---------- Stack ---------- */
  var stackItems = $$('#stackList li'), layers = $$('#layers .layer'), stackTimer, stackIdx = 0, stackUser = false;
  function setStack(i) {
    stackIdx = i;
    stackItems.forEach(function (li, k) { li.classList.toggle('is-on', k === i); });
    layers.forEach(function (l, k) { l.classList.toggle('is-on', k === i); });
  }
  stackItems.forEach(function (li, i) {
    li.addEventListener('click', function () { stackUser = true; clearInterval(stackTimer); setStack(i); });
    li.addEventListener('mouseenter', function () { if (window.matchMedia('(hover:hover)').matches) { stackUser = true; clearInterval(stackTimer); setStack(i); } });
  });
  setStack(0);

  /* ---------- Products ---------- */
  var CATALOG = [
    { n: 'Weight Loss', t: 'Weight Loss and Body Composition', d: 'The most requested treatments in telehealth, prescribed and shipped for you', items: [['Tirzepatide', 'Weekly injection', 'Prescription'], ['Semaglutide', 'Weekly injection', 'Prescription'], ['Sermorelin', 'Body composition', 'Prescription']] },
    { n: 'Hormone Health', t: 'Hormone Health', d: 'Hormone support for men and women, with labs where needed', items: [['Testosterone', 'Includes labs', 'Prescription'], ['Estradiol', "Women's hormone support", 'Prescription'], ['Progesterone', 'Tablets', 'Prescription'], ["Women's Hormone Health", 'Hormone support', 'Prescription']] },
    { n: 'Healthy Aging', t: 'Healthy Aging', d: 'Longevity and cellular health for customers who want to age well', items: [['NAD+', 'Energy and cellular health', 'Prescription'], ['Glutathione', 'Antioxidant support', 'Prescription'], ['Epitalon', 'Cellular health', 'Prescription'], ['MOTS-C', 'Metabolic health', 'Coming Soon']] },
    { n: 'Recovery and Repair', t: 'Recovery and Tissue Repair', d: 'Popular with gyms, trainers and active customers', items: [['BPC-157', 'Recovery and repair', 'Prescription'], ['TB-500', 'Recovery and repair', 'Prescription'], ['BPC-157 + TB-500 Blend', 'Recovery stack', 'Prescription']] },
    { n: 'Hair and Skin', t: 'Hair and Skin Health', d: 'A natural fit for med spas and aesthetics brands', items: [['GHK-Cu Body Cream', 'Skin and hair health', 'Prescription'], ['GHK-Cu Face Cream', 'Skin health', 'Prescription'], ['GHK-Cu + Epitalon', 'Skin and cellular health', 'Prescription'], ['GHK-Cu + BPC-157 + TB-500', 'Complete skin stack', 'Prescription']] },
    { n: 'Cognitive', t: 'Cognitive Health', d: 'Focus and mental clarity support', items: [['Semax', '50 mg nasal spray', 'Prescription']] },
    { n: 'Gut Health', t: 'Gut Health and Inflammation', d: 'Support for digestion and the gut lining', items: [['BPC-157 + KPV + TB-500', 'Gut lining support', 'Prescription'], ['BPC-157', 'Gut lining', 'Prescription']] },
    { n: 'Supplements', t: 'Supplements', d: 'No prescription needed. Easy add-ons for every customer', items: [['All-in-One Daily Supplement', 'Vitamins, minerals and electrolytes', 'Supplement'], ['Longevity Supplement', 'Daily healthy aging support', 'Coming Soon']] }
  ];
  var tabs = $('#catTabs'), panel = $('#catPanel');
  CATALOG.forEach(function (c, i) {
    var b = document.createElement('button');
    b.className = 'cat__tab';
    b.setAttribute('role', 'tab');
    b.innerHTML = esc(c.n) + '<small>' + c.items.length + '</small>';
    b.addEventListener('click', function () { showCat(i); });
    tabs.appendChild(b);
  });
  function showCat(i) {
    var c = CATALOG[i];
    $$('.cat__tab', tabs).forEach(function (t, k) { t.classList.toggle('is-on', k === i); t.setAttribute('aria-selected', k === i); });
    panel.innerHTML = '<div class="cat__intro"><h3>' + esc(c.t) + '</h3><p>' + esc(c.d) + '</p></div><div class="plist">' +
      c.items.map(function (p, k) {
        return '<div class="prow" style="animation-delay:' + (k * 60) + 'ms">' + vial() + '<div><b>' + esc(p[0]) + '</b><span>' + esc(p[1]) + '</span></div><em' + (p[2] === 'Coming Soon' ? ' class="soon"' : '') + '>' + esc(p[2]) + '</em></div>';
      }).join('') + '</div>';
  }
  showCat(0);

  /* ---------- Partners ---------- */
  var grid = $('#partnerGrid');
  BRANDS.slice(0, 3).forEach(function (b) {
    var a = document.createElement('a');
    a.href = '#book';
    a.className = 'pt';
    a.innerHTML = '<div class="pt__shot" style="--bs:' + b.soft + '"><div class="store"></div></div><div class="pt__info"><b>' + esc(b.name) + '</b><span>' + esc(b.tag) + '<br>' + esc(b.url) + '</span></div>';
    paint($('.store', a), b);
    grid.appendChild(a);
  });
  var you = document.createElement('a');
  you.href = '#book';
  you.className = 'pt pt--you';
  you.innerHTML = '<span class="plus">+</span><b>Your Brand Here</b><span>Book a consultation to start</span>';
  grid.appendChild(you);

  /* ---------- Booking widget ---------- */
  var days = $('#calDays'), times = $('#calTimes'), go = $('#calGo'), ok = $('#calOk');
  var sel = { d: null, t: null };
  var d = new Date(); d.setHours(12);
  var DN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var count = 0;
  while (count < 5) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0 || d.getDay() === 6) continue;
    (function (dd) {
      var b = document.createElement('button');
      b.className = 'cal__day';
      b.innerHTML = '<small>' + DN[dd.getDay()] + '</small><b>' + dd.getDate() + '</b>';
      b.addEventListener('click', function () {
        sel.d = DN[dd.getDay()] + ', ' + MN[dd.getMonth()] + ' ' + dd.getDate();
        $$('.cal__day', days).forEach(function (x) { x.classList.toggle('is-on', x === b); });
        update();
      });
      days.appendChild(b);
    })(new Date(d));
    count++;
  }
  ['9:00 AM', '10:30 AM', '12:00 PM', '1:30 PM', '3:00 PM', '4:30 PM'].forEach(function (t) {
    var b = document.createElement('button');
    b.className = 'cal__time';
    b.textContent = t;
    b.addEventListener('click', function () {
      sel.t = t;
      $$('.cal__time', times).forEach(function (x) { x.classList.toggle('is-on', x === b); });
      update();
    });
    times.appendChild(b);
  });
  function update() {
    go.disabled = !(sel.d && sel.t);
    go.innerHTML = sel.d && sel.t ? 'Confirm ' + esc(sel.d) + ' at ' + esc(sel.t) + ' <span aria-hidden="true">→</span>' : (sel.d ? 'Choose a Time to Continue' : 'Choose a Day and Time');
    ok.hidden = true;
  }
  update();
  go.addEventListener('click', function () {
    ok.hidden = false;
    ok.textContent = 'Design preview: on the live site this books ' + sel.d + ' at ' + sel.t + ' straight into the team calendar';
  });

  /* ---------- Reveal + counters ---------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      if (e.target.classList.contains('journey')) $('#journeyFill').style.width = '100%';
      $$('.dash', e.target).forEach(function (dash) { dash.classList.add('is-in'); countUp($('[data-count]', dash)); });
      io.unobserve(e.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(function (el) { io.observe(el); });

  function countUp(el) {
    if (!el || el.dataset.done) return;
    el.dataset.done = 1;
    var end = +el.getAttribute('data-count'), t0 = null;
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / 1400, 1), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
      el.textContent = '$' + v.toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- Header, menu, sticky ---------- */
  var hdr = $('#hdr'), burger = $('#burger'), nav = $('#nav'), sticky = $('#sticky');
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open);
  });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', false); }); });
  var heroEl = $('.hero'), bookEl = $('#book'), ftr = $('.ftr');
  function onScroll() {
    var y = window.scrollY;
    hdr.classList.toggle('is-scrolled', y > 10);
    var past = y > heroEl.offsetTop + heroEl.offsetHeight - 200;
    var nearBook = bookEl.getBoundingClientRect().top < window.innerHeight;
    sticky.classList.toggle('is-on', past && !nearBook);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
