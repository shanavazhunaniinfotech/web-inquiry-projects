/* Coastal Outdoors · inner pages (collections, product, cart, search, brands, journal, account, info pages) */
(function () {
  const R = document.documentElement.dataset.root || '';
  const PAGE = document.body.dataset.page || '';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const money = n => '$' + (+n).toFixed(2);
  const qs = new URLSearchParams(location.search);
  const FREE_SHIP = 99;
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- data ---------- */
  const D = window.CO_DATA || {};
  const CAT = window.CO_CAT || [];
  const BRANDS = window.CO_BRANDS || [];
  const JOURNAL = window.CO_JOURNAL || [];
  const ALL = {};
  const isGearTxt = s => /tumbler|drink|hammock|lantern|mug|cooler|bottle|chair|lid|jug|sock|hat/i.test(s);
  Object.values(D).flat().forEach(p => {
    if (ALL[p.id]) return;
    const gear = /tumbler|drink|hammock|lantern|mug|cooler|bottle|chair|lid|jug/i.test(p.type + ' ' + p.t);
    ALL[p.id] = Object.assign({ cp: 0, sx: [], cx: [], ci: {}, im: [p.i, p.i2].filter(Boolean).map(u => u.replace('width=700', 'width=1200')), dept: /wom/i.test(p.t + p.type) ? 'women' : (gear ? 'unisex' : 'men'), cat: gear ? 'camp' : 'apparel', lab: gear ? 'Gear & more' : 'Shirts & tops', kind: gear ? 'gear' : 'apparel', d: '', sku: '', g: 0, nw: 0, at: '' }, p);
  });
  CAT.forEach(p => { ALL[p.id] = p; });
  const LIST = CAT.length ? CAT : Object.values(ALL);
  const BEST_IDS = ['menss-renegade™-pants-klassik', 'womens-ferrosi-shorts-7', 'crew-hooded-midlayer-jacket-2'].concat(Object.values(D).flat().map(p => p.id));
  const brandInfo = n => BRANDS.find(b => b.n.toLowerCase() === String(n).toLowerCase());
  const logoFor = n => { const b = brandInfo(n); return b ? R + b.logo : ''; };

  const url = {
    home: () => R || './',
    product: id => R + 'product/?p=' + encodeURIComponent(id),
    col: (c, extra) => R + 'collections/?c=' + c + (extra ? '&' + extra : ''),
    brand: n => R + 'collections/?b=' + encodeURIComponent(n),
    post: s => R + 'blog/post/?a=' + s
  };

  /* ---------- colours ---------- */
  const COLORS = { black: '#1d1d1d', navy: '#22304a', 'naval academy': '#22304a', olive: '#6b6b3a', tan: '#c8a67a', brown: '#7a5638', khaki: '#a89a7c', 'pro khaki': '#a89a7c', grey: '#9aa0a6', gray: '#9aa0a6', charcoal: '#3f4346', heather: '#a9adb1', green: '#2f5d43', 'ranger green': '#47533a', red: '#b5332e', oxblood: '#6e2027', magenta: '#a8326e', java: '#5a4636', yellow: '#e5c84a', white: '#f2f2f2', ivory: '#efe7d7', cream: '#efe7d7', sky: '#9fb6c9', blue: '#2f5f9a', cobalt: '#2a52be', pink: '#e59ab0', purple: '#6c4a8c', violet: '#6c4a8c', orange: '#e2652e', camel: '#b8946a', sand: '#d8c7a5', stone: '#b9b3a6', silver: '#c0c4c8', teal: '#2a7f7a', aqua: '#4fb3bf', mint: '#a8d8c0', sage: '#9caf88', rose: '#d99aa0', raisin: '#5b3a46', smoke: '#7d8a99', stainless: '#c8ccd0', seafoam: '#8fd1c0', burgundy: '#6e2032', rust: '#b5562e', gold: '#c9a646', coral: '#ef7f6b', lavender: '#b6a4d6', camo: '#6b6b4a', camouflage: '#6b6b4a', forest: '#2c4a36', moss: '#6b7a3a', slate: '#59646e', denim: '#4a6a8c', espresso: '#3b2a22', chocolate: '#4a3022', bone: '#e8e0cf', natural: '#e8e0cf', hammertone: '#4f6b52' };
  const FAM = [['Black', /black|onyx|jet|espresso/], ['Grey', /grey|gray|charcoal|heather|silver|stainless|slate|smoke|stone|graphite|pewter|steel/], ['White', /white|ivory|cream|bone|natural|glacier|frost|chalk/], ['Blue', /blue|navy|cobalt|sky|denim|aqua|teal|lake|ocean|ultramarine|naval|indigo|cenote|pacific|sea|azure|bay/], ['Green', /green|olive|sage|moss|forest|mint|jungle|pine|camo|hammertone|juniper|seafoam|evergreen|ranger/], ['Brown & tan', /brown|tan|khaki|camel|java|sand|chocolate|coffee|mocha|oak|wood|bronze|copper|rust|clay|desert|cedar/], ['Red & pink', /red|pink|rose|coral|burgundy|oxblood|magenta|berry|raisin|wine|cherry|fig|mulberry|cranberry/], ['Yellow & orange', /yellow|orange|gold|sun|firefly|mustard|amber|peach|apricot/], ['Purple', /purple|violet|lavender|plum|lilac|huckleberry/]];
  const famOf = c => { const l = c.toLowerCase(); const f = FAM.find(([, re]) => re.test(l)); return f ? f[0] : 'Multi & other'; };
  const FAMHEX = { Black: '#1d1d1d', Grey: '#9aa0a6', White: '#f4f2ee', Blue: '#2f5f9a', Green: '#2f5d43', 'Brown & tan': '#a07850', 'Red & pink': '#b5332e', 'Yellow & orange': '#e5a43a', Purple: '#6c4a8c', 'Multi & other': 'conic-gradient(#e2652e,#2aa7dc,#2f5d43,#e5c84a,#e2652e)' };
  const sw = c => { const l = c.toLowerCase(); if (COLORS[l]) return COLORS[l]; const w = l.split(/[ /\-]+/).reverse().find(x => COLORS[x]); return w ? COLORS[w] : FAMHEX[famOf(c)] || '#c9c2b5'; };

  /* ---------- product card ---------- */
  const wish = new Set(store.get('co_wish', []));
  function card(p, badge) {
    const sizes = (p.s || []).filter(s => !(p.sx || []).includes(s));
    const b = badge || (p.cp ? ['Sale', 'badge--sun'] : p.nw ? ['New', ''] : null);
    return `<article class="card" data-id="${esc(p.id)}">
      <div class="card__media">
        ${b ? `<span class="badge ${b[1] || ''}">${esc(b[0])}</span>` : ''}
        <button class="wish ${wish.has(p.id) ? 'is-on' : ''}" data-wish="${esc(p.id)}" aria-label="Save to wishlist"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg></button>
        <a href="${url.product(p.id)}" class="card__link" aria-label="${esc(p.t)}"></a>
        <img class="img1 ${p.i2 ? 'has2' : ''}" src="${esc(p.i)}" alt="${esc(p.t)}" loading="lazy">
        ${p.i2 ? `<img class="img2" src="${esc(p.i2)}" alt="" loading="lazy">` : ''}
        <div class="quick">
          ${sizes.length > 1 ? `<small>Quick add · pick a size</small><div class="quick__sizes">${sizes.slice(0, 8).map(s => `<button data-add="${esc(p.id)}" data-var="${esc([p.co && p.co[0], s].filter(Boolean).join(' / '))}">${esc(s)}</button>`).join('')}</div>`
            : `<button class="btn btn--ink" data-add="${esc(p.id)}" data-var="${esc([p.co && p.co[0], sizes[0]].filter(Boolean).join(' / '))}">Add to bag · ${money(p.p)}</button>`}
        </div>
      </div>
      <div class="card__info">
        <div class="card__brand">${esc(p.b)}</div>
        <h3 class="card__title"><a href="${url.product(p.id)}">${esc(p.t)}</a></h3>
        <div class="card__row"><span class="card__price">${p.cp ? `<s>${money(p.cp)}</s> ` : ''}${money(p.p)}</span>
          <span class="swatches">${(p.co || []).slice(0, 4).map(c => `<i style="background:${sw(c)}" title="${esc(c)}"></i>`).join('')}${(p.co || []).length > 4 ? `<em>+${p.co.length - 4}</em>` : ''}</span></div>
      </div>
    </article>`;
  }

  /* ---------- announcement + open status ---------- */
  const msgs = $$('.announce__msgs p');
  if (msgs.length) {
    let ai = 0;
    const show = n => { msgs[ai].classList.remove('is-active'); msgs[ai].classList.add('is-out'); const o = msgs[ai]; setTimeout(() => o.classList.remove('is-out'), 600); ai = (n + msgs.length) % msgs.length; msgs[ai].classList.add('is-active'); };
    let t = setInterval(() => show(ai + 1), 4500);
    $$('[data-ann]').forEach(b => b.addEventListener('click', () => { clearInterval(t); show(ai + +b.dataset.ann); t = setInterval(() => show(ai + 1), 4500); }));
  }
  function openStatus() {
    const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Detroit' }));
    const d = now.getDay(), h = now.getHours() + now.getMinutes() / 60, close = d === 6 ? 20 : 18, open = 10, isOpen = h >= open && h < close;
    const fmt = x => (x > 12 ? x - 12 : x) + (x >= 12 ? ' PM' : ' AM');
    $$('[data-open-status]').forEach(el => { el.textContent = isOpen ? `Open now · until ${fmt(close)}` : (h < open ? 'Opens today at 10 AM' : 'Closed · opens 10 AM'); el.classList.toggle('is-closed', !isOpen); });
    $$('[data-day]').forEach(el => el.classList.toggle('is-today', +el.dataset.day === d));
  }
  openStatus(); setInterval(openStatus, 60000);
  function openLong() {
    const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Detroit' }));
    const d = now.getDay(), h = now.getHours() + now.getMinutes() / 60, close = d === 6 ? 20 : 18, isOpen = h >= 10 && h < close;
    $$('[data-open-status-long]').forEach(el => { el.textContent = isOpen ? `Open now · closes at ${close - 12} PM today` : (h < 10 ? 'Closed now · opens today at 10 AM' : 'Closed now · opens tomorrow at 10 AM'); el.parentElement.classList.toggle('is-closed', !isOpen); });
  }
  openLong();
  const MAPS = {
    street: 'https://www.google.com/maps/embed?pb=!4v1787864957492!6m8!1m7!1sCAoSHENJQUJJaEFCSERmbTdnNzVPaXRYR0dheFdCUGY.!2m2!1d42.40307622614422!2d-86.27520624490705!3f346.009004418668!4f-25.752583222687903!5f0.7820865974627469',
    sat: 'https://www.google.com/maps?q=412+Phoenix+St,+South+Haven,+MI+49090&t=k&z=18&output=embed',
    map: 'https://www.google.com/maps?q=412+Phoenix+St,+South+Haven,+MI+49090&z=15&output=embed'
  };
  $$('.mtab').forEach(t => t.addEventListener('click', () => { $$('.mtab').forEach(x => x.classList.toggle('is-active', x === t)); $('#mapFrame').src = MAPS[t.dataset.map]; }));

  /* ---------- sticky header ---------- */
  const header = $('#header');
  let lastY = 0;
  addEventListener('scroll', () => {
    const y = scrollY;
    header.classList.toggle('is-stuck', y > 60);
    header.classList.toggle('is-hidden', y > 700 && y > lastY + 4 && !document.body.classList.contains('is-locked'));
    if (y < lastY - 4) header.classList.remove('is-hidden');
    lastY = y;
  }, { passive: true });

  /* ---------- toast ---------- */
  let tT;
  function toast(msg) { const t = $('#toast'); $('span', t).textContent = msg; t.classList.add('is-on'); clearTimeout(tT); tT = setTimeout(() => t.classList.remove('is-on'), 2400); }

  /* ---------- cart ---------- */
  let cart = store.get('co_cart', []).filter(l => ALL[l.id]);
  const saveCart = () => store.set('co_cart', cart);
  const cartTotal = () => cart.reduce((a, l) => a + ALL[l.id].p * l.q, 0);
  function addToCart(id, v = '', q = 1, silent) {
    if (!ALL[id]) return;
    const ex = cart.find(l => l.id === id && l.v === v);
    ex ? ex.q += q : cart.push({ id, v, q });
    saveCart(); renderCart();
    $$('.bag-btn').forEach(b => { b.classList.remove('is-bump'); void b.offsetWidth; b.classList.add('is-bump'); });
    if (!silent) openCart();
  }
  const upsellPool = () => { const inCart = new Set(cart.map(l => l.id)); return (D.up || []).concat(LIST.filter(p => /Socks|Hats|Drinkware/.test(p.lab) && p.p < 40).slice(0, 8)).filter((p, i, a) => ALL[p.id] && !inCart.has(p.id) && a.findIndex(x => x.id === p.id) === i).map(p => ALL[p.id]); };
  function renderCart() {
    const count = cart.reduce((a, l) => a + l.q, 0), total = cartTotal();
    $$('[data-cart-count]').forEach(e => e.textContent = count);
    const C = $('#cart'); if (!C) return;
    C.classList.toggle('is-empty', !cart.length);
    $('#cartItems').innerHTML = cart.map((l, i) => { const p = ALL[l.id]; return `<li class="citem">
      <a class="citem__img" href="${url.product(p.id)}"><img src="${esc(p.i)}" alt=""></a>
      <div><small>${esc(p.b)}</small><h5><a href="${url.product(p.id)}">${esc(p.t)}</a></h5>${l.v ? `<div class="citem__var">${esc(l.v)}</div>` : ''}
      <div class="citem__row"><div style="display:flex;align-items:center"><div class="qty"><button data-q="${i}" data-d="-1" aria-label="Less"><svg><use href="#i-minus"/></svg></button><span>${l.q}</span><button data-q="${i}" data-d="1" aria-label="More"><svg><use href="#i-plus"/></svg></button></div><button class="citem__rm" data-rm="${i}">Remove</button></div>
      <span class="citem__price">${money(p.p * l.q)}</span></div></div></li>`; }).join('');
    $('#cartTotal').textContent = money(total);
    const left = FREE_SHIP - total, pct = Math.min(total / FREE_SHIP, 1) * 100;
    $$('[data-ship-bar]').forEach(b => b.style.width = pct + '%'); $$('.ship__truck').forEach(t => t.style.left = pct + '%');
    $$('.ship').forEach(s => s.classList.toggle('is-free', left <= 0));
    $$('[data-ship-msg]').forEach(m => m.innerHTML = left <= 0 ? 'Nice! Your order ships <b style="color:inherit">free</b>' : `You're <b>${money(left)}</b> away from free shipping`);
    const ups = upsellPool().slice(0, 8);
    $('#upRail').innerHTML = ups.map(p => `<div class="ucard"><a class="ucard__img" href="${url.product(p.id)}"><img src="${esc(p.i)}" alt="" loading="lazy"></a><h5>${esc(p.t)}</h5><div class="ucard__row"><b>${money(p.p)}</b><button data-up="${esc(p.id)}">+ Add</button></div></div>`).join('');
    $('.upsell').style.display = ups.length ? '' : 'none';
    if (PAGE === 'cart') renderCartPage();
  }
  function cartClick(e) {
    const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]'), up = e.target.closest('[data-up]');
    if (q) { const l = cart[+q.dataset.q]; l.q += +q.dataset.d; if (l.q < 1) cart.splice(+q.dataset.q, 1); saveCart(); renderCart(); }
    if (rm) { cart.splice(+rm.dataset.rm, 1); saveCart(); renderCart(); }
    if (up) { const p = ALL[up.dataset.up]; up.textContent = 'Added ✓'; up.classList.add('is-added'); setTimeout(() => addToCart(p.id, [p.co && p.co[0], p.s && p.s[0]].filter(Boolean).join(' / '), 1, true), 350); toast(p.t + ' added'); }
  }
  $('#cart').addEventListener('click', cartClick);
  $('#checkout').addEventListener('click', () => toast('Prototype: this opens Shopify checkout'));

  /* ---------- layers ---------- */
  const body = document.body;
  function openCart() { closeAll(); body.classList.add('cart-open', 'is-locked'); $('#cart').setAttribute('aria-hidden', 'false'); }
  function closeAll() {
    body.classList.remove('cart-open', 'menu-open', 'is-locked', 'filters-open');
    $$('.qv,.search,.modal').forEach(x => x.classList.remove('is-open'));
    $$('#cart,#menu,#qv,#search').forEach(x => x.setAttribute('aria-hidden', 'true'));
  }
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]');
    if (o) {
      e.preventDefault();
      const w = o.dataset.open;
      if (w === 'cart') { if (PAGE === 'cart') { scrollTo({ top: 0, behavior: 'smooth' }); return; } openCart(); }
      if (w === 'menu') { closeAll(); body.classList.add('menu-open', 'is-locked'); }
      if (w === 'search') { closeAll(); $('#search').classList.add('is-open'); body.classList.add('is-locked'); setTimeout(() => $('#searchInput').focus(), 200); }
      if (w === 'filters') { body.classList.add('filters-open', 'is-locked'); }
      if (w === 'sizeguide') { $('#sizeGuide').classList.add('is-open'); body.classList.add('is-locked'); }
      return;
    }
    if (e.target.closest('[data-close]') || e.target.classList.contains('qv') || e.target.classList.contains('search') || e.target.classList.contains('modal')) { closeAll(); }
    const add = e.target.closest('[data-add]');
    if (add) { e.preventDefault(); addToCart(add.dataset.add, add.dataset.var || ''); }
    const w = e.target.closest('[data-wish]');
    if (w) {
      e.preventDefault(); const id = w.dataset.wish;
      wish.has(id) ? wish.delete(id) : wish.add(id); store.set('co_wish', [...wish]);
      $$(`[data-wish="${CSS.escape(id)}"]`).forEach(x => x.classList.toggle('is-on', wish.has(id)));
      toast(wish.has(id) ? 'Saved to your wishlist' : 'Removed from wishlist');
      if (PAGE === 'account') renderWishlist();
    }
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });

  /* ---------- predictive search ---------- */
  const PAGES = [['Our story & store', 'about/'], ['Contact us', 'contact/'], ['FAQ', 'faq/'], ['Shipping policy', 'shipping/'], ['Returns & refunds', 'returns/'], ['Coastal Cares donations', 'coastal-cares/'], ['Things to do in South Haven', 'south-haven/'], ['All brands', 'brands/'], ['The Lakeshore Journal', 'blog/'], ['Privacy policy', 'privacy/'], ['Terms of service', 'terms/'], ['My account', 'account/login/']];
  const match = (p, q) => q.split(/\s+/).every(w => (p.t + ' ' + p.b + ' ' + p.lab + ' ' + p.type + ' ' + (p.tags || []).join(' ') + ' ' + (p.co || []).join(' ')).toLowerCase().includes(w));
  function doSearch(q) {
    q = q.trim().toLowerCase();
    const box = $('#searchRes'); if (!box) return;
    if (!q) { box.innerHTML = ''; return; }
    const prods = LIST.filter(p => match(p, q));
    const pages = PAGES.filter(([t]) => t.toLowerCase().includes(q)).slice(0, 3);
    const brands = [...new Set(LIST.map(p => p.b))].filter(b => b.toLowerCase().includes(q)).slice(0, 3);
    box.innerHTML = `<div class="sgrid">${prods.slice(0, 6).map(p => `<a class="sres" href="${url.product(p.id)}"><img src="${esc(p.i)}" alt=""><div><small>${esc(p.b)}</small><strong>${esc(p.t)}</strong><small>${money(p.p)}</small></div></a>`).join('') || `<p class="sres__none">No products match “${esc(q)}”. Try a brand or a category like “jacket”.</p>`}</div>
      ${brands.length || pages.length ? `<div class="slinks">${brands.map(b => `<a href="${url.brand(b)}"><svg><use href="#i-tag"/></svg>Shop ${esc(b)}</a>`).join('')}${pages.map(([t, u]) => `<a href="${R + u}"><svg><use href="#i-file"/></svg>${esc(t)}</a>`).join('')}</div>` : ''}
      ${prods.length ? `<a class="sall" href="${R}search/?q=${encodeURIComponent(q)}">See all ${prods.length} results <svg><use href="#i-arrow"/></svg></a>` : ''}`;
  }
  const si = $('#searchInput');
  if (si) {
    si.addEventListener('input', e => doSearch(e.target.value));
    si.addEventListener('keydown', e => { if (e.key === 'Enter' && si.value.trim()) location.href = R + 'search/?q=' + encodeURIComponent(si.value.trim()); });
    $$('.search__pop button').forEach(b => b.addEventListener('click', () => { si.value = b.textContent; doSearch(b.textContent); }));
  }

  /* ---------- reveal ---------- */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' }) : null;
  const reveal = (root = document) => $$('[data-rv]:not(.is-in)', root).forEach(el => io ? io.observe(el) : el.classList.add('is-in'));

  /* ---------- accordions (single source for FAQ, PDP, policies) ---------- */
  document.addEventListener('click', e => {
    const s = e.target.closest('.acc__q'); if (!s) return;
    const it = s.parentElement; const open = !it.classList.contains('is-open');
    if (it.parentElement.dataset.single !== undefined) $$('.acc__item', it.parentElement).forEach(x => x.classList.remove('is-open'));
    it.classList.toggle('is-open', open); s.setAttribute('aria-expanded', open);
  });

  /* ======================================================================
     COLLECTIONS / BRAND / SEARCH LISTING
     ====================================================================== */
  const U = 'https://images.unsplash.com/photo-';
  const COLS = {
    all: { t: 'Shop all', em: 'gear', k: 'Everything in the shop', d: 'Apparel, footwear and gear from 30+ outdoor brands, all picked by our team in South Haven.', img: R + 'img/store-apparel.jpg', f: () => true },
    new: { t: 'New', em: 'arrivals', k: 'Just landed', d: 'Fresh layers, drinkware and gear, added to the shop every week.', img: R + 'img/store-front-wall.jpg', f: p => p.nw },
    best: { t: 'Best', em: 'sellers', k: 'Local favorites', d: 'The pieces our customers come back for, season after season.', img: R + 'img/store-aisle.jpg', f: p => BEST_IDS.includes(p.id) || /Renegade|Ferrosi|Rambler|Quencher|TechNest|Performance Jogger/i.test(p.t) },
    men: { t: "Men's", em: 'apparel', k: 'Shop men', d: 'Trail pants, jackets, shirts and swim for life around the lake.', img: U + '1551632811-561732d1e306?w=1600&q=70&auto=format&fit=crop', f: p => p.dept === 'men' && p.kind !== 'gear' },
    women: { t: "Women's", em: 'apparel', k: 'Shop women', d: 'Shorts, layers, jackets and boots made to move, from trail to beach.', img: U + '1414016642750-7fdd78dc33d9?w=1600&q=70&auto=format&fit=crop', f: p => p.dept === 'women' },
    outerwear: { t: 'Jackets &', em: 'outerwear', k: 'Layer up', d: 'Down, fleece, shells and vests for windy Lake Michigan days.', img: U + '1464822759023-fed622ff2c3b?w=1600&q=70&auto=format&fit=crop', f: p => p.lab === 'Jackets & vests' },
    footwear: { t: 'Boots &', em: 'shoes', k: 'Footwear', d: 'Waterproof boots for wet docks, muddy trails and snowy downtown walks.', img: U + '1532339142463-fd0a8979791a?w=1600&q=70&auto=format&fit=crop', f: p => p.kind === 'footwear' },
    drinkware: { t: 'Drink', em: 'ware', k: 'YETI · Stanley · Coastal', d: 'Tumblers, bottles and jugs that keep drinks cold all beach day.', img: R + 'img/cat/drinkware.jpg', f: p => p.cat === 'drinkware' },
    camp: { t: 'Camp &', em: 'hike', k: 'Gear', d: 'Hammocks, chairs, packs, lanterns and everything for a night outside.', img: U + '1496080174650-637e3f22fa03?w=1600&q=70&auto=format&fit=crop', f: p => p.cat === 'camp' },
    blankets: { t: 'Towels &', em: 'blankets', k: 'Beach & camp', d: 'Sand-free beach towels, puffy camp blankets and heritage wool.', img: R + 'img/cat/blankets.jpg', f: p => p.cat === 'blankets' },
    accessories: { t: 'Hats &', em: 'accessories', k: 'Finish the look', d: 'Hats, beanies, socks, gloves and belts. Easy gifts, too.', img: R + 'img/cat/hats.jpg', f: p => p.cat === 'accessories' },
    body: { t: 'Bath &', em: 'body', k: 'Inis · Dr. Squatch', d: 'Sea-inspired fragrance, soap and gifts that smell like a lake breeze.', img: U + '1509316975850-ff9c5deb0cd9?w=1600&q=70&auto=format&fit=crop', f: p => p.cat === 'body' },
    gifts: { t: 'Gifts under', em: '$60', k: 'Gift guide', d: 'Easy wins for the outdoor people in your life.', img: U + '1478131143081-80f7f84ca84d?w=1600&q=70&auto=format&fit=crop', f: p => p.p <= 60 && p.kind !== 'footwear' }
  };
  const SIZE_ORDER = ['XXS', 'XS', 'S', 'M', 'L', 'XL', '2XL', 'XXL', '3XL', '4XL', 'OS', 'One Size'];
  const sizeKey = s => { const i = SIZE_ORDER.indexOf(String(s).toUpperCase()); if (i >= 0) return [0, i]; const n = parseFloat(s); return isNaN(n) ? [2, 0] : [1, n]; };
  const sortSizes = a => a.sort((x, y) => { const a1 = sizeKey(x), b1 = sizeKey(y); return a1[0] - b1[0] || a1[1] - b1[1] || String(x).localeCompare(y); });

  function listing(opts) {
    const base = opts.items;
    const st = { lab: new Set(), b: new Set(), s: new Set(), c: new Set(), max: 0, min: 0, sort: qs.get('sort') || 'featured', n: 24, dept: new Set() };
    (qs.get('type') || '').split(',').filter(Boolean).forEach(x => st.lab.add(x));
    (qs.get('brand') || '').split(',').filter(Boolean).forEach(x => st.b.add(x));
    (qs.get('size') || '').split(',').filter(Boolean).forEach(x => st.s.add(x));
    (qs.get('color') || '').split(',').filter(Boolean).forEach(x => st.c.add(x));
    const maxP = Math.ceil(Math.max(50, ...base.map(p => p.p)) / 10) * 10;
    st.min = +qs.get('min') || 0; st.max = +qs.get('max') || maxP;
    const grid = $('#pgrid'), side = $('#filters');

    const pass = (p, skip) =>
      (skip === 'lab' || !st.lab.size || st.lab.has(p.lab)) &&
      (skip === 'b' || !st.b.size || st.b.has(p.b)) &&
      (skip === 's' || !st.s.size || (p.s || []).some(s => st.s.has(s) && !(p.sx || []).includes(s))) &&
      (skip === 'c' || !st.c.size || (p.co || []).some(c => st.c.has(famOf(c)))) &&
      (skip === 'dept' || !st.dept.size || st.dept.has(p.dept)) &&
      p.p >= st.min && p.p <= st.max;
    const count = (key, fn) => { const m = new Map(); base.filter(p => pass(p, key)).forEach(p => fn(p).forEach(v => m.set(v, (m.get(v) || 0) + 1))); return m; };

    function group(id, title, entries, key, render, open = true) {
      if (entries.length < 2 && !entries.some(([v]) => st[key].has(v))) return '';
      return `<details class="fgroup" ${open ? 'open' : ''} data-key="${key}"><summary>${title}${st[key].size ? `<b>${st[key].size}</b>` : ''}<svg><use href="#i-chev"/></svg></summary><div class="fgroup__body fgroup__body--${id}">${entries.map(([v, n]) => render(v, n, st[key].has(v))).join('')}</div></details>`;
    }
    function renderFilters() {
      const labs = [...count('lab', p => [p.lab])].sort((a, b) => b[1] - a[1]);
      const brands = [...count('b', p => [p.b])].sort((a, b) => a[0].localeCompare(b[0]));
      const sizes = count('s', p => (p.s || []).filter(s => !(p.sx || []).includes(s)));
      const sizeE = sortSizes([...sizes.keys()]).slice(0, 36).map(k => [k, sizes.get(k)]);
      const cols = [...count('c', p => [...new Set((p.co || []).map(famOf))])].sort((a, b) => b[1] - a[1]);
      const depts = [...count('dept', p => [p.dept])];
      const chk = key => (v, n, on) => `<label class="fchk"><input type="checkbox" data-f="${key}" value="${esc(v)}" ${on ? 'checked' : ''}><span class="fchk__box"><svg><use href="#i-check"/></svg></span><span class="fchk__t">${esc(v)}</span><em>${n}</em></label>`;
      side.innerHTML = `
        ${opts.showDept ? group('dept', 'Department', depts.map(([v, n]) => [v, n]), 'dept', (v, n, on) => chk('dept')(v === 'men' ? 'men' : v, n, on).replace(`>${v}<`, `>${{ men: 'Men', women: 'Women', unisex: 'Gear & unisex' }[v] || v}<`)) : ''}
        ${group('lab', 'Category', labs, 'lab', chk('lab'))}
        ${opts.hideBrand ? '' : group('b', 'Brand', brands, 'b', chk('b'), brands.length < 9)}
        ${group('s', 'Size', sizeE, 's', (v, n, on) => `<button class="fsize ${on ? 'is-on' : ''}" data-f="s" data-v="${esc(v)}" title="${n} products">${esc(v)}</button>`)}
        ${group('c', 'Color', cols, 'c', (v, n, on) => `<button class="fcol ${on ? 'is-on' : ''}" data-f="c" data-v="${esc(v)}"><i style="background:${FAMHEX[v]}"></i><span>${esc(v)}</span><em>${n}</em></button>`)}
        <details class="fgroup" open><summary>Price<svg><use href="#i-chev"/></svg></summary><div class="fgroup__body">
          <div class="fprice"><label>Min<span>$<input type="number" min="0" max="${maxP}" value="${st.min}" data-price="min"></span></label><i></i><label>Max<span>$<input type="number" min="0" max="${maxP}" value="${st.max}" data-price="max"></span></label></div>
          <input type="range" class="frange" min="0" max="${maxP}" step="5" value="${st.max}" data-price="range" aria-label="Maximum price">
          <div class="fquick">${[25, 50, 100, 200].filter(v => v < maxP).map(v => `<button data-pq="${v}">Under $${v}</button>`).join('')}</div>
        </div></details>
        <div class="fpickup"><svg><use href="#i-store"/></svg><div><b>In stock in South Haven</b><small>Every item here can be picked up at 412 Phoenix St.</small></div></div>`;
    }
    function sorted(arr) {
      const a = arr.slice();
      if (st.sort === 'price-asc') a.sort((x, y) => x.p - y.p);
      else if (st.sort === 'price-desc') a.sort((x, y) => y.p - x.p);
      else if (st.sort === 'new') a.sort((x, y) => (y.at || '').localeCompare(x.at || ''));
      else if (st.sort === 'az') a.sort((x, y) => x.t.localeCompare(y.t));
      else if (opts.featured) a.sort(opts.featured);
      return a;
    }
    function chips() {
      const c = [];
      st.lab.forEach(v => c.push(['lab', v, v])); st.b.forEach(v => c.push(['b', v, v])); st.s.forEach(v => c.push(['s', v, 'Size ' + v])); st.c.forEach(v => c.push(['c', v, v])); st.dept.forEach(v => c.push(['dept', v, v]));
      if (st.min > 0 || st.max < maxP) c.push(['price', '', `$${st.min}–$${st.max}`]);
      $('#active').innerHTML = c.length ? c.map(([k, v, t]) => `<button class="achip" data-rm-f="${k}" data-v="${esc(v)}">${esc(t)}<svg><use href="#i-close"/></svg></button>`).join('') + `<button class="aclear" data-clear>Clear all</button>` : '';
    }
    function syncUrl() {
      const u = new URLSearchParams(location.search);
      const setP = (k, v) => v ? u.set(k, v) : u.delete(k);
      setP('type', [...st.lab].join(',')); setP('brand', [...st.b].join(',')); setP('size', [...st.s].join(',')); setP('color', [...st.c].join(','));
      setP('min', st.min > 0 ? st.min : ''); setP('max', st.max < maxP ? st.max : ''); setP('sort', st.sort !== 'featured' ? st.sort : '');
      history.replaceState(null, '', location.pathname + (u.toString() ? '?' + u : ''));
    }
    function render(keepN) {
      if (!keepN) st.n = 24;
      const res = sorted(base.filter(p => pass(p)));
      const shown = res.slice(0, st.n);
      const cards = shown.map(p => card(p));
      const clean = !st.lab.size && !st.b.size && !st.s.size && !st.c.size && st.max === maxP && st.min === 0;
      if (opts.promo && clean && cards.length > 6) cards.splice(5, 0, opts.promo);
      grid.innerHTML = cards.join('') || `<div class="pempty"><svg><use href="#i-compass"/></svg><h3>Nothing matches those filters</h3><p>Try removing a filter, or ask us in the shop. We can often order it in.</p><button class="btn btn--ink" data-clear>Clear filters</button></div>`;
      $$('[data-count]').forEach(e => e.textContent = res.length);
      const more = $('#more');
      more.hidden = res.length <= st.n;
      $('#moreTxt').textContent = `Showing ${Math.min(st.n, res.length)} of ${res.length}`;
      $('#moreBar').style.width = (Math.min(st.n, res.length) / Math.max(res.length, 1) * 100) + '%';
      renderFilters(); chips(); syncUrl();
      $$('[data-sub]').forEach(b => b.classList.toggle('is-active', b.dataset.sub === '' ? !st.lab.size : st.lab.size === 1 && st.lab.has(b.dataset.sub)));
    }
    // sub-category pills
    const subs = [...new Set(base.map(p => p.lab))];
    const subBox = $('#subs');
    if (subBox && subs.length > 1) subBox.innerHTML = `<button class="sub" data-sub="">All</button>` + subs.sort((a, b) => base.filter(p => p.lab === b).length - base.filter(p => p.lab === a).length).map(s => `<button class="sub" data-sub="${esc(s)}">${esc(s)}<em>${base.filter(p => p.lab === s).length}</em></button>`).join('');
    document.addEventListener('click', e => {
      const sb = e.target.closest('[data-sub]'); if (sb) { st.lab.clear(); if (sb.dataset.sub) st.lab.add(sb.dataset.sub); render(); }
      const fb = e.target.closest('button[data-f]'); if (fb) { const k = fb.dataset.f, v = fb.dataset.v; st[k].has(v) ? st[k].delete(v) : st[k].add(v); render(); }
      const rmf = e.target.closest('[data-rm-f]'); if (rmf) { const k = rmf.dataset.rmF; if (k === 'price') { st.min = 0; st.max = maxP; } else st[k].delete(rmf.dataset.v); render(); }
      if (e.target.closest('[data-clear]')) { ['lab', 'b', 's', 'c', 'dept'].forEach(k => st[k].clear()); st.min = 0; st.max = maxP; render(); }
      const pq = e.target.closest('[data-pq]'); if (pq) { st.min = 0; st.max = +pq.dataset.pq; render(); }
      const g = e.target.closest('[data-grid]'); if (g) { $$('[data-grid]').forEach(x => x.classList.toggle('is-on', x === g)); grid.dataset.cols = g.dataset.grid; }
    });
    side.addEventListener('change', e => {
      const t = e.target;
      if (t.dataset.f) { const k = t.dataset.f; t.checked ? st[k].add(t.value) : st[k].delete(t.value); render(); }
      if (t.dataset.price === 'min') { st.min = Math.max(0, +t.value || 0); render(); }
      if (t.dataset.price === 'max') { st.max = Math.min(maxP, +t.value || maxP); render(); }
      if (t.dataset.price === 'range') { st.max = +t.value; render(); }
    });
    side.addEventListener('input', e => { if (e.target.dataset.price === 'range') { const m = $('[data-price="max"]', side); if (m) m.value = e.target.value; } });
    $('#sort').value = st.sort;
    $('#sort').addEventListener('change', e => { st.sort = e.target.value; render(); });
    $('#moreBtn').addEventListener('click', () => { st.n += 24; render(true); });
    render();
  }

  if (PAGE === 'collection') {
    const bName = qs.get('b');
    const key = COLS[qs.get('c')] ? qs.get('c') : 'all';
    if (bName) {
      const items = LIST.filter(p => p.b.toLowerCase() === bName.toLowerCase());
      const bi = brandInfo(bName) || {};
      const name = items[0] ? items[0].b : bName;
      document.title = `${name} | Coastal Outdoors, South Haven MI`;
      $('#crumbs').innerHTML = `<a href="${url.home()}">Home</a><span>/</span><a href="${R}brands/">Brands</a><span>/</span><b>${esc(name)}</b>`;
      $('#colHero').classList.add('chero--brand');
      $('#colHero').innerHTML = `<div class="chero__brand">
          <div class="chero__logo">${bi.logo ? `<img src="${R + bi.logo}" alt="${esc(name)} logo">` : `<b>${esc(name)}</b>`}</div>
          <div><p class="kicker">Brand · ${items.length} products</p><h1 class="h1">${esc(name)}</h1><p class="chero__d">${esc(bi.d || `Shop ${name} at Coastal Outdoors in South Haven, Michigan. In stock in our shop and online.`)}</p>
          <div class="chero__meta"><span><svg><use href="#i-store"/></svg>Try it on in South Haven</span><span><svg><use href="#i-truck"/></svg>Free shipping over $${FREE_SHIP}</span></div></div>
        </div>
        ${items[0] ? `<div class="chero__peek">${items.slice(0, 3).map(p => `<img src="${esc(p.i)}" alt="" loading="lazy">`).join('')}</div>` : ''}`;
      $('#colTitle').textContent = name;
      $('#seoTxt').innerHTML = `<h2>About ${esc(name)} at Coastal Outdoors</h2><p>${esc(bi.d || '')} We carry ${items.length} ${esc(name)} products at our shop on Phoenix Street in downtown South Haven, two blocks from South Beach. Come try them on, or order online and pick up in store.</p>`;
      listing({ items, hideBrand: true, featured: (a, b) => (b.nw - a.nw) });
    } else {
      const C = COLS[key];
      document.title = `${C.t} ${C.em} | Coastal Outdoors, South Haven MI`;
      $('#crumbs').innerHTML = `<a href="${url.home()}">Home</a><span>/</span>${key !== 'all' ? `<a href="${url.col('all')}">Shop</a><span>/</span>` : ''}<b>${esc(C.t + ' ' + C.em)}</b>`;
      $('#colHero').innerHTML = `<img class="chero__bg" src="${C.img}" alt="">
        <div class="chero__txt"><p class="kicker kicker--light">${esc(C.k)}</p><h1 class="h1">${esc(C.t)} <em>${esc(C.em)}</em></h1><p class="chero__d">${esc(C.d)}</p></div>
        <div class="chero__count"><b data-count>0</b><small>products</small></div>`;
      $('#colTitle').textContent = C.t + ' ' + C.em;
      $('#colNav').innerHTML = Object.entries(COLS).filter(([k]) => k !== key).slice(0, 12).map(([k, c]) => `<a href="${url.col(k)}">${esc(c.t + ' ' + c.em)}</a>`).join('');
      const items = LIST.filter(C.f);
      $('#seoTxt').innerHTML = `<h2>${esc(C.t + ' ' + C.em)} in South Haven, Michigan</h2><p>${esc(C.d)} Every product on this page is stocked at Coastal Outdoors, 412 Phoenix St, in downtown South Haven. Shop online with free shipping over $${FREE_SHIP}, or buy online and pick up in store, usually within 2 hours.</p>`;
      listing({
        items, showDept: key === 'all' || key === 'new' || key === 'best' || key === 'gifts' || key === 'outerwear',
        featured: key === 'best' ? (a, b) => (BEST_IDS.indexOf(a.id) + 1 || 999) - (BEST_IDS.indexOf(b.id) + 1 || 999) : (a, b) => (b.nw - a.nw) || ((b.i2 ? 1 : 0) - (a.i2 ? 1 : 0)),
        promo: `<a href="${R}about/#visit" class="ptile"><img src="${R}img/store-aisle.jpg" alt="" loading="lazy"><small>Buy online · pick up in store</small><h3>Ready in about 2 hours at 412 Phoenix St.</h3><span class="btn btn--sun">Plan your visit <svg><use href="#i-arrow"/></svg></span></a>`
      });
    }
  }

  if (PAGE === 'search') {
    const q = (qs.get('q') || '').trim();
    const inp = $('#searchPageInput'); inp.value = q;
    $('#searchForm').addEventListener('submit', e => { e.preventDefault(); location.href = '?q=' + encodeURIComponent(inp.value.trim()); });
    const items = q ? LIST.filter(p => match(p, q.toLowerCase())) : [];
    $('#qEcho').textContent = q ? `“${q}”` : '';
    const pages = q ? PAGES.filter(([t]) => t.toLowerCase().includes(q.toLowerCase())) : [];
    const posts = q ? JOURNAL.filter(a => (a.t + a.x + a.c).toLowerCase().includes(q.toLowerCase())) : [];
    $('#searchExtra').innerHTML = pages.concat(posts.map(a => [a.t, 'blog/post/?a=' + a.s])).map(([t, u]) => `<a href="${R + u}"><svg><use href="#i-file"/></svg>${esc(t)}</a>`).join('');
    $('#searchExtra').hidden = !(pages.length || posts.length);
    if (!q || !items.length) {
      $('#listing').hidden = true; $('#searchEmpty').hidden = false;
      $('#searchEmptyTitle').textContent = q ? `No products found for “${q}”` : 'What are you looking for?';
      $('#searchSuggest').innerHTML = LIST.filter(p => BEST_IDS.includes(p.id)).slice(0, 4).map(p => card(p)).join('');
    } else listing({ items, showDept: true });
  }

  /* ======================================================================
     PRODUCT PAGE
     ====================================================================== */
  const REVIEWS = [
    { t: 'Great fit', b: 'Great fit, soft, comfortable. All around good shirt. The store was really great to work with as well... very helpful.', n: 'Thomas Frank', d: 'Nov 2026' },
    { t: 'Great shorts!', b: "Medium length, strong stretchy fabric, lovely color. I'm 64 years old and they look better on me than they do on the model.", n: 'Meggie', d: 'Feb 2026' },
    { t: 'Awesome top', b: 'Awesome top, great for hiking. Arrived just in time for my next outdoor trip.', n: 'Anonymous', d: 'Jul 2025' },
    { t: 'Exactly as described', b: 'Shoes were exactly as described. Reasonable price and shipping cost. Fast ship to correct address. Will use again.', n: 'Adrian Petty', d: 'Jul 2025' }
  ];
  const SIZE_APPAREL = `<table class="stable"><thead><tr><th>Size</th><th>Chest (in)</th><th>Waist (in)</th><th>Hips (in)</th></tr></thead><tbody>
    <tr><td>XS</td><td>32–34</td><td>26–28</td><td>33–35</td></tr><tr><td>S</td><td>35–37</td><td>29–31</td><td>36–38</td></tr><tr><td>M</td><td>38–40</td><td>32–34</td><td>39–41</td></tr><tr><td>L</td><td>41–43</td><td>35–37</td><td>42–44</td></tr><tr><td>XL</td><td>44–46</td><td>38–40</td><td>45–47</td></tr><tr><td>2XL</td><td>47–49</td><td>41–43</td><td>48–50</td></tr></tbody></table>`;
  const SIZE_SHOES = `<table class="stable"><thead><tr><th>US men</th><th>US women</th><th>EU</th><th>Foot length (in)</th></tr></thead><tbody>
    <tr><td>7</td><td>8.5</td><td>40</td><td>9.6</td></tr><tr><td>8</td><td>9.5</td><td>41</td><td>9.9</td></tr><tr><td>9</td><td>10.5</td><td>42</td><td>10.2</td></tr><tr><td>10</td><td>11.5</td><td>43</td><td>10.6</td></tr><tr><td>11</td><td>12.5</td><td>44.5</td><td>10.9</td></tr><tr><td>12</td><td>13.5</td><td>46</td><td>11.2</td></tr></tbody></table>`;
  function descHTML(d) {
    if (!d) return '<p>Full product details will come from the product description in Shopify.</p>';
    const lines = d.split('\n'); let out = '', ul = false;
    lines.forEach(l => {
      if (/^•/.test(l)) { if (!ul) { out += '<ul>'; ul = true; } out += `<li>${esc(l.replace(/^•\s*/, ''))}</li>`; }
      else { if (ul) { out += '</ul>'; ul = false; } out += /:$/.test(l) && l.length < 60 ? `<h4>${esc(l)}</h4>` : `<p>${esc(l)}</p>`; }
    });
    return out + (ul ? '</ul>' : '');
  }
  if (PAGE === 'product') {
    const id = qs.get('p');
    const p = ALL[id] || LIST.find(x => x.id === id) || ALL['menss-renegade™-pants-klassik'] || LIST[0];
    const kind = p.kind;
    document.title = `${p.t} by ${p.b} | Coastal Outdoors`;
    const md = document.querySelector('meta[name=description]'); if (md) md.content = `${p.t} by ${p.b}, ${money(p.p)}. In stock at Coastal Outdoors in South Haven, MI. Free shipping over $${FREE_SHIP} or pick up in store.`;
    const colKey = p.kind === 'footwear' ? 'footwear' : p.cat === 'apparel' ? (p.dept === 'women' ? 'women' : 'men') : (COLS[p.cat] ? p.cat : 'all');
    $('#crumbs').innerHTML = `<a href="${url.home()}">Home</a><span>/</span><a href="${url.col(colKey)}">${esc(COLS[colKey].t + ' ' + COLS[colKey].em)}</a><span>/</span><a href="${url.col(colKey, 'type=' + encodeURIComponent(p.lab))}">${esc(p.lab)}</a><span>/</span><b>${esc(p.t)}</b>`;
    const imgs = (p.im && p.im.length ? p.im : [p.i, p.i2].filter(Boolean));
    $('#gMain').innerHTML = imgs.map((u, i) => `<figure class="g__slide" data-i="${i}"><img src="${esc(u)}" alt="${esc(p.t)}${i ? ' view ' + (i + 1) : ''}" ${i ? 'loading="lazy"' : ''}></figure>`).join('');
    $('#gThumbs').innerHTML = imgs.map((u, i) => `<button class="${i ? '' : 'is-on'}" data-g="${i}" aria-label="Image ${i + 1}"><img src="${esc(u.replace('width=1200', 'width=200'))}" alt=""></button>`).join('');
    $('#gDots').innerHTML = imgs.map((u, i) => `<i class="${i ? '' : 'is-on'}"></i>`).join('');
    const gm = $('#gMain');
    const goImg = i => { gm.scrollTo({ left: gm.clientWidth * i, behavior: 'smooth' }); };
    $('#gThumbs').addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b) goImg(+b.dataset.g); });
    gm.addEventListener('scroll', () => { const i = Math.round(gm.scrollLeft / gm.clientWidth); $$('#gThumbs button').forEach((b, k) => b.classList.toggle('is-on', k === i)); $$('#gDots i').forEach((b, k) => b.classList.toggle('is-on', k === i)); }, { passive: true });
    $$('[data-gnav]').forEach(b => b.addEventListener('click', () => { const i = Math.round(gm.scrollLeft / gm.clientWidth) + +b.dataset.gnav; goImg((i + imgs.length) % imgs.length); }));
    // zoom
    gm.addEventListener('mousemove', e => { const f = e.target.closest('.g__slide'); if (!f || !matchMedia('(hover:hover)').matches) return; const r = f.getBoundingClientRect(); f.style.setProperty('--zx', ((e.clientX - r.left) / r.width * 100) + '%'); f.style.setProperty('--zy', ((e.clientY - r.top) / r.height * 100) + '%'); });
    gm.addEventListener('click', e => { const f = e.target.closest('.g__slide'); if (f && matchMedia('(hover:hover)').matches) f.classList.toggle('is-zoom'); });

    $('#pBrand').innerHTML = `<a href="${url.brand(p.b)}">${logoFor(p.b) ? `<img src="${logoFor(p.b)}" alt="">` : ''}${esc(p.b)}</a>`;
    $('#pTitle').textContent = p.t;
    $('#pPrice').innerHTML = `${p.cp ? `<s>${money(p.cp)}</s>` : ''}<b>${money(p.p)}</b>${p.p >= 50 ? `<small>or 4 payments of <b>${money(p.p / 4)}</b> with <span class="shoppay">Shop Pay</span></small>` : ''}`;
    $('#pTemplate').textContent = { apparel: 'Apparel template', footwear: 'Footwear template', gear: 'Gear template' }[kind];
    const sel = { color: (p.co || []).find(c => !(p.cx || []).includes(c)) || '', size: '' };
    const colors = p.co || [], sizes = p.s || [];
    if (sizes.length === 1) sel.size = sizes[0];
    $('#pColors').innerHTML = colors.length ? `<div class="opt__head"><span>Color: <b id="pColorName">${esc(sel.color)}</b></span><span>${colors.length} color${colors.length > 1 ? "s" : ""}</span></div>
      <div class="pswatches">${colors.map(c => `<button class="${c === sel.color ? 'is-on' : ''} ${(p.cx || []).includes(c) ? 'is-out' : ''}" data-color="${esc(c)}" title="${esc(c)}" aria-label="${esc(c)}"><i style="background:${sw(c)}"></i></button>`).join('')}</div>` : '';
    const sizeLabel = kind === 'footwear' ? 'Shoe size (US)' : 'Size';
    $('#pSizes').innerHTML = sizes.length > 1 ? `<div class="opt__head"><span>${sizeLabel}: <b id="pSizeName">${sel.size ? esc(sel.size) : 'Choose a size'}</b></span>${kind !== 'gear' ? `<button class="linkbtn" data-open="sizeguide"><svg><use href="#i-ruler"/></svg>Size guide</button>` : ''}</div>
      <div class="psizes">${sizes.map(s => `<button data-size="${esc(s)}" class="${(p.sx || []).includes(s) ? 'is-out' : ''}" ${(p.sx || []).includes(s) ? 'disabled' : ''}>${esc(s)}</button>`).join('')}</div>
      ${kind === 'footwear' ? '<p class="opt__note">Runs true to size. Between sizes? Go up a half size for thick socks.</p>' : ''}` : '';
    $('#sizeGuideBody').innerHTML = kind === 'footwear' ? SIZE_SHOES : SIZE_APPAREL;
    let qty = 1;
    const ver = () => [sel.color, sel.size].filter(Boolean).join(' / ');
    function updateBuy() {
      const need = sizes.length > 1 && !sel.size;
      $('#pAdd').innerHTML = need ? 'Choose a size' : `Add to bag · ${money(p.p * qty)} <svg><use href="#i-bag"/></svg>`;
      $('#pAdd').classList.toggle('is-need', need);
      $('#sbAdd').textContent = need ? 'Choose a size' : 'Add to bag';
      $('#sbVar').textContent = ver() || p.b;
    }
    document.addEventListener('click', e => {
      const c = e.target.closest('[data-color]');
      if (c) { sel.color = c.dataset.color; $$('[data-color]').forEach(x => x.classList.toggle('is-on', x === c)); $('#pColorName').textContent = sel.color; if (p.ci && p.ci[sel.color] != null) goImg(p.ci[sel.color]); updateBuy(); }
      const s = e.target.closest('[data-size]');
      if (s) { sel.size = s.dataset.size; $$('[data-size]').forEach(x => x.classList.toggle('is-on', x === s)); $('#pSizeName').textContent = sel.size; $('#pSizes').classList.remove('is-shake'); updateBuy(); }
      const qd = e.target.closest('[data-pq]'); if (qd) { qty = Math.max(1, qty + +qd.dataset.pq); $('#pQty').textContent = qty; updateBuy(); }
      if (e.target.closest('#pAdd') || e.target.closest('#sbAdd')) {
        if (sizes.length > 1 && !sel.size) { const ps = $('#pSizes'); ps.scrollIntoView({ behavior: 'smooth', block: 'center' }); ps.classList.remove('is-shake'); void ps.offsetWidth; ps.classList.add('is-shake'); toast('Please choose a size'); return; }
        addToCart(p.id, ver(), qty);
      }
      if (e.target.closest('#pShopPay')) toast('Prototype: Shop Pay express checkout opens here');
    });
    $('#pWish').dataset.wish = p.id; $('#pWish').classList.toggle('is-on', wish.has(p.id));
    updateBuy();

    // stock + pickup
    const lowStock = (p.sx || []).length && sizes.length > 1;
    $('#pStock').innerHTML = `<span class="dot"></span><div><b>${lowStock ? 'Some sizes are selling out' : 'In stock'} · Pickup available at Coastal Outdoors</b><small>Usually ready in 2 hours · 412 Phoenix St, South Haven</small></div>`;

    // accordions
    const specs = [['Brand', `<a href="${url.brand(p.b)}">${esc(p.b)}</a>`], ['Category', esc(p.lab)], colors.length ? ['Colors', esc(colors.join(', '))] : null, sizes.length ? ['Sizes', esc(sizes.join(', '))] : null, p.g ? ['Weight', (p.g / 453.6).toFixed(2) + ' lb'] : null, p.sku ? ['SKU', esc(p.sku)] : null].filter(Boolean);
    const acc = [
      ['Description', descHTML(p.d), true],
      ['Details & specs', `<table class="spec">${specs.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</table>`],
      kind !== 'gear' ? ['Size & fit', `<p>${kind === 'footwear' ? 'Use the chart below to find your size. Our team can measure your feet in the shop.' : 'Use the chart below as a guide. Each brand fits a little differently, so come try it on or ask us.'}</p>${kind === 'footwear' ? SIZE_SHOES : SIZE_APPAREL}`] : null,
      ['Shipping & pickup', `<ul><li><b>Free shipping</b> on orders over $${FREE_SHIP}. Most orders ship in 1–2 business days.</li><li><b>Free in-store pickup</b> at 412 Phoenix St, usually ready in 2 hours.</li><li>Ships to all 50 states.</li></ul><p><a href="${R}shipping/">Read our shipping policy</a></p>`],
      ['Returns', `<p>Return unworn items with tags within 30 days, in store or by mail. <a href="${R}returns/">See how returns work</a>.</p>`]
    ].filter(Boolean);
    $('#pAcc').innerHTML = acc.map(([t, b, o]) => `<div class="acc__item ${o ? 'is-open' : ''}"><button class="acc__q" aria-expanded="${!!o}">${t}<span class="acc__ic"></span></button><div class="acc__a"><div>${b}</div></div></div>`).join('');

    // related rails
    const others = LIST.filter(x => x.id !== p.id);
    const look = kind === 'gear'
      ? others.filter(x => x.cat === p.cat && x.lab !== p.lab).concat(others.filter(x => x.lab === 'Hats & beanies')).slice(0, 4)
      : others.filter(x => x.dept === p.dept && x.lab !== p.lab && x.kind !== 'gear').slice(0, 3).concat(others.filter(x => x.cat === 'drinkware').slice(0, 1));
    $('#lookGrid').innerHTML = look.map(x => card(x)).join('');
    const similar = others.filter(x => x.lab === p.lab && (x.dept === p.dept || kind === 'gear')).slice(0, 8);
    $('#simRail').innerHTML = similar.map(x => card(x)).join('');
    $('#simSec').hidden = !similar.length;
    const fromBrand = others.filter(x => x.b === p.b).slice(0, 8);
    $('#brandRail').innerHTML = fromBrand.map(x => card(x)).join('');
    $('#brandSec').hidden = fromBrand.length < 2;
    $('#brandName').textContent = p.b; $('#brandLink').href = url.brand(p.b);
    // recently viewed
    const rv = store.get('co_recent', []).filter(x => x !== p.id && ALL[x]);
    store.set('co_recent', [p.id].concat(rv).slice(0, 12));
    $('#recentRail').innerHTML = rv.slice(0, 8).map(x => card(ALL[x])).join('');
    $('#recentSec').hidden = !rv.length;
    // reviews (store reviews)
    $('#revList').innerHTML = REVIEWS.map(r => `<article class="prev"><div class="prev__stars">★★★★★</div><h4>${esc(r.t)}</h4><p>${esc(r.b)}</p><footer><b>${esc(r.n)}</b><small><svg><use href="#i-check"/></svg>Verified buyer · ${r.d}</small></footer></article>`).join('');
    // sticky bar
    $('#sbImg').src = p.i; $('#sbTitle').textContent = p.t; $('#sbPrice').textContent = money(p.p);
    const sb = $('#stickyBuy');
    new IntersectionObserver(([en]) => sb.classList.toggle('is-on', !en.isIntersecting && en.boundingClientRect.top < 0)).observe($('#pAdd'));
    // structured data
    const ld = document.createElement('script'); ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Product', name: p.t, image: imgs, brand: { '@type': 'Brand', name: p.b }, sku: p.sku || undefined, offers: { '@type': 'Offer', price: p.p.toFixed(2), priceCurrency: 'USD', availability: 'https://schema.org/InStock' } });
    document.head.appendChild(ld);
  }

  /* ======================================================================
     CART PAGE
     ====================================================================== */
  let delivery = store.get('co_delivery', 'ship');
  function renderCartPage() {
    const total = cartTotal(), count = cart.reduce((a, l) => a + l.q, 0);
    $('#cpWrap').classList.toggle('is-empty', !cart.length);
    $('#cpCount').textContent = count + (count === 1 ? ' item' : ' items');
    $('#cpLines').innerHTML = cart.map((l, i) => { const p = ALL[l.id]; return `<li class="cpline">
      <a href="${url.product(p.id)}" class="cpline__img"><img src="${esc(p.i)}" alt=""></a>
      <div class="cpline__info"><small>${esc(p.b)}</small><h3><a href="${url.product(p.id)}">${esc(p.t)}</a></h3>${l.v ? `<p>${esc(l.v)}</p>` : ''}<span class="cpline__stock"><i></i>In stock · ready for pickup</span>
        <div class="cpline__acts"><button data-save="${i}">Save for later</button><button data-rm="${i}">Remove</button></div></div>
      <div class="qty qty--lg"><button data-q="${i}" data-d="-1" aria-label="Less"><svg><use href="#i-minus"/></svg></button><span>${l.q}</span><button data-q="${i}" data-d="1" aria-label="More"><svg><use href="#i-plus"/></svg></button></div>
      <b class="cpline__price">${money(p.p * l.q)}</b></li>`; }).join('');
    $('#cpSub').textContent = money(total);
    const left = FREE_SHIP - total;
    $('#cpShip').textContent = delivery === 'pickup' ? 'Free pickup' : (left <= 0 ? 'Free' : 'Calculated at checkout');
    $('#cpTotal').textContent = money(total);
    $$('[data-del]').forEach(b => b.classList.toggle('is-on', b.dataset.del === delivery));
    const inCart = new Set(cart.map(l => l.id));
    $('#cpUp').innerHTML = upsellPool().filter(p => !inCart.has(p.id)).slice(0, 4).map(p => card(p)).join('');
  }
  if (PAGE === 'cart') {
    const cp = $('#cpWrap');
    cp.addEventListener('click', e => {
      cartClick(e);
      const sv = e.target.closest('[data-save]'); if (sv) { const l = cart.splice(+sv.dataset.save, 1)[0]; wish.add(l.id); store.set('co_wish', [...wish]); saveCart(); renderCart(); toast('Moved to your wishlist'); }
      const d = e.target.closest('[data-del]'); if (d) { delivery = d.dataset.del; store.set('co_delivery', delivery); renderCartPage(); }
      if (e.target.closest('#cpCheckout') || e.target.closest('[data-express]')) toast('Prototype: this opens Shopify checkout');
    });
    $('#cpEmptyGrid').innerHTML = LIST.filter(p => BEST_IDS.includes(p.id)).slice(0, 4).map(p => card(p)).join('');
  }

  /* ======================================================================
     BRANDS DIRECTORY
     ====================================================================== */
  if (PAGE === 'brands') {
    const counts = new Map(); LIST.forEach(p => counts.set(p.b, (counts.get(p.b) || 0) + 1));
    const names = [...counts.keys()].sort((a, b) => a.localeCompare(b));
    const top = names.filter(n => brandInfo(n)).sort((a, b) => counts.get(b) - counts.get(a)).slice(0, 12);
    $('#bTop').innerHTML = top.map(n => { const b = brandInfo(n); return `<a class="bfx" href="${url.brand(n)}" data-rv><div class="bfx__logo ${/kuhl/.test(b.logo) ? 'is-dark' : ''}"><img src="${R + b.logo}" alt="${esc(n)} logo" loading="lazy"></div><div class="bfx__txt"><b>${esc(n)}</b><small>${counts.get(n)} products</small><p>${esc(b.d)}</p></div><span class="bfx__go"><svg><use href="#i-arrow"/></svg></span></a>`; }).join('');
    const letters = [...new Set(names.map(n => /[a-z]/i.test(n[0]) ? n[0].toUpperCase() : '#'))];
    $('#bLetters').innerHTML = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(L => letters.includes(L) ? `<a href="#L-${L}">${L}</a>` : `<span>${L}</span>`).join('');
    $('#bAz').innerHTML = letters.map(L => `<div class="baz__group" id="L-${L}"><h3>${L}</h3><div>${names.filter(n => (n[0].toUpperCase() === L)).map(n => `<a href="${url.brand(n)}">${esc(n)}<em>${counts.get(n)}</em></a>`).join('')}</div></div>`).join('');
    $('#bFilter').addEventListener('input', e => { const q = e.target.value.toLowerCase(); $$('#bAz a').forEach(a => a.hidden = !a.textContent.toLowerCase().includes(q)); $$('.baz__group').forEach(g => g.hidden = !$$('a:not([hidden])', g).length); });
    $('#bCount').textContent = names.length;
  }

  /* ======================================================================
     JOURNAL (blog)
     ====================================================================== */
  const postCard = (a, big) => `<a class="post ${big ? 'post--big' : ''}" href="${url.post(a.s)}" data-rv><div class="post__img"><img src="${a.i}&w=${big ? 1400 : 800}" alt="" loading="lazy"><span class="post__cat">${esc(a.c)}</span></div><div class="post__txt"><small>${esc(a.d)} · ${a.r} min read</small><h3>${esc(a.t)}</h3><p>${esc(a.x)}</p><span class="post__more">Read story <svg><use href="#i-arrow"/></svg></span></div></a>`;
  if (PAGE === 'blog') {
    const cats = ['All', ...new Set(JOURNAL.map(a => a.c))];
    $('#jCats').innerHTML = cats.map((c, i) => `<button class="chip ${i ? '' : 'is-active'}" data-jc="${esc(c)}">${esc(c)}</button>`).join('');
    const draw = c => { const list = JOURNAL.filter(a => c === 'All' || a.c === c); $('#jFeat').innerHTML = list[0] ? postCard(list[0], true) : ''; $('#jGrid').innerHTML = list.slice(1).map(a => postCard(a)).join(''); reveal(); };
    $('#jCats').addEventListener('click', e => { const b = e.target.closest('[data-jc]'); if (!b) return; $$('[data-jc]').forEach(x => x.classList.toggle('is-active', x === b)); draw(b.dataset.jc); });
    draw('All');
  }
  if (PAGE === 'post') {
    const a = JOURNAL.find(x => x.s === qs.get('a')) || JOURNAL[0];
    document.title = a.t + ' | The Lakeshore Journal · Coastal Outdoors';
    $('#crumbs').innerHTML = `<a href="${url.home()}">Home</a><span>/</span><a href="${R}blog/">Journal</a><span>/</span><b>${esc(a.c)}</b>`;
    $('#aCat').textContent = a.c; $('#aTitle').textContent = a.t; $('#aMeta').innerHTML = `<span>By the Coastal Outdoors crew</span><span>${esc(a.d)}</span><span>${a.r} min read</span>`;
    $('#aHero').src = a.i + '&w=1800'; $('#aLead').textContent = a.x;
    $('#aBody').innerHTML = a.b;
    const prods = (a.p || []).map(id => LIST.find(p => p.id === id) || LIST.find(p => new RegExp(id, 'i').test(p.t))).filter(Boolean).slice(0, 4);
    $('#aShop').innerHTML = prods.map(p => `<a class="ashop" href="${url.product(p.id)}"><img src="${esc(p.i)}" alt=""><div><small>${esc(p.b)}</small><b>${esc(p.t)}</b><span>${money(p.p)}</span></div><svg><use href="#i-arrow"/></svg></a>`).join('');
    $('#aShopWrap').hidden = !prods.length;
    $('#aMore').innerHTML = JOURNAL.filter(x => x.s !== a.s).slice(0, 3).map(x => postCard(x)).join('');
    $$('[data-share]').forEach(b => b.addEventListener('click', () => { navigator.clipboard && navigator.clipboard.writeText(location.href); toast('Link copied'); }));
  }

  /* ======================================================================
     FAQ
     ====================================================================== */
  if (PAGE === 'faq') {
    const f = $('#faqSearch');
    f.addEventListener('input', () => {
      const q = f.value.toLowerCase().trim(); let n = 0;
      $$('.faq__sec').forEach(sec => { let any = 0; $$('.acc__item', sec).forEach(it => { const hit = !q || it.textContent.toLowerCase().includes(q); it.hidden = !hit; if (hit) { any++; n++; } if (q && hit) it.classList.add('is-open'); }); sec.hidden = !any; });
      $('#faqNone').hidden = n > 0;
    });
    const secs = $$('.faq__sec');
    const tabs = $$('.faq__nav a');
    addEventListener('scroll', () => { let cur = secs[0]; secs.forEach(s => { if (s.getBoundingClientRect().top < 200) cur = s; }); tabs.forEach(t => t.classList.toggle('is-on', t.getAttribute('href') === '#' + cur.id)); }, { passive: true });
  }

  /* ======================================================================
     POLICY pages: active section in side nav
     ====================================================================== */
  if (PAGE === 'policy') {
    const secs = $$('.policy__body h2[id]'), links = $$('.policy__toc a');
    addEventListener('scroll', () => { let cur = secs[0]; secs.forEach(s => { if (s.getBoundingClientRect().top < 180) cur = s; }); links.forEach(t => t.classList.toggle('is-on', cur && t.getAttribute('href') === '#' + cur.id)); }, { passive: true });
  }

  /* ======================================================================
     FORMS (contact, account, donation, newsletter)
     ====================================================================== */
  $$('form[data-form]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    if (!f.checkValidity()) { f.classList.add('was-checked'); const bad = f.querySelector(':invalid'); bad && bad.focus(); return; }
    const kind = f.dataset.form;
    if (kind === 'login' || kind === 'register') { store.set('co_user', { name: (f.querySelector('[name=first]') || {}).value || 'Ray', email: f.querySelector('[type=email]').value }); location.href = R + 'account/'; return; }
    f.classList.add('is-sent');
  }));
  $$('[data-toggle-pass]').forEach(b => b.addEventListener('click', () => { const i = b.previousElementSibling; i.type = i.type === 'password' ? 'text' : 'password'; b.textContent = i.type === 'password' ? 'Show' : 'Hide'; }));
  $$('[data-swap]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); $$('[data-pane]').forEach(p => p.hidden = p.dataset.pane !== b.dataset.swap); }));
  const gf = $('#giveFile'); if (gf) gf.addEventListener('change', e => { const f = e.target.files[0]; $('#dropName').textContent = f ? f.name : 'Upload your completed form'; $('#drop').classList.toggle('has-file', !!f); });

  /* ======================================================================
     ACCOUNT dashboard
     ====================================================================== */
  function renderWishlist() {
    const w = [...wish].filter(id => ALL[id]);
    $('#wishGrid').innerHTML = w.length ? w.map(id => card(ALL[id])).join('') : `<div class="pempty"><svg><use href="#i-heart"/></svg><h3>No saved items yet</h3><p>Tap the heart on any product to save it here.</p><a class="btn btn--ink" href="${url.col('best')}">Browse best sellers</a></div>`;
    $$('[data-wish-count]').forEach(e => e.textContent = w.length);
  }
  if (PAGE === 'account') {
    const u = store.get('co_user', { name: 'Ray', email: 'ray@example.com' });
    $$('[data-user-name]').forEach(e => e.textContent = u.name || 'there');
    $$('[data-user-email]').forEach(e => e.textContent = u.email);
    const ORD = [
      { n: '#CO1048', d: 'Dec 18, 2026', s: 'Ready for pickup', c: 'is-ready', ids: ['menss-renegade™-pants-klassik', 'v1-crew-sock'] },
      { n: '#CO1031', d: 'Nov 29, 2026', s: 'Delivered', c: 'is-done', ids: ['crew-hooded-midlayer-jacket-2'] },
      { n: '#CO1007', d: 'Oct 12, 2026', s: 'Delivered', c: 'is-done', ids: ['rambler-20-oz-tumbler-with-magslider™-lid', 'chaser-dad-hat', 'bottle-chug-cap'] }
    ];
    $('#orders').innerHTML = ORD.map(o => { const ps = o.ids.map(i => ALL[i]).filter(Boolean); const tot = ps.reduce((a, p) => a + p.p, 0); return `<article class="order">
      <header><div><b>${o.n}</b><small>${o.d}</small></div><span class="ostatus ${o.c}">${o.s}</span></header>
      <div class="order__items">${ps.map(p => `<a href="${url.product(p.id)}" title="${esc(p.t)}"><img src="${esc(p.i)}" alt=""></a>`).join('')}<div class="order__sum"><small>${ps.length} item${ps.length > 1 ? 's' : ''}</small><b>${money(tot)}</b></div></div>
      <footer><button class="btn btn--line btn--sm" data-reorder="${o.ids.join('|')}">Buy again</button><a class="linkbtn" href="#">View order <svg><use href="#i-arrow"/></svg></a></footer></article>`; }).join('');
    $$('[data-mirror]').forEach(m => m.innerHTML = $('#' + m.dataset.mirror).innerHTML);
    document.addEventListener('click', e => {
      const r = e.target.closest('[data-reorder]'); if (r) { r.dataset.reorder.split('|').forEach((id, i, a) => ALL[id] && addToCart(id, '', 1, i < a.length - 1)); }
      const t = e.target.closest('[data-tab]'); if (t) { e.preventDefault(); $$('[data-tab]').forEach(x => x.classList.toggle('is-on', x.dataset.tab === t.dataset.tab)); $$('[data-panel]').forEach(p => p.hidden = p.dataset.panel !== t.dataset.tab); }
      if (e.target.closest('[data-logout]')) { e.preventDefault(); store.set('co_user', null); location.href = R + 'account/login/'; }
    });
    renderWishlist();
  }

  /* ---------- live cam on South Haven page ---------- */
  const camBtn = $('#camPlay');
  if (camBtn) camBtn.addEventListener('click', () => { $('#cam').innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/G-tlKF32_p4?autoplay=1&mute=1&rel=0" title="Live South Beach camera, South Haven" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>'; });

  /* ---------- 404 search ---------- */
  const nf = $('#nfSearch'); if (nf) nf.addEventListener('submit', e => { e.preventDefault(); location.href = R + 'search/?q=' + encodeURIComponent($('input', nf).value); });

  /* ---------- generic product rails on info pages ---------- */
  $$('[data-rail]').forEach(el => {
    const k = el.dataset.rail; const items = k === 'best' ? LIST.filter(p => BEST_IDS.includes(p.id)) : LIST.filter(COLS[k] ? COLS[k].f : () => true);
    el.innerHTML = items.slice(0, +(el.dataset.n || 4)).map(p => card(p)).join('');
  });

  $$('[data-rscroll]').forEach(b => b.addEventListener('click', () => { const r = $('#' + b.dataset.rscroll); r.scrollBy({ left: +b.dataset.dir * r.clientWidth * .8, behavior: 'smooth' }); }));

  renderCart();
  reveal();
})();
