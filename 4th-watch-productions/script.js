(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canHover = window.matchMedia('(hover: hover)').matches;
  var lenis = null;

  /* ---------- Data ---------- */
  var SVC = {
    'Commercial': { img: 'media/w-golden.jpg', weeks: [3, 6] },
    'Music video': { img: 'media/w-signal.jpg', weeks: [2, 4] },
    'Brand film': { img: 'media/w-atelier.jpg', weeks: [3, 5] },
    'Documentary': { img: 'media/w-wild.jpg', weeks: [6, 12] },
    'Live & events': { img: 'media/w-tour.jpg', weeks: [1, 3] },
    'Post-production': { img: 'media/p-post.jpg', weeks: [1, 2] }
  };
  var UPS = {
    'Social cut-downs': { img: 'media/w-signal.jpg', note: '5 vertical edits' },
    'Drone / aerial unit': { img: 'media/w-wild.jpg', note: 'Aerial unit' },
    'Behind-the-scenes photos': { img: 'media/p-shoot.jpg', note: '30+ stills' },
    'Original score & sound design': { img: 'media/p-sound.jpg', note: 'Custom music' },
    '48-hour rush edit': { img: 'media/p-post.jpg', note: 'First cut in 48h' }
  };
  var WORK = {
    golden: { type: 'Commercial' }, signal: { type: 'Music video' }, atelier: { type: 'Brand film' },
    tour: { type: 'Live & events' }, neon: { type: 'Documentary' }, wild: { type: 'Documentary' }, road: { type: 'Commercial' }
  };

  /* ---------- Project state (side drawer) ---------- */
  var state = { svc: [], ups: [] };
  try { var saved = JSON.parse(localStorage.getItem('4w-project') || 'null'); if (saved && saved.svc) state = saved; } catch (e) {}
  function save() { try { localStorage.setItem('4w-project', JSON.stringify(state)); } catch (e) {} }
  function has(list, v) { return state[list].indexOf(v) > -1; }
  function toggle(list, v, force) {
    var i = state[list].indexOf(v);
    var on = typeof force === 'boolean' ? force : i < 0;
    if (on && i < 0) state[list].push(v);
    if (!on && i > -1) state[list].splice(i, 1);
    save(); render();
    return on;
  }

  var drawer = $('#drawer'), scrim = $('.scrim'), lastFocus = null, autoOpened = false;
  try { autoOpened = sessionStorage.getItem('4w-auto') === '1'; } catch (e) {}

  function render() {
    var n = state.svc.length + state.ups.length;
    $$('.js-count').forEach(function (el) {
      var prev = el.textContent;
      el.textContent = n;
      el.classList.toggle('has', n > 0);
      if (String(n) !== prev && n > 0) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
    });
    $$('.svc__row').forEach(function (row) {
      var on = has('svc', row.dataset.svc);
      var b = $('.svc__add', row);
      b.setAttribute('aria-pressed', on);
      $('.svc__add-txt', b).textContent = on ? 'Added' : 'Add';
      b.setAttribute('aria-label', (on ? 'Remove ' : 'Add ') + row.dataset.svc + (on ? ' from' : ' to') + ' your project');
    });
    var ul = $('.js-items');
    ul.innerHTML = '';
    state.svc.forEach(function (s) { ul.appendChild(itemEl(s, SVC[s] ? SVC[s].img : '', typical([s]), 'svc')); });
    state.ups.forEach(function (u) { ul.appendChild(itemEl(u, UPS[u] ? UPS[u].img : '', 'Add-on · ' + (UPS[u] ? UPS[u].note : ''), 'ups')); });
    $('.js-empty').hidden = state.svc.length > 0;
    $$('.up').forEach(function (li) {
      var on = has('ups', li.dataset.up);
      li.classList.toggle('is-added', on);
      $('.up__btn', li).setAttribute('aria-pressed', on);
    });
    // Brief-completeness meter: gives a sense of progress (goal-gradient effect)
    var pct = !state.svc.length ? 0 : Math.min(100, 50 + (state.svc.length > 1 ? 10 : 0) + state.ups.length * 15);
    var label = !state.svc.length ? 'Start by adding a service'
      : !state.ups.length ? 'Nice. Add extras to complete your brief'
      : pct < 85 ? 'Looking good. One more detail?' : 'Your brief is ready to send';
    $('.js-meter-bar').style.width = pct + '%';
    $('.js-meter-pct').textContent = pct + '%';
    $('.js-meter-label').textContent = label;
    $('.js-summary').innerHTML = state.svc.length
      ? '<span>Typical timeline</span><b>' + typical(state.svc) + '</b>'
      : '<span>Typical timeline</span><b>Add a service to see it</b>';
  }
  function typical(list) {
    var lo = 0, hi = 0;
    list.forEach(function (s) { if (SVC[s]) { lo = Math.max(lo, SVC[s].weeks[0]); hi = Math.max(hi, SVC[s].weeks[1]); } });
    if (list.length > 1) hi += 1;
    return lo ? lo + '–' + hi + ' weeks' : '';
  }
  function itemEl(name, img, sub, list) {
    var li = document.createElement('li');
    li.className = 'item' + (list === 'ups' ? ' item--up' : '');
    li.innerHTML = '<img alt="" width="72" height="48"><div><b></b><span></span></div><button type="button">×</button>';
    $('img', li).src = img;
    $('b', li).textContent = name;
    $('span', li).textContent = sub;
    var btn = $('button', li);
    btn.setAttribute('aria-label', 'Remove ' + name);
    btn.addEventListener('click', function () { toggle(list, name, false); $('.drawer__x').focus(); });
    return li;
  }

  function openDrawer() {
    lastFocus = document.activeElement;
    scrim.hidden = false;
    requestAnimationFrame(function () { scrim.classList.add('is-on'); drawer.classList.add('is-on'); });
    drawer.setAttribute('aria-hidden', 'false');
    $$('.js-open-drawer').forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
    lock(true);
    setTimeout(function () { drawer.focus(); }, 60);
  }
  function closeDrawer() {
    if (!drawer.classList.contains('is-on')) return;
    scrim.classList.remove('is-on'); drawer.classList.remove('is-on');
    drawer.setAttribute('aria-hidden', 'true');
    $$('.js-open-drawer').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    setTimeout(function () { scrim.hidden = true; }, 400);
    lock(false);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function lock(on) {
    document.body.classList.toggle('is-locked', on);
    if (lenis) { on ? lenis.stop() : lenis.start(); }
  }

  $$('.js-open-drawer').forEach(function (b) { b.addEventListener('click', openDrawer); });
  $$('.js-close-drawer').forEach(function (b) { b.addEventListener('click', closeDrawer); });
  scrim.addEventListener('click', closeDrawer);

  $$('.svc__add').forEach(function (b) {
    b.addEventListener('click', function () {
      var name = b.closest('.svc__row').dataset.svc;
      var on = toggle('svc', name);
      // First add opens the drawer so people see the recommended add-ons (upsell moment)
      if (on && !autoOpened) { autoOpened = true; try { sessionStorage.setItem('4w-auto', '1'); } catch (e) {} setTimeout(openDrawer, 250); }
    });
  });
  $$('.js-quick').forEach(function (b) { b.addEventListener('click', function () { toggle('svc', b.dataset.svc, true); }); });
  $$('.up__btn').forEach(function (b) { b.addEventListener('click', function () { toggle('ups', b.closest('.up').dataset.up, true); }); });

  $('.js-send-brief').addEventListener('click', function (e) {
    e.preventDefault();
    closeDrawer();
    prefillBrief(state.svc);
    goTo('#contact');
  });

  /* ---------- Brief form (3 steps) ---------- */
  var form = $('#brief'), step = 1;
  function showStep(n) {
    step = n;
    $$('.brief__step', form).forEach(function (f) { f.classList.toggle('is-on', +f.dataset.step === n); });
    $('.js-brief-bar').style.width = (n / 3 * 100) + '%';
    $('.js-step-n').textContent = 'Step ' + n;
    $$('.brief__err', form).forEach(function (e) { e.textContent = ''; });
  }
  function prefillBrief(list) {
    $$('input[name="type"]', form).forEach(function (c) { c.checked = list.indexOf(c.value) > -1 || (c.checked && !list.length); });
    var ex = $('.js-brief-extras');
    if (state.ups.length) {
      ex.hidden = false;
      ex.innerHTML = '<b>Add-ons included:</b> ' + state.ups.map(esc).join(', ');
    } else ex.hidden = true;
    showStep(list.length ? 2 : 1);
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function err(n, msg) { $('.brief__step[data-step="' + n + '"] .brief__err', form).textContent = msg; }
  function validate(n) {
    if (n === 1 && !$$('input[name="type"]:checked', form).length) { err(1, 'Pick at least one so we know what we are making.'); return false; }
    if (n === 2 && !$('input[name="budget"]:checked', form)) { err(2, 'Choose a budget range. "Not sure yet" is fine too.'); return false; }
    if (n === 3) {
      var ok = true;
      ['name', 'email'].forEach(function (k) {
        var inp = form.elements[k], bad = !inp.value.trim() || (k === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim()));
        inp.closest('.field').classList.toggle('is-bad', bad);
        if (bad) ok = false;
      });
      if (!ok) { err(3, 'Please add your name and a valid email so we can reply.'); return false; }
    }
    return true;
  }
  $$('.js-next', form).forEach(function (b) { b.addEventListener('click', function () { if (validate(step)) showStep(step + 1); }); });
  $$('.js-back', form).forEach(function (b) { b.addEventListener('click', function () { showStep(step - 1); }); });
  $$('input[name="type"]', form).forEach(function (c) { c.addEventListener('change', function () { toggle('svc', c.value, c.checked); }); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate(3)) return;
    // Concept only: connect to the client's inbox/CRM (e.g. Formspree, HubSpot) when building for real.
    $$('.brief__step, .brief__step-label, .brief__progress', form).forEach(function (el) { el.style.display = 'none'; });
    var done = $('.brief__done', form);
    done.hidden = false; done.focus();
    state = { svc: [], ups: [] }; save(); render();
  });

  /* ---------- Lightbox ---------- */
  var lb = $('.lb'), lbVideo = $('.lb__video'), lbType = null;
  function openLB(src, poster, tag, title, result, type) {
    lastFocus = document.activeElement;
    lbType = type || null;
    lbVideo.src = src; lbVideo.poster = poster || '';
    $('.js-lb-tag').textContent = tag;
    $('#lb-title').textContent = title;
    $('.js-lb-result').innerHTML = result || '';
    lb.hidden = false;
    requestAnimationFrame(function () { lb.classList.add('is-on'); });
    lock(true);
    var p = lbVideo.play(); if (p && p.catch) p.catch(function () {});
    $('.js-lb-close').focus();
  }
  function closeLB() {
    if (lb.hidden) return;
    lb.classList.remove('is-on'); lbVideo.pause();
    setTimeout(function () { lb.hidden = true; lbVideo.removeAttribute('src'); lbVideo.load(); }, 350);
    lock(false);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $('.js-lb-close').addEventListener('click', closeLB);
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLB(); });
  $('.js-lb-cta').addEventListener('click', function (e) {
    e.preventDefault(); closeLB();
    if (lbType) { toggle('svc', lbType, true); prefillBrief(state.svc); }
    goTo('#contact');
  });
  $$('.js-reel').forEach(function (b) {
    b.addEventListener('click', function () {
      openLB('media/reel.mp4', 'media/reel.jpg', '4th Watch Productions', 'Showreel 2026', 'Commercials · music videos · brand films · documentary', null);
    });
  });

  /* ---------- Work grid: hover/in-view video, filters ---------- */
  function ensureSrc(v) { if (v && !v.getAttribute('src') && v.dataset.src) v.src = v.dataset.src; }
  function play(v) { ensureSrc(v); var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  var cards = $$('.card');
  cards.forEach(function (card) {
    var v = $('video', card);
    if (canHover) {
      card.addEventListener('mouseenter', function () { play(v); card.classList.add('is-playing'); });
      card.addEventListener('mouseleave', function () { v.pause(); card.classList.remove('is-playing'); });
    }
    $('.card__hit', card).addEventListener('click', function () {
      var w = WORK[card.dataset.id] || {};
      openLB(v.dataset.src, v.poster, $('.card__tag', card).textContent, $('.card__title', card).textContent, $('.card__result', card).innerHTML, w.type);
    });
  });
  if (!canHover && 'IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = $('video', e.target);
        if (e.isIntersecting) { play(v); e.target.classList.add('is-playing'); } else { v.pause(); e.target.classList.remove('is-playing'); }
      });
    }, { threshold: .6 });
    cards.forEach(function (c) { cio.observe(c); });
  }
  $$('.filters .chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.dataset.filter;
      $$('.filters .chip').forEach(function (c) { var on = c === chip; c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', on); });
      cards.forEach(function (c) { c.classList.toggle('is-out', f !== 'all' && c.dataset.cat !== f); });
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
  });

  /* ---------- Custom cursor over work ---------- */
  var cursor = $('.cursor');
  if (canHover && !reduce) {
    var cx = 0, cy = 0, tx = 0, ty = 0;
    window.addEventListener('mousemove', function (e) { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function loop() { cx += (tx - cx) * .2; cy += (ty - cy) * .2; cursor.style.left = cx + 'px'; cursor.style.top = cy + 'px'; requestAnimationFrame(loop); })();
    cards.forEach(function (c) {
      c.addEventListener('mouseenter', function () { cursor.classList.add('is-on'); });
      c.addEventListener('mouseleave', function () { cursor.classList.remove('is-on'); });
    });
  }

  /* ---------- Services: floating preview follows cursor ---------- */
  var float = $('.svc__float'), fv = $('video', float);
  if (canHover && !reduce) {
    var fx = 0, fy = 0, ftx = 0, fty = 0, fon = false;
    $$('.svc__row').forEach(function (row) {
      row.addEventListener('mouseenter', function () {
        if (fv.getAttribute('src') !== row.dataset.preview) { fv.src = row.dataset.preview; }
        var p = fv.play(); if (p && p.catch) p.catch(function () {});
        float.classList.add('is-on'); fon = true;
      });
      row.addEventListener('mouseleave', function () { float.classList.remove('is-on'); fon = false; fv.pause(); });
      row.addEventListener('mousemove', function (e) { ftx = e.clientX + 30; fty = e.clientY - 100; });
    });
    $$('.svc__add').forEach(function (b) {
      b.addEventListener('mouseenter', function () { float.classList.remove('is-on'); });
      b.addEventListener('mouseleave', function () { if (fon) float.classList.add('is-on'); });
    });
    (function floop() {
      fx += (ftx - fx) * .14; fy += (fty - fy) * .14;
      float.style.transform = 'translate(' + fx + 'px,' + fy + 'px) ' + (float.classList.contains('is-on') ? 'scale(1) rotate(-2deg)' : 'scale(.6) rotate(-4deg)');
      requestAnimationFrame(floop);
    })();
  }

  /* ---------- Process: active step swaps the "monitor" video ---------- */
  var procVideo = $('.js-proc-video'), procLabel = $('.js-proc-label'), steps = $$('.step');
  function setStep(s) {
    steps.forEach(function (x) { x.classList.toggle('is-active', x === s); });
    if (procVideo.dataset.src !== s.dataset.video || !procVideo.getAttribute('src')) {
      procVideo.dataset.src = s.dataset.video; procVideo.poster = s.dataset.poster; procVideo.src = s.dataset.video;
      var p = procVideo.play(); if (p && p.catch) p.catch(function () {});
    }
    procLabel.textContent = s.dataset.label;
  }
  if ('IntersectionObserver' in window) {
    var sio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) setStep(e.target); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    steps.forEach(function (s) { sio.observe(s); });
    steps[0].classList.add('is-active');

    // Lazy background videos (studio, process monitor) start only when near the viewport
    var lio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) { play(v); } else if (v.getAttribute('src')) { v.pause(); }
      });
    }, { rootMargin: '200px 0px' });
    $$('.js-lazy-video, .js-proc-video').forEach(function (v) { lio.observe(v); });

    // Hero video pauses when off screen to save battery
    var hv = $('.hero__video');
    new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { var p = hv.play(); if (p && p.catch) p.catch(function () {}); } else hv.pause(); }); }).observe(hv);
  } else {
    steps.forEach(function (s) { s.classList.add('is-active'); });
  }

  /* ---------- Hero timecode + footer local time ---------- */
  var tc = $('.js-tc'), t0 = performance.now();
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  if (!reduce) {
    (function tick() {
      var ms = performance.now() - t0, f = Math.floor(ms / (1000 / 24)) % 24, s = Math.floor(ms / 1000);
      tc.textContent = '04:' + pad(Math.floor(s / 60) % 60) + ':' + pad(s % 60) + ':' + pad(f);
      requestAnimationFrame(tick);
    })();
  }
  var lt = $('.js-local-tc');
  function clock() { var d = new Date(); lt.textContent = 'Local time ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); }
  clock(); setInterval(clock, 30000);

  /* ---------- Nav: solid on scroll, hide on scroll down, active link ---------- */
  var nav = $('#nav'), mbar = $('.mbar'), lastY = 0, heroH = $('.hero').offsetHeight;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    nav.classList.toggle('is-solid', y > 40);
    nav.classList.toggle('is-hidden', y > heroH && y > lastY + 4 && !document.body.classList.contains('is-locked'));
    if (y < lastY - 4) nav.classList.remove('is-hidden');
    var contact = $('#contact').getBoundingClientRect();
    mbar.classList.toggle('is-on', y > heroH * .6 && contact.top > window.innerHeight * .6);
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { heroH = $('.hero').offsetHeight; });
  onScroll();
  if ('IntersectionObserver' in window) {
    var links = $$('.nav__links a');
    var nio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id); });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    ['work', 'services', 'process', 'studio', 'faq'].forEach(function (id) { nio.observe(document.getElementById(id)); });
  }

  /* ---------- Mobile menu ---------- */
  var burger = $('.nav__burger'), menu = $('#menu');
  burger.addEventListener('click', function () {
    var open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.hidden = !open; lock(open);
  });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { burger.setAttribute('aria-expanded', 'false'); menu.hidden = true; lock(false); }); });

  /* ---------- Smooth anchor scrolling ---------- */
  function goTo(hash) {
    var el = $(hash); if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.4 });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }
  $$('a[href^="#"]').forEach(function (a) {
    var h = a.getAttribute('href');
    if (h.length < 2 || a.classList.contains('js-send-brief') || a.classList.contains('js-lb-cta')) return;
    a.addEventListener('click', function (e) {
      if (!$(h)) return;
      e.preventDefault();
      if (h === '#contact' && a.dataset.cta) { /* hook for analytics: which CTA was used */ }
      goTo(h);
    });
  });

  /* ---------- Escape + focus trap ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeLB(); closeDrawer(); if (!menu.hidden) burger.click(); }
    if (e.key === 'Tab') {
      var box = !lb.hidden ? lb : drawer.classList.contains('is-on') ? drawer : null;
      if (!box) return;
      var f = $$('a[href], button:not([disabled]), input, select, textarea, video[controls]', box).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && (document.activeElement === f[0] || document.activeElement === box)) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* ---------- Count-up numbers ---------- */
  function countUp(el) {
    var to = +el.dataset.to, start = null, dur = 1600;
    if (reduce) { el.textContent = to; return; }
    function step(t) { if (!start) start = t; var p = Math.min(1, (t - start) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var kio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { countUp(e.target); kio.unobserve(e.target); } }); }, { threshold: .6 });
    $$('.js-count-up').forEach(function (el) { kio.observe(el); });
  } else $$('.js-count-up').forEach(function (el) { el.textContent = el.dataset.to; });

  render();

  /* ---------- Motion (GSAP + Lenis, loaded deferred) ---------- */
  var motionDone = false;
  function initMotion() {
    if (motionDone) return; motionDone = true;
    doc.classList.add('is-ready');
    if (reduce || !window.gsap) { $$('.rv').forEach(function (el) { el.classList.remove('rv'); }); return; }
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
    }
    // Hero intro: title lines rise after the curtain opens
    gsap.from('.hero__title .line > span', { yPercent: 110, duration: 1.3, ease: 'expo.out', stagger: .12, delay: .55 });
    gsap.from('.hero__eyebrow, .hero__sub, .hero__ctas, .hero__trust, .hud', { y: 24, opacity: 0, duration: 1, ease: 'power3.out', stagger: .08, delay: .9 });
    gsap.to('.hero__video', { scale: 1.0, yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero__inner', { yPercent: -18, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'center center', end: 'bottom top', scrub: true } });

    // Section reveals
    $$('.sec-head, .card, .stat, .svc__row, .step, .studio__title, .studio__cols > *, .q, .laurels li, .promise__h, .promise__grid li, .faq__list details, .faq__grid > div:first-child, .contact__intro, .brief, .foot__word, .work__cta').forEach(function (el) { el.classList.add('rv'); });
    ScrollTrigger.batch('.rv', {
      start: 'top 88%',
      onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 1.05, ease: 'expo.out', stagger: .08, overwrite: true }); }
    });
    gsap.fromTo('.studio__bg video', { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.studio', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.foot__word', { letterSpacing: '.08em' }, { letterSpacing: '-.02em', ease: 'none', scrollTrigger: { trigger: '.foot', start: 'top bottom', end: 'bottom bottom', scrub: true } });
    window.addEventListener('load', function () { ScrollTrigger.refresh(); });
  }
  if (document.readyState === 'complete') initMotion();
  else window.addEventListener('load', initMotion);
  // Safety net: never leave the curtain closed if a CDN is slow
  setTimeout(function () { if (!doc.classList.contains('is-ready')) initMotion(); }, 2500);
})();
