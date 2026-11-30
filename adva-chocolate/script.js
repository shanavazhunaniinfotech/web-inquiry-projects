(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  if (reduced || !hasGsap) root.classList.add('reduced');

  /* ---------- loader ---------- */
  const done = () => root.classList.add('is-loaded');
  if (document.readyState === 'complete') setTimeout(done, 300);
  else window.addEventListener('load', () => setTimeout(done, 300));
  setTimeout(done, 3000);

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (!reduced && typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    if (hasGsap) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }
  const scrollToEl = el => {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -70 });
    else el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    closeMenu();
    if (a.hasAttribute('data-cart-close')) closeCart();
    scrollToEl(el);
  });

  /* ---------- header + mobile menu ---------- */
  const header = $('.header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  const burger = $('[data-menu-toggle]');
  function closeMenu() { root.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); lenis && lenis.start(); }
  burger.addEventListener('click', () => {
    const open = !root.classList.contains('menu-open');
    root.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    open ? lenis && lenis.stop() : lenis && lenis.start();
  });

  /* ---------- plans on box cards ---------- */
  const PRICES = { sub: 49.5, once: 55 };
  $$('.box').forEach(box => {
    const opts = $$('.plan__opt', box);
    opts.forEach(o => o.querySelector('input').addEventListener('change', () => {
      opts.forEach(x => x.classList.toggle('is-on', x.querySelector('input').checked));
      const plan = o.querySelector('input').value;
      $('[data-price]', box).textContent = fmt(PRICES[plan]);
      $('[data-compare]', box).style.display = plan === 'sub' ? '' : 'none';
    }));
    box.addEventListener('touchstart', () => { $$('.box').forEach(b => b.classList.remove('is-active')); box.classList.add('is-active'); }, { passive: true });
  });

  /* ---------- formula cards flip ---------- */
  $$('.fcard').forEach(c => {
    const flip = () => c.classList.toggle('is-flipped');
    c.addEventListener('click', flip);
    c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
  });

  /* ---------- finder ---------- */
  const finder = $('[data-finder]');
  if (finder) {
    const steps = $$('[data-step]', finder);
    const bar = $('[data-finder-bar]', finder);
    let i = 0, answers = [];
    const show = n => {
      i = n;
      steps.forEach(s => s.classList.toggle('is-on', +s.dataset.step === n));
      bar.style.width = (n / 3 * 100) + '%';
    };
    const RESULTS = {
      activate: ['Activate', 'Your mornings carry the most weight. Activate gives you Focus before work, Drive before training, Glow with breakfast and Genius for any time.'],
      restore: ['Restore', 'Your evenings need the care. Restore brings Reset after work, Balance daily, Paan after dinner and Calm before bed.'],
      pair: ['The pair', 'You want the whole day covered. Activate for the morning, Restore for the evening: all eight formulas.']
    };
    let resultKey = 'activate';
    finder.addEventListener('click', e => {
      const b = e.target.closest('.finder__opts button');
      if (b) {
        answers[i] = b.dataset.v;
        if (i < 2) return show(i + 1);
        const a = answers.slice(0, 2).filter(v => v === 'a').length;
        const r = answers.slice(0, 2).filter(v => v === 'r').length;
        resultKey = answers[0] === 'b' || answers[2] === 'gift' || a === r ? 'pair' : a > r ? 'activate' : 'restore';
        let txt = RESULTS[resultKey][1];
        if (answers[2] === 'family') txt += ' Little Genius, in Activate, is made for children aged 4 and up.';
        if (answers[2] === 'gift') txt += ' Add a personal film to the delivery at checkout.';
        $('[data-result-title]', finder).textContent = RESULTS[resultKey][0];
        $('[data-result-text]', finder).textContent = txt;
        $('[data-result-add]', finder).textContent = resultKey === 'pair' ? 'Add the pair · $110' : `Add ${RESULTS[resultKey][0]} · from $49.50`;
        return show(3);
      }
      if (e.target.closest('[data-result-add]')) { addToCart(resultKey); }
      if (e.target.closest('[data-finder-restart]')) { answers = []; show(0); }
    });
  }

  /* ---------- newsletter ---------- */
  const news = $('[data-news]');
  news && news.addEventListener('submit', e => { e.preventDefault(); $('[data-news-ok]').hidden = false; news.querySelector('input').value = ''; });

  /* ---------- CART ---------- */
  const PRODUCTS = {
    activate: { name: 'Activate', img: 'assets/focus.webp', sub: 49.5, once: 55, mode: 'morning', desc: 'Focus · Drive · Glow · Genius' },
    restore: { name: 'Restore', img: 'assets/calm.webp', sub: 49.5, once: 55, mode: 'evening', desc: 'Reset · Balance · Calm · Paan' },
    pair: { name: 'The pair', img: 'assets/disc.webp', cut: true, sub: 99, once: 110, mode: 'both', desc: 'Activate + Restore · all eight', onceOnly: true }
  };
  const cartEl = $('[data-cart]');
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('adva-cart') || '[]').filter(l => PRODUCTS[l.id]); } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem('adva-cart', JSON.stringify(cart)); } catch (e) {} };
  function fmt(n) { return '$' + n.toFixed(2); }
  const linePrice = l => (PRODUCTS[l.id].onceOnly ? PRODUCTS[l.id].once : PRODUCTS[l.id][l.plan]) * l.qty;

  function addToCart(id, planOverride) {
    let plan = planOverride;
    if (!plan) {
      const checked = document.querySelector(`input[name="plan-${id}"]:checked`);
      plan = checked ? checked.value : 'sub';
    }
    if (PRODUCTS[id].onceOnly) plan = 'once';
    const found = cart.find(l => l.id === id && l.plan === plan);
    found ? found.qty++ : cart.push({ id, plan, qty: 1 });
    save(); render(); openCart();
    $$('.header__count').forEach(c => { c.classList.add('bump'); setTimeout(() => c.classList.remove('bump'), 400); });
  }
  function openCart() { root.classList.add('cart-open'); cartEl.setAttribute('aria-hidden', 'false'); lenis && lenis.stop(); setTimeout(() => $('.cart__x', cartEl).focus(), 50); }
  function closeCart() { root.classList.remove('cart-open'); cartEl.setAttribute('aria-hidden', 'true'); lenis && lenis.start(); }

  function upsells() {
    const ids = cart.map(l => l.id);
    const hasA = ids.includes('activate') || ids.includes('pair');
    const hasR = ids.includes('restore') || ids.includes('pair');
    const out = [];
    if (hasA && !hasR) out.push({ id: 'restore', tag: 'Complete your day', title: 'Add Restore', text: 'The evening half: Reset, Balance, Calm, Paan.', price: 49.5 });
    if (hasR && !hasA) out.push({ id: 'activate', tag: 'Complete your day', title: 'Add Activate', text: 'The morning half: Focus, Drive, Glow, Genius.', price: 49.5 });
    const once = cart.find(l => l.plan === 'once' && !PRODUCTS[l.id].onceOnly);
    if (once) out.push({ swap: once.id, tag: 'Save 10%', title: `Subscribe to ${PRODUCTS[once.id].name}`, text: `Save $5.50 every month. Cancel anytime.`, price: 49.5 });
    if (!ids.includes('pair')) out.push({ id: 'pair', tag: 'Gift', title: 'Gift the pair', text: 'All eight formulas, with a personal film.', price: 110 });
    if (!cart.length) return [];
    return out.slice(0, 3);
  }

  function render() {
    const list = $('[data-cart-items]');
    const count = cart.reduce((s, l) => s + l.qty, 0);
    $$('[data-cart-count]').forEach(c => c.textContent = count);
    cartEl.classList.toggle('is-empty', !cart.length);
    list.innerHTML = cart.map((l, idx) => {
      const p = PRODUCTS[l.id];
      const planTxt = p.onceOnly ? 'One-time · two boxes' : l.plan === 'sub' ? 'Monthly subscription · save 10%' : 'One-time purchase';
      const swap = p.onceOnly ? '' : `<button data-swap="${idx}">${l.plan === 'sub' ? 'Buy once' : 'Subscribe'}</button>`;
      return `<li class="citem">
        <img class="citem__img${p.cut ? ' is-cut' : ''}" src="${p.img}" alt="">
        <div><h3>${p.name}</h3><p class="citem__plan">${planTxt}${swap}</p>
          <div class="qty"><button data-dec="${idx}" aria-label="Decrease">−</button><span>${l.qty}</span><button data-inc="${idx}" aria-label="Increase">+</button></div></div>
        <div class="citem__right"><span class="citem__price">${fmt(linePrice(l))}</span><button class="citem__rm" data-rm="${idx}">Remove</button></div>
      </li>`;
    }).join('');
    const ups = upsells();
    $('[data-upsell]').style.display = ups.length ? '' : 'none';
    $('[data-upsell-list]').innerHTML = ups.map(u => `<div class="up">
      <img src="${PRODUCTS[u.id || u.swap].img}" alt=""${PRODUCTS[u.id || u.swap].cut ? ' class="is-cut"' : ''}>
      <div><span class="up__tag">${u.tag}</span><b>${u.title}</b><small>${u.text}</small></div>
      <button class="up__add" ${u.id ? `data-up-add="${u.id}"` : `data-up-swap="${u.swap}"`} aria-label="${u.title}">${u.swap ? '↻' : '+'}</button>
    </div>`).join('');
    const subtotal = cart.reduce((s, l) => s + linePrice(l), 0);
    $('[data-subtotal]').textContent = fmt(subtotal);
    const saved = cart.filter(l => l.plan === 'sub' && !PRODUCTS[l.id].onceOnly).reduce((s, l) => s + 5.5 * l.qty, 0);
    const sv = $('[data-savings]');
    sv.hidden = !saved; sv.textContent = `You're saving ${fmt(saved)} a month with subscription.`;
    const ids = cart.map(l => l.id);
    const m = ids.includes('activate') || ids.includes('pair');
    const e = ids.includes('restore') || ids.includes('pair');
    $('[data-goal-bar]').style.width = (m && e ? 100 : m || e ? 50 : 0) + '%';
    $('[data-goal-text]').innerHTML = m && e ? '<b>Your whole day is covered.</b> All eight formulas, morning to night.'
      : m ? 'Mornings sorted. <b>Add Restore</b> to cover your evenings.'
      : e ? 'Evenings sorted. <b>Add Activate</b> to cover your mornings.'
      : 'Add a box to start your day.';
  }

  cartEl.addEventListener('click', e => {
    const t = e.target.closest('button');
    if (!t) return;
    const d = t.dataset;
    if (d.inc) cart[d.inc].qty++;
    else if (d.dec) { cart[d.dec].qty--; if (cart[d.dec].qty < 1) cart.splice(d.dec, 1); }
    else if (d.rm) cart.splice(d.rm, 1);
    else if (d.swap) {
      const l = cart[d.swap]; l.plan = l.plan === 'sub' ? 'once' : 'sub';
      const dupe = cart.findIndex((x, i) => i !== +d.swap && x.id === l.id && x.plan === l.plan);
      if (dupe > -1) { cart[dupe].qty += l.qty; cart.splice(d.swap, 1); }
    }
    else if (d.upAdd) { return addToCart(d.upAdd, d.upAdd === 'pair' ? 'once' : 'sub'); }
    else if (d.upSwap) {
      const l = cart.find(x => x.id === d.upSwap && x.plan === 'once'); if (l) l.plan = 'sub';
      const subs = cart.filter(x => x.id === d.upSwap && x.plan === 'sub');
      if (subs.length > 1) { subs[0].qty += subs[1].qty; cart.splice(cart.indexOf(subs[1]), 1); }
    }
    else return;
    save(); render();
  });
  $$('[data-cart-open]').forEach(b => b.addEventListener('click', openCart));
  $$('[data-cart-close]').forEach(b => b.addEventListener('click', closeCart));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); closeMenu(); root.classList.remove('notes-on'); } });
  $$('[data-add]').forEach(b => b.addEventListener('click', () => addToCart(b.dataset.add)));
  $('[data-checkout]').addEventListener('click', () => toast('Concept preview: this opens Shopify checkout in the live build.'));
  render();

  let toastT;
  function toast(msg) { const t = $('[data-toast]'); t.textContent = msg; t.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-on'), 3200); }
  $('.gift__play').addEventListener('click', () => toast('Concept preview: a sample gift film plays here.'));

  /* ---------- sticky buy bar (mobile) ---------- */
  const buybar = $('[data-buybar]');
  const boxesSec = $('#boxes');
  const updateBar = () => {
    const r = boxesSec.getBoundingClientRect();
    const inBoxes = r.top < innerHeight * .6 && r.bottom > innerHeight * .3;
    buybar.classList.toggle('is-on', window.scrollY > innerHeight * .9 && !inBoxes);
  };
  window.addEventListener('scroll', updateBar, { passive: true });

  /* ---------- design notes ---------- */
  const NOTES = [
    ['Hero: promise + price + 2 paths', 'The brand line "Chocolate that works" leads, with "from $49.50" on the main button so price is never a surprise. The second button catches visitors who aren\'t ready to buy yet. Three proof points answer "why this chocolate?" above the fold.'],
    ['Ticker band', 'The motion you liked on the reference sites. It names all eight formulas, so a visitor learns the range in two seconds. It speeds up with scroll velocity.'],
    ['The two boxes, second on the page', 'You launch with 2 products, so they sit high on the page. Subscribe is selected by default, with the saving shown, which lifts average order value and repeat revenue. Hover (or tap) fans out the four discs inside each box.'],
    ['Eight moments: pinned horizontal scroll', 'It turns a list of formulas into a story of one day. A clock fills as you scroll. Each card flips to show botanicals and when to eat it, which answers "what is in it?" without leaving the page.'],
    ['3-tap formula finder', 'Undecided visitors are the biggest drop-off on a new brand. Three questions lead to one box and an add-to-bag button.'],
    ['Ritual: Break. Place. Melt.', 'An unfamiliar format (a disc, not a bar) needs teaching. Scroll breaks a piece off the disc and runs a 4-minute melt timer.'],
    ['Science on cream', 'A deliberate light section to break up the dark. It sits after desire is built, for the visitor who needs proof. It links to the research pages from your current site, with the FDA disclaimer kept in the footer.'],
    ['Origin story', 'Your strongest differentiator: single-origin cocoa from the Cardamom Hills. The arched frame and parallax keep it editorial.'],
    ['Gifting', 'Gifting is a second purchase path, important around launch and Valentine\'s Day. The film concept is shown visually, not just described.'],
    ['FAQ + promises', 'Handles the last objections: serving size, children, subscription, shipping. No reviews are invented. A reviews block can go here after launch.'],
    ['Final CTA + newsletter', 'One last clear buy button, then email capture for visitors who aren\'t ready, in your own "never a sale" voice.'],
  ];
  const notesList = $('[data-notes-list]');
  notesList.innerHTML = NOTES.map((n, i) => `<li><b>${n[0]}</b>${n[1]}</li>`).join('') +
    '<li><b>Side cart with upsells</b>A "complete your day" progress bar, plus one-tap upsells: the other box, switch to subscribe, gift the pair, and a gift toggle. Every upsell is a real product, nothing invented.</li>' +
    '<li><b>Mobile</b>A sticky "Shop" bar appears after the hero and hides over the boxes. The formula cards become a swipe carousel.</li>';
  $$('[data-note]').forEach(s => { const p = document.createElement('span'); p.className = 'note-pin'; p.textContent = s.dataset.note; s.appendChild(p); });
  $$('[data-notes-toggle]').forEach(b => b.addEventListener('click', () => {
    const on = root.classList.toggle('notes-on');
    $('.notes-toggle').setAttribute('aria-pressed', String(on));
    $('[data-notes-panel]').setAttribute('aria-hidden', String(!on));
  }));
  if (/[?&]notes=1/.test(location.search)) root.classList.add('notes-on');

  /* ---------- ANIMATION ---------- */
  if (reduced || !hasGsap) {
    $$('[data-reveal]').forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; });
    $$('[data-ritual-step]').forEach(el => el.classList.add('is-on'));
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  // hero intro
  const heroTl = gsap.timeline({ delay: .5 });
  heroTl.from('.hero__title .line > span', { yPercent: 110, duration: 1.3, ease: 'expo.out', stagger: .12 })
    .from('[data-split-fade]', { opacity: 0, y: 14, duration: .8 }, 0)
    .from('[data-hero-fade]', { opacity: 0, y: 30, duration: 1, ease: 'expo.out', stagger: .1 }, .35)
    .from('.hero__disc-wrap', { scale: .6, rotate: -120, opacity: 0, duration: 1.8, ease: 'expo.out' }, .1)
    .from('.hero__tag', { opacity: 0, y: 20, stagger: .15, duration: .8 }, .9);

  gsap.to('.hero__disc', { rotate: 140, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__stage', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // mouse tilt on hero disc
  const tilt = $('[data-tilt]');
  if (matchMedia('(pointer:fine)').matches) {
    const qx = gsap.quickTo(tilt, 'rotationY', { duration: .8, ease: 'power3' });
    const qy = gsap.quickTo(tilt, 'rotationX', { duration: .8, ease: 'power3' });
    $('.hero').addEventListener('mousemove', e => {
      qx((e.clientX / innerWidth - .5) * 24);
      qy(-(e.clientY / innerHeight - .5) * 24);
    });
  }

  // reveals
  $$('[data-reveal]').forEach(el => {
    gsap.to(el, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });

  // tickers with scroll velocity
  $$('[data-ticker]').forEach(track => {
    const dir = track.classList.contains('ticker__track--rev') ? 1 : -1;
    let x = 0, boost = 0;
    const half = () => track.scrollWidth / 2;
    gsap.ticker.add((t, dt) => {
      x += dir * (0.045 + boost) * dt;
      const h = half();
      if (x <= -h) x += h; if (x > 0) x -= h;
      track.style.transform = `translate3d(${x}px,0,0)`;
      boost *= .92;
    });
    ScrollTrigger.create({ trigger: track, start: 'top bottom', end: 'bottom top', onUpdate: s => { boost = Math.min(Math.abs(s.getVelocity()) / 4000, .9); } });
  });


  // eight moments: pinned horizontal (desktop/tablet)
  const mm = gsap.matchMedia();
  const clock = $('[data-clock]');
  const clockLabel = $('[data-clock-label]');
  const cards = $$('.fcard');
  const times = cards.map(c => c.dataset.time);
  const setClock = p => {
    clock.style.strokeDashoffset = 339.3 * (1 - p);
    const idx = Math.min(times.length - 1, Math.floor(p * times.length));
    clockLabel.textContent = /\d/.test(times[idx]) ? times[idx] : '—';
  };
  mm.add('(min-width: 641px)', () => {
    const track = $('[data-day-track]');
    const dist = () => track.scrollWidth - innerWidth;
    const tween = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: '.day', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .8, invalidateOnRefresh: true, anticipatePin: 1, onUpdate: s => setClock(s.progress) }
    });
    cards.forEach(c => {
      gsap.from(c, { rotate: 6, y: 80, opacity: .3, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: tween, start: 'left 100%', end: 'left 60%', scrub: true } });
    });
    return () => {};
  });
  mm.add('(max-width: 640px)', () => {
    const track = $('[data-day-track]');
    const on = () => setClock(track.scrollLeft / Math.max(1, track.scrollWidth - track.clientWidth));
    track.addEventListener('scroll', on, { passive: true });
    return () => track.removeEventListener('scroll', on);
  });

  // ritual
  const rtl = gsap.timeline({ scrollTrigger: { trigger: '.ritual__grid', start: 'top 70%', end: 'bottom 40%', scrub: 1 } });
  const steps = $$('[data-ritual-step]');
  const timer = $('[data-ritual-timer]');
  const timerObj = { s: 240 };
  rtl.add(() => { steps.forEach((s, i) => s.classList.toggle('is-on', i === 0)); }, 0)
    .to('[data-ritual-piece]', { x: 40, y: -60, rotate: 14, duration: 1 }, 0)
    .add(() => { steps.forEach((s, i) => s.classList.toggle('is-on', i <= 1)); }, 1)
    .to('[data-ritual-piece]', { x: 90, y: -140, rotate: 28, scale: .8, duration: 1 }, 1)
    .add(() => { steps.forEach((s, i) => s.classList.toggle('is-on', i <= 2)); }, 2)
    .to('[data-ritual-piece]', { opacity: 0, scale: .4, filter: 'blur(8px)', duration: 1 }, 2)
    .to(timer, { opacity: 1, duration: .3 }, 2)
    .to(timerObj, { s: 0, duration: 1, ease: 'none', onUpdate: () => { const s = Math.round(timerObj.s); timer.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); } }, 2);
  steps[0].classList.add('is-on');

  // science counter
  const n = $('[data-count]');
  ScrollTrigger.create({ trigger: n, start: 'top 85%', once: true, onEnter: () => { const o = { v: 0 }; gsap.to(o, { v: 8, duration: 1.6, ease: 'power2.out', onUpdate: () => n.textContent = Math.round(o.v) }); } });

  // origin parallax
  gsap.to('[data-parallax]', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.origin', start: 'top bottom', end: 'bottom top', scrub: true } });

  // closer disc
  gsap.fromTo('[data-closer-disc]', { rotate: -90, scale: .7 }, { rotate: 90, scale: 1, ease: 'none', scrollTrigger: { trigger: '.closer', start: 'top bottom', end: 'center center', scrub: true } });

  // footer giant
  gsap.from('.footer__giant', { yPercent: 40, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'bottom bottom', scrub: true } });

  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
