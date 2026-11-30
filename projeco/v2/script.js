/* PROJECO · Concept B · Editorial luxury · interactions */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const G = typeof window.gsap !== 'undefined';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const anim = G && !reduce;
  if (anim) document.documentElement.classList.add('js');
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (G) gsap.registerPlugin(ScrollTrigger);
  if (window.Lenis && anim) {
    lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    window.__lenis = lenis;
  }
  const goTo = sel => { const el = typeof sel === 'string' ? $(sel) : sel; if (!el) return; lenis ? lenis.scrollTo(el, { offset: -10 }) : el.scrollIntoView({ behavior: 'smooth' }); };
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'); if (h.length < 2) return; e.preventDefault(); close(); goTo(h); }));

  /* ---------- catalog / side cart ---------- */
  const I = '../assets/img/stock/';
  const CAT = {
    villa: { n: 'Villa Construction', d: 'Ground-up build, structure to keys', img: I + 'villa-hillside.jpg', k: 's' },
    interior: { n: 'Residential Interiors', d: 'Design & turnkey fit-out', img: I + 'bedroom-luxe.jpg', k: 's' },
    renovation: { n: 'Home Renovation', d: 'Modification & refurbishment', img: I + 'bathtub.jpg', k: 's' },
    office: { n: 'Office Fit-Out', d: 'Workplace design & build', img: I + 'office-lounge.jpg', k: 's' },
    fnb: { n: 'F&B Fit-Out', d: 'Restaurants, cafés & kitchens', img: I + 'cafe-industrial.jpg', k: 's' },
    commercial: { n: 'Commercial Fit-Out', d: 'Retail, clinics & showrooms', img: I + 'lobby-lounge.jpg', k: 's' },
    '3d': { n: '3D Visualisation', d: 'Walk through every room before we build', img: I + 'living-bright.jpg', k: 'a', tag: 'Most requested' },
    approvals: { n: 'Approvals Package', d: 'DM, DCD, DEWA, Trakhees & NOCs', img: I + 'blueprint.jpg', k: 'a' },
    landscape: { n: 'Landscape & Pool', d: 'Gardens, pools & outdoor lighting', img: I + 'villa-sunset-pool.jpg', k: 'a', for: ['villa', 'renovation'] },
    joinery: { n: 'Bespoke Joinery', d: 'Kitchens, wardrobes & feature walls', img: I + 'kitchen-island.jpg', k: 'a', for: ['interior', 'renovation', 'villa'] },
    smart: { n: 'Smart Home', d: 'Lighting, climate & security in one app', img: I + 'bedroom-glass.jpg', k: 'a', for: ['villa', 'interior'] },
    lighting: { n: 'Lighting Design', d: 'Layered scenes for mood & function', img: I + 'brass-pendants.jpg', k: 'a', for: ['fnb', 'commercial', 'office'] }
  };
  let plan = store.get('projecoPlanB2', []).filter(k => CAT[k]);
  const cart = $('#cart'), scrim = $('#scrim');
  function open() { clearTimeout(toast.t); $('#toast').classList.toggle('is-on', false); cart.classList.add('is-on'); scrim.classList.add('is-on'); cart.setAttribute('aria-hidden', 'false'); lenis && lenis.stop(); }
  function close() { if (!cart.classList.contains('is-on')) return; cart.classList.remove('is-on'); scrim.classList.remove('is-on'); cart.setAttribute('aria-hidden', 'true'); lenis && lenis.start(); }
  function toast(m) {
    const t = $('#toast'); t.innerHTML = `<span>${m}</span><button type="button">View plan</button>`;
    t.querySelector('button').onclick = () => { open(); t.classList.remove('is-on'); };
    t.classList.add('is-on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('is-on'), 3000);
  }
  function add(k, o = {}) {
    if (!CAT[k]) return;
    if (!plan.includes(k)) { plan.push(k); save(); if (!o.silent) toast(CAT[k].n + ' added to your plan'); }
    $$('.hd__plan').forEach(b => { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); });
    if (o.open && CAT[k].k === 's') open();
  }
  const rm = k => { plan = plan.filter(x => x !== k); save(); };
  const save = () => { store.set('projecoPlanB2', plan); render(); };
  function render() {
    const n = plan.length;
    $$('[data-plan-count]').forEach(e => (e.textContent = n));
    $('#cartEmpty').style.display = plan.some(k => CAT[k].k === 's') ? 'none' : '';
    $('#cartList').innerHTML = plan.map(k => `<li><img src="${CAT[k].img}" alt=""><div><b>${CAT[k].n}</b><span>${CAT[k].k === 'a' ? 'Add-on · ' : ''}${CAT[k].d}</span></div><button class="cart__rm" data-rm="${k}" aria-label="Remove ${CAT[k].n}">Remove</button></li>`).join('');
    $$('.cart__steps i').forEach(i => i.classList.toggle('is-on', n >= +i.dataset.lv));
    $('#cartMsg').innerHTML = n === 0 ? 'Add a service to begin your plan.' : n === 1 ? 'Add <b>one more</b> to have everything quoted as one package.' : n === 2 ? 'One package, one contract. Add <b>one more</b> for the full picture.' : '<b>Full-scope plan</b> — one contract, one timeline, one team.';
    const svc = plan.filter(k => CAT[k].k === 's');
    const score = k => (CAT[k].for ? (CAT[k].for.some(s => svc.includes(s)) ? 3 : 0) : 1) + (CAT[k].tag ? .5 : 0);
    const ups = Object.keys(CAT).filter(k => CAT[k].k === 'a' && !plan.includes(k)).sort((a, b) => score(b) - score(a)).slice(0, 3);
    $('#cartUpsWrap').style.display = ups.length ? '' : 'none';
    $('#cartUps').innerHTML = ups.map(k => { const c = CAT[k]; const tag = c.tag || (c.for && c.for.some(s => svc.includes(s)) ? 'Pairs with your plan' : ''); return `<div class="upx"><div class="upx__i"><img src="${c.img}" alt="" loading="lazy"></div><div>${tag ? `<small>${tag}</small>` : ''}<b>${c.n}</b><span>${c.d}</span></div><button data-add="${k}" aria-label="Add ${c.n}"><svg><use href="#i-plus"/></svg></button></div>`; }).join('');
    $$('.addl').forEach(b => { const on = plan.includes(b.dataset.add); b.classList.toggle('is-added', on); b.querySelector('span').textContent = on ? 'Added to plan' : 'Add to my plan'; });
    const mp = $('#msPlan'); mp.hidden = !n; mp.innerHTML = 'Your plan: ' + plan.map(k => `<em>${CAT[k].n}</em>`).join('');
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]');
    if (a) { e.preventDefault(); e.stopPropagation(); const k = a.dataset.add; if (plan.includes(k) && a.classList.contains('addl')) { rm(k); return; } add(k, { open: !cart.classList.contains('is-on') }); return; }
    const r = e.target.closest('[data-rm]'); if (r) { rm(r.dataset.rm); return; }
    if (e.target.closest('[data-open-plan]')) open();
  });
  $('#cartX').onclick = close; scrim.onclick = close;
  addEventListener('keydown', e => e.key === 'Escape' && close());
  $('#cartGo').addEventListener('click', () => { const s = plan.find(k => CAT[k].k === 's'); const r = s && $(`.ms__opts input[value="${s}"]`); if (r) { r.checked = true; goStep(1); } });
  render();

  /* ---------- header ---------- */
  const hd = $('#hd'); let lastY = 0;
  const secs = $$('main section[id]');
  const onScroll = () => {
    const y = scrollY;
    hd.classList.toggle('is-solid', y > 30);
    hd.classList.toggle('is-hidden', y > 700 && y > lastY && !cart.classList.contains('is-on'));
    lastY = y;
    let cur = ''; secs.forEach(s => { if (s.getBoundingClientRect().top < 160) cur = s.id; });
    $$('.hd__l a').forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === '#' + cur));
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- hero enquiry ---------- */
  $('#enq').addEventListener('submit', e => {
    e.preventDefault();
    const t = $('#eType').value, area = $('#eArea').value;
    add(t, { silent: true });
    const r = $(`.ms__opts input[value="${t}"]`); if (r) r.checked = true;
    if (area !== 'Elsewhere') $('#msArea').value = area;
    goStep(1); goTo('#contact');
  });

  /* ---------- expertise list ---------- */
  const items = $$('#expList li'), frame = $('#expFrame'), cap = $('#expCap');
  let fi = 0; const fimgs = $$('img', frame);
  function setExp(li) {
    if (li.classList.contains('is-on')) return;
    items.forEach(x => x.classList.toggle('is-on', x === li));
    cap.textContent = li.querySelector('.exp__n').textContent + ' — ' + li.querySelector('.exp__t').textContent;
    const cur = fimgs[fi], nx = fimgs[1 - fi]; fi = 1 - fi;
    nx.src = li.dataset.img;
    nx.classList.add('is-on');
    if (anim) {
      gsap.set(nx, { zIndex: 2, opacity: 1 }); gsap.set(cur, { zIndex: 1 });
      gsap.fromTo(nx, { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.15 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.1, ease: 'expo.inOut', overwrite: true, onComplete: () => cur.classList.toggle('is-on', false) });
    } else cur.classList.toggle('is-on', false);
  }
  items.forEach(li => {
    const row = li.querySelector('.exp__row');
    row.addEventListener('click', () => setExp(li));
    if (matchMedia('(hover:hover)').matches) row.addEventListener('mouseenter', () => setExp(li));
  });

  /* ---------- testimonials ---------- */
  const qs = $$('#tq blockquote'); let qi = 0;
  const setQ = i => { qi = (i + qs.length) % qs.length; qs.forEach((q, j) => q.classList.toggle('is-on', j === qi)); $('#tNum').textContent = `0${qi + 1} / 0${qs.length}`; };
  $('#tNext').onclick = () => setQ(qi + 1); $('#tPrev').onclick = () => setQ(qi - 1);
  setInterval(() => document.visibilityState === 'visible' && setQ(qi + 1), 7000);

  /* ---------- FAQ: one open ---------- */
  $$('.acc details').forEach(d => d.addEventListener('toggle', () => { if (d.open) $$('.acc details').forEach(x => x !== d && (x.open = false)); }));

  /* ---------- multi-step form ---------- */
  const ms = $('#ms'), steps = $$('.ms__s', ms), next = $('#msNext'), back = $('#msBack');
  let mi = 0;
  function goStep(i) {
    mi = i; steps.forEach((s, j) => s.classList.toggle('is-on', j === i));
    $('#msBar').style.width = ((i + 1) / 3 * 100) + '%';
    $('#msLbl').textContent = `0${i + 1} / 03`;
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

  /* ---------- statement words ---------- */
  const st = $('[data-reveal-words]');
  if (st) {
    // wrap text nodes word-by-word, keep inline .pic spans
    [...st.childNodes].forEach(nd => {
      if (nd.nodeType !== 3) return;
      const frag = document.createDocumentFragment();
      nd.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) frag.appendChild(document.createTextNode(w)); else { const s = document.createElement('span'); s.className = 'w'; s.textContent = w; frag.appendChild(s); } });
      nd.replaceWith(frag);
    });
    if (!anim) $$('.w', st).forEach(w => (w.style.opacity = 1));
  }

  /* ---------- method (sticky story) ---------- */
  const msteps = $$('.mstep'), mimgs = $$('#methFrame img'); let mcur = 0;
  function setMeth(i) {
    if (i === mcur) return; const dir = i > mcur ? 1 : -1; const prev = mcur; mcur = i;
    msteps.forEach((s, j) => s.classList.toggle('is-on', j === i));
    $('#methNum').textContent = '0' + (i + 1);
    const ni = mimgs[i];
    mimgs.forEach((m, j) => (m.style.zIndex = j === i ? 3 : j === prev ? 2 : 1));
    ni.classList.add('is-on');
    if (anim) gsap.fromTo(ni, { clipPath: dir > 0 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)', scale: 1.12 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.1, ease: 'expo.inOut', overwrite: true, onComplete: () => mimgs.forEach((m, j) => j !== mcur && m.classList.toggle('is-on', false)) });
    else mimgs.forEach((m, j) => j !== i && m.classList.toggle('is-on', false));
  }

  if (!anim) { $$('[data-count]').forEach(e => (e.textContent = e.dataset.count)); return; }

  /* ================= GSAP choreography ================= */
  const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
  intro.to('.curtain span', { opacity: 0, y: -20, duration: .6, delay: .3, ease: 'power2.in' })
    .to('.curtain', { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, '-=.1')
    .from('.hero__h .ln>span', { yPercent: 110, duration: 1.4, stagger: .1 }, '-=.55')
    .from('.hero__lbl', { opacity: 0, y: 16, duration: 1 }, '-=1.1')
    .from('.arch', { yPercent: 40, opacity: 0, duration: 1.6, stagger: .12 }, '-=1.1')
    .from('.arch img', { scale: 1.5, duration: 2.2, stagger: .12 }, '<')
    .from('.seal', { scale: 0, rotate: -120, duration: 1.4 }, '-=1.4')
    .from('.enq > *', { y: 24, opacity: 0, stagger: .08, duration: 1 }, '-=1.2')
    .from('.hd', { y: -30, opacity: 0, duration: 1 }, '-=1.4');

  // hero arch parallax
  gsap.to('.arch--l', { yPercent: -14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.arch--r', { yPercent: -22, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.arch--c img', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // headings & labels
  $$('.h2, .ct__h, .ft__big').forEach(el => gsap.from(el, { y: 60, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
  $$('.lbl').forEach(el => { if (el.closest('.hero') || el.closest('.cart')) return; gsap.from(el, { opacity: 0, x: -20, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }); });

  // statement word scrub + inline pics pop
  gsap.to('.stmt__t .w', { opacity: 1, stagger: .05, ease: 'none', scrollTrigger: { trigger: '.stmt__t', start: 'top 78%', end: 'bottom 45%', scrub: true } });
  gsap.from('.pic', { width: 0, duration: 1.2, ease: 'expo.out', stagger: .15, scrollTrigger: { trigger: '.stmt__t', start: 'top 70%' } });
  gsap.from('.figs > div', { y: 40, opacity: 0, stagger: .1, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.figs', start: 'top 88%' } });
  $$('[data-count]').forEach(el => { const o = { v: 0 }; ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => gsap.to(o, { v: +el.dataset.count, duration: 2, ease: 'power3.out', onUpdate: () => (el.textContent = Math.round(o.v)) }) }); });

  // expertise
  gsap.from('#expList li', { y: 30, opacity: 0, stagger: .07, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '#expList', start: 'top 85%' } });
  gsap.from('.exp__frame', { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 0 0)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: '.exp__frame', start: 'top 85%' } });

  // band parallax + quote
  gsap.to('.band__img', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.band', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.band blockquote', { y: 80, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.band', start: 'top 60%' } });

  // method: activate step at center
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    msteps.forEach((s, i) => ScrollTrigger.create({ trigger: s, start: 'top 60%', end: 'bottom 60%', onToggle: self => self.isActive && setMeth(i) }));
  });
  mm.add('(max-width: 900px)', () => {
    msteps.forEach((s, i) => ScrollTrigger.create({ trigger: s, start: 'top 70%', onEnter: () => setMeth(i), onLeaveBack: () => setMeth(Math.max(0, i - 1)) }));
  });

  // work editorial: reveal + inner parallax
  $$('.ed__item').forEach(it => {
    const img = it.querySelector('img');
    gsap.from(it.querySelector('.ed__img'), { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: it, start: 'top 85%' } });
    gsap.from(it.querySelector('.ed__cap'), { y: 30, opacity: 0, duration: 1.2, delay: .4, ease: 'expo.out', scrollTrigger: { trigger: it, start: 'top 85%' } });
    gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: it, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // pillars, approvals, testimonial, faq, contact
  gsap.from('.pil__c', { y: 50, opacity: 0, stagger: .1, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.pil__grid', start: 'top 85%' } });
  gsap.from('.pil__c svg', { scale: 0, rotate: -90, stagger: .1, duration: 1.2, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.pil__grid', start: 'top 80%' } });
  gsap.from('.apv__row img', { y: 20, opacity: 0, stagger: .05, duration: .9, ease: 'expo.out', scrollTrigger: { trigger: '.apv', start: 'top 92%' } });
  gsap.from('.tst__arch', { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 0 0)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: '.tst', start: 'top 75%' } });
  gsap.from('.tst__arch img', { scale: 1.3, duration: 2, ease: 'expo.out', scrollTrigger: { trigger: '.tst', start: 'top 75%' } });
  gsap.from('.acc details', { y: 24, opacity: 0, stagger: .07, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.acc', start: 'top 88%' } });
  gsap.to('.ct__img', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.ct', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.ms', { y: 80, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.ct', start: 'top 70%' } });
  gsap.from('.ct__list li', { y: 24, opacity: 0, stagger: .08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.ct__list', start: 'top 92%' } });

  addEventListener('load', () => ScrollTrigger.refresh());
})();
