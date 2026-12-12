/* STARCROSSED — crystal shop homepage concept */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2).replace(/\.00$/, '');
  const money2 = n => '$' + n.toFixed(2);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------------- DATA ---------------- */
  const P = {
    'amethyst':     { short: 'Amethyst', name: 'Amethyst Geode',        sub: 'Calm · Intuition',          price: 48, img: 'assets/amethyst.webp',     g: '#9b5cff', tags: ['calm', 'clarity'],          rating: 4.9, reviews: 412, badge: 'Bestseller', signs: 'Pisces · Aquarius · Virgo' },
    'rose-quartz':  { short: 'Rose Quartz', name: 'Rose Quartz Sphere',    sub: 'Love · Self-worth',         price: 42, img: 'assets/rose-quartz.webp',  g: '#ff8fc0', tags: ['love', 'calm'],             rating: 4.9, reviews: 538, badge: 'Most gifted', signs: 'Taurus · Libra · Cancer' },
    'citrine':      { short: 'Citrine', name: 'Citrine Point',         sub: 'Abundance · Confidence',    price: 34, img: 'assets/citrine.webp',      g: '#ffb13b', tags: ['abundance'],                rating: 4.8, reviews: 296, badge: 'Bestseller', signs: 'Leo · Gemini · Aries' },
    'labradorite':  { short: 'Labradorite', name: 'Labradorite Flash Stone', sub: 'Magic · Transformation',  price: 36, img: 'assets/labradorite.webp',  g: '#3fb5ff', tags: ['clarity', 'protection'],    rating: 4.9, reviews: 241, badge: 'New',        signs: 'Sagittarius · Scorpio · Leo' },
    'tourmaline':   { short: 'Black Tourmaline', name: 'Black Tourmaline',      sub: 'Protection · Grounding',    price: 28, img: 'assets/tourmaline.webp',   g: '#8b93c9', tags: ['protection'],               rating: 4.8, reviews: 377, signs: 'Capricorn · Scorpio · Virgo' },
    'clear-quartz': { short: 'Clear Quartz', name: 'Clear Quartz Cluster',  sub: 'Clarity · Amplify',         price: 38, img: 'assets/clear-quartz.webp', g: '#cfe3ff', tags: ['clarity'],                  rating: 4.9, reviews: 322, signs: 'Aries · Leo · every sign' },
    'obsidian':     { short: 'Obsidian', name: 'Obsidian Shard',        sub: 'Shadow work · Protection',  price: 32, img: 'assets/obsidian.webp',     g: '#8a7dff', tags: ['protection'],               rating: 4.8, reviews: 188, badge: 'Small batch', signs: 'Scorpio · Sagittarius · Capricorn' },
    'malachite':    { short: 'Malachite', name: 'Malachite Cluster',     sub: 'Growth · Abundance',        price: 54, img: 'assets/malachite.webp',    g: '#2fd39a', tags: ['abundance'],                rating: 4.9, reviews: 154, signs: 'Taurus · Capricorn · Scorpio' },
    'moonstone':    { short: 'Moonstone', name: 'Moonstone Sphere',      sub: 'Full Moon Edition',         price: 58, img: 'assets/moonstone.webp',    g: '#b9c6ff', tags: ['love', 'calm'],             rating: 5.0, reviews: 97,  badge: 'Full moon', signs: 'Cancer · Libra · Pisces' }
  };
  // Accessories for the cart upsell rail
  const ACC = {
    'pouch':  { name: 'Velvet Ritual Pouch',  sub: 'Carry it with you',  price: 12, g: '#e46fd3', svg: '<svg viewBox="0 0 48 48"><path d="M14 16h20l3 22a4 4 0 0 1-4 4H15a4 4 0 0 1-4-4z"/><path d="M14 16c2 3 5 4 10 4s8-1 10-4"/><path d="M20 10c1 3 2 5 4 6m4-6c-1 3-2 5-4 6"/></svg>' },
    'sage':   { name: 'Sage & Palo Santo Kit', sub: 'Cleanse your stones', price: 18, g: '#8a8cf2', svg: '<svg viewBox="0 0 48 48"><path d="M24 42V20"/><path d="M24 30c-6 0-10-4-10-10 6 0 10 4 10 10zm0-6c6 0 10-4 10-10-6 0-10 4-10 10z"/><path d="M18 42h12"/><path d="M24 14c0-3 2-5 2-8"/></svg>' },
    'card':   { name: 'Big 3 Ritual Card Set', sub: 'Written for your chart', price: 8, g: '#e8c37a', svg: '<svg viewBox="0 0 48 48"><rect x="12" y="8" width="24" height="32" rx="3"/><path d="M24 16l2 5 5 .5-4 3.5 1.2 5L24 27l-4.2 3 1.2-5-4-3.5 5-.5z"/></svg>' }
  };
  const ALL = { ...P, ...ACC };

  const SIGNS = [
    { n: 'Aries',       g: '♈', d: 'Mar 21 – Apr 19', el: 'Fire',  r: 'Mars',    s: [3, 21], c: ['citrine', 'clear-quartz', 'obsidian'],      t: 'You start the fire. Your stones keep it steady: courage that doesn\'t burn out, and focus for everything you begin.' },
    { n: 'Taurus',      g: '♉', d: 'Apr 20 – May 20', el: 'Earth', r: 'Venus',   s: [4, 20], c: ['rose-quartz', 'malachite', 'citrine'],      t: 'Venus-ruled and sensual. You want beauty you can hold, plus stones that call in love and steady, lasting abundance.' },
    { n: 'Gemini',      g: '♊', d: 'May 21 – Jun 20', el: 'Air',   r: 'Mercury', s: [5, 21], c: ['citrine', 'clear-quartz', 'labradorite'],   t: 'A brilliant, busy mind. These stones bring your many ideas into focus and turn your curiosity into momentum.' },
    { n: 'Cancer',      g: '♋', d: 'Jun 21 – Jul 22', el: 'Water', r: 'the Moon', s: [6, 21], c: ['moonstone', 'rose-quartz', 'amethyst'],    t: 'Ruled by the Moon itself. You feel everything. These stones soothe and protect your tender heart.' },
    { n: 'Leo',         g: '♌', d: 'Jul 23 – Aug 22', el: 'Fire',  r: 'the Sun', s: [7, 23], c: ['citrine', 'clear-quartz', 'labradorite'],   t: 'Born to shine. Stones that amplify your light, back your confidence and help you lead with an open heart.' },
    { n: 'Virgo',       g: '♍', d: 'Aug 23 – Sep 22', el: 'Earth', r: 'Mercury', s: [8, 23], c: ['amethyst', 'malachite', 'tourmaline'],      t: 'You hold everything together. Calm for your busy mind, grounding for your body and a softer inner voice.' },
    { n: 'Libra',       g: '♎', d: 'Sep 23 – Oct 22', el: 'Air',   r: 'Venus',   s: [9, 23], c: ['rose-quartz', 'moonstone', 'labradorite'],  t: 'Harmony is your art. Stones for balance, beauty and love that feels as good as it looks.' },
    { n: 'Scorpio',     g: '♏', d: 'Oct 23 – Nov 21', el: 'Water', r: 'Pluto',   s: [10, 23], c: ['obsidian', 'labradorite', 'malachite'],    t: 'You go deep. Stones for shadow work, protection and the transformation you keep choosing.' },
    { n: 'Sagittarius', g: '♐', d: 'Nov 22 – Dec 21', el: 'Fire',  r: 'Jupiter', s: [11, 22], c: ['labradorite', 'citrine', 'amethyst'],      t: 'The seeker. Stones for luck, expansion and the magic you find on the road. Jupiter-blessed and wide open.' },
    { n: 'Capricorn',   g: '♑', d: 'Dec 22 – Jan 19', el: 'Earth', r: 'Saturn',  s: [12, 22], c: ['tourmaline', 'obsidian', 'malachite'],     t: 'Built to last. Stones for discipline, protection and growth you earn one step at a time.' },
    { n: 'Aquarius',    g: '♒', d: 'Jan 20 – Feb 18', el: 'Air',   r: 'Uranus',  s: [1, 20], c: ['amethyst', 'labradorite', 'clear-quartz'],   t: 'The visionary. Stones that sharpen your intuition and keep your future-thinking mind clear.' },
    { n: 'Pisces',      g: '♓', d: 'Feb 19 – Mar 20', el: 'Water', r: 'Neptune', s: [2, 19], c: ['amethyst', 'moonstone', 'rose-quartz'],     t: 'Dreamy, psychic, endlessly empathic. Stones that protect your energy and honour your intuition.' }
  ];
  const T = s => s + '︎'; // force text glyph, not emoji

  const signFor = (m, d) => {
    // returns index into SIGNS
    const order = [[1, 20, 10], [2, 19, 11], [3, 21, 0], [4, 20, 1], [5, 21, 2], [6, 21, 3], [7, 23, 4], [8, 23, 5], [9, 23, 6], [10, 23, 7], [11, 22, 8], [12, 22, 9]];
    const [, cut, idx] = order[m - 1];
    return d >= cut ? idx : (idx + 11) % 12;
  };

  /* ---------------- CART STATE ---------------- */
  const KEY = 'sc_cart_v1';
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { cart = []; }
  cart = cart.filter(i => ALL[i.id] || i.bundle);
  let giftwrap = false;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} };

  const cartEl = $('#cart'), overlay = $('.overlay');
  const SHIP = 75, GIFT = 120;

  function addItem(id, qty = 1, opts = {}) {
    const key = opts.bundle ? 'bundle:' + opts.bundle.join('-') : id;
    const ex = cart.find(i => i.key === key);
    if (ex) ex.qty += qty;
    else cart.push({ key, id, qty, ...opts });
    save(); renderCart(); bump();
  }
  function lineInfo(i) {
    if (i.bundle) {
      const base = i.bundle.reduce((s, id) => s + P[id].price, 0);
      return { name: 'Big 3 Crystal Set', sub: i.bundle.map(id => P[id].short).join(' · '), price: Math.round(base * 0.85), was: base, img: P[i.bundle[0]].img, g: P[i.bundle[0]].g };
    }
    const p = ALL[i.id];
    const price = i.disc ? +(p.price * (1 - i.disc)).toFixed(2) : p.price;
    return { name: p.name, sub: i.disc ? 'Your crystal match · 10% off' : p.sub, price, was: i.disc ? p.price : 0, img: p.img, svg: p.svg, g: p.g };
  }
  function totals() {
    let sub = 0, was = 0, count = 0;
    cart.forEach(i => { const l = lineInfo(i); sub += l.price * i.qty; was += (l.was || l.price) * i.qty; count += i.qty; });
    if (giftwrap && count) sub += 6, was += 6;
    return { sub, save: was - sub, count };
  }
  function bump() {
    $$('.cart-count').forEach(c => { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); });
  }

  function renderCart() {
    const list = $('[data-cart-list]');
    list.innerHTML = cart.map(i => {
      const l = lineInfo(i);
      const media = l.img ? `<img src="${l.img}" alt="">` : l.svg;
      return `<div class="citem" data-key="${i.key}">
        <div class="citem__img" style="--g:${l.g}">${media}</div>
        <div><p class="citem__n">${l.name}</p><p class="citem__s">${l.sub}</p>
          <div class="qty"><button data-dec aria-label="Decrease quantity">−</button><span>${i.qty}</span><button data-inc aria-label="Increase quantity">+</button></div></div>
        <div class="citem__r"><span class="citem__p">${money(l.price * i.qty)}${l.was ? `<s>${money(l.was * i.qty)}</s>` : ''}</span><button class="citem__rm" data-rm>Remove</button></div>
      </div>`;
    }).join('');
    const t = totals();
    cartEl.classList.toggle('is-empty', !cart.length);
    $$('[data-cart-count]').forEach(c => c.textContent = t.count);
    $('[data-cart-items]').textContent = t.count + (t.count === 1 ? ' item' : ' items');
    $('[data-subtotal]').textContent = money2(t.sub);
    $('[data-total]').textContent = money2(t.sub);
    $('[data-savings]').textContent = money2(t.save);
    $('[data-save-row]').hidden = t.save < 0.01;
    // progress (scale: 0..GIFT)
    const pct = Math.min(100, (t.sub / GIFT) * 100);
    $('[data-ship-bar]').style.width = pct + '%';
    const marks = $$('.ship__mark');
    marks[0].classList.toggle('is-hit', t.sub >= SHIP);
    marks[1].classList.toggle('is-hit', t.sub >= GIFT);
    const msg = $('[data-ship-msg]');
    if (t.sub === 0) msg.innerHTML = `Free shipping over <b>$${SHIP}</b> · free ritual pouch over <b>$${GIFT}</b>`;
    else if (t.sub < SHIP) msg.innerHTML = `You're <b>${money2(SHIP - t.sub)}</b> away from <b>free shipping</b>`;
    else if (t.sub < GIFT) msg.innerHTML = `Free shipping unlocked ✦ Add <b>${money2(GIFT - t.sub)}</b> for a <b>free ritual pouch</b>`;
    else msg.innerHTML = `✦ Free shipping <b>+ free ritual pouch</b> unlocked`;
    $('[data-ship-cost]').textContent = t.sub >= SHIP ? 'Free' : (t.sub ? 'Calculated at checkout' : '—');
    renderUpsell();
  }

  function renderUpsell() {
    const inCart = new Set(cart.map(i => i.id));
    // pairings: crystals that share an intention with what's in the bag, then accessories
    const tags = new Set(cart.flatMap(i => (P[i.id] ? P[i.id].tags : [])));
    let crystals = Object.keys(P).filter(id => !inCart.has(id));
    crystals.sort((a, b) => (P[b].tags.some(t => tags.has(t)) ? 1 : 0) - (P[a].tags.some(t => tags.has(t)) ? 1 : 0));
    const accs = Object.keys(ACC).filter(id => !inCart.has(id));
    const picks = [...accs.slice(0, 1), ...crystals.slice(0, 3), ...accs.slice(1)];
    $('[data-upsell]').innerHTML = picks.map(id => {
      const p = ALL[id];
      const pair = P[id] && p.tags.some(t => tags.has(t)) && cart.length;
      return `<div class="ucard" style="--g:${p.g}">
        <div class="ucard__img">${p.img ? `<img src="${p.img}" alt="">` : p.svg}</div>
        <span class="ucard__tag">${ACC[id] ? 'Ritual essential' : pair ? 'Pairs with your bag' : 'Loved by readers'}</span>
        <p class="ucard__n">${p.name}</p>
        <div class="ucard__f"><span>${money(p.price)}</span><button data-up-add="${id}">+ Add</button></div>
      </div>`;
    }).join('');
  }

  // cart events
  $('[data-cart-list]').addEventListener('click', e => {
    const row = e.target.closest('.citem'); if (!row) return;
    const item = cart.find(i => i.key === row.dataset.key); if (!item) return;
    if (e.target.closest('[data-inc]')) item.qty++;
    else if (e.target.closest('[data-dec]')) item.qty--;
    else if (e.target.closest('[data-rm]')) item.qty = 0;
    else return;
    cart = cart.filter(i => i.qty > 0); save(); renderCart();
  });
  $('[data-upsell]').addEventListener('click', e => {
    const b = e.target.closest('[data-up-add]'); if (!b) return;
    addItem(b.dataset.upAdd); toast(ALL[b.dataset.upAdd].name + ' added');
  });
  $('[data-up-prev]').addEventListener('click', () => $('[data-upsell]').scrollBy({ left: -200, behavior: 'smooth' }));
  $('[data-up-next]').addEventListener('click', () => $('[data-upsell]').scrollBy({ left: 200, behavior: 'smooth' }));
  $('[data-giftwrap]').addEventListener('change', e => { giftwrap = e.target.checked; renderCart(); });
  $('[data-checkout]').addEventListener('click', () => toast('Demo only: this would go to Shopify checkout'));

  let lastFocus = null;
  function openCart() {
    lastFocus = document.activeElement;
    cartEl.classList.add('is-open'); overlay.classList.add('is-open');
    cartEl.setAttribute('aria-hidden', 'false'); document.body.classList.add('is-locked');
    if (window.__lenis) window.__lenis.stop();
    setTimeout(() => $('.cart__x').focus({ preventScroll: true }), 300);
  }
  function closeCart() {
    cartEl.classList.remove('is-open'); overlay.classList.remove('is-open');
    cartEl.setAttribute('aria-hidden', 'true'); document.body.classList.remove('is-locked');
    if (window.__lenis) window.__lenis.start();
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  document.addEventListener('click', e => {
    if (e.target.closest('[data-cart-open]')) { e.preventDefault(); openCart(); }
    if (e.target.closest('[data-cart-close]')) closeCart();
    const add = e.target.closest('[data-add]');
    if (add) {
      addItem(add.dataset.add);
      if (add.classList.contains('pcard__add') || add.classList.contains('mini__add')) {
        const t = add.textContent; add.classList.add('is-added'); add.textContent = 'Added ✓';
        setTimeout(() => { add.classList.remove('is-added'); add.textContent = t; }, 1400);
      }
      setTimeout(openCart, 250);
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeCart(); closeMenu(); }
    if (e.key === 'Tab' && cartEl.classList.contains('is-open')) {
      const f = $$('button, a[href], input, select', cartEl).filter(x => x.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  let toastT;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-on'), 2600);
  }

  /* ---------------- MOBILE MENU ---------------- */
  const mm = $('#mmenu');
  function closeMenu() { mm.classList.remove('is-open'); mm.setAttribute('aria-hidden', 'true'); $('[data-menu-open]').setAttribute('aria-expanded', 'false'); }
  $('[data-menu-open]').addEventListener('click', () => { mm.classList.add('is-open'); mm.setAttribute('aria-hidden', 'false'); $('[data-menu-open]').setAttribute('aria-expanded', 'true'); });
  mm.addEventListener('click', e => { if (e.target === mm || e.target.closest('[data-menu-close]') || e.target.closest('a')) closeMenu(); });

  /* ---------------- PRODUCT GRID ---------------- */
  const stars = r => '★★★★★'.slice(0, Math.round(r));
  const GRID = ['amethyst', 'rose-quartz', 'citrine', 'labradorite', 'tourmaline', 'clear-quartz', 'obsidian', 'malachite'];
  const heart = '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';
  $('#pgrid').innerHTML = GRID.map(id => {
    const p = P[id];
    const bc = p.badge === 'Bestseller' || p.badge === 'Most gifted' ? ' pcard__badge--hot' : p.badge === 'New' ? ' pcard__badge--moon' : '';
    return `<article class="pcard" data-tags="${p.tags.join(' ')}" style="--g:${p.g}">
      <div class="pcard__media">
        ${p.badge ? `<span class="pcard__badge${bc}">${p.badge}</span>` : ''}
        <button class="pcard__wish" aria-label="Save ${p.name}" aria-pressed="false">${heart}</button>
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        <span class="pcard__signs">For ${p.signs}</span>
      </div>
      <div class="pcard__body">
        <span class="pcard__rate"><span class="stars">${stars(p.rating)}</span> ${p.rating} (${p.reviews})</span>
        <h3 class="pcard__n">${p.name}</h3>
        <p class="pcard__s">${p.sub}</p>
        <div class="pcard__foot"><span class="pcard__price">${money(p.price)}</span><button class="pill pill--ghost pcard__add" data-add="${id}">Add to bag</button></div>
      </div>
    </article>`;
  }).join('');
  $('#pgrid').addEventListener('click', e => {
    const w = e.target.closest('.pcard__wish'); if (!w) return;
    const on = w.classList.toggle('is-on'); w.setAttribute('aria-pressed', on);
    toast(on ? 'Saved to your wishlist' : 'Removed from wishlist');
  });
  function filterGrid(f) {
    $$('.chip').forEach(c => c.classList.toggle('is-active', c.dataset.filter === f));
    const cards = $$('.pcard');
    cards.forEach(c => c.classList.toggle('is-hidden', f !== 'all' && !c.dataset.tags.includes(f)));
    if (window.gsap && !reduce) gsap.fromTo(cards.filter(c => !c.classList.contains('is-hidden')), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .6, stagger: .06, ease: 'power3.out', overwrite: true });
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }
  $('#chips').addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) filterGrid(c.dataset.filter); });
  $$('.icard').forEach(a => a.addEventListener('click', () => setTimeout(() => filterGrid(a.dataset.intent), 50)));

  // tilt
  if (finePointer && !reduce) {
    $$('.pcard').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        card.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  /* ---------------- ZODIAC ---------------- */
  const today = new Date();
  const curSign = signFor(today.getMonth() + 1, today.getDate());
  $('#zodiacList').innerHTML = SIGNS.map((s, i) => `<button class="zbtn${i === curSign ? ' is-active' : ''}" role="tab" aria-selected="${i === curSign}" data-i="${i}"><span class="zbtn__g">${T(s.g)}</span><span class="zbtn__n">${s.n}</span></button>`).join('');
  const ROLE = ['Your core stone', 'For balance', 'For growth'];
  function showSign(i, animate) {
    const s = SIGNS[i];
    $$('.zbtn').forEach((b, k) => { b.classList.toggle('is-active', k === i); b.setAttribute('aria-selected', k === i); });
    const panel = $('#signPanel');
    const fill = () => {
      $('[data-sign-glyph]').textContent = T(s.g);
      $('[data-sign-season]').textContent = i === curSign ? `It's ${s.n} season` : '';
      $('[data-sign-name]').textContent = s.n;
      $('[data-sign-meta]').textContent = `${s.d} · ${s.el} · Ruled by ${s.r}`;
      $('[data-sign-text]').textContent = s.t;
      $('[data-sign-products]').innerHTML = s.c.map((id, k) => {
        const p = P[id];
        return `<div class="mini" style="--g:${p.g}"><div class="mini__img"><img src="${p.img}" alt="${p.name}" loading="lazy"></div>
          <span class="mini__role">${ROLE[k]}</span><p class="mini__n">${p.name}</p><p class="mini__p">${money(p.price)}</p>
          <button class="pill pill--ghost mini__add" data-add="${id}">Add to bag</button></div>`;
      }).join('');
    };
    if (animate && window.gsap && !reduce) {
      gsap.to(panel.children, { opacity: 0, y: 14, duration: .22, stagger: .04, onComplete: () => {
        fill();
        gsap.fromTo(panel.children, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .5, stagger: .07, ease: 'power3.out' });
        gsap.fromTo('[data-sign-products] .mini', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .55, stagger: .08, ease: 'power3.out', delay: .1 });
      } });
    } else fill();
  }
  showSign(curSign);
  $('#zodiacList').addEventListener('click', e => { const b = e.target.closest('.zbtn'); if (b) showSign(+b.dataset.i, true); });

  /* ---------------- QUIZ ---------------- */
  const qCard = $('#quizCard');
  const qM = $('#qMonth'), qD = $('#qDay');
  const ans = {};
  const DIM = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  function fillDays() {
    const m = +qM.value || 1, cur = qD.value;
    qD.innerHTML = '<option value="">Day</option>' + Array.from({ length: DIM[m - 1] }, (_, k) => `<option value="${k + 1}">${k + 1}</option>`).join('');
    if (cur && +cur <= DIM[m - 1]) qD.value = cur;
  }
  fillDays();
  function onDate() {
    const ok = qM.value && qD.value;
    $('[data-q-next]').disabled = !ok;
    if (ok) {
      ans.sign = signFor(+qM.value, +qD.value);
      const s = SIGNS[ans.sign];
      $('[data-q-sign]').innerHTML = `<span class="glyph">${T(s.g)}</span>You're a ${s.n} Sun. ${s.el} sign, ruled by ${s.r}.`;
    } else $('[data-q-sign]').textContent = '';
  }
  qM.addEventListener('change', () => { fillDays(); onDate(); });
  qD.addEventListener('change', onDate);
  function go(step) {
    $$('.qstep', qCard).forEach(s => s.classList.toggle('is-active', +s.dataset.step === step));
    $('[data-q-step]').textContent = step < 4 ? `Question ${step} of 3` : 'Your reading';
    $('[data-q-bar]').style.width = (step / 4 * 100 + (step === 4 ? 0 : 8)) + '%';
    ans.step = step;
  }
  $('[data-q-next]').addEventListener('click', () => go(2));
  $$('[data-q-back]').forEach(b => b.addEventListener('click', () => go(Math.max(1, ans.step - 1))));
  $('[data-q-restart]').addEventListener('click', () => { qM.value = ''; fillDays(); onDate(); $$('.qopt').forEach(o => o.classList.remove('is-picked')); go(1); });
  $$('[data-q-group]').forEach(g => g.addEventListener('click', e => {
    const o = e.target.closest('.qopt'); if (!o) return;
    $$('.qopt', g).forEach(x => x.classList.remove('is-picked')); o.classList.add('is-picked');
    ans[g.dataset.qGroup] = o.dataset.v;
    setTimeout(() => { if (g.dataset.qGroup === 'intent') go(3); else { result(); go(4); } }, 280);
  }));
  const BY_INTENT = { love: ['rose-quartz', 'moonstone'], protection: ['tourmaline', 'obsidian', 'labradorite'], abundance: ['citrine', 'malachite'], calm: ['amethyst', 'moonstone'], clarity: ['clear-quartz', 'labradorite', 'amethyst'] };
  const SEASON = { begin: 'a new beginning', heal: 'a season of healing', build: 'a building season', release: 'a season of letting go' };
  let matchId = null;
  function result() {
    const s = SIGNS[ans.sign];
    const pool = BY_INTENT[ans.intent];
    matchId = pool.find(id => s.c.includes(id)) || (ans.season === 'release' && pool.includes('obsidian') ? 'obsidian' : pool[0]);
    const p = P[matchId];
    $('.qresult__img').style.setProperty('--g', p.g);
    $('[data-r-img]').src = p.img; $('[data-r-img]').alt = p.name;
    $('[data-r-name]').textContent = p.name;
    $('[data-r-why]').textContent = `As a ${s.n} Sun (${s.el.toLowerCase()} sign, ruled by ${s.r}) in ${SEASON[ans.season]}, ${p.short} supports the ${ans.intent} you're calling in. It's grounded in your chart and made for right now.`;
    $('[data-r-price]').textContent = money2(p.price * .9);
    $('[data-r-was]').textContent = money(p.price);
  }
  $('[data-r-add]').addEventListener('click', () => { if (!matchId) return; addItem(matchId, 1, { disc: .1, key: matchId + ':match' }); openCart(); });
  // ensure match line has own key
  const _add = addItem;
  addItem = function (id, qty = 1, opts = {}) {
    if (opts.disc) {
      const key = id + ':match'; const ex = cart.find(i => i.key === key);
      if (ex) ex.qty += qty; else cart.push({ key, id, qty, disc: opts.disc });
      save(); renderCart(); bump(); return;
    }
    _add(id, qty, opts);
  };

  $$('[data-email-form]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const btn = $('button', f); btn.textContent = 'Sent ✓'; btn.disabled = true;
    toast('Check your inbox: your guide is on its way ✦');
  }));

  /* ---------------- BUNDLE BUILDER ---------------- */
  const slots = $$('.bslot');
  const defaults = [curSign, (curSign + 4) % 12, (curSign + 8) % 12];
  slots.forEach((slot, k) => {
    const sel = $('[data-b-sel]', slot);
    sel.innerHTML = SIGNS.map((s, i) => `<option value="${i}">${s.n} ${slot.dataset.slot === 'sun' ? 'Sun' : slot.dataset.slot === 'moon' ? 'Moon' : 'Rising'}</option>`).join('');
    sel.value = defaults[k];
    sel.addEventListener('change', updateBundle);
  });
  let bundleIds = [];
  function updateBundle() {
    bundleIds = [];
    slots.forEach((slot, k) => {
      const s = SIGNS[+$('[data-b-sel]', slot).value];
      // pick first crystal of that sign not already chosen, so the set has variety
      const id = s.c.find(c => !bundleIds.includes(c)) || s.c[0];
      bundleIds.push(id);
      const p = P[id];
      const img = $('[data-b-img]', slot);
      $('.bslot__img', slot).style.setProperty('--g', p.g);
      if (img.getAttribute('src') !== p.img) {
        if (window.gsap && !reduce && img.getAttribute('src')) gsap.fromTo(img, { scale: .6, opacity: 0, rotate: -20 }, { scale: 1, opacity: 1, rotate: 0, duration: .7, ease: 'back.out(1.6)' });
        img.src = p.img; img.alt = p.name;
      }
      $('[data-b-name]', slot).textContent = p.name;
    });
    const base = bundleIds.reduce((s, id) => s + P[id].price, 0);
    const tot = Math.round(base * .85);
    $('[data-b-total]').textContent = money(tot);
    $('[data-b-was]').textContent = money(base);
    $('[data-b-save]').textContent = `You save ${money(base - tot)}`;
  }
  updateBundle();
  $('[data-b-add]').addEventListener('click', () => { addItem('bundle', 1, { bundle: [...bundleIds] }); toast('Big 3 set added'); openCart(); });

  /* ---------------- REVIEWS ---------------- */
  const REV = [
    ['Maya R.', 'Scorpio Sun', 'obsidian', 'The ritual card felt like it was written for me. It was eerily accurate for my placements.'],
    ['Jess T.', 'Pisces Moon', 'amethyst', 'I\'ve bought crystals everywhere. None arrived feeling this intentional. The packaging alone made me cry.'],
    ['Priya K.', 'Leo Rising', 'citrine', 'Took the reading on a whim. Citrine has lived on my desk ever since. Best purchase this year.'],
    ['Alana M.', 'Cancer Sun', 'moonstone', 'Ordered the full moon drop and timed my ritual with the app audio. Pure magic.'],
    ['Sofia L.', 'Libra Venus', 'rose-quartz', 'Gifted the Big 3 set to my sister for her birthday. She hasn\'t stopped talking about it.'],
    ['Dani W.', 'Virgo Sun', 'tourmaline', 'Gorgeous, real stones with no dyed junk. You can feel the difference in your hand.'],
    ['Noor H.', 'Aquarius Moon', 'labradorite', 'The flash on my labradorite is unreal. The photos do not do it justice.'],
    ['Chloe B.', 'Taurus Sun', 'malachite', 'Fast shipping, beautiful wrapping, and the stone was even prettier than the photo.']
  ];
  const AV = ['#e46fd3', '#8a8cf2', '#e8c37a', '#6fe0c0', '#ff8fa8', '#b9c6ff'];
  const rcard = (r, k) => `<div class="rcard"><div class="rcard__top"><span class="stars">★★★★★</span><span class="rcard__v">Verified buyer</span></div>
    <p>“${r[3]}”</p><div class="rcard__who"><span class="rcard__av" style="--g:${AV[k % AV.length]}">${r[0][0]}</span><span><strong>${r[0]}</strong>${r[1]}</span><img class="rcard__prod" src="${P[r[2]].img}" alt="" loading="lazy"></div></div>`;
  const half = (arr, off) => [...arr, ...arr].map((r, k) => rcard(r, k + off)).join('');
  $('#rrowA').innerHTML = half(REV.slice(0, 4), 0);
  $('#rrowB').innerHTML = half(REV.slice(4), 2);

  /* ---------------- FULL MOON COUNTDOWN ---------------- */
  const SYN = 29.530588853 * 864e5;
  const REF_FULL = Date.UTC(2000, 0, 21, 4, 40); // full moon 21 Jan 2000 04:40 UTC
  function nextFull(now) { return REF_FULL + Math.ceil((now - REF_FULL) / SYN) * SYN; }
  let target = nextFull(Date.now());
  $('[data-fm-date]').textContent = new Date(target).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
  const cd = { d: $('[data-cd="d"]'), h: $('[data-cd="h"]'), m: $('[data-cd="m"]'), s: $('[data-cd="s"]') };
  const pad = n => String(n).padStart(2, '0');
  function tick() {
    let diff = target - Date.now();
    if (diff <= 0) { target = nextFull(Date.now() + 1000); diff = target - Date.now(); }
    const s = Math.floor(diff / 1000);
    cd.d.textContent = pad(Math.floor(s / 86400)); cd.h.textContent = pad(Math.floor(s % 86400 / 3600));
    cd.m.textContent = pad(Math.floor(s % 3600 / 60)); cd.s.textContent = pad(s % 60);
  }
  tick(); setInterval(tick, 1000);

  /* ---------------- ANNOUNCEMENT ROTATOR ---------------- */
  const ann = $$('.announce p'); let ai = 0;
  setInterval(() => {
    const cur = ann[ai]; cur.classList.remove('is-active'); cur.classList.add('is-out');
    setTimeout(() => cur.classList.remove('is-out'), 700);
    ai = (ai + 1) % ann.length; ann[ai].classList.add('is-active');
  }, 4200);

  /* ---------------- STARFIELD ---------------- */
  const cv = $('#sky'), cx = cv.getContext('2d');
  let W, H, DPR, starsArr = [], shoot = null, skyRun = true;
  function sizeSky() {
    DPR = Math.min(2, window.devicePixelRatio || 1);
    W = cv.width = innerWidth * DPR; H = cv.height = innerHeight * DPR;
    const n = Math.round((innerWidth * innerHeight) / 5200);
    starsArr = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, r: (Math.random() * 1.1 + .25) * DPR, a: Math.random(), s: Math.random() * .02 + .004, p: Math.random() * .5 + .1 }));
  }
  sizeSky(); addEventListener('resize', sizeSky);
  let scrollY = 0;
  function drawSky() {
    if (!skyRun) return;
    cx.clearRect(0, 0, W, H);
    for (const st of starsArr) {
      st.a += st.s;
      const al = .35 + Math.sin(st.a) * .35 + .3;
      const y = ((st.y - scrollY * st.p * DPR) % H + H) % H;
      cx.globalAlpha = Math.max(0, Math.min(1, al));
      cx.fillStyle = '#fff';
      cx.beginPath(); cx.arc(st.x, y, st.r, 0, 6.283); cx.fill();
    }
    if (!shoot && Math.random() < .004) shoot = { x: Math.random() * W * .7 + W * .2, y: Math.random() * H * .4, l: 0 };
    if (shoot) {
      shoot.l += 18 * DPR;
      const g = cx.createLinearGradient(shoot.x, shoot.y, shoot.x - shoot.l, shoot.y + shoot.l * .45);
      g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      cx.globalAlpha = 1; cx.strokeStyle = g; cx.lineWidth = 1.2 * DPR;
      cx.beginPath(); cx.moveTo(shoot.x, shoot.y); cx.lineTo(shoot.x - Math.min(shoot.l, 160 * DPR), shoot.y + Math.min(shoot.l, 160 * DPR) * .45); cx.stroke();
      shoot.x += 10 * DPR; shoot.y -= 4.5 * DPR;
      if (shoot.l > 520 * DPR) shoot = null;
    }
    requestAnimationFrame(drawSky);
  }
  if (!reduce) requestAnimationFrame(drawSky); else { skyRun = true; drawSky(); skyRun = false; }
  document.addEventListener('visibilitychange', () => { if (reduce) return; skyRun = !document.hidden; if (skyRun) requestAnimationFrame(drawSky); });

  /* ---------------- HEADER / MOBILE BAR ---------------- */
  const hdr = $('#hdr'), mbar = $('#mbar'), heroEl = $('#hero');
  function onScroll(y) {
    scrollY = y;
    hdr.classList.toggle('is-scrolled', y > 30);
    mbar.classList.toggle('is-on', y > heroEl.offsetHeight * .7 && y < document.documentElement.scrollHeight - innerHeight * 1.6);
  }
  addEventListener('scroll', () => onScroll(window.scrollY), { passive: true });
  onScroll(window.scrollY);

  renderCart();

  /* ---------------- MOTION (GSAP + Lenis) ---------------- */
  function finishLoad() { document.body.classList.remove('is-loading'); }

  function initMotion() {
    const hasG = window.gsap && window.ScrollTrigger;
    if (!hasG || reduce) { finishLoad(); initAnchors(null); return; }
    gsap.registerPlugin(ScrollTrigger);
    if (window.SplitText) gsap.registerPlugin(SplitText);

    let lenis = null;
    if (window.Lenis) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      window.__lenis = lenis;
      lenis.on('scroll', e => { ScrollTrigger.update(); onScroll(e.scroll); });
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }
    initAnchors(lenis);

    // cursor glow
    if (finePointer) {
      const cur = $('.cursor');
      const xTo = gsap.quickTo(cur, 'x', { duration: .6, ease: 'power3' }), yTo = gsap.quickTo(cur, 'y', { duration: .6, ease: 'power3' });
      addEventListener('mousemove', e => { xTo(e.clientX); yTo(e.clientY); });
      // magnetic
      $$('.magnetic').forEach(b => {
        b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .4, ease: 'power3' }); });
        b.addEventListener('mouseleave', () => gsap.to(b, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.4)' }));
      });
      // hero parallax
      const layers = $$('.hero__art .layer');
      $('.hero').addEventListener('mousemove', e => {
        const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
        layers.forEach(l => { const d = +l.dataset.depth; gsap.to(l, { x: x * 40 * d, y: y * 30 * d, duration: 1.2, ease: 'power3.out' }); });
      });
    }

    // intro timeline
    const tl = gsap.timeline({ delay: .9, onStart: finishLoad });
    tl.from('.hero__title .hero__w', { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: .1 })
      .from('.hero .eyebrow, .hero__lead, .hero__ctas, .hero__trust', { y: 24, opacity: 0, duration: .8, stagger: .08, ease: 'power3.out' }, '-=.7')
      .from('.frame--hero', { scale: .9, opacity: 0, duration: 1.2, ease: 'power3.out' }, .1)
      .from('.hero__orbit', { scale: .6, opacity: 0, rotate: -30, duration: 1.6, ease: 'power3.out' }, .1)
      .from('.head', { y: 80, opacity: 0, filter: 'blur(12px)', duration: 1.4, ease: 'power3.out' }, .2)
      .from('.planet, .moon', { scale: 0, opacity: 0, duration: 1.2, stagger: .12, ease: 'back.out(1.4)' }, .45)
      .from('.lily', { x: -60, opacity: 0, rotate: -12, duration: 1.2, ease: 'power3.out' }, .55)
      .from('.gem', { y: 60, opacity: 0, scale: .6, duration: 1, stagger: .12, ease: 'back.out(1.6)' }, .7)
      .from('.hero__tag', { y: 16, opacity: 0, duration: .7, stagger: .15, ease: 'power3.out' }, 1.1)
      .from('.hdr__inner > *', { y: -20, opacity: 0, duration: .7, stagger: .06, ease: 'power3.out' }, 0);

    // hero scroll parallax
    gsap.to('.head', { yPercent: -14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.planet', { yPercent: -60, rotate: 40, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.moon', { yPercent: -30, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero__orbit', { rotate: 25, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero__copy', { yPercent: 12, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'center 40%', end: 'bottom top', scrub: true } });

    // split headings
    $$('.split').forEach(h => {
      if (window.SplitText) {
        const st = new SplitText(h, { type: 'words', mask: 'words' });
        gsap.from(st.words, { yPercent: 110, duration: 1, ease: 'power4.out', stagger: .05, scrollTrigger: { trigger: h, start: 'top 88%' } });
      } else gsap.from(h, { y: 30, opacity: 0, duration: 1, scrollTrigger: { trigger: h, start: 'top 88%' } });
    });

    // generic reveals
    const reveal = (sel, opts = {}) => ScrollTrigger.batch(sel, {
      start: 'top 90%', once: true,
      onEnter: els => gsap.fromTo(els, { y: opts.y ?? 40, opacity: 0 }, { y: 0, opacity: 1, duration: .9, stagger: .08, ease: 'power3.out', overwrite: true })
    });
    gsap.set('.pcard, .zbtn, .signpanel, .icard, .step, .rsum, .bslot, .bundle__sum, .badge, .acc details, .stats > div, .quizcard, .ticks li, .sec-head__lead, .countdown, .fm__buy, .fm__list li, .quote, .news__box, .footer__cols > div, .center-cta, .chips', { opacity: 0 });
    reveal('.zbtn', { y: 20 }); reveal('.signpanel'); reveal('.pcard', { y: 60 }); reveal('.icard', { y: 80 });
    reveal('.step'); reveal('.rsum'); reveal('.bslot, .bundle__sum', { y: 60 }); reveal('.badge'); reveal('.acc details', { y: 20 });
    reveal('.stats > div'); reveal('.quizcard', { y: 60 }); reveal('.ticks li', { y: 16 }); reveal('.sec-head__lead', { y: 20 });
    reveal('.countdown, .fm__buy, .fm__list li', { y: 24 }); reveal('.quote'); reveal('.news__box', { y: 60 }); reveal('.footer__cols > div', { y: 20 }); reveal('.center-cta, .chips', { y: 20 });

    // intention cards: stagger slight parallax on gems
    $$('.icard__gem').forEach((g, k) => gsap.fromTo(g, { yPercent: 20 }, { yPercent: -20, ease: 'none', scrollTrigger: { trigger: '.igrid', start: 'top bottom', end: 'bottom top', scrub: 1 + k * .15 } }));

    // full moon: rotate + scale on scroll
    gsap.fromTo('.fm__moon', { rotate: -25, scale: .85 }, { rotate: 15, scale: 1, ease: 'none', scrollTrigger: { trigger: '.fullmoon', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.fm__gem', { yPercent: 40 }, { yPercent: -30, ease: 'none', scrollTrigger: { trigger: '.fullmoon', start: 'top bottom', end: 'bottom top', scrub: true } });

    // constellation line draw
    const path = $('#constPath');
    if (path && getComputedStyle($('.steps__line')).display !== 'none') {
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(path, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 80%', end: 'center 45%', scrub: true } });
      // position stars on path vertices
      const pts = [[330, 60], [600, 130], [870, 50], [1140, 120]];
      const place = () => {
        const svg = $('.steps__line'), sr = svg.getBoundingClientRect(), stepsR = $('.steps').getBoundingClientRect();
        $$('.step').forEach((st, i) => {
          const sx = pts[i][0] / 1200 * sr.width, sy = pts[i][1] / 200 * sr.height;
          const r = st.getBoundingClientRect();
          const star = $('.step__star', st);
          star.style.left = (sx - (r.left - stepsR.left) - 6) + 'px';
          star.style.top = (sy - (r.top - stepsR.top) - 6) + 'px';
        });
      };
      place(); addEventListener('resize', place);
      gsap.from('.step__star', { scale: 0, duration: .6, ease: 'back.out(3)', stagger: .25, scrollTrigger: { trigger: '.steps', start: 'top 70%' } });
    }

    // phone float
    gsap.fromTo('.phone', { y: 60, rotate: -10 }, { y: -40, rotate: -3, ease: 'none', scrollTrigger: { trigger: '.app', start: 'top bottom', end: 'bottom top', scrub: true } });

    // counters
    $$('[data-count]').forEach(el => {
      const end = +el.dataset.count, dec = +(el.dataset.dec || 0), suf = el.dataset.suffix || '';
      const o = { v: 0 };
      ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(o, { v: end, duration: 1.8, ease: 'power2.out', onUpdate: () => { el.textContent = (dec ? o.v.toFixed(dec) : Math.round(o.v).toLocaleString()) + suf; } }) });
    });

    // footer giant word
    gsap.from('.footer__giant', { yPercent: 60, opacity: 0, ease: 'power3.out', duration: 1.4, scrollTrigger: { trigger: '.footer', start: 'top 85%' } });

    // refresh after images load
    addEventListener('load', () => ScrollTrigger.refresh());
  }

  function initAnchors(lenis) {
    document.addEventListener('click', e => {
      const a = e.target.closest('a[data-scroll], a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href');
      if (!id || id.length < 2) return;
      const t = $(id); if (!t) return;
      e.preventDefault();
      if (cartEl.classList.contains('is-open')) closeCart();
      const off = id === '#top' ? 0 : -70;
      if (lenis) lenis.scrollTo(t, { offset: off, duration: 1.4 });
      else window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY + off, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  // Run once libs are present (scripts are deferred, so they're ready now) — fallback if a CDN fails
  const start = () => { const f = document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]) : Promise.resolve(); f.then(initMotion); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  setTimeout(finishLoad, 2500);
})();
