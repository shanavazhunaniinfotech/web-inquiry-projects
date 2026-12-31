/* Sales & Bookings screens, part A: B1 home · B2–B7 Sales & performance · B8 order detail · B9 customer detail */
(function () {
  var X = window.SX, D = X.D, esc = X.esc, money = X.money, $ = X.$, $$ = X.$$, L = X.L;

  // ------------------------------------------------------------------ shared: accept / decline (home panel, inbox, order detail)
  function orderSummary(r) {
    return '<div class="sx-osum">' + X.bizMark(r.biz, 40) + '<div><b>' + esc(r.id) + ' · ' + esc(r.item) + '</b><small>' + esc(r.buyer) + ' · ' + money(r.paid) + ' paid · ' + esc(r.date) + '</small></div>' + X.stB(r) + '</div>';
  }
  X.decide = function (id, done) {
    var r = X.rec(id);
    if (r.st === 'timed-out') { X.open({ tag: 'Too late', title: esc(r.id) + ' has timed out', body: orderSummary(r) + '<p class="mt-12">The 24-hour deadline passed, so the order closed and a full refund was requested. Late acceptance isn\'t possible: only one change can succeed.</p>', foot: '<button type="button" class="btn btn-primary" data-close>OK</button>' }); return; }
    var appt = r.kind === 'appointment';
    var b = X.open({ tag: appt ? 'Booking request' : 'Paid · awaiting you', title: (appt ? 'Accept this booking?' : 'Accept or decline ' + esc(r.id)), body: orderSummary(r) +
      X.kv([[appt ? 'When' : 'Ordered', esc(r.date)], ['Respond by', '<b class="pk">' + esc(r.deadline || '') + '</b>'], ['Creator', r.creator ? D.CREATORS[r.creator].name + (r.code ? ' · ' + esc(r.code) : '') : 'No creator'], ['Money', appt ? 'No payment taken yet. The customer sees "Request received" until you accept.' : 'Paid in full. You can\'t withdraw anything until you accept and the order is delivered and its payout period ends.']]) +
      '<div class="field mt-12" id="sx-dec-why" hidden><label for="sx-dec-r">Why are you declining?</label><select class="select" id="sx-dec-r" aria-describedby="sx-dec-err"><option value="">Choose a reason</option><option>Out of stock in that size</option><option>Can\'t deliver in time</option><option>Can\'t offer that time</option><option>Other</option></select><span class="field-err" id="sx-dec-err" hidden>Choose why you\'re declining.</span><p class="hint">The ' + (appt ? 'customer' : 'buyer') + ' gets ' + (appt ? 'an email' : 'a full refund of ' + money(r.paid) + ', including delivery, and an email') + '. Fees never reduce their refund.</p></div>',
      foot: '<button type="button" class="btn btn-ghost" id="sx-dec-no"><i class="ph-bold ph-x"></i>Decline</button><button type="button" class="btn btn-primary" id="sx-dec-yes"><i class="ph-bold ph-check"></i>Accept</button>' });
    var declining = false;
    $('#sx-dec-no', b).addEventListener('click', function () {
      if (!declining) { declining = true; $('#sx-dec-why', b).hidden = false; this.innerHTML = '<i class="ph-bold ph-x"></i>Confirm decline'; this.className = 'btn btn-danger'; $('#sx-dec-r', b).focus(); return; }
      var why = $('#sx-dec-r', b).value;
      if (!why) { $('#sx-dec-err', b).hidden = false; $('#sx-dec-r', b).setAttribute('aria-invalid', 'true'); $('#sx-dec-r', b).focus(); return; }
      if (appt) { X.set(id, { st: 'cancelled', pay: 'none', reason: why }); X.log('booking', r.id + ' booking request declined (' + why + '). Customer emailed.', r.id); }
      else { X.set(id, { st: 'declined', pay: 'refund-requested', out: 'reversed', reason: why }); X.log('refund', r.id + ' declined (' + why + '). Full refund of ' + money(r.paid) + ' requested; commission reversed.', r.id); }
      var nr = X.rec(id);
      X.open({ tag: 'Declined', title: esc(r.id) + ' declined', body: '<p>' + (appt ? 'The slot is free again and the customer has been told.' : 'Stock is released and a <b>full refund of ' + money(r.paid) + '</b> has been requested. It shows as "Refund requested" until the payment provider confirms it.') + '</p><p class="mt-12">' + X.mailLink(appt ? 'booking-cancelled' : 'order-declined', nr) + '</p>', foot: '<button type="button" class="btn btn-primary" data-close>Done</button>' });
      if (done) done();
    });
    $('#sx-dec-yes', b).addEventListener('click', function () {
      if (appt) { X.set(id, { st: 'confirmed', pay: 'paid', paid: 15, due: r.list - 15 }); X.log('booking', r.id + ' booking accepted. Confirmation and Manage booking link sent.', r.id); }
      else { X.set(id, { st: 'accepted', out: 'pending' }); X.log('order', r.id + ' accepted by Neil D. Fulfilment started; payout clock starts on delivery.', r.id); }
      var nr = X.rec(id);
      X.open({ tag: 'Accepted', title: esc(r.id) + ' accepted', body: '<p>' + (appt ? 'The booking is confirmed and the time is held in your calendar.' : 'Recorded: Neil D., ' + esc(X.stamp()) + ', terms v3, order ' + esc(r.id) + '. Next: dispatch it and add tracking. The 14-day payout period starts when it\'s delivered.') + '</p><p class="mt-12">' + X.mailLink(appt ? 'booking-confirmed' : 'order-accepted', nr) + '</p>', foot: (appt ? '' : '<a class="btn btn-ghost" href="' + L('sales-inbox', '?id=' + r.id) + '">Add tracking</a>') + '<button type="button" class="btn btn-primary" data-close>Done</button>' });
      if (done) done();
    });
  };

  // ------------------------------------------------------------------ B1 · Sales & Bookings home
  function pending() {
    var out = [];
    X.all().filter(X.inBiz).forEach(function (r) {
      if (r.st === 'awaiting') out.push(['package', 'amber', '<b>' + esc(r.id) + ' is paid and waiting for you</b><small>' + esc(r.item) + ' · ' + money(r.paid) + ' · accept by ' + esc(r.deadline) + '</small>', '<button type="button" class="btn btn-sm btn-primary" data-decide="' + r.id + '">Accept or decline</button>']);
      if (r.st === 'request') out.push(['calendar-plus', 'amber', '<b>Booking request ' + esc(r.id) + '</b><small>' + esc(r.item) + ' · ' + esc(r.date) + ' · reply by ' + esc(r.deadline) + '</small>', '<button type="button" class="btn btn-sm btn-primary" data-decide="' + r.id + '">Review</button>']);
      if (r.st === 'new') out.push(['chat-circle-text', 'blue', '<b>Enquiry ' + esc(r.id) + ' to review</b><small>' + esc(r.buyer) + ' · ' + esc(r.item) + ' · review by ' + esc(r.deadline) + '</small>', '<a class="btn btn-sm btn-ghost" href="' + L('sales-enquiries', '?id=' + r.id) + '">Review</a>']);
      if (r.pay === 'refund-requested') out.push(['arrow-u-up-left', 'red', '<b>Refund for ' + esc(r.id) + ' in progress</b><small>' + money(r.paid) + ' requested · waiting for the payment provider</small>', '<a class="btn btn-sm btn-ghost" href="' + L('sales-refunds') + '">Track</a>']);
    });
    if (X.biz() === 'all' || X.biz() === 'spring') out.push(['handshake', 'purple', '<b>2 creator proposals to approve</b><small>Maya R. sent a new page version · Sarah M. proposed HALO-VIP</small>', '<a class="btn btn-sm btn-ghost" href="' + L('sales-proposals') + '">Review</a>']);
    if (X.biz() === 'all' || X.biz() === 'grind') out.push(['qr-code', 'blue', '<b>AISHA15 is waiting for store verification</b><small>Run a test claim at the till to switch on sharing</small>', '<a class="btn btn-sm btn-ghost" href="' + L('sales-code', '?c=AISHA15') + '">Test</a>']);
    return out;
  }
  var SEED_FEED = [
    ['order', 'MAYA10 was used on ST-101. £90.00 paid. £9.00 commission pending.', 'ST-101', '1 Mar 2026, 10:14'],
    ['delivery', 'ST-101 delivered on 4 March. Expected release on 18 March.', 'ST-101', '4 Mar 2026, 15:02'],
    ['available', '£9.00 commission is ready to withdraw. View earnings.', 'ST-101', '18 Mar 2026, 00:01'],
    ['booking', 'HH-2041 moved by the customer from Tue 7 Apr to Fri 10 Apr 2026. £15.00 deposit carried forward, £50.00 due.', 'HH-2041', '19 Mar 2026, 18:40'],
    ['refund', 'ST-108 part refund of £45.00. Commission cut to £4.50, platform fee to £2.25.', 'ST-108', '12 Mar 2026, 11:20'],
    ['booking', 'HB-2042 no-show recorded. Deposit kept; no creator reward.', 'HB-2042', '16 Mar 2026, 10:35'],
    ['payout', 'Payout SET-0313 of £612.40 sent to Barclays •••• 4821.', '', '13 Mar 2026, 09:00'],
    ['order', 'ST-104 paid. Ben\'s code BEN10; Maya recorded as an assist.', 'ST-104', '20 Mar 2026, 13:40']
  ];
  var FEED_IC = { order: 'shopping-bag', delivery: 'truck', available: 'coins', booking: 'calendar-check', refund: 'arrow-u-up-left', payout: 'bank', store: 'plugs', replay: 'arrows-clockwise', payfail: 'credit-card', timeout: 'timer', export: 'download-simple', code: 'ticket', page: 'browser', enquiry: 'chat-circle-text' };
  function feed() {
    var log = X.ST.log.map(function (l) { return [l.type, l.text, l.ref, l.at, l.by]; });
    return log.concat(SEED_FEED);
  }
  X.feed = feed; X.FEED_IC = FEED_IC;
  function feedRow(f) {
    var r = f[2] && X.rec(f[2]);
    return '<li class="li" data-type="' + esc(f[0]) + '" data-camp="' + esc(r ? r.camp : '') + '"><div class="li-ic sx-fic"><i class="ph-duotone ph-' + (FEED_IC[f[0]] || 'bell') + '"></i></div><div class="li-main"><b>' + esc(f[1]) + '</b><small>' + esc(f[3]) + (f[4] ? ' · by ' + esc(f[4]) : '') + (r ? ' · ' + esc(r.id) : '') + '</small></div>' + (r ? '<a class="btn btn-xs btn-ghost" href="' + L(r.kind === 'appointment' ? 'sales-booking' : 'sales-order', '?id=' + r.id) + '">Open</a>' : (f[0] === 'available' || f[0] === 'payout' ? '<a class="btn btn-xs btn-ghost" href="' + L('sales-statements') + '">View earnings</a>' : '')) + '</li>';
  }
  X.feedRow = feedRow;

  X.R.sales = function () {
    var all = X.all().filter(X.inBiz), sales = all.filter(function (r) { return X.last30(r) && X.isSale(r); }), p = pending(), money_ok = X.canMoney();
    var paid = sales.reduce(function (a, r) { return a + r.paid; }, 0), comm = all.filter(function (r) { return r.creator && (r.out === 'pending' || r.out === 'available'); }).reduce(function (a, r) { return a + r.comm; }, 0);   // the same money as the Commissions page (QA B-166)
    var upcoming = all.filter(function (r) { return ['confirmed', 'request'].indexOf(r.st) > -1 && r.ts >= 20260320 && r.kind !== 'order'; }).length;
    var draft = null; try { draft = JSON.parse(localStorage.getItem('st-sx-camp') || 'null'); } catch (e) { draft = null; }
    return X.head({ title: 'Sales <span class="pk">&amp; bookings</span>', sub: 'Everything customers buy, book, claim or enquire about through your creators, in one place.', actions: '<a class="btn btn-primary" href="../campaign-new/"><i class="ph-bold ph-plus"></i>Create campaign</a>' }) +
      '<div class="grid g-4 mt-16">' +
      (money_ok ? stat('shopping-bag', '', 'Paid orders and bookings', sales.length, 'Last 30 days · accepted, not fully refunded', L('sales-orders', '?f=paid')) + stat('currency-gbp', 'green', 'Paid by buyers', money(paid), 'Last 30 days · before refunds · ' + sales.length + ' paid orders and bookings', L('sales-performance', '#transactions')) +
      stat('hand-coins', 'purple', 'Creator commission', money(comm), 'Pending and available, as in Commissions', L('sales-commissions')) : stat('lock-key', '', 'Sales totals', 'Hidden', 'Only the owner and finance can see sales totals') + stat('lock-key', '', 'Commission', 'Hidden', 'Only the owner and finance can see payouts')) + stat('calendar-check', 'blue', 'Upcoming bookings', upcoming, 'Appointments, tables and tickets', L('sales-calendar')) + '</div>' +
      (draft && draft.step && ['live', 'scheduled'].indexOf(draft.status) < 0 ? '<div class="card mt-16 sx-draft"><div class="li-ic"><i class="ph-duotone ph-floppy-disk"></i></div><div class="li-main"><b>' + ({ awaiting: 'Waiting for the creator', approved: 'Approved, ready to publish' }[draft.status] || 'Draft campaign') + ': ' + esc(draft.title || 'New sales campaign') + '</b><small>Saved ' + esc(draft.saved || '') + ' · step ' + draft.step + ' of 6</small></div><a class="btn btn-sm btn-primary" href="../campaign-new/?sales=1&camp=' + encodeURIComponent(draft.id) + '#sx-' + draft.step + '">' + ({ awaiting: 'Open', approved: 'Publish' }[draft.status] || 'Resume') + '</a></div>' : '') +
      '<div class="grid g-main mt-16"><section class="card"><div class="card-head"><h2><i class="ph-duotone ph-bell-ringing"></i>Needs your action <span class="badge b-pink no-dot">' + p.length + '</span></h2></div>' +
      (p.length ? '<ul class="list sx-actions" data-paginate="6" data-noun="actions" data-pg-compact>' + p.map(function (a) { return '<li class="li"><div class="li-ic sx-ic-' + a[1] + '"><i class="ph-duotone ph-' + a[0] + '"></i></div><div class="li-main">' + a[2] + '</div>' + a[3] + '</li>'; }).join('') + '</ul>' : X.empty('check-circle', 'Nothing waiting. You\'re all caught up.')) + '</section>' +
      '<section class="card"><div class="card-head"><h2><i class="ph-duotone ph-pulse"></i>Live activity</h2><a class="link" href="' + L('sales-performance') + '#activity">All activity</a></div><ul class="list sx-feed" data-paginate="5" data-noun="events" data-pg-compact>' + feed().map(feedRow).join('') + '</ul></section></div>' +
      '<section class="card mt-16"><div class="card-head"><h2><i class="ph-duotone ph-path"></i>Try the demonstrations</h2><span class="small muted">For the demo only, removed before launch</span></div><ol class="sx-demos">' +
      [['One builder for a product sale and a salon booking', '../campaign-new/', 'Create campaign → Buy, then Book'], ['A paid order declined → full refund', L('sales-inbox', '?id=ST-104'), 'Order inbox → ST-104 → Decline'], ['A customer reschedule: £15.00 carried forward, £50.00 due', L('sales-booking', '?id=HH-2041'), 'Booking HH-2041'], ['A code and a page visit count as one sale', L('sales-page-report', '?p=maya-spring'), 'Page shows 2, code shows 3, campaign total 3'], ['MAYA10 filter = 3 orders / £297.00 / £29.70', L('sales-performance', '?code=MAYA10'), 'Sales & performance, filtered'], ['7/14/30-day withdrawal block, with the reason', L('sales-statements'), 'Statements → Withdraw']]
        .map(function (d, i) { return '<li><a href="' + d[1] + '"><span class="n">' + (i + 1) + '</span><span><b>' + d[0] + '</b><small>' + d[2] + '</small></span><i class="ph-bold ph-arrow-right"></i></a></li>'; }).join('') + '</ol></section>' +
      '<div class="grid g-4 mt-16 sx-tiles">' + [['package', 'Orders & bookings', 'sales-orders', 'One list for orders, appointments, tables, tickets and enquiries'], ['calendar-dots', 'Calendar', 'sales-calendar', 'Day, week, list and staff views'], ['tag', 'Catalogue & pages', 'sales-catalogue', 'Products, services, events, vouchers, bundles'], ['wallet', 'Money', 'sales-statements', 'Statements, withdrawals and commissions']]
        .map(function (t) { return '<a class="card sx-tile" href="' + L(t[2]) + '"><i class="ph-duotone ph-' + t[0] + '"></i><b>' + t[1] + '</b><small>' + t[3] + '</small></a>'; }).join('') + '</div>';
  };
  function stat(ic, cls, label, val, foot, href) { return '<' + (href ? 'a href="' + href + '"' : 'div') + ' class="stat"><div class="stat-ic ' + cls + '"><i class="ph-duotone ph-' + ic + '"></i></div><div><div class="stat-label">' + label + '</div><div class="stat-val">' + val + '</div><div class="stat-foot">' + foot + '</div></div></' + (href ? 'a' : 'div') + '>'; }
  X.stat = stat;
  document.addEventListener('click', function (e) { var d = e.target.closest('[data-decide]'); if (d) X.decide(d.dataset.decide); });

  // ------------------------------------------------------------------ B2–B7 · Sales & performance
  var F_DEF = { date: '30', creator: '', camp: '', product: '', code: '', page: '', platform: '', cust: '', status: '', pay: '', out: '', q: '' };
  var DATES = { '30': ['Last 30 days', '19 Feb – 20 Mar 2026', 20260219], '7': ['Last 7 days', '14 – 20 Mar 2026', 20260314], 'month': ['This month', '1 – 20 Mar 2026', 20260301], '90': ['Last 3 months', '21 Dec 2025 – 20 Mar 2026', 20251221] };
  function F() { return Object.assign({}, F_DEF, X.ST.f); }
  function setF(k, v) { X.ST.f[k] = v; X.save(); }
  function base() { return X.all().filter(function (r) { return X.inBiz(r) && ['order', 'ticket', 'appointment'].indexOf(r.kind) > -1; }); }
  function platformOf(r) { return /Instagram/.test(r.ch) ? 'Instagram' : /TikTok/.test(r.ch) ? 'TikTok' : /LinkedIn/.test(r.ch) ? 'LinkedIn' : /QR/.test(r.ch) ? 'QR' : 'Direct / code only'; }
  function filtered() {
    var f = F(), from = DATES[f.date][2], q = f.q.trim().toLowerCase();
    return base().filter(function (r) {
      var d = X.paidOn(r); return d >= from && d <= 20260320 && (!f.creator || r.creator === f.creator) && (!f.camp || r.camp === f.camp) && (!f.product || r.item === f.product) && (!f.code || r.code === f.code) &&
        (!f.page || r.page === f.page) && (!f.platform || platformOf(r) === f.platform) && (!f.cust || (f.cust === 'new' ? r.isNew : !r.isNew)) && (!f.status || r.st === f.status) && (!f.pay || r.pay === f.pay) && (!f.out || r.out === f.out) &&
        (!q || (r.id + ' ' + r.buyer + ' ' + r.item + ' ' + (r.code || '')).toLowerCase().indexOf(q) > -1);
    });
  }
  var LBL = { creator: 'Creator', camp: 'Campaign', product: 'Product', code: 'Code', page: 'Page', platform: 'Platform', cust: 'Customers', status: 'Order status', pay: 'Payment', out: 'Payout', q: 'Search' };
  function valLabel(k, v) { return k === 'creator' ? D.CREATORS[v].name : k === 'page' ? D.PAGES[v].name : k === 'cust' ? (v === 'new' ? 'New' : 'Returning') : k === 'status' ? (X.STL[v] || [v])[0] : k === 'pay' ? (X.PAYL[v] || [v])[0] : k === 'out' ? (X.OUTL[v] || [v])[0] : v; }
  function filterText() { var f = F(); return [DATES[f.date][0]].concat(Object.keys(LBL).filter(function (k) { return f[k]; }).map(function (k) { return LBL[k] + ': ' + valLabel(k, f[k]); })).join(' · '); }
  X.filterText = filterText;
  function opts(k, list, f) { return '<option value="">' + ({ creator: 'All creators', camp: 'All campaigns', product: 'All products', code: 'All codes', page: 'All pages', platform: 'All platforms', cust: 'New and returning', status: 'Any order status', pay: 'Any payment status', out: 'Any payout status' })[k] + '</option>' + list.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (f[k] === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join(''); }
  function uniq(fn) { var s = {}; base().forEach(function (r) { var v = fn(r); if (v && v[0]) s[v[0]] = v[1]; }); return Object.keys(s).sort().map(function (k) { return [k, s[k]]; }); }
  function filterBar() {
    var f = F();
    var sel = function (k, list, more) { return '<label class="sx-f' + (more ? ' sx-f-more' : '') + '"><span>' + LBL[k] + '</span><select class="select" data-f="' + k + '">' + opts(k, list, f) + '</select></label>'; };
    return '<section class="card sx-filters" aria-label="Filters"><div class="sx-fgrid">' +
      '<label class="sx-f"><span>Dates</span><select class="select" data-f="date">' + Object.keys(DATES).map(function (k) { return '<option value="' + k + '"' + (f.date === k ? ' selected' : '') + '>' + DATES[k][0] + '</option>'; }).join('') + '</select></label>' +
      sel('creator', uniq(function (r) { return r.creator && [r.creator, D.CREATORS[r.creator].name]; })) + sel('camp', uniq(function (r) { return r.camp && [r.camp, r.camp]; })) + sel('code', uniq(function (r) { return r.code && [r.code, r.code]; })) +
      sel('page', uniq(function (r) { return r.page && [r.page, D.PAGES[r.page].name]; })) + sel('product', uniq(function (r) { return [r.item, r.item]; }), 1) + sel('platform', uniq(function (r) { return [platformOf(r), platformOf(r)]; }), 1) +
      sel('cust', [['new', 'New customers'], ['returning', 'Returning customers']], 1) + sel('status', uniq(function (r) { return [r.st, X.STL[r.st][0]]; }), 1) + sel('pay', uniq(function (r) { return [r.pay, X.PAYL[r.pay][0]]; }), 1) + sel('out', uniq(function (r) { return [r.out, X.OUTL[r.out][0]]; }), 1) +
      '<label class="sx-f sx-f-more sx-f-q"><span>Customer or order search</span><input class="input" type="search" data-f="q" value="' + esc(f.q) + '" placeholder="ST-101, Sarah J., store ref…"></label></div>' +
      '<div class="sx-fbar"><button type="button" class="btn btn-sm btn-ghost" id="sx-more" aria-expanded="false"><i class="ph-bold ph-sliders-horizontal"></i>More filters</button><div class="sx-active" id="sx-active"></div>' +
      '<div class="sx-fbtns"><select class="select sx-views" id="sx-views" aria-label="Saved views"><option value="">Saved views (' + X.ST.views.length + ')</option>' + X.ST.views.map(function (v, i) { return '<option value="' + i + '">' + esc(v.name) + '</option>'; }).join('') + '</select><button type="button" class="btn btn-sm btn-ghost" id="sx-save-view"><i class="ph-bold ph-bookmark-simple"></i>Save view</button></div></div></section>';
  }
  function activeChips() {
    var f = F(), ks = Object.keys(LBL).filter(function (k) { return f[k]; });
    return ks.map(function (k) { return '<button type="button" class="chip is-on sx-fchip" data-clear="' + k + '">' + LBL[k] + ': ' + esc(valLabel(k, f[k])) + ' <i class="ph-bold ph-x"></i></button>'; }).join('') + (ks.length ? '<button type="button" class="link" data-clear="all">Clear all</button>' : '<span class="small muted">No filters. Showing everything you can see.</span>');
  }
  function sum(list, fn) { return list.reduce(function (a, r) { return a + fn(r); }, 0); }
  function weekOf(ts) { return ts < 20260302 ? 0 : ts < 20260309 ? 1 : ts < 20260316 ? 2 : 3; }
  function overview(list) {
    var f = F(), S = list.filter(X.isSale);
    var pages = Object.keys(D.PAGES).map(function (k) { return D.PAGES[k]; }).filter(function (p) { return (X.biz() === 'all' || p.biz === X.biz()) && (!f.page || p.id === f.page) && (!f.creator || p.creator === f.creator) && (!f.code || D.CREATORS[p.creator].code === f.code); });
    var visits = sum(pages, function (p) { return p.visits; }), viaPage = S.filter(function (r) { return r.page && pages.some(function (p) { return p.id === r.page; }); }).length;
    var net = sum(S, function (r) { return r.paid - (r.refund || 0); });
    var wk = [0, 0, 0, 0], rf = [0, 0, 0, 0];
    S.forEach(function (r) { var w = weekOf(X.paidOn(r)); wk[w] += r.paid; if (r.refund) rf[w] += r.refund; });
    list.forEach(function (r) { if (r.pay === 'refunded' || r.pay === 'refund-requested') rf[weekOf(X.paidOn(r))] += r.paid; });
    var mx = Math.max.apply(null, wk.concat(rf).concat([1]));
    var rank = function (key, name) { var m = {}; S.forEach(function (r) { var k = r[key]; if (!k) return; m[k] = (m[k] || 0) + r.paid - (r.refund || 0); }); var a = Object.keys(m).map(function (k) { return [name(k), m[k]]; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 5); var top = a.length ? a[0][1] : 1; return a.length ? '<div class="hbars hbars--top">' + a.map(function (x) { return '<div class="hbar"><span>' + esc(x[0]) + '</span><div class="bar"><span style="--w:' + Math.max(6, x[1] / top * 100) + '%"></span></div><b>' + money(x[1]) + '</b></div>'; }).join('') + '</div>' : X.empty('chart-bar', 'No sales match these filters.'); };
    var codeOnly = S.filter(function (r) { return r.code && !r.page; }).length, assisted = list.filter(function (r) { return r.assist; }).length;
    var costs = sum(S, function (r) { return r.comm + (r.list - r.paid) + X.fee(r); }), nNew = S.filter(function (r) { return r.cust && r.isNew; }).length, nRet = S.filter(function (r) { return r.cust && !r.isNew; }).length, nUnk = S.length - nNew - nRet;
    var bk = sum(pages, function (p) { return p.baskets || 0; }), co = sum(pages, function (p) { return p.checkouts || 0; });
    return '<div class="grid g-4">' + stat('shopping-bag', '', 'Paid orders and bookings', S.length, 'Accepted, not fully refunded') + stat('tag', 'amber', 'Discounts', money(sum(S, function (r) { return r.list - r.paid; })), 'Shown apart from sales') +
      stat('currency-gbp', 'green', 'Paid by buyers', money(sum(S, function (r) { return r.paid; })), 'Before refunds') + stat('hand-coins', 'purple', 'Commission', money(sum(S, function (r) { return r.comm; })), 'From these orders and bookings') + '</div>' +
      '<div class="grid g-main mt-16"><section class="card sx-chart"><div class="card-head"><h2><i class="ph-duotone ph-chart-bar"></i>Sales and refunds by week</h2><span class="sx-legend"><span><i style="background:var(--pink)"></i>Sales</span><span><i style="background:#FFB3D6"></i>Refunds</span></span></div>' +
      (!wk.concat(rf).some(Boolean) ? X.empty('chart-bar', 'No sales or refunds in these weeks for the filters you chose.') : '<p class="small muted sx-chart-note">Each pair of bars is one week: money paid by buyers, and money refunded.</p><div class="sx-bars" role="img" aria-label="Sales and refunds by week">' + ['23 Feb', '2 Mar', '9 Mar', '16 Mar'].map(function (l, i) { return '<div class="sx-bcol"><div class="sx-bpair"><span style="height:' + (wk[i] / mx * 100) + '%" title="Sales ' + money(wk[i]) + '"><em>' + (wk[i] ? money(wk[i]) : '') + '</em></span><span class="rf" style="height:' + (rf[i] / mx * 100) + '%" title="Refunds ' + money(rf[i]) + '"></span></div><small>w/c ' + l + '</small></div>'; }).join('') + '</div>') + '</section>' +
      '<section class="card"><div class="card-head"><h2><i class="ph-duotone ph-funnel"></i>Beside the sales</h2></div>' + X.kv([['Tracked visits', visits ? visits.toLocaleString('en-GB') : 'No data'], ['Link conversion', visits ? (viaPage / visits * 100).toFixed(1) + '% <small class="muted">(' + viaPage + ' page orders ÷ ' + visits + ' visits)</small>' : 'No data'], ['Average order value', S.length ? money(net / S.length) + ' <small class="muted">(' + money(net) + ' ÷ ' + S.length + ')</small>' : 'No data'], ['New / returning', S.length ? nNew + ' new · ' + nRet + ' returning · ' + nUnk + ' unknown <small class="muted">by verified customer ID, never by name</small>' : 'No data'], ['Baskets abandoned', bk ? (bk - co) + ' <small class="muted">left for 24 hours without checkout (' + bk + ' baskets)</small>' : 'No data'], ['Total costs', S.length ? money(costs) + ' <small class="muted">commission + discounts + 5% fee</small>' : 'No data'], ['Return on spend', costs ? (net / costs).toFixed(1) + '× <small class="muted">(' + money(net) + ' ÷ ' + money(costs) + ')</small>' : 'No data'], ['Code-only orders', codeOnly + ' <small class="muted">shown apart from page orders</small>'], ['Assisted orders', assisted + ' <small class="muted">not counted twice</small>']]) + '</section></div>' +
      '<div class="grid g-2 mt-16"><section class="card"><div class="card-head"><h2><i class="ph-duotone ph-package"></i>Products by net sales</h2></div>' + rank('item', function (k) { return k; }) + '</section><section class="card"><div class="card-head"><h2><i class="ph-duotone ph-users-three"></i>Creators by net sales</h2></div>' + rank('creator', function (k) { return D.CREATORS[k].name; }) + '</section></div>';
  }
  function codesPane() {
    var f = F(), codes = D.CODES.filter(function (c) { return (X.biz() === 'all' || c.biz === X.biz()) && (!f.creator || c.creator === f.creator) && (!f.code || c.code === f.code) && (!f.camp || c.camp === f.camp); });
    var pages = Object.keys(D.PAGES).map(function (k) { return D.PAGES[k]; }).filter(function (p) { return (X.biz() === 'all' || p.biz === X.biz()) && (!f.page || p.id === f.page) && (!f.creator || p.creator === f.creator); });
    var stc = function (s) { return s === 'Live' ? 'b-green' : s === 'Paused' || s === 'Expired' ? 'b-red' : s === 'Draft' ? '' : 'b-amber'; };
    return '<section class="card card-pad-0"><div class="card-head sx-pad"><h2><i class="ph-duotone ph-ticket"></i>Codes</h2><a class="btn btn-sm btn-primary" href="../campaign-new/"><i class="ph-bold ph-plus"></i>Create an offer</a></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Code</th><th>Creator</th><th>Status</th><th>Uses</th><th>Buyers</th><th>First purchases</th><th>Refunded</th><th>Discount cost</th><th>Net sales</th><th>Commission</th><th></th></tr></thead><tbody data-paginate="6" data-noun="codes">' +
      codes.map(function (c) { var st = (X.ST.codeSt || {})[c.code] || c.st; return '<tr><td><a class="strong link" href="' + L('sales-code', '?c=' + c.code) + '">' + esc(c.code) + '</a><small class="sx-sub">' + esc(c.off) + '</small></td><td>' + X.who(c.creator, false) + '</td><td><span class="badge ' + stc(st) + '">' + esc(st) + '</span></td><td class="num">' + c.uses + '</td><td class="num">' + c.buyers + '</td><td class="num">' + c.first + '</td><td class="num">' + c.refunded + '</td><td class="num">' + money(c.disc) + '</td><td class="num">' + money(c.net) + '</td><td class="num">' + money(c.comm) + '</td><td class="sx-acts"><a class="btn btn-xs btn-ghost" href="' + L('sales-code', '?c=' + c.code) + '">Open</a></td></tr>'; }).join('') + '</tbody></table></div></section>' +
      '<section class="card card-pad-0 mt-16"><div class="card-head sx-pad"><h2><i class="ph-duotone ph-browser"></i>Pages</h2><a class="link" href="' + L('sales-landing') + '">Manage pages</a></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Page</th><th>Status</th><th>Visits</th><th>Baskets</th><th>Checkouts</th><th>Paid orders</th><th>Conversion</th><th></th></tr></thead><tbody data-paginate="6" data-noun="pages">' +
      pages.map(function (p) { return '<tr><td><a class="strong link" href="' + L('sales-page-report', '?p=' + p.id) + '">' + esc(p.name) + '</a><small class="sx-sub">' + esc(p.url) + ' · ' + p.ver + '</small></td><td><span class="badge ' + (p.status === 'Live' ? 'b-green' : 'b-amber') + '">' + esc(p.status) + '</span></td><td class="num">' + (p.visits || 'No data') + '</td><td class="num">' + (p.book ? 'Not tracked' : p.baskets || 'No data') + '</td><td class="num">' + (p.book ? 'Not tracked' : p.checkouts || 'No data') + '</td><td class="num">' + p.orders + '</td><td class="num">' + p.conv + '</td><td class="sx-acts"><a class="btn btn-xs btn-ghost" href="' + L('sales-page-report', '?p=' + p.id) + '">Report</a></td></tr>'; }).join('') + '</tbody></table></div></section>';
  }
  function txRows(list) {
    return list.map(function (r) { return '<tr><td><a class="strong link" href="' + L(r.kind === 'appointment' ? 'sales-booking' : 'sales-order', '?id=' + r.id) + '">' + esc(r.id) + '</a><small class="sx-sub">' + esc(X.KIND[r.kind]) + '</small></td><td>' + (r.cust ? '<a class="link" href="' + L('sales-customer', '?id=' + r.cust) + '">' + esc(r.buyer) + '</a>' : esc(r.buyer)) + '</td><td>' + esc(r.item) + '</td><td class="num">' + money(r.list) + '</td><td class="num">' + money(r.paid) + '</td><td class="num">' + money(r.comm) + '</td><td>' + X.stB(r) + '</td><td>' + X.outB(r) + '</td></tr>'; }).join('');
  }
  function txPane(list) {
    var S = list.filter(X.isSale);
    return '<section class="card card-pad-0"><div class="tbl-wrap"><table class="tbl sx-tx"><thead><tr><th>Order</th><th>Buyer</th><th>Product</th><th>List price</th><th>Paid</th><th>Creator earns</th><th>Status</th><th>Payout</th></tr></thead><tbody data-paginate="8" data-noun="transactions">' + txRows(list) + '</tbody>' +
      '<tfoot><tr><td><b>Total</b><small class="sx-sub">paid sales only</small></td><td>' + new Set(S.map(function (r) { return r.cust; })).size + ' buyers</td><td>' + S.length + ' items</td><td class="num"><b>' + money(sum(S, function (r) { return r.list; })) + '</b></td><td class="num"><b>' + money(sum(S, function (r) { return r.paid; })) + '</b></td><td class="num"><b>' + money(sum(S, function (r) { return r.comm; })) + '</b></td><td colspan="2"></td></tr></tfoot></table></div></section>';
  }
  function custPane(list) {
    var m = {};
    list.filter(function (r) { return r.cust; }).forEach(function (r) { var c = m[r.cust] = m[r.cust] || { id: r.cust, name: r.buyer, biz: r.biz, last: '', isNew: r.isNew && !D.PAST[r.cust] }; c.last = r.date; });
    Object.keys(m).forEach(function (k) { var t = X.custTotals(k); m[k].n = t.n; m[k].spend = t.net; m[k].ref = t.ref; });   // the same totals as Customers (QA B-167)
    var rows = Object.keys(m).map(function (k) { return m[k]; }).sort(function (a, b) { return b.spend - a.spend; });
    return '<p class="note mb-12"><i class="ph-duotone ph-lock-key"></i>Seller only. The filters choose who is listed; the totals are for all their orders with your businesses. New = first purchase or booking. Returning = bought or booked before. Creators never see this tab.</p><section class="card card-pad-0"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Customer</th><th>Business</th><th>Paid orders</th><th>Net spend</th><th>Refunds</th><th>Type</th><th>Latest</th></tr></thead><tbody data-paginate="8" data-noun="customers">' +
      rows.map(function (c) { return '<tr><td><a class="strong link" href="' + L('sales-customer', '?id=' + c.id) + '">' + esc(c.name) + '</a><small class="sx-sub">' + c.id + '</small></td><td>' + esc(D.BIZ[c.biz].name) + '</td><td class="num">' + c.n + '</td><td class="num">' + money(c.spend) + '</td><td class="num">' + money(c.ref) + '</td><td>' + (c.isNew ? '<span class="badge b-blue">New</span>' : '<span class="badge b-green">Returning</span>') + '</td><td>' + esc(c.last) + '</td></tr>'; }).join('') + '</tbody></table></div></section>';
  }
  var SETTLE = [['SET-0313', '13 Mar 2026', 612.4, ['ST-089', 'ST-092', 'ST-095', 'HB-1988']], ['SET-0306', '6 Mar 2026', 418.75, ['ST-071', 'ST-077', 'TK-488']], ['SET-0227', '27 Feb 2026', 902.1, ['ST-052', 'ST-060', 'ST-063', 'HB-1950', 'HB-1961']]];
  X.SETTLE = SETTLE;
  function earnPane(list) {
    var share = function (r) { return r.paid - (r.refund || 0) - r.comm - X.fee(r); };
    var by = function (o) { return sum(list.filter(function (r) { return r.out === o && X.isSale(r); }), share); };
    return '<div class="grid g-4">' + stat('hourglass-medium', 'amber', 'Pending', money(by('pending')), 'Inside the payout period') + stat('coins', 'green', 'Available', money(by('available')), 'Ready to withdraw') + stat('bank', 'blue', 'Withdrawn', money(1933.25), 'Last 3 months') + stat('warning-circle', '', 'Disputed or on hold', money(by('on-hold')), 'Nothing on hold') + '</div>' +
      '<section class="card card-pad-0 mt-16"><div class="card-head sx-pad"><h2><i class="ph-duotone ph-receipt"></i>Settlements</h2><a class="link" href="' + L('sales-statements') + '">Statements &amp; withdrawals</a></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Settlement</th><th>Paid</th><th>Order lines</th><th>Amount</th><th>Status</th><th></th></tr></thead><tbody data-paginate="6" data-noun="settlements">' +
      SETTLE.map(function (s) { return '<tr><td><b>' + s[0] + '</b></td><td>' + s[1] + '</td><td class="num">' + s[3].length + '</td><td class="num">' + money(s[2]) + '</td><td><span class="badge b-green">Paid</span></td><td><button type="button" class="btn btn-xs btn-ghost" data-settle="' + s[0] + '">Reconcile</button></td></tr>'; }).join('') + '</tbody></table></div></section>';
  }
  function actPane() {
    var f = feed(), types = {}; f.forEach(function (x) { types[x[0]] = 1; });
    return '<div class="grid g-main"><section class="card"><div class="card-head"><h2><i class="ph-duotone ph-pulse"></i>Activity</h2><div class="toolbar"><select class="select" id="sx-act-type" aria-label="Event type"><option value="">All events</option>' + Object.keys(types).map(function (t) { return '<option value="' + t + '">' + t.charAt(0).toUpperCase() + t.slice(1) + '</option>'; }).join('') + '</select><select class="select" id="sx-act-camp" aria-label="Campaign"><option value="">All campaigns</option><option>Spring Edit</option><option>Halo spring slots</option><option>Weekend brunch</option></select></div></div><ul class="list sx-feed" id="sx-act" data-paginate="8" data-noun="events">' + f.map(feedRow).join('') + '</ul></section>' +
      '<section class="card"><div class="card-head"><h2><i class="ph-duotone ph-file-text"></i>Reports generated</h2></div>' + (X.ST.exports.length ? '<ul class="list" data-paginate="5" data-noun="reports" data-pg-compact>' + X.ST.exports.map(function (e) { return '<li class="li"><div class="li-ic"><i class="ph-duotone ph-file-csv"></i></div><div class="li-main"><b>' + esc(e.report) + '</b><small>' + esc(e.rows) + ' rows · ' + esc(e.by) + ' · ' + esc(e.at) + '</small></div></li>'; }).join('') + '</ul>' : X.empty('file-text', 'No reports yet. Use Export on any tab.')) +
      '<p class="note mt-12"><i class="ph-duotone ph-bell-simple"></i>Alerts never include buyer names. Choose instant alerts or a daily summary in <a class="link" href="' + L('sales-notifications') + '">Notifications</a>.</p></section></div>';
  }
  X.R['sales-performance'] = function () {
    if (X.Q.get('code')) { X.ST.f = { date: '30', code: X.Q.get('code') }; X.save(); }
    if (X.Q.get('page')) { X.ST.f = { date: '30', page: X.Q.get('page') }; X.save(); }
    var f = F(), stale = X.ST.demo.disc;
    var list = filtered();
    return X.head({ sec: 'perf', title: 'Sales <span class="pk">&amp; performance</span>', sub: '<b>' + DATES[f.date][1] + '</b> · GBP (£) · UK time · Last successful store update: <b' + (stale ? ' class="sx-stale"' : '') + '>' + (stale ? '20 Mar 2026, 09:12 (stale)' : '20 Mar 2026, 14:02') + '</b>', actions: '<button type="button" class="btn btn-ghost" id="sx-export"><i class="ph-bold ph-download-simple"></i>Export</button>' }) +
      filterBar() + '<div class="sx-act-row" id="sx-active-row">' + activeChips() + '</div>' +
      '<div class="tabs mt-16" data-tabs="perf" role="tablist">' + [['overview', 'Overview'], ['codes', 'Codes & pages'], ['transactions', 'Transactions'], ['customers', 'Customers'], ['earnings', 'Earnings & payouts'], ['activity', 'Activity & reports']].map(function (t, i) { return '<button type="button" class="tab' + (i ? '' : ' is-active') + '" data-tab="' + t[0] + '" role="tab" aria-selected="' + (!i) + '">' + t[1] + (t[0] === 'transactions' ? ' <span class="n">' + list.length + '</span>' : '') + '</button>'; }).join('') + '</div>' +
      '<div class="mt-16" data-pane-of="perf" data-pane="overview">' + overview(list) + '</div><div class="mt-16" data-pane-of="perf" data-pane="codes" hidden>' + codesPane() + '</div><div class="mt-16" data-pane-of="perf" data-pane="transactions" hidden>' + txPane(list) + '</div>' +
      '<div class="mt-16" data-pane-of="perf" data-pane="customers" hidden>' + custPane(list) + '</div><div class="mt-16" data-pane-of="perf" data-pane="earnings" hidden>' + earnPane(list) + '</div><div class="mt-16" data-pane-of="perf" data-pane="activity" hidden>' + actPane() + '</div>';
  };
  function txExportRows(scope) {
    var list = scope === 'all' ? base() : filtered();
    return [['Order', 'Kind', 'Business', 'Buyer', 'Product', 'Quantity', 'List price', 'Discount', 'Paid', 'Refunded', 'Creator', 'Code', 'Page', 'Source', 'Creator earns', 'Order status', 'Payment status', 'Payout status', 'Order date']]
      .concat(list.map(function (r) { return [r.id, X.KIND[r.kind], D.BIZ[r.biz].name, r.buyer, r.item, 1, r.list, +(r.list - r.paid).toFixed(2), r.paid, r.refund || 0, r.creator ? D.CREATORS[r.creator].name : '', r.code || '', r.page ? D.PAGES[r.page].name : '', r.ch, r.comm, X.STL[r.st][0], X.PAYL[r.pay][0], X.OUTL[r.out][0], r.date]; }));
  }
  X.AFTER['sales-performance'] = function () {
    var reload = function () { location.reload(); };
    $$('[data-f]').forEach(function (el) {
      el.addEventListener(el.tagName === 'INPUT' ? 'change' : 'change', function () { setF(el.dataset.f, el.value); reload(); });
    });
    var more = $('#sx-more'), grid = $('.sx-fgrid'), f = F();
    var anyMore = ['product', 'platform', 'cust', 'status', 'pay', 'out', 'q'].some(function (k) { return f[k]; });
    var setMore = function (on) { grid.classList.toggle('show-more', on); more.setAttribute('aria-expanded', String(on)); more.innerHTML = '<i class="ph-bold ph-sliders-horizontal"></i>' + (on ? 'Fewer filters' : 'More filters'); };
    setMore(anyMore); more.addEventListener('click', function () { setMore(!grid.classList.contains('show-more')); });
    document.addEventListener('click', function (e) {
      var c = e.target.closest('[data-clear]'); if (c) { if (c.dataset.clear === 'all') X.ST.f = { date: F().date }; else X.ST.f[c.dataset.clear] = ''; X.save(); X.toast('Filter cleared'); setTimeout(reload, 300); }
      var s = e.target.closest('[data-settle]'); if (s) { var row = SETTLE.filter(function (x) { return x[0] === s.dataset.settle; })[0]; X.open({ tag: 'Reconcile', title: row[0] + ' · ' + money(row[2]), body: '<p class="muted">Paid ' + row[1] + ' to Barclays •••• 4821. Each line ties back to an order and to the payment provider\'s payout.</p><div class="tbl-wrap mt-12"><table class="tbl sx-mini"><thead><tr><th>Order line</th><th>Seller share</th><th>Provider match</th></tr></thead><tbody>' + row[3].map(function (o, i) { return '<tr><td>' + o + '</td><td class="num">' + money(row[2] / row[3].length + (i === 0 ? 0 : 0)) + '</td><td><span class="badge b-green">Matched</span></td></tr>'; }).join('') + '</tbody></table></div><p class="note mt-12"><i class="ph-duotone ph-check-circle"></i>All ' + row[3].length + ' lines match the provider payout. Nothing to fix.</p>', foot: '<button type="button" class="btn btn-primary" data-close>Done</button>' }); }
    });
    $('#sx-save-view').addEventListener('click', function () {
      var b = X.open({ tag: 'Save view', title: 'Save these filters', body: '<p class="muted">' + esc(filterText()) + '</p><div class="field mt-12"><label for="sx-vn">Name</label><input class="input" id="sx-vn" value="' + esc(F().code ? F().code + ' sales' : 'My view') + '"></div>', foot: '<button type="button" class="btn btn-ghost" data-close>Cancel</button><button type="button" class="btn btn-primary" id="sx-vs">Save view</button>' });
      $('#sx-vs', b).addEventListener('click', function () { var n = $('#sx-vn', b).value.trim() || 'My view'; X.ST.views.push({ name: n, f: Object.assign({}, X.ST.f) }); X.save(); X.close(); X.toast('View saved: ' + n); setTimeout(reload, 600); });
    });
    $('#sx-views').addEventListener('change', function () { var v = X.ST.views[this.value]; if (!v) return; X.ST.f = Object.assign({}, v.f); X.save(); X.toast('Showing view: ' + v.name); setTimeout(reload, 300); });
    $('#sx-export').addEventListener('click', function () { X.exportDialog({ name: 'transactions', report: 'Sales by order', rows: txExportRows, filters: filterText() }); });
    var at = $('#sx-act-type'), ac = $('#sx-act-camp');
    var actF = function () { $$('#sx-act > li').forEach(function (li) { li.hidden = (at.value && li.dataset.type !== at.value) || (ac.value && li.dataset.camp !== ac.value); }); };
    if (at) { at.addEventListener('change', actF); ac.addEventListener('change', actF); }
  };

  // ------------------------------------------------------------------ B8 · order detail
  X.R['sales-order'] = function () {
    var r = X.rec(X.Q.get('id') || 'ST-101') || X.rec('ST-101');
    var c = D.CREATORS[r.creator], f = X.fee(r), refund = r.refund || 0, sellerShare = r.paid - refund - r.comm - f;
    var tl = [['credit-card', 'Payment confirmed', money(r.paid) + ' by card · ' + (r.live ? 'simulated demo payment' : 'provider ref pi_3Q' + r.id.replace(/\D/g, '') + 'xL'), r.live ? (/\d:\d\d/.test(r.date) ? r.date : r.date + ', ' + (r.time || '2:05pm')) : r.date + ', 10:14', 'System', 1]];
    if (r.st === 'awaiting') tl.push(['hourglass-medium', 'Waiting for the seller', 'Accept by ' + r.deadline, '', '', 0]);
    if (['accepted', 'dispatched', 'delivered'].indexOf(r.st) > -1) tl.push(['check', 'Accepted by the seller', 'Terms v3 recorded', r.live ? (/\d:\d\d/.test(r.date) ? r.date.replace(/, [^,]*$/, '') : r.date) + ', ' + (r.stAt || r.time || '2:05pm') : r.date + ', 11:02', 'Neil D.', 1]);
    if (r.st === 'dispatched' || r.st === 'delivered') tl.push(['truck', 'Dispatched', r.track || 'Royal Mail · JD0098 4410 GB', r.date.replace(/^\d+/, function (d) { return +d + 1; }) + ', 09:30', 'Front desk', 1]);
    if (r.st === 'delivered') tl.push(['package', 'Proof of delivery', 'Signed for · photo on file', (r.delivered || '') + ', 13:20', 'Royal Mail', 1]);
    var first = (D.R.filter(function (x) { return x.id === r.id; })[0] || {}).refund; // later refunds add their own line
    if (first) tl.push(['arrow-u-up-left', 'Part refund ' + money(first), 'Reason: one item returned. Commission and fee adjusted.', '12 Mar 2026, 11:20', 'Neil D.', 1]);
    if (r.st === 'declined' || r.st === 'timed-out') tl.push(['arrow-u-up-left', 'Full refund requested', money(r.paid) + ' · ' + (r.reason || r.match), r.date + ', 16:00', r.st === 'timed-out' ? 'System (deadline)' : 'Neil D.', 1]);
    if (r.out === 'available') tl.push(['coins', 'Payout available', 'Eligible ' + r.release + ' · cleared and undisputed', r.release + ', 00:01', 'System', 1]);
    else if (r.release) tl.push(['hourglass-medium', 'Payout expected', 'Eligible ' + r.release + ' if cleared and undisputed', '', '', 0]);
    (X.ST.rec[r.id] && X.ST.rec[r.id].notes || []).forEach(function (n) { tl.push(['note-pencil', n.t, n.d, n.at, n.by, 1]); });
    var acts = r.st === 'awaiting' ? '<button type="button" class="btn btn-primary" data-decide="' + r.id + '"><i class="ph-bold ph-check"></i>Accept or decline</button>' :
      (r.kind === 'order' && ['accepted', 'dispatched', 'delivered'].indexOf(r.st) > -1 && refundLeft(r) > 0 ? '<button type="button" class="btn btn-ghost" data-refund="' + r.id + '"><i class="ph-bold ph-arrow-u-up-left"></i>Refund</button>' : '') + '<button type="button" class="btn btn-ghost" data-attr="' + r.id + '"><i class="ph-bold ph-pencil-simple"></i>Correct credit</button>';
    return X.head({ sec: 'perf', crumbs: '<a href="' + L('sales-performance') + '#transactions"><i class="ph-bold ph-arrow-left"></i>Transactions</a><span>/</span><span>' + esc(r.id) + '</span>', title: 'Order <span class="pk">' + esc(r.id) + '</span>', sub: esc(r.buyer) + ' · ' + esc(r.item) + ' · ' + esc(D.BIZ[r.biz].name), noBiz: true, actions: acts }) +
      '<div class="sx-pills mt-12"><span>Payment ' + X.payB(r) + '</span><span>Order ' + X.stB(r) + '</span><span>Withdrawal ' + X.outB(r) + '</span></div>' +
      '<div class="grid g-main mt-16"><div class="stack">' +
      '<section class="card"><div class="card-head"><h2><i class="ph-duotone ph-signpost"></i>Source</h2></div><p class="sx-src">' + (c ? esc(c.name.split(' ')[0]) + ' • ' : '') + (r.code ? esc(r.code) + ' • ' : '') + (r.page ? esc(D.PAGES[r.page].name.replace(/^\w+'s /, '')) + ' • ' : '') + esc(r.ch) + '</p><p class="muted mt-8">' + esc(r.match) + '</p>' + (r.assist ? '<p class="mt-8"><span class="badge b-blue no-dot">Assist</span> ' + esc(D.CREATORS[r.assist].name) + ' clicked first. Shown in both reports with the reason; no second commission.</p>' : '') + '</section>' +
      '<section class="card"><div class="card-head"><h2><i class="ph-duotone ph-calculator"></i>Amounts</h2></div><div class="sx-money">' +
      [['List price', money(r.list)], ['Discount' + (r.code ? ' (' + esc(r.code) + ')' : ''), '−' + money(r.list - r.paid)], ['Customer paid', '<b>' + money(r.paid) + '</b>']].concat(refund ? [['Refunded', '−' + money(refund)]] : []).concat([['Creator earns' + (c ? ' (' + esc(c.name) + ')' : ''), money(r.comm)], ['Social Tap fee (5%)', money(f)], ['Seller share before processing costs', '<b>' + money(sellerShare) + '</b>']]).map(function (x) { return '<div><span>' + x[0] + '</span><span>' + x[1] + '</span></div>'; }).join('') + '</div></section>' +
      '<section class="card"><div class="card-head"><h2><i class="ph-duotone ph-clock-counter-clockwise"></i>History</h2><button type="button" class="link" id="sx-tl-more" aria-expanded="false">Show all ' + tl.length + ' events</button></div><div class="tl-list sx-tl" id="sx-tl">' + tl.map(function (t, i) { return '<div class="tl-item' + (t[5] ? ' done' : '') + (i > 2 ? ' sx-tl-x' : '') + '"><span class="tl-dot"><i class="ph-bold ph-' + t[0] + '"></i></span><div><b>' + esc(t[1]) + '</b><small>' + esc(t[2]) + (t[4] ? ' · ' + esc(t[4]) : '') + '</small></div><small class="muted">' + esc(t[3]) + '</small></div>'; }).join('') + '</div></section></div>' +
      '<div class="stack"><section class="card"><div class="card-head"><h2><i class="ph-duotone ph-truck"></i>Delivery and payout</h2></div>' + X.kv([['Paid', esc(r.date)], ['Delivered', r.delivered ? esc(r.delivered) : '<span class="muted">Not yet</span>'], ['Payout terms', '14 days after delivery'], ['Eligible', r.release ? esc(r.release) + ' if cleared and undisputed' : '<span class="muted">Starts when delivered</span>']]) + '</section>' +
      '<section class="card"><div class="card-head"><h2><i class="ph-duotone ph-user"></i>Buyer</h2></div>' + X.kv([['Name', r.cust ? '<a class="link" href="' + L('sales-customer', '?id=' + r.cust) + '">' + esc(r.buyer) + '</a>' : esc(r.buyer)], ['Customer ID', esc(r.cust || '—')], ['Contact', '<button type="button" class="link" data-reveal>Show contact details</button>']]) + '<p class="small muted mt-8">Contact and address are shown only to staff who need them. Opening them is logged.</p></section>' +
      '<section class="card card-soft"><b>What the creator sees</b><p class="small mt-8">' + esc(r.id.replace(/\d{2}$/, '••')) + ' · ' + esc(r.item) + ' · ' + money(r.paid) + ' · ' + esc(r.ch) + ' · ' + money(r.comm) + ' commission. No name, contact or other purchases.</p></section></div></div>';
  };
  X.AFTER['sales-order'] = function () {
    if (X.Q.get('decide') === '1') setTimeout(function () { var d = $('[data-decide]'); if (d) d.click(); }, 120);   // from the email's Accept / Decline buttons (A-077)
    var b = $('#sx-tl-more'); if (b) b.addEventListener('click', function () { var on = $('#sx-tl').classList.toggle('show-all'); b.setAttribute('aria-expanded', String(on)); b.textContent = on ? 'Show fewer' : 'Show all ' + $$('#sx-tl .tl-item').length + ' events'; });
  };
  function note(id, t, d) { var cur = X.ST.rec[id] && X.ST.rec[id].notes || []; cur.push({ t: t, d: d, at: X.stamp(), by: 'Neil D.' }); X.set(id, { notes: cur }); }
  X.note = note;
  // what can still be refunded: nothing once the whole payment went back (QA A-069)
  function refundLeft(r) { return r.pay === 'refunded' || r.pay === 'refund-requested' ? 0 : Math.max(0, Math.round((r.paid - (r.refund || 0)) * 100) / 100); }
  X.refundDialog = function (id, after) {
    var r = X.rec(id), max = refundLeft(r);
    if (max <= 0) { X.toast(r.id + ' is already fully refunded'); return; }
    var b = X.open({ tag: 'Refund', title: 'Refund ' + esc(r.id), body: '<p class="muted">' + esc(r.item) + ' · ' + money(r.paid) + ' paid' + (r.refund ? ' · ' + money(r.refund) + ' already refunded' : '') + '</p><div class="field mt-12"><label>How much?</label><div class="chips" data-single id="sx-rf-amt"><button type="button" class="chip is-on" data-toggle data-v="' + max + '">Full: ' + money(max) + '</button><button type="button" class="chip" data-toggle data-v="' + (max / 2) + '">Half: ' + money(max / 2) + '</button></div></div>' +
      '<div class="field mt-12"><label for="sx-rf-why">Reason</label><select class="select" id="sx-rf-why"><option>Item returned</option><option>Damaged in transit</option><option>Not as described</option><option>Goodwill</option></select></div><div class="sx-ex-sum mt-12" id="sx-rf-calc"></div>', foot: '<button type="button" class="btn btn-ghost" data-close>Cancel</button><button type="button" class="btn btn-primary" id="sx-rf-go">Request refund</button>' });
    var amt = function () { return +$('#sx-rf-amt .chip.is-on', b).dataset.v; };
    var calc = function () { var a = amt(), share = a / r.paid; $('#sx-rf-calc', b).innerHTML = 'Creator commission goes down by <b>' + money(r.comm * a / max) + '</b>, Social Tap fee by <b>' + money(r.paid * 0.05 * share) + '</b>. The adjustment is shown to the creator with the reason.'; };
    b.addEventListener('click', function (e) { if (e.target.closest('#sx-rf-amt .chip')) setTimeout(calc, 0); }); calc();
    $('#sx-rf-go', b).addEventListener('click', function () {
      var a = amt(), why = $('#sx-rf-why', b).value, full = a >= max - 0.001;
      X.set(id, { refund: (r.refund || 0) + a, pay: full ? 'refund-requested' : 'part-refunded', comm: Math.round((r.comm - r.comm * a / max) * 100) / 100, out: full ? 'reversed' : r.out, reason: why, refundNow: a });
      note(id, 'Refund requested ' + money(a), 'Reason: ' + why); X.log('refund', r.id + ' refund of ' + money(a) + ' requested (' + why + ').', r.id);
      X.open({ tag: 'Refund requested', title: money(a) + ' refund requested', body: '<p>It shows as "Refund requested" until the payment provider confirms it.</p><p class="mt-12">' + X.mailLink('refund', X.rec(id)) + '</p>', foot: '<button type="button" class="btn btn-primary" data-close>Done</button>' });
      if (after) after();
    });
  };
  document.addEventListener('click', function (e) {
    var rf = e.target.closest('[data-refund]'); if (rf) X.refundDialog(rf.dataset.refund, function () { watchReload(); });
    var at = e.target.closest('[data-attr]');
    if (at) {
      var r = X.rec(at.dataset.attr);
      var b = X.open({ tag: 'Attribution', title: 'Correct the credit for ' + esc(r.id), body: '<p class="muted">Now credited to: <b>' + (r.creator ? esc(D.CREATORS[r.creator].name) : 'nobody (unattributed)') + '</b>. A sale is never credited twice.</p><div class="field mt-12"><label for="sx-at-to">Credit to</label><select class="select" id="sx-at-to"><option value="">Nobody (unattributed)</option>' + Object.keys(D.CREATORS).map(function (k) { return '<option value="' + k + '"' + (r.creator === k ? ' selected' : '') + '>' + D.CREATORS[k].name + '</option>'; }).join('') + '</select></div><div class="field mt-12"><label for="sx-at-ev">Evidence and reason (required)</label><textarea class="textarea" id="sx-at-ev" rows="3" placeholder="e.g. Customer emailed a screenshot of Maya\'s story link"></textarea><span class="field-err" id="sx-at-err" hidden></span></div>', foot: '<button type="button" class="btn btn-ghost" data-close>Cancel</button><button type="button" class="btn btn-primary" id="sx-at-go">Save correction</button>' });
      $('#sx-at-go', b).addEventListener('click', function () {
        var ev = $('#sx-at-ev', b).value.trim(), to = $('#sx-at-to', b).value, er = $('#sx-at-err', b);
        if (ev.length < 8) { er.hidden = false; er.textContent = 'Add the evidence and reason. Every correction is recorded.'; $('#sx-at-ev', b).setAttribute('aria-invalid', 'true'); $('#sx-at-ev', b).focus(); return; }
        X.set(r.id, { creator: to, code: to ? r.code : '' }); note(r.id, 'Credit corrected to ' + (to ? D.CREATORS[to].name : 'nobody'), ev); X.log('order', r.id + ' credit corrected to ' + (to ? D.CREATORS[to].name : 'nobody') + '. Reason recorded.', r.id);
        X.close(); X.toast('Correction saved with your reason'); setTimeout(function () { location.reload(); }, 700);
      });
    }
    var rv = e.target.closest('[data-reveal]'); if (rv) { rv.outerHTML = '<span>s.j••••@gmail.com · 07••• •••412 <small class="muted">(viewed by Neil D., logged)</small></span>'; X.log('order', 'Customer contact details viewed by Neil D.', ''); }
  });
  function watchReload() { var m = $('#sx-modal'); if (!m) return; var ob = new MutationObserver(function () { if (!m.classList.contains('is-on')) { ob.disconnect(); location.reload(); } }); ob.observe(m, { attributes: true, attributeFilter: ['class'] }); }
  X.watchReload = watchReload;
  // after any accept/decline result closes, refresh lists
  document.addEventListener('click', function (e) { if (e.target.closest('[data-decide]')) setTimeout(watchReload, 50); }, true);

  // ------------------------------------------------------------------ B9 · customer detail
  var HIST = D.PAST;
  X.R['sales-customer'] = function () {
    var id = X.Q.get('id') || 'CU-1042', qb = X.Q.get('biz'), qn = X.Q.get('n'), own = X.all().filter(function (r) { return r.cust === id && (!qb || r.biz === qb) && (!qn || r.buyer === qn); }), first = own[0] || X.rec('ST-101');
    if (!own.length && !HIST[id]) return X.head({ sec: 'perf', crumbs: '<a href="' + L('sales-customers') + '"><i class="ph-bold ph-arrow-left"></i>Customers</a><span>/</span><span>Not found</span>', title: 'Customer not found', noBiz: true }) + '<section class="card mt-16">' + X.empty('user-circle', 'No purchases for this customer yet. <a class="link" href="' + L('sales-customers') + '">Back to customers</a>') + '</section>';
    var camps = {}; own.forEach(function (r) { if (!r.camp) return; var k = r.camp, c = camps[k] = camps[k] || { n: 0, who: r.creator ? (D.CREATORS[r.creator] || {}).name : '', code: r.code, ch: r.ch }; c.n++; });
    var h = (HIST[id] || []).concat(own.map(function (r) { return [r.id, r.date, r.item, r.list, r.paid, X.given(r), r.camp ? r.camp + (r.code ? ' · ' + r.code : '') : '', X.STL[r.st][0]]; }));
    var T = X.custTotals(id, function (r) { return (!qb || r.biz === qb) && (!qn || r.buyer === qn); }), paidN = T.n, disc = h.reduce(function (a, x) { return a + x[3] - x[4]; }, 0), ref = T.ref, net = T.net;
    return X.head({ sec: 'perf', crumbs: '<a href="' + L('sales-customers') + '"><i class="ph-bold ph-arrow-left"></i>Customers</a><span>/</span><span>' + esc(first.buyer) + '</span>', title: esc(first.buyer), sub: 'Verified customer ' + esc(id) + ' · history with <b>' + esc(D.BIZ[first.biz].name) + '</b> only', noBiz: true }) +
      '<div class="grid g-4 mt-16">' + stat('calendar-blank', '', 'First purchase', esc(h[0][1]), esc(h[0][2])) + stat('calendar-check', 'blue', 'Latest purchase', esc(h[h.length - 1][1]), esc(h[h.length - 1][2])) + stat('shopping-bag', 'green', 'Paid orders', paidN, paidN > 1 ? 'Repeat customer' : h.length > 1 ? 'Returning customer' : 'New customer') + stat('currency-gbp', 'purple', 'Net spend', money(net), money(disc) + ' discounts · ' + money(ref) + ' returns') + '</div>' +
      '<div class="grid g-main mt-16"><section class="card card-pad-0"><div class="card-head sx-pad"><h2><i class="ph-duotone ph-receipt"></i>Purchases</h2></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Order</th><th>Date</th><th>Product</th><th>Paid</th><th>Returned</th><th>Campaign</th><th>Status</th></tr></thead><tbody data-paginate="8" data-noun="purchases">' +
      h.map(function (x) { return '<tr><td>' + (X.rec(x[0]) ? '<a class="link strong" href="' + L('sales-order', '?id=' + x[0]) + '">' + x[0] + '</a>' : '<b>' + x[0] + '</b>') + '</td><td>' + x[1] + '</td><td>' + esc(x[2]) + '</td><td class="num">' + money(x[4]) + '</td><td class="num">' + (x[5] ? money(x[5]) : '—') + '</td><td>' + esc(x[6] || '—') + '</td><td>' + esc(x[7]) + '</td></tr>'; }).join('') + '</tbody></table></div></section>' +
      '<div class="stack"><section class="card"><div class="card-head"><h2><i class="ph-duotone ph-identification-card"></i>Contact</h2></div>' + X.kv([['Email', '<button type="button" class="link" data-reveal>Show</button>'], ['Delivery address', '<span class="muted">Restricted: fulfilment team only</span>']]) + '<p class="small muted mt-8">People are matched by verified customer ID, never by display name.</p></section>' +
      '<section class="card"><div class="card-head"><h2><i class="ph-duotone ph-megaphone"></i>Campaigns</h2></div>' + (Object.keys(camps).length ? '<ul class="list">' + Object.keys(camps).map(function (k) { var c = camps[k]; return '<li class="li"><div class="li-main"><b>' + esc(k) + '</b><small>' + (c.who ? 'Via ' + esc(c.who) + ' · ' : '') + esc(c.code || c.ch) + ' · ' + c.n + ' order' + (c.n === 1 ? '' : 's') + '</small></div></li>'; }).join('') + '</ul>' : '<p class="small muted">Bought directly, not through a campaign.</p>') + '</section></div></div>';
  };
})();
