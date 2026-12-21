/* Ember & Bean — Version 2 interactions (no dependencies) */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const money = n => '$' + n.toFixed(2);
  const img = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=65`;

  /* ---------------- packaging art ---------------- */
  const bag = (p) => {
    const light = ['#FFFDF9', '#F3ECE2', '#EAE0D2'].includes(p.band);
    const t = light ? '#1E130D' : '#FFFDF9';
    const nm = p.label || p.name;
    return `<svg viewBox="0 0 120 170" aria-hidden="true">
      <path d="M12 20h96l5 134a10 10 0 0 1-10 10H17a10 10 0 0 1-10-10Z" fill="${p.body}"/>
      <path d="M12 20h96l5 134a10 10 0 0 1-10 10H17a10 10 0 0 1-10-10Z" fill="url(#g${p.id})"/>
      <rect x="10" y="6" width="100" height="16" rx="3" fill="${p.body}"/><rect x="10" y="6" width="100" height="16" rx="3" fill="#000" opacity=".14"/>
      <rect x="10" y="80" width="100" height="56" fill="${p.band}"/>
      <circle cx="96" cy="38" r="5" fill="none" stroke="${p.dark ? '#fff' : '#000'}" stroke-opacity=".25" stroke-width="1.5"/>
      <path d="M60 40c-6 0-10 6-10 13s4 13 10 13 10-6 10-13-4-13-10-13Z" fill="${p.band}"/><path d="M60 41c-4 6 4 18 0 24" stroke="${p.body}" stroke-width="2" fill="none"/>
      <text x="60" y="96" text-anchor="middle" font-family="Bricolage Grotesque,sans-serif" font-size="6" font-weight="700" letter-spacing="1.8" fill="${t}" opacity=".75">EMBER &amp; BEAN</text>
      <text x="60" y="115" text-anchor="middle" font-family="Instrument Serif,Georgia,serif" font-size="${nm.length > 11 ? 13 : 16}" font-style="italic" fill="${t}">${nm}</text>
      <text x="60" y="128" text-anchor="middle" font-family="Bricolage Grotesque,sans-serif" font-size="5" font-weight="600" letter-spacing="1" fill="${t}" opacity=".7">${(p.roast || 'Blend').toUpperCase()} · 12 OZ</text>
      <defs><linearGradient id="g${p.id}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".25" stop-color="#fff" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs>
    </svg>`;
  };
  const GEAR = {
    grinder: `<svg viewBox="0 0 64 64" class="gear"><path d="M22 10h20l-3 12H25z" fill="#D9C3A5" stroke="#1E130D" stroke-width="2.4" stroke-linejoin="round"/><rect x="18" y="22" width="28" height="32" rx="6" fill="#1E130D"/><circle cx="32" cy="36" r="6" fill="none" stroke="#E0611F" stroke-width="2.4"/><rect x="24" y="48" width="16" height="4" rx="2" fill="#76624F"/></svg>`,
    filters: `<svg viewBox="0 0 64 64" class="gear"><path d="M12 18h40L39 50H25z" fill="#fff" stroke="#1E130D" stroke-width="2.4" stroke-linejoin="round"/><path d="M26 28l6 14 6-14" fill="none" stroke="#E0611F" stroke-width="2.2"/></svg>`,
    mug: `<svg viewBox="0 0 64 64" class="gear"><path d="M14 22h30v18a12 12 0 0 1-12 12h-6a12 12 0 0 1-12-12z" fill="#E0611F" stroke="#1E130D" stroke-width="2.4"/><path d="M44 27h4a7 7 0 0 1 0 14h-5" fill="none" stroke="#1E130D" stroke-width="2.4"/><path d="M24 8c-3 4 3 6 0 10M33 8c-3 4 3 6 0 10" fill="none" stroke="#76624F" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    scale: `<svg viewBox="0 0 64 64" class="gear"><rect x="8" y="30" width="48" height="18" rx="6" fill="#1E130D"/><rect x="16" y="36" width="18" height="7" rx="2" fill="#E0611F"/><circle cx="45" cy="39.5" r="3" fill="#D9C3A5"/><path d="M14 30c0-8 7-12 18-12s18 4 18 12" fill="#D9C3A5" stroke="#1E130D" stroke-width="2.4"/></svg>`
  };

  /* ---------------- catalog ---------------- */
  const SIZES = [{ l: '12 oz', m: 1 }, { l: '2 lb', m: 2.5 }];
  const P = [
    { id: 'morning', name: 'Morning Ember', roast: 'Medium', lv: .5, notes: 'Milk chocolate · caramel · almond', price: 18, rating: 4.9, reviews: 2140, body: '#C99B6D', band: '#1E130D', tint: '#F1DFC8' },
    { id: 'hearth', name: 'Dark Hearth', roast: 'Dark', lv: .92, notes: 'Cocoa · molasses · campfire', price: 18, rating: 4.8, reviews: 1320, body: '#3B2418', band: '#E0611F', tint: '#E4D2BF', dark: true, badge: 'Bold' },
    { id: 'yirg', name: 'Ethiopia Yirgacheffe', label: 'Ethiopia', roast: 'Light', lv: .1, notes: 'Jasmine · bergamot · lemon', price: 22, rating: 4.9, reviews: 860, body: '#EAD9BF', band: '#7A4126', tint: '#F6EBDD', badge: 'New harvest', accent: true },
    { id: 'huila', name: 'Colombia Huila', label: 'Colombia', roast: 'Medium', lv: .45, notes: 'Red apple · panela · cocoa nib', price: 20, rating: 4.8, reviews: 640, body: '#7A4126', band: '#F3ECE2', tint: '#EFD7C2', dark: true },
    { id: 'espresso', name: 'Hearthstone Espresso', label: 'Hearthstone', roast: 'Dark', lv: .78, notes: 'Dark chocolate · cherry · syrupy', price: 19, rating: 4.9, reviews: 1105, body: '#1E130D', band: '#D9C3A5', tint: '#E8DACB', dark: true },
    { id: 'decaf', name: 'Nightcap Decaf', label: 'Nightcap', roast: 'Decaf', lv: .6, notes: 'Swiss Water® · fudge · hazelnut', price: 19, rating: 4.7, reviews: 512, body: '#6E5A4A', band: '#FFFDF9', tint: '#ECE3D8', dark: true }
  ];
  const B = [
    { id: 'trio', name: 'Discovery Trio', notes: '3 × 4 oz of our most-loved roasts', price: 29, was: 36, rating: 4.9, reviews: 930, badge: 'Save 20%', accent: true, bags: ['morning', 'yirg', 'hearth'], tint: '#F1DFC8' },
    { id: 'pourkit', name: 'Pour-Over Starter Kit', notes: 'Dripper, 100 filters + Morning Ember', price: 49, was: 58, rating: 4.8, reviews: 410, bags: ['morning'], gear: 'filters', tint: '#EAE0D2' },
    { id: 'esppack', name: 'Espresso Lovers Pack', notes: '2 × 12 oz espresso-ready roasts', price: 34, was: 38, rating: 4.9, reviews: 288, bags: ['espresso', 'hearth'], tint: '#E4D2BF' },
    { id: 'gift', name: 'The Gift Box', notes: '3 × 12 oz + stoneware mug, gift-wrapped', price: 69, was: 82, rating: 5.0, reviews: 196, badge: 'Giftable', bags: ['huila', 'morning', 'decaf'], tint: '#F6EBDD' }
  ];
  const U = [
    { id: 'u-filters', name: 'Paper Filters ×100', sub: 'Unbleached', price: 8, art: 'filters' },
    { id: 'u-mug', name: 'Stoneware Mug', sub: '12 oz, handmade', price: 24, art: 'mug' },
    { id: 'u-scale', name: 'Brew Scale', sub: 'With timer', price: 32, art: 'scale' },
    { id: 'u-grinder', name: 'Burr Grinder', sub: '40 settings', price: 89, art: 'grinder' }
  ];
  const byId = id => P.find(p => p.id === id);

  /* hero + featured art */
  $('[data-hero-bag]').innerHTML = bag(P[0]);
  $('[data-feat-bag]').innerHTML = bag(P[0]);

  /* ---------------- product rail ---------------- */
  const track = $('[data-products]');
  const star = '<svg><use href="#i-star"/></svg>';
  const fab = n => `<button class="pc__fab" type="button" data-add aria-label="Add ${n} to bag"><svg><use href="#i-plus"/></svg><span>Add</span></button>`;
  const coffee = (p, i) => `
    <article class="pc" style="--i:${i}" data-id="${p.id}">
      <div class="pc__media" style="--tint:${p.tint}">
        ${p.badge ? `<span class="tag ${p.accent ? 'tag--accent' : ''}">${p.badge}</span>` : ''}
        <div class="pc__bag">${bag(p)}</div>${fab(p.name)}
      </div>
      <div class="pc__body">
        <div class="pc__meta"><span>${p.roast} roast</span><span>${star}${p.rating} (${p.reviews.toLocaleString()})</span></div>
        <h3>${p.name}</h3>
        <p class="pc__notes">${p.notes}</p>
        <div class="roastbar"><i style="--lv:${p.lv}"></i>Light → Dark</div>
        <div class="pc__row">
          <span class="pc__price" data-price>${money(p.price)}</span>
          <div class="pc__sizes" role="group" aria-label="Size">${SIZES.map((s, k) => `<button type="button" class="${k ? '' : 'is-on'}" data-size="${k}">${s.l}</button>`).join('')}</div>
        </div>
      </div>
    </article>`;
  const bundle = (b, i) => `
    <article class="pc" style="--i:${i}" data-id="${b.id}" data-bundle>
      <div class="pc__media" style="--tint:${b.tint}">
        ${b.badge ? `<span class="tag ${b.accent ? 'tag--accent' : ''}">${b.badge}</span>` : ''}
        <div class="pc__stack">${b.bags.map(id => bag(byId(id))).join('')}${b.gear ? GEAR[b.gear] : ''}</div>${fab(b.name)}
      </div>
      <div class="pc__body">
        <div class="pc__meta"><span>Bundle</span><span>${star}${b.rating.toFixed(1)} (${b.reviews})</span></div>
        <h3>${b.name}</h3>
        <p class="pc__notes">${b.notes}</p>
        <div class="pc__row"><span class="pc__price">${money(b.price)}<s>${money(b.was)}</s></span><span class="tag" style="background:var(--accent-soft);color:var(--accent-d)">Save ${money(b.was - b.price)}</span></div>
      </div>
    </article>`;
  let tab = 'best';
  const render = () => {
    track.innerHTML = tab === 'best' ? P.slice(1).concat(P[0]).map(coffee).join('') : B.map(bundle).join('');
    $('[data-total]').textContent = String(track.children.length).padStart(2, '0');
    track.scrollLeft = 0; railUI();
  };
  const segBtns = $$('[data-tab]'), segPill = $('.seg__pill');
  const movePill = () => { const on = $('[data-tab].is-on'); segPill.style.width = on.offsetWidth + 'px'; segPill.style.transform = `translateX(${on.offsetLeft - 5}px)`; };
  segBtns.forEach(b => b.addEventListener('click', () => {
    segBtns.forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-selected', x === b); });
    tab = b.dataset.tab; movePill(); render();
  }));

  const bar = $('[data-progress]'), prev = $('[data-prev]'), next = $('[data-next]'), idx = $('[data-idx]');
  function railUI() {
    const max = track.scrollWidth - track.clientWidth, r = track.clientWidth / track.scrollWidth;
    const p = max > 0 ? track.scrollLeft / max : 0;
    bar.style.width = Math.min(100, r * 100) + '%';
    bar.style.transform = `translateX(${p * (1 / Math.min(1, r) - 1) * 100}%)`;
    prev.disabled = track.scrollLeft < 4; next.disabled = track.scrollLeft > max - 4;
    const c = track.children[0]; if (c) idx.textContent = String(Math.min(track.children.length, Math.round(track.scrollLeft / (c.offsetWidth + 12)) + 1)).padStart(2, '0');
  }
  track.addEventListener('scroll', () => requestAnimationFrame(railUI), { passive: true });
  addEventListener('resize', () => { railUI(); movePill(); });
  const step = d => { const c = track.children[0]; track.scrollBy({ left: d * (c ? c.offsetWidth + 16 : 300), behavior: reduce ? 'auto' : 'smooth' }); };
  prev.addEventListener('click', () => step(-1)); next.addEventListener('click', () => step(1));

  track.addEventListener('click', e => {
    const card = e.target.closest('.pc'); if (!card) return;
    const sz = e.target.closest('[data-size]');
    if (sz) {
      $$('[data-size]', card).forEach(b => b.classList.toggle('is-on', b === sz));
      $('[data-price]', card).textContent = money(byId(card.dataset.id).price * SIZES[+sz.dataset.size].m);
      return;
    }
    const a = e.target.closest('[data-add]'); if (!a || a.classList.contains('is-added')) return;
    let it;
    if (card.dataset.bundle) { const b = B.find(x => x.id === card.dataset.id); it = { key: b.id, name: b.name, sub: 'Bundle', price: b.price, art: bag(byId(b.bags[0])), tint: b.tint, coffee: true }; }
    else { const p = byId(card.dataset.id), k = +($('[data-size].is-on', card)?.dataset.size || 0); it = { key: p.id + k, name: p.name, sub: `${SIZES[k].l} · Whole bean`, price: p.price * SIZES[k].m, art: bag(p), tint: p.tint, coffee: true }; }
    a.classList.add('is-added'); $('span', a).textContent = 'Added';
    setTimeout(() => { a.classList.remove('is-added'); $('span', a).textContent = 'Add'; }, 1600);
    added(it, a, $('.pc__bag svg, .pc__stack svg', card));
  });
  track.addEventListener('pointerdown', e => { const c = e.target.closest('.pc'); if (!c || e.pointerType === 'mouse') return; c.classList.add('is-tap'); setTimeout(() => c.classList.remove('is-tap'), 260); });

  /* quick adds (hero + featured + empty cart) */
  const quick = (id, el) => { const p = byId(id); added({ key: p.id + '0', name: p.name, sub: '12 oz · Whole bean', price: p.price, art: bag(p), tint: p.tint, coffee: true }, el, el.closest('[data-hero-prod],[data-feat]')?.querySelector('svg')); };
  $$('[data-quick]').forEach(b => b.addEventListener('click', () => { b.classList.add('is-added'); setTimeout(() => b.classList.remove('is-added'), 1400); quick(b.dataset.quick, b); }));
  $('[data-add-id]').addEventListener('click', e => {
    const b = e.currentTarget; if (b.classList.contains('is-added')) return;
    b.classList.add('is-added'); setTimeout(() => b.classList.remove('is-added'), 1600); quick('morning', b);
  });

  /* ---------------- cart ---------------- */
  const FREE = 35; let cart = [], subscribe = false;
  try { cart = JSON.parse(sessionStorage.getItem('eb2-cart')) || []; } catch (_) { }
  const save = () => { try { sessionStorage.setItem('eb2-cart', JSON.stringify(cart)); } catch (_) { } };
  const linesEl = $('[data-items]');
  function added(it, from, art) {
    const ex = cart.find(c => c.key === it.key); ex ? ex.qty++ : cart.push({ ...it, qty: 1 });
    save(); fly(from, art); renderCart(it.key);
    toast(`<b>${it.name}</b>&nbsp;added to your bag`);
    setTimeout(() => open('cart'), reduce ? 0 : 800);
  }
  function renderCart(fresh) {
    const n = cart.reduce((a, c) => a + c.qty, 0);
    $$('[data-count]').forEach(c => c.textContent = n);
    $('[data-count-label]').textContent = n;
    if (fresh) [$('.bag-pill'), $('.dock__bag')].forEach(b => { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); });
    linesEl.innerHTML = cart.map(c => `
      <li data-key="${c.key}" ${c.key === fresh ? '' : 'style="animation:none"'}>
        <div class="ln__img" style="--tint:${c.tint || '#F3ECE2'}">${c.art}</div>
        <div class="ln__t"><b>${c.name}</b><small>${c.sub}${subscribe && c.coffee ? ' · every 3 wks' : ''}</small>
          <div class="qty"><button type="button" aria-label="Decrease" data-q="-1"><svg><use href="#i-minus"/></svg></button><output>${c.qty}</output><button type="button" aria-label="Increase" data-q="1"><svg><use href="#i-plus"/></svg></button></div>
        </div>
        <div class="ln__r"><b>${money(c.price * c.qty * (subscribe && c.coffee ? .85 : 1))}</b><button class="ln__rm" type="button" data-rm>Remove</button></div>
      </li>`).join('');
    const gross = cart.reduce((a, c) => a + c.price * c.qty, 0);
    const cof = cart.filter(c => c.coffee).reduce((a, c) => a + c.price * c.qty, 0);
    const saving = subscribe ? cof * .15 : 0, total = gross - saving;
    $('[data-empty]').hidden = n > 0;
    $('[data-subup]').hidden = cof === 0;
    $('[data-subup-save]').textContent = money(cof * .15);
    $('[data-subup-toggle]').checked = subscribe;
    $('[data-subtotal]').textContent = money(total);
    $('[data-save-row]').hidden = !saving;
    $('[data-save]').textContent = '−' + money(saving);
    const free = n > 0 && (subscribe || total >= FREE);
    $('[data-ship-bar]').style.width = (free ? 100 : Math.min(100, total / FREE * 100)) + '%';
    $('.meter').classList.toggle('free', free);
    $('[data-ship-msg]').innerHTML = !n ? 'Free shipping on orders over <b>$35</b>' : free ? 'Nice! You\'ve unlocked <b>free shipping</b>' : `Add <b>${money(FREE - total)}</b> more for free shipping`;
    $('[data-upsells]').innerHTML = U.filter(u => !cart.some(c => c.key === u.id)).map(u => `
      <div class="up" data-up="${u.id}"><div class="up__img">${GEAR[u.art]}</div><b>${u.name}</b><small>${u.sub}</small>
      <div class="up__ft"><span>${money(u.price)}</span><button class="up__add" type="button" aria-label="Add ${u.name}"><svg><use href="#i-plus"/></svg>Add</button></div></div>`).join('')
      || '<p style="color:var(--muted);font-size:14px;grid-column:1/-1">You have everything for the perfect cup.</p>';
  }
  linesEl.addEventListener('click', e => {
    const li = e.target.closest('li'); if (!li) return; const it = cart.find(c => c.key === li.dataset.key);
    const rm = () => { li.classList.add('out'); setTimeout(() => { cart = cart.filter(c => c !== it); save(); renderCart(); }, reduce ? 0 : 320); };
    const q = e.target.closest('[data-q]');
    if (q) { it.qty += +q.dataset.q; if (it.qty < 1) { it.qty = 1; rm(); } else { save(); renderCart(); } }
    if (e.target.closest('[data-rm]')) rm();
  });
  $('[data-upsells]').addEventListener('click', e => {
    const b = e.target.closest('.up__add'); if (!b) return;
    const u = U.find(x => x.id === b.closest('[data-up]').dataset.up);
    b.classList.add('ok'); b.innerHTML = '<svg><use href="#i-check"/></svg>Added';
    setTimeout(() => { const ex = cart.find(c => c.key === u.id); ex ? ex.qty++ : cart.push({ key: u.id, name: u.name, sub: u.sub, price: u.price, art: GEAR[u.art], tint: '#F3ECE2', qty: 1 }); save(); renderCart(u.id); toast(`<b>${u.name}</b>&nbsp;added`); }, reduce ? 0 : 400);
  });
  $('[data-subup-toggle]').addEventListener('change', e => { subscribe = e.target.checked; renderCart(); if (subscribe) toast('Subscribed. You save <b>&nbsp;15%</b>'); });
  $('.checkout').addEventListener('click', () => toast(cart.length ? 'Design concept: checkout comes next' : 'Your bag is empty'));
  renderCart();

  /* ---------------- overlays ---------------- */
  const veil = $('[data-veil]'); let last;
  function open(id) {
    const d = document.getElementById(id); if (!d || d.classList.contains('is-open')) return;
    last = document.activeElement;
    $$('.menu.is-open,.cart.is-open').forEach(x => shut(x, true));
    d.classList.add('is-open'); d.setAttribute('aria-hidden', 'false');
    if (id === 'cart') veil.classList.add('on');
    document.body.style.overflow = 'hidden'; dock.classList.remove('on');
    setTimeout(() => $('[data-close]', d)?.focus({ preventScroll: true }), 350);
  }
  function shut(d, keep) {
    d.classList.remove('is-open'); d.setAttribute('aria-hidden', 'true');
    if (!keep) { veil.classList.remove('on'); document.body.style.overflow = ''; last?.focus?.({ preventScroll: true }); onScroll(); }
  }
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); open(o.dataset.open); return; }
    const c = e.target.closest('[data-close]'); if (c) { const d = c.closest('.menu,.cart'); if (d) shut(d); }
  });
  veil.addEventListener('click', () => $$('.cart.is-open').forEach(d => shut(d)));
  addEventListener('keydown', e => { if (e.key === 'Escape') $$('.menu.is-open,.cart.is-open').forEach(d => shut(d)); });

  /* fly a mini bag into the bag button */
  function fly(from, art) {
    if (reduce || !from) return;
    const tgt = [$('.dock.on .dock__bag'), $('.bag-pill')].find(Boolean).getBoundingClientRect();
    const s = from.getBoundingClientRect();
    const el = document.createElement('div'); el.className = 'fly';
    el.innerHTML = art ? art.outerHTML : bag(P[0]);
    el.style.left = s.left + s.width / 2 - 22 + 'px'; el.style.top = s.top + s.height / 2 - 30 + 'px';
    document.body.appendChild(el);
    const dx = tgt.left + tgt.width / 2 - (s.left + s.width / 2), dy = tgt.top + tgt.height / 2 - (s.top + s.height / 2);
    el.animate([
      { transform: 'translate(0,0) scale(.6) rotate(0)', opacity: 0 },
      { transform: `translate(${dx * .4}px,${Math.min(dy, 0) * .5 - 90}px) scale(1.15) rotate(-14deg)`, opacity: 1, offset: .4 },
      { transform: `translate(${dx}px,${dy}px) scale(.25) rotate(20deg)`, opacity: .4 }
    ], { duration: 800, easing: 'cubic-bezier(.5,0,.4,1)' }).onfinish = () => el.remove();
  }

  /* toast */
  const tEl = $('[data-toast]'); let tt;
  function toast(h) { tEl.innerHTML = `<i><svg><use href="#i-check"/></svg></i><span>${h}</span>`; tEl.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => tEl.classList.remove('on'), 2400); }

  /* ---------------- subscription ticket ---------------- */
  const tk = $('[data-builder]');
  const SUBS = [P[0], P[1], { ...P[2], name: "Roaster's Choice", label: 'Choice', id: 'choice', price: 20 }];
  $('[data-pick]', tk).innerHTML = SUBS.map((p, i) => `<label><input type="radio" name="coffee" value="${i}" ${i ? '' : 'checked'}><span>${bag(p)}${p.name}</span></label>`).join('');
  let sq = 1;
  const freq = $('[data-freq]', tk);
  const calc = () => {
    const p = SUBS[+$('input[name="coffee"]:checked', tk).value];
    const w = +freq.value, base = p.price * sq;
    freq.style.setProperty('--p', ((w - 1) / 5 * 100) + '%');
    $('[data-freq-out]', tk).textContent = w === 1 ? 'week' : `${w} weeks`;
    $('[data-was]', tk).textContent = money(base);
    const now = $('[data-now]', tk); now.textContent = money(base * .85); now.classList.remove('pop'); void now.offsetWidth; now.classList.add('pop');
    $('[data-year]', tk).textContent = `save $${Math.round(base * .15 * 52 / w)}/yr`;
    $('[data-val]', tk).textContent = sq;
  };
  tk.addEventListener('input', calc);
  $('[data-inc]', tk).addEventListener('click', () => { sq = Math.min(6, sq + 1); calc(); });
  $('[data-dec]', tk).addEventListener('click', () => { sq = Math.max(1, sq - 1); calc(); });
  tk.addEventListener('submit', e => {
    e.preventDefault();
    const p = SUBS[+$('input[name="coffee"]:checked', tk).value], w = +freq.value, g = $('input[name="grind"]:checked', tk).value;
    subscribe = true;
    cart = cart.filter(c => !c.key.startsWith('sub-'));
    cart.push({ key: 'sub-' + p.id, name: p.name + ' subscription', sub: `${g} · every ${w === 1 ? 'week' : w + ' wks'}`, price: p.price, art: bag(p), tint: p.tint, coffee: true, qty: sq });
    save(); fly($('button[type="submit"]', tk), $('input:checked + span svg', tk)); renderCart('sub-' + p.id);
    toast('Subscription added, <b>&nbsp;15% off</b>');
    setTimeout(() => open('cart'), reduce ? 0 : 800);
  });
  calc();

  /* ---------------- store locator ---------------- */
  const map = $('.dotmap'), msvg = $('[data-dotmap]'), pins = $$('.dotmap__pin');
  // dotted map generated from a rough blob shape
  (() => {
    let s = '';
    for (let y = 10; y < 320; y += 14) for (let x = 10; x < 600; x += 14) {
      const nx = (x - 300) / 290, ny = (y - 165) / 150;
      const blob = nx * nx + ny * ny * 1.4 + .25 * Math.sin(x / 40) * Math.cos(y / 30);
      if (blob < 1) s += `<circle cx="${x}" cy="${y}" r="${blob < .35 ? 3.2 : 2.6}" ${((x * 7 + y * 3) % 11 === 0) ? 'class="hot"' : ''}/>`;
    }
    msvg.innerHTML = s;
  })();
  const NAMES = ['Greenleaf Market', 'FreshWay Grocers', 'Harvest Co-op', 'CityGrocer', 'Green Basket'];
  const ST = ['Oak St', 'Market Ave', 'Elm Rd', 'Broadway', 'Cedar Ln'];
  const STOCK = ['Morning Ember, Dark Hearth', 'Full range', 'Morning Ember, Decaf', 'Espresso, Dark Hearth'];
  const zf = $('[data-zip]'), res = $('[data-results]');
  const find = zip => {
    const seed = [...zip].reduce((a, c) => a * 31 + +c, 7);
    const r = k => ((seed * (k + 3) * 9301 + 49297) % 233280) / 233280;
    res.innerHTML = '<div class="sk"></div><div class="sk"></div><div class="sk"></div>'; map.classList.remove('live');
    setTimeout(() => {
      res.innerHTML = [0, 1, 2].map(i => `
        <button type="button" class="st ${i ? '' : 'on'}" style="--i:${i}" data-st="${i}">
          <span class="st__n">${i + 1}</span><b>${NAMES[(seed + i * 2) % 5]}</b>
          <span class="st__d">${(0.4 + i * 1.1 + r(i + 5)).toFixed(1)} mi<em class="${i === 2 ? 'low' : ''}">${i === 2 ? 'Low stock' : 'In stock'}</em></span>
          <small>${Math.floor(r(i) * 900 + 100)} ${ST[(seed + i) % 5]} · ${STOCK[(seed + i) % 4]}</small>
        </button>`).join('');
      map.classList.add('live'); pins.forEach((p, i) => p.classList.toggle('on', i === 0));
    }, reduce ? 0 : 700);
  };
  zf.addEventListener('submit', e => {
    e.preventDefault(); const v = $('input', zf).value.trim();
    if (!/^\d{5}$/.test(v)) { zf.classList.remove('shake'); void zf.offsetWidth; zf.classList.add('shake'); toast('Please enter a 5-digit ZIP code'); return; }
    find(v);
  });
  $('input', zf).addEventListener('input', e => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 5); });
  $('[data-locate]').addEventListener('click', () => { $('input', zf).value = '97204'; find('97204'); });
  res.addEventListener('click', e => { const s = e.target.closest('[data-st]'); if (!s) return; $$('.st', res).forEach(x => x.classList.toggle('on', x === s)); pins.forEach((p, i) => p.classList.toggle('on', i === +s.dataset.st)); });

  /* ---------------- paths accordion (desktop hover) ---------------- */
  const acc = $$('.acc__item');
  acc.forEach(a => {
    const on = () => acc.forEach(x => x.classList.toggle('is-open', x === a));
    a.addEventListener('mouseenter', () => { if (innerWidth >= 1024) on(); });
    a.addEventListener('focus', on);
  });

  /* ---------------- brew guides ---------------- */
  const BREW = [
    { t: 'The 4-minute pour-over', img: '1545665225-b23b99e4d45e', time: '4:00', ratio: '1:16', grind: 'Medium-fine', temp: '200°F', dur: '4 min', best: 'Ethiopia Yirgacheffe', steps: ['Rinse the filter with hot water and discard it.', 'Add 22 g coffee and bloom with 50 g water for 40 seconds.', 'Pour slowly in circles to 350 g by 2:30.', 'Let it drain and enjoy by 4:00.'] },
    { t: 'Dial in your espresso', img: '1511920170033-f8396924c348', time: '0:28', ratio: '1:2', grind: 'Fine', temp: '200°F', dur: '28 sec', best: 'Hearthstone Espresso', steps: ['Dose 18 g into a clean, dry basket.', 'Distribute evenly and tamp level.', 'Pull 36 g of espresso in 26 to 30 seconds.', 'Taste: sour means grind finer, bitter means coarser.'] },
    { t: 'Overnight cold brew', img: '1461023058943-07fcbe16d735', time: '12:00', ratio: '1:8', grind: 'Coarse', temp: 'Cold', dur: '12 hr', best: 'Dark Hearth', steps: ['Mix 100 g coarse coffee with 800 g cold water.', 'Stir, cover and steep in the fridge for 12 hours.', 'Strain through a paper filter.', 'Serve over ice, diluted 1:1 with water or milk.'] },
    { t: 'Big-batch Chemex', img: '1442512595331-e89e73853f31', time: '5:00', ratio: '1:15', grind: 'Medium-coarse', temp: '202°F', dur: '5 min', best: 'Morning Ember', steps: ['Rinse the thick filter, triple layer to the spout.', 'Add 42 g coffee, bloom with 90 g water for 45 sec.', 'Pour in stages to 630 g by 3:30.', 'Drain, swirl and serve by 5:00.'] }
  ];
  const bImg = $('[data-brew-img]');
  const setBrew = i => {
    const b = BREW[i];
    bImg.classList.add('swap');
    setTimeout(() => { bImg.src = img(b.img, 900); bImg.alt = b.t; const done = () => bImg.classList.remove('swap'); bImg.onload = done; if (bImg.complete) done(); }, reduce ? 0 : 220);
    $('[data-brew-title]').textContent = b.t; $('[data-brew-time]').textContent = b.time; $('[data-brew-best]').textContent = b.best;
    $('[data-b="ratio"]').textContent = b.ratio; $('[data-b="grind"]').textContent = b.grind; $('[data-b="temp"]').textContent = b.temp; $('[data-b="time"]').textContent = b.dur;
    $('[data-brew-steps]').innerHTML = b.steps.map((s, k) => `<li style="--i:${k}">${s}</li>`).join('');
  };
  BREW.forEach(b => { const i = new Image(); i.src = img(b.img, 900); });
  $$('[data-method]').forEach(m => m.addEventListener('click', () => {
    $$('[data-method]').forEach(x => { x.classList.toggle('is-on', x === m); x.setAttribute('aria-selected', x === m); });
    setBrew(+m.dataset.method);
  }));
  setBrew(0);

  /* ---------------- hero rotating word ---------------- */
  const rot = $$('[data-rot] b'); let ri = 0;
  if (!reduce) setInterval(() => {
    const c = rot[ri]; ri = (ri + 1) % rot.length; const n = rot[ri];
    c.classList.remove('is-on'); c.classList.add('is-out'); n.classList.remove('is-out'); n.classList.add('is-on');
    setTimeout(() => c.classList.remove('is-out'), 800);
  }, 2600);

  /* ---------------- story: word light-up + steps ---------------- */
  const big = $('[data-words]');
  big.innerHTML = big.textContent.split(' ').map(w => `<span class="w">${w}</span>`).join(' ');
  const words = $$('.w', big);
  const steps = $$('[data-step]'), simgs = $$('[data-story-img]'), year = $('[data-story-year]');
  const sio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const i = +e.target.dataset.step;
    steps.forEach((s, k) => s.classList.toggle('on', k === i));
    simgs.forEach((s, k) => s.classList.toggle('is-on', k === i));
    year.textContent = $('.step__y', e.target).textContent;
  }), { rootMargin: '-45% 0px -45% 0px' });
  steps.forEach(s => sio.observe(s));
  steps[0].classList.add('on');

  /* ---------------- footer wordmark letters ---------------- */
  const word = $('[data-word]');
  word.innerHTML = [...'Ember&Bean'].map((c, i) => `<span class="ch${c === '&' ? ' amp' : ''}" style="--i:${i}">${c === '&' ? '&amp;' : c}</span>`).join('');

  /* ---------------- reveal ---------------- */
  const groups = new Map();
  $$('.rv').forEach(el => { const p = el.parentElement, n = groups.get(p) || 0; groups.set(p, n + 1); el.style.setProperty('--d', Math.min(n, 6) * .08 + 's'); });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .1 });
  [...$$('.rv'), $('.feat'), $('.rcard--score'), word].forEach(el => reduce ? el.classList.add('in') : io.observe(el));

  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, to = +el.dataset.countTo; if (reduce) { el.textContent = to; return; }
    const t0 = performance.now(); const tick = t => { const k = Math.min(1, (t - t0) / 1500); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick);
  }), { threshold: .6 });
  $$('[data-count-to]').forEach(el => cio.observe(el));

  /* ---------------- scroll: header, dock, parallax, words ---------------- */
  const hdr = $('#hdr'), dock = $('[data-dock]'), hero = $('.hero'), foot = $('.foot'), par = $('[data-parallax]');
  let lastY = scrollY;
  function onScroll() {
    const y = scrollY, vh = innerHeight;
    hdr.classList.toggle('is-hidden', y > lastY && y > 500 && !$('.is-open'));
    lastY = y;
    const anyOpen = !!$('.cart.is-open,.menu.is-open');
    dock.classList.toggle('on', hero.getBoundingClientRect().bottom < 60 && foot.getBoundingClientRect().top > vh - 20 && !anyOpen);
    if (!reduce) {
      const r = par.parentElement.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) par.style.transform = `translateY(${(r.top + r.height / 2 - vh / 2) * -0.08}px)`;
      const br = big.getBoundingClientRect();
      if (br.top < vh && br.bottom > 0) {
        const p = Math.min(1, Math.max(0, (vh * .85 - br.top) / (br.height + vh * .35)));
        const lit = Math.round(p * words.length);
        words.forEach((w, i) => w.classList.toggle('lit', i < lit));
      }
    }
  }
  let tick = false;
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(() => { onScroll(); tick = false; }); } }, { passive: true });
  if (reduce) words.forEach(w => w.classList.add('lit'));

  /* ---------------- desktop niceties ---------------- */
  if (fine && !reduce) {
    const cur = $('.cursor'); let cx = 0, cy = 0, tx = 0, ty = 0;
    addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; }, { passive: true });
    const loop = () => { cx += (tx - cx) * .2; cy += (ty - cy) * .2; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); }; loop();
    $$('[data-cursor]').forEach(el => { el.addEventListener('mouseenter', () => cur.classList.add('is-big')); el.addEventListener('mouseleave', () => cur.classList.remove('is-big')); });
    // nav ink follows hover
    const nav = $('.hdr__nav'), ink = $('.hdr__ink');
    $$('a', nav).forEach(a => a.addEventListener('mouseenter', () => { ink.style.width = a.offsetWidth + 'px'; ink.style.transform = `translateX(${a.offsetLeft}px)`; }));
    // magnetic CTAs
    $$('.btn--lg,.qadd,.newsx__b').forEach(b => {
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .15}px,${(e.clientY - r.top - r.height / 2) * .25}px)`; });
      b.addEventListener('pointerleave', () => b.style.transform = '');
    });
  }

  /* ---------------- boot ---------------- */
  render();
  const boot = () => {
    document.body.classList.remove('is-loading');
    setTimeout(() => hero.classList.add('in'), reduce ? 0 : 350);
    movePill(); onScroll();
  };
  if (reduce) boot();
  else { const t0 = performance.now(); addEventListener('load', () => setTimeout(boot, Math.max(0, 900 - (performance.now() - t0)))); setTimeout(boot, 2500); }
  document.fonts && document.fonts.ready.then(movePill);
})();
