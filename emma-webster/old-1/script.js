/* EMMÉ Skin — CRO homepage concept */
(() => {
  document.documentElement.classList.add('js');
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);
  const money0 = n => '$' + (Math.round(n * 100) % 100 ? n.toFixed(2) : n.toFixed(0));
  const FREE_SHIP = 79, FREE_GIFT = 120;

  /* ---------------- product data (placeholders) ---------------- */
  const P = {
    serum:    { name: 'Kakadu C Glow Serum', size: '30 ml', price: 64, cat: 'serum', img: '../img/serum.jpg', img2: '../img/jars.jpg', rate: 4.9, revs: 1204, badge: ['Bestseller', 'clay'], ben: 'Fades dark spots, boosts glow', concerns: ['dull', 'age'], tags: 'vitamin c brightening glow pigmentation' },
    cream:    { name: 'Barrier Cloud Moisturiser', size: '50 ml', price: 58, cat: 'moist', img: '../img/cream.jpg', img2: '../img/texture.jpg', rate: 4.8, revs: 812, badge: ['Cult favourite', 'euc'], ben: '72-hour hydration, calms redness', concerns: ['dry', 'sens', 'age'], tags: 'moisturiser ceramides sensitive dry' },
    cleanser: { name: 'Gentle Gel Cleanser', size: '150 ml', price: 36, cat: 'cleanse', img: '../img/cleanser.jpg', img2: '../img/hand.jpg', rate: 4.8, revs: 640, ben: 'Cleans without the tight feeling', concerns: ['breakout', 'sens', 'dry'], tags: 'cleanser face wash sensitive gentle' },
    spf:      { name: 'Daily Shield SPF 50+', size: '75 ml', price: 42, cat: 'spf', img: '../img/spf.jpg', img2: '../img/leaf.jpg', rate: 4.8, revs: 955, badge: ['Aussie summer', 'cream'], ben: 'Invisible, no white cast, no pilling', concerns: ['dull', 'age', 'sens', 'breakout', 'dry'], tags: 'spf sunscreen sun protection uv' },
    clarify:  { name: 'Clear Skin Niacinamide Serum', size: '30 ml', price: 52, cat: 'serum', img: '../img/stack.jpg', img2: '../img/leaf.jpg', rate: 4.7, revs: 522, ben: 'Smaller-looking pores, fewer breakouts', concerns: ['breakout', 'dull'], tags: 'niacinamide pores acne breakouts oily' },
    toner:    { name: 'Dew Drop Hydrating Toner', size: '120 ml', price: 38, cat: 'cleanse', img: '../img/toner.jpg', img2: '../img/jars.jpg', rate: 4.7, revs: 410, ben: 'Plumps with 3 types of hyaluronic acid', concerns: ['dry', 'dull'], tags: 'toner essence hyaluronic hydration' },
    oil:      { name: 'Bakuchiol Night Oil', size: '30 ml', price: 72, cat: 'serum', img: '../img/oil.jpg', img2: '../img/stack.jpg', rate: 4.7, revs: 388, badge: ['New', 'euc'], ben: 'Gentle retinol alternative for fine lines', concerns: ['age', 'dry'], tags: 'bakuchiol retinol alternative anti ageing night oil' },
    mask:     { name: 'Overnight Recovery Mask', size: '75 ml', price: 54, was: 62, cat: 'moist', img: '../img/texture.jpg', img2: '../img/hand.jpg', rate: 4.8, revs: 296, badge: ['Save $8', 'clay'], ben: 'Wake up to calm, bouncy skin', concerns: ['dry', 'sens', 'dull'], tags: 'mask overnight sleeping recovery sensitive' },
    guasha:   { name: 'Rose Quartz Gua Sha', size: 'Tool', price: 34, cat: 'tool', img: '../img/guasha.jpg', rate: 4.9, revs: 210, ben: 'Depuffs and boosts glow', concerns: [], tags: 'gua sha tool facial massage' },
    lip:      { name: 'Kakadu Lip Treatment', size: '15 ml', price: 19, cat: 'tool', img: '../img/lip.jpg', rate: 4.8, revs: 340, ben: 'Overnight lip repair', concerns: [], tags: 'lip balm treatment' },
    mini:     { name: 'Travel Discovery Kit', size: '4 minis', price: 29, cat: 'tool', img: '../img/ritual.jpg', rate: 4.9, revs: 618, ben: 'Try 4 bestsellers, 2 weeks', concerns: [], tags: 'mini travel kit trial discovery gift' }
  };
  P.serum60 = { ...P.serum, size: '60 ml', price: 98, hidden: true };
  const GRID = ['serum', 'cream', 'cleanser', 'spf', 'clarify', 'toner', 'oil', 'mask'];
  const SKINCARE = id => P[id] && P[id].cat !== 'tool';
  const PAIRS = { serum: ['spf', 'cream', 'guasha'], cream: ['serum', 'cleanser', 'mask'], cleanser: ['toner', 'cream', 'serum'], spf: ['serum', 'lip', 'cream'], clarify: ['cleanser', 'spf', 'toner'], toner: ['serum', 'cream'], oil: ['guasha', 'cream', 'mask'], mask: ['lip', 'oil'] };
  const stars = n => '<span class="stars" aria-hidden="true">' + Array.from({ length: 5 }, () => '<svg><use href="#i-star"/></svg>').join('') + '</span>';

  /* ---------------- product grid ---------------- */
  const grid = $('#productGrid');
  grid.innerHTML = GRID.map(id => {
    const p = P[id];
    return `<article class="pcard rv" data-id="${id}" data-cat="${p.cat}">
      <div class="pcard__media">
        <div class="pcard__badges">${p.badge ? `<span class="badge badge--${p.badge[1]}">${p.badge[0]}</span>` : ''}</div>
        <img src="${p.img}" alt="${p.name}" loading="lazy"><img src="${p.img2}" alt="" loading="lazy">
        <button class="pcard__quick" data-add="${id}"><svg><use href="#i-plus"/></svg>Quick add · ${money0(p.price)}</button>
      </div>
      <div class="pcard__body">
        <div class="pcard__rate">${stars(p.rate)}<span>${p.rate} (${p.revs.toLocaleString()})</span></div>
        <h3 class="pcard__name">${p.name}</h3>
        <p class="pcard__ben">${p.ben}</p>
        <div class="pcard__foot">
          <span class="pcard__price">${money0(p.price)}${p.was ? `<s>${money0(p.was)}</s>` : ''}</span>
          <span class="pcard__ap">or 4 × ${money(p.price / 4)}</span>
        </div>
        <button class="pcard__add-m" data-add="${id}"><svg><use href="#i-plus"/></svg>Add to bag</button>
      </div>
    </article>`;
  }).join('');

  const tabs = $$('.tab');
  const filterGrid = fn => $$('.pcard', grid).forEach(c => c.classList.toggle('is-hidden', !fn(c.dataset.id)));
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => { x.classList.toggle('is-on', x === t); x.setAttribute('aria-selected', x === t); });
    clearConcern(false);
    const f = t.dataset.filter;
    filterGrid(id => f === 'all' || P[id].cat === f);
  }));

  /* ---------------- shop by concern ---------------- */
  const cRes = $('#concernResult');
  grid.before(cRes);
  const CTXT = { dry: ['For dryness', 'Rich hydration and barrier repair, no greasy feel.'], dull: ['For dullness', 'Vitamin C + daily SPF to fade spots and bring back glow.'], age: ['For fine lines', 'Gentle renewal that\'s safe for sensitive skin.'], breakout: ['For breakouts', 'Clear pores without stripping or over-drying.'], sens: ['For sensitivity', 'Calming, fragrance-free and dermatologist tested.'] };
  const concerns = $$('.concern');
  function clearConcern(reset = true) {
    concerns.forEach(c => c.classList.remove('is-on'));
    $('.concerns__grid').classList.remove('has-pick');
    cRes.hidden = true;
    if (reset) { tabs.forEach(x => x.classList.toggle('is-on', x.dataset.filter === 'all')); filterGrid(() => true); }
  }
  concerns.forEach(c => c.addEventListener('click', () => {
    const k = c.dataset.concern;
    concerns.forEach(x => x.classList.toggle('is-on', x === c));
    $('.concerns__grid').classList.add('has-pick');
    tabs.forEach(x => x.classList.remove('is-on'));
    filterGrid(id => P[id].concerns.includes(k));
    $('[data-cr-title]', cRes).textContent = CTXT[k][0];
    $('[data-cr-text]', cRes).textContent = CTXT[k][1];
    cRes.hidden = false;
    scrollToEl($('#shop'));
  }));
  $('[data-cr-close]').addEventListener('click', () => clearConcern(true));

  /* ---------------- cart ---------------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('emme-cart') || '[]').filter(l => P[l.id]); } catch (e) { cart = []; }
  let gift = false;
  const save = () => { try { localStorage.setItem('emme-cart', JSON.stringify(cart)); } catch (e) {} };
  const cartEl = $('#cart');

  function totals() {
    const sub = cart.reduce((s, l) => s + P[l.id].price * l.qty, 0);
    const skin = cart.filter(l => SKINCARE(l.id));
    const distinct = skin.length;
    const rate = distinct >= 3 ? .15 : distinct >= 2 ? .10 : 0;
    const disc = skin.reduce((s, l) => s + P[l.id].price * l.qty, 0) * rate;
    return { sub, disc, rate, distinct, total: sub - disc };
  }

  function addToCart(id, qty = 1, opts = {}) {
    const l = cart.find(x => x.id === id);
    if (l) l.qty += qty; else cart.push({ id, qty });
    save(); render();
    if (!opts.silent) {
      const btn = $('.cart-btn'); btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump');
      $$(`[data-add="${id}"]`).forEach(b => {
        if (b.matches('.pcard__quick,.pcard__add-m')) {
          const html = b.innerHTML; b.classList.add('added'); b.innerHTML = '<svg><use href="#i-check"/></svg>Added';
          setTimeout(() => { b.classList.remove('added'); b.innerHTML = html; }, 1400);
        }
      });
      if (!opts.noOpen) openCart();
    }
  }

  function render() {
    const t = totals();
    const count = cart.reduce((s, l) => s + l.qty, 0);
    $$('[data-count]').forEach(e => { e.textContent = count; e.classList.toggle('has', count > 0); });
    $('[data-count-text]').textContent = `(${count})`;
    cartEl.classList.toggle('is-empty', !cart.length);
    $('[data-empty]').hidden = !!cart.length;

    // items
    const giftLine = t.total >= FREE_GIFT ? `<li class="citem citem--gift"><img src="../img/toner.jpg" alt=""><div class="citem__info"><p class="citem__name">Dew Drop Toner mini</p><p class="citem__meta">30 ml · unlocked over $120</p></div><div class="citem__right"><span class="citem__price">$0</span></div></li>` : '';
    $('[data-items]').innerHTML = cart.map(l => {
      const p = P[l.id]; const line = p.price * l.qty; const off = SKINCARE(l.id) && t.rate ? line * (1 - t.rate) : null;
      return `<li class="citem" data-line="${l.id}">
        <img src="${p.img}" alt="">
        <div class="citem__info"><p class="citem__name">${p.name}</p><p class="citem__meta">${p.size}${off ? ` · ${t.rate * 100}% routine saving` : ''}</p>
          <div class="qty"><button aria-label="Decrease quantity" data-q="-1"><svg><use href="#i-minus"/></svg></button><span>${l.qty}</span><button aria-label="Increase quantity" data-q="1"><svg><use href="#i-plus"/></svg></button></div></div>
        <div class="citem__right"><span class="citem__price">${off ? money(off) + `<s>${money(line)}</s>` : money(line)}</span><button class="citem__rm" data-rm>Remove</button></div>
      </li>`;
    }).join('') + giftLine;

    // bundle nudge
    const bm = $('[data-bundle-msg]');
    if (t.distinct === 1) { bm.hidden = false; bm.innerHTML = '<svg><use href="#i-gift"/></svg><span>Add <b>1 more product</b> to save 10% on your routine</span>'; }
    else if (t.distinct === 2) { bm.hidden = false; bm.innerHTML = '<svg><use href="#i-gift"/></svg><span>Routine saving applied (10%). Add <b>1 more</b> to save 15%</span>'; }
    else if (t.distinct >= 3) { bm.hidden = false; bm.innerHTML = '<svg><use href="#i-check"/></svg><span>Full routine unlocked: <b>15% off</b> your skincare</span>'; }
    else bm.hidden = true;

    // shipping bar
    const pct = Math.min(t.total / FREE_GIFT * 100, 100);
    $('[data-ship-fill]').style.width = pct + '%';
    $$('.ship__node').forEach(n => n.classList.toggle('is-on', t.total >= +n.dataset.node));
    const msg = $('[data-ship-msg]');
    if (t.total < FREE_SHIP) msg.innerHTML = `You're <b>${money(FREE_SHIP - t.total)}</b> away from free express shipping`;
    else if (t.total < FREE_GIFT) msg.innerHTML = `Free shipping unlocked! <b>${money(FREE_GIFT - t.total)}</b> more for a free toner mini`;
    else msg.innerHTML = `<b>You've unlocked free shipping + a free mini</b> 🎉`;

    $('[data-disc-row]').hidden = !t.disc;
    $('[data-disc]').textContent = '-' + money(t.disc);
    $('[data-shipping]').textContent = t.total >= FREE_SHIP ? 'FREE express' : 'Calculated at checkout';
    $('[data-subtotal]').textContent = money(t.total);
    $('[data-ap]').textContent = money(t.total / 4);

    // upsells
    const inCart = new Set(cart.map(l => l.id));
    let ups = [];
    cart.forEach(l => (PAIRS[l.id] || []).forEach(id => ups.push(id)));
    ups = ups.concat(['serum', 'spf', 'guasha', 'lip', 'mini', 'cream']);
    ups = [...new Set(ups)].filter(id => !inCart.has(id) && !(id === 'serum' && inCart.has('serum60'))).slice(0, 5);
    $('[data-ups-wrap]').hidden = !cart.length || !ups.length;
    $('[data-ups]').innerHTML = ups.map(id => upCard(id, cart.length && SKINCARE(id) && t.distinct < 3 ? (t.distinct === 1 ? 'Unlocks 10% off' : 'Unlocks 15% off') : P[id].ben)).join('');
  }
  const upCard = (id, note) => { const p = P[id]; return `<div class="upc"><img src="${p.img}" alt=""><div><b>${p.name}</b><small>${note || p.ben}</small><span>${money0(p.price)}</span></div><button aria-label="Add ${p.name}" data-add="${id}" data-noopen><svg><use href="#i-plus"/></svg></button></div>`; };

  cartEl.addEventListener('click', e => {
    const li = e.target.closest('[data-line]');
    const q = e.target.closest('[data-q]');
    if (li && q) { const l = cart.find(x => x.id === li.dataset.line); l.qty += +q.dataset.q; if (l.qty < 1) cart = cart.filter(x => x !== l); save(); render(); }
    if (li && e.target.closest('[data-rm]')) { cart = cart.filter(x => x.id !== li.dataset.line); save(); render(); }
  });
  $('[data-gift]').addEventListener('change', e => { gift = e.target.checked; $('[data-gift-note]').hidden = !gift; });
  $('[data-checkout]').addEventListener('click', () => toast('Concept only: this button goes to Shopify checkout'));
  $$('.exp').forEach(b => b.addEventListener('click', () => toast('Concept only: express checkout on the live store')));

  // global add handler
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add]');
    if (!b || b.hasAttribute('data-spot-add') || b.closest('[data-b-add]')) return;
    if (b.tagName === 'A') e.preventDefault();
    const inCartPanel = !!b.closest('.cart');
    addToCart(b.dataset.add, 1, { noOpen: inCartPanel || b.hasAttribute('data-noopen') && inCartPanel });
    if (b.closest('.search')) { closeAll(); openCart(); }
    if (inCartPanel) toast(`${P[b.dataset.add].name} added`);
  });

  /* ---------------- overlays ---------------- */
  let lastFocus = null;
  function openCart() { closeAll(true); lastFocus = document.activeElement; document.body.classList.add('cart-open', 'lock'); cartEl.setAttribute('aria-hidden', 'false'); setTimeout(() => $('.cart__head .icon-btn').focus({ preventScroll: true }), 50); }
  function openPanel(name) {
    if (name === 'cart') return openCart();
    closeAll(true); lastFocus = document.activeElement;
    document.body.classList.add(name + '-open', 'lock');
    $('#' + name).setAttribute('aria-hidden', 'false');
    if (name === 'search') setTimeout(() => $('[data-search]').focus(), 300);
  }
  function closeAll(keepFocus) {
    const was = document.body.className.match(/(cart|menu|search)-open/);
    document.body.classList.remove('cart-open', 'menu-open', 'search-open', 'lock');
    ['cart', 'menu', 'search'].forEach(n => $('#' + n).setAttribute('aria-hidden', 'true'));
    closePop();
    if (was && !keepFocus && lastFocus) lastFocus.focus({ preventScroll: true });
  }
  $$('[data-open]').forEach(b => b.addEventListener('click', () => openPanel(b.dataset.open)));
  document.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeAll(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });

  /* ---------------- search ---------------- */
  const sIn = $('[data-search]'), sRes = $('[data-search-res]');
  function doSearch(q) {
    q = q.trim().toLowerCase();
    if (!q) { sRes.innerHTML = ''; return; }
    const hits = Object.keys(P).filter(id => !P[id].hidden && (P[id].name + ' ' + P[id].tags + ' ' + P[id].ben).toLowerCase().includes(q));
    sRes.innerHTML = hits.length ? hits.map(id => upCard(id)).join('') : `<p class="search__none">No results for "${q.replace(/</g, '&lt;')}". Try <b>vitamin c</b> or take the skin quiz.</p>`;
  }
  sIn.addEventListener('input', () => doSearch(sIn.value));
  $$('[data-term]').forEach(b => b.addEventListener('click', () => { sIn.value = b.dataset.term; doSearch(b.dataset.term); }));

  /* ---------------- quiz ---------------- */
  const qc = $('#quizCard'); const ans = {};
  const steps = $$('.quiz__step', qc); const back = $('[data-q-back]', qc); let cur = 1;
  const go = n => { cur = n; steps.forEach(s => s.classList.toggle('is-on', +s.dataset.step === n)); $('.quiz__progress span', qc).style.width = Math.min(n, 3) / 3 * 100 + '%'; back.hidden = n === 1 || n === 4; };
  steps.forEach(s => $$('.quiz__opts button', s).forEach(b => b.addEventListener('click', () => {
    $$('.quiz__opts button', s).forEach(x => x.classList.toggle('is-on', x === b));
    ans[s.dataset.step] = b.dataset.val;
    setTimeout(() => { if (+s.dataset.step < 3) go(+s.dataset.step + 1); else showResult(); }, 260);
  })));
  back.addEventListener('click', () => go(cur - 1));
  let qList = [];
  function showResult() {
    const type = ans[1], goal = ans[2], n = +ans[3];
    const treat = { glow: 'serum', hydrate: 'toner', age: 'oil', clear: 'clarify' }[goal];
    const moist = 'cream';
    qList = n === 2 ? ['cleanser', treat] : n === 3 ? ['cleanser', treat, type === 'oily' ? 'spf' : moist] : ['cleanser', treat, moist, 'spf'];
    qList = [...new Set(qList)];
    const names = { glow: 'Glow', hydrate: 'Plump', age: 'Renew', clear: 'Clarify' }, types = { dry: 'dry', oily: 'oily', combo: 'combination', sens: 'sensitive' };
    $('[data-q-title]').textContent = `Your ${names[goal]} Routine for ${types[type]} skin`;
    const when = { cleanser: 'AM + PM', toner: 'AM + PM', serum: 'AM', clarify: 'AM + PM', oil: 'PM', cream: 'AM + PM', mask: 'PM, 2–3× a week', spf: 'AM, every day' };
    $('[data-q-list]').innerHTML = qList.map(id => `<li><img src="${P[id].img}" alt=""><div><small></small><em>${P[id].name}</em><span>${when[id]} · ${P[id].ben}</span></div><b>${money0(P[id].price)}</b></li>`).join('');
    const was = qList.reduce((s, id) => s + P[id].price, 0); const rate = qList.length >= 3 ? .15 : .10;
    $('[data-q-was]').textContent = money0(was); $('[data-q-now]').textContent = money(was * (1 - rate));
    $('[data-q-add]').textContent = `Add my routine · save ${rate * 100}%`;
    go(4);
  }
  $('[data-q-add]').addEventListener('click', () => { qList.forEach(id => { if (!cart.find(l => l.id === id)) addToCart(id, 1, { silent: true }); }); render(); openCart(); });
  $('[data-q-restart]').addEventListener('click', () => { $$('.quiz__opts button', qc).forEach(b => b.classList.remove('is-on')); go(1); });

  /* ---------------- spotlight size ---------------- */
  let spotSize = 64;
  $$('.size-pick button').forEach(b => b.addEventListener('click', () => {
    $$('.size-pick button').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-checked', x === b); });
    spotSize = +b.dataset.price;
    $('[data-spot-price]').textContent = '$' + spotSize; $('[data-spot-ap]').textContent = money(spotSize / 4);
  }));
  $('[data-spot-add]').addEventListener('click', () => addToCart(spotSize === 98 ? 'serum60' : 'serum'));

  /* ---------------- bundle builder ---------------- */
  const bl = $('#buildList'); const picked = new Set();
  bl.innerHTML = GRID.map(id => `<button class="bitem" data-b="${id}" aria-pressed="false"><img src="${P[id].img}" alt="" loading="lazy"><b>${P[id].name}</b><span>${money0(P[id].price)}</span></button>`).join('');
  function renderBuild() {
    const ids = [...picked]; const was = ids.reduce((s, id) => s + P[id].price, 0);
    const rate = ids.length >= 3 ? .15 : ids.length === 2 ? .10 : 0;
    $('#buildSlots').innerHTML = Array.from({ length: Math.max(3, ids.length) }, (_, i) => `<i>${ids[i] ? `<img src="${P[ids[i]].img}" alt="">` : ''}</i>`).join('');
    $('[data-b-was]').textContent = rate ? money0(was) : '';
    $('[data-b-now]').textContent = money(was * (1 - rate));
    $('[data-b-msg]').textContent = ids.length === 0 ? 'Add 2 products to unlock 10% off' : ids.length === 1 ? 'Add 1 more to unlock 10% off' : ids.length === 2 ? '10% off applied · add 1 more for 15%' : `15% off applied · you save ${money(was * .15)}`;
    $('[data-b-add]').disabled = ids.length < 2;
    $$('.tier').forEach(t => t.classList.toggle('is-on', ids.length >= +t.dataset.tier));
  }
  $$('.bitem', bl).forEach(b => b.addEventListener('click', () => {
    const id = b.dataset.b; picked.has(id) ? picked.delete(id) : picked.add(id);
    b.classList.toggle('is-on', picked.has(id)); b.setAttribute('aria-pressed', picked.has(id)); renderBuild();
  }));
  $('[data-b-add]').addEventListener('click', () => { picked.forEach(id => { if (!cart.find(l => l.id === id)) addToCart(id, 1, { silent: true }); }); render(); openCart(); });
  renderBuild();

  /* ---------------- reviews ---------------- */
  const R = [
    { n: 'Sophie M.', loc: 'Bondi, NSW', a: '../img/a1.jpg', s: 'dry', t: 'My skin finally doesn\'t feel tight', b: 'I\'ve tried everything for my dry skin. Two weeks with the Barrier Cloud and my makeup sits properly again. The texture is gorgeous.', p: 'cream' },
    { n: 'Priya K.', loc: 'Melbourne, VIC', a: '../img/a2.jpg', s: 'oily', t: 'Pores look half the size', b: 'Niacinamide serum + gel cleanser is my combo now. Fewer breakouts and no more shine by 2pm. Not sticky at all.', p: 'clarify' },
    { n: 'Jacqui L.', loc: 'Noosa, QLD', a: '../img/a3.jpg', s: 'mature', t: 'People keep asking what I\'m doing', b: 'At 52 I didn\'t expect much. The night oil has softened my lines and the vitamin C gives me a glow I haven\'t had in years.', p: 'oil' },
    { n: 'Amara O.', loc: 'Perth, WA', a: '../img/a4.jpg', s: 'sens', t: 'No sting. Not even once.', b: 'Vitamin C always burned my skin. This one doesn\'t, and my dark marks are fading. Customer service was lovely too.', p: 'serum' },
    { n: 'Hannah R.', loc: 'Adelaide, SA', a: '../img/a5.jpg', s: 'dry', t: 'Best SPF I\'ve ever used', b: 'No white cast, no pilling under makeup, and it doesn\'t sting my eyes at the beach. Already on my third tube.', p: 'spf' },
    { n: 'Mia T.', loc: 'Hobart, TAS', a: '../img/a6.jpg', s: 'sens', t: 'Calmed my redness in a week', b: 'I have rosacea and I\'m careful with everything. The cleanser and moisturiser are so gentle. Did the quiz and it nailed my routine.', p: 'cleanser' },
    { n: 'Chloe B.', loc: 'Brisbane, QLD', a: '../img/a1.jpg', s: 'oily', t: 'Glow without the grease', b: 'The toner is so light and my skin looks dewy, not oily. Love that it\'s Aussie made with native ingredients.', p: 'toner' },
    { n: 'Lauren P.', loc: 'Canberra, ACT', a: '../img/a3.jpg', s: 'mature', t: 'Worth every cent', b: 'Bought the 3-step set. The 15% off made it easy to try everything and I\'m not going back.', p: 'mask' }
  ];
  const rg = $('#revGrid');
  const tag = { dry: 'Dry skin', oily: 'Oily / combo', sens: 'Sensitive', mature: 'Mature skin' };
  const renderRev = f => { rg.innerHTML = R.filter(r => f === 'all' || r.s === f).map(r => `<article class="rev">
    <div class="rev__who"><img src="${r.a}" alt="" loading="lazy"><div><b>${r.n}</b><span><span class="rev__v"><svg><use href="#i-check"/></svg>Verified</span> · ${r.loc} · ${tag[r.s]}</span></div></div>
    ${stars(5)}<h3>${r.t}</h3><p>${r.b}</p>
    <div class="rev__prod"><img src="${P[r.p].img}" alt=""><span>${P[r.p].name}</span><button data-add="${r.p}">Add · ${money0(P[r.p].price)}</button></div></article>`).join(''); };
  renderRev('all');
  $$('.chip').forEach(c => c.addEventListener('click', () => { $$('.chip').forEach(x => x.classList.toggle('is-on', x === c)); renderRev(c.dataset.rf); }));

  /* ---------------- signup ---------------- */
  $$('[data-signup]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    $$('input,button', f).forEach(x => x.hidden = true); $('.signup__ok', f).hidden = false;
    try { sessionStorage.setItem('emme-pop', '1'); } catch (er) {}
  }));

  /* ---------------- popup ---------------- */
  const pop = $('#pop'); let popShown = false;
  try { popShown = !!sessionStorage.getItem('emme-pop'); } catch (e) {}
  function openPop() {
    if (popShown || document.body.classList.contains('cart-open') || document.body.classList.contains('cro-on')) return;
    popShown = true; try { sessionStorage.setItem('emme-pop', '1'); } catch (e) {}
    pop.classList.add('is-open'); pop.setAttribute('aria-hidden', 'false');
  }
  function closePop() { pop.classList.remove('is-open'); pop.setAttribute('aria-hidden', 'true'); }
  pop.addEventListener('click', e => { if (e.target === pop) closePop(); });
  setTimeout(openPop, 40000);
  document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY < 8 && window.innerWidth > 980 && performance.now() > 12000) openPop(); });

  /* ---------------- toast ---------------- */
  let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2600); }

  /* ---------------- announcement rotate ---------------- */
  const ann = $$('.announce__track p'); let ai = 0;
  setInterval(() => { const a = ann[ai]; a.classList.remove('is-on'); a.classList.add('is-out'); setTimeout(() => a.classList.remove('is-out'), 700); ai = (ai + 1) % ann.length; ann[ai].classList.add('is-on'); }, 4200);

  /* ---------------- CRO notes ---------------- */
  $$('[data-cro]').forEach((s, i) => {
    const n = document.createElement('div'); n.className = 'cro-note';
    n.innerHTML = `<b><svg><use href="#i-bulb"/></svg>${String(i + 1).padStart(2, '0')} · Why this is here</b>${s.dataset.cro}`;
    s.prepend(n);
  });
  const ct = $('#croToggle');
  ct.addEventListener('click', () => { const on = document.body.classList.toggle('cro-on'); ct.setAttribute('aria-pressed', on); ct.querySelector('span').textContent = on ? 'Hide CRO notes' : 'Why this layout?'; });

  /* ---------------- header + mobile bar ---------------- */
  const hdr = $('#hdr'), mbar = $('#mbar'); let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY;
    hdr.classList.toggle('is-scrolled', y > 10);
    hdr.classList.toggle('is-hidden', y > 500 && y > lastY && !document.body.classList.contains('lock'));
    lastY = y;
    const heroB = $('.hero').getBoundingClientRect().bottom; const ftrT = $('.cta').getBoundingClientRect().top;
    mbar.classList.toggle('is-on', heroB < 0 && ftrT > window.innerHeight);
  };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------------- reveals + counters ---------------- */
  $$('.sec__head, .concern, .ingr__card, .tl, .story__media, .story__copy, .guarantee, .faq__list, .quiz__intro, .quiz__card, .spot__media, .spot__copy, .ritual__copy, .ritual__builder, .rev__top, .ugc__tile, .never, .cta__in').forEach(el => el.classList.add('rv'));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target; const sib = el.parentElement ? [...el.parentElement.children].filter(c => c.classList.contains('rv')) : [];
    el.style.transitionDelay = Math.min(sib.indexOf(el), 6) * 70 + 'ms';
    el.classList.add('in'); io.unobserve(el);
  }), { rootMargin: '0px 0px -8% 0px' });
  const watch = () => $$('.rv:not(.in)').forEach(el => io.observe(el));
  watch();
  new MutationObserver(watch).observe(grid, { childList: true });

  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, to = +el.dataset.countTo, t0 = performance.now(), d = 1600;
    const step = t => { const k = Math.min((t - t0) / d, 1), v = Math.round(to * (1 - Math.pow(1 - k, 3))); el.textContent = v.toLocaleString(); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .6 });
  $$('[data-count-to]').forEach(el => cio.observe(el));
  const tlio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.style.setProperty('--tl', '100%'); tlio.unobserve(e.target); } }), { threshold: .5 });
  tlio.observe($('.timeline'));

  /* ---------------- smooth scroll + GSAP polish ---------------- */
  let lenis = null;
  function scrollToEl(el) { if (lenis) lenis.scrollTo(el, { offset: -70 }); else el.scrollIntoView({ behavior: 'smooth' }); }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a || a.hasAttribute('data-add')) return;
    const id = a.getAttribute('href'); const t = id === '#top' ? document.body : $(id); if (!t) return;
    e.preventDefault(); if (a.closest('.menu, .cart')) closeAll(true);
    if (lenis) lenis.scrollTo(id === '#top' ? 0 : t, { offset: -70 }); else t.scrollIntoView({ behavior: 'smooth' });
  });

  render();

  window.addEventListener('load', () => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce && window.Lenis) {
      lenis = new Lenis({ lerp: .11, smoothWheel: true });
      document.documentElement.classList.add('lenis');
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
      const stopper = new MutationObserver(() => document.body.classList.contains('lock') || pop.classList.contains('is-open') ? lenis.stop() : lenis.start());
      stopper.observe(document.body, { attributes: true, attributeFilter: ['class'] });
      stopper.observe(pop, { attributes: true, attributeFilter: ['class'] });
    }
    if (reduce || !window.gsap) return;
    gsap.registerPlugin(ScrollTrigger);
    if (lenis) lenis.on('scroll', ScrollTrigger.update);
    gsap.from('.hero__h .line > span', { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: .09 });
    gsap.from('.rating-line, .hero__p, .hero__ctas, .hero__ticks', { y: 20, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, delay: .35 });
    gsap.from('.hero__img', { clipPath: 'inset(12% 8% 12% 8% round 28px)', duration: 1.6, ease: 'expo.out' });
    gsap.from('.hero__img img', { scale: 1.25, duration: 2, ease: 'expo.out' });
    gsap.from('.hero__chip, .hero__stat', { y: 30, opacity: 0, duration: 1, ease: 'expo.out', delay: .7, stagger: .12 });
    gsap.to('.hero__img img', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.spot__img img', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.spot', start: 'top bottom', end: 'bottom top', scrub: true } });
    // magnetic CTA
    $$('.magnetic').forEach(b => {
      b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .4 }); });
      b.addEventListener('mouseleave', () => gsap.to(b, { x: 0, y: 0, duration: .6, ease: 'elastic.out(1,.4)' }));
    });
  });
})();
