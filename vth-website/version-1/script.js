/* VTH · Version 3 (TutorIQ C style) */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var isMobile = function () { return window.innerWidth <= 860; };

  /* ---------------- Nav ---------------- */
  var nav = $('.nav'), toggle = $('.nav__toggle'), menu = $('#menu');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('is-open', open);
  }
  toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  function onScrollNav() { nav.classList.toggle('is-condensed', window.scrollY > 40); }
  window.addEventListener('scroll', onScrollNav, { passive: true });
  onScrollNav();

  /* ---------------- Rotating word ---------------- */
  var rot = $('.rotator');
  if (rot) {
    var words = $$('.rotator__word', rot), wi = 0;
    rot.style.justifyItems = 'start';
    var sizeRot = function () {
      var w = words[wi].getBoundingClientRect().width;
      var pad = parseFloat(getComputedStyle(rot).paddingLeft) * 2;
      rot.style.width = (w + pad) + 'px';
    };
    var fitRot = function () {
      rot.style.setProperty('--rs', 1);
      var line = rot.parentElement, ls = getComputedStyle(line);
      var avail = line.clientWidth - parseFloat(ls.paddingLeft) - parseFloat(ls.paddingRight) - 6;
      var pad = parseFloat(getComputedStyle(rot).paddingLeft) * 2, max = 0;
      $$('.rotator__word', rot).forEach(function (x) { max = Math.max(max, x.offsetWidth); });
      if (max + pad > avail) rot.style.setProperty('--rs', (avail / (max + pad)).toFixed(3));
    };
    var rt;
    window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { fitRot(); sizeRot(); }, 120); });
    var startRot = function () {
      fitRot();
      sizeRot();
      if (reduce) return;
      setInterval(function () {
        var cur = words[wi];
        cur.classList.remove('is-on'); cur.classList.add('is-out');
        setTimeout(function () { cur.classList.remove('is-out'); }, 650);
        wi = (wi + 1) % words.length;
        words[wi].classList.add('is-on');
        sizeRot();
      }, 2600);
    };
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(startRot);
    window.addEventListener('resize', sizeRot);
  }

  /* ---------------- Confetti ---------------- */
  var canvas = $('.confetti'), ctx = canvas.getContext('2d'), parts = [], raf = null;
  var COLORS = ['#192AC1', '#EB3939', '#FFB900', '#3DDC97', '#FF9EC4', '#070E4F'];
  function sizeCanvas() { var d = window.devicePixelRatio || 1; canvas.width = innerWidth * d; canvas.height = innerHeight * d; ctx.setTransform(d, 0, 0, d, 0, 0); }
  function burst(x, y) {
    if (reduce) return;
    sizeCanvas();
    for (var i = 0; i < 150; i++) {
      var a = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.1;
      var s = 7 + Math.random() * 10;
      parts.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, w: 6 + Math.random() * 7, h: 8 + Math.random() * 10,
        r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: COLORS[i % COLORS.length], life: 0, round: Math.random() < .3 });
    }
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function tick() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter(function (p) { return p.life < 160 && p.y < innerHeight + 40; });
    parts.forEach(function (p) {
      p.life++; p.vy += .32; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = Math.max(0, 1 - p.life / 160);
      ctx.fillStyle = p.c;
      if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2); ctx.fill(); }
      else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.life / 8)));
      ctx.restore();
    });
    raf = parts.length ? requestAnimationFrame(tick) : (ctx.clearRect(0, 0, innerWidth, innerHeight), null);
  }

  /* ---------------- Quiz ---------------- */
  var quiz = $('#quiz');
  var state = { subject: null, year: null, needs: [] };
  var steps = $$('.quiz__step', quiz), dots = $$('.quiz__dots i', quiz), live = $('#quiz-live');
  var goBtn = $('.quiz__go', quiz);
  var FIRST = +(quiz.dataset.first || 1), OFF = FIRST - 1;
  var current = FIRST;

  function show(n, focus) {
    current = n;
    steps.forEach(function (s) {
      var on = +s.dataset.step === n;
      s.hidden = !on; s.classList.toggle('is-on', on);
    });
    dots.forEach(function (d, i) {
      d.classList.toggle('on', i === Math.min(n, 3) - 1 - OFF && n < 4);
      d.classList.toggle('done', i < n - 1 - OFF);
    });
    live.textContent = n < 4 ? 'Step ' + (n - OFF) + ' of ' + (3 - OFF) : 'Your results are ready';
    if (focus) {
      var h = $('.quiz__step[data-step="' + n + '"] .quiz__q', quiz);
      h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true });
    }
  }

  var SECT = window.VTH_SECTORS || [];
  var BASE = window.VTH_BASE || 'sector/', IMG = window.VTH_IMG || '../img/', CUR = window.VTH_CUR || null;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var qs = $('#quizSectors');
  if (qs) qs.innerHTML = SECT.map(function (s) { return '<button type="button" class="chip" data-subject="' + s.slug + '">' + esc(s.name) + '</button>'; }).join('') +
    '<button type="button" class="chip chip--ghost" data-subject="all">Not sure yet</button>';

  $$('[data-subject]', quiz).forEach(function (b) {
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () {
      $$('[data-subject]', quiz).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', 'true'); state.subject = b.dataset.subject;
      setTimeout(function () { show(2, true); }, 260);
    });
  });
  if (CUR) {
    var curChip = $('[data-subject="' + CUR + '"]', quiz);
    if (curChip) { curChip.setAttribute('aria-pressed', 'true'); state.subject = CUR; show(2, false); }
    else state.subject = CUR;
  }
  $$('[data-year]', quiz).forEach(function (b) {
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () {
      $$('[data-year]', quiz).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', 'true'); state.year = b.dataset.year;
      setTimeout(function () { show(3, true); }, 260);
    });
  });
  $$('[data-need]', quiz).forEach(function (b) {
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () {
      $$('[data-need]', quiz).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', 'true');
      state.needs = [b.dataset.need];
      goBtn.disabled = false;
    });
  });
  $$('.quiz__back', quiz).forEach(function (b) { b.addEventListener('click', function () { show(current - 1, true); }); });
  $('.quiz__restart', quiz).addEventListener('click', function () {
    state = { subject: FIRST > 1 ? CUR : null, year: null, needs: [] };
    $$('.chip', quiz).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
    goBtn.disabled = true; show(FIRST, true);
  });

  /* Result: 4 key points + buttons (3 for a team, 2 for "Just me") */
  var COUNTS = { 'adult-care': '300+ Adult Care Courses', 'early-years': '400+ Early Years Courses', 'childminders': '400+ Childminding Courses', 'education': '360+ Education Courses', 'foster-care': '800+ Foster Care Courses', 'childrens-home': "800+ Children's Homes Courses", 'leaving-care': '800+ Leaving Care Courses', 'children-services': "800+ Children's Services Courses", 'social-work': '180+ Social Work Courses' };
  var PT_ICO = ['i-book', 'i-cert', 'i-sparkle', 'i-heart'];
  var SIGNUP = window.VTH_SIGNUP || 'signup/', CALL = window.VTH_CALL || 'contact/';

  function results() {
    var s = SECT.filter(function (x) { return x.slug === state.subject; })[0];
    var team = state.needs[0] && state.needs[0] !== '1';
    var pts = [
      s ? COUNTS[s.slug] || (s.courses + ' ' + s.name + ' Courses') : '3000+ Vocational Courses',
      s && s.slug === 'adult-care' ? 'All 16 Care Certificate Course Free' /* J4 VW1: Neil's card wording */ : 'Free Core Mandatory Courses',
      'New Free Course Every 6 Weeks',
      '200+ Well-Being Courses'
    ];
    $('#quizResTitle').textContent = s ? 'Your ' + s.name + ' training' : 'Your training';
    $('#matches').innerHTML = pts.map(function (t, i) {
      return '<li class="qpt"><span class="qpt__ico"><svg aria-hidden="true"><use href="#' + PT_ICO[i] + '"/></svg></span><b>' + esc(t) + '</b></li>';
    }).join('');
    var sectorHref = s ? (s.slug === CUR ? '#topics' : BASE + '?s=' + s.slug) : (window.VTH_ALLHUBS || 'sectors/');
    $('#quizBtns').innerHTML =
      '<a class="btn btn--primary btn--block" href="' + sectorHref + '">Go To My Sector Page <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>' +
      '<a class="btn btn--dark btn--block" href="' + SIGNUP + '">Sign Up For Free</a>' +
      (team || (s && s.slug === 'adult-care') ? '<a class="btn btn--yellow btn--block" href="' + CALL + '">Book A Call</a>' : '');
    show(4, true);
    if (window.gsap && !reduce) {
      gsap.from('#matches .qpt', { y: 20, opacity: 0, stagger: .08, duration: .5, ease: 'back.out(1.8)' });
    }
    var r = quiz.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + 60);
    setTimeout(function () { var b = quiz.getBoundingClientRect(); if (b.bottom > innerHeight - 20) window.scrollBy({ top: b.bottom - innerHeight + 40, behavior: reduce ? 'auto' : 'smooth' }); }, 350);
  }
  goBtn.addEventListener('click', results);

  // "Find my tutor" CTAs jump to the quiz
  $$('[data-quiz-start]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault(); setMenu(false);
      quiz.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      setTimeout(function () {
        var first = $('.quiz__step:not([hidden]) .chip, .quiz__step:not([hidden]) .btn', quiz);
        if (first) first.focus({ preventScroll: true });
        quiz.classList.remove('is-pulse'); void quiz.offsetWidth; quiz.classList.add('is-pulse');
      }, reduce ? 0 : 650);
    });
  });

  /* ---------------- Sector hubs + nav ---------------- */
  var hg = $('#hubGrid');
  if (hg) hg.innerHTML = SECT.filter(function (s) { return s.slug !== CUR; }).map(function (s, i) {
    return '<li class="hub rv" style="--c1:' + s.c1 + ';--c2:' + s.c2 + '"><a href="' + BASE + '?s=' + s.slug + '">' +
      '<figure class="hub__ph"><img src="' + IMG + 'sectors/' + s.slug + '.jpg" alt="" width="720" height="480" loading="lazy"></figure>' +
      '<div class="hub__txt"><span class="hub__logo"><img src="' + IMG + 'logos/' + s.slug + '.svg" alt="" width="40" height="40" loading="lazy"></span><small>The</small><b>' + esc(s.name) + '</b><small>Training Hub</small></div>' +
      '<p class="hub__who">' + esc(s.who) + '</p>' +
      '<p class="hub__row"><span class="hub__n">' + esc(s.courses) + ' courses</span><span class="hub__go">Visit hub<svg aria-hidden="true"><use href="#i-arrow"/></svg></span></p></a></li>';
  }).join('');
  var ns = $('#navSectors');
  if (ns) ns.innerHTML = SECT.map(function (s) { return '<a href="' + BASE + '?s=' + s.slug + '"' + (s.slug === CUR ? ' aria-current="page"' : '') + '><i style="background:' + s.c2 + '"></i>' + esc(s.name) + '</a>'; }).join('');

  /* ---------------- Dashboard approve ---------------- */
  var approve = $('.approve');
  if (approve) approve.addEventListener('click', function () {
    var done = approve.classList.toggle('is-done');
    if (done) { var r = approve.getBoundingClientRect(); burst(r.left + r.width / 2, r.top); }
  });

  /* ---------------- Scroll story ---------------- */
  var sSteps = $$('.sstep'), screens = $$('.scr'), stepsWrap = $('.story__steps');
  var autoTimer = null, storyVisible = false;
  function setStep(n) {
    sSteps.forEach(function (s) { s.classList.toggle('is-on', +s.dataset.step === n); });
    screens.forEach(function (s) { s.classList.toggle('is-on', +s.dataset.scr === n); });
  }
  if ('IntersectionObserver' in window) {
    var stepIO = new IntersectionObserver(function (entries) {
      if (isMobile()) return;
      entries.forEach(function (en) { if (en.isIntersecting) setStep(+en.target.dataset.step); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    sSteps.forEach(function (s) { stepIO.observe(s); });
    new IntersectionObserver(function (en) { storyVisible = en[0].isIntersecting; }, { threshold: .25 }).observe($('.story') || document.body);
  }
  function progress() {
    if (isMobile() || !stepsWrap) return;
    var r = stepsWrap.getBoundingClientRect(), mid = innerHeight / 2;
    var p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
    stepsWrap.style.setProperty('--p', p.toFixed(3));
  }
  window.addEventListener('scroll', progress, { passive: true });
  // Mobile: tap + autoplay
  var mIndex = 1;
  function autoplay() {
    clearInterval(autoTimer);
    if (reduce) return;
    autoTimer = setInterval(function () {
      if (!isMobile() || !storyVisible) return;
      mIndex = mIndex % 4 + 1; setStep(mIndex);
    }, 3400);
  }
  sSteps.forEach(function (s) {
    s.addEventListener('click', function () { if (!isMobile()) return; mIndex = +s.dataset.step; setStep(mIndex); autoplay(); });
  });
  autoplay();

  /* ---------------- Sticky mobile CTA ---------------- */
  var mcta = $('.mcta'), heroIn = true, finalIn = false;
  if ('IntersectionObserver' in window) {
    var upd = function () { mcta.classList.toggle('is-on', !heroIn && !finalIn); };
    new IntersectionObserver(function (e) { heroIn = e[0].isIntersecting; upd(); }, { threshold: 0 }).observe($('.hero'));
    new IntersectionObserver(function (e) { finalIn = e[0].isIntersecting; upd(); }, { threshold: 0 }).observe($('#final'));
  }

  /* ---------------- GSAP motion ---------------- */
  function motion() {
    if (reduce || !window.gsap) return;
    var gsap = window.gsap;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger); gsap.config({ nullTargetWarn: false });

    // Hero entrance
    var tl = gsap.timeline({ defaults: { ease: 'back.out(1.6)' } });
    tl.from('.tagpill', { y: 20, opacity: 0, rotate: -10, duration: .6 })
      .from('.hero__title .w, .hero__title .rotator', { yPercent: 115, rotate: 7, duration: .9, stagger: .07 }, '-=.35')
      .from('.hero__lede, .hero__ctas, .assure', { y: 24, opacity: 0, duration: .7, stagger: .08, ease: 'power3.out' }, '-=.55')
      .from('.hero__photo', { scale: .7, rotate: -8, opacity: 0, duration: 1.1, ease: 'elastic.out(1,.7)' }, .2)
      .from('.quiz', { y: 70, opacity: 0, rotate: 3, duration: .9 }, .45)
      .from('.hero__mini, .hero .sticker', { scale: 0, opacity: 0, duration: .7, stagger: .1, ease: 'back.out(2.6)' }, .8)
      .from('.doodle--swirl path', { strokeDasharray: 400, strokeDashoffset: 400, duration: 1.4, ease: 'power2.out' }, .9);

    // Floating stickers
    $$('.sticker').forEach(function (s, i) {
      gsap.to(s, { yPercent: -18 - (i % 3) * 6, duration: 2.4 + (i % 4) * .5, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: i * .2 });
    });

    // Cursor parallax in hero
    var stage = $('.hero__stage');
    if (stage && window.matchMedia('(pointer:fine)').matches) {
      var layers = $$('[data-depth]', stage).map(function (el) {
        return { d: parseFloat(el.dataset.depth), x: gsap.quickTo(el, 'x', { duration: .8, ease: 'power3' }), y: gsap.quickTo(el, 'y', { duration: .8, ease: 'power3' }) };
      });
      $('.hero').addEventListener('mousemove', function (e) {
        var cx = e.clientX / innerWidth - .5, cy = e.clientY / innerHeight - .5;
        layers.forEach(function (l) { l.x(-cx * 40 * l.d); l.y(-cy * 30 * l.d); });
      });
    }

    // Magnetic buttons
    if (window.matchMedia('(pointer:fine)').matches) {
      $$('.magnetic').forEach(function (b) {
        var qx = gsap.quickTo(b, 'x', { duration: .5, ease: 'power3' }), qy = gsap.quickTo(b, 'y', { duration: .5, ease: 'power3' });
        b.addEventListener('mousemove', function (e) {
          var r = b.getBoundingClientRect();
          qx((e.clientX - r.left - r.width / 2) * .3); qy((e.clientY - r.top - r.height / 2) * .4);
        });
        b.addEventListener('mouseleave', function () { gsap.to(b, { x: 0, y: 0, duration: .9, ease: 'elastic.out(1,.4)' }); });
      });
    }

    if (!window.ScrollTrigger) return;
    var ST = window.ScrollTrigger;

    // Generic reveals (IntersectionObserver: robust to late layout shifts)
    var rvs = $$('.rv');
    if ('IntersectionObserver' in window) {
      gsap.set(rvs, { opacity: 0, y: 46 });
      var queue = [], flushT = null;
      var flush = function () {
        gsap.to(queue, { opacity: 1, y: 0, duration: .9, stagger: .09, ease: 'back.out(1.3)', overwrite: true });
        queue = []; flushT = null;
      };
      var rvIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          rvIO.unobserve(en.target); queue.push(en.target);
          if (!flushT) flushT = setTimeout(flush, 60);
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });
      rvs.forEach(function (el) { rvIO.observe(el); });
    }
    window.addEventListener('load', function () { ST.refresh(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ST.refresh(); });

    // Highlight swipes
    $$('.h2 .hl, .final__title .hl').forEach(function (h) {
      gsap.fromTo(h, { '--hx': 0 }, { '--hx': 1, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 85%', once: true }, delay: .3 });
    });

    // Bento bars
    gsap.from('.bars i', { scaleY: 0, duration: .9, stagger: .08, ease: 'back.out(2)', scrollTrigger: { trigger: '.bars', start: 'top 90%', once: true } });

    // Student play
    gsap.from('.streak__days li', { scale: 0, rotate: -30, duration: .5, stagger: .07, ease: 'back.out(3)', scrollTrigger: { trigger: '.streak', start: 'top 85%', once: true } });
    gsap.from('.badge', { scale: 0, rotate: -40, duration: .6, stagger: .08, ease: 'back.out(2.6)', scrollTrigger: { trigger: '.badges', start: 'top 85%', once: true } });
    gsap.fromTo('.ring__fg', { strokeDasharray: '0 100' }, { strokeDasharray: '70 100', duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: '.goal', start: 'top 85%', once: true } });

    // Dashboard spark line
    var line = $('.spark__line');
    if (line) {
      line.setAttribute('pathLength', '1');
      gsap.fromTo(line, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: '.dash', start: 'top 70%', once: true } });
    }
    gsap.from('.callout', { scale: 0, duration: .6, stagger: .15, ease: 'back.out(2.4)', scrollTrigger: { trigger: '.dash', start: 'top 70%', once: true } });

    // Passport ticks + stamp
    var pt = gsap.timeline({ scrollTrigger: { trigger: '.passport', start: 'top 75%', once: true } });
    pt.from('.tick', { scale: 0, rotate: -90, duration: .45, stagger: .28, ease: 'back.out(3)' })
      .from('.stamp', { scale: 2.6, opacity: 0, rotate: 30, duration: .5, ease: 'power4.in' }, '+=.1')
      .to('.passport', { x: 4, duration: .05, yoyo: true, repeat: 5 }, '-=.02');

    // Subjects band drift with scroll
    if (document.querySelector('.subjects .smq--a')) gsap.to('.smq--a .smq__track', { xPercent: -6, ease: 'none', scrollTrigger: { trigger: '.subjects', start: 'top bottom', end: 'bottom top', scrub: true } });

    // Phone entrance
    if (document.querySelector('.phone')) gsap.from('.phone', { y: 80, rotate: -6, opacity: 0, duration: 1, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.story', start: 'top 80%', once: true } });

    // Final card
    gsap.from('.final__card', { scale: .92, rotate: -1.5, duration: 1, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.final', start: 'top 80%', once: true } });
  }
  motion();
})();

/* menu-v2: Resources dropdown (hover on desktop, tap anywhere) */
(function () {
  /* Header dropdowns: only one open at a time. Desktop: hover or click opens, leaving / outside click / Esc closes.
     Keyboard focus opens the menu it is in. Phone menu (<=1280px): tap to open, one section at a time. */
  if (!window.__vthDD) {
    window.__vthDD = true;
    var dds = Array.prototype.slice.call(document.querySelectorAll('.nav__dd'));
    var desk = window.matchMedia('(min-width:1281px)');
    var hideT = null;
    var setDD = function (dd, open) {
      dd.classList.toggle('is-open', open);
      var b = dd.querySelector('.nav__ddbtn'); if (b) b.setAttribute('aria-expanded', String(open));
    };
    var only = function (dd) { dds.forEach(function (x) { setDD(x, x === dd); }); };
    var closeAll = function () { only(null); };
    dds.forEach(function (dd) {
      var btn = dd.querySelector('.nav__ddbtn');
      btn.addEventListener('click', function (e) { e.stopPropagation(); clearTimeout(hideT); if (dd.classList.contains('is-open') && dd.dataset.via === 'click') { setDD(dd, false); return; } only(dd); dd.dataset.via = 'click'; });
      dd.addEventListener('mouseenter', function () { if (!desk.matches) return; clearTimeout(hideT); if (!dd.classList.contains('is-open')) { only(dd); dd.dataset.via = 'hover'; } });
      dd.addEventListener('mouseleave', function () { if (!desk.matches) return; clearTimeout(hideT); hideT = setTimeout(function () { setDD(dd, false); }, 160); });
      dd.addEventListener('focusin', function () { if (desk.matches) only(dd); });
      dd.addEventListener('focusout', function (e) { if (desk.matches && !dd.contains(e.relatedTarget)) setDD(dd, false); });
    });
    document.addEventListener('click', function (e) { if (!e.target.closest || !e.target.closest('.nav__dd')) closeAll(); });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var open = dds.filter(function (x) { return x.classList.contains('is-open'); })[0];
      if (!open) return;
      closeAll();
      if (open.contains(document.activeElement)) open.querySelector('.nav__ddbtn').focus();
    });
    desk.addEventListener && desk.addEventListener('change', closeAll);
  }
})();

/* Neil 16 Dec 7:01 PM: the hero oval's TOP edge sits level with the BOTTOM of the eyebrow pill above the headline
   (home + every sector page). The stage is pinned to the top of its column and nudged so the oval meets the pill;
   badges and the quiz card are placed inside the stage, so they move with it. Only when the stage sits beside the copy. */
(function () {
  var hero = document.querySelector('section.hero');
  if (!hero) return;
  var pill = hero.querySelector('.hero__copy .tagpill'), stage = hero.querySelector('.hero__stage');
  if (!pill || !stage) return;
  var art = stage.querySelector('.slive__art'), photo = stage.querySelector('.hero__photo');
  var OVAL_IN_ART = 58 / 1306;   /* oval top inside Neil's sector images (measured, all 9) */
  /* layout positions (offsetTop chain) ignore the entrance/parallax transforms on the photo, badges and pill */
  function absTop(el) { var t = 0; while (el) { t += el.offsetTop; el = el.offsetParent; } return t; }
  function absLeft(el) { var t = 0; while (el) { t += el.offsetLeft; el = el.offsetParent; } return t; }
  function ovalTop() {
    if (art) return absTop(art) + art.offsetWidth * OVAL_IN_ART;
    return photo ? absTop(photo) : null;
  }
  /* visible bottom of the pill: layout box + the drop from its own fixed tilt (rotate(-2deg)); ignores entrance animations */
  function pillBottom() {
    var m = /matrix\(([^,]+),\s*([^,]+)/.exec(getComputedStyle(pill).transform || ''), ang = m ? Math.atan2(+m[2], +m[1]) : 0;
    var w = pill.offsetWidth, h = pill.offsetHeight;
    return absTop(pill) + h + (w * Math.abs(Math.sin(ang)) + h * Math.abs(Math.cos(ang)) - h) / 2;
  }
  function align() {
    var copy = hero.querySelector('.hero__copy');
    stage.style.marginTop = '';
    var side = copy && absLeft(stage) >= absLeft(copy) + copy.offsetWidth - 8;
    hero.classList.toggle('hero--pinned', !!side);
    if (!side) return;
    /* the copy column is vertically centred, so moving the stage can move the pill: repeat until it settles */
    var m = 0;
    for (var i = 0; i < 8; i++) {
      var top = ovalTop(); if (top == null) return;
      var d = pillBottom() - top;
      if (Math.abs(d) < 0.5) break;
      m += d; stage.style.marginTop = Math.round(m) + 'px';
    }
  }
  var raf = 0;
  function queue() { cancelAnimationFrame(raf); raf = requestAnimationFrame(align); }
  align();
  [250, 800, 2000].forEach(function (t) { setTimeout(queue, t); });   /* sector text and art settle after load */
  window.addEventListener('resize', queue);
  if (window.ResizeObserver) { var ro = new ResizeObserver(queue); ro.observe(hero.querySelector('.hero__copy')); ro.observe(stage); }
  window.addEventListener('load', queue);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(queue);
  if (art && !art.complete) art.addEventListener('load', queue);
  if (photo) { var im = photo.querySelector('img'); if (im && !im.complete) im.addEventListener('load', queue); }
})();
