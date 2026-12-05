/* ThermaSeat homepage concept — vanilla JS, no build step */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);

  /* ---------- Catalog (real products & prices from thermaseat.com) ---------- */
  const SW = { realtree: 'Realtree', mossy: 'Mossy Oak', blaze: 'Blaze Orange', black: 'Black', coyote: 'Coyote', green: 'Green', navy: 'Navy' };
  const P = {
    s2:       { name: 'S2 Self-Support Hunting Seat', price: 63.99, img: 's2-realtree', cat: 'Hunting · Self-support', badge: ['Best seller', 'orange'], sw: ['realtree', 'mossy', 'black', 'coyote'], blurb: 'Full back support that folds flat for the walk in.' },
    dwedge:   { name: 'D-Wedge Supreme Ergonomic Cushion', price: 75.29, from: true, img: 'dwedge', cat: 'Hunting · Camping', badge: ['Max comfort'], sw: ['mossy', 'realtree'], blurb: 'Our most cushioned self-support seat for all-day sits.' },
    spin:     { name: 'Spin Seat 360 Silent Swivel', price: 32.00, img: 'spin-seat', cat: 'Fishing · Bucket seat', badge: ['Fits 5-gal buckets', 'light'], sw: ['black', 'mossy', 'realtree', 'coyote'], blurb: 'Turns any 5-gallon bucket into a silent swivel seat.' },
    heat:     { name: 'Heat-A-Seat Self-Warming Cushion', price: 10.99, img: 'heat-a-seat', cat: 'Cushion · All-purpose', badge: ['Under $15', 'light'], sw: ['blaze', 'realtree', 'mossy', 'green', 'coyote'], blurb: 'Pocket-sized warmth that clips to your pack.' },
    s3:       { name: 'S3 Self-Support Stadium Seat', price: 49.99, img: 's3-black', cat: 'Stadium · Bleachers', badge: ['New'], sw: ['black'], blurb: 'Slim high-back seat that hooks onto any bleacher.' },
    e2:       { name: 'E-Series 2" Infusion Seat', price: 49.99, img: 'e-series-2', cat: 'Hunting · Turkey', badge: ['New', 'orange'], sw: ['mossy', 'realtree'], blurb: 'Plush 2" foam with a built-in gear pouch.' },
    ebucket:  { name: 'E-Series 3" Bucket Seat', price: 44.99, img: 'e-series-bucket', cat: 'Fishing · Ice fishing', badge: ['New'], sw: ['black'], blurb: 'Thick 3" lid seat with a storage pocket.' },
    tree3:    { name: '3-Inch Universal Tree Stand Seat', price: 62.00, img: 'tree-seat-3in', cat: 'Hunting · Tree stand', sw: ['realtree'], blurb: 'Quiet, waterproof replacement for any stand.' },
    predator: { name: 'Predator XT Hunting Cushion', price: 14.99, img: 'predator-xt', cat: 'Hunting · Cushion', sw: ['realtree', 'mossy'], blurb: 'Clip-on cushion for hunters on the move.' },
    fcush:    { name: 'Quick-Dry Fishing Cushion', price: 9.49, img: 'fishing-cushion', cat: 'Fishing · Cushion', sw: ['black'], blurb: 'Waterproof, quick-dry and easy to carry.' },
    cmate:    { name: 'Cushion Mate Multi-Purpose Pad', price: 8.99, img: 'cushion-mate', cat: 'Stadium · Garage', sw: ['navy', 'green', 'black'], blurb: 'Grab-and-go pad for bleachers and workbenches.' },
    wedge:    { name: 'Self-Support Wedge Seat', price: 41.00, img: 'wedge-ss', cat: 'Hunting · Camping', sw: ['mossy', 'realtree'], blurb: 'Wedge-shaped comfort with a built-in backrest.' },
    s3fish:   { name: 'S3 High-Back Fishing & Camping Seat', price: 49.99, img: 's3-black', cat: 'Fishing · Camping', sw: ['black'], blurb: 'High-back support on the dock or at the campsite.' },
    s2s:      { name: 'S2 Self-Support Stadium Seat', price: 63.99, img: 's2-coyote', cat: 'Stadium · Bleachers', sw: ['coyote', 'black'], blurb: 'Premium back support for long tournaments.' },
    hybrid:   { name: 'Hybrid RX High-Density Seat', price: 99.99, img: 'hybrid-rx', cat: 'Hunting · Tree stand', sw: ['mossy'], blurb: 'High-density foam for serious sits.' },
    infusion: { name: 'Infusion Comfort Cushion', price: 39.99, img: 'infusion', cat: 'All-weather cushion', sw: ['realtree', 'mossy'], blurb: 'All-weather comfort with a carry clip.' },
    mat:      { name: 'Treestand Therm-A-Mat', price: 18.00, img: 'therm-a-mat', cat: 'For your feet', sw: ['mossy'], blurb: 'Insulates your boots from a frozen stand.' },
    kneel:    { name: 'Kneeling Pad', price: 7.00, img: 'kneeling-pad', cat: 'Fishing · Garden', sw: ['black'], blurb: 'Saves your knees on ice, docks and garden beds.' },
    hookm:    { name: 'Hook-M Universal Gear Hook', price: 2.99, img: 'hook-m', cat: 'Accessory', sw: [], blurb: 'Hang your gear anywhere.' },
    bodymat:  { name: 'Insulated Body Mat', price: 21.00, img: 'body-mat', cat: 'Camping · Garage', sw: ['black'], blurb: 'Roll-out insulation from the cold ground.' },
  };
  Object.entries(P).forEach(([id, p]) => { p.id = id; p.src = `images/p-${p.img}.webp`; });

  const LISTS = {
    all: ['s2', 'dwedge', 'spin', 'heat', 's3', 'e2', 'ebucket', 'tree3'],
    hunting: ['s2', 'dwedge', 'heat', 'e2', 'tree3', 'predator', 'wedge', 'hybrid'],
    fishing: ['spin', 'ebucket', 's3fish', 'fcush', 'heat', 'kneel', 'dwedge', 'hookm'],
    camping: ['s3fish', 'wedge', 'dwedge', 'cmate', 'kneel', 'bodymat', 'fcush', 'heat'],
    stadium: ['s3', 's2s', 'cmate', 'heat', 'fcush', 'kneel', 'dwedge', 'infusion'],
  };
  const UPSELLS = ['heat', 'mat', 'kneel', 'cmate', 'fcush', 'hookm', 'predator'];
  const FREE_SHIP = 50;
  const KIT = ['s2', 'mat', 'heat'];

  /* ---------- Product grid ---------- */
  const grid = $('#pgrid');
  const chosen = {}; // id -> swatch
  function card(p) {
    const badge = p.badge ? `<span class="badge ${p.badge[1] ? 'badge--' + p.badge[1] : ''}">${p.badge[0]}</span>` : '';
    const sws = p.sw.length > 1 ? `<div class="swatches">${p.sw.map((s, i) => `<button class="sw sw--${s} ${i === 0 ? 'is-active' : ''}" data-sw="${s}" title="${SW[s]}" aria-label="${SW[s]}"></button>`).join('')}</div>` : '';
    return `<article class="pcard" data-id="${p.id}">
      <div class="pcard__media">${badge}<img src="${p.src}" alt="${p.name}" loading="lazy">
        <button class="pcard__quick" data-add="${p.id}"><svg><use href="#i-plus"/></svg> Quick add</button></div>
      <div class="pcard__body"><span class="pcard__cat">${p.cat}</span><h3 class="pcard__name">${p.name}</h3>
        <div class="pcard__row"><span class="pcard__price">${p.from ? '<small>from</small>' : ''}${money(p.price)}</span>${sws}</div></div>
    </article>`;
  }
  function renderGrid(tab) {
    grid.innerHTML = LISTS[tab].map((id, i) => card(P[id]).replace('class="pcard"', `class="pcard" style="animation-delay:${i * 50}ms"`)).join('');
  }
  function setTab(tab) {
    $$('.tab').forEach(t => t.classList.toggle('is-active', t.dataset.tab === tab));
    renderGrid(tab);
  }
  $$('.tab').forEach(t => t.addEventListener('click', () => setTab(t.dataset.tab)));
  $$('[data-tab-link]').forEach(a => a.addEventListener('click', () => setTab(a.dataset.tabLink)));
  grid.addEventListener('click', e => {
    const sw = e.target.closest('.sw');
    if (sw) {
      const c = sw.closest('.pcard');
      $$('.sw', c).forEach(x => x.classList.toggle('is-active', x === sw));
      chosen[c.dataset.id] = sw.dataset.sw;
    }
  });
  setTab('all');

  /* ---------- Cart ---------- */
  const cartEl = $('#cart'), overlay = $('#overlay');
  let cart;
  try { cart = JSON.parse(localStorage.getItem('ts_cart')); } catch (e) { cart = null; }
  if (!Array.isArray(cart)) cart = [{ id: 'spin', v: 'black', q: 1 }]; // demo: one item so the free-shipping bar is visible
  const save = () => { try { localStorage.setItem('ts_cart', JSON.stringify(cart)); } catch (e) {} };

  function add(id, v, q = 1, silent) {
    const p = P[id]; if (!p) return;
    v = v || chosen[id] || p.sw[0] || '';
    const line = cart.find(l => l.id === id && l.v === v);
    line ? line.q += q : cart.push({ id, v, q });
    save(); renderCart();
    const b = $('#openCart'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
    if (!silent) toast(`${p.name} added to bag`);
  }
  function kitDiscount() {
    const sets = Math.min(...KIT.map(id => cart.filter(l => l.id === id).reduce((a, l) => a + l.q, 0)));
    return sets > 0 ? Math.round(KIT.reduce((a, id) => a + P[id].price, 0) * 0.1 * 100) / 100 * sets : 0;
  }
  function renderCart() {
    const count = cart.reduce((a, l) => a + l.q, 0);
    const gross = cart.reduce((a, l) => a + P[l.id].price * l.q, 0);
    const disc = kitDiscount();
    const total = Math.max(0, gross - disc);
    $$('[data-cart-count]').forEach(el => el.textContent = count);
    cartEl.classList.toggle('is-empty', !count);

    $('#cartItems').innerHTML = cart.map((l, i) => {
      const p = P[l.id];
      return `<div class="line"><img src="${p.src}" alt="">
        <div><h5>${p.name}</h5><small>${l.v ? SW[l.v] + ' · ' : ''}${money(p.price)}</small>
          <div class="qty"><button data-q="${i}" data-d="-1" aria-label="Decrease"><svg><use href="#i-minus"/></svg></button><span>${l.q}</span><button data-q="${i}" data-d="1" aria-label="Increase"><svg><use href="#i-plus"/></svg></button></div></div>
        <div class="line__right"><strong>${money(p.price * l.q)}</strong><button class="line__rm" data-rm="${i}">Remove</button></div></div>`;
    }).join('');

    // free shipping progress
    const left = FREE_SHIP - total, pct = Math.min(100, (total / FREE_SHIP) * 100);
    $('#shipBar').style.width = pct + '%';
    $('#shipTruck').style.left = pct + '%';
    $('.ship').classList.toggle('is-free', left <= 0);
    $('#shipMsg').innerHTML = left > 0
      ? `You're <strong>${money(left)}</strong> away from <strong>free shipping</strong>`
      : `🎉 Nice! Your order ships <strong>free</strong>`;
    $('#shipCost').textContent = left <= 0 ? 'Free' : 'Calculated at checkout';
    $('#kitRow').hidden = !disc;
    $('#kitSave').textContent = '−' + money(disc);
    $('#cartTotal').textContent = money(total);
    $('#checkoutTotal').textContent = money(total);

    // upsells: hide what's already in the bag
    const inBag = new Set(cart.map(l => l.id));
    $('#upsellTrack').innerHTML = UPSELLS.filter(id => !inBag.has(id)).map(id => {
      const p = P[id];
      return `<div class="up"><img src="${p.src}" alt=""><div class="up__txt"><h6>${p.name}</h6><small>${p.blurb}</small><div class="up__row"><span>${money(p.price)}</span><button class="up__add" data-up-add="${id}"><svg><use href="#i-plus"/></svg> Add</button></div></div></div>`;
    }).join('');
  }
  cartEl.addEventListener('click', e => {
    const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]'), up = e.target.closest('[data-up-add]'), nav = e.target.closest('[data-up]');
    if (q) { const l = cart[+q.dataset.q]; l.q += +q.dataset.d; if (l.q < 1) cart.splice(+q.dataset.q, 1); save(); renderCart(); }
    if (rm) { cart.splice(+rm.dataset.rm, 1); save(); renderCart(); }
    if (up) { up.classList.add('is-added'); add(up.dataset.upAdd, null, 1, true); }
    if (nav) $('#upsellTrack').scrollBy({ left: +nav.dataset.up * 320, behavior: 'smooth' });
  });
  const openCart = () => { cartEl.classList.add('is-open'); overlay.classList.add('is-open'); cartEl.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock'); };
  const closeCart = () => { cartEl.classList.remove('is-open'); overlay.classList.remove('is-open'); cartEl.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lock'); };
  $('#openCart').addEventListener('click', openCart);
  $('#closeCart').addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);
  $('#emptyShop').addEventListener('click', closeCart);
  $('#checkout').addEventListener('click', () => toast('Checkout is connected during the Shopify / WooCommerce build'));
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]');
    if (a && !cartEl.contains(a)) { e.preventDefault(); add(a.dataset.add, null, 1, true); openCart(); }
  });
  renderCart();

  /* ---------- Toast ---------- */
  let tt;
  function toast(msg) { $('#toastText').textContent = msg; $('#toast').classList.add('is-show'); clearTimeout(tt); tt = setTimeout(() => $('#toast').classList.remove('is-show'), 2600); }

  /* ---------- Hero slider ---------- */
  const hero = $('#hero'), slides = $$('.slide', hero), dots = $$('.hero__dot', hero);
  const DUR = 7000; let cur = 0, timer, start = Date.now(), remaining = DUR;
  hero.style.setProperty('--dur', DUR / 1000 + 's');
  function go(i) {
    slides[cur].classList.remove('is-active'); dots[cur].classList.remove('is-active');
    cur = (i + slides.length) % slides.length;
    slides[cur].classList.add('is-active');
    const d = dots[cur]; d.classList.add('is-active');
    const pr = $('.prog', d); pr.style.animation = 'none'; void pr.offsetWidth; pr.style.animation = '';
    hero.style.setProperty('--accent', slides[cur].dataset.accent);
    slides[cur].querySelectorAll('img').forEach(im => im.loading = 'eager');
    schedule(DUR);
  }
  function schedule(ms) { clearTimeout(timer); remaining = ms; start = Date.now(); timer = setTimeout(() => go(cur + 1), ms); }
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  hero.addEventListener('mouseenter', () => { hero.classList.add('is-paused'); clearTimeout(timer); remaining -= Date.now() - start; });
  hero.addEventListener('mouseleave', () => { hero.classList.remove('is-paused'); schedule(Math.max(600, remaining)); });
  let sx = null;
  hero.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
  hero.addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); sx = null; });
  hero.style.setProperty('--accent', slides[0].dataset.accent);
  schedule(DUR);
  // warm the other hero images after load
  window.addEventListener('load', () => slides.forEach(s => s.querySelectorAll('img').forEach(im => im.loading = 'eager')));

  /* ---------- Announcement rotator ---------- */
  const msgs = $$('.announce__msgs p'); let am = 0;
  const showMsg = i => { msgs[am].classList.remove('is-active'); am = (i + msgs.length) % msgs.length; msgs[am].classList.add('is-active'); };
  let at = setInterval(() => showMsg(am + 1), 4500);
  $$('.announce__arrow').forEach(b => b.addEventListener('click', () => { clearInterval(at); showMsg(am + +b.dataset.dir); at = setInterval(() => showMsg(am + 1), 4500); }));

  /* ---------- Header ---------- */
  const header = $('#header');
  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const mega = $('.has-mega');
  $('button', mega).addEventListener('click', () => { const o = mega.classList.toggle('is-open'); $('button', mega).setAttribute('aria-expanded', o); });
  mega.addEventListener('mouseleave', () => mega.classList.remove('is-open'));
  $$('.mega a').forEach(a => a.addEventListener('click', () => mega.classList.remove('is-open')));

  const mnav = $('#mnav');
  $('#burger').addEventListener('click', () => { mnav.classList.add('is-open'); document.body.classList.add('lock'); });
  mnav.addEventListener('click', e => { if (e.target === mnav || e.target.closest('[data-close-mnav]')) { mnav.classList.remove('is-open'); document.body.classList.remove('lock'); } });

  /* ---------- Search ---------- */
  const search = $('#search'), si = $('#searchInput');
  function renderSearch(q = '') {
    q = q.trim().toLowerCase();
    const list = Object.values(P).filter(p => !q || (p.name + ' ' + p.cat).toLowerCase().includes(q)).slice(0, 8);
    $('#searchResults').innerHTML = list.length ? list.map(p => `<button class="sres" data-add="${p.id}"><img src="${p.src}" alt=""><div><strong>${p.name}</strong><span>${money(p.price)} · ${p.cat}</span></div></button>`).join('') : '<p style="padding:8px;color:var(--muted)">No seats match that. Try "fishing" or "stadium".</p>';
  }
  const openSearch = () => { search.classList.add('is-open'); renderSearch(si.value); setTimeout(() => si.focus(), 50); };
  const closeSearch = () => search.classList.remove('is-open');
  $('#openSearch').addEventListener('click', openSearch);
  $('#closeSearch').addEventListener('click', closeSearch);
  search.addEventListener('click', e => { if (e.target === search || e.target.closest('.sres')) closeSearch(); });
  si.addEventListener('input', () => renderSearch(si.value));
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
    if (e.key === 'Escape') { closeSearch(); closeCart(); mnav.classList.remove('is-open'); document.body.classList.remove('lock'); }
  });

  /* ---------- Seat finder ---------- */
  const FIND = {
    hunting: { back: 's2', cushion: 'heat', premium: 'dwedge' },
    fishing: { back: 's3fish', cushion: 'fcush', premium: 'spin' },
    stadium: { back: 's3', cushion: 'cmate', premium: 's2s' },
    camping: { back: 'wedge', cushion: 'cmate', premium: 'dwedge' },
  };
  const sel = { where: 'hunting', style: 'back' };
  function renderFinder() {
    const p = P[FIND[sel.where][sel.style]];
    $('#finderResult').innerHTML = `<div class="match"><img src="${p.src}" alt="${p.name}">
      <div class="match__txt"><small><svg><use href="#i-check"/></svg> Your best match</small><h4>${p.name}</h4><p>${p.blurb}</p></div>
      <div class="match__buy"><strong>${p.from ? '<small style="font:500 12px var(--ff-body);color:var(--muted)">from </small>' : ''}${money(p.price)}</strong><button class="btn btn--orange" data-add="${p.id}">Add to bag</button></div></div>`;
  }
  $$('.chips').forEach(g => g.addEventListener('click', e => {
    const c = e.target.closest('.chip'); if (!c) return;
    $$('.chip', g).forEach(x => x.classList.toggle('is-active', x === c));
    sel[g.dataset.group] = c.dataset.val; renderFinder();
  }));
  renderFinder();

  /* ---------- Bundle ---------- */
  const bInputs = $$('[data-bundle]');
  function renderBundle() {
    const on = bInputs.filter(i => i.checked).map(i => i.dataset.bundle);
    const sum = on.reduce((a, id) => a + P[id].price, 0);
    const all = on.length === KIT.length;
    const total = all ? sum - Math.round(sum * 0.1 * 100) / 100 : sum;
    $('#bundleTotal').textContent = money(total);
    $('#bundleWas').textContent = all ? money(sum) : '';
    $('#addBundle').disabled = !on.length;
    $('#addBundle').style.opacity = on.length ? 1 : .5;
  }
  bInputs.forEach(i => i.addEventListener('change', renderBundle));
  $('#addBundle').addEventListener('click', () => {
    bInputs.filter(i => i.checked).forEach(i => add(i.dataset.bundle, i.dataset.bundle === 'heat' ? 'blaze' : null, 1, true));
    openCart();
  });
  renderBundle();

  /* ---------- Uses scroller (drag + arrows) ---------- */
  const sc = $('#usesScroller');
  $$('[data-scroll]').forEach(b => b.addEventListener('click', () => sc.scrollBy({ left: +b.dataset.scroll * 640, behavior: 'smooth' })));
  let down = false, x0, s0, moved = false;
  sc.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; x0 = e.clientX; s0 = sc.scrollLeft; });
  addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - x0; if (Math.abs(dx) > 4) { moved = true; sc.classList.add('is-drag'); } sc.scrollLeft = s0 - dx; });
  addEventListener('pointerup', () => { down = false; sc.classList.remove('is-drag'); });
  sc.addEventListener('click', e => { if (moved) { e.preventDefault(); moved = false; } }, true);

  /* ---------- Reveal + counters ---------- */
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('is-in'); io.unobserve(en.target);
  }), { threshold: .15 });
  $$('.reveal').forEach(el => io.observe(el));
  const co = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; co.unobserve(en.target);
    const el = en.target, to = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now();
    const tick = t => { const k = Math.min(1, (t - t0) / 1400), v = Math.round(to * (1 - Math.pow(1 - k, 3))); el.textContent = v + suf; if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => co.observe(el));
})();
