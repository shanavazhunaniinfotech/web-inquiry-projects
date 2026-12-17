/* Joyance Partners · "The Joyance Lens" interactions */
(function () {
  'use strict';
  var html = document.documentElement;
  html.classList.add('js');
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var isDesk = function () { return window.innerWidth > 900; };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  window.dataLayer = window.dataLayer || [];
  function track(ev, d) { window.dataLayer.push(Object.assign({ event: ev }, d || {})); }
  var G = window.gsap, ST = window.ScrollTrigger;
  if (G && ST) G.registerPlugin(ST);

  /* ---------- Smooth scroll ---------- */
  var lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: .09, smoothWheel: true });
    if (G) { lenis.on('scroll', ST ? ST.update : function () {}); G.ticker.add(function (t) { lenis.raf(t * 1000); }); G.ticker.lagSmoothing(0); }
    else { var raf = function (t) { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  }
  function scrollToEl(el, off) {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: off || 0, duration: 1.4 });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }

  /* ---------- Split display headings into masked words ---------- */
  function splitWords(el, cls) {
    var walk = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (ch) {
        if (ch.nodeType === 3) {
          var frag = document.createDocumentFragment();
          ch.textContent.split(/(\s+)/).forEach(function (w) {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
            var o = document.createElement('span'); o.className = cls + '-o';
            o.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.1em;margin-bottom:-.1em';
            var i = document.createElement('span'); i.className = cls; i.style.display = 'inline-block'; i.textContent = w;
            o.appendChild(i); frag.appendChild(o);
          });
          node.replaceChild(frag, ch);
        } else if (ch.nodeType === 1 && ch.tagName !== 'BR') walk(ch);
      });
    };
    walk(el);
  }

  /* ---------- Loader + hero intro ---------- */
  var loader = $('#loader'), seen = false;
  try { seen = sessionStorage.getItem('jy-seen') === '1'; sessionStorage.setItem('jy-seen', '1'); } catch (e) {}
  function heroIntro() {
    countUp();
    if (!G || reduce) return;
    var tl = G.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hero .li', { yPercent: 110, duration: 1.4, stagger: .09 })
      .from('.hero>.vf i', { scale: 2.2, opacity: 0, duration: 1.4, stagger: .05 }, 0)
      .from('.hero__meta span', { y: 16, opacity: 0, duration: 1, stagger: .06 }, .2)
      .from('.hero__lead, .hero__ctas, .hero__stats>div, .nav__in', { y: 26, opacity: 0, duration: 1.2, stagger: .06 }, .45);
  }
  if (!loader || reduce || !G) { if (loader) loader.remove(); heroIntro(); }
  else if (seen) {
    G.to(loader, { opacity: 0, duration: .5, onComplete: function () { loader.remove(); } }); heroIntro();
  } else {
    var num = $('#loaderNum'), o = { v: 0 };
    if (lenis) lenis.stop();
    G.timeline()
      .fromTo('.loader__frame', { scale: .5, rotate: -45, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: .9, ease: 'expo.out' })
      .from('.loader__logo', { scale: .6, opacity: 0, duration: .8, ease: 'expo.out' }, .15)
      .to(o, { v: 100, duration: 1.25, ease: 'power2.inOut', onUpdate: function () { num.textContent = Math.round(o.v); } }, 0)
      .to('.loader__frame', { width: innerWidth - 36, height: innerHeight - 36, duration: 1, ease: 'expo.inOut' }, 1.25)
      .to('.loader__logo, .loader__meta', { opacity: 0, duration: .4 }, 1.25)
      .to(loader, { backgroundColor: 'rgba(4,32,44,0)', duration: .6 }, 1.85)
      .add(function () { loader.classList.add('is-done'); if (lenis) lenis.start(); heroIntro(); }, 1.75)
      .to(loader, { opacity: 0, duration: .4, onComplete: function () { loader.remove(); } }, 2.2);
  }

  function countUp() {
    $$('.count').forEach(function (el) {
      var to = +el.dataset.to;
      if (reduce || !G) { el.textContent = to; return; }
      var o = { v: 0 }; G.to(o, { v: to, duration: 2, ease: 'power3.out', delay: .4, onUpdate: function () { el.textContent = Math.round(o.v); } });
    });
  }

  /* ---------- Hero aura (canvas gradient blobs) ---------- */
  (function aura() {
    var c = $('#aura'); if (!c) return;
    var ctx = c.getContext('2d'), w, h, t = 0, visible = true;
    var blobs = [
      { c: '226,152,115', x: .78, y: .3, r: .55, sx: .00021, sy: .00017 },
      { c: '234,216,127', x: .2, y: .85, r: .45, sx: .00016, sy: .00023 },
      { c: '11,74,99', x: .45, y: .45, r: .7, sx: .00012, sy: .0001 }
    ];
    function size() { var d = Math.min(devicePixelRatio || 1, 1.5) * .5; w = c.width = c.offsetWidth * d; h = c.height = c.offsetHeight * d; }
    size(); addEventListener('resize', size);
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(c);
    function draw(ts) {
      if (visible) {
        t = ts || 0;
        ctx.fillStyle = '#04202c'; ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = 'lighter';
        blobs.forEach(function (b, i) {
          var x = (b.x + Math.sin(t * b.sx + i) * .12) * w, y = (b.y + Math.cos(t * b.sy + i * 2) * .12) * h, r = b.r * Math.max(w, h);
          var g = ctx.createRadialGradient(x, y, 0, x, y, r);
          g.addColorStop(0, 'rgba(' + b.c + ',' + (i === 2 ? .55 : .22) + ')'); g.addColorStop(1, 'rgba(' + b.c + ',0)');
          ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        });
        ctx.globalCompositeOperation = 'source-over';
      }
      if (!reduce) requestAnimationFrame(draw);
    }
    draw(0);
  })();

  /* ---------- "joy" image cycler ---------- */
  (function () {
    var layers = $$('.jw'), name = $('#sectorName'), i = 0;
    var names = ['Personal Health', 'Beauty', 'Food & Drink', 'Techbio', 'Sustainability'];
    if (!layers.length || reduce) return;
    setInterval(function () {
      layers[i].classList.remove('jw--a'); i = (i + 1) % layers.length; layers[i].classList.add('jw--a');
      if (name) { name.style.opacity = 0; setTimeout(function () { name.textContent = names[i]; name.style.opacity = 1; }, 350); }
    }, 2600);
  })();

  /* ---------- Scroll-driven scenes (lens, manifesto, chapters, steps) ---------- */
  var lens = $('#lens'), stage = $('.lens__stage');
  var man = $('#manifestoText'), manWords = [];
  if (man) { splitWords(man, 'w'); manWords = $$('.w', man); }
  var ch = $('#chapters'), track_ = $('#chTrack'), bar = $('#chBar');
  var steps = $('#steps');
  function layoutChapters() {
    if (!ch) return;
    if (isDesk() && !reduce) ch.style.height = (track_.scrollWidth - innerWidth + innerHeight) + 'px';
    else { ch.style.height = ''; track_.style.transform = ''; }
  }
  function prog(el) { var r = el.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight), 0, 1); }
  function onScene() {
    var vh = innerHeight;
    if (lens && !reduce) {
      var p = prog(lens), e = ease(clamp(p / .85, 0, 1)), desk = isDesk();
      var t0 = desk ? 24 : 26, s0 = desk ? 34 : 14;
      stage.style.setProperty('--t', (t0 * (1 - e)) + 'vh');
      stage.style.setProperty('--s', (s0 * (1 - e)) + 'vw');
      stage.style.setProperty('--r', (22 * (1 - e)) + 'px');
      stage.style.setProperty('--p', e.toFixed(3));
    }
    if (man && manWords.length) {
      var r = man.getBoundingClientRect(), mp = clamp((vh * .85 - r.top) / (r.height + vh * .25), 0, 1);
      var lit = Math.round(mp * manWords.length);
      for (var k = 0; k < manWords.length; k++) manWords[k].classList.toggle('on', k < lit);
    }
    if (ch && isDesk() && !reduce) {
      var cp = prog(ch), max = track_.scrollWidth - innerWidth;
      track_.style.transform = 'translate3d(' + (-cp * max) + 'px,0,0)';
      bar.style.transform = 'scaleX(' + cp + ')';
      $$('.ch__img img', track_).forEach(function (img) {
        var b = img.getBoundingClientRect(); var c = (b.left + b.width / 2 - innerWidth / 2) / innerWidth;
        img.style.objectPosition = (50 + c * 20) + '% 50%';
      });
    }
    if (steps) {
      var sr = steps.getBoundingClientRect(), sp = clamp((vh * .8 - sr.top) / (vh * .5), 0, 1);
      steps.style.setProperty('--p', sp);
      $$('li', steps).forEach(function (li, i) { li.classList.toggle('is-lit', sp > i / 4 + .05); });
    }
  }
  layoutChapters(); onScene();
  addEventListener('resize', function () { layoutChapters(); onScene(); });
  addEventListener('scroll', onScene, { passive: true });
  if (lenis) lenis.on('scroll', onScene);

  /* ---------- Portfolio ---------- */
  var IMG = { 'Personal Health': 'assets/img/personal-health.webp', 'Beauty': 'assets/u/skincare.webp', 'Food & Drink': 'assets/u/food.webp', 'Techbio': 'assets/u/lab.webp', 'Sustainability': 'assets/u/leaves.webp' };
  var PF = [
    ['Lark', 'Personal Health', 2018, "A 24/7 digital coach that helps people eat better, move more and stress less.", 1, 'assets/u/move.webp'],
    ['Alba Health', 'Personal Health', 2023, 'Microbiome science and AI to prevent chronic disease in families.', 1, 'assets/img/logo-alba.webp'],
    ['Elemind', 'Personal Health', 2019, 'Wearable neurotechnology for faster sleep, on demand.', 0],
    ['Mae', 'Personal Health', 2023, 'Expanding access to doula support and maternal health resources.', 0],
    ['Bubble', 'Beauty', 2019, 'Modern, affordable, science-backed skincare for young skin.', 1, 'assets/img/logo-bubble.webp'],
    ['Exponent Beauty', 'Beauty', 2023, 'Keeps anti-aging ingredients at peak potency, clinically proven.', 1, 'assets/img/beauty.webp'],
    ['Dune', 'Beauty', 2023, 'Suncare clinically proven to protect and perfect all skin tones.', 0],
    ['Luna Daily', 'Beauty', 2023, 'Microbiome-balancing body care for all skin.', 0],
    ['Mission Barns', 'Food & Drink', 2021, 'Makes real meat, without the animal.', 1, 'assets/img/logo-missionbarns.webp'],
    ['ALTR', 'Food & Drink', 2023, 'Removes alcohol at a molecular level, keeping the ritual intact.', 1, 'assets/img/food.webp'],
    ['Meati Foods', 'Food & Drink', 2019, 'Nutritious, all-natural fungi-based proteins.', 0],
    ['Melati', 'Food & Drink', 2025, 'An alcohol-free aperitif of 21 Asian botanicals.', 0],
    ['Kolibri', 'Techbio', 2023, 'Plays music to cells to unlock the cell-culture revolution.', 1, 'assets/u/cells.webp'],
    ['Epicore Biosystems', 'Techbio', 2018, 'A proprietary sweat microfluidic sensing platform.', 1],
    ['Bloom', 'Techbio', 2020, 'Genetically optimized living medicines for neurology and oncology.', 0],
    ['Ruby Bio', 'Techbio', 2023, 'Biotech platform innovating at the edge of science and joy.', 0, 'assets/img/logo-ruby.webp'],
    ['BioFluff', 'Sustainability', 2022, 'The first 100% plant-based fur.', 1, 'assets/img/sustainability.webp'],
    ['Electric Era', 'Sustainability', 2021, 'Energy storage for rapid, affordable EV fast-charging.', 1, 'assets/u/forest.webp'],
    ['Cellugy', 'Sustainability', 2024, 'Biofabricated materials replacing fossil-based polymers.', 0],
    ['Faircraft', 'Sustainability', 2021, 'Stem-cell grown alternative to animal leather.', 0]
  ];
  var list = $('#pfList');
  if (list) {
    list.innerHTML = PF.map(function (c, i) {
      return '<li class="pf__row' + (c[4] ? '' : ' is-hidden') + '" data-sector="' + c[1] + '" data-feat="' + c[4] + '" data-img="' + (c[5] || IMG[c[1]]) + '" data-cursor="View">' +
        '<span class="pf__i">' + String(i + 1).padStart(3, '0') + '</span><span class="pf__n">' + c[0] + '</span><span class="pf__d">' + c[3] + '</span>' +
        '<span class="pf__s">' + c[1] + '</span><span class="pf__y">' + c[2] + '</span></li>';
    }).join('');
  }
  function filterPf(f) {
    $$('.pf__filters button').forEach(function (b) { var on = b.dataset.filter === f; b.classList.toggle('is-active', on); b.setAttribute('aria-selected', on); });
    var shown = $$('.pf__row').filter(function (r) { var s = f === 'all' ? r.dataset.feat === '1' : r.dataset.sector === f; r.classList.toggle('is-hidden', !s); return s; });
    if (G && !reduce) G.fromTo(shown, { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: .05, duration: .7, ease: 'expo.out', clearProps: 'all' });
    if (ST) ST.refresh();
    track('portfolio_filter', { sector: f });
  }
  $$('.pf__filters button').forEach(function (b) { b.addEventListener('click', function () { filterPf(b.dataset.filter); }); });
  $$('[data-filter-jump]').forEach(function (b) {
    b.addEventListener('click', function () { filterPf(b.dataset.filterJump); scrollToEl($('#portfolio'), -40); });
  });

  /* ---------- Cursor + hover preview ---------- */
  var cur = $('#cursor'), prev = $('#preview'), prevImg = prev && $('img', prev);
  if (finePointer && cur && !reduce) {
    var mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my, px = mx, py = my;
    addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; cur.classList.add('is-on'); }, { passive: true });
    document.addEventListener('mouseleave', function () { cur.classList.remove('is-on'); });
    (function loop() {
      cx += (mx - cx) * .22; cy += (my - cy) * .22; px += (mx - px) * .1; py += (my - py) * .1;
      cur.style.transform = 'translate(' + cx + 'px,' + cy + 'px)';
      prev.style.transform = 'translate(' + (px + 150) + 'px,' + py + 'px) rotate(' + clamp((mx - px) * .05, -8, 8) + 'deg)';
      requestAnimationFrame(loop);
    })();
    document.addEventListener('mouseover', function (e) {
      var t = e.target;
      var lab = t.closest('[data-cursor]'), hov = t.closest('a,button,label,input,select,textarea');
      var label = lab ? lab.dataset.cursor : '';
      cur.classList.toggle('is-label', !!label);
      cur.classList.toggle('is-hover', !label && !!hov);
      $('.cursor__label', cur).textContent = label;
      cur.classList.toggle('is-light', !!t.closest('.light,.portfolio,.voices,.lens,.footer,.news'));
      var row = t.closest('.pf__row');
      if (row) { if (prevImg.getAttribute('src') !== row.dataset.img) prevImg.src = row.dataset.img; prev.classList.add('is-on'); }
      else prev.classList.remove('is-on');
    });
  } else if (cur) { cur.remove(); if (prev) prev.remove(); }

  /* ---------- Team rail drag ---------- */
  (function () {
    var rail = $('#teamRail'); if (!rail) return;
    var down = false, sx = 0, sl = 0, moved = false, v = 0, last = 0;
    rail.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = rail.scrollLeft; last = e.clientX; rail.classList.add('is-drag'); });
    addEventListener('pointermove', function (e) { if (!down) return; var dx = e.clientX - sx; if (Math.abs(dx) > 3) moved = true; rail.scrollLeft = sl - dx; v = e.clientX - last; last = e.clientX; });
    addEventListener('pointerup', function () {
      if (!down) return; down = false; rail.classList.remove('is-drag');
      (function glide() { if (Math.abs(v) < .5) return; rail.scrollLeft -= v; v *= .92; requestAnimationFrame(glide); })();
    });
    rail.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  })();

  /* ---------- Dotted globe ---------- */
  (function () {
    var c = $('#globe'); if (!c) return;
    var ctx = c.getContext('2d'), W, R, rot = -1.2, visible = false, N = 1100, pts = [];
    for (var i = 0; i < N; i++) {
      var y = 1 - (i / (N - 1)) * 2, rad = Math.sqrt(1 - y * y), th = i * 2.399963;
      pts.push([Math.cos(th) * rad, y, Math.sin(th) * rad]);
    }
    var hubs = [['San Francisco', 37.7, -122.4], ['New York', 40.7, -74], ['Chicago', 41.9, -87.6], ['Europe', 48.8, 2.3], ['Dubai', 25.2, 55.3], ['Singapore', 1.35, 103.8], ['Tokyo', 35.7, 139.7]];
    function ll(lat, lon) { var la = lat * Math.PI / 180, lo = lon * Math.PI / 180; return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)]; }
    hubs = hubs.map(function (h) { return { n: h[0], v: ll(h[1], h[2]) }; });
    var arcs = [[0, 1], [1, 3], [3, 4], [4, 5], [5, 6], [2, 3], [6, 0]];
    function size() { var d = Math.min(devicePixelRatio || 1, 2); W = c.width = c.height = c.offsetWidth * d; R = W * .42; }
    size(); addEventListener('resize', size);
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(c);
    var tilt = .32, ct = Math.cos(tilt), stt = Math.sin(tilt);
    function proj(p, cr, sr) {
      var x = p[0] * cr + p[2] * sr, z = -p[0] * sr + p[2] * cr, y = p[1];
      var y2 = y * ct - z * stt, z2 = y * stt + z * ct;
      return [W / 2 + x * R, W / 2 - y2 * R, z2];
    }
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
        g.addColorStop(0, 'rgba(226,152,115,.16)'); g.addColorStop(1, 'rgba(4,32,44,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(W / 2, W / 2, R * 1.08, 0, 7); ctx.fill();
        for (var i = 0; i < pts.length; i++) {
          var q = proj(pts[i], cr, sr); if (q[2] < -.05) continue;
          ctx.fillStyle = 'rgba(244,236,226,' + (.12 + q[2] * .45) + ')';
          ctx.beginPath(); ctx.arc(q[0], q[1], W * .0028 * (.6 + q[2] * .6), 0, 7); ctx.fill();
        }
        ctx.lineWidth = W * .0022;
        arcs.forEach(function (a, ai) {
          var A = hubs[a[0]].v, B = hubs[a[1]].v; ctx.beginPath(); var started = false;
          for (var s = 0; s <= 40; s++) {
            var q = proj(slerp(A, B, s / 40), cr, sr);
            if (q[2] < 0) { started = false; continue; }
            if (!started) { ctx.moveTo(q[0], q[1]); started = true; } else ctx.lineTo(q[0], q[1]);
          }
          ctx.strokeStyle = 'rgba(234,216,127,.55)'; ctx.stroke();
          var tp = ((tt * .006) + ai * .17) % 1, m = proj(slerp(A, B, tp), cr, sr);
          if (m[2] > 0) { ctx.fillStyle = '#ead87f'; ctx.beginPath(); ctx.arc(m[0], m[1], W * .005, 0, 7); ctx.fill(); }
        });
        ctx.font = '500 ' + Math.round(W * .021) + 'px "JetBrains Mono", monospace';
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

  /* ---------- Fit checker ---------- */
  var fit = { sector: '', stage: '', region: '' }, FOCUS = ['Personal Health', 'Beauty', 'Food & Drink', 'Techbio', 'Sustainability'];
  var gfg = $('#gaugeFg'), gpct = $('#gaugePct'), shownPct = 0;
  function setGauge(p) {
    gfg.style.strokeDashoffset = 578 * (1 - p / 100);
    gfg.style.stroke = p >= 90 ? '#ead87f' : p >= 60 ? '#e29873' : 'rgba(244,236,226,.5)';
    if (G && !reduce) { var o = { v: shownPct }; G.to(o, { v: p, duration: 1, ease: 'expo.out', onUpdate: function () { gpct.textContent = Math.round(o.v); } }); }
    else gpct.textContent = p;
    shownPct = p;
  }
  $$('#fitForm input').forEach(function (r) { r.addEventListener('change', function () { fit[r.name] = r.value; scoreFit(); }); });
  function scoreFit() {
    var n = (fit.sector ? 1 : 0) + (fit.stage ? 1 : 0) + (fit.region ? 1 : 0), txt = $('#fitText'), cta = $('#fitCta');
    if (n < 3) { setGauge(n * 20); txt.textContent = (3 - n) + (3 - n === 1 ? ' more answer' : ' more answers') + ' to go…'; cta.disabled = true; return; }
    var s = (FOCUS.indexOf(fit.sector) > -1 ? 40 : 15) + (fit.stage !== 'Series B+' ? 40 : 5) + (fit.region !== 'Elsewhere' ? 20 : 10);
    setGauge(s); cta.disabled = false;
    var m;
    if (s >= 95) m = '<b>Strong fit.</b> ' + fit.sector + ' at ' + fit.stage + ' is right in our sweet spot. Send your deck today.';
    else if (fit.stage === 'Series B+') m = '<b>Probably a little late for us.</b> We invest pre-seed to Series A, but we\'d love to follow your journey.';
    else if (FOCUS.indexOf(fit.sector) < 0) m = '<b>Possible fit.</b> You\'re outside our five chapters. If your company cultivates joy through science, make the case.';
    else m = '<b>Good fit.</b> We invest globally and back founders far from our hubs. Share your deck.';
    if (fit.region === 'Asia' && /Beauty|Food/.test(fit.sector)) m += ' <b>Joyance Asia</b> will take a close look.';
    txt.innerHTML = m;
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
    track('pitch_open', { source: (src && src.textContent || '').trim().slice(0, 40) });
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
    if (a && a.getAttribute('href').length > 1) { var t = $(a.getAttribute('href')); if (t) { e.preventDefault(); closeMenu(); scrollToEl(t); } }
  });
  document.addEventListener('keydown', function (e) {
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
    // Demo submit: connect to Joyance's Webflow form / CRM endpoint at build time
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

  /* ---------- Voices ---------- */
  var qs = $$('#voices blockquote'), vi = 0, vt;
  function showQ(i) {
    vi = (i + qs.length) % qs.length;
    qs.forEach(function (q, k) { q.classList.toggle('is-active', k === vi); });
    $('#vCount').textContent = '0' + (vi + 1) + ' / 0' + qs.length;
    clearInterval(vt); if (!reduce) vt = setInterval(function () { showQ(vi + 1); }, 7000);
  }
  $$('[data-v]').forEach(function (b) { b.addEventListener('click', function () { showQ(vi + +b.dataset.v); }); });
  showQ(0);

  /* ---------- Nav: theme, hide on scroll, active link, menu ---------- */
  var nav = $('#nav'), lastY = 0, mcta = $('#mcta'), menuBtn = $('#menuBtn'), overlay = $('#overlay');
  var lightSecs = $$('.light,.portfolio,.voices,.lens,.footer');
  function onNav() {
    var y = scrollY, onLight = false;
    for (var i = 0; i < lightSecs.length; i++) { var r = lightSecs[i].getBoundingClientRect(); if (r.top <= 40 && r.bottom >= 40) { onLight = true; break; } }
    // inside the lens, once the photo fills the screen the nav sits on the image
    var ls = $('.lens__stage'); if (onLight && ls && ls.getBoundingClientRect().top <= 40 && ls.getBoundingClientRect().bottom > 40 && +ls.style.getPropertyValue('--p') > .6) onLight = false;
    nav.classList.toggle('on-light', onLight);
    nav.classList.toggle('is-hidden', y > 600 && y > lastY + 2 && overlay.hidden && !document.body.classList.contains('drawer-open'));
    if (y < lastY - 2) nav.classList.remove('is-hidden');
    lastY = y;
    var heroH = innerHeight * .9, contact = $('#contact').getBoundingClientRect().top;
    mcta.classList.toggle('is-on', y > heroH && contact > innerHeight * .6);
    document.body.classList.toggle('past-hero', y > heroH * .6);
  }
  addEventListener('scroll', onNav, { passive: true }); onNav();
  function closeMenu() { if (!overlay.hidden) { overlay.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); $('span', menuBtn).textContent = 'Menu'; if (lenis) lenis.start(); } }
  menuBtn.addEventListener('click', function () {
    var open = overlay.hidden; overlay.hidden = !open; menuBtn.setAttribute('aria-expanded', open); $('span', menuBtn).textContent = open ? 'Close' : 'Menu';
    nav.classList.toggle('on-light', false);
    if (open) { if (lenis) lenis.stop(); if (G && !reduce) G.from('.overlay a', { y: 40, opacity: 0, stagger: .05, duration: .8, ease: 'expo.out' }); }
    else if (lenis) lenis.start();
  });
  var links = $$('.nav__links a');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id); }); }); }, { rootMargin: '-45% 0px -50% 0px' });
    ['chapters', 'portfolio', 'team', 'asia', 'insights'].forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* ---------- Design rationale notes ---------- */
  $$('[data-note]').forEach(function (s) {
    var p = s.dataset.note.split('|'), n = document.createElement('div');
    n.className = 'note'; n.setAttribute('role', 'note'); n.innerHTML = '<b>' + p[0] + '</b>' + p[1];
    if (s.classList.contains('lens')) s.insertBefore(n, s.firstChild); else s.appendChild(n);
  });
  var nt = $('#notesToggle');
  function setNotes(on) { document.body.classList.toggle('notes-on', on); nt.setAttribute('aria-pressed', on); $('.notes-toggle__lbl', nt).textContent = on ? 'Hide rationale' : 'Design rationale'; }
  nt.addEventListener('click', function () { setNotes(!document.body.classList.contains('notes-on')); });
  if (/[?&]notes=1/.test(location.search)) setNotes(true);

  /* ---------- Reveal animations ---------- */
  if (G && ST && !reduce) {
    $$('.section .display, .chapters .display, .final .display').forEach(function (h) {
      splitWords(h, 'dw');
      G.from($$('.dw', h), { yPercent: 115, rotate: 4, duration: 1.3, stagger: .05, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 85%', once: true } });
    });
    var groups = ['.kicker', '.fit__sub', '.chips label', '.gauge', '.logos__tile', '.b', '.voices__nav', '.p', '.asia__copy>p', '.asia__list li', '.globe', '.post', '.news', '.routes a', '.manifesto__foot', '.pf__you', '.ch__sub', '.footer__top>*'];
    groups.forEach(function (sel) {
      var els = $$(sel); if (!els.length) return;
      ST.batch(els, { start: 'top 90%', once: true, onEnter: function (b) { G.from(b, { y: 50, opacity: 0, duration: 1.1, stagger: .06, ease: 'expo.out', clearProps: 'transform,opacity' }); } });
    });
    G.from('.pf__row:not(.is-hidden)', { y: 30, opacity: 0, stagger: .05, duration: .9, ease: 'expo.out', clearProps: 'all', scrollTrigger: { trigger: '.pf__list', start: 'top 85%', once: true } });
    G.from('.footer__word', { yPercent: 60, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.footer__word', start: 'top 95%', once: true } });
    G.from('.seal', { scale: 0, rotate: -120, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.seal', start: 'top 90%', once: true } });
    // magnetic
    if (finePointer) $$('.btn--xl, .seal, .pill').forEach(function (b) {
      b.addEventListener('mousemove', function (e) { var r = b.getBoundingClientRect(); G.to(b, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .5, ease: 'power3.out' }); });
      b.addEventListener('mouseleave', function () { G.to(b, { x: 0, y: 0, duration: .9, ease: 'elastic.out(1,.35)' }); });
    });
    addEventListener('load', function () { layoutChapters(); ST.refresh(); onScene(); });
  }
})();
