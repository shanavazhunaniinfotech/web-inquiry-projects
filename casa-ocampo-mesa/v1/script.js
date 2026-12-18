/* Casa Ocampo – Mesa · homepage concept interactions */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const img = (id, w = 700) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;
  const money = n => '$' + n.toFixed(2);
  const FREE_AT = 75;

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
  $('#heroBatch').textContent = `${DAY[first.getDay()]}, ${MON[first.getMonth()]} ${first.getDate()}`;
  $('#heroLeft').textContent = seedLeft(first);
  $('#mbarDay').textContent = `${DAY[first.getDay()]}, ${MON[first.getMonth()]} ${first.getDate()}`;
  $('#cutoffText').textContent = `${DAY[cutoff.getDay()]} 6 pm`;
  $('#cutoffDay').textContent = DAY[first.getDay()];
  $('#year').textContent = new Date().getFullYear();

  /* ---------- Data ---------- */
  const PRODUCTS = [
    { id: 'concha', cat: 'conchas', name: 'Concha Clásica', desc: 'Our signature: soft brioche-style bun with a vanilla shell topping, scored by hand.', img: '1608198093002-ad4e005484ec', price: [4.5, 24, 44], badge: ['Bestseller', 'clay'], rating: '4.9 (128)', allergens: ['Wheat', 'Egg', 'Milk'], left: 9 },
    { id: 'concha-choc', cat: 'conchas', name: 'Concha de Chocolate', desc: 'Mexican cacao shell with a hint of cinnamon over a tender, buttery crumb.', img: '1509440159596-0249088772ff', price: [4.5, 24, 44], rating: '4.9 (96)', allergens: ['Wheat', 'Egg', 'Milk'] },
    { id: 'concha-canela', cat: 'conchas', name: 'Concha de Canela', desc: 'Ceylon cinnamon and piloncillo sugar shell. Mamá\'s Sunday favorite.', img: '1534432182912-63863115e106', price: [4.75, 25, 46], badge: ['Family recipe', 'olive'], rating: '5.0 (61)', allergens: ['Wheat', 'Egg', 'Milk'] },
    { id: 'cuernos', cat: 'classics', name: 'Cuernos', desc: 'Our flaky Mexican croissant, glazed with a whisper of sugar.', img: '1530610476181-d83430b64dcd', price: [4.25, 23, 42], rating: '4.8 (74)', allergens: ['Wheat', 'Egg', 'Milk'] },
    { id: 'marranitos', cat: 'classics', name: 'Marranitos', desc: 'Soft piloncillo and molasses gingerbread "little pigs". Less sweet, very cozy.', img: '1586444248902-2f64eddc13df', price: [3.75, 20, 37], rating: '4.9 (52)', allergens: ['Wheat', 'Egg'], left: 6 },
    { id: 'orejas', cat: 'classics', name: 'Orejas', desc: 'Caramelized puff pastry "ears", crisp, buttery and perfect with café.', img: '1555507036-ab1f4038808a', price: [3.5, 19, 35], rating: '4.8 (40)', allergens: ['Wheat', 'Milk'] },
    { id: 'polvorones', cat: 'cookies', name: 'Polvorones Tin', desc: 'Pecan wedding cookies that melt on the tongue. A dozen in a keepsake tin.', img: '1483695028939-5bb13f8648b0', price: [18, 18, 34], packs: ['Tin of 12', 'Tin of 12', '2 tins'], badge: ['Great gift', 'cream'], rating: '5.0 (38)', allergens: ['Wheat', 'Milk', 'Nuts'] },
    { id: 'grajea', cat: 'cookies', name: 'Galletas de Grajea', desc: 'Butter cookies dipped in rainbow sprinkles, a fiesta in every bite.', img: '1568254183919-78a4f43a2877', price: [3, 16, 30], rating: '4.8 (29)', allergens: ['Wheat', 'Egg', 'Milk'] }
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
    rosca: { name: 'Rosca de Reyes', variant: 'Large · serves 10–12 · Jan 4–6', price: 58, img: '1586444248902-2f64eddc13df' },
    exp1: { name: 'The Concha Workshop', variant: 'Sat, Jan 11 · 1 seat', price: 95, img: '1556910103-1c02745aae4d', ticket: true },
    exp2: { name: 'Sunday Supper at Casa Ocampo', variant: 'Sun, Jan 18 · 1 seat', price: 145, img: '1424847651672-bf20a4b0982b', ticket: true }
  };
  const UPSELLS = [
    { id: 'chocolate', name: 'Chocolate de Mesa', sub: 'Stone-ground drinking chocolate', price: 14, img: '1542990253-0d0f5be5f0ed' },
    { id: 'cafe', name: 'Café de Olla Blend', sub: 'Cinnamon & piloncillo, 12 oz', price: 16, img: '1511920170033-f8396924c348' },
    { id: 'polvorones', name: 'Polvorones Tin', sub: 'A dozen wedding cookies', price: 18, img: '1483695028939-5bb13f8648b0' },
    { id: 'wrap', name: 'Linen Gift Wrap', sub: 'Hand-tied with ribbon', price: 6, img: '1513201099705-a9746e1e201f' }
  ];
  const MENUS = [
    { title: 'Pan Dulce Dessert Table', from: 'From $18 per guest · 25+ guests', img: '1555244162-803834f70033', items: ['Mini conchas in three flavors', 'Polvorones, orejas & marranitos', 'Tres leches cups and churro bites', 'Café de olla & Mexican hot chocolate bar', 'Styled display with linens, florals & signage'] },
    { title: 'Mexican Brunch', from: 'From $32 per guest · 20+ guests', img: '1504754524776-8f4f37790ca0', items: ['Chilaquiles verdes or rojos', 'Huevos a la mexicana & frijoles de olla', 'Seasonal fruit with chile-lime', 'Pan dulce basket & fresh juices', 'Optional mimosa & agua fresca bar'] },
    { title: 'Private Family Supper', from: 'From $95 per guest · 8–40 guests', img: '1424847651672-bf20a4b0982b', items: ['Five courses served family-style', 'Heirloom recipes: mole, pozole, tamales', 'Mezcal or wine pairings available', 'Chef hosts and tells the stories behind each dish', 'Pan dulce & café to finish'] }
  ];

  /* ---------- Products ---------- */
  const grid = $('#products');
  grid.innerHTML = PRODUCTS.map(p => {
    const packs = p.packs || PACKS;
    const packBtns = p.id === 'polvorones'
      ? `<button class="pack is-on" data-i="0">Tin of 12</button><button class="pack" data-i="2">2 tins · save $2</button>`
      : packs.map((l, i) => `<button class="pack${i === 1 ? ' is-on' : ''}" data-i="${i}"><span class="l">${l}</span><span class="s">${['1 pc', '6 pcs', '12 pcs'][i]}</span></button>`).join('');
    const startI = p.id === 'polvorones' ? 0 : 1;
    return `<article class="pcard rv" data-cat="${p.cat}" data-id="${p.id}" data-i="${startI}">
      <div class="pcard__img">
        <img src="${img(p.img, 640)}" alt="${p.name}" loading="lazy">
        ${p.badge ? `<span class="badge ${p.badge[1] === 'clay' ? 'badge--clay' : p.badge[1] === 'olive' ? 'badge--olive' : ''}">${p.badge[0]}</span>` : ''}
        <div class="pcard__quick"><button class="btn" data-quick>Quick add</button></div>
      </div>
      <div class="pcard__body">
        <div class="pcard__top"><h3>${p.name}</h3><span class="pcard__price">${money(p.price[startI])}</span></div>
        <p class="pcard__desc">${p.desc}</p>
        <div class="pcard__meta"><span class="rating"><svg><use href="#i-star"/></svg>${p.rating}</span>${p.allergens.map(a => `<span class="allergen">${a}</span>`).join('')}</div>
        ${p.left ? `<p class="stock">Only ${p.left} left for ${DAY[first.getDay()]}</p>` : ''}
        <div class="packs">${packBtns}</div>
        <button class="btn btn--ink pcard__add" data-add-product>Add to order</button>
      </div>
    </article>`;
  }).join('');

  grid.addEventListener('click', e => {
    const card = e.target.closest('.pcard'); if (!card) return;
    const p = PRODUCTS.find(x => x.id === card.dataset.id);
    const pack = e.target.closest('.pack');
    if (pack) {
      $$('.pack', card).forEach(b => b.classList.toggle('is-on', b === pack));
      card.dataset.i = pack.dataset.i;
      $('.pcard__price', card).textContent = money(p.price[+pack.dataset.i]);
      return;
    }
    if (e.target.closest('[data-add-product],[data-quick]')) {
      const i = +card.dataset.i;
      const label = p.id === 'polvorones' ? (i === 2 ? '2 tins' : 'Tin of 12') : PACKS[i];
      addToCart({ key: `${p.id}-${i}`, name: p.name, variant: label, price: p.price[i], img: p.img });
    }
  });

  $('#shopTabs').addEventListener('click', e => {
    const t = e.target.closest('.tab'); if (!t) return;
    $$('.tab').forEach(b => { b.classList.toggle('is-on', b === t); b.setAttribute('aria-selected', b === t); });
    const f = t.dataset.filter;
    $$('.pcard').forEach(c => c.classList.toggle('is-hidden', f !== 'all' && c.dataset.cat !== f));
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });

  /* ---------- Box builder ---------- */
  let boxSize = 6;
  const boxQty = Object.fromEntries(BOX_ITEMS.map(b => [b.id, 0]));
  const boxList = $('#boxList');
  boxList.innerHTML = BOX_ITEMS.map(b => `<li class="bitem" data-id="${b.id}"><img src="${img(b.img, 160)}" alt="" loading="lazy"><div class="bitem__name"><strong>${b.name}</strong><span>${b.note}</span></div><div class="qty"><button data-d="-1" aria-label="Remove one ${b.name}">−</button><span>0</span><button data-d="1" aria-label="Add one ${b.name}">+</button></div></li>`).join('');
  const boxTotal = () => Object.values(boxQty).reduce((a, b) => a + b, 0);
  const boxPrice = () => (boxSize === 6 ? 26 : 48);
  function renderBox() {
    const t = boxTotal();
    $$('.bitem', boxList).forEach(li => {
      const q = boxQty[li.dataset.id];
      $('.qty span', li).textContent = q;
      $('[data-d="-1"]', li).disabled = q === 0;
      $('[data-d="1"]', li).disabled = t >= boxSize;
    });
    $('#boxBar').style.width = (t / boxSize * 100) + '%';
    const left = boxSize - t;
    $('#boxMsg').innerHTML = left === 0 ? '<strong>Your box is complete.</strong> Ready to bake!' : t === 0 ? `Choose ${boxSize} pieces to complete your box` : `<strong>${left} more</strong> to complete your box of ${boxSize}`;
    $('#boxAdd').disabled = left !== 0;
    $('#boxPrice').textContent = '$' + boxPrice();
  }
  boxList.addEventListener('click', e => {
    const b = e.target.closest('[data-d]'); if (!b) return;
    const id = b.closest('.bitem').dataset.id;
    const d = +b.dataset.d;
    if (d > 0 && boxTotal() >= boxSize) return;
    boxQty[id] = Math.max(0, boxQty[id] + d);
    renderBox();
  });
  $$('.size').forEach(s => s.addEventListener('click', () => {
    $$('.size').forEach(x => { x.classList.toggle('is-on', x === s); x.setAttribute('aria-checked', x === s); });
    boxSize = +s.dataset.size;
    while (boxTotal() > boxSize) { const k = Object.keys(boxQty).reverse().find(k => boxQty[k] > 0); boxQty[k]--; }
    renderBox();
  }));
  $('#boxAdd').addEventListener('click', () => {
    const mix = BOX_ITEMS.filter(b => boxQty[b.id]).map(b => `${boxQty[b.id]} ${b.name.split(' ').pop()}`).join(', ');
    addToCart({ key: 'box-' + Date.now(), name: `La Caja de la Casa · ${boxSize}`, variant: mix, price: boxPrice(), img: '1483695028939-5bb13f8648b0' });
    Object.keys(boxQty).forEach(k => boxQty[k] = 0); renderBox();
  });
  $('#boxSurprise').addEventListener('click', () => {
    addToCart({ key: `box-chef-${boxSize}`, name: `Chef's Assortment · ${boxSize}`, variant: 'Our pick of the day\'s best', price: boxPrice(), img: '1483695028939-5bb13f8648b0' });
  });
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
    cd('d').textContent = String(d).padStart(2, '0');
    cd('h').textContent = String(h).padStart(2, '0');
    cd('m').textContent = String(m).padStart(2, '0');
    cd('s').textContent = String(s).padStart(2, '0');
  }
  tick(); setInterval(tick, 1000);

  $$('[data-add]').forEach(b => b.addEventListener('click', () => {
    const x = EXTRAS[b.dataset.add];
    addToCart({ key: b.dataset.add, ...x });
  }));

  /* ---------- ZIP check ---------- */
  $('#zipForm').addEventListener('submit', e => {
    e.preventDefault();
    const z = $('#zipInput').value.trim();
    const r = $('#zipResult');
    r.className = 'zip__result';
    if (!/^\d{5}$/.test(z)) { r.classList.add('is-no'); r.textContent = 'Please enter a 5-digit ZIP code.'; return; }
    const n = +z;
    if ((n >= 33010 && n <= 33199) || (n >= 33030 && n <= 33039)) {
      r.classList.add('is-ok');
      r.innerHTML = `✓ Great news, we deliver to ${z}! Delivery is $8, or <strong>free over $75</strong>. Next delivery: <strong>${DAY[first.getDay()]}</strong>. <a href="#shop">Start your order</a>`;
    } else if (n >= 33300 && n <= 33399 || n >= 33004 && n <= 33029) {
      r.classList.add('is-mid');
      r.innerHTML = `We deliver to ${z} on <strong>Saturdays</strong> for $14, or you can pick up in Coral Gables any bake day. <a href="#shop">Start your order</a>`;
    } else {
      r.classList.add('is-no');
      r.innerHTML = `We don't deliver to ${z} yet. Choose free pickup in Coral Gables, or <a href="#" data-open-pop>join the list</a> and we'll tell you when shipping launches.`;
    }
    try { localStorage.setItem('mesa_zip', z); } catch (_) {}
  });

  /* ---------- Catering menus + quote form ---------- */
  const panel = $('#menuPanel');
  function renderMenu(i) {
    const m = MENUS[i];
    panel.innerHTML = `<div class="menus__img"><img src="${img(m.img, 900)}" alt="${m.title}" loading="lazy"></div>
      <div class="menus__body"><h3>${m.title}</h3><p class="menus__from">${m.from}</p><ul class="menus__list">${m.items.map(x => `<li>${x}</li>`).join('')}</ul><a class="btn btn--clay" href="#quoteForm" data-pick-menu="${m.title}">Get a quote for this menu</a></div>`;
  }
  renderMenu(0);
  $('#menuTabs').addEventListener('click', e => {
    const t = e.target.closest('.mtab'); if (!t) return;
    $$('.mtab').forEach(b => { b.classList.toggle('is-on', b === t); b.setAttribute('aria-selected', b === t); });
    renderMenu(+t.dataset.menu);
    if (window.gsap) gsap.from('#menuPanel > *', { opacity: 0, y: 14, duration: .5, stagger: .08, ease: 'power3.out' });
  });

  const qf = $('#quoteForm');
  let qStep = 1;
  const showStep = n => {
    qStep = n;
    $$('.qstep', qf).forEach(s => s.classList.toggle('is-on', +s.dataset.step === n));
    $$('.quote__steps span', qf).forEach((s, i) => s.classList.toggle('is-on', i < n));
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
    $$('.qstep, .quote__head, .quote__trust', qf).forEach(x => x.style.display = 'none');
    $('.quote__done', qf).hidden = false;
  });
  document.addEventListener('click', e => {
    const pm = e.target.closest('[data-pick-menu]');
    if (pm) {
      const chip = $$('#eventChips .chip').find(c => c.textContent === 'Other');
      if (chip && !$('#eventChips .chip.is-on')) chip.classList.add('is-on');
      setTimeout(() => $('[name="date"]', qf)?.focus({ preventScroll: true }), 900);
      if (qStep === 1) showStep(2);
    }
  });

  /* ---------- Reviews slider ---------- */
  const track = $('#revTrack');
  const step = () => (track.querySelector('.review')?.offsetWidth || 300) + 22;
  $('#revNext').addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  $('#revPrev').addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));

  /* ---------- Gift card ---------- */
  let gcAmount = 75;
  $('#amounts').addEventListener('click', e => {
    const a = e.target.closest('.amt'); if (!a) return;
    $$('.amt').forEach(x => x.classList.toggle('is-on', x === a));
    gcAmount = +a.dataset.amt;
    $('#gcAmt').textContent = '$' + gcAmount;
    $('#gcBtnAmt').textContent = '$' + gcAmount;
    if (window.gsap) gsap.fromTo('#gcard', { rotateY: -12 }, { rotateY: 0, duration: .8, ease: 'elastic.out(1,.6)' });
  });
  $('#gcName').addEventListener('input', e => $('#gcTo').textContent = e.target.value.trim() || 'someone special');
  $('#gcNote').addEventListener('input', e => $('#gcMsg').textContent = e.target.value.trim() ? `“${e.target.value.trim()}”` : '“A little sweetness from our table to yours.”');
  $('#gcAdd').addEventListener('click', () => {
    const to = $('#gcName').value.trim();
    addToCart({ key: 'gc-' + Date.now(), name: `Digital Gift Card · $${gcAmount}`, variant: `${to ? 'For ' + to + ' · ' : ''}${$('#gcWhen').value}`, price: gcAmount, img: '1513201099705-a9746e1e201f', ticket: true });
  });
  const gcard = $('#gcard');
  if (matchMedia('(hover:hover)').matches) {
    gcard.parentElement.addEventListener('mousemove', e => {
      const r = gcard.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      gcard.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
    });
    gcard.parentElement.addEventListener('mouseleave', () => gcard.style.transform = '');
  }

  /* ---------- Cart ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('mesa_cart') || '[]'); } catch (_) {}
  let mode = 'pickup', dayIdx = 0, slot = '9:00 am';
  const SLOTS = { pickup: ['8:00 am', '9:00 am', '10:30 am', '12:00 pm', '1:30 pm'], delivery: ['8–10 am', '10–12 pm', '12–2 pm'] };
  const cartEl = $('#cart'), scrim = $('#scrim');
  const save = () => { try { localStorage.setItem('mesa_cart', JSON.stringify(cart)); } catch (_) {} };
  let lastFocus = null;
  function openCart() {
    lastFocus = document.activeElement;
    cartEl.classList.add('is-open'); scrim.classList.add('is-on'); cartEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; window.lenis?.stop();
    setTimeout(() => cartEl.focus({ preventScroll: true }), 300);
  }
  function closeCart() {
    cartEl.classList.remove('is-open'); scrim.classList.remove('is-on'); cartEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; window.lenis?.start();
    lastFocus?.focus?.({ preventScroll: true });
  }
  function addToCart(item, open = true) {
    const ex = cart.find(c => c.key === item.key);
    if (ex) ex.qty++; else cart.push({ ...item, qty: 1 });
    save(); renderCart();
    const cc = $('#cartCount'); cc.classList.remove('bump'); void cc.offsetWidth; cc.classList.add('bump');
    if (open) openCart(); else toast(`Added ${item.name}`);
  }
  function renderCart() {
    const count = cart.reduce((a, c) => a + c.qty, 0);
    const sub = cart.reduce((a, c) => a + c.qty * c.price, 0);
    $('#cartCount').textContent = count;
    $('#cartItems').textContent = `(${count})`;
    $('#cartSub').textContent = money(sub);
    cartEl.classList.toggle('is-empty', !cart.length);
    $('#cartEmpty').classList.toggle('is-on', !cart.length);
    $('#cartLines').innerHTML = cart.map((c, i) => `<li class="cline" data-i="${i}"><img src="${img(c.img, 200)}" alt=""><div><p class="cline__name">${c.name}</p><p class="cline__var">${c.variant || ''}</p><div class="qty"><button data-q="-1" aria-label="Decrease">−</button><span>${c.qty}</span><button data-q="1" aria-label="Increase">+</button></div></div><div class="cline__right"><span class="cline__price">${money(c.price * c.qty)}</span><button class="cline__rm" data-rm>Remove</button></div></li>`).join('');
    const bakeryOnly = cart.filter(c => !c.ticket).reduce((a, c) => a + c.qty * c.price, 0);
    const left = Math.max(0, FREE_AT - sub);
    $('#shipBar').style.width = Math.min(100, sub / FREE_AT * 100) + '%';
    $('#shipMsg').innerHTML = !cart.length ? `Free local delivery on orders over <strong>$${FREE_AT}</strong>` : left > 0 ? `You're <strong>${money(left)}</strong> away from <strong>free local delivery</strong>` : `🎉 You've unlocked <strong>free local delivery</strong>`;
    $('#cartWhen').style.display = cart.length && bakeryOnly > 0 ? '' : 'none';
    const inCart = new Set(cart.map(c => c.upsell));
    const ups = UPSELLS.filter(u => !inCart.has(u.id)).slice(0, 2);
    $('#upsell').style.display = ups.length ? '' : 'none';
    $('#upsellRow').innerHTML = ups.map(u => `<div class="ucard" data-u="${u.id}"><img src="${img(u.img, 300)}" alt="" loading="lazy"><div><strong>${u.name}</strong><span>${u.sub}</span></div><button>Add · $${u.price}</button></div>`).join('');
    renderDays();
  }
  function renderDays() {
    $('#days').innerHTML = days.map((d, i) => { const l = seedLeft(d); return `<button class="day${i === dayIdx ? ' is-on' : ''}${l < 8 ? ' is-low' : ''}" data-day="${i}">${DAY[d.getDay()].slice(0, 3)}<strong>${d.getDate()}</strong><em>${l < 8 ? l + ' left' : 'Open'}</em></button>`; }).join('');
    const sl = SLOTS[mode];
    if (!sl.includes(slot)) slot = sl[0];
    $('#slots').innerHTML = sl.map(s => `<button class="slot${s === slot ? ' is-on' : ''}" data-slot="${s}">${s}</button>`).join('');
  }
  $('#cartLines').addEventListener('click', e => {
    const li = e.target.closest('.cline'); if (!li) return;
    const i = +li.dataset.i;
    const q = e.target.closest('[data-q]');
    if (q) { cart[i].qty += +q.dataset.q; if (cart[i].qty < 1) cart.splice(i, 1); }
    if (e.target.closest('[data-rm]')) cart.splice(i, 1);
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
  $('#slots').addEventListener('click', e => { const b = e.target.closest('.slot'); if (!b) return; slot = b.dataset.slot; renderDays(); });
  $('#giftToggle').addEventListener('change', e => { $('#giftText').hidden = !e.target.checked; if (e.target.checked) $('#giftText').focus(); });
  $('#cartBtn').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  scrim.addEventListener('click', closeCart);
  document.addEventListener('click', e => { if (e.target.closest('[data-close-cart]')) closeCart(); });
  const goCheckout = () => {
    if (!cart.length) { toast('Your cart is empty'); return; }
    const d = days[dayIdx];
    toast(`Demo: checkout for ${mode} on ${DAY[d.getDay()].slice(0, 3)} ${MON[d.getMonth()]} ${d.getDate()} · ${slot}`);
  };
  $('#checkoutBtn').addEventListener('click', goCheckout);
  $$('.xpay').forEach(b => b.addEventListener('click', goCheckout));
  renderCart();

  /* ---------- Toast ---------- */
  let tt;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('is-on');
    clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2600);
  }

  /* ---------- Welcome popup (frequency-capped) ---------- */
  const pop = $('#pop');
  const LS = k => { try { return localStorage.getItem(k); } catch (_) { return null; } };
  const setLS = (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} };
  const force = /[?&]popup=1/.test(location.search);
  const canPop = () => force || (!LS('mesa_sub') && !(Date.now() - (+LS('mesa_pop') || 0) < 7 * 864e5));
  let popShown = false;
  function openPop() {
    if (popShown || !canPop() || cartEl.classList.contains('is-open') || document.body.classList.contains('notes-on')) return;
    popShown = true; pop.hidden = false; setLS('mesa_pop', Date.now()); window.lenis?.stop();
    setTimeout(() => $('#popEmail').focus({ preventScroll: true }), 400);
  }
  function closePop() { pop.hidden = true; window.lenis?.start(); }
  $('#popClose').addEventListener('click', closePop);
  $('#popNo').addEventListener('click', closePop);
  pop.addEventListener('click', e => { if (e.target === pop) closePop(); });
  setTimeout(openPop, force ? 800 : 22000);
  document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY < 8 && scrollY > 600) openPop(); });
  document.addEventListener('click', e => { if (e.target.closest('[data-open-pop]')) { e.preventDefault(); popShown = false; pop.hidden = false; window.lenis?.stop(); } });

  $$('[data-signup]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const inp = $('input[type=email]', f);
    if (!/^\S+@\S+\.\S+$/.test(inp.value)) { inp.classList.add('is-err'); inp.focus(); return; }
    setLS('mesa_sub', '1');
    f.innerHTML = `<p class="is-done">Bienvenido a la familia! Your code <strong>BIENVENIDO10</strong> is on its way to your inbox.</p>`;
    toast('You\'re in! Check your inbox for 10% off');
  }));

  /* ---------- Escape key ---------- */
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!pop.hidden) closePop();
    else if (cartEl.classList.contains('is-open')) closeCart();
    else if ($('#mmenu').classList.contains('is-open')) toggleMenu(false);
  });

  /* ---------- Header, menu, announcement, mobile bar ---------- */
  const header = $('#header'), mbar = $('#mbar');
  const onScroll = () => {
    const y = scrollY;
    header.classList.toggle('is-solid', y > 40 || $('#mmenu').classList.contains('is-open'));
    document.body.classList.toggle('past-hero', y > innerHeight * .8);
    const shop = $('#shop').getBoundingClientRect();
    mbar.classList.toggle('is-on', y > innerHeight * .7 && !(shop.top < innerHeight && shop.bottom > 0));
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = $('#burger'), mm = $('#mmenu');
  function toggleMenu(open) {
    mm.classList.toggle('is-open', open); burger.setAttribute('aria-expanded', open); mm.setAttribute('aria-hidden', !open);
    document.body.style.overflow = open ? 'hidden' : '';
    open ? window.lenis?.stop() : window.lenis?.start();
    onScroll();
  }
  burger.addEventListener('click', () => toggleMenu(!mm.classList.contains('is-open')));
  $$('a', mm).forEach(a => a.addEventListener('click', () => toggleMenu(false)));

  const ann = $$('#announceTrack p'); let ai = 0;
  setInterval(() => { ann[ai].classList.remove('is-on'); ai = (ai + 1) % ann.length; ann[ai].classList.add('is-on'); }, 4200);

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
    $('.notes-btn__txt', nb).textContent = on ? 'Hide design notes' : 'Why this layout?';
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });
  if (/[?&]notes=1/.test(location.search)) nb.click();

  /* ---------- Smooth scroll + motion ---------- */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const headerOffset = () => -(header.offsetHeight + 10);
  if (window.Lenis && !reduce) {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    window.lenis = lenis;
    if (window.gsap && window.ScrollTrigger) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
    }
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id === '#') { e.preventDefault(); return; }
    const t = $(id); if (!t) return;
    e.preventDefault();
    if (cartEl.classList.contains('is-open')) closeCart();
    if (window.lenis) window.lenis.scrollTo(t, { offset: id === '#top' ? 0 : headerOffset() });
    else window.scrollTo({ top: id === '#top' ? 0 : t.getBoundingClientRect().top + scrollY + headerOffset(), behavior: 'smooth' });
  });

  if (window.gsap && window.ScrollTrigger && !reduce) {
    gsap.registerPlugin(ScrollTrigger);
    document.documentElement.classList.add('js');
    gsap.from('.hero__title .line > span', { yPercent: 110, duration: 1.3, ease: 'power4.out', stagger: .12, delay: .15 });
    gsap.from('.hero .eyebrow, .hero__lead, .hero__ctas, .hero__batch', { opacity: 0, y: 24, duration: 1, ease: 'power3.out', stagger: .1, delay: .55 });
    gsap.from('.hero__trust li', { opacity: 0, y: 16, duration: .8, stagger: .08, delay: 1 });
    gsap.from('.hero__media img', { scale: 1.12, duration: 2.4, ease: 'power2.out' });
    gsap.to('.hero__media img', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.seasonal__bg img', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.seasonal', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.to('.join__bg img', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.join', start: 'top bottom', end: 'bottom top', scrub: true } });

    const rv = '.sec-head, .path, .bitem, .box__media, .box__panel > *:not(.box__list), .seasonal__copy > *, .seasonal__card, .step, .story__media, .story__copy > *, .menus, form.quote, .ecard, .review, .gift__preview, .gift__form > *, .insta__grid a, .acc details, .faq__grid > div:first-child, .join__inner > *, .zip__inner > *:not(.zip__result)';
    $$(rv).forEach(el => el.classList.add('rv'));
    ScrollTrigger.batch('.rv', {
      start: 'top 90%',
      once: true,
      onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: .08, overwrite: true })
    });
    $$('.story__stats strong').forEach(el => {
      const v = parseInt(el.textContent, 10); if (!v) return;
      const suf = el.textContent.replace(/[0-9]/g, '');
      const o = { n: 0 };
      ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(o, { n: v, duration: 1.6, ease: 'power2.out', onUpdate: () => el.textContent = Math.round(o.n) + suf }) });
    });
    addEventListener('load', () => ScrollTrigger.refresh());
  }
})();
