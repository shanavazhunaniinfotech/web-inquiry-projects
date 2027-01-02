/* VTH LMS reskin prototype · learner helpers (owner: learner builder; loaded in the <body> of l-*.html pages before PAGE).
   Shared by My Courses (I3 / C1–C5), Directly Purchased (I5), Courses Status (I25), the learner dashboard (I1) and the course page (C12).
   Sample courses, scores and dates are made up for the prototype. */
window.LC = (function () {
  'use strict';
  var D = UI.data, esc = UI.esc;
  var STATUS = ['In progress', 'Not started', 'Completed', 'In progress', 'Completed', 'In queue', 'Not started', 'Completed', 'Paused', 'Expired'];
  var IND = (function () { try { var a = new URLSearchParams(location.search).get('as'); return (a || JSON.parse(localStorage.getItem('lmsRole') || '"master"')) === 'individual'; } catch (e) { return false; } })();
  var ALLOC = ['Company allocated', 'Company allocated', 'Self allocated', 'Company allocated', 'Self allocated', 'Directly purchased'];
  var CAT = { 'Company allocated': 'Vocational', 'Self allocated': 'Vocational', 'Well-being allocated': 'Well-being', 'Young people': 'Life Skills', 'Directly purchased': 'Vocational' };
  var LSECT = ['Adult Care', 'Early Years', 'Foster Care', 'Children\u2019s Home', 'Social Worker Children', 'Education', 'Leaving Care'];
  /* J19 I21 (INDIVIDUAL-LIVE-NOTES): the Sector filter lists all 27 live sectors; the sector buttons show the ones you have courses in */
  var ALLSECT = ['Adult Care', 'Adult Social Worker', 'Childminders', 'Children Services', 'Children\u2019s Home', 'Children\u2019s Social Worker', 'Dentists', 'Early Years', 'Education', 'Employment Support', 'Family Assessment Centre', 'Foster Care', 'General', 'General Practice', 'Housing', 'Leadership & Management', 'Leaving Care', 'Nannies', 'Nursing', 'Opticians', 'Parental', 'Pharmacist', 'Social Worker Children', 'Special Needs', 'Well-being', 'Workplace Professionals', 'Young People'];
  var SECT = ['adult-care', 'early-years', 'foster-care', 'childrens-home', 'social-work', 'education'];
  var WB = ['Managing Stress', 'Mindfulness at Work', 'Sleep and Wellbeing', 'Resilience Skills'], YP = ['Money Skills for Young People', 'Staying Safe Online', 'Cooking on a Budget', 'Getting Ready for Work'];
  /* J69: free specialist courses that are not in the account yet (names from live's own banners). Booked ones are saved in this browser and join My Courses */
  var FREE = ['MND - Motor Neurone Disease', 'Managing Stress and Feeling Overwhelmed', 'Coping with Loneliness and Isolation', 'Coping with Grief and Bereavement', 'Managing Money Worries', 'Managing Family Tensions and Setting Boundaries', 'Alcohol Awareness and Making Healthier Choices', 'Managing Mental Health and Low Mood', 'Domestic Abuse and Staying Safe at Home'];
  function saved(k, v) { var id = k + (IND ? 'I' : 'C'); try { if (v !== undefined) { localStorage.setItem(id, JSON.stringify(v)); return v; } return JSON.parse(localStorage.getItem(id) || '[]') || []; } catch (e) { return v || []; } }
  function mk(t, i) {
    var al = WB.indexOf(t) > -1 ? 'Well-being allocated' : YP.indexOf(t) > -1 ? 'Young people' : ALLOC[i % ALLOC.length], cat0 = CAT[al];
    /* QA R2 Part B FIX 17: an individual has no company, so nothing reads "Company allocated" */
    if (IND && al !== 'Self allocated') al = 'Directly purchased'; if (!IND && i === 16) al = 'Directly purchased'; /* J69: one bought course that has expired */
    var st = STATUS[(i * 3 + 1) % STATUS.length], pct = st === 'Completed' ? 100 : st === 'In progress' ? 15 + (i * 17) % 80 : st === 'Paused' ? 40 : 0;
    return { id: i, t: t, price: LMS_COURSE_PRICE(t), slug: t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, ''), letter: t.charAt(0).toUpperCase(), alloc: al, cat: cat0, status: st, pct: pct,
      img: D.img(i, /Child|Paediatric/.test(t) ? 'early-years' : al === 'Young people' ? 'leaving-care' : al === 'Well-being allocated' ? 'social-work' : 'adult-care'), cpd: [1, 1.5, 2, 3, 4, 6][i % 6], mods: 4 + i % 7,
      score: st === 'Completed' ? 80 + (i * 7) % 20 /* J68: the pass mark is 80% */ : null, by: al === 'Company allocated' || al === 'Well-being allocated' || al === 'Young people' ? 'Brightwood North' : al === 'Directly purchased' ? 'Bought in the Shop' : 'You',
      level: (/Level [123]/.exec(t) || [])[0] || ['Awareness', 'Level 1', 'Level 2', 'Level 3'][i % 4] /* J75 C-189: a level in the name is the level */, certNo: 'VTH-' + (204811 + i * 53),
      /* J17 learner parity (rows 5, 7, 8, 14): sector, time spent and the live card states */
      /* J19 C47/C48 (I22/I28): live Refine filters and card details: delivery format, country, CPD minutes, short description (sample data) */
      fmt: i % 9 === 8 && i < 30 ? (i % 2 ? 'At Your Venue' : 'Virtual') : 'Online' /* J74 C-182: as the catalogue has it, and the course page shows the same */, country: ['UK', 'England', 'UK', 'Scotland', 'Wales', 'England', 'Northern Ireland', 'Ireland'][i % 8], desc: 'What you need to know about ' + t.replace(/ \(.*\)$/, '') + ', with real examples from care settings.',
      sector: LSECT[i % LSECT.length], comp: i % 4 === 1 || i === 14, resub: i === 14 || (IND && i === 13), review: i === 23, upd: i % 13 === 7, buy: false /* J69: a course already in the account is never sold again */ };
  }
  var courses = D.courses.concat(WB, YP, ['Care Certificate (15 standards)', 'Level 3 Safeguarding Lead']).map(mk);
  /* J68 (client Individual QA VTH-012, 026): every course has one timeline counted back from today: added, started, completed, due, and expired 12 months after it was added */
  var DAY = 864e5, NOW = new Date(new Date().setHours(12, 0, 0, 0)).getTime(), fmtD = function (t) { return new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).replace('Sept', 'Sep'); };
  function stamp(x) { var i = x.id, st = x.status, open = st === 'Not started' || st === 'In queue', a = x.own ? Math.max(0, Math.round((NOW - x.own) / DAY)) : i === 7 ? 350 /* its certificate runs out soon */ : st === 'Expired' ? 367 + (i * 7) % 40 : open ? (i * 7) % 40 : 45 + (i * 37) % 270, d = 3 + Math.floor((a - 10) * (i === 7 ? 9.4 : (i * 7) % 10) / 10);
    x.days = a; x.addT = NOW - a * DAY; x.expT = NOW + (365 - a) * DAY; x.added = fmtD(x.addT); x.expOn = fmtD(x.expT); x.startedOn = open ? '' : fmtD(x.addT + 2 * DAY); x.doneOn = st === 'Completed' ? fmtD(NOW - d * DAY) : '';
    x.dueT = st === 'Completed' ? NOW + (i % 12 + 4 - d) * DAY : st === 'Expired' ? x.expT - 30 * DAY : NOW + (i === 10 ? -3 : i === 30 ? -8 : Math.min(5 + (i * 23) % 95, 364 - a)) * DAY; x.due = fmtD(x.dueT); return x; }
  courses.forEach(stamp);
  function join(b) { var x = mk(b.t, courses.length); Object.assign(x, { own: b.d, alloc: b.a || 'Self allocated', cat: 'Vocational', by: 'You', status: 'Not started', pct: 0, score: null, comp: false, resub: false, review: false, upd: false }); courses.push(stamp(x)); return x; }
  saved('lcOwn').forEach(join);
  /* J69: free specialist courses, 2 a month */
  function freeLeft() { var m = new Date(NOW), k = m.getFullYear() * 12 + m.getMonth(); return Math.max(0, 2 - saved('lcOwn').filter(function (b) { var d = new Date(b.d); return b.free && d.getFullYear() * 12 + d.getMonth() === k; }).length); }
  function has(t) { return courses.filter(function (x) { return x.t === t; })[0]; }
  function addOwn(t, free) { if (has(t)) return false; var l = saved('lcOwn'), b = { t: t, d: NOW }; if (free) b.free = 1; l.push(b); saved('lcOwn', l); refresh(join(b)); return true; }
  function takeFree(t) { return freeLeft() ? addOwn(t, 1) : false; }
  /* J69: one rule for late courses, certificates and compliance, used on every page */
  function late(x) { return ['Completed', 'Expired'].indexOf(x.status) < 0 && x.dueT < Date.now() - DAY; }
  function stBadge(x) { return UI.badge(x.status) + (late(x) ? ' ' + UI.badge('Overdue', 'coral') : ''); }
  function cert(x) { var d = new Date(x.doneOn), e = new Date(d); e.setFullYear(e.getFullYear() + 1); var n = (e - NOW) / DAY; return { issued: x.doneOn, exp: fmtD(e), st: n < 0 ? 'Expired' : n <= 60 ? 'Expiring soon' : 'Valid' }; }
  function done() { return courses.filter(function (x) { return x.status === 'Completed'; }); }
  function compl() { var al = courses.filter(function (x) { return x.alloc !== 'Directly purchased' && x.alloc !== 'Self allocated'; }), ok = al.filter(function (x) { return x.status === 'Completed'; }).length; return { al: al, ok: ok, pct: al.length ? Math.round(ok / al.length * 100) : 0 }; }
  /* the two subscriptions on the account, each with its own facts (price = the Shop's one-learner price) */
  var SUBS = [{ t: 'Annual Subscription', end: '31 Mar 2027', left: 'unlimited courses', price: 39 }, { t: 'Mandatory Care Subscription', end: '30 Jun 2027', left: '6 courses left' }];
  function bal(k) { return window.LMSSHOP ? LMSSHOP.bal(k || 'credits') : 0; }
  function cr() { var n = bal(); return n + (n === 1 ? ' credit' : ' credits'); }
  function noReset(x) { return !x.pct || x.status === 'In queue' || x.status === 'Expired'; }
  function when(x) { return x.status === 'Completed' ? ['Completed on', x.doneOn] : x.status === 'Expired' ? ['Expired on', x.expOn] : x.status === 'In progress' || x.status === 'Paused' ? ['Started on', x.startedOn] : ['', '']; }
  function ago(x) { var n = x.days; return n ? n + (n === 1 ? ' day' : ' days') : 'Today'; }
  function spent(x) { var m = Math.round(x.pct / 100 * x.cpd * 60); return m ? (m >= 60 ? Math.floor(m / 60) + 'h ' : '') + (m % 60) + 'm' : '–'; }
  function find(slug) { return courses.filter(function (x) { return x.slug === slug; })[0] || courses[0]; }
  function link(x) { return 'l-course.html?c=' + x.slug; }
  function mon(n) { var d = new Date(NOW); return new Date(d.getFullYear(), d.getMonth() + (n || 0), 1).toLocaleDateString('en-GB', { month: 'long' }); }
  /* J68 (VTH-004, 009, 011, 016, 018): every course pop-up is about the course it was opened from: its card or table row, else the course page we are on */
  var OVER = {};
  function of(op) { var s = '', t = '', q = new URLSearchParams(location.search), h, a, x;
    if (op && op.closest) { h = op.closest('article,tr'); a = h && h.querySelector('a[href*="l-course.html?c="]'); if (a) { a = new URL(a.href).searchParams; s = a.get('c') || ''; t = a.get('t') || ''; } if (!s && op.dataset.course && op.dataset.course[0] !== '{') t = op.dataset.course; }
    if (!s && !t && /l-course/.test(location.pathname)) { s = q.get('c') || courses[0].slug; t = q.get('t') || ''; }
    x = courses.filter(function (y) { return s ? y.slug === s : y.t === t; })[0];
    if (!x || (t && t !== x.t)) return Object.assign({}, x || courses[2], t || s ? { t: (t || s.replace(/-/g, ' ')).slice(0, 120), slug: s, status: 'Not started', pct: 0, base: null, score: null } : {});
    return h && h.closest('[data-table="dpT"]') && OVER[x.slug] || x; }
  /* quiz attempts for one course: what the learner did in this browser, else sample attempts that end in the course's own score */
  function tries(x) { var h = x.slug ? rec(x).quiz.hist : []; if (h.length) return h.map(function (a, k) { return { id: k + 1, a: 'Attempt ' + (k + 1), d: a.on, s: a.pct, r: a.ok ? 'Passed' : 'Failed', tm: a.ms ? dur(a.ms) : '–' }; });
    var ok = x.status === 'Completed', n = ok ? 1 + x.id % 3 : 0 /* J69: the quiz stays locked until every lesson is done, so an open course has no sample result */, end = ok ? Date.parse(x.doneOn) : NOW;
    return Array.from({ length: n }, function (_, k) { var last = k === n - 1, s = ok && last ? x.score : 48 + (x.id * 5 + k * 13) % 30; return { id: k + 1, a: 'Attempt ' + (k + 1), d: fmtD(end - (n - 1 - k) * 2 * DAY), s: s, r: s >= 80 ? 'Passed' : 'Failed', tm: dur((7 + (x.id * 3 + k * 5) % 9) * 6e4 + ((x.id * 7 + k * 11) % 50 + 5) * 1e3) }; }); }
  /* J74 C-173: one way to write how long a quiz took, used on the results page, the history and Quiz Activity */
  function dur(ms) { var s = Math.max(1, Math.round(ms / 1000)), m = Math.floor(s / 60), h = Math.floor(m / 60); return h ? h + 'h ' + (m % 60) + 'm' : m ? m + ' min' + (s % 60 ? ' ' + s % 60 + ' sec' : '') : s + ' sec'; }
  var mine = function (x) { return IND || x.alloc === 'Directly purchased'; }, inc = function (x) { return D.money(x.price * 1.2); };
  function learn(x) { return /safeguarding adults/i.test(x.t) ? ['The six principles of safeguarding', 'Types and signs of abuse and neglect', 'How to respond to a disclosure', 'Recording and reporting concerns', 'Your role in multi-agency working'] : ['The law and guidance that apply to your role', 'How to spot risks early and what to do', 'How to record and report clearly', 'Where to get support']; }
  /* the five benefits live lists under What's Included, on the course page and in the catalogue pop-ups (VTH-015) */
  var INCL = ['Unlimited access', 'Course badge', 'Course certificate', 'Include extensive handbook', 'Include learning outcome report'];
  /* live's sharing choices (VTH-013) */
  function share(x) { return '<div class="lc-shr"><button type="button" class="btn btn--sm btn--white" data-lcshare aria-expanded="false">' + LMS_IC('ext') + 'Share</button><div class="lc-shp" hidden><b>Share this course:</b><p>' + ['WhatsApp', 'Email', 'LinkedIn', 'X', 'Facebook'].map(function (s) { return '<button type="button" class="btn btn--sm btn--white" data-toast="Opening ' + s + ' to share this course (prototype).">' + s + '</button>'; }).join('') + '<button type="button" class="btn btn--sm btn--white" data-lccopy="' + esc(x.slug) + '">' + LMS_IC('link') + 'Copy link</button></p><small class="muted">Sharing this page is free. It grants no access to the course and uses no credit.</small></div></div>'; }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-lcshare],[data-lccopy]'); if (!b) return;
    if (b.hasAttribute('data-lcshare')) { var p = b.nextElementSibling; p.hidden = !p.hidden; b.setAttribute('aria-expanded', !p.hidden); return; }
    try { navigator.clipboard.writeText('https://www.vocationaltraininghub.com/en/course/' + b.dataset.lccopy).catch(function () {}); } catch (z) {} LMSAPP.toast('Link copied.'); });
  function letters() { return 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''); }

  /* ---------- pop-ups used on every course list (inventory I3 / I5 / C1–C5) ---------- */
  /* I-101: live Quick Buy: course, learning sector, bundle type, the bundles for it, total, Go to checkout. Bundles and prices are the Shop's own (sector price lists). The order summary and card step follows. */
  var QB = { st: { c: '', s: '', k: 'credits' /* J82 C-216: starts on Credit */, b: null }, T: [['credits', 'Credit', 'bag'], ['multi-credits', 'Multi Credits', 'users'], ['subscriptions', 'Subscription', 'calendar']],
    sect: function () { return window.SHOP ? SHOP.sectors().filter(function (x) { return x.slug === QB.st.s; })[0] : null; },
    list: function () { return window.SHOP && QB.st.k ? SHOP.bundles(LMSAPP.ctx(), QB.st.k, QB.st.s).filter(function (b) { return !b.ent; }) : []; },
    name: function (b) { return QB.st.k === 'subscriptions' ? SHOP.plural(b.n, 'learner') + ' · 12 months' : SHOP.plural(b.n, 'credit'); },
    kv: function () { var q = QB.st; if (!q.b) return []; return [['Learning sector', esc((QB.sect() || {}).name || '')], ['Bundle', QB.T.filter(function (x) { return x[0] === q.k; })[0][1] + ' · ' + QB.name(q.b)]]; },
    panel: function () { var l = QB.list(), M = UI.data.money;
      if (!QB.st.k) return '<div class="qb__none"><span aria-hidden="true">!</span><b>Select Bundle Type</b><p>Choose the bundle type to see the available bundles</p></div>';
      if (!l.some(function (b) { return b.p != null; })) return '<div class="qb__none"><b>Price on request</b><p>This sector has no price list yet. Ask us and we’ll quote you.</p><button type="button" class="btn btn--sm btn--white" data-pop="liveChat" data-chat-msg="' + esc('Price request: ' + QB.st.c + ', ' + ((QB.sect() || {}).name || '')) + '">Ask on live chat</button></div>';
      return '<div class="qb__l" role="radiogroup" aria-label="Available bundles">' + l.map(function (b, i) { return '<label class="opt"><input type="radio" name="qbB" value="' + i + '"' + (QB.st.b && QB.st.b.id === b.id ? ' checked' : '') + '><span><b>' + QB.name(b) + '</b><small>' + M(b.p) + ' + VAT · ' + M(b.p / b.n) + ' per ' + (QB.st.k === 'subscriptions' ? 'learner' : 'credit') + '</small></span></label>'; }).join('') + '</div>'; },
    draw: function () { var p = document.getElementById('qbP'), g = document.querySelector('#popBox .pop__f .btn--primary'), b = QB.st.b; if (!p) return; p.innerHTML = QB.panel(); document.getElementById('qbTot').textContent = UI.data.money(b ? b.p : 0) + (b ? ' + VAT' : ''); if (g) g.disabled = !b;
      [].forEach.call(document.querySelectorAll('[data-qbt]'), function (x) { x.setAttribute('aria-pressed', x.dataset.qbt === QB.st.k); }); },
    pop: function (code, pay) { return { code: code, t: 'Quick Buy - Get Instant Access To Our Bundles!', ic: 'cart', wide: 1, body: function (c, op) {
      var t = (op && op.dataset && op.dataset.course) || (window.__ccDet || {}).t || of(op).t; if (QB.st.c !== t || !QB.st.s) QB.st = { c: t, s: window.SHOP ? SHOP.sectorOf(c).slug : '', k: 'credits', b: null };
      return '<p class="pop__lead">Select the sector and bundle type to purchase the best option for your course allocation. Choose between credit-based or subscription bundles and filter to find the perfect fit!</p><div class="qb__t"><p><small>Course:</small><b>' + esc(t) + '</b></p><label class="fld" for="qbS"><span class="fld__l">Learning sector:</span><select id="qbS">' + (window.SHOP ? SHOP.sectors() : []).map(function (x) { return '<option value="' + x.slug + '"' + (x.slug === QB.st.s ? ' selected' : '') + '>' + esc(x.name) + '</option>'; }).join('') + '</select></label></div>' +
        '<h3 class="qb__h">Choose Bundle Type</h3><p class="muted">Choose the type of bundle you want to buy for this course.' + (c.learner ? '' : ' After you buy, it is added to your account, ready to allocate to your learners.') + '</p>' + (c.learner ? '' : '<p class="muted qb__own"><b>Already have a bundle that includes this course?</b> You don’t need to buy another one. <a class="lnk" href="' + c.href(c.role === 'sub' ? '/allocate-multiple-courses' : '/edit-learner-details') + '">Allocate it to your learners</a> instead.</p>') /* J67 VTH-076: buying and allocating are told apart; our wording, live mixes them */ + '<div class="qb__k" role="group" aria-label="Bundle type">' + QB.T.map(function (x) { return '<button type="button" class="btn btn--sm btn--white" data-qbt="' + x[0] + '" aria-pressed="' + (x[0] === QB.st.k) + '">' + LMS_IC(x[2]) + x[1] + '</button>'; }).join('') + '</div>' +
        '<div id="qbP" aria-live="polite">' + QB.panel() + '</div><p class="qb__tot">Total Amount: <b id="qbTot">' + UI.data.money(QB.st.b ? QB.st.b.p : 0) + (QB.st.b ? ' + VAT' : '') + '</b></p>'; },
      acts: function (c, op) { var t = (op && op.dataset && op.dataset.course) || ''; return [{ t: 'Cancel', kind: 'ghost', close: 1 }, { t: 'Go to checkout &gt;&gt;', kind: 'primary', go: pay, disabled: !(QB.st.b && (!t || t === QB.st.c)) }]; } }; } };
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-qbt]'); if (b) { QB.st.k = b.dataset.qbt; QB.st.b = null; QB.draw(); } });
  document.addEventListener('change', function (e) { if (e.target.id === 'qbS') { QB.st.s = e.target.value; QB.st.b = null; QB.draw(); } else if (e.target.name === 'qbB') { QB.st.b = QB.list()[+e.target.value]; QB.draw(); var r = document.querySelector('[name="qbB"]:checked'); if (r) r.focus({ preventScroll: true }); } });
  function pops(code) {
    var cr = function (x) { return x; };
    return {
      lcQuiz: { code: code, t: 'Quiz activity', ic: 'chart', wide: 1, body: function (c, op) { var x = of(op), rows = tries(x).reverse();
        return '<p class="pop__lead"><b>' + esc(x.t) + '</b> · end-of-course quiz. The pass mark is <b>80%</b>.</p>' + (rows.length ? UI.table({ id: 'lcQuizT', caption: 'Quiz attempts', size: 4, search: false, rows: rows,
          cols: [{ t: 'Attempt', k: 'a' }, { t: 'Date', k: 'd' }, { t: 'Score', f: function (r) { return r.s + '%'; }, num: 1 }, { t: 'Time taken', k: 'tm' }, { t: 'Result', f: function (r) { return UI.badge(r.r, r.r === 'Passed' ? 'mint' : 'coral'); } }] }) : '<div class="empty">' + LMS_IC('chart') + '<b>No quiz attempts yet</b><span>' + (x.status === 'Expired' ? 'This course expired before the quiz was taken.' : 'The quiz opens when you have finished all the lessons in this course.') + '</span></div>'); } },
      lcReset: { code: code, t: 'Reset this course?', tone: 'coral', ic: 'alert', body: function (c, op) { return '<p class="pop__lead lc-pn"><b>' + esc(of(op).t) + '</b></p><p class="pop__lead">You can reset a course <b>once for free</b>. Your progress and quiz results for this course will be cleared and you will start again from Module 1.</p>' + UI.note('This can’t be undone. Your certificate from the earlier attempt is kept in Certificates &amp; Documents.', 'yellow', 'alert'); },
        acts: [{ t: 'Cancel', kind: 'ghost', close: 1 }, { t: 'Use my free reset', kind: 'danger', done: 'Course reset. (Prototype: nothing was changed.)' }] },
      lcResetUsed: { code: code, t: 'Free reset already used', tone: 'yellow', ic: 'alert', body: function (c, op) { return '<p class="pop__lead lc-pn"><b>' + esc(of(op).t) + '</b></p><p class="pop__lead">You have already used your free reset for this course. To take it again, re-allocate it with a credit or your subscription.</p>'; },
        acts: [{ t: 'Cancel', kind: 'ghost', close: 1 }, { t: 'Choose how to pay', kind: 'primary', go: 'lcPay' }] },
      lcRealloc: { code: code, t: 'Re-allocate this course?', ic: 'swap', body: function () { return '<p class="pop__lead">This gives you a fresh copy of the course. It uses <b>1 credit</b> from your Online Bundle (' + bal() + ' left).</p>' + UI.form({ cols: 1, submit: false, fields: [{ t: 'Course', type: 'select', opts: courses.filter(function (x) { return x.status === 'Completed' || x.status === 'Expired'; }).map(function (x) { return x.t; }) }] }) + UI.kv([['Paid from', 'Online Bundle · credits never expire'], ['New due date', fmtD(NOW + 60 * DAY)]]); },
        acts: [{ t: 'Cancel', kind: 'ghost', close: 1 }, { t: 'Re-allocate', kind: 'primary', done: 'Course re-allocated. (Prototype: nothing was changed.)' }] },
      lcReallocFail: { code: code, t: 'We couldn’t re-allocate this course', tone: 'coral', ic: 'alert', body: '<p class="pop__lead">Your bundle has no credits left, so the course wasn’t re-allocated. Buy credits' + (IND ? ' and try again.' : ' or ask your manager to allocate it for you.') + '</p>',
        acts: [{ t: 'Close', kind: 'ghost', close: 1 }, { t: 'Request help', go: 'requestHelp' }, { t: 'Buy credits', kind: 'primary', href: 'buy-credits.html' }] },
      lcDesc: { code: code, t: 'Course description', ic: 'book', body: function (c, op) { var x = of(op); return '<img class="lc-popimg" src="' + x.img + '" alt="">' + '<p class="pop__lead"><b>' + esc(x.t) + '</b></p><p>' + esc(/safeguarding adults/i.test(x.t) ? 'Learn how to spot the signs that someone could be at risk of harm, what to do if you’re worried, and how to record and report concerns in line with the Care Act 2014.' : 'What you need to know about ' + x.t + ', with real examples from care settings. You can stop and start at any time, and your progress is saved.') + '</p>' + UI.kv([['Level', x.level], ['Modules', x.mods + ' modules'], ['CPD', x.cpd + (x.cpd === 1 ? ' hour' : ' hours')], ['Certificate', 'Yes, valid for 1 year']]); },
        acts: [{ t: 'Close', kind: 'ghost', close: 1 }, { t: 'Full details', go: 'lcDetail' }] },
      lcDetail: { code: code, t: 'Course details', ic: 'notes', wide: 1, body: function (c, op) { var x = of(op); return '<p class="pop__lead lc-pn"><b>' + esc(x.t) + '</b></p>' + UI.tabs({ pills: 1, label: 'Course details', items: [
        { t: 'Overview', body: '<p>' + (/safeguarding adults/i.test(x.t) ? 'This course is for anyone working with adults who may be at risk. It meets the Core Skills Training Framework and the Care Certificate Standard 10.' : 'This course gives you the knowledge you need to keep people safe and meet the standards your regulator expects. At the end there is a short quiz; pass it to get your certificate.') + '</p>' + UI.kv([['Level', x.level], ['Modules', x.mods + ' modules'], ['CPD', x.cpd + (x.cpd === 1 ? ' hour' : ' hours')]]) },
        { t: 'You will learn', body: '<ul class="ticks">' + learn(x).map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' },
        { t: 'Modules', body: '<ol class="lc-ol">' + plan(x).mods.map(function (m) { return '<li>' + esc(m.t) + (m.quiz ? ' (pass mark 80%)' : '') + '</li>'; }).join('') + '</ol>' },
        { t: 'Accreditation', body: '<p>CPD certified · Skills for Care endorsed provider · Certificate valid for 12 months.</p>' }] }); } },
      lcVerify: { code: code, t: 'Please verify your email', ic: 'bell', body: function (c) { return '<p class="pop__lead">Before you start a course, please confirm your email address. We sent a link to <b>' + esc(c.R.email) + '</b>.</p><p class="pop__small">Can’t find it? Check your junk folder, or send it again.</p>'; },
        acts: [{ t: 'Close', kind: 'ghost', close: 1 }, { t: 'Send the link again', kind: 'primary', done: 'Verification email sent again. (Prototype)' }] },
      lcNotAuth: { code: code, t: 'This course isn’t in your bundle', tone: 'yellow', ic: 'lock', body: '<p class="pop__lead">Your current bundle doesn’t include this course. You can buy it on its own' + (IND ? '.' : ' or ask your employer to add it for you.') + '</p>',
        acts: [{ t: 'Close', kind: 'ghost', close: 1 }].concat(IND ? [] : [{ t: 'Ask my employer', done: 'Request sent to your employer. (Prototype)' }]).concat([{ t: 'Buy this course', kind: 'primary', go: 'lcPay' }]) },
      lcAdd: { code: code, t: 'Add a course', ic: 'plus', body: function () { return UI.form({ cols: 1, submit: false, fields: [
        { t: 'Course', type: 'select', req: 1, opts: ['Choose a course…'].concat(D.courses.slice(0, 14)) }, { t: 'Pay with', type: 'radio', opts: ['Online Bundle (' + cr() + ' left)', 'Annual Subscription (unlimited until ' + SUBS[0].end + ')', 'Pay by card'] }, { t: 'I’d like to start today', type: 'check', val: 1 }] }); },
        acts: [{ t: 'Cancel', kind: 'ghost', close: 1 }, { t: 'Add course', kind: 'primary', done: 'Course added to My Courses. (Prototype)' }] },
      /* J68 VTH-011: a course you bought or added yourself is renewed by buying it again (as the catalogue says); only a course your employer gave you goes to a manager */
      lcReqExpired: { code: code, t: function (c, op) { return mine(of(op)) ? 'Renew an expired course' : 'Request an expired course'; }, ic: 'clock', body: function (c, op) { var x = of(op), on = x.status === 'Expired' ? x.expOn : fmtD(NOW - 30 * DAY), h = '<p class="pop__lead"><b>' + esc(x.t) + '</b> expired on <b>' + on + '</b>.';
        return mine(x) ? h + '</p><p>You manage this course yourself, so you don’t need anyone’s approval. Buy it again for another 12 months of access, or ask our support team if you think the date is wrong.</p>' + UI.note('Certificates you already earned stay in Certificates &amp; Documents.', 'mint', 'award')
          : h + ' Ask your manager to give you access again.</p>' + UI.form({ cols: 1, submit: false, fields: [{ t: 'Reason', type: 'select', opts: ['I need to finish it', 'My certificate has run out', 'I was off work', 'Something else'] }, { t: 'Message to your manager', type: 'textarea', ph: 'Optional' }] }); },
        acts: function (c, op) { return mine(of(op)) ? [{ t: 'Cancel', kind: 'ghost', close: 1 }, { t: 'Ask support', go: 'requestHelp' }, { t: 'Buy again', kind: 'primary', go: 'lcQuick' }] : [{ t: 'Cancel', kind: 'ghost', close: 1 }, { t: 'Send request', kind: 'primary', done: 'Request sent to your manager. (Prototype)' }]; } },
      lcPay: { code: code, t: 'Choose a payment option', ic: 'card', body: function (c, op) { var x = of(op); return '<p class="pop__lead">How would you like to pay for <b>' + esc(x.t) + '</b>?</p><div class="lc-opts">' +
        [['bag', 'Use a credit', cr() + ' left in your Online Bundle'], ['calendar', 'Use my subscription', 'Annual Subscription · unlimited courses until ' + SUBS[0].end], ['card', 'Pay by card or PayPal', 'One-off payment · ' + inc(x) + ' inc. VAT']].map(function (o, i) { return '<label class="opt"><input type="radio" name="lcpay"' + (i ? '' : ' checked') + '><span>' + LMS_IC(o[0]) + '<b>' + o[1] + '</b><small>' + o[2] + '</small></span></label>'; }).join('') + '</div>'; },
        acts: [{ t: 'Cancel', kind: 'ghost', close: 1 }, { t: 'Continue', kind: 'primary', go: 'lcPayCard' }] },
      /* J17 row 9: live Quick Buy → Order Summary + card payment (prototype: nothing is charged) */
      lcQuick: QB.pop(code, 'lcQuickPay'),
      lcQuickPay: { code: code, t: 'Quick Buy', ic: 'card', wide: 1, body: function (c, op) { var t = (op && op.dataset && op.dataset.course) || QB.st.c || of(op).t, mo = ['Month'].concat(Array.from({ length: 12 }, function (_, i) { return ('0' + (i + 1)).slice(-2); })), yr = ['Year'].concat(Array.from({ length: 10 }, function (_, i) { return String(2026 + i); }));
        return '<div class="row2 row2--even"><section class="card blk"><h3>Order Summary</h3>' + (function () { var q = QB.st.b, p = q ? q.p : LMS_COURSE_PRICE(t); return UI.kv([['Course', esc(t)]].concat(QB.kv()).concat([['Price', UI.data.money(p)], ['VAT', UI.data.money(p * 0.2)], ['Total', '<b>' + UI.data.money(p * 1.2) + '</b>']])); })() + '</section><section class="card blk"><h3>Payment</h3>' +
          '<label class="opt opt--sm"><input type="radio" name="lcqm" checked> Credit or debit card</label>' + UI.form({ cols: 2, submit: false, fields: LMS_QB_FIELDS(mo, yr) }) +
          '<p class="pop__small">Prototype: no payment is taken.</p></section></div>'; },
        acts: [{ t: 'Back', kind: 'ghost', go: 'lcQuick' }, { t: 'Cancel payment', kind: 'ghost', close: 1 }, { t: 'Proceed to Payment', kind: 'primary', run: function () { return LMS_QB_CHECK(); }, done: 'Payment complete. (Prototype: no payment was taken.)' }] },
      lcOutcomes: { code: code, t: 'Course Outcomes', ic: 'award', body: function (c, op) { var x = of(op); return '<p class="pop__lead lc-pn"><b>' + esc(x.t) + '</b></p><p class="pop__lead">What you can now do after this course:</p><ul class="ticks"><li>Explain the key law and guidance</li><li>Spot the signs and know what to do</li><li>Record and report concerns correctly</li></ul>' + (x.score ? UI.kv([['Your score', x.score + '%'], ['Completed', x.doneOn]]) : '') + share(x); } },
      lcPayCard: { code: code, t: 'Choose a payment option', ic: 'card', body: function (c, op) { var x = of(op); return '<p class="pop__lead">Pay <b>' + inc(x) + '</b> (inc. VAT) for <b>' + esc(x.t) + '</b>.</p><div class="lc-opts">' +
        [['card', 'Debit or credit card', 'Visa, Mastercard, Amex'], ['globe', 'PayPal', 'You’ll go to PayPal to finish']].map(function (o, i) { return '<label class="opt"><input type="radio" name="lcpay2"' + (i ? '' : ' checked') + '><span>' + LMS_IC(o[0]) + '<b>' + o[1] + '</b><small>' + o[2] + '</small></span></label>'; }).join('') + '</div><label class="chk chk--box"><input type="checkbox"> I agree to the <button type="button" class="lnk" data-pop="buyTerms">Terms &amp; Conditions</button></label>'; },
        acts: function (c, op) { return [{ t: 'Back', kind: 'ghost', go: 'lcPay' }, { t: 'Pay ' + inc(of(op)), kind: 'primary', done: 'Payment complete. (Prototype: no payment was taken.)' }]; } }
    };
  }

  /* ---------- course card + list ---------- */
  /* the one main button for a course in its current status */
  function goBtn(x) {
    return x.status === 'Expired' ? '<button type="button" class="btn btn--sm btn--white" data-pop="lcReqExpired">Expired Course</button>'
      : x.status === 'In queue' ? '<button type="button" class="btn btn--sm btn--white" data-toast="This course starts when you finish the one before it.">In queue</button>'
      : x.status === 'Paused' ? '<button type="button" class="btn btn--sm btn--white" data-pop="coursePaused">Why paused?</button>'
      : '<a class="btn btn--sm btn--primary" href="' + link(x) + '">' + (x.status === 'Completed' ? 'View course' : x.status === 'Not started' ? 'Start Course' : 'Continue Course') + '</a>';
  }
  function acts(x) {
    /* J17 row 8: live card states (Start Course / Continue Course / Expired Course / Quick Buy / Course being updated / Re-submit / Competency Assessment / Course Outcomes / View Activity) */
    var extra = (x.status === 'Completed' ? '<button type="button" class="btn btn--sm btn--white" data-pop="lcOutcomes">Course Outcomes</button>' : '') +
      (x.comp && x.status !== 'Not started' ? LMSCQ.btn(x.t) || '<a class="btn btn--sm btn--white" href="' + link(x) + '#competency">Competency Assessment</a>' : '') +
      (x.status !== 'Not started' ? '<button type="button" class="btn btn--sm btn--white" data-pop="lcQuiz">View Activity</button>' : '');
    if (x.upd) return '<button type="button" class="btn btn--sm btn--white" disabled>Course being updated</button>' + extra;
    if (x.resub && !LMSCQ.done(x.t) && x.status === 'In progress') extra = '<a class="btn btn--sm btn--white" href="' + link(x) + '#competency">Re-submit</a>' + extra; /* J69: next to Continue Course, only where work was sent back */
    if (x.review && x.status === 'In progress') extra = UI.badge('IN REVIEW', 'yellow') + extra;
    var go = goBtn(x);
    return go + extra + '<button type="button" class="iconb" aria-label="Course description: ' + esc(x.t) + '" title="Course description" data-pop="lcDesc">' + LMS_IC('notes') + '</button>' +
      '<button type="button" class="iconb" aria-label="Quiz activity: ' + esc(x.t) + '" title="Quiz activity" data-pop="lcQuiz">' + LMS_IC('chart') + '</button>' +
      '<button type="button" class="iconb" aria-label="Reset: ' + esc(x.t) + '" title="Reset course"' + resetAttr(x) + '>' + LMS_IC('swap') + '</button>';
  }
  /* J69: one reset rule everywhere: the first reset of a course is free, after that it is re-allocated; off while there is no progress to clear */
  function resetAttr(x) { return noReset(x) ? ' disabled data-why="There is no progress to reset yet."' : ' data-pop="' + (x.id % 3 ? 'lcReset' : 'lcResetUsed') + '"'; }
  function card(x) {
    return '<article class="ccard lc-card"><img class="ccard__img" src="' + x.img + '" alt="" loading="lazy"><div class="ccard__b"><div class="lc-tags">' + stBadge(x) + '<span class="lc-cat">' + esc(x.cat) + '</span></div>' +
      '<h3><a href="' + link(x) + '">' + esc(x.t) + '</a></h3><p class="lc-tags">' + UI.badge(x.level, 'violet') + UI.badge(x.country, 'grey') + UI.badge('CPD Minutes: ' + Math.round(x.cpd * 60), 'mint') + UI.badge(x.fmt, 'grey') + '</p><p class="muted lc-desc">' + esc(x.desc) + '</p><p class="ccard__meta"><span>' + LMS_IC('clock') + x.cpd + ' CPD hrs</span><span>' + x.mods + ' modules</span><span>Due ' + x.due + '</span></p>' + (x.status === 'In progress' ? '<p class="muted lc-exp">Course Expire: ' + x.expOn + '</p>' : '') +
      (x.status === 'Expired' || x.status === 'In queue' ? '' : '<div class="lc-prog">' + UI.progress(x.pct, 'Progress: ' + x.t) + '<b>' + x.pct + '%</b></div>') +
      '<div class="ccard__f lc-acts">' + acts(x).replace(/<button type="button" class="iconb"([^>]*title="(Course description|Quiz activity|Reset course)"[^>]*>)([\s\S]*?)<\/button>/g, function (m, a, t, i) { return '<button type="button" class="iconb iconb--t"' + a + i + '<span>' + { 'Course description': 'Info', 'Quiz activity': 'Quiz', 'Reset course': 'Reset' }[t] + '</span></button>'; }) + '</div></div></article>';
  }
  var COLS = [
    { t: 'Name', f: function (x) { return '<span class="lc-row"><img src="' + x.img + '" alt="" loading="lazy"><span><a class="lc-t" href="' + link(x) + '">' + esc(x.t) + '</a><small class="muted">' + esc(x.cat) + ' · ' + esc(x.alloc) + '</small></span></span>'; } },
    { t: 'Status', f: stBadge },
    { t: 'Progress', f: function (x) { return x.status === 'Expired' || x.status === 'In queue' ? '' : '<span class="lc-prog">' + UI.progress(x.pct, 'Progress') + '<b>' + x.pct + '%</b></span>'; } },
    { t: 'Due', k: 'due' },
    { t: 'Actions', f: function (x) { return '<span class="lc-acts">' + acts(x) + '</span>'; } }];

  /* J17 row 7: the live list columns Name | Score | Time | Status (ours kept after them) */
  var SCORE = { t: 'Score', f: function (x) { return x.score != null ? x.score + '%' : '–'; }, num: 1 }, TIME = { t: 'Time', f: spent };
  var LCOLS = [COLS[0], SCORE, TIME, COLS[1], COLS[2], COLS[3], COLS[4]];
  /* list = filtered course array; o = {id, title} → toolbar (category chips, sort, list/grid, A–Z) + a table and a grid over the same rows */
  function browser(list, o) {
    var id = o.id || 'lcB', rows = list.slice().sort(function (a, b) { return a.dueT - b.dueT; }) /* J74 C-174: starts in Due date order, earliest first */, F = [{ k: 'status', t: 'Status', opts: ['Not started', 'In progress', 'Completed', 'In queue', 'Paused', 'Expired'] }, { k: 'cat', t: 'Category', opts: ['Vocational', 'Well-being', 'Life Skills'] }, { k: 'letter', t: 'Starts with', opts: letters() }, { k: 'sector', t: 'Sector', opts: ALLSECT }, { k: 'fmt', t: 'Delivery format', opts: ['Online', 'Virtual', 'At Your Venue'] }, { k: 'level', t: 'Level', opts: ['Awareness', 'Level 1', 'Level 2', 'Level 3'] }, { k: 'country', t: 'Country', opts: ['England', 'Northern Ireland', 'Scotland', 'Wales', 'Ireland', 'UK'] }];
    window.__lcRows = window.__lcRows || {}; window.__lcRows[id] = rows;
    var chips = '<div class="chips lc-chips" role="group" aria-label="Course category">' + ['All', 'Vocational', 'Well-being', 'Life Skills'].map(function (t, i) { return '<button type="button" class="chip' + (i ? '' : ' is-on') + '" aria-pressed="' + !i + '" data-lccat="' + id + '" data-v="' + (i ? t : '') + '">' + t + '</button>'; }).join('') + '</div>';
    var tools = '<div class="lc-tools"><label class="lc-sort"><span>Sort</span><select data-lcsort="' + id + '"><option value="due">Due date</option><option value="az">Title: A–Z</option><option value="za">Title: Z–A</option><option value="added">Newly Added</option><option value="old">Oldest Added</option><option value="ph">Price: High to Low</option><option value="pl">Price: Low to High</option><option value="pct">Progress</option></select></label>' +
      '<div class="lc-view" role="group" aria-label="View"><button type="button" aria-pressed="false" data-lcview="' + id + '" data-v="list">' + LMS_IC('menu') + '<span>List</span></button><button type="button" aria-pressed="true" data-lcview="' + id + '" data-v="grid">' + LMS_IC('book') + '<span>Grid</span></button></div></div>';
    var az = '<nav class="lc-az" aria-label="Filter by first letter"><button type="button" class="is-on" aria-pressed="true" data-lcaz="' + id + '" data-v="">All</button>' + letters().map(function (l) { var has = rows.some(function (x) { return x.letter === l; }); return '<button type="button" aria-pressed="false" data-lcaz="' + id + '" data-v="' + l + '"' + (has ? '' : ' disabled') + '>' + l + '</button>'; }).join('') + '</nav>';
    /* J17 rows 5/6: live "Choose a sector to get started" pills with counts, Filters (count), Clear filters */
    var sect = '<div class="lc-sect"><h2>Choose a sector to get started</h2><div class="chips" role="group" aria-label="Sector"><button type="button" class="chip is-on" aria-pressed="true" data-lcsec="' + id + '" data-v="">All <span class="lc-n">' + rows.length + '</span></button>' + LSECT.map(function (t) { var n = rows.filter(function (x) { return x.sector === t; }).length; return !n ? '' : '<button type="button" class="chip" aria-pressed="false" data-lcsec="' + id + '" data-v="' + esc(t) + '">' + esc(t) + ' <span class="lc-n">' + n + '</span></button>'; }).join('') + '</div></div>';
    var fbar = '<div class="lc-fbar"><button type="button" class="btn btn--sm btn--white lc-fbtn" data-lcfopen aria-expanded="false">' + LMS_IC('menu') + '<span data-lcfc="' + id + '">Filters (0)</span></button><span class="lc-fc" data-lcfc="' + id + '">Filters (0)</span><button type="button" class="btn btn--sm btn--white" data-lcclear="' + id + '">Clear filters</button></div>';
    return '<div class="lc-browser" data-lcb="' + id + '">' + sect + '<div class="lc-top">' + chips + tools + '</div>' + fbar + az + /* order on phones: Filters button first */
      '<div data-lcpane="grid">' + UI.cards({ id: id + 'G', items: rows, size: 6, search: true, ph: 'Course name or keyword', filters: F, card: card, cls: 'g--3' }) + '</div>' +
      '<div data-lcpane="list" hidden>' + UI.table({ id: id + 'L', caption: o.title || 'My courses', rows: rows, size: 8, ph: 'Course name or keyword', filters: F, cols: LCOLS }) + '</div></div>';
  }
  function setSel(id, i, v) { ['G', 'L'].forEach(function (s) { var el = document.querySelector('[data-tf="' + id + s + '"][data-i="' + i + '"]'); if (el) { el.value = v; el.dispatchEvent(new Event('change', { bubbles: true })); } }); }
  function redraw(id) { ['G', 'L'].forEach(function (s) { var q = document.querySelector('[data-tq="' + id + s + '"]'); if (q) q.dispatchEvent(new Event('input', { bubbles: true })); }); }
  function press(btn, attr) { [].forEach.call(document.querySelectorAll('[' + attr + '="' + btn.getAttribute(attr) + '"]'), function (b) { var on = b === btn; b.setAttribute('aria-pressed', on); b.classList.toggle('is-on', on); }); }
  document.addEventListener('click', function (e) {
    var fo = e.target.closest('[data-lcfopen]'); if (fo) { fo.setAttribute('aria-expanded', fo.closest('.lc-browser').classList.toggle('is-fopen')); return; } /* J21 I-032 */
    var cl = e.target.closest('[data-lcclear]'); if (cl) { var k = cl.dataset.lcclear; [0, 1, 2, 3, 4, 5, 6].forEach(function (i) { setSel(k, i, ''); }); ['G', 'L'].forEach(function (s) { var q = document.querySelector('[data-tq="' + k + s + '"]'); if (q) { q.value = ''; q.dispatchEvent(new Event('input', { bubbles: true })); } }); [].forEach.call(document.querySelectorAll('[data-lccat="' + k + '"],[data-lcaz="' + k + '"],[data-lcsec="' + k + '"]'), function (x) { var on = !x.dataset.v; x.setAttribute('aria-pressed', on); x.classList.toggle('is-on', on); }); fcount(k); return; }
    var b = e.target.closest('[data-lccat],[data-lcaz],[data-lcview],[data-lcsec]'); if (!b) return;
    if (b.dataset.lcsec !== undefined) { press(b, 'data-lcsec'); setSel(b.dataset.lcsec, 3, b.dataset.v); }
    if (b.dataset.lccat) { press(b, 'data-lccat'); setSel(b.dataset.lccat, 1, b.dataset.v); }
    if (b.dataset.lcaz) { press(b, 'data-lcaz'); setSel(b.dataset.lcaz, 2, b.dataset.v); }
    if (b.dataset.lcview) { press(b, 'data-lcview'); var w = document.querySelector('[data-lcb="' + b.dataset.lcview + '"]'); [].forEach.call(w.querySelectorAll('[data-lcpane]'), function (p) { p.hidden = p.dataset.lcpane !== b.dataset.v; }); }
  });
  function fcount(k) { var els = document.querySelectorAll('[data-lcfc="' + k + '"]'); if (!els.length) return; var n = [].filter.call(document.querySelectorAll('[data-tf="' + k + 'G"]'), function (x) { return x.value; }).length; [].forEach.call(els, function (el) { el.textContent = 'Filters (' + n + ')'; var b = el.closest('.lc-fbtn'); if (b) b.classList.toggle('is-set', n > 0); }); }
  document.addEventListener('change', function (e) {
    var tf = e.target.closest('[data-tf]'); if (tf) fcount(tf.dataset.tf.replace(/[GL]$/, ''));
    var s = e.target.closest('[data-lcsort]'); if (!s) return;
    var rows = window.__lcRows[s.dataset.lcsort], v = s.value, k = { az: 't', za: 't', pct: 'pct', due: 'dueT', added: 'addT', old: 'addT', ph: 'price', pl: 'price' }[v]; /* J21 C-033: live sort list */
    rows.sort(function (a, b) { var r = typeof a[k] === 'string' ? a[k].localeCompare(b[k]) : a[k] - b[k]; return v === 'za' || v === 'pct' || v === 'added' || v === 'ph' ? -r : r; });
    redraw(s.dataset.lcsort);
  });

  /* stats + results for the company My Courses tabs (C1) */
  function results(list, id) {
    var done = list.filter(function (x) { return x.status === 'Completed'; });
    return UI.table({ id: id || 'lcRes', caption: 'Course results', rows: done, size: 8, ph: 'Search results', /* J21: live columns Name | Score | Time | Status, then ours */ cols: [{ t: 'Name', f: function (x) { return '<a class="lc-t" href="' + link(x) + '">' + esc(x.t) + '</a>'; } }, { t: 'Score', f: function (x) { return x.score + ' / 100'; }, num: 1 }, { t: 'Time', f: spent }, { t: 'Status', f: function (x) { return UI.badge('Results Available', 'mint'); } }, { t: 'Completed', k: 'doneOn' }, { t: 'Certificate', f: function (x) { return '<button type="button" class="lnk" data-toast="Certificate ' + x.certNo + ' downloaded (prototype).">' + x.certNo + '</button>'; } }],
      tools: [{ t: 'Export', ic: 'file', toast: 'Results exported to Excel (prototype).' }] });
  }
  function count(list, st) { return list.filter(function (x) { return x.status === st; }).length; }
  function statsBlock(list) {
    var sid = 'lcSt' + (statsBlock.n = (statsBlock.n || 0) + 1);
    /* J21 C-036 / C-044 / I-044: live Stats table = Course Name + Action (downloads once completed) */
    var dl = function (x, t, i) { return '<button type="button" class="iconb" data-lcdoc="' + t + '" data-lcs="' + x.slug + '" aria-label="Download ' + t + ': ' + esc(x.t) + '" title="' + t + '">' + LMS_IC(i) + '</button>'; };
    var stT = UI.table({ id: sid, caption: 'Course stats', rows: list, size: 8, ph: 'Search courses', cols: [{ t: 'Course Name', f: function (x) { return '<a class="lc-t" href="' + link(x) + '">' + esc(x.t) + '</a>'; } }, { t: 'Status', f: stBadge } /* J81 VTH-012 */, { t: 'Action', f: function (x) { return x.status === 'Completed' ? '<span class="lc-dls">' + dl(x, 'Learning Outcome Report', 'download') + dl(x, 'Certificate', 'award') + dl(x, 'Handbook', 'book') + '</span>' : goBtn(x); } }] });
    return UI.stats([{ t: 'Courses', v: String(list.length), sub: 'on your account', tone: 'violet', ic: 'book' }, { t: 'Completed', v: String(count(list, 'Completed')), sub: Math.round(count(list, 'Completed') / list.length * 100) + '% of your courses', tone: 'mint', ic: 'award' },
      { t: 'In progress', v: String(count(list, 'In progress')), sub: 'started, not finished', tone: 'yellow', ic: 'clock' }, { t: 'Not started', v: String(count(list, 'Not started')), sub: 'ready for you to begin', tone: 'lav', ic: 'play' } /* J81 VTH-011 */, { t: 'Expired', v: String(count(list, 'Expired')), sub: IND ? 'renew them to take them again' : 'ask to take them again', tone: 'coral', ic: 'alert' }], 'stats--5') +
      '<div class="row2 row2--even">' + UI.card({ t: 'Courses by status', body: UI.bars(['Not started', 'In progress', 'Completed', 'In queue', 'Paused', 'Expired'].map(function (s) { return { l: s.replace('Not started', 'To start').replace('In progress', 'Doing'), v: count(list, s) }; })) }) +
      UI.card({ t: 'CPD hours this year', body: UI.bars([{ l: 'Jul', v: 3 }, { l: 'Aug', v: 5 }, { l: 'Sep', v: 8 }, { l: 'Oct', v: 4 }, { l: 'Nov', v: 9 }, { l: 'Dec', v: 6 }], ' hrs') }) + '</div>' + stT;
  }
  function quizList(list, id) {
    var rows = list.filter(function (x) { return tries(x).length; }).map(function (x) { var a = tries(x), z = a[a.length - 1]; return { id: x.id, t: x.t, slug: x.slug, d: z.d, n: a.length, tm: z.tm, s: z.s }; }); /* J68: same attempts as the pop-up */
    return UI.table({ id: id || 'lcQz', caption: 'Quiz activity', rows: rows, size: 8, ph: 'Search quizzes', /* J21: live columns Name | Score | Time (View Activity), then ours */ cols: [{ t: 'Name', f: function (r) { return '<a class="lc-t" href="l-course.html?c=' + r.slug + '">' + esc(r.t) + '</a>'; } }, { t: 'Score', f: function (r) { return r.s + ' / 100'; }, num: 1 }, { t: 'Time', k: 'tm' }, { t: 'Last attempt', k: 'd' }, { t: 'Attempts', k: 'n', num: 1 }, { t: 'Result', f: function (r) { return UI.badge(r.s >= 80 ? 'Passed' : 'Not passed yet', r.s >= 80 ? 'mint' : 'yellow'); } }],
      acts: [{ t: 'View Activity', ic: 'chart', pop: 'lcQuiz' }] });
  }

  /* the My Courses page body shared by I3, C1–C5 (opts: {only: alloc filter, title, intro, eyebrow}) */
  function myCourses(c, o) {
    o = o || {};
    var list = o.only ? courses.filter(function (x) { return x.alloc === o.only; }) : courses.filter(function (x) { return c.role === 'company' || x.alloc !== 'Young people'; });
    var head = UI.head({ eyebrow: o.eyebrow || 'My Courses', title: o.title || 'My Courses', intro: o.intro || 'Every course on your account, with your progress, due dates and results.',
      acts: [{ t: 'Add a course', kind: 'primary', ic: 'plus', pop: 'lcAdd' }, { t: 'Find more courses', ic: 'search', href: c.href('/en/course-cat/all') }] });
    var sector = false ? '<div class="lc-sector"><label><span>Sector</span><select data-toast="Courses for this sector are shown. (Prototype)">' + (window.VTH_SECTORS || []).map(function (x) { return '<option' + (x.slug === c.sector ? ' selected' : '') + '>' + esc(x.name) + '</option>'; }).join('') + '</select></label><p class="muted">Pick the sector you work in to see the right courses first.</p></div>' : '';
    var notes = UI.note('Can’t start a course? <button type="button" class="lnk" data-pop="lcVerify">Verify your email</button> first. If your account is <button type="button" class="lnk" data-pop="frozen">frozen</button> or a course <button type="button" class="lnk" data-pop="lcNotAuth">isn’t in your bundle</button>, we’ll show you why. <button type="button" class="lnk" data-pop="lcRealloc">Re-allocate a course</button> · <button type="button" class="lnk" data-pop="lcReallocFail">what if it fails?</button>', 'violet', 'help');
    var id = o.id || 'lcB';
    var body = true /* J19 I20: Results, Stats and Quiz Activity for the individual learner too (live has all four tabs) */
      ? UI.tabs({ label: 'My Courses sections', items: [{ t: 'Added Courses', n: list.length, body: browser(list, { id: id, title: o.title }) }, { t: 'Results', n: count(list, 'Completed'), body: results(list, id + 'R') }, { t: 'Stats', body: '<div class="stack">' + statsBlock(list) + '</div>' }, { t: 'Quiz Activity', body: quizList(list, id + 'Q') }] })
      : browser(list, { id: id, title: o.title });
    return head + '<div class="stack">' + sector + notes + body + '</div>';
  }

  /* course plan shared by the course page (C12), the player, My Courses and the dashboard.
     x.mods modules = lesson modules + Final quiz. Lesson types: video, reading, scorm, check (ungraded), quiz (graded).
     Progress = the course's starting point (x.base) plus what the learner did in this browser (localStorage "lcProg"). */
  var MODN = ['Introduction', 'Key law and guidance', 'Your role and responsibilities', 'Spotting the signs', 'What to do', 'Working with others', 'Recording and reporting', 'Case studies', 'Putting it into practice'];
  var PKEY = 'lcProg';
  function store() { try { return JSON.parse(localStorage.getItem(PKEY) || '{}'); } catch (e) { return {}; } }
  function rec(x) { var s = store(), r = s[x.slug] || {}; r.done = r.done || []; r.quiz = r.quiz || { ans: {}, flag: {}, hist: [] }; return r; }
  function put(x, r) { var s = store(); s[x.slug] = r; try { localStorage.setItem(PKEY, JSON.stringify(s)); } catch (e) {} refresh(x); }
  function plan(x, opt) {
    opt = opt || {};
    var b = x.base || x, r = rec(x);
    var mods = MODN.slice(0, Math.max(1, x.mods - 1)).map(function (t, i) {
      return { t: t, lessons: [{ t: i ? t + ': video' : 'Welcome and course overview', type: 'video', min: 4 + i % 5 }, i % 2 ? { t: 'Interactive activity', type: 'scorm', min: 8 + i % 4 } : { t: 'Reading', type: 'reading', min: 5 + i % 4 }, { t: 'Check your understanding', type: 'check', min: 3 }] };
    });
    mods.push({ t: 'Final quiz', quiz: 1, lessons: [{ t: 'Final quiz', type: 'quiz', min: 15 }] });
    var flat = [], n = 0; mods.forEach(function (m, mi) { m.lessons.forEach(function (l, li) { l.m = mi; l.l = li; l.k = n++; flat.push(l); }); });
    var lessonsOnly = flat.length - 1, baseDone = b.status === 'Completed' ? flat.length : Math.min(lessonsOnly, Math.floor(b.pct / 100 * lessonsOnly));
    var passed = opt.passed || b.status === 'Completed' || r.quiz.hist.some(function (h) { return h.ok; });
    flat.forEach(function (l) { l.ok = passed || l.k < baseDone || (l.type !== 'quiz' && r.done.indexOf(l.k) > -1); });
    var done = flat.filter(function (l) { return l.ok; }).length, quizOpen = flat.slice(0, lessonsOnly).every(function (l) { return l.ok; });
    var next = flat.filter(function (l) { return !l.ok; })[0], started = done > 0 || b.status === 'In progress';
    flat.forEach(function (l) { l.st = l.ok ? (l.type === 'quiz' ? 'Passed' : 'Completed') : l === next && started ? 'In progress' : 'Not started'; });
    mods.forEach(function (m) { var s = m.lessons.map(function (l) { return l.ok; }); m.st = s.every(Boolean) ? (m.quiz ? 'Passed' : 'Completed') : m.lessons.some(function (l) { return l.st !== 'Not started'; }) ? 'In progress' : 'Not started'; });
    /* I-102: as live, a module opens when every module before it is done; finished lessons can always be reviewed */
    mods.forEach(function (m, i) { m.lock = !m.quiz && mods.slice(0, i).some(function (y) { return y.lessons.some(function (l) { return !l.ok; }); }) && m.lessons.some(function (l) { return !l.ok; }); m.lessons.forEach(function (l) { l.lock = m.lock && !l.ok; }); });
    return { mods: mods, flat: flat, done: done, total: flat.length, pct: Math.round(done / flat.length * 100), quizOpen: quizOpen, passed: passed, next: next || flat[flat.length - 1], rec: r };
  }
  /* one progress number everywhere: x.pct / x.status follow the plan */
  function refresh(x) {
    if (!x.base) x.base = { status: x.status, pct: x.pct };
    if (x.base.status === 'Expired' || x.base.status === 'In queue') return x;
    var pl = plan(x); x.pct = pl.pct;
    x.status = pl.passed ? 'Completed' : pl.done > 0 && x.base.status !== 'Paused' ? 'In progress' : x.base.status;
    if (pl.passed && x.score == null) { var h = pl.rec.quiz.hist.filter(function (h) { return h.ok; }).pop(); x.score = h ? h.pct : 90; }
    if (x.status === 'Completed' && !x.doneOn) { var hh = pl.rec.quiz.hist.filter(function (h) { return h.ok; }).pop(); x.doneOn = hh && hh.on || fmtD(NOW); }
    if (x.status === 'In progress' && !x.startedOn) x.startedOn = fmtD(NOW);
    return x;
  }
  function markDone(x, k) { var r = rec(x); if (r.done.indexOf(k) < 0) r.done.push(k); put(x, r); }
  function play(x, o) { o = o || {}; var q = 'l-course-player.html?c=' + x.slug; Object.keys(o).forEach(function (k) { q += '&' + k + '=' + o[k]; }); return q; }

  /* breadcrumb tidy: drop a crumb that repeats the next one (e.g. group "My Courses" then page "My Courses") */
  function mount(el) {
    var on = el.querySelector('.secnav [aria-current]'); if (on) on.parentNode.scrollLeft = Math.max(0, on.offsetLeft - on.parentNode.offsetLeft - (on.parentNode.clientWidth - on.offsetWidth) / 2); /* phones: selected tab in view */
    var li = [].slice.call(el.querySelectorAll('.crumb li'));
    for (var i = li.length - 2; i > 0; i--) { if (li[i].textContent.trim() === li[i + 1].textContent.trim()) { (li[i].querySelector('a') ? li[i + 1] : li[i]).remove(); } }
  }

  document.addEventListener('click', function (e) { var b = e.target.closest('[data-lcdoc]'); if (!b) return; var x = find(b.dataset.lcs); if (b.dataset.lcdoc === 'Certificate') certPDF(x); else UI.doc(b.dataset.lcdoc, [['Course', x.t], ['Certificate no.', x.certNo], ['Score', (x.score || 0) + ' / 100']]); LMSAPP.toast(b.dataset.lcdoc + ' downloaded.'); });
  courses.forEach(refresh);
  /* J22 I-072/I-074: live tab links across Edit Account (Profile), Course Status, One Page Profile and Training Data */
  function profNav(c, on) { return '<nav class="secnav" aria-label="My profile">' + [['Profile', 'l-settings.html'], ['Course Status', 'l-my-courses-status.html'], ['One Page Profile', 'l-settings.html?tab=onepage'], ['Training Data', 'l-training-data.html']].map(function (x) { return '<a href="' + x[1] + '"' + (x[0] === on ? ' aria-current="page"' : '') + '>' + x[0] + '</a>'; }).join('') + '</nav>'; }
  /* J22: document menu for one finished course */
  function docMenu(x) { return '<details class="dlm"><summary class="btn btn--sm btn--white">' + UI.icon('download') + 'Download</summary><span class="dlm__p">' + ['Certificate', 'Learning Outcome Review', 'Refresher handbook'].map(function (k) { return '<button type="button" data-lcdoc="' + k + '" data-lcs="' + x.slug + '" aria-label="' + k + ': ' + esc(x.t) + '">' + UI.icon('file') + k + '</button>'; }).join('') + '</span></details>'; }
  /* the file itself comes from the [data-lcdoc] handler above; this only closes the menu */
  document.addEventListener('click', function (e) { [].forEach.call(document.querySelectorAll('.dlm[open]'), function (x) { if (!x.contains(e.target) || e.target.closest('[data-lcdoc]')) x.open = false; }); });
  /* J82 C-210: one certificate for the course player, the certificate lists and the PDF: same layout, words and details */
  function certBits(x, name, on) { var d = on || (x.doneOn ? new Date(x.doneOn) : new Date()); return { n: name || LMSAPP.ctx().R.name, t: x.t, f: [[fmtD(d), 'Completed'], [x.cpd + (x.cpd === 1 ? ' hour' : ' hours'), 'CPD'], [fmtD(new Date(d.getFullYear() + 1, d.getMonth(), d.getDate())), 'Valid until'], [x.certNo || 'VTH-' + (240000 + x.id * 137), 'Certificate no.']], v: 'Vocational Training Hub \u00b7 check it at vocationaltraininghub.com/verify-certificate' }; }
  function certHTML(x, name, on) { var c = certBits(x, name, on); return '<div class="cp-cert" role="img" aria-label="Certificate preview"><div class="cp-cert__in"><p class="cp-cert__k">Certificate of completion</p><p class="cp-cert__s">This is to certify that</p><p class="cp-cert__n">' + esc(c.n) + '</p><p class="cp-cert__s">has completed</p><p class="cp-cert__c">' + esc(c.t) + '</p><div class="cp-cert__f">' + c.f.map(function (r) { return '<span><b>' + r[0] + '</b>' + r[1] + '</span>'; }).join('') + '</div><p class="cp-cert__v">' + c.v + '</p></div></div>'; }
  function certPDF(x, raw) { var c = certBits(x), cv = document.createElement('canvas').getContext('2d'), st = '';
    var es = function (s) { return String(s).replace(/[\u2018\u2019]/g, "'").replace(/[\u2013\u2014]/g, '-').replace(/[\u0100-\uffff]/g, ' ').replace(/([()\\])/g, '\\$1'); };
    var wd = function (s, z, f) { cv.font = (f === 2 ? 'bold ' : '') + '100px ' + (f === 3 ? '"Times New Roman",Times,serif' : 'Arial,Helvetica,sans-serif'); return cv.measureText(s).width * z / 100; };
    var put = function (s, cx, y, z, f, rgb, w) { while (w && z > 8 && wd(s, z, f) > w) z -= .5; st += 'BT ' + rgb + ' rg /F' + f + ' ' + z + ' Tf ' + (cx - wd(s, z, f) / 2).toFixed(1) + ' ' + y + ' Td (' + es(s) + ') Tj ET\n'; };
    var ink = '.027 .055 .31', gr = '.357 .373 .494';
    st += '.06 .1 .48 rg 0 0 842 595 re f\n1 .992 .965 rg .91 .851 .659 RG 4 w 34 34 774 527 re B\n';
    put('CERTIFICATE OF COMPLETION', 421, 470, 19, 2, '.541 .416 .071'); put('This is to certify that', 421, 420, 15, 1, gr); put(c.n, 421, 366, 44, 3, ink, 700); put('has completed', 421, 322, 15, 1, gr); put(c.t, 421, 280, 26, 2, ink, 700);
    c.f.forEach(function (r, i) { var x0 = 142 + i * 186; put(r[0], x0, 186, 15, 2, ink, 176); put(r[1], x0, 166, 12, 1, gr); }); put(c.v, 421, 92, 11, 1, gr);
    var o = ['<</Type/Catalog/Pages 2 0 R>>', '<</Type/Pages/Kids[3 0 R]/Count 1>>', '<</Type/Page/Parent 2 0 R/MediaBox[0 0 842 595]/Contents 4 0 R/Resources<</Font<</F1 5 0 R/F2 6 0 R/F3 7 0 R>>>>>>', '<</Length ' + st.length + '>>\nstream\n' + st + '\nendstream'].concat(['Helvetica', 'Helvetica-Bold', 'Times-Roman'].map(function (f) { return '<</Type/Font/Subtype/Type1/BaseFont/' + f + '/Encoding/WinAnsiEncoding>>'; }));
    var out = '%PDF-1.4\n', pos = []; o.forEach(function (b, i) { pos.push(out.length); out += (i + 1) + ' 0 obj\n' + b + '\nendobj\n'; }); var s = out.length; out += 'xref\n0 8\n0000000000 65535 f \n' + pos.map(function (n) { return ('0000000000' + n).slice(-10) + ' 00000 n \n'; }).join('') + 'trailer<</Size 8/Root 1 0 R>>\nstartxref\n' + s + '\n%%EOF';
    var by = Uint8Array.from(out, function (k) { return k.charCodeAt(0) & 255; }); if (raw) return by; UI.download('certificate-' + x.slug + '.pdf', by, 'application/pdf'); }
  /* J82 C-213: a shared link always uses the address the portal is running on */ function shURL(k) { return new URL('l-verify-certificate.html?share=' + k, location.href).href; }
  /* J75 C-184, C-185, C-188: one list of shared links for Share My Training and Training Data. New links and stopped links are kept in this browser, per account. */
  var SHK = 'lcShare:' + (IND ? 'individual' : 'company'), SHO = ['Sunrise Care Ltd', 'Leeds City Council', 'Oakfield Nursing Agency', 'Harbour Homecare', 'CQC inspector', 'Bright Futures Nursery', 'Hollybank Care Home', 'Northern Staffing'];
  function shSave(o) { try { localStorage.setItem(SHK, JSON.stringify(o)); } catch (e) {} }
  function shGet() { try { return Object.assign({ add: [], stop: {} }, JSON.parse(localStorage.getItem(SHK) || '{}')); } catch (e) { return { add: [], stop: {} }; } }
  function shares() { var sv = shGet(), iso = function (t) { var d = new Date(t); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
    var base = Array.from({ length: 14 }, function (_, i) { var o = SHO[i % 8]; return { id: 's' + i, to: o, email: ['hr', 'recruitment', 'compliance', 'jobs'][i % 4] + '@' + o.toLowerCase().replace(/[^a-z]/g, '') + '.co.uk', what: ['All certificates', 'Selected courses (4)', 'Full training report', 'All certificates'][i % 4], at: NOW - (i < 4 ? i * 6 + 2 : 35 + i * 12) * DAY, days: 30, views: i * 3 % 7, url: shURL((7e9 + i * 48271931).toString(36)) }; });
    return sv.add.concat(base).map(function (r, i) { var off = sv.stop[r.id], ex = r.at + r.days * DAY, st = off ? 'Stopped' : ex < Date.now() ? 'Expired' : 'Active'; return Object.assign({}, r, { url: shURL(r.url.split(/[\/=]/).pop()), n: i + 1, sent: fmtD(r.at), iso: iso(r.at), exp: fmtD(off || ex), st: st, op: st !== 'Active' ? st : r.views ? 'Opened' : 'Not Opened' }); }); }
  function shareAdd(r) { var o = shGet(); r = Object.assign({ id: 'n' + Date.now(), at: Date.now(), days: 30, views: 0, url: shURL(Math.random().toString(36).slice(2, 12)) }, r); o.add.unshift(r); shSave(o); return r; }
  function shareStop(id) { var o = shGet(); o.stop[id] = Date.now(); shSave(o); }
  return { certHTML: certHTML, certPDF: certPDF, goBtn: goBtn, shares: shares, shareAdd: shareAdd, shareStop: shareStop, FREE: FREE, saved: saved, freeLeft: freeLeft, takeFree: takeFree, addOwn: addOwn, has: has, late: late, stBadge: stBadge, cert: cert, done: done, compl: compl, SUBS: SUBS, bal: bal, cr: cr, noReset: noReset, resetAttr: resetAttr, fmtD: fmtD, mon: mon, mine: mine, quick: QB, profNav: profNav, docMenu: docMenu, ago: ago, spent: spent, of: of, over: OVER, stamp: stamp, when: when, tries: tries, dur: dur, share: share, INCL: INCL, IND: IND, LSECT: LSECT, ALLSECT: ALLSECT, plan: plan, play: play, rec: rec, put: put, markDone: markDone, refresh: refresh, mount: mount, courses: courses, find: find, link: link, pops: pops, card: card, cols: COLS, score: SCORE, time: TIME, browser: browser, myCourses: myCourses, results: results, quizList: quizList, statsBlock: statsBlock, acts: acts };
})();

