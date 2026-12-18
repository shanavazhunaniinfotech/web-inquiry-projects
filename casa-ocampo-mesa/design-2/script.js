/* Casa Ocampo – Mesa · homepage concept Version 2 "Rosa" interactions */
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


  /* ---------- Shop grid (filterable, buyable cards) ---------- */
  const META = {
    concha: { cat: 'concha gift', bg: '#FBE1E6', badge: ['Bestseller', 'pink'] },
    'concha-choc': { cat: 'concha', bg: '#EADBD2' },
    'concha-canela': { cat: 'concha', bg: '#FBF0D3', badge: ['Family recipe', 'van'] },
    cuernos: { cat: 'classic', bg: '#F6EAD8' },
    marranitos: { cat: 'classic', bg: '#EFE1D4' },
    orejas: { cat: 'classic', bg: '#FBF0D3' },
    polvorones: { cat: 'classic gift', bg: '#E6ECDD', badge: ['Great gift', ''] }
  };
  const grid = $('#shopGrid');
  grid.innerHTML = PRODUCTS.map(p => {
    const m = META[p.id];
    const isTin = p.id === 'polvorones';
    const startI = isTin ? 0 : 1;
    const packBtns = isTin
      ? `<button class="pack is-on" data-i="0">1 tin</button><button class="pack" data-i="2">2 tins</button>`
      : PACKS.map((l, i) => `<button class="pack${i === startI ? ' is-on' : ''}" data-i="${i}" title="${l}">${['1 pc', '6 pcs', '12 pcs'][i]}</button>`).join('');
    return `<article class="card" data-id="${p.id}" data-cat="${m.cat}" data-i="${startI}">
      <div class="card__img" style="--c:${m.bg}"><img src="${img(p.img, 640)}" alt="${p.name}" loading="lazy">${m.badge ? `<span class="card__badge${m.badge[1] ? ' card__badge--' + m.badge[1] : ''}">${m.badge[0]}</span>` : ''}<button class="card__fav" aria-label="Save ${p.name}"><svg><use href="#i-heart"/></svg></button></div>
      <div class="card__body">
        <div class="card__row"><h3>${p.name}</h3><span class="card__price">${money(p.price[startI])}</span></div>
        <div class="card__meta"><span class="rate"><svg><use href="#i-star"/></svg>${p.rating}</span>· ${p.allergens.join(', ')}</div>
        <p class="card__desc">${p.desc}</p>
        ${p.left ? `<p class="stock">Only ${p.left} left for ${DAY[first.getDay()]}</p>` : ''}
        <div class="card__buy"><div class="packs">${packBtns}</div><button class="add" data-add-product aria-label="Add ${p.name} to order"><svg><use href="#i-plus"/></svg></button></div>
      </div>
    </article>`;
  }).join('') + `<article class="card card--cta" data-cat="all"><svg><use href="#concha"/></svg><div><h3>Can't choose? <em>Fill a box.</em></h3><p>Mix any six or twelve pieces and save. It makes a beautiful gift, too.</p><a class="btn btn--ink" href="#caja"><span>Build a box</span><svg><use href="#i-arrow"/></svg></a></div></article>`;
  grid.addEventListener('click', e => {
    const card = e.target.closest('.card'); if (!card || card.classList.contains('card--cta')) return;
    const p = PRODUCTS.find(x => x.id === card.dataset.id);
    const fav = e.target.closest('.card__fav');
    if (fav) { fav.classList.toggle('is-on'); toast(fav.classList.contains('is-on') ? `Saved ${p.name} to your favourites` : 'Removed from favourites'); return; }
    const pack = e.target.closest('.pack');
    if (pack) {
      $$('.pack', card).forEach(b => b.classList.toggle('is-on', b === pack));
      card.dataset.i = pack.dataset.i;
      $('.card__price', card).textContent = money(p.price[+pack.dataset.i]);
      return;
    }
    if (e.target.closest('[data-add-product]')) {
      const i = +card.dataset.i;
      const label = p.id === 'polvorones' ? (i === 2 ? '2 tins' : 'Tin of 12') : PACKS[i];
      addToCart({ key: `${p.id}-${i}`, name: p.name, variant: label, price: p.price[i], img: p.img });
    }
  });
  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#filters button').forEach(x => x.classList.toggle('is-on', x === b));
    const f = b.dataset.f;
    const cards = $$('.card', grid);
    const show = c => f === 'all' || c.dataset.cat === 'all' || c.dataset.cat.split(' ').includes(f);
    if (hasGsap) {
      gsap.to(cards, { opacity: 0, y: 14, duration: .2, overwrite: true, onComplete: () => {
        cards.forEach(c => c.classList.toggle('is-out', !show(c)));
        gsap.fromTo(cards.filter(show), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .5, stagger: .05, ease: 'power3.out' });
        ScrollTrigger.refresh();
      } });
    } else cards.forEach(c => c.classList.toggle('is-out', !show(c)));
  });

  /* ---------- Catering menu tabs ---------- */
  const tabs = $('#menuTabs'), panel = $('#menuPanel');
  tabs.innerHTML = MENUS.map((m, i) => `<button class="tab${i === 0 ? ' is-on' : ''}" role="tab" aria-selected="${i === 0}" data-i="${i}">${['Dessert table', 'Brunch', 'Family supper'][i]}</button>`).join('');
  const showMenu = i => {
    const m = MENUS[i];
    $$('.tab', tabs).forEach((t, j) => { t.classList.toggle('is-on', j === i); t.setAttribute('aria-selected', j === i); });
    panel.classList.remove('is-swap'); void panel.offsetWidth; panel.classList.add('is-swap');
    panel.innerHTML = `<div class="menu__img"><img src="${img(m.img, 1100)}" alt=""></div><div class="menu__c"><p class="menu__from">${m.from}</p><h3>${m.title}</h3><ul>${m.items.map(x => `<li><svg><use href="#i-check"/></svg>${x}</li>`).join('')}</ul><button type="button" class="btn btn--pink" data-pick-menu="${m.title}"><span>Quote this menu</span><svg><use href="#i-arrow"/></svg></button></div>`;
  };
  showMenu(0);
  MENUS.forEach(m => { const i = new Image(); i.src = img(m.img, 1100); });
  tabs.addEventListener('click', e => { const t = e.target.closest('.tab'); if (t) showMenu(+t.dataset.i); });
  panel.addEventListener('click', e => {
    const pm = e.target.closest('[data-pick-menu]'); if (!pm) return;
    $('#menuSelect').value = pm.dataset.pickMenu;
    const q = $('#quoteForm');
    if (innerWidth <= 1024) scrollToEl(q);
    q.animate?.([{ transform: 'scale(1)' }, { transform: 'scale(1.025)' }, { transform: 'scale(1)' }], { duration: 500, easing: 'ease-out' });
    toast(`${pm.dataset.pickMenu} selected`);
  });

  // hero tile mirrors the rosca countdown
  const cdDays = $('[data-cd-days]');
  const updDays = () => { cdDays.textContent = Math.max(0, Math.ceil((closeAt - new Date()) / 864e5)); };
  updDays(); setInterval(updDays, 60000);
  const qf = $('#quoteForm');
  let qStep = 1;
  const showStep = n => {
    qStep = n;
    $$('.qstep', qf).forEach(s => s.classList.toggle('is-on', +s.dataset.step === n));
    $$('.quote__steps span', qf).forEach((s, i) => s.classList.toggle('is-on', i < n));
    $('#qCount').textContent = `${n}/3`;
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
    $$('.qstep, .quote__steps, .quote__trust', qf).forEach(x => x.style.display = 'none');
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
  const header = $('#header'), mbar = $('#mbar'), mm = $('#mmenu'), burger = $('#burger'), pan = $('#shop');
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


  /* ---------- Loader ---------- */
  const loader = $('#loader');
  const seen = (() => { try { return sessionStorage.getItem('mesa2_seen'); } catch (_) { return null; } })();
  const loadDur = reduce ? 0 : seen ? 400 : 1500;
  const bar = $('#loaderBar');
  const t0 = performance.now();
  (function count(now) {
    const p = Math.min(1, (now - t0) / Math.max(1, loadDur));
    bar.style.width = (100 * (1 - Math.pow(1 - p, 3))) + '%';
    if (p < 1) requestAnimationFrame(count);
  })(t0);
  function finishLoad() {
    try { sessionStorage.setItem('mesa2_seen', '1'); } catch (_) {}
    loader.classList.add('is-done');
    document.body.classList.remove('is-loading');
    window.lenis?.start();
    setTimeout(() => loader.remove(), 1100);
    intro();
  }
  setTimeout(finishLoad, loadDur);

  /* ---------- Cursor + magnetic ---------- */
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
      const h = !v && e.target.closest('a,button,input,select,label,summary');
      cur.classList.toggle('is-label', !!v);
      cur.classList.toggle('is-hover', !!h);
      lab.textContent = v ? v.dataset.cursor : '';
    });
    $('#giftStage').dataset.cursor = 'Tilt';
    $$('.magnetic').forEach(b => {
      b.addEventListener('mousemove', e => {
        const r = b.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        b.style.transform = `translate(${x * .2}px,${y * .3}px)`;
      });
      b.addEventListener('mouseleave', () => { b.style.transform = ''; });
    });
  }

  /* ---------- Motion ---------- */
  function intro() {
    if (!hasGsap) return;
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.from('.header', { y: -90, opacity: 0, duration: 1.1 }, 0)
      .from('.hero .tile', { y: 60, opacity: 0, scale: .97, duration: 1.2, stagger: .08 }, .05)
      .from('.hero__title .ln > span', { yPercent: 110, duration: 1.3, stagger: .1 }, .25)
      .from('.tile--photo > img', { scale: 1.3, duration: 2, ease: 'power3.out' }, .1)
      .from('.sticker', { scale: 0, rotate: -120, duration: 1.2, ease: 'back.out(1.7)' }, .8)
      .from('.photo__chip', { y: 30, opacity: 0, duration: 1 }, .9);
  }

  if (hasGsap) {
    gsap.to('.tile--photo > img', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    // ribbon marquee, nudged by scroll speed
    const rib = $('#ribbon');
    const rtw = gsap.fromTo(rib, { xPercent: 0 }, { xPercent: -50, duration: 30, ease: 'none', repeat: -1 });
    ScrollTrigger.create({ trigger: '.ribbon', start: 'top bottom', end: 'bottom top', onUpdate: s => { const v = Math.min(5, 1 + Math.abs(s.getVelocity()) / 400); gsap.to(rtw, { timeScale: v, duration: .2, overwrite: true, onComplete: () => gsap.to(rtw, { timeScale: 1, duration: 1 }) }); } });

    // reveals
    const rv = '.sec-head > *, .way, .card, .caja__copy > *, .caja__visual, .story__head > *, .step, .stats li, .rosca, .menus, .quote, .event, .rbento > *, .gift__stage, .gift__form > *, .faq__head > *, .acc details, .join, .footer__brands .fb';
    $$(rv).forEach(el => el.classList.add('rv-in'));
    ScrollTrigger.batch('.rv-in', {
      start: 'top 92%', once: true,
      onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: .07, overwrite: true, clearProps: 'transform' })
    });

    // image parallax inside step cards
    $$('.step__img img').forEach(im => gsap.fromTo(im, { yPercent: -10 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: im.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } }));
    gsap.fromTo('.rosca__img img', { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.rosca', start: 'top bottom', end: 'center center', scrub: true } });
    gsap.from('.rosca__stock > div span', { width: 0, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: '.rosca__stock', start: 'top 90%' } });
    gsap.from('.join__conchas svg', { y: 80, rotate: 40, opacity: 0, duration: 1.4, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: '.join', start: 'top 80%' } });
    gsap.from('.footer__word', { yPercent: 60, opacity: 0, duration: 1.4, ease: 'power4.out', scrollTrigger: { trigger: '.footer__word', start: 'top 98%' } });

    $$('.stats strong[data-count]').forEach(el => {
      const v = +el.dataset.count, suf = el.dataset.suf || '', o = { n: 0 };
      ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => gsap.to(o, { n: v, duration: 1.8, ease: 'power2.out', onUpdate: () => el.textContent = Math.round(o.n) + suf }) });
    });

    addEventListener('load', () => ScrollTrigger.refresh());
    if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
  }

  renderCart();
})();
