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

  /* ---------- catalog (for cart + cross-sells) ---------- */
  const P = [
    { id: 'collagen-coffee', name: 'Coconut Collagen Coffee', sub: 'Lightly Sweetened', price: 24.99, img: 'p-collagen-coffee.webp', tint: '#f1e9dc', tag: 'Vitality & Glow' },
    { id: 'coffee-og', name: 'Coconut Coffee', sub: 'Original', price: 19.99, img: 'p-coffee-original.webp', tint: '#f2e7d6', tag: 'Comfort & Focus', rating: 4.81, count: 120, badge: 'Fan favorite' },
    { id: 'wm-coffee', name: 'Weight Management Coffee', sub: 'No Added Sugar', price: 34.99, img: 'p-wm-coffee.webp', tint: '#efe2cf', tag: 'Light & Steady', rating: 4.5, count: 12, badge: 'Bestseller' },
    { id: 'wm-matcha', name: 'Weight Management Matcha', sub: 'No Added Sugar', price: 34.99, img: 'p-wm-matcha.webp', tint: '#e1e8d2', tag: 'Steady Clarity', rating: 5.0, count: 8 },
    { id: 'wm-matcha-og', name: 'Weight Management Matcha', sub: 'Original Sweetened', price: 34.99, img: 'p-wm-matcha-original.webp', tint: '#e6e3dc', tag: 'Steady Clarity', rating: 5.0, count: 21 },
  ];
  const byId = id => P.find(p => p.id === id);

  const OFFERS = {
    1: { name: 'Buy One', jars: 1, price: 24.99, was: 0 },
    2: { name: 'Buy One, Get One 40% Off', jars: 2, price: 39.98, was: 49.98 },
    6: { name: 'Buy Six, Pay for Four', jars: 6, price: 99.96, was: 149.94 },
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

  /* ---------- gallery ---------- */
  const slides = $$('.gal__slide');
  const thumbs = $$('[data-thumb]');
  let gi = 0;
  const showSlide = n => {
    gi = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-on', i === gi));
    thumbs.forEach((t, i) => t.classList.toggle('is-on', i === gi));
    $('.js-galcount').textContent = `${gi + 1} / ${slides.length}`;
  };
  thumbs.forEach(t => t.addEventListener('click', () => showSlide(+t.dataset.thumb)));
  $$('[data-gal]').forEach(b => b.addEventListener('click', () => showSlide(gi + +b.dataset.gal)));
  let tx = null;
  const stageEl = $('.js-stage');
  stageEl.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  stageEl.addEventListener('touchend', e => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 40) showSlide(gi + (dx < 0 ? 1 : -1));
    tx = null;
  });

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
    $('.js-satc-price').textContent = money(now);
    $('.js-satc-sel').textContent = `${o.name} · ${state.plan === 'sub' ? 'Subscribe & save 5%' : 'One-time'}`;
  };
  $$('input[name="offer"]').forEach(r => r.addEventListener('change', () => { state.offer = r.value; renderBuy(); }));
  $$('input[name="plan"]').forEach(r => r.addEventListener('change', () => { state.plan = r.value; renderBuy(); }));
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
  const addCollagen = () => {
    const { o, now, was } = priceFor();
    const sub = state.plan === 'sub';
    addLine({
      key: `collagen-coffee|${state.offer}|${state.plan}`,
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
    const a = e.target.closest('[data-add-id]');
    if (a) { addSimple(a.dataset.addId); openCart(); toast(`${byId(a.dataset.addId).name} added to your ritual`); return; }
    const duo = e.target.closest('[data-add-duo]');
    if (duo) { addCollagen(); addSimple('wm-matcha'); openCart(); toast('Morning & afternoon duo added'); return; }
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
  const cta = $('.bb__cta');
  const footer = $('.footer');
  const onScroll = () => {
    const r = cta.getBoundingClientRect();
    const past = r.bottom < 0;
    const nearFooter = footer.getBoundingClientRect().top < window.innerHeight;
    satc.classList.toggle('is-on', past && !nearFooter);
    satc.setAttribute('aria-hidden', String(!(past && !nearFooter)));
    $('.header').classList.toggle('is-scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- modals ---------- */
  const openModal = m => { m.classList.add('is-open'); m.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; };
  const closeModal = m => { m.classList.remove('is-open'); m.setAttribute('aria-hidden', 'true'); if (!cartEl.classList.contains('is-open')) document.body.style.overflow = ''; };
  const nf = $('#nf');
  const wr = $('#write');
  $$('.js-open-nf').forEach(b => b.addEventListener('click', () => openModal(nf)));
  $$('[data-close-nf]').forEach(b => b.addEventListener('click', () => closeModal(nf)));
  $$('.js-write').forEach(b => b.addEventListener('click', e => { e.preventDefault(); openModal(wr); }));
  $$('[data-close-write]').forEach(b => b.addEventListener('click', () => closeModal(wr)));
  [nf, wr].forEach(m => m.addEventListener('click', e => { if (e.target === m) closeModal(m); }));
  $$('.wr__stars button').forEach(b => b.addEventListener('click', () => {
    const n = +b.dataset.s;
    $$('.wr__stars button').forEach(x => x.classList.toggle('is-on', +x.dataset.s <= n));
  }));
  $('.js-wr').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); $$('.wr__stars button').forEach(x => x.classList.remove('is-on')); closeModal(wr); toast('Thank you! Your review will appear once approved.'); });

  /* ---------- mobile menu ---------- */
  const mnav = $('#mnav');
  const closeMenu = () => { mnav.classList.remove('is-open'); mnav.setAttribute('aria-hidden', 'true'); };
  $('[data-open-menu]').addEventListener('click', () => { mnav.classList.add('is-open'); mnav.setAttribute('aria-hidden', 'false'); });
  $$('[data-close-menu]').forEach(b => b.addEventListener('click', closeMenu));
  mnav.addEventListener('click', e => { if (e.target === mnav) closeMenu(); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    closeCart(); closeMenu(); closeModal(nf); closeModal(wr);
  });
  $('.js-news').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); toast('Welcome! Your 10% code is on its way.'); });

  /* ---------- what's inside ---------- */
  const tabs = $$('.inside__tab');
  const cards = $$('.inside__card');
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.classList.toggle('is-on', x === t));
    cards.forEach(c => c.classList.toggle('is-on', c.dataset.in === t.dataset.in));
  }));

  /* ---------- how to toggle ---------- */
  const tog = $('.toggle');
  $$('.toggle button').forEach(b => b.addEventListener('click', () => {
    const m = b.dataset.mode;
    $$('.toggle button').forEach(x => x.classList.toggle('is-on', x === b));
    tog.classList.toggle('is-iced', m === 'iced');
    $$('.hsteps').forEach(s => s.classList.toggle('is-on', s.dataset.mode === m));
    $$('.howto__media img').forEach(i => i.classList.toggle('is-on', i.dataset.mode === m));
    $('.js-howbadge').textContent = m === 'iced' ? 'Pour over a full cup of ice' : 'Ready in 1 minute';
  }));

  /* ---------- reviews (as published on cacafe.com) ---------- */
  const R = [
    { n: 'Norm', d: '2026-02-05', v: false, t: 'Favorite Coffee Ever!', b: 'My Mom introduced me to coconut tea, and I absolutely loved it, I found this collagen coffee, and it has become my new favorite coffee. I wish they had not stopped selling the coconut hot cocoa, as that was out of this world delicious!' },
    { n: 'Ailicec Avlis', d: '2024-11-15', v: true, t: 'Coconut Collagen Coffee', b: 'As we age our natural collagen levels start to decline. Coconut and collagen boost my daily routine to support my collagen levels. It contribute to the maintenance and health of my skin, this special blend with coconut its highly pleasant to the taste.' },
    { n: 'Katie P Gidinet', d: '2024-09-18', v: true, t: 'Awesome Product', b: 'Enjoyed Product taste so good will order more soon. Thanks.' },
    { n: 'Connie L Stevenson', d: '2024-09-09', v: true, t: 'Been using for over 10 years and cannot imagine being without it !', b: 'I love this coffee. I add it to my brewed coffee and love how the collagen has helped my hair, skin and nails !! Thank you CAcafe!!' },
    { n: 'Alberto Morelos', d: '2024-04-16', v: true, t: 'perfect coffee', b: 'I use to get the regular coffee, but when I discovered they made it with collagen. "Perfection". Now that\'s all I order.' },
  ];
  const AV = ['#c9a77c', '#7f9466', '#b47c59', '#3b2a1e', '#5f7a3c'];
  const fmtDate = s => new Date(s + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const renderReviews = sort => {
    const list = R.map((r, i) => ({ ...r, i }));
    if (sort === 'recent') list.sort((a, b) => b.d.localeCompare(a.d));
    if (sort === 'oldest') list.sort((a, b) => a.d.localeCompare(b.d));
    if (sort === 'long') list.sort((a, b) => b.b.length - a.b.length);
    $('.js-rv-list').innerHTML = list.map((r, k) => `<article class="prr" style="animation-delay:${k * 60}ms">
      <div class="prr__who"><span class="prr__av" style="background:${AV[r.i]}">${r.n[0]}</span><b>${r.n}</b>${r.v ? `<small>${icon('i-check')} Verified buyer</small>` : ''}<time datetime="${r.d}">${fmtDate(r.d)}</time></div>
      <div>
        <div class="prr__head"><span class="stars">${stars5}</span></div>
        <h4>${r.t}</h4>
        <p>${r.b}</p>
        <div class="prr__foot"><button class="prr__help">Helpful?</button><span>Coconut Collagen Coffee</span></div>
      </div>
    </article>`).join('');
  };
  renderReviews('recent');
  $('.js-rv-sort').addEventListener('change', e => renderReviews(e.target.value));
  $('.js-rv-list').addEventListener('click', e => {
    const h = e.target.closest('.prr__help');
    if (!h || h.classList.contains('is-on')) return;
    h.classList.add('is-on'); h.textContent = 'Thanks for your feedback';
  });

  /* ---------- pairs well with ---------- */
  const pr = id => {
    const p = byId(id);
    return `<article class="pr" style="--tint:${p.tint}">
      <div class="pr__img">${p.badge ? `<span class="chip">${p.badge}</span>` : ''}<img src="${IMG}${p.img}" alt="${p.name}, ${p.sub}" loading="lazy" width="800" height="800"></div>
      <div class="pr__body"><span class="pr__tag">${p.tag}</span><h3>${p.name}</h3><small>${p.sub} · ${icon('i-star').replace('<svg>', '<svg style="width:12px;height:12px;color:var(--gold);vertical-align:-1px">')} ${Number.isInteger(p.rating) ? p.rating.toFixed(1) : p.rating} (${p.count})</small>
        <div class="pr__row"><b>${money(p.price)}</b><button class="btn btn--primary btn--sm" data-add-id="${p.id}">Add ${icon('i-plus')}</button></div></div>
    </article>`;
  };
  const wm = byId('wm-matcha');
  $('.js-pairs').innerHTML = ['coffee-og', 'wm-coffee', 'wm-matcha-og'].map(pr).join('') + `<article class="pr pr--duo">
      <div class="pr__img"><span class="chip chip--gold">Morning &amp; afternoon</span><div class="pr__duo"><img src="${IMG}p-collagen-coffee.webp" alt="" loading="lazy"><img src="${IMG}${wm.img}" alt="" loading="lazy"></div></div>
      <div class="pr__body"><span class="pr__tag">The glow duo</span><h3>Collagen Coffee + Weight Management Matcha</h3><small>Coffee by morning, matcha by afternoon</small>
        <div class="pr__row"><b>${money(24.99 + wm.price)}</b><button class="btn btn--sm" data-add-duo>Add both ${icon('i-plus')}</button></div></div>
    </article>`;

  /* ---------- reveal ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-in');
      io.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 70}ms`; io.observe(el); });
  $$('.prv__sum').forEach(el => io.observe(el));
})();
