/* Coastal Outdoors · homepage concept interactions */
(function () {
  const D = window.CO_DATA || {};
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);
  const FREE_SHIP = 99;
  const ALL = {};
  Object.values(D).flat().forEach(p => { ALL[p.id] = p; });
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
    $$('#hours tr').forEach(tr => tr.classList.toggle('is-today', +tr.dataset.day === d));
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
  function card(p, badge) {
    const sizes = p.s.length ? p.s : [];
    return `<article class="card" data-id="${p.id}" data-kind="${isGear(p) ? 'gear' : 'apparel'}">
      <div class="card__media">
        ${badge ? `<span class="badge ${badge[1] || ''}">${badge[0]}</span>` : ''}
        <button class="wish" aria-label="Save to wishlist"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg></button>
        <img class="img1 ${p.i2 ? 'has2' : ''}" src="${p.i}" alt="${esc(p.t)}" loading="lazy">
        ${p.i2 ? `<img class="img2" src="${p.i2}" alt="" loading="lazy">` : ''}
        <div class="quick">
          ${sizes.length ? `<small>Quick add · pick a size</small><div class="quick__sizes">${sizes.map(s => `<button data-add="${p.id}" data-var="${esc(s)}">${esc(s)}</button>`).join('')}</div>`
            : `<button class="btn btn--ink" data-add="${p.id}">Add to bag · ${money(p.p)}</button>`}
        </div>
      </div>
      <div class="card__info">
        <div class="card__brand">${esc(p.b)}</div>
        <h3 class="card__title"><a href="#" data-qv="${p.id}">${esc(p.t)}</a></h3>
        <div class="card__row"><span class="card__price">${money(p.p)}</span>
          <span class="swatches">${p.co.slice(0, 4).map(c => `<i style="background:${sw(c)}" title="${esc(c)}"></i>`).join('')}${p.co.length > 4 ? `<em>+${p.co.length - 4}</em>` : ''}</span></div>
      </div>
    </article>`;
  }

  /* best sellers */
  const bestBadges = [['Local favorite', 'badge--pine'], ['Best seller', 'badge--sun'], ['Best seller'], null, ['Trail pick', 'badge--pine'], null, ['Best seller', 'badge--sun'], null, null];
  $('#bestGrid').innerHTML = (D.best || []).map((p, i) => card(p, bestBadges[i])).join('');
  /* new arrivals */
  $('#newGrid').innerHTML = (D.new || []).map((p, i) => card(p, [i === 0 ? 'New · Pendleton' : 'New', i === 0 ? 'badge--sun' : ''])).join('');

  /* category tile images from product data */
  const catImg = { drink: (D.best || []).find(p => /tumbler/i.test(p.t)), hats: (D.up || []).find(p => /hat/i.test(p.t)) };
  $$('[data-cat-img]').forEach(img => { const p = catImg[img.dataset.catImg]; if (p) img.src = p.i; });

  /* filter chips */
  $$('.chips').forEach(group => group.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    $$('.chip', group).forEach(c => c.classList.toggle('is-active', c === b));
    const f = b.dataset.filter, rail = $('#' + group.dataset.filterFor);
    $$('.card', rail).forEach(c => c.classList.toggle('is-hidden', f !== 'all' && c.dataset.kind !== f));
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

  /* ---------- hero ---------- */
  const hero = $('#hero'), slides = $$('.slide'), tabs = $$('.htab'), heroCard = $('#heroCard');
  const DUR = 7000; let cur = 0, timer, remaining = DUR, started;
  hero.style.setProperty('--dur', DUR + 'ms');
  const heroLabels = ['Lake day essential', 'Trail ready', 'Camp favorite', 'In store now'];
  function renderHeroCard(i) {
    const p = (D.hero || [])[i]; if (!p) return;
    heroCard.classList.add('is-swap');
    setTimeout(() => {
      heroCard.innerHTML = `<span class="hc__label">${heroLabels[i]}</span><div class="hc__img"><img src="${p.i}" alt=""></div>
        <div><small>${esc(p.b)}</small><h4>${esc(p.t)}</h4><div class="hc__row"><b>${money(p.p)}</b>
        <button class="hc__add" ${p.s.length ? `data-qv="${p.id}"` : `data-add="${p.id}"`} aria-label="Add ${esc(p.t)}"><svg><use href="#i-plus"/></svg></button></div></div>`;
      heroCard.classList.remove('is-swap');
    }, 300);
  }
  function go(i) {
    slides[cur].classList.remove('is-active'); tabs[cur].classList.remove('is-active');
    cur = (i + slides.length) % slides.length;
    const img = $('.slide__bg', slides[cur]); img.loading = 'eager';
    slides[cur].classList.add('is-active');
    tabs[cur].classList.remove('is-active'); void tabs[cur].offsetWidth; tabs[cur].classList.add('is-active');
    renderHeroCard(cur);
    clearTimeout(timer); remaining = DUR; started = Date.now(); timer = setTimeout(() => go(cur + 1), DUR);
  }
  tabs.forEach(t => t.addEventListener('click', () => go(+t.dataset.go)));
  hero.addEventListener('mouseenter', () => { hero.classList.add('is-paused'); clearTimeout(timer); remaining -= Date.now() - started; });
  hero.addEventListener('mouseleave', () => { hero.classList.remove('is-paused'); started = Date.now(); timer = setTimeout(() => go(cur + 1), Math.max(remaining, 800)); });
  let tx = 0;
  hero.addEventListener('touchstart', e => tx = e.touches[0].clientX, { passive: true });
  hero.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); });
  slides.forEach((s, i) => { if (i) $('.slide__bg', s).loading = 'eager'; });
  go(0);

  /* ---------- shop the look ---------- */
  const look = D.look || [];
  $('#lookList').innerHTML = look.map((p, i) => `<li data-hot="${i}"><div class="look__thumb"><img src="${p.i}" alt=""></div><div><small>${esc(p.b)}</small><strong>${esc(p.t)}</strong></div><b>${money(p.p)}</b></li>`).join('');
  $('#lookTotal').textContent = money(look.reduce((a, p) => a + p.p, 0));
  function hot(i) { $$('[data-hot]').forEach(el => el.classList.toggle('is-active', +el.dataset.hot === i)); }
  $$('.hotspot').forEach(h => { h.addEventListener('mouseenter', () => hot(+h.dataset.hot)); h.addEventListener('click', () => openQV(look[+h.dataset.hot].id)); });
  $$('#lookList li').forEach(li => { li.addEventListener('mouseenter', () => hot(+li.dataset.hot)); li.addEventListener('click', () => openQV(look[+li.dataset.hot].id)); });
  hot(0);
  $('#lookAdd').addEventListener('click', () => { look.forEach(p => addToCart(p.id, p.s[1] || p.s[0] || '', true)); openCart(); toast('Full kit added to your bag'); });

  /* ---------- brands ---------- */
  const brands = window.CO_BRANDS || [];
  $('#brandList').innerHTML = brands.map((b, i) => `<li><a href="#" data-b="${i}"><span><strong>${esc(b.n)}</strong><small>${esc(b.d)}</small></span><em>${b.c ? b.c + ' items' : 'Shop'}</em><svg><use href="#i-arrow"/></svg></a></li>`).join('');
  const prev = $('#brandPreview'), pImg = $('img', prev), pTxt = $('span', prev);
  const fine = matchMedia('(hover:hover)').matches;
  if (fine) {
    $$('#brandList a').forEach(a => {
      a.addEventListener('mouseenter', () => { const b = brands[+a.dataset.b]; pImg.src = b.i; pTxt.textContent = 'Shop ' + b.n; prev.classList.add('is-on'); });
      a.addEventListener('mouseleave', () => prev.classList.remove('is-on'));
      a.addEventListener('mousemove', e => { prev.style.left = (e.clientX + 30) + 'px'; prev.style.top = (e.clientY - 140) + 'px'; });
    });
  }
  const mq = $('.brand-marquee__track'); mq.innerHTML += mq.innerHTML;
  const tq = $('.trust__track'); tq.innerHTML += tq.innerHTML;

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
    $('#qvImg').src = p.i; $('#qvImg').alt = p.t;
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

  /* ---------- footer big name ---------- */
  let n = 0;
  $$('#bigname [data-word]').forEach(row => {
    row.innerHTML = [...row.textContent].map(ch => `<span class="ch" style="--i:${n++}">${ch}</span>`).join('');
  });
  const big = $('#bigname'), chs = $$('.ch', big);
  if (fine) big.addEventListener('mousemove', e => {
    chs.forEach(c => { const r = c.getBoundingClientRect(); c.classList.toggle('is-near', Math.abs(e.clientX - (r.left + r.width / 2)) < r.width * .7 && Math.abs(e.clientY - (r.top + r.height / 2)) < r.height); });
  });
  big.addEventListener('mouseleave', () => chs.forEach(c => c.classList.remove('is-near')));

  /* ---------- reveal + counters ---------- */
  const rvEls = $$('.sec-head, .reviews__head, .bento .tile, .card, .review, .visit__info, .visit__gallery, .map, .about__media, .about__copy, .look__media, .look__panel, .new__intro, .news__box, .brand-list li, .footer__top');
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
