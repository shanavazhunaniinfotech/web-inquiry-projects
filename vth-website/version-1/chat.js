/* VTH Website v1 – G1 Live AI chat (GLOBAL-FEATURES.md; Neil 15 Dec 6:36pm + 6:41pm). Prototype mock: nothing leaves the browser.
   - Launcher bottom-right on every page; panel 380x560 (full-screen sheet under 600px).
   - Mock AI answers from a small VTH answer list; unanswered or "Talk to a person" -> handover (name + email asked in chat).
   - Saved in localStorage (survives page changes). Handed-over chats are shared with /admin/ (Live chats) through the
     same storage, and team replies written there appear here.
   - window.VTHChat.open(); [data-chat] elements and Contact us / Get in touch / Help / Support links open it. */
(function () {
  if (window.VTHChat) return;
  var d = document, LS = window.localStorage, KEY = 'vthChat', ADMIN = 'vthAdminChats';
  var PROJECT = 'VTH';
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var CONTACT_TEXT = /^(contact us|get in touch|ask our team|let us know|help|support)$/i;
  var TOPICS = ['Find a course', 'Booking & venues', 'Pricing & funding', 'Certificates'];
  var PRIORITY = /safeguard|abuse|abusing|neglect|self[- ]?harm|suicid|danger|urgent|emergency|at risk|allegation|worr(y|ied|ying)|disclos|told me something|hurt|harm(ed|ing)?\b|unsafe|scared|afraid|bruis|assault|grooming|exploit|missing (child|person|young)/i;
  // small per-project answer list (mock AI)
  var ANSWERS = [
    { k: /find a course|course|subject|catalogue|training/i, a: 'We have 3000+ courses across 9 care and education sectors, online, live virtual or at your venue. Browse them on Access Training: <a href="{base}training/">Find my training</a>. Tell me your sector and I can point you to the right list.' },
    { k: /booking|venue|face|session|book/i, a: 'You can book face-to-face training at your venue, live over Zoom, or in an open session. Fixed prices and you pay 30 days after delivery. Start here: <a href="{base}face-to-face/#book">Book a session</a>.' },
    { k: /pric|cost|fund|pay|invoice|budget/i, a: 'Plans start with free courses and go up to full bundles for teams. See prices by sector on <a href="{base}pricing/">Pricing</a>. We also beat any like-for-like price by 5%.' },
    { k: /certificate|certif|verify|cpd/i, a: 'Certificates are issued as soon as a course is passed, and every one can be checked on <a href="{base}verify/">Verify a certificate</a>. All courses are CPD accredited.' },
    { k: /log ?in|password|username|account/i, a: 'You can sign in on <a href="{base}login/">Log in</a>. Forgotten details? Use <a href="{base}forgot-username/">Forgot username</a> or reset your password from the login page.' },
    { k: /free|trial|sign ?up/i, a: 'Yes, there are free courses, and signing up is free: <a href="{base}signup/">Sign up free</a>.' },
    { k: /hours|open|phone|call|address|where/i, a: 'Our team is in Manchester (125 Deansgate) and works Monday to Friday, 9am to 5pm. I can pass you to a person here at any time.' }
  ];
  var base = (function () { var s = d.querySelector('script[src$="chat.js"]'); return s ? s.getAttribute('src').replace(/chat\.js$/, '') : ''; })();

  function ukOpen() {
    try {
      var p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'short', hour: 'numeric', hour12: false }).formatToParts(new Date());
      var wd = '', h = 0; p.forEach(function (x) { if (x.type === 'weekday') wd = x.value; if (x.type === 'hour') h = +x.value; });
      var hrs = settings();
      return hrs.days.indexOf(wd) > -1 && h >= hrs.from && h < hrs.to;
    } catch (e) { return true; }
  }
  function settings() {
    try { var s = JSON.parse(LS.getItem('vthAdminSettings') || 'null'); if (s) return s; } catch (e) {}
    return { days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], from: 9, to: 17, topics: TOPICS };
  }
  function load() { try { return JSON.parse(LS.getItem(KEY) || 'null'); } catch (e) { return null; } }
  function save() { try { LS.setItem(KEY, JSON.stringify(st)); } catch (e) {} syncAdmin(); }
  function now() { return new Date().toISOString(); }
  // Logged-in dashboards (Sadik, 15 Dec): set window.VTH_USER = { name, email, type: 'Learner' | 'Organisation' | ..., org, mobile }
  // before chat.js loads. The chat then skips name and email, and admin Live chats tags the chat with the user type.
  // A username-only login has no email: still signed in (name known), the chat then asks only for the email (PM 17 Dec).
  var USER = window.VTH_USER && window.VTH_USER.name ? window.VTH_USER : null;
  var st = load() || { id: 'C' + Date.now().toString(36).toUpperCase(), msgs: [], step: 'ai', name: '', email: '', topic: '', priority: false, handed: false };

  if (USER) {
    if ((st.name && st.name !== USER.name) || (USER.email && st.email && st.email !== USER.email)) st = { id: 'C' + Date.now().toString(36).toUpperCase(), msgs: [], step: 'ai', name: '', email: '', topic: '', priority: false, handed: false };
    st.name = USER.name; st.email = USER.email || st.email || ''; st.userType = USER.type || 'Member';
    st.org = USER.org || st.org || ''; st.orgAsked = true;
    if (USER.mobile) st.mobile = USER.mobile;
    st.mobAsked = true;   /* Neil 15 Dec: logged-in users skip name, email and phone */
  }
  // share a handed-over chat with /admin/ (G2)
  function syncAdmin() {
    if (!st.handed) return;
    var all; try { all = JSON.parse(LS.getItem(ADMIN) || '[]'); } catch (e) { all = []; }
    var c = all.filter(function (x) { return x.id === st.id; })[0];
    if (!c) { c = { id: st.id, status: 'New', assignee: '', created: now(), source: USER ? (USER.type || 'Member') + ' dashboard' : 'Website chat' }; all.unshift(c); }
    c.name = st.name || 'Visitor'; c.email = st.email; c.topic = st.topic || 'General'; c.priority = st.priority; c.userType = st.userType || 'Visitor'; c.org = st.org || ''; c.mobile = st.mobile || ''; c.call = !!st.call; c.updated = now();
    c.msgs = st.msgs.filter(function (m) { return !m.chips; });
    LS.setItem(ADMIN, JSON.stringify(all));
  }
  // team replies written in /admin/ come back here
  function pullReplies() {
    var all; try { all = JSON.parse(LS.getItem(ADMIN) || '[]'); } catch (e) { return; }
    var c = all.filter(function (x) { return x.id === st.id; })[0]; if (!c || !c.msgs) return;
    var have = st.msgs.filter(function (m) { return m.who === 'team'; }).length;
    var team = c.msgs.filter(function (m) { return m.who === 'team'; });
    if (team.length > have) { team.slice(have).forEach(function (m) { st.msgs.push(m); }); try { LS.setItem(KEY, JSON.stringify(st)); } catch (e) {} render(); if (box && box.hidden) fab.classList.add('has-new'); }
  }

  var ICO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4A1.5 1.5 0 0 1 4 14.5z" fill="currentColor"/></svg>';
  var fab = d.createElement('button');
  fab.type = 'button'; fab.className = 'vchat__fab'; fab.setAttribute('aria-label', 'Open chat'); fab.setAttribute('aria-expanded', 'false'); fab.setAttribute('aria-controls', 'vchat');
  fab.innerHTML = ICO + '<i class="vchat__dot" aria-hidden="true"></i>';

  var box = d.createElement('section');
  box.className = 'vchat'; box.id = 'vchat'; box.hidden = true;
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', PROJECT + ' Assistant chat');
  box.innerHTML =
    '<header class="vchat__head"><span class="vchat__av" aria-hidden="true">' + PROJECT + '</span><div><b>' + PROJECT + ' Assistant</b><small class="vchat__status">AI assistant · a person can join</small></div>' +
    '<button type="button" class="vchat__hb vchat__min" aria-label="Minimise chat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg></button>' +
    '<button type="button" class="vchat__hb vchat__x" aria-label="Close chat"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg></button></header>' +
    '<div class="vchat__log" role="log" aria-live="polite"></div>' +
    '<form class="vchat__form" novalidate><label class="sr-only" for="vchatIn">Message</label>' +
    '<textarea id="vchatIn" class="vchat__in" rows="1" placeholder="Type your message…"></textarea>' +
    '<button type="submit" class="vchat__send" aria-label="Send"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5 20 4l-6.5 17-2.4-7.1z" fill="currentColor"/></svg></button></form>' +
    '<p class="vchat__fine">Preview chat · AI answers are examples</p>';
  var log, inp, opener = null, mounted = false;

  function bubble(m) {
    if (m.chips) return '<div class="vchat__chips">' + m.chips.map(function (t) { return '<button type="button" class="vchat__chip' + (t === 'Talk to a person' ? ' vchat__chip--human' : '') + '" data-topic="' + esc(t) + '"' + (m.used ? ' disabled' : '') + '>' + esc(t) + '</button>'; }).join('') + '</div>';
    var who = m.who === 'me' ? 'is-me' : m.who === 'team' ? 'is-team' : m.who === 'sys' ? 'is-sys' : '';
    var lab = m.who === 'team' ? '<small class="vchat__by">' + esc(m.by || 'VTH team') + '</small>' : '';
    return '<div class="vchat__msg ' + who + '">' + lab + (m.html ? m.text : esc(m.text).replace(/\n/g, '<br>')) + '</div>';
  }
  function render() {
    if (!log) return;
    log.innerHTML = (st.priority ? '<p class="vchat__prio">Priority · our safeguarding lead is notified first · ' + DANGER + '</p>' : '') + st.msgs.map(bubble).join('');
    log.scrollTop = log.scrollHeight;
  }
  function push(m) { m.t = now(); st.msgs.push(m); save(); render(); }
  function typing(cb, ms) {
    var t = d.createElement('div'); t.className = 'vchat__msg vchat__typing'; t.innerHTML = '<i></i><i></i><i></i>'; t.setAttribute('aria-hidden', 'true');
    log.appendChild(t); log.scrollTop = log.scrollHeight;
    setTimeout(function () { t.remove(); cb(); }, ms || 800);
  }
  function ai(text, html, after) { typing(function () { push({ who: 'ai', text: text, html: !!html }); if (after) after(); }); }

  function greet() {
    if (st.msgs.length) return;
    push({ who: 'ai', text: 'Hi' + (USER ? ' ' + USER.name.split(' ')[0] : '') + '! I’m the ' + PROJECT + ' assistant. How can I help?' });
    push({ chips: (settings().topics || TOPICS).slice(0, 4).concat('Talk to a person') });
  }
  function useChips() { st.msgs.forEach(function (m) { if (m.chips) m.used = true; }); }
  // handover asks visitors one at a time (Neil 15 Dec 9:05 PM): name, email, phone (each checked first),
  // then organisation (optional, kept from the old contact form). Logged-in users skip these. The query type is the topic.
  var PH = { name: 'Your name', email: 'you@example.com', org: 'Organisation (or tap Skip)', mobile: 'Phone number, e.g. 07700 900123', human: 'Add more detail for the team…' };
  function handover(reason) {
    if (st.step !== 'ai') return;
    st.handed = true; useChips(); save();
    nextAsk((reason || 'I’ll pass this to the team.') + ' ');
  }
  function nextAsk(pre) {
    pre = pre || '';
    var first = (st.name || '').split(' ')[0];
    if (!st.name) { st.step = 'name'; save(); ai(pre + 'Before I do, what’s your name?'); }
    else if (!st.email) { st.step = 'email'; save(); ai(pre + (pre || USER ? '' : 'Nice to meet you, ' + first + '. ') + (USER ? 'What’s your email, so we can reply if you leave the page?' : 'And your email, so we can reply if you leave the page?')); }
    else if (!st.mobile && !st.mobAsked) { st.step = 'mobile'; save(); ai(pre + (st.call ? 'Thanks. What’s the best phone number for the call?' : 'Thanks. And your phone number?')); }
    else if (!st.orgAsked) { st.step = 'org'; save(); ai(pre + 'Which organisation are you with? (optional)', false, function () { push({ chips: ['Skip'] }); }); }
    else return connected();
    setPh(PH[st.step]);
  }
  function connected() {
    st.step = 'human'; save();
    var first = st.name.split(' ')[0];
    ai(ukOpen() ? 'Thanks, ' + first + '. A member of the team will reply here.' : 'Thanks, ' + first + '. We’re offline now; we’ll reply by email and here.');
    setPh(PH.human);
  }
  var DANGER = 'If anyone is in immediate danger, call 999.';
  function flagPriority() {
    if (st.priority) return false;
    st.priority = true; st.topic = st.topic && st.topic !== 'General' ? st.topic : 'Safeguarding'; save(); render();
    return true;
  }
  function answer(q) {
    if (PRIORITY.test(q)) flagPriority();
    if (st.priority) return handover('Thank you for telling us. ' + DANGER + ' I’m passing this to our safeguarding lead now.');
    if (/talk to a (person|human)|real person|speak to|agent/i.test(q)) return handover('Of course.');
    var hit = ANSWERS.filter(function (x) { return x.k.test(q); })[0];
    if (!hit) return handover('I’m not sure about that one. I’ll pass this to the team.');
    ai(hit.a.replace(/\{base\}/g, base), true);
  }
  function pick(t) {
    useChips();
    if (t === 'Skip' && st.step === 'org') { push({ who: 'me', text: 'Skip', field: true }); return skip(); }
    push({ who: 'me', text: t });
    if (t === 'Talk to a person') { st.topic = st.topic || 'Talk to a person'; return handover('Of course.'); }
    st.topic = t; save(); answer(t);
  }
  function skip() {
    if (st.step === 'org') st.orgAsked = true;
    save(); nextAsk();
  }
  function send(v) {
    if (!v) { inp.focus(); return; }
    var stepAnswer = st.step !== 'ai' && st.step !== 'human';
    useChips(); push({ who: 'me', text: v, field: stepAnswer });
    if (st.step !== 'ai' && st.step !== 'human' && PRIORITY.test(v) && st.step !== 'email' && st.step !== 'mobile' && flagPriority()) { ai('Thank you for telling us. ' + DANGER + ' I’ve marked this as Priority.', false, function () { nextAsk(); }); return; }
    if (st.step === 'name') { st.name = v; save(); return nextAsk(); }
    if (st.step === 'email') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { ai('That email doesn’t look quite right. Could you check it?'); return; }
      st.email = v; save(); return nextAsk();
    }
    if (st.step === 'org') { if (/^skip$/i.test(v)) return skip(); st.org = v; st.orgAsked = true; save(); return nextAsk(); }
    if (st.step === 'mobile') {
      var digits = v.replace(/\D/g, '').length;
      if (!/^\+?[\d\s()-]+$/.test(v) || digits < 10 || digits > 13) { ai('That number doesn’t look quite right. Please enter 10 to 13 digits, for example 07700 900123.'); return; }
      st.mobile = v; st.mobAsked = true; save(); return nextAsk();
    }
    if (st.step === 'human') { if (PRIORITY.test(v) && flagPriority()) ai('Thank you for telling us. ' + DANGER + ' I’ve marked this as Priority for our safeguarding lead.'); return; }
    if (!st.topic) { st.topic = 'General'; }
    answer(v);
  }
  // "Book a call" and similar links open the chat with that request already made
  var INTENTS = [
    { k: /^book a demo call$/i, topic: 'Book a demo call', msg: 'I’d like to book a demo call', call: true },
    { k: /^book a call$/i, topic: 'Book a call', msg: 'I’d like to book a call', call: true },
    { k: /^request a call$/i, topic: 'Request a call', msg: 'I’d like to request a call', call: true },
    { k: /^request certificate$/i, topic: 'Request certificate', msg: 'I’d like to request a certificate' },
    { k: /^check my offset amount$/i, topic: 'Check my Offset amount', msg: 'I’d like to check my Offset amount' }
  ];
  function intentFor(txt) { return INTENTS.filter(function (x) { return x.k.test(txt); })[0]; }
  function startIntent(it) {
    open();
    useChips(); push({ who: 'me', text: it.msg });
    st.topic = it.topic; if (it.call) st.call = true; save();
    if (st.step === 'human') { if (st.call && !st.mobile && !USER) { st.step = 'ai'; st.mobAsked = false; return nextAsk('Of course. '); } return ai('Got it, I’ve added that for the team. They’ll reply here.'); }
    if (st.step !== 'ai') return nextAsk();
    handover('Happy to help with that. I’ll pass it to the team.');
  }
  function setPh(p) { if (inp) inp.placeholder = p; }

  function lock(on) { d.documentElement.classList.toggle('vchat-lock', on && window.matchMedia('(max-width:599px)').matches); }
  function open() {
    mount();
    opener = fab;
    box.hidden = false; fab.setAttribute('aria-expanded', 'true'); fab.setAttribute('aria-label', 'Close chat'); fab.classList.add('is-open'); fab.classList.remove('has-new');
    lock(true); status(); fab.classList.remove('is-tuck'); greet(); render();
    if (PH[st.step]) setPh(PH[st.step]);
    setTimeout(function () { inp.focus(); }, 30);
  }
  function close() {
    if (!box || box.hidden) return;
    box.hidden = true; fab.setAttribute('aria-expanded', 'false'); fab.setAttribute('aria-label', 'Open chat'); fab.classList.remove('is-open'); lock(false); window.dispatchEvent(new Event('resize'));   // re-place the launcher (phones)
    (opener || fab).focus({ preventScroll: true });
  }
  function mount() {
    if (mounted) return; mounted = true;
    d.body.appendChild(box); d.body.appendChild(fab);
    log = box.querySelector('.vchat__log'); inp = box.querySelector('.vchat__in');
    box.querySelector('.vchat__form').addEventListener('submit', function (e) { e.preventDefault(); var v = inp.value.trim(); inp.value = ''; inp.style.height = ''; send(v); });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); box.querySelector('.vchat__form').requestSubmit(); } });
    inp.addEventListener('input', function () { inp.style.height = ''; inp.style.height = Math.min(inp.scrollHeight, 120) + 'px'; });
    box.querySelector('.vchat__x').addEventListener('click', close);
    box.querySelector('.vchat__min').addEventListener('click', close);
    log.addEventListener('click', function (e) { var b = e.target.closest('[data-topic]'); if (b && !b.disabled) pick(b.getAttribute('data-topic')); });
    fab.addEventListener('click', function () { if (box.hidden) open(); else close(); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) close(); });
    window.addEventListener('storage', function (e) { if (e.key === ADMIN) pullReplies(); if (e.key === KEY) { st = load() || st; render(); } });
    pullReplies();
    var cfg = settings(), on = ukOpen();
    var live = d.getElementById('chatLive');
    if (live) { live.classList.toggle('is-off', !on); live.textContent = (on ? 'Online now · ' : 'Offline now · we’ll reply by email · ') + hoursText(cfg); }
    var sh = d.getElementById('supportHours');
    if (sh) sh.innerHTML = longHours(cfg);
    var pills = d.getElementById('chatTopics');
    if (pills) pills.innerHTML = (cfg.topics || TOPICS).map(function (t) { return '<button type="button" data-chat-topic="' + esc(t) + '">' + esc(t) + '</button>'; }).join('');
    status();
    /* phones (PM standing rule, 18 Dec): the launcher never sits over a link, button, field, badge or text.
       While the page scrolls it is hidden; once scrolling stops it shows at the first clear spot
       (its usual corner, or lifted in steps); if no spot is clear it tucks to the screen edge (a 16px tab). */
    var settle = 0, place = function () {
      if (!box.hidden || !window.matchMedia('(max-width:599px)').matches) { fab.classList.remove('is-tuck', 'is-moving'); fab.style.translate = ''; return; }
      var lift = [0, 72, 144, 216, 288].filter(function (l) { return !covers(l); })[0];
      fab.classList.toggle('is-tuck', lift === undefined);
      fab.style.translate = lift ? '0 -' + lift + 'px' : '';
      fab.classList.remove('is-moving');
    };
    var later = function () {
      if (window.matchMedia('(max-width:599px)').matches && box.hidden) fab.classList.add('is-moving');
      clearTimeout(settle); settle = setTimeout(function () { place(); settle = setTimeout(place, 600); }, 260);   // again once scroll-in animations have landed
    };
    window.addEventListener('scroll', later, { passive: true }); window.addEventListener('resize', later);
    fab.classList.add('is-moving'); setTimeout(place, 300); setTimeout(place, 1200);
  }
  var KEEP = 'a[href], button, input, select, textarea, label, [role="switch"], [class*="badge"], [class*="pill"], [class*="tag"], .aif, .ac2__comp, .sticker';
  function textUnder(x, y) {
    var n, r;
    if (d.caretRangeFromPoint) { r = d.caretRangeFromPoint(x, y); n = r && r.startContainer; }
    else if (d.caretPositionFromPoint) { var cp = d.caretPositionFromPoint(x, y); n = cp && cp.offsetNode; }
    if (!n || n.nodeType !== 3 || !n.nodeValue.trim() || fab.contains(n) || (n.parentNode && n.parentNode.closest && n.parentNode.closest('.vchat, .mcta, .nav, header'))) return false;
    r = d.createRange(); r.selectNodeContents(n);
    return [].some.call(r.getClientRects(), function (q) { return x >= q.left - 2 && x <= q.right + 2 && y >= q.top - 2 && y <= q.bottom + 2; });
  }
  function covers(lift) {
    // the launcher's resting box (from CSS), lifted by `lift`, plus a 4px margin
    var cs = getComputedStyle(fab), w = fab.offsetWidth, h = fab.offsetHeight, R = d.documentElement.clientWidth - parseFloat(cs.right), Bt = innerHeight - parseFloat(cs.bottom);
    var m = 4, r = { left: R - w - m, right: R + m, top: Bt - h - (lift || 0) - m, bottom: Bt - (lift || 0) + m };
    if (r.top < 90) return true;   // never lift into the header
    // 1) any control, badge or tag whose box meets the launcher's box
    var boxHit = [].some.call(d.querySelectorAll(KEEP), function (e) {
      if (fab.contains(e) || e.closest('.vchat, .mcta, header')) return false;
      var b = e.getBoundingClientRect();
      if (!b.width || !b.height || b.bottom < r.top || b.top > r.bottom || b.right < r.left || b.left > r.right) return false;
      var s = getComputedStyle(e); return s.visibility !== 'hidden' && s.display !== 'none';
    });
    if (boxHit) return true;
    // 2) any text under it
    var F = [0, 1 / 6, 2 / 6, 3 / 6, 4 / 6, 5 / 6, 1], hit = false, vis = fab.style.visibility; fab.style.visibility = 'hidden';
    F.forEach(function (fx) { F.forEach(function (fy) { if (!hit && textUnder(Math.min(r.left + (r.right - r.left) * fx, innerWidth - 1), r.top + (r.bottom - r.top) * fy)) hit = true; }); });
    fab.style.visibility = vis;
    return hit;
  }
  var DAYN = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  function hoursText(c) {
    var ds = DAYN.filter(function (x) { return c.days.indexOf(x) > -1; }), i0 = DAYN.indexOf(ds[0]);
    var run = ds.length > 2 && ds.every(function (x, i) { return DAYN.indexOf(x) === i0 + i; });
    var h = function (n) { n = +n; return (n % 12 || 12) + (n < 12 ? 'am' : 'pm'); };
    if (!ds.length) return 'no live hours set';
    return (run ? ds[0] + '–' + ds[ds.length - 1] : ds.join(', ')) + ' ' + h(c.from) + '–' + h(c.to);
  }
  var DAYL = { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday', Sun: 'Sunday' };
  function longHours(c) {
    var ds = DAYN.filter(function (x) { return c.days.indexOf(x) > -1; });
    if (!ds.length) return 'Live chat hours to be confirmed.<br>Leave a message any time.';
    var i0 = DAYN.indexOf(ds[0]), run = ds.length > 2 && ds.every(function (x, i) { return DAYN.indexOf(x) === i0 + i; });
    var t = function (n) { n = +n; return (n % 12 || 12) + ':00 ' + (n < 12 ? 'am' : 'pm'); };
    var days = run ? DAYL[ds[0]] + ' to ' + DAYL[ds[ds.length - 1]] : ds.length === 1 ? DAYL[ds[0]] : ds.slice(0, -1).map(function (x) { return DAYL[x]; }).join(', ') + ' and ' + DAYL[ds[ds.length - 1]];
    return days + ':<br>' + t(c.from) + ' - ' + t(c.to);
  }
  function status() {
    var on = ukOpen(), el = box.querySelector('.vchat__status');
    el.classList.toggle('is-off', !on);
    el.textContent = on ? 'AI assistant · a person can join' : 'Offline · AI assistant · we’ll reply by email';
  }

  // contact links open the chat instead of a form page
  d.addEventListener('click', function (e) {
    var a = e.target.closest('[data-chat], [data-chat-topic], a[href]'); if (!a || a.closest('.vchat')) return;
    if (a.hasAttribute('data-chat-topic')) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return;
      e.preventDefault(); closeMenu();
      var tp = a.getAttribute('data-chat-topic'), msg = a.getAttribute('data-chat-msg');
      if (msg) startIntent({ topic: tp, msg: msg }); else openTopic(tp);
      opener = a; return;
    }
    if (!a.hasAttribute('data-chat')) {
      var href = a.getAttribute('href') || '';
      var txt = (a.textContent || '').replace(/\s+/g, ' ').trim();
      var it = /(^|\/)contact\/?(#.*)?$/.test(href) && intentFor(txt);
      if (it) {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return;
        e.preventDefault(); closeMenu(); startIntent(it); opener = a; return;
      }
      if (!CONTACT_TEXT.test(txt) || /^(mailto|tel):/.test(href)) return;
      if (/^(contact us|get in touch|ask our team|let us know)$/i.test(txt) && !/(^|\/)contact\/?(#.*)?$/.test(href)) return;
    }
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return;
    e.preventDefault();
    closeMenu(); open();
    opener = a;
  });

  function openTopic(t) {
    open();
    if (st.step === 'ai') return pick(t);
    useChips(); push({ who: 'me', text: t });
    if (st.step === 'human') ai('Got it, I’ve added that for the team. They’ll reply here.');
  }
  function closeMenu() { var burger = d.querySelector('#menu.is-open') && d.querySelector('[aria-controls="menu"][aria-expanded="true"], .nav [aria-label="Close menu"]'); if (burger) burger.click(); }
  window.VTHChat = { open: open, close: close };
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', mount); else mount();
  if (/[?&]chat=1\b/.test(location.search)) setTimeout(open, 400);
})();
