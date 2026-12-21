/* Wildfolde — homepage concept · Version 2 ("The Unfold") */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const CDN = 'https://cdn.shopify.com/s/files/1/0608/8900/6150/';
  const img = (p, w = 800) => `${CDN}${p}?width=${w}`;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desktop = () => innerWidth > 900;

  /* Real Wildfolde imagery (from wildfolde.co) */
  const I = {
    fiddle: 'collections/fiddle_me_this_bandana.png',
    trio: 'files/20_OFF_2_12053f74-b8a4-49ef-a844-b6b02e77ada9.jpg',
    honeyFlat: 'files/16.png',
    honeyLife: 'files/mountainheartsphotography_442of59_1b4dbff6-df56-4c83-839f-220d50573545.jpg',
    honeyModel: 'collections/mountainheartsphotography_445of59_e0e93de8-4bfe-4511-b1a7-37c85ef6557a.jpg',
    splitFlat: 'collections/Sept52025_a8f5bd90-7095-46be-8c31-4a977e9b349c.png',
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
    honey:     { name:'Honeybee Bloom Bandana', variant:'Magenta', cat:'bandanas', price:24, a:I.honeyFlat, b:I.honeyLife, flat:true, badge:'#1 Best seller', tint:'#efc6e2', note:'Sunflowers, honeycomb and wild clover on deep magenta.' },
    fiddle:    { name:'Fiddle Me This Bandana', variant:'Dusty Sky', cat:'bandanas', price:24, a:I.fiddle, b:I.trio, flat:true, tint:'#d3dbea', note:'Curled fiddlehead ferns on a soft dusty blue.' },
    wildsplit: { name:'Wildflower Split', variant:'Olive / Cream', cat:'splits', price:28, a:I.splitFlat, b:I.splitLife, flat:true, badge:'2-in-1', tint:'#e6e2b6', note:'Two prints in one — fold it olive or fold it cream.' },
    celestial: { name:'Celestial Split', variant:'Special Edition', cat:'splits', price:30, a:I.celestial, b:I.tealModel, flat:true, badge:'New', tint:'#bfe1de', note:'Moon phases, maple leaves and trail tracks.' },
    fireside:  { name:'Fireside Plaid', variant:'Flannel', cat:'flannels', price:32, a:I.fireside, b:I.plaidBack, flat:true, badge:'Limited', tint:'#f8cba6', note:'Brushed flannel in campfire orange. Small batch.' },
    pink:      { name:'Pink Flannel Plaid', variant:'Flannel', cat:'flannels', price:32, a:I.pinkFlannel, b:I.greenFlannel, flat:true, badge:'Limited', tint:'#f1c4de', note:'Berry-pink plaid, soft from the very first wear.' },
    balm:      { name:'Muscle & Joint Balm', variant:'Outdoor essentials · 2 oz', cat:'care', price:18, a:I.balm, b:I.boots, tint:'#d8e3cc', note:'For tired legs after long trails.' },
    hat:       { name:'Retro Trucker Hat', variant:'Moss / Khaki', cat:'care', price:34, a:I.hat, b:I.field, tint:'#e1e1bd', note:'A trucker hat that has seen some miles.' },
    slide:     { name:'Bandana & Slide Bundle', variant:'Any print + slide', cat:'care', price:32, a:I.tealModel, b:I.tealTie, tint:'#cfe0d6', note:'Your favourite print with a slide to wear it easy.' }
  };
  Object.keys(P).forEach(k => P[k].id = k);
  const LIST = ['honey', 'fiddle', 'wildsplit', 'celestial', 'fireside', 'pink', 'balm', 'hat'];
  const BUNDLE = ['honey', 'fiddle', 'wildsplit', 'celestial', 'fireside', 'pink'];

  /* ---------- Intro ---------- */
  const intro = $('[data-intro]');
  const endIntro = () => { intro.classList.add('is-done'); document.body.classList.remove('is-loading'); setTimeout(() => intro.remove(), 1100); };
  if (reduced) endIntro(); else setTimeout(endIntro, 1500);

  /* ---------- Cursor ---------- */
  const cur = $('[data-cursor]'), curL = $('[data-cursor-label]');
  let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; cur.classList.add('is-on'); });
    document.addEventListener('pointerleave', () => cur.classList.remove('is-on'));
    document.addEventListener('pointerover', e => {
      const t = e.target.closest('[data-cur]');
      cur.classList.toggle('is-big', !!t); curL.textContent = t ? t.dataset.cur : '';
    });
    (function loop() { cx = lerp(cx, tx, .2); cy = lerp(cy, ty, .2); cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
  }

  /* ---------- Menu ---------- */
  const menuBtn = $('[data-menu-open]');
  const setMenu = on => { document.body.classList.toggle('menu-open', on); menuBtn.setAttribute('aria-expanded', on); $('[data-menu]').setAttribute('aria-hidden', !on); menuBtn.querySelector('b').textContent = on ? 'Close' : 'Menu'; };
  menuBtn.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  const prev = $('[data-menu-preview]');
  $$('[data-menu] a').forEach(a => {
    a.addEventListener('mouseenter', () => { if (a.dataset.menuImg) { prev.style.opacity = 0; setTimeout(() => { prev.src = img(a.dataset.menuImg, 900); prev.style.opacity = 1; }, 180); } });
    a.addEventListener('click', () => setMenu(false));
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { setMenu(false); closeCart(); } });

  /* ---------- Tapes ---------- */
  const TAPE = [['i-cotton', '100% cotton'], ['i-double', 'Double-sided prints'], ['i-tag', 'Tag-free & sensory friendly'], ['i-planet', '1% for the Planet'], ['i-ship', 'Free shipping over $50'], ['i-cotton', '95 GSM breathable weave']];
  const tapeHTML = TAPE.map(([i, t]) => `<span><svg><use href="#${i}"/></svg>${t}<svg class="tm"><use href="#wf-emblem"/></svg></span>`).join('');
  $$('[data-tape]').forEach(el => el.innerHTML = tapeHTML + tapeHTML);

  /* ---------- Collections (horizontal) ---------- */
  const FOLDS = [
    { t:'Bandanas', s:'25 prints', d:'The everyday hero. Soft, sturdy, double-sided cotton.', img:I.honeyModel, c:'#8d3b7b' },
    { t:'Bandana Splits', s:'13 prints', d:'Two prints split on the diagonal — fold it one way or the other.', img:I.splitLife, c:'#7a762f' },
    { t:'Infinite Bandanas', s:'9 prints', d:'No knot, no slipping. A loop from wrist to hair to neck.', img:I.wrist, c:'#b87e2c' },
    { t:'Holiday Flannels', s:'Limited run', d:'Brushed flannel plaids for cold mornings and campfires.', img:I.greenFlannel, c:'#36543c' },
    { t:'Special Edition', s:'5 prints', d:'Moon phases, maple leaves, trail tracks and wild clover.', img:I.tealModel, c:'#f0d64a', ct:'#2a231d' },
    { t:'Balms & Hats', s:'Beyond the bandana', d:'Trail-ready balm and a trucker hat that has seen some miles.', img:I.hat, c:'#f9ac80', ct:'#2a231d' }
  ];
  const track = $('[data-hz-track]');
  track.insertAdjacentHTML('beforeend', FOLDS.map(f => `<a href="#prints" class="col" data-cur="Shop" style="--c:${f.c};--ct:${f.ct || '#f7e6c8'}">
      <img src="${img(f.img, 900)}" alt="${f.t}" loading="lazy" draggable="false">
      <span class="col__tag">${f.s}</span>
      <div class="col__body"><div><h3>${f.t}</h3><p>${f.d}</p></div><span class="col__go"><svg><use href="#i-arrow"/></svg></span></div>
    </a>`).join('') + `<a href="#prints" class="col col--all" data-cur="Shop"><svg class="col__mark"><use href="#wf-emblem"/></svg><h3>See every<span class="hand">print we make</span></h3><span class="btn btn--limon">Shop all <svg><use href="#i-arrow"/></svg></span></a>`);
  const hz = $('[data-hz]'), hzBar = $('[data-hz-bar]');
  let hzMax = 0;
  function sizeHz() {
    if (!desktop()) { hz.style.height = ''; track.style.transform = ''; return; }
    hzMax = Math.max(0, track.scrollWidth - innerWidth);
    hz.style.height = (hzMax + innerHeight) + 'px';
  }

  /* ---------- Print index ---------- */
  const list = $('[data-index-list]');
  let pvId = null;
  function setPreview(id) {
    if (id === pvId) return; pvId = id; const p = P[id];
    const flat = $('[data-pv-flat]'), life = $('[data-pv-life]');
    flat.classList.add('is-swap');
    setTimeout(() => {
      flat.src = img(p.a, 900); flat.alt = p.name; flat.classList.toggle('is-photo', !p.flat);
      life.src = img(p.b, 500); life.alt = p.name + ' worn outdoors';
      flat.classList.remove('is-swap');
    }, 220);
    $('[data-pv-stage]').style.setProperty('--pv', p.tint);
    $('[data-pv-name]').textContent = p.name; $('[data-pv-note]').textContent = p.note;
    $('[data-pv-price]').textContent = '· ' + money(p.price); $('[data-pv-badge]').textContent = p.badge || '';
    $('[data-pv-add]').dataset.add = id;
    $$('.row', list).forEach(r => r.classList.toggle('is-on', r.dataset.id === id));
  }
  function renderList(f = 'all') {
    const ids = f === 'all' ? LIST : Object.keys(P).filter(k => P[k].cat === f);
    list.innerHTML = ids.map((k, i) => { const p = P[k];
      return `<li class="row" data-id="${k}" style="--rc:${p.tint};animation-delay:${i * 50}ms">
        <span class="row__thumb ${p.flat ? 'is-flat' : ''}"><img src="${img(p.a, 200)}" alt="" loading="lazy"></span>
        <span class="row__name">${p.name}<small>${p.variant}${p.badge ? ' · ' + p.badge : ''}</small></span>
        <span class="row__price">${money(p.price)}</span>
        <button class="row__add" data-add="${k}" aria-label="Add ${p.name} to bag">+</button></li>`; }).join('');
    pvId = null; setPreview(ids[0]);
  }
  list.addEventListener('mouseover', e => { const r = e.target.closest('.row'); if (r) setPreview(r.dataset.id); });
  list.addEventListener('click', e => { const r = e.target.closest('.row'); if (r && !e.target.closest('[data-add]')) setPreview(r.dataset.id); });
  $$('[data-filter]').forEach(b => b.addEventListener('click', () => { $$('[data-filter]').forEach(x => x.classList.toggle('is-on', x === b)); renderList(b.dataset.filter); }));
  renderList();

  /* ---------- Ways dial ---------- */
  const WAYS = [
    { t:'Neck scarf', s:'The classic', img:I.tealTie, steps:['Fold into a triangle, point down.', 'Drape around your neck, ends to the front.', 'Tie a small knot off to one side.'] },
    { t:'Hair wrap', s:'Good-hair-day saver', img:I.hair, steps:['Fold to a triangle, then roll into a wide band.', 'Wrap over your hair from the front.', 'Tie low at the nape and tuck the tails.'] },
    { t:'Ponytail tie', s:'Thirty seconds', img:I.hairBand, steps:['Roll the bandana into a thin strip.', 'Wrap around your hair tie twice.', 'Finish with a bow or a loose knot.'] },
    { t:'Wrist wrap', s:'Always on hand', img:I.wrist, steps:['Fold to a triangle and roll it thin.', 'Wrap around your wrist twice.', 'Double knot and tuck the ends under.'] },
    { t:'Cowboy front', s:'Sun & dust cover', img:I.plaidBack, steps:['Fold to a triangle.', 'Tie behind your neck, point in front.', 'Soak it first on hot days for a cool-down.'] },
    { t:'Bag tie', s:'Colour that travels', img:I.bag, steps:['Fold into a long band.', 'Loop it through your bag handle.', 'Knot once and let the tails swing.'] },
    { t:'Pup bandana', s:'Best-dressed at the trailhead', img:I.pup, steps:['Fold into a triangle.', 'Tie loosely around the collar.', 'Leave two fingers of room — always.'] },
    { t:'Back pocket', s:'Trail-ready flag', img:I.pocket, steps:['Fold in half, then in half again.', 'Tuck a corner into your back pocket.', 'Pull out to wipe, shade or wave.'] },
    { t:'Picnic cloth', s:'Snacks on a rock', img:I.picnic, steps:['Shake it out flat.', 'Lay it on the rock, log or blanket.', 'Wrap leftovers or a gift in it after.'] },
    { t:'Basket liner', s:'Market days', img:I.basket, steps:['Lay it flat in your basket.', 'Let the corners hang over the sides.', 'Fill with flowers, bread or berries.'] }
  ];
  const chip = (w, i) => `<li><button data-way="${i}"><img src="${img(w.img, 120)}" alt="" loading="lazy"><span>${w.t}</span></button></li>`;
  $('[data-chips="l"]').innerHTML = WAYS.slice(0, 5).map((w, i) => chip(w, i)).join('');
  $('[data-chips="r"]').innerHTML = WAYS.slice(5).map((w, i) => chip(w, i + 5)).join('');
  const dA = $('[data-dial-img]'), dB = $('[data-dial-img2]'), card = $('[data-dial-card]');
  let wi = -1, front = dA, dialTimer;
  function setWay(i) {
    if (i === wi) return; wi = i; const w = WAYS[i];
    const back = front === dA ? dB : dA;
    back.onload = () => { back.classList.remove('is-out'); front.classList.add('is-out'); front = back; };
    back.src = img(w.img, 1000); back.alt = w.t + ' — how to wear a Wildfolde bandana';
    card.classList.add('is-swap');
    setTimeout(() => {
      $('[data-dial-sub]').textContent = w.s; $('[data-dial-title]').textContent = w.t;
      $('[data-dial-steps]').innerHTML = w.steps.map(s => `<li>${s}</li>`).join('');
      card.classList.remove('is-swap');
    }, 260);
    $$('[data-way]').forEach(b => b.classList.toggle('is-on', +b.dataset.way === i));
  }
  dA.src = img(WAYS[0].img, 1000); dA.classList.remove('is-out'); wi = -1; setWay(0);
  $$('[data-way]').forEach(b => b.addEventListener('click', () => { clearInterval(dialTimer); setWay(+b.dataset.way); }));
  dialTimer = setInterval(() => setWay((wi + 1) % WAYS.length), 5000);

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
    e.preventDefault(); f.parentElement.querySelector('[data-form-msg]').textContent = "You're in — check your inbox for your welcome code ✺"; f.reset();
  }));

  /* ---------- Cart ---------- */
  const cart = { lines:[], gift:false };
  const FREE = 50, body = document.body;
  function openCart() { body.classList.add('cart-open'); $('[data-cart]').setAttribute('aria-hidden', 'false'); }
  function closeCart() { body.classList.remove('cart-open'); $('[data-cart]').setAttribute('aria-hidden', 'true'); }
  $$('[data-cart-open]').forEach(b => b.addEventListener('click', openCart));
  $$('[data-cart-close]').forEach(b => b.addEventListener('click', closeCart));
  function addLine(line) {
    const ex = cart.lines.find(l => l.key === line.key);
    if (ex) ex.qty++; else cart.lines.push({ qty:1, ...line });
    renderCart(); openCart();
    const cc = $('[data-cart-count]'); cc.classList.add('bump'); setTimeout(() => cc.classList.remove('bump'), 350);
  }
  const addProduct = id => { const p = P[id]; addLine({ key:id, id, name:p.name, variant:p.variant, price:p.price, pic:p.a }); };
  document.addEventListener('click', e => { const a = e.target.closest('[data-add]'); if (a) { e.preventDefault(); e.stopPropagation(); addProduct(a.dataset.add); } });
  function lineImg(l) {
    if (l.bundle) return `<div class="line__img line__img--stack">${l.bundle.map((k, i) => `<img src="${img(P[k].a, 160)}" alt="" style="left:${i * 16}%;top:${i * 16}%">`).join('')}</div>`;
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
      : `<div class="cart__empty"><svg><use href="#wf-emblem"/></svg><p>Your bag is empty.</p><p class="mono">The world is wide — start somewhere.</p><a href="#prints" class="btn btn--forest" data-close-link>Shop bandanas</a></div>`;
    const cl = $('[data-close-link]', b); if (cl) cl.addEventListener('click', closeCart);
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

  /* ---------- Bundle stack ---------- */
  const picks = [];
  $('[data-swatches]').innerHTML = BUNDLE.map(k => `<button class="sw" data-pick="${k}"><span class="sw__img"><img src="${img(P[k].a, 300)}" alt="" loading="lazy"></span><b>${P[k].name.replace(' Bandana', '')}</b><small>${money(P[k].price)}</small></button>`).join('');
  $('[data-swatches]').addEventListener('click', e => {
    const b = e.target.closest('[data-pick]'); if (!b) return;
    const k = b.dataset.pick, at = picks.indexOf(k);
    if (at > -1) picks.splice(at, 1);
    else if (picks.length >= 3) { toast('Your bundle is full — tap a fold to swap it out'); return; }
    else picks.push(k);
    renderBundle();
  });
  $$('[data-fold]').forEach(f => f.addEventListener('click', () => { const i = +f.dataset.fold; if (picks[i]) { picks.splice(i, 1); renderBundle(); } }));
  const foldLabels = ['pick one', 'pick two', 'pick three'];
  function renderBundle() {
    $$('[data-fold]').forEach((f, i) => {
      const k = picks[i], cur = f.dataset.k || '';
      if ((k || '') === cur) return;
      f.dataset.k = k || '';
      f.classList.toggle('is-full', !!k);
      f.innerHTML = k ? `<img class="${P[k].flat ? 'is-flat' : ''}" src="${img(P[k].a, 600)}" alt="${P[k].name}">` : `<span class="hand">${foldLabels[i]}</span>`;
    });
    const full = picks.reduce((s, k) => s + P[k].price, 0), done = picks.length === 3;
    $('[data-bundle-was]').textContent = done ? money(full) : '';
    $('[data-bundle-total]').textContent = money(done ? full * .85 : full);
    $('[data-bundle-msg]').textContent = done ? `15% off unlocked — you save ${money(full * .15)}` : `Pick ${3 - picks.length} more to unlock 15% off`;
    $('[data-bundle-add]').disabled = !done;
    $$('[data-pick]').forEach(b => b.classList.toggle('is-in', picks.includes(b.dataset.pick)));
  }
  renderBundle();
  $('[data-bundle-add]').addEventListener('click', () => {
    const full = picks.reduce((s, k) => s + P[k].price, 0);
    addLine({ key:'bundle-' + picks.join('-'), bundle:[...picks], name:'Bundle of 3', variant:picks.map(k => P[k].name.replace(' Bandana', '')).join(' · '), price:+(full * .85).toFixed(2), full });
    if ($('[data-bundle-gift]').checked && !cart.gift) { cart.gift = true; $('[data-gift]').checked = true; renderCart(); }
    picks.length = 0; renderBundle();
  });

  /* ---------- Story: word-by-word read ---------- */
  const read = $('[data-read]');
  const HL = ['bandanas', 'good', 'multitudes:', 'wild.', 'rooted.'];
  read.innerHTML = read.textContent.trim().split(/\s+/).map(w => `<span class="${HL.includes(w.toLowerCase().replace(/[—,]/g, '')) ? 'hl' : ''}">${w}</span>`).join(' ');
  const words = $$('span', read);

  /* ---------- Reviews ---------- */
  const REV = [
    { t:'I absolutely love this!', n:'Katelin', p:'Base Balm', img:I.balm, cap:'trail-ready' },
    { t:'Wore it on a 14-mile day, then straight to dinner. Softer after every wash and the colours haven\'t faded one bit.', n:'Jess R.', p:'Honeybee Bloom Bandana', img:I.honeyLife, cap:'14 miles in' },
    { t:'Bought one. Then three more. My sister stole the teal one and honestly I\'m not even mad.', n:'Maya T.', p:'Celestial Split', img:I.tealModel, cap:'the stolen one' },
    { t:'Double-sided means I never have to think about which way I fold it. And no scratchy tag — finally.', n:'Alana K.', p:'Wildflower Split', img:I.splitLife, cap:'gym bag staple' },
    { t:'The flannel is so cosy. It lived around my neck from October to March.', n:'Sam W.', p:'Fireside Plaid', img:I.plaidSide, cap:'october to march' }
  ];
  const ROT = [-4, 5, -8, 3, 9];
  const photos = $('[data-rev-photos]');
  photos.innerHTML = REV.map((r, i) => `<figure class="pol" data-pol="${i}" style="--rot:${ROT[i]}"><img src="${img(r.img, 700)}" alt="${r.p}" loading="lazy"><figcaption class="hand">${r.cap}</figcaption></figure>`).join('');
  $('[data-rev-dots]').innerHTML = REV.map((_, i) => `<button data-dot="${i}" aria-label="Review ${i + 1}"></button>`).join('');
  let ri = 0, busy = false;
  function layoutPol() { $$('.pol', photos).forEach((el, i) => el.style.setProperty('--k', (i - ri + REV.length) % REV.length)); }
  function showRev(i, fly) {
    if (busy) return; busy = true;
    const next = (i + REV.length) % REV.length, q = $('[data-rev-card]');
    const top = $(`[data-pol="${ri}"]`);
    if (fly) top.classList.add('is-gone');
    q.classList.add('is-swap');
    setTimeout(() => {
      ri = next; layoutPol(); top.classList.remove('is-gone');
      const r = REV[ri];
      $('[data-rev-text]').textContent = r.t; $('[data-rev-name]').textContent = r.n; $('[data-rev-prod]').textContent = 'Reviewed: ' + r.p;
      $$('[data-dot]').forEach(d => d.classList.toggle('is-on', +d.dataset.dot === ri));
      q.classList.remove('is-swap'); busy = false;
    }, fly ? 420 : 280);
  }
  layoutPol();
  { const r = REV[0]; $('[data-rev-text]').textContent = r.t; $('[data-rev-name]').textContent = r.n; $('[data-rev-prod]').textContent = 'Reviewed: ' + r.p; $('[data-dot="0"]').classList.add('is-on'); }
  $('[data-rev-next]').addEventListener('click', () => showRev(ri + 1, true));
  $('[data-rev-prev]').addEventListener('click', () => showRev(ri - 1, false));
  photos.addEventListener('click', () => showRev(ri + 1, true));
  photos.dataset.cur = 'Next';
  $('[data-rev-dots]').addEventListener('click', e => { const d = e.target.closest('[data-dot]'); if (d && +d.dataset.dot !== ri) showRev(+d.dataset.dot, false); });

  /* ---------- UGC wall ---------- */
  const SNAPS = [
    [I.groupWall, 2, 2, 270, -6, 1.2, .10], [I.boots, 22, 0, 210, 4, 1.25, -.06], [I.tractor, 38, 4, 230, -3, 1, .12], [I.deck, 60, 1, 250, 5, 1, -.08], [I.hairBand, 81, 3, 220, -5, 1.25, .08],
    [I.plaidSide, 0, 36, 230, 3, 1.25, -.1], [I.field, 17, 33, 260, -4, .8, .06], [I.wall, 66, 33, 230, 6, 1.25, -.06], [I.picnic, 82, 38, 240, -3, 1, .1],
    [I.group, 5, 66, 280, 5, .8, .05], [I.detail, 30, 62, 210, -7, 1, -.1], [I.honeyLife, 54, 64, 220, 4, 1.15, .08], [I.basket, 76, 68, 250, -4, .9, -.05]
  ];
  const handles = ['@trailwithtess', '@vt.wildflower', '@campnotes', '@sunday.sam', '@highmeadow', '@firesidefolk', '@offthemap.k', '@greenmtn.gal'];
  $('[data-wall]').insertAdjacentHTML('beforeend', SNAPS.map(([p, l, t, w, r, ar, sp], i) =>
    `<a href="#" class="snap" data-cur="View" data-speed="${sp}" style="left:${l}%;top:${t}%;--w:${w}px;--r:${r}deg;--ar:${1 / ar}"><div><img src="${img(p, 600)}" alt="Customer photo wearing a Wildfolde bandana" loading="lazy"></div><span>${handles[i % handles.length]}</span></a>`).join(''));
  const snaps = $$('.snap');

  /* ---------- Scroll engine ---------- */
  const unfold = $('[data-unfold]'), frame = $('[data-unfold-frame]'), uimg = $('[data-unfold-img]'), copy = $('[data-unfold-copy]');
  const nav = $('[data-nav]');
  const darkEls = $$('[data-dark], section, footer');
  const parallax = $$('[data-parallax]');
  let S1 = 0, lastY = scrollY;
  function sizeUnfold() {
    S1 = Math.max(innerWidth, innerHeight) * 1.02;
    frame.style.width = frame.style.height = S1 + 'px';
    uimg.style.width = uimg.style.height = (S1 * Math.SQRT2) + 'px';
  }
  if (reduced) unfold.classList.add('unfold--static');

  function frameUpdate() {
    const vh = innerHeight, vw = innerWidth, y = scrollY;
    /* Unfold */
    let p = 1;
    if (!reduced) { const r = unfold.getBoundingClientRect(); p = clamp(-r.top / (r.height - vh)); }
    const e = ease(clamp(p / .72));
    const s0 = desktop() ? Math.min(vw * .36, vh * .5) : Math.min(vw * .6, vh * .4);
    const s = lerp(s0, S1, e), k = s / S1, rot = 45 * (1 - e), rad = rot * Math.PI / 180;
    const f = (Math.cos(rad) + Math.sin(rad)) / Math.SQRT2;
    frame.style.transform = `translate(-50%,-50%) rotate(${rot}deg) scale(${k})`;
    frame.style.setProperty('--r', rot + 'deg');
    frame.style.borderRadius = (28 * (1 - e) / Math.max(k, .01)) + 'px';
    uimg.style.transform = `translate(-50%,-50%) rotate(${-rot}deg) scale(${f})`;
    unfold.style.setProperty('--wp', e);
    unfold.style.setProperty('--wo', clamp(1 - e * 1.7));
    unfold.style.setProperty('--fo', clamp(1 - e * 1.5));
    unfold.style.setProperty('--zs', lerp(1.3, 1, e));
    unfold.style.setProperty('--sh', clamp((p - .4) / .3));
    const co = clamp((p - .55) / .25);
    unfold.style.setProperty('--co', co); copy.classList.toggle('is-live', co > .5);
    unfold.style.setProperty('--ho', clamp(1 - p * 6));

    /* Horizontal */
    if (desktop() && hzMax) {
      const r = hz.getBoundingClientRect(), q = clamp(-r.top / (r.height - vh));
      track.style.transform = `translate3d(${-q * hzMax}px,0,0)`; hzBar.style.width = (q * 100) + '%';
    }

    /* Story words */
    const rr = read.getBoundingClientRect();
    const rp = clamp((vh * .85 - rr.top) / (rr.height + vh * .35));
    const on = Math.round(rp * words.length);
    words.forEach((w, i) => w.classList.toggle('on', i < on));

    /* Parallax */
    parallax.forEach(el => { const b = el.getBoundingClientRect(); if (b.bottom < -200 || b.top > vh + 200) return; el.style.transform = `translate3d(0,${(b.top + b.height / 2 - vh / 2) * +el.dataset.parallax}px,0)`; });
    if (desktop()) snaps.forEach(el => { const b = el.getBoundingClientRect(); if (b.bottom < -200 || b.top > vh + 200) return; el.style.setProperty('--py', ((b.top + b.height / 2 - vh / 2) * +el.dataset.speed) + 'px'); });

    /* Nav theme + hide on scroll down */
    let dark = true;
    for (const el of darkEls) { const b = el.getBoundingClientRect(); if (b.top <= 46 && b.bottom > 46) { dark = el.hasAttribute('data-dark'); } }
    nav.classList.toggle('nav--light', !dark);
    const pastHero = y > unfold.offsetTop + unfold.offsetHeight - vh;
    if (!body.classList.contains('menu-open')) {
      if (pastHero && y > lastY + 6) nav.classList.add('is-hidden');
      else if (y < lastY - 6 || !pastHero) nav.classList.remove('is-hidden');
    }
    lastY = y;
  }
  let raf = 0;
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; frameUpdate(); }); };
  addEventListener('scroll', onScroll, { passive:true });
  const onResize = () => { sizeUnfold(); sizeHz(); frameUpdate(); };
  addEventListener('resize', onResize);
  addEventListener('load', onResize);
  sizeUnfold(); sizeHz(); frameUpdate();
  document.fonts && document.fonts.ready.then(onResize);

  /* ---------- Reveal ---------- */
  const rv = $$('.index__head, .index__grid, .dial__head, .dial__grid, .drop__copy, .drop__stage, .stack__visual, .stack__copy, .story__duo, .stats, .voices__grid, .wall__head, .postcard, .foot__top');
  rv.forEach(el => el.classList.add('rv'));
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { threshold:.12 });
  rv.forEach(el => io.observe(el));

  /* ---------- Misc ---------- */
  let tt;
  function toast(t) { const el = $('[data-toast]'); el.textContent = t; el.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('is-on'), 2400); }
  $('[data-to-top]').addEventListener('click', e => { e.preventDefault(); scrollTo({ top:0, behavior:'smooth' }); });
})();
