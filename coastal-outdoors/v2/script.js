/* Coastal Outdoors · Design B interactions */
(function () {
  const D = window.CO_DATA || {};
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);
  const FREE_SHIP = 99;
  const ALL = {};
  Object.values(D).flat().forEach(p => { ALL[p.id] = p; });
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fine = matchMedia('(hover:hover)').matches;
  const img = p => p.replace(/^img\//, '../img/');

  const COLORS = { black: '#1d1d1d', navy: '#22304a', 'naval academy': '#22304a', olive: '#6b6b3a', tan: '#c8a67a', 'tan/brown': '#a07850', grey: '#9aa0a6', 'heather grey': '#a9adb1', green: '#2f5d43', 'ranger green': '#47533a', 'jungle green': '#2f5d43', red: '#b5332e', 'rescue red': '#c4302b', 'oxblood red': '#6e2027', magenta: '#a8326e', java: '#5a4636', 'firefly yellow': '#e5e14a', white: '#f2f2f2', 'winter sky': '#9fb6c9', 'pro khaki': '#a89a7c', 'glacier ivory': '#efe7d7', 'black heather': '#3b3b3d', 'dark grey heather': '#5a5b5e', 'camel heather': '#b8946a', cobalt: '#2a52be', raisin: '#4b2e39', silverstone: '#b8b8b2', storm: '#5d6b78', aurora: '#7a9d8f', cenote: '#2f8f9d', 'bronze/black': '#7c5a3a' };
  const sw = c => COLORS[c.toLowerCase()] || COLORS[c.toLowerCase().split(/[ /]/).pop()] || '#c9c2b5';
  const isGear = p => /tumbler|drink|hammock|lantern|mug|cooler|bottle|chair|lid|jug/i.test(p.type + ' ' + p.t);

  /* ---------- open status (Michigan time) ---------- */
  function openStatus() {
    const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Detroit' }));
    const d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
    const close = d === 6 ? 20 : 18, open = 10, isOpen = h >= open && h < close;
    const fmt = x => (x > 12 ? x - 12 : x) + (x >= 12 ? ' PM' : ' AM');
    const shortT = isOpen ? `Open now · until ${fmt(close)}` : (h < open ? 'Opens today at 10 AM' : 'Closed · opens 10 AM');
    const longT = isOpen ? `Open now · closes ${fmt(close)}` : (h < open ? 'Closed · opens today 10 AM' : 'Closed · opens tomorrow 10 AM');
    $$('[data-open-status]').forEach(el => { el.textContent = shortT; el.parentElement.classList.toggle('is-closed', !isOpen); });
    $$('[data-open-status-long]').forEach(el => { el.textContent = longT; el.parentElement.classList.toggle('is-closed', !isOpen); });
    $$('#week [data-day]').forEach(el => el.classList.toggle('is-today', +el.dataset.day === d));
  }
  openStatus(); setInterval(openStatus, 60000);

  /* ---------- marquees: duplicate content for a seamless loop ---------- */
  $$('.ann__track, .trust__track').forEach(t => { t.innerHTML += t.innerHTML; });

  /* ---------- header hide on scroll down ---------- */
  const hd = $('#hd'); let lastY = 0;
  addEventListener('scroll', () => {
    const y = scrollY;
    hd.classList.toggle('is-hidden', y > 800 && y > lastY + 4 && !document.body.classList.contains('is-locked'));
    if (y < lastY - 4) hd.classList.remove('is-hidden');
    lastY = y;
  }, { passive: true });

  /* design switch stays out of the way while the hero is on screen */
  const vs = $('.vswitch');
  const vsCheck = () => vs && vs.classList.toggle('is-away', scrollY < $('#hero').offsetHeight * .7);
  addEventListener('scroll', vsCheck, { passive: true }); vsCheck();

  /* ---------- hero: continuous auto-play, never pauses on hover ---------- */
  const hero = $('#hero'), slides = $$('.hs'), chaps = $$('.chap');
  const DUR = 6500; let cur = 0, timer;
  hero.style.setProperty('--dur', DUR + 'ms');
  function go(i) {
    const prev = cur; cur = (i + slides.length) % slides.length;
    if (prev !== cur) {
      slides.forEach(s => s.classList.remove('is-leaving'));
      slides[prev].classList.remove('is-active'); slides[prev].classList.add('is-leaving');
      setTimeout(() => slides[prev].classList.remove('is-leaving'), 1300);
    }
    slides[cur].classList.add('is-active');
    chaps.forEach((c, k) => { c.classList.remove('is-active'); c.classList.toggle('is-done', k < cur); });
    void chaps[cur].offsetWidth; chaps[cur].classList.add('is-active');
    clearTimeout(timer); timer = setTimeout(() => go(cur + 1), DUR);
  }
  chaps.forEach(c => c.addEventListener('click', () => go(+c.dataset.go)));
  let tx = 0;
  hero.addEventListener('touchstart', e => tx = e.touches[0].clientX, { passive: true });
  hero.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); });
  go(0);

  /* ---------- categories: index list with live preview ---------- */
  const findP = (arr, re) => (D[arr] || []).find(p => re.test(p.t));
  const CX = {
    men: (findP('new', /transcendent/i) || {}).i, women: (findP('new', /turtleneck/i) || {}).i,
    drink: '../img/cat/drinkware.jpg', camp: '../img/cat/camp.jpg', hats: '../img/cat/hats.jpg', blankets: '../img/cat/blankets.jpg'
  };
  const stack = $('#cxStack'), rows = $$('.cx__row');
  stack.innerHTML = rows.map(r => `<img data-k="${r.dataset.img}" src="${CX[r.dataset.img] || ''}" alt="" loading="lazy">`).join('');
  let cxCur = null;
  function cxShow(row) {
    if (row === cxCur) return;
    rows.forEach(r => r.classList.toggle('is-on', r === row));
    $$('img', stack).forEach(im => { im.classList.remove('was'); if (im.classList.contains('is-on')) { im.classList.remove('is-on'); im.classList.add('was'); } });
    const im = $(`img[data-k="${row.dataset.img}"]`, stack); void im.offsetWidth; im.classList.add('is-on');
    $('#cxLabel').textContent = $('.cx__name', row).textContent;
    $('#cxCount').textContent = $('.cx__meta b', row).textContent;
    cxCur = row;
  }
  rows.forEach(r => r.addEventListener('mouseenter', () => cxShow(r)));
  cxShow(rows[0]);

  /* ---------- product card ---------- */
  function card(p, badge, o = {}) {
    const sizes = p.s || [];
    return `<article class="pc rv-in" data-id="${p.id}" data-kind="${isGear(p) ? 'gear' : 'apparel'}">
      <div class="pc__media">
        ${badge ? `<span class="pc__badge ${badge[1] || ''}">${badge[0]}</span>` : ''}
        ${o.num ? `<span class="pc__num">${o.num}</span>` : ''}
        <button class="pc__wish" aria-label="Save to wishlist"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg></button>
        <img class="img1 ${p.i2 ? 'has2' : ''}" src="${p.i}" alt="${esc(p.t)}" loading="lazy" draggable="false">
        ${p.i2 ? `<img class="img2" src="${p.i2}" alt="" loading="lazy" draggable="false">` : ''}
        <div class="pc__quick">
          ${sizes.length ? `<small>Quick add · choose a size</small><div class="pc__sizes">${sizes.slice(0, 6).map(s => `<button data-add="${p.id}" data-var="${esc(s)}">${esc(s)}</button>`).join('')}</div>`
            : `<button class="pc__add" data-add="${p.id}">Add to bag · ${money(p.p)}</button>`}
        </div>
      </div>
      <div class="pc__info">
        <div class="pc__brand">${esc(p.b)}</div>
        <h3 class="pc__title"><a href="#" data-qv="${p.id}">${esc(p.t)}</a></h3>
        <div class="pc__row"><span class="pc__price">${money(p.p)}</span>
          <span class="sw">${(p.co || []).slice(0, 4).map(c => `<i style="background:${sw(c)}" title="${esc(c)}"></i>`).join('')}${(p.co || []).length > 4 ? `<em>+${p.co.length - 4}</em>` : ''}</span></div>
        ${o.stock ? '<div class="pc__stock">In stock in South Haven</div>' : ''}
      </div>
    </article>`;
  }

  /* ---------- best sellers: staff picks first, then the client's three picks ---------- */
  const FIRST = ['menss-renegade™-pants-klassik', 'womens-ferrosi-shorts-7', 'crew-hooded-midlayer-jacket-2'];
  const best = FIRST.map(id => (D.best || []).find(p => p.id === id)).filter(Boolean).concat((D.best || []).filter(p => !FIRST.includes(p.id)));
  const badges = [null, ['Trail pick', 'pc__badge--pine'], null, ['Local favorite', 'pc__badge--pine'], ['Best seller', 'pc__badge--blue'], ['Best seller'], ['Best seller', 'pc__badge--blue'], null];
  $('#bestGrid').innerHTML = `<a href="#" class="promo rv-in"><img src="../img/store-aisle.jpg" alt="" loading="lazy"><span class="promo__chip"><svg><use href="#i-star"/></svg>Staff picks</span><small>412 Phoenix St.</small><h3>Hand-picked at<br>412 Phoenix St.</h3><p>The gear our team grabs first for lake days, trails and camp.</p><span class="b b--light">Shop all best sellers <svg><use href="#i-arrow"/></svg></span></a>`
    + best.map((p, i) => card(p, badges[i], { stock: true })).join('');
  const bc = { all: best.length, apparel: best.filter(p => !isGear(p)).length, gear: best.filter(isGear).length };
  $$('[data-n]').forEach(el => el.textContent = bc[el.dataset.n]);

  /* segmented filter with sliding pill */
  $$('.seg').forEach(seg => {
    const pill = $('.seg__pill', seg);
    const place = b => { pill.style.width = b.offsetWidth + 'px'; pill.style.transform = `translateX(${b.offsetLeft - 5}px)`; };
    requestAnimationFrame(() => place($('.is-on', seg)));
    addEventListener('resize', () => place($('.is-on', seg)));
    seg.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      $$('button', seg).forEach(x => x.classList.toggle('is-on', x === b)); place(b);
      const f = b.dataset.filter, grid = $('#' + seg.dataset.filterFor);
      $$('.pc', grid).forEach(c => c.classList.toggle('is-hidden', f !== 'all' && c.dataset.kind !== f));
      $$('.promo', grid).forEach(c => c.classList.toggle('is-hidden', f !== 'all'));
    });
  });

  /* ---------- new arrivals: drag rail ---------- */
  const rail = $('#newRail');
  rail.innerHTML = (D.new || []).map((p, i) => card(p, i === 0 ? ['New · Pendleton', 'pc__badge--blue'] : ['New'], { num: String(i + 1).padStart(2, '0') })).join('');
  const bar = $('[data-progress="newRail"]');
  function railProg() {
    const max = rail.scrollWidth - rail.clientWidth, w = Math.max(rail.clientWidth / rail.scrollWidth, .12);
    bar.style.width = (w * 100) + '%';
    bar.style.transform = `translateX(${max > 0 ? (rail.scrollLeft / max) * ((1 - w) / w) * 100 : 0}%)`;
  }
  rail.addEventListener('scroll', railProg, { passive: true }); addEventListener('resize', railProg); railProg();
  $$('[data-scroll]').forEach(b => b.addEventListener('click', () => { const r = $('#' + b.dataset.scroll); r.scrollBy({ left: +b.dataset.dir * r.clientWidth * .7, behavior: 'smooth' }); }));
  let drag = null;
  rail.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; drag = { x: e.clientX, l: rail.scrollLeft, moved: false }; });
  addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x; if (Math.abs(dx) > 5) { drag.moved = true; rail.classList.add('is-drag'); } rail.scrollLeft = drag.l - dx; });
  addEventListener('pointerup', () => { if (!drag) return; setTimeout(() => rail.classList.remove('is-drag'), 0); drag = null; });

  /* ---------- brands: three logo rivers ---------- */
  const brands = window.CO_BRANDS || [];
  const tile = b => `<a href="#" class="blogo ${/kuhl/.test(b.logo) ? 'is-dark' : ''}" aria-label="Shop ${esc(b.n)}"><img src="${img(b.logo)}" alt="${esc(b.n)} logo" loading="lazy"><small>${b.c} products</small></a>`;
  $$('.river').forEach((r, k) => {
    const set = brands.filter((_, i) => i % 3 === k);
    const html = `<div class="river__set">${set.map(tile).join('')}</div>`;
    $('.river__track', r).innerHTML = html + html;
  });

  /* ---------- reviews ---------- */
  const REVIEWS = [
    { t: 'Great fit', b: 'Great fit, soft, comfortable. All around good shirt. The store was really great to work with as well... very helpful.', n: 'Thomas Frank', d: 'Nov 2026' },
    { t: 'Great shorts!', b: "Medium length, strong stretchy fabric, lovely color. I'm 64 years old and they look better on me than they do on the model.", n: 'Meggie', d: 'Feb 2026' },
    { t: 'Awesome top', b: 'Awesome top, great for hiking. Arrived just in time for my next outdoor trip.', n: 'Anonymous', d: 'Jul 2025' },
    { t: 'Exactly as described', b: 'Shoes were exactly as described. Reasonable price and shipping cost. Fast ship to correct address. Will use again.', n: 'Adrian Petty', d: 'Jul 2025' },
    { t: 'Beautiful color!!', b: 'Beautiful color, just like the photos. Happy with my order.', n: 'Elycia', d: 'May 2025' }
  ];
  const ini = n => n.split(' ').map(w => w[0]).join('').slice(0, 2);
  $('#rvSlides').innerHTML = REVIEWS.map((r, i) => `<div class="rv__slide ${i === 0 ? 'is-on' : ''}"><h4>“${esc(r.t)}”</h4><p>${esc(r.b)}</p></div>`).join('');
  $('#rvTot').textContent = String(REVIEWS.length).padStart(2, '0');
  $('#rvStrip').innerHTML = (REVIEWS.map(r => `<span>${esc(r.t)}<svg><use href="#i-star"/></svg></span>`).join('')).repeat(4);
  let ri = 0, rT;
  function rvGo(i) {
    ri = (i + REVIEWS.length) % REVIEWS.length;
    $$('.rv__slide').forEach((s, k) => s.classList.toggle('is-on', k === ri));
    const r = REVIEWS[ri];
    $('#rvWho').innerHTML = `<span class="rv__av">${ini(r.n)}</span><div><strong>${esc(r.n)}</strong><small><svg><use href="#i-check"/></svg>Verified buyer · ${r.d}</small></div>`;
    $('#rvNum').textContent = String(ri + 1).padStart(2, '0');
    clearTimeout(rT); rT = setTimeout(() => rvGo(ri + 1), 6000);
  }
  $('#rvPrev').addEventListener('click', () => rvGo(ri - 1));
  $('#rvNext').addEventListener('click', () => rvGo(ri + 1));
  rvGo(0);

  /* ---------- about: scroll story ---------- */
  const steps = $$('.story__step'), frames = $$('.story__frame img');
  const so = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const s = +en.target.dataset.s;
    steps.forEach(x => x.classList.toggle('is-on', +x.dataset.s <= s));
    frames.forEach(f => f.classList.toggle('is-on', +f.dataset.s === s));
  }), { rootMargin: '-45% 0px -45% 0px' });
  steps.forEach(s => so.observe(s));

  /* ---------- map tabs (same embeds as Design A) ---------- */
  const MAPS = {
    street: 'https://www.google.com/maps/embed?pb=!4v1787864957492!6m8!1m7!1sCAoSHENJQUJJaEFCSERmbTdnNzVPaXRYR0dheFdCUGY.!2m2!1d42.40307622614422!2d-86.27520624490705!3f346.009004418668!4f-25.752583222687903!5f0.7820865974627469',
    sat: 'https://www.google.com/maps?q=412+Phoenix+St,+South+Haven,+MI+49090&t=k&z=18&output=embed',
    map: 'https://www.google.com/maps?q=412+Phoenix+St,+South+Haven,+MI+49090&z=15&output=embed'
  };
  $$('.mtab').forEach(t => t.addEventListener('click', () => {
    $$('.mtab').forEach(x => x.classList.toggle('is-on', x === t));
    $('#mapFrame').src = MAPS[t.dataset.map];
    $('#mapHint').textContent = t.dataset.map === 'street' ? 'Drag to look around · 2 min walk to South Beach' : 'Downtown South Haven · steps from Lake Michigan';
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
    if (!silent) openCart();
  }
  function renderCart() {
    const count = cart.reduce((a, l) => a + l.q, 0), total = cart.reduce((a, l) => a + ALL[l.id].p * l.q, 0);
    $$('[data-cart-count]').forEach(e => e.textContent = count);
    $('#cart').classList.toggle('is-empty', !cart.length);
    $('#cartItems').innerHTML = cart.map((l, i) => { const p = ALL[l.id]; return `<li class="citem">
      <div class="citem__img"><img src="${p.i}" alt=""></div>
      <div><small>${esc(p.b)}</small><h5>${esc(p.t)}</h5>${l.v ? `<div class="citem__var">${esc(l.v)}</div>` : ''}
      <div class="citem__row"><div style="display:flex;align-items:center"><div class="qty"><button data-q="${i}" data-d="-1" aria-label="Less"><svg><use href="#i-minus"/></svg></button><span>${l.q}</span><button data-q="${i}" data-d="1" aria-label="More"><svg><use href="#i-plus"/></svg></button></div><button class="citem__rm" data-rm="${i}">Remove</button></div>
      <span class="citem__price">${money(p.p * l.q)}</span></div></div></li>`; }).join('');
    $('#cartTotal').textContent = money(total);
    const left = FREE_SHIP - total;
    $('#shipBar').style.width = Math.min(total / FREE_SHIP, 1) * 100 + '%';
    $('.ship').classList.toggle('is-free', left <= 0);
    $('#shipMsg').innerHTML = left <= 0 ? 'Nice! Your order ships <b>free</b>' : `You're <b>${money(left)}</b> away from free shipping`;
    const inCart = new Set(cart.map(l => l.id));
    $('#upRail').innerHTML = (D.up || []).filter(p => !inCart.has(p.id)).slice(0, 4).map(p => `<div class="ucard"><div class="ucard__img"><img src="${p.i}" alt="" loading="lazy"></div><div><h5>${esc(p.t)}</h5><b>${money(p.p)}</b></div><button data-up="${p.id}">+ Add</button></div>`).join('');
    $('.upsell').style.display = $('#upRail').children.length ? '' : 'none';
  }
  $('#cart').addEventListener('click', e => {
    const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]'), up = e.target.closest('[data-up]');
    if (q) { const l = cart[+q.dataset.q]; l.q += +q.dataset.d; if (l.q < 1) cart.splice(+q.dataset.q, 1); save(); renderCart(); }
    if (rm) { cart.splice(+rm.dataset.rm, 1); save(); renderCart(); }
    if (up) { const p = ALL[up.dataset.up]; up.textContent = 'Added ✓'; up.classList.add('is-added'); setTimeout(() => addToCart(p.id, (p.s || [])[0] || '', true), 350); toast(p.t + ' added'); }
  });
  $('#checkout').addEventListener('click', () => toast('Concept only: this would open Shopify checkout'));
  renderCart();

  /* ---------- layers ---------- */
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
      if (w === 'menu') { closeAll(); body.classList.add('menu-open', 'is-locked'); $('#menu').setAttribute('aria-hidden', 'false'); }
      if (w === 'search') { closeAll(); $('#search').classList.add('is-open'); body.classList.add('is-locked'); setTimeout(() => $('#searchInput').focus(), 200); }
      return;
    }
    if (e.target.closest('[data-close]') || e.target.classList.contains('qv') || e.target.classList.contains('search')) closeAll();
    const add = e.target.closest('[data-add]');
    if (add) { e.preventDefault(); addToCart(add.dataset.add, add.dataset.var || ''); }
    const qv = e.target.closest('[data-qv]');
    if (qv) { e.preventDefault(); openQV(qv.dataset.qv); }
    const w = e.target.closest('.pc__wish');
    if (w) { w.classList.toggle('is-on'); toast(w.classList.contains('is-on') ? 'Saved to your wishlist' : 'Removed from wishlist'); }
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });

  /* ---------- quick view ---------- */
  let qvSel = {};
  const opts = (label, arr, key) => arr.length ? `<small class="o">${label}</small><div class="opts">${arr.map((v, i) => `<button class="${i === 0 ? 'is-on' : ''}" data-opt="${key}" data-v="${esc(v)}">${esc(v)}</button>`).join('')}</div>` : '';
  function openQV(id) {
    const p = ALL[id]; if (!p) return;
    closeAll();
    qvSel = { id, color: (p.co || [])[0] || '', size: (p.s || [])[0] || '' };
    $('#qvImg').src = p.i; $('#qvImg').alt = p.t;
    $('#qvBrand').textContent = p.b; $('#qvTitle').textContent = p.t; $('#qvPrice').textContent = money(p.p);
    $('#qvColors').innerHTML = opts('Color', p.co || [], 'color');
    $('#qvSizes').innerHTML = opts('Size', p.s || [], 'size');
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
    const r = q ? uniq.filter(p => (p.t + ' ' + p.b + ' ' + p.type).toLowerCase().includes(q)).filter((p, i, a) => a.findIndex(x => x.id === p.id) === i).slice(0, 8) : [];
    $('#searchRes').innerHTML = r.length ? r.map(p => `<div class="sres" data-qv="${p.id}"><img src="${p.i}" alt=""><div><small>${esc(p.b)}</small><strong>${esc(p.t)}</strong><small>${money(p.p)}</small></div></div>`).join('')
      : (q ? '<p style="color:var(--muted);padding:6px">No matches in this preview. The live store would search all 400+ products.</p>' : '');
  }
  $('#searchInput').addEventListener('input', e => doSearch(e.target.value));
  $$('.search__pop button').forEach(b => b.addEventListener('click', () => { const t = b.textContent.split(' ')[0]; $('#searchInput').value = t; doSearch(t); }));

  /* ---------- newsletter ---------- */
  $('#newsForm').addEventListener('submit', e => {
    e.preventDefault(); const f = e.target, i = $('input', f);
    f.classList.add('is-done'); i.value = "You're in! Check your inbox for 10% off"; i.disabled = true;
    $('button', f).innerHTML = 'Welcome aboard';
  });

  /* ---------- toast ---------- */
  let tT;
  function toast(msg) { const t = $('#toast'); $('span', t).textContent = msg; t.classList.add('is-on'); clearTimeout(tT); tT = setTimeout(() => t.classList.remove('is-on'), 2400); }

  /* ---------- footer name: letters ripple around the cursor ---------- */
  let n = 0;
  $$('#ftName [data-word]').forEach(w => { w.innerHTML = [...w.textContent].map(ch => `<span class="ch" data-i="${n++}">${ch}</span>`).join(''); });
  const name = $('#ftName'), chs = $$('.ch', name);
  if (fine) {
    name.addEventListener('mousemove', e => {
      chs.forEach(c => {
        const r = c.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        const dist = Math.hypot(dx, dy * 1.4), k = Math.max(0, 1 - dist / (r.width * 2.4));
        c.style.setProperty('--y', (-k * 22).toFixed(1) + 'px');
        c.classList.toggle('is-hot', k > .45);
      });
    });
    name.addEventListener('mouseleave', () => chs.forEach(c => { c.style.setProperty('--y', '0px'); c.classList.remove('is-hot'); }));
  }

  /* ---------- reveal + counters ---------- */
  $$('.head, .cx__list li, .cx__view, .brands__intro, .vcard, .vmap, .vperk, .vphoto, .rv__score, .rv__stage, .story__media, .stats, .news__card').forEach(el => el.classList.add('rv-in'));
  const rvEls = $$('.rv-in');
  const groups = new Map();
  rvEls.forEach(el => { const p = el.parentElement; const k = groups.get(p) || 0; groups.set(p, k + 1); el.style.transitionDelay = (Math.min(k, 5) * 70) + 'ms'; });
  const io = new IntersectionObserver(es => es.forEach(en => { if (!en.isIntersecting) return; en.target.classList.add('is-in'); io.unobserve(en.target); }), { threshold: .1, rootMargin: '0px 0px -30px 0px' });
  rvEls.forEach(el => io.observe(el));
  const co = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; co.unobserve(en.target);
    const el = en.target, to = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now();
    (function step(t) { const k = Math.min((t - t0) / 1400, 1), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(to * e) + suf; if (k < 1) requestAnimationFrame(step); })(t0);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => co.observe(el));
})();
