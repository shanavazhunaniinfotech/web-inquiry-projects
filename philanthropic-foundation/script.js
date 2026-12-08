(function () {
  'use strict';
  var doc = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Sticky header ---------- */
  var header = document.getElementById('header');
  function onScrollHeader() { header.classList.toggle('is-solid', window.scrollY > 40); }
  onScrollHeader();

  /* ---------- Hero parallax ---------- */
  var heroMedia = document.querySelector('.hero__media');
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      onScrollHeader();
      if (heroMedia && !reduce) {
        var y = Math.min(window.scrollY, window.innerHeight);
        heroMedia.style.transform = 'translate3d(0,' + (y * 0.28) + 'px,0)';
      }
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  function setMenu(open) {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  }
  burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); burger.focus(); } });
  window.addEventListener('resize', function () { if (window.innerWidth > 1220 && nav.classList.contains('is-open')) setMenu(false); });

  /* ---------- Active menu link ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav__list a'));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);

  /* ---------- Count-up ---------- */
  var locale = 'en-US';
  function fmt(n) { return Math.round(n).toLocaleString(locale); }
  function countUp(el) {
    var target = +el.dataset.count, suffix = el.dataset.suffix || '';
    el.dataset.done = '1';
    if (reduce) { el.textContent = fmt(target) + suffix; return; }
    var start = null, dur = 2200;
    function step(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(target * eased) + (p === 1 ? suffix : '');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- Reveal + counters + progress via IntersectionObserver ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        if (el.classList.contains('reveal')) el.classList.add('is-in');
        if (el.dataset.count) countUp(el);
        if (el.classList.contains('progress')) {
          var pct = Math.min(100, (+el.dataset.raised / +el.dataset.goal) * 100);
          el.querySelector('.progress__bar span').style.width = pct + '%';
        }
        io.unobserve(el);
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal, [data-count], .progress').forEach(function (el) { io.observe(el); });

    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('is-current', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { navIo.observe(s); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-in'); });
    document.querySelectorAll('[data-count]').forEach(countUp);
  }

  /* ---------- EN | FR ---------- */
  var FR = {
    skip: 'Aller au contenu',
    logoSub: 'Fondation',
    navAbout: 'À propos', navPrograms: 'Programmes', navProjects: 'Projets', navEvents: 'Événements',
    navNews: 'Actualités', navPartners: 'Partenaires', navInvolved: 'Agir', navContact: 'Contact',
    donate: 'Faire un don',
    heroEyebrow: 'Éducation · Santé · Afrique &amp; États-Unis',
    heroTitle: 'Chaque enfant mérite d’apprendre.<br><em>Chaque famille mérite des soins.</em>',
    heroSub: 'Nous ouvrons l’accès à des écoles et des cliniques de qualité, pour que les communautés d’Afrique puissent s’épanouir.',
    heroDiscover: 'Découvrir nos actions',
    scroll: 'Défiler',
    introEyebrow: 'Notre mission',
    introTitle: 'Les chances d’une vie ne devraient pas dépendre du lieu de naissance.',
    introText: 'Notre Fondation travaille avec des responsables locaux, des écoles et des soignants pour offrir une éducation et des soins de qualité aux communautés qui en ont le plus besoin. Nous finançons des solutions durables, mesurons chaque résultat et partageons nos enseignements avec nos partenaires en Afrique et aux États-Unis.',
    introLink: 'Notre approche',
    introBadge: 'ans d’engagement',
    focusEyebrow: 'Nos programmes',
    focusTitle: 'Deux domaines. Un impact durable.',
    eduTitle: 'Éducation',
    eduText: 'Nous construisons des salles de classe, formons des enseignants, fournissons du matériel pédagogique et finançons des bourses, pour que les jeunes terminent leurs études et choisissent leur avenir.',
    healthTitle: 'Santé',
    healthText: 'Nous équipons des cliniques, accompagnons les mères et les nouveau-nés, formons des agents de santé communautaires et apportons des soins mobiles aux villages isolés.',
    learnMore: 'En savoir plus',
    impactEyebrow: 'Notre impact en chiffres',
    impactTitle: 'Des résultats mesurables.',
    stat1: 'Élèves soutenus', stat2: 'Patients soignés', stat3: 'Communautés touchées', stat4: 'Pays d’intervention',
    projEyebrow: 'Projets phares', projTitle: 'Notre action sur le terrain.', projAll: 'Tous les projets',
    tagEdu: 'Éducation', tagHealth: 'Santé',
    p1Title: 'Centres d’apprentissage numérique',
    p1Text: 'Des salles informatiques et des mentors formés qui préparent les jeunes aux études supérieures et à l’emploi.',
    p2Title: 'Cliniques mère-enfant',
    p2Text: 'Des accouchements sûrs, des vaccinations et un soutien nutritionnel dans les centres de santé ruraux.',
    p3Title: 'Bourses pour les filles',
    p3Text: 'Un accompagnement complet pour des filles talentueuses, du secondaire à l’université.',
    viewProject: 'Voir le projet',
    founderEyebrow: 'Message de notre fondateur',
    founderQuote: '« Quand un enfant apprend à lire et qu’une mère accouche en sécurité, c’est toute une communauté qui avance. C’est l’avenir que nous construisons, ensemble. »',
    founderRole: 'Fondateur et Président',
    founderLink: 'Lire le message complet',
    evEyebrow: 'Événements et campagnes', evTitle: 'Rejoignez-nous, sur place et en ligne.', evAll: 'Tous les événements',
    mMar: 'Mars', mMay: 'Mai', mSep: 'Sept',
    e1Title: 'Gala annuel de bienfaisance', e2Title: 'Forum des leaders de la santé', e3Title: 'Course pour l’éducation 10 km',
    raisedOf: 'collectés sur', register: 'S’inscrire',
    partEyebrow: 'Partenaires et mécènes', partTitle: 'La confiance d’institutions du monde entier.',
    newsEyebrow: 'Actualités et médias', newsTitle: 'Récits du terrain.', newsAll: 'Toutes les actualités',
    n1Date: '28 novembre 2026', n1Title: 'Un nouveau laboratoire accélère le diagnostic dans les cliniques rurales',
    n2Date: '12 novembre 2026', n2Title: 'Dix nouvelles écoles ouvrent leurs portes cette année',
    n3Date: '30 octobre 2026', n3Title: 'Notre rapport d’impact annuel est disponible',
    readMore: 'Lire la suite',
    invEyebrow: 'Agir avec nous', invTitle: 'Le changement commence avec des personnes comme vous.',
    invText: 'Offrez votre temps, vos compétences ou votre réseau. Chaque contribution aide un enfant à apprendre et une famille à rester en bonne santé.',
    invVol: 'Devenir bénévole', invPartner: 'Devenir partenaire',
    nlTitle: 'Restez informé.', nlText: 'Recevez nos actualités, nos récits et nos invitations. Une fois par mois, pas plus.',
    nlLabel: 'Adresse e-mail', nlPh: 'Votre adresse e-mail', nlBtn: 'S’abonner',
    footDesc: 'Une fondation internationale pour une éducation et des soins de qualité en Afrique, présente aux États-Unis.',
    footLinks: 'Liens rapides', footContact: 'Contact', footAfrica: 'Bureau Afrique', footUS: 'Bureau États-Unis',
    copyright: 'Notre Fondation. Tous droits réservés.', privacy: 'Politique de confidentialité', terms: 'Conditions'
  };
  var MSG = {
    en: { ok: 'Thank you. You are now subscribed.', bad: 'Please enter a valid email address.' },
    fr: { ok: 'Merci. Votre inscription est confirmée.', bad: 'Veuillez saisir une adresse e-mail valide.' }
  };
  var EN = {};
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var k = el.dataset.i18n; if (!(k in EN)) EN[k] = el.innerHTML;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(function (el) { EN[el.dataset.i18nPh] = el.placeholder; });

  var current = 'en';
  function applyLang(lang, animate) {
    var dict = lang === 'fr' ? FR : EN;
    function swap() {
      document.querySelectorAll('[data-i18n]').forEach(function (el) {
        var v = dict[el.dataset.i18n]; if (v != null) el.innerHTML = v;
      });
      document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
        var v = dict[el.dataset.i18nPh]; if (v != null) el.placeholder = v;
      });
      doc.lang = lang;
      locale = lang === 'fr' ? 'fr-FR' : 'en-US';
      document.querySelectorAll('[data-count][data-done]').forEach(function (el) {
        el.textContent = fmt(+el.dataset.count) + (el.dataset.suffix || '');
      });
      document.querySelectorAll('.lang__btn').forEach(function (b) {
        var on = b.dataset.lang === lang;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      var msg = document.getElementById('nlMsg'); msg.textContent = ''; msg.className = 'newsletter__msg';
      current = lang;
      doc.classList.remove('is-switching');
    }
    if (animate && !reduce) { doc.classList.add('is-switching'); setTimeout(swap, 250); } else { swap(); }
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }
  document.querySelectorAll('.lang__btn').forEach(function (b) {
    b.addEventListener('click', function () { if (b.dataset.lang !== current) applyLang(b.dataset.lang, true); });
  });
  var saved = null; try { saved = localStorage.getItem('lang'); } catch (e) {}
  if (saved === 'fr') applyLang('fr', false);

  /* ---------- Newsletter ---------- */
  var form = document.getElementById('nlForm');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var input = document.getElementById('nlEmail');
    var msg = document.getElementById('nlMsg');
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
    msg.className = 'newsletter__msg' + (ok ? '' : ' is-error');
    msg.textContent = MSG[current][ok ? 'ok' : 'bad'];
    input.setAttribute('aria-invalid', String(!ok));
    if (ok) form.reset(); else input.focus();
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
