/* ARC. Brow Science — V3 "Modern Bold" — shared JS
   3D bottle (three.js via import map), motion (GSAP + ScrollTrigger + Lenis),
   cart drawer, calculator, PDP, CRO notes. */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var root = document.documentElement, body = document.body;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var G = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  var isPDP = body.classList.contains('is-pdp');
  var isMob = function () { return window.innerWidth <= 900; };
  root.classList.add('js');
  if (!G) root.classList.add('no-gsap');
  if (G) gsap.registerPlugin(ScrollTrigger);
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };

  /* =========================================================
     CATALOGUE (placeholders)
     ========================================================= */
  var NAME = 'ARC. Lamination Recovery Serum';
  var UNIT = 29, FREE = 75, KEY = 'arc_v3_cart', NOTE_KEY = 'arc_v3_note';
  var P = {
    single: { id: 'single', name: NAME, short: 'Single', variant: '1 × 10 ml', price: 29, units: 1 },
    duo:    { id: 'duo',    name: NAME, short: 'Duo', variant: '2 × 10 ml', price: 54, units: 2 },
    artist: { id: 'artist', name: NAME, short: 'Artist Pack', variant: '3 × 10 ml · Most popular', price: 78, units: 3 },
    salon:  { id: 'salon',  name: NAME, short: 'Salon Pack', variant: '6 × 10 ml · Best value', price: 144, units: 6 },
    cards:  { id: 'cards',  name: 'Client aftercare cards', short: 'Aftercare cards', variant: 'Pack of 50', price: 6, concept: true, icon: 'cards' },
    spoolie:{ id: 'spoolie',name: 'Pro spoolie set', short: 'Spoolie set', variant: 'Set of 25, disposable', price: 8, concept: true, icon: 'spoolie' }
  };
  var gbp = function (n) { n = Math.round(n * 100) / 100; return '£' + (n % 1 ? n.toFixed(2) : n); };

  /* =========================================================
     SVG ART
     ========================================================= */
  var uid = 0;
  function bottle(cls) {
    var k = 'b' + (++uid);
    return '<svg class="' + (cls || 'bottle-svg') + '" viewBox="0 0 200 460" aria-hidden="true" focusable="false"><defs>' +
      '<linearGradient id="' + k + 'g" x1="0" x2="1"><stop offset="0" stop-color="#3a3a3a"/><stop offset=".12" stop-color="#151515"/><stop offset=".5" stop-color="#070707"/><stop offset=".86" stop-color="#1b1b1b"/><stop offset=".95" stop-color="#9fbf2a"/><stop offset="1" stop-color="#0a0a0a"/></linearGradient>' +
      '<linearGradient id="' + k + 'c" x1="0" x2="1"><stop offset="0" stop-color="#050505"/><stop offset=".3" stop-color="#2a2a2a"/><stop offset=".6" stop-color="#0d0d0d"/><stop offset="1" stop-color="#030303"/></linearGradient>' +
      '<linearGradient id="' + k + 'l" x1="0" x2="1"><stop offset="0" stop-color="#cfc9bd"/><stop offset=".45" stop-color="#F2EEE6"/><stop offset="1" stop-color="#c9c2b5"/></linearGradient>' +
      '<radialGradient id="' + k + 's" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>' +
      '<ellipse cx="100" cy="448" rx="84" ry="9" fill="url(#' + k + 's)"/>' +
      '<path d="M76 150 V74 C76 34 124 34 124 74 V150 Z" fill="url(#' + k + 'c)"/>' +
      '<path d="M84 140 V76 C84 54 92 48 97 47" stroke="#fff" stroke-opacity=".16" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<rect x="58" y="146" width="84" height="60" fill="url(#' + k + 'c)"/>' +
      '<g stroke="#fff" stroke-opacity=".06">' + [154, 162, 170, 178, 186, 194].map(function (y) { return '<line x1="58" y1="' + y + '" x2="142" y2="' + y + '"/>'; }).join('') + '</g>' +
      '<rect x="58" y="198" width="84" height="8" fill="#D4FF3A"/>' +
      '<path d="M40 234 C40 216 52 206 70 206 H130 C148 206 160 216 160 234 V430 C160 437 155 442 148 442 H52 C45 442 40 437 40 430 Z" fill="url(#' + k + 'g)"/>' +
      '<rect x="47" y="228" width="4" height="200" rx="2" fill="#fff" opacity=".28"/>' +
      '<rect x="50" y="262" width="100" height="150" fill="url(#' + k + 'l)"/>' +
      '<rect x="50" y="262" width="100" height="9" fill="#D4FF3A"/>' +
      '<text x="100" y="322" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="42" fill="#0A0A0A">ARC.</text>' +
      '<text x="100" y="338" text-anchor="middle" font-family="Space Grotesk, Arial, sans-serif" font-size="9.5" font-weight="300" fill="#0A0A0A" letter-spacing="2.2">BROW SCIENCE</text>' +
      '<line x1="62" y1="350" x2="138" y2="350" stroke="#0A0A0A" stroke-width=".8"/>' +
      '<text x="100" y="366" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.4" fill="#0A0A0A" letter-spacing=".5">LAMINATION RECOVERY</text>' +
      '<text x="100" y="376" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.4" fill="#0A0A0A" letter-spacing=".5">SERUM · 10 ML</text>' +
      '<text x="100" y="402" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="5.6" fill="#8C8780" letter-spacing=".5">PROFESSIONAL USE ONLY</text></svg>';
  }
  function addonIcon(kind) {
    if (kind === 'cards') return '<svg class="addon-ico" viewBox="0 0 60 60" aria-hidden="true"><rect x="16" y="9" width="32" height="44" fill="#0A0A0A" transform="rotate(9 32 31)"/><rect x="11" y="8" width="32" height="44" fill="#F7F4EE" stroke="#0A0A0A" stroke-width="1.6"/><rect x="11" y="8" width="32" height="7" fill="#D4FF3A" stroke="#0A0A0A" stroke-width="1.6"/><text x="27" y="31" text-anchor="middle" font-family="Anton,Impact" font-size="10" fill="#0A0A0A">ARC.</text><g stroke="#0A0A0A" stroke-width="1.2"><line x1="17" y1="38" x2="37" y2="38"/><line x1="17" y1="42" x2="33" y2="42"/><line x1="17" y1="46" x2="35" y2="46"/></g></svg>';
    var s = ''; for (var i = 0; i < 10; i++) { var y = 6 + i * 2.3; s += '<line x1="22" y1="' + y + '" x2="38" y2="' + (y + 1.2) + '"/>'; }
    return '<svg class="addon-ico" viewBox="0 0 60 60" aria-hidden="true"><g transform="rotate(-28 30 30)"><rect x="28" y="28" width="4" height="30" rx="2" fill="#0A0A0A"/><rect x="27" y="50" width="6" height="4" fill="#D4FF3A"/><g stroke="#0A0A0A" stroke-width="1.6" stroke-linecap="round">' + s + '</g><rect x="29.2" y="4" width="1.6" height="26" fill="#0A0A0A"/></g></svg>';
  }
  function itemArt(p) { return p.icon ? addonIcon(p.icon) : bottle('bottle-svg'); }
  function packArt(n) { var s = ''; for (var i = 0; i < n; i++) s += bottle('bottle-svg'); return s; }
  function payIcons() {
    var b = function (inner, w) { return '<svg viewBox="0 0 ' + (w || 46) + ' 30" role="img" aria-label="' + inner[0] + '"><rect x=".75" y=".75" width="' + ((w || 46) - 1.5) + '" height="28.5" rx="3" fill="#F7F4EE" stroke="#0A0A0A" stroke-opacity=".25"/>' + inner[1] + '</svg>'; };
    return [
      b(['Visa', '<text x="23" y="19.5" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-style="italic" font-size="11" fill="#1a1f71">VISA</text>']),
      b(['Mastercard', '<circle cx="19" cy="15" r="7.5" fill="#eb001b"/><circle cx="27" cy="15" r="7.5" fill="#f79e1b" fill-opacity=".9"/>']),
      b(['American Express', '<rect x="5" y="7" width="36" height="16" fill="#2e77bc"/><text x="23" y="18.5" text-anchor="middle" font-family="Arial" font-weight="700" font-size="8" fill="#fff">AMEX</text>']),
      b(['Apple Pay', '<text x="23" y="19.5" text-anchor="middle" font-family="-apple-system,Arial" font-weight="600" font-size="10.5" fill="#0A0A0A"> Pay</text><path d="M13.6 10.6c.5-.6.8-1.3.7-2-.7 0-1.4.4-1.9 1-.4.5-.8 1.3-.7 2 .8 0 1.4-.4 1.9-1zm.7 1.1c-1 0-1.9.6-2.4.6s-1.3-.6-2.1-.5c-1.1 0-2.1.6-2.6 1.6-1.1 1.9-.3 4.8.8 6.4.5.8 1.1 1.6 1.9 1.6.8 0 1-.5 2-.5s1.2.5 2 .5c.8 0 1.4-.8 1.9-1.6.6-.9.8-1.7.8-1.7s-1.6-.6-1.6-2.4c0-1.5 1.2-2.2 1.3-2.3-.7-1.1-1.8-1.2-2.1-1.2z" fill="#0A0A0A"/>']),
      b(['Google Pay', '<text x="23" y="19.5" text-anchor="middle" font-family="Arial" font-weight="700" font-size="10.5" fill="#5f6368"><tspan fill="#4285f4">G</tspan> Pay</text>']),
      b(['PayPal', '<text x="23" y="19.5" text-anchor="middle" font-family="Arial" font-weight="700" font-style="italic" font-size="10" fill="#003087">Pay<tspan fill="#009cde">Pal</tspan></text>']),
      b(['Klarna', '<rect x="5" y="6" width="36" height="18" rx="4" fill="#ffb3c7"/><text x="23" y="18.6" text-anchor="middle" font-family="Arial" font-weight="700" font-size="9" fill="#0A0A0A">Klarna.</text>'])
    ].join('');
  }
  $$('[data-bottle]').forEach(function (el) { el.innerHTML = bottle(); });
  $$('[data-minis]').forEach(function (el) { var n = +el.getAttribute('data-minis'); el.innerHTML = packArt(n); if (n >= 6) el.classList.add('m6'); });
  $$('[data-pay]').forEach(function (el) { el.innerHTML = payIcons(); });
  $$('[data-addon-art]').forEach(function (el) { el.innerHTML = addonIcon(el.getAttribute('data-addon-art')); });

  // distortion filter
  var dsvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  dsvg.setAttribute('width', '0'); dsvg.setAttribute('height', '0'); dsvg.setAttribute('aria-hidden', 'true');
  dsvg.style.position = 'absolute';
  dsvg.innerHTML = '<filter id="arcDistort" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence id="arcTurb" type="fractalNoise" baseFrequency="0.004 0.06" numOctaves="2" seed="3" result="n"/><feDisplacementMap id="arcDisp" in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G"/></filter>';
  body.appendChild(dsvg);

  /* =========================================================
     SMOOTH SCROLL
     ========================================================= */
  var lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true, wheelMultiplier: 1 });
    if (G) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(function (t) { lenis.raf(t * 1000); }); gsap.ticker.lagSmoothing(0); }
    else { var raf = function (t) { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  }
  function goTo(el) {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -96, duration: 1.4 });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href');
    if (id.length < 2) return;
    var t = document.getElementById(id.slice(1));
    if (!t) return;
    e.preventDefault(); closeMenu(); goTo(t);
  });
  function lockScroll(on) { body.classList.toggle('no-scroll', on); if (lenis) { on ? lenis.stop() : lenis.start(); } }

  /* =========================================================
     PRELOADER
     ========================================================= */
  var loader = $('#loader');
  var introDone = false, introCbs = [];
  function onIntro(cb) { introDone ? cb() : introCbs.push(cb); }
  function finishIntro() { if (introDone) return; introDone = true; body.classList.remove('is-loading'); introCbs.forEach(function (c) { c(); }); }
  if (loader) {
    var ln = $('#loadNum'), lb = $('#loadBar'), n = 0, t0 = performance.now(), dur = reduce ? 200 : 1350;
    var tick = function (now) {
      var p = clamp((now - t0) / dur, 0, 1); var e = 1 - Math.pow(1 - p, 3);
      n = Math.round(e * 100); if (ln) ln.textContent = ('00' + n).slice(-3); if (lb) lb.style.width = n + '%';
      if (p < 1) requestAnimationFrame(tick);
      else setTimeout(function () { loader.classList.add('done'); finishIntro(); setTimeout(function () { loader.remove(); }, 1100); }, 180);
    };
    requestAnimationFrame(tick);
  } else finishIntro();

  /* =========================================================
     HEADER / MENU
     ========================================================= */
  var hdr = $('#hdr'), lastY = 0;
  function onScrollHdr() {
    var y = window.scrollY;
    if (hdr) {
      if (y > 700 && y > lastY + 4 && !body.classList.contains('cart-open')) hdr.classList.add('hide');
      else if (y < lastY - 4 || y < 200) hdr.classList.remove('hide');
    }
    lastY = y;
  }
  window.addEventListener('scroll', onScrollHdr, { passive: true });
  var menu = $('#mmenu'), burger = $('.burger');
  function closeMenu() {
    if (!menu || !menu.classList.contains('open')) return;
    menu.classList.remove('open'); menu.setAttribute('aria-hidden', 'true'); burger.setAttribute('aria-expanded', 'false'); lockScroll(false);
  }
  if (burger && menu) burger.addEventListener('click', function () {
    if (menu.classList.contains('open')) return closeMenu();
    menu.classList.add('open'); menu.setAttribute('aria-hidden', 'false'); burger.setAttribute('aria-expanded', 'true'); lockScroll(true);
    if (G && !reduce) gsap.from($$('nav a', menu), { yPercent: 60, opacity: 0, duration: .8, ease: 'expo.out', stagger: .05, delay: .15 });
  });

  /* =========================================================
     MARQUEES
     ========================================================= */
  $$('.marquee').forEach(function (m) {
    var tr = $('.marquee-track', m); if (!tr) return;
    var html = tr.innerHTML, guard = 0;
    while (tr.scrollWidth < window.innerWidth * 2.2 && guard++ < 8) tr.insertAdjacentHTML('beforeend', html);
    tr.insertAdjacentHTML('beforeend', tr.innerHTML); // duplicate for seamless -50%
    if (!G || reduce) return;
    var speed = +(m.getAttribute('data-speed') || 40), dir = +(m.getAttribute('data-dir') || 1);
    var dist = tr.scrollWidth / 2;
    var tw = gsap.fromTo(tr, { x: dir > 0 ? 0 : -dist }, { x: dir > 0 ? -dist : 0, duration: dist / speed, ease: 'none', repeat: -1 });
    ScrollTrigger.create({ trigger: m, start: 'top bottom', end: 'bottom top', onToggle: function (s) { s.isActive ? tw.play() : tw.pause(); },
      onUpdate: function (s) { var v = Math.abs(s.getVelocity()) / 400; gsap.to(tw, { timeScale: 1 + Math.min(v, 4), duration: .2, overwrite: true, onComplete: function () { gsap.to(tw, { timeScale: 1, duration: .8 }); } }); } });
  });

  /* =========================================================
     TEXT FX — split, scramble, counters
     ========================================================= */
  function splitWords(el) {
    var out = [];
    Array.prototype.slice.call(el.childNodes).forEach(function (node) {
      if (node.nodeType === 3) {
        node.textContent.split(/(\s+)/).forEach(function (w) { if (!w) return; out.push(/^\s+$/.test(w) ? ' ' : '<span class="split-w"><span class="split-i">' + w.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span></span>'); });
      } else if (node.nodeType === 1) {
        var cls = node.className, tag = node.tagName.toLowerCase();
        node.textContent.split(/(\s+)/).forEach(function (w) { if (!w) return; out.push(/^\s+$/.test(w) ? ' ' : '<span class="split-w"><span class="split-i"><' + tag + ' class="' + cls + '">' + w.replace(/&/g, '&amp;') + '</' + tag + '></span></span>'); });
      }
    });
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    el.innerHTML = out.join('');
    $$('.split-w', el).forEach(function (w) { w.setAttribute('aria-hidden', 'true'); });
  }
  if (G && !reduce) {
    $$('[data-split]').forEach(function (el) {
      splitWords(el);
      gsap.from($$('.split-i', el), { yPercent: 115, rotate: 4, duration: 1.15, ease: 'expo.out', stagger: .06,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });
  }
  var GLYPH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%/+*';
  function scramble(el) {
    if (reduce || el._scr) return; el._scr = 1;
    var txt = el.textContent, len = txt.length, start = performance.now(), d = 700 + len * 12;
    el.style.minHeight = el.offsetHeight + 'px';
    (function f(now) {
      var p = clamp((now - start) / d, 0, 1), rev = Math.floor(p * len), s = '';
      for (var i = 0; i < len; i++) s += (i < rev || txt[i] === ' ') ? txt[i] : GLYPH[(Math.random() * GLYPH.length) | 0];
      el.textContent = s;
      if (p < 1) requestAnimationFrame(f); else { el.textContent = txt; el.style.minHeight = ''; }
    })(start);
  }
  function countUp(el) {
    var to = parseFloat(el.getAttribute('data-count')), dec = +(el.getAttribute('data-dec') || 0);
    var fmt = function (v) { return dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-GB'); };
    if (reduce || !G) { el.textContent = fmt(to); return; }
    var o = { v: 0 }; gsap.to(o, { v: to, duration: 1.8, ease: 'power3.out', onUpdate: function () { el.textContent = fmt(o.v); } });
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        var t = en.target;
        if (t.hasAttribute('data-scramble')) scramble(t);
        if (t.hasAttribute('data-count')) countUp(t);
        t.classList.add('is-in');
        io.unobserve(t);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('[data-scramble]:not(.eyebrow),[data-count],.rv,[data-bars]').forEach(function (el) { io.observe(el); });
  } else $$('.rv,[data-bars]').forEach(function (el) { el.classList.add('is-in'); });

  /* =========================================================
     IMAGES — parallax, clip reveal, distortion hover
     ========================================================= */
  if (G && !reduce) {
    $$('[data-parallax]').forEach(function (img) {
      gsap.fromTo(img, { yPercent: -9 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: img.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    $$('.clip').forEach(function (el) {
      gsap.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
      var im = $('img', el); if (im) gsap.from(im, { scale: 1.3, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
    });
    $$('.ugc-card,.pc,.pr,.rv-card').forEach(function (el) { el.classList.add('rv'); io && io.observe(el); });
  }
  var disp = $('#arcDisp'), turb = $('#arcTurb');
  if (fine && G && !reduce && disp) {
    $$('.dist').forEach(function (el) {
      el.addEventListener('mouseenter', function () {
        $$('.dist.is-dist').forEach(function (o) { o.classList.remove('is-dist'); });
        el.classList.add('is-dist');
        var o = { s: 0, f: 0.06 };
        gsap.killTweensOf(o);
        gsap.timeline({ onComplete: function () { el.classList.remove('is-dist'); } })
          .to(o, { s: 70, f: 0.12, duration: .35, ease: 'power2.out', onUpdate: function () { disp.setAttribute('scale', o.s); turb.setAttribute('baseFrequency', '0.004 ' + o.f.toFixed(3)); } })
          .to(o, { s: 0, f: 0.03, duration: .75, ease: 'power3.out', onUpdate: function () { disp.setAttribute('scale', o.s); turb.setAttribute('baseFrequency', '0.004 ' + o.f.toFixed(3)); } });
      });
    });
  }

  /* =========================================================
     CURSOR + MAGNETIC
     ========================================================= */
  if (fine && !reduce) {
    body.classList.add('has-cursor');
    var cur = $('.cursor'), dot = $('.cursor-dot'), ring = $('.cursor-ring'), lab = $('.cursor-label');
    var mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    window.addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; dot.style.transform = 'translate(' + mx + 'px,' + my + 'px)'; }, { passive: true });
    (function loop() { rx = lerp(rx, mx, .18); ry = lerp(ry, my, .18); ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)'; requestAnimationFrame(loop); })();
    document.addEventListener('mouseover', function (e) {
      var l = e.target.closest('[data-cursor]');
      if (l) { cur.classList.add('is-label'); lab.textContent = l.getAttribute('data-cursor'); cur.classList.remove('is-hover'); return; }
      cur.classList.remove('is-label');
      cur.classList.toggle('is-hover', !!e.target.closest('a,button,label,select,input,.pk'));
    });
    $$('.magnetic').forEach(function (b) {
      b.addEventListener('mousemove', function (e) {
        var r = b.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        if (G) gsap.to(b, { x: x * .22, y: y * .35, duration: .5, ease: 'power3.out' });
      });
      b.addEventListener('mouseleave', function () { if (G) gsap.to(b, { x: 0, y: 0, duration: .9, ease: 'elastic.out(1,.4)' }); });
    });
  }

  /* =========================================================
     FIT TEXT
     ========================================================= */
  function fitHero() {
    var ht = $('.hero-type'), st = $('#heroStage');
    if (ht && st) {
      ht.style.fontSize = '100px';
      var spans = $$('.ht', ht), W = st.clientWidth;
      if (isMob()) {
        var mw = Math.max.apply(null, spans.map(function (s) { return s.offsetWidth; }));
        var fs = Math.min(100 * W * .9 / mw, ht.clientHeight / (3 * .86));
        ht.style.fontSize = fs + 'px';
      } else {
        var tw = spans.reduce(function (a, s) { return a + s.offsetWidth; }, 0) + 2 * 6;
        ht.style.fontSize = (100 * W * 1.0 / tw) + 'px';
      }
      var hm = $('.hm-word');
      if (hm) { hm.style.fontSize = '100px'; var f2 = Math.min(100 * W * .94 / hm.offsetWidth, st.clientHeight * .9 / .8); hm.style.fontSize = f2 + 'px'; }
    }
    var fw = $('.foot-word');
    if (fw) { var sp = $('span', fw); fw.style.fontSize = '100px'; fw.style.fontSize = (100 * fw.clientWidth * .98 / sp.offsetWidth) + 'px'; }
    var gt = $('.gal-type');
    if (gt) { /* css sized */ }
  }
  fitHero();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fitHero(); if (G) ScrollTrigger.refresh(); });
  var rzT, lastW = innerWidth;
  window.addEventListener('resize', function () {
    clearTimeout(rzT);
    rzT = setTimeout(function () { if (Math.abs(innerWidth - lastW) < 2 && isMob()) return; lastW = innerWidth; fitHero(); if (G) ScrollTrigger.refresh(); }, 220);
  });

  /* =========================================================
     3D BOTTLE (three.js)
     ========================================================= */
  function labelCanvas() {
    var c = document.createElement('canvas'); c.width = 2048; c.height = 820;
    var x = c.getContext('2d'), W = c.width, H = c.height;
    x.fillStyle = '#EDE8DF'; x.fillRect(0, 0, W, H);
    // subtle paper grain
    for (var i = 0; i < 9000; i++) { x.fillStyle = 'rgba(10,10,10,' + (Math.random() * .035) + ')'; x.fillRect(Math.random() * W, Math.random() * H, 2, 2); }
    x.fillStyle = '#D4FF3A'; x.fillRect(0, 0, W, 64);
    x.fillStyle = '#0A0A0A'; x.fillRect(0, 64, W, 4);
    x.textAlign = 'center'; x.fillStyle = '#0A0A0A';
    x.font = '400 330px Anton, Impact, sans-serif'; x.fillText('ARC.', W / 2, 430);
    x.font = '300 66px "Space Grotesk", Arial, sans-serif';
    if ('letterSpacing' in x) x.letterSpacing = '14px';
    x.fillText('BROW SCIENCE', W / 2, 520);
    if ('letterSpacing' in x) x.letterSpacing = '0px';
    x.fillRect(W / 2 - 330, 566, 660, 3);
    x.font = '500 34px "JetBrains Mono", monospace';
    x.fillText('LAMINATION RECOVERY SERUM · 10 ML', W / 2, 628);
    x.fillStyle = '#5d5953'; x.font = '400 26px "JetBrains Mono", monospace';
    x.fillText('PROFESSIONAL USE ONLY · 40+ TREATMENTS', W / 2, 690);
    // side panels
    x.textAlign = 'left'; x.fillStyle = '#0A0A0A'; x.font = '500 24px "JetBrains Mono", monospace';
    ['STEP 03 / RECOVER', '', 'HYDROLYSED KERATIN', 'PANTHENOL (PRO-B5)', 'CERAMIDE COMPLEX', 'CASTOR + ARGAN', 'HYALURONIC ACID', 'PH-BALANCE SYSTEM'].forEach(function (t, i) { x.fillText(t, 120, 190 + i * 44); });
    x.font = '400 22px "JetBrains Mono", monospace'; x.fillStyle = '#5d5953';
    ['APPLY 1–2 DROPS AFTER', 'SETTING LOTION. NO RINSE.', '', 'ARCBROWSCIENCE.COM'].forEach(function (t, i) { x.fillText(t, 1560, 190 + i * 40); });
    x.fillStyle = '#0A0A0A';
    for (var b = 0; b < 46; b++) { var w = [3, 5, 2, 7, 3][b % 5]; x.fillRect(1560 + b * 8.4, 420, w, 150); }
    x.font = '400 20px "JetBrains Mono", monospace'; x.fillText('5 060000 000303', 1560, 600);
    x.font = '400 90px Anton, Impact'; x.fillText('10ML', 120, 640);
    return c;
  }
  function shadowCanvas() {
    var c = document.createElement('canvas'); c.width = c.height = 256; var x = c.getContext('2d');
    var g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, 'rgba(0,0,0,.95)'); g.addColorStop(.35, 'rgba(0,0,0,.55)'); g.addColorStop(.62, 'rgba(237,232,223,.05)'); g.addColorStop(.8, 'rgba(237,232,223,.03)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g; x.fillRect(0, 0, 256, 256); return c;
  }
  function makeFallback(host) { host.classList.add('no-webgl'); return null; }

  function initBottle(host, opts) {
    opts = opts || {};
    var probe = document.createElement('canvas');
    var gl = null; try { gl = probe.getContext('webgl2') || probe.getContext('webgl'); } catch (e) {}
    if (!gl) return Promise.resolve(makeFallback(host));
    var fontsReady = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('400 100px Anton'), document.fonts.load('300 40px "Space Grotesk"'), document.fonts.load('500 20px "JetBrains Mono"')]).catch(function () {}) : Promise.resolve();
    return Promise.all([import('three'), fontsReady]).then(function (res) {
      var THREE = res[0];
      var canvas = document.createElement('canvas');
      host.insertBefore(canvas, host.firstChild);
      var renderer;
      try { renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
      catch (e) { canvas.remove(); return makeFallback(host); }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.setClearColor(0x000000, 0);

      var scene = new THREE.Scene();
      // Custom studio environment: black room + strip softboxes + one lime rim strip (PMREM)
      var envScene = new THREE.Scene(); envScene.background = new THREE.Color(0x050505);
      var strip = function (w, h, col, k, pos, rotY) {
        var m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(k), side: THREE.DoubleSide }));
        m.position.set(pos[0], pos[1], pos[2]); m.rotation.y = rotY || 0; m.lookAt(0, pos[1] * .4, 0); envScene.add(m);
      };
      strip(1.4, 9, 0xffffff, 6, [-5.5, 0, -1.6]);
      strip(.9, 9, 0xffffff, 4, [5.2, .5, 1.2]);
      strip(.8, 9, 0xD4FF3A, 3.2, [3.4, 0, -4.6]);
      strip(7, 2.4, 0xffffff, 1.6, [0, 6.5, 1]);
      strip(9, 5, 0xEDE8DF, .32, [0, 0, 7]);
      var pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(envScene, .02).texture;

      var key = new THREE.DirectionalLight(0xffffff, 1.5); key.position.set(2.5, 3, 6); scene.add(key);
      var rimL = new THREE.DirectionalLight(0xffffff, 4); rimL.position.set(-6, 3, -4); scene.add(rimL);
      var rimR = new THREE.DirectionalLight(0xD4FF3A, 2.4); rimR.position.set(6, 1.5, -3.5); scene.add(rimR);
      scene.add(new THREE.AmbientLight(0xffffff, .22));

      var camera = new THREE.PerspectiveCamera(28, 1, .1, 100);
      camera.position.set(0, .25, 9);
      camera.lookAt(0, 0, 0);

      var V = THREE.Vector2;
      // ---- body (lathe) ----
      var R = .62;
      var prof = [[0, 0], [.5, 0], [.585, .015], [.615, .06], [R, .14], [R, 1.55], [.61, 1.66], [.57, 1.76], [.49, 1.85], [.38, 1.92], [.29, 1.965], [.262, 1.99], [.26, 2.02], [.26, 2.12], [.2, 2.13], [0, 2.13]];
      var bodyGeo = new THREE.LatheGeometry(prof.map(function (p) { return new V(p[0], p[1]); }), 128);
      var glass = new THREE.MeshPhysicalMaterial({ color: 0x0a0a0a, metalness: 0, roughness: .07, clearcoat: 1, clearcoatRoughness: .03, envMapIntensity: 1.6, specularIntensity: 1, ior: 1.5 });
      var bodyM = new THREE.Mesh(bodyGeo, glass);
      // ---- label ----
      var lc = labelCanvas();
      var tex = new THREE.CanvasTexture(lc); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      var L = Math.PI * 1.34;
      var labelM = new THREE.Mesh(new THREE.CylinderGeometry(R + .004, R + .004, .96, 128, 1, true, -L / 2, L),
        new THREE.MeshStandardMaterial({ map: tex, roughness: .62, metalness: 0, envMapIntensity: .55 }));
      labelM.position.y = .78;
      // ---- dropper assembly ----
      var dropper = new THREE.Group();
      var rib = [], N = 34, y0 = 1.98, y1 = 2.52;
      rib.push(new V(.0, y0), new V(.33, y0));
      for (var i = 0; i <= N; i++) rib.push(new V(i % 2 ? .345 : .336, y0 + (y1 - y0) * i / N));
      rib.push(new V(.3, y1 + .01), new V(0, y1 + .01));
      var matte = new THREE.MeshStandardMaterial({ color: 0x0c0c0c, roughness: .72, metalness: .05, envMapIntensity: .8 });
      dropper.add(new THREE.Mesh(new THREE.LatheGeometry(rib, 96), matte));
      var band = new THREE.Mesh(new THREE.CylinderGeometry(.352, .352, .06, 96), new THREE.MeshStandardMaterial({ color: 0xD4FF3A, roughness: .38, emissive: 0xD4FF3A, emissiveIntensity: .18 }));
      band.position.y = y0 + .05; dropper.add(band);
      var bulbP = [[0, 2.52], [.22, 2.52], [.238, 2.58], [.24, 2.9], [.226, 3.03], [.18, 3.12], [.1, 3.17], [0, 3.18]];
      var rubber = new THREE.MeshPhysicalMaterial({ color: 0x0b0b0b, roughness: .42, clearcoat: .35, clearcoatRoughness: .4, envMapIntensity: 1 });
      dropper.add(new THREE.Mesh(new THREE.LatheGeometry(bulbP.map(function (p) { return new V(p[0], p[1]); }), 96), rubber));
      var pipP = [[0, .2], [.018, .2], [.05, .3], [.062, .48], [.064, 2.0]];
      var pipM = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .04, metalness: 0, transparent: true, opacity: .32, clearcoat: 1, envMapIntensity: 2.4, depthWrite: false });
      dropper.add(new THREE.Mesh(new THREE.LatheGeometry(pipP.map(function (p) { return new V(p[0], p[1]); }), 48), pipM));
      var liq = new THREE.Mesh(new THREE.CylinderGeometry(.045, .03, .6, 24), new THREE.MeshPhysicalMaterial({ color: 0xE9DDB8, roughness: .1, transparent: true, opacity: .55, envMapIntensity: 1.6 }));
      liq.position.y = .55; dropper.add(liq);
      var drop = new THREE.Mesh(new THREE.SphereGeometry(.05, 24, 16), new THREE.MeshPhysicalMaterial({ color: 0xF4ECD2, roughness: .02, clearcoat: 1, transparent: true, opacity: .85, envMapIntensity: 3 }));
      drop.position.y = .16; drop.scale.set(1, 1.35, 1); dropper.add(drop);

      var bottleG = new THREE.Group();
      bottleG.add(bodyM, labelM, dropper);
      bottleG.position.y = -1.59;
      var pivot = new THREE.Group(); pivot.add(bottleG); scene.add(pivot);
      // contact shadow / floor glow
      var shTex = new THREE.CanvasTexture(shadowCanvas());
      var shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.6), new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false, opacity: opts.shadowOpacity || .9 }));
      shadow.rotation.x = -Math.PI / 2; shadow.position.y = -1.6; shadow.scale.set(1, .9, 1);
      pivot.add(shadow);

      // ---- state ----
      var S = opts.state || { rot: 0, lift: 0, scale: 1, center: 0, x: 0, tilt: 0 };
      var mouse = { x: 0, y: 0, tx: 0, ty: 0 };
      var drag = { on: false, lastX: 0, vel: 0, angle: 0, y: 0, vy: 0 };
      var visible = true, running = true, W = 1, H = 1, visH = 1, visW = 1;
      var anchor = opts.anchor || host;

      function size() {
        W = host.clientWidth || 1; H = host.clientHeight || 1;
        renderer.setSize(W, H, false);
        camera.aspect = W / H; camera.updateProjectionMatrix();
        visH = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)); visW = visH * camera.aspect;
      }
      size();
      if ('ResizeObserver' in window) new ResizeObserver(size).observe(host); else window.addEventListener('resize', size);
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(host);
      document.addEventListener('visibilitychange', function () { running = !document.hidden; });

      if (opts.mode === 'hero') {
        window.addEventListener('mousemove', function (e) { mouse.tx = (e.clientX / innerWidth - .5) * 2; mouse.ty = (e.clientY / innerHeight - .5) * 2; }, { passive: true });
      }
      if (opts.mode === 'pdp') {
        host.addEventListener('pointerdown', function (e) { drag.on = true; drag.lastX = e.clientX; drag.lastY = e.clientY; try { host.setPointerCapture(e.pointerId); } catch (er) {} });
        host.addEventListener('pointermove', function (e) {
          if (!drag.on) return; var dx = e.clientX - drag.lastX, dy = e.clientY - drag.lastY; drag.lastX = e.clientX; drag.lastY = e.clientY;
          drag.vel = dx * .012; drag.angle += dx * .012; drag.vy = clamp(drag.vy + dy * .004, -.45, .45);
        });
        var up = function () { drag.on = false; };
        host.addEventListener('pointerup', up); host.addEventListener('pointercancel', up); host.addEventListener('pointerleave', up);
        host.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') { drag.vel = -.12; } if (e.key === 'ArrowRight') { drag.vel = .12; } });
      }

      var clock = new THREE.Clock(), t = 0;
      function frame() {
        requestAnimationFrame(frame);
        if (!visible || !running) { clock.getDelta(); return; }
        var dt = Math.min(clock.getDelta(), .05); t += dt;
        mouse.x = lerp(mouse.x, mouse.tx, .05); mouse.y = lerp(mouse.y, mouse.ty, .05);
        // size relative to anchor
        var hr = host.getBoundingClientRect(), ar = anchor.getBoundingClientRect();
        var frac = opts.frac ? opts.frac() : .62;
        var targetPx = (opts.sizeFrom === 'anchor' ? ar.height : H) * frac;
        var unitPx = H / visH;
        var sc = (targetPx / unitPx) / 3.2 * S.scale;
        var cy = ((ar.top + ar.height / 2) - hr.top) / H; // 0..1 anchor center
        cy = lerp(cy, .5, S.center);
        var yWorld = (.5 - cy) * visH;
        var baseRot = opts.mode === 'pdp' ? (drag.on ? 0 : (reduce ? 0 : .25 * dt)) : 0;
        if (opts.mode === 'pdp') {
          if (!drag.on) { drag.angle += drag.vel + baseRot; drag.vel *= .94; drag.vy *= .96; }
          pivot.rotation.y = drag.angle; pivot.rotation.x = drag.vy * .5;
        } else {
          pivot.rotation.y = (reduce ? .35 : t * .32) + S.rot + mouse.x * .45;
          pivot.rotation.x = mouse.y * .1 + S.tilt;
          pivot.rotation.z = Math.sin(t * .6) * .015;
        }
        pivot.scale.setScalar(sc);
        pivot.position.set(S.x * visW, yWorld + (reduce ? 0 : Math.sin(t * 1.1) * .04 * sc), 0);
        dropper.position.y = S.lift * 1.05;
        var dl = clamp((S.lift - .55) / .45, 0, 1);
        drop.scale.set(dl, dl * 1.35, dl);
        drop.position.y = .16 - dl * .05 + Math.max(0, Math.sin(t * 2.2)) * .02 * dl;
        shadow.material.opacity = (opts.shadowOpacity || .9) * (1 - S.lift * .25);
        renderer.render(scene, camera);
      }
      frame();
      host.classList.add('has-3d');
      return { S: S, renderer: renderer, size: size };
    }).catch(function (err) { console.warn('3D unavailable, using fallback', err); return makeFallback(host); });
  }

  /* =========================================================
     HOME — HERO
     ========================================================= */
  var hero3dHost = $('#hero3d');
  var heroCtl = null, heroS = { rot: 0, lift: 0, scale: 1, center: 0, x: 0, tilt: 0 };
  if (hero3dHost) {
    initBottle(hero3dHost, { mode: 'hero', state: heroS, anchor: $('.hero-type'), sizeFrom: isMob() ? 'anchor' : 'host', frac: function () { return isMob() ? .9 : .64; } }).then(function (ctl) { heroCtl = ctl; });
    onIntro(function () {
      if (!G || reduce) return;
      gsap.from('.ht', { yPercent: 110, opacity: 0, duration: 1.4, ease: 'expo.out', stagger: .08 });
      gsap.from('.hero-copy > *, .hero-buy > *, .hero-meta', { y: 30, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .06, delay: .35 });
      gsap.from(heroS, { scale: .6, rot: -2.4, duration: 2, ease: 'expo.out' });
      scramble($('.hero .eyebrow'));
    });
  }
  var heroTL = null;
  function buildHeroTL(rebuild) {
    if (!G || !$('#heroStage')) return;
    if (heroTL) { if (!rebuild) return; heroTL.scrollTrigger && heroTL.scrollTrigger.kill(true); heroTL.kill(); }
    var mob = isMob();
    heroTL = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.hero', start: 'top top', end: mob ? '+=95%' : '+=135%', scrub: reduce ? true : .8, pin: '#heroStage', anticipatePin: 1, invalidateOnRefresh: true } });
    heroTL
      .to('.hero-copy, .hero-buy, .hero-meta, .hero-scroll', { y: -50, opacity: 0, duration: .22 }, 0)
      .to('.ht1', { xPercent: mob ? -18 : -26, duration: .5 }, 0)
      .to('.ht3', { xPercent: mob ? 18 : 26, duration: .5 }, 0)
      .to('.ht2', { scale: 1.25, duration: .5 }, 0)
      .to(heroS, { rot: Math.PI * 1.1, lift: 1, scale: mob ? 1.05 : 1.12, center: 1, duration: .5 }, 0)
      .to('.hero-type', { opacity: .18, duration: .25 }, .45)
      .fromTo('.hero-mask', { opacity: 0, scale: 1.9 }, { opacity: 1, scale: 1, duration: .45, ease: 'power2.inOut' }, .5)
      .to(heroS, { rot: Math.PI * 2, lift: 0, scale: mob ? 1.25 : 1.32, duration: .5 }, .5);
  }
  if (G && $('#heroStage')) buildHeroTL();

  /* =========================================================
     HOME — PINNED STORY (hair cross-section)
     ========================================================= */
  var hair = $('#hairSvg');
  if (hair) {
    var NS = 'http://www.w3.org/2000/svg', C = 300;
    var mk = function (tag, at, par) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); par.appendChild(e); return e; };
    var pol = function (r, a) { a = (a - 90) * Math.PI / 180; return [C + r * Math.cos(a), C + r * Math.sin(a)]; };
    var gS = $('#scales'), gB = $('#bonds'), gM = $('#moist');
    var scales = [], NSC = 22;
    for (var i = 0; i < NSC; i++) scales.push(mk('path', { fill: '#0A0A0A', stroke: '#EDE8DF', 'stroke-width': '2.2', 'stroke-linejoin': 'round' }, gS));
    var bonds = [], rnd = (function (s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })(7);
    for (var b = 0; b < 8; b++) {
      var a = rnd() * 360, r1 = 30 + rnd() * 70, len = 46 + rnd() * 30, ang = rnd() * 180;
      var cx = C + r1 * Math.cos(a), cy = C + r1 * Math.sin(a);
      var g = mk('g', {}, gB);
      bonds.push({ cx: cx, cy: cy, len: len, ang: ang, l1: mk('line', { stroke: '#EDE8DF', 'stroke-width': '3', 'stroke-linecap': 'round' }, g), l2: mk('line', { stroke: '#EDE8DF', 'stroke-width': '3', 'stroke-linecap': 'round' }, g), e1: mk('circle', { r: 6, fill: '#EDE8DF' }, g), e2: mk('circle', { r: 6, fill: '#EDE8DF' }, g) });
    }
    var dots = [];
    for (var d = 0; d < 30; d++) { var da = rnd() * Math.PI * 2, dr = 20 + rnd() * 110; dots.push({ a: da, r: dr, el: mk('circle', { r: 3.4 + rnd() * 2.4, fill: '#EDE8DF', 'fill-opacity': '.85' }, gM) }); }
    var ker = [];
    for (var kk = 0; kk < 36; kk++) { var ka = kk / 36 * 360 + rnd() * 6, kr = 156 + rnd() * 20, kp = pol(kr, ka); ker.push(mk('rect', { x: kp[0] - 3.5, y: kp[1] - 3.5, width: 7, height: 7, fill: '#D4FF3A', transform: 'rotate(' + (ka) + ' ' + kp[0] + ' ' + kp[1] + ')' }, gM)); }
    var sealRing = $('#sealRing'), phT = $('#phText'), num = $('#storyNum'), bar = $('#storyBar'), steps = $$('.st');
    var seg = function (t, a, b) { return clamp((t - a) / (b - a), 0, 1); };
    var ease = function (x) { return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
    var curStep = -1;
    function drawHair(t) {
      var open = t < 1 ? ease(seg(t, 0, 1)) : t < 2 ? 1 - .35 * ease(seg(t, 1, 2)) : .65 * (1 - ease(seg(t, 2, 3)));
      var broken = t < 1 ? ease(seg(t, .2, 1)) : 1 - ease(seg(t, 1, 1.8));
      var bRot = ease(seg(t, 1, 2)) * 38;
      var moist = t < 1 ? 1 - .25 * seg(t, 0, 1) : t < 2 ? .75 - .55 * seg(t, 1, 2) : .2 + .8 * ease(seg(t, 2, 3));
      var leak = t < 2 ? ease(seg(t, 1, 2)) : 1 - ease(seg(t, 2, 3));
      var seal = ease(seg(t, 2.1, 3));
      for (var i = 0; i < NSC; i++) {
        var a0 = i * 360 / NSC, aL = a0 - 12, aT = a0 + 12, o = open * (1 + (i % 3) * .15);
        var p1 = pol(150, aL), p2 = pol(150, aT + o * 4), p3 = pol(174 + o * 40, aT + o * 6), p4 = pol(176 + o * 14, a0 + o * 3), p5 = pol(172, aL);
        scales[i].setAttribute('d', 'M' + p1 + 'L' + p2 + 'L' + p3 + 'Q' + p4 + ' ' + p5 + 'Z');
        scales[i].setAttribute('stroke', seal > .02 ? 'rgb(' + Math.round(lerp(237, 212, seal)) + ',' + Math.round(lerp(232, 255, seal)) + ',' + Math.round(lerp(223, 58, seal)) + ')' : '#EDE8DF');
      }
      bonds.forEach(function (bd) {
        var an = (bd.ang + bRot) * Math.PI / 180, dx = Math.cos(an) * bd.len / 2, dy = Math.sin(an) * bd.len / 2;
        var ex1 = bd.cx - dx, ey1 = bd.cy - dy, ex2 = bd.cx + dx, ey2 = bd.cy + dy, k = 1 - broken * .7;
        bd.l1.setAttribute('x1', ex1); bd.l1.setAttribute('y1', ey1); bd.l1.setAttribute('x2', ex1 + dx * k); bd.l1.setAttribute('y2', ey1 + dy * k);
        bd.l2.setAttribute('x1', ex2); bd.l2.setAttribute('y1', ey2); bd.l2.setAttribute('x2', ex2 - dx * k); bd.l2.setAttribute('y2', ey2 - dy * k);
        bd.e1.setAttribute('cx', ex1); bd.e1.setAttribute('cy', ey1); bd.e2.setAttribute('cx', ex2); bd.e2.setAttribute('cy', ey2);
        var col = broken > .5 ? '#8C8780' : (seal > .3 ? '#D4FF3A' : '#EDE8DF');
        [bd.l1, bd.l2].forEach(function (l) { l.setAttribute('stroke', col); }); bd.e1.setAttribute('fill', col); bd.e2.setAttribute('fill', col);
      });
      dots.forEach(function (dt, i) {
        var vis = clamp(moist * dots.length - i, 0, 1), rr = dt.r + leak * (i % 2 ? 120 : 70) * (1 - vis * .4);
        dt.el.setAttribute('cx', C + Math.cos(dt.a) * rr); dt.el.setAttribute('cy', C + Math.sin(dt.a) * rr);
        dt.el.setAttribute('fill-opacity', (.2 + .7 * vis).toFixed(2));
      });
      ker.forEach(function (k, i) { k.setAttribute('opacity', clamp(seal * 1.4 - (i % 6) * .08, 0, 1).toFixed(2)); });
      sealRing.setAttribute('stroke-dashoffset', (1344 * (1 - seal)).toFixed(1));
      var ph = t < 1 ? lerp(5, 9.5, seg(t, 0, 1)) : t < 2 ? lerp(9.5, 7.4, seg(t, 1, 2)) : lerp(7.4, 5.2, seg(t, 2, 3));
      phT.textContent = 'pH ' + ph.toFixed(1);
      var st = clamp(Math.floor(t + .5), 0, 3);
      if (st !== curStep) {
        curStep = st; steps.forEach(function (s, k) { s.classList.toggle('is-on', k === st); });
        num.textContent = '0' + (st + 1);
      }
    }
    drawHair(0);
    if (G) {
      var hs = { t: 0, target: 0 };
      ScrollTrigger.create({ trigger: '.story', start: 'top top', end: isMob() ? '+=240%' : '+=300%', pin: '.story-pin', anticipatePin: 1,
        onUpdate: function (s) { hs.target = s.progress * 3; bar.style.transform = 'scaleX(' + s.progress + ')'; } });
      gsap.ticker.add(function () { if (Math.abs(hs.t - hs.target) > .0005) { hs.t = reduce ? hs.target : lerp(hs.t, hs.target, .12); drawHair(hs.t); } });
    } else steps.forEach(function (s) { s.classList.add('is-on'); s.style.position = 'relative'; });
  }

  /* =========================================================
     HOME — HORIZONTAL PROTOCOL
     ========================================================= */
  var ptrack = $('#protoTrack');
  if (ptrack && G) {
    var pdist = function () { return Math.max(0, ptrack.scrollWidth - window.innerWidth); };
    gsap.to(ptrack, { x: function () { return -pdist(); }, ease: 'none',
      scrollTrigger: { trigger: '.proto', start: 'top top', end: function () { return '+=' + pdist(); }, pin: '.proto-pin', scrub: reduce ? true : .6, anticipatePin: 1, invalidateOnRefresh: true } });
    $$('.pc-n', ptrack).forEach(function (n) {
      gsap.fromTo(n, { yPercent: 20 }, { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.proto', start: 'top top', end: function () { return '+=' + pdist(); }, scrub: true } });
    });
  } else if (ptrack) { ptrack.parentNode.style.overflowX = 'auto'; }

  /* =========================================================
     BEFORE / AFTER
     ========================================================= */
  $$('.ba-slider').forEach(function (s) {
    var r = $('.ba-range', s);
    s.setAttribute('data-cursor', 'Drag');
    var set = function (v) { s.style.setProperty('--pos', v + '%'); };
    r.addEventListener('input', function () { set(r.value); });
    if (G && !reduce) {
      var o = { v: 50 };
      ScrollTrigger.create({ trigger: s, start: 'top 70%', once: true, onEnter: function () {
        gsap.timeline().to(o, { v: 22, duration: .9, ease: 'power2.inOut', onUpdate: function () { set(o.v); r.value = o.v; } })
          .to(o, { v: 74, duration: 1.1, ease: 'power2.inOut', onUpdate: function () { set(o.v); r.value = o.v; } })
          .to(o, { v: 50, duration: .8, ease: 'power2.out', onUpdate: function () { set(o.v); r.value = o.v; } });
      } });
    }
  });

  /* =========================================================
     CALCULATOR
     ========================================================= */
  var cWeek = $('#cWeek');
  if (cWeek) {
    var cFee = $('#cFee');
    var paint = function (el) { el.style.setProperty('--p', ((el.value - el.min) / (el.max - el.min) * 100) + '%'); };
    var lastPack = '';
    var calc = function () {
      var w = +cWeek.value, fee = +cFee.value;
      var tx = Math.round(w * 52 / 12), bottles = Math.max(1, Math.ceil(tx / 40));
      var pack = bottles <= 1 ? 'single' : bottles === 2 ? 'duo' : bottles === 3 ? 'artist' : 'salon';
      var packQty = pack === 'salon' ? Math.ceil(bottles / 6) : 1;
      var ppb = P[pack].price / P[pack].units, cpt = ppb / 40;
      var profit = Math.max(0, tx * (fee - cpt));
      $('#cWeekOut').textContent = w; $('#cFeeOut').textContent = '£' + fee;
      $('#cTx').textContent = tx; $('#cBottles').textContent = bottles; $('#cCost').textContent = '£' + cpt.toFixed(2);
      var pf = $('#cProfit'), target = Math.round(profit);
      if (G && !reduce) { var o = { v: +(pf.getAttribute('data-v') || 0) }; gsap.to(o, { v: target, duration: .6, ease: 'power3.out', overwrite: true, onUpdate: function () { pf.textContent = '£' + Math.round(o.v).toLocaleString('en-GB'); } }); }
      else pf.textContent = '£' + target.toLocaleString('en-GB');
      pf.setAttribute('data-v', target);
      $('#cPack').textContent = (packQty > 1 ? packQty + ' × ' : '') + P[pack].short;
      $('#cPackMeta').textContent = P[pack].units * packQty + ' × 10 ml · ' + gbp(P[pack].price * packQty) + ' · ' + gbp(ppb) + '/bottle';
      var btn = $('#cAdd'); btn.setAttribute('data-add', pack); btn.setAttribute('data-qty', packQty);
      $('.btn-t', btn).textContent = 'Add ' + P[pack].short + ' — ' + gbp(P[pack].price * packQty);
      if (pack !== lastPack && lastPack && G && !reduce) gsap.fromTo('#cPack', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .5, ease: 'expo.out' });
      lastPack = pack;
      paint(cWeek); paint(cFee);
    };
    cWeek.addEventListener('input', calc); cFee.addEventListener('input', calc); calc();
  }

  /* =========================================================
     ACCORDIONS + FORMS
     ========================================================= */
  $$('.acc-t').forEach(function (b) {
    b.addEventListener('click', function () {
      var open = b.getAttribute('aria-expanded') === 'true';
      var grp = b.closest('.acc');
      if (grp && !grp.hasAttribute('data-multi')) $$('.acc-t', grp).forEach(function (o) { o.setAttribute('aria-expanded', 'false'); });
      b.setAttribute('aria-expanded', open ? 'false' : 'true');
      if (G) setTimeout(function () { ScrollTrigger.refresh(); }, 520);
    });
  });
  $$('form[data-demo]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = $$('[required]', f).filter(function (i) { var ok = i.type === 'checkbox' ? i.checked : (i.type === 'email' ? /.+@.+\..+/.test(i.value) : i.value.trim()); i.classList.toggle('err', !ok); return !ok; });
      var msg = $('.form-msg', f);
      if (bad.length) { msg.textContent = 'Please complete the highlighted fields.'; bad[0].focus(); return; }
      msg.textContent = f.getAttribute('data-demo'); msg.classList.add('ok'); f.reset();
    });
  });

  /* =========================================================
     CART
     ========================================================= */
  function load() { try { var c = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(c) ? c.filter(function (l) { return P[l.id] && l.qty > 0; }) : []; } catch (e) { return []; } }
  var cart = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} }
  function find(id) { for (var i = 0; i < cart.length; i++) if (cart[i].id === id) return cart[i]; return null; }
  function count() { return cart.reduce(function (a, l) { return a + l.qty; }, 0); }
  function subtotal() { return cart.reduce(function (a, l) { return a + P[l.id].price * l.qty; }, 0); }
  function savings() { return cart.reduce(function (a, l) { var p = P[l.id]; return a + (p.units ? (p.units * UNIT - p.price) * l.qty : 0); }, 0); }
  function bottles() { return cart.reduce(function (a, l) { return a + (P[l.id].units || 0) * l.qty; }, 0); }
  function add(id, qty) { qty = qty || 1; var l = find(id); if (l) l.qty = Math.min(99, l.qty + qty); else cart.push({ id: id, qty: qty }); commit(); }
  function setQty(id, q) { var l = find(id); if (!l) return; l.qty = clamp(q, 0, 99); if (!l.qty) cart = cart.filter(function (x) { return x.id !== id; }); commit(); }
  var lastRemoved = null;
  function remove(id) {
    var idx = cart.findIndex(function (x) { return x.id === id; }); if (idx < 0) return;
    lastRemoved = { line: cart[idx], idx: idx };
    var row = $('.lines li[data-id="' + id + '"]');
    var doIt = function () { cart.splice(idx, 1); commit(); toast(P[id].short + ' removed', 'Undo', function () { if (!lastRemoved) return; cart.splice(Math.min(lastRemoved.idx, cart.length), 0, lastRemoved.line); lastRemoved = null; commit(); }); };
    if (row && G && !reduce) gsap.to(row, { x: 40, opacity: 0, height: 0, paddingTop: 0, paddingBottom: 0, duration: .45, ease: 'power3.in', onComplete: doIt });
    else doIt();
  }
  function commit() { save(); render(); }
  function upgradeTarget() {
    var b = bottles(); if (!b) return null;
    var serum = cart.filter(function (l) { return P[l.id].units; });
    var cost = serum.reduce(function (a, l) { return a + P[l.id].price * l.qty; }, 0);
    var ids = ['artist', 'salon'];
    for (var i = 0; i < ids.length; i++) {
      var p = P[ids[i]];
      if (p.units < b) continue;
      if (serum.length === 1 && serum[0].id === p.id && serum[0].qty === 1) continue;
      return { p: p, extra: p.price - cost, more: p.units - b, save: p.units * UNIT - p.price };
    }
    return null;
  }
  var toastEl = $('#toast'), toastT;
  function toast(msg, action, cb) {
    if (!toastEl) return;
    toastEl.innerHTML = '<span>' + msg + '</span>' + (action ? '<button type="button">' + action + '</button>' : '');
    if (action) $('button', toastEl).addEventListener('click', function () { cb(); toastEl.classList.remove('show'); });
    toastEl.classList.add('show'); clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('show'); }, action ? 5000 : 3000);
  }
  var cartEl = $('#cart'), cbody = $('[data-cart-body]'), cfoot = $('[data-cart-foot]');
  var noteOpen = false;
  function render() {
    var n = count(), sub = subtotal();
    $$('[data-cart-count]').forEach(function (el) { el.textContent = n; });
    $$('[data-cart-n]').forEach(function (el) { el.textContent = '(' + n + ')'; });
    $$('[data-cart-open]').forEach(function (b) { b.setAttribute('aria-label', 'Open bag, ' + n + ' item' + (n === 1 ? '' : 's')); });
    var left = Math.max(0, FREE - sub), pct = clamp(sub / FREE * 100, 0, 100);
    var sm = $('[data-ship-msg]'), sb = $('[data-ship-bar]');
    if (sm) sm.innerHTML = !n ? 'Free UK shipping on orders over <b>£75</b>' : left > 0 ? 'You\'re <b>' + gbp(left) + '</b> away from free UK shipping' : '<b>Free UK shipping unlocked</b> — dispatched within 24h';
    if (sb) sb.style.width = pct + '%';
    updateFsHint();
    if (!cbody) return;
    if (!n) {
      cbody.innerHTML = '<div class="empty"><div class="e-art">' + bottle() + '</div><h3>Your bag<br>is empty.</h3><p>40+ treatments per bottle. Most artists start with the Artist Pack.</p>' +
        '<button class="btn btn-lime" type="button" data-add="artist"><span class="btn-t">Add Artist Pack — £78</span></button><a class="u-link mono" href="' + (isPDP ? '../index.html#packs' : '#packs') + '" data-cart-close>Compare packs</a></div>';
      cfoot.innerHTML = '';
      return;
    }
    var up = upgradeTarget();
    var html = '<ul class="lines">' + cart.map(function (l) {
      var p = P[l.id], full = p.units ? p.units * UNIT * l.qty : 0;
      return '<li data-id="' + p.id + '"><div class="line-img">' + (p.units ? packArt(Math.min(p.units, 3)) : itemArt(p)) + '</div>' +
        '<div class="line-info"><b>' + (p.units ? p.short : p.name) + (p.concept ? '<span class="ph">concept</span>' : '') + '</b><span class="mono">' + (p.units ? 'Recovery Serum · ' : '') + p.variant + '</span>' +
        (p.units > 1 ? '<span class="line-save">Save ' + gbp((p.units * UNIT - p.price) * l.qty) + ' · ' + gbp(p.price / p.units) + '/bottle</span>' : '') +
        '<div class="qty"><button type="button" data-dec="' + p.id + '" aria-label="Decrease quantity">−</button><span aria-live="polite">' + l.qty + '</span><button type="button" data-inc="' + p.id + '" aria-label="Increase quantity">+</button></div></div>' +
        '<div class="line-r"><div style="text-align:right">' + (p.units > 1 ? '<s>' + gbp(full) + '</s><br>' : '') + '<b>' + gbp(p.price * l.qty) + '</b></div><button type="button" class="rm" data-rm="' + p.id + '">Remove</button></div></li>';
    }).join('') + '</ul>';
    if (up) html += '<div class="upg"><div class="upg-art">' + packArt(Math.min(3, up.p.units)) + '</div><div><b>Upgrade to ' + up.p.short + ' — save ' + gbp(up.save) + '</b><p>' +
      (up.extra > 0 ? (up.more ? '+' + up.more + ' bottle' + (up.more > 1 ? 's' : '') + ' for just ' + gbp(up.extra) + ' more' : 'Same bottles, ' + gbp(up.extra) + ' more') : 'Same ' + bottles() + ' bottles — pay ' + gbp(-up.extra) + ' less') +
      ' · ' + gbp(up.p.price / up.p.units) + '/bottle</p><button class="btn btn-lime" type="button" data-upgrade="' + up.p.id + '"><span class="btn-t">Upgrade in one click</span></button></div></div>';
    var ups = ['salon', 'cards', 'spoolie'].filter(function (id) { return !find(id) && !(up && up.p.id === id); });
    if (ups.length) html += '<div class="upsell"><div class="upsell-h"><span class="mono">Complete your kit</span><div class="upsell-nav"><button type="button" data-us="-1" aria-label="Previous">←</button><button type="button" data-us="1" aria-label="Next">→</button></div></div><div class="upsell-track">' +
      ups.map(function (id) { var p = P[id]; return '<div class="uc"><div class="uc-img">' + (p.units ? packArt(3) : itemArt(p)) + '</div><div><b>' + (p.units ? p.short + ' (6×)' : p.name) + (p.concept ? '<span class="ph">concept</span>' : '') + '</b><span class="mono">' + gbp(p.price) + (p.units ? ' · ' + gbp(p.price / p.units) + '/bottle' : ' · ' + p.variant) + '</span><button type="button" data-add="' + id + '" data-nofly="1">+ Add</button></div></div>'; }).join('') + '</div></div>';
    var note = ''; try { note = localStorage.getItem(NOTE_KEY) || ''; } catch (e) {}
    html += '<button type="button" class="note-t" aria-expanded="' + noteOpen + '" data-note-t>' + (noteOpen ? '− Hide order note' : '+ Add an order note') + '</button><div class="note-box' + (noteOpen ? ' open' : '') + '"><label class="sr" for="orderNote">Order note</label><textarea id="orderNote" placeholder="Salon delivery hours, invoice details…">' + note.replace(/</g, '&lt;') + '</textarea></div>';
    cbody.innerHTML = html;
    var sv = savings();
    cfoot.innerHTML = (sv ? '<div class="tot-save"><span>Pack savings</span><b>−' + gbp(sv) + '</b></div>' : '') +
      '<div class="tot"><span>Subtotal</span><b>' + gbp(sub) + '</b></div><p class="tot-note">' + (left > 0 ? 'Shipping calculated at checkout · free over £75' : 'Free UK tracked shipping included') + '</p>' +
      '<button class="btn btn-lime" type="button" data-checkout><span class="btn-t">Secure checkout — ' + gbp(sub) + '</span><span class="btn-ico" aria-hidden="true">→</span></button>' +
      '<div class="cart-trust"><span>🔒 SSL secure</span><span>Dispatched in 24h</span><span>30-day guarantee</span></div><div class="cart-pay">' + payIcons() + '</div>';
  }
  var lastFocus = null;
  function openCart() {
    if (!cartEl || body.classList.contains('cart-open')) return;
    lastFocus = document.activeElement;
    body.classList.add('cart-open'); cartEl.setAttribute('aria-hidden', 'false'); lockScroll(true);
    $$('[data-cart-open]').forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
    if (G) {
      gsap.fromTo(cartEl, { xPercent: 102 }, { xPercent: 0, duration: reduce ? .01 : .85, ease: 'expo.out' });
      if (!reduce) gsap.from($$('.lines li, .upg, .upsell, .empty > *', cartEl), { x: 40, opacity: 0, duration: .8, ease: 'expo.out', stagger: .05, delay: .15, clearProps: 'all' });
    }
    setTimeout(function () { var c = $('.cart-x', cartEl); c && c.focus(); }, 80);
  }
  function closeCart() {
    if (!body.classList.contains('cart-open')) return;
    var done = function () { body.classList.remove('cart-open'); cartEl.setAttribute('aria-hidden', 'true'); lockScroll(false); };
    $$('[data-cart-open]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    if (G) gsap.to(cartEl, { xPercent: 102, duration: reduce ? .01 : .55, ease: 'power3.in', onComplete: done }); else done();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  if (cartEl && G) gsap.set(cartEl, { xPercent: 102, x: 0 });
  function fly(from) {
    var target = $('.cart-count');
    if (!G || reduce || !from || !target) return Promise.resolve();
    var a = from.getBoundingClientRect(), b = target.getBoundingClientRect();
    var d = document.createElement('div'); d.className = 'fly'; d.textContent = '+1'; body.appendChild(d);
    var sx = a.left + a.width / 2 - 15, sy = a.top + a.height / 2 - 15, ex = b.left + b.width / 2 - 15, ey = b.top + b.height / 2 - 15;
    gsap.set(d, { x: sx, y: sy, scale: .4 });
    return new Promise(function (res) {
      gsap.timeline({ onComplete: function () { d.remove(); res(); } })
        .to(d, { scale: 1.2, duration: .18, ease: 'back.out(3)' })
        .to(d, { x: ex, duration: .7, ease: 'power1.inOut' }, .1)
        .to(d, { y: Math.min(sy, ey) - 120, duration: .32, ease: 'power2.out' }, .1)
        .to(d, { y: ey, duration: .38, ease: 'power2.in' }, .42)
        .to(d, { scale: .5, duration: .2 }, .6);
    });
  }
  function bump() { $$('.cart-count').forEach(function (c) { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }); }
  function addFlow(id, qty, src, noFly) {
    add(id, qty);
    if (noFly) { bump(); toast(P[id].short + ' added'); return; }
    fly(src).then(function () { bump(); setTimeout(openCart, 120); });
  }
  document.addEventListener('click', function (e) {
    var t = e.target;
    var a = t.closest('[data-add]');
    if (a) { e.preventDefault(); addFlow(a.getAttribute('data-add'), +(a.getAttribute('data-qty') || 1), a, a.hasAttribute('data-nofly') || body.classList.contains('cart-open')); return; }
    if (t.closest('[data-cart-open]')) { openCart(); return; }
    if (t.closest('[data-cart-close]')) { closeCart(); return; }
    var x;
    if ((x = t.closest('[data-inc]'))) { var l = find(x.getAttribute('data-inc')); setQty(l.id, l.qty + 1); return; }
    if ((x = t.closest('[data-dec]'))) { var l2 = find(x.getAttribute('data-dec')); if (l2.qty <= 1) remove(l2.id); else setQty(l2.id, l2.qty - 1); return; }
    if ((x = t.closest('[data-rm]'))) { remove(x.getAttribute('data-rm')); return; }
    if ((x = t.closest('[data-upgrade]'))) {
      var id = x.getAttribute('data-upgrade'), sv = P[id].units * UNIT - P[id].price;
      cart = cart.filter(function (l) { return !P[l.id].units; }); cart.unshift({ id: id, qty: 1 }); commit();
      toast('Upgraded to ' + P[id].short + ' — saving ' + gbp(sv)); bump(); return;
    }
    if ((x = t.closest('[data-us]'))) { var tr = $('.upsell-track'); if (tr) tr.scrollBy({ left: +x.getAttribute('data-us') * tr.clientWidth * .8, behavior: 'smooth' }); return; }
    if (t.closest('[data-note-t]')) { noteOpen = !noteOpen; render(); if (noteOpen) { var ta = $('#orderNote'); ta && ta.focus(); } return; }
    if (t.closest('[data-checkout]')) { toast('Demo store — checkout is disabled. No payment taken.'); return; }
  });
  document.addEventListener('input', function (e) { if (e.target.id === 'orderNote') { try { localStorage.setItem(NOTE_KEY, e.target.value); } catch (er) {} } });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (body.classList.contains('cart-open')) closeCart(); closeMenu(); closeModal(); }
    if (e.key === 'Tab' && body.classList.contains('cart-open')) {
      var f = $$('button:not([disabled]),a[href],input,textarea,select', cartEl).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  window.addEventListener('storage', function (e) { if (e.key === KEY) { cart = load(); render(); } });

  /* =========================================================
     STICKY BUY BAR (home)
     ========================================================= */
  var bb = $('#buybar');
  if (bb) {
    var bbAdd = $('#bbAdd'), bbSel = $('#bbPack');
    bbAdd.addEventListener('click', function () { addFlow(bbSel.value, 1, bbAdd); });
    var bbOn = false;
    var bbCheck = function () {
      var h = $('.hero'), pk = $('#packs'), ft = $('#footer'), tr = $('#trade');
      var past = h.getBoundingClientRect().bottom < 0 || (h.parentNode.classList.contains('pin-spacer') && h.parentNode.getBoundingClientRect().bottom < 0);
      var vis = function (el) { if (!el) return false; var r = el.getBoundingClientRect(); return r.top < innerHeight * .75 && r.bottom > innerHeight * .25; };
      var pinned = function (el) { if (!el) return false; var r = el.getBoundingClientRect(); return r.top < 2 && r.bottom > innerHeight - 2; };
      var on = past && !vis(pk) && !vis(ft) && !vis(tr) && !pinned($('#story')) && !pinned($('#protocol'));
      if (on !== bbOn) {
        bbOn = on; bb.classList.toggle('on', on); bb.setAttribute('aria-hidden', on ? 'false' : 'true');
        $$('button,select', bb).forEach(function (x) { x.tabIndex = on ? 0 : -1; });
        body.classList.toggle('bb-on', on); root.style.setProperty('--bbh', on ? bb.offsetHeight + 'px' : '0px');
      }
    };
    window.addEventListener('scroll', bbCheck, { passive: true }); bbCheck();
  }

  /* =========================================================
     EXIT INTENT (desktop, once per session)
     ========================================================= */
  var modal = $('#exitModal'), modalPrev = null;
  function openModal() {
    if (!modal || modal.classList.contains('open')) return;
    modalPrev = document.activeElement;
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); lockScroll(true);
    try { sessionStorage.setItem('arc_v3_exit', '1'); } catch (e) {}
    setTimeout(function () { var i = $('input', modal); i && i.focus(); }, 120);
  }
  function closeModal() {
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); lockScroll(false);
    if (modalPrev && modalPrev.focus) modalPrev.focus();
  }
  if (modal) {
    $$('[data-modal-close]', modal).forEach(function (b) { b.addEventListener('click', closeModal); });
    var mf = $('form[data-code]', modal);
    mf.addEventListener('submit', function (e) {
      e.preventDefault(); var i = $('input', mf);
      if (!/.+@.+\..+/.test(i.value)) { i.classList.add('err'); i.focus(); $('.modal-code', modal).textContent = 'Please enter a valid work email.'; return; }
      $('.modal-code', modal).innerHTML = 'Your code: <b>ARCTRADE10</b> <span class="ph">placeholder</span>';
      mf.style.display = 'none';
    });
    var seen = false; try { seen = sessionStorage.getItem('arc_v3_exit') === '1'; } catch (e) {}
    if (/[?&]exit=1/.test(location.search)) setTimeout(openModal, 2200);
    else if (!seen && fine && innerWidth > 900) {
      var armed = false; setTimeout(function () { armed = true; }, 7000);
      document.addEventListener('mouseout', function (e) {
        if (!armed || seen || e.relatedTarget || e.clientY > 8 || body.classList.contains('cart-open')) return;
        seen = true; openModal();
      });
    }
    modal.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var f = $$('button,input,a[href]', modal).filter(function (x) { return x.offsetParent !== null; });
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });
  }

  /* =========================================================
     PDP
     ========================================================= */
  function selPack() { var r = $('input[name="pack"]:checked'); return r ? r.value : 'artist'; }
  var pq = 1;
  function updateFsHint() {
    var h = $('.fs-hint'); if (!h) return;
    var sp = selPack(), add = P[sp].price * pq, tot = subtotal() + add, left = Math.max(0, FREE - tot);
    $('p', h).innerHTML = left > 0 ? 'Add this and you\'re <b>' + gbp(left) + '</b> from free UK shipping' : 'This order ships <b>free</b> — UK tracked, dispatched in 24h';
    h.style.setProperty('--fs', clamp(tot / FREE * 100, 4, 100) + '%');
  }
  if (isPDP) {
    var host3 = $('#pdp3d');
    if (host3) initBottle(host3, { mode: 'pdp', frac: function () { return .78; }, shadowOpacity: .95 });
    // gallery
    var views = $$('.gal-view'), thumbs = $$('.thumbs button'), gi = 0;
    var show = function (i) {
      gi = (i + views.length) % views.length;
      views.forEach(function (v, k) { v.classList.toggle('on', k === gi); v.setAttribute('aria-hidden', k === gi ? 'false' : 'true'); });
      thumbs.forEach(function (t, k) { t.setAttribute('aria-selected', k === gi ? 'true' : 'false'); t.tabIndex = k === gi ? 0 : -1; });
      if (G && !reduce && views[gi].querySelector('img')) gsap.fromTo(views[gi].querySelector('img'), { scale: 1.12 }, { scale: 1, duration: 1.2, ease: 'expo.out' });
    };
    thumbs.forEach(function (t, k) {
      t.addEventListener('click', function () { show(k); });
      t.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { show(gi + 1); thumbs[gi].focus(); } if (e.key === 'ArrowLeft') { show(gi - 1); thumbs[gi].focus(); } });
    });
    $$('[data-g]').forEach(function (b) { b.addEventListener('click', function () { show(gi + +b.getAttribute('data-g')); }); });
    // packs
    var atc = $('#atc'), sSel = $('#saPack'), qo = $('#qOut');
    var syncPack = function (id) {
      $$('input[name="pack"]').forEach(function (i) { i.checked = i.value === id; });
      if (sSel) sSel.value = id;
      var p = P[id];
      $$('[data-atc-label]').forEach(function (el) { el.textContent = 'Add to bag — ' + gbp(p.price * pq); });
      var pp = $('#saPrice'); if (pp) pp.textContent = gbp(p.price * pq);
      updateFsHint();
    };
    $$('input[name="pack"]').forEach(function (i) { i.addEventListener('change', function () { syncPack(i.value); }); });
    if (sSel) sSel.addEventListener('change', function () { syncPack(sSel.value); });
    $$('[data-q]').forEach(function (b) { b.addEventListener('click', function () { pq = clamp(pq + +b.getAttribute('data-q'), 1, 20); qo.textContent = pq; syncPack(selPack()); }); });
    if (atc) atc.addEventListener('click', function () { addFlow(selPack(), pq, atc); });
    var saBtn = $('#saAdd'); if (saBtn) saBtn.addEventListener('click', function () { addFlow(sSel.value, pq, saBtn); });
    syncPack(selPack());
    // dispatch countdown + delivery estimate
    var dEl = $('#dispatchTxt'), arr = $('#arriveTxt');
    var fmtD = function (d) { return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); };
    var addBiz = function (d, n) { d = new Date(d); while (n > 0) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) n--; } return d; };
    var upd = function () {
      var now = new Date(), cut = new Date(now); cut.setHours(14, 0, 0, 0);
      var biz = now.getDay() % 6 !== 0, disp;
      if (biz && now < cut) { var ms = cut - now, h = Math.floor(ms / 36e5), m = Math.floor(ms % 36e5 / 6e4); dEl.innerHTML = 'Order within <b>' + h + 'h ' + m + 'm</b> for dispatch <b>today</b>'; disp = now; }
      else { disp = addBiz(now, 1); dEl.innerHTML = 'Usually dispatched within 24h — next dispatch <b>' + fmtD(disp) + '</b>'; }
      arr.innerHTML = 'Estimated UK delivery <b>' + fmtD(addBiz(disp, 1)) + ' – ' + fmtD(addBiz(disp, 2)) + '</b>';
    };
    if (dEl && arr) { upd(); setInterval(upd, 30000); }
    // sticky ATC
    var sa = $('#stickyAtc'), buyBox = $('#buyBox'), ft2 = $('#footer');
    if (sa && buyBox) {
      var saOn = false;
      var chk = function () {
        var r = buyBox.getBoundingClientRect(), fr = ft2 ? ft2.getBoundingClientRect() : { top: 1e9 };
        var on = r.bottom < 80 && fr.top > innerHeight;
        if (on !== saOn) { saOn = on; sa.classList.toggle('on', on); sa.setAttribute('aria-hidden', on ? 'false' : 'true'); $$('button,select', sa).forEach(function (x) { x.tabIndex = on ? 0 : -1; }); body.classList.toggle('bb-on', on); }
      };
      window.addEventListener('scroll', chk, { passive: true }); chk();
    }
    // FBT bundle
    var fbt = $('#fbt');
    if (fbt) {
      var boxes = $$('input[type="checkbox"]', fbt);
      var fu = function () {
        var ids = boxes.filter(function (b) { return b.checked; }).map(function (b) { return b.value; });
        var tot = ids.reduce(function (a, id) { return a + P[id].price; }, 0);
        $('#fbtTot').textContent = gbp(tot); $('#fbtBtn .btn-t').textContent = 'Add ' + ids.length + ' item' + (ids.length === 1 ? '' : 's') + ' to bag';
        $('#fbtBtn').disabled = !ids.length;
      };
      boxes.forEach(function (b) { b.addEventListener('change', fu); }); fu();
      $('#fbtBtn').addEventListener('click', function () {
        var ids = boxes.filter(function (b) { return b.checked; }).map(function (b) { return b.value; });
        ids.forEach(function (id, i) { if (i < ids.length - 1) add(id, 1); });
        addFlow(ids[ids.length - 1], 1, $('#fbtBtn'));
      });
    }
  }

  render();

  /* =========================================================
     CRO NOTES (?notes=1)
     ========================================================= */
  if (/[?&]notes=1/.test(location.search)) {
    var NOTES = isPDP ? [
      ['.gal', '3D product you can spin', 'Drag-to-rotate 3D bottle answers "what do I actually get?" — higher product confidence than flat packshots.'],
      ['.buy h1', 'Rating next to the title', 'Social proof sits at the decision point, not buried at the bottom of the page.'],
      ['.bullets', 'Scannable benefit bullets', 'Four outcome-led bullets for skimmers; the detail lives in accordions below.'],
      ['.opts', 'Pack anchoring', 'Strikethrough single-bottle equivalent, per-bottle price and savings badges; Artist Pack pre-selected as "Most popular".'],
      ['.atc-row', 'Price inside the CTA', 'The button updates with pack × qty so there are no surprises at checkout.'],
      ['.dispatch', 'Urgency that is true', 'Live dispatch cut-off countdown and a computed delivery date reduce "when will it arrive?" drop-off.'],
      ['.fs-hint', 'Free-shipping nudge', 'Shows how far this selection is from £75 to lift AOV towards packs.'],
      ['.mini-guar', 'Risk reversal at the button', 'Guarantee + payment icons right under ATC answer the last-second objection.'],
      ['#reviews', 'Photo reviews + distribution', 'Bars show honest distribution (incl. 4★) which increases trust vs. all-5★.'],
      ['#fbt', 'Frequently bought together', 'Concept add-ons raise basket value with one click; each item can be un-ticked.'],
      ['#faq', 'Objection-handling FAQ', 'Answers the top pre-purchase questions (lift drop, lash use, pro-only).']
    ] : [
      ['.hero-copy', 'Artist-first value prop', 'Headline names the buyer (artists) and the gap (aftercare) in under 10 words; lede explains when it is used.'],
      ['.hero-buy', 'Price-in-button CTA + rating', 'Primary CTA carries the price; ★4.9 sits next to it; secondary CTA serves researchers.'],
      ['.chips', 'Objection chips above the fold', 'Pro-only, free shipping threshold, 24h dispatch and vegan answered before the first scroll.'],
      ['.stats', 'Early social proof', 'Artist count, rating and cost-per-treatment numbers immediately after the hero.'],
      ['.ugc', 'UGC review cards', 'Photo-led artist quotes feel native to Instagram-era buyers.'],
      ['.pas', 'Problem → agitation → solution', 'Explains the chemistry so ARC. reads as a necessary step, not a nice-to-have.'],
      ['.cmp-table', 'Comparison vs. alternatives', 'Positions against doing nothing and generic brow oil — the two real competitors.'],
      ['.calc-r', 'Profit calculator', 'Reframes a £29 cost into monthly profit and recommends the right pack with one click.'],
      ['.pk-hot', 'Anchored pack pricing', 'Strikethrough, per-bottle price and savings; the Artist Pack is visually elevated as the default.'],
      ['.seal', 'Risk reversal', 'Love-it-or-replace guarantee, secure checkout and payment icons near the price.'],
      ['.trade-form', 'Trade capture + exit intent', 'Pro-only lead form; desktop exit-intent offers 10% off a first trade order once per session.'],
      ['.cart-btn', 'Upsell-ready side cart', 'Free-shipping bar, one-click pack upgrade and add-on carousel lift AOV without leaving the page.']
    ];
    var panel = document.createElement('aside'); panel.className = 'notes-panel'; panel.setAttribute('aria-label', 'CRO notes');
    panel.innerHTML = '<header><b>CRO notes</b><button type="button" data-notes-min>Hide</button></header><ol>' + NOTES.map(function (n, i) { return '<li data-ni="' + i + '"><span>' + (i + 1) + '</span><div><b>' + n[1] + '</b><p>' + n[2] + '</p></div></li>'; }).join('') + '</ol>';
    body.appendChild(panel);
    NOTES.forEach(function (n, i) {
      var el = $(n[0]); if (!el) return;
      if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
      var pin = document.createElement('button'); pin.type = 'button'; pin.className = 'note-pin'; pin.textContent = i + 1; pin.setAttribute('aria-label', 'CRO note ' + (i + 1) + ': ' + n[1]);
      if (n[0] === '.cart-btn') { pin.style.top = '-14px'; pin.style.right = '-14px'; pin.style.width = pin.style.height = '26px'; }
      pin.addEventListener('click', function (e) {
        e.stopPropagation(); panel.classList.remove('min');
        var li = $('li[data-ni="' + i + '"]', panel); li.scrollIntoView({ block: 'nearest' }); li.classList.add('flash'); setTimeout(function () { li.classList.remove('flash'); }, 1400);
      });
      el.appendChild(pin);
    });
    panel.addEventListener('click', function (e) {
      if (e.target.closest('[data-notes-min]')) { panel.classList.toggle('min'); e.target.textContent = panel.classList.contains('min') ? 'Show' : 'Hide'; return; }
      var li = e.target.closest('li'); if (!li) return;
      var el = $(NOTES[+li.getAttribute('data-ni')][0]); goTo(el);
    });
  }

  if (G) window.addEventListener('load', function () { fitHero(); ScrollTrigger.refresh(); });
})();
