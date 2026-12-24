/* Workiverse version 3, shared by every page. Prototype: nothing typed here is sent. Your plan is remembered in this browser tab only. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var I = function (n) { return '<svg class="i" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ROOT = document.documentElement.getAttribute('data-root') || '';
  var L = function (p) { return ROOT + p; };
  var mem = { get: function (k) { try { return sessionStorage.getItem('wv-' + k); } catch (e) { return null; } }, set: function (k, v) { try { sessionStorage.setItem('wv-' + k, v); } catch (e) {} } };
  var toDemo = function (t) { mem.set('topic', t || ''); location.href = L('book-a-demo/'); };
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
  var AREAS = { learning: 'AI Learning & Development', people: 'People & Workforce (HR)', booking: 'Training & Booking', care: 'Care & Service Management' };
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

  /* ---------- search ---------- */
  function search() {
    var all = SECTORS.map(function (s) { return [s.t, s.i, s.k + '/']; }).concat([['The whole platform', 'layers', 'platform/'], ['AI Learning & Development: courses and certificates', 'graduation-cap', 'learning/'], ['People & Workforce: HR, rota, shifts and leave', 'users', 'people/'], ['Training & Booking: trainers and sessions', 'calendar-check', 'booking/'], ['Care & Service Management: care plans and records', 'heart-handshake', 'care/'], ['Ask Workiverse AI', 'sparkles', 'ask-ai/'], ['AI safety guardrails', 'shield-check', 'ai-safety/'], ['How our AI answers', 'book-open', 'how-ai-answers/'], ['Role-based access: who can see what', 'user-check', 'role-based-access/'], ['API – Migration: move your data', 'waypoints', 'api-migration/'], ['Pricing and cost', 'blocks', 'pricing/'], ['Take the tour', 'compass', 'tour/'], ['Product news', 'bell', 'product-news/'], ['Contact the team', 'message-circle', 'contact/'], ['Book a demo', 'calendar-days', 'book-a-demo/'], ['Create an account', 'user-check', 'get-started/'], ['Log in', 'key-round', 'log-in/'], ['All nine sectors', 'users-round', 'sectors/'], ['Privacy', 'lock-keyhole', 'privacy/'], ['Terms', 'scroll', 'terms/'], ['Accessibility', 'users', 'accessibility/']], EXTRAS.map(function (e) { return ['Extra: ' + e.t, e.i, 'extras/#' + e.k]; }));
    show('<h2 id="dlgh">Search</h2><p>Find any page on this site.</p><label class="vh" for="sq">Search</label><input class="srch" id="sq" style="margin-top:16px" placeholder="Try “medication” or “fostering”" autocomplete="off" autofocus><div class="res" aria-live="polite"></div>');
    var q = $('#sq'), draw = function () {
      var v = q.value.trim().toLowerCase(), r = all.filter(function (a) { return a[0].toLowerCase().indexOf(v) > -1; }).slice(0, 6);
      $('.res', box).innerHTML = r.length ? r.map(function (a) { return '<a href="' + L(a[2]) + '">' + I(a[1]) + esc(a[0]) + '</a>'; }).join('') : '<p>No match for “' + esc(q.value) + '”. <button type="button" data-act="chat" style="display:inline;padding:0;text-decoration:underline">Ask the team</button></p>';
    };
    q.addEventListener('input', draw); draw();
    $('.res', box).addEventListener('click', function (e) { if (e.target.closest('a')) dlg.close(); });
  }

  /* ---------- menus ---------- */
  var nav = $('#nav'), burger = $('.burger');
  function closeMenus(x) { $$('.dd.open').forEach(function (d) { if (d !== x) { d.classList.remove('open'); $('button', d).setAttribute('aria-expanded', 'false'); } }); }
  function closeNav() { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  $$('.dd').forEach(function (d) { $('button', d).addEventListener('click', function () { closeMenus(d); this.setAttribute('aria-expanded', String(d.classList.toggle('open'))); }); });
  burger.addEventListener('click', function () { var h = $('.hd').getBoundingClientRect().bottom; nav.style.top = innerWidth <= 1120 ? h + 'px' : ''; this.setAttribute('aria-expanded', String(nav.classList.toggle('open'))); });
  document.addEventListener('click', function (e) { if (!e.target.closest('.dd')) closeMenus(); if (e.target.closest('.menu a,.nav>a')) { closeMenus(); closeNav(); } });
  document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; var o = $('.dd.open'); if (o) { closeMenus(); $('button', o).focus(); } else if (nav.classList.contains('open')) { closeNav(); burger.focus(); } else if (!chat.hidden && !dlg.open && !cart.open) closeChat(); });
  addEventListener('resize', function () { if (innerWidth > 1120) { closeNav(); nav.style.top = ''; } });

  /* ---------- ask ---------- */
  var URG = /safeguard|abuse|hurt|harm|suicid|danger|missing child|missing person|emergency|unsafe|assault|999/i;
  var ANS = [
    [/care ?plan|care package/i, 'Create a care plan', ['Choose the person and the template your team has approved.', 'Workiverse AI drafts it from the assessment, and shows its sources.', 'The key worker checks it, edits it and signs it off.'], 'See care records', 'care/'],
    [/migrat|import|move (our|my)|transfer|api|integrat|connect/i, 'Migrate your data', ['Tell us what you use now and what should come across.', 'Check a test copy before anything goes live.', 'Approve the date, then switch over.'], 'Plan my move', 'api-migration/#plan'],
    [/trainer|book|session|venue/i, 'Book a trainer', ['Pick the subject, the date and online or at your venue.', 'Compare trainers and send a request.', 'Attendance and certificates go to each person’s record.'], 'See booking', 'booking/'],
    [/train|course|learn|cpd|certificat|induction/i, 'Set up staff training', ['Choose who it’s for: a role, a team or new starters.', 'Pick a course, or let AI draft one from your policy.', 'You approve it, then it’s assigned with reminders.'], 'See AI learning', 'learning/'],
    [/rota|shift|leave|holiday|recruit|hr|staff|supervis|people/i, 'Manage your people', ['Add your team and their roles.', 'Plan shifts and leave on one calendar.', 'Supervision and reviews get their own reminders.'], 'See people and HR', 'people/'],
    [/medic|incident|inspect|record|daily note/i, 'Keep records ready for inspection', ['Staff record notes, medicines and incidents as they happen.', 'A manager reviews and signs off.', 'Evidence is grouped so it’s ready to share.'], 'See care records', 'care/'],
    [/price|cost|free|£|pay|how much/i, 'What it costs', ['The core platform is £0.', 'Add only the extras you need, each with a clear price.', 'See your example monthly total before you decide.'], 'Build your plan', 'pricing/#build']
  ];
  var ans = $('#answer');
  function ask(q) {
    q = q.trim(); ans.hidden = false; ans.className = 'answer';
    if (!q) { ans.innerHTML = '<h3>What do you need help with?</h3><p>Type a few words above, or pick one of the examples.</p>'; return $('#askq').focus(); }
    if (URG.test(q)) { ans.classList.add('urgent'); ans.innerHTML = '<h3>This may need a person straight away</h3><p>If someone is in immediate danger, call 999. For a safeguarding concern, follow your organisation’s procedure and contact your safeguarding lead or local authority.</p><button type="button" class="btn navy big" data-act="chat">Chat with the team</button>'; return; }
    var a = ANS.filter(function (x) { return x[0].test(q); })[0];
    if (!a) { ans.innerHTML = '<h3>Let’s get a person to help with that</h3><p>We don’t have an example answer for “' + esc(q) + '” in this prototype.</p><button type="button" class="btn navy big" data-act="chat">Chat with the team</button>'; return; }
    ans.innerHTML = '<p class="k">Example answer</p><h3>' + a[1] + '</h3><ol>' + a[2].map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol><a class="btn gold big" href="' + L(a[4]) + '">' + a[3] + ' ' + I('arrow-right') + '</a><small>A person reviews anything about care or safeguarding.</small>';
  }
  if ($('#askform')) {
  $('#askform').addEventListener('submit', function (e) { e.preventDefault(); ask($('#askq').value || $('#askq').dataset.full || $('#askq').placeholder); });
  $('[data-askchips]').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { $('#askq').value = b.textContent; ask(b.textContent); } });
  $$('[data-askthis]').forEach(function (b) { b.addEventListener('click', function () { $('#askq').value = b.dataset.askthis; ask(b.dataset.askthis); $('#ask').scrollIntoView({ block: 'center' }); }); });
  }

  /* ---------- rows of photo cards ---------- */
  var railbox = $('[data-rail]');
  if (railbox) (function (rail) {
  function railstate() { var c = $$('li', rail), w = c[1].offsetLeft - c[0].offsetLeft, v = Math.max(1, Math.round(rail.clientWidth / w)), f = Math.min(Math.round(rail.scrollLeft / w), c.length - v); $('[data-rc]').textContent = 'Showing ' + (f + 1) + (v > 1 ? '–' + (f + v) : '') + ' of ' + c.length; $('[data-rp]').disabled = f < 1; $('[data-rn]').disabled = f >= c.length - v; return { w: w, v: v, f: f }; }
  function slide(d) { var r = railstate(); rail.scrollTo({ left: (r.f + d * r.v) * r.w, behavior: calm ? 'auto' : 'smooth' }); }
  $('[data-rp]').addEventListener('click', function () { slide(-1); }); $('[data-rn]').addEventListener('click', function () { slide(1); });
  rail.addEventListener('scroll', function () { clearTimeout(rail.t); rail.t = setTimeout(railstate, 60); }); addEventListener('resize', railstate); railstate();
  })(railbox);

  /* ---------- move steps ---------- */
  $$('[data-st]').forEach(function (b) { b.addEventListener('click', function () { $$('[data-st]').forEach(function (x) { x.setAttribute('aria-expanded', String(x === b)); x.closest('li').classList.toggle('on', x === b); }); $('[data-sn]').textContent = 'Step ' + (+b.dataset.st + 1); $('[data-stt]').textContent = $('b', b).textContent; }); });

  /* ---------- email bars ---------- */
  $$('[data-mail]').forEach(function (f) { f.addEventListener('submit', function (e) { e.preventDefault(); var i = $('input', f), ok = EMAIL.test(i.value.trim()); i.setAttribute('aria-invalid', String(!ok)); f.nextElementSibling.textContent = ok ? '' : 'Please check your email address, for example you@organisation.co.uk.'; if (!ok) return i.focus(); mem.set('email', i.value.trim()); location.href = L('get-started/'); }); });

  /* ---------- extras and plan ---------- */
  var plan = (mem.get('plan') || '').split(',').filter(X), team = +mem.get('team') || 25;
  function keep() { mem.set('plan', plan.join(',')); mem.set('team', team); document.dispatchEvent(new CustomEvent('wv:plan')); }
  function addBtn(e, cls) { var on = plan.indexOf(e.k) > -1; return '<button type="button" class="btn ' + (on ? 'added' : cls || 'navy') + '" data-add="' + e.k + '" aria-pressed="' + on + '" aria-label="' + (on ? 'Remove ' : 'Add ') + e.t + '">' + (on ? I('check') + 'Added' : I('plus') + 'Add') + '</button>'; }
  var cat = 'All', pg = 0;
  function extras() {
    if (!$('[data-xs]')) return;
    var a = EXTRAS.filter(function (e) { return cat === 'All' || e.c === cat; }), n = innerWidth > 1120 ? 4 : innerWidth > 600 ? 2 : 1, m = Math.ceil(a.length / n) - 1; pg = Math.max(0, Math.min(pg, m));
    $('[data-pills]').innerHTML = ['All', 'Learning', 'Care', 'People'].map(function (c) { return '<button type="button" data-cat="' + c + '" aria-pressed="' + (c === cat) + '">' + c + '</button>'; }).join('');
    var v = a.slice(pg * n, pg * n + n), f = pg * n + 1, l = pg * n + v.length;
    $('[data-xs]').innerHTML = v.map(function (e) { var on = plan.indexOf(e.k) > -1; return '<article class="xc' + (on ? ' on' : '') + '"><a href="' + L('extras/#' + e.k) + '" tabindex="-1" aria-hidden="true"><img src="' + ROOT + 'img/x-' + e.k + '.jpg" alt="' + ALT[e.k] + '" width="720" height="540"></a><h3><a href="' + L('extras/#' + e.k) + '">' + e.t + '</a></h3><p>' + e.d + '</p><div><b>' + (e.p ? '£' + e.p : 'Per booking') + '</b><small>' + (e.p ? 'a person, a month' : 'pay as you go') + '</small>' + addBtn(e, 'line') + '</div></article>'; }).join('');
    $('[data-xc]').textContent = 'Showing ' + f + (l > f ? '–' + l : '') + ' of ' + a.length; $('[data-xp]').disabled = pg < 1; $('[data-xn]').disabled = pg >= m;
  }
  if ($('[data-xs]')) {
  $('[data-pills]').addEventListener('click', function (e) { var b = e.target.closest('[data-cat]'); if (b) { cat = b.dataset.cat; pg = 0; extras(); $('[data-cat="' + cat + '"]').focus(); } });
  $('[data-xp]').addEventListener('click', function () { pg--; extras(); }); $('[data-xn]').addEventListener('click', function () { pg++; extras(); });
  }
  var vw = innerWidth; addEventListener('resize', function () { if (innerWidth !== vw) { vw = innerWidth; extras(); } });
  var BUN = { learning: ['course', 'tutor', 'path'], care: ['care', 'meds', 'shifts'], all: EXTRAS.map(function (e) { return e.k; }) };
  $$('[data-bundle]').forEach(function (b) { b.addEventListener('click', function () { plan = BUN[b.dataset.bundle].slice(); openCart(); }); });
  var total = function () { return plan.reduce(function (s, k) { return s + X(k).p * team; }, 0); };
  function planline() { if ($('[data-tline]')) $('[data-tline]').textContent = plan.length ? 'Example total: £' + total() + ' a month for ' + team + (team === 1 ? ' person' : ' people') : 'Example prices, per month. To be confirmed before launch.'; }
  function draw() {
    keep(); extras(); $('[data-count]').textContent = plan.length;
    planline();
    var rec = []; plan.slice().reverse().forEach(function (k) { rec = rec.concat(PAIR[k]); }); rec = rec.concat(['course', 'care', 'shifts']).filter(function (k, n, a) { return a.indexOf(k) === n && plan.indexOf(k) < 0; }).slice(0, 2);
    $('[data-cart]').innerHTML = '<div class="cl">' + I('blocks') + '<span><b>Core platform</b><small>Always included</small></span><b>£0</b></div>' + plan.map(function (k) { var e = X(k); return '<div class="cl">' + I(e.i) + '<span><a href="' + L('extras/#' + k) + '"><b>' + e.t + '</b></a><small>' + cost(e) + '</small></span><button type="button" class="ico rm" data-add="' + k + '" aria-label="Remove ' + e.t + '">' + I('x') + '</button></div>'; }).join('') +
      '<div class="team"><label for="tm">People in your team <b data-tm>' + team + '</b></label><input id="tm" type="range" min="1" max="250" value="' + team + '"></div>' +
      (rec.length ? '<div class="up"><h3>' + (plan.length ? 'Works well with your plan' : 'Popular places to start') + '</h3>' + rec.map(function (k) { var e = X(k); return '<div class="cl">' + I(e.i) + '<span><a href="' + L('extras/#' + k) + '"><b>' + e.t + '</b></a><small>' + e.d + ' ' + cost(e) + '.</small></span>' + addBtn(e, 'gold') + '</div>'; }).join('') + '</div>' : '<p>You’ve added every extra.</p>');
    $('[data-cartf]').innerHTML = '<div class="tot"><span>Example monthly total</span><b data-tot>£' + total() + '</b></div><button type="button" class="btn gold big" data-act="plandemo">Continue to demo ' + I('arrow-right') + '</button>';
  }
  $('[data-cart]').addEventListener('input', function (e) { if (e.target.id !== 'tm') return; team = +e.target.value; $('[data-tm]').textContent = team; $('[data-tot]').textContent = '£' + total(); planline(); keep(); });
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
  var ACT = { search: search, chat: openChat, plan: openCart, demo: function (b) { toDemo(b.dataset.topic); }, plandemo: function () { toDemo('My plan'); } };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act],[data-add],[data-kit]'); if (!b) return; var d = b.dataset;
    if (d.act) { if (ACT[d.act]) { e.preventDefault(); ACT[d.act](b); } }
    else if (d.kit) { d.kit.split(',').forEach(function (k) { if (plan.indexOf(k) < 0) plan.push(k); }); openCart(); }
    else if (d.add) { var n = plan.indexOf(d.add), inCart = b.closest('.cart'); if (n < 0) plan.push(d.add); else plan.splice(n, 1); draw(); if (n < 0 && !inCart && !('quiet' in d)) openCart(); else if (inCart) $('.cart header .ico').focus(); else { var r = $('[data-xs] [data-add="' + d.add + '"]'); if (r && b.closest('[data-xs]')) r.focus({ preventScroll: true }); } }
  });
  cart.addEventListener('click', function (e) { if (e.target.closest('a')) cart.close(); });
  $('#news').addEventListener('submit', function (e) { e.preventDefault(); var i = $('#ne'), ok = EMAIL.test(i.value.trim()); i.setAttribute('aria-invalid', String(!ok)); $('#nm').textContent = ok ? 'Thank you, you’re on the list. (Prototype: nothing was sent.)' : 'Please check your email address.'; if (ok) i.value = ''; else i.focus(); });

  /* ---------- used by the inner pages ---------- */
  window.WV = { $: $, $$: $$, I: I, esc: esc, L: L, mem: mem, EMAIL: EMAIL, EXTRAS: EXTRAS, X: X, cost: cost, SECTORS: SECTORS, openChat: openChat, openNow: openNow, openCart: openCart, show: show, urgent: URG, calm: calm, has: function (k) { return plan.indexOf(k) > -1; }, plan: function () { return plan.slice(); }, team: function (n) { if (n) { team = n; draw(); } return team; }, total: total };

  /* ---------- quiet motion: sections settle in once ---------- */
  if (!calm) { document.documentElement.classList.add('mo'); var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -12% 0px' }); $$('main > section').forEach(function (x) { io.observe(x); }); }
})();
