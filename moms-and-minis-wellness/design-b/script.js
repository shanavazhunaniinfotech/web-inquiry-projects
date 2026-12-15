/* Moms & Minis Wellness — Design B */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasG = !!(window.gsap && window.ScrollTrigger);
  var lenis = null;
  document.documentElement.classList.add('js');

  function money(v) { return '$' + (Number.isInteger(v) ? v.toLocaleString() : v.toFixed(2)); }
  function scrollToEl(el) {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -100, duration: 1.3 });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }

  /* ---------- Smooth scroll ---------- */
  if (hasG) gsap.registerPlugin(ScrollTrigger);
  if (hasG && window.Lenis && !reduce) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    document.documentElement.classList.add('lenis');
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href');
    if (id.length < 2) { e.preventDefault(); closeNav(); scrollToEl(document.body); return; }
    var el = document.getElementById(id.slice(1));
    if (!el) return;
    e.preventDefault(); closeNav();
    setTimeout(function () { scrollToEl(el); }, 30);
  });

  /* ---------- Header ---------- */
  var hdr = $('#hdr'), burger = $('#burger'), nav = $('#nav'), lastY = 0;
  function onScroll() {
    var y = window.scrollY;
    hdr.classList.toggle('is-scrolled', y > 40);
    hdr.classList.toggle('is-hidden', y > 600 && y > lastY + 4 && !document.documentElement.classList.contains('menu-open'));
    if (y < lastY - 4) hdr.classList.remove('is-hidden');
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function closeNav() {
    if (!document.documentElement.classList.contains('menu-open')) return;
    document.documentElement.classList.remove('menu-open');
    burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Open menu');
    if (lenis) lenis.start();
  }
  burger.addEventListener('click', function () {
    var open = document.documentElement.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (lenis) { open ? lenis.stop() : lenis.start(); }
  });

  // Sliding hover pill + active section
  var navPill = $('#navPill'), navLinks = $$('.hdr__nav>a');
  function pillTo(a) {
    if (!a) { navPill.style.opacity = 0; return; }
    navPill.style.opacity = 1; navPill.style.width = a.offsetWidth + 'px';
    navPill.style.transform = 'translateX(' + a.offsetLeft + 'px)';
  }
  var activeLink = null;
  navLinks.forEach(function (a) { a.addEventListener('mouseenter', function () { pillTo(a); }); });
  nav.addEventListener('mouseleave', function () { pillTo(activeLink); });
  if ('IntersectionObserver' in window) {
    var secIO = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id;
        activeLink = navLinks.filter(function (a) { return a.getAttribute('href') === '#' + id; })[0] || null;
        navLinks.forEach(function (a) { a.classList.toggle('on', a === activeLink); });
        pillTo(activeLink);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['care', 'experiences', 'pricing', 'emily', 'faq'].forEach(function (id) { var s = document.getElementById(id); if (s) secIO.observe(s); });
  }

  /* ---------- Reveal ---------- */
  var rvs = $$('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    rvs.forEach(function (el) { el.style.transition = 'opacity 1s cubic-bezier(.22,1,.36,1),transform 1s cubic-bezier(.22,1,.36,1),filter 1s cubic-bezier(.22,1,.36,1)'; });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, sib = el.parentElement ? $$(':scope>.rv', el.parentElement) : [el];
        var i = Math.max(0, sib.indexOf(el));
        el.style.transitionDelay = Math.min(i * 0.08, .4) + 's';
        el.style.opacity = 1; el.style.transform = 'none'; el.style.filter = 'none';
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    rvs.forEach(function (el) { io.observe(el); });
  } else rvs.forEach(function (el) { el.style.opacity = 1; el.style.transform = 'none'; el.style.filter = 'none'; });

  var tTime = $('.tile--time');
  if (tTime && 'IntersectionObserver' in window) {
    var tio = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { tTime.classList.add('in'); tio.disconnect(); } }, { threshold: .4 });
    tio.observe(tTime);
  } else if (tTime) tTime.classList.add('in');

  /* ---------- Care finder tabs ---------- */
  var tabs = $$('.tabs [role="tab"]'), ink = $('#tabInk');
  function inkTo(t) { ink.style.width = t.offsetWidth + 'px'; ink.style.transform = 'translateX(' + t.offsetLeft + 'px)'; }
  function selectTab(t, focus) {
    tabs.forEach(function (b) {
      var on = b === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1;
      var p = document.getElementById(b.getAttribute('aria-controls'));
      p.hidden = !on; p.classList.toggle('on', on);
      if (on) { p.classList.remove('swap'); void p.offsetWidth; p.classList.add('swap'); }
    });
    inkTo(t); if (focus) t.focus();
    var bar = t.parentElement; if (bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: t.offsetLeft - 20, behavior: 'smooth' });
  }
  tabs.forEach(function (t, i) {
    t.tabIndex = i === 0 ? 0 : -1;
    t.addEventListener('click', function () { selectTab(t); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); selectTab(tabs[(i + d + tabs.length) % tabs.length], true); }
    });
  });
  function syncInk() { var s = tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0]; if (s) inkTo(s); }
  window.addEventListener('resize', syncInk); syncInk();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { syncInk(); seg(kids); });
  // "My child is sick today" in hero opens the Sick tab too
  $$('a[href="#sick"]').forEach(function (a) { a.addEventListener('click', function () { selectTab($('#t-sick')); }); });

  /* ---------- Compare switch ---------- */
  var swOld = $('#swOld'), swNew = $('#swNew'), flipCard = $('#flipCard'), sw = $('.switch'), swK = $('.switch__k');
  function setSwitch(isNew) {
    swNew.setAttribute('aria-pressed', isNew); swOld.setAttribute('aria-pressed', !isNew);
    flipCard.classList.toggle('is-old', !isNew); flipCard.classList.toggle('is-new', isNew);
    sw.classList.toggle('old', !isNew);
    var b = isNew ? swNew : swOld;
    swK.style.width = b.offsetWidth + 'px'; swK.style.transform = 'translateX(' + (b.offsetLeft - 6) + 'px)';
  }
  swOld.addEventListener('click', function () { setSwitch(false); });
  swNew.addEventListener('click', function () { setSwitch(true); });
  setSwitch(true);
  window.addEventListener('resize', function () { setSwitch(swNew.getAttribute('aria-pressed') === 'true'); });
  // Show the "before" state briefly the first time it scrolls into view, then flip
  if ('IntersectionObserver' in window && !reduce) {
    var fio = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return; fio.disconnect();
      setSwitch(false); setTimeout(function () { setSwitch(true); }, 1600);
    }, { threshold: .5 });
    fio.observe(flipCard);
  }

  /* ---------- Family pricing ---------- */
  var kids = 1;
  function famPrice(base, cap, n) { var t = base + base * .5 * (n - 1); return cap && t > cap ? cap : t; }
  function tweenNum(el, to) {
    var from = parseFloat(el.textContent.replace(/[^0-9.]/g, '')) || 0;
    if (!hasG || reduce) { el.textContent = money(to); return; }
    var o = { v: from };
    gsap.to(o, { v: to, duration: .7, ease: 'expo.out', onUpdate: function () { el.textContent = money(Number.isInteger(to) ? Math.round(o.v) : +o.v.toFixed(2)); }, onComplete: function () { el.textContent = money(to); } });
  }
  function renderPlans() {
    $$('.amt').forEach(function (a) {
      var base = +a.dataset.base, cap = +a.dataset.cap, p = famPrice(base, cap, kids);
      tweenNum(a, p);
      var fam = a.closest('.pc').querySelector('.pc__fam');
      if (kids === 1) fam.textContent = 'per child · siblings 50% off';
      else fam.textContent = 'for ' + kids + (kids === 4 ? '+' : '') + ' children' + (cap && p === cap ? ' · family max reached' : ' · siblings 50% off');
    });
    if (cart.length) updateDrawer();
  }
  var segBtns = $$('#seg button'), segInk = $('.seg__ink');
  function seg(n) {
    var b = segBtns[n - 1];
    segBtns.forEach(function (x) { x.setAttribute('aria-checked', x === b); x.tabIndex = x === b ? 0 : -1; });
    segInk.style.transform = 'translateX(' + (b.offsetLeft - 5) + 'px)';
  }
  segBtns.forEach(function (b, i) {
    b.addEventListener('click', function () { kids = i + 1; seg(kids); renderPlans(); });
    b.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); var n = Math.min(4, Math.max(1, kids + d)); segBtns[n - 1].focus(); segBtns[n - 1].click(); }
    });
  });

  /* ---------- Savings calculator ---------- */
  var calc = { t: 1, h: 1 };
  function runCalc() {
    var t = calc.t, h = calc.h;
    $('#tOut').textContent = t; $('#hOut').textContent = h;
    var opts = [
      ['Pay per visit', 90 * t + 150 * h],
      ['Care Plan', 49 + 45 * t + 105 * h],
      ['Concierge Plan', 150 + 45 * Math.max(0, t - 2) + 105 * h],
      ['Signature Plan', 195 + 45 * Math.max(0, t - 2) + 105 * Math.max(0, h - 2)]
    ];
    var ppv = opts[0][1], best = opts.reduce(function (a, b) { return b[1] < a[1] ? b : a; });
    $('#cPlan').textContent = best[0];
    if (best[0] === 'Pay per visit') {
      $('#cSave').textContent = t + h === 0 ? 'Quiet month!' : 'Just ' + money(ppv) + ' this month';
      $('#cVs').textContent = 'A Care Plan ($49/mo) still adds texting with Emily.';
    } else {
      $('#cSave').textContent = 'Save ' + money(ppv - best[1]) + ' / month';
      $('#cVs').textContent = money(best[1]) + ' vs ' + money(ppv) + ' paying per visit';
    }
  }
  $$('[data-c]').forEach(function (b) {
    b.addEventListener('click', function () { var k = b.dataset.c; calc[k] = Math.min(8, Math.max(0, calc[k] + +b.dataset.d)); runCalc(); });
  });
  runCalc();

  /* ---------- Area checker ---------- */
  var towns = $$('#towns [data-town]');
  $('#areaForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var v = $('#areaIn').value.trim().toLowerCase(), res = $('#areaRes'), hit = null;
    if (!v) return;
    towns.forEach(function (p) { p.classList.remove('hit'); var t = p.dataset.town; if (!hit && (t === v || t.indexOf(v) === 0 || v.indexOf(t) > -1)) hit = p; });
    if (hit) { hit.classList.add('hit'); res.className = 'area__res ok'; res.textContent = '✓ Yes! Home visits are available in ' + hit.textContent + '.'; }
    else if (v.indexOf('brevard') > -1) { res.className = 'area__res ok'; res.textContent = '✓ Yes, we visit families throughout Brevard County.'; }
    else { res.className = 'area__res no'; res.textContent = 'Telehealth is available anywhere in Florida. Call us to check home visits.'; }
  });

  /* ---------- Care plan drawer ---------- */
  var CATALOG = {
    newborn:   { name: 'Newborn Care Experience', note: 'Birth – 2 months · 5 home visits', price: 1499, type: 'one', img: '../img/emily-newborn.webp' },
    firstyear: { name: 'First Year Experience', note: 'Birth – 12 months · price confirmed on call', price: null, type: 'one', img: '../img/family-1.webp' },
    care:      { name: 'The Care Plan', note: 'Texting + member pricing', base: 49, cap: 0, type: 'mem', img: '../img/svc-2.webp' },
    concierge: { name: 'The Concierge Plan', note: 'Texting + 2 telehealth / mo', base: 150, cap: 299, type: 'mem', img: '../img/emily-portrait.webp' },
    signature: { name: 'The Signature Plan', note: '2 home + 2 telehealth / mo', base: 195, cap: 350, type: 'mem', img: '../img/emily-bridge.webp' },
    coaching:  { name: 'Parent Coaching', note: 'Sleep, feeding & behavior', price: 125, type: 'one', img: '../img/svc-6.webp' },
    sports:    { name: 'Sports physical', note: 'At home, school-ready forms', price: 150, type: 'one', img: '../img/svc-1.webp' },
    wellvisit: { name: 'Well home visit', note: 'Unrushed check-up at home', price: 175, type: 'one', img: '../img/svc-5.webp' }
  };
  var cart = [], drawer = $('#drawer'), scrim = $('#scrim'), pill = $('#planPill'), lastFocus;
  function price(k) { var c = CATALOG[k]; return c.type === 'mem' ? famPrice(c.base, c.cap, kids) : c.price; }
  function add(k, silent) {
    if (cart.indexOf(k) > -1) { if (!silent) openDrawer(); return; }
    var c = CATALOG[k];
    if (c.type === 'mem') cart = cart.filter(function (x) { return CATALOG[x].type !== 'mem'; });
    if (k === 'firstyear') cart = cart.filter(function (x) { return x !== 'newborn'; });
    if (k === 'newborn') cart = cart.filter(function (x) { return x !== 'firstyear'; });
    cart.push(k); updateDrawer();
    pill.classList.remove('bump'); void pill.offsetWidth; pill.classList.add('bump');
    if (!silent) openDrawer();
  }
  function updateDrawer() {
    var mo = 0, one = 0, tbd = false;
    $('#drawerItems').innerHTML = cart.map(function (k) {
      var c = CATALOG[k], p = price(k);
      if (c.type === 'mem') mo += p; else if (p == null) tbd = true; else one += p;
      return '<li class="di"><img src="' + c.img + '" alt=""><div><b>' + c.name + '</b><small>' + (c.type === 'mem' && kids > 1 ? kids + ' children · family pricing' : c.note) + '</small></div><div class="di__r"><strong>' + (p == null ? 'TBD' : money(p) + (c.type === 'mem' ? '/mo' : '')) + '</strong><button class="di__x" data-rm="' + k + '">Remove</button></div></li>';
    }).join('');
    $('#drawerEmpty').hidden = cart.length > 0;
    $('#sumMo').textContent = money(mo);
    $('#sumOne').textContent = money(one) + (tbd ? ' + TBD' : '');
    $('#pillCount').textContent = cart.length;
    pill.hidden = cart.length === 0;
    var hasMem = cart.some(function (k) { return CATALOG[k].type === 'mem'; });
    var hasBaby = cart.indexOf('newborn') > -1 || cart.indexOf('firstyear') > -1;
    var pct = cart.length ? 50 : 6, txt = 'Add a membership to unlock 50% off telehealth & 30% off home visits';
    if (hasMem) { pct = 100; txt = '🎉 Member pricing unlocked on every extra visit'; }
    else if (hasBaby) { pct = 70; txt = 'Add a membership to keep texting Emily after the package'; }
    $('#progText').textContent = txt; $('#progBar').style.width = pct + '%';
    var ups = [];
    if (cart.indexOf('care') > -1) ups.push(['concierge', 'Upgrade to Concierge', '+' + money(price('concierge') - price('care')) + '/mo · 2 telehealth visits included']);
    if (cart.indexOf('concierge') > -1) ups.push(['signature', 'Upgrade to Signature', '+' + money(price('signature') - price('concierge')) + '/mo · 2 home visits + testing']);
    if (!hasMem) ups.push(['care', 'The Care Plan', '$49/mo · text Emily during business hours']);
    if (!hasBaby) ups.push(['newborn', 'Newborn Care Experience', '$1,499 · expecting? start from day one']);
    if (cart.indexOf('newborn') > -1) ups.push(['firstyear', 'Upgrade to First Year', 'Same care, all the way to month 12']);
    ['coaching', 'sports', 'wellvisit'].forEach(function (k) { if (cart.indexOf(k) < 0) ups.push([k, CATALOG[k].name, money(CATALOG[k].price) + ' · ' + CATALOG[k].note]); });
    $('#upsells').innerHTML = ups.slice(0, 3).map(function (u) {
      return '<div class="up"><img src="' + CATALOG[u[0]].img + '" alt=""><div><b>' + u[1] + '</b><small>' + u[2] + '</small></div><button data-up="' + u[0] + '" aria-label="Add ' + u[1] + '">+</button></div>';
    }).join('');
  }
  function openDrawer() {
    lastFocus = document.activeElement; scrim.hidden = false;
    requestAnimationFrame(function () { scrim.classList.add('on'); drawer.classList.add('on'); });
    drawer.setAttribute('aria-hidden', 'false');
    if (lenis) lenis.stop(); document.documentElement.style.overflow = 'hidden';
    setTimeout(function () { $('#drawerX').focus(); }, 60);
  }
  function closeDrawer() {
    scrim.classList.remove('on'); drawer.classList.remove('on'); drawer.setAttribute('aria-hidden', 'true');
    if (lenis) lenis.start(); document.documentElement.style.overflow = '';
    setTimeout(function () { scrim.hidden = true; }, 500);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  $$('[data-add]').forEach(function (b) { b.addEventListener('click', function () { add(b.dataset.add); }); });
  drawer.addEventListener('click', function (e) {
    var rm = e.target.closest('[data-rm]'), up = e.target.closest('[data-up]');
    if (rm) { cart = cart.filter(function (x) { return x !== rm.dataset.rm; }); updateDrawer(); }
    if (up) { add(up.dataset.up, true); toast('Added to your care plan'); }
  });
  pill.addEventListener('click', openDrawer);
  scrim.addEventListener('click', closeDrawer);
  $('#drawerX').addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (drawer.classList.contains('on')) closeDrawer(); closeNav(); } });
  $('#drawerGo').addEventListener('click', function (e) {
    e.preventDefault(); e.stopPropagation(); closeDrawer(); prefill();
    setTimeout(function () { scrollToEl($('#book')); }, 120);
  });
  var tId;
  function toast(m) { var t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tId); tId = setTimeout(function () { t.classList.remove('on'); }, 2200); }
  updateDrawer();

  /* ---------- Lead form ---------- */
  var form = $('#leadForm');
  function prefill() {
    if (!cart.length) return;
    var v = cart.map(function (k) { return CATALOG[k].name; }).join(', ') + (kids > 1 ? ' (' + kids + ' children)' : '');
    $('#planField').value = v;
    var fp = $('#formPlan'); fp.hidden = false; fp.textContent = 'Your plan: ' + v;
    var need = cart.indexOf('firstyear') > -1 ? 'First Year Experience' : cart.indexOf('newborn') > -1 ? 'Newborn Care Experience' :
      cart.some(function (k) { return CATALOG[k].type === 'mem'; }) ? 'Membership' : 'One-time visit';
    var r = $('input[name="need"][value="' + need + '"]', form); if (r) r.checked = true;
  }
  function page(n) {
    $$('.form__page', form).forEach(function (p) { p.classList.toggle('on', +p.dataset.page === n); });
    $$('.form__steps span', form).forEach(function (s, i) { s.classList.toggle('on', i < n); });
  }
  $('#next').addEventListener('click', function () {
    if (!$('input[name="need"]:checked', form)) { toast('Choose the care you’re looking for'); return; }
    page(2); setTimeout(function () { $('input[name="name"]', form).focus({ preventScroll: true }); }, 80);
  });
  $('#back').addEventListener('click', function () { page(1); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    ['name', 'phone', 'email'].forEach(function (n) {
      var i = $('input[name="' + n + '"]', form), v = i.value.trim();
      var bad = !v || (n === 'email' && !/^\S+@\S+\.\S+$/.test(v)) || (n === 'phone' && v.replace(/\D/g, '').length < 10);
      i.classList.toggle('err', bad); if (bad && ok) { i.focus(); ok = false; }
    });
    if (!ok) { toast('Please check the highlighted fields'); return; }
    $$('.form__page,.form__steps', form).forEach(function (el) { el.style.display = 'none'; });
    $('#done').hidden = false;
  });

  /* ---------- Strategy notes ---------- */
  var NOTES = {
    hero: ['Hero · the first 5 seconds', 'A short, centred promise (care that comes home) and two buttons for the two kinds of visitor: planners book a free call, worried parents tap “sick today”. The wide photo then shows the real product: frosted cards with the next home-visit slot, a text from Emily and her credential. Trust logos sit right below.'],
    bento: ['Benefits at a glance', 'A bento grid turns six reasons into six tiny product demos (chat, calendar, one face, unrushed time, 0–21). Parents get the value in seconds without reading paragraphs.'],
    finder: ['Self-segmentation', 'Four tabs let each parent pick “where we are right now”. The panel swaps to the one offer that fits, with its price and a single action, so nobody has to scan every package.'],
    experiences: ['The signature packages', 'Stacking sticky cards give the Newborn and First Year Experiences a premium, “product launch” feel. Each one has a visit-by-visit timeline, everything included, and a price bar with one button that adds it to the care plan.'],
    compare: ['Interactive before / after', 'Flipping the switch makes the difference between the waiting room and the living room tangible. It plays once on its own the first time it appears, and parents can flip it themselves.'],
    memberships: ['Pricing that sells', 'Three tiers with the middle one highlighted (anchoring). The children selector shows each family its real price with family caps. The feature table is tucked away, and the calculator answers “is it worth it?” with one big, clear result.'],
    ppv: ['Low-commitment path', 'An urgent banner catches parents with a sick child today. Pay-per-visit tiles keep one-off families from bouncing, and the “members save” line nudges them back to a plan.'],
    emily: ['Trust & authority', 'Parents choose a person, not a practice. A big, warm card with Emily’s quote and credentials reassures right after pricing, at the moment of doubt.'],
    reviews: ['Social proof', 'Three short parent stories with the middle one enlarged, so the most emotional quote gets read first.'],
    how: ['Remove the unknown', 'Three simple steps make the free call feel easy. The town checker right below answers the silent question “do you come to me?”.'],
    faq: ['Objection handling', 'The most common questions (insurance, ages, area, speed) in a two-column layout so the whole list is scannable at once.'],
    book: ['The conversion', 'A two-step form: an easy first click (what care?) builds commitment before contact details. Plans built in the care-plan drawer pre-fill the form so Emily knows exactly what the family wants.']
  };
  $$('[data-note]').forEach(function (s) {
    var n = NOTES[s.dataset.note]; if (!n) return;
    var d = document.createElement('div'); d.className = 'cro-note'; d.innerHTML = '<b>' + n[0] + '</b><p>' + n[1] + '</p>';
    s.appendChild(d);
  });
  var nb = $('#notesBtn');
  nb.addEventListener('click', function () {
    var on = document.body.classList.toggle('notes');
    nb.setAttribute('aria-pressed', on); $('em', nb).textContent = on ? 'Hide strategy notes' : 'Why this layout?';
  });

  seg(1); renderPlans();

  /* ---------- GSAP motion ---------- */
  if (!hasG || reduce) return;

  // Hero entrance
  gsap.fromTo('.hero__title .ln>span', { yPercent: 105 }, { yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: .12, delay: .1 });
  gsap.fromTo('.glass', { y: 30, opacity: 0, scale: .96 }, { y: 0, opacity: 1, scale: 1, duration: 1, ease: 'expo.out', stagger: .15, delay: .8 });

  var mm = gsap.matchMedia();
  mm.add('(min-width: 1025px)', function () {
    // Media card grows to full width while scrolling
    gsap.fromTo('#heroMedia', { width: 'min(1240px, 100%)', borderRadius: 36 }, {
      width: '100%', borderRadius: 0, ease: 'none',
      scrollTrigger: { trigger: '#heroStage', start: 'top 75%', end: 'top 5%', scrub: true }
    });
    gsap.set('#heroStage', { paddingLeft: 0, paddingRight: 0 });
    gsap.to('.glass--slot', { y: -60, ease: 'none', scrollTrigger: { trigger: '#heroStage', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.to('.glass--msg', { y: -30, ease: 'none', scrollTrigger: { trigger: '#heroStage', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.to('.glass--cred', { y: -90, ease: 'none', scrollTrigger: { trigger: '#heroStage', start: 'top bottom', end: 'bottom top', scrub: true } });
    // Stacking cards: first card shrinks back as the second slides over it
    gsap.to('.scard--1', { scale: .94, opacity: .55, ease: 'none', scrollTrigger: { trigger: '.scard--2', start: 'top 85%', end: 'top 130px', scrub: true } });
    return function () { gsap.set('#heroStage', { clearProps: 'all' }); gsap.set('#heroMedia', { clearProps: 'width,borderRadius' }); };
  });
  gsap.fromTo('.hero__media>img', { scale: 1.08, yPercent: -2 }, { scale: 1, yPercent: 4, ease: 'none', scrollTrigger: { trigger: '#heroStage', start: 'top bottom', end: 'bottom top', scrub: true } });

  // Emily parallax
  gsap.fromTo('.ecard__img img', { yPercent: -10 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.ecard', start: 'top bottom', end: 'bottom top', scrub: true } });

  // Steps progress line
  gsap.to('#stLine', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.st', start: 'top 75%', end: 'top 35%', scrub: true } });
  gsap.fromTo('.st__n', { scale: .6, opacity: 0 }, { scale: 1, opacity: 1, duration: .8, ease: 'back.out(2)', stagger: .2, scrollTrigger: { trigger: '.st', start: 'top 75%' } });

  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
