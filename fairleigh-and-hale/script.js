/* Fairleigh & Hale — one long rally down a grass court */
(function () {
  'use strict';

  var hasGSAP = typeof window.gsap !== 'undefined';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var motion = hasGSAP && !reduce;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var isSmall = function () { return window.innerWidth < 700; };

  if (hasGSAP && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  /* =========================================================
     CATALOGUE
     ========================================================= */
  var P = {
    'polo-ladies': { name: "The Ladies' Club Polo", cloth: 'Egyptian cotton piqué, Giza 45', fit: 'Close through the waist; short placket, three mother-of-pearl buttons.', price: 145, cut: 'assets/cut/polo-ladies.webp', model: 'assets/whites-polo-her.jpg', flag: 'New this season' },
    'polo-gents': { name: "The Gentlemen's Tipped Polo", cloth: 'Sea Island cotton piqué', fit: 'Regular through the body; twin-tipped collar in ivy and aubergine.', price: 165, model: 'assets/whites-polo-him.jpg', slot: 'Tipped polo, ghost-mannequin cut-out', fp: '50% 34%' },
    'cricket': { name: 'The Cricket-Knit Jumper', cloth: 'Cabled merino, twelve-gauge', fit: 'Relaxed, dropped shoulder; V-neck tipped in ivory.', price: 395, cut: 'assets/cut/cricket-navy.webp', model: 'assets/whites-cricket.jpg', flag: 'Hand-framed' },
    'skirt-ivy': { name: 'The Knife-Pleat Court Skirt', cloth: 'Wool tropical, in ivy', fit: 'Sits on the natural waist; sixteen knife pleats, 46 cm.', price: 225, cut: 'assets/cut/skirt-ivy.webp', model: 'assets/whites-skirt.jpg' },
    'skirt-white': { name: 'The White Box-Pleat Skirt', cloth: 'Cotton gabardine', fit: 'Mid-thigh, with pressed box pleats that hold their line.', price: 235, model: 'assets/pleats.jpg', slot: 'White box-pleat skirt, flat cut-out', fp: '45% 30%' },
    'blazer': { name: 'The Pavilion Blazer', cloth: 'Ivory barathea, piped in aubergine', fit: 'Soft shoulder, single-breasted, patch pockets.', price: 850, slot: 'Pavilion Blazer, ghost-mannequin cut-out', modelSlot: 'Blazer and boater on a clipped lawn' },
    'cardigan': { name: 'The Cashmere Cardigan', cloth: 'Two-ply Scottish cashmere', fit: 'Worn over the shoulders, or buttoned for the walk home.', price: 495, cut: 'assets/cut/cardigan-folded.webp', model: 'assets/atelier-cable.jpg' },
    'visor': { name: 'The Court Visor', cloth: 'Cotton twill, leather sweatband', fit: 'One size, with a brass buckle at the back.', price: 65, model: 'assets/visor.jpg', slot: 'White court visor, cut-out', fp: '45% 14%' },
    'headband': { name: 'The Towelling Headband', cloth: 'Cotton terry, embroidered crest', fit: 'One size; soft, absorbent and quietly correct.', price: 28, model: 'assets/member-3.jpg', slot: 'Towelling headband, cut-out', fp: '52% 18%' },
    'holdall': { name: 'The Racket Holdall', cloth: 'Bridle leather and waxed canvas', fit: 'Holds two frames, a change of whites and a tin of balls.', price: 340, model: 'assets/holdall.jpg', slot: 'Racket holdall, cut-out', fp: '58% 52%' },
    'racket': { name: 'The Ash Heritage Racket', cloth: 'Laminated ash · canvas press', price: 320, model: 'assets/racket-face.jpg' },
    'gut': { name: 'Natural Gut, 16 Gauge', cloth: 'Strung by hand', price: 48, model: 'assets/racket-strings.jpg' },
    'grip': { name: 'The Calf-Leather Grip', cloth: 'Vegetable-tanned, Somerset', price: 36 },
    'socks': { name: 'Cable Court Socks', cloth: 'Sea Island cotton · ivy stripe', price: 28, model: 'assets/court-line.jpg' },
    'square': { name: 'Linen Pocket Square', cloth: 'Hand-rolled edges', price: 45, model: 'assets/atelier-linen.jpg' }
  };
  var RANGES = [
    { title: 'The Polos', label: 'Egyptian & Sea Island cotton', items: ['polo-ladies', 'polo-gents'],
      ed: { wide: true, img: 'assets/baseline-seated.jpg', alt: 'A player seated at the baseline in a white pleated skirt and piqué polo', label: 'At the baseline', h: 'A polo with a <em>proper</em> collar.', p: 'Worn with the box-pleat skirt and socks pulled to the correct height.' } },
    { title: 'Knitwear & Skirts', label: 'Merino · wool tropical · cotton gabardine', items: ['cricket', 'skirt-ivy', 'skirt-white'],
      ed: { img: 'assets/couple-knits.jpg', alt: 'Two players in cricket-knit jumpers between sets', label: 'Between sets', h: 'Knitwear, <em>for the change of ends.</em>' } },
    { title: 'Tailoring & Cashmere', label: 'Barathea · Scottish cashmere', items: ['blazer', 'cardigan'],
      ed: { wide: true, img: 'assets/pav-1.jpg', alt: 'A player in a navy cricket knit leaning on a sunlit wall after play', label: 'On the terrace', h: 'After play, <em>the knit stays on.</em>', p: 'A cricket knit over the tipped polo, and cashmere for when the evening turns.' } },
    { title: 'Accessories', label: 'Visors · headbands · the racket holdall', items: ['visor', 'headband', 'holdall'],
      ed: { img: 'assets/balls-line.jpg', alt: 'A player at the baseline beside a basket of tennis balls', label: 'Packed the night before', h: 'The small things, <em>done well.</em>' } }
  ];
  var money = function (n) { return '£' + n.toLocaleString('en-GB'); };
  var imgFor = function (id) { var p = P[id]; return (p && (p.cut || p.model)) || ''; };

  /* ---------- Render the collection ---------- */
  var coll = $('[data-collection]');
  if (coll) {
    coll.innerHTML = RANGES.map(function (r) {
      var cards = r.items.map(function (id) {
        var p = P[id];
        var cut = p.cut ? '<img src="' + p.cut + '" alt="' + p.name + ', cut-out" loading="lazy">'
          : '<div class="slot slot--small"><span class="label">Cut-out slot</span><p>' + p.slot + '</p></div>';
        var model = p.model ? '<img src="' + p.model + '" alt="' + p.name + ', worn" loading="lazy">'
          : '<div class="slot slot--small"><span class="label">Model slot</span><p>' + (p.modelSlot || '') + '</p></div>';
        var photo = !p.cut && p.model;
        return '<article class="pcard' + (photo ? ' pcard--photo' : '') + '" data-id="' + id + '"' + (p.fp ? ' style="--fp:' + p.fp + '"' : '') + '>' +
          '<div class="pcard__stage" tabindex="0" aria-label="' + p.name + ': hover to see it worn">' +
          (p.flag ? '<span class="pcard__flag label">' + p.flag + '</span>' : '') +
          '<div class="pcard__cut">' + cut + '</div><div class="pcard__model">' + model + '</div>' +
          (photo ? '<span class="pcard__tag label">Cut-out to come</span><span class="pcard__hint label">Hover for detail</span>' : '<span class="pcard__hint label">Hover to see it worn</span>') + '</div>' +
          '<span class="pcard__ball" aria-hidden="true"><img src="assets/cut/ball.webp" alt=""></span>' +
          '<div class="pcard__meta"><h4 class="pcard__name foil">' + p.name + '</h4>' +
          '<p class="pcard__cloth">' + p.cloth + '</p><p class="pcard__fit">' + p.fit + '</p>' +
          '<div class="pcard__row"><span class="pcard__price">' + money(p.price) + '</span>' +
          '<button class="add" type="button" data-add="' + id + '"><span>Add to bag</span></button></div></div></article>';
      }).join('');
      var e = r.ed;
      var ed = '<figure class="editorial ' + (e.wide ? '' : 'editorial--tall') + ' img-reveal">' +
        '<div class="editorial__img"><img src="' + e.img + '" alt="' + e.alt + '" loading="lazy"></div>' +
        '<figcaption><span class="label">' + e.label + '</span><h4>' + e.h + '</h4>' + (e.p ? '<p>' + e.p + '</p>' : '') +
        '<svg class="botanical" aria-hidden="true"><use href="#ivy"/></svg></figcaption></figure>';
      return '<div class="range"><div class="range__head"><h3>' + r.title + '</h3><i></i><span class="label">' + r.label + '</span></div>' +
        '<div class="range__grid">' + cards + ed + '</div></div>';
    }).join('');
  }

  /* =========================================================
     SPLIT TEXT
     ========================================================= */
  $$('[data-split]').forEach(function (el) {
    var words = el.textContent.trim().split(/\s+/);
    el.setAttribute('aria-label', el.textContent.trim());
    el.innerHTML = words.map(function (w) {
      return '<span class="word" aria-hidden="true">' + w.split('').map(function (c) {
        return '<span class="char">' + c + '</span>';
      }).join('') + '</span>';
    }).join(' ');
  });

  /* =========================================================
     FILMS
     ========================================================= */
  var heroVid = $('.hero__video'), closeVid = $('.closing__video');
  [heroVid, closeVid].forEach(function (v) {
    if (!v) return;
    v.src = window.innerWidth < 760 ? v.getAttribute('data-src-m') : v.getAttribute('data-src');
  });
  if (closeVid) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { var p = closeVid.play(); if (p && p.catch) p.catch(function () {}); }
        else closeVid.pause();
      });
    }, { threshold: .15 }).observe(closeVid);
  }

  /* =========================================================
     OPENING
     ========================================================= */
  var curtain = $('.curtain');
  var heroTitle = $('.hero__title');
  var ruleMain = $('.hero__rule-main'), ruleTick = $('.hero__rule-tick');

  if (!motion) {
    document.body.classList.remove('is-loading');
    if (curtain) curtain.style.display = 'none';
    $$('.hero__kicker, .hero__lede, .hero__actions').forEach(function (e) { e.style.opacity = 1; });
  } else {
    var len = ruleMain.getTotalLength();
    gsap.set(ruleMain, { strokeDasharray: len, strokeDashoffset: len });
    gsap.set(ruleTick, { opacity: 0 });
    gsap.set(heroTitle.querySelectorAll('.char'), { opacity: 0, y: 18 });
    gsap.set(heroTitle, { letterSpacing: '.22em' });

    gsap.timeline({ defaults: { ease: 'power2.out' }, onComplete: function () { document.body.classList.remove('is-loading'); } })
      .to('.curtain__crest', { opacity: 1, duration: 1.1 })
      .to('.curtain__name', { opacity: 1, duration: 1 }, '-=.7')
      .to('.curtain__est', { opacity: 1, duration: .9 }, '-=.6')
      .to('.curtain__inner', { opacity: 0, y: -14, duration: .8, ease: 'power1.in' }, '+=.4')
      .to(curtain, { yPercent: -100, duration: 1.7, ease: 'power3.inOut' }, '-=.2')
      .from('.hero__video', { scale: 1.18, duration: 3.6, ease: 'power2.out' }, '<')
      .set(curtain, { display: 'none' })
      .to('.hero__kicker', { opacity: 1, duration: 1.4 }, '-=1.6')
      .to(heroTitle.querySelectorAll('.char'), { opacity: 1, y: 0, duration: 1.6, stagger: .035, ease: 'power3.out' }, '-=1.3')
      .to(heroTitle, { letterSpacing: '.005em', duration: 2.6, ease: 'power3.out' }, '<')
      .to(ruleMain, { strokeDashoffset: 0, duration: 2.6, ease: 'power2.inOut' }, '-=1.4')
      .to(ruleTick, { opacity: 1, duration: 1.2 }, '-=.8')
      .to('.hero__lede', { opacity: 1, duration: 1.4 }, '-=1.6')
      .to('.hero__actions', { opacity: 1, duration: 1.4 }, '-=1.1');

    gsap.to('.hero__video', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero__content', { yPercent: -16, opacity: .25, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }

  /* =========================================================
     HEADER & MENU
     ========================================================= */
  var header = $('.header');
  function onHeader() { header.classList.toggle('is-solid', window.scrollY > 80); }
  window.addEventListener('scroll', onHeader, { passive: true }); onHeader();

  var menuBtn = $('.header__menu'), mnav = $('.mnav');
  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    document.body.classList.toggle('no-scroll', open);
    mnav.classList.toggle('is-open', open);
    mnav.setAttribute('aria-hidden', String(!open));
    menuBtn.setAttribute('aria-expanded', String(open));
  }
  menuBtn.addEventListener('click', function () { setMenu(!mnav.classList.contains('is-open')); });
  $$('.mnav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  /* =========================================================
     REVEALS
     ========================================================= */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -12% 0px', threshold: .05 });
  $$('.img-reveal, .reveal').forEach(function (el) { io.observe(el); });

  if (motion) {
    $$('.room-head__title').forEach(function (t) {
      var chars = t.querySelectorAll('.char');
      gsap.set(chars, { opacity: 0, y: 14 });
      gsap.set(t, { letterSpacing: '.3em' });
      ScrollTrigger.create({
        trigger: t, start: 'top 85%', once: true,
        onEnter: function () {
          gsap.to(chars, { opacity: 1, y: 0, duration: 1.4, stagger: .045, ease: 'power3.out' });
          gsap.to(t, { letterSpacing: '.04em', duration: 2.4, ease: 'power3.out' });
        }
      });
    });
    $$('.room-head__no, .room-head__lede, .room-head__ivy').forEach(function (el) {
      gsap.from(el, { opacity: 0, y: 14, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
    });
    $$('.botanical').forEach(function (b) {
      if (b.closest('.cart') || b.closest('.pcard') || b.closest('.editorial')) return;
      gsap.from(b, { opacity: 0, y: 18, duration: 2.2, ease: 'power2.out', scrollTrigger: { trigger: b, start: 'top 92%' } });
    });
    $$('.parallax img').forEach(function (img) {
      gsap.fromTo(img, { yPercent: -8 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    gsap.fromTo('.interlude__straw', { y: 60 }, { y: -60, ease: 'none', scrollTrigger: { trigger: '.interlude', start: 'top bottom', end: 'bottom top', scrub: true } });
    var cr = $('.closing__rule path');
    if (cr) {
      var cl = cr.getTotalLength();
      gsap.set(cr, { strokeDasharray: cl, strokeDashoffset: cl });
      gsap.to(cr, { strokeDashoffset: 0, duration: 2.4, ease: 'power2.inOut', scrollTrigger: { trigger: '.closing', start: 'top 55%' } });
      gsap.from('.closing__line, .closing__kicker', { opacity: 0, y: 22, duration: 1.8, stagger: .2, ease: 'power2.out', scrollTrigger: { trigger: '.closing', start: 'top 60%' } });
      gsap.from('.closing__notes li', { opacity: 0, x: -16, duration: 1.4, stagger: .35, ease: 'power2.out', scrollTrigger: { trigger: '.closing__notes', start: 'top 85%' } });
    }
  }

  /* =========================================================
     THE COURT — drawn in brass, the spine of the page
     ========================================================= */
  var rally = $('#rally'), courtEl = $('.court'), courtSvg = $('.court__svg');
  var hero = $('.hero'), closing = $('.closing');
  var geo = { top: 0, h: 0, x0: 0, x1: 0, alley: 0 };
  var NS = 'http://www.w3.org/2000/svg';
  var courtLines = [];

  function relTop(el) { return el.getBoundingClientRect().top - rally.getBoundingClientRect().top; }

  function buildCourt() {
    var W = rally.clientWidth;
    var top = hero.offsetHeight;
    var bottom = relTop(closing);
    var H = Math.max(400, bottom - top);
    var margin = Math.max(10, (W - 1280) / 2 + (W < 700 ? 8 : 18));
    var x0 = margin, x1 = W - margin, cw = x1 - x0;
    var alley = cw * (W < 700 ? .06 : .085);
    var s0 = x0 + alley, s1 = x1 - alley, cx = (x0 + x1) / 2;
    var net = H / 2, sv = (H / 2) * .55;
    geo = { top: top, h: H, x0: x0, x1: x1, alley: alley, W: W };
    courtEl.style.setProperty('--court-top', top + 'px');
    courtEl.style.setProperty('--court-h', H + 'px');
    courtSvg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    courtSvg.innerHTML = '';
    courtLines = [];
    function line(xa, ya, xb, yb, cls, drawn) {
      var l = document.createElementNS(NS, 'path');
      l.setAttribute('d', 'M' + xa + ' ' + ya + ' L' + xb + ' ' + yb);
      l.setAttribute('class', cls);
      courtSvg.appendChild(l);
      courtLines.push({ el: l, y: Math.min(ya, yb), y2: Math.max(ya, yb), len: Math.hypot(xb - xa, yb - ya), vertical: xa === xb, drawn: !!drawn });
      return l;
    }
    // baselines
    line(x0, 0, x1, 0, 'c-main'); line(x0, H, x1, H, 'c-main');
    // centre marks
    line(cx, 0, cx, 14, 'c-main'); line(cx, H - 14, cx, H, 'c-main');
    // sidelines (doubles + singles)
    line(x0, 0, x0, H, 'c-main'); line(x1, 0, x1, H, 'c-main');
    line(s0, 0, s0, H, 'c-soft'); line(s1, 0, s1, H, 'c-soft');
    // service lines and centre service line
    line(s0, net - sv, s1, net - sv, 'c-soft'); line(s0, net + sv, s1, net + sv, 'c-soft');
    line(cx, net - sv, cx, net + sv, 'c-soft');
    // the net
    line(x0 - 14, net, x1 + 14, net, 'c-net');
    line(x0 - 14, net - 5, x1 + 14, net - 5, 'c-netmesh');
    line(x0 - 14, net + 5, x1 + 14, net + 5, 'c-netmesh');
    [x0 - 14, x1 + 14].forEach(function (px) {
      var c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', px); c.setAttribute('cy', net); c.setAttribute('r', 3.5); c.setAttribute('class', 'c-post');
      c.setAttribute('stroke', '#B08D57'); courtSvg.appendChild(c);
    });
    if (W > 700) {
      [['THE LAWN · COURT No. I', 22], ['THE NET', net - 12]].forEach(function (t) {
        var tx = document.createElementNS(NS, 'text');
        tx.setAttribute('x', x1 - 6); tx.setAttribute('y', t[1]); tx.setAttribute('text-anchor', 'end');
        tx.textContent = t[0]; courtSvg.appendChild(tx);
      });
    }
    courtLines.forEach(function (c) {
      if (!motion) return;
      c.el.style.strokeDasharray = c.len + ' ' + c.len;
      c.el.style.strokeDashoffset = c.len;
    });
    drawCourt();
  }
  // lines draw themselves as the page is scrolled
  function drawCourt() {
    if (!motion) return;
    var reach = window.scrollY + window.innerHeight * 1.02 - (rally.getBoundingClientRect().top + window.scrollY) - geo.top;
    courtLines.forEach(function (c) {
      if (c.vertical && c.y2 - c.y > 40) {
        var p = clamp((reach - c.y) / (c.y2 - c.y), 0, 1);
        c.el.style.strokeDashoffset = c.len * (1 - p);
      } else if (!c.drawn && reach > c.y) {
        c.drawn = true;
        c.el.style.transition = 'stroke-dashoffset 2.4s cubic-bezier(.45,.05,.2,1)';
        c.el.style.strokeDashoffset = 0;
      }
    });
  }

  /* =========================================================
     FALLING GARMENTS
     ========================================================= */
  var drops = {};
  $$('.drop[data-drop]').forEach(function (d) { drops[d.getAttribute('data-drop')] = { el: d, done: false }; });
  function dropGarment(key) {
    var d = drops[key];
    if (!d || d.done) return;
    d.done = true;
    var el = d.el, tilt = parseFloat(el.getAttribute('data-tilt') || 0);
    el.classList.remove('is-waiting');
    if (!motion) return;
    var fall = Math.min(window.innerHeight * .7, 620);
    var hung = el.classList.contains('drop--hung');
    gsap.timeline()
      .fromTo(el, { y: -fall, x: -30, rotation: tilt - 14, opacity: 0 },
        { keyframes: [
          { y: -fall * .55, x: 34, rotation: tilt + 9, opacity: 1, duration: 1.15, ease: 'sine.inOut' },
          { y: -fall * .18, x: -18, rotation: tilt - 5, duration: 1.05, ease: 'sine.inOut' },
          { y: 0, x: 0, rotation: tilt, duration: 1.1, ease: 'power2.out' }
        ] })
      .to(el, hung ? { rotation: tilt + 2.2, duration: .9, ease: 'sine.inOut', yoyo: true, repeat: 1 } : { scaleY: .975, transformOrigin: '50% 100%', duration: .35, ease: 'power1.out', yoyo: true, repeat: 1 });
  }
  if (motion) {
    Object.keys(drops).forEach(function (k) {
      var d = drops[k];
      d.el.classList.add('is-waiting');
      // fallback if the ball has not reached it (e.g. a jump via the menu)
      ScrollTrigger.create({ trigger: d.el.closest('.drop-zone, .stack') || d.el, start: 'top 30%', once: true, onEnter: function () { dropGarment(k); } });
    });
  }

  /* =========================================================
     THE MEMBERS' BOOK opens when the ball lands
     ========================================================= */
  var mbook = $('[data-mbook]');
  function openBook() { if (mbook) mbook.classList.add('is-open'); }
  if (!motion) openBook();
  else if (mbook) {
    ScrollTrigger.create({ trigger: mbook, start: 'top 35%', once: true, onEnter: function () { setTimeout(function () { if (!ballDone) { dropGarment('cardigan'); openBook(); } }, 2200); } });
  }

  /* =========================================================
     THE BALL
     ========================================================= */
  var ball = $('.ball'), shadow = $('.ball-shadow');
  var pts = [];          // bounce points: {x, y, drop, final}
  var launched = false, launching = false, ballDone = false;
  var uShow = 0, lastBounce = 0;

  function computePoints() {
    var rt = rally.getBoundingClientRect().top;
    var leftX = geo.x0 + geo.alley / 2, rightX = geo.x1 - geo.alley / 2;
    var heroB = hero.offsetHeight;
    pts = [{ x: geo.x0 + (geo.x1 - geo.x0) * (isSmall() ? .82 : .74), y: heroB - (isSmall() ? 120 : 92), drop: null }];
    $$('.bp').forEach(function (b) {
      var side = b.getAttribute('data-bounce');
      var y = b.getBoundingClientRect().top - rt;
      var x = side === 'L' ? leftX : rightX;
      if (side === 'F') {
        var r = mbook.getBoundingClientRect();
        x = r.left - rally.getBoundingClientRect().left + Math.min(70, r.width * .12);
        y = r.bottom - rt + 26;
      }
      pts.push({ x: x, y: y, drop: b.getAttribute('data-drop'), final: side === 'F' });
    });
    pts.sort(function (a, b) { return a.y - b.y; });
  }

  function targetU() {
    var anchor = window.scrollY + window.innerHeight * .6 - (rally.getBoundingClientRect().top + window.scrollY);
    if (anchor <= pts[0].y) return 0;
    for (var i = 0; i < pts.length - 1; i++) {
      if (anchor < pts[i + 1].y) return i + (anchor - pts[i].y) / (pts[i + 1].y - pts[i].y);
    }
    return pts.length - 1;
  }

  function place(u) {
    var n = pts.length - 1;
    u = clamp(u, 0, n);
    var i = Math.min(Math.floor(u), n - 1), t = u - i;
    if (u >= n) { i = n - 1; t = 1; }
    var A = pts[i], B = pts[i + 1];
    var e = .5 - Math.cos(Math.PI * t) / 2;
    var bend = (B.x > A.x ? -1 : 1) * Math.min(90, geo.W * .06) * Math.sin(Math.PI * t);
    var gx = A.x + (B.x - A.x) * e + bend;
    var gy = A.y + (B.y - A.y) * t;
    var span = B.y - A.y;
    var Hm = clamp(span * .14, 70, isSmall() ? 150 : 230);
    var h = Math.sin(Math.PI * t) * Hm;
    var k = h / Hm;
    var size = isSmall() ? .85 : 1;
    ball.style.transform = 'translate3d(' + gx + 'px,' + (gy - h) + 'px,0) scale(' + (size * (1 + k * .5)) + ') rotate(' + (u * 540) + 'deg)';
    shadow.style.transform = 'translate3d(' + (gx + k * 26) + 'px,' + (gy + 10) + 'px,0) scale(' + (1 + k * .9) + ',' + (1 + k * .5) + ')';
    shadow.style.opacity = String(.85 - k * .6);
  }

  function dust(x, y) {
    var d = document.createElement('div');
    d.className = 'dust';
    d.style.left = x + 'px'; d.style.top = (y + 10) + 'px';
    var html = '<b></b>';
    for (var i = 0; i < 14; i++) {
      var a = Math.random() * Math.PI * 2, r = 14 + Math.random() * 34;
      html += '<i style="--dx:' + (Math.cos(a) * r).toFixed(1) + 'px;--dy:' + (Math.sin(a) * r * .45 - 6).toFixed(1) + 'px;--s:' + (1.5 + Math.random() * 2.6).toFixed(1) + 'px;animation-delay:' + (Math.random() * .12).toFixed(2) + 's"></i>';
    }
    d.innerHTML = html;
    $('.ball-layer').appendChild(d);
    setTimeout(function () { d.remove(); }, 2300);
  }

  function bounceAt(k) {
    var p = pts[k];
    if (!p) return;
    dust(p.x, p.y);
    if (p.drop) dropGarment(p.drop);
    if (p.final) { ballDone = true; setTimeout(openBook, 500); }
  }

  function loop() {
    if (launched && pts.length > 1) {
      var tu = targetU();
      var prev = uShow;
      uShow += (tu - uShow) * .075;
      if (Math.abs(tu - uShow) < .0005) uShow = tu;
      // bounce when the ball passes a point while travelling down the court
      var crossed = Math.floor(uShow + 1e-4);
      if (crossed > lastBounce && uShow > prev) {
        for (var k = lastBounce + 1; k <= crossed; k++) bounceAt(k);
        lastBounce = crossed;
      } else if (crossed < lastBounce) {
        lastBounce = crossed;
      }
      place(uShow);
    }
    drawCourt();
    requestAnimationFrame(loop);
  }

  function launch() {
    if (launched || launching || !pts.length) return;
    launching = true;
    var P0 = pts[0];
    var hh = hero.offsetHeight, W = geo.W;
    var L = { x: W * (isSmall() ? .32 : .3), y: hh * .3 };
    var M = { x: (L.x + P0.x) / 2 + W * .06, y: hh * .12 };
    var s = { x: L.x, y: L.y, sc: .3, r: 0 };
    gsap.set(ball, { opacity: 1 });
    var tl = gsap.timeline({
      onUpdate: function () {
        ball.style.transform = 'translate3d(' + s.x + 'px,' + s.y + 'px,0) scale(' + s.sc + ') rotate(' + s.r + 'deg)';
      },
      onComplete: function () {
        launching = false; launched = true; uShow = 0; lastBounce = 0;
        dust(P0.x, P0.y);
        gsap.to(shadow, { opacity: .85, duration: .4 });
      }
    });
    tl.to(s, { x: M.x, duration: 1.5, ease: 'sine.out' }, 0)
      .to(s, { y: M.y, sc: 1.9, duration: 1.5, ease: 'power2.out' }, 0)
      .to(s, { x: P0.x, duration: 1.4, ease: 'sine.inOut' }, 1.5)
      .to(s, { y: P0.y, sc: isSmall() ? .85 : 1, duration: 1.4, ease: 'power2.in' }, 1.5)
      .to(s, { r: 600, duration: 2.9, ease: 'none' }, 0);
    shadow.style.transform = 'translate3d(' + P0.x + 'px,' + (P0.y + 10) + 'px,0)';
    gsap.fromTo(shadow, { opacity: 0 }, { opacity: .5, duration: .8, delay: 2.2 });
  }

  function relayout() {
    buildCourt();
    computePoints();
    if (launched) place(uShow);
  }

  if (motion) {
    relayout();
    requestAnimationFrame(loop);
    // strike in the film → the ball leaves the frame
    var strike = parseFloat(heroVid.getAttribute('data-strike') || '17.8');
    heroVid.addEventListener('timeupdate', function () {
      if (!launched && !launching && heroVid.currentTime >= strike - .05 && heroVid.currentTime < strike + 1.2 && !document.body.classList.contains('is-loading')) launch();
    });
    // if the guest begins the rally before the strike, serve at once
    window.addEventListener('scroll', function () { if (!launched && !launching && window.scrollY > 60 && pts.length) launch(); }, { passive: true });
    setTimeout(function () { if (!launched && !launching) launch(); }, 26000);
    var rt;
    window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(relayout, 200); });
    window.addEventListener('load', relayout);
    if (window.ResizeObserver) {
      var lastH = 0;
      new ResizeObserver(function () {
        var h = document.body.scrollHeight;
        if (Math.abs(h - lastH) > 4) { lastH = h; clearTimeout(rt); rt = setTimeout(relayout, 150); }
      }).observe(document.body);
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
  } else {
    buildCourt();
    if (ball) ball.style.display = 'none';
    if (shadow) shadow.style.display = 'none';
  }

  /* =========================================================
     THE PAVILION — page-turning lookbook
     ========================================================= */
  var tpl = $('#spreads');
  var spreads = $$('[data-spread]', tpl.content).map(function (s) {
    var pages = s.querySelectorAll('.pg');
    return { name: s.getAttribute('data-spread'), l: pages[0].outerHTML, r: pages[1].outerHTML };
  });
  var pageL = $('[data-page="l"]'), pageR = $('[data-page="r"]');
  var folio = $('[data-folio]');
  var prevBtn = $('[data-turn="-1"]'), nextBtn = $('[data-turn="1"]');
  var cur = 0, turning = false;
  function paint(i) {
    pageL.innerHTML = spreads[i].l; pageR.innerHTML = spreads[i].r;
    folio.textContent = spreads[i].name;
    prevBtn.disabled = i === 0; nextBtn.disabled = i === spreads.length - 1;
  }
  paint(0);
  function turn(dir) {
    var next = cur + dir;
    if (turning || next < 0 || next >= spreads.length) return;
    if (!motion) { cur = next; paint(cur); return; }
    turning = true;
    var mobile = window.matchMedia('(max-width: 900px)').matches;
    var out = dir > 0 ? pageR : pageL, inn = dir > 0 ? pageL : pageR;
    var prop = mobile ? 'rotateX' : 'rotateY';
    var a = {}; a[prop] = mobile ? (dir > 0 ? 90 : -90) : (dir > 0 ? -90 : 90);
    var b = {}; b[prop] = mobile ? (dir > 0 ? -90 : 90) : (dir > 0 ? 90 : -90);
    var z = {}; z[prop] = 0;
    gsap.timeline({ onComplete: function () { turning = false; gsap.set([pageL, pageR], { clearProps: 'transform,filter' }); } })
      .to(out, Object.assign({ duration: .95, ease: 'power2.in', filter: 'brightness(.82)' }, a))
      .to(inn, { opacity: .25, duration: .95, ease: 'power2.in' }, 0)
      .add(function () { cur = next; paint(cur); })
      .set(inn, Object.assign({ opacity: 1, filter: 'brightness(.82)' }, b))
      .set(out, Object.assign({ filter: 'none' }, z))
      .from(out, { opacity: .3, duration: 1, ease: 'power2.out' })
      .to(inn, Object.assign({ duration: 1.05, ease: 'power2.out', filter: 'brightness(1)' }, z), '<');
  }
  prevBtn.addEventListener('click', function () { turn(-1); });
  nextBtn.addEventListener('click', function () { turn(1); });
  var bookEl = $('[data-book]');
  bookEl.setAttribute('tabindex', '0');
  bookEl.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') turn(1); if (e.key === 'ArrowLeft') turn(-1); });
  var sx = null;
  bookEl.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  bookEl.addEventListener('touchend', function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) turn(dx < 0 ? 1 : -1);
    sx = null;
  });

  /* =========================================================
     SIDE CART
     ========================================================= */
  var PAIRS = {
    'polo-ladies': ['skirt-white', 'cardigan', 'visor'],
    'polo-gents': ['cricket', 'headband', 'socks'],
    'cricket': ['polo-gents', 'square', 'socks'],
    'skirt-ivy': ['polo-ladies', 'cardigan', 'visor'],
    'skirt-white': ['polo-ladies', 'visor', 'cardigan'],
    'blazer': ['square', 'polo-gents', 'cardigan'],
    'cardigan': ['polo-ladies', 'skirt-white', 'square'],
    'visor': ['headband', 'polo-ladies', 'socks'],
    'headband': ['visor', 'socks', 'polo-gents'],
    'holdall': ['racket', 'gut', 'socks'],
    'racket': ['gut', 'grip', 'holdall'],
    'gut': ['grip', 'racket', 'holdall'],
    'grip': ['gut', 'racket', 'holdall']
  };
  var DEFAULT_UPS = ['polo-ladies', 'cricket', 'cardigan'];
  var FREE_AT = 250, WRAP = 8;
  var state = { items: [], wrap: false };
  try { var saved = JSON.parse(localStorage.getItem('fh-bag') || 'null'); if (saved && saved.items) state = saved; } catch (e) {}
  state.items = state.items.filter(function (i) { return P[i.id]; });
  function save() { try { localStorage.setItem('fh-bag', JSON.stringify(state)); } catch (e) {} }

  var cart = $('.cart'), scrim = $('.scrim');
  var list = $('.cart__items'), upList = $('.upsell__list');
  var countEl = $('.bag-btn__count'), subEl = $('.cart__sub'), shipMsg = $('.cart__ship-msg'), fill = $('.cart__court-fill'), delEl = $('.cart__del');
  var wrapBox = $('.wrapopt__box');
  var lastFocus = null;
  function find(id) { return state.items.filter(function (i) { return i.id === id; })[0]; }
  function add(id, silent) {
    var it = find(id);
    if (it) it.qty++; else state.items.push({ id: id, qty: 1 });
    save(); render();
    var bb = $('.bag-btn'); bb.classList.remove('bump'); void bb.offsetWidth; bb.classList.add('bump');
    if (!silent) openCart();
  }
  function setQty(id, q) {
    var it = find(id); if (!it) return;
    it.qty = q;
    if (it.qty <= 0) state.items = state.items.filter(function (i) { return i.id !== id; });
    save(); render();
  }
  function thumb(id) {
    var src = imgFor(id), p = P[id];
    if (!src) return '<div class="slot" style="min-height:0;padding:4px"><span class="label" style="font-size:8px">Image slot</span></div>';
    return '<img src="' + src + '" alt="" loading="lazy"' + (p.cut ? ' style="object-fit:contain;padding:6px;background:var(--parchment)"' : '') + '>';
  }
  function render() {
    var count = 0, sub = 0;
    list.innerHTML = state.items.map(function (i) {
      var p = P[i.id];
      count += i.qty; sub += p.price * i.qty;
      return '<li class="ci" data-id="' + i.id + '"><div class="ci__img">' + thumb(i.id) + '</div>' +
        '<div><p class="ci__name">' + p.name + '</p><p class="ci__desc">' + p.cloth + '</p>' +
        '<div class="qty"><button data-q="-1" aria-label="One fewer">−</button><span>' + i.qty + '</span><button data-q="1" aria-label="One more">+</button></div></div>' +
        '<div class="ci__right"><span class="ci__price">' + money(p.price * i.qty) + '</span><button class="ci__rm" data-rm>Remove</button></div></li>';
    }).join('');
    if (state.wrap && count) sub += WRAP;
    countEl.textContent = count;
    subEl.textContent = money(sub);
    cart.classList.toggle('is-empty', count === 0);
    wrapBox.checked = !!state.wrap;
    var left = FREE_AT - sub;
    if (count === 0) shipMsg.innerHTML = 'Orders over <b>' + money(FREE_AT) + '</b> travel with our compliments.';
    else if (left > 0) shipMsg.innerHTML = 'A further <b>' + money(left) + '</b> and delivery is with our compliments.';
    else shipMsg.innerHTML = 'Delivery is <b>with our compliments</b>. Thank you.';
    delEl.textContent = count && left <= 0 ? 'Complimentary' : 'Calculated at checkout';
    fill.style.strokeDashoffset = String(300 - 300 * Math.max(0, Math.min(1, sub / FREE_AT)));
    var inBag = state.items.map(function (i) { return i.id; });
    var pool = [];
    state.items.slice().reverse().forEach(function (i) { (PAIRS[i.id] || []).forEach(function (u) { pool.push(u); }); });
    pool = pool.concat(DEFAULT_UPS, ['socks', 'gut', 'square', 'skirt-ivy']);
    var ups = [];
    pool.forEach(function (u) { if (ups.length < 3 && inBag.indexOf(u) < 0 && ups.indexOf(u) < 0 && imgFor(u)) ups.push(u); });
    upList.innerHTML = ups.map(function (u) {
      var p = P[u];
      return '<li class="up"><div class="up__img">' + thumb(u) + '</div>' +
        '<p class="up__name">' + p.name + '</p><p class="up__price">' + money(p.price) + '</p>' +
        '<button class="up__add" data-up="' + u + '">Add</button></li>';
    }).join('');
    $('.upsell__label').textContent = count ? 'To complete the set' : 'Members are presently choosing';
    $$('[data-add]').forEach(function (b) {
      var on = inBag.indexOf(b.getAttribute('data-add')) > -1;
      b.classList.toggle('is-added', on);
      b.querySelector('span').textContent = on ? 'In your bag' : 'Add to bag';
    });
  }
  function openCart() {
    lastFocus = document.activeElement;
    cart.classList.add('is-open'); scrim.classList.add('is-open');
    cart.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    setTimeout(function () { $('.cart__close').focus(); }, 400);
    if (motion) gsap.fromTo('.ci, .up, .wrapopt', { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 1, stagger: .07, delay: .35, ease: 'power2.out' });
  }
  function closeCart() {
    cart.classList.remove('is-open'); scrim.classList.remove('is-open');
    cart.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    if (lastFocus) lastFocus.focus();
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-add]'); if (t) { add(t.getAttribute('data-add')); return; }
    var u = e.target.closest('[data-up]'); if (u) { add(u.getAttribute('data-up'), true); toast('Added to your bag'); return; }
    if (e.target.closest('.bag-btn')) { openCart(); return; }
    if (e.target.closest('[data-close]')) { closeCart(); return; }
    var q = e.target.closest('[data-q]');
    if (q) { var li = q.closest('.ci'); var it = find(li.getAttribute('data-id')); setQty(it.id, it.qty + Number(q.getAttribute('data-q'))); return; }
    var rm = e.target.closest('[data-rm]');
    if (rm) { setQty(rm.closest('.ci').getAttribute('data-id'), 0); }
  });
  wrapBox.addEventListener('change', function () { state.wrap = wrapBox.checked; save(); render(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (cart.classList.contains('is-open')) closeCart(); if (mnav.classList.contains('is-open')) setMenu(false); }
  });
  $('.cart__foot .btn').addEventListener('click', function () { toast('Checkout is not connected in this design preview'); });
  var toastEl = $('.toast'), tt;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add('is-on');
    clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2600);
  }
  render();

  /* =========================================================
     SIGN THE BOOK
     ========================================================= */
  var form = $('.form'), msg = $('.form__msg'), seal = $('.seal');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    ['name', 'email'].forEach(function (n) {
      var inp = form.elements[n];
      var valid = n === 'email' ? /\S+@\S+\.\S+/.test(inp.value) : inp.value.trim().length > 1;
      inp.closest('.field').classList.toggle('is-error', !valid);
      if (!valid) ok = false;
    });
    if (!ok) { msg.textContent = 'Kindly complete your name and correspondence address.'; return; }
    openBook();
    var first = form.elements.name.value.trim().split(/\s+/)[0];
    seal.classList.remove('is-stamped'); void seal.offsetWidth; seal.classList.add('is-stamped');
    msg.textContent = 'Thank you, ' + first + '. Your name has been entered in the book, and a card will follow by post.';
    form.querySelector('.btn span').textContent = 'Signed & sealed';
    form.querySelector('.btn').disabled = true;
  });
})();
