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
    if (!has('glass') && !has('ritual-set')) list.push({ p: 'glass', v: 'std', why: 'For the iced pour' });
    if (has('velvet-spice', '1') && !has('velvet-spice', '2')) list.push({ p: 'velvet-spice', v: '2', why: 'Make it 20 cups · save $6', swap: true });
    if (!has('velvet-spice')) list.push({ p: 'velvet-spice', v: '1', why: '10 cups · $3.20 a cup' });
    if (!has('ritual-set')) list.push({ p: 'ritual-set', v: 'gift', why: 'Gift-boxed, ships free' });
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
    shipTxt.innerHTML = n === 0 ? `Free shipping over <b>${money(FREE_SHIP)}</b>`
      : left > 0 ? `<b>${money(left)}</b> away from free shipping`
      : `<b>Free shipping unlocked.</b>`;
    $('.ship .bar i', drawer).style.transform = `scaleX(${left === 0 && n ? 1 : Math.min(1, st / FREE_SHIP)})`;

    const body = $('.d-items', drawer);
    if (!cart.length) {
      body.innerHTML = `<div class="empty"><span class="mk mk-icon1"></span><h4>Your cup is empty.</h4><p>One scoop. Ninety seconds. Hot or iced.</p><a class="btn sm" href="${BASE}product/index.html">Shop pink chai ${ic('arrow')}</a></div>`;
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
        say('Concept checkout. This connects to Shopify.', 'lock'); return;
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
    say('Welcome to the ritual.', 'heart');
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

  /* ---------- Hero: photo + video scenes ---------- */
  function hero() {
    const media = $('.hero-media'); if (!media) return;
    const scenes = $$('.scene', media); const dots = $$('.hero-dots i');
    let i = 0; let t;
    const play = (n) => {
      scenes.forEach((s, j) => s.classList.toggle('on', j === n));
      dots.forEach((d, j) => { d.classList.remove('on'); if (j === n) { void d.offsetWidth; d.style.setProperty('--d', (+scenes[n].dataset.dur / 1000) + 's'); d.classList.add('on'); } });
      const v = $('video', scenes[n]); if (v) { v.currentTime = 0; v.play().catch(() => {}); }
      clearTimeout(t);
      if (!reduced) t = setTimeout(() => { i = (i + 1) % scenes.length; play(i); }, +scenes[n].dataset.dur);
    };
    play(0);
    if (hasGsap && !reduced) {
      gsap.from('.hero .line > span', { yPercent: 105, duration: 1.3, ease: 'expo.out', stagger: 0.1, delay: 0.1 });
      gsap.from('.hero .eyebrow, .hero .sub, .hero-cta, .hero-foot', { opacity: 0, y: 20, duration: 1.1, ease: 'expo.out', stagger: 0.08, delay: 0.35 });
      gsap.from('.hero-media', { clipPath: 'inset(0 0 0 100%)', duration: 1.4, ease: 'expo.inOut' });
      gsap.from('.hero-badge', { scale: 0, duration: 1.2, ease: 'back.out(1.6)', delay: 0.9 });
    }
  }

  /* ---------- Feature card: pack choice ---------- */
  $$('[data-feature]').forEach((f) => {
    const add = $('[data-add]', f); const fp = $('.fp', f);
    $$('.f-packs button', f).forEach((b) => b.addEventListener('click', () => {
      $$('.f-packs button', f).forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); });
      const v = PRODUCTS['velvet-spice'].variants.find((x) => x.id === b.dataset.v);
      add.dataset.add = 'velvet-spice|' + v.id; fp.textContent = money(v.price);
    }));
  });

  /* ---------- Ritual: iced / hot ---------- */
  $$('[data-ritual]').forEach((sec) => {
    const btns = $$('.r-toggle button', sec);
    btns.forEach((b) => b.addEventListener('click', () => {
      const m = b.dataset.m; sec.dataset.m = m;
      btns.forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
      $$('[data-mode]', sec).forEach((el) => { el.hidden = el.dataset.mode !== m; });
    }));
  });

  /* ---------- UGC strip: drag to scroll ---------- */
  $$('[data-ugc]').forEach((tr) => {
    let down = false, sx = 0, sl = 0, moved = false;
    tr.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = tr.scrollLeft; tr.style.scrollSnapType = 'none'; });
    addEventListener('pointerup', () => { if (down) { down = false; tr.style.scrollSnapType = ''; } });
    tr.addEventListener('pointermove', (e) => { if (!down) return; if (Math.abs(e.clientX - sx) > 4) moved = true; tr.scrollLeft = sl - (e.clientX - sx); });
  });

  /* ---------- Section parallax ---------- */
  function parallax() {
    if (!hasGsap || !window.ScrollTrigger || reduced) return;
    $$('.intro-float, .reset-emblem').forEach((el) => gsap.fromTo(el, { y: 60 }, { y: -40, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }));
    $$('.arch img').forEach((el) => gsap.fromTo(el, { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1.12, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
  }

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

  hero(); pdp(); renderCart(); reveal(); parallax();
  // year
  $$('[data-year]').forEach((y) => { y.textContent = new Date().getFullYear(); });
})();
