/* Social Tap · Live AI chat (global feature G1, GLOBAL-FEATURES.md)
   One file for the website and both dashboards. Prototype: the AI is a mock with a small answer list.
   Saves to localStorage, so the conversation survives page changes. Handed-over chats are copied to
   "st-adm-chats", which the admin portal shows in Messages → Live chats (G2). */
(function () {
  'use strict';
  if (window.STLiveChat || document.body.dataset.role === 'admin') return;

  var KEY = 'st-chat' + (document.body.dataset.role ? '-' + document.body.dataset.role : ''), ADM = 'st-adm-chats', PROJECT = 'Social Tap';
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var role = document.body.dataset.role || '';
  // logged-in users are already known (dashboards); visitors give name + email inside the chat
  var USER = role === 'brand' ? { name: 'Neil D.', email: 'neil@grindandco.co.uk', who: 'Brand', org: 'Grind & Co.' }
    : role === 'creator' ? { name: 'Sarah M.', email: 'sarah.m@example.com', who: 'Creator', org: '' } : null;

  // signed-in people only see the help for their own side (QA C-229)
  var TOPICS = role === 'creator' ? ['Creator help', 'Payments', 'Something else'] : role === 'brand' ? ['Brand help', 'Payments', 'Something else'] : ['Brand help', 'Creator help', 'Payments', 'Something else'];
  // mock AI answers: [keywords, answer]
  var ANSWERS = [
    [/^brand help$|brand|business|campaign|advertis/i, 'Brands post a campaign, we match you with local creators, and you only pay for approved work. You can start a campaign with AI from your dashboard, or invite creators directly. What would you like to do?'],
    [/^creator help$|creator|join|sign ?up|followers|community/i, 'Joining is free and you need 50+ followers. Connect your socials, finish your profile and apply for opportunities. Brands see your AI-checked profile and can invite you too.'],
    [/^payments?$|\bpaid\b|pay|payout|money|invoice|fee|refund|earn/i, 'As soon as the brand approves the content, the money moves to the creator\'s Available balance. If the brand doesn\'t reply within 7 days, it\'s released automatically. Brands pay when a campaign goes live. For content jobs, Social Tap takes a 10% fee and there\'s a 1.5% card fee. For Sales & bookings, Social Tap takes 5% of what the buyer pays, and you agree each creator\'s commission with them, often 10%. Refunds go back to the original card within 5–10 working days.'],
    [/verif|id check|18|age/i, 'We check every creator is 18+ and read their social numbers with AI. If AI can\'t read an account, the creator adds the numbers themselves and they\'re marked "Self-reported".'],
    [/training|course|learn/i, 'Our free training covers briefs, content tips and getting paid. You\'ll find it under Training on the website and in your dashboard.'],
    [/price|pricing|cost|plan/i, 'There\'s no subscription. For content jobs, Social Tap takes a 10% fee and there\'s a 1.5% card fee. For Sales & bookings, Social Tap takes 5% of what the buyer pays, and you agree each creator\'s commission with them, often 10%. See Pricing for examples.'],
    [/password|log ?in|two-step|code/i, 'You can reset your password from the log-in page with "Forgot password". Every log-in also asks for a 6-digit code sent to your email.']
  ];
  if (role === 'creator') ANSWERS.unshift(   // Sarah's own work and money come first (QA C-228)
    [/glow ?skin/i, 'Your 3 GlowSkin videos (£1,200.00) are with the brand. The money is held safely by Social Tap. As soon as GlowSkin approves, it moves to your Available balance. Their reply is due by 17 Dec 2026.'],
    [/^payments?$|\bpaid\b|\bpay|payout|money|withdraw|earn|bank/i, 'As soon as the brand approves, the money moves to your Available balance. If the brand doesn\'t reply within 7 days, it\'s released automatically. Withdrawals reach your bank in 1 to 2 days. You can see every payment and its date in Earnings.']);
  // Priority trigger words: urgent and safeguarding/safety topics (PM ruling, the same on every project)
  var URGENT = /urgent|asap|emergenc|safeguard|safety|unsafe|in danger|danger|harass|bully|bullied|abuse|abusive|assault|threat|stalk|groom|exploit|blackmail|extort|self[- ]?harm|suicid|kill (my|him|her)self|hurt (me|myself|them)|scam|fraud|hacked|stolen|police|under ?1[68]|underage|minor\b|(child|children|kid|young person|pupil|student)s? (in my care|told me|is at risk|at risk)|told me something (worrying|concerning)|worried about (a|my|their) (child|kid|son|daughter)|\b(i'?m|i am|she is|he is|she's|he's|they are) 1[0-7]\b|1[0-7] ?(years? old|yo)\b|nude|explicit (photo|image|picture)/i;

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; } }
  function fresh() { return { id: 'LC-' + Date.now().toString(36).toUpperCase().slice(-5), msgs: [], stage: 'ai', open: false, topic: '', priority: false, name: USER ? USER.name : '', email: USER ? USER.email : '', phone: USER ? 'known' : '', handed: false }; }
  var S = load() || fresh();
  // previous chats: ended conversations stay in this browser so people can read or continue them (QA W-047)
  var OLD = KEY + '-old', view = '', seen = null; // view: '' = the open chat, 'list' = previous chats, 'old' = reading one
  function olds() { try { var l = JSON.parse(localStorage.getItem(OLD)); return Array.isArray(l) ? l : []; } catch (e) { return []; } }
  function setOlds(l) { try { localStorage.setItem(OLD, JSON.stringify(l.slice(0, 20))); } catch (e) { /* private mode */ } }
  function keep(c) { // only chats where the person wrote something
    if (!c.msgs.some(function (m) { return m.from === 'me'; })) return;
    c.open = false; c.unread = 0; c.ended = c.ended || new Date().toISOString();
    setOlds([c].concat(olds().filter(function (x) { return x.id !== c.id; })));
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode */ } if (S.handed) publish(); }
  function now() { var d = new Date(); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  // office hours are UK time (Europe/London), not the visitor's clock: Mon–Fri 9am–5pm
  function first() { return String(S.name || '').trim().split(/\s+/)[0] || 'there'; }
  function inHours() {
    try {
      var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
      var day = (parts.find(function (x) { return x.type === 'weekday'; }) || {}).value, h = +(parts.find(function (x) { return x.type === 'hour'; }) || {}).value;
      return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].indexOf(day) > -1 && h >= 9 && h < 17;
    } catch (e) { var d = new Date(); return d.getUTCDay() > 0 && d.getUTCDay() < 6 && d.getUTCHours() >= 9 && d.getUTCHours() < 17; }
  }

  // copy a handed-over chat to the admin inbox (same browser, prototype)
  function publish() {
    var list = []; try { list = JSON.parse(localStorage.getItem(ADM)) || []; } catch (e) { /* ignore */ }
    var i = list.findIndex(function (c) { return c.id === S.id; }), old = i > -1 ? list[i] : {};
    var rec = { id: S.id, name: S.name || 'Visitor (name not given yet)', email: S.email || 'no email yet', phone: USER ? '' : (S.phone || 'no phone yet'), who: USER ? USER.who : 'Visitor', org: USER ? USER.org : '', topic: S.topic || 'Something else', priority: S.priority,
      page: location.pathname.replace(/^.*social-tap\//, '/') || '/', started: old.started || S.started || now(), date: old.date || 'Today',
      status: old.status || 'New', assignee: old.assignee || '', msgs: S.msgs.filter(function (m) { return m.from !== 'sys'; }).concat((old.msgs || []).filter(function (m) { return m.from === 'team' && !S.msgs.some(function (x) { return x.id === m.id; }); })) };
    if (i > -1) list[i] = rec; else list.unshift(rec);
    try { localStorage.setItem(ADM, JSON.stringify(list)); } catch (e) { /* ignore */ }
  }
  // replies a team member sent from the admin portal show up here
  function pullTeam() {
    if (!S.handed) return false;
    var list = []; try { list = JSON.parse(localStorage.getItem(ADM)) || []; } catch (e) { return false; }
    var c = list.find(function (x) { return x.id === S.id; }); if (!c) return false;
    var added = false;
    (c.msgs || []).forEach(function (m) { if (m.from === 'team' && !S.msgs.some(function (x) { return x.id === m.id; })) { S.msgs.push(m); added = true; } });
    if (added) { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } }
    return added;
  }

  // ---------- styles (scoped to .stc-) ----------
  var css = document.createElement('style');
  css.textContent = [
    '.stc-fab{position:fixed;right:20px;bottom:20px;z-index:96;width:56px;height:56px;border-radius:50%;border:0;background:var(--pink,#E31276);color:#fff;display:grid;place-items:center;cursor:pointer;box-shadow:0 12px 28px -10px rgba(227,18,118,.6);transition:transform .2s,background .2s,bottom .25s}',
    '.stc-fab:hover{transform:translateY(-2px)}.stc-fab:focus-visible{outline:3px solid var(--ink,#0E0E12);outline-offset:3px}',
    '.stc-fab i{font-size:28px}.stc-fab .stc-dot{position:absolute;top:6px;right:6px;width:12px;height:12px;border-radius:50%;background:#12B76A;border:2px solid #fff}',
    '.stc-fab .stc-badge{position:absolute;top:-4px;left:-4px;min-width:20px;height:20px;padding:0 5px;border-radius:10px;background:var(--ink,#0E0E12);color:#fff;font:700 11px/20px Inter,system-ui,sans-serif}',
    '.stc.is-open .stc-fab{display:none}.top .stc-dot{width:11px;height:11px}',
    '.stc-panel{position:fixed;right:20px;bottom:20px;z-index:97;width:380px;height:560px;max-height:calc(100vh - 40px);background:#fff;border-radius:20px;box-shadow:0 30px 60px -20px rgba(14,14,18,.4),0 0 0 1px rgba(14,14,18,.06);display:flex;flex-direction:column;overflow:hidden;font-family:var(--f-body,Inter,system-ui,sans-serif);color:var(--text,#2B2B33)}',
    '.stc-panel[hidden]{display:none}',
    '.stc-head{display:flex;align-items:center;gap:7px;padding:14px 12px 14px 16px;background:var(--ink,#0E0E12);color:#fff}',
    '.stc-av{width:38px;height:38px;border-radius:50%;background:var(--pink,#E31276);display:grid;place-items:center;flex:none}.stc-av i{font-size:20px}',
    '.stc-head b{display:block;font-size:15px}.stc-head small{display:flex;align-items:center;gap:6px;font-size:12px;color:rgba(255,255,255,.75)}.stc-head small:before{content:"";width:8px;height:8px;border-radius:50%;background:#12B76A}',
    '.stc-head .stc-t{flex:1;min-width:0}.stc-t small{font-size:11.5px}.stc-hb{width:32px;height:32px;flex:none;border-radius:10px;border:0;background:rgba(255,255,255,.1);color:#fff;display:grid;place-items:center;cursor:pointer}.stc-hb:hover{background:rgba(255,255,255,.2)}',
    '.stc-body{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;background:var(--bg,#FAF7F9)}',
    '.stc-m{max-width:85%;padding:10px 13px;border-radius:16px;font-size:14px;line-height:1.45;white-space:pre-wrap;word-wrap:break-word}',
    '.stc-m.bot,.stc-m.team{align-self:flex-start;background:#fff;border:1px solid var(--line,#ECE7EC);border-bottom-left-radius:4px}',
    '.stc-m.team{border-color:#bfe8d3;background:#f1fbf6}.stc-m.me{align-self:flex-end;background:var(--pink,#E31276);color:#fff;border-bottom-right-radius:4px}',
    '.stc-m .stc-who{display:block;font-size:11px;font-weight:700;color:var(--muted,#6B6B78);margin-bottom:3px}',
    '.stc-sys{align-self:center;max-width:92%;text-align:center;font-size:12.5px;color:var(--muted,#6B6B78);background:#fff;border:1px dashed var(--line,#ECE7EC);border-radius:12px;padding:8px 12px}',
    '.stc-sys.urgent{border:1px solid #F3B4B6;background:#FDECEC;color:#8F1D22;font-weight:700}.stc-hpri{display:none;margin-left:6px;padding:1px 8px;border-radius:999px;background:#FDECEC;color:#C4282D;font-size:11px;font-weight:700}.stc.is-pri .stc-hpri{display:inline-block}',
    '.stc-sys.off{border-color:#f2d39a;background:#fff8ea;color:#8A5A00}.stc-pri{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:999px;background:#FDECEC;color:#C4282D;font-size:11px;font-weight:700}',
    '.stc-chips{display:flex;flex-wrap:wrap;gap:6px}.stc-chips button{border:1px solid var(--pink,#E31276);background:#fff;color:var(--pink,#E31276);border-radius:999px;padding:7px 12px;font:600 13px Inter,system-ui,sans-serif;cursor:pointer}',
    '.stc-chips button:hover{background:var(--pink,#E31276);color:#fff}.stc-chips button.person{border-color:var(--ink,#0E0E12);color:var(--ink,#0E0E12)}.stc-chips button.person:hover{background:var(--ink,#0E0E12);color:#fff}',
    '.stc-typing{display:inline-flex;gap:4px}.stc-typing span{width:7px;height:7px;border-radius:50%;background:var(--muted,#6B6B78);animation:stcB 1s infinite}.stc-typing span:nth-child(2){animation-delay:.15s}.stc-typing span:nth-child(3){animation-delay:.3s}',
    '@keyframes stcB{0%,60%,100%{opacity:.3;transform:translateY(0)}30%{opacity:1;transform:translateY(-3px)}}',
    '.stc-form{display:flex;gap:8px;align-items:flex-end;padding:10px 12px;border-top:1px solid var(--line,#ECE7EC);background:#fff}',
    '.stc-form textarea{flex:1;resize:none;min-height:42px;max-height:110px;padding:10px 12px;border:1px solid var(--line,#ECE7EC);border-radius:12px;font:14px/1.4 Inter,system-ui,sans-serif;color:inherit}',
    '.stc-form textarea:focus{outline:2px solid var(--pink,#E31276);outline-offset:-1px;border-color:transparent}',
    '.stc-send{width:42px;height:42px;flex:none;border-radius:12px;border:0;background:var(--pink,#E31276);color:#fff;display:grid;place-items:center;cursor:pointer}.stc-send i{font-size:18px}',
    '.stc-hist{display:flex;flex-direction:column;gap:8px}.stc-hist h3{margin:0 0 4px;font-size:15px;font-weight:800;color:var(--ink,#0E0E12)}.stc-hist p{margin:0;font-size:14px;color:var(--muted,#6B6B78)}',
    '.stc-old{display:block;width:100%;text-align:left;background:#fff;border:1px solid var(--line,#ECE7EC);border-radius:14px;padding:11px 13px;font:14px/1.4 Inter,system-ui,sans-serif;color:var(--ink,#0E0E12);cursor:pointer}.stc-old:hover,.stc-old:focus-visible{border-color:var(--pink,#E31276);outline:0}',
    '.stc-old b,.stc-old small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.stc-old small{font-size:12px;color:var(--muted,#6B6B78);margin-top:2px}',
    '.stc-bar{display:flex;gap:8px;padding:10px 12px;border-top:1px solid var(--line,#ECE7EC);background:#fff}.stc-bar[hidden],.stc-form[hidden],.stc-foot[hidden],.stc-his[hidden]{display:none}',
    '.stc-bar button{flex:1;min-height:42px;padding:0 12px;border-radius:12px;border:1px solid var(--line,#ECE7EC);background:#fff;color:var(--ink,#0E0E12);font:600 14px Inter,system-ui,sans-serif;cursor:pointer}.stc-bar button.go{border-color:transparent;background:var(--pink,#E31276);color:#fff}',
    '.stc-foot{padding:0 12px 8px;background:#fff;font-size:11px;color:var(--muted,#6B6B78);text-align:center}',
    'body.stc-lock{overflow:hidden}',
    '@media (max-width:599px){.stc-fab{right:16px;bottom:16px}.stc-panel{inset:0;width:auto;height:auto;max-height:none;border-radius:0}}',
    // keep clear of toasts / bottom bars: lifted by JS via --stc-lift
    '.stc-fab{bottom:calc(20px + var(--stc-lift,0px))}@media (max-width:599px){.stc-fab{bottom:calc(16px + var(--stc-lift,0px))}}',
    // QA W-100: the round button never covers a control. Hidden while any pop-up is open; on phones also on checkout, booking and log-in pages
    'body:has(:is(.modal,.pv,.sbk-modal,.panel,.matching,.sh-modal).is-on) .stc .stc-fab{display:none}',
    '@media (max-width:680px){.stc.is-off .stc-fab{display:none}body .stc-room.stc-room,body.stc-room{padding-bottom:88px}}',
    '.stc.is-away .stc-fab{opacity:0;visibility:hidden;pointer-events:none}'
  ].join('');
  document.head.appendChild(css);

  // ---------- markup ----------
  var root = document.createElement('div'); root.className = 'stc';
  root.innerHTML =
    '<button type="button" class="stc-fab" aria-label="Open chat" aria-expanded="false" aria-controls="stc-panel"><i class="ph-fill ph-chat-circle-dots" aria-hidden="true"></i><span class="stc-dot" aria-hidden="true"></span></button>' +
    '<section class="stc-panel" id="stc-panel" role="dialog" aria-modal="false" aria-labelledby="stc-title" hidden>' +
      '<header class="stc-head"><span class="stc-av"><i class="ph-fill ph-sparkle" aria-hidden="true"></i></span><div class="stc-t"><b id="stc-title">' + PROJECT + ' Assistant<span class="stc-hpri">Priority</span></b><small>AI assistant · a person can join</small></div>' +
        '<button type="button" class="stc-hb stc-his" aria-label="Previous chats" title="Previous chats"><i class="ph-bold ph-clock-counter-clockwise"></i></button>' +
        '<button type="button" class="stc-hb stc-min" aria-label="Minimise chat"><i class="ph-bold ph-minus"></i></button><button type="button" class="stc-hb stc-x" aria-label="Close chat and end the conversation"><i class="ph-bold ph-x"></i></button></header>' +
      '<div class="stc-body" aria-live="polite"></div>' +
      '<form class="stc-form"><textarea rows="1" placeholder="Type your message…" aria-label="Type your message"></textarea><button type="submit" class="stc-send" aria-label="Send message"><i class="ph-fill ph-paper-plane-right"></i></button></form>' +
      '<div class="stc-bar" hidden></div>' +
      '<div class="stc-foot">Enter to send · Shift+Enter for a new line</div>' +
    '</section>';
  document.body.appendChild(root);
  var OFF = /\/(checkout|book|table|events|voucher|enquire|manage-booking|login|join|signup)\/(index\.html)?$/.test(location.pathname);
  root.classList.toggle('is-off', OFF); function room() { var all = document.querySelectorAll('.stc-room'), f = [].slice.call(document.querySelectorAll('footer')).filter(function (x) { return x.offsetHeight && !x.closest('.modal, .panel, .stc, main'); }).pop() || document.body; if (OFF || (all.length === 1 && all[0] === f)) return; [].forEach.call(all, function (x) { x.classList.remove('stc-room'); }); f.classList.add('stc-room'); }
  room(); addEventListener('load', room);
  var fab = root.querySelector('.stc-fab'), bar = document.querySelector('.app .top .top-right'), panel = root.querySelector('.stc-panel'), body = root.querySelector('.stc-body'), ta = root.querySelector('textarea');

  // ---------- render ----------
  function bubble(m) {
    if (m.from === 'sys') return '<div class="stc-sys' + (m.off ? ' off' : '') + (m.urgent ? ' urgent' : '') + '">' + esc(m.text) + (m.pri ? '<span class="stc-pri">Priority</span>' : '') + '</div>';
    if (m.from === 'chips') return '<div class="stc-chips">' + m.chips.map(function (c) { return '<button type="button"' + (c === 'Talk to a person' ? ' class="person"' : '') + '>' + esc(c) + '</button>'; }).join('') + '</div>';
    var who = m.from === 'team' ? (m.by || 'Social Tap team') : m.from === 'ai' ? 'Assistant' : '';
    return '<div class="stc-m ' + (m.from === 'ai' ? 'bot' : m.from) + '">' + (who ? '<span class="stc-who">' + esc(who) + '</span>' : '') + esc(m.text) + '</div>';
  }
  function when(c) {
    var d = new Date(c.ended || ''); if (isNaN(d)) return '';
    return d.toDateString() === new Date().toDateString() ? 'Today, ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2) : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }
  function talk(list) { return list.filter(function (m) { return m.from !== 'chips'; }); }
  // the previous chats screens, inside the same chat window
  function renderOld() {
    var list = olds(), bar = root.querySelector('.stc-bar');
    root.querySelector('.stc-form').hidden = root.querySelector('.stc-foot').hidden = !!view; bar.hidden = !view;
    if (!view) return false;
    seen = view === 'old' ? list.find(function (c) { return c.id === seen; }) && seen : null;
    if (view === 'old' && !seen) view = 'list';
    if (view === 'list') {
      body.innerHTML = '<div class="stc-hist"><h3 tabindex="-1">Previous chats</h3>' + (list.length ? list.map(function (c) {
        var mine = c.msgs.filter(function (m) { return m.from === 'me' && TOPICS.indexOf(m.text) < 0 && m.text !== 'Talk to a person'; })[0] || c.msgs.filter(function (m) { return m.from === 'me'; })[0], n = talk(c.msgs).length;
        return '<button type="button" class="stc-old" data-old="' + esc(c.id) + '"><b>' + esc(mine ? mine.text : 'Chat') + '</b><small>' + esc(when(c)) + ' · ' + n + (n === 1 ? ' message' : ' messages') + (c.handed ? ' · with the team' : '') + '</small></button>';
      }).join('') : '<p>No previous chats yet. When you close a chat, you can find it here.</p>') + '</div>';
      body.scrollTop = 0; bar.innerHTML = '<button type="button" data-hist="back">Back to chat</button>';
    } else {
      var c = list.find(function (x) { return x.id === seen; });
      body.innerHTML = '<div class="stc-sys">Chat from ' + esc(when(c)) + '</div>' + talk(c.msgs).map(bubble).join('');
      body.scrollTop = 0; bar.innerHTML = '<button type="button" data-hist="list">All chats</button><button type="button" class="go" data-hist="continue">Continue this chat</button>';
    }
    return true;
  }
  function show(v, id) { view = v; seen = id || null; render(); var f = v === 'list' ? body.querySelector('h3') : v === 'old' ? root.querySelector('.stc-bar .go') : ta; if (f) f.focus({ preventScroll: true }); }
  function render() {
    if (renderOld()) return;
    // phone keypad on the phone step, email keyboard on the email step (G1)
    ta.inputMode = S.stage === 'phone' ? 'tel' : S.stage === 'email' ? 'email' : 'text';
    body.innerHTML = S.msgs.map(function (m, i) { return m.from === 'chips' && i !== S.msgs.length - 1 ? '' : bubble(m); }).join('');
    body.scrollTop = body.scrollHeight;
    root.classList.toggle('is-pri', !!S.priority);
    var unread = S.unread || 0, b = fab.querySelector('.stc-badge');
    if (unread && !b) { b = document.createElement('span'); b.className = 'stc-badge'; fab.appendChild(b); }
    if (b) { if (unread) b.textContent = unread; else b.remove(); }
  }
  function push(m) { m.id = m.id || (Date.now() + '' + Math.random()).slice(-9); m.at = m.at || now(); S.msgs.push(m); save(); render(); }
  function greet() {
    if (S.msgs.length) return;
    S.started = now();
    push({ from: 'ai', text: 'Hi! I\'m the ' + PROJECT + ' assistant. How can I help?' });
    push({ from: 'chips', chips: TOPICS.concat('Talk to a person') });
  }
  function typing(cb) {
    var t = document.createElement('div'); t.className = 'stc-m bot'; t.innerHTML = '<span class="stc-typing" aria-label="Assistant is typing"><span></span><span></span><span></span></span>';
    body.appendChild(t); body.scrollTop = body.scrollHeight;
    setTimeout(function () { t.remove(); cb(); }, reduced ? 200 : 800);
  }

  // ---------- conversation ----------
  function handover(reason) {
    S.stage = 'handover';
    if (reason) push({ from: 'ai', text: reason });
    if (!S.name) { S.stage = 'name'; push({ from: 'ai', text: 'What\'s your name?' }); return; }
    if (!S.email) { S.stage = 'email'; push({ from: 'ai', text: 'Thanks, ' + first() + '. What\'s your email, so we can reply if you leave?' }); return; }
    if (!S.phone) { S.stage = 'phone'; push({ from: 'ai', text: PHONE_Q }); return; }
    finishHandover();
  }
  var PHONE_Q = 'And your phone number, in case it\'s easier to call you?';
  function finishHandover() {
    S.stage = 'human'; S.handed = true;
    push({ from: 'ai', text: 'Thanks, ' + first() + '. A member of the team will reply here.' });
    if (!inHours()) push({ from: 'sys', off: true, text: 'We\'re offline now; we\'ll reply by email and here. Our hours are Monday to Friday, 9am to 5pm.' });
    push({ from: 'sys', text: 'You\'re now in the queue for a person.', pri: S.priority });
  }
  function answer(text) {
    for (var i = 0; i < ANSWERS.length; i++) if (ANSWERS[i][0].test(text)) return ANSWERS[i][1];
    return '';
  }
  function send(raw) {
    var text = String(raw || '').trim(); if (!text) return;
    if (S.msgs.length && S.msgs[S.msgs.length - 1].from === 'chips') S.msgs.pop();
    push({ from: 'me', text: text });
    // Priority (PM ruling, the same on every project): badge, hand over to a person at once, and the 999 line
    if (URGENT.test(text) && !S.priority) {
      S.priority = true; S.handed = true; save(); render();
      typing(function () {
        push({ from: 'sys', pri: true, urgent: true, text: 'If anyone is in immediate danger, call 999.' });
        if (S.stage === 'human') { push({ from: 'sys', text: 'The team can see this is a priority and will reply here as soon as possible.', pri: true }); return; }
        if (S.stage === 'name' || S.stage === 'email' || S.stage === 'phone') { push({ from: 'ai', text: 'I\'ve passed this to the team as a priority. ' + (S.stage === 'name' ? 'What\'s your name?' : S.stage === 'email' ? 'What\'s your email, so we can reply if you leave?' : 'What\'s your phone number, so we can call you?') }); return; }
        handover('That sounds urgent, so I\'ve passed this to a person now and marked it as a priority.');
      });
      return;
    }
    if (TOPICS.indexOf(text) > -1 && !S.topic) S.topic = text;
    if ((!S.topic || S.topic === 'Something else') && /\bpa(y|id|ying|yment|yout)|invoice|refund|charge|fee\b|money|earning|bank/i.test(text)) S.topic = 'Payments';
    if (S.stage === 'name') {
      if (text.length < 2 || /\d|@/.test(text)) { typing(function () { push({ from: 'ai', text: 'Please type your name, e.g. Alex Smith.' }); }); return; }
      S.name = text.replace(/\b\w/g, function (c) { return c.toUpperCase(); });
      typing(function () { S.stage = 'email'; push({ from: 'ai', text: 'Thanks, ' + first() + '. What\'s your email, so we can reply if you leave?' }); });
      return;
    }
    if (S.stage === 'email') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text)) { typing(function () { push({ from: 'ai', text: 'That email doesn\'t look right. Please check it, e.g. name@example.com.' }); }); return; }
      S.email = text; typing(function () { if (S.phone) finishHandover(); else { S.stage = 'phone'; push({ from: 'ai', text: PHONE_Q }); } }); return;
    }
    if (S.stage === 'phone') {
      // optional leading +, then digits, spaces, brackets and dashes; count digits only (10-13)
      var digits = text.replace(/\D/g, '');
      if (!/^\+?[\d\s()\-]+$/.test(text) || digits.length < 10 || digits.length > 13) { typing(function () { push({ from: 'ai', text: 'That number doesn\'t look right. Please check it, e.g. 07700 900123 or +44 7700 900123.' }); }); return; }
      S.phone = text.replace(/\s+/g, ' '); typing(finishHandover); return;
    }
    if (S.stage === 'human') { save(); typing(function () { push({ from: 'sys', text: inHours() ? 'Sent. The team will reply here shortly.' : 'Sent. We\'re offline now; we\'ll reply by email and here.' }); }); return; }
    if (text === 'Talk to a person') { typing(function () { handover('Sure. I\'ll pass this to the team.'); }); return; }
    if (text === 'Something else') { typing(function () { push({ from: 'ai', text: 'No problem. Tell me what you need in a sentence or two.' }); }); return; }
    var a = answer(text);
    typing(function () {
      if (a) { push({ from: 'ai', text: a }); push({ from: 'chips', chips: ['That helps', 'Talk to a person'] }); }
      else handover('I\'m not sure about that one. I\'ll pass this to the team.');
    });
  }

  // ---------- open / close ----------
  var lastFocus = null;
  function setOpen(open, keep) {
    S.open = open; panel.hidden = !open; root.classList.toggle('is-open', open); fab.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('stc-lock', open && innerWidth < 600);
    if (open) { S.unread = 0; pullTeam(); greet(); render(); setTimeout(function () { ta.focus({ preventScroll: true }); }, 30); }
    else if (!keep) (fab).focus({ preventScroll: true });
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ }
  }
  function openChat(prefill) {
    view = '';
    lastFocus = document.activeElement; setOpen(true);
    if (prefill) { ta.value = prefill; ta.setSelectionRange(prefill.length, prefill.length); }
  }
  if (bar) { bar.insertBefore(fab, bar.querySelector('.st-bell-wrap')); fab.title = 'Chat with us'; }   // dashboards: in the header, so it never covers the page (QA B-186)
  fab.addEventListener('click', function () { openChat(); });
  root.querySelector('.stc-min').addEventListener('click', function () { setOpen(false); });
  root.querySelector('.stc-x').addEventListener('click', function () { var o = S; keep(o); view = ''; S = fresh(); S.prev = o.handed ? o.id : ''; setOpen(false); render(); });
  root.querySelector('.stc-his').addEventListener('click', function () { show(view === 'list' ? '' : 'list'); });
  root.querySelector('.stc-bar').addEventListener('click', function (e) {
    var b = e.target.closest('[data-hist]'); if (!b) return;
    if (b.dataset.hist === 'back') return show('');
    if (b.dataset.hist === 'list') return show('list');
    var c = olds().find(function (x) { return x.id === seen; }); if (!c) return show('list');
    keep(S); setOlds(olds().filter(function (x) { return x.id !== c.id; }));
    S = c; S.open = true; S.ended = ''; pullTeam(); save(); show('');
  });
  root.querySelector('.stc-form').addEventListener('submit', function (e) { e.preventDefault(); send(ta.value); ta.value = ''; ta.style.height = ''; });
  ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(ta.value); ta.value = ''; ta.style.height = ''; } });
  ta.addEventListener('input', function () { ta.style.height = ''; ta.style.height = Math.min(ta.scrollHeight, 110) + 'px'; });
  body.addEventListener('click', function (e) {
    var old = e.target.closest('[data-old]'); if (old) { show('old', old.dataset.old); return; }
    var b = e.target.closest('.stc-chips button'); if (!b) return;
    if (b.textContent === 'That helps') { S.msgs.pop(); push({ from: 'me', text: 'That helps, thanks' }); typing(function () { push({ from: 'ai', text: 'Great! Anything else?' }); push({ from: 'chips', chips: TOPICS.concat('Talk to a person') }); }); return; }
    send(b.textContent);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden && !document.querySelector('.modal.is-on, .modal.is-open')) setOpen(false); });
  // keep focus inside the full-screen sheet on phones
  panel.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab' || innerWidth >= 600) return;
    var f = [].slice.call(panel.querySelectorAll('button, textarea')).filter(function (x) { return x.offsetParent; });
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  addEventListener('resize', function () { document.body.classList.toggle('stc-lock', S.open && innerWidth < 600); });
  // a team reply sent from the admin portal in another tab
  addEventListener('storage', function (e) { if (e.key === ADM && pullTeam()) { if (panel.hidden) S.unread = (S.unread || 0) + 1; render(); } });

  // ---------- every Contact / Help / Support link opens the chat ----------
  var LINK = /^\s*(contact( us| support)?|get in touch|help( centre| center)?|support|live chat|start (a )?live chat|chat with us( now)?)\s*$/i;
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-chat], a, button'); if (!a || root.contains(a)) return;
    if (a.hasAttribute('data-chat') || (LINK.test(a.textContent) && !a.closest('form'))) { e.preventDefault(); e.stopImmediatePropagation(); openChat(a.getAttribute('data-chat') || ''); }
  }, true);

  // ---------- lift the launcher above a toast or a fixed bottom bar ----------
  function lift() {
    var h = 0;
    [].forEach.call(document.querySelectorAll('.toast.is-on, .toast.show, .cookie, .cookie-bar, .panel.is-on .panel-foot, [data-bottom-bar]'), function (el) {
      var r = el.getBoundingClientRect(); if (r.height && r.bottom > innerHeight - 90 && r.right > innerWidth - 90) h = Math.max(h, innerHeight - r.top + 8);
    });
    root.style.setProperty('--stc-lift', h + 'px');
  }
  new MutationObserver(lift).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });
  document.addEventListener('transitionend', function (e) { if (e.target.classList && e.target.classList.contains('panel')) lift(); });   // once the campaign popup has slid in (QA W-054)
  addEventListener('resize', lift);

  // ---------- phones and tablets: step aside while a button or a field is underneath (QA W-100) ----------
  var due = 0, HIT = '.btn, button, input, select, textarea, [role="button"]';
  function clear() {
    due = 0;
    var away = false;
    if (innerWidth <= 1024 && panel.hidden) {
      var h = (innerWidth < 600 ? 16 : 20) + (parseFloat(root.style.getPropertyValue('--stc-lift')) || 0), x2 = document.documentElement.clientWidth - (innerWidth < 600 ? 16 : 20), y2 = innerHeight - h;
      for (var i = 0; i < 25 && !away; i++) {
        var x = x2 - 56 + 14 * (i % 5), y = y2 - 56 + 14 * Math.floor(i / 5);
        away = document.elementsFromPoint(Math.min(x, x2 - 1), Math.min(y, y2 - 1)).some(function (el) { return !root.contains(el) && el.closest(HIT); });
      }
    }
    root.classList.toggle('is-away', away);
  }
  var late = 0;   // looks once more when things have stopped sliding into place
  function look() { if (!due) due = requestAnimationFrame(clear); clearTimeout(late); late = setTimeout(clear, 450); }
  document.addEventListener('transitionend', function (e) { if (!root.contains(e.target)) look(); });
  addEventListener('scroll', look, { passive: true, capture: true }); addEventListener('resize', look); addEventListener('load', look);
  document.addEventListener('click', function () { setTimeout(look, 350); });
  if (window.ResizeObserver) new ResizeObserver(look).observe(document.body);
  look(); setTimeout(look, 600);

  window.STLiveChat = window.STChat = { open: openChat, close: function () { setOpen(false); } };
  pullTeam(); render();
  // on phones and tablets an open chat would cover the next page, so it waits behind its button (QA C-230, C-231)
  if (S.open) { if (innerWidth <= 1100) { S.open = false; save(); } else setOpen(true, true); }
})();
