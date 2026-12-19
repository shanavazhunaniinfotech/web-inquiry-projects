/* Her Genesis — homepage concept interactions */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const params = new URLSearchParams(location.search);
  const hasGsap = typeof window.gsap !== 'undefined';
  const U = (id, w = 200, h = 200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=70`;

  /* ---------- toast ---------- */
  const toastEl = $('#toast'); let toastT;
  const toast = (msg) => { toastEl.textContent = msg; toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 3200); };

  /* ---------- hero text split ---------- */
  function splitWords(el) {
    const walk = (node) => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const w = document.createElement('span'); w.className = 'w';
            const i = document.createElement('span'); i.textContent = part; w.appendChild(i); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el);
  }
  $$('.split').forEach(splitWords);

  /* ---------- intro ---------- */
  const intro = $('#intro');
  const startPage = () => { heroIn(); };
  if (hasGsap && !reduce && !sessionStorage.getItem('hg-intro')) {
    sessionStorage.setItem('hg-intro', '1');
    const tl = gsap.timeline({ onComplete: () => { intro.classList.add('done'); } });
    tl.to('.intro__mark', { opacity: 1, scale: 1, duration: .8, ease: 'power3.out' })
      .to('.intro__word span', { opacity: 1, duration: .5 }, '-=.3')
      .to('.intro__word em', { opacity: 1, duration: .6 }, '-=.2')
      .to(intro, { yPercent: -100, duration: 1, ease: 'expo.inOut', delay: .35 })
      .add(startPage, '-=.55');
  } else { intro.classList.add('done'); startPage(); }

  function heroIn() {
    if (!hasGsap || reduce) return;
    gsap.from('.hero__title .w>span', { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: .06 });
    gsap.from(['.hero .eyebrow', '.hero__lede', '.hero__ctas', '.hero__trust'], { y: 26, opacity: 0, duration: 1, ease: 'power3.out', stagger: .1, delay: .35 });
    gsap.from('.arch--hero', { clipPath: 'inset(100% 0 0 0 round 999px 999px 22px 22px)', duration: 1.5, ease: 'expo.inOut' });
    gsap.from('.arch--hero img', { scale: 1.3, duration: 1.8, ease: 'expo.out' });
    gsap.from('.arch--small', { y: 60, opacity: 0, duration: 1.2, ease: 'power3.out', delay: .5 });
    gsap.from(['.float-card', '.badge-rotate'], { y: 30, opacity: 0, scale: .94, duration: 1, ease: 'back.out(1.6)', stagger: .15, delay: .8 });
  }

  /* ---------- smooth scroll ---------- */
  let lenis;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    if (hasGsap && window.ScrollTrigger) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  }
  const scrollTo = (target) => { const el = typeof target === 'string' ? $(target) : target; if (!el) return; lenis ? lenis.scrollTo(el, { offset: -80 }) : el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href'); if (id.length < 2) { e.preventDefault(); return; }
    const t = $(id); if (!t) return; e.preventDefault(); closeMenu(); scrollTo(t);
  });

  /* ---------- scroll animations ---------- */
  if (hasGsap && window.ScrollTrigger && !reduce) {
    gsap.registerPlugin(ScrollTrigger);
    // vine line drawing
    $$('.draw').forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
    gsap.to('.hero__vine .draw', { strokeDashoffset: 0, duration: 3, ease: 'power2.inOut', stagger: .25, delay: .6 });
    gsap.to('.mentor__leaf .draw', { strokeDashoffset: 0, ease: 'none', stagger: .1, scrollTrigger: { trigger: '.mentor', start: 'top 80%', end: 'center center', scrub: 1 } });
    // parallax
    $$('.parallax').forEach(img => gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.closest('section') || img, start: 'top bottom', end: 'bottom top', scrub: true } }));
    // reveals
    const groups = ['.def', '.sec-head', '.season__card', '.tile', '.plan', '.founding', '.event', '.mentor__copy > *', '.founder__letter > *', '.story', '.give__copy > *', '.give__card', '.serve__card', '.book', '.manna__copy > *', '.acc details', '.final__in > *', '.footer__top'];
    groups.forEach(sel => {
      $$(sel).forEach((el, i) => {
        gsap.from(el, { y: 50, opacity: 0, duration: 1.1, ease: 'power3.out', delay: (i % 4) * .08, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
      });
    });
    gsap.from('.arch--meaning', { clipPath: 'inset(30% 10% 0 10% round 999px 999px 22px 22px)', duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.meaning__grid', start: 'top 80%', once: true } });
    $$('.arch--mentor, .arch--founder, .give__img').forEach(a => gsap.from(a, { clipPath: 'inset(30% 10% 0 10% round 999px 999px 22px 22px)', duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: a, start: 'top 85%', once: true } }));
    gsap.from('.footer__big', { yPercent: 40, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.footer__big', start: 'top 95%', once: true } });
    // progress bars fill on view
    $$('.founding__bar span, .seats span').forEach(b => { const w = b.style.getPropertyValue('--p'); b.style.setProperty('--p', '0%'); ScrollTrigger.create({ trigger: b, start: 'top 92%', once: true, onEnter: () => b.style.setProperty('--p', w) }); });
    window.addEventListener('load', () => ScrollTrigger.refresh());
  } else {
    $$('.draw').forEach(p => { p.style.strokeDasharray = 'none'; });
  }

  /* ---------- announcement rotator ---------- */
  const track = $('.announce__track'); let ai = 0;
  setInterval(() => { ai = (ai + 1) % 3; track.style.transform = `translateY(-${ai * 40}px)`; }, 4800);

  /* ---------- header ---------- */
  const header = $('#header'), mbar = $('#mbar'), heroEl = $('.hero');
  const onScroll = () => {
    const y = scrollY;
    header.classList.toggle('is-stuck', y > 40);
    mbar.classList.toggle('on', y > heroEl.offsetHeight * .7 && !bag.classList.contains('open') && !document.getElementById('mnav').classList.contains('open'));
  };
  addEventListener('scroll', onScroll, { passive: true });

  // active nav
  const navLinks = $$('.nav a');
  const navIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
  navLinks.forEach(a => { const s = $(a.getAttribute('href')); s && navIO.observe(s); });

  // mobile menu
  const burger = $('#burger'), mnav = $('#mnav');
  function closeMenu() { header.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); mnav.classList.remove('open'); mnav.setAttribute('aria-hidden', 'true'); if (!bag.classList.contains('open')) document.body.classList.remove('lock'); lenis && lenis.start(); }
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    mnav.style.top = header.getBoundingClientRect().bottom + 'px'; header.classList.toggle('menu-open', open);
    mbar.classList.remove('on');
    burger.setAttribute('aria-expanded', open); mnav.classList.toggle('open', open); mnav.setAttribute('aria-hidden', !open);
    document.body.classList.toggle('lock', open); lenis && (open ? lenis.stop() : lenis.start());
  });

  // magnetic buttons
  if (matchMedia('(hover:hover)').matches && !reduce) $$('.magnetic').forEach(b => {
    b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .15}px,${(e.clientY - r.top - r.height / 2) * .25}px)`; });
    b.addEventListener('mouseleave', () => { b.style.transform = ''; });
  });

  // live prayer counter
  const pc = $('#prayCount'); let pn = 24;
  setInterval(() => { pn += Math.random() > .5 ? 1 : 0; pc.textContent = pn; }, 5000);

  /* ---------- meaning chapters ---------- */
  const chapters = $$('.chapter'), mImgs = $$('.m-img'), mCount = $('#mCount'), roman = ['I', 'II', 'III', 'IV'];
  const chIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const i = +e.target.dataset.i;
    chapters.forEach(c => c.classList.toggle('is-on', c === e.target));
    mImgs.forEach(m => m.classList.toggle('is-on', +m.dataset.i === i));
    mCount.textContent = roman[i];
  }), { rootMargin: '-40% 0px -45% 0px' });
  chapters.forEach(c => chIO.observe(c));

  /* ---------- season quiz ---------- */
  const qs = $$('.q'), qBar = $('#qBar'), qStep = $('#qStep');
  const answers = [];
  const results = {
    begin: { t: 'The Seed Path', p: 'A gentle, no-pressure place to start: our online community, a weekly devotional, and a sister to pray with you.', l: ['7-Day “New Beginnings” devotional', 'Monthly online gathering', 'A prayer partner within 7 days'], add: 'seed', cta: 'Join free as a Seed member' },
    restore: { t: 'The Restoration Circle', p: 'A small, safe circle of 8–10 women who meet weekly to pray, share honestly and heal together.', l: ['Weekly Rooted Circle', 'Monday night prayer calls', 'Optional 1:1 check-ins'], add: 'rooted', cta: 'Start Rooted — free 14 days' },
    grow: { t: 'The Rooted Journey', p: 'Go deeper with a 12-week discipleship journey through Scripture, with workbooks and a small group.', l: ['12-week Discipleship journey', 'Weekly Rooted Circle', 'Spiritual formation library'], add: 'rooted', cta: 'Start Rooted — free 14 days' },
    lead: { t: 'The Flourish Track', p: 'You’re ready to pour into others. Be mentored, grow in leadership, and prepare to mentor a younger sister.', l: ['1:1 mentorship match', 'Leadership & calling track', 'Quarterly in-person gatherings'], add: 'flourish', cta: 'Become a Flourish member' }
  };
  const where = { online: 'Meets online — join from anywhere.', person: 'Includes in-person brunches and local circles near you.', both: 'Online each week, plus in-person gatherings each season.' };
  function showQ(n) {
    qs.forEach(q => q.classList.toggle('is-on', +q.dataset.q === n));
    qBar.style.width = Math.min(100, (n + 1) / 3 * 100) + '%';
    qStep.textContent = n < 3 ? `Question ${n + 1} of 3` : 'Your result';
  }
  $$('.q .opts button').forEach(b => b.addEventListener('click', () => {
    const q = +b.closest('.q').dataset.q; answers[q] = b.dataset.v;
    $$('button', b.parentElement).forEach(x => x.classList.toggle('picked', x === b));
    setTimeout(() => {
      if (q < 2) return showQ(q + 1);
      const tally = {}; answers.slice(0, 2).forEach(a => tally[a] = (tally[a] || 0) + 1);
      const key = Object.keys(tally).sort((a, b) => tally[b] - tally[a])[0] || 'begin';
      const r = results[answers[0]] && tally[answers[0]] >= tally[key] ? results[answers[0]] : results[key];
      $('#rTitle').textContent = r.t; $('#rText').textContent = r.p;
      $('#rList').innerHTML = [...r.l, where[answers[2]]].map(x => `<li>${x}</li>`).join('');
      const add = $('#rAdd'); add.dataset.add = r.add; add.textContent = r.cta;
      showQ(3);
    }, 320);
  }));
  $('#rRestart').addEventListener('click', () => { answers.length = 0; $$('.opts button').forEach(x => x.classList.remove('picked')); showQ(0); });

  /* ---------- membership billing ---------- */
  let billing = 'm';
  $$('.toggle button').forEach(b => b.addEventListener('click', () => {
    billing = b.dataset.bill;
    $$('.toggle button').forEach(x => x.classList.toggle('is-on', x === b));
    $$('.plan__price [data-m]').forEach(el => {
      const v = el.dataset[billing];
      if (el.tagName === 'B') { el.textContent = '$' + v; hasGsap && !reduce && gsap.from(el, { y: 14, opacity: 0, duration: .5, ease: 'power3.out' }); }
      else el.textContent = v;
    });
  }));

  /* ---------- events filter + calendar ---------- */
  $$('.filter button').forEach(b => b.addEventListener('click', () => {
    $$('.filter button').forEach(x => x.classList.toggle('is-on', x === b));
    $$('.event').forEach(ev => ev.classList.toggle('hide', b.dataset.f !== 'all' && ev.dataset.type !== b.dataset.f));
  }));
  $$('.cal-link').forEach(a => {
    const [title, start] = a.dataset.cal.split('|');
    const end = start.replace(/T(\d{2})/, (m, h) => 'T' + String(Math.min(23, +h + 2)).padStart(2, '0'));
    a.href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${start}/${end}&details=${encodeURIComponent('Her Genesis gathering')}`;
    a.target = '_blank'; a.rel = 'noopener';
  });

  /* ---------- stories slider ---------- */
  const slides = $('#slides'), storyEls = $$('.story', slides), dotsEl = $('#sDots'); let si = 0;
  const perView = () => innerWidth > 960 ? 2 : 1;
  const maxI = () => Math.max(0, storyEls.length - perView());
  function renderDots() { dotsEl.innerHTML = Array.from({ length: maxI() + 1 }, (_, i) => `<button aria-label="Story ${i + 1}" class="${i === si ? 'is-on' : ''}"></button>`).join(''); $$('button', dotsEl).forEach((d, i) => d.addEventListener('click', () => goS(i))); }
  function goS(i) { si = Math.max(0, Math.min(maxI(), i)); const w = storyEls[0].getBoundingClientRect().width + 22; slides.style.transform = `translateX(${-si * w}px)`; renderDots(); }
  $('#sPrev').addEventListener('click', () => goS(si - 1));
  $('#sNext').addEventListener('click', () => goS(si >= maxI() ? 0 : si + 1));
  let sx = null; slides.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
  slides.addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) goS(si + (dx < 0 ? 1 : -1)); sx = null; });
  addEventListener('resize', () => goS(si)); renderDots();
  let auto = setInterval(() => goS(si >= maxI() ? 0 : si + 1), 6500);
  $('#slider').addEventListener('mouseenter', () => clearInterval(auto));

  /* ---------- give ---------- */
  let gAmt = 50, gFreq = 'monthly';
  const impacts = {
    monthly: [[5, 'keeps the prayer wall and weekly devotional free for every woman.'], [25, 'gives a woman a month of Rooted membership and her own workbook.'], [50, 'gives a woman a full year of Rooted membership and a mentor.'], [100, 'sends a woman to our Spring Retreat on scholarship every season.'], [250, 'launches and sustains a new Rooted Circle for 10 women.']],
    once: [[5, 'helps keep the prayer wall and weekly devotional free.'], [25, 'gives a new sister her Genesis Journal and discipleship workbook.'], [50, 'covers a sister’s seat and transport for a Sisterhood Brunch.'], [100, 'gives a woman three months of mentorship.'], [250, 'covers a full retreat scholarship for a sister in need.']]
  };
  const impactFor = (a, f = gFreq) => { let t = impacts[f][0][1]; impacts[f].forEach(([v, s]) => { if (a >= v) t = s; }); return t; };
  function renderGive() {
    const label = gFreq === 'monthly' ? `$${gAmt} a month` : `$${gAmt}`;
    $('#impactTxt').innerHTML = `<b>${label}</b> ${impactFor(gAmt)}`;
    $('#giveBtn').textContent = gFreq === 'monthly' ? `Give $${gAmt} monthly` : `Give $${gAmt} today`;
    if (hasGsap && !reduce) gsap.fromTo('#impact', { scale: .98 }, { scale: 1, duration: .4, ease: 'back.out(2)' });
  }
  $$('#amounts button').forEach(b => b.addEventListener('click', () => { gAmt = +b.dataset.amt; $('#customAmt').value = ''; $$('#amounts button').forEach(x => x.classList.toggle('is-on', x === b)); renderGive(); }));
  $('#customAmt').addEventListener('input', e => { const v = Math.round(+e.target.value); if (v >= 1) { gAmt = v; $$('#amounts button').forEach(x => x.classList.remove('is-on')); renderGive(); } });
  $$('.freq button').forEach(b => b.addEventListener('click', () => { gFreq = b.dataset.freq; $$('.freq button').forEach(x => x.classList.toggle('is-on', x === b)); renderGive(); }));
  $('#giveBtn').addEventListener('click', () => {
    if (gAmt < 5) return toast('Please choose a gift of $5 or more.');
    addItem({ id: 'gift-' + gFreq, name: gFreq === 'monthly' ? 'Monthly gift' : 'One-time gift', note: impactFor(gAmt).replace(/\.$/, ''), price: gAmt, recur: gFreq === 'monthly' ? 'mo' : null, img: U('1511632765486-a01980e01a18'), qtyless: true, replace: true });
  });
  renderGive();

  /* ---------- bag ---------- */
  const catalog = {
    seed: { name: 'Seed Membership', note: 'Free forever · online community', price: 0, recur: null, icon: '🌱', qtyless: true, group: 'plan' },
    rooted: () => billing === 'y'
      ? { name: 'Rooted Membership', note: '14 days free, then $150/year', price: 0, after: 150, recur: 'yr', icon: '🌿', qtyless: true, group: 'plan' }
      : { name: 'Rooted Membership', note: '14 days free, then $15/month', price: 0, after: 15, recur: 'mo', icon: '🌿', qtyless: true, group: 'plan' },
    flourish: () => billing === 'y'
      ? { name: 'Flourish Membership', note: 'Includes mentor + Genesis Journal', price: 350, recur: 'yr', icon: '🌸', qtyless: true, group: 'plan' }
      : { name: 'Flourish Membership', note: 'Includes mentor + Genesis Journal', price: 35, recur: 'mo', icon: '🌸', qtyless: true, group: 'plan' },
    'ev-mercies': { name: 'New Year, New Mercies', note: 'Online · Jan 14 · Free', price: 0, img: U('1517487881594-2787fef5ebf7'), qtyless: true },
    'ev-brunch': { name: 'Sisterhood Brunch', note: 'Atlanta · Feb 6 · per seat', price: 25, img: U('1528605248644-14dd04022da1') },
    'ev-retreat': { name: '“Rooted” Spring Retreat', note: 'Mar 20–22 · per seat', price: 295, img: U('1478131143081-80f7f84ca84d') }
  };
  const upsells = [
    { id: 'journal', name: 'Genesis Journal', note: 'Guided prayer journal', price: 28, img: U('1455390582262-044cdead277a') },
    { id: 'sponsor', name: 'Sponsor a Sister', note: 'Her membership, monthly', price: 15, recur: 'mo', img: U('1604881991720-f91add269bed'), qtyless: true },
    { id: 'scholar', name: 'Retreat Scholarship', note: 'Help a sister attend', price: 50, img: U('1478131143081-80f7f84ca84d'), qtyless: true },
    { id: 'candle', name: 'Abide Prayer Candle', note: 'Fig & rose · hand-poured', price: 22, img: U('1602874801007-bd458bb1b8b6') }
  ];
  const GOAL = 75;
  const bag = $('#bag'), scrim = $('#scrim');
  let items = [];
  try { items = JSON.parse(localStorage.getItem('hg-bag') || '[]'); } catch (e) { items = []; }
  const save = () => { try { localStorage.setItem('hg-bag', JSON.stringify(items)); } catch (e) {} };
  const money = n => '$' + (Math.round(n * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0 });

  function addItem(data, open = true) {
    if (data.group === 'plan') items = items.filter(i => i.group !== 'plan');
    if (data.replace) items = items.filter(i => i.id !== data.id);
    const ex = items.find(i => i.id === data.id);
    if (ex && !data.qtyless) ex.qty++;
    else if (!ex) items.push({ ...data, qty: 1 });
    save(); renderBag();
    const bb = $('#bagBtn'); bb.classList.remove('bump'); void bb.offsetWidth; bb.classList.add('bump');
    if (open) openBag();
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add]'); if (!b) return;
    const key = b.dataset.add; let d = catalog[key]; if (typeof d === 'function') d = d(); if (!d) return;
    addItem({ id: key, ...d });
  });

  function renderBag() {
    const count = items.reduce((s, i) => s + i.qty, 0);
    const today = items.reduce((s, i) => s + i.price * i.qty, 0) + ($('#roundUp').checked && items.length ? 5 : 0);
    $('#bagCount').textContent = count; $('#bagCount').classList.toggle('on', count > 0);
    $('#bagHeadCount').textContent = `(${count})`;
    const box = $('#bagItems');
    if (!items.length) {
      box.innerHTML = `<div class="bag__empty"><img src="../img/emblem-sm.webp" alt=""><h4>Your beginning starts here</h4><p>Join the sisterhood, reserve a seat at a gathering, or give a gift.</p><a href="#membership" class="btn btn--rose btn--sm" data-close>Explore membership</a></div>`;
    } else {
      box.innerHTML = items.map((i, n) => `
        <div class="item">
          <div class="item__img">${i.img ? `<img src="${i.img}" alt="">` : i.icon || '🤍'}</div>
          <div><h4>${i.name}</h4><p>${i.note || ''}</p>${i.qtyless ? '' : `<span class="qty"><button data-q="-1" data-n="${n}" aria-label="Less">−</button>${i.qty}<button data-q="1" data-n="${n}" aria-label="More">+</button></span>`}</div>
          <div class="item__right"><p class="item__price">${i.price ? money(i.price * i.qty) + (i.recur ? `<small>/${i.recur}</small>` : '') : 'Free'}</p><button class="item__rm" data-rm="${n}">Remove</button></div>
        </div>`).join('');
    }
    // upsells: hide those in bag, order by context
    const has = id => items.some(i => i.id === id);
    let ups = upsells.filter(u => !has(u.id));
    if (has('ev-retreat') || has('ev-brunch')) ups.sort((a, b) => (b.id === 'scholar') - (a.id === 'scholar'));
    else if (items.some(i => String(i.id).startsWith('gift'))) ups.sort((a, b) => (b.id === 'sponsor') - (a.id === 'sponsor'));
    $('#ups').innerHTML = ups.map(u => `<div class="up"><div class="up__img"><img src="${u.img}" alt=""></div><div><h5>${u.name}</h5><p>${u.note} · ${money(u.price)}${u.recur ? '/' + u.recur : ''}</p><button data-up="${u.id}">+ Add</button></div></div>`).join('');
    $('.bag__up').style.display = ups.length ? '' : 'none';
    // goal
    const left = GOAL - today;
    $('#goalTxt').innerHTML = left > 0 ? `You’re <b>${money(left)}</b> away from a free <b>Genesis Prayer Card set</b> 💌` : `🎉 You’ve unlocked a free <b>Genesis Prayer Card set</b>`;
    $('#goalBar').style.width = Math.min(100, today / GOAL * 100) + '%';
    $('#bagTotal').textContent = money(today);
    const rec = items.filter(i => i.recur || i.after);
    $('#bagRecur').textContent = rec.length ? 'Then ' + rec.map(i => `${money((i.after ?? i.price) * i.qty)}/${i.recur}`).join(' + ') + ' — cancel any time' : '';
    $('#checkout').textContent = items.length ? (today ? `Continue securely · ${money(today)}` : 'Complete my free sign-up') : 'Continue securely';
  }
  $('#bagItems').addEventListener('click', e => {
    const rm = e.target.closest('[data-rm]'); const q = e.target.closest('[data-q]');
    if (e.target.closest('[data-close]')) closeBag();
    if (rm) { items.splice(+rm.dataset.rm, 1); save(); renderBag(); }
    if (q) { const it = items[+q.dataset.n]; it.qty += +q.dataset.q; if (it.qty < 1) items.splice(+q.dataset.n, 1); save(); renderBag(); }
  });
  $('#ups').addEventListener('click', e => { const b = e.target.closest('[data-up]'); if (!b) return; const u = upsells.find(x => x.id === b.dataset.up); addItem({ ...u }, false); toast(`${u.name} added — thank you 🤍`); });
  $('#roundUp').addEventListener('change', renderBag);
  $('#checkout').addEventListener('click', () => { if (!items.length) return toast('Your bag is empty — add a membership, seat or gift.'); toast('Concept preview — checkout will connect to secure giving (e.g. Stripe or Givebutter).'); });

  function openBag() { bag.classList.add('open'); scrim.classList.add('on'); bag.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock'); lenis && lenis.stop(); mbar.classList.remove('on'); setTimeout(() => $('#bagClose').focus(), 300); }
  function closeBag() { bag.classList.remove('open'); scrim.classList.remove('on'); bag.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lock'); lenis && lenis.start(); onScroll(); }
  $('#bagBtn').addEventListener('click', openBag); $('#bagClose').addEventListener('click', closeBag); scrim.addEventListener('click', closeBag);
  renderBag();

  /* ---------- forms ---------- */
  const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  function wireForm(form, after) {
    form.addEventListener('submit', e => {
      e.preventDefault(); const inp = $('input', form);
      if (!validEmail(inp.value.trim())) { form.classList.remove('err'); void form.offsetWidth; form.classList.add('err'); inp.focus(); return toast('Please enter a valid email address.'); }
      form.innerHTML = `<p style="padding:12px 16px;font-family:var(--serif);font-size:21px;color:var(--berry)">Check your inbox, sister — Day 1 is on its way. 🤍</p>`;
      after && after();
    });
  }
  wireForm($('#newsForm'));
  wireForm($('#popForm'), () => setTimeout(closePop, 2200));

  /* ---------- exit-intent popup (desktop only, once per session) ---------- */
  const pop = $('#pop');
  function openPop() { if (sessionStorage.getItem('hg-pop')) return; sessionStorage.setItem('hg-pop', '1'); pop.classList.add('on'); pop.setAttribute('aria-hidden', 'false'); }
  function closePop() { pop.classList.remove('on'); pop.setAttribute('aria-hidden', 'true'); }
  $('#popClose').addEventListener('click', closePop); $('#popNo').addEventListener('click', closePop);
  pop.addEventListener('click', e => { if (e.target === pop) closePop(); });
  if (params.get('popup') === '1') { sessionStorage.removeItem('hg-pop'); setTimeout(openPop, 900); }
  const armedAt = Date.now();
  document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY <= 0 && Date.now() - armedAt > 10000 && !bag.classList.contains('open')) openPop(); });

  addEventListener('keydown', e => { if (e.key === 'Escape') { closeBag(); closePop(); closeMenu(); } });

  /* ---------- design notes ---------- */
  const notesBtn = $('#notesBtn');
  function setNotes(on) {
    notesBtn.setAttribute('aria-pressed', on);
    notesBtn.innerHTML = on ? '<span>✦</span> Hide design notes' : '<span>✦</span> Why this layout?';
    $$('.note').forEach(n => n.remove()); $$('.has-note').forEach(x => x.classList.remove('has-note'));
    if (!on) return;
    $$('[data-note]').forEach(sec => {
      const [num, title, body] = sec.dataset.note.split('|');
      const n = document.createElement('div'); n.className = 'note';
      n.innerHTML = `<b><i>${num}</i>${title}</b>${body}`;
      sec.prepend(n); sec.classList.add('has-note');
    });
    hasGsap && window.ScrollTrigger && ScrollTrigger.refresh();
  }
  notesBtn.addEventListener('click', () => setNotes(notesBtn.getAttribute('aria-pressed') !== 'true'));
  if (params.get('notes') === '1') setNotes(true);

  onScroll();
})();
