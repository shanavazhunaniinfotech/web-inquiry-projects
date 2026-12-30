/* Book A Trainer, Design 2: the sections shared by Home, Find training, How it works, Plans and FAQs.
   Your AI Training Assistant, Free Training Assistant, Trainers page, View Outcomes, Refer a trainer, offers and email sign-up, FAQ blocks.
   Loads after common.js and pages.js. Example content only: nothing typed or uploaded here is sent anywhere. */
(function () {
  'use strict';
  var BAT = window.BAT, G = BAT.pg, $ = G.$, $$ = G.$$, esc = G.esc, IC = G.IC, ROOT = BAT.app.replace(/app\/$/, ''), IMG = G.IMG;
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var ROLE = { org: ['Organisation', 'Find trainers and manage team training', 'signup/organisation'], trainer: ['Trainer', 'Deliver sessions and get paid', 'signup/individual/trainer'], learner: ['Learner', 'Book places and keep certificates', 'signup/individual/learner'] };
  var letters = function (s) { return (String(s).match(/[a-z]/gi) || []).length; };

  /* ---------- pop-up ---------- */
  var ov = null, last = null;
  function shut() { if (!ov) return; ov.remove(); ov = null; document.documentElement.classList.remove('b-lock'); if (last && last.focus) last.focus({ preventScroll: true }); }
  function dlg(label, html, cls) {
    if (!ov) last = document.activeElement; else ov.remove();
    ov = document.createElement('div'); ov.className = 'b-ov dl-ov'; ov.innerHTML = '<div class="b-modal dlg ' + (cls || '') + '" role="dialog" aria-modal="true" aria-label="' + esc(label) + '"><button type="button" class="b-x" data-shut aria-label="Close">' + IC.x + '</button>' + html + '</div>';
    document.body.appendChild(ov); document.documentElement.classList.add('b-lock');
    ov.addEventListener('mousedown', function (e) { if (e.target === ov) shut(); });
    ov.addEventListener('click', function (e) { if (e.target.closest('[data-shut],[data-add],[data-request],[data-only],[data-chat]')) shut(); });
    bind(ov); $('.b-x', ov).focus({ preventScroll: true }); return ov.firstChild;
  }
  document.addEventListener('keydown', function (e) {
    if (!ov) return;
    if (e.key === 'Escape') { e.stopImmediatePropagation(); shut(); return; }
    if (e.key === 'Tab') { var f = $$('button,a[href],input,select,textarea', ov).filter(function (x) { return x.offsetParent && !x.disabled; }), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  }, true);

  /* ---------- email first, then organisation, trainer or learner, then sign-up ---------- */
  function toApp(role, email) { try { sessionStorage.setItem('bat_start', email || ''); } catch (e) { } shut(); location.href = BAT.app + '#/' + ROLE[role][2]; }
  function choose(email) {
    var m = dlg('How will you use Book A Trainer?', '<div class="dlg-b"><h3>How will you use Book A Trainer?</h3><p>Choose one to carry on with <b>' + esc(email) + '</b>.</p><div class="dlg-r">' + ['org', 'trainer', 'learner'].map(function (k) { return '<button type="button" data-rl="' + k + '"><i class="it">' + IC[k] + '</i><b>' + ROLE[k][0] + '</b><small>' + ROLE[k][1] + '</small></button>'; }).join('') + '</div></div>', 'sm');
    m.addEventListener('click', function (e) { var b = e.target.closest('[data-rl]'); if (b) toApp(b.dataset.rl, email); });
  }
  function start(f) {
    var i = f.elements.email, pick = f.dataset.role || '';
    var er = document.createElement('p'); er.className = 'b-err'; er.hidden = true; er.setAttribute('role', 'alert'); er.id = 'e' + Math.random().toString(36).slice(2); i.setAttribute('aria-describedby', er.id); (i.closest('.ofs-f') || f).appendChild(er);
    f.addEventListener('click', function (e) { var b = e.target.closest('[data-pick]'); if (!b) return; pick = pick === b.dataset.pick ? '' : b.dataset.pick; $$('[data-pick]', f).forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.pick === pick); }); });
    i.addEventListener('input', function () { er.hidden = true; i.removeAttribute('aria-invalid'); });
    f.addEventListener('submit', function (e) {
      e.preventDefault(); e.stopPropagation(); var v = i.value.trim();
      if (!EMAIL.test(v)) { er.textContent = 'Please enter a valid email address.'; er.hidden = false; i.setAttribute('aria-invalid', 'true'); i.focus(); return; }
      if (pick) toApp(pick, v); else choose(v);
    });
  }
  var mail = function (role, label) { return '<form class="st" data-bstart' + (role ? ' data-role="' + role + '"' : '') + ' novalidate><label class="vh" for="de">Email</label><input id="de" name="email" type="email" placeholder="Your email" autocomplete="email"><button type="submit" class="b-btn">' + label + ' ' + IC.arrow + '</button></form>'; };

  /* ---------- reading what someone typed (example matching, no AI service is connected) ---------- */
  var KEY = [['First aid', /first aid|cpr|resus|life support|choking/], ['Safeguarding', /safeguard|abuse|neglect|protect|exploit/], ['Moving and handling', /moving|handling|lifting|hoist|manual/], ['Dementia', /dementia|alzheim/], ['Medication', /medic|meds|drug/], ['Infection control', /infection|hygiene|ppe/], ['SEND and autism', /autis|send\b|special educational|adhd|neurodiv/], ['Mental health', /mental|wellbeing|anxiety|suicid|stress/], ['Behaviour support', /behaviou?r|restorative|de-?escalat|difficult conversation|restraint/], ['Attachment and parenting', /parent|attachment|trauma|foster/], ['Child development', /early years|nurser|speech|child development|sleep/], ['End of life care', /end of life|palliative/], ['Health and safety', /fire|risk assess|health (and|&) safety|coshh/]];
  var subjects = function (t) { return KEY.filter(function (k) { return k[1].test(t); }).map(function (k) { return k[0]; }); };
  function match(txt) {
    var t = txt.toLowerCase(), sj = subjects(t);
    var l = G.UP.map(function (s) {
      var n = 0; if (sj.indexOf(s.subj) > -1) n += 10;
      if (/care home|adult care|home care|resident/.test(t) && s.sec === 'Adult care') n += 3; if (/school|college|teacher|pupil/.test(t) && s.sec === 'Education') n += 3; if (/nurser|early years/.test(t) && s.sec === 'Early years') n += 3; if (/children.s home|foster|looked after/.test(t) && s.sec === 'Children’s homes') n += 3; if (/office|workplace/.test(t) && s.sec === 'Health & safety') n += 3;
      if (t.indexOf(s.town.toLowerCase()) > -1) n += 4; if (/virtual|online|remote/.test(t) && s.fmt !== 'At venue') n += 2; if (/venue|in person|face to face/.test(t) && s.fmt === 'At venue') n += 2;
      return [n, s];
    });
    var top = l.filter(function (x) { return sj.length ? x[0] >= 10 : x[0] > 2; }).sort(function (a, b) { return b[0] - a[0] || a[1].d - b[1].d; }).map(function (x) { return x[1]; });
    return { exact: !!top.length, items: top.length ? top : G.UP.slice(0, 9), subj: sj[0] || '' };
  }
  // who is asking: 'trainer', 'org', 'learner', or '' when the words don't say (then we ask)
  function who(t) {
    t = t.toLowerCase();
    if (/\b(i ?a?.?m|as) an? ([a-z]+ )*(trainer|tutor|instructor|assessor)\b|\b(become|becoming) a trainer\b|\b(offer|sell|promote|list|advertise|deliver) (my|our)?\s?(own )?(training|sessions?|courses?|services)\b|\bget paid\b|\b(find|more) (work|clients|bookings|customers)\b/.test(t)) return 'trainer';
    if (/\b(our|we|we.?re|us|team|teams|staff|employees|workforce|colleagues|new starters|organisation|company|charity|provider|care home|nursery|school|compliance|matrix|planner|training plan|rollout|roll out|audit|inspection|cqc|ofsted|in-?house|internal)\b/.test(t)) return 'org';
    if (/\b(i.?m a learner|for me|for myself|myself|i (want|need|would like|.?d like) to (learn|do|get|book|join|renew|become|improve)|i need (a|an|some|my)\b|my (certificate|career|job|cv|skills|own)|new career|i work)\b/.test(t)) return 'learner';
    return '';
  }

  /* ---------- Your AI Training Assistant: who you are, the answer, then the benefits ---------- */
  var tiles = function (l) { return '<ul class="dlg-t">' + l.map(function (x) { return '<li><i class="it">' + IC[x[0]] + '</i><span><b>' + x[1] + '</b><small>' + x[2] + '</small></span></li>'; }).join('') + '</ul>'; };
  // the first six of each list are the benefits; the pictures behind "Or start here" show them all
  var V = {
    org: { img: '8761514-l', pos: '50% 30%', h: 'Manage team training, <span class="scr">from booking to certification.</span>', p: 'Book leading experts, deliver your own training and automate administration, all in one place.', b: 'Create your account', l: 'for-organisations/', n: 'organisations', o: '<strong>1 free credit every month</strong><small>to run a session for free</small>',
      t: [['star', 'Access Leading Experts', 'Ready-to-book sessions from experts in your sector.'], ['bell', 'Automated Session Management', 'Reminders, joining instructions and directions are sent for you.'], ['ribbon', 'Automatic Certification', 'Certificates are made as soon as you and the trainer sign off.'], ['board', 'Deliver Your Own Training', 'Create internal sessions and use your own team as trainers.'], ['doc', 'Training Materials &amp; Add-ons', 'Add documents, policies and Vocational Training Hub courses.'], ['users', 'Share Spare Places', 'Offer places you don’t need to the wider community.'], ['target', 'AI trainer finder', 'Describe what you need or upload a plan to find trainers.'], ['scales', 'Compare quotes', 'Post a request, then compare proposals, prices and dates.'], ['chart', 'Compliance reports', 'See completed, upcoming and overdue training by person.'], ['cal', 'Renewal alerts', 'Staff are reminded before a certificate runs out.'], ['coins', 'Simple credits', 'One credit is £20. Your first session each month is free.'], ['plug', 'Connected systems', 'Sync with Vocational Training Hub, HR or rota systems.']] },
    trainer: { img: '6326377-l', pos: '50% 14%', h: 'Win more bookings. <span class="scr">Spend less time on admin.</span>', p: 'We manage the details so you can focus on what you enjoy, delivering training.', b: 'Become a trainer', l: 'for-trainers/', n: 'trainers', o: 'Your first 10 sessions <strong>0% fees</strong><small>apart from add-ons and card transactions</small>',
      t: [['cal', 'Take Direct Bookings', 'List virtual and at-venue sessions that customers can book.'], ['target', 'Bid for Training Requests', 'See what organisations need and send your price and proposal.'], ['clock', 'Cut Admin by 90%', 'Bookings, reminders, registers and certificates are handled.'], ['users', 'Grow Repeat Business', 'Offer past customers refreshers, follow-ups and add-ons.'], ['pound', 'Clear Fees', 'A small percentage of your fee, plus card fees and add-ons.'], ['shield', 'Secure Payments', 'Funds are held securely. You’re paid within 30 days of sign-off.'], ['spark', 'AI opportunity match', 'See work near you, or online, that fits your experience.'], ['chart', 'Reports and calendar sync', 'Sessions, earnings and every calendar in one place.']] },
    learner: { img: '5940843-l', pos: '80% 40%', h: 'Build skills for work <span class="scr">and everyday life.</span>', p: 'Learn from leading experts in live virtual sessions or at venues across the UK.', b: 'Join as a learner', l: 'for-learners/', n: 'learners', o: 'Your first session <strong>50% off</strong><small>when you sign up as a learner</small>',
      t: [['screen', 'Live Virtual Sessions', 'Join from anywhere and ask your trainer questions live.'], ['pin', 'At Venue Sessions', 'Find face-to-face training near you across the UK.'], ['cal', 'Vocational Training', 'Build skills for your role or prepare for a new career.'], ['heart', 'Wellbeing &amp; Life Skills', 'Manage stress, build confidence and handle challenges.'], ['folder', 'Certificates &amp; Documents', 'Every certificate and handout in one place.'], ['gift', 'Gift a Session', 'Book training for a colleague, friend or family member.'], ['clock', 'Renewal reminders', 'Know what’s due before a certificate runs out.'], ['trainer', 'Become a trainer', 'Ready to teach? Apply from the same account.']] }
  };
  function help(role) {
    var q = V[role];
    dlg('Everything for ' + q.n, '<div class="dlg-p"><img src="' + IMG + q.img + '.jpg" alt="" style="object-position:' + q.pos + '"><div><h3>' + q.h + '</h3><p>' + q.p + '</p></div></div><div class="dlg-b">' + tiles(q.t) + '<p class="dlg-o"><span>' + q.o + '</span></p>' + mail(role, q.b) + '<p class="dlg-l"><a href="' + ROOT + q.l + '">See everything for ' + q.n + '</a>' + (role === 'org' ? '<button type="button" data-request>Request a trainer</button>' : role === 'learner' ? '<a href="' + ROOT + 'find-training/">Find training</a>' : '') + '</p></div>');
  }
  var row = function (s) { return '<li><img src="' + s.img + '" alt="" width="84" height="84"><span><b><a href="' + ROOT + 'session/?id=' + s.id + '">' + esc(s.t) + '</a></b><small>' + esc(s.date) + ' · ' + esc(s.fmt !== 'At venue' ? s.fmt : s.town) + ' · ' + G.hrsTxt(s.hrs) + '</small><small>' + G.cr(s.c) + ' (' + G.gbp(s.c * 20) + ') a place · ' + (s.fmt === 'Online' ? 'self-paced' : s.left + ' left') + '</small></span><button type="button" class="b-btn sm" data-add="' + s.id + '" aria-label="Book a place on ' + esc(s.t) + '">Book</button></li>'; };
  function rows(h, items) {
    var p = 0, n = 3, max = Math.ceil(items.length / n);
    function d() { h.innerHTML = '<ul class="dlg-s">' + items.slice(p * n, p * n + n).map(row).join('') + '</ul>' + (max > 1 ? '<div class="dlg-n"><button type="button" data-go="-1"' + (p ? '' : ' disabled') + '>Prev</button><span>Page ' + (p + 1) + ' of ' + max + '</span><button type="button" data-go="1"' + (p < max - 1 ? '' : ' disabled') + '>Next</button></div>' : ''); }
    h.addEventListener('click', function (e) { var b = e.target.closest('[data-go]'); if (!b) return; p += +b.dataset.go; d(); var k = $('[data-go="' + b.dataset.go + '"]', h); (k.disabled ? $('[data-go]:not(:disabled)', h) : k).focus(); }); d();
  }
  // step 1, only when we can't tell from the words
  function askWho(q, file) {
    var m = dlg('Who are you?', '<div class="dlg-b"><h3>First, which one are you?</h3><p>So your answer fits you' + (q ? ': <b>“' + esc(q) + '”</b>' : file ? ' and <b>' + esc(file) + '</b>' : '') + '.</p><div class="dlg-r">' + ['org', 'trainer', 'learner'].map(function (k) { return '<button type="button" data-who="' + k + '"><i class="it">' + IC[k] + '</i><b>' + ROLE[k][0] + '</b><small>' + ROLE[k][1] + '</small></button>'; }).join('') + '</div></div>', 'sm');
    m.addEventListener('click', function (e) { var b = e.target.closest('[data-who]'); if (b) answer(b.dataset.who, q, file); });
  }
  // example training requests a trainer could bid for
  var REQS = [['Safeguarding', 'Safeguarding refresher for 14 care staff', 'Leeds, at venue'], ['First aid', 'Paediatric first aid for a nursery team of 10', 'Manchester, at venue'], ['Mental health', 'Mental health awareness for 25 school staff', 'Virtual'], ['Moving and handling', 'Moving and handling for 8 home care workers', 'Birmingham, at venue'], ['Dementia', 'Dementia care for a 12-person night team', 'Newcastle, at venue'], ['Behaviour support', 'De-escalation for a children’s home team', 'Sheffield, at venue'], ['Medication', 'Medication awareness for new starters', 'Virtual'], ['SEND and autism', 'Autism awareness for teaching assistants', 'London, at venue']];
  // step 2 and 3: the answer at the top, the benefits and a button to get started below
  function answer(role, q, file) {
    var said = q ? '“' + esc(q) + '”' : esc(file), v = V[role], top = '<div class="dlg-u"><p class="dlg-k">' + IC.spark + 'Your AI Training Assistant</p><h3>' + ({ org: 'Here’s how your organisation can do it', trainer: 'Here’s the work that fits you', learner: 'Here’s the training that fits you' })[role] + '</h3><p>You asked: ' + said + '</p><p class="dlg-w"><span>' + IC[role] + ROLE[role][0] + '</span><button type="button" data-chg>Change</button></p></div>';
    var el = dlg('Your answer', top + '<div class="dlg-b"><div class="f-busy"><i></i><i></i><i></i>' + (file ? 'Reading your document…' : 'Working on it…') + '</div></div>');
    var chg = function (e) { if (e.target.closest('[data-chg]')) askWho(q, file); }; el.addEventListener('click', chg);
    setTimeout(function () {
      if (!el.isConnected) return;
      var t = (q + ' ' + file).toLowerCase(), m = match(t), h = '', items = null, body = $('.dlg-b', el);
      if (role === 'trainer') {
        var sj = subjects(t), l = REQS.filter(function (r) { return sj.indexOf(r[0]) > -1; }), hit = !!l.length; if (!hit) l = REQS.slice(0, 3);
        h = '<h4>' + (hit ? 'Training requests you could bid for' : 'Requests open now') + '</h4><ul class="dlg-s rq">' + l.slice(0, 3).map(function (r) { return '<li><i class="it">' + IC.target + '</i><span><b>' + r[1] + '</b><small>' + r[2] + ' · ' + r[0] + '</small></span><button type="button" class="b-btn sm" data-auth="up" data-role="trainer">Bid</button></li>'; }).join('') + '</ul><p class="as-n">Example requests. You set your price and keep 90% of the revenue.</p>';
      } else if (role === 'org' && /matrix|planner|training plan|annual plan/.test(t)) { h = /matrix/.test(t) ? matrix() : plan(); }
      else {
        items = m.items; h = '<h4>' + (m.exact ? 'Sessions that fit' : 'No exact match yet. These are open now') + '</h4><div data-rows></div>';
        if (role === 'org') { var T = trainersFor(subjects(t)); h += '<h4 class="sp">Trainers who could deliver it for your team</h4><div class="dlg-m">' + T.slice(0, 3).map(function (x) { return '<a class="tp" href="' + ROOT + 'trainer/?id=' + x + '"><img src="' + IMG + G.TR[x].img + '-m.jpg" alt="" width="700" height="1050"><span><b>' + G.TR[x].n + '</b><small>' + esc(G.TR[x].head) + '</small><em>View full profile</em></span></a>'; }).join('') + '</div>'; }
        h += '<p class="dlg-l"><button type="button" data-only="' + items.map(function (s) { return s.id; }).join(',') + '">See ' + (items.length === 1 ? 'it' : 'all ' + items.length) + ' in the full list</button><button type="button" data-request="' + esc(q || '') + '">Request a trainer</button>' + (role === 'org' ? '<a href="' + ROOT + 'trainers/">View Trainers</a>' : '') + '</p>';
      }
      body.innerHTML = (file ? '<p class="as-n fst"><b>' + esc(file) + '</b> added. This prototype matches on the file name and doesn’t read your file.</p>' : '') + h + '<h4 class="sp">What you get with Book A Trainer</h4>' + tiles(v.t.slice(0, 6)) + '<p class="dlg-o"><span>' + v.o + '</span></p>' + mail(role, 'Get started');
      if (items) rows($('[data-rows]', body), items); bind(body);
    }, 700);
  }
  function ask(h) {
    var f = $('form', h), i = f.elements.q, up = $('input[type=file]', h), nm = $('[data-fname]', h), file = '', er = document.createElement('p');
    er.className = 'b-err'; er.hidden = true; er.setAttribute('role', 'alert'); f.appendChild(er);
    f.addEventListener('submit', function (e) { e.preventDefault(); var v = i.value.trim(); if (letters(v) < 3 && !file) { er.textContent = 'Tell us what you need in a few words, or upload a document.'; er.hidden = false; i.setAttribute('aria-invalid', 'true'); i.focus(); return; } var r = who(v + ' ' + file.replace(/[._-]+/g, ' ')); if (r) answer(r, v, file); else askWho(v, file); });
    i.addEventListener('input', function () { er.hidden = true; i.removeAttribute('aria-invalid'); });
    up.addEventListener('change', function () { if (!up.files[0]) return; file = up.files[0].name; nm.textContent = file; er.hidden = true; });
    h.addEventListener('click', function (e) { var b = e.target.closest('[data-askr]'); if (b) help(b.dataset.askr === 'find' ? 'learner' : b.dataset.askr); });
  }

  /* ---------- Free Training Assistant ---------- */
  var note = function (t) { return '<p class="as-n">' + t + '</p>'; };
  var acts = function (a) { return '<div class="b-row">' + a + '</div>'; }, sign = function (l, r) { return '<button type="button" class="b-btn sm" data-auth="up"' + (r ? ' data-role="' + r + '"' : '') + '>' + l + '</button>'; };
  function plan() { return '<h3>Your training plan (example)</h3><ol class="as-p">' + [['Month 1', 'Safeguarding, First aid', 'New starters first'], ['Month 3', 'Moving and handling, Medication', 'Care staff'], ['Month 6', 'Infection control, Fire safety', 'Everyone'], ['Month 9', 'Dementia, Mental health', 'By role'], ['Month 12', 'Refreshers and renewals', 'Anyone due within 90 days']].map(function (x) { return '<li><b>' + x[0] + '</b><span>' + x[1] + '<small>' + x[2] + '</small></span></li>'; }).join('') + '</ol>' + note('Edit the months, people and subjects once you sign up. We then find a trainer or create a session for each line.') + acts(sign('Use this plan', 'org') + '<button type="button" class="b-btn sm ghost" data-request="A full training plan for my team">Request a trainer</button>'); }
  function matrix() { var C = ['Safeguarding', 'First aid', 'Moving and handling', 'Fire safety'], R = [['Care worker 1', 'ok', 'due', 'ok', 'ok'], ['Care worker 2', 'ok', 'ok', 'no', 'ok'], ['Senior carer', 'due', 'ok', 'ok', 'ok'], ['New starter', 'no', 'no', 'no', 'due']], L = { ok: 'Up to date', due: 'Due soon', no: 'Missing' }; return '<h3>Your compliance matrix (example)</h3><div class="as-m" tabindex="0" role="region" aria-label="Compliance matrix"><table><thead><tr><th scope="col">Person</th>' + C.map(function (c) { return '<th scope="col">' + c + '</th>'; }).join('') + '</tr></thead><tbody>' + R.map(function (r) { return '<tr><th scope="row">' + r[0] + '</th>' + r.slice(1).map(function (v) { return '<td><em class="' + v + '">' + L[v] + '</em></td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' + note('4 are missing and 3 are due soon. The assistant can find a session for each gap.') + acts(sign('Create my matrix', 'org') + '<button type="button" class="b-btn sm ghost" data-only="' + match('safeguarding first aid moving fire').items.map(function (s) { return s.id; }).join(',') + '">Fill the gaps</button>'); }
  function assist(h) {
    var f = $('form', h), ta = $('textarea', h), out = $('[data-out]', h), er = document.createElement('p'); er.className = 'b-err'; er.hidden = true; er.setAttribute('role', 'alert'); f.appendChild(er);
    function draft(q) { var m = match(q), sj = m.subj, t = q.replace(/^\s*(please )?(can you )?(help me )?(create|draft|set ?up|run|host|write|make|plan)\s+(me )?(an? |our |my )?/i, '').replace(/^(new |training )?session (on|about|for)\s+/i, '').trim(); t = t ? t.charAt(0).toUpperCase() + t.slice(1) : 'New session'; return '<h3>Session draft (example)</h3><p class="as-d"><b>' + esc(t) + '</b></p><ul class="as-k">' + G.covers({ subj: sj, t: '' }).map(function (x) { return '<li>' + IC.check + esc(x) + '</li>'; }).join('') + '</ul>' + note('Next: venue or online, date and time, who’s attending, and your trainer. You can edit every word.') + acts(sign('Continue with this session', 'org')); }
    function list(q) { var m = match(q); return { h: '<h3>' + (m.exact && letters(q) ? 'Sessions that fit' : 'Sessions open now') + '</h3><div data-rows></div>' + acts('<button type="button" class="b-btn sm" data-only="' + m.items.map(function (s) { return s.id; }).join(',') + '">See all ' + m.items.length + '</button><button type="button" class="b-btn sm ghost" data-request="' + esc(q) + '">Request a trainer</button>'), i: m.items }; }
    function run(q, k, file) {
      var t = q.toLowerCase(), r; k = k || (/matrix/.test(t) ? 'matrix' : /training plan|planner|annual plan|year.? plan/.test(t) ? 'plan' : /\b(create|draft|set ?up|host|write)\b/.test(t) ? 'draft' : 'list');
      out.hidden = false; out.innerHTML = '<div class="f-busy"><i></i><i></i><i></i>Working on it…</div>';
      setTimeout(function () { r = k === 'matrix' ? matrix() : k === 'plan' ? plan() : k === 'draft' ? draft(q) : list(q); out.innerHTML = (file ? note('<b>' + esc(file) + '</b> added. This prototype shows an example result and doesn’t read your file.') : '') + (r.h || r); if (r.i) rows($('[data-rows]', out), r.i); }, 500);
    }
    f.addEventListener('submit', function (e) { e.preventDefault(); if (letters(ta.value) < 4) { er.textContent = 'Tell us what you need, in a few words.'; er.hidden = false; ta.setAttribute('aria-invalid', 'true'); ta.focus(); return; } run(ta.value.trim()); });
    ta.addEventListener('input', function () { er.hidden = true; ta.removeAttribute('aria-invalid'); });
    h.addEventListener('click', function (e) { var b = e.target.closest('[data-try]'); if (!b) return; ta.value = b.textContent; er.hidden = true; ta.removeAttribute('aria-invalid'); run(b.textContent); });
    $$('[data-file]', h).forEach(function (u) { u.addEventListener('change', function () { var n = u.files[0]; if (!n) return; run(n.name, u.dataset.file, n.name); u.value = ''; }); });
  }

  /* ---------- trainers who can deliver what is needed ---------- */
  function trainersFor(sj) {
    return G.TR.map(function (t, i) { return [i, sj.filter(function (x) { return t.subj.indexOf(x) > -1; }).length]; }).filter(function (x) { return !sj.length || x[1]; }).sort(function (a, b) { return b[1] - a[1] || a[0] - b[0]; }).map(function (x) { return x[0]; });
  }
  function tcard(i, need) {
    var t = G.TR[i], u = ROOT + 'trainer/?id=' + i, has = need ? need.filter(function (x) { return t.subj.indexOf(x) > -1; }) : t.subj.slice(0, 3);
    return '<article class="trc" data-href="' + u + '"><a class="trc-p" href="' + u + '" tabindex="-1" aria-hidden="true"><img src="' + IMG + t.img + '-m.jpg" alt="" loading="lazy" width="667" height="1000"></a><button type="button" class="trc-h" data-savet="' + i + '" aria-pressed="' + (G.savedT().indexOf(i) > -1) + '" aria-label="Add ' + t.n + ' to your favourites">' + IC.heart + '</button><div class="trc-b"><h3><a href="' + u + '" data-go="' + u + '">' + t.n + '</a></h3><p>' + esc(t.head) + '</p><ul class="trc-m"><li>' + IC.pin + esc(t.town) + ' and online</li><li>' + IC.star + t.yrs + ' years</li></ul><p class="trc-s">' + has.map(function (x) { return '<span>' + (need ? IC.check : '') + esc(x) + '</span>'; }).join('') + '</p><a class="trc-v" href="' + u + '" data-go="' + u + '"><span data-go>View full profile</span> ' + IC.arrow + '</a><div class="trc-a"><button type="button" class="b-btn sm ghost" data-next="Discussing your requirements with ' + t.n + '">Discuss Requirements</button><button type="button" class="b-btn sm" data-next="Booking ' + t.n + '">Book ' + t.n + '</button></div></div></article>';
  }
  // Trainers page, top: type or upload, and see who can deliver all of it
  function tai(h) {
    var f = $('form', h), i = f.elements.q, up = $('input[type=file]', h), out = $('[data-out]', h), nm = $('[data-fname]', h), er = document.createElement('p'); er.className = 'b-err'; er.hidden = true; er.setAttribute('role', 'alert'); f.appendChild(er);
    function run(q, file) {
      out.hidden = false; out.innerHTML = '<div class="f-busy"><i></i><i></i><i></i>' + (file ? 'Reading your document…' : 'Finding your trainers…') + '</div>'; see(); var me = ++no;
      setTimeout(function () {
        if (me !== no) return; // cleared or searched again meanwhile
        var t = (q + ' ' + file).toLowerCase().replace(/[._-]+/g, ' '), sj = subjects(t), ex = false;
        if (sj.length > 1 && !/child development|speech|language|sleep|play/.test(t)) sj = sj.filter(function (x) { return x !== 'Child development'; }); // “nursery” says where, not what
        if (!sj.length && file) { sj = ['Safeguarding', 'Medication', 'Moving and handling']; ex = true; }
        var l = trainersFor(sj), full = l.filter(function (x) { return sj.every(function (y) { return G.TR[x].subj.indexOf(y) > -1; }); }), show = full, H, P = '';
        if (!sj.length) { H = 'Tell us a little more'; P = 'We couldn’t spot a subject in that. Try words such as first aid, safeguarding or dementia, or look through every trainer below.'; show = []; }
        else if (full.length) { H = full.length === 1 ? '1 trainer can deliver all of it' : full.length + ' trainers can deliver all of it'; }
        else { // the smallest team we can find that covers everything
          var left = sj.slice(), team = []; while (left.length) { var best = l.slice().sort(function (a, b) { var c = function (x) { return left.filter(function (y) { return G.TR[x].subj.indexOf(y) > -1; }).length; }; return c(b) - c(a) || a - b; })[0], n = left.length; left = left.filter(function (y) { return G.TR[best].subj.indexOf(y) < 0; }); if (left.length === n) break; team.push(best); }
          show = team; H = team.length + ' trainers can deliver all of it together'; P = 'No one trainer covers every subject, so this is the smallest team that does.'; }
        out.innerHTML = '<h3>' + H + '</h3>' + (file ? '<p>From <b>' + esc(file) + '</b>. ' + (ex ? 'This prototype doesn’t read your file, so these are example needs.' : 'This prototype matches on the file name only.') + '</p>' : '') + (P ? '<p>' + P + '</p>' : '') + (sj.length ? '<p class="tai-n"><b>You need</b>' + sj.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</p>' : '') + '<div class="trg" data-tg></div><div class="b-row"><button type="button" class="b-btn ghost sm" data-request="' + esc(q || sj.join(', ')) + '">Request a trainer instead</button></div>';
        var g = $('[data-tg]', out), all = show.length > 3; g.innerHTML = show.slice(0, 3).map(function (x) { return tcard(x, sj); }).join('');
        if (all) { var m = document.createElement('button'); m.type = 'button'; m.className = 'b-btn sm'; m.textContent = 'Show all ' + show.length; m.addEventListener('click', function () { g.innerHTML = show.map(function (x) { return tcard(x, sj); }).join(''); m.remove(); }); $('.b-row', out).prepend(m); }
        if (!show.length) g.remove();
      }, 600);
    }
    // clear: empties the box, the file name and the results
    var name0 = nm.textContent, no = 0, clr = document.createElement('button'); clr.type = 'button'; clr.className = 'aib-x'; clr.hidden = true; clr.setAttribute('aria-label', 'Clear the search'); clr.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>'; i.after(clr);
    function see() { clr.hidden = !i.value && out.hidden; }
    clr.addEventListener('click', function () { no++; i.value = ''; nm.textContent = name0; out.hidden = true; out.innerHTML = ''; er.hidden = true; i.removeAttribute('aria-invalid'); see(); i.focus(); });
    f.addEventListener('submit', function (e) { e.preventDefault(); if (letters(i.value) < 3) { er.textContent = 'Tell us what you need in a few words, or upload a document.'; er.hidden = false; i.setAttribute('aria-invalid', 'true'); i.focus(); return; } run(i.value.trim(), ''); });
    i.addEventListener('input', function () { er.hidden = true; see(); i.removeAttribute('aria-invalid'); });
    up.addEventListener('change', function () { if (!up.files[0]) return; var n = up.files[0].name; nm.textContent = n; er.hidden = true; run(i.value.trim(), n); up.value = ''; });
    h.addEventListener('click', function (e) { var b = e.target.closest('[data-tt]'); if (b) { i.value = b.textContent; er.hidden = true; run(b.textContent, ''); } });
  }
  // Trainers page, below: every trainer, with filters
  function trainers(h) {
    var f = $('form', h), x = f.elements, U = new URLSearchParams(location.search), K = ['vs', 'subj', 'town', 'fmt', 'lang', 'q'], uniq = function (l) { return l.filter(function (v, i) { return l.indexOf(v) === i; }).sort(); }, all = function (k) { return uniq([].concat.apply([], G.TR.map(function (t) { return t[k]; }))); };
    var opts = function (n, l) { x[n].insertAdjacentHTML('beforeend', l.map(function (v) { return '<option>' + esc(v) + '</option>'; }).join('')); };
    opts('vs', G.VSEC); opts('subj', all('subj')); opts('town', all('town')); opts('lang', ['English'].concat(all('lang')));
    var P = G.pager(h, 'example trainers', 9, function (part) { return part.map(function (i) { return tcard(i); }).join(''); });
    function draw(keep) {
      G.noTown(f); var q = x.q.value.trim().toLowerCase(), l = [];
      G.TR.forEach(function (t, i) {
        if (x.vs.value && t.vs.indexOf(x.vs.value) < 0) return; if (x.subj.value && t.subj.indexOf(x.subj.value) < 0) return; if (x.town.value && t.town !== x.town.value) return;
        if (x.lang.value && x.lang.value !== 'English' && t.lang.indexOf(x.lang.value) < 0) return; if (x.fav.checked && G.savedT().indexOf(i) < 0) return;
        if (q && (t.n + ' ' + t.head + ' ' + t.subj.join(' ') + ' ' + t.vs.join(' ') + ' ' + t.town).toLowerCase().indexOf(q) < 0) return; l.push(i);
      });
      P.items = l; P.draw(keep); $('.sl-none', h).hidden = !!l.length;
      var on = K.some(function (k) { return x[k].value; }) || x.fav.checked; $('.fclr', h).hidden = !on;
      var u = new URLSearchParams(); K.forEach(function (k) { if (x[k].value) u.set(k, x[k].value); }); if (x.fav.checked) u.set('fav', '1'); history.replaceState(history.state, '', location.pathname + (u.toString() ? '?' + u : '') + location.hash);
    }
    K.forEach(function (k) { if (U.get(k)) { x[k].value = U.get(k); if (x[k].tagName === 'SELECT' && x[k].value !== U.get(k)) x[k].value = ''; } }); x.fav.checked = !!U.get('fav');
    f.addEventListener('input', function () { draw(); });
    f.addEventListener('submit', function (e) { e.preventDefault(); draw(); var n = P.items.length; G.toast(n ? n + (n === 1 ? ' trainer found' : ' trainers found') : 'No trainers match that'); });
    h.addEventListener('click', function (e) { if (e.target.closest('[data-tclr]')) { f.reset(); draw(); } });
    document.addEventListener('bat:savedt', function () { if (x.fav.checked) draw(true); }); draw();
  }

  /* ---------- View Outcomes: the full view of a session, without leaving the page ---------- */
  function outcomes(id) {
    var s = G.S[id], T = G.TR[s.tr], up = s.status === 'up';
    dlg('Outcomes for ' + s.t, '<div class="dlg-p"><img src="' + s.big + '" alt=""><div><p class="dlg-k">' + esc(s.sec) + '</p><h3>' + esc(s.t) + '</h3><ul class="dlg-d"><li>' + IC.cal + esc(s.date) + ', ' + G.timeTxt(s) + '</li><li>' + (s.fmt !== 'At venue' ? IC.screen + (s.fmt === 'Online' ? 'Online, self-paced' : 'Virtual, live online') : IC.pin + 'At venue, ' + esc(s.town)) + '</li><li>' + IC.clock + G.hrsTxt(s.hrs) + '</li></ul></div></div><div class="dlg-b"><div class="ouc"><div><h4>Learning outcomes</h4><ol class="lo">' + G.outc(s).map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ol></div><div><h4>What it covers</h4><ul class="as-k">' + G.covers(s).map(function (o) { return '<li>' + IC.check + esc(o) + '</li>'; }).join('') + '</ul></div></div>'
      + '<h4 class="sp">Course information</h4><dl class="dl"><div><dt>Level</dt><dd>' + (s.c >= 4 ? 'Level 3' : 'Level 2') + '</dd></div><div><dt>Format</dt><dd>' + G.book[s.book] + '</dd></div><div><dt>Blended learning</dt><dd>' + s.blend + '</dd></div><div><dt>Certificate</dt><dd>Issued at sign-off</dd></div><div><dt>Accessibility</dt><dd>' + esc(s.acc.join(', ')) + '</dd></div><div><dt>Languages</dt><dd>' + esc(s.lang.join(', ')) + '</dd></div></dl>'
      + '<h4 class="sp">Course breakdown</h4><ol class="tt">' + G.breakdown(s) + '</ol><h4 class="sp">Your trainer</h4><a class="tp" href="' + ROOT + 'trainer/?id=' + s.tr + '"><img src="' + IMG + T.img + '-m.jpg" alt="" width="700" height="1050"><span><b>' + T.n + '</b><small>' + esc(T.head) + ' · ' + T.yrs + ' years’ experience</small><em>View full profile</em></span></a>'
      + '<div class="ouf"><p><b>' + G.cr(s.c) + '</b><small>' + G.gbp(s.c * 20) + ' a place' + (up ? ' · ' + (s.fmt === 'Online' ? 'self-paced' : s.left + ' left') : '') + '</small></p><a class="b-btn ghost" href="' + ROOT + 'session/?id=' + id + '">Open the session page</a>' + (up ? '<button type="button" class="b-btn" data-add="' + id + '">Book</button>' : '') + '</div></div>');
  }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-outc]'); if (b) outcomes(+b.dataset.outc); });

  /* ---------- a trainer's full profile inside the pop-up, with a way back to the course ---------- */
  function profile(i, link) {
    var t = G.TR[i], box = ov.firstChild, top = box.scrollTop, back = link.closest('.dlg-m') ? 'Back to your results' : 'Back to the course', m = document.createElement('div');
    var open = G.S.filter(function (s) { return s.tr === i && s.status === 'up'; });
    var bk = function (c) { return '<button type="button" class="b-btn ' + c + '" data-tback>' + IC.left + back + '</button>'; };
    m.className = 'b-modal dlg tpv'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', t.n + ', trainer profile');
    m.innerHTML = '<div class="tpv-t">' + bk('ghost sm') + '<button type="button" class="b-x" data-shut aria-label="Close">' + IC.x + '</button></div><div class="dlg-p tpv-p"><img src="' + IMG + t.img + '-m.jpg" alt="' + esc(t.n) + '"><div><p class="dlg-k">Example trainer profile</p><h3>' + esc(t.n) + '</h3><p>' + esc(t.head) + '</p><ul class="dlg-d"><li>' + IC.pin + esc(t.town) + ' and online</li><li>' + IC.star + t.yrs + ' years training</li><li>' + IC.cal + open.length + (open.length === 1 ? ' open session' : ' open sessions') + '</li><li>' + (t.org ? IC.org + 'Trainer at ' + esc(G.ORG.n) : IC.learner + 'Freelance trainer') + '</li></ul></div></div><div class="dlg-b"><h4>About this trainer</h4><p class="tpv-a">' + esc(t.bio) + '</p>'
      + '<div class="ouc tpv-c"><div><h4 class="sp">Subjects</h4><p class="chips">' + t.subj.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</p><h4 class="sp">Sectors</h4><p class="chips">' + t.vs.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</p><h4 class="sp">Qualifications</h4><ul class="as-k">' + t.quals.map(function (x) { return '<li>' + IC.check + esc(x) + '</li>'; }).join('') + '</ul></div><div><h4 class="sp">Checked by Book A Trainer</h4><ul class="as-k">' + ['Identity (KYC)', 'Terms accepted', 'DBS', 'Three references', 'Right to work', 'Insurance', 'Qualifications'].map(function (x) { return '<li>' + IC.check + x + '</li>'; }).join('') + '</ul></div></div>'
      + '<p class="tpv-l"><a href="' + ROOT + 'trainer/?id=' + i + '">Open the full profile page</a></p><div class="ouf">' + bk('ghost') + '<button type="button" class="b-btn ghost" data-next="Discussing your requirements with ' + esc(t.n) + '">Discuss Requirements</button><button type="button" class="b-btn" data-next="Booking ' + esc(t.n) + '">Book ' + esc(t.n) + '</button></div></div>';
    m.addEventListener('click', function (e) { if (!e.target.closest('[data-tback]')) return; ov.replaceChild(box, m); box.scrollTop = top; link.focus({ preventScroll: true }); });
    ov.replaceChild(m, box); m.scrollTop = 0; $('[data-tback]', m).focus({ preventScroll: true });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('.dl-ov a.tp'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var i = +new URL(a.href).searchParams.get('id'); if (!G.TR[i]) return; e.preventDefault(); profile(i, a);
  });

  /* ---------- Refer a trainer ---------- */
  function refer() {
    var m = dlg('Refer a trainer', '<div class="rf-h">' + IC.gift + '<h3>Refer a trainer</h3></div><div class="rf-b"><p class="rf-l">Every trainer you refer pays <strong>0%</strong> platform fees <span>on their first <b>5</b> sessions.</span></p><div class="rf-g"><div><p>' + IC.learner.replace(/<path.*<\/svg>/, '<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c0-4 3.400-6 7.500-6s7.500 2 7.500 6z"/></svg>') + 'For trainers</p><p class="rf-n"><strong>0%</strong> platform fees</p><p>on your next <b>3</b> sessions</p><small>Your reward starts when the trainer you refer delivers their first session.</small></div><div><p>' + IC.org + 'For organisations</p><p class="rf-n"><strong>3</strong> free credits</p><p>for internal sessions</p><small>Refer a member of your team. You earn the credits when they deliver their first session to the community.</small></div></div><button type="button" class="b-btn" data-rfs>' + IC.share + 'Share my referral link</button><small class="rf-t">Card processing fees and optional add-ons still apply.</small></div>', 'sm rf');
    $('[data-rfs]', m).addEventListener('click', function () { G.share('Join me as a trainer on Book A Trainer', new URL(ROOT + 'for-trainers/?ref=EXAMPLE', location.href).href); });
  }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-info="refer"]'); if (!b) return; e.preventDefault(); e.stopImmediatePropagation(); refer(); }, true);

  /* ---------- Find. Book. Facilitate. Stay Compliant: each step changes the picture ---------- */
  function prc(h) {
    var im = $('.prc>img', h.parentNode), B = $$('button[data-img]', h), box = im.parentNode, mm = matchMedia('(max-width:1000px)');
    function place() { var on = $('button.on', h) || B[0]; if (mm.matches) on.parentNode.appendChild(im); else if (im.parentNode !== box) box.appendChild(im); }
    h.addEventListener('click', function (e) { var b = e.target.closest('button[data-img]'); if (!b) return; B.forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); im.src = b.dataset.img; im.alt = b.dataset.alt; im.style.objectPosition = b.dataset.pos; var y = b.getBoundingClientRect().top; place(); window.scrollBy({ top: b.getBoundingClientRect().top - y, behavior: 'instant' }); });
    place(); if (mm.addEventListener) mm.addEventListener('change', place);
    window.addEventListener('load', function () { B.forEach(function (b) { new Image().src = b.dataset.img; }); });
  }

  /* ---------- earnings sliders: glide with the pointer, settle on whole numbers ---------- */
  function glide(h) {
    var P = $('[name=price]', h), N = $('[name=places]', h), raf = {}, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
    if (!P || !N) return;
    function gbp(n) { return '£' + Math.round(n).toLocaleString('en-GB'); }
    function show() {
      var p = Math.round(P.value), n = Math.round(N.value), t = p * n * 20;
      $('[data-e1]', h).textContent = p + (p === 1 ? ' credit (' : ' credits (') + gbp(p * 20) + ')'; $('[data-e2]', h).textContent = n;
      $('[data-e3]', h).textContent = gbp(t * .9); $('[data-e4]', h).textContent = gbp(t);
      P.setAttribute('aria-valuetext', p + (p === 1 ? ' credit' : ' credits')); N.setAttribute('aria-valuetext', n + (n === 1 ? ' place' : ' places'));
      [P, N].forEach(function (e) { e.style.setProperty('--f', (e.value - e.min) / (e.max - e.min) * 100 + '%'); });
    }
    function to(e, v) {
      v = Math.min(+e.max, Math.max(+e.min, Math.round(v))); cancelAnimationFrame(raf[e.name]); var a = +e.value, t0 = null;
      if (still) { e.value = v; show(); return; }
      raf[e.name] = requestAnimationFrame(function f(t) { t0 = t0 || t; var k = Math.min(1, (t - t0) / 160); e.value = k === 1 ? v : a + (v - a) * (1 - Math.pow(1 - k, 3)); show(); if (k < 1) raf[e.name] = requestAnimationFrame(f); });
    }
    [P, N].forEach(function (e) {
      e.step = 'any'; e.addEventListener('change', function () { to(e, +e.value); });
      e.addEventListener('keydown', function (k) { var d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 2, PageDown: -2 }[k.key]; if (!d) return; k.preventDefault(); to(e, Math.round(e.value) + d); });
    });
    h.addEventListener('input', function (e) { if (e.target !== P && e.target !== N) return; e.stopPropagation(); cancelAnimationFrame(raf[e.target.name]); show(); }, true);
    show();
  }

  /* ---------- FAQs page: the five most popular questions, and add a new one ---------- */
  var TOP = function (k) { return BAT.FAQTOP[k].map(function (q) { return BAT.FAQ.filter(function (f) { return f[1] === q; })[0]; }); };
  function faq5(h) {
    var L = $('[data-f5l]', h), f = $('form', h), q = f.elements.q, er = $('.b-err', f), c = new URLSearchParams(location.search).get('cat');
    function d(k) { $$('[data-f5]', h).forEach(function (b) { var on = b.dataset.f5 === k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); L.innerHTML = TOP(k).slice(0, 5).map(function (x, i) { return G.faq(x, i === 0); }).join(''); }
    h.addEventListener('click', function (e) { var b = e.target.closest('[data-f5]'); if (b) d(b.dataset.f5); });
    q.addEventListener('input', function () { er.hidden = true; q.removeAttribute('aria-invalid'); });
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var v = q.value.trim(); if (letters(v) < 4) { er.textContent = 'Type your question first.'; er.hidden = false; q.setAttribute('aria-invalid', 'true'); q.focus(); return; }
      var l = $('.b-launch'), t = $('.b-chat textarea'); if (!l || !t) return; if ($('.b-chat').hidden) l.click();
      setTimeout(function () { t.value = v; $('.b-chat form button').click(); q.value = ''; }, 900);
    });
    d(BAT.FAQTOP[c] ? c : 'orgs'); if (c) setTimeout(function () { $('#faqs').scrollIntoView(); }, 0);
  }

  /* ---------- FAQ block ---------- */
  var TI = { start: 'info', credits: 'coins', orgs: 'users', trainers: 'trainer', learners: 'learner', safety: 'shield' };
  function faqb(h) {
    var L = $('[data-fl]', h), all = $('[data-fall]', h), base = all.getAttribute('href');
    function d(k) { $$('[data-ft]', h).forEach(function (b) { var on = b.dataset.ft === k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); L.innerHTML = BAT.FAQTOP[k].map(function (q, i) { var x = BAT.FAQ.filter(function (f) { return f[1] === q; })[0]; return G.faq(x, i === 0); }).join(''); all.href = base + '?cat=' + k; }
    h.addEventListener('click', function (e) { var b = e.target.closest('[data-ft]'); if (b) d(b.dataset.ft); }); d('orgs');
  }
  BAT.TI = TI;

  /* ---------- hero label: next wording every 3 seconds, stops while pointed at, still for reduced motion ---------- */
  function rot(h) {
    var w = h.dataset.rot.split('|'), t = $('i', h), n = 0, hold = false;
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    h.addEventListener('mouseenter', function () { hold = true; }); h.addEventListener('mouseleave', function () { hold = false; });
    setInterval(function () {
      if (hold || document.hidden) return;
      n = (n + 1) % w.length; h.style.width = h.offsetWidth + 'px'; h.classList.add('out');
      setTimeout(function () {
        var from = h.offsetWidth; t.textContent = w[n]; h.classList.remove('out'); h.classList.add('in');
        h.style.width = ''; var to = h.offsetWidth; h.style.width = from + 'px'; void h.offsetWidth; h.classList.remove('in'); h.style.width = to + 'px';
        setTimeout(function () { h.style.width = ''; }, 500);
      }, 320);
    }, 3000);
  }

  function bind(r) { $$('[data-bstart]', r).forEach(start); }
  bind(document); $$('[data-rot]').forEach(rot); $$('[data-ask]').forEach(ask); $$('[data-assist]').forEach(assist); $$('[data-faqb]').forEach(faqb); $$('[data-faq5]').forEach(faq5); $$('[data-prc]').forEach(prc); $$('[data-earn]').forEach(glide); $$('[data-tai]').forEach(tai); $$('[data-trs-page]').forEach(trainers);
})();
