/* =========================================================
   EESHA PATEL — cut-and-paste zine
   Garment stickers, outfit slot machine, curling lookbook,
   scroll-stretched headlines, torn paper and the side cart.
   ========================================================= */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rand = function (a, b) { return a + Math.random() * (b - a); };
  var money = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };

  var INK = '#16141A', PAPER = '#F3EEE3', BUTTER = '#F8E08E';

  /* ---------------------------------------------------------
     Garment drawings (flat collage cut-outs, 200x200)
     --------------------------------------------------------- */
  function body(d, fill) {
    return '<path d="' + d + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>';
  }
  function line(d, c, w, op, dash) {
    return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + (w || 2.5) + '" opacity="' + (op == null ? 1 : op) + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="5 5"' : '') + '/>';
  }
  function shade(d) {
    return '<path d="' + d + '" fill="rgba(22,20,26,.22)" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>';
  }
  function patch(d, fill) {
    return '<path d="' + d + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>';
  }
  function dot(x, y, r, c) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 3.4) + '" fill="' + (c || PAPER) + '" stroke="' + INK + '" stroke-width="1.6"/>';
  }

  var SHAPES = {
    tee: function (f, l) {
      return body('M62 28 L86 20 Q100 34 114 20 L138 28 L174 56 L156 82 L142 72 L142 176 L58 176 L58 72 L44 82 L26 56 Z', f) +
        line('M86 20 Q100 42 114 20', INK, 3.5) + line('M62 166 L138 166', l, 2, .7, true) +
        line('M58 72 L66 112', l, 2, .3) + line('M142 72 L134 112', l, 2, .3);
    },
    cami: function (f, l) {
      return line('M74 66 L84 14', INK, 4) + line('M126 66 L116 14', INK, 4) +
        body('M68 62 Q100 76 132 62 L144 176 Q100 186 56 176 Z', f) +
        line('M72 72 Q100 86 128 72', l, 2, .6, true) + line('M100 90 L98 170', l, 2, .2);
    },
    shirt: function (f, l) {
      var s = body('M64 26 L88 18 L100 34 L112 18 L136 26 L168 52 L184 150 L162 156 L146 84 L146 180 L54 180 L54 84 L38 156 L16 150 L32 52 Z', f) +
        patch('M88 18 L100 34 L82 46 Z', PAPER) + patch('M112 18 L100 34 L118 46 Z', PAPER) +
        line('M100 34 L100 180', l, 2.5) + line('M20 140 L41 146', l, 2.5) + line('M180 140 L159 146', l, 2.5);
      [56, 82, 108, 134, 160].forEach(function (y) { s += dot(106, y, 3.2); });
      return s;
    },
    crop: function (f, l) {
      var s = body('M66 40 L88 30 Q100 42 112 30 L134 40 L166 66 L180 140 L160 146 L146 94 L144 132 L56 132 L54 94 L40 146 L20 140 L34 66 Z', f) +
        line('M88 30 Q100 48 112 30', INK, 3.5);
      for (var x = 62; x <= 138; x += 8) s += line('M' + x + ' 121 L' + x + ' 131', l, 2, .55);
      return s + line('M22 128 L42 134', l, 2.5) + line('M178 128 L158 134', l, 2.5);
    },
    corset: function (f, l) {
      return line('M68 54 L80 16', INK, 4) + line('M132 54 L120 16', INK, 4) +
        body('M60 54 Q80 44 100 54 Q120 44 140 54 L134 150 L100 162 L66 150 Z', f) +
        line('M80 54 L82 154', l, 2, .4) + line('M120 54 L118 154', l, 2, .4) +
        line('M94 64 L106 74 L94 84 L106 94 L94 104 L106 114 L94 124 L106 134', PAPER, 2.5) +
        line('M94 64 L106 64', PAPER, 2.5);
    },
    turtle: function (f, l) {
      return body('M64 34 L84 28 L84 12 L116 12 L116 28 L136 34 L168 60 L182 154 L160 158 L146 88 L146 180 L54 180 L54 88 L40 158 L18 154 L32 60 Z', f) +
        line('M84 19 L116 19', l, 2, .6) + line('M84 25 L116 25', l, 2, .6) +
        line('M54 88 L62 130', l, 2, .3) + line('M146 88 L138 130', l, 2, .3) + line('M58 170 L142 170', l, 2, .5, true);
    },
    wide: function (f, l) {
      return body('M56 18 L144 18 L152 44 L172 186 L112 186 L100 74 L88 186 L28 186 L48 44 Z', f) +
        line('M53 32 L147 32', l, 2.5) + line('M100 32 L100 72', l, 2.5) +
        line('M74 46 L60 184', l, 2, .35) + line('M126 46 L140 184', l, 2, .35) +
        line('M70 18 L70 32', l, 3) + line('M130 18 L130 32', l, 3);
    },
    mini: function (f, l) {
      return body('M62 46 L138 46 L162 146 Q100 156 38 146 Z', f) +
        line('M60 58 L140 58', INK, 3) + line('M100 58 L100 96', INK, 2.5) + dot(100, 52, 3) +
        line('M44 136 Q100 146 156 136', INK, 2, .6, true);
    },
    pleat: function (f, l) {
      var s = body('M68 22 L132 22 L172 178 Q100 190 28 178 Z', f) + line('M66 36 L134 36', l, 3);
      [[80, 50], [92, 80], [108, 120], [120, 150]].forEach(function (p) { s += line('M' + p[0] + ' 36 L' + p[1] + ' 182', l, 2, .45); });
      return s;
    },
    cargo: function (f, l) {
      return body('M58 16 L142 16 L148 186 L108 186 L100 70 L92 186 L52 186 Z', f) +
        line('M57 30 L143 30', l, 2.5) + line('M100 30 L100 68', l, 2.5) +
        patch('M58 100 L88 100 L88 136 L58 136 Z', 'rgba(22,20,26,.2)') + line('M58 108 L88 108', l, 2) +
        patch('M112 100 L142 100 L142 136 L112 136 Z', 'rgba(22,20,26,.2)') + line('M112 108 L142 108', l, 2) +
        line('M54 176 L92 176', l, 2, .5, true) + line('M108 176 L146 176', l, 2, .5, true);
    },
    shorts: function (f, l) {
      return body('M54 48 L146 48 L158 144 L108 150 L100 102 L92 150 L42 144 Z', f) +
        line('M53 62 L147 62', INK, 3) + line('M100 62 L100 100', INK, 2.5) +
        line('M45 130 L94 136', INK, 2.5) + line('M155 130 L106 136', INK, 2.5);
    },
    flare: function (f, l) {
      return body('M64 16 L136 16 L140 112 L170 188 L110 188 L100 72 L90 188 L30 188 L60 112 Z', f) +
        line('M63 30 L137 30', l, 2.5) + line('M66 32 Q72 52 88 56', BUTTER, 2.2, .9, true) + line('M134 32 Q128 52 112 56', BUTTER, 2.2, .9, true) +
        line('M100 30 L100 70', BUTTER, 2.2, .9, true) + line('M34 180 L88 180', BUTTER, 2, .8, true) + line('M112 180 L166 180', BUTTER, 2, .8, true);
    },
    blazer: function (f, l) {
      return body('M62 22 L86 16 L100 74 L114 16 L138 22 L170 50 L186 168 L164 172 L150 84 L150 186 L50 186 L50 84 L36 172 L14 168 L30 50 Z', f) +
        patch('M86 16 L100 74 L114 16 Z', PAPER) +
        shade('M86 16 L76 58 L92 62 L100 74 Z') + shade('M114 16 L124 58 L108 62 L100 74 Z') +
        line('M100 74 L100 186', INK, 2.5) + dot(104, 112, 3.4, INK) + dot(104, 136, 3.4, INK) +
        line('M60 146 L88 146', INK, 3) + line('M112 146 L140 146', INK, 3) + line('M118 64 L138 61', INK, 2.5);
    },
    denim: function (f, l) {
      return body('M62 24 L86 18 L100 30 L114 18 L138 24 L170 52 L184 150 L162 154 L148 88 L146 150 L54 150 L52 88 L38 154 L16 150 L30 52 Z', f) +
        shade('M86 18 L100 30 L114 18 L122 32 L100 46 L78 32 Z') +
        line('M54 70 Q100 82 146 70', BUTTER, 2.4, .95, true) +
        patch('M62 84 L90 84 L90 110 L62 110 Z', 'rgba(255,255,255,.08)') + line('M62 92 L90 92', BUTTER, 2, .9, true) +
        patch('M110 84 L138 84 L138 110 L110 110 Z', 'rgba(255,255,255,.08)') + line('M110 92 L138 92', BUTTER, 2, .9, true) +
        line('M100 46 L100 150', INK, 2.5) + line('M54 134 L146 134', BUTTER, 2.2, .95, true) +
        dot(106, 62, 3.2, BUTTER) + dot(106, 96, 3.2, BUTTER) + dot(106, 124, 3.2, BUTTER);
    },
    trench: function (f, l) {
      return body('M62 20 L86 14 L100 40 L114 14 L138 20 L168 48 L182 160 L160 164 L148 84 L156 190 L44 190 L52 84 L40 164 L18 160 L32 48 Z', f) +
        shade('M86 14 L78 46 L94 52 L100 40 Z') + shade('M114 14 L122 46 L106 52 L100 40 Z') +
        line('M100 40 L106 190', INK, 2.5) +
        patch('M50 104 L150 104 L151 118 L49 118 Z', '#D9B54A') + patch('M92 102 L108 102 L108 120 L92 120 Z', 'none') +
        dot(86, 66, 3.4, INK) + dot(114, 66, 3.4, INK) + dot(86, 88, 3.4, INK) + dot(114, 88, 3.4, INK) +
        line('M36 60 L60 50', INK, 3) + line('M164 60 L140 50', INK, 3);
    },
    cardigan: function (f, l) {
      var s = body('M64 26 L88 20 L100 80 L112 20 L136 26 L166 54 L180 160 L160 164 L146 90 L146 176 L54 176 L54 90 L40 164 L20 160 L34 54 Z', f) +
        patch('M88 20 L100 80 L112 20 Z', PAPER) + line('M100 80 L100 176', INK, 2.5);
      [98, 122, 146].forEach(function (y) { s += dot(105, y, 4, PAPER); });
      for (var x = 60; x <= 140; x += 8) s += line('M' + x + ' 166 L' + x + ' 175', INK, 2, .5);
      return s + line('M23 150 L42 154', INK, 3) + line('M177 150 L158 154', INK, 3);
    },
    bomber: function (f, l) {
      return body('M60 30 L84 22 Q100 32 116 22 L140 30 L172 60 L184 140 L164 150 L150 96 L150 150 L50 150 L50 96 L36 150 L16 140 L28 60 Z', f) +
        line('M84 23 Q100 38 116 23', INK, 7) + line('M84 23 Q100 38 116 23', BUTTER, 2.5) +
        patch('M50 140 L150 140 L150 158 L50 158 Z', INK) + line('M50 146 L150 146', BUTTER, 2) + line('M50 152 L150 152', BUTTER, 2) +
        line('M100 34 L100 140', INK, 2.5) + line('M64 104 L74 124', INK, 3) + line('M136 104 L126 124', INK, 3) +
        patch('M16 140 L36 150 L34 160 L12 150 Z', INK) + patch('M184 140 L164 150 L166 160 L188 150 Z', INK);
    },
    vest: function (f, l) {
      var s = body('M66 20 L88 14 L100 58 L112 14 L134 20 Q132 50 150 64 L150 176 L50 176 L50 64 Q68 50 66 20 Z', f) +
        line('M100 58 L100 176', l, 2.5);
      for (var y = 82; y <= 162; y += 20) s += line('M52 ' + y + ' L148 ' + y, l, 1.8, .45, true);
      return s + patch('M96 54 L104 54 L104 66 L96 66 Z', BUTTER);
    }
  };

  /* ---------------------------------------------------------
     Product catalogue
     --------------------------------------------------------- */
  var PRODUCTS = [
    { id: 't1', name: 'Scrawl Stripe Tee', type: 'top', shape: 'tee', fill: 'url(#p-stripe-tomato)', bg: 'sky', price: 48, vibe: 'loud', best: true },
    { id: 't2', name: 'Cream Slip Cami', type: 'top', shape: 'cami', fill: PAPER, bg: 'pink', price: 42, vibe: 'soft' },
    { id: 't3', name: 'Cobalt Poplin Shirt', type: 'top', shape: 'shirt', fill: '#1E40D8', bg: 'butter', price: 78, vibe: 'sharp', dark: true },
    { id: 't4', name: 'Ransom Gingham Crop', type: 'top', shape: 'crop', fill: 'url(#p-gingham-cobalt)', bg: 'pink', price: 64, vibe: 'soft' },
    { id: 't5', name: 'Lace-Up Tomato Corset', type: 'top', shape: 'corset', fill: '#EE4B2B', bg: 'butter', price: 72, vibe: 'loud', best: true },
    { id: 't6', name: 'Ink Rib Turtleneck', type: 'top', shape: 'turtle', fill: '#2A2730', bg: 'butter', price: 58, vibe: 'sharp', dark: true },
    { id: 'b1', name: 'Wide Margin Trouser', type: 'bottom', shape: 'wide', fill: '#2A2730', bg: 'sky', price: 96, vibe: 'sharp', dark: true, best: true },
    { id: 'b2', name: 'Cut-Line Gingham Mini', type: 'bottom', shape: 'mini', fill: 'url(#p-gingham-tomato)', bg: 'sky', price: 58, vibe: 'loud', best: true },
    { id: 'b3', name: 'Paper Pleat Midi', type: 'bottom', shape: 'pleat', fill: '#F8E08E', bg: 'paper', price: 88, vibe: 'soft', best: true },
    { id: 'b4', name: 'Glue-Stick Cargo', type: 'bottom', shape: 'cargo', fill: '#1E40D8', bg: 'butter', price: 92, vibe: 'loud', dark: true },
    { id: 'b5', name: 'Margin Stripe Short', type: 'bottom', shape: 'shorts', fill: 'url(#p-stripe-cobalt)', bg: 'butter', price: 52, vibe: 'soft' },
    { id: 'b6', name: 'Spine Flare Jean', type: 'bottom', shape: 'flare', fill: 'url(#p-denim)', bg: 'butter', price: 98, vibe: 'sharp', dark: true },
    { id: 'l1', name: 'Editor Check Blazer', type: 'layer', shape: 'blazer', fill: 'url(#p-check-ink)', bg: 'pink', price: 148, vibe: 'sharp', best: true },
    { id: 'l2', name: 'Staple Denim Jacket', type: 'layer', shape: 'denim', fill: 'url(#p-denim)', bg: 'butter', price: 118, vibe: 'loud', dark: true, best: true },
    { id: 'l3', name: 'First Draft Trench', type: 'layer', shape: 'trench', fill: '#EFCF63', bg: 'sky', price: 168, vibe: 'soft' },
    { id: 'l4', name: 'Doodle Dot Cardigan', type: 'layer', shape: 'cardigan', fill: 'url(#p-dots-tomato)', bg: 'sky', price: 84, vibe: 'soft' },
    { id: 'l5', name: 'Riot Bomber', type: 'layer', shape: 'bomber', fill: '#EE4B2B', bg: 'butter', price: 132, vibe: 'loud', best: true },
    { id: 'l6', name: 'Ink Quilted Gilet', type: 'layer', shape: 'vest', fill: '#2A2730', bg: 'butter', price: 76, vibe: 'sharp', dark: true }
  ];
  var BY_ID = {};
  PRODUCTS.forEach(function (p) { BY_ID[p.id] = p; });
  var TYPE_LABEL = { top: 'Top', bottom: 'Bottom', layer: 'Layer' };

  function garmentSVG(p, label) {
    var inner = SHAPES[p.shape](p.fill, p.dark ? PAPER : INK);
    var a11y = label ? 'role="img" aria-label="' + p.name + '"' : 'aria-hidden="true" focusable="false"';
    return '<svg viewBox="0 0 200 200" ' + a11y + '>' + inner + '</svg>';
  }
  function stickerHTML(p, r) {
    return '<div class="sticker" data-garment="' + p.id + '" style="--r:' + (r || 0) + 'deg">' + garmentSVG(p, true) + '</div>';
  }
  function mountStickers(root) {
    $$('[data-garment]', root).forEach(function (el) {
      if (el.querySelector('svg')) return;
      var p = BY_ID[el.getAttribute('data-garment')];
      if (p) el.innerHTML = garmentSVG(p, true);
    });
  }
  mountStickers(document);

  /* ---------------------------------------------------------
     Torn paper: clip-paths, section edges, cart edge
     --------------------------------------------------------- */
  function tornPolygon(amp) {
    var pts = [], n = 16, m = 20, i;
    for (i = 0; i <= n; i++) pts.push((i / n * 100).toFixed(2) + '% ' + rand(0, amp).toFixed(1) + 'px');
    for (i = 1; i < m; i++) pts.push('calc(100% - ' + rand(0, amp).toFixed(1) + 'px) ' + (i / m * 100).toFixed(2) + '%');
    for (i = n; i >= 0; i--) pts.push((i / n * 100).toFixed(2) + '% calc(100% - ' + rand(0, amp).toFixed(1) + 'px)');
    for (i = m - 1; i > 0; i--) pts.push(rand(0, amp).toFixed(1) + 'px ' + (i / m * 100).toFixed(2) + '%');
    return 'polygon(' + pts.join(',') + ')';
  }
  function applyTorn(root) {
    $$('[data-torn]', root).forEach(function (el) { el.style.clipPath = tornPolygon(7); });
  }
  applyTorn(document);

  $$('.edge').forEach(function (el) {
    el.style.background = el.getAttribute('data-edge');
    var pts = ['0 100%'], n = 70;
    for (var i = 0; i <= n; i++) pts.push((i / n * 100).toFixed(2) + '% ' + rand(4, 20).toFixed(1) + 'px');
    pts.push('100% 100%');
    el.style.clipPath = 'polygon(' + pts.join(',') + ')';
  });
  (function () {
    var e = $('.cart-edge'); if (!e) return;
    var pts = ['100% 0'], n = 60;
    for (var i = 0; i <= n; i++) pts.push(rand(0, 12).toFixed(1) + 'px ' + (i / n * 100).toFixed(2) + '%');
    pts.push('100% 100%');
    e.style.clipPath = 'polygon(' + pts.join(',') + ')';
  })();

  /* ---------------------------------------------------------
     Ransom-note lettering
     --------------------------------------------------------- */
  var RANSOM = [
    'background:#EE4B2B;color:#FFFDF8;font-family:var(--display)',
    'background:#F8E08E;color:#16141A;font-family:var(--body);font-weight:900;font-style:italic',
    'background:#1E40D8;color:#FFFDF8;font-family:var(--body);font-weight:900',
    'background:#FFFDF8;color:#16141A;font-family:var(--display)',
    'background:#FFFDF8;color:#EE4B2B;font-family:Georgia,serif;font-style:italic;font-weight:700',
    'background:#F3EEE3;color:#1E40D8;font-family:var(--display)'
  ];
  $$('[data-ransom]').forEach(function (el) {
    var txt = el.getAttribute('data-ransom'), html = '', k = 0;
    el.setAttribute('aria-label', txt);
    txt.split('').forEach(function (ch) {
      if (ch === ' ') { html += '<span class="sp" aria-hidden="true"></span>'; return; }
      var st = RANSOM[(k * 7 + Math.floor(Math.random() * 3)) % RANSOM.length];
      html += '<span class="rl" aria-hidden="true" style="' + st + ';transform:rotate(' + rand(-7, 7).toFixed(1) + 'deg) translateY(' + rand(-4, 4).toFixed(1) + 'px);font-size:' + rand(.9, 1.15).toFixed(2) + 'em">' + ch + '</span>';
      k++;
    });
    el.innerHTML = html;
  });

  /* ---------------------------------------------------------
     Reveal + scribble drawing on view
     --------------------------------------------------------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in', 'drawn'); io.unobserve(en.target); }
      });
    }, { threshold: .18, rootMargin: '0px 0px -40px 0px' });
    $$('.pop, .note').forEach(function (el) { io.observe(el); });
  } else {
    $$('.pop, .note').forEach(function (el) { el.classList.add('in', 'drawn'); });
  }

  /* ---------------------------------------------------------
     Oversized, cropped headlines that stretch with scroll
     --------------------------------------------------------- */
  var stretchEls = $$('[data-stretch]').map(function (el) {
    return { el: el, inner: el.firstElementChild, f: parseFloat(el.getAttribute('data-stretch')) || 1.6, anchor: 0 };
  });
  function measureStretch() {
    var vh = window.innerHeight, sy = window.scrollY;
    stretchEls.forEach(function (s) {
      var top = s.el.getBoundingClientRect().top + sy;
      s.anchor = Math.max(0, top - vh * .95);
    });
  }
  var ticking = false;
  function updateStretch() {
    ticking = false;
    var vh = window.innerHeight, y = window.scrollY;
    stretchEls.forEach(function (s) {
      var p = Math.min(1, Math.max(0, (y - s.anchor) / (vh * 1.1)));
      var e = p * p * (3 - 2 * p);
      s.inner.style.setProperty('--sy', (1 + (s.f - 1) * e).toFixed(3));
      s.inner.style.setProperty('--sx', (1 - .05 * e).toFixed(3));
    });
  }
  if (!reduceMotion) {
    measureStretch(); updateStretch();
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(updateStretch); } }, { passive: true });
    window.addEventListener('resize', function () { measureStretch(); updateStretch(); });
    window.addEventListener('load', function () { measureStretch(); updateStretch(); });
  }

  /* ---------------------------------------------------------
     Toast
     --------------------------------------------------------- */
  var toastEl = $('[data-toast]'), toastT;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  }

  /* ---------------------------------------------------------
     Cart state + bundle rule (top + bottom + layer = 10% off)
     --------------------------------------------------------- */
  var CART_KEY = 'ep_zine_cart_v1';
  var FREE_SHIP = 150;
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { cart = []; }
  cart = cart.filter(function (l) { return BY_ID[l.id] && l.qty > 0; });

  function saveCart() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} }
  function addToCart(id, qty, silent) {
    var line = cart.find(function (l) { return l.id === id; });
    if (line) line.qty += qty || 1; else cart.push({ id: id, qty: qty || 1 });
    saveCart(); renderCart();
    if (!silent) bumpBag();
  }
  function setQty(id, qty) {
    cart = cart.map(function (l) { return l.id === id ? { id: id, qty: qty } : l; }).filter(function (l) { return l.qty > 0; });
    saveCart(); renderCart();
  }
  function totals() {
    var sub = 0, units = { top: [], bottom: [], layer: [] }, count = 0;
    cart.forEach(function (l) {
      var p = BY_ID[l.id]; sub += p.price * l.qty; count += l.qty;
      for (var i = 0; i < l.qty; i++) units[p.type].push(p.price);
    });
    ['top', 'bottom', 'layer'].forEach(function (t) { units[t].sort(function (a, b) { return b - a; }); });
    var sets = Math.min(units.top.length, units.bottom.length, units.layer.length), save = 0;
    for (var s = 0; s < sets; s++) save += (units.top[s] + units.bottom[s] + units.layer[s]) * .1;
    return { sub: sub, save: Math.round(save), total: sub - Math.round(save), count: count };
  }
  function bumpBag() {
    var b = $('.bag-btn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
  }

  var cartEl = $('[data-cart]'), overlay = $('[data-cart-overlay]'), lastFocus = null;
  function openCart() {
    lastFocus = document.activeElement;
    overlay.hidden = false;
    requestAnimationFrame(function () { overlay.classList.add('show'); cartEl.classList.add('open'); });
    cartEl.setAttribute('aria-hidden', 'false'); cartEl.removeAttribute('inert');
    document.body.classList.add('cart-open');
    setTimeout(function () { var c = $('[data-close-cart]'); if (c) c.focus(); }, 60);
  }
  function closeCart() {
    overlay.classList.remove('show'); cartEl.classList.remove('open');
    cartEl.setAttribute('aria-hidden', 'true'); cartEl.setAttribute('inert', '');
    document.body.classList.remove('cart-open');
    setTimeout(function () { overlay.hidden = true; }, 350);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$('[data-open-cart]').forEach(function (b) { b.addEventListener('click', openCart); });
  $('[data-close-cart]').addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && cartEl.classList.contains('open')) closeCart(); });

  function renderCart() {
    var t = totals();
    $$('[data-cart-count]').forEach(function (el) { el.textContent = t.count; });
    $('[data-cart-count-2]').textContent = '(' + t.count + ')';
    var list = $('[data-cart-items]');
    list.innerHTML = cart.map(function (l) {
      var p = BY_ID[l.id];
      return '<li class="c-item">' +
        '<div class="c-thumb bg-' + p.bg + '" style="background:' + bgColor(p.bg) + '">' + stickerHTML(p, -4) + '</div>' +
        '<div><p class="c-name">' + p.name + '</p><p class="c-meta">' + TYPE_LABEL[p.type] + ' · one size fits most</p>' +
        '<div class="qty"><button type="button" data-dec="' + p.id + '" aria-label="Decrease quantity of ' + p.name + '">−</button><span>' + l.qty + '</span><button type="button" data-inc="' + p.id + '" aria-label="Increase quantity of ' + p.name + '">+</button></div></div>' +
        '<div class="c-right"><span class="c-price">' + money(p.price * l.qty) + '</span><button class="c-remove" type="button" data-remove="' + p.id + '">Remove</button></div>' +
        '</li>';
    }).join('');
    $('[data-cart-empty]').hidden = cart.length > 0;

    $('[data-subtotal]').textContent = money(t.sub);
    var bl = $('[data-bundle-line]');
    bl.hidden = t.save <= 0;
    $('[data-bundle-save]').textContent = '-' + money(t.save);
    $('[data-checkout]').textContent = t.count ? 'Checkout · ' + money(t.total) : 'Checkout';
    $('[data-pay4]').textContent = money(t.total / 4);

    var left = FREE_SHIP - t.total;
    $('[data-ship-msg]').innerHTML = left > 0
      ? "You're <b>" + money(left) + '</b> away from free shipping'
      : "✂ You've unlocked <b>free shipping</b>!";
    $('[data-ship-fill]').style.width = Math.min(100, t.total / FREE_SHIP * 100) + '%';
    renderUpsell();
  }
  function bgColor(bg) {
    return { butter: '#F8E08E', pink: '#F6CBBE', sky: '#C9D4FA', paper: '#E9E1D0' }[bg] || '#E9E1D0';
  }
  function renderUpsell() {
    var inCart = {}, have = { top: 0, bottom: 0, layer: 0 };
    cart.forEach(function (l) { inCart[l.id] = 1; have[BY_ID[l.id].type] += l.qty; });
    var missing = ['layer', 'bottom', 'top'].filter(function (t) { return cart.length && !have[t]; });
    var pool = PRODUCTS.filter(function (p) { return !inCart[p.id]; });
    pool.sort(function (a, b) {
      var am = missing.indexOf(a.type) > -1 ? 0 : 1, bm = missing.indexOf(b.type) > -1 ? 0 : 1;
      return am - bm || (b.best ? 1 : 0) - (a.best ? 1 : 0);
    });
    $('[data-upsell]').innerHTML = pool.slice(0, 6).map(function (p) {
      return '<div class="u-card"><div class="u-art" style="background:' + bgColor(p.bg) + '">' + stickerHTML(p, -5) + '</div>' +
        '<p class="u-name">' + p.name + '</p><div class="u-row"><b>' + money(p.price) + '</b><button class="u-add" type="button" data-upadd="' + p.id + '" aria-label="Add ' + p.name + ' to bag">+</button></div></div>';
    }).join('');
  }
  cartEl.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var id;
    if ((id = b.getAttribute('data-inc'))) setQty(id, cart.find(function (l) { return l.id === id; }).qty + 1);
    else if ((id = b.getAttribute('data-dec'))) setQty(id, cart.find(function (l) { return l.id === id; }).qty - 1);
    else if ((id = b.getAttribute('data-remove'))) { setQty(id, 0); toast('Removed from your bag'); }
    else if ((id = b.getAttribute('data-upadd'))) { addToCart(id, 1); toast(BY_ID[id].name + ' stuck in your bag ✂'); }
    else if (b.hasAttribute('data-checkout')) toast(cart.length ? 'Concept site: checkout is switched off' : 'Your bag is empty, add a piece first');
    else if (b.hasAttribute('data-empty-spin')) { closeCart(); document.getElementById('slot').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); setTimeout(spin, 900); }
  });
  renderCart();

  /* ---------------------------------------------------------
     Shop grid
     --------------------------------------------------------- */
  var grid = $('[data-grid]');
  function renderGrid(filter) {
    var list = filter === 'best' ? PRODUCTS.filter(function (p) { return p.best; }) : PRODUCTS.filter(function (p) { return p.type === filter; });
    grid.innerHTML = list.map(function (p, i) {
      var r = [-2, 1.5, -1, 2.2][i % 4];
      return '<article class="p-card enter" style="--r:' + r + 'deg;animation-delay:' + (i * 60) + 'ms">' +
        '<div class="p-paper" data-torn><div class="p-art bg-' + p.bg + '" style="background:' + bgColor(p.bg) + '">' + stickerHTML(p, [-8, 6, -4, 9][i % 4]) + '</div>' +
        '<div class="p-info"><h3>' + p.name + '</h3><p class="p-meta">' + TYPE_LABEL[p.type] + ' · ' + p.vibe + '</p>' +
        '<div class="p-row"><b>' + money(p.price) + '</b><button class="add-btn" type="button" data-add="' + p.id + '">Add +</button></div></div></div>' +
        '<span class="tape t-top"></span>' + (p.best && i % 3 === 0 ? '<span class="p-badge">Most clipped</span>' : '') +
        '</article>';
    }).join('');
    applyTorn(grid);
  }
  renderGrid('best');
  $$('[data-filter]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      $$('[data-filter]').forEach(function (c) { c.classList.remove('is-on'); c.setAttribute('aria-selected', 'false'); });
      chip.classList.add('is-on'); chip.setAttribute('aria-selected', 'true');
      renderGrid(chip.getAttribute('data-filter'));
    });
  });
  grid.addEventListener('click', function (e) {
    var b = e.target.closest('[data-add]'); if (!b) return;
    var id = b.getAttribute('data-add');
    addToCart(id, 1);
    b.classList.add('added'); b.textContent = 'Added ✓';
    setTimeout(function () { b.classList.remove('added'); b.textContent = 'Add +'; }, 1600);
    openCart();
  });

  /* ---------------------------------------------------------
     OUTFIT SLOT MACHINE
     --------------------------------------------------------- */
  var machine = $('[data-machine]');
  var REPEAT = 10;
  var reels = $$('[data-reel]').map(function (el) {
    var type = el.getAttribute('data-reel');
    var items = PRODUCTS.filter(function (p) { return p.type === type; });
    var strip = $('[data-strip]', el), html = '';
    for (var r = 0; r < REPEAT; r++) {
      items.forEach(function (p, i) {
        html += '<div class="reel-item" style="background:' + bgColor(p.bg) + '"' + (r === 1 ? '' : ' aria-hidden="true"') + '>' +
          '<div class="sticker" style="--r:' + ((i % 2 ? 1 : -1) * (3 + i)) + 'deg">' + garmentSVG(p, false) + '</div>' +
          '<span class="r-tag">' + p.name + '</span></div>';
      });
    }
    strip.innerHTML = html;
    return { el: el, type: type, items: items, strip: strip, idx: 0, pos: 0, locked: false, lockBtn: $('[data-lock]', el) };
  });
  var N = 6;
  function reelH(reel) { return reel.strip.firstElementChild.offsetHeight; }
  function setPos(reel, pos) {
    reel.pos = pos;
    reel.strip.style.transform = 'translate3d(0,' + (-pos * reelH(reel)).toFixed(1) + 'px,0)';
  }
  function settle(reel, idx) { reel.idx = idx; setPos(reel, N + idx); }
  reels.forEach(function (r) { settle(r, Math.floor(Math.random() * N)); });
  window.addEventListener('resize', function () { reels.forEach(function (r) { setPos(r, r.pos); }); });

  reels.forEach(function (reel) {
    reel.lockBtn.addEventListener('click', function () {
      if (spinning) return;
      reel.locked = !reel.locked;
      reel.el.classList.toggle('locked', reel.locked);
      reel.lockBtn.setAttribute('aria-pressed', String(reel.locked));
      reel.lockBtn.querySelector('.lock-txt').textContent = reel.locked ? 'Locked' : 'Lock';
      var allLocked = reels.every(function (r) { return r.locked; });
      if (allLocked) toast('All three locked. Unlock one to spin again');
    });
  });

  function easeOutBack(t) { var c1 = 0.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); }
  function tweenReel(reel, from, to, dur) {
    return new Promise(function (resolve) {
      if (reduceMotion) { resolve(); return; }
      var start = null;
      reel.strip.style.filter = 'blur(1.4px)';
      function step(ts) {
        if (start === null) start = ts;
        var t = Math.min(1, (ts - start) / dur);
        setPos(reel, from + (to - from) * easeOutBack(t));
        if (t > .72) reel.strip.style.filter = '';
        if (t < 1) requestAnimationFrame(step); else resolve();
      }
      requestAnimationFrame(step);
    });
  }

  var spinning = false, pulls = 0, history = [];
  var LOOK_A = ['Saturday', 'Gallery', 'Late-Night', 'Corner-Shop', 'Studio', 'Sunday', 'Rooftop', 'Flea-Market', 'Matinee', 'Bike-Lane'];
  var LOOK_B = ['Errand', 'Opening', 'Crush', 'Rebel', 'Mixtape', 'Daydream', 'Rumour', 'Detour', 'Encore'];

  function currentLook() { return reels.map(function (r) { return r.items[r.idx]; }); }

  function spin() {
    if (spinning) return;
    var active = reels.filter(function (r) { return !r.locked; });
    if (!active.length) { toast('All three locked. Unlock one to spin again'); return; }
    spinning = true;
    machine.classList.add('spinning');
    var lever = $('[data-lever]'), btn = $('[data-spin]');
    lever.classList.add('pulled'); btn.classList.add('pressed'); btn.disabled = true;
    setTimeout(function () { lever.classList.remove('pulled'); btn.classList.remove('pressed'); }, 380);

    var jobs = active.map(function (reel, k) {
      var target = Math.floor(Math.random() * N);
      if (target === reel.idx && Math.random() < .7) target = (target + 1 + Math.floor(Math.random() * (N - 1))) % N;
      var from = N + reel.idx, to = N * (2 + k + 2) + target;
      reel.el.classList.remove('landed');
      return tweenReel(reel, from, to, 1300 + k * 520).then(function () {
        settle(reel, target);
        reel.el.classList.add('landed');
        setTimeout(function () { reel.el.classList.remove('landed'); }, 400);
      });
    });
    Promise.all(jobs).then(function () {
      spinning = false; btn.disabled = false;
      machine.classList.remove('spinning');
      pulls++;
      history.unshift(reels.map(function (r) { return r.idx; }));
      history = history.slice(0, 5);
      updateReceipt(true);
    });
  }

  function updateReceipt(fromSpin) {
    var look = currentLook();
    var i0 = reels[0].idx, i1 = reels[1].idx, i2 = reels[2].idx;
    var name = 'The ' + LOOK_A[(i0 * 3 + i1 * 5 + i2) % LOOK_A.length] + ' ' + LOOK_B[(i0 + i1 * 2 + i2 * 4) % LOOK_B.length];
    var nameEl = $('[data-look-name]');
    nameEl.textContent = name;
    if (fromSpin) { nameEl.classList.remove('flash'); void nameEl.offsetWidth; nameEl.classList.add('flash'); }
    $('[data-pulls]').textContent = pulls + 1;
    $('[data-receipt-items]').innerHTML = look.map(function (p) {
      return '<li><span class="mini" style="background:' + bgColor(p.bg) + '">' + garmentSVG(p, false) + '</span><span>' + p.name + '<small>' + TYPE_LABEL[p.type] + ' · ' + p.vibe + '</small></span><span>' + money(p.price) + '</span></li>';
    }).join('');
    var total = look.reduce(function (s, p) { return s + p.price; }, 0);
    $('[data-look-total]').textContent = money(total);
    $('[data-look-save]').textContent = money(total * .1);
    $('[data-add-look]').textContent = 'Add whole look · ' + money(total * .9);

    var match = look[0].vibe === look[1].vibe && look[1].vibe === look[2].vibe;
    var stamp = $('[data-match]');
    stamp.hidden = !match;
    if (match && fromSpin) { confetti(); toast('Perfect match! All ' + look[0].vibe + '. Use ZINE10 at checkout'); }

    $('[data-history]').innerHTML = history.map(function (h, i) {
      var items = h.map(function (ix, r) { return reels[r].items[ix]; });
      return '<button class="hist" type="button" data-hist="' + i + '" aria-label="Restore look: ' + items.map(function (p) { return p.name; }).join(', ') + '">' +
        items.map(function (p) { return garmentSVG(p, false); }).join('') + '</button>';
    }).join('');
  }
  updateReceipt(false);

  $('[data-history]').addEventListener('click', function (e) {
    var b = e.target.closest('[data-hist]'); if (!b || spinning) return;
    var h = history[+b.getAttribute('data-hist')];
    reels.forEach(function (r, i) { settle(r, h[i]); r.el.classList.add('landed'); setTimeout(function () { r.el.classList.remove('landed'); }, 400); });
    updateReceipt(true);
  });
  $('[data-spin]').addEventListener('click', spin);
  $('[data-lever]').addEventListener('click', spin);
  $('[data-add-look]').addEventListener('click', function () {
    currentLook().forEach(function (p) { addToCart(p.id, 1, true); });
    bumpBag();
    toast('Whole look added, 10% bundle saving applied ✂');
    openCart();
  });

  function confetti() {
    if (reduceMotion || !Element.prototype.animate) return;
    var colors = ['#EE4B2B', '#1E40D8', '#F8E08E', '#16141A', '#FFFDF8'];
    var rect = machine.getBoundingClientRect();
    for (var i = 0; i < 46; i++) {
      var c = document.createElement('span');
      c.className = 'confetti';
      c.style.background = colors[i % colors.length];
      c.style.clipPath = i % 3 ? 'polygon(0 0,100% 10%,90% 100%,6% 88%)' : 'circle(50%)';
      document.body.appendChild(c);
      var x = rect.left + rect.width / 2, y = rect.top + 60;
      var dx = rand(-260, 260), dy = rand(160, 520);
      c.animate([
        { transform: 'translate(' + x + 'px,' + y + 'px) rotate(0deg)', opacity: 1 },
        { transform: 'translate(' + (x + dx * .6) + 'px,' + (y - rand(80, 200)) + 'px) rotate(' + rand(90, 300) + 'deg)', opacity: 1, offset: .35 },
        { transform: 'translate(' + (x + dx) + 'px,' + (y + dy) + 'px) rotate(' + rand(300, 720) + 'deg)', opacity: 0 }
      ], { duration: rand(1100, 1800), easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = (function (el) { return function () { el.remove(); }; })(c);
    }
  }

  // bulbs
  (function () {
    var b = $('.bulbs'); if (!b) return;
    var h = ''; for (var i = 0; i < 18; i++) h += '<i></i>';
    b.innerHTML = h;
  })();

  /* ---------------------------------------------------------
     LOOKBOOK — curling magazine pages
     --------------------------------------------------------- */
  var book = $('[data-book]'), leaves = $$('[data-leaf]', book), L = leaves.length;
  var k = 0, side = 'right', touched = false;
  var mq = window.matchMedia('(max-width: 760px)');
  leaves[0].classList.add('hint');

  function zSort(active) {
    leaves.forEach(function (lf, i) {
      lf.style.zIndex = lf.classList.contains('flipped') ? 10 + i : 10 + (L - i);
    });
    if (active) active.style.zIndex = 100;
  }
  function renderBook(turned) {
    leaves.forEach(function (lf, i) { lf.classList.toggle('flipped', i < k); });
    zSort(turned);
    if (turned) {
      turned.classList.remove('turning'); void turned.offsetWidth; turned.classList.add('turning');
      setTimeout(function () { turned.classList.remove('turning'); zSort(); }, 1100);
    }
    book.setAttribute('data-pos', k === 0 ? 'closed' : (k === L ? 'end' : 'open'));
    book.setAttribute('data-side', side);
    var label;
    if (mq.matches) {
      var pg = side === 'right' ? 2 * k + 1 : 2 * k;
      label = pg === 1 ? 'Cover' : (pg === 2 * L ? 'Back cover' : 'Page ' + pg + ' of ' + 2 * L);
    } else {
      label = k === 0 ? 'Cover' : (k === L ? 'Back cover' : 'Pages ' + (2 * k) + '–' + (2 * k + 1));
    }
    $('[data-book-page]').textContent = label;
    $('[data-book-prev]').disabled = mq.matches ? (k === 0 && side === 'right') : k === 0;
    $('[data-book-next]').disabled = mq.matches ? (k === L && side === 'left') : k === L;
    leaves.forEach(function (lf, i) {
      lf.querySelectorAll('button, a').forEach(function (el) {
        var visible = mq.matches
          ? (side === 'left' ? i === k - 1 && lf.classList.contains('flipped') : i === k)
          : (i === k - 1 || i === k);
        el.tabIndex = visible ? 0 : -1;
      });
    });
  }
  function stopHint() { if (!touched) { touched = true; leaves[0].classList.remove('hint'); } }
  function next() {
    stopHint();
    if (mq.matches) {
      if (side === 'left' && k < L) { side = 'right'; renderBook(); return; }
      if (side === 'right' && k < L) { var lf = leaves[k]; k++; side = 'left'; renderBook(lf); }
      return;
    }
    if (k < L) { var t = leaves[k]; k++; renderBook(t); }
  }
  function prev() {
    stopHint();
    if (mq.matches) {
      if (side === 'right' && k > 0) { side = 'left'; renderBook(); return; }
      if (side === 'left' && k > 0) { k--; side = 'right'; renderBook(leaves[k]); }
      return;
    }
    if (k > 0) { k--; renderBook(leaves[k]); }
  }
  $('[data-book-next]').addEventListener('click', next);
  $('[data-book-prev]').addEventListener('click', prev);

  var vp = $('[data-book-viewport]'), px = null, py = null;
  vp.addEventListener('pointerdown', function (e) {
    if (e.target.closest('button, a')) return;
    px = e.clientX; py = e.clientY;
  });
  vp.addEventListener('pointerup', function (e) {
    if (px === null) return;
    var dx = e.clientX - px, dy = e.clientY - py; px = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { if (dx < 0) next(); else prev(); return; }
    if (Math.abs(dx) < 8 && Math.abs(dy) < 8) {
      var r = vp.getBoundingClientRect();
      if (e.clientX > r.left + r.width / 2) next(); else prev();
    }
  });
  vp.addEventListener('pointercancel', function () { px = null; });
  vp.addEventListener('dragstart', function (e) { e.preventDefault(); });
  book.addEventListener('click', function (e) {
    var b = e.target.closest('[data-shop]'); if (!b) return;
    var ids = b.getAttribute('data-shop').split(',');
    ids.forEach(function (id) { addToCart(id, 1, true); });
    bumpBag();
    toast(ids.length + ' pieces from this page added ✂');
    openCart();
  });
  document.addEventListener('keydown', function (e) {
    if (cartEl.classList.contains('open')) return;
    var r = vp.getBoundingClientRect();
    if (r.top > window.innerHeight || r.bottom < 0) return;
    if (e.target.closest('input, textarea')) return;
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });
  if (mq.addEventListener) mq.addEventListener('change', function () { side = k === 0 ? 'right' : 'left'; renderBook(); });
  renderBook();

  /* ---------------------------------------------------------
     Menu, search, newsletter
     --------------------------------------------------------- */
  var menuBtn = $('[data-menu]'), menu = $('[data-mobile-menu]');
  menuBtn.addEventListener('click', function () {
    var open = menu.hidden;
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) { menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); }
  });
  $('.search-btn').addEventListener('click', function () { toast('Search lands in the full build ✂'); });

  $('[data-club]').addEventListener('submit', function (e) {
    e.preventDefault();
    var input = $('#club-email'), msg = $('[data-club-msg]');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim())) {
      msg.textContent = 'hmm, that email looks off. try again?';
      msg.classList.add('err'); input.focus(); return;
    }
    msg.classList.remove('err');
    msg.textContent = "you're in! code CUT10 is on its way ✂";
    input.value = '';
  });
})();
