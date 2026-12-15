/* Moms & Minis Wellness — V2 interactions & motion */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var money = function (n) { var r = Math.round(n * 100) / 100; return '$' + r.toLocaleString('en-US', { minimumFractionDigits: r % 1 ? 2 : 0, maximumFractionDigits: 2 }); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var lenis = null;

  function scrollToEl(el) {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -90, duration: 1.4 });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }

  /* ---------- Header ---------- */
  var header = $('#header'), burger = $('#burger'), nav = $('#nav'), mbar = $('#mbar');
  var lastY = 0;
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle('scrolled', y > 20);
    header.classList.toggle('hide', y > 600 && y > lastY && !nav.classList.contains('open'));
    mbar.classList.toggle('on', y > 500);
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function closeNav() { nav.classList.remove('open'); document.documentElement.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); if (lenis) lenis.start(); }
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    document.documentElement.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
    if (lenis) { open ? lenis.stop() : lenis.start(); }
  });

  // In-page links (works with Lenis + closes menu)
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href');
    if (id.length < 2) return;
    var t = $(id); if (!t) return;
    e.preventDefault();
    closeNav();
    if (a.dataset.jump === 'first-year' && window.__jumpFirstYear) { window.__jumpFirstYear(); return; }
    scrollToEl(t);
  });

  // Active nav
  var navLinks = $$('.nav a[href^="#"]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) navLinks.forEach(function (l) { l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id); }); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navLinks.forEach(function (l) { var t = $(l.getAttribute('href')); if (t) io.observe(t); });
  }

  /* ---------- Hero chat animation ---------- */
  var chat = $('#chat');
  var SCRIPT = [
    ['me', 'Hi Emily! Lily woke up with a fever and keeps tugging her ear 😩'],
    ['type'],
    ['em', 'Poor girl 💛 I can come by at 3:30 today to take a look. Does that work?'],
    ['me', 'Yes please!! Thank you so much'],
    ['sys', '🏡 Home visit booked · Today 3:30 PM']
  ];
  var ci = 0, chatTimer;
  function chatStep() {
    if (!chat) return;
    if (ci >= SCRIPT.length) { chatTimer = setTimeout(function () { chat.innerHTML = ''; ci = 0; chatStep(); }, 3800); return; }
    var s = SCRIPT[ci++], el;
    var t = chat.querySelector('.typing'); if (t) t.remove();
    if (s[0] === 'type') { el = document.createElement('div'); el.className = 'typing'; el.innerHTML = '<i></i><i></i><i></i>'; }
    else { el = document.createElement('div'); el.className = 'msg msg--' + s[0]; el.textContent = s[1]; }
    chat.appendChild(el);
    while (chat.children.length > 5) chat.removeChild(chat.firstChild);
    chatTimer = setTimeout(chatStep, s[0] === 'type' ? 1500 : 1700);
  }
  if (reduce) { SCRIPT.forEach(function (s) { if (s[0] !== 'type') { var el = document.createElement('div'); el.className = 'msg msg--' + s[0]; el.textContent = s[1]; chat.appendChild(el); } }); }
  else setTimeout(chatStep, 1400);

  /* ---------- Path index: floating image follows cursor ---------- */
  var idx = $('#idx'), fl = $('#idxFloat'), flImg = fl && $('img', fl);
  if (idx && fine && window.innerWidth > 1024) {
    var fx = 0, fy = 0, tx = 0, ty = 0, on = false;
    idx.addEventListener('mousemove', function (e) { tx = e.clientX + 30; ty = e.clientY - 190; });
    $$('.idx__row', idx).forEach(function (r) {
      r.addEventListener('mouseenter', function () { flImg.src = r.dataset.img; on = true; fl.style.opacity = 1; fl.style.transform = 'translate(' + fx + 'px,' + fy + 'px) scale(1)'; });
    });
    idx.addEventListener('mouseleave', function () { on = false; fl.style.opacity = 0; });
    (function loop() {
      fx += (tx - fx) * .12; fy += (ty - fy) * .12;
      if (on) fl.style.transform = 'translate(' + fx + 'px,' + fy + 'px) rotate(' + ((tx - fx) * .03) + 'deg) scale(1)';
      requestAnimationFrame(loop);
    })();
    fl.style.transition = 'opacity .4s';
  }

  /* ---------- Before / after slider ---------- */
  var ba = $('#ba'), baRange = $('#baRange');
  function setBA(v) { ba.style.setProperty('--p', v + '%'); }
  if (ba) {
    baRange.addEventListener('input', function () { setBA(baRange.value); });
    var nudged = false;
    if ('IntersectionObserver' in window && !reduce) {
      new IntersectionObserver(function (es, o) {
        es.forEach(function (e) {
          if (e.isIntersecting && !nudged) {
            nudged = true; o.disconnect();
            var start = performance.now();
            (function anim(t) {
              var p = Math.min(1, (t - start) / 2200);
              var v = 50 + Math.sin(p * Math.PI * 2) * 22 * (1 - p);
              setBA(v); baRange.value = v;
              if (p < 1) requestAnimationFrame(anim);
            })(start);
          }
        });
      }, { threshold: .5 }).observe(ba);
    }
  }

  /* ---------- Family pricing ---------- */
  var kids = 1, kOut = $('#kidsOut');
  function famPrice(base, cap, n) { var t = base + base * .5 * (n - 1); return cap && t > cap ? cap : t; }
  function tweenNum(el, to) {
    var from = parseFloat(el.textContent) || 0;
    if (!window.gsap || reduce) { el.textContent = Number.isInteger(to) ? to : to.toFixed(2); return; }
    var o = { v: from };
    gsap.to(o, { v: to, duration: .8, ease: 'expo.out', onUpdate: function () { el.textContent = Number.isInteger(to) ? Math.round(o.v) : o.v.toFixed(2); } });
  }
  function renderPlans() {
    kOut.textContent = kids;
    $$('.plan').forEach(function (p) {
      var amt = $('.amt', p), base = +amt.dataset.base, cap = +amt.dataset.cap;
      var t = famPrice(base, cap, kids);
      tweenNum(amt, t);
      var f = $('.plan__fam', p);
      if (kids === 1) f.textContent = 'Per child · siblings 50% off';
      else f.textContent = kids + ' kids · you save ' + money(base * kids - t) + '/mo' + (cap && t === cap ? ' · family max' : '');
    });
    updateDrawer();
  }
  $('#kidsMinus').addEventListener('click', function () { if (kids > 1) { kids--; renderPlans(); } });
  $('#kidsPlus').addEventListener('click', function () { if (kids < 6) { kids++; renderPlans(); } });

  // Spotlight on plan cards
  $$('.glow').forEach(function (c) {
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* ---------- Savings calculator (bars) ---------- */
  var tR = $('#tRange'), hR = $('#hRange'), bars = $('#calcBars');
  var NAMES = ['Pay per visit', 'Care Plan', 'Concierge Plan', 'Signature Plan'];
  bars.innerHTML = NAMES.map(function (n, i) { return '<div class="cbar" data-i="' + i + '"><span>' + n + '</span><div class="cbar__track"><div class="cbar__fill"></div></div><b>$0</b></div>'; }).join('');
  function calc() {
    var t = +tR.value, h = +hR.value;
    $('#tOut').textContent = t; $('#hOut').textContent = h;
    var v = [90 * t + 150 * h, 49 + 45 * t + 105 * h, 150 + 45 * Math.max(0, t - 2) + 105 * h, 195 + 45 * Math.max(0, t - 2) + 105 * Math.max(0, h - 2)];
    var max = Math.max.apply(null, v.concat([200])), best = 0;
    v.forEach(function (x, i) { if (x < v[best] || (x === v[best] && best === 0)) best = i; });
    $$('.cbar', bars).forEach(function (b, i) {
      $('.cbar__fill', b).style.width = Math.max(4, v[i] / max * 100) + '%';
      $('b', b).textContent = money(v[i]);
      b.classList.toggle('best', i === best);
    });
    var save = v[0] - v[best];
    $('#cBest').innerHTML = best === 0
      ? 'For a quiet month, <b>pay per visit</b> is cheapest. The Care Plan adds texting with Emily for $49.'
      : 'Best value: <b>' + NAMES[best] + '</b>.' + (save > 0 ? ' You’d save ' + money(save) + ' vs paying per visit,' : '') + ' plus direct texting with Emily.';
  }
  tR.addEventListener('input', calc); hR.addEventListener('input', calc); calc();

  /* ---------- Testimonials ---------- */
  var qs = $$('.q'), qi = 0, qTimer, qBar = $('#qBar');
  function showQ(n) {
    qi = (n + qs.length) % qs.length;
    qs.forEach(function (q, i) { q.classList.toggle('on', i === qi); });
    $('#qCount').textContent = '0' + (qi + 1) + ' / 0' + qs.length;
    if (window.gsap && !reduce) {
      gsap.fromTo($$('.q.on blockquote .w>span'), { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: .02, ease: 'expo.out' });
      gsap.fromTo(qBar, { width: '0%' }, { width: '100%', duration: 7, ease: 'none' });
    }
    clearTimeout(qTimer); qTimer = setTimeout(function () { showQ(qi + 1); }, 7000);
  }
  $('#qPrev').addEventListener('click', function () { showQ(qi - 1); });
  $('#qNext').addEventListener('click', function () { showQ(qi + 1); });

  /* ---------- Service area map ---------- */
  var pins = $$('.map__pins li');
  $('#areaForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var v = $('#areaIn').value.trim().toLowerCase(), res = $('#areaRes');
    if (!v) return;
    var hit = null;
    pins.forEach(function (p) { p.classList.remove('hit'); var t = p.dataset.town; if (!hit && (t === v || t.indexOf(v) === 0 || v.indexOf(t) > -1)) hit = p; });
    if (hit) { hit.classList.add('hit'); res.className = 'area__res ok'; res.textContent = '✓ Yes! Home visits are available in ' + $('span', hit).textContent + '.'; }
    else if (v.indexOf('brevard') > -1) { res.className = 'area__res ok'; res.textContent = '✓ Yes, we visit families throughout Brevard County.'; }
    else { res.className = 'area__res maybe'; res.textContent = 'Telehealth is available anywhere in Florida. Call us to check home visits.'; }
  });

  /* ---------- Care plan drawer ---------- */
  var CATALOG = {
    newborn:   { name: 'Newborn Care Experience', note: 'Birth – 2 months · 5 home visits', price: 1499, type: 'one', img: 'img/emily-newborn.webp' },
    firstyear: { name: 'First Year Experience', note: 'Birth – 12 months · price confirmed on call', price: null, type: 'one', img: 'img/family-1.webp' },
    care:      { name: 'The Care Plan', note: 'Texting + member pricing', base: 49, cap: 0, type: 'mem', img: 'img/svc-2.webp' },
    concierge: { name: 'The Concierge Plan', note: 'Texting + 2 telehealth / mo', base: 150, cap: 299, type: 'mem', img: 'img/emily-portrait.webp' },
    signature: { name: 'The Signature Plan', note: '2 home + 2 telehealth / mo', base: 195, cap: 350, type: 'mem', img: 'img/emily-bridge.webp' },
    coaching:  { name: 'Parent Coaching', note: 'Sleep, feeding & behavior', price: 125, type: 'one', img: 'img/svc-6.webp' },
    sports:    { name: 'Sports physical', note: 'At home, school-ready forms', price: 150, type: 'one', img: 'img/svc-1.webp' },
    wellvisit: { name: 'Well home visit', note: 'Unrushed check-up at home', price: 175, type: 'one', img: 'img/svc-5.webp' }
  };
  var cart = [], drawer = $('#drawer'), scrim = $('#scrim'), pill = $('#planPill'), lastFocus;
  function price(k) { var c = CATALOG[k]; return c.type === 'mem' ? famPrice(c.base, c.cap, kids) : c.price; }
  function add(k, silent) {
    if (cart.indexOf(k) > -1) { if (!silent) openDrawer(); return; }
    var c = CATALOG[k];
    if (c.type === 'mem') cart = cart.filter(function (x) { return CATALOG[x].type !== 'mem'; });
    if (k === 'firstyear') cart = cart.filter(function (x) { return x !== 'newborn'; });
    if (k === 'newborn') cart = cart.filter(function (x) { return x !== 'firstyear'; });
    cart.push(k); updateDrawer();
    pill.classList.remove('bump'); void pill.offsetWidth; pill.classList.add('bump');
    if (!silent) openDrawer();
  }
  function updateDrawer() {
    var list = $('#drawerItems'), mo = 0, one = 0, tbd = false;
    list.innerHTML = cart.map(function (k) {
      var c = CATALOG[k], p = price(k);
      if (c.type === 'mem') mo += p; else if (p == null) tbd = true; else one += p;
      return '<li class="ditem"><img src="' + c.img + '" alt=""><div><b>' + c.name + '</b><small>' + (c.type === 'mem' && kids > 1 ? kids + ' children · family pricing' : c.note) + '</small></div><div class="ditem__r"><strong>' + (p == null ? 'TBD' : money(p) + (c.type === 'mem' ? '/mo' : '')) + '</strong><button class="ditem__rm" data-rm="' + k + '">Remove</button></div></li>';
    }).join('');
    $('#drawerEmpty').hidden = cart.length > 0;
    $('#sumMo').textContent = money(mo);
    $('#sumOne').textContent = money(one) + (tbd ? ' + TBD' : '');
    $('#pillCount').textContent = cart.length;
    pill.hidden = cart.length === 0;
    var hasMem = cart.some(function (k) { return CATALOG[k].type === 'mem'; });
    var hasBaby = cart.indexOf('newborn') > -1 || cart.indexOf('firstyear') > -1;
    var pct = cart.length ? 50 : 6, txt = 'Add a membership to unlock 50% off telehealth & 30% off home visits';
    if (hasMem) { pct = 100; txt = '🎉 Member pricing unlocked on every extra visit'; }
    else if (hasBaby) { pct = 70; txt = 'Add a membership to keep texting Emily after the package'; }
    $('#progText').textContent = txt; $('#progBar').style.width = pct + '%';
    var ups = [];
    if (cart.indexOf('care') > -1) ups.push(['concierge', 'Upgrade to Concierge', '+' + money(price('concierge') - price('care')) + '/mo · 2 telehealth visits included']);
    if (cart.indexOf('concierge') > -1) ups.push(['signature', 'Upgrade to Signature', '+' + money(price('signature') - price('concierge')) + '/mo · 2 home visits + testing']);
    if (!hasMem) ups.push(['care', 'The Care Plan', '$49/mo · text Emily during business hours']);
    if (!hasBaby) ups.push(['newborn', 'Newborn Care Experience', '$1,499 · expecting? start from day one']);
    if (cart.indexOf('newborn') > -1) ups.push(['firstyear', 'Upgrade to First Year', 'Same care, all the way to month 12']);
    ['coaching', 'sports', 'wellvisit'].forEach(function (k) { if (cart.indexOf(k) < 0) ups.push([k, CATALOG[k].name, money(CATALOG[k].price) + ' · ' + CATALOG[k].note]); });
    $('#upsells').innerHTML = ups.slice(0, 3).map(function (u) {
      return '<div class="ups"><img src="' + CATALOG[u[0]].img + '" alt=""><div><b>' + u[1] + '</b><small>' + u[2] + '</small></div><button data-up="' + u[0] + '">Add</button></div>';
    }).join('');
  }
  function openDrawer() {
    lastFocus = document.activeElement; scrim.hidden = false;
    requestAnimationFrame(function () { scrim.classList.add('on'); drawer.classList.add('on'); });
    drawer.setAttribute('aria-hidden', 'false');
    if (lenis) lenis.stop(); document.documentElement.style.overflow = 'hidden';
    setTimeout(function () { $('#drawerX').focus(); }, 60);
  }
  function closeDrawer() {
    scrim.classList.remove('on'); drawer.classList.remove('on'); drawer.setAttribute('aria-hidden', 'true');
    if (lenis) lenis.start(); document.documentElement.style.overflow = '';
    setTimeout(function () { scrim.hidden = true; }, 500);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  $$('[data-add]').forEach(function (b) { b.addEventListener('click', function () { add(b.dataset.add); }); });
  drawer.addEventListener('click', function (e) {
    var rm = e.target.closest('[data-rm]'), up = e.target.closest('[data-up]');
    if (rm) { cart = cart.filter(function (x) { return x !== rm.dataset.rm; }); updateDrawer(); }
    if (up) { add(up.dataset.up, true); toast('Added to your care plan'); }
  });
  pill.addEventListener('click', openDrawer);
  scrim.addEventListener('click', closeDrawer);
  $('#drawerX').addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (drawer.classList.contains('on')) closeDrawer(); closeNav(); } });
  $('#drawerGo').addEventListener('click', function (e) {
    e.preventDefault(); e.stopPropagation(); closeDrawer(); prefill();
    setTimeout(function () { scrollToEl($('#book')); }, 120);
  });
  var tId;
  function toast(m) { var t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tId); tId = setTimeout(function () { t.classList.remove('on'); }, 2200); }

  /* ---------- Lead form ---------- */
  var form = $('#leadForm');
  function prefill() {
    if (!cart.length) return;
    var v = cart.map(function (k) { return CATALOG[k].name; }).join(', ') + (kids > 1 ? ' (' + kids + ' children)' : '');
    $('#planField').value = v;
    var fp = $('#formPlan'); fp.hidden = false; fp.textContent = 'Your plan: ' + v;
    var need = cart.indexOf('firstyear') > -1 ? 'First Year Experience' : cart.indexOf('newborn') > -1 ? 'Newborn Care Experience' :
      cart.some(function (k) { return CATALOG[k].type === 'mem'; }) ? 'Membership' : 'One-time visit';
    var r = $('input[name="need"][value="' + need + '"]', form); if (r) r.checked = true;
  }
  function page(n) {
    $$('.form__page', form).forEach(function (p) { p.classList.toggle('on', +p.dataset.page === n); });
    $$('.form__steps span', form).forEach(function (s, i) { s.classList.toggle('on', i < n); });
  }
  $('#next').addEventListener('click', function () {
    if (!$('input[name="need"]:checked', form)) { toast('Choose the care you’re looking for'); return; }
    page(2); setTimeout(function () { $('input[name="name"]', form).focus({ preventScroll: true }); }, 80);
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
    $$('.form__page,.form__steps', form).forEach(function (el) { el.style.display = 'none'; });
    $('#done').hidden = false;
  });

  /* ---------- Strategy notes ---------- */
  var NOTES = {
    hero: ['Hero · the first 5 seconds', 'The headline sells the outcome (care at your door and a text away) and the photo capsules show real babies, not stock icons. Two buttons split the two visitor types: planners (free call) and worried parents (sick today). The live text conversation shows the product in action, and price objections are answered straight away (no membership, HSA/FSA).'],
    path: ['Self-segmentation', 'Families arrive with different needs. An editorial index lets each parent pick “where they are” and jump straight to the right offer, so nobody has to read every package.'],
    compare: ['Interactive before / after', 'Dragging the slider makes parents feel the difference between the waiting room and their living room. Interaction means attention, and it frames the value before any price appears.'],
    experiences: ['The signature moment', 'A sideways-scrolling journey from day 1 to the first birthday makes the Newborn and First Year Experiences tangible, visit by visit, and each package appears exactly when the story peaks. This is the part people remember and share.'],
    concerns: ['Emotional hook', 'Real worries parents Google at 2am (fever, ear pain, sleep). It mirrors their situation and sets up texting access as the answer, right before memberships.'],
    memberships: ['Pricing that sells', 'Three tiers with the middle one highlighted (anchoring). The sibling stepper shows each family their real price, with family caps. The feature table is tucked away so it doesn’t overwhelm, and the calculator answers “is it worth it?” using real prices.'],
    ppv: ['Low-commitment path', 'Not everyone will subscribe on the first visit. Keeping pay-per-visit visible captures those families, and the “members save” line nudges them back to a plan.'],
    emily: ['Trust & authority', 'Parents choose a person, not a practice. Emily’s credentials, a personal quote and her signature appear after pricing to reassure at the moment of doubt.'],
    reviews: ['Social proof', 'One big review at a time, at headline size, so each one really gets read.'],
    how: ['Remove the unknown', 'Three simple steps make the free call feel easy and low-risk.'],
    area: ['Answer “do you come to me?”', 'The map with a town checker answers the most common silent objection instantly and visually.'],
    faq: ['Objection handling', 'Insurance, ages, area and speed are answered up front, with the booking button kept in view while they read.'],
    book: ['The conversion', 'A two-step form: an easy first click (what care?) builds commitment before contact details. Plans picked in the care-plan drawer pre-fill the form so Emily knows exactly what they want.']
  };
  $$('[data-note]').forEach(function (s) {
    var n = NOTES[s.dataset.note]; if (!n) return;
    var d = document.createElement('div'); d.className = 'cro-note'; d.innerHTML = '<b>' + n[0] + '</b><p>' + n[1] + '</p>';
    (s.querySelector('.journey__pin') || s).appendChild(d);
  });
  var nb = $('#notesBtn');
  nb.addEventListener('click', function () {
    var on = document.body.classList.toggle('notes');
    nb.setAttribute('aria-pressed', on); $('em', nb).textContent = on ? 'Hide strategy notes' : 'Why this layout?';
  });

  renderPlans();

  /* ---------- Split headings into words ---------- */
  function splitWords(el) {
    var out = '';
    (function walk(node, wrapEm) {
      node.childNodes.forEach(function (n) {
        if (n.nodeType === 3) {
          n.textContent.split(/(\s+)/).forEach(function (w) {
            if (!w) return;
            if (/^\s+$/.test(w)) out += ' ';
            else out += '<span class="w"><span>' + (wrapEm ? '<em>' + w + '</em>' : w) + '</span></span>';
          });
        } else if (n.nodeName === 'EM') walk(n, true);
        else out += n.outerHTML;
      });
    })(el, false);
    el.innerHTML = out;
  }
  $$('.split, .q blockquote').forEach(splitWords);

  /* ---------- Motion ---------- */
  function motion() {
    var hasGsap = window.gsap && window.ScrollTrigger;
    if (!hasGsap || reduce) { showQ(0); return; }
    document.documentElement.classList.add('motion');
    gsap.registerPlugin(ScrollTrigger);

    if (window.Lenis) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
      document.documentElement.classList.add('lenis');
    }

    // Hero intro
    var tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hero__kicker', { y: 20, opacity: 0, duration: 1 })
      .from('.hl__in', { yPercent: 110, duration: 1.4, stagger: .12 }, .05)
      .from('.cap', { scale: 0, duration: 1.2, stagger: .15 }, .5)
      .from('.arch', { clipPath: 'inset(100% 0 0 0 round 400px 400px 36px 36px)', duration: 1.6, ease: 'expo.inOut' }, 0)
      .from('.arch img', { scale: 1.3, duration: 2 }, .2)
      .fromTo('.hero .fade', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: .1 }, .55)
      .from('.phone', { y: 60, opacity: 0, rotate: -6, duration: 1.3 }, .9)
      .from('.badge-spin,.cred-chip', { scale: .4, opacity: 0, duration: 1.1, stagger: .1 }, 1)
      .from('.stats li', { y: 30, opacity: 0, duration: 1, stagger: .08 }, 1);

    gsap.to('.arch img', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.phone', { y: -60, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.blob--1', { x: -80, y: 60, duration: 9, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.to('.blob--2', { x: 90, y: -40, duration: 11, yoyo: true, repeat: -1, ease: 'sine.inOut' });

    // Split headings
    $$('.split').forEach(function (h) {
      if (h.closest('.hero')) return;
      gsap.from($$('.w>span', h), { yPercent: 110, duration: 1.2, stagger: .04, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } });
    });
    // Fades
    $$('.fade').forEach(function (el) {
      if (el.closest('.hero')) return;
      gsap.to(el, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
    });
    // Image reveals
    $$('.reveal-img').forEach(function (el) {
      var st = { trigger: el, start: 'top 85%' };
      gsap.to(el, { clipPath: 'inset(0% 0 0 0)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: st });
      gsap.to($('img', el), { scale: 1, duration: 2, ease: 'expo.out', scrollTrigger: st });
    });
    // Staggered groups
    [['.idx li', '.idx'], ['.plan', '.plans__grid'], ['.menu li', '.menu'], ['.how__steps li', '.how__steps'], ['.emily__creds li', '.emily__creds'], ['.faq__list details', '.faq__list'], ['.book__list li', '.book__list']].forEach(function (g) {
      if (!$(g[1])) return;
      gsap.from(g[0], { y: 40, opacity: 0, duration: 1, stagger: .08, ease: 'expo.out', scrollTrigger: { trigger: g[1], start: 'top 85%' } });
    });
    gsap.from('.creds-strip__logos', { y: 20, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.creds-strip', start: 'top 90%' } });
    gsap.from('.map__pins', { opacity: 0, y: 30, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.map', start: 'top 80%' } });
    gsap.from('.form', { y: 80, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.book', start: 'top 70%' } });
    gsap.from('.footer__word', { yPercent: 40, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.footer', start: 'top 80%' } });
    gsap.fromTo('.map__coast', { strokeDashoffset: 600 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.map', start: 'top 80%', end: 'bottom 40%', scrub: true } });
    gsap.from('.sig', { clipPath: 'inset(0 100% 0 0)', duration: 2, ease: 'power2.inOut', scrollTrigger: { trigger: '.emily__sig', start: 'top 85%' } });
    gsap.to('.emily__img2', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: '.emily', scrub: true } });

    // Journey: horizontal pin (desktop)
    var mm = gsap.matchMedia();
    mm.add('(min-width: 1025px)', function () {
      var track = $('#jTrack'), pin = $('.journey__pin');
      var dist = function () { return track.scrollWidth - window.innerWidth; };
      var tween = gsap.to(track, {
        x: function () { return -dist(); }, ease: 'none',
        scrollTrigger: {
          trigger: '.journey', start: 'top top', end: function () { return '+=' + dist(); },
          pin: pin, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: function (s) { $('#jBar').style.width = (s.progress * 100) + '%'; }
        }
      });
      $$('.jcard__img img').forEach(function (img) {
        gsap.fromTo(img, { xPercent: -8, scale: 1.15 }, { xPercent: 8, ease: 'none', scrollTrigger: { trigger: img, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
      });
      window.__jumpFirstYear = function () {
        var st = tween.scrollTrigger, fy = $('#first-year');
        var p = Math.min(1, (fy.offsetLeft - window.innerWidth * .2) / dist());
        var y = st.start + (st.end - st.start) * p;
        if (lenis) lenis.scrollTo(y, { duration: 1.6 }); else window.scrollTo(0, y);
      };
      return function () { window.__jumpFirstYear = null; };
    });
    mm.add('(max-width: 1024px)', function () {
      $$('.jcard, .jpack').forEach(function (c) {
        gsap.from(c, { y: 50, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: c, start: 'top 88%' } });
      });
    });

    // Magnetic buttons
    if (fine) $$('.magnetic').forEach(function (b) {
      b.addEventListener('mousemove', function (e) {
        var r = b.getBoundingClientRect();
        gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .6, ease: 'power3.out' });
      });
      b.addEventListener('mouseleave', function () { gsap.to(b, { x: 0, y: 0, duration: .9, ease: 'elastic.out(1,.4)' }); });
    });

    showQ(0);
    window.addEventListener('load', function () { ScrollTrigger.refresh(); });
  }

  /* ---------- Custom cursor ---------- */
  function cursor() {
    if (!fine || reduce) return;
    document.documentElement.classList.add('has-cursor');
    var c = $('.cursor'), dot = $('.cursor__dot'), ring = $('.cursor__ring'), lbl = $('.cursor__label');
    var mx = -100, my = -100, rx = -100, ry = -100;
    window.addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; dot.style.transform = 'translate(' + mx + 'px,' + my + 'px)'; }, { passive: true });
    (function loop() { rx += (mx - rx) * .18; ry += (my - ry) * .18; ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)'; requestAnimationFrame(loop); })();
    document.addEventListener('mouseover', function (e) {
      var l = e.target.closest('[data-cursor]'), h = e.target.closest('a,button,label,summary,input');
      c.classList.toggle('is-label', !!l); lbl.textContent = l ? l.dataset.cursor : '';
      c.classList.toggle('is-hover', !l && !!h);
    });
    document.addEventListener('mouseleave', function () { mx = my = -100; });
  }

  if (document.readyState === 'complete') { motion(); cursor(); }
  else window.addEventListener('load', function () { motion(); cursor(); });
  setTimeout(function () { if (!window.gsap) { document.documentElement.classList.remove('motion'); } }, 4000);
})();
