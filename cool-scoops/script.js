/* Cool Scoops — "Drop a Quarter" homepage interactions */
(function () {
  'use strict';
  var doc = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  };

  var yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------------- sound (off by default) ---------------- */
  var audio = { on: false, ctx: null };
  function blip(freq, len, type, vol) {
    if (!audio.on) return;
    try {
      audio.ctx = audio.ctx || new (window.AudioContext || window.webkitAudioContext)();
      var c = audio.ctx, o = c.createOscillator(), g = c.createGain(), t = c.currentTime;
      o.type = type || 'triangle';
      o.frequency.setValueAtTime(freq, t);
      o.frequency.exponentialRampToValueAtTime(freq * 1.9, t + len * .6);
      g.gain.setValueAtTime(vol || .12, t);
      g.gain.exponentialRampToValueAtTime(.0001, t + len);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + len);
    } catch (e) {}
  }
  function chime() { blip(523, .18); setTimeout(function () { blip(659, .18); }, 90); setTimeout(function () { blip(784, .3); }, 180); }
  var soundBtn = $('#soundBtn');
  if (soundBtn) soundBtn.addEventListener('click', function () {
    audio.on = !audio.on;
    soundBtn.setAttribute('aria-pressed', String(audio.on));
    soundBtn.setAttribute('aria-label', audio.on ? 'Turn sound effects off' : 'Turn sound effects on');
    if (audio.on) chime();
  });

  /* ---------------- pinball score ---------------- */
  var scoreEl = $('#score'), bonus = 0, shown = 0;
  function scoreTarget() {
    var max = document.body.scrollHeight - innerHeight;
    return Math.round((max > 0 ? scrollY / max : 0) * 350000 / 10) * 10 + bonus;
  }
  function tickScore() {
    var t = scoreTarget();
    shown += (t - shown) * .12;
    if (Math.abs(t - shown) < 5) shown = t;
    if (scoreEl) scoreEl.textContent = String(Math.round(shown / 10) * 10).padStart(6, '0');
    requestAnimationFrame(tickScore);
  }
  function addBonus(n) { bonus += n; }
  if (scoreEl) requestAnimationFrame(tickScore);

  /* ---------------- intro ---------------- */
  var intro = $('#intro');
  if (intro) {
    if (reduce || store.get('cs-intro')) { intro.hidden = true; }
    else {
      store.set('cs-intro', '1');
      requestAnimationFrame(function () { intro.classList.add('is-on'); });
      setTimeout(function () { intro.classList.add('is-done'); }, 1900);
    }
  }

  /* ---------------- nav ---------------- */
  var nav = $('.nav'), lastY = 0;
  var dock = $('.dock');
  function onScroll() {
    var y = scrollY;
    if (nav) {
      nav.classList.toggle('is-scrolled', y > 40);
      nav.classList.toggle('is-hidden', y > lastY && y > 500 && !menuOpen);
    }
    if (dock) dock.classList.toggle('is-shown', y > innerHeight * .6);
    lastY = y;
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // current section highlight
  var links = $$('.nav__links a');
  if ('IntersectionObserver' in window) {
    var secIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('is-current', a.getAttribute('href') === '#' + e.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) { var s = $(a.getAttribute('href')); if (s) secIO.observe(s); });
  }

  // mobile menu
  var burger = $('#burger'), mmenu = $('#mobileMenu'), menuOpen = false;
  function setMenu(open) {
    menuOpen = open;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mmenu.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (open && window.gsap && !reduce) gsap.from($$('a', mmenu), { y: 30, opacity: 0, stagger: .05, duration: .6, ease: 'power3.out' });
  }
  if (burger && mmenu) {
    burger.addEventListener('click', function () { setMenu(!menuOpen); });
    $$('a', mmenu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && menuOpen) { setMenu(false); burger.focus(); } });
  }

  /* ---------------- split headings into words ---------------- */
  $$('.reveal-words').forEach(function (h) {
    var walk = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            var w = document.createElement('span'); w.className = 'w';
            var i = document.createElement('span'); i.textContent = part;
            w.appendChild(i); frag.appendChild(w);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
    walk(h);
    $$('.w', h).forEach(function (w) { w.setAttribute('aria-hidden', 'true'); });
  });

  /* ---------------- GSAP motion ---------------- */
  var heroStarted = false;
  function startHero() {
    if (heroStarted || !window.gsap || reduce) return;
    heroStarted = true;
    var tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hero__title .line > span', { yPercent: 110, duration: 1.3, stagger: .1 })
      .from('.hero .eyebrow, .hero__lede, .hero__ctas, .hero__ticket', { y: 24, opacity: 0, duration: 1, stagger: .08 }, '-=1')
      .from('.hero__photo', { clipPath: 'inset(100% 0 0 0 round 240px 240px 26px 26px)', duration: 1.4, ease: 'expo.inOut' }, .05)
      .from('.hero__photo img', { scale: 1.3, duration: 1.8 }, .05)
      .from('.hero .balloon', { y: -120, opacity: 0, stagger: .07, duration: 1.1, ease: 'back.out(1.8)' }, .6)
      .from('.hero__sticker', { scale: 0, rotate: -90, duration: 1, ease: 'back.out(1.6)' }, .9);
  }

  function initGsap() {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    if (reduce) return;

    var introDelay = intro && !intro.hidden ? 1500 : 0;
    setTimeout(startHero, introDelay);

    $$('.reveal-words').forEach(function (h) {
      gsap.from($$('.w > span', h), {
        yPercent: 105, rotate: 4, duration: 1.1, ease: 'expo.out', stagger: .045,
        scrollTrigger: { trigger: h, start: 'top 85%' }
      });
    });
    $$('.lede, .eyebrow').forEach(function (el) {
      if (el.closest('.hero')) return;
      gsap.from(el, { y: 26, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
    });

    gsap.from('.exhibit', { y: 60, opacity: 0, rotate: function (i) { return i % 2 ? 3 : -3; }, stagger: .08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.exhibits', start: 'top 85%' } });
    gsap.from('.rides__stage', { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.rides', start: 'top 85%' } });
    gsap.from('.tv', { y: 80, rotate: 4, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.rides', start: 'top 80%' } });

    gsap.from('.jukebox', { y: 120, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.jukebox', start: 'top 90%' } });
    gsap.from('.sel', { y: 18, opacity: 0, stagger: .025, duration: .6, ease: 'power3.out', scrollTrigger: { trigger: '.selections', start: 'top 85%' } });

    // letterboard swings down like it's being hung
    gsap.from('.board__frame', { rotateX: -38, y: 60, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.board', start: 'top 85%' } });
    gsap.from('.board__item', { y: 30, opacity: 0, stagger: .08, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.board', start: 'top 70%' } });
    gsap.from('.diet__list li', { scale: .6, opacity: 0, stagger: .07, duration: .7, ease: 'back.out(2)', scrollTrigger: { trigger: '.diet', start: 'top 88%' } });

    // phones fan out
    gsap.fromTo('.phone--a', { rotate: 0, x: 60 }, { rotate: -5, x: 0, ease: 'none', scrollTrigger: { trigger: '.reel', start: 'top 80%', end: 'center center', scrub: 1 } });
    gsap.fromTo('.phone--b', { rotate: 0, x: -60 }, { rotate: 6, x: 0, ease: 'none', scrollTrigger: { trigger: '.reel', start: 'top 80%', end: 'center center', scrub: 1 } });

    // parallax photos
    gsap.to('.hero__photo img', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero__checker', { opacity: .1, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.fromTo('.shore__photo img', { yPercent: -12 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.shore', start: 'top bottom', end: 'bottom top', scrub: true } });

    gsap.from('.shore__steps li', { x: -40, opacity: 0, stagger: .08, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: '.shore__steps', start: 'top 88%' } });
    gsap.from('.visit__ticket', { y: 80, rotate: -2, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.visit__grid', start: 'top 85%' } });
    gsap.from('.visit__map', { y: 80, rotate: 2, opacity: 0, duration: 1.2, delay: .1, ease: 'expo.out', scrollTrigger: { trigger: '.visit__grid', start: 'top 85%' } });
    gsap.from('.foot .balloon', { y: 60, opacity: 0, stagger: .06, duration: 1, ease: 'back.out(2)', scrollTrigger: { trigger: '.foot', start: 'top 95%' } });

    // ticker speeds up with scroll velocity
    var track = $('.ticker__track');
    if (track) {
      var tween = gsap.to(track, { xPercent: -50, duration: 30, ease: 'none', repeat: -1 });
      track.style.animation = 'none';
      ScrollTrigger.create({ onUpdate: function (s) {
        var v = Math.min(Math.abs(s.getVelocity()) / 400, 5);
        gsap.to(tween, { timeScale: (s.direction < 0 ? -1 : 1) * (1 + v), duration: .2, overwrite: true });
        gsap.to(tween, { timeScale: s.direction < 0 ? -1 : 1, duration: 1, delay: .25 });
      } });
    }
  }
  initGsap();
  addEventListener('load', function () { if (window.ScrollTrigger) ScrollTrigger.refresh(); });
  // if GSAP fails to load, nothing is hidden: all "from" states only apply when it runs.

  /* ---------------- hero tilt + magnetic buttons ---------------- */
  var fine = window.matchMedia('(pointer:fine)').matches;
  if (fine && !reduce) {
    var photo = $('[data-tilt]');
    var heroEl = $('.hero');
    if (photo && heroEl) {
      heroEl.addEventListener('mousemove', function (e) {
        var r = heroEl.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        photo.style.transform = 'rotateY(' + (x * 10) + 'deg) rotateX(' + (-y * 8) + 'deg)';
        $$('.hero .balloon').forEach(function (b, i) { b.style.translate = (x * (10 + i * 4)) + 'px ' + (y * (8 + i * 3)) + 'px'; });
      });
      heroEl.addEventListener('mouseleave', function () { photo.style.transform = ''; });
    }
    $$('.magnetic').forEach(function (b) {
      b.addEventListener('mousemove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * .25) + 'px,' + ((e.clientY - r.top - r.height / 2) * .35) + 'px)';
      });
      b.addEventListener('mouseleave', function () { b.style.transform = ''; });
    });
  }

  /* ---------------- pick your ride ---------------- */
  var rides = [
    { year: '59', make: 'Cadillac', model: '1959 Cadillac', note: 'The tallest fins Detroit ever bolted on. Here they frame a booth instead of a highway.',
      fin: 'M0 150 L120 150 C220 150 300 140 380 120 C450 100 500 60 560 10 L572 14 C560 60 540 110 520 150 L600 150' },
    { year: '57', make: 'Bel Air', model: '1957 Chevy Bel Air', note: 'Chrome, two tone and the most famous fins of the fifties. Slide in and order a shake.',
      fin: 'M0 150 L120 150 C220 150 300 138 380 118 C440 104 500 86 560 62 L574 66 C562 96 545 124 525 150 L600 150' },
    { year: '57', make: 'Fairlane', model: '1957 Ford Fairlane', note: 'Long, low and built for cruising. Now it cruises nowhere and serves sundaes.',
      fin: 'M0 150 L120 150 C220 150 300 142 390 128 C460 116 515 100 565 80 L576 84 C566 108 548 130 530 150 L600 150' }
  ];
  var plates = $$('.plate'), finPath = $('#finPath');
  function setRide(i, focus) {
    var r = rides[i];
    plates.forEach(function (p, j) {
      var on = j === i;
      p.classList.toggle('is-active', on);
      p.setAttribute('aria-selected', String(on));
      p.tabIndex = on ? 0 : -1;
    });
    if (focus) plates[i].focus();
    $('#ride-panel').setAttribute('aria-labelledby', 'ride-' + i);
    var swap = function () {
      $('#rideYear').textContent = r.year;
      $('#rideMake').textContent = r.make;
      $('#rideModel').textContent = r.model;
      $('#rideNote').textContent = r.note;
      if (finPath) finPath.setAttribute('d', r.fin);
    };
    if (window.gsap && !reduce) {
      gsap.timeline()
        .to('#rideMake, #rideModel, #rideNote, .ride__year', { y: -20, opacity: 0, duration: .25, stagger: .03, ease: 'power2.in', onComplete: swap })
        .fromTo('#rideMake, #rideModel, #rideNote, .ride__year', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .05, ease: 'expo.out' })
        .fromTo(finPath, { strokeDashoffset: 1200 }, { strokeDashoffset: 0, duration: 1.2, ease: 'expo.out' }, '<');
    } else swap();
    blip(220 + i * 70, .25, 'square', .05);
    addBonus(1500);
  }
  plates.forEach(function (p, i) {
    p.addEventListener('click', function () { if (!p.classList.contains('is-active')) setRide(i); });
    p.addEventListener('keydown', function (e) {
      var n = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % plates.length;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + plates.length) % plates.length;
      if (e.key === 'Home') n = 0;
      if (e.key === 'End') n = plates.length - 1;
      if (n !== null) { e.preventDefault(); setRide(n, true); }
    });
  });

  /* ---------------- jukebox flavors ---------------- */
  var flavors = [
    ['Vanilla Bean', '#f6ecd0', '#3b2a1a'], ['Dutch Chocolate', '#6b3e26'], ['Black Raspberry', '#6a2f6e'],
    ['Mint Chocolate Chip', '#a8e6c9', '#3a2316'], ['Butter Pecan', '#ecca8c', '#8a5a2b'], ['Cookies and Cream', '#efe9de', '#1e1e1e'],
    ['Teaberry', '#f5a3c0'], ['Strawberry', '#f7a1a8', '#d83a4d'], ['Salted Caramel', '#d49a52'],
    ['Peanut Butter Swirl', '#d3a066', '#7a4a1e'], ['Rocky Road', '#7a4a2e', '#f4efe6'], ['Birthday Cake', '#fbeed0', 'rainbow'],
    ['Coffee', '#a77b56'], ['Cherry Vanilla', '#f6e1d6', '#c2183a'], ['Pistachio', '#c5d99a', '#6f8a3a'],
    ['Orange Sherbet', '#ffad5c'], ['Maple Walnut', '#e2b77a', '#7b4a22'], ['Cotton Candy', '#b9dcf7', '#f7a7cf']
  ];
  var list = $('#selections'), scoopsEl = $('#coneScoops'), namesEl = $('#coneNames'), record = $('#record'), recordLabel = $('#recordLabel');
  var cone = [];
  var rainbow = ['#ff4f8b', '#2fbfb6', '#ffd75e', '#8fd3ec', '#d92d3f'];
  function code(i) { return (i < 9 ? 'A' : 'B') + ((i % 9) + 1); }

  if (list) {
    flavors.forEach(function (f, i) {
      var li = document.createElement('li');
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'sel'; b.dataset.i = i;
      b.style.setProperty('--c', f[1]);
      b.setAttribute('aria-label', code(i) + ', ' + f[0] + '. Add to your cone');
      b.innerHTML = '<span class="sel__code">' + code(i) + '</span><span class="sel__dot" aria-hidden="true"></span><span class="sel__name"></span>';
      b.querySelector('.sel__name').textContent = f[0];
      b.addEventListener('click', function () { addScoop(i); });
      li.appendChild(b); list.appendChild(li);
    });
  }

  function makeScoop(i, isNew) {
    var f = flavors[i];
    var s = document.createElement('div');
    s.className = 'scoop' + (isNew ? ' is-new' : '');
    s.style.setProperty('--c', f[1]);
    if (f[2]) {
      for (var k = 0; k < 9; k++) {
        var c = document.createElement('i');
        c.className = 'scoop__chip';
        c.style.left = (14 + ((k * 37) % 78)) + 'px';
        c.style.top = (14 + ((k * 23) % 46)) + 'px';
        c.style.transform = 'rotate(' + (k * 47) + 'deg)';
        c.style.setProperty('--chip', f[2] === 'rainbow' ? rainbow[k % rainbow.length] : f[2]);
        s.appendChild(c);
      }
    }
    return s;
  }

  function renderNames() {
    if (!cone.length) { namesEl.textContent = 'Nothing yet. Pick a selection.'; return; }
    var n = cone.map(function (i) { return flavors[i][0]; });
    namesEl.textContent = n.length === 1 ? n[0] : n.slice(0, -1).join(', ') + ' & ' + n[n.length - 1];
  }

  function spin(i) {
    if (!record) return;
    record.style.setProperty('--label', flavors[i][1]);
    recordLabel.textContent = code(i);
    recordLabel.style.color = ['#f6ecd0', '#efe9de', '#fbeed0', '#f6e1d6', '#b9dcf7', '#a8e6c9', '#c5d99a', '#ecca8c'].indexOf(flavors[i][1]) > -1 ? '#0c2a2c' : '#fff';
    if (!reduce) {
      record.classList.add('is-spinning');
      clearTimeout(spin.t);
      spin.t = setTimeout(function () { record.classList.remove('is-spinning'); }, 2400);
    }
  }

  function addScoop(i) {
    if (cone.length >= 3) {
      cone.shift();
      var first = scoopsEl.firstElementChild; if (first) first.remove();
    }
    cone.push(i);
    scoopsEl.appendChild(makeScoop(i, !reduce));
    $$('.sel').forEach(function (b) { b.classList.toggle('is-picked', cone.indexOf(+b.dataset.i) > -1); });
    renderNames(); spin(i);
    blip(392 + cone.length * 90, .22, 'triangle', .1);
    addBonus(2500);
    if (cone.length === 3) setTimeout(chime, 250);
  }

  var shuffleBtn = $('#shuffleBtn'), clearBtn = $('#clearBtn');
  if (shuffleBtn) shuffleBtn.addEventListener('click', function () {
    clear();
    var pool = flavors.map(function (_, i) { return i; }).sort(function () { return Math.random() - .5; }).slice(0, 3);
    pool.forEach(function (i, k) { setTimeout(function () { addScoop(i); }, reduce ? 0 : k * 380); });
  });
  function clear() { cone = []; scoopsEl.innerHTML = ''; $$('.sel').forEach(function (b) { b.classList.remove('is-picked'); }); renderNames(); }
  if (clearBtn) clearBtn.addEventListener('click', clear);

  /* ---------------- lazy videos ---------------- */
  var vids = $$('.lazy-video');
  function loadVid(v) {
    if (v.dataset.loaded) return;
    $$('source', v).forEach(function (s) { s.src = s.dataset.src; });
    v.load(); v.dataset.loaded = '1';
  }
  if (reduce) {
    vids.forEach(function (v) { v.controls = true; v.preload = 'none'; $$('source', v).forEach(function (s) { s.src = s.dataset.src; }); });
  } else if ('IntersectionObserver' in window) {
    var vio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) { loadVid(v); var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else if (!v.paused) v.pause();
      });
    }, { rootMargin: '200px 0px' });
    vids.forEach(function (v) { vio.observe(v); });
  } else vids.forEach(function (v) { loadVid(v); v.autoplay = true; });

  /* ---------------- neon "Open" switch ---------------- */
  var neonSw = $('.neon-switch');
  if (neonSw && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { es.forEach(function (e) { neonSw.classList.toggle('is-on', e.isIntersecting); }); }, { threshold: .8 }).observe(neonSw);
  }

  /* ---------------- newsletter (posts to the existing /api/subscribe) ---------------- */
  var form = $('#newsForm');
  if (form) {
    var onSite = /(^|\.)coolscoops\.com$/i.test(location.hostname);
    var endpoint = onSite ? '/api/subscribe' : 'https://www.coolscoops.com/api/subscribe';
    var nameI = $('#nfName'), emailI = $('#nfEmail'), hp = $('#nfConfirm'), btn = $('#nfSubmit'), status = $('#nfStatus');
    function setErr(input, el, msg) {
      el.textContent = msg || '';
      if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    }
    function validate() {
      var ok = true, n = nameI.value.trim(), m = emailI.value.trim();
      if (n.length < 2) { setErr(nameI, $('#nfNameErr'), 'Tell us your name so we know who to wave at.'); ok = false; }
      else if (n.length > 80) { setErr(nameI, $('#nfNameErr'), 'That name is a little long for our records.'); ok = false; }
      else setErr(nameI, $('#nfNameErr'));
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m)) { setErr(emailI, $('#nfEmailErr'), 'That email does not look right yet.'); ok = false; }
      else setErr(emailI, $('#nfEmailErr'));
      return ok;
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.className = 'news__status'; status.textContent = '';
      if (!validate()) { (nameI.getAttribute('aria-invalid') ? nameI : emailI).focus(); return; }
      btn.disabled = true; btn.textContent = 'Warming up the neon…';
      fetch(endpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: nameI.value.trim(), email: emailI.value.trim(), confirmField: hp.value })
      }).then(function (res) {
        return res.json().catch(function () { return null; }).then(function (data) {
          if (!res.ok) throw new Error((data && data.error) || 'Something melted on our end. Please try again in a minute.');
        });
      }).then(function () {
        form.classList.add('is-done');
        status.className = 'news__status is-ok';
        status.textContent = 'You’re on the list, ' + nameI.value.trim() + '. We’ll email you when the neon flips on.';
        if (neonSw) neonSw.classList.add('is-on');
        chime(); addBonus(10000);
      }).catch(function (err) {
        status.className = 'news__status is-err';
        if (!onSite && err instanceof TypeError) {
          status.innerHTML = 'This preview can’t reach the Cool Scoops sign-up list. It only accepts sign-ups from coolscoops.com, where this form subscribes you directly. Until then, say hi at <a href="mailto:info@coolscoops.com">info@coolscoops.com</a>.';
        } else {
          status.textContent = err && err.message && !(err instanceof TypeError) ? err.message : 'Something melted on our end. Please try again in a minute.';
        }
      }).then(function () { btn.disabled = false; btn.textContent = 'Sign Me Up'; });
    });
    [nameI, emailI].forEach(function (i) { i.addEventListener('blur', function () { if (i.value) validate(); }); });
  }
})();
