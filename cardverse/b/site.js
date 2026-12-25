/* Version B, every page: original card artwork, product cards, real page links and the side basket.
   Loads after cv-data.js and before cv.js. */
window.CV = window.CV || {};
(function (CV) {
  'use strict';
  var BASE = document.documentElement.getAttribute('data-base') || '';
  var $ = CV.$ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = CV.$$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = CV.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var gbp = CV.gbp = function (n) { return '£' + Number(n).toLocaleString('en-GB', n % 1 ? { minimumFractionDigits: 2, maximumFractionDigits: 2 } : {}); };
  var store = CV.store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  CV.url = function (p) { return BASE + p; };
  CV.param = function (k) { return new URLSearchParams(location.search).get(k); };
  CV.user = function () { return store.get('cv_user'); };

  /* sample prices for this version, in line with the sample sale prices in Comps */
  var PR = [3190, 398, 865, 118, 72, 165, 640, 230, 36, 505, 18, 129, 3275, 138, 410, 155, 69, 148, 899, 95, 42, 176, 24, 134];
  CV.listings.forEach(function (x, i) { x.price = PR[i]; });

  /* photos for this version: hosts and cards only */
  CV.PH.host = [20040022, 20040023, 20040024, 7783415, 7676400];
  CV.ALT.host = 'Show host at a desk with a ring light and microphone';
  var SI = { 3: ['host', 0], 4: ['hero', 2], 5: ['hero', 0], 6: ['host', 2], 7: ['live', 1], 8: ['hobby', 2], 9: ['cards', 3], 10: ['host', 1], 11: ['hobby', 5], 12: ['host', 3] };
  CV.shows.forEach(function (s) { if (SI[s.id]) s.img = SI[s.id]; });

  /* ---------- card artwork: one emblem and two colours for each set ---------- */
  var W = 'fill="#fff"', D = 'fill="#0a0b20"', S = 'fill="none" stroke="#fff" stroke-linejoin="round" stroke-linecap="round"';
  var SETS = {
    'Neon Drake': ['#ff3fa4', '#5b1fd1', '<path ' + W + ' d="M52 176c4-34 18-52 40-60L60 98l36-2-14-34 34 26 14-36 10 42c22 10 36 26 42 48l-22 6 8 14-24-4-10 12-14-12c-26 2-44 10-68 18z"/><path ' + D + ' d="m122 112 22 10-20 6z"/><path ' + S + ' stroke-width="5" opacity=".6" d="M40 60l16 14M166 60l-14 16"/>'],
    'Midnight Pitcher': ['#4f7bff', '#160f5c', '<path ' + W + ' opacity=".9" d="M146 40a62 62 0 1 0 22 92 50 50 0 1 1-22-92z"/><circle cx="118" cy="104" r="34" ' + W + '/><path d="M98 78c12 16 12 36 0 52M138 78c-12 16-12 36 0 52" fill="none" stroke="#e11d3f" stroke-width="4" stroke-dasharray="5 5"/><path ' + S + ' stroke-width="5" opacity=".55" d="M34 168l42-24M50 186l40-26"/>'],
    'Galaxy Guardians': ['#1ddcc7', '#3b1fa8', '<circle cx="100" cy="110" r="44" ' + W + '/><path d="M64 96c22 10 50 10 72-2M60 122c26 12 56 10 82-4" fill="none" stroke="#3b1fa8" stroke-width="7" opacity=".55"/><ellipse cx="100" cy="112" rx="80" ry="20" ' + S + ' stroke-width="8" transform="rotate(-20 100 112)"/><path ' + W + ' d="m44 44 4 10 10 4-10 4-4 10-4-10-10-4 10-4zM160 164l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM156 40l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>'],
    'Premier Strikers': ['#40d18d', '#0c5b5b', '<path ' + W + ' opacity=".55" d="M28 58c34 4 60 16 84 40l-20 24C76 100 56 80 28 58zM24 92c22 6 42 18 58 36l-8 16C60 122 44 106 24 92z"/><circle cx="118" cy="124" r="46" ' + W + '/><path ' + D + ' d="m118 104 18 13-7 21h-22l-7-21zM118 80l12 9-12 9-12-9zM160 112l-14 0-2 14 12 8zM76 112l14 0 2 14-12 8zM98 164l6-14 14 4v14zM138 164l-6-14-14 4v14z"/>'],
    'Crimson Courier': ['#ff5a4d', '#7a0f45', '<path ' + W + ' d="M116 34 68 122h30l-14 66 58-90h-32z"/><path ' + W + ' opacity=".7" d="M62 84C42 82 30 72 22 56c18 8 32 10 48 8zM58 106c-16 0-28-6-38-18 16 4 28 4 42 0zM60 128c-12 2-22 0-32-8 14 0 22-2 34-8zM140 84c18-2 30-12 38-28-16 8-26 10-40 8zM138 108c16 0 28-6 40-18-16 4-26 4-38 2z"/>'],
    'Solar Sentinel': ['#ffb52e', '#d1401f', '<g ' + W + '><path d="m100 28 8 30h-16zM100 200l8-30h-16zM28 114l30-8v16zM172 114l-30-8v16zM48 62l27 16-11 11zM152 62l-27 16 11 11zM48 166l27-16-11-11zM152 166l-27-16 11-11z"/><path d="M100 68c22 0 36 14 36 36 0 26-14 44-36 56-22-12-36-30-36-56 0-22 14-36 36-36z"/></g><path ' + D + ' d="M74 104c10-4 18-2 22 6v32h8v-32c4-8 12-10 22-6l-4 12-14 2v32l-8 5-8-5v-32l-14-2z"/>'],
    'Frostfang': ['#7fd8ff', '#2146b8', '<path ' + W + ' d="m48 44 28 26h48l28-26 6 62-20 44-38 34-38-34-20-44z"/><path fill="#2146b8" opacity=".35" d="m100 184-38-34-20-44 58 18zM76 70h48l-24 40z"/><path ' + D + ' d="m64 104 26 8-8 10zM136 104l-26 8 8 10zM90 148h20l-10 12z"/>'],
    'Velvet Vanguard': ['#c24bff', '#4a0f6e', '<path ' + S + ' stroke-width="11" d="M54 70l92 100M146 70 54 170"/><path ' + S + ' stroke-width="9" d="M42 146l28 28M158 146l-28 28"/><path ' + W + ' d="m60 38 20 22 20-28 20 28 20-22-6 48H66z"/><circle cx="100" cy="72" r="6" fill="#c24bff"/>'],
    'Turbo Tidal': ['#22c7ff', '#0b3f9c', '<path ' + W + ' d="M24 160c10-62 44-104 92-106 32 0 54 20 58 48-14-14-32-16-44-6-14 12-8 34 12 38 14 2 26-2 36-10-6 30-32 48-74 48-32 0-56-2-80-12z"/><path d="M46 158c12-44 34-70 62-78M74 164c4-28 14-46 28-58" fill="none" stroke="#0b3f9c" stroke-width="7" stroke-linecap="round" opacity=".5"/><g ' + W + '><circle cx="50" cy="66" r="7"/><circle cx="70" cy="46" r="5"/><circle cx="34" cy="92" r="5"/></g>'],
    'Ember Oracle': ['#ff8a1f', '#8a1238', '<path ' + W + ' d="M104 26c8 30 44 44 44 92 0 38-22 62-48 62s-48-24-48-58c0-24 12-36 22-52 4 12 8 16 14 18 0-24 4-44 16-62z"/><path ' + D + ' d="M62 126c20-26 56-26 76 0-20 26-56 26-76 0z"/><circle cx="100" cy="126" r="13" fill="#ff8a1f"/><circle cx="100" cy="126" r="5" ' + W + '/>'],
    'Skyline Slugger': ['#ff6fb0', '#27318f', '<path ' + W + ' opacity=".5" d="M26 180V112h24V84h24v36h20V62h26v52h20V92h24v88z"/><path ' + W + ' d="m56 170-10-10 62-72c14-16 34-38 46-44 8-4 18 6 14 14-6 12-28 32-44 46z"/><circle cx="58" cy="66" r="17" ' + W + '/><path d="M48 54c6 8 6 16 0 24M68 54c-6 8-6 16 0 24" fill="none" stroke="#e11d3f" stroke-width="3" stroke-dasharray="4 4"/>'],
    'Jade Phantom': ['#3fe0a0', '#0f4a4f', '<path ' + W + ' d="M100 30c40 0 62 32 62 74 0 32-8 56-20 82l-18-14-24 14-24-14-18 14c-12-26-20-50-20-82 0-42 22-74 62-74z"/><path ' + D + ' d="M100 62c24 0 36 18 36 42 0 26-14 46-36 46s-36-20-36-46c0-24 12-42 36-42z"/><path fill="#3fe0a0" d="m76 100 20 8-6 10c-8-2-12-8-14-18zM124 100l-20 8 6 10c8-2 12-8 14-18z"/>']
  };
  var OTHER = ['#7c4dff', '#c2379f'];
  function setOf(t) { for (var k in SETS) if (t.indexOf(k) === 0) return k; return null; }
  function burst(id) { var p = ''; for (var i = 0; i < 18; i++) { var a = i * 20 * Math.PI / 180, b = (i * 20 + 9) * Math.PI / 180; p += 'M100 112L' + (100 + 220 * Math.cos(a)).toFixed(0) + ' ' + (112 + 220 * Math.sin(a)).toFixed(0) + 'L' + (100 + 220 * Math.cos(b)).toFixed(0) + ' ' + (112 + 220 * Math.sin(b)).toFixed(0) + 'Z'; } return p; }
  var RAYS = burst();
  CV.art = function (title) {
    var k = setOf(title), s = k ? SETS[k] : null;
    return '<svg class="sl-art" viewBox="0 0 200 224" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="' + RAYS + '" fill="#fff" opacity=".12"/>' + (s ? s[2] : '<g transform="translate(40 52) scale(5)" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + inner(/Binder|Case/.test(title) ? 'layers' : 'gift') + '</g>') + '</svg>';
  };
  function inner(n) { return CV.icon(n).replace(/^<svg[^>]*>|<\/svg>$/g, ''); }
  CV.colours = function (t) { var k = setOf(t); return k ? SETS[k] : OTHER; };
  var vars = CV.vars = function (t) { var c = CV.colours(t); return '--c1:' + c[0] + ';--c2:' + c[1]; };
  function isBox(t) { return /Box|Case \(|Elite Case|Pack|Tin|Blaster|Booster/.test(t); }
  /* a graded slab, a raw card in a sleeve, or a sealed box */
  CV.slab = function (x, cls) {
    var t = x.title || '', pg = / \(((PSA|BGS|CGC) [\d.]+)\)/.exec(t), g = x.grade || (pg ? pg[1] : ''); if (pg) t = t.replace(pg[0], ''); var k = setOf(t);
    if (isBox(t)) return '<span class="sbox ' + (cls || '') + '" style="' + vars(t) + '" aria-hidden="true"><span class="sb-f">' + CV.art(t) + '<b>' + esc(k || 'CardVerse') + '</b><i>' + (/Pack/.test(t) ? 'Packs' : /Tin/.test(t) ? 'Tin' : /Case/.test(t) ? 'Case' : 'Booster box') + '</i></span><span class="sb-s"></span></span>';
    var m = /(\d+(\.\d)?)/.exec(g), num = m ? m[1] : '', rest = k ? t.slice(k.length).trim() : t;
    return '<span class="slab ' + (num ? '' : 'raw ') + (cls || '') + '" style="' + vars(t) + '" aria-hidden="true">' + (num ? '<span class="sl-h"><span><b>' + esc(k || t) + '</b><i>' + esc(rest || 'Holo') + '</i></span><em>' + num + '<small>' + esc(g.replace(/[\d.\s]/g, '')) + '</small></em></span>' : '') +
      '<span class="sl-c"><span class="sl-n">' + esc(k || t) + '</span>' + CV.art(t) + '<span class="sl-b">' + esc(rest || 'Collectable') + '</span></span></span>';
  };

  /* ---------- finding items ---------- */
  var ADD = [
    { id: 'X1', title: 'Screw-down case', price: 6, seller: 'CardVerse', icon: 'shield', add: 'Four corner screws, fits one card' },
    { id: 'X2', title: 'Penny sleeves, 100', price: 3, seller: 'CardVerse', icon: 'layers', add: 'Soft sleeves for raw cards' },
    { id: 'X3', title: 'Top loaders, 25', price: 5, seller: 'CardVerse', icon: 'box', add: 'Rigid holders for posting and storage' }
  ];
  CV.find = function (id) {
    return [CV.listings, CV.auctions || [], CV.ripships, CV.breaks, CV.competitions, CV.comps, ADD].reduce(function (a, l) { return a || l.filter(function (x) { return x.id === id; })[0]; }, null);
  };
  CV.link = function (x) {
    var p = { L: 'card', A: 'card', R: 'rip', B: 'break', C: 'competition', K: 'comp' }[x.id && String(x.id).charAt(0)];
    return typeof x.id === 'number' ? CV.url('show/?id=' + x.id) : CV.url((p || 'marketplace') + '/?id=' + x.id);
  };

  /* ---------- countdowns: "2h 14m", "1d 3h", "6 days" ---------- */
  CV.secs = function (s) { var n = 0; String(s).replace(/(\d+)\s*(d|h|m)/g, function (_, v, u) { n += v * { d: 86400, h: 3600, m: 60 }[u]; }); return n; };
  var t0 = Date.now();
  CV.clock = function (left) { var d = Math.floor(left / 86400), h = Math.floor(left % 86400 / 3600), m = Math.floor(left % 3600 / 60), s = left % 60, z = function (n) { return (n < 10 ? '0' : '') + n; }; return d ? d + 'd ' + z(h) + 'h ' + z(m) + 'm' : z(h) + ':' + z(m) + ':' + z(s); };
  function tick() {
    var gone = Math.floor((Date.now() - t0) / 1000);
    $$('[data-cd]').forEach(function (e) { var l = Math.max(0, +e.getAttribute('data-cd') - gone); if (e.hasAttribute('data-parts')) { var v = [Math.floor(l / 86400), Math.floor(l % 86400 / 3600), Math.floor(l % 3600 / 60), l % 60]; $$('b', e).forEach(function (b, i) { b.textContent = (v[i] < 10 ? '0' : '') + v[i]; }); } else e.textContent = CV.clock(l); });
  }
  CV.tick = tick;
  CV.parts = function (s) { return '<span class="x-cd" data-parts data-cd="' + s + '" role="timer"><span><b>00</b>days</span><span><b>00</b>hours</span><span><b>00</b>mins</span><span><b>00</b>secs</span></span>'; };

  /* ---------- product cards ---------- */
  CV.kcard = function (x, kind) {
    var img = CV.slab(x), badge = '', meta = '', price = '', act = '', href = CV.link(x);
    if (kind === 'listing') {
      var auc = x.type === 'auction';
      badge = auc ? CV.icon('clock') + '<span data-cd="' + CV.secs(x.ends) + '">' + x.ends + '</span>' : x.type === 'offers' ? 'Open to offers' : 'Buy now';
      meta = esc(x.grade) + ' · ' + esc(x.seller); price = gbp(x.price) + (auc ? '<small>' + x.bids + ' bids</small>' : '');
      act = auc ? '<a class="k-act" href="' + href + '" tabindex="-1" aria-hidden="true">Bid</a>' : '<button type="button" class="k-act" data-add="' + x.id + '" aria-label="Add ' + esc(x.title) + ' to basket">' + CV.icon('bag') + '</button>';
    }
    if (kind === 'rip') { badge = esc(x.window); meta = esc(x.host) + ' · ' + x.spots + ' packs left'; price = gbp(x.price) + '<small>per pack</small>'; act = '<button type="button" class="k-act" data-add="' + x.id + '" aria-label="Add ' + esc(x.title) + ' to basket">' + CV.icon('bag') + '</button>'; }
    if (kind === 'break') { badge = esc(x.format); meta = esc(x.host) + ' · ' + (x.left ? x.left + ' of ' + x.spots + ' spots left' : 'Full'); price = gbp(x.price) + '<small>per spot</small>'; act = '<a class="k-act" href="' + href + '" tabindex="-1" aria-hidden="true">' + (x.left ? 'Pick' : 'View') + '</a>'; }
    if (kind === 'competition') { badge = CV.icon('clock') + '<span data-cd="' + CV.secs(x.closes) + '">' + x.closes + '</span>'; meta = esc(x.kind) + ' · ' + x.entries + ' entries'; price = 'Worth ' + gbp(x.value) + '<small>free entry route</small>'; act = '<a class="k-act" href="' + href + '" tabindex="-1" aria-hidden="true">Enter</a>'; }
    if (kind === 'comps') { badge = x.sales + ' sales in 30 days'; meta = esc(x.grade); price = gbp(x.last) + '<small class="' + (x.change >= 0 ? 'up' : 'dn') + '">' + (x.change >= 0 ? '▲ +' : '▼ ') + x.change + '%</small>'; act = '<a class="k-act" href="' + href + '" tabindex="-1" aria-hidden="true">' + CV.icon('bars') + '</a>'; }
    var bar = kind === 'break' ? '<span class="k-bar"><i style="width:' + Math.round((1 - x.left / x.spots) * 100) + '%"></i></span>' : '';
    return '<article class="k" style="' + vars(x.title) + '"><div class="k-i">' + img + '<span class="k-b">' + badge + '</span></div><div class="k-t"><h3><a href="' + href + '">' + esc(x.title) + '</a></h3><p>' + meta + '</p>' + bar + '<div class="k-f"><strong>' + price + '</strong>' + act + '</div></div></article>';
  };
  CV.scard = function (s) {
    return '<article class="k k-show"><div class="k-i"><img src="' + CV.img(s.img[0], s.img[1], 560) + '" alt="" loading="lazy" width="560" height="350">' + (s.live ? '<span class="cv-live">LIVE</span><span class="cv-view">' + CV.icon('eye') + ' ' + s.viewers + '</span>' : '<span class="k-b">' + CV.icon('clock') + esc(s.when) + '</span>') + '</div><div class="k-t"><h3><a href="' + CV.link(s) + '">' + esc(s.title) + '</a></h3><p>' + esc(s.kind) + ' · ' + esc(s.host) + '</p><div class="k-f"><strong class="k-j">' + (s.live ? 'Join live' : 'See the show') + '</strong><span class="k-act">' + CV.icon(s.live ? 'play' : 'bell') + '</span></div></div></article>';
  };

  /* ---------- side basket ---------- */
  var cart = store.get('cv_cart') || [], dlg;
  CV.cart = {
    list: function () { return cart.map(function (c) { return { c: c, x: CV.find(c.id) }; }).filter(function (r) { return r.x; }); },
    count: function () { return CV.cart.list().reduce(function (n, r) { return n + r.c.q; }, 0); },
    total: function () { return CV.cart.list().reduce(function (n, r) { return n + r.c.q * r.x.price; }, 0); },
    add: function (id, q, opt) { var h = cart.filter(function (c) { return c.id === id; })[0]; if (h) { if (single(id)) h.q = 1; else if (opt) h.q = q || 1; else h.q += q || 1; if (opt) h.o = opt; } else cart.push({ id: id, q: q || 1, o: opt || '' }); save(); },
    clear: function () { cart = []; save(); }, open: function () { openCart(); }
  };
  function single(id) { return /^[LA]/.test(id) && !isBox(CV.find(id).title); }
  function maxQ(x) { return x.spots && /^R/.test(x.id) ? x.spots : 10; }
  function save() { store.set('cv_cart', cart); paint(); document.dispatchEvent(new CustomEvent('cv:cart')); }
  CV.thumb = function (x) { return x.icon ? '<span class="c-ad" aria-hidden="true">' + CV.icon(x.icon) + '</span>' : CV.slab(x); };
  function upsell() {
    var rows = CV.cart.list(), has = cart.map(function (c) { return c.id; }), sellers = rows.map(function (r) { return r.x.seller; });
    var same = CV.listings.filter(function (x) { return x.type !== 'auction' && sellers.indexOf(x.seller) > -1 && has.indexOf(x.id) < 0; }).slice(0, 2);
    var fill = CV.listings.filter(function (x) { return x.type === 'fixed' && has.indexOf(x.id) < 0 && same.indexOf(x) < 0 && x.price < 150; }).slice(0, 2 - same.length);
    return { same: same.concat(fill), hit: same.length > 0, add: ADD.filter(function (x) { return has.indexOf(x.id) < 0; }) };
  }
  function up(x, note) { return '<li>' + '<span class="c-u">' + CV.thumb(x) + '</span><span class="c-ut"><b>' + esc(x.title) + '</b><small>' + esc(note) + '</small></span><button type="button" class="c-plus" data-add="' + x.id + '" data-quiet aria-label="Add ' + esc(x.title) + ', ' + gbp(x.price) + '">+ ' + gbp(x.price) + '</button></li>'; }
  function paint() {
    var n = CV.cart.count();
    $$('[data-cart-n]').forEach(function (e) { e.textContent = n; e.hidden = !n; });
    $$('[data-cart]').forEach(function (e) { e.setAttribute('aria-label', 'Basket, ' + n + (n === 1 ? ' item' : ' items')); });
    if (!dlg) return;
    var rows = CV.cart.list(), u = upsell(), sc = $('.c-body', dlg), y = sc ? sc.scrollTop : 0;
    var body = !rows.length ? '<div class="c-empty"><span class="c-fan">' + [CV.listings[0], CV.listings[2], CV.listings[6]].map(function (x) { return CV.slab(x); }).join('') + '</span><h3>Your basket is empty</h3><p>Find a card you love and it will wait for you here.</p><a class="cv-btn" href="' + CV.url('marketplace/') + '">Browse the Marketplace</a></div>' :
      '<ul class="c-items">' + rows.map(function (r) {
        var x = r.x, one = single(x.id);
        return '<li style="' + vars(x.title) + '"><span class="c-t">' + CV.thumb(x) + '</span><div class="c-d"><b>' + (x.icon ? esc(x.title) : '<a href="' + CV.link(x) + '">' + esc(x.title) + '</a>') + '</b><small>' + esc(r.c.o || x.grade || x.add || (x.window ? 'Pack for the live opening' : '')) + ' · ' + esc(x.seller || x.host) + '</small><div class="c-r">' +
          (one || /^B/.test(x.id) ? '<span class="c-one">' + (one ? 'Single card' : r.c.q + (r.c.q > 1 ? ' spots' : ' spot')) + '</span>' : '<span class="c-q"><button type="button" data-q="-1" data-id="' + x.id + '" aria-label="One less ' + esc(x.title) + '">−</button><span>' + r.c.q + '</span><button type="button" data-q="1" data-id="' + x.id + '" aria-label="One more ' + esc(x.title) + '"' + (r.c.q >= maxQ(x) ? ' disabled' : '') + '>+</button></span>') +
          '<button type="button" class="c-rm" data-rm="' + x.id + '" aria-label="Remove ' + esc(x.title) + '">Remove</button><strong>' + gbp(x.price * r.c.q) + '</strong></div></div></li>';
      }).join('') + '</ul>' +
      '<section class="c-up"><h3>' + (u.hit ? 'Post it together' : 'Collectors also like') + '</h3><p>' + (u.hit ? 'More from sellers already in your basket.' : 'Picked from the Marketplace.') + '</p><ul>' + u.same.map(function (x) { return up(x, x.grade + ' · ' + x.seller); }).join('') + '</ul></section>' +
      (u.add.length ? '<section class="c-up"><h3>Keep it mint</h3><p>Protection for when it arrives.</p><ul>' + u.add.map(function (x) { return up(x, x.add); }).join('') + '</ul></section>' : '');
    $('.c-w', dlg).innerHTML = '<header><h2 id="c-h">Your basket' + (n ? ' <span>' + n + '</span>' : '') + '</h2><button type="button" class="c-x" data-cclose aria-label="Close basket">' + CV.icon('x') + '</button></header><div class="c-body">' + body + '</div>' +
      (rows.length ? '<footer><p class="c-sub"><span>Subtotal</span><strong>' + gbp(CV.cart.total()) + '</strong></p><a class="cv-btn b-bigbtn" href="' + CV.url('checkout/') + '">Go to checkout ' + CV.icon('arrow') + '</a><p class="c-safe">' + CV.icon('shield') + 'Payment is held until you confirm delivery. Postage is added at checkout.</p></footer>' : '');
    if ($('.c-body', dlg)) $('.c-body', dlg).scrollTop = y;
  }
  function openCart() {
    if (!dlg) {
      dlg = document.createElement('dialog'); dlg.className = 'c-drawer'; dlg.setAttribute('aria-labelledby', 'c-h'); dlg.innerHTML = '<div class="c-w"></div>'; document.body.appendChild(dlg);
      dlg.addEventListener('click', function (e) {
        var b, h; if (e.target === dlg || e.target.closest('[data-cclose]')) { dlg.close(); return; }
        if ((b = e.target.closest('[data-q]'))) { e.stopPropagation(); h = cart.filter(function (c) { return c.id === b.getAttribute('data-id'); })[0]; var d = b.getAttribute('data-q'); h.q += +d; if (h.q < 1) cart.splice(cart.indexOf(h), 1); save(); var f = $('[data-q="' + d + '"][data-id="' + h.id + '"]:not(:disabled)', dlg) || $('.c-x', dlg); f.focus(); return; }
        if ((b = e.target.closest('[data-rm]'))) { cart = cart.filter(function (c) { return c.id !== b.getAttribute('data-rm'); }); save(); $('.c-x', dlg).focus(); }
      });
      dlg.addEventListener('close', function () { document.body.classList.remove('cv-ov'); });
    }
    paint(); if (!dlg.open) { dlg.showModal(); document.body.classList.add('cv-ov'); $('.c-body', dlg).scrollTop = 0; $('.c-x', dlg).focus(); }
  }

  /* ---------- links: every old pop-up preview now goes to its real page ---------- */
  var OPEN = { signup: 'signup/', login: 'login/', how: 'how-it-works/', raffle: 'create-raffle/', shared: 'shared-ownership/', 'super': 'super-offers/', contact: 'contact/', credits: 'photo-credits/' };
  var LEGAL = { 'Fees': 'fees/', 'About CardVerse': 'about/', 'Accessibility': 'accessibility/', 'Terms of use': 'terms/', 'Privacy notice': 'privacy/', 'Cookie settings': 'cookies/' };
  function dest(spec) {
    var i = spec.indexOf(':'), n = i < 0 ? spec : spec.slice(0, i), a = i < 0 ? '' : spec.slice(i + 1);
    if (OPEN[n]) return OPEN[n]; if (n === 'legal') return LEGAL[a]; if (n === 'watch') return 'show/?id=' + a;
    if (n === 'item') { var x = CV.find(a); return x ? CV.link(x).slice(BASE.length) : null; }
  }
  function goTo(p, e) { e.preventDefault(); e.stopPropagation(); location.href = CV.url(p); }
  document.addEventListener('click', function (e) {
    var t = e.target, el; if (!t.closest) return;
    if ((el = t.closest('[data-add]'))) { e.preventDefault(); e.stopPropagation(); CV.cart.add(el.getAttribute('data-add'), +(el.getAttribute('data-qty') || 1), el.getAttribute('data-opt')); if (el.hasAttribute('data-quiet')) $('.c-x', dlg).focus(); openCart(); return; }
    if (t.closest('[data-cart]')) { e.preventDefault(); e.stopPropagation(); if (document.body.classList.contains('menu-open')) $('[data-menu-toggle]').click(); openCart(); return; }
    if ((el = t.closest('[data-go]'))) { var id = el.getAttribute('data-go'); if (id !== 'account' && id !== 'notifications') goTo(id + '/', e); return; }
    if ((el = t.closest('[data-open]'))) { var d = dest(el.getAttribute('data-open')); if (d) goTo(d, e); return; }
    if ((el = t.closest('[data-toast^="Password reset"]'))) goTo('forgot-password/', e);
  }, true);
  document.addEventListener('submit', function (e) {
    var f = e.target.closest('[data-search]'); if (!f) return;
    var q = $('input', f).value.trim(); goTo('search/' + (q ? '?q=' + encodeURIComponent(q) : ''), e);
  }, true);
  var old = /^#\/([\w-]+)/.exec(location.hash); if (old && !/^(account|notifications)$/.test(old[1])) location.replace(CV.url(old[1] + '/'));

  document.addEventListener('DOMContentLoaded', function () {
    // same card artwork on the home page as on the card's own page
    setTimeout(function () { $$('[data-featured]').forEach(function (t) { t.innerHTML = CV.listings.slice(0, 12).map(function (x) { return CV.kcard(x, 'listing'); }).join(''); }); tick(); }, 0);
    paint(); tick(); setInterval(tick, 1000);
  });
  window.addEventListener('pageshow', function (e) { if (e.persisted) { cart = store.get('cv_cart') || []; paint(); } });
})(window.CV);
