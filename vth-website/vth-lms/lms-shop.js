/* VTH LMS prototype · Shop helpers shared by the Shop pages (shop, purchase log, manage bundles, checkout).
   Owner: VTH Website builder. Loaded by the shop page files only, after lms-ui.js. */
(function () {
  /* J5 round 2 (21 Dec): live's 7 bundle types, names and order (live keys: `mandatory` = Premium Value Subscription),
     then Internal Credits (a live type per the 17 Dec inventory). sub: 1 = learner-based (Number Of Learners, subscription log columns). */
  var TYPES = [
    { k: 'credits', t: 'Credits', sub: 'Credits for any online course in your sector', ic: 'bag',
      info: 'Credits are designed to be used on any individual subject within a set sector. Credits can be reused if the course is not started. Credits never expire.' },
    { k: 'f2f-credits', t: 'F2F Credits', sub: 'Face-to-face and virtual classroom sessions', ic: 'calendar' },
    { k: 'multi-credits', t: 'Multi Credits', sub: 'One bundle across several sectors', ic: 'users' },
    { k: 'subscriptions', t: 'Subscriptions', sub: 'Unlimited courses per learner, per year', ic: 'swap', sub2: 1,
      info: 'Subscriptions expire after 12 months and give each learner unlimited access to set bundles of subjects based on their sector. After 12 months, any course that is not started is frozen until the subscription is renewed.' },
    { k: 'mandatory', t: 'Premium Value Subscription', sub: 'Every mandatory course for your sector, for a year', ic: 'award', org: 1, sub2: 1 },
    { k: 'mandatory-care', t: 'Care Certificate Subscription', sub: 'The Care Certificate and mandatory care training', ic: 'award', org: 1, sub2: 1 },
    { k: 'mandatory-early', t: 'Early Years Mandatory Subscription', sub: 'Mandatory training for early years settings', ic: 'award', org: 1, sub2: 1 },
    { k: 'internal-credits', t: 'Internal Credits', sub: 'For your own internal courses', ic: 'book', org: 1 }
  ];
  var MANAGE = ['multi-credits', 'subscriptions', 'mandatory', 'mandatory-care', 'mandatory-early', 'internal-credits'];
  function isSub(k) { return !!(TYPES.filter(function (x) { return x.k === k; })[0] || {}).sub2; }
  function types(c) { return TYPES.filter(function (x) { return !x.org || !c.learner; }); }
  function cur(c, def) { var k = c.q.get('type') || def || 'credits'; return TYPES.filter(function (x) { return x.k === k; })[0] || TYPES[0]; }
  var SIZES = { credits: [[10, 20], [25, 50], [50, 100], [100, 200], [150, 300], [200, 400]], subscriptions: [[1, 99], [10, 900], [25, 2100], [50, 3900]], 'f2f-credits': [[1, 360], [3, 990], [6, 1800], [12, 3300]], 'multi-credits': [[20, 260], [50, 600], [100, 1100]], 'internal-credits': [[10, 50], [50, 200], [100, 350]], mandatory: [[10, 150], [25, 350], [50, 650]], 'mandatory-care': [[10, 160], [25, 375], [50, 700]], 'mandatory-early': [[10, 140], [25, 325], [50, 600]] };
  function unit(k) { return k === 'subscriptions' ? 'learner' : k === 'f2f-credits' ? 'session' : 'credit'; }
  /* Sector prices (client, 19 Dec, LMS2): Online Bundles, Subscriptions and F2F Credits are priced per sector from
     ../version-1/prices.js (the client's sector price lists, the same source as the website pricing page; nothing invented).
     A sector with no list (Social Worker Children) shows "Price on request", as on the website. */
  var PRICED = { credits: 'Credits', subscriptions: 'Subscriptions', 'f2f-credits': 'venue' };
  var LIVE_SECT = ['Adult Care', 'Adult Social Worker', 'Childminders', 'Children Services', 'Children\u2019s Home', 'Children\u2019s Social Worker', 'Dentists', 'Early Years', 'Education', 'Employment Support', 'Family Assessment Centre', 'Foster Care', 'General Practice', 'Housing', 'Leadership & Management', 'Leaving Care', 'Nannies', 'Nursing', 'Opticians', 'Parental', 'Pharmacist', 'Social Worker Children', 'Special Needs', 'Workplace Professionals'];
  function sectors() {
    var ours = window.VTH_SECTORS || [], norm = function (t) { return String(t).toLowerCase().replace(/[\u2019']/g, '').replace(/[^a-z]+/g, ''); };
    return LIVE_SECT.map(function (n) { var o = ours.filter(function (x) { return norm(x.name) === norm(n); })[0]; return o ? { slug: o.slug, name: n, c1: o.c1, ours: 1 } : { slug: n.toLowerCase().replace(/&/g, 'and').replace(/[\u2019']/g, '').replace(/[^a-z]+/g, '-'), name: n, c1: '#8A90B8' }; });
  }
  function sectorOf(c) { var q = c.q.get('sector'), all = sectors(); return all.filter(function (x) { return x.slug === q; })[0] || all.filter(function (x) { return x.slug === c.sector; })[0] || all[0]; }
  /* QA FIX 4 (r2): live's options exactly (shots 01b / 02), then our own larger bundle sizes; a size with no bundle shows "No bundles at this size yet" */
  function numOpts(k, list) { var o = isSub(k) ? ['No Limit', 'Unlimited', '1', '2', '3', '4', '5'] : ['No Limit', '1', '5', '10', '25', '50', '75']; list.forEach(function (b) { if (b.n && o.indexOf(String(b.n)) < 0) o.push(String(b.n)); }); var w = o.filter(function (v) { return isNaN(+v); }), n = o.filter(function (v) { return !isNaN(+v); }).sort(function (a, b) { return a - b; }); return w.concat(n).concat(k === 'credits' ? ['Enterprise'] : []); }
  function numLabel(k, v) { if (v === 'No Limit' || v === 'Unlimited' || v === 'Enterprise') return v; return isSub(k) ? v + ' Learner' : v + (v === '1' ? ' Credit' : ' Credits'); }
  function numPick(c, k, list) {
    var v = c.q.get('n') || '', lbl = isSub(k) ? 'Number Of Learners' : 'Number Of Credits';
    return '<label class="fld shp-num" for="shpNum"><span class="fld__l">' + lbl + '</span><select id="shpNum" data-shop-n><option value="">Select…</option>' + numOpts(k, list).map(function (o) { return '<option value="' + UI.esc(o) + '"' + (o === v ? ' selected' : '') + '>' + UI.esc(numLabel(k, o)) + '</option>'; }).join('') + '</select></label>';
  }
  function suitable(c, k, list) { var v = c.q.get('n'); if (!v) return null; return v === 'Enterprise' ? [{ id: 'enterprise', k: k, ent: 1 }] : v === 'No Limit' ? list : v === 'Unlimited' ? list.filter(function (b) { return b.prem; }) : list.filter(function (b) { return String(b.n) === v; }); }
  function list(c, slug) { var P = window.VTH_PRICES || {}; return (P[slug] || {})[c.learner ? 'LEARNER' : 'COMPANY'] || null; }
  function unitPrice(c, k, slug) {
    if (!PRICED[k]) return null;
    if (k === 'f2f-credits') { var v = (window.VTH_VENUE || {})[slug]; return v ? { p: v, b: null } : null; }
    var l = list(c, slug), r = l && l.filter(function (x) { return x.t === PRICED[k]; })[0];
    return r ? { p: r.p, b: r.b } : null;
  }
  function bundles(c, k, slug) {
    var sn = (sectors().filter(function (x) { return x.slug === slug; })[0] || {}).name || '';
    if (!PRICED[k]) { var pv0 = k === 'mandatory' && !c.learner && (list(c, slug) || []).filter(function (x) { return /Premium Value/.test(x.t); })[0];
      return (pv0 ? [{ id: 'pv-' + slug, k: k, prem: pv0, p: pv0.p, best: false, sn: sn }] : []).concat((SIZES[k] || SIZES.credits).map(function (s, i) { return { id: k + i, k: k, n: s[0], p: s[1], best: i === 2 }; }), c.learner && k === 'multi-credits' ? [{ id: 'enterprise', k: k, ent: 1 }] : [] /* J81 VTH-017: live has the Enterprise card here too */); }
    var u = unitPrice(c, k, slug), out = [];
    var pv = k === 'mandatory' && !c.learner && (list(c, slug) || []).filter(function (x) { return /Premium Value/.test(x.t); })[0];
    if (pv) out.push({ id: 'pv-' + slug, k: k, prem: pv, p: pv.p, best: false, sn: sn });
    /* J21 C-059 / C-060: live sells learners 1, 5 and 10 credit bundles plus Enterprise; our bigger sizes stay */
    var small = c.learner && k === 'credits' ? [1, 5].map(function (n) { return { id: 'credits-s' + n + '-' + slug, k: k, sn: sn, n: n, p: u ? n * u.p : null, unit: u && u.p, b: u && u.b, best: false }; }) : [];
    var lv = c.learner && k === 'credits' ? 1 : 0; small.forEach(function (x) { x.lv = lv; });
    return out.concat(small, (SIZES[k] || SIZES.credits).map(function (s, i) { return { lv: lv, id: k + i + '-' + slug, k: k, sn: sn, n: s[0], p: u ? s[0] * u.p : null, unit: u && u.p, from: k === 'f2f-credits', b: u && u.b, best: false /* J68 VTH-022: every size has the same price per credit, so no Best value badge */ }; }), small.length ? [{ id: 'enterprise', k: k, ent: 1 }] : []);
  }
  function sectorPicker(c, slug) {
    return '<section class="card blk shp-sect" aria-labelledby="shpSectT"><div class="shp-sect__h"><h2 id="shpSectT">Sector</h2><p class="muted">Pick a sector to see its bundles. Credits, Subscriptions and F2F Credits are priced per sector; a sector without a price list shows “Price on request”.</p></div>' +
      '<div class="chips" role="group" aria-label="Sector">' + sectors().map(function (x) { return '<button type="button" class="chip shp-chip" data-shop-sector="' + x.slug + '"' + (x.ours ? ' data-ours="1"' : '') + ' aria-pressed="' + (x.slug === slug) + '"><i style="background:' + (x.c1 || '#192AC1') + '"></i>' + UI.esc(x.name) + '</button>'; }).join('') + '</div></section>';
  }
  /* QA FIX 1: the cart reads {id, t, d, price}; the line names the sector for sector-priced bundles */
  /* J20 VTH-060: live: "Credits never expire." Only the yearly subscriptions run for 12 months. */
  function valid(k) { return k === 'credits' || k === 'multi-credits' || k === 'internal-credits' ? 'Credits never expire' : k === 'f2f-credits' ? 'F2F credits' : 'Valid for 12 months'; }
  function item(b, t) { return { id: b.id, t: t + (b.sn && PRICED[b.k] ? ' · ' + b.sn : ''), d: valid(b.k), price: b.p, k: b.k, n: b.prem ? 0 : b.n }; }
  function addBtn(b, t) {
    var j = UI.esc(JSON.stringify(item(b, t)));
    return '<button type="button" class="btn btn--sm btn--primary" data-add="' + j + '">Add to cart</button><button type="button" class="btn btn--sm btn--white" data-buy="' + j + '">Buy now</button>';
  }
  function plural(n, u) { return n + ' ' + u + (n === 1 ? '' : 's'); }
  /* J26 C-059: the live text on every learner credit bundle; our own sector points stay below it */
  var LIVEB = ['Credits Never Expire', 'Retrieve Credits from Courses Not Started', 'Add Policies & Procedures', 'Digital Refresher Handbooks', 'Access All Areas (3000+ subjects)', 'Free Specialist Courses Every 6 Weeks', '120 Well-Being Courses', '85 Preventative Courses (age 8 plus)', '10% Off At Your Venue & Virtual Sessions'];
  function liveD(b) { return b.lv ? '<p class="muted">Credits can be used for any courses within this sector. All courses are CPD accredited and cover all required standards and regulations.</p>' : ''; }
  function liveL(b) { return b.lv ? LIVEB.map(function (x) { return '<li>' + UI.esc(x) + '</li>'; }).join('') : ''; }
  function bundleCard(b, T) {
    /* J14 VTH-038: live "Enterprise" option → one Get In Touch card that opens Request a price */
    if (b.ent) return '<article class="ccard bund"><div class="ccard__b"><span class="ccard__meta">' + UI.badge(T.t, 'violet') + '</span><h3>Enterprise</h3><p class="muted">If you are looking for a special arrangement to meet your organisational requirements, please get in touch using the button below.</p><p class="price">£ - Get In Touch</p>' +
      '<p class="ccard__k">This bundle includes:</p><ul class="ticks"><li>Special Prices</li><li>Unique Bundles</li><li>Blended Packages</li><li>Collaboration</li></ul><div class="ccard__f"><button type="button" class="btn btn--sm btn--primary" data-pop="requestPrice" data-course="' + UI.esc(JSON.stringify({ t: 'Enterprise', f: T.t })) + '">Request A Price</button></div></div></article>';
    if (b.prem) return '<article class="ccard bund bund--best"><span class="bund__tag">Premium Value</span><div class="ccard__b"><span class="ccard__meta">' + UI.badge('Company bundle', 'violet') + '</span><h3>' + UI.esc(b.prem.t) + '</h3>' +
      '<p class="price">' + UI.data.money(b.p) + ' <small>+ VAT</small></p><p class="muted">' + UI.esc(b.prem.d) + '</p><p class="ccard__k">This bundle includes:</p><ul class="ticks">' + (b.prem.b || []).slice(0, 4).map(function (x) { return '<li>' + UI.esc(x) + '</li>'; }).join('') + '</ul>' +
      '<div class="ccard__f">' + addBtn(b, b.prem.t) + '</div></div></article>';
    if (b.p === null) { var uu = unit(b.k); return '<article class="ccard bund"><div class="ccard__b"><span class="ccard__meta">' + UI.badge(T.t, 'violet') + '</span><h3>' + b.n + ' ' + uu + (b.n > 1 ? 's' : '') + '</h3>' + liveD(b) + '<p class="price">Price on request</p><p class="muted">This sector has no price list yet. Ask us and we’ll quote you.</p>' + (b.lv ? '<p class="ccard__k">This bundle includes:</p><ul class="ticks">' + liveL(b) + '</ul>' : '') + '<div class="ccard__f"><button type="button" class="btn btn--sm btn--primary" data-pop="liveChat" data-chat-msg="' + UI.esc('Price request: ' + T.t + ', ' + b.n + ' ' + uu + (b.n > 1 ? 's' : '') + ', ' + b.sn) + '">Ask on live chat</button></div></div></article>'; }
    if (b.unit) { var u2 = unit(b.k); return '<article class="ccard bund' + (b.best ? ' bund--best' : '') + '">' + (b.best ? '<span class="bund__tag">Best value</span>' : '') + '<div class="ccard__b"><span class="ccard__meta">' + UI.badge(T.t, 'violet') + '</span><h3>' + b.n + ' ' + u2 + (b.n > 1 ? 's' : '') + '</h3>' + liveD(b) +
      '<p class="price">' + (b.from ? '<small>From </small>' : '') + UI.data.money(b.p) + ' <small>+ VAT · ' + (b.from ? 'from ' : '') + UI.data.money(b.unit) + ' per ' + u2 + '</small></p><p class="ccard__k">This bundle includes:</p><ul class="ticks">' + liveL(b) + (b.b ? b.b.slice(0, 3).map(function (x) { return '<li>' + UI.esc(x) + '</li>'; }).join('') : '<li>Live virtual or at your venue</li><li>Quoted per session</li><li>CPD-accredited certificates</li>') + '</ul>' +
      '<p class="pop__small"><button type="button" class="lnk" data-pop="shopCourses">Courses included</button> · <button type="button" class="lnk" data-pop="shopLearners">Learners included</button></p>' +
      '<div class="ccard__f">' + addBtn(b, T.t + ' · ' + plural(b.n, u2)) + '</div></div></article>'; }
    var u = unit(b.k), per = (b.p / b.n).toFixed(2);
    return '<article class="ccard bund' + (b.best ? ' bund--best' : '') + '">' + (b.best ? '<span class="bund__tag">Best value</span>' : '') + '<div class="ccard__b"><span class="ccard__meta">' + UI.badge(T.t, 'violet') + '</span><h3>' + b.n + ' ' + u + (b.n > 1 ? 's' : '') + '</h3>' +
      '<p class="price">' + UI.data.money(b.p) + ' <small>+ VAT · ' + UI.data.money(per) + ' per ' + u + '</small></p><p class="ccard__k">This bundle includes:</p><ul class="ticks"><li>' + valid(b.k) + '</li><li>' + (LMSAPP.ctx().learner ? 'For courses on your own account' : 'Share with your sub accounts') /* J81 VTH-016 */ + '</li><li>CPD-accredited certificates</li></ul>' +
      '<p class="pop__small"><button type="button" class="lnk" data-pop="shopCourses">Courses included</button> · <button type="button" class="lnk" data-pop="shopLearners">Learners included</button></p>' +
      '<div class="ccard__f">' + addBtn(b, T.t + ' · ' + plural(b.n, u)) + '</div></div></article>';
  }
  function typeTabs(c, file, active, only) {
    return '<nav class="pillnav" aria-label="Bundle type">' + types(c).filter(function (x) { return !only || only.indexOf(x.k) > -1; }).map(function (x) { return '<a class="pillnav__a" href="' + file + '?type=' + x.k + '"' + (x.k === active ? ' aria-current="page"' : '') + '>' + x.t + '</a>'; }).join('') + '</nav>';
  }
  function sectionNav(c, on) {
    var L = window.LMS, items = [['Buy Bundle', '/shop'], ['Purchase Log', '/shop/purchase-log/credits'], ['Manage Purchased Bundles', '/shop/manage-bundles/subscriptions']];
    /* J21 C-057: live shows Collaboration to Company learners too */ items.push(['Collaboration', '/shop?type=collaboration']);
    return '<nav class="secnav" aria-label="Shop sections">' + items.map(function (x) { var f = c.href(x[1]); return '<a href="' + f + '"' + (x[0] === on ? ' aria-current="page"' : '') + '>' + x[0] + '</a>'; }).join('') + '</nav>';
  }
  function orderRows(k) {
    var S = window.LMSSHOP, role = window.LMSAPP && LMSAPP.ctx().role, out = [];
    if (!S) return out;
    S.orders().forEach(function (o) { if (o.role !== role) return; o.items.forEach(function (it, j) { if (it.k !== k) return; out.push({ id: 'o' + o.no + j, no: o.no, at: o.at + (o.tm ? ', ' + o.tm : ''), b: it.t + (it.q > 1 ? ' × ' + it.q : ''), tot: UI.data.money(Math.round(it.price * it.q * (100 - (o.pct || 0)) * 1.2) / 100), by: o.by, pay: o.pay, st: o.st, fresh: 1, net: Math.round(it.price * it.q * (100 - (o.pct || 0))) / 100, q: it.q, it: it.t, pct: o.pct || 0, n: it.n || null, left: it.n ? it.n * it.q : null }); }); });
    return out;
  }
  function shopPrice(k, s) { var a = window.LMSAPP && LMSAPP.ctx(), c = { learner: a ? a.learner : false, q: new URLSearchParams(location.search), sector: a ? a.sector : 'adult-care' }, u = PRICED[k] ? unitPrice(c, k, sectorOf(c).slug) : null; return u ? s[0] * u.p : s[1]; }
  function ME() { var c = window.LMSAPP && LMSAPP.ctx(); return c && c.learner ? c.R.name : ''; }
  function logRows(k) {
    var D = UI.data, T = cur({ q: new URLSearchParams('type=' + k) }), sub = isSub(k);
    return orderRows(k).concat(Array.from({ length: 23 }, function (_, i) { var s = (SIZES[k] || SIZES.credits)[i % (SIZES[k] || SIZES.credits).length], st = i === 1 ? 'Pending' : i % 9 === 4 ? 'Refunded' : 'Paid';
      var pr = shopPrice(k, s); return { id: i, no: 'VTH-' + (48210 + i * 37), at: D.date(i, 6) + ', ' + ('0' + (8 + (i * 5) % 11)).slice(-2) + ':' + ('0' + (i * 17) % 60).slice(-2), /* J14 VTH-036: purchase time */ b: T.t + ' · ' + s[0], tot: D.money(pr * 1.2), net: pr, q: 1, n: s[0], left: sub ? s[0] : Math.round(s[0] * ((i * 37) % 100) / 100), it: T.t + ' · ' + s[0], by: ME() || D.people[i % 5].name /* J69: a learner sees only their own purchases */, pay: ['Card', 'Invoice (30 days)', 'PayPal'][i % 3], st: st, exp: i % 4 === 3 }; }));
  }
  /* J5 round 2: live's Purchase Log columns. Credit types: Package Name, Added / Remaining Credits, Amount, Discount, VAT, Total, Purchased, Payment Received.
     Learner-based types add #, Courses / Learners Included links, How Many Learners Added, Redeemed Cashback, Net Amount, Payment Status and Status.
     Ours kept: order number, bought by and payment method under the package name; Status / Payment filters; Invoice action. */
  function logTable(k) {
    var M = UI.data.money, sub = isSub(k), u = 'Credits';
    var rows = regInv(logRows(k).map(function (r, i) { var gross = r.fresh ? r.net / (1 - (r.pct || 0) / 100) : r.net, disc = Math.max(0, Math.round((gross - r.net) * 100) / 100);
      return Object.assign({}, r, { idx: i + 1, lines: [[r.it, r.q, r.net]], amt: M(gross), disc: M(disc), discN: disc, cb: M(0), netf: M(r.net), vat: M(r.net * 0.2), paidOn: r.st === 'Paid' ? r.at : 'N/A', pst: r.st === 'Paid' ? 'Payment Received' : r.st === 'Pending' ? 'Payment Pending' : 'Refunded', ss: r.exp ? 'Expired' : 'Active', add: r.n != null ? r.n * (r.q || 1) : r.q, rem: r.left != null ? r.left : (r.n != null ? r.n * (r.q || 1) : r.q) }); }));
    var pkg = { t: 'Package Name', f: function (r) { return '<b>' + UI.esc(r.b || r.it) + '</b>' + (r.fresh ? ' ' + UI.badge('New', 'mint') : '') + (!sub ? ' ' + UI.badge(r.st, r.st === 'Paid' ? 'mint' : r.st === 'Pending' ? 'yellow' : 'grey') : '') /* J14 VTH-042: Paid chip too */ + '<small class="muted plog__sub">' + r.no + ' · ' + UI.esc(r.by || '') + ' · ' + UI.esc(r.pay) + '</small>'; } };
    var dt = function (k2) { return function (r) { var p = String(r[k2] || '').split(', '); return '<span class="plt">' + UI.esc(p[0]) + (p[1] ? ', <span>' + UI.esc(p[1]) + '</span>' : '') + '</span>'; }; }; /* J58 C-133: the time stands under the date on laptops */
    var money = function (t, k2) { return { t: t, k: k2, num: 1 }; };
    var cols = sub ? [{ t: '#', k: 'idx', num: 1 }, pkg, { t: 'Courses Included', f: function () { return '<button type="button" class="lnk" data-pop="shopCourses">View courses included</button>'; } }, { t: 'Learners Included', f: function () { return '<button type="button" class="lnk" data-pop="shopLearners">View learners included</button>'; } },
        { t: 'How Many Learners Added', f: function (r) { return String(r.add); } }, money('Amount', 'amt'), money('Discount Amount', 'disc'), money('Redeemed Cashback', 'cb'), money('Net Amount', 'netf'), money('VAT', 'vat'), money('Total Amount (GBP)', 'tot'), { t: 'Purchased Date', f: dt('at') }, { t: 'Payment Status', f: function (r) { return UI.badge(r.pst, r.st === 'Paid' ? 'mint' : r.st === 'Pending' ? 'yellow' : 'grey'); } }, { t: 'Payment Received Date', f: dt('paidOn') }, { t: 'Status', f: function (r) { return UI.badge(r.ss, r.ss === 'Active' ? 'mint' : 'grey'); } }]
      : [pkg, { t: 'Added ' + u, f: function (r) { return String(r.add); } }, { t: 'Remaining ' + u, f: function (r) { return String(r.rem); } }, money('Amount', 'amt'), money('Discount Amount', 'disc'), money('VAT', 'vat'), money('Total Amount (GBP)', 'tot'), { t: 'Purchased Date', f: dt('at') }, { t: 'Payment Received Date', f: dt('paidOn') }];
    return UI.table({ id: 'plog', dense: 1, caption: 'Purchase log', rows: rows, /* J14 VTH-039: dense, wrapped headers, sticky package column */ ph: 'Search package or order number', cols: cols,
      filters: [{ k: 'st', t: 'Status', opts: ['Paid', 'Pending', 'Refunded'] }, { k: 'pay', t: 'Payment', opts: ['Card', 'Invoice (30 days)', 'PayPal'] }], tools: [{ t: 'Export', ic: 'file', toast: 'Purchase log exported.' }],
      acts: (sub ? [] : [{ t: 'Courses included', ic: 'book', pop: 'shopCourses' }, { t: 'Learners included', ic: 'users', pop: 'shopLearners' }]).concat([{ t: 'Invoice', ic: 'file', pop: 'invDetail' }]) });
  }
  function manageTable(k) {
    var D = UI.data, T = cur({ q: new URLSearchParams('type=' + k) });
    var S = window.LMSSHOP, role = window.LMSAPP && LMSAPP.ctx().role, mine = [], yr = new Date(); yr.setFullYear(yr.getFullYear() + 1);
    if (S) S.orders().forEach(function (o) { if (o.role !== role) return; o.items.forEach(function (it, j) { if (it.k === k && it.n) mine.push({ id: 'o' + o.no + j, b: it.t, used: 0, n: it.n * it.q, exp: yr.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }), auto: 'On', st: 'Active', fresh: 1, it: it }); }); });
    var rows = mine.concat(Array.from({ length: 12 }, function (_, i) { var sz = (SIZES[k] || SIZES.credits)[i % 3], n = sz[0], used = Math.round(n * ((i * 23) % 100) / 100); return { id: k + '-' + i, b: T.t + ' · ' + n, used: used, n: n, exp: D.date(i, -40), auto: i % 3 ? 'On' : 'Off', st: i === 5 ? 'Expired' : i === 8 ? 'Suspended' : 'Active', it: { id: k + '-top-' + n, t: T.t + ' · ' + plural(n, unit(k)), d: valid(k), price: shopPrice(k, sz), k: k, n: n } }; }));
    /* J76 C-201: credits never expire; a yearly bundle is Expired only once its date has passed */
    var never = k !== 'subscriptions' && !/^mandatory/.test(k), fd = function (n) { return new Date(Date.now() + n * 864e5).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); };
    rows.forEach(function (r, i) { if (never) { r.exp = 'Never expires'; if (r.st === 'Expired') r.st = 'Active'; } else if (!r.fresh) { var j = i - mine.length; r.exp = fd(j === 5 ? -26 : 34 + j * 27); if (j === 5) r.auto = 'Off'; } });
    /* J76 C-198: what is left in the bundles adds up to "Your balance"; expired and suspended bundles have nothing left to use */
    if (S) { var left = S.bal(k), base = rows.filter(function (r) { return !r.fresh; }), on = base.filter(function (r) { return r.st === 'Active'; });
      mine.forEach(function (r) { var g = Math.max(0, Math.min(r.n, left)); r.used = r.n - g; left -= g; }); base.forEach(function (r) { r.used = r.n; });
      for (var go = 1; left > 0 && go;) { go = 0; on.forEach(function (r, i) { var g = Math.min(left, r.used, Math.max(1, Math.round(r.n * (1 + i * 3 % 4) / 10))); if (g > 0) { r.used -= g; left -= g; go = 1; } }); }
      if (left > 0 && base[0]) { base[0].n += left; } }
    var M = S ? S.mng() : {}; rows.forEach(function (r) { var m = M[r.id]; if (m && m.auto) r.auto = m.auto; });
    rows.forEach(function (r, i) { r.sr = i + 1; r.sec = k === 'multi-credits' ? 'All sectors' : LIVE_SECT[[0, 11, 7, 4, 8, 15][i % 6]]; }); /* J21 C-065: live Sr. No. and Sector */
    MROWS = {}; rows.forEach(function (r) { MROWS[r.id] = r; });
    return UI.table({ id: 'mng', caption: 'Purchased bundles', rows: rows, search: false, cols: [{ t: 'Sr. No.', k: 'sr' }, { t: 'Sector', k: 'sec' }, { t: 'Bundle', f: function (r) { return '<b>' + UI.esc(r.b) + '</b>' + (r.fresh ? ' ' + UI.badge('New', 'mint') : ''); } }, { t: isSub(k) ? 'How Many Learners Remaining' : 'How Many Credits Remaining', f: function (r) { var p = Math.round(r.used / r.n * 100); return '<b>' + (r.n - r.used) + '</b> <small class="muted">(' + r.used + ' of ' + r.n + ' used)</small> ' + '<span class="mngp">' + UI.progress(p, 'Used') + '</span>'; } }, { t: 'Expiry Date', k: 'exp' }, { t: 'Auto-renew', f: function (r) { return '<label class="swt swt--inline"><input type="checkbox"' + (r.auto === 'On' ? ' checked' : '') + ' data-mng-auto="' + UI.esc(r.id) + '"><i></i><span class="sr-only">Auto-renew ' + r.b + '</span></label>'; } }, { t: 'Status', f: function (r) { return UI.badge(r.st); } }],
      filters: [{ k: 'st', t: 'Status', opts: ['Active', 'Expired', 'Suspended'] }], acts: [{ t: 'Top up', ic: 'plus', attr: ' data-mng="topup"' }, LMSAPP.ctx().learner ? { t: 'Allocate', ic: 'bag', href: function () { return LMSAPP.ctx().href('/en/course-cat/all'); } } /* J76 C-199: a learner picks courses for themself in Available Courses */ : { t: 'Allocate', ic: 'bag', toast: 'Opening Allocate Multiple Courses…' }, { t: 'Cancel renewal', ic: 'pause', attr: ' data-mng="cancel"' }] });
  }
  var POPS = {
    shopCourses: { code: 'Shop', t: 'Courses included', ic: 'book', wide: 1, body: function (c) { var k = (c.q && c.q.get('type')) || (/manage/.test(location.pathname) ? 'subscriptions' : 'credits'), sub = isSub(k);
      /* J5 round 2: live's Course Included columns (#, Course Name, Learners Remaining, Credits Used, Expiry Date); course length kept */
      /* J68 VTH-021: before buying, learners see what the course is and what it costs, not usage figures */
      if (c.learner && !/manage|purchase-log/.test(location.pathname)) { var ty = c.q && c.q.get('type'), pay = ty === 'collaboration' ? 'Price on request' : sub ? 'Included' : ty === 'f2f-credits' ? '1 F2F credit' : '1 credit';
        return '<p class="pop__lead">' + (ty === 'collaboration' ? 'These courses are priced on request, so there is nothing to buy here yet. To get a quote, close this window and choose <b>Request price</b> on the course you want. We’ll reply with a price and the next steps.' /* J81 VTH-018: ours */ : 'The courses you can choose from once you buy.') + '</p>' + UI.table({ id: 'shC', caption: 'Courses included', size: 6, rows: UI.data.courses.map(function (t, i) { return { id: i, n: i + 1, t: t, l: (1 + i % 4) + (i % 4 ? ' hours' : ' hour'), p: pay }; }), ph: 'Search courses', cols: [{ t: '#', k: 'n', num: 1 }, { t: 'Course Name', f: function (r) { return '<b>' + UI.esc(r.t) + '</b>'; } }, { t: 'Length', k: 'l' }, { t: 'Cost', k: 'p' }] }); }
      return UI.table({ id: 'shC', caption: 'Courses included', size: 6, rows: UI.data.courses.map(function (t, i) { return { id: i, n: i + 1, t: t, l: (1 + i % 4) + ' h', lr: sub ? 'Unlimited' : String(3 + (i * 7) % 20), cu: sub ? 'N/A' : String((i * 3) % 9), ex: sub ? UI.data.date(i % 6, -200) : 'Never expires' /* J67 VTH-060 */ }; }), ph: 'Search courses',
        cols: [{ t: '#', k: 'n', num: 1 }, { t: 'Course Name', f: function (r) { return '<b>' + UI.esc(r.t) + '</b><small class="muted vcid">' + r.l + '</small>'; } }, { t: 'Learners Remaining', k: 'lr' }, { t: 'Credits Used', k: 'cu' }, { t: 'Expiry Date', k: 'ex' }] }); } },
    shopLearners: { code: 'Shop', t: 'Learners included', ic: 'users', wide: 1, body: function (c) { if (c.learner) return '<p class="pop__lead">Only you. Bundles you buy on ' + (c.role === 'individual' ? 'an individual account' : 'your own account') + ' are for your own training.</p>'; return UI.table({ id: 'shL', caption: 'Learners included', size: 6, rows: UI.data.people.slice(0, 30), ph: 'Search learners', cols: [{ t: 'Learner', f: function (p) { return UI.person(p); } }, { t: 'Credits used', f: function (p) { return String(1 + p.id % 5); } }] }); } },
    shopHelp: { code: 'Shop', t: 'Not sure what to buy?', ic: 'help', body: function () { return '<p class="pop__lead">Answer 3 questions and we’ll suggest the right bundle, or talk to our team.</p>' + UI.form({ cols: 1, submit: false, fields: [{ t: 'How many staff?', type: 'select', opts: ['1–10', '11–50', '51–200', '200+'] }, { t: 'What do you need?', type: 'radio', opts: ['Mandatory training', 'Specialist courses', 'Face-to-face sessions', 'A mix'] }, { t: 'Your sector', type: 'select', opts: ['Adult Care', 'Early Years', 'Children’s Services', 'Foster Care'] }] }); }, acts: [{ t: 'Book a call', kind: 'ghost', go: 'bookcall' }, { t: 'Show my bundle', kind: 'primary', done: 'We suggest: Mandatory Care · 25 credits.' }] },
    invDetail: { code: 'Shop', ic: 'file', wide: 1, t: function (c, op) { return 'Invoice ' + invOf(op).no; }, body: function (c, op) { var r = invOf(op), dsc = typeof r.disc === 'number' ? r.disc : (r.discN || 0); var multi = r.lines.length > 1; return UI.kv([['Invoice Number', r.no], ['Date Of Issue', r.at], ['Sector', UI.esc(r.sec || 'Adult Care')], ['Bundle Name', UI.esc(multi ? r.lines.length + ' items' : r.lines[0][0])], ['Credits', r.crd != null ? String(r.crd) : r.n != null ? String(r.n * (r.q || 1)) : 'N/A'], ['Cashback Redeemed', r.cb && !/^£0(\.00)?$/.test(r.cb) ? r.cb : 'N/A'] /* J33 VTH-046: live's Sector and Cashback Redeemed */, ['Bill to', c.role === 'individual' ? c.R.name : 'Brightwood Care Group, 14 Park Row, Leeds LS1 5HD'], ['Payment', r.pay + (r.paidOn && r.paidOn !== '–' && r.paidOn !== 'N/A' ? ', paid ' + r.paidOn : r.dueOn ? ', due ' + r.dueOn : '')], ['Status', UI.badge(r.st)]]) + '<table class="tbl inv"><thead><tr><th>Item</th><th class="num">Qty</th><th class="num">Amount</th></tr></thead><tbody>' + r.lines.map(function (l) { return '<tr><td>' + UI.esc(l[0]) + '</td><td class="num">' + l[1] + '</td><td class="num">' + UI.data.money(l[2]) + '</td></tr>'; }).join('') + (dsc ? '<tr><td>Promo</td><td></td><td class="num">−' + UI.data.money(dsc) + '</td></tr>' : '') + '<tr><td>VAT 20%</td><td></td><td class="num">' + UI.data.money(r.net * 0.2) + '</td></tr><tr><td><b>Total</b></td><td></td><td class="num"><b>' + UI.data.money(r.net * 1.2) + '</b></td></tr></tbody></table>'; }, acts: function (c) { return [{ t: 'Email invoice', kind: 'ghost', toast: 'Invoice emailed to ' + c.R.email + '.' }, { t: 'Download PDF', kind: 'primary', done: 'Invoice downloaded.' }]; } },
    mngCancel: { code: 'Shop', t: 'Cancel auto-renew?', tone: 'yellow', ic: 'alert', body: function () { var r = MROWS[PEND]; return (r ? '<p class="pop__small"><b>' + UI.esc(r.b) + '</b></p>' : '') + '<p class="pop__lead">' + (r && r.exp === 'Never expires' ? 'This bundle will no longer top up by itself. The credits you have left never expire, so you can still use them.' : 'The bundle stays active until it expires' + (r ? ' on ' + r.exp : '') + ', then stops.') /* J76 C-200 */ + (LMSAPP.ctx().learner ? ' You keep your certificates.' : ' Learners keep their certificates.') + '</p>'; }, acts: [{ t: 'Keep renewing', kind: 'ghost', close: 1 }, { t: 'Cancel renewal', kind: 'danger', done: 'Auto-renew cancelled.', run: function () { setAuto(PEND, false); } }] }
  };
  /* J68 VTH-005: subtotal, VAT and total next to Pay now; follows the package you pick, and so does the invoice */
  function buySum(t, p) { Object.assign(INV0, { lines: [[t, 1, p]], net: p, crd: /credit/.test(t) ? parseInt(t, 10) : null }); return '<h3>Order summary</h3>' + UI.kv([['Package', UI.esc(t)], ['Subtotal', UI.data.money(p)], ['VAT (20%)', UI.data.money(p * 0.2)], ['Total to pay', '<b>' + UI.data.money(p * 1.2) + '</b>']]); }
  document.addEventListener('change', function (e) { var t = e.target, b = document.getElementById('buySum'); if (t.name === 'pkg' && b) b.innerHTML = buySum(t.dataset.t, +t.dataset.p); });
  /* J9: invoice rows registered by id so the pop-up shows the row that was clicked (was always VTH-48247) */
  var INV = {}, INV0 = { no: 'VTH-48247', at: '3 Dec 2026', pay: 'Invoice (30 days)', dueOn: '2 Jan 2027', st: 'Paid', lines: [['Online Bundle · 50 credits', 1, 100]], net: 100 };
  function regInv(rows) { rows.forEach(function (r) { INV[r.id] = r; }); return rows; }
  function invOf(op) { var k = op && op.dataset && op.dataset.rid; return (k != null && INV[k]) || INV0; }
  var MROWS = {}, PEND = null;
  function setAuto(id, on) {
    if (!id || !window.LMSSHOP) return; LMSSHOP.setMng(id, { auto: on ? 'On' : 'Off' }); if (MROWS[id]) MROWS[id].auto = on ? 'On' : 'Off';
    var cb = document.querySelector('[data-mng-auto="' + (window.CSS && CSS.escape ? CSS.escape(id) : id) + '"]'); if (cb) cb.checked = !!on;
  }
  function balLine(k) {
    if (!window.LMSSHOP) return '';
    return '<p class="shp-bal">Your balance: <b>' + plural(LMSSHOP.bal(k), unit(k)) + '</b></p>';
  }
  document.addEventListener('change', function (e) {
    var t = e.target; if (!t.dataset || !t.dataset.mngAuto) return;
    setAuto(t.dataset.mngAuto, t.checked); LMSAPP.toast(t.checked ? 'Auto-renew switched on.' : 'Auto-renew switched off.');
  });
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-mng]'); if (!t) return;
    var r = MROWS[t.dataset.rid]; if (!r) return;
    if (t.dataset.mng === 'topup') { LMSSHOP.setBuy(Object.assign({}, r.it, { id: 'top-' + r.id, t: r.it.t + ' (top up)', q: 1 })); LMSAPP.openPop('quickCheckout', t); }
    if (t.dataset.mng === 'cancel') { if (r.auto === 'Off') { LMSAPP.toast('Auto-renew is already off for this bundle.'); return; } PEND = r.id; LMSAPP.openPop('mngCancel', t); }
  });
  window.SHOP = { regInv: regInv, buySum: buySum, MANAGE: MANAGE, sectors: sectors, isSub: isSub, numPick: numPick, suitable: suitable, balLine: balLine, plural: plural, TYPES: TYPES, types: types, cur: cur, bundles: bundles, PRICED: PRICED, sectorOf: sectorOf, sectorPicker: sectorPicker, bundleCard: bundleCard, typeTabs: typeTabs, sectionNav: sectionNav, logTable: logTable, manageTable: manageTable, POPS: POPS };
})();
