/* Book A Trainer, Design 2: shared by the v2 home and every v2 page (loaded before script.js).
   - BAT.FAQ: the one FAQ list, used by the FAQs page and by the chat
   - BAT.store: the two cookies the Cookies page lists (bat_basket 7 days, bat_prefs 6 months)
   - the language selector (over 100 languages, by Google Translate) in the header and the phone menu, also used by the dashboards
   Other designs (v1, v3, v4) don't load this file, so nothing changes for them. */
(function () {
  'use strict';
  var BAT = window.BAT = window.BAT || {};

  /* ---------- Log in, Get started and plan buttons open the account pages ---------- */
  BAT.app = new URL('app/', document.currentScript.src).href;
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-auth]'); if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var r = { org: 'signup/organisation', trainer: 'signup/individual/trainer', learner: 'signup/individual/learner' }[b.dataset.role];
    location.href = BAT.app + '#/' + (b.dataset.auth === 'in' ? 'welcome/in' : r || 'welcome');
  }, true);

  // the new logo in the chat header (script.js is shared with the other designs, so it is swapped here)
  window.addEventListener('load', function () { var i = document.querySelector('.b-chat header img'); if (i) i.src = i.src.replace('logo-mark-gold.svg', 'bat-mark.png'); });

  /* ---------- cookies ---------- */
  BAT.store = {
    get: function (name) {
      var m = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
      if (!m) return null; try { return JSON.parse(decodeURIComponent(m[1])); } catch (e) { return null; }
    },
    set: function (name, val, days) {
      var v = encodeURIComponent(JSON.stringify(val));
      document.cookie = name + '=' + v + '; max-age=' + Math.round(days * 86400) + '; path=/; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '');
    },
    prefs: function (patch) {
      var p = BAT.store.get('bat_prefs') || {};
      if (patch) { for (var k in patch) p[k] = patch[k]; BAT.store.set('bat_prefs', p, 182); }
      return p;
    }
  };

  /* ---------- FAQs (one source for the FAQs page and the chat) ---------- */
  // [who it is for, question, answer, the distinctive words the chat needs before it gives this answer (null = the same question only), topic]
  BAT.FAQ = [
    ['orgs learners trainers', 'What is a credit?', 'Credits are used to access training on the platform, including booking sessions, extra listings and internal training. One credit is £20. You can see your balance and history at any time.', /\b(what('?s| is| are) (a |one )?credits?|how (do|does) credits? work|how much (is|are) (a |one )?credits?|credits? worth)\b/i, 'credits'],
    ['orgs learners trainers', 'What is Book A Trainer?', 'One UK platform for organisations, trainers and learners. Organisations find verified trainers or run their own internal training, trainers offer sessions and get paid, and learners book places and keep every certificate.', /\b(what('?s| is) (book a trainer|bat|this (site|service|platform|website))|what (do|does) (you|book a trainer) do)\b/i, 'start'],
    ['orgs learners trainers', 'Who can use it?', 'Organisations (care providers, schools, nurseries, councils, charities and more), freelance trainers, and learners. Trainers and learners share one individual account.', /\b(who (can use|is it for|uses) (it|this|book a trainer)?|who('?s| is) (it|this|book a trainer) for|who can (join|sign up))\b/i, 'start'],
    ['orgs learners trainers', 'Do I need an account to look around?', 'No. You can browse sessions, trainers and prices without an account. You only need one to book, offer a session or keep certificates.', /\b(look around|browse|without (an |signing up|logging in)|need an account|have to (sign up|register))\b/i, 'start'],
    ['orgs learners trainers', 'How do I sign up and sign in?', 'Choose organisation, trainer or learner, then use your email and a password, or carry on with Google, Microsoft, Apple or LinkedIn. We send a 6-digit code to your email to check it’s you.', /\b(sign ?up with|one.?time (code|password)|otp|6.?digit code|(google|microsoft|apple|linkedin) (account|login|sign))\b/i, 'start'],
    ['orgs learners trainers', 'Is there help if I get stuck?', 'Yes. The chat button is on every page. The AI Training Assistant answers straight away, and our UK team picks up anything it can’t answer, Monday to Friday, 9am to 5pm.', /\b(stuck|is there (any )?help|where can i get help|office hours|opening hours)\b/i, 'start'],
    ['orgs learners trainers', 'How do I buy credits?', 'Choose how many you need and pay by card, from £20 for 1 credit. Credits go into your balance straight away. Prices on this site exclude VAT, and you get a VAT invoice for every payment.', /\b((buy|purchase|top up|pay for|get more) (more |some )?credits?|vat invoice)\b/i, 'credits'],
    ['orgs trainers', 'What do the plans include?', 'Pay-As-You-Go lets trainers offer sessions and keep 90% of the revenue. Internal Training gives organisations full access, with each session costing 1 credit (£20) and the first one each month free. Trainer Subscription is £99 a month + VAT with 10 sessions included each month.', /\b(plans?|pricing|subscriptions?)\b.*\b(include|included|cost|price|differ|difference|compare|get)\b|\b(what('?s| is) (in|included in) (each|the|a) plan|pay.?as.?you.?go plan|internal training plan)\b/i, 'credits'],
    ['orgs learners trainers', 'Do credits expire?', 'Not in this prototype. The final rule will be confirmed before launch and shown before you buy.', /\bcredits?\b.*\b(expire|expiry|run out|valid for|last)\b|\b(expire|expiry)\b.*\bcredits?\b/i, 'credits'],
    ['orgs learners trainers', 'What happens if I cancel a booking?', 'Leave a session 7 days or more before it starts and your credits go back to your balance. Inside 7 days, a refund is up to the provider.', /\bcancel\w*\b.*\b(booking|place|session)\b|\brefund/i, 'credits'],
    ['orgs', 'Is our first session each month free?', 'Yes. Organisations get 1 free credit every month, which covers the cost of running one internal session.', null, 'credits'],
    ['orgs', 'How much does it cost to run our own session?', 'Each internal session costs 1 credit, which is £20. That includes the register, reminders and certificates.', null, 'credits'],
    ['orgs', 'Can we use our own trainers?', 'Yes. Add your internal trainers, assign them to a session and choose who attends. You can also open spare places to other organisations.', /\b((own|internal|in.?house) trainers?|our own staff to train)\b/i, 'orgs'],
    ['orgs', 'Can the AI find a trainer for us?', 'Yes. Describe what your team needs, or upload a training plan or session brief, and the AI suggests sessions and trainers that fit. You can also request a trainer and we’ll match one for you.', /\b(ai|artificial intelligence|action plan)\b/i, 'orgs'],
    ['orgs', 'Can we upload a training matrix or planner?', 'Yes. The Free Training Assistant takes PDF, Word, Excel and CSV files. It shows what’s missing or due, then helps you find or set up the sessions.', /\b(matrix|planner)\b/i, 'orgs'],
    ['orgs', 'Can a trainer come to our venue?', 'Yes. Request a trainer, tell us where you are and how many people need training, and choose from the trainers who respond. Virtual sessions work the same way.', null, 'orgs'],
    ['orgs', 'Can we book places for several people at once?', 'Yes. Choose how many places you need, then add the names from your team list. Everyone gets their own confirmation and reminder.', null, 'orgs'],
    ['orgs', 'Can we offer our sessions to other organisations?', 'Yes. Create a session, choose Open session, and set a price in credits. We take a 10% platform fee on what you sell, and standard card fees apply.', null, 'orgs'],
    ['orgs', 'Can we track who is up to date?', 'Yes. Compliance reports show what’s done, due soon, booked, expired and missing, by person or team, and you can download them.', /\b(up to date|compliance|who('?s| is) (due|expired|missing|overdue))\b/i, 'orgs'],
    ['orgs', 'How does it help us get ready for an inspection?', 'Registers, assessments and certificates are kept together, so you can show who was trained, when and by whom. You can download a report for the whole team in one go.', /\b(inspection|audit|cqc|ofsted)\b/i, 'orgs'],
    ['orgs', 'Can we manage more than one site or team?', 'Yes. Put people in groups, give each group its own admin, and see every site together or one at a time.', null, 'orgs'],
    ['orgs', 'Does it work with the Vocational Training Hub?', 'Yes. Connect one or more Vocational Training Hub accounts to bring in your learners. Completed training and certificates are sent back to it.', /\b(vocational|training hub|vth)\b/i, 'orgs'],
    ['orgs trainers learners', 'How are trainers checked?', 'Trainers give three references and go through identity (KYC) and DBS checks. We also ask for qualifications, right to work and insurance documents. Our team reviews each profile before it goes live.', /\btrainers?\b.*\b(checked|vetted|dbs|kyc|verified|background)\b|\b(vetting|dbs|kyc|background checks?|how do you check trainers)\b/i, 'safety'],
    ['trainers', 'What do I need to apply as a trainer?', 'Tell us about your work, sectors and subjects, add your experience and qualifications, give three references, then upload your ID, DBS and insurance. The AI assistant can draft your profile from your CV.', null, 'trainers'],
    ['trainers', 'How much do trainers keep?', 'You set the price of your own session and keep 90% of the revenue. We take a 10% platform fee, and standard card fees apply. When an organisation hires you, the fee is agreed on the session.', /\b(how much (do|does|will|can) (i|you|trainers?) (keep|earn|make|take)|commission|percentage|your (fee|cut))\b/i, 'credits'],
    ['trainers', 'When do I get paid?', 'Your earnings are paid out within 30 days of the session being completed. Until then the money is held securely on the platform.', /\b(when (do|will|does) (i|we|trainers?) get paid|payouts?|paid out)\b/i, 'credits'],
    ['trainers', 'What does “first 10 sessions 0% fees” mean?', 'We don’t take our 10% platform fee on your first 10 sessions. Card fees and any add-ons, such as recording a virtual session, still apply.', /\b(0%|zero|no) fees\b|\bfirst 10 sessions\b/i, 'credits'],
    ['trainers', 'Is there a fee for card payments?', 'Yes. Standard, secure payment processing fees apply to card payments, on top of the platform fee.', /\b(card|transaction|processing) fees?\b/i, 'credits'],
    ['trainers', 'What is in the Trainer Subscription?', '10 sessions each month, all trainer tools and features, and booking, register and certificate management for £99 a month + VAT. You can upgrade or cancel at any time.', /\b(trainer subscription|£99)\b/i, 'credits'],
    ['trainers', 'Do unused subscription sessions roll over?', 'No. The 10 sessions in the Trainer Subscription are for that month only and do not roll over.', /\b(roll over|rollover|unused sessions?|allowances?)\b/i, 'credits'],
    ['trainers', 'Can I switch between Pay-As-You-Go and the subscription?', 'Yes. There’s no long-term contract. Upgrades start straight away, and cancelling takes effect at your next renewal date.', null, 'credits'],
    ['trainers', 'Can I record a virtual session?', 'Yes. Recording is an optional add-on for virtual sessions and costs extra. You’ll see the price before you add it.', /\brecord(ing|ed)?\b/i, 'trainers'],
    ['trainers', 'How do I find work?', 'The opportunities page lists sessions that need a trainer. AI Opportunity Match shows the ones near you, or online, that fit your experience. Apply in a couple of clicks.', /\b((find|get|looking for) (work|jobs?|clients|more bookings)|opportunit\w*)\b/i, 'trainers'],
    ['trainers', 'Can I refer another trainer?', 'Yes. Every trainer you refer pays 0% platform fees on their first 5 sessions. If you’re a trainer, you pay 0% platform fees on your next 3 sessions once they deliver their first one. Organisations get 3 free credits for internal sessions. Card fees and add-ons still apply.', /\b(refer|referral|referring)\b/i, 'trainers'],
    ['learners trainers orgs', 'Can I be a learner and a trainer?', 'Yes. Trainers and learners share one individual account. Any learner can apply to become a trainer, and every trainer can book training too.', /\b(both a learner and|learner and (a )?trainer|trainer and (a )?learner|become a trainer)\b/i, 'start'],
    ['learners', 'How do I get 50% off my first session?', 'Sign up as a learner and the offer comes off the first place you book. The full terms will be confirmed before launch.', /\b(50%|half price|discount)\b/i, 'credits'],
    ['learners', 'How do I join a virtual session?', 'We email you a joining link when you book, and remind you before it starts. You need a phone, tablet or computer with sound. There’s nothing to install.', /\b(join(ing)? (a |the )?(virtual|online)|joining link)\b/i, 'learners'],
    ['learners orgs', 'What is blended learning?', 'A mix of learning on your own and time with a trainer. For example, a short online course first, then a practical session. Use the Blended learning filter to find sessions like this.', /\bblended\b/i, 'learners'],
    ['learners orgs', 'Can I ask for captions, BSL or other support?', 'Yes. Use the Accessibility and Languages filters to find sessions that offer it, or tell the provider what you need when you book.', /\b(captions?|bsl|sign language|hearing loop|screen reader|wheelchair|accessib\w+)\b/i, 'learners'],
    ['learners', 'Is training available in other languages?', 'Yes. Sessions can be offered in many languages, including Welsh, Polish, French and Urdu, and with British Sign Language. Choose the language in the filters above the sessions.', /\b(languages?|welsh|polish|urdu)\b/i, 'learners'],
    ['learners', 'Can I work for more than one employer?', 'Yes. One login links to several employers or agencies, and you can see each organisation’s profile and the training they’ve booked for you.', /\b((more than one|several|multiple|two|different) (employers?|agenc\w+)|agency work)\b/i, 'learners'],
    ['learners', 'Do I keep my certificates if I change jobs?', 'Yes. Certificates belong to your own account, so they stay with you wherever you work.', /\b(change|changing|leave|new) jobs?\b/i, 'learners'],
    ['learners orgs trainers', 'How do certificates work?', 'When the trainer signs off the register, certificates are issued automatically. Each one has a renewal date and a code that an employer can check. You can download them as PDFs and share them.', /\b((how do|how does|when do i get|where (are|is|do i find)|download)( my| the)? certificates?|certificates? (work|issued|renewal)|renewal dates?)\b/i, 'learners'],
    ['learners', 'How do I know when to renew my training?', 'Your account shows the renewal date for every certificate, and we remind you before it runs out so you can book a refresher.', null, 'learners'],
    ['learners', 'Can I gift a place?', 'Yes. Add a place to your basket and tap “Make this a gift”. We’ll ask who it’s for when you book.', /\bgift/i, 'learners'],
    ['orgs learners', 'Can I check a certificate is real?', 'Yes. Enter the certificate code on the For learners page, or follow the learner’s certificate link. Try the example code BAT-7Q4K-2M9X.', /\bcertificate\b.*\b(real|genuine|fake|verify|valid|code)\b|\b(real|genuine|fake|verify|check)\b.*\bcertificate\b/i, 'safety'],
    ['orgs learners trainers', 'What if a session doesn’t go to plan?', 'Either party can raise a dispute at any time and discuss it directly with the other party. You can also ask Book A Trainer to review it at any time. Our team looks at both sides and makes a fair decision.', /\b(dispute|complain\w*|went wrong|goes wrong|go wrong|didn.?t go (well|to plan)|not go(ing)? to plan|unhappy with (a|the|my) session)\b/i, 'safety'],
    ['orgs learners trainers', 'Are payments protected?', 'Yes. We hold your payment in escrow and only release it once the trainer and buyer both confirm they’re satisfied with the session.', /\b(payments? (safe|secure|protected)|money.?protect\w*)\b/i, 'safety'],
    ['orgs learners trainers', 'What if someone is in danger?', 'Call 999 straight away. If you tell the chat something is urgent, it flags your message as a priority for our team.', /\b(danger|unsafe|at risk|emergency)\b/i, 'safety'],
    ['orgs learners trainers', 'How do you look after my data?', 'We only collect what we need to run your account and bookings. Learners choose whether organisations can see their contact details. Read the Privacy page for more.', /\b(data|privacy|gdpr|personal (information|details))\b/i, 'safety']
  ];
  BAT.FCAT = { all: 'All FAQs', orgs: 'Organisation FAQs', learners: 'Learner FAQs', trainers: 'Trainer FAQs' };
  BAT.FTOPIC = { start: 'Getting started', credits: 'Credits, plans and payments', orgs: 'Running training', trainers: 'Working as a trainer', learners: 'Learning and certificates', safety: 'Checks and safety' };
  BAT.FAQTOP = {
    orgs: ['What is a credit?', 'How are trainers checked?', 'Can we use our own trainers?', 'How do certificates work?', 'What if a session doesn’t go to plan?', 'Can I be a learner and a trainer?'],
    learners: ['What is a credit?', 'How do I get 50% off my first session?', 'How do I join a virtual session?', 'How do certificates work?', 'What happens if I cancel a booking?', 'Can I be a learner and a trainer?'],
    trainers: ['What is a credit?', 'How much do trainers keep?', 'When do I get paid?', 'What do I need to apply as a trainer?', 'What is in the Trainer Subscription?', 'Can I be a learner and a trainer?']
  };

  /* ---------- languages: every page can be read in any language Google Translate supports ----------
     Nothing is loaded from Google until someone picks a language other than English. */
  var CODES = 'en cy pl fr ur ar bn pa ro es pt it de so sq gu ta tr uk ru zh-CN zh-TW yo ig tl ' +
    'af ak am as ay az be bg bho bm bs ca ceb ckb co cs da doi dv ee el eo et eu fa fi fy ga gd gl gn gom ha haw hi hmn hr ht hu hy id ilo is iw ja jw ka kk km kn ko kri ku ky la lb lg ln lo lt lus lv mai mg mi mk ml mn mni-Mtei mr ms mt my ne nl no nso ny om or ps qu rw sa sd si sk sl sm sn sr st su sv sw te tg th ti tk ts tt ug uz vi xh yi zu';
  var FIX = { iw: 'he', jw: 'jv', 'zh-CN': 'zh-Hans', 'zh-TW': 'zh-Hant', 'mni-Mtei': 'mni' }, NAMES = { bho: 'Bhojpuri', ckb: 'Kurdish (Sorani)', doi: 'Dogri', gom: 'Konkani', hmn: 'Hmong', ilo: 'Ilocano', kri: 'Krio', lus: 'Mizo', mai: 'Maithili', mni: 'Meiteilon (Manipuri)', nso: 'Sepedi' };
  var LIST = null, cur = 'en', loaded = false;
  function nameIn(loc, c) { try { var n = new Intl.DisplayNames([loc], { type: 'language', fallback: 'none' }).of(c); return n || ''; } catch (e) { return ''; } }
  function list() {
    if (LIST) return LIST;
    LIST = CODES.split(' ').map(function (c) { var f = FIX[c] || c, en = NAMES[f] || nameIn('en', f) || c, n = nameIn(f, f) || en; return [c, n.charAt(0).toUpperCase() + n.slice(1), en]; });
    var top = LIST.slice(0, 25), rest = LIST.slice(25).sort(function (x, y) { return x[2].localeCompare(y[2]); });
    return (LIST = top.concat(rest));
  }
  function has(c) { return (' ' + CODES + ' ').indexOf(' ' + c + ' ') > -1; }
  function row(c) { return list().filter(function (x) { return x[0] === c; })[0] || list()[0]; }
  // the language is kept for later visits only when Preferences cookies are on; otherwise for this visit only
  function prefsOn() { var c = BAT.store.prefs().ck; return !!(c && c.pr); }
  function saveLang() {
    try { sessionStorage.setItem('bat_lang', cur); } catch (e) { }
    var p = BAT.store.prefs();
    if (prefsOn()) BAT.store.prefs({ lang: cur });
    else if (p.lang) { delete p.lang; BAT.store.set('bat_prefs', p, 182); }
  }
  BAT.keepLang = function () { saveLang(); };
  function gCookie(c) {
    var v = c === 'en' ? 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' : 'googtrans=/en/' + c + '; path=/';
    document.cookie = v; if (c === 'en') document.cookie = v + '; domain=.' + location.hostname;
  }
  function load(bad) {
    var fail = function () { loaded = false; cur = 'en'; gCookie('en'); saveLang(); show(); if (bad) bad('Translation isn’t available right now. Please check your connection and try again.'); };
    if (loaded) { var s = document.querySelector('select.goog-te-combo'); if (s && s.options.length) { s.value = cur; s.dispatchEvent(new Event('change')); } else setTimeout(function () { load(bad); }, 300); return; }
    loaded = true;
    var d = document.createElement('div'); d.id = 'gtx'; d.className = 'notranslate'; d.setAttribute('aria-hidden', 'true'); document.body.appendChild(d);
    window.batTranslate = function () { new window.google.translate.TranslateElement({ pageLanguage: 'en', autoDisplay: false }, 'gtx'); setTimeout(fit, 1500); setTimeout(fit, 4000); };
    var j = document.createElement('script'); j.src = 'https://translate.google.com/translate_a/element.js?cb=batTranslate'; j.onerror = fail; document.head.appendChild(j);
  }
  function setLang(code, bad) {
    var was = cur; cur = has(code) ? code : 'en'; saveLang(); gCookie(cur);
    if (cur === 'en') { if (loaded && was !== 'en') { location.reload(); return; } show(); return; }
    show(); load(bad);
  }
  BAT.lang = { list: list, name: function (c) { return row(c)[1]; }, en: function (c) { return row(c)[2]; }, cur: function () { return cur; }, set: setLang };
  // show the chosen language in the header, the phone menu and the strip under the header
  function show() {
    var hd = document.querySelector('header.hd'); if (!hd) return;
    document.querySelectorAll('[data-lng]').forEach(function (b) { var on = b.dataset.lng === cur; b.setAttribute('aria-pressed', on); b.classList.toggle('on', on); });
    var lb = document.querySelector('.lng-b'); if (lb) { lb.querySelector('span').textContent = cur.split('-')[0].toUpperCase(); lb.setAttribute('aria-label', 'Language: ' + row(cur)[2]); }
    var ms = document.querySelector('.m-lng select'); if (ms) ms.value = cur;
    var note = document.querySelector('.lng-note');
    if (cur === 'en') { if (note) note.remove(); }
    else {
      if (!note) { note = document.createElement('div'); note.className = 'lng-note'; note.setAttribute('role', 'status'); hd.parentNode.insertBefore(note, hd.nextSibling); }
      note.innerHTML = '<div class="wrap">' + GLOBE + '<span>This page is translated by Google Translate. The English version is the official one.</span><button type="button" class="notranslate" data-lng="en">English</button></div>';
    }
    fit();
  }
  var GLOBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>';
  function say(m) { var n = document.querySelector('.b-toast'); if (n) { n.textContent = m; n.classList.add('on'); setTimeout(function () { n.classList.remove('on'); }, 4500); } else window.alert(m); }
  function build() {
    var hd = document.querySelector('header.hd'); if (!hd) return;
    var act = hd.querySelector('.hd-a'), menu = hd.querySelector('#menu');
    var w = document.createElement('div'); w.className = 'lng notranslate'; w.setAttribute('translate', 'no');
    w.innerHTML = '<button type="button" class="lng-b" aria-haspopup="true" aria-expanded="false" aria-label="Language: English">' + GLOBE + '<span>EN</span></button><div class="lng-m" hidden><input type="search" placeholder="Search languages" aria-label="Search languages" autocomplete="off"><div class="lng-l"></div><small>Translation by Google</small></div>';
    act.insertBefore(w, act.firstChild);
    if (menu) {
      var m = document.createElement('div'); m.className = 'm-lng notranslate'; m.setAttribute('translate', 'no');
      m.innerHTML = '<label><b>Language</b><select>' + list().map(function (l) { return '<option value="' + l[0] + '">' + l[1] + (l[1] === l[2] ? '' : ' (' + l[2] + ')') + '</option>'; }).join('') + '</select></label>';
      menu.insertBefore(m, menu.querySelector('.m-act')); m.querySelector('select').addEventListener('change', function (e) { setLang(e.target.value, say); });
    }
    var btn = w.querySelector('.lng-b'), box = w.querySelector('.lng-m'), find = box.querySelector('input'), rows = box.querySelector('.lng-l');
    function fill() { var q = find.value.trim().toLowerCase(), l = list().filter(function (x) { return !q || (x[0] + ' ' + x[1] + ' ' + x[2]).toLowerCase().indexOf(q) > -1; }); rows.innerHTML = l.map(function (x) { return '<button type="button" class="' + (x[0] === cur ? 'on' : '') + '" aria-pressed="' + (x[0] === cur) + '" data-lng="' + x[0] + '"><b lang="' + x[0] + '">' + x[1] + '</b>' + (x[1] === x[2] ? '' : '<i>' + x[2] + '</i>') + '</button>'; }).join('') || '<p>No language found. Try the English name.</p>'; }
    function shut(focus) { if (box.hidden) return; box.hidden = true; btn.setAttribute('aria-expanded', 'false'); if (focus) btn.focus(); }
    btn.addEventListener('click', function (e) { e.stopPropagation(); var o = box.hidden; box.hidden = !o; btn.setAttribute('aria-expanded', o); if (o) { find.value = ''; fill(); find.focus(); } });
    find.addEventListener('input', fill);
    box.addEventListener('keydown', function (e) {
      var b = Array.prototype.slice.call(rows.querySelectorAll('button')), i = b.indexOf(document.activeElement);
      if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && b.length) { e.preventDefault(); b[(i + (e.key === 'ArrowDown' ? 1 : b.length - 1)) % b.length].focus(); }
      if (e.key === 'Escape') { e.stopPropagation(); shut(true); }
    });
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-lng]');
      if (b) { setLang(b.dataset.lng, say); if (b.closest('.lng-m')) shut(true); return; }
      if (!e.target.closest('.lng')) shut();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) shut(true); }, true);
  }
  // a translated menu can be longer: first tighten it (hd-t), then give it its own row (hd-2), and only then use the phone menu (hd-c)
  function fit() {
    var root = document.documentElement, hi = document.querySelector('.hd-i'); if (!hi) return;
    root.classList.remove('hd-c', 'hd-t', 'hd-2'); if (cur === 'en' || window.innerWidth <= 1000) return;
    function over() {
      var a = hi.querySelector('.hd-a'), m = hi.querySelector('#menu');
      return hi.scrollWidth > hi.clientWidth + 1 || (m && m.scrollWidth > m.clientWidth + 1) || (a && a.getBoundingClientRect().right > window.innerWidth) || Array.prototype.some.call(hi.querySelectorAll('#menu>a,.dd-w>button,.hd-a>*'), function (e) { return e.getBoundingClientRect().height > 60; });
    }
    if (!over()) return; root.classList.add('hd-t');
    if (!over()) return; root.classList.add('hd-2');
    if (over()) { root.classList.remove('hd-t', 'hd-2'); root.classList.add('hd-c'); }
  }
  var ft; window.addEventListener('resize', function () { cancelAnimationFrame(ft); ft = requestAnimationFrame(fit); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  // read straight away, so the dashboards can ask for the language before the page is drawn
  (function () { var p = BAT.store.prefs(), s = null; try { s = sessionStorage.getItem('bat_lang'); } catch (e) { } s = s || (prefsOn() && p.lang) || 'en'; cur = has(s) ? s : 'en'; })();
  function start() { build(); show(); gCookie(cur); if (cur !== 'en') load(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
/* example text in the Request a trainer pop-up */
(function () {
  var ph = { what: 'e.g. Medication refresher for our night staff', email: 'e.g. you@example.org' };
  function fill() { document.querySelectorAll('.b-ov .b-form').forEach(function (f) { if (f.elements.what) Object.keys(ph).forEach(function (k) { var e = f.elements[k]; if (e && !e.placeholder) e.placeholder = ph[k]; }); }); }
  function on() { new MutationObserver(fill).observe(document.body, { childList: true }); }
  if (document.body) on(); else document.addEventListener('DOMContentLoaded', on);
})();

/* FAQs: only one answer open at a time in each list, across all tabs */
document.addEventListener('toggle', function (e) {
  var d = e.target; if (!d.open || d.tagName !== 'DETAILS') return;
  var l = d.closest('.ac'); if (!l) return;
  var box = l.closest('section') || l;
  Array.prototype.forEach.call(box.querySelectorAll('details[open]'), function (x) { if (x !== d) x.open = false; });
}, true);

/* footer menus open and close on phones (480px and below); wider screens show them in full */
(function () {
  var mq = window.matchMedia('(max-width:480px)');
  function set() {
    Array.prototype.forEach.call(document.querySelectorAll('.ft-g>div:not(.ft-b)'), function (d) {
      var h = d.querySelector('h4'); if (!h) return;
      var b = h.querySelector('button');
      if (mq.matches && !b) {
        b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-expanded', 'false');
        var s = document.createElement('span'); while (h.firstChild) s.appendChild(h.firstChild); b.appendChild(s); h.appendChild(b);
        b.addEventListener('click', function () { b.setAttribute('aria-expanded', String(d.classList.toggle('on'))); });
        d.classList.add('ft-ac');
      } else if (!mq.matches && b) {
        var t = b.firstChild; while (t.firstChild) h.appendChild(t.firstChild); h.removeChild(b); d.classList.remove('ft-ac', 'on');
      }
    });
  }
  function on() { set(); mq.addEventListener('change', set); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', on); else on();
})();
