/* VTH admin (G4 in GLOBAL-FEATURES.md). Prototype: data lives in this browser (localStorage), nothing is sent.
   Live chats (G2) are shared with the site's chat (chat.js): handovers appear here, replies appear in the visitor's chat. */
(function () {
  'use strict';
  var d = document, LS = localStorage, SS = sessionStorage;
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var K = { chats: 'vthAdminChats', seeded: 'vthAdminSeeded4', prompts: 'vthAdminPrompts', team: 'vthAdminTeam', settings: 'vthAdminSettings', session: 'vthAdminSession' };
  var get = function (k, f) { try { var v = JSON.parse(LS.getItem(k)); return v == null ? f : v; } catch (e) { return f; } };
  var put = function (k, v) { LS.setItem(k, JSON.stringify(v)); };
  var ME = 'Sam Ahmed';
  var STATUSES = ['New', 'Open', 'Waiting', 'Closed'];
  var DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  var fmt = function (iso) { var t = new Date(iso); return isNaN(t) ? '' : t.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + ', ' + t.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); };
  var ago = function (h) { return new Date(Date.now() - h * 3600e3).toISOString(); };

  /* ---------- seed data ---------- */
  var TEAM0 = [
    { name: 'Sam Ahmed', email: 'sam.ahmed@vocationaltraininghub.com', role: 'Admin', chats: true },
    { name: 'Priya Shah', email: 'priya.shah@vocationaltraininghub.com', role: 'Support lead', chats: true },
    { name: 'Grace Okafor', email: 'grace.okafor@vocationaltraininghub.com', role: 'Safeguarding lead', chats: true },
    { name: 'Tom Reid', email: 'tom.reid@vocationaltraininghub.com', role: 'Support', chats: true },
    { name: 'Dan Hughes', email: 'dan.hughes@vocationaltraininghub.com', role: 'Sales', chats: true },
    { name: 'Lucy Patel', email: 'lucy.patel@vocationaltraininghub.com', role: 'Finance', chats: false }
  ];
  function seedChat(id, name, email, topic, status, who, prio, h, lines) {
    return { id: id, name: name, email: email, topic: topic, status: status, assignee: who, priority: prio, created: ago(h), updated: ago(h - .2), source: 'Website chat',
      msgs: lines.map(function (l, i) { return { who: l[0], by: l[0] === 'team' ? (who || 'VTH team') : '', text: l[1], t: ago(h - i * .05) }; }) };
  }
  var CHATS0 = [
    seedChat('C1A', 'Hannah Lewis', 'hannah@brightstartnursery.co.uk', 'Booking & venues', 'New', '', false, 1, [['me', 'Can a trainer come to our nursery in Leeds for paediatric first aid?'], ['ai', 'Yes, we deliver face-to-face at your venue with fixed prices.'], ['me', 'Talk to a person'], ['ai', 'Of course. Thanks, Hannah. A member of the team will reply here.']]),
    seedChat('C1B', 'Marcus Grant', 'm.grant@oakleighcare.org', 'Safeguarding', 'New', 'Grace Okafor', true, 2, [['me', 'A staff member raised a safeguarding concern and we need urgent refresher training this week.'], ['ai', 'This sounds important, so I’ll pass it straight to our team. Thanks, Marcus. A member of the team will reply here.']]),
    seedChat('C1C', 'Aisha Rahman', 'aisha.r@fostercareplus.co.uk', 'Pricing & funding', 'Open', 'Dan Hughes', false, 5, [['me', 'Do you offer a bundle for 40 foster carers?'], ['ai', 'Plans go up to full bundles for teams.'], ['me', 'Talk to a person'], ['team', 'Hi Aisha, yes. I’ll send a 40-seat quote today.']]),
    seedChat('C1D', 'Peter Collins', 'peter.collins@gmail.com', 'Certificates', 'Waiting', 'Tom Reid', false, 9, [['me', 'My certificate name is spelt wrong'], ['ai', 'I’m not sure about that one. I’ll pass this to the team.'], ['team', 'Hi Peter, what should it say? I can reissue it.']]),
    seedChat('C1E', 'Sophie Turner', 'sophie@kidsfirst.org.uk', 'Find a course', 'Closed', 'Priya Shah', false, 26, [['me', 'Looking for Level 3 Early Years courses'], ['ai', 'We have 3000+ courses across 9 sectors.'], ['me', 'Talk to a person'], ['team', 'Sent you the Early Years list. Anything else?'], ['me', 'All good, thanks!']]),
    seedChat('C1F', 'Daniel Okoye', 'd.okoye@hillviewhome.com', 'Booking & venues', 'Open', 'Priya Shah', false, 30, [['me', 'Can we book de-escalation training for 12 staff in March?'], ['team', 'Yes, we have dates on 12 and 19 March. Which suits?']]),
    seedChat('C1G', 'Emma Clarke', 'emma.clarke@outlook.com', 'Talk to a person', 'New', '', false, 3, [['me', 'Talk to a person'], ['ai', 'Of course. Thanks, Emma. A member of the team will reply here.']]),
    seedChat('C1H', 'Ravi Patel', 'ravi@leavingcarehub.org', 'Pricing & funding', 'Waiting', 'Dan Hughes', false, 50, [['me', 'Is there funding for leaving care staff?'], ['team', 'There are free courses for your sector. Shall I set up 10 free accounts?']]),
    seedChat('C1I', 'Chloe Martin', 'chloe.m@sunnyside.sch.uk', 'Find a course', 'Closed', 'Tom Reid', false, 72, [['me', 'Do you have Prevent duty training for schools?'], ['team', 'Yes, it’s in the Education list. Link sent.']]),
    seedChat('C1J', 'Jordan Blake', 'jordan.blake@carewell.co.uk', 'Safeguarding', 'Open', 'Grace Okafor', true, 6, [['me', 'We need advice after an allegation against a carer.'], ['team', 'I’m our safeguarding lead. Can I call you this afternoon?']]),
    seedChat('C1K', 'Nadia Hussain', 'nadia@littleacorns.co.uk', 'Certificates', 'Closed', 'Tom Reid', false, 96, [['me', 'How do parents verify my certificate?'], ['team', 'They can use the Verify page with your certificate code.']]),
    seedChat('C1L', 'Owen Price', 'owen.price@socialworkwales.gov.uk', 'Booking & venues', 'New', '', false, 0.5, [['me', 'Open session dates for January?'], ['ai', 'I’m not sure about that one. I’ll pass this to the team.']])
  ];
  var EXTRA = { C1A: ['Bright Start Nursery', '07700 900123', true], C1B: ['Oakleigh Care', '07700 900456', false], C1C: ['Foster Care Plus', '07700 900234', false], C1D: ['', '07700 900345', false], C1E: ['Kids First', '07700 900567', false], C1F: ['Hillview Home', '07700 900789', true], C1G: ['', '07700 900678', false], C1H: ['Leaving Care Hub', '07700 900890', false], C1I: ['Sunnyside School', '07700 900901', false], C1J: ['Carewell', '07700 900321', false], C1K: ['Little Acorns', '07700 900432', false], C1L: ['', '07700 900654', true] };
  CHATS0.forEach(function (c) { var x = EXTRA[c.id] || ['', '', false]; c.org = x[0]; c.mobile = x[1]; c.call = x[2]; if (x[2] && c.id === 'C1A') c.topic = 'Book a call'; if (c.id === 'C1L') c.topic = 'Request a call'; });
  var LIVE_PROMPT = 'You are the {project_name} assistant on the {page_name} page. Help visitors with courses, booking, pricing and certificates for the {sector} sector.\n\nRules:\n- Answer in 2–3 short sentences, in plain UK English.\n- Only use facts from {knowledge_base}. Never invent prices or dates.\n- Link to the right page when it helps.\n- If you can’t answer, or the visitor asks for a person, say "I’ll pass this to the team" and start the handover.\n- If the message mentions safeguarding, abuse, harm or anything urgent, mark it Priority, say \"If anyone is in immediate danger, call 999.\" and hand over at once.\n- Support hours are {support_hours}. Out of hours, say we will reply by email and in the chat.';
  var HANDOVER_PROMPT = 'Summarise this chat for the {team_name} in 3 bullet points: what {visitor_name} wants, what the assistant already answered, and the next step. Mention the topic ({topic}) and say "PRIORITY" first if {priority} is true.\n\nChat:\n{transcript}';
  var PRIO_PROMPT = 'Read the visitor message: "{message}". Reply with one word, PRIORITY or NORMAL. Use PRIORITY for safeguarding, abuse, neglect, self-harm, risk to a child or adult, allegations, or anything the visitor calls urgent. When unsure, choose PRIORITY.';
  function prompt(id, name, feature, where, text, status, versions) {
    return { id: id, name: name, feature: feature, where: where, status: status, versions: versions.map(function (v, i) { return { v: i + 1, text: i === versions.length - 1 ? text : v.text || text, date: ago(v.h), by: v.by, note: v.note }; }) };
  }
  var PROMPTS0 = [
    prompt('P1', 'Live chat assistant', 'Live chat', [['Every page (chat button)', '../'], ['Contact page', '../contact/']], LIVE_PROMPT, 'Live', [
      { h: 400, by: 'Sam Ahmed', note: 'First version', text: LIVE_PROMPT.replace('\n- If the message mentions safeguarding, abuse, harm or anything urgent, mark it Priority, say \"If anyone is in immediate danger, call 999.\" and hand over at once.', '') },
      { h: 30, by: 'Grace Okafor', note: 'Added the safeguarding Priority rule' }]),
    prompt('P2', 'Chat handover summary', 'Live chat', [['Admin › Live chats', '#chats']], HANDOVER_PROMPT, 'Live', [{ h: 300, by: 'Priya Shah', note: 'First version' }]),
    prompt('P3', 'Priority (safeguarding) check', 'Live chat', [['Every page (chat button)', '../'], ['Admin › Live chats', '#chats']], PRIO_PROMPT, 'Live', [{ h: 200, by: 'Grace Okafor', note: 'First version' }])
  ];
  var SETTINGS0 = { days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], from: 9, to: 17, topics: ['Find a course', 'Booking & venues', 'Pricing & funding', 'Certificates'] };

  function chats() {
    var c = get(K.chats, []);
    if (!LS.getItem(K.seeded)) { var seedIds = CHATS0.map(function (x) { return x.id; }); c = c.filter(function (x) { return seedIds.indexOf(x.id) < 0; }).concat(CHATS0); put(K.chats, c); LS.setItem(K.seeded, '1'); }
    // Priority chats first (PM ruling), then newest
    return c.sort(function (a, b) { return (b.priority ? 1 : 0) - (a.priority ? 1 : 0) || (b.updated || b.created || '').localeCompare(a.updated || a.created || ''); });
  }
  var prompts = function () { var p = get(K.prompts, null); if (!p) { p = PROMPTS0; put(K.prompts, p); } return p; };
  var team = function () { var t = get(K.team, null); if (!t) { t = TEAM0; put(K.team, t); } return t; };
  var settings = function () { return get(K.settings, null) || SETTINGS0; };

  /* ---------- shared bits ---------- */
  function pager(total, page, per, noun) {
    var pages = Math.max(1, Math.ceil(total / per)); page = Math.min(page, pages);
    var from = (page - 1) * per, to = Math.min(from + per, total);
    var a = total ? from + 1 : 0;
    var meta = '<p class="ameta">Showing ' + (a === to ? to : a + '–' + to) + ' of ' + total + ' ' + noun + (total === 1 ? '' : 's') + '</p>';
    if (pages <= 1) return { from: from, to: to, html: meta };
    var nums = []; for (var i = 1; i <= pages; i++) if (i === 1 || i === pages || Math.abs(i - page) <= 1) nums.push(i); else if (nums[nums.length - 1] !== '…') nums.push('…');
    var b = function (to2, lab, aria, dis, on) { return '<button type="button" class="apg__b' + (on ? ' is-on' : '') + '" data-page="' + to2 + '" aria-label="' + aria + '"' + (on ? ' aria-current="page"' : '') + (dis ? ' disabled' : '') + '>' + lab + '</button>'; };
    return { from: from, to: to, html: meta + '<nav class="apg" aria-label="Pages">' + b(page - 1, '‹', 'Previous page', page === 1) + nums.map(function (n) { return n === '…' ? '<span class="apg__gap">…</span>' : b(n, n, 'Page ' + n, false, n === page); }).join('') + b(page + 1, '›', 'Next page', page === pages) + '</nav>' };
  }
  function toast(t) { var el = $('#admToast'); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(function () { el.hidden = true; }, 2600); }
  var hl = function (t) { return esc(t).replace(/\{([a-z_]+)\}/gi, '<mark>{$1}</mark>'); };
  var vars = function (t) { var m = t.match(/\{[a-z_]+\}/gi) || []; return m.filter(function (x, i) { return m.indexOf(x) === i; }); };
  var opt = function (v, cur, lab) { return '<option value="' + esc(v) + '"' + (v === cur ? ' selected' : '') + '>' + esc(lab || v) + '</option>'; };

  /* ---------- login ---------- */
  function showLogin() {
    $('#admApp').hidden = true; $('#admLogin').hidden = false; $('#logStep1').hidden = false; $('#logStep2').hidden = true;
    setTimeout(function () { $('#logEmail').focus(); }, 0);
  }
  function check(form) { var ok = true; $$('[required]', form).forEach(function (i) { var bad = !i.value.trim() || (i.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value)) || (i.id === 'logCode' && !/^\d{6}$/.test(i.value)); i.closest('.fld').classList.toggle('is-err', bad); if (bad && ok) { i.focus(); ok = false; } }); return ok; }
  $('#logStep1').addEventListener('submit', function (e) { e.preventDefault(); if (!check(this)) return; this.hidden = true; $('#logStep2').hidden = false; $('#logCode').focus(); });
  $('#logStep2').addEventListener('submit', function (e) { e.preventDefault(); if (!check(this)) return; SS.setItem(K.session, '1'); $('#admLogin').hidden = true; route(); });
  $('#logDemo1').addEventListener('click', function () { $('#logEmail').value = 'sam.ahmed@vocationaltraininghub.com'; $('#logPass').value = 'demo-only'; $$('.is-err', $('#logStep1')).forEach(function (f) { f.classList.remove('is-err'); }); });
  $('#logDemo2').addEventListener('click', function () { $('#logCode').value = '482193'; $('#logCode').closest('.fld').classList.remove('is-err'); });
  $('#logBack').addEventListener('click', function () { $('#logStep2').hidden = true; $('#logStep1').hidden = false; $('#logEmail').focus(); });
  $('#admOut').addEventListener('click', function () { SS.removeItem(K.session); location.hash = ''; showLogin(); });
  $('#admMenu').addEventListener('click', function () { var s = $('#admSide'), on = !s.classList.contains('is-open'); s.classList.toggle('is-open', on); this.setAttribute('aria-expanded', String(on)); });

  /* ---------- views ---------- */
  var cf = { status: 'All', q: '', topic: 'all', who: 'all', page: 1 }, pf = { q: '', feature: 'all', status: 'all', page: 1 }, tf = { page: 1 }, editing = false, adding = false;
  var main = $('#admMain');

  function overview() {
    var c = chats(), p = prompts(), t = team();
    var n = function (f) { return c.filter(f).length; };
    var recent = c.slice(0, 5);
    return '<div class="counts">' +
      '<a class="count" href="#chats" data-st="New"><b>' + n(function (x) { return x.status === 'New'; }) + '</b><span>New live chats</span></a>' +
      '<a class="count" href="#chats" data-st="Open"><b>' + n(function (x) { return x.status === 'Open'; }) + '</b><span>Open chats</span></a>' +
      '<a class="count count--prio" href="#chats" data-st="Priority"><b>' + n(function (x) { return x.priority && x.status !== 'Closed'; }) + '</b><span>Priority (open)</span></a>' +
      '<a class="count" href="#prompts"><b>' + p.filter(function (x) { return x.status === 'Live'; }).length + '</b><span>Live prompts</span></a>' +
      '<a class="count" href="#requests"><b>' + reqs().filter(function (x) { return (x.status || 'New') === 'New'; }).length + '</b><span>New course requests</span></a>' +
      '<a class="count" href="#team"><b>' + t.length + '</b><span>Team members</span></a></div>' +
      '<section class="adm-card"><div class="adm-card__h"><h2>Latest live chats</h2><a href="#chats">View all</a></div>' + chatTable(recent) + '</section>' +
      '<section class="adm-card"><div class="adm-card__h"><h2>Prompts</h2><a href="#prompts">View all</a></div>' + promptTable(p.slice(0, 5)) + '</section>';
  }
  function chatTable(rows) {
    if (!rows.length) return '<p class="adm-empty">No chats match these filters.</p>';
    return '<table class="atable"><thead><tr><th>Visitor</th><th>Topic</th><th>Status</th><th>Assigned</th><th>Updated</th></tr></thead><tbody>' + rows.map(function (x) {
      var last = (x.msgs || []).filter(function (m) { return m.who === 'me' && !m.field && !/^skip$/i.test(m.text); }).slice(-1)[0];
      return '<tr data-open="#chats/' + esc(x.id) + '"><td><button type="button" class="rowlink" data-go="#chats/' + esc(x.id) + '">' + esc(x.name) + '</button>' + (x.priority ? ' <span class="tag tag--prio">Priority</span>' : '') + (x.call ? ' <span class="tag tag--Waiting">Call</span>' : '') + ' <span class="tag tag--user">' + esc(x.userType || 'Visitor') + '</span>' + (x.org ? '<small><b>' + esc(x.org) + '</b></small>' : '') + '<small>' + esc(last ? last.text.slice(0, 70) : '') + '</small></td>' +
        '<td data-l="Topic">' + esc(x.topic) + '</td><td data-l="Status"><span class="tag tag--' + esc(x.status) + '">' + esc(x.status) + '</span></td><td data-l="Assigned">' + esc(x.assignee || 'Unassigned') + '</td><td data-l="Updated">' + fmt(x.updated || x.created) + '</td></tr>';
    }).join('') + '</tbody></table>';
  }
  function chatList() {
    var all = chats(), topics = [];
    all.forEach(function (x) { if (topics.indexOf(x.topic) < 0) topics.push(x.topic); });
    var cnt = function (s) { return all.filter(function (x) { return s === 'All' ? true : s === 'Priority' ? x.priority : x.status === s; }).length; };
    var q = cf.q.toLowerCase();
    var rows = all.filter(function (x) {
      return (cf.status === 'All' || (cf.status === 'Priority' ? x.priority : x.status === cf.status)) && (cf.topic === 'all' || x.topic === cf.topic) && (cf.who === 'all' || (cf.who === 'none' ? !x.assignee : x.assignee === cf.who)) &&
        (!q || (x.name + ' ' + (x.userType || 'Visitor') + ' ' + x.email + ' ' + (x.org || '') + ' ' + (x.mobile || '') + ' ' + x.topic + ' ' + (x.msgs || []).map(function (m) { return m.text; }).join(' ')).toLowerCase().indexOf(q) > -1);
    });
    var pg = pager(rows.length, cf.page, 10, 'chat'); cf.page = Math.min(cf.page, Math.max(1, Math.ceil(rows.length / 10)));
    return '<div class="counts">' + ['All', 'New', 'Open', 'Waiting', 'Closed', 'Priority'].map(function (s) { return '<button type="button" class="count' + (s === 'Priority' ? ' count--prio' : '') + (cf.status === s ? ' is-on' : '') + '" data-cst="' + s + '" aria-pressed="' + (cf.status === s) + '"><b>' + cnt(s) + '</b><span>' + (s === 'All' ? 'All chats' : s) + '</span></button>'; }).join('') + '</div>' +
      '<section class="adm-card"><div class="tools"><label class="sr-only" for="cq">Search chats</label><input class="inp" id="cq" type="search" placeholder="Search name, email or message" value="' + esc(cf.q) + '">' +
      '<label class="sr-only" for="ct">Topic</label><select class="sel" id="ct">' + opt('all', cf.topic, 'All topics') + topics.map(function (t) { return opt(t, cf.topic); }).join('') + '</select>' +
      '<label class="sr-only" for="cw">Assigned to</label><select class="sel" id="cw">' + opt('all', cf.who, 'Anyone') + opt('none', cf.who, 'Unassigned') + team().filter(function (m) { return m.chats; }).map(function (m) { return opt(m.name, cf.who); }).join('') + '</select></div>' +
      chatTable(rows.slice(pg.from, pg.to)) + pg.html + '</section>';
  }
  function chatDetail(id) {
    var x = chats().filter(function (c) { return c.id === id; })[0];
    if (!x) return '<button type="button" class="back" data-go="#chats">‹ All live chats</button><p class="adm-empty">This chat no longer exists.</p>';
    var lab = { me: x.name, ai: 'VTH Assistant (AI)', team: '', sys: '' };
    return '<button type="button" class="back" data-go="#chats">‹ All live chats</button><div class="split">' +
      '<section class="adm-card"><div class="adm-card__h"><h2>' + esc(x.name) + '</h2>' + (x.priority ? '<span class="tag tag--prio">Priority</span>' : '') + '</div>' +
      '<dl class="dl"><dt>User type</dt><dd><span class="tag tag--user">' + esc(x.userType || 'Visitor') + '</span>' + (x.userType && x.userType !== 'Visitor' ? ' <small>signed in</small>' : '') + '</dd><dt>Email</dt><dd>' + esc(x.email || '—') + '</dd><dt>Phone</dt><dd>' + esc(x.mobile || '—') + '</dd><dt>Organisation</dt><dd>' + esc(x.org || '—') + '</dd><dt>Query type</dt><dd>' + esc(x.topic) + (x.call ? ' <span class="tag tag--Waiting">Call request</span>' : '') + '</dd><dt>Source</dt><dd>' + esc(x.source || 'Website chat') + '</dd><dt>Started</dt><dd>' + fmt(x.created) + '</dd></dl>' +
      '<div class="row2"><div class="fld"><label class="lbl" for="cdS">Status</label><select class="sel" id="cdS">' + STATUSES.map(function (s) { return opt(s, x.status); }).join('') + '</select></div>' +
      '<div class="fld"><label class="lbl" for="cdA">Assign to</label><select class="sel" id="cdA">' + opt('', x.assignee || '', 'Unassigned') + team().filter(function (m) { return m.chats; }).map(function (m) { return opt(m.name, x.assignee, m.name + ' · ' + m.role); }).join('') + '</select></div></div>' +
      '<label class="adm-chk"><label><input type="checkbox" id="cdP"' + (x.priority ? ' checked' : '') + '> Priority</label></label></section>' +
      '<section class="adm-card"><div class="adm-card__h"><h2>Conversation</h2></div><div class="tx" id="cdTx" role="log">' + (x.msgs || []).map(function (m) {
        return '<div class="tx__m' + (m.who === 'me' ? ' tx__m--me' : m.who === 'team' ? ' tx__m--team' : '') + '"><small>' + esc(m.who === 'team' ? (m.by || 'VTH team') : lab[m.who] || '') + ' · ' + fmt(m.t) + '</small>' + (m.html ? m.text.replace(/<(?!\/?a\b)[^>]*>/g, '') : esc(m.text).replace(/\n/g, '<br>')) + '</div>';
      }).join('') + '</div>' +
      '<form class="reply" id="cdR" novalidate><label class="sr-only" for="cdRt">Reply</label><textarea class="txt" id="cdRt" placeholder="Reply as ' + esc(ME) + '…"></textarea><button class="btn btn--primary" type="submit">Reply</button></form></section></div>';
  }
  function promptTable(rows) {
    if (!rows.length) return '<p class="adm-empty">No prompts match these filters.</p>';
    return '<table class="atable"><thead><tr><th>Name</th><th>Feature</th><th>Where used</th><th>Version</th><th>Status</th><th>Last edited</th></tr></thead><tbody>' + rows.map(function (p) {
      var v = p.versions[p.versions.length - 1];
      return '<tr data-open="#prompts/' + esc(p.id) + '"><td><button type="button" class="rowlink" data-go="#prompts/' + esc(p.id) + '">' + esc(p.name) + '</button></td><td data-l="Feature">' + esc(p.feature) + '</td><td data-l="Where used">' + p.where.map(function (w) { return esc(w[0]); }).join(', ') + '</td>' +
        '<td data-l="Version">v' + v.v + '</td><td data-l="Status"><span class="tag tag--' + esc(p.status) + '">' + esc(p.status) + '</span></td><td data-l="Last edited">' + fmt(v.date) + '<small>' + esc(v.by) + '</small></td></tr>';
    }).join('') + '</tbody></table>';
  }
  function promptList() {
    var all = prompts(), feats = [];
    all.forEach(function (p) { if (feats.indexOf(p.feature) < 0) feats.push(p.feature); });
    var q = pf.q.toLowerCase();
    var rows = all.filter(function (p) { return (pf.feature === 'all' || p.feature === pf.feature) && (pf.status === 'all' || p.status === pf.status) && (!q || (p.name + ' ' + p.feature + ' ' + p.versions[p.versions.length - 1].text).toLowerCase().indexOf(q) > -1); });
    var pg = pager(rows.length, pf.page, 10, 'prompt');
    return '<section class="adm-card"><div class="adm-card__h"><h2>AI prompts used on the site</h2></div><p style="margin:0 0 14px;color:var(--muted)">Prompts are built into the site. You can edit (each save is a new version), duplicate, hide or show, and restore past versions.</p>' +
      '<div class="tools"><label class="sr-only" for="pq">Search prompts</label><input class="inp" id="pq" type="search" placeholder="Search prompts" value="' + esc(pf.q) + '">' +
      '<label class="sr-only" for="pfe">Feature</label><select class="sel" id="pfe">' + opt('all', pf.feature, 'All features') + feats.map(function (f) { return opt(f, pf.feature); }).join('') + '</select>' +
      '<label class="sr-only" for="pst">Status</label><select class="sel" id="pst">' + opt('all', pf.status, 'Any status') + ['Live', 'Draft', 'Hidden'].map(function (s) { return opt(s, pf.status); }).join('') + '</select></div>' +
      promptTable(rows.slice(pg.from, pg.to)) + pg.html + '</section>';
  }
  function promptForm(p) {
    var cur = p ? p.versions[p.versions.length - 1].text : '';
    return '<form id="pForm" novalidate>' +
      '<div class="fld"><label class="lbl" for="pfT">Prompt text *</label><textarea class="txt" id="pfT" required style="min-height:220px">' + esc(cur) + '</textarea><p class="ferr">Add the prompt text.</p></div>' +
      '<div class="fld"><label class="lbl" for="pfC">What changed? *</label><input class="inp" id="pfC" required placeholder="e.g. Shorter answers"><p class="ferr">Say what changed. It goes in the version history.</p></div>' +
      '<div class="acts"><button class="btn btn--primary" type="submit">' + 'Save as v' + (p.versions.length + 1) + '</button><button class="btn btn--white" type="button" data-act="pcancel">Cancel</button></div></form>';
  }
  function promptDetail(id) {
    if (id === 'new') { location.replace('#prompts'); return ''; } // no Add prompt (Sadik, 15 Dec): prompts are hard-wired
    var p = prompts().filter(function (x) { return x.id === id; })[0];
    if (!p) return '<button type="button" class="back" data-go="#prompts">‹ All prompts</button><p class="adm-empty">This prompt no longer exists.</p>';
    var v = p.versions[p.versions.length - 1];
    return '<button type="button" class="back" data-go="#prompts">‹ All prompts</button><section class="adm-card"><div class="adm-card__h"><h2>' + esc(p.name) + '</h2><span class="tag tag--' + esc(p.status) + '">' + esc(p.status) + '</span></div>' +
      '<dl class="dl"><dt>Feature</dt><dd>' + esc(p.feature) + '</dd><dt>Where used</dt><dd>' + p.where.map(function (w) { return w[1] ? '<a href="' + esc(w[1]) + '"' + (w[1].charAt(0) === '#' ? '' : ' target="_blank" rel="noopener"') + '>' + esc(w[0]) + '</a>' : esc(w[0]); }).join(' · ') + '</dd><dt>Version</dt><dd>v' + v.v + ' · ' + fmt(v.date) + ' · ' + esc(v.by) + '</dd></dl>' +
      (editing ? promptForm(p) :
        '<div class="acts"><button class="btn btn--primary btn--sm" type="button" data-act="pedit">Edit</button><button class="btn btn--white btn--sm" type="button" data-act="pdup">Duplicate</button><button class="btn btn--white btn--sm" type="button" data-act="phide">' + (p.status === 'Hidden' ? 'Show' : 'Hide') + '</button></div>' +
        '<h3 class="lbl">Prompt text</h3><pre class="ptext">' + hl(v.text) + '</pre>' +
        '<h3 class="lbl">Variables</h3><ul class="vlist">' + (vars(v.text).map(function (x) { return '<li class="var">' + esc(x) + '</li>'; }).join('') || '<li>None</li>') + '</ul>') +
      '<h3 class="lbl">Version history</h3><table class="atable hist"><thead><tr><th>Version</th><th>Date</th><th>Editor</th><th>Note</th><th></th></tr></thead><tbody>' + p.versions.slice().reverse().map(function (h) {
        return '<tr><td data-l="Version">v' + h.v + (h.v === v.v ? ' <span class="tag tag--Live">Current</span>' : '') + '</td><td data-l="Date">' + fmt(h.date) + '</td><td data-l="Editor">' + esc(h.by) + '</td><td data-l="Note">' + esc(h.note) + '</td><td>' + (h.v === v.v ? '' : '<button type="button" class="btn btn--white btn--sm" data-restore="' + h.v + '">Restore</button>') + '</td></tr>';
      }).join('') + '</tbody></table></section>';
  }
  function teamView() {
    var t = team(), pg = pager(t.length, tf.page, 10, 'member');
    return '<section class="adm-card"><div class="adm-card__h"><h2>Team members and roles</h2></div><table class="atable"><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Answers live chats</th></tr></thead><tbody>' +
      t.slice(pg.from, pg.to).map(function (m, i) { var k = pg.from + i; return '<tr><td><b>' + esc(m.name) + '</b></td><td data-l="Email">' + esc(m.email) + '</td><td data-l="Role"><label class="sr-only" for="tr' + k + '">Role for ' + esc(m.name) + '</label><select class="sel" id="tr' + k + '" data-role="' + k + '">' + ['Admin', 'Support lead', 'Safeguarding lead', 'Support', 'Sales', 'Finance'].map(function (r) { return opt(r, m.role); }).join('') + '</select></td><td data-l="Live chats"><label class="adm-chk"><label><input type="checkbox" data-chats="' + k + '"' + (m.chats ? ' checked' : '') + '> Yes</label></label></td></tr>'; }).join('') +
      '</tbody></table>' + pg.html + '</section>';
  }
  function settingsView() {
    var s = settings();
    var hrs = function (id, v) { var o = ''; for (var h = 6; h <= 22; h++) o += opt(String(h), String(v), (h < 10 ? '0' : '') + h + ':00'); return '<select class="sel" id="' + id + '">' + o + '</select>'; };
    return '<form id="sForm" novalidate><section class="adm-card"><div class="adm-card__h"><h2>Live chat hours</h2></div><p style="margin:0 0 12px;color:var(--muted)">Outside these hours the chat says: “We’re offline now; we’ll reply by email and here.” (UK time)</p>' +
      '<fieldset style="border:0;padding:0;margin:0 0 14px"><legend class="lbl">Days</legend><div class="adm-chk">' + DAYS.map(function (dd) { return '<label><input type="checkbox" name="day" value="' + dd + '"' + (s.days.indexOf(dd) > -1 ? ' checked' : '') + '> ' + dd + '</label>'; }).join('') + '</div></fieldset>' +
      '<div class="row2"><div class="fld"><label class="lbl" for="sFrom">From</label>' + hrs('sFrom', s.from) + '</div><div class="fld"><label class="lbl" for="sTo">To</label>' + hrs('sTo', s.to) + '<p class="ferr">"To" must be after "From".</p></div></div></section>' +
      '<section class="adm-card"><div class="adm-card__h"><h2>Chat topics</h2></div><p style="margin:0 0 12px;color:var(--muted)">The quick-topic chips in the chat. "Talk to a person" is always added.</p>' +
      s.topics.map(function (t, i) { return '<div class="fld"><label class="lbl" for="sT' + i + '">Topic ' + (i + 1) + '</label><input class="inp" id="sT' + i + '" data-topic value="' + esc(t) + '" maxlength="30"></div>'; }).join('') +
      '<div class="acts"><button class="btn btn--primary" type="submit">Save settings</button></div></section></form>';
  }


  /* 18 Dec (Neil): "Find my training" AI search with no exact match saves a course request (training.js, key vthCourseReqs).
     The team sees them here and sets a status. Three examples are seeded once. */
  var REQ_KEY = 'vthCourseReqs', REQ_ST = ['New', 'Planned', 'Building', 'Live', 'Not planned'];
  function reqs() {
    var r = get(REQ_KEY, []);
    if (!LS.getItem('vthCourseReqsSeeded')) {
      r = r.concat([
        { id: 'R1', q: 'Makaton signing for beginners', who: 'Hannah Clarke', email: 'hannah.clarke@example.com', sector: 'Early Years', at: ago(5), status: 'New' },
        { id: 'R2', q: 'Oral health in care homes', who: 'Visitor', email: '', sector: 'All sectors', at: ago(30), status: 'Planned' },
        { id: 'R3', q: 'Trauma-informed practice for foster carers', who: 'Mark Ellis', email: 'mark.ellis@example.org', sector: 'Foster Care', at: ago(76), status: 'Building' }]);
      put(REQ_KEY, r); LS.setItem('vthCourseReqsSeeded', '1');
    }
    return r.sort(function (a, b) { return (b.at || '').localeCompare(a.at || ''); });
  }
  var rf = { page: 1 };
  function reqView() {
    var r = reqs(), pg = pager(r.length, rf.page, 10, 'request');
    if (!r.length) return '<section class="adm-card"><p class="adm-empty">No course requests yet.</p></section>';
    return '<section class="adm-card"><div class="adm-card__h"><h2>Courses people asked for</h2></div><p style="margin:0 0 12px;color:var(--muted)">When someone searches “Find my training” and we have no exact match, the search is saved here so the team can create the course.</p>' +
      '<table class="atable"><thead><tr><th>They searched for</th><th>From</th><th>Sector</th><th>When</th><th>Status</th></tr></thead><tbody>' +
      r.slice(pg.from, pg.to).map(function (x, i) { var k = pg.from + i; return '<tr><td><b>“' + esc(x.q) + '”</b></td><td data-l="From">' + esc(x.who || 'Visitor') + (x.email ? '<br><small>' + esc(x.email) + '</small>' : '') + '</td><td data-l="Sector">' + esc(x.sector || 'All sectors') + '</td><td data-l="When">' + fmt(x.at) + '</td>' +
        '<td data-l="Status"><label class="sr-only" for="rq' + k + '">Status for ' + esc(x.q) + '</label><select class="sel" id="rq' + k + '" data-rq="' + esc(x.id) + '">' + REQ_ST.map(function (s) { return opt(s, x.status || 'New'); }).join('') + '</select></td></tr>'; }).join('') +
      '</tbody></table>' + pg.html + '</section>';
  }

  /* ---------- routing ---------- */
  var TITLES = { overview: 'Overview', chats: 'Live chats', requests: 'Course requests', prompts: 'Prompts', team: 'Team', settings: 'Settings' };
  function route(keepFocus) {
    if (!SS.getItem(K.session)) return showLogin();
    $('#admLogin').hidden = true; $('#admApp').hidden = false;
    var h = (location.hash || '#overview').slice(1).split('/'), v = TITLES[h[0]] ? h[0] : 'overview', id = h[1];
    $$('.aside nav a').forEach(function (a) { if (a.getAttribute('data-v') === v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    $('#admTitle').textContent = TITLES[v];
    var n = chats().filter(function (x) { return x.status === 'New'; }).length; $('#navNew').hidden = !n; $('#navNew').textContent = n;
    var rn = reqs().filter(function (x) { return (x.status || 'New') === 'New'; }).length; $('#navReq').hidden = !rn; $('#navReq').textContent = rn;
    main.innerHTML = v === 'chats' ? (id ? chatDetail(id) : chatList()) : v === 'prompts' ? (id ? promptDetail(id) : promptList()) : v === 'requests' ? reqView() : v === 'team' ? teamView() : v === 'settings' ? settingsView() : overview();
    $('#admSide').classList.remove('is-open'); $('#admMenu').setAttribute('aria-expanded', 'false');
    var tx = $('#cdTx'); if (tx) tx.scrollTop = tx.scrollHeight;
    if (!keepFocus) main.focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', function () { editing = false; route(); window.scrollTo(0, 0); });
  window.addEventListener('storage', function (e) { if ((e.key === K.chats || e.key === REQ_KEY) && SS.getItem(K.session) && !d.activeElement.matches('textarea,input')) route(true); });

  /* ---------- actions ---------- */
  var curId = function () { return (location.hash.split('/')[1]) || ''; };
  function saveChat(fn) { var all = get(K.chats, []); var x = all.filter(function (c) { return c.id === curId(); })[0]; if (!x) return; fn(x); x.updated = new Date().toISOString(); put(K.chats, all); }
  function savePrompts(fn) { var all = prompts(); fn(all); put(K.prompts, all); }

  main.addEventListener('click', function (e) {
    var t = e.target;
    var go = t.closest('[data-go]'); if (go) { location.hash = go.getAttribute('data-go'); return; }
    var row = t.closest('tr[data-open]'); if (row && !t.closest('a,button,select,input')) { location.hash = row.getAttribute('data-open'); return; }
    var cst = t.closest('[data-cst]'); if (cst) { cf.status = cst.getAttribute('data-cst'); cf.page = 1; route(true); return; }
    var cnt = t.closest('a.count[data-st]'); if (cnt) { cf.status = cnt.getAttribute('data-st'); cf.page = 1; return; }
    var pgb = t.closest('[data-page]'); if (pgb && !pgb.disabled) { var v = location.hash.slice(1).split('/')[0]; (v === 'prompts' ? pf : v === 'team' ? tf : v === 'requests' ? rf : cf).page = +pgb.getAttribute('data-page'); route(true); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    var act = t.closest('[data-act]'); if (act) {
      var a = act.getAttribute('data-act'), id = curId();
      if (a === 'pedit') { editing = true; route(true); $('#pfT').focus(); return; }
      if (a === 'pcancel') { editing = false; route(true); return; }
      if (a === 'pdup') { var nid = 'P' + Date.now().toString(36); savePrompts(function (all) { var p = all.filter(function (x) { return x.id === id; })[0]; var v = p.versions[p.versions.length - 1]; all.push({ id: nid, name: 'Copy of ' + p.name, feature: p.feature, where: p.where, status: 'Draft', versions: [{ v: 1, text: v.text, date: new Date().toISOString(), by: ME, note: 'Duplicated from ' + p.name + ' v' + v.v }] }); }); toast('Copy saved as a Draft'); location.hash = '#prompts/' + nid; return; }
      if (a === 'phide') { var st2; savePrompts(function (all) { var p = all.filter(function (x) { return x.id === id; })[0]; if (p.status === 'Hidden') { p.status = p.prevStatus || 'Live'; } else { p.prevStatus = p.status; p.status = 'Hidden'; } st2 = p.status; }); toast(st2 === 'Hidden' ? 'Prompt hidden' : 'Prompt shown (' + st2 + ')'); route(true); return; }
    }
    var rs = t.closest('[data-restore]'); if (rs) { var vn = +rs.getAttribute('data-restore'); savePrompts(function (all) { var p = all.filter(function (x) { return x.id === curId(); })[0]; var old = p.versions.filter(function (h) { return h.v === vn; })[0]; p.versions.push({ v: p.versions.length + 1, text: old.text, date: new Date().toISOString(), by: ME, note: 'Restored v' + vn }); }); toast('v' + vn + ' restored as a new version'); route(true); }
  });
  main.addEventListener('input', function (e) {
    if (e.target.id === 'cq') { cf.q = e.target.value; cf.page = 1; route(true); var i = $('#cq'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); }
    if (e.target.id === 'pq') { pf.q = e.target.value; pf.page = 1; route(true); var j = $('#pq'); j.focus(); j.setSelectionRange(j.value.length, j.value.length); }
  });
  main.addEventListener('change', function (e) {
    var t = e.target;
    if (t.id === 'ct') { cf.topic = t.value; cf.page = 1; route(true); $('#ct').focus(); }
    if (t.id === 'cw') { cf.who = t.value; cf.page = 1; route(true); $('#cw').focus(); }
    if (t.id === 'pfe') { pf.feature = t.value; pf.page = 1; route(true); $('#pfe').focus(); }
    if (t.id === 'pst') { pf.status = t.value; pf.page = 1; route(true); $('#pst').focus(); }
    if (t.id === 'cdS') { saveChat(function (x) { x.status = t.value; }); toast('Status set to ' + t.value); }
    if (t.id === 'cdA') { saveChat(function (x) { x.assignee = t.value; if (x.status === 'New' && t.value) x.status = 'Open'; }); toast(t.value ? 'Assigned to ' + t.value : 'Unassigned'); route(true); }
    if (t.id === 'cdP') { saveChat(function (x) { x.priority = t.checked; }); toast(t.checked ? 'Marked Priority' : 'Priority removed'); route(true); }
    if (t.hasAttribute('data-rq')) { var rr = get(REQ_KEY, []); rr.forEach(function (x) { if (x.id === t.getAttribute('data-rq')) x.status = t.value; }); put(REQ_KEY, rr); toast('Request marked ' + t.value); route(true); return; }
    if (t.hasAttribute('data-role')) { var all = team(); all[+t.getAttribute('data-role')].role = t.value; put(K.team, all); toast('Role updated'); }
    if (t.hasAttribute('data-chats')) { var all2 = team(); all2[+t.getAttribute('data-chats')].chats = t.checked; put(K.team, all2); toast('Saved'); }
  });
  main.addEventListener('keydown', function (e) { if (e.target.id === 'cdRt' && e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('#cdR').requestSubmit(); } });
  main.addEventListener('submit', function (e) {
    e.preventDefault(); var f = e.target;
    if (f.id === 'cdR') {
      var txt = $('#cdRt').value.trim(); if (!txt) { $('#cdRt').focus(); return; }
      saveChat(function (x) { x.msgs = x.msgs || []; x.msgs.push({ who: 'team', by: ME, text: txt, t: new Date().toISOString() }); if (!x.assignee) x.assignee = ME; if (x.status === 'New' || x.status === 'Open') x.status = 'Waiting'; });
      toast('Reply sent to the visitor’s chat'); route(true); $('#cdRt').focus(); return;
    }
    if (f.id === 'pForm') {
      var ok = true; $$('[required]', f).forEach(function (i) { var bad = !i.value.trim(); i.closest('.fld').classList.toggle('is-err', bad); if (bad && ok) { i.focus(); ok = false; } }); if (!ok) return;
      var id = curId(), now = new Date().toISOString();
      savePrompts(function (all) { var p = all.filter(function (x) { return x.id === id; })[0]; p.versions.push({ v: p.versions.length + 1, text: $('#pfT').value, date: now, by: ME, note: $('#pfC').value.trim() }); });
      editing = false; toast('Saved as a new version'); route(true); return;
    }
    if (f.id === 'sForm') {
      var from = +$('#sFrom').value, to = +$('#sTo').value;
      $('#sTo').closest('.fld').classList.toggle('is-err', to <= from); if (to <= from) { $('#sTo').focus(); return; }
      var topics = $$('[data-topic]', f).map(function (i) { return i.value.trim(); }).filter(Boolean);
      put(K.settings, { days: $$('input[name="day"]:checked', f).map(function (i) { return i.value; }), from: from, to: to, topics: topics.length ? topics : SETTINGS0.topics });
      toast('Settings saved · the site chat uses them now');
    }
  });

  route();
})();
