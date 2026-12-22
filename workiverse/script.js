/* Workiverse home page prototypes: shared behaviour (chat, pop-ups, picker, lists). */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var LETTERS = function (s) { return String(s || '').replace(/[^A-Za-zÀ-ɏ]/g, '').length; };
  var I = function (p, f) { return '<svg viewBox="0 0 24 24" fill="' + (f ? 'currentColor' : 'none') + '" stroke="' + (f ? 'none' : 'currentColor') + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
  var ICON = {
    x: I('<path d="M6 6l12 12M18 6 6 18"/>'),
    chat: I('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/>'),
    send: I('<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>'),
    check: I('<path d="m5 12 5 5 9-10"/>'),
    arrow: I('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    spark: I('<path d="M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9zM19 14l.9 2.6 2.6.9-2.6.9L19 21l-.9-2.6-2.6-.9 2.6-.9z"/>', true),
    learn: I('<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/><path d="M22 9v6"/>'),
    book: I('<rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/><path d="m9 15 2 2 4-4"/>'),
    hr: I('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c2 .7 3.2 2.4 3.5 5.2"/>'),
    rota: I('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>'),
    care: I('<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9v11h14V9"/><path d="M12 17.5s-3.5-2-3.5-4.3A1.9 1.9 0 0 1 12 12a1.9 1.9 0 0 1 3.5 1.2c0 2.3-3.5 4.3-3.5 4.3z"/>'),
    ai: I('<path d="M12 3l1.6 4.6L18 9.2l-4.4 1.6L12 15.5l-1.6-4.7L6 9.2l4.4-1.6z"/><path d="M18.5 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>')
  };

  /* ---------------- content ---------------- */
  var MODULES = {
    learn: { t: 'Learn', s: 'Courses, AI tutor & certificates', p: 3, d: 'Build courses from your own policies with AI, give every learner a tutor that answers from your content, and assign ready-made sector courses with certificates.', f: ['AI course builder from PDFs, slides and videos', 'AI tutor that answers from your own content', 'Role-play practice for difficult conversations', 'Sector course library with certificates', 'Learning paths, deadlines and reminders', 'Training matrix with renewal dates'] },
    book: { t: 'Book', s: 'Trainers & live sessions', p: 0, d: 'Find checked trainers for live online or in-person sessions, book a whole team in a few clicks and have attendance and certificates saved for you.', f: ['Search trainers by topic, area and date', 'Checks shown on every trainer profile', 'Live online and in-person sessions', 'Group bookings for your whole team', 'Attendance and certificates saved automatically', 'One invoice for all your bookings'] },
    hr: { t: 'People & HR', s: 'Records, documents & HR help', p: 3, d: 'Keep staff records, contracts and policies in one place, track who has read what, run reviews and get quick answers to everyday HR questions.', f: ['Staff records and documents in one place', 'Policies to read and accept, with tracking', 'Goals, one-to-ones and reviews', 'Expenses and a payroll checklist', 'Recruitment and onboarding', 'Employment law hub and HR questions'] },
    rota: { t: 'Rota & time', s: 'Shifts, clock-in & leave', p: 2, d: 'Plan safe rotas, fill open shifts, let staff clock in on their phone and send timesheets to payroll without retyping anything.', f: ['Drag-and-drop rotas with cover alerts', 'Open shifts staff can pick up', 'Clock-in with a location check', 'Timesheets ready for payroll', 'Holiday, sickness and time off in lieu', 'Overtime tracking'] },
    care: { t: 'Care', s: 'Records for regulated care', p: 4, d: 'Daily logs, incidents, safeguarding, medicines and inspection reports for children’s homes and care services, all linked to the staff who wrote them.', f: ['Young people and resident records', 'Daily logs, incidents and sign-off', 'Safeguarding and missing-from-care logs', 'Medicines (MAR) records', 'Reg 44, Ofsted and Annex A reports', 'Home checks and maintenance'] },
    ai: { t: 'AI assistant', s: 'Across every module', p: 1, d: 'Ask questions in plain English and get answers from your own records, policies and courses. It drafts, you approve.', f: ['Ask questions in plain English', 'Turns policies into courses', 'Drafts rotas for you to approve', 'Turns voice notes into written records', 'Every change needs a person to approve it', 'Answers only from your own content'] }
  };
  var MKEYS = Object.keys(MODULES);

  /* feature explorer: [module, title, description] */
  var FEATURES = [
    ['learn', 'AI course builder', 'Upload a policy, slides or a video and get a draft course with lessons and a quiz.'],
    ['learn', 'AI tutor', 'Learners ask questions and get answers taken only from your own course content.'],
    ['learn', 'Role-play practice', 'Practise difficult conversations, such as a family complaint, with AI feedback.'],
    ['learn', 'Sector course library', 'Ready-made courses for care, early years and education, with certificates.'],
    ['learn', 'Learning paths', 'Group courses into inductions and refreshers with deadlines and reminders.'],
    ['learn', 'Training matrix', 'See who is in date, due soon or overdue, by home, team or role.'],
    ['book', 'Trainer search', 'Filter trainers by topic, area, date and live or in-person delivery.'],
    ['book', 'Trainer checks', 'Each trainer profile shows the checks completed before they can take bookings.'],
    ['book', 'Group bookings', 'Book one session for a whole team and invite staff straight from the rota.'],
    ['book', 'Saved certificates', 'Attendance and certificates go straight to each person’s training record.'],
    ['book', 'One invoice', 'All bookings across your homes on a single monthly invoice.'],
    ['hr', 'Staff records', 'Contracts, right to work, DBS and documents in one secure profile.'],
    ['hr', 'Read and accept', 'Send a policy to staff and see who has read and accepted it.'],
    ['hr', 'Goals and reviews', 'One-to-ones, supervisions, appraisals and goals with reminders.'],
    ['hr', 'Expenses', 'Staff snap a receipt, managers approve, finance exports.'],
    ['hr', 'Recruitment', 'Post roles, track applicants and turn a hire into a new starter in one click.'],
    ['hr', 'HR question hub', 'Plain-English guides on UK employment law and a way to ask an HR question.'],
    ['rota', 'Rota builder', 'Drag-and-drop shifts with alerts when cover or skills mix drops too low.'],
    ['rota', 'Open shifts', 'Post a gap and let qualified staff pick it up from their phone.'],
    ['rota', 'Clock-in', 'Staff clock in on their phone with a location check at the home.'],
    ['rota', 'Timesheets', 'Approved hours flow into a payroll-ready export.'],
    ['rota', 'Leave and TOIL', 'Holiday, sickness and time off in lieu tracked against the rota.'],
    ['care', 'Young people records', 'Profiles, plans, contacts and key documents for each young person.'],
    ['care', 'Daily logs', 'Quick daily notes from any device, with manager sign-off.'],
    ['care', 'Incidents', 'Record, review and sign off incidents, with follow-up actions.'],
    ['care', 'Safeguarding log', 'Concerns, referrals and missing-from-care episodes in one timeline.'],
    ['care', 'Medicines (MAR)', 'Medication records with prompts for missed or late doses.'],
    ['care', 'Inspection reports', 'Reg 44, Ofsted and Annex A information pulled from your records.'],
    ['ai', 'Ask anything', 'Ask “who is overdue on first aid?” and get an answer from your own data.'],
    ['ai', 'Voice to notes', 'Speak a daily log and get a tidy written note to check and save.'],
    ['ai', 'Rota drafts', 'AI suggests a rota that respects skills, hours and leave. You approve it.'],
    ['ai', 'Policy chat', 'Staff ask questions about your policies and get answers with the source shown.']
  ];
  var MLABEL = { learn: 'Learn', book: 'Book', hr: 'People & HR', rota: 'Rota & time', care: 'Care', ai: 'AI assistant' };

  /* course and session library: [title, format, sector, length, summary] */
  var COURSES = [
    ['Safeguarding children (Level 2)', 'Online course', 'Children’s homes', '2 hours', 'Recognising and reporting concerns, and what happens next.'],
    ['Medication awareness', 'Online course', 'Adult care', '90 minutes', 'Safe handling, recording and common errors to avoid.'],
    ['Fire safety awareness', 'Online course', 'All sectors', '45 minutes', 'Prevention, alarms, evacuation and your role in a fire.'],
    ['Infection prevention and control', 'Online course', 'Adult care', '1 hour', 'Hand hygiene, PPE and stopping infections spreading.'],
    ['Data protection (UK GDPR)', 'Online course', 'All sectors', '1 hour', 'Handling personal information safely at work.'],
    ['Equality, diversity and inclusion', 'Online course', 'All sectors', '1 hour', 'Fair treatment and respecting the people you support.'],
    ['Food hygiene (Level 2)', 'Online course', 'Early years', '2 hours', 'Safe food preparation, storage and allergens.'],
    ['Mental health awareness', 'Online course', 'Education', '90 minutes', 'Spotting early signs and starting supportive conversations.'],
    ['Lone working', 'Online course', 'Adult care', '45 minutes', 'Staying safe when working on your own.'],
    ['Positive behaviour support', 'Live session', 'Children’s homes', 'Half day', 'Understanding behaviour and planning proactive support.'],
    ['Trauma-informed practice', 'Live session', 'Fostering', 'Half day', 'How trauma affects children and how carers can respond.'],
    ['Report writing for care staff', 'Live session', 'Children’s homes', '3 hours', 'Clear, factual daily logs and incident reports.'],
    ['Supervision skills for managers', 'Live session', 'All sectors', 'Half day', 'Running supportive, well-recorded supervisions.'],
    ['Safer recruitment', 'Live session', 'Education', 'Full day', 'Recruiting safely and the checks you must complete.'],
    ['Preparing for inspection', 'Live session', 'Children’s homes', '3 hours', 'Getting your evidence and records ready for Ofsted.'],
    ['De-escalation skills', 'Live session', 'Education', '3 hours', 'Calming tense situations before they escalate.'],
    ['Paediatric first aid', 'In-person', 'Early years', '2 days', 'Practical first aid for babies and young children.'],
    ['Emergency first aid at work', 'In-person', 'All sectors', '1 day', 'Hands-on first aid for workplace emergencies.'],
    ['Moving and handling (practical)', 'In-person', 'Adult care', 'Half day', 'Safe techniques and equipment, practised in person.'],
    ['Physical intervention', 'In-person', 'Children’s homes', '2 days', 'Restrictive practice as a last resort, taught in person.'],
    ['Fire marshal', 'In-person', 'All sectors', 'Half day', 'Leading an evacuation and checking fire safety.'],
    ['Medication competency check', 'In-person', 'Adult care', '2 hours', 'Observed practice to sign off medication competence.'],
    ['Team induction day', 'In-person', 'Children’s homes', '1 day', 'A shared start for new staff across your homes.'],
    ['Epilepsy and rescue medication', 'In-person', 'Education', 'Half day', 'Recognising seizures and giving rescue medication.']
  ];

  /* AI assistant example answers */
  var AI = {
    safe: { q: 'Who hasn’t done safeguarding?', a: '<b>3 people are overdue on Safeguarding (Level 2)</b> across your homes: 2 night staff and 1 bank worker. 2 more are due within 30 days.', acts: ['Assign the course', 'Send a reminder'], src: 'From: Training matrix · Staff records' },
    rota: { q: 'Build a rota for next week', a: '<b>Draft rota ready:</b> 42 shifts with 2 gaps on Saturday night. I suggested staff with spare hours first and kept a driver and a first aider on every shift.', acts: ['Review draft', 'Post open shifts'], src: 'Nothing is published until a manager approves it.' },
    hol: { q: 'Can I refuse this holiday request?', a: '<b>Usually yes.</b> In the UK you can refuse leave by giving notice at least as long as the leave asked for. Your leave policy also says requests over Christmas need two months’ notice. You could offer another date.', acts: ['Suggest another date', 'Ask an HR adviser'], src: 'General guidance, not legal advice · From: Leave policy' },
    pdf: { q: 'Turn this policy PDF into a course', a: '<b>Course drafted from “Medication policy.pdf”:</b> 4 short lessons, a 10-question quiz and a sign-off step. Review it, then assign it to a team.', acts: ['Review course', 'Assign to a team'], src: 'Built only from the file you uploaded' }
  };

  /* sector variations for the hero dashboard and the sectors section */
  var SECTORS = {
    childrens: { n: 'Children’s homes', title: 'Today · your children’s home', care: 'Incident report to sign off', comp: 'Reg 44 visit due in 9 days' },
    adult: { n: 'Adult care', title: 'Today · your care service', care: 'Medicines (MAR) check due', comp: 'Moving and handling renewals: 2' },
    early: { n: 'Early years', title: 'Today · your nursery', care: 'Accident form to sign', comp: 'Paediatric first aid renewals: 2' },
    education: { n: 'Education', title: 'Today · your school', care: 'Safeguarding concern to review', comp: 'Annual safeguarding update: 5 due' },
    fostering: { n: 'Fostering', title: 'Today · your fostering service', care: 'Carer visit notes to approve', comp: 'Carer training hours: 3 behind' }
  };

  /* ---------------- modal ---------------- */
  var lastFocus = null;
  function modal(title, body, opts) {
    opts = opts || {};
    closeModal(true);
    lastFocus = document.activeElement;
    var ov = document.createElement('div');
    ov.className = 'wv-ov'; ov.id = 'wv-ov';
    ov.innerHTML = '<div class="wv-modal' + (opts.wide ? ' wide' : '') + '" role="dialog" aria-modal="true" aria-labelledby="wv-mt"><div class="wv-mh"><h3 id="wv-mt">' + title + '</h3><button type="button" class="wv-x" aria-label="Close">' + ICON.x + '</button></div><div class="wv-mb">' + body + '</div></div>';
    document.body.appendChild(ov);
    document.documentElement.classList.add('wv-lock');
    ov.addEventListener('mousedown', function (e) { if (e.target === ov) closeModal(); });
    $('.wv-x', ov).addEventListener('click', function () { closeModal(); });
    requestAnimationFrame(function () { ov.classList.add('on'); var f = $('input,textarea,select,button:not(.wv-x)', $('.wv-mb', ov)) || $('.wv-x', ov); try { f.focus({ preventScroll: true }); } catch (e) { } });
    return $('.wv-mb', ov);
  }
  function closeModal(quiet) {
    var ov = $('#wv-ov'); if (!ov) return;
    ov.remove(); document.documentElement.classList.remove('wv-lock');
    if (!quiet && lastFocus && lastFocus.focus) try { lastFocus.focus({ preventScroll: true }); } catch (e) { }
  }
  function toast(msg) {
    var t = $('.wv-toast') || document.body.appendChild(Object.assign(document.createElement('div'), { className: 'wv-toast', role: 'status' }));
    t.textContent = msg; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove('on'); }, 3400);
  }
  function fieldErr(form, msg, input) {
    var e = $('.wv-err', form); if (!e) { e = document.createElement('p'); e.className = 'wv-err'; e.setAttribute('role', 'alert'); form.appendChild(e); }
    e.textContent = msg; e.hidden = !msg;
    $$('[aria-invalid]', form).forEach(function (x) { x.setAttribute('aria-invalid', 'false'); });
    if (input) { input.setAttribute('aria-invalid', 'true'); try { input.focus(); } catch (er) { } }
    return false;
  }
  function wireClose(b) { var c = $('[data-close]', b); if (c) c.addEventListener('click', function () { closeModal(); }); }

  /* ---------------- UK office hours ---------------- */
  function ukNow() {
    try {
      var p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'short', hour: 'numeric', hour12: false }).formatToParts(new Date());
      var wd = p.filter(function (x) { return x.type === 'weekday'; })[0].value, hr = parseInt(p.filter(function (x) { return x.type === 'hour'; })[0].value, 10) % 24;
      return { open: ['Sat', 'Sun'].indexOf(wd) < 0 && hr >= 9 && hr < 17 };
    } catch (e) { return { open: false }; }
  }
  var HOURS = 'Monday to Friday, 9am to 5pm (UK time). Closed at weekends and on UK bank holidays.';
  function hoursLine() { return ukNow().open ? 'Our team is online now (Monday to Friday, 9am to 5pm).' : 'Our team is offline right now. We’re available Monday to Friday, 9am to 5pm (UK time), and we’ll reply then.'; }

  /* ---------------- live chat ---------------- */
  var URGENT = /locked out|can.?t (log|sign) ?in|cannot (log|sign) ?in|(system|platform|app|site|rota|records?)s?\s*(is |are )?(down|offline|not working|broken|crashed)|outage|data (breach|leak|loss)|breach|hack|safeguard|missing (child|young person|from care)|abuse|self.?harm|in danger|at risk|emergency|urgent|asap|right now|immediately/i;
  var DANGER = /in danger|immediate(ly)? (danger|risk)|at risk (now|right now|of harm)|missing (child|young person|from care)|being (hurt|harmed|abused)|emergency/i;
  var TOPICS = ['Book a demo', 'Learning & courses', 'Book a trainer', 'HR & rota', 'Care records', 'Technical support'];
  var chat = { open: false, step: 'topic', data: {}, urgent: false };
  function buildChat() {
    var l = document.createElement('button');
    l.type = 'button'; l.className = 'wv-launch'; l.setAttribute('aria-label', 'Open live chat'); l.innerHTML = ICON.chat + '<i class="dot"></i>';
    var p = document.createElement('section');
    p.className = 'wv-chat'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Live chat'); p.hidden = true;
    p.innerHTML = '<header><span class="av">' + ICON.spark + '</span><div><b>Workiverse team</b><small class="st"></small></div><button type="button" class="wv-x" aria-label="Close chat">' + ICON.x + '</button></header>' +
      '<div class="msgs" aria-live="polite"></div><div class="chips"></div>' +
      '<form class="cf"><label class="vh" for="wv-ci">Type your message</label><textarea id="wv-ci" rows="1" placeholder="Type your message…"></textarea><button type="submit" aria-label="Send">' + ICON.send + '</button></form>' +
      '<p class="foot">Prototype chat: messages are not sent or stored.</p>';
    document.body.appendChild(l); document.body.appendChild(p);
    chat.l = l; chat.p = p; chat.msgs = $('.msgs', p); chat.chips = $('.chips', p); chat.ta = $('textarea', p);
    l.addEventListener('click', function () { openChat(); });
    $('.wv-x', p).addEventListener('click', closeChat);
    $('form', p).addEventListener('submit', function (e) { e.preventDefault(); send(chat.ta.value); });
    chat.ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(chat.ta.value); } });
    chat.chips.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) send(b.textContent); });
  }
  function status() { var o = ukNow().open; $('.st', chat.p).innerHTML = '<i class="' + (o ? 'on' : 'off') + '"></i>' + (o ? 'Online now · team available' : 'Team offline · we reply next working day'); }
  function bubble(t, who, extra) {
    var d = document.createElement('div'); d.className = 'm ' + who + (extra ? ' ' + extra : '');
    d.innerHTML = t; chat.msgs.appendChild(d); chat.msgs.scrollTop = chat.msgs.scrollHeight;
  }
  function chips(list) { chat.chips.innerHTML = (list || []).map(function (c) { return '<button type="button">' + esc(c) + '</button>'; }).join(''); }
  function bot(t, list, extra) {
    chat.busy = true; chat.chips.innerHTML = '';
    var ty = document.createElement('div'); ty.className = 'm b typing'; ty.innerHTML = '<i></i><i></i><i></i>'; chat.msgs.appendChild(ty); chat.msgs.scrollTop = chat.msgs.scrollHeight;
    setTimeout(function () { ty.remove(); bubble(t, 'b', extra); chat.busy = false; chips(list); }, 600);
  }
  var DETAIL = {
    'Book a demo': 'Great. Which parts would you like to see (for example learning, rota, care records) and roughly how many staff do you have?',
    'Learning & courses': 'Happy to help. Are you looking to build your own courses, use ready-made sector courses, or both?',
    'Book a trainer': 'What training do you need (for example paediatric first aid), and would you prefer live online or in person?',
    'HR & rota': 'What would you like to sort out: staff records, rotas, clock-in, leave, or something else?',
    'Care records': 'What type of service do you run, and which records matter most (daily logs, incidents, medicines, inspection reports)?',
    'Technical support': 'Sorry to hear something isn’t right. What’s happening, and which part of Workiverse is it in?'
  };
  function ask() {
    var s = chat.step;
    if (s === 'topic') bot('What can we help you with today?', TOPICS);
    else if (s === 'detail') bot(DETAIL[chat.data.topic] || 'Thanks. In a sentence or two, what would you like help with?');
    else if (s === 'name') bot('Thanks. What’s your name?');
    else if (s === 'email') bot('And the best email address to reach you on?');
    else if (s === 'org') bot('Which organisation are you with? (Type “skip” if you’d rather not say.)', ['Skip']);
    else if (s === 'phone') bot('Would you like a call back? Leave a UK phone number, or type “skip”.', ['Skip']);
  }
  function send(text) {
    text = String(text || '').trim(); if (!text || chat.busy) return;
    bubble(esc(text), 'u'); chat.ta.value = '';
    var s = chat.step;
    if (s !== 'name' && s !== 'email' && s !== 'phone' && s !== 'org' && URGENT.test(text) && !chat.urgent) {
      chat.urgent = true;
      var danger = DANGER.test(text) || /safeguard|abuse|self.?harm/i.test(text);
      bot('<span class="flag">Priority</span> This sounds urgent, so I’ve flagged it for the team to see first. ' +
        (danger ? '<b>If anyone is in immediate danger, call 999 now.</b> For safeguarding concerns, also follow your own safeguarding procedure and contact your local authority’s safeguarding team. ' : '') +
        esc(hoursLine()) + ' I just need a few details so we can reach you.', null, 'pri');
      chat.data.detail = chat.data.detail || text; chat.data.topic = chat.data.topic || 'Urgent'; chat.step = 'name'; setTimeout(ask, 900); return;
    }
    if (s === 'topic') { chat.data.topic = text; chat.step = 'detail'; ask(); return; }
    if (s === 'detail') { chat.data.detail = text; chat.step = 'name'; ask(); return; }
    if (s === 'name') { if (LETTERS(text) < 2) return bot('Please type your name using letters (at least 2).'); chat.data.name = text; chat.step = 'email'; ask(); return; }
    if (s === 'email') { if (!EMAIL.test(text)) return bot('That email address doesn’t look right. Could you check it?'); chat.data.email = text; chat.step = 'org'; ask(); return; }
    if (s === 'org') { chat.data.org = /^skip$/i.test(text) ? '' : text; chat.step = 'phone'; ask(); return; }
    if (s === 'phone') {
      var d = text.replace(/\D/g, '');
      if (!/^skip$/i.test(text) && !(/^\+?[\d\s()-]+$/.test(text) && d.length >= 10 && d.length <= 13)) return bot('Please enter a UK phone number (10 to 13 digits), or type “skip”.');
      chat.data.phone = /^skip$/i.test(text) ? '' : text; chat.step = 'done';
      var first = chat.data.name.split(/\s+/)[0];
      bot('Thanks, ' + esc(first) + '. ' + (chat.urgent ? 'Your request is marked <b>priority</b>. ' : '') + 'Someone from the team will reply by email' + (chat.data.phone ? ' or phone' : '') + '. ' + esc(hoursLine()) + '<br><small>Prototype: nothing has been sent.</small>', ['Book a demo', 'Start again']);
      return;
    }
    if (s === 'done') {
      if (/start again/i.test(text)) { chat.step = 'topic'; chat.data = {}; chat.urgent = false; ask(); return; }
      if (/book a demo/i.test(text)) { closeChat(); demoModal(); return; }
      bot('Thanks, I’ve added that to your request.');
    }
  }
  function openChat(prefill) {
    if (!chat.p) return;
    closeModal(true);
    chat.open = true; chat.p.hidden = false; chat.l.classList.add('hide'); document.documentElement.classList.add('wv-chat-open');
    status();
    if (!chat.msgs.children.length) {
      bubble('Hi there 👋 I can answer quick questions, flag anything urgent and pass you to the Workiverse team.', 'b');
      bubble('<b>Team hours:</b> ' + esc(HOURS), 'b', 'hrs');
      if (prefill) { chat.step = 'topic'; send(prefill); } else chips(TOPICS);
    } else if (prefill && chat.step === 'topic') send(prefill);
    setTimeout(function () { try { chat.ta.focus({ preventScroll: true }); } catch (e) { } }, 40);
  }
  function closeChat() { if (!chat.p) return; chat.open = false; chat.p.hidden = true; chat.l.classList.remove('hide'); document.documentElement.classList.remove('wv-chat-open'); try { chat.l.focus({ preventScroll: true }); } catch (e) { } }

  /* ---------------- demo form (inline and pop-up) ---------------- */
  var ORG_TYPES = ['Children’s home', 'Adult care', 'Early years', 'School or college', 'Fostering agency', 'Training provider', 'Other'];
  var STAFF = ['1–25', '26–50', '51–150', '151–500', '500+'];
  function demoFields(mods, staff, orgType) {
    mods = mods || [];
    return '<div class="two"><label>Your name<input name="name" autocomplete="name"></label><label>Work email<input name="email" type="email" autocomplete="email"></label></div>' +
      '<div class="two"><label>Organisation type<select name="type"><option value="">Choose…</option>' + ORG_TYPES.map(function (o) { return '<option' + (o === orgType ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select></label>' +
      '<label>Number of staff<select name="staff"><option value="">Choose…</option>' + STAFF.map(function (o) { return '<option' + (o === staff ? ' selected' : '') + '>' + o + '</option>'; }).join('') + '</select></label></div>' +
      '<fieldset class="mods"><legend>What would you like to see?</legend><div>' + MKEYS.map(function (k) { return '<label><input type="checkbox" name="mod" value="' + k + '"' + (mods.indexOf(k) > -1 ? ' checked' : '') + '><span>' + esc(MODULES[k].t) + '</span></label>'; }).join('') + '</div></fieldset>';
  }
  function demoValidate(f, done) {
    f.noValidate = true;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var g = function (n) { return f.elements[n] ? f.elements[n].value.trim() : ''; };
      if (LETTERS(g('name')) < 2) return fieldErr(f, 'Please enter your name.', f.elements.name);
      if (!EMAIL.test(g('email'))) return fieldErr(f, 'Please enter a valid work email address.', f.elements.email);
      if (!g('type')) return fieldErr(f, 'Please choose your organisation type.', f.elements.type);
      if (!g('staff')) return fieldErr(f, 'Please choose roughly how many staff you have.', f.elements.staff);
      var mods = $$('input[name=mod]:checked', f).map(function (i) { return MODULES[i.value].t; });
      if (!mods.length) return fieldErr(f, 'Please tick at least one area you’d like to see.', $('input[name=mod]', f));
      fieldErr(f, '');
      done('<div class="wv-ok">' + ICON.check + '<h4>Thanks, ' + esc(g('name').split(/\s+/)[0]) + '. Your demo request is in.</h4><p>We’ll email you to arrange a demo of <b>' + esc(mods.join(', ')) + '</b> for a ' + esc(g('type').toLowerCase()) + ' with ' + esc(g('staff')) + ' staff. ' + esc(hoursLine()) + '</p><p class="wv-sm">Prototype: nothing has been sent or stored.</p><div class="wv-row"><button type="button" class="wv-btn ghost" data-chat>Ask a question now</button>' + (done.modal ? '<button type="button" class="wv-btn ghost" data-close>Close</button>' : '') + '</div></div>');
    });
  }
  function demoModal(mods, staff) {
    if (typeof mods === 'string') mods = mods ? [mods] : [];
    var b = modal('Book a demo', '<p class="wv-sub">A 30-minute walk-through, shaped around the parts you tick. ' + esc(HOURS.split('.')[0]) + '.</p><form class="wv-form" novalidate>' + demoFields(mods, staff) + '<button type="submit" class="wv-btn">Request my demo ' + ICON.arrow + '</button><p class="wv-sm">Prototype: nothing is sent or stored.</p></form>', { wide: true });
    var done = function (html) { b.innerHTML = html; wireClose(b); }; done.modal = true;
    demoValidate($('form', b), done);
  }
  function inlineDemo() {
    $$('form[data-demoform]').forEach(function (f) {
      f.classList.add('wv-form');
      f.innerHTML = demoFields([]) + '<button type="submit" class="wv-btn">Request my demo ' + ICON.arrow + '</button><p class="wv-sm">No obligation. Prototype: nothing is sent or stored.</p>';
      demoValidate(f, function (html) { var d = document.createElement('div'); d.className = 'wv-done'; d.innerHTML = html; f.replaceWith(d); });
    });
  }
  function fillDemo(mods, staff) {
    var f = $('form[data-demoform]');
    if (!f) { demoModal(mods, staff); return; }
    $$('input[name=mod]', f).forEach(function (i) { i.checked = mods.indexOf(i.value) > -1; });
    if (staff) f.elements.staff.value = staff;
    var y = f.getBoundingClientRect().top + window.scrollY - 110;
    window.scrollTo({ top: y, behavior: 'smooth' });
    f.classList.remove('pulse'); void f.offsetWidth; f.classList.add('pulse');
    setTimeout(function () { try { f.elements.name.focus({ preventScroll: true }); } catch (e) { } }, 650);
    toast('Your choices are added to the demo form.');
  }

  /* ---------------- other pop-ups ---------------- */
  function contactModal() {
    var o = ukNow().open;
    var b = modal('Contact Workiverse',
      '<p class="wv-hours"><i class="' + (o ? 'on' : 'off') + '"></i><b>' + (o ? 'We’re open now.' : 'We’re closed right now.') + '</b> ' + esc(HOURS) + '</p>' +
      '<div class="wv-opts">' +
      '<button type="button" data-o="chat"><b>Start live chat</b><span>Ask a question or flag something urgent.</span></button>' +
      '<button type="button" data-o="demo"><b>Book a demo</b><span>See the parts you need, in 30 minutes.</span></button>' +
      '<button type="button" data-o="call"><b>Request a call</b><span>Pick a time and we’ll call you.</span></button>' +
      '<button type="button" data-o="ticket"><b>Support ticket</b><span>For organisations already using Workiverse.</span></button></div>' +
      '<p class="wv-sm">If anyone is in immediate danger, call 999.</p>');
    b.addEventListener('click', function (e) { var x = e.target.closest('[data-o]'); if (!x) return; var v = x.dataset.o; if (v === 'chat') openChat(); else if (v === 'demo') demoModal(); else if (v === 'call') callModal(); else ticketModal(); });
  }
  function simpleForm(title, intro, fields, okTitle, okText) {
    var b = modal(title, '<p class="wv-sub">' + intro + '</p><form class="wv-form" novalidate>' + fields + '<button type="submit" class="wv-btn">Send ' + ICON.arrow + '</button><p class="wv-sm">Prototype: nothing is sent or stored.</p></form>');
    var f = $('form', b);
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = $$('[data-req]', f).filter(function (i) { var v = i.value.trim(); return !v || (i.name === 'name' && LETTERS(v) < 2) || (i.type === 'email' && !EMAIL.test(v)) || (i.type === 'tel' && v.replace(/\D/g, '').length < 10); })[0];
      if (bad) return fieldErr(f, bad.getAttribute('data-req'), bad);
      var n = (f.elements.name && f.elements.name.value.trim().split(/\s+/)[0]) || '';
      b.innerHTML = '<div class="wv-ok">' + ICON.check + '<h4>' + esc(okTitle + (n ? ', ' + n : '')) + '</h4><p>' + esc(okText) + '</p><button type="button" class="wv-btn ghost" data-close>Close</button></div>';
      wireClose(b);
    });
  }
  function callModal() {
    simpleForm('Request a call', 'Choose a time that suits you. Calls are made Monday to Friday, 9am to 5pm.',
      '<label>Your name<input name="name" autocomplete="name" data-req="Please enter your name."></label><label>Phone number<input name="tel" type="tel" autocomplete="tel" data-req="Please enter a phone number with at least 10 digits."></label><label>Best time<select name="time"><option>Morning (9am–12pm)</option><option>Afternoon (12pm–5pm)</option></select></label><label>What would you like to talk about?<textarea name="msg" rows="3"></textarea></label>',
      'Thanks', 'We’ll call you at your chosen time on the next working day.');
  }
  function ticketModal() {
    simpleForm('Raise a support ticket', 'For organisations already using Workiverse. Tell us what’s happening and how urgent it is.',
      '<label>Your name<input name="name" autocomplete="name" data-req="Please enter your name."></label><label>Work email<input name="email" type="email" autocomplete="email" data-req="Please enter a valid email address."></label><label>Priority<select name="p"><option>Normal</option><option>High: something is not working</option><option>Urgent: locked out or system down</option></select></label><label>Describe the issue<textarea name="msg" rows="3" data-req="Please describe the issue."></textarea></label>',
      'Ticket logged', 'Our support team will reply by email. Urgent tickets are seen first during office hours.');
  }
  var ROLES = { org: ['Organisation', 'Managers and admins: set up homes, teams and modules.'], staff: ['Staff', 'See your rota, training, documents and clock in.'], trainer: ['Trainer', 'Manage your profile, sessions and bookings.'], learner: ['Learner', 'Take courses and keep your certificates.'] };
  function authModal(mode, role) {
    var up = mode === 'up'; role = role || 'org';
    var b = modal(up ? 'Create your account' : 'Sign in to Workiverse',
      '<div class="wv-seg" role="tablist"><button type="button" role="tab" data-m="in" aria-selected="' + !up + '" class="' + (up ? '' : 'on') + '">Sign in</button><button type="button" role="tab" data-m="up" aria-selected="' + up + '" class="' + (up ? 'on' : '') + '">Create account</button></div>' +
      '<p class="wv-lbl">I am signing ' + (up ? 'up' : 'in') + ' as</p><div class="wv-roles">' + Object.keys(ROLES).map(function (k) { return '<button type="button" data-role="' + k + '" aria-pressed="' + (k === role) + '" class="' + (k === role ? 'on' : '') + '"><b>' + ROLES[k][0] + '</b><span>' + ROLES[k][1] + '</span></button>'; }).join('') + '</div>' +
      '<form class="wv-form" novalidate>' + (up ? '<label>Your name<input name="n" autocomplete="name"></label>' : '') +
      '<label>Email<input name="e" type="email" autocomplete="email"></label><label>Password<input name="p" type="password" autocomplete="' + (up ? 'new-password' : 'current-password') + '"></label>' +
      '<button type="submit" class="wv-btn">' + (up ? 'Create account' : 'Sign in') + ' ' + ICON.arrow + '</button></form>', { wide: true });
    b.addEventListener('click', function (e) {
      var t = e.target.closest('[data-m]'); if (t) { authModal(t.dataset.m, role); return; }
      var r = e.target.closest('[data-role]'); if (r) { role = r.dataset.role; $$('[data-role]', b).forEach(function (x) { x.classList.toggle('on', x === r); x.setAttribute('aria-pressed', x === r); }); }
    });
    var f = $('form', b);
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var g = function (n) { return f.elements[n] ? f.elements[n].value.trim() : ''; };
      if (up && LETTERS(g('n')) < 2) return fieldErr(f, 'Please enter your name.', f.elements.n);
      if (!EMAIL.test(g('e'))) return fieldErr(f, 'Please enter a valid email address.', f.elements.e);
      if (g('p').length < 8) return fieldErr(f, 'Your password needs at least 8 characters.', f.elements.p);
      b.innerHTML = '<div class="wv-ok">' + ICON.check + '<h4>This is a design prototype</h4><p>The ' + esc(ROLES[role][0].toLowerCase()) + ' area isn’t switched on yet, so nothing was saved.</p><div class="wv-row"><button type="button" class="wv-btn" data-demo>Book a demo</button><button type="button" class="wv-btn ghost" data-close>Close</button></div></div>';
      wireClose(b);
    });
  }
  function moduleModal(k) {
    var m = MODULES[k]; if (!m) return;
    var b = modal(m.t, '<div class="wv-mod m-' + k + '"><span class="ic">' + ICON[k] + '</span><div><b>' + esc(m.s) + '</b><p>' + esc(m.d) + '</p></div></div><ul class="wv-ticks">' + m.f.map(function (x) { return '<li>' + ICON.check + esc(x) + '</li>'; }).join('') + '</ul>' +
      '<div class="wv-row"><button type="button" class="wv-btn" data-d>Book a demo of ' + esc(m.t) + ' ' + ICON.arrow + '</button><button type="button" class="wv-btn ghost" data-c>Ask a question</button></div>', { wide: true });
    b.addEventListener('click', function (e) {
      if (e.target.closest('[data-d]')) demoModal([k]);
      if (e.target.closest('[data-c]')) openChat(k === 'book' ? 'Book a trainer' : k === 'learn' ? 'Learning & courses' : k === 'care' ? 'Care records' : (k === 'hr' || k === 'rota') ? 'HR & rota' : 'Book a demo');
    });
  }
  function courseModal(i) {
    var c = COURSES[i]; if (!c) return;
    var mod = c[1] === 'Online course' ? 'learn' : 'book';
    var b = modal(esc(c[0]), '<p class="wv-tag">Example ' + esc(c[1].toLowerCase()) + '</p><p>' + esc(c[4]) + '</p><dl class="wv-dl"><div><dt>Format</dt><dd>' + esc(c[1]) + '</dd></div><div><dt>Suited to</dt><dd>' + esc(c[2]) + '</dd></div><div><dt>Length</dt><dd>' + esc(c[3]) + '</dd></div><div><dt>After it’s done</dt><dd>Certificate saved to the staff record, with a renewal reminder.</dd></div></dl>' +
      '<p class="wv-sm">Example listing to show how the library works. Final course list, prices and trainers are confirmed in your demo.</p>' +
      '<div class="wv-row"><button type="button" class="wv-btn" data-d>See this in a demo ' + ICON.arrow + '</button><button type="button" class="wv-btn ghost" data-c>Ask about this</button></div>');
    b.addEventListener('click', function (e) {
      if (e.target.closest('[data-d]')) demoModal([mod]);
      if (e.target.closest('[data-c]')) openChat(c[1] === 'Online course' ? 'Learning & courses' : 'Book a trainer');
    });
  }

  /* ---------------- paginated list with tabs ---------------- */
  function pager(host, opts) {
    var st = { tab: opts.tabs[0], page: 1 };
    var tabs = document.createElement('div'); tabs.className = 'wv-tabs'; tabs.setAttribute('role', 'tablist'); tabs.setAttribute('aria-label', opts.label);
    var list = $(opts.list, host);
    var pg = document.createElement('div'); pg.className = 'wv-pg'; pg.innerHTML = '<p class="show" aria-live="polite"></p><nav aria-label="' + esc(opts.label) + ' pages"></nav>';
    ($('[data-tabs]', host) || host).appendChild(tabs); list.parentNode.insertBefore(pg, list.nextSibling);
    function per() { return typeof opts.per === 'function' ? opts.per() : opts.per; }
    function draw(scroll) {
      var f = opts.items.filter(function (it) { return st.tab === opts.tabs[0] || opts.group(it) === st.tab; });
      var n = per(), pages = Math.max(1, Math.ceil(f.length / n)); if (st.page > pages) st.page = pages;
      var a = (st.page - 1) * n, b = Math.min(f.length, a + n);
      tabs.innerHTML = opts.tabs.map(function (t) { var c = t === opts.tabs[0] ? opts.items.length : opts.items.filter(function (it) { return opts.group(it) === t; }).length; return '<button type="button" role="tab" aria-selected="' + (t === st.tab) + '" class="' + (t === st.tab ? 'on' : '') + '" data-t="' + esc(t) + '">' + esc(t) + ' <span>' + c + '</span></button>'; }).join('');
      list.innerHTML = f.slice(a, b).map(opts.render).join('');
      $('.show', pg).textContent = 'Showing ' + (f.length ? a + 1 : 0) + '–' + b + ' of ' + f.length;
      var h = '<button type="button" data-p="' + (st.page - 1) + '"' + (st.page === 1 ? ' disabled' : '') + ' aria-label="Previous page">Prev</button>';
      for (var i = 1; i <= pages; i++) h += '<button type="button" data-p="' + i + '"' + (i === st.page ? ' class="on" aria-current="page"' : '') + ' aria-label="Page ' + i + '">' + i + '</button>';
      h += '<button type="button" data-p="' + (st.page + 1) + '"' + (st.page === pages ? ' disabled' : '') + ' aria-label="Next page">Next</button>';
      $('nav', pg).innerHTML = h;
      if (scroll) { var y = host.getBoundingClientRect().top + window.scrollY - 90; if (window.scrollY > y) window.scrollTo({ top: y, behavior: 'smooth' }); }
    }
    tabs.addEventListener('click', function (e) { var b = e.target.closest('[data-t]'); if (b) { st.tab = b.dataset.t; st.page = 1; draw(); } });
    pg.addEventListener('click', function (e) { var b = e.target.closest('[data-p]'); if (b && !b.disabled) { st.page = +b.dataset.p; draw(true); } });
    var lastPer = per(); window.addEventListener('resize', function () { if (per() !== lastPer) { lastPer = per(); draw(); } });
    draw();
    return { draw: draw, st: st, setTab: function (t) { st.tab = t; st.page = 1; draw(); } };
  }
  var phonePer = function (d, m) { return function () { return window.innerWidth < 700 ? m : d; }; };
  function buildFeatures() {
    var host = $('[data-features]'); if (!host) return;
    var p = pager(host, {
      label: 'Features', list: '.feat-list', tabs: ['All features', 'Learn', 'Book', 'People & HR', 'Rota & time', 'Care', 'AI assistant'], per: phonePer(6, 4),
      items: FEATURES, group: function (f) { return MLABEL[f[0]]; },
      render: function (f) { return '<article class="feat m-' + f[0] + '"><span class="ic">' + ICON[f[0]] + '</span><span class="grp">' + esc(MLABEL[f[0]]) + '</span><h3>' + esc(f[1]) + '</h3><p>' + esc(f[2]) + '</p><button type="button" class="lnk" data-module="' + f[0] + '">More about ' + esc(MLABEL[f[0]]) + ' ' + ICON.arrow + '</button></article>'; }
    });
    host.wvPager = p;
  }
  function buildLibrary() {
    var host = $('[data-library]'); if (!host) return;
    pager(host, {
      label: 'Course and session library', list: '.lib-list', tabs: ['All', 'Online courses', 'Live sessions', 'In-person'], per: phonePer(6, 3),
      items: COURSES.map(function (c, i) { return i; }), group: function (i) { return { 'Online course': 'Online courses', 'Live session': 'Live sessions', 'In-person': 'In-person' }[COURSES[i][1]]; },
      render: function (i) { var c = COURSES[i], k = c[1] === 'Online course' ? 'on' : c[1] === 'Live session' ? 'live' : 'ip'; return '<article class="crs f-' + k + '"><div class="crs-top"><span class="fmt">' + esc(c[1]) + '</span><span class="ex">Example</span></div><h3>' + esc(c[0]) + '</h3><p>' + esc(c[4]) + '</p><ul><li>' + esc(c[2]) + '</li><li>' + esc(c[3]) + '</li></ul><button type="button" class="lnk" data-course="' + i + '">View details ' + ICON.arrow + '</button></article>'; }
    });
  }

  /* ---------------- module picker ---------------- */
  function picker() {
    $$('[data-picker]').forEach(function (w) {
      var sel = ['learn', 'rota'];
      var tiles = $$('[data-pm]', w), staff = $('[data-staff]', w), sum = $('[data-psum]', w), price = $('[data-pprice]', w), go = $('[data-pgo]', w);
      function draw() {
        tiles.forEach(function (t) { var on = sel.indexOf(t.dataset.pm) > -1; t.classList.toggle('on', on); t.setAttribute('aria-pressed', on); });
        $$('[data-orb]').forEach(function (o) { o.classList.toggle('lit', sel.indexOf(o.dataset.orb) > -1); });
        if (sum) sum.innerHTML = sel.length ? sel.map(function (k) { return '<span class="m-' + k + '">' + esc(MODULES[k].t) + '</span>'; }).join('') : '<em>Tick at least one module</em>';
        var pp = sel.reduce(function (a, k) { return a + MODULES[k].p; }, 0);
        if (price) price.innerHTML = sel.length ? '£' + pp + '<small> per staff member a month</small>' + (sel.indexOf('book') > -1 ? '<small class="pp">+ trainer sessions paid per booking</small>' : '') : '£0';
        if (go) go.disabled = !sel.length;
        var c = $('[data-pcount]', w); if (c) c.textContent = sel.length + (sel.length === 1 ? ' module' : ' modules');
      }
      tiles.forEach(function (t) { t.addEventListener('click', function () { var k = t.dataset.pm, i = sel.indexOf(k); if (i > -1) sel.splice(i, 1); else sel.push(k); sel.sort(function (a, b) { return MKEYS.indexOf(a) - MKEYS.indexOf(b); }); draw(); }); });
      if (go) go.addEventListener('click', function () { if (!sel.length) return; fillDemo(sel.slice(), staff ? staff.value : ''); });
      draw();
    });
  }

  /* ---------------- AI prompt examples ---------------- */
  function aiDemo() {
    $$('[data-ai]').forEach(function (w) {
      var out = $('[data-aiout]', w), bs = $$('[data-q]', w), t;
      function show(k) {
        var a = AI[k]; if (!a) return;
        bs.forEach(function (b) { b.classList.toggle('on', b.dataset.q === k); b.setAttribute('aria-pressed', b.dataset.q === k); });
        clearTimeout(t);
        out.innerHTML = '<div class="aq"><span>You</span>' + esc(a.q) + '</div><div class="aa typing"><i></i><i></i><i></i></div>';
        t = setTimeout(function () {
          out.innerHTML = '<div class="aq"><span>You</span>' + esc(a.q) + '</div><div class="aa"><span class="who">' + ICON.spark + 'Workiverse AI</span><p>' + a.a + '</p><div class="acts">' + a.acts.map(function (x) { return '<button type="button" data-aiact>' + esc(x) + '</button>'; }).join('') + '</div><small>' + esc(a.src) + '</small></div>';
        }, 700);
      }
      bs.forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.q); }); });
      w.addEventListener('click', function (e) { if (e.target.closest('[data-aiact]')) toast('Example only: in Workiverse this opens a step for a manager to check and approve.'); });
      var f = $('form', w);
      if (f) f.addEventListener('submit', function (e) {
        e.preventDefault(); var v = $('input', f).value.trim();
        if (v.length < 3) { toast('Type a question, or pick one of the examples.'); return; }
        var low = v.toLowerCase();
        var k = /rota|shift|cover/.test(low) ? 'rota' : /holiday|leave|refuse/.test(low) ? 'hol' : /pdf|policy|course/.test(low) ? 'pdf' : /safeguard|training|overdue|who/.test(low) ? 'safe' : null;
        $('input', f).value = '';
        if (k) { show(k); return; }
        out.innerHTML = '<div class="aq"><span>You</span>' + esc(v) + '</div><div class="aa"><span class="who">' + ICON.spark + 'Workiverse AI</span><p>In the real product I’d answer this from your own records and policies. In this prototype, try one of the example questions, or ask our team.</p><div class="acts"><button type="button" data-chat>Ask the team</button></div><small>Example content</small></div>';
      });
      var first = bs[0]; if (first) { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { show(first.dataset.q); io.disconnect(); } }, { threshold: .3 }); io.observe(w); }
    });
  }

  /* hero dashboard sector chips */
  function sectorChips() {
    $$('[data-hsector]').forEach(function (b) {
      b.addEventListener('click', function () {
        var s = SECTORS[b.dataset.hsector]; if (!s) return;
        $$('[data-hsector]').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
        $$('[data-d]').forEach(function (d) { d.textContent = s[d.dataset.d]; });
        var dash = $('.dash'); if (dash) { dash.classList.remove('flash'); void dash.offsetWidth; dash.classList.add('flash'); }
      });
    });
  }
  /* sector tabs and links into them */
  function goSector(k) {
    var w = $('#sectors'); if (!w) return;
    var b = $('[data-pt="' + k + '"]', w); if (b) b.click();
    window.scrollTo({ top: w.getBoundingClientRect().top + window.scrollY - 70, behavior: 'smooth' });
  }

  /* ---------------- misc UI ---------------- */
  function closeMenu() { var m = $('#menu'), bg = $('.burger'); if (m) m.classList.remove('open'); document.documentElement.classList.remove('wv-menu'); if (bg) bg.setAttribute('aria-expanded', 'false'); $$('.has-dd.open').forEach(function (x) { x.classList.remove('open'); $('button', x).setAttribute('aria-expanded', 'false'); }); }
  function nav() {
    var menu = $('#menu'), burger = $('.burger');
    if (burger && menu) burger.addEventListener('click', function () { var o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o); document.documentElement.classList.toggle('wv-menu', o); });
    $$('.has-dd > button').forEach(function (b) {
      b.setAttribute('aria-expanded', 'false');
      b.addEventListener('click', function (e) { e.stopPropagation(); var li = b.parentNode, o = !li.classList.contains('open'); $$('.has-dd.open').forEach(function (x) { x.classList.remove('open'); $('button', x).setAttribute('aria-expanded', 'false'); }); if (o) { li.classList.add('open'); b.setAttribute('aria-expanded', 'true'); } });
    });
    document.addEventListener('click', function (e) { if (!e.target.closest('.has-dd')) $$('.has-dd.open').forEach(function (x) { x.classList.remove('open'); $('button', x).setAttribute('aria-expanded', 'false'); }); });
    if (menu) $$('a[href^="#"]', menu).forEach(function (a) { a.addEventListener('click', closeMenu); });
    var hd = $('header.site'); if (hd) { var on = function () { hd.classList.toggle('scrolled', window.scrollY > 10); }; window.addEventListener('scroll', on, { passive: true }); on(); }
    window.addEventListener('resize', function () { if (window.innerWidth > 1080) closeMenu(); });
  }
  function faqs() {
    $$('.faq-q').forEach(function (b) {
      b.setAttribute('aria-expanded', 'false');
      b.addEventListener('click', function () { var it = b.parentNode, a = $('.faq-a', it), o = it.classList.toggle('open'); b.setAttribute('aria-expanded', o); a.style.maxHeight = o ? a.scrollHeight + 'px' : 0; });
    });
  }
  function newsletter() {
    $$('form.news').forEach(function (f) {
      f.noValidate = true;
      var m = document.createElement('p'); m.className = 'nmsg'; m.setAttribute('role', 'status'); f.appendChild(m);
      f.addEventListener('submit', function (e) {
        e.preventDefault(); var i = $('input', f), v = i.value.trim();
        if (!EMAIL.test(v)) { m.textContent = 'Please enter a valid email address.'; m.className = 'nmsg err'; i.setAttribute('aria-invalid', 'true'); i.focus(); return; }
        i.setAttribute('aria-invalid', 'false'); i.value = ''; m.textContent = 'Thanks for subscribing. (Prototype: nothing is stored.)'; m.className = 'nmsg ok';
      });
    });
  }
  function steps() {
    $$('[data-journey]').forEach(function (j) {
      var bs = $$('[data-js]', j), panes = $$('[data-jp]', j), i = 0, timer, user = false;
      function set(n, byUser) { i = n; if (byUser) user = true; bs.forEach(function (b, k) { b.classList.toggle('on', k === n); b.classList.toggle('done', k < n); b.setAttribute('aria-selected', k === n); }); panes.forEach(function (p, k) { p.hidden = k !== n; }); clearTimeout(timer); if (!user) timer = setTimeout(function () { set((i + 1) % bs.length); }, 4200); }
      bs.forEach(function (b, k) { b.addEventListener('click', function () { set(k, true); }); });
      var nx = $('[data-jnext]', j); if (nx) nx.addEventListener('click', function () { set((i + 1) % bs.length, true); });
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { set(0); io.disconnect(); } }, { threshold: .35 }); io.observe(j);
    });
  }
  function tabsets() {
    $$('[data-ptabs]').forEach(function (w) {
      var bs = $$('[data-pt]', w), ps = $$('[data-pp]', w);
      bs.forEach(function (b) { b.addEventListener('click', function () { bs.forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); }); ps.forEach(function (p) { p.hidden = p.dataset.pp !== b.dataset.pt; }); }); });
    });
  }
  function reveal() {
    var els = $$('.rv'); if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .06 });
    els.forEach(function (e, i) { e.style.transitionDelay = (i % 4) * 60 + 'ms'; io.observe(e); });
  }
  function mbar() {
    var bar = $('.mbar'); if (!bar) return;
    var end = $('#demo');
    function run() {
      var past = window.scrollY > 520, nearEnd = end && end.getBoundingClientRect().top < window.innerHeight;
      document.documentElement.classList.toggle('mbar-on', past && !nearEnd);
    }
    window.addEventListener('scroll', run, { passive: true }); window.addEventListener('resize', run); run();
  }
  /* keep the chat button off text, buttons and arrows */
  function launcherGuard() {
    var l = chat.l, tick = false;
    function hits(r) {
      var pts = [[r.left + 4, r.top + 4], [r.right - 4, r.top + 4], [r.left + 4, r.bottom - 4], [r.right - 4, r.bottom - 4], [(r.left + r.right) / 2, (r.top + r.bottom) / 2], [r.left + 4, (r.top + r.bottom) / 2], [r.right - 4, (r.top + r.bottom) / 2], [(r.left + r.right) / 2, r.top + 4], [(r.left + r.right) / 2, r.bottom - 4]], seen = [];
      l.style.visibility = 'hidden';
      pts.forEach(function (p) { (document.elementsFromPoint(p[0], p[1]) || []).forEach(function (e) { if (seen.indexOf(e) < 0) seen.push(e); }); });
      l.style.visibility = '';
      for (var i = 0; i < seen.length; i++) {
        var e = seen[i];
        if (e === document.body || e === document.documentElement || e.closest('.wv-chat,.wv-launch')) continue;
        if (e.matches('button,a,input,textarea,select,label')) { var bb = e.getBoundingClientRect(); if (bb.right > r.left - 6 && bb.left < r.right + 6 && bb.bottom > r.top - 6 && bb.top < r.bottom + 6) return true; }
        var w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), n, c = 0;
        while ((n = w.nextNode()) && c++ < 60) {
          if (!n.nodeValue.trim()) continue;
          var rg = document.createRange(); rg.selectNodeContents(n); var rs = rg.getClientRects();
          for (var k = 0; k < rs.length; k++) { var q = rs[k]; if (q.right > r.left - 6 && q.left < r.right + 6 && q.bottom > r.top - 6 && q.top < r.bottom + 6) return true; }
        }
      }
      return false;
    }
    function run() { tick = false; if (chat.open) return; var r = l.getBoundingClientRect(); if (r.width) l.classList.toggle('dim', hits(r)); }
    ['scroll', 'resize'].forEach(function (ev) { window.addEventListener(ev, function () { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true }); });
    document.addEventListener('click', function () { setTimeout(run, 80); });
    setTimeout(run, 800);
  }
  function openNow() { $$('[data-open]').forEach(function (e) { var o = ukNow().open; e.innerHTML = '<i class="' + (o ? 'on' : 'off') + '"></i>' + (o ? 'Team online now' : 'Office hours Mon–Fri 9–5'); e.classList.add('wv-open'); }); }


  /* ---------------- learning demos (course builder, role-play, admin assistant, translation) ---------------- */
  var CB = {
    safe: ['Safeguarding essentials', ['Recognising the signs', 'Reporting a concern', 'Keeping good records', 'Your role and the law'], 12, 25],
    onb: ['Welcome to the team', ['Who we are', 'Your first week', 'Policies you need to know', 'Tools and systems'], 10, 30],
    comp: ['Handling complaints well', ['Listen first', 'Calm the conversation', 'Agree next steps', 'Follow up in writing'], 8, 20],
    fire: ['Fire safety at work', ['Preventing fires', 'Raising the alarm', 'Safe evacuation', 'Using extinguishers'], 10, 20],
    file: ['Medication administration', ['Safe storage', 'Giving medicines', 'MAR records', 'Errors and reporting'], 14, 35]
  };
  function courseBuilder() {
    $$('[data-cb]').forEach(function (w) {
      var out = $('[data-cbout]', w), t;
      function show(k, label) {
        var c = CB[k]; if (!c || !out) return;
        $$('[data-cbt]', w).forEach(function (b) { b.classList.toggle('on', b.dataset.cbt === k); b.setAttribute('aria-pressed', b.dataset.cbt === k); });
        out.innerHTML = '<div class="cb-busy"><i></i><i></i><i></i><span>' + esc(label) + '</span></div>';
        clearTimeout(t);
        t = setTimeout(function () {
          out.innerHTML = '<div class="cb-res"><p class="cb-h"><b>' + esc(c[0]) + '</b><span class="ex">Example</span></p>' +
            '<p class="cb-m">' + c[1].length + ' modules · ' + c[2] + ' quiz questions · about ' + c[3] + ' minutes</p>' +
            '<ol class="cb-l">' + c[1].map(function (m, i) { return '<li><i>' + (i + 1) + '</i>' + esc(m) + '<small>' + (3 + (i % 2)) + ' pages</small></li>'; }).join('') + '</ol>' +
            '<p class="cb-x"><span>' + ICON.check + 'AI tutor ready</span><span>' + ICON.check + 'Key takeaways added</span><span>' + ICON.check + 'Ready to translate</span></p>' +
            '<div class="cb-a"><button type="button" class="wv-btn sm" data-demo="learn">Edit this course</button><small>You review and edit before anything is published.</small></div></div>';
        }, 900);
      }
      w.addEventListener('click', function (e) {
        var b = e.target.closest('[data-cbt]'); if (!b) return;
        show(b.dataset.cbt, b.dataset.cbt === 'file' ? 'Reading Medication policy.pdf…' : 'Writing your outline, pages and quiz…');
      });
      var first = $('[data-cbt]', w); if (first) show(first.dataset.cbt, 'Writing your outline, pages and quiz…');
    });
  }
  var RP = {
    comp: ['A relative is unhappy their mum missed lunch', 'I’ve come in and Mum hasn’t eaten. Nobody told me anything!', 'I’m sorry, that must be worrying. Let me check her notes and find out what happened, then I’ll come straight back to you.', 82, ['You said sorry early', 'You promised a clear next step'], 'Give a time for when you’ll come back']
    , talk: ['A team member is often late for handover', 'Sorry I’m late again, the bus was a nightmare.', 'Thanks for telling me. Handover matters for safety, so can we look at what would help you get here on time?', 76, ['You stayed calm and kind', 'You explained why it matters'], 'Agree a clear plan and a date to check in']
    , call: ['A parent asks why their child was upset', 'She came home crying today. What happened?', 'I understand. She was upset after a disagreement at lunch. We talked it through and she settled. Shall I tell you what we did?', 88, ['You were open and honest', 'You offered more detail'], 'Ask how she seems at home now']
  };
  function rolePlay() {
    $$('[data-rp]').forEach(function (w) {
      var out = $('[data-rpout]', w);
      function show(k) {
        var r = RP[k]; if (!r || !out) return;
        $$('[data-rps]', w).forEach(function (b) { b.classList.toggle('on', b.dataset.rps === k); b.setAttribute('aria-pressed', b.dataset.rps === k); });
        out.innerHTML = '<p class="rp-s">Scenario: ' + esc(r[0]) + '</p><div class="rp-c"><p class="rp-b">' + esc(r[1]) + '</p><p class="rp-u">' + esc(r[2]) + '</p></div>' +
          '<div class="rp-f"><div class="rp-sc" style="--s:' + r[3] + '"><b>' + r[3] + '</b><small>/100</small></div><div><p><b>What went well</b></p><ul>' + r[4].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><p><b>Try next time:</b> ' + esc(r[5]) + '</p></div></div><p class="rp-n">Example feedback. Practise by chat or voice.</p>';
      }
      w.addEventListener('click', function (e) { var b = e.target.closest('[data-rps]'); if (b) show(b.dataset.rps); });
      var f = $('[data-rps]', w); if (f) show(f.dataset.rps);
    });
  }
  var ADM = {
    enrol: ['Enrol all new starters in Induction and remind them on Friday', ['Find 7 people who started in the last 30 days', 'Enrol them in the Induction programme', 'Send a reminder on Friday at 9am']],
    report: ['Show completion rate by team this quarter', ['Build a bar chart of completion by team', 'Use courses due between 1 October and 31 December', 'Add it to your dashboard']],
    cert: ['Who has a first aid certificate expiring next month?', ['Find 4 people with certificates expiring in January', 'List them with their manager', 'Offer to book a refresher session']]
  };
  function adminAsk() {
    $$('[data-adm]').forEach(function (w) {
      var out = $('[data-admout]', w);
      function show(k) {
        var a = ADM[k]; if (!a || !out) return;
        $$('[data-admq]', w).forEach(function (b) { b.classList.toggle('on', b.dataset.admq === k); b.setAttribute('aria-pressed', b.dataset.admq === k); });
        out.innerHTML = '<p class="ad-q">' + esc(a[0]) + '</p><p class="ad-t">Preview of what will happen <span class="ex">Example</span></p><ol class="ad-l">' + a[1].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol><div class="ad-a"><button type="button" class="wv-btn sm" data-admok>Approve</button><button type="button" class="wv-btn ghost sm" data-admq="' + k + '">Change request</button></div>';
      }
      w.addEventListener('click', function (e) {
        if (e.target.closest('[data-admok]')) { toast('Prototype: nothing was changed. In Workiverse, this runs only after you approve.'); return; }
        var b = e.target.closest('[data-admq]'); if (b) show(b.dataset.admq);
      });
      var f = $('[data-admq]', w); if (f) show(f.dataset.admq);
    });
  }
  var TR = {
    en: ['English', 'Wash your hands before and after giving any medicine, and check the name on the chart every time.'],
    pl: ['Polski', 'Umyj ręce przed i po podaniu każdego leku i za każdym razem sprawdź imię i nazwisko w karcie.'],
    ro: ['Română', 'Spălați-vă pe mâini înainte și după administrarea oricărui medicament și verificați de fiecare dată numele din fișă.'],
    es: ['Español', 'Lávate las manos antes y después de dar cualquier medicamento y comprueba el nombre en la ficha cada vez.'],
    cy: ['Cymraeg', 'Golchwch eich dwylo cyn ac ar ôl rhoi unrhyw feddyginiaeth, a gwiriwch yr enw ar y siart bob tro.']
  };
  function translate() {
    $$('[data-tr]').forEach(function (w) {
      var out = $('[data-trout]', w);
      w.addEventListener('click', function (e) {
        var b = e.target.closest('[data-lang]'); if (!b || !out) return; var l = TR[b.dataset.lang];
        $$('[data-lang]', w).forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
        out.innerHTML = '<small>' + esc(l[0]) + (b.dataset.lang === 'en' ? ' · original' : ' · AI translation, ready to review') + '</small><p>' + esc(l[1]) + '</p>';
      });
      var f = $('[data-lang]', w); if (f) f.click();
    });
  }

  /* ---------------- one click handler for data-actions ---------------- */
  function actions() {
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-chat],[data-contact],[data-auth],[data-demo],[data-module],[data-course],[data-call],[data-ticket],[data-sector]');
      if (!t) return;
      e.preventDefault();
      if (t.hasAttribute('data-chat')) openChat(t.getAttribute('data-chat') || undefined);
      else if (t.hasAttribute('data-contact')) contactModal();
      else if (t.hasAttribute('data-auth')) authModal(t.getAttribute('data-auth'), t.getAttribute('data-role'));
      else if (t.hasAttribute('data-demo')) demoModal(t.getAttribute('data-demo') || []);
      else if (t.hasAttribute('data-module')) moduleModal(t.getAttribute('data-module'));
      else if (t.hasAttribute('data-course')) courseModal(+t.getAttribute('data-course'));
      else if (t.hasAttribute('data-call')) callModal();
      else if (t.hasAttribute('data-ticket')) ticketModal();
      else if (t.hasAttribute('data-sector')) goSector(t.getAttribute('data-sector'));
      closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if ($('#wv-ov')) closeModal(); else if (chat.open) closeChat(); else closeMenu();
    });
  }

  function init() {
    buildChat(); nav(); actions(); buildFeatures(); buildLibrary(); picker(); aiDemo(); sectorChips(); inlineDemo();
    courseBuilder(); rolePlay(); adminAsk(); translate();
    faqs(); newsletter(); steps(); tabsets(); reveal(); mbar(); openNow();
    launcherGuard();
    window.WV = { openChat: openChat, modal: modal, closeModal: closeModal, demoModal: demoModal, chat: chat };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
