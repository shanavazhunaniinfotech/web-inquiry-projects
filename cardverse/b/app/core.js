/* Hobby Index dashboards: the shared parts every page is built from.
   list() search, filters, sort, page numbers, export · pop() pop-outs with a way back · fld() forms · chart(), bars() · draw() */
window.A = window.A || {};
(function (A, CV) {
  'use strict';
  var esc = A.esc = CV.esc, $ = A.$ = CV.$, $$ = A.$$ = CV.$$;
  var X = {
    plus: '<path d="M12 5v14M5 12h14"/>', edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/>', trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>', down2: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
    camera: '<path d="M4 8h4l2-3h4l2 3h4v11H4z"/><circle cx="12" cy="13" r="3.500"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>', cog: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M18.400 5.600l-2.200 2.200M7.800 16.200l-2.200 2.200"/>',
    wallet: '<path d="M4 7h15v12H4zM4 7l11-3v3"/><circle cx="15.500" cy="13" r="1.200"/>', grid: '<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>', list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>', alert: '<path d="M12 4 3 20h18z"/><path d="M12 10v4M12 17h.01"/>',
    cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>', ban: '<circle cx="12" cy="12" r="9"/><path d="m6 6 12 12"/>', scan: '<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M4 12h16"/>', book: '<path d="M5 4h14v16H5zM9 4v16"/>', pause: '<path d="M8 5v14M16 5v14"/>', copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',
    undo: '<path d="M9 7H4V2M4 7a9 9 0 1 1-1 8"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', chart: '<path d="M4 19h16M5 15l5-5 4 3 6-7"/>', hand: '<path d="m4 12 5-5 4 3 3-3 4 4-7 7-4-4"/>', out: '<path d="M14 4H5v16h9M10 12h11M17 8l4 4-4 4"/>', history: '<path d="M4 12a8 8 0 1 0 3-6L4 8M4 3v5h5M12 8v4l3 2"/>', print: '<path d="M7 9V3h10v6M7 17H4V9h16v8h-3M7 14h10v7H7z"/>', pin: '<path d="M9 4h6l-1 6 3 3H7l3-3zM12 13v7"/>', mute: '<path d="M4 9h4l5-4v14l-5-4H4zM17 9l4 6M21 9l-4 6"/>'
  };
  var ic = A.ic = function (n) { return X[n] ? '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + X[n] + '</svg>' : CV.icon(n); };

  /* ---------- money, dates ---------- */
  var DAY = A.DAY = 864e5, HR = A.HR = 36e5;
  A.m = function (n) { return (n < 0 ? '-' : '') + '£' + Math.abs(Math.round(n * 100) / 100).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  A.num = function (v) { var n = parseFloat(String(v).replace(/[£,\s]/g, '')); return isNaN(n) ? 0 : Math.round(n * 100) / 100; };
  A.date = function (t) { return new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); };
  A.time = function (t) { return new Date(t).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); };
  A.dt = function (t) { var d = Math.floor((mid(t) - mid(Date.now())) / DAY + .5); return (d === 0 ? 'Today' : d === -1 ? 'Yesterday' : d === 1 ? 'Tomorrow' : A.date(t)) + ', ' + A.time(t); };
  function mid(t) { var d = new Date(t); d.setHours(12, 0, 0, 0); return +d; }
  A.ago = function (t) { var s = (Date.now() - t) / 1000; return s < 60 ? 'Just now' : s < 3600 ? Math.floor(s / 60) + ' min ago' : s < 86400 ? Math.floor(s / 3600) + (s < 7200 ? ' hour ago' : ' hours ago') : s < 172800 ? 'Yesterday' : s < 6048e2 ? Math.floor(s / 86400) + ' days ago' : A.date(t); };
  A.left = function (t) { var s = Math.max(0, Math.floor((t - Date.now()) / 1000)); return s ? '<span data-until="' + t + '">' + CV.clock(s) + '</span>' : 'Ended'; };
  A.pl = function (n, w, ws) { return n + ' ' + (n === 1 ? w : ws || w + 's'); };
  A.sum = function (a, f) { return Math.round(a.reduce(function (s, x) { return s + f(x); }, 0) * 100) / 100; };

  /* ---------- drawing: the page is layer "p", pop-outs are "m0", "m1"... Each layer keeps its own form state and handlers ---------- */
  var H = {}, cur = 'p', n = 0, scopes = {}, PS = { f: {}, err: {} };
  A.P = []; A.ui = {}; A.S = PS;
  A.h = function (fn) { var id = cur + '-' + (++n); H[id] = fn; return id; };
  function clear(l) { Object.keys(H).forEach(function (k) { if (k.indexOf(l + '-') === 0) delete H[k]; }); }
  function scope(id) { return scopes[String(id).split('-')[0]] || PS; }

  /* o: cls ('ghost','bad','sm','txt'), ic, aria, dis */
  A.btn = function (label, act, o) {
    o = typeof o === 'string' ? { cls: o } : o || {}; var c = 'a-btn ' + (o.cls || ''), a = (o.aria ? ' aria-label="' + esc(o.aria) + '"' : '') + (o.id ? ' id="' + o.id + '"' : ''), i = (o.ic ? ic(o.ic) : '') + '<span>' + label + '</span>';
    if (typeof act === 'string') return '<a class="' + c + '" href="' + act + '"' + a + '>' + i + '</a>';
    return '<button type="button" class="' + c + '" data-h="' + A.h(act) + '"' + a + (o.dis ? ' disabled' : '') + '>' + i + '</button>';
  };
  A.icb = function (i, label, act, cls) { return '<button type="button" class="a-ib ' + (cls || '') + '" data-h="' + A.h(act) + '" aria-label="' + esc(label) + '" title="' + esc(label) + '">' + ic(i) + '</button>'; };
  A.lnk = function (label, act) { return typeof act === 'string' ? '<a class="a-lnk" href="' + act + '">' + label + '</a>' : '<button type="button" class="a-lnk" data-h="' + A.h(act) + '">' + label + '</button>'; };
  A.go = function (h) { location.hash = h; };
  A.toast = function (t) { CV.toast(t); };

  /* tones: ok, wait, bad, info, off. Always words with the colour */
  A.tag = function (t, tone) { return '<span class="a-tag ' + (tone || 'off') + '">' + esc(t) + '</span>'; };
  A.card = function (title, body, o) { o = o || {}; return '<section class="a-card ' + (o.cls || '') + '">' + (title ? '<header><h2>' + title + '</h2>' + (o.right || '') + '</header>' : '') + (o.sub ? '<p class="a-sub">' + o.sub + '</p>' : '') + body + '</section>'; };
  A.head = function (t, sub, right) { return '<div class="a-head"><div><h1 tabindex="-1">' + t + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</div>' + (right ? '<div class="a-acts">' + right + '</div>' : '') + '</div>'; };
  A.stat = function (label, val, href, o) { o = o || {}; return '<a class="a-stat ' + (o.tone || '') + '" href="' + href + '">' + ic(o.ic || 'bars') + '<strong>' + val + '</strong><span>' + label + '</span>' + (o.sub ? '<small>' + o.sub + '</small>' : '') + '</a>'; };
  A.stats = function (a) { return '<div class="a-stats">' + a.join('') + '</div>'; };
  A.empty = function (t, x, b, i) { return '<div class="a-empty">' + ic(i || 'layers') + '<h3>' + t + '</h3><p>' + (x || '') + '</p>' + (b || '') + '</div>'; };
  A.note = function (x, tone) { return '<p class="a-note ' + (tone || '') + '">' + ic(tone === 'bad' ? 'alert' : tone === 'ok' ? 'check' : 'shield') + '<span>' + x + '</span></p>'; };
  A.dl = function (rows) { return '<dl class="a-dl">' + rows.filter(Boolean).map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl>'; };
  A.thumb = function (title, grade) { return '<span class="a-th">' + CV.slab({ title: title, grade: grade || '' }) + '</span>'; };
  A.item = function (title, sub, grade) { return '<span class="a-item">' + A.thumb(title, grade) + '<span><b>' + esc(title) + '</b><small>' + sub + '</small></span></span>'; };
  A.av = function (name) { var c = 0; String(name).split('').forEach(function (x) { c += x.charCodeAt(0); }); return '<span class="a-av c' + c % 5 + '" aria-hidden="true">' + esc(String(name).charAt(0).toUpperCase()) + '</span>'; };
  A.seg = function (items, val, fn, label) { return '<div class="a-seg" role="group" aria-label="' + esc(label || 'View') + '">' + items.map(function (i) { return '<button type="button" aria-pressed="' + (i[0] === val) + '" data-h="' + A.h(function () { fn(i[0]); }) + '">' + i[1] + '</button>'; }).join('') + '</div>'; };
  A.sw = function (label, on, fn, sub) { return '<label class="a-sw"><input type="checkbox" role="switch" data-c="' + A.h(fn) + '"' + (on ? ' checked' : '') + '><i aria-hidden="true"></i><span><b>' + label + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</span></label>'; };
  A.log = function (rows) { return '<ol class="a-log">' + rows.map(function (r) { return '<li><b>' + r[0] + '</b><span>' + r[1] + '</span></li>'; }).join('') + '</ol>'; };

  /* ---------- form fields: each one is tied to a key in its layer's own state ---------- */
  A.fld = function (l, k, o) {
    o = o || {}; var S = A.S, id = cur + '-f-' + k, e = S.err[k], v; if (S.f[k] === undefined) S.f[k] = o.v === undefined ? (o.t === 'check' ? false : '') : o.v; v = S.f[k];
    var at = ' id="' + id + '" data-k="' + k + '" data-l="' + cur + '"' + (o.re ? ' data-re' : '') + (e ? ' aria-invalid="true"' : '') + (o.hint || e ? ' aria-describedby="' + id + '-d"' : ''), b;
    if (o.t === 'check') return '<div class="a-f ' + (o.w || '') + '"><label class="a-ck"><input type="checkbox"' + at + (v ? ' checked' : '') + '><span>' + l + '</span></label>' + (e ? '<p class="a-err" id="' + id + '-d">' + e + '</p>' : '') + '</div>';
    if (o.t === 'photos') { v = v || []; b = '<div class="a-ph">' + v.map(function (s, i) { return '<span class="a-pv">' + (s === 'art' ? CV.slab({ title: (S.f.set || 'Neon Drake') + ' ' + (S.f.name || 'Holo Rare'), grade: S.f.grade || '' }) : '<img src="' + s + '" alt="Photo ' + (i + 1) + '">') + '<button type="button" class="a-ib" aria-label="Remove photo ' + (i + 1) + '" data-h="' + A.h(function () { v.splice(i, 1); S.dirty = true; }) + '">' + ic('x') + '</button></span>'; }).join('') + '<label class="a-up">' + ic('camera') + '<b>' + (v.length ? 'Add another photo' : 'Add photos') + '</b><small>Take one or choose from your device</small><input type="file" accept="image/*" multiple data-file="' + k + '" data-l="' + cur + '" id="' + id + '"></label></div>'; }
    else if (o.t === 'select') b = '<select' + at + '>' + o.o.map(function (x) { var a = Array.isArray(x) ? x : [x, x]; return '<option value="' + esc(a[0]) + '"' + (String(a[0]) === String(v) ? ' selected' : '') + '>' + esc(a[1]) + '</option>'; }).join('') + '</select>';
    else if (o.t === 'radio') b = '<div class="a-rad" role="radiogroup" aria-label="' + esc(l) + '">' + o.o.map(function (x) { return '<label class="' + (x[0] === v ? 'on' : '') + '"><input type="radio" name="' + id + '" value="' + esc(x[0]) + '" data-k="' + k + '" data-l="' + cur + '" data-re' + (x[0] === v ? ' checked' : '') + '><span><b>' + x[1] + '</b>' + (x[2] ? '<small>' + x[2] + '</small>' : '') + '</span></label>'; }).join('') + '</div>';
    else if (o.t === 'area') b = '<textarea rows="' + (o.rows || 4) + '"' + at + ' placeholder="' + esc(o.ph || '') + '">' + esc(v) + '</textarea>';
    else b = (o.t === 'money' ? '<span class="a-gbp"><i aria-hidden="true">£</i>' : '') + '<input type="' + (o.t === 'money' || !o.t ? 'text' : o.t) + '"' + (o.t === 'money' ? ' inputmode="decimal" placeholder="0.00"' : ' placeholder="' + esc(o.ph || '') + '"') + (o.max ? ' maxlength="' + o.max + '"' : '') + (o.ac ? ' autocomplete="' + o.ac + '"' : '') + (o.min ? ' min="' + o.min + '"' : '') + at + ' value="' + esc(v) + '">' + (o.t === 'money' ? '</span>' : '');
    return '<div class="a-f ' + (o.w || '') + '">' + (o.t === 'radio' || o.t === 'photos' ? '<span class="a-l">' + l + '</span>' : '<label for="' + id + '">' + l + (o.opt ? ' <em>optional</em>' : '') + '</label>') + b + (o.hint && !e ? '<small id="' + id + '-d">' + o.hint + '</small>' : '') + (e ? '<p class="a-err" id="' + id + '-d" role="alert">' + e + '</p>' : '') + '</div>';
  };
  A.form = function (a) { return '<div class="a-form">' + a.join('') + '</div>'; };
  /* need({key: [ok?, 'message']}) */
  A.need = function (r) { var S = A.S, bad = null; S.err = {}; Object.keys(r).forEach(function (k) { if (!r[k][0]) { S.err[k] = r[k][1]; bad = bad || k; } }); if (bad) { S.focus = bad; S.keep = true; } return !bad; };
  A.v = function (k) { var v = A.S.f[k]; return typeof v === 'string' ? v.trim() : v; };
  A.OKMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /* ---------- lists ----------
     o: k, rows, cols [[heading, html(r), sort(r)?, export(r)?, class?]], find(r), tabs [[key,label,test]], filters [{k,l,o,f(r,v)}], sorts [[label, compare]], open(r), per, empty [title,text,button], bulk [[label, fn(rows), icon]], ph, file, grid(r) */
  A.list = function (o) {
    var u = A.ui[o.k] || (A.ui[o.k] = { q: '', f: {}, p: 1, s: 0, t: '', sel: [] }), rows = o.rows, all = rows.length, per = o.per || 8;
    if (o.tabs && !o.tabs.some(function (t) { return t[0] === u.t; })) u.t = o.tabs[0][0];
    var base = rows.filter(function (r) { return (!u.q || o.find(r).toLowerCase().indexOf(u.q.toLowerCase()) > -1) && (o.filters || []).every(function (f) { return !u.f[f.k] || f.f(r, u.f[f.k]); }); });
    var tab = o.tabs && o.tabs.filter(function (t) { return t[0] === u.t; })[0]; rows = tab && tab[2] ? base.filter(tab[2]) : base.slice();
    if (o.sorts && o.sorts[u.s]) rows.sort(o.sorts[u.s][1]);
    var pages = Math.max(1, Math.ceil(rows.length / per)); if (u.p > pages) u.p = pages; var from = (u.p - 1) * per, show = rows.slice(from, from + per);
    var active = u.q || Object.keys(u.f).some(function (k) { return u.f[k]; });
    var reset = function () { u.q = ''; u.f = {}; u.p = 1; };
    var h = '<div class="a-list" id="L-' + o.k + '">';
    if (o.tabs) h += '<div class="a-tabs" role="group" aria-label="Show">' + o.tabs.map(function (t) { return '<button type="button" aria-pressed="' + (t[0] === u.t) + '" data-h="' + A.h(function () { u.t = t[0]; u.p = 1; u.sel = []; }) + '">' + t[1] + ' <i>' + (t[2] ? base.filter(t[2]).length : base.length) + '</i></button>'; }).join('') + '</div>';
    if (all || active) {
      h += '<div class="a-tools"><label class="a-q">' + ic('search') + '<span class="cv-sr-only">' + esc(o.ph || 'Search') + '</span><input type="search" id="q-' + o.k + '" data-i="' + A.h(function (e) { u.q = e.value; u.p = 1; }) + '" value="' + esc(u.q) + '" placeholder="' + esc(o.ph || 'Search') + '" autocomplete="off"></label>' +
        (o.filters || []).map(function (f, i) { return '<label class="a-fs"><span>' + f.l + '</span><select id="fs-' + o.k + i + '" data-c="' + A.h(function (e) { u.f[f.k] = e.value; u.p = 1; }) + '"><option value="">All</option>' + f.o.map(function (x) { var a = Array.isArray(x) ? x : [x, x]; return '<option value="' + esc(a[0]) + '"' + (u.f[f.k] === a[0] ? ' selected' : '') + '>' + esc(a[1]) + '</option>'; }).join('') + '</select></label>'; }).join('') +
        (o.sorts ? '<label class="a-fs"><span>Sort</span><select id="so-' + o.k + '" data-c="' + A.h(function (e) { u.s = +e.value; u.p = 1; }) + '">' + o.sorts.map(function (s, i) { return '<option value="' + i + '"' + (i === u.s ? ' selected' : '') + '>' + s[0] + '</option>'; }).join('') + '</select></label>' : '') +
        (o.noexp ? '' : A.btn('Export', function () { A.csv(o, rows); return false; }, { cls: 'ghost', ic: 'down2', aria: 'Export this list as a spreadsheet file' })) + '</div>';
    }
    if (o.bulk && u.sel.length) { var picked = o.rows.filter(function (r) { return u.sel.indexOf(r.id) > -1; }); h += '<div class="a-bulk"><b>' + picked.length + ' selected</b>' + o.bulk.map(function (b) { return A.btn(b[0], function () { b[1](picked, function () { u.sel = []; }); }, { cls: 'sm ghost', ic: b[2] }); }).join('') + A.lnk('Clear', function () { u.sel = []; }) + '</div>'; }
    if (!rows.length) h += active ? A.empty('Nothing matches that', 'Try fewer words or clear the filters.', A.btn('Clear search and filters', reset, 'ghost'), 'search') : A.empty.apply(null, o.empty && !(tab && tab[2] && all) ? [o.empty[0], o.empty[1], typeof o.empty[2] === 'function' ? o.empty[2]() : o.empty[2], o.empty[3]] : ['Nothing here right now', 'New items will show up here.', '', 'check']);
    else if (o.grid) h += '<div class="a-grid ' + (o.gcls || '') + '">' + show.map(o.grid).join('') + '</div>';
    else h += '<div class="a-tw"><table class="a-t"><thead><tr>' + (o.bulk ? '<th class="ck"><input type="checkbox" aria-label="Select this page" data-c="' + A.h(function (e) { show.forEach(function (r) { var i = u.sel.indexOf(r.id); if (e.checked && i < 0) u.sel.push(r.id); if (!e.checked && i > -1) u.sel.splice(i, 1); }); }) + '"' + (show.every(function (r) { return u.sel.indexOf(r.id) > -1; }) ? ' checked' : '') + '></th>' : '') + o.cols.map(function (c) { return '<th class="' + (c[4] || '') + '">' + c[0] + '</th>'; }).join('') + (o.open ? '<th class="go"><span class="cv-sr-only">Open</span></th>' : '') + '</tr></thead><tbody>' + show.map(function (r) {
      var op = o.open && o.open(r), hid = typeof op === 'function' ? A.h(op) : op ? A.h(function () { A.go(op); return false; }) : '';
      return '<tr' + (hid ? ' data-h="' + hid + '" class="lk"' : '') + '>' + (o.bulk ? '<td class="ck"><input type="checkbox" aria-label="Select ' + esc(o.find(r).slice(0, 40)) + '" data-c="' + A.h(function (e) { var i = u.sel.indexOf(r.id); if (e.checked) u.sel.push(r.id); else u.sel.splice(i, 1); }) + '"' + (u.sel.indexOf(r.id) > -1 ? ' checked' : '') + '></td>' : '') + o.cols.map(function (c, i) { return '<td class="' + (c[4] || '') + (i ? '' : ' first') + '" data-t="' + esc(String(c[0]).replace(/<[^>]+>/g, '')) + '">' + c[1](r) + '</td>'; }).join('') + (op ? '<td class="go"><button type="button" class="a-ib" data-h="' + hid + '" aria-label="Open ' + esc(o.find(r).slice(0, 50)) + '">' + ic('right') + '</button></td>' : '') + '</tr>';
    }).join('') + '</tbody></table></div>';
    if (rows.length) h += '<div class="a-pg"><span>' + (from + 1) + ' to ' + (from + show.length) + ' of ' + rows.length + '</span>' + (pages > 1 ? '<nav aria-label="Pages">' + pg(ic('left'), u.p - 1, u.p === 1, 'Previous page') + nums(u.p, pages).map(function (p) { return p ? pg(p, p, false, 'Page ' + p, p === u.p) : '<span>…</span>'; }).join('') + pg(ic('right'), u.p + 1, u.p === pages, 'Next page') + '</nav>' : '') + '</div>';
    function pg(l, p, dis, al, on) { return '<button type="button" aria-label="' + al + '"' + (on ? ' aria-current="page"' : '') + (dis ? ' disabled' : '') + ' data-h="' + A.h(function () { u.p = p; A.top = 'L-' + o.k; }) + '">' + l + '</button>'; }
    return h + '</div>';
  };
  function nums(p, n) { var a = []; for (var i = 1; i <= n; i++) if (i === 1 || i === n || Math.abs(i - p) < 2) a.push(i); else if (a[a.length - 1]) a.push(0); return a; }
  A.by = { neu: function (k) { return function (a, b) { return b[k] - a[k]; }; }, old: function (k) { return function (a, b) { return a[k] - b[k]; }; }, az: function (k) { return function (a, b) { return String(a[k]).localeCompare(String(b[k])); }; } };
  A.csv = function (o, rows) {
    var q = function (v) { v = String(v == null ? '' : v).replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim(); if (/^[=+@]|^-(?!£?[\d.])/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
    var c = o.xcols || o.cols; if (!rows.length) { A.toast('There is nothing to export.'); return; }
    A.save_as((o.file || o.k) + '.csv', '\ufeff' + [c.map(function (x) { return q(x[0]); }).join(',')].concat(rows.map(function (r) { return c.map(function (x) { return q((x[3] || x[1])(r)); }).join(','); })).join('\r\n'), 'text/csv'); A.toast(A.pl(rows.length, 'row') + ' exported.');
  };
  A.save_as = function (name, text, type) { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: type || 'text/plain' })); a.download = 'hobby-index-' + name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000); };

  /* ---------- charts: one series, one colour, words and a table beside them ---------- */
  A.chart = function (pts, o) {
    o = o || {}; var W = 640, HT = o.h || 200, L = 8, B = 26, v = pts.map(function (p) { return p[1]; }), hi = Math.max.apply(0, v) || 1, lo = o.zero ? 0 : Math.min.apply(0, v) * .94, x = function (i) { return L + i * (W - 2 * L) / Math.max(1, pts.length - 1); }, y = function (n) { return 14 + (HT - 14 - B) * (1 - (n - lo) / ((hi - lo) || 1)); };
    var line = pts.map(function (p, i) { return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(p[1]).toFixed(1); }).join(''), f = o.f || A.m;
    return '<figure class="a-ch"><svg viewBox="0 0 ' + W + ' ' + HT + '" role="img" aria-label="' + esc((o.t || 'Chart') + ': ' + f(v[0]) + ' to ' + f(v[v.length - 1])) + '">' + [0, .5, 1].map(function (g) { var yy = 14 + (HT - 14 - B) * g; return '<line x1="' + L + '" x2="' + (W - L) + '" y1="' + yy + '" y2="' + yy + '" class="gr"/>'; }).join('') + '<path d="' + line + 'L' + x(pts.length - 1) + ' ' + (HT - B) + 'L' + L + ' ' + (HT - B) + 'Z" class="ar"/><path d="' + line + '" class="ln"/><circle cx="' + x(pts.length - 1) + '" cy="' + y(v[v.length - 1]) + '" r="5" class="dt"/>' + pts.map(function (p, i) { return '<g class="hv" tabindex="-1"><rect x="' + (x(i) - W / pts.length / 2) + '" y="0" width="' + W / pts.length + '" height="' + HT + '" fill="transparent" data-tip="' + esc(p[0] + ': ' + f(p[1])) + '"/><circle cx="' + x(i) + '" cy="' + y(p[1]) + '" r="5"/></g>'; }).join('') + '</svg><div class="a-xl"><span>' + pts[0][0] + '</span><span>' + pts[Math.floor((pts.length - 1) / 2)][0] + '</span><span>' + pts[pts.length - 1][0] + '</span></div>' + tbl(pts, f, o.t) + '</figure>';
  };
  A.bars = function (pts, o) { o = o || {}; var hi = Math.max.apply(0, pts.map(function (p) { return p[1]; })) || 1, f = o.f || A.m; return '<ul class="a-bars">' + pts.map(function (p) { return '<li data-tip="' + esc(p[0] + ': ' + f(p[1])) + '"><span>' + p[0] + '</span><i><b style="width:' + Math.max(p[1] ? 2 : 0, p[1] / hi * 100).toFixed(1) + '%"></b></i><strong>' + f(p[1]) + '</strong></li>'; }).join('') + '</ul>'; };
  function tbl(pts, f, t) { return '<details class="a-tb"><summary>See the numbers</summary><table><caption class="cv-sr-only">' + esc(t || '') + '</caption>' + pts.map(function (p) { return '<tr><th>' + p[0] + '</th><td>' + f(p[1]) + '</td></tr>'; }).join('') + '</table></details>'; }

  /* ---------- pop-outs. fn(S) gives {t title, sub, b body, foot, w size, save()} ---------- */
  A.pop = function (fn) { A.P.push({ fn: fn, S: { f: {}, err: {} }, from: document.activeElement && document.activeElement.getAttribute('data-h') ? document.activeElement : null }); };
  A.shut = function () { if (A.P.length) A.P.pop(); else if (A.R.id) { A.RS = null; A.R.id = ''; location.hash = A.here(); } };
  A.shutAll = function () { A.P = []; if (A.R.id) { A.RS = null; A.R.id = ''; location.hash = A.here(); } };
  A.here = function () { return A.R.role + '/' + A.R.page; };
  /* o: t, x, yes, no, bad, fn */
  A.ask = function (o) { A.pop(function () { return { t: o.t, w: 's', b: '<div class="a-askx">' + o.x + '</div>', foot: A.btn(o.no || 'Go back', A.shut, 'ghost') + A.btn(o.yes || 'Yes', function () { A.shut(); o.fn(); }, o.bad ? 'bad' : '') }; }); };
  function guard(L, go) {
    A.pop(function () { return { t: 'Save your changes?', w: 's', guard: 1, b: '<p>You have changes that are not saved yet.</p>', foot: A.btn('Keep editing', A.shut, 'txt') + A.btn('Exit without saving', function () { A.shut(); L.S.dirty = false; go(); }, 'ghost') + A.btn('Save', function () { A.shut(); A.S = L.S; if (L.S.def.save() !== false) { L.S.dirty = false; if (L.after) go(); } }, '') }; });
  }
  function layers() { var a = []; if (A.R && A.R.id && A.pages[A.R.role][A.R.page].item) { A.RS = A.RS || { f: {}, err: {} }; a.push({ fn: function (S) { return A.pages[A.R.role][A.R.page].item(A.R.id, S) || { t: 'Not found', w: 's', b: A.empty('We cannot find that', 'It may have been removed.', '', 'search') }; }, S: A.RS, route: 1 }); } return a.concat(A.P); }
  function tryShut() { var a = layers(), L = a[a.length - 1]; if (!L) return; var d = L.S.def; if (d && d.save && L.S.dirty) { guard(L, A.shut); L.after = 0; A.draw(); return; } A.shut(); A.draw(); }

  /* ---------- draw everything, keeping the cursor, the scroll and typed text ---------- */
  A.draw = function () {
    var ae = document.activeElement, id = ae && ae.id, sel = null, keep = {}; try { if (ae && 'selectionStart' in ae) sel = [ae.selectionStart, ae.selectionEnd]; } catch (e) {}
    $$('[data-keep]').forEach(function (e) { keep[e.getAttribute('data-keep')] = e.scrollTop; });
    var pg = A.pages[A.R.role][A.R.page]; cur = 'p'; clear('p'); scopes.p = PS; A.S = PS; PS.def = null; $('#shell-t').innerHTML = A.top_(); $('#side').innerHTML = A.side_(); $('#bar').innerHTML = A.bar_(); $('#main').innerHTML = pg.fn(PS); document.title = pg.t.replace(/&amp;/g, '&') + ' | Hobby Index';
    var ls = layers(), host = $('#layer'), html = ''; Object.keys(H).forEach(function (k) { if (k.charAt(0) === 'm') delete H[k]; });
    ls.forEach(function (L, i) {
      cur = 'm' + i; scopes[cur] = L.S; A.S = L.S; var d = L.S.def = L.fn(L.S);
      html += '<div class="a-ov' + (L.S.shown ? ' was' : '') + '" data-lay="' + i + '"><div class="a-pop ' + (d.w || 'm') + '" role="dialog" aria-modal="true" aria-labelledby="pt' + i + '" tabindex="-1"><header>' + (d.w === 's' ? '' : '<button type="button" class="a-back" data-shut>' + ic('left') + '<span>' + (d.back || (i ? 'Back' : 'Back to ' + (/^(AI|Super|Rip)/.test(pg.t) ? pg.t : pg.t.charAt(0).toLowerCase() + pg.t.slice(1)))) + '</span></button>') + '<button type="button" class="a-ib a-x" data-shut aria-label="Close">' + ic('x') + '</button><h2 id="pt' + i + '">' + d.t + '</h2>' + (d.sub ? '<p>' + d.sub + '</p>' : '') + '</header><div class="a-pb" data-keep="m' + i + '">' + d.b + '</div>' + (d.foot ? '<footer>' + d.foot + '</footer>' : '') + '</div></div>'; L.S.isNew = !L.S.shown; L.S.shown = true;
    });
    host.innerHTML = html; cur = 'p'; document.body.classList.toggle('a-lock', !!ls.length); [$('#wrap')].forEach(function (e) { e.inert = !!ls.length; }); var cw = $('.cv-chat'); if (cw) cw.inert = !!ls.length;
    $$('[data-keep]').forEach(function (e) { var k = keep[e.getAttribute('data-keep')]; if (k) e.scrollTop = k; });
    var topL = ls[ls.length - 1], S = topL ? topL.S : PS, foc = S.focus && (document.getElementById((topL ? 'm' + (ls.length - 1) : 'p') + '-f-' + S.focus) || $('[data-k="' + S.focus + '"]')); S.focus = null;
    var el = foc || (id && document.getElementById(id));
    if (topL && topL.S.isNew) { el = $('.a-pop', host.lastChild); }
    if (el && !(topL && !host.lastChild.contains(el))) { el.focus({ preventScroll: !foc }); if (sel && !foc && el.id === id) try { el.setSelectionRange(sel[0], sel[1]); } catch (e) {} } else if (topL) $('.a-pop', host.lastChild).focus({ preventScroll: true });
    if (A.top) { var t = document.getElementById(A.top), r = t && t.getBoundingClientRect(); if (r && r.top < 70) t.scrollIntoView(); A.top = null; }
    A.after && A.after();
  };
  function dirty() { var a = layers(); for (var i = a.length - 1; i >= 0; i--) if (a[i].S.dirty && a[i].S.def && a[i].S.def.save) return a[i]; return PS.dirty && PS.def && PS.def.save ? { S: PS } : null; }
  /* a page with a form calls this while drawing, so leaving it asks first */
  A.guardPage = function (save) { PS.def = { save: save }; };

  function run(fn, el, e) { var S = A.S; S.keep = false; if (fn(el, e) === false) { if (S.keep || Object.keys(S.err).length || Object.keys(A.S.err).length) A.draw(); return; } A.save(); A.draw(); }
  document.addEventListener('click', function (e) {
    var t = e.target, el; if (!t.closest) return;
    if (t.closest('.a-ck input,.a-t .ck')) { return; }
    if (t.closest('[data-shut]') || (t.classList.contains('a-ov') && +t.getAttribute('data-lay') === layers().length - 1)) { tryShut(); return; }
    el = t.closest('a[href^="#"]'); if (el && !el.hasAttribute('data-h') && el.getAttribute('href') === location.hash && (A.P.length || A.menu)) { A.P = []; A.menu = false; A.draw(); return; }
    el = t.closest('[data-h],a[href],label,input,select,textarea,summary'); if (!el || !el.hasAttribute('data-h')) return;
    var id = el.getAttribute('data-h'); if (!H[id]) return; A.S = scope(id); run(H[id], el, e);
  });
  document.addEventListener('change', function (e) {
    var t = e.target, c = t.getAttribute('data-c'); if (c && H[c]) { A.S = scope(c); run(H[c], t, e); return; }
    if (t.hasAttribute('data-file')) { var S = scope(t.getAttribute('data-l')), k = t.getAttribute('data-file'); [].slice.call(t.files).slice(0, 6).forEach(function (f) { if (!/^image\//.test(f.type)) { A.toast('Please choose a photo.'); return; } A.shrink(f, function (d) { S.f[k] = (S.f[k] || []).concat(d); S.dirty = true; delete S.err[k]; A.draw(); }); }); return; }
    if (t.hasAttribute('data-k')) { set(t); if (/^(checkbox|radio|file)$/.test(t.type) || t.tagName === 'SELECT') A.draw(); }
  });
  function set(t) { var S = scope(t.getAttribute('data-l')), k = t.getAttribute('data-k'); S.f[k] = t.type === 'checkbox' ? t.checked : t.value; S.dirty = true; if (S.err[k]) { delete S.err[k]; t.removeAttribute('aria-invalid'); var m = document.getElementById(t.id + '-d'); if (m) m.remove(); } return S; }
  document.addEventListener('input', function (e) {
    var t = e.target, i = t.getAttribute('data-i'); if (i && H[i]) { H[i](t); A.draw(); return; }
    if (t.hasAttribute('data-k') && t.type !== 'checkbox' && t.type !== 'radio' && t.tagName !== 'SELECT') { set(t); if (t.hasAttribute('data-re')) A.draw(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && layers().length && !$('.cv-chat-panel.open')) { e.stopPropagation(); tryShut(); }
    if (e.key === 'Tab' && layers().length) { var p = $('#layer').lastChild, f = $$('a[href],button:not([disabled]),input:not([disabled]),select,textarea,summary', p).filter(function (x) { return x.offsetParent; }); if (!f.length) return; if (e.shiftKey && (document.activeElement === f[0] || document.activeElement === $('.a-pop', p))) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } }
    if (e.key === 'Enter' && e.target.hasAttribute && e.target.hasAttribute('data-enter')) { e.preventDefault(); var b = document.getElementById(e.target.getAttribute('data-enter')); if (b) b.click(); }
  });
  A.shrink = function (file, cb) { var r = new FileReader(); r.onload = function () { var i = new Image(); i.onload = function () { var s = Math.min(1, 420 / Math.max(i.width, i.height)), c = document.createElement('canvas'); c.width = i.width * s; c.height = i.height * s; c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); cb(c.toDataURL('image/jpeg', .72)); }; i.onerror = function () { A.toast('That photo could not be opened. Try a JPG or PNG.'); }; i.src = r.result; }; r.readAsDataURL(file); };

  /* chart hints */
  var tip; document.addEventListener('pointermove', function (e) { var t = e.target.closest && e.target.closest('[data-tip]'); if (!t) { if (tip) tip.hidden = true; return; } if (!tip) { tip = document.createElement('div'); tip.className = 'a-tip'; document.body.appendChild(tip); } tip.hidden = false; tip.textContent = t.getAttribute('data-tip'); tip.style.left = Math.max(4, Math.min(innerWidth - tip.offsetWidth - 8, e.clientX + 12)) + 'px'; tip.style.top = (e.clientY - 40) + 'px'; });
  setInterval(function () { $$('[data-until]').forEach(function (e) { var s = Math.floor((+e.getAttribute('data-until') - Date.now()) / 1000); e.textContent = s > 0 ? CV.clock(s) : 'Ended'; }); }, 1000);

  /* ---------- pages and addresses: app/#buy/orders/CV-10412?tab=confirm ---------- */
  A.pages = { buy: {}, sell: {}, admin: {} };
  /* page(roles, slug, title, icon, draw, item) */
  A.page = function (roles, slug, t, icon, fn, item) { roles.split(' ').forEach(function (r) { A.pages[r][slug] = { t: t, ic: icon, fn: fn, item: item, slug: slug }; }); };
  function read() {
    var m = /^#?([^?]*)(?:\?(.*))?$/.exec(location.hash) || [], p = (m[1] || '').split('/'), role = A.pages[p[0]] ? p[0] : (A.D.role || 'buy'), page = A.pages[role][p[1]] ? p[1] : 'home', q = {};
    (m[2] || '').split('&').forEach(function (x) { var y = x.split('='); if (y[0]) q[y[0]] = decodeURIComponent(y[1] || ''); });
    return { role: role, page: page, id: p[2] ? decodeURIComponent(p[2]) : '', q: q };
  }
  var last = '', skip = false;
  A.route = function (first) {
    if (skip) { skip = false; return; }
    if (!first) { var d = dirty(); if (d) { var want = location.hash; skip = true; location.hash = last; d.after = 1; guard(d, function () { d.S.dirty = false; A.P = []; location.hash = want; }); A.draw(); return; } }
    var o = A.R, r = read(), same = o && o.role === r.role && o.page === r.page; last = location.hash || '#' + r.role + '/' + r.page; A.R = r;
    if (r.role !== A.D.role) { A.D.role = r.role; A.save(); }
    A.P = []; A.RS = null; if (!same || (o && o.q.tab !== r.q.tab)) PS = { f: {}, err: {} }; A.menu = false;
    if (Object.keys(r.q).length) Object.keys(r.q).forEach(function (k) { var l = r.q.list || r.page; A.ui[l] = A.ui[l] && A.ui[l].hit === location.hash ? A.ui[l] : { q: '', f: {}, p: 1, s: 0, t: '', sel: [], hit: location.hash }; if (k === 'tab') A.ui[l].t = r.q[k]; else if (k === 'q') A.ui[l].q = r.q[k]; else if (k !== 'list') A.ui[l].f[k] = r.q[k]; });
    A.draw(); if (!same && !first) { scrollTo(0, 0); var h = $('#main h1'); if (h && !r.id) h.focus({ preventScroll: true }); }
  };
  A.start = function () { A.load(); var me = A.u(A.ME); CV.chat.me = { name: me.n, email: me.email }; A.route(true); addEventListener('hashchange', function () { A.route(); }); addEventListener('storage', function (e) { if (e.key === A.KEY) { A.load(); A.draw(); } if (e.key === 'cv_chat2' && A.R.role === 'admin') A.draw(); }); addEventListener('beforeunload', function (e) { if (dirty()) { e.preventDefault(); e.returnValue = ''; } }); };
})(window.A, window.CV);
