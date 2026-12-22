/* Wees Voorbereid · V2 homepage only (shared cart, header, FAQ and notes live in core.js) */
(() => {
  const { $$, P, R, eur, pic, url, reduce, fine, add, flash, cut, pad, reviewCard } = WV;
  /* a section can be removed in the theme editor: missing elements become a harmless dummy */
  const $ = s => document.querySelector(s) || document.createElement('div');
  if (!document.querySelector('.hero, .finder, .packs, .singles')) return;
  const isM = () => innerWidth <= 760;

  /* ---------- Mobile sticky buy bar ---------- */
  const sticky = $('#sticky'), hero = $('#hero');
  function onScroll() {
    const heroEnd = hero.offsetTop + hero.offsetHeight;
    const nearEnd = innerHeight + scrollY > document.body.scrollHeight - 900;
    sticky.classList.toggle('show', scrollY > heroEnd && !nearEnd);
  }
  addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Hero: product parallax ---------- */
  const vis = $('#heroVis'), fls = $$('.fl', vis);
  if (fine && !reduce) {
    let tx = 0, ty = 0, x = 0, y = 0;
    vis.addEventListener('pointermove', e => { const r = vis.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width - .5; ty = (e.clientY - r.top) / r.height - .5; });
    vis.addEventListener('pointerleave', () => { tx = 0; ty = 0; });
    (function loop() {
      x += (tx - x) * .08; y += (ty - y) * .08;
      fls.forEach(f => { const d = +f.dataset.d; f.style.translate = `${x * -22 * d}px ${y * -22 * d}px`; });
      requestAnimationFrame(loop);
    })();
    $$('.magnetic').forEach(m => {
      m.addEventListener('pointermove', e => { const r = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
      m.addEventListener('pointerleave', () => m.style.transform = '');
    });
  }

  /* ---------- Dispatch countdown ---------- */
  function tick() {
    const k = cut();
    $('#cutoff').innerHTML = k.open ? `Bestel binnen <b>${k.h}u ${pad(k.m)}m</b> · vandaag verzonden` : `Nu besteld = <b>volgende werkdag</b> verzonden`;
    $('#cutoff2').textContent = k.open ? `Vandaag verzonden (nog ${k.h}u ${pad(k.m)}m)` : 'Volgende werkdag verzonden';
    $('#bClock').textContent = k.open ? `${pad(k.h)}:${pad(k.m)}:${pad(k.s)}` : 'Morgen';
    $('#bClockTxt').textContent = k.open ? 'Nog zo lang om te bestellen voor verzending vandaag (voor 15:00)' : 'Besteld voor 15:00 op een werkdag = dezelfde dag verzonden';
  }
  tick(); setInterval(tick, 1000);

  /* ---------- Pack buttons with battery order bump ---------- */
  document.addEventListener('click', e => {
    const pk = e.target.closest('[data-pk]'); if (!pk) return;
    const it = [];
    if ($('#bump').checked && WV.variantOf('batterijen')) it.push({ id: WV.variantOf('batterijen').id, quantity: 1 });
    const v = WV.variantOf(pk.dataset.pk); if (!v) return; it.push({ id: v.id, quantity: 1 });
    WV.addMany(it); flash(pk);
  });

  /* ---------- Compare ---------- */
  $('#cmpBtn').addEventListener('click', function () {
    const c = $('#compare'); c.hidden = !c.hidden; this.classList.toggle('open', !c.hidden);
    this.setAttribute('aria-expanded', !c.hidden);
    this.firstChild.textContent = c.hidden ? 'Vergelijk alle details ' : 'Verberg vergelijking ';
    window.ScrollTrigger && ScrollTrigger.refresh();
    if (!c.hidden) WV.lenis ? WV.lenis.scrollTo(c, { offset: -120 }) : c.scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------- Finder ---------- */
  const ans = {}, qs = $$('.q'); let qi = 0;
  const show = i => {
    qs.forEach(q => q.classList.remove('on')); qs[i].classList.add('on'); qi = i;
    $('#fBar').style.width = Math.min(100, (i + 1) / 3 * 100) + '%';
    $('#fStep').textContent = i < 3 ? `Vraag ${i + 1} van 3` : 'Klaar! Dit raden we aan';
  };
  $$('.q-opts button').forEach(b => b.addEventListener('click', () => {
    ans[qi] = b.dataset.v;
    if (qi < 2) return show(qi + 1);
    let k = ans[1]; if (ans[0] === '4') k = 'premium'; if (!P[k]) return;
    const why = { basis: 'Alles om 72 uur zelfredzaam te zijn, voor de scherpste prijs.', plus: 'Het luxe pakket: lamp met zonnepaneel en powerbank, waterdichte opbergzak en dubbel zoveel vuur.', premium: ans[0] === '4' ? 'Voor jouw gezin: 4 nooddekens en een extra grote powerbank, zodat iedereen warm en bereikbaar blijft.' : 'De beste toestellen: noodradio op zonlicht, extra grote powerbank en 4 nooddekens.' }[k];
    $('#resImg').src = pic(k); $('#resName').textContent = P[k].n; $('#resWhy').textContent = why;
    $('#resPrice').innerHTML = `${eur(P[k].p)}<s>${eur(P[k].c)}</s>`;
    $('#resMore').href = url(k);
    $('#resExtra').innerHTML = ans[2] === 'yes' && P.basis ? `<label class="res-x"><input type="checkbox" id="carBox" checked><img src="${pic('basis')}" alt=""><span><b>+ BASIS voor in de auto</b> · ${eur(P.basis.p)}<br><small>Compact, past in de koffer</small></span></label>` : '';
    const upd = () => $('#resAdd').textContent = `In winkelwagen · ${eur(P[k].p + ($('#carBox') && $('#carBox').checked ? P.basis.p : 0))}`;
    $('#resAdd').dataset.k = k; upd(); $('#carBox') && $('#carBox').addEventListener('change', upd);
    show(3);
  }));
  $('#resAdd').addEventListener('click', function () { const cb = document.querySelector('#carBox'), it = [];
    if (cb && cb.checked) it.push({ id: WV.variantOf('basis').id, quantity: 1 });
    it.push({ id: WV.variantOf(this.dataset.k).id, quantity: 1 }); WV.addMany(it); });
  $('#resAgain').addEventListener('click', () => show(0));

  /* ---------- Reviews wall ---------- */
  const RV = (window.WV_REVIEWS && window.WV_REVIEWS.length) ? window.WV_REVIEWS : R, h = Math.ceil(RV.length / 2);
  const rowA = RV.slice(0, h), rowB = RV.slice(h).length ? RV.slice(h) : RV;
  $('#rvA').innerHTML = [...rowA, ...rowA].map(reviewCard).join('');
  $('#rvB').innerHTML = [...rowB, ...rowB].map((r, i) => reviewCard(r, i + 1)).join('');

  /* ---------- Singles shelf ---------- */
  const singles = (window.WV_SHELF && window.WV_SHELF.length ? window.WV_SHELF.map(WV.key) : WV.SINGLES).filter(k => P[k] && !P[k].pack);
  $('#gridP').innerHTML = singles.map(k => { const p = P[k];
    return `<article class="pc" data-cat="${p.cat}"><a href="${url(k)}" class="pc-img" draggable="false">${p.promo ? '<span class="pc-tag">Promo</span>' : ''}<img src="${pic(k)}" alt="${p.n}" loading="lazy" draggable="false"></a><div class="pc-b"><span class="pc-cat">${p.cat}</span><h3><a href="${url(k)}" draggable="false">${p.n}</a></h3><div class="pc-f"><span class="pc-p">${p.from ? '<small>vanaf</small>' : ''}${eur(p.p)}${p.c ? `<s>${eur(p.c)}</s>` : ''}</span><button class="qadd" data-qadd="${k}" aria-label="${p.n} toevoegen"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button></div></div></article>`; }).join('')
    + `<a href="${window.WV_SHELF_URL || WV.ROOT + 'collections/losse-producten'}" class="pc pc-more"><span>Bekijk alle<br><em>losse producten</em></span><i><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></i></a>`;
  const shelf = $('#shelf');
  $$('#chips button').forEach(b => b.addEventListener('click', () => {
    $$('#chips button').forEach(x => x.classList.remove('on')); b.classList.add('on');
    $$('.pc[data-cat]').forEach(c => c.classList.toggle('hidden', b.dataset.f !== 'all' && c.dataset.cat !== b.dataset.f));
    shelf.scrollTo({ left: 0, behavior: 'smooth' });
  }));
  $('#sgPrev').addEventListener('click', () => shelf.scrollBy({ left: -612, behavior: 'smooth' }));
  $('#sgNext').addEventListener('click', () => shelf.scrollBy({ left: 612, behavior: 'smooth' }));
  if (fine) {
    let down = false, sx = 0, sl = 0, moved = false;
    shelf.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; down = true; moved = false; sx = e.clientX; sl = shelf.scrollLeft; shelf.style.scrollSnapType = 'none'; shelf.style.cursor = 'grabbing'; });
    addEventListener('pointermove', e => { if (!down) return; const d = e.clientX - sx; if (Math.abs(d) > 4) moved = true; shelf.scrollLeft = sl - d; });
    addEventListener('pointerup', () => { if (!down) return; down = false; shelf.style.scrollSnapType = ''; shelf.style.cursor = ''; });
    // a drag should not open the product
    shelf.addEventListener('click', e => { if (moved && e.target.closest('a')) { e.preventDefault(); moved = false; } }, true);
  }

  /* ---------- Statement words ---------- */
  const st = $('#stText');
  if (st.textContent) st.innerHTML = st.textContent.split(' ').map(w => `<span class="sw">${w}</span>`).join(' ');
  const words = $$('.sw', st);

  /* ---------- Lead form ---------- */

  /* ---------- 72 hours ---------- */
  const hcs = $$('.hc'), ring = $('#ring'), hourN = $('#hourN'), hoursSec = $('.hours'), C = 339.3;
  let curH = -1;
  function setHour(h, i) {
    hcs.forEach((c, j) => c.classList.toggle('on', j === i));
    if (h === curH) return; const from = Math.max(curH, 0); curH = h;
    ring.style.strokeDashoffset = C * (1 - h / 72);
    if (window.gsap && !reduce) gsap.fromTo(hourN, { textContent: from }, { textContent: h, duration: .7, snap: { textContent: 1 }, ease: 'power2.out', overwrite: true, onUpdate: () => hourN.textContent = String(Math.round(+hourN.textContent)).padStart(2, '0') });
    else hourN.textContent = String(h).padStart(2, '0');
  }
  setHour(0, 0);

  /* ---------- GSAP ---------- */
  if (window.gsap && !reduce) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    if (WV.lenis) WV.lenis.on('scroll', ScrollTrigger.update);

    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.h1 .ln>span', { yPercent: 110, duration: 1.4, stagger: .1 })
      .from('.pill-k', { opacity: 0, y: 14, duration: 1 }, .1)
      .from('.hero-sub,.hero-cta,.hero-proof', { opacity: 0, y: 24, duration: 1.1, stagger: .08 }, .4)
      .from('.stage', { scale: .92, opacity: 0, duration: 1.6 }, .1)
      .from('.fl', { opacity: 0, scale: .6, y: 60, duration: 1.4, stagger: .07, ease: 'back.out(1.4)' }, .35)
      .from('.tag,.h-live,.h-card,.h-count', { opacity: 0, y: 20, duration: 1, stagger: .08 }, .9);

    ScrollTrigger.create({ trigger: st, start: 'top 80%', end: 'bottom 45%', scrub: true,
      onUpdate: s => { const n = Math.round(s.progress * words.length); words.forEach((w, i) => w.classList.toggle('on', i < n)); } });

    const items = $$('.it'), flatN = $('#flatN'), board = $('#board');
    // the messy pile sits in the middle of the board, so no item ever leaves the box
    const rnd = items.map(() => ({ x: gsap.utils.random(-.18, .18), y: gsap.utils.random(-.14, .14), r: gsap.utils.random(-40, 40), s: gsap.utils.random(.72, .95) }));
    const toMid = (i, axis) => { const it = items[i], W = board.offsetWidth, H = board.offsetHeight;   // layout offsets: not changed by the animation itself
      return axis === 'x' ? (W / 2 - (it.offsetLeft + it.offsetWidth / 2)) * .62 + rnd[i].x * W : (H / 2 - (it.offsetTop + it.offsetHeight / 2)) * .62 + rnd[i].y * H; };
    const pinIt = !isM();   // pinning on phones makes scrolling feel stuck, so on mobile it just plays while you scroll past
    const ftl = gsap.timeline({ scrollTrigger: { trigger: pinIt ? '#flatPin' : '#board', start: pinIt ? 'top top' : 'top 85%', end: () => pinIt ? '+=1500' : 'bottom 45%', pin: pinIt, scrub: .8, anticipatePin: 1, invalidateOnRefresh: true,
      onUpdate: s => { flatN.textContent = Math.round(Math.min(1, s.progress * 1.15) * (+flatN.dataset.n || 410)); } } });
    ftl.fromTo(items, { x: i => toMid(i, 'x'), y: i => toMid(i, 'y'), rotation: i => rnd[i].r, scale: i => rnd[i].s, backgroundColor: 'rgba(255,255,255,0)', boxShadow: '0 0 0 rgba(0,0,0,0)' },
      { x: 0, y: 0, rotation: 0, scale: 1, backgroundColor: '#ffffff', boxShadow: '0 18px 30px -24px rgba(0,0,0,.3)', stagger: .06, ease: 'power3.inOut', duration: 1, immediateRender: true })
      .fromTo('.it figcaption', { opacity: 0, y: 8 }, { opacity: 1, y: 0, stagger: .04, duration: .4 }, .7)
      .fromTo('.board', { backgroundColor: '#F4F2EC' }, { backgroundColor: '#EAE6DC', duration: .6 }, .5);

    if (!isM()) hcs.forEach((c, i) => ScrollTrigger.create({ trigger: c, start: 'top 60%', end: i === hcs.length - 1 ? 'bottom -200%' : 'bottom 60%', onToggle: s => s.isActive && setHour(+c.dataset.h, i) }));
    const night = gsap.utils.interpolate('#0F1729', '#3A2E14'), dawn = gsap.utils.interpolate('#3A2E14', '#FFC315');
    ScrollTrigger.create({ trigger: '.hours', start: 'top 40%', end: 'bottom bottom', onUpdate: s => {
      const p = s.progress; hoursSec.style.backgroundColor = p < .6 ? night(p / .6) : p < .85 ? dawn((p - .6) / .25) : '#FFC315'; hoursSec.classList.toggle('dawn', p > .74); } });

    $$('.sec-head, .flat-copy, .faq-l, .lead-copy, .f-intro').forEach(h => gsap.from(h.children, { y: 24, clearProps: 'transform', opacity: 0, duration: 1.1, stagger: .08, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 85%' } }));
    gsap.from('.stat', { y: 40, opacity: 0, duration: 1, stagger: .08, ease: 'expo.out', scrollTrigger: { trigger: '.stats', start: 'top 88%' } });
    gsap.from('.pk', { y: 30, opacity: 0, duration: 1.2, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: '.pk-grid', start: 'top 82%' } });
    gsap.from('.w', { y: 30, opacity: 0, duration: 1, stagger: .07, ease: 'expo.out', scrollTrigger: { trigger: '.w-grid', start: 'top 85%' } });
    gsap.from('.shelf .pc', { y: 24, opacity: 0, duration: 1, stagger: .05, ease: 'expo.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: '.shelf', start: 'top 88%' } });
    gsap.from('.f-box', { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.finder', start: 'top 80%' } });
    gsap.fromTo('.paper', { rotate: 10, y: 80 }, { rotate: -3, y: 0, ease: 'none', scrollTrigger: { trigger: '.lead', start: 'top bottom', end: 'center center', scrub: true } });
    gsap.fromTo('.final-bg', { yPercent: -10 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.final-box', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.final-h span', { yPercent: 40, opacity: 0, duration: 1.2, stagger: .12, ease: 'expo.out', scrollTrigger: { trigger: '.final-box', start: 'top 70%' } });
    gsap.from('.mega', { yPercent: 40, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.mega', start: 'top 98%' } });
    $$('[data-count]').forEach(el => ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => gsap.fromTo(el, { textContent: 0 }, { textContent: +el.dataset.count, duration: 1.6, snap: { textContent: 1 }, ease: 'power2.out' }) }));
    addEventListener('load', () => ScrollTrigger.refresh());
  } else {
    words.forEach(w => w.classList.add('on'));
    $('#flatN').textContent = $('#flatN').dataset.n || 410;
    $$('[data-count]').forEach(el => el.textContent = el.dataset.count);
    hcs.forEach(c => c.classList.add('on'));
  }
  onScroll();
})();
