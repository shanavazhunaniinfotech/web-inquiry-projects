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

  var PEOPLE = [
    { id: 'sarah', n: 'Sarah M.', img: 'ds-sarah.jpg', s: 'Agreed', niche: 'Local lifestyle and family days out', sum: 'Agreed 1 Reel and 3 Stories for £60 plus a free drink and dish. Visiting on 8 Jan. Asked whether the Reel can be used in ads: not agreed yet.' },
    { id: 'aisha', n: 'Aisha K.', img: 'ds-aisha.jpg', s: 'Agreed', niche: 'Manchester food and coffee spots', sum: 'Agreed a TikTok taste test and 3 Stories for £70. Visit booked for 6 Jan. Draft due 13 Jan.' },
    { id: 'jamest', n: 'James T.', img: 'ds-james-t.jpg', s: 'Negotiating', niche: 'Barista and home coffee', sum: 'Keen on a "how to order" video. Asked for £45 and to film before 9am. You haven\'t replied about the price yet.' },
    { id: 'amy', n: 'Amy L.', img: 'ds-amy.jpg', s: 'Agreed', niche: 'Mum of two, family weekends', sum: 'Agreed a family visit with Facebook post and Stories for £40. Needs a high chair reserved.' },
    { id: 'jamesr', n: 'James R.', img: 'ds-james-r.jpg', s: 'Shortlisted', niche: 'What\'s on in Manchester', sum: 'Applied with two event-coverage examples. No conversation yet.' },
    { id: 'chloe', n: 'Chloe B.', img: 'ds-chloe.jpg', s: 'Applied', niche: 'Student life and cheap eats', sum: 'New member, no ratings yet. Offered a student-night Reel for £30.' },
    { id: 'daniel', n: 'Daniel F.', img: 'ds-daniel.jpg', s: 'Invited', niche: 'Professional food photographer', sum: 'You invited Daniel on 2 Jan. Not available until February.' },
    { id: 'matt', n: 'Matt H.', img: 'ds-matt.jpg', s: 'Applied', niche: 'Fitness and healthy eating', sum: 'Applied with a healthy-brunch idea. Asked if the brunch stack has a vegan option.' }
  ];
  var ORDERS = [
    { id: 'wo1', who: 'sarah', del: '1 Instagram Reel, 3 Stories', cost: 60, rights: 'Your own channels, 12 months', dates: 'Visit 8 Jan · due 15 Jan', rev: '1 round', s: 'In production' },
    { id: 'wo2', who: 'aisha', del: '1 TikTok, 3 Stories', cost: 70, rights: 'Your own channels, 12 months', dates: 'Visit 6 Jan · due 13 Jan', rev: '1 round', s: 'Awaiting your approval' },
    { id: 'wo3', who: 'amy', del: '1 Facebook post, 3 Stories', cost: 40, rights: 'Your own channels, 6 months', dates: 'Visit 10 Jan · due 17 Jan', rev: '1 round', s: 'In production' },
    { id: 'wo4', who: 'jamest', del: '1 TikTok how-to video', cost: 45, rights: 'Not agreed yet', dates: 'Visit week of 12 Jan', rev: '1 round', s: 'AI draft: needs your review' },
    { id: 'wo5', who: 'jamesr', del: '5 event Stories', cost: 35, rights: 'Your own channels, 6 months', dates: 'Launch evening 9 Jan', rev: '1 round', s: 'Sent: waiting for James R.' }
  ];
  if (!st) st = {
    orders: ORDERS.map(function (o) { return { id: o.id, s: o.s }; }),
    people: PEOPLE.map(function (p) { return { id: p.id, s: p.s }; }),
    audit: [
      ['ph-robot', 'AI flagged that Sarah M.\'s ad usage rights are not agreed yet', '2 Jan, 16:40', 'AI'],
      ['ph-check', 'You accepted the work order with Aisha K. (£70 held safely)', '2 Jan, 11:05', 'You'],
      ['ph-robot', 'AI drafted a work order for James T. for your review', '1 Jan, 18:20', 'AI'],
      ['ph-paper-plane-tilt', 'You sent a work order to James R.', '1 Jan, 10:12', 'You'],
      ['ph-handshake', 'Amy L. accepted the work order (£40 held safely)', '31 Dec, 14:02', 'Amy L.'],
      ['ph-check', 'You accepted the work order with Sarah M. (£60 held safely)', '30 Dec, 09:30', 'You'],
      ['ph-star', 'You shortlisted James R.', '29 Dec, 17:45', 'You'],
      ['ph-broadcast', 'You published the campaign', '28 Dec, 09:00', 'You']
    ]
  };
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
  var nw = Q.get('new');
  if (nw) $('#cd-new').innerHTML = '<div class="note mb-16" style="margin-bottom:16px"><i class="ph-duotone ph-confetti"></i><div><b class="strong">' + (nw === 'publish' ? 'Your opportunity is live.' : nw === 'private' ? 'Your private campaign is ready. Only the people you invited can see it.' : 'Your invitations are on their way.') + '</b> Nobody is hired and nothing is paid until you both accept a work order. The numbers below are sample data to show how this dashboard fills up.</div></div>';

  // ---------------------------------------------------------------- AI summary
  function renderAi() {
    var drafts = st.orders.filter(function (o) { return /AI draft/.test(o.s); }).length, wait = st.orders.filter(function (o) { return /approval/.test(o.s); }).length;
    $('#cd-ai').innerHTML = '<div class="ai-ic"><i class="ph-fill ph-sparkle"></i></div><div class="ai-txt"><h3><span class="ai-tag">AI</span>Campaign summary</h3><p class="xs muted">Suggestions only. AI never accepts work or releases money.</p>'
      + '<ul class="small" style="margin:8px 0 0;padding-left:18px">'
      + (wait ? '<li>2 pieces of content waiting for your approval, both from Aisha K. The TikTok is due a decision by 15 Jan.</li>' : '<li>No content is waiting for your approval.</li>')
      + (drafts ? '<li>' + drafts + ' work order drafted for your review (James T.): check the price and usage rights.</li>' : '')
      + '<li>Sarah M. asked about ad usage rights. It isn\'t agreed yet, so it stays out of her work order.</li>'
      + '<li>Matt H. asked if the brunch stack has a vegan option. Reply in Messages.</li></ul></div>';
  }

  // ---------------------------------------------------------------- overview
  var COUNTS = [['24', 'Applications', 'people'], ['8', 'Shortlisted', 'people'], ['5', 'Agreed partnerships', 'orders'], ['3', 'In production', 'content'], ['2', 'Awaiting approval', 'content'], ['£250', 'Committed', 'payments']];
  $('#cd-counts').innerHTML = COUNTS.map(function (c) { return '<button type="button" class="cd-count" data-go="' + c[2] + '"><b>' + c[0] + '</b><small>' + c[1] + '</small></button>'; }).join('');
  $('#cd-flags').innerHTML = [
    ['Aisha K.\'s TikTok is waiting for your approval. Approve or ask for changes by 15 Jan.', 'content'],
    ['Sarah M.\'s content is due 15 Jan. Visit is on 8 Jan.', 'logistics'],
    ['James T.\'s work order is an AI draft. Usage rights are missing.', 'orders'],
    ['Reserve a high chair for Amy L.\'s visit on 10 Jan.', 'logistics']
  ].map(function (f) { return '<div class="cd-flag"><i class="ph-fill ph-warning-circle"></i><div>' + esc(f[0]) + ' <button type="button" class="link" data-go="' + f[1] + '">Open</button></div></div>'; }).join('');
  function renderAudit() {
    $('#cd-audit').innerHTML = st.audit.map(function (a) { return '<div class="li"><div class="li-ic"><i class="ph-bold ' + a[0] + '"></i></div><div class="li-main"><b>' + esc(a[1]) + '</b><small>' + esc(a[2]) + ' · ' + esc(a[3]) + '</small></div></div>'; }).join('');
  }

  // ---------------------------------------------------------------- people and messages
  var PB = { Applied: '', Invited: 'b-blue', Shortlisted: 'b-pink', Negotiating: 'b-blue', Agreed: 'b-green' };
  function renderPeople() {
    var f = $('#cd-pf').value;
    var list = PEOPLE.filter(function (p) { return !f || pState(p.id).s === f; });
    $('#n-people').textContent = PEOPLE.length;
    var pn = $('#cd-pnote'); if (pn) pn.textContent = 'The 8 people you\'ve talked to most recently, out of 24 applications (sample data).';
    $('#cd-people').innerHTML = list.length ? list.map(function (p) {
      var s = pState(p.id).s;
      return '<div class="li"><img class="av" src="' + IMG + p.img + '" alt=""><div class="li-main"><b>' + esc(p.n) + ' <span class="badge no-dot ' + PB[s] + '">' + s + '</span></b><small>' + esc(p.niche) + '</small><small class="muted"><i class="ph-bold ph-sparkle" style="color:var(--pink)"></i> ' + esc(p.sum) + '</small></div>'
        + '<div class="row wrap" style="gap:6px;justify-content:flex-end"><button type="button" class="btn btn-sm btn-ghost" data-px="' + p.id + '">View</button>' + (s === 'Applied' ? '<button type="button" class="btn btn-sm btn-dark" data-shortlist="' + p.id + '">Shortlist</button>' : '') + '<a class="btn btn-sm btn-soft" href="../messages/">Message</a></div></div>';
    }).join('') : '<p class="muted small">No one with this status.</p>';
  }

  // ---------------------------------------------------------------- work orders
  var OB = function (s) { return /production/.test(s) ? 'b-blue' : /approval/.test(s) ? 'b-pink' : /Accepted|Complete/.test(s) ? 'b-green' : ''; };
  function renderOrders() {
    $('#n-orders').textContent = ORDERS.length;
    $('#cd-orders').innerHTML = ORDERS.map(function (o) {
      var p = person(o.who), s = oState(o.id).s;
      return '<tr><td><button type="button" class="link" data-wo="' + o.id + '">' + esc(p.n) + '</button></td><td>' + esc(o.del) + '</td><td>£' + o.cost + '</td><td>' + esc(o.rights) + '</td><td>' + esc(o.dates) + '</td><td>' + esc(o.rev) + '</td><td><span class="badge no-dot ' + OB(s) + '">' + esc(s) + '</span></td></tr>';
    }).join('');
  }
  function woModal(oid) {
    var o = ORDERS.filter(function (x) { return x.id === oid; })[0], p = person(o.who), s = oState(oid).s, first = p.n.split(' ')[0];
    var act = /AI draft/.test(s) ? '<p class="xs muted">AI drafted this from your conversation. Check it, then send it. ' + esc(first) + ' must accept before any work starts.</p><div class="row-between mt-12"><button class="btn btn-ghost" data-close>Close</button><button class="btn btn-primary" data-wo-send="' + oid + '">Send to ' + esc(first) + '</button></div>'
      : /approval/.test(s) ? '<p class="xs muted">The content is in. Review it in the collaboration, then approve to release the £' + o.cost + ' held for ' + esc(first) + '. Only you can release it.</p><div class="row-between mt-12"><button class="btn btn-ghost" data-close>Close</button><a class="btn btn-primary" href="' + stCollabs.link(p.n) + '">Review content</a></div>'
      : '<div class="row-between mt-12"><button class="btn btn-ghost" data-close>Close</button><a class="btn btn-soft" href="' + stCollabs.link(p.n) + '">Open collaboration</a></div>';
    $('#cd-wo').innerHTML = '<h2 id="m-wo-t" style="font-size:22px;font-weight:900">Work order · ' + esc(p.n) + '</h2><span class="badge no-dot ' + OB(s) + '">' + esc(s) + '</span>'
      + '<div class="cn-kv mt-12"><span>Deliverables</span><b>' + esc(o.del) + '</b></div><div class="cn-kv"><span>Cost</span><b>£' + o.cost + ' (Social Tap fee £0 on your Pro plan)</b></div><div class="cn-kv"><span>Usage rights</span><b>' + esc(o.rights) + '</b></div><div class="cn-kv"><span>Dates</span><b>' + esc(o.dates) + '</b></div><div class="cn-kv"><span>Revisions</span><b>' + esc(o.rev) + '</b></div><div class="cn-kv"><span>Disclosure</span><b>#ad or paid partnership tag</b></div>' + act;
    openModal('m-wo');
  }

  // ---------------------------------------------------------------- logistics, content, library, payments
  $('#cd-log').innerHTML = [
    ['storefront', 'Aisha K. · visit', '6 Jan, 10:00 · show the Social Tap pass at the counter', 'Booked', 'b-green'],
    ['storefront', 'Sarah M. · visit', '8 Jan, 11:30 · table for two by the window', 'Booked', 'b-green'],
    ['calendar-star', 'James R. · launch evening', '9 Jan, 18:00 · guest list', 'Waiting for acceptance', ''],
    ['baby', 'Amy L. · family visit', '10 Jan, 10:00 · high chair needed', 'To do', 'b-pink'],
    ['storefront', 'James T. · visit', 'Week of 12 Jan · before 9am requested', 'Not agreed yet', '']
  ].map(function (l) { return '<div class="li"><div class="li-ic"><i class="ph-duotone ph-' + l[0] + '"></i></div><div class="li-main"><b>' + esc(l[1]) + '</b><small>' + esc(l[2]) + '</small></div><span class="badge no-dot ' + l[4] + '">' + esc(l[3]) + '</span></div>'; }).join('');
  $('#cd-pipe').innerHTML = [['5', 'Briefed'], ['3', 'In production'], ['2', 'Awaiting approval'], ['0', 'Changes requested'], ['1', 'Approved and published']].map(function (x) { return '<div><b>' + x[0] + '</b><small>' + x[1] + '</small></div>'; }).join('');
  $('#cd-subs').innerHTML = [
    ['post12.jpg', 'Aisha K. · TikTok taste test', 'Submitted 4 Jan · 0:48', 'Awaiting approval', 'b-pink'],
    ['post2.jpg', 'Aisha K. · 3 Stories', 'Submitted 4 Jan', 'Awaiting approval', 'b-pink'],
    ['feed6.jpg', 'Sarah M. · Instagram Reel', 'Due 15 Jan', 'In production', 'b-blue'],
    ['feed5.jpg', 'Amy L. · Facebook post', 'Due 17 Jan', 'In production', 'b-blue'],
    ['post8.jpg', 'Launch graphic share · James R.', 'Posted 2 Jan', 'Approved and published', 'b-green']
  ].map(function (s) { return '<div class="li"><img class="av" style="border-radius:10px" src="' + IMG + s[0] + '" alt=""><div class="li-main"><b>' + esc(s[1]) + '</b><small>' + esc(s[2]) + '</small></div><span class="badge no-dot ' + s[4] + '">' + esc(s[3]) + '</span><a class="btn btn-sm btn-ghost" href="' + stCollabs.link((s[1].match(/[A-Z][a-z]+ [A-Z]\./) || [''])[0]) + '">' + (/approval/.test(s[3]) ? 'Review' : 'Open') + '</a></div>'; }).join('');
  $('#cd-lib').innerHTML = [['post8.jpg', 'New menu launch graphic', 'Your own channels · expires 2 Jan 2027'], ['feed7.jpg', 'Behind the bar photos', 'All marketing · expires 28 Dec 2026'], ['post4.jpg', 'Flat white how-to (draft)', 'Not approved yet · no rights'], ['feed8.jpg', 'Window bar lifestyle shots', 'Your own channels · expires 30 Jun 2026']]
    .map(function (l) { return '<figure><img src="' + IMG + l[0] + '" alt="' + esc(l[1]) + '"><figcaption><b>' + esc(l[1]) + '</b><small>' + esc(l[2]) + '</small></figcaption></figure>'; }).join('');
  $('#cd-pay').innerHTML = '<div class="card-head"><h3><i class="ph-duotone ph-wallet"></i>Campaign payments</h3><span class="badge no-dot cw-illus">Illustrative</span></div>'
    + '<div class="cn-kv"><span>Committed in accepted work orders</span><b>£250</b></div><div class="cn-kv"><span>Held safely, waiting for your approval</span><b>£170</b></div><div class="cn-kv"><span>Released after you approved</span><b>£35</b></div><div class="cn-kv"><span>Not yet committed (James T., James R.)</span><b>£80</b></div><div class="cn-kv"><span>Social Tap platform fee</span><b>£0 on your Pro plan</b></div>'
    + '<p class="xs muted mt-8">Money is only released when you approve the content. AI never releases funds.</p>';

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
    var px = t.closest('[data-px]'); if (px) { var p = person(px.dataset.px), s = pState(p.id).s; $('#cd-px').innerHTML = '<div class="row" style="gap:14px"><img src="' + IMG + p.img + '" alt="" style="width:64px;height:64px;border-radius:50%;object-fit:cover"><div><h2 id="m-cdp-t" style="font-size:22px;font-weight:900">' + esc(p.n) + '</h2><small class="muted">' + esc(p.niche) + '</small></div></div><span class="badge no-dot mt-12 ' + PB[s] + '">' + s + '</span><div class="note mt-12"><i class="ph-duotone ph-sparkle"></i><div><b class="strong">AI summary of your conversation.</b> ' + esc(p.sum) + '</div></div><p class="xs muted mt-8">Summaries can miss things. Check the conversation before you agree anything.</p><div class="row-between mt-16"><button class="btn btn-ghost" data-close>Close</button><a class="btn btn-primary" href="../messages/">Open conversation</a></div>'; openModal('m-person'); return; }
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

  renderAi(); renderAudit(); renderPeople(); renderOrders(); renderManage();
  var h = location.hash.slice(1); if (h && $('[data-pane="' + h + '"]')) tab(h);
})();
