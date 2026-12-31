/* Social Tap · connected demo (Neil, 19 Dec: "send me social tap fully connected so I can test it all fully").
   One shared demo state for Brand, Creator, Customer and Admin in the same browser:
   brand page → campaign linked to it → creator accepts and shares a tracking link → customer buys or books through
   that link → the sale lands in Brand sales, Creator earnings and Admin, with notifications for each.
   Loaded by app screens (app/assets/st-link.js) and shop pages (../../app/assets/st-link.js).
   State: localStorage "st-link" { camps, conn, joined, pages, attr, feed, clicks }. Sales records go into "st-sx" ST.extra,
   the same list the Sales & Bookings screens already read. Payments and outside stores stay simulated. */
(function () {
  if (window.stLink) return;
  var KEY = 'st-link';
  var SX = 'st-sx';
  var NOW = 'Fri 20 Mar 2026, 2:05pm';
  var TODAY = '20 Mar 2026', TS = 20260320;

  // where this file lives tells us where the social-tap root is, on localhost and on Vercel alike
  var me = document.currentScript && document.currentScript.src;
  var ROOT = me ? new URL('../../', me).href : new URL('./', location.href).href;
  function url(p) { return new URL(p, ROOT).href; }

  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  var S = load();
  function norm() { S.camps = S.camps || []; S.conn = S.conn || {}; S.joined = S.joined || {}; S.pages = S.pages || []; S.feed = S.feed || []; S.clicks = S.clicks || []; }
  norm();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode */ } }
  function fresh() { S = load(); norm(); return S; }

  var BIZ = { spring: 'Spring Edit', halo: 'Halo Hair Studio', grind: 'Grind & Co.' };
  var CREATORS = { maya: 'Maya R.', ben: 'Ben K.', sarah: 'Sarah M.', aisha: 'Aisha K.' };
  // people from My collaborations who are in campaigns but have no demo login of their own: name, photo, handle (QA B-171)
  var FACES = { james: ['James R.', 'ds-james-r.jpg', '@jamesr.coffee'], amy: ['Amy L.', 'ds-amy.jpg', '@amyeats.mcr'], matt: ['Matt T.', 'ds-matt.jpg', '@mattt.eats'], priya: ['Priya N.', 'hiw2-braids.jpg', '@priya.makes'], ravi: ['Ravi S.', 'hm-b-m3.jpg', '@ravi.reviews'], ella: ['Ella W.', 'hb-florist.jpg', '@ellaw.home'], lily: ['Lily P.', 'br-m2.jpg', '@lilyp.blooms'] };
  function nameOf(cid) { return CREATORS[cid] || (FACES[cid] || [cid])[0]; }
  // link clicks in the example data: the same numbers as the page visits in Sales & performance (QA B-170)
  var CLICKS0 = { 'spring-edit': { maya: 200, ben: 340 }, 'halo-spring-slots': { sarah: 410 } };

  // ------------------------------------------------------------------ pages the brand has built (sales pages customers land on)
  // path is relative to the social-tap folder. kind = what a customer does there.
  var PAGES = [
    { id: 'pg-spring', biz: 'spring', name: 'Spring Edit collection', type: 'Shop page', kind: 'order', path: 'shop/maya-spring-edit/index.html', img: 'post10.jpg' },
    { id: 'pg-halo', biz: 'halo', name: 'Halo booking page', type: 'Booking page', kind: 'appointment', path: 'shop/halo-hair-studio/index.html', img: 'hp2-young.jpg' },
    { id: 'pg-table', biz: 'grind', name: 'Weekend brunch tables', type: 'Table booking', kind: 'reservation', path: 'shop/table/index.html', img: 'goal-local.jpg' },
    { id: 'pg-class', biz: 'grind', name: 'Barista class tickets', type: 'Event page', kind: 'ticket', path: 'shop/events/index.html', img: 'post6.jpg' },
    { id: 'pg-offer', biz: 'grind', name: 'Free pastry offer and gift cards', type: 'Offer page', kind: 'claim', path: 'shop/voucher/index.html', img: 'post9.jpg' },
    { id: 'pg-catering', biz: 'grind', name: 'Office catering quote', type: 'Enquiry form', kind: 'enquiry', path: 'shop/enquire/index.html', img: 'post11.jpg' },
    { id: 'pg-beans', biz: 'grind', name: 'House blend coffee beans', type: 'Product page', kind: 'order', path: 'shop/product/index.html?p=beans', img: 'feed6.jpg' }
  ];
  // template a brand-built page opens on, by catalogue type
  var TEMPLATE = {
    product: ['Product page', 'order', 'shop/product/index.html?p=beans'], bundle: ['Shop page', 'order', 'shop/maya-spring-edit/index.html'],
    digital: ['Product page', 'order', 'shop/product/index.html?p=beans'], service: ['Booking page', 'appointment', 'shop/halo-hair-studio/index.html'],
    reservation: ['Table booking', 'reservation', 'shop/table/index.html'], event: ['Event page', 'ticket', 'shop/events/index.html'],
    voucher: ['Offer page', 'claim', 'shop/voucher/index.html'], enquiry: ['Enquiry form', 'enquiry', 'shop/enquire/index.html'],
    form: ['Enquiry form', 'enquiry', 'shop/enquire/index.html'], signup: ['Offer page', 'claim', 'shop/voucher/index.html']
  };
  function pages(biz) { fresh(); var l = PAGES.concat(S.pages); return biz && biz !== 'all' ? l.filter(function (p) { return p.biz === biz; }) : l; }
  function page(id) { return pages().filter(function (p) { return p.id === id; })[0] || null; }
  // a page the brand creates in the builder ("Create a new page" in Create a campaign)
  function addPage(o) {
    fresh(); var cat = o.cat || 'product', t = TEMPLATE[cat] || TEMPLATE.product;
    var id = 'pg-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    var own = cat === 'product' || cat === 'digital';   // a product gets its own product page in the shop
    var p = { id: id, biz: o.biz || 'grind', name: o.name || 'New page', type: o.type || t[0], kind: o.kind || t[1], path: o.path || (own ? 'shop/product/index.html?p=' + id : t[2]), img: o.img || 'post12.jpg', mine: true, at: TODAY, cat: cat };
    if (o.price != null && !isNaN(+o.price)) p.price = +o.price;
    if (own) p.prod = { price: p.price || 0, desc: o.desc || '' };
    S.pages.push(p); save(); return p;
  }

  // ------------------------------------------------------------------ campaigns (seeded ones match the sales records)
  var CAMPS = [
    { id: 'spring-edit', title: 'Spring Edit', biz: 'spring', goal: 'buy', comm: 10, page: 'pg-spring', creators: ['maya', 'ben'], status: 'live', img: 'post10.jpg', seed: true },
    { id: 'halo-spring-slots', title: 'Halo spring slots', biz: 'halo', goal: 'book', comm: 10, page: 'pg-halo', creators: ['sarah', 'maya'], status: 'live', img: 'hp2-young.jpg', seed: true },
    { id: 'weekend-brunch', title: 'Weekend brunch', biz: 'grind', goal: 'book', comm: 0, page: 'pg-table', creators: ['aisha'], status: 'live', img: 'post2.jpg', seed: true },
    { id: 'office-catering', title: 'Office catering', biz: 'grind', goal: 'enquire', comm: 12, flat: true, page: 'pg-catering', creators: ['aisha'], status: 'live', img: 'post11.jpg', seed: true },
    { id: 'barista-class', title: 'Barista class', biz: 'grind', goal: 'register', comm: 10, page: 'pg-class', creators: ['sarah'], status: 'live', img: 'post6.jpg', seed: true },
    // My campaigns (main app) that are not linked to a page yet: Campaign connections lets the brand connect them
    { id: 'discover-our-new-menu', title: 'Discover Our New Menu', biz: 'grind', goal: 'content', comm: 10, page: '', creators: ['sarah', 'aisha', 'lily'], ask: ['aisha', 'lily'], status: 'live', img: 'post12.jpg', seed: true },
    { id: 'weekend-brunch-buzz', title: 'Weekend Brunch Buzz', biz: 'grind', goal: 'content', comm: 10, page: '', creators: ['james', 'amy', 'matt'], status: 'live', img: 'post2.jpg', seed: true },
    { id: 'sunday-roast-pop-up', title: 'Sunday Roast Pop-up', biz: 'grind', goal: 'content', comm: 10, page: '', creators: ['matt'], status: 'live', img: 'hb-chef.jpg', seed: true },
    { id: 'christmas-gift-cards', title: 'Christmas Gift Cards', biz: 'grind', goal: 'content', comm: 10, page: '', creators: ['priya'], status: 'live', img: 'goal-launch.jpg', seed: true },
    { id: 'pumpkin-spice-return', title: 'Pumpkin Spice Return', biz: 'grind', goal: 'content', comm: 10, page: '', creators: ['ravi'], status: 'live', img: 'post6.jpg', seed: true },
    { id: 'dog-friendly-cafe', title: 'Dog-Friendly Café', biz: 'grind', goal: 'content', comm: 10, page: '', creators: ['ella'], ask: ['ella'], status: 'live', img: 'post3.jpg', seed: true }
  ];
  function camps(biz) {
    fresh();
    var own = {}; S.camps.forEach(function (c) { if (!own[c.id]) own[c.id] = c; });
    var seedIds = {}; CAMPS.forEach(function (c) { seedIds[c.id] = 1; });
    var l = CAMPS.map(function (c) { return Object.assign({}, own[c.id] || c); }).concat(S.camps.filter(function (c, i) { return !seedIds[c.id] && own[c.id] === c; }).map(function (c) { return Object.assign({}, c); }));
    l.forEach(function (c) {
      if (Object.prototype.hasOwnProperty.call(S.conn, c.id)) c.page = S.conn[c.id];
      c.win = +c.win || 7; c.slug = c.slug || c.id;
      var j = S.joined[c.id] || {};
      c.people = (c.creators || []).map(function (cid) { return { id: cid, name: nameOf(cid), st: j[cid] || (c.seed && (c.ask || []).indexOf(cid) < 0 ? 'accepted' : 'invited') }; });
    });
    return biz && biz !== 'all' ? l.filter(function (c) { return c.biz === biz; }) : l;
  }
  function camp(id) { return camps().filter(function (c) { return c.id === id; })[0] || null; }
  // the brand publishes a campaign (Create a campaign → Publish). Same id again updates it.
  function publish(o) {
    fresh();
    var prev = S.camps.filter(function (x) { return x.id === o.id; })[0];
    var c = Object.assign({ id: 'cmp-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), biz: 'grind', goal: 'buy', comm: 10, page: '', creators: [], status: 'live', img: 'post12.jpg', at: TODAY }, o);
    c.win = parseInt(c.win, 10) || 7;   // "7 days" from the campaign's Link credit window
    c.slug = (prev && prev.slug) || slugFor(c.title, c.id);
    S.camps = S.camps.filter(function (x) { return x.id !== c.id; }); S.camps.unshift(c);
    if (c.page) S.conn[c.id] = c.page;
    S.joined[c.id] = S.joined[c.id] || {};
    var ask = c.approve || [];   // creators asked to approve the terms first (status 'approval')
    save();
    (c.creators || []).forEach(function (cid) {
      var was = S.joined[c.id][cid];
      if (ask.indexOf(cid) > -1 && was !== 'accepted') { S.joined[c.id][cid] = 'approve'; note('creator:' + cid, 'Approval request from ' + BIZ[c.biz], '"' + c.title + '" · ' + rewardOf(c) + '. Check the terms and approve to get your tracking link.', 'app/creator/opportunities/index.html?camp=' + c.id); return; }
      if (!was || was === 'approve') { S.joined[c.id][cid] = 'invited'; note('creator:' + cid, 'New campaign from ' + BIZ[c.biz], '"' + c.title + '" · ' + rewardOf(c) + '. Accept it to get your tracking link.', 'app/creator/opportunities/index.html?camp=' + c.id); return; }
      if (was === 'accepted' && c.status !== 'approval' && (!prev || prev.status === 'approval')) note('creator:' + cid, '"' + c.title + '" is ' + (c.status === 'scheduled' ? 'scheduled' : 'live'), 'You already approved it, so your tracking link is ready to share.', 'app/creator/opportunities/index.html?camp=' + c.id);
    });
    if (c.status !== 'approval') note('admin', 'Campaign published', BIZ[c.biz] + ' published "' + c.title + '"' + (c.page ? ', linked to ' + ((page(c.page) || {}).name || 'a page') : ', not linked to a page yet') + '.', 'app/admin/campaigns/index.html');
    save(); return c;
  }
  // the brand deletes a campaign nobody has accepted yet: its invites and connected page go too
  function remove(id) {
    fresh(); S.camps = S.camps.filter(function (x) { return x.id !== id; }); delete S.conn[id]; delete S.joined[id]; save();
  }
  // Campaign connections: connect, change or disconnect a page ('' disconnects)
  function connect(campId, pageId) {
    fresh(); S.conn[campId] = pageId || ''; save();
    var c = camp(campId), p = page(pageId);
    if (c) (c.people || []).filter(function (x) { return x.st === 'accepted'; }).forEach(function (x) {
      note('creator:' + x.id, p ? 'Your link now opens ' + p.name : 'Campaign link paused', p ? 'Your tracking link for "' + c.title + '" now opens ' + p.name + '. Nothing to change in your posts.' : BIZ[c.biz] + ' disconnected the page from "' + c.title + '". Your link shows a holding message until a page is connected.', 'app/creator/sales-sharing/index.html');
    });
    return c;
  }
  function rewardOf(c) { return c.flat ? '£' + c.comm + ' per accepted enquiry' : c.comm ? c.comm + '% commission' : 'paid per result'; }
  // readable link name, like the seeded ones: "Spring launch" -> spring-launch (unique)
  function slugFor(title, id) {
    var b = String(title || '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, '') || String(id).toLowerCase();
    var used = {}; CAMPS.concat(S.camps).forEach(function (x) { if (x.id !== id) used[x.slug || x.id] = 1; });
    var s = b, n = 2; while (used[s]) s = b + '-' + n++;
    return s;
  }
  function join(campId, cid, st) {
    fresh(); S.joined[campId] = S.joined[campId] || {}; var was = S.joined[campId][cid]; S.joined[campId][cid] = st || 'accepted'; save();
    var c = camp(campId); if (!c) return null;
    if (c.status === 'approval') note('brand', (CREATORS[cid] || cid) + (st === 'declined' ? ' turned down ' : ' approved ') + '"' + c.title + '"', st === 'declined' ? 'Change the terms and ask again, or pick another creator.' : 'Publish it from Create a campaign. Their tracking link works as soon as it\'s live.', 'app/brand/campaign-new/index.html?sales=1&camp=' + encodeURIComponent(campId) + '#sx-6');
    else note('brand', (CREATORS[cid] || cid) + (st === 'declined' ? ' declined ' : ' accepted ') + '"' + c.title + '"', st === 'declined' ? 'You can invite another creator from Find my people.' : 'Their tracking link is live in Campaign connections.', 'app/brand/sales-connections/index.html?camp=' + c.id);
    return c;
  }
  function invite(campId, cid) {
    fresh(); var c = camp(campId); if (!c) return null;
    var own = S.camps.filter(function (x) { return x.id === campId; })[0];
    if (own) { if (own.creators.indexOf(cid) < 0) own.creators.push(cid); }
    else { var seed = CAMPS.filter(function (x) { return x.id === campId; })[0]; if (seed && seed.creators.indexOf(cid) < 0) { S.camps.unshift(Object.assign({}, seed, { creators: seed.creators.concat(cid), seed: true })); } }
    S.joined[campId] = S.joined[campId] || {}; if (!S.joined[campId][cid]) S.joined[campId][cid] = 'invited';
    save();
    note('creator:' + cid, 'Invite from ' + BIZ[c.biz], '"' + c.title + '". Accept it to get your tracking link.', 'app/creator/opportunities/index.html?camp=' + c.id);
    return camp(campId);
  }

  // ------------------------------------------------------------------ tracking links
  function trackPath(campId, cid) { return 'shop/go/index.html?k=' + encodeURIComponent(campId) + '&c=' + encodeURIComponent(cid); }
  function trackUrl(campId, cid) { return url(trackPath(campId, cid)); }
  function trackLabel(campId, cid) { var c = camp(campId); return 'socialtap.co.uk/go/' + (c ? c.slug : campId) + '/' + cid; }
  // the customer opens a tracking link: remember who sent them (the campaign's credit window) and where to land
  function arrive(campId, cid) {
    fresh(); var c = camp(campId);
    if (!c) return { error: 'missing' };
    var p = page(c.page);
    S.attr = { camp: c.id, creator: cid, page: p ? p.id : '', at: Date.now(), win: c.win };
    S.clicks.unshift({ camp: c.id, creator: cid, at: NOW }); S.clicks = S.clicks.slice(0, 200);
    save();
    if (!p) return { error: 'unlinked', camp: c };
    return { camp: c, page: p, href: url(p.path) + (p.path.indexOf('?') > -1 ? '&' : '?') + 'via=' + encodeURIComponent(cid) + '&k=' + encodeURIComponent(c.id) };
  }
  function attr() { fresh(); var a = S.attr; if (!a || Date.now() - a.at > (a.win || 7) * 864e5) return null; var c = camp(a.camp); return c ? { camp: c, creator: a.creator, name: nameOf(a.creator), page: page(a.page) } : null; }
  function clicks(campId, cid) { fresh(); var n0 = 0; Object.keys(CLICKS0).forEach(function (k) { if (!campId || k === campId) Object.keys(CLICKS0[k]).forEach(function (p) { if (!cid || p === cid) n0 += CLICKS0[k][p]; }); }); return n0 + S.clicks.filter(function (k) { return (!campId || k.camp === campId) && (!cid || k.creator === cid); }).length; }

  // ------------------------------------------------------------------ a customer buys, books, enquires or claims
  // o = { kind, biz, item, list, paid, due, value, ref, buyer, when, ts }
  var ST0 = { order: 'awaiting', appointment: 'confirmed', reservation: 'confirmed', ticket: 'confirmed', enquiry: 'new', claim: 'redeemed' };
  var WORD = { order: 'order', appointment: 'booking', reservation: 'table booking', ticket: 'ticket sale', enquiry: 'enquiry', claim: 'offer claim' };
  var AN = { order: 'an order', appointment: 'a booking', reservation: 'a table booking', ticket: 'a ticket sale', enquiry: 'an enquiry', claim: 'an offer claim' };
  function sale(o) {
    var a = attr(); var c = a && a.camp && a.camp.biz === o.biz ? a.camp : null, how = c ? 'link' : '';
    // no tracking link in this browser: a creator's code (or their own page) still credits them, as the campaign promises
    if (!c) { var who = o.codeBy || o.viaCreator; if (who && CREATORS[who]) { var cc = camps(o.biz).filter(function (x) { return x.status === 'live' && (x.creators || []).indexOf(who) > -1; })[0]; if (cc) { c = cc; a = { creator: who, name: CREATORS[who] }; how = o.codeBy === who ? 'code' : 'page'; } } }
    var cid = c ? a.creator : '';
    var list = +o.list || 0, paid = +o.paid || 0, value = o.value != null ? (+o.value || 0) : (list || paid);
    var comm = c ? (c.flat ? (o.kind === 'enquiry' ? c.comm : 0) : Math.round(value * (c.comm || 0)) / 100) : 0;
    var r = {
      id: o.ref, biz: o.biz, kind: o.kind, buyer: o.buyer || 'Demo customer', cust: 'CU-DEMO', item: o.item, list: list, paid: paid,
      comm: comm, creator: cid, code: o.code || '', page: '', landing: c ? c.page : '', ch: how === 'code' ? 'Code ' + o.code : how === 'page' ? 'Creator page' : c ? 'Tracking link' : 'Direct (no creator link)', camp: c ? c.title : '',
      st: o.st || ST0[o.kind] || 'new', pay: o.pay || (paid > 0 ? 'paid' : o.kind === 'reservation' ? 'at-venue' : 'none'), out: 'n/a',
      date: o.when || TODAY, ts: o.ts || TS, isNew: true, live: true,
      match: how === 'code' ? 'Used ' + a.name + '\'s code ' + o.code + ' for "' + c.title + '", so ' + a.name + ' is credited.' : how === 'page' ? 'Bought from ' + a.name + '\'s own page for "' + c.title + '", so ' + a.name + ' is credited.' : c ? 'Came through ' + a.name + '\'s tracking link for "' + c.title + '" and bought on the linked page, so ' + a.name + ' is credited.' : 'No creator link was used, so no commission is due.'
    };
    if (o.due) r.due = +o.due;
    if (o.fulfil) r.fulfil = o.fulfil;
    r.time = NOW.replace(/^.*, /, '');   // e.g. 2:05pm, the demo's clock
    if (r.st === 'awaiting') r.deadline = 'Sat 21 Mar, 2:05pm';
    if (o.staff) r.staff = o.staff; if (o.loc) r.loc = o.loc;
    var X; try { X = JSON.parse(localStorage.getItem(SX)) || {}; } catch (e) { X = {}; }
    X.extra = (X.extra || []).filter(function (x) { return x.id !== r.id; }); X.extra.push(r);
    X.log = X.log || []; X.log.unshift({ type: 'order', text: 'New ' + WORD[o.kind] + ' ' + r.id + ': ' + r.item + (c ? ', via ' + a.name + '\'s link' : '') + '.', ref: r.id, at: NOW.replace(/^\w+ /, ''), by: 'Customer' });
    try { localStorage.setItem(SX, JSON.stringify(X)); } catch (e) { /* private mode */ }
    var money = '£' + (paid || value).toFixed(2);
    note('brand', 'New ' + WORD[o.kind] + ' ' + r.id, r.item + (paid ? ' · ' + money + ' paid' : '') + (c ? ' · via ' + a.name + ', "' + c.title + '"' : ' · direct') + '.', 'app/brand/sales-order/index.html?id=' + encodeURIComponent(r.id));
    if (c) note('creator:' + cid, 'You made ' + AN[o.kind] + ' for ' + BIZ[o.biz], r.item + ' through your "' + c.title + '" link. ' + (comm ? '£' + comm.toFixed(2) + ' commission, ' + (r.st === 'awaiting' ? 'expected once the seller accepts' : 'expected once it is complete') + '.' : 'No commission on this one.'), 'app/creator/sales-transactions/index.html');
    note('admin', 'New ' + WORD[o.kind] + ' ' + r.id, BIZ[o.biz] + ' · ' + r.item + (c ? ' · credited to ' + a.name.replace(/\.$/, '') : ' · no creator') + '.', 'app/admin/sales-orders/index.html');
    return r;
  }

  // ------------------------------------------------------------------ notifications (brand · creator:<id> · admin)
  function note(to, subj, body, href) {
    S.feed.unshift({ id: 'LK-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), to: to, subj: subj, body: body, href: href || '', at: NOW.replace(/^\w+ /, '').replace(/^(\d+ \w+) \d{4},/, '$1,') });
    S.feed = S.feed.slice(0, 120); save();
  }
  function feed(to) { fresh(); return S.feed.filter(function (n) { return n.to === to; }).map(function (n) { return Object.assign({}, n, { url: n.href ? url(n.href) : '' }); }); }

  // ------------------------------------------------------------------ reset everything this browser holds for the demo
  function reset() {
    try {
      Object.keys(localStorage).forEach(function (k) { if (/^st-|^picks-basket$|^bookings$|^orders$|^claims$|^entries$/.test(k)) localStorage.removeItem(k); });
      Object.keys(sessionStorage).forEach(function (k) { if (/^st-/.test(k)) sessionStorage.removeItem(k); });
    } catch (e) { /* private mode */ }
    S = {}; norm();
  }

  window.stLink = {
    NOW: NOW, ROOT: ROOT, url: url, BIZ: BIZ, CREATORS: CREATORS,
    pages: pages, page: page, addPage: addPage,
    camps: camps, camp: camp, publish: publish, remove: remove, connect: connect, join: join, invite: invite,
    trackPath: trackPath, trackUrl: trackUrl, trackLabel: trackLabel, arrive: arrive, attr: attr, clicks: clicks, FACES: FACES, nameOf: nameOf,
    sale: sale, note: note, feed: feed, reset: reset
  };
})();
