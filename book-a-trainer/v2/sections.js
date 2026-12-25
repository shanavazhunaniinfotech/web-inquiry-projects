/* Book A Trainer, Design 2: the sections shared by Home, Find training, How it works, Plans and FAQs.
   Ask our AI (three pop-ups), Free Training Assistant, sector cards, offers and email sign-up, FAQ block, saved sessions.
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
      if (t.indexOf(s.town.toLowerCase()) > -1) n += 4; if (/virtual|online|remote/.test(t) && s.fmt === 'Virtual') n += 2; if (/venue|in person|face to face/.test(t) && s.fmt === 'At venue') n += 2;
      return [n, s];
    });
    var top = l.filter(function (x) { return sj.length ? x[0] >= 10 : x[0] > 2; }).sort(function (a, b) { return b[0] - a[0] || a[1].d - b[1].d; }).map(function (x) { return x[1]; });
    return { exact: !!top.length, items: top.length ? top : G.UP.slice(0, 9), subj: sj[0] || '' };
  }
  function kind(t) {
    t = t.toLowerCase();
    if (/\b(i ?a?.?m|as) an? ([a-z]+ )?(trainer|tutor|instructor|assessor)\b|\b(become|becoming) a trainer\b|\b(offer|sell|promote|list|advertise|deliver) (my|our)?\s?(own )?(training|sessions?|courses?|services)\b|\bget paid\b|\bfind (work|clients|bookings)\b/.test(t)) return 'trainer';
    if (subjects(t).length) return 'find';
    if (/\b(compliance|matrix|rollout|roll out|training plan|audit|inspection|cqc|ofsted|track|manage|internal|our own trainers?|in-?house|we are an? (organisation|company|charity|provider)|i.?m an organisation)\b/.test(t)) return 'org';
    return 'find';
  }

  /* ---------- Ask our AI: three pop-ups ---------- */
  var tiles = function (l) { return '<ul class="dlg-t">' + l.map(function (x) { return '<li><i class="it">' + IC[x[0]] + '</i><span><b>' + x[1] + '</b><small>' + x[2] + '</small></span></li>'; }).join('') + '</ul>'; };
  function help(role) {
    var T = role === 'trainer', q = T
      ? { img: '6326377-l', pos: '50% 14%', h: 'You train. <span class="scr">We bring the bookings.</span>', p: 'Here’s how we help trainers like you.', t: [['mega', 'Reach new organisations', 'List your sessions once and be found across the UK.'], ['spark', 'AI opportunity match', 'See work near you, or online, that fits your experience.'], ['doc', 'Less paperwork', 'Registers, certificates and reminders are automated.'], ['shield', 'Protected payments', 'Keep 90% of your session revenue, paid within 30 days.']], o: 'Your first 10 sessions <strong>0% fees</strong><small>apart from add-ons and card transactions</small>', b: 'Become a trainer', l: 'for-trainers/' }
      : { img: '8761514-l', pos: '50% 30%', h: 'Your team’s training, <span class="scr">all in one place.</span>', p: 'Here’s how we help organisations like yours.', t: [['users', 'Find the right trainer', 'Verified experts for every sector, at your venue or online.'], ['layers', 'Run it yourself', 'Create and deliver internal sessions with your own trainers.'], ['spark', 'Plan it with AI', 'Upload a planner or matrix and see what’s missing.'], ['shield', 'Stay audit ready', 'Know who is up to date, due soon or missing.']], o: '<strong>1 free credit every month</strong><small>to run a session for free</small>', b: 'Create your account', l: 'for-organisations/' };
    dlg(T ? 'How we help trainers' : 'How we help organisations', '<div class="dlg-p"><img src="' + IMG + q.img + '.jpg" alt="" style="object-position:' + q.pos + '"><div><h3>' + q.h + '</h3><p>' + q.p + '</p></div></div><div class="dlg-b">' + tiles(q.t) + '<p class="dlg-o"><span>' + q.o + '</span></p>' + mail(role, q.b) + '<p class="dlg-l"><a href="' + ROOT + q.l + '">See everything for ' + (T ? 'trainers' : 'organisations') + '</a>' + (T ? '' : '<button type="button" data-request>Request a trainer</button>') + '</p></div>');
  }
  var row = function (s) { return '<li><img src="' + s.img + '" alt="" width="84" height="84"><span><b><a href="' + ROOT + 'session/?id=' + s.id + '">' + esc(s.t) + '</a></b><small>' + esc(s.date) + ' · ' + esc(s.fmt === 'Virtual' ? 'Virtual' : s.town) + ' · ' + G.hrsTxt(s.hrs) + '</small><small>' + G.cr(s.c) + ' (' + G.gbp(s.c * 20) + ') a place · ' + s.left + ' left</small></span><button type="button" class="b-btn sm" data-add="' + s.id + '" aria-label="Book a place on ' + esc(s.t) + '">Book</button></li>'; };
  function rows(h, items) {
    var p = 0, n = 3, max = Math.ceil(items.length / n);
    function d() { h.innerHTML = '<ul class="dlg-s">' + items.slice(p * n, p * n + n).map(row).join('') + '</ul>' + (max > 1 ? '<div class="dlg-n"><button type="button" data-go="-1"' + (p ? '' : ' disabled') + '>Prev</button><span>Page ' + (p + 1) + ' of ' + max + '</span><button type="button" data-go="1"' + (p < max - 1 ? '' : ' disabled') + '>Next</button></div>' : ''); }
    h.addEventListener('click', function (e) { var b = e.target.closest('[data-go]'); if (!b) return; p += +b.dataset.go; d(); var k = $('[data-go="' + b.dataset.go + '"]', h); (k.disabled ? $('[data-go]:not(:disabled)', h) : k).focus(); }); d();
  }
  function find(q, file) {
    var m = q || file ? match(q || file) : { exact: true, items: G.UP.slice(0, 9), subj: '' }, said = q ? '“' + esc(q) + '”' : '';
    var el = dlg('Training that fits', '<div class="dlg-u"><h3>Sign up and get your <span class="scr">first session 50% off</span></h3><p>Free to join. Book places, keep certificates and connect with trainers.</p>' + mail('', 'Sign up free') + '</div><div class="dlg-b"><h4>' + (m.exact ? (said || file ? 'Sessions that fit' : 'Sessions open now') : 'No exact match yet. These are open now') + '</h4>' + (said ? '<p class="dlg-q">You asked: ' + said + '</p>' : '') + (file ? '<p class="dlg-q">From ' + esc(file) + '. In this prototype we match on the file name only.</p>' : '') + '<div data-rows></div><p class="dlg-l"><button type="button" data-only="' + m.items.map(function (s) { return s.id; }).join(',') + '">See ' + (m.items.length === 1 ? 'it' : 'all ' + m.items.length) + ' in the full list</button><button type="button" data-request="' + esc(q || '') + '">Request a trainer instead</button></p></div>');
    rows($('[data-rows]', el), m.items);
  }
  function ask(h) {
    var f = $('form', h), i = f.elements.q, up = $('input[type=file]', h), nm = $('[data-fname]', h), file = '', er = document.createElement('p');
    er.className = 'b-err'; er.hidden = true; er.setAttribute('role', 'alert'); f.appendChild(er);
    function run() { var v = i.value.trim(), k = kind(v || file); if (k === 'find') find(v, file); else help(k); }
    f.addEventListener('submit', function (e) { e.preventDefault(); if (letters(i.value) < 3 && !file) { er.textContent = 'Tell us what you need in a few words, or upload a document.'; er.hidden = false; i.setAttribute('aria-invalid', 'true'); i.focus(); return; } run(); });
    i.addEventListener('input', function () { er.hidden = true; i.removeAttribute('aria-invalid'); });
    up.addEventListener('change', function () { if (!up.files[0]) return; file = up.files[0].name; nm.textContent = file; er.hidden = true; });
    h.addEventListener('click', function (e) { var b = e.target.closest('[data-askr]'); if (!b) return; if (b.dataset.askr === 'find') find('', ''); else help(b.dataset.askr); });
  }

  /* ---------- Free Training Assistant ---------- */
  var note = function (t) { return '<p class="as-n">' + t + '</p>'; };
  function assist(h) {
    var f = $('form', h), ta = $('textarea', h), out = $('[data-out]', h), er = document.createElement('p'); er.className = 'b-err'; er.hidden = true; er.setAttribute('role', 'alert'); f.appendChild(er);
    var acts = function (a) { return '<div class="b-row">' + a + '</div>'; }, sign = function (l, r) { return '<button type="button" class="b-btn sm" data-auth="up"' + (r ? ' data-role="' + r + '"' : '') + '>' + l + '</button>'; };
    function plan() { return '<h3>Your training plan (example)</h3><ol class="as-p">' + [['Month 1', 'Safeguarding, First aid', 'New starters first'], ['Month 3', 'Moving and handling, Medication', 'Care staff'], ['Month 6', 'Infection control, Fire safety', 'Everyone'], ['Month 9', 'Dementia, Mental health', 'By role'], ['Month 12', 'Refreshers and renewals', 'Anyone due within 90 days']].map(function (x) { return '<li><b>' + x[0] + '</b><span>' + x[1] + '<small>' + x[2] + '</small></span></li>'; }).join('') + '</ol>' + note('Edit the months, people and subjects once you sign up. We then find a trainer or create a session for each line.') + acts(sign('Use this plan', 'org') + '<button type="button" class="b-btn sm ghost" data-request="A full training plan for my team">Request a trainer</button>'); }
    function matrix() { var C = ['Safeguarding', 'First aid', 'Moving and handling', 'Fire safety'], R = [['Care worker 1', 'ok', 'due', 'ok', 'ok'], ['Care worker 2', 'ok', 'ok', 'no', 'ok'], ['Senior carer', 'due', 'ok', 'ok', 'ok'], ['New starter', 'no', 'no', 'no', 'due']], L = { ok: 'Up to date', due: 'Due soon', no: 'Missing' }; return '<h3>Your compliance matrix (example)</h3><div class="as-m" tabindex="0" role="region" aria-label="Compliance matrix"><table><thead><tr><th scope="col">Person</th>' + C.map(function (c) { return '<th scope="col">' + c + '</th>'; }).join('') + '</tr></thead><tbody>' + R.map(function (r) { return '<tr><th scope="row">' + r[0] + '</th>' + r.slice(1).map(function (v) { return '<td><em class="' + v + '">' + L[v] + '</em></td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' + note('4 are missing and 3 are due soon. The assistant can find a session for each gap.') + acts(sign('Create my matrix', 'org') + '<button type="button" class="b-btn sm ghost" data-only="' + match('safeguarding first aid moving fire').items.map(function (s) { return s.id; }).join(',') + '">Fill the gaps</button>'); }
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

  /* ---------- FAQ block ---------- */
  var TI = { start: 'info', credits: 'coins', orgs: 'users', trainers: 'trainer', learners: 'learner', safety: 'shield' };
  function faqb(h) {
    var L = $('[data-fl]', h), all = $('[data-fall]', h), base = all.getAttribute('href');
    function d(k) { $$('[data-ft]', h).forEach(function (b) { var on = b.dataset.ft === k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); L.innerHTML = BAT.FAQTOP[k].map(function (q, i) { var x = BAT.FAQ.filter(function (f) { return f[1] === q; })[0]; return G.faq(x, i === 0); }).join(''); all.href = base + '?cat=' + k; }
    h.addEventListener('click', function (e) { var b = e.target.closest('[data-ft]'); if (b) d(b.dataset.ft); }); d('orgs');
  }
  BAT.TI = TI;

  function bind(r) { $$('[data-bstart]', r).forEach(start); }
  bind(document); $$('[data-ask]').forEach(ask); $$('[data-assist]').forEach(assist); $$('[data-faqb]').forEach(faqb);
})();
