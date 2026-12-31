/* Sales & Bookings · Phase 3a: creator dashboard (C1–C15).
   The logged-in creator is Sarah M.; Demo controls → "Logged in as" switches to Maya R. (owner of MAYA10) or Ben K.
   Creators only ever see their own records: masked order refs, no buyer names, contact details or addresses (C12, D8, E5). */
(function () {
  var X = window.SX, D = X.D, esc = X.esc, money = X.money, $ = X.$, $$ = X.$$, L = X.L, IMG = X.IMG;
  if (X.ROLE !== 'creator') return;
  var ST = X.ST; ST.cr = ST.cr || {}; var CR = ST.cr;
  ['codes', 'props', 'wd', 'disputes', 'picks', 'acts'].forEach(function (k) { CR[k] = CR[k] || []; });
  CR.gifts = CR.gifts || {}; CR.svc = CR.svc || {}; CR.pageSt = CR.pageSt || {}; CR.notif = CR.notif || { sale: 'instant', payout: 'instant', lead: 'daily', gift: 'instant' };
  var ME = X.me(), C = D.CREATORS[ME], first = C.name.split(' ')[0];
  var stat = function (ic, cls, l, v, f, h) { return '<' + (h ? 'a href="' + h + '"' : 'div') + ' class="stat"><div class="stat-ic ' + cls + '"><i class="ph-duotone ph-' + ic + '"></i></div><div><div class="stat-label">' + l + '</div><div class="stat-val">' + v + '</div>' + (f ? '<div class="stat-foot">' + f + '</div>' : '') + '</div></' + (h ? 'a' : 'div') + '>'; };
  var head = function (o) { o.noBiz = true; o.eyebrow = o.eyebrow || 'Sales & Bookings · ' + C.name; return X.head(o); };
  var save = function () { X.save(); };
  // connected demo (ST1): sales made through a tracking link (live) come first, newest first, so they're on page 1
  // the rest go newest first, by the day something last happened to them, not by the day of the visit (QA C-202, C-300)
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var dayOf = function (t) { return (String(t || '').match(/\d+ [A-Z][a-z]{2} \d{4}/) || [''])[0]; };
  var dayN = function (t) { var m = dayOf(t).split(' '); return m.length < 3 ? 0 : +m[2] * 10000 + (MON.indexOf(m[1]) + 1) * 100 + +m[0]; };
  function when(r) {
    if (r.stAt || r.live) return '20 Mar 2026';
    if (r.act) return r.act;
    if (r.delivered) return r.delivered;
    if (r.kind === 'order' || r.kind === 'enquiry' || r.kind === 'claim' || r.st === 'attended' || r.st === 'no-show') return dayOf(r.date);
    if (r.pd) return +String(r.pd).slice(6) + ' ' + MON[+String(r.pd).slice(4, 6) - 1] + ' ' + String(r.pd).slice(0, 4);
    return r.made || '12 Mar 2026';
  }
  // the visit or class itself, when it is on another day
  function visit(r) { var v = ['appointment', 'reservation', 'ticket'].indexOf(r.kind) > -1 && dayOf(r.date) && dayOf(r.date) !== when(r) ? r.date.replace(/ \d{4}/, '') : ''; return v ? (r.kind === 'ticket' ? 'Class: ' : 'Visit: ') + v : ''; }
  var what = function (r) { return (X.STL[r.st] || [r.st])[0]; };
  var mine = function () { var rs = X.all().filter(X.mine), live = rs.filter(function (r) { return r.live; }).reverse(); return live.concat(rs.filter(function (r) { return !r.live; }).map(function (r, i) { return [dayN(when(r)), i, r]; }).sort(function (a, b) { return b[0] - a[0] || a[1] - b[1]; }).map(function (a) { return a[2]; })); };
  // form errors: red under each field, all at once
  function errs(m, list) {
    var bad = null;
    list.forEach(function (x) { var f = $('#' + x[0], m), e = $('#' + x[0] + '-e', m); if (!f || !e) return; e.hidden = !x[1]; e.textContent = x[1] || ''; if (x[1]) { f.setAttribute('aria-invalid', 'true'); bad = bad || f; } else f.removeAttribute('aria-invalid'); });
    if (bad) bad.focus();
    return !bad;
  }
  var inp = function (id, label, v, more, hint) { return '<div class="field"><label for="' + id + '">' + label + '</label><input class="input" id="' + id + '" value="' + esc(v || '') + '" ' + (more || '') + ' aria-describedby="' + id + '-e">' + (hint ? '<span class="hint">' + hint + '</span>' : '') + '<span class="field-err" id="' + id + '-e" hidden></span></div>'; };
  var sel = function (id, label, opts, v) { return '<div class="field"><label for="' + id + '">' + label + '</label><select class="select" id="' + id + '">' + opts.map(function (o) { return '<option' + (o === v ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select><span class="field-err" id="' + id + '-e" hidden></span></div>'; };
  var BANK = ME === 'sarah' ? 'Monzo •••• 4821' : 'Monzo •••• 2290';
  var assists = function () { return X.all().filter(function (r) { return r.assist === ME; }); };
  var PERIOD = ((ST.ad || {}).rules || {}).period || '14';
  var hold = function () { var h = ((ST.ad || {}).holds || []).filter(function (x) { return x.c === ME; })[0]; return h ? (h.on ? h.why : null) : (ME === 'ben' ? 'Checking an unusual refund pattern' : null); };
  var holdBanner = function () { var h = hold(); return h ? '<div class="sx-banner sx-banner--warn mt-16" role="status"><i class="ph-duotone ph-lock-key"></i><div><b>Withdrawals are paused while we check something.</b> Reason: ' + esc(h) + '. Your sales still count. Think this is wrong? Reply to the email we sent, or contact support, and a reviewer will reply within 3 working days.</div></div>' : ''; };
  var codes = function () { return D.CODES.filter(function (c) { return c.creator === ME; }).map(function (c) { var o = CR.codes.filter(function (x) { return x.code === c.code; })[0]; return o ? Object.assign({}, c, o) : c; }).concat(CR.codes.filter(function (x) { return x.creator === ME && x.isNew; })); };
  var pages = function () { return Object.keys(D.PAGES).map(function (k) { return D.PAGES[k]; }).filter(function (p) { return p.creator === ME; }); };
  var place = function (r) { return r.ch || (r.code ? 'Code ' + r.code : 'Link'); };
  var CODE_ST = { Draft: '', 'Awaiting approval': 'b-amber', 'Awaiting store verification': 'b-amber', Live: 'b-green', Paused: 'b-red', Expired: '' };
  var cb = function (s) { return '<span class="badge ' + (CODE_ST[s] == null ? '' : CODE_ST[s]) + '">' + esc(s) + '</span>'; };
  function share(r) { return r.out === 'reversed' || r.out === 'n/a' ? 0 : r.comm; }
  // what to show instead of a bare £0.00, so an unearned or excluded row never looks broken (PM, 20 Mar)
  function val(r) {
    var v = Math.max(0, r.paid - (r.refund || 0));
    if (v > 0 && (r.pay === 'refunded' || r.pay === 'refund-requested')) return '<span class="sx-amt-note">' + money(v) + (r.pay === 'refunded' ? ' refunded' : ' being refunded') + '</span>';
    if (v > 0 && r.st === 'no-show') return '<span class="sx-amt-note">' + money(v) + ' deposit, not counted</span>';
    if (v > 0) return money(v);
    var t = r.pay === 'at-venue' ? 'Paid at the venue' : r.kind === 'enquiry' ? 'Quote' : (r.list || 0) === 0 ? 'Free' : r.pay === 'none' ? 'Not paid yet' : 'Refunded';
    return t.charAt(0) === '£' ? t : '<span class="sx-amt-note">' + t + '</span>';
  }
  function amt(r) {
    var v = share(r);
    if (v > 0) return money(v);
    var t = r.out === 'reversed' && r.comm > 0 ? 'Reversed' : r.st === 'no-show' ? 'No commission' : r.st === 'rejected' ? 'Not accepted'
      : r.comm > 0 ? 'Expected ' + money(r.comm) : 'No commission';
    var tip = r.out === 'reversed' ? 'Refunded or cancelled, so no commission' : r.st === 'no-show' ? 'The customer didn\'t attend' : r.comm > 0 ? 'Pending: earned once the ' + (r.kind === 'enquiry' ? 'lead is accepted' : r.kind === 'order' ? 'seller accepts' : 'customer attends') : 'Free or paid at the venue';
    return '<span class="sx-amt-note" title="' + esc(tip) + '">' + t + '</span>';
  }
  // creators see what happened to the sale as well as where the money is (QA C-200)
  function outc(r) {
    if (['no-show', 'cancelled', 'declined', 'timed-out', 'rejected'].indexOf(r.st) > -1) return X.stB(r);
    return X.outB(r) + '<small class="sx-what">' + esc(what(r)) + '</small>';
  }
  // what counts towards commission, for exports: nothing for refunds and no-shows
  var elig = function (r) { return r.st === 'no-show' ? 0 : Math.max(0, r.paid - X.given(r)); };
  // money we collect from the brand first: accepted leads and sales paid on the brand's own website (QA C-201)
  function brandOwes() {
    var ls = leads().filter(function (l) { return l[3] === 'Accepted'; }), b = bal();
    return { n: ls.length, fees: ls.reduce(function (a, l) { return a + l[5]; }, 0), sales: b.brand };
  }
  function why(r) {
    if (r.st === 'awaiting') return 'Waiting for the seller to accept. Commission starts once they do.';
    if (r.st === 'request') return 'Booking request. Commission is earned when the customer attends.';
    if (r.st === 'confirmed') return r.kind === 'ticket' ? 'Counts after the class on ' + esc(r.date.replace(/,.*/, '')) + '.' : 'Earned when the customer attends.';
    if (r.st === 'no-show') return 'Excluded: the customer didn\'t attend, so there\'s no commission (the deposit is the seller\'s).';
    if (r.st === 'cancelled') return 'Excluded: the booking was cancelled and the deposit refunded.';
    if (r.st === 'declined') return 'Excluded: the seller declined the order and the buyer got a full refund.';
    if (r.st === 'timed-out') return 'Excluded: the seller didn\'t accept within 24 hours, so the buyer was refunded.';
    if (r.pay === 'part-refunded') return 'Part refunded: commission recalculated on what the buyer kept.';
    if (r.out === 'awaiting-brand') return 'Paid on the brand\'s own website. We collect your commission from the brand first.';
    if (r.out === 'pending') return r.st === 'dispatched' || r.st === 'accepted' ? 'No delivery confirmed yet, so the ' + PERIOD + '-day clock hasn\'t started. With no proof of delivery after 30 days, it goes to manual review.' : 'In its ' + PERIOD + '-day period after ' + (r.kind === 'order' ? 'delivery' : 'the visit') + '.';
    if (r.out === 'available') return 'Cleared: you can withdraw this.';
    if (r.live && r.camp) return 'Came through your "' + esc(r.camp) + '" tracking link. Expected until it\'s complete.';
    return '';
  }
  function release(r) {
    if (r.out === 'available') return 'Available now';
    if (r.out !== 'pending') return '—';
    // same rule as the brand's Statements page: delivery (or the visit) + the payout period
    var M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var add = function (d, n) { var m = d.match(/(\d+) (\w+) (\d+)/); if (!m) return ''; var dt = new Date(+m[3], M.indexOf(m[2]), +m[1] + n); return dt.getDate() + ' ' + M[dt.getMonth()] + ' ' + dt.getFullYear(); };
    if (r.delivered) return add(r.delivered, +PERIOD);
    if (r.st === 'attended') return add(r.date.replace(/^\w+ /, '').replace(/,.*/, ''), +PERIOD);
    return 'Not started';
  }
  var bal = function () {
    var b = { pend: 0, avail: 0, hold: 0, rev: 0, brand: 0 };
    mine().forEach(function (r) { if (r.out === 'pending') b.pend += r.comm; else if (r.out === 'available') b.avail += r.comm; else if (r.out === 'on-hold') b.hold += r.comm; else if (r.out === 'reversed') b.rev += r.comm; else if (r.out === 'awaiting-brand') b.brand += r.comm; });
    var wd = CR.wd.filter(function (w) { return w.cr === ME; }).reduce(function (a, w) { return a + w.amount; }, 0);
    b.req = wd; b.avail = Math.max(0, Math.round((b.avail - wd) * 100) / 100); return b;
  };

  // ---------------------------------------------------------------- C1 · home
  X.R['creator:sales'] = function () {
    var b = bal(), rs = mine(), sales = rs.filter(X.isSale), rev = rs.filter(function (r) { return r.out === 'reversed'; }).length;
    if (hold()) { b.hold += b.avail; b.avail = 0; }
    return head({ title: 'Sales <span class="pk">&amp; bookings</span>', sub: 'What you\'ve earned from codes, links and pages that sold something. You only see your own sales, never the buyers\' details.', actions: '<a class="btn btn-primary" href="' + L('sales-codes', '?new=1') + '"><i class="ph-bold ph-plus"></i>Create a code</a>' }) + holdBanner() +
      '<div class="grid g-4 mt-16">' + stat('hourglass-medium', 'amber', 'Pending', money(b.pend), 'Waiting for delivery or the visit', L('sales-earnings')) + stat('wallet', 'green', 'Available', money(b.avail), 'Ready to withdraw', L('sales-earnings')) + stat('lock-key', 'red', 'On hold', money(b.hold), 'Being checked', L('sales-earnings')) + stat('arrow-u-up-left', '', 'Commission reversed', money(b.rev), !rev ? 'No refunds or cancellations' : rev + (rev === 1 ? ' refund or cancellation' : ' refunds or cancellations') + (b.rev ? '' : ', no commission lost'), L('sales-transactions')) + '</div>' +
      '<div class="grid g-main mt-16"><section class="card"><div class="card-head"><h2><i class="ph-duotone ph-receipt"></i>Latest sales</h2><a class="link" href="' + L('sales-transactions') + '">All transactions</a></div>' +
      (rs.length ? '<ul class="list" data-paginate="5" data-noun="sales" data-pg-compact>' + rs.map(function (r) { return '<li class="li"><div class="li-ic"><i class="ph-duotone ph-' + (r.kind === 'order' ? 'package' : r.kind === 'ticket' ? 'ticket' : 'calendar-check') + '"></i></div><div class="li-main"><b>' + esc(X.mask(r.id)) + ' · ' + esc(r.item) + '</b><small>' + esc(place(r)) + ' · ' + esc(what(r)) + ', ' + when(r) + '</small>' + (visit(r) ? '<small>' + esc(visit(r)) + '</small>' : '') + '</div><span class="num">' + amt(r) + '</span></li>'; }).join('') + '</ul>' : X.empty('receipt', 'No sales yet. Share your code to get started.')) + '</section>' +
      '<div class="stack"><section class="card card-soft"><div class="card-head"><h3><i class="ph-duotone ph-chart-line-up"></i>This month</h3></div>' + X.kv([['Paid sales', String(sales.length)], ['Codes live', String(codes().filter(function (c) { return c.st === 'Live'; }).length)], ['Pages live', String(pages().filter(function (p) { return p.status === 'Live'; }).length)], ['Payout period', '14 days after delivery or the visit']]) + '</section>' +
      '<section class="card"><div class="card-head"><h3><i class="ph-duotone ph-compass"></i>Shortcuts</h3></div><div class="sx-actgrid"><a class="btn btn-ghost" href="' + L('sales-services') + '">My services</a><a class="btn btn-ghost" href="' + L('sales-sharing') + '">Sharing pack</a><a class="btn btn-ghost" href="' + L('sales-earnings') + '">Withdraw</a><a class="btn btn-ghost" href="' + L('sales-leads') + '">Leads</a></div></section></div></div>';
  };

  // ---------------------------------------------------------------- C2 · services
  var SVC = [
    ['code', 'tag', 'Personal code', 'Commission on each sale', '10% commission', 'Live within 1 working day'],
    ['link', 'link', 'Tracked link', 'Commission within the 7-day link window', '10% commission', 'Instant'],
    ['page', 'browser', 'Shoppable page', 'Your video and picks on one page', '10% commission', '3 days'],
    ['package', 'package', 'Campaign package', 'Fixed fee, commission, or both', '£150 per post + 5% commission', '5 days'],
    ['qr', 'qr-code', 'In-store QR', 'Counted when staff confirm at the till', '£2 per verified redemption', '2 days'],
    ['bookings', 'calendar-check', 'Bookings', 'Commission when the customer attends', '10% of attended bookings', 'Instant'],
    ['enquiries', 'chat-circle-text', 'Enquiries', 'Fee per lead the seller accepts', '£12 per qualified lead', 'Instant'],
    ['picks', 'heart', 'My picks shop', 'Collections from several brands', '10% commission', 'Instant'],
    ['bundles', 'stack', 'Bundles', 'Brand-approved bundles on your page', '10% commission', '3 days'],
    ['gifting', 'gift', 'Product gifting', 'Free product in return for content', 'Product only', '7 days'],
    ['repeat', 'arrows-clockwise', 'Repeat rewards', 'Earn on subscription renewals', '5% for 6 months, capped', 'Instant']
  ];
  // price and delivery are picked or typed as numbers, so a brand never sees something that isn't a price (QA C-296)
  var KINDS = ['Fixed fee per post', 'Commission only', 'Fixed fee + commission'];
  var TIMES = ['Instant', 'Live within 1 working day', '2 days', '3 days', '5 days', '7 days', '10 days', '14 days', '21 days', '28 days'];
  var PR = {   // p = percent, f = fee in pounds: [words after the number]
    code: { p: '% commission' }, link: { p: '% commission' }, page: { p: '% commission' }, picks: { p: '% commission' }, bundles: { p: '% commission' },
    bookings: { p: '% of attended bookings' }, repeat: { p: '% for 6 months, capped' }, qr: { f: ' per verified redemption' }, enquiries: { f: ' per qualified lead' }, package: { mix: 1 }, gifting: { fix: 'Product only' }
  };
  var NUM = '\\d+(?:\\.\\d{1,2})?', rx = function (t) { return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); };
  // "£150 per post + 5% commission" -> { fee: 150, pct: 5, kind }; null when it isn't a price of this service
  function readPrice(k, t) {
    var q = PR[k], m; t = String(t || '');
    if (q.fix) return t === q.fix ? {} : null;
    if (q.p) return (m = t.match(new RegExp('^(' + NUM + ')' + rx(q.p) + '$'))) ? { pct: m[1] } : null;
    if (q.f) return (m = t.match(new RegExp('^£(' + NUM + ')' + rx(q.f) + '$'))) ? { fee: m[1] } : null;
    if ((m = t.match(new RegExp('^£(' + NUM + ') per post \\+ (' + NUM + ')% commission$')))) return { fee: m[1], pct: m[2], kind: KINDS[2] };
    if ((m = t.match(new RegExp('^£(' + NUM + ') per post$')))) return { fee: m[1], kind: KINDS[0] };
    return (m = t.match(new RegExp('^(' + NUM + ')% commission$'))) ? { pct: m[1], kind: KINDS[1] } : null;
  }
  var svcPrice = function (s) { var p = (CR.svc[s[0]] || {}).price; return readPrice(s[0], p) ? p : s[4]; };
  var svcTime = function (s) { var t = (CR.svc[s[0]] || {}).time; return TIMES.indexOf(t) > -1 ? t : s[5]; };
  X.R['creator:sales-services'] = function () {
    return X.subnav('cr-sell') + head({ title: 'My <span class="pk">services</span>', sub: 'What brands can book you for. Brands see these on your profile, with your prices, example work and delivery times.' }) +
      '<div class="grid g-3 mt-16">' + SVC.map(function (s) { var o = CR.svc[s[0]] || {}, on = o.on !== false; return '<section class="card sx-svc"><div class="card-head"><h3><i class="ph-duotone ph-' + s[1] + '"></i>' + s[2] + '</h3><label class="toggle" title="Offer this"><input type="checkbox" data-svc="' + s[0] + '"' + (on ? ' checked' : '') + ' aria-label="Offer ' + esc(s[2]) + '"><span></span></label></div><p class="small muted">' + s[3] + '</p>' + X.kv([['Price', esc(svcPrice(s))], ['Delivery time', esc(svcTime(s))], ['Example work', '<a class="link" href="' + L('sales-example', '?s=' + s[0]) + '">' + (EX[s[0]] || []).length + ' example' + ((EX[s[0]] || []).length === 1 ? '' : 's') + '</a>']]) + '<button type="button" class="btn btn-sm btn-ghost mt-12" data-svc-edit="' + s[0] + '"><i class="ph-bold ph-pencil-simple"></i>Edit</button></section>'; }).join('') + '</div>';
  };
  X.AFTER['sales-services'] = function () {
    $$('[data-svc]').forEach(function (i) { i.addEventListener('change', function () { var k = i.dataset.svc; CR.svc[k] = Object.assign(CR.svc[k] || {}, { on: i.checked }); save(); X.toast(i.checked ? 'Now shown on your profile' : 'Hidden from your profile'); }); });
    $$('[data-svc-edit]').forEach(function (b) { b.addEventListener('click', function () {
      var s = SVC.filter(function (x) { return x[0] === b.dataset.svcEdit; })[0], k = s[0], q = PR[k], v = readPrice(k, svcPrice(s));
      var fee = function (after) { return inp('sv-f', 'Your fee (£)' + (after ? '<span class="sx-lb"> ' + after + '</span>' : ''), v.fee || (k === 'package' ? '150' : ''), 'inputmode="decimal" autocomplete="off"'); }, pct = function (after) { return inp('sv-c', 'Commission (%)' + (after ? '<span class="sx-lb"> ' + after + '</span>' : ''), v.pct || (k === 'package' ? '5' : ''), 'inputmode="decimal" autocomplete="off"'); };
      var m = X.open({ tag: 'My services', title: 'Edit ' + esc(s[2].toLowerCase().replace(/qr$/, 'QR')), body: '<div class="sx-form">' + (q.mix ? sel('sv-k', 'How you\'re paid', KINDS, v.kind) + '<div id="sv-fw">' + fee('per post') + '</div><div id="sv-cw">' + pct() + '</div>' : q.p ? pct(k === 'bookings' ? 'of attended bookings' : k === 'repeat' ? 'for 6 months, capped' : '') : q.f ? fee(q.f.trim()) : '<div class="field"><label>Price</label><p class="small">Product only. The free product is the payment.</p></div>') + sel('sv-t', 'Delivery time', TIMES, svcTime(s)) + '</div>', foot: '<button type="button" class="btn btn-ghost" data-close>Cancel</button><button type="button" class="btn btn-primary" id="sv-go">Save</button>' });
      var has = function () { var kd = q.mix ? $('#sv-k', m).value : ''; return { fee: q.f || (q.mix && kd !== KINDS[1]), pct: q.p || (q.mix && kd !== KINDS[0]) }; };
      var show = function () { if (!q.mix) return; var h = has(); $('#sv-fw', m).hidden = !h.fee; $('#sv-cw', m).hidden = !h.pct; };
      show(); if (q.mix) $('#sv-k', m).addEventListener('change', show);
      $('#sv-go', m).addEventListener('click', function () {
        var h = has(), num = function (id, max, msg) { var t = $('#' + id, m).value.trim().replace(/^£|%$/g, ''); return new RegExp('^' + NUM + '$').test(t) && +t > 0 && +t <= max ? '' : msg; };
        if (!errs(m, [['sv-f', h.fee ? num('sv-f', 10000, 'Enter an amount in pounds, from 0.01 to 10,000. Numbers only, like 150.') : ''], ['sv-c', h.pct ? num('sv-c', 50, 'Enter a percentage from 1 to 50. Numbers only, like 10.') : '']])) return;
        var g = function (id) { return String(+$('#' + id, m).value.trim().replace(/^£|%$/g, '')); }, gf = function () { var n = +g('sv-f'); return '£' + (n % 1 ? n.toFixed(2) : n); };
        var p = q.fix || (q.p ? g('sv-c') + q.p : q.f ? gf() + q.f : (h.fee ? gf() + ' per post' : '') + (h.fee && h.pct ? ' + ' : '') + (h.pct ? g('sv-c') + '% commission' : ''));
        CR.svc[k] = Object.assign(CR.svc[k] || {}, { price: p, time: $('#sv-t', m).value }); save(); X.close(); X.toast('Saved. Brands see the new terms on your profile.'); setTimeout(function () { location.reload(); }, 500);
      });
    }); });
  };

  // ---------------------------------------------------------------- C3 · propose to a brand
  // the example proposal behind HALO-VIP (Sarah M.) and SPRING-DRAFT (the others)
  function seedProp() {
    var sa = ME === 'sarah', p = { id: 'PR-' + ME + '-1', biz: sa ? 'halo' : 'spring', kind: 'Code', code: sa ? 'HALO-VIP' : 'SPRING-DRAFT', items: sa ? 'Cut & colour, Balayage' : 'Linen dress, Raincoat', disc: '£10 off', comm: '10%', pay: '14 days after the visit', ful: 'Seller fulfils', st: 'Brand changed the terms', ver: 2, at: '18 Mar 2026', chg: 'Discount limit changed from 15% to £10 off.' };
    var dec = ST.props || {}, d = dec[p.id] || (sa ? dec['PR-32'] : ''), did = dec[p.id] ? p.id : 'PR-32', o = CR.props.filter(function (x) { return x.id === p.id && x.upd; })[0];
    if (o) { Object.assign(p, o, { at: '18 Mar 2026' }); if (!p.chg) p.chg = 'You accepted them on 20 Mar 2026.'; }
    if (d === 'approved') Object.assign(p, { st: 'Approved by the brand', chg: '' });
    if (d === 'changes') Object.assign(p, { st: 'Brand asked for changes', chg: (ST.propMsg || {})[did] || '' });
    return p;
  }
  // My codes says the same as this list: a code whose terms the brand changed waits for the creator (QA C-193)
  function termsWait(c) { var p = seedProp(); return p.code === c.code && c.creator === ME && p.st === 'Brand changed the terms' && !CR.codes.some(function (x) { return x.code === c.code; }); }
  X.R['creator:sales-propose'] = function () {
    var dec = ST.props || {};
    var list = [seedProp()].concat(CR.props.filter(function (p) { return p.cr === ME; }).map(function (p) { if (dec[p.id] === 'approved') p = Object.assign({}, p, { st: 'Approved by the brand' }); if (dec[p.id] === 'changes') p = Object.assign({}, p, { st: 'Brand asked for changes', chg: (ST.propMsg || {})[p.id] || '' }); return p; }));
    return X.subnav('cr-sell') + head({ title: 'Propose to a <span class="pk">brand</span>', sub: 'Suggest a code, page or package. The brand picks the products, discount limits, commission, payment terms and who fulfils. You both accept the same dated version of the terms.' }) +
      '<div class="grid g-main mt-16"><section class="card"><div class="card-head"><h2><i class="ph-duotone ph-paper-plane-tilt"></i>New proposal</h2></div><div class="sx-form">' +
      '<div class="grid g-2"><div class="field"><label for="pp-b">Brand</label><select class="select" id="pp-b">' + Object.keys(D.BIZ).map(function (k) { return '<option value="' + k + '">' + esc(D.BIZ[k].name) + '</option>'; }).join('') + '</select></div><div class="field"><label for="pp-k">What you\'re proposing</label><select class="select" id="pp-k"><option>Code</option><option>Page</option><option>Package</option></select></div></div>' +
      '<div class="field"><label for="pp-i">Products or services</label><input class="input" id="pp-i" placeholder="e.g. Linen dress, Raincoat"><span class="field-err" id="pp-ie" hidden></span></div>' +
      '<div class="grid g-2"><div class="field"><label for="pp-d">Discount for buyers</label><select class="select" id="pp-d"><option>10% off</option><option>15% off</option><option>£5 off</option><option>No discount</option></select></div><div class="field"><label for="pp-c">Your commission</label><select class="select" id="pp-c"><option>10%</option><option>15%</option><option>£150 per post + 5%</option></select></div></div>' +
      '<div class="field"><label for="pp-n">Note to the brand</label><textarea class="textarea" id="pp-n" rows="2" placeholder="Why your audience would buy this"></textarea></div><button type="button" class="btn btn-primary" id="pp-go"><i class="ph-bold ph-paper-plane-tilt"></i>Send proposal</button></div></section>' +
      '<section class="card"><div class="card-head"><h2><i class="ph-duotone ph-handshake"></i>Your proposals</h2></div><ul class="list" data-paginate="5" data-noun="proposals" data-pg-compact>' + list.map(function (p) {
        return '<li class="li sx-prop"><div class="li-main"><b>' + esc(p.kind) + (p.code ? ' ' + esc(p.code) : '') + ' · ' + esc(D.BIZ[p.biz].name) + '</b><small>' + esc(p.items) + ' · ' + esc(p.disc) + ' · ' + esc(p.comm) + '</small><small>Terms v' + p.ver + ', dated ' + esc(p.at) + (p.chg ? ' · ' + esc(p.chg) : '') + '</small></div><span class="badge ' + (/accepted|Approved/.test(p.st) ? 'b-green' : /changed|changes/.test(p.st) ? 'b-amber' : 'b-blue') + '">' + esc(p.st) + '</span>' + (/changed/.test(p.st) ? '<button type="button" class="btn btn-xs btn-primary" data-pp-accept="' + esc(p.id) + '">Review terms</button>' : '') + '</li>';
      }).join('') + '</ul></section></div>';
  };
  X.AFTER['sales-propose'] = function () {
    $('#pp-go').addEventListener('click', function () {
      var i = $('#pp-i'), e = $('#pp-ie'); if (i.value.trim().length < 3) { e.hidden = false; e.textContent = 'Name at least one product or service.'; i.setAttribute('aria-invalid', 'true'); i.focus(); return; }
      CR.props.unshift({ id: 'PR-' + Date.now() % 100000, cr: ME, biz: $('#pp-b').value, kind: $('#pp-k').value, items: i.value.trim(), disc: $('#pp-d').value, comm: $('#pp-c').value, st: 'Sent to the brand', ver: 1, at: '20 Mar 2026', note: $('#pp-n').value.trim() });
      save(); X.log('proposal', C.name + ' sent a proposal to ' + D.BIZ[$('#pp-b').value].name + '.', '', C.name); X.toast('Proposal sent. The brand has 7 days to reply.'); setTimeout(function () { location.reload(); }, 500);
    });
    $$('[data-pp-accept]').forEach(function (b) { b.addEventListener('click', function () {
      var id = b.dataset.ppAccept;
      var m = X.open({ tag: 'Terms v2', title: 'The brand changed the terms', wide: true, body: '<ul class="sx-chg"><li><span>Discount for buyers</span><b><s>15% off</s> → £10 off</b></li><li><span>Your commission</span><b>10% (unchanged)</b></li><li><span>Payment terms</span><b>14 days after the visit</b></li><li><span>Fulfilment</span><b>The seller fulfils</b></li></ul><p class="small muted mt-12">Once you accept, both of you have agreed to terms v2, dated 18 Mar 2026. Earlier versions stay in the history.</p>', foot: '<button type="button" class="btn btn-ghost" data-close>Not now</button><button type="button" class="btn btn-primary" id="pp-ok">Accept terms v2</button>' });
      $('#pp-ok', m).addEventListener('click', function () { CR.props.push({ id: id, upd: true, st: 'Both accepted terms v2', at: '18 Mar 2026', chg: '' }); save(); X.close(); X.toast('Accepted. Social Tap checks the code next.'); setTimeout(function () { location.replace(L('sales-propose')); }, 500); });
    }); });
    var rv = $('[data-pp-accept]'); if (rv && X.Q.get('review') === '1') setTimeout(function () { rv.click(); }, 80);
  };

  // ---------------------------------------------------------------- C4 · codes (+ create)
  X.R['creator:sales-codes'] = function () {
    var cs = codes();
    return X.subnav('cr-sell') + head({ title: 'My <span class="pk">codes</span>', sub: 'Codes the brand has approved, and ones waiting. You can only share a code once a test checkout has worked.', actions: '<button type="button" class="btn btn-primary" id="cc-new"><i class="ph-bold ph-plus"></i>Create a code</button>' }) +
      '<section class="card card-pad-0 mt-16"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Code</th><th>Brand · campaign</th><th>Offer</th><th>Status</th><th>Uses</th><th>Your earnings</th><th></th></tr></thead><tbody data-paginate="8" data-noun="codes">' +
      cs.map(function (c) { return '<tr><td><code>' + esc(c.code) + '</code></td><td>' + esc(D.BIZ[c.biz].name) + '<small class="muted"> · ' + esc(c.camp) + '</small>' + (c.also ? '<small class="sx-what">Also ' + esc(D.BIZ[c.also.biz].name) + ' · ' + esc(c.also.camp) + '</small>' : '') + '</td><td>' + esc(c.off) + '</td><td>' + (termsWait(c) ? '<span class="badge b-amber">Brand changed the terms</span>' : cb(c.st)) + (c.err ? '<small class="sx-err-t">' + esc(c.err) + '</small>' : '') + (c.st === 'Draft' && c.back ? '<small class="sx-err-t">Sent back: ' + esc(c.back) + '</small>' : '') + '</td><td class="num">' + c.uses + '</td><td class="num">' + money(c.comm) + '</td><td>' + (c.st === 'Awaiting store verification' ? '<button type="button" class="btn btn-xs btn-primary" data-cc-test="' + esc(c.code) + '">' + (c.err ? 'Retry' : 'Run test checkout') + '</button>' : termsWait(c) ? '<a class="btn btn-xs btn-primary" href="' + L('sales-propose', '?review=1') + '">Review terms</a>' : c.st === 'Awaiting approval' ? '<span class="small muted">With Social Tap</span>' : c.st === 'Draft' && c.back ? '<button type="button" class="btn btn-xs btn-primary" data-cc-re="' + esc(c.code) + '">Send again</button>' : '<a class="btn btn-xs btn-ghost" href="' + L('sales-code', '?c=' + encodeURIComponent(c.code)) + '">Open</a>') + '</td></tr>'; }).join('') + '</tbody></table></div></section>' +
      '<p class="note mt-12"><i class="ph-duotone ph-info"></i>Draft → Awaiting approval → Awaiting store verification → Live. Expired codes stop new sales but keep their history.</p>';
  };
  X.AFTER['sales-codes'] = function () {
    var upd = function (code, o) { var x = CR.codes.filter(function (c) { return c.code === code; })[0]; if (x) Object.assign(x, o); else CR.codes.push(Object.assign({ code: code }, o)); save(); };
    var form = function () {
      var m = X.open({ tag: 'Create a code', title: 'Create a <span class="pk">code</span>', wide: true, body: '<div class="sx-form"><div class="grid g-2"><div class="field"><label for="cc-b">Brand</label><select class="select" id="cc-b">' + Object.keys(D.BIZ).map(function (k) { return '<option value="' + k + '">' + esc(D.BIZ[k].name) + '</option>'; }).join('') + '</select></div><div class="field"><label for="cc-c">Campaign</label><select class="select" id="cc-c"></select></div></div>' +
        '<div class="grid g-2"><div class="field"><label for="cc-code">Preferred code</label><input class="input" id="cc-code" onfocus="this.select();this._sel=1" onmouseup="if(this._sel){this._sel=0;return false}" value="' + esc(first.toUpperCase()) + '" autocomplete="off" spellcheck="false"><span class="hint">4–15 letters, numbers or dashes, like SARAH-VIP.</span><span class="field-err" id="cc-e" hidden></span></div><div class="field"><label for="cc-d">Proposed discount</label><select class="select" id="cc-d"><option value="10">10% off</option><option value="15">15% off</option><option value="5">5% off</option></select></div></div>' +
        '<h3 class="sx-h3">Preview on a £100 item</h3><div id="cc-pv"></div></div>', foot: '<button type="button" class="btn btn-ghost" data-close>Cancel</button><button type="button" class="btn btn-primary" id="cc-go">Send to the brand</button>' });
      var pv = function () { var d = +$('#cc-d', m).value, paid = 100 - d, mine_ = paid * 0.1, fee = paid * 0.05; $('#cc-pv', m).innerHTML = '<div class="sx-money"><div><span>Buyer pays</span><span>' + money(paid) + '</span></div><div><span>You earn (10%)</span><span>' + money(mine_) + '</span></div><div><span>Social Tap fee (5%)</span><span>' + money(fee) + '</span></div><div><span><b>Seller receives</b></span><span><b>' + money(paid - mine_ - fee) + '</b></span></div></div>'; };
      pv(); $('#cc-d', m).addEventListener('change', pv);
      // only that brand's own campaigns, and a code name to match until the creator types their own (QA C-195)
      var CAMPS = { spring: ['Spring Edit'], halo: ['Halo spring slots'], grind: ['Weekend brunch', 'Barista class', 'Office catering'] }, WORD = { spring: 'SPRING', halo: 'HAIR', grind: 'CAFE' }, own = false;
      var byBrand = function () { var k = $('#cc-b', m).value; $('#cc-c', m).innerHTML = CAMPS[k].map(function (c) { return '<option>' + esc(c) + '</option>'; }).join(''); if (!own) $('#cc-code', m).value = first.toUpperCase() + WORD[k]; };
      byBrand(); $('#cc-b', m).addEventListener('change', byBrand); $('#cc-code', m).addEventListener('input', function () { own = true; });
      $('#cc-go', m).addEventListener('click', function () {
        var f = $('#cc-code', m), v = f.value.trim().toUpperCase(), e = $('#cc-e', m), taken = D.CODES.concat(CR.codes).some(function (c) { return c.code === v; });
        var msg = !/^[A-Z0-9-]{4,15}$/.test(v) || !/^[A-Z0-9]+(-[A-Z0-9]+)*$/.test(v) ? 'Use 4–15 letters, numbers or dashes. Start and end with a letter or number.' : taken ? v + ' is already taken. Try another.' : '';
        if (msg) { e.hidden = false; e.textContent = msg; f.setAttribute('aria-invalid', 'true'); f.focus(); return; }
        CR.codes.push({ code: v, n: 1, creator: ME, isNew: true, biz: $('#cc-b', m).value, camp: $('#cc-c', m).value, off: $('#cc-d', m).value + '% off', st: 'Awaiting approval', uses: 0, comm: 0 });
        save(); X.close(); X.toast(v + ' sent to the brand for approval.'); setTimeout(function () { location.replace(L('sales-codes')); }, 500);
      });
    };
    $('#cc-new').addEventListener('click', form); if (X.Q.get('new') === '1') setTimeout(form, 80);
    $$('[data-cc-re]').forEach(function (b) { b.addEventListener('click', function () { var cc = CR.codes.filter(function (x) { return x.code === b.dataset.ccRe; })[0]; upd(b.dataset.ccRe, { st: 'Awaiting approval', back: '', n: ((cc && cc.n) || 1) + 1 }); X.toast(b.dataset.ccRe + ' sent again for approval.'); setTimeout(function () { location.reload(); }, 500); }); });
    $$('[data-cc-ok]').forEach(function (b) { b.addEventListener('click', function () { var c = b.dataset.ccOk; upd(c, { st: 'Awaiting store verification' }); X.log('code', c + ' approved by the brand.', '', 'Brand'); X.open({ tag: 'Approved', title: c + ' approved', body: '<p>Next we check the code works at the store with a test checkout. Sharing switches on after it passes.</p><p class="mt-12">' + X.mailLink('code-approved', { id: c, code: c, first: first, bizName: 'The brand' }) + '</p>', foot: '<button type="button" class="btn btn-primary" data-close>OK</button>' }); X.watchReload && X.watchReload(); setTimeout(function () { location.reload(); }, 2500); }); });
    $$('[data-cc-test]').forEach(function (b) { b.addEventListener('click', function () {
      var c = b.dataset.ccTest;
      if (ST.demo.disc) { upd(c, { err: 'Test failed: the store is disconnected. Ask the brand to reconnect, then retry.' }); X.toast('Test failed. Retry once the store is back.'); setTimeout(function () { location.reload(); }, 600); return; }
      upd(c, { st: 'Live', err: '' }); X.toast('Test checkout passed. ' + c + ' is live and ready to share.'); setTimeout(function () { location.reload(); }, 600);
    }); });
  };

  // ---------------------------------------------------------------- C5 · code detail
  X.R['creator:sales-code'] = function () {
    var c = codes().filter(function (x) { return x.code === (X.Q.get('c') || '').toUpperCase(); })[0] || codes()[0];
    if (!c || (X.Q.get('c') && c.code !== X.Q.get('c').toUpperCase())) return head({ title: 'Code not <span class="pk">available</span>' }) + '<section class="card mt-16 sx-blocked"><i class="ph-duotone ph-lock-key"></i><h2>This code isn\'t one of yours</h2><p>You can only see codes, sales and pages that belong to you. Other creators\' results are private.</p><div class="row mt-12"><a class="btn btn-primary" href="' + L('sales-codes') + '">My codes</a></div></section>';
    var rs = mine().filter(function (r) { return r.code === c.code; }), clicks = { MAYA10: 412, SARAH10: 530, BEN10: 388, GRIND5: 0, WINTER20: 1210 }[c.code] || 0;
    return head({ crumbs: '<a href="' + L('sales-codes') + '"><i class="ph-bold ph-arrow-left"></i>My codes</a><span>/</span><span>' + esc(c.code) + '</span>', title: 'Code <span class="pk">' + esc(c.code) + '</span>', sub: esc(D.BIZ[c.biz].name) + ' · ' + esc(c.camp) + ' · ' + esc(c.off) + ' · ' + cb(c.st) }) +
      (c.st === 'Expired' ? '<div class="sx-banner sx-banner--info mt-16"><i class="ph-duotone ph-clock-countdown"></i><div><b>This campaign has ended.</b> The code no longer gives new discounts, but its history and earnings stay here.</div></div>' : '') +
      '<div class="grid g-4 mt-16">' + stat('cursor-click', '', 'Clicks', clicks, 'Unique, last 30 days') + stat('shopping-bag', 'blue', 'Orders and bookings', c.uses, c.refunded ? c.refunded + ' refunded' : 'None refunded') + stat('currency-gbp', 'green', 'Net sales', money(c.net), 'After discounts and refunds') + stat('hand-coins', 'purple', 'Your earnings', money(c.comm), c.waiting ? 'Includes ' + money(c.waiting) + ' waiting for the seller to accept' : 'Pending, available and with the brand') + '</div>' +
      '<section class="card card-pad-0 mt-16"><div class="card-head sx-pad"><h2><i class="ph-duotone ph-receipt"></i>Sales with this code</h2></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Order</th><th>Item</th><th>Placement</th><th>Eligible value</th><th>Commission</th><th>Status</th></tr></thead><tbody data-paginate="8" data-noun="sales">' +
      (rs.length ? rs.map(function (r) { return '<tr><td><code>' + esc(X.mask(r.id)) + '</code></td><td>' + esc(r.item) + '</td><td>' + esc(place(r)) + '</td><td class="num">' + val(r) + '</td><td class="num">' + amt(r) + '</td><td>' + outc(r) + '</td></tr>'; }).join('') : '<tr><td colspan="6" class="muted">No sales in this demo for this code.</td></tr>') + '</tbody></table></div></section>' + X.kv([['Limits', esc(c.limit || '—')], ['Dates', esc(c.dates || '—')]].concat(c.also ? [['Also works at', esc(D.BIZ[c.also.biz].name + ' · ' + c.also.camp + ' · ' + c.also.off + ', ' + c.also.why)]] : []));
  };

  // ---------------------------------------------------------------- C6 · pages + editor
  var BLOCKS = [['video', 'Cover video', 'From your approved content'], ['note', 'Why I love it', 'Your words, up to 300 characters'], ['products', 'Products', 'Prices and stock come from the brand'], ['terms', 'Offer terms', 'Set by the brand'], ['disclosure', '#ad disclosure', 'Always shown'], ['faq', 'Questions', 'From the brand\'s FAQ']];
  // what each brand's page shows in the preview: cover, products, the creator's own words and the brand's answers (QA C-184, C-185)
  var PG = {
    spring: { cover: 'cr-outfit.webp', items: ['P-01', 'P-02', 'P-03'], note: 'I wear this on repeat. Light, easy to style and it washes well.', faq: [['Can I use the code twice?', 'No. One use for each customer.'], ['Who sends my order?', 'Spring Edit packs and sends it.']] },
    halo: { cover: 'hp2-blonde.jpg', items: ['S-01', 'S-02', 'S-03'], note: 'My go-to salon in Manchester. They listen first, and my colour still looks fresh weeks later.', faq: [['Can I move my booking?', 'Yes, free of charge up to 48 hours before.'], ['What do I pay now?', 'Only the deposit. You pay the rest at the salon.']] },
    grind: { cover: 'cr-brunch.webp', items: ['R-01', 'V-01', 'Q-01'], note: 'My favourite brunch spot in the Northern Quarter. Great coffee and a relaxed room.', faq: [['Do I pay when I book a table?', 'No. You pay at the café.'], ['Is the pastry really free?', 'Yes, one with any coffee, once per visit.']] }
  };
  var noteOf = function (p, s) { return s.note || PG[p.biz].note; };
  function pagePv(p, on, note) {
    var g = PG[p.biz], has = function (k) { return on.indexOf(k) > -1; }, c = D.CODES.filter(function (x) { return x.creator === p.creator && x.biz === p.biz && (x.st === 'Live' || x.st === 'Awaiting store verification'); })[0];
    return (has('video') ? '<div class="sx-lpvid sx-pvvid" style="background-image:linear-gradient(rgba(14,14,18,.35),rgba(14,14,18,.35)),url(' + IMG + g.cover + ')"><i class="ph-fill ph-play-circle"></i>Cover video</div>' : '') +
      (has('note') && note ? '<p class="small sx-pvnote">' + esc(note) + '</p>' : '') +
      '<div class="sx-lpcards">' + g.items.map(function (id) { var x = D.item(id), pr = D.PAGE_ITEMS[p.id] ? D.pagePrice(p.id, id) : x.price; return '<div><img src="' + IMG + (x.img === 'goal-sales.jpg' ? 'cr-handbag.webp' : x.img) + '" alt=""><b>' + esc(x.name.replace(/ \(.*\)$/, '')) + '</b><small>' + (pr ? money(pr).replace('.00', '') : x.type === 'voucher' ? 'Free' : x.type === 'enquiry' ? 'Get a quote' : esc(x.stock)) + '</small></div>'; }).join('') + '</div>' +
      (has('terms') && c ? '<p class="small muted sx-pvterms">' + esc(c.off) + ' with <b>' + esc(c.code) + '</b>. ' + esc(c.limit) + '. ' + esc(c.dates) + '.</p>' : '') +
      (has('faq') ? '<div class="sx-pvfaq"><b>Questions</b>' + g.faq.map(function (f) { return '<p class="small"><b>' + esc(f[0]) + '</b> ' + esc(f[1]) + '</p>'; }).join('') + '</div>' : '');
  }
  X.R['creator:sales-pages'] = function () {
    var ps = pages(), p = ps.filter(function (x) { return x.id === X.Q.get('p'); })[0] || ps[0];
    if (!p) return X.subnav('cr-sell') + head({ title: 'My <span class="pk">pages</span>' }) + X.empty('browser', 'No pages yet. Pages come with an approved campaign.');
    var s = CR.pageSt[p.id] || {}, on = s.blocks || ['video', 'note', 'products', 'terms', 'disclosure'];
    var paid = mine().filter(X.isSale), tot = paid.length, cnt = paid.filter(function (r) { return r.page === p.id; }).length;
    return X.subnav('cr-sell') + head({ title: 'My <span class="pk">pages</span>', sub: 'Your shoppable pages. You can change your own words and choose blocks; prices, products and terms always come from the brand.' }) +
      '<div class="tabs mt-16">' + ps.map(function (x) { return '<a class="tab' + (x.id === p.id ? ' is-active' : '') + '" href="' + L('sales-pages', '?p=' + x.id) + '">' + esc(x.name) + '</a>'; }).join('') + '</div>' +
      (D.pending(p.id).length ? '<div class="sx-banner sx-banner--warn mt-16" id="pg-price"><i class="ph-duotone ph-tag"></i><div><b>' + esc(D.BIZ[p.biz].name) + ' changed ' + (D.pending(p.id).length > 1 ? 'some prices' : 'a price') + '. Your page keeps the old price until you approve.</b> ' + D.pending(p.id).map(function (x) { return esc(x.name) + ': ' + money(x.from) + ' → ' + money(x.to); }).join(' · ') + '</div><button type="button" class="btn btn-sm btn-primary" id="pg-price-ok" data-p="' + p.id + '">Approve new price' + (D.pending(p.id).length > 1 ? 's' : '') + '</button></div>' : '') +
      '<div class="grid g-main mt-16"><section class="card"><div class="card-head"><h2><i class="ph-duotone ph-squares-four"></i>Page blocks</h2><span class="badge ' + (s.sent ? 'b-amber">Waiting for approval · ' + esc(s.ver) : s.approved ? 'b-green">Live · ' + esc(s.ver) : s.back ? 'b-red">Sent back' : p.status === 'Live' ? 'b-green">Live · ' + esc(p.ver) : 'b-amber">' + esc(p.status)) + '</span></div>' +
      (s.back ? '<p class="sx-err-t">Sent back: ' + esc(s.back) + '</p>' : '') + '<ul class="list">' + BLOCKS.map(function (b) { var lock = b[0] === 'disclosure' || b[0] === 'products'; return '<li class="li"><div class="li-main"><b>' + b[1] + '</b><small>' + b[2] + '</small></div>' + (lock ? '<span class="badge no-dot"><i class="ph-bold ph-lock-simple"></i> Required</span>' : '<label class="toggle"><input type="checkbox" data-blk="' + b[0] + '"' + (on.indexOf(b[0]) > -1 ? ' checked' : '') + ' aria-label="Show ' + esc(b[1]) + '"><span></span></label>') + '</li>'; }).join('') + '</ul>' +
      '<div class="field mt-12"><label for="pg-note">Why I love it</label><textarea class="textarea" id="pg-note" rows="3" maxlength="300">' + esc(noteOf(p, s)) + '</textarea><span class="hint">Price, discount and delivery can\'t be changed here. Ask the brand.</span></div>' +
      '<div class="row mt-12"><button type="button" class="btn btn-primary" id="pg-send" data-p="' + p.id + '">Send for approval</button><a class="btn btn-ghost" href="' + L('sales-sharing', '?p=' + p.id) + '">Sharing pack</a></div></section>' +
      '<section class="card card-soft"><div class="card-head"><h3><i class="ph-duotone ph-device-mobile"></i>Preview</h3></div><div class="sx-phone"><span class="badge b-ink no-dot">Ad · Paid partnership with ' + esc(C.name) + '</span><b class="mt-8">' + esc(p.name) + '</b><small class="muted">' + esc(p.url) + ' · ' + esc(s.ver || p.ver) + '</small><div id="pg-pv" data-p="' + p.id + '">' + pagePv(p, on, noteOf(p, s)) + '</div></div>' + X.kv([['Visits', String(p.visits)], [p.book ? 'Bookings and requests' : 'Orders', String(p.orders)], ['Paid sales so far', String(cnt)], ['Conversion', esc(p.conv)]]) + '<p class="small muted mt-12">' + (p.book ? 'A booking counts as a paid sale after the visit.' : 'An order counts as a paid sale once the seller accepts it.') + ' Your Sales overview shows ' + tot + ' paid sale' + (tot === 1 ? '' : 's') + ' in total' + (tot > cnt ? ': ' + cnt + ' from this page and ' + (tot - cnt) + ' from your other codes and links' : '') + '.</p></section></div>';
  };
  X.AFTER['sales-pages'] = function () {
    var ok = $('#pg-price-ok'); if (ok) ok.addEventListener('click', function () {
      var id = ok.dataset.p, o = D.CAT.ok[id] = D.CAT.ok[id] || {}, l = D.pending(id); l.forEach(function (x) { o[x.id] = x.to; }); D.saveCat(); ok.disabled = true;
      X.log('page', C.name + ' approved new prices on ' + D.PAGES[id].name + '.', '', C.name);
      if (window.stLink) window.stLink.note('brand', C.name + ' approved the new price', l.map(function (x) { return x.name + ': ' + money(x.to); }).join(', ') + ' is now live on ' + D.PAGES[id].name + '.', 'app/brand/sales-landing/index.html?p=' + id);
      X.toast('Approved. Your page shows the new price now.'); setTimeout(function () { location.reload(); }, 900);
    });
    var b = $('#pg-send'); if (!b) return;
    var n = $('#pg-note'); var pv = $('#pg-pv'), draw = function () { pv.innerHTML = pagePv(D.PAGES[pv.dataset.p], $$('[data-blk]:checked').map(function (x) { return x.dataset.blk; }), n.value.trim()); };
    n.addEventListener('input', draw); $$('[data-blk]').forEach(function (x) { x.addEventListener('change', draw); });
    b.addEventListener('click', function () {
      var id = b.dataset.p, p = D.PAGES[id], cur = (CR.pageSt[id] || {}).approved ? CR.pageSt[id].ver : p.ver, v = 'v' + ((+String(cur).replace('v', '')) + 1);
      CR.pageSt[id] = { n: ((CR.pageSt[id] || {}).n || 0) + 1, sent: true, ver: v, note: n.value.trim(), blocks: ['products', 'disclosure'].concat($$('[data-blk]:checked').map(function (x) { return x.dataset.blk; })) };
      save(); X.log('page', p.name + ' ' + v + ' sent for approval.', '', C.name);
      X.open({ tag: 'Sent', title: v + ' sent for approval', body: '<p>' + esc(D.BIZ[p.biz].name) + ' reviews it. The live page stays on ' + esc(p.ver) + ' until they approve; orders keep the version they were placed on.</p>', foot: '<button type="button" class="btn btn-primary" data-close>OK</button>' });
      setTimeout(function () { location.reload(); }, 1800);
    });
  };

  // ---------------------------------------------------------------- C7 · sharing pack
  var PLATS = [['ig', 'Instagram', 'instagram-logo'], ['tt', 'TikTok', 'tiktok-logo'], ['fb', 'Facebook', 'facebook-logo'], ['qr', 'Offline QR', 'qr-code']];
  // ST1 connected demo: one tracking link per campaign this creator has accepted (stLink, app/assets/st-link.js)
  // the #ad promise comes first and unlocks every link on the page (QA C-188)
  var discl = function () { return '<label class="check mt-16 sx-discl"><input type="checkbox" id="sh-ok"' + (CR.discl ? ' checked' : '') + '><span>I\'ll label every post <b>#ad</b> or "Paid partnership", as the ASA and CMA require.</span></label><p class="small muted mt-8" id="sh-lock"' + (CR.discl ? ' hidden' : '') + '><i class="ph-bold ph-lock-simple"></i> Tick the box above to unlock your links.</p>'; };
  var brk = function (u) { return esc(u).replace(/\//g, '/<wbr>').replace(/\?.*$/, '<wbr><span style="white-space:nowrap">$&</span>'); };   // long links break after a slash, never inside a word
  function campLinks() {
    var K = window.stLink; if (!K) return '';
    var cs = K.camps().filter(function (c) { return (c.people || []).some(function (p) { return p.id === ME && p.st === 'accepted'; }); });
    var top = '<section class="card mt-16 sx-camplinks" id="camp-links"><div class="card-head"><h2><i class="ph-duotone ph-link"></i>My campaign links</h2><a class="link" href="../opportunities/#camp-invites">Campaign invites</a></div><p class="small muted">One tracking link for each campaign you\'ve accepted. Anyone who opens it and buys or books is credited to you within that campaign\'s link credit window, shown on each link.</p>';
    if (!cs.length) return top + X.empty('link', 'No campaign links yet. Accept a campaign invite in Opportunities to get one.') + '</section>';
    return top + '<div class="grid g-2 mt-12">' + cs.map(function (c) {
      var pg = K.page(c.page), lab = K.trackLabel(c.id, ME), n = K.clicks(c.id, ME), rew = c.flat ? '£' + c.comm + ' per accepted enquiry' : c.comm ? c.comm + '% commission' : 'No commission';
      return '<div class="card card-soft sx-cl" data-camp-link="' + esc(c.id) + '" style="display:flex;flex-direction:column;gap:10px;min-width:0"><div style="display:flex;gap:12px;align-items:flex-start;min-width:0">' + X.qr(lab, 84) + '<div style="min-width:0;display:flex;flex-direction:column;gap:3px"><b>' + esc(c.title) + '</b><small class="muted">' + esc(K.BIZ[c.biz] || '') + ' · ' + esc(rew) + ' · ' + c.win + '-day credit window</small><code class="small sx-clu">' + brk(lab) + '</code><small>' + (pg ? 'Opens <b>' + esc(pg.name) + '</b>' : '<span class="badge b-amber">Paused</span> You can share this link once the brand connects a page') + ' · ' + n + ' click' + (n === 1 ? '' : 's') + '</small></div></div>'
        + '<div class="sx-clb"><button type="button" class="btn btn-sm btn-primary"' + (pg ? ' data-sh-lock' + (CR.discl ? '' : ' disabled') : ' disabled') + ' data-copy="' + esc(K.trackUrl(c.id, ME)) + '"><i class="ph-bold ph-copy"></i>Copy link</button><button type="button" class="btn btn-sm btn-ghost"' + (pg ? ' data-sh-lock' + (CR.discl ? '' : ' disabled') : ' disabled') + ' data-qr="' + esc(lab) + '" data-qr-url="' + esc(lab) + '"><i class="ph-bold ph-qr-code"></i>QR code</button>' + (pg ? '<a class="btn btn-sm btn-ghost" href="../../../' + esc(K.trackPath(c.id, ME)) + '" target="_blank" rel="noopener"><i class="ph-bold ph-arrow-square-out"></i>Open link</a>' : '<button type="button" class="btn btn-sm btn-ghost" disabled><i class="ph-bold ph-arrow-square-out"></i>Open link</button>') + '</div></div>';
    }).join('') + '</div></section>';
  }
  X.R['creator:sales-sharing'] = function () {
    var live = codes().filter(function (c) { return c.st === 'Live'; }), c = live[0], ps = pages(), p = ps.filter(function (x) { return x.id === X.Q.get('p'); })[0] || ps[0];
    if (!c) return X.subnav('cr-sell') + head({ title: 'Sharing <span class="pk">pack</span>' }) + discl() + campLinks() + '<section class="card mt-16">' + X.empty('share-network', 'Nothing to share yet. Sharing switches on once a code passes its test checkout.') + '</section>';
    var base = p ? p.url : 'socialtap.co.uk/' + ME;
    return X.subnav('cr-sell') + head({ title: 'Sharing <span class="pk">pack</span>', sub: 'One link per place you post, so you can see which post sold. Every link carries your code <code>' + esc(c.code) + '</code>.' }) + discl() + campLinks() +
      '<div class="grid g-2 mt-16">' + PLATS.map(function (pl) { var url = base + '?ref=' + c.code + '-' + pl[0].toUpperCase() + '1'; return '<section class="card sx-share"><div class="card-head"><h3><i class="ph-duotone ph-' + pl[2] + '"></i>' + pl[1] + '</h3></div>' + (pl[0] === 'qr' ? X.qr(url, 120) : '') + '<p class="small"><code class="sx-url sx-url--full">' + brk(url) + '</code></p><div class="row mt-8"><button type="button" class="btn btn-sm btn-primary" data-sh-copy="' + esc(url) + '"' + (CR.discl ? '' : ' disabled') + '><i class="ph-bold ph-copy"></i>Copy link</button>' + (pl[0] === 'qr' ? '<button type="button" class="btn btn-sm btn-ghost" data-sh-qr="' + esc(url) + '"' + (CR.discl ? '' : ' disabled') + '><i class="ph-bold ph-download-simple"></i>Download QR</button>' : '') + '</div></section>'; }).join('') + '</div>' +
      '<p class="note mt-12"><i class="ph-duotone ph-info"></i>Each order keeps the page version it was placed on. If the brand changes price, products or commission, they need your approval again.</p>';
  };
  X.AFTER['sales-sharing'] = function () {
    var ok = $('#sh-ok'); if (!ok) return;
    ok.addEventListener('change', function () { CR.discl = ok.checked; save(); $$('[data-sh-copy],[data-sh-qr],[data-sh-lock]').forEach(function (b) { b.disabled = !ok.checked; }); $('#sh-lock').hidden = ok.checked; });
    $$('[data-sh-copy]').forEach(function (b) { b.addEventListener('click', function () { try { navigator.clipboard.writeText('https://' + b.dataset.shCopy).catch(function () { /* clipboard not allowed */ }); } catch (e) { /* not allowed */ } X.toast('Link copied. Remember #ad.'); }); });
    $$('[data-sh-qr]').forEach(function (b) { b.addEventListener('click', function () {
      var svg = X.qr(b.dataset.shQr, 600), a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })); a.download = 'social-tap-qr-' + ME + '.svg'; document.body.appendChild(a); a.click(); a.remove();
      X.toast('QR downloaded. Print it at least 3 cm wide.');
    }); });
  };

  // ---------------------------------------------------------------- C8 · My picks (feeds the buyer page shop/sarah-picks/?c=…)
  // Same item keys as shop-buy.js PICK_LIB: products go in the buyer's basket, the rest link to booking, tickets or gift cards.
  var POOL = {
    beans: ['House blend coffee beans, 250g', 'grind', '£9.50', 'post6.jpg'], handbag: ['Willow leather handbag', 'spring', '£100.00', 'cr-handbag.webp'],
    trainers: ['Cloud runner trainers', 'spring', '£80.00', 'post5.jpg'], jacket: ['Harbour leather jacket', 'spring', '£150.00', 'p12.jpg'],
    serum: ['Halo repair serum, 30 ml', 'halo', '£18.00', 'post8.jpg'], latte: ['Latte art masterclass', 'grind', '£35.00', 'post12.jpg'],
    'grind-gift': ['Grind & Co. gift card', 'grind', 'From £10', 'post4.jpg'], 'halo-cut': ['Cut & colour at Halo Hair Studio', 'halo', '£65.00', 'p9.jpg'],
    'halo-gift': ['Halo Hair Studio gift card', 'halo', 'From £25', 'post4.jpg']
  };
  // a name or price the brand changed in its catalogue shows here too (QA B-085)
  Object.entries({ handbag: 'P-01', trainers: 'P-02', jacket: 'P-03', latte: 'E-01', 'halo-cut': 'S-01' }).forEach(function (m) {
    var e = D.CAT.edit[m[1]] || {}; if (e.name) POOL[m[0]][0] = m[0] === 'halo-cut' ? e.name.replace(/ \(.*\)$/, '') + ' at Halo Hair Studio' : e.name;
    if (e.price != null) POOL[m[0]][2] = e.price ? money(e.price) : 'Free';
  });
  var PICKS0 = [{ id: 'cosy', name: 'Slow weekend mornings', items: ['beans', 'latte', 'grind-gift'] }, { id: 'treat', name: 'Treat yourself', items: ['handbag', 'halo-cut', 'halo-gift'] }];
  CR.picksBy = CR.picksBy || {};
  var shopUrl = '../../../shop/sarah-picks/?c=' + ME;
  if (document.body.dataset.page === 'sales-picks' && X.Q.get('from') === 'gifts') document.body.dataset.sxNav = 'sales-gifts';   // opened from Gifts & my shop, so that menu item stays lit (QA C-299)
  X.R['creator:sales-picks'] = function () {
    var cols = CR.picksBy[ME] || PICKS0;
    return X.subnav(X.Q.get('from') === 'gifts' ? 'cr-more' : 'cr-sell') + head({ title: 'My picks <span class="pk">shop</span>', sub: 'Collections and gift guides from several businesses. Buyers add products to one basket and check out separately with each business.', actions: '<a class="btn btn-ghost" href="' + shopUrl + '" id="pk-view"><i class="ph-bold ph-arrow-square-out"></i>View as customer</a><button type="button" class="btn btn-primary" id="pk-new"><i class="ph-bold ph-plus"></i>New collection</button>' }) +
      '<div class="stack mt-16">' + (cols.length ? '' : '<section class="card">' + X.empty('heart', 'No collections yet. Create one to fill your shop.') + '</section>') + cols.map(function (col, ci) { return '<section class="card"><div class="card-head"><h2><i class="ph-duotone ph-heart"></i>' + esc(col.name) + '</h2><div class="row sx-pka"><span class="muted small">' + col.items.length + ' item' + (col.items.length === 1 ? '' : 's') + '</span><button type="button" class="btn btn-xs btn-ghost" data-pk-ed="' + ci + '" aria-label="Edit ' + esc(col.name) + '"><i class="ph-bold ph-pencil-simple"></i>Edit</button><button type="button" class="btn btn-xs btn-ghost" data-pk-del="' + ci + '" aria-label="Delete ' + esc(col.name) + '"><i class="ph-bold ph-trash"></i>Delete</button></div></div>' + (col.items.length ? '<div class="sxc-items">' + col.items.map(function (k) { var it = POOL[k]; return it ? '<div class="sxc-item"><img src="' + IMG + it[3] + '" alt=""><span><b>' + esc(it[0]) + '</b><small>' + esc(it[2]) + ' · ' + esc(D.BIZ[it[1]].short || D.BIZ[it[1]].name) + '</small></span><button type="button" class="btn btn-xs btn-ghost" data-pk-rm="' + ci + ':' + k + '" aria-label="Remove ' + esc(it[0]) + '"><i class="ph-bold ph-x"></i></button></div>' : ''; }).join('') + '</div>' : '<p class="small muted">Empty. Add a product below; empty collections are hidden from buyers.</p>') + '<div class="row mt-12"><select class="select sx-sel-sm" data-pk-add="' + ci + '" aria-label="Add a product to ' + esc(col.name) + '"><option value="">Add a product…</option>' + Object.keys(POOL).filter(function (k) { return col.items.indexOf(k) < 0; }).map(function (k) { return '<option value="' + k + '">' + esc(POOL[k][0]) + ' · ' + esc(D.BIZ[POOL[k][1]].name) + '</option>'; }).join('') + '</select></div></section>'; }).join('') + '</div>' +
      '<p class="note mt-12"><i class="ph-duotone ph-info"></i>Changes show on <a class="link" href="' + shopUrl + '">your picks page</a> straight away. Prices and stock always come from each business.</p>';
  };
  X.AFTER['sales-picks'] = function () {
    var cols = function () { if (!CR.picksBy[ME]) CR.picksBy[ME] = JSON.parse(JSON.stringify(PICKS0)); return CR.picksBy[ME]; };
    $$('[data-pk-add]').forEach(function (s) { s.addEventListener('change', function () { if (!s.value) return; cols()[+s.dataset.pkAdd].items.push(s.value); save(); X.toast('Added. It\'s on your picks page now.'); setTimeout(function () { location.reload(); }, 300); }); });
    $$('[data-pk-rm]').forEach(function (b) { b.addEventListener('click', function () { var p = b.dataset.pkRm.split(':'), c = cols()[+p[0]]; c.items = c.items.filter(function (x) { return x !== p[1]; }); save(); X.toast('Removed'); setTimeout(function () { location.reload(); }, 300); }); });
    // one form for a new collection and for a new name (QA C-297, C-298)
    var form = function (i) {
      var cur = i == null ? null : cols()[i];
      var m = X.open({ tag: 'My picks', title: cur ? 'Edit collection' : 'New collection', body: inp('pk-n', 'Name', cur ? cur.name : '', 'maxlength="40" placeholder="e.g. Mother\'s Day gifts" autocomplete="off"'), foot: '<button type="button" class="btn btn-ghost" data-close>Cancel</button><button type="button" class="btn btn-primary" id="pk-go">' + (cur ? 'Save' : 'Create') + '</button>' });
      var go = function () {
        var v = $('#pk-n', m).value.trim().replace(/\s+/g, ' '), low = v.toLowerCase();
        var same = cols().some(function (c, j) { return j !== i && c.name.toLowerCase() === low; });
        if (!errs(m, [['pk-n', v.length < 3 || !/[a-z]/i.test(v) ? 'Give it a name (at least 3 letters).' : /[<>]/.test(v) ? 'Use letters, numbers and simple punctuation only.' : same ? 'You already have a collection called "' + v + '". Choose another name.' : '']])) return;
        if (cur) cur.name = v; else cols().push({ id: 'pk' + Date.now() % 100000, name: v, items: [] });
        save(); X.close(); X.toast(cur ? 'Collection saved' : 'Collection created. Now add a product to it.'); setTimeout(function () { location.reload(); }, 300);
      };
      $('#pk-go', m).addEventListener('click', go); $('#pk-n', m).addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } });
    };
    $('#pk-new').addEventListener('click', function () { form(null); });
    $$('[data-pk-ed]').forEach(function (b) { b.addEventListener('click', function () { form(+b.dataset.pkEd); }); });
    $$('[data-pk-del]').forEach(function (b) { b.addEventListener('click', function () {
      var i = +b.dataset.pkDel, c = cols()[i];
      var m = X.open({ tag: 'Delete', title: 'Delete "' + esc(c.name) + '"?', body: '<p>' + (c.items.length ? 'The collection and its ' + c.items.length + ' item' + (c.items.length === 1 ? '' : 's') + ' leave your picks page. The products stay with each business, so you can add them again.' : 'This collection is empty.') + ' You can\'t undo this.</p>', foot: '<button type="button" class="btn btn-ghost" data-close>Keep it</button><button type="button" class="btn btn-danger" id="pk-dy"><i class="ph-bold ph-trash"></i>Delete</button>' });
      $('#pk-dy', m).addEventListener('click', function () { cols().splice(i, 1); save(); X.close(); X.toast('Collection deleted'); setTimeout(function () { location.reload(); }, 300); });
    }); });
  };

  // ---------------------------------------------------------------- C2 · example work (a real page per service)
  var EX = {
    code: [['goal-sales.jpg', 'Instagram Reel', 'Spring Edit try-on, code in the caption', '18.2k views · 412 code clicks · 9 sales'], ['post5.jpg', 'TikTok', '3 ways to wear trainers', '41k views · 230 clicks · 5 sales'], ['post10.jpg', 'Instagram story', 'Swipe-up with code reminder', '6.1k views · 88 clicks · 3 sales']],
    link: [['post10.jpg', 'Instagram story', 'Link sticker to the product', '7.4k views · 190 clicks · 4 sales'], ['feed3.jpg', 'Facebook', 'Post with a tracked link', '2.2k reach · 61 clicks · 1 sale']],
    page: [['post10.jpg', 'Shoppable page', 'Video + 4 picks + offer terms', '200 visits · 12 checkouts · 2 orders'], ['goal-sales.jpg', 'Instagram Reel', 'The Reel that points to the page', '18.2k views · 200 page visits']],
    package: [['feed6.jpg', '3 Reels', 'Latte art evening launch', '52k views in total · £180 fee'], ['post12.jpg', 'Stories', 'Behind the bar', '9k views · 14 bookings']],
    qr: [['post3.jpg', 'Table card', 'QR on the table at brunch', '64 scans · 38 claims confirmed by staff']],
    bookings: [['hiw2-blonde.jpg', 'Instagram Reel', 'Cut & colour transformation', '22k views · 6 bookings · 5 attended'], ['hp2-blonde.jpg', 'Story', 'Before and after', '4.3k views · 2 bookings']],
    enquiries: [['post11.jpg', 'Instagram post', 'Office catering quote form', '31 enquiries · 12 accepted as qualified']],
    picks: [['post4.jpg', 'My picks page', 'Local gift guide', '540 visits · 19 orders across 3 businesses']],
    bundles: [['post2.jpg', 'Reel', 'Brunch for two bundle', '12k views · 22 bundles sold']],
    gifting: [['goal-launch.jpg', 'Story', 'Unboxing a gifted product (#ad)', '5.8k views']],
    repeat: [['post6.jpg', 'Reel', 'Coffee club membership', '14 sign-ups · 11 renewed after month 1']]
  };
  X.R['creator:sales-example'] = function () {
    var k = X.Q.get('s'), sv = SVC.filter(function (x) { return x[0] === k; })[0] || SVC[0], ex = EX[sv[0]] || EX.code;
    return head({ crumbs: '<a href="' + L('sales-services') + '"><i class="ph-bold ph-arrow-left"></i>My services</a><span>/</span><span>Example work</span>', title: 'Example work: <span class="pk">' + esc(sv[2].toLowerCase()) + '</span>', sub: 'What brands see when they open this service on ' + esc(C.name) + '\'s profile. Results are from past Social Tap campaigns.' }) +
      '<div class="grid g-3 mt-16">' + ex.map(function (e) { return '<section class="card sx-ex"><img class="sx-ex-img" src="' + IMG + e[0] + '" alt="' + esc(e[2]) + '"><span class="badge no-dot mt-12">' + esc(e[1]) + '</span><h3 class="sx-h3">' + esc(e[2]) + '</h3><p class="small muted">' + esc(e[3]) + '</p><span class="badge b-ink no-dot mt-8">#ad shown</span></section>'; }).join('') + '</div>' +
      '<section class="card card-soft mt-16"><div class="card-head"><h3><i class="ph-duotone ph-tag"></i>' + esc(sv[2]) + '</h3></div>' + X.kv([['Price', esc(svcPrice(sv))], ['Delivery time', esc(svcTime(sv))]]) + '<div class="row mt-12"><a class="btn btn-primary" href="' + L('sales-propose') + '">Propose this to a brand</a><a class="btn btn-ghost" href="' + L('sales-services') + '">Back to my services</a></div></section>';
  };

  // ---------------------------------------------------------------- C9 · performance (which post made each sale)
  X.R['creator:sales-performance'] = function () {
    var rs = mine(), by = {};
    rs.forEach(function (r) { var k = place(r); var o = by[k] = by[k] || { n: 0, net: 0, comm: 0, ex: 0 }; if (X.isSale(r)) { o.n++; o.net += r.paid - (r.refund || 0); o.comm += share(r); } else o.ex++; });
    var b = bal(), cs = codes(), uses = cs.reduce(function (a, c) { return a + c.uses; }, 0), sold = rs.filter(X.isSale).length, viaCode = rs.filter(function (r) { return r.code; }).length, older = Math.max(0, uses - viaCode);
    return X.subnav('cr-money') + head({ title: 'Sales <span class="pk">&amp; performance</span>', sub: 'Which post made each sale, what you earned and when it\'s released.' }) +
      '<div class="grid g-4 mt-16">' + stat('ticket', '', 'Code uses', uses, 'Every time a code was used, paid or not') + stat('currency-gbp', 'green', 'Net sales', money(rs.filter(X.isSale).reduce(function (a, r) { return a + r.paid - (r.refund || 0); }, 0)), 'After refunds') + stat('hand-coins', 'purple', 'Commission', money(b.pend + b.avail + b.req), 'Pending + available') + stat('lock-key', 'red', 'Holds', money(b.hold), 'Being checked') + '</div>' +
      '<section class="card card-pad-0 mt-16"><div class="card-head sx-pad"><h2><i class="ph-duotone ph-share-network"></i>By post</h2></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Post or placement</th><th>Paid sales</th><th>Net sales</th><th>Commission</th><th>Not counted</th></tr></thead><tbody data-paginate="8" data-noun="placements">' +
      Object.keys(by).map(function (k) { var o = by[k]; return '<tr><td>' + esc(k) + '</td><td class="num">' + o.n + '</td><td class="num">' + money(o.net) + '</td><td class="num">' + money(o.comm) + '</td><td class="num">' + o.ex + '</td></tr>'; }).join('') + '</tbody></table></div></section>' +
      (rs.length ? '<p class="note mt-12" id="pf-sum"><i class="ph-duotone ph-equals"></i><span><b>How the numbers fit:</b> ' + rs.length + ' order' + (rs.length === 1 ? '' : 's') + ' and bookings came from you. ' + viaCode + ' used a code' + (rs.length > viaCode ? ' and ' + (rs.length - viaCode) + ' came through a link without a code' : '') + '. ' + sold + (sold === 1 ? ' is a paid sale' : ' are paid sales') + ' and ' + (rs.length - sold) + (rs.length - sold === 1 ? ' is' : ' are') + ' not counted.' + (older ? ' The other ' + older + ' code uses are from campaigns that have ended.' : '') + '</span></p>' : '') +
      '<p class="note mt-12"><i class="ph-duotone ph-info"></i>"Not counted" means refunded, cancelled, no-show, not yet accepted or still waiting for the visit. Open <a class="link" href="' + L('sales-transactions') + '">Transactions</a> to see the reason for each one.</p>';
  };

  // ---------------------------------------------------------------- C10 · transactions (masked) + detail
  X.R['creator:sales-transactions'] = function () {
    var rs = mine();
    return X.subnav('cr-money') + head({ title: '<span class="pk">Transactions</span>', sub: 'Order references are shortened and buyers stay anonymous. You never see names, contact details or addresses.', actions: '<button type="button" class="btn btn-ghost" id="tx-ex"><i class="ph-bold ph-download-simple"></i>Export</button>' }) +
      '<div class="toolbar mt-16"><label class="search"><i class="ph-bold ph-magnifying-glass"></i><input type="search" id="tx-q" placeholder="Search item or code…" aria-label="Search transactions"></label></div>' +
      '<section class="card card-pad-0 mt-12"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Ref</th><th>Item</th><th>Last update</th><th>Eligible value</th><th>Commission</th><th>Status</th><th></th></tr></thead><tbody data-paginate="8" data-noun="transactions" data-pg-search="#tx-q">' +
      assists().map(function (r) { return '<tr><td><code>' + esc(X.mask(r.id)) + '</code></td><td>' + esc(r.item) + '<small class="muted"> · your link</small></td><td>' + when(r) + '</td><td class="num">—</td><td class="num">' + '<span class="sx-amt-note" title="The sale is credited to another creator; assists are shown for your records">Assist only</span>' + '</td><td><span class="badge b-blue">Assist</span></td><td><button type="button" class="btn btn-xs btn-ghost" data-tx-as="' + esc(r.id) + '">Why</button></td></tr>'; }).join('') +
      rs.map(function (r) { return '<tr><td><code>' + esc(X.mask(r.id)) + '</code></td><td>' + esc(r.item) + '<small class="muted"> · ' + esc(r.code || 'link') + '</small></td><td>' + when(r) + (visit(r) ? '<small class="sx-what">' + esc(visit(r)) + '</small>' : '') + '</td><td class="num">' + val(r) + '</td><td class="num">' + amt(r) + (r.pay === 'part-refunded' ? '<small class="muted"> adjusted</small>' : '') + '</td><td>' + outc(r) + '</td><td><button type="button" class="btn btn-xs btn-ghost" data-tx="' + esc(r.id) + '">Details</button></td></tr>'; }).join('') + '</tbody></table></div></section>';
  };
  // a code can cover a second business: say so next to the sale (QA C-199)
  function alsoAt(r) { var c = D.CODES.filter(function (x) { return x.code === r.code; })[0]; return c && c.also && c.also.biz === r.biz ? ' <small class="sx-what">Also covers the ' + esc(D.BIZ[r.biz].name + ' ' + c.also.camp + ', ' + c.also.off + ', ' + c.also.why) + '</small>' : ''; }
  X.AFTER['sales-transactions'] = function () {
    $$('[data-tx]').forEach(function (b) { b.addEventListener('click', function () {
      var r = X.rec(b.dataset.tx); if (!r || r.creator !== ME) return;
      X.open({ tag: 'Transaction', title: esc(X.mask(r.id)) + ' · ' + esc(r.item), body: X.kv([['Business', esc(D.BIZ[r.biz].name)], ['Placement', esc(place(r))]].concat(r.code ? [['Code', esc(r.code) + alsoAt(r)]] : [], [['What happened', esc(what(r)) + ', ' + when(r)]], visit(r) ? [[r.kind === 'ticket' ? 'Class' : 'Visit', esc(r.date)]] : [], [ ['Eligible value', val(r)], ['Your commission', amt(r)], ['Adjustments', r.refund ? '−' + money(r.refund) + ' refunded by the seller' : 'None'], ['Release', release(r)], ['Status', X.outB(r)]])) + '<p class="note mt-12"><i class="ph-duotone ph-info"></i>' + why(r) + '</p><p class="small muted mt-8">Buyer details and delivery addresses are never shared with creators.</p>', foot: '<button type="button" class="btn btn-primary" data-close>Close</button>' });
    }); });
    $$('[data-tx-as]').forEach(function (b) { b.addEventListener('click', function () { var r = X.rec(b.dataset.txAs); if (!r || r.assist !== ME) return; X.open({ tag: 'Assist', title: esc(X.mask(r.id)) + ' · assist', body: '<p>The buyer clicked your link first, then used another creator\'s valid code. The code wins, so the other creator is credited once and you\'re recorded as an assist. Assists show your reach but don\'t earn commission.</p><p class="small muted mt-8">The same reason is shown in the brand\'s report.</p>', foot: '<button type="button" class="btn btn-primary" data-close>Close</button>' }); }); });
    $('#tx-ex').addEventListener('click', function () {
      X.exportDialog({ report: 'my transactions', name: 'my-transactions', unit: 'sale', filters: 'Your sales only', rows: function () { return [['Ref', 'Item', 'Last update', 'Visit or class', 'What happened', 'Eligible value', 'Commission', 'Status']].concat(mine().map(function (r) { return [X.mask(r.id), r.item, when(r), visit(r) ? r.date : '', what(r), elig(r).toFixed(2), share(r).toFixed(2), (X.OUTL[r.out] || [r.out])[0]]; })); } });
    });
  };

  // ---------------------------------------------------------------- C11 · earnings & withdrawals
  X.R['creator:sales-earnings'] = function () {
    var b = bal(), rs = mine().filter(function (r) { return r.comm && (r.out !== 'n/a' || r.live); }), wds = CR.wd.filter(function (w) { return w.cr === ME; }), held = hold(), bo = brandOwes();
    if (held) { b.hold += b.avail; b.avail = 0; }
    return X.subnav('cr-money') + head({ title: 'Earnings <span class="pk">&amp; withdrawals</span>', sub: 'Commission becomes available ' + PERIOD + ' days after delivery, collection or the completed visit. You can only withdraw available money, to your verified bank account.', actions: b.avail > 0 ? '<button type="button" class="btn btn-primary" id="er-wd"><i class="ph-bold ph-bank"></i>Withdraw ' + money(b.avail) + '</button>' : '<button type="button" class="btn btn-ghost" id="er-wd" disabled><i class="ph-bold ph-bank"></i>' + (held ? 'Withdrawals paused' : 'Nothing to withdraw yet') + '</button>' }) + holdBanner() +
      '<div class="grid g-6 sx-bal mt-16">' + [['Pending', b.pend, 'amber'], ['Available', b.avail, 'green'], ['Withdrawal requested', b.req, 'blue'], ['Paid', ME === 'maya' ? 112 : 0, ''], ['On hold', b.hold, 'red'], ['Commission reversed', b.rev, '']].map(function (x) { return '<div class="stat"><div><div class="stat-label">' + x[0] + '</div><div class="stat-val">' + money(x[1]) + '</div></div></div>'; }).join('') + '</div>' +
      (bo.fees || bo.sales ? '<div class="sx-banner sx-banner--info mt-16" id="er-brand"><i class="ph-duotone ph-hourglass-medium"></i><div><b>' + money(bo.fees + bo.sales) + ' more is waiting for the brand to pay.</b> ' + (bo.fees ? (bo.sales ? money(bo.fees) + ' is for ' : 'It is for ') + bo.n + ' accepted lead' + (bo.n === 1 ? '' : 's') : '') + (bo.fees && bo.sales ? ' and ' : '') + (bo.sales ? money(bo.sales) + ' is commission on sales paid to the brand' : '') + '. It isn\'t in the balances above yet. We add it to Pending when the brand has paid. <a class="link" href="' + L('sales-leads') + '">See leads</a></div></div>' : '') +
      '<section class="card card-pad-0 mt-16"><div class="card-head sx-pad"><h2><i class="ph-duotone ph-calendar"></i>Release dates</h2></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Ref</th><th>Item</th><th>Commission</th><th>Status</th><th>Release</th><th>Why</th></tr></thead><tbody data-paginate="8" data-noun="entries">' +
      (rs.length ? rs.map(function (r) { return '<tr><td><code>' + esc(X.mask(r.id)) + '</code></td><td>' + esc(r.item) + '</td><td class="num">' + (r.out === 'n/a' ? amt(r) : money(r.comm)) + '</td><td>' + X.outB(r) + '</td><td>' + release(r) + '</td><td class="small">' + why(r) + '</td></tr>'; }).join('') : '<tr><td colspan="6" class="muted">No commission yet.</td></tr>') + '</tbody></table></div></section>' +
      (wds.length ? '<section class="card mt-16"><div class="card-head"><h2><i class="ph-duotone ph-bank"></i>Withdrawals</h2></div><ul class="list">' + wds.map(function (w) { return '<li class="li"><div class="li-main"><b>' + money(w.amount) + ' to ' + BANK + '</b><small>Requested ' + esc(w.at) + '</small></div><span class="badge b-blue">Withdrawal requested</span></li>'; }).join('') + '</ul></section>' : '');
  };
  X.AFTER['sales-earnings'] = function () {
    var b = $('#er-wd'); if (!b) return;
    b.addEventListener('click', function () {
      var bl = bal(), pend = mine().filter(function (r) { return r.out === 'pending' || r.out === 'on-hold'; });
      var m = X.open({ tag: 'Withdraw', title: 'Withdraw ' + money(bl.avail), wide: true, body: '<p>To <b>' + BANK + '</b> (verified). Only the available balance can be withdrawn.</p><p class="sx-mini-h mt-12">Not available yet (' + pend.length + ')</p><ul class="list sx-blk">' + pend.map(function (r) { return '<li class="li"><div class="li-main"><b>' + esc(X.mask(r.id)) + ' · ' + money(r.comm) + '</b><small>' + why(r) + '</small></div>' + X.outB(r) + '</li>'; }).join('') + '</ul>', foot: '<button type="button" class="btn btn-ghost" data-close>Cancel</button><button type="button" class="btn btn-primary" id="er-go">Request ' + money(bl.avail) + '</button>' });
      $('#er-go', m).addEventListener('click', function () { CR.wd.push({ cr: ME, amount: bl.avail, at: X.stamp() }); save(); X.log('payout', C.name + ' requested a withdrawal of ' + money(bl.avail) + '.', '', C.name); X.close(); X.toast('Withdrawal requested'); setTimeout(function () { location.reload(); }, 500); });
    });
  };

  // ---------------------------------------------------------------- C12 · leads
  var LEADS = [['LD-31', 'grind', 'Private barista class for 8', 'Accepted', '', 12], ['LD-32', 'grind', 'Office coffee catering quote', 'Rejected', 'Outside the delivery area (M60 ring)', 0], ['LD-33', 'halo', 'Bridal hair trial', 'Accepted', '', 12], ['LD-34', 'halo', 'Group booking, 5 people', 'Rejected', 'Duplicate: the customer had already enquired directly', 0], ['LD-35', 'grind', 'Birthday brunch for 12', 'Waiting for review', '', 0]];
  function leads() { return ME === 'sarah' ? LEADS : LEADS.slice(0, 2); }
  X.R['creator:sales-leads'] = function () {
    var ls = leads(), ok = brandOwes();
    return X.subnav('cr-money') + head({ title: '<span class="pk">Leads</span>', sub: 'Enquiries you sent. You\'re paid for each one the seller accepts as qualified. If one is rejected you see why, and you can dispute it within 7 days.' }) +
      (ok.n ? '<div class="sx-banner sx-banner--info mt-16" id="ld-sum"><i class="ph-duotone ph-hourglass-medium"></i><div><b>' + ok.n + ' accepted lead' + (ok.n === 1 ? '' : 's') + ', ' + money(ok.fees) + ' in fees.</b> We collect lead fees from the brand first, so they aren\'t in your Pending or Available balance yet. <a class="link" href="' + L('sales-earnings') + '">Earnings and withdrawals</a></div></div>' : '') +
      '<section class="card card-pad-0 mt-16"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Lead</th><th>Business</th><th>Status</th><th>Reason</th><th>Fee</th><th></th></tr></thead><tbody data-paginate="8" data-noun="leads">' +
      ls.map(function (l) { var d = CR.disputes.filter(function (x) { return x.id === l[0]; })[0]; return '<tr><td><b>' + l[0] + '</b><small class="muted"> · ' + esc(l[2]) + '</small></td><td>' + esc(D.BIZ[l[1]].name) + '</td><td><span class="badge ' + (l[3] === 'Accepted' ? 'b-green' : l[3] === 'Rejected' ? 'b-red' : 'b-amber') + '">' + l[3] + '</span>' + (d ? ' <span class="badge b-purple">Disputed</span>' : '') + '</td><td class="small">' + esc(l[4] || '—') + '</td><td class="num">' + money(l[5]) + (l[3] === 'Accepted' ? '<small class="sx-what">Waiting for the brand to pay</small>' : l[3] === 'Rejected' ? '' : '<small class="sx-what">£12.00 if accepted</small>') + '</td><td>' + (l[3] === 'Rejected' && !d ? '<button type="button" class="btn btn-xs btn-ghost" data-ld="' + l[0] + '">Dispute</button>' : '') + '</td></tr>'; }).join('') + '</tbody></table></div></section>';
  };
  X.AFTER['sales-leads'] = function () {
    $$('[data-ld]').forEach(function (b) { b.addEventListener('click', function () {
      var id = b.dataset.ld, m = X.open({ tag: 'Dispute', title: 'Dispute ' + id, body: '<div class="field"><label for="ld-w">Why should it count?</label><textarea class="textarea" id="ld-w" rows="3"></textarea><span class="field-err" id="ld-e" hidden></span></div><p class="small muted">A Social Tap reviewer checks both sides and replies within 3 working days.</p>', foot: '<button type="button" class="btn btn-ghost" data-close>Cancel</button><button type="button" class="btn btn-primary" id="ld-go">Send dispute</button>' });
      $('#ld-go', m).addEventListener('click', function () { var v = $('#ld-w', m).value.trim(); if (v.length < 10) { var e = $('#ld-e', m); e.hidden = false; e.textContent = 'Tell us a little more (at least 10 characters).'; return; } CR.disputes.push({ id: id, why: v, at: X.stamp() }); save(); X.close(); X.toast('Dispute sent. We\'ll reply within 3 working days.'); setTimeout(function () { location.reload(); }, 500); });
    }); });
  };

  // ---------------------------------------------------------------- C13 · activity + notifications + exports
  X.R['creator:sales-activity'] = function () {
    var log = X.ST.log.filter(function (l) { return l.by === C.name || (l.ref && (X.rec(l.ref) || {}).creator === ME); }).map(function (l) { return [l.type, l.text, l.ref ? X.mask(l.ref) : '', l.at]; });
    var seed = mine().map(function (r) { return ['sale', (X.isSale(r) ? 'Sale counted: ' : 'Update: ') + r.item + ' (' + what(r) + ')', X.mask(r.id), when(r), visit(r)]; });
    var all = log.concat(seed), N = [['sale', 'A sale is counted'], ['payout', 'Money becomes available'], ['lead', 'A lead is accepted or rejected'], ['gift', 'A gift is on its way']];
    return X.subnav('cr-money') + head({ title: 'Activity <span class="pk">&amp; exports</span>', sub: 'Everything that happened to your sales, codes and pages.', actions: '<button type="button" class="btn btn-ghost" id="ac-ex"><i class="ph-bold ph-download-simple"></i>Export</button>' }) +
      '<div class="grid g-main mt-16"><section class="card"><div class="card-head"><h2><i class="ph-duotone ph-pulse"></i>Activity</h2></div><ul class="list sx-feed" data-paginate="8" data-noun="events">' + all.map(function (f) { return '<li class="li"><div class="li-ic sx-fic"><i class="ph-duotone ph-' + ((X.FEED_IC || {})[f[0]] || 'bell') + '"></i></div><div class="li-main"><b>' + esc(f[1]) + '</b><small>' + esc(f[3]) + (f[2] ? ' · ' + esc(f[2]) : '') + (f[4] ? ' · ' + esc(f[4]) : '') + '</small></div></li>'; }).join('') + '</ul></section>' +
      '<section class="card"><div class="card-head"><h2><i class="ph-duotone ph-bell"></i>Notify me</h2></div><div class="stack">' + N.map(function (n) { return '<div class="field"><label for="nt-' + n[0] + '">' + n[1] + '</label><select class="select" id="nt-' + n[0] + '" data-nt="' + n[0] + '"><option value="instant"' + (CR.notif[n[0]] === 'instant' ? ' selected' : '') + '>Straight away</option><option value="daily"' + (CR.notif[n[0]] === 'daily' ? ' selected' : '') + '>Daily summary</option><option value="off"' + (CR.notif[n[0]] === 'off' ? ' selected' : '') + '>Off</option></select></div>'; }).join('') + '</div></section></div>';
  };
  X.AFTER['sales-activity'] = function () {
    $$('[data-nt]').forEach(function (s) { s.addEventListener('change', function () { CR.notif[s.dataset.nt] = s.value; save(); X.toast('Saved'); }); });
    $('#ac-ex').addEventListener('click', function () { X.exportDialog({ report: 'my activity', name: 'my-activity', unit: 'event', filters: 'Your activity only', rows: function () { return [['Ref', 'Item', 'What happened', 'Date', 'Visit or class']].concat(mine().map(function (r) { return [X.mask(r.id), r.item, what(r), when(r), visit(r) ? r.date : '']; })); } }); });
  };

  // ---------------------------------------------------------------- C14 · gifts received
  var GIFTS = [['GF-11', 'spring', 'Linen dress (size 10)', 'Offered', '', '1 Reel within 14 days of delivery'], ['GF-12', 'grind', 'Single-origin coffee set', 'Shipped', 'Royal Mail JD0141 2209 GB', '1 story by 31 Mar'], ['GF-13', 'halo', 'Gloss treatment', 'Content due', 'Collected 12 Mar', 'Reel due 26 Mar']];
  CR.giftPost = CR.giftPost || {};
  X.R['creator:sales-gifts'] = function () {
    var picks = CR.picksBy[ME] || PICKS0, n = picks.length;
    return X.subnav('cr-more') + head({ title: 'Gifts <span class="pk">received</span>', sub: 'Free products brands send you. Accept or decline, track the parcel, and send your content when it\'s due.' }) +
      '<div class="grid g-3 sx-gifts mt-16">' + GIFTS.map(function (g) {
        var post = CR.giftPost[g[0]], st = post ? 'Content sent' : CR.gifts[g[0]] || g[3];
        return '<section class="card"><div class="card-head"><h3><i class="ph-duotone ph-gift"></i>' + esc(g[2]) + '</h3><span class="badge ' + (/Declined/.test(st) ? 'b-red' : /sent/.test(st) ? 'b-green' : /Accepted|Shipped/.test(st) ? 'b-blue' : 'b-amber') + '">' + esc(st) + '</span></div>' +
          X.kv([['From', esc(D.BIZ[g[1]].name)], ['Tracking', esc(g[4] || (st === 'Accepted' ? 'Brand is packing it' : '—'))], post ? ['Your content', '<a class="link" href="' + esc(post.url) + '" target="_blank" rel="noopener">' + esc(post.url.replace(/^https?:\/\//, '')) + '</a><small class="sx-what">Sent ' + esc(post.at) + '</small>'] : ['Content due', esc(g[5])]]) +
          (st === 'Offered' ? '<div class="row mt-12"><button type="button" class="btn btn-sm btn-primary" data-gf="' + g[0] + ':Accepted">Accept</button><button type="button" class="btn btn-sm btn-ghost" data-gf="' + g[0] + ':Declined">Decline</button></div>' : st === 'Declined' || st === 'Accepted' ? '' :
            '<div class="row mt-12">' + (g[3] === 'Shipped' ? '<button type="button" class="btn btn-sm btn-ghost" data-gf-tr="' + g[0] + '"><i class="ph-bold ph-truck"></i>Track parcel</button>' : '') + '<button type="button" class="btn btn-sm ' + (post || g[3] === 'Shipped' ? 'btn-ghost' : 'btn-primary') + '" data-gf-send="' + g[0] + '"><i class="ph-bold ph-' + (post ? 'pencil-simple' : 'paper-plane-tilt') + '"></i>' + (post ? 'Change link' : 'Send content') + '</button></div>') + '<p class="small muted mt-8">#ad still applies to gifted posts.</p></section>';
      }).join('') +
      '<section class="card card-soft sx-gshop"><div><h3 class="sx-h3"><i class="ph-duotone ph-heart"></i>My picks shop</h3><p class="small muted">Your own shop page with products you love from local businesses. ' + (n ? n + ' collection' + (n === 1 ? '' : 's') + ' in it now.' : 'It has no collections yet.') + '</p></div><div class="row"><a class="btn btn-sm btn-primary" href="' + L('sales-picks', '?from=gifts') + '">Open my picks shop</a><a class="btn btn-sm btn-ghost" href="' + shopUrl + '">View as customer</a></div></section></div>';
  };
  X.AFTER['sales-gifts'] = function () {
    var gift = function (id) { return GIFTS.filter(function (g) { return g[0] === id; })[0]; };
    var say = function (p) { CR.gifts[p[0]] = p[1]; save(); X.close(); X.toast(p[1] === 'Accepted' ? 'Accepted. Your address goes to the brand only for this parcel.' : 'Declined. The brand has been told.'); setTimeout(function () { location.reload(); }, 500); };
    $$('[data-gf]').forEach(function (b) { b.addEventListener('click', function () {
      var p = b.dataset.gf.split(':'); if (p[1] === 'Accepted') { say(p); return; }
      var g = gift(p[0]), m = X.open({ tag: 'Decline', title: 'Decline ' + esc(g[2]) + '?', body: '<p>We tell ' + esc(D.BIZ[g[1]].name) + ' that you don\'t want this gift, and they won\'t send it.</p>', foot: '<button type="button" class="btn btn-ghost" data-close>Keep it</button><button type="button" class="btn btn-danger" id="gf-no">Decline gift</button>' });
      $('#gf-no', m).addEventListener('click', function () { say(p); });
    }); });
    $$('[data-gf-tr]').forEach(function (b) { b.addEventListener('click', function () {
      var g = gift(b.dataset.gfTr), num = g[4].replace(/^Royal Mail /, '');
      X.open({ tag: 'Track parcel', title: esc(g[2]), body: X.kv([['Carrier', 'Royal Mail'], ['Tracking number', '<code>' + esc(num) + '</code>'], ['Expected', 'Sat 21 Mar 2026']]) + '<div class="tl-list mt-16">' + [['package', 'Packed by ' + D.BIZ[g[1]].name, '18 Mar 2026', 1], ['truck', 'On its way with Royal Mail', '19 Mar 2026', 1], ['house', 'Delivered', 'Not yet', 0]].map(function (t) { return '<div class="tl-item' + (t[3] ? ' done' : '') + '"><span class="tl-dot"><i class="ph-bold ph-' + t[0] + '"></i></span><div><b>' + esc(t[1]) + '</b><small>' + t[2] + '</small></div></div>'; }).join('') + '</div>', foot: '<button type="button" class="btn btn-ghost" data-copy="' + esc(num) + '"><i class="ph-bold ph-copy"></i>Copy number</button><button type="button" class="btn btn-primary" data-close>Close</button>' });
    }); });
    $$('[data-gf-send]').forEach(function (b) { b.addEventListener('click', function () {
      var g = gift(b.dataset.gfSend), was = CR.giftPost[g[0]];
      var m = X.open({ tag: 'Gift content', title: was ? 'Change your link' : 'Send your content', body: '<p class="small muted">' + esc(g[2]) + ' from ' + esc(D.BIZ[g[1]].name) + '. ' + esc(g[5]) + '.</p><div class="sx-form mt-12">' + inp('gf-u', 'Link to your post', was ? was.url : '', 'type="url" inputmode="url" placeholder="https://www.instagram.com/reel/..." autocomplete="off"') + '<div class="field"><label class="check"><input type="checkbox" id="gf-ad"' + (was ? ' checked' : '') + '><span>The post is labelled <b>#ad</b> or "Gifted".</span></label><span class="field-err" id="gf-ad-e" hidden></span></div></div>', foot: '<button type="button" class="btn btn-ghost" data-close>Cancel</button><button type="button" class="btn btn-primary" id="gf-go">' + (was ? 'Save link' : 'Send to the brand') + '</button>' });
      $('#gf-go', m).addEventListener('click', function () {
        var u = $('#gf-u', m).value.trim();
        if (!errs(m, [['gf-u', /^https?:\/\/[^\s.\/"<>]+(\.[^\s.\/"<>]+)+(\/[^\s"<>]*)?$/i.test(u) ? '' : 'Paste the full link to your post, starting with https://'], ['gf-ad', $('#gf-ad', m).checked ? '' : 'Label the post first, then tick this box.']])) return;
        CR.giftPost[g[0]] = { url: u, at: '20 Mar 2026' }; save(); X.log('gift', C.name + ' sent content for ' + g[2] + '.', '', C.name); X.close(); X.toast(was ? 'Link saved' : 'Sent. ' + D.BIZ[g[1]].name + ' can see your post now.'); setTimeout(function () { location.reload(); }, 500);
      });
    }); });
  };

  // ---------------------------------------------------------------- C15 · seller onboarding + seller view
  X.R['creator:sales-seller'] = function () {
    var done = CR.seller || 0, steps = [['Business details', 'Trading name, address and VAT status'], ['Payouts', 'Verify your bank with our payment provider'], ['First product', 'Add something you make or sell'], ['Terms', 'Returns, delivery and acceptance deadline']];
    var SL = CR.sell = CR.sell || {}, pd = SL[2] || { name: 'Handmade recipe cards (set of 12)', price: '14' }, info = [SL[0] && SL[0].name + ' · ' + SL[0].town + ', ' + SL[0].post + ' · ' + (SL[0].vat ? 'VAT ' + SL[0].vat : 'Not VAT registered'), SL[1] && SL[1].name + ' · ' + BANK, SL[2] && SL[2].name + ' · ' + money(SL[2].price) + ' · ' + SL[2].stock + ' in stock', SL[3] && 'Returns: ' + SL[3].ret + ' · Delivery: ' + SL[3].del];
    var own = [['SM-1', pd.name, money(pd.price), 'Paid · awaiting you', 'Accept by Sat 21 Mar, 10:15am'], ['SM-2', pd.name, money(pd.price), 'Dispatched', 'Royal Mail tracked']];
    return X.subnav('cr-more') + head({ title: 'Sell my own <span class="pk">products</span>', sub: 'Selling something of your own? Set up as a seller and you get a seller view for your own orders. Your creator earnings stay separate.' }) +
      '<div class="grid g-main mt-16"><section class="card"><div class="card-head"><h2><i class="ph-duotone ph-storefront"></i>Set up selling</h2><span class="badge ' + (done >= 4 ? 'b-green">Ready' : 'b-amber">' + done + ' of 4 done') + '</span></div><ol class="sx-steps">' + steps.map(function (s, i) { return '<li class="' + (i < done ? 'done' : '') + '"><b>' + s[0] + '</b><small>' + (i < done && info[i] ? esc(info[i]) : s[1]) + '</small>' + (i < done ? '<button type="button" class="link sx-sled" data-sl-ed="' + i + '" aria-label="Edit ' + s[0].toLowerCase() + '">Edit</button>' : '') + (i === done ? '<button type="button" class="btn btn-sm btn-primary mt-8" id="sl-next">' + (i === 1 ? 'Verify with our payment provider' : 'Complete') + '</button>' : '') + '</li>'; }).join('') + '</ol></section>' +
      '<section class="card"><div class="card-head"><h2><i class="ph-duotone ph-package"></i>Seller view: my orders</h2></div>' + (done >= 4 ? '<ul class="list">' + own.map(function (o) { return '<li class="li"><div class="li-main"><b>' + o[0] + ' · ' + esc(o[1]) + '</b><small>' + esc(o[2]) + ' · ' + esc(o[4]) + '</small></div><span class="badge ' + (/awaiting/.test(o[3]) ? 'b-amber' : 'b-blue') + '">' + o[3] + '</span></li>'; }).join('') + '</ul><p class="small muted mt-8">As the seller of these, you see the buyer\'s delivery details on each order. Only for your own products.</p>' : X.empty('lock-key', 'Your seller view opens once set-up is complete.')) + '</section></div>';
  };
  // each step opens its own form; it only counts as done once the details are filled in (QA C-192)
  X.AFTER['sales-seller'] = function () {
    var SL = CR.sell = CR.sell || {}, done = CR.seller || 0;
    var F = [
      { t: 'Business details', b: function (v) { return inp('sl-n', 'Trading name', v.name, 'maxlength="60" autocomplete="organization"') + inp('sl-a', 'Address', v.addr, 'maxlength="80" placeholder="House number and street" autocomplete="address-line1"') + '<div class="grid g-2">' + inp('sl-c', 'Town or city', v.town, 'maxlength="40" autocomplete="address-level2"') + inp('sl-p', 'Postcode', v.post, 'maxlength="8" placeholder="M1 1AE" autocomplete="postal-code"') + '</div>' + sel('sl-v', 'VAT status', ['Not VAT registered', 'VAT registered'], v.vat ? 'VAT registered' : 'Not VAT registered') + '<div id="sl-vw">' + inp('sl-vn', 'VAT number', v.vat, 'placeholder="GB123456789" autocomplete="off"') + '</div>'; },
        on: function (m) { var s = function () { $('#sl-vw', m).hidden = $('#sl-v', m).value !== 'VAT registered'; }; s(); $('#sl-v', m).addEventListener('change', s); },
        get: function (m, g) { var vat = g('sl-v') === 'VAT registered', vn = g('sl-vn').replace(/\s/g, '').toUpperCase(), pc = g('sl-p').toUpperCase().replace(/\s/g, '').replace(/(\d[A-Z]{2})$/, ' $1'); return [[['sl-n', g('sl-n').length < 2 ? 'Enter your trading name.' : ''], ['sl-a', g('sl-a').length < 5 ? 'Enter your address.' : ''], ['sl-c', g('sl-c').length < 2 || /\d/.test(g('sl-c')) ? 'Enter your town or city.' : ''], ['sl-p', /^[A-Z]{1,2}\d[A-Z\d]? \d[A-Z]{2}$/.test(pc) ? '' : 'Enter a full UK postcode, like M1 1AE.'], ['sl-vn', vat && !/^(GB)?\d{9}$/.test(vn) ? 'Enter your VAT number: 9 digits, like GB123456789.' : '']], { name: g('sl-n'), addr: g('sl-a'), town: g('sl-c'), post: pc, vat: vat ? vn : '' }]; } },
      { t: 'Payouts', go: 'Verify', b: function (v) { return '<p class="small">Money from your sales goes to <b>' + BANK + '</b>. Our payment provider checks that the account is yours.</p>' + inp('sl-h', 'Name on the account', v.name, 'maxlength="60" autocomplete="name"') + '<div class="field"><label class="check"><input type="checkbox" id="sl-ok"' + (v.name ? ' checked' : '') + '><span>This account belongs to me or my business.</span></label><span class="field-err" id="sl-ok-e" hidden></span></div>'; },
        get: function (m, g) { return [[['sl-h', g('sl-h').length < 3 || /\d/.test(g('sl-h')) ? 'Enter the name on the account.' : ''], ['sl-ok', $('#sl-ok', m).checked ? '' : 'Tick to confirm the account is yours.']], { name: g('sl-h') }]; } },
      { t: 'First product', b: function (v) { return inp('sl-i', 'Product name', v.name, 'maxlength="60" placeholder="e.g. Handmade recipe cards (set of 12)" autocomplete="off"') + '<div class="grid g-2">' + inp('sl-r', 'Price (£)', v.price, 'inputmode="decimal" placeholder="14.00" autocomplete="off"') + inp('sl-s', 'How many in stock', v.stock, 'inputmode="numeric" placeholder="20" autocomplete="off"') + '</div>'; },
        get: function (m, g) { var pr = g('sl-r').replace(/^£/, ''); return [[['sl-i', g('sl-i').length < 3 ? 'Enter the product name.' : ''], ['sl-r', /^\d+(\.\d{1,2})?$/.test(pr) && +pr > 0 && +pr <= 10000 ? '' : 'Enter a price in pounds, like 14.00.'], ['sl-s', /^\d{1,5}$/.test(g('sl-s')) && +g('sl-s') > 0 ? '' : 'Enter a whole number, 1 or more.']], { name: g('sl-i'), price: pr, stock: String(+g('sl-s')) }]; } },
      { t: 'Terms', b: function (v) { return sel('sl-t', 'Returns', ['14 days', '30 days', '60 days'], v.ret) + sel('sl-d', 'Delivery', ['1 to 2 working days', '3 to 5 working days', '5 to 10 working days'], v.del) + '<div class="field"><label class="check"><input type="checkbox" id="sl-ok"' + (v.ret ? ' checked' : '') + '><span>I\'ll accept or decline each order within 24 hours. After that, the buyer gets a full refund.</span></label><span class="field-err" id="sl-ok-e" hidden></span></div>'; },
        get: function (m, g) { return [[['sl-ok', $('#sl-ok', m).checked ? '' : 'Tick to agree to the 24-hour deadline.']], { ret: g('sl-t'), del: g('sl-d') }]; } }
    ];
    var step = function (i) {
      var f = F[i], isNew = i >= done, m = X.open({ tag: 'Set up selling', title: f.t, body: '<div class="sx-form">' + f.b(SL[i] || {}) + '</div>', foot: '<button type="button" class="btn btn-ghost" data-close>Cancel</button><button type="button" class="btn btn-primary" id="sl-go">' + (isNew ? f.go || 'Save and continue' : 'Save') + '</button>' });
      if (f.on) f.on(m);
      $('#sl-go', m).addEventListener('click', function () {
        var o = f.get(m, function (id) { return $('#' + id, m).value.trim().replace(/\s+/g, ' '); }); if (!errs(m, o[0])) return;
        SL[i] = o[1]; if (isNew) CR.seller = i + 1; save(); X.close(); X.toast(!isNew ? 'Saved' : i === 3 ? 'You\'re set up as a seller.' : f.t + ' done'); setTimeout(function () { location.reload(); }, 400);
      });
    };
    var b = $('#sl-next'); if (b) b.addEventListener('click', function () { step(done); });
    $$('[data-sl-ed]').forEach(function (e) { e.addEventListener('click', function () { step(+e.dataset.slEd); }); });
  };

  document.addEventListener('DOMContentLoaded', function () { setTimeout(function () {
    var own = null; try { own = JSON.parse(localStorage.getItem('st-cr-profile') || 'null'); } catch (e) { own = null; }
    if (own && (own.name || own.photo) && C.name === 'Sarah M.') return;   // Sarah's own saved name and photo stay (app.js has set them)
    $$('.acct img, .top-me img').forEach(function (i) { i.src = C.img; });
    var b = $('.acct b'); if (b) b.innerHTML = esc(C.name) + ' <i class="ph-fill ph-seal-check verified"></i>';
    var t = $('.top-me span'); if (t) t.textContent = C.name;
  }, 0); });
  X.FEED_IC = X.FEED_IC || { sale: 'shopping-bag', payout: 'bank', page: 'browser', code: 'ticket', proposal: 'handshake' };
  X.run();
})();
