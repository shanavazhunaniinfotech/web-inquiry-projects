/* Cool Scoops — Version 2 "The Scoop Machine" */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(pointer: fine)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- flavor data (names from the parlor's own board) ----------
     c = scoop color, chip = mix-in color for the visual only, bg = section tint */
  var F = [
    { n: 'Vanilla Bean', c: '#f3e3c0', chip: '#4a3320', bg: '#fff1d6' },
    { n: 'Dutch Chocolate', c: '#5a3020', bg: '#f3d9c8' },
    { n: 'Black Raspberry', c: '#6d2a6a', bg: '#ecd5ef' },
    { n: 'Mint Chocolate Chip', c: '#9fe3c6', chip: '#3a2316', bg: '#d5f5e8' },
    { n: 'Butter Pecan', c: '#e8c47f', chip: '#8a5a2b', bg: '#fcebc8' },
    { n: 'Cookies and Cream', c: '#ede6da', chip: '#1e1e1e', bg: '#ecebe7' },
    { n: 'Teaberry', c: '#f59ac0', bg: '#ffdceb' },
    { n: 'Strawberry', c: '#f7949f', chip: '#d2283f', bg: '#ffe0e3' },
    { n: 'Salted Caramel', c: '#d3913f', bg: '#f9e3c6' },
    { n: 'Peanut Butter Swirl', c: '#cf9a5e', chip: '#7a4a1e', bg: '#f6e2cb' },
    { n: 'Rocky Road', c: '#6e4029', chip: '#f4efe6', bg: '#eddcd0' },
    { n: 'Birthday Cake', c: '#fbe7b8', chip: '#ff5c93', bg: '#ffefd2' },
    { n: 'Coffee', c: '#a0714b', bg: '#efdfcf' },
    { n: 'Cherry Vanilla', c: '#f3d6cf', chip: '#c2183a', bg: '#fbe5e1' },
    { n: 'Pistachio', c: '#bfd78e', chip: '#6f8a3a', bg: '#eaf3d6' },
    { n: 'Orange Sherbet', c: '#ffa552', bg: '#ffe6cc' },
    { n: 'Maple Walnut', c: '#deae6c', chip: '#7b4a22', bg: '#f8e7cc' },
    { n: 'Cotton Candy', c: '#aed7f7', chip: '#f7a7cf', bg: '#e1f0fd' }
  ];

  /* ---------- 3D scoops ---------- */
  var heroGL = null, flavorGL = null;
  function makeGL(id, scale) {
    var cv = document.getElementById(id);
    if (!cv || !window.ScoopGL) { if (cv) cv.parentNode.classList.add('no-gl'); return null; }
    var g = new ScoopGL(cv, { scale: scale, still: reduce });
    if (!g.ok) { cv.parentNode.classList.add('no-gl'); return null; }
    return g;
  }
  var small = window.innerWidth < 900;
  heroGL = makeGL('heroGL', small ? 0.6 : 0.85);
  flavorGL = makeGL('flavorGL', small ? 0.5 : 0.65);
  function fallback(el, top, bot) {
    var fb = el && $('.scoop-fallback', el); if (!fb) return;
    fb.style.setProperty('--sc', top.c); fb.style.setProperty('--sb', bot.c);
  }

  /* ---------- hero flavor carousel ---------- */
  var hero = $('#hero'), heroName = $('#heroFlavor');
  var heroOrder = [6, 3, 15, 0, 1, 13, 17, 14, 2, 11, 8, 5];
  var hi = 0, heroTimer = null;
  function heroSet(idx, drop) {
    hi = (idx + heroOrder.length) % heroOrder.length;
    var top = F[heroOrder[hi]], bot = F[heroOrder[(hi - 1 + heroOrder.length) % heroOrder.length]];
    hero.style.setProperty('--hero-bg', top.bg);
    var meta = $('meta[name="theme-color"]'); if (meta) meta.setAttribute('content', top.bg);
    if (heroName) {
      if (window.gsap && !reduce) {
        gsap.fromTo(heroName, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .6, ease: 'expo.out' });
      }
      heroName.textContent = top.n;
    }
    if (heroGL) heroGL.set(top, bot, { drop: drop, instant: !drop });
    else fallback($('.hero__stage'), top, bot);
  }
  function heroAuto() {
    clearInterval(heroTimer);
    if (reduce) return;
    heroTimer = setInterval(function () { if (!document.hidden) heroSet(hi + 1, true); }, 3600);
  }
  heroSet(0, false); heroAuto();
  var prev = $('#heroPrev'), next = $('#heroNext');
  if (prev) prev.addEventListener('click', function () { heroSet(hi - 1, true); heroAuto(); });
  if (next) next.addEventListener('click', function () { heroSet(hi + 1, true); heroAuto(); });

  /* ---------- flavor list + cone builder ---------- */
  var flist = $('#flist'), coneName = $('#coneName'), coneCard = $('#coneCard');
  var cone = [3, 0]; // [top, bottom]
  function code(i) { return (i < 9 ? 'A' : 'B') + ((i % 9) + 1); }
  function renderCone(drop) {
    var top = F[cone[0]], bot = F[cone[1]];
    coneName.innerHTML = '';
    coneName.appendChild(document.createTextNode(top.n + ' '));
    var on = document.createElement('span'); on.textContent = 'on'; coneName.appendChild(on);
    coneName.appendChild(document.createTextNode(' ' + bot.n));
    coneCard.style.setProperty('--cone-bg', top.bg);
    if (flavorGL) flavorGL.set(top, bot, { drop: drop, instant: !drop, spin: drop });
    else fallback(coneCard, top, bot);
    $$('.fitem').forEach(function (b) { b.classList.toggle('is-on', +b.dataset.i === cone[0]); b.setAttribute('aria-pressed', String(+b.dataset.i === cone[0])); });
  }
  function pick(i) {
    if (i === cone[0]) return;
    cone = [i, cone[0]];
    renderCone(true);
  }
  if (flist) {
    F.forEach(function (f, i) {
      var li = document.createElement('li');
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'fitem'; b.dataset.i = i;
      b.style.setProperty('--c', f.c);
      b.setAttribute('aria-pressed', 'false');
      b.innerHTML = '<span class="fitem__dot" aria-hidden="true"></span><span class="fitem__name"></span><span class="fitem__code" aria-hidden="true">' + code(i) + '</span>';
      b.querySelector('.fitem__name').textContent = f.n;
      b.addEventListener('click', function () {
        pick(i);
        if (window.innerWidth < 900 && coneCard) { /* keep the sticky cone in view on phones */ }
      });
      b.addEventListener('mouseenter', function () { setCursorFlavor(f.c); });
      b.addEventListener('mouseleave', function () { setCursorFlavor(null); });
      li.appendChild(b); flist.appendChild(li);
    });
    renderCone(false);
  }
  var spinBtn = $('#spinBtn');
  if (spinBtn) spinBtn.addEventListener('click', function () {
    var i; do { i = Math.floor(Math.random() * F.length); } while (i === cone[0]);
    pick(i);
  });

  /* ---------- smooth scroll ---------- */
  var lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  }
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href'); if (id.length < 2) return;
      var t = $(id); if (!t) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(t, { offset: id === '#top' ? 0 : -80 });
      else t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      history.replaceState(null, '', id);
    });
  });

  /* ---------- nav, sticky CTA ---------- */
  var nav = $('.nav'), bar = $('#ctaBar'), visit = $('#visit'), foot = $('.foot'), lastY = 0, menuOpen = false;
  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 30);
    nav.classList.toggle('is-hidden', y > lastY && y > 700 && !menuOpen);
    var vr = visit.getBoundingClientRect(), fr = foot.getBoundingClientRect();
    var inVisit = vr.top < innerHeight * .7 && vr.bottom > 0;
    bar.classList.toggle('is-shown', y > innerHeight * .7 && !inVisit && fr.top > innerHeight - 40 && !menuOpen);
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var links = $$('.nav__links a');
  if ('IntersectionObserver' in window) {
    var sio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('is-current', a.getAttribute('href') === '#' + e.target.id); }); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) { var s = $(a.getAttribute('href')); if (s) sio.observe(s); });
  }

  var burger = $('#burger'), mmenu = $('#mobileMenu');
  function setMenu(open) {
    menuOpen = open;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mmenu.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (lenis) { if (open) lenis.stop(); else lenis.start(); }
    onScroll();
    if (open && window.gsap && !reduce) gsap.from($$('nav a', mmenu), { yPercent: 80, opacity: 0, stagger: .05, duration: .8, ease: 'expo.out' });
  }
  if (burger && mmenu) {
    burger.addEventListener('click', function () { setMenu(!menuOpen); });
    $$('a', mmenu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menuOpen) { setMenu(false); burger.focus(); } });
  }

  /* ---------- custom cursor ---------- */
  var cursor = $('.cursor'), cLabel = $('.cursor__label'), ring = $('.cursor__ring'), dot = $('.cursor__dot');
  var cx = -100, cy = -100, rx = -100, ry = -100;
  function setCursorFlavor(c) {
    if (!cursor) return;
    if (c) { cursor.style.setProperty('--fc', c); cursor.classList.add('is-flavor'); }
    else cursor.classList.remove('is-flavor');
  }
  if (fine && !reduce && cursor) {
    root.classList.add('has-cursor');
    window.addEventListener('pointermove', function (e) { cx = e.clientX; cy = e.clientY; cursor.classList.remove('is-hidden'); }, { passive: true });
    document.addEventListener('mouseleave', function () { cursor.classList.add('is-hidden'); });
    (function raf() {
      rx += (cx - rx) * .18; ry += (cy - ry) * .18;
      dot.style.transform = 'translate(' + cx + 'px,' + cy + 'px)';
      ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)';
      requestAnimationFrame(raf);
    })();
    $$('[data-cursor]').forEach(function (el) {
      el.addEventListener('mouseenter', function () { cLabel.textContent = el.getAttribute('data-cursor'); cursor.classList.add('is-label'); });
      el.addEventListener('mouseleave', function () { cursor.classList.remove('is-label'); });
    });
    $$('iframe').forEach(function (f) {
      f.addEventListener('mouseenter', function () { cursor.classList.add('is-hidden'); });
      f.addEventListener('mouseleave', function () { cursor.classList.remove('is-hidden'); });
    });
    $$('.magnetic').forEach(function (b) {
      b.addEventListener('mousemove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * .22) + 'px,' + ((e.clientY - r.top - r.height / 2) * .3) + 'px)';
      });
      b.addEventListener('mouseleave', function () { b.style.transform = ''; });
    });
  }

  /* ---------- word splitting for headings ---------- */
  function split(el) {
    var walk = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var f = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; }
            var w = document.createElement('span'); w.className = 'split-w'; w.setAttribute('aria-hidden', 'true');
            var i = document.createElement('span'); i.textContent = p; w.appendChild(i); f.appendChild(w);
          });
          n.parentNode.replaceChild(f, n);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    walk(el);
  }

  /* ---------- GSAP motion ---------- */
  function motion() {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    if (lenis) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
    }
    if (reduce) return;

    $$('.display, .panel h3').forEach(split);

    var tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hl > span', { yPercent: 115, duration: 1.3, stagger: .09 })
      .from('.hero .eyebrow, .hero__lede, .hero__ctas, .hero__facts', { y: 26, opacity: 0, duration: 1, stagger: .07 }, .25)
      .from('.hero__stage .scoop-gl, .hero__stage .scoop-fallback', { y: 120, scale: .7, opacity: 0, duration: 1.6 }, .1)
      .from('.stage__halo', { scale: .3, opacity: 0, duration: 1.6 }, .1)
      .from('.polaroid', { y: 80, rotate: -20, opacity: 0, duration: 1.2 }, .6)
      .from('.switcher', { x: 40, opacity: 0, duration: 1 }, .7);

    gsap.to('.hero__stage', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    $$('.display').forEach(function (h) {
      if (h.closest('.panel')) return;
      gsap.from($$('.split-w > span', h), { yPercent: 115, duration: 1.2, stagger: .035, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 86%' } });
    });
    $$('.lede, .eyebrow').forEach(function (el) {
      if (el.closest('.hero') || el.closest('.panel')) return;
      gsap.from(el, { y: 24, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
    });

    // ----- night: horizontal pinned story on desktop
    var mm = gsap.matchMedia();
    mm.add('(min-width: 1000px)', function () {
      gsap.to('.hero__copy', { yPercent: -10, opacity: .3, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'center top', end: 'bottom top', scrub: true } });
      var track = $('#nightTrack');
      var dist = function () { return track.scrollWidth - window.innerWidth; };
      var tween = gsap.to(track, {
        x: function () { return -dist(); }, ease: 'none',
        scrollTrigger: { trigger: '.night__pin', start: 'top top', end: function () { return '+=' + dist(); }, pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: function (s) { var b = $('#nightBar'); if (b) b.style.transform = 'scaleX(' + s.progress + ')'; } }
      });
      $$('.panel').forEach(function (p) {
        var media = $$('.frame, .juke', p), txt = $$('.panel__txt > *, .panel--intro > *', p), h = $('h3, .display', p);
        if (media.length) gsap.from(media, { yPercent: 18, rotate: 4, scale: .9, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: p, containerAnimation: tween, start: 'left 85%' } });
        if (h) gsap.from($$('.split-w > span', h), { yPercent: 115, stagger: .04, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: p, containerAnimation: tween, start: 'left 75%' } });
        if (txt.length) gsap.from(txt, { y: 30, opacity: 0, stagger: .06, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: p, containerAnimation: tween, start: 'left 70%' } });
        $$('.frame img, .frame video', p).forEach(function (m) {
          gsap.fromTo(m, { xPercent: -8, scale: 1.18 }, { xPercent: 8, scale: 1.18, ease: 'none', scrollTrigger: { trigger: p, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
        });
      });
    });
    mm.add('(max-width: 999px)', function () {
      $$('.panel').forEach(function (p) {
        gsap.from($$('.frame, .juke, .panel__txt > *, .panel--intro > *', p), { y: 50, opacity: 0, stagger: .06, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: p, start: 'top 80%' } });
      });
    });

    gsap.from('.cone-card', { y: 80, scale: .94, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.flavors', start: 'top 80%' } });
    gsap.from('.fitem', { x: 50, opacity: 0, stagger: .03, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: '.flist', start: 'top 85%' } });
    gsap.from('.mcard', { y: 120, rotate: function (i) { return i % 2 ? 5 : -5; }, opacity: 0, stagger: .09, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.mcards', start: 'top 85%' } });
    gsap.from('.diet', { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.diet', start: 'top 90%' } });
    gsap.from('.menu', { clipPath: 'inset(6% 4% 0 4% round 48px)', ease: 'none', scrollTrigger: { trigger: '.menu', start: 'top bottom', end: 'top 35%', scrub: true } });
    gsap.from('.vcard, .visit__map, .faq', { y: 80, opacity: 0, stagger: .1, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.visit__grid', start: 'top 85%' } });
    gsap.from('.news__card', { y: 80, scale: .95, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.news__card', start: 'top 88%' } });
    gsap.from('.foot__word span', { yPercent: 100, opacity: 0, stagger: .12, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.foot__word', start: 'top 98%' } });

    var tick = $('.ticker__track');
    if (tick) {
      tick.style.animation = 'none';
      var tw = gsap.to(tick, { xPercent: -50, duration: 32, ease: 'none', repeat: -1 });
      ScrollTrigger.create({ onUpdate: function (s) {
        var v = 1 + Math.min(Math.abs(s.getVelocity()) / 300, 6);
        gsap.to(tw, { timeScale: s.direction < 0 ? -v : v, duration: .2, overwrite: true });
        gsap.to(tw, { timeScale: s.direction < 0 ? -1 : 1, duration: 1.2, delay: .2 });
      } });
    }
  }
  motion();
  window.addEventListener('load', function () { if (window.ScrollTrigger) ScrollTrigger.refresh(); });

  /* ---------- neon OPEN sign ---------- */
  var sign = $('#newsSign');
  if (sign && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { es.forEach(function (e) { sign.classList.toggle('is-on', e.isIntersecting); }); }, { threshold: .9 }).observe(sign);
  } else if (sign) sign.classList.add('is-on');

  /* ---------- lazy videos ---------- */
  var vids = $$('.lazy-video');
  function loadVid(v) { if (v.dataset.loaded) return; $$('source', v).forEach(function (s) { s.src = s.dataset.src; }); v.load(); v.dataset.loaded = '1'; }
  if (reduce) {
    vids.forEach(function (v) { v.controls = true; $$('source', v).forEach(function (s) { s.src = s.dataset.src; }); });
  } else if ('IntersectionObserver' in window) {
    var vio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) { loadVid(v); var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else if (!v.paused) v.pause();
      });
    }, { rootMargin: '300px' });
    vids.forEach(function (v) { vio.observe(v); });
  } else vids.forEach(function (v) { loadVid(v); v.autoplay = true; });

  /* ---------- newsletter → the parlor's existing /api/subscribe ---------- */
  var form = $('#newsForm');
  if (form) {
    var onSite = /(^|\.)coolscoops\.com$/i.test(location.hostname);
    var endpoint = onSite ? '/api/subscribe' : 'https://www.coolscoops.com/api/subscribe';
    var nameI = $('#nfName'), emailI = $('#nfEmail'), hp = $('#nfConfirm'), btn = $('#nfSubmit'), status = $('#nfStatus');
    var setErr = function (input, el, msg) { el.textContent = msg || ''; if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid'); };
    var validate = function () {
      var ok = true, n = nameI.value.trim(), m = emailI.value.trim();
      if (n.length < 2) { setErr(nameI, $('#nfNameErr'), 'Tell us your name so we know who to wave at.'); ok = false; }
      else if (n.length > 80) { setErr(nameI, $('#nfNameErr'), 'That name is a little long for our records.'); ok = false; }
      else setErr(nameI, $('#nfNameErr'));
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m)) { setErr(emailI, $('#nfEmailErr'), 'That email does not look right yet.'); ok = false; }
      else setErr(emailI, $('#nfEmailErr'));
      return ok;
    };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.className = 'news__status'; status.textContent = '';
      if (!validate()) { (nameI.getAttribute('aria-invalid') ? nameI : emailI).focus(); return; }
      btn.disabled = true; btn.textContent = 'Signing you up…';
      fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: nameI.value.trim(), email: emailI.value.trim(), confirmField: hp.value }) })
        .then(function (res) {
          return res.json().catch(function () { return null; }).then(function (data) {
            if (!res.ok) throw new Error((data && data.error) || 'Something melted on our end. Please try again in a minute.');
          });
        })
        .then(function () {
          form.classList.add('is-done');
          status.className = 'news__status is-ok';
          status.textContent = 'You’re on the list, ' + nameI.value.trim() + '. We’ll email you when the neon flips on.';
        })
        .catch(function (err) {
          status.className = 'news__status is-err';
          if (!onSite && err instanceof TypeError) status.innerHTML = 'This preview can’t reach the Cool Scoops sign-up list. It only accepts sign-ups from coolscoops.com, where this form subscribes you directly. Until then, say hi at <a href="mailto:info@coolscoops.com">info@coolscoops.com</a>.';
          else status.textContent = err && err.message && !(err instanceof TypeError) ? err.message : 'Something melted on our end. Please try again in a minute.';
        })
        .then(function () { btn.disabled = false; btn.textContent = 'Sign Me Up'; });
    });
  }
})();
