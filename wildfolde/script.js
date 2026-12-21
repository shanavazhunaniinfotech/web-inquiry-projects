/* Wildfolde — homepage concept v2 interactions */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);
  const CDN = 'https://cdn.shopify.com/s/files/1/0608/8900/6150/';
  const img = (p, w = 800) => `${CDN}${p}?width=${w}`;

  /* Real Wildfolde imagery (from wildfolde.co) */
  const I = {
    fiddle: 'collections/fiddle_me_this_bandana.png',
    trio: 'files/20_OFF_2_12053f74-b8a4-49ef-a844-b6b02e77ada9.jpg',
    honeyFlat: 'files/16.png',
    honeyLife: 'files/mountainheartsphotography_442of59_1b4dbff6-df56-4c83-839f-220d50573545.jpg',
    honeyModel: 'collections/mountainheartsphotography_445of59_e0e93de8-4bfe-4511-b1a7-37c85ef6557a.jpg',
    splitFlat: 'collections/Sept52025_a8f5bd90-7095-46be-8c31-4a977e9b349c.png',
    splitTaped: 'files/13.png',
    splitLife: 'files/20260825_174833.jpg',
    celestial: 'collections/7.png',
    tealModel: 'collections/mountainheartsphotography_424of59.jpg',
    tealTie: 'files/mountainheartsphotography_423of59.jpg',
    fireside: 'files/14_3e4d9146-40cb-4335-a402-fa964b3522ac.png',
    plaidBack: 'files/mountainheartsphotography_467of104.jpg',
    plaidSide: 'files/mountainheartsphotography_468of104.jpg',
    pinkFlannel: 'collections/Pink_Flannel_design-1_1_.pdf.png',
    greenFlannel: 'collections/IMG_6622-2.jpg',
    balm: 'collections/IMG_3033.jpg',
    hat: 'collections/retro-trucker-hat-moss-khaki-front-6728baec2464f.jpg',
    wrist: 'files/mountainheartsphotography_455of59.jpg',
    hair: 'files/rn-image_picker_lib_temp_b190b568-dfb5-454c-817b-d7e131e713b6.jpg',
    hairBand: 'files/IMG_5370.jpg',
    bag: 'files/Screenshot_20260215_091850_Instagram.jpg',
    pup: 'articles/WILDFOLDE_How_to_wear_89a76563-39af-4115-bf4f-2807e5e8d142.png',
    picnic: 'files/mountainheartsphotography_440of104.jpg',
    pocket: 'files/IMG_4599-2.jpg',
    field: 'files/summer_surrender_yellow_in_flower_field.jpg',
    deck: 'files/IMG_20260820_062956_602.jpg',
    group: 'files/mountainheartsphotography_420of104_ddedcafa-c857-41c6-adde-be268732f77d.jpg',
    groupWall: 'files/mountainheartsphotography_491of104_4e00df2e-8af0-40c4-8ba7-0918541fa76e.jpg',
    wall: 'files/mountainheartsphotography_448of59.jpg',
    tractor: 'files/IMG_4759.jpg',
    boots: 'files/IMG_4501-2.jpg',
    basket: 'files/IMG_5386.jpg',
    detail: 'files/IMG_20260828_064150_729.webp'
  };

  /* Catalogue — names partly from the live store, prices are placeholders */
  const P = {
    honey:     { name:'Honeybee Bloom Bandana', variant:'Magenta', cat:'bandanas', price:24, a:I.honeyFlat, b:I.honeyLife, flat:true, badge:'Best seller', rev:31 },
    fiddle:    { name:'Fiddle Me This Bandana', variant:'Dusty Sky', cat:'bandanas', price:24, a:I.fiddle, b:I.trio, flat:true, rev:19 },
    wildsplit: { name:'Wildflower Split', variant:'Olive / Cream', cat:'splits', price:28, a:I.splitFlat, b:I.splitLife, flat:true, badge:'2-in-1', rev:12 },
    celestial: { name:'Celestial Split', variant:'Special Edition', cat:'splits', price:30, a:I.celestial, b:I.tealModel, flat:true, badge:'New', rev:8 },
    fireside:  { name:'Fireside Plaid', variant:'Flannel', cat:'flannels', price:32, a:I.fireside, b:I.plaidBack, flat:true, badge:'Limited', rev:14 },
    pink:      { name:'Pink Flannel Plaid', variant:'Flannel', cat:'flannels', price:32, a:I.pinkFlannel, b:I.greenFlannel, flat:true, badge:'Limited', rev:9 },
    balm:      { name:'Muscle & Joint Balm', variant:'Outdoor essentials · 2 oz', cat:'care', price:18, a:I.balm, b:I.boots, rev:14 },
    hat:       { name:'Retro Trucker Hat', variant:'Moss / Khaki', cat:'care', price:34, a:I.hat, b:I.field, rev:7 },
    slide:     { name:'Bandana & Slide Bundle', variant:'Any print + slide', cat:'care', price:32, a:I.tealModel, b:I.tealTie, rev:5 }
  };
  Object.keys(P).forEach(k => P[k].id = k);
  const GRID = ['fiddle', 'wildsplit', 'celestial', 'fireside', 'pink', 'balm'];
  const BUNDLE = ['honey', 'fiddle', 'wildsplit', 'celestial', 'fireside', 'pink'];
  const star = '<svg><use href="#i-star"/></svg>';

  /* ---------- Header ---------- */
  const hdr = $('[data-header]');
  let ticking = false;
  const onScroll = () => { if (ticking) return; ticking = true; requestAnimationFrame(() => {
    const y = scrollY, on = hdr.classList.contains('is-scrolled');
    if (!on && y > 140) hdr.classList.add('is-scrolled'); else if (on && y < 16) hdr.classList.remove('is-scrolled');
    ticking = false; }); };
  addEventListener('scroll', onScroll, { passive:true }); onScroll();
  $('[data-menu-toggle]').addEventListener('click', e => { const o = hdr.classList.toggle('menu-open'); e.currentTarget.setAttribute('aria-expanded', o); });
  $$('[data-mobile-nav] a').forEach(a => a.addEventListener('click', () => hdr.classList.remove('menu-open')));
  const msgs = ['Free shipping on orders over $50', 'The Flannel Edit — limited run, no restocks', 'Bundle any 3 prints & save 15%', '1% of every sale goes to the planet'];
  let mi = 0; const rt = $('[data-rot-text]');
  const rot = d => { mi = (mi + d + msgs.length) % msgs.length; rt.classList.add('is-out'); setTimeout(() => { rt.textContent = msgs[mi]; rt.classList.remove('is-out'); }, 300); };
  $('[data-rot-next]').addEventListener('click', () => rot(1)); $('[data-rot-prev]').addEventListener('click', () => rot(-1));
  setInterval(() => rot(1), 4500);

  /* ---------- Shop the folds (accordion) ---------- */
  const FOLDS = [
    { t:'Bandanas', s:'25 prints', d:'The everyday hero. Soft, sturdy, double-sided cotton you\'ll reach for daily.', img:I.honeyModel, c:'#8d3b7b', th:[I.honeyFlat, I.fiddle, I.celestial] },
    { t:'Bandana Splits', s:'13 prints', d:'Two prints split on the diagonal — fold it one way or the other and get a whole new look.', img:I.splitLife, c:'#7a762f', th:[I.splitFlat, I.celestial] },
    { t:'Infinite Bandanas', s:'9 prints', d:'No knot, no slipping. A loop that goes from wrist to hair to neck in a second.', img:I.wrist, c:'#b87e2c', th:[I.fiddle, I.fireside] },
    { t:'Holiday Flannels', s:'Limited run', d:'Brushed flannel plaids for cold mornings and campfires. Small batch, no restocks.', img:I.greenFlannel, c:'#36543c', th:[I.pinkFlannel, I.fireside] },
    { t:'Special Edition', s:'5 prints', d:'Our most detailed artwork — moon phases, maple leaves, trail tracks and wild clover.', img:I.tealModel, c:'#2b4431', th:[I.celestial] },
    { t:'Balms & Hats', s:'Beyond the bandana', d:'Trail-ready balm for tired muscles and a trucker hat that has seen some miles.', img:I.hat, c:'#f9ac80', th:[I.balm, I.hat] }
  ];
  const acc = $('[data-accordion]');
  acc.innerHTML = FOLDS.map((f, i) => `<a href="#shop" class="acc ${i === 0 ? 'is-open' : ''}" style="--c:${f.c}" data-acc="${i}">
      <img src="${img(f.img, 1000)}" alt="${f.t}" loading="lazy"><span class="acc__tint"></span>
      <span class="acc__num"><svg><use href="#wf-emblem"/></svg></span>
      <span class="acc__vert">${f.t}</span>
      <div class="acc__body"><span class="mono">${f.s}</span><h3>${f.t}</h3><p>${f.d}</p>
        <div class="acc__thumbs">${f.th.map(t => `<img src="${img(t, 160)}" alt="" loading="lazy">`).join('')}</div>
        <span class="btn btn--limon btn--sm">Shop ${f.t} <svg><use href="#i-arrow"/></svg></span></div>
    </a>`).join('');
  const openAcc = el => $$('.acc', acc).forEach(a => a.classList.toggle('is-open', a === el));
  $$('.acc', acc).forEach(a => {
    a.addEventListener('mouseenter', () => { if (matchMedia('(hover:hover)').matches) openAcc(a); });
    a.addEventListener('click', e => { if (!a.classList.contains('is-open')) { e.preventDefault(); openAcc(a); } });
  });

  /* ---------- Best sellers ---------- */
  const grid = $('[data-products]');
  const card = (p, i) => `<article class="card" style="animation-delay:${i * 60}ms">
      <div class="card__media ${p.flat ? 'is-flat' : ''}">
        ${p.badge ? `<span class="card__badge pill ${p.badge === 'New' || p.badge === 'Limited' ? 'pill--berry' : 'pill--limon'}">${p.badge}</span>` : ''}
        <button class="card__fav" aria-label="Save ${p.name}"><svg><use href="#i-heart"/></svg></button>
        <img class="card__img1" src="${img(p.a, 700)}" alt="${p.name}" loading="lazy">
        <img class="card__img2" src="${img(p.b, 700)}" alt="${p.name} worn outdoors" loading="lazy">
        <button class="card__quick" data-add="${p.id}"><span>Quick add</span><span>${money(p.price)}</span></button>
      </div>
      <div class="card__info"><div><h3>${p.name}</h3><span class="variant">${p.variant}</span></div><span class="card__price">${money(p.price)}</span></div>
      <div class="card__rate"><span class="stars">${star.repeat(5)}</span> 5.0 (${p.rev})</div>
    </article>`;
  function renderGrid(f = 'all') {
    const list = f === 'all' ? GRID : Object.keys(P).filter(k => P[k].cat === f);
    grid.innerHTML = list.map((k, i) => card(P[k], i)).join('');
  }
  renderGrid();
  grid.addEventListener('click', e => { const f = e.target.closest('.card__fav'); if (f) { f.classList.toggle('is-on'); toast(f.classList.contains('is-on') ? 'Saved to your wishlist ♥' : 'Removed from wishlist'); } });
  const tabs = $('[data-tabs]'), ink = $('[data-tabs-ink]');
  const moveInk = b => { ink.style.left = b.offsetLeft + 'px'; ink.style.width = b.offsetWidth + 'px'; };
  $$('button', tabs).forEach(b => b.addEventListener('click', () => {
    $$('button', tabs).forEach(x => { x.classList.toggle('is-active', x === b); x.setAttribute('aria-selected', x === b); });
    moveInk(b); renderGrid(b.dataset.filter);
  }));
  const inkInit = () => moveInk($('button.is-active', tabs));
  addEventListener('load', inkInit); addEventListener('resize', inkInit); document.fonts && document.fonts.ready.then(inkInit); inkInit();
  $$('[data-filter-link]').forEach(a => a.addEventListener('click', () => { const b = $(`[data-filter="${a.dataset.filterLink}"]`); if (b) setTimeout(() => b.click(), 350); }));

  /* ---------- Ways to wear ---------- */
  const WAYS = [
    { t:'Neck scarf', s:'The classic', img:I.tealTie, steps:['Fold into a triangle, point down.', 'Drape around your neck, ends to the front.', 'Tie a small knot off to one side.'] },
    { t:'Hair wrap', s:'Good-hair-day saver', img:I.hair, steps:['Fold to a triangle, then roll into a wide band.', 'Wrap over your hair from the front.', 'Tie low at the nape and tuck the tails.'] },
    { t:'Ponytail tie', s:'Thirty seconds', img:I.hairBand, steps:['Roll the bandana into a thin strip.', 'Wrap around your hair tie twice.', 'Finish with a bow or a loose knot.'] },
    { t:'Wrist wrap', s:'Always on hand', img:I.wrist, steps:['Fold to a triangle and roll it thin.', 'Wrap around your wrist twice.', 'Double knot and tuck the ends under.'] },
    { t:'Cowboy front', s:'Sun & dust cover', img:I.plaidBack, steps:['Fold to a triangle.', 'Tie behind your neck, point in front.', 'Soak it first on hot days for a cool-down.'] },
    { t:'Bag tie', s:'Colour that travels', img:I.bag, steps:['Fold into a long band.', 'Loop it through your bag handle.', 'Knot once and let the tails swing.'] },
    { t:'Pup bandana', s:'Best-dressed at the trailhead', img:I.pup, steps:['Fold into a triangle.', 'Tie loosely around the collar.', 'Leave two fingers of room — always.'] },
    { t:'Back pocket', s:'Trail-ready flag', img:I.pocket, steps:['Fold in half, then in half again.', 'Tuck a corner into your back pocket.', 'Pull out to wipe, shade or wave.'] },
    { t:'Picnic cloth', s:'Snacks on a rock', img:I.picnic, steps:['Shake it out flat.', 'Lay it down on the rock, log or blanket.', 'Wrap leftovers or a gift in it after.'] },
    { t:'Basket liner', s:'Market days', img:I.basket, steps:['Lay it flat in your basket.', 'Let the corners hang over the sides.', 'Fill with flowers, bread or berries.'] }
  ];
  const track = $('[data-ways-track]');
  track.innerHTML = WAYS.map((w, i) => `<div class="way" data-way="${i}">
      <div class="way__inner">
        <div class="way__front"><img src="${img(w.img, 800)}" alt="${w.t} — how to wear a Wildfolde bandana" loading="lazy" draggable="false">
          <div class="way__label"><div><small>${w.s}</small><span class="hand">${w.t}</span></div><span class="way__flip" aria-hidden="true">+</span></div></div>
        <div class="way__back"><span class="hand">${w.t}</span><ol>${w.steps.map(s => `<li>${s}</li>`).join('')}</ol>
          <span class="mono">Works with every Wildfolde bandana</span><a href="#shop" class="btn btn--forest btn--sm">Shop bandanas <svg><use href="#i-arrow"/></svg></a></div>
      </div></div>`).join('');
  let moved = false;
  track.addEventListener('click', e => { if (moved) return; const w = e.target.closest('.way'); if (w && !e.target.closest('a')) w.classList.toggle('is-flipped'); });
  const step = () => (track.querySelector('.way').offsetWidth + 18);
  $('[data-ways-next]').addEventListener('click', () => track.scrollBy({ left:step(), behavior:'smooth' }));
  $('[data-ways-prev]').addEventListener('click', () => track.scrollBy({ left:-step(), behavior:'smooth' }));
  const bar = $('[data-ways-bar]');
  const prog = () => { const m = track.scrollWidth - track.clientWidth; bar.style.width = (10 + 90 * (m ? track.scrollLeft / m : 0)) + '%'; };
  track.addEventListener('scroll', prog, { passive:true });
  let down = false, sx = 0, sl = 0;
  track.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = track.scrollLeft; });
  addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 5) { moved = true; track.classList.add('is-drag'); } track.scrollLeft = sl - dx; });
  addEventListener('pointerup', () => { if (!down) return; down = false; track.classList.remove('is-drag'); setTimeout(() => moved = false, 50); });

  /* ---------- Countdown (placeholder date) ---------- */
  const target = new Date('2027-01-22T17:00:00Z').getTime();
  const tick = () => {
    const d = Math.max(0, target - Date.now()) / 1000;
    const v = { d:Math.floor(d / 86400), h:Math.floor(d % 86400 / 3600), m:Math.floor(d % 3600 / 60), s:Math.floor(d % 60) };
    Object.keys(v).forEach(k => $(`[data-cd="${k}"]`).textContent = String(v[k]).padStart(2, '0'));
  };
  tick(); setInterval(tick, 1000);

  /* ---------- Forms (Klaviyo placeholder) ---------- */
  $$('[data-klaviyo-form]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault(); f.parentElement.querySelector('[data-form-msg]').textContent = "You're in. Check your inbox for your welcome code ✺"; f.reset();
  }));

  /* ---------- Cart ---------- */
  const cart = { lines:[], gift:false };
  const FREE = 50, body = document.body;
  const openCart = () => { body.classList.add('cart-open'); $('[data-cart]').setAttribute('aria-hidden', 'false'); };
  const closeCart = () => { body.classList.remove('cart-open'); $('[data-cart]').setAttribute('aria-hidden', 'true'); };
  $$('[data-cart-open]').forEach(b => b.addEventListener('click', openCart));
  $$('[data-cart-close]').forEach(b => b.addEventListener('click', closeCart));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });
  function addLine(line) {
    const ex = cart.lines.find(l => l.key === line.key);
    if (ex) ex.qty++; else cart.lines.push({ qty:1, ...line });
    renderCart(); openCart();
    const cc = $('[data-cart-count]'); cc.classList.add('bump'); setTimeout(() => cc.classList.remove('bump'), 350);
  }
  const addProduct = id => { const p = P[id]; addLine({ key:id, id, name:p.name, variant:p.variant, price:p.price, pic:p.a }); };
  document.addEventListener('click', e => { const a = e.target.closest('[data-add]'); if (a) { e.preventDefault(); e.stopPropagation(); addProduct(a.dataset.add); } });
  function lineImg(l) {
    if (l.bundle) return `<div class="line__img line__img--stack">${l.bundle.map((k, i) => `<img src="${img(P[k].a, 160)}" alt="" style="left:${i * 14}%;top:${i * 14}%">`).join('')}</div>`;
    return `<div class="line__img"><img src="${img(l.pic, 200)}" alt=""></div>`;
  }
  function renderCart() {
    const L = cart.lines, count = L.reduce((s, l) => s + l.qty, 0);
    const sub = L.reduce((s, l) => s + l.price * l.qty, 0) + (cart.gift && count ? 4 : 0);
    const save = L.filter(l => l.bundle).reduce((s, l) => s + l.full * .15 * l.qty, 0);
    $('[data-cart-count]').textContent = count;
    $('[data-cart-items-label]').textContent = count + (count === 1 ? ' item' : ' items');
    $('[data-cart-subtotal]').textContent = money(sub);
    $('[data-cart-save]').hidden = !save; $('[data-cart-save-val]').textContent = '−' + money(save);
    const left = Math.max(0, FREE - sub);
    $('[data-ship-msg]').innerHTML = left > 0 ? `You're <b>${money(left)}</b> away from free shipping` : 'Nice — <b>free shipping</b> is on us ✺';
    $('[data-ship-bar]').style.width = Math.min(100, sub / FREE * 100) + '%';
    const b = $('[data-cart-body]');
    b.innerHTML = L.length ? L.map((l, i) => `<div class="line">${lineImg(l)}
        <div><h4>${l.name}</h4><small>${l.variant}</small><div class="qty"><button data-q="-1" data-i="${i}" aria-label="Decrease">−</button><span>${l.qty}</span><button data-q="1" data-i="${i}" aria-label="Increase">+</button></div></div>
        <div class="line__right"><b>${money(l.price * l.qty)}</b><button class="line__rm" data-rm="${i}">Remove</button></div></div>`).join('')
      : `<div class="cart__empty"><svg><use href="#wf-emblem"/></svg><p>Your bag is empty.</p><p class="mono">The world is wide — start somewhere.</p><a href="#shop" class="btn btn--forest btn--sm" data-cart-close>Shop bandanas</a></div>`;
    $$('[data-cart-close]', b).forEach(x => x.addEventListener('click', closeCart));
    renderUpsell();
  }
  $('[data-cart-body]').addEventListener('click', e => {
    const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]');
    if (q) { const l = cart.lines[+q.dataset.i]; l.qty += +q.dataset.q; if (l.qty < 1) cart.lines.splice(+q.dataset.i, 1); renderCart(); }
    if (rm) { cart.lines.splice(+rm.dataset.rm, 1); renderCart(); }
  });
  $('[data-gift]').addEventListener('change', e => { cart.gift = e.target.checked; renderCart(); });
  const UPS = ['balm', 'slide', 'hat', 'celestial', 'honey', 'wildsplit'];
  function renderUpsell() {
    const has = new Set(cart.lines.map(l => l.id));
    $('[data-upsell-track]').innerHTML = UPS.filter(k => !has.has(k)).slice(0, 5).map(k => { const p = P[k];
      return `<div class="up"><img src="${img(p.a, 160)}" alt="${p.name}"><div><b>${p.name}</b><small>${money(p.price)}</small><br><button data-add="${k}">+ Add</button></div></div>`; }).join('');
  }
  const ut = $('[data-upsell-track]');
  $('[data-upsell-next]').addEventListener('click', () => ut.scrollBy({ left:248 }));
  $('[data-upsell-prev]').addEventListener('click', () => ut.scrollBy({ left:-248 }));
  renderCart();

  /* ---------- Bundle builder ---------- */
  const picks = [];
  const opts = $('[data-bundle-opts]');
  opts.innerHTML = BUNDLE.map(k => `<button class="opt" data-pick="${k}"><img src="${img(P[k].a, 400)}" alt="${P[k].name}" loading="lazy"><i>+</i><span><b>${P[k].name.replace(' Bandana', '')}</b><small>${money(P[k].price)}</small></span></button>`).join('');
  opts.addEventListener('click', e => {
    const b = e.target.closest('[data-pick]'); if (!b) return;
    const k = b.dataset.pick, at = picks.indexOf(k);
    if (at > -1) picks.splice(at, 1);
    else if (picks.length >= 3) { toast('Your bundle is full — tap a print to swap it out'); return; }
    else picks.push(k);
    renderBundle();
  });
  $('[data-bundle-slots]').addEventListener('click', e => { const x = e.target.closest('[data-unpick]'); if (x) { picks.splice(+x.dataset.unpick, 1); renderBundle(); } });
  function renderBundle() {
    $('[data-bundle-slots]').innerHTML = [0, 1, 2].map(i => picks[i] ? `<div class="slot is-full"><img src="${img(P[picks[i]].a, 160)}" alt=""><button data-unpick="${i}" aria-label="Remove">✕</button></div>` : `<div class="slot">${i + 1}</div>`).join('');
    const full = picks.reduce((s, k) => s + P[k].price, 0), done = picks.length === 3;
    $('[data-bundle-was]').textContent = done ? money(full) : '';
    $('[data-bundle-total]').textContent = money(done ? full * .85 : full);
    $('[data-bundle-msg]').textContent = done ? `15% off unlocked — you save ${money(full * .15)}` : `Pick ${3 - picks.length} more to unlock 15% off`;
    $('[data-bundle-add]').disabled = !done;
    $$('[data-pick]').forEach(b => { const on = picks.includes(b.dataset.pick); b.classList.toggle('is-in', on); b.querySelector('i').textContent = on ? '✓' : '+'; });
    $$('[data-step]').forEach(s => s.classList.toggle('is-on', +s.dataset.step <= (done ? 2 : 1)));
  }
  renderBundle();
  $('[data-bundle-add]').addEventListener('click', () => {
    const full = picks.reduce((s, k) => s + P[k].price, 0);
    addLine({ key:'bundle-' + picks.join('-'), bundle:[...picks], name:'Bundle of 3', variant:picks.map(k => P[k].name.replace(' Bandana', '')).join(' · '), price:+(full * .85).toFixed(2), full });
    if ($('[data-bundle-gift]').checked && !cart.gift) { cart.gift = true; $('[data-gift]').checked = true; renderCart(); }
    picks.length = 0; renderBundle();
  });

  /* ---------- Reviews ---------- */
  const REV = [
    { t:'I absolutely love this!', n:'Katelin', p:'Base Balm', img:I.balm },
    { t:'Wore it on a 14-mile day, then straight to dinner. Softer after every wash and the colours haven\'t faded one bit.', n:'Jess R.', p:'Honeybee Bloom Bandana', img:I.honeyLife },
    { t:'Bought one. Then three more. My sister stole the teal one and honestly I\'m not even mad.', n:'Maya T.', p:'Celestial Split', img:I.tealModel },
    { t:'Double-sided means I never have to think about which way I fold it. And no scratchy tag — finally.', n:'Alana K.', p:'Wildflower Split', img:I.splitLife },
    { t:'The flannel is so cosy. It lived around my neck from October to March.', n:'Sam W.', p:'Fireside Plaid', img:I.plaidSide }
  ];
  let ri = 0; const rc = $('[data-rev-card]'), rimg = $('[data-rev-img]');
  function showRev(i) {
    ri = (i + REV.length) % REV.length; const r = REV[ri];
    rc.classList.add('is-swap'); rimg.classList.add('is-swap');
    setTimeout(() => {
      $('[data-rev-text]').textContent = '“' + r.t + '”'; $('[data-rev-name]').textContent = r.n; $('[data-rev-prod]').textContent = 'Reviewed: ' + r.p;
      $('[data-rev-count]').textContent = `${ri + 1} / ${REV.length}`;
      const pre = new Image(); pre.onload = () => { rimg.src = pre.src; rimg.alt = r.p; rimg.classList.remove('is-swap'); }; pre.src = img(r.img, 900);
      rc.classList.remove('is-swap');
    }, 300);
  }
  $('[data-rev-next]').addEventListener('click', () => showRev(ri + 1));
  $('[data-rev-prev]').addEventListener('click', () => showRev(ri - 1));
  showRev(0);
  let revTimer = setInterval(() => showRev(ri + 1), 7000);
  $('.reviews').addEventListener('mouseenter', () => clearInterval(revTimer));

  /* ---------- UGC rails ---------- */
  const R1 = [I.boots, I.groupWall, I.tractor, I.plaidSide, I.deck, I.hairBand, I.field, I.wall];
  const R2 = [I.group, I.picnic, I.detail, I.honeyLife, I.basket, I.plaidBack, I.splitLife, I.hair];
  const handles = ['@trailwithtess', '@vt.wildflower', '@campnotes', '@sunday.sam', '@highmeadow', '@firesidefolk', '@offthemap.k', '@greenmtn.gal'];
  const rail = (arr, el) => { const h = arr.map((p, i) => `<a href="#" class="shot" style="--r:${[-3, 2, -1.5, 3, -2.5, 1.5, -1, 2.5][i % 8]}deg"><img src="${img(p, 600)}" alt="Customer photo wearing a Wildfolde bandana" loading="lazy"><span><svg><use href="#i-ig"/></svg>${handles[i % handles.length]}</span></a>`).join(''); el.innerHTML = h + h; };
  rail(R1, $('[data-ugc-rail="1"]')); rail(R2, $('[data-ugc-rail="2"]'));

  /* ---------- Misc ---------- */
  let tt;
  function toast(t) { const el = $('[data-toast]'); el.textContent = t; el.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('is-on'), 2400); }
  $('[data-to-top]').addEventListener('click', e => { e.preventDefault(); scrollTo({ top:0, behavior:'smooth' }); });

  const rv = $$('.sec-head, .trust__list, .accordion, .shop__grid, .ways__head, .drop__grid, .bundle__card, .story__statement, .story__grid, .values, .reviews__grid, .ugc__head, .news__card');
  rv.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { threshold:.1 });
  rv.forEach(el => io.observe(el));
})();
