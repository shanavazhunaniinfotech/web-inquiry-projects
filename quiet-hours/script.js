/* ==========================================================
   DoodlePop — homepage interactions
   1. Catalogue + product grid
   2. Side cart (free-shipping rocket, upsells, gift wrap)
   3. Header: scroll state, mobile menu, search
   4. "Color me in" studio (tap-to-fill coloring page)
   5. Page gallery + lightbox
   6. Newsletter, reveals, hero parallax
   ========================================================== */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const money = (n) => '$' + n.toFixed(2);
  const FREE_SHIPPING = 35;
  const GIFT_PRICE = 4;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Catalogue ---------- */
  const BOOKS = [
    { id: 'dino',   title: 'Dino Stomp!',     sub: 'Dinosaurs · 50 pages',        price: 14.99, bg: '#FF8FB1', tint: '#FFE3EC', art: 'dino',   age: 'Ages 4–8', rating: '4.9', reviews: 842, badge: 'New!', badgeClass: 'is-new', tags: 'dinosaur dino roar' },
    { id: 'owl',    title: 'Hoot & Friends',  sub: 'Woodland animals · 50 pages', price: 12.99, bg: '#FFC93C', tint: '#FFF0C2', art: 'owl',    age: 'Ages 3–6', rating: '4.9', reviews: 1204, badge: 'Best seller', badgeClass: 'is-hot', tags: 'owl animals forest woodland' },
    { id: 'rocket', title: 'Blast Off!',      sub: 'Space adventures · 48 pages', price: 14.99, bg: '#2D3170', tint: '#ECE6FF', art: 'rocket', age: 'Ages 5–9', rating: '4.8', reviews: 653, dark: true, tags: 'space rocket planets stars' },
    { id: 'whale',  title: 'Splash Pals',     sub: 'Under the sea · 48 pages',    price: 12.99, bg: '#9FE8D4', tint: '#DDF7EF', art: 'whale',  age: 'Ages 3–7', rating: '4.9', reviews: 511, tags: 'ocean sea whale fish' },
    { id: 'cat',    title: 'Purr-fect Pets',  sub: 'Kittens & puppies · 50 pages', price: 12.99, bg: '#7FC3FF', tint: '#E0EFFF', art: 'cat',    age: 'Ages 3–6', rating: '4.8', reviews: 470, tags: 'cat kitten pets puppy animals' },
    { id: 'garden', title: 'Bloom & Buzz',    sub: 'Flowers & bugs · 44 pages',   price: 11.99, bg: '#D4F38A', tint: '#F1FBD9', art: 'garden', age: 'Ages 3–7', rating: '4.8', reviews: 388, badge: 'Gift pick', tags: 'flowers garden butterfly bugs nature' }
  ];

  // Add-ons offered as upsells in the side cart
  const ADDONS = [
    { id: 'crayons', title: 'Jumbo Crayon Tin', sub: '24 chunky, washable crayons', price: 9.99, c: '#FFF0C2',
      icon: '<svg viewBox="0 0 40 40"><rect x="7" y="12" width="7" height="22" rx="2" fill="#FF7A45"/><path d="M7 12l3.5-7L14 12Z" fill="#FF7A45"/><rect x="16.5" y="10" width="7" height="24" rx="2" fill="#5AA9FF"/><path d="M16.5 10 20 3l3.5 7Z" fill="#5AA9FF"/><rect x="26" y="12" width="7" height="22" rx="2" fill="#3CC6A8"/><path d="M26 12l3.5-7L33 12Z" fill="#3CC6A8"/></svg>' },
    { id: 'stickers', title: 'Sparkle Sticker Pack', sub: '120 reward stickers', price: 5.99, c: '#FFE3EC',
      icon: '<svg viewBox="0 0 40 40"><path d="M20 4l4.5 9.5 10.5 1.2-7.8 7.2 2.2 10.3L20 27l-9.4 5.2 2.2-10.3L5 14.7l10.5-1.2Z" fill="#FFC93C"/><circle cx="32" cy="32" r="4" fill="#FF8FB1"/></svg>' },
    { id: 'printables', title: 'Rainy Day Printables', sub: '30-page PDF · instant download', price: 4.99, c: '#DDF7EF',
      icon: '<svg viewBox="0 0 40 40"><rect x="9" y="6" width="22" height="28" rx="3" fill="#fff"/><circle cx="20" cy="18" r="6" fill="#FF8FB1"/><path d="M14 28h12"/></svg>' }
  ];
  const ALL = [...BOOKS.map((b) => ({ ...b, kind: 'book' })), ...ADDONS.map((a) => ({ ...a, kind: 'addon' }))];
  const byId = (id) => ALL.find((p) => p.id === id);
  const esc = (s) => s.replace(/&/g, '&amp;');

  const thumb = (p) => p.kind === 'addon'
    ? `<span class="addon-thumb" style="--c:${p.c}" aria-hidden="true">${p.icon}</span>`
    : `<span class="mini-cover" style="--bg:${p.bg}" aria-hidden="true"><img src="assets/art-${p.art}.svg" alt=""></span>`;

  const bagIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 11.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>';

  $('#product-grid').innerHTML = BOOKS.map((b) => `
    <li class="reveal">
      <article class="product-card">
        ${b.badge ? `<span class="badge ${b.badgeClass || ''}">${b.badge}</span>` : ''}
        <a href="#best-sellers" class="product-media" style="--tint:${b.tint}" aria-label="${esc(b.title)}">
          <div class="cover${b.dark ? ' is-dark' : ''}" style="--bg:${b.bg}" role="img" aria-label="${esc(b.title)} book cover">
            <span class="cover-brand">DoodlePop</span>
            <img src="assets/art-${b.art}.svg" alt="" loading="lazy" width="400" height="400">
            <span class="cover-title">${esc(b.title)}</span>
            <span class="cover-age">${b.age}</span>
          </div>
        </a>
        <div class="product-info">
          <div class="product-top">
            <h3>${esc(b.title)}</h3>
            <span class="price">${money(b.price)}</span>
          </div>
          <p class="product-meta">${b.sub} · ${b.age}</p>
          <p class="rating"><span aria-hidden="true">★★★★★</span> ${b.rating} (${b.reviews.toLocaleString()} reviews)</p>
          <button class="add-btn" data-add="${b.id}">${bagIcon}<span>Add to Cart</span></button>
        </div>
      </article>
    </li>`).join('');

  /* ---------- 2. Cart ---------- */
  let cart = {}, gift = false;
  try {
    const saved = JSON.parse(localStorage.getItem('dp-cart') || '{}');
    cart = saved.items || {}; gift = !!saved.gift;
    Object.keys(cart).forEach((id) => { if (!byId(id)) delete cart[id]; });
  } catch (e) { /* storage unavailable */ }
  const save = () => { try { localStorage.setItem('dp-cart', JSON.stringify({ items: cart, gift })); } catch (e) {} };
  const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const goods = () => Object.entries(cart).reduce((s, [id, q]) => s + byId(id).price * q, 0);

  const drawer = $('#cart-drawer'), overlay = $('#overlay'), cartBtn = $('#cart-open'), cartCount = $('.cart-count'), giftInput = $('#gift-wrap');
  giftInput.checked = gift;

  function renderCart() {
    const n = count(), g = goods(), total = g + (gift && n ? GIFT_PRICE : 0);
    cartCount.textContent = n;
    cartCount.classList.toggle('has-items', n > 0);
    cartBtn.setAttribute('aria-label', `Open cart, ${n} item${n === 1 ? '' : 's'}`);
    $('#cart-head-count').textContent = n;
    drawer.classList.toggle('is-empty', n === 0);

    $('#cart-items').innerHTML = Object.entries(cart).map(([id, q]) => {
      const p = byId(id);
      return `<li>
        ${thumb(p)}
        <div>
          <p class="cart-item-title">${esc(p.title)}</p>
          <p class="cart-item-sub">${p.sub}</p>
          <div class="qty" role="group" aria-label="Quantity for ${esc(p.title)}">
            <button data-dec="${id}" aria-label="Decrease quantity">−</button>
            <span>${q}</span>
            <button data-inc="${id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <div class="cart-item-end">
          <button class="remove-btn" data-remove="${id}" aria-label="Remove ${esc(p.title)}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
          <span class="cart-item-price">${money(p.price * q)}</span>
        </div>
      </li>`;
    }).join('');

    const pct = Math.min(100, (g / FREE_SHIPPING) * 100);
    $('#ship-fill').style.width = Math.max(pct, n ? 6 : 0) + '%';
    $('.ship-bar').setAttribute('aria-valuenow', Math.round(pct));
    $('#ship-msg').innerHTML = g >= FREE_SHIPPING
      ? '🎉 Woohoo! You’ve unlocked <strong>free shipping</strong>'
      : `Add <strong>${money(FREE_SHIPPING - g)}</strong> more for free shipping`;

    // Upsells: add-ons first, then a book they don't have yet
    const nextBook = BOOKS.find((b) => !cart[b.id]);
    const picks = [...ADDONS.filter((a) => !cart[a.id]).slice(0, 2), nextBook].filter(Boolean).slice(0, 3).map((p) => byId(p.id));
    $('#upsell-list').innerHTML = picks.map((p) => `
      <li class="upsell">
        ${thumb(p)}
        <div><p class="upsell-title">${esc(p.title)}</p><p class="upsell-sub">${p.sub}</p><p class="upsell-price">${money(p.price)}</p></div>
        <button class="upsell-add" data-add="${p.id}" data-upsell aria-label="Add ${esc(p.title)} to bag"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button>
      </li>`).join('');
    $('.upsells').hidden = picks.length === 0;

    $('#cart-subtotal').textContent = money(total);
    $('#checkout-btn').disabled = n === 0;
    save();
  }

  // Colorful burst of shapes from a button
  const BURST_COLORS = ['#FFC93C', '#FF8FB1', '#3CC6A8', '#5AA9FF', '#7B5CE0', '#FF7A45'];
  function burst(el) {
    if (reduceMotion || !el) return;
    const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    for (let i = 0; i < 12; i++) {
      const s = document.createElement('span');
      const a = (i / 12) * Math.PI * 2, d = 50 + Math.random() * 40;
      s.className = 'burst' + (i % 3 === 0 ? ' sq' : '');
      s.style.cssText = `left:${cx - 6}px;top:${cy - 6}px;background:${BURST_COLORS[i % 6]};--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d}px`;
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 850);
    }
  }

  function addToCart(id, btn) {
    cart[id] = (cart[id] || 0) + 1;
    renderCart();
    burst(btn);
    cartBtn.classList.remove('bump'); void cartBtn.offsetWidth; cartBtn.classList.add('bump');
    if (btn && btn.classList.contains('add-btn')) {
      const label = $('span', btn);
      btn.classList.add('added'); label.textContent = 'Added! 🎉';
      setTimeout(() => { btn.classList.remove('added'); label.textContent = 'Add to Cart'; }, 1600);
    }
    if (!drawer.classList.contains('is-open')) setTimeout(() => openCart(btn), btn && btn.classList.contains('add-btn') ? 350 : 0);
  }

  let lastFocus = null;
  function openCart(trigger) {
    lastFocus = trigger || document.activeElement;
    overlay.hidden = false;
    requestAnimationFrame(() => overlay.classList.add('is-open'));
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    cartBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
    setTimeout(() => $('#cart-close').focus(), 80);
  }
  function closeCart() {
    overlay.classList.remove('is-open');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    cartBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
    setTimeout(() => { overlay.hidden = true; }, 400);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  drawer.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = $$('button:not([disabled]), a[href], input', drawer).filter((el) => el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  cartBtn.addEventListener('click', () => openCart(cartBtn));
  $('#cart-close').addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);
  $('#cart-empty-shop').addEventListener('click', () => { closeCart(); $('#best-sellers').scrollIntoView(); });
  giftInput.addEventListener('change', () => { gift = giftInput.checked; renderCart(); });
  $('#checkout-btn').addEventListener('click', () => toast('Checkout opens on the live store. This is a design preview.'));

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-add],[data-inc],[data-dec],[data-remove]');
    if (!t) return;
    const d = t.dataset;
    if (d.add) { addToCart(d.add, t); if ('upsell' in d) toast(`${byId(d.add).title} added ✨`); }
    if (d.inc) { cart[d.inc]++; renderCart(); }
    if (d.dec) { if (--cart[d.dec] <= 0) delete cart[d.dec]; renderCart(); }
    if (d.remove) { delete cart[d.remove]; renderCart(); $('#cart-close').focus(); }
  });

  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  /* ---------- 3. Header ---------- */
  const header = $('.site-header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const menuBtn = $('.menu-toggle'), mobileNav = $('#mobile-nav');
  menuBtn.addEventListener('click', () => {
    const open = mobileNav.hidden;
    mobileNav.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  $$('a', mobileNav).forEach((a) => a.addEventListener('click', () => { mobileNav.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); }));

  const searchBtn = $('#search-open'), searchPanel = $('#search-panel'), searchInput = $('#search-input'), results = $('#search-results');
  function renderSearch(q) {
    q = q.trim().toLowerCase();
    const list = q ? ALL.filter((p) => (p.title + ' ' + p.sub + ' ' + (p.tags || '')).toLowerCase().includes(q)) : BOOKS.slice(0, 4);
    results.innerHTML = list.length
      ? list.map((p) => `<li><button data-add="${p.id}" aria-label="Add ${esc(p.title)} to bag">${thumb(p).replace('mini-cover"', 'mini-cover" style="width:44px;height:54px;--bg:' + (p.bg || '') + '"')}<span><strong>${esc(p.title)}</strong><small>${p.sub} · ${money(p.price)}</small></span></button></li>`).join('')
      : `<li class="empty">Hmm, nothing for “${q.replace(/</g, '&lt;')}”. Try “dino”, “space” or “cat”.</li>`;
  }
  function toggleSearch(force) {
    const open = typeof force === 'boolean' ? force : searchPanel.hidden;
    searchPanel.hidden = !open;
    searchBtn.setAttribute('aria-expanded', String(open));
    if (open) { renderSearch(searchInput.value); searchInput.focus(); } else searchBtn.focus();
  }
  searchBtn.addEventListener('click', () => toggleSearch());
  $('#search-close').addEventListener('click', () => toggleSearch(false));
  searchInput.addEventListener('input', () => renderSearch(searchInput.value));

  /* ---------- 4. Color-me-in studio ---------- */
  const CRAYONS = [
    ['Sunshine', '#FFC93C'], ['Tangerine', '#FF7A45'], ['Bubblegum', '#FF8FB1'], ['Cherry', '#FF5A5F'], ['Grape', '#9B7CF5'],
    ['Sky', '#5AA9FF'], ['Ocean', '#3C7FE0'], ['Mint', '#3CC6A8'], ['Leaf', '#8BD17C'], ['Eraser', '#FFFFFF']
  ];
  const palette = $('#palette'), canvas = $('#studio-canvas');
  let current = CRAYONS[2][1];
  palette.innerHTML = CRAYONS.map(([name, c], i) => `
    <button class="swatch${name === 'Eraser' ? ' eraser' : ''}" role="radio" aria-checked="${i === 2}" aria-label="${name}" style="--c:${c}" data-color="${c}"><span></span></button>`).join('');
  palette.addEventListener('click', (e) => {
    const sw = e.target.closest('.swatch'); if (!sw) return;
    $$('.swatch', palette).forEach((s) => s.setAttribute('aria-checked', String(s === sw)));
    current = sw.dataset.color;
  });
  // arrow keys move between crayons
  palette.addEventListener('keydown', (e) => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const list = $$('.swatch', palette), i = list.indexOf(document.activeElement);
    const next = list[(i + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : list.length - 1)) % list.length];
    next.focus(); next.click();
  });

  const pageCache = {};
  async function loadPage(name) {
    canvas.innerHTML = '<p class="canvas-loading">Sharpening crayons…</p>';
    try {
      if (!pageCache[name]) {
        const res = await fetch(`assets/page-${name}.svg`);
        if (!res.ok) throw new Error(res.status);
        pageCache[name] = await res.text();
      }
      canvas.innerHTML = pageCache[name];
      const svg = $('svg', canvas);
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', `${name} coloring page`);
      $$('.r', svg).forEach((el, i) => {
        // Shapes tilted with an SVG rotate() would lose that tilt when the CSS
        // "pop" animation sets its own transform, so the tilt moves onto a wrapper <g>.
        const t = el.getAttribute('transform');
        if (t) {
          const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
          g.setAttribute('transform', t);
          el.removeAttribute('transform');
          el.replaceWith(g);
          g.appendChild(el);
        }
        el.addEventListener('animationend', () => el.classList.remove('pop'));
        el.setAttribute('tabindex', '0');
        el.setAttribute('aria-label', `Shape ${i + 1}`);
      });
    } catch (err) {
      // Fallback (e.g. opened from disk): show the static page
      canvas.innerHTML = `<img src="assets/page-${name}.svg" alt="${name} coloring page" style="width:100%;height:100%">`;
    }
  }
  function fill(el, color) {
    el.style.fill = color;
    el.classList.remove('pop'); void el.getBoundingClientRect(); el.classList.add('pop');
  }
  canvas.addEventListener('click', (e) => { const r = e.target.closest('.r'); if (r) fill(r, current); });
  canvas.addEventListener('keydown', (e) => {
    const r = e.target.closest && e.target.closest('.r');
    if (r && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); fill(r, current); }
  });
  $('#magic-btn').addEventListener('click', (e) => {
    const shapes = $$('.r', canvas);
    shapes.forEach((el, i) => setTimeout(() => fill(el, el.dataset.c), reduceMotion ? 0 : i * 35));
    burst(e.currentTarget);
  });
  $('#clear-btn').addEventListener('click', () => $$('.r', canvas).forEach((el) => { el.style.fill = ''; }));
  $$('.tab').forEach((tab) => tab.addEventListener('click', () => {
    $$('.tab').forEach((t) => { t.classList.toggle('is-active', t === tab); t.setAttribute('aria-selected', String(t === tab)); });
    loadPage(tab.dataset.page);
  }));
  loadPage('dino');

  /* ---------- 5. Page gallery + lightbox ---------- */
  const items = $$('.peek-item');
  const lb = $('#lightbox'), lbFrame = $('.lb-frame'), lbImg = $('#lb-img'), lbColor = $('#lb-img-color'), lbCap = $('#lb-cap'), lbToggle = $('#lb-toggle');
  let lbIndex = 0, lbTrigger = null;
  // touch devices: first tap shows colors, second tap opens
  const isTouch = window.matchMedia('(hover: none)').matches;
  function show(i) {
    lbIndex = (i + items.length) % items.length;
    const it = items[lbIndex], name = it.dataset.name;
    lbImg.src = `assets/page-${name}.svg`; lbImg.alt = $('img', it).alt;
    lbColor.src = `assets/page-${name}-color.svg`;
    lbCap.textContent = it.dataset.book;
    setColored(false);
  }
  function setColored(on) {
    lbFrame.classList.toggle('colored', on);
    lbToggle.setAttribute('aria-pressed', String(on));
    lbToggle.textContent = on ? 'Show line art' : 'Show it colored ✨';
  }
  items.forEach((btn, i) => btn.addEventListener('click', () => {
    if (isTouch && !btn.classList.contains('show')) { items.forEach((b) => b.classList.remove('show')); btn.classList.add('show'); return; }
    lbTrigger = btn; show(i); lb.hidden = false; document.body.classList.add('no-scroll'); $('#lb-close').focus();
  }));
  function closeLb() { lb.hidden = true; document.body.classList.remove('no-scroll'); if (lbTrigger) lbTrigger.focus(); }
  $('#lb-close').addEventListener('click', closeLb);
  $('#lb-prev').addEventListener('click', () => show(lbIndex - 1));
  $('#lb-next').addEventListener('click', () => show(lbIndex + 1));
  lbToggle.addEventListener('click', () => setColored(!lbFrame.classList.contains('colored')));
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });

  document.addEventListener('keydown', (e) => {
    if (!lb.hidden) {
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowRight') show(lbIndex + 1);
      if (e.key === 'ArrowLeft') show(lbIndex - 1);
      return;
    }
    if (e.key === 'Escape') {
      if (drawer.classList.contains('is-open')) closeCart();
      else if (!searchPanel.hidden) toggleSearch(false);
    }
  });

  /* ---------- 6. Newsletter ---------- */
  const form = $('#newsletter-form'), email = $('#email'), note = $('#form-note');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim());
    email.setAttribute('aria-invalid', String(!ok));
    if (!ok) {
      note.className = 'form-note error';
      note.textContent = 'Oops! Please check that email address.';
      email.focus(); return;
    }
    note.className = 'form-note success';
    note.innerHTML = 'Yay! Your free page is on its way. Can’t wait? <a href="assets/page-cat.svg" download="doodlepop-free-kitty-page.svg">Download it now</a>.';
    burst(form.querySelector('button'));
    form.reset();
  });

  /* ---------- 7. Reveal on scroll (staggered pop-in) ---------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const sibs = Array.from(en.target.parentElement.children);
        en.target.style.transitionDelay = Math.min(sibs.indexOf(en.target), 5) * 90 + 'ms';
        en.target.classList.add('is-visible');
        // clear the delay afterwards so hover effects stay snappy
        setTimeout(() => { en.target.style.transitionDelay = ''; }, 1400);
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else reveals.forEach((el) => el.classList.add('is-visible'));

  /* ---------- 8. Hero parallax: doodles drift with the mouse ---------- */
  const hero = $('.hero'), doodles = $$('.dd');
  if (!reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    let raf = null;
    hero.addEventListener('mousemove', (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const r = hero.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        doodles.forEach((d) => { const k = +d.dataset.depth; d.style.transform = `translate(${x * k}px, ${y * k}px)`; });
        raf = null;
      });
    });
  }

  renderCart();
})();
