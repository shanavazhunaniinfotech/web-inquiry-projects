/* Her Genesis — "Let there be light" (v2) */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const params = new URLSearchParams(location.search);
  const G = typeof window.gsap !== 'undefined' && !reduce;
  const ST = G && typeof window.ScrollTrigger !== 'undefined';
  const U = (id, w = 200, h = 200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=70`;
  if (reduce) document.documentElement.classList.add('reduce');
  if (ST) gsap.registerPlugin(ScrollTrigger);

  /* ---------- toast ---------- */
  const toastEl = $('#toast'); let toastT;
  const toast = (m) => { toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 3400); };

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    if (ST) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  }
  const scrollTo = (el) => { if (!el) return; lenis ? lenis.scrollTo(el, { offset: -70, duration: 1.6 }) : el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href'); e.preventDefault();
    if (id.length < 2) return; closeMenu(); scrollTo($(id));
  });

  /* ---------- word splitting ---------- */
  function splitWords(el, cls = 'mw') {
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const f = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(p => {
          if (!p) return;
          if (/^\s+$/.test(p)) return f.appendChild(document.createTextNode(p));
          const s = document.createElement('span'); s.className = cls; s.textContent = p; f.appendChild(s);
        });
        n.replaceWith(f);
      } else if (n.nodeType === 1 && n.classList.contains('pimg')) n.classList.add(cls);
      else if (n.nodeType === 1) walk(n);
    });
    walk(el);
    return $$('.' + cls, el);
  }
  const mWords = splitWords($('#manifestoText'));
  $$('.fl').forEach(l => { l.innerHTML = `<span>${l.innerHTML}</span>`; });

  /* ---------- loader + intro ---------- */
  const loader = $('#loader');
  function heroIn() {
    if (!G) return;
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.ht__in', { yPercent: 115, duration: 1.6, stagger: .12 })
      .from('#heroArch', { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 18px 18px)', duration: 1.8, ease: 'expo.inOut' }, 0)
      .from('#heroImg', { scale: 1.5, duration: 2.2 }, 0)
      .from(['.hero__kicker', '.hero__copy > *', '.hero__proof', '.hero__pray', '.hero__scroll'], { y: 30, opacity: 0, duration: 1.2, stagger: .08 }, .5)
      .from('.dawn', { opacity: 0, scale: .6, duration: 2.4 }, 0);
  }
  if (G && !sessionStorage.getItem('hg2-intro') && !params.get('nointro')) {
    sessionStorage.setItem('hg2-intro', '1');
    lenis && lenis.stop();
    const n = { v: 0 };
    const tl = gsap.timeline({ onComplete: () => { loader.classList.add('done'); lenis && lenis.start(); } });
    tl.to('.loader__verse span', { opacity: 1, duration: .8 })
      .to('.loader__verse i', { opacity: 1, duration: .6 }, '-=.4')
      .to(n, { v: 100, duration: 1.8, ease: 'power2.inOut', onUpdate: () => { $('#ldNum').textContent = Math.round(n.v); } }, 0)
      .to('.loader__orb', { scale: 6, duration: 1.8, ease: 'power2.in' }, 0)
      .to('.loader__orb', { scale: 260, duration: 1.1, ease: 'expo.in' })
      .to(['.loader__verse', '.loader__count'], { opacity: 0, duration: .4 }, '<')
      .to(loader, { opacity: 0, duration: .7 }, '-=.15')
      .add(heroIn, '-=.7');
  } else { loader.classList.add('done'); heroIn(); }

  /* ---------- stars ---------- */
  (() => {
    const c = $('#stars'); if (!c) return; const x = c.getContext('2d'); let W, H, stars = [], vis = true;
    const size = () => { const r = devicePixelRatio || 1; W = c.offsetWidth; H = c.offsetHeight; c.width = W * r; c.height = H * r; x.setTransform(r, 0, 0, r, 0, 0);
      stars = Array.from({ length: Math.round(W * H / 9000) }, () => ({ x: Math.random() * W, y: Math.random() * H * .8, r: Math.random() * 1.2 + .2, p: Math.random() * 6.28, s: .5 + Math.random() * 1.5 })); };
    size(); addEventListener('resize', size);
    new IntersectionObserver(e => vis = e[0].isIntersecting).observe(c);
    const draw = t => { if (vis) { x.clearRect(0, 0, W, H); stars.forEach(s => { const a = reduce ? .5 : .25 + .45 * (.5 + .5 * Math.sin(t / 1000 * s.s + s.p)); x.fillStyle = `rgba(242,232,217,${a})`; x.beginPath(); x.arc(s.x, s.y, s.r, 0, 6.28); x.fill(); }); } if (!reduce) requestAnimationFrame(draw); };
    requestAnimationFrame(draw);
  })();

  /* ---------- cursor ---------- */
  const cur = $('#cursor'), curL = $('#cursorLabel');
  if (fine && !reduce) {
    let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
    addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cur.classList.add('on'); }, { passive: true });
    document.addEventListener('mouseleave', () => cur.classList.remove('on'));
    const loop = () => { cx += (mx - cx) * .2; cy += (my - cy) * .2; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); }; loop();
    document.addEventListener('mouseover', e => { const t = e.target.closest('[data-cursor]'); if (t) { curL.textContent = t.dataset.cursor; cur.classList.add('big'); } });
    document.addEventListener('mouseout', e => { const t = e.target.closest('[data-cursor]'); if (t && !t.contains(e.relatedTarget)) cur.classList.remove('big'); });
    $$('.magnetic').forEach(b => {
      b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .2}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
      b.addEventListener('mouseleave', () => b.style.transform = '');
    });
  }

  /* ---------- header / scroll state ---------- */
  const header = $('#header'), mbar = $('#mbar'), heroEl = $('.hero'), mnav = $('#mnav'), bag = $('#bag');
  const darkSecs = $$('[data-theme="dark"]');
  function onScroll() {
    const y = scrollY;
    document.body.classList.toggle('scrolled', y > 30);
    const probe = 40; let dark = false;
    for (const s of darkSecs) { const r = s.getBoundingClientRect(); if (r.top <= probe && r.bottom > probe) { dark = true; break; } }
    header.classList.toggle('is-dark', dark);
    const heroBottom = heroEl.getBoundingClientRect().bottom;
    mbar.classList.toggle('on', heroBottom < innerHeight * .3 && !bag.classList.contains('open') && !mnav.classList.contains('open'));
  }
  addEventListener('scroll', onScroll, { passive: true });
  lenis && lenis.on('scroll', onScroll);

  const annTrack = $('#annTrack'); let ai = 0;
  setInterval(() => { ai = (ai + 1) % 3; annTrack.style.transform = `translateY(-${ai * 38}px)`; }, 5000);

  const navLinks = $$('.nav a');
  const navIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
  navLinks.forEach(a => { const s = $(a.getAttribute('href')); s && navIO.observe(s); });

  const burger = $('#burger');
  function closeMenu() { header.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); mnav.classList.remove('open'); mnav.setAttribute('aria-hidden', 'true'); if (!bag.classList.contains('open')) { document.body.classList.remove('lock'); lenis && lenis.start(); } }
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    if (!open) return closeMenu();
    mnav.style.top = header.getBoundingClientRect().bottom + 'px';
    header.classList.add('menu-open'); burger.setAttribute('aria-expanded', 'true'); mnav.classList.add('open'); mnav.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lock'); lenis && lenis.stop(); mbar.classList.remove('on');
  });

  const pc = $('#prayCount'); let pn = 24;
  setInterval(() => { if (Math.random() > .5) pc.textContent = ++pn; }, 4500);

  /* ---------- scroll choreography ---------- */
  if (ST) {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 981px)', () => {
      // HERO: arch opens into full light
      const tl = gsap.timeline({ scrollTrigger: { trigger: '#heroPin', start: 'top top', end: '+=140%', pin: true, scrub: 1, anticipatePin: 1 } });
      tl.to('#heroArch', { width: '100vw', height: '100vh', top: '50%', borderRadius: '0px 0px 0px 0px', ease: 'power2.inOut' }, 0)
        .to('#heroImg', { scale: 1, objectPosition: '50% 32%', ease: 'none' }, 0)
        .to('.ht--her', { xPercent: -80, opacity: 0, ease: 'power2.in' }, 0)
        .to('.ht--gen', { xPercent: 70, opacity: 0, ease: 'power2.in' }, 0)
        .to(['.hero__bottom', '.hero__kicker', '.hero__pray', '.hero__scroll'], { opacity: 0, y: -40, ease: 'power1.in', duration: .4 }, 0)
        .to('.hero__archline', { opacity: 0, duration: .3 }, 0)
        .to('.dawn', { scale: 1.8, opacity: 0, ease: 'none' }, 0)
        .to('#heroReveal', { opacity: 1, duration: .35 }, .65)
        .from('.hero__reveal-t', { y: 80, duration: .35 }, .65);

      // MOVEMENTS: horizontal journey
      const track = $('#mvTrack');
      const dist = () => track.scrollWidth - innerWidth;
      const hz = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '#mvPin', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true,
        onUpdate: s => { $('#mvBar').style.width = (s.progress * 100) + '%'; } } });
      $$('.mv__panel').forEach(p => {
        gsap.fromTo($('.mv__img img', p), { scale: 1.3, xPercent: -8 }, { scale: 1, xPercent: 8, ease: 'none', scrollTrigger: { trigger: p, containerAnimation: hz, start: 'left right', end: 'right left', scrub: true } });
        gsap.from($$('.mv__txt > *', p), { y: 60, opacity: 0, stagger: .08, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: p, containerAnimation: hz, start: 'left 70%' } });
        gsap.fromTo($('.mv__num', p), { xPercent: 30 }, { xPercent: -30, ease: 'none', scrollTrigger: { trigger: p, containerAnimation: hz, start: 'left right', end: 'right left', scrub: true } });
      });
      // floating image for pathways handled below
    });

    // manifesto word lighting
    gsap.to(mWords, { opacity: 1, stagger: .08, ease: 'none', scrollTrigger: { trigger: '#manifestoText', start: 'top 80%', end: 'bottom 45%', scrub: 1 } });

    // counters
    $$('[data-count]').forEach(el => {
      const end = +el.dataset.count, suf = el.dataset.suffix || '';
      ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => { const o = { v: 0 }; gsap.to(o, { v: end, duration: 2, ease: 'power3.out', onUpdate: () => el.textContent = Math.round(o.v) + suf }); } });
    });
    // section heads + general reveals
    $$('.display:not(.hero__title)').forEach(h => {
      if (h.closest('.mv__intro') && innerWidth > 980) return;
      gsap.from(h, { yPercent: 30, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
    });
    const reveal = ['.eyebrow', '.sec-head__side', '.stat', '.opts button', '.plist li', '.plan', '.founding', '.retreat', '.erow', '.mentor__copy .steps li', '.mentor__q', '.letter__body > *', '.leaders', '.scard', '.give__card', '.candles', '.split', '.scta', '.book', '.manna__copy > p', '.news', '.acc details', '.final__ctas', '.footer__top > *'];
    reveal.forEach(sel => $$(sel).forEach((el, i) => {
      if (el.closest('.hero') || (el.closest('.mv__track') && innerWidth > 980)) return;
      gsap.from(el, { y: 50, opacity: 0, duration: 1.2, ease: 'power3.out', delay: (i % 4) * .07, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    }));
    // image clip reveals
    $$('.mentor__a, .mentor__b, .polaroid').forEach(el => gsap.from(el, { clipPath: 'inset(100% 0 0 0)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 85%', once: true } }));
    // parallax
    $$('.mentor__imgs img, .final__bg img, .retreat__bg, .give__bg img').forEach(img => gsap.fromTo(img, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: img.closest('section, article') || img, start: 'top bottom', end: 'bottom top', scrub: true } }));
    gsap.from('.mentor__tag', { rotate: -8, opacity: 0, y: 40, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.mentor__imgs', start: 'top 70%', once: true } });
    // final title lines
    gsap.from('.fl > span', { yPercent: 110, duration: 1.4, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: '.final__title', start: 'top 85%', once: true } });
    gsap.from('.footer__big', { yPercent: 50, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.footer__big', start: 'top 98%', once: true } });
    // bars
    $$('[data-w]').forEach(b => ScrollTrigger.create({ trigger: b, start: 'top 95%', once: true, onEnter: () => b.style.width = b.dataset.w }));
    addEventListener('load', () => ScrollTrigger.refresh());
  } else {
    mWords.forEach(w => w.style.opacity = 1);
    $$('[data-count]').forEach(el => el.textContent = el.dataset.count + (el.dataset.suffix || ''));
    $$('[data-w]').forEach(b => b.style.width = b.dataset.w);
  }

  /* ---------- pathways floating image ---------- */
  const pf = $('#pfloat'), pfi = $('#pfloatImg');
  if (fine && pf) {
    let tx = 0, ty = 0, x = 0, y = 0, on = false, raf;
    const loop = () => { x += (tx - x) * .14; y += (ty - y) * .14; const rot = (tx - x) * .04; pf.style.left = x + 'px'; pf.style.top = y + 'px'; pf.style.rotate = rot + 'deg'; if (on || Math.abs(tx - x) > .5) raf = requestAnimationFrame(loop); };
    $$('#plist a').forEach(a => {
      a.addEventListener('mouseenter', e => { pfi.src = a.dataset.img; if (!on) { x = tx = e.clientX; y = ty = e.clientY; } on = true; pf.classList.add('on'); cancelAnimationFrame(raf); loop(); });
      a.addEventListener('mousemove', e => { tx = e.clientX + 40; ty = e.clientY; });
    });
    $('#plist').addEventListener('mouseleave', () => { on = false; pf.classList.remove('on'); });
    $$('#plist a').forEach(a => { const i = new Image(); i.src = a.dataset.img; });
  }

  /* ---------- quiz ---------- */
  const qs = $$('.q'), qStep = $('#qStep'), qSteps = $$('#qSteps span'), answers = [];
  const results = {
    begin: { t: 'The Genesis Sisterhood', p: 'A gentle, no-pressure place to start: our free private community where women share testimonies, prayer requests and daily encouragement.', l: ['Free private online community', 'Daily devotionals', 'Monday Morning Prayer Call'], add: 'seed', cta: 'Join the Genesis Sisterhood — free' },
    restore: { t: 'Restore: Prayer & Sisterhood', p: 'We meet you where the hurt is. Start your week grounded with our Monday prayer call and sisters who check in, pray and sit with the hard stuff.', l: ['Monday Morning Prayer Call', 'Genesis Sisterhood community', '“Refining the Community” Bible study'], add: 'rooted', cta: 'Start Rooted — free for 14 days' },
    grow: { t: 'The Spiritual Formation Masterclass', p: 'Spiritual formation is more than attending church or knowing Scripture. Before you can fully walk in who God called you to be, let Him form you.', l: ['Spiritual Formation Masterclass', 'Genesis Takeover Bible Study', 'Daily devotionals'], add: 'rooted', cta: 'Start Rooted — free for 14 days' },
    lead: { t: 'The Women’s Mentorship Program', p: 'You’re ready to walk boldly in your purpose. Be mentored for a full season, grow in leadership, and prepare to pour into the next woman.', l: ['1:1 mentorship for a full season', 'Identity & confidence coaching', 'Leadership & calling track'], add: 'flourish', cta: 'Become a Flourish member' }
  };
  const where = { online: 'Meets online — join from anywhere.', person: 'Includes in-person gatherings and Bible study pop-ups in Richmond, VA.', both: 'Online each week, plus in-person gatherings in Richmond, VA.' };
  const showQ = n => { qs.forEach(q => q.classList.toggle('is-on', +q.dataset.q === n)); qSteps.forEach((s, i) => s.classList.toggle('on', i <= Math.min(n, 2))); qStep.textContent = n < 3 ? `Question ${n + 1} of 3` : 'Your result'; };
  $$('.q .opts button').forEach(b => b.addEventListener('click', () => {
    const q = +b.closest('.q').dataset.q; answers[q] = b.dataset.v;
    $$('button', b.parentElement).forEach(x => x.classList.toggle('picked', x === b));
    setTimeout(() => {
      if (q < 2) return showQ(q + 1);
      const r = results[answers[0] === answers[1] ? answers[0] : (answers[1] === 'lead' || answers[0] === 'lead' ? 'lead' : answers[0])] || results.begin;
      $('#rTitle').textContent = r.t; $('#rText').textContent = r.p;
      $('#rList').innerHTML = [...r.l, where[answers[2]]].map(x => `<li>${x}</li>`).join('');
      const add = $('#rAdd'); add.dataset.add = r.add; add.textContent = r.cta;
      showQ(3);
    }, 380);
  }));
  $('#rRestart').addEventListener('click', () => { answers.length = 0; $$('.opts button').forEach(x => x.classList.remove('picked')); showQ(0); });

  /* ---------- billing toggle ---------- */
  let billing = 'm';
  const pill = (wrap, pillEl, btn) => { pillEl.style.width = btn.offsetWidth + 'px'; pillEl.style.transform = `translateX(${btn.offsetLeft - 5}px)`; };
  const tPill = $('#togglePill');
  const setPill = () => pill(null, tPill, $('.toggle button.is-on'));
  setPill(); addEventListener('resize', setPill); document.fonts && document.fonts.ready.then(setPill);
  $$('.toggle button').forEach(b => b.addEventListener('click', () => {
    billing = b.dataset.bill; $$('.toggle button').forEach(x => x.classList.toggle('is-on', x === b)); setPill();
    $$('.plan__price [data-m]').forEach(el => { el.textContent = el.dataset[billing]; if (G && el.tagName === 'B') gsap.from(el, { yPercent: 60, opacity: 0, duration: .6, ease: 'expo.out' }); });
  }));

  /* ---------- countdown ---------- */
  const cdEnd = new Date('2027-03-13T23:59:00-05:00').getTime(), cdB = $$('#countdown b');
  const tick = () => { let s = Math.max(0, (cdEnd - Date.now()) / 1000); const d = Math.floor(s / 86400); s -= d * 86400; const h = Math.floor(s / 3600); s -= h * 3600; const m = Math.floor(s / 60); s = Math.floor(s - m * 60); [d, h, m, s].forEach((v, i) => cdB[i].textContent = String(v).padStart(2, '0')); };
  tick(); setInterval(tick, 1000);
  $$('.cal-link').forEach(a => { const [t, st] = a.dataset.cal.split('|'); const en = st.replace(/T(\d{2})/, (m, h) => 'T' + String(Math.min(23, +h + 2)).padStart(2, '0')); a.href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(t)}&dates=${st}/${en}&details=${encodeURIComponent('Her Genesis gathering')}`; a.target = '_blank'; a.rel = 'noopener'; });

  /* ---------- drag stories ---------- */
  (() => {
    const wrap = $('#drag'), tr = $('#dragTrack'); let x = 0, tx = 0, start = 0, sx = 0, down = false, moved = false;
    const max = () => Math.min(0, wrap.clientWidth - tr.scrollWidth - 32);
    const clamp = v => Math.max(max(), Math.min(0, v));
    const loop = () => { x += (tx - x) * .12; tr.style.transform = `translateX(${x}px)`; requestAnimationFrame(loop); }; loop();
    wrap.addEventListener('pointerdown', e => { down = true; moved = false; start = e.clientX; sx = tx; wrap.classList.add('down'); });
    addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - start; if (Math.abs(dx) > 4) moved = true; tx = clamp(sx + dx * 1.2); });
    addEventListener('pointerup', () => { down = false; wrap.classList.remove('down'); });
    wrap.addEventListener('click', e => { if (moved) e.preventDefault(); }, true);
    const step = () => $('.scard').offsetWidth + 24;
    $('#sNext').addEventListener('click', () => { tx = tx <= max() + 2 ? 0 : clamp(tx - step()); });
    $('#sPrev').addEventListener('click', () => { tx = clamp(tx + step()); });
    addEventListener('resize', () => tx = clamp(tx));
  })();

  /* ---------- give ---------- */
  let gAmt = 50, gFreq = 'monthly';
  const candles = $('#candles');
  candles.innerHTML = Array.from({ length: 10 }, () => '<span class="candle"><span class="flame"></span></span>').join('');
  const impacts = {
    monthly: [[5, 'keeps the Genesis Sisterhood and daily devotionals free for every woman.'], [25, 'brings care, prayer and resources to women in local shelters every month.'], [50, 'Seed Sower — plants seeds of hope, healing and restoration every month.'], [100, 'Foundation Builder — strengthens mothers and daughters for generations to come.'], [250, 'Legacy Builder — restores family legacies and creates lasting impact.']],
    once: [[5, 'helps keep the Genesis Sisterhood free for every woman.'], [25, 'brings a care pack and prayer to a woman in a local shelter.'], [50, 'Seed Sower — plants seeds of hope, healing and restoration.'], [100, 'Foundation Builder — strengthens mothers and daughters for generations.'], [250, 'Legacy Builder — restores a family legacy and creates lasting impact.'], [350, 'sponsors a woman for a full season of mentorship.']]
  };
  const impactFor = a => { let t = impacts[gFreq][0][1]; impacts[gFreq].forEach(([v, s]) => { if (a >= v) t = s; }); return t; };
  const amtBig = $('#amtBig'); let shown = 50;
  function renderGive() {
    const label = gFreq === 'monthly' ? `$${gAmt} a month` : `$${gAmt}`;
    $('#impactTxt').innerHTML = `<b>${label}</b> ${impactFor(gAmt)}`;
    $('#giveBtn').textContent = gFreq === 'monthly' ? `Give $${gAmt} monthly` : `Give $${gAmt} today`;
    $('#amtPer').textContent = gFreq === 'monthly' ? '/ month' : 'once';
    if (G) { const o = { v: shown }; gsap.to(o, { v: gAmt, duration: .7, ease: 'power3.out', onUpdate: () => amtBig.textContent = Math.round(o.v) }); } else amtBig.textContent = gAmt;
    shown = gAmt;
    const lit = Math.max(1, Math.min(10, Math.round(gAmt / 25)));
    $$('.candle', candles).forEach((c, i) => setTimeout(() => c.classList.toggle('lit', i < lit), i * 60));
    $('#candlesTxt').innerHTML = `Your gift lights <b>${lit}</b> candle${lit > 1 ? 's' : ''} ${gFreq === 'monthly' ? 'every month' : 'today'}`;
  }
  $$('#amounts button').forEach(b => b.addEventListener('click', () => { gAmt = +b.dataset.amt; $('#customAmt').value = ''; $$('#amounts button').forEach(x => x.classList.toggle('is-on', x === b)); renderGive(); }));
  $('#customAmt').addEventListener('input', e => { const v = Math.round(+e.target.value); if (v >= 1) { gAmt = v; $$('#amounts button').forEach(x => x.classList.remove('is-on')); renderGive(); } });
  const fPill = $('#freqPill');
  $$('.freq button').forEach((b, i) => b.addEventListener('click', () => { gFreq = b.dataset.freq; $$('.freq button').forEach(x => x.classList.toggle('is-on', x === b)); fPill.style.transform = `translateX(${i === 0 ? 0 : 100}%)`; renderGive(); }));
  fPill.style.transform = 'translateX(100%)';
  $('#giveBtn').addEventListener('click', () => {
    if (gAmt < 5) return toast('Please choose a gift of $5 or more.');
    addItem({ id: 'gift-' + gFreq, name: gFreq === 'monthly' ? 'Monthly gift' : 'One-time gift', note: impactFor(gAmt).replace(/\.$/, ''), price: gAmt, recur: gFreq === 'monthly' ? 'mo' : null, img: U('1602874801007-bd458bb1b8b6'), qtyless: true, replace: true });
  });
  renderGive();

  /* ---------- bag ---------- */
  const catalog = {
    seed: () => ({ name: 'Genesis Sisterhood', note: 'Free · private online community', price: 0, mark: 'S', qtyless: true, group: 'plan' }),
    rooted: () => ({ name: 'Rooted Membership', note: billing === 'y' ? '14 days free, then $150/year' : '14 days free, then $15/month', price: 0, after: billing === 'y' ? 150 : 15, recur: billing === 'y' ? 'yr' : 'mo', mark: 'R', qtyless: true, group: 'plan' }),
    flourish: () => ({ name: 'Flourish Membership', note: 'Includes the Women’s Mentorship Program', price: billing === 'y' ? 350 : 35, recur: billing === 'y' ? 'yr' : 'mo', mark: 'F', qtyless: true, group: 'plan' }),
    'ev-mercies': () => ({ name: 'Monday Morning Prayer Call', note: 'Online · Mondays 7am EST · Free', price: 0, img: U('1517487881594-2787fef5ebf7'), qtyless: true }),
    'ev-brunch': () => ({ name: 'Genesis Takeover Bible Study', note: 'Online · every other Thu 7pm EST · Free', price: 0, img: U('1528605248644-14dd04022da1'), qtyless: true }),
    'ev-retreat': () => ({ name: 'Generations Being Restored', note: 'Richmond, VA · Mar 20 · per seat', price: 295, img: U('1478131143081-80f7f84ca84d') })
  };
  const upsells = [
    { id: 'journal', name: 'Genesis Journal', note: 'Guided prayer journal', price: 28, img: U('1455390582262-044cdead277a') },
    { id: 'sponsor', name: 'Sponsor a Sister', note: 'Her monthly membership', price: 15, recur: 'mo', img: U('1604881991720-f91add269bed'), qtyless: true },
    { id: 'scholar', name: 'Sponsor a Mentee', note: 'A full season, virtual', price: 50, img: U('1511632765486-a01980e01a18'), qtyless: true },
    { id: 'candle', name: 'Abide Prayer Candle', note: 'Fig & rose, hand-poured', price: 22, img: U('1602874801007-bd458bb1b8b6') }
  ];
  const GOAL = 75;
  let items = [];
  try { items = JSON.parse(localStorage.getItem('hg2-bag') || '[]'); } catch (e) {}
  const save = () => { try { localStorage.setItem('hg2-bag', JSON.stringify(items)); } catch (e) {} };
  const money = n => '$' + (Math.round(n * 100) / 100).toLocaleString('en-US');
  function addItem(d, open = true) {
    if (d.group === 'plan') items = items.filter(i => i.group !== 'plan');
    if (d.replace) items = items.filter(i => i.id !== d.id);
    const ex = items.find(i => i.id === d.id);
    if (ex && !d.qtyless) ex.qty++; else if (!ex) items.push({ ...d, qty: 1 });
    save(); renderBag();
    const bb = $('#bagBtn'); bb.classList.remove('bump'); void bb.offsetWidth; bb.classList.add('bump');
    if (open) openBag();
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (!b) return; const f = catalog[b.dataset.add]; if (f) addItem({ id: b.dataset.add, ...f() }); });
  function renderBag() {
    const count = items.reduce((s, i) => s + i.qty, 0);
    const today = items.reduce((s, i) => s + i.price * i.qty, 0) + ($('#roundUp').checked && items.length ? 5 : 0);
    $('#bagCount').textContent = count; $('#bagCount').classList.toggle('on', count > 0); $('#bagHeadCount').textContent = `(${count})`;
    $('#bagItems').innerHTML = items.length ? items.map((i, n) => `
      <div class="item"><div class="item__img">${i.img ? `<img src="${i.img}" alt="">` : i.mark || '✦'}</div>
      <div><h4>${i.name}</h4><p>${i.note || ''}</p>${i.qtyless ? '' : `<span class="qty"><button data-q="-1" data-n="${n}" aria-label="Less">−</button>${i.qty}<button data-q="1" data-n="${n}" aria-label="More">+</button></span>`}</div>
      <div class="item__right"><p class="item__price">${i.price ? money(i.price * i.qty) + (i.recur ? `<small>/${i.recur}</small>` : '') : 'Free'}</p><button class="item__rm" data-rm="${n}">Remove</button></div></div>`).join('')
      : `<div class="bag__empty"><img src="img/hg-emblem-sm.webp" alt=""><h4>Your beginning<br>starts here</h4><p>Join the sisterhood, reserve a seat, or give a gift.</p><a href="#membership" class="btn btn--rose btn--sm" data-close>Explore membership</a></div>`;
    const has = id => items.some(i => i.id === id);
    let ups = upsells.filter(u => !has(u.id));
    if (has('ev-retreat') || has('ev-brunch')) ups.sort((a, b) => (b.id === 'scholar') - (a.id === 'scholar'));
    else if (items.some(i => String(i.id).startsWith('gift'))) ups.sort((a, b) => (b.id === 'sponsor') - (a.id === 'sponsor'));
    $('#ups').innerHTML = ups.map(u => `<div class="up"><img src="${u.img}" alt=""><div><h5>${u.name}</h5><p>${u.note} · ${money(u.price)}${u.recur ? '/' + u.recur : ''}</p><button data-up="${u.id}">+ Add</button></div></div>`).join('');
    $('#bagUp').style.display = ups.length ? '' : 'none';
    const left = GOAL - today;
    $('#goalTxt').innerHTML = left > 0 ? `You’re <b>${money(left)}</b> away from a free <b>Genesis Prayer Card set</b>` : `✦ You’ve unlocked a free <b>Genesis Prayer Card set</b>`;
    $('#goalBar').style.width = Math.min(100, today / GOAL * 100) + '%';
    $('#bagTotal').textContent = money(today);
    const rec = items.filter(i => i.recur);
    $('#bagRecur').textContent = rec.length ? 'Then ' + rec.map(i => `${money((i.after ?? i.price) * i.qty)}/${i.recur}`).join(' + ') + ' · cancel any time' : '';
    $('#checkout').textContent = items.length ? (today ? `Continue securely · ${money(today)}` : 'Complete my free sign-up') : 'Continue securely';
  }
  $('#bagItems').addEventListener('click', e => {
    if (e.target.closest('[data-close]')) closeBag();
    const rm = e.target.closest('[data-rm]'), q = e.target.closest('[data-q]');
    if (rm) { items.splice(+rm.dataset.rm, 1); save(); renderBag(); }
    if (q) { const it = items[+q.dataset.n]; it.qty += +q.dataset.q; if (it.qty < 1) items.splice(+q.dataset.n, 1); save(); renderBag(); }
  });
  $('#ups').addEventListener('click', e => { const b = e.target.closest('[data-up]'); if (!b) return; const u = upsells.find(x => x.id === b.dataset.up); addItem({ ...u }, false); toast(`${u.name} added — thank you ♥`); });
  $('#roundUp').addEventListener('change', renderBag);
  $('#checkout').addEventListener('click', () => { if (!items.length) return toast('Your bag is empty — add a membership, seat or gift.'); toast('Concept preview — checkout will connect to secure giving (e.g. Stripe or Givebutter).'); });
  function openBag() { bag.classList.add('open'); $('#scrim').classList.add('on'); bag.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock'); lenis && lenis.stop(); mbar.classList.remove('on'); setTimeout(() => $('#bagClose').focus({ preventScroll: true }), 400); }
  function closeBag() { bag.classList.remove('open'); $('#scrim').classList.remove('on'); bag.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lock'); lenis && lenis.start(); onScroll(); }
  $('#bagBtn').addEventListener('click', openBag); $('#bagClose').addEventListener('click', closeBag); $('#scrim').addEventListener('click', closeBag);
  renderBag();

  /* ---------- forms ---------- */
  const okEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  function wire(form, msg, after) {
    form.addEventListener('submit', e => {
      e.preventDefault(); const inp = $('input', form);
      if (!okEmail(inp.value.trim())) { form.classList.remove('err'); void form.offsetWidth; form.classList.add('err'); inp.focus(); return toast('Please enter a valid email address.'); }
      form.innerHTML = `<p style="padding:12px 16px;font-family:var(--serif);font-size:22px;line-height:1.2">${msg}</p>`; after && after();
    });
  }
  wire($('#newsForm'), 'Check your inbox, sister — Day 1 is on its way. ♥');
  wire($('#footForm'), 'Welcome to Morning Manna ♥');
  wire($('#popForm'), 'Check your inbox — Day 1 is on its way. ♥', () => setTimeout(closePop, 2200));

  /* ---------- exit popup ---------- */
  const pop = $('#pop');
  function openPop() { if (sessionStorage.getItem('hg2-pop')) return; sessionStorage.setItem('hg2-pop', '1'); pop.classList.add('on'); pop.setAttribute('aria-hidden', 'false'); }
  function closePop() { pop.classList.remove('on'); pop.setAttribute('aria-hidden', 'true'); }
  $('#popClose').addEventListener('click', closePop); $('#popNo').addEventListener('click', closePop);
  pop.addEventListener('click', e => { if (e.target === pop) closePop(); });
  if (params.get('popup') === '1') { sessionStorage.removeItem('hg2-pop'); setTimeout(openPop, 1200); }
  const armed = Date.now();
  document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY <= 0 && Date.now() - armed > 12000 && !bag.classList.contains('open')) openPop(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeBag(); closePop(); closeMenu(); } });

  /* ---------- design notes ---------- */
  const nb = $('#notesBtn');
  function setNotes(on) {
    nb.setAttribute('aria-pressed', on); nb.innerHTML = on ? '<span>✦</span> Hide design notes' : '<span>✦</span> Why this design?';
    $$('.note').forEach(n => n.remove()); $$('.has-note').forEach(s => s.classList.remove('has-note'));
    if (on) $$('[data-note]').forEach(sec => {
      const [num, title, body] = sec.dataset.note.split('|');
      const n = document.createElement('div'); n.className = 'note'; n.innerHTML = `<b><i>${num}</i>${title}</b>${body}`;
      sec.prepend(n); sec.classList.add('has-note');
    });
    ST && ScrollTrigger.refresh();
  }
  nb.addEventListener('click', () => setNotes(nb.getAttribute('aria-pressed') !== 'true'));
  if (params.get('notes') === '1') setNotes(true);

  onScroll();
})();
