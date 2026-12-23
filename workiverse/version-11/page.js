/* Workiverse version 11, photo and glow. Prototype: nothing typed here is sent or saved. */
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
  var ALT = { course: 'A trainer presenting beside a screen', care: 'A nurse in blue scrubs', shifts: 'A manager checking a tablet by a planning board', trainer: 'A smiling trainer with her arms folded in a classroom', tutor: 'A student with headphones holding a red folder', meds: 'A smiling nurse opening a door', sup: 'Two colleagues talking on a sofa', path: 'A smiling woman with a phone and a laptop' };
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
    $('.res', box).addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (!b) return; var k = b.dataset.k, v = b.dataset.v; if (k === 'area') return area(v); dlg.close(); if (k === 'act') return openChat(); if (k === 'sector') { sector(+v); return $('[data-win="' + SECTORS[cur].k + '"]').scrollIntoView({ block: 'center', inline: 'nearest' }); } go(v); });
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
    ans.innerHTML = '<p class="k">Example answer</p><h3>' + a[1] + '</h3><ol>' + a[2].map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol><button type="button" class="btn gold big" data-' + a[4] + '="' + a[5] + '">' + a[3] + ' ' + I('arrow-right') + '</button><small>A person reviews anything about care or safeguarding.</small>';
  }
  $('#askform').addEventListener('submit', function (e) { e.preventDefault(); ask($('#askq').value || $('#askq').dataset.full || $('#askq').placeholder); });
  $('[data-askchips]').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { $('#askq').value = b.textContent; ask(b.textContent); } });

  /* ---------- sectors: a row of photo cards ---------- */
  var cur = 0, rail = $('[data-rail]');
  function railstate() { var c = $$('li', rail), w = c[1].offsetLeft - c[0].offsetLeft, v = Math.max(1, Math.round(rail.clientWidth / w)), f = Math.min(Math.round(rail.scrollLeft / w), c.length - v); $('[data-rc]').textContent = 'Showing ' + (f + 1) + (v > 1 ? '–' + (f + v) : '') + ' of ' + c.length; $('[data-rp]').disabled = f < 1; $('[data-rn]').disabled = f >= c.length - v; return { w: w, v: v, f: f }; }
  function slide(d) { var r = railstate(); rail.scrollTo({ left: (r.f + d * r.v) * r.w, behavior: calm ? 'auto' : 'smooth' }); }
  $('[data-rp]').addEventListener('click', function () { slide(-1); }); $('[data-rn]').addEventListener('click', function () { slide(1); });
  rail.addEventListener('scroll', function () { clearTimeout(rail.t); rail.t = setTimeout(railstate, 60); }); addEventListener('resize', railstate); railstate();
  function sector(n) { cur = n; $$('[data-win]').forEach(function (w) { w.classList.toggle('lit', w.dataset.win === SECTORS[n].k); }); var c = $$('li', rail); rail.scrollLeft = c[n].offsetLeft - c[0].offsetLeft; railstate(); }
  function sectorbox(n) { cur = n; var a = SECTORS[n]; show('<img class="sbi" src="img/' + a.k + '.jpg" alt="' + a.alt + '"><h2 id="dlgh">' + a.t + '</h2><p><b>' + a.h + '</b> ' + a.d + '</p><ul class="tk">' + a.l.map(function (l) { return '<li>' + I(l[0]) + l[1] + '</li>'; }).join('') + '</ul><div class="acts"><button type="button" class="btn gold big" data-act="demo" data-topic="Workiverse for ' + a.t + '" autofocus>Book a demo</button><button type="button" class="btn lite big" data-act="start">Get started free</button></div>'); }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-sec]'); if (b) sectorbox(+b.dataset.sec); });

  /* ---------- move steps ---------- */
  $$('[data-st]').forEach(function (b) { b.addEventListener('click', function () { $$('[data-st]').forEach(function (x) { x.setAttribute('aria-expanded', String(x === b)); x.closest('li').classList.toggle('on', x === b); }); $('[data-sn]').textContent = 'Step ' + (+b.dataset.st + 1); $('[data-stt]').textContent = $('b', b).textContent; }); });

  /* ---------- email bars ---------- */
  $$('[data-mail]').forEach(function (f) { f.addEventListener('submit', function (e) { e.preventDefault(); var i = $('input', f), ok = EMAIL.test(i.value.trim()); i.setAttribute('aria-invalid', String(!ok)); f.nextElementSibling.textContent = ok ? '' : 'Please check your email address, for example you@organisation.co.uk.'; if (!ok) return i.focus(); start(); $('[name=email]', box).value = i.value.trim(); }); });

  /* ---------- extras and plan ---------- */
  var plan = [], team = 25;
  function addBtn(e, cls) { var on = plan.indexOf(e.k) > -1; return '<button type="button" class="btn ' + (on ? 'added' : cls || 'navy') + '" data-add="' + e.k + '" aria-pressed="' + on + '" aria-label="' + (on ? 'Remove ' : 'Add ') + e.t + '">' + (on ? I('check') + 'Added' : I('plus') + 'Add') + '</button>'; }
  var cat = 'All', pg = 0;
  function extras() {
    var a = EXTRAS.filter(function (e) { return cat === 'All' || e.c === cat; }), n = innerWidth > 1120 ? 4 : innerWidth > 600 ? 2 : 1, m = Math.ceil(a.length / n) - 1; pg = Math.max(0, Math.min(pg, m));
    $('[data-pills]').innerHTML = ['All', 'Learning', 'Care', 'People'].map(function (c) { return '<button type="button" data-cat="' + c + '" aria-pressed="' + (c === cat) + '">' + c + '</button>'; }).join('');
    var v = a.slice(pg * n, pg * n + n), f = pg * n + 1, l = pg * n + v.length;
    $('[data-xs]').innerHTML = v.map(function (e) { var on = plan.indexOf(e.k) > -1; return '<article class="xc' + (on ? ' on' : '') + '"><img src="img/x-' + e.k + '.jpg" alt="' + ALT[e.k] + '" width="720" height="540"><h3>' + e.t + '</h3><p>' + e.d + '</p><div><b>' + (e.p ? '£' + e.p : 'Per booking') + '</b><small>' + (e.p ? 'a person, a month' : 'pay as you go') + '</small>' + addBtn(e, 'line') + '</div></article>'; }).join('');
    $('[data-xc]').textContent = 'Showing ' + f + (l > f ? '–' + l : '') + ' of ' + a.length; $('[data-xp]').disabled = pg < 1; $('[data-xn]').disabled = pg >= m;
  }
  $('[data-pills]').addEventListener('click', function (e) { var b = e.target.closest('[data-cat]'); if (b) { cat = b.dataset.cat; pg = 0; extras(); $('[data-cat="' + cat + '"]').focus(); } });
  $('[data-xp]').addEventListener('click', function () { pg--; extras(); }); $('[data-xn]').addEventListener('click', function () { pg++; extras(); });
  var vw = innerWidth; addEventListener('resize', function () { if (innerWidth !== vw) { vw = innerWidth; extras(); } });
  var BUN = { learning: ['course', 'tutor', 'path'], care: ['care', 'meds', 'shifts'], all: EXTRAS.map(function (e) { return e.k; }) };
  $$('[data-bundle]').forEach(function (b) { b.addEventListener('click', function () { plan = BUN[b.dataset.bundle].slice(); openCart(); }); });
  var total = function () { return plan.reduce(function (s, k) { return s + X(k).p * team; }, 0); };
  function planline() { $('[data-tline]').textContent = plan.length ? 'Example total: £' + total() + ' a month for ' + team + (team === 1 ? ' person' : ' people') : 'Example prices, per month. To be confirmed before launch.'; }
  function draw() {
    extras(); $('[data-count]').textContent = plan.length;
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
    move: function () { demo('Moving our data'); },
    plandemo: function () { demo(plan.length ? 'My plan for ' + team + ' people: ' + plan.map(function (k) { return X(k).t; }).join(', ') : 'The free core platform'); }
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act],[data-area],[data-add],[data-tour],[data-legal],[data-sector]'); if (!b) return; var d = b.dataset;
    if (d.act) ACT[d.act](b); else if (d.area) area(d.area); else if (d.tour) tour(+d.tour); else if (d.legal) show('<h2 id="dlgh">' + LEGAL[d.legal][0] + '</h2><p>' + LEGAL[d.legal][1] + '</p><div class="acts"><button type="button" class="btn navy big" data-x autofocus>Close</button></div>');
    else if (d.sector) { closeMenus(); closeNav(); sector(+d.sector); $('[data-win="' + SECTORS[cur].k + '"]').scrollIntoView({ block: 'center', inline: 'nearest' }); }
    else if (d.add) { var n = plan.indexOf(d.add), inCart = b.closest('.cart'); if (n < 0) plan.push(d.add); else if (!('open' in d)) plan.splice(n, 1); draw(); if ('open' in d || (n < 0 && !inCart)) openCart(); else if (inCart) $('.cart header .ico').focus(); else { var r = $('[data-xs] [data-add="' + d.add + '"]'); if (r) r.focus({ preventScroll: true }); } }
  });
  $('#news').addEventListener('submit', function (e) { e.preventDefault(); var i = $('#ne'), ok = EMAIL.test(i.value.trim()); i.setAttribute('aria-invalid', String(!ok)); $('#nm').textContent = ok ? 'Thank you, you’re on the list. (Prototype: nothing was sent.)' : 'Please check your email address.'; if (ok) i.value = ''; else i.focus(); });

  /* ---------- quiet motion: sections settle in once ---------- */
  if (!calm) { document.documentElement.classList.add('mo'); var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -12% 0px' }); $$('main > section').forEach(function (x) { io.observe(x); }); }
})();
