/* shared behaviour: live chat (G1), link handling, pop-outs, paginated templates.
   Themed per design through window.FX and CSS variables (see freelawyer-fixes.css). */
(function () {
  'use strict';
  var C = window.FX || {};
  var NAME = C.name || 'Free Lawyer';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var ICON_CHAT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg>';
  var ICON_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  var ICON_MIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 12h12"/></svg>';

  /* ---------- small helpers ---------- */
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function toast(msg) {
    var t = $('.fx-toast') || document.body.appendChild(el('div', 'fx-toast'));
    t.textContent = msg; t.setAttribute('role', 'status'); t.classList.add('on');
    clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove('on'); }, 3200);
  }
  function scrollToEl(target) {
    if (!target) return;
    var y = target.getBoundingClientRect().top + window.pageYOffset - 84;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  }
  function ukOpen() {
    try {
      var p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'short', hour: 'numeric', hour12: false }).formatToParts(new Date());
      var wd = p.filter(function (x) { return x.type === 'weekday'; })[0].value;
      var hr = parseInt(p.filter(function (x) { return x.type === 'hour'; })[0].value, 10) % 24;
      return ['Sat', 'Sun'].indexOf(wd) < 0 && hr >= 9 && hr < 17;
    } catch (e) { return true; }
  }

  /* ---------- generic modal (pop-out): Esc, X and outside click close ---------- */
  var modalLast = null;
  function modal(title, bodyHtml, opts) {
    closeModal(true);
    modalLast = document.activeElement;
    var ov = el('div', 'fx-ov'); ov.id = 'fx-ov';
    var box = el('div', 'fx-modal' + (opts && opts.wide ? ' wide' : ''));
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', title);
    box.innerHTML = '<button class="fx-x" aria-label="Close">' + ICON_X + '</button><h3>' + esc(title) + '</h3><div class="fx-mb">' + bodyHtml + '</div>';
    ov.appendChild(box); document.body.appendChild(ov);
    document.body.classList.add('fx-lock');
    ov.addEventListener('mousedown', function (e) { if (e.target === ov) closeModal(); });
    $('.fx-x', box).addEventListener('click', function () { closeModal(); });
    requestAnimationFrame(function () { ov.classList.add('on'); var f = $('input,textarea,button.fx-btn,a.fx-btn', $('.fx-mb', box)) || $('.fx-x', box); f.focus(); });
    return box;
  }
  function closeModal(quiet) {
    var ov = $('#fx-ov'); if (!ov) return;
    ov.remove();
    if (!(chat && chat.open)) document.body.classList.remove('fx-lock');
    if (!quiet && modalLast && modalLast.focus) { try { modalLast.focus(); } catch (e) { } }
  }

  /* ---------- content ---------- */
  var CATS = {
    employment: { t: 'Employment', i: 'Dismissal, pay, discrimination, redundancy, contracts.', q: ['I was dismissed without warning', 'My employer has not paid me what I am owed', 'I want to raise a grievance at work'] },
    housing: { t: 'Housing & Tenancy', i: 'Eviction notices, deposits, repairs, rent increases and landlords.', q: ['My landlord has given me a notice to leave', 'My deposit has not been protected', 'My landlord will not do repairs'] },
    family: { t: 'Family & Relationships', i: 'Separation, divorce, children, living arrangements and finances.', q: ['We are separating and cannot agree arrangements for our children', 'I want to understand divorce', 'I need help with child maintenance'] },
    money: { t: 'Money & Debt', i: 'Debt collectors, bailiffs, CCJs, payment plans and creditors.', q: ['A debt collector keeps calling me', 'I have received a court claim about a debt', 'I want to offer a payment plan'] },
    consumer: { t: 'Consumer Rights', i: 'Refunds, faulty goods, poor service, scams and chargebacks.', q: ['A shop will not refund faulty goods', 'I think I have been scammed', 'I want to make a chargeback claim'] },
    criminal: { t: 'Criminal Matters', i: 'Charges, police interviews, court dates and what happens next.', q: ['I have been charged with an offence', 'I have a court date and do not know what happens', 'The police want to interview me'] },
    letters: { t: 'Letters & Official Notices', i: 'Court letters, council, HMRC and other official paperwork explained.', q: ['I have received a court letter', 'I have a letter from HMRC', 'I do not understand an official notice'] },
    more: { t: 'More Legal Issues', i: 'Immigration, personal injury, wills and anything else on your mind.', q: ['I have a problem that is not listed', 'I need help with a claim', 'I am not sure which area my problem is in'] }
  };
  var CATKEYS = [['employment', /employment|work/], ['housing', /housing|tenan|landlord/], ['family', /family|relationship|divorce/], ['money', /money|debt/], ['consumer', /consumer/], ['criminal', /criminal/], ['letters', /letters|notice/], ['more', /more legal|other/]];
  var INFO = {
    'about us': ['About Free Lawyer', 'Free Lawyer gives clear, plain-English legal guidance for everyday people: what your situation means, your options, the right paperwork and your next step. Plain-English guidance, supported by AI.'],
    'our experts': ['Our experts', 'Where a named person has reviewed a page we will say so. Named reviewers will appear here once the panel is confirmed.'],
    'careers': ['Careers', 'We are not advertising roles in this prototype. Ask us in the chat if you would like to hear about future openings.'],
    'letter checker': ['Letter Checker', 'Upload or describe an official letter and Free Lawyer explains what it means, how urgent it is and what to do next. Start it from the Ask box at the top of the page.'],
    'privacy': ['Privacy', 'Everything you share is encrypted and kept confidential. We never sell your data and you can delete your case at any time. (Full privacy notice to be added before launch.)'],
    'terms': ['Terms', 'Free Lawyer provides legal information and plain-English guidance. It is not a substitute for representation by a solicitor in court. (Full terms to be added before launch.)'],
    'cookies': ['Cookies', 'Cookie settings will appear here once the final site is built.'],
    'social': ['Follow Free Lawyer', 'Our social profiles will be linked here once the accounts are live. For now, the quickest way to reach us is the live chat.']
  };
  var TEMPLATES = [
    ['Response to eviction notice', 'Challenge an invalid Section 21 or Section 8 notice', 'Housing', 12000, 10],
    ['Deposit return demand', 'Recover a deposit that was not protected', 'Housing', 6000, 8],
    ['Repairs request to a landlord', 'Ask in writing for repairs to be carried out', 'Housing', 5200, 8],
    ['Rent increase challenge', 'Question a rent increase you think is unfair', 'Housing', 3100, 7],
    ['Prove-it letter to a creditor', 'Ask a collector to prove you owe the debt', 'Money & Debt', 9000, 8],
    ['Payment plan offer', 'Propose affordable repayments to creditors', 'Money & Debt', 5000, 9],
    ['Response to a court claim for debt', 'Acknowledge or defend a money claim', 'Money & Debt', 4300, 15],
    ['Income and expenditure sheet', 'Show what you can afford to pay each month', 'Money & Debt', 7400, 12],
    ['Formal grievance letter', 'Raise a workplace complaint the right way', 'Employment', 7000, 10],
    ['Unpaid wages claim', 'Request wages or holiday pay you are owed', 'Employment', 4000, 9],
    ['Appeal against dismissal', 'Challenge a decision to dismiss you', 'Employment', 3500, 12],
    ['Flexible working request', 'Ask your employer to change your hours or location', 'Employment', 6100, 8],
    ['Court preparation pack', 'Know what to expect and what to bring', 'Criminal', 5000, 20],
    ['Character reference template', 'Help someone speak up for you in court', 'Criminal', 3000, 8],
    ['Subject access request', 'Ask what information an organisation holds about you', 'Criminal', 2100, 8],
    ['Statement of events', 'Write down what happened while it is fresh', 'Criminal', 2700, 15],
    ['Refund request for faulty goods', 'Use your Consumer Rights Act protections', 'Consumer', 15000, 8],
    ['Chargeback or Section 75 claim', 'Get money back from your card provider', 'Consumer', 4400, 10],
    ['Complaint to a service provider', 'Make a formal complaint and set a deadline', 'Consumer', 5600, 8],
    ['Cancel a subscription or contract', 'Cancel within your rights, in writing', 'Consumer', 3900, 6],
    ['Child arrangements proposal', 'Set out a proposal for time with your children', 'Family', 2600, 15],
    ['Letter to your ex-partner about finances', 'Open a calm, factual conversation about money', 'Family', 1900, 10],
    ['Response to a council notice', 'Reply to an official notice from your council', 'Letters', 3300, 10],
    ['Reply to an HMRC letter', 'Respond clearly to a tax letter', 'Letters', 2900, 10]
  ];

  var CATCOL = { 'Housing': ['#fde8f1', '#e6287b', '#ffe0ee', 'ph-house-line', 'var(--pink)', '#ff2e88'], 'Money & Debt': ['#e3f7ef', '#12a37a', '#d8f7ea', 'ph-coins', 'var(--green)', '#0fa77a'], 'Employment': ['#f1edfc', '#6d3df2', '#e9e2ff', 'ph-briefcase', 'var(--violet)', '#7c4dff'], 'Criminal': ['#efe8fb', '#5b3fd0', '#dcefff', 'ph-scales', 'var(--blue)', '#3d6bff'], 'Consumer': ['#e6f1ff', '#1f6fdc', '#fff2c9', 'ph-shopping-cart', 'var(--blue)', '#19a0e6'], 'Family': ['#fff0e0', '#d9730d', '#ffe5d6', 'ph-users-three', 'var(--pink)', '#ff9a3c'], 'Letters': ['#e9f0ff', '#3d5bd9', '#e4e9ff', 'ph-envelope-simple', 'var(--violet)', '#5b7cff'] };
  function tcol(t) { return CATCOL[t[2]] || CATCOL['Letters']; }
  var TPL_STYLE = {
    '1': { tag: 'div', cls: 'fx-native fx-s1', per: 6, item: function (t, i) { var c = tcol(t); var w = ['', '', ' style="width:70%"', '', ''].join(''); return '<div class="tpl card" data-i="' + i + '" tabindex="0" role="button" aria-label="' + esc(t[0]) + '"><div class="paper" style="--c:' + c[2] + '"><div class="sheet"><i></i><i></i><i></i><i style="width:70%"></i><i></i></div></div><h4>' + esc(t[0]) + '</h4><p>' + esc(t[1]) + '.</p><div class="row"><span>' + esc(t[2]) + '</span>About ' + t[4] + ' min</div></div>'; } },
    '2': { tag: 'div', cls: 'fx-native fx-s2 tlist', per: 6, item: function (t, i) { var c = tcol(t); return '<div class="trow" data-i="' + i + '" tabindex="0" role="button" aria-label="' + esc(t[0]) + '"><span class="dic"></span><div><b>' + esc(t[0]) + '</b><p>' + esc(t[1]) + '</p></div><span class="cat" style="--c:' + c[0] + ';--k:' + c[1] + '">' + esc(t[2]) + '</span><span class="rt">About ' + t[4] + ' min</span><span class="btn btn-line">View</span></div>'; } },
    '3': { tag: 'div', cls: 'fx-native fx-s3 tlist', per: 6, item: function (t, i) { var c = tcol(t); return '<a href="#" class="tr" data-i="' + i + '" role="button"><span class="ic" style="--c:' + c[4] + '"><i class="ph-duotone ' + c[3] + '"></i></span><div><b>' + esc(t[0]) + '</b><small>' + esc(t[1]) + '</small></div><i class="ph-bold ph-caret-right go"></i></a>'; } },
    '4': { tag: 'div', cls: 'fx-native fx-s4 tpls', per: 8, item: function (t, i) { var c = tcol(t); return '<div class="tpl" data-i="' + i + '" tabindex="0" role="button" aria-label="' + esc(t[0]) + '"><div class="doc"><i></i><i></i><i></i><i style="width:80%"></i><i></i><i style="width:60%"></i><span class="tag" style="background:' + c[5] + '">' + esc(t[2] === 'Money & Debt' ? 'Debt' : t[2]) + '</span></div><h4>' + esc(t[0]) + '</h4><p>' + esc(t[1]) + '.</p><div class="meta"><span>About ' + t[4] + ' min</span><a href="#" data-i="' + i + '">View →</a></div></div>'; } },
    '5': { tag: 'ul', cls: 'fx-native fx-s5 tpl', per: 6, item: function (t, i) { return '<li><a href="#" data-i="' + i + '" role="button"><span class="ti"></span><div><b>' + esc(t[0]) + '</b><small>' + esc(t[2]) + ' · ' + esc(t[1].charAt(0).toLowerCase() + t[1].slice(1)) + '</small></div><span class="u">About ' + t[4] + ' min</span></a></li>'; } }
  };
  var TPL_CATS = ['All', 'Housing', 'Money & Debt', 'Employment', 'Criminal', 'Consumer', 'Family', 'Letters'];

  /* ---------- live chat (G1) ---------- */
  var KEY = 'fx-chat-v2:' + NAME;
  var chat = { open: false, s: null, dom: {} };
  var PRIORITY = /danger|violen|abus|threat|suicid|self.?harm|hurt (me|myself)|afraid for|homeless tonight|evict(ed)? (today|now|tonight)|bailiffs? (are )?(at|outside)|arrest|emergency|urgent|immediately|999|locked out/i;
  var HUMAN = /(person|human|someone|adviser|advisor|solicitor|agent|team|call me|ring me|speak to|talk to)/i;
  var ICON_BIG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
  var ICON_SMALL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 10h6V4M10 14H4v6M20 4l-7 7M4 20l7-7"/></svg>';
  var REPLIES = [
    ['housing', /landlord|evict|section 21|section 8|tenan|deposit|repair|rent|housing|home\b/i, 'A landlord usually has to follow set steps before you can be made to leave, and a notice is not the same as an eviction order. You often have more time than the notice suggests. Keep every letter and message, and do not hand back the keys until you have checked where you stand.'],
    ['debt', /debt|bailiff|ccj|creditor|collector|owe|loan|arrears|money/i, 'You are not usually required to pay a debt straight away just because someone asks. It helps to check that the debt is yours and the amount is right, then offer what you can genuinely afford. Keep every letter and do not ignore court papers.'],
    ['work', /dismiss|redundan|employ|work|boss|wage|pay|grievance|contract|fired|sacked/i, 'There are time limits for most workplace claims, so it helps to act early. A good first step is to write down dates and what was said, then raise it in writing with your employer. Keep copies of everything.'],
    ['crime', /charge|police|court|criminal|offence|arrest|bail|caution|plea/i, 'If you have been charged, the most important things are the date of your first hearing, what you are charged with, and getting advice before you answer questions. You are allowed to have a solicitor with you.'],
    ['family', /divorce|separat|child|custody|contact|maintenance|partner|ex\b/i, 'When you separate, the main things to sort out are arrangements for the children, money and where each of you will live. Courts expect people to try to agree things first, and we can show you the steps.'],
    ['consumer', /refund|faulty|consumer|scam|chargeback|shop|goods|delivery|subscription/i, 'If something you bought is faulty or not as described, you generally have the right to ask for a repair, replacement or refund, depending on how long ago you bought it. Paying by card can give you extra ways to get money back.'],
    ['letter', /letter|notice|summons|hmrc|council|fine|penalty|parking|benefit/i, 'Official letters often have a deadline, so the date on the letter matters most. Tell me who it is from and what it asks you to do, and I can explain what it means and what you could do next.']
  ];
  var GENERIC = 'Thanks for explaining. In general, the first steps are to write down what happened and when, keep every letter, message and receipt, and note any deadline. Tell me a bit more and I can narrow down what applies to you.';
  var FOLLOW = [
    'That helps. The next thing to check is whether any deadline applies. If you have a date on a letter or notice, tell me what it is.',
    'Thanks. People in your position often find it useful to gather the paperwork first: letters, emails, messages and dates. That keeps your options open.'
  ];
  var COSTS = {
    housing: { t: 'your housing problem', cost: 'Housing charities and council advice services are often free. A solicitor typically charges about £150–£300 an hour, or a fixed fee of roughly £200–£500 to respond to a notice. If it goes to court, costs can pass £1,500 unless you qualify for legal aid.', best: 'The notice is found to be invalid or withdrawn, you stay in your home and any deposit or repair issue is put right.', worst: 'A possession order is made and you have to leave, with some costs added.' },
    debt: { t: 'your money and debt problem', cost: 'Free debt advice is available from charities. A solicitor typically charges about £150–£300 an hour. A letter challenging a debt is often a fixed fee of £100–£300, and court work can cost £1,000 or more.', best: 'The debt is disputed or written down, and you agree an affordable payment plan with no court action.', worst: 'A county court judgment is made against you and enforcement, such as bailiffs, follows.' },
    work: { t: 'your work problem', cost: 'Free early help is available through ACAS and trade unions. A solicitor typically charges about £150–£300 an hour. Many employment solicitors offer a fixed-fee first review of around £100–£300. A tribunal claim can cost several thousand pounds if you pay privately.', best: 'The issue is settled early in writing, with pay, a reference or a settlement sum agreed.', worst: 'A claim is out of time or not strong enough, and you carry your own costs.' },
    crime: { t: 'your criminal matter', cost: 'Free legal advice at the police station is available to everyone. Legal aid can cover court representation if you qualify. Paying privately, a solicitor typically charges about £150–£400 an hour, and a trial can cost several thousand pounds.', best: 'The case is dropped or you are found not guilty.', worst: 'A conviction with a fine, a community order or a custodial sentence, depending on the charge.' },
    family: { t: 'your family matter', cost: 'Mediation typically costs about £100–£150 a session, and a first meeting is sometimes free. A family solicitor typically charges about £200–£350 an hour. Contested court cases can cost several thousand pounds each.', best: 'You and the other person agree arrangements for the children and money without going to court.', worst: 'A contested court case that is slow, costly and stressful, with the court deciding the outcome.' },
    consumer: { t: 'your consumer problem', cost: 'Raising it with the seller is free, and many ombudsman services are free. A small claims court claim usually costs a court fee of about £35–£455 depending on the amount, with little or no solicitor cost.', best: 'You get a refund, repair or replacement without needing to go further.', worst: 'The seller refuses and you decide not to pursue it, or you lose a small claim and pay the fee.' },
    letter: { t: 'your official letter', cost: 'Checking what a letter means is often free through advice services. A solicitor typically charges about £150–£300 an hour, or a fixed fee of roughly £100–£300 for a reply.', best: 'The letter is understood in time, answered correctly and the matter closes.', worst: 'The deadline is missed and the other side takes further action, which can add costs.' },
    general: { t: 'your situation', cost: 'Many problems can start with free advice services. A solicitor typically charges about £150–£300 an hour, with fixed fees of around £100–£500 for a single letter or document. Court action can cost £1,500 or more.', best: 'The issue is settled early and cheaply, in writing.', worst: 'The matter reaches court and takes longer and costs more than you expected.' }
  };
  function topicOf(t) { for (var i = 0; i < REPLIES.length; i++) if (REPLIES[i][1].test(t)) return REPLIES[i][0]; return 'general'; }
  function load() { try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.msgs) return s; } catch (e) { } return { msgs: [], step: null, data: {}, done: false, priority: false, turns: 0, answered: false, big: false, topic: 'general', after: null, q: '' }; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(chat.s)); } catch (e) { } }
  function buildChat() {
    chat.s = load();
    $$('a.fab, .fab').forEach(function (f) { f.remove(); });
    var btn = el('button', 'fx-launch', ICON_CHAT + '<i class="fx-dot" aria-hidden="true"></i>');
    btn.type = 'button'; btn.setAttribute('aria-label', 'Open chat'); btn.id = 'fx-launch';
    var p = el('div', 'fx-panel');
    p.id = 'fx-panel'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', NAME + ' chat'); p.hidden = true;
    p.innerHTML =
      '<div class="fx-hd"><div class="fx-av">' + ICON_CHAT + '</div><div class="fx-ht"><b>' + esc(NAME) + ' Assistant</b><small><i></i>AI assistant · a person can join</small></div>' +
      '<button type="button" class="fx-hb fx-size" data-a="size" aria-label="Make chat bigger" title="Make chat bigger" hidden>' + ICON_BIG + '</button>' +
      '<button type="button" class="fx-hb" data-a="min" aria-label="Minimise chat">' + ICON_MIN + '</button><button type="button" class="fx-hb" data-a="close" aria-label="Close chat">' + ICON_X + '</button></div>' +
      '<div class="fx-msgs" role="log" aria-live="polite"></div><div class="fx-chips"></div>' +
      '<form class="fx-in" autocomplete="off"><textarea rows="1" aria-label="Type your message" placeholder="Type your message"></textarea><button type="submit" class="fx-send" aria-label="Send message"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>';
    document.body.appendChild(btn); document.body.appendChild(p);
    chat.dom = { btn: btn, p: p, msgs: $('.fx-msgs', p), chips: $('.fx-chips', p), ta: $('textarea', p), form: $('form', p), size: $('.fx-size', p) };
    btn.addEventListener('click', function () { openChat(); });
    p.addEventListener('click', function (e) {
      var o = e.target.closest('[data-opt]'); if (o) { option(o.getAttribute('data-opt')); return; }
      var b = e.target.closest('[data-a]'); if (!b) return;
      if (b.getAttribute('data-a') === 'size') { setBig(!chat.s.big); return; }
      closeChat();
    });
    chat.dom.form.addEventListener('submit', function (e) { e.preventDefault(); send(chat.dom.ta.value); });
    chat.dom.ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(chat.dom.ta.value); } });
    chat.dom.ta.addEventListener('input', function () { this.style.height = 'auto'; this.style.height = Math.min(110, this.scrollHeight) + 'px'; });
    p.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); closeChat(); } });
    render();
  }
  function setBig(on) {
    var s = chat.s, p = chat.dom.p, b = chat.dom.size;
    s.big = !!on; save();
    p.classList.toggle('fx-big', s.big);
    b.innerHTML = s.big ? ICON_SMALL : ICON_BIG;
    var lab = s.big ? 'Make chat smaller' : 'Make chat bigger';
    b.setAttribute('aria-label', lab); b.title = lab; b.setAttribute('aria-pressed', s.big ? 'true' : 'false');
    if (s.big && window.matchMedia('(max-width:600px)').matches) document.body.classList.add('fx-lock');
    chat.dom.msgs.scrollTop = chat.dom.msgs.scrollHeight;
  }
  function showSize() {
    var s = chat.s; chat.dom.size.hidden = !s.answered;
    chat.dom.p.classList.toggle('fx-big', !!(s.answered && s.big));
    var lab = s.big ? 'Make chat smaller' : 'Make chat bigger';
    chat.dom.size.innerHTML = s.big ? ICON_SMALL : ICON_BIG; chat.dom.size.setAttribute('aria-label', lab); chat.dom.size.title = lab;
  }
  function bubble(m) {
    var d = el('div', 'fx-m ' + (m.r === 'u' ? 'u' : 'b'));
    if (m.kind === 'summary') {
      var c = COSTS[m.topic] || COSTS.general; d.className += ' fx-card2';
      d.innerHTML = '<span class="fx-ai">AI-generated estimate</span><b class="fx-ct">What getting help with ' + esc(c.t) + ' could look like</b>' +
        '<div class="fx-row"><b>Typical cost</b>' + esc(c.cost) + '</div>' +
        '<div class="fx-row best"><b>Best possible outcome</b>' + esc(c.best) + '</div>' +
        '<div class="fx-row worst"><b>Worst possible outcome</b>' + esc(c.worst) + '</div>' +
        '<p class="fx-fine">These are general, illustrative figures for this prototype, not a quote or legal advice. No solicitor is live in this chat.</p>';
    } else if (m.kind === 'options') {
      d.className += ' fx-card2';
      d.innerHTML = '<b class="fx-ct">How would you like to take this forward?</b><button type="button" class="fx-opt" data-opt="sub"><b>Purchase a monthly subscription</b><small>Cancel any time</small></button><button type="button" class="fx-opt" data-opt="bc"><b>Broadcast your enquiry to our network</b><small>Share a short summary with advisers in our network</small></button>';
    } else if (m.kind === 'checkout') {
      d.className += ' fx-card2';
      d.innerHTML = '<span class="fx-ai">Demo checkout</span><b class="fx-ct">Free Lawyer monthly subscription</b>' +
        '<div class="fx-row"><b>Price</b>£9.99 a month (demo price). Cancel any time, in two clicks.</div>' +
        '<div class="fx-row"><b>What you get</b>Unlimited AI guidance, the letter checker, templates and forms, and your saved case.</div>' +
        '<div class="fx-row"><b>Email</b>' + esc(chat.s.data.email || 'Not given (you can add it in the chat)') + '</div>' +
        '<div class="fx-acts"><button type="button" class="fx-opt go" data-opt="subok">Confirm demo subscription</button><button type="button" class="fx-opt" data-opt="back">Not now</button></div>' +
        '<p class="fx-fine">Demo only. No payment is taken and no account is created.</p>';
    } else if (m.kind === 'bcast') {
      d.className += ' fx-card2';
      d.innerHTML = '<span class="fx-ai">Demo broadcast</span><b class="fx-ct">Broadcast your enquiry to our network</b>' +
        '<div class="fx-row"><b>What is shared</b>A short AI-written summary of ' + esc((COSTS[m.topic] || COSTS.general).t) + '. Not your name.</div>' +
        '<div class="fx-row"><b>What happens next</b>Advisers in the network can reply to ' + esc(chat.s.data.email || 'your email') + '. You choose who to talk to.</div>' +
        '<div class="fx-acts"><button type="button" class="fx-opt go" data-opt="bcok">Send to the network (demo)</button><button type="button" class="fx-opt" data-opt="back">Not now</button></div>' +
        '<p class="fx-fine">Demo only. Nothing is sent. No solicitor is live in this chat.</p>';
    } else {
      d.innerHTML = (m.badge ? '<span class="fx-pri">Priority</span>' : '') + esc(m.t).replace(/\n/g, '<br>');
    }
    return d;
  }
  function render() {
    var s = chat.s, box = chat.dom.msgs; box.innerHTML = '';
    if (!s.msgs.length) {
      s.msgs.push({ r: 'b', t: 'Hi! I’m the ' + NAME + ' assistant, an AI. What’s happened, or what do you need help with?' }); save();
    }
    s.msgs.forEach(function (m) { box.appendChild(bubble(m)); });
    showSize(); chips(); box.scrollTop = box.scrollHeight;
  }
  function chips() {
    var s = chat.s, c = chat.dom.chips; c.innerHTML = '';
    var list = [];
    if (s.step) { chat.dom.ta.placeholder = s.step === 'name' ? 'Your name' : s.step === 'email' ? 'Your email address' : 'Your phone number'; chat.dom.ta.setAttribute('inputmode', s.step === 'phone' ? 'tel' : s.step === 'email' ? 'email' : 'text'); }
    else { chat.dom.ta.placeholder = 'Type your message'; chat.dom.ta.setAttribute('inputmode', 'text'); }
    if (!s.step && s.msgs.length <= 1) list = ['I’ve received a letter', 'Housing problem', 'Debt or money', 'Work problem', 'Talk to a person'];
    else if (!s.step && !s.done) list = ['Talk to a person'];
    if (s.step === 'email' && s.after === 'answer') list = ['Continue without email'];
    if (s.step === 'name' && s.after === 'answer') list = ['Continue without name'];
    list.forEach(function (t) { var b = el('button', 'fx-chip' + (t === 'Talk to a person' ? ' hl' : ''), esc(t)); b.type = 'button'; b.onclick = function () { send(t); }; c.appendChild(b); });
    chat.dom.msgs.scrollTop = chat.dom.msgs.scrollHeight;
  }
  function say(t, extra) {
    var m = { r: 'b', t: t }; if (extra) for (var k in extra) m[k] = extra[k];
    chat.s.msgs.push(m); save(); chat.dom.msgs.appendChild(bubble(m)); chat.dom.msgs.scrollTop = chat.dom.msgs.scrollHeight;
  }
  function typing(cb) {
    var d = el('div', 'fx-m b fx-typing', '<i></i><i></i><i></i>'); d.setAttribute('aria-label', 'Assistant is typing');
    chat.dom.msgs.appendChild(d); chat.dom.msgs.scrollTop = chat.dom.msgs.scrollHeight;
    chat.busy = true;
    setTimeout(function () { d.remove(); chat.busy = false; cb(); chips(); }, 800);
  }
  function askStep() {
    var s = chat.s;
    if (s.step === 'email') say('Before we get started, what’s the best email for you, in case we get cut off or you need to go? We can carry on our chat any time.');
    else if (s.step === 'name') say('Thanks. Can I take your name?');
    else if (s.step === 'phone') say('And a phone number, in case it is easier to call? (You can type "skip" if you would rather not say.)');
    chips();
  }
  function beginContact(after) { var s = chat.s; s.after = after; s.step = s.data.email ? (s.data.name ? null : 'name') : 'email'; save(); if (s.step) askStep(); else afterContact(); }
  function afterContact() {
    var s = chat.s; s.step = null; save();
    if (s.after === 'handover') { s.after = null; finish(); return; }
    s.after = null; s.answered = true; s.turns = 1; save();
    answer(s.q);
  }
  function answer(text) {
    var s = chat.s, r = null, first = (s.data.name || '').trim().split(/\s+/)[0];
    for (var i = 0; i < REPLIES.length; i++) if (REPLIES[i][1].test(text)) { r = REPLIES[i]; s.topic = r[0]; break; }
    say((first ? 'Thanks, ' + first + '. ' : 'Thanks. ') + (r ? r[2] : GENERIC) + '\n\nThis answer is from an AI and is general information, not legal advice. Is there anything you would like to add?');
    showSize(); save();
  }
  function followUp(text) {
    var s = chat.s; s.turns = (s.turns || 1) + 1; save();
    if (s.turns >= 3 && !s.journey) {
      s.journey = 'offered'; save();
      say('Thanks, that gives me enough to go on. Before you decide what to do next, here is a short summary.');
      say('', { kind: 'summary', topic: s.topic });
      say('', { kind: 'options' });
      return;
    }
    var r = null; for (var i = 0; i < REPLIES.length; i++) if (REPLIES[i][1].test(text)) { r = REPLIES[i]; s.topic = r[0]; break; }
    say((r ? r[2] : FOLLOW[(s.turns - 2) % FOLLOW.length]) + '\n\nThis is general information from an AI, not legal advice.');
  }
  function option(o) {
    if (chat.busy) return; var s = chat.s;
    var userSay = { sub: 'I’d like a monthly subscription', bc: 'Broadcast my enquiry to your network', back: 'Not now', subok: 'Confirm my demo subscription', bcok: 'Send it to the network' }[o]; if (!userSay) return;
    s.msgs.push({ r: 'u', t: userSay }); save(); chat.dom.msgs.appendChild(bubble({ r: 'u', t: userSay })); chat.dom.msgs.scrollTop = chat.dom.msgs.scrollHeight;
    typing(function () {
      if (o === 'sub') { say('Great. Here is the demo checkout. You can cancel at any time.'); say('', { kind: 'checkout' }); }
      else if (o === 'bc') { say('Here is what would be shared with our network. You stay in control.'); say('', { kind: 'bcast', topic: s.topic }); }
      else if (o === 'back') { say('No problem. You can choose when you are ready.'); say('', { kind: 'options' }); }
      else if (o === 'subok') { s.journey = 'subscribed'; save(); say('Your demo subscription is set up. Normally you would get a confirmation at ' + (s.data.email || 'your email') + ', and you could cancel any time from your account.\n\nNext steps: add the letter or documents you have, and I will help you prepare. I am an AI. No solicitor is live in this chat.'); }
      else if (o === 'bcok') { s.journey = 'broadcast'; save(); say('Your enquiry has been broadcast to our network (demo). Normally, advisers who can help would reply to ' + (s.data.email || 'your email') + ' within one working day, and you choose who to talk to.\n\nI am an AI, and no solicitor is live in this chat. You can keep chatting with me in the meantime.'); }
    });
  }
  function startHandover(priority) {
    var s = chat.s;
    if (s.done) { say('A member of the team already has your details and will reply here.'); return; }
    beginContact('handover');
  }
  function finish() {
    var s = chat.s, first = (s.data.name || '').trim().split(/\s+/)[0];
    s.step = null; s.done = true; save();
    say('Thanks, ' + first + '. A member of the team will reply here and by email. I am an AI, and no person is live in this chat right now.');
    if (!ukOpen()) say('We’re offline now; we’ll reply by email and here.');
    chips();
  }
  function digits(v) { return v.replace(/\D/g, '').length; }
  function validate(step, v) {
    v = v.trim();
    if (step === 'name') return /^[A-Za-zÀ-ɏ][A-Za-zÀ-ɏ'’. -]*$/.test(v) && v.replace(/[^A-Za-zÀ-ɏ]/g, '').length >= 2 ? '' : 'Please enter your name using letters only (at least 2 letters).';
    if (step === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'That email address does not look right. Please check it and try again.';
    if (step === 'phone') {
      if (/^skip$/i.test(v)) return '';
      return /^\+?[\d\s()\-]+$/.test(v) && digits(v) >= 10 && digits(v) <= 13 ? '' : 'Please enter a phone number with 10 to 13 digits. You may use spaces, brackets and dashes, with a + at the start.';
    }
    return '';
  }
  function send(text) {
    text = (text || '').trim(); if (!text || chat.busy) return;
    var s = chat.s, ta = chat.dom.ta;
    s.msgs.push({ r: 'u', t: text }); save(); chat.dom.msgs.appendChild(bubble({ r: 'u', t: text }));
    ta.value = ''; ta.style.height = 'auto'; chat.dom.chips.innerHTML = '';
    chat.dom.msgs.scrollTop = chat.dom.msgs.scrollHeight;
    if (s.step) {
      var skip = /^continue without (email|name)$/i.test(text) && s.after === 'answer' && (s.step === 'email' || s.step === 'name');
      var err = skip ? '' : validate(s.step, text);
      typing(function () {
        if (err) { say(err); return; }
        if (skip) { /* polite ask, not a gate: carry on */ }
        else if (s.step === 'phone' && /^skip$/i.test(text)) { s.data.phone = ''; } else s.data[s.step] = text;
        s.step = s.step === 'email' ? 'name' : (s.step === 'name' && s.after === 'handover') ? 'phone' : null; save();
        if (s.step) askStep(); else afterContact();
      });
      return;
    }
    typing(function () {
      var isHuman = HUMAN.test(text) && /talk|speak|person|human|someone|adviser|advisor|solicitor|call|team|agent/i.test(text) && text.length < 60;
      if (PRIORITY.test(text) && !s.done) {
        s.priority = true; save();
        say('I’m marking this as a priority and getting a person to you straight away. If anyone is in immediate danger, call 999.', { badge: 1 });
        startHandover(true); return;
      }
      if (isHuman) { say('Of course. I’ll bring a person in. First I need a few details.'); startHandover(); return; }
      if (s.done) { say('Thanks, I’ve added that. A member of the team will see it and reply here.'); return; }
      if (!s.answered) { s.q = text; s.topic = topicOf(text); save(); beginContact('answer'); return; }
      if (s.journey) { say('Thanks. ' + (s.journey === 'offered' ? 'Whenever you are ready, choose one of the two options above.' : 'I’ve noted that. You can keep chatting with me, and I am an AI. No solicitor is live in this chat.')); return; }
      followUp(text);
    });
  }
  function openChat(prefill) {
    if (!chat.dom.p) return;
    closeModal(true);
    chat.open = true; chat.dom.p.hidden = false; chat.dom.btn.classList.add('hide');
    document.body.classList.add('fx-chat-open');
    if (window.matchMedia('(max-width:600px)').matches) document.body.classList.add('fx-lock');
    showSize();
    chat.dom.msgs.scrollTop = chat.dom.msgs.scrollHeight;
    setTimeout(function () { chat.dom.ta.focus(); }, 30);
    if (prefill) send(prefill);
  }
  function closeChat() {
    chat.open = false; chat.dom.p.hidden = true; chat.dom.btn.classList.remove('hide');
    document.body.classList.remove('fx-chat-open'); if (!$('#fx-ov')) document.body.classList.remove('fx-lock');
    chat.dom.btn.focus();
  }

  /* ---------- pop-outs ---------- */
  function catModal(key) {
    var c = CATS[key] || CATS.more;
    var b = modal(c.t, '<p>' + esc(c.i) + '</p><p class="fx-sm">Common questions. Tap one to ask ' + esc(NAME) + ' AI:</p><div class="fx-qs">' +
      c.q.map(function (q) { return '<button type="button" class="fx-q" data-q="' + esc(q) + '">' + esc(q) + '</button>'; }).join('') +
      '</div><div class="fx-row"><button type="button" class="fx-btn" data-ask="1">Ask ' + esc(NAME) + ' AI about ' + esc(c.t.toLowerCase()) + '</button></div>');
    b.addEventListener('click', function (e) {
      var q = e.target.closest('.fx-q'), a = e.target.closest('[data-ask]');
      if (q) { closeModal(true); openChat(q.dataset.q); }
      else if (a) { closeModal(true); openChat('I need help with ' + c.t.toLowerCase()); }
    });
  }
  function infoModal(key) { var d = INFO[key]; modal(d[0], '<p>' + esc(d[1]) + '</p><p class="fx-sm">Example content for this prototype.</p><div class="fx-row"><button type="button" class="fx-btn" data-chat="1">Ask us in the chat</button></div>').addEventListener('click', function (e) { if (e.target.closest('[data-chat]')) { closeModal(true); openChat(); } }); }
  function contactModal() {
    var b = modal('Contact details', '<p><b>Chat with us now</b></p><p>A person can join the chat Mon\u2013Fri 9am\u20135pm (UK time). Outside those hours, leave your details in the chat and we will reply.</p><div class="fx-row"><button type="button" class="fx-btn" data-chat="1">Start live chat</button></div>');
    b.addEventListener('click', function (e) { if (e.target.closest('[data-chat]')) { closeModal(true); openChat(); } });
  }
  function authModal(mode) {
    var up = mode === 'up';
    var b = modal(up ? 'Create your free account' : 'Sign in',
      '<form class="fx-form" novalidate>' + (up ? '<label>Your name<input name="n" autocomplete="name" required></label>' : '') +
      '<label>Email<input name="e" type="email" autocomplete="email" required></label>' +
      '<label>Password<input name="p" type="password" autocomplete="' + (up ? 'new-password' : 'current-password') + '" minlength="8" required></label>' +
      '<p class="fx-err" role="alert" hidden></p><button class="fx-btn" type="submit">' + (up ? 'Create free account' : 'Sign in') + '</button>' +
      '<p class="fx-sm">' + (up ? 'Already have an account? <a href="#" data-sw="in">Sign in</a>' : 'New here? <a href="#" data-sw="up">Create a free account</a>') + '</p></form>');
    var f = $('form', b), er = $('.fx-err', b);
    b.addEventListener('click', function (e) { var s = e.target.closest('[data-sw]'); if (s) { e.preventDefault(); authModal(s.dataset.sw); } if (e.target.closest('[data-chat]')) { closeModal(true); openChat(); } });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = function (n) { var i = f.elements[n]; return i ? i.value.trim() : ''; }, m = '';
      if (up && v('n').replace(/[^A-Za-zÀ-ɏ]/g, '').length < 2) m = 'Please enter your name.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('e'))) m = 'Please enter a valid email address.';
      else if (v('p').length < 8) m = 'Your password needs at least 8 characters.';
      if (m) { er.textContent = m; er.hidden = false; return; }
      $('.fx-mb', b).innerHTML = '<p><b>This is a prototype, so accounts are not switched on yet.</b> Nothing was saved. You can get help now with a free chat.</p><div class="fx-row"><button type="button" class="fx-btn" data-chat="1">Start live chat</button></div>';
    });
  }
  function searchModal() {
    var b = modal('Search ' + NAME, '<form class="fx-form" role="search"><label>What are you looking for?<input type="search" autocomplete="off" placeholder="e.g. eviction, refund, debt letter"></label></form><div class="fx-qs fx-res" aria-live="polite"></div>');
    var i = $('input', b), r = $('.fx-res', b);
    $('form', b).addEventListener('submit', function (e) { e.preventDefault(); });
    function draw() {
      var q = i.value.trim().toLowerCase(), h = '';
      if (q.length < 2) { r.innerHTML = '<p class="fx-sm">Type at least two letters. Try “deposit”, “debt” or “grievance”.</p>'; return; }
      Object.keys(CATS).forEach(function (k) { var c = CATS[k]; if ((c.t + ' ' + c.i + ' ' + c.q.join(' ')).toLowerCase().indexOf(q) > -1) h += '<button type="button" class="fx-q" data-k="' + k + '"><b>' + esc(c.t) + '</b> · advice area</button>'; });
      TEMPLATES.forEach(function (t, n) { if ((t[0] + ' ' + t[1] + ' ' + t[2]).toLowerCase().indexOf(q) > -1) h += '<button type="button" class="fx-q" data-t="' + n + '"><b>' + esc(t[0]) + '</b> · template</button>'; });
      r.innerHTML = h || '<p class="fx-sm">Nothing found. Ask the chat instead and a person can help.</p><button type="button" class="fx-btn sm" data-chat="1">Ask in the chat</button>';
    }
    i.addEventListener('input', draw); draw();
    r.addEventListener('click', function (e) {
      var a = e.target.closest('[data-k]'), t = e.target.closest('[data-t]');
      if (a) catModal(a.dataset.k); else if (t) tplModal(TEMPLATES[+t.dataset.t]); else if (e.target.closest('[data-chat]')) { closeModal(true); openChat(i.value); }
    });
  }
  function tplModal(t) {
    var b = modal(t[0], '<p>' + esc(t[1]) + '.</p><div class="fx-meta"><span>' + esc(t[2]) + '</span><span>About ' + t[4] + ' minutes</span></div>' +
      '<p class="fx-sm">What is included</p><ul class="fx-ul"><li>A plain-English letter or form, written by our experts</li><li>Pre-filled from your answers, ready to check and send</li><li>Notes on what to attach and where to send it</li></ul>' +
      '<p class="fx-sm">Example opening</p><blockquote class="fx-bq">Dear Sir or Madam, I am writing about: ' + esc(t[0].toLowerCase()) + '. Please reply within 14 days…</blockquote>' +
      '<div class="fx-row"><button type="button" class="fx-btn" data-ask="1">Ask ' + esc(NAME) + ' AI to fill this in</button></div>');
    b.addEventListener('click', function (e) { if (e.target.closest('[data-ask]')) { closeModal(true); openChat('I’d like help with: ' + t[0]); } });
  }

  /* ---------- paginated templates ---------- */
  function buildTemplates() {
    var cfg = C.templates; if (!cfg) return;
    var old = $(cfg.list); if (!old) return;
    var host = el('div', 'fx-tpl'); host.id = 'fx-tpl';
    var TS = TPL_STYLE[cfg.style]; if (cfg.style === '1') host.classList.add('fx-pad1');
    var state = { cat: 'All', page: 1, per: TS ? TS.per : 6 };
    host.innerHTML = '<div class="fx-tabs" role="tablist" aria-label="Template categories"></div><div class="fx-tlist"></div><div class="fx-pg"><p class="fx-show" aria-live="polite"></p><nav aria-label="Template pages"></nav></div>';
    old.parentNode.insertBefore(host, old);
    (cfg.remove || []).concat([cfg.list]).forEach(function (s) { $$(s).forEach(function (n) { n.remove(); }); });
    var list0 = $('.fx-tlist', host);
    if (TS) { var nl = document.createElement(TS.tag); nl.className = 'fx-tlist ' + TS.cls; list0.parentNode.replaceChild(nl, list0); }
    var tabs = $('.fx-tabs', host), list = $('.fx-tlist', host), show = $('.fx-show', host), nav = $('nav', host);
    function filtered() { return TEMPLATES.filter(function (t) { return state.cat === 'All' || t[2] === state.cat || (state.cat === 'Letters' && t[2] === 'Letters'); }); }
    function draw() {
      var f = filtered(), pages = Math.max(1, Math.ceil(f.length / state.per));
      if (state.page > pages) state.page = pages;
      var a = (state.page - 1) * state.per, b = Math.min(f.length, a + state.per);
      tabs.innerHTML = TPL_CATS.map(function (c) { return '<button type="button" role="tab" aria-selected="' + (c === state.cat) + '" class="' + (c === state.cat ? 'on' : '') + '" data-c="' + esc(c) + '">' + esc(c) + '</button>'; }).join('');
      list.innerHTML = TS ? f.slice(a, b).map(function (t) { return TS.item(t, TEMPLATES.indexOf(t)); }).join('') : f.slice(a, b).map(function (t) {
        return '<button type="button" class="fx-row-t" data-i="' + TEMPLATES.indexOf(t) + '"><span class="fx-ti" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 13h6M9 17h6"/></svg></span><span class="fx-tt"><b>' + esc(t[0]) + '</b><small>' + esc(t[1]) + '</small></span><span class="fx-tc">' + esc(t[2]) + '</span><span class="fx-tu">About ' + t[4] + ' min</span><span class="fx-go" aria-hidden="true">View</span></button>';
      }).join('');
      show.textContent = 'Showing ' + (f.length ? a + 1 : 0) + '–' + b + ' of ' + f.length;
      var h = '<button type="button" data-p="' + (state.page - 1) + '"' + (state.page === 1 ? ' disabled' : '') + ' aria-label="Previous page">Prev</button>';
      for (var i = 1; i <= pages; i++) h += '<button type="button" data-p="' + i + '"' + (i === state.page ? ' class="on" aria-current="page"' : '') + ' aria-label="Page ' + i + '">' + i + '</button>';
      h += '<button type="button" data-p="' + (state.page + 1) + '"' + (state.page === pages ? ' disabled' : '') + ' aria-label="Next page">Next</button>';
      nav.innerHTML = pages > 1 ? h : '';
    }
    tabs.addEventListener('click', function (e) { var b = e.target.closest('[data-c]'); if (b) { state.cat = b.dataset.c; state.page = 1; draw(); } });
    nav.addEventListener('click', function (e) { var b = e.target.closest('[data-p]'); if (b && !b.disabled) { state.page = +b.dataset.p; draw(); } });
    list.addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (b) { e.preventDefault(); e.stopPropagation(); tplModal(TEMPLATES[+b.dataset.i]); } });
    list.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { var b = e.target.closest('[data-i]'); if (b && b.tagName !== 'A') { e.preventDefault(); tplModal(TEMPLATES[+b.dataset.i]); } } });
    draw();
  }

  /* ---------- nav: dropdowns and mobile account links ---------- */
  function buildNav() {
    var menu = $('#menu'); if (!menu) return;
    $$('li', menu).forEach(function (li) {
      var a = $('a', li); if (!a) return;
      var tx = a.textContent.trim().toLowerCase();
      var dd = null;
      if (/^get advice/.test(tx) && !$('.dd', li)) {
        dd = '<div class="fx-dd">' + CATKEYS.map(function (k) { return '<a href="#" data-cat="' + k[0] + '">' + esc(CATS[k[0]].t) + '<small>' + esc(CATS[k[0]].i.split(',').slice(0, 2).join(',').replace(/\.$/, '')) + '</small></a>'; }).join('') + '</div>';
      } else if (/^resources/.test(tx) && !$('.dd', li)) {
        dd = '<div class="fx-dd"><a href="#" data-go="#faq">FAQs<small>Quick answers</small></a><a href="#" data-go="#templates">Templates &amp; Forms<small>Letters and forms</small></a><a href="#" data-chatopen="1">Help centre<small>Ask us in the chat</small></a><a href="#" data-contact="1">Contact details<small>Chat and opening hours</small></a></div>';
      }
      if (dd) { li.insertAdjacentHTML('beforeend', dd); li.classList.add('fx-has'); }
      if (li.classList.contains('fx-has') || $('.dd', li)) {
        a.setAttribute('aria-haspopup', 'true'); a.setAttribute('aria-expanded', 'false');
        a.addEventListener('click', function (e) {
          if (window.matchMedia('(min-width:1px)').matches) {
            var open = !li.classList.contains('fx-open'); $$('li.fx-open', menu).forEach(function (x) { x.classList.remove('fx-open'); $('a', x).setAttribute('aria-expanded', 'false'); });
            if (open) { li.classList.add('fx-open'); a.setAttribute('aria-expanded', 'true'); }
            e.preventDefault(); e.stopPropagation();
          }
        }, true);
      }
    });
    if (!$('.fx-mob', menu)) menu.insertAdjacentHTML('beforeend', '<li class="fx-mob"><a href="#" class="fx-mob-a" data-auth="in">Sign In</a><a href="#" class="fx-mob-a p" data-auth="up">Create Free Account</a></li>');
    document.addEventListener('click', function (e) { if (!e.target.closest('#menu')) $$('li.fx-open', menu).forEach(function (x) { x.classList.remove('fx-open'); }); });
    $$('a', menu).forEach(function () { });
  }

  /* ---------- link handling ---------- */
  function heroTextarea() { return $(C.ask || '#q') || $('#ask textarea') || $('textarea'); }
  function showHint(msg) {
    var ta = heroTextarea(); if (!ta) return;
    var host = ta.closest('.field,.askbox,.ask,.wiz,.panebox') || ta.parentNode;
    var h = $('.fx-hint', host) || host.appendChild(el('p', 'fx-hint'));
    h.setAttribute('role', 'alert'); h.textContent = msg; h.hidden = false;
    clearTimeout(showHint.t); showHint.t = setTimeout(function () { h.hidden = true; }, 6000);
  }
  function cta() {
    var ta = heroTextarea(); if (!ta) { openChat(); return; }
    var v = ta.value.trim();
    if (v) { openChat(v); ta.value = ''; ta.dispatchEvent(new Event('input')); return; }
    openChat();
  }
  function catKeyFrom(t) { for (var i = 0; i < CATKEYS.length; i++) if (CATKEYS[i][1].test(t)) return CATKEYS[i][0]; return null; }
  function downloadModal() {
    var b = modal('Sign in to download your plan', '<p>Your plan is saved in your free Free Lawyer account. Sign in or create an account to download it as a PDF.</p><div class="fx-row"><button type="button" class="fx-btn" data-a="in">Sign in</button><button type="button" class="fx-btn alt" data-a="up">Create free account</button></div><p class="fx-sm">Prototype: accounts are not live yet.</p>');
    b.addEventListener('click', function (e) { var x = e.target.closest('[data-a]'); if (x) { closeModal(true); authModal(x.dataset.a); } });
  }
  function handleAnchor(a, e) {
    var text = (a.getAttribute('aria-label') || a.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
    var href = a.getAttribute('href');
    var raw = href === '' || href === '#';
    if (a.hasAttribute('data-real')) return false;
    if (a.hasAttribute('data-fx-skip')) { e.preventDefault(); return true; }
    if (a.dataset.auth) { e.preventDefault(); authModal(a.dataset.auth); return true; }
    if (a.dataset.cat) { e.preventDefault(); $$('li.fx-open').forEach(function (x) { x.classList.remove('fx-open'); }); catModal(a.dataset.cat); return true; }
    if (a.dataset.go) { e.preventDefault(); $$('li.fx-open').forEach(function (x) { x.classList.remove('fx-open'); }); var m = $('#menu'); if (m) m.classList.remove('open'); scrollToEl($(a.dataset.go) || (a.dataset.go === '#templates' && ($('#paperwork') || $('#fx-tpl')))); return true; }
    if (a.dataset.chatopen) { e.preventDefault(); $$('li.fx-open').forEach(function (x) { x.classList.remove('fx-open'); }); openChat(); return true; }
    if (a.dataset.contact) { e.preventDefault(); contactModal(); return true; }
    if (/get my legal advice|^find help/.test(text)) { e.preventDefault(); cta(); return true; }
    if (/^sign in/.test(text)) { e.preventDefault(); authModal('in'); return true; }
    if (/create (a )?free account|^create account|^join free/.test(text)) { e.preventDefault(); authModal('up'); return true; }
    if (/talk to our team|start a chat|chat with (us|a person)|talk to a person/.test(text)) { e.preventDefault(); openChat(); return true; }
    if (/^ask free lawyer/.test(text)) { e.preventDefault(); $$('li.fx-open').forEach(function (x) { x.classList.remove('fx-open'); }); openChat(); return true; }
    if (/^your cases$/.test(text)) { e.preventDefault(); $$('li.fx-open').forEach(function (x) { x.classList.remove('fx-open'); }); authModal('in'); return true; }
    if (/download plan|^download$|^download\b/.test(text)) { e.preventDefault(); downloadModal(); return true; }
    if (!raw && !a.closest('.fx-dd')) return false;
    e.preventDefault();
    var m2 = $('#menu'); if (m2 && a.closest('#menu')) m2.classList.remove('open');
    if (a.closest('.logo') || a.classList.contains('logo')) { window.scrollTo({ top: 0, behavior: 'smooth' }); return true; }
    if (/contact details/.test(text)) { contactModal(); return true; }
    if (/^contact$|help centre|^help$|support/.test(text)) { openChat(); return true; }
    var k = catKeyFrom(text); if (k && !/templates|your cases|businesses/.test(text)) { catModal(k); return true; }
    if (/templates|forms/.test(text)) { scrollToEl($('#templates') || $('#fx-tpl')); return true; }
    if (/for business/.test(text)) { scrollToEl($('#business') || $('#biz')); return true; }
    if (/tiktok|instagram|youtube|linkedin|facebook|twitter|^x$/.test(text) || a.closest('.socs,.social,.socials')) { infoModal('social'); return true; }
    for (var key in INFO) if (key !== 'social' && text.indexOf(key) === 0) { infoModal(key); return true; }
    var cl = a.cloneNode(true); $$('small,p,svg,i,.rn,.n,.bar,em', cl).forEach(function (x) { x.remove(); });
    var hd = $('h3,h4,b,strong', cl); var lab = (hd ? hd.textContent : cl.textContent).replace(/\s+/g, ' ').trim() || text;
    lab = lab.replace(/^[ivx]+\.\s*/i, '').replace(/^\d+\s*/, '');
    openChat('I have a question about: ' + (lab || 'Free Lawyer'));
    return true;
  }
  function wireLinks() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a'); if (a) { handleAnchor(a, e); return; }
      var b = e.target.closest('button'); if (!b) return;
      if (/^(get my legal advice|find help)/i.test(b.textContent.trim()) && !b.closest('.lh-ask')) { e.preventDefault(); cta(); }
      else if (b.getAttribute('aria-label') === 'Search') { e.preventDefault(); searchModal(); }
      else if (b.getAttribute('aria-label') === 'Notifications') { e.preventDefault(); toast('No new notifications.'); }
    });
    /* keep the chat launcher from sitting on top of a main call to action */
    var ctas = [], tick = false;
    function dim() {
      tick = false; var l = chat.dom.btn; if (!l || chat.open) return;
      var r = l.getBoundingClientRect(), hit = false;
      for (var i = 0; i < ctas.length && !hit; i++) {
        var c = ctas[i].getBoundingClientRect();
        if (c.width && c.bottom > r.top - 6 && c.top < r.bottom + 6 && c.right > r.left - 6 && c.left < r.right + 6) hit = true;
      }
      l.classList.toggle('dim', hit);
    }
    ctas = $$('a,button').filter(function (x) { return /^(get my legal advice|find help|start my case|decode my letter|create free account|upload a letter|take a photo|speak)/i.test(x.textContent.replace(/\s+/g, ' ').trim()); });
    ['scroll', 'resize'].forEach(function (ev) { window.addEventListener(ev, function () { if (!tick) { tick = true; requestAnimationFrame(dim); } }, { passive: true }); });
    setTimeout(dim, 600);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if ($('#fx-ov')) { closeModal(); }
        else if (chat.open) { closeChat(); }
        else { $$('li.fx-open').forEach(function (x) { x.classList.remove('fx-open'); }); }
      }
    });
    $$('a:not([href])').forEach(function (a) {
      a.setAttribute('role', 'button'); a.setAttribute('tabindex', '0');
      a.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); a.click(); } });
    });
    /* accessible names for icon-only links */
    var names = ['TikTok', 'Instagram', 'YouTube', 'LinkedIn', 'Facebook', 'X'];
    var si = 0;
    $$('a').forEach(function (a) {
      if (a.textContent.trim() || a.getAttribute('aria-label')) return;
      var soc = a.closest('.socs,.social,.socials,.soc');
      if (soc) { var sibs = $$('a', soc); var idx = sibs.indexOf(a); a.setAttribute('aria-label', names[idx] || 'Social profile'); }
      else a.setAttribute('aria-label', a.title || 'Link');
    });
  }

  /* ---------- hero extras: upload / photo buttons, footer newsletter ---------- */
  function wireExtras() {
    $$('button,a').forEach(function (b) {
      var t = b.textContent.replace(/\s+/g, ' ').trim().toLowerCase();
      if (t === 'upload a letter' || t === 'take a photo') {
        var cam = t === 'take a photo';
        b.addEventListener('click', function (e) {
          e.preventDefault();
          var i = el('input'); i.type = 'file'; i.accept = cam ? 'image/*' : 'image/*,.pdf'; if (cam) i.setAttribute('capture', 'environment');
          i.onchange = function () {
            if (!i.files[0]) return;
            var ta = heroTextarea(); if (ta && !ta.value.trim()) ta.value = '';
            toast('Attached: ' + i.files[0].name + ' (prototype: nothing is uploaded)');
          };
          i.click();
        });
      }
    });
    $$('form.news').forEach(function (f) {
      f.setAttribute('onsubmit', ''); f.noValidate = true;
      var msg = el('p', 'fx-nmsg', ''); msg.setAttribute('role', 'status'); msg.setAttribute('aria-live', 'polite'); f.appendChild(msg);
      var inp = $('input', f), btn = $('button', f);
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var v = (inp.value || '').trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { msg.textContent = 'Please enter a valid email address.'; msg.className = 'fx-nmsg err'; inp.setAttribute('aria-invalid', 'true'); inp.focus(); return; }
        inp.setAttribute('aria-invalid', 'false'); msg.textContent = 'Thanks, you are subscribed. (Prototype: nothing is stored.)'; msg.className = 'fx-nmsg ok'; inp.value = ''; if (btn) btn.blur();
      });
    });
    /* footer: Contact details link */
    var cols = $$('footer h5');
    var target = cols.filter(function (h) { return /^(help|company)/i.test(h.textContent.trim()); }).pop();
    if (target && target.nextElementSibling && target.nextElementSibling.tagName === 'UL') {
      target.nextElementSibling.insertAdjacentHTML('beforeend', '<li><a href="#">Contact details</a></li>');
    }
  }

  /* ---------- go ---------- */
  function init() {
    buildChat(); buildNav(); buildTemplates(); wireExtras(); wireLinks();
    window.FXApi = { openChat: openChat, toast: toast, modal: modal, closeModal: closeModal, catModal: catModal, authModal: authModal, contactModal: contactModal, tplModal: tplModal, templates: TEMPLATES };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
