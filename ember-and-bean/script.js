/* Ember & Bean — homepage concept interactions (no dependencies) */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hover = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const money = n => '$' + n.toFixed(2);

  /* ---------------- packaging illustration ---------------- */
  const bag = (body, band, name = '', dark = false) => {
    const t = dark ? '#F6EFE6' : '#2B1B12';
    const short = name.length > 14 ? name.split(' ')[0] : name;
    return `<svg viewBox="0 0 120 170" aria-hidden="true">
      <path d="M14 22h92l6 132a10 10 0 0 1-10 10H18a10 10 0 0 1-10-10Z" fill="${body}"/>
      <path d="M14 22h92l6 132a10 10 0 0 1-10 10H18a10 10 0 0 1-10-10Z" fill="url(#sh)" opacity=".5"/>
      <path d="M12 8h96v16H12z" fill="${body}"/><path d="M12 8h96v16H12z" fill="#000" opacity=".12"/>
      <path d="M12 8l4-4 4 4 4-4 4 4 4-4 4 4 4-4 4 4 4-4 4 4 4-4 4 4 4-4 4 4 4-4 4 4 4-4 4 4 4-4 4 4 4-4 4 4 4-4 4 4" fill="none" stroke="${body}" stroke-width="2"/>
      <rect x="22" y="62" width="76" height="66" rx="6" fill="${band}"/>
      <circle cx="60" cy="44" r="5" fill="none" stroke="${t}" stroke-opacity=".35" stroke-width="1.5"/>
      <text x="60" y="78" text-anchor="middle" font-family="Manrope,sans-serif" font-size="6.4" font-weight="800" letter-spacing="1.6" fill="${band === '#F6EFE6' || band === '#FBF7F1' ? '#2B1B12' : '#F6EFE6'}">EMBER &amp; BEAN</text>
      <text x="60" y="100" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-size="13" font-style="italic" fill="${band === '#F6EFE6' || band === '#FBF7F1' ? '#2B1B12' : '#F6EFE6'}">${short}</text>
      <path d="M46 112h28" stroke="${band === '#F6EFE6' || band === '#FBF7F1' ? '#2B1B12' : '#F6EFE6'}" stroke-opacity=".5"/>
      <text x="60" y="121" text-anchor="middle" font-family="Manrope,sans-serif" font-size="5" font-weight="700" letter-spacing="1" fill="${band === '#F6EFE6' || band === '#FBF7F1' ? '#2B1B12' : '#F6EFE6'}" opacity=".8">12 OZ · WHOLE BEAN</text>
      <defs><linearGradient id="sh" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".85" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient></defs>
    </svg>`;
  };
  const gear = {
    grinder: `<svg viewBox="0 0 64 64"><path d="M22 10h20l-3 12H25z" fill="#E4D3BD" stroke="#2B1B12" stroke-width="2.4" stroke-linejoin="round"/><rect x="18" y="22" width="28" height="32" rx="6" fill="#2B1B12"/><circle cx="32" cy="36" r="6" fill="none" stroke="#D2601A" stroke-width="2.4"/><rect x="24" y="48" width="16" height="4" rx="2" fill="#8A6A55"/></svg>`,
    filters: `<svg viewBox="0 0 64 64"><path d="M14 18h36L38 48H26z" fill="#FBF7F1" stroke="#2B1B12" stroke-width="2.4" stroke-linejoin="round"/><path d="M18 22h28L35 46h-6z" fill="#fff" stroke="#2B1B12" stroke-width="1.6" stroke-linejoin="round" opacity=".7"/><path d="M26 28l6 14 6-14" fill="none" stroke="#D2601A" stroke-width="2"/></svg>`,
    mug: `<svg viewBox="0 0 64 64"><path d="M14 22h30v18a12 12 0 0 1-12 12h-6a12 12 0 0 1-12-12z" fill="#8A6A55" stroke="#2B1B12" stroke-width="2.4"/><path d="M44 27h4a7 7 0 0 1 0 14h-5" fill="none" stroke="#2B1B12" stroke-width="2.4"/><path d="M14 28h30" stroke="#F6EFE6" stroke-width="2"/><path d="M24 8c-3 4 3 6 0 10M33 8c-3 4 3 6 0 10" fill="none" stroke="#D2601A" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    scale: `<svg viewBox="0 0 64 64"><rect x="10" y="30" width="44" height="18" rx="5" fill="#2B1B12"/><rect x="18" y="36" width="16" height="7" rx="2" fill="#D2601A"/><circle cx="44" cy="39.5" r="3" fill="#E4D3BD"/><path d="M16 30c0-8 6-12 16-12s16 4 16 12" fill="#E4D3BD" stroke="#2B1B12" stroke-width="2.4"/></svg>`
  };

  /* ---------------- catalog ---------------- */
  const SIZES = [{ l: '12 oz', m: 1 }, { l: '2 lb', m: 2.5 }];
  const PRODUCTS = [
    { id: 'morning', name: 'Morning Ember', roast: 'Medium', level: 3, notes: 'Milk chocolate · caramel · toasted almond', price: 18, rating: 4.9, reviews: 2140, badge: 'Best seller', body: '#C99B6D', band: '#2B1B12', tint: '#F1E1CC' },
    { id: 'hearth', name: 'Dark Hearth', roast: 'Dark', level: 5, notes: 'Cocoa · molasses · campfire', price: 18, rating: 4.8, reviews: 1320, body: '#3A2418', band: '#D2601A', tint: '#E7D6C5', dark: true },
    { id: 'yirg', name: 'Ethiopia Yirgacheffe', label: 'Ethiopia', roast: 'Light', level: 1, notes: 'Jasmine · bergamot · lemon zest', price: 22, rating: 4.9, reviews: 860, badge: 'New harvest', accent: true, body: '#E9D9BE', band: '#8A4B2E', tint: '#F4E8D6' },
    { id: 'huila', name: 'Colombia Huila', label: 'Colombia', roast: 'Medium', level: 3, notes: 'Red apple · panela · cocoa nib', price: 20, rating: 4.8, reviews: 640, body: '#8A4B2E', band: '#F6EFE6', tint: '#EFD9C6', dark: true },
    { id: 'espresso', name: 'Hearthstone Espresso', label: 'Hearthstone', roast: 'Dark', level: 4, notes: 'Dark chocolate · cherry · syrupy body', price: 19, rating: 4.9, reviews: 1105, body: '#2B1B12', band: '#E4D3BD', tint: '#E9DCCD', dark: true },
    { id: 'decaf', name: 'Nightcap Decaf', label: 'Nightcap', roast: 'Decaf', level: 3, notes: 'Swiss Water® · fudge · hazelnut', price: 19, rating: 4.7, reviews: 512, body: '#6E5A4A', band: '#FBF7F1', tint: '#ECE2D6', dark: true }
  ];
  const BUNDLES = [
    { id: 'trio', name: 'Discovery Trio', notes: '3 × 4 oz of our most-loved roasts', price: 29, was: 36, rating: 4.9, reviews: 930, badge: 'Save 20%', accent: true, bags: ['morning', 'yirg', 'hearth'], tint: '#F1E1CC' },
    { id: 'pourkit', name: 'Pour-Over Starter Kit', notes: 'Ceramic dripper, 100 filters + Morning Ember', price: 49, was: 58, rating: 4.8, reviews: 410, bags: ['morning'], gear: 'filters', tint: '#EFE4D5' },
    { id: 'esppack', name: 'Espresso Lovers Pack', notes: '2 × 12 oz espresso-ready roasts', price: 34, was: 38, rating: 4.9, reviews: 288, bags: ['espresso', 'hearth'], tint: '#E9DCCD' },
    { id: 'gift', name: 'The Gift Box', notes: '3 × 12 oz + stoneware mug, gift-wrapped', price: 69, was: 82, rating: 5.0, reviews: 196, badge: 'Giftable', bags: ['huila', 'morning', 'decaf'], tint: '#F4E8D6' }
  ];
  const UPSELLS = [
    { id: 'u-filters', name: 'Paper Filters ×100', sub: 'Unbleached', price: 8, art: 'filters' },
    { id: 'u-mug', name: 'Stoneware Mug', sub: '12 oz, handmade', price: 24, art: 'mug' },
    { id: 'u-grinder', name: 'Burr Grinder', sub: '40 grind settings', price: 89, art: 'grinder' },
    { id: 'u-scale', name: 'Brew Scale', sub: 'With timer', price: 32, art: 'scale' }
  ];
  const byId = id => PRODUCTS.find(p => p.id === id);
  const bagFor = p => bag(p.body, p.band, p.label || p.name, p.dark);

  /* ---------------- product render ---------------- */
  const track = $('[data-products]');
  const stars = '<svg><use href="#i-star"/></svg>';
  const addBtn = `<span>Add</span><svg><use href="#i-plus"/></svg><span class="add__ok"><svg><use href="#i-check"/></svg></span>`;
  const coffeeCard = (p, i) => `
    <article class="card" style="--i:${i}" data-id="${p.id}" data-roast="${p.roast}">
      <div class="card__media" style="--tint:${p.tint}">
        ${p.badge ? `<span class="card__badge ${p.accent ? 'card__badge--accent' : ''}">${p.badge}</span>` : ''}
        <div class="card__bag">${bagFor(p)}</div>
      </div>
      <div class="card__body">
        <div class="card__top"><span>${p.roast} roast</span><span class="card__rating">${stars}<b>${p.rating}</b> (${p.reviews.toLocaleString()})</span></div>
        <h3>${p.name}</h3>
        <p class="card__notes">${p.notes}</p>
        <div class="roast"><span class="roast__dots">${[1, 2, 3, 4, 5].map(n => `<i class="${n <= p.level ? 'on' : ''}"></i>`).join('')}</span>Roast</div>
        <div class="card__sizes" role="group" aria-label="Size">${SIZES.map((s, k) => `<button type="button" class="${k ? '' : 'is-on'}" data-size="${k}">${s.l}</button>`).join('')}</div>
        <div class="card__foot">
          <p class="price" data-price>${money(p.price)}<small>or ${money(p.price * .85)} with Subscribe</small></p>
          <button class="add" type="button" data-add aria-label="Add ${p.name} to cart">${addBtn}</button>
        </div>
      </div>
    </article>`;
  const bundleCard = (b, i) => `
    <article class="card bundle" style="--i:${i}" data-id="${b.id}" data-bundle>
      <div class="card__media" style="--tint:${b.tint}">
        ${b.badge ? `<span class="card__badge ${b.accent ? 'card__badge--accent' : ''}">${b.badge}</span>` : ''}
        <div class="bundle-stack">${b.bags.map(id => bagFor(byId(id))).join('')}${b.gear ? gear[b.gear] : ''}</div>
      </div>
      <div class="card__body">
        <div class="card__top"><span>Bundle</span><span class="card__rating">${stars}<b>${b.rating.toFixed(1)}</b> (${b.reviews})</span></div>
        <h3>${b.name}</h3>
        <p class="card__notes">${b.notes}</p>
        <div class="card__foot">
          <p class="price">${money(b.price)}<s>${money(b.was)}</s><small>You save ${money(b.was - b.price)}</small></p>
          <button class="add" type="button" data-add aria-label="Add ${b.name} to cart">${addBtn}</button>
        </div>
      </div>
    </article>`;
  let tab = 'best', roastFilter = 'all';
  const render = () => {
    if (tab === 'best') {
      const list = PRODUCTS.filter(p => roastFilter === 'all' || p.roast === roastFilter);
      track.innerHTML = list.map(coffeeCard).join('');
    } else track.innerHTML = BUNDLES.map(bundleCard).join('');
    // bundle with gear: layout gear svg as 3rd item
    $$('.bundle-stack', track).forEach(s => { if (s.children.length === 2) s.children[1].style.cssText = 'left:auto;right:4%;width:44%;transform:rotate(8deg)'; });
    track.scrollLeft = 0;
    updateBar();
  };

  /* tabs */
  const pill = $('.tabs__pill');
  const tabs = $$('[data-tab]');
  const movePill = () => { const on = $('.tab.is-on'); if (!on) return; pill.style.width = on.offsetWidth + 'px'; pill.style.transform = `translateX(${on.offsetLeft - 5}px)`; };
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => { x.classList.toggle('is-on', x === t); x.setAttribute('aria-selected', x === t); });
    tab = t.dataset.tab; movePill();
    $('[data-roast-filter]').classList.toggle('is-hidden', tab !== 'best');
    render();
  }));
  $$('[data-roast]').forEach(c => c.addEventListener('click', () => {
    $$('[data-roast]').forEach(x => x.classList.toggle('is-on', x === c));
    roastFilter = c.dataset.roast; render();
  }));
  addEventListener('resize', movePill);
  document.fonts && document.fonts.ready.then(movePill);

  /* carousel progress + arrows */
  const bar = $('[data-progress]'), prev = $('[data-prev]'), next = $('[data-next]');
  function updateBar() {
    const max = track.scrollWidth - track.clientWidth;
    const ratio = track.clientWidth / track.scrollWidth;
    bar.style.width = Math.min(100, ratio * 100) + '%';
    const p = max > 0 ? track.scrollLeft / max : 0;
    bar.style.transform = `translateX(${p * (1 / Math.min(1, ratio) - 1) * 100}%)`;
    prev.disabled = track.scrollLeft < 4; next.disabled = track.scrollLeft > max - 4;
  }
  track.addEventListener('scroll', () => requestAnimationFrame(updateBar), { passive: true });
  addEventListener('resize', updateBar);
  const step = dir => { const c = $('.card', track); track.scrollBy({ left: dir * (c ? c.offsetWidth + 18 : 300), behavior: reduce ? 'auto' : 'smooth' }); };
  prev.addEventListener('click', () => step(-1)); next.addEventListener('click', () => step(1));

  /* card interactions (size, add, tap feedback) */
  track.addEventListener('click', e => {
    const card = e.target.closest('.card'); if (!card) return;
    const sz = e.target.closest('[data-size]');
    if (sz) {
      $$('[data-size]', card).forEach(b => b.classList.toggle('is-on', b === sz));
      const p = byId(card.dataset.id), m = SIZES[+sz.dataset.size].m;
      $('[data-price]', card).innerHTML = `${money(p.price * m)}<small>or ${money(p.price * m * .85)} with Subscribe</small>`;
      return;
    }
    const add = e.target.closest('[data-add]');
    if (add) {
      if (add.classList.contains('is-added')) return;
      let item;
      if (card.dataset.bundle) {
        const b = BUNDLES.find(x => x.id === card.dataset.id);
        item = { key: b.id, name: b.name, sub: 'Bundle', price: b.price, art: bagFor(byId(b.bags[0])), tint: b.tint, coffee: true };
      } else {
        const p = byId(card.dataset.id); const k = +($('[data-size].is-on', card)?.dataset.size || 0);
        item = { key: p.id + '-' + k, name: p.name, sub: `${SIZES[k].l} · Whole bean`, price: p.price * SIZES[k].m, art: bagFor(p), tint: p.tint, coffee: true };
      }
      add.classList.add('is-added');
      setTimeout(() => add.classList.remove('is-added'), 1600);
      flyFrom(add);
      addToCart(item);
      toast(`<b>${item.name}</b>&nbsp;added to your bag`);
      setTimeout(() => openDrawer('cart'), reduce ? 0 : 750);
    }
  });
  track.addEventListener('pointerdown', e => {
    const card = e.target.closest('.card'); if (!card || e.pointerType === 'mouse') return;
    card.classList.add('is-tapped'); setTimeout(() => card.classList.remove('is-tapped'), 260);
  });

  /* ---------------- cart ---------------- */
  const FREE = 35;
  let cart = [];
  let subscribe = false;
  try { cart = JSON.parse(sessionStorage.getItem('eb-cart')) || []; } catch (_) { }
  const counts = $$('[data-count]');
  const itemsEl = $('[data-items]');
  const save = () => { try { sessionStorage.setItem('eb-cart', JSON.stringify(cart)); } catch (_) { } };
  function addToCart(it) {
    const ex = cart.find(c => c.key === it.key);
    ex ? ex.qty++ : cart.push({ ...it, qty: 1 });
    save(); renderCart(it.key);
  }
  function renderCart(fresh) {
    const n = cart.reduce((a, c) => a + c.qty, 0);
    counts.forEach(c => { c.textContent = n; c.classList.toggle('has', n > 0); c.classList.remove('bump'); void c.offsetWidth; if (fresh) c.classList.add('bump'); });
    $('[data-count-label]').textContent = `(${n})`;
    itemsEl.innerHTML = cart.map(c => `
      <li data-key="${c.key}" ${c.key === fresh ? '' : 'style="animation:none"'}>
        <div class="ci__img" style="--tint:${c.tint || '#EFE4D5'}">${c.art}</div>
        <div class="ci__t">
          <b>${c.name}</b><small>${c.sub}${subscribe && c.coffee ? ' · Every 3 weeks' : ''}</small>
          <div class="ci__row">
            <div class="qty"><button type="button" aria-label="Decrease" data-q="-1"><svg><use href="#i-minus"/></svg></button><output>${c.qty}</output><button type="button" aria-label="Increase" data-q="1"><svg><use href="#i-plus"/></svg></button></div>
            <span class="ci__price">${money(c.price * c.qty * (subscribe && c.coffee ? .85 : 1))}</span>
          </div>
          <button class="ci__rm" type="button" data-rm>Remove</button>
        </div>
      </li>`).join('');
    const gross = cart.reduce((a, c) => a + c.price * c.qty, 0);
    const coffeeTotal = cart.filter(c => c.coffee).reduce((a, c) => a + c.price * c.qty, 0);
    const saving = subscribe ? coffeeTotal * .15 : 0;
    const total = gross - saving;
    $('[data-empty]').hidden = n > 0;
    $('[data-subup]').hidden = coffeeTotal === 0;
    $('[data-subup-save]').textContent = money(coffeeTotal * .15);
    $('[data-subup-toggle]').checked = subscribe;
    $('[data-subtotal]').textContent = money(total);
    $('[data-save-row]').hidden = !saving;
    $('[data-save]').textContent = '−' + money(saving);
    // shipping meter
    const ship = $('.ship'), free = subscribe || total >= FREE;
    const pct = free ? 100 : Math.min(100, total / FREE * 100);
    $('[data-ship-bar]').style.width = pct + '%';
    $('[data-ship-bean]').style.left = pct + '%';
    ship.classList.toggle('is-free', free && n > 0);
    $('[data-ship-msg]').innerHTML = n === 0 ? `Free shipping on orders over <b>$35</b>` :
      free ? `🎉 You've unlocked <b>free shipping</b>` : `You're <b>${money(FREE - total)}</b> away from free shipping`;
    // upsells: hide ones already in cart
    $('[data-upsells]').innerHTML = UPSELLS.filter(u => !cart.some(c => c.key === u.id)).map(u => `
      <div class="up" data-up="${u.id}">
        <div class="up__img">${gear[u.art]}</div>
        <b>${u.name}</b><small>${u.sub}</small>
        <div class="up__foot"><span>${money(u.price)}</span><button class="up__add" type="button" aria-label="Add ${u.name}"><svg><use href="#i-plus"/></svg></button></div>
      </div>`).join('') || '<p style="color:var(--muted);font-size:14px">You have everything for the perfect cup ☕</p>';
  }
  itemsEl.addEventListener('click', e => {
    const li = e.target.closest('li'); if (!li) return;
    const it = cart.find(c => c.key === li.dataset.key);
    const q = e.target.closest('[data-q]');
    const remove = () => { li.classList.add('is-out'); setTimeout(() => { cart = cart.filter(c => c !== it); save(); renderCart(); }, reduce ? 0 : 320); };
    if (q) { it.qty += +q.dataset.q; if (it.qty < 1) { it.qty = 1; remove(); } else { save(); renderCart(); } }
    if (e.target.closest('[data-rm]')) remove();
  });
  $('[data-upsells]').addEventListener('click', e => {
    const b = e.target.closest('.up__add'); if (!b) return;
    const u = UPSELLS.find(x => x.id === b.closest('[data-up]').dataset.up);
    b.classList.add('is-added'); b.innerHTML = '<svg><use href="#i-check"/></svg>';
    setTimeout(() => { addToCart({ key: u.id, name: u.name, sub: u.sub, price: u.price, art: gear[u.art], tint: '#EFE4D5' }); toast(`<b>${u.name}</b>&nbsp;added`); }, reduce ? 0 : 380);
  });
  $('[data-subup-toggle]').addEventListener('change', e => { subscribe = e.target.checked; renderCart(); if (subscribe) toast('Subscribed · you save <b>&nbsp;15%</b>'); });
  $('.checkout').addEventListener('click', () => toast(cart.length ? 'This is a design concept: checkout comes next' : 'Your bag is empty'));
  renderCart();

  /* ---------------- drawers ---------------- */
  const scrim = $('[data-scrim]');
  let lastFocus = null;
  function openDrawer(id) {
    const d = document.getElementById(id); if (!d || d.classList.contains('is-open')) return;
    lastFocus = document.activeElement;
    $$('.menu.is-open,.cart.is-open').forEach(x => closeDrawer(x, true));
    d.classList.add('is-open'); d.setAttribute('aria-hidden', 'false'); scrim.classList.add('is-on');
    document.body.style.overflow = 'hidden'; sticky.classList.remove('is-on');
    setTimeout(() => $('[data-close]', d)?.focus({ preventScroll: true }), 300);
  }
  function closeDrawer(d, keep) {
    d.classList.remove('is-open'); d.setAttribute('aria-hidden', 'true');
    if (!keep) { scrim.classList.remove('is-on'); document.body.style.overflow = ''; lastFocus?.focus?.({ preventScroll: true }); onScroll(); }
  }
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); openDrawer(o.dataset.open); return; }
    const c = e.target.closest('[data-close]');
    if (c) { const d = c.closest('.menu,.cart'); if (d) closeDrawer(d); }
  });
  scrim.addEventListener('click', () => $$('.menu.is-open,.cart.is-open').forEach(d => closeDrawer(d)));
  addEventListener('keydown', e => { if (e.key === 'Escape') $$('.menu.is-open,.cart.is-open').forEach(d => closeDrawer(d)); });

  /* ---------------- fly-to-cart ---------------- */
  function flyFrom(el) {
    if (reduce) return;
    const targets = [$('.sticky.is-on .sticky__cart'), $('.header .cart-btn')].filter(Boolean);
    const t = targets[0].getBoundingClientRect(), s = el.getBoundingClientRect();
    const dot = document.createElement('i'); dot.className = 'fly';
    const sx = s.left + s.width / 2 - 11, sy = s.top + s.height / 2 - 11;
    const tx = t.left + t.width / 2 - 11, ty = t.top + t.height / 2 - 11;
    dot.style.left = sx + 'px'; dot.style.top = sy + 'px';
    document.body.appendChild(dot);
    const mx = (tx - sx) / 2, my = Math.min(ty, sy) - sy - 120;
    dot.animate([
      { transform: 'translate(0,0) scale(1)' },
      { transform: `translate(${mx}px,${my}px) scale(1.3)`, offset: .45 },
      { transform: `translate(${tx - sx}px,${ty - sy}px) scale(.4)`, opacity: .6 }
    ], { duration: 720, easing: 'cubic-bezier(.5,0,.5,1)' }).onfinish = () => dot.remove();
  }

  /* ---------------- toast ---------------- */
  const toastEl = $('[data-toast]'); let tt;
  function toast(html) {
    toastEl.innerHTML = `<i><svg><use href="#i-check"/></svg></i><span>${html}</span>`;
    toastEl.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('is-on'), 2400);
  }

  /* ---------------- subscription builder ---------------- */
  const builder = $('[data-builder]');
  let subQty = 1;
  const calc = () => {
    const c = $('input[name="coffee"]:checked', builder);
    const base = +c.dataset.price * subQty;
    $('[data-was]', builder).textContent = money(base);
    const now = $('[data-now]', builder);
    now.textContent = money(base * .85);
    now.classList.remove('pulse'); void now.offsetWidth; now.classList.add('pulse');
    $('[data-val]', builder).textContent = subQty;
  };
  builder.addEventListener('change', calc);
  $('[data-inc]', builder).addEventListener('click', () => { subQty = Math.min(6, subQty + 1); calc(); });
  $('[data-dec]', builder).addEventListener('click', () => { subQty = Math.max(1, subQty - 1); calc(); });
  builder.addEventListener('submit', e => {
    e.preventDefault();
    const name = $('input[name="coffee"]:checked', builder).value;
    const grind = $('input[name="grind"]:checked', builder).value;
    const freq = $('input[name="freq"]:checked', builder).value;
    const p = PRODUCTS.find(x => x.name === name) || PRODUCTS[0];
    subscribe = true;
    const btn = $('button[type="submit"]', builder);
    flyFrom(btn);
    cart = cart.filter(c => !c.key.startsWith('sub-'));
    addToCart({ key: 'sub-' + p.id, name: name + ' Subscription', sub: `${grind} · every ${freq}`, price: +$('input[name="coffee"]:checked', builder).dataset.price, art: bagFor(p), tint: p.tint, coffee: true });
    cart.find(c => c.key === 'sub-' + p.id).qty = subQty; save(); renderCart();
    toast(`Subscription added · <b>&nbsp;15% off</b>`);
    setTimeout(() => openDrawer('cart'), reduce ? 0 : 700);
  });

  /* ---------------- store locator ---------------- */
  const STORE_NAMES = ['Greenleaf Market', 'FreshWay Grocers', 'Harvest Co-op', 'CityGrocer', 'Green Basket'];
  const STREETS = ['Oak St', 'Market Ave', 'Elm Rd', 'Broadway', 'Cedar Ln'];
  const ROASTS = ['Morning Ember, Dark Hearth', 'Full range', 'Morning Ember, Decaf', 'Dark Hearth, Espresso'];
  const zipForm = $('[data-zip]'), results = $('[data-results]'), map = $('.map'), pins = $$('[data-pin]');
  const search = zip => {
    const seed = [...zip].reduce((a, c) => a * 31 + +c, 7);
    const rnd = k => ((seed * (k + 3) * 9301 + 49297) % 233280) / 233280;
    results.innerHTML = '<div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div>';
    map.classList.remove('is-live');
    setTimeout(() => {
      const list = [0, 1, 2].map(i => ({
        name: STORE_NAMES[(seed + i * 2) % STORE_NAMES.length],
        addr: `${Math.floor(rnd(i) * 900 + 100)} ${STREETS[(seed + i) % STREETS.length]}`,
        dist: (0.4 + i * 1.1 + rnd(i + 5)).toFixed(1),
        stock: ROASTS[(seed + i) % ROASTS.length],
        low: i === 2
      }));
      results.innerHTML = list.map((s, i) => `
        <button type="button" class="store ${i ? '' : 'is-on'}" style="--i:${i}" data-store="${i}">
          <span class="store__n">${i + 1}</span>
          <span class="store__t"><b>${s.name}</b><small>${s.addr} · ${s.stock}</small><span class="store__stock ${s.low ? 'low' : ''}">${s.low ? 'Low stock' : 'In stock'}</span></span>
          <span class="store__d">${s.dist} mi</span>
        </button>`).join('');
      map.classList.add('is-live');
      pins.forEach((p, i) => p.classList.toggle('is-on', i === 0));
    }, reduce ? 0 : 700);
  };
  zipForm.addEventListener('submit', e => {
    e.preventDefault();
    const v = $('input', zipForm).value.trim();
    if (!/^\d{5}$/.test(v)) { zipForm.classList.remove('is-error'); void zipForm.offsetWidth; zipForm.classList.add('is-error'); toast('Please enter a 5-digit ZIP code'); return; }
    search(v);
  });
  $('input', zipForm).addEventListener('input', e => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 5); });
  $('[data-locate]').addEventListener('click', () => { $('input', zipForm).value = '97204'; search('97204'); });
  results.addEventListener('click', e => {
    const s = e.target.closest('[data-store]'); if (!s) return;
    $$('.store', results).forEach(x => x.classList.toggle('is-on', x === s));
    pins.forEach((p, i) => p.classList.toggle('is-on', i === +s.dataset.store));
  });

  /* ---------------- cafés ---------------- */
  const CAFES = [
    { img: '1554118811-1e0d58224f24', alt: 'Inside the Riverside Roastery café', status: 'Open now · until 7 pm' },
    { img: '1600093463592-8e36ae95ef56', alt: 'Plant-filled patio at The Garden Room', status: 'Open now · until 6 pm' },
    { img: '1521017432531-fbd92d768814', alt: 'Bright industrial interior at Market Hall', status: 'Open now · until 8 pm' },
    { img: '1501339847302-ac426a4a7cbb', alt: 'Neon café sign at Old Town Corner', status: 'Opens 6:30 am tomorrow' }
  ];
  CAFES.forEach(c => { const i = new Image(); i.src = `https://images.unsplash.com/photo-${c.img}?auto=format&fit=crop&w=1100&q=65`; });
  const cafeImg = $('[data-cafe-img]'), cafeStatus = $('[data-cafe-status]');
  $$('[data-cafe]').forEach(b => b.addEventListener('click', () => {
    $$('[data-cafe]').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-selected', x === b); });
    const c = CAFES[+b.dataset.cafe];
    cafeImg.classList.add('is-swap');
    setTimeout(() => {
      cafeImg.src = `https://images.unsplash.com/photo-${c.img}?auto=format&fit=crop&w=1100&q=65`; cafeImg.alt = c.alt;
      cafeStatus.textContent = c.status;
      $('.dot').style.background = c.status.startsWith('Open now') ? '#3F9A5A' : '#B9A08A';
      cafeImg.onload = () => cafeImg.classList.remove('is-swap');
      if (cafeImg.complete) cafeImg.classList.remove('is-swap');
    }, reduce ? 0 : 250);
    if (innerWidth < 1024) $('.cafes__stage').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  }));

  /* ---------------- newsletter ---------------- */
  $('[data-news]').addEventListener('submit', e => {
    e.preventDefault(); e.target.reset(); toast('Welcome! Your <b>&nbsp;10% code&nbsp;</b> is on its way');
  });

  /* ---------------- announcement rotator ---------------- */
  const ann = $$('[data-rotator] p'); let ai = 0;
  if (ann.length > 1) setInterval(() => {
    const cur = ann[ai]; ai = (ai + 1) % ann.length; const nx = ann[ai];
    cur.classList.remove('is-on'); cur.classList.add('is-out');
    nx.classList.remove('is-out'); nx.classList.add('is-on');
    setTimeout(() => cur.classList.remove('is-out'), 650);
  }, 4200);

  /* ---------------- marquee (duplicate for loop) ---------------- */
  const mq = $('[data-marquee]');
  if (mq && !reduce) { mq.innerHTML += mq.innerHTML; [...mq.children].slice(mq.children.length / 2).forEach(n => n.setAttribute('aria-hidden', 'true')); }
  const marquee = $('.marquee');
  marquee.addEventListener('touchstart', () => marquee.classList.add('is-touch'), { passive: true });
  marquee.addEventListener('touchend', () => setTimeout(() => marquee.classList.remove('is-touch'), 1500));

  /* ---------------- split headline ---------------- */
  $$('[data-split]').forEach(h => {
    let i = 0;
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(w => {
          if (!w) return;
          if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
          const o = document.createElement('span'); o.className = 'split-w';
          const s = document.createElement('span'); s.textContent = w; s.style.setProperty('--i', i++);
          o.appendChild(s); frag.appendChild(o);
        });
        n.replaceWith(frag);
      } else walk(n);
    });
    walk(h);
  });

  /* ---------------- reveal on scroll ---------------- */
  const groups = new Map();
  $$('.reveal').forEach(el => {
    const p = el.parentElement; const n = groups.get(p) || 0; groups.set(p, n + 1);
    el.style.setProperty('--d', Math.min(n, 6) * 0.08 + 's');
  });
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px', threshold: .12 });
  $$('.reveal').forEach(el => reduce ? el.classList.add('is-in') : io.observe(el));

  /* counters */
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, to = +el.dataset.countTo;
    if (reduce) { el.textContent = to; return; }
    const t0 = performance.now(), dur = 1600;
    const tick = t => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: .6 });
  $$('[data-count-to]').forEach(el => cio.observe(el));

  /* ---------------- header + sticky bar on scroll ---------------- */
  const header = $('#header'), sticky = $('[data-sticky]'), hero = $('.hero'), footer = $('.footer');
  let lastY = scrollY;
  function onScroll() {
    const y = scrollY;
    header.classList.toggle('is-scrolled', y > 10);
    const goingDown = y > lastY && y > 400;
    header.classList.toggle('is-hidden', goingDown && innerWidth < 1024 && !document.querySelector('.is-open'));
    lastY = y;
    const pastHero = hero.getBoundingClientRect().bottom < 80;
    const nearFooter = footer.getBoundingClientRect().top < innerHeight - 40;
    const drawerOpen = !!document.querySelector('.cart.is-open,.menu.is-open');
    sticky.classList.toggle('is-on', pastHero && !nearFooter && !drawerOpen);
  }
  let ticking = false;
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { onScroll(); ticking = false; }); } }, { passive: true });
  onScroll();

  /* ---------------- pointer niceties (desktop only) ---------------- */
  if (hover && !reduce) {
    $$('.btn').forEach(b => b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.setProperty('--mx', (e.clientX - r.left) + 'px'); b.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }));
    $$('.magnetic').forEach(b => {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * .18, y = (e.clientY - r.top - r.height / 2) * .3;
        b.style.transform = `translate(${x}px,${y - 2}px)`;
      });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
    $$('.tilt').forEach(c => {
      c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
      });
      c.addEventListener('pointerleave', () => { c.style.transform = ''; });
    });
  }

  render();
  movePill();
})();
