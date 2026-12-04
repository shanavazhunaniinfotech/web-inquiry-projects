(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  /* Illustrative sample watches (approximate Indian prices, not live) */
  var W = [
    { n: 'G-Shock GA-2100', b: 'Casio', p: 9995, mv: 'Quartz', st: 'Sport', mm: 45, wr: 200, dial: '#151515', shape: 'oct', strap: '#1c1c1c', light: false, pick: true, why: 'The tough everyday watch people ask about most.' },
    { n: 'Duro MDV-107', b: 'Casio', p: 6495, mv: 'Quartz', st: 'Diver', mm: 44, wr: 200, dial: '#10161f', bezel: '#1a2230', strap: '#1b1b1b', light: false, why: 'A real diver for the price of a dinner out.' },
    { n: 'Edifice EFR-526', b: 'Casio', p: 11495, mv: 'Quartz', st: 'Chronograph', mm: 43.5, wr: 100, dial: '#e9e6df', chrono: true, strap: '#9aa0a6', light: true, why: 'Racing-style chronograph on a steel bracelet.' },
    { n: 'Edge Ceramic', b: 'Titan', p: 21995, mv: 'Quartz', st: 'Dress', mm: 42, wr: 30, dial: '#0e0e10', strap: '#111', light: false, slim: true, why: 'Famously thin, made in India.' },
    { n: 'Marlin Automatic', b: 'Timex', p: 19995, mv: 'Automatic', st: 'Dress', mm: 40, wr: 30, dial: '#efe9dc', strap: '#6b3e26', light: true, why: 'A vintage-style first automatic.' },
    { n: 'Bambino', b: 'Orient', p: 16500, mv: 'Automatic', st: 'Dress', mm: 40.5, wr: 30, dial: '#efe4cc', strap: '#4a2c1c', light: true, pick: true, why: 'The classic answer to "best dress watch under ₹20k".' },
    { n: '5 Sports', b: 'Seiko', p: 24500, mv: 'Automatic', st: 'Sport', mm: 42.5, wr: 100, dial: '#13202e', bezel: '#0f1722', strap: '#9aa0a6', light: false, why: 'The automatic sports watch for every wrist.' },
    { n: 'Promaster Diver', b: 'Citizen', p: 21500, mv: 'Solar', st: 'Diver', mm: 44, wr: 200, dial: '#0d1a2b', bezel: '#14273f', strap: '#1b1b1b', light: false, why: 'Light-powered, so you never change a battery.' },
    { n: 'Tsuyosa', b: 'Citizen', p: 31000, mv: 'Automatic', st: 'Sport', mm: 40, wr: 50, dial: '#1f5a46', strap: '#9aa0a6', light: false, why: 'A bright integrated-bracelet look.' },
    { n: 'Presage Cocktail Time', b: 'Seiko', p: 39500, mv: 'Automatic', st: 'Dress', mm: 40.5, wr: 50, dial: '#2d5f8f', strap: '#3a2418', light: false, pick: true, why: 'The sunburst dial that photographs beautifully.' },
    { n: '5 Sports GMT', b: 'Seiko', p: 38000, mv: 'Automatic', st: 'GMT', mm: 42.5, wr: 100, dial: '#141414', bezel: '#7b1c25', bezel2: '#1d2f55', gmt: true, strap: '#9aa0a6', light: false, why: 'Two time zones, for the frequent flyer.' },
    { n: 'Khaki Field Mechanical', b: 'Hamilton', p: 49000, mv: 'Hand-wound', st: 'Field', mm: 38, wr: 50, dial: '#2f3a2a', strap: '#5b5a3c', light: false, field: true, why: 'Wind it each morning, a small daily ritual.' },
    { n: 'PRX Powermatic 80', b: 'Tissot', p: 63000, mv: 'Automatic', st: 'Sport', mm: 40, wr: 100, dial: '#1e3f73', shape: 'cushion', strap: '#9aa0a6', light: false, pick: true, why: 'The 70s-style watch everyone is talking about.' },
    { n: 'Conquest', b: 'Longines', p: 165000, mv: 'Automatic', st: 'Sport', mm: 41, wr: 100, dial: '#1a1a1a', strap: '#9aa0a6', light: false, why: 'A step into Swiss luxury.' },
    { n: 'Black Bay 58', b: 'Tudor', p: 340000, mv: 'Automatic', st: 'Diver', mm: 39, wr: 200, dial: '#121212', bezel: '#121212', strap: '#9aa0a6', light: false, gold: true, why: 'A vintage diver sized for Indian wrists.' },
    { n: 'Seamaster Diver 300M', b: 'Omega', p: 560000, mv: 'Automatic', st: 'Diver', mm: 42, wr: 300, dial: '#16324f', bezel: '#16324f', strap: '#9aa0a6', light: false, why: 'The grail diver.' }
  ];
  W.forEach(function (w, i) { w.id = i; w.stock = i % 3 !== 1; });

  var BUDGET = [
    { k: 'u10', l: 'Under ₹10k', t: function (p) { return p < 10000; } },
    { k: '10-25', l: '₹10–25k', t: function (p) { return p >= 10000 && p < 25000; } },
    { k: '25-50', l: '₹25–50k', t: function (p) { return p >= 25000 && p < 50000; } },
    { k: '50-1l', l: '₹50k–1L', t: function (p) { return p >= 50000 && p < 100000; } },
    { k: '1l', l: 'Above ₹1L', t: function (p) { return p >= 100000; } }
  ];
  var MOVES = ['Quartz', 'Solar', 'Automatic', 'Hand-wound'];
  var STYLES = ['Dress', 'Diver', 'Sport', 'Field', 'Chronograph', 'GMT'];

  var state = { budget: [], move: [], style: [], size: 46, sort: 'pick', phase: 1, cmp: [] };

  function inr(p) { return '₹' + p.toLocaleString('en-IN'); }

  /* Drawn dial illustration */
  function dial(w) {
    var hand = w.light ? '#1a1a1a' : '#f3efe8', idx = w.light ? '#2a2a2a' : (w.gold ? '#d8bb7a' : '#e9e4da');
    var s = '<svg viewBox="0 0 200 200" aria-hidden="true">';
    s += '<rect x="74" y="0" width="52" height="40" rx="6" fill="' + w.strap + '"/><rect x="74" y="160" width="52" height="40" rx="6" fill="' + w.strap + '"/>';
    s += '<rect x="168" y="92" width="10" height="16" rx="2" fill="#bfc3c7"/>';
    if (w.shape === 'oct') s += '<polygon points="70,28 130,28 172,70 172,130 130,172 70,172 28,130 28,70" fill="#2a2a2a" stroke="#111" stroke-width="2"/>';
    else if (w.shape === 'cushion') s += '<rect x="30" y="30" width="140" height="140" rx="42" fill="#c9cdd1"/>';
    else s += '<circle cx="100" cy="100" r="72" fill="' + (w.gold ? '#c9cdd1' : '#c9cdd1') + '"/>';
    if (w.bezel) {
      if (w.bezel2) s += '<path d="M100 28a72 72 0 0 1 0 144" fill="' + w.bezel2 + '"/><path d="M100 172a72 72 0 0 1 0-144" fill="' + w.bezel + '"/>';
      else s += '<circle cx="100" cy="100" r="70" fill="' + w.bezel + '"/>';
      for (var t = 0; t < 60; t += 5) { var a = t * 6 * Math.PI / 180; s += '<line x1="' + (100 + 63 * Math.sin(a)) + '" y1="' + (100 - 63 * Math.cos(a)) + '" x2="' + (100 + 68 * Math.sin(a)) + '" y2="' + (100 - 68 * Math.cos(a)) + '" stroke="' + (w.gold ? '#d8bb7a' : '#e9e4da') + '" stroke-width="' + (t === 0 ? 4 : 2) + '"/>'; }
      s += '<circle cx="100" cy="100" r="58" fill="' + w.dial + '"/>';
    } else {
      s += '<circle cx="100" cy="100" r="' + (w.shape === 'oct' ? 56 : 64) + '" fill="' + w.dial + '"/>';
    }
    if (w.shape === 'cushion') s += '<circle cx="100" cy="100" r="58" fill="' + w.dial + '"/>';
    var R = w.bezel ? 52 : (w.shape === 'oct' ? 50 : 57);
    for (var h = 0; h < 12; h++) {
      var an = h * 30 * Math.PI / 180, len = h % 3 === 0 ? 11 : 6, wd = h % 3 === 0 ? 4 : 2.4;
      if (w.field && h % 3 !== 0) { s += '<text x="' + (100 + (R - 9) * Math.sin(an)) + '" y="' + (104 - (R - 9) * Math.cos(an)) + '" fill="' + idx + '" font-size="10" font-family="Manrope,sans-serif" text-anchor="middle">' + (h === 0 ? 12 : h) + '</text>'; continue; }
      s += '<line x1="' + (100 + R * Math.sin(an)) + '" y1="' + (100 - R * Math.cos(an)) + '" x2="' + (100 + (R - len) * Math.sin(an)) + '" y2="' + (100 - (R - len) * Math.cos(an)) + '" stroke="' + idx + '" stroke-width="' + wd + '" stroke-linecap="round"/>';
    }
    if (w.chrono) [[100, 72], [76, 108], [124, 108]].forEach(function (c) { s += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="12" fill="none" stroke="' + idx + '" stroke-width="1.4" opacity=".7"/>'; });
    s += '<text x="100" y="' + (w.chrono ? 140 : 76) + '" fill="' + idx + '" font-size="8" font-family="Manrope,sans-serif" font-weight="700" letter-spacing="1.5" text-anchor="middle" opacity=".85">' + w.b.toUpperCase() + '</text>';
    function hnd(deg, l, wd, col) { var a = deg * Math.PI / 180; return '<line x1="100" y1="100" x2="' + (100 + l * Math.sin(a)) + '" y2="' + (100 - l * Math.cos(a)) + '" stroke="' + col + '" stroke-width="' + wd + '" stroke-linecap="round"/>'; }
    if (w.gmt) s += hnd(250, R - 6, 2, '#d23b3b');
    s += hnd(305, R * 0.58, 5.5, hand) + hnd(60, R * 0.86, 3.6, hand) + hnd(200, R * 0.9, 1.4, '#c0392b');
    s += '<circle cx="100" cy="100" r="3.6" fill="' + hand + '"/></svg>';
    return s;
  }

  /* Filter chips */
  function chips(key, items) {
    var box = document.querySelector('.chips[data-key="' + key + '"]');
    box.innerHTML = items.map(function (it) { var k = it.k || it, l = it.l || it; return '<button type="button" data-v="' + k + '" aria-pressed="false">' + l + '</button>'; }).join('');
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var v = b.dataset.v, arr = state[key], i = arr.indexOf(v);
      if (i > -1) arr.splice(i, 1); else arr.push(v);
      b.setAttribute('aria-pressed', String(i === -1));
      draw();
    });
  }
  chips('budget', BUDGET); chips('move', MOVES); chips('style', STYLES);
  $('#size').addEventListener('input', function (e) { state.size = +e.target.value; $('#sizeOut').textContent = 'up to ' + state.size + ' mm'; draw(); });
  $('#sort').addEventListener('change', function (e) { state.sort = e.target.value; draw(); });
  $('#reset').addEventListener('click', function () {
    state.budget = []; state.move = []; state.style = []; state.size = 46; $('#size').value = 46; $('#sizeOut').textContent = 'up to 46 mm';
    $$('.chips button').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); }); draw();
  });

  function list() {
    var r = W.filter(function (w) {
      if (state.budget.length && !state.budget.some(function (k) { return BUDGET.filter(function (b) { return b.k === k; })[0].t(w.p); })) return false;
      if (state.move.length && state.move.indexOf(w.mv) < 0) return false;
      if (state.style.length && state.style.indexOf(w.st) < 0) return false;
      return w.mm <= state.size;
    });
    var s = state.sort;
    r.sort(function (a, b) {
      if (s === 'lo') return a.p - b.p; if (s === 'hi') return b.p - a.p; if (s === 'size') return a.mm - b.mm;
      return (b.pick ? 1 : 0) - (a.pick ? 1 : 0) || a.p - b.p;
    });
    return r;
  }

  function draw() {
    var r = list(), p2 = state.phase === 2;
    $('#count').textContent = r.length + (r.length === 1 ? ' watch' : ' watches') + ' match';
    $('#empty').hidden = r.length > 0;
    $('#grid').innerHTML = r.map(function (w) {
      var on = state.cmp.indexOf(w.id) > -1;
      return '<article class="card">' + (w.pick ? '<span class="pick">OUR PICK</span>' : '') +
        '<div class="dial">' + dial(w) + '</div>' +
        '<div><p class="meta">' + w.b + '</p><h3>' + w.n + '</h3></div>' +
        '<div class="tags"><span>' + w.mv + '</span><span>' + w.st + '</span><span>' + w.mm + ' mm</span><span>' + w.wr + ' m</span></div>' +
        '<p class="meta">' + w.why + '</p>' +
        '<div class="price"><b>' + inr(w.p) + '</b>' + (p2 ? (w.stock ? '<span class="stock">In stock</span>' : '<small>Sold out · notify me</small>') : '<small>approx. price</small>') + '</div>' +
        '<div class="acts"><button type="button" class="btn rev" data-rev="' + w.id + '">▶ Review</button>' +
        (p2 ? '<button type="button" class="btn" data-buy="' + w.id + '"' + (w.stock ? '' : ' disabled style="opacity:.5;cursor:not-allowed"') + '>Add to bag</button>' : '<button type="button" class="btn" data-check="' + w.id + '">Check price ↗</button>') + '</div>' +
        '<label class="cmpchk"><input type="checkbox" data-cmp="' + w.id + '"' + (on ? ' checked' : '') + '> Compare</label>' +
        '</article>';
    }).join('');
  }

  $('#grid').addEventListener('click', function (e) {
    var t = e.target;
    if (t.dataset.rev) { var w = W[+t.dataset.rev]; $('#vidTitle').textContent = 'Our review: ' + w.b + ' ' + w.n; $('#vid').showModal(); return; }
    if (t.dataset.check) { toast('Phase 1: opens the best price at a partner store, which can earn you a commission'); return; }
    if (t.dataset.buy) { toast('Added to bag. In Phase 2 this is real Shopify checkout'); return; }
  });
  $('#grid').addEventListener('change', function (e) {
    var t = e.target; if (!t.dataset.cmp) return;
    var id = +t.dataset.cmp, i = state.cmp.indexOf(id);
    if (t.checked) { if (state.cmp.length >= 3) { t.checked = false; toast('Compare up to 3 watches'); return; } state.cmp.push(id); }
    else if (i > -1) state.cmp.splice(i, 1);
    tray();
  });

  function tray() {
    $('#tray').hidden = state.cmp.length === 0;
    $('#trayList').innerHTML = state.cmp.map(function (id) { return '<span>' + W[id].b + ' ' + W[id].n + '</span>'; }).join('');
    $('#compareBtn').disabled = state.cmp.length < 2;
    $('#compareBtn').textContent = state.cmp.length < 2 ? 'Pick 2–3 to compare' : 'Compare ' + state.cmp.length;
  }
  $('#trayClear').addEventListener('click', function () { state.cmp = []; tray(); draw(); });
  $('#compareBtn').addEventListener('click', function () {
    var ws = state.cmp.map(function (id) { return W[id]; });
    var lo = Math.min.apply(null, ws.map(function (w) { return w.p; })), wr = Math.max.apply(null, ws.map(function (w) { return w.wr; }));
    var rows = [
      ['', function (w) { return dial(w) + '<b>' + w.n + '</b><br><small>' + w.b + '</small>'; }],
      ['Price', function (w) { return '<span' + (w.p === lo ? ' class="win"' : '') + '>' + inr(w.p) + (w.p === lo ? ' · lowest' : '') + '</span>'; }],
      ['Movement', function (w) { return w.mv; }],
      ['Case size', function (w) { return w.mm + ' mm'; }],
      ['Water resistance', function (w) { return '<span' + (w.wr === wr ? ' class="win"' : '') + '>' + w.wr + ' m</span>'; }],
      ['Style', function (w) { return w.st; }],
      ['Our take', function (w) { return w.why; }]
    ];
    $('#cmpTable').innerHTML = rows.map(function (r) { return '<tr><th>' + r[0] + '</th>' + ws.map(function (w) { return '<td>' + r[1](w) + '</td>'; }).join('') + '</tr>'; }).join('');
    $('#cmp').showModal();
  });
  $$('dialog').forEach(function (d) {
    d.addEventListener('click', function (e) { if (e.target === d || e.target.hasAttribute('data-close')) d.close(); });
  });

  /* Phase switch */
  $$('.switch button').forEach(function (b) {
    b.addEventListener('click', function () {
      state.phase = +b.dataset.phase;
      document.body.className = 'p' + state.phase;
      $$('.switch button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      draw();
      toast(state.phase === 2 ? 'Phase 2: same pages, now a shop' : 'Phase 1: discovery and reviews');
    });
  });

  /* Mobile filters sheet */
  $('#doneFilters').addEventListener('click', function () { $('#filters').classList.remove('open'); $('#grid').scrollIntoView({ behavior: 'smooth' }); });
  $('#openFilters').addEventListener('click', function () { $('#filters').classList.add('open'); });
  document.addEventListener('click', function (e) {
    var f = $('#filters');
    if (f.classList.contains('open') && !f.contains(e.target) && e.target.id !== 'openFilters') f.classList.remove('open');
  });

  var tt;
  function toast(m) { var t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('on'); }, 2600); }

  draw(); tray();
})();
