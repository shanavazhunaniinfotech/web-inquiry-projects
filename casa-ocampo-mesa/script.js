/* Casa Ocampo – Mesa · homepage concept v3 "Noche" interactions */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const img = (id, w = 700) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;
  const money = n => '$' + n.toFixed(2);
  const FREE_AT = 75;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const hasGsap = !!(window.gsap && window.ScrollTrigger) && !reduce;
  if (hasGsap) { gsap.registerPlugin(ScrollTrigger); document.documentElement.classList.add('js'); }

  /* ---------- Dates: bake days Wed–Sun, 48h lead time ---------- */
  const BAKE_DAYS = [0, 3, 4, 5, 6];
  const DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function availableDays(n = 6) {
    const out = [], d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + (new Date().getHours() >= 18 ? 3 : 2));
    while (out.length < n) {
      if (BAKE_DAYS.includes(d.getDay())) out.push(new Date(d));
      d.setDate(d.getDate() + 1);
    }
    return out;
  }
  const seedLeft = d => 4 + ((d.getDate() * 7 + d.getMonth() * 3) % 17);
  const days = availableDays();
  const first = days[0];
  const cutoff = new Date(first); cutoff.setDate(cutoff.getDate() - 2);
  const firstLabel = `${DAY[first.getDay()]}, ${MON[first.getMonth()]} ${first.getDate()}`;
  $('#heroBatch').textContent = firstLabel;
  $('#heroLeft').textContent = Math.min(9, seedLeft(first));
  $('#mbarDay').textContent = firstLabel;
  $('#cutoffText').textContent = `${DAY[cutoff.getDay()]} 6 pm`;
  $('#cutoffDay').textContent = DAY[first.getDay()];
  $('#year').textContent = new Date().getFullYear();

  /* ---------- Data ---------- */
  const PRODUCTS = [
    { id: 'concha', name: 'Concha Clásica', desc: 'Our signature: a soft brioche bun under a crackly vanilla shell, scored by hand.', img: '1608198093002-ad4e005484ec', price: [4.5, 24, 44], badge: 'Bestseller', rating: '4.9 (128)', allergens: ['Wheat', 'Egg', 'Milk'], left: 9 },
    { id: 'concha-choc', name: 'Concha de Chocolate', desc: 'Mexican cacao shell with a hint of cinnamon over a tender, buttery crumb.', img: '1509440159596-0249088772ff', price: [4.5, 24, 44], rating: '4.9 (96)', allergens: ['Wheat', 'Egg', 'Milk'] },
    { id: 'concha-canela', name: 'Concha de Canela', desc: 'Ceylon cinnamon and piloncillo sugar shell. Mamá\'s Sunday favorite.', img: '1534432182912-63863115e106', price: [4.75, 25, 46], badge: 'Family recipe', rating: '5.0 (61)', allergens: ['Wheat', 'Egg', 'Milk'] },
    { id: 'cuernos', name: 'Cuernos', desc: 'Our flaky Mexican croissant, glazed with a whisper of sugar.', img: '1530610476181-d83430b64dcd', price: [4.25, 23, 42], rating: '4.8 (74)', allergens: ['Wheat', 'Egg', 'Milk'] },
    { id: 'marranitos', name: 'Marranitos', desc: 'Soft piloncillo and molasses gingerbread "little pigs". Less sweet, very cozy.', img: '1586444248902-2f64eddc13df', price: [3.75, 20, 37], rating: '4.9 (52)', allergens: ['Wheat', 'Egg'], left: 6 },
    { id: 'orejas', name: 'Orejas', desc: 'Caramelized puff pastry "ears": crisp, buttery and perfect with café.', img: '1555507036-ab1f4038808a', price: [3.5, 19, 35], rating: '4.8 (40)', allergens: ['Wheat', 'Milk'] },
    { id: 'polvorones', name: 'Polvorones Tin', desc: 'Pecan wedding cookies that melt on the tongue. A dozen in a keepsake tin.', img: '1483695028939-5bb13f8648b0', price: [18, 18, 34], badge: 'Great gift', rating: '5.0 (38)', allergens: ['Wheat', 'Milk', 'Nuts'] }
  ];
  const PACKS = ['Single', 'Half dozen', 'Dozen'];
  const BOX_ITEMS = [
    { id: 'concha', name: 'Concha vainilla', note: 'Bestseller', img: '1608198093002-ad4e005484ec' },
    { id: 'concha-choc', name: 'Concha chocolate', note: 'Mexican cacao', img: '1509440159596-0249088772ff' },
    { id: 'concha-canela', name: 'Concha canela', note: 'Family recipe', img: '1534432182912-63863115e106' },
    { id: 'cuernos', name: 'Cuerno', note: 'Flaky & buttery', img: '1530610476181-d83430b64dcd' },
    { id: 'marranitos', name: 'Marranito', note: 'Piloncillo ginger', img: '1586444248902-2f64eddc13df' },
    { id: 'orejas', name: 'Oreja', note: 'Caramelized puff', img: '1555507036-ab1f4038808a' }
  ];
  const EXTRAS = {
    rosca: { name: 'Rosca de Reyes', variant: 'Serves 10–12 · Jan 4–6', price: 58, img: '1586444248902-2f64eddc13df' },
    exp1: { name: 'The Concha Workshop', variant: 'Sat, Jan 9 · 1 seat', price: 95, img: '1556910103-1c02745aae4d', ticket: true },
    exp2: { name: 'Sunday Supper at Casa Ocampo', variant: 'Sun, Jan 17 · 1 seat', price: 145, img: '1424847651672-bf20a4b0982b', ticket: true }
  };
  const UPSELLS = [
    { id: 'chocolate', name: 'Chocolate de Mesa', sub: 'Stone-ground drinking chocolate', price: 14, img: '1542990253-0d0f5be5f0ed' },
    { id: 'cafe', name: 'Café de Olla Blend', sub: 'Cinnamon & piloncillo, 12 oz', price: 16, img: '1511920170033-f8396924c348' },
    { id: 'polvorones', name: 'Polvorones Tin', sub: 'A dozen wedding cookies', price: 18, img: '1483695028939-5bb13f8648b0' },
    { id: 'wrap', name: 'Linen Gift Wrap', sub: 'Hand-tied with ribbon', price: 6, img: '1513201099705-a9746e1e201f' }
  ];
  const MENUS = [
    { title: 'Pan Dulce Dessert Table', from: 'From $18 / guest · 25+ guests', img: '1555244162-803834f70033', items: ['Mini conchas in three flavors', 'Polvorones, orejas & marranitos', 'Tres leches cups & churro bites', 'Café de olla & hot chocolate bar', 'Styled display, linens & signage'] },
    { title: 'Mexican Brunch', from: 'From $32 / guest · 20+ guests', img: '1504754524776-8f4f37790ca0', items: ['Chilaquiles verdes or rojos', 'Huevos a la mexicana & frijoles', 'Seasonal fruit with chile-lime', 'Pan dulce basket & fresh juices', 'Mimosa & agua fresca bar'] },
    { title: 'Private Family Supper', from: 'From $95 / guest · 8–40 guests', img: '1414235077428-338989a2e8c0', items: ['Five courses, served family-style', 'Mole, pozole & tamales', 'Mezcal or wine pairings', 'The chef tells each dish\'s story', 'Pan dulce & café to finish'] }
  ];
  const pad = n => String(n).padStart(2, '0');

  /* ---------- Bakery menu (sticky image + buyable rows) ---------- */
  const list = $('#menuList'), frame = $('#menuFrame');
  frame.innerHTML = PRODUCTS.map((p, i) => `<img src="${img(p.img, 1100)}" alt=""${i === 0 ? ' class="is-on"' : ' loading="lazy"'}>`).join('');
  $('#menuTot').textContent = pad(PRODUCTS.length);
  list.innerHTML = PRODUCTS.map((p, n) => {
    const isTin = p.id === 'polvorones';
    const startI = isTin ? 0 : 1;
    const packBtns = isTin
      ? `<button class="pack is-on" data-i="0"><span class="l">Tin of 12</span><span class="s">1 tin</span></button><button class="pack" data-i="2"><span class="l">2 tins · save $2</span><span class="s">2 tins</span></button>`
      : PACKS.map((l, i) => `<button class="pack${i === startI ? ' is-on' : ''}" data-i="${i}"><span class="l">${l}</span><span class="s">${['1 pc', '6 pcs', '12 pcs'][i]}</span></button>`).join('');
    return `<li class="mrow${n === 0 ? ' is-on' : ''}" data-id="${p.id}" data-n="${n}" data-i="${startI}">
      <div class="mrow__img"><img src="${img(p.img, 700)}" alt="${p.name}" loading="lazy"></div>
      <div class="mrow__body">
        <div class="mrow__top"><div><span class="mrow__n">${pad(n + 1)} ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}</span><h3>${p.name}</h3></div><span class="mrow__price">${money(p.price[startI])}</span></div>
        <p class="mrow__desc">${p.desc}</p>
        <div class="mrow__meta"><span class="rate"><svg><use href="#i-star"/></svg>${p.rating}</span>${p.allergens.map(a => `<span class="alg">${a}</span>`).join('')}${p.left ? `<span class="stock">Only ${p.left} left for ${DAY[first.getDay()]}</span>` : ''}</div>
        <div class="mrow__buy"><div class="packs">${packBtns}</div><button class="btn btn--gold" data-add-product><span>Add to order</span><svg><use href="#i-arrow"/></svg></button></div>
      </div>
    </li>`;
  }).join('');
  list.addEventListener('click', e => {
    const row = e.target.closest('.mrow'); if (!row) return;
    const p = PRODUCTS.find(x => x.id === row.dataset.id);
    const pack = e.target.closest('.pack');
    if (pack) {
      $$('.pack', row).forEach(b => b.classList.toggle('is-on', b === pack));
      row.dataset.i = pack.dataset.i;
      $('.mrow__price', row).textContent = money(p.price[+pack.dataset.i]);
      return;
    }
    if (e.target.closest('[data-add-product]')) {
      const i = +row.dataset.i;
      const label = p.id === 'polvorones' ? (i === 2 ? '2 tins' : 'Tin of 12') : PACKS[i];
      addToCart({ key: `${p.id}-${i}`, name: p.name, variant: label, price: p.price[i], img: p.img });
    }
  });
  let activeRow = 0;
  const frameImgs = $$('img', frame), rows = $$('.mrow', list);
  function setRow(n) {
    if (n === activeRow) return;
    frameImgs.forEach((im, i) => { im.classList.toggle('was', i === activeRow); im.classList.toggle('is-on', i === n); });
    rows.forEach((r, i) => r.classList.toggle('is-on', i === n));
    $('#menuIdx').textContent = pad(n + 1);
    activeRow = n;
  }
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) setRow(+en.target.dataset.n); }), { rootMargin: '-48% 0px -48% 0px' });
    rows.forEach(r => io.observe(r));
  }

  /* ---------- Box builder ---------- */
  let boxSize = 6;
  const boxQty = Object.fromEntries(BOX_ITEMS.map(b => [b.id, 0]));
  const boxOrder = [];
  const flv = $('#flavors');
  flv.innerHTML = BOX_ITEMS.map(b => `<div class="flv" data-id="${b.id}"><img src="${img(b.img, 160)}" alt="" loading="lazy"><p class="flv__n">${b.name}<small>${b.note}</small></p><div class="qty"><button data-d="-1" aria-label="Remove one ${b.name}">−</button><span>0</span><button data-d="1" aria-label="Add one ${b.name}">+</button></div></div>`).join('');
  const boxTotal = () => boxOrder.length;
  const boxPrice = () => (boxSize === 6 ? 26 : 48);
  let lastSlotCount = 0;
  function renderBox() {
    const t = boxTotal();
    $$('.flv', flv).forEach(el => {
      const q = boxQty[el.dataset.id];
      $('.qty span', el).textContent = q;
      el.classList.toggle('has', q > 0);
      $('[data-d="-1"]', el).disabled = q === 0;
      $('[data-d="1"]', el).disabled = t >= boxSize;
    });
    const viz = $('#boxViz');
    viz.dataset.size = boxSize;
    const slots = $('#boxSlots');
    if (slots.children.length !== boxSize) slots.innerHTML = Array.from({ length: boxSize }, (_, i) => `<div class="slot">${i + 1}</div>`).join('');
    [...slots.children].forEach((s, i) => {
      const id = boxOrder[i];
      if ((id || '') === (s.dataset.id || '')) return;
      s.dataset.id = id || '';
      const b = BOX_ITEMS.find(x => x.id === id);
      s.innerHTML = b ? `<img src="${img(b.img, 200)}" alt="${b.name}">` : `${i + 1}`;
    });
    viz.classList.toggle('is-full', t === boxSize);
    $('#boxBar').style.width = (t / boxSize * 100) + '%';
    const left = boxSize - t;
    $('#boxMsg').innerHTML = left === 0 ? '<strong>Your box is complete.</strong> Ready for the oven!' : t === 0 ? `Add ${boxSize} pieces to complete your box` : `<strong>${left} more</strong> to complete your box of ${boxSize}`;
    $('#boxAdd').disabled = left !== 0;
    $('#boxPrice').textContent = '$' + boxPrice();
    if (t === boxSize && lastSlotCount !== t && hasGsap) gsap.fromTo(viz, { rotate: -1.5 }, { rotate: 0, duration: .9, ease: 'elastic.out(1,.4)' });
    lastSlotCount = t;
  }
  flv.addEventListener('click', e => {
    const b = e.target.closest('[data-d]'); if (!b) return;
    const id = b.closest('.flv').dataset.id;
    if (+b.dataset.d > 0) { if (boxTotal() >= boxSize) return; boxQty[id]++; boxOrder.push(id); }
    else if (boxQty[id] > 0) { boxQty[id]--; boxOrder.splice(boxOrder.lastIndexOf(id), 1); }
    renderBox();
  });
  $('#boxSize').addEventListener('click', e => {
    const s = e.target.closest('button'); if (!s) return;
    $$('#boxSize button').forEach(x => { x.classList.toggle('is-on', x === s); x.setAttribute('aria-checked', x === s); });
    boxSize = +s.dataset.size;
    while (boxOrder.length > boxSize) boxQty[boxOrder.pop()]--;
    renderBox();
  });
  const clearBox = () => { boxOrder.length = 0; Object.keys(boxQty).forEach(k => boxQty[k] = 0); renderBox(); };
  $('#boxAdd').addEventListener('click', () => {
    const mix = BOX_ITEMS.filter(b => boxQty[b.id]).map(b => `${boxQty[b.id]} ${b.name.split(' ').pop()}`).join(', ');
    addToCart({ key: 'box-' + Date.now(), name: `La Caja de la Casa · ${boxSize}`, variant: mix, price: boxPrice(), img: '1483695028939-5bb13f8648b0' });
    clearBox();
  });
  $('#boxChef').addEventListener('click', () => {
    clearBox();
    for (let i = 0; i < boxSize; i++) { const b = BOX_ITEMS[i % BOX_ITEMS.length]; boxQty[b.id]++; boxOrder.push(b.id); }
    renderBox();
    toast('The chef filled your box. Add it when you\'re ready');
  });
  $('#boxClear').addEventListener('click', clearBox);
  renderBox();

  /* ---------- Countdown (Rosca pre-orders close Jan 3, 11:59 pm) ---------- */
  const now0 = new Date();
  const closeYear = now0.getMonth() === 0 && now0.getDate() <= 3 ? now0.getFullYear() : now0.getFullYear() + 1;
  const closeAt = new Date(closeYear, 0, 3, 23, 59, 59);
  const cd = k => $(`[data-cd="${k}"]`);
  function tick() {
    let s = Math.max(0, Math.floor((closeAt - new Date()) / 1000));
    const d = Math.floor(s / 86400); s %= 86400;
    const h = Math.floor(s / 3600); s %= 3600;
    const m = Math.floor(s / 60); s %= 60;
    cd('d').textContent = pad(d); cd('h').textContent = pad(h); cd('m').textContent = pad(m); cd('s').textContent = pad(s);
  }
  tick(); setInterval(tick, 1000);
  $('#announce').innerHTML = `Rosca de Reyes pre-orders close Jan 3 · <a href="#rosca">Reserve yours</a>`;

  $$('[data-add]').forEach(b => b.addEventListener('click', () => addToCart({ key: b.dataset.add, ...EXTRAS[b.dataset.add] })));

  /* ---------- ZIP check ---------- */
  $('#zipForm').addEventListener('submit', e => {
    e.preventDefault();
    const z = $('#zipInput').value.trim();
    const r = $('#zipResult');
    r.className = 'zip__result';
    if (!/^\d{5}$/.test(z)) { r.classList.add('is-no'); r.textContent = 'Please enter a 5-digit ZIP code.'; return; }
    const n = +z;
    if (n >= 33010 && n <= 33199) {
      r.classList.add('is-ok');
      r.innerHTML = `✓ Yes, we deliver to ${z}! $8, or <strong>free over $75</strong>. Next delivery: <strong>${firstLabel}</strong>. <a href="#panaderia">Start your order</a>`;
    } else if ((n >= 33300 && n <= 33399) || (n >= 33004 && n <= 33009)) {
      r.classList.add('is-mid');
      r.innerHTML = `We deliver to ${z} on <strong>Saturdays</strong> for $14, or pick up in Coral Gables any bake day. <a href="#panaderia">Start your order</a>`;
    } else {
      r.classList.add('is-no');
      r.innerHTML = `We don't deliver to ${z} yet. Choose free pickup in Coral Gables, or <a href="#" data-open-pop>join the list</a> to hear when shipping launches.`;
    }
    try { localStorage.setItem('mesa_zip', z); } catch (_) {}
  });

  /* ---------- Catering stack + quote ---------- */
  const stack = $('#stack');
  stack.innerHTML = MENUS.map((m, i) => `<article class="scard">
    <img src="${img(m.img, 1800)}" alt="" loading="lazy">
    <div class="scard__c"><p class="scard__n">${pad(i + 1)} / ${pad(MENUS.length)}</p><h3>${m.title}</h3><p class="scard__from">${m.from}</p><ul>${m.items.map(x => `<li>${x}</li>`).join('')}</ul><button type="button" class="btn btn--gold" data-pick-menu="${m.title}"><span>Quote this menu</span><svg><use href="#i-arrow"/></svg></button></div>
  </article>`).join('');
  stack.addEventListener('click', e => {
    const pm = e.target.closest('[data-pick-menu]'); if (!pm) return;
    $('#menuSelect').value = pm.dataset.pickMenu;
    scrollToEl($('#quote'));
    toast(`${pm.dataset.pickMenu} selected`);
  });

  const qf = $('#quoteForm');
  let qStep = 1;
  const showStep = n => {
    qStep = n;
    $$('.qstep', qf).forEach(s => s.classList.toggle('is-on', +s.dataset.step === n));
    $$('.quote__steps span', qf).forEach((s, i) => s.classList.toggle('is-on', i < n));
    $('#qCount').textContent = `Step ${n} of 3`;
  };
  $('#eventChips').addEventListener('click', e => {
    const c = e.target.closest('.chip'); if (!c) return;
    $$('#eventChips .chip').forEach(x => x.classList.toggle('is-on', x === c));
  });
  qf.addEventListener('click', e => {
    if (e.target.closest('[data-next]')) {
      if (qStep === 1 && !$('#eventChips .chip.is-on')) { $('#eventChips .chip').focus(); toast('Choose what you\'re celebrating'); return; }
      if (qStep === 2) {
        const req = $$('.qstep[data-step="2"] [required]', qf);
        const bad = req.filter(i => !i.value);
        req.forEach(i => i.classList.toggle('is-err', !i.value));
        if (bad.length) { bad[0].focus(); return; }
      }
      showStep(qStep + 1);
    }
    if (e.target.closest('[data-back]')) showStep(qStep - 1);
  });
  qf.addEventListener('submit', e => {
    e.preventDefault();
    const req = $$('.qstep[data-step="3"] [required]', qf);
    const bad = req.filter(i => !i.value || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)));
    req.forEach(i => i.classList.toggle('is-err', bad.includes(i)));
    if (bad.length) { bad[0].focus(); return; }
    $$('.qstep, .quote__steps', qf).forEach(x => x.style.display = 'none');
    $('.quote__done', qf).hidden = false;
  });

  /* ---------- Gift card ---------- */
  let gcAmount = 75;
  const gcard = $('#gcard');
  $('#designs').addEventListener('click', e => {
    const d = e.target.closest('.design'); if (!d) return;
    $$('#designs .design').forEach(x => x.classList.toggle('is-on', x === d));
    gcard.className = 'gcard gcard--' + d.dataset.d;
    if (hasGsap) gsap.fromTo(gcard, { rotateY: 180 }, { rotateY: 0, duration: 1, ease: 'power3.out', clearProps: 'transform' });
  });
  $('#amounts').addEventListener('click', e => {
    const a = e.target.closest('.amt'); if (!a) return;
    $$('#amounts .amt').forEach(x => x.classList.toggle('is-on', x === a));
    gcAmount = +a.dataset.amt;
    $('#gcAmt').textContent = '$' + gcAmount;
    $('#gcBtnAmt').textContent = '$' + gcAmount;
    if (hasGsap) gsap.fromTo('#gcAmt', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .6, ease: 'power3.out' });
  });
  $('#gcName').addEventListener('input', e => $('#gcTo').textContent = e.target.value.trim() || 'alguien especial');
  $('#gcNote').addEventListener('input', e => $('#gcMsg').textContent = e.target.value.trim() ? `“${e.target.value.trim()}”` : '“A little sweetness from our table to yours.”');
  $('#gcAdd').addEventListener('click', () => {
    const to = $('#gcName').value.trim();
    addToCart({ key: 'gc-' + Date.now(), name: `Digital Gift Card · $${gcAmount}`, variant: `${to ? 'For ' + to + ' · ' : ''}${$('#gcWhen').value}`, price: gcAmount, img: '1513201099705-a9746e1e201f', ticket: true });
  });
  if (fine) {
    const stage = $('#giftStage');
    stage.addEventListener('mousemove', e => {
      const r = gcard.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      gcard.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 18}deg)`;
      gcard.style.setProperty('--mx', (x + .5) * 100 + '%');
      gcard.style.setProperty('--my', (y + .5) * 100 + '%');
    });
    stage.addEventListener('mouseleave', () => { gcard.style.transform = ''; });
  }

  /* ---------- Cart ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('mesa_cart') || '[]'); } catch (_) {}
  let mode = 'pickup', dayIdx = 0, slot = '9:00 am';
  const SLOTS = { pickup: ['8:00 am', '9:00 am', '10:30 am', '12:00 pm', '1:30 pm'], delivery: ['8–10 am', '10–12 pm', '12–2 pm'] };
  const cartEl = $('#cart'), scrim = $('#scrim');
  const save = () => { try { localStorage.setItem('mesa_cart', JSON.stringify(cart)); } catch (_) {} };
  let lastFocus = null;
  const isCartOpen = () => cartEl.classList.contains('is-open');
  function openCart() {
    lastFocus = document.activeElement;
    cartEl.classList.add('is-open'); scrim.classList.add('is-on'); cartEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; window.lenis?.stop();
    setTimeout(() => cartEl.focus({ preventScroll: true }), 300);
    onScroll();
  }
  function closeCart() {
    cartEl.classList.remove('is-open'); scrim.classList.remove('is-on'); cartEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; window.lenis?.start();
    lastFocus?.focus?.({ preventScroll: true });
    onScroll();
  }
  function addToCart(item, open = true) {
    const ex = cart.find(c => c.key === item.key);
    if (ex) ex.qty++; else cart.push({ ...item, qty: 1 });
    save(); renderCart();
    const cc = $('#cartCount'); cc.classList.remove('bump'); void cc.offsetWidth; cc.classList.add('bump');
    if (open && !isCartOpen()) openCart(); else toast(`Added ${item.name}`);
  }
  function renderCart() {
    const count = cart.reduce((a, c) => a + c.qty, 0);
    const sub = cart.reduce((a, c) => a + c.qty * c.price, 0);
    $('#cartCount').textContent = count;
    $('#cartCount').classList.toggle('has', count > 0);
    $('#cartItems').textContent = `(${count})`;
    $('#cartSub').textContent = money(sub);
    cartEl.classList.toggle('is-empty', !cart.length);
    $('#cartEmpty').classList.toggle('is-on', !cart.length);
    $('#cartLines').innerHTML = cart.map((c, i) => `<li class="cline" data-i="${i}"><img src="${img(c.img, 200)}" alt=""><div><p class="cline__n">${c.name}</p><p class="cline__v">${c.variant || ''}</p><div class="qty"><button data-q="-1" aria-label="Decrease">−</button><span>${c.qty}</span><button data-q="1" aria-label="Increase">+</button></div></div><div class="cline__r"><span class="cline__p">${money(c.price * c.qty)}</span><button class="cline__rm" data-rm>Remove</button></div></li>`).join('');
    const bakery = cart.filter(c => !c.ticket).reduce((a, c) => a + c.qty * c.price, 0);
    const left = Math.max(0, FREE_AT - sub);
    const pct = Math.min(100, sub / FREE_AT * 100);
    $('#shipBar').style.width = pct + '%';
    $('#shipDot').style.left = pct + '%';
    $('#shipMsg').innerHTML = !cart.length ? `Free local delivery on orders over <strong>$${FREE_AT}</strong>` : left > 0 ? `You're <strong>${money(left)}</strong> away from <strong>free local delivery</strong>` : `You've unlocked <strong>free local delivery</strong> ✦`;
    $('#cartWhen').style.display = cart.length && bakery > 0 ? '' : 'none';
    const inCart = new Set(cart.map(c => c.upsell));
    const ups = UPSELLS.filter(u => !inCart.has(u.id)).slice(0, 2);
    $('#upsell').style.display = ups.length ? '' : 'none';
    $('#upsell h3').textContent = cart.length ? 'Perfect with your order' : 'Our favorite little extras';
    $('#upsellRow').innerHTML = ups.map(u => `<div class="ucard" data-u="${u.id}"><img src="${img(u.img, 300)}" alt="" loading="lazy"><div><strong>${u.name}</strong><span>${u.sub}</span></div><button>Add · $${u.price}</button></div>`).join('');
    renderDays();
  }
  function renderDays() {
    $('#days').innerHTML = days.map((d, i) => { const l = seedLeft(d); return `<button class="day${i === dayIdx ? ' is-on' : ''}${l < 8 ? ' is-low' : ''}" data-day="${i}">${DAY[d.getDay()].slice(0, 3)}<strong>${d.getDate()}</strong><em>${l < 8 ? l + ' left' : 'Open'}</em></button>`; }).join('');
    const sl = SLOTS[mode];
    if (!sl.includes(slot)) slot = sl[0];
    $('#slots').innerHTML = sl.map(s => `<button class="slot-b${s === slot ? ' is-on' : ''}" data-slot="${s}">${s}</button>`).join('');
  }
  $('#cartLines').addEventListener('click', e => {
    const li = e.target.closest('.cline'); if (!li) return;
    const i = +li.dataset.i;
    const q = e.target.closest('[data-q]');
    if (q) { cart[i].qty += +q.dataset.q; if (cart[i].qty < 1) cart.splice(i, 1); }
    else if (e.target.closest('[data-rm]')) cart.splice(i, 1);
    else return;
    save(); renderCart();
  });
  $('#upsellRow').addEventListener('click', e => {
    const c = e.target.closest('.ucard'); if (!c || !e.target.closest('button')) return;
    const u = UPSELLS.find(x => x.id === c.dataset.u);
    c.classList.add('is-added'); $('button', c).textContent = 'Added ✓';
    setTimeout(() => addToCart({ key: 'u-' + u.id, upsell: u.id, name: u.name, variant: u.sub, price: u.price, img: u.img }, false), 350);
  });
  $('#fulfil').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    mode = b.dataset.mode;
    $$('#fulfil button').forEach(x => x.classList.toggle('is-on', x === b));
    renderDays();
  });
  $('#days').addEventListener('click', e => { const b = e.target.closest('.day'); if (!b) return; dayIdx = +b.dataset.day; renderDays(); });
  $('#slots').addEventListener('click', e => { const b = e.target.closest('.slot-b'); if (!b) return; slot = b.dataset.slot; renderDays(); });
  $('#giftToggle').addEventListener('change', e => { $('#giftText').hidden = !e.target.checked; if (e.target.checked) $('#giftText').focus(); });
  $('#cartBtn').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  scrim.addEventListener('click', closeCart);
  const goCheckout = () => {
    if (!cart.length) { toast('Your cart is empty'); return; }
    const d = days[dayIdx];
    toast(`Demo: checkout for ${mode} on ${DAY[d.getDay()].slice(0, 3)} ${MON[d.getMonth()]} ${d.getDate()} · ${slot}`);
  };
  $('#checkoutBtn').addEventListener('click', goCheckout);
  $$('.xpay').forEach(b => b.addEventListener('click', goCheckout));

  /* ---------- Toast ---------- */
  let tt;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('is-on');
    clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2800);
  }

  /* ---------- Welcome popup (frequency-capped) ---------- */
  const pop = $('#pop');
  const LS = k => { try { return localStorage.getItem(k); } catch (_) { return null; } };
  const setLS = (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} };
  const force = /[?&]popup=1/.test(location.search);
  const canPop = () => force || (!LS('mesa_sub') && !(Date.now() - (+LS('mesa_pop') || 0) < 7 * 864e5));
  let popShown = false;
  function showPop() { pop.hidden = false; window.lenis?.stop(); setTimeout(() => $('#popEmail')?.focus({ preventScroll: true }), 400); }
  function openPop() {
    if (popShown || !canPop() || isCartOpen() || document.body.classList.contains('notes-on') || document.body.classList.contains('is-loading')) return;
    popShown = true; setLS('mesa_pop', Date.now()); showPop();
  }
  function closePop() { pop.hidden = true; window.lenis?.start(); }
  $('#popClose').addEventListener('click', closePop);
  $('#popNo').addEventListener('click', closePop);
  pop.addEventListener('click', e => { if (e.target === pop) closePop(); });
  setTimeout(openPop, force ? 2800 : 25000);
  document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY < 8 && scrollY > 1200) openPop(); });

  $$('[data-signup]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const inp = $('input[type=email]', f);
    if (!/^\S+@\S+\.\S+$/.test(inp.value)) { inp.classList.add('is-err'); inp.focus(); return; }
    setLS('mesa_sub', '1');
    f.outerHTML = `<p class="is-done">¡Bienvenido a la familia! Your code <strong>BIENVENIDO10</strong> is on its way to your inbox.</p>`;
    toast('You\'re in! Check your inbox for 10% off');
  }));

  /* ---------- Header, menu, mobile bar ---------- */
  const header = $('#header'), mbar = $('#mbar'), mm = $('#mmenu'), burger = $('#burger'), pan = $('#panaderia');
  let lastY = scrollY;
  function onScroll() {
    const y = scrollY;
    const menuOpen = mm.classList.contains('is-open');
    header.classList.toggle('is-solid', y > 40 || menuOpen);
    header.classList.toggle('is-hidden', !menuOpen && y > lastY + 2 && y > innerHeight);
    if (y < lastY - 2) header.classList.remove('is-hidden');
    lastY = y;
    document.body.classList.toggle('past-hero', y > innerHeight * .8);
    const r = pan.getBoundingClientRect();
    mbar.classList.toggle('is-on', y > innerHeight * .8 && !(r.top < innerHeight * .6 && r.bottom > innerHeight * .4) && !isCartOpen() && !menuOpen);
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function toggleMenu(open) {
    mm.classList.toggle('is-open', open); burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); mm.setAttribute('aria-hidden', !open);
    document.body.style.overflow = open ? 'hidden' : '';
    open ? window.lenis?.stop() : window.lenis?.start();
    header.classList.remove('is-hidden');
    onScroll();
  }
  burger.addEventListener('click', () => toggleMenu(!mm.classList.contains('is-open')));
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!pop.hidden) closePop();
    else if (isCartOpen()) closeCart();
    else if (mm.classList.contains('is-open')) toggleMenu(false);
  });

  /* ---------- Design notes ---------- */
  $$('[data-note]').forEach(s => {
    const n = document.createElement('div');
    n.className = 'note';
    n.innerHTML = `<b><i>${s.dataset.note}</i>${s.dataset.noteTitle}</b>${s.dataset.noteText}`;
    s.prepend(n);
  });
  const nb = $('#notesBtn');
  nb.addEventListener('click', () => {
    const on = document.body.classList.toggle('notes-on');
    nb.setAttribute('aria-pressed', on);
    $('span', nb).textContent = on ? 'Hide design notes' : 'Why this layout?';
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });
  if (/[?&]notes=1/.test(location.search)) nb.click();

  /* ---------- Smooth scroll ---------- */
  if (window.Lenis && !reduce) {
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    window.lenis = lenis;
    if (hasGsap) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
    }
    lenis.stop();
  }
  function scrollToEl(t, top = false) {
    if (window.lenis) window.lenis.scrollTo(t, { offset: top ? 0 : -70, duration: 1.4 });
    else window.scrollTo({ top: top ? 0 : t.getBoundingClientRect().top + scrollY - 70, behavior: reduce ? 'auto' : 'smooth' });
  }
  document.addEventListener('click', e => {
    if (e.target.closest('[data-open-pop]')) { e.preventDefault(); showPop(); return; }
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    e.preventDefault();
    if (id === '#') return;
    const t = $(id); if (!t) return;
    if (isCartOpen()) closeCart();
    if (mm.classList.contains('is-open')) toggleMenu(false);
    scrollToEl(t, id === '#top');
  });

  /* ---------- Hero: the arch opens to full screen ---------- */
  const heroMedia = $('#heroMedia'), heroImg = $('img', heroMedia), heroPin = $('.hero__pin'), heroStage = $('.hero__stage');
  let H = null;
  function measureHero() {
    const m = heroMedia.getBoundingClientRect(), s = heroStage.getBoundingClientRect(), p = heroPin.getBoundingClientRect();
    const w = innerWidth;
    const xr = w > 1024 ? .35 : w > 720 ? .2 : .13;
    const tr = w > 720 ? .04 : .06, br = w > 720 ? .07 : .05;
    H = {
      t0: (s.top - m.top) + s.height * tr, b0: (m.bottom - s.bottom) + s.height * br, x0: m.width * xr,
      t1: 0, b1: Math.max(0, m.bottom - p.bottom), r0: Math.min(600, m.width)
    };
  }
  function applyHero(e) {
    if (!H) measureHero();
    const k = 1 - e, l = (a, b) => a + (b - a) * e;
    heroMedia.style.clipPath = `inset(${l(H.t0, H.t1)}px ${H.x0 * k}px ${l(H.b0, H.b1)}px ${H.x0 * k}px round ${H.r0 * k}px ${H.r0 * k}px ${22 * k}px ${22 * k}px)`;
  }
  measureHero(); applyHero(0);
  addEventListener('resize', () => { measureHero(); if (!hasGsap) applyHero(0); });

  /* ---------- Loader ---------- */
  const loader = $('#loader');
  const seen = (() => { try { return sessionStorage.getItem('mesa_seen'); } catch (_) { return null; } })();
  const loadDur = reduce ? 0 : seen ? 500 : 1800;
  const pctEl = $('#loaderPct');
  const t0 = performance.now();
  (function count(now) {
    const p = Math.min(1, (now - t0) / Math.max(1, loadDur));
    pctEl.textContent = Math.round(100 * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(count);
  })(t0);
  function finishLoad() {
    try { sessionStorage.setItem('mesa_seen', '1'); } catch (_) {}
    loader.classList.add('is-done');
    document.body.classList.remove('is-loading');
    window.lenis?.start();
    setTimeout(() => loader.remove(), 1300);
    intro();
  }
  setTimeout(finishLoad, loadDur);

  /* ---------- Cursor, image trail, magnetic ---------- */
  if (fine && !reduce) {
    const cur = $('#cursor'), lab = $('#cursorLabel');
    let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
    addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cur.classList.add('is-on'); }, { passive: true });
    document.addEventListener('mouseleave', () => cur.classList.remove('is-on'));
    (function loop() {
      cx += (mx - cx) * .22; cy += (my - cy) * .22;
      cur.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      requestAnimationFrame(loop);
    })();
    document.addEventListener('mouseover', e => {
      const v = e.target.closest('[data-cursor]');
      const h = e.target.closest('a,button,input,select,label,summary,.chip');
      cur.classList.toggle('is-label', !!v && !h);
      cur.classList.toggle('is-hover', !!h);
      lab.textContent = v && !h ? v.dataset.cursor : '';
    });
    $('#manoStage').dataset.cursor = 'Move';
    $('#giftStage').dataset.cursor = 'Tilt';
    $$('.magnetic').forEach(b => {
      b.addEventListener('mousemove', e => {
        const r = b.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        b.style.transform = `translate(${x * .25}px,${y * .35}px)`;
      });
      b.addEventListener('mouseleave', () => { b.style.transform = ''; });
    });

    // image trail over "Hecho a mano"
    if (hasGsap) {
      const TRAIL = ['1517686469429-8bdb88b9f907', '1608198093002-ad4e005484ec', '1587241321921-91a834d6d191', '1534432182912-63863115e106', '1556910103-1c02745aae4d', '1530610476181-d83430b64dcd', '1509440159596-0249088772ff', '1568254183919-78a4f43a2877', '1555507036-ab1f4038808a', '1586444248902-2f64eddc13df'].map(id => img(id, 420));
      TRAIL.forEach(s => { const i = new Image(); i.src = s; });
      const trail = $('#trail'), ms = $('#manoStage');
      let ti = 0, lx = 0, ly = 0, z = 1, lastMove = 0, inView = false, ang = 0;
      const spawn = (x, y) => {
        lx = x; ly = y;
        const el = document.createElement('img');
        el.src = TRAIL[ti++ % TRAIL.length]; el.alt = '';
        el.style.left = lx + 'px'; el.style.top = ly + 'px'; el.style.zIndex = z++;
        trail.appendChild(el);
        gsap.timeline({ onComplete: () => el.remove() })
          .fromTo(el, { scale: .4, opacity: 0, rotate: gsap.utils.random(-10, 10) }, { scale: 1, opacity: 1, duration: .45, ease: 'power3.out' })
          .to(el, { y: 60, scale: .7, opacity: 0, duration: .8, ease: 'power2.in' }, .7);
      };
      ms.addEventListener('mousemove', e => {
        lastMove = performance.now();
        if (Math.hypot(e.clientX - lx, e.clientY - ly) < 90) return;
        spawn(e.clientX, e.clientY);
      });
      // when the cursor is idle, the kitchen photos drift on their own (figure-eight)
      ScrollTrigger.create({ trigger: ms, start: 'top 60%', end: 'bottom 40%', onToggle: s => inView = s.isActive });
      setInterval(() => {
        if (!inView || performance.now() - lastMove < 2000 || document.hidden) return;
        const r = ms.getBoundingClientRect();
        ang += .55;
        spawn(r.left + r.width / 2 + Math.sin(ang) * r.width * .3, r.top + r.height / 2 + Math.sin(ang * 2) * r.height * .22);
      }, 260);
    }
  }

  /* ---------- Motion ---------- */
  function intro() {
    if (!hasGsap) return;
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.fromTo(heroImg, { scale: 1.6 }, { scale: 1.25, duration: 2.4, ease: 'power3.out' }, 0)
      .from('.ht > span, .ht > em', { yPercent: 70, opacity: 0, duration: 1.5, stagger: .09 }, .2)
      .from('.hero__tag, .hero__dock > *', { opacity: 0, y: 24, duration: 1, stagger: .08, ease: 'power3.out' }, .7)
      .from('.header__bar > *', { opacity: 0, y: -16, duration: 1, stagger: .06, ease: 'power3.out' }, .5);
  }

  if (hasGsap) {
    // hero scroll scene
    const st = { e: 0 };
    const heroTl = gsap.timeline({
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom bottom', scrub: .6, invalidateOnRefresh: true, onRefresh: () => { measureHero(); applyHero(st.e); } }
    });
    heroTl.to(st, { e: 1, duration: .7, ease: 'power2.inOut', onUpdate: () => applyHero(st.e) }, 0)
      .to(heroImg, { scale: 1, duration: .7, ease: 'power2.inOut' }, 0)
      .to('.ht--l', { xPercent: -35, opacity: 0, duration: .5, ease: 'power2.in' }, .05)
      .to('.ht--r', { xPercent: 35, opacity: 0, duration: .5, ease: 'power2.in' }, .05)
      .to('.hero__tag, .hero__scroll', { opacity: 0, duration: .2 }, 0)
      .to('.hero__shade', { opacity: 1, duration: .5 }, .3)
      .fromTo('#heroOver', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .3 }, .62)
      .to({}, { duration: .1 });

    // statement: words light up
    const stmt = $('#statement');
    [...stmt.childNodes].forEach(nd => {
      if (nd.nodeType === 3) {
        const frag = document.createDocumentFragment();
        nd.textContent.split(/(\s+)/).forEach(w => {
          if (!w) return;
          if (/^\s+$/.test(w)) frag.appendChild(document.createTextNode(w));
          else { const s = document.createElement('span'); s.className = 'w'; s.textContent = w; frag.appendChild(s); }
        });
        nd.replaceWith(frag);
      } else if (nd.classList) nd.classList.add('w');
    });
    gsap.to($$('.w', stmt), { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: stmt, start: 'top 80%', end: 'bottom 45%', scrub: .6 } });
    gsap.from($$('.inl', stmt), { width: 0, duration: 1.2, ease: 'expo.out', stagger: .2, scrollTrigger: { trigger: stmt, start: 'top 75%' } });
    $$('.proof strong[data-count]').forEach(el => {
      const v = +el.dataset.count, suf = el.dataset.suf || '', o = { n: 0 };
      ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => gsap.to(o, { n: v, duration: 1.8, ease: 'power2.out', onUpdate: () => el.textContent = Math.round(o.n) + suf }) });
    });

    // generic reveals
    const rv = '.sec-head > *, .proof li, .caja__visual, .caja__panel > *, .story__img, .story__copy > *, .rosca__copy > *, .quote__side > *, .quote, .ticket, .reviews__head > *, .gift__stage, .gift__form > *, .faq__grid > div:first-child > *, .acc details, .final__join > *, .footer__brands .fb';
    $$(rv).forEach(el => el.classList.add('rv'));
    ScrollTrigger.batch('.rv', {
      start: 'top 92%', once: true,
      onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: .08, overwrite: true })
    });

    // headline line rises
    $$('.final__title > *, .mano__word > *').forEach(el => {
      gsap.from(el, { yPercent: 60, opacity: 0, duration: 1.4, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
    });
    gsap.fromTo('.story__img img', { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.story', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.rosca__img img', { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.rosca', start: 'top bottom', end: 'center center', scrub: true } });
    gsap.from('.rosca__ring', { scale: .6, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.rosca', start: 'top 70%' } });
    gsap.fromTo('.rosca__bg span:first-child', { xPercent: 10 }, { xPercent: -10, ease: 'none', scrollTrigger: { trigger: '.rosca', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.rosca__bg span:last-child', { xPercent: -10 }, { xPercent: 5, ease: 'none', scrollTrigger: { trigger: '.rosca', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.rosca__stock > div span', { width: 0, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: '.rosca__stock', start: 'top 90%' } });
    gsap.fromTo('.footer__word', { yPercent: 50, opacity: 0 }, { yPercent: 0, opacity: 1, ease: 'power3.out', scrollTrigger: { trigger: '.footer__word', start: 'top bottom', end: 'bottom bottom', scrub: .6 } });

    // reviews: two rows drifting in opposite directions, nudged by scroll speed
    $$('.rrow').forEach(row => {
      row.innerHTML += row.innerHTML;
      $$('.rcard', row).slice(4).forEach(c => c.setAttribute('aria-hidden', 'true'));
      const dir = +row.dataset.dir || -1;
      const tw = gsap.fromTo(row, { xPercent: dir < 0 ? 0 : -50 }, { xPercent: dir < 0 ? -50 : 0, duration: 60, ease: 'none', repeat: -1 });
      ScrollTrigger.create({ trigger: row, start: 'top bottom', end: 'bottom top', onUpdate: s => { const v = Math.min(5, 1 + Math.abs(s.getVelocity()) / 500); gsap.to(tw, { timeScale: v, duration: .2, overwrite: true, onComplete: () => gsap.to(tw, { timeScale: 1, duration: 1.2 }) }); } });
      row.addEventListener('mouseenter', () => gsap.to(tw, { timeScale: .15, duration: .6, overwrite: true }));
      row.addEventListener('mouseleave', () => gsap.to(tw, { timeScale: 1, duration: .6, overwrite: true }));
    });

    // catering: cards stack and the one underneath sinks back (desktop)
    const mmq = gsap.matchMedia();
    mmq.add('(min-width: 1025px)', () => {
      const cards = $$('.scard', stack);
      cards.slice(0, -1).forEach((c, i) => {
        gsap.to(c, { scale: .9 + i * .03, filter: 'brightness(.45)', ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 150px', scrub: true } });
      });
      gsap.utils.toArray('.scard > img').forEach(im => gsap.fromTo(im, { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: im.parentNode, start: 'top bottom', end: 'top 150px', scrub: true } }));
    });

    addEventListener('load', () => ScrollTrigger.refresh());
    if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
  } else {
    $$('.proof strong[data-count]').forEach(el => el.textContent = el.dataset.count + (el.dataset.suf || ''));
  }

  renderCart();
})();
