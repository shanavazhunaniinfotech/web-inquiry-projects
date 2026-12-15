/* Moms & Minis Wellness — homepage concept interactions */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var money = function (n) { return '$' + (Math.round(n * 100) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 }); };

  /* ---------- Header + mobile nav ---------- */
  var header = $('#header'), burger = $('#burger'), nav = $('#nav'), mbar = $('#mbar');
  var onScroll = function () {
    var y = window.scrollY;
    header.classList.toggle('scrolled', y > 10);
    mbar.classList.toggle('on', y > 520);
  };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); }); });

  // Active nav link
  var links = $$('.nav a[href^="#"]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) links.forEach(function (l) { l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (l) { var t = $(l.getAttribute('href')); if (t) io.observe(t); });
  }

  /* ---------- Membership family pricing ---------- */
  var kids = 1, kOut = $('#kidsOut');
  function famPrice(base, cap, n) {
    var t = base + base * 0.5 * (n - 1);
    return cap && t > cap ? cap : t;
  }
  function renderPlans() {
    kOut.textContent = kids;
    $$('.plan').forEach(function (p) {
      var amt = $('.amt', p), base = +amt.dataset.base, cap = +amt.dataset.cap;
      var t = famPrice(base, cap, kids), full = base * kids;
      amt.textContent = Number.isInteger(t) ? t : t.toFixed(2);
      var f = $('.plan__fam', p);
      if (kids === 1) f.innerHTML = 'Per child &middot; add siblings at 50% off';
      else f.textContent = 'Total for ' + kids + ' kids · you save ' + money(full - t) + '/mo' + (cap && t === cap ? ' (family max)' : '');
    });
    updateDrawer();
  }
  $('#kidsMinus').addEventListener('click', function () { if (kids > 1) { kids--; renderPlans(); } });
  $('#kidsPlus').addEventListener('click', function () { if (kids < 6) { kids++; renderPlans(); } });

  /* ---------- Savings calculator ---------- */
  var tR = $('#tRange'), hR = $('#hRange');
  function calc() {
    var t = +tR.value, h = +hR.value;
    $('#tOut').textContent = t; $('#hOut').textContent = h;
    var r = {
      'Pay per visit': 90 * t + 150 * h,
      'Care Plan': 49 + 45 * t + 105 * h,
      'Concierge Plan': 150 + 45 * Math.max(0, t - 2) + 105 * h,
      'Signature Plan': 195 + 45 * Math.max(0, t - 2) + 105 * Math.max(0, h - 2)
    };
    var ids = { 'Pay per visit': 'cPPV', 'Care Plan': 'cCare', 'Concierge Plan': 'cConc', 'Signature Plan': 'cSig' };
    var best = null;
    Object.keys(r).forEach(function (k) {
      $('#' + ids[k]).textContent = money(r[k]);
      $('#' + ids[k]).parentNode.classList.remove('best');
      // Prefer a membership when tied (it also includes texting)
      if (best === null || r[k] < r[best] || (r[k] === r[best] && best === 'Pay per visit')) best = k;
    });
    $('#' + ids[best]).parentNode.classList.add('best');
    var save = r['Pay per visit'] - r[best];
    $('#cBest').innerHTML = best === 'Pay per visit'
      ? 'For a quiet month, <b>pay per visit</b> is cheapest. The Care Plan adds direct texting for $49.'
      : 'Best value: <b>' + best + '</b>.' + (save > 0 ? ' You’d save ' + money(save) + ' this month,' : '') + ' plus direct texting with Emily.';
  }
  tR.addEventListener('input', calc); hR.addEventListener('input', calc); calc();

  /* ---------- Care plan drawer (side cart) ---------- */
  var CATALOG = {
    newborn:   { name: 'Newborn Care Experience', note: 'Birth – 2 months · 5 home visits', price: 1499, type: 'one', img: '../img/emily-newborn.webp' },
    firstyear: { name: 'First Year Experience', note: 'Birth – 12 months · pricing confirmed on call', price: null, type: 'one', img: '../img/family-1.webp' },
    care:      { name: 'The Care Plan', note: 'Texting + member pricing', base: 49, cap: 0, type: 'mem', img: '../img/svc-2.webp' },
    concierge: { name: 'The Concierge Plan', note: 'Texting + 2 telehealth / mo', base: 150, cap: 299, type: 'mem', img: '../img/emily-portrait.webp' },
    signature: { name: 'The Signature Plan', note: '2 home + 2 telehealth visits / mo', base: 195, cap: 350, type: 'mem', img: '../img/emily-bridge.webp' },
    coaching:  { name: 'Parent Coaching session', note: 'Sleep, feeding & behavior', price: 125, type: 'one', img: '../img/svc-6.webp' },
    sports:    { name: 'Sports physical', note: 'At home, school-ready forms', price: 150, type: 'one', img: '../img/svc-1.webp' },
    wellvisit: { name: 'Well home visit', note: 'Unrushed check-up at home', price: 175, type: 'one', img: '../img/svc-5.webp' }
  };
  var cart = [];
  var drawer = $('#drawer'), scrim = $('#scrim'), pill = $('#planPill'), lastFocus = null;

  function itemPrice(k) {
    var c = CATALOG[k];
    return c.type === 'mem' ? famPrice(c.base, c.cap, kids) : c.price;
  }
  function add(k, silent) {
    var c = CATALOG[k];
    if (cart.indexOf(k) > -1) { if (!silent) openDrawer(); return; }
    if (c.type === 'mem') cart = cart.filter(function (x) { return CATALOG[x].type !== 'mem'; });
    if (k === 'firstyear') cart = cart.filter(function (x) { return x !== 'newborn'; });
    if (k === 'newborn') cart = cart.filter(function (x) { return x !== 'firstyear'; });
    cart.push(k);
    updateDrawer();
    pill.classList.remove('bump'); void pill.offsetWidth; pill.classList.add('bump');
    if (!silent) openDrawer();
  }
  function remove(k) { cart = cart.filter(function (x) { return x !== k; }); updateDrawer(); }

  function updateDrawer() {
    var list = $('#drawerItems'), mo = 0, one = 0, tbd = false;
    list.innerHTML = '';
    cart.forEach(function (k) {
      var c = CATALOG[k], p = itemPrice(k);
      if (c.type === 'mem') mo += p; else if (p == null) tbd = true; else one += p;
      var li = document.createElement('li'); li.className = 'ditem';
      li.innerHTML = '<img src="' + c.img + '" alt=""><div><b>' + c.name + '</b><small>' +
        (c.type === 'mem' && kids > 1 ? kids + ' children · family pricing' : c.note) + '</small></div>' +
        '<div class="ditem__r"><strong>' + (p == null ? 'TBD' : money(p) + (c.type === 'mem' ? '/mo' : '')) + '</strong>' +
        '<button class="ditem__rm" data-rm="' + k + '">Remove</button></div>';
      list.appendChild(li);
    });
    $('#drawerEmpty').hidden = cart.length > 0;
    $('#sumMo').textContent = money(mo);
    $('#sumOne').textContent = money(one) + (tbd ? ' + TBD' : '');
    $('#pillCount').textContent = cart.length;
    pill.hidden = cart.length === 0;

    // Progress / incentive
    var hasMem = cart.some(function (k) { return CATALOG[k].type === 'mem'; });
    var hasBaby = cart.indexOf('newborn') > -1 || cart.indexOf('firstyear') > -1;
    var pct = cart.length ? 50 : 8, txt = 'Add a membership to unlock 50% off telehealth & 30% off home visits';
    if (hasMem) { pct = 100; txt = '🎉 Member pricing unlocked on every extra visit'; }
    else if (hasBaby) { pct = 70; txt = 'Add a membership after month 2 to keep texting Emily'; }
    $('#progText').textContent = txt; $('#progBar').style.width = pct + '%';

    // Upsells: relevant, max 3
    var ups = [];
    if (cart.indexOf('care') > -1) ups.push(['concierge', 'Upgrade to Concierge', '+' + money(itemPrice('concierge') - itemPrice('care')) + '/mo · 2 telehealth visits included']);
    if (cart.indexOf('concierge') > -1) ups.push(['signature', 'Upgrade to Signature', '+' + money(itemPrice('signature') - itemPrice('concierge')) + '/mo · 2 home visits + testing']);
    if (!hasMem) ups.push(['care', 'The Care Plan', '$49/mo · text Emily anytime in business hours']);
    if (!hasBaby) ups.push(['newborn', 'Newborn Care Experience', '$1,499 · expecting? start from day one']);
    if (cart.indexOf('newborn') > -1) ups.push(['firstyear', 'Upgrade to First Year', 'Keep the same care through month 12']);
    ['coaching', 'sports', 'wellvisit'].forEach(function (k) {
      if (cart.indexOf(k) < 0) ups.push([k, CATALOG[k].name, money(CATALOG[k].price) + ' · ' + CATALOG[k].note]);
    });
    $('#upsells').innerHTML = ups.slice(0, 3).map(function (u) {
      return '<div class="ups"><img src="' + CATALOG[u[0]].img + '" alt=""><div><b>' + u[1] + '</b><small>' + u[2] + '</small></div><button data-up="' + u[0] + '">Add</button></div>';
    }).join('');
  }

  function openDrawer() {
    lastFocus = document.activeElement;
    scrim.hidden = false;
    requestAnimationFrame(function () { scrim.classList.add('on'); drawer.classList.add('on'); });
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(function () { $('#drawerX').focus(); }, 50);
  }
  function closeDrawer() {
    scrim.classList.remove('on'); drawer.classList.remove('on');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(function () { scrim.hidden = true; }, 400);
    if (lastFocus) lastFocus.focus();
  }
  $$('[data-add]').forEach(function (b) { b.addEventListener('click', function () { add(b.dataset.add); }); });
  drawer.addEventListener('click', function (e) {
    var rm = e.target.closest('[data-rm]'), up = e.target.closest('[data-up]');
    if (rm) remove(rm.dataset.rm);
    if (up) { add(up.dataset.up, true); toast('Added to your care plan'); }
  });
  pill.addEventListener('click', openDrawer);
  scrim.addEventListener('click', closeDrawer);
  $('#drawerX').addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drawer.classList.contains('on')) closeDrawer(); });
  $('#drawerGo').addEventListener('click', function (e) {
    e.preventDefault();
    closeDrawer();
    prefillForm();
    $('#book').scrollIntoView({ behavior: 'smooth' });
  });

  var tId;
  function toast(msg) {
    var t = $('#toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(tId); tId = setTimeout(function () { t.classList.remove('on'); }, 2200);
  }

  /* ---------- Lead form (2 steps) ---------- */
  var form = $('#leadForm');
  function prefillForm() {
    if (!cart.length) return;
    var names = cart.map(function (k) { return CATALOG[k].name; });
    $('#planField').value = names.join(', ') + (kids > 1 ? ' (' + kids + ' children)' : '');
    var fp = $('#formPlan'); fp.hidden = false; fp.textContent = 'Your plan: ' + $('#planField').value;
    var need = cart.indexOf('firstyear') > -1 ? 'First Year Experience' : cart.indexOf('newborn') > -1 ? 'Newborn Care Experience' :
      cart.some(function (k) { return CATALOG[k].type === 'mem'; }) ? 'Membership' : 'One-time visit';
    var r = $('input[name="need"][value="' + need + '"]', form); if (r) r.checked = true;
  }
  function page(n) {
    $$('.form__page', form).forEach(function (p) { p.classList.toggle('on', p.dataset.page == n); });
    $$('.form__step span', form).forEach(function (s, i) { s.classList.toggle('on', i < n); });
  }
  $('#next').addEventListener('click', function () {
    if (!$('input[name="need"]:checked', form)) { toast('Choose the care you’re looking for'); return; }
    page(2); setTimeout(function () { $('input[name="name"]', form).focus(); }, 60);
  });
  $('#back').addEventListener('click', function () { page(1); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    ['name', 'phone', 'email'].forEach(function (n) {
      var i = $('input[name="' + n + '"]', form), v = i.value.trim();
      var bad = !v || (n === 'email' && !/^\S+@\S+\.\S+$/.test(v)) || (n === 'phone' && v.replace(/\D/g, '').length < 10);
      i.classList.toggle('err', bad); if (bad && ok) { i.focus(); ok = false; }
    });
    if (!ok) { toast('Please check the highlighted fields'); return; }
    $$('.form__page,.form__step', form).forEach(function (el) { el.style.display = 'none'; });
    $('#done').hidden = false;
  });

  /* ---------- Service area checker ---------- */
  var TOWNS = ['cocoa beach', 'titusville', 'melbourne', 'indialantic', 'cocoa', 'viera', 'merritt island', 'palm bay', 'indian harbour beach', 'brevard'];
  $('#areaForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var v = $('#areaIn').value.trim().toLowerCase(), res = $('#areaRes');
    if (!v) return;
    var hit = TOWNS.some(function (t) { return v.indexOf(t) > -1 || t.indexOf(v) === 0; });
    res.className = 'area__res ' + (hit ? 'ok' : 'maybe');
    res.textContent = hit ? '✓ Yes! Home visits are available in your area.' : 'Telehealth is available anywhere in Florida. Call us to check home visits.';
  });

  /* ---------- Path finder: highlight target ---------- */
  $$('.path__card').forEach(function (c) {
    c.addEventListener('click', function () {
      var t = $(c.getAttribute('href'));
      if (!t || !window.gsap) return;
      setTimeout(function () { gsap.fromTo(t, { boxShadow: '0 0 0 0 rgba(157,182,144,.0)' }, { boxShadow: '0 0 0 10px rgba(157,182,144,.35)', duration: .5, yoyo: true, repeat: 1, delay: .6 }); }, 0);
    });
  });

  /* ---------- Strategy notes (why each section is where it is) ---------- */
  var NOTES = {
    hero: ['Hero · first 5 seconds', 'Headline sells the outcome (a provider a text away), not the service name. Two CTAs split the two real visitor types: planners (free call) and worried parents (sick today). Price objections are removed instantly: no membership required, HSA/FSA, same-day. One real review gives social proof above the fold.'],
    path: ['Care path finder · self-segmentation', 'Families arrive with different needs. Letting them pick “where they are” sends each parent straight to the right offer instead of making them read every package. This alone usually lifts click-through on service sites.'],
    compare: ['Before vs. after', 'Makes the pain of the old way visible, then shows the fix. It frames concierge pricing against the hidden cost of waiting rooms and rushed visits before any price is shown.'],
    experiences: ['Signature experiences', 'The Newborn and First Year Experiences are the highest-value offers, so they get the biggest real estate right before memberships. The visit timeline makes the package tangible, and showing the price per day softens the one-time total.'],
    memberships: ['Pricing table', 'Three tiers with the middle one highlighted (the decoy/anchor effect). The family stepper shows the sibling discount live so parents of 2–3 kids see their real number. The full comparison table is tucked away so it doesn’t overwhelm, and the savings calculator answers “is it worth it?” with the client’s real prices.'],
    ppv: ['Low-commitment option', 'Not everyone is ready to subscribe. Keeping pay-per-visit on the homepage captures those families instead of losing them, and the “members save” line nudges them back to plans.'],
    how: ['How it works', 'Three simple steps reduce the fear of the unknown and make the free call feel easy and low-risk.'],
    emily: ['Authority & trust', 'Parents choose a person, not a practice. Emily’s credentials, a personal quote and recognised logos come after pricing so they reinforce the decision at the moment of doubt.'],
    reviews: ['Social proof', 'Real parent words placed right before the final ask, with the strongest one in the middle so it stands out.'],
    area: ['Service area check', 'Removes the most common silent objection, “do they come to me?”, with an instant answer.'],
    faq: ['Objection handling', 'Insurance, ages, area and speed answered up front. The sticky side CTA keeps booking one click away while they read.'],
    book: ['Final conversion', 'A two-step form: an easy first question (what care?) builds commitment before asking for contact details, which lifts completion. Plans picked in the care plan drawer pre-fill the form so Emily knows exactly what they want.']
  };
  $$('[data-note]').forEach(function (s) {
    var n = NOTES[s.dataset.note]; if (!n) return;
    var d = document.createElement('div'); d.className = 'cro-note';
    d.innerHTML = '<b>' + n[0] + '</b><p>' + n[1] + '</p>';
    s.appendChild(d);
  });
  var nb = $('#notesBtn');
  nb.addEventListener('click', function () {
    var on = document.body.classList.toggle('notes');
    nb.setAttribute('aria-pressed', on);
    nb.lastChild.textContent = on ? ' Hide strategy notes' : ' Why this layout?';
  });

  renderPlans();

  /* ---------- Motion (GSAP) ---------- */
  function showAll() { $$('.reveal').forEach(function (el) { el.style.opacity = 1; el.style.transform = 'none'; }); }
  function motion() {
    if (!window.gsap || !window.ScrollTrigger) { showAll(); return; }
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { showAll(); return; }
    gsap.registerPlugin(ScrollTrigger);
    var tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hero__title .line>span', { yPercent: 110, duration: 1.2, stagger: .1 })
      .from('.hero__img', { clipPath: 'inset(100% 0 0 0 round 220px 220px 28px 28px)', duration: 1.4 }, 0.1)
      .from('.hero__img img', { scale: 1.25, duration: 1.8 }, 0.1)
      .from('.chip', { y: 30, opacity: 0, scale: .9, duration: .9, stagger: .15 }, .7);
    gsap.utils.toArray('.reveal').forEach(function (el) {
      gsap.to(el, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });
    gsap.utils.toArray('.exp__media img').forEach(function (img) {
      gsap.fromTo(img, { yPercent: -8 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: img.parentNode, scrub: true } });
    });
    gsap.to('.chip--msg', { y: -14, duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 2 });
    gsap.to('.chip--visit', { y: 12, duration: 3.4, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 2 });
    gsap.from('.timeline li', { opacity: 0, y: 14, stagger: .12, duration: .7, scrollTrigger: { trigger: '.timeline', start: 'top 85%' } });
  }
  if (document.readyState === 'complete') motion(); else window.addEventListener('load', motion);
  // Safety net: never leave content hidden
  setTimeout(function () { if (!window.gsap) showAll(); }, 3500);
})();
