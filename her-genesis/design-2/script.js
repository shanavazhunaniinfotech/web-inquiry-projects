/* Her Genesis — Design 2 "Bloom" */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const params = new URLSearchParams(location.search);
  const G = typeof window.gsap !== 'undefined' && !reduce;
  const ST = G && typeof window.ScrollTrigger !== 'undefined';
  const U = (id, w = 200, h = 200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=70`;
  if (ST) gsap.registerPlugin(ScrollTrigger);

  /* toast */
  const toastEl = $('#toast'); let toastT;
  const toast = m => { toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 3400); };

  /* smooth scroll */
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    if (ST) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  }
  const scrollTo = el => { if (!el) return; lenis ? lenis.scrollTo(el, { offset: -84, duration: 1.4 }) : el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href'); e.preventDefault();
    if (a.hasAttribute('data-cal')) return toast('Concept preview — this adds the event to her calendar (.ics / Google).');
    if (id.length < 2) return; closeMenu(); closeBag(); scrollTo($(id));
  });

  /* mobile menu */
  const burger = $('#burger'), mnav = $('#mnav');
  function closeMenu() { mnav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); mnav.setAttribute('aria-hidden', 'true'); document.body.classList.remove('menu-open'); }
  burger.addEventListener('click', () => {
    const o = !mnav.classList.contains('open');
    mnav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); mnav.setAttribute('aria-hidden', !o); document.body.classList.toggle('menu-open', o);
  });

  /* header state, mobile bar, nav ink */
  const mbar = $('#mbar'), bag = $('#bag'), hero = $('.hero');
  function onScroll() {
    const y = scrollY;
    document.body.classList.toggle('scrolled', y > 30);
    const past = y > hero.offsetHeight * .7;
    const nearEnd = y + innerHeight > document.documentElement.scrollHeight - 300;
    const on = past && !nearEnd && !bag.classList.contains('open');
    mbar.classList.toggle('on', on); document.body.classList.toggle('mbar-on', on);
  }
  addEventListener('scroll', onScroll, { passive: true });
  const ink = $('.nav__ink'), navLinks = $$('.nav a');
  const moveInk = a => { if (!a) { ink.style.opacity = 0; return; } ink.style.opacity = 1; ink.style.width = a.offsetWidth + 'px'; ink.style.transform = `translateX(${a.offsetLeft}px)`; };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const a = navLinks.find(l => l.getAttribute('href') === '#' + e.target.id);
    navLinks.forEach(l => l.classList.toggle('is-on', l === a)); moveInk(a);
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['about', 'programs', 'membership', 'events', 'mentorship', 'top', 'season', 'founder', 'stories', 'give', 'involved', 'devotional', 'contact'].forEach(id => { const s = document.getElementById(id); s && io.observe(s); });

  /* magnetic buttons */
  if (fine && G) $$('.mag').forEach(b => {
    b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .22, y: (e.clientY - r.top - r.height / 2) * .3, duration: .5 }); });
    b.addEventListener('mouseleave', () => gsap.to(b, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.4)' }));
  });

  /* counters + ring */
  const countUp = el => {
    const end = +el.dataset.count; if (!G) { el.textContent = end; return; }
    const o = { v: 0 }; gsap.to(o, { v: end, duration: 1.8, ease: 'power2.out', onUpdate: () => el.textContent = Math.round(o.v) });
  };
  const ringFg = $('#ringFg');
  const fillRing = () => { ringFg.style.strokeDashoffset = 326.7 * (1 - 0.8); };

  /* hero intro */
  if (G) {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hero .bx', { opacity: 0, y: 40, scale: .96, duration: 1.2, stagger: .09 })
      .from('.hero__h .ln>span', { yPercent: 110, duration: 1.2, stagger: .1 }, .15)
      .from('.hero__main .chip, .hero__lede, .hero__ctas, .proof', { opacity: 0, y: 20, duration: 1, stagger: .08 }, .45)
      .from('.hero__next, .hero__verse', { opacity: 0, y: 16, duration: 1, stagger: .12 }, .8)
      .add(() => { fillRing(); $$('.hero [data-count]').forEach(countUp); }, .6);
    gsap.to('.hero__img', { yPercent: 8, scale: 1.06, ease: 'none', scrollTrigger: ST ? { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } : undefined });
  } else { fillRing(); $$('.hero [data-count]').forEach(el => el.textContent = el.dataset.count); }

  /* reveals */
  const revealSel = '.sec-head, .about__side > *, .plan, .founding, .ticket, .ev-feat, .ev-more, .mentor__card, .founder__img, .founder__txt > *, .give__card, .inv, .devo__grid, .acc details, .contact-card, .final__card, .quiz';
  if (ST) {
    $$(revealSel).forEach(el => el.classList.add('rv'));
    ScrollTrigger.batch('.rv', { start: 'top 88%', once: true, onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: .08, overwrite: true }) });
    $$('[data-count]').forEach(el => { if (el.closest('.hero')) return; ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => countUp(el) }); });
    $$('[data-w]').forEach(el => ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => el.style.width = el.dataset.w + '%' }));
    // stacking cards shrink as the next one arrives
    const cards = innerWidth > 640 ? $$('.scard') : [];
    cards.forEach((c, i) => {
      const next = cards[i + 1]; if (!next) return;
      gsap.to(c, { scale: .93, filter: 'brightness(.94)', ease: 'none', scrollTrigger: { trigger: next, start: 'top 85%', end: 'top 30%', scrub: true } });
    });
    // panels image parallax-ish zoom on enter
    gsap.from('.panel', { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.panels', start: 'top 85%', once: true } });
    gsap.fromTo('.final__card > img', { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.final__card', start: 'top bottom', end: 'bottom bottom', scrub: true } });
    gsap.fromTo('.foot__word', { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: '.foot__word', start: 'top bottom', end: 'top 60%', scrub: true } });
    gsap.from('.phone', { rotate: 14, y: 80, ease: 'none', scrollTrigger: { trigger: '.devo', start: 'top bottom', end: 'center center', scrub: true } });
  } else {
    $$('[data-count]').forEach(el => el.textContent = el.dataset.count);
    $$('[data-w]').forEach(el => el.style.width = el.dataset.w + '%');
  }

  /* programs panels */
  const panels = $$('.panel');
  const openPanel = p => panels.forEach(x => x.classList.toggle('is-open', x === p));
  panels.forEach(p => {
    p.addEventListener('click', e => { if (!p.classList.contains('is-open')) { e.preventDefault(); openPanel(p); } });
    if (fine) p.addEventListener('mouseenter', () => { if (innerWidth > 980) openPanel(p); });
    p.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { if (e.target === p) { e.preventDefault(); openPanel(p); } } });
  });

  /* quiz */
  const steps = $$('.qstep'), qFg = $('#qringFg'), qStep = $('#qStep');
  let qi = 0, answers = [];
  const results = {
    begin: { t: 'The Genesis Sisterhood', d: 'A gentle, no-pressure place to start: our free private community where women share testimonies, prayer requests and daily encouragement.', l: ['Free private online community', 'Daily devotionals', 'Monday Morning Prayer Call', 'Free, join from anywhere'], add: 'seed', b: 'Join the Genesis Sisterhood — free' },
    restore: { t: 'Restore: Prayer & Sisterhood', d: 'We meet you where the hurt is. Start your week grounded with our Monday prayer call and sisters who check in, pray and stay.', l: ['Monday Morning Prayer Call', 'Genesis Sisterhood community', '“Refining the Community” Bible study', '14 days free, cancel any time'], add: 'rooted', b: 'Start Rooted · 14 days free' },
    grow: { t: 'Spiritual Formation Masterclass', d: 'Spiritual formation is more than attending church or knowing Scripture. Before you can fully walk in who God called you to be, let Him form you.', l: ['Spiritual Formation Masterclass', 'Genesis Takeover Bible Study', 'Full course library', '14 days free, cancel any time'], add: 'rooted', b: 'Start Rooted · 14 days free' },
    lead: { t: 'Women’s Mentorship Program', d: 'You are ready to walk boldly in your purpose. A mentor for a full season, a leadership track and a place to serve other women.', l: ['1:1 mentorship for a full season', 'Identity & confidence coaching', 'School & shelter outreach team', 'Leadership & calling track'], add: 'flourish', b: 'Become a Flourish member' }
  };
  const setRing = n => { qFg.style.strokeDashoffset = 276.5 * (1 - n / 3); qStep.textContent = n >= 3 ? '✓' : `${n + 1}/3`; };
  const showStep = n => { steps.forEach(s => s.classList.toggle('is-on', +s.dataset.step === n)); };
  $('#quiz').addEventListener('click', e => {
    const b = e.target.closest('.qopts button'); if (!b) return;
    answers.push(b.dataset.v); qi++;
    if (qi < 3) { showStep(qi); setRing(qi); }
    else {
      const tally = answers.reduce((m, v) => (m[v] = (m[v] || 0) + 1, m), {});
      const top = Object.keys(tally).sort((a, c) => tally[c] - tally[a] || answers.indexOf(a) - answers.indexOf(c))[0];
      const r = results[top];
      $('#qTitle').textContent = r.t; $('#qDesc').textContent = r.d; $('#qList').innerHTML = r.l.map(x => `<li>${x}</li>`).join('');
      const qb = $('#qBtn'); qb.dataset.add = r.add; qb.textContent = r.b;
      showStep(3); qFg.style.strokeDashoffset = 0; qStep.textContent = '✓';
    }
  });
  $('#qAgain').addEventListener('click', () => { qi = 0; answers = []; showStep(0); setRing(0); });
  setRing(0);

  /* billing */
  let billing = 'm';
  const billBtns = $$('#bill button'), billPill = $('#billPill');
  const placePill = () => { const b = billBtns.find(x => x.classList.contains('is-on')); billPill.style.width = b.offsetWidth + 'px'; billPill.style.transform = `translateX(${b.offsetLeft - 5}px)`; };
  billBtns.forEach(b => b.addEventListener('click', () => {
    billing = b.dataset.b; billBtns.forEach(x => x.classList.toggle('is-on', x === b)); placePill();
    $$('.plans [data-m]').forEach(el => {
      const v = el.dataset[billing];
      if (G) gsap.fromTo(el, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .45, onStart: () => el.textContent = v }); else el.textContent = v;
    });
  }));
  placePill(); addEventListener('resize', placePill);
  document.fonts && document.fonts.ready.then(placePill);

  /* events filter */
  $$('#evChips button').forEach(b => b.addEventListener('click', () => {
    $$('#evChips button').forEach(x => x.classList.toggle('is-on', x === b));
    const f = b.dataset.f;
    $$('.ev-grid [data-t]').forEach(el => el.classList.toggle('is-hid', f !== 'all' && !el.dataset.t.split(' ').includes(f)));
    ST && ScrollTrigger.refresh();
  }));

  /* countdown */
  const end = new Date('2027-03-13T23:59:00').getTime();
  const pad = n => String(n).padStart(2, '0');
  const tick = () => {
    let s = Math.max(0, Math.floor((end - Date.now()) / 1000));
    $('#cdD').textContent = pad(Math.floor(s / 86400)); s %= 86400;
    $('#cdH').textContent = pad(Math.floor(s / 3600)); s %= 3600;
    $('#cdM').textContent = pad(Math.floor(s / 60)); $('#cdS').textContent = pad(s % 60);
  };
  tick(); setInterval(tick, 1000);

  /* marquee: duplicate for a seamless loop */
  $$('.marq__track').forEach(t => { [...t.children].forEach(c => { const d = c.cloneNode(true); d.setAttribute('aria-hidden', 'true'); t.appendChild(d); }); });

  /* giving */
  let gAmt = 50, gFreq = 'monthly';
  const range = $('#amtRange'), blooms = $('#blooms');
  const flower = '<svg class="bloom" viewBox="0 0 40 40"><g fill="#E7A3AE"><ellipse cx="20" cy="10" rx="6" ry="9"/><ellipse cx="20" cy="30" rx="6" ry="9"/><ellipse cx="10" cy="20" rx="9" ry="6"/><ellipse cx="30" cy="20" rx="9" ry="6"/></g><g fill="#C2667A" opacity=".55"><ellipse cx="13" cy="13" rx="5" ry="7" transform="rotate(-45 13 13)"/><ellipse cx="27" cy="27" rx="5" ry="7" transform="rotate(-45 27 27)"/><ellipse cx="27" cy="13" rx="5" ry="7" transform="rotate(45 27 13)"/><ellipse cx="13" cy="27" rx="5" ry="7" transform="rotate(45 13 27)"/></g><circle cx="20" cy="20" r="5" fill="#C9A26B"/></svg>';
  blooms.innerHTML = flower.repeat(10);
  const impactFor = a => {
    if (a < 25) return `<b>$${a}</b> keeps the Genesis Sisterhood and daily devotionals free for every woman.`;
    if (a < 50) return `<b>$${a}</b> brings a care pack and prayer to a woman in a local shelter.`;
    if (a < 100) return `<b>Seed Sower · $${a}</b> plants seeds of hope, healing and restoration.`;
    if (a < 250) return `<b>Foundation Builder · $${a}</b> strengthens mothers and daughters for generations to come.`;
    if (a < 350) return `<b>Legacy Builder · $${a}</b> restores family legacies and creates lasting impact.`;
    return `<b>$${a}</b> sponsors a woman for a full season of mentorship, outings included.`;
  };
  function renderGive(animate = true) {
    $('#amtNum').textContent = gAmt;
    $('#amtPer').textContent = gFreq === 'monthly' ? '/ month' : 'one time';
    range.value = Math.min(500, Math.max(10, gAmt));
    range.style.setProperty('--p', ((range.value - 10) / 490 * 100) + '%');
    const lit = Math.max(1, Math.min(10, Math.round(gAmt / 25)));
    $$('.bloom', blooms).forEach((f, i) => setTimeout(() => f.classList.toggle('on', i < lit), animate ? i * 45 : 0));
    $('#impact').innerHTML = impactFor(gAmt) + (gFreq === 'monthly' ? ' <span style="color:var(--muted)">Every month.</span>' : '');
    $('#giveBtn').textContent = `Give $${gAmt} ${gFreq === 'monthly' ? 'monthly' : 'today'}`;
    $$('#presets button').forEach(b => b.classList.toggle('is-on', +b.dataset.amt === gAmt));
  }
  range.addEventListener('input', () => { gAmt = +range.value; renderGive(false); });
  $$('#presets button').forEach(b => b.addEventListener('click', () => { gAmt = +b.dataset.amt; renderGive(); }));
  const fPill = $('#freqPill');
  $$('#freq button').forEach((b, i) => b.addEventListener('click', () => { gFreq = b.dataset.freq; $$('#freq button').forEach(x => x.classList.toggle('is-on', x === b)); fPill.style.transform = `translateX(${i ? 100 : 0}%)`; renderGive(); }));
  fPill.style.transform = 'translateX(100%)';
  $('#giveBtn').addEventListener('click', () => {
    addItem({ id: 'gift-' + gFreq, name: gFreq === 'monthly' ? 'Monthly gift' : 'One-time gift', note: impactFor(gAmt).replace(/<[^>]+>/g, '').replace(/\.$/, ''), price: gAmt, recur: gFreq === 'monthly' ? 'mo' : null, img: U('1604881991720-f91add269bed'), qtyless: true, replace: true });
  });
  renderGive(false);

  /* ---------- bag ---------- */
  const catalog = {
    seed: () => ({ name: 'Genesis Sisterhood', note: 'Free · private online community', price: 0, mark: '🌱', qtyless: true, group: 'plan' }),
    rooted: () => ({ name: 'Rooted Membership', note: billing === 'y' ? '14 days free, then $150/year' : '14 days free, then $15/month', price: 0, after: billing === 'y' ? 150 : 15, recur: billing === 'y' ? 'yr' : 'mo', mark: '🌿', qtyless: true, group: 'plan' }),
    flourish: () => ({ name: 'Flourish Membership', note: 'Includes the Women’s Mentorship Program', price: billing === 'y' ? 350 : 35, recur: billing === 'y' ? 'yr' : 'mo', mark: '🌸', qtyless: true, group: 'plan' }),
    'ev-mercies': () => ({ name: 'Monday Morning Prayer Call', note: 'Online · Mondays 7am EST · Free', price: 0, img: U('1517487881594-2787fef5ebf7'), qtyless: true }),
    'ev-brunch': () => ({ name: 'Genesis Takeover Bible Study', note: 'Online · every other Thu 7pm EST · Free', price: 0, img: U('1528605248644-14dd04022da1'), qtyless: true }),
    'ev-retreat': () => ({ name: 'Generations Being Restored', note: 'Richmond, VA · Mar 20 · per seat', price: 295, img: U('1478131143081-80f7f84ca84d') })
  };
  const upsells = [
    { id: 'journal', name: 'Genesis Journal', note: 'Guided prayer journal', price: 28, img: U('1455390582262-044cdead277a') },
    { id: 'sponsor', name: 'Sponsor a Sister', note: 'Her monthly membership', price: 15, recur: 'mo', img: U('1604881991720-f91add269bed'), qtyless: true },
    { id: 'scholar', name: 'Sponsor a Mentee', note: 'Toward her mentorship season', price: 50, img: U('1511632765486-a01980e01a18'), qtyless: true },
    { id: 'candle', name: 'Abide Prayer Candle', note: 'Fig & rose, hand-poured', price: 22, img: U('1602874801007-bd458bb1b8b6') }
  ];
  const GOAL = 75, KEY = 'hg-d2-bag';
  let items = [];
  try { items = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {} };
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
  document.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (!b) return; const f = catalog[b.dataset.add]; if (f) { e.preventDefault(); addItem({ id: b.dataset.add, ...f() }); } });
  function renderBag() {
    const count = items.reduce((s, i) => s + i.qty, 0);
    const today = items.reduce((s, i) => s + i.price * i.qty, 0) + ($('#roundUp').checked && items.length ? 5 : 0);
    $('#bagCount').textContent = count; $('#bagCount').classList.toggle('on', count > 0); $('#bagHeadCount').textContent = `(${count})`;
    $('#bagItems').innerHTML = items.length ? items.map((i, n) => `
      <div class="item"><div class="item__img">${i.img ? `<img src="${i.img}" alt="">` : i.mark || '✦'}</div>
      <div><h4>${i.name}</h4><p>${i.note || ''}</p>${i.qtyless ? '' : `<span class="qty"><button data-q="-1" data-n="${n}" aria-label="Less">−</button>${i.qty}<button data-q="1" data-n="${n}" aria-label="More">+</button></span>`}</div>
      <div class="item__right"><p class="item__price">${i.price ? money(i.price * i.qty) + (i.recur ? `<small>/${i.recur}</small>` : '') : 'Free'}</p><button class="item__rm" data-rm="${n}">Remove</button></div></div>`).join('')
      : `<div class="bag__empty"><img src="../img/emblem-sm.webp" alt=""><h4>Your beginning<br>starts here</h4><p>Join the sisterhood, reserve a seat, or give a gift.</p><a href="#membership" class="btn btn--berry btn--sm">Explore membership</a></div>`;
    const has = id => items.some(i => i.id === id);
    let ups = upsells.filter(u => !has(u.id));
    if (has('ev-retreat') || has('ev-brunch')) ups.sort((a, b) => (b.id === 'scholar') - (a.id === 'scholar'));
    else if (items.some(i => String(i.id).startsWith('gift'))) ups.sort((a, b) => (b.id === 'sponsor') - (a.id === 'sponsor'));
    $('#ups').innerHTML = ups.map(u => `<div class="up"><img src="${u.img}" alt=""><div><h5>${u.name}</h5><p>${u.note} · ${money(u.price)}${u.recur ? '/' + u.recur : ''}</p><button data-up="${u.id}">+ Add</button></div></div>`).join('');
    $('#bagUp').style.display = ups.length ? '' : 'none';
    const left = GOAL - today;
    $('#goalTxt').innerHTML = left > 0 ? `You’re <b>${money(left)}</b> away from a free <b>Genesis Prayer Card set</b>` : `✿ You’ve unlocked a free <b>Genesis Prayer Card set</b>`;
    $('#goalBar').style.width = Math.min(100, today / GOAL * 100) + '%';
    $('#bagTotal').textContent = money(today);
    const rec = items.filter(i => i.recur);
    $('#bagRecur').textContent = rec.length ? 'Then ' + rec.map(i => `${money((i.after ?? i.price) * i.qty)}/${i.recur}`).join(' + ') + ' · cancel any time' : '';
    $('#checkout').textContent = items.length ? (today ? `Continue securely · ${money(today)}` : 'Complete my free sign-up') : 'Continue securely';
  }
  $('#bagItems').addEventListener('click', e => {
    const rm = e.target.closest('[data-rm]'), q = e.target.closest('[data-q]');
    if (rm) { items.splice(+rm.dataset.rm, 1); save(); renderBag(); }
    if (q) { const it = items[+q.dataset.n]; it.qty += +q.dataset.q; if (it.qty < 1) items.splice(+q.dataset.n, 1); save(); renderBag(); }
  });
  $('#ups').addEventListener('click', e => { const b = e.target.closest('[data-up]'); if (!b) return; const u = upsells.find(x => x.id === b.dataset.up); addItem({ ...u }, false); toast(`${u.name} added — thank you ♥`); });
  $('#roundUp').addEventListener('change', renderBag);
  $('#checkout').addEventListener('click', () => { if (!items.length) return toast('Your bag is empty — add a membership, seat or gift.'); toast('Concept preview — checkout will connect to secure giving (e.g. Stripe or Givebutter).'); });
  function openBag() { bag.classList.add('open'); $('#scrim').classList.add('on'); bag.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock'); lenis && lenis.stop(); mbar.classList.remove('on'); setTimeout(() => $('#bagClose').focus({ preventScroll: true }), 400); }
  function closeBag() { if (!bag.classList.contains('open')) return; bag.classList.remove('open'); $('#scrim').classList.remove('on'); bag.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lock'); lenis && lenis.start(); onScroll(); }
  $('#bagBtn').addEventListener('click', openBag); $('#bagClose').addEventListener('click', closeBag); $('#scrim').addEventListener('click', closeBag);
  renderBag();

  /* forms */
  const okEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  function wire(form, msg, after) {
    form.addEventListener('submit', e => {
      e.preventDefault(); const inp = $('input', form);
      if (!okEmail(inp.value.trim())) { form.classList.remove('err'); void form.offsetWidth; form.classList.add('err'); inp.focus(); return toast('Please enter a valid email address.'); }
      form.innerHTML = `<p style="padding:12px 18px;font-family:var(--serif);font-size:20px;line-height:1.25">${msg}</p>`; after && after();
    });
  }
  wire($('#newsForm'), 'Check your inbox, sister — Day 1 is on its way. ♥');
  wire($('#footForm'), 'Welcome to Morning Manna ♥');
  wire($('#popForm'), 'Check your inbox — Day 1 is on its way. ♥', () => setTimeout(closePop, 2200));

  /* exit popup */
  const pop = $('#pop');
  function openPop() { if (sessionStorage.getItem('hg-d2-pop')) return; sessionStorage.setItem('hg-d2-pop', '1'); pop.classList.add('on'); pop.setAttribute('aria-hidden', 'false'); }
  function closePop() { pop.classList.remove('on'); pop.setAttribute('aria-hidden', 'true'); }
  $('#popClose').addEventListener('click', closePop); $('#popNo').addEventListener('click', closePop);
  pop.addEventListener('click', e => { if (e.target === pop) closePop(); });
  if (params.get('popup') === '1') { sessionStorage.removeItem('hg-d2-pop'); setTimeout(openPop, 1200); }
  const armed = Date.now();
  document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY <= 0 && Date.now() - armed > 12000 && !bag.classList.contains('open')) openPop(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeBag(); closePop(); closeMenu(); } });

  /* design notes */
  const nb = $('#notesBtn');
  function setNotes(on) {
    nb.setAttribute('aria-pressed', on); nb.innerHTML = on ? '<span>✦</span> Hide design notes' : '<span>✦</span> Why this design?';
    $$('.note').forEach(n => n.remove());
    if (on) $$('[data-note]').forEach(sec => {
      const [num, title, body] = sec.dataset.note.split('|');
      const n = document.createElement('div'); n.className = 'note'; n.innerHTML = `<b><i>${num}</i>${title}</b>${body}`;
      sec.prepend(n);
    });
    ST && ScrollTrigger.refresh();
  }
  nb.addEventListener('click', () => setNotes(nb.getAttribute('aria-pressed') !== 'true'));
  if (params.get('notes') === '1') setNotes(true);

  onScroll();
  addEventListener('load', () => ST && ScrollTrigger.refresh());
})();
