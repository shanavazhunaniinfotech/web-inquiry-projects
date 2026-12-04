/* SK Steel — Concept C "Rolling Mill" */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem('skc-' + k)); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem('skc-' + k, JSON.stringify(v)); } catch (e) {} }
  };
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- i18n ---------------- */
  var FR = {
    skip: 'Aller au contenu', logoSub: 'Acier au Canada',
    navProducts: 'Produits', navProcess: 'Fabrication', navYard: 'Cour et livraison', navOrdering: 'Commander', navContact: 'Contact',
    ctaQuote: 'Demander un prix',
    heroEyebrow: 'Fournisseur d’acier canadien · CSA et ASTM',
    heroH: 'Laminé aux normes.<br><span>Livré au chantier.</span>',
    heroLead: 'Armature, poutres, profilés creux, cornières, plaques et barres plates en tailles métriques et impériales. Envoyez-nous votre liste et recevez une soumission claire, par écrit.',
    heroCta1: 'Demander une soumission', heroCta2: 'Voir les produits', heroUnits: 'Métrique et impérial',
    pauseMotion: 'Pause animation', playMotion: 'Lancer l’animation',
    tk1: 'Armature 10M–35M', tk2: 'Poutres à ailes larges', tk3: 'Profilés creux (HSS)', tk4: 'Cornières égales', tk5: 'Plaques d’acier', tk6: 'Barres plates', tk7: 'Métrique et impérial',
    prodEyebrow: '01 · Produits', prodH: 'Six gammes. Des specs claires.',
    prodLead: 'Chaque fiche indique la nuance, la norme et les tailles offertes. Ajoutez des articles à votre liste et envoyez-la en une seule fois.',
    metric: 'Métrique', imperial: 'Impérial',
    p1: 'Barres d’armature', p2: 'Poutres à ailes larges', p3: 'Profilés creux (HSS)', p4: 'Cornières égales', p5: 'Plaques d’acier', p6: 'Barres plates',
    grade: 'Nuance', standard: 'Norme', sizes: 'Tailles', lengths: 'Longueurs', walls: 'Parois', thickness: 'Épaisseur', sheets: 'Formats',
    addQuote: 'Ajouter à la liste',
    prodNote: 'Une taille manque ? Demandez-nous. La gamme, les nuances et les longueurs affichées sont en cours de confirmation avec SK Steel.',
    procEyebrow: '02 · Comment votre acier est fabriqué', procH: 'De la billette au camion, en sept étapes.',
    procLead: 'Suivez une barre d’armature le long de la ligne. Chaque étape s’allume au passage de l’acier.',
    s1: 'Chauffer', s2: 'Laminer', s3: 'Refroidir', s4: 'Couper', s5: 'Lier', s6: 'Tester', s7: 'Charger',
    procNote: 'Animation illustrative. Elle pourra être remplacée par de vraies images de l’usine une fois le procédé confirmé avec SK Steel.',
    yardEyebrow: '03 · Cour et livraison', yardH: 'En stock dans notre cour. Livré dans la vôtre.',
    yardLead: 'L’acier est entreposé à l’abri, levé par pont roulant et chargé directement sur le camion. Il arrive droit, propre et le jour convenu.',
    y1h: 'Livraison ou cueillette', y1t: 'Livraison par plateau sur votre chantier, ou cueillette à la cour.',
    y2h: 'Lié et étiqueté', y2t: 'Chaque paquet porte la nuance, la taille et le numéro de coulée.',
    y3h: 'Documents inclus', y3t: 'Certificats d’usine disponibles pour chaque commande.',
    craneCap: 'Pont roulant déplaçant une poutre du stock au camion. Peut être remplacé par une vidéo de la cour.',
    ph1: 'Photo de votre cour', ph2: 'Photo du pont roulant / chargement', ph3: 'Photo de votre camion de livraison',
    certH: 'Certifications', certT: 'Ajoutez ici les vrais certificats de SK Steel (par exemple CWB ou ISO 9001) une fois confirmés.',
    ordEyebrow: '04 · Commander', ordH: 'Trois étapes. Aucun compte requis.',
    o1h: 'Envoyez votre liste', o1t: 'Appelez, écrivez ou utilisez le formulaire. Une liste de coupe, des plans ou simplement tailles et quantités, tout convient.',
    o2h: 'Recevez une soumission', o2t: 'Nous confirmons par écrit nuances, tailles, prix et date de livraison. Aucune surprise.',
    o3h: 'Livré ou ramassé', o3t: 'Nous livrons sur votre chantier ou vous passez à la cour, documents inclus.',
    qEyebrow: '05 · Demander une soumission', qH: 'Dites-nous ce qu’il vous faut.',
    qLead: 'Une courte liste suffit pour commencer. Sameer ou l’équipe vous répondra avec une soumission écrite.',
    cPhone: 'Téléphone', cEmail: 'Courriel', cYard: 'Cour', cYardV: 'Adresse à confirmer', cHours: 'Heures', cHoursV: 'Heures à confirmer',
    fromList: 'Depuis votre liste', edit: 'Modifier',
    fName: 'Nom', fCompany: 'Entreprise <i>(facultatif)</i>', fPhone: 'Téléphone', fEmail: 'Courriel',
    fContactHint: 'Téléphone ou courriel, comme vous préférez.',
    fProduct: 'Produit principal', optChoose: 'Choisir…', optMixed: 'Commande mixte',
    fPostal: 'Code postal de livraison', fMsg: 'Tailles, quantités et autres détails',
    fMsgPh: 'ex. 40 pcs 15M x 12 m, 6 pcs W250x33 x 9 m, requis vendredi',
    fFile: 'Joindre des plans ou une liste de coupe (facultatif)',
    fSend: 'Envoyer la demande', fPrivacy: 'Vos coordonnées servent uniquement à répondre à cette demande.',
    okH: 'Merci, demande reçue.', okT: 'Nous vous enverrons une soumission écrite. Pour une urgence, appelez le (905) 555-0142.',
    ftrAbout: 'Armature et acier de construction aux normes CSA et ASTM, en tailles métriques et impériales.',
    ftrProducts: 'Produits', ftrContact: 'Contact',
    ftrDraft: 'Concept C « Laminoir ». Coordonnées, produits et procédé à confirmer.',
    viewA: 'Voir la version A', viewB: 'Voir la version B',
    call: 'Appeler', list: 'Liste',
    dKicker: 'Liste de soumission', dEmpty: 'Votre liste est vide. Ajoutez des produits et nous les chiffrerons ensemble.',
    dHow: 'Comment le recevoir ?', delivery: 'Livraison au chantier', pickup: 'Cueillette à la cour',
    dNote: 'Aucun prix en ligne. Vous recevez une soumission ferme, par écrit, sans engagement.',
    keep: 'Continuer'
  };
  var JS = {
    en: {
      yourList: 'Your list', reqQuote: 'Request quote', reqQuoteN: 'Request quote · {n} item{s}',
      upsWith: 'Often added with {x}', upsStart: 'Popular to start with', add: '+ Add', added: 'Added to your list',
      remove: 'Remove', size: 'Size', qty: 'Quantity', unit: 'Unit', svc: 'Service, priced in your quote',
      errName: 'Please add your name.', errContact: 'Please add a phone number or email so we can reply.',
      errWhat: 'Tell us what you need, or add items to your quote list.', sending: 'Sending…',
      listOpen: 'Open quote list, {n} items', u: { pcs: 'pcs', bundles: 'bundles', t: 'tonnes', sheets: 'sheets', coils: 'coils', boxes: 'boxes' },
      stage: [
        'The steel billet is heated in a reheating furnace until it glows and is soft enough to shape.',
        'Roll stands squeeze the hot billet longer and thinner, and the last stand presses in the ribs.',
        'The bar cools in a controlled way, which sets its strength and grade.',
        'A hot shear cuts the bar to stock length.',
        'Bars are counted, bundled and strapped, with a tag showing grade, size and heat number.',
        'Samples are tested for strength and bend. Results go on the mill test report.',
        'The bundle is craned onto the truck and delivered to your site, or kept ready for pickup.'
      ]
    },
    fr: {
      yourList: 'Votre liste', reqQuote: 'Demander une soumission', reqQuoteN: 'Demander une soumission · {n} article{s}',
      upsWith: 'Souvent ajouté avec : {x}', upsStart: 'Pour commencer', add: '+ Ajouter', added: 'Ajouté à votre liste',
      remove: 'Retirer', size: 'Taille', qty: 'Quantité', unit: 'Unité', svc: 'Service, chiffré dans votre soumission',
      errName: 'Veuillez indiquer votre nom.', errContact: 'Ajoutez un téléphone ou un courriel pour que nous puissions répondre.',
      errWhat: 'Dites-nous ce qu’il vous faut, ou ajoutez des articles à votre liste.', sending: 'Envoi…',
      listOpen: 'Ouvrir la liste, {n} articles', u: { pcs: 'pcs', bundles: 'paquets', t: 'tonnes', sheets: 'feuilles', coils: 'rouleaux', boxes: 'boîtes' },
      stage: [
        'La billette d’acier est chauffée au four jusqu’à rougir et devenir assez malléable pour être formée.',
        'Les cages de laminoir allongent et amincissent la billette ; la dernière imprime les crénelures.',
        'La barre refroidit de façon contrôlée, ce qui fixe sa résistance et sa nuance.',
        'Une cisaille à chaud coupe la barre à la longueur standard.',
        'Les barres sont comptées, liées et cerclées, avec une étiquette : nuance, taille et numéro de coulée.',
        'Des échantillons sont testés en traction et en pliage. Les résultats figurent au certificat d’usine.',
        'Le paquet est levé sur le camion et livré sur votre chantier, ou prêt pour la cueillette.'
      ]
    }
  };
  var lang = store.get('lang') === 'fr' ? 'fr' : 'en';
  var EN = {};
  $$('[data-i18n]').forEach(function (el) { var k = el.getAttribute('data-i18n'); if (!(k in EN)) EN[k] = el.innerHTML; });
  $$('[data-i18n-ph]').forEach(function (el) { EN[el.getAttribute('data-i18n-ph')] = el.getAttribute('placeholder'); });
  EN.playMotion = 'Play motion';
  function tx(k) { return lang === 'fr' && FR[k] != null ? FR[k] : EN[k]; }
  function t(k, vars) {
    var s = JS[lang][k];
    if (vars) Object.keys(vars).forEach(function (v) { s = s.replace('{' + v + '}', vars[v]); });
    return s;
  }
  function applyLang() {
    root.lang = lang === 'fr' ? 'fr-CA' : 'en-CA';
    $$('[data-i18n]').forEach(function (el) { var v = tx(el.getAttribute('data-i18n')); if (v != null) el.innerHTML = v; });
    $$('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', tx(el.getAttribute('data-i18n-ph'))); });
    $$('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === lang); });
    renderList(); setStageCopy(); syncMotionBtns();
  }
  $$('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { lang = b.dataset.lang; store.set('lang', lang); applyLang(); });
  });

  /* ---------------- units ---------------- */
  var units = store.get('units') === 'imperial' ? 'imperial' : 'metric';
  function applyUnits() {
    root.setAttribute('data-units', units);
    $$('button[data-units]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.units === units); });
    renderList();
  }
  $$('button[data-units]').forEach(function (b) {
    b.addEventListener('click', function () { units = b.dataset.units; store.set('units', units); applyUnits(); });
  });

  /* ---------------- mobile nav ---------------- */
  var burger = $('.burger'), mnav = $('#mnav');
  burger.addEventListener('click', function () {
    var open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', open); mnav.hidden = !open;
  });
  $$('#mnav a').forEach(function (a) { a.addEventListener('click', function () { burger.setAttribute('aria-expanded', 'false'); mnav.hidden = true; }); });

  /* ---------------- real footage swap ---------------- */
  $$('[data-video-src]').forEach(function (box) {
    var src = box.getAttribute('data-video-src'); if (!src) return;
    var v = document.createElement('video');
    v.src = src; v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true; v.setAttribute('playsinline', '');
    if (box.dataset.videoPoster) v.poster = box.dataset.videoPoster;
    if (box.classList.contains('hero__art')) { box.innerHTML = ''; box.appendChild(v); }
    else if (box.classList.contains('line')) { var cam = $('.line__cam', box); cam.innerHTML = ''; cam.appendChild(v); box.classList.add('has-video'); }
    else { var svg = $('svg', box); if (svg) svg.replaceWith(v); }
  });

  /* ---------------- motion control ---------------- */
  var userPaused = !!store.get('paused');
  var paused = reduced || userPaused;
  var mill = $('.mill');
  function syncMotionBtns() {
    $$('[data-motion-toggle]').forEach(function (b) {
      b.setAttribute('aria-pressed', paused);
      var s = b.querySelector('[data-i18n]');
      s.setAttribute('data-i18n', paused ? 'playMotion' : 'pauseMotion'); s.textContent = tx(paused ? 'playMotion' : 'pauseMotion');
    });
  }
  function applyMotion() {
    root.classList.toggle('paused', paused);
    if (mill && mill.pauseAnimations) { paused ? mill.pauseAnimations() : mill.unpauseAnimations(); }
    syncMotionBtns();
    if (paused) stopLine(); else { startLine(); startSparks(); }
  }
  $$('[data-motion-toggle]').forEach(function (b) {
    b.addEventListener('click', function () { userPaused = !paused; paused = userPaused; store.set('paused', userPaused); applyMotion(); });
  });

  /* ---------------- hero sparks ---------------- */
  var canvas = $('.sparks'), ctx = canvas && canvas.getContext('2d');
  var sparks = [], origins = [], floorY = 0, heroVisible = true, raf = 0, dpr = 1;
  function measure() {
    if (!canvas || !mill) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    var r = canvas.getBoundingClientRect();
    canvas.width = r.width * dpr; canvas.height = r.height * dpr;
    var m = mill.getScreenCTM(); if (!m) return;
    var pt = mill.createSVGPoint();
    origins = $$('[data-spark]', mill).map(function (c) {
      pt.x = +c.getAttribute('cx'); pt.y = +c.getAttribute('cy');
      var p = pt.matrixTransform(m); return { x: p.x - r.left, y: p.y - r.top };
    });
    pt.x = 0; pt.y = 352; floorY = pt.matrixTransform(m).y - r.top;
  }
  function tick() {
    raf = 0;
    if (paused || !heroVisible) return;
    var w = canvas.width / dpr, h = canvas.height / dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    origins.forEach(function (o, i) {
      var n = Math.random() < .55 ? 2 + (i === 0 ? 1 : 0) : 0;
      for (var k = 0; k < n; k++) {
        var top = Math.random() < .5;
        sparks.push({ x: o.x + 6, y: o.y + (top ? 0 : 6), vx: 1 + Math.random() * 6.5 - (Math.random() < .15 ? 6 : 0), vy: -(1 + Math.random() * 4.5), life: 0, max: 35 + Math.random() * 50, hue: 28 + Math.random() * 20 });
      }
    });
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    for (var i = sparks.length - 1; i >= 0; i--) {
      var s = sparks[i];
      s.vy += .17; s.vx *= .992; s.x += s.vx; s.y += s.vy; s.life++;
      if (s.y > floorY && s.vy > 0) { s.y = floorY; s.vy *= -.35; s.vx *= .6; }
      var a = 1 - s.life / s.max;
      if (a <= 0 || s.x > w + 20) { sparks.splice(i, 1); continue; }
      ctx.strokeStyle = 'hsla(' + s.hue + ',100%,' + (60 + a * 25) + '%,' + a + ')';
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - s.vx * 2.2, s.y - s.vy * 2.2); ctx.stroke();
    }
    if (sparks.length > 600) sparks.splice(0, sparks.length - 600);
    raf = requestAnimationFrame(tick);
  }
  function startSparks() { if (ctx && !raf && !paused && heroVisible) raf = requestAnimationFrame(tick); }
  if (canvas) {
    measure();
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { measure(); fitCam(); }, 120); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; if (heroVisible) startSparks(); }).observe(canvas);
    }
    if (paused && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  /* ---------------- factory line ---------------- */
  var lineEl = $('.line'), prod = $('.prod'), lineSvg = $('.line__svg'), cam = $('.line__cam');
  var X = [100, 300, 500, 700, 900, 1100, 1300], FORM = [0, 1, 2, 3, 4, 4, -1], STAGE_MS = 2600;
  var stage = 0, lineTimer = 0, loadTimer = 0, lineVisible = true;
  var stBtns = $$('[data-stage]'), stations = $$('.st'), truck = $('.st--truck');
  if (lineEl) lineEl.style.setProperty('--stage-ms', STAGE_MS + 'ms');
  function fitCam() {
    if (!lineSvg || !cam) return;
    var sw = lineSvg.getBoundingClientRect().width, cw = cam.clientWidth;
    if (sw <= cw + 2) { lineSvg.style.transform = ''; return; }
    var target = X[stage] * (sw / 1400) - cw / 2;
    target = Math.max(0, Math.min(sw - cw, target));
    lineSvg.style.transform = 'translateX(' + (-target) + 'px)';
  }
  function setStageCopy() {
    var n = $('[data-stage-n]'), tt = $('[data-stage-t]'); if (!n) return;
    n.textContent = '0' + (stage + 1) + ' / 07'; tt.textContent = JS[lang].stage[stage];
  }
  function showStage(i, instant) {
    if (!prod) return;
    clearTimeout(loadTimer);
    var wrap = i === 0 && stage === 6;
    stage = i;
    if (wrap || instant) {
      prod.classList.add('snap'); truck.classList.add('reset'); truck.classList.remove('go');
      prod.style.transform = 'translateX(' + X[i] + 'px)';
      void prod.getBoundingClientRect();
      prod.classList.remove('snap'); truck.classList.remove('reset');
    }
    if (i !== 6) { truck.classList.remove('go'); }
    var f = FORM[i];
    prod.style.transform = 'translateX(' + X[i] + 'px)';
    $$('.prod__f', prod).forEach(function (g) { g.classList.toggle('on', +g.dataset.f === (f < 0 ? 4 : f)); });
    if (i === 6) {
      loadTimer = setTimeout(function () {
        $$('.prod__f', prod).forEach(function (g) { g.classList.remove('on'); });
        truck.classList.add('go');
      }, paused ? 0 : 900);
    }
    stations.forEach(function (s) { s.classList.toggle('on', +s.dataset.st === i); });
    stBtns.forEach(function (b) {
      var k = +b.dataset.stage;
      b.classList.remove('on'); b.classList.toggle('done', k < i);
      b.setAttribute('aria-current', k === i ? 'step' : 'false');
    });
    var cur = stBtns[i]; void cur.offsetWidth; cur.classList.add('on');
    setStageCopy(); fitCam();
  }
  function stopLine() { clearTimeout(lineTimer); lineTimer = 0; }
  function startLine() {
    stopLine();
    if (paused || !lineVisible || !prod) return;
    lineTimer = setTimeout(function () { showStage((stage + 1) % 7); startLine(); }, STAGE_MS);
  }
  if (prod) {
    stBtns.forEach(function (b) {
      b.addEventListener('click', function () { showStage(+b.dataset.stage, Math.abs(+b.dataset.stage - stage) > 1); startLine(); });
    });
    showStage(0, true);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { lineVisible = e[0].isIntersecting; lineVisible ? startLine() : stopLine(); }, { threshold: .15 }).observe(lineEl);
    }
  }

  /* ---------------- quote list (side cart) ---------------- */
  var SVGS = {};
  $$('.pcard').forEach(function (c) { SVGS[c.dataset.id] = $('.pcard__vis svg', c).outerHTML; });
  SVGS.tiewire = '<svg viewBox="0 0 120 80"><circle class="acc" cx="60" cy="40" r="26"/><circle class="acc" cx="60" cy="40" r="18"/><circle class="acc" cx="60" cy="40" r="10"/></svg>';
  SVGS.chairs = '<svg viewBox="0 0 120 80"><path class="acc" d="M34 66l14-40h24l14 40M44 40h32"/><rect class="acc-h" x="40" y="20" width="40" height="6"/></svg>';
  SVGS.cutbend = '<svg viewBox="0 0 120 80"><path class="acc" d="M22 58h40a16 16 0 0 0 16-16V16"/><path class="acc-h" d="M84 24l14-8v8z"/></svg>';
  SVGS.baseplate = '<svg viewBox="0 0 120 80"><rect class="acc" x="30" y="12" width="60" height="56"/><circle class="acc" cx="42" cy="24" r="4"/><circle class="acc" cx="78" cy="24" r="4"/><circle class="acc" cx="42" cy="56" r="4"/><circle class="acc" cx="78" cy="56" r="4"/></svg>';
  SVGS.capplate = '<svg viewBox="0 0 120 80"><rect class="acc" x="36" y="16" width="48" height="48"/><rect class="acc-h" x="36" y="16" width="48" height="6"/></svg>';
  SVGS.cutlength = '<svg viewBox="0 0 120 80"><rect class="acc" x="14" y="36" width="92" height="10"/><path class="acc-h" d="M58 14h6v54h-6z"/></svg>';

  var CAT = {
    rebar: { k: 'p1', g: 'CSA G30.18 · 400W / 500W', sz: [['10M', '#3'], ['15M', '#5'], ['20M', '#6'], ['25M', '#8'], ['30M', '#9'], ['35M', '#11']], u: ['pcs', 'bundles', 't'], ups: ['tiewire', 'chairs', 'cutbend'] },
    wbeam: { k: 'p2', g: 'CSA G40.21 350W · ASTM A992', sz: [['W150', 'W6'], ['W200', 'W8'], ['W250', 'W10'], ['W310', 'W12'], ['W360', 'W14'], ['W410', 'W16'], ['W460', 'W18'], ['W530', 'W21'], ['W610', 'W24']], u: ['pcs', 't'], ups: ['baseplate', 'cutlength', 'angle'] },
    hss: { k: 'p3', g: 'CSA G40.21 350W · ASTM A500 C', sz: [['HSS 51×51', 'HSS 2×2'], ['HSS 76×76', 'HSS 3×3'], ['HSS 102×102', 'HSS 4×4'], ['HSS 152×152', 'HSS 6×6'], ['HSS 203×203', 'HSS 8×8'], ['HSS 254×254', 'HSS 10×10'], ['HSS 305×305', 'HSS 12×12']], u: ['pcs', 't'], ups: ['capplate', 'baseplate', 'cutlength'] },
    angle: { k: 'p4', g: 'CSA G40.21 300W · ASTM A36', sz: [['L25×25', 'L1×1'], ['L38×38', 'L1½×1½'], ['L51×51', 'L2×2'], ['L76×76', 'L3×3'], ['L102×102', 'L4×4'], ['L152×152', 'L6×6']], u: ['pcs', 't'], ups: ['flat', 'cutlength', 'plate'] },
    plate: { k: 'p5', g: 'CSA G40.21 350W · ASTM A572 50', sz: [['6.4 mm', '1/4″'], ['9.5 mm', '3/8″'], ['12.7 mm', '1/2″'], ['19 mm', '3/4″'], ['25.4 mm', '1″'], ['50.8 mm', '2″']], u: ['sheets', 't'], ups: ['baseplate', 'flat', 'angle'] },
    flat: { k: 'p6', g: 'CSA G40.21 300W · ASTM A36', sz: [['6 × 51 mm', '1/4″ × 2″'], ['10 × 76 mm', '3/8″ × 3″'], ['13 × 102 mm', '1/2″ × 4″'], ['19 × 152 mm', '3/4″ × 6″']], u: ['pcs', 't'], ups: ['angle', 'plate', 'cutlength'] },
    tiewire: { n: ['Rebar tie wire', 'Fil d’attache'], d: ['16 ga, black annealed coils', 'Calibre 16, recuit noir'], u: ['coils', 'boxes'] },
    chairs: { n: ['Rebar chairs & bolsters', 'Chaises et supports'], d: ['Keep rebar at the right cover', 'Maintiennent l’enrobage'], u: ['pcs', 'boxes'] },
    cutbend: { n: ['Cut & bend to schedule', 'Coupe et pliage'], d: ['From your bar bending schedule', 'Selon votre liste de pliage'], svc: true },
    baseplate: { n: ['Base plates', 'Plaques d’assise'], d: ['Cut and drilled to your detail', 'Coupées et percées selon vos plans'], u: ['pcs'] },
    capplate: { n: ['HSS cap plates', 'Plaques de fermeture HSS'], d: ['Sized to your sections', 'Selon vos profilés'], u: ['pcs'] },
    cutlength: { n: ['Cut to length', 'Coupe sur mesure'], d: ['Exact lengths, ready to install', 'Longueurs exactes, prêtes à poser'], svc: true }
  };
  var START = ['rebar', 'wbeam', 'hss'];
  function nameOf(id) { var c = CAT[id]; return c.k ? tx(c.k) : c.n[lang === 'fr' ? 1 : 0]; }
  function descOf(id) { var c = CAT[id]; return c.k ? c.g : c.d[lang === 'fr' ? 1 : 0]; }

  var list = Array.isArray(store.get('list')) ? store.get('list').filter(function (it) { return it && CAT[it.id]; }) : [];
  var ship = store.get('ship') === 'pickup' ? 'pickup' : 'delivery';
  var postal = store.get('postal') || '';
  var lastAdded = list.length ? list[list.length - 1].id : null;
  function save() { store.set('list', list); }
  var itemsEl = $('[data-items]'), upsEl = $('[data-ups]');

  function addItem(id, src) {
    var ex = list.filter(function (it) { return it.id === id; })[0];
    if (ex) { if (!CAT[id].svc) ex.qty += 1; }
    else list.push({ uid: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), id: id, size: 0, qty: CAT[id].svc ? 1 : (CAT[id].k ? 10 : 1), unit: (CAT[id].u || ['pcs'])[0] });
    lastAdded = id; save(); renderList();
    var btn = $('.listbtn'); btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump');
    if (src && src.classList.contains('pcard__add')) { src.classList.add('added'); }
    toast(t('added') + ': ' + nameOf(id));
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function renderList() {
    if (!itemsEl) return;
    var n = list.length;
    $$('[data-count]').forEach(function (el) { el.textContent = n; });
    var lb = $('.listbtn'); lb.classList.toggle('has', n > 0); lb.setAttribute('aria-label', t('listOpen', { n: n }));
    $('[data-drawer-title]').textContent = t('yourList');
    $('[data-empty]').hidden = n > 0;
    $('[data-ship]').hidden = n === 0;
    var send = $('[data-send-list]'); send.disabled = n === 0;
    $('[data-send-label]').textContent = n ? t('reqQuoteN', { n: n, s: n > 1 ? 's' : '' }) : t('reqQuote');
    var ui = units === 'imperial' ? 1 : 0;
    itemsEl.innerHTML = list.map(function (it, idx) {
      var c = CAT[it.id], ctl = '';
      if (c.svc) ctl = '<p class="ditem__g">' + esc(t('svc')) + '</p>';
      else {
        if (c.sz) ctl += '<select data-f="size" aria-label="' + esc(t('size')) + '">' + c.sz.map(function (s, i) { return '<option value="' + i + '"' + (i === it.size ? ' selected' : '') + '>' + esc(s[ui]) + '</option>'; }).join('') + '</select>';
        ctl += '<span class="qty"><button type="button" data-f="dec" aria-label="−1">−</button><input data-f="qty" inputmode="numeric" value="' + it.qty + '" aria-label="' + esc(t('qty')) + '"><button type="button" data-f="inc" aria-label="+1">+</button></span>';
        if (c.u.length > 1) ctl += '<select data-f="unit" aria-label="' + esc(t('unit')) + '">' + c.u.map(function (u) { return '<option value="' + u + '"' + (u === it.unit ? ' selected' : '') + '>' + esc(JS[lang].u[u]) + '</option>'; }).join('') + '</select>';
        else ctl += '<span class="ditem__g" style="align-self:center">' + esc(JS[lang].u[c.u[0]]) + '</span>';
      }
      return '<li data-uid="' + it.uid + '"><div class="ditem__vis"><i>' + ('0' + (idx + 1)).slice(-2) + '</i>' + SVGS[it.id] + '</div>' +
        '<div><p class="ditem__h">' + esc(nameOf(it.id)) + '</p><p class="ditem__g">' + esc(descOf(it.id)) + '</p><div class="ditem__ctl">' + ctl + '</div></div>' +
        '<button type="button" class="ditem__rm" data-f="rm">' + esc(t('remove')) + '</button></li>';
    }).join('');
    // upsells
    var inList = list.map(function (i) { return i.id; }), ups = [];
    var seed = lastAdded && inList.indexOf(lastAdded) > -1 ? [lastAdded].concat(inList) : inList;
    seed.forEach(function (id) { (CAT[id].ups || []).forEach(function (u) { if (inList.indexOf(u) < 0 && ups.indexOf(u) < 0) ups.push(u); }); });
    var title;
    if (!n) { ups = START.slice(); title = t('upsStart'); }
    else title = t('upsWith', { x: nameOf(seed[0]).toLowerCase() });
    ups = ups.slice(0, 3);
    $('[data-ups-wrap]').hidden = ups.length === 0;
    $('[data-ups-title]').textContent = title;
    upsEl.innerHTML = ups.map(function (id) {
      return '<li class="dup"><div class="dup__vis">' + SVGS[id] + '</div><div><b>' + esc(nameOf(id)) + '</b><small>' + esc(descOf(id)) + '</small></div><button type="button" data-up="' + id + '">' + esc(t('add')) + '</button></li>';
    }).join('');
    $$('.seg [data-ship-opt]').forEach(function (b) { b.setAttribute('aria-checked', b.dataset.shipOpt === ship); });
    $('[data-postal-wrap]').hidden = ship !== 'delivery';
    var pi = $('[data-postal]'); if (document.activeElement !== pi) pi.value = postal;
    $$('.pcard').forEach(function (c) { $('.pcard__add', c).classList.toggle('added', inList.indexOf(c.dataset.id) > -1); });
    renderFormList();
  }

  itemsEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-f]'); if (!b) return;
    var li = b.closest('li'), it = list.filter(function (x) { return x.uid === li.dataset.uid; })[0]; if (!it) return;
    var f = b.dataset.f;
    if (f === 'rm') { list = list.filter(function (x) { return x !== it; }); save(); renderList(); var c = $('.drawer__x'); c && c.focus(); return; }
    if (f === 'inc') it.qty = Math.min(9999, it.qty + 1);
    if (f === 'dec') it.qty = Math.max(1, it.qty - 1);
    if (f === 'inc' || f === 'dec') { $('input[data-f=qty]', li).value = it.qty; save(); renderFormList(); }
  });
  itemsEl.addEventListener('change', function (e) {
    var el = e.target, li = el.closest('li'); if (!li) return;
    var it = list.filter(function (x) { return x.uid === li.dataset.uid; })[0]; if (!it) return;
    if (el.dataset.f === 'size') it.size = +el.value;
    if (el.dataset.f === 'unit') it.unit = el.value;
    if (el.dataset.f === 'qty') { it.qty = Math.max(1, Math.min(9999, parseInt(el.value, 10) || 1)); el.value = it.qty; }
    save(); renderFormList();
  });
  upsEl.addEventListener('click', function (e) { var b = e.target.closest('[data-up]'); if (b) addItem(b.dataset.up); });
  $$('[data-add]').forEach(function (b) { b.addEventListener('click', function () { addItem(b.dataset.add, b); openList(b); }); });
  $$('.seg [data-ship-opt]').forEach(function (b) { b.addEventListener('click', function () { ship = b.dataset.shipOpt; store.set('ship', ship); renderList(); }); });
  function fmtPostal(v) { v = v.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6); return v.length > 3 ? v.slice(0, 3) + ' ' + v.slice(3) : v; }
  $('[data-postal]').addEventListener('input', function (e) { postal = fmtPostal(e.target.value); e.target.value = postal; store.set('postal', postal); });
  $('#quoteForm [name=postal]').addEventListener('input', function (e) { e.target.value = fmtPostal(e.target.value); });

  /* drawer open/close + focus trap */
  var drawer = $('#drawer'), scrim = $('.scrim'), lastFocus = null;
  function openList(from) {
    lastFocus = from || document.activeElement;
    scrim.hidden = false; drawer.hidden = false;
    requestAnimationFrame(function () { scrim.classList.add('in'); drawer.classList.add('in'); });
    document.body.style.overflow = 'hidden';
    setTimeout(function () { $('.drawer__x').focus(); }, 60);
  }
  function closeList(noFocus) {
    scrim.classList.remove('in'); drawer.classList.remove('in');
    document.body.style.overflow = '';
    setTimeout(function () { scrim.hidden = true; drawer.hidden = true; }, 450);
    if (!noFocus && lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$('[data-open-list]').forEach(function (b) { b.addEventListener('click', function () { openList(b); }); });
  $$('[data-close-list]').forEach(function (b) { b.addEventListener('click', function () { closeList(); }); });
  document.addEventListener('keydown', function (e) {
    if (drawer.hidden) return;
    if (e.key === 'Escape') { closeList(); return; }
    if (e.key !== 'Tab') return;
    var f = $$('button:not([disabled]),input,select,a[href]', drawer).filter(function (el) { return el.offsetParent !== null; });
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  $('[data-send-list]').addEventListener('click', function () {
    closeList(true);
    var form = $('#quoteForm');
    if (ship === 'delivery' && postal) form.postal.value = postal;
    var ids = list.map(function (i) { return i.id; }).filter(function (id) { return CAT[id].k; });
    var uniq = ids.filter(function (v, i) { return ids.indexOf(v) === i; });
    form.product.selectedIndex = uniq.length === 1 ? ['rebar', 'wbeam', 'hss', 'angle', 'plate', 'flat'].indexOf(uniq[0]) + 1 : (uniq.length ? 7 : 0);
    $('#quote').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    setTimeout(function () { form.name.focus({ preventScroll: true }); }, reduced ? 0 : 700);
  });

  /* ---------------- form ---------------- */
  function lineText(it) {
    var c = CAT[it.id], ui = units === 'imperial' ? 1 : 0;
    if (c.svc) return nameOf(it.id);
    return nameOf(it.id) + (c.sz ? ' · ' + c.sz[it.size][ui] : '') + ' · ' + it.qty + ' ' + JS[lang].u[it.unit];
  }
  function renderFormList() {
    var box = $('[data-form-list]'); if (!box) return;
    box.hidden = list.length === 0;
    $('[data-form-items]').innerHTML = list.map(function (it) {
      var parts = lineText(it).split(' · '); return '<li><b>' + esc(parts.shift()) + '</b><span>' + esc(parts.join(' · ')) + '</span></li>';
    }).join('');
  }
  var form = $('#quoteForm'), err = $('[data-form-err]');
  var fileIn = $('input[type=file]', form);
  fileIn.addEventListener('change', function () { $('[data-file-name]').textContent = Array.prototype.map.call(fileIn.files, function (f) { return f.name; }).join(', '); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var msg = '';
    $$('[aria-invalid]', form).forEach(function (el) { el.removeAttribute('aria-invalid'); });
    if (!form.name.value.trim()) { msg = t('errName'); form.name.setAttribute('aria-invalid', 'true'); }
    else if (!form.phone.value.trim() && !/^\S+@\S+\.\S+$/.test(form.email.value.trim())) { msg = t('errContact'); form.phone.setAttribute('aria-invalid', 'true'); }
    else if (!form.message.value.trim() && !list.length && !form.product.value) { msg = t('errWhat'); form.message.setAttribute('aria-invalid', 'true'); }
    if (msg) { err.textContent = msg; err.hidden = false; var bad = $('[aria-invalid]', form); bad && bad.focus(); return; }
    err.hidden = true;
    var fd = new FormData(form);
    fd.append('quote_list', list.map(lineText).join('\n'));
    fd.append('delivery', ship); fd.append('units', units); fd.append('language', lang);
    var done = function () {
      var ok = $('[data-form-ok]'); ok.hidden = false; ok.focus();
      list = []; save(); renderList();
    };
    var endpoint = form.getAttribute('data-endpoint');
    if (endpoint) {
      var btn = $('button[type=submit]', form); btn.disabled = true; btn.textContent = t('sending');
      fetch(endpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } }).then(done, done);
    } else done();
  });

  /* ---------------- toast ---------------- */
  var toastEl = $('[data-toast]'), toastT;
  function toast(s) { toastEl.textContent = s; toastEl.classList.add('in'); clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('in'); }, 2200); }

  /* ---------------- init ---------------- */
  applyUnits();
  if (lang !== 'en') applyLang(); else { renderList(); syncMotionBtns(); }
  applyMotion();
})();
