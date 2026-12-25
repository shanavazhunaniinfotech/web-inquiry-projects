/* Book A Trainer, Design 2: shared by the v2 home and every v2 page (loaded before script.js).
   - BAT.FAQ: the one FAQ list, used by the FAQs page and by the chat
   - BAT.store: the two cookies the Cookies page lists (bat_basket 7 days, bat_prefs 6 months)
   - the language selector (English, Cymraeg, Français, Polski) in the header and the phone menu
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
  // [topic, question, answer, the distinctive words the chat needs before it gives this answer]
  BAT.FAQ = [
    ['start', 'What is Book A Trainer?', 'A UK marketplace for training in care, support and education. Organisations find checked trainers and book places, trainers fill their diary, and learners keep every certificate in one place.', /\b(what('?s| is) (book a trainer|bat|this (site|service|platform|website))|what (do|does) (you|book a trainer) do)\b/i],
    ['start', 'Who can use it?', 'Organisations (care providers, schools, nurseries, councils, charities and more), freelance trainers, and learners. Trainers and learners share one individual account.', /\b(who (can use|is it for|uses) (it|this|book a trainer)?|who('?s| is) (it|this|book a trainer) for|who can (join|sign up))\b/i],
    ['start', 'Do I need an account to look around?', 'No. You can browse sessions, trainers and prices without an account. You only need one to book, list a session or keep certificates.', /\b(look around|browse|without (an |signing up|logging in)|need an account|have to (sign up|register))\b/i],
    ['start', 'Is there help if I get stuck?', 'Yes. The chat button is on every page. The AI Training Assistant answers straight away, and our team picks up anything it can’t answer, Monday to Friday, 9am to 5pm.', /\b(stuck|is there (any )?help|where can i get help|office hours|opening hours)\b/i],
    ['credits', 'What is a credit?', 'Credits pay for everything on Book A Trainer: places on sessions, extra listings and internal training. One credit is £20. You can see your balance and history at any time.', /\b(what('?s| is| are) (a |one )?credits?|how (do|does) credits? work|how much (is|are) (a |one )?credits?|credits? worth)\b/i],
    ['credits', 'How do I buy credits?', 'Choose how many you need and pay by card. Credits go into your balance straight away. Prices on this site exclude VAT, and you get a VAT invoice for every payment.', /\b((buy|purchase|top up|pay for|get more) (more |some )?credits?|vat invoice)\b/i],
    ['credits', 'What do the plans include?', 'Starter is free with 3 public and 3 internal listings a month. Professional is £30 a month + VAT with 10 public and 12 internal listings, and extra listings for 1 credit each. Unlimited is £99 a month + VAT with no limit on listings.', /\b(plans?|pricing|subscriptions?)\b.*\b(include|included|cost|price|differ|difference|compare|get)\b|\b(what('?s| is) (in|included in) (each|the|a) plan|starter plan|professional plan|unlimited plan)\b/i],
    ['credits', 'When do listing allowances reset?', 'On the same day each month. Unused listings don’t roll over. Upgrades start straight away; downgrades and cancelling take effect at your renewal date.', /\b(allowances?|roll over|rollover|unused listings?|listings? reset|reset (each|every) month)\b/i],
    ['credits', 'Do credits expire?', 'Not in this prototype. The final rule will be confirmed before launch and shown before you buy.', /\bcredits?\b.*\b(expire|expiry|run out|valid for|last)\b|\b(expire|expiry)\b.*\bcredits?\b/i],
    ['orgs', 'Can we use our own trainers?', 'Yes. Add your internal trainers, assign them to a session and choose who attends. You can also open spare places to other organisations.', /\b((own|internal|in.?house) trainers?|our own staff to train)\b/i],
    ['orgs', 'Can the AI find a trainer for us?', 'Yes. Describe what your team needs, or upload an action plan, and the AI suggests sessions and trainers that fit. You can also request a trainer and we’ll match one for you.', /\b(ai|artificial intelligence|action plan)\b/i],
    ['orgs', 'Can we track who is up to date?', 'Yes. Compliance reports show what’s done, due soon, booked, expired and missing, by person or team, and you can download them.', /\b(up to date|compliance|who('?s| is) (due|expired|missing|overdue))\b/i],
    ['orgs', 'Does it work with the Vocational Training Hub?', 'Yes. Connect one or more Vocational Training Hub accounts to bring in your learners. Completed training and certificates are sent back to it.', /\b(vocational|training hub|vth)\b/i],
    ['trainers', 'How are trainers checked?', 'Trainers give three references and go through identity (KYC) and DBS checks. We also ask for qualifications, right to work and insurance documents. Our team reviews each profile before it goes live.', /\btrainers?\b.*\b(checked|vetted|dbs|kyc|verified|background)\b|\b(vetting|dbs|kyc|background checks?|how do you check trainers)\b/i],
    ['trainers', 'How much do trainers keep?', 'When you offer your own session, you set the price and keep 90% of it. When an organisation hires you, the fee is agreed on the session.', /\b(how much (do|does|will|can) (i|you|trainers?) (keep|earn|make|take)|commission|percentage|get paid|your (fee|cut))\b/i],
    ['trainers', 'How do I find work?', 'The opportunities page lists sessions that need a trainer. AI Opportunity Match shows the ones near you, or online, that fit your experience. Apply in a couple of clicks.', /\b((find|get|looking for) (work|jobs?|clients|more bookings)|opportunit\w*)\b/i],
    ['trainers', 'Can I refer another trainer?', 'Yes. Invite them, and when they join you both get free credits. The number of credits will be confirmed before launch.', /\b(refer|referral|referring)\b/i],
    ['learners', 'Can I be a learner and a trainer?', 'Yes. Trainers and learners share one individual account. Any learner can apply to become a trainer, and every trainer can book training too.', /\b(both a learner and|learner and (a )?trainer|trainer and (a )?learner|become a trainer)\b/i],
    ['learners', 'Can I work for more than one employer?', 'Yes. One login links to several employers or agencies, and you can see each organisation’s profile and the training they’ve booked for you.', /\b((more than one|several|multiple|two|different) (employers?|agenc\w+|organisations?)|agency work)\b/i],
    ['learners', 'Can I gift a place?', 'Yes. Add a place to your basket and tap “Make this a gift”. We’ll ask who it’s for when you book.', /\bgift/i],
    ['learners', 'How do certificates work?', 'When the trainer signs off the register, certificates are issued automatically. Each one has a renewal date and a code that an employer can check. You can download them as PDFs and share them.', /\b((how do|how does|when do i get|where (are|is|do i find)|download)( my| the)? certificates?|certificates? (work|issued|renewal)|renewal dates?)\b/i],
    ['safety', 'What if a session doesn’t go to plan?', 'Raise a dispute on the session and agree a fair outcome together. If you can’t, pass it to Book A Trainer. It also moves to us automatically after 7 days with no reply.', /\b(dispute|complain\w*|went wrong|goes wrong|go wrong|didn.?t go (well|to plan)|not go(ing)? to plan|unhappy with (a|the|my) session)\b/i],
    ['safety', 'What if someone is in danger?', 'Call 999 straight away. If you tell the chat something is urgent, it flags your message as a priority for our team.', /\b(danger|unsafe|at risk|emergency)\b/i],
    ['safety', 'How do you look after my data?', 'We only collect what we need to run your account and bookings. Learners choose whether organisations can see their contact details. Read the Privacy page for more.', /\b(data|privacy|gdpr|personal (information|details))\b/i],
    ['safety', 'Can I check a certificate is real?', 'Yes. Enter the certificate code on the For learners page, or follow the learner’s certificate link. Try the example code BAT-7Q4K-2M9X.', /\bcertificate\b.*\b(real|genuine|fake|verify|valid|code)\b|\b(real|genuine|fake|verify|check)\b.*\bcertificate\b/i]
  ];
  BAT.FCAT = { all: 'All', start: 'Getting started', credits: 'Credits and plans', orgs: 'Organisations', trainers: 'Trainers', learners: 'Learners', safety: 'Safety and disputes' };

  /* ---------- language selector ---------- */
  // Header and footer only, keyed by the English text. Page text stays in English, with a "Translation coming" note.
  var LANGS = [['en', 'English', 'EN', 'en-GB'], ['cy', 'Cymraeg', 'CY', 'cy'], ['fr', 'Français', 'FR', 'fr'], ['pl', 'Polski', 'PL', 'pl']];
  var T = {
    cy: {
      'Find training': 'Hyfforddiant', 'Who it’s for': 'I bwy mae e', 'Organisations': 'Sefydliadau', 'Find trainers and keep your team up to date': 'Dod o hyd i hyfforddwyr a chadw eich tîm yn gyfredol',
      'Trainers': 'Hyfforddwyr', 'Offer sessions and get paid': 'Cynnig sesiynau a chael eich talu', 'Learners': 'Dysgwyr', 'Book places and keep every certificate': 'Archebu lleoedd a chadw pob tystysgrif',
      'How it works': 'Sut mae’n gweithio', 'Plans': 'Cynlluniau', 'FAQs': 'Cwestiynau', 'Sign in': 'Mewngofnodi', 'Get started': 'Dechrau', 'Language': 'Iaith',
      'The UK’s training marketplace for care, support and education.': 'Marchnad hyfforddiant y DU ar gyfer gofal, cymorth ac addysg.', 'New sessions by email': 'Sesiynau newydd drwy e-bost', 'Sign up': 'Cofrestru', 'Your email': 'Eich e-bost',
      'Book': 'Archebu', 'Request a trainer': 'Gofyn am hyfforddwr', 'Gift a place': 'Rhoi lle yn anrheg', 'Plans and credits': 'Cynlluniau a chredydau', 'Accounts': 'Cyfrifon', 'Refer a trainer': 'Argymell hyfforddwr',
      'Help': 'Help', 'Contact us': 'Cysylltu â ni', 'How we check trainers': 'Sut rydym yn gwirio hyfforddwyr', 'If something goes wrong': 'Os aiff rhywbeth o’i le', 'About us': 'Amdanom ni',
      '© 2026 Book A Trainer · Photos: Pexels': '© 2026 Book A Trainer · Lluniau: Pexels', 'Privacy': 'Preifatrwydd', 'Terms': 'Telerau', 'Cookies': 'Cwcis', 'Accessibility': 'Hygyrchedd',
      note: 'Cyfieithiad ar y ffordd: dim ond y ddewislen a’r troedyn sydd yn Gymraeg am y tro.'
    },
    fr: {
      'Find training': 'Formations', 'Who it’s for': 'Pour qui', 'Organisations': 'Organisations', 'Find trainers and keep your team up to date': 'Trouvez des formateurs et gardez votre équipe à jour',
      'Trainers': 'Formateurs', 'Offer sessions and get paid': 'Proposez des sessions et soyez payé', 'Learners': 'Apprenants', 'Book places and keep every certificate': 'Réservez des places et gardez tous vos certificats',
      'How it works': 'Comment ça marche', 'Plans': 'Offres', 'FAQs': 'FAQ', 'Sign in': 'Se connecter', 'Get started': 'Commencer', 'Language': 'Langue',
      'The UK’s training marketplace for care, support and education.': 'La place de marché de la formation au Royaume-Uni pour le soin, l’accompagnement et l’éducation.', 'New sessions by email': 'Nouvelles sessions par e-mail', 'Sign up': 'S’inscrire', 'Your email': 'Votre e-mail',
      'Book': 'Réserver', 'Request a trainer': 'Demander un formateur', 'Gift a place': 'Offrir une place', 'Plans and credits': 'Offres et crédits', 'Accounts': 'Comptes', 'Refer a trainer': 'Recommander un formateur',
      'Help': 'Aide', 'Contact us': 'Nous contacter', 'How we check trainers': 'Comment nous vérifions les formateurs', 'If something goes wrong': 'En cas de problème', 'About us': 'À propos',
      '© 2026 Book A Trainer · Photos: Pexels': '© 2026 Book A Trainer · Photos : Pexels', 'Privacy': 'Confidentialité', 'Terms': 'Conditions', 'Cookies': 'Cookies', 'Accessibility': 'Accessibilité',
      note: 'Traduction à venir : seuls le menu et le pied de page sont en français pour l’instant.'
    },
    pl: {
      'Find training': 'Znajdź szkolenie', 'Who it’s for': 'Dla kogo', 'Organisations': 'Organizacje', 'Find trainers and keep your team up to date': 'Znajduj trenerów i dbaj o aktualne szkolenia zespołu',
      'Trainers': 'Trenerzy', 'Offer sessions and get paid': 'Oferuj sesje i zarabiaj', 'Learners': 'Uczestnicy', 'Book places and keep every certificate': 'Rezerwuj miejsca i przechowuj wszystkie certyfikaty',
      'How it works': 'Jak to działa', 'Plans': 'Plany', 'FAQs': 'FAQ', 'Sign in': 'Zaloguj się', 'Get started': 'Zacznij', 'Language': 'Język',
      'The UK’s training marketplace for care, support and education.': 'Brytyjski rynek szkoleń dla opieki, wsparcia i edukacji.', 'New sessions by email': 'Nowe sesje e-mailem', 'Sign up': 'Zapisz się', 'Your email': 'Twój e-mail',
      'Book': 'Rezerwuj', 'Request a trainer': 'Poproś o trenera', 'Gift a place': 'Podaruj miejsce', 'Plans and credits': 'Plany i kredyty', 'Accounts': 'Konta', 'Refer a trainer': 'Poleć trenera',
      'Help': 'Pomoc', 'Contact us': 'Kontakt', 'How we check trainers': 'Jak sprawdzamy trenerów', 'If something goes wrong': 'Gdy coś pójdzie nie tak', 'About us': 'O nas',
      '© 2026 Book A Trainer · Photos: Pexels': '© 2026 Book A Trainer · Zdjęcia: Pexels', 'Privacy': 'Prywatność', 'Terms': 'Regulamin', 'Cookies': 'Pliki cookie', 'Accessibility': 'Dostępność',
      note: 'Tłumaczenie w przygotowaniu: na razie po polsku są tylko menu i stopka.'
    }
  };
  var GLOBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>';
  var texts = [], phs = [], cur = 'en';

  function collect() {
    ['header.hd', 'footer.ft'].forEach(function (sel) {
      var root = document.querySelector(sel); if (!root) return;
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n;
      while ((n = w.nextNode())) { var t = n.nodeValue.trim(); if (t && T.pl[t]) texts.push({ n: n, en: n.nodeValue, k: t }); }
      root.querySelectorAll('[placeholder]').forEach(function (i) { if (T.pl[i.placeholder]) phs.push({ el: i, k: i.placeholder }); });
    });
  }
  // the language is kept for later visits only when Preferences cookies are on; otherwise for this visit only
  function prefsOn() { var c = BAT.store.prefs().ck; return !!(c && c.pr); }
  function saveLang() {
    try { sessionStorage.setItem('bat_lang', cur); } catch (e) { }
    var p = BAT.store.prefs();
    if (prefsOn()) BAT.store.prefs({ lang: cur });
    else if (p.lang) { delete p.lang; BAT.store.set('bat_prefs', p, 182); }
  }
  BAT.keepLang = function () { saveLang(); };
  function apply(code, save) {
    var d = T[code] || {}; cur = T[code] ? code : 'en';
    texts.forEach(function (x) { x.n.nodeValue = d[x.k] ? x.en.replace(x.k, d[x.k]) : x.en; });
    phs.forEach(function (x) { x.el.placeholder = d[x.k] || x.k; });
    var L = LANGS.filter(function (l) { return l[0] === cur; })[0];
    ['header.hd', 'footer.ft'].forEach(function (s) { var r = document.querySelector(s); if (r) r.setAttribute('lang', L[3]); });
    document.querySelectorAll('[data-lng]').forEach(function (b) { var on = b.dataset.lng === cur; b.setAttribute('aria-checked', on); b.classList.toggle('on', on); });
    var lb = document.querySelector('.lng-b'); if (lb) { lb.querySelector('span').textContent = L[2]; lb.setAttribute('aria-label', 'Language: ' + L[1]); }
    var ml = document.querySelector('.m-lng b'); if (ml) ml.textContent = d.Language || 'Language';
    var note = document.querySelector('.lng-note');
    if (cur === 'en') { if (note) note.remove(); }
    else {
      if (!note) { note = document.createElement('div'); note.className = 'lng-note'; note.setAttribute('role', 'status'); var hd = document.querySelector('header.hd'); hd.parentNode.insertBefore(note, hd.nextSibling); }
      note.setAttribute('lang', L[3]); note.innerHTML = '<div class="wrap">' + GLOBE + '<span>' + d.note + '</span><button type="button" data-lng="en">English</button></div>';
    }
    if (save) saveLang();
    fit();
  }
  function build() {
    var hd = document.querySelector('header.hd'); if (!hd) return;
    var act = hd.querySelector('.hd-a'), menu = hd.querySelector('#menu');
    var items = LANGS.map(function (l) { return '<button type="button" role="menuitemradio" aria-checked="false" data-lng="' + l[0] + '" lang="' + l[3] + '">' + l[1] + '</button>'; }).join('');
    var w = document.createElement('div'); w.className = 'lng';
    w.innerHTML = '<button type="button" class="lng-b" aria-haspopup="true" aria-expanded="false" aria-label="Language: English">' + GLOBE + '<span>EN</span></button><div class="lng-m" role="menu" aria-label="Language" hidden>' + items + '</div>';
    act.insertBefore(w, act.firstChild);
    if (menu) { var m = document.createElement('div'); m.className = 'm-lng'; m.setAttribute('role', 'group'); m.setAttribute('aria-label', 'Language'); m.innerHTML = '<b>Language</b><div>' + items.replace(/ role="menuitemradio"/g, '').replace(/aria-checked/g, 'aria-pressed') + '</div>'; menu.insertBefore(m, menu.querySelector('.m-act')); }
    var btn = w.querySelector('.lng-b'), list = w.querySelector('.lng-m');
    function shut(focus) { if (list.hidden) return; list.hidden = true; btn.setAttribute('aria-expanded', 'false'); if (focus) btn.focus(); }
    btn.addEventListener('click', function (e) { e.stopPropagation(); var o = list.hidden; list.hidden = !o; btn.setAttribute('aria-expanded', o); if (o) { var on = list.querySelector('.on') || list.querySelector('button'); on.focus(); } });
    list.addEventListener('keydown', function (e) {
      var b = Array.prototype.slice.call(list.querySelectorAll('button')), i = b.indexOf(document.activeElement);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); b[(i + (e.key === 'ArrowDown' ? 1 : b.length - 1)) % b.length].focus(); }
      if (e.key === 'Escape') { e.stopPropagation(); shut(true); }
      if (e.key === 'Tab') shut();
    });
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-lng]');
      if (b) { apply(b.dataset.lng, true); if (b.closest('.lng-m')) shut(true); return; }
      if (!e.target.closest('.lng')) shut();
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !list.hidden) shut(true); }, true);
  }
  // if the translated menu can't fit on one line, switch the header to the phone menu layout (html.hd-c)
  function fit() {
    var root = document.documentElement, hi = document.querySelector('.hd-i'); if (!hi) return;
    root.classList.remove('hd-c'); if (cur === 'en' || window.innerWidth <= 1080) return;
    var over = hi.scrollWidth > hi.clientWidth + 1 || Array.prototype.some.call(hi.querySelectorAll('#menu>a,.dd-w>button,.hd-a>*'), function (e) { return e.getBoundingClientRect().height > 60; });
    var a = hi.querySelector('.hd-a'); if (a && a.getBoundingClientRect().right > window.innerWidth) over = true;
    root.classList.toggle('hd-c', over);
  }
  var ft; window.addEventListener('resize', function () { cancelAnimationFrame(ft); ft = requestAnimationFrame(fit); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  function start() { build(); collect(); var p = BAT.store.prefs(), s = null; try { s = sessionStorage.getItem('bat_lang'); } catch (e) { } apply(s || (prefsOn() && p.lang) || 'en', false); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
