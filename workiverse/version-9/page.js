/* Workiverse version 9. Prototype: nothing typed here is sent or saved. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var I = function (n) { return '<svg class="i" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /* ---------- content ---------- */
  var SECTORS = [
    { k: 'adult-care', c: '#EE4D9C', t: 'Adult Care', i: 'hand-heart', p: '50% 0%', h: 'More time with people, less time on forms.', d: 'Care plans, medicines and staff training stay in step with every visit.', l: [['clipboard-check', 'Care plans due for review, in one list'], ['pill', 'Medication records with sign-off'], ['graduation-cap', 'Moving and handling renewals before they lapse']], alt: 'A care worker and an older woman laughing together' },
    { k: 'early-years', c: '#11BBA9', t: 'Early Years', i: 'sprout', p: '50% 35%', h: 'Keep the paperwork out of the playroom.', d: 'Incident forms, ratios and first aid certificates sorted before the doors open.', l: [['users', 'Shifts planned around your ratios'], ['file-text', 'Accident and incident forms'], ['graduation-cap', 'Paediatric first aid reminders']], alt: 'An early years teacher and a girl playing with bricks on a green rug' },
    { k: 'childminders', c: '#F1BC57', t: 'Childminders', i: 'baby', p: '50% 0%', h: 'A whole office, in one simple app.', d: 'Records, training and policies for a team of one, without the folders.', l: [['book-open', 'Short CPD you can do in the evening'], ['file-text', 'Children’s records and permissions'], ['clipboard-check', 'An inspection checklist to work through']], alt: 'A childminder lifting a laughing toddler while a girl helps' },
    { k: 'education', c: '#246AFF', t: 'Education', i: 'graduation-cap', p: '50% 40%', h: 'Safeguarding and training, ready for the new term.', d: 'Give every member of staff the right training, and leaders a clear view.', l: [['shield-check', 'Safeguarding concerns with clear follow-up'], ['graduation-cap', 'Annual updates assigned by role'], ['chart-column', 'Reports for governors and trust leads']], alt: 'A teacher pointing to a map in front of a class' },
    { k: 'fostering', c: '#EE4D9C', t: 'Fostering', i: 'house-heart', p: '30% 0%', h: 'Carers and social workers, on the same page.', d: 'Visit notes, carer training and support plans around each placement.', l: [['heart-handshake', 'Placement notes shared with the right people'], ['graduation-cap', 'Carer training and pathways'], ['calendar-days', 'Visits and reviews in one calendar']], alt: 'A foster carer cuddling two smiling children on a sofa' },
    { k: 'childrens-homes', c: '#F1BC57', t: 'Children’s Homes', i: 'house', p: '50% 25%', h: 'Hold on to every young person’s story.', d: 'Daily records written with care, and evidence ready when an inspector calls.', l: [['file-text', 'Daily records in the young person’s own words'], ['shield-check', 'Incidents and safeguarding with sign-off'], ['chart-column', 'Inspection evidence kept together']], alt: 'An adult helping a boy with his homework at a kitchen table' },
    { k: 'leaving-care', c: '#11BBA9', t: 'Leaving Care', i: 'key-round', p: '40% 20%', h: 'Pathway plans that keep moving.', d: 'Goals, housing and life skills in one plan the young person can recognise as theirs.', l: [['route', 'Pathway plans with clear next steps'], ['book-open', 'Life-skills courses'], ['calendar-days', 'Personal adviser visits and reminders']], alt: 'Two young adults holding the keys to a new home' },
    { k: 'childrens-services', c: '#246AFF', t: 'Children’s Services', i: 'users-round', p: '50% 20%', h: 'One clear picture across many teams.', d: 'See training, caseload actions and outcomes without chasing five systems.', l: [['chart-column', 'Service-wide reports'], ['waypoints', 'Connections to other systems, where agreed'], ['user-check', 'Access set by role and team']], alt: 'A smiling service manager at her laptop' },
    { k: 'social-workers', c: '#EE4D9C', t: 'Social Workers', i: 'briefcase', p: '50% 20%', h: 'Less typing up. More time for the visit.', d: 'Actions, notes and CPD in one place, with only the records you’re permitted to see.', l: [['clipboard-check', 'Actions due today'], ['file-text', 'Visit notes and plans'], ['graduation-cap', 'CPD log for your registration']], alt: 'A social worker holding an older woman’s hands on a sofa' }
  ];
  var AREAS = {
    learning: { t: 'AI Learning & Development', img: 'laptop', c: '#8243E8', d: 'Create, assign and track training without starting from a blank page.', l: ['AI-drafted courses from your approved documents', 'An AI tutor that shows its sources', 'Learning pathways for each role', 'Assigned training, completion and certificates'], x: 'course' },
    people: { t: 'People & Workforce (HR)', img: 'people', c: '#246AFF', d: 'Everything about your team, from first interview to supervision.', l: ['Recruitment and new starter checklists', 'Employee records in one place', 'Shifts and leave on the same calendar', 'Supervision, performance and HR admin'], x: 'shifts' },
    booking: { t: 'Training & Booking', img: 'calendar', c: '#11BBA9', d: 'Run your own sessions or bring in an outside trainer.', l: ['Internal training sessions', 'External trainers, online or at your venue', 'Attendance taken on the day', 'Certificates saved to each person’s record'], x: 'trainer' },
    care: { t: 'Care & Service Management', img: 'heart', c: '#F1BC57', d: 'Plans, records and outcomes for each person you support.', l: ['Care plans and care packages', 'Children’s records and daily notes', 'Safeguarding, incidents and medication', 'Inspections and outcomes'], x: 'care' }
  };
  var EXTRAS = [
    { k: 'course', c: 'Learning', t: 'AI course builder', d: 'Draft courses from your own policies.', p: 2, i: 'sparkles', ai: 1 },
    { k: 'care', c: 'Care', t: 'Care plans and records', d: 'Plans, daily notes and reviews.', p: 3, i: 'heart-handshake' },
    { k: 'shifts', c: 'People', t: 'Shifts and leave', d: 'Rotas, cover and time off.', p: 2, i: 'calendar-days' },
    { k: 'trainer', c: 'Learning', t: 'Trainer booking', d: 'Online or at-venue sessions.', p: 0, i: 'calendar-check' },
    { k: 'tutor', c: 'Learning', t: 'AI tutor', d: 'Answers from your approved sources.', p: 2, i: 'sparkles', ai: 1 },
    { k: 'meds', c: 'Care', t: 'Medication and incidents', d: 'Records with sign-off and alerts.', p: 2, i: 'pill' },
    { k: 'sup', c: 'People', t: 'Supervision and performance', d: 'Reviews, goals and reminders.', p: 1, i: 'trending-up' },
    { k: 'path', c: 'Learning', t: 'Learning pathways', d: 'The right training for each role.', p: 1, i: 'route' }
  ];
  var PAIR = { course: ['tutor', 'path'], care: ['meds', 'shifts'], shifts: ['sup', 'trainer'], trainer: ['path', 'course'], tutor: ['course', 'path'], meds: ['care', 'shifts'], sup: ['shifts', 'path'], path: ['course', 'trainer'] };
  var X = function (k) { return EXTRAS.filter(function (e) { return e.k === k; })[0]; };
  var cost = function (e) { return e.p ? '£' + e.p + ' a person, a month' : 'Pay per booking'; };

  /* ---------- dialogs ---------- */
  var dlg = $('#dlg'), box = $('[data-dlg]'), cart = $('#cart');
  function show(html) { closeMenus(); closeNav(); if (cart.open) cart.close(); box.innerHTML = html; if (!dlg.open) dlg.showModal(); $('.dlg-in').scrollTop = 0; var f = $('[autofocus]', box); if (f) f.focus(); }
  [dlg, cart].forEach(function (d) {
    d.addEventListener('mousedown', function (e) { if (e.target === d) d.close(); });
    d.addEventListener('click', function (e) { if (e.target.closest('[data-x]')) d.close(); });
    d.addEventListener('close', function () { document.documentElement.style.overflow = ''; });
  });
  function lock() { document.documentElement.style.overflow = 'hidden'; }
  new MutationObserver(function () { if (dlg.open || cart.open) lock(); }).observe(dlg, { attributes: true });

  function form(o) {
    show('<h2 id="dlgh">' + o.t + '</h2><p>' + o.d + '</p><form class="f" novalidate>' + o.f + '<p class="err" role="alert"></p><button class="btn gold big w">' + o.b + '</button><p class="small w">Prototype: nothing you type here is sent or saved.</p></form>' + (o.after || ''));
    var f = $('form', box);
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var bad = null, msg = '';
      $$('[data-r]', f).forEach(function (i) {
        var v = i.value.trim(), r = i.dataset.r, ok = r === 'email' ? EMAIL.test(v) : r === 'pw' ? v.length >= 8 : v.length > 1;
        i.setAttribute('aria-invalid', String(!ok)); if (!ok && !bad) { bad = i; msg = i.dataset.m; }
      });
      $('.err', f).textContent = msg; if (bad) return bad.focus();
      var name = f.elements.name ? f.elements.name.value.trim().split(' ')[0] : '';
      show('<h2 id="dlgh">' + (name ? 'Thank you, ' + esc(name) + '.' : 'All done.') + '</h2><p>' + o.ok + '</p><div class="acts"><button type="button" class="btn navy big" data-x autofocus>Back to the page</button></div>');
    });
  }
  var NAME = '<label>Your name<input name="name" autocomplete="name" data-r="t" data-m="Please add your name." autofocus></label>';
  var MAIL = '<label>Work email<input name="email" type="email" autocomplete="email" data-r="email" data-m="Please check your email address, for example you@organisation.co.uk."></label>';
  var secSel = function (cur) { return '<label>Your sector<select name="sector">' + SECTORS.map(function (s) { return '<option' + (s.t === cur ? ' selected' : '') + '>' + s.t + '</option>'; }).join('') + '</select></label>'; };
  function demo(topic) {
    form({ t: 'Book a demo', d: 'A 30-minute look around, shaped to your service.', b: 'Request my demo', f: NAME + MAIL + secSel(SECTORS[cur].t) + '<label>Team size<select><option>1 to 10</option><option selected>11 to 50</option><option>51 to 250</option><option>More than 250</option></select></label><label class="w">What would you like to see?<textarea name="n" rows="3">' + esc(topic || '') + '</textarea></label>', ok: 'On the live site, the team would now email you a choice of times.' });
  }
  function start() { form({ t: 'Get started free', d: 'Create your organisation’s account. The core platform costs £0.', b: 'Create account', f: NAME + '<label>Organisation<input name="org" autocomplete="organization" data-r="t" data-m="Please add your organisation’s name."></label>' + MAIL + secSel(SECTORS[cur].t) + '<label class="w">Choose a password<input type="password" autocomplete="new-password" data-r="pw" data-m="Please use at least 8 characters for your password."></label>', ok: 'This is a demo sign-up, so no account has been made. On the live site you would now set up your first team.', after: '<p class="small" style="margin-top:12px">Already have an account? <button type="button" data-act="login" style="font-weight:700;text-decoration:underline">Log in</button></p>' }); }
  function login() { form({ t: 'Log in', d: 'Welcome back.', b: 'Log in', f: MAIL.replace('data-r="email"', 'data-r="email" autofocus') + '<label>Password<input type="password" autocomplete="current-password" data-r="pw" data-m="Your password has at least 8 characters."></label>', ok: 'This is a demo log-in. On the live site you would now see your dashboard.', after: '<p class="small" style="margin-top:12px">New to Workiverse? <button type="button" data-act="start" style="font-weight:700;text-decoration:underline">Create account</button></p>' }); }
  function areaBody(k) { var a = AREAS[k]; return '<div class="area" style="--c:' + a.c + '"><span><img src="img/' + a.img + '.webp" alt=""></span><ul>' + a.l.map(function (l) { return '<li>' + I('check') + l + '</li>'; }).join('') + '</ul></div>'; }
  function area(k) { var a = AREAS[k], e = X(a.x); show('<h2 id="dlgh">' + a.t + '</h2><p>' + a.d + '</p>' + areaBody(k) + '<div class="acts"><button type="button" class="btn gold big" data-act="demo" data-topic="' + esc(a.t) + '" autofocus>See it in a demo</button><button type="button" class="btn lite big" data-add="' + a.x + '" data-open>' + (plan.indexOf(a.x) < 0 ? 'Add ' + e.t.replace(/^[A-Z](?=[a-z])/, function (m) { return m.toLowerCase(); }) : 'Review your plan') + '</button></div>'); }
  var ti = 0;
  function tour(n) {
    var ks = Object.keys(AREAS); ti = (n + 4) % 4; var k = ks[ti];
    show('<h2 id="dlgh">' + AREAS[k].t + '</h2><p>' + AREAS[k].d + '</p>' + areaBody(k) + '<div class="tourn"><button type="button" class="btn lite" data-tour="' + (ti - 1) + '"' + (ti ? '' : ' disabled') + '>Prev</button><span class="small">Stop ' + (ti + 1) + ' of 4</span>' + (ti < 3 ? '<button type="button" class="btn navy" data-tour="' + (ti + 1) + '" autofocus>Next</button>' : '<button type="button" class="btn gold" data-act="start" autofocus>Get started free</button>') + '</div>');
  }
  var steps = function (a) { return '<ol class="steps">' + a.map(function (s) { return '<li><span><b>' + s[0] + '</b>' + s[1] + '</span></li>'; }).join('') + '</ol>'; };
  function guard() { show('<h2 id="dlgh">How Workiverse AI answers</h2><p>RAG means the AI looks things up before it writes.</p>' + steps([['You approve the sources', 'An administrator chooses the policies and guidance it may use.'], ['Someone asks a question', 'It searches only what that person’s role is allowed to see.'], ['It answers and shows its sources', 'Limits are stated, so nobody has to guess.'], ['A person decides', 'Care and safeguarding decisions always need human review.']]) + '<div class="ex"><b>Example: “When is Mr A’s care plan due?”</b>The plan is due for review on 14 January. Source: care plan, version 3. Please check with the key worker before making changes.</div><div class="acts"><button type="button" class="btn gold big" data-act="demo" data-topic="AI safety" autofocus>See it in a demo</button></div>'); }
  function movehow() { show('<h2 id="dlgh">How a move works</h2><p>A planned process, with your approval at each stage.</p>' + steps([['Map it', 'We list what you have, where it lives and what should come across.'], ['Test it', 'You check a test copy before anything goes live.'], ['Approve it', 'Your lead signs off the data and the date.'], ['Switch over', 'Your old system stays available until you’re happy.']]) + '<p class="small" style="margin-top:10px">What is included, any limits and any cost would be set out in the published terms.</p><div class="acts"><button type="button" class="btn gold big" data-act="move" autofocus>Plan my move</button></div>'); }
  var LEGAL = { privacy: ['Privacy', 'This design prototype does not send or save anything you type. The live site will need a full privacy notice covering what is collected, why, how long it is kept and people’s rights.'], terms: ['Terms', 'This is a design prototype. The live terms will set out what the free core platform includes, how extras are charged, and what data migration covers.'], access: ['Accessibility', 'The page is designed to work by keyboard, with visible focus, readable contrast and reduced motion. If something is hard to use, open the chat and tell us.'] };

  /* ---------- search ---------- */
  function search() {
    var all = SECTORS.map(function (s, n) { return [s.t, s.i, 'sector', n]; }).concat(Object.keys(AREAS).map(function (k) { return [AREAS[k].t, 'layers', 'area', k]; }), [['Pricing and optional extras', 'blocks', 'go', 'pricing'], ['API – Migration', 'waypoints', 'go', 'migration'], ['AI safety guardrails', 'shield-check', 'go', 'ai-safety'], ['Who can see what', 'user-check', 'go', 'access'], ['Contact the team', 'message-circle', 'act', 'chat']], EXTRAS.map(function (e) { return [e.t, e.i, 'go', 'pricing']; }));
    show('<h2 id="dlgh">Search</h2><p>Find a sector, a feature or a price.</p><label class="vh" for="sq">Search</label><input class="srch" id="sq" style="margin-top:16px" placeholder="Try “medication” or “fostering”" autocomplete="off" autofocus><div class="res" aria-live="polite"></div>');
    var q = $('#sq'), draw = function () {
      var v = q.value.trim().toLowerCase(), r = all.filter(function (a) { return a[0].toLowerCase().indexOf(v) > -1; }).slice(0, 6);
      $('.res', box).innerHTML = r.length ? r.map(function (a) { return '<button type="button" data-k="' + a[2] + '" data-v="' + a[3] + '">' + I(a[1]) + a[0] + '</button>'; }).join('') : '<p>No match for “' + esc(q.value) + '”. <button type="button" data-act="chat" style="display:inline;padding:0;text-decoration:underline">Ask the team</button></p>';
    };
    q.addEventListener('input', draw); draw();
    $('.res', box).addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (!b) return; var k = b.dataset.k, v = b.dataset.v; if (k === 'area') return area(v); dlg.close(); if (k === 'act') return openChat(); if (k === 'sector') { sector(+v); v = 'sectors'; } go(v); });
  }
  function go(id) { document.getElementById(id).scrollIntoView(); }

  /* ---------- menus ---------- */
  var nav = $('#nav'), burger = $('.burger');
  function closeMenus(x) { $$('.dd.open').forEach(function (d) { if (d !== x) { d.classList.remove('open'); $('button', d).setAttribute('aria-expanded', 'false'); } }); }
  function closeNav() { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  $$('.dd').forEach(function (d) { $('button', d).addEventListener('click', function () { closeMenus(d); this.setAttribute('aria-expanded', String(d.classList.toggle('open'))); }); });
  burger.addEventListener('click', function () { var h = $('.hd').getBoundingClientRect().bottom; nav.style.top = innerWidth <= 1120 ? h + 'px' : ''; this.setAttribute('aria-expanded', String(nav.classList.toggle('open'))); });
  document.addEventListener('click', function (e) { if (!e.target.closest('.dd')) closeMenus(); if (e.target.closest('.menu a,.nav>a')) { closeMenus(); closeNav(); } });
  document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; var o = $('.dd.open'); if (o) { closeMenus(); $('button', o).focus(); } else if (nav.classList.contains('open')) { closeNav(); burger.focus(); } else if (!chat.hidden && !dlg.open && !cart.open) closeChat(); });
  addEventListener('resize', function () { if (innerWidth > 1120) { closeNav(); nav.style.top = ''; } });
  var sl = SECTORS.map(function (s, n) { return '<button type="button" data-sector="' + n + '">' + I(s.i) + s.t + '</button>'; }).join('');
  $('[data-sectormenu]').innerHTML = sl; $('[data-sectorfoot]').innerHTML = sl.replace(/<svg.*?<\/svg>/g, '');

  /* ---------- hero ---------- */
  var S = $$('[data-slide]'), PER = $$('[data-per]'), VIEWOF = ['home', 'training', 'booking'], at = 0, paused = calm, timer, pb = $('[data-pause]');
  $('[data-dots]').innerHTML = S.map(function (_, n) { return '<button type="button" data-dot="' + n + '" aria-label="Slide ' + (n + 1) + ' of 3"></button>'; }).join('');
  function slide(n) { at = (n + S.length) % S.length; S.forEach(function (s, k) { s.classList.toggle('on', k === at); s.inert = k !== at; }); PER.forEach(function (p, k) { p.classList.toggle('on', k === at); }); $$('[data-dot]').forEach(function (d, k) { d.setAttribute('aria-current', String(k === at)); }); view(VIEWOF[at]); }
  function run() { clearInterval(timer); if (!paused) timer = setInterval(function () { if (!document.hidden && !dlg.open && !cart.open) slide(at + 1); }, 8500); pb.innerHTML = I(paused ? 'play' : 'pause'); pb.setAttribute('aria-label', paused ? 'Play the slides' : 'Pause the slides'); }
  $('[data-prev]').addEventListener('click', function () { slide(at - 1); run(); }); $('[data-next]').addEventListener('click', function () { slide(at + 1); run(); });
  $('[data-dots]').addEventListener('click', function (e) { var d = e.target.closest('[data-dot]'); if (d) { slide(+d.dataset.dot); run(); } });
  pb.addEventListener('click', function () { paused = !paused; run(); });
  $('.stage').addEventListener('focusin', function (e) { if (e.target.matches(':focus-visible')) { paused = true; run(); } });

  /* ---------- the tablet ---------- */
  var VIEWS = { home: ['Home', 'house', 'Organisation overview'], people: ['People', 'users', 'Tonight’s shifts'], training: ['Training', 'graduation-cap', 'New course'], booking: ['Booking', 'calendar-check', 'January sessions'], care: ['Care & support', 'heart-handshake', 'Today for Mr A'], compliance: ['Compliance', 'shield-check', 'Ready for inspection'], reports: ['Reports', 'chart-column', 'Training completed'] };
  var vw = 'home', tst = { cover: 0, ok: 0, day: 14, care: [1, 1, 0, 0] }, tabs = $('[data-tabs]'), vbox = $('[data-view]');
  var ringSvg = function (p, t) { return '<div class="ring"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42"/><circle cx="50" cy="50" r="42" pathLength="100" stroke-dasharray="' + p + ' 100"/></svg><span><b>' + p + '%</b>' + t + '</span></div>'; };
  var row = function (i, b, s, x) { return '<div class="rw">' + I(i) + '<span><b>' + b + '</b>' + s + '</span>' + (x || '') + '</div>'; };
  /* January 2027 starts on a Friday */
  function month(sel, attr, last) { var h = '<div class="cal">' + 'MTWTFSS'.split('').map(function (d) { return '<i>' + d + '</i>'; }).join(''); for (var n = -3; n <= last; n++) { var free = [6, 14, 20, 28].indexOf(n) > -1; h += n < 1 ? '<i></i>' : free ? '<button type="button" ' + attr + '="' + n + '" aria-pressed="' + (n === sel) + '" aria-label="' + n + ' January, trainer free">' + n + '</button>' : '<u>' + n + '</u>'; } return h + '</div>'; }
  var DAY = function (n) { return ['Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu'][(n - 1) % 7] + ' ' + n + ' January'; };
  var DRAW = {
    home: function () { return '<div class="t-r"><div class="bars">' + [44, 56, 50, 68, 62, 80, 96].map(function (h, n) { return '<i style="height:' + h + '%;--d:' + n + '"></i>'; }).join('') + '</div>' + ringSvg(97, 'Policies read') + '</div><div class="k3"><button type="button" data-tv="care"><small>Care plans</small><b>47</b><small>Due for review</small></button><button type="button" class="t" data-tv="training"><small>Training</small><b>92%</b><small>Up to date</small></button><button type="button" class="p" data-tv="compliance"><small>Actions</small><b>6</b><small>Overdue</small></button></div>'; },
    people: function () { return row('sunrise', 'Early', '7am to 3pm', '<em class="ok">4 of 4</em>') + row('sun', 'Late', '3pm to 10pm', '<em class="ok">4 of 4</em>') + row('moon', 'Night', '10pm to 7am', tst.cover ? '<em class="ok">2 of 2</em>' : '<button type="button" class="mini" data-tdo="cover">Find cover</button>') + '<p class="tip ' + (tst.cover ? 'ok' : '') + '">' + I(tst.cover ? 'circle-check' : 'bell') + (tst.cover ? 'Covered. The team has been told.' : 'One night shift needs cover.') + '</p>'; },
    training: function () { return row('file-text', 'Medicines policy.pdf', 'Approved source', I('circle-check')) + '<div class="aid">' + I('sparkles') + 'Drafted “Giving medicines safely”</div><div class="lst"><p>' + I('check') + 'Five short lessons</p><p>' + I('check') + 'Quiz with 8 questions</p></div>' + (tst.ok ? '<p class="tip ok">' + I('circle-check') + 'Approved and assigned to the night team.</p>' : '<button type="button" class="mini w" data-tdo="ok">Approve and assign</button>'); },
    booking: function () { return month(tst.day, 'data-tday', 24) + row('calendar-check', 'Moving and handling', DAY(tst.day) + ', 10am', '<em class="ok">11 of 12</em>'); },
    care: function () { var d = tst.care.reduce(function (a, b) { return a + b; }, 0); return ['Morning medicines', 'Breakfast and drinks', 'Physio exercises', 'Call with daughter'].map(function (t, n) { return '<button type="button" class="rw ck" data-tcare="' + n + '" aria-pressed="' + !!tst.care[n] + '">' + I(tst.care[n] ? 'circle-check' : 'circle') + '<span><b>' + t + '</b></span></button>'; }).join('') + '<div class="pr"><i style="width:' + d * 25 + '%"></i></div><p class="tip ' + (d > 3 ? 'ok' : '') + '">' + d + ' of 4 done today</p>'; },
    compliance: function () { return '<div class="t-r one">' + ringSvg(94, 'Evidence filed') + '<div class="lst"><p>' + I('check') + 'Fire safety check</p><p>' + I('check') + 'Medicines audit</p><p class="w">' + I('clock') + 'Two policies to read</p></div></div>' + row('bell', 'Next review', 'Thu 28 January', '<em>In 5 weeks</em>'); },
    reports: function () { return '<svg class="ln" viewBox="0 0 320 130" role="img" aria-label="Training completed rises from 61% in August to 92% in December, example data"><defs><linearGradient id="lg" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#11BBA9" stop-opacity=".5"/><stop offset="1" stop-color="#11BBA9" stop-opacity="0"/></linearGradient></defs><path d="M8 98 84 84 160 66 236 42 312 24V124H8Z" fill="url(#lg)"/><path d="M8 98 84 84 160 66 236 42 312 24" fill="none" stroke="#3fe0ce" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg><div class="mo"><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div>' + row('trending-up', '92% up to date', '61% in August', '') ; }
  };
  function view(k) {
    vw = k; tabs.innerHTML = '<span class="t-logo"><svg viewBox="-4 -4 54.08 38.72" aria-hidden="true"><path d="M0 0 12.16 30.72 23.04 8.32 33.92 30.72 46.08 0"/></svg><b>Workiverse</b></span>' + Object.keys(VIEWS).map(function (v) { return '<button type="button" role="tab" aria-controls="tview" aria-label="' + VIEWS[v][0] + '" aria-selected="' + (v === k) + '" tabindex="' + (v === k ? 0 : -1) + '" data-tv="' + v + '">' + I(VIEWS[v][1]) + '<span>' + VIEWS[v][0] + '</span></button>'; }).join('');
    vbox.innerHTML = '<div class="t-top"><b>' + VIEWS[k][2] + '</b>' + I('bell') + '</div><div class="t-b">' + DRAW[k]() + '</div>';
  }
  $('.tab3').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var d = b.dataset, sel, foc = document.activeElement === b; paused = true; run();
    if (d.tv) { view(d.tv); sel = '[role=tab][aria-selected=true]'; } else if (d.tdo) { tst[d.tdo] = 1; view(vw); sel = '[role=tab][aria-selected=true]'; } else if (d.tday) { tst.day = +d.tday; view(vw); sel = '[data-tday="' + d.tday + '"]'; } else if (d.tcare) { tst.care[d.tcare] ^= 1; view(vw); sel = '[data-tcare="' + d.tcare + '"]'; }
    if (foc && sel) $(sel, this).focus({ preventScroll: true });
  });
  tabs.addEventListener('keydown', function (e) { var d = { ArrowDown: 1, ArrowUp: -1, ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); var ks = Object.keys(VIEWS); paused = true; run(); view(ks[(ks.indexOf(vw) + d + ks.length) % ks.length]); $('[aria-selected=true]', tabs).focus({ preventScroll: true }); });
  if (!calm && matchMedia('(hover:hover)').matches) $('.hero').addEventListener('pointermove', function (e) { var r = this.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5, sc = $('[data-scene]'); sc.style.setProperty('--mx', x.toFixed(3)); sc.style.setProperty('--my', y.toFixed(3)); });
  slide(0); run();

  /* ---------- ask ---------- */
  var URG = /safeguard|abuse|hurt|harm|suicid|danger|missing child|missing person|emergency|unsafe|assault|999/i;
  var ANS = [
    [/care ?plan|care package/i, 'Create a care plan', ['Choose the person and the template your team has approved.', 'Workiverse AI drafts it from the assessment, and shows its sources.', 'The key worker checks it, edits it and signs it off.'], 'See care records', 'area', 'care'],
    [/migrat|import|move (our|my)|transfer|api|integrat|connect/i, 'Migrate your data', ['Tell us what you use now and what should come across.', 'Check a test copy before anything goes live.', 'Approve the date, then switch over.'], 'Plan my move', 'act', 'move'],
    [/trainer|book|session|venue/i, 'Book a trainer', ['Pick the subject, the date and online or at your venue.', 'Compare trainers and send a request.', 'Attendance and certificates go to each person’s record.'], 'See booking', 'area', 'booking'],
    [/train|course|learn|cpd|certificat|induction/i, 'Set up staff training', ['Choose who it’s for: a role, a team or new starters.', 'Pick a course, or let AI draft one from your policy.', 'You approve it, then it’s assigned with reminders.'], 'See AI learning', 'area', 'learning'],
    [/rota|shift|leave|holiday|recruit|hr|staff|supervis|people/i, 'Manage your people', ['Add your team and their roles.', 'Plan shifts and leave on one calendar.', 'Supervision and reviews get their own reminders.'], 'See people and HR', 'area', 'people'],
    [/medic|incident|inspect|record|daily note/i, 'Keep records ready for inspection', ['Staff record notes, medicines and incidents as they happen.', 'A manager reviews and signs off.', 'Evidence is grouped so it’s ready to share.'], 'See care records', 'area', 'care'],
    [/price|cost|free|£|pay|how much/i, 'What it costs', ['The core platform is £0.', 'Add only the extras you need, each with a clear price.', 'See your example monthly total before you decide.'], 'Build your plan', 'act', 'plan']
  ];
  var ans = $('#answer');
  function ask(q) {
    q = q.trim(); ans.hidden = false; ans.className = 'answer';
    if (!q) { ans.innerHTML = '<h3>What do you need help with?</h3><p>Type a few words above, or pick one of the examples.</p>'; return $('#askq').focus(); }
    if (URG.test(q)) { ans.classList.add('urgent'); ans.innerHTML = '<h3>This may need a person straight away</h3><p>If someone is in immediate danger, call 999. For a safeguarding concern, follow your organisation’s procedure and contact your safeguarding lead or local authority.</p><button type="button" class="btn navy big" data-act="chat">Chat with the team</button>'; return; }
    var a = ANS.filter(function (x) { return x[0].test(q); })[0];
    if (!a) { ans.innerHTML = '<h3>Let’s get a person to help with that</h3><p>We don’t have an example answer for “' + esc(q) + '” in this prototype.</p><button type="button" class="btn navy big" data-act="chat">Chat with the team</button>'; return; }
    ans.innerHTML = '<p class="src">' + I('sparkles') + 'Example answer</p><h3>' + a[1] + '</h3><ol>' + a[2].map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol><button type="button" class="btn gold big" data-' + a[4] + '="' + a[5] + '">' + a[3] + ' ' + I('arrow-right') + '</button><small>A person reviews anything about care or safeguarding.</small>';
  }
  var HINTS = ['Create a care plan', 'Set up staff training', 'Migrate our data', 'Book a trainer for January'], hn = 0, hc = 0;
  function hintx() { $('#askq').placeholder = 'Try “' + HINTS[0] + '”'; if (calm) return; setInterval(function () { if (document.hidden || document.activeElement === $('#askq')) return; hc++; var t = HINTS[hn]; $('#askq').placeholder = 'Try “' + t.slice(0, hc) + (hc < t.length ? '' : '”'); if (hc > t.length + 24) { hc = 0; hn = (hn + 1) % HINTS.length; } }, 70); } hintx();
  $('#askform').addEventListener('submit', function (e) { e.preventDefault(); ask($('#askq').value); });
  $('[data-askchips]').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { $('#askq').value = b.textContent; ask(b.textContent); } });

  /* ---------- tabs helper ---------- */
  function tabKeys(el) { el.addEventListener('keydown', function (e) { var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; var t = $$('[role=tab]', el), n = t[(t.indexOf(document.activeElement) + d + t.length) % t.length]; e.preventDefault(); n.click(); $$('[role=tab]', el)[t.indexOf(n)].focus(); }); }
  var tab = function (label, on, attr) { return '<button type="button" role="tab" aria-selected="' + on + '" tabindex="' + (on ? 0 : -1) + '" ' + attr + '>' + label + '</button>'; };

  /* ---------- sectors: a wheel of photos you can drag ---------- */
  var cur = 0, pos = 0, tiles = $('[data-tiles]'), wheel = $('[data-ring]'), N = SECTORS.length;
  var FOCUS = ['50% 0%', '45% 30%', '50% 0%', '60% 40%', '25% 0%', '50% 25%', '40% 15%', '50% 10%', '50% 10%'];
  wheel.innerHTML = SECTORS.map(function (s, n) { return '<div class="cd" data-cd="' + n + '" style="--c:' + s.c + '"><img src="img/' + s.k + '.jpg" alt="" draggable="false" style="object-position:' + FOCUS[n] + '"><span>' + I(s.i) + s.t + '</span></div>'; }).join('');
  var cards = $$('.cd', wheel);
  function lay() {
    var w = cards[0].offsetWidth, gap = innerWidth > 1120 ? .74 : innerWidth > 600 ? .7 : .8;
    cards.forEach(function (c, n) {
      var d = ((n - pos) % N + N) % N; if (d > N / 2) d -= N; var a = Math.abs(d), sg = d < 0 ? -1 : 1, e = Math.min(1, a);
      c.style.transform = 'translate(-50%,-50%) translateX(' + (sg * (e * gap + Math.max(0, a - 1) * gap * .72) * w).toFixed(1) + 'px) translateZ(' + (-a * 130).toFixed(0) + 'px) rotateY(' + (-sg * e * 32).toFixed(1) + 'deg)';
      c.style.zIndex = 20 - Math.round(a * 2); c.style.opacity = a > 3.6 ? 0 : 1; c.style.setProperty('--dim', Math.min(.62, a * .3).toFixed(2)); c.classList.toggle('on', a < .5);
    });
  }
  function sector(n, still) {
    n = (n + N) % N; var d = ((n - pos) % N + N) % N; if (d > N / 2) d -= N; cur = n; pos += d; lay(); var s = SECTORS[n];
    tiles.innerHTML = SECTORS.map(function (x, k) { return tab(I(x.i) + '<span>' + x.t + '</span>', k === n, 'data-pick="' + k + '" aria-controls="sectorpanel"'); }).join('');
    var pn = $('[data-panel]'); pn.style.setProperty('--c', s.c);
    pn.innerHTML = '<div><h3>' + s.h + '</h3><p>' + s.d + '</p></div><ul>' + s.l.map(function (l) { return '<li>' + I(l[0]) + l[1] + '</li>'; }).join('') + '</ul><div class="go"><button type="button" class="btn gold big" data-act="demo" data-topic="Workiverse for ' + s.t + '">See Workiverse for ' + s.t + ' ' + I('arrow-right') + '</button><div><button type="button" class="ico" data-step="-1" aria-label="Previous sector">' + I('arrow-left') + '</button><span>' + (n + 1) + ' of 9</span><button type="button" class="ico" data-step="1" aria-label="Next sector">' + I('arrow-right') + '</button></div></div>';
  }
  tiles.addEventListener('click', function (e) { var b = e.target.closest('[data-pick]'); if (b) { sector(+b.dataset.pick); $$('button', tiles)[cur].focus({ preventScroll: true }); } });
  $('[data-panel]').addEventListener('click', function (e) { var b = e.target.closest('[data-step]'); if (b) { sector(cur + +b.dataset.step); $('[data-step="' + b.dataset.step + '"]', this).focus({ preventScroll: true }); } });
  var drag = null;
  wheel.addEventListener('pointerdown', function (e) { if (e.button) return; drag = { x: e.clientX, p: pos, m: 0, c: e.target.closest('.cd') }; });
  addEventListener('pointermove', function (e) { if (!drag) return; var dx = e.clientX - drag.x; if (Math.abs(dx) > 6 && !drag.m) { drag.m = 1; wheel.classList.add('drag'); } if (drag.m) { pos = drag.p - dx / (cards[0].offsetWidth * .74); lay(); } });
  function drop(e) { if (!drag) return; wheel.classList.remove('drag'); var d = drag; drag = null; if (d.m) sector(((Math.round(pos) % N) + N) % N); else if (d.c && e.type === 'pointerup') sector(+d.c.dataset.cd); }
  addEventListener('pointerup', drop); addEventListener('pointercancel', drop); addEventListener('resize', lay);
  tabKeys(tiles); sector(0);

  /* ---------- core platform: four cards that open into a small working example ---------- */
  var ACC = [
    { k: 'learning', c: '#8243E8', i: 'graduation-cap', img: 'laptop', d: 'Create, deliver and manage training with AI. Courses, CPD, compliance and staff development.' },
    { k: 'people', c: '#246AFF', i: 'users', img: 'people', d: 'Recruitment, rotas, leave, performance, records and HR management.' },
    { k: 'booking', c: '#11BBA9', i: 'calendar-days', img: 'calendar', d: 'Book trainers, run virtual and at-venue sessions, manage attendance and certificates.' },
    { k: 'care', c: '#F1BC57', i: 'heart', img: 'heart', d: 'Care plans, care packages, daily records, safeguarding, incidents, medication and outcomes.' }
  ], acc = $('[data-acc]'), open = 0, dm = { pol: 0, stage: 0, gaps: { '0-3': 1, '1-5': 1, '2-1': 1 }, day: 14, held: 0, done: [1, 0, 0, 0] }, tick;
  var POL = [['Medicines policy', 'Giving medicines safely'], ['Fire safety plan', 'What to do in a fire'], ['Lone working policy', 'Staying safe on your own']];
  var DEMO = {
    learning: function () {
      var st = ['Reading the policy', 'Writing five short lessons', 'Building the quiz'], s = dm.stage;
      return '<h4>Turn a policy into a course</h4><div class="pl">' + POL.map(function (p, n) { return '<button type="button" data-d="pol" data-v="' + n + '" aria-pressed="' + (n === dm.pol) + '">' + I('file-text') + p[0] + '</button>'; }).join('') + '</div>' + ('<div class="res9"><b>' + I('sparkles') + POL[dm.pol][1] + '</b>' + st.map(function (t, n) { return '<p class="' + (s > n + 1 ? 'ok' : s === n + 1 ? 'now' : '') + '">' + I(s > n + 1 ? 'circle-check' : 'circle') + t + '</p>'; }).join('') + '</div>') + (s === 0 ? '<button type="button" class="btn wh" data-d="draft">' + I('sparkles') + 'Draft my course</button>' : s === 4 ? '<button type="button" class="btn gold" data-d="approve">Approve and assign</button>' : s === 5 ? '<p class="fin">' + I('circle-check') + 'Assigned. Reminders and certificates are handled.</p>' : '<p class="fin w">Drafting…</p>');
    },
    people: function () {
      var g = Object.keys(dm.gaps).length;
      return '<h4>Tap a gap to cover it</h4><div class="rota"><i></i>' + 'MTWTFSS'.split('').map(function (d) { return '<i>' + d + '</i>'; }).join('') + ['Early', 'Late', 'Night'].map(function (r, y) { return '<i>' + r + '</i>' + [0, 1, 2, 3, 4, 5, 6].map(function (x) { var k = y + '-' + x, gap = dm.gaps[k]; return gap ? '<button type="button" data-d="gap" data-v="' + k + '" aria-label="Cover ' + r.toLowerCase() + ' shift, ' + ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][x] + '">' + I('plus') + '</button>' : '<u>' + I('check') + '</u>'; }).join(''); }).join('') + '</div><p class="fin ' + (g ? 'p' : '') + '">' + I(g ? 'bell' : 'circle-check') + (g ? g + (g === 1 ? ' shift still needs' : ' shifts still need') + ' cover' : 'Every shift is covered this week') + '</p>';
    },
    booking: function () { return '<h4>Pick a day a trainer is free</h4>' + month(dm.day, 'data-d="day" data-v', 31) + (dm.held ? '<p class="fin">' + I('circle-check') + 'Held: ' + DAY(dm.day) + ', 10am</p>' : '<button type="button" class="btn wh" data-d="hold">Hold ' + DAY(dm.day) + '</button>'); },
    care: function () {
      var d = dm.done.reduce(function (a, b) { return a + b; }, 0);
      return '<h4>Finish the day’s care record</h4><div class="lst9">' + ['Morning medicines', 'Lunch and drinks', 'Physio exercises', 'Evening note'].map(function (t, n) { return '<button type="button" data-d="done" data-v="' + n + '" aria-pressed="' + !!dm.done[n] + '">' + I(dm.done[n] ? 'circle-check' : 'circle') + t + '</button>'; }).join('') + '</div><div class="pr"><i style="width:' + d * 25 + '%"></i></div><p class="fin ' + (d < 4 ? 'w' : '') + '">' + (d < 4 ? d + ' of 4 recorded' : I('circle-check') + 'Ready for the manager to sign off') + '</p>';
    }
  };
  function core() {
    acc.innerHTML = ACC.map(function (a, n) { var on = n === open; return '<article class="ac ' + (on ? 'on' : '') + '" style="--c:' + a.c + '"><img class="art" src="img/' + a.img + '.webp" alt="" loading="lazy"><button type="button" class="ah" data-open9="' + n + '" aria-expanded="' + on + '" aria-controls="ac' + n + '"><i class="orb">' + I(a.i) + '</i><h3>' + AREAS[a.k].t + '</h3><span class="ar">' + I('arrow-right') + '</span></button><div class="ab" id="ac' + n + '"' + (on ? '' : ' hidden') + '><div class="ax"><p>' + a.d + '</p><button type="button" class="btn line" data-area="' + a.k + '">See everything it does ' + I('arrow-right') + '</button></div><div class="dm" data-dm="' + a.k + '">' + DEMO[a.k]() + '<small>Example data</small></div></div></article>'; }).join('');
  }
  function redo(k, sel) { var b = $('[data-dm="' + k + '"]'); if (!b) return; b.innerHTML = DEMO[k]() + '<small>Example data</small>'; if (sel) { var f = $(sel, b); if (f) f.focus({ preventScroll: true }); } }
  acc.addEventListener('click', function (e) {
    var h = e.target.closest('[data-open9]'), b = e.target.closest('[data-d]');
    if (h) { open = +h.dataset.open9; core(); $('[data-open9="' + open + '"]').focus({ preventScroll: true }); return; }
    if (!b) return; var v = b.dataset.v, k = ACC[open].k, sel = '[data-d="' + b.dataset.d + '"]' + (v == null ? '' : '[data-v="' + v + '"]');
    switch (b.dataset.d) {
      case 'pol': clearInterval(tick); dm.pol = +v; dm.stage = 0; break;
      case 'draft': dm.stage = 1; clearInterval(tick); tick = setInterval(function () { dm.stage++; if (dm.stage >= 4) clearInterval(tick); redo('learning', dm.stage === 4 && document.activeElement === document.body ? '[data-d=approve]' : ''); }, calm ? 150 : 800); break;
      case 'approve': dm.stage = 5; break;
      case 'gap': delete dm.gaps[v]; sel = '[data-d=gap]'; break;
      case 'day': dm.day = +v; dm.held = 0; break;
      case 'hold': dm.held = 1; break;
      case 'done': dm.done[v] ^= 1;
    }
    redo(k, sel);
  });
  core();

  /* ---------- roles ---------- */
  var ROLES = { 'Manager': 'yyyy', 'Care staff': 'yynn', 'Social worker': 'ypnn', 'Authorised partner': 'pnnn' }, REC = [['Care plan', 'heart-handshake'], ['Daily notes', 'file-text'], ['Staff records', 'users'], ['Service reports', 'chart-column']], rl = $('[data-roles]');
  function role(k) {
    rl.innerHTML = Object.keys(ROLES).map(function (r) { return tab(r, r === k, 'data-r2="' + r + '"'); }).join('');
    $('[data-role]').innerHTML = REC.map(function (r, n) { var v = ROLES[k][n]; return '<div class="' + (v === 'n' ? 'no' : '') + '">' + I(r[1]) + r[0] + '<span>' + I(v === 'n' ? 'lock-keyhole' : 'eye') + (v === 'y' ? 'Can see' : v === 'p' ? 'Shared parts only' : 'No access') + '</span></div>'; }).join('');
  }
  rl.addEventListener('click', function (e) { var b = e.target.closest('[data-r2]'); if (b) { role(b.dataset.r2); $('[aria-selected=true]', rl).focus({ preventScroll: true }); } });
  tabKeys(rl); role('Social worker');

  /* ---------- migration: slide the files into the cloud ---------- */
  var FILES = [['Staff records', 'users', 11, 14, 1], ['Training history', 'graduation-cap', 86, 10, 1], ['Care plans', 'heart-handshake', 3, 47, 1], ['Rotas', 'calendar-days', 95, 45, 1], ['Policies', 'file-text', 13, 80, 1]], fb = $('[data-files]'), mvr = $('#mvr'), road = $('[data-road]'), orb9 = $('[data-orb]');
  fb.innerHTML = FILES.map(function (f, n) { return '<button type="button" data-f="' + n + '" aria-pressed="true" style="left:clamp(46px,' + f[2] + '%,calc(100% - 46px));top:' + f[3] + '%"><i>' + I(f[1]) + '</i>' + f[0] + '</button>'; }).join('');
  // the road of light: one curve, shared by the line, the four steps and the gold light
  var RW = 0, RL = 0, RI = 0, PAD = 30;
  function roadY(x) { return 74 + Math.sin((x - RL) / RI * Math.PI * 3) * (RI < 700 ? 12 : 26); }
  function curve(a, b, off) { var d = ''; for (var x = a; x <= b; x += 8) d += (d ? 'L' : 'M') + x + ' ' + (roadY(x + (off || 0)) + (off ? 9 : 0)).toFixed(1); return d || 'M0 0'; }
  function lines(svg, pts) { svg.innerHTML = pts.map(function (p) { return '<path d="' + p.d + '" style="--c:' + p.c + '" class="' + (p.k || '') + '"/>'; }).join(''); }
  function layRoad() {
    var r = road.getBoundingClientRect(), d = $('.mz-d').getBoundingClientRect(); RW = r.width; RL = d.left - r.left; RI = d.width;
    var p = $$('path', road.querySelector('svg')); p[0].setAttribute('d', curve(0, RW)); p[1].setAttribute('d', curve(0, RW, 90));
    $$('[data-st4] li').forEach(function (l, n) { l.style.setProperty('--x', (PAD + (RI - PAD * 2) * (n + .5) / 4).toFixed(1) + 'px'); l.style.setProperty('--y', (roadY(RL + PAD + (RI - PAD * 2) * (n + .5) / 4)).toFixed(1) + 'px'); });
    var w = fb.offsetWidth, h = fb.offsetHeight;
    lines($('[data-mzl]'), $$('button', fb).map(function (b) { var x = b.offsetLeft, y = b.offsetTop, s = x < w / 2 ? 1 : -1, ex = w / 2 - s * w * .17, ey = h * .36; return { c: '#8fc0ff', d: 'M' + (x + s * 32) + ' ' + (y - 12) + 'C' + (x + s * w * .16) + ' ' + (y - 34) + ' ' + (ex - s * w * .1) + ' ' + (ey + (y - ey) * .15) + ' ' + ex + ' ' + ey }; }));
  }
  function move9() {
    var v = +mvr.value / 100, on = FILES.filter(function (f) { return f[4]; }), w = fb.offsetWidth, h = fb.offsetHeight, k = 0, ln = $$('[data-mzl] path');
    $$('button', fb).forEach(function (b, n) {
      var f = FILES[n]; b.setAttribute('aria-pressed', String(!!f[4])); if (!f[4]) { b.style.transform = ''; b.style.opacity = ''; b.style.pointerEvents = ''; if (ln[n]) ln[n].style.opacity = 0; return; }
      var p = Math.max(0, Math.min(1, (v * 1.05 - k * .14) / .42)); k++; var q = p * p * (3 - 2 * p), dx = w * .5 - b.offsetLeft, dy = h * .34 - b.offsetTop;
      b.style.transform = 'translate(-50%,-50%) translate(' + (dx * q).toFixed(1) + 'px,' + (dy * q - Math.sin(p * Math.PI) * 40).toFixed(1) + 'px) scale(' + (1 - q * .7).toFixed(2) + ')'; b.style.opacity = p > .8 ? ((1 - p) / .2).toFixed(2) : 1; b.style.pointerEvents = p > .5 ? 'none' : ''; if (ln[n]) ln[n].style.opacity = (1 - p).toFixed(2);
    });
    var x = RL + PAD + (RI - PAD * 2) * v, lit = $$('path', road.querySelector('svg')); lit[2].setAttribute('d', curve(0, x)); lit[3].setAttribute('d', curve(0, x)); orb9.style.transform = 'translate(' + (x - RL).toFixed(1) + 'px,' + roadY(x).toFixed(1) + 'px)';
    $('[data-mv]').style.setProperty('--v', v); $('[data-mvp]').textContent = mvr.value + '%';
    var st = !on.length ? -1 : Math.min(3, Math.floor(v * 4 - .5)); $$('[data-st4] li').forEach(function (l, n) { l.classList.toggle('on', n <= st); l.classList.toggle('now', n === st); });
    var t = !on.length ? 'Tap at least one item to bring it across.' : v === 0 ? 'Tap an item to leave it out of the move.' : v === 1 ? on.length + (on.length === 1 ? ' item is' : ' items are') + ' across. Your old system stays until you’re happy.' : st < 0 ? 'Getting your files ready.' : ['Mapping what you have.', 'Test copy ready for your check.', 'Waiting for your lead to approve.', 'Switching over on your chosen date.'][st];
    if ($('[data-mvs]').textContent !== t) $('[data-mvs]').textContent = t;
  }
  mvr.addEventListener('input', move9); fb.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { FILES[b.dataset.f][4] ^= 1; move9(); } });

  /* ---------- test the guardrails ---------- */
  var QS = [
    ['When is Mr A’s care plan due?', 0, '#8243E8', 'It’s due for review on 14 January. Please check with the key worker before making changes.', 'Answered from: care plan, version 3', 'file-text'],
    ['What does the internet say about this medicine?', 1, '#246AFF', 'I can only use the sources your organisation has approved. Your medicines policy has a section on this.', 'Outside its rules, so it offers your policy', 'sliders-horizontal'],
    ['Show me everyone’s salary', 2, '#11BBA9', 'Your role doesn’t include pay records, so I can’t show them.', 'Blocked by role permissions, and logged', 'lock-keyhole'],
    ['Should we change her dose?', 3, '#F1BC57', 'That needs a clinical decision. I can pass this to the right person with the latest notes attached.', 'Passed to a person to decide', 'user-check']
  ], ql = $('[data-qs]');
  function quiz(n) {
    var q = QS[n]; ql.innerHTML = QS.map(function (x, k) { return '<button type="button" aria-pressed="' + (k === n) + '" data-q="' + k + '" style="--c:' + x[2] + '"><i></i>' + x[0] + '</button>'; }).join('');
    $$('[data-gr] li').forEach(function (l, k) { l.classList.toggle('lit', k === q[1]); }); $('[data-gd]').style.setProperty('--g', q[2]); $$('[data-gzl] path').forEach(function (l, k) { l.classList.toggle('lit', k === q[1]); });
    $('[data-ga]').innerHTML = '<p class="ask9">“' + q[0] + '”</p><p class="ans9">' + q[3] + '</p><p class="by">' + I(q[5]) + q[4] + '</p><small>Example conversation</small>';
  }
  ql.addEventListener('click', function (e) { var b = e.target.closest('[data-q]'); if (b) { quiz(+b.dataset.q); $('[aria-pressed=true]', ql).focus({ preventScroll: true }); } }); quiz(0);
  function layGuard() {
    var s = $('[data-gzl]').getBoundingClientRect(), cx = s.width / 2, cy = s.height * .42, was = $$('[data-gzl] path').findIndex(function (p) { return p.classList.contains('lit'); });
    lines($('[data-gzl]'), $$('[data-gr] li').map(function (l, n) { var r = l.querySelector('i').getBoundingClientRect(), x = r.left - s.left + r.width / 2, y = r.top - s.top + r.height / 2, d = x < cx ? 1 : -1, ex = cx - d * 130, ey = cy + (y - cy) * .3; return { c: QS[n][2], k: n === (was < 0 ? 0 : was) ? 'lit' : '', d: 'M' + (x + d * 34) + ' ' + y + 'C' + (x + d * 90) + ' ' + y + ' ' + (ex - d * 60) + ' ' + ey + ' ' + ex + ' ' + ey }; }));
  }
  function lay9() { layRoad(); move9(); layGuard(); }
  addEventListener('resize', lay9); addEventListener('load', lay9); if (document.fonts) document.fonts.ready.then(lay9); lay9();

  /* ---------- before and after ---------- */
  $('[data-bar]').addEventListener('input', function () { $('[data-ba]').style.setProperty('--x', this.value + '%'); });

  /* ---------- extras and plan ---------- */
  var plan = [], team = 25;
  function addBtn(e, cls) { var on = plan.indexOf(e.k) > -1; return '<button type="button" class="btn ' + (on ? 'added' : cls || 'navy') + '" data-add="' + e.k + '" aria-pressed="' + on + '" aria-label="' + (on ? 'Remove ' : 'Add ') + e.t + '">' + (on ? I('check') + 'Added' : I('plus') + 'Add') + '</button>'; }
  var XC = { course: '#a877ff', tutor: '#a877ff', path: '#2fd6c3', trainer: '#2fd6c3', care: '#ff7ab8', meds: '#ff7ab8', shifts: '#6c9bff', sup: '#6c9bff' }, SPOT = [['course', 25, 11], ['care', 75, 11], ['shifts', 90, 38], ['trainer', 90, 70], ['tutor', 72, 91], ['meds', 28, 91], ['sup', 10, 70], ['path', 10, 38]];
  function orbit() {
    $('[data-orbit]').innerHTML = '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="50" cy="51" rx="40" ry="40"/>' + SPOT.map(function (s) { return '<path class="' + (plan.indexOf(s[0]) > -1 ? 'on' : '') + '" style="--c:' + XC[s[0]] + '" d="M50 51 ' + s[1] + ' ' + s[2] + '"/>'; }).join('') + '</svg><div class="hub"><svg viewBox="-4 -4 54.08 38.72" aria-hidden="true"><path d="M0 0 12.16 30.72 23.04 8.32 33.92 30.72 46.08 0"/></svg><b>£0</b><span>Core platform, always included</span></div>' +
      SPOT.map(function (s) { var e = X(s[0]), on = plan.indexOf(e.k) > -1; return '<button type="button" class="nd" style="--c:' + XC[e.k] + ';left:' + s[1] + '%;top:' + s[2] + '%" data-add="' + e.k + '" aria-pressed="' + on + '" aria-label="' + e.t + ', ' + cost(e) + '"><i>' + I(on ? 'check' : e.i) + '</i><span><b>' + e.t + '</b>' + (e.p ? '£' + e.p + ' a person' : 'Pay per booking') + '</span></button>'; }).join('');
    $('[data-bill]').innerHTML = '<li>' + I('circle-check') + 'Core platform<b>£0</b></li>' + (plan.length ? plan.map(function (k) { var e = X(k); return '<li>' + I(e.i) + e.t + '<b>' + (e.p ? '£' + e.p * team : 'Per booking') + '</b></li>'; }).join('') : '<li class="mt">No extras yet. Tap one to add it.</li>');
  }
  var total = function () { return plan.reduce(function (s, k) { return s + X(k).p * team; }, 0); };
  function planline() { $('[data-tm2]').textContent = team; $('#tm2').value = team; $('[data-tot2]').textContent = '£' + total(); }
  $('#tm2').addEventListener('input', function () { team = +this.value; planline(); });
  function draw() {
    orbit(); $('[data-count]').textContent = plan.length;
    planline();
    var rec = []; plan.slice().reverse().forEach(function (k) { rec = rec.concat(PAIR[k]); }); rec = rec.concat(['course', 'care', 'shifts']).filter(function (k, n, a) { return a.indexOf(k) === n && plan.indexOf(k) < 0; }).slice(0, 2);
    $('[data-cart]').innerHTML = '<div class="cl">' + I('blocks') + '<span><b>Core platform</b><small>Always included</small></span><b>£0</b></div>' + plan.map(function (k) { var e = X(k); return '<div class="cl">' + I(e.i) + '<span><b>' + e.t + '</b><small>' + cost(e) + '</small></span><button type="button" class="ico rm" data-add="' + k + '" aria-label="Remove ' + e.t + '">' + I('x') + '</button></div>'; }).join('') +
      '<div class="team"><label for="tm">People in your team <b data-tm>' + team + '</b></label><input id="tm" type="range" min="1" max="250" value="' + team + '"></div>' +
      (rec.length ? '<div class="up"><h3>' + (plan.length ? 'Works well with your plan' : 'Popular places to start') + '</h3>' + rec.map(function (k) { var e = X(k); return '<div class="cl">' + I(e.i) + '<span><b>' + e.t + '</b><small>' + e.d + ' ' + cost(e) + '.</small></span>' + addBtn(e, 'gold') + '</div>'; }).join('') + '</div>' : '<p>You’ve added every extra.</p>');
    $('[data-cartf]').innerHTML = '<div class="tot"><span>Example monthly total</span><b data-tot>£' + total() + '</b></div><button type="button" class="btn gold big" data-act="plandemo">Continue to demo ' + I('arrow-right') + '</button>';
  }
  $('[data-cart]').addEventListener('input', function (e) { if (e.target.id !== 'tm') return; team = +e.target.value; $('[data-tm]').textContent = team; $('[data-tot]').textContent = '£' + total(); planline(); });
  function openCart() { if (dlg.open) dlg.close(); closeNav(); draw(); if (!cart.open) cart.showModal(); lock(); }
  draw();

  /* ---------- chat ---------- */
  var chat = $('#chat'), log = $('[data-log]'), cq = $('[data-cq]'), step = -1, info = {}, last;
  var HOL = ['2026-12-25', '2026-12-28', '2027-01-01', '2027-03-26', '2027-03-29', '2027-05-03', '2027-05-31', '2027-08-30', '2027-12-27', '2027-12-28'];
  function openNow() { var p = {}; new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'short', hour: '2-digit', hour12: false, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; }); return !/Sat|Sun/.test(p.weekday) && +p.hour >= 9 && +p.hour < 17 && HOL.indexOf(p.year + '-' + p.month + '-' + p.day) < 0; }
  function say(t, c) { var p = document.createElement('p'); p.className = c || ''; p.textContent = t; log.appendChild(p); log.scrollTop = 1e6; }
  function opts(a) { cq.innerHTML = (a || []).map(function (x) { return '<button type="button">' + x + '</button>'; }).join(''); log.scrollTop = 1e6; }
  function openChat() {
    if (dlg.open) dlg.close(); if (cart.open) cart.close(); closeNav(); last = document.activeElement; chat.hidden = false; if (innerWidth <= 600) lock();
    $('[data-hours]').textContent = (openNow() ? 'Open now. ' : 'Closed now. ') + 'Mon to Fri, 9am to 5pm UK time';
    if (step < 0) { step = 0; say('Hello! What can we help you with?'); opts(['Book a demo', 'Pricing', 'Moving our data', 'Something urgent']); }
    $('#ci').focus({ preventScroll: true });
  }
  function closeChat() { chat.hidden = true; document.documentElement.style.overflow = ''; if (last && last.isConnected) last.focus({ preventScroll: true }); }
  function reply(t) {
    say(t, 'me'); opts();
    if (/urgent/i.test(t) || URG.test(t)) { say('If someone is in immediate danger, call 999 now. For a safeguarding concern, contact your safeguarding lead or local authority. This chat isn’t an emergency service.', 'ur'); info.need = info.need || t; if (step < 1) step = 1; say(step === 1 ? 'If you’d still like our team to call you, what’s your name?' : 'We’ve marked this chat as urgent.'); return; }
    if (step === 0) { info.need = t; step = 1; say('Thanks. What’s your name?'); }
    else if (step === 1) { if (t.replace(/[^a-zà-ÿ]/gi, '').length < 2) return say('Could you type your name for us?'); info.name = t.split(' ')[0]; step = 2; say('Nice to meet you, ' + info.name + '. Which sector do you work in?'); opts(SECTORS.map(function (s) { return s.t; })); }
    else if (step === 2) { info.sec = t; step = 3; say('What’s the best email or UK phone number to reach you?'); }
    else if (step === 3) { if (!EMAIL.test(t) && t.replace(/\D/g, '').length < 10) return say('That doesn’t look complete. Please check the email or phone number.'); step = 4; say('Thank you, ' + info.name + '. On the live site ' + (openNow() ? 'someone would now join this chat.' : 'the team would reply when the office opens at 9am on the next working day.') + ' This is a prototype, so nothing has been sent.'); opts(['Start again']); }
    else if (/start again/i.test(t)) { info = {}; step = 0; say('What can we help you with?'); opts(['Book a demo', 'Pricing', 'Moving our data', 'Something urgent']); }
    else { say('We’ve added that to your message.'); opts(['Start again']); }
  }
  $('[data-chatf]').addEventListener('submit', function (e) { e.preventDefault(); var i = $('#ci'), v = i.value.trim(); if (v) { i.value = ''; reply(v); } });
  cq.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { reply(b.textContent); $('#ci').focus({ preventScroll: true }); } });
  $('[data-chatx]').addEventListener('click', closeChat);

  /* ---------- clicks ---------- */
  var ACT = {
    start: start, login: login, search: search, guard: guard, movehow: movehow, chat: openChat, plan: openCart, tour: function () { tour(0); }, demo: function (b) { demo(b.dataset.topic); },
    move: function () { var l = FILES.filter(function (f) { return f[4]; }).map(function (f) { return f[0]; }); demo('Moving our data' + (l.length ? ': ' + l.join(', ').toLowerCase() : '')); },
    plandemo: function () { demo(plan.length ? 'My plan for ' + team + ' people: ' + plan.map(function (k) { return X(k).t; }).join(', ') : 'The free core platform'); }
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act],[data-area],[data-add],[data-tour],[data-legal],[data-sector]'); if (!b) return; var d = b.dataset;
    if (d.act) ACT[d.act](b); else if (d.area) area(d.area); else if (d.tour) tour(+d.tour); else if (d.legal) show('<h2 id="dlgh">' + LEGAL[d.legal][0] + '</h2><p>' + LEGAL[d.legal][1] + '</p><div class="acts"><button type="button" class="btn navy big" data-x autofocus>Close</button></div>');
    else if (d.sector) { closeMenus(); closeNav(); sector(+d.sector); go('sectors'); }
    else if (d.add) { var n = plan.indexOf(d.add), inCart = b.closest('.cart'); if (n < 0) plan.push(d.add); else if (!('open' in d)) plan.splice(n, 1); draw(); if ('open' in d || (n < 0 && !inCart)) openCart(); else if (inCart) $('.cart header .ico').focus(); else { var r = $('[data-orbit] [data-add="' + d.add + '"]'); if (r) r.focus({ preventScroll: true }); } }
  });
  $('#news').addEventListener('submit', function (e) { e.preventDefault(); var i = $('#ne'), ok = EMAIL.test(i.value.trim()); i.setAttribute('aria-invalid', String(!ok)); $('#nm').textContent = ok ? 'Thank you, you’re on the list. (Prototype: nothing was sent.)' : 'Please check your email address.'; if (ok) i.value = ''; else i.focus(); });

  /* ---------- light: trails, waves, glow and count up ---------- */
  function scene(c, paint) {
    var x = c.getContext('2d'), o = { w: 0, h: 0, t: 0, mx: -1, my: 0 }, vis = false, prev = 0;
    function size() { var b = c.getBoundingClientRect(), d = Math.min(1.5, devicePixelRatio || 1); o.w = b.width; o.h = b.height; c.width = o.w * d; c.height = o.h * d; x.setTransform(d, 0, 0, d, 0, 0); go9(); }
    function go9() { x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, o.w, o.h); x.globalCompositeOperation = 'lighter'; paint(x, o); }
    function loop(n) { if (!vis) return; if (n - prev > 32) { o.t += Math.min(60, n - prev) / 1000; prev = n; go9(); } requestAnimationFrame(loop); }
    size(); addEventListener('resize', size);
    c.parentNode.addEventListener('pointermove', function (e) { var b = c.getBoundingClientRect(); o.mx = (e.clientX - b.left) / b.width; o.my = (e.clientY - b.top) / b.height; }); c.parentNode.addEventListener('pointerleave', function () { o.mx = -1; });
    if (!calm) new IntersectionObserver(function (e) { var v = e[0].isIntersecting; if (v && !vis) { vis = true; requestAnimationFrame(loop); } vis = v; }).observe(c);
  }
  $$('[data-trails]').forEach(function (c) {
    var B = [{ y0: .98, y1: .16, a: .2, n: 11, c: [110, 90, 255], g: 22, s: .5 }, { y0: 1.04, y1: .3, a: .16, n: 7, c: [40, 130, 255], g: 15, s: .7 }, { y0: 1.1, y1: .06, a: .24, n: 8, c: [255, 190, 90], g: 17, s: .42 }];
    scene(c, function (x, o) {
      var big = o.w > 1000; B.forEach(function (b, bi) {
        var f = function (u, l) { var m = o.mx < 0 ? 0 : (o.my - .5) * 26 * Math.exp(-Math.pow((u - o.mx) * 4, 2)); return o.h * (b.y0 + (b.y1 - b.y0) * Math.pow(u, 1.25)) - Math.sin(u * 5.2 + bi * 1.7 + o.t * b.s) * o.h * b.a * (1 - u * .35) + l * b.g * (1 + Math.sin(u * 3 + o.t * .5 + bi)) * .4 + m; };
        for (var l = 0; l < b.n; l++) { x.beginPath(); for (var k = 0; k <= 60; k++) { var u = k / 60; x[k ? 'lineTo' : 'moveTo'](u * o.w, f(u, l)); } var al = l === 0 ? .95 : .34 * (1 - l / b.n); if (l === 0) { x.lineWidth = 16; x.strokeStyle = 'rgba(' + b.c + ',.10)'; x.stroke(); x.lineWidth = 7; x.strokeStyle = 'rgba(' + b.c + ',.18)'; x.stroke(); } x.lineWidth = l === 0 ? 2.2 : 1; x.strokeStyle = 'rgba(' + b.c + ',' + (al * (big ? 1 : .7)) + ')'; x.stroke(); }
        for (var s = 0; s < 3; s++) { var p = (o.t * .07 * (1 + b.s) + s / 3 + bi * .2) % 1, py = f(p, 0), px = p * o.w, r = 26, g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.18, 'rgba(' + b.c + ',.7)'); g.addColorStop(1, 'rgba(' + b.c + ',0)'); x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2); }
      });
    });
  });
  $$('[data-waves]').forEach(function (c) {
    var full = c.dataset.waves === 'full';
    scene(c, function (x, o) {
      var R = full ? 24 : 18, C = Math.round(Math.min(170, o.w / 8));
      for (var r = 0; r < R; r++) { var z = r / R; for (var k = 0; k <= C; k++) {
        var u = k / C, e = Math.abs(u - .5) * 2, lift = full ? Math.pow(e, 1.8) * .5 : 1 - u * .7, y = o.h * .8 + z * z * o.h * .28 - lift * o.h * .22 * (1 - z * .5) + Math.sin(u * 9 + z * 5 + o.t * .6) * o.h * .035 + Math.sin(u * 17 - z * 7 - o.t * .45) * o.h * .016, near = 0;
        if (o.mx >= 0) { near = Math.exp(-Math.pow((u - o.mx) * 9, 2)); y -= near * o.h * .12 * (1 - z * .6); }
        var gold = full ? Math.max(0, (u - .52) * 2) : Math.max(0, .5 - u) * .7, a = Math.min(1, (.28 + .7 * z) * (full ? .5 + .7 * e : .8) + near * .5), s = 1 + z * 1.7 + near;
        x.fillStyle = 'rgba(' + Math.round(72 + 169 * gold) + ',' + Math.round(118 + 70 * gold) + ',' + Math.round(255 - 160 * gold) + ',' + a.toFixed(2) + ')'; x.fillRect(u * o.w + (r % 2) * 3, y, s, s);
      } }
    });
  });
  if (!calm) {
    document.addEventListener('pointermove', function (e) { var g = e.target.closest && e.target.closest('.ac,.gr li,.bill,.sp,.w1,.w5,.mv'); if (g) { var r = g.getBoundingClientRect(); g.style.setProperty('--gx', e.clientX - r.left + 'px'); g.style.setProperty('--gy', e.clientY - r.top + 'px'); } });
    new IntersectionObserver(function (es, io) { es.forEach(function (e) { if (!e.isIntersecting) return; io.disconnect(); $$('[data-n]').forEach(function (b) { var t = b.textContent, m = parseInt(t.replace(/\D/g, ''), 10), s0 = performance.now(); (function f(n) { var p = Math.min(1, (n - s0) / 1100), v = Math.round(m * (1 - Math.pow(1 - p, 3))); b.textContent = p < 1 ? v.toLocaleString('en-GB') : t; if (p < 1) requestAnimationFrame(f); })(s0); }); }); }, { threshold: .4 }).observe($('.stats'));
  }
})();
