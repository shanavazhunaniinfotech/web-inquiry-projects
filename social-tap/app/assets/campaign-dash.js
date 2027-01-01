/* Social Tap · Screen 09 "My campaign dashboard" (Neil's Create Campaign brief, 9 Dec).
   One dashboard per campaign, opened from My campaigns. AI summarises, drafts and flags; it never accepts work or releases money.
   Every brand action is written to the audit trail. Figures are illustrative sample data in this prototype. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var toast = function (m) { if (window.stToast) window.stToast(m); };
  var IMG = '../../../img/';
  var Q = new URLSearchParams(location.search), S = window.stCamp;
  var id = Q.get('c') || 'discover-our-new-menu';
  var K = window.stLink, KC = K ? K.camp(id) : null;
  if (!S.find(id) && !KC && !Q.get('t')) { // a wrong ID never shows another campaign (QA W-093)
    document.querySelector('main.content').innerHTML = '<div class="page-head"><div><div class="crumbs"><a href="../campaigns/"><i class="ph-bold ph-arrow-left"></i>My campaigns</a><span>/</span><span>Not found</span></div><h1 class="mt-8">Campaign <span class="pk">not found</span></h1></div></div><section class="card mt-16 st-nf"><i class="ph-duotone ph-magnifying-glass"></i><h2>We can\'t find “' + esc(id.slice(0, 40)) + '”</h2><p>The link may be old or mistyped. Check the ID, or pick one from the list.</p><a class="btn btn-primary" href="../campaigns/">Back to My campaigns</a></section>';
    document.title = 'Campaign not found · Social Tap'; return;
  }
  var C = S.find(id) || (KC ? { id: KC.id, title: KC.title, status: KC.status === 'scheduled' ? 'live' : (KC.status || 'live'), img: KC.img, desc: 'Sales campaign for ' + (K.BIZ[KC.biz] || '') + '.' } : null) || (Q.get('t') ? { id: id, title: Q.get('t'), status: 'live', img: 'post12.jpg' } : S.seeds['discover-our-new-menu']);
  id = C.id;
  var KEY = 'st-cd-' + id;
  var st; try { st = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { st = null; }

  // Work orders, people, dates and money come from the one collaboration record, so they match My campaigns,
  // My collaborations and Payments (QA B-117, B-119, B-120). A campaign you just made starts empty (QA B-229).
  var SD = S.seeds[id], SAMPLE = !!SD && SD.id === 'discover-our-new-menu', ROWS = stCollabs.camp((SD || C).title);
  var APPS = SD ? SD.apps : 0, OVER = !!SD && SD.status === 'completed', NOW = stCollabs.today, fd = function (d) { return d.getDate() + ' ' + d.toLocaleString('en-GB', { month: 'short' }).slice(0, 3); }, off = function (o, n) { return new Date(+new Date(o.due) - n * 864e5); };
  var one = function (n) { return n.split(' ')[0]; }, list = function (o) { return o.del.map(function (x) { return x.replace('×', ''); }).join(', '); }, DEAL = ROWS.filter(function (o) { return o.stage !== 'pending'; }), PEND = ROWS.filter(function (o) { return o.stage === 'pending'; });
  var add = function (a, k) { return a.reduce(function (t, o) { return t + o[k]; }, 0); }, HELD = DEAL.filter(function (o) { return o.stage !== 'completed'; }), PAID = DEAL.filter(function (o) { return o.stage === 'completed'; });
  var NICHE = { 'Sarah M.': 'Food and lifestyle', 'Aisha K.': 'Family days out and local events', 'James R.': 'Coffee and fitness', 'Matt T.': 'Honest food reviews', 'Amy L.': 'Mum of two, family weekends', 'Lily P.': 'Flowers and lifestyle', 'Ravi S.': 'Local business reviews', 'Tom H.': 'Food and nights out', 'Priya N.': 'Crafts, gifts and markets', 'Marcus D.': 'Fitness and healthy food', 'Ella W.': 'Coffee, dogs and home', 'Ben C.': 'Cooking and recipes', 'Chloe B.': 'Wellbeing and food', 'James T.': 'Barista and home coffee', 'Daniel F.': 'Local events and culture', 'Matt H.': 'Fitness and healthy eating' };
  var pid = function (n) { return n.toLowerCase().replace(/[^a-z]/g, ''); };
  var PEOPLE = [];
  DEAL.concat(PEND).forEach(function (o) {
    if (PEOPLE.some(function (p) { return p.n === o.who; })) return;
    PEOPLE.push({ id: pid(o.who), n: o.who, img: o.img, s: o.stage === 'pending' ? 'Negotiating' : 'Agreed', niche: NICHE[o.who], sum: o.stage === 'pending' ? 'Offered ' + list(o) + ' for £' + o.fee + '. The agreement is not signed yet.' : 'Agreed ' + list(o) + ' for £' + o.fee + '. ' + (o.stage === 'completed' ? 'All approved and paid.' : (o.sent ? o.sent + ' of ' + o.all + ' sent. ' : '') + 'Due ' + fd(new Date(o.due)) + '.') });
  });
  if (SAMPLE) PEOPLE.push({ id: 'jamest', n: 'James T.', img: 'ds-james-t.jpg', s: 'Negotiating', niche: NICHE['James T.'], sum: 'Keen on a "how to order" video. Asked for £45 and to film before 9am. You haven\'t replied about the price yet.' });
  if (APPS) [['Tom H.', 'hb-worker.jpg', 'Shortlisted', 'Applied with two food videos. No conversation yet.'], ['Ben C.', 'hb-chef.jpg', 'Shortlisted', 'Applied with a recipe idea for your menu.'], ['Daniel F.', 'ds-daniel.jpg', 'Invited', 'You invited Daniel on 7 Dec. No answer yet.'], ['Matt H.', 'ds-matt.jpg', 'Applied', 'Applied with a healthy-brunch idea. Asked about vegan options.'], ['Ella W.', 'hb-florist.jpg', 'Applied', 'Lives nearby and can visit on weekdays.']].forEach(function (a) {
    if (!OVER && PEOPLE.length < 8 && !PEOPLE.some(function (p) { return p.n === a[0]; })) PEOPLE.push({ id: pid(a[0]), n: a[0], img: a[1], s: a[2], niche: NICHE[a[0]], sum: a[3] });
  });
  // B-096: the 12 new applications from Overview are all here, so the card and the list agree
  if (SAMPLE) [['Ella W.', 'hb-florist.jpg', 'Coffee, dogs and home', 'Lives nearby and can visit on weekdays.'], ['Matt H.', 'ds-matt.jpg', 'Fitness and healthy eating', 'Applied with a healthy-brunch idea. Asked about vegan options.'], ['Nadia R.', 'ini-nadiar.svg', 'Food and city breaks', 'Would film a short Reel of the tasting menu.'], ['Owen P.', 'ini-owenp.svg', 'Coffee and design', 'Applied with three photo ideas for the new drinks.'], ['Grace L.', 'ini-gracel.svg', 'Student life and budget eats', 'Can visit any weekday after 2pm.'], ['Zoe M.', 'ini-zoem.svg', 'Baking and desserts', 'Would like to feature the new cakes.'], ['Callum J.', 'ini-callumj.svg', 'Manchester food guide', 'Runs a local food page with 6,200 followers.'], ['Hannah S.', 'ini-hannahs.svg', 'Family weekends', 'Asked if children are welcome in the photos.'], ['Imran A.', 'ini-imrana.svg', 'Halal food reviews', 'Asked which dishes on the menu are halal.'], ['Molly T.', 'ini-mollyt.svg', 'Books and cafes', 'Applied with a "quiet corner" video idea.'], ['Leo B.', 'ini-leob.svg', 'Street photography', 'Offers ten edited photos for your library.'], ['Yasmin K.', 'ini-yasmink.svg', 'Healthy recipes', 'Asked for the allergen list before the visit.'], ['Jack D.', 'ini-jackd.svg', 'Running and brunch', 'Would bring his running club on a weekday.']].forEach(function (a) {
    if (PEOPLE.filter(function (p) { return p.s === 'Applied'; }).length < 12 && !PEOPLE.some(function (p) { return p.n === a[0]; })) PEOPLE.push({ id: pid(a[0]), n: a[0], img: a[1], s: 'Applied', niche: a[2], sum: a[3] });
  });
  // your own campaign: only the people you invited
  var INV = { sarah: 'Sarah M.', aisha: 'Aisha K.', jamest: 'James T.', amy: 'Amy L.', chloe: 'Chloe B.', daniel: 'Daniel F.', james: 'James R.', matt: 'Matt H.' }, FACE = { 'Sarah M.': 'ds-sarah.jpg', 'Aisha K.': 'ds-aisha.jpg', 'James T.': 'ds-james-t.jpg', 'Amy L.': 'ds-amy.jpg', 'Chloe B.': 'ds-chloe.jpg', 'Daniel F.': 'ds-daniel.jpg', 'James R.': 'ds-james-r.jpg', 'Matt H.': 'ds-matt.jpg' };
  if (!SD) (C.invited || []).forEach(function (k) { var n = INV[k]; if (n && !PEOPLE.some(function (p) { return p.n === n; })) PEOPLE.push({ id: pid(n), n: n, img: FACE[n], s: 'Invited', niche: NICHE[n] || '', sum: 'You invited ' + one(n) + '. No answer yet.' }); });
  var ORDERS = DEAL.concat(PEND).map(function (o, i) {
    var p = o.stage === 'pending';
    return { id: 'r' + i, who: pid(o.who), url: o.url, del: list(o), cost: o.fee, rights: 'Your own channels, 12 months', dates: p ? 'Starts when signed · due ' + fd(new Date(o.due)) : 'Agreed ' + fd(new Date(o.agreed)) + ' · due ' + fd(new Date(o.due)), rev: '1 round', s: p ? 'Sent: waiting for ' + o.who : o.stage === 'completed' ? 'Complete' : o.stage === 'awaiting' ? 'Awaiting your approval' : 'In production' };
  });
  if (SAMPLE) ORDERS.push({ id: 'wo4', who: 'jamest', del: '1 TikTok how-to video', cost: 45, rights: 'Not agreed yet', dates: 'Not agreed yet', rev: '1 round', s: 'AI draft: needs your review' });
  function events() {
    var E = [], ev = function (d, t, ic, x, by) { E.push([+d + (+t.slice(0, 2) * 60 + +t.slice(3)) * 6e4, [ic, x, fd(d) + ', ' + t, by]]); }, dt = function (s) { return new Date(s); };
    DEAL.forEach(function (o) {
      var a = dt(o.agreed), n = one(o.who);
      ev(a, '09:30', 'ph-check', 'You accepted the work order with ' + o.who + ' (£' + o.fee + ' held safely)', 'You');
      if (o.stage === 'completed') ev(OVER || dt(o.due) < NOW ? off(o, 1) : NOW, '16:10', 'ph-coins', 'You approved ' + n + '\'s content (£' + o.fee + ' released)', 'You');
      else if (o.sent) ev(new Date(+NOW - (o.stage === 'awaiting' ? 1 : 2) * 864e5), o.stage === 'awaiting' ? '14:02' : '11:20', 'ph-film-strip', o.who + ' sent ' + o.sent + ' of ' + o.all + (o.all > 1 ? ' pieces' : ' piece') + ' for your approval', o.who);
    });
    PEND.forEach(function (o, i) { ev(new Date(2026, 11, 8 - i), '10:12', 'ph-paper-plane-tilt', 'You sent a work order to ' + o.who + ' (£' + o.fee + ')', 'You'); });
    if (SAMPLE) ev(new Date(2026, 11, 9), '18:20', 'ph-robot', 'AI drafted a work order for James T. for your review', 'AI');
    if (!SD) { var L = new Date(C.launched || Date.now()), sub = C.status === 'submitted'; ev(new Date(L.getFullYear(), L.getMonth(), L.getDate()), ('0' + L.getHours()).slice(-2) + ':' + ('0' + L.getMinutes()).slice(-2), sub ? 'ph-paper-plane-tilt' : 'ph-broadcast', sub ? 'You sent the campaign for review' : 'You published the campaign', 'You'); }
    if (SD && !/submitted|draft/.test(SD.status)) { var from = DEAL.length ? Math.min.apply(null, DEAL.map(function (o) { return +dt(o.agreed); })) : +new Date(2026, 11, 7); ev(new Date(from - 5 * 864e5), '09:00', 'ph-broadcast', 'You published the campaign', 'You'); }
    return E.sort(function (a, b) { return b[0] - a[0]; }).map(function (x) { return x[1]; });
  }
  var VER = SD ? 2 : 3; if (!st || st.v !== VER) st = { v: VER, status: st ? st.status : undefined, orders: [], people: [], audit: events() };
  ORDERS.forEach(function (o) { var had = st.orders.filter(function (x) { return x.id === o.id; })[0]; if (!had) st.orders.push({ id: o.id, s: o.s }); else if (o.id !== 'wo4') had.s = o.s; });
  PEOPLE.forEach(function (p) { if (!st.people.some(function (x) { return x.id === p.id; })) st.people.push({ id: p.id, s: p.s }); });
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* private mode */ } }
  function stamp() { var d = new Date(); return d.getDate() + ' ' + d.toLocaleString('en-GB', { month: 'short' }) + ', ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function log(icon, text, by) { st.audit.unshift([icon, text, stamp(), by || 'You']); save(); renderAudit(); }
  function person(pid) { return PEOPLE.filter(function (p) { return p.id === pid; })[0]; }
  function pState(pid) { return st.people.filter(function (p) { return p.id === pid; })[0]; }
  function oState(oid) { return st.orders.filter(function (o) { return o.id === oid; })[0]; }

  // ---------------------------------------------------------------- header
  var title = C.title || 'New campaign', status = st.status || C.status || 'live';
  document.title = title + ' · My campaign · Social Tap';
  $('#cd-title').textContent = title; $('#cd-crumb').textContent = title;
  var RES = '../campaign-results/?c=' + encodeURIComponent(id) + (S.find(id) ? '' : '&t=' + encodeURIComponent(title));
  $('#cd-impact').href = RES;
  var SB = { live: ['b-green', 'Live'], private: ['b-blue', 'Private: invited people only'], submitted: ['b-blue', 'Submitted for review'], completed: ['', 'Completed'], draft: ['', 'Draft'], paused: ['', 'Paused'] };
  var salesOnly = !!KC && !S.find(id);
  // ST2/ST3: the page creators' tracking links open, with a way to connect or change it
  function linkCard() {
    if (!K) return '';
    var c = K.camp(id), p = c && c.page ? K.page(c.page) : null, conn = '../sales-connections/?camp=' + encodeURIComponent(id) + (c ? '' : '&t=' + encodeURIComponent(title));
    return p ? '<div class="cx-page cd-link"><span class="cx-lbl">Linked page</span><img class="cx-thumb" src="' + IMG + esc(p.img) + '" alt=""><div class="cx-pm"><b>' + esc(p.name) + '</b><small>' + esc(p.type) + ' · ' + esc(K.BIZ[p.biz]) + ' · creators\' tracking links open this page</small></div><div class="cx-acts"><a class="btn btn-sm btn-ghost" href="' + esc(K.url(p.path)) + '" target="_blank" rel="noopener"><i class="ph-bold ph-arrow-square-out"></i>Open page</a><a class="btn btn-sm btn-ghost" href="' + conn + '"><i class="ph-bold ph-swap"></i>Change in Campaign connections</a></div></div>'
      : '<div class="cx-page cx-page--none cd-link"><i class="ph-duotone ph-link-break"></i><div class="cx-pm"><b>Not linked to a page</b><small>Connect a shop or booking page so people who see the content can buy or book.</small></div><div class="cx-acts"><a class="btn btn-sm btn-primary" href="' + conn + '"><i class="ph-bold ph-link"></i>Connect</a></div></div>';
  }
  function hero() {
    var b = SB[status] || SB.live, obj = (C.strategy && C.strategy.objective && C.strategy.objective.v) || C.desc || C.text || '';
    $('#cd-hero').innerHTML = '<img src="' + IMG + (C.img || 'post12.jpg') + '" alt=""><div><div class="row wrap" style="gap:8px"><span class="badge ' + b[0] + '">' + esc(b[1]) + '</span>' + (C.when ? '<span class="xs muted">' + esc(C.when) + '</span>' : '') + '</div><h2 style="font-size:20px;font-weight:900;margin:6px 0 2px">' + esc(title) + '</h2><p class="muted small" style="margin:0">' + esc(obj) + '</p></div>'
      + '<div class="row wrap" style="gap:8px"><a class="btn btn-ghost btn-sm" href="' + (salesOnly ? '../sales-connections/?camp=' + encodeURIComponent(id) : '../campaign-new/?c=' + encodeURIComponent(id) + '#step-7') + '">' + (salesOnly ? 'Creators and links' : 'View brief') + '</a><a class="btn btn-ghost btn-sm" href="../messages/"><i class="ph-bold ph-chats-circle"></i>Messages</a></div>';
  }
  hero();
  if (K) { var lc = document.createElement('div'); lc.id = 'cd-linkpage'; lc.innerHTML = linkCard(); $('#cd-hero').insertAdjacentElement('afterend', lc); }
  if (Q.get('edited')) setTimeout(function () { toast('Changes saved'); }, 300);
  var nw = Q.get('new'); if (!SD && status === 'submitted') nw = 'review';
  if (nw) $('#cd-new').innerHTML = '<div class="note mb-16" style="margin-bottom:16px"><i class="ph-duotone ph-confetti"></i><div><b class="strong">' + (nw === 'review' ? 'Your campaign is submitted. We check it within 24 hours, then every creator can see it.' : nw === 'publish' ? 'Your opportunity is live.' : nw === 'private' ? 'Your private campaign is ready. Only the people you invited can see it.' : 'Your invitations are on their way.') + '</b> Nobody is hired and nothing is paid until you both accept a work order. Applications, content and payments will show here as they come in.</div></div>';

  // ---------------------------------------------------------------- AI summary
  function renderAi() {
    var drafts = ORDERS.filter(function (o) { return /AI draft/.test(oState(o.id).s); }).length, wait = HELD.filter(function (o) { return o.stage === 'awaiting'; }), n = add(wait, 'sent'), next = HELD.slice().sort(function (a, b) { return new Date(a.due) - new Date(b.due); })[0];
    $('#cd-ai').innerHTML = '<div class="ai-ic"><i class="ph-fill ph-sparkle"></i></div><div class="ai-txt"><h3><span class="ai-tag">AI</span>Campaign summary</h3><p class="xs muted">Suggestions only. AI never accepts work or releases money.</p>'
      + '<ul class="small" style="margin:8px 0 0;padding-left:18px">'
      + (OVER ? '<li>All work is finished. ' + add(PAID, 'ok') + ' pieces approved and £' + add(PAID, 'fee') + ' paid.</li>' : wait.length ? '<li>' + n + (n === 1 ? ' piece' : ' pieces') + ' of content waiting for your approval, from ' + wait.map(function (o) { return esc(o.who); }).join(' and ').replace(/\.$/, '') + '.</li>' : '<li>No content is waiting for your approval.</li>')
      + (next ? '<li>The next deadline is ' + fd(new Date(next.due)) + ' (' + esc(next.who) + ').</li>' : '')
      + (PEND.length ? '<li>' + PEND.length + (PEND.length === 1 ? ' work order is' : ' work orders are') + ' waiting for a signature: ' + PEND.map(function (o) { return esc(o.who); }).join(' and ').replace(/\.$/, '') + '.</li>' : '')
      + (drafts ? '<li>1 work order drafted for your review (James T.): check the price and usage rights.</li>' : '') + '</ul></div>';
  }

  // ---------------------------------------------------------------- overview
  var ALL = add(DEAL, 'all'), OKD = add(DEAL, 'ok'), SENT = add(DEAL, 'sent'), MAKE = ALL - OKD - SENT;
  var COUNTS = [[APPS, 'Applications', 'people'], [Math.round(APPS / 3), 'Shortlisted', 'people'], [DEAL.length, 'Agreed partnerships', 'orders'], [MAKE, 'In production', 'content'], [SENT, 'Awaiting approval', 'content'], ['£' + add(DEAL, 'fee'), 'Committed', 'payments']];
  $('#cd-counts').innerHTML = COUNTS.map(function (c) { return '<button type="button" class="cd-count" data-go="' + c[2] + '"><b>' + c[0] + '</b><small>' + c[1] + '</small></button>'; }).join('');
  var FL = HELD.filter(function (o) { return o.stage === 'awaiting'; }).map(function (o) { return [o.who + ' sent ' + o.sent + ' of ' + o.all + (o.all > 1 ? ' pieces' : ' piece') + '. Approve or ask for changes by ' + fd(new Date(o.due)) + '.', 'content']; })
    .concat(HELD.filter(function (o) { return o.stage === 'active'; }).map(function (o) { return [o.who + ' still has ' + (o.all - o.sent) + ' of ' + o.all + ' pieces to send. Due ' + fd(new Date(o.due)) + '.', 'content']; }))
    .concat(PEND.map(function (o) { return [o.who + ' has not signed the work order yet.', 'orders']; }), SAMPLE ? [['James T.\'s work order is an AI draft. Usage rights are missing.', 'orders']] : []);
  $('#cd-flags').innerHTML = FL.length ? FL.map(function (f) { return '<div class="cd-flag"><i class="ph-fill ph-warning-circle"></i><div>' + esc(f[0]) + ' <button type="button" class="link" data-go="' + f[1] + '">Open</button></div></div>'; }).join('') : '<p class="muted small">' + (OVER ? 'All work is delivered and approved.' : 'Nothing is due yet.') + '</p>';
  function renderAudit() {
    $('#cd-audit').innerHTML = st.audit.map(function (a) { return '<div class="li"><div class="li-ic"><i class="ph-bold ' + a[0] + '"></i></div><div class="li-main"><b>' + esc(a[1]) + '</b><small>' + esc(a[2]) + ' · ' + esc(a[3]) + '</small></div></div>'; }).join('');
  }

  // ---------------------------------------------------------------- people and messages
  var PB = { Applied: '', Invited: 'b-blue', Shortlisted: 'b-pink', Negotiating: 'b-blue', Agreed: 'b-green' };
  function renderPeople() {
    var f = $('#cd-pf').value;
    var list = PEOPLE.filter(function (p) { return !f || pState(p.id).s === f; });
    $('#n-people').textContent = PEOPLE.length;
    var pn = $('#cd-pnote'); if (pn) pn.textContent = PEOPLE.length ? (PEOPLE.length === 1 ? 'The most recent person' : 'The ' + PEOPLE.length + ' most recent people') + ', out of ' + APPS + ' applications (sample data).' : ''; if (pn && !SD) pn.textContent = PEOPLE.length ? 'People you have invited. Nobody has applied yet.' : '';
    $('#cd-people').innerHTML = list.length ? list.map(function (p) {
      var s = pState(p.id).s;
      return '<div class="li"><img class="av" src="' + IMG + p.img + '" alt=""><div class="li-main"><b>' + esc(p.n) + ' <span class="badge no-dot ' + PB[s] + '">' + s + '</span></b><small>' + esc(p.niche) + '</small><small class="muted"><i class="ph-bold ph-sparkle" style="color:var(--pink)"></i> ' + esc(p.sum) + '</small></div>'
        + '<div class="row wrap" style="gap:6px;justify-content:flex-end"><button type="button" class="btn btn-sm btn-ghost" data-px="' + p.id + '">View</button>' + (s === 'Applied' ? '<button type="button" class="btn btn-sm btn-dark" data-shortlist="' + p.id + '">Shortlist</button>' : '') + '<a class="btn btn-sm btn-soft" href="../messages/?to=' + encodeURIComponent(p.n) + '">Message</a></div></div>';
    }).join('') : '<p class="muted small">' + (PEOPLE.length ? 'No one with this status.' : 'No applications yet. People who apply will show here.') + '</p>';
  }

  // ---------------------------------------------------------------- work orders
  var OB = function (s) { return /production/.test(s) ? 'b-blue' : /approval/.test(s) ? 'b-pink' : /Accepted|Complete/.test(s) ? 'b-green' : ''; };
  function renderOrders() {
    $('#n-orders').textContent = ORDERS.length;
    $('#cd-orders').innerHTML = ORDERS.map(function (o) {
      var p = person(o.who), s = oState(o.id).s;
      return '<tr><td><button type="button" class="link" data-wo="' + o.id + '">' + esc(p.n) + '</button></td><td>' + esc(o.del) + '</td><td>£' + o.cost + '</td><td>' + esc(o.rights) + '</td><td>' + esc(o.dates) + '</td><td>' + esc(o.rev) + '</td><td><span class="badge no-dot ' + OB(s) + '">' + esc(s) + '</span></td></tr>';
    }).join('') || '<tr><td colspan="7" class="muted">No work orders yet. They start here once you agree the work with someone.</td></tr>';
    var nb = $('[data-wo-new]'); if (nb) nb.hidden = !SAMPLE;
  }
  function woModal(oid) {
    var o = ORDERS.filter(function (x) { return x.id === oid; })[0], p = person(o.who), s = oState(oid).s, first = p.n.split(' ')[0];
    var act = /AI draft/.test(s) ? '<p class="xs muted">AI drafted this from your conversation. Check it, then send it. ' + esc(first) + ' must accept before any work starts.</p><div class="row-between mt-12"><button class="btn btn-ghost" data-close>Close</button><button class="btn btn-primary" data-wo-send="' + oid + '">Send to ' + esc(first) + '</button></div>'
      : /approval/.test(s) ? '<p class="xs muted">The content is in. Review it in the collaboration, then approve to release the £' + o.cost + ' held for ' + esc(first) + '. Only you can release it.</p><div class="row-between mt-12"><button class="btn btn-ghost" data-close>Close</button><a class="btn btn-primary" href="' + (o.url || stCollabs.link(p.n)) + '">Review content</a></div>'
      : '<div class="row-between mt-12"><button class="btn btn-ghost" data-close>Close</button><a class="btn btn-soft" href="' + (o.url || stCollabs.link(p.n)) + '">Open collaboration</a></div>';
    $('#cd-wo').innerHTML = '<h2 id="m-wo-t" style="font-size:22px;font-weight:900">Work order · ' + esc(p.n) + '</h2><span class="badge no-dot ' + OB(s) + '">' + esc(s) + '</span>'
      + '<div class="cn-kv mt-12"><span>Deliverables</span><b>' + esc(o.del) + '</b></div><div class="cn-kv"><span>Cost</span><b>£' + o.cost + ' (Social Tap fee £0 on your Pro plan)</b></div><div class="cn-kv"><span>Usage rights</span><b>' + esc(o.rights) + '</b></div><div class="cn-kv"><span>Dates</span><b>' + esc(o.dates) + '</b></div><div class="cn-kv"><span>Revisions</span><b>' + esc(o.rev) + '</b></div><div class="cn-kv"><span>Disclosure</span><b>#ad or paid partnership tag</b></div>' + act;
    openModal('m-wo');
  }

  // ---------------------------------------------------------------- logistics, content, library, payments
  $('#cd-log').innerHTML = DEAL.map(function (o) { var v = off(o, 15), a = new Date(+new Date(o.agreed) + 864e5); if (v < a) v = a; return ['storefront', o.who + ' · visit', fd(v) + ', 10:00 · show the Social Tap pass at the counter', 'Done', 'b-green']; })
    .concat(PEND.map(function (o) { return ['storefront', o.who + ' · visit', 'Date agreed once the work order is signed', 'Not agreed yet', '']; }), SAMPLE ? [['storefront', 'James T. · visit', 'Before 9am requested', 'Not agreed yet', '']] : [])
    .map(function (l) { return '<div class="li"><div class="li-ic"><i class="ph-duotone ph-' + l[0] + '"></i></div><div class="li-main"><b>' + esc(l[1]) + '</b><small>' + esc(l[2]) + '</small></div><span class="badge no-dot ' + l[4] + '">' + esc(l[3]) + '</span></div>'; }).join('') || '<p class="muted small">No visits or deliveries yet.</p>';
  $('#cd-pipe').innerHTML = [[ALL, 'Briefed'], [MAKE, 'In production'], [SENT, 'Awaiting approval'], [0, 'Changes requested'], [OKD, 'Approved and published']].map(function (x) { return '<div><b>' + x[0] + '</b><small>' + x[1] + '</small></div>'; }).join('');
  var PIC = ['post12.jpg', 'feed6.jpg', 'post6.jpg', 'feed8.jpg', 'post3.jpg'];
  $('#cd-subs').innerHTML = DEAL.map(function (o, i) {
    var c = o.stage === 'completed' ? ['Approved and published', 'b-green', 'Finished ' + fd(new Date(o.due))] : o.stage === 'awaiting' ? ['Awaiting approval', 'b-pink', o.sent + ' of ' + o.all + ' sent · due ' + fd(new Date(o.due))] : ['In production', 'b-blue', o.sent + ' of ' + o.all + ' sent · due ' + fd(new Date(o.due))];
    return '<div class="li"><img class="av" style="border-radius:10px" src="' + IMG + PIC[i % 5] + '" alt=""><div class="li-main"><b>' + esc(o.who + ' · ' + list(o)) + '</b><small>' + esc(c[2]) + '</small></div><span class="badge no-dot ' + c[1] + '">' + c[0] + '</span><a class="btn btn-sm btn-ghost" href="' + o.url + '">' + (o.stage === 'awaiting' ? 'Review' : 'Open') + '</a></div>';
  }).join('') || '<p class="muted small">No content yet. It shows here once a work order is signed.</p>';
  $('#cd-lib').innerHTML = PAID.map(function (o, i) { var x = new Date(o.due); return '<figure><img src="' + IMG + PIC[i % 5] + '" alt="' + esc(o.who + ' ' + list(o)) + '"><figcaption><b>' + esc(o.who + ' · ' + list(o)) + '</b><small>Your own channels · expires ' + fd(x) + ' ' + (x.getFullYear() + 1) + '</small></figcaption></figure>'; }).join('') || '<p class="muted small">Approved content shows here with its usage rights. Nothing is approved yet.</p>';
  $('#cd-pay').innerHTML = '<div class="card-head"><h3><i class="ph-duotone ph-wallet"></i>Campaign payments</h3><span class="badge no-dot cw-illus">Illustrative</span></div>'
    + '<div class="cn-kv"><span>Committed in accepted work orders</span><b>£' + add(DEAL, 'fee') + '</b></div><div class="cn-kv"><span>Held safely, waiting for your approval</span><b>£' + add(HELD, 'fee') + '</b></div><div class="cn-kv"><span>Released after you approved</span><b>£' + add(PAID, 'fee') + '</b></div><div class="cn-kv"><span>Offered, not signed yet</span><b>£' + add(PEND, 'fee') + '</b></div><div class="cn-kv"><span>Social Tap platform fee</span><b>£0 on your Pro plan</b></div>'
    + '<p class="xs muted mt-8">Money is released when you approve the content, or 7 days after delivery if you don\'t reply. AI never releases funds.</p>';

  // ---------------------------------------------------------------- manage
  function renderManage() {
    var paused = status === 'paused';
    $('#cd-manage').innerHTML = [
      ['../campaign-new/?c=' + encodeURIComponent(id) + '#step-7', 'pencil-simple', 'Edit the brief', 'Changes go to people only after you confirm them'],
      ['', paused ? 'play' : 'pause', paused ? 'Resume campaign' : 'Pause new applications', paused ? 'People can apply again' : 'Agreed work carries on as normal', 'pause'],
      [RES, 'chart-line-up', 'Measure your impact', 'Spend, reach and results so far'],
      ['../campaign-new/?from=' + encodeURIComponent(id), 'copy', 'Create follow-up campaign', 'Starts a new campaign from this one'],
      ['', 'flag-checkered', 'Close campaign', 'Stop new applications once agreed work is finished', 'close']
    ].concat(S.locked(id) ? [] : [['', 'trash', 'Delete campaign', 'Remove it for good', 'delete']]).map(function (m) { var inner = '<div class="li-ic"><i class="ph-duotone ph-' + m[1] + '"></i></div><div class="li-main"><b>' + m[2] + '</b><small>' + m[3] + '</small></div><i class="ph-bold ph-caret-right"></i>'; return m[0] ? '<a class="li" href="' + m[0] + '">' + inner + '</a>' : '<button type="button" class="li" style="width:100%;text-align:left;background:none;border:0;font:inherit;cursor:pointer" data-manage="' + m[4] + '">' + inner + '</button>'; }).join('');
  }

  // ---------------------------------------------------------------- tabs
  function tab(name, focus) {
    $$('#cd-tabs .tab').forEach(function (t) { var on = t.dataset.cd === name; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus(); });
    $$('.cd-pane').forEach(function (p) { p.hidden = p.dataset.pane !== name; });
    history.replaceState(null, '', location.search + (name === 'overview' ? '' : '#' + name));
  }
  $('#cd-tabs').addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    var ts = $$('#cd-tabs .tab'), i = ts.indexOf(document.activeElement); if (i < 0) return;
    e.preventDefault(); tab(ts[(i + (e.key === 'ArrowRight' ? 1 : ts.length - 1)) % ts.length].dataset.cd, true);
  });
  function openModal(mid) {
    var m = document.getElementById(mid), back = document.activeElement; m.classList.add('is-on');
    setTimeout(function () { var f = m.querySelector('.modal-x'); if (f) f.focus(); }, 40);
    var ob = new MutationObserver(function () { if (m.classList.contains('is-on')) return; ob.disconnect(); if (back && document.body.contains(back)) back.focus({ preventScroll: true }); });
    ob.observe(m, { attributes: true, attributeFilter: ['class'] });
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    var tb = t.closest('#cd-tabs .tab'); if (tb) { tab(tb.dataset.cd); return; }
    var g = t.closest('[data-go]'); if (g) { tab(g.dataset.go); $('#cd-tabs').scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    var px = t.closest('[data-px]'); if (px) { var p = person(px.dataset.px), s = pState(p.id).s; $('#cd-px').innerHTML = '<div class="row" style="gap:14px"><img src="' + IMG + p.img + '" alt="" style="width:64px;height:64px;border-radius:50%;object-fit:cover"><div><h2 id="m-cdp-t" style="font-size:22px;font-weight:900">' + esc(p.n) + '</h2><small class="muted">' + esc(p.niche) + '</small></div></div><span class="badge no-dot mt-12 ' + PB[s] + '">' + s + '</span><div class="note mt-12"><i class="ph-duotone ph-sparkle"></i><div><b class="strong">AI summary of your conversation.</b> ' + esc(p.sum) + '</div></div><p class="xs muted mt-8">Summaries can miss things. Check the conversation before you agree anything.</p><div class="row-between mt-16"><button class="btn btn-ghost" data-close>Close</button><a class="btn btn-primary" href="../messages/?to=' + encodeURIComponent(p.n) + '">Open conversation</a></div>'; openModal('m-person'); return; }
    var sl = t.closest('[data-shortlist]'); if (sl) { pState(sl.dataset.shortlist).s = 'Shortlisted'; save(); log('ph-star', 'You shortlisted ' + person(sl.dataset.shortlist).n); renderPeople(); toast(person(sl.dataset.shortlist).n + ' shortlisted'); return; }
    var wo = t.closest('[data-wo]'); if (wo) { woModal(wo.dataset.wo); return; }
    if (t.closest('[data-wo-new]')) { woModal('wo4'); return; }
    var ws = t.closest('[data-wo-send]'); if (ws) { var o = oState(ws.dataset.woSend); o.s = 'Sent: waiting for James T.'; save(); log('ph-paper-plane-tilt', 'You sent a work order to James T. (AI draft, checked by you)'); renderOrders(); renderAi(); $('#m-wo').classList.remove('is-on'); toast('Sent. James T. needs to accept before any work starts.'); return; }
    var mg = t.closest('[data-manage]'); if (mg) {
      if (mg.dataset.manage === 'delete') { $('#m-manage').classList.remove('is-on'); S.askDelete(id, title, function () { location.href = '../campaigns/?deleted=1'; }); return; }
      if (mg.dataset.manage === 'pause') { status = status === 'paused' ? 'live' : 'paused'; log(status === 'paused' ? 'ph-pause' : 'ph-play', status === 'paused' ? 'You paused new applications' : 'You resumed the campaign'); toast(status === 'paused' ? 'Paused. Agreed work carries on.' : 'Campaign resumed'); }
      else { status = 'completed'; log('ph-flag-checkered', 'You closed the campaign to new applications'); toast('Closed to new applications. Agreed work carries on until it\'s finished.'); }
      st.status = status; save();
      if (S.get(id)) { var r = S.get(id); r.status = status; S.save(r); }
      hero(); renderManage(); $('#m-manage').classList.remove('is-on'); return;
    }
  });
  $('#cd-pf').addEventListener('change', renderPeople);

  var sf = new URLSearchParams(location.search).get('status'); if (sf) $('#cd-pf').value = sf;
  renderAi(); renderAudit(); renderPeople(); renderOrders(); renderManage();
  var h = location.hash.slice(1); if (h && $('[data-pane="' + h + '"]')) { tab(h); window.stToTabs($('#cd-tabs')); }
})();
