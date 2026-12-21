/* Free Lawyer: legal help page (FL4). Prototype only: example content, nothing is sent or saved. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function api() { return window.FXApi || {}; }
  function chat(msg) { if (api().openChat) api().openChat(msg); }

  /* ---- the 8 browse groups: 32 main topics + 20 specialist issues (from the page brief) ---- */
  var GROUPS = [
    { id: 'work', t: 'Work & business', ex: ['Dismissal and redundancy', 'Unpaid wages', 'Contracts and self-employment'], main: ['Employment', 'Business & self-employment', 'Contracts & agreements', 'Tax & HMRC'], spec: ['Intellectual property', 'Licensing & regulation', 'Charities & community groups'] },
    { id: 'homes', t: 'Homes & property', ex: ['Being asked to leave', 'Repairs and damp', 'Deposits and neighbours'], main: ['Housing & tenancy', 'Property & neighbours'], spec: ['Homelessness', 'Landlord rights', 'Buying & selling property', 'Building & tradespeople', 'Planning & development'] },
    { id: 'family', t: 'Family & children', ex: ['Separation and divorce', 'Child arrangements', 'Wills and inheritance'], main: ['Family & relationships', 'Children & parental rights', 'Domestic abuse & protection', 'Wills & inheritance'], spec: ['Fostering & adoption', 'Child protection', 'Bereavement & inquests'] },
    { id: 'money', t: 'Money & purchases', ex: ['Debt letters and bailiffs', 'Refunds and faulty goods', 'Benefits and bills'], main: ['Money & debt', 'Benefits & Universal Credit', 'Consumer rights', 'Banking & financial services', 'Insurance claims', 'Travel & holidays'], spec: ['Utilities & household bills'] },
    { id: 'health', t: 'Health, care & education', ex: ['NHS and medical problems', 'School support and SEND', 'Care and later life'], main: ['Medical negligence & NHS', 'Education & SEND', 'Social services & care', 'Pensions & later life', 'Accidents & personal injury'], spec: ['Mental health law', 'Disability & accessibility'] },
    { id: 'crime', t: 'Crime & safety', ex: ['Arrest and police interviews', 'Driving offences', 'Scams and online abuse'], main: ['Criminal matters', 'Driving & motoring', 'Police & human rights', 'Fraud, scams & identity theft', 'Online abuse & reputation'], spec: ['Prison & probation', 'Victims of crime'] },
    { id: 'courts', t: 'Courts & disputes', ex: ['Small claims', 'Courts and tribunals', 'Problems with the council'], main: ['Small claims & civil disputes', 'Courts & tribunals', 'Councils & public authorities'], spec: ['Professional negligence', 'Animals & pets'] },
    { id: 'rights', t: 'Rights & immigration', ex: ['Visas and immigration', 'Discrimination', 'Privacy and data'], main: ['Immigration & visas', 'Discrimination & equality', 'Privacy & data protection'], spec: ['Immigration detention & asylum', 'International legal issues'] }
  ];
  /* everyday words that should find a topic */
  var ALIAS = {
    'Employment': 'boss work job paid wages unpaid pay sacked fired redundant redundancy dismissed employer holiday pay contract hours',
    'Housing & tenancy': 'landlord evict eviction leave rent deposit repairs repair damp tenant tenancy notice section 21 home flat',
    'Family & relationships': 'divorce separation separate partner ex husband wife marriage relationship',
    'Children & parental rights': 'child children daughter son kids contact custody see my child arrangements maintenance access',
    'Domestic abuse & protection': 'abuse abusive violent violence hit afraid scared unsafe controlling',
    'Money & debt': 'debt owe owed bailiff bailiffs ccj creditor collector loan arrears missed payment',
    'Benefits & Universal Credit': 'benefit benefits universal credit pip claim refused reduced payment appeal dwp',
    'Consumer rights': 'refund faulty goods shop scam cancelled delivery subscription bought',
    'Criminal matters': 'arrest arrested police charge charged offence court interview caution bail',
    'Education & SEND': 'school support send ehcp teacher education special needs',
    'Immigration & visas': 'visa immigration settled status leave to remain asylum',
    'Wills & inheritance': 'will wills inheritance probate died death estate',
    'Small claims & civil disputes': 'small claim sue owed neighbour dispute court claim',
    'Tax & HMRC': 'tax hmrc self assessment',
    'Discrimination & equality': 'discriminate discrimination unfair treated equality harassment'
  };
  var SLUG = { employment: 'Employment', housing: 'Housing & tenancy', family: 'Family & relationships', money: 'Money & debt', consumer: 'Consumer rights', crime: 'Criminal matters', benefits: 'Benefits & Universal Credit', letters: 'Letters & official notices' };
  var DATA = {
    'Employment': { h: 'What’s happening at work?', q: ['I’ve been dismissed, or I’m afraid I will be', 'I haven’t been paid what I’m owed', 'I’m being treated unfairly at work', 'I’m not sure which one applies'], urgent: 'Facing a deadline to appeal or make a claim? Time limits can be short, so start early.' },
    'Housing & tenancy': { h: 'What’s happening with your home?', q: ['I’ve been asked to leave', 'My landlord won’t make repairs', 'I can’t get my deposit back', 'I’m not sure which one applies'], urgent: 'Need somewhere safe tonight? Find urgent housing support.' },
    'Family & relationships': { h: 'What’s changing in your family?', q: ['We’re separating or divorcing', 'We can’t agree arrangements for the children', 'I need to sort out money after separating', 'I’m not sure which one applies'], urgent: 'If you or your children are not safe, get urgent help now.' },
    'Money & debt': { h: 'What’s happening with your money?', q: ['Someone is chasing me for a debt', 'Bailiffs have contacted me', 'I’ve had a court claim about money', 'I’m not sure which one applies'], urgent: 'Bailiffs at the door or a court date soon? Get urgent help.' },
    'Consumer rights': { h: 'What went wrong with something you bought?', q: ['I want a refund for faulty goods', 'A service was cancelled or not provided', 'I think I’ve been scammed', 'I’m not sure which one applies'], urgent: 'Think you’ve been scammed? Contact your bank straight away.' },
    'Criminal matters': { h: 'What’s happened with the police or a court?', q: ['I’ve been arrested or asked to attend an interview', 'I’ve been charged with an offence', 'I want to report a crime', 'I’m not sure which one applies'], urgent: 'Arrested or being interviewed? You have the right to free legal advice.' },
    'Benefits & Universal Credit': { h: 'What’s happened with your claim?', q: ['My claim was refused', 'My payments were reduced or stopped', 'I want to appeal a decision', 'I’m not sure which one applies'], urgent: 'Appeal deadlines are usually short, so check yours as soon as you can.' }
  };
  var GENERIC = { h: 'What would you like to do?', q: ['I’ve received a letter about this', 'I want to understand my rights', 'I want to write a letter', 'I’m not sure which one applies'], urgent: 'If you are worried about a deadline, tell us and we will help you check it.' };
  var GCOL = { work: '#315CF5', homes: '#D6364B', family: '#7955EB', money: '#00806D', health: '#0B84C6', crime: '#B7650A', courts: '#1E8E5A', rights: '#C2308A' };
  var GICO = {
    work: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
    homes: '<path d="M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6"/>',
    family: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.5 2.700-6 6-6s6 2.500 6 6M15 14c3 0 6 1.500 6 5"/>',
    money: '<circle cx="12" cy="12" r="9"/><path d="M14.500 9.200c-.4-1-1.400-1.700-2.500-1.700-1.400 0-2.500.8-2.500 2s1 1.700 2.500 2 2.500.8 2.500 2-1.100 2-2.500 2c-1.200 0-2.200-.6-2.600-1.600M12 6v1.500M12 16.500V18"/>',
    health: '<path d="M12 20s-7-4.500-7-10a4 4 0 0 1 7-2.500A4 4 0 0 1 19 10c0 5.500-7 10-7 10z"/>',
    crime: '<path d="M12 3 4 6v6c0 5 3.400 8.400 8 9 4.600-.6 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    courts: '<path d="M12 3v18M5 21h14M6 7h12M6 7l-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z"/>',
    rights: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'
  };
  function coin(gid, big) { return '<span class="lh-coin' + (big ? ' big' : '') + '" style="--gc:' + (GCOL[gid] || '#315CF5') + '" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (GICO[gid] || GICO.work) + '</svg></span>'; }
  var ALLTOPICS = [];
  GROUPS.forEach(function (g) { g.main.forEach(function (n) { ALLTOPICS.push({ n: n, g: g.id, spec: false }); }); g.spec.forEach(function (n) { ALLTOPICS.push({ n: n, g: g.id, spec: true }); }); });

  var GUIDE = { 'Letters & official notices': 'letters-notices', 'Employment': 'employment', 'Housing & tenancy': 'housing', 'Family & relationships': 'family', 'Money & debt': 'money-debt', 'Consumer rights': 'consumer', 'Criminal matters': 'criminal' };
  var state = { topic: '', view: 'groups', open: '' };
  function groupOf(name) { for (var i = 0; i < ALLTOPICS.length; i++) if (ALLTOPICS[i].n === name) return ALLTOPICS[i].g; return ''; }
  function slugOf(n) { return n.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function topicFromSlug(s) { if (SLUG[s]) return SLUG[s]; for (var i = 0; i < ALLTOPICS.length; i++) if (slugOf(ALLTOPICS[i].n) === s) return ALLTOPICS[i].n; return ''; }
  function match(text) {
    var t = ' ' + text.toLowerCase().replace(/[^a-z0-9’' ]/g, ' ') + ' ', best = null, score = 0;
    ALLTOPICS.forEach(function (x) {
      var sc = 0, words = (x.n + ' ' + (ALIAS[x.n] || '')).toLowerCase().replace(/&/g, ' ').split(/\s+/);
      words.forEach(function (w) { if (w.length > 2 && t.indexOf(' ' + w) > -1) sc += w.length > 4 ? 2 : 1; });
      if (sc > score) { score = sc; best = x.n; }
    });
    return score >= 2 ? best : '';
  }

  /* ---- topic panel ---- */
  var panel = $('#lh-topic'), guide = $('#lh-guide'), q = $('#lhq');
  function renderTag() {
    var slot = $('#lh-tagslot'), n = state.topic;
    if (n) {
      var gid = groupOf(n);
      slot.innerHTML = '<span class="lh-tagchip" style="--gc:' + (GCOL[gid] || '#315CF5') + '">' + coin(gid) + '<b>' + esc(n) + '</b><button type="button" id="lh-untag" aria-label="Remove the ' + esc(n) + ' tag">×</button></span>';
      $('#lh-untag').onclick = function () { selectTopic('', { quiet: true }); };
      $('#lh-prompt').innerHTML = 'You picked <b>' + esc(n) + '</b>. Tell us what’s happened below, and add any letters or documents that go with it. Your answer will arrive in the live chat.';
      q.placeholder = 'Tell us what’s happened with ' + n.toLowerCase() + '…';
    } else {
      slot.innerHTML = '<span class="lh-tagempty">Not tagged yet. Pick one below or just describe it.</span>';
      $('#lh-prompt').textContent = 'Tell us what happened, upload a letter or ask a question. Your answer will arrive in the live chat. Free Lawyer AI is an AI service, and no person is live in the chat unless it says so.';
      q.placeholder = 'For example: My landlord says I have to leave on Friday.';
    }
    $$('#lh-tabs button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-tag') === n); });
  }
  function selectTopic(name, opts) {
    state.topic = name; opts = opts || {};
    try { history.replaceState(null, '', name ? ('?topic=' + (Object.keys(SLUG).filter(function (k) { return SLUG[k] === name; })[0] || slugOf(name))) : location.pathname); } catch (e) { }
    renderTopic(opts.note); renderTag();
    if (name && !opts.quiet) { window.scrollTo({ top: 0, behavior: 'smooth' }); setTimeout(function () { try { q.focus({ preventScroll: true }); } catch (e) { q.focus(); } }, 450); }
  }
  function renderTopic(note) {
    guide.innerHTML = ''; guide.hidden = true;
    if (!state.topic) { panel.hidden = true; panel.innerHTML = ''; $('#lh-hero').classList.remove('has-topic'); return; }
    var d = DATA[state.topic] || GENERIC, n = state.topic;
    $('#lh-hero').classList.add('has-topic');
    panel.hidden = false;
    panel.innerHTML = '<div class="wrap"><div class="lh-topic-card">' +
      '<div class="lh-tophead"><div><span class="lh-chip">Topic</span><h2>' + esc(n) + '</h2></div><button type="button" class="lh-btn ghost" id="lh-change">Change topic</button></div>' +
      (note ? '<p class="lh-note">' + esc(note) + '</p>' : '') +
      '<h3 class="lh-q">' + esc(d.h) + '</h3><div class="lh-qs">' +
      d.q.map(function (q, i) { return '<button type="button" class="lh-qb" data-q="' + i + '"><span>' + esc(q) + '</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></button>'; }).join('') + '</div>' +
      '<a href="#urgent" class="lh-urgent-link" id="lh-ul"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3 2.500 20h19zM12 10v4.500M12 17.500v.5"/></svg><span>' + esc(d.urgent) + '</span></a>' +
      '<p class="lh-guidelink"><a href="' + (GUIDE[n] ? '../get-advice/' + GUIDE[n] + '/' : '../get-advice/') + '" data-real>' + (GUIDE[n] ? 'Read the full guide: ' + esc(n) : 'Browse all advice guides') + ' <span aria-hidden="true">→</span></a></p>' +
      '</div></div>';
    $('#lh-change').onclick = function () { selectTopic('', { quiet: true }); $('#lh-browse').scrollIntoView({ behavior: 'smooth' }); };
    $('#lh-ul').onclick = function (e) { e.preventDefault(); openUrgent(true); };
    $$('.lh-qb', panel).forEach(function (b) { b.onclick = function () { startGuide(n, d.q[+b.getAttribute('data-q')], +b.getAttribute('data-q') === d.q.length - 1); }; });
  }

  /* ---- guided steps (sensitive answers stay on the page: not in the URL, not saved) ---- */
  function startGuide(topic, q, unsure) {
    var ans = { q: q, loc: '', when: '', who: '', safe: '' }, step = unsure ? 0 : 1;
    var housing = topic === 'Housing & tenancy', urgentNow = false;
    var steps = [
      { k: 'pick', t: 'Which of these is closest?', o: (DATA[topic] || GENERIC).q.slice(0, 3), set: function (v) { ans.q = v; } },
      { k: 'confirm', t: function () { return 'Is this about: “' + ans.q + '”?'; }, o: ['Yes', 'Something else', 'I’m not sure'], set: function (v) { ans.c = v; } },
      { k: 'loc', t: 'Where is this happening?', o: ['England', 'Wales', 'Scotland', 'Northern Ireland', 'Elsewhere', 'I’m not sure'], set: function (v) { ans.loc = v; } },
      { k: 'when', t: housing ? 'When have you been asked to leave, or when is the next date?' : 'Is there a date or deadline?', o: ['Today or tomorrow', 'This week', 'Later than that', 'There’s no date', 'I’m not sure'], set: function (v) { ans.when = v; } }
    ];
    if (housing) steps.push({ k: 'safe', t: 'Do you have somewhere safe to stay tonight?', o: ['Yes', 'No', 'I’m not sure'], set: function (v) { ans.safe = v; } });
    steps.push({ k: 'who', t: housing ? 'Who contacted you?' : 'Who is involved?', o: housing ? ['Landlord', 'Letting agent', 'Court', 'Council', 'Someone else', 'I’m not sure'] : ['A person or company', 'An employer', 'The court or police', 'The council or government', 'Someone else', 'I’m not sure'], set: function (v) { ans.who = v; } });
    var i = unsure ? 0 : 1;
    guide.hidden = false;
    function draw() {
      var total = steps.length;
      if (i >= total) return result();
      var s = steps[i], title = typeof s.t === 'function' ? s.t() : s.t;
      guide.innerHTML = '<div class="wrap"><div class="lh-guide-card">' + (urgentNow ? '<p class="lh-alert">If this is urgent, or you are in danger, say so in your message so we can give you the right support guidance. <a href="#urgent" id="lh-seeurg">See the notice</a>. If you are in immediate danger, call 999.</p>' : '') + '<p class="lh-step">Step ' + (i - (unsure ? 0 : 1) + 1) + ' of ' + (total - (unsure ? 0 : 1)) + '</p><h3>' + esc(title) + '</h3><div class="lh-opts">' +
        s.o.map(function (o, k) { return '<button type="button" class="lh-opt" data-k="' + k + '">' + esc(o) + '</button>'; }).join('') + '</div>' +
        '<div class="lh-guide-actions">' + (i > (unsure ? 0 : 1) ? '<button type="button" class="lh-btn ghost" id="lh-back">Back</button>' : '') + '<button type="button" class="lh-btn ghost" id="lh-person">Talk to a person instead</button></div></div></div>';
      $$('.lh-opt', guide).forEach(function (b) {
        b.onclick = function () {
          var v = s.o[+b.getAttribute('data-k')]; s.set(v);
          if (s.k === 'confirm' && v === 'Something else') { i = 0; unsure = true; return draw(); }
          if ((s.k === 'safe' && v === 'No') || (s.k === 'when' && v === 'Today or tomorrow')) openUrgent(false); urgentNow = true;
          i++; draw();
        };
      });
      var su = $('#lh-seeurg', guide); if (su) su.onclick = function (e) { e.preventDefault(); openUrgent(true); };
      var bk = $('#lh-back', guide); if (bk) bk.onclick = function () { i = Math.max(unsure ? 0 : 1, i - 1); draw(); };
      $('#lh-person', guide).onclick = function () { chat('I would like to talk to a person about: ' + topic); };
      guide.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    function result() {
      var who = ans.who && ans.who !== 'I’m not sure' ? ans.who.toLowerCase() : 'someone';
      var loc = ans.loc && ans.loc !== 'I’m not sure' ? ' in ' + ans.loc : '';
      var svc = housing ? 'your local council’s housing team and a free housing advice service' : 'a free advice service such as Citizens Advice';
      guide.innerHTML = '<div class="wrap"><div class="lh-guide-card done"><p class="lh-step">Your next step</p><h3>Here’s what we understood</h3>' +
        '<p class="lh-sum">“' + esc(ans.q) + '” (' + esc(topic) + loc + '). ' + (ans.when && ans.when !== 'I’m not sure' && ans.when !== 'There’s no date' ? 'Timing: ' + esc(ans.when.toLowerCase()) + '. ' : '') + 'Contact from ' + esc(who) + '. <button type="button" class="lh-link" id="lh-fix">Something not right? Correct it</button></p>' +
        '<div class="lh-cols"><div><h4>Who can help</h4><p>Speak to ' + esc(svc) + '. Free Lawyer AI can also explain your options in plain English.</p></div>' +
        '<div><h4>Have ready</h4><p>Any letters or notices, dates, messages and receipts. You do not need to upload anything to carry on.</p></div>' +
        '<div><h4>What we have not guessed</h4><p>We have not worked out a legal deadline for you. Check the date on any letter, or ask us to help check it.</p></div></div>' +
        '<div class="lh-guide-actions"><button type="button" class="lh-btn" id="lh-ai">Ask Free Lawyer AI about this</button><button type="button" class="lh-btn ghost" id="lh-person">Talk to a person</button><button type="button" class="lh-btn ghost" id="lh-again">Start again</button></div>' +
        '<p class="lh-fine">This is general information from an AI-assisted service, not legal advice. Nothing you chose here is saved.</p></div></div>';
      $('#lh-ai', guide).onclick = function () { chat('I have a question about: ' + ans.q + ' (' + topic + loc + ')'); };
      $('#lh-person', guide).onclick = function () { chat('I would like to talk to a person about: ' + topic); };
      $('#lh-again', guide).onclick = function () { renderTopic(); panel.scrollIntoView({ behavior: 'smooth' }); };
      $('#lh-fix', guide).onclick = function () { i = unsure ? 0 : 1; draw(); };
      guide.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    draw();
  }

  /* ---- urgent notice + quick exit ---- */
  var urgent = $('#urgent');
  function openUrgent(scroll) { if (scroll && urgent) urgent.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  function quickExit() { try { window.open('https://www.google.co.uk', '_blank', 'noopener'); } catch (e) { } location.replace('https://www.google.co.uk'); }
  $('#lh-exit').onclick = quickExit;

  /* ---- 01: describe the problem ---- */
  $('#lh-find').onclick = function () {
    var v = q.value.trim(), err = $('#lh-err');
    if (!v && !state.topic) { err.hidden = false; err.textContent = 'Tell us a little about what has happened, or pick a category.'; q.focus(); return; }
    err.hidden = true;
    var m = state.topic || match(v);
    if (m && m !== state.topic) selectTopic(m, { quiet: true, note: 'We think this is about ' + m + '. Not right? Use Change topic.' });
    var nt = $('#lh-notice'); nt.textContent = 'Thanks. Your answer will appear in the live chat. It is opening now and will ask for your name, email and phone first.'; nt.hidden = false;
    if (m && api().tag) api().tag(m);
    chat(v);
  };
  var files = [];
  function drawFiles() {
    $('#lh-files').innerHTML = files.map(function (f, i) { return '<span class="lh-fchip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M7 3h8l4 4v14H7z"/></svg>' + esc(f) + ' <i>added (prototype: not uploaded)</i><button type="button" data-i="' + i + '" aria-label="Remove ' + esc(f) + '">×</button></span>'; }).join('');
    $$('#lh-files button').forEach(function (b) { b.onclick = function () { files.splice(+b.getAttribute('data-i'), 1); drawFiles(); }; });
  }
  [['#lh-up', '#lh-file'], ['#lh-photo', '#lh-cam']].forEach(function (p) {
    $(p[0]).onclick = function () { $(p[1]).click(); };
    $(p[1]).onchange = function () { var f = this.files && this.files[0]; if (f) { files.push(f.name.length > 40 ? f.name.slice(0, 37) + '…' : f.name); drawFiles(); } this.value = ''; };
  });
  q.addEventListener('input', function () { $('#lh-count').textContent = q.value.length.toLocaleString('en-GB') + ' / 2,000'; });
  $$('#lh-tabs button').forEach(function (b) { b.onclick = function () { var n = b.getAttribute('data-tag'); selectTopic(state.topic === n ? '' : n, { quiet: true }); try { q.focus({ preventScroll: true }); } catch (e) { } }; });
  $('#lh-choose').onclick = function (e) { e.preventDefault(); $('#lh-browse').scrollIntoView({ behavior: 'smooth' }); };

  /* ---- Can't find your category? The AI checks it against what we already cover ---- */
  (function () {
    var form = $('#lh-cant-form'), out = $('#lh-cant-out'), inp = $('#lh-cant-in');
    function none(v) {
      out.innerHTML = '<div class="lh-cant-no"><b>We don’t have a category for that yet.</b><p>You can send us a request. A short chat takes your name, email and phone number, so the team can let you know if we add it.</p><button type="button" class="btn btn-pink" id="lh-c-req">Send a request</button></div>';
      $('#lh-c-req').onclick = function () { if (api().request) api().request(v); };
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault(); var v = inp.value.trim();
      if (v.length < 3) { out.innerHTML = '<p class="lh-error" role="alert">Describe it in a few words, so we can check.</p>'; inp.focus(); return; }
      out.innerHTML = '<p class="lh-checking" role="status">Free Lawyer AI is checking…</p>';
      setTimeout(function () {
        var m = match(v);
        if (m) {
          var gid = groupOf(m), g = GROUPS.filter(function (x) { return x.id === gid; })[0];
          out.innerHTML = '<div class="lh-cant-yes">' + coin(gid, true) + '<div><b>Good news: we already cover this.</b><p>It looks like <b>' + esc(m) + '</b>' + (g ? ' (in ' + esc(g.t) + ')' : '') + '. Open it and we will tag it for you.</p><div class="lh-cant-acts"><button type="button" class="btn btn-pink" id="lh-c-open">Open ' + esc(m) + '</button><button type="button" class="lh-linkbtn" id="lh-c-no">That’s not what I mean</button></div></div></div>';
          $('#lh-c-open').onclick = function () { selectTopic(m); };
          $('#lh-c-no').onclick = function () { none(v); };
        } else none(v);
      }, 700);
    });
  })();
  function noopFind() { }
  function noMatch() {
    state.topic = ''; renderTopic(); panel.hidden = false;
    panel.innerHTML = '<div class="wrap"><div class="lh-topic-card"><h2>We couldn’t match that to a topic yet</h2><p>That’s fine. Answer a few short questions, browse every topic below, or talk to a person.</p>' +
      '<div class="lh-guide-actions"><button class="lh-btn" id="lh-nm-unsure">Answer a few questions</button><button class="lh-btn ghost" id="lh-nm-chat">Talk to a person</button><button class="lh-btn ghost" id="lh-nm-ai">Ask Free Lawyer AI</button></div></div></div>';
    $('#lh-nm-unsure').onclick = function () { $('#lh-unsure').scrollIntoView({ behavior: 'smooth' }); };
    $('#lh-nm-chat').onclick = function () { chat('I would like to talk to a person'); };
    $('#lh-nm-ai').onclick = function () { chat(q.value.trim()); };
    panel.scrollIntoView({ behavior: 'smooth' });
  }

  $('#lh-reqbtn').onclick = function () { if (api().request) api().request('', 'Browse by topic'); };

  /* ---- 02: task shortcuts ---- */
  function taskModal(kind) {
    if (!api().modal) return;
    var sel = function (id, label, opts) { return '<label>' + label + '<select id="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select></label>'; };
    var b;
    if (kind === 'letter') {
      b = api().modal('Understand a letter', '<p>Choose who it is from and what kind of letter it is. You can describe it instead of uploading it.</p><form class="fx-form" id="tk-f">' +
        sel('tk-s', 'Who sent it?', ['Landlord or letting agent', 'A court', 'The council', 'HMRC', 'A bank or lender', 'My employer', 'Someone else', 'I’m not sure']) +
        sel('tk-t', 'What sort of letter is it?', ['A notice', 'A claim or court form', 'A demand for payment', 'A fine or penalty', 'A decision', 'I’m not sure']) +
        '<label>Or describe it in your own words<textarea id="tk-d" rows="3" placeholder="e.g. It says I have 14 days to reply"></textarea></label>' +
        '<p class="fx-sm">Leave out names, addresses and reference numbers. Uploading is optional.</p><button class="fx-btn" type="submit">Explain this letter</button></form>');
      $('#tk-f', b).onsubmit = function (e) { e.preventDefault(); var t = 'Please explain a letter from ' + $('#tk-s', b).value.toLowerCase() + ': ' + $('#tk-t', b).value.toLowerCase() + '. ' + $('#tk-d', b).value; api().modal && (window.FXApi.closeModal ? window.FXApi.closeModal(true) : 0); chat(t); };
    } else if (kind === 'write') {
      b = api().modal('Write a letter', '<form class="fx-form" id="tk-f">' + sel('tk-k', 'What do you want to write?', ['A complaint', 'A reply', 'An appeal', 'A request']) + '<label>What outcome do you want?<input id="tk-o" placeholder="e.g. my deposit returned in full"></label><button class="fx-btn" type="submit">Start my letter</button></form>');
      $('#tk-f', b).onsubmit = function (e) { e.preventDefault(); var o = $('#tk-o', b).value.trim(); if (!o) { $('#tk-o', b).focus(); return; } if (window.FXApi.closeModal) window.FXApi.closeModal(true); chat('Help me write ' + $('#tk-k', b).value.toLowerCase() + '. The outcome I want: ' + o); };
    } else if (kind === 'court') {
      b = api().modal('Prepare for court', '<form class="fx-form" id="tk-f">' + sel('tk-h', 'What sort of hearing is it?', ['Magistrates’ court', 'County court', 'Family court', 'Tribunal', 'I’m not sure']) + '<label>Date of the hearing<input id="tk-dt" type="date"></label><button class="fx-btn" type="submit">Show my checklist</button></form><div id="tk-out"></div>');
      $('#tk-f', b).onsubmit = function (e) {
        e.preventDefault(); var d = $('#tk-dt', b).value;
        $('#tk-out', b).innerHTML = '<h4>Your preparation checklist</h4><ul class="fx-ul"><li>Check the date, time and address on the notice' + (d ? ' (you said ' + esc(d) + ')' : '') + '</li><li>Gather letters, messages and evidence in date order</li><li>Write a short timeline of what happened</li><li>Plan your journey and arrive early</li><li>Decide who you will ask for help or support on the day</li></ul><p class="fx-sm">Forms: see <a href="index.html#templates">Templates &amp; forms</a>. General information, not legal advice.</p>';
      };
    } else if (kind === 'free') {
      b = api().modal('Find free legal help', '<form class="fx-form" id="tk-f">' + sel('tk-n', 'Where do you live?', ['England', 'Wales', 'Scotland', 'Northern Ireland']) + sel('tk-sub', 'What is it about?', ['Housing', 'Money and debt', 'Work', 'Family', 'Benefits', 'Something else']) + sel('tk-u', 'How urgent is it?', ['Very urgent (days)', 'Soon (weeks)', 'Not urgent']) + '<button class="fx-btn" type="submit">Show free help</button></form><div id="tk-out"></div>');
      $('#tk-f', b).onsubmit = function (e) {
        e.preventDefault();
        var nation = $('#tk-n', b).value, urgentOn = /Very/.test($('#tk-u', b).value);
        var org = { England: 'Citizens Advice and your local Law Centre', Wales: 'Citizens Advice Cymru and Advice Hub Wales', Scotland: 'Citizens Advice Scotland and Scottish Legal Aid Board', 'Northern Ireland': 'Advice NI and the Law Centre NI' }[nation];
        $('#tk-out', b).innerHTML = (urgentOn ? '<p class="lh-alert">Very urgent? Say so in your message, or talk to a person now. If you are in immediate danger, call 999.</p>' : '') + '<h4>Free advice for ' + esc($('#tk-sub', b).value.toLowerCase()) + ' in ' + esc(nation) + '</h4><ul class="fx-ul"><li><b>' + esc(org) + '</b>: free, independent advice. Contact methods and opening hours are on their websites.</li><li>Check whether you can get legal aid on the GOV.UK “Check if you can get legal aid” page.</li></ul><p class="fx-sm">Example list for this prototype. The final site will show advice services by location, subject and urgency, with contact methods and eligibility links.</p>';
      };
    }
  }
  $$('[data-task]').forEach(function (b) { b.onclick = function (e) { e.preventDefault(); taskModal(b.getAttribute('data-task')); }; });
  var TOOLS = [
    ['Review a contract', 'Find the clauses that matter and what they mean', 'Please help me review a contract.'],
    ['Check my rights', 'Plain-English rights for your situation', 'I want to check my rights.'],
    ['Challenge a decision', 'Appeal or complain about a decision', 'I want to challenge a decision.'],
    ['Check a deadline', 'Find out which dates apply to you', 'I want to check a deadline.']
  ];
  $$('[data-tool]').forEach(function (b) {
    b.onclick = function (e) {
      e.preventDefault();
      var box = api().modal('More tools', '<p>Pick one and Free Lawyer AI starts the chat on that task.</p><div class="lh-toollist">' + TOOLS.map(function (t, k) { return '<button type="button" class="lh-tool" data-i="' + k + '"><b>' + esc(t[0]) + '</b><small>' + esc(t[1]) + '</small></button>'; }).join('') + '</div>');
      $$('.lh-tool', box).forEach(function (x) { x.onclick = function () { var t = TOOLS[+x.getAttribute('data-i')]; if (api().closeModal) api().closeModal(true); chat(t[2]); }; });
    };
  });

  /* ---- 03: browse by topic + A–Z + search ---- */
  var browseBody = $('#lh-browse-body');
  function topicBtn(x) { var g = x.g || groupOf(x.n); return '<button type="button" class="lh-tb' + (x.spec ? ' spec' : '') + '" style="--gc:' + (GCOL[g] || '#315CF5') + '" data-t="' + esc(x.n) + '">' + coin(g) + '<span>' + esc(x.n) + (x.spec ? '<small>Specialist</small>' : '') + '</span></button>'; }
  function drawBrowse() {
    var v = ($('#lh-search').value || '').trim().toLowerCase(), h = '';
    var list = ALLTOPICS.filter(function (x) { return !v || (x.n + ' ' + (ALIAS[x.n] || '')).toLowerCase().indexOf(v) > -1 || match(v) === x.n; });
    if (v) {
      h = list.length ? '<p class="lh-count">' + list.length + ' topic' + (list.length === 1 ? '' : 's') + ' found</p><div class="lh-tbs">' + list.map(topicBtn).join('') + '</div>' :
        '<div class="lh-empty"><h3>No topic found for “' + esc($('#lh-search').value.trim()) + '”</h3><p>Try different words, or let us guide you instead.</p><div class="lh-guide-actions"><button class="lh-btn" id="lh-e-unsure">Answer a few short questions</button><button class="lh-btn ghost" id="lh-e-person">Talk to a person</button></div></div>';
    } else if (state.view === 'az') {
      var sorted = ALLTOPICS.slice().sort(function (a, b) { return a.n.localeCompare(b.n); }), cur = '';
      h = '<div class="lh-az">' + sorted.map(function (x) { var L = x.n.charAt(0).toUpperCase(), o = ''; if (L !== cur) { cur = L; o = '<h3 class="lh-letter">' + L + '</h3>'; } return o + topicBtn(x); }).join('') + '</div>';
    } else {
      h = GROUPS.map(function (g) {
        var open = state.open === g.id || state.open === 'all';
        return '<div class="lh-group' + (open ? ' open' : '') + '"><button type="button" class="lh-gh" data-g="' + g.id + '" aria-expanded="' + open + '">' + coin(g.id, true) + '<span class="lh-gt"><b>' + esc(g.t) + '</b><small>' + g.ex.map(esc).join(' · ') + '</small></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>' +
          '<div class="lh-gb"' + (open ? '' : ' hidden') + '><div class="lh-tbs">' + g.main.map(function (n) { return topicBtn({ n: n, g: g.id }); }).join('') + g.spec.map(function (n) { return topicBtn({ n: n, spec: true, g: g.id }); }).join('') + '</div></div></div>';
      }).join('');
    }
    browseBody.innerHTML = h;
    $$('[data-t]', browseBody).forEach(function (b) { b.onclick = function () { selectTopic(b.getAttribute('data-t')); }; });
    $$('[data-g]', browseBody).forEach(function (b) { b.onclick = function () { state.open = state.open === b.getAttribute('data-g') ? '' : b.getAttribute('data-g'); drawBrowse(); var nb = $('[data-g="' + b.getAttribute('data-g') + '"]', browseBody); if (nb) nb.focus(); }; });
    var eu = $('#lh-e-unsure'); if (eu) eu.onclick = function () { $('#lh-unsure').scrollIntoView({ behavior: 'smooth' }); };
    var ep = $('#lh-e-person'); if (ep) ep.onclick = function () { chat('I would like to talk to a person'); };
    $$('[data-view]').forEach(function (b) { var on = b.getAttribute('data-view') === state.view; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    var sa = $('#lh-showall'); sa.textContent = state.open === 'all' ? 'Hide all topics' : 'Show all topics'; sa.hidden = state.view === 'az' || !!v;
  }
  $$('[data-view]').forEach(function (b) { b.onclick = function () { state.view = b.getAttribute('data-view'); drawBrowse(); }; });
  $('#lh-showall').onclick = function () { state.open = state.open === 'all' ? '' : 'all'; drawBrowse(); };
  $('#lh-search').addEventListener('input', drawBrowse);
  $('#lh-search-form').addEventListener('submit', function (e) { e.preventDefault(); });

  /* ---- 04: still unsure? ---- */
  (function () {
    var box = $('#lh-unsure-body'), a = { who: '', what: '', dl: '' };
    var QS = [
      { k: 'who', t: 'Who is involved?', o: ['Me', 'Someone I know', 'A business or organisation', 'I’m not sure'] },
      { k: 'what', t: 'What happened?', o: ['I received a letter or notice', 'I was refused or dismissed', 'I owe money, or I’m owed money', 'Someone harmed or threatened me', 'I’m not sure'] },
      { k: 'dl', t: 'Is there a deadline?', o: ['Yes, within days', 'Yes, but later', 'No', 'I’m not sure'] }
    ];
    var n = 0;
    function draw() {
      if (n >= QS.length) {
        var map = { 'I received a letter or notice': 'Courts & tribunals', 'I was refused or dismissed': 'Employment', 'I owe money, or I’m owed money': 'Money & debt', 'Someone harmed or threatened me': 'Domestic abuse & protection' };
        var t = map[a.what] || '', urg = a.dl === 'Yes, within days' || a.what === 'Someone harmed or threatened me';
        box.innerHTML = '<div class="lh-guide-card done"><h3>' + (t ? 'A good place to start: ' + esc(t) : 'We’ll help you work it out') + '</h3>' + (urg ? '<p class="lh-alert">This looks urgent. See urgent help at the top of the page, or talk to a person now.</p>' : '') +
          '<p>' + (t ? 'This is only a suggestion. You can pick any topic.' : 'Because you were not sure, the best next step is to tell us what happened in your own words, or talk to a person.') + '</p><div class="lh-guide-actions">' +
          (t ? '<button class="lh-btn" id="us-open">Open ' + esc(t) + '</button>' : '') + '<button class="lh-btn' + (t ? ' ghost' : '') + '" id="us-ai">Ask Free Lawyer AI</button><button class="lh-btn ghost" id="us-person">Talk to a person</button><button class="lh-btn ghost" id="us-again">Start again</button></div></div>';
        var o = $('#us-open'); if (o) o.onclick = function () { selectTopic(t); };
        $('#us-ai').onclick = function () { chat('I’m not sure where to start. ' + (a.what ? a.what + '.' : '')); };
        $('#us-person').onclick = function () { chat('I would like to talk to a person'); };
        $('#us-again').onclick = function () { n = 0; a = { who: '', what: '', dl: '' }; draw(); };
        return;
      }
      var s = QS[n];
      box.innerHTML = '<div class="lh-guide-card"><p class="lh-step">Question ' + (n + 1) + ' of ' + QS.length + '</p><h3>' + esc(s.t) + '</h3><div class="lh-opts">' + s.o.map(function (o, i) { return '<button type="button" class="lh-opt" data-i="' + i + '">' + esc(o) + '</button>'; }).join('') + '</div><div class="lh-guide-actions"><button type="button" class="lh-btn ghost" id="us-person">Talk to a person instead</button></div></div>';
      $$('.lh-opt', box).forEach(function (b) { b.onclick = function () { a[s.k] = s.o[+b.getAttribute('data-i')]; n++; draw(); }; });
      $('#us-person').onclick = function () { chat('I would like to talk to a person'); };
    }
    draw();
  })();

  /* ---- start-up: ?topic=… , ?task=… , #urgent ---- */
  var qp = new URLSearchParams(location.search), tp = qp.get('topic');
  drawBrowse();
  if (tp) { var tn = topicFromSlug(tp); if (tn) { selectTopic(tn, { quiet: true }); var fromMenu = false; try { fromMenu = sessionStorage.getItem('fl-focus') === '1'; sessionStorage.removeItem('fl-focus'); } catch (er) { }
    if (fromMenu) setTimeout(function () { try { q.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(function () { q.focus({ preventScroll: true }); }, 450); } catch (er) { } }, 500);
    else setTimeout(function () { if (window.pageYOffset > 40) return; var r = q.getBoundingClientRect(); if (r.top < window.innerHeight - 40 && r.bottom > 0) { try { q.focus({ preventScroll: true }); } catch (e) { } } }, 700); } }
  /* the header menu tags a category in this box (no live chat) */
  window.FXHero = { tag: function (name) { var low = String(name).toLowerCase(), n = name; ALLTOPICS.forEach(function (x) { if (x.n.toLowerCase() === low) n = x.n; }); if (low.indexOf('letters') === 0) n = 'Letters & official notices'; selectTopic(n); } };
  function showBrowse() { state.open = 'all'; state.view = 'groups'; $('#lh-search').value = ''; drawBrowse(); setTimeout(function () { var y = $('#lh-browse').getBoundingClientRect().top + window.pageYOffset - 84; window.scrollTo({ top: y, behavior: 'smooth' }); }, 60); }
  if (location.hash === '#lh-browse') setTimeout(showBrowse, 200);
  window.addEventListener('hashchange', function () { if (location.hash === '#lh-browse') showBrowse(); });
  if (qp.get('task')) setTimeout(function () { taskModal(qp.get('task')); }, 600);
  if (location.hash === '#urgent') setTimeout(function () { openUrgent(true); }, 300);
  window.addEventListener('hashchange', function () { if (location.hash === '#urgent') openUrgent(true); });


  /* on phones, keep the AI box controls clear of the fixed chat button at first load (page scrolled to the top): add only the space that is actually needed */
  (function () {
    var box = $('.lh-ask2'); if (!box) return;
    var blocks = ['.cat-tabs', '.field', '.ask-actions'].map(function (q) { return $(q, box); }).filter(Boolean), tm = null;
    function fit() {
      blocks.forEach(function (bl) { bl.style.paddingTop = ''; });
      if (!window.matchMedia('(max-width:700px)').matches) return;
      var L = $('.fx-launch'); if (!L) return;
      var l = L.getBoundingClientRect(), bandTop = l.top, bandBottom = l.bottom, used = 0;
      blocks.forEach(function (bl) {
        var need = 0;
        $$('button,textarea,a[href],input', bl).forEach(function (c) {
          if (!c.offsetParent) return;
          var r = c.getBoundingClientRect(), top = r.top + window.pageYOffset, bottom = top + r.height;
          if (r.left < l.right + 6 && r.right > l.left - 6 && top < bandBottom + 6 && bottom > bandTop - 6) need = Math.max(need, Math.ceil(bandBottom + 8 - top));
        });
        if (need > 0 && used + need <= 220) { var base = parseFloat(getComputedStyle(bl).paddingTop) || 0; bl.style.paddingTop = (base + need) + 'px'; used += need; }
      });
    }
    function later() { clearTimeout(tm); tm = setTimeout(fit, 250); }
    window.addEventListener('resize', later); window.addEventListener('load', later); window.addEventListener('orientationchange', later);
    document.addEventListener('click', later);
    var n = 0, iv = setInterval(function () { fit(); if (++n > 14) clearInterval(iv); }, 600); /* images and fonts shift the layout while the page settles */
    window.lhFit = later;
  })();

  /* links to sections that live on the home page */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a'); if (!a) return;
    var t = (a.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase(), go = a.getAttribute('data-go'), h = a.getAttribute('href'), dest = '';
    if (go === '#faq' || /^faqs/.test(t)) dest = '#faq'; else if (go === '#templates' || /^templates/.test(t)) dest = '#templates'; else if (/^for business/.test(t)) dest = '#business';
    if (dest && (go || h === '#' || h === '')) { e.preventDefault(); e.stopPropagation(); location.href = { '#faq': '../resources/faqs/', '#templates': '../templates/', '#business': '../for-businesses/' }[dest]; }
  }, true);
})();
