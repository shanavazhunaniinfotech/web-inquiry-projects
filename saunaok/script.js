/* SAUNA OK — homepage concept interactions */
(function () {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const money = n => '$' + n.toFixed(2);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined';

  /* ---------------- product data (from saunaok.com) ---------------- */
  const P = [
    { id: 'original', name: 'Original Sauna Hat', price: 28, img: 'sauna-banya-hat-gray-1', alt: 'sauna-banya-hat-gray-2', tags: ['best', 'men'], badge: 'Bestseller', meta: 'Natural wool felt · Gray', rating: 4.9, rc: 312 },
    { id: 'unisex', name: 'Unisex Sauna Hat', price: 19.99, img: 'unisex-sauna-hst-1', alt: 'unisex-sauna-hst-2', tags: ['best', 'men', 'women'], badge: 'Most gifted', meta: 'Two-tone wool felt', rating: 4.8, rc: 204 },
    { id: 'cotton', name: '100% Cotton Sauna Hat', price: 35, img: 'sauna-hat-100-cotton-1', alt: 'sauna-hat-100-cotton-2', tags: ['best', 'cotton', 'women'], badge: 'Handmade USA', meta: 'Hand-knit cotton', rating: 4.9, rc: 88 },
    { id: 'boss', name: 'Sauna Boss Hat', price: 45, img: 'sauna-boss-hat-1', tags: ['best', 'men'], badge: 'New', meta: 'Embroidered wool felt', rating: 5.0, rc: 41 },
    { id: 'miss', name: 'Miss Sauna Hat', price: 35, img: 'miss-sauna-hat-1', alt: 'miss-sauna-hat-2', tags: ['best', 'women'], meta: 'Embroidered wool felt', rating: 4.9, rc: 97 },
    { id: 'ombre', name: 'Luxury Ombré Hat – Brown & Cream', price: 35, compare: 45, img: 'luxury-ombre-sauna-hat-brown-1', tags: ['best', 'women'], meta: 'Hand-dyed wool felt', rating: 4.8, rc: 36 },
    { id: 'style', name: 'Patterned Cotton Hat, Handmade', price: 38, img: 'style-sauna-hat-100-cotton-h-1', alt: 'style-sauna-hat-100-cotton-h-2', tags: ['best', 'cotton'], badge: 'Handmade USA', meta: 'Hand-knit cotton', rating: 4.9, rc: 52 },
    { id: 'white', name: 'Sauna Hat White', price: 18, compare: 29, img: 'sauna-hat-white-1', tags: ['best', 'women', 'men'], meta: 'Classic wool felt', rating: 4.7, rc: 143 },
    { id: 'handmade', name: 'Hand-Knit Cotton Sauna Hat', price: 40, img: '100-cotton-hand-made-sauna-h-1', alt: '100-cotton-hand-made-sauna-h-2', tags: ['cotton', 'men'], badge: 'Handmade USA', meta: 'Hand-knit cotton', rating: 4.9, rc: 47 },
    { id: 'mix', name: 'Mix Colors Cotton Hat · 1+1', price: 50, img: '100-cotton-mix-colors-sauna--1', alt: '100-cotton-mix-colors-sauna--2', tags: ['cotton'], badge: '2 hats', meta: 'Two handmade hats', rating: 4.9, rc: 29 },
    { id: 'happy', name: "Don't Worry Be Happy Hat", price: 29, img: 'sauna-hat-don-t-worry-be-hap-1', alt: 'sauna-hat-don-t-worry-be-hap-2', tags: ['women'], meta: 'Embroidered wool felt', rating: 4.8, rc: 64 },
    { id: 'flower', name: 'Flower Hat – Red & Purple', price: 22, compare: 35, img: 'flower-sauna-hat-red-purple--1', alt: 'flower-sauna-hat-red-purple--2', tags: ['women'], meta: 'Wool felt with appliqué', rating: 4.8, rc: 58 },
    { id: 'noworries', name: 'No Worries Banya Hat', price: 19, compare: 29, img: 'banya-sauna-gat-1', tags: ['men'], meta: 'Embroidered wool felt', rating: 4.7, rc: 71 },
    { id: 'ilove', name: 'I Love Sauna Hat', price: 30, img: 'i-love-sauna-hat-1', tags: ['men'], meta: 'Charcoal wool felt', rating: 4.8, rc: 39 },
    { id: 'classic', name: 'Classic Gray – Red & Gold Edition', price: 25, img: 'classic-gray-sauna-hat-red-g-1', tags: ['men'], meta: 'Wool felt, red trim', rating: 4.8, rc: 33 },
    { id: 'euca', name: 'Eucalyptus Essential Oil', price: 19.99, img: 'eucalyptus-essential-oil-100-1', alt: 'eucalyptus-essential-oil-100-2', tags: ['care', 'oil'], meta: '100% pure · 10 ml', rating: 4.9, rc: 118, short: 'Eucalyptus Oil' },
    { id: 'pepper', name: 'Peppermint Essential Oil', price: 19.99, img: 'essential-oil-peppermint-100-1', alt: 'essential-oil-peppermint-100-2', tags: ['care', 'oil'], meta: '100% pure · 10 ml', rating: 4.8, rc: 76, short: 'Peppermint Oil' },
    { id: 'teatree', name: 'Tea Tree Essential Oil', price: 19.99, img: 'tea-tree-essential-oil-100-p-1', alt: 'tea-tree-essential-oil-100-p-2', tags: ['care', 'oil'], meta: '100% pure · 10 ml', rating: 4.8, rc: 54, short: 'Tea Tree Oil' },
    { id: 'grape', name: 'Grapefruit Essential Oil', price: 19.99, img: 'grapefruit-essential-oil-100-1', alt: 'grapefruit-essential-oil-100-2', tags: ['care', 'oil'], meta: 'Natural perfume · 10 ml', rating: 4.8, rc: 42, short: 'Grapefruit Oil' },
    { id: 'guasha', name: 'Sauna Gua Sha', price: 18, img: 'sauna-gua-sha-1', tags: ['care', 'tool'], meta: 'Post-sauna face & body', rating: 4.9, rc: 61 },
    { id: 'lift', name: 'Steel Face Lifting Tool', price: 25, img: 'steel-face-lifting-tool-for--1', tags: ['care', 'tool'], meta: 'Stainless steel · sauna safe', rating: 4.8, rc: 27, short: 'Face Lifting Tool' },
    { id: 'handpan', name: '432Hz Handpan Drum', price: 480, compare: 1500, img: '432hz-handpan-drum-sound-hea-1', alt: '432hz-handpan-drum-sound-hea-2', tags: ['handpan'], meta: 'Sound healing instrument', rating: 5.0, rc: 12 }
  ];
  const byId = Object.fromEntries(P.map(p => [p.id, p]));
  const img = n => (window.SOK_IMG || 'img/') + n + '.jpg';

  /* ---------------- smooth scroll ---------------- */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    window.sokLenis = lenis;
    if (hasGSAP) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }
  const scrollToEl = el => {
    const y = el.getBoundingClientRect().top + window.scrollY - 70;
    lenis ? lenis.scrollTo(y) : window.scrollTo({ top: y, behavior: 'smooth' });
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const el = $(id);
    if (!el) return;
    e.preventDefault();
    const cat = a.dataset.cat;
    if (cat) setFilter(cat === 'handpan' ? 'care' : cat);
    scrollToEl(el);
  });

  /* ---------------- announcement + countdown ---------------- */
  const msgs = $$('.announce__msg');
  let mi = 0;
  if (msgs.length > 1) setInterval(() => {
    const cur = msgs[mi];
    cur.classList.remove('is-active'); cur.classList.add('is-out');
    setTimeout(() => cur.classList.remove('is-out'), 700);
    mi = (mi + 1) % msgs.length;
    msgs[mi].classList.add('is-active');
  }, 4200);
  const cd = $('.js-countdown');
  const now0 = new Date();
  let deadline = new Date(now0.getFullYear(), 11, 20, 23, 59, 59);
  if (now0 > deadline) deadline = new Date(now0.getTime() + 36e5 * 30);
  const tick = () => {
    if (!cd) return;
    let s = Math.max(0, Math.floor((deadline - Date.now()) / 1000));
    const d = Math.floor(s / 86400); s %= 86400;
    const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
    const pad = n => String(n).padStart(2, '0');
    cd.textContent = (d ? d + 'd ' : '') + pad(h) + 'h ' + pad(m) + 'm ' + pad(sec) + 's';
  };
  tick(); setInterval(tick, 1000);

  /* ---------------- header ---------------- */
  const header = $('#header');
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY;
    if (!header) return;
    header.classList.toggle('is-scrolled', y > 10);
    const cartOpen = document.body.classList.contains('cart-open');
    header.classList.toggle('is-hidden', y > 600 && y > lastY + 4 && !cartOpen);
    if (y < lastY - 4) header.classList.remove('is-hidden');
    lastY = y;
    stickyAtc();
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  /* mobile menu */
  const mm = $('#mmenu');
  const burger = $('[data-menu-open]');
  if (burger) burger.addEventListener('click', () => { mm.classList.add('is-open'); mm.setAttribute('aria-hidden', 'false'); burger.setAttribute('aria-expanded', 'true'); document.body.classList.add('menu-open'); lenis && lenis.stop(); });
  const closeMenu = () => { if (!mm) return; mm.classList.remove('is-open'); mm.setAttribute('aria-hidden', 'true'); burger.setAttribute('aria-expanded', 'false'); document.body.classList.remove('menu-open'); lenis && lenis.start(); };
  $$('[data-menu-close]').forEach(b => b.addEventListener('click', closeMenu));
  if (mm) mm.addEventListener('click', e => { if (e.target === mm) closeMenu(); });

  /* ---------------- product grid ---------------- */
  const grid = $('.js-grid');
  const wish = new Set(JSON.parse(localStorage.getItem('sok-wish') || '[]'));
  const stars = r => '★★★★★'.slice(0, Math.round(r));
  const pdp = id => window.SOK_PDP ? window.SOK_PDP + id : '';
  const cardHTML = p => {
    const href = pdp(p.id);
    const save = p.compare ? Math.round((1 - p.price / p.compare) * 100) : 0;
    const badges = [save ? `<span class="badge badge--sale">Save ${save}%</span>` : '', p.badge ? `<span class="badge${p.badge === 'Bestseller' ? ' badge--dark' : ''}">${p.badge}</span>` : ''].join('');
    return `<article class="pcard">
      <div class="pcard__media">
        <div class="pcard__badges">${badges}</div>
        <button class="pcard__wish${wish.has(p.id) ? ' on' : ''}" data-wish="${p.id}" aria-label="Save ${p.name} to wishlist" aria-pressed="${wish.has(p.id)}"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg></button>
        <img src="${img(p.img)}" alt="${p.name}" loading="lazy" width="600" height="750">
        ${p.alt ? `<img class="alt" src="${img(p.alt)}" alt="" loading="lazy" width="600" height="750">` : ''}
        <button class="pcard__quick" data-add="${p.id}" aria-label="Add ${p.name} to cart"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg><span class="lbl">Quick add</span></button>
      </div>
      <div class="pcard__info">
        <div class="pcard__rating"><span class="stars">${stars(p.rating)}</span>${p.rating.toFixed(1)} (${p.rc})</div>
        <h3 class="pcard__title">${href ? `<a class="pcard__link" href="${href}">${p.name}</a>` : p.name}</h3>
        <p class="pcard__meta">${p.meta}</p>
        <div class="pcard__price">${money(p.price)}${p.compare ? ` <s>${money(p.compare)}</s>` : ''}</div>
      </div>
    </article>`;
  };
  let currentFilter = 'best';
  function renderGrid(f) {
    const list = P.filter(p => f === 'care' ? (p.tags.includes('care') || p.tags.includes('handpan')) : p.tags.includes(f)).slice(0, 8);
    if (!grid) return;
    grid.innerHTML = list.map(cardHTML).join('');
    if (hasGSAP && !reduce) gsap.fromTo($$('.pcard', grid), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .8, stagger: .06, ease: 'expo.out', clearProps: 'transform' });
  }
  function setFilter(f) {
    currentFilter = f;
    $$('.tab').forEach(t => { const on = t.dataset.filter === f; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', on); });
    renderGrid(f);
  }
  $$('.tab').forEach(t => t.addEventListener('click', () => setFilter(t.dataset.filter)));
  document.addEventListener('click', e => {
    const w = e.target.closest('[data-wish]');
    if (!w) return;
    const id = w.dataset.wish;
    wish.has(id) ? wish.delete(id) : wish.add(id);
    w.classList.toggle('on'); w.setAttribute('aria-pressed', wish.has(id));
    localStorage.setItem('sok-wish', JSON.stringify([...wish]));
    toast(wish.has(id) ? '♥ Saved to your wishlist' : 'Removed from wishlist');
  });
  if (grid) renderGrid('best');

  /* ---------------- cart ---------------- */
  const SHIP = 50, GIFT = 4;
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('sok-cart') || '[]').filter(i => byId[i.id]); } catch (e) { cart = []; }
  let gift = localStorage.getItem('sok-gift') === '1';
  const cartEl = $('#cart');
  const save = () => { localStorage.setItem('sok-cart', JSON.stringify(cart)); localStorage.setItem('sok-gift', gift ? '1' : '0'); };

  function add(id, opts = {}) {
    const key = id + (opts.disc ? '-r' + opts.disc : '');
    const line = cart.find(i => i.key === key);
    if (line) line.qty += 1; else cart.push({ key, id, qty: 1, disc: opts.disc || 0, isNew: true });
    save(); renderCart();
    const btn = $('.cart-btn'); btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump');
    if (!opts.silent) openCart();
  }
  function totals() {
    let sub = 0, saving = 0, count = 0;
    cart.forEach(i => { const p = byId[i.id]; const line = p.price * i.qty; sub += line; saving += line * i.disc / 100; count += i.qty; });
    return { sub, saving, count, total: sub - saving + (gift && count ? GIFT : 0) };
  }
  function renderCart() {
    const t = totals();
    $$('.js-cart-count').forEach(c => { c.textContent = t.count; c.classList.toggle('has', t.count > 0); });
    $('.js-cart-count-text').textContent = '(' + t.count + ')';
    cartEl.classList.toggle('is-empty', !t.count);
    $('.js-cart-items').innerHTML = cart.map(i => {
      const p = byId[i.id];
      const line = p.price * i.qty, after = line * (1 - i.disc / 100);
      return `<li class="citem${i.isNew ? ' is-new' : ''}">
        <img src="${img(p.img)}" alt="">
        <div><p class="citem__name">${p.name}</p><p class="citem__meta">${i.disc ? 'Ritual set · ' + i.disc + '% off' : p.meta}</p>
          <div class="qty"><button data-q="-1" data-k="${i.key}" aria-label="Decrease quantity">−</button><span>${i.qty}</span><button data-q="1" data-k="${i.key}" aria-label="Increase quantity">+</button></div></div>
        <div><p class="citem__price">${i.disc ? `<s>${money(line)}</s>` : ''}${money(after)}</p><button class="citem__rm" data-rm="${i.key}">Remove</button></div>
      </li>`;
    }).join('');
    cart.forEach(i => delete i.isNew);
    const net = t.sub - t.saving;
    const left = Math.max(0, SHIP - net);
    const ship = $('.cart__ship');
    ship.classList.toggle('is-free', left === 0 && t.count > 0);
    $('.js-ship-msg').innerHTML = !t.count ? `Free US shipping on orders over <b>${money(SHIP)}</b>` : left > 0 ? `You're <b>${money(left)}</b> away from <b>free shipping</b>` : `🎉 You've unlocked <b>free shipping!</b>`;
    $('.js-ship-bar').style.width = Math.min(100, net / SHIP * 100) + '%';
    $('.js-save-line').hidden = !t.saving;
    $('.js-cart-save').textContent = '−' + money(t.saving);
    $('.js-cart-total').textContent = money(t.total);
    $('.js-gift').checked = gift;
    renderUpsell();
  }
  function renderUpsell() {
    const inCart = new Set(cart.map(i => i.id));
    const hasHat = cart.some(i => !byId[i.id].tags.includes('care') && i.id !== 'handpan');
    const pool = ['euca', 'pepper', 'guasha', 'lift', 'teatree', 'grape', 'original', 'unisex', 'cotton'].filter(id => !inCart.has(id));
    const list = (hasHat ? pool : ['original', 'unisex', ...pool]).filter((v, i, a) => a.indexOf(v) === i && !inCart.has(v)).slice(0, 6);
    $('.cart__upsell').style.display = list.length ? '' : 'none';
    $('.js-upsell').innerHTML = list.map(id => {
      const p = byId[id];
      const tag = p.tags.includes('oil') ? 'For the stones' : p.tags.includes('tool') ? 'Post-sauna glow' : 'Bestseller';
      return `<div class="ucard"><img src="${img(p.img)}" alt="" loading="lazy"><span class="ucard__tag">${tag}</span><b>${p.short || p.name}</b><div class="ucard__row"><span>${money(p.price)}</span><button data-add="${id}" data-silent="1" aria-label="Add ${p.name}">+ Add</button></div></div>`;
    }).join('');
  }
  cartEl.addEventListener('click', e => {
    const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]');
    if (q) { const l = cart.find(i => i.key === q.dataset.k); l.qty += +q.dataset.q; if (l.qty < 1) cart = cart.filter(i => i !== l); save(); renderCart(); }
    if (rm) { cart = cart.filter(i => i.key !== rm.dataset.rm); save(); renderCart(); }
  });
  $('.js-gift').addEventListener('change', e => { gift = e.target.checked; save(); renderCart(); });
  $('.js-up-prev').addEventListener('click', () => $('.js-upsell').scrollBy({ left: -200 }));
  $('.js-up-next').addEventListener('click', () => $('.js-upsell').scrollBy({ left: 200 }));
  $('.js-checkout').addEventListener('click', () => toast('Demo only — this goes to Shopify checkout on the live store'));

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add]');
    if (!b) return;
    e.preventDefault();
    const silent = !!b.dataset.silent;
    add(b.dataset.add, { silent });
    if (silent) toast('✓ Added ' + (byId[b.dataset.add].short || byId[b.dataset.add].name));
  });

  let lastFocus = null;
  function openCart() {
    lastFocus = document.activeElement;
    document.body.classList.add('cart-open'); cartEl.setAttribute('aria-hidden', 'false');
    header.classList.remove('is-hidden');
    lenis && lenis.stop();
    setTimeout(() => $('.cart__head .icon-btn').focus({ preventScroll: true }), 300);
  }
  function closeCart() {
    document.body.classList.remove('cart-open'); cartEl.setAttribute('aria-hidden', 'true');
    lenis && lenis.start();
    lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
  }
  $$('[data-cart-open]').forEach(b => b.addEventListener('click', openCart));
  $$('[data-cart-close]').forEach(b => b.addEventListener('click', closeCart));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); closeModal(); closeMenu(); } });
  renderCart();

  /* ---------------- ritual builder ---------------- */
  const groups = { hat: ['original', 'unisex', 'cotton', 'miss'], oil: ['euca', 'pepper', 'teatree', 'grape'], tool: ['guasha', 'lift'] };
  const pick = { hat: 'original', oil: null, tool: null };
  const ritualEl = $('.ritual__builder');
  if (ritualEl) Object.entries(groups).forEach(([g, ids]) => {
    const wrap = $(`.opts[data-group="${g}"]`);
    wrap.innerHTML = ids.map(id => { const p = byId[id]; return `<button class="opt" data-g="${g}" data-id="${id}" aria-pressed="false"><img src="${img(p.img)}" alt="" loading="lazy"><b>${p.short || p.name}</b><span>${money(p.price)}</span></button>`; }).join('');
  });
  function renderRitual() {
    if (!ritualEl) return;
    $$('.opt').forEach(o => { const on = pick[o.dataset.g] === o.dataset.id; o.classList.toggle('is-on', on); o.setAttribute('aria-pressed', on); });
    const ids = Object.values(pick).filter(Boolean);
    const n = ids.length;
    const sum = ids.reduce((s, id) => s + byId[id].price, 0);
    const disc = n >= 3 ? 15 : n === 2 ? 10 : 0;
    $('.js-ritual-was').textContent = disc ? money(sum) : '';
    $('.js-ritual-now').textContent = money(sum * (1 - disc / 100));
    $('.js-ritual-msg').textContent = n >= 3 ? `🔥 15% off unlocked — you save ${money(sum * .15)}` : n === 2 ? 'Add 1 more item to unlock 15% off' : n === 1 ? 'Add 1 more item to unlock 10% off' : 'Pick your items to start';
    $('.js-ritual-bar').style.width = (n / 3 * 100) + '%';
    $$('.tier').forEach(t => t.classList.toggle('is-on', n >= +t.dataset.tier));
    $('.js-ritual-add').disabled = n === 0;
    $('.js-ritual-add').textContent = n >= 2 ? `Add ritual to cart · save ${disc}%` : 'Add to cart';
  }
  if (ritualEl) ritualEl.addEventListener('click', e => {
    const o = e.target.closest('.opt');
    if (!o) return;
    pick[o.dataset.g] = pick[o.dataset.g] === o.dataset.id ? null : o.dataset.id;
    renderRitual();
  });
  if (ritualEl) $('.js-ritual-add').addEventListener('click', () => {
    const ids = Object.values(pick).filter(Boolean);
    const disc = ids.length >= 3 ? 15 : ids.length === 2 ? 10 : 0;
    ids.forEach((id, i) => add(id, { disc, silent: i < ids.length - 1 }));
  });
  renderRitual();

  /* ---------------- reviews slider ---------------- */
  const rt = $('.js-rev-track');
  if (rt) {
    $('.js-rev-prev').addEventListener('click', () => rt.scrollBy({ left: -400, behavior: 'smooth' }));
    $('.js-rev-next').addEventListener('click', () => rt.scrollBy({ left: 400, behavior: 'smooth' }));
  }

  /* ---------------- sticky ATC (mobile) ---------------- */
  const sATC = $('.sticky-atc');
  const hero = $('.hero');
  const footer = $('.footer');
  function stickyAtc() {
    if (!sATC || !hero || !footer) return;
    const past = hero.getBoundingClientRect().bottom < 0;
    const nearEnd = footer.getBoundingClientRect().top < window.innerHeight;
    const on = past && !nearEnd;
    sATC.classList.toggle('is-on', on);
    sATC.setAttribute('aria-hidden', !on);
    document.body.classList.toggle('has-atc', on && window.innerWidth <= 760);
  }

  /* ---------------- toast ---------------- */
  const tEl = $('.toast');
  let tT;
  function toast(msg) { tEl.textContent = msg; tEl.classList.add('is-on'); clearTimeout(tT); tT = setTimeout(() => tEl.classList.remove('is-on'), 2600); }

  /* ---------------- signup ---------------- */
  $$('.js-signup').forEach(form => form.addEventListener('submit', e => {
    e.preventDefault();
    const f = e.currentTarget, inp = $('input', f);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value)) { f.classList.add('is-error'); inp.focus(); toast('Please enter a valid email'); return; }
    f.classList.remove('is-error');
    f.innerHTML = '<p style="padding:14px 20px;font-weight:700">🎉 Welcome to the club! Your code: <span style="color:#f07a3d">SAUNA10</span></p>';
    sessionStorage.setItem('sok-exit', '1');
  }));

  /* ---------------- exit intent ---------------- */
  const modal = $('#exit');
  function openModal() {
    if (!modal) return;
    if (sessionStorage.getItem('sok-exit') || document.body.classList.contains('cart-open')) return;
    sessionStorage.setItem('sok-exit', '1');
    modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false'); document.body.classList.add('modal-open'); lenis && lenis.stop();
  }
  function closeModal() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true'); document.body.classList.remove('modal-open'); lenis && lenis.start();
  }
  $$('[data-modal-close]').forEach(b => b.addEventListener('click', closeModal));
  if (modal) modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  setTimeout(() => {
    document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY < 10) openModal(); });
  }, 8000);
  if (window.matchMedia('(max-width:760px)').matches) setTimeout(openModal, 45000);
  const copyBtn = $('.js-copy');
  if (copyBtn) copyBtn.addEventListener('click', e => {
    const code = e.currentTarget.dataset.code;
    (navigator.clipboard ? navigator.clipboard.writeText(code) : Promise.reject()).then(() => toast('Code SAUNA10 copied ✓'), () => toast('Your code: SAUNA10'));
  });

  /* ---------------- shared API for page scripts ---------------- */
  window.SOK = { P, byId, img, money, stars, cardHTML, add, openCart, toast, scrollToEl };

  /* ---------------- steam canvas ---------------- */
  (function steam() {
    const c = $('.hero__steam');
    if (!c || reduce) return;
    const ctx = c.getContext('2d');
    let w, h, parts = [], running = true;
    const resize = () => { const r = window.devicePixelRatio > 1 ? 1.5 : 1; w = c.width = c.offsetWidth * r; h = c.height = c.offsetHeight * r; };
    resize(); window.addEventListener('resize', resize);
    const N = window.innerWidth < 760 ? 18 : 34;
    const mk = (init) => ({ x: Math.random() * w, y: init ? Math.random() * h : h + 100, r: 60 + Math.random() * 140, vy: .25 + Math.random() * .55, vx: (Math.random() - .5) * .3, a: 0, max: .05 + Math.random() * .07, ph: Math.random() * 6 });
    for (let i = 0; i < N; i++) parts.push(mk(true));
    new IntersectionObserver(([en]) => { running = en.isIntersecting; if (running) loop(); }).observe(c);
    function loop() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      parts.forEach((p, i) => {
        p.y -= p.vy; p.ph += .01; p.x += p.vx + Math.sin(p.ph) * .3;
        const life = p.y / h;
        p.a = Math.min(p.max, p.a + .002) * Math.min(1, life * 1.6);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(0, `rgba(255,240,225,${p.a})`); g.addColorStop(1, 'rgba(255,240,225,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
        p.r += .08;
        if (p.y < -p.r) parts[i] = mk(false);
      });
      requestAnimationFrame(loop);
    }
    loop();
  })();

  /* ---------------- GSAP motion ---------------- */
  if (!hasGSAP || reduce) {
    $$('.js-count').forEach(el => el.textContent = el.dataset.to);
    $$('.gauge__fill').forEach(el => el.style.transform = 'scaleX(1)');
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  gsap.config({ nullTargetWarn: false });

  // split headings into words
  $$('.reveal-words').forEach(h => {
    const walk = node => {
      Array.from(node.childNodes).forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span'); w.className = 'w';
            const i = document.createElement('span'); i.textContent = part; w.appendChild(i); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(h);
    gsap.from($$('.w > span', h), { yPercent: 110, duration: 1.1, stagger: .05, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } });
  });

  // hero intro
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('.hero__title .line > span, .hero__title .line em > span', { yPercent: 115, duration: 1.4, stagger: .12 })
    .from('.hero__eyebrow, .hero__sub', { y: 24, opacity: 0, duration: 1, stagger: .1 }, '-=1.1')
    .from('.hero__ctas > *, .hero__proof, .hero__chips li', { y: 20, opacity: 0, duration: .9, stagger: .06 }, '-=.8')
    .from('.hero__arch', { clipPath: 'inset(100% 0 0 0 round 240px 240px 28px 28px)', duration: 1.6, ease: 'expo.inOut' }, 0.1)
    .from('.hero__video', { scale: 1.35, duration: 2.2 }, 0.1)
    .from('.float-card, .hero__badge', { scale: .6, opacity: 0, duration: 1, stagger: .15, ease: 'back.out(1.6)' }, '-=1');
  gsap.to('[data-float="1"]', { y: -12, duration: 3, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 2 });
  gsap.to('[data-float="2"]', { y: 14, duration: 3.6, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 2.2 });
  gsap.to('.hero__media', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__copy', { opacity: .2, y: -60, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'center top', end: 'bottom top', scrub: true } });

  // marquee speed on scroll velocity
  const mq = $('.marquee__track');
  if (mq) ScrollTrigger.create({ onUpdate: s => { const v = Math.min(4, 1 + Math.abs(s.getVelocity()) / 800); mq.style.animationDuration = (32 / v) + 's'; } });

  // fade-up groups
  const groupsUp = [['.benefits__grid', '.benefit'], ['.cats__grid', '.cat'], ['.js-rev-track', '.rev'], ['.ugc__grid', 'img'], ['.timeline', 'li'], ['.accordion', 'details'], ['.footer__top', ':scope > div'], ['.ritual__builder', '.step'], ['.heat__steps', 'li']];
  groupsUp.forEach(([wrap, item]) => {
    const w = $(wrap); if (!w) return;
    gsap.from($$(item, w), { y: 50, opacity: 0, duration: 1, stagger: .08, ease: 'expo.out', scrollTrigger: { trigger: w, start: 'top 85%' } });
  });
  $$('.lead, .sec-head .eyebrow, .table, .guarantee, .reviews__score, .members__body > *, .compare .btn, .shop__foot').forEach(el => {
    gsap.from(el, { y: 30, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
  });

  // gauge + counters
  if ($('.gauge')) gsap.to('.gauge__fill', { scaleX: 1, duration: 1.8, stagger: .2, ease: 'expo.out', scrollTrigger: { trigger: '.gauge', start: 'top 78%' } });
  $$('.js-count').forEach(el => {
    const to = parseFloat(el.dataset.to), dec = +(el.dataset.dec || 0), o = { v: 0 };
    gsap.to(o, { v: to, duration: 2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' }, onUpdate: () => el.textContent = o.v.toFixed(dec) });
  });
  // heat steps active
  const hs = $$('.heat__steps li');
  if ($('.heat')) ScrollTrigger.create({ trigger: '.heat', start: 'top 60%', end: 'bottom 40%', onUpdate: s => { const i = Math.min(hs.length - 1, Math.floor(s.progress * hs.length * 1.05)); hs.forEach((li, k) => li.classList.toggle('is-active', k === i)); } });
  if ($('.heat__img')) gsap.fromTo('.heat__img img', { yPercent: -8 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.heat__img', scrub: true } });

  // story parallax + stamp
  if ($('.story__media')) gsap.fromTo('.story__img', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.story__media', scrub: true } });
  if ($('.story__media')) gsap.from('.story__stamp', { rotate: -90, scale: 0, duration: 1.2, ease: 'back.out(1.7)', scrollTrigger: { trigger: '.story__media', start: 'top 70%' } });
  if ($('.footer__big')) gsap.from('.footer__big', { yPercent: 40, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.footer__big', start: 'top 95%' } });
  if ($('.members__bg')) gsap.fromTo('.members__bg', { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.members__card', scrub: true } });

  // horizontal steps (desktop)
  const mmq = gsap.matchMedia();
  mmq.add('(min-width: 1025px)', () => {
    const pin = $('.steps__pin');
    if (pin) {
      const dist = () => Math.max(0, pin.scrollWidth - window.innerWidth);
      gsap.to(pin, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true } });
      gsap.to('.steps__progress i', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top top', end: () => '+=' + dist() * .6, scrub: true } });
    }
    // magnetic buttons
    $$('.magnetic').forEach(b => {
      const xTo = gsap.quickTo(b, 'x', { duration: .6, ease: 'expo.out' }), yTo = gsap.quickTo(b, 'y', { duration: .6, ease: 'expo.out' });
      b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * .3); yTo((e.clientY - r.top - r.height / 2) * .4); });
      b.addEventListener('mouseleave', () => { xTo(0); yTo(0); });
    });
    // tilt cards
    $$('.tilt').forEach(c => {
      c.addEventListener('mousemove', e => { const r = c.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; gsap.to(c, { rotateY: x * 10, rotateX: -y * 10, transformPerspective: 900, duration: .6, ease: 'expo.out' }); });
      c.addEventListener('mouseleave', () => gsap.to(c, { rotateX: 0, rotateY: 0, duration: .8, ease: 'expo.out' }));
    });
  });

  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
