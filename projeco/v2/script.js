/* PROJECO · Concept B · interactions */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const G = typeof window.gsap !== 'undefined';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (G && !reduce) document.documentElement.classList.add('js');
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

  /* ---------- catalog ---------- */
  const I = '../assets/img/stock/';
  const CAT = {
    villa: { n: 'Villa Construction', d: 'Ground-up build, structure to keys', img: I + 'villa-pool-day.jpg', k: 's' },
    interior: { n: 'Residential Interior', d: 'Design + turnkey fit-out', img: I + 'living-low.jpg', k: 's' },
    renovation: { n: 'Home Renovation', d: 'Modification & refurbishment', img: I + 'staircase.jpg', k: 's' },
    office: { n: 'Office Fit-Out', d: 'Workplace design & build', img: I + 'office-lounge.jpg', k: 's' },
    fnb: { n: 'F&B Fit-Out', d: 'Restaurants, cafés & kitchens', img: I + 'rooftop-lounge.jpg', k: 's' },
    commercial: { n: 'Commercial Fit-Out', d: 'Retail, clinics & showrooms', img: I + 'lobby-lounge.jpg', k: 's' },
    '3d': { n: '3D Visualisation', d: 'See every room before we build', img: I + 'living-bright.jpg', ic: 'i-cube', k: 'a', tag: 'Most popular' },
    approvals: { n: 'Approvals Package', d: 'DM, DCD, DEWA, Trakhees & NOCs', img: I + 'blueprint.jpg', ic: 'i-doc', k: 'a' },
    landscape: { n: 'Landscape & Pool', d: 'Outdoor living, pools & lighting', img: I + 'villa-sunset-pool.jpg', ic: 'i-leaf', k: 'a', for: ['villa', 'renovation'] },
    joinery: { n: 'Bespoke Joinery', d: 'Kitchens, wardrobes, feature walls', img: I + 'kitchen-island.jpg', ic: 'i-saw', k: 'a', for: ['interior', 'renovation', 'villa'] },
    smart: { n: 'Smart Home', d: 'Lighting, climate & security in one app', img: I + 'bedroom-glass.jpg', ic: 'i-smart', k: 'a', for: ['villa', 'interior'] },
    lighting: { n: 'Lighting Design', d: 'Layered scenes for mood & function', img: I + 'brass-pendants.jpg', ic: 'i-bulb', k: 'a', for: ['fnb', 'commercial', 'office'] }
  };
  let plan = store.get('projecoPlanB', []).filter(k => CAT[k]);
  const cart = $('#cart'), scrim = $('#scrim');
  const open = () => { cart.classList.add('is-on'); scrim.classList.add('is-on'); cart.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; };
  const close = () => { cart.classList.remove('is-on'); scrim.classList.remove('is-on'); cart.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; };
  function toast(m) {
    const t = $('#toast'); t.innerHTML = `<span>${m}</span><button type="button">View plan</button>`;
    t.querySelector('button').onclick = () => { open(); t.classList.remove('is-on'); };
    t.classList.add('is-on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('is-on'), 3000);
  }
  function add(k, o = {}) {
    if (!CAT[k]) return;
    if (!plan.includes(k)) { plan.push(k); save(); if (!o.silent) toast('✓ ' + CAT[k].n + ' added to your plan'); }
    $$('.planchip').forEach(b => { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); });
    if (o.open && CAT[k].k === 's') open();
  }
  const rm = k => { plan = plan.filter(x => x !== k); save(); };
  const save = () => { store.set('projecoPlanB', plan); render(); };
  function render() {
    const n = plan.length;
    $$('[data-plan-count]').forEach(e => (e.textContent = n));
    $('#cartEmpty').style.display = plan.some(k => CAT[k].k === 's') ? 'none' : '';
    $('#cartList').innerHTML = plan.map(k => `<li><img src="${CAT[k].img}" alt=""><div><b>${CAT[k].n}</b><span>${CAT[k].k === 'a' ? 'Add-on · ' : ''}${CAT[k].d}</span></div><button class="cart__rm" data-rm="${k}" aria-label="Remove ${CAT[k].n}">Remove</button></li>`).join('');
    $$('.cart__steps i').forEach(i => i.classList.toggle('is-on', n >= +i.dataset.lv));
    $('#cartMsg').innerHTML = n === 0 ? 'Add a service to start your plan.' : n === 1 ? 'Add <b>1 more</b> item to quote everything in one package.' : n === 2 ? 'One package. Add <b>1 more</b> for a full-scope plan.' : '<b>Full-scope plan</b> — one contract, one timeline, one team.';
    const svc = plan.filter(k => CAT[k].k === 's');
    const score = k => (CAT[k].for ? (CAT[k].for.some(s => svc.includes(s)) ? 3 : 0) : 1) + (CAT[k].tag ? .5 : 0);
    const ups = Object.keys(CAT).filter(k => CAT[k].k === 'a' && !plan.includes(k)).sort((a, b) => score(b) - score(a)).slice(0, 3);
    $('#cartUpsWrap').style.display = ups.length ? '' : 'none';
    $('#cartUps').innerHTML = ups.map(k => { const c = CAT[k]; const tag = c.tag || (c.for && c.for.some(s => svc.includes(s)) ? 'Pairs with your plan' : ''); return `<div class="upx"><div class="upx__i"><img src="${c.img}" alt="" loading="lazy"><svg><use href="#${c.ic}"/></svg></div><div>${tag ? `<small>${tag}</small>` : ''}<b>${c.n}</b><span>${c.d}</span></div><button data-add="${k}"><svg><use href="#i-plus"/></svg>Add</button></div>`; }).join('');
    $$('[data-add]').forEach(b => { const on = plan.includes(b.dataset.add); b.classList.toggle('is-added', on); const s = b.querySelector('span'); if (b.classList.contains('tile__add') && s) s.textContent = on ? 'Added' : 'Add'; });
    const mp = $('#msPlan'); mp.hidden = !n; mp.innerHTML = 'Your plan: ' + plan.map(k => `<em>${CAT[k].n}</em>`).join('');
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]');
    if (a) { e.preventDefault(); const k = a.dataset.add; if (plan.includes(k) && (a.classList.contains('tile__add') || a.classList.contains('mini'))) { rm(k); return; } add(k, { open: !cart.classList.contains('is-on') }); return; }
    const r = e.target.closest('[data-rm]'); if (r) { rm(r.dataset.rm); return; }
    if (e.target.closest('[data-open-plan]')) open();
  });
  $('#cartX').onclick = close; scrim.onclick = close;
  addEventListener('keydown', e => e.key === 'Escape' && close());
  $('#cartGo').addEventListener('click', () => close());
  render();

  /* ---------- header ---------- */
  const hdr = $('#hdr');
  const secs = $$('main section[id]');
  addEventListener('scroll', () => {
    hdr.classList.toggle('is-stuck', scrollY > 40);
    let cur = ''; secs.forEach(s => { if (s.getBoundingClientRect().top < 140) cur = s.id; });
    $$('.hdr__nav a').forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === '#' + cur));
  }, { passive: true });

  /* ---------- hero builder ---------- */
  $('#builder').addEventListener('submit', e => {
    e.preventDefault();
    const t = $('#bType').value, area = $('#bArea').value;
    add(t, { silent: true });
    const r = $(`.ms__opts input[value="${t}"]`); if (r) r.checked = true;
    if (area !== 'another area') $('#msArea').value = area;
    goStep(1);
    $('#contact').scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------- accordion ---------- */
  const panes = $$('.accord__p');
  let accI = 0, accT;
  const setAcc = i => { accI = i; panes.forEach((p, j) => p.classList.toggle('is-on', j === i)); };
  panes.forEach((p, i) => { p.addEventListener('mouseenter', () => { setAcc(i); clearInterval(accT); }); p.addEventListener('focus', () => setAcc(i)); });
  accT = setInterval(() => setAcc((accI + 1) % panes.length), 3800);
  $('#accord').addEventListener('mouseleave', () => { clearInterval(accT); accT = setInterval(() => setAcc((accI + 1) % panes.length), 3800); });

  /* ---------- audience switch ---------- */
  const sw = $('.switch'), swBg = $('.switch__bg');
  const moveBg = b => { swBg.style.width = b.offsetWidth + 'px'; swBg.style.transform = `translateX(${b.offsetLeft - 5}px)`; };
  $$('.switch button').forEach(b => b.addEventListener('click', () => {
    $$('.switch button').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-selected', x === b); });
    moveBg(b);
    $$('.aud__p').forEach(p => p.classList.toggle('is-on', p.dataset.panel === b.dataset.aud));
    if (G) { const p = $(`.aud__p[data-panel="${b.dataset.aud}"]`); gsap.from(p.querySelectorAll('.aud__big,.aud__small,.aud__float,.aud__copy > *'), { y: 24, opacity: 0, stagger: .06, duration: .7, ease: 'expo.out' }); }
  }));
  const syncBg = () => moveBg($('.switch button.is-on'));
  addEventListener('resize', syncBg); addEventListener('load', syncBg); syncBg();

  /* ---------- process stepper ---------- */
  const sb = $$('.steps button'), sp = $$('.stage__p');
  let si = 0, stTween, stLive = false;
  function setStep(i) {
    si = i;
    sb.forEach((b, j) => { b.classList.toggle('is-on', j === i); b.classList.toggle('is-done', j < i); b.querySelector('i').style.width = j < i ? '100%' : '0'; });
    sp.forEach((p, j) => p.classList.toggle('is-on', j === i));
    if (G) gsap.from(sp[i].children, { y: 20, opacity: 0, stagger: .08, duration: .7, ease: 'expo.out' });
    runBar();
  }
  function runBar() {
    if (stTween) stTween.kill();
    if (!G || !stLive) return;
    const bar = sb[si].querySelector('i');
    stTween = gsap.fromTo(bar, { width: '0%' }, { width: '100%', duration: 5, ease: 'none', onComplete: () => setStep((si + 1) % sb.length) });
  }
  sb.forEach((b, i) => b.addEventListener('click', () => setStep(i)));

  /* ---------- case gallery ---------- */
  $$('.case__thumbs button').forEach(b => b.addEventListener('click', () => {
    $$('.case__thumbs button').forEach(x => x.classList.toggle('is-on', x === b));
    const m = $('#caseMain'); m.style.opacity = 0; setTimeout(() => { m.src = b.dataset.src; m.onload = () => (m.style.opacity = 1); }, 250);
  }));

  /* ---------- rail ---------- */
  const rail = $('#rail'), rbar = $('#railBar');
  const upd = () => { const max = rail.scrollWidth - rail.clientWidth; const vis = rail.clientWidth / rail.scrollWidth; rbar.style.width = Math.max(vis, max ? (rail.scrollLeft / max) : 1) * 100 + '%'; };
  rail.addEventListener('scroll', upd, { passive: true }); upd();
  const step = () => rail.querySelector('figure').offsetWidth + 16;
  $('#sNext').onclick = () => rail.scrollBy({ left: step(), behavior: 'smooth' });
  $('#sPrev').onclick = () => rail.scrollBy({ left: -step(), behavior: 'smooth' });
  let dx = null, sl = 0;
  rail.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; dx = e.clientX; sl = rail.scrollLeft; rail.classList.add('is-drag'); });
  addEventListener('pointermove', e => { if (dx !== null) rail.scrollLeft = sl - (e.clientX - dx); });
  addEventListener('pointerup', () => { dx = null; rail.classList.remove('is-drag'); });

  /* ---------- areas ---------- */
  const aImg = $('#areaImg'), aTag = $('#areaTag');
  $$('#areaList li').forEach(li => {
    const on = () => {
      if (li.classList.contains('is-on')) return;
      $$('#areaList li').forEach(x => x.classList.toggle('is-on', x === li));
      aTag.textContent = li.querySelector('span').textContent;
      if (G) gsap.fromTo(aImg, { opacity: .3, scale: 1.06 }, { opacity: 1, scale: 1, duration: .8, ease: 'expo.out' });
      aImg.src = li.dataset.img;
    };
    li.addEventListener('mouseenter', on); li.addEventListener('click', on);
  });

  /* ---------- quotes ---------- */
  const qs = $$('#quotes blockquote'), qd = $$('#qDots button'); let qi = 0;
  const setQ = i => { qi = i; qs.forEach((q, j) => q.classList.toggle('is-on', j === i)); qd.forEach((d, j) => d.classList.toggle('is-on', j === i)); };
  qd.forEach((d, i) => d.addEventListener('click', () => setQ(i)));
  setInterval(() => setQ((qi + 1) % qs.length), 6000);

  /* ---------- FAQ: one open at a time ---------- */
  $$('.acc details').forEach(d => d.addEventListener('toggle', () => { if (d.open) $$('.acc details').forEach(x => x !== d && (x.open = false)); }));

  /* ---------- multi-step form ---------- */
  const ms = $('#ms'), steps = $$('.ms__s', ms), next = $('#msNext'), back = $('#msBack');
  let mi = 0;
  function goStep(i) {
    mi = i; steps.forEach((s, j) => s.classList.toggle('is-on', j === i));
    $('#msBar').style.width = ((i + 1) / 3 * 100) + '%';
    $('#msLbl').textContent = `Step ${i + 1} of 3`;
    back.hidden = i === 0;
    next.innerHTML = i === 2 ? 'Send my request <svg><use href="#i-arrow"/></svg>' : 'Continue <svg><use href="#i-arrow"/></svg>';
  }
  $$('.ms__opts input').forEach(r => r.addEventListener('change', () => { add(r.value, { silent: true }); setTimeout(() => goStep(1), 250); }));
  next.addEventListener('click', () => {
    if (mi === 0 && !$('.ms__opts input:checked')) { const o = $('.ms__opts'); if (G) gsap.fromTo(o, { x: -8 }, { x: 0, duration: .5, ease: 'elastic.out(1,.3)' }); return; }
    if (mi < 2) return goStep(mi + 1);
    let ok = true;
    ['#msName', '#msPhone'].forEach(s => { const el = $(s); const bad = !el.value.trim(); el.parentElement.classList.toggle('is-err', bad); if (bad) ok = false; });
    if (!ok) return;
    steps.forEach(s => s.classList.remove('is-on'));
    $('.ms__done').hidden = false; $('.ms__nav').style.display = 'none'; $('.ms__top').style.display = 'none';
  });
  back.addEventListener('click', () => mi > 0 && goStep(mi - 1));
  $('#cartGo').addEventListener('click', () => { if (plan.length) { const s = plan.find(k => CAT[k].k === 's'); const r = s && $(`.ms__opts input[value="${s}"]`); if (r) { r.checked = true; goStep(1); } } });
  goStep(0);

  /* ---------- counters + GSAP reveals ---------- */
  if (!G || reduce) { $$('[data-count]').forEach(e => (e.textContent = e.dataset.count)); stLive = false; return; }
  gsap.registerPlugin(ScrollTrigger);
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('.hero__h .ln>span', { yPercent: 105, duration: 1.2, stagger: .1 })
    .to('.hero .rv', { opacity: 1, y: 0, duration: 1, stagger: .1 }, .3)
    .from('.accord__p', { y: 60, opacity: 0, duration: 1.2, stagger: .08 }, .5);
  $$('.rv').forEach(el => { if (!el.closest('.hero')) gsap.to(el, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }); });
  $$('.h2, .h3').forEach(el => gsap.from(el, { y: 36, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
  gsap.from('.logos__grid img', { y: 16, opacity: 0, stagger: .05, duration: .8, ease: 'expo.out', scrollTrigger: { trigger: '.logos', start: 'top 90%' } });
  gsap.from('.tile', { y: 50, opacity: 0, stagger: .08, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.bento__grid', start: 'top 85%' } });
  gsap.from('.cmp__row', { x: 30, opacity: 0, stagger: .07, duration: .9, ease: 'expo.out', scrollTrigger: { trigger: '.cmp', start: 'top 80%' } });
  gsap.from('.aud__media img', { clipPath: 'inset(0 0 100% 0 round 20px)', stagger: .15, duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: '.aud__panels', start: 'top 80%' } });
  gsap.from('.case__main', { clipPath: 'inset(10% 10% 10% 10% round 20px)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.case', start: 'top 75%' } });
  gsap.from('.rail figure', { x: 80, opacity: 0, stagger: .07, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.rail', start: 'top 85%' } });
  gsap.from('#areaList li', { x: -30, opacity: 0, stagger: .06, duration: .8, ease: 'expo.out', scrollTrigger: { trigger: '#areaList', start: 'top 85%' } });
  gsap.from('.acc details', { y: 20, opacity: 0, stagger: .06, duration: .8, ease: 'expo.out', scrollTrigger: { trigger: '.acc', start: 'top 85%' } });
  gsap.from('.ms, .ci li, .map', { y: 30, opacity: 0, stagger: .08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.contact', start: 'top 75%' } });
  $$('[data-count]').forEach(el => { const o = { v: 0 }; ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(o, { v: +el.dataset.count, duration: 1.8, ease: 'power3.out', onUpdate: () => (el.textContent = Math.round(o.v)) }) }); });
  ScrollTrigger.create({ trigger: '.proc', start: 'top 60%', end: 'bottom 20%', onToggle: s => { stLive = s.isActive; runBar(); } });
  addEventListener('load', () => ScrollTrigger.refresh());
})();
