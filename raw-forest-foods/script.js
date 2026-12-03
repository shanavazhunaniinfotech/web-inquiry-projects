/* RAW Forest Foods — homepage concept */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);
  const SUB = 0.20;           // subscribe & save
  const FREE = 75;            // free shipping threshold
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- catalogue (real products & prices from rawforestfoods.com) ---------- */
  const P = {
    'manna-powder':   {line:'Forest Manna', name:'RAW Pine Pollen™ Powder', img:'p-manna-powder', forms:['powder'], rate:4.80, n:54, badge:['#1 Best seller','gold'], benefit:'Whole, cracked-cell pollen for daily nourishment*', sizes:[['70 g',29.95],['280 g',79.95]], kw:'raw pine pollen powder forest manna'},
    'manna-capsules': {line:'Forest Manna', name:'RAW Pine Pollen™ Capsules', img:'p-manna-capsules', forms:['capsule'], rate:4.77, n:13, benefit:'The same RAW pollen, on the go', sizes:[['120 ct',29.95]], kw:'raw pine pollen capsules forest manna'},
    'manna-tincture': {line:'Forest Manna', name:'Pine Pollen Tincture', img:'p-manna-tincture', forms:['tincture'], rate:4.55, n:82, badge:['Most reviewed','forest'], benefit:'Dual-stage extraction, precise dosing*', sizes:[['2 fl oz',32.95],['4 fl oz',54.95]], kw:'pine pollen tincture forest manna royal'},
    'aurum-tincture': {line:'Forest Aurum', name:'Pine Pollen Nectar Tincture', img:'p-aurum-tincture', forms:['tincture'], rate:4.89, n:9, badge:['Premium','terra'], benefit:'Our most concentrated pollen nectar*', sizes:[['2 fl oz',44.95],['4 fl oz',75.95]], kw:'aurum nectar tincture pine pollen'},
    'extract-powder': {line:'Forest Prana', name:'Pine Pollen Extract Powder', img:'p-extract-powder', forms:['powder','formula'], rate:4.82, n:34, badge:['Top rated','forest'], benefit:'Ultra-pure 50:1 extract with piperine*', sizes:[['70 g',36.95]], kw:'pine pollen extract powder prana piperine'},
    'extract-capsules':{line:'Forest Prana', name:'Pine Pollen Extract Capsules', img:'p-extract-capsules', forms:['capsule','formula'], rate:5.00, n:8, benefit:'The golden mean — extract in a capsule*', sizes:[['120 ct',36.95]], kw:'pine pollen extract capsules prana'},
    'elixir-tincture':{line:'Forest Prana', name:'Pine Pollen & Nettle Root Elixir Tincture', img:'p-elixir-tincture', forms:['tincture','formula'], rate:4.96, n:27, badge:['Top rated','forest'], benefit:'Pine pollen + stinging nettle root master formula*', sizes:[['2 fl oz',32.95],['4 fl oz',54.95]], kw:'nettle root elixir tincture prana formula'},
    'elixir-powder':  {line:'Forest Prana', name:'Pine Pollen & Nettle Root Elixir Powder', img:'p-elixir-powder', forms:['powder','formula'], rate:4.75, n:8, benefit:'Elemental elixir with Chún Fěn extracts*', sizes:[['70 g',36.95]], kw:'nettle root elixir powder prana formula'},
    'elixir-capsules':{line:'Forest Prana', name:'Pine Pollen & Nettle Root Elixir Capsules', img:'p-elixir-capsules', forms:['capsule','formula'], rate:5.00, n:3, benefit:'The elixir, measured for you*', sizes:[['120 ct',36.95]], kw:'nettle root elixir capsules prana formula'},
  };
  const ORDER = ['manna-powder','manna-tincture','extract-powder','elixir-tincture','aurum-tincture','manna-capsules','extract-capsules','elixir-powder'];
  const full = id => `${P[id].line} ${P[id].name}`;
  const stars = r => '★★★★★'.slice(0, Math.round(r)) + '☆☆☆☆☆'.slice(0, 5 - Math.round(r));

  /* ---------- product grid ---------- */
  const grid = $('#pgrid');
  grid.innerHTML = ORDER.map(id => {
    const p = P[id];
    const sizes = p.sizes.length > 1
      ? `<div class="sizes" role="group" aria-label="Size">${p.sizes.map((s, i) => `<button type="button" aria-pressed="${i === 0}" data-size="${i}">${s[0]}</button>`).join('')}</div>` : '';
    return `<article class="pcard rv" data-id="${id}" data-forms="${p.forms.join(' ')}">
      <div class="pcard__media">${p.badge ? `<span class="pcard__badge pcard__badge--${p.badge[1]}">${p.badge[0]}</span>` : ''}
        <img src="img/${p.img}.webp" alt="${full(id)}" loading="lazy" width="800" height="800"></div>
      <p class="pcard__line">${p.line}</p>
      <h3 class="pcard__name">${id === 'manna-powder' ? `<a href="product/">${p.name}</a>` : p.name}</h3>
      <p class="pcard__benefit">${p.benefit}</p>
      <p class="pcard__rate"><span class="stars">${stars(p.rate)}</span> ${p.rate.toFixed(2)} <span>(${p.n})</span></p>
      <div class="pcard__opts">${sizes}
        <div class="plan" role="group" aria-label="Purchase option">
          <button type="button" aria-pressed="false" data-plan="sub">Subscribe <b>−20%</b></button>
          <button type="button" aria-pressed="true" data-plan="once">One-time</button>
        </div>
        <div class="pcard__buy"><p class="pcard__price"></p><button class="btn btn--primary pcard__add" data-card-add>Add to cart</button></div>
      </div></article>`;
  }).join('');

  const cardState = el => ({ size: +($('.sizes [aria-pressed=true]', el)?.dataset.size || 0), sub: $('[data-plan=sub]', el).getAttribute('aria-pressed') === 'true' });
  const paintCard = el => {
    const p = P[el.dataset.id], st = cardState(el), base = p.sizes[st.size][1];
    $('.pcard__price', el).innerHTML = st.sub ? `<s>${money(base)}</s>${money(base * (1 - SUB))}` : money(base);
  };
  $$('.pcard').forEach(paintCard);
  grid.addEventListener('click', e => {
    const card = e.target.closest('.pcard'); if (!card) return;
    const sz = e.target.closest('[data-size]'), pl = e.target.closest('[data-plan]'), add = e.target.closest('[data-card-add]');
    if (sz) { $$('[data-size]', card).forEach(b => b.setAttribute('aria-pressed', b === sz)); paintCard(card); }
    if (pl) { $$('[data-plan]', card).forEach(b => b.setAttribute('aria-pressed', b === pl)); paintCard(card); }
    if (add) { const st = cardState(card); addItem(card.dataset.id, st.size, st.sub); flashBtn(add); }
  });

  /* tabs */
  const tabs = $('#tabs'), ink = $('.tabs__ink', tabs);
  const moveInk = b => { ink.style.width = b.offsetWidth + 'px'; ink.style.transform = `translateX(${b.offsetLeft}px)`; };
  const setTab = f => {
    const b = $(`[data-tab="${f}"]`, tabs) || $('[data-tab=all]', tabs);
    $$('[role=tab]', tabs).forEach(t => t.setAttribute('aria-selected', t === b));
    moveInk(b);
    $$('.pcard').forEach(c => c.classList.toggle('is-hidden', b.dataset.tab !== 'all' && !c.dataset.forms.includes(b.dataset.tab)));
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  };
  tabs.addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) setTab(b.dataset.tab); });
  addEventListener('resize', () => moveInk($('[aria-selected=true]', tabs)));
  requestAnimationFrame(() => moveInk($('[aria-selected=true]', tabs)));
  document.addEventListener('click', e => { const a = e.target.closest('a[data-filter]'); if (a) setTab(a.dataset.filter); });

  /* ---------- cart ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('rff-cart') || '[]').filter(i => P[i.id] || i.bundle); } catch (_) {}
  const save = () => { try { localStorage.setItem('rff-cart', JSON.stringify(cart)); } catch (_) {} };
  const BUNDLES = { starter: { name: 'The Starter Ritual', meta: 'RAW Powder 70 g + Tincture 2 fl oz', img: 'p-manna-powder', base: 62.90, price: 53.47 } };
  const unit = i => i.bundle ? BUNDLES[i.bundle].price : P[i.id].sizes[i.size][1] * (i.sub ? 1 - SUB : 1);
  const listUnit = i => i.bundle ? BUNDLES[i.bundle].base : P[i.id].sizes[i.size][1];

  function addItem(id, size = 0, sub = false) {
    const f = cart.find(i => i.id === id && i.size === size && i.sub === sub && !i.bundle);
    f ? f.qty++ : cart.push({ id, size, sub, qty: 1 });
    afterAdd(full(id));
  }
  function addBundle(key) {
    const f = cart.find(i => i.bundle === key);
    f ? f.qty++ : cart.push({ bundle: key, qty: 1 });
    afterAdd(BUNDLES[key].name);
  }
  function afterAdd(name) {
    save(); render(); openCart();
    const n = $('#cartCount'); n.classList.remove('bump'); void n.offsetWidth; n.classList.add('bump');
    toast(`Added — ${name}`);
  }

  // complementary upsell logic: suggest the forms the customer doesn't have yet
  const UPS = [
    ['manna-tincture', 'Pairs with whole pollen — evening dose'],
    ['manna-powder', 'The foundation of every ritual'],
    ['extract-capsules', 'Extract strength, no measuring'],
    ['elixir-tincture', '4.96★ · pollen + nettle root'],
    ['aurum-tincture', 'Our most concentrated nectar'],
    ['manna-capsules', 'Travel-friendly RAW pollen'],
  ];
  function renderUpsells() {
    const inCart = new Set(cart.flatMap(i => i.bundle ? ['manna-powder', 'manna-tincture'] : [i.id]));
    const formsIn = new Set([...inCart].flatMap(id => P[id].forms));
    let list = UPS.filter(([id]) => !inCart.has(id));
    list.sort((a, b) => (P[a[0]].forms.some(f => formsIn.has(f)) ? 1 : 0) - (P[b[0]].forms.some(f => formsIn.has(f)) ? 1 : 0));
    const sub = cartSubtotal(), gap = FREE - sub;
    if (gap > 0 && sub > 0) list.sort((a, b) => Math.abs(P[a[0]].sizes[0][1] - gap) - Math.abs(P[b[0]].sizes[0][1] - gap));
    $('#upsellRail').innerHTML = list.slice(0, 4).map(([id, why]) => `
      <div class="up"><img src="img/${P[id].img}.webp" alt="" loading="lazy" width="200" height="200">
        <b>${full(id)}</b><span class="up__why">${gap > 0 && sub > 0 && P[id].sizes[0][1] >= gap ? 'Unlocks free shipping' : why}</span>
        <div class="up__row"><span>${money(P[id].sizes[0][1])}</span><button class="up__add" data-add="${id}" aria-label="Add ${full(id)}">+</button></div></div>`).join('');
  }
  const cartSubtotal = () => cart.reduce((s, i) => s + unit(i) * i.qty, 0);

  function render() {
    const count = cart.reduce((s, i) => s + i.qty, 0), sub = cartSubtotal();
    const saved = cart.reduce((s, i) => s + (listUnit(i) - unit(i)) * i.qty, 0);
    $('#cartCount').textContent = count;
    $('#cartHdCount').textContent = `${count} item${count === 1 ? '' : 's'}`;
    $('#cart').classList.toggle('is-empty', !count);
    $('#cartItems').innerHTML = cart.map((i, k) => {
      const b = i.bundle && BUNDLES[i.bundle], p = !b && P[i.id];
      return `<li class="ci" data-k="${k}">
        <div class="ci__img"><img src="img/${b ? b.img : p.img}.webp" alt="" width="80" height="80"></div>
        <div><p class="ci__name">${b ? b.name : full(i.id)}</p>
          <p class="ci__meta">${b ? b.meta : p.sizes[i.size][0]}</p>
          ${b ? '<span class="ci__sub is-on">Bundle · 15% off</span>' : `<button class="ci__sub ${i.sub ? 'is-on' : ''}" data-act="sub">${i.sub ? '↻ Subscribed · save 20%' : '+ Subscribe & save 20%'}</button>`}</div>
        <div class="ci__right"><p class="ci__price">${listUnit(i) !== unit(i) ? `<s>${money(listUnit(i) * i.qty)}</s>` : ''}${money(unit(i) * i.qty)}</p>
          <div class="qty"><button data-act="dec" aria-label="Decrease">−</button><span>${i.qty}</span><button data-act="inc" aria-label="Increase">+</button></div>
          <button class="ci__rm" data-act="rm">Remove</button></div></li>`;
    }).join('');
    $('#cartSub').textContent = money(sub);
    $('#saveRow').hidden = saved < 0.01;
    $('#cartSave').textContent = money(saved);
    const gap = FREE - sub, ship = $('#ship');
    ship.classList.toggle('is-free', gap <= 0);
    $('#shipMsg').innerHTML = gap <= 0 ? '🌲 You\'ve unlocked <b style="color:inherit">free shipping</b>' : `You're <b>${money(gap)}</b> away from free shipping`;
    $('#shipFill').style.width = Math.min(100, (sub / FREE) * 100) + '%';
    renderUpsells();
  }
  $('#cartItems').addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const i = cart[+b.closest('.ci').dataset.k];
    if (b.dataset.act === 'inc') i.qty++;
    if (b.dataset.act === 'dec') i.qty--;
    if (b.dataset.act === 'rm') i.qty = 0;
    if (b.dataset.act === 'sub') i.sub = !i.sub;
    cart = cart.filter(x => x.qty > 0); save(); render();
  });

  const cartEl = $('#cart'), scrim = $('#scrim');
  let lastFocus;
  function openCart() {
    lastFocus = document.activeElement;
    cartEl.classList.add('is-on'); scrim.classList.add('is-on'); cartEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; hideOffer();
    setTimeout(() => $('#cartClose').focus({ preventScroll: true }), 100);
  }
  function closeCart() {
    cartEl.classList.remove('is-on'); scrim.classList.remove('is-on'); cartEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; lastFocus?.focus?.({ preventScroll: true });
  }
  $('#cartBtn').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  scrim.addEventListener('click', closeCart);
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeCart(); closeSearch(); }
    if (e.key === 'Tab' && cartEl.classList.contains('is-on')) {
      const f = $$('button,a,input,textarea', cartEl).filter(x => x.offsetParent);
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
      else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
    }
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]'); if (a) { addItem(a.dataset.add); flashBtn(a); }
    const b = e.target.closest('[data-add-bundle]'); if (b) { addBundle(b.dataset.addBundle); flashBtn(b); }
  });
  $('#giftToggle').addEventListener('change', e => { $('#giftNote').hidden = !e.target.checked; });
  $('#checkoutBtn').addEventListener('click', () => toast('Demo — this would go to WooCommerce checkout'));

  function flashBtn(b) {
    if (!b.classList.contains('btn')) return;
    const t = b.innerHTML; b.classList.add('is-added'); b.textContent = 'Added ✓';
    setTimeout(() => { b.classList.remove('is-added'); b.innerHTML = t; }, 1400);
  }
  let tt;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2200); }
  render();

  /* ---------- finder quiz ---------- */
  const Q = [
    { h: 'What brings you to Pine Pollen?', o: [['nourish', 'Daily nourishment', 'Foundational nutrition, energy'], ['vital', 'Vitality & drive', 'Phyto- & proandrogenic support*'], ['tonic', 'Adaptogenic balance', 'Stress resilience, recovery*'], ['prostate', 'Men\'s & prostate health', 'Pollen with nettle root*']] },
    { h: 'Which form fits your day?', o: [['powder', 'Powder', 'Stir into water or smoothies'], ['capsule', 'Capsules', 'Grab-and-go, no taste'], ['tincture', 'Tincture', 'A few drops, fast-acting'], ['any', 'No preference', 'Recommend the best fit']] },
    { h: 'How familiar are you with Pine Pollen?', o: [['new', 'Brand new', 'Start gentle and foundational'], ['some', 'I\'ve tried it', 'Ready for something stronger'], ['pro', 'Experienced', 'Want the most concentrated'], ['prac', 'I\'m a practitioner', 'Formulas & precise dosing']] },
  ];
  const ans = [];
  const steps = $('#quizSteps');
  function pick() {
    const [goal, form, lvl] = ans;
    const byForm = { powder: { nourish: 'manna-powder', vital: 'extract-powder', tonic: 'extract-powder', prostate: 'elixir-powder' },
      capsule: { nourish: 'manna-capsules', vital: 'extract-capsules', tonic: 'extract-capsules', prostate: 'elixir-capsules' },
      tincture: { nourish: 'manna-tincture', vital: lvl === 'pro' ? 'aurum-tincture' : 'manna-tincture', tonic: 'elixir-tincture', prostate: 'elixir-tincture' } };
    let f = form === 'any' ? (lvl === 'new' ? 'powder' : goal === 'vital' ? 'tincture' : 'powder') : form;
    let main = byForm[f][goal];
    if (goal === 'nourish' && lvl !== 'new' && f === 'powder') main = 'extract-powder';
    if (lvl === 'pro' && f === 'tincture' && goal === 'nourish') main = 'aurum-tincture';
    const alt = f === 'tincture' ? (goal === 'prostate' ? 'elixir-powder' : 'manna-powder') : (goal === 'prostate' ? 'elixir-tincture' : 'manna-tincture');
    const why = {
      nourish: 'You want a foundation. Whole RAW Pine Pollen™ is functional nutrition — amino acids, vitamins and minerals in the form the forest makes it.*',
      vital: 'For vitality and drive, concentrated extracts and tinctures carry Pine Pollen\'s phyto- and proandrogenic constituents most directly.*',
      tonic: 'For adaptogenic balance we recommend the extract or elixir — the “golden mean” of daily tonic support.*',
      prostate: 'Our Forest Prana Elixir pairs Pine Pollen with Stinging Nettle Root, traditionally used for men\'s and prostate health.*',
    }[goal];
    return { main, alt: alt === main ? 'manna-capsules' : alt, why };
  }
  function drawQuiz(i) {
    $('#quizBar').style.width = (i / Q.length) * 100 + '%';
    if (i < Q.length) {
      const q = Q[i];
      steps.innerHTML = `<div class="q is-on"><p class="q__n">Question ${i + 1} of ${Q.length}</p><p class="q__h">${q.h}</p>
        <div class="q__opts">${q.o.map(o => `<button class="q__opt" data-v="${o[0]}"><b>${o[1]}</b><span>${o[2]}</span></button>`).join('')}</div>
        ${i ? '<button class="q__back" data-back>← Back</button>' : ''}</div>`;
    } else {
      const r = pick(), m = P[r.main], a = P[r.alt];
      steps.innerHTML = `<div class="q is-on"><p class="q__n">Your recommendation</p>
        <div class="res"><img class="res__img" src="img/${m.img}.webp" alt="" width="150" height="150">
        <div><p class="eyebrow" style="margin:0">${m.line} · <span class="stars">★</span> ${m.rate.toFixed(2)} (${m.n})</p><p class="res__name">${m.name}</p>
        <p class="res__why">${r.why}</p>
        <div class="res__btns"><button class="btn btn--primary" data-add="${r.main}">Add to cart · ${money(m.sizes[0][1])}</button>
        <button class="q__back" data-restart style="margin:0">Start over</button></div></div></div>
        <div class="res__alt"><div><img src="img/${a.img}.webp" alt="" width="48" height="48"><span>Also great: <b>${a.line} ${a.name}</b></span></div>
        <button class="btn btn--line btn--sm" data-add="${r.alt}">+ ${money(a.sizes[0][1])}</button></div></div>`;
    }
  }
  steps.addEventListener('click', e => {
    const o = e.target.closest('[data-v]');
    if (o) { ans[ans.length] = o.dataset.v; drawQuiz(ans.length); }
    if (e.target.closest('[data-back]')) { ans.pop(); drawQuiz(ans.length); }
    if (e.target.closest('[data-restart]')) { ans.length = 0; drawQuiz(0); }
  });
  drawQuiz(0);

  /* ---------- search ---------- */
  const search = $('#search'), sIn = $('#searchInput'), sRes = $('#searchRes');
  const openSearch = () => { search.classList.add('is-open'); $('#searchBtn').setAttribute('aria-expanded', 'true'); setTimeout(() => sIn.focus(), 50); runSearch(); };
  function closeSearch() { search.classList.remove('is-open'); $('#searchBtn').setAttribute('aria-expanded', 'false'); }
  $('#searchBtn').addEventListener('click', () => search.classList.contains('is-open') ? closeSearch() : openSearch());
  document.addEventListener('click', e => { if (!search.contains(e.target)) closeSearch(); });
  function runSearch() {
    const q = sIn.value.trim().toLowerCase();
    const ids = Object.keys(P).filter(id => !q || q.split(/\s+/).every(w => (P[id].kw + ' ' + full(id)).toLowerCase().includes(w)));
    sRes.innerHTML = ids.length ? ids.slice(0, 6).map(id => `<li><a href="#shop" data-search-add="${id}"><img src="img/${P[id].img}.webp" alt="" width="44" height="44"><span>${full(id)}<small>★ ${P[id].rate.toFixed(2)} · from ${money(P[id].sizes[0][1])}</small></span></a></li>`).join('')
      : `<li class="search__none">No matches for “${sIn.value.replace(/[<>&]/g, '')}”. Try “powder” or “tincture”.</li>`;
  }
  sIn.addEventListener('input', runSearch);
  $$('.search__hint [data-q]').forEach(b => b.addEventListener('click', () => { sIn.value = b.dataset.q; runSearch(); sIn.focus(); }));
  sRes.addEventListener('click', e => {
    const a = e.target.closest('[data-search-add]'); if (!a) return;
    closeSearch(); setTab('all');
    setTimeout(() => { const c = $(`.pcard[data-id="${a.dataset.searchAdd}"]`); c?.animate([{ boxShadow: '0 0 0 3px #d9a94a' }, { boxShadow: '0 0 0 0 transparent' }], { duration: 1600 }); }, 600);
  });

  /* ---------- header, mobile nav, mega (touch) ---------- */
  const hdr = $('#hdr');
  const burger = $('#burger'), mnav = $('#mnav');
  burger.addEventListener('click', () => { const on = mnav.classList.toggle('is-on'); burger.setAttribute('aria-expanded', on); });
  $$('a', mnav).forEach(a => a.addEventListener('click', () => { mnav.classList.remove('is-on'); burger.setAttribute('aria-expanded', false); }));
  $$('.has-mega').forEach(m => {
    const b = $('.nav__link', m);
    b.addEventListener('click', () => { const on = !m.classList.contains('is-open'); $$('.has-mega').forEach(x => { x.classList.remove('is-open'); $('.nav__link', x).setAttribute('aria-expanded', false); }); m.classList.toggle('is-open', on); b.setAttribute('aria-expanded', on); });
    $$('.mega a', m).forEach(a => a.addEventListener('click', () => { m.classList.remove('is-open'); b.blur(); a.blur(); }));
  });
  document.addEventListener('click', e => { if (!e.target.closest('.has-mega')) $$('.has-mega').forEach(x => x.classList.remove('is-open')); });

  /* announcement rotation */
  const ann = $$('#announceTrack p'); let ai = 0;
  if (!reduce) setInterval(() => { const cur = ann[ai]; cur.classList.remove('is-on'); cur.classList.add('is-out'); ai = (ai + 1) % ann.length; ann[ai].classList.remove('is-out'); ann[ai].classList.add('is-on'); setTimeout(() => cur.classList.remove('is-out'), 600); }, 4200);

  /* scroll-driven UI */
  const mbar = $('#mbar'), hero = $('.hero'), shop = $('#shop');
  const onScroll = () => {
    const y = scrollY;
    hdr.classList.toggle('is-stuck', y > 40);
    const heroEnd = hero.offsetTop + hero.offsetHeight;
    const shopTop = shop.getBoundingClientRect().top, shopBot = shop.getBoundingClientRect().bottom;
    const inShop = shopTop < innerHeight * .6 && shopBot > 0;
    mbar.classList.toggle('is-on', y > heroEnd - 200 && !inShop);
    const doc = document.documentElement;
    if (y / (doc.scrollHeight - innerHeight) > .6) maybeOffer();
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- reviews slider ---------- */
  const track = $('#revTrack'), revs = $$('.rev', track), dots = $('#revDots');
  let ri = 0;
  const perView = () => innerWidth <= 760 ? 1 : 2;
  const pages = () => Math.ceil(revs.length / perView());
  function drawDots() { dots.innerHTML = Array.from({ length: pages() }, (_, i) => `<button aria-label="Reviews page ${i + 1}" aria-current="${i === ri}"></button>`).join(''); }
  function goRev(i) {
    ri = (i + pages()) % pages();
    const w = revs[0].offsetWidth + 16;
    track.style.transform = `translateX(${-ri * perView() * w}px)`;
    $$('button', dots).forEach((d, k) => d.setAttribute('aria-current', k === ri));
  }
  drawDots();
  $('#revPrev').addEventListener('click', () => goRev(ri - 1));
  $('#revNext').addEventListener('click', () => goRev(ri + 1));
  dots.addEventListener('click', e => { const b = e.target.closest('button'); if (b) goRev([...dots.children].indexOf(b)); });
  addEventListener('resize', () => { drawDots(); goRev(Math.min(ri, pages() - 1)); });
  let sx = null;
  track.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
  track.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) goRev(ri + (dx < 0 ? 1 : -1)); sx = null; });
  let auto = !reduce && setInterval(() => goRev(ri + 1), 6500);
  $('#revSlider').addEventListener('pointerenter', () => { clearInterval(auto); auto = null; });

  /* herb rail */
  const rail = $('#rail');
  $$('[data-rail]').forEach(b => b.addEventListener('click', () => rail.scrollBy({ left: +b.dataset.rail * (rail.firstElementChild.offsetWidth + 16), behavior: 'smooth' })));

  /* ---------- signup + offer ---------- */
  $$('[data-signup]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault(); $('.trail__ok', f).hidden = false; $$('input,button', f).forEach(x => x.style.display = 'none');
    try { localStorage.setItem('rff-joined', '1'); } catch (_) {}
  }));
  const offer = $('#offer');
  let offerShown = false;
  try { offerShown = sessionStorage.getItem('rff-offer') === '1' || localStorage.getItem('rff-joined') === '1'; } catch (_) {}
  function maybeOffer() {
    if (offerShown || cartEl.classList.contains('is-on') || document.body.classList.contains('notes-on')) return;
    offerShown = true; offer.hidden = false; document.body.classList.add('offer-on');
    try { sessionStorage.setItem('rff-offer', '1'); } catch (_) {}
  }
  function hideOffer() { offer.hidden = true; document.body.classList.remove('offer-on'); }
  $('#offerX').addEventListener('click', hideOffer);
  setTimeout(maybeOffer, 40000);

  /* ---------- CRO notes ---------- */
  $$('[data-note]').forEach(sec => {
    const [n, title, body] = sec.dataset.note.split('|');
    const d = document.createElement('div'); d.className = 'cro-note';
    d.innerHTML = `<div class="cro-note__in"><span class="cro-note__n">${n}</span><b>${title}</b>${body}</div>`;
    const anchor = sec.classList.contains('hero') ? sec : ($('.wrap', sec) || sec);
    sec.classList.contains('hero') ? sec.prepend(d) : sec.insertBefore(d, anchor);
  });
  const nb = $('#notesBtn');
  const setNotes = on => { document.body.classList.toggle('notes-on', on); nb.setAttribute('aria-pressed', on); nb.lastChild.textContent = on ? ' Hide notes' : ' Why this layout'; if (on) hideOffer(); if (window.ScrollTrigger) ScrollTrigger.refresh(); };
  nb.addEventListener('click', () => setNotes(!document.body.classList.contains('notes-on')));
  if (/[?&]notes=1/.test(location.search)) setNotes(true);

  /* ---------- pollen particles (hero) ---------- */
  const cv = $('#pollen');
  if (cv && !reduce) {
    const ctx = cv.getContext('2d'); let W, H, parts = [], run = true, mx = 0;
    const size = () => { const r = devicePixelRatio > 1 ? 2 : 1; W = cv.offsetWidth; H = cv.offsetHeight; cv.width = W * r; cv.height = H * r; ctx.setTransform(r, 0, 0, r, 0, 0); };
    size(); addEventListener('resize', size);
    const N = innerWidth < 760 ? 40 : 90;
    for (let i = 0; i < N; i++) parts.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2.2 + .4, vx: Math.random() * .35 + .05, vy: -(Math.random() * .25 + .05), a: Math.random() * .6 + .2, p: Math.random() * 6.28 });
    hero.addEventListener('pointermove', e => { mx = (e.clientX / W - .5) * .6; });
    new IntersectionObserver(([e]) => { run = e.isIntersecting; if (run) loop(); }).observe(hero);
    function loop() {
      if (!run) return;
      ctx.clearRect(0, 0, W, H);
      for (const p of parts) {
        p.p += .02; p.x += p.vx + mx + Math.sin(p.p) * .2; p.y += p.vy + Math.cos(p.p) * .1;
        if (p.x > W + 5) p.x = -5; if (p.x < -5) p.x = W + 5; if (p.y < -5) p.y = H + 5;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3);
        g.addColorStop(0, `rgba(245,214,130,${p.a})`); g.addColorStop(1, 'rgba(245,214,130,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 3, 0, 6.28); ctx.fill();
      }
      requestAnimationFrame(loop);
    }
    loop();
  }

  /* ---------- counters + bars ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    if (e.target.matches('.rev-bars')) return e.target.classList.add('is-in');
    const end = +e.target.dataset.count; if (reduce) return;
    const t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 1600), v = Math.round(end * (1 - Math.pow(1 - k, 3))); e.target.textContent = v.toLocaleString('en-US'); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .4 });
  $$('[data-count], .rev-bars').forEach(el => io.observe(el));

  /* ---------- GSAP motion ---------- */
  if (window.gsap && !reduce) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.hero__anim', { y: 34, opacity: 0, duration: 1, ease: 'power3.out', stagger: .1, delay: .1 });
    gsap.to('.hero__bg img', { scale: 1, duration: 2.2, ease: 'power2.out' });
    gsap.to('.hero__bg img', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    const groups = ['.sec-head', '.need-card', '.bundle', '.finder__intro', '.quiz', '.form-card', '.rev-score', '.rev-slider', '.step', '.founder', '.subsave', '.herb', '.faq__l', '.faq__r', '.trail__in'];
    groups.forEach(sel => $$(sel).forEach(el => el.classList.add('rv')));
    ScrollTrigger.batch('.rv', { start: 'top 88%', once: true, onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: .9, ease: 'power3.out', stagger: .08, overwrite: true }) });
    gsap.from('.founder__img img', { scale: 1.15, ease: 'none', scrollTrigger: { trigger: '.founder', start: 'top bottom', end: 'bottom top', scrub: true } });
  } else {
    $$('.rv').forEach(el => el.classList.remove('rv'));
  }
})();
