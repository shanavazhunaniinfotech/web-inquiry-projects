/* Coastal Outdoors · homepage concept interactions */
(function () {
  const D = window.CO_DATA || {};
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);
  const FREE_SHIP = 99;
  const ALL = {};
  Object.values(D).flat().forEach(p => { ALL[p.id] = p; });
  (window.CO_CAT || []).forEach(p => { if (!ALL[p.id]) ALL[p.id] = p; });
  const PURL = id => 'product/?p=' + encodeURIComponent(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const COLORS = { black: '#1d1d1d', navy: '#22304a', 'naval academy': '#22304a', olive: '#6b6b3a', tan: '#c8a67a', 'tan/brown': '#a07850', grey: '#9aa0a6', 'heather grey': '#a9adb1', green: '#2f5d43', 'ranger green': '#47533a', 'jungle green': '#2f5d43', red: '#b5332e', 'rescue red': '#c4302b', 'oxblood red': '#6e2027', magenta: '#a8326e', java: '#5a4636', 'firefly yellow': '#e5e14a', white: '#f2f2f2', 'winter sky': '#9fb6c9', 'pro khaki': '#a89a7c', 'glacier ivory': '#efe7d7', 'black heather': '#3b3b3d', 'dark grey heather': '#5a5b5e', 'camel heather': '#b8946a' };
  const sw = c => COLORS[c.toLowerCase()] || COLORS[c.toLowerCase().split(/[ /]/).pop()] || '#c9c2b5';
  const isGear = p => /tumbler|drink|hammock|lantern|mug|cooler|bottle|chair|lid|jug/i.test(p.type + ' ' + p.t);

  /* ---------- announcement ---------- */
  const msgs = $$('.announce__msgs p');
  let ai = 0;
  function showMsg(n) {
    msgs[ai].classList.remove('is-active'); msgs[ai].classList.add('is-out');
    const old = msgs[ai]; setTimeout(() => old.classList.remove('is-out'), 600);
    ai = (n + msgs.length) % msgs.length; msgs[ai].classList.add('is-active');
  }
  let annT = setInterval(() => showMsg(ai + 1), 4500);
  $$('[data-ann]').forEach(b => b.addEventListener('click', () => { clearInterval(annT); showMsg(ai + +b.dataset.ann); annT = setInterval(() => showMsg(ai + 1), 4500); }));

  /* ---------- open status (Michigan time) ---------- */
  function openStatus() {
    const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Detroit' }));
    const d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
    const close = d === 6 ? 20 : 18, open = 10;
    const isOpen = h >= open && h < close;
    const fmt = x => (x > 12 ? x - 12 : x) + (x >= 12 ? ' PM' : ' AM');
    const shortT = isOpen ? `Open now · until ${fmt(close)}` : (h < open ? `Opens today at 10 AM` : `Closed · opens 10 AM`);
    const longT = isOpen ? `Open now · closes at ${fmt(close)} today` : (h < open ? 'Closed now · opens today at 10 AM' : 'Closed now · opens tomorrow at 10 AM');
    $$('[data-open-status]').forEach(el => { el.textContent = shortT; el.classList.toggle('is-closed', !isOpen); });
    $$('[data-open-status-long]').forEach(el => { el.textContent = longT; el.parentElement.classList.toggle('is-closed', !isOpen); });
    $$('#week [data-day]').forEach(el => el.classList.toggle('is-today', +el.dataset.day === d));
  }
  openStatus(); setInterval(openStatus, 60000);

  /* ---------- sticky header ---------- */
  const header = $('#header');
  let lastY = 0;
  addEventListener('scroll', () => {
    const y = scrollY;
    header.classList.toggle('is-stuck', y > 140);
    header.classList.toggle('is-hidden', y > 700 && y > lastY + 4 && !document.body.classList.contains('is-locked'));
    if (y < lastY - 4) header.classList.remove('is-hidden');
    lastY = y;
  }, { passive: true });

  /* ---------- product card ---------- */
  function card(p, badge, opts) {
    const sizes = p.s.length ? p.s : [];
    return `<article class="card" data-id="${p.id}" data-kind="${isGear(p) ? 'gear' : 'apparel'}">
      <div class="card__media">
        ${badge ? `<span class="badge ${badge[1] || ''}">${badge[0]}</span>` : ''}
        <button class="wish" aria-label="Save to wishlist"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg></button>
        <button class="card__plus" ${sizes.length ? `data-qv="${p.id}"` : `data-add="${p.id}"`} aria-label="Add ${esc(p.t)} to bag"><svg><use href="#i-plus"/></svg></button>
        <img class="img1 ${p.i2 ? 'has2' : ''}" src="${p.i}" alt="${esc(p.t)}" loading="lazy">
        ${p.i2 ? `<img class="img2" src="${p.i2}" alt="" loading="lazy">` : ''}
        <div class="quick">
          ${sizes.length ? `<small>Quick add · pick a size</small><div class="quick__sizes">${sizes.map(s => `<button data-add="${p.id}" data-var="${esc(s)}">${esc(s)}</button>`).join('')}</div>`
            : `<button class="btn btn--ink" data-add="${p.id}">Add to bag · ${money(p.p)}</button>`}
        </div>
      </div>
      <div class="card__info">
        <div class="card__brand">${esc(p.b)}</div>
        <h3 class="card__title"><a href="${PURL(p.id)}">${esc(p.t)}</a></h3>
        <div class="card__row"><span class="card__price">${money(p.p)}</span>
          <span class="swatches">${p.co.slice(0, 4).map(c => `<i style="background:${sw(c)}" title="${esc(c)}"></i>`).join('')}${p.co.length > 4 ? `<em>+${p.co.length - 4}</em>` : ''}</span></div>
        ${opts && opts.stock ? `<div class="card__stock">In stock in South Haven</div>` : ''}
      </div>
    </article>`;
  }

  /* best sellers */
  const FIRST = ['menss-renegade™-pants-klassik', 'womens-ferrosi-shorts-7', 'crew-hooded-midlayer-jacket-2'];
  D.best = FIRST.map(id => (D.best || []).find(p => p.id === id)).filter(Boolean).concat((D.best || []).filter(p => !FIRST.includes(p.id)));
  const bestBadges = [null, ['Trail pick', 'badge--pine'], null, ['Local favorite', 'badge--pine'], ['Best seller', 'badge--sun'], ['Best seller'], ['Best seller', 'badge--sun'], null];
  const bestCards = (D.best || []).map((p, i) => card(p, bestBadges[i], { stock: true }));
  bestCards.splice(0, 0, `<a href="collections/?c=best" class="promo"><img src="img/store-aisle.jpg" alt="" loading="lazy"><small>Staff picks</small><h3>Hand-picked at 412 Phoenix St.</h3><p>The gear our team grabs first for lake days, trails and camp.</p><span class="btn btn--sun">Shop all best sellers <svg><use href="#i-arrow"/></svg></span></a>`);
  $('#bestGrid').innerHTML = bestCards.join('');
  const bc = { all: (D.best || []).length, apparel: (D.best || []).filter(p => !isGear(p)).length, gear: (D.best || []).filter(isGear).length };
  $$('[data-n]').forEach(el => el.textContent = bc[el.dataset.n]);
  /* new arrivals */
  $('#newGrid').innerHTML = (D.new || []).map((p, i) => card(p, [i === 0 ? 'New · Pendleton' : 'New', i === 0 ? 'badge--sun' : ''])).join('');

  /* category tile images from product data */
  const catImg = { men: (D.new || []).find(p => /transcendent/i.test(p.t)), women: (D.new || []).find(p => /turtleneck/i.test(p.t)), drink: (D.best || []).find(p => /tumbler/i.test(p.t)), hats: (D.up || []).find(p => /hat/i.test(p.t)) };
  $$('[data-cat-img]').forEach(img => { const p = catImg[img.dataset.catImg]; if (p) img.src = p.i; });

  /* filter chips */
  $$('.chips').forEach(group => group.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    $$('.chip', group).forEach(c => c.classList.toggle('is-active', c === b));
    const f = b.dataset.filter, rail = $('#' + group.dataset.filterFor);
    $$('.card', rail).forEach(c => c.classList.toggle('is-hidden', f !== 'all' && c.dataset.kind !== f));
    $$('.promo', rail).forEach(c => c.style.display = f === 'all' ? '' : 'none');
    rail.scrollTo({ left: 0, behavior: 'smooth' }); railProgress(rail);
  }));

  /* rails: arrows + progress */
  function railProgress(rail) {
    const bar = $(`[data-progress="${rail.id}"]`); if (!bar) return;
    const max = rail.scrollWidth - rail.clientWidth;
    const w = Math.max(rail.clientWidth / rail.scrollWidth, .12);
    bar.style.width = (w * 100) + '%';
    bar.style.transform = `translateX(${max > 0 ? (rail.scrollLeft / max) * ((1 - w) / w) * 100 : 0}%)`;
  }
  $$('[data-scroll]').forEach(b => b.addEventListener('click', () => {
    const r = $('#' + b.dataset.scroll); r.scrollBy({ left: +b.dataset.dir * r.clientWidth * .8, behavior: 'smooth' });
  }));
  $$('.rail').forEach(r => { r.addEventListener('scroll', () => railProgress(r), { passive: true }); railProgress(r); });
  addEventListener('resize', () => $$('.rail').forEach(railProgress));

  /* ---------- hero (auto-advances continuously, no pause on hover) ---------- */
  const hero = $('#hero'), slides = $$('.slide'), dots = $$('.hdot');
  const DUR = 6500; let cur = 0, timer;
  hero.style.setProperty('--dur', DUR + 'ms');
  function go(i) {
    slides[cur].classList.remove('is-active'); dots[cur].classList.remove('is-active');
    cur = (i + slides.length) % slides.length;
    slides[cur].classList.add('is-active');
    void dots[cur].offsetWidth; dots[cur].classList.add('is-active');
    clearTimeout(timer); timer = setTimeout(() => go(cur + 1), DUR);
  }
  dots.forEach(t => t.addEventListener('click', () => go(+t.dataset.go)));
  let tx = 0;
  hero.addEventListener('touchstart', e => tx = e.touches[0].clientX, { passive: true });
  hero.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); });
  slides.forEach(sl => { $('.slide__bg', sl).loading = 'eager'; });
  go(0);

  /* ---------- brands: logo wall ---------- */
  const brands = (window.CO_BRANDS || []).slice(0, 20);
  const fine = matchMedia('(hover:hover)').matches;
  $('#bWall').innerHTML = brands.map((b, i) => `<a href="collections/?b=${encodeURIComponent(b.n)}" class="btile ${/kuhl/.test(b.logo) ? 'is-dark' : ''}" data-b="${i}" aria-label="Shop ${esc(b.n)}"><img src="${b.logo}" alt="${esc(b.n)} logo" loading="lazy"><small>${b.c} products</small></a>`).join('');
  const tq = $('.trust__track'); tq.innerHTML += tq.innerHTML;

  /* ---------- reviews wall ---------- */
  const REVIEWS = [
    { t: 'Great fit', b: 'Great fit, soft, comfortable. All around good shirt. The store was really great to work with as well... very helpful.', n: 'Thomas Frank', d: 'Nov 2026' },
    { t: 'Great shorts!', b: "Medium length, strong stretchy fabric, lovely color. I'm 64 years old and they look better on me than they do on the model, so if you don't have super muscular legs they will probably work on you too.", n: 'Meggie', d: 'Feb 2026', light: true },
    { t: 'Awesome top', b: 'Awesome top, great for hiking. Arrived just in time for my next outdoor trip.', n: 'Anonymous', d: 'Jul 2025' },
    { t: 'Exactly as described', b: 'Shoes were exactly as described. Reasonable price and shipping cost. Fast ship to correct address. Will use again.', n: 'Adrian Petty', d: 'Jul 2025', light: true },
    { t: 'Beautiful color!!', b: 'Beautiful color, just like the photos. Happy with my order.', n: 'Elycia', d: 'May 2025' }
  ];
  const ini = n => n.split(' ').map(w => w[0]).join('').slice(0, 2);
  const rcard = r => `<article class="rcard ${r.light ? 'rcard--light' : ''}"><div class="rcard__stars">★★★★★</div><h4>"${esc(r.t)}"</h4><p>${esc(r.b)}</p><footer><span class="rcard__av">${ini(r.n)}</span><div><strong>${esc(r.n)}</strong><small><svg><use href="#i-check"/></svg>Verified buyer · ${r.d}</small></div></footer></article>`;
  const colA = REVIEWS, colB = [REVIEWS[3], REVIEWS[4], REVIEWS[0], REVIEWS[2], REVIEWS[1]].map((r, i) => Object.assign({}, r, { light: i % 2 === 0 }));
  $('[data-col="up"]').innerHTML = colA.map(rcard).join('').repeat(2);
  $('[data-col="down"]').innerHTML = colB.map(rcard).join('').repeat(2);

  /* ---------- map tabs ---------- */
  const MAPS = {
    street: 'https://www.google.com/maps/embed?pb=!4v1787864957492!6m8!1m7!1sCAoSHENJQUJJaEFCSERmbTdnNzVPaXRYR0dheFdCUGY.!2m2!1d42.40307622614422!2d-86.27520624490705!3f346.009004418668!4f-25.752583222687903!5f0.7820865974627469',
    sat: 'https://www.google.com/maps?q=412+Phoenix+St,+South+Haven,+MI+49090&t=k&z=18&output=embed',
    map: 'https://www.google.com/maps?q=412+Phoenix+St,+South+Haven,+MI+49090&z=15&output=embed'
  };
  $$('.mtab').forEach(t => t.addEventListener('click', () => {
    $$('.mtab').forEach(x => x.classList.toggle('is-active', x === t));
    $('#mapFrame').src = MAPS[t.dataset.map];
    $('.map__hint').textContent = t.dataset.map === 'street' ? 'Drag to look around · 2 min walk to South Beach' : 'Downtown South Haven · steps from Lake Michigan';
  }));

  /* ---------- cart ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('co_cart') || '[]').filter(l => ALL[l.id]); } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem('co_cart', JSON.stringify(cart)); } catch (e) {} };
  function addToCart(id, v = '', silent) {
    const p = ALL[id]; if (!p) return;
    const ex = cart.find(l => l.id === id && l.v === v);
    ex ? ex.q++ : cart.push({ id, v, q: 1 });
    save(); renderCart();
    $$('.bag-btn').forEach(b => { b.classList.remove('is-bump'); void b.offsetWidth; b.classList.add('is-bump'); });
    if (!silent) { openCart(); }
  }
  function renderCart() {
    const count = cart.reduce((a, l) => a + l.q, 0);
    const total = cart.reduce((a, l) => a + ALL[l.id].p * l.q, 0);
    $$('[data-cart-count]').forEach(e => e.textContent = count);
    $('#cart').classList.toggle('is-empty', !cart.length);
    $('#cartItems').innerHTML = cart.map((l, i) => { const p = ALL[l.id]; return `<li class="citem">
      <div class="citem__img"><img src="${p.i}" alt=""></div>
      <div><small>${esc(p.b)}</small><h5>${esc(p.t)}</h5>${l.v ? `<div class="citem__var">${esc(l.v)}</div>` : ''}
      <div class="citem__row"><div style="display:flex;align-items:center"><div class="qty"><button data-q="${i}" data-d="-1" aria-label="Less"><svg><use href="#i-minus"/></svg></button><span>${l.q}</span><button data-q="${i}" data-d="1" aria-label="More"><svg><use href="#i-plus"/></svg></button></div><button class="citem__rm" data-rm="${i}">Remove</button></div>
      <span class="citem__price">${money(p.p * l.q)}</span></div></div></li>`; }).join('');
    $('#cartTotal').textContent = money(total);
    const left = FREE_SHIP - total, pct = Math.min(total / FREE_SHIP, 1) * 100;
    $('#shipBar').style.width = pct + '%'; $('.ship__truck').style.left = pct + '%';
    $('.ship').classList.toggle('is-free', left <= 0);
    $('#shipMsg').innerHTML = left <= 0 ? 'Nice! Your order ships <b style="color:inherit">free</b>' : `You're <b>${money(left)}</b> away from free shipping`;
    const inCart = new Set(cart.map(l => l.id));
    $('#upRail').innerHTML = (D.up || []).filter(p => !inCart.has(p.id)).map(p => `<div class="ucard"><div class="ucard__img"><img src="${p.i}" alt="" loading="lazy"></div><h5>${esc(p.t)}</h5><div class="ucard__row"><b>${money(p.p)}</b><button data-up="${p.id}">+ Add</button></div></div>`).join('');
    $('.upsell').style.display = $('#upRail').children.length ? '' : 'none';
  }
  $('#cart').addEventListener('click', e => {
    const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]'), up = e.target.closest('[data-up]');
    if (q) { const l = cart[+q.dataset.q]; l.q += +q.dataset.d; if (l.q < 1) cart.splice(+q.dataset.q, 1); save(); renderCart(); }
    if (rm) { cart.splice(+rm.dataset.rm, 1); save(); renderCart(); }
    if (up) { const p = ALL[up.dataset.up]; up.textContent = 'Added ✓'; up.classList.add('is-added'); setTimeout(() => addToCart(p.id, p.s[0] || '', true), 350); toast(p.t + ' added'); }
  });
  $('#checkout').addEventListener('click', () => toast('Concept only: this would open Shopify checkout'));
  renderCart();

  /* ---------- open/close layers ---------- */
  const body = document.body;
  function openCart() { closeAll(); body.classList.add('cart-open', 'is-locked'); $('#cart').setAttribute('aria-hidden', 'false'); }
  function closeAll() {
    body.classList.remove('cart-open', 'menu-open', 'is-locked');
    $$('.qv,.search').forEach(x => x.classList.remove('is-open'));
    $$('#cart,#menu,#qv,#search').forEach(x => x.setAttribute('aria-hidden', 'true'));
  }
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]');
    if (o) {
      const w = o.dataset.open;
      if (w === 'cart') openCart();
      if (w === 'menu') { closeAll(); body.classList.add('menu-open', 'is-locked'); }
      if (w === 'search') { closeAll(); $('#search').classList.add('is-open'); body.classList.add('is-locked'); setTimeout(() => $('#searchInput').focus(), 200); }
      return;
    }
    if (e.target.closest('[data-close]') || e.target.classList.contains('qv') || e.target.classList.contains('search')) { closeAll(); }
    const add = e.target.closest('[data-add]');
    if (add) { e.preventDefault(); addToCart(add.dataset.add, add.dataset.var || ''); }
    const qv = e.target.closest('[data-qv]');
    if (qv) { e.preventDefault(); openQV(qv.dataset.qv); }
    const w = e.target.closest('.wish');
    if (w) { w.classList.toggle('is-on'); toast(w.classList.contains('is-on') ? 'Saved to your wishlist' : 'Removed from wishlist'); }
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });

  /* ---------- quick view ---------- */
  let qvSel = {};
  function opts(label, arr, key) {
    if (!arr.length) return '';
    return `<small>${label}</small><div class="opts">${arr.map((v, i) => `<button class="${i === 0 ? 'is-on' : ''}" data-opt="${key}" data-v="${esc(v)}">${esc(v)}</button>`).join('')}</div>`;
  }
  function openQV(id) {
    const p = ALL[id]; if (!p) return;
    closeAll();
    qvSel = { id, color: p.co[0] || '', size: p.s[0] || '' };
    $('#qvImg').src = p.i; $('#qvImg').alt = p.t; $('#qvMore').href = PURL(id);
    $('#qvBrand').textContent = p.b; $('#qvTitle').textContent = p.t; $('#qvPrice').textContent = money(p.p);
    $('#qvColors').innerHTML = opts('Color', p.co, 'color');
    $('#qvSizes').innerHTML = opts('Size', p.s, 'size');
    $('#qv').classList.add('is-open'); $('#qv').setAttribute('aria-hidden', 'false'); body.classList.add('is-locked');
  }
  $('#qv').addEventListener('click', e => {
    const b = e.target.closest('[data-opt]'); if (!b) return;
    $$(`[data-opt="${b.dataset.opt}"]`, $('#qv')).forEach(x => x.classList.toggle('is-on', x === b));
    qvSel[b.dataset.opt] = b.dataset.v;
  });
  $('#qvAdd').addEventListener('click', () => { addToCart(qvSel.id, [qvSel.color, qvSel.size].filter(Boolean).join(' / '), true); openCart(); });

  /* ---------- search ---------- */
  const uniq = Object.values(ALL);
  function doSearch(q) {
    q = q.trim().toLowerCase();
    const r = q ? uniq.filter(p => (p.t + ' ' + p.b + ' ' + p.type).toLowerCase().includes(q)).slice(0, 8) : [];
    $('#searchRes').innerHTML = r.length ? r.map(p => `<div class="sres" data-qv="${p.id}"><img src="${p.i}" alt=""><div><small>${esc(p.b)}</small><strong>${esc(p.t)}</strong><small>${money(p.p)}</small></div></div>`).join('')
      : (q ? `<p style="color:var(--muted)">No matches in this preview. The live store would search all 400+ products.</p>` : '');
  }
  $('#searchInput').addEventListener('input', e => doSearch(e.target.value));
  $('#searchInput').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.value.trim()) location.href = 'search/?q=' + encodeURIComponent(e.target.value.trim()); });
  $$('.search__pop button').forEach(b => b.addEventListener('click', () => { const t = b.textContent.split(' ')[0]; $('#searchInput').value = t; doSearch(t); }));

  /* ---------- newsletter ---------- */
  $('#newsForm').addEventListener('submit', e => {
    e.preventDefault(); const f = e.target;
    f.classList.add('is-done'); f.querySelector('input').value = "You're in! Check your inbox for 10% off"; f.querySelector('input').disabled = true;
    f.querySelector('button').innerHTML = 'Welcome aboard';
  });

  /* ---------- toast ---------- */
  let tT;
  function toast(msg) { const t = $('#toast'); $('span', t).textContent = msg; t.classList.add('is-on'); clearTimeout(tT); tT = setTimeout(() => t.classList.remove('is-on'), 2400); }

  /* ---------- live beach cam (loads only on click) ---------- */
  $('#camPlay').addEventListener('click', () => {
    $('#cam').innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/G-tlKF32_p4?autoplay=1&mute=1&rel=0" title="Live South Beach camera, South Haven" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
  });

  /* ---------- donation form ---------- */
  $('#giveFile').addEventListener('change', e => {
    const f = e.target.files[0]; $('#dropName').textContent = f ? f.name : 'Upload your completed form'; $('#drop').classList.toggle('has-file', !!f);
  });
  $('#giveForm').addEventListener('submit', e => {
    e.preventDefault(); const f = e.target;
    if (!f.checkValidity()) { f.classList.add('was-checked'); const bad = f.querySelector(':invalid'); bad && bad.focus(); return; }
    f.classList.add('is-sent');
  });

  /* ---------- 10% off popup + tab ---------- */
  const pop = $('#pop'), tab = $('#offerTab');
  const POPKEY = 'co_pop_seen';
  function openPop() { pop.classList.add('is-on'); pop.setAttribute('aria-hidden', 'false'); tab.classList.remove('is-on'); sessionStorage.setItem(POPKEY, '1'); }
  function closePop() { if (!pop.classList.contains('is-on')) return; pop.classList.remove('is-on'); pop.setAttribute('aria-hidden', 'true'); if (!sessionStorage.getItem('co_tab_off')) tab.classList.add('is-on'); }
  pop.addEventListener('click', e => { if (e.target === pop || e.target.closest('[data-pop-close]')) closePop(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') closePop(); });
  $('#offerOpen').addEventListener('click', openPop);
  $('#offerHide').addEventListener('click', () => { tab.classList.remove('is-on'); sessionStorage.setItem('co_tab_off', '1'); });
  $('#popForm').addEventListener('submit', e => { e.preventDefault(); $('.pop__box').classList.add('is-done'); sessionStorage.setItem('co_tab_off', '1'); });
  if (!sessionStorage.getItem(POPKEY)) {
    const autoPop = () => { clearTimeout(popT); removeEventListener('scroll', onScroll); if (!sessionStorage.getItem(POPKEY)) openPop(); };
    const onScroll = () => { if (scrollY > innerHeight * 1.4) autoPop(); };
    const popT = setTimeout(autoPop, 6000);
    addEventListener('scroll', onScroll, { passive: true });
  } else if (!sessionStorage.getItem('co_tab_off')) tab.classList.add('is-on');

  /* ---------- reveal + counters ---------- */
  const rvEls = $$('.sec-head, .vhead, .cat, .card, .promo, .btile, .vphoto, .ticket, .map, .rv2__summary, .rv2__wall, .about2__media, .about2__copy, .new__intro, .cam, .xtile, .xplan, .give__copy, .give__card, .news__box, .foot__cta, .foot__grid');
  rvEls.forEach((el, i) => { el.classList.add('rv'); el.style.transitionDelay = ((i % 4) * 80) + 'ms'; });
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; en.target.classList.add('is-in'); io.unobserve(en.target);
  }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  rvEls.forEach(el => io.observe(el));
  const co = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; co.unobserve(en.target);
    const el = en.target, to = +el.dataset.count, suf = el.dataset.suffix || '', from = to > 1000 ? to - 40 : 0, t0 = performance.now();
    (function step(t) { const k = Math.min((t - t0) / 1400, 1), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(from + (to - from) * e) + suf; if (k < 1) requestAnimationFrame(step); })(t0);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => co.observe(el));
})();
