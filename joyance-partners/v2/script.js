/* Joyance Partners · Version 2 "Bloom" interactions */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var isDesk = function () { return window.innerWidth > 900; };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var easeIO = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  window.dataLayer = window.dataLayer || [];
  function track(ev, d) { window.dataLayer.push(Object.assign({ event: ev, design: 'v2' }, d || {})); }
  var G = window.gsap, ST = window.ScrollTrigger;
  if (G && ST) G.registerPlugin(ST);

  /* ---------- Smooth scroll ---------- */
  var lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: .1, smoothWheel: true });
    if (G) { if (ST) lenis.on('scroll', ST.update); G.ticker.add(function (t) { lenis.raf(t * 1000); }); G.ticker.lagSmoothing(0); }
    else { var raf = function (t) { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  }
  function scrollToEl(el, off) {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: off == null ? -90 : off, duration: 1.4 });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }

  /* ---------- Hero intro ---------- */
  if (G && !reduce) {
    G.timeline({ defaults: { ease: 'expo.out' } })
      .from('.nav__in', { y: -30, opacity: 0, duration: 1.2 })
      .from('.badge', { y: 20, opacity: 0, duration: 1 }, .1)
      .from('.hero__title .ln>span', { yPercent: 105, duration: 1.4, stagger: .1 }, .15)
      .from('.pill', { scale: 0, rotate: -30, duration: 1.4 }, .5)
      .from('.hero__lead, .madlib, .hero__alt', { y: 30, opacity: 0, duration: 1.2, stagger: .08 }, .45)
      .from('.fan__c', { y: 160, opacity: 0, duration: 1.6, stagger: .07 }, .6);
  }

  /* ---------- Pill image cycler ---------- */
  (function () {
    var imgs = $$('.pill img'), i = 0;
    if (imgs.length < 2 || reduce) return;
    setInterval(function () { imgs[i].classList.remove('is-on'); i = (i + 1) % imgs.length; imgs[i].classList.add('is-on'); }, 2400);
  })();

  /* ---------- Split statement into words ---------- */
  var stmt = $('#statementText'), words = [];
  if (stmt && !reduce) {
    stmt.innerHTML = stmt.textContent.trim().split(/\s+/).map(function (w) { return '<span class="w">' + w + '</span>'; }).join(' ');
    words = $$('.w', stmt);
  }

  /* ---------- Scroll scenes: fan, statement, stack, steps ---------- */
  var fan = $('#fan'), fanCards = $$('.fan__c'), stackCards = $$('.stack .card'), steps = $('#steps');
  function onScene() {
    var vh = innerHeight;
    if (fan && isDesk() && !reduce) {
      var r = fan.getBoundingClientRect(), p = easeIO(clamp((vh * .95 - r.top) / (vh * .6), 0, 1));
      var cw = fanCards[0].offsetWidth, gap = Math.min(cw + 18, (fan.offsetWidth - cw - 40) / 4);
      fanCards.forEach(function (c, i) {
        var k = i - 2, fx = k * 120, fr = k * 9, fy = Math.abs(k) * 30 + (k === 0 ? -10 : 0);
        var x = fx + (k * gap - fx) * p, rot = fr * (1 - p), y = fy * (1 - p);
        c.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) rotate(' + rot + 'deg)';
        c.style.zIndex = 10 - Math.abs(k);
      });
    }
    if (words.length) {
      var sr = stmt.getBoundingClientRect(), sp = clamp((vh * .8 - sr.top) / (sr.height + vh * .2), 0, 1);
      var lit = Math.round(sp * words.length);
      for (var k = 0; k < words.length; k++) words[k].classList.toggle('on', k < lit);
    }
    if (stackCards.length && !reduce) {
      stackCards.forEach(function (c, i) {
        var nx = stackCards[i + 1];
        if (!nx) { c.style.setProperty('--dim', 0); c.style.transform = ''; return; }
        var top = c.getBoundingClientRect().top, nt = nx.getBoundingClientRect().top;
        var d = clamp(1 - (nt - top) / Math.max(1, c.offsetHeight), 0, 1);
        c.style.transform = 'scale(' + (1 - d * .06) + ')';
        c.style.setProperty('--dim', d.toFixed(3));
      });
    }
    if (steps) {
      var tr = steps.getBoundingClientRect(), tp = clamp((vh * .8 - tr.top) / (vh * .45), 0, 1);
      steps.style.setProperty('--p', tp);
      $$('li', steps).forEach(function (li, i) { li.classList.toggle('is-lit', tp >= i / 3 - .02); });
    }
  }
  onScene();
  addEventListener('scroll', onScene, { passive: true });
  addEventListener('resize', onScene);
  if (lenis) lenis.on('scroll', onScene);

  /* ---------- Counters ---------- */
  var counted = false;
  function countUp() {
    if (counted) return; counted = true;
    $$('.count').forEach(function (el) {
      var to = +el.dataset.to;
      if (reduce || !G) { el.textContent = to; return; }
      var o = { v: 0 }; G.to(o, { v: to, duration: 2.2, ease: 'power3.out', onUpdate: function () { el.textContent = Math.round(o.v); } });
    });
  }
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e, ob) { if (e[0].isIntersecting) { countUp(); ob.disconnect(); } }, { threshold: .3 }).observe($('.stats'));
  else countUp();

  /* ---------- Segmented control indicator ---------- */
  function moveInd(seg) {
    var b = $('.is-active', seg), ind = $('.seg__ind', seg); if (!b || !ind) return;
    ind.style.width = b.offsetWidth + 'px'; ind.style.height = b.offsetHeight + 'px';
    ind.style.transform = 'translate(' + (b.offsetLeft - 5) + 'px,' + (b.offsetTop - 5) + 'px)';
  }
  function setSeg(seg, btn) {
    $$('button', seg).forEach(function (x) { var on = x === btn; x.classList.toggle('is-active', on); x.setAttribute('aria-selected', on); });
    moveInd(seg);
    if (seg.scrollWidth > seg.clientWidth) seg.scrollTo({ left: btn.offsetLeft - 40, behavior: 'smooth' });
  }
  var segs = $$('.seg');
  segs.forEach(moveInd);
  addEventListener('resize', function () { segs.forEach(moveInd); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { segs.forEach(moveInd); });

  /* ---------- Portfolio ---------- */
  var TINT = { 'Personal Health': '#e4edf0', 'Beauty': '#f6e1d5', 'Food & Drink': '#f4ebc6', 'Techbio': '#062b3c', 'Sustainability': '#e3ecdf' };
  var PF = [
    ['Lark', 'Personal Health', 2018, 'A 24/7 digital coach that helps people eat better, move more and stress less.', 1],
    ['Alba Health', 'Personal Health', 2023, 'Microbiome science and AI to prevent chronic disease in families.', 1, '../assets/img/logo-alba.webp'],
    ['Elemind', 'Personal Health', 2019, 'Wearable neurotechnology for faster sleep, on demand.', 0],
    ['Mae', 'Personal Health', 2023, 'Expanding access to doula support and maternal health resources.', 0],
    ['Bubble', 'Beauty', 2019, 'Modern, affordable, science-backed skincare for young skin.', 1, '../assets/img/logo-bubble.webp'],
    ['Exponent Beauty', 'Beauty', 2023, 'Keeps anti-aging ingredients at peak potency, clinically proven.', 1],
    ['Dune', 'Beauty', 2023, 'Suncare clinically proven to protect and perfect all skin tones.', 0],
    ['Luna Daily', 'Beauty', 2023, 'Microbiome-balancing body care for all skin.', 0],
    ['Mission Barns', 'Food & Drink', 2021, 'Makes real meat, without the animal.', 1, '../assets/img/logo-missionbarns.webp'],
    ['ALTR', 'Food & Drink', 2023, 'Removes alcohol at a molecular level, keeping the ritual intact.', 1],
    ['Meati Foods', 'Food & Drink', 2019, 'Nutritious, all-natural fungi-based proteins.', 0],
    ['Melati', 'Food & Drink', 2025, 'An alcohol-free aperitif of 21 Asian botanicals.', 0],
    ['Kolibri', 'Techbio', 2023, 'Plays music to cells to unlock the cell-culture revolution.', 1],
    ['Epicore Biosystems', 'Techbio', 2018, 'A proprietary sweat microfluidic sensing platform.', 1],
    ['Bloom', 'Techbio', 2020, 'Genetically optimized living medicines for neurology and oncology.', 0],
    ['Ruby Bio', 'Techbio', 2023, 'Biotech platform innovating at the edge of science and joy.', 0, '../assets/img/logo-ruby.webp'],
    ['BioFluff', 'Sustainability', 2022, 'The first 100% plant-based fur.', 1],
    ['Electric Era', 'Sustainability', 2021, 'Energy storage for rapid, affordable EV fast-charging.', 1],
    ['Cellugy', 'Sustainability', 2024, 'Biofabricated materials replacing fossil-based polymers.', 0],
    ['Faircraft', 'Sustainability', 2021, 'Stem-cell grown alternative to animal leather.', 0]
  ];
  var grid = $('#pfGrid');
  if (grid) {
    grid.innerHTML = PF.map(function (c) {
      var dark = c[1] === 'Techbio';
      var mark = c[5] ? '<img src="' + c[5] + '" alt="">' : c[0].charAt(0);
      return '<li class="pfc' + (c[4] ? '' : ' is-hidden') + '" data-sector="' + c[1] + '" data-feat="' + c[4] + '">' +
        '<div class="pfc__top"><span class="pfc__mark" style="background:' + TINT[c[1]] + ';color:' + (dark ? '#ead87f' : '#062b3c') + '">' + mark + '</span><span class="pfc__y">' + c[2] + '</span></div>' +
        '<h3>' + c[0] + '</h3><p>' + c[3] + '</p><span class="pfc__s">' + c[1] + '</span></li>';
    }).join('') +
      '<li class="pfc pfc--you" role="button" tabindex="0" data-open-pitch><span class="mono">Next in the portfolio</span><h3>Your company here</h3><span class="arr-c">→</span></li>' +
      '<li><a class="pfc pfc--all" href="https://www.joyancepartners.com/portfolio" target="_blank" rel="noopener"><span class="mono">100+ companies</span><div><h3>View the full portfolio</h3><p>Every company we back, by sector and year.</p></div><span class="arr-c">↗</span></a></li>';
  }
  function filterPf(f) {
    var btn = $('#pfFilters button[data-filter="' + f + '"]'); if (btn) setSeg($('#pfFilters'), btn);
    var shown = $$('.pfc[data-sector]').filter(function (r) { var s = f === 'all' ? r.dataset.feat === '1' : r.dataset.sector === f; r.classList.toggle('is-hidden', !s); return s; });
    if (G && !reduce) G.fromTo(shown.concat($$('.pfc--you,.pfc--all')), { opacity: 0, y: 24 }, { opacity: 1, y: 0, stagger: .04, duration: .7, ease: 'expo.out', clearProps: 'all' });
    if (ST) ST.refresh();
    track('portfolio_filter', { sector: f });
  }
  $$('#pfFilters button').forEach(function (b) { b.addEventListener('click', function () { filterPf(b.dataset.filter); }); });
  $$('[data-filter-jump]').forEach(function (b) { b.addEventListener('click', function () { filterPf(b.dataset.filterJump); scrollToEl($('#portfolio')); }); });

  /* ---------- Team filter ---------- */
  $$('#teamFilters button').forEach(function (b) {
    b.addEventListener('click', function () {
      setSeg($('#teamFilters'), b);
      var r = b.dataset.region, shown = [];
      $$('.person').forEach(function (p) { var on = r === 'all' || p.dataset.region === r || p.dataset.region === 'all'; p.classList.toggle('is-off', !on); if (on) shown.push(p); });
      if (G && !reduce) G.fromTo(shown, { opacity: 0, y: 24 }, { opacity: 1, y: 0, stagger: .04, duration: .7, ease: 'expo.out', clearProps: 'all' });
      if (ST) ST.refresh();
      track('team_filter', { region: r });
    });
  });

  /* ---------- Dotted globe ---------- */
  (function () {
    var c = $('#globe'); if (!c) return;
    var ctx = c.getContext('2d'), W, R, rot = -1.2, visible = false, N = 1100, pts = [];
    for (var i = 0; i < N; i++) { var y = 1 - (i / (N - 1)) * 2, rad = Math.sqrt(1 - y * y), th = i * 2.399963; pts.push([Math.cos(th) * rad, y, Math.sin(th) * rad]); }
    var hubs = [['San Francisco', 37.7, -122.4], ['New York', 40.7, -74], ['Chicago', 41.9, -87.6], ['Europe', 48.8, 2.3], ['Dubai', 25.2, 55.3], ['Singapore', 1.35, 103.8], ['Tokyo', 35.7, 139.7]];
    function ll(lat, lon) { var la = lat * Math.PI / 180, lo = lon * Math.PI / 180; return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)]; }
    hubs = hubs.map(function (h) { return { n: h[0], v: ll(h[1], h[2]) }; });
    var arcs = [[0, 1], [1, 3], [3, 4], [4, 5], [5, 6], [2, 3], [6, 0]];
    function size() { var d = Math.min(devicePixelRatio || 1, 2); W = c.width = c.height = Math.max(1, c.offsetWidth * d); R = W * .42; }
    size(); addEventListener('resize', size);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(c);
    var tilt = .32, ct = Math.cos(tilt), stt = Math.sin(tilt);
    function proj(p, cr, sr) { var x = p[0] * cr + p[2] * sr, z = -p[0] * sr + p[2] * cr, y = p[1]; var y2 = y * ct - z * stt, z2 = y * stt + z * ct; return [W / 2 + x * R, W / 2 - y2 * R, z2]; }
    function slerp(a, b, t) {
      var d = Math.acos(clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1)), s = Math.sin(d) || 1;
      var k1 = Math.sin((1 - t) * d) / s, k2 = Math.sin(t * d) / s, lift = 1 + Math.sin(t * Math.PI) * .18 * d;
      return [(a[0] * k1 + b[0] * k2) * lift, (a[1] * k1 + b[1] * k2) * lift, (a[2] * k1 + b[2] * k2) * lift];
    }
    var tt = 0;
    function draw() {
      if (visible || !tt) {
        tt += 1; if (!reduce) rot += .0025;
        var cr = Math.cos(rot), sr = Math.sin(rot);
        ctx.clearRect(0, 0, W, W);
        var g = ctx.createRadialGradient(W * .4, W * .38, R * .1, W / 2, W / 2, R * 1.1);
        g.addColorStop(0, 'rgba(226,152,115,.18)'); g.addColorStop(1, 'rgba(6,43,60,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(W / 2, W / 2, R * 1.08, 0, 7); ctx.fill();
        for (var i = 0; i < pts.length; i++) {
          var q = proj(pts[i], cr, sr); if (q[2] < -.05) continue;
          ctx.fillStyle = 'rgba(244,236,226,' + (.12 + q[2] * .45) + ')';
          ctx.beginPath(); ctx.arc(q[0], q[1], W * .0028 * (.6 + q[2] * .6), 0, 7); ctx.fill();
        }
        ctx.lineWidth = W * .0022;
        arcs.forEach(function (a, ai) {
          var A = hubs[a[0]].v, B = hubs[a[1]].v, started = false; ctx.beginPath();
          for (var s = 0; s <= 40; s++) { var q = proj(slerp(A, B, s / 40), cr, sr); if (q[2] < 0) { started = false; continue; } if (!started) { ctx.moveTo(q[0], q[1]); started = true; } else ctx.lineTo(q[0], q[1]); }
          ctx.strokeStyle = 'rgba(234,216,127,.55)'; ctx.stroke();
          var m = proj(slerp(A, B, ((tt * .006) + ai * .17) % 1), cr, sr);
          if (m[2] > 0) { ctx.fillStyle = '#ead87f'; ctx.beginPath(); ctx.arc(m[0], m[1], W * .005, 0, 7); ctx.fill(); }
        });
        ctx.font = '500 ' + Math.round(W * .022) + 'px "Geist Mono", monospace';
        hubs.forEach(function (h, i) {
          var q = proj(h.v, cr, sr); if (q[2] < .05) return;
          var pulse = (Math.sin(tt * .05 + i) + 1) / 2;
          ctx.fillStyle = 'rgba(226,152,115,' + (.25 * (1 - pulse)) + ')'; ctx.beginPath(); ctx.arc(q[0], q[1], W * (.012 + pulse * .02), 0, 7); ctx.fill();
          ctx.fillStyle = '#e29873'; ctx.beginPath(); ctx.arc(q[0], q[1], W * .009, 0, 7); ctx.fill();
          ctx.fillStyle = 'rgba(244,236,226,' + Math.min(1, q[2] * 1.6) + ')';
          ctx.fillText(h.n.toUpperCase(), q[0] + W * .018, q[1] - W * .012);
        });
      }
      if (!reduce) requestAnimationFrame(draw);
    }
    draw();
  })();

  /* ---------- Hero fit check (one sentence) ---------- */
  var fit = { sector: '', stage: '', region: '' }, FOCUS = ['Personal Health', 'Beauty', 'Food & Drink', 'Techbio', 'Sustainability'];
  var fitForm = $('#fitForm'), fitRes = $('#fitRes');
  $$('select', fitForm).forEach(function (s) {
    s.addEventListener('change', function () {
      fit[s.name] = s.value; s.classList.toggle('is-set', !!s.value); s.closest('.sel').classList.remove('is-miss');
      if (fit.sector && fit.stage && fit.region) scoreFit();
    });
  });
  fitForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var miss = $$('select', fitForm).filter(function (s) { return !s.value; });
    if (miss.length) {
      miss[0].focus();
      if (G && !reduce) G.fromTo(miss.map(function (m) { return m.closest('.sel'); }), { x: -6 }, { x: 0, duration: .6, ease: 'elastic.out(1,.3)' });
      return;
    }
    scoreFit();
  });
  function scoreFit() {
    var s = (FOCUS.indexOf(fit.sector) > -1 ? 40 : 15) + (fit.stage !== 'Series B+' ? 40 : 5) + (fit.region !== 'Elsewhere' ? 20 : 10), m;
    if (s >= 95) m = '<b>Strong fit (' + s + '%).</b> ' + fit.sector + ' at ' + fit.stage + ' is right in our sweet spot. Send your deck today.';
    else if (fit.stage === 'Series B+') m = '<b>A little late for us (' + s + '%).</b> We invest pre-seed to Series A, but we\'d love to follow your journey.';
    else if (FOCUS.indexOf(fit.sector) < 0) m = '<b>Possible fit (' + s + '%).</b> You\'re outside our five areas. If you cultivate joy through science, make the case.';
    else m = '<b>Good fit (' + s + '%).</b> We invest globally and back founders far from our hubs. Share your deck.';
    if (fit.region === 'Asia' && /Beauty|Food/.test(fit.sector)) m += ' <b>Joyance Asia</b> will take a close look.';
    fitRes.hidden = false;
    $('#fitText').innerHTML = m;
    var bar = $('#fitBar'); bar.style.width = '0'; requestAnimationFrame(function () { requestAnimationFrame(function () { bar.style.width = s + '%'; }); });
    $('#fitBtn').hidden = true;
    track('fit_check_complete', { score: s, sector: fit.sector, stage: fit.stage, region: fit.region });
  }

  /* ---------- Pitch drawer ---------- */
  var drawer = $('#drawer'), form = $('#pitchForm'), step = 1, lastFocus = null;
  var stepEls = $$('.dstep', form), prog_ = $('#dProg'), next = $('#dNext'), back = $('#dBack'), err = $('#dErr');
  function openPitch(src) {
    lastFocus = document.activeElement;
    if (fit.sector) $('#pSector').value = fit.sector;
    if (fit.stage) $('#pStage').value = fit.stage;
    if (fit.region) $('#pRegion').value = fit.region;
    if (src && src.dataset) {
      if (src.dataset.prefillSector) $('#pSector').value = src.dataset.prefillSector;
      if (src.dataset.prefillRegion) $('#pRegion').value = src.dataset.prefillRegion;
    }
    closeMenu();
    drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false'); document.body.classList.add('drawer-open');
    if (lenis) lenis.stop();
    setTimeout(function () { var f = $('.dstep.is-on input', form); if (f) f.focus({ preventScroll: true }); }, 500);
    track('pitch_open', { source: (src && src.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40) });
  }
  function closePitch() {
    drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true'); document.body.classList.remove('drawer-open');
    if (lenis) lenis.start();
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-open-pitch]');
    if (o && !o.disabled) { e.preventDefault(); openPitch(o); return; }
    var c = e.target.closest('[data-close-pitch]');
    if (c) { var h = c.getAttribute('href'); closePitch(); if (h && h[0] === '#') { e.preventDefault(); setTimeout(function () { scrollToEl($(h)); }, 350); } return; }
    var a = e.target.closest('a[href^="#"]');
    if (a && a.getAttribute('href').length > 1) { var t = $(a.getAttribute('href')); if (t) { e.preventDefault(); closeMenu(); scrollToEl(t, a.closest('.fan') ? -100 : -90); } }
  });
  document.addEventListener('keydown', function (e) {
    var t = e.target;
    if ((e.key === 'Enter' || e.key === ' ') && t.matches && t.matches('li[data-open-pitch]')) { e.preventDefault(); openPitch(t); return; }
    if (!drawer.classList.contains('is-open')) { if (e.key === 'Escape') closeMenu(); return; }
    if (e.key === 'Escape') closePitch();
    if (e.key === 'Tab') {
      var f = $$('a[href],button:not([disabled]),input,select,textarea', $('.drawer__panel')).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  function showStep(n) {
    step = n;
    stepEls.forEach(function (s) { s.classList.toggle('is-on', +s.dataset.step === n); });
    $$('#dSteps span').forEach(function (s, i) { s.classList.toggle('is-on', i < n); });
    prog_.style.width = (n / 3 * 100) + '%';
    back.hidden = n === 1;
    next.innerHTML = n === 3 ? 'Submit pitch <span class="arr">→</span>' : 'Continue <span class="arr">→</span>';
    err.textContent = '';
    var f = $('.dstep.is-on input, .dstep.is-on select', form); if (f) f.focus({ preventScroll: true });
  }
  function validStep() {
    var ok = true, first = null;
    $$('[data-step="' + step + '"] [required]', form).forEach(function (el) {
      var bad = el.type === 'checkbox' ? !el.checked : !el.value.trim() || (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value));
      var fl = el.closest('.field'); if (fl) fl.classList.toggle('is-bad', bad);
      if (bad) { ok = false; first = first || el; }
    });
    if (!ok) { err.textContent = first.type === 'checkbox' ? 'Please accept the terms to continue.' : 'Please complete the highlighted fields.'; first.focus(); }
    return ok;
  }
  next.addEventListener('click', function () {
    if (!validStep()) return;
    track('pitch_step_complete', { step: step });
    if (step < 3) return showStep(step + 1);
    // Demo submit: connect to Joyance's form / CRM endpoint at build time
    next.disabled = true; next.textContent = 'Sending…';
    setTimeout(function () {
      $('#sName').textContent = $('#pName').value.trim().split(' ')[0] || 'founder';
      stepEls.forEach(function (s) { s.classList.remove('is-on'); });
      $('.dsuccess', form).hidden = false; $('.dform__nav', form).hidden = true; err.textContent = '';
      $('.drawer__progress').style.visibility = 'hidden'; $('#dSteps').style.visibility = 'hidden'; $('.drawer__aside').hidden = true;
      track('pitch_submit', { sector: $('#pSector').value, stage: $('#pStage').value });
    }, 900);
  });
  back.addEventListener('click', function () { showStep(step - 1); });
  form.addEventListener('submit', function (e) { e.preventDefault(); next.click(); });
  form.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type !== 'checkbox') { e.preventDefault(); next.click(); } });
  form.addEventListener('input', function (e) { var f = e.target.closest('.field'); if (f) f.classList.remove('is-bad'); });

  /* ---------- Newsletter ---------- */
  $('#newsForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var em = $('#newsEmail'), msg = $('.news__msg', this);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value)) { msg.textContent = 'Please enter a valid email address.'; em.focus(); return; }
    msg.textContent = 'You\'re in. Watch your inbox for the next Joyance letter.'; em.value = ''; track('newsletter_subscribe');
  });

  /* ---------- FAQ: one open at a time ---------- */
  $$('#acc details').forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) { $$('#acc details').forEach(function (o) { if (o !== d) o.open = false; }); track('faq_open', { q: $('summary', d).textContent }); }
      if (ST) setTimeout(function () { ST.refresh(); }, 50);
    });
  });

  /* ---------- Nav, menu, mobile CTA ---------- */
  var nav = $('#nav'), lastY = 0, mcta = $('#mcta'), menuBtn = $('#menuBtn'), overlay = $('#overlay');
  function onNav() {
    var y = scrollY;
    nav.classList.toggle('is-hidden', y > 700 && y > lastY + 2 && overlay.hidden && !document.body.classList.contains('drawer-open'));
    if (y < lastY - 2) nav.classList.remove('is-hidden');
    lastY = y;
    var heroH = innerHeight * .8, contact = $('#contact').getBoundingClientRect().top;
    mcta.classList.toggle('is-on', y > heroH && contact > innerHeight * .5);
    document.body.classList.toggle('past-hero', y > heroH * .7);
  }
  addEventListener('scroll', onNav, { passive: true }); onNav();
  function closeMenu() { if (!overlay.hidden) { overlay.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.setAttribute('aria-label', 'Open menu'); if (lenis) lenis.start(); } }
  menuBtn.addEventListener('click', function () {
    var open = overlay.hidden; overlay.hidden = !open; menuBtn.setAttribute('aria-expanded', open); menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open) { if (lenis) lenis.stop(); if (G && !reduce) G.from('.overlay nav a', { y: 40, opacity: 0, stagger: .05, duration: .8, ease: 'expo.out' }); }
    else if (lenis) lenis.start();
  });
  var links = $$('.nav__links a');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id); }); }); }, { rootMargin: '-45% 0px -50% 0px' });
    ['thesis', 'portfolio', 'team', 'asia', 'insights', 'faq'].forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* ---------- Design rationale notes ---------- */
  $$('[data-note]').forEach(function (s) {
    var p = s.dataset.note.split('|'), n = document.createElement('div');
    n.className = 'note'; n.setAttribute('role', 'note'); n.innerHTML = '<b>' + p[0] + '</b>' + p[1];
    s.appendChild(n);
  });
  var nt = $('#notesToggle');
  function setNotes(on) { document.body.classList.toggle('notes-on', on); nt.setAttribute('aria-pressed', on); $('.notes-toggle__lbl', nt).textContent = on ? 'Hide rationale' : 'Design rationale'; track('notes_toggle', { on: on }); }
  nt.addEventListener('click', function () { setNotes(!document.body.classList.contains('notes-on')); });
  if (/[?&]notes=1/.test(location.search)) setNotes(true);

  /* ---------- Reveals ---------- */
  if (G && ST && !reduce) {
    $$('.section .h2, .final__h').forEach(function (h) {
      G.from(h, { y: 60, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
    });
    ['.eyebrow', '.head__p', '.stat', '.pfc', '.reason', '.steps li', '.q', '.person', '.asia__copy>p', '.chips li', '.globe', '.post', '.news', '.acc details', '.faq__card', '.routes a', '.footer__top>*', '.sig'].forEach(function (sel) {
      var els = $$(sel).filter(function (el) { return !el.closest('.hero'); }); if (!els.length) return;
      ST.batch(els, { start: 'top 92%', once: true, onEnter: function (b) { G.from(b, { y: 46, opacity: 0, duration: 1.1, stagger: .07, ease: 'expo.out', clearProps: 'transform,opacity' }); } });
    });
    G.from('.final__card', { scale: .92, borderRadius: 120, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.final__card', start: 'top 90%', once: true } });
    G.from('.footer__word', { yPercent: 40, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.footer__word', start: 'top 98%', once: true } });
    if (finePointer) $$('.btn--xl, .btn--lg').forEach(function (b) {
      b.addEventListener('mousemove', function (e) { var r = b.getBoundingClientRect(); G.to(b, { x: (e.clientX - r.left - r.width / 2) * .18, y: (e.clientY - r.top - r.height / 2) * .3, duration: .5, ease: 'power3.out' }); });
      b.addEventListener('mouseleave', function () { G.to(b, { x: 0, y: 0, duration: .9, ease: 'elastic.out(1,.35)' }); });
    });
    addEventListener('load', function () { ST.refresh(); onScene(); segs.forEach(moveInd); });
  }
})();
