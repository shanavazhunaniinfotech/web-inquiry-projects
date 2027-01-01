/* Sales & Bookings · Phase 3b/3c: admin portal (A1–A9 + Email templates).
   Loaded after admin.js (login gate, "Viewing as" roles → window.ST_ADM) and before app.js.
   Admin sees every business and full order refs; buyer contact details stay on the order, never in lists. */
(function () {
  var X = window.SX, D = X.D, esc = X.esc, money = X.money, $ = X.$, $$ = X.$$, L = X.L;
  if (X.ROLE !== 'admin') return;
  var ST = X.ST; ST.ad = ST.ad || {}; var AD = ST.ad;
  ['holds', 'fixes', 'cases', 'appr', 'rules', 'alog', 'replays'].forEach(function (k) { AD[k] = AD[k] || (k === 'rules' ? {} : []); });
  var ADM = window.ST_ADM || { as: 'super', name: 'Super admin', pages: [] };
  var AME = ADM.me || { s: 'Hannah C.', role: 'super' };   // the signed-in admin (QA A-083)
  var page = document.body.dataset.page, canMoney = ADM.as === 'super' || ADM.as === 'finance';
  var stat = function (ic, cls, l, v, f, h) { return '<' + (h ? 'a href="' + h + '"' : 'div') + ' class="stat"><div class="stat-ic ' + cls + '"><i class="ph-duotone ph-' + ic + '"></i></div><div><div class="stat-label">' + l + '</div><div class="stat-val">' + v + '</div>' + (f ? '<div class="stat-foot">' + f + '</div>' : '') + '</div></' + (h ? 'a' : 'div') + '>'; };
  var head = function (sec, o) { o.noBiz = true; o.eyebrow = 'Admin · Sales & Bookings'; return (sec ? X.subnav(sec) : '') + X.head(o); };
  var alog = function (t) { AD.alog.unshift({ t: t, by: ADM.as === AME.role ? AME.s : ADM.name, at: X.stamp() }); X.save(); };
  var reload = function (ms) { setTimeout(function () { location.reload(); }, ms || 500); };
  var bizN = function (k) { return D.BIZ[k] ? D.BIZ[k].name : k; };
  // connected demo (ST1): orders and bookings customers made through a creator's tracking link (live) come first, newest first
  var allR = function () { var rs = X.all(), live = rs.filter(function (r) { return r.live; }).reverse(); return live.concat(rs.filter(function (r) { return !r.live; })); };
  var liveCard = function () {
    var lv = allR().filter(function (r) { return r.live; }).slice(0, 5);
    if (!lv.length) return '';
    return '<section class="card mt-16 sx-live"><div class="card-head"><h2><i class="ph-duotone ph-lightning"></i>Just in from the demo</h2><a class="link" href="' + L('sales-orders') + '">All orders &amp; bookings</a></div><ul class="list">' + lv.map(function (r) { var c = D.CREATORS[r.creator]; return '<li class="li"><div class="li-ic"><i class="ph-duotone ph-' + (r.kind === 'order' ? 'package' : r.kind === 'ticket' ? 'ticket' : r.kind === 'enquiry' ? 'chat-circle-text' : 'calendar-check') + '"></i></div><div class="li-main"><b>' + esc(r.id) + ' · ' + esc(r.item) + '</b><small>' + esc(bizN(r.biz)) + ' · ' + (c ? 'via ' + esc(c.name) + (r.camp ? ', "' + esc(r.camp) + '"' : '') : 'no creator') + ' · ' + esc(r.date) + '</small></div>' + X.stB(r) + '</li>'; }).join('') + '</ul></section>';
  };
  var gross = function () { return allR().filter(X.isSale).reduce(function (a, r) { return a + r.paid - (r.refund || 0); }, 0); };
  var RULES0 = { fee: '5', card: '1.5', period: '14', accept: '24', window: '7', wd: '10' };
  var rules = function () { return Object.assign({}, RULES0, AD.rules); };

  // ---------------------------------------------------------------- A1 · overview
  X.R['admin:sales'] = function () {
    var rs = allR(), sales = rs.filter(function (r) { return X.last30(r) && X.isSale(r); }), paid = sales.reduce(function (a, r) { return a + r.paid; }, 0), fees = sales.reduce(function (a, r) { return a + X.fee(r); }, 0);
    var open = rs.filter(function (r) { return r.st === 'awaiting' || r.st === 'request' || r.st === 'new'; }).length, refunds = rs.filter(function (r) { return /refund/.test(r.pay); }).length;
    var by = {}; sales.forEach(function (r) { by[r.biz] = (by[r.biz] || 0) + r.paid - (r.refund || 0); });
    return head('ad-ops', { title: 'Sales <span class="pk">overview</span>', sub: 'All businesses on Social Tap, last 30 days. Clock: ' + esc(D.NOW) + '.' }) + liveCard() +
      '<div class="grid g-4 mt-16">' + stat('currency-gbp', 'green', 'Paid by buyers', money(paid), 'Last 30 days · before refunds · ' + sales.length + ' paid orders and bookings', L('sales-orders', '?f=paid')) + stat('percent', 'purple', 'Social Tap fees', money(fees), rules().fee + '% of paid sales after refunds', L('sales-fees')) + stat('hourglass-medium', 'amber', 'Waiting on sellers', open, 'Orders, requests and enquiries', L('sales-orders', '?f=waiting')) + stat('arrow-u-up-left', 'red', 'Refunds', refunds, 'Requested or done', L('sales-refunds')) + '</div>' +
      '<div class="grid g-main mt-16"><section class="card card-pad-0"><div class="card-head sx-pad"><h2><i class="ph-duotone ph-storefront"></i>By business</h2></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Business</th><th>Net sales</th><th>Store</th></tr></thead><tbody>' +
      Object.keys(D.BIZ).map(function (k) { return '<tr><td>' + esc(bizN(k)) + '</td><td class="num">' + money(by[k] || 0) + '</td><td>' + (k === 'spring' && ST.demo.disc ? '<span class="badge b-red">Disconnected</span>' : '<span class="badge b-green">Healthy</span>') + '</td></tr>'; }).join('') + '</tbody></table></div></section>' +
      '<section class="card"><div class="card-head"><h2><i class="ph-duotone ph-warning-circle"></i>Needs attention</h2></div><ul class="list">' +
      [['sales-attribution', 'shield-warning', '2 possible misuse flags', 'Code leak and self-referral checks'], ['sales-approvals', 'seal-check', AD.appr.length ? 'Approvals reviewed' : '3 items waiting for approval', 'Codes and pages, with #ad check'], ['sales-payouts', 'lock-key', (AD.holds.length || 1) + ' payout hold', 'Ben K. · refund pattern'], ['sales-integrations', 'plugs', ST.demo.disc ? 'Spring Edit store disconnected' : 'All stores connected', 'Webhooks and syncs'], ['sales-support', 'lifebuoy', '3 open support cases', 'Buyers, sellers and creators']].map(function (n) { return '<li class="li"><div class="li-ic"><i class="ph-duotone ph-' + n[1] + '"></i></div><div class="li-main"><b>' + n[2] + '</b><small>' + n[3] + '</small></div><a class="btn btn-xs btn-ghost" href="' + L(n[0]) + '">Open</a></li>'; }).join('') + '</ul></section></div>';
  };

  // ---------------------------------------------------------------- A2 · all orders
  X.R['admin:sales-orders'] = function () {
    var kf = X.kf(), rs = allR().filter(function (r) { return !kf || kf[1](r); });
    return head('ad-ops', { title: 'All orders <span class="pk">&amp; bookings</span>', sub: 'Every order, booking, ticket, enquiry and claim across all businesses.', actions: '<button type="button" class="btn btn-ghost" id="ao-ex"><i class="ph-bold ph-download-simple"></i>Export</button>' }) +
      '<div class="toolbar mt-16"><label class="search"><i class="ph-bold ph-magnifying-glass"></i><input type="search" id="ao-q" placeholder="Search ref, item, business or creator…" aria-label="Search orders"></label></div>' + X.kfBar(kf, rs.length, L('sales-orders')) +
      '<section class="card card-pad-0 mt-12"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Ref</th><th>Business</th><th>Item</th><th>Creator</th><th>Paid</th><th>Status</th><th>Payment</th><th>Commission</th></tr></thead><tbody data-paginate="10" data-noun="records" data-pg-search="#ao-q">' +
      rs.map(function (r) { var c = D.CREATORS[r.creator]; return '<tr' + (r.live ? ' class="sx-live-row"' : '') + '><td><code>' + esc(r.id) + '</code><small class="muted"> ' + esc(X.KIND[r.kind] || r.kind) + '</small>' + (r.live ? ' <span class="badge b-pink no-dot">New</span>' : '') + '</td><td>' + esc(bizN(r.biz)) + '</td><td>' + esc(r.item) + '</td><td>' + (c ? esc(c.name) + (r.camp ? '<small class="muted"> · ' + esc(r.camp) + '</small>' : '') : '<span class="muted">None</span>') + '</td><td class="num">' + money(r.paid) + '</td><td>' + X.stB(r) + '</td><td>' + X.payB(r) + '</td><td>' + X.outB(r) + '</td></tr>'; }).join('') + '</tbody></table></div></section>';
  };
  X.AFTER['sales-orders'] = function () {
    var b = $('#ao-ex'); if (b) b.addEventListener('click', function () { X.exportDialog({ report: 'all orders', name: 'admin-orders', filters: 'All businesses', rows: function () { return [['Ref', 'Business', 'Item', 'Creator', 'Paid', 'Status']].concat(allR().map(function (r) { return [r.id, bizN(r.biz), r.item, (D.CREATORS[r.creator] || {}).name || '', r.paid.toFixed(2), (X.STL[r.st] || [r.st])[0]]; })); } }); });
  };

  // ---------------------------------------------------------------- A3 · refunds & finance
  X.R['admin:sales-refunds'] = function () {
    var rs = allR().filter(function (r) { return /refund/.test(r.pay); }), sales = allR().filter(X.isSale), fees = sales.reduce(function (a, r) { return a + X.fee(r); }, 0), card = sales.reduce(function (a, r) { return a + (r.paid - (r.refund || 0)) * 0.015; }, 0);
    return head('ad-money', { title: 'Refunds <span class="pk">&amp; finance</span>', sub: 'Refunds across all sellers, and how the money splits. Refunds are always requested from the payment provider, then confirmed.' }) +
      '<div class="grid g-4 mt-16">' + stat('currency-gbp', 'green', 'Paid by buyers', money(gross()), 'After refunds') + stat('percent', 'purple', 'Social Tap fees', money(fees), rules().fee + '% platform fee') + stat('credit-card', '', 'Card fees', money(card), rules().card + '% (payment provider)') + stat('arrow-u-up-left', 'red', 'Refunds', rs.length, 'Requested or done') + '</div>' +
      '<section class="card card-pad-0 mt-16"><div class="card-head sx-pad"><h2><i class="ph-duotone ph-arrow-u-up-left"></i>Refunds</h2></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Ref</th><th>Business</th><th>Item</th><th>Amount</th><th>Status</th><th>Commission</th><th></th></tr></thead><tbody data-paginate="8" data-noun="refunds">' +
      rs.map(function (r) { return '<tr><td><code>' + esc(r.id) + '</code></td><td>' + esc(bizN(r.biz)) + '</td><td>' + esc(r.item) + '</td><td class="num">' + money(r.refund || r.paid) + '</td><td>' + X.payB(r) + '</td><td>' + X.outB(r) + '</td><td>' + (r.pay === 'refund-requested' && canMoney ? '<button type="button" class="btn btn-xs btn-primary" data-rf="' + esc(r.id) + '">Mark complete</button>' : '') + '</td></tr>'; }).join('') + '</tbody></table></div></section>' +
      (canMoney ? '' : '<p class="note mt-12"><i class="ph-duotone ph-lock-key"></i>Only Finance and Super admin can complete refunds.</p>');
  };
  X.AFTER['sales-refunds'] = function () {
    $$('[data-rf]').forEach(function (b) { b.addEventListener('click', function () {
      var r = X.rec(b.dataset.rf); X.set(r.id, { pay: 'refunded' }); X.log('refund', 'Payment provider confirmed the refund for ' + r.id + '.', r.id, 'Payment provider'); alog('Marked refund complete: ' + r.id);
      X.open({ tag: 'Refund', title: 'Refund complete: ' + esc(r.id), body: '<p>The buyer is told by email. Commission stays reversed.</p><p class="mt-12">' + X.mailLink('refund-complete', r) + '</p>', foot: '<button type="button" class="btn btn-primary" data-close>OK</button>' });
      document.addEventListener('click', function f(e) { if (e.target.closest('[data-close]')) { document.removeEventListener('click', f); reload(100); } });
    }); });
  };

  // ---------------------------------------------------------------- A4 · payouts & holds
  X.R['admin:sales-payouts'] = function () {
    var by = {};
    allR().forEach(function (r) { if (!r.creator || r.out === 'n/a') return; var o = by[r.creator] = by[r.creator] || { pend: 0, avail: 0, rev: 0, brand: 0 }; if (r.out === 'pending') o.pend += r.comm; else if (r.out === 'available') o.avail += r.comm; else if (r.out === 'reversed') o.rev += r.comm; else if (r.out === 'awaiting-brand') o.brand += r.comm; });
    var held = function (c) { var h = AD.holds.filter(function (x) { return x.c === c; })[0]; return h ? h.on : c === 'ben'; };
    return head('ad-money', { title: 'Payouts <span class="pk">&amp; holds</span>', sub: 'Creator balances. A hold stops withdrawals while we check something; the creator sees "On hold" with a reason.' }) +
      '<section class="card card-pad-0 mt-16"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Creator</th><th>Pending</th><th>Available</th><th>Awaiting brand</th><th>Reversed</th><th>Hold</th><th></th></tr></thead><tbody>' +
      Object.keys(by).map(function (c) { var o = by[c], h = held(c); return '<tr><td>' + X.who(c) + '</td><td class="num">' + money(o.pend) + '</td><td class="num">' + money(o.avail) + '</td><td class="num">' + money(o.brand) + '</td><td class="num">' + money(o.rev) + '</td><td>' + (h ? '<span class="badge b-red">On hold</span><small class="muted sx-hw"> refund pattern</small>' : '<span class="badge b-green">None</span>') + '</td><td>' + (canMoney ? '<button type="button" class="btn btn-xs btn-ghost" data-hold="' + c + '" data-on="' + (h ? '0' : '1') + '">' + (h ? 'Release hold' : 'Place hold') + '</button>' : '') + '</td></tr>'; }).join('') + '</tbody></table></div></section>' +
      '<p class="note mt-12"><i class="ph-duotone ph-info"></i>Commission becomes available ' + rules().period + ' days after delivery or the visit. Minimum withdrawal £' + rules().wd + '.</p>';
  };
  X.AFTER['sales-payouts'] = function () {
    $$('[data-hold]').forEach(function (b) { b.addEventListener('click', function () {
      var c = b.dataset.hold, on = b.dataset.on === '1', n = D.CREATORS[c].name;
      var m = X.open({ tag: 'Payout hold', title: (on ? 'Place a hold on ' : 'Release the hold on ') + esc(n), body: '<div class="field"><label for="ho-r">Reason (the creator sees this)</label><input class="input" id="ho-r" value="' + (on ? 'Checking an unusual refund pattern' : 'Check complete') + '"><span class="field-err" id="ho-e" hidden></span></div>', foot: '<button type="button" class="btn btn-ghost" data-close>Cancel</button><button type="button" class="btn btn-primary" id="ho-go">' + (on ? 'Place hold' : 'Release') + '</button>' });
      $('#ho-go', m).addEventListener('click', function () { var r = $('#ho-r', m).value.trim(); if (r.length < 5) { var e = $('#ho-e', m); e.hidden = false; e.textContent = 'Give a reason.'; return; } AD.holds = AD.holds.filter(function (x) { return x.c !== c; }); AD.holds.push({ c: c, on: on, why: r }); alog((on ? 'Hold placed on ' : 'Hold released for ') + n + ': ' + r); X.close(); X.toast(on ? 'Hold placed' : 'Hold released'); reload(); });
    }); });
  };

  // ---------------------------------------------------------------- A5 · attribution & misuse
  var FLAGS = [['MF-1', 'AISHA15', 'Code posted on a coupon site (vouchercodes)', '14 uses in 2 hours from new visitors', 'aisha'], ['MF-2', 'BEN10', 'Possible self-referral', 'Same card as the creator on ST-109', 'ben']];
  X.R['admin:sales-attribution'] = function () {
    var fixes = AD.fixes;
    return head('ad-trust', { title: 'Attribution <span class="pk">&amp; misuse</span>', sub: 'Which creator gets each sale, and corrections when it\'s wrong. Every correction needs a reason and is logged.' }) +
      '<section class="card mt-16"><div class="card-head"><h2><i class="ph-duotone ph-shield-warning"></i>Misuse checks</h2></div><ul class="list">' +
      FLAGS.map(function (f) { var d = AD.appr.filter(function (x) { return x.id === f[0]; })[0]; return '<li class="li"><div class="li-main"><b>' + f[0] + ' · <code>' + f[1] + '</code> · ' + esc(f[2]) + '</b><small>' + esc(f[3]) + ' · ' + esc(D.CREATORS[f[4]].name) + '</small></div>' + (d ? '<span class="badge ' + (d.v === 'Cleared' ? 'b-green' : 'b-red') + '">' + d.v + '</span>' : '<button type="button" class="btn btn-xs btn-ghost" data-mf="' + f[0] + ':Cleared">Clear</button><button type="button" class="btn btn-xs btn-primary" data-mf="' + f[0] + ':Code paused">Pause code</button>') + '</li>'; }).join('') + '</ul></section>' +
      '<section class="card card-pad-0 mt-16"><div class="card-head sx-pad"><h2><i class="ph-duotone ph-git-diff"></i>Attribution</h2></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Ref</th><th>Item</th><th>Credited to</th><th>Assist</th><th>How</th><th></th></tr></thead><tbody data-paginate="8" data-noun="records">' +
      allR().map(function (r) { var fx = fixes.filter(function (x) { return x.id === r.id; })[0], who = fx ? fx.to : r.creator; return '<tr><td><code>' + esc(r.id) + '</code></td><td>' + esc(r.item) + '</td><td>' + (who ? esc(D.CREATORS[who].name) : '<span class="badge">Unattributed</span>') + (fx ? '<small class="muted"> ' + (r.creator ? 'corrected from ' + esc(D.CREATORS[r.creator].name) : 'assigned') + ': ' + esc(fx.why) + '</small>' : '') + '</td><td>' + (r.assist ? esc(D.CREATORS[r.assist].name) + (r.match ? '<small class="muted"> ' + esc(r.match) + '</small>' : '') : '—') + '</td><td>' + esc(r.code ? 'Code ' + r.code : r.creator ? 'Link (' + rules().window + '-day window)' : r.ch || 'No reliable match') + '</td><td>' + (canMoney && !fx ? '<button type="button" class="btn btn-xs btn-ghost" data-fx="' + esc(r.id) + '">' + (r.creator ? 'Correct' : 'Assign') + '</button>' : '') + '</td></tr>'; }).join('') + '</tbody></table></div></section>';
  };
  X.AFTER['sales-attribution'] = function () {
    $$('[data-mf]').forEach(function (b) { b.addEventListener('click', function () { var p = b.dataset.mf.split(':'); var f = FLAGS.filter(function (x) { return x[0] === p[0]; })[0]; AD.appr.push({ id: p[0], v: p[1] }); alog('Misuse ' + p[0] + ': ' + p[1]); X.toast(p[1] + '. ' + D.CREATORS[f[4]].name + ' and ' + bizN(D.CODES.filter(function (c) { return c.code === f[1]; })[0].biz) + ' have been told.'); reload(900); }); });
    $$('[data-fx]').forEach(function (b) { b.addEventListener('click', function () {
      var r = X.rec(b.dataset.fx);
      var m = X.open({ tag: 'Correction', title: 'Correct attribution for ' + esc(r.id), body: '<div class="sx-form"><div class="field"><label for="fx-to">Credit to</label><select class="select" id="fx-to">' + Object.keys(D.CREATORS).filter(function (k) { return k !== r.creator; }).map(function (k) { return '<option value="' + k + '">' + esc(D.CREATORS[k].name) + '</option>'; }).join('') + '</select></div><div class="field"><label for="fx-w">Reason and evidence</label><input class="input" id="fx-w" placeholder="e.g. Buyer clicked Sarah\'s link first (click log 18 Mar, 10:02)"><span class="field-err" id="fx-e" hidden></span></div><p class="small muted">Both creators are told. Commission moves to the new creator with the same release date. A sale is never credited twice.</p></div>', foot: '<button type="button" class="btn btn-ghost" data-close>Cancel</button><button type="button" class="btn btn-primary" id="fx-go">Save correction</button>' });
      $('#fx-go', m).addEventListener('click', function () { var w = $('#fx-w', m).value.trim(); if (w.length < 5) { var e = $('#fx-e', m); e.hidden = false; e.textContent = 'Give a reason (at least 5 characters).'; return; } AD.fixes.push({ id: r.id, to: $('#fx-to', m).value, why: w }); alog('Attribution corrected on ' + r.id + ': ' + w); X.close(); X.toast('Correction saved and logged'); reload(); });
    }); });
  };

  // ---------------------------------------------------------------- A6 · approvals & disclosure (fed by creators' codes and page versions)
  var QUEUE0 = [['AP-1', 'Code', 'HALO-VIP', 'sarah', 'halo', '£10 off · 30 uses', true], ['AP-2', 'Page', 'Aisha\'s Grind brunch page', 'aisha', 'grind', 'v1 · 3 products', false], ['AP-3', 'Code', 'AISHA15', 'aisha', 'grind', 'Free pastry with coffee', true]];
  var CRS = ST.cr || {};
  var QUEUE = function () {
    var q = (CRS.codes || []).filter(function (c) { return c.isNew && (c.st === 'Awaiting approval' || (AD.appr.some(function (a) { return a.id === 'CR-' + c.code + '-' + (c.n || 1); }))); }).map(function (c) { return ['CR-' + c.code + '-' + (c.n || 1), 'Code', c.code, c.creator, c.biz, c.off + ' · ' + c.camp, true, 'code']; });
    Object.keys(CRS.pageSt || {}).forEach(function (k) { var ps = CRS.pageSt[k], pg = D.PAGES[k]; var qid = 'PG-' + k + '-' + ps.ver + '-' + (ps.n || 1); if (pg && (ps.sent || AD.appr.some(function (a) { return a.id === qid; }))) q.push([qid, 'Page', pg.name + ' ' + ps.ver, pg.creator, pg.biz, (ps.blocks || []).length + ' blocks · new words', (ps.blocks || []).indexOf('disclosure') > -1, 'page', k]); });
    var sample = QUEUE0.map(function (s) {
      var o = s[1] === 'Code' ? (CRS.codes || []).filter(function (c) { return c.code === s[2]; })[0] : (CRS.pageSt || {})['aisha-grind'];
      var n = (o && o.n) || 1, id = n > 1 ? s[0] + '-' + n : s[0];
      if (n > 1 && !(o.st === 'Awaiting approval' || o.sent) && !AD.appr.some(function (a) { return a.id === id; })) return null;
      return [id, s[1], s[2], s[3], s[4], s[5], s[6], s[1] === 'Code' ? 'code' : 'page', s[1] === 'Page' ? 'aisha-grind' : '', true];
    }).filter(Boolean);
    return q.concat(sample);
  };
  X.R['admin:sales-approvals'] = function () {
    var qs = QUEUE();
    return head('ad-trust', { title: 'Approvals <span class="pk">&amp; disclosure</span>', sub: 'Codes and page versions waiting to go live, including ones creators have just sent. Nothing goes live without a clear #ad or "Paid partnership" label (ASA / CMA).' }) +
      '<section class="card card-pad-0 mt-16"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Item</th><th>Creator · business</th><th>Terms</th><th>Disclosure check</th><th>Decision</th></tr></thead><tbody>' +
      qs.map(function (q) { var d = AD.appr.filter(function (x) { return x.id === q[0]; })[0]; return '<tr><td><b>' + q[1] + '</b> ' + esc(q[2]) + (q[7] && !q[9] ? ' <span class="badge b-blue no-dot">New from creator</span>' : '') + '</td><td>' + esc(D.CREATORS[q[3]].name) + '<small class="muted"> · ' + esc(bizN(q[4])) + '</small></td><td>' + esc(q[5]) + '</td><td>' + (q[6] ? '<span class="badge b-green">#ad shown</span>' : '<span class="badge b-red">No #ad label</span>') + '</td><td>' + (d ? '<span class="badge ' + (/Approved/.test(d.v) ? 'b-green' : 'b-red') + '">' + esc(d.v) + '</span>' : '<span class="row wrap" style="gap:6px"><button type="button" class="btn btn-xs btn-primary" data-ap="' + esc(q[0]) + '"' + (q[6] ? '' : ' disabled title="Add a disclosure label first"') + '>Approve</button><button type="button" class="btn btn-xs btn-ghost" data-ap-no="' + esc(q[0]) + '">Send back</button></span>') + '</td></tr>'; }).join('') + '</tbody></table></div></section>' +
      '<p class="note mt-12"><i class="ph-duotone ph-info"></i>An item without a disclosure label can\'t be approved. Send it back and the creator sees why on their screen.</p>';
  };
  X.AFTER['sales-approvals'] = function () {
    var find = function (id) { return QUEUE().filter(function (x) { return x[0] === id; })[0]; };
    var apply = function (q, ok, why) {
      ST.cr = ST.cr || {}; CRS = ST.cr; CRS.codes = CRS.codes || []; CRS.pageSt = CRS.pageSt || {};
      if (q[7] === 'code') { var c = CRS.codes.filter(function (x) { return x.code === q[2]; })[0]; if (!c) { c = { code: q[2] }; CRS.codes.push(c); } Object.assign(c, ok ? { st: 'Awaiting store verification', back: '' } : { st: 'Draft', back: why }); }
      if (q[7] === 'page') { var pg = D.PAGES[q[8]], ps = CRS.pageSt[q[8]]; if (!ps) ps = CRS.pageSt[q[8]] = { n: 1, ver: pg.ver, blocks: ['video', 'note', 'products', 'terms'] }; Object.assign(ps, ok ? { sent: false, approved: true, back: '' } : { sent: false, back: why }); }
      AD.appr.push({ id: q[0], v: ok ? 'Approved' : 'Sent back: ' + why }); X.save();
    };
    $$('[data-ap]').forEach(function (b) { b.addEventListener('click', function () { var q = find(b.dataset.ap); apply(q, true); alog('Approved ' + q[1] + ' ' + q[2]); X.open({ tag: 'Approved', title: esc(q[2]) + ' approved', body: '<p>' + (q[1] === 'Code' ? 'Next, the creator runs a test checkout; sharing switches on when it passes.' : 'The new version is live; earlier orders keep the version they were placed on.') + ' The creator is told by email.</p><p class="mt-12">' + X.mailLink(q[1] === 'Code' ? 'code-approved' : 'page-approved', { id: q[0], code: q[2], title: q[2], first: D.CREATORS[q[3]].name.split(' ')[0], bizName: bizN(q[4]) }) + '</p>', foot: '<button type="button" class="btn btn-primary" data-close>OK</button>' }); document.addEventListener('click', function f(e) { if (e.target.closest('[data-close]')) { document.removeEventListener('click', f); reload(100); } }); }); });
    $$('[data-ap-no]').forEach(function (b) { b.addEventListener('click', function () {
      var q = find(b.dataset.apNo), m = X.open({ tag: 'Send back', title: 'Send back ' + esc(q[2]), body: '<div class="field"><label for="ap-w">What should the creator change?</label><input class="input" id="ap-w" value="' + (q[6] ? '' : 'Add #ad or "Paid partnership" at the start') + '"><span class="field-err" id="ap-e" hidden></span></div>', foot: '<button type="button" class="btn btn-ghost" data-close>Cancel</button><button type="button" class="btn btn-primary" id="ap-go">Send back</button>' });
      $('#ap-go', m).addEventListener('click', function () { var w = $('#ap-w', m).value.trim(); if (w.length < 5) { var e = $('#ap-e', m); e.hidden = false; e.textContent = 'Say what needs to change.'; return; } apply(q, false, w); alog('Sent back ' + q[2] + ': ' + w); X.close(); X.toast('Sent back. ' + D.CREATORS[q[3]].name + ' sees the reason.'); reload(); });
    }); });
  };

  // ---------------------------------------------------------------- A7 · integrations health (+ replay demo, A8)
  X.R['admin:sales-integrations'] = function () {
    var ints = [['spring', 'Shopify', ST.demo.disc ? 'Disconnected' : 'Healthy', ST.demo.disc ? 'Last sync 20 Mar 2026, 09:12' : 'Synced 2 minutes ago'], ['halo', 'Booking calendar', 'Healthy', 'Synced 5 minutes ago'], ['grind', 'Square POS', 'Healthy', 'Synced 11 minutes ago'], ['all', 'Payment provider webhooks', 'Healthy', '342 events today, 0 failed']];
    var rp = AD.replays;
    return head('ad-trust', { title: 'Integrations <span class="pk">health</span>', sub: 'Stores, calendars and payment webhooks for every business.' }) +
      '<section class="card card-pad-0 mt-16"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Business</th><th>Connection</th><th>Status</th><th>Last sync</th></tr></thead><tbody>' +
      ints.map(function (i) { return '<tr><td>' + esc(i[0] === 'all' ? 'All businesses' : bizN(i[0])) + '</td><td>' + i[1] + '</td><td><span class="badge ' + (i[2] === 'Healthy' ? 'b-green' : 'b-red') + '">' + i[2] + '</span></td><td>' + i[3] + '</td></tr>'; }).join('') + '</tbody></table></div></section>' +
      '<section class="card mt-16"><div class="card-head"><h2><i class="ph-duotone ph-arrows-clockwise"></i>Duplicate event test</h2></div><p class="small">Send ST-101\'s "paid" event again, as the payment provider sometimes does. Orders, commission and emails must not change.</p><div class="row mt-12">' + (ADM.as === 'super' ? '<button type="button" class="btn btn-primary" id="rp-go"><i class="ph-bold ph-arrows-clockwise"></i>Replay ST-101 "paid"</button>' : '<span class="muted small">Super admin only.</span>') + '</div>' +
      (rp.length ? '<ul class="list sx-replays">' + rp.map(function (x) { return '<li class="li"><div class="li-main"><b>Duplicate ignored · ' + esc(x.at) + '</b><small>ST-101 orders: ' + x.n + ' · commission ' + money(x.c) + ' · emails sent: 0</small></div><span class="badge b-green">No change</span></li>'; }).join('') + '</ul>' : '') + '</section>';
  };
  X.AFTER['sales-integrations'] = function () {
    var b = $('#rp-go'); if (!b) return;
    b.addEventListener('click', function () { var r = X.rec('ST-101'), n = allR().filter(function (x) { return x.id === 'ST-101'; }).length; AD.replays.unshift({ at: X.stamp(), n: n, c: r.comm }); X.log('replay', 'Duplicate "paid" event for ST-101 received and ignored. Orders, commission and emails unchanged.', 'ST-101'); alog('Replayed ST-101 paid event (ignored)'); X.toast('Duplicate ignored: nothing changed'); reload(); });
  };

  // ---------------------------------------------------------------- A8 · support cases
  var CASES = [['SC-71', 'Buyer', 'Refund not received for ST-106', 'spring', 'Open', 'Payment provider shows the refund on 13 Mar'], ['SC-72', 'Creator', 'Lead LD-34 rejected as duplicate', 'halo', 'Open', 'Sarah M. disputed within 7 days'], ['SC-73', 'Seller', 'Shopify keeps disconnecting', 'spring', 'Open', 'Token expired twice this month'], ['SC-74', 'Buyer · live chat', 'Where is my refund for ST-111?', 'spring', 'Open', 'Handed over from the live chat', 'LC-SX111', 'Pippa S.', 'pippa.s@example.com'], ['SC-70', 'Buyer', 'Deposit kept after no-show HB-2042', 'halo', 'Closed', 'Terms accepted at booking; explained']];
  var CASE_FROM = { 'SC-71': ['Tom W.', 'tom.w@example.com'], 'SC-72': ['Sarah M.', 'Creator'], 'SC-73': ['Spring Edit', 'Seller'] };
  var LSJ = { get: function (k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }, set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } } };
  var chatSeed = function (c) { return { id: c[6], name: c[7], email: c[8], phone: '', who: 'Buyer', org: '', topic: 'Orders and refunds', priority: false, page: '/shop/order/?id=ST-111', started: '13:52', date: 'Today', status: 'Open', assignee: 't2', msgs: [{ id: 'cx1', from: 'me', text: 'Hi, my order ST-111 was declined on Monday. Where is my refund?', at: '13:51' }, { id: 'cx2', from: 'ai', text: 'I\'ll pass this to the team now.', at: '13:51' }] }; };
  X.R['admin:sales-support'] = function () {
    return head('ad-ops', { title: 'Support <span class="pk">cases</span>', sub: 'Questions and disputes about orders, bookings, leads and payouts.' }) +
      '<section class="card card-pad-0 mt-16"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Case</th><th>From</th><th>Subject</th><th>Business</th><th>Status</th><th></th></tr></thead><tbody data-paginate="8" data-noun="cases">' +
      CASES.map(function (c) { var st = (AD.cases.filter(function (x) { return x.id === c[0]; })[0] || {}).st || c[4]; return '<tr><td><b class="sx-nowrap">' + c[0] + '</b></td><td>' + c[1] + '</td><td>' + esc(c[2]) + '<small class="muted"> · ' + esc(c[5]) + '</small></td><td>' + esc(bizN(c[3])) + '</td><td><span class="badge ' + (st === 'Open' ? 'b-amber' : 'b-green') + '">' + st + '</span>' + (st !== 'Open' && c[0] !== 'SC-70' ? '<small class="muted"> <a class="link" href="../messages/?' + (c[6] ? 'view=chats&open=' + c[6] : 'folder=sent') + '">' + (c[6] ? 'In live chat' : 'In Sent') + '</a></small>' : '') + '</td><td>' + (st === 'Open' ? '<button type="button" class="btn btn-xs btn-ghost" data-sc="' + c[0] + '">Resolve</button>' : '') + '</td></tr>'; }).join('') + '</tbody></table></div></section>';
  };
  X.AFTER['sales-support'] = function () {
    $$('[data-sc]').forEach(function (b) { b.addEventListener('click', function () {
      var id = b.dataset.sc, m = X.open({ tag: 'Support', title: 'Resolve ' + id, body: '<div class="field"><label for="sc-n">Reply to the customer</label><textarea class="textarea" id="sc-n" rows="3"></textarea><span class="field-err" id="sc-e" hidden></span></div>', foot: '<button type="button" class="btn btn-ghost" data-close>Cancel</button><button type="button" class="btn btn-primary" id="sc-go">Send and close</button>' });
      $('#sc-go', m).addEventListener('click', function () {
        var txt = $('#sc-n', m).value.trim(); if (txt.length < 10) { var e = $('#sc-e', m); e.hidden = false; e.textContent = 'Write a reply (at least 10 characters).'; return; }
        var c = CASES.filter(function (x) { return x[0] === id; })[0], me = AME.s + ' (Social Tap)';
        if (c[6]) { // live chat case: the reply lands in the same chat thread (admin Messages → Live chats, and the buyer's chat window)
          var chats = LSJ.get('st-adm-chats', []), ch = chats.filter(function (x) { return x.id === c[6]; })[0];
          if (!ch) { ch = chatSeed(c); chats.unshift(ch); }
          ch.msgs.push({ id: 'tm' + Date.now(), from: 'team', text: txt, at: '14:05', by: me }); ch.status = 'Closed'; LSJ.set('st-adm-chats', chats);
        } else { // email case: the reply is in admin Messages → Sent, with the case in the thread
          var who = CASE_FROM[id] || [c[1], ''], sent = LSJ.get('st-adm-sent', []);
          sent.unshift({ id: 's' + Date.now(), from: 'To: ' + who[0], kind: 'Sent', subj: 'Re: ' + id + ' · ' + c[2], body: txt, time: 'Now', state: 'done', star: false, folder: 'sent', thread: [[who[0], 'them', c[2] + '. ' + c[5] + '.', 'Earlier'], [me, 'me', txt, 'Now']] }); LSJ.set('st-adm-sent', sent);
        }
        AD.cases.push({ id: id, st: 'Closed' }); alog('Resolved ' + id + (c[6] ? ' (reply in live chat ' + c[6] + ')' : ' (reply in Messages → Sent)')); X.close(); X.toast(id + ' closed. Reply ' + (c[6] ? 'added to the live chat.' : 'sent and saved in Messages.')); reload(900);
      });
    }); });
  };

  // ---------------------------------------------------------------- A9 · fees & rules
  var RL = [['fee', 'Social Tap fee', '% of what the buyer keeps'], ['card', 'Card fee', '% (payment provider, passed on)'], ['period', 'Commission release', 'days after delivery or the visit'], ['accept', 'Seller acceptance deadline', 'hours, then a full refund'], ['window', 'Link attribution window', 'days after the click'], ['wd', 'Minimum withdrawal', '£']];
  X.R['admin:sales-fees'] = function () {
    var r = rules();
    return head('ad-money', { title: 'Fees <span class="pk">&amp; rules</span>', sub: 'Platform-wide numbers. Changes apply to new orders only; orders keep the terms they were placed on.' }) +
      '<div class="grid g-main mt-16"><section class="card"><div class="card-head"><h2><i class="ph-duotone ph-sliders"></i>Rules</h2></div><div class="sx-form sx-two">' +
      RL.map(function (x) { var dis = ADM.as === 'super' ? '' : ' disabled'; return '<div class="field"><label for="fr-' + x[0] + '">' + x[1] + '</label><div class="row">' + (x[0] === 'period' ? '<select class="select" id="fr-period" data-fr="period"' + dis + ' style="max-width:120px">' + ['7', '14', '30'].map(function (v) { return '<option' + (r.period === v ? ' selected' : '') + '>' + v + '</option>'; }).join('') + '</select>' : '<input class="input" id="fr-' + x[0] + '" data-fr="' + x[0] + '" inputmode="decimal" value="' + esc(r[x[0]]) + '"' + dis + ' style="max-width:120px">') + '<span class="small muted">' + x[2] + '</span></div></div>'; }).join('') +
      '<span class="field-err" id="fr-e" hidden></span>' + (ADM.as === 'super' ? '<button type="button" class="btn btn-primary" id="fr-go">Save rules</button>' : '<p class="small muted">Only Super admin can change these.</p>') + '</div></section>' +
      '<section class="card"><div class="card-head"><h2><i class="ph-duotone ph-clock-counter-clockwise"></i>Admin change log</h2></div>' + (AD.alog.length ? '<ul class="list" data-paginate="8" data-noun="changes" data-pg-compact>' + AD.alog.map(function (a) { return '<li class="li"><div class="li-main"><b>' + esc(a.t) + '</b><small>' + esc(a.by) + ' · ' + esc(a.at) + '</small></div></li>'; }).join('') + '</ul>' : X.empty('clock-counter-clockwise', 'No admin changes yet.')) + '</section></div>';
  };
  X.AFTER['sales-fees'] = function () {
    var b = $('#fr-go'); if (!b) return;
    b.addEventListener('click', function () {
      var bad = $$('[data-fr]').filter(function (i) { return !/^\d+(\.\d+)?$/.test(i.value.trim()) || +i.value > 100; });
      $$('[data-fr]').forEach(function (i) { i.removeAttribute('aria-invalid'); });
      if (bad.length) { bad.forEach(function (i) { i.setAttribute('aria-invalid', 'true'); }); var e = $('#fr-e'); e.hidden = false; e.textContent = 'Use numbers from 0 to 100.'; bad[0].focus(); return; }
      var ch = []; $$('[data-fr]').forEach(function (i) { var k = i.dataset.fr, v = i.value.trim(); if (v !== rules()[k]) { ch.push(RL.filter(function (x) { return x[0] === k; })[0][1] + ' ' + rules()[k] + ' → ' + v); AD.rules[k] = v; } });
      if (!ch.length) { X.toast('Nothing changed'); return; }
      alog('Rules changed: ' + ch.join(', ')); X.toast('Saved. Applies to new orders only.'); reload();
    });
  };

  // ---------------------------------------------------------------- Email templates (Phase 3c, EM1)
  var R1 = X.rec('ST-101') || {}, R4 = X.rec('ST-104') || {}, RH = X.rec('HH-2041') || {}, RN = X.rec('HB-2042') || {}, RE = (allR().filter(function (r) { return r.kind === 'enquiry'; })[0]) || {};
  var TPL = [
    ['Orders', [['order-paid', 'Order paid, waiting for the seller', 'Buyer', R4], ['new-order', 'New order to accept', 'Seller', R4], ['order-accepted', 'Order confirmed', 'Buyer', R1], ['order-declined', 'Order declined, refund requested', 'Buyer', R4], ['order-timeout', 'Not accepted in time, refund requested', 'Buyer', R4], ['dispatched', 'Order dispatched', 'Buyer', Object.assign({}, R1, { track: R1.track || 'JD0141 2209 GB' })], ['refund', 'Refund requested', 'Buyer', R4], ['refund-complete', 'Refund complete', 'Buyer', R4]]],
    ['Bookings', [['booking-request', 'Booking request received', 'Customer', X.rec('HB-2044') || RH], ['booking-confirmed', 'Booking confirmed', 'Customer', RH], ['booking-reminder', 'Reminder the day before', 'Customer', RH], ['booking-changed', 'Booking changed', 'Customer', RH], ['booking-cancelled', 'Booking cancelled', 'Customer', X.rec('HB-2045') || RH], ['no-show', 'Missed appointment', 'Customer', RN], ['waitlist', 'Waitlist place opened', 'Customer', Object.assign({}, RH, { expires: 'Sat 21 Mar, 6:00pm' })]]],
    ['Enquiries', [['enquiry-accepted', 'Enquiry accepted', 'Customer', RE.id ? RE : RH], ['enquiry-rejected', 'Lead not accepted', 'Creator', Object.assign({}, RE.id ? RE : RH, { reason: 'Outside the delivery area' })]]],
    ['Creators & sellers', [['approval', 'Approval requested', 'Creator', { id: 'camp', title: 'Spring Edit' }], ['code-approved', 'Code approved', 'Creator', { id: 'MAYA10', code: 'MAYA10', first: 'Maya', bizName: 'Spring Edit' }], ['page-approved', 'Page approved', 'Creator', { id: 'maya-spring', title: 'Maya\'s Spring Edit page', ver: 'v3', first: 'Maya', bizName: 'Spring Edit' }], ['commission-available', 'Commission available', 'Creator', { id: 'ST-101', amount: 9, ref: 'ST-1•• (Linen dress)', term: '14', first: 'Maya' }], ['withdrawal', 'Withdrawal requested', 'Seller', { id: 'wd', amount: 412.5, biz: 'spring' }], ['daily-summary', 'Daily summary', 'Seller', { id: 'sum', biz: 'spring' }]]]
  ];
  // the built-in emails with the admin's changes on top, plus the ones admins added
  var WHEN = ['An admin sends it', 'An order is paid', 'An order is dispatched', 'A booking is confirmed', 'The day before a booking', 'An enquiry is accepted', 'Commission is available'];
  var TO = ['Buyer', 'Customer', 'Seller', 'Creator'], T = X.TPL, SAMPLE = Object.assign({}, RH, { track: 'JD0141 2209 GB', code: 'MAYA10', deadline: 'Sat 21 Mar 2026, 1:40pm', amount: 9 });
  var emails = function () {
    var all = []; TPL.forEach(function (g) { g[1].forEach(function (t) { var c = T.edit[t[0]]; all.push({ id: t[0], group: g[0], name: c ? c.name : t[1], to: t[2], r: t[3], own: false, edited: !!c }); }); });
    T.add.forEach(function (c) { all.push({ id: c.id, group: c.group, name: c.name, to: c.to, r: SAMPLE, own: true, when: c.when, by: c.by }); });
    return all;
  };
  var emLive = function (t) { return T.del.indexOf(t.id) < 0; };
  var emList = function () {
    var all = emails(), gone = all.filter(function (t) { return !emLive(t); });
    return TPL.map(function (g) {
      var l = all.filter(function (t) { return t.group === g[0] && emLive(t); });
      return '<section class="card card-pad-0 mt-16" data-em-sec><div class="card-head sx-pad"><h2><i class="ph-duotone ph-envelope-open"></i>' + g[0] + '</h2><span class="muted small">' + l.length + '</span></div>' + (l.length ? '<div class="tbl-wrap"><table class="tbl sx-emt"><thead><tr><th>Email</th><th>Goes to</th><th>Subject (sample)</th><th></th></tr></thead><tbody>' +
        l.map(function (t) { return '<tr data-em="' + esc(t.id) + '"><td><b>' + esc(t.name) + '</b>' + (t.edited ? ' <span class="badge b-purple no-dot">Edited</span>' : t.own ? ' <span class="badge b-pink no-dot">Added</span>' : '') + (t.own ? '<small class="sx-sub">Sent when: ' + esc(t.when) + ' · by ' + esc(t.by) + '</small>' : '') + '</td><td>' + esc(t.to) + '</td><td class="small">' + esc(X.mail(t.id, t.r)[1]) + '</td><td><div class="sx-emb"><button type="button" class="btn btn-xs btn-ghost" data-em-pv>Preview</button><button type="button" class="btn btn-xs btn-soft" data-em-ed>Edit</button><button type="button" class="btn btn-xs btn-ghost sx-emx" data-em-del aria-label="Delete ' + esc(t.name) + '" title="Delete"><i class="ph-bold ph-trash"></i></button></div></td></tr>'; }).join('') + '</tbody></table></div>' : '<p class="muted small sx-pad">No emails here.</p>') + '</section>'; }).join('') +
      '<p class="sx-empty mt-16" id="em-none" hidden>No emails match your search.</p>' +
      (gone.length ? '<section class="card mt-16"><div class="card-head"><h2><i class="ph-duotone ph-trash"></i>Deleted emails</h2><span class="muted small">' + gone.length + '</span></div><p class="small muted">Social Tap doesn\'t send these. Restore one to switch it back on.</p><ul class="list mt-12">' + gone.map(function (t) { return '<li class="li"><div class="li-main"><b>' + esc(t.name) + '</b><small>' + esc(t.group) + ' · goes to: ' + esc(t.to) + '</small></div><button type="button" class="btn btn-xs btn-ghost" data-em-back="' + esc(t.id) + '">Restore</button></li>'; }).join('') + '</ul></section>' : '');
  };
  var emSub = function () { return emails().filter(emLive).length + ' emails Social Tap sends for sales and bookings. Preview one with sample data, change its wording, or add your own.'; };
  X.R['admin:sales-emails'] = function () {
    return head(null, { title: 'Email <span class="pk">templates</span>', sub: '<span id="em-sub">' + emSub() + '</span>', actions: '<button type="button" class="btn btn-primary" id="em-new"><i class="ph-bold ph-plus"></i>New template</button>' }) +
      '<div class="toolbar mt-16"><label class="search"><i class="ph-bold ph-magnifying-glass"></i><input type="search" id="em-q" placeholder="Search emails…" aria-label="Search email templates"></label></div><div id="em-list">' + emList() + '</div>';
  };
  X.AFTER['sales-emails'] = function () {
    var box = $('#em-list'), q = $('#em-q');
    var find = function () { var v = q.value.trim().toLowerCase(), n = 0; $$('[data-em]').forEach(function (tr) { tr.hidden = !!v && tr.textContent.toLowerCase().indexOf(v) < 0; if (!tr.hidden) n++; }); $$('[data-em-sec]').forEach(function (s) { s.hidden = !!v && !s.querySelector('[data-em]:not([hidden])'); }); $('#em-none').hidden = n > 0; };
    var paint = function () { X.save(); box.innerHTML = emList(); $('#em-sub').textContent = emSub(); find(); };
    var show = function (e, t, foot) { return X.open({ tag: 'Email preview', title: esc(e[1]), body: X.mailBox(e, t.r.buyer && t.to !== 'Seller' && t.to !== 'Creator' ? t.r.buyer : 'the ' + t.to.toLowerCase(), t.r, t.to), foot: foot }); };
    var opt = function (l, v) { return l.map(function (o) { return '<option' + (o === v ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join(''); };
    var form = function (t, draft) {   // t = the email being changed, or null for a new one; draft = text kept while previewing
      var c = draft || (t && (T.edit[t.id] || T.add.filter(function (x) { return x.id === t.id; })[0])), own = !t || t.own, r = t ? t.r : SAMPLE, was = t && !own ? X.mailDefault(t.id, r) : null;
      c = c || (t ? { name: t.name, subj: was.subj, body: was.body } : { name: '', subj: '', body: 'Hi {{first name}},\n\n', to: 'Buyer', group: 'Orders', when: WHEN[0] });
      var f = X.mailFields(r), keys = Object.keys(f).filter(function (k) { return f[k]; });
      var b = X.open({ tag: t ? 'Edit template' : 'New template', title: t ? esc(t.name) : 'Add an email', wide: true, body:
        '<div class="sx-form mt-12"><div class="field"><label for="em-n">Template name</label><input class="input" id="em-n" maxlength="70" value="' + esc(c.name) + '" placeholder="e.g. Thank you for your order"></div>' +
        (own ? '<div class="grid g-3 sx-em3"><div class="field"><label for="em-to">Goes to</label><select class="select" id="em-to">' + opt(TO, c.to) + '</select></div><div class="field"><label for="em-g">Section</label><select class="select" id="em-g">' + opt(TPL.map(function (g) { return g[0]; }), c.group) + '</select></div><div class="field"><label for="em-w">Send it when</label><select class="select" id="em-w">' + opt(WHEN, c.when) + '</select></div></div>' : '') +
        '<div class="field"><label for="em-s">Subject</label><input class="input" id="em-s" maxlength="120" value="' + esc(c.subj) + '" placeholder="What people see in their inbox"></div>' +
        '<div class="field"><label for="em-b">Message</label><textarea class="textarea" id="em-b" rows="9">' + esc(c.body) + '</textarea></div>' +
        '<div><p class="small muted">Tap a detail to add it where you\'re typing. Social Tap fills it in for each person.</p><div class="chips mt-8 sx-emf">' + keys.map(function (k) { return '<button type="button" class="chip" data-em-f="{{' + k + '}}">' + k + '</button>'; }).join('') + '<button type="button" class="chip" data-em-f="[Button: Open]">+ button</button></div><p class="small muted mt-8">Put **two stars** around words to make them bold.</p></div><p class="field-err" id="em-x" role="alert" hidden></p></div>',
        foot: (t && t.edited ? '<button type="button" class="btn btn-ghost" id="em-reset">Use original wording</button>' : '') + '<button type="button" class="btn btn-ghost" id="em-pv">Preview</button><button type="button" class="btn btn-primary" id="em-ok"><i class="ph-bold ph-check"></i>' + (t ? 'Save changes' : 'Add template') + '</button>' });
      var v = function (id) { var e = $('#' + id, b); return e ? e.value.trim() : ''; }, last = $('#em-b', b);
      var read = function () { var o = { name: v('em-n'), subj: v('em-s'), body: v('em-b') }; if (own) { o.to = v('em-to'); o.group = v('em-g'); o.when = v('em-w'); } return o; };
      ['em-s', 'em-b'].forEach(function (id) { $('#' + id, b).addEventListener('focus', function (e) { last = e.target; }); });
      $$('[data-em-f]', b).forEach(function (k) { k.addEventListener('click', function () { var s = last.selectionStart, add = k.dataset.emF; last.setRangeText(add, s, last.selectionEnd, 'end'); last.focus(); }); });
      $('#em-pv', b).addEventListener('click', function () { var o = read(), m = show(X.mailTry(o, r), t || { r: r, to: o.to }, '<button type="button" class="btn btn-primary" id="em-bk"><i class="ph-bold ph-arrow-left"></i>Back to editing</button>'); $('#em-bk', m).addEventListener('click', function () { form(t, o); }); });
      var rs = $('#em-reset', b); if (rs) rs.addEventListener('click', function () { delete T.edit[t.id]; alog('Restored the original wording of the email "' + t.name + '"'); X.closeAll(); paint(); X.toast('Original wording is back'); });
      $('#em-ok', b).addEventListener('click', function () {
        var o = read(), x = $('#em-x', b), bad = !o.name ? ['em-n', 'Give the template a name.'] : !o.subj ? ['em-s', 'Write a subject.'] : o.body.replace(/^hi \{\{first name\}\},?$/i, '').length < 5 ? ['em-b', 'Write the message.'] : emails().some(function (e) { return e.name.toLowerCase() === o.name.toLowerCase() && (!t || e.id !== t.id); }) ? ['em-n', 'There is already an email with this name.'] : null;
        if (bad) { x.hidden = false; x.textContent = bad[1]; $('#' + bad[0], b).focus(); return; }
        if (!t) { o.id = 'own-' + Date.now(); o.by = ADM.as === AME.role ? AME.s : ADM.name; T.add.push(o); }
        else if (t.own) Object.assign(T.add.filter(function (e) { return e.id === t.id; })[0], o);
        else if (o.name !== t.name || o.subj !== c.subj || o.body !== c.body.trim() || draft) T.edit[t.id] = o;
        alog((t ? 'Changed' : 'Added') + ' the email "' + o.name + '"'); X.closeAll(); paint(); X.toast(t ? 'Template saved' : 'Template added');
      });
    };
    $('#em-new').addEventListener('click', function () { form(null); });
    box.addEventListener('click', function (e) {
      var bk = e.target.closest('[data-em-back]');
      if (bk) { T.del = T.del.filter(function (k) { return k !== bk.dataset.emBack; }); X.TPL.del = T.del; alog('Restored a deleted email'); paint(); X.toast('Email restored'); return; }
      var b = e.target.closest('button'), tr = b && b.closest('[data-em]'); if (!tr) return;
      var t = emails().filter(function (x) { return x.id === tr.dataset.em; })[0];
      if (b.hasAttribute('data-em-pv')) show(X.mail(t.id, t.r), t, '<button type="button" class="btn btn-ghost" data-close>Close</button>');
      else if (b.hasAttribute('data-em-ed')) form(t);
      else {
        var m = X.open({ tag: 'Delete', title: 'Delete "' + esc(t.name) + '"?', body: '<p>Social Tap stops sending this email. You can restore it from "Deleted emails" at the bottom of this page.</p>', foot: '<button type="button" class="btn btn-ghost" data-close>Keep it</button><button type="button" class="btn btn-danger" id="em-dy"><i class="ph-bold ph-trash"></i>Delete</button>' });
        $('#em-dy', m).addEventListener('click', function () { T.del.push(t.id); alog('Deleted the email "' + t.name + '"'); X.closeAll(); paint(); X.toast('Email deleted'); });
      }
    });
    q.addEventListener('input', find);
  };

  // role check (admin "Viewing as"): pages outside the role show a lock card instead
  if (ADM.pages.length && ADM.pages.indexOf(page) < 0) {
    var bl = function () { return '<section class="card mt-16 sx-blocked"><i class="ph-duotone ph-lock-key"></i><h2>The ' + esc(ADM.name) + ' role can\'t open this page</h2><p>You\'re previewing the portal as ' + esc(ADM.name) + '. Switch "Viewing as" back to Super admin to see it.</p></section>'; };
    X.R['admin:' + page] = bl; X.AFTER[page] = null;
  }
  X.run();
})();