/* learner page styles (scoped lc-*, built on the shell's tokens) */
(function () {
  var css = '.cp-cert{padding:10px;border-radius:14px;background:linear-gradient(135deg,var(--ink),#2B37C9)}.cp-cert__in{background:#FFFDF6;border-radius:8px;padding:clamp(16px,3vw,32px);text-align:center;border:2px solid #E8D9A8}.cp-cert__k{font-weight:800;letter-spacing:.12em;text-transform:uppercase;font-size:.8rem;color:#8A6A12;margin:0}.cp-cert__s{color:var(--muted,#5B5F7E);margin:10px 0 2px;font-size:.88rem}.cp-cert__n{font-family:Georgia,serif;font-size:clamp(1.5rem,3vw,2.2rem);margin:0}.cp-cert__c{font-weight:800;font-size:clamp(1.05rem,2vw,1.3rem);margin:0}.cp-cert__f{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:18px 0 10px;font-size:.74rem;color:var(--muted,#5B5F7E)}.cp-cert__f b{display:block;color:var(--ink);font-size:.86rem;overflow-wrap:anywhere}.cp-cert__v{font-size:.72rem;color:var(--muted,#5B5F7E);margin:0;overflow-wrap:anywhere}@media (max-width:600px){.cp-cert__f{grid-template-columns:repeat(2,1fr)}}' +
    '.tbl td small{overflow-wrap:anywhere}.tbl td b{overflow-wrap:break-word}.lc-card h3 a{color:inherit;text-decoration:none}.lc-card h3 a:hover{text-decoration:underline}.lc-tags{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.lc-cat{font-size:.78rem;font-weight:600;color:var(--muted)}' +
    '.ccard__meta svg{width:14px;height:14px;vertical-align:-2px;margin-right:3px}.lc-prog{display:flex;align-items:center;gap:10px}.lc-prog .prog{flex:1;min-width:60px}.lc-prog b{font-size:.82rem;min-width:36px;text-align:right}' +
    '.lc-acts{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.lc-card .lc-acts>.btn{flex:1 1 45%}.lc-card .lc-acts>.btn:first-child{flex-basis:100%}.lc-card .ccard__meta{gap:4px 14px}.lc-dls{display:flex;gap:8px}.lc-fbtn{display:none}.lc-browser .tbar{display:grid;grid-template-columns:minmax(260px,1.3fr) repeat(3,minmax(0,1fr))}.lc-browser .tbar__s{max-width:none;min-width:0;width:auto}.lc-browser .tbar__s input{min-width:0;box-sizing:border-box}.lc-card .lc-acts>.iconb:disabled,.lc-acts>.iconb:disabled{opacity:.45;cursor:not-allowed}.lc-browser .tbar__f select{max-width:none}' +
    '.lc-row{display:flex;align-items:center;gap:12px}.lc-row img{width:64px;height:44px;object-fit:cover;border-radius:10px;border:1.5px solid var(--ink);flex:none}.lc-row small{display:block}.lc-t{font-weight:700;color:var(--ink);text-decoration:none}.lc-t:hover{text-decoration:underline}' +
    '.lc-top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px}.lc-chips{margin-top:0}.chip.is-on{background:var(--ink);color:#fff}' +
    '.lc-tools{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.lc-sort{display:flex;align-items:center;gap:8px;font-weight:600;font-size:.88rem}.lc-sort select{min-height:40px;border:var(--bw) solid var(--ink);border-radius:12px;padding:6px 10px;background:#fff;font:inherit}' +
    '.lc-view{display:inline-flex;border:var(--bw) solid var(--ink);border-radius:12px;overflow:hidden}.lc-view button{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:6px 12px;background:#fff;border:0;font:600 .86rem var(--sans);cursor:pointer}.lc-view button+button{border-left:var(--bw) solid var(--ink)}.lc-view button[aria-pressed=true]{background:var(--yellow)}.lc-view svg{width:16px;height:16px}' +
    '.lc-az{display:flex;flex-wrap:wrap;gap:12px;margin:0 0 14px}.lc-az button{min-width:34px;min-height:34px;padding:4px 8px;border:1.5px solid var(--lav-2);border-radius:9px;background:#fff;font:600 .82rem var(--sans);cursor:pointer}.lc-az button:hover:not(:disabled){border-color:var(--ink)}.lc-az button.is-on{background:var(--violet);border-color:var(--violet);color:#fff}.lc-az button:disabled{opacity:.35;cursor:not-allowed}' +
    '.lc-sector{display:flex;align-items:center;gap:16px;flex-wrap:wrap;padding:14px 18px;border:var(--bw) solid var(--ink);border-radius:18px;background:var(--lav-1,#F1F0FF)}.lc-sector label{display:flex;align-items:center;gap:10px;font-weight:700}.lc-sector select{min-height:42px;border:var(--bw) solid var(--ink);border-radius:12px;padding:6px 12px;font:inherit;background:#fff}.lc-sector p{margin:0}' +
    '.lc-popimg{width:100%;aspect-ratio:16/7;object-fit:cover;border-radius:14px;border:1.5px solid var(--ink);margin-bottom:12px}.lc-ol{padding-left:20px;list-style:decimal}.lc-ol li{margin:6px 0}' +
    '.lc-opts{display:flex;flex-direction:column;gap:10px;margin:10px 0}.lc-opts .opt span{display:grid;grid-template-columns:24px 1fr;column-gap:10px;align-items:center}.lc-opts .opt svg{grid-row:span 2;width:22px;height:22px}.lc-opts .opt small{grid-column:2;color:var(--muted)}' +
    '.lc-pn{margin-bottom:6px}.lc-shr{margin-top:14px}.lc-shp{margin-top:10px;padding:12px;border:1.5px solid var(--lav-2);border-radius:14px}.lc-shp p{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.lc-when small{display:block;color:var(--muted)}.lc-pop2 li{gap:12px}' +
    '.lc-sect{margin-bottom:12px}.lc-sect h2{font-size:1.05rem;margin:0 0 8px}.lc-n{display:inline-grid;place-items:center;min-width:22px;height:20px;padding:0 6px;margin-left:4px;border-radius:10px;background:var(--lav-2);color:var(--ink);font-size:.75rem}.chip.is-on .lc-n{background:#fff}' +
    '.lc-fbar{display:flex;align-items:center;gap:10px;margin:0 0 10px}.lc-fc{font-weight:700;font-size:.88rem}.lc-exp{font-size:.8rem;margin:0}' +
    '@media (max-width:1024px){.lc-fbtn{display:inline-flex}.lc-fbar{justify-content:space-between}.lc-fbar .lc-fc{display:none}.lc-browser{display:flex;flex-direction:column}.lc-fbar{order:-1}.lc-browser .tbar{grid-template-columns:repeat(2,minmax(0,1fr))}.lc-browser .tbar__s{grid-column:1/-1}.lc-browser:not(.is-fopen) .tbar__f,.lc-browser:not(.is-fopen) .lc-sect,.lc-browser:not(.is-fopen) .lc-az,.lc-browser:not(.is-fopen) .lc-chips{display:none}}@media (max-width:480px){.lc-browser .tbar{grid-template-columns:1fr}}' +
    '@media (max-width:700px){.lc-top{flex-direction:column;align-items:stretch}.lc-tools{justify-content:space-between}.lc-view span{display:none}.lc-az{flex-wrap:nowrap;overflow-x:auto;padding-bottom:4px}.lc-az button{flex:none}}';
  var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
})();
