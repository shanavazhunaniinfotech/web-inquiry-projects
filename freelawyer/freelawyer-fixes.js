/* shared behaviour: live chat (G1), link handling, pop-outs, paginated templates.
   Themed per design through window.FX and CSS variables (see freelawyer-fixes.css). */
(function () {
  'use strict';
  var C = window.FX || {};
  var NAME = C.name || 'Free Lawyer';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var LOGO_MARK = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -10 640 580" aria-hidden="true"><defs><mask id="flk" maskUnits="userSpaceOnUse" x="-40" y="-40" width="720" height="660"><rect x="-40" y="-40" width="720" height="660" fill="#fff"/><rect x="191" y="134" width="435" height="385" rx="126" fill="#000"/></mask></defs><g mask="url(#flk)" fill="#FF3FA4" stroke="#FF3FA4" stroke-linejoin="round"><rect x="42" y="46" width="363" height="319" rx="88" fill="none" stroke-width="40"/><path d="M64 360H142L50 428Z" stroke-width="22"/></g><g fill="#00A3FF" stroke="#00A3FF" stroke-linejoin="round"><rect x="225" y="168" width="367" height="317" rx="92" fill="none" stroke-width="40"/><path d="M492 480H568L580 540Z" stroke-width="22"/></g><path d="M409 395c-8-5-62-38-62-80 0-22 17-38 38-38 11 0 20 5 24 12 4-7 13-12 24-12 21 0 38 16 38 38 0 42-54 75-62 80z" transform="translate(408 328) scale(1.32) translate(-409 -336)" fill="#101C3A"/></svg>';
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
  function fn() { var n = ((chat.s && chat.s.data && chat.s.data.name) || '').trim().split(/\s+/)[0]; return n ? n.charAt(0).toUpperCase() + n.slice(1) : ''; }
  var NOTICE = 'Thanks. Your answer will appear in the live chat. It is opening now and will ask for your name, email and phone first.';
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
  function load() { try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.msgs) { s.view = s.view || 'chat'; return s; } } catch (e) { } return { msgs: [], step: null, data: {}, done: false, priority: false, turns: 0, answered: false, big: false, topic: 'general', after: null, q: '' }; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(chat.s)); } catch (e) { } }
  function buildChat() {
    chat.s = load();
    $$('a.fab, .fab').forEach(function (f) { f.remove(); });
    var btn = el('button', 'fx-launch', ICON_CHAT + '<i class="fx-dot" aria-hidden="true"></i>');
    btn.type = 'button'; btn.setAttribute('aria-label', 'Open chat'); btn.id = 'fx-launch';
    var p = el('div', 'fx-panel');
    p.id = 'fx-panel'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', NAME + ' chat'); p.hidden = true;
    p.innerHTML =
      '<div class="fx-hd"><div class="fx-av">' + LOGO_MARK + '</div><div class="fx-ht"><b>' + esc(NAME) + ' Assistant</b><small><i></i>AI assistant · a person can join</small></div>' +
      '<button type="button" class="fx-hb fx-asb" data-a="assess" aria-label="Open your legal assessment" title="Open your legal assessment" hidden>' + I('<path d="M7 3h8l4 4v14H7zM10 12h6M10 16h6"/>') + '</button>' +
      '<button type="button" class="fx-hb fx-size" data-a="size" aria-label="Make chat bigger" title="Make chat bigger" hidden>' + ICON_BIG + '</button>' +
      '<button type="button" class="fx-hb" data-a="min" aria-label="Minimise chat">' + ICON_MIN + '</button><button type="button" class="fx-hb" data-a="close" aria-label="Close chat">' + ICON_X + '</button></div>' +
      '<div class="fx-tag" hidden></div><div class="fx-msgs" role="log" aria-live="polite"></div><div class="fx-chips"></div><p class="fx-err" role="alert" hidden></p>' +
      '<form class="fx-in" autocomplete="off"><button type="button" class="fx-clip" data-a="clip" aria-label="Attach a document (prototype: nothing is uploaded)">' + I_CLIP + '</button><input type="file" class="fx-file" hidden><textarea rows="1" aria-label="Type your message" placeholder="Type your message"></textarea><button type="submit" class="fx-send" aria-label="Send message"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form><div class="fx-assess" hidden></div>';
    document.body.appendChild(btn); document.body.appendChild(p);
    chat.dom = { btn: btn, p: p, msgs: $('.fx-msgs', p), chips: $('.fx-chips', p), ta: $('textarea', p), err: $('.fx-err', p), form: $('form', p), size: $('.fx-size', p), asb: $('.fx-asb', p), tag: $('.fx-tag', p), assess: $('.fx-assess', p) };
    btn.addEventListener('click', function () { openChat(); });
    p.addEventListener('click', function (e) {
      if (e.target.closest('.fx-assess')) { assessClick(e); return; }
      var o = e.target.closest('[data-opt]'); if (o) { option(o.getAttribute('data-opt')); return; }
      var b = e.target.closest('[data-a]'); if (!b) return;
      var act = b.getAttribute('data-a');
      if (act === 'size') { if (chat.s.assessed && chat.s.view === 'assess') setView('chat'); else setBig(!chat.s.big); return; }
      if (act === 'assess') { setView('assess'); return; }
      if (act === 'details') { enterDetails(); return; }
      if (act === 'untag') { chat.s.tag = ''; save(); renderTag(); return; }
      if (act === 'clip') { $('.fx-file', chat.dom.form).click(); return; }
      closeChat();
    });
    p.addEventListener('change', function (e) { if (e.target.classList.contains('fx-file')) { attachFile(e.target.files && e.target.files[0]); e.target.value = ''; } });
    p.addEventListener('submit', function (e) { var f = e.target.closest('.fx-ass-in'); if (f) { e.preventDefault(); var i = $('input[type=text]', f); var v = i.value; i.value = ''; assessSend(v); } });
    p.addEventListener('input', function (e) { if (e.target.id === 'fx-lvl') { var v = +e.target.value, t = $('#fx-lvt', p); if (t) t.textContent = SUPPORT[v < 34 ? 0 : v < 67 ? 1 : 2]; } });
    chat.dom.form.addEventListener('submit', function (e) { e.preventDefault(); send(chat.dom.ta.value); });
    chat.dom.ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(chat.dom.ta.value); } });
    chat.dom.ta.addEventListener('input', function () { if (chat.dom.err && !chat.dom.err.hidden) showErr(''); this.style.height = 'auto'; this.style.height = Math.min(110, this.scrollHeight) + 'px'; });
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
    var s = chat.s, as = !!(s.assessed && s.view === 'assess'), p = chat.dom.p;
    chat.dom.size.hidden = !s.answered; chat.dom.asb.hidden = !(s.assessed && !as);
    p.classList.toggle('fx-big', !!(s.answered && s.big && !as)); p.classList.toggle('fx-as', as);
    var small = as || s.big, lab = small ? 'Make chat smaller' : 'Make chat bigger';
    chat.dom.size.innerHTML = small ? ICON_SMALL : ICON_BIG; chat.dom.size.setAttribute('aria-label', lab); chat.dom.size.title = lab;
    renderTag();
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
    } else if (m.kind === 'needdetails') {
      d.className += ' fx-card2';
      d.innerHTML = '<b class="fx-ct">Your full assessment is waiting</b><p>To see your full assessment we need your name and email. A phone number is optional.</p><button type="button" class="fx-opt go" data-a="details">Enter my details</button>';
    } else if (m.kind === 'assessready') {
      d.className += ' fx-card2';
      d.innerHTML = '<b class="fx-ct">Your legal assessment is ready' + (fn() ? ', ' + esc(fn()) : '') + '</b><p>A summary of your situation, the key issues, the best and worst cases and your next steps.</p><button type="button" class="fx-opt go" data-a="assess">Open your legal assessment</button>';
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
      s.msgs.push({ r: 'b', t: 'Hi' + (fn() ? ' ' + fn() : '') + '! I’m the ' + NAME + ' assistant, an AI. What’s happened, or what do you need help with?' }); save();
    }
    s.msgs.forEach(function (m) { box.appendChild(bubble(m)); });
    showSize(); chips(); box.scrollTop = box.scrollHeight; if (s.assessed && s.view === 'assess') applyView();
  }
  function chips() {
    var s = chat.s, c = chat.dom.chips; c.innerHTML = '';
    var list = [];
    if (s.step) { chat.dom.ta.placeholder = s.step === 'name' ? 'Your name' : s.step === 'email' ? 'Your email address' : s.step === 'cat' ? 'The category you need' : 'Your phone number'; chat.dom.ta.setAttribute('inputmode', s.step === 'phone' ? 'tel' : s.step === 'email' ? 'email' : 'text'); }
    else { chat.dom.ta.placeholder = 'Type your message'; chat.dom.ta.setAttribute('inputmode', 'text'); }
    if (!s.step && s.msgs.length <= 1 && !s.tag) list = ['I’ve received a letter', 'Housing problem', 'Debt or money', 'Work problem', 'Talk to a person'];
    else if (!s.step && !s.done) list = ['Talk to a person'];
    if (s.step === 'phone') list = ['Skip'];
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
    var s = chat.s, af = s.after, first = (s.data.name || '').trim().split(/\s+/)[0];
    if (s.step === 'cat') say('What category do you need? A few words is fine.');
    else if (s.step === 'name') say(af === 'answer' ? 'Thanks. Your full legal assessment will appear right here in the live chat. First I need a few details. What is your name? (required)' : af === 'details' ? 'What is your name? We need it to show your full assessment. (required)' : af === 'request' ? 'Can I take your name, so we know who to tell?' : 'Of course. First, can I take your name?');
    else if (s.step === 'email') say(af === 'request' ? 'What is the best email address to notify you on?' : (first ? 'Thanks, ' + first + '. ' : 'Thanks. ') + 'What’s the best email for you? (required) We will send your assessment there too, in case we get cut off.');
    else if (s.step === 'phone') say(af === 'request' ? 'And a phone number? This is optional, so you can skip it.' : 'And a phone number, in case it is easier to call? This is optional: tap Skip and you will still get your full assessment.');
    chips();
  }
  function missingKey(k) { var s = chat.s, d = s.data; return k === 'cat' ? !s.q : k === 'phone' ? d.phone == null : !d[k]; }
  function nextAfter(cur) {
    var ord = chat.s.after === 'request' ? ['cat', 'name', 'email', 'phone'] : ['name', 'email', 'phone'];
    for (var i = ord.indexOf(cur) + 1; i < ord.length; i++) if (missingKey(ord[i])) return ord[i];
    return null;
  }
  function nextStep() { return nextAfter(''); }
  function beginContact(after) { var s = chat.s; s.after = after; s.step = nextStep(); save(); if (s.step) askStep(); else afterContact(); }
  function hasAll() { var d = chat.s.data; return !!(d.email && d.name); }
  function needDetails() { say('', { kind: 'needdetails' }); }
  function enterDetails() {
    var s = chat.s; if (chat.busy) return; s.after = 'details'; s.step = nextStep(); save();
    if (s.step) askStep(); else detailsDone();
  }
  function detailsDone() {
    var s = chat.s, first = (s.data.name || '').trim().split(/\s+/)[0]; s.step = null; s.after = null; save();
    if (hasAll()) { say('Thanks' + (first ? ', ' + first : '') + '. Here is your full legal assessment.'); openAssessment(); showSize(); save(); } else { needDetails(); }
    chips();
  }
  function afterContact() {
    var s = chat.s; s.step = null; save();
    if (s.after === 'request') { finishRequest(); return; }
    if (s.after === 'handover') { s.after = null; finish(); return; }
    if (s.after === 'details') { detailsDone(); return; }
    s.after = null; s.answered = true; s.turns = 1; save();
    answer(s.q);
  }
  function answer(text) {
    var s = chat.s, r = null, first = (s.data.name || '').trim().split(/\s+/)[0];
    for (var i = 0; i < REPLIES.length; i++) if (REPLIES[i][1].test(text)) { r = REPLIES[i]; s.topic = r[0]; break; }
    if (!r && s.tagTopic) { for (var j = 0; j < REPLIES.length; j++) if (REPLIES[j][0] === s.tagTopic) { r = REPLIES[j]; s.topic = r[0]; } }
    say((first ? 'Thanks, ' + first + '. ' : 'Thanks. ') + (r ? r[2] : GENERIC) + '\n\nThis answer is from an AI and is general information, not legal advice. ');
    if (hasAll()) { say('Your full legal assessment is ready.'); openAssessment(); } else needDetails();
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
    say('Thanks' + (fn() ? ', ' + fn() : '') + '. ' + (r ? r[2] : FOLLOW[(s.turns - 2) % FOLLOW.length]) + '\n\nThis is general information from an AI, not legal advice.');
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
    if (step === 'cat') return v.length >= 3 ? '' : 'Please tell us the category in a few words.';
    if ((step === 'name' || step === 'email') && (v === '' || /^(skip|continue without .*|no|none|n\/a)$/i.test(v))) return step === 'name' ? 'Your name is required to show your assessment.' : 'Your email is required to show your assessment.';
    if (step === 'name') return /^[A-Za-zÀ-ɏ][A-Za-zÀ-ɏ'’. -]*$/.test(v) && v.replace(/[^A-Za-zÀ-ɏ]/g, '').length >= 2 ? '' : 'Please enter your name using letters only (at least 2 letters).';
    if (step === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'That email address does not look right. Please check it and try again.';
    if (step === 'phone') {
      if (/^skip$/i.test(v)) return '';
      return /^\+?[\d\s()\-]+$/.test(v) && digits(v) >= 10 && digits(v) <= 13 ? '' : 'Please enter a phone number with 10 to 13 digits. You may use spaces, brackets and dashes, with a + at the start.';
    }
    return '';
  }
  function showErr(m) { var e = chat.dom.err; if (!e) return; e.textContent = m || ''; e.hidden = !m; chat.dom.ta.setAttribute('aria-invalid', m ? 'true' : 'false'); if (m) chat.dom.ta.focus(); }
  function send(text) {
    text = (text || '').trim(); var s0 = chat.s;
    if (chat.busy) return;
    if (s0.step) {
      var e0 = validate(s0.step, text);
      if (!text && s0.step !== 'phone') e0 = e0 || 'Please fill this in to continue.';
      if (!text) { showErr(s0.step === 'phone' ? 'Type a phone number, or tap Skip.' : (e0 || 'Please fill this in to continue.')); return; }
      if (e0) { showErr(e0); return; }
    }
    showErr('');
    if (!text) return;
    var s = chat.s, ta = chat.dom.ta;
    s.msgs.push({ r: 'u', t: text }); save(); chat.dom.msgs.appendChild(bubble({ r: 'u', t: text }));
    ta.value = ''; ta.style.height = 'auto'; chat.dom.chips.innerHTML = '';
    chat.dom.msgs.scrollTop = chat.dom.msgs.scrollHeight;
    if (s.step) {
      typing(function () {
        if (s.step === 'phone' && /^skip$/i.test(text)) { s.data.phone = ''; } else if (s.step === 'cat') { s.q = text; } else s.data[s.step] = text;
        s.step = nextAfter(s.step);
        save();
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
      if (!s.answered) { s.q = text; s.topic = topicOf(text); if (s.topic === 'general' && s.tagTopic) s.topic = s.tagTopic; save(); beginContact('answer'); return; }
      if (s.journey && s.journey !== 'assess') { say('Thanks. ' + (s.journey === 'offered' ? 'Whenever you are ready, choose one of the two options above.' : 'I’ve noted that. You can keep chatting with me, and I am an AI. No solicitor is live in this chat.')); return; }
      followUp(text);
    });
  }
  function openChat(prefill) {
    if (!chat.dom.p) return;
    closeModal(true);
    if (prefill && (chat.s.answered || chat.s.assessed || chat.s.step || chat.s.done)) { resetCase(); save(); render(); }
    chat.open = true; chat.dom.p.hidden = false; chat.dom.btn.classList.add('hide');
    document.body.classList.add('fx-chat-open');
    if (window.matchMedia('(max-width:600px)').matches) document.body.classList.add('fx-lock');
    applyView();
    chat.dom.msgs.scrollTop = chat.dom.msgs.scrollHeight;
    setTimeout(function () { if (!(chat.s.assessed && chat.s.view === 'assess')) chat.dom.ta.focus(); }, 30);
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
    var b = modal(mode === 'up' ? 'Create your free account' : 'Sign in', '<div id="fx-auth"></div>');
    authFlow($('#fx-auth', b), mode, { close: function () { closeModal(true); }, onMode: function (st) { var h = $('h3', b); if (h) h.textContent = st.step === 'done' ? 'All done' : (st.step === 'start' || st.step === 'login') ? (st.mode === 'up' ? 'Create your free account' : 'Sign in') : 'Your account'; } });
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
    clearTimeout(showHint.t); showHint.t = setTimeout(function () { h.hidden = true; }, 12000);
  }
  var TAGNAMES = { 'employment': 'Employment', 'housing & tenancy': 'Housing & tenancy', 'family & relationships': 'Family & relationships', 'money & debt': 'Money & debt', 'consumer rights': 'Consumer rights', 'criminal matters': 'Criminal matters', 'letters & official notices': 'Letters & official notices' };
  function tagBox(name, quiet) {
    var ta = $('#q'); if (!ta) return;
    var box = ta.closest('.ask'), fld = $('.field', box); name = TAGNAMES[name.toLowerCase()] || name;
    var row = $('.fx-tagrow', box), note = $('.fx-tagnote', box), tabs = $$('#tabs button', box), act = $('#tabs button.on', box);
    if (!row) { row = el('div', 'fx-tagrow'); note = el('p', 'fx-tagnote'); fld.parentNode.insertBefore(row, fld); fld.parentNode.insertBefore(note, fld); }
    row.innerHTML = '<span class="fx-taglab">Category</span><span class="fx-tagchip"><i>' + I('<path d="M3 12V4h8l9 9-8 8z"/><circle cx="7.500" cy="8.500" r="1"/>') + '</i><b>' + esc(name) + '</b><button type="button" aria-label="Remove the ' + esc(name) + ' tag">×</button></span>';
    note.textContent = 'You picked ' + name + '. Type what’s going on below, then press Find help. Your answer will arrive in the live chat.';
    box.setAttribute('data-tag', name); box.setAttribute('data-p0', box.getAttribute('data-p0') || ta.placeholder);
    var hit = false; tabs.forEach(function (t) { var on = name.toLowerCase().indexOf(t.textContent.trim().toLowerCase()) > -1; if (on) hit = true; t.classList.toggle('on', on); t.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    if (!hit && act) { act.classList.add('on'); act.setAttribute('aria-pressed', 'true'); }
    ta.placeholder = 'Tell us what’s happened with ' + name.toLowerCase() + '…';
    $('button', row).onclick = function () { row.remove(); note.remove(); box.removeAttribute('data-tag'); ta.placeholder = box.getAttribute('data-p0'); };
    if (quiet) return;
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(function () { try { ta.focus({ preventScroll: true }); } catch (e) { ta.focus(); } }, 450);
  }
  function liveNotice(ta) {
    if ($('#lh-notice')) return; /* legal-help shows its own notice */
    var box = ta.closest('.ask,.askbox') || ta.parentNode, n = $('.fx-live-note');
    if (!n) { n = el('p', 'fx-live-note'); n.setAttribute('role', 'status'); box.parentNode.insertBefore(n, box.nextSibling); ta.addEventListener('input', function () { if (ta.value) n.hidden = true; }); }
    n.textContent = NOTICE; n.hidden = false;
    try { n.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { }
  }
  function cta() {
    var ta = heroTextarea(); if (!ta) { openChat(); return; }
    var v = ta.value.trim();
    var tg = ta.closest('.ask') && ta.closest('.ask').getAttribute('data-tag');
    if (v) { liveNotice(ta); if (tg) tagChat(tg); openChat(v); ta.value = ''; ta.dispatchEvent(new Event('input')); return; }
    if (tg) { tagChat(tg); return; }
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
    if (a.closest('header .dd, header .fx-dd') && /legal-help\//.test(href || '') && /[?&](topic|task)=/.test(href)) {
      var nm = (($('b', a) || a).textContent || '').trim();
      var closeMenus = function () { $$('li.fx-open').forEach(function (x) { x.classList.remove('fx-open'); }); var m0 = $('#menu'); if (m0) { m0.classList.remove('open'); $$('li', m0).forEach(function (li) {
        var dd = $('.dd,.fx-dd', li); if (!dd) return;
        var r1 = li.getBoundingClientRect(), r2 = dd.getBoundingClientRect(); /* measure before it is hidden */
        var box = { l: Math.min(r1.left, r2.left) - 6, t: Math.min(r1.top, r2.top) - 6, r: Math.max(r1.right, r2.right) + 6, b: Math.max(r1.bottom, r2.bottom) + 6 };
        li.classList.add('fx-dd-hide');
        var back = function () { li.classList.remove('fx-dd-hide'); document.removeEventListener('mousemove', mv); li.removeEventListener('focusin', back); var tp = $('a', li); if (tp) tp.removeEventListener('click', back, true); };
        var mv = function (ev) { if (ev.clientX < box.l || ev.clientX > box.r || ev.clientY < box.t || ev.clientY > box.b) back(); };
        document.addEventListener('mousemove', mv); li.addEventListener('focusin', back);
        var tp = $('a', li); if (tp) tp.addEventListener('click', back, { once: true, capture: true });
      }); } };
      if (window.FXHero && window.FXHero.tag) { e.preventDefault(); closeMenus(); window.FXHero.tag(nm); return true; }
      if ($('#q') && $('#ask')) { e.preventDefault(); closeMenus(); tagBox(nm); return true; }
      try { sessionStorage.setItem('fl-focus', '1'); } catch (er) { }
      return false; /* other pages: the link opens the legal help page with the category tagged and the text box ready */
    }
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
      if (/^(get my legal advice|find help)/i.test(b.textContent.trim()) && !b.closest('.lh-ask,.lh-ask2')) { e.preventDefault(); cta(); }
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
      l.classList.remove('dim'); /* the button stays fixed and is never dimmed or unclickable; the page layout gives controls room beside it */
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
      if (t.indexOf('upload a letter') === 0 || t === 'take a photo') {
        var cam = t === 'take a photo';
        b.addEventListener('click', function (e) {
          e.preventDefault();
          var host = b.closest('.ask,.lh-ask2,.lh-ask') || b.parentNode, nt = $('.fx-attnote', host) || host.appendChild(el('p', 'fx-attnote')); nt.setAttribute('role', 'status'); nt.textContent = cam ? 'Take a photo of your letter or document. In this prototype nothing is uploaded.' : 'Choose a letter, photo or PDF to attach. In this prototype nothing is uploaded.';
          var i = el('input'); i.type = 'file'; i.accept = cam ? 'image/*' : 'image/*,.pdf'; if (cam) i.setAttribute('capture', 'environment');
          i.onchange = function () {
            if (!i.files[0]) return;
            var ta = heroTextarea(); if (ta && !ta.value.trim()) ta.value = '';
            nt.textContent = 'Attached: ' + i.files[0].name + ' (prototype: nothing is uploaded)'; toast('Attached: ' + i.files[0].name + ' (prototype: nothing is uploaded)');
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

  /* ---------- 19 Dec: tagging, legal assessment, category request ---------- */
  var TAGKEY = { 'employment': 'work', 'housing & tenancy': 'housing', 'family & relationships': 'family', 'money & debt': 'debt', 'consumer rights': 'consumer', 'criminal matters': 'crime', 'letters & official notices': 'letter', 'benefits & universal credit': 'letter' };
  var ASSESS = {
    housing: { type: 'Illustrative housing dispute · England & Wales', sit: 'A housing problem, such as a notice, repairs or a deposit. Some key facts and documents are still missing.', issues: ['Your type of tenancy and what the agreement says', 'Whether any notice is valid, and the dates on it', 'Evidence: letters, messages, photos and payment records'], need: 'Tenancy agreement, any notice, key dates and messages with your landlord or agent.', steps: ['Gather your tenancy agreement, notices and messages', 'Check the dates and deadlines on anything you have been sent', 'Get free advice from a housing service before you reply'], p: [60, 70], pos: 50 },
    debt: { type: 'Illustrative money and debt matter · England & Wales', sit: 'A debt or payment problem. Some key facts, amounts and documents are still missing.', issues: ['Whether the debt is yours and the amount is right', 'What you can genuinely afford to pay', 'Any court papers and the deadlines on them'], need: 'Letters from the creditor, the amount claimed, your income and outgoings.', steps: ['Gather every letter and any court papers', 'Check the debt and the amount, and note any deadline', 'Speak to a free debt advice charity before you agree to pay'], p: [65, 75], pos: 30 },
    work: { type: 'Illustrative workplace dispute · England & Wales', sit: 'A problem at work. Some key facts and documents are still missing.', issues: ['Your contract and the reason you were given', 'Time limits for raising a claim, which are often short', 'Evidence: dates, messages and pay records'], need: 'Contract, any letters or emails from your employer, key dates and pay slips.', steps: ['Write down dates and what was said', 'Raise the issue in writing and keep copies', 'Ask ACAS or a union about early conciliation and time limits'], p: [55, 65], pos: 50 },
    crime: { type: 'Illustrative criminal matter · England & Wales', sit: 'A police or court matter. Some key facts and documents are still missing.', issues: ['What you are charged with, or asked about', 'Your first hearing date and your right to free advice', 'What was said, and any evidence'], need: 'Charge sheet or police paperwork, hearing date and any bail conditions.', steps: ['Note your hearing date and what you are charged with', 'Ask for a duty solicitor or free advice before answering questions', 'Gather the paperwork and write down what happened'], p: [50, 60], pos: 85 },
    family: { type: 'Illustrative family matter · England & Wales', sit: 'A family or relationship matter. Some key facts and arrangements are still missing.', issues: ['Arrangements for the children', 'Money, and where each of you will live', 'Whether mediation could help before court'], need: 'Dates of the separation, details of the children, and a summary of money and property.', steps: ['Write down what you would like for the children and for money', 'Look at mediation, which courts usually expect you to consider', 'Gather basic financial documents'], p: [60, 70], pos: 50 },
    consumer: { type: 'Illustrative consumer dispute · England & Wales', sit: 'A problem with something you bought. Some key facts and documents are still missing.', issues: ['What you bought, when, and how you paid', 'Your right to a repair, replacement or refund', 'Card options such as a chargeback or Section 75'], need: 'Receipt or order confirmation, photos of the problem, and messages with the seller.', steps: ['Gather the receipt, photos and messages', 'Ask the seller in writing for the remedy you want', 'If they refuse, look at a chargeback, an ombudsman or small claims'], p: [70, 80], pos: 20 },
    letter: { type: 'Illustrative official letter · England & Wales', sit: 'An official letter or decision. Some key facts and the letter itself are still missing.', issues: ['Who the letter is from and what it asks', 'The deadline on it', 'Whether you need to reply, pay or appeal'], need: 'The letter, the date it arrived, and any earlier correspondence.', steps: ['Note the deadline and who it is from', 'Decide whether to reply, pay or appeal', 'Ask for free help to check your reply before you send it'], p: [70, 80], pos: 25 },
    general: { type: 'Illustrative legal matter · England & Wales', sit: 'A legal problem. Some key facts and documents are still missing.', issues: ['The key facts and dates', 'The documents you already have', 'Who else is involved'], need: 'Any letters, messages, dates and documents that relate to the problem.', steps: ['Write down what happened and when', 'Gather the letters, messages and receipts', 'Consider the free and paid help that is available'], p: [60, 70], pos: 50 }
  };
  var SUPPORT = ['Self-help: free guides, templates and advice services may be enough to start.', 'A legal review may help clarify your options.', 'Lawyer support is worth considering, given what may be at stake.'];
  var I = function (p, w) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
  var I_PRINT = I('<path d="M7 9V3h10v6M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 14h10v7H7z"/>');
  var I_DL = I('<path d="M12 3v12m-5-5 5 5 5-5M5 21h14"/>');
  var I_CLIP = I('<path d="m21 11-8.5 8.5a5 5 0 0 1-7-7L14 4a3.500 3.500 0 0 1 5 5l-8.500 8.500a2 2 0 0 1-3-3L15 7"/>');
  var I_SEND = I('<path d="M5 12h14M13 6l6 6-6 6"/>', 2.2);
  var I_WARN = I('<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.500v.5"/>');
  var I_OK = I('<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>');
  var I_NO = I('<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>');
  var I_SPARK = I('<path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800zM19 16l.8 2.200L22 19l-2.200.8L19 22l-.8-2.200L16 19l2.200-.8z"/>');
  var COMP = [['Understand your case', I('<circle cx="11" cy="11" r="6"/><path d="m20 20-4-4"/>')], ['Review documents & evidence', I('<path d="M7 3h8l4 4v14H7zM10 12h6M10 16h6"/>')], ['Prepare letters & responses', I('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>')], ['Track actions & deadlines', I('<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>')], ['Support through to resolution', I('<path d="M6 21V4m0 0h11l-2 4 2 4H6"/>')]];

  var SOURCES = {
    housing: ['GOV.UK: renting and tenancy guidance', 'Citizens Advice: housing advice', 'Housing Act 1988 and Housing Act 2004 (legislation.gov.uk)', 'Protection from Eviction Act 1977 (legislation.gov.uk)'],
    debt: ['MoneyHelper: debt advice and budgeting', 'GOV.UK: dealing with debt and bailiffs', 'Citizens Advice: debt and money', 'Taking Control of Goods Regulations 2013 (legislation.gov.uk)'],
    work: ['Acas: dismissal, pay and grievances', 'GOV.UK: employment rights and tribunals', 'Employment Rights Act 1996 (legislation.gov.uk)', 'Citizens Advice: work'],
    crime: ['GOV.UK: police, criminal records and courts', 'Crown Prosecution Service: public legal guidance', 'Police and Criminal Evidence Act 1984 (legislation.gov.uk)', 'Citizens Advice: legal advice at the police station'],
    family: ['GOV.UK: divorce, separation and child arrangements', 'Citizens Advice: family and relationships', 'Children Act 1989 (legislation.gov.uk)', 'Matrimonial Causes Act 1973 (legislation.gov.uk)'],
    consumer: ['Consumer Rights Act 2015 (legislation.gov.uk)', 'GOV.UK: consumer rights and complaints', 'Citizens Advice: consumer', 'Financial Ombudsman Service: public guidance'],
    letter: ['GOV.UK: official letters and deadlines', 'Citizens Advice: letters and notices', 'HMRC: public guidance', 'HM Courts & Tribunals Service: guidance for court users (GOV.UK)'],
    general: ['GOV.UK', 'Citizens Advice', 'legislation.gov.uk', 'The Law Society: finding legal help (public pages)']
  };
  var DOCCAT = { housing: 'Housing', debt: 'Money & Debt', work: 'Employment', crime: 'Criminal', family: 'Family', consumer: 'Consumer', letter: 'Letters', general: 'Letters' };
  function docsFor(k) { var out = []; TEMPLATES.forEach(function (t, i) { if (t[2] === DOCCAT[k] && out.length < 3) out.push([t, i]); }); return out; }
  function assessInfo() { var s = chat.s, k = s.topic && ASSESS[s.topic] ? s.topic : 'general'; return { k: k, A: ASSESS[k], C: COSTS[k] || COSTS.general }; }
  function fupList() {
    var s = chat.s, out = [], from = s.asIdx || 0, cur = null;
    for (var i = from; i < s.msgs.length; i++) {
      var m = s.msgs[i]; if (m.kind) continue;
      if (m.r === 'u') { cur = { q: m.t, a: '' }; out.push(cur); } else if (cur) { cur.a += (cur.a ? '\n' : '') + m.t; }
    }
    return out.slice(-3);
  }
  function assessHTML() {
    var s = chat.s, d = assessInfo(), A = d.A, C = d.C, mid = (A.p[0] + A.p[1]) / 2, circ = 2 * Math.PI * 38, off = circ * (1 - mid / 100);
    var q = (s.q || '').trim(); if (q.length > 160) q = q.slice(0, 157) + '…';
    var contact = [s.data.email, s.data.phone].filter(Boolean).join(' · ');
    var lvl = A.pos < 34 ? 0 : A.pos < 67 ? 1 : 2;
    var ol = function (a) { return '<ol class="fx-nl">' + a.map(function (x, i) { return '<li><i>' + (i + 1) + '</i>' + esc(x) + '</li>'; }).join('') + '</ol>'; };
    var fu = fupList();
    return '<div class="fx-as-scroll" tabindex="-1"><div class="fx-as-grid"><div class="fx-as-l">' +
      '<div class="fx-as-top"><div><h2>Your legal assessment</h2><p>' + esc(A.type) + '</p>' + (fn() ? '<p class="fx-hello">Hello ' + esc(fn()) + ', thank you for telling us. Here is where things stand, in plain English.</p>' : '') + '</div><div class="fx-as-btns"><button type="button" class="fx-pill" data-x="print">' + I_PRINT + 'Print</button><button type="button" class="fx-pill" data-x="dl">' + I_DL + 'Download</button></div></div>' +
      '<section class="fx-c"><h3>Your situation</h3><p>' + esc(A.sit) + '</p>' + (q ? '<p class="fx-you">You told us: “' + esc(q) + '”</p>' : '') + (s.tag ? '<p class="fx-you">Topic: ' + esc(s.tag) + '</p>' : '') + (contact ? '<p class="fx-you">We will use ' + esc(contact) + ' to carry on this conversation.</p>' : '') + '</section>' +
      '<section class="fx-c"><h3>Key legal issues &amp; context</h3>' + ol(A.issues) + '</section>' +
      '<section class="fx-c warn"><span class="fx-ic">' + I_WARN + '</span><div><h3>Information still needed</h3><p>' + esc(A.need) + '</p></div></section>' +
      '<div class="fx-2"><section class="fx-c ok"><span class="fx-ic">' + I_OK + '</span><div><h3>Best-case scenario</h3><p>' + esc(C.best) + '</p></div></section><section class="fx-c bad"><span class="fx-ic">' + I_NO + '</span><div><h3>Worst-case scenario</h3><p>' + esc(C.worst) + '</p></div></section></div>' +
      '<section class="fx-c"><h3>Your next steps</h3>' + ol(A.steps) + '</section>' +
      '<section class="fx-c"><h3>What getting help could cost</h3><p>' + esc(C.cost) + '</p><p class="fx-fine">Example figures for this prototype, not a quote.</p></section>' +
      '<section class="fx-c"><h3>Sources</h3><p>Where this information comes from.</p><ul class="fx-src">' + (SOURCES[d.k] || SOURCES.general).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><p class="fx-fine">Example sources for this prototype. The live site would link the exact pages used.</p></section>' +
      '<section class="fx-c"><h3>Suitable documents</h3><p>Templates and forms that fit your situation.</p><ul class="fx-docs">' + docsFor(d.k).map(function (x) { return '<li><div><b>' + esc(x[0][0]) + '</b><span>' + esc(x[0][1]) + '</span></div><button type="button" class="fx-pill" data-x="doc" data-i="' + x[1] + '">View</button></li>'; }).join('') + '</ul></section>' +
      (fu.length ? '<section class="fx-c"><h3>Your follow-up questions</h3>' + fu.map(function (f) { return '<div class="fx-fq"><b>' + esc(f.q) + '</b><p>' + (f.a ? esc(f.a).replace(/\n/g, '<br>') : 'Thinking…') + '</p></div>'; }).join('') + '</section>' : '') +
      '</div><aside class="fx-as-r">' +
      '<section class="fx-c pr"><h3>Prospects of resolution</h3><div class="fx-pr"><div class="fx-ring"><svg viewBox="0 0 90 90" aria-hidden="true"><circle cx="45" cy="45" r="38" class="t"/><circle cx="45" cy="45" r="38" class="v" stroke-dasharray="' + circ.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 45 45)"/></svg><b>' + A.p[0] + '–' + A.p[1] + '%</b></div><div><b>Confidence: limited</b><p>Not a reliable prediction of a court outcome.</p></div></div><p class="fx-fine">Illustrative estimate only</p></section>' +
      '<section class="fx-c sup"><h3>Recommended level of support</h3><input type="range" min="0" max="100" value="' + A.pos + '" aria-label="Level of support, from self-help to lawyer support" id="fx-lvl"><div class="fx-lv"><span>Self-help</span><span>Legal review</span><span>Lawyer support</span></div><p id="fx-lvt" aria-live="polite">' + SUPPORT[lvl] + '</p><button type="button" class="fx-big-btn" data-x="lawyer">Find Me A Lawyer</button></section>' +
      '<section class="fx-c comp"><div class="fx-ch"><span class="fx-sp">' + I_SPARK + '</span><div><h3>Your AI Companion: from start to finish</h3><p>Ongoing AI support at every stage of your legal journey.</p></div></div><ol class="fx-co">' + COMP.map(function (c) { return '<li><i>' + c[1] + '</i><span>' + esc(c[0]) + '</span></li>'; }).join('') + '</ol><p class="fx-it">Your case stays together as new information is added.</p><div class="fx-cta"><button type="button" class="fx-big-btn" data-x="support">Get Ongoing AI Support</button><small>Monthly subscription</small></div></section>' +
      '</aside></div></div>' +
      '<form class="fx-ass-in" autocomplete="off"><button type="button" class="fx-clip" data-x="clip" aria-label="Attach a document (prototype: nothing is uploaded)">' + I_CLIP + '</button><input type="file" class="fx-file" hidden><input type="text" aria-label="Ask a follow-up question" placeholder="Ask a follow-up question or upload a document…"><button type="submit" class="fx-send" aria-label="Send">' + I_SEND + '</button></form>' +
      '<p class="fx-ass-disc">AI-generated information, not legal advice. Uploads are optional; in this prototype nothing is uploaded or saved.</p>';
  }
  function renderAssess() {
    var box = chat.dom.assess, keep = $('.fx-as-scroll', box), st = keep ? keep.scrollTop : 0, typed = $('.fx-ass-in input[type=text]', box); var tv = typed ? typed.value : '';
    box.innerHTML = assessHTML();
    var sc = $('.fx-as-scroll', box); if (sc) sc.scrollTop = st; var t2 = $('.fx-ass-in input[type=text]', box); if (t2) t2.value = tv;
  }
  function setView(v) {
    var s = chat.s; s.view = v; if (v === 'chat') { s.big = false; document.body.classList.remove('fx-printing'); } save(); applyView();
    if (v === 'chat') chat.dom.msgs.scrollTop = chat.dom.msgs.scrollHeight;
  }
  function applyView() {
    var s = chat.s, p = chat.dom.p, as = !!(s.assessed && s.view === 'assess');
    p.classList.toggle('fx-as', as); chat.dom.assess.hidden = !as;
    if (as) { if (s.gen === 'run') startGen(); else renderAssess(); if (window.matchMedia('(max-width:600px)').matches) document.body.classList.add('fx-lock'); }
    else stopGen();
    showSize();
  }
  /* ---------- FL5: "generating your report" screen before the assessment ---------- */
  var GEN_STEPS = ['Reading what you told us', 'Checking the law that applies', 'Weighing up your options', 'Writing your plain-English report'];
  function genReduced() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches; }
  function genHTML() {
    var fnm = (chat.s.data.name || '').trim().split(/\s+/)[0];
    return '<div class="fx-as-scroll fx-gen" tabindex="-1"><div class="fx-gen-in">' +
      '<div class="fx-gen-hd"><span class="fx-gen-ic" aria-hidden="true"><i></i><i></i><i></i></span><div><h2>Generating your legal assessment</h2><p>' + (fnm ? esc(fnm) + ', this' : 'This') + ' only takes a moment. We are putting your report together.</p></div></div>' +
      '<div class="fx-gen-bar" role="progressbar" aria-label="Report progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div>' +
      '<ol class="fx-gen-steps">' + GEN_STEPS.map(function (t) { return '<li><span class="fx-gen-dot" aria-hidden="true"></span>' + esc(t) + '</li>'; }).join('') + '</ol>' +
      '<p class="fx-gen-live" role="status" aria-live="polite">Starting…</p>' +
      '<div class="fx-gen-next"><h3>What happens next</h3><p>When your report is ready, you can choose one of two routes. Both are optional, and you can just read your report first.</p>' +
      '<div class="fx-gen-routes">' +
      '<div class="fx-gen-route"><span class="fx-gen-tag">Route 1</span><h4>AI Companion</h4><p>Your AI expert helps you end to end with your case. Monthly subscription, cancel any time.</p><ul><li>Understand your case</li><li>Review documents</li><li>Prepare letters</li><li>Track deadlines</li><li>Support through to resolution</li></ul></div>' +
      '<div class="fx-gen-route"><span class="fx-gen-tag">Route 2</span><h4>We reach out to legal support for you</h4><p>We connect you with a lawyer or legal support, so you do not have to search.</p><ul><li>A matched lawyer</li><li>A no-obligation first contact</li><li>A human who handles it</li></ul></div>' +
      '</div></div></div></div>';
  }
  function stopGen() { if (chat.genT) { clearInterval(chat.genT); chat.genT = null; } }
  function startGen() {
    var s = chat.s, box = chat.dom.assess, total = genReduced() ? 3000 : 6500; stopGen();
    box.innerHTML = genHTML();
    var bar = $('.fx-gen-bar', box), fill = $('.fx-gen-bar i', box), lis = $$('.fx-gen-steps li', box), live = $('.fx-gen-live', box);
    function tick() {
      if (!chat.s || chat.s !== s || !s.assessed || s.view !== 'assess' || !$('.fx-gen', box)) { stopGen(); return; }
      var el = Date.now() - (s.genAt || Date.now()), pct = Math.min(100, Math.round(el / total * 100)), idx = Math.min(GEN_STEPS.length - 1, Math.floor(pct / (100 / GEN_STEPS.length)));
      fill.style.width = pct + '%'; bar.setAttribute('aria-valuenow', pct);
      lis.forEach(function (li, i) { li.className = pct >= 100 || i < idx ? 'done' : (i === idx ? 'now' : ''); });
      if (live.getAttribute('data-i') !== String(idx)) { live.setAttribute('data-i', idx); live.textContent = pct >= 100 ? 'Your report is ready.' : GEN_STEPS[idx] + '…'; }
      if (pct >= 100) { stopGen(); setTimeout(function () { if (chat.s !== s) return; s.gen = 'done'; s.genDone = true; save(); if (s.assessed && s.view === 'assess') { renderAssess(); var sc = $('.fx-as-scroll', box); if (sc) { sc.scrollTop = 0; try { sc.focus({ preventScroll: true }); } catch (e) {} } } }, genReduced() ? 0 : 450); }
    }
    tick(); chat.genT = setInterval(tick, 120);
  }
  function openAssessment() {
    var s = chat.s; if (!s.journey) s.journey = 'assess';
    var ln = $('.fx-live-note'); if (ln) ln.hidden = true;
    if (!s.genDone) { s.gen = 'run'; s.genAt = Date.now(); } s.assessed = true; s.view = 'assess'; say('', { kind: 'assessready' }); s.asIdx = s.msgs.length; save(); applyView();
  }
  function sheet(kind) {
    var box = chat.dom.assess; var old = $('.fx-sheet', box); if (old) old.remove();
    var d = el('div', 'fx-sheet'); var inner = bubble({ r: 'b', kind: kind, topic: chat.s.topic }); inner.className = 'fx-sh-in';
    d.appendChild(inner); var x = el('button', 'fx-sh-x', 'Close'); x.type = 'button'; x.setAttribute('data-x', 'sheetx'); d.appendChild(x); box.appendChild(d);
    var f = $('button', inner); if (f) f.focus();
  }
  function assessClick(e) {
    var s = chat.s, b = e.target.closest('[data-x],[data-opt]'); if (!b) return;
    var o = b.getAttribute('data-opt');
    if (o) {
      var sh = $('.fx-sheet .fx-sh-in', chat.dom.assess);
      if (o === 'subok') { s.journey = 'subscribed'; save(); if (sh) sh.innerHTML = '<span class="fx-ai">Demo</span><b class="fx-ct">You are subscribed (demo)</b><p>Normally you would get a confirmation at ' + esc(s.data.email || 'your email') + ' and could cancel any time from your account. Nothing was charged.</p>'; }
      else if (o === 'bcok') { s.journey = 'broadcast'; save(); if (sh) sh.innerHTML = '<span class="fx-ai">Demo</span><b class="fx-ct">Your enquiry was broadcast (demo)</b><p>Normally, advisers who can help would reply to ' + esc(s.data.email || 'your email') + ' within one working day, and you choose who to talk to. I am an AI, and no solicitor is live in this chat.</p>'; }
      else { var f = $('.fx-sheet', chat.dom.assess); if (f) f.remove(); }
      return;
    }
    var x = b.getAttribute('data-x');
    if (x === 'print') { document.body.classList.add('fx-printing'); window.print(); setTimeout(function () { document.body.classList.remove('fx-printing'); }, 500); }
    else if (x === 'dl') downloadAssessment();
    else if (x === 'doc') { var ti = +b.getAttribute('data-i'); if (TEMPLATES[ti]) tplModal(TEMPLATES[ti]); }
    else if (x === 'lawyer') sheet('bcast');
    else if (x === 'support') sheet('checkout');
    else if (x === 'sheetx') { var f2 = $('.fx-sheet', chat.dom.assess); if (f2) f2.remove(); }
    else if (x === 'clip') $('.fx-file', chat.dom.assess).click();
  }
  function downloadAssessment() {
    var d = assessInfo(), A = d.A, C = d.C, s = chat.s, li = function (a) { return '<ol>' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>'; };
    var html = '<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><title>Your legal assessment</title><style>body{font:16px/1.5 Arial,sans-serif;max-width:760px;margin:32px auto;padding:0 16px;color:#101C3A}h1{font-size:28px}h2{font-size:18px;margin:20px 0 6px}.f{color:#52617A;font-size:13px}</style></head><body><h1>Your legal assessment' + (fn() ? ' for ' + esc(fn()) : '') + '</h1><p class="f">' + esc(A.type) + '. Free Lawyer. Prototype with example content.</p>' +
      '<h2>Your situation</h2><p>' + esc(A.sit) + '</p>' + (s.q ? '<p>You told us: “' + esc(s.q) + '”</p>' : '') + '<h2>Key legal issues &amp; context</h2>' + li(A.issues) + '<h2>Information still needed</h2><p>' + esc(A.need) + '</p>' +
      '<h2>Best-case scenario</h2><p>' + esc(C.best) + '</p><h2>Worst-case scenario</h2><p>' + esc(C.worst) + '</p><h2>Your next steps</h2>' + li(A.steps) + '<h2>What getting help could cost</h2><p>' + esc(C.cost) + '</p>' +
      '<h2>Sources</h2>' + li(SOURCES[d.k] || SOURCES.general) + '<h2>Suitable documents</h2>' + li(docsFor(d.k).map(function (x) { return x[0][0]; })) + '<h2>Prospects of resolution</h2><p>' + A.p[0] + '–' + A.p[1] + '% (illustrative estimate only). Confidence: limited. Not a reliable prediction of a court outcome.</p><p class="f">AI-generated information, not legal advice.</p></body></html>';
    var url = URL.createObjectURL(new Blob([html], { type: 'text/html' })), a = document.createElement('a');
    a.href = url; a.download = 'free-lawyer-assessment.html'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    toast('Your assessment was downloaded.');
  }
  function afterBusy(cb) { var n = 0, t = setInterval(function () { if (!chat.busy || ++n > 40) { clearInterval(t); cb(); } }, 150); }
  function assessSend(text) {
    text = (text || '').trim(); if (!text || chat.busy) return; var s = chat.s;
    send(text); renderAssess();
    afterBusy(function () { if (s.step) setView('chat'); else { renderAssess(); var sc = $('.fx-as-scroll', chat.dom.assess); if (sc) sc.scrollTop = sc.scrollHeight; } });
  }
  function attachFile(file) {
    if (!file) return; var s = chat.s; s.files = (s.files || []).concat(file.name); save();
    var name = file.name.length > 60 ? file.name.slice(0, 57) + '…' : file.name;
    s.msgs.push({ r: 'u', t: 'Attached: ' + name }); chat.dom.msgs.appendChild(bubble({ r: 'u', t: 'Attached: ' + name })); save(); if (s.assessed && s.view === 'assess') renderAssess();
    typing(function () {
      say('Thanks, I can see you added “' + name + '”. In this prototype, files are not uploaded or read, so please type a short summary of what it says and I will carry on from there.');
      if (s.assessed && s.view === 'assess') renderAssess();
    });
  }
  function renderTag() {
    var s = chat.s, t = chat.dom.tag; if (!t) return;
    if (!s.tag) { t.hidden = true; t.innerHTML = ''; return; }
    t.hidden = false; t.innerHTML = '<span class="fx-tg"><i aria-hidden="true">' + I('<path d="M3 12V4h8l9 9-8 8z"/><circle cx="7.500" cy="8.500" r="1"/>') + '</i>Topic: <b>' + esc(s.tag) + '</b></span><button type="button" data-a="untag" aria-label="Remove topic tag">' + ICON_X + '</button>';
  }
  function resetCase(keep) {
    var s = chat.s, data = {};
    chat.s = { msgs: [], step: null, data: data, done: false, priority: false, turns: 0, answered: false, big: false, topic: 'general', after: null, q: '', tag: '', view: 'chat', assessed: false, files: [], journey: null };
    return chat.s;
  }
  function tagChat(name) {
    if (!chat.dom.p) return; closeModal(true);
    var s = chat.s; if (s.answered || s.done || s.msgs.length > 1 || s.step) s = resetCase();
    s.tag = name; s.tagTopic = TAGKEY[name.toLowerCase()] || ''; if (s.tagTopic) s.topic = s.tagTopic;
    s.msgs = [{ r: 'b', t: 'Hi' + (fn() ? ' ' + fn() : '') + '! I’m the ' + NAME + ' assistant, an AI. You picked ' + name + '. Please tell us what’s happened in your own words. You can also add a letter or document with the paperclip (in this prototype nothing is uploaded).' }]; save();
    render(); openChat();
  }
  var REQKEY = 'fl-admin-category-requests';
  function saveRequest(rec) { try { var a = JSON.parse(localStorage.getItem(REQKEY) || '[]'); a.unshift(rec); localStorage.setItem(REQKEY, JSON.stringify(a.slice(0, 300))); } catch (e) { } }
  function requestCategory(text, source) {
    if (!chat.dom.p) return; closeModal(true);
    var s = chat.s; if (s.answered || s.done || s.msgs.length > 1 || s.step) s = resetCase();
    text = (text || '').trim(); s.tag = ''; s.q = text; s.after = 'request'; s.src = source || (text ? 'Can’t find your category' : 'Browse by topic');
    s.msgs = text ? [{ r: 'u', t: 'I can’t find my category: ' + text }, { r: 'b', t: 'Thanks. We don’t cover that as a topic yet, so I’ll log it as a request. We will make sure it is available within 24 hours, and we will notify you by email. I just need a few details.' }] : [{ r: 'b', t: 'Hi! You are asking us for a category we do not have yet. Tell us what you need, and we will make sure it is available within 24 hours. We will notify you by email.' }];
    s.step = nextStep(); save();
    render(); openChat();
    if (s.step === 'cat') { /* the greeting already asks for it */ chips(); } else if (s.step) askStep(); else finishRequest();
  }
  function finishRequest() {
    var s = chat.s, first = (s.data.name || '').trim().split(/\s+/)[0], cat = s.q || '';
    saveRequest({ id: 'REQ-' + Date.now().toString(36).toUpperCase(), ts: new Date().toISOString(), category: cat, name: s.data.name || '', email: s.data.email || '', phone: s.data.phone || '', source: s.src || 'Live chat', status: 'New' });
    s.step = null; s.after = null; s.reqDone = true; save();
    say('Thanks' + (first ? ', ' + first : '') + '. Your request for “' + (cat.length > 80 ? cat.slice(0, 77) + '…' : cat) + '” has been logged (demo). We will make sure it is available within 24 hours, and we will notify you at ' + (s.data.email || 'your email') + '. I am an AI, and no person is live in this chat. You can ask me a question now if you like.');
    s.q = ''; save(); chips();
  }

  /* ---------- sign in / create account: email or social, a one-time code, then a password ---------- */
  var PROV = { Google: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M21.600 12.230c0-.700-.060-1.400-.180-2.050H12v3.870h5.400a4.620 4.620 0 0 1-2 3.030v2.500h3.240c1.900-1.750 2.960-4.320 2.960-7.350z"/><path fill="#34A853" d="M12 22c2.700 0 4.960-.900 6.620-2.420l-3.240-2.500c-.900.600-2.040.960-3.380.960-2.600 0-4.810-1.760-5.600-4.120H3.050v2.590A10 10 0 0 0 12 22z"/><path fill="#FBBC05" d="M6.400 13.920a6 6 0 0 1 0-3.840V7.490H3.050a10 10 0 0 0 0 9.020z"/><path fill="#EA4335" d="M12 5.960c1.470 0 2.790.500 3.830 1.500l2.870-2.870A10 10 0 0 0 3.050 7.490l3.350 2.590C7.190 7.720 9.400 5.960 12 5.960z"/></svg>', Apple: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.400 12.700c0-2.400 2-3.500 2.100-3.600-1.100-1.700-2.900-1.900-3.500-1.900-1.500-.200-2.900.900-3.700.900-.800 0-1.900-.900-3.200-.800-1.600 0-3.200 1-4 2.400-1.700 3-.400 7.400 1.200 9.800.800 1.200 1.800 2.500 3 2.400 1.200 0 1.700-.800 3.100-.800 1.500 0 1.900.800 3.200.800 1.300 0 2.100-1.200 2.900-2.400.9-1.300 1.300-2.700 1.300-2.700-.100 0-2.400-.900-2.400-3.700zM14 5.600c.700-.800 1.100-1.900 1-3-1 0-2.100.600-2.800 1.400-.600.700-1.200 1.800-1 2.900 1.100.100 2.100-.500 2.800-1.300z"/></svg>', Microsoft: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#F25022" d="M3 3h8.500v8.500H3z"/><path fill="#7FBA00" d="M12.500 3H21v8.500h-8.500z"/><path fill="#00A4EF" d="M3 12.500h8.500V21H3z"/><path fill="#FFB900" d="M12.500 12.500H21V21h-8.500z"/></svg>' };
  function authFlow(root, mode, opts) {
    opts = opts || {}; var st = { mode: mode === 'up' ? 'up' : 'in', step: 'start', email: '', prov: '', reset: false };
    var okEmail = function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); };
    function social() { return '<div class="fa-soc">' + Object.keys(PROV).map(function (p) { return '<button type="button" class="fa-sb" data-p="' + p + '">' + PROV[p] + '<span>Continue with ' + p + '</span></button>'; }).join('') + '</div>'; }
    function note() { return '<p class="fa-note">' + I('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>') + 'Prototype: accounts are not switched on yet, so nothing you enter is saved. Use the code 123456.</p>'; }
    function eye(n) { return '<span class="fa-pw"><input name="' + n + '" type="password" autocomplete="' + (n === 'pw' && st.step === 'login' ? 'current-password' : 'new-password') + '"><button type="button" data-eye aria-pressed="false">Show</button></span>'; }
    function draw(err) {
      var h = '', e = err ? '<p class="fa-err" role="alert">' + esc(err) + '</p>' : '';
      var tabs = st.step === 'start' || st.step === 'login' ? '<div class="fa-tabs" role="tablist"><button type="button" role="tab" data-m="in" aria-selected="' + (st.mode === 'in') + '">Sign in</button><button type="button" role="tab" data-m="up" aria-selected="' + (st.mode === 'up') + '">Create account</button></div>' : '';
      if (st.step === 'start' && st.mode === 'up') h = tabs + social() + '<p class="fa-or"><span>or use your email</span></p><form data-f="send" novalidate><label>Email<input name="email" type="email" autocomplete="email" inputmode="email" value="' + esc(st.email) + '"></label>' + e + '<button class="fa-go" type="submit">Email me a code</button></form><p class="fa-sm">Already have an account? <a href="#" data-m="in">Sign in</a></p>' + note();
      else if (st.step === 'start') h = tabs + social() + '<p class="fa-or"><span>or sign in with your email</span></p><form data-f="login" novalidate><label>Email<input name="email" type="email" autocomplete="email" inputmode="email" value="' + esc(st.email) + '"></label><label>Password' + eye('pw') + '</label><div class="fa-row"><label class="fa-keep"><input type="checkbox" name="keep"> Keep me signed in</label><a href="#" data-forgot>Forgot password?</a></div>' + e + '<button class="fa-go" type="submit">Sign in</button></form><p class="fa-sm">New to Free Lawyer? <a href="#" data-m="up">Create a free account</a></p>' + note();
      else if (st.step === 'social') h = '<h4>Continue with ' + esc(st.prov) + '</h4><p>On the live site you would be sent to ' + esc(st.prov) + ' to approve. Here, enter the email on your ' + esc(st.prov) + ' account to carry on.</p><form data-f="social" novalidate><label>Email<input name="email" type="email" autocomplete="email" inputmode="email" value="' + esc(st.email) + '"></label>' + e + '<button class="fa-go" type="submit">Continue</button><button type="button" class="fa-back" data-back>Back</button></form>';
      else if (st.step === 'otp') h = '<h4>Check your email</h4><p>We sent a 6-digit code to <b>' + esc(st.email) + '</b>. Enter it below.</p><form data-f="otp" novalidate><div class="fa-code" role="group" aria-label="6-digit code">' + [0, 1, 2, 3, 4, 5].map(function (i) { return '<input inputmode="numeric" maxlength="1" autocomplete="' + (i ? 'off' : 'one-time-code') + '" aria-label="Digit ' + (i + 1) + '">'; }).join('') + '</div>' + e + '<button class="fa-go" type="submit">Verify code</button><div class="fa-row"><button type="button" class="fa-back" data-back>Change email</button><a href="#" data-resend>Send a new code</a></div></form><p class="fa-note">Prototype: use the code 123456.</p>';
      else if (st.step === 'pass') h = '<h4>' + (st.reset ? 'Choose a new password' : 'Now set a password') + '</h4><p>You will use it, or ' + esc(st.prov || 'a social account') + ', to sign in next time.</p><form data-f="pass" novalidate><label>Password' + eye('pw') + '</label><label>Confirm password' + eye('pw2') + '</label><ul class="fa-rules"><li data-r="len">At least 8 characters</li><li data-r="let">A letter</li><li data-r="num">A number</li></ul>' + e + '<button class="fa-go" type="submit">' + (st.reset ? 'Save password' : 'Create account') + '</button></form>';
      else if (st.step === 'forgot') h = '<h4>Reset your password</h4><p>Enter your email and we will send you a code.</p><form data-f="forgot" novalidate><label>Email<input name="email" type="email" autocomplete="email" inputmode="email" value="' + esc(st.email) + '"></label>' + e + '<button class="fa-go" type="submit">Email me a code</button><button type="button" class="fa-back" data-back>Back to sign in</button></form>';
      else if (st.step === 'done') h = '<div class="fa-done"><span class="fa-tick">' + I_OK + '</span><h4>' + (st.did === 'in' ? 'You are signed in (prototype)' : st.did === 'reset' ? 'Password updated (prototype)' : 'Your account is ready (prototype)') + '</h4><p>Accounts are not switched on yet, so nothing was saved. You can get help now with a free chat.</p><button type="button" class="fa-go" data-chat>Start a chat</button></div>';
      root.innerHTML = '<div class="fa" data-step="' + st.step + '">' + h + '</div>'; root.setAttribute('data-auth-step', st.step);
      if (opts.onMode) opts.onMode(st);
      var f = $('input:not([type=checkbox]),button.fa-go', root); if (f && opts.focus !== false) { try { f.focus(); } catch (x) { } }
    }
    function go(step, err) { st.step = step; draw(err); }
    root.onclick = function (ev) {
      var t = ev.target;
      var m = t.closest('[data-m]'); if (m) { ev.preventDefault(); st.mode = m.getAttribute('data-m'); st.step = 'start'; draw(); return; }
      var p = t.closest('[data-p]'); if (p) { st.prov = p.getAttribute('data-p'); go('social'); return; }
      if (t.closest('[data-forgot]')) { ev.preventDefault(); st.reset = true; go('forgot'); return; }
      if (t.closest('[data-resend]')) { ev.preventDefault(); toast('A new code was sent (prototype: use 123456).'); return; }
      if (t.closest('[data-back]')) { var prev = { social: 'start', forgot: 'start', otp: st.prov ? 'social' : (st.reset ? 'forgot' : 'start') }[st.step] || 'start'; if (st.step === 'forgot') st.reset = false; go(prev); return; }
      var eb = t.closest('[data-eye]'); if (eb) { var i = $('input', eb.parentNode), show = i.type === 'password'; i.type = show ? 'text' : 'password'; eb.textContent = show ? 'Hide' : 'Show'; eb.setAttribute('aria-pressed', show); return; }
      if (t.closest('[data-chat]')) { if (opts.close) opts.close(); openChat(); }
    };
    root.oninput = function (ev) {
      var i = ev.target;
      if (i.closest('.fa-code')) { i.value = i.value.replace(/\D/g, '').slice(0, 1); if (i.value && i.nextElementSibling) i.nextElementSibling.focus(); }
      if (i.name === 'pw' && st.step === 'pass') { var v = i.value; [['len', v.length >= 8], ['let', /[A-Za-z]/.test(v)], ['num', /\d/.test(v)]].forEach(function (r) { var li = $('[data-r="' + r[0] + '"]', root); if (li) li.classList.toggle('ok', r[1]); }); }
    };
    root.onkeydown = function (ev) { var i = ev.target; if (i.closest && i.closest('.fa-code') && ev.key === 'Backspace' && !i.value && i.previousElementSibling) i.previousElementSibling.focus(); };
    root.onpaste = function (ev) { var i = ev.target; if (i.closest && i.closest('.fa-code')) { var d = (ev.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 6); if (d) { ev.preventDefault(); $$('.fa-code input', root).forEach(function (x, k) { x.value = d.charAt(k) || ''; }); } } };
    root.onsubmit = function (ev) {
      ev.preventDefault(); var f = ev.target, k = f.getAttribute('data-f'), v = function (n) { var x = f.elements[n]; return x ? x.value.trim() : ''; };
      if (k === 'send' || k === 'social' || k === 'forgot') { if (!okEmail(v('email'))) { st.email = v('email'); return draw('Please enter a valid email address.'); } st.email = v('email'); st.reset = k === 'forgot'; if (k === 'social' && st.mode === 'in') { st.did = 'in'; return go('done'); } return go('otp'); }
      if (k === 'login') { if (!okEmail(v('email'))) { st.email = v('email'); return draw('Please enter a valid email address.'); } st.email = v('email'); if (v('pw').length < 8) return draw('Your password needs at least 8 characters.'); st.did = 'in'; return go('done'); }
      if (k === 'otp') { var code = $$('.fa-code input', f).map(function (x) { return x.value; }).join(''); if (code.length < 6) return draw('Please enter all 6 digits.'); if (code !== '123456') return draw('That code is not right. In this prototype, use 123456.'); return go('pass'); }
      if (k === 'pass') { var a = v('pw'), b = v('pw2'); if (a.length < 8 || !/[A-Za-z]/.test(a) || !/\d/.test(a)) return draw('Your password needs at least 8 characters, a letter and a number.'); if (a !== b) return draw('The two passwords do not match.'); st.did = st.reset ? 'reset' : 'up'; return go('done'); }
    };
    draw();
  }


  /* ---------- go ---------- */
  function init() {
    buildChat(); buildNav(); buildTemplates(); wireExtras(); wireLinks();
    $$('[data-authflow]').forEach(function (n) { authFlow(n, 'in', { focus: false, onMode: function (st) { var h = $('#auth-h'); if (h) h.textContent = st.step === 'done' ? 'You are all set' : st.mode === 'up' ? 'Create your free account' : 'Sign in to your cases'; } }); });
    window.FXApi = { tagBox: tagBox, openChat: openChat, toast: toast, modal: modal, closeModal: closeModal, catModal: catModal, tag: tagChat, request: requestCategory, nameAskNotice: NOTICE, authFlow: authFlow, authModal: authModal, contactModal: contactModal, tplModal: tplModal, templates: TEMPLATES };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
