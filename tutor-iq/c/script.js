/* TutorIQ · Direction C "Bright minds" (v2) */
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
    var startRot = function () {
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
  var COLORS = ['#6C4CF1', '#FF7A59', '#FFD23F', '#3DDC97', '#FFA3DC', '#17142B'];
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
  var current = 1;

  function show(n, focus) {
    current = n;
    steps.forEach(function (s) {
      var on = +s.dataset.step === n;
      s.hidden = !on; s.classList.toggle('is-on', on);
    });
    dots.forEach(function (d, i) {
      d.classList.toggle('on', i === Math.min(n, 3) - 1 && n < 4);
      d.classList.toggle('done', i < n - 1);
    });
    live.textContent = n < 4 ? 'Step ' + n + ' of 3' : 'Your sample matches are ready';
    if (focus) {
      var h = $('.quiz__step[data-step="' + n + '"] .quiz__q', quiz);
      h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true });
    }
  }

  $$('[data-subject]', quiz).forEach(function (b) {
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () {
      $$('[data-subject]', quiz).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', 'true'); state.subject = b.dataset.subject;
      setTimeout(function () { show(2, true); }, 260);
    });
  });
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
      var need = b.dataset.need, on = b.getAttribute('aria-pressed') !== 'true';
      if (need === 'None' && on) $$('[data-need]', quiz).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      if (need !== 'None' && on) $('[data-need="None"]', quiz).setAttribute('aria-pressed', 'false');
      b.setAttribute('aria-pressed', String(on));
      state.needs = $$('[data-need][aria-pressed="true"]', quiz).map(function (x) { return x.dataset.need; });
      goBtn.disabled = state.needs.length === 0;
    });
  });
  $$('.quiz__back', quiz).forEach(function (b) { b.addEventListener('click', function () { show(current - 1, true); }); });
  $('.quiz__restart', quiz).addEventListener('click', function () {
    state = { subject: null, year: null, needs: [] };
    $$('.chip', quiz).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
    goBtn.disabled = true; show(1, true);
  });

  var IMG = 'https://images.unsplash.com/photo-';
  var TUTORS = [
    { name: 'Amira K.', img: IMG + '1494790108377-be9c29b29330?w=120&h=120&q=70&auto=format&fit=crop&crop=faces' },
    { name: 'Daniel O.', img: IMG + '1507003211169-0a1dd7228f2d?w=120&h=120&q=70&auto=format&fit=crop&crop=faces' },
    { name: 'Grace M.', img: IMG + '1531123897727-8f129e1688ce?w=120&h=120&q=70&auto=format&fit=crop&crop=faces' }
  ];
  var YEAR = {
    'Reception to Year 2': ['Early years', 'Makes early learning feel like play'],
    'Year 3 to 6': ['KS2', 'Knows KS2 and SATs inside out'],
    'Year 7 to 9': ['KS3', 'Bridges the jump to secondary school'],
    'GCSE': ['GCSE', 'Knows the GCSE specs inside out'],
    'A-level': ['A-level', 'Sharp on A-level exam technique']
  };
  var NEED = {
    None: 'Builds confidence fast', ADHD: 'Short, active lesson bursts', Autism: 'Calm, predictable lessons',
    Dyslexia: 'Dyslexia-friendly materials', Anxiety: 'Gentle with nerves and worries', Other: "Adapts to your child's needs"
  };
  var EXTRA = ['Patient and encouraging', 'Loves visual explanations', 'Free on weekday evenings'];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function results() {
    var subj = state.subject || 'Maths', yr = YEAR[state.year] || ['', ''];
    var subjReason = subj === 'Not sure yet' ? 'Great at finding where to start' : subj === 'Life skills' ? 'Coaches study habits and confidence' : 'Specialises in ' + subj;
    var needs = state.needs.length ? state.needs : ['None'];
    var nr = needs.map(function (n) { return NEED[n]; });
    var label = (subj === 'Not sure yet' ? 'All subjects' : subj) + (yr[0] ? ' · ' + yr[0] : '');
    var reasons = [
      [subjReason, nr[0]],
      [yr[1] || EXTRA[0], nr[1] || EXTRA[0]],
      [nr[2] || nr[0], EXTRA[2]]
    ];
    $('#matches').innerHTML = TUTORS.map(function (t, i) {
      return '<li class="match"><img src="' + t.img + '" alt="" width="44" height="44" loading="lazy"><div><b>' + esc(t.name) + '</b><small>' + esc(label) + '</small>' +
        reasons[i].map(function (r) { return '<em><svg aria-hidden="true"><use href="#i-check"/></svg>' + esc(r) + '</em>'; }).join('') +
        '</div>' + (i === 0 ? '<span class="match__fit">Top match</span>' : '') + '</li>';
    }).join('');
    show(4, true);
    if (window.gsap && !reduce) {
      gsap.from('#matches .match', { y: 30, opacity: 0, scale: .9, rotate: -3, stagger: .12, duration: .7, ease: 'back.out(1.8)' });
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
    gsap.to('.smq--a .smq__track', { xPercent: -6, ease: 'none', scrollTrigger: { trigger: '.subjects', start: 'top bottom', end: 'bottom top', scrub: true } });

    // Phone entrance
    gsap.from('.phone', { y: 80, rotate: -6, opacity: 0, duration: 1, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.story', start: 'top 80%', once: true } });

    // Final card
    gsap.from('.final__card', { scale: .92, rotate: -1.5, duration: 1, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.final', start: 'top 80%', once: true } });
  }
  motion();
})();

/* menu-v2: Resources dropdown (hover on desktop, tap anywhere) */
(function () {
  document.querySelectorAll('.nav__dd').forEach(function (dd) {
    var btn = dd.querySelector('.nav__ddbtn');
    function set(open) { dd.classList.toggle('is-open', open); btn.setAttribute('aria-expanded', String(open)); }
    btn.addEventListener('click', function (e) { e.stopPropagation(); set(!dd.classList.contains('is-open')); });
    document.addEventListener('click', function (e) { if (!dd.contains(e.target)) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { set(false); } });
  });
})();
