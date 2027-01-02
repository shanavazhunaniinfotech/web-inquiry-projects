/* VTH LMS reskin prototype · shared shell (owner: VTH Website builder; ask before changing)
   Every page is its own HTML file that calls PAGE({...}) (see PAGES-README.md). This script wraps the shell around it:
   reviewer strip, top bar, sidebar for the selected account, footer, panels, pop-ups. ?as=master|sub|company|individual picks the account. */
(function () {
  'use strict';
  /* guard (21 Dec): if a shared script failed to load, reload once instead of throwing; then show a plain message */
  var RK = 'lmsRetry:' + location.pathname;
  /* J18: also when any shared script failed (l-common.js, lms-shop.js…) or the page never registered, as on a dropped connection */
  if (!window.LMS || !window.LMS_POPS || !window.UI || window.__lmsScriptFail || !window.__PAGE) {
    try { if (!sessionStorage.getItem(RK)) { sessionStorage.setItem(RK, '1'); location.reload(); return; } } catch (e) {}
    document.body.insertAdjacentHTML('afterbegin', '<p role="alert" style="padding:16px;font:16px/1.5 sans-serif">This page didn’t load fully. Please refresh.</p>');
    return;
  }
  try { sessionStorage.removeItem(RK); } catch (e) {}
  var d = document, L = window.LMS, POPS = window.LMS_POPS.P, LIST = window.LMS_POPS.LIST, DEF = window.__PAGE || { title: 'Page', path: '/' };
  var SECTORS = (window.VTH_SECTORS || []).map(function (s) { return { slug: s.slug, name: s.name, c: s.c1 || '#192AC1' }; });
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  /* QA LATER (20 Dec): a link with ?sector=<slug> sets the header sector too (and is remembered), so the header and the shop agree */
  function urlSector() {
    var v = new URLSearchParams(location.search).get('sector');
    if (!v || !(window.VTH_SECTORS || []).some(function (s) { return s.slug === v; })) return '';
    try { localStorage.setItem('lmsSector', JSON.stringify(v)); } catch (e) {}
    return v;
  }
  var store = { get: function (k, v) { try { var x = localStorage.getItem(k); return x === null ? v : JSON.parse(x); } catch (e) { return v; } }, set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

  /* ---------- icons ---------- */
  var IC = {
    home: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z', rocket: 'M5 15c-1 1-2 4-2 6 2 0 5-1 6-2M9 15l-3-3c2-6 7-9 14-9 0 7-3 12-9 14zM15 9h.01',
    users: 'M16 20v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 20v-1a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
    award: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12M8.2 13.9 7 22l5-3 5 3-1.2-8.1', book: 'M4 19.5V5a2 2 0 0 1 2-2h14v16H6.5A2.5 2.5 0 0 0 4 21.5 2.5 2.5 0 0 0 6.5 24H20M8 7h8',
    building: 'M4 21V5l8-3v19M12 9h8v12M8 8h.01M8 12h.01M8 16h.01M16 13h.01M16 17h.01M2 21h20', bag: 'M6 7h12l1 14H5zM9 7a3 3 0 0 1 6 0',
    calendar: 'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4', chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2', cog: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
    tool: 'M14.7 6.3a4 4 0 0 0 5 5L22 14l-8 8-2.3-2.3a4 4 0 0 0-5-5L2 10l8-8z', path: 'M6 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6M18 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6M9 16h4a3 3 0 0 0 3-3v-2',
    search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14M21 21l-4.3-4.3', chat: 'M21 12a8 8 0 0 1-11.8 7L3 21l2-6A8 8 0 1 1 21 12z', file: 'M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6',
    shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z', spark: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6', heart: 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 0 0 0-7.8z',
    phone: 'M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z',
    ticket: 'M3 7h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4zM13 7v12', bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0', info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M12 11v6M12 7h.01', cart: 'M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L21 7H6M9 21h.01M18 21h.01',
    help: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01', menu: 'M3 6h18M3 12h18M3 18h18', sbx: 'M6 6l12 12M18 6L6 18', x: 'M18 6 6 18M6 6l12 12', chev: 'M6 9l6 6 6-6', ext: 'M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6',
    lock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4', clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M12 6v6l4 2', alert: 'M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01',
    check: 'M20 6 9 17l-5-5', pause: 'M6 4h4v16H6zM14 4h4v16h-4z', globe: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20', card: 'M2 5h20v14H2zM2 10h20',
    play: 'M5 3l14 9-14 9z', link: 'M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7', swap: 'M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3',
    eye: 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 9.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6', download: 'M12 3v12M7 10l5 5 5-5M4 20h16', mail: 'M3 5h18v14H3zM3 6l9 7 9-7', edit: 'M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4', dots: 'M12 5h.01M12 12h.01M12 19h.01',
    trash: 'M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15', logout: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9', user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8', minus: 'M5 12h14', plus: 'M12 5v14M5 12h14'
  };
  var ic = function (n, cls) { return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true"><path d="' + (IC[n] || IC.file) + '"/></svg>'; };

  /* ---------- state ---------- */
  var qs = new URLSearchParams(location.search);
  /* Inventory codes (S3, M11…) stay in data-code on the pop-up; reviewers see the tag with ?codes=1 */
  var SHOW_CODES = qs.get('codes') === '1';
  if (L.ROLES[qs.get('as')]) store.set('lmsRole', qs.get('as'));
  /* J74 C-180: after Log out no page opens until someone logs in again (login.html), in every tab of this browser */
  function outNow() { return store.get('lmsOut', 0) && (location.replace('login.html?back=' + encodeURIComponent(location.pathname.split('/').pop() + location.search)), 1); }
  window.addEventListener('pageshow', function (e) { if (e.persisted) outNow(); });
  window.addEventListener('storage', function (e) { if (e.key === 'lmsOut') outNow(); });
  if (outNow()) return;
  var S = {
    role: store.get('lmsRole', 'master'), sector: urlSector() || store.get('lmsSector', 'adult-care'),
    notes: [], cart: store.get('lmsCart', null) || L.CART.map(function (c) { return Object.assign({}, c); }), open: {}
  };
  if (!L.ROLES[S.role]) S.role = 'master';
  /* J69: the name and email a learner saves in Edit Account show on every page */
  (function () { var p = /company|individual/.test(S.role) && store.get('lcProf:' + S.role, null), r = L.ROLES[S.role]; if (!p) return; if (p.first && p.last) { r.name = p.first + ' ' + p.last; r.initials = (p.first.charAt(0) + p.last.charAt(0)).toUpperCase(); } if (p.email) r.email = p.email; if (p.user) r.user = p.user; })();
  /* J69: a page can say it has unsaved changes (window.LMSGUARD); leaving it in any way asks first */
  d.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href]'); if (!a || !window.LMSGUARD || !LMSGUARD() || a.target === '_blank' || /^(#|mailto:|tel:)/.test(a.getAttribute('href')) || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); e.stopPropagation(); closePanel(); openPop('pageLeave', a); window.LMSGOTO = a.href; }, true);
  window.addEventListener('beforeunload', function (e) { if (window.LMSGUARD && LMSGUARD()) { e.preventDefault(); e.returnValue = ''; } });
  /* J69: learners get their own notifications; the credits and dates in them are the account's real ones */
  /* J74 C-178: read, unread and deleted notifications stay that way on every page, per account */
  function noteKey(n) { return n.t + '|' + (n.u || ''); }
  function saveNotes(gone) { var k = 'lmsNotes:' + S.role, o = store.get(k, {}) || {}; S.notes.forEach(function (n) { o[noteKey(n)] = n.unread ? 1 : 0; }); if (gone) o[noteKey(gone)] = 'x'; store.set(k, o); }
  function loadNotes() { var ln = S.role === 'company' || S.role === 'individual'; S.notes = (ln ? L.LNOTES : L.NOTES).map(function (n) { n = Object.assign({}, n); if (ln) { n.d = n.d.replace('{credits}', shop.bal('credits') + ' credits'); n.when = n.when.replace('{done}', new Date(Date.now() - 18 * 864e5).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }).replace('Sept', 'Sep')); } n.d = n.d.replace('{f2f}', function () { var f = shop.bal('f2f-credits'); return f + ' F2F credit' + (f === 1 ? '' : 's'); }); return n; }); var sv = store.get('lmsNotes:' + S.role, {}) || {}; S.notes = S.notes.filter(function (n) { var k = sv[noteKey(n)]; if (k === 'x') return false; if (k !== undefined) n.unread = k; return true; }); }
  /* J67 VTH-060: credits never expire; a cart or order saved in this browser with the old text is put right */
  function neverExp(l) { (Array.isArray(l) ? l : []).forEach(function (x) { if (x && x.d && x.k !== 'subscriptions') x.d = String(x.d).replace(/valid (for )?12 months/i, 'credits never expire'); }); return l; }
  neverExp(S.cart);
  var R = function () { return L.ROLES[S.role]; };
  var isLearner = function () { return S.role === 'company' || S.role === 'individual'; };
  var href = function (u) { return L.fileOf(u, S.role); };
  var saveCart = function () { store.set('lmsCart', S.cart); };
  /* J33 VTH-021: every cart line needs a real price and quantity. Lines saved without one get the course's price back, or are taken out, so the total is never £NaN. */
  function healCart() { var n = JSON.stringify(S.cart); S.cart = (Array.isArray(S.cart) ? S.cart : []).filter(function (x) { if (!x || !x.t) return false; if (x.price === null || x.price === '' || !isFinite(x.price)) x.price = window.LMS_COURSE_PRICE && window.UI && UI.data.courses.indexOf(x.t) > -1 ? LMS_COURSE_PRICE(x.t) : NaN; x.price = Number(x.price); x.q = Math.max(1, Math.min(20, Math.round(+x.q) || 1)); if (!x.d) x.d = ''; return isFinite(x.price); }); if (JSON.stringify(S.cart) !== n) saveCart(); }
  function addCart(it) { if (it.price === null || it.price === undefined || !isFinite(it.price)) { toast('This item has no online price yet. Please request a price.'); return; } healCart(); var ex = S.cart.filter(function (x) { return x.id === it.id; })[0]; if (ex) ex.q = Math.min(20, ex.q + 1); else { it.q = 1; S.cart.push(it); } saveCart(); renderTop(); toast('Added to your cart: ' + it.t); }

  /* ---------- J5 shop simulation (21 Dec): Buy now, promo, orders, balances; kept in this browser only ---------- */
  var PROMOS = { CARE10: 10, VTH15: 15 };
  S.buy = null; S.promo = store.get('lmsPromo', null);
  var BASE_BAL = { credits: 179, subscriptions: 12, 'f2f-credits': 6, 'multi-credits': 60, 'internal-credits': 40, mandatory: 25, 'mandatory-care': 10, 'mandatory-early': 10 };
  var BASE_ROLE = { sub: { credits: 42, 'f2f-credits': 2 }, company: { credits: 18, 'f2f-credits': 2 }, individual: { credits: 12, 'f2f-credits': 2 } };
  var shop = {
    items: function () { return S.buy ? [S.buy] : S.cart; },
    totals: function (items) {
      var sub = (items || shop.items()).reduce(function (a, c) { return a + c.price * c.q; }, 0), pct = S.promo ? S.promo.pct : 0, disc = Math.round(sub * pct) / 100, net = sub - disc;
      return { sub: sub, pct: pct, disc: disc, net: net, vat: net * 0.2, tot: net * 1.2 };
    },
    applyPromo: function (code) { code = String(code || '').trim().toUpperCase(); if (!PROMOS[code]) return false; S.promo = { code: code, pct: PROMOS[code] }; store.set('lmsPromo', S.promo); return true; },
    add: function (it) { addCart(it); },
    clearPromo: function () { S.promo = null; store.set('lmsPromo', null); },
    setBuy: function (it) { S.buy = it ? Object.assign({ q: 1 }, it) : null; },
    orders: function () { return store.get('lmsOrders', []).map(function (o) { neverExp(o.items); return o; }); },
    promo: function () { return S.promo; }, isBuyNow: function () { return !!S.buy; },
    place: function (pay) {
      var items = shop.items(); if (!items.length) return null;
      pay = /invoice/i.test(pay || '') ? 'Invoice (30 days)' : /paypal/i.test(pay || '') ? 'PayPal' : 'Card';
      var T = shop.totals(items), list = shop.orders(), no = 'VTH-' + (49001 + list.length);
      var o = { no: no, at: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }), tm: new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }), items: items.map(function (c) { return Object.assign({}, c); }), pct: T.pct, tot: T.tot, pay: pay || 'Card', by: R().name, role: S.role, st: /invoice/i.test(pay || '') ? 'Pending' : 'Paid' };
      if (DEF.orderInfo) Object.assign(o, DEF.orderInfo()); /* J74 C-159 */ list.unshift(o); store.set('lmsOrders', list);
      if (S.buy) shop.setBuy(null); else { S.cart = []; saveCart(); }
      shop.clearPromo(); S.lastOrder = o; renderTop(); return o;
    },
    bal: function (k) { var br = BASE_ROLE[S.role] || {}; return (br[k] != null ? br[k] : BASE_BAL[k] || 0) + shop.adj(k) + shop.orders().filter(function (o) { return o.role === S.role; }).reduce(function (a, o) { return a + o.items.filter(function (i) { return i.k === k; }).reduce(function (b, i) { return b + (i.n || 0) * i.q; }, 0); }, 0); },
    last: function () { return S.lastOrder || shop.orders()[0] || null; },
    mng: function () { return store.get('lmsMng', {}); },
    orderHTML: function () {
      var o = S.justPlaced; S.justPlaced = null;
      var lead = '<p class="pop__lead">Thank you. Your credits will be added within 2 working days, once payment clears. We’ve emailed your invoice.</p>';
      if (!o) return lead;
      return lead + '<ul class="cartl cartl--ro">' + o.items.map(function (c) { return '<li><span class="cartl__b"><b>' + esc(c.t) + '</b><small>' + (c.q > 1 ? '× ' + c.q : esc(c.d)) + '</small></span></li>'; }).join('') + '</ul>' +
        '<dl class="sum"><div><dt>Order</dt><dd>' + o.no + '</dd></div>' + (o.learners && o.learners.length ? '<div><dt>Learners</dt><dd>' + esc(o.learners.join(', ')) + '</dd></div>' : '') + '<div><dt>Paid by</dt><dd>' + esc(o.pay) + '</dd></div><div class="sum__t"><dt>Total inc. VAT</dt><dd>' + gbp(o.tot) + '</dd></div></dl>' +
        '<p class="pop__small">It’s now in your <a class="lnk" href="' + href('/shop/purchase-log/credits') + '">Purchase Log</a> and <a class="lnk" href="' + href('/shop/manage-bundles/subscriptions') + '">Manage Purchased Bundles</a>.</p>';
    },
    setMng: function (key, v) { var m = shop.mng(); m[key] = Object.assign(m[key] || {}, v); store.set('lmsMng', m); }
  };
  /* J18 L30: allocations and take-backs change balances for this browser session (sessionStorage, so a new visit starts from the demo figures).
     Keys are "<role>|<bundle>" for the signed-in role and "sub:<name>|<bundle>" for a sub account's own credits.
     move() then rewrites every [data-bal] figure on the page and fires "lmsbal" so pages can redraw their tables. */
  var ADJK = 'lmsBalAdj';
  function adjAll() { try { return JSON.parse(sessionStorage.getItem(ADJK) || '{}') || {}; } catch (e) { return {}; } }
  shop.adj = function (k, who) { return adjAll()[(who || S.role) + '|' + k] || 0; };
  shop.move = function (k, n, who) { var a = adjAll(), key = (who || S.role) + '|' + k; a[key] = (a[key] || 0) + (+n || 0); try { sessionStorage.setItem(ADJK, JSON.stringify(a)); } catch (e) {} shop.refresh(); };
  shop.subBal = function (name, k, base) { return (+base || 0) + shop.adj(k || 'credits', 'sub:' + name); };
  /* the master moves n credits to (n > 0) or back from (n < 0) a sub account; the Sub role is Brightwood North, so its own balance follows */
  shop.toSub = function (name, k, n) { k = k || 'credits'; var a = adjAll(); a['sub:' + name + '|' + k] = (a['sub:' + name + '|' + k] || 0) + n; if (L.ROLES.sub && name === L.ROLES.sub.org) a['sub|' + k] = (a['sub|' + k] || 0) + n; a[S.role + '|' + k] = (a[S.role + '|' + k] || 0) - n; try { sessionStorage.setItem(ADJK, JSON.stringify(a)); } catch (e) {} shop.refresh(); };
  shop.refresh = function () {
    [].forEach.call(d.querySelectorAll('[data-bal]'), function (e) { var k = e.dataset.bal, sb = e.dataset.balSub, b = e.dataset.balBase, v = sb ? shop.subBal(sb, k, b) : b != null ? +b + shop.adj(k) : shop.bal(k); e.textContent = v.toLocaleString('en-GB') + (e.dataset.balUnit || ''); });
    d.dispatchEvent(new CustomEvent('lmsbal'));
  };
  /* J20 VTH-073/065: Master Account balance per sector; the 8 figures always add up to the Online Bundle */
  shop.sect = function () { var N = ['Foster Care', 'Leaving Care', 'Children’s Home', 'Education', 'Children Services', 'Early Years', 'Adult Care'], W = [0.12, 0.05, 0.14, 0.08, 0.06, 0.1, 0.2], ad = function (n) { return LMSSHOP.adj('sec-' + n); }, tot = LMSSHOP.bal('credits'), base = tot - ['All Sector'].concat(N).reduce(function (a, n) { return a + ad(n); }, 0), o = [], left = base;

    N.forEach(function (n, i) { var v = Math.floor(base * W[i]); left -= v; o.push({ n: n, v: v + ad(n) }); }); o.unshift({ n: 'All Sector', v: left + ad('All Sector') }); return o; };
  window.LMSSHOP = shop;

  /* ---------- toast ---------- */
  var tt = 0;
  function toast(m) { var t = $('#toast'); t.textContent = m; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('is-on'); }, 2600); }

  /* ---------- shell markup ---------- */
  function shell() {
    return '<a class="skip" href="#main">Skip to content</a>' +
      '<div class="rv" role="region" aria-label="Prototype controls"><span class="rv__tag">Prototype</span><label for="rvRole" class="rv__lbl">View as</label><select id="rvRole">' + L.ORDER.map(function (k) { return '<option value="' + k + '">' + L.ROLES[k].label + '</option>'; }).join('') + '</select><a href="sitemap.html" class="rv__a">All pages</a><a href="popups.html" class="rv__a">Pop-ups</a><a href="errors.html" class="rv__a">Error<span class="rv__x"> pages</span></a></div>' +
      '<header class="tb"><button id="burger" class="tb__ib tb__burger" type="button" aria-controls="sb" aria-expanded="false" aria-label="Open menu">' + ic('menu') + '</button>' +
      '<a class="tb__logo" href="' + href('/dashboard') + '" aria-label="VTH Learning Platform, dashboard"><img src="../img/logo.svg" alt="" width="150" height="40"></a>' +
      sect('top') +
      '<div class="tb__acts"><button class="tb__ib tb__sup" type="button" data-panel="support" aria-label="Support Hub" aria-expanded="false" aria-controls="panel">' + ic('help') + '<span class="tb__lbl">Support</span></button>' +
      '<button class="tb__ib" type="button" data-panel="notes" data-label="Notifications" aria-label="Notifications" aria-expanded="false" aria-controls="panel">' + ic('bell') + '<span id="ntBadge" class="bdg" hidden></span></button>' +
      '<button class="tb__ib" type="button" data-pop="cart" data-label="My cart" aria-label="My cart">' + ic('cart') + '<span id="ctBadge" class="bdg bdg--y" hidden></span></button>' +
      '<button class="tb__pf" type="button" data-panel="profile" aria-label="Profile menu" aria-expanded="false" aria-controls="panel"><span id="pfAv" class="av" aria-hidden="true"></span><span class="tb__pfb"><b id="pfName"></b><small id="pfRole"></small></span>' + ic('chev', 'tb__pfc') + '</button></div></header>' +
      '<div class="app"><aside id="sb" class="sb" aria-label="Main menu"><button id="sbClose" class="sb__x" type="button" aria-label="Close menu">' + ic('sbx') + '</button><div class="sb__top"><div id="sbWho" class="sb__whoRow"></div><span id="sbRole" class="sb__role"></span>' + sect('side') + '</div>' +
      '<nav aria-label="LMS menu"><ul id="sbNav" class="sb__nav"></ul></nav><ul id="sbExtra" class="sb__nav sb__extra"></ul>' +
      '</aside><div id="scrim" class="scrim" hidden></div>' +
      '<div class="col"><main id="main" class="main" tabindex="-1"><div id="view"></div></main><footer class="ft"><div class="ft__row"><nav aria-label="Footer"><ul class="ft__links">' +
      [['privacy', 'Privacy Policy'], ['gdpr', 'GDPR'], ['terms', 'Terms &amp; Conditions'], ['comingSoon', 'Refund Policy'], ['comingSoon', 'Delivery Policy'], ['comingSoon', 'Blog'], ['comingSoon', 'Sitemap'], ['getInTouch', 'Can’t find your sector?'], ['advertise', 'Advertise with us']].map(function (x) { return '<li><button type="button" data-pop="' + x[0] + '">' + x[1] + '</button></li>'; }).join('') +
      '</ul></nav><div class="ft__side"><button type="button" class="ft__pill" data-pop="whatsapp">' + ic('chat') + 'Join our WhatsApp</button><button type="button" class="ft__pill" data-pop="language">' + ic('globe') + 'English (UK)</button></div></div><p class="ft__c">© 2026 Vocational Training Hub Ltd · Registered in England and Wales</p></footer></div></div>' +
      '<div id="panel" class="pn" role="dialog" hidden></div><div id="pop" class="pop" hidden><div id="popBox" class="pop__box" role="dialog" aria-modal="true" aria-labelledby="popT"></div></div><div id="toast" class="toast" role="status" aria-live="polite"></div>';
  }
  function sect(k) { return '<div class="sect sect--' + k + '"><button class="sect__btn" type="button" aria-haspopup="listbox" aria-expanded="false" aria-label="Sector"><i class="sect__dot" aria-hidden="true"></i><span class="sect__k">Sector</span><span class="js-sectName sect__v"></span>' + ic('chev', 'sect__chev') + '</button><ul class="sect__list" role="listbox" aria-label="Choose a sector" hidden></ul></div>'; }

  /* ---------- sidebar ---------- */
  var search = location.search.replace(/([?&])as=[a-z]+&?/, '$1').replace(/[?&]$/, '');
  var here = (DEF.path || '') + search;
  function menuHas(u) { return R().menu.some(function (x) { return (x.items || [x]).some(function (y) { return y.u === u; }); }); }
  /* Active item: the first of page menu / this URL / page path / page fallbacks (DEF.near) that this account's menu has. */
  function isOn(u) { var mn = typeof DEF.menu === 'function' ? DEF.menu(ctx()) : DEF.menu; var c = [mn, here, DEF.path].concat(DEF.near || []).filter(function (x) { return x && menuHas(x); }); return c.length ? u === c[0] : false; }
  function renderSidebar() {
    var r = R(), h = '';
    /* J24: Sub Account message count follows what was read in this tab; Library shows the space used, as live */
    var un = null, mb = 0; try { un = r.key === 'sub' ? sessionStorage.getItem('lmsUnsub') : null; mb = JSON.parse(localStorage.getItem('j16Library') || '[]').reduce(function (a, y) { return a + (y.own ? y.mb : 0); }, 0); } catch (e) {}
    /* J74 C-177: the learner's number is the Unread tab's own number, on every page */
    if (r.key === 'company') { var lm = store.get('lcMsg', null), lk = lm ? Object.keys(lm) : []; if (lk.length) un = String(lk.filter(function (k) { return /^\d/.test(k) && lm[k] === 'iu'; }).length); }
    r.menu.forEach(function (x, i) {
      if (!x.items) { var on = isOn(x.u); h += '<li><a class="sb__a' + (on ? ' is-on' : '') + '" href="' + href(x.u) + '"' + (on ? ' aria-current="page"' : '') + '>' + ic(x.i) + '<span>' + esc(x.t) + '</span>' + (x.badge ? '<b class="sb__badge" aria-label="' + (un || x.badge) + ' unread"' + (un === '0' ? ' hidden' : '') + '>' + (un || x.badge) + '</b>' : '') + (x.mb ? '<b class="sb__mb" data-libmb>' + Math.round(mb * 10) / 10 + '/200 MB</b>' : '') + '</a></li>'; return; }
      var gon = x.items.some(function (y) { return isOn(y.u); }), open = S.open[r.key + i] !== undefined ? S.open[r.key + i] : gon;
      h += '<li class="sb__g' + (gon ? ' has-on' : '') + '"><button class="sb__gb" type="button" aria-expanded="' + open + '" aria-controls="sbg' + i + '" data-g="' + i + '">' + ic(x.i) + '<span>' + esc(x.g) + '</span><em>' + x.items.length + '</em>' + ic('chev', 'sb__chev') + '</button><ul id="sbg' + i + '" class="sb__sub"' + (open ? '' : ' hidden') + '>' +
        x.items.map(function (y) { var on = isOn(y.u); return '<li><a class="sb__s' + (y.sub ? ' sb__s--sub' : '') + (on ? ' is-on' : '') + '" href="' + href(y.u) + '"' + (on ? ' aria-current="page"' : '') + '>' + (y.sub ? '<span aria-hidden="true">- </span>' : '') + esc(y.t) + '</a></li>'; }).join('') + '</ul></li>' + r.extra.filter(function (z) { return z.after === x.g; }).map(function (z) { return '<li><button class="sb__a" type="button" data-pop="' + z.pop + '">' + ic(z.i) + '<span>' + esc(z.t) + '</span></button></li>'; }).join('');
    });
    $('#sbNav').innerHTML = h;
    $('#sbExtra').innerHTML = r.extra.filter(function (x) { return !x.after; }).map(function (x) {
      return x.url ? '<li><a class="sb__a" href="' + x.url + '" target="_blank" rel="noopener">' + ic(x.i) + '<span>' + esc(x.t) + '</span>' + ic('ext', 'sb__ext') + '<span class="sr-only">(opens in a new tab)</span></a></li>'
        : x.pop ? '<li><button class="sb__a" type="button" data-pop="' + x.pop + '">' + ic(x.i) + '<span>' + esc(x.t) + '</span></button></li>'
        : '<li><button class="sb__a" type="button" data-toast="' + esc(x.t) + ' opens ' + x.ext + ' in a new tab.">' + ic(x.i) + '<span>' + esc(x.t) + '</span>' + ic('ext', 'sb__ext') + '<span class="sr-only">(opens ' + x.ext + ')</span></button></li>';
    }).join('');
    $('#sbWho').innerHTML = '<span class="av av--lg" aria-hidden="true">' + r.initials + '</span><span class="sb__who"><b>' + esc(r.name) + '</b><small>' + esc(r.orgNote) + '</small></span>';
    $('#sbRole').textContent = r.label;
  }
  function groupOf(path) { var g = ''; R().menu.forEach(function (x) { (x.items || []).forEach(function (y) { if (y.u.split('?')[0] === path) g = g || x.g; }); }); return g; }

  /* ---------- top bar ---------- */
  function renderTop() {
    var r = R(), s = SECTORS.filter(function (x) { return x.slug === S.sector; })[0] || SECTORS[0];
    d.documentElement.style.setProperty('--sector', s ? s.c : '#192AC1');
    $$('.js-sectName').forEach(function (e) { e.textContent = s ? s.name : ''; });
    $$('.sect__list').forEach(function (ul) { ul.innerHTML = SECTORS.map(function (x) { return '<li role="option" tabindex="-1" data-sector="' + x.slug + '" aria-selected="' + (x.slug === S.sector) + '"><i style="background:' + x.c + '"></i>' + esc(x.name) + (x.slug === S.sector ? ic('check', 'sect__tick') : '') + '</li>'; }).join(''); });
    $('#pfAv').textContent = r.initials; $('#pfName').textContent = r.name; $('#pfRole').textContent = r.label;
    setBadge('#ntBadge', S.notes.filter(function (n) { return n.unread; }).length, 'unread');
    healCart(); setBadge('#ctBadge', S.cart.reduce(function (a, c) { return a + c.q; }, 0), 'in cart');
    $('#rvRole').value = S.role;
  }
  function setBadge(sel, n, word) { var b = $(sel); b.textContent = n; b.hidden = !n; b.parentNode.setAttribute('aria-label', b.parentNode.dataset.label + (n ? ', ' + n + ' ' + word : '')); }

  /* ---------- panels ---------- */
  var openPanel = null;
  function panelHTML(k) {
    var r = R();
    if (k === 'notes') {
      var list = S.notes.map(function (n, i) { return [n, i]; }).filter(function (x) { return !S.unreadOnly || x[0].unread; }), groups = ['Today', 'Yesterday', 'Last 7 days', 'Earlier'];
      return '<div class="pn__h"><b id="pnT">Notifications</b><span class="pn__tools"><label class="swt swt--inline nt__uo"><input type="checkbox" data-act="unreadonly"' + (S.unreadOnly ? ' checked' : '') + '><i></i><span>Unread only</span></label>' +
        '<span class="nt__more"><button type="button" class="iconb" data-act="ntmenu" aria-expanded="false" aria-haspopup="true" aria-label="More notification options">' + ic('dots') + '</button><span class="nt__menu" role="menu" hidden><button type="button" role="menuitem" data-act="readall">' + ic('check') + 'Mark all as read</button><a role="menuitem" href="' + href('/edit-notifications') + '">' + ic('cog') + 'Notification settings</a></span></span></span>' +
        '<button type="button" class="lnk" data-act="readall">Mark all as read</button></div>' +
        (list.length ? groups.map(function (g) { var l = list.filter(function (x) { return (x[0].g || 'Today') === g; }); return l.length ? '<p class="nt__g">' + g + '</p><ul class="nt">' + l.map(function (x) { var n = x[0], i = x[1];
          return '<li class="nt__row"><button type="button" class="nt__i' + (n.unread ? ' is-new' : '') + '" data-note="' + i + '"><span class="nt__ic">' + ic(n.ic) + '</span><span class="nt__b"><b>' + esc(n.t) + '</b><span>' + esc(n.d) + '</span><small>' + n.when + '</small></span>' + (n.unread ? '<i class="nt__dot" aria-label="Unread"></i>' : '') + '</button>' +
            '<span class="nt__acts"><button type="button" class="iconb iconb--sm" data-ntread="' + i + '" aria-label="' + (n.unread ? 'Mark as read' : 'Mark as unread') + ': ' + esc(n.t) + '" title="' + (n.unread ? 'Mark as read' : 'Mark as unread') + '">' + ic(n.unread ? 'check' : 'bell') + '</button><button type="button" class="iconb iconb--sm" data-ntdel="' + i + '" aria-label="Delete notification: ' + esc(n.t) + '" title="Delete notification">' + ic('trash') + '</button></span></li>'; }).join('') + '</ul>' : ''; }).join('')
        : '<div class="empty nt__empty">' + ic('bell') + '<b>' + (S.unreadOnly ? 'No unread notifications' : 'No notifications') + '</b><p>' + (S.unreadOnly ? 'Switch off “Unread only” to see everything.' : 'New updates will show here.') + '</p></div>') +
        '<div class="pn__f"><a href="' + href('/recent-updates') + '" class="lnk">See recent updates</a></div>';
    }
    if (k === 'profile') return '<div class="pf__h"><span class="av av--lg" aria-hidden="true">' + r.initials + '</span><span><b id="pnT">' + esc(r.name) + '</b><small>' + esc(r.org) + ' · ' + r.label + '</small></span></div><ul class="mn" role="menu">' +
      [['Profile Settings', 'user', 'href="' + href('/settings') + '"'], ['Switch Account', 'swap', 'data-pop="switchAccount"'], [(r.key === 'individual' ? 'Onboarding' : 'Getting Started'), 'rocket', 'href="' + href('/onboarding') + '"'], [(r.key === 'company' ? 'GDPR &amp; Privacy Policy' : 'GDPR'), 'shield', 'href="' + href('/gdpr-privacy') + '"'], ['Logout', 'logout', 'data-pop="logout"']]
        .map(function (m) { var a = m[2].indexOf('href') === 0; return '<li role="none"><' + (a ? 'a' : 'button type="button"') + ' role="menuitem" class="mn__i' + (m[0] === 'Logout' ? ' mn__i--out' : '') + '" ' + m[2] + '>' + ic(m[1]) + m[0] + '</' + (a ? 'a' : 'button') + '></li>'; }).join('') + '</ul>';
    if (k === 'support') return '<div class="pn__h"><b id="pnT">Support Hub</b><small>We reply in under 2 hours, Mon–Fri</small></div><div class="hub">' +
      [['WhatsApp community', 'chat', 'data-pop="whatsapp"', 'mint'], ['Live chat', 'help', 'data-pop="chatEngage"', 'violet'], ['Resources', 'file', 'data-pop="supportDoc"', 'yellow'], ['Raise a ticket', 'ticket', 'data-pop="ticket"', 'coral']]
        .map(function (m) { return '<button type="button" class="hub__t hub__t--' + m[3] + '" ' + m[2] + '>' + ic(m[1]) + '<span>' + m[0] + '</span></button>'; }).join('') + '</div>';
    return '';
  }
  function showPanel(k, btn) {
    closePanel();
    var p = $('#panel'); p.className = 'pn pn--' + k; p.innerHTML = panelHTML(k); p.hidden = false; hold(1); p.setAttribute('aria-labelledby', 'pnT');
    var b = btn.getBoundingClientRect(), w = p.offsetWidth, vw = d.documentElement.clientWidth;
    if (btn.closest('.sb')) { p.style.top = Math.max(8, b.top - p.offsetHeight - 10) + 'px'; p.style.left = Math.max(8, Math.min(vw - w - 8, b.left)) + 'px'; }
    else { p.style.top = (b.bottom + 10) + 'px'; p.style.left = Math.max(8, Math.min(vw - w - 8, b.right - w)) + 'px'; }
    p.style.maxHeight = Math.max(200, window.innerHeight - parseFloat(p.style.top) - 14) + 'px'; /* J82 C-223: always ends inside the screen */
    btn.setAttribute('aria-expanded', 'true'); openPanel = { k: k, btn: btn };
    var first = p.querySelector('button, a'); if (first) first.focus({ preventScroll: true });
  }
  /* J76 C-166: while the menu or a header panel is open, only it scrolls; the page behind stays still */
  function hold(on) { var h = d.documentElement, bw = d.body.offsetWidth; on = on || d.body.classList.contains('is-drawer'); h.classList.toggle('is-held', !!on); d.body.style.paddingRight = on && d.body.offsetWidth > bw ? d.body.offsetWidth - bw + 'px' : ''; }
  function closePanel(back) { if (!openPanel) return; $('#panel').hidden = true; hold(0); openPanel.btn.setAttribute('aria-expanded', 'false'); if (back) openPanel.btn.focus({ preventScroll: true }); openPanel = null; }
  function closeSects() { $$('.sect__list').forEach(function (l) { l.hidden = true; l.previousElementSibling.setAttribute('aria-expanded', 'false'); }); }
  function toggleSect(btn, force) {
    var list = btn.parentNode.querySelector('.sect__list'), open = force !== undefined ? force : list.hidden;
    closeSects(); list.hidden = !open; btn.setAttribute('aria-expanded', String(open));
    if (open) (list.querySelector('[aria-selected="true"]') || list.firstElementChild).focus({ preventScroll: true });
  }

  /* ---------- pop-ups ---------- */
  var popStack = { opener: null, id: null };
  var gbp = function (n) { n = Math.round(Number(n) * 100) / 100; return '£' + n.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  function cartHTML() { healCart();
    if (!S.cart.length) return '<div class="empty">' + ic('cart') + '<b>Your cart is empty</b><p>Bundles and F2F credits you add from the Shop show here.</p></div>';
    var sub = S.cart.reduce(function (a, c) { return a + c.price * c.q; }, 0);
    return '<ul class="cartl">' + S.cart.map(function (c) {
      return '<li><span class="cartl__b"><b>' + esc(c.t) + '</b><small>' + esc(c.d) + '</small></span><span class="qty" role="group" aria-label="Quantity for ' + esc(c.t) + '"><button type="button" data-qty="' + c.id + '" data-d="-1" aria-label="Less">' + ic('minus') + '</button><output>' + c.q + '</output><button type="button" data-qty="' + c.id + '" data-d="1" aria-label="More">' + ic('plus') + '</button></span><span class="cartl__p">' + gbp(c.price * c.q) + '</span><button type="button" class="cartl__x" data-rm="' + c.id + '" aria-label="Remove ' + esc(c.t) + '">' + ic('trash') + '</button></li>';
    }).join('') + '</ul><dl class="sum"><div><dt>Subtotal</dt><dd>' + gbp(sub) + '</dd></div><div><dt>VAT (20%)</dt><dd>' + gbp(sub * .2) + '</dd></div><div class="sum__t"><dt>Total</dt><dd>' + gbp(sub * 1.2) + '</dd></div></dl>';
  }
  function checkoutHTML() {
    var items = shop.items(), T = shop.totals(items);
    if (!items.length) return '<div class="empty">' + ic('cart') + '<b>Nothing to check out</b><p>Add a bundle from the Shop first.</p></div>';
    return '<p class="pop__small">' + (S.buy ? 'Buying now: this item only. Your cart is unchanged.' : items.length + ' item' + (items.length === 1 ? '' : 's') + ' from your cart') + '</p>' +
      '<ul class="cartl cartl--ro">' + items.map(function (c) { return '<li><span class="cartl__b"><b>' + esc(c.t) + '</b><small>' + esc(c.d) + (c.q > 1 ? ' · × ' + c.q : '') + '</small></span><span class="cartl__p">' + gbp(c.price * c.q) + '</span></li>'; }).join('') + '</ul>' +
      '<div class="promo"><label class="fld" for="qcPromo"><span>Promo code</span><input id="qcPromo" placeholder="e.g. CARE10" value="' + (S.promo ? S.promo.code : '') + '" aria-describedby="qcPromoMsg"></label><button type="button" class="btn btn--sm btn--white" data-promo="qcPromo">' + (S.promo ? 'Remove' : 'Apply') + '</button></div>' +
      '<p class="pop__small promo__msg' + (S.promo ? ' is-ok' : '') + '" id="qcPromoMsg" aria-live="polite">' + (S.promo ? 'Code ' + S.promo.code + ' applied: ' + S.promo.pct + '% off.' : 'Demo codes: CARE10 (10% off), VTH15 (15% off).') + '</p>' +
      '<dl class="sum"><div><dt>Subtotal</dt><dd>' + gbp(T.sub) + '</dd></div>' + (T.disc ? '<div class="sum__d"><dt>Promo (' + S.promo.code + ')</dt><dd>−' + gbp(T.disc) + '</dd></div>' : '') + '<div><dt>VAT (20%)</dt><dd>' + gbp(T.vat) + '</dd></div><div class="sum__t"><dt>Total</dt><dd>' + gbp(T.tot) + '</dd></div></dl>' +
      '<fieldset class="opts"><legend>How would you like to pay?</legend><label class="opt"><input type="radio" name="pay" value="Card" checked><span>Card</span></label><label class="opt"><input type="radio" name="pay" value="Pay after 30 days (invoice)"><span>Pay after 30 days (invoice)</span></label></fieldset>' +
      '<label class="fld" for="qcCard"><span>Card number</span><input id="qcCard" inputmode="numeric" placeholder="1234 1234 1234 1234" autocomplete="off"></label>' +
      '<label class="chk chk--box"><input type="checkbox" id="qcTerms"> I accept the <a href="#" class="lnk" data-pop="buyTerms">Terms &amp; Conditions</a></label><p class="pop__small promo__msg" id="qcTermsMsg" aria-live="polite"></p>';
  }
  /* J21 M-042: live Switch account: pick Learners or Sub accounts first, then the account. "Your master account" is ours, so a Sub user can get back. */
  function swRow(a) { var r = L.ROLES[a.role], cur = a.role === S.role; return '<li><button type="button" class="accl__i' + (cur ? ' is-cur' : '') + '" data-switch="' + a.role + '"' + (cur ? ' aria-current="true"' : '') + '><span class="av" aria-hidden="true">' + r.initials + '</span><span class="accl__b"><b>' + esc(a.t) + '</b><small>' + esc(a.s) + '</small></span>' + (cur ? '<em>Current</em>' : ic('chev', 'accl__go')) + '</button></li>'; }
  function swList(k) {
    $$('[data-swkind]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.swkind === k)); });
    var l = L.ACCOUNTS.filter(function (a) { return k === 'sub' ? a.role === 'sub' : a.role === 'company' || a.role === 'individual'; }), box = d.getElementById('swOut');
    if (box) box.innerHTML = '<ul class="accl">' + l.map(swRow).join('') + '</ul>';
  }
  function accountsHTML() {
    if (!isLearner()) return '<p class="pop__lead">Choose the type of account, then pick the one you need. You’ll stay signed in throughout.</p><p class="swk">Switch into</p><div class="swt2">' +
      [['learner', 'users', 'Learners', 'Anyone you manage'], ['sub', 'building', 'Sub accounts', 'Your company’s sub-accounts']].map(function (x) { return '<button type="button" class="swt2__b" data-swkind="' + x[0] + '" aria-pressed="false">' + ic(x[1]) + '<span><b>' + x[2] + '</b><small>' + x[3] + '</small></span></button>'; }).join('') +
      '</div><div id="swOut" aria-live="polite"><p class="swt2__e">Choose an account type above to see accounts.</p></div>' + (S.role === 'master' ? '' : '<p class="swk">Your master account</p><ul class="accl">' + swRow(L.ACCOUNTS[0]) + '</ul>') + '<p class="pop__small">Switching is logged against your admin account for audit.</p>';
    return '<p class="pop__lead">Choose the account you want to use.</p><ul class="accl">' + L.ACCOUNTS.map(function (a) {
      var r = L.ROLES[a.role], cur = a.role === S.role;
      return '<li><button type="button" class="accl__i' + (cur ? ' is-cur' : '') + '" data-switch="' + a.role + '"' + (cur ? ' aria-current="true"' : '') + '><span class="av" aria-hidden="true">' + r.initials + '</span><span class="accl__b"><b>' + esc(a.t) + '</b><small>' + esc(a.s) + '</small></span>' + (cur ? '<em>Current</em>' : ic('chev', 'accl__go')) + '</button></li>';
    }).join('') + '</ul>';
  }
  function openPop(id, opener) {
    var P = POPS[id]; if (!P) { toast('Pop-up "' + id + '" is missing.'); return; }
    if (id === 'cart' && S.buy) shop.setBuy(null);
    if (P.place === 'page') { if (S.leaving) return; var pp = d.querySelector('#main .frm input[type=radio]:checked'); S.justPlaced = shop.place(pp ? pp.value : 'Card'); if (!S.justPlaced) { toast('There’s nothing to check out.'); return; } renderTop(); d.dispatchEvent(new CustomEvent('lmsshop', { detail: { placed: 1 } })); if (DEF.afterOrder) { S.leaving = 1; location.href = DEF.afterOrder(S.justPlaced); return; } /* J74 C-161 */ }
    closePanel();
    if (opener) popStack.opener = opener;
    popStack.id = id;
    var body = P.dyn === 'cart' ? cartHTML() : P.dyn === 'checkout' ? checkoutHTML() : P.dyn === 'accounts' ? accountsHTML() : (typeof P.body === 'function' ? P.body(ctx(), popStack.opener) : P.body);
    var acts = ((typeof P.acts === 'function' ? P.acts(ctx(), popStack.opener) : P.acts) || [{ t: 'Close', kind: 'primary', close: 1 }]).slice();
    if (P.dyn === 'cart' && DEF.path === '/shop/checkout' && S.cart.length) acts = [{ t: 'Keep shopping', href: href('/shop') }, { t: 'Back to checkout', kind: 'primary', close: 1 }]; /* J74 C-160 */ else if (P.dyn === 'cart') acts = S.cart.length ? [{ t: 'Keep shopping', kind: 'ghost', close: 1 }, { t: 'Checkout', kind: 'primary', href: href('/shop/checkout') }] : /* J21 I-058: full Checkout page, as live */ [{ t: 'Go to the Shop', kind: 'primary', href: href('/shop') }];
    var box = $('#popBox');
    box.className = 'pop__box pop__box--' + (P.tone || 'violet') + (P.wide ? ' pop__box--wide' : '') + (P.side ? ' pop__box--side' : '');
    if (P.code) box.setAttribute('data-code', P.code); else box.removeAttribute('data-code');
    box.innerHTML = '<div class="pop__h"><span class="pop__ic">' + ic((typeof P.ic === 'function' ? P.ic() : P.ic) || 'file') + '</span><h2 id="popT">' + esc(typeof P.t === 'function' ? P.t(ctx(), popStack.opener) : P.t) + '</h2>' + (P.code && SHOW_CODES ? '<span class="pop__code" title="Inventory reference">' + esc(P.code) + '</span>' : '') + '<button type="button" class="pop__x" data-close aria-label="Close">' + ic('x') + '</button></div>' +
      '<div class="pop__body">' + body + '</div>' +
      (acts.length ? '<div class="pop__f">' + acts.map(function (a, i) {
        return a.href ? '<a class="btn btn--sm btn--primary" href="' + (typeof a.href === 'function' ? a.href() : a.href) + '">' + a.t + '</a>'
          : '<button type="button" class="btn btn--sm ' + ({ primary: 'btn--primary', ghost: 'btn--white', danger: 'btn--danger' }[a.kind] || 'btn--white') + '" data-a="' + i + '"' + (a.disabled ? ' disabled' : '') + '>' + a.t + '</button>';
      }).join('') + '</div>' : '');
    box._acts = acts;
    var bw = d.body.offsetWidth; $('#pop').hidden = false; d.documentElement.classList.add('is-locked'); if (d.body.offsetWidth > bw) d.body.style.paddingRight = d.body.offsetWidth - bw + 'px'; /* J58 I-109: browsers without scrollbar-gutter */
    if (window.UI) UI.mount(box);
    setTimeout(function () { var f = box.querySelector('.pop__body input:not([type=radio]):not([type=checkbox]):not([disabled]), .pop__body select:not([disabled]), .pop__body textarea:not([disabled])') || box.querySelector('.pop__f .btn--primary, .pop__f .btn') || box.querySelector('.pop__x'); f.focus({ preventScroll: true }); }, 20);
  }
  function closePop(msg) {
    if (S.buy && popStack.id === 'quickCheckout') shop.setBuy(null);
    if ($('#pop').hidden) return;
    $('#pop').hidden = true; d.documentElement.classList.remove('is-locked'); d.body.style.paddingRight = ''; $$('#popBox video, #popBox audio').forEach(function (v) { v.pause(); }); /* J24 */
    var o = popStack.opener; popStack.opener = null; popStack.id = null; window.LMSGOTO = null;
    if (o && d.body.contains(o)) o.focus({ preventScroll: true });
    if (msg) toast(msg);
  }

  /* ---------- special views ---------- */
  function viewPopups() {
    return UI.head({ eyebrow: 'For reviewers', title: 'Shared pop-ups', intro: 'The 32 pop-ups every LMS page shares (inventory G1–G32), plus the shell’s own dialogs. Page-specific pop-ups open from their own pages.' }) +
      '<ul class="gal">' + LIST.map(function (x) {
        var P = POPS[x[2]], tone = P ? P.tone : 'violet', icn = P ? (typeof P.ic === 'function' ? P.ic() : P.ic) : { '@notes': 'bell', '@profile': 'user', '@support': 'help' }[x[2]];
        var attr = x[2].charAt(0) === '@' ? 'data-panel-open="' + x[2].slice(1) + '"' : 'data-pop="' + x[2] + '"';
        return '<li><button type="button" class="gal__c gal__c--' + tone + '" ' + attr + '><span class="gal__ic">' + ic(icn) + '</span><span class="gal__b"><em>' + x[0] + '</em><b>' + esc(x[1]) + '</b></span><span class="gal__o">Open</span></button></li>';
      }).join('') + '</ul>';
  }
  function viewErrors() {
    return UI.head({ eyebrow: 'For reviewers', title: 'Error pages', intro: 'The three error pages seen on the live LMS.' }) + '<ul class="gal">' +
      [['403', 'You don’t have access', 'lock', 'coral'], ['404', 'Page not found', 'search', 'violet'], ['500', 'Whoops, something went wrong', 'alert', 'yellow']].map(function (e) { return '<li><a class="gal__c gal__c--' + e[3] + '" href="' + e[0] + '.html"><span class="gal__ic">' + ic(e[2]) + '</span><span class="gal__b"><em>' + e[0] + '</em><b>' + e[1] + '</b></span><span class="gal__o">Open</span></a></li>'; }).join('') + '</ul>';
  }
  function viewSitemap() {
    var seen = {}, rows = [];
    L.ORDER.forEach(function (k) { L.ROLES[k].menu.forEach(function (x) { (x.items || [x]).forEach(function (y) { var f = L.fileOf(y.u, k); if (!seen[f]) { seen[f] = { t: y.t, u: y.u, f: f, g: x.g || '', roles: [], as: k }; rows.push(seen[f]); } seen[f].roles.push(L.ROLES[k].short); }); }); });
    (L.EXTRA_PAGES || []).forEach(function (p) { if (!seen[p.f]) { seen[p.f] = p; rows.push(Object.assign({ roles: [L.ROLES[p.as].short], g: p.g || 'In-page' }, p)); } });
    return UI.head({ eyebrow: 'For reviewers', title: 'All pages', intro: rows.length + ' pages across the 4 accounts. Each link opens the page as the account it belongs to.' }) +
      UI.table({ id: 'smap', caption: 'All pages', size: 25, ph: 'Search pages', rows: rows,
        cols: [{ t: 'Page', f: function (r) { return '<a class="lnk" href="' + r.f + (r.f.indexOf('?') < 0 ? '?' : '&') + 'as=' + r.as + '">' + esc(r.t) + '</a>'; } }, { t: 'Menu group', k: 'g' }, { t: 'Live path', f: function (r) { return '<code>' + esc(r.u) + '</code>'; } }, { t: 'Accounts', f: function (r) { return r.roles.join(', '); } }],
        filters: [{ k: 'g', t: 'Group', opts: rows.map(function (r) { return r.g; }).filter(function (v, i, a) { return v && a.indexOf(v) === i; }) }] });
  }
  var ERR = {
    403: ['403', 'You don’t have access to this page', 'Your account type can’t open this page. If you think you should have access, ask your account manager or raise a ticket.', 'coral'],
    404: ['404', 'We can’t find that page', 'It may have moved, or the link may be wrong. Try the menu, or go back to your dashboard.', 'violet'],
    500: ['Whoops!', 'Something went wrong', 'That’s on us, not you. Please try again in a minute. If it keeps happening, raise a ticket and we’ll fix it.', 'yellow']
  };
  function viewError(code) {
    var e = ERR[code] || ERR[404];
    return '<section class="err err--' + e[3] + '" aria-labelledby="errT"><div class="err__num" aria-hidden="true">' + e[0] + '</div><div class="err__b"><p class="eyebrow">Error ' + code + '</p><h1 id="errT">' + e[1] + '</h1><p>' + e[2] + '</p><div class="err__acts"><a class="btn btn--primary" href="' + href('/dashboard') + '">Back to dashboard</a><button type="button" class="btn btn--white" data-pop="ticket">Raise a ticket</button></div></div></section>';
  }
  function viewStub(title) {
    return UI.head({ eyebrow: groupOf(DEF.path) || R().label, title: title }) +
      '<section class="card ph__card"><div class="ph__sk" aria-hidden="true"><i class="w60"></i><i class="w90"></i><i class="w75"></i><div class="ph__tiles"><b></b><b></b><b></b></div><i class="w90"></i><i class="w40"></i></div><div class="ph__txt"><h2>Design on the way</h2><p>This page keeps every field, tab and pop-up it has on the live LMS. Its new design is being built now.</p><div class="chips"><a class="chip chip--more" href="popups.html">See the shared pop-ups</a></div></div></section>';
  }

  /* ---------- page ---------- */
  function ctx() { return { role: S.role, R: R(), learner: isLearner(), path: DEF.path, q: qs, sector: S.sector, href: href, toast: toast, openPop: openPop, L: L }; }
  function crumbs(title) {
    var g = DEF.group || groupOf(DEF.path);
    return DEF.path === '/dashboard' || DEF.special || title === 'Dashboard' ? '' : '<nav class="crumb" aria-label="Breadcrumb"><ol><li><a href="' + href('/dashboard') + '">Dashboard</a></li>' + (g && g !== title ? '<li>' + esc(g) + '</li>' : '') + (DEF.parent ? '<li><a href="' + href(DEF.parent[1]) + '">' + esc(DEF.parent[0]) + '</a></li>' : '') + '<li aria-current="page">' + esc(title) + '</li></ol></nav>';
  }
  function render() {
    var c = ctx(), title = typeof DEF.title === 'function' ? DEF.title(c) : DEF.title, html, err = DEF.error;
    if (DEF.pops) Object.keys(DEF.pops).forEach(function (k) { POPS[k] = DEF.pops[k]; });
    if (!err && DEF.roles && DEF.roles.indexOf(S.role) < 0) err = '403';
    if (err) { html = viewError(err); title = (ERR[err] || ERR[404])[1]; }
    else if (DEF.special === 'popups') html = viewPopups();
    else if (DEF.special === 'errors') html = viewErrors();
    else if (DEF.special === 'sitemap') html = viewSitemap();
    else if (DEF.stub || !DEF.render) html = viewStub(title);
    else html = DEF.render(c);
    d.body.classList.toggle('is-error', !!err);
    renderSidebar();
    $('#view').innerHTML = (err ? '' : crumbs(title)) + html;
    d.title = title + ' · VTH Learning Platform (prototype)';
    if (window.UI) UI.mount($('#view'));
    if (!err && DEF.mount) DEF.mount($('#view'), c);
    if (window.UI && UI.qBack && !S.qb) { S.qb = 1; UI.qBack(); }
  }

  function setRole(k) {
    if (!L.ROLES[k]) return;
    store.set('lmsRole', k);
    var inMenu = L.ROLES[k].menu.some(function (x) { return (x.items || [x]).some(function (y) { return y.u.split('?')[0] === DEF.path; }); });
    var keep = DEF.special || DEF.error || DEF.allRoles;
    if (DEF.file && DEF.roles.indexOf(k) >= 0) { location.href = DEF.file + search; return; }
    location.href = keep ? location.pathname.split('/').pop() : inMenu || (DEF.roles && DEF.roles.indexOf(k) >= 0) ? L.fileOf(DEF.path, k).split('?')[0] + search : L.fileOf('/dashboard', k);
  }

  /* ---------- drawer ---------- */
  function openDrawer() { d.body.classList.add('is-drawer'); hold(1); $('#burger').setAttribute('aria-expanded', 'true'); $('#burger').setAttribute('aria-label', 'Close menu'); $('#scrim').hidden = false; var a = $('#sb .is-on') || $('#sb a, #sb button'); if (a) a.focus({ preventScroll: true }); }
  function closeDrawer(back) {
    if (!d.body.classList.contains('is-drawer')) return;
    d.body.classList.remove('is-drawer'); hold(0); $('#burger').setAttribute('aria-expanded', 'false'); $('#burger').setAttribute('aria-label', 'Open menu'); $('#scrim').hidden = true;
    if (back) $('#burger').focus({ preventScroll: true });
  }

  /* J82 C-212: one file preview for the whole portal (pictures and PDF), on top of a page or a pop-up */
  function canPv(f) { return /^image\/(png|jpe?g|gif|webp|svg)/.test(f.type) || f.type === 'application/pdf' || /\.pdf$/i.test(f.name); }
  function preview(f, name) { var u = URL.createObjectURL(f), im = /^image\//.test(f.type), g = d.createElement('dialog'), back = d.activeElement; g.className = 'fpv'; g.setAttribute('aria-label', 'Preview: ' + name);
    g.innerHTML = '<div class="fpv__h"><b>' + esc(name) + '</b><a class="btn btn--sm btn--white" href="' + u + '" target="_blank" rel="noopener">Open in a new tab</a><button type="button" class="pop__x" aria-label="Close preview">' + ic('x') + '</button></div><div class="fpv__b">' + (im ? '<img src="' + u + '" alt="Preview of ' + esc(name) + '">' : '<iframe src="' + u + '" title="Preview of ' + esc(name) + '"></iframe>') + '</div>';
    d.body.appendChild(g); g.addEventListener('click', function (e) { if (e.target === g || e.target.closest('.pop__x')) g.close(); }); g.addEventListener('keydown', function (e) { if (e.key === 'Escape') e.stopPropagation(); });
    g.addEventListener('close', function () { g.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 60000); if (back && back.focus) back.focus({ preventScroll: true }); }); g.showModal(); g.querySelector('.pop__x').focus(); }

  /* ---------- events ---------- */
  function wire() {
    /* J81 VTH-026: a chosen file shows its name, size and (for a picture) a small preview, and can be removed; wrong types and files over 10 MB are refused */
    d.addEventListener('change', function (e) { var i = e.target; if (!i.matches || !i.matches('[data-upf]')) return; var b = upb(i), f = i.files && i.files[0], bad = '';
      var im = b.querySelector('img'); if (im) URL.revokeObjectURL(im.src);
      if (f && i.accept && !i.accept.split(',').some(function (a) { a = a.trim().toLowerCase(); return a[0] === '.' ? f.name.toLowerCase().slice(-a.length) === a : a.slice(-2) === '/*' ? f.type.indexOf(a.slice(0, -1)) === 0 : f.type === a; })) bad = 'You can’t attach this type of file. ' + ((i.closest('.drop').querySelector('small') || {}).textContent || '') + '.';
      else if (f && f.size > 10485760) bad = 'This file is over 10 MB. Choose a smaller one.';
      if (bad) { i.value = ''; f = null; }
      b.hidden = !f && !bad; b.className = 'upf' + (bad ? ' upf--bad' : '');
      b.innerHTML = bad ? '<span>' + esc(bad) + '</span>' : f ? (/^image\//.test(f.type) ? '<img alt="" src="' + URL.createObjectURL(f) + '">' : ic('file')) + '<span><b>' + esc(f.name) + '</b><small>' + (f.size < 1048576 ? Math.max(1, Math.round(f.size / 1024)) + ' KB' : (f.size / 1048576).toFixed(1) + ' MB') + (canPv(f) ? '' : ' · preview isn’t available for this type of file') + '</small></span>' + (canPv(f) ? '<button type="button" class="btn btn--sm btn--white" data-upv aria-label="Preview ' + esc(f.name) + '">Preview</button>' : '') + '<button type="button" class="btn btn--sm btn--white" data-upx aria-label="Remove ' + esc(f.name) + '">Remove</button>' : ''; });
    /* J82 C-212: every other upload button gets the same Preview for pictures and PDF */
    d.addEventListener('change', function (e) { var i = e.target; if (!i.matches || !i.matches('input[type=file]:not([data-upf])')) return; var at = i.closest('.drop,.cg-up,.ph__acts,.chat__f') || i, fs = [].filter.call(i.files || [], canPv), b = at.nextElementSibling;
      if (!b || !b.classList.contains('upf')) { if (!fs.length) return; b = d.createElement('div'); b.className = 'upf upf--many'; b.setAttribute('aria-live', 'polite'); at.insertAdjacentElement('afterend', b); }
      b.__i = { files: fs }; b.hidden = !fs.length; b.innerHTML = fs.map(function (f, k) { return '<span><b>' + esc(f.name) + '</b></span><button type="button" class="btn btn--sm btn--white" data-upv="' + k + '" aria-label="Preview ' + esc(f.name) + '">Preview</button>'; }).join(''); });
    function upb(i) { var b = i.closest('.drop').nextElementSibling; if (!b || !b.classList.contains('upf')) { b = d.createElement('div'); b.className = 'upf'; b.setAttribute('aria-live', 'polite'); i.closest('.drop').insertAdjacentElement('afterend', b); } b.__i = i; return b; }
    d.addEventListener('click', function (e) { var x = e.target.closest && e.target.closest('[data-upv]'); if (x) { var f = x.closest('.upf').__i.files[+x.dataset.upv || 0]; if (f) preview(f, f.name); } });
    d.addEventListener('click', function (e) { var x = e.target.closest && e.target.closest('[data-upx]'); if (!x) return; var i = x.closest('.upf').__i; i.value = ''; i.dispatchEvent(new Event('change', { bubbles: true })); i.focus({ preventScroll: true }); });
    /* J21 M-032 / M-034: files can be dropped on every upload box */
    ['dragover', 'dragleave', 'drop'].forEach(function (n) { d.addEventListener(n, function (e) { var b = e.target.closest && e.target.closest('.drop'), i = b && b.querySelector('input[type=file]'); if (!i) return; e.preventDefault(); b.classList.toggle('is-over', n === 'dragover');
      if (n === 'drop' && e.dataTransfer && e.dataTransfer.files.length) { i.files = e.dataTransfer.files; i.dispatchEvent(new Event('change', { bubbles: true })); } }); });
    d.addEventListener('click', function (e) {
      var t = e.target.closest('button, a, [role=option]');
      if (!t) { if (openPanel && !e.target.closest('#panel')) closePanel(); if (!e.target.closest('.sect')) closeSects(); return; }
      if (openPanel && !t.closest('#panel') && t !== openPanel.btn && !t.dataset.panel) closePanel();
      if (!t.closest('.sect')) closeSects();
      var ds = t.dataset;
      if (t.getAttribute('href') === '#') e.preventDefault();
      if (ds.panel) { if (openPanel && openPanel.btn === t) closePanel(true); else showPanel(ds.panel, t); return; }
      if (ds.panelOpen) { var b = $('.tb [data-panel="' + ds.panelOpen + '"]'); if (b && b.offsetParent) setTimeout(function () { showPanel(ds.panelOpen, b); }, 0); else toast('On this screen size, the Support Hub sits in the menu.'); return; }
      if (ds.pop === 'ticket' && DEF.special !== 'popups') { e.preventDefault(); window.open(L.TICKET, '_blank', 'noopener'); if (t.closest('#panel')) closePanel(); return; } /* J21 M-001: live support form */
      if (ds.swkind) { swList(ds.swkind); return; }
      if (ds.pop) { e.preventDefault(); openPop(ds.pop, t.closest('#pop') ? popStack.opener : t); return; }
      if (ds.toast) { e.preventDefault(); toast(ds.toast); if (t.closest('#panel')) closePanel(); return; }
      if (ds.g !== undefined && t.classList.contains('sb__gb')) { var k = R().key + ds.g, open = t.getAttribute('aria-expanded') !== 'true'; S.open[k] = open; t.setAttribute('aria-expanded', String(open)); d.getElementById(t.getAttribute('aria-controls')).hidden = !open; return; }
      if (t.classList.contains('sect__btn')) { toggleSect(t); return; }
      if (ds.sector) { S.sector = ds.sector; store.set('lmsSector', ds.sector); var sb = t.closest('.sect').querySelector('.sect__btn'); renderTop(); toggleSect(sb, false); sb.focus({ preventScroll: true }); d.dispatchEvent(new CustomEvent('lmssector', { detail: { slug: ds.sector, name: t.textContent.trim() } })); /* J21 M-043 */ toast('Showing courses for ' + t.textContent.trim() + '.'); return; }
      if (ds.act === 'ntmenu') { var mn = t.parentNode.querySelector('.nt__menu'), op = mn.hidden; mn.hidden = !op; t.setAttribute('aria-expanded', String(op)); if (op) mn.querySelector('[role=menuitem]').focus(); return; }
      if (ds.ntread !== undefined) { var nn = S.notes[+ds.ntread]; nn.unread = nn.unread ? 0 : 1; saveNotes(); renderTop(); $('#panel').innerHTML = panelHTML('notes'); var fb = $('#panel [data-ntread="' + ds.ntread + '"]'); if (fb) fb.focus(); toast(nn.unread ? 'Marked as unread.' : 'Marked as read.'); return; }
      if (ds.ntdel !== undefined) { saveNotes(S.notes.splice(+ds.ntdel, 1)[0]); renderTop(); $('#panel').innerHTML = panelHTML('notes'); var f2 = $('#panel [data-ntdel]') || $('#panel #pnT'); if (f2) f2.focus(); toast('Notification deleted.'); return; }
      if (ds.act === 'readall') { S.notes.forEach(function (n) { n.unread = 0; }); saveNotes(); renderTop(); $('#panel').innerHTML = panelHTML('notes'); $('#pnT').setAttribute('tabindex', '-1'); $('#pnT').focus(); toast('All notifications marked as read.'); return; }
      if (ds.note !== undefined) { var nt = S.notes[ds.note]; nt.unread = 0; saveNotes(); renderTop(); closePanel(true); toast('Opening: ' + nt.t); if (nt.u) location.href = nt.u; return; }
      if (ds.qty) { var c = S.cart.filter(function (x) { return x.id === ds.qty; })[0]; c.q = Math.max(1, Math.min(20, c.q + +ds.d)); saveCart(); renderTop(); d.dispatchEvent(new CustomEvent('lmsshop')); $('#popBox .pop__body').innerHTML = cartHTML(); var nb = $('#popBox [data-qty="' + ds.qty + '"][data-d="' + ds.d + '"]'); if (nb) nb.focus(); return; }
      if (ds.rm) { S.cart = S.cart.filter(function (x) { return x.id !== ds.rm; }); saveCart(); renderTop(); d.dispatchEvent(new CustomEvent('lmsshop')); openPop('cart'); toast('Removed from your cart.'); return; }
      if (ds.buy) { e.preventDefault(); shop.setBuy(JSON.parse(ds.buy)); openPop('quickCheckout', t); return; }
      if (ds.promo) {
        var pin = d.getElementById(ds.promo), pmsg = d.getElementById(ds.promo + 'Msg'), typed = pin ? pin.value.trim() : '';
        /* J74 C-157: a new code typed over the one in use is checked, never just removed */ if (S.promo && (!typed || typed.toUpperCase() === S.promo.code)) { shop.clearPromo(); toast('Promo code removed.'); }
        else if (!shop.applyPromo(typed)) { if (pmsg) { pmsg.className = 'pop__small promo__msg is-bad'; pmsg.textContent = typed ? 'This promo code is invalid or has expired. Please check the code and try again.' + (S.promo ? ' ' + S.promo.code + ' is still applied.' : '') : 'Enter a promo code first.'; } if (pin) { pin.setAttribute('aria-invalid', 'true'); pin.classList.add('is-bad'); pin.setAttribute('aria-describedby', pmsg ? pmsg.id : ''); pin.focus(); } return; }
        else toast('Promo code ' + S.promo.code + ' applied: ' + S.promo.pct + '% off.');
        if (t.closest('#pop')) { $('#popBox .pop__body').innerHTML = checkoutHTML(); var pb = $('#popBox [data-promo]'); if (pb) pb.focus(); }
        else d.dispatchEvent(new CustomEvent('lmsshop', { detail: { focus: ds.promo } }));
        return;
      }
      if (ds.add) { addCart(JSON.parse(ds.add)); return; }
      if (ds.switch) { closePop(); setRole(ds.switch); return; }
      if (ds.close !== undefined) { closePop(); return; }
      if (ds.a !== undefined && t.closest('#pop')) {
        var a = $('#popBox')._acts[+ds.a];
        if (a.kind === 'primary' && !a.close && window.UI && !UI.popOk(typeof a.run === 'function' || a.place ? 'fmt' : '')) return; /* J76 C-164 */
        if (typeof a.run === 'function' && a.run() === false) return;
        if (a.clearCart) { S.cart = []; saveCart(); renderTop(); }
        if (a.place) {
          var terms = d.getElementById('qcTerms'), tmsg = d.getElementById('qcTermsMsg');
          if (terms && !terms.checked) { if (tmsg) { tmsg.className = 'pop__small promo__msg is-bad'; tmsg.textContent = 'Please accept the Terms & Conditions to place your order.'; } terms.focus(); return; }
          var pay = $('#popBox input[name=pay]:checked'); S.justPlaced = shop.place(pay ? pay.value : 'Card');
          if (!S.justPlaced) { closePop('Your cart is empty.'); return; }
          renderTop(); d.dispatchEvent(new CustomEvent('lmsshop', { detail: { placed: 1 } }));
        }
        if (a.toast && !a.go && !a.close && !a.done) { toast(typeof a.toast === 'function' ? a.toast() : a.toast); return; }
        if (a.go) openPop(a.go); else closePop(typeof a.done === 'function' ? a.done() : a.done);
        return;
      }
      if (t.id === 'burger') { d.body.classList.contains('is-drawer') ? closeDrawer(true) : openDrawer(); return; }
    });
    $('#scrim').addEventListener('click', function () { closeDrawer(true); });
    $('#sbClose').addEventListener('click', function () { closeDrawer(true); }); /* J55 I-104 */
    $('#pop').addEventListener('mousedown', function (e) { if (e.target === this) closePop(); });
    $('#rvRole').addEventListener('change', function () { setRole(this.value); });
    /* type-to-confirm safeguard (J9 VTH-008): the danger button stays off until the exact word is typed */
    d.addEventListener('input', function (e) { var x = e.target; if (x.id !== 'qcPromo' && x.id !== 'coPromo') return; x.classList.remove('is-bad'); x.removeAttribute('aria-invalid'); var b = d.querySelector('[data-promo="' + x.id + '"]'), v = x.value.trim().toUpperCase(), m = d.getElementById(x.id + 'Msg'); if (b) b.textContent = S.promo && (!v || v === S.promo.code) ? 'Remove' : 'Apply'; if (m && m.classList.contains('is-bad')) { m.className = 'pop__small promo__msg'; m.textContent = ''; } });
    d.addEventListener('keydown', function (e) { var b = e.key === 'Enter' && /^(qc|co)Promo$/.test(e.target.id || '') && d.querySelector('[data-promo="' + e.target.id + '"]'); if (b) { e.preventDefault(); b.click(); } });
    d.addEventListener('input', function (e) { var w = e.target.dataset && e.target.dataset.confirmWord; if (!w) return; var ok = e.target.value.trim() === w, b = $('#popBox .pop__f .btn--danger'); if (b) b.disabled = !ok; });
    d.addEventListener('change', function (e) { if (e.target.dataset && e.target.dataset.act === 'unreadonly') { S.unreadOnly = e.target.checked; $('#panel').innerHTML = panelHTML('notes'); $('#panel [data-act="unreadonly"]').focus(); } });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !(e.target.closest && e.target.closest('select') && CSS.supports('selector(:open)') && e.target.closest('select').matches(':open'))) { /* J57: Escape in an open dropdown closes only the dropdown */
        if (!$('#pop').hidden) { closePop(); return; }
        if (openPanel) { closePanel(true); return; }
        var sl = $$('.sect__list').filter(function (l) { return !l.hidden; })[0]; if (sl) { toggleSect(sl.previousElementSibling, false); sl.previousElementSibling.focus(); return; }
        closeDrawer(true); return;
      }
      var opt = e.target.closest && e.target.closest('[role=option]');
      if (opt && /^(ArrowDown|ArrowUp|Home|End|Enter| )$/.test(e.key)) {
        e.preventDefault(); var all = $$('[role=option]', opt.parentNode), i = all.indexOf(opt);
        if (e.key === 'Enter' || e.key === ' ') { opt.click(); return; }
        (e.key === 'ArrowDown' ? all[Math.min(all.length - 1, i + 1)] : e.key === 'ArrowUp' ? all[Math.max(0, i - 1)] : e.key === 'Home' ? all[0] : all[all.length - 1]).focus();
      }
      if (e.key === 'ArrowDown' && e.target.classList && e.target.classList.contains('sect__btn')) { e.preventDefault(); toggleSect(e.target, true); }
      var mi = e.target.closest && e.target.closest('#panel [role=menuitem]');
      if (mi && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); var ms = $$('#panel [role=menuitem]'), j = ms.indexOf(mi); ms[(j + (e.key === 'ArrowDown' ? 1 : ms.length - 1)) % ms.length].focus(); }
      if (e.key === 'Tab') {
        var scope = !$('#pop').hidden ? $('#popBox') : d.body.classList.contains('is-drawer') ? $('#sb') : null;
        if (!scope) return;
        var f = $$('a[href], button:not([disabled]), input, select, textarea', scope).filter(function (x) { return x.offsetParent !== null; });
        if (scope === $('#sb')) f.unshift($('#burger'));
        if (!f.length) return;
        if (e.shiftKey && d.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && d.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
      if (e.target.matches && e.target.matches('.otp input') && /^\d$/.test(e.key)) { e.preventDefault(); e.target.value = e.key; var nx = e.target.nextElementSibling; if (nx) nx.focus(); }
    });
    window.addEventListener('resize', function () { if (openPanel) closePanel(); if (innerWidth > 1024) closeDrawer(); });
  }

  /* ---------- boot ---------- */
  d.body.insertAdjacentHTML('afterbegin', shell());
  window.LMS_IC = ic;
  window.LMSAPP = { logout: function () { store.set('lmsOut', 1); location.href = 'login.html'; }, toast: toast, openPop: openPop, closePop: closePop, preview: preview, canPv: canPv, ctx: ctx, href: href };
  loadNotes(); renderTop(); wire(); render();
  /* J74 C-161: the order that was just placed on Checkout */
  try { var pn = sessionStorage.getItem('lmsPlaced'); if (pn) { sessionStorage.removeItem('lmsPlaced'); S.justPlaced = shop.orders().filter(function (o) { return o.no === pn; })[0]; if (S.justPlaced) openPop('orderDone'); } } catch (e) {}
})();
