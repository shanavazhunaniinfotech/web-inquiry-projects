/* PROJECO · Concept B · Forest & Travertine · interactions */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const G = typeof window.gsap !== 'undefined';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const anim = G && !reduce;
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (G) gsap.registerPlugin(ScrollTrigger);
  if (window.Lenis && anim) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    window.__lenis = lenis;
  }
  const goTo = sel => { const el = typeof sel === 'string' ? $(sel) : sel; if (!el) return; lenis ? lenis.scrollTo(el, { offset: -20 }) : el.scrollIntoView({ behavior: 'smooth' }); };
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'); if (h.length < 2) return; e.preventDefault(); close(); goTo(h); }));

  /* ---------- side cart ---------- */
  const I = '../assets/img/stock/';
  const CAT = {
    villa: { n: 'Villa Construction', d: 'Ground-up build, structure to keys', img: I + 'villa-pool-modern.jpg', k: 's' },
    interior: { n: 'Residential Interiors', d: 'Design & turnkey fit-out', img: I + 'bedroom-luxe.jpg', k: 's' },
    renovation: { n: 'Home Renovation', d: 'Modification & refurbishment', img: I + 'bathtub.jpg', k: 's' },
    office: { n: 'Office Fit-Out', d: 'Workplace design & build', img: I + 'office-lounge.jpg', k: 's' },
    fnb: { n: 'F&B Fit-Out', d: 'Restaurants, cafés & kitchens', img: I + 'cafe-industrial.jpg', k: 's' },
    commercial: { n: 'Commercial Fit-Out', d: 'Retail, clinics & showrooms', img: I + 'retail-store.jpg', k: 's' },
    '3d': { n: '3D Visualisation', d: 'Walk through every room before we build', img: I + 'living-bright.jpg', k: 'a', tag: 'Most requested' },
    approvals: { n: 'Approvals Package', d: 'DM, DCD, DEWA, Trakhees & NOCs', img: I + 'blueprint.jpg', k: 'a' },
    landscape: { n: 'Landscape & Pool', d: 'Gardens, pools & outdoor lighting', img: I + 'villa-sunset-pool.jpg', k: 'a', for: ['villa', 'renovation'] },
    joinery: { n: 'Bespoke Joinery', d: 'Kitchens, wardrobes & feature walls', img: I + 'kitchen-island.jpg', k: 'a', for: ['interior', 'renovation', 'villa'] },
    smart: { n: 'Smart Home', d: 'Lighting, climate & security in one app', img: I + 'bedroom-glass.jpg', k: 'a', for: ['villa', 'interior'] },
    lighting: { n: 'Lighting Design', d: 'Layered scenes for mood & function', img: I + 'brass-pendants.jpg', k: 'a', for: ['fnb', 'commercial', 'office'] }
  };
  let plan = store.get('projecoPlanB3', []).filter(k => CAT[k]);
  const cart = $('#cart'), scrim = $('#scrim'), toastEl = $('#toast');
  function open() { clearTimeout(toast.t); toastEl.classList.toggle('is-on', false); cart.classList.add('is-on'); scrim.classList.add('is-on'); cart.setAttribute('aria-hidden', 'false'); lenis && lenis.stop(); }
  function close() { if (!cart.classList.contains('is-on')) return; cart.classList.toggle('is-on', false); scrim.classList.toggle('is-on', false); cart.setAttribute('aria-hidden', 'true'); lenis && lenis.start(); }
  function toast(m) {
    toastEl.innerHTML = `<span>${m}</span><button type="button">View plan</button>`;
    toastEl.querySelector('button').onclick = () => open();
    toastEl.classList.add('is-on'); clearTimeout(toast.t); toast.t = setTimeout(() => toastEl.classList.toggle('is-on', false), 3000);
  }
  function add(k, o = {}) {
    if (!CAT[k]) return;
    if (!plan.includes(k)) { plan.push(k); save(); if (!o.silent && !o.open) toast(CAT[k].n + ' added to your plan'); }
    $$('.hd__plan').forEach(b => { b.classList.toggle('bump', false); void b.offsetWidth; b.classList.add('bump'); });
    if (o.open && CAT[k].k === 's') open();
  }
  const rm = k => { plan = plan.filter(x => x !== k); save(); };
  const save = () => { store.set('projecoPlanB3', plan); render(); };
  function render() {
    const n = plan.length;
    $$('[data-plan-count]').forEach(e => (e.textContent = n));
    $('#cartEmpty').style.display = plan.some(k => CAT[k].k === 's') ? 'none' : '';
    $('#cartList').innerHTML = plan.map(k => `<li><img src="${CAT[k].img}" alt=""><div><b>${CAT[k].n}</b><span>${CAT[k].k === 'a' ? 'Add-on · ' : ''}${CAT[k].d}</span></div><button class="cart__rm" data-rm="${k}" aria-label="Remove ${CAT[k].n}"><svg><use href="#i-close"/></svg></button></li>`).join('');
    $$('.cart__steps i').forEach(i => i.classList.toggle('is-on', n >= +i.dataset.lv));
    $('#cartMsg').innerHTML = n === 0 ? 'Add a service to begin your plan.' : n === 1 ? 'Add <b>one more</b> to have everything quoted as one package.' : n === 2 ? 'One package, one contract. Add <b>one more</b> for the full picture.' : '<b>Full-scope plan</b> — one contract, one timeline, one team.';
    const svc = plan.filter(k => CAT[k].k === 's');
    const score = k => (CAT[k].for ? (CAT[k].for.some(s => svc.includes(s)) ? 3 : 0) : 1) + (CAT[k].tag ? .5 : 0);
    const ups = Object.keys(CAT).filter(k => CAT[k].k === 'a' && !plan.includes(k)).sort((a, b) => score(b) - score(a)).slice(0, 3);
    $('#cartUpsWrap').style.display = ups.length ? '' : 'none';
    $('#cartUps').innerHTML = ups.map(k => { const c = CAT[k]; const tag = c.tag || (c.for && c.for.some(s => svc.includes(s)) ? 'Pairs with your plan' : ''); return `<div class="upx"><img src="${c.img}" alt="" loading="lazy"><div>${tag ? `<small>${tag}</small>` : ''}<b>${c.n}</b><span>${c.d}</span></div><button data-add="${k}"><svg><use href="#i-plus"/></svg>Add</button></div>`; }).join('');
    $$('.card__add').forEach(b => b.classList.toggle('is-added', plan.includes(b.dataset.add)));
    const mp = $('#msPlan'); mp.hidden = !n; mp.innerHTML = 'Your plan: ' + plan.map(k => `<em>${CAT[k].n}</em>`).join('');
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]');
    if (a) { e.preventDefault(); const k = a.dataset.add; if (plan.includes(k) && a.classList.contains('card__add')) { rm(k); return; } add(k, { open: !cart.classList.contains('is-on') }); return; }
    const r = e.target.closest('[data-rm]'); if (r) { rm(r.dataset.rm); return; }
    if (e.target.closest('[data-open-plan]')) open();
  });
  $('#cartX').onclick = close; scrim.onclick = close;
  addEventListener('keydown', e => e.key === 'Escape' && close());
  $('#cartGo').addEventListener('click', () => { const s = plan.find(k => CAT[k].k === 's'); const r = s && $(`.ms__opts input[value="${s}"]`); if (r) { r.checked = true; goStep(1); } });
  render();

  /* ---------- header ---------- */
  const hd = $('#hd'), hero = $('#hero'); let lastY = 0;
  const secs = $$('main section[id]');
  const onScroll = () => {
    const y = scrollY;
    hd.classList.toggle('is-light', y > hero.offsetHeight - 90);
    hd.classList.toggle('is-hidden', y > 700 && y > lastY + 2 && !cart.classList.contains('is-on'));
    if (y < lastY - 2) hd.classList.toggle('is-hidden', false);
    lastY = y;
    let cur = ''; secs.forEach(s => { if (s.getBoundingClientRect().top < 160) cur = s.id; });
    $$('.hd__nav a').forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === '#' + cur));
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- hero slideshow ---------- */
  const slides = $$('.hero__slide'), tabs = $$('.hero__tabs button');
  let si = 0, sTween = null, sTimer = null;
  const DUR = 6;
  function setSlide(i) {
    si = (i + slides.length) % slides.length;
    slides.forEach((s, j) => s.classList.toggle('is-on', j === si));
    tabs.forEach((t, j) => { t.classList.toggle('is-on', j === si); t.querySelector('em').style.width = j < si ? '100%' : '0'; });
    const bar = tabs[si].querySelector('em');
    if (sTween) sTween.kill(); clearTimeout(sTimer);
    if (anim) sTween = gsap.fromTo(bar, { width: '0%' }, { width: '100%', duration: DUR, ease: 'none', onComplete: () => setSlide(si + 1) });
    else sTimer = setTimeout(() => setSlide(si + 1), DUR * 1000);
  }
  tabs.forEach((t, i) => t.addEventListener('click', () => setSlide(i)));
  setSlide(0);

  /* ---------- project filter ---------- */
  $$('.tabs button').forEach(b => b.addEventListener('click', () => {
    $$('.tabs button').forEach(x => x.classList.toggle('is-on', x === b));
    const f = b.dataset.f;
    $$('.pc').forEach(p => p.classList.toggle('is-hidden', f !== 'all' && p.dataset.c !== f));
    if (anim) { gsap.fromTo('.pc:not(.is-hidden)', { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: .06, duration: .7, ease: 'expo.out' }); ScrollTrigger.refresh(); }
  }));

  /* ---------- testimonials ---------- */
  const qs = $$('#tq blockquote'), dots = $$('#tDots i'); let qi = 0;
  const setQ = i => { qi = (i + qs.length) % qs.length; qs.forEach((q, j) => q.classList.toggle('is-on', j === qi)); dots.forEach((d, j) => d.classList.toggle('is-on', j === qi)); };
  $('#tNext').onclick = () => setQ(qi + 1); $('#tPrev').onclick = () => setQ(qi - 1);
  setInterval(() => document.visibilityState === 'visible' && setQ(qi + 1), 7000);

  /* ---------- FAQ ---------- */
  $$('.acc details').forEach(d => d.addEventListener('toggle', () => { if (d.open) $$('.acc details').forEach(x => x !== d && (x.open = false)); }));

  /* ---------- multi-step form ---------- */
  const ms = $('#ms'), steps = $$('.ms__s', ms), next = $('#msNext'), back = $('#msBack');
  let mi = 0;
  function goStep(i) {
    mi = i; steps.forEach((s, j) => s.classList.toggle('is-on', j === i));
    $('#msBar').style.width = ((i + 1) / 3 * 100) + '%';
    $('#msLbl').textContent = `Step ${i + 1} of 3`;
    back.hidden = i === 0;
    next.innerHTML = (i === 2 ? 'Send request' : 'Continue') + ' <svg><use href="#i-arrow"/></svg>';
  }
  $$('.ms__opts input').forEach(r => r.addEventListener('change', () => { add(r.value, { silent: true }); setTimeout(() => goStep(1), 260); }));
  next.addEventListener('click', () => {
    if (mi === 0 && !$('.ms__opts input:checked')) { if (anim) gsap.fromTo('.ms__opts', { x: -8 }, { x: 0, duration: .6, ease: 'elastic.out(1,.3)' }); return; }
    if (mi < 2) return goStep(mi + 1);
    let ok = true;
    ['#msName', '#msPhone'].forEach(s => { const el = $(s); const bad = !el.value.trim(); el.parentElement.classList.toggle('is-err', bad); if (bad) ok = false; });
    if (!ok) return;
    steps.forEach(s => s.classList.toggle('is-on', false));
    $('.ms__done').hidden = false; $('.ms__nav').style.display = 'none'; $('.ms__top').style.display = 'none';
  });
  back.addEventListener('click', () => mi > 0 && goStep(mi - 1));
  goStep(0);

  /* ---------- process steps ---------- */
  const psteps = $$('.proc__steps li');
  if (!anim) { $$('[data-count]').forEach(e => (e.textContent = e.dataset.count)); psteps.forEach(p => p.classList.add('is-on')); return; }

  /* ================= GSAP ================= */
  const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
  intro.from('.hero__h .ln>span', { yPercent: 110, duration: 1.4, stagger: .12, delay: .15 })
    .from('.hero .kick, .hero__p, .hero__cta', { y: 24, opacity: 0, duration: 1.1, stagger: .1 }, '-=1.1')
    .from('.hero__tabs button', { y: 20, opacity: 0, duration: 1, stagger: .08 }, '-=.9')
    .from('.hero__live', { x: 40, opacity: 0, duration: 1.2 }, '-=1')
    .from('.hd', { opacity: 0, duration: 1.2, ease: 'power2.out' }, 0);

  gsap.to('.hero__slides', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  $$('.h2').forEach(el => { if (el.closest('.hero')) return; gsap.from(el, { y: 50, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }); });
  $$('.kick').forEach(el => { if (el.closest('.hero') || el.closest('.cart')) return; gsap.from(el, { opacity: 0, x: -20, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }); });

  $$('[data-count]').forEach(el => { const o = { v: 0 }; ScrollTrigger.create({ trigger: el, start: 'top 95%', once: true, onEnter: () => gsap.to(o, { v: +el.dataset.count, duration: 2, ease: 'power3.out', onUpdate: () => (el.textContent = Math.round(o.v)) }) }); });

  gsap.from('.about__big', { clipPath: 'inset(100% 0% 0% 0% round 18px)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: '.about', start: 'top 75%' } });
  gsap.from('.about__small', { y: 80, opacity: 0, duration: 1.4, delay: .4, ease: 'expo.out', scrollTrigger: { trigger: '.about', start: 'top 75%' } });
  gsap.from('.about__badge', { scale: .6, opacity: 0, duration: 1.2, delay: .7, ease: 'back.out(1.7)', scrollTrigger: { trigger: '.about', start: 'top 75%' } });
  gsap.from('.about__list li', { x: 40, opacity: 0, stagger: .1, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.about__list', start: 'top 85%' } });

  gsap.from('.card', { y: 70, opacity: 0, stagger: .09, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.svc__grid', start: 'top 85%' } });

  // process: line fill + steps light up
  ScrollTrigger.create({ trigger: '.proc__steps', start: 'top 75%', end: 'bottom 45%', scrub: true,
    onUpdate: s => { $('#procFill').style.width = s.progress * 100 + '%'; const k = Math.min(psteps.length - 1, Math.floor(s.progress * psteps.length + .2)); psteps.forEach((p, j) => p.classList.toggle('is-on', j <= k)); } });
  gsap.from('.proc__steps li', { y: 40, opacity: 0, stagger: .1, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.proc__steps', start: 'top 85%' } });

  gsap.from('.pc', { y: 60, opacity: 0, stagger: .08, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.proj__grid', start: 'top 85%' } });
  gsap.from('.cmp__card', { y: 60, opacity: 0, stagger: .15, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.cmp__grid', start: 'top 85%' } });
  gsap.from('.cmp__card li', { x: -20, opacity: 0, stagger: .05, duration: .8, ease: 'expo.out', scrollTrigger: { trigger: '.cmp__grid', start: 'top 75%' } });
  gsap.from('.tst__mark', { scale: .4, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.tst', start: 'top 75%' } });
  gsap.from('.acc details', { y: 24, opacity: 0, stagger: .07, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.acc', start: 'top 88%' } });
  gsap.to('.ct__bg', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.ct', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.ms', { y: 80, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.ct', start: 'top 70%' } });
  gsap.from('.ct__cards > *', { y: 24, opacity: 0, stagger: .08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.ct__cards', start: 'top 92%' } });
  gsap.from('.ft__top h2', { y: 50, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.ft', start: 'top 85%' } });

  addEventListener('load', () => ScrollTrigger.refresh());
})();
