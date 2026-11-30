/* PROJECO · Concept A · interactions */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const hasGSAP = typeof window.gsap !== 'undefined';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesk = () => innerWidth > 720;
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------------- Catalog (plan / side cart) ---------------- */
  const IMG = 'assets/img/stock/';
  const CATALOG = {
    villa:      { name: 'Villa Construction', sub: 'Ground-up build, structure to keys', img: IMG + 'villa-pool-modern.jpg', kind: 'service' },
    interior:   { name: 'Residential Interior', sub: 'Design + turnkey fit-out', img: IMG + 'living-modern.jpg', kind: 'service' },
    renovation: { name: 'Home Renovation', sub: 'Modification & refurbishment', img: IMG + 'staircase.jpg', kind: 'service' },
    office:     { name: 'Office Fit-Out', sub: 'Workplace design & build', img: IMG + 'office-glass.jpg', kind: 'service' },
    fnb:        { name: 'F&B Fit-Out', sub: 'Restaurants, cafés & kitchens', img: IMG + 'restaurant-dark.jpg', kind: 'service' },
    commercial: { name: 'Commercial Fit-Out', sub: 'Retail, clinics & showrooms', img: IMG + 'retail-store.jpg', kind: 'service' },
    '3d':       { name: '3D Visualisation', sub: 'Photoreal renders & walkthrough before we build', img: IMG + 'living-bright.jpg', icon: 'i-cube', kind: 'addon', pop: 'Most added' },
    approvals:  { name: 'Approvals Package', sub: 'DM, DCD, DEWA, Trakhees & NOCs handled', img: IMG + 'blueprint.jpg', icon: 'i-doc', kind: 'addon' },
    smart:      { name: 'Smart Home', sub: 'Lighting, climate, security on one app', img: IMG + 'bedroom-glass.jpg', icon: 'i-smart', kind: 'addon' },
    landscape:  { name: 'Landscape & Pool', sub: 'Outdoor living, pools & lighting', img: IMG + 'villa-sunset-pool.jpg', icon: 'i-leaf', kind: 'addon', for: ['villa', 'renovation'] },
    joinery:    { name: 'Bespoke Joinery', sub: 'Kitchens, wardrobes & feature walls', img: IMG + 'kitchen-island.jpg', icon: 'i-saw', kind: 'addon', for: ['interior', 'renovation', 'villa'] },
    lighting:   { name: 'Lighting Design', sub: 'Layered scenes for mood & function', img: IMG + 'brass-pendants.jpg', icon: 'i-bulb', kind: 'addon', for: ['fnb', 'commercial', 'office', 'interior'] }
  };

  let plan = store.get('projecoPlanA', []).filter(k => CATALOG[k]);
  const drawer = $('#drawer'), scrim = $('#scrim');

  function openPlan() { clearTimeout(toast._t); $('#toast').classList.toggle('is-on', false); drawer.classList.add('is-on'); scrim.classList.add('is-on'); drawer.setAttribute('aria-hidden', 'false'); window.__lenis && window.__lenis.stop(); }
  function closePlan() { drawer.classList.remove('is-on'); scrim.classList.remove('is-on'); drawer.setAttribute('aria-hidden', 'true'); window.__lenis && window.__lenis.start(); }

  function toast(msg) {
    const t = $('#toast');
    t.innerHTML = msg + ' <button type="button">View plan</button>';
    t.querySelector('button').onclick = () => { openPlan(); t.classList.remove('is-on'); };
    t.classList.add('is-on');
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('is-on'), 3200);
  }

  function addToPlan(key, { open = true, silent = false } = {}) {
    if (!CATALOG[key]) return;
    if (!plan.includes(key)) { plan.push(key); save(); if (!silent) toast('✓ ' + CATALOG[key].name + ' added'); }
    $$('.planbtn').forEach(b => { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); });
    if (open && CATALOG[key].kind === 'service') openPlan();
  }
  function removeFromPlan(key) { plan = plan.filter(k => k !== key); save(); }
  function save() { store.set('projecoPlanA', plan); renderPlan(); }

  function renderPlan() {
    const n = plan.length;
    $$('[data-plan-count]').forEach(e => (e.textContent = n));
    $('#drawerNoun').textContent = n === 1 ? 'item' : 'items';
    $('#planEmpty').style.display = n ? 'none' : '';
    $('#planList').innerHTML = plan.map(k => {
      const c = CATALOG[k];
      return `<li><img src="${c.img}" alt=""><div class="plan__t"><b>${c.name}</b><span>${c.kind === 'addon' ? 'Add-on · ' : ''}${c.sub}</span></div><button class="plan__rm" data-rm="${k}" aria-label="Remove ${c.name}"><svg><use href="#i-close"/></svg></button></li>`;
    }).join('');
    // meter
    const pct = Math.min(100, n * 34);
    $('#meter').style.width = pct + '%';
    $('#meterMsg').innerHTML = n === 0 ? 'Add a service to start your plan.'
      : n === 1 ? 'Great start — add an add-on to see the <b>full scope</b> in one proposal.'
      : n === 2 ? 'Bundled: <b>one contract, one timeline</b>, one team. Add one more to complete it.'
      : '<b>Full-scope plan ready</b> — we\'ll prepare one bundled proposal.';
    // upsells: relevant addons not yet added
    const services = plan.filter(k => CATALOG[k].kind === 'service');
    const addons = Object.keys(CATALOG).filter(k => CATALOG[k].kind === 'addon' && !plan.includes(k))
      .sort((a, b) => rel(b) - rel(a)).slice(0, 4);
    function rel(k) { const f = CATALOG[k].for; return (!f ? 1 : f.some(s => services.includes(s)) ? 2 : 0) + (CATALOG[k].pop ? .5 : 0); }
    $('#upsells').innerHTML = addons.map(k => {
      const c = CATALOG[k];
      const tag = c.pop ? c.pop : (c.for && c.for.some(s => services.includes(s)) ? 'Recommended' : '');
      return `<div class="up"><div class="up__img"><img src="${c.img}" alt="" loading="lazy"><svg><use href="#${c.icon}"/></svg>${tag ? `<span class="up__pop">${tag}</span>` : ''}</div><div class="up__b"><b>${c.name}</b><span>${c.sub}</span><button class="up__add" data-add="${k}"><svg><use href="#i-plus"/></svg>Add</button></div></div>`;
    }).join('');
    $('.upsell').style.display = addons.length ? '' : 'none';
    // add-button states
    $$('[data-add]').forEach(b => {
      const on = plan.includes(b.dataset.add);
      b.classList.toggle('is-added', on);
      if (b.classList.contains('addbtn')) b.querySelector('span').textContent = on ? 'Added to plan' : 'Add to plan';
    });
    // form chips
    const fp = $('#formPlan');
    fp.hidden = !n;
    $('#formPlanList').innerHTML = plan.map(k => `<em>${CATALOG[k].name}</em>`).join('');
  }

  document.addEventListener('click', e => {
    const add = e.target.closest('[data-add]');
    if (add) {
      e.preventDefault();
      const k = add.dataset.add;
      if (plan.includes(k) && add.classList.contains('addbtn')) { removeFromPlan(k); return; }
      addToPlan(k, { open: !drawer.classList.contains('is-on') });
      return;
    }
    const rm = e.target.closest('[data-rm]');
    if (rm) { removeFromPlan(rm.dataset.rm); return; }
    if (e.target.closest('[data-open-plan]')) { openPlan(); return; }
  });
  $('#drawerClose').onclick = closePlan;
  scrim.onclick = closePlan;
  addEventListener('keydown', e => { if (e.key === 'Escape') closePlan(); });
  $('#drawerCta').addEventListener('click', e => { e.preventDefault(); closePlan(); goTo('#contact'); setTimeout(() => $('#f_name').focus({ preventScroll: true }), 900); });
  renderPlan();

  /* ---------------- Smooth scroll ---------------- */
  let lenis = null;
  if (hasGSAP) gsap.registerPlugin(ScrollTrigger);
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    window.__lenis = lenis;
    if (hasGSAP) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  }
  function goTo(sel) {
    const el = $(sel); if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -20 }); else el.scrollIntoView({ behavior: 'smooth' });
  }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const h = a.getAttribute('href'); if (h.length < 2 || a.id === 'drawerCta') return;
    e.preventDefault(); goTo(h);
  }));

  /* ---------------- Nav + progress ---------------- */
  const nav = $('#nav'); let lastY = 0;
  function onScroll() {
    const y = scrollY;
    nav.classList.toggle('is-scrolled', y > 40);
    nav.classList.toggle('is-hidden', y > 600 && y > lastY && !drawer.classList.contains('is-on'));
    lastY = y;
    const h = document.documentElement.scrollHeight - innerHeight;
    $('#progress').style.transform = `scaleX(${h > 0 ? y / h : 0})`;
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();


  /* ---------------- Footer: open status + back to top ---------------- */
  (function () {
    const st = $('#openStatus'); if (st) {
      const now = new Date(Date.now() + (new Date().getTimezoneOffset() + 240) * 60000); // Dubai time (UTC+4)
      const d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
      const open = d !== 0 && h >= 9 && h < 18;
      st.classList.toggle('is-open', open);
      st.querySelector('span').textContent = open ? 'Open now · until 18:00' : 'Closed · opens ' + (d === 6 && h >= 18 || d === 0 ? 'Monday' : (h >= 18 ? 'tomorrow' : 'today')) + ' 9:00';
    }
    const tt = $('#toTop'); if (tt) tt.addEventListener('click', () => (window.__lenis ? window.__lenis.scrollTo(0, { duration: 1.8 }) : scrollTo({ top: 0, behavior: 'smooth' })));
  })();

  /* ---------------- Hero grid + rotator ---------------- */
  const g = $('.gridlines');
  if (g) {
    let s = '';
    for (let x = 0; x <= 1600; x += 100) s += `<line x1="${x}" y1="0" x2="${x}" y2="900"/>`;
    for (let y = 0; y <= 900; y += 100) s += `<line x1="0" y1="${y}" x2="1600" y2="${y}"/>`;
    g.innerHTML = s;
  }
  const words = $$('.rotator b'); let wi = 0;
  setInterval(() => {
    const cur = words[wi]; wi = (wi + 1) % words.length; const nx = words[wi];
    cur.classList.remove('is-on'); cur.classList.add('is-out');
    setTimeout(() => cur.classList.remove('is-out'), 800);
    nx.classList.add('is-on');
  }, 2400);

  /* ---------------- Loader + intro ---------------- */
  function intro() {
    document.body.classList.remove('is-loading');
    if (!hasGSAP) return;
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hero__img', { scale: 1.4, duration: 2.4 }, 0)
      .from('.hero__grid line', { scaleX: 0, scaleY: 0, transformOrigin: '0 0', stagger: .015, duration: 1.4, opacity: 0 }, 0)
      .from('.hero__title .line>span', { yPercent: 110, duration: 1.3, stagger: .08 }, .2)
      .from('.hero__eyebrow, .hero__sub, .hero__ctas', { y: 30, opacity: 0, duration: 1, stagger: .1 }, .6)
      .from('.intent', { x: 60, opacity: 0, duration: 1.2 }, .8)
      .from('.intent__chip', { y: 20, opacity: 0, stagger: .06, duration: .8 }, 1)
      .from('.nav', { opacity: 0, duration: 1.2, ease: 'power2.out' }, .5);
  }
  const loader = $('#loader');
  if (hasGSAP && !reduce) {
    document.body.classList.add('is-loading');
    const o = { v: 0 };
    gsap.timeline()
      .to('.loader__line', { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut', stagger: .25 }, 0)
      .to(o, { v: 100, duration: 1.6, ease: 'power2.inOut', onUpdate: () => ($('#loaderNum').textContent = Math.round(o.v)) }, 0)
      .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut' }, 1.75)
      .add(intro, 1.95)
      .set(loader, { display: 'none' });
  } else { loader.style.display = 'none'; intro(); }

  /* ---------------- Magnetic + cursor ---------------- */
  if (matchMedia('(hover:hover)').matches && hasGSAP) {
    $$('.magnetic').forEach(b => {
      b.addEventListener('mousemove', e => {
        const r = b.getBoundingClientRect();
        gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .4 });
      });
      b.addEventListener('mouseleave', () => gsap.to(b, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.4)' }));
    });
    const cur = $('#cursor');
    const cx = gsap.quickTo(cur, 'x', { duration: .35 }), cy = gsap.quickTo(cur, 'y', { duration: .35 });
    addEventListener('mousemove', e => { cx(e.clientX); cy(e.clientY); });
    const showCur = (txt) => { cur.querySelector('span').textContent = txt; gsap.to(cur, { scale: 1, duration: .4 }); };
    const hideCur = () => gsap.to(cur, { scale: 0, duration: .3 });
    $$('.ba').forEach(el => { el.addEventListener('mouseenter', () => showCur('Drag')); el.addEventListener('mouseleave', hideCur); });
    $$('.stack').forEach(el => { el.addEventListener('mouseenter', () => showCur('Drag')); el.addEventListener('mouseleave', hideCur); });
  }

  /* ---------------- Manifesto words ---------------- */
  const mt = $('[data-words]');
  if (mt) {
    mt.innerHTML = mt.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');
    if (hasGSAP) {
      gsap.to(mt.querySelectorAll('.w'), { opacity: 1, stagger: .05, ease: 'none', scrollTrigger: { trigger: mt, start: 'top 80%', end: 'bottom 45%', scrub: true } });
    } else mt.querySelectorAll('.w').forEach(w => (w.style.opacity = 1));
  }

  /* ---------------- Counters ---------------- */
  $$('[data-count]').forEach(el => {
    const n = +el.dataset.count;
    if (!hasGSAP) { el.textContent = n; return; }
    const o = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(o, { v: n, duration: 2, ease: 'power3.out', onUpdate: () => (el.textContent = Math.round(o.v)) }) });
  });

  if (!hasGSAP) { initBA(); initQuiz(); initStack(); initTrades(); initShowcase(); initForm(); return; }

  /* ---------------- Generic reveals ---------------- */
  $$('.h2, .lead, .eyebrow:not(.hero__eyebrow), .contact__title').forEach(el => {
    if (el.closest('.hero') || el.closest('.drawer')) return;
    gsap.from(el, { y: 50, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
  gsap.from('.stat', { y: 40, opacity: 0, stagger: .12, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.stats', start: 'top 85%' } });
  gsap.to('.hero__img', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__inner', { yPercent: -15, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'center center', end: 'bottom top', scrub: true } });

  const mm = gsap.matchMedia();

  /* ---------------- Services horizontal ---------------- */
  mm.add('(min-width: 721px)', () => {
    const track = $('.services__track');
    const dist = () => track.scrollWidth - innerWidth;
    const tween = gsap.to(track, { x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: '.services', start: 'top top', end: () => '+=' + dist(), pin: '.services', pinSpacing: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 } });
    $$('.svc__img img').forEach(img => gsap.fromTo(img, { xPercent: -8 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: img.closest('.svc'), containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } }));
    $$('.svc').forEach(s => gsap.from(s, { rotate: 3, y: 60, opacity: .3, ease: 'none', scrollTrigger: { trigger: s, containerAnimation: tween, start: 'left 100%', end: 'left 60%', scrub: true } }));
  });

  /* ---------------- Blueprint scrub ---------------- */
  const bpg = $('.bp__grid');
  let s = ''; for (let x = 0; x <= 800; x += 40) s += `<line x1="${x}" y1="0" x2="${x}" y2="520"/>`; for (let y = 0; y <= 520; y += 40) s += `<line x1="0" y1="${y}" x2="800" y2="${y}"/>`;
  bpg.innerHTML = s;
  const steps = $$('.bp__steps li');
  const labels = ['Stage 01 · Consult', 'Stage 02 · Design & 3D', 'Stage 03 · Approvals', 'Stage 04 · Build', 'Stage 05 · Handover'];
  const setStep = i => { steps.forEach((li, j) => li.classList.toggle('is-on', j <= i)); $('[data-stage-label]').textContent = labels[i]; };
  mm.add('(min-width: 961px)', () => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.bp', start: 'top top', end: '+=2200', pin: '.bp__pin', scrub: 1,
      onUpdate: self => setStep(Math.min(4, Math.floor(self.progress * 5))) } });
    tl.from('.bp__grid line', { opacity: 0, stagger: .01, duration: .4 })
      .to('.bp__draw path', { strokeDashoffset: 0, stagger: .08, duration: 1.2, ease: 'none' }, .2)
      .from('.bp__dim', { opacity: 0, duration: .2 }, 1.2)
      .to('.bp__photo', { clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: 'none' }, 1.8)
      .to('.bp__svg', { opacity: 0, duration: .5 }, 2.6)
      .from('.bp__photo', { scale: 1.2, duration: 1.4, ease: 'none' }, 1.8);
  });
  mm.add('(max-width: 960px)', () => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.bp__frame', start: 'top 80%', end: 'bottom 20%', scrub: 1, onUpdate: self => setStep(Math.min(4, Math.floor(self.progress * 5))) } });
    tl.to('.bp__draw path', { strokeDashoffset: 0, stagger: .05, duration: 1 }).to('.bp__photo', { clipPath: 'inset(0% 0 0 0)', duration: 1 }).to('.bp__svg', { opacity: 0, duration: .3 });
  });

  /* ---------------- Mosaic + contact parallax ---------------- */
  gsap.to('.mosaic__row--a', { x: () => -innerWidth * .25, ease: 'none', scrollTrigger: { trigger: '.mosaic', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.to('.mosaic__row--b', { x: () => innerWidth * .2, ease: 'none', scrollTrigger: { trigger: '.mosaic', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.mosaic__word', { scale: .6, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.mosaic', start: 'top 80%', end: 'center center', scrub: true } });
  gsap.to('.contact__bg img', { yPercent: -15, ease: 'none', scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.orbit', { scale: .7, rotate: -40, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.orbit', start: 'top 80%' } });
  gsap.from('.sc__frame', { clipPath: 'inset(8% 6% 8% 6% round 30px)', duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.sc', start: 'top 75%' } });
  gsap.from('.quiz, .form', { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.quiz', start: 'top 85%' } });
  gsap.from('.direct li', { y: 30, opacity: 0, stagger: .08, duration: .9, ease: 'expo.out', scrollTrigger: { trigger: '.direct', start: 'top 90%' } });
  gsap.from('.ba', { clipPath: 'inset(15% 10% 15% 10% round 24px)', duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.ba', start: 'top 80%' } });

  gsap.from('.ft2__h .ln>span', { yPercent: 110, duration: 1.3, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: '.ft2', start: 'top 75%' } });
  gsap.from('.ft2__orb', { scale: .4, rotate: -90, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.ft2', start: 'top 70%' } });
  gsap.from('.ft2__card', { y: 50, opacity: 0, stagger: .08, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.ft2__cards', start: 'top 90%' } });
  gsap.fromTo('.ft2__word img', { yPercent: 40 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.ft2__word', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  initBA(); initQuiz(); initStack(); initTrades(); initShowcase(); initForm();
  addEventListener('load', () => ScrollTrigger.refresh());

  /* ================= components ================= */
  function initBA() {
    const ba = $('#ba'); if (!ba) return; const h = ba.querySelector('.ba__handle');
    const set = p => { p = Math.max(0, Math.min(100, p)); ba.style.setProperty('--p', p + '%'); h.setAttribute('aria-valuenow', Math.round(p)); };
    let drag = false;
    const pos = e => { const r = ba.getBoundingClientRect(); set(((e.touches ? e.touches[0].clientX : e.clientX) - r.left) / r.width * 100); };
    ba.addEventListener('pointerdown', e => { drag = true; pos(e); });
    addEventListener('pointermove', e => drag && pos(e));
    addEventListener('pointerup', () => (drag = false));
    h.addEventListener('keydown', e => { const v = +h.getAttribute('aria-valuenow'); if (e.key === 'ArrowLeft') set(v - 5); if (e.key === 'ArrowRight') set(v + 5); });
    if (hasGSAP) {
      const o = { p: 50 };
      ScrollTrigger.create({ trigger: ba, start: 'top 60%', once: true, onEnter: () => gsap.timeline().to(o, { p: 85, duration: 1, ease: 'power2.inOut', onUpdate: () => set(o.p) }).to(o, { p: 15, duration: 1.2, ease: 'power2.inOut', onUpdate: () => set(o.p) }).to(o, { p: 50, duration: .9, ease: 'power2.inOut', onUpdate: () => set(o.p) }) });
    }
  }

  function initTrades() {
    const d = $('#tradeDetail');
    $$('.orbit__node').forEach(n => {
      const act = () => {
        $$('.orbit__node').forEach(x => x.classList.toggle('is-on', x === n));
        d.innerHTML = `<h4>${n.dataset.t}</h4><p>${n.dataset.d}</p>`;
        if (hasGSAP) gsap.from(d.children, { y: 12, opacity: 0, stagger: .06, duration: .5 });
      };
      n.addEventListener('mouseenter', act); n.addEventListener('click', act); n.addEventListener('focus', act);
    });
  }

  function initShowcase() {
    const sc = $('.sc'); if (!sc) return;
    const slides = $$('.sc__slide', sc), txts = $$('.sc__txt', sc), navs = $$('.sc__nav button', sc), bars = $$('.sc__nav em', sc);
    const n = slides.length; let cur = 0, st = null;
    const curEl = $('#scCur');
    function go(i, instant) {
      i = (i + n) % n; if (i === cur) return;
      const dir = i > cur ? 1 : -1, prev = cur; cur = i;
      navs.forEach((b, j) => b.classList.toggle('is-on', j === i));
      curEl.textContent = String(i + 1).padStart(2, '0');
      if (!hasGSAP || reduce || instant) {
        slides.forEach((s, j) => s.classList.toggle('is-on', j === i));
        txts.forEach((t, j) => t.classList.toggle('is-on', j === i));
        return;
      }
      const ns = slides[i], os = slides[prev], nt = txts[i], ot = txts[prev];
      slides.forEach(s => (s.style.zIndex = 0));
      os.style.zIndex = 1; ns.style.zIndex = 2;
      ns.classList.add('is-on');
      gsap.fromTo(ns, { clipPath: dir > 0 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'expo.inOut', overwrite: true,
        onComplete: () => { if (cur === i) slides.forEach((s, j) => { if (j !== i) s.classList.toggle('is-on', false); }); }
      });
      gsap.fromTo(ns.querySelector('img'), { scale: 1.3, yPercent: dir * 6 }, { scale: 1.08, yPercent: 0, duration: 1.6, ease: 'expo.out', overwrite: true });
      gsap.to(os.querySelector('img'), { scale: 1, yPercent: -dir * 8, duration: 1.1, ease: 'expo.inOut', overwrite: true });
      txts.forEach(t => { if (t !== nt && t !== ot) t.classList.toggle('is-on', false); });
      gsap.to(ot.children, { y: -30 * dir, opacity: 0, duration: .45, stagger: .04, ease: 'power2.in', overwrite: true,
        onComplete: () => { if (cur !== prev) { ot.classList.toggle('is-on', false); gsap.set(ot.children, { clearProps: 'all' }); } } });
      nt.classList.add('is-on');
      gsap.set(nt.children, { clearProps: 'all' });
      gsap.fromTo(nt.querySelector('.sc__cat'), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .8, delay: .45, ease: 'expo.out' });
      gsap.fromTo(nt.querySelectorAll('.sc__title .ln>span'), { yPercent: 110 * dir }, { yPercent: 0, duration: 1.1, delay: .5, stagger: .08, ease: 'expo.out' });
      gsap.fromTo(nt.querySelectorAll('.sc__meta div'), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .8, delay: .7, stagger: .07, ease: 'expo.out' });
      gsap.fromTo(curEl, { yPercent: 40 * dir, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .8, ease: 'expo.out' });
    }
    const desk = matchMedia('(min-width: 961px)');
    if (hasGSAP && !reduce) {
      gsap.matchMedia().add('(min-width: 961px)', () => {
        st = ScrollTrigger.create({
          trigger: sc, start: 'top top', end: () => '+=' + innerHeight * (n - 1) * .85, pin: true, anticipatePin: 1,
          onUpdate: self => {
            const p = self.progress * n, idx = Math.min(n - 1, Math.floor(p));
            go(idx);
            bars.forEach((b, j) => (b.style.width = (j < idx ? 100 : j === idx ? Math.min(1, p - idx) * 100 : 0) + '%'));
          }
        });
        return () => { st = null; };
      });
    }
    navs.forEach((b, i) => b.addEventListener('click', () => {
      if (st && desk.matches) {
        const y = st.start + (st.end - st.start) * ((i + .5) / n);
        window.__lenis ? window.__lenis.scrollTo(y, { duration: 1.4 }) : scrollTo({ top: y, behavior: 'smooth' });
      } else go(i);
    }));
    $('#scPrev').addEventListener('click', () => go(cur - 1));
    $('#scNext').addEventListener('click', () => go(cur + 1));
    let sx = null;
    sc.addEventListener('touchstart', e => (sx = e.touches[0].clientX), { passive: true });
    sc.addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); });
    setInterval(() => {
      if (desk.matches || document.visibilityState !== 'visible') return;
      const r = sc.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) go(cur + 1);
    }, 5500);
  }

  function initQuiz() {
    const steps = $$('.quiz__step'), result = $('.quiz__result'), bar = $('#quizBar'), back = $('#quizBack');
    let i = 0; const ans = {};
    const show = n => {
      i = n; steps.forEach((s, j) => s.classList.toggle('is-on', j === n));
      result.classList.toggle('is-on', n === 4);
      bar.style.width = (n / 4 * 100) + '%';
      back.disabled = n === 0;
      $('.quiz__hint').style.visibility = n === 4 ? 'hidden' : '';
    };
    const ROAD = {
      villa: ['Free plot visit & brief', 'Concept design + 3D renders', 'Approvals: DM / Trakhees / developer NOC', 'Structure → MEP → finishes, all in-house', 'Snag-free handover & aftercare'],
      interior: ['Site measure & design brief', 'Moodboards + photoreal 3D', 'Building / community NOC', 'Fit-out by our own trades', 'Styled, snag-free handover'],
      renovation: ['Condition survey & wish-list', 'Modification drawings + 3D', 'Modification permits & NOCs', 'Phased works — live-in friendly', 'Handover & warranty'],
      commercial: ['Site survey & brand brief', 'Concept, layout & 3D', 'DM / DCD / mall approvals', 'Fit-out to your opening date', 'Opening-ready handover']
    };
    const NAMES = { villa: 'Villa construction', interior: 'Interior fit-out', renovation: 'Home renovation', commercial: 'Commercial / F&B fit-out' };
    $$('.quiz input').forEach(inp => inp.addEventListener('change', () => {
      ans[inp.name] = inp.value;
      if (i < 3) setTimeout(() => show(i + 1), 280);
      else setTimeout(() => {
        const t = ans.q_type || 'villa';
        $('#rmTitle').textContent = NAMES[t];
        const meta = `${ans.q_size || ''} · ${ans.q_stage || ''} · start ${ans.q_when || ''}`;
        $('#rmSteps').innerHTML = ROAD[t].map((r, k) => `<li><div><b>${r}</b>${k === 0 ? `<span>${meta}</span>` : ''}</div></li>`).join('');
        show(4);
        if (hasGSAP) gsap.from('#rmSteps li', { x: 30, opacity: 0, stagger: .08, duration: .7, ease: 'expo.out' });
      }, 280);
    }));
    back.addEventListener('click', () => i > 0 && show(i - 1));
    $('#rmRestart').addEventListener('click', () => { $$('.quiz input').forEach(x => (x.checked = false)); show(0); });
    $('#rmSend').addEventListener('click', e => {
      e.preventDefault();
      const t = ans.q_type || 'villa';
      addToPlan(t, { open: false, silent: true });
      $('#f_msg').value = `Roadmap request — ${NAMES[t]}. Size: ${ans.q_size || '-'}. Stage: ${ans.q_stage || '-'}. Start: ${ans.q_when || '-'}.`;
      goTo('#contact'); setTimeout(() => $('#f_name').focus({ preventScroll: true }), 900);
    });
    show(0);
  }

  function initStack() {
    const stack = $('#stack'); if (!stack) return;
    let cards = $$('.card', stack);
    const layout = (anim = true) => cards.forEach((c, k) => {
      const props = { y: k * -16, scale: 1 - k * .05, rotate: k === 0 ? 0 : (k % 2 ? 3 : -3), zIndex: cards.length - k, opacity: k > 2 ? 0 : 1 };
      if (hasGSAP && anim) gsap.to(c, { ...props, x: 0, duration: .7, ease: 'expo.out' });
      else { c.style.zIndex = props.zIndex; c.style.transform = `translateY(${props.y}px) scale(${props.scale}) rotate(${props.rotate}deg)`; c.style.opacity = props.opacity; }
    });
    const next = () => {
      const top = cards[0];
      if (hasGSAP) gsap.to(top, { x: 400, rotate: 20, opacity: 0, duration: .45, ease: 'power2.in', onComplete: () => { cards.push(cards.shift()); gsap.set(top, { x: 0 }); layout(); } });
      else { cards.push(cards.shift()); layout(false); }
    };
    const prev = () => { cards.unshift(cards.pop()); if (hasGSAP) gsap.set(cards[0], { x: -400, opacity: 0 }); layout(); };
    $('#vNext').onclick = next; $('#vPrev').onclick = prev;
    let sx = null;
    stack.addEventListener('pointerdown', e => { sx = e.clientX; });
    addEventListener('pointerup', e => { if (sx === null) return; const dx = e.clientX - sx; sx = null; if (dx < -50) next(); else if (dx > 50) prev(); });
    layout(false);
    setInterval(() => { if (!stack.matches(':hover') && document.visibilityState === 'visible') next(); }, 6000);
  }

  function initForm() {
    const f = $('#leadForm');
    f.addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;
      ['f_name', 'f_phone'].forEach(id => { const el = $('#' + id); const bad = !el.value.trim(); el.parentElement.classList.toggle('is-err', bad); if (bad) ok = false; });
      if (!ok) { f.querySelector('.is-err input').focus(); return; }
      f.querySelector('.form__ok').hidden = false;
      if (hasGSAP) gsap.from('.form__ok > *', { y: 20, opacity: 0, stagger: .1, duration: .7, ease: 'expo.out' });
    });
  }
})();
