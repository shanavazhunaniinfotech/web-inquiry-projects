/* ARC. Brow Science — V3 "Modern Bold" — shared JS (art, cart drawer, UI) */
(function () {
  'use strict';

  /* ---------- Catalogue (placeholder names & prices) ---------- */
  var NAME = 'ARC. Lamination Recovery Serum';
  var UNIT = 29;
  var P = {
    single: { id: 'single', name: NAME, variant: 'Single · 1 × 10 ml', price: 29, units: 1, kind: 'serum' },
    duo:    { id: 'duo',    name: NAME, variant: 'Duo · 2 × 10 ml', price: 54, units: 2, kind: 'serum' },
    artist: { id: 'artist', name: NAME, variant: 'Artist Pack · 3 × 10 ml', price: 78, units: 3, kind: 'serum', tag: 'Most popular' },
    salon:  { id: 'salon',  name: NAME, variant: 'Salon Pack · 6 × 10 ml', price: 144, units: 6, kind: 'serum', tag: 'Best value' },
    cards:  { id: 'cards',  name: 'Client aftercare cards', variant: 'Pack of 50', price: 6, kind: 'cards', ph: true },
    spoolie:{ id: 'spoolie',name: 'Pro spoolie set', variant: 'Set of 25', price: 8, kind: 'spoolie', ph: true }
  };
  var ORDER = ['single', 'duo', 'artist', 'salon'];
  var FREE = 75;
  var KEY = 'arc_v3_cart';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var gbp = function (n) { return '£' + (Math.round(n * 100) / 100).toFixed(n % 1 ? 2 : 0); };
  var uid = 0;

  /* ---------- SVG art ---------- */
  function bottle(o) {
    o = o || {};
    var k = 'b' + (++uid);
    var label = o.label !== false;
    return '' +
      '<svg class="' + (o.cls || 'bottle-svg') + '" viewBox="0 0 200 460" aria-hidden="true" focusable="false">' +
      '<defs>' +
      '<linearGradient id="' + k + 'g" x1="0" x2="1"><stop offset="0" stop-color="#3b3b3b"/><stop offset=".18" stop-color="#121212"/><stop offset=".55" stop-color="#0a0a0a"/><stop offset=".82" stop-color="#2c2c2c"/><stop offset="1" stop-color="#090909"/></linearGradient>' +
      '<linearGradient id="' + k + 'c" x1="0" x2="1"><stop offset="0" stop-color="#6d6a64"/><stop offset=".25" stop-color="#e9e4da"/><stop offset=".5" stop-color="#8c8780"/><stop offset=".78" stop-color="#d9d3c8"/><stop offset="1" stop-color="#5a5752"/></linearGradient>' +
      '<linearGradient id="' + k + 'r" x1="0" x2="1"><stop offset="0" stop-color="#1c1c1c"/><stop offset=".3" stop-color="#4a4a4a"/><stop offset=".6" stop-color="#151515"/><stop offset="1" stop-color="#050505"/></linearGradient>' +
      '<linearGradient id="' + k + 'h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
      '<linearGradient id="' + k + 'l" x1="0" x2="1"><stop offset="0" stop-color="#e2dccf"/><stop offset=".5" stop-color="#f7f4ee"/><stop offset="1" stop-color="#d8d1c4"/></linearGradient>' +
      '<radialGradient id="' + k + 's" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>' +
      '</defs>' +
      '<ellipse cx="100" cy="446" rx="86" ry="10" fill="url(#' + k + 's)"/>' +
      /* bulb */
      '<path d="M74 150 V70 C74 30 126 30 126 70 V150 Z" fill="url(#' + k + 'r)"/>' +
      '<path d="M82 140 V72 C82 50 92 44 96 44" stroke="#fff" stroke-opacity=".18" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      /* collar */
      '<rect x="56" y="146" width="88" height="62" fill="url(#' + k + 'c)"/>' +
      '<g stroke="#000" stroke-opacity=".18" stroke-width="1">' +
      '<line x1="56" y1="156" x2="144" y2="156"/><line x1="56" y1="166" x2="144" y2="166"/><line x1="56" y1="176" x2="144" y2="176"/><line x1="56" y1="186" x2="144" y2="186"/><line x1="56" y1="196" x2="144" y2="196"/></g>' +
      '<rect x="56" y="146" width="88" height="4" fill="#fff" fill-opacity=".5"/>' +
      /* body */
      '<path d="M40 232 C40 214 52 206 70 206 H130 C148 206 160 214 160 232 V430 C160 437 155 442 148 442 H52 C45 442 40 437 40 430 Z" fill="url(#' + k + 'g)"/>' +
      '<rect x="49" y="226" width="5" height="200" rx="2.5" fill="url(#' + k + 'h)" opacity=".55"/>' +
      '<rect x="146" y="240" width="3" height="180" fill="#fff" opacity=".12"/>' +
      (label ?
      '<rect x="50" y="262" width="100" height="150" fill="url(#' + k + 'l)"/>' +
      '<rect x="50" y="262" width="100" height="8" fill="#D4FF3A"/>' +
      '<text x="100" y="318" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="40" fill="#0B0B0B" letter-spacing="1">ARC.</text>' +
      '<text x="100" y="334" text-anchor="middle" font-family="Space Grotesk, Arial, sans-serif" font-size="9.5" font-weight="300" fill="#0B0B0B" letter-spacing="2.4">BROW SCIENCE</text>' +
      '<line x1="62" y1="346" x2="138" y2="346" stroke="#0B0B0B" stroke-width="1"/>' +
      '<text x="100" y="362" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.4" fill="#0B0B0B" letter-spacing=".6">LAMINATION RECOVERY</text>' +
      '<text x="100" y="372" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.4" fill="#0B0B0B" letter-spacing=".6">SERUM · PRO USE ONLY</text>' +
      '<text x="100" y="400" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6" fill="#8C8780" letter-spacing=".6">10 ML / 0.34 FL OZ</text>' : '') +
      '</svg>';
  }

  function addonIcon(kind) {
    if (kind === 'cards') {
      return '<svg class="addon-ico" viewBox="0 0 60 60" aria-hidden="true"><rect x="14" y="10" width="34" height="44" fill="#0B0B0B" transform="rotate(8 31 32)"/><rect x="10" y="8" width="34" height="44" fill="#F7F4EE" stroke="#0B0B0B" stroke-width="2"/><rect x="10" y="8" width="34" height="6" fill="#D4FF3A" stroke="#0B0B0B" stroke-width="2"/><text x="27" y="31" text-anchor="middle" font-family="Anton, Impact" font-size="10" fill="#0B0B0B">ARC.</text><g stroke="#0B0B0B" stroke-width="1.5"><line x1="16" y1="38" x2="38" y2="38"/><line x1="16" y1="43" x2="34" y2="43"/></g></svg>';
    }
    return '<svg class="addon-ico" viewBox="0 0 60 60" aria-hidden="true"><g transform="rotate(-35 30 30)"><rect x="27" y="26" width="6" height="32" fill="#0B0B0B"/><rect x="27" y="50" width="6" height="8" fill="#D4FF3A"/><rect x="29.2" y="4" width="1.6" height="24" fill="#0B0B0B"/><g stroke="#0B0B0B" stroke-width="1.4">' +
      (function () { var s = ''; for (var i = 0; i < 9; i++) { var y = 6 + i * 2.4; s += '<line x1="23" y1="' + y + '" x2="37" y2="' + (y + 1) + '"/>'; } return s; })() +
      '</g></g></svg>';
  }

  function stars(n) {
    var s = '';
    for (var i = 0; i < 5; i++) s += '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6L10 15l-5.4 3 1.2-6L1.3 7.8l6.1-.7z" fill="' + (i < n ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.4"/></svg>';
    return s;
  }

  /* seeded random for consistent art */
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

  function brow(sleek, w, h) {
    var r = rng(sleek ? 7 : 3), s = '', n = 140;
    for (var i = 0; i < n; i++) {
      var t = i / n;
      var x = 40 + t * (w - 80);
      var arch = Math.sin(Math.min(t * 1.35, 1) * Math.PI * .5) * 46 - (t > .74 ? (t - .74) * 160 : 0);
      var base = h * .64 - arch;
      var len = (sleek ? 52 : 34) + r() * (sleek ? 18 : 30) - (t > .8 ? (t - .8) * 120 : 0);
      var ang = sleek ? (-78 + t * 46 + (r() - .5) * 6) : (-60 + t * 40 + (r() - .5) * 70);
      var rad = ang * Math.PI / 180;
      var x2 = x + Math.cos(rad) * len, y2 = base + Math.sin(rad) * len;
      var cx = (x + x2) / 2 + (sleek ? 8 : (r() - .5) * 26), cy = (base + y2) / 2 + (sleek ? 4 : (r() - .5) * 14);
      var col = sleek ? (r() > .25 ? '#2a211b' : '#4a3a2e') : (r() > .5 ? '#5d4c40' : '#7a6a5e');
      s += '<path d="M' + x.toFixed(1) + ' ' + (base + (r() - .5) * 14).toFixed(1) + ' Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '" stroke="' + col + '" stroke-width="' + (sleek ? 2.4 : 1.6 + r()) + '" fill="none" stroke-linecap="round" opacity="' + (sleek ? .92 : .75) + '"/>';
    }
    var gloss = sleek ? '<path d="M120 ' + (h * .36) + ' Q' + (w * .5) + ' ' + (h * .18) + ' ' + (w * .78) + ' ' + (h * .3) + '" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none"/>' : '';
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="' + w + '" height="' + h + '" fill="' + (sleek ? '#e6d4c3' : '#d9c8b8') + '"/><ellipse cx="' + w / 2 + '" cy="' + h * 1.25 + '" rx="' + w * .75 + '" ry="' + h * .7 + '" fill="#000" opacity=".05"/>' + s + gloss + '</svg>';
  }

  function scene(type) {
    var k = 's' + (++uid);
    if (type === 'front') {
      return '<svg viewBox="0 0 400 500" aria-hidden="true"><defs><pattern id="' + k + 'p" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#0B0B0B" stroke-opacity=".07"/></pattern></defs><rect width="400" height="500" fill="#EDE8DF"/><rect width="400" height="500" fill="url(#' + k + 'p)"/><text x="200" y="300" text-anchor="middle" font-family="Anton, Impact" font-size="260" fill="#0B0B0B" opacity=".06">ARC.</text><g transform="translate(125 40) scale(.75)">' + strip(bottle()) + '</g></svg>';
    }
    if (type === 'dark') {
      return '<svg viewBox="0 0 400 500" aria-hidden="true"><rect width="400" height="500" fill="#0B0B0B"/><rect x="0" y="330" width="400" height="170" fill="#161616"/><rect x="0" y="328" width="400" height="2" fill="#D4FF3A"/><circle cx="200" cy="200" r="150" fill="none" stroke="#D4FF3A" stroke-opacity=".5"/><circle cx="200" cy="200" r="120" fill="none" stroke="#EDE8DF" stroke-opacity=".12"/><g transform="translate(118 34) scale(.82)">' + strip(bottle()) + '</g><text x="22" y="478" font-family="JetBrains Mono, monospace" font-size="11" fill="#8C8780" letter-spacing="1.5">FIG. 02 — SALON STATION</text></svg>';
    }
    if (type === 'drop') {
      return '<svg viewBox="0 0 400 500" aria-hidden="true"><defs><linearGradient id="' + k + 'd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffbe6"/><stop offset=".6" stop-color="#e8f7a8"/><stop offset="1" stop-color="#b7d62a"/></linearGradient><linearGradient id="' + k + 'p" x1="0" x2="1"><stop offset="0" stop-color="#cfcac0" stop-opacity=".6"/><stop offset=".5" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#bdb7ad" stop-opacity=".6"/></linearGradient><linearGradient id="' + k + 'r" x1="0" x2="1"><stop offset="0" stop-color="#1c1c1c"/><stop offset=".35" stop-color="#4a4a4a"/><stop offset="1" stop-color="#050505"/></linearGradient></defs><rect width="400" height="500" fill="#F7F4EE"/><g transform="rotate(-18 200 200)"><path d="M176 20 V90 H224 V20 C224 -14 176 -14 176 20Z" fill="url(#' + k + 'r)"/><rect x="168" y="86" width="64" height="34" fill="#8C8780"/><rect x="168" y="86" width="64" height="4" fill="#fff" opacity=".6"/><path d="M190 120 H210 V300 C210 318 190 318 190 300Z" fill="url(#' + k + 'p)" stroke="#0B0B0B" stroke-opacity=".25"/><path d="M193 220 H207 V300 C207 312 193 312 193 300Z" fill="#e9f7b0" opacity=".85"/></g><path d="M262 330 C262 330 236 368 236 386 C236 400 248 410 262 410 C276 410 288 400 288 386 C288 368 262 330 262 330Z" fill="url(#' + k + 'd)" stroke="#0B0B0B" stroke-width="2"/><ellipse cx="252" cy="380" rx="5" ry="9" fill="#fff" opacity=".8"/><line x1="40" y1="452" x2="360" y2="452" stroke="#0B0B0B" stroke-width="2"/><text x="40" y="476" font-family="JetBrains Mono, monospace" font-size="11" fill="#0B0B0B" letter-spacing="1.5">FIG. 03 — 1 DROP · LIGHTWEIGHT, NON-GREASY</text></svg>';
    }
    if (type === 'carton') {
      return '<svg viewBox="0 0 400 500" aria-hidden="true"><defs><linearGradient id="' + k + 'f" x1="0" x2="1"><stop offset="0" stop-color="#111"/><stop offset="1" stop-color="#1e1e1e"/></linearGradient><linearGradient id="' + k + 's" x1="0" x2="1"><stop offset="0" stop-color="#050505"/><stop offset="1" stop-color="#121212"/></linearGradient></defs><rect width="400" height="500" fill="#D4FF3A"/><ellipse cx="200" cy="452" rx="150" ry="14" fill="#000" opacity=".2"/><path d="M110 80 L250 80 L290 60 L150 60Z" fill="#2a2a2a"/><path d="M250 80 L290 60 L290 420 L250 446Z" fill="url(#' + k + 's)"/><rect x="110" y="80" width="140" height="366" fill="url(#' + k + 'f)"/><rect x="110" y="80" width="140" height="10" fill="#EDE8DF"/><text x="180" y="230" text-anchor="middle" font-family="Anton, Impact" font-size="58" fill="#EDE8DF">ARC.</text><text x="180" y="252" text-anchor="middle" font-family="Space Grotesk, Arial" font-weight="300" font-size="12" fill="#EDE8DF" letter-spacing="3">BROW SCIENCE</text><rect x="126" y="300" width="108" height="1" fill="#8C8780"/><text x="180" y="322" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#D4FF3A" letter-spacing="1">LAMINATION RECOVERY</text><text x="180" y="336" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#D4FF3A" letter-spacing="1">SERUM</text><text x="180" y="420" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#8C8780" letter-spacing="1">PROFESSIONAL USE ONLY · 10 ML</text><text x="270" y="250" transform="rotate(90 270 250)" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#8C8780" letter-spacing="2">ARCBROWSCIENCE.COM</text></svg>';
    }
    if (type === 'brow') return brow(true, 400, 500);
    return '';
  }
  function strip(svg) { return svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, ''); }

  /* Render art hooks */
  $$('[data-bottle]').forEach(function (el) { el.innerHTML = bottle({ cls: el.getAttribute('data-bottle') || 'bottle-svg' }); });
  $$('[data-scene]').forEach(function (el) { el.innerHTML = scene(el.getAttribute('data-scene')); });
  $$('[data-brow]').forEach(function (el) { el.innerHTML = brow(el.getAttribute('data-brow') === 'after', 500, 400); });
  $$('[data-stars]').forEach(function (el) { el.innerHTML = stars(+el.getAttribute('data-stars') || 5); });
  $$('[data-minis]').forEach(function (el) {
    var n = +el.getAttribute('data-minis'), s = '';
    for (var i = 0; i < n; i++) s += bottle({ cls: 'mini' });
    el.innerHTML = s;
  });

  /* ---------- Cart state ---------- */
  var cart = load();
  function load() {
    try { var c = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(c) ? c.filter(function (l) { return P[l.id] && l.qty > 0; }) : []; }
    catch (e) { return []; }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} }
  function find(id) { for (var i = 0; i < cart.length; i++) if (cart[i].id === id) return cart[i]; return null; }
  function count() { return cart.reduce(function (a, l) { return a + l.qty; }, 0); }
  function subtotal() { return cart.reduce(function (a, l) { return a + P[l.id].price * l.qty; }, 0); }
  function savings() { return cart.reduce(function (a, l) { var p = P[l.id]; return a + (p.units ? (p.units * UNIT - p.price) * l.qty : 0); }, 0); }

  function add(id, qty) {
    qty = qty || 1;
    var l = find(id);
    if (l) l.qty += qty; else cart.push({ id: id, qty: qty });
    commit();
  }
  function setQty(id, qty) {
    var l = find(id); if (!l) return;
    l.qty = Math.max(0, Math.min(99, qty));
    if (!l.qty) cart = cart.filter(function (x) { return x.id !== id; });
    commit();
  }
  function remove(id) { cart = cart.filter(function (x) { return x.id !== id; }); commit(); }
  function commit() { save(); render(); }

  /* ---------- Drawer markup (shared) ---------- */
  var overlay = document.createElement('div');
  overlay.className = 'overlay';
  overlay.setAttribute('data-close-cart', '');
  var drawer = document.createElement('aside');
  drawer.className = 'drawer';
  drawer.id = 'cart-drawer';
  drawer.setAttribute('role', 'dialog');
  drawer.setAttribute('aria-modal', 'true');
  drawer.setAttribute('aria-labelledby', 'cart-title');
  drawer.innerHTML =
    '<div class="d-head"><h2 id="cart-title">Your bag <sup class="d-count">(0)</sup></h2>' +
    '<button class="d-close" type="button" data-close-cart aria-label="Close cart"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 2l14 14M16 2L2 16" stroke="currentColor" stroke-width="2"/></svg></button></div>' +
    '<div class="ship" aria-live="polite"><p class="ship-msg"></p><div class="ship-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + FREE + '" aria-label="Progress to free shipping"><i></i></div><div class="ship-ticks"><span>£0</span><span>Free UK shipping · £' + FREE + '</span></div></div>' +
    '<div class="d-body"><div class="d-content"></div></div>' +
    '<div class="d-foot"><div class="d-sum"></div><button class="btn btn-ink btn-block d-checkout" type="button">Secure checkout <span class="arr">→</span></button>' +
    '<div class="d-fine"><span>Trade pricing at checkout</span><span>·</span><span>Demo store</span></div></div>';
  document.body.appendChild(overlay);
  document.body.appendChild(drawer);

  var toastEl = document.createElement('div');
  toastEl.className = 'toast';
  toastEl.setAttribute('role', 'status');
  toastEl.setAttribute('aria-live', 'polite');
  toastEl.innerHTML = '<i></i><span></span>';
  document.body.appendChild(toastEl);
  var toastT;
  function toast(msg) {
    toastEl.querySelector('span').textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('show'); }, 2800);
  }

  function lineImg(p) {
    return p.kind === 'serum' ? bottle({ cls: 'mini' }) + (p.units > 1 ? '<span class="qbadge">×' + p.units + '</span>' : '') : addonIcon(p.kind);
  }

  function upgradeOffer() {
    // swap the smallest serum line for the next-best pack
    var has = ORDER.filter(function (id) { return find(id); });
    if (!has.length) return '';
    var from = has[0], fromLine = find(from);
    var f = P[from], fromUnits = f.units * fromLine.qty, target = null;
    // next pack up that gives at least as many bottles (never fewer)
    for (var i = ORDER.indexOf(from) + 1; i < ORDER.length; i++) {
      var c = ORDER[i];
      if ((c === 'artist' || c === 'salon') && P[c].units >= fromUnits && !(c === 'salon' && find('salon'))) { target = c; break; }
    }
    if (!target) return '';
    var t = P[target];
    var oldCost = f.price * fromLine.qty;
    var perUnit = t.price / t.units;
    var delta = t.price - oldCost;
    var deltaTxt = delta > 0 ? 'Just ' + gbp(delta) + ' more' : (delta < 0 ? 'and save ' + gbp(-delta) + ' now' : 'same price');
    return '<div class="upgrade"><div><span class="u-k">One-tap upgrade</span><b>Swap to ' + t.variant.split(' · ')[0] + '</b>' +
      '<p>' + t.units + ' bottles at ' + gbp(perUnit) + ' each (vs ' + gbp(UNIT) + '). ' + deltaTxt + '.</p></div>' +
      '<button class="btn btn-ink" type="button" data-swap="' + from + ':' + target + '">Upgrade</button></div>';
  }

  function upsells() {
    var list = [];
    if (!find('salon')) list.push('salon');
    list.push('cards', 'spoolie');
    return '<div class="d-ups"><h3><span>Complete the kit</span><span class="muted">Placeholder add-ons</span></h3><div class="ups-rail">' +
      list.map(function (id) {
        var p = P[id], inCart = !!find(id);
        var sub = p.units ? p.variant.split(' · ')[1] + ' · ' + gbp(p.price / p.units) + '/unit' : p.variant + ' · concept';
        var nm = p.units ? p.variant.split(' · ')[0] : p.name;
        return '<div class="ups-card' + (inCart ? ' added' : '') + '"><div class="u-img">' + lineImg(p) + '</div><div><b>' + nm + '</b><span>' + gbp(p.price) + ' · ' + sub + '</span></div>' +
          '<button class="add" type="button" data-up-add="' + id + '" aria-label="Add ' + nm + ' to bag">' + (inCart ? '✓' : '+') + '</button></div>';
      }).join('') + '</div></div>';
  }

  function render() {
    var n = count(), sub = subtotal();
    $$('.cart-count').forEach(function (el) {
      if (el.textContent !== String(n)) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
      el.textContent = n;
    });
    $$('.cart-btn').forEach(function (b) { b.setAttribute('aria-label', 'Open cart, ' + n + ' item' + (n === 1 ? '' : 's')); });
    $('.d-count', drawer).textContent = '(' + n + ')';

    var left = Math.max(0, FREE - sub);
    $('.ship-msg', drawer).innerHTML = n === 0 ? 'Free UK shipping on trade orders over <b>£' + FREE + '</b>' :
      (left > 0 ? 'You\'re <b>' + gbp(left) + '</b> away from free UK shipping' : '<b>Free shipping unlocked.</b> Nice work.');
    $('.ship-bar i', drawer).style.width = Math.min(100, sub / FREE * 100) + '%';
    $('.ship-bar', drawer).setAttribute('aria-valuenow', Math.min(FREE, sub));

    var c = $('.d-content', drawer);
    if (!n) {
      c.innerHTML = '<div class="d-empty"><p class="display">Empty.</p><p>Your bag is waiting for its first bottle.</p><button class="btn btn-ink" type="button" data-add-direct="artist">Add Artist Pack · £78</button></div>' + upsells();
    } else {
      c.innerHTML = '<ul class="lines">' + cart.map(function (l) {
        var p = P[l.id];
        return '<li class="line"><div class="l-img">' + lineImg(p) + '</div><div>' +
          '<div class="l-top"><div><div class="l-name">' + p.name + '</div><div class="l-var">' + p.variant + '</div>' + (p.ph ? '<span class="ph-tag">Placeholder concept</span>' : '') + '</div><div class="l-price">' + gbp(p.price * l.qty) + '</div></div>' +
          '<div class="l-ctl"><div class="qty"><button type="button" data-dec="' + l.id + '" aria-label="Decrease quantity of ' + p.variant + '">−</button><output aria-live="polite">' + l.qty + '</output><button type="button" data-inc="' + l.id + '" aria-label="Increase quantity of ' + p.variant + '">+</button></div>' +
          '<button class="l-rm" type="button" data-rm="' + l.id + '">Remove</button></div></div></li>';
      }).join('') + '</ul>' + upgradeOffer() + upsells();
    }

    var sv = savings();
    $('.d-sum', drawer).innerHTML =
      '<div><span>Subtotal</span><span>' + gbp(sub) + '</span></div>' +
      (sv > 0 ? '<div class="sv"><span>Pack savings</span><span>−' + gbp(sv) + ' vs singles</span></div>' : '') +
      '<div><span>Shipping</span><span>' + (n === 0 ? '—' : (left > 0 ? 'Calculated at checkout' : 'Free')) + '</span></div>' +
      '<div class="tot"><span>Total</span><b>' + gbp(sub) + '</b></div>';
    $('.d-checkout', drawer).disabled = !n;
    $('.d-checkout', drawer).style.opacity = n ? 1 : .4;
  }

  /* open/close + focus trap */
  var lastFocus = null;
  function openCart() {
    lastFocus = document.activeElement;
    overlay.classList.add('open');
    drawer.classList.add('open');
    document.body.classList.add('no-scroll');
    $$('.cart-btn').forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
    setTimeout(function () { $('.d-close', drawer).focus(); }, 60);
  }
  function closeCart() {
    if (!drawer.classList.contains('open')) return;
    overlay.classList.remove('open');
    drawer.classList.remove('open');
    document.body.classList.remove('no-scroll');
    $$('.cart-btn').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeCart(); closeMenu(); }
    if (e.key === 'Tab' && drawer.classList.contains('open')) {
      var f = $$('button:not([disabled]),a[href],input,select', drawer).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  document.addEventListener('click', function (e) {
    var t = e.target.closest('button, a, [data-close-cart]');
    if (!t) return;
    var d;
    if (t.hasAttribute('data-open-cart')) { e.preventDefault(); openCart(); return; }
    if (t.hasAttribute('data-close-cart')) { closeCart(); return; }
    if ((d = t.getAttribute('data-add'))) {
      e.preventDefault();
      var id = d === 'selected' ? selectedPack() : d;
      var qty = 1;
      var qs = t.getAttribute('data-qty-from');
      if (qs && $(qs)) qty = +$(qs).value || 1;
      add(id, qty);
      toast('Added — ' + P[id].variant.split(' · ')[0] + (qty > 1 ? ' × ' + qty : ''));
      openCart();
      return;
    }
    if ((d = t.getAttribute('data-add-direct'))) { add(d, 1); return; }
    if ((d = t.getAttribute('data-up-add'))) { add(d, 1); toast('Added — ' + (P[d].units ? P[d].variant.split(' · ')[0] : P[d].name)); return; }
    if ((d = t.getAttribute('data-inc'))) { var l = find(d); setQty(d, l.qty + 1); return; }
    if ((d = t.getAttribute('data-dec'))) { var l2 = find(d); setQty(d, l2.qty - 1); return; }
    if ((d = t.getAttribute('data-rm'))) { remove(d); toast('Removed from bag'); return; }
    if ((d = t.getAttribute('data-swap'))) {
      var parts = d.split(':');
      remove(parts[0]); add(parts[1], 1);
      toast('Upgraded to ' + P[parts[1]].variant.split(' · ')[0]);
      return;
    }
    if (t.classList.contains('d-checkout')) { toast('Demo store — checkout isn\'t live yet.'); return; }
  });

  /* ---------- Mobile menu ---------- */
  var menu = $('.mobile-nav');
  function closeMenu() { if (menu && menu.classList.contains('open')) { menu.classList.remove('open'); document.body.classList.remove('no-scroll'); var b = $('.burger'); if (b) { b.setAttribute('aria-expanded', 'false'); b.focus(); } } }
  if (menu) {
    $('.burger').addEventListener('click', function () { menu.classList.add('open'); document.body.classList.add('no-scroll'); this.setAttribute('aria-expanded', 'true'); $('.m-close', menu).focus(); });
    $('.m-close', menu).addEventListener('click', closeMenu);
    $$('a', menu).forEach(function (a) { a.addEventListener('click', closeMenu); });
  }

  /* ---------- Accordions ---------- */
  $$('.acc-trigger').forEach(function (b) {
    b.addEventListener('click', function () {
      var open = b.getAttribute('aria-expanded') === 'true';
      b.setAttribute('aria-expanded', String(!open));
    });
  });

  /* ---------- Forms (demo) ---------- */
  $$('form[data-demo]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      toast(f.getAttribute('data-demo'));
      f.reset();
    });
  });

  /* ---------- Reveal ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('.rv').forEach(function (el) { io.observe(el); });
  } else $$('.rv').forEach(function (el) { el.classList.add('in'); });

  /* ---------- PDP ---------- */
  function selectedPack() { var r = $('input[name="pack"]:checked'); return r ? r.value : 'single'; }

  var packInputs = $$('input[name="pack"]');
  function syncPack(id) {
    var p = P[id];
    var now = $('[data-price-now]'), was = $('[data-price-was]'), save = $('[data-price-save]'), per = $('[data-price-per]');
    if (now) now.textContent = gbp(p.price);
    var full = p.units * UNIT;
    if (was) { was.textContent = full > p.price ? gbp(full) : ''; }
    if (save) { save.style.display = full > p.price ? '' : 'none'; save.textContent = 'Save ' + gbp(full - p.price); }
    if (per) per.textContent = gbp(p.price / p.units) + ' per bottle';
    var ss = $('#sa-pack'); if (ss && ss.value !== id) ss.value = id;
    packInputs.forEach(function (i) { i.checked = i.value === id; });
    var sub = $('.sa-sub'); if (sub) sub.textContent = p.variant + ' · ' + gbp(p.price);
  }
  packInputs.forEach(function (i) { i.addEventListener('change', function () { syncPack(i.value); }); });
  var saSel = $('#sa-pack');
  if (saSel) saSel.addEventListener('change', function () { syncPack(saSel.value); });
  if (packInputs.length) syncPack(selectedPack());

  var qIn = $('#qty');
  $$('[data-q]').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = Math.max(1, Math.min(20, (+qIn.value || 1) + (+b.getAttribute('data-q'))));
      qIn.value = v;
    });
  });

  /* Gallery */
  var views = $$('.stage .view'), thumbs = $$('.thumb');
  var gi = 0;
  function show(i) {
    gi = (i + views.length) % views.length;
    views.forEach(function (v, k) { v.classList.toggle('on', k === gi); v.setAttribute('aria-hidden', k === gi ? 'false' : 'true'); });
    thumbs.forEach(function (t, k) { t.setAttribute('aria-selected', k === gi ? 'true' : 'false'); t.tabIndex = k === gi ? 0 : -1; });
    var idx = $('.s-idx'); if (idx) idx.textContent = String(gi + 1).padStart(2, '0') + ' / ' + String(views.length).padStart(2, '0');
  }
  if (views.length) {
    thumbs.forEach(function (t, k) {
      t.addEventListener('click', function () { show(k); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); show(gi + 1); thumbs[gi].focus(); }
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); show(gi - 1); thumbs[gi].focus(); }
      });
    });
    $$('[data-g]').forEach(function (b) { b.addEventListener('click', function () { show(gi + (+b.getAttribute('data-g'))); }); });
    show(0);
  }

  /* Sticky ATC: visible once main buy button leaves viewport (and not at the very bottom/footer) */
  var sticky = $('.sticky-atc'), buy = $('#main-atc'), foot = $('.footer');
  if (sticky && buy && 'IntersectionObserver' in window) {
    var buyOut = false, footIn = false;
    var upd = function () {
      var on = buyOut && !footIn;
      sticky.classList.toggle('show', on);
      sticky.setAttribute('aria-hidden', on ? 'false' : 'true');
      $$('button,select', sticky).forEach(function (x) { x.tabIndex = on ? 0 : -1; });
    };
    new IntersectionObserver(function (es) { buyOut = !es[0].isIntersecting && es[0].boundingClientRect.top < 0; upd(); }).observe(buy);
    if (foot) new IntersectionObserver(function (es) { footIn = es[0].isIntersecting; upd(); }).observe(foot);
    upd();
  }

  render();
  // keep tabs in sync
  window.addEventListener('storage', function (e) { if (e.key === KEY) { cart = load(); render(); } });
})();
