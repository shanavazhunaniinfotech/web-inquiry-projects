/* Navigator v2 */
(function () {
  var d = document, body = d.body, html = d.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var G = window.gsap, ST = window.ScrollTrigger;
  var desktop = function () { return innerWidth > 900; };
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };

  /* ---------- clocks ---------- */
  function tick() {
    $$('.clock').forEach(function (c) {
      try { c.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: c.dataset.tz }).format(new Date()); } catch (e) {}
    });
  }
  tick(); setInterval(tick, 15000);

  /* ---------- smooth scroll ---------- */
  var lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    if (G && ST) {
      G.registerPlugin(ST);
      lenis.on('scroll', ST.update);
      G.ticker.add(function (t) { lenis.raf(t * 1000); });
      G.ticker.lagSmoothing(0);
    } else {
      (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })();
    }
  } else if (G && ST) { G.registerPlugin(ST); }

  function goTo(target) {
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { offset: -20, duration: 1.4 });
    else target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id.length < 2) return;
      var t = $(id); if (!t) return;
      e.preventDefault(); closeMenu(); goTo(t);
    });
  });

  /* ---------- logo ---------- */
  var brand = $('.brand'), logoAnim = null, logoCollapsed = false;
  if (window.lottie) {
    try {
      logoAnim = lottie.loadAnimation({ container: $('#logoLottie'), renderer: 'svg', loop: false, autoplay: false, path: 'assets/logo.json' });
      logoAnim.addEventListener('DOMLoaded', function () { logoAnim.goToAndStop(0, true); });
      logoAnim.addEventListener('data_failed', function () { brand.classList.add('no-lottie'); });
    } catch (e) { brand.classList.add('no-lottie'); }
  } else brand.classList.add('no-lottie');

  /* ---------- header ---------- */
  var hdr = $('#hdr'), lastY = 0, mbar = $('#mbar'), bookSec = $('#book'), prog = $('#progress');
  function onScroll() {
    var y = scrollY;
    hdr.classList.toggle('is-solid', y > 60);
    hdr.classList.toggle('is-hidden', y > 400 && y > lastY && !menu.classList.contains('is-open') && !body.classList.contains('notes-on'));
    lastY = y;
    var max = d.documentElement.scrollHeight - innerHeight;
    prog.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
    var bt = bookSec.getBoundingClientRect().top;
    mbar.classList.toggle('is-on', y > innerHeight * .8 && bt > innerHeight * .5);
    if (logoAnim && logoAnim.isLoaded) {
      var c = y > 140;
      if (c !== logoCollapsed) {
        logoCollapsed = c;
        if (reduce) logoAnim.goToAndStop(c ? logoAnim.totalFrames - 1 : 0, true);
        else { logoAnim.setDirection(c ? 1 : -1); logoAnim.play(); }
      }
    }
    // light/dark header over sections
    var probe = 42, light = false;
    $$('.manifesto,.process,.simon,.faq,.book').forEach(function (s) {
      var r = s.getBoundingClientRect(); if (r.top <= probe && r.bottom >= probe) light = true;
    });
    hdr.classList.toggle('is-light', light);
  }
  addEventListener('scroll', onScroll, { passive: true });

  /* ---------- menu ---------- */
  var menu = $('#menu'), burger = $('#burger');
  function closeMenu() { body.classList.remove('menu-open'); menu.classList.remove('is-open'); burger.setAttribute('aria-expanded', false); menu.setAttribute('aria-hidden', true); }
  burger.addEventListener('click', function () {
    var o = menu.classList.toggle('is-open'); body.classList.toggle('menu-open', o);
    burger.setAttribute('aria-expanded', o); menu.setAttribute('aria-hidden', !o);
  });

  /* ---------- region + language ---------- */
  var REG = { nz: { f: '🇳🇿', l: 'New Zealand', lang: 'en' }, es: { f: '🇪🇸', l: 'España', lang: 'es' }, global: { f: '🌐', l: 'Global', lang: 'en' } };
  var i18n = $$('[data-es]');
  i18n.forEach(function (el) { el.setAttribute('data-en', el.innerHTML); });
  function setRegion(r, save) {
    if (!REG[r]) r = 'global';
    var c = REG[r]; body.dataset.region = r;
    $$('[data-show]').forEach(function (el) { el.hidden = el.dataset.show.split(' ').indexOf(r) < 0; });
    $('#regionFlag').textContent = c.f; $('#regionLabel').textContent = c.l;
    $$('[data-set-region]').forEach(function (b) { b.setAttribute('aria-current', b.dataset.setRegion === r); });
    var nz = $('#office-nz'), es = $('#office-es');
    if (r === 'es') nz.parentNode.insertBefore(es, nz); else es.parentNode.insertBefore(nz, es);
    var stack = $('#stack'), cards = $$('.scard', stack), key = r === 'nz' ? 'orderNz' : 'orderEs';
    cards.sort(function (a, b) { return a.dataset[key] - b.dataset[key]; }).forEach(function (c) { stack.appendChild(c); });
    html.lang = c.lang;
    i18n.forEach(function (el) { el.innerHTML = el.getAttribute(c.lang === 'es' ? 'data-es' : 'data-en'); });
    buildManifesto();
    if (save) try { localStorage.setItem('nav2-region', r); } catch (e) {}
    if (ST) { buildStack(); ST.refresh(); }
  }
  function detect() {
    var q = new URLSearchParams(location.search).get('region'); if (REG[q]) return q;
    try { var s = localStorage.getItem('nav2-region'); if (REG[s]) return s; } catch (e) {}
    var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    if (/Auckland|Chatham/.test(tz)) return 'nz';
    if (/Madrid|Canary|Ceuta/.test(tz) || /^es\b/i.test(navigator.language || '')) return 'es';
    return 'global';
  }
  var region = $('#region'), rBtn = $('#regionBtn');
  rBtn.addEventListener('click', function (e) { e.stopPropagation(); rBtn.setAttribute('aria-expanded', region.classList.toggle('is-open')); });
  d.addEventListener('click', function () { region.classList.remove('is-open'); rBtn.setAttribute('aria-expanded', false); });
  $$('[data-set-region]').forEach(function (b) { b.addEventListener('click', function () { setRegion(b.dataset.setRegion, true); }); });

  /* ---------- manifesto words ---------- */
  var manTrig = null;
  function buildManifesto() {
    var p = $('#manifestoTxt');
    var walk = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = d.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (w) {
            if (!w) return;
            if (/^\s+$/.test(w)) frag.appendChild(d.createTextNode(' '));
            else { var s = d.createElement('span'); s.className = 'mw'; s.textContent = w; frag.appendChild(s); }
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1 && !n.classList.contains('mw')) walk(n);
      });
    };
    walk(p);
    if (!G || !ST || reduce) { $$('.mw', p).forEach(function (w) { w.style.opacity = 1; }); return; }
    if (manTrig) manTrig.kill();
    var words = $$('.mw', p);
    manTrig = ST.create({
      trigger: p, start: 'top 80%', end: 'bottom 45%', scrub: true,
      onUpdate: function (s) {
        var n = Math.round(s.progress * words.length);
        words.forEach(function (w, i) { w.style.opacity = i < n ? 1 : .14; });
      }
    });
  }

  /* ---------- stacking story cards ---------- */
  var stackTweens = [];
  function buildStack() {
    stackTweens.forEach(function (t) { if (t.scrollTrigger) t.scrollTrigger.kill(); t.kill(); });
    stackTweens = [];
    if (!G || !ST || reduce || !desktop()) { $$('.scard').forEach(function (c) { c.style.transform = ''; c.style.filter = ''; }); return; }
    var cards = $$('.scard');
    cards.forEach(function (c, i) {
      var next = cards[i + 1]; if (!next) return;
      stackTweens.push(G.to(c, { scale: .9 + i * .02, filter: 'brightness(.6)', ease: 'none',
        scrollTrigger: { trigger: next, start: 'top bottom', end: 'top ' + (130 + i * 20) + 'px', scrub: true } }));
    });
  }

  setRegion(detect(), false);

  /* ---------- goal → form ---------- */
  var form = $('#mform'), steps = $$('.mstep', form), cur = 1;
  function showStep(n) {
    cur = n;
    steps.forEach(function (s) { s.classList.toggle('is-on', +s.dataset.step === n); });
    $('#stepNow').textContent = n;
    $('#stepFill').style.transform = 'scaleX(' + n / 3 + ')';
    var first = $('.mstep.is-on input', form); if (first && n === 3) setTimeout(function () { $('#m-name').focus({ preventScroll: true }); }, 350);
  }
  $$('[data-goal]').forEach(function (a) {
    a.addEventListener('click', function () {
      var r = $('input[name="goal"][value="' + a.dataset.goal + '"]', form);
      if (r) { r.checked = true; showStep(2); }
    });
  });
  $$('input[name="goal"],input[name="where"]', form).forEach(function (r) {
    r.addEventListener('change', function () { setTimeout(function () { showStep(r.name === 'goal' ? 2 : 3); }, 260); });
  });
  $$('[data-back]', form).forEach(function (b) { b.addEventListener('click', function () { showStep(Math.max(1, cur - 1)); }); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    [['m-name', function (v) { return v.trim().length > 1; }], ['m-email', function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }]].forEach(function (f) {
      var el = $('#' + f[0]), bad = !f[1](el.value); el.parentNode.classList.toggle('is-err', bad); if (bad && ok) { el.focus(); ok = false; }
    });
    if (!ok) return;
    // TODO before launch: send to Simon's form handler (Webflow form / email service).
    $('#mdone').hidden = false;
    $('#stepFill').style.transform = 'scaleX(1)';
    if (G && !reduce) G.from('#mdone > *', { y: 24, opacity: 0, stagger: .08, duration: .8, ease: 'expo.out' });
  });
  form.addEventListener('input', function (e) { var f = e.target.closest('.fld'); if (f) f.classList.remove('is-err'); });

  /* ---------- packages ---------- */
  var pkGrid = $('#pkGrid');
  $$('[data-pick]').forEach(function (b) {
    b.addEventListener('click', function () {
      var same = b.classList.contains('is-on');
      $$('[data-pick]').forEach(function (x) { x.classList.remove('is-on'); });
      $$('.pk').forEach(function (p) { p.classList.remove('is-pick'); });
      pkGrid.classList.toggle('has-pick', !same);
      if (same) return;
      b.classList.add('is-on');
      var c = $('#pk-' + b.dataset.pick); c.classList.add('is-pick');
      if (!desktop()) goTo(c);
    });
  });
  $$('.pk').forEach(function (p) {
    p.addEventListener('pointermove', function (e) {
      var r = p.getBoundingClientRect();
      p.style.setProperty('--mx', (e.clientX - r.left) + 'px'); p.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* ---------- FAQ: one open ---------- */
  var faqs = $$('#faqList details');
  faqs.forEach(function (dt) { dt.addEventListener('toggle', function () { if (dt.open) faqs.forEach(function (o) { if (o !== dt) o.open = false; }); setTimeout(function () { ST && ST.refresh(); }, 50); }); });

  /* ---------- notes ---------- */
  var nBtn = $('#notesToggle');
  function notes(on) {
    body.classList.toggle('notes-on', on); nBtn.setAttribute('aria-pressed', on);
    $$('.note-pin').forEach(function (n) { n.remove(); });
    if (on) $$('[data-note]').forEach(function (el, i) {
      var p = d.createElement('aside'); p.className = 'note-pin';
      p.innerHTML = '<div class="note-pin__in"><span class="note-pin__n">' + (i + 1) + '</span><p><b>Why this is here</b>' + el.dataset.note + '</p></div>';
      el.parentNode.insertBefore(p, el);
    });
    if (ST) setTimeout(function () { buildStack(); ST.refresh(); }, 60);
  }
  nBtn.addEventListener('click', function () { notes(!body.classList.contains('notes-on')); });
  $('#notesMenu').addEventListener('click', function () { closeMenu(); notes(!body.classList.contains('notes-on')); });

  /* ---------- globe (d3-geo orthographic, canvas 2D) ---------- */
  function startGlobe() {
    var canvas = $('#globe'); if (!canvas || !window.d3 || !d3.geoOrthographic || !window.topojson) return;
    var ctx = canvas.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 2), size = 0;
    var AKL = [174.7633, -36.8485], PMI = [2.6502, 39.5696];
    var route = { type: 'LineString', coordinates: [AKL, PMI] };
    var interp = d3.geoInterpolate(AKL, PMI);
    var grat = d3.geoGraticule10();
    var proj = d3.geoOrthographic().clipAngle(90).precision(.6);
    var path = d3.geoPath(proj, ctx);
    var land = null, pattern = null, rot = -60, tilt = -18, visible = true, drag = null, t0 = performance.now();
    function fit() {
      size = canvas.offsetWidth; canvas.width = size * dpr; canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      proj.scale(size / 2 - 6).translate([size / 2, size / 2]);
      var tile = document.createElement('canvas'), s = Math.max(5, Math.round(size / 150));
      tile.width = tile.height = s * dpr; var tc = tile.getContext('2d');
      tc.fillStyle = 'rgba(255,243,109,.78)'; tc.beginPath(); tc.arc(s * dpr / 2, s * dpr / 2, .95 * dpr, 0, 7); tc.fill();
      pattern = ctx.createPattern(tile, 'repeat'); if (pattern.setTransform) pattern.setTransform(new DOMMatrix().scale(1 / dpr));
    }
    function clockFor(tz) { try { return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz }).format(new Date()); } catch (e) { return ''; } }
    function marker(ll, label, tz, now) {
      var c = proj.rotate(), center = [-c[0], -c[1]];
      if (d3.geoDistance(ll, center) > Math.PI / 2 - .05) return;
      var p = proj(ll), pulse = (now / 1600) % 1;
      ctx.beginPath(); ctx.arc(p[0], p[1], 6 + pulse * 22, 0, 7); ctx.strokeStyle = 'rgba(255,243,109,' + (1 - pulse) * .6 + ')'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.beginPath(); ctx.arc(p[0], p[1], 6, 0, 7); ctx.fillStyle = '#fff36d'; ctx.fill();
      ctx.beginPath(); ctx.arc(p[0], p[1], 2.5, 0, 7); ctx.fillStyle = '#121011'; ctx.fill();
      var txt = label + '  ' + clockFor(tz); ctx.font = '600 13px "Hanken Grotesk", sans-serif';
      var w = ctx.measureText(txt).width + 22, x = p[0] + 14, y = p[1] - 30;
      ctx.fillStyle = 'rgba(18,16,17,.85)'; ctx.strokeStyle = 'rgba(255,255,255,.14)'; ctx.lineWidth = 1;
      ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, 26, 13); else ctx.rect(x, y, w, 26); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.fillText(txt, x + 11, y + 17.5);
    }
    function draw(now) {
      if (!size) return;
      proj.rotate([rot, tilt]);
      ctx.clearRect(0, 0, size, size);
      var r = size / 2 - 6, g = ctx.createRadialGradient(size * .38, size * .32, r * .1, size / 2, size / 2, r);
      g.addColorStop(0, '#2a2624'); g.addColorStop(1, '#0c0a0a');
      ctx.beginPath(); path({ type: 'Sphere' }); ctx.fillStyle = g; ctx.fill();
      ctx.beginPath(); path(grat); ctx.strokeStyle = 'rgba(255,255,255,.055)'; ctx.lineWidth = 1; ctx.stroke();
      if (land) {
        ctx.beginPath(); path(land); ctx.fillStyle = 'rgba(255,255,255,.035)'; ctx.fill();
        ctx.fillStyle = pattern; ctx.fill();
      }
      // route
      ctx.beginPath(); path(route); ctx.setLineDash([2, 7]); ctx.lineDashOffset = -now / 40; ctx.strokeStyle = 'rgba(255,243,109,.95)'; ctx.lineWidth = 2; ctx.stroke(); ctx.setLineDash([]);
      var k = ((now - t0) / 7000) % 1, pt = interp(k), c = proj.rotate();
      if (d3.geoDistance(pt, [-c[0], -c[1]]) < Math.PI / 2) {
        var pp = proj(pt); ctx.beginPath(); ctx.arc(pp[0], pp[1], 10, 0, 7); ctx.fillStyle = 'rgba(255,243,109,.18)'; ctx.fill();
        ctx.beginPath(); ctx.arc(pp[0], pp[1], 4, 0, 7); ctx.fillStyle = '#fff'; ctx.fill();
      }
      marker(AKL, 'Auckland', 'Pacific/Auckland', now);
      marker(PMI, 'Palma', 'Europe/Madrid', now);
      ctx.beginPath(); path({ type: 'Sphere' }); ctx.strokeStyle = 'rgba(255,243,109,.28)'; ctx.lineWidth = 1.2; ctx.stroke();
    }
    function loop(now) {
      if (visible) { if (drag === null && !reduce) rot += .09; draw(now); }
      requestAnimationFrame(loop);
    }
    fit(); addEventListener('resize', function () { fit(); });
    fetch('assets/land-110m.json').then(function (r) { return r.json(); }).then(function (topo) {
      land = topojson.feature(topo, topo.objects.land); canvas.classList.add('is-on');
    }).catch(function () { canvas.classList.add('is-on'); });
    canvas.addEventListener('pointerdown', function (e) { drag = { x: e.clientX, y: e.clientY, r: rot, t: tilt }; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing'; });
    canvas.addEventListener('pointermove', function (e) { if (!drag) return; rot = drag.r + (e.clientX - drag.x) * .35; tilt = Math.max(-60, Math.min(60, drag.t - (e.clientY - drag.y) * .25)); });
    canvas.addEventListener('pointerup', function () { drag = null; canvas.style.cursor = 'grab'; });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(canvas);
    requestAnimationFrame(loop);
  }
  startGlobe();

  /* ---------- cursor ---------- */
  var cur$ = $('#cursor'), curTxt = $('#cursorTxt');
  if (matchMedia('(hover:hover) and (pointer:fine)').matches && G) {
    var xTo = G.quickTo(cur$, 'x', { duration: .45, ease: 'power3' }), yTo = G.quickTo(cur$, 'y', { duration: .45, ease: 'power3' });
    addEventListener('pointermove', function (e) { cur$.style.opacity = 1; xTo(e.clientX); yTo(e.clientY); });
    $$('[data-cursor]').forEach(function (el) {
      el.addEventListener('pointerenter', function () { curTxt.textContent = el.dataset.cursor; cur$.classList.add('is-big'); });
      el.addEventListener('pointerleave', function () { cur$.classList.remove('is-big'); });
    });
  }

  /* ---------- magnetic ---------- */
  if (G && !reduce) $$('.magnetic').forEach(function (b) {
    b.addEventListener('pointermove', function (e) {
      var r = b.getBoundingClientRect();
      G.to(b, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .5, ease: 'power3.out' });
    });
    b.addEventListener('pointerleave', function () { G.to(b, { x: 0, y: 0, duration: .8, ease: 'elastic.out(1,.4)' }); });
  });

  /* ---------- loader + intro ---------- */
  var loader = $('#loader');
  function intro() {
    onScroll();
    if (!G || reduce) return;
    G.from('.hero__h .ln>*', { yPercent: 110, duration: 1.3, ease: 'expo.out', stagger: .09 });
    G.from('.hero__k, .hero__foot > *', { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, delay: .35 });
    G.from('.hero__globe', { scale: .8, opacity: 0, duration: 1.8, ease: 'expo.out', delay: .1 });
    G.from('.globe__legend', { y: 20, opacity: 0, duration: 1, ease: 'expo.out', delay: .9 });
    G.from('.hdr__in > *', { y: -20, opacity: 0, duration: 1, ease: 'expo.out', stagger: .06, delay: .2 });
  }
  var seen = false; try { seen = sessionStorage.getItem('nav2-seen'); } catch (e) {}
  if (!G || reduce || seen) { loader.remove(); intro(); }
  else {
    body.classList.add('is-loading'); if (lenis) lenis.stop();
    var o = { v: 0 };
    G.timeline()
      .from('.loader__word > *', { yPercent: 110, duration: .9, ease: 'expo.out', stagger: .08 })
      .to(o, { v: 100, duration: 1.1, ease: 'power2.inOut', onUpdate: function () {
        $('#loaderCount').textContent = String(Math.round(o.v)).padStart(2, '0');
        $('#loaderBar').style.transform = 'scaleX(' + o.v / 100 + ')';
      } }, '<')
      .to(loader, { yPercent: -100, duration: 1, ease: 'expo.inOut', onStart: intro, onComplete: function () {
        loader.remove(); body.classList.remove('is-loading'); if (lenis) lenis.start();
        try { sessionStorage.setItem('nav2-seen', 1); } catch (e) {}
      } }, '+=.1');
  }

  if (!G || !ST || reduce) { onScroll(); return; }

  /* ---------- marquee ---------- */
  var mq = $('#marquee'); mq.innerHTML += mq.innerHTML;
  var mqT = G.to(mq, { xPercent: -50, duration: 28, ease: 'none', repeat: -1 });
  ST.create({ onUpdate: function (s) {
    var v = s.getVelocity() / 600; G.to(mqT, { timeScale: 1 + Math.min(Math.abs(v), 5) * (v < 0 ? -1 : 1), duration: .3, overwrite: true });
    G.to(mqT, { timeScale: 1, duration: 1.2, delay: .3, overwrite: false });
  } });

  /* ---------- counters ---------- */
  $$('.count').forEach(function (c) {
    var to = +c.dataset.to, o = { v: 0 };
    ST.create({ trigger: c, start: 'top 88%', once: true, onEnter: function () {
      G.to(o, { v: to, duration: to > 100 ? 2.2 : 1.2, ease: 'power3.out', onUpdate: function () { c.textContent = Math.round(o.v).toLocaleString('en-NZ'); } });
    } });
  });

  /* ---------- section headings reveal ---------- */
  $$('.h2, .book__h, .scard h3, .panel h3').forEach(function (h) {
    G.from(h, { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 90%', once: true } });
  });
  $$('.process__list li, .principles li, .pk, .faq__list details, .office, .stat').forEach(function (el, i) {
    G.from(el, { y: 40, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  });

  /* ---------- horizontal services ---------- */
  var mm = G.matchMedia();
  mm.add('(min-width: 901px)', function () {
    var track = $('#hsTrack');
    var dist = function () { return track.scrollWidth - innerWidth; };
    var t = G.to(track, { x: function () { return -dist(); }, ease: 'none',
      scrollTrigger: { trigger: '.hs', start: 'top top', end: function () { return '+=' + dist(); }, pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 } });
    $$('.panel__img img').forEach(function (img) {
      G.fromTo(img, { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: img.closest('.panel'), containerAnimation: t, start: 'left right', end: 'right left', scrub: true } });
    });
    return function () { G.set(track, { x: 0 }); };
  });
  mm.add('(max-width: 900px)', function () {
    $$('.panel').forEach(function (p) { G.from(p, { y: 60, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: p, start: 'top 90%', once: true } }); });
  });

  /* ---------- process line ---------- */
  G.to('#processFill', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '#processList', start: 'top 60%', end: 'bottom 60%', scrub: true } });
  $$('.process__list li').forEach(function (li) { ST.create({ trigger: li, start: 'top 60%', onToggle: function (s) { li.classList.toggle('is-on', s.isActive || s.progress > 0); }, end: 'max' }); });

  /* ---------- stack ---------- */
  buildStack();
  addEventListener('resize', function () { clearTimeout(window.__rs); window.__rs = setTimeout(buildStack, 200); });

  /* ---------- simon ---------- */
  G.to('#simonFrame', { clipPath: 'inset(0% 0 0 0 round 400px 400px 28px 28px)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: '#simonFrame', start: 'top 80%', once: true } });
  G.fromTo('#simonFrame img', { yPercent: -10 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.simon', start: 'top bottom', end: 'bottom top', scrub: true } });
  G.from('.simon__card, .simon__route', { scale: .8, opacity: 0, duration: 1, ease: 'back.out(1.6)', stagger: .15, scrollTrigger: { trigger: '#simonFrame', start: 'top 60%', once: true } });

  /* ---------- footer word ---------- */
  G.from('.ftr__word', { yPercent: 40, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.ftr__word', start: 'top 95%', once: true } });

  addEventListener('load', function () { ST.refresh(); });
})();
