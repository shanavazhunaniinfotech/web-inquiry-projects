/* =========================================================
   RETTRO — CRO homepage concept · interactions
   Product names, prices, images and reviews come from rettro.co
   ========================================================= */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const CDN = 'https://cdn.shopify.com/s/files/1/0526/8347/3077/files/';
  const img = (f, w = 700) => `${CDN}${f}?width=${w}`;
  const money = n => '$' + n.toFixed(2).replace(/\.00$/, '');
  const money2 = n => '$' + n.toFixed(2);
  const FREE_SHIP = 150;
  const PROTECT = 2.99;
  const ADULT = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'];
  const ADULT_X = ['XXS', ...ADULT];
  const FIVE = ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL'];

  /* ---------- Catalogue (real Rettro products) ---------- */
  const P = [
    { id: 'mamba-green', name: 'Mamba Green', type: 'Heavyweight Mesh Shorts', price: 70, was: 80, img: 'mamba-green-grinch-5-2.jpg', alt: 'mamba-green-grinch-5-1.jpg', sizes: ADULT, tags: ['mamba'], colors: ['#59C12B', '#F4E21C'], badge: 'Best seller', low: true },
    { id: 'what-the-snake', name: 'What The Snake', type: 'Heavyweight Mesh Shorts', price: 20, was: 80, img: 'whatthesnakegalaxy-blue.jpg', alt: 'what-the-snake-fence-square.jpg', sizes: ADULT_X, tags: ['mamba', 'deal'], colors: ['#2B49C9', '#D7263D'], badge: 'Most reviewed', low: true },
    { id: 'chi-black-grey', name: 'Chi Black/Grey Paisley', type: 'Heavyweight Mesh Shorts', price: 70, was: 80, img: 'chi-black-grey-paisley_90582167-d43f-4c15-a9d8-48c7d74a3fd9.jpg', alt: 'black-grey-paisley.jpg', sizes: ADULT, tags: ['paisley'], colors: ['#111', '#9a9a9a'] },
    { id: 'viper-black', name: 'Viper Black', type: 'Heavyweight Mesh Shorts', price: 70, was: 80, img: 'viper-black-chair-square-product.jpg', alt: 'viper_black_heavyweight_mesh_shorts_product_image.jpg', sizes: ADULT, tags: ['mamba'], colors: ['#111', '#C8102E'], badge: 'Best seller' },
    { id: 'usa-gradient', name: 'USA Gradient Stars', type: 'Heavyweight Mesh Shorts', price: 70, was: 80, img: 'usa-gradient-stars_bdf41fc7-1533-4405-939d-bf0bf7cc51dc.jpg', alt: 'usa-Soccer-square.jpg', sizes: ADULT, tags: ['intl'], colors: ['#1C2E6B', '#C8102E'] },
    { id: 'forest-paisley', name: 'Forest Green Paisley', type: 'Heavyweight Mesh Shorts', price: 70, was: 80, img: 'forest-green-paisley-hang.jpg', alt: 'forest-green-cement-green-rack_7b44847b-60d1-4b66-b65a-f69800975785.jpg', sizes: ADULT, tags: ['paisley'], colors: ['#1F4D36', '#EDE3C8'], low: true },
    { id: 'mamba-red', name: 'Mamba Red', type: 'Heavyweight Mesh Shorts', price: 70, was: 80, img: 'mamba-red-fold-square-product.jpg', alt: 'mamba-red-chair-square-product.jpg', sizes: ADULT, tags: ['mamba'], colors: ['#C8102E', '#111'], low: true },
    { id: 'snake-blue', name: 'Snake Blue', type: 'Heavyweight Mesh Shorts', price: 20, was: 80, img: 'snake-blue-square.jpg', alt: 'snake-blue-side.jpg', sizes: ADULT_X, tags: ['mamba', 'deal'], colors: ['#2F6FD6', '#fff'] },
    { id: 'dragon-gold', name: 'Dragon Gold', type: 'Heavyweight Mesh Shorts', price: 80, was: 0, img: 'dragon-gold-chair-square-product.jpg', alt: 'mamba-product-image-2.jpg', sizes: ADULT, tags: ['mamba'], colors: ['#F2A900', '#111'], badge: 'Limited' },
    { id: 'mexico-aztec', name: 'Mexico Aztec Green', type: 'Heavyweight Mesh Shorts', price: 70, was: 80, img: 'mexico-aztec-green.jpg', alt: 'mexico-models-2.jpg', sizes: ADULT, tags: ['intl'], colors: ['#0B6B3A', '#C8102E'] },
    { id: 'powder-bolts', name: 'Powder Bolts', type: 'Heavyweight Mesh Shorts', price: 70, was: 80, img: 'powder-bolts.jpg', alt: 'powder-bolts-football-square.jpg', sizes: ADULT, tags: ['bolts'], colors: ['#7FB7E6', '#FFC20E'] },
    { id: 'liberty-mint', name: 'Liberty Mint Camo', type: 'Heavyweight Mesh Shorts', price: 70, was: 80, img: 'liberty-mint-camo-square.jpg', alt: 'liberty-mint-camo-front-quarter.jpg', sizes: ADULT, tags: ['mamba'], colors: ['#8FD3B0', '#2B2B2B'] },
    { id: 'cement-green', name: 'Cement Green', type: 'Heavyweight Mesh Shorts', price: 70, was: 80, img: 'coment-green.jpg', alt: 'cement-green-square.jpg', sizes: ADULT, tags: [], colors: ['#fff', '#1E7A3C'], low: true },
    { id: 'cosmic-blue', name: 'Cosmic Blue', type: 'Heavyweight Mesh Shorts', price: 70, was: 80, img: 'cosmic-blue-heavyweight-mesh-basketball-shorts-1.jpg', alt: 'cosmic-blue-moon-square.jpg', sizes: ADULT, tags: [], colors: ['#1B2A6B', '#9FB4FF'] },
    { id: 'mamba-pink', name: 'Mamba Pink', type: 'Heavyweight Mesh Shorts', price: 20, was: 80, img: 'mamba_pink_front_hang_square.jpg', alt: 'mamba_pink-3.jpg', sizes: ADULT_X, tags: ['mamba', 'deal'], colors: ['#F49AC1', '#111'], low: true },
    { id: 'snake-royal', name: 'Snake Royal', type: 'Heavyweight Mesh Shorts', price: 70, was: 80, img: 'snake-royal-chair.jpg', alt: 'snake-royal-square.jpg', sizes: ADULT, tags: ['mamba'], colors: ['#2448C9', '#D7263D'], low: true },
    { id: 'chi-black-paisley', name: 'Chi Black Paisley', type: 'Heavyweight Mesh Shorts', price: 70, was: 80, img: 'chi-black-paisley_b6c8d6dd-14d4-4270-82c0-718295af8073.jpg', alt: 'chi-may-13.jpg', sizes: ADULT, tags: ['paisley'], colors: ['#111', '#C8102E'] },
    { id: 'pastel-purple-gold', name: 'Pastel Purple Gold', type: 'Heavyweight Mesh Shorts', price: 80, was: 0, img: 'pastel-purple-gold-1.jpg', alt: 'pastel-purple-gold-4.jpg', sizes: ADULT, tags: ['mamba'], colors: ['#9B7BC8', '#E0B84A'] },
    { id: 'venom-purple', name: 'Venom Purple', type: 'Heavyweight Mesh Shorts', price: 80, was: 0, img: 'venom-purple-product-page-1_e61bd0e9-354e-4f83-9a61-0a2f339699d0.jpg', alt: 'venom-purple-fold-square-product.jpg', sizes: ADULT, tags: ['mamba'], colors: ['#552583', '#FDB927'] },
    { id: 'golden-gate', name: 'Golden Gate Black', type: 'Heavyweight Mesh Shorts', price: 70, was: 80, img: 'golden-gate-black.jpg', alt: 'golden-gate-football-square_d0104aa8-b103-4a40-a9e9-11dc9f34e763.jpg', sizes: ADULT, tags: [], colors: ['#111', '#B3995D'], low: true },
    { id: 'sd-bolts', name: 'SD Navy Bolts', type: 'Heavyweight Mesh Shorts', price: 70, was: 80, img: 'SD-Navy-Bolts.jpg', sizes: ADULT, tags: ['bolts'], colors: ['#0C2340', '#FFC20E'] },
    { id: 'brasil-diamond', name: 'Brasil Diamond', type: 'Heavyweight Mesh Shorts', price: 70, was: 80, img: 'brasil-diamond_78896072-f49d-4644-a380-8c5de94af1a3.jpg', alt: 'brasil-Soccer-square.jpg', sizes: ADULT, tags: ['intl'], colors: ['#FEDD00', '#009C3B'], low: true },
    { id: 'bred', name: 'BRED', type: 'Heavyweight Mesh Shorts', price: 48, was: 80, img: 'bred.jpg', alt: 'bred-2.jpg', sizes: ADULT_X, tags: ['deal'], colors: ['#111', '#C8102E'] },
    { id: 'usa-5', name: 'USA Stars & Stripes', type: '5" Mesh Shorts', price: 50, was: 60, img: 'usa-stars-stripes-5-mesh.jpg', alt: 'usa-model--football.jpg', sizes: FIVE, tags: ['five', 'deal', 'intl'], colors: ['#1C2E6B', '#C8102E'] },
    { id: 'fiesta-5', name: 'Fiesta Paisley Black', type: '5" Mesh Shorts', price: 50, was: 60, img: 'fiesta-paisley-black-5-inch-mesh.jpg', sizes: FIVE, tags: ['five', 'deal', 'paisley'], colors: ['#111', '#E94E77'] },
    { id: 'liberty-5', name: 'Liberty Mint Camo', type: '5" Mesh Shorts', price: 50, was: 60, img: 'liberty-mint-green-5-inch-mesh_c80ffae1-fc02-4a6a-a385-12e268043572.jpg', alt: 'liberty-mint-square.jpg', sizes: FIVE, tags: ['five', 'deal'], colors: ['#8FD3B0', '#2B2B2B'] },
    // Tops / accessories (upsells)
    { id: 'hat-black-gold', name: 'Kobe Halo Snapback, Black/Gold', type: 'Snapback Hat', price: 50, was: 0, img: 'kobe-black-gold-hat-square-product.jpg', sizes: ['One size'], tags: ['tops'], colors: ['#111', '#E0B84A'] },
    { id: 'hat-purple-gold', name: 'Kobe Halo Snapback, Purple/Gold', type: 'Snapback Hat', price: 50, was: 0, img: 'kobe-halo-purple-gold-hat-square-product.jpg', sizes: ['One size'], tags: ['tops'], colors: ['#552583', '#E0B84A'] },
    { id: 'hat-cream-black', name: 'Kobe Halo Snapback, Cream/Black', type: 'Snapback Hat', price: 50, was: 0, img: 'kobe-halo-cream-black-hat-square-product_348ff432-aa10-44d9-a7b3-9e189a07b30d.jpg', sizes: ['One size'], tags: ['tops'], colors: ['#EDE3C8', '#111'] },
    { id: 'hoodie-bolts', name: 'Black Bolts Heavyweight Hoodie', type: 'Cotton Hoodie', price: 99, was: 120, img: 'black-bolt-hoodie-2k.jpg', sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL'], tags: ['tops'], colors: ['#111', '#FFC20E'] }
  ];
  const byId = id => P.find(p => p.id === id);
  const shorts = P.filter(p => !p.tags.includes('tops'));
  const pct = p => p.was > p.price ? Math.round((1 - p.price / p.was) * 100) : 0;

  /* ---------- Toast ---------- */
  const toastEl = $('#toast'); let toastT;
  const toast = msg => { toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), 2600); };

  /* ---------- Announcement: rotator + countdown to 10AM PST ---------- */
  const msgs = $$('.ann__msg'); let mi = 0;
  setInterval(() => {
    const cur = msgs[mi]; cur.classList.remove('is-active'); cur.classList.add('is-out');
    setTimeout(() => cur.classList.remove('is-out'), 650);
    mi = (mi + 1) % msgs.length; msgs[mi].classList.add('is-active');
  }, 4200);
  const tick = () => {
    const now = new Date();
    const t = new Date(now); t.setUTCHours(18, 0, 0, 0); // 10:00 PST
    if (t <= now) t.setUTCDate(t.getUTCDate() + 1);
    let s = Math.floor((t - now) / 1000);
    const h = Math.floor(s / 3600); s -= h * 3600; const m = Math.floor(s / 60); s -= m * 60;
    const pad = n => String(n).padStart(2, '0');
    $('[data-t=h]').textContent = pad(h); $('[data-t=m]').textContent = pad(m); $('[data-t=s]').textContent = pad(s);
  };
  tick(); setInterval(tick, 1000);

  /* ---------- Header scroll + sticky CTA ---------- */
  const hdr = $('#hdr'), sticky = $('#stickyCta'), hero = $('.hero'), ftr = $('.ftr');
  const onScroll = () => {
    const y = scrollY;
    hdr.classList.toggle('is-scrolled', y > 30);
    const past = y > hero.offsetTop + hero.offsetHeight - 200;
    const nearEnd = y + innerHeight > ftr.offsetTop + 80;
    sticky.classList.toggle('show', past && !nearEnd && !document.body.classList.contains('lock'));
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Product card ---------- */
  const cardHTML = p => {
    const off = pct(p);
    const badges = [
      off ? `<span class="badge badge--sale">-${off}%</span>` : '',
      p.badge ? `<span class="badge ${p.badge === 'Limited' ? 'badge--gold' : ''}">${p.badge}</span>` : ''
    ].join('');
    const sizes = p.sizes.map(s => `<button data-add="${p.id}" data-size="${s}" aria-label="Add size ${s}">${s}</button>`).join('');
    return `<article class="pcard rv" data-tags="${p.tags.join(' ')}" data-id="${p.id}">
      <div class="pcard__media">
        <div class="badges">${badges}</div>
        <button class="wish" aria-label="Save ${p.name}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/></svg></button>
        <img class="main ${p.alt ? 'has-alt' : ''}" src="${img(p.img, 600)}" alt="${p.name} ${p.type}" loading="lazy" width="600" height="600">
        ${p.alt ? `<img class="alt" src="${img(p.alt, 600)}" alt="" loading="lazy" width="600" height="600">` : ''}
        <div class="quick"><p>Quick add · select size</p><div class="quick__sizes">${sizes}</div></div>
      </div>
      <div class="pcard__info">
        <div class="pcard__rate"><span class="stars">★★★★★</span> 4.8</div>
        <h3 class="pcard__title">"${p.name}"</h3>
        <p class="pcard__sub">${p.type}</p>
        <div class="price">${money(p.price)} ${p.was > p.price ? `<s>${money(p.was)}</s><span class="off">Save ${money(p.was - p.price)}</span>` : ''}</div>
        ${p.low ? '<span class="low">Selling fast · few sizes left</span>' : ''}
        <div class="pcard__swatch">${p.colors.map(c => `<i style="background:${c}"></i>`).join('')}</div>
        <button class="pcard__mbtn" data-quick="${p.id}">+ Quick add</button>
      </div>
    </article>`;
  };

  /* ---------- Best sellers grid + filters ---------- */
  const grid = $('#productGrid');
  grid.innerHTML = shorts.map(cardHTML).join('');
  let filter = 'all', shown = 8;
  const applyFilter = () => {
    let i = 0;
    $$('.pcard', grid).forEach(c => {
      const ok = filter === 'all' || c.dataset.tags.split(' ').includes(filter);
      const vis = ok && i < shown; if (ok) i++;
      c.classList.toggle('is-hidden', !vis);
      if (vis) { c.classList.remove('rv'); c.style.opacity = ''; c.style.transform = ''; }
    });
    $('#loadMore').style.display = i > shown ? '' : 'none';
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  };
  const setFilter = f => {
    filter = f; shown = 8;
    $$('#shopTabs button').forEach(b => b.classList.toggle('is-on', b.dataset.filter === f));
    applyFilter();
  };
  $('#shopTabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setFilter(b.dataset.filter); });
  $('#loadMore').addEventListener('click', e => { e.preventDefault(); shown += 8; applyFilter(); });
  $$('[data-filter]').forEach(a => { if (!a.closest('#shopTabs')) a.addEventListener('click', () => setFilter(a.dataset.filter === 'instock' ? 'all' : a.dataset.filter)); });
  // first paint: show the first 8 without waiting for scroll animation
  applyFilter();

  grid.addEventListener('click', e => {
    const add = e.target.closest('[data-add]');
    if (add) { addToCart(add.dataset.add, add.dataset.size); return; }
    const w = e.target.closest('.wish');
    if (w) { w.classList.toggle('on'); toast(w.classList.contains('on') ? 'Saved to wishlist' : 'Removed from wishlist'); }
  });

  /* ---------- Shop by drop ---------- */
  const DROPS = [
    { t: 'Mamba', s: '58 styles', f: 'mamba', i: 'mamba-green-grinch-5-2.jpg' },
    { t: 'Paisley', s: 'Chi · NY · Fiesta', f: 'paisley', i: 'forest-green-paisley-hang.jpg' },
    { t: 'Int\'l Football', s: '27 nations', f: 'intl', i: 'mexico-models-2.jpg' },
    { t: 'Bolts', s: '13 styles', f: 'bolts', i: 'powder-bolts.jpg' },
    { t: '5" Mesh', s: 'Shorter cut', f: 'five', i: 'usa-model--football.jpg' },
    { t: 'Deals', s: 'Up to 75% off', f: 'deal', i: 'whatthesnakegalaxy-blue.jpg' }
  ];
  $('#dropsGrid').innerHTML = DROPS.map(d => `<a class="drop rv" href="#shop" data-drop="${d.f}">
    <img src="${img(d.i, 600)}" alt="${d.t} collection" loading="lazy">
    <div class="drop__body"><small>${d.s}</small><h3>${d.t}</h3><span class="drop__go">Shop now →</span></div></a>`).join('');
  $('#dropsGrid').addEventListener('click', e => { const d = e.target.closest('[data-drop]'); if (d) setFilter(d.dataset.drop); });

  /* ---------- Quick add modal ---------- */
  const qa = $('#qa'); let qaId = null, qaSize = null;
  const openQA = id => {
    const p = byId(id); if (!p) return;
    if (p.sizes.length === 1) { addToCart(id, p.sizes[0]); return; }
    qaId = id; qaSize = null;
    $('#qaImg').src = img(p.img, 300); $('#qaImg').alt = p.name;
    $('#qaTitle').textContent = `"${p.name}" ${p.type}`;
    $('#qaPrice').innerHTML = `${money(p.price)} ${p.was > p.price ? `<s style="color:var(--muted);font-weight:500">${money(p.was)}</s>` : ''}`;
    $('#qaSizes').innerHTML = p.sizes.map(s => `<button data-s="${s}">${s}</button>`).join('');
    const btn = $('#qaAdd'); btn.disabled = true; btn.textContent = 'Select a size';
    qa.classList.add('show'); qa.setAttribute('aria-hidden', 'false'); lock(true);
  };
  const closeQA = () => { qa.classList.remove('show'); qa.setAttribute('aria-hidden', 'true'); if (!$('#cart').classList.contains('show')) lock(false); };
  $('#qaSizes').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#qaSizes button').forEach(x => x.classList.toggle('is-on', x === b));
    qaSize = b.dataset.s; const btn = $('#qaAdd'); btn.disabled = false;
    btn.textContent = `Add to bag · ${money(byId(qaId).price)}`;
  });
  $('#qaAdd').addEventListener('click', () => { if (qaSize) { closeQA(); addToCart(qaId, qaSize); } });
  qa.addEventListener('click', e => { if (e.target === qa || e.target.closest('[data-close]')) closeQA(); });
  document.addEventListener('click', e => { const q = e.target.closest('[data-quick]'); if (q) { e.preventDefault(); openQA(q.dataset.quick); } });

  /* ---------- Cart ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('rettro_cart') || '[]'); } catch (e) { cart = []; }
  const cartEl = $('#cart'), overlay = $('#overlay');
  const save = () => { try { localStorage.setItem('rettro_cart', JSON.stringify(cart)); } catch (e) {} };
  const lock = on => { document.body.classList.toggle('lock', on); document.body.style.overflow = on ? 'hidden' : ''; };
  const openCart = () => { cartEl.classList.add('show'); overlay.classList.add('show'); cartEl.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; sticky.classList.remove('show'); };
  const closeCart = () => { cartEl.classList.remove('show'); overlay.classList.remove('show'); cartEl.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; onScroll(); };
  $('#cartBtn').addEventListener('click', openCart);
  overlay.addEventListener('click', () => { closeCart(); closeMenu(); });
  cartEl.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeCart(); });

  function addToCart(id, size, opts = {}) {
    const p = byId(id); if (!p) return;
    const key = `${id}|${size}|${opts.bundle ? 'b' : ''}`;
    const ex = cart.find(i => i.key === key);
    if (ex) ex.qty++; else cart.push({ key, id, size, qty: 1, unit: opts.unit ?? p.price, bundle: !!opts.bundle });
    save(); renderCart();
    const c = $('#cartCount'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
    if (!opts.silent) { toast(`Added "${p.name}"${size !== 'One size' ? ' · ' + size : ''}`); openCart(); }
  }

  const upsellPool = ['hat-black-gold', 'hoodie-bolts', 'hat-purple-gold', 'chi-black-grey', 'usa-gradient', 'hat-cream-black', 'viper-black', 'what-the-snake'];
  function renderCart() {
    const items = $('#cartItems');
    const count = cart.reduce((a, i) => a + i.qty, 0);
    const sub = cart.reduce((a, i) => a + i.unit * i.qty, 0);
    const saveAmt = cart.reduce((a, i) => { const p = byId(i.id); const ref = Math.max(p.was || 0, p.price); return a + (ref - i.unit) * i.qty; }, 0);
    const prot = count && $('#protect').checked ? PROTECT : 0;
    $('#cartCount').textContent = count; $('#cartHeadCount').textContent = `(${count})`;
    cartEl.classList.toggle('is-empty', !count);
    items.innerHTML = cart.map(i => {
      const p = byId(i.id); const ref = Math.max(p.was || 0, p.price);
      return `<div class="citem" data-key="${i.key}">
        <div class="citem__img"><img src="${img(p.img, 200)}" alt="${p.name}"></div>
        <div>
          <div class="citem__top"><div><h4>"${p.name}"</h4><p class="citem__meta">${p.type}${i.size !== 'One size' ? ' · Size ' + i.size : ''}</p>${i.bundle ? '<span class="citem__tag">Bundle -15%</span>' : ''}</div><button class="citem__rm" data-rm>Remove</button></div>
          <div class="citem__bot">
            <div class="qty"><button data-q="-1" aria-label="Decrease">−</button><span>${i.qty}</span><button data-q="1" aria-label="Increase">+</button></div>
            <div class="price">${money2(i.unit * i.qty)} ${ref > i.unit ? `<s>${money2(ref * i.qty)}</s>` : ''}</div>
          </div>
        </div></div>`;
    }).join('');
    // free shipping bar
    const left = Math.max(0, FREE_SHIP - sub); const pctFill = Math.min(100, sub / FREE_SHIP * 100);
    $('#shipFill').style.width = pctFill + '%'; $('#shipTruck').style.left = pctFill + '%';
    $('.ship-bar').classList.toggle('done', left === 0 && count > 0);
    $('#shipMsg').innerHTML = !count ? `Spend <b>$150</b> and get <b>free 2-day shipping</b>`
      : left > 0 ? `You're <b>${money2(left)}</b> away from <b>free 2-day shipping</b>` : `🎉 <b>Free 2-day shipping</b> unlocked!`;
    $('#cartSave').textContent = money2(saveAmt);
    $('#cartSub').textContent = money2(sub + prot);
    // upsells: items not already in the cart
    const inCart = new Set(cart.map(i => i.id));
    const ups = upsellPool.filter(id => !inCart.has(id)).slice(0, 6);
    $('#upsellTrack').innerHTML = ups.map(id => {
      const p = byId(id);
      const sel = p.sizes.length > 1 ? `<select aria-label="Size for ${p.name}">${p.sizes.map(s => `<option ${s === 'M' || s === 'L' && !p.sizes.includes('M') ? 'selected' : ''}>${s}</option>`).join('')}</select>` : '<select disabled><option>One size</option></select>';
      return `<div class="ucard" data-uid="${id}">
        <div class="ucard__img"><img src="${img(p.img, 300)}" alt="${p.name}" loading="lazy">${p.tags.includes('tops') ? '<span class="badge badge--gold">Pairs well</span>' : (pct(p) ? `<span class="badge badge--sale">-${pct(p)}%</span>` : '')}</div>
        <div class="ucard__b"><h6>${p.name}</h6><div class="price">${money(p.price)} ${p.was > p.price ? `<s>${money(p.was)}</s>` : ''}</div>
        <div class="ucard__row">${sel}<button data-uadd>Add</button></div></div></div>`;
    }).join('');
    $('#upsell .upsell__head h5').textContent = count ? 'Complete the fit' : 'Customer favorites';
    $('#upsell').style.display = ups.length ? '' : 'none';
  }
  $('#cartItems').addEventListener('click', e => {
    const row = e.target.closest('.citem'); if (!row) return;
    const it = cart.find(i => i.key === row.dataset.key); if (!it) return;
    if (e.target.closest('[data-rm]')) cart = cart.filter(i => i !== it);
    const q = e.target.closest('[data-q]');
    if (q) { it.qty += +q.dataset.q; if (it.qty < 1) cart = cart.filter(i => i !== it); }
    save(); renderCart();
  });
  $('#upsellTrack').addEventListener('click', e => {
    const b = e.target.closest('[data-uadd]'); if (!b) return;
    const card = b.closest('.ucard'); const p = byId(card.dataset.uid);
    const size = p.sizes.length > 1 ? $('select', card).value : p.sizes[0];
    addToCart(p.id, size, { silent: true }); toast(`Added "${p.name}" to your bag`);
  });
  $('#upNext').addEventListener('click', () => $('#upsellTrack').scrollBy({ left: 200 }));
  $('#upPrev').addEventListener('click', () => $('#upsellTrack').scrollBy({ left: -200 }));
  $('#protect').addEventListener('change', renderCart);
  $('#checkout').addEventListener('click', () => toast('Concept demo: this button goes to Shopify checkout'));
  $$('.express button').forEach(b => b.addEventListener('click', () => toast(`Concept demo: ${b.textContent} express checkout`)));
  renderCart();

  /* ---------- Mobile menu ---------- */
  const menu = $('#menu');
  const closeMenu = () => { menu.classList.remove('show'); if (!cartEl.classList.contains('show')) { overlay.classList.remove('show'); document.body.style.overflow = ''; } };
  $('#burger').addEventListener('click', () => { menu.classList.add('show'); overlay.classList.add('show'); document.body.style.overflow = 'hidden'; });
  menu.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeMenu(); });

  /* ---------- Search ---------- */
  const search = $('#search'), sIn = $('#searchInput'), sRes = $('#searchResults');
  const renderSearch = q => {
    q = q.trim().toLowerCase();
    const list = (q ? P.filter(p => (p.name + ' ' + p.type + ' ' + p.tags.join(' ')).toLowerCase().includes(q)) : P.slice(0, 8)).slice(0, 12);
    sRes.innerHTML = list.length ? list.map(p => `<button class="sres" data-quick="${p.id}"><img src="${img(p.img, 300)}" alt="" loading="lazy"><div><b>${p.name}</b><span>${money(p.price)}</span></div></button>`).join('')
      : `<p style="grid-column:1/-1;color:var(--muted);padding:12px">No matches. Try "Mamba" or "Paisley".</p>`;
  };
  const openSearch = () => { search.classList.add('show'); search.setAttribute('aria-hidden', 'false'); renderSearch(''); setTimeout(() => sIn.focus(), 100); document.body.style.overflow = 'hidden'; };
  const closeSearch = () => { search.classList.remove('show'); search.setAttribute('aria-hidden', 'true'); sIn.value = ''; document.body.style.overflow = ''; };
  $('#searchBtn').addEventListener('click', openSearch);
  sIn.addEventListener('input', () => renderSearch(sIn.value));
  search.addEventListener('click', e => {
    if (e.target === search || e.target.closest('[data-close]')) closeSearch();
    const pop = e.target.closest('.search__pop button'); if (pop) { sIn.value = pop.textContent; renderSearch(pop.textContent); }
    if (e.target.closest('.sres')) closeSearch();
  });

  addEventListener('keydown', e => { if (e.key === 'Escape') { closeQA(); closeCart(); closeMenu(); closeSearch(); } });

  /* ---------- Anatomy hotspots ---------- */
  const setHot = i => {
    $$('.hot').forEach(h => h.classList.toggle('is-on', h.dataset.hot == i));
    $$('#specs li').forEach(l => l.classList.toggle('is-on', l.dataset.hot == i));
  };
  $$('.hot, #specs li').forEach(el => el.addEventListener('click', () => setHot(el.dataset.hot)));
  setHot(0);
  let hotIdx = 0, hotAuto = setInterval(() => { hotIdx = (hotIdx + 1) % 5; setHot(hotIdx); }, 3800);
  $('.anatomy').addEventListener('pointerdown', () => clearInterval(hotAuto), { once: true });

  /* ---------- Match your kicks ---------- */
  const SW = [
    { n: 'Grinch Green', c: ['#7ED321', '#111'], ids: ['mamba-green', 'cement-green', 'forest-paisley'] },
    { n: 'Bred', c: ['#C8102E', '#111'], ids: ['viper-black', 'mamba-red', 'bred'] },
    { n: 'Purple & Gold', c: ['#552583', '#FDB927'], ids: ['pastel-purple-gold', 'venom-purple', 'hat-purple-gold'] },
    { n: 'Del Sol Gold', c: ['#F2A900', '#111'], ids: ['dragon-gold', 'golden-gate', 'hat-black-gold'] },
    { n: 'Royal Blue', c: ['#2448C9', '#fff'], ids: ['snake-royal', 'what-the-snake', 'cosmic-blue'] },
    { n: 'Red, White & Blue', c: ['#1C2E6B', '#C8102E'], ids: ['usa-gradient', 'usa-5', 'sd-bolts'] }
  ];
  $('#swatches').innerHTML = SW.map((s, i) => `<button class="sw ${i === 0 ? 'is-on' : ''}" role="radio" aria-checked="${i === 0}" data-sw="${i}" style="--c1:${s.c[0]};--c2:${s.c[1]}"><i></i>${s.n}</button>`).join('');
  const renderMatch = i => {
    const g = $('#matchGrid');
    const html = SW[i].ids.map((id, k) => {
      const p = byId(id);
      return `<article class="mcard ${k === 0 ? 'mcard--hero' : ''}">
        <span class="mcard__label badge badge--gold">${k === 0 ? 'Perfect match' : 'Also matches'}</span>
        <div class="mcard__img"><img src="${img(p.img, k === 0 ? 900 : 600)}" alt="${p.name}" loading="lazy"></div>
        <div class="mcard__body"><div><h4>${p.name}</h4><div class="price">${money(p.price)} ${p.was > p.price ? `<s>${money(p.was)}</s>` : ''}</div></div>
        <button class="btn btn--sm btn--ink" data-quick="${p.id}" style="background:var(--ink);color:var(--cream)">Quick add</button></div></article>`;
    }).join('');
    if (window.gsap) { gsap.to(g, { opacity: 0, y: 10, duration: .2, onComplete: () => { g.innerHTML = html; gsap.to(g, { opacity: 1, y: 0, duration: .45, ease: 'power3.out' }); } }); }
    else g.innerHTML = html;
  };
  $('#swatches').addEventListener('click', e => {
    const b = e.target.closest('.sw'); if (!b) return;
    $$('.sw').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-checked', x === b); });
    renderMatch(+b.dataset.sw);
  });
  $('#matchGrid').innerHTML = ''; renderMatch(0);

  /* ---------- Reviews (verbatim from rettro.co) ---------- */
  const R = [
    { t: 'Highest quality shorts I\'ve ever seen', b: 'These are by far the best quality shorts I\'ve ever seen. Was honestly shocked at how heavy they felt in hand. The construction and materials are A1. Definitely buying more of these in the future.', n: 'Cody', d: '01/03/2026', p: 'what-the-snake' },
    { t: 'Customer for life', b: 'This is my 6th pair with 14 more in pre-order. Hands down the best shorts on the market. Way better than Nike. Feels durable and not flimsy. You got a customer for life. 🔥', n: 'T. D.', d: '06/13/2025', p: 'snake-blue' },
    { t: 'Got my pair!!', b: 'I was a bit sceptical ordering from a company I found on Instagram, but I\'m so happy I did! The shorts are heavy duty, materials are plush. Customer service was impeccable. Do the same, you won\'t be disappointed!!', n: 'Joe B.', d: '08/23/2025', p: 'what-the-snake' },
    { t: 'The dopest shorts are here!', b: 'Can\'t express enough how sick these shorts are! If you haven\'t copped a pair, you\'re missing out on quality, stitching, design and durability! The dopest in the game! 🫡💯', n: 'Ducky C.', d: '06/23/2025', p: 'snake-blue' },
    { t: 'Perfect fit for my son', b: 'My 9 year old son looking 🔥! I ordered him an XXS and it\'s a perfect fit. He\'s normally a Youth Large. The quality on Rettro shorts is truly top shelf A++.', n: 'Alex M.', d: '06/18/2025', p: 'what-the-snake' },
    { t: 'Great shorts', b: 'These shorts match the X-Rays PERFECTLY. Fits well, as I\'m a 36 waist and got a Medium.', n: 'DrewMonrreal', d: '01/13/2025', p: 'cosmic-blue' },
    { t: 'Day 1', b: 'I think I\'m addicted, I own 35 pairs of these premium shorts!', n: 'XxxMovementxxX', d: '06/19/2025', p: 'mamba-green' },
    { t: 'Best brand of shorts', b: 'Best brand of shorts I\'ve purchased & I\'m at like 13 pairs haha', n: 'Marcel', d: '06/18/2025', p: 'mamba-pink' }
  ];
  $('#revTrack').innerHTML = R.map(r => {
    const p = byId(r.p);
    return `<article class="rcard"><span class="stars">★★★★★</span><h4>${r.t}</h4><p>${r.b}</p>
      <div class="rcard__prod"><img src="${img(p.img, 100)}" alt="">"${p.name}" ${p.type}</div>
      <div class="rcard__who"><span class="rcard__av">${r.n.replace(/[^A-Za-z]/g, '').slice(0, 1)}</span><div><b>${r.n}</b><small>✓ Verified buyer · ${r.d}</small></div></div></article>`;
  }).join('');
  const rt = $('#revTrack');
  $('#revNext').addEventListener('click', () => rt.scrollBy({ left: rt.clientWidth * .8, behavior: 'smooth' }));
  $('#revPrev').addEventListener('click', () => rt.scrollBy({ left: -rt.clientWidth * .8, behavior: 'smooth' }));

  /* ---------- Bundle builder ---------- */
  const bShorts = ['mamba-green', 'chi-black-grey', 'viper-black', 'usa-gradient', 'forest-paisley', 'mexico-aztec'];
  const bTops = ['hat-black-gold', 'hat-purple-gold', 'hat-cream-black', 'hoodie-bolts'];
  let bTab = 'shorts'; const sel = { shorts: [], tops: [] };
  const renderBList = () => {
    const ids = bTab === 'shorts' ? bShorts : bTops;
    $('#bundleList').innerHTML = ids.map(id => {
      const p = byId(id); const picked = sel[bTab].find(s => s.id === id);
      const sizes = p.sizes.length > 1 ? `<div class="bitem__size"><select data-bsize aria-label="Size for ${p.name}">${p.sizes.map(s => `<option ${(picked ? picked.size === s : s === 'M') ? 'selected' : ''}>${s}</option>`).join('')}</select></div>` : '';
      return `<div class="bitem ${picked ? 'is-on' : ''}" data-bid="${id}" role="button" tabindex="0" aria-pressed="${!!picked}">
        <div class="bitem__img"><img src="${img(p.img, 400)}" alt="${p.name}" loading="lazy"></div>
        <div class="bitem__b"><h5>${p.name}</h5><span>${money(p.price)}</span>${sizes}</div></div>`;
    }).join('');
  };
  const renderBundle = () => {
    const all = [...sel.shorts, ...sel.tops];
    const slots = [0, 1].map(i => sel.shorts[i]).concat([sel.tops[0]]);
    $('#bundleSlots').innerHTML = slots.map((s, i) => s
      ? `<div class="slot filled"><img src="${img(byId(s.id).img, 300)}" alt="${byId(s.id).name}"><button data-unslot="${i < 2 ? 'shorts' : 'tops'}:${s.id}" aria-label="Remove">✕</button><small>${s.size}</small></div>`
      : `<div class="slot">${i < 2 ? '+ Shorts' : '+ Hat / hoodie'}</div>`).join('');
    const was = all.reduce((a, s) => a + byId(s.id).price, 0);
    $('#bundleWas').textContent = money(was); $('#bundleNow').textContent = money2(was * .85);
    $('#bundleSave').textContent = was ? `You save ${money2(was * .15)}` : 'Save 15%';
    const ready = sel.shorts.length === 2 && sel.tops.length === 1;
    const btn = $('#bundleAdd'); btn.disabled = !ready;
    btn.textContent = ready ? `Add bundle to bag · ${money2(was * .85)}` : `Pick ${3 - all.length} more item${3 - all.length === 1 ? '' : 's'} to unlock`;
    $('#bcS').textContent = `${sel.shorts.length}/2`; $('#bcT').textContent = `${sel.tops.length}/1`;
  };
  $('.bundle__tabs').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    bTab = b.dataset.btab; $$('.bundle__tabs button').forEach(x => x.classList.toggle('is-on', x === b)); renderBList();
  });
  const toggleB = el => {
    const id = el.dataset.bid; const list = sel[bTab]; const max = bTab === 'shorts' ? 2 : 1;
    const ix = list.findIndex(s => s.id === id);
    const sz = $('[data-bsize]', el)?.value || 'One size';
    if (ix > -1) list.splice(ix, 1);
    else { if (list.length >= max) list.shift(); list.push({ id, size: sz }); }
    renderBList(); renderBundle();
    if (bTab === 'shorts' && sel.shorts.length === 2 && !sel.tops.length) setTimeout(() => $('[data-btab=tops]').click(), 350);
  };
  $('#bundleList').addEventListener('click', e => { if (e.target.closest('select')) return; const el = e.target.closest('.bitem'); if (el) toggleB(el); });
  $('#bundleList').addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('bitem')) { e.preventDefault(); toggleB(e.target); } });
  $('#bundleList').addEventListener('change', e => {
    const s = e.target.closest('[data-bsize]'); if (!s) return;
    const id = s.closest('.bitem').dataset.bid; const picked = sel[bTab].find(x => x.id === id);
    if (picked) { picked.size = s.value; renderBundle(); }
  });
  $('#bundleSlots').addEventListener('click', e => {
    const b = e.target.closest('[data-unslot]'); if (!b) return;
    const [k, id] = b.dataset.unslot.split(':'); sel[k] = sel[k].filter(s => s.id !== id); renderBList(); renderBundle();
  });
  $('#bundleAdd').addEventListener('click', () => {
    [...sel.shorts, ...sel.tops].forEach(s => addToCart(s.id, s.size, { bundle: true, unit: +(byId(s.id).price * .85).toFixed(2), silent: true }));
    sel.shorts = []; sel.tops = []; bTab = 'shorts'; $$('.bundle__tabs button').forEach((x, i) => x.classList.toggle('is-on', i === 0));
    renderBList(); renderBundle(); toast('Bundle added. You saved 15%'); openCart();
  });
  renderBList(); renderBundle();

  /* ---------- Fit finder ---------- */
  const fitSizes = ['XXS', 'XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'];
  const calcFit = () => {
    const w = +$('#waist').value; const roomy = +$('input[name=pref]:checked').value; const youth = $('input[name=who]:checked').value === 'youth';
    $('#waistOut').textContent = w + '"';
    let i = w <= 27 ? 0 : w <= 29 ? 1 : w <= 32 ? 2 : w <= 36 ? 3 : w <= 39 ? 4 : w <= 42 ? 5 : w <= 45 ? 6 : 7;
    if (youth) i = 0; else i = Math.min(7, i + roomy);
    $('#fitSize').textContent = fitSizes[i];
    $('#fitNote').textContent = youth ? 'Youth Large is about a Rettro XXS ("a perfect fit", Alex M.).' : `For a ${w}" waist${roomy ? ' with a roomier fit' : ''}. Elastic waist with drawstring for an easy fit.`;
  };
  $('#fitForm').addEventListener('input', calcFit); calcFit();

  /* ---------- UGC rail ---------- */
  const U = [
    { i: 'forest-green-cement-green-rack_7b44847b-60d1-4b66-b65a-f69800975785.jpg', h: 'Community pick', p: 'forest-paisley' },
    { i: 'mexico-models-2.jpg', h: 'Community pick', p: 'mexico-aztec' },
    { i: 'snake-royal-chair.jpg', h: 'Community pick', p: 'snake-royal' },
    { i: 'usa-model--football.jpg', h: 'Community pick', p: 'usa-5' },
    { i: 'mamba-red-chair-square-product.jpg', h: 'Community pick', p: 'mamba-red' },
    { i: 'what-the-snake-fence-square.jpg', h: 'Community pick', p: 'what-the-snake' },
    { i: 'dragon-gold-chair-square-product.jpg', h: 'Community pick', p: 'dragon-gold' },
    { i: 'chi-may-13.jpg', h: 'Community pick', p: 'chi-black-paisley' }
  ];
  $('#ugcRail').innerHTML = U.map(u => { const p = byId(u.p); return `<figure class="ugc__tile rv"><img src="${img(u.i, 700)}" alt="Customer wearing ${p.name}" loading="lazy"><span class="ugc__handle">${u.h}</span>
    <figcaption class="ugc__ov"><div><small>Shop the look</small><b>${p.name} · ${money(p.price)}</b></div><button data-quick="${p.id}" aria-label="Quick add ${p.name}">+</button></figcaption></figure>`; }).join('');

  /* ---------- Newsletter ---------- */
  $('#newsForm').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); toast("You're on the list. Watch for the next drop."); });

  /* ---------- Mega-menu filter links ---------- */
  $$('.mega a[data-filter]').forEach(a => a.addEventListener('click', () => setFilter(a.dataset.filter === 'instock' ? 'all' : a.dataset.filter)));

  /* ---------- CRO notes (proposal mode) ---------- */
  let n = 0;
  $$('[data-cro]').forEach(el => {
    n++; const note = document.createElement('div'); note.className = 'cro-note';
    note.innerHTML = `<b>CRO note ${String(n).padStart(2, '0')}</b>${el.dataset.cro}`;
    el.appendChild(note);
  });
  $('#croToggle').addEventListener('click', e => {
    const on = document.body.classList.toggle('cro-on');
    e.currentTarget.setAttribute('aria-pressed', on);
    e.currentTarget.lastChild.textContent = on ? 'Hide CRO notes' : 'Show CRO notes';
  });
  if (location.hash === '#cro') $('#croToggle').click();

  /* ---------- Counters + bars ---------- */
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target; io.unobserve(el);
    if (el.classList.contains('bars')) { el.classList.add('in'); return; }
    const to = +el.dataset.to, dec = +(el.dataset.dec || 0), t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 1400); const v = to * (1 - Math.pow(1 - k, 3)); el.textContent = v.toFixed(dec); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .4 });
  $$('.count, .bars').forEach(el => io.observe(el));

  /* ---------- Motion (GSAP) ---------- */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (window.gsap && !reduce) {
    gsap.registerPlugin(ScrollTrigger);
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.from('.hero .pill', { y: 20, opacity: 0, duration: .7 })
      .from('.hero__title .line>span', { yPercent: 110, duration: 1.1, stagger: .09 }, '-=.4')
      .from('.hero__sub, .hero__ctas, .hero__trust', { y: 24, opacity: 0, duration: .8, stagger: .08 }, '-=.7')
      .from('.hcard--back', { x: 80, rotate: 20, opacity: 0, duration: 1.2 }, '-=1.1')
      .from('.hcard--mid', { x: -80, rotate: -22, opacity: 0, duration: 1.2 }, '-=1.05')
      .from('.hcard--front', { y: 80, scale: .9, opacity: 0, duration: 1.2 }, '-=1')
      .from('.float-chip, .hero__ring', { scale: .6, opacity: 0, duration: .8, stagger: .1 }, '-=.6');

    // Parallax on pointer (desktop)
    const stage = $('.hero__stage');
    if (matchMedia('(pointer:fine)').matches) {
      $('.hero').addEventListener('pointermove', e => {
        const r = stage.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / r.width, dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        $$('.hcard', stage).forEach(c => gsap.to(c, { x: dx * 26 * c.dataset.depth, y: dy * 26 * c.dataset.depth, duration: 1, ease: 'power3.out', overwrite: 'auto' }));
      });
    }
    // Scroll parallax
    gsap.to('.hcard--back', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hcard--mid', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    // Section headings
    $$('.section .h2').forEach(h => gsap.from(h, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 88%' } }));
    // Batched reveals
    ScrollTrigger.batch('.rv', {
      start: 'top 92%', once: true,
      onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: .9, stagger: .07, ease: 'power3.out' })
    });
    gsap.from('.anatomy__img', { clipPath: 'inset(12% 12% 12% 12% round 28px)', duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: '.anatomy__img', start: 'top 80%' } });
    gsap.from('.collector__stat', { y: 40, opacity: 0, stagger: .1, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.collector', start: 'top 85%' } });

    // Magnetic primary CTA
    $$('.magnetic').forEach(b => {
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .2, y: (e.clientY - r.top - r.height / 2) * .3, duration: .4 }); });
      b.addEventListener('pointerleave', () => gsap.to(b, { x: 0, y: 0, duration: .6, ease: 'elastic.out(1,.4)' }));
    });
  } else {
    $$('.rv').forEach(el => el.classList.remove('rv'));
  }
})();
