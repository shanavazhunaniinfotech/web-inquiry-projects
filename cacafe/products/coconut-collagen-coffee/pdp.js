(() => {
  'use strict';

  const IMG = '../../images/';
  const BUNDLE = [[3, 0.10], [2, 0.05]];
  const SUBOFF = 0.05; // CAcafé's subscribe & save
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);
  const icon = id => `<svg><use href="#${id}"/></svg>`;
  const stars5 = icon('i-star').repeat(5);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmtRate = r => (Number.isInteger(r) ? r.toFixed(1) : String(r));

  /* ---------- catalog (for cart + cross-sells) ---------- */
  const P = [
    { id: 'collagen-coffee', name: 'Coconut Collagen Coffee', sub: 'Lightly Sweetened', price: 24.99, img: 'p-collagen-coffee.webp', tint: '#f1e9dc', tag: 'Vitality & Glow', rating: 5.0, count: 5 },
    { id: 'coffee-og', name: 'Coconut Coffee', sub: 'Original', price: 19.99, img: 'p-coffee-original.webp', tint: '#f2e7d6', tag: 'Comfort & Focus', rating: 4.81, count: 120, badge: 'Fan favorite' },
    { id: 'wm-coffee', name: 'Weight Management Coffee', sub: 'No Added Sugar', price: 34.99, img: 'p-wm-coffee.webp', tint: '#efe2cf', tag: 'Light & Steady', rating: 4.5, count: 12, badge: 'Bestseller' },
    { id: 'wm-matcha', name: 'Weight Management Matcha', sub: 'No Added Sugar', price: 34.99, img: 'p-wm-matcha.webp', tint: '#e1e8d2', tag: 'Steady Clarity', rating: 5.0, count: 8 },
    { id: 'wm-matcha-og', name: 'Weight Management Matcha', sub: 'Original Sweetened', price: 34.99, img: 'p-wm-matcha-original.webp', tint: '#e6e3dc', tag: 'Steady Clarity', rating: 5.0, count: 21 },
  ];
  const byId = id => P.find(p => p.id === id);

  const OFFERS = {
    1: { name: 'Buy One', jars: 1, price: 24.99, was: 0, cup: 1.25 },
    2: { name: 'Buy One, Get One 40% Off', jars: 2, price: 39.98, was: 49.98, cup: 1.0 },
    6: { name: 'Buy Six, Pay for Four', jars: 6, price: 99.96, was: 149.94, cup: 0.83 },
  };

  /* ---------- toast ---------- */
  const toastEl = $('.toast');
  let toastT;
  const toast = msg => {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('is-on'), 2600);
  };

  /* ---------- gallery: thumbs, dots, swipe, hover zoom ---------- */
  const slides = $$('.gal__slide');
  const thumbs = $$('[data-thumb]');
  const dots = $('.js-galdots');
  dots.innerHTML = slides.map(() => '<i></i>').join('');
  let gi = 0;
  const showSlide = n => {
    gi = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-on', i === gi));
    thumbs.forEach((t, i) => t.classList.toggle('is-on', i === gi));
    $$('i', dots).forEach((d, i) => d.classList.toggle('is-on', i === gi));
  };
  showSlide(0);
  thumbs.forEach(t => t.addEventListener('click', () => showSlide(+t.dataset.thumb)));
  $$('[data-gal]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); showSlide(gi + +b.dataset.gal); }));
  const stageEl = $('.js-stage');
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (fine) {
    stageEl.addEventListener('mousemove', e => {
      if (e.target.closest('.gal__nav')) { stageEl.classList.remove('is-zoom'); return; }
      const r = stageEl.getBoundingClientRect();
      stageEl.style.setProperty('--zx', ((e.clientX - r.left) / r.width * 100) + '%');
      stageEl.style.setProperty('--zy', ((e.clientY - r.top) / r.height * 100) + '%');
      slides[gi].querySelector('img').style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`;
      stageEl.classList.add('is-zoom');
    });
    stageEl.addEventListener('mouseleave', () => stageEl.classList.remove('is-zoom'));
  }
  let tx = null;
  stageEl.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  stageEl.addEventListener('touchend', e => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 40) showSlide(gi + (dx < 0 ? 1 : -1));
    tx = null;
  });

  /* ---------- buy box: own scroll area ---------- */
  const bbs = $('.js-bbscroll');
  const bbprog = $('.js-bbprog');
  const bbhint = $('.js-bbhint');
  const onBB = () => {
    const max = bbs.scrollHeight - bbs.clientHeight;
    const p = max > 0 ? bbs.scrollTop / max : 0;
    bbprog.style.width = (p * 100) + '%';
    bbhint.classList.toggle('is-off', bbs.scrollTop > 30 || max <= 0);
  };
  bbs.addEventListener('scroll', onBB, { passive: true });
  window.addEventListener('resize', onBB);
  onBB();

  /* ---------- buy box pricing ---------- */
  const state = { offer: '1', plan: 'once', freq: '4 weeks' };
  const priceFor = () => {
    const o = OFFERS[state.offer];
    const base = o.price;
    const now = state.plan === 'sub' ? base * (1 - SUBOFF) : base;
    const was = state.plan === 'sub' ? (o.was || base) : o.was;
    return { o, base, now, was };
  };
  const renderBuy = () => {
    const { o, base, now, was } = priceFor();
    $('.js-once-price').textContent = money(base);
    $('.js-sub-price').textContent = money(base * (1 - SUBOFF));
    $('.js-cta-price').textContent = money(now);
    $('.js-cta-was').textContent = was && was > now ? money(was) : '';
    $('.js-cta-label').textContent = state.plan === 'sub' ? 'Subscribe & add to cart' : 'Add to cart';
    $('.js-headprice').textContent = money(now);
    $('.js-headunit').textContent = `${money(now / (o.jars * 20))} per cup${o.jars > 1 ? ` · ${o.jars} jars` : ''}`;
    $('.js-satc-price').textContent = money(now);
    $('.js-satc-sel').textContent = `${o.name} · ${state.plan === 'sub' ? 'Subscribe & save 5%' : 'One-time'}`;
  };
  $$('input[name="offer"]').forEach(r => r.addEventListener('change', () => { state.offer = r.value; renderBuy(); }));
  $$('input[name="plan"]').forEach(r => r.addEventListener('change', () => { state.plan = r.value; renderBuy(); onBB(); }));
  $('.js-freq').addEventListener('change', e => { state.freq = e.target.value; });
  renderBuy();

  /* ---------- cart (shared with homepage via localStorage) ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('cacafe-cart-v2') || '[]').filter(l => byId(l.id) || l.unit); } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem('cacafe-cart-v2', JSON.stringify(cart)); } catch (e) {} };
  const keyOf = l => l.key || l.id;

  const cartEl = $('#cart');
  const overlay = $('.overlay');
  const openCart = () => {
    cartEl.classList.add('is-open'); overlay.classList.add('is-open');
    cartEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.body.classList.add('cart-open');
    setTimeout(() => $('.cart__head .icon-btn').focus(), 100);
  };
  const closeCart = () => {
    cartEl.classList.remove('is-open'); overlay.classList.remove('is-open');
    cartEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    document.body.classList.remove('cart-open');
  };
  $$('[data-open-cart]').forEach(b => b.addEventListener('click', openCart));
  $$('[data-close-cart]').forEach(b => b.addEventListener('click', closeCart));

  const bump = () => { const c = $('.js-count'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); };
  const addLine = line => {
    const ex = cart.find(l => keyOf(l) === keyOf(line));
    if (ex) ex.qty += line.qty; else cart.push(line);
    save(); renderCart(); bump();
  };
  const addSimple = id => addLine({ id, qty: 1 });
  const addCollagen = (offer = state.offer, plan = state.plan) => {
    const o = OFFERS[offer];
    const sub = plan === 'sub';
    const now = sub ? o.price * (1 - SUBOFF) : o.price;
    const was = sub ? (o.was || o.price) : o.was;
    addLine({
      key: `collagen-coffee|${offer}|${plan}`,
      id: 'collagen-coffee', qty: 1, unit: +now.toFixed(2), was: was || 0, jars: o.jars, offer: true,
      label: `${o.name}${o.jars > 1 ? ` · ${o.jars} jars` : ''}${sub ? ` · Subscribe & save 5%, every ${state.freq}` : ''}`,
    });
  };
  const setQty = (key, qty) => {
    const line = cart.find(l => keyOf(l) === key);
    if (!line) return;
    if (qty <= 0) {
      const li = $(`.line[data-key="${CSS.escape(key)}"]`);
      cart = cart.filter(l => keyOf(l) !== key);
      save();
      if (li) { li.classList.add('is-removing'); setTimeout(renderCart, 300); } else renderCart();
      return;
    }
    line.qty = qty; save(); renderCart();
  };

  const lineUnit = l => (l.unit != null ? l.unit : byId(l.id).price);
  const totals = () => {
    const jars = cart.reduce((n, l) => n + l.qty * (l.jars || 1), 0);
    const tierJars = cart.filter(l => !l.offer).reduce((n, l) => n + l.qty, 0);
    const subtotal = cart.reduce((n, l) => n + lineUnit(l) * l.qty, 0);
    const tierBase = cart.filter(l => !l.offer).reduce((n, l) => n + lineUnit(l) * l.qty, 0);
    const was = cart.reduce((n, l) => n + (l.was || lineUnit(l)) * l.qty, 0);
    const rate = (BUNDLE.find(([min]) => tierJars >= min) || [0, 0])[1];
    const bundleOff = tierBase * rate;
    return { jars, tierJars, subtotal, rate, bundleOff, was, total: subtotal - bundleOff };
  };

  let upsIdx = 0;
  const renderCart = () => {
    const t = totals();
    $('.js-count').textContent = t.jars;
    $('.js-cart-items').textContent = `${t.jars} ${t.jars === 1 ? 'jar' : 'jars'}`;
    cartEl.classList.toggle('is-empty', !cart.length);
    $('.js-lines').innerHTML = cart.map(l => {
      const p = byId(l.id);
      const k = keyOf(l);
      return `<li class="line" data-key="${k}">
        <div class="line__img" style="--tint:${p.tint}"><img src="${IMG}${p.img}" alt="" width="800" height="800"></div>
        <div>
          <p class="line__name">${p.name}</p>
          <p class="line__sub">${l.label || `${p.sub} · 1 jar`}</p>
          <div class="qty"><button data-k="${k}" data-d="-1" aria-label="Decrease quantity">${icon('i-minus')}</button><span>${l.qty}</span><button data-k="${k}" data-d="1" aria-label="Increase quantity">${icon('i-plus')}</button></div>
        </div>
        <div class="line__right">
          <div class="line__price">${money(lineUnit(l) * l.qty)}${l.was && l.was > lineUnit(l) ? `<s>${money(l.was * l.qty)}</s>` : ''}</div>
          <button class="line__rm" data-rm="${k}">Remove</button>
        </div>
      </li>`;
    }).join('');

    const pct = t.tierJars >= 3 ? 100 : t.tierJars === 2 ? 50 : t.tierJars === 1 ? 20 : 0;
    $('.js-tier-fill').style.width = pct + '%';
    $$('.tier__node').forEach(n => n.classList.toggle('is-on', t.tierJars >= +n.dataset.tier));
    const msg = $('.js-tier-msg');
    if (cart.some(l => l.offer) && !t.tierJars) msg.innerHTML = 'Bundle pricing applied. <b>Free shipping</b> on your order.';
    else if (t.tierJars === 0) msg.innerHTML = 'Free shipping on every order. Mix <b>2+ blends</b> to save up to 10%.';
    else if (t.tierJars === 1) msg.innerHTML = 'Add <b>1 more blend</b> to unlock <b>5% off</b> those jars';
    else if (t.tierJars === 2) msg.innerHTML = '5% unlocked! Add <b>1 more blend</b> for <b>10% off</b>';
    else msg.innerHTML = 'Ritual bundle unlocked: <b>10% off</b> your blends';

    const inCart = new Set(cart.map(l => l.id));
    const ups = ['wm-matcha', 'coffee-og', 'wm-coffee', 'wm-matcha-og'].filter(id => !inCart.has(id)).map(byId);
    $('.js-upsell-title').textContent = cart.length ? 'Pairs perfectly with' : 'Our most-loved blends';
    $('.js-upsells').innerHTML = ups.map(p => `<div class="up">
        <div class="up__img" style="--tint:${p.tint}"><img src="${IMG}${p.img}" alt="" width="800" height="800"></div>
        <div>
          <span class="up__why">${p.id === 'wm-matcha' ? 'Your afternoon match' : (p.badge || 'Customers also bought')}</span>
          <h4>${p.name} <span>· ${p.sub}</span></h4>
          <div class="up__row"><b>${money(p.price)}</b><button class="up__add" data-up-add="${p.id}">${icon('i-plus')} Add</button></div>
        </div>
      </div>`).join('');
    $('.cart__upsell').style.display = ups.length ? '' : 'none';
    upsIdx = 0;

    $('.js-subtotal').textContent = money(t.subtotal);
    $('.js-bundle-row').hidden = !t.rate;
    $('.js-bundle').textContent = `−${money(t.bundleOff)} (${Math.round(t.rate * 100)}%)`;
    $('.js-total').textContent = money(t.total);
    const saved = t.was - t.total;
    $('.js-was').textContent = saved > 0.01 ? money(t.was) : '';
    $('.js-save-note').textContent = saved > 0.01 ? `You're saving ${money(saved)}` : '';
    const co = $('.js-checkout');
    co.disabled = !cart.length;
    co.style.opacity = cart.length ? '' : '.45';
  };

  $$('.js-add').forEach(b => b.addEventListener('click', () => {
    addCollagen(); openCart();
    toast(`Coconut Collagen Coffee added · ${OFFERS[state.offer].name}`);
  }));

  document.addEventListener('click', e => {
    const q = e.target.closest('[data-k][data-d]');
    if (q) { const l = cart.find(x => keyOf(x) === q.dataset.k); if (l) setQty(q.dataset.k, l.qty + +q.dataset.d); return; }
    const rm = e.target.closest('[data-rm]');
    if (rm) { setQty(rm.dataset.rm, 0); return; }
    const up = e.target.closest('[data-up-add]');
    if (up) { addSimple(up.dataset.upAdd); toast(`${byId(up.dataset.upAdd).name} added`); return; }
    const u = e.target.closest('[data-ups]');
    if (u) {
      const track = $('.js-upsells');
      const cards = $$('.up', track);
      upsIdx = Math.max(0, Math.min(cards.length - 1, upsIdx + +u.dataset.ups));
      if (cards[upsIdx]) track.scrollTo({ left: cards[upsIdx].offsetLeft - track.offsetLeft, behavior: 'smooth' });
    }
  });
  $('.js-sub').addEventListener('change', e => toast(e.target.checked ? 'Subscribed: 5% off every refill, cancel anytime' : 'Subscription removed'));
  $('.js-checkout').addEventListener('click', () => toast('Prototype: this continues to Shopify checkout'));
  renderCart();

  /* ---------- sticky add to cart ---------- */
  const satc = $('.satc');
  const hero = $('.pdp');
  const footer = $('.footer');
  const onScroll = () => {
    const past = hero.getBoundingClientRect().bottom < 80;
    const nearFooter = footer.getBoundingClientRect().top < window.innerHeight;
    const on = past && !nearFooter;
    satc.classList.toggle('is-on', on);
    satc.setAttribute('aria-hidden', String(!on));
    $('.header').classList.toggle('is-scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- nutrition modal ---------- */
  const nf = $('#nf');
  const openModal = m => { m.classList.add('is-open'); m.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; };
  const closeModal = m => { m.classList.remove('is-open'); m.setAttribute('aria-hidden', 'true'); if (!cartEl.classList.contains('is-open')) document.body.style.overflow = ''; };
  $$('.js-open-nf').forEach(b => b.addEventListener('click', () => openModal(nf)));
  $$('[data-close-nf]').forEach(b => b.addEventListener('click', () => closeModal(nf)));
  nf.addEventListener('click', e => { if (e.target === nf) closeModal(nf); });

  /* ---------- mobile menu ---------- */
  const mnav = $('#mnav');
  const closeMenu = () => { mnav.classList.remove('is-open'); mnav.setAttribute('aria-hidden', 'true'); };
  $('[data-open-menu]').addEventListener('click', () => { mnav.classList.add('is-open'); mnav.setAttribute('aria-hidden', 'false'); });
  $$('[data-close-menu]').forEach(b => b.addEventListener('click', closeMenu));
  mnav.addEventListener('click', e => { if (e.target === mnav) closeMenu(); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    closeCart(); closeMenu(); closeModal(nf);
  });
  $('.js-news').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); toast('Welcome! Your 10% code is on its way.'); });

  /* ---------- per cup: count-up ---------- */
  const countUp = el => {
    const to = +el.dataset.count;
    if (reduced) { el.textContent = to; return; }
    const t0 = performance.now();
    const step = now => {
      const k = Math.min(1, (now - t0) / 1300);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  /* ---------- the ritual: hot / iced + one-minute player ---------- */
  const ritual = $('.ritual');
  const COPY = {
    hot: { s0: 'Add 3 tablespoons (27g) of Coconut Collagen Coffee to a cup.', s1t: 'Pour', s1: 'Pour in 6 oz of hot water.', s2t: 'Stir & sip', s2: 'Stir until smooth and enjoy. No frother needed.' },
    iced: { s0: 'Add 3 tablespoons of Coconut Collagen Coffee to a cup.', s1t: 'Dissolve', s1: 'Pour in 3 oz of hot water and stir.', s2t: 'Ice it', s2: 'Add 1 cup of ice, give it a good mix and enjoy.' },
  };
  $$('.toggle button').forEach(b => b.addEventListener('click', () => {
    const m = b.dataset.mode;
    $$('.toggle button').forEach(x => x.classList.toggle('is-on', x === b));
    ritual.classList.toggle('is-iced', m === 'iced');
    const c = COPY[m];
    $('.js-s0').textContent = c.s0; $('.js-s1t').textContent = c.s1t; $('.js-s1').textContent = c.s1;
    $('.js-s2t').textContent = c.s2t; $('.js-s2').textContent = c.s2;
  }));
  const rsteps = $$('.rstep');
  const rline = $('.js-rline');
  const arc = $('.js-timer-arc');
  const tLabel = $('.js-timer-t');
  const DUR = 6000; // one "minute", played in 6 seconds
  let raf = null;
  const setStep = sec => {
    const idx = sec < 10 ? 0 : sec < 30 ? 1 : 2;
    rsteps.forEach((s, i) => s.classList.toggle('is-active', i === idx));
  };
  const playRitual = () => {
    cancelAnimationFrame(raf);
    const t0 = performance.now();
    const tick = now => {
      const k = Math.min(1, (now - t0) / DUR);
      const sec = Math.round(k * 60);
      tLabel.textContent = `0:${String(sec).padStart(2, '0')}`.replace('0:60', '1:00');
      arc.style.strokeDashoffset = 106.8 * (1 - k);
      rline.style.width = (k * 100) + '%';
      setStep(sec);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  };
  $('.js-timer').addEventListener('click', playRitual);
  rsteps.forEach((s, i) => s.addEventListener('mouseenter', () => { cancelAnimationFrame(raf); rsteps.forEach((x, j) => x.classList.toggle('is-active', j === i)); }));
  setStep(0);

  /* ---------- savings calculator ---------- */
  const range = $('.js-range');
  const calc = () => {
    const cups = +range.value;
    const perMonth = cups * 52 / 12;
    const us = perMonth * (99.96 / 120);
    const them = perMonth * 5;
    $('.js-cups').textContent = cups;
    $('.js-us').textContent = money(us);
    $('.js-them').textContent = money(them);
    $('.js-save').textContent = '$' + Math.round((them - us) * 12).toLocaleString('en-US');
    range.style.setProperty('--fill', ((cups - 1) / 13 * 100) + '%');
  };
  range.addEventListener('input', calc);
  calc();

  /* ---------- reviews (published on cacafe.com) in a Shopify reviews-app layout ---------- */
  const R = [
    { n: 'Norm', d: '2026-02-05', v: false, s: 5, t: 'Favorite Coffee Ever!', b: 'My Mom introduced me to coconut tea, and I absolutely loved it, I found this collagen coffee, and it has become my new favorite coffee. I wish they had not stopped selling the coconut hot cocoa, as that was out of this world delicious!', up: 0 },
    { n: 'Ailicec Avlis', d: '2024-11-15', v: true, s: 5, t: 'Coconut Collagen Coffee', b: 'As we age our natural collagen levels start to decline. Coconut and collagen boost my daily routine to support my collagen levels. It contribute to the maintenance and health of my skin, this special blend with coconut its highly pleasant to the taste.', up: 0 },
    { n: 'Katie P Gidinet', d: '2024-09-18', v: true, s: 5, t: 'Awesome Product', b: 'Enjoyed Product taste so good will order more soon. Thanks.', up: 0 },
    { n: 'Connie L Stevenson', d: '2024-09-09', v: true, s: 5, t: 'Been using for over 10 years and cannot imagine being without it !', b: 'I love this coffee. I add it to my brewed coffee and love how the collagen has helped my hair, skin and nails !! Thank you CAcafe!!', up: 0 },
    { n: 'Alberto Morelos', d: '2024-04-16', v: true, s: 5, t: 'perfect coffee', b: 'I use to get the regular coffee, but when I discovered they made it with collagen. "Perfection". Now that\'s all I order.', up: 0 },
  ];
  const votes = {};
  let rSort = 'recent';
  let rStar = 0;
  const fmtDate = s => { const [y, m, d] = s.split('-'); return `${m}/${d}/${y}`; };
  const thumbUp = '<svg viewBox="0 0 24 24"><path d="M7 11v9H4v-9h3Zm0 0 4-7c1.5 0 2.5 1 2.2 2.6L12.6 10H18a2 2 0 0 1 2 2.3l-1.1 6A2 2 0 0 1 17 20H7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  const thumbDown = '<svg viewBox="0 0 24 24" style="transform:rotate(180deg)"><path d="M7 11v9H4v-9h3Zm0 0 4-7c1.5 0 2.5 1 2.2 2.6L12.6 10H18a2 2 0 0 1 2 2.3l-1.1 6A2 2 0 0 1 17 20H7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  const renderReviews = () => {
    let list = R.map((r, i) => ({ ...r, i })).filter(r => !rStar || r.s === rStar);
    if (rSort === 'pictures') list = [];
    if (rSort === 'recent' || rSort === 'pfirst' || rSort === 'vfirst') list.sort((a, b) => b.d.localeCompare(a.d));
    if (rSort === 'high') list.sort((a, b) => b.s - a.s || b.d.localeCompare(a.d));
    if (rSort === 'low') list.sort((a, b) => a.s - b.s || b.d.localeCompare(a.d));
    if (rSort === 'helpful') list.sort((a, b) => ((votes[b.i] === 'up') - (votes[a.i] === 'up')) || b.b.length - a.b.length);
    $('.js-rv-list').innerHTML = list.length ? list.map((r, k) => `<article class="jr" style="animation-delay:${k * 50}ms">
      <div class="jr__head">
        <div class="jr__who"><span class="jr__av">${r.n[0]}</span><div><b>${r.n}${r.v ? `<span class="jr__badge">${icon('i-check')} Verified</span>` : ''}</b><span class="stars">${stars5}</span></div></div>
        <time datetime="${r.d}">${fmtDate(r.d)}</time>
      </div>
      <h4>${r.t}</h4>
      <p>${r.b}</p>
      <div class="jr__foot">Was this review helpful?
        <button class="jr__vote ${votes[r.i] === 'up' ? 'is-on' : ''}" data-vote="up" data-r="${r.i}" aria-label="Helpful">${thumbUp}<span>${r.up + (votes[r.i] === 'up' ? 1 : 0)}</span></button>
        <button class="jr__vote ${votes[r.i] === 'down' ? 'is-on' : ''}" data-vote="down" data-r="${r.i}" aria-label="Not helpful">${thumbDown}<span>${votes[r.i] === 'down' ? 1 : 0}</span></button>
      </div>
    </article>`).join('') : '<p class="jdg__empty">No reviews with pictures yet. Be the first to share a photo of your cup.</p>';
    $('.js-rv-count').textContent = `${list.length} review${list.length === 1 ? '' : 's'}`;
    $('.js-pager').textContent = list.length ? `Showing 1–${list.length} of ${list.length} reviews` : '';
  };
  renderReviews();
  $('.js-rv-sort').addEventListener('change', e => { rSort = e.target.value; renderReviews(); });
  $$('.js-hist button').forEach(b => b.addEventListener('click', () => {
    const s = +b.dataset.star;
    rStar = rStar === s ? 0 : s;
    $$('.js-hist button').forEach(x => x.classList.toggle('is-on', +x.dataset.star === rStar));
    const clr = $('.js-clear');
    clr.hidden = !rStar;
    clr.firstChild.textContent = `${rStar} stars `;
    renderReviews();
  }));
  $('.js-clear').addEventListener('click', () => { rStar = 0; $$('.js-hist button').forEach(x => x.classList.remove('is-on')); $('.js-clear').hidden = true; renderReviews(); });
  $('.js-rv-list').addEventListener('click', e => {
    const v = e.target.closest('[data-vote]');
    if (!v) return;
    const i = +v.dataset.r;
    votes[i] = votes[i] === v.dataset.vote ? undefined : v.dataset.vote;
    renderReviews();
  });
  const form = $('.js-wr');
  $('.js-write').addEventListener('click', () => { form.hidden = !form.hidden; if (!form.hidden) form.querySelector('input').focus(); });
  $('.js-wr-cancel').addEventListener('click', () => { form.hidden = true; });
  $$('.wr__stars button').forEach(b => b.addEventListener('click', () => {
    const n = +b.dataset.s;
    $$('.wr__stars button').forEach(x => x.classList.toggle('is-on', +x.dataset.s <= n));
  }));
  form.addEventListener('submit', e => { e.preventDefault(); form.reset(); $$('.wr__stars button').forEach(x => x.classList.remove('is-on')); form.hidden = true; toast('Thank you! Your review will appear once approved.'); });

  /* ---------- complete your ritual: frequently bought together ---------- */
  const FBT = [
    { id: 'collagen-coffee', time: '7 AM · This item', note: 'Your morning glow', on: true, this: true },
    { id: 'wm-matcha', time: '12 PM · Afternoon', note: 'Calm, steady focus', on: true },
    { id: 'coffee-og', time: '3 PM · Treat', note: 'The original that hooked fans', on: true },
    { id: 'wm-coffee', time: 'Anytime · Light', note: '90 cal, 0g added sugar', on: false },
  ];
  const list = $('.js-fbt-list');
  list.innerHTML = FBT.map((f, i) => {
    const p = byId(f.id);
    return `<label class="fi ${f.this ? 'fi--this' : ''}">
      <input type="checkbox" data-fbt="${i}" ${f.on ? 'checked' : ''}>
      <span class="fi__box">${icon('i-check')}</span>
      <span class="fi__img" style="--tint:${p.tint}"><img src="${IMG}${p.img}" alt="" loading="lazy"></span>
      <span><span class="fi__time">${f.time}</span><b>${p.name}</b><small>${p.sub} · ${icon('i-star')} ${fmtRate(p.rating)} (${p.count}) · ${f.note}</small></span>
      <span class="fi__price">${money(p.price)}</span>
    </label>`;
  }).join('') + `<p class="fbt__note">${icon('d-truck')} Ships free together. Mix 2+ blends for up to 10% off in cart.</p>`;
  const renderFbt = () => {
    const sel = FBT.filter((f, i) => $(`[data-fbt="${i}"]`).checked);
    $('.js-fbt-jars').innerHTML = sel.map((f, i) => {
      const p = byId(f.id);
      return `${i ? '<span class="fbt__plus">+</span>' : ''}<div class="fbt__jar" style="animation-delay:${i * 60}ms"><img src="${IMG}${p.img}" alt="${p.name}"><small>${p.name}<br>${p.sub}</small></div>`;
    }).join('');
    const total = sel.reduce((n, f) => n + byId(f.id).price, 0);
    $('.js-fbt-total').textContent = money(total);
    $('.js-fbt-count').textContent = `${sel.length} blend${sel.length === 1 ? '' : 's'} selected`;
    $('.js-fbt-add').disabled = !sel.length;
    $('.js-fbt-add').style.opacity = sel.length ? '' : '.5';
  };
  list.addEventListener('change', renderFbt);
  renderFbt();
  $('.js-fbt-add').addEventListener('click', () => {
    const sel = FBT.filter((f, i) => $(`[data-fbt="${i}"]`).checked);
    sel.forEach(f => (f.id === 'collagen-coffee' ? addCollagen('1', 'once') : addSimple(f.id)));
    openCart();
    toast(`${sel.length} blend${sel.length === 1 ? '' : 's'} added to your ritual`);
  });

  /* ---------- reveal + triggers ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add('is-in');
      $$('[data-count]', el).forEach(countUp);
      if (el.classList.contains('rsteps') && !reduced) setTimeout(playRitual, 400);
      io.unobserve(el);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 60}ms`; io.observe(el); });
})();
