/* Cool Scoops — Version 2 "Soft Serve" */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var desktop = window.matchMedia('(min-width: 821px)');
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var ss = {
    get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  };
  var yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- loader ---------- */
  var loader = $('#loader'), loaderMs = 0;
  if (loader) {
    if (reduce || ss.get('cs2-loader')) loader.hidden = true;
    else { ss.set('cs2-loader', '1'); loaderMs = 1300; setTimeout(function () { loader.classList.add('is-done'); }, loaderMs); }
  }

  /* ---------- smooth scroll ---------- */
  var lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    $$('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href'); if (id.length < 2) return;
        var t = $(id); if (!t) return;
        e.preventDefault(); lenis.scrollTo(t, { offset: -80 });
        history.replaceState(null, '', id);
      });
    });
  }

  /* ---------- nav ---------- */
  var nav = $('.nav'), dock = $('.dock'), lastY = 0, menuOpen = false;
  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 30);
    nav.classList.toggle('is-hidden', y > lastY && y > 600 && !menuOpen);
    if (dock) dock.classList.toggle('is-shown', y > innerHeight * .5);
    lastY = y;
    statementTick();
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  var links = $$('.nav__links a');
  if ('IntersectionObserver' in window) {
    var sio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('is-current', a.getAttribute('href') === '#' + e.target.id); });
      });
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
    if (lenis) { open ? lenis.stop() : lenis.start(); }
    if (open && window.gsap && !reduce) gsap.from($$('nav a', mmenu), { yPercent: 60, opacity: 0, stagger: .05, duration: .7, ease: 'expo.out' });
  }
  if (burger && mmenu) {
    burger.addEventListener('click', function () { setMenu(!menuOpen); });
    $$('a', mmenu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menuOpen) { setMenu(false); burger.focus(); } });
  }

  /* ---------- word splitting ---------- */
  function splitWords(el, cls, inner) {
    var walk = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var f = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(p)); return; }
            var w = document.createElement('span'); w.className = cls; w.setAttribute('aria-hidden', 'true');
            if (inner) { var i = document.createElement('span'); i.textContent = p; w.appendChild(i); } else w.textContent = p;
            f.appendChild(w);
          });
          n.parentNode.replaceChild(f, n);
        } else if (n.nodeType === 1 && !n.classList.contains('chip') && n.getAttribute('aria-hidden') !== 'true') walk(n);
      });
    };
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    walk(el);
  }
  $$('.split').forEach(function (h) { splitWords(h, 'w', true); });

  // statement: words light up as you read down the page
  var statement = $('#statement'), sWords = [];
  if (statement) { splitWords(statement, 'sw', false); sWords = $$('.sw', statement); }
  function statementTick() {
    if (!sWords.length || reduce) return;
    var r = statement.getBoundingClientRect();
    var p = (innerHeight * .85 - r.top) / (r.height + innerHeight * .35);
    var n = Math.round(Math.max(0, Math.min(1, p)) * sWords.length);
    for (var i = 0; i < sWords.length; i++) sWords[i].classList.toggle('on', i < n);
  }
  statementTick();

  /* ---------- GSAP ---------- */
  function initMotion() {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    if (lenis) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
    }
    if (reduce) return;

    var d = loaderMs ? 1.05 : .1;
    var tl = gsap.timeline({ delay: d, defaults: { ease: 'expo.out' } });
    tl.from('.hero__title .ln__in', { yPercent: 115, duration: 1.4, stagger: .12 })
      .from('.hero__pill', { width: 0, duration: 1.2, ease: 'expo.inOut' }, .3)
      .from('.hero__meta, .hero__lede, .hero__ctas', { y: 20, opacity: 0, duration: 1, stagger: .08 }, .35)
      .from('.fan__card', { y: 220, opacity: 0, duration: 1.6, stagger: .1 }, .3)
      .from('.fan__badge', { scale: 0, rotate: -120, duration: 1.2, ease: 'back.out(1.7)' }, 1);

    var mm = gsap.matchMedia();
    mm.add('(min-width: 821px)', function () {
      gsap.to('.fan__card--l', { xPercent: -30, rotate: -12, y: 40, ease: 'none', scrollTrigger: { trigger: '.fan', start: 'top 70%', end: 'bottom top', scrub: 1 } });
      gsap.to('.fan__card--r', { xPercent: 30, rotate: 12, y: 40, ease: 'none', scrollTrigger: { trigger: '.fan', start: 'top 70%', end: 'bottom top', scrub: 1 } });
      gsap.to('.fan__card--c', { scale: 1.08, y: -30, ease: 'none', scrollTrigger: { trigger: '.fan', start: 'top 70%', end: 'bottom top', scrub: 1 } });
      gsap.to('.fan__card--c img', { scale: 1.15, ease: 'none', scrollTrigger: { trigger: '.fan', start: 'top 70%', end: 'bottom top', scrub: true } });
    });

    $$('.split').forEach(function (h) {
      gsap.from($$('.w > span', h), { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: .04, scrollTrigger: { trigger: h, start: 'top 86%' } });
    });
    $$('.lede, .kicker').forEach(function (el) {
      if (el.closest('.hero')) return;
      gsap.from(el, { y: 24, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
    });
    gsap.from('.ride-row', { y: 40, opacity: 0, stagger: .1, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.ride-rows', start: 'top 85%' } });
    gsap.from('.rides__media', { clipPath: 'inset(20% 10% 20% 10% round 28px)', duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.rides__media', start: 'top 85%' } });
    gsap.from('.board__readout', { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.board', start: 'top 85%' } });
    gsap.from('.sw-btn', { y: 26, opacity: 0, stagger: .025, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: '.swatches', start: 'top 88%' } });
    gsap.from('.tile', { y: 70, opacity: 0, stagger: .07, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.bento', start: 'top 85%' } });

    // stacked cards: earlier cards settle back as the next arrives
    var cards = $$('.stack__card');
    cards.forEach(function (c, i) {
      c.style.setProperty('--i', i);
      if (i === cards.length - 1 || !desktop.matches) return;
      gsap.to(c, { scale: .97 - (cards.length - i) * .01, ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top ' + (100 + (i + 1) * 18) + 'px', scrub: true } });
    });

    gsap.fromTo('.shore__media img', { yPercent: -14 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.shore', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.shore', { clipPath: 'inset(8% 6% 8% 6% round 40px)', ease: 'none', scrollTrigger: { trigger: '.shore', start: 'top bottom', end: 'top 30%', scrub: true } });
    gsap.from('.info, .visit__ctas', { y: 30, opacity: 0, stagger: .08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.visit__grid', start: 'top 85%' } });
    gsap.from('.visit__map', { clipPath: 'inset(0 0 100% 0 round 28px)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: '.visit__grid', start: 'top 80%' } });
    gsap.from('.news__card', { y: 80, scale: .96, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.news__card', start: 'top 88%' } });
    gsap.from('.foot__word', { yPercent: 60, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.foot__word', start: 'top 98%' } });

    // flavor marquee reacts to scroll velocity
    var track = $('#marquee');
    if (track) {
      track.style.animation = 'none';
      var tw = gsap.to(track, { xPercent: -50, duration: 40, ease: 'none', repeat: -1 });
      ScrollTrigger.create({ onUpdate: function (s) {
        var v = 1 + Math.min(Math.abs(s.getVelocity()) / 300, 6);
        gsap.to(tw, { timeScale: (s.direction < 0 ? -v : v), duration: .2, overwrite: true });
        gsap.to(tw, { timeScale: s.direction < 0 ? -1 : 1, duration: 1.2, delay: .2 });
      } });
    }
  }
  initMotion();
  window.addEventListener('load', function () { if (window.ScrollTrigger) ScrollTrigger.refresh(); statementTick(); });

  /* ---------- magnetic pills ---------- */
  if (window.matchMedia('(pointer:fine)').matches && !reduce) {
    $$('.magnetic').forEach(function (b) {
      b.addEventListener('mousemove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * .25) + 'px,' + ((e.clientY - r.top - r.height / 2) * .35) + 'px)';
      });
      b.addEventListener('mouseleave', function () { b.style.transform = ''; });
    });
  }

  /* ---------- flavor board ---------- */
  // Grouping is by flavor name only; it says nothing about ingredients or dietary suitability.
  var flavors = [
    ['Vanilla Bean', '#f6ecd0', 'classic'], ['Dutch Chocolate', '#6b3e26', 'choc classic'], ['Black Raspberry', '#7a3478', 'fruit'],
    ['Mint Chocolate Chip', '#a8e6c9', 'choc'], ['Butter Pecan', '#ecca8c', 'nut classic'], ['Cookies and Cream', '#ebe5da', 'choc fun'],
    ['Teaberry', '#f5a3c0', 'fun'], ['Strawberry', '#f7a1a8', 'fruit classic'], ['Salted Caramel', '#d49a52', 'fun'],
    ['Peanut Butter Swirl', '#d3a066', 'nut'], ['Rocky Road', '#7a4a2e', 'choc nut'], ['Birthday Cake', '#fbe6b8', 'fun'],
    ['Coffee', '#a77b56', 'classic'], ['Cherry Vanilla', '#f4cfd2', 'fruit'], ['Pistachio', '#c5d99a', 'nut'],
    ['Orange Sherbet', '#ffad5c', 'fruit'], ['Maple Walnut', '#e2b77a', 'nut'], ['Cotton Candy', '#b9dcf7', 'fun']
  ];
  var light = function (hex) {
    var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    return (r * 299 + g * 587 + b * 114) / 1000 > 150;
  };
  var swList = $('#swatches'), current = -1;
  if (swList) {
    flavors.forEach(function (f, i) {
      var li = document.createElement('li');
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'sw-btn'; b.dataset.i = i; b.dataset.cat = f[2];
      b.style.setProperty('--c', f[1]);
      b.setAttribute('aria-pressed', 'false');
      b.innerHTML = '<span class="sw-btn__dot" aria-hidden="true"></span><span class="sw-btn__name"></span>';
      b.querySelector('.sw-btn__name').textContent = f[0];
      b.addEventListener('click', function () { pick(i); });
      li.appendChild(b); swList.appendChild(li);
    });
    var mq = $('#marquee');
    if (mq) { var html = flavors.map(function (f) { return '<span>' + f[0] + '</span>'; }).join(''); mq.innerHTML = html + html; }
  }
  function pick(i) {
    current = i;
    var f = flavors[i], panel = $('#readout'), sc = $('#readoutScoop');
    panel.style.setProperty('--rc', f[1]);
    panel.style.setProperty('--rf', light(f[1]) ? '#141414' : '#fbf7f0');
    sc.style.setProperty('--sc', f[1]);
    sc.classList.remove('pop'); void sc.offsetWidth; if (!reduce) sc.classList.add('pop');
    $('#readoutK').textContent = 'You picked';
    $('#readoutName').textContent = f[0];
    $$('.sw-btn').forEach(function (b) { var on = +b.dataset.i === i; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); });
    var spin = $('#spinBtn'); spin.classList.toggle('pill--ink', !light(f[1]) ? false : true); spin.classList.toggle('pill--cream', !light(f[1]));
  }
  $$('.filter').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.dataset.f;
      $$('.filter').forEach(function (x) { var on = x === btn; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', String(on)); });
      $$('.sw-btn').forEach(function (b) { b.classList.toggle('is-dim', f !== 'all' && b.dataset.cat.split(' ').indexOf(f) < 0); });
    });
  });
  var spinBtn = $('#spinBtn');
  if (spinBtn) spinBtn.addEventListener('click', function () {
    var pool = $$('.sw-btn').filter(function (b) { return !b.classList.contains('is-dim'); }).map(function (b) { return +b.dataset.i; });
    if (!pool.length) return;
    if (reduce) { pick(pool[Math.floor(Math.random() * pool.length)]); return; }
    var steps = 10, k = 0;
    (function roll() {
      var cand = pool[Math.floor(Math.random() * pool.length)];
      if (pool.length > 1 && cand === current) cand = pool[(pool.indexOf(cand) + 1) % pool.length];
      pick(cand);
      if (++k < steps) setTimeout(roll, 50 + k * 18);
    })();
  });

  /* ---------- lazy videos ---------- */
  var vids = $$('.lazy-video');
  function loadVid(v) { if (v.dataset.loaded) return; $$('source', v).forEach(function (s) { s.src = s.dataset.src; }); v.load(); v.dataset.loaded = '1'; }
  if (reduce) {
    vids.forEach(function (v) { if (!v.closest('[aria-hidden="true"]')) { v.controls = true; } $$('source', v).forEach(function (s) { s.src = s.dataset.src; }); });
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

  /* ---------- newsletter → existing /api/subscribe ---------- */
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
  onScroll();
})();
