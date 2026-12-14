/* ARC. Brow Science — Concept v2 "Warm Luxe" — shared JS (homepage + PDP) */
(function () {
  'use strict';

  /* ---------- Catalogue (placeholder names & prices) ---------- */
  var UNIT = 29;
  var PDP_URL = document.body.getAttribute('data-pdp') || 'product/index.html';
  var P = {
    single: { name: 'ARC. Lamination Recovery Serum', variant: 'Single · 10 ml', price: 29, units: 1, kind: 'serum' },
    duo:    { name: 'ARC. Recovery Serum — Duo', variant: '2 × 10 ml', price: 54, units: 2, kind: 'serum' },
    artist: { name: 'ARC. Recovery Serum — Artist Pack', variant: '3 × 10 ml · Most popular', price: 78, units: 3, kind: 'serum' },
    salon:  { name: 'ARC. Recovery Serum — Salon Pack', variant: '6 × 10 ml · Best value', price: 144, units: 6, kind: 'serum' },
    cards:  { name: 'Client Aftercare Cards', variant: 'Pack of 50 · concept', price: 6, units: 0, kind: 'cards' },
    spoolie:{ name: 'Pro Spoolie Set', variant: 'Set of 10 · concept', price: 8, units: 0, kind: 'spoolie' }
  };
  var THRESHOLD = 75;
  var KEY = 'arc-v2-cart';

  function money(n) { return '£' + (Math.round(n * 100) % 100 === 0 ? n.toFixed(0) : n.toFixed(2)); }
  function saving(id) { var p = P[id]; return p.units ? Math.max(0, p.units * UNIT - p.price) : 0; }

  /* ---------- SVG art ---------- */
  var uid = 0;
  function bottle(opts) {
    opts = opts || {};
    var i = 'b' + (++uid);
    var tilt = opts.tilt ? ' transform="rotate(' + opts.tilt + ' 60 160)"' : '';
    var noCap = opts.noCap;
    return '<svg viewBox="0 0 120 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><defs>' +
      '<linearGradient id="g' + i + '" x1="0" x2="1"><stop offset="0" stop-color="#3a271d"/><stop offset=".22" stop-color="#7a5642"/><stop offset=".42" stop-color="#b88e6c"/><stop offset=".62" stop-color="#8a6450"/><stop offset="1" stop-color="#2f2018"/></linearGradient>' +
      '<linearGradient id="c' + i + '" x1="0" x2="1"><stop offset="0" stop-color="#8f7048"/><stop offset=".3" stop-color="#e9d2a6"/><stop offset=".5" stop-color="#f8ead0"/><stop offset=".72" stop-color="#c8a97e"/><stop offset="1" stop-color="#7c6040"/></linearGradient>' +
      '<linearGradient id="r' + i + '" x1="0" x2="1"><stop offset="0" stop-color="#1c130e"/><stop offset=".35" stop-color="#4a362b"/><stop offset=".55" stop-color="#5d463a"/><stop offset="1" stop-color="#140d09"/></linearGradient>' +
      '<linearGradient id="l' + i + '" x1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf6ee"/><stop offset="1" stop-color="#efe5d7"/></linearGradient>' +
      '<radialGradient id="s' + i + '" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#2b1e17" stop-opacity=".35"/><stop offset="1" stop-color="#2b1e17" stop-opacity="0"/></radialGradient>' +
      '</defs><g' + tilt + '>' +
      (opts.shadow === false ? '' : '<ellipse cx="60" cy="292" rx="54" ry="7" fill="url(#s' + i + ')"/>') +
      '<path d="M40 104H80V118C80 128 106 130 106 146V276Q106 290 92 290H28Q14 290 14 276V146C14 130 40 128 40 118Z" fill="url(#g' + i + ')"/>' +
      '<path d="M22 146C22 138 30 134 36 132V280H30Q22 280 22 272Z" fill="#fff" opacity=".16"/>' +
      '<rect x="94" y="150" width="4" height="118" rx="2" fill="#fff" opacity=".14"/>' +
      '<rect x="24" y="166" width="72" height="100" rx="5" fill="url(#l' + i + ')"/>' +
      '<rect x="28" y="170" width="64" height="92" rx="3" fill="none" stroke="#c8a97e" stroke-width=".6"/>' +
      '<text x="60" y="203" text-anchor="middle" font-family="Cormorant Garamond, serif" font-weight="700" font-size="25" fill="#2b1e17" letter-spacing=".5">ARC.</text>' +
      '<text x="60" y="216" text-anchor="middle" font-family="Cormorant Garamond, serif" font-style="italic" font-size="9.5" fill="#8a7060">Brow Science</text>' +
      '<line x1="44" x2="76" y1="225" y2="225" stroke="#c8a97e" stroke-width=".6"/>' +
      '<text x="60" y="236" text-anchor="middle" font-family="Jost, sans-serif" font-size="5" letter-spacing="1.4" fill="#2b1e17">LAMINATION</text>' +
      '<text x="60" y="244" text-anchor="middle" font-family="Jost, sans-serif" font-size="5" letter-spacing="1.4" fill="#2b1e17">RECOVERY SERUM</text>' +
      '<text x="60" y="256" text-anchor="middle" font-family="Jost, sans-serif" font-size="4.2" letter-spacing=".8" fill="#8a7060">10 ml · 0.34 fl oz</text>' +
      (noCap ? '<rect x="38" y="98" width="44" height="8" rx="2" fill="url(#c' + i + ')"/>' :
      '<path d="M45 80V32C45 10 75 10 75 32V80Z" fill="url(#r' + i + ')"/>' +
      '<path d="M50 74V34C50 22 55 17 58 16C54 22 54 28 54 34V74Z" fill="#fff" opacity=".18"/>' +
      '<rect x="36" y="76" width="48" height="31" rx="4" fill="url(#c' + i + ')"/>' +
      '<g stroke="#7c6040" stroke-width=".6" opacity=".45"><line x1="36" x2="84" y1="82" y2="82"/><line x1="36" x2="84" y1="86" y2="86"/><line x1="36" x2="84" y1="90" y2="90"/><line x1="36" x2="84" y1="94" y2="94"/><line x1="36" x2="84" y1="98" y2="98"/></g>' +
      '<rect x="40" y="77" width="6" height="29" rx="2" fill="#fff" opacity=".35"/>') +
      '</g></svg>';
  }

  function seeded(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

  function browHairs(healthy, seed) {
    var r = seeded(seed || 7), r2 = seeded(99), out = '';
    for (var k = 0; k < 420; k++) {
      var t = Math.pow(r(), 0.9);
      var x = 150 + t * 500;
      // brow arch: rises to peak at ~65%, then tails down
      var peak = .65, archY = t < peak ? 250 - (t / peak) * 62 : 188 + ((t - peak) / (1 - peak)) * 52;
      var thick = (t < .15 ? 30 + t * 120 : t < peak ? 48 : 48 - (t - peak) * 110);
      var y = archY + (r() - .5) * thick;
      var len = 22 + r() * 22 - t * 8;
      var jitter = r() - .5, bend = r() - .5;
      var ang = healthy ? (t < .2 ? -88 : -78 + t * 52) + jitter * 10 : (-35 + t * 20) + jitter * 95;
      var rad = ang * Math.PI / 180;
      var x2 = x + Math.cos(rad) * len, y2 = y + Math.sin(rad) * len;
      var cx = (x + x2) / 2 + (healthy ? 3 + bend * 2 : bend * 16), cy = (y + y2) / 2 + (healthy ? -1 : bend * 12);
      var shade = r2();
      var col = healthy ? (shade > .75 ? '#5a3d2c' : '#33231a') : (shade > .5 ? '#8a7466' : '#6c574b');
      var sw = healthy ? 1.5 + shade * .6 : 1.1 + shade * .5;
      out += '<path d="M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '" stroke="' + col + '" stroke-width="' + sw.toFixed(2) + '" stroke-linecap="round" fill="none" opacity="' + (healthy ? .9 : .7) + '"/>';
      if (healthy && shade > .8) out += '<path d="M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '" stroke="#f0d6b4" stroke-width=".5" fill="none" opacity=".55" stroke-dasharray="0 6 10 40"/>';
      if (!healthy && shade > .85) out += '<path d="M' + x2.toFixed(1) + ' ' + y2.toFixed(1) + 'l' + (4 + bend * 6).toFixed(1) + ' ' + (-3 + jitter * 6).toFixed(1) + '" stroke="#8a7466" stroke-width=".8" fill="none" opacity=".6"/>';
    }
    return out;
  }

  function scene(name) {
    var i = 's' + (++uid);
    var bg = '<defs><radialGradient id="bg' + i + '" cx=".5" cy=".2" r=".9"><stop offset="0" stop-color="#fbf3e8"/><stop offset=".6" stop-color="#e5d5c3"/><stop offset="1" stop-color="#cdb7a1"/></radialGradient></defs><rect width="400" height="500" fill="url(#bg' + i + ')"/>';
    var open = '<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">';
    switch (name) {
      case 'front':
        return open + bg + '<ellipse cx="200" cy="470" rx="150" ry="34" fill="#f2e8dc"/><ellipse cx="200" cy="462" rx="150" ry="30" fill="#efe3d5" stroke="#fff" stroke-opacity=".7"/>' +
          '<circle cx="200" cy="215" r="135" fill="none" stroke="#fff" stroke-opacity=".5"/><g transform="translate(132 150) scale(1.14)">' + inner(bottle({ shadow: true })) + '</g></svg>';
      case 'dropper':
        return open + bg + '<g transform="translate(70 175) scale(1.0)">' + inner(bottle({ noCap: true })) + '</g>' +
          '<g transform="rotate(18 270 200)"><path d="M255 60V108C255 84 285 84 285 108V60Z" fill="none"/><path d="M256 110V62C256 42 284 42 284 62V110Z" fill="#3a2a21"/><rect x="247" y="108" width="46" height="26" rx="4" fill="#d9bf95"/><rect x="266" y="134" width="8" height="170" rx="4" fill="#fff" fill-opacity=".45" stroke="#fff" stroke-opacity=".7"/><rect x="267.5" y="220" width="5" height="80" rx="2.5" fill="#c99d66" opacity=".8"/></g>' +
          '<path d="M300 350c0-14 12-26 12-26s12 12 12 26a12 12 0 0 1-24 0Z" fill="#c8a97e" opacity=".85"/><ellipse cx="309" cy="352" rx="3" ry="5" fill="#fff" opacity=".6"/></svg>';
      case 'texture':
        return open + '<defs><radialGradient id="t' + i + '" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff7ea"/><stop offset=".5" stop-color="#e6c79c"/><stop offset="1" stop-color="#a77d52"/></radialGradient></defs><rect width="400" height="500" fill="#e9dccd"/>' +
          '<path d="M60 330C80 230 180 210 230 240S360 260 350 340 210 430 140 410 50 380 60 330Z" fill="url(#t' + i + ')" opacity=".95"/>' +
          '<path d="M110 300C140 260 200 250 240 262" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".45" fill="none"/>' +
          '<circle cx="290" cy="170" r="26" fill="url(#t' + i + ')"/><circle cx="282" cy="162" r="7" fill="#fff" opacity=".6"/>' +
          '<circle cx="120" cy="150" r="14" fill="url(#t' + i + ')"/><circle cx="116" cy="146" r="4" fill="#fff" opacity=".6"/>' +
          '<text x="200" y="470" text-anchor="middle" font-family="Jost, sans-serif" font-size="11" letter-spacing="3" fill="#8a7060">SILK-WEIGHT · NON-GREASY</text></svg>';
      case 'box':
        return open + bg + '<g transform="translate(110 70)"><path d="M0 40L90 0L180 40V380H0Z" fill="#2b1e17"/><path d="M0 40L90 0L180 40L90 80Z" fill="#4a362b"/><rect x="0" y="40" width="180" height="340" fill="#2b1e17"/>' +
          '<rect x="16" y="70" width="148" height="290" rx="70" ry="70" fill="none" stroke="#c8a97e" stroke-width="1"/>' +
          '<text x="90" y="170" text-anchor="middle" font-family="Cormorant Garamond, serif" font-weight="700" font-size="44" fill="#f6f0e8">ARC.</text>' +
          '<text x="90" y="196" text-anchor="middle" font-family="Cormorant Garamond, serif" font-style="italic" font-size="17" fill="#c8a97e">Brow Science</text>' +
          '<text x="90" y="250" text-anchor="middle" font-family="Jost, sans-serif" font-size="8" letter-spacing="2.5" fill="#eadfd2">LAMINATION</text>' +
          '<text x="90" y="264" text-anchor="middle" font-family="Jost, sans-serif" font-size="8" letter-spacing="2.5" fill="#eadfd2">RECOVERY SERUM</text>' +
          '<text x="90" y="330" text-anchor="middle" font-family="Jost, sans-serif" font-size="7" letter-spacing="2" fill="#b9a595">PROFESSIONAL USE ONLY</text></g>' +
          '<g transform="translate(275 300) scale(.55)">' + inner(bottle({})) + '</g></svg>';
      case 'brow':
        return '<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><defs><radialGradient id="sk' + i + '" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#f1d9c3"/><stop offset="1" stop-color="#d4b096"/></radialGradient></defs><rect width="800" height="400" fill="url(#sk' + i + ')"/>' + browHairs(true, 11) + '<path d="M260 380Q400 330 560 372" stroke="#b28a70" stroke-width="2" fill="none" opacity=".5"/></svg>';
      case 'before':
      case 'after':
        var h = name === 'after';
        return '<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><defs><radialGradient id="sk' + i + '" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="' + (h ? '#f3dcc6' : '#e8d3c1') + '"/><stop offset="1" stop-color="' + (h ? '#d6b298' : '#c9ac96') + '"/></radialGradient></defs><rect width="800" height="400" fill="url(#sk' + i + ')"/>' + browHairs(h, 11) + (h ? '' : '<rect width="800" height="400" fill="#cfc4ba" opacity=".18"/>') + '<path d="M240 390Q400 340 580 384" stroke="#a9826a" stroke-width="2" fill="none" opacity=".45"/></svg>';
      case 'cuticle':
        var scales = '', scales2 = '';
        for (var s = 0; s < 9; s++) {
          scales += '<path d="M' + (30 + s * 34) + ' 60q16 -6 34 0" stroke="#8a7060" stroke-width="1.4" fill="none"/>';
          scales2 += '<path d="M' + (30 + s * 34) + ' 160l' + (18 + (s % 3) * 4) + ' -' + (10 + (s % 2) * 8) + '" stroke="#8a7060" stroke-width="1.4" fill="none"/>';
        }
        return '<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
          '<defs><linearGradient id="h' + i + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b4e3c"/><stop offset=".4" stop-color="#a27f66"/><stop offset="1" stop-color="#4b3529"/></linearGradient><linearGradient id="d' + i + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a38c7c"/><stop offset="1" stop-color="#7e6a5e"/></linearGradient></defs>' +
          '<rect x="20" y="50" width="320" height="26" rx="13" fill="url(#h' + i + ')"/>' + scales + '<rect x="40" y="54" width="260" height="4" rx="2" fill="#fff" opacity=".35"/>' +
          '<text x="20" y="34" font-family="Jost, sans-serif" font-size="10" letter-spacing="2" fill="#8a7060">CUTICLE SEALED · HYDRATED</text>' +
          '<rect x="20" y="150" width="320" height="22" rx="11" fill="url(#d' + i + ')"/>' + scales2 +
          '<text x="20" y="134" font-family="Jost, sans-serif" font-size="10" letter-spacing="2" fill="#8a7060">CUTICLE LIFTED · MOISTURE ESCAPING</text>' +
          '<g fill="#c8a97e" opacity=".8"><circle cx="120" cy="190" r="3"/><circle cx="190" cy="196" r="2"/><circle cx="260" cy="188" r="2.5"/></g></svg>';
      case 'cards':
        return '<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="10" y="14" width="34" height="40" rx="3" fill="#c8a97e" transform="rotate(-8 27 34)"/><rect x="16" y="8" width="34" height="40" rx="3" fill="#fbf7f1" stroke="#b9a595"/><text x="33" y="27" text-anchor="middle" font-family="Cormorant Garamond, serif" font-weight="700" font-size="10" fill="#2b1e17">ARC.</text><line x1="23" x2="43" y1="33" y2="33" stroke="#b9a595"/><line x1="23" x2="39" y1="38" y2="38" stroke="#b9a595"/></svg>';
      case 'spoolie':
        return '<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g transform="rotate(-40 30 30)"><rect x="27.5" y="26" width="5" height="32" rx="2.5" fill="#2b1e17"/><rect x="28.8" y="10" width="2.4" height="18" fill="#c8a97e"/><g stroke="#2b1e17" stroke-width="1.2">' +
          (function () { var o = ''; for (var y = 4; y < 26; y += 2) o += '<line x1="' + (24 + (y % 4 ? 1 : 0)) + '" x2="' + (36 - (y % 4 ? 1 : 0)) + '" y1="' + y + '" y2="' + y + '"/>'; return o; })() + '</g></g></svg>';
    }
    return '';
  }
  function inner(svg) { return svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, ''); }
  function bottles(n, cls) { var o = ''; for (var k = 0; k < n; k++) o += '<span' + (cls ? ' class="' + cls + '"' : '') + '>' + bottle({ shadow: false }) + '</span>'; return o; }
  function thumbFor(id) {
    var p = P[id];
    if (p.kind === 'serum') return '<div class="line__img">' + bottles(Math.min(p.units, 3)) + '</div>';
    return '<div class="line__img line__img--addon">' + scene(p.kind) + '</div>';
  }

  function paintArt(root) {
    (root || document).querySelectorAll('[data-bottle]').forEach(function (el) { if (!el.dataset.painted) { el.innerHTML = bottle({ shadow: el.dataset.bottle !== 'noshadow' }); el.dataset.painted = 1; } });
    (root || document).querySelectorAll('[data-bottles]').forEach(function (el) { if (!el.dataset.painted) { el.innerHTML = bottles(+el.dataset.bottles); el.dataset.painted = 1; } });
    (root || document).querySelectorAll('[data-scene]').forEach(function (el) { if (!el.dataset.painted) { el.innerHTML = scene(el.dataset.scene); el.dataset.painted = 1; } });
  }

  /* ---------- Cart state ---------- */
  var cart = load();
  function load() {
    try { var c = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(c) ? c.filter(function (l) { return P[l.id] && l.qty > 0; }) : []; }
    catch (e) { return []; }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) { /* private mode */ } }
  function find(id) { for (var k = 0; k < cart.length; k++) if (cart[k].id === id) return cart[k]; return null; }
  function add(id, qty) { var l = find(id); if (l) l.qty += qty; else cart.push({ id: id, qty: qty }); commit(); }
  function setQty(id, qty) { var l = find(id); if (!l) return; l.qty = qty; if (qty <= 0) cart = cart.filter(function (x) { return x.id !== id; }); commit(); }
  function count() { return cart.reduce(function (a, l) { return a + l.qty; }, 0); }
  function subtotal() { return cart.reduce(function (a, l) { return a + P[l.id].price * l.qty; }, 0); }
  function totalSaving() { return cart.reduce(function (a, l) { return a + saving(l.id) * l.qty; }, 0); }
  function commit() { save(); render(); }

  /* ---------- Drawer markup ---------- */
  var ICON_X = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" stroke-width="1.3" fill="none"/></svg>';
  var drawer = document.createElement('div');
  drawer.innerHTML =
    '<div class="cart-overlay" data-close-cart></div>' +
    '<aside class="cart" id="cart" role="dialog" aria-modal="true" aria-labelledby="cart-title" aria-hidden="true" tabindex="-1">' +
      '<div class="cart__head"><h2 id="cart-title">Your <em>bag</em><sup class="js-cart-units"></sup></h2><button class="cart__close" type="button" data-close-cart aria-label="Close bag">' + ICON_X + '</button></div>' +
      '<div class="ship-bar" aria-live="polite"><p class="js-ship-msg"></p><div class="ship-bar__track" role="progressbar" aria-label="Progress to free shipping" aria-valuemin="0" aria-valuemax="' + THRESHOLD + '"><div class="ship-bar__fill"></div></div></div>' +
      '<div class="cart__body js-cart-body"></div>' +
      '<div class="cart__foot">' +
        '<div class="cart__sum"><span>Subtotal</span><strong class="js-subtotal">£0</strong></div>' +
        '<div class="cart__savings js-savings"></div>' +
        '<p class="cart__tax">Trade pricing applied at checkout for verified pro accounts. Taxes & shipping calculated at checkout.</p>' +
        '<button type="button" class="btn btn--block js-checkout">Secure checkout</button>' +
        '<div class="cart__trust"><span>Secure payment</span><span>·</span><span>Pro-only formula</span><span>·</span><span>Easy returns on unopened</span></div>' +
      '</div>' +
    '</aside>' +
    '<div class="toast" role="status" aria-live="polite"></div>';
  while (drawer.firstChild) document.body.appendChild(drawer.firstChild);

  var $cart = document.getElementById('cart');
  var $overlay = document.querySelector('.cart-overlay');
  var $body = $cart.querySelector('.js-cart-body');
  var $toast = document.querySelector('.toast');
  var lastFocus = null;

  function render() {
    var n = count(), sub = subtotal();
    document.querySelectorAll('.cart-count').forEach(function (b) {
      b.textContent = n; b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
    });
    document.querySelectorAll('[data-open-cart]').forEach(function (b) { b.setAttribute('aria-label', 'Open bag, ' + n + ' item' + (n === 1 ? '' : 's')); });
    $cart.querySelector('.js-cart-units').textContent = n ? '(' + n + ')' : '';
    $cart.querySelector('.js-subtotal').textContent = money(sub);
    var sv = totalSaving();
    $cart.querySelector('.js-savings').textContent = sv ? 'You’re saving ' + money(sv) + ' with pack pricing' : '';

    var left = Math.max(0, THRESHOLD - sub), pct = Math.min(100, sub / THRESHOLD * 100);
    var bar = $cart.querySelector('.ship-bar');
    bar.classList.toggle('done', left === 0);
    $cart.querySelector('.js-ship-msg').innerHTML = left === 0 ? '<b>Complimentary tracked shipping</b> is unlocked.' : 'You’re <b>' + money(left) + '</b> away from complimentary tracked shipping.';
    bar.querySelector('.ship-bar__fill').style.width = pct + '%';
    bar.querySelector('.ship-bar__track').setAttribute('aria-valuenow', Math.min(sub, THRESHOLD));
    $cart.querySelector('.js-checkout').disabled = !n;

    if (!n) {
      $body.innerHTML = '<div class="cart__empty"><div class="arch-mini"><span>' + bottle({ shadow: false }) + '</span></div><h3>Your bag is <em>empty</em></h3><p>One formula, made for the moment after the lift.</p><a class="btn" href="' + PDP_URL + '">Shop the serum</a></div>' + upsellsHTML();
      return;
    }
    var html = '<ul style="list-style:none;padding:0;margin:0">';
    cart.forEach(function (l) {
      var p = P[l.id], sv = saving(l.id);
      html += '<li class="line">' + thumbFor(l.id) +
        '<div><div class="line__title">' + p.name + '</div><div class="line__meta">' + p.variant + '</div>' +
        '<div class="line__ctrl"><div class="qty" role="group" aria-label="Quantity for ' + p.name + '"><button type="button" data-dec="' + l.id + '" aria-label="Decrease quantity">−</button><span aria-live="polite">' + l.qty + '</span><button type="button" data-inc="' + l.id + '" aria-label="Increase quantity">+</button></div>' +
        '<button type="button" class="line__remove" data-remove="' + l.id + '">Remove</button></div></div>' +
        '<div class="line__price">' + money(p.price * l.qty) + (sv ? '<small>Save ' + money(sv * l.qty) + '</small>' : '') + '</div></li>';
    });
    html += '</ul>';
    // Upgrade suggestion: swap a Single/Duo line for the Artist Pack
    var swap = find('single') || find('duo');
    if (swap && !find('artist') && swap.qty * P[swap.id].units < 3) {
      var cur = P[swap.id];
      var extra = P.artist.price - cur.price * swap.qty;
      var unitsNote = swap.qty * cur.units >= 3 ? 'Same bottles, better price' : '+' + (3 - swap.qty * cur.units) + ' bottle' + (3 - swap.qty * cur.units > 1 ? 's' : '') + ' for ' + money(Math.max(0, extra));
      html += '<div class="upgrade"><div><small>Artist favourite</small><b>Upgrade to the Artist Pack &amp; save ' + money(saving('artist')) + '</b><span style="font-size:12.5px;opacity:.7">' + unitsNote + '</span></div><button type="button" class="btn" data-swap="' + swap.id + '">Upgrade</button></div>';
    }
    html += upsellsHTML();
    $body.innerHTML = html;
  }

  function upsellsHTML() {
    var items = [];
    if (!find('salon')) items.push({ id: 'salon', img: '<span>' + bottle({ shadow: false }) + '</span>', title: 'Salon Pack · 6 bottles', sub: money(P.salon.price) + ' · ' + money(P.salon.price / 6) + '/bottle', tag: 'Best value' });
    if (!find('cards')) items.push({ id: 'cards', img: scene('cards'), title: 'Client Aftercare Cards', sub: money(P.cards.price) + ' · pack of 50', tag: 'Concept' });
    if (!find('spoolie')) items.push({ id: 'spoolie', img: scene('spoolie'), title: 'Pro Spoolie Set', sub: money(P.spoolie.price) + ' · set of 10', tag: 'Concept' });
    if (!items.length) return '';
    return '<div class="upsells"><div class="upsells__title"><span>Complete the ritual</span><span class="note-tag" style="font-size:9.5px">Add-ons are placeholder concepts</span></div><div class="upsells__row">' +
      items.map(function (u) { return '<div class="upcard"><div class="upcard__img">' + u.img + '</div><div><b>' + u.title + '</b><small>' + u.sub + '</small> <span class="tag">' + u.tag + '</span></div><button type="button" data-add-cart="' + u.id + '" aria-label="Add ' + u.title + ' to bag">+</button></div>'; }).join('') +
      '</div></div>';
  }

  /* ---------- Open / close / focus trap ---------- */
  function openCart() {
    lastFocus = document.activeElement;
    $cart.classList.add('open'); $overlay.classList.add('open');
    $cart.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    setTimeout(function () { $cart.querySelector('.cart__close').focus(); }, 60);
  }
  function closeCart() {
    $cart.classList.remove('open'); $overlay.classList.remove('open');
    $cart.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener('keydown', function (e) {
    if (!$cart.classList.contains('open')) {
      if (e.key === 'Escape' && document.querySelector('.mnav.open')) toggleMenu(false);
      return;
    }
    if (e.key === 'Escape') { closeCart(); return; }
    if (e.key === 'Tab') {
      var f = $cart.querySelectorAll('a[href], button:not([disabled]), input, select');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  function toast(msg) {
    $toast.textContent = msg; $toast.classList.add('show');
    clearTimeout(toast.t); toast.t = setTimeout(function () { $toast.classList.remove('show'); }, 3200);
  }

  /* ---------- Delegated clicks ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('button, a, [data-close-cart]');
    if (!t) return;
    var d = t.dataset;
    if (d.openCart !== undefined) { e.preventDefault(); openCart(); }
    else if (d.closeCart !== undefined) closeCart();
    else if (d.addCart) {
      e.preventDefault();
      var q = parseInt(d.qty || '1', 10);
      if (d.from === 'pdp') { var s = pdpState(); add(s.id, s.qty); }
      else add(d.addCart, q);
      if (!$cart.classList.contains('open')) openCart();
    }
    else if (d.inc) setQty(d.inc, find(d.inc).qty + 1);
    else if (d.dec) setQty(d.dec, find(d.dec).qty - 1);
    else if (d.remove) { setQty(d.remove, 0); toast('Removed from your bag'); $cart.querySelector('.cart__close').focus(); }
    else if (d.swap) {
      cart = cart.filter(function (l) { return l.id !== d.swap; });
      add('artist', 1);
      toast('Upgraded to the Artist Pack — saving ' + money(saving('artist')));
    }
    else if (t.classList.contains('js-checkout')) toast('Demo only — checkout will connect to the live store.');
    else if (d.menu !== undefined) toggleMenu();
  });

  /* ---------- Forms (demo) ---------- */
  document.querySelectorAll('form[data-demo]').forEach(function (f) {
    f.addEventListener('submit', function (e) { e.preventDefault(); toast(f.dataset.demo); f.reset(); });
  });

  /* ---------- Header / menu ---------- */
  var header = document.querySelector('.header');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 10);
    if (sticky && trigger) {
      var r = trigger.getBoundingClientRect();
      var show = r.bottom < 0;
      sticky.classList.toggle('show', show);
      sticky.setAttribute('aria-hidden', show ? 'false' : 'true');
      sticky.querySelectorAll('button, select').forEach(function (el) { el.tabIndex = show ? 0 : -1; });
    }
  }
  var mnav = document.querySelector('.mnav');
  function toggleMenu(force) {
    if (!mnav) return;
    var open = typeof force === 'boolean' ? force : !mnav.classList.contains('open');
    mnav.classList.toggle('open', open);
    document.querySelectorAll('[data-menu]').forEach(function (b) { b.setAttribute('aria-expanded', open); });
    document.body.classList.toggle('no-scroll', open);
  }
  if (mnav) mnav.addEventListener('click', function (e) { if (e.target.closest('a')) toggleMenu(false); });

  /* ---------- Accordions ---------- */
  document.querySelectorAll('.acc__btn').forEach(function (b, k) {
    var panel = b.nextElementSibling;
    var id = panel.id || ('acc-p-' + k);
    panel.id = id; b.setAttribute('aria-controls', id);
    if (!b.hasAttribute('aria-expanded')) b.setAttribute('aria-expanded', 'false');
    if (b.getAttribute('aria-expanded') === 'true') panel.classList.add('open');
    b.addEventListener('click', function () {
      var open = b.getAttribute('aria-expanded') === 'true';
      b.setAttribute('aria-expanded', String(!open));
      panel.classList.toggle('open', !open);
    });
  });

  /* ---------- Before / after ---------- */
  document.querySelectorAll('.ba').forEach(function (ba) {
    var input = ba.querySelector('input'), after = ba.querySelector('.ba__after'), handle = ba.querySelector('.ba__handle');
    function set(v) { after.style.clipPath = 'inset(0 0 0 ' + v + '%)'; handle.style.left = v + '%'; }
    input.addEventListener('input', function () { set(input.value); });
    set(input.value);
  });

  /* ---------- Reveal ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else reveals.forEach(function (el) { el.classList.add('in'); });

  /* ---------- PDP ---------- */
  var sticky = document.querySelector('.sticky-atc');
  var trigger = document.querySelector('[data-sticky-trigger]');
  function pdpState() {
    var c = document.querySelector('input[name="pack"]:checked');
    var q = document.getElementById('qty');
    return { id: c ? c.value : 'single', qty: Math.max(1, parseInt(q ? q.value : 1, 10) || 1) };
  }
  function syncPdp() {
    var s = pdpState(), p = P[s.id], sv = saving(s.id);
    var price = document.querySelector('.js-price'), was = document.querySelector('.js-was'), pill = document.querySelector('.js-save');
    if (price) price.textContent = money(p.price);
    if (was) { was.textContent = sv ? money(p.units * UNIT) : ''; }
    if (pill) { pill.textContent = sv ? 'Save ' + money(sv) + ' · ' + money(p.price / p.units) + '/bottle' : money(UNIT) + ' per bottle'; }
    var sel = document.querySelector('.js-sticky-pack'); if (sel && sel.value !== s.id) sel.value = s.id;
    var sp = document.querySelector('.js-sticky-price'); if (sp) sp.textContent = money(p.price * s.qty) + ' · ' + ({ single: 'Single', duo: 'Duo', artist: 'Artist Pack', salon: 'Salon Pack' })[s.id];
  }
  document.querySelectorAll('input[name="pack"]').forEach(function (r) { r.addEventListener('change', syncPdp); });
  var stickySel = document.querySelector('.js-sticky-pack');
  if (stickySel) stickySel.addEventListener('change', function () {
    var r = document.querySelector('input[name="pack"][value="' + stickySel.value + '"]'); if (r) { r.checked = true; syncPdp(); }
  });
  document.querySelectorAll('[data-qty-step]').forEach(function (b) {
    b.addEventListener('click', function () {
      var q = document.getElementById('qty'); q.value = Math.min(20, Math.max(1, (parseInt(q.value, 10) || 1) + +b.dataset.qtyStep)); syncPdp();
    });
  });
  var qtyIn = document.getElementById('qty'); if (qtyIn) qtyIn.addEventListener('change', syncPdp);
  document.querySelectorAll('[data-select-pack]').forEach(function (b) {
    b.addEventListener('click', function () {
      var r = document.querySelector('input[name="pack"][value="' + b.dataset.selectPack + '"]');
      if (r) { r.checked = true; syncPdp(); }
    });
  });

  // gallery
  var slides = document.querySelectorAll('.slide'), thumbs = document.querySelectorAll('.thumb'), cur = 0;
  function go(n) {
    if (!slides.length) return;
    cur = (n + slides.length) % slides.length;
    slides.forEach(function (s, k) { s.classList.toggle('active', k === cur); s.setAttribute('aria-hidden', k === cur ? 'false' : 'true'); });
    thumbs.forEach(function (t, k) { t.setAttribute('aria-selected', k === cur ? 'true' : 'false'); t.tabIndex = k === cur ? 0 : -1; });
  }
  thumbs.forEach(function (t, k) {
    t.addEventListener('click', function () { go(k); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); thumbs[cur].focus(); }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); thumbs[cur].focus(); }
    });
  });
  document.querySelectorAll('[data-gal]').forEach(function (b) { b.addEventListener('click', function () { go(cur + +b.dataset.gal); }); });
  var gm = document.querySelector('.gallery__main');
  if (gm) {
    var sx = null;
    gm.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    gm.addEventListener('touchend', function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1)); sx = null; });
  }

  /* ---------- Init ---------- */
  paintArt();
  go(0);
  syncPdp();
  render();
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  // keep tabs in sync
  window.addEventListener('storage', function (e) { if (e.key === KEY) { cart = load(); render(); } });
})();
