/* PinkDawn — redesign concept · shared script (home + product page) */
(() => {
  'use strict';
  const BASE = document.body.dataset.base || '';
  const A = (f) => BASE + 'assets/' + f;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = !!window.gsap;
  if (reduced) document.documentElement.classList.add('reduced');
  if (hasGsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  /* ---------- Icon sprite ---------- */
  const ICONS = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    bag: '<path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4-4"/>',
    user: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
    star: '<path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    verified: '<path d="M12 2.5l2.3 1.7 2.9-.1.9 2.7 2.3 1.7-.9 2.7.9 2.7-2.3 1.7-.9 2.7-2.9-.1L12 21.5l-2.3-1.7-2.9.1-.9-2.7-2.3-1.7.9-2.7-.9-2.7 2.3-1.7.9-2.7 2.9.1z"/><path d="M8.5 12l2.4 2.4 4.6-4.6"/>',
    leaf: '<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19l7-7"/>',
    wheat: '<path d="M12 21V9"/><path d="M12 9c-2.5 0-4-1.6-4-4 2.5 0 4 1.6 4 4zM12 9c2.5 0 4-1.6 4-4-2.5 0-4 1.6-4 4zM12 14c-2.5 0-4-1.6-4-4 2.5 0 4 1.6 4 4zM12 14c2.5 0 4-1.6 4-4-2.5 0-4 1.6-4 4z"/><path d="M4 4l16 16"/>',
    bolt: '<path d="M13 2.5L5 13.5h6l-1 8 8-11h-6z"/>',
    sparkle: '<path d="M12 3c.7 4.3 2.7 6.3 7 7-4.3.7-6.3 2.7-7 7-.7-4.3-2.7-6.3-7-7 4.3-.7 6.3-2.7 7-7z"/><path d="M19 16.5c.3 1.5 1 2.2 2.5 2.5-1.5.3-2.2 1-2.5 2.5-.3-1.5-1-2.2-2.5-2.5 1.5-.3 2.2-1 2.5-2.5z"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    snow: '<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><path d="M9.5 4.5L12 6l2.5-1.5M9.5 19.5L12 18l2.5 1.5"/>',
    flame: '<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-4.3 4-6.4 4.6-11.3 3.3 2 5.1 4.8 5.1 7.6.9-.6 1.5-1.6 1.7-2.8 1.3 1.4 1.6 3.2 1.6 4.6 0 4.5-2.6 8.1-6.5 8.1z"/>',
    truck: '<path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3v3h-7z"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    return: '<path d="M4 10h11a5 5 0 0 1 0 10H9"/><path d="M8 6l-4 4 4 4"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
    gift: '<rect x="3.5" y="8.5" width="17" height="4" rx="1"/><path d="M5 12.5v8h14v-8M12 8.5v12M12 8.5C10 8.5 7.5 7.8 7.5 5.8S10.6 4 12 8.5zM12 8.5c2 0 4.5-.7 4.5-2.7S13.4 4 12 8.5z"/>',
    mail: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>',
    insta: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6" fill="currentColor"/>',
    tiktok: '<path d="M14 3.5v11.2a3.3 3.3 0 1 1-3.3-3.3"/><path d="M14 3.5c.4 2.6 2.2 4.3 5 4.5"/>',
    scoop: '<path d="M3.5 14.5c0-3 2.5-5 6-5s6 2 6 5H3.5z"/><path d="M15.5 13l5-5"/>',
    whisk: '<path d="M14 10l6.5-6.5"/><path d="M14 10c-2.8-2.8-8.2-3.2-9.6-1.8S5.2 15 8 17.8 14.4 21 15.8 19.6 16.8 12.8 14 10z"/><path d="M14 10c-1.7 1.2-4.3 4.4-6 7.8M14 10c-.9 2-2.7 5.8-3 9.2"/>',
    pour: '<path d="M6.5 9.5h9l-1.2 10.6a1 1 0 0 1-1 .9H8.7a1 1 0 0 1-1-.9z"/><path d="M15.5 4.5c-2 0-3 1.2-3 3v2"/><path d="M7 14h8"/>',
    cup: '<path d="M4.5 8.5h12v5.5a6 6 0 0 1-12 0z"/><path d="M16.5 10h1.5a2.5 2.5 0 0 1 0 5h-1.8M8 3.5c-.8 1 .8 1.8 0 3M12 3.5c-.8 1 .8 1.8 0 3"/>',
    book: '<path d="M4 5.5A2 2 0 0 1 6 3.5h13v15H6a2 2 0 0 0-2 2z"/><path d="M4 20.5a2 2 0 0 1 2-2h13v2"/>',
    women: '<circle cx="12" cy="7.5" r="4"/><path d="M12 11.5v9M9 17.5h6"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 3.7 5.4 3.7 8.5s-1.2 6-3.7 8.5c-2.5-2.5-3.7-5.4-3.7-8.5S9.5 6 12 3.5z"/>',
    tea: '<path d="M8.5 3.5h7l-1 4h-5z"/><path d="M6 10.5c0-1.7 1.3-3 3-3h6c1.7 0 3 1.3 3 3v7a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z"/><path d="M10 13.5c.8.7 3.2.7 4 0"/>',
    drop: '<path d="M12 3.5s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M4 4l16 16"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    left: '<path d="M15 5l-7 7 7 7"/>',
    right: '<path d="M9 5l7 7-7 7"/>',
    play: '<path d="M8 5.5v13l11-6.5z"/>',
    replay: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 4.5v4h4"/>',
    copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 8.5v-3a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"/>',
    chat: '<path d="M4 5.5h16v11H9l-5 4z"/>',
    pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    pause: '<path d="M9 5.5v13M15 5.5v13"/>',
    cane: '<path d="M7 21V9a4 4 0 0 1 8 0"/><path d="M7 13h5M7 17h5"/>'
  };
  const sprite = '<svg xmlns="http://www.w3.org/2000/svg" style="display:none">' +
    Object.entries(ICONS).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('') + '</svg>';
  document.body.insertAdjacentHTML('afterbegin', sprite);
  const ic = (n, c = '') => `<svg class="i ${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const stars = (n = 5) => `<span class="stars" aria-label="${n} out of 5 stars">${ic('star').repeat(n)}</span>`;
  // hydrate any [data-i] placeholders
  $$('[data-i]').forEach((el) => { el.innerHTML = ic(el.dataset.i) + el.innerHTML; });
  $$('[data-stars]').forEach((el) => { el.outerHTML = stars(+el.dataset.stars || 5); });

  /* ---------- Catalogue (live prices from pinkdawn.co) ---------- */
  const FREE_SHIP = 55;
  const SHIP_FEE = 6.95;
  const SUB_OFF = 0.10;
  const PRODUCTS = {
    'velvet-spice': {
      name: 'Pink Chai Latte — Velvet Spice', short: 'Velvet Spice Pink Chai',
      img: 'pouch.jpg', alt: 'iced-foam.jpg', url: 'product/index.html',
      badge: 'Bestseller', badgeClass: 'berry',
      meta: 'Cardamom, cinnamon, rose. 10 cups per pouch.',
      notes: ['Cardamom', 'Cinnamon', 'Rose'],
      rating: [5, 8],
      variants: [
        { id: '1', label: '1 Pouch', sub: '10 cups · $3.20/cup', price: 32 },
        { id: '2', label: '2 Pouches', sub: '20 cups · save $6', price: 58, compare: 64 }
      ]
    },
    'glass': {
      name: 'Velvet Sip Iced Latte Glass — 16 oz', short: 'Velvet Sip Glass',
      img: 'glass.jpg', alt: 'pour.jpg', url: null,
      badge: 'Iced essential',
      meta: 'Borosilicate glass, lid, straw, brush & seal.',
      notes: ['16 oz', 'Lid + straw'],
      rating: [5, 3],
      variants: [{ id: 'std', label: '16 oz', sub: 'Lid, straw, brush', price: 24 }]
    },
    'ritual-set': {
      name: 'The PinkDawn Ritual Set', short: 'The Ritual Set',
      img: 'ritual-set.jpg', alt: 'hero-gradient.jpg', url: null,
      badge: 'Ships free', badgeClass: 'berry',
      meta: 'One pouch of Velvet Spice + the Velvet Sip glass.',
      notes: ['Gift-ready', 'Free shipping'],
      rating: [5, 2],
      variants: [
        { id: 'std', label: 'Without box', sub: 'Ships free', price: 55, compare: 56 },
        { id: 'gift', label: 'Gift box', sub: 'Ready to give', price: 65 }
      ]
    }
  };
  const money = (n) => '$' + (Math.round(n * 100) / 100).toFixed(2);

  /* ---------- Toast ---------- */
  const toast = $('.toast');
  let toastT;
  function say(msg, icon = 'check') {
    if (!toast) return;
    toast.innerHTML = ic(icon) + '<span>' + msg + '</span>';
    toast.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  /* ---------- Cart ---------- */
  const KEY = 'pd_cart_v1';
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} };
  const linePrice = (l) => { const v = PRODUCTS[l.p].variants.find((x) => x.id === l.v); return v.price * (l.sub ? 1 - SUB_OFF : 1); };
  const subtotal = () => cart.reduce((s, l) => s + linePrice(l) * l.q, 0);
  const count = () => cart.reduce((s, l) => s + l.q, 0);
  // Ritual Members (subscribers) ship free on 2+ pouches
  const memberFree = () => cart.some((l) => l.sub && l.p === 'velvet-spice' && (l.v === '2' || l.q >= 2));

  function addToCart(p, v, q = 1, sub = false, open = true) {
    const ex = cart.find((l) => l.p === p && l.v === v && !!l.sub === !!sub);
    if (ex) ex.q += q; else cart.push({ p, v, q, sub: !!sub });
    save(); renderCart();
    const c = $('.cart-count');
    if (c) { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
    if (open) openCart(); else if (open !== null) say('Added to your ritual', 'bag');
  }

  const drawer = $('.drawer');
  function openCart() { if (!drawer) return; drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); document.body.classList.add('locked'); setTimeout(() => $('.d-close', drawer)?.focus(), 300); }
  function closeCart() { if (!drawer) return; drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); document.body.classList.remove('locked'); }

  function upsellsFor() {
    const has = (p, v) => cart.some((l) => l.p === p && (!v || l.v === v));
    const list = [];
    if (!has('glass') && !has('ritual-set')) list.push({ p: 'glass', v: 'std', why: 'Most added with Velvet Spice' });
    if (has('velvet-spice', '1') && !has('velvet-spice', '2')) list.push({ p: 'velvet-spice', v: '2', why: 'Upgrade to 2 pouches · save $6', swap: true });
    if (!has('velvet-spice')) list.push({ p: 'velvet-spice', v: '1', why: '10 cups · $3.20 a cup' });
    if (!has('ritual-set')) list.push({ p: 'ritual-set', v: 'gift', why: 'Gift-boxed for someone you love' });
    return list.slice(0, 3);
  }

  function renderCart() {
    const n = count();
    $$('.cart-count').forEach((c) => { c.textContent = n; c.classList.toggle('has', n > 0); });
    if (!drawer) return;
    const st = subtotal();
    const left = memberFree() ? 0 : Math.max(0, FREE_SHIP - st);
    $('.d-head sup', drawer).textContent = n ? n : '';
    const shipTxt = $('.ship p span', drawer);
    shipTxt.innerHTML = n === 0 ? `Free shipping on orders over <b>${money(FREE_SHIP)}</b>`
      : left > 0 ? `You're <b>${money(left)}</b> away from <b>free shipping</b>`
      : `<b>You've unlocked free shipping!</b> Your ritual ships on us.`;
    $('.ship .bar i', drawer).style.transform = `scaleX(${left === 0 && n ? 1 : Math.min(1, st / FREE_SHIP)})`;

    const body = $('.d-items', drawer);
    if (!cart.length) {
      body.innerHTML = `<div class="empty">${ic('cup')}<h4>Your cup is empty</h4><p>Start with Velvet Spice. One scoop, 90 seconds, hot or iced.</p><a class="btn sm" href="${BASE}product/index.html">Shop pink chai ${ic('arrow')}</a></div>`;
    } else {
      body.innerHTML = cart.map((l, i) => {
        const P = PRODUCTS[l.p]; const v = P.variants.find((x) => x.id === l.v);
        return `<div class="line-item">
          <img src="${A(P.img)}" alt="${P.short}" width="84" height="84" loading="lazy">
          <div><h4>${P.short}</h4><div class="v">${v.label}${l.sub ? ' · Monthly subscription (10% off)' : ''}</div>
            <div class="qty"><button data-dec="${i}" aria-label="Decrease quantity">${ic('minus')}</button><span>${l.q}</span><button data-inc="${i}" aria-label="Increase quantity">${ic('plus')}</button></div></div>
          <div class="right"><b>${money(linePrice(l) * l.q)}</b><button class="rm" data-rm="${i}">Remove</button></div>
        </div>`;
      }).join('');
    }
    const ups = upsellsFor();
    $('.upsell', drawer).style.display = ups.length ? '' : 'none';
    $('.up-track', drawer).innerHTML = ups.map((u) => {
      const P = PRODUCTS[u.p]; const v = P.variants.find((x) => x.id === u.v);
      return `<div class="up"><img src="${A(P.img)}" alt="" width="72" height="72" loading="lazy"><div><b>${P.short}${P.variants.length > 1 ? ' · ' + v.label : ''}</b><small class="why">${u.why}</small><small>${money(v.price)}${v.compare ? ' <s>' + money(v.compare) + '</s>' : ''}</small></div><button class="add" data-up="${u.p}|${u.v}|${u.swap ? 1 : 0}" aria-label="Add ${P.short}">${ic('plus')}</button></div>`;
    }).join('');
    $('.d-sub', drawer).textContent = money(st);
    $('.d-ship', drawer).textContent = n === 0 ? '—' : left > 0 ? money(SHIP_FEE) : 'Free';
    $('.d-total', drawer).textContent = money(n === 0 ? 0 : st + (left > 0 ? SHIP_FEE : 0));
    $('.d-foot .btn', drawer).toggleAttribute('disabled', n === 0);
  }

  if (drawer) {
    drawer.addEventListener('click', (e) => {
      const t = e.target.closest('button');
      if (e.target.classList.contains('scrim') || (t && t.classList.contains('d-close'))) return closeCart();
      if (!t) return;
      if (t.dataset.inc) { cart[+t.dataset.inc].q++; }
      else if (t.dataset.dec) { const l = cart[+t.dataset.dec]; l.q--; if (l.q < 1) cart.splice(+t.dataset.dec, 1); }
      else if (t.dataset.rm) { cart.splice(+t.dataset.rm, 1); }
      else if (t.dataset.up) {
        const [p, v, swap] = t.dataset.up.split('|');
        if (swap === '1') { const i = cart.findIndex((l) => l.p === p && l.v === '1'); if (i > -1) { const q = cart[i].q; const sub = cart[i].sub; cart.splice(i, 1); cart.push({ p, v, q, sub }); } }
        else cart.push({ p, v, q: 1, sub: false });
        say('Added to your ritual', 'bag');
      } else if (t.classList.contains('checkout')) {
        say('Demo checkout. This connects to Shopify checkout.', 'lock'); return;
      } else return;
      save(); renderCart();
    });
  }
  $$('[data-open-cart]').forEach((b) => b.addEventListener('click', openCart));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeCart(); closePop(); closeNav(); } });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-add]');
    if (!b) return;
    e.preventDefault();
    const [p, v] = b.dataset.add.split('|');
    addToCart(p, v || PRODUCTS[p].variants[0].id);
  });

  /* ---------- Product cards ---------- */
  function cardHTML(id) {
    const P = PRODUCTS[id]; const v0 = P.variants[0];
    const url = P.url ? BASE + P.url : null;
    const mediaTag = url ? `a href="${url}"` : 'div';
    const mediaEnd = url ? 'a' : 'div';
    return `<article class="card rv" data-card="${id}">
      <${mediaTag} class="media" aria-label="${P.name}">
        <span class="badge ${P.badgeClass || ''}">${P.badge}</span>
        <img class="main" src="${A(P.img)}" alt="${P.name}" width="600" height="600" loading="lazy">
        <img class="alt" src="${A(P.alt)}" alt="" width="600" height="600" loading="lazy">
        <span class="quick"><span class="btn light block sm" data-add="${id}|${v0.id}">Quick add · ${money(v0.price)}</span></span>
      </${mediaEnd}>
      <div class="body">
        <div class="rating">${stars(P.rating[0])}<span>${P.rating[0].toFixed(1)} (${P.rating[1]})</span></div>
        <div class="row"><h3>${url ? `<a href="${url}">${P.name}</a>` : P.name}</h3></div>
        <p class="meta">${P.meta}</p>
        <div class="notes">${P.notes.map((n) => `<span class="chip">${n}</span>`).join('')}</div>
        ${P.variants.length > 1 ? `<div class="opts" role="radiogroup" aria-label="Choose option">${P.variants.map((v, i) => `<button class="opt ${i ? '' : 'on'}" role="radio" aria-checked="${!i}" data-v="${v.id}">${v.label}<small>${v.sub}</small></button>`).join('')}</div>` : `<div class="opts"><span class="opt on" style="pointer-events:none">${v0.label}<small>${v0.sub}</small></span></div>`}
        <div class="cta"><button class="btn sm" data-add="${id}|${v0.id}">Add to cart · <span class="cp">${money(v0.price)}</span></button></div>
      </div>
    </article>`;
  }
  $$('[data-cards]').forEach((g) => {
    g.innerHTML = g.dataset.cards.split(',').map(cardHTML).join('');
  });
  document.addEventListener('click', (e) => {
    const o = e.target.closest('.card .opt[data-v]');
    if (!o) return;
    const card = o.closest('.card'); const id = card.dataset.card; const v = PRODUCTS[id].variants.find((x) => x.id === o.dataset.v);
    $$('.opt', card).forEach((x) => { x.classList.toggle('on', x === o); x.setAttribute('aria-checked', x === o); });
    $$('[data-add]', card).forEach((b) => { b.dataset.add = id + '|' + v.id; });
    $('.cp', card).textContent = money(v.price);
    $('.quick .btn', card).textContent = 'Quick add · ' + money(v.price);
  });

  /* ---------- Announcement ---------- */
  const ann = $$('.announce span');
  if (ann.length > 1) {
    let ai = 0; ann[0].classList.add('on');
    setInterval(() => {
      ann[ai].classList.remove('on'); ann[ai].classList.add('out');
      const prev = ai; setTimeout(() => ann[prev].classList.remove('out'), 700);
      ai = (ai + 1) % ann.length; ann[ai].classList.add('on');
    }, 4000);
  }

  /* ---------- Header ---------- */
  const header = $('.header');
  const onScroll = () => header && header.classList.toggle('scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const mnav = $('.mnav');
  function closeNav() { if (mnav) { mnav.classList.remove('open'); document.body.classList.remove('locked'); } }
  $('.burger')?.addEventListener('click', () => { mnav.classList.add('open'); document.body.classList.add('locked'); });
  mnav?.addEventListener('click', (e) => { if (e.target.classList.contains('scrim') || e.target.closest('[data-close-nav], a')) closeNav(); });

  /* ---------- Accordions ---------- */
  $$('.acc > button').forEach((b) => {
    b.setAttribute('aria-expanded', b.parentElement.classList.contains('open'));
    b.addEventListener('click', () => {
      const acc = b.parentElement; const open = !acc.classList.contains('open');
      const group = acc.parentElement;
      if (group.dataset.single !== undefined) $$('.acc', group).forEach((a) => { a.classList.remove('open'); $('button', a).setAttribute('aria-expanded', 'false'); });
      acc.classList.toggle('open', open); b.setAttribute('aria-expanded', open);
    });
  });

  /* ---------- Forms ---------- */
  $$('form[data-sub]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = $('input[type=email]', f);
    if (!inp.value || !inp.checkValidity()) { inp.focus(); say('Please enter a valid email', 'mail'); return; }
    f.classList.add('done');
    try { localStorage.setItem('pd_sub', '1'); } catch (er) {}
    say('Welcome to the ritual. Code FIRSTSIP is yours.', 'heart');
  }));
  $$('[data-copy]').forEach((b) => b.addEventListener('click', () => {
    navigator.clipboard?.writeText(b.dataset.copy).catch(() => {});
    say('Code ' + b.dataset.copy + ' copied', 'copy');
  }));

  /* ---------- First-visit popup ---------- */
  const pop = $('.pop');
  function closePop() { if (!pop || !pop.classList.contains('open')) return; pop.classList.remove('open'); document.body.classList.remove('locked'); try { localStorage.setItem('pd_pop', String(Date.now())); } catch (e) {} }
  function openPop() { if (!pop || pop.classList.contains('open') || drawer?.classList.contains('open')) return; pop.classList.add('open'); document.body.classList.add('locked'); setTimeout(() => $('input', pop)?.focus({ preventScroll: true }), 400); }
  if (pop) {
    let seen = null; try { seen = localStorage.getItem('pd_pop') || localStorage.getItem('pd_sub'); } catch (e) {}
    const force = /[?&]popup/.test(location.search);
    if (!seen || force) {
      let fired = false;
      const fire = () => { if (fired) return; fired = true; openPop(); };
      setTimeout(fire, force ? 600 : 12000);
      document.addEventListener('mouseout', (e) => { if (!e.relatedTarget && e.clientY < 10 && scrollY > 400) fire(); });
      let maxS = 0; addEventListener('scroll', () => { maxS = Math.max(maxS, scrollY); if (maxS > document.body.scrollHeight * 0.45) fire(); }, { passive: true });
    }
    pop.addEventListener('click', (e) => { if (e.target.classList.contains('scrim') || e.target.closest('.close, .nothanks')) closePop(); });
  }

  /* ---------- Reveal on scroll ---------- */
  function reveal() {
    const els = $$('.rv');
    if (reduced) { els.forEach((el) => { el.style.opacity = 1; el.style.transform = 'none'; }); return; }
    if (hasGsap && window.ScrollTrigger) {
      ScrollTrigger.batch(els, { start: 'top 88%', once: true, onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.09 }) });
    } else {
      const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.style.transition = 'opacity 1s, transform 1s cubic-bezier(.22,1,.36,1)'; x.target.style.opacity = 1; x.target.style.transform = 'none'; io.unobserve(x.target); } }), { rootMargin: '0px 0px -10% 0px' });
      els.forEach((el) => io.observe(el));
    }
  }

  /* ---------- Reviews carousel ---------- */
  $$('[data-carousel]').forEach((wrap) => {
    const track = $('.rev-track', wrap);
    $('[data-prev]', wrap)?.addEventListener('click', () => track.scrollBy({ left: -track.clientWidth * 0.8, behavior: 'smooth' }));
    $('[data-next]', wrap)?.addEventListener('click', () => track.scrollBy({ left: track.clientWidth * 0.8, behavior: 'smooth' }));
    let down = false, sx = 0, sl = 0;
    track.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; sx = e.clientX; sl = track.scrollLeft; track.style.scrollSnapType = 'none'; });
    addEventListener('pointerup', () => { if (down) { down = false; track.style.scrollSnapType = ''; } });
    track.addEventListener('pointermove', (e) => { if (down) track.scrollLeft = sl - (e.clientX - sx); });
  });

  /* ---------- Ritual hot / iced toggle ---------- */
  $$('[data-mode-toggle]').forEach((tg) => {
    const scope = tg.closest('section');
    $$('button', tg).forEach((b) => b.addEventListener('click', () => {
      $$('button', tg).forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
      $$('[data-mode]', scope).forEach((el) => { el.hidden = el.dataset.mode !== b.dataset.set; if (el.tagName === 'VIDEO') { el.hidden ? el.pause() : el.play().catch(() => {}); } });
    }));
  });

  /* ---------- Ritual v3: six animated loops, auto-advancing steps ---------- */
  $$('[data-ritual]').forEach((sec) => {
    const vids = {}; $$('video[data-v]', sec).forEach((v) => { vids[v.dataset.v] = v; });
    const steps = $$('.rt-step', sec); const mBtns = $$('.rt-toggle button', sec);
    const chipN = $('.rt-chip-n', sec); const chipM = $('.rt-chip-m', sec); const playBtn = $('.rt-play', sec);
    let mode = 'iced'; let step = 1; let inView = false; let paused = reduced; let raf = 0;
    const load = (v) => { if (v && !v.src) { v.src = v.dataset.src; v.preload = 'auto'; } };
    const cur = () => vids[`${mode}-${step}`];
    const tick = () => {
      const v = cur(); const bar = $('.rt-bar i', steps[step - 1]);
      if (v && v.duration) bar.style.transform = `scaleX(${Math.min(1, v.currentTime / v.duration)})`;
      raf = requestAnimationFrame(tick);
    };
    const run = () => {
      const v = cur(); load(v);
      if (inView && !paused) { v.play().catch(() => {}); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); }
      else { v.pause(); cancelAnimationFrame(raf); }
      // warm up the next clip so the hand-off is instant
      load(vids[`${mode}-${(step % 3) + 1}`]);
    };
    const show = (m, s) => {
      Object.values(vids).forEach((v) => { if (v !== vids[`${m}-${s}`]) { v.classList.remove('on'); v.pause(); } });
      mode = m; step = s;
      const v = cur(); load(v); v.currentTime = 0; v.classList.add('on');
      sec.dataset.m = m;
      steps.forEach((b, i) => { const on = i === s - 1; b.classList.toggle('on', on); on ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); $('.rt-bar i', b).style.transform = 'scaleX(0)'; });
      mBtns.forEach((b) => { const on = b.dataset.m === m; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      $$('[data-mode]', sec).forEach((el) => { el.hidden = el.dataset.mode !== m; });
      chipN.textContent = `Step ${s} of 3`; chipM.textContent = m === 'hot' ? 'Hot' : 'Iced';
      run();
    };
    Object.values(vids).forEach((v) => v.addEventListener('ended', () => { if (v === cur()) show(mode, (step % 3) + 1); }));
    const frame = $('.rt-frame', sec);
    const reveal = () => { const r = frame.getBoundingClientRect(); if (r.top < 70 || r.bottom > innerHeight) frame.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' }); };
    steps.forEach((b) => b.addEventListener('click', () => { show(mode, +b.dataset.s); if (innerWidth <= 960) reveal(); }));
    mBtns.forEach((b) => b.addEventListener('click', () => { if (b.dataset.m !== mode) show(b.dataset.m, 1); }));
    playBtn.addEventListener('click', () => {
      paused = !paused; playBtn.classList.toggle('paused', paused);
      playBtn.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation'); run();
    });
    playBtn.classList.toggle('paused', paused); playBtn.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation');
    new IntersectionObserver(([e]) => { inView = e.isIntersecting; run(); }, { threshold: 0.35 }).observe(frame);
    show('iced', 1);
  });

  /* ---------- Flavor notes ---------- */
  $$('[data-notes]').forEach((box) => {
    const notes = $$('.note', box); const pins = $$('.pin', box.closest('section'));
    const set = (i) => { notes.forEach((n, j) => n.classList.toggle('on', i === j)); pins.forEach((p, j) => p.classList.toggle('on', i === j)); };
    notes.forEach((n, i) => { n.addEventListener('mouseenter', () => set(i)); n.addEventListener('click', () => set(i)); n.addEventListener('focus', () => set(i)); });
    set(0);
  });

  /* ---------- Hero: real pouch in 3D + spoon scoop & stir ---------- */
  function hero() {
    const stage = $('.stage'); if (!stage) return;
    const scene = $('.scene', stage);
    const pouchEl = $('.pouch3d', stage);
    const tilt = $('.p3-tilt', stage);
    const rot = $('.p3-rot', stage);
    const hint = $('.tap-hint', stage);
    const tnum = $('.t-num', stage); const tring = $('.t-ring', stage);
    const ready = $('.ready-chip', stage);
    const ice = $('#ice', stage); const steam = $('#steam', stage);
    const milk = $('#milk', stage);
    const spoonWrap = $('#spoonWrap', stage); const spoon = $('#spoon', stage); const heap = $('#heap', stage);
    const backSlot = $('#backSlot', stage); const frontSvg = $('.layer-front', stage); const partsG = $('#particles', stage);
    const btns = $$('.stage-ctrl button', stage);
    let busy = false; let mode = 'iced'; let poured = false;

    // Give the pouch real thickness: stacked, darkened copies behind the front face
    const front = $('.p3-front', rot);
    for (let i = 1; i <= 7; i++) {
      const l = document.createElement('img');
      l.src = front.src; l.alt = ''; l.className = 'p3-layer'; l.setAttribute('aria-hidden', 'true');
      l.style.transform = `translateZ(${-i * 1.6}px)`;
      rot.insertBefore(l, front);
    }

    // Spoon position (bowl centre) — set explicitly, no transform-origin guesswork
    const REST = { x: 286, y: 236, r: -18 };
    const sp = { ...REST };
    const applyS = () => spoon.setAttribute('transform', `translate(${sp.x} ${sp.y}) rotate(${sp.r})`);
    const toBack = () => { if (spoonWrap.parentNode !== backSlot) backSlot.appendChild(spoonWrap); };
    const toFront = () => { if (spoonWrap.parentNode !== frontSvg) frontSvg.insertBefore(spoonWrap, $('#spark', frontSvg)); };
    applyS();

    // Mouse tilt for the whole scene + extra turn on the pouch
    if (!reduced && matchMedia('(pointer:fine)').matches) {
      stage.addEventListener('pointermove', (e) => {
        const r = stage.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5; const y = (e.clientY - r.top) / r.height - 0.5;
        scene.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 6}deg)`;
        tilt.style.transform = `rotateY(${x * 26}deg) rotateX(${-y * 12}deg)`;
        $$('.deco', stage).forEach((d) => { const k = +d.dataset.depth || 1; d.style.translate = `${x * 30 * k}px ${y * 30 * k}px`; });
      });
      stage.addEventListener('pointerleave', () => { scene.style.transform = ''; tilt.style.transform = ''; $$('.deco', stage).forEach((d) => { d.style.translate = ''; }); });
    }

    const setMode = (m) => {
      mode = m;
      btns.forEach((b) => { const on = b.dataset.mode === m; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      milk.setAttribute('fill', m === 'hot' ? 'url(#milkHot)' : 'url(#milkGrad)');
      if (hasGsap) {
        gsap.to(ice, { opacity: m === 'iced' ? 1 : 0, duration: 0.4 });
        gsap.to(steam, { opacity: m === 'hot' ? 1 : 0, duration: 0.6 });
      } else { ice.style.opacity = m === 'iced' ? 1 : 0; steam.style.opacity = m === 'hot' ? 1 : 0; }
    };

    function reset() {
      if (!hasGsap) return;
      gsap.set('#pinkLayer', { opacity: 0 });
      gsap.set('#swirl ellipse', { opacity: 0, scale: 0.2, rotation: 0, transformOrigin: '50% 50%' });
      gsap.set('#swirl', { y: 0 });
      gsap.set(['#milk', '#pinkLayer', '#subRect'], { attr: { y: 376 } });
      gsap.set('#surface', { y: 0 });
      gsap.set('#foam', { opacity: 0 });
      gsap.set('#petals path', { opacity: 0, y: -60 });
      gsap.set('#spark path', { opacity: 0, scale: 0, transformOrigin: '50% 50%' });
      gsap.set(heap, { opacity: 0 });
      gsap.set(ready, { opacity: 0, y: 12, scale: 0.9 });
      tnum.textContent = '0s'; tring.style.strokeDashoffset = 113;
      poured = false;
    }

    function pour() {
      if (busy) return;
      hint?.classList.add('hide');
      if (!hasGsap || reduced) {
        $('#pinkLayer', stage).style.opacity = 1; $('#foam', stage).style.opacity = mode === 'iced' ? 1 : 0.6;
        ready.style.opacity = 1; ready.style.transform = 'none'; tnum.textContent = '90s'; tring.style.strokeDashoffset = 0;
        poured = true; return;
      }
      busy = true; pouchEl.classList.add('busy');
      reset(); partsG.innerHTML = '';
      const NS = 'http://www.w3.org/2000/svg';
      const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, onComplete: () => { busy = false; poured = true; pouchEl.classList.remove('busy'); } });
      const timer = { v: 0 };
      const S = (vars, at) => tl.to(sp, { ...vars, onUpdate: applyS }, at);
      tl.to(timer, { v: 90, duration: 6.4, ease: 'none', onUpdate: () => { tnum.textContent = Math.round(timer.v) + 's'; tring.style.strokeDashoffset = 113 - (timer.v / 90) * 113; } }, 0);

      // 1 · spoon travels over the pouch opening, slips behind the front face and dips in
      S({ x: 168, y: 214, r: 8, duration: 0.75 }, 0);
      tl.call(toBack, null, 0.76);
      tl.to(tilt, { rotationX: 10, duration: 0.4, ease: 'power2.out' }, 0.6);
      S({ y: 318, duration: 0.45, ease: 'power2.in' }, 0.78);
      S({ r: -10, duration: 0.18, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 1.25);
      tl.set(heap, { opacity: 1 }, 1.45);
      // 2 · lift out with a heaped scoop
      S({ y: 196, r: 4, duration: 0.55, ease: 'power3.out' }, 1.95);
      tl.call(toFront, null, 2.32);
      tl.to(tilt, { rotationX: 0, duration: 0.5 }, 2.2);
      // 3 · carry it over the glass
      S({ x: 382, y: 262, r: 0, duration: 0.8, ease: 'power2.inOut' }, 2.5);
      // 4 · tip the powder in
      S({ r: 78, x: 386, duration: 0.4, ease: 'power2.in' }, 3.3);
      tl.to(heap, { opacity: 0, duration: 0.35 }, 3.5);
      for (let i = 0; i < 40; i++) {
        const c = document.createElementNS(NS, 'circle');
        c.setAttribute('cx', 392 + (Math.random() * 18 - 9)); c.setAttribute('cy', 270); c.setAttribute('r', (Math.random() * 2.2 + 1).toFixed(1));
        c.setAttribute('fill', Math.random() > 0.3 ? '#d9708f' : '#f2b0c0'); c.style.opacity = 0; partsG.appendChild(c);
        tl.fromTo(c, { opacity: 0, x: 0, y: 0 }, { opacity: 1, x: Math.random() * 30 - 15, y: 100 + Math.random() * 14, duration: 0.45 + Math.random() * 0.2, ease: 'power2.in' }, 3.45 + i * 0.012)
          .to(c, { opacity: 0, duration: 0.08 }, '>-0.04');
      }
      tl.to('#swirl ellipse', { opacity: 0.85, scale: 1, duration: 0.9, stagger: 0.1, ease: 'power2.out' }, 3.75);
      // 5 · spoon goes into the drink and stirs (the part under the surface is masked)
      S({ r: -24, x: 392, y: 300, duration: 0.35, ease: 'power2.out' }, 3.9);
      S({ y: 430, duration: 0.45, ease: 'power2.in' }, 4.25);
      S({ x: 374, duration: 0.2, yoyo: true, repeat: 7, ease: 'sine.inOut' }, 4.7);
      tl.to('#swirl ellipse', { rotation: (i) => (i % 2 ? 160 : -160), duration: 1.7, ease: 'sine.inOut' }, 4.6)
        .to('#swirl', { y: 50, duration: 1.7, ease: 'sine.inOut' }, 4.6)
        .to(['#milk', '#pinkLayer', '#subRect'], { attr: { y: 358 }, duration: 1.4, ease: 'power1.out' }, 3.8)
        .to('#surface', { y: -18, duration: 1.4, ease: 'power1.out' }, 3.8)
        .to('#pinkLayer', { opacity: 1, duration: 1.5, ease: 'power1.inOut' }, 4.6)
        .to('#swirl ellipse', { opacity: 0, duration: 0.8 }, 5.6);
      // 6 · spoon back to rest, finishing touches
      S({ y: 300, duration: 0.4, ease: 'power2.out' }, 6.3);
      S({ x: REST.x, y: REST.y, r: REST.r, duration: 0.8, ease: 'expo.out' }, 6.65);
      tl.to('#foam', { opacity: mode === 'iced' ? 1 : 0.7, duration: 0.8 }, 6.2)
        .to('#petals path', { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: 'bounce.out' }, 6.4)
        .to('#spark path', { opacity: 1, scale: 1, duration: 0.5, stagger: 0.1, ease: 'back.out(3)' }, 6.7)
        .to('#spark path', { opacity: 0, scale: 0.4, duration: 0.6, stagger: 0.1 }, 7.8)
        .to(ready, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(2)' }, 6.8);
    }

    reset(); setMode('iced');
    pouchEl.addEventListener('click', pour);
    pouchEl.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pour(); } });
    btns.forEach((b) => b.addEventListener('click', () => { if (busy) return; setMode(b.dataset.mode); pour(); }));
    $$('[data-pour]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); stage.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(pour, 500); }));

    // Intro
    if (hasGsap && !reduced) {
      gsap.from('.hero h1 .line > span', { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.12, delay: 0.1 });
      gsap.from('.hero-copy > *:not(h1)', { opacity: 0, y: 24, duration: 1, ease: 'expo.out', stagger: 0.08, delay: 0.35 });
      gsap.from(pouchEl, { y: 70, opacity: 0, duration: 1.4, ease: 'expo.out', delay: 0.4 });
      gsap.from('#glassG', { y: 60, opacity: 0, duration: 1.4, ease: 'expo.out', delay: 0.55 });
      gsap.from(sp, { y: REST.y - 80, r: -60, duration: 1.4, ease: 'expo.out', delay: 0.8, onUpdate: applyS });
      gsap.from(spoonWrap, { opacity: 0, duration: 0.8, delay: 0.8 });
      gsap.from('.timer-chip, .stage-ctrl', { opacity: 0, y: 16, duration: 0.9, ease: 'expo.out', stagger: 0.12, delay: 1.1 });
      gsap.to('.deco', { y: '+=14', duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.4 });
    }
  }

  /* ---------- PDP ---------- */
  function pdp() {
    const root = $('[data-pdp]'); if (!root) return;
    const P = PRODUCTS['velvet-spice'];
    // Gallery
    const slides = $('.slides', root); const figs = $$('figure', slides); const thumbs = $$('.thumbs button', root); const dots = $$('.dots i', root); const cnt = $('.count', root);
    let cur = 0;
    const go = (i) => { cur = (i + figs.length) % figs.length; slides.scrollTo({ left: slides.clientWidth * cur, behavior: reduced ? 'auto' : 'smooth' }); };
    const mark = (i) => { cur = i; thumbs.forEach((t, j) => t.classList.toggle('on', j === i)); dots.forEach((d, j) => d.classList.toggle('on', j === i)); if (cnt) cnt.textContent = `${i + 1} / ${figs.length}`; thumbs[i]?.scrollIntoView({ block: 'nearest', inline: 'nearest' }); };
    slides.addEventListener('scroll', () => { const i = Math.round(slides.scrollLeft / slides.clientWidth); if (i !== cur) mark(i); }, { passive: true });
    thumbs.forEach((t, i) => t.addEventListener('click', () => go(i)));
    $('[data-gprev]', root)?.addEventListener('click', () => go(cur - 1));
    $('[data-gnext]', root)?.addEventListener('click', () => go(cur + 1));
    if (matchMedia('(pointer:fine)').matches) {
      figs.forEach((f) => {
        const img = $('img', f);
        f.addEventListener('click', () => f.classList.toggle('zoom'));
        f.addEventListener('mousemove', (e) => { if (!f.classList.contains('zoom')) return; const r = f.getBoundingClientRect(); img.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`; });
        f.addEventListener('mouseleave', () => f.classList.remove('zoom'));
      });
    }
    mark(0);

    // Options
    let pack = '1', sub = false, qty = 1;
    const priceNow = $('.now', root), priceWas = $('.was', root), saveTag = $('.save', root), perCup = $('.per-cup b', root);
    const atcPrice = $$('[data-atc-price]');
    function update() {
      const v = P.variants.find((x) => x.id === pack);
      const unit = v.price * (sub ? 1 - SUB_OFF : 1);
      const compare = sub ? (v.compare || v.price) : v.compare;
      priceNow.textContent = money(unit);
      priceWas.textContent = compare ? money(compare) : '';
      saveTag.hidden = !compare; if (compare) saveTag.textContent = 'Save ' + money(compare - unit);
      perCup.textContent = money(unit / (pack === '2' ? 20 : 10));
      $$('.po', root).forEach((po) => {
        const s = po.dataset.po === 'sub';
        $('.pp', po).innerHTML = s ? `${money(v.price * (1 - SUB_OFF))}<s>${money(v.price)}</s>` : money(v.price);
      });
      atcPrice.forEach((el) => { el.textContent = money(unit * qty); });
      const sel = $('.sticky-atc select'); if (sel) sel.value = pack;
      const bundleOn = $('#bundle', root)?.checked;
      const total = unit * qty + (bundleOn ? 24 : 0);
      const hint = $('.ship-hint', root);
      if (hint) {
        const left = (sub && (pack === '2' || qty >= 2)) || memberFree() ? 0 : FREE_SHIP - total - subtotal();
        $('span', hint).innerHTML = left > 0 ? `Add <b>${money(left)}</b> more for <b>free shipping</b>. The Velvet Sip glass gets you there.` : `${ic('truck')} <b>This order ships free.</b> Packed within 1–2 business days.`;
        $('.bar i', hint).style.transform = `scaleX(${left <= 0 ? 1 : Math.min(1, (total + subtotal()) / FREE_SHIP)})`;
      }
    }
    $$('.pack', root).forEach((b) => b.addEventListener('click', () => { pack = b.dataset.pack; $$('.pack', root).forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }); update(); }));
    $$('.po', root).forEach((b) => b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.click(); } }));
    $$('.po', root).forEach((b) => b.addEventListener('click', () => { sub = b.dataset.po === 'sub'; $$('.po', root).forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); }); update(); }));
    $('[data-qminus]', root).addEventListener('click', () => { qty = Math.max(1, qty - 1); $('[data-qval]', root).textContent = qty; update(); });
    $('[data-qplus]', root).addEventListener('click', () => { qty = Math.min(20, qty + 1); $('[data-qval]', root).textContent = qty; update(); });
    $('#bundle', root)?.addEventListener('change', update);
    $('.sticky-atc select')?.addEventListener('change', (e) => { const b = $(`.pack[data-pack="${e.target.value}"]`, root); b?.click(); });
    $$('[data-atc]').forEach((b) => b.addEventListener('click', () => {
      addToCart('velvet-spice', pack, qty, sub, null);
      if ($('#bundle', root)?.checked) addToCart('glass', 'std', 1, false, null);
      openCart();
    }));
    update();

    // Sticky ATC
    const sticky = $('.sticky-atc'); const mainBtn = $('.buy-row', root);
    if (sticky && mainBtn) {
      new IntersectionObserver(([en]) => { sticky.classList.toggle('show', !en.isIntersecting && en.boundingClientRect.top < 0); }, { threshold: 0 }).observe(mainBtn);
    }

    // Reviews "show more"
    const more = $('[data-more-reviews]');
    if (more) more.addEventListener('click', () => { $$('.rv-item[hidden]').forEach((r) => { r.hidden = false; }); more.remove(); });
  }

  hero(); pdp(); renderCart(); reveal();
  // year
  $$('[data-year]').forEach((y) => { y.textContent = new Date().getFullYear(); });
})();
