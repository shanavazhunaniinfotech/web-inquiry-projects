/* ==========================================================
   Quiet Hours — homepage interactions
   - Product grid rendering
   - Side cart with free-shipping progress, upsells, gift wrap
   - Search panel, mobile menu, preview lightbox
   - Newsletter validation, gentle scroll reveals
   ========================================================== */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const money = (n) => '$' + n.toFixed(2);
  const FREE_SHIPPING = 50;
  const GIFT_PRICE = 6;

  /* ---------- 1. Catalogue ---------- */
  const BOOKS = [
    { id: 'mandala',   title: 'The Quiet Mandala', sub: 'Vol. II · 48 designs', price: 24, color: '#4F6450', art: 'mandala',   rating: '4.9', reviews: 612, badge: 'New',        tags: 'mandalas mindfulness' },
    { id: 'fern',      title: 'Field & Fern',      sub: '40 botanical designs', price: 22, color: '#8C6A4F', art: 'botanical', rating: '4.9', reviews: 488, badge: 'Best seller', tags: 'nature botanical flowers' },
    { id: 'wild',      title: 'Wild Geometry',     sub: '36 geometric animals', price: 24, color: '#A4634B', art: 'fox',       rating: '4.8', reviews: 341, tags: 'animals geometric fox' },
    { id: 'tides',     title: 'Slow Tides',        sub: '42 wave patterns',     price: 20, color: '#3E4C5E', art: 'waves',     rating: '4.9', reviews: 296, tags: 'patterns japanese ocean mindfulness' },
    { id: 'moon',      title: 'Moon Garden',       sub: '40 night designs',     price: 22, color: '#2F3A4A', art: 'moon',      rating: '4.8', reviews: 254, tags: 'mindfulness night moon stars' },
    { id: 'high',      title: 'High Country',      sub: '36 landscapes',        price: 22, color: '#6B7A6A', art: 'mountains', rating: '4.8', reviews: 203, tags: 'nature landscapes mountains' },
    { id: 'tessellate',title: 'Tessellate',        sub: '44 repeat patterns',   price: 20, color: '#7A6E5D', art: 'geometric', rating: '4.7', reviews: 177, tags: 'patterns geometric' },
    { id: 'rosette',   title: 'Rosette Studies',   sub: '40 floral mandalas',   price: 24, color: '#9A7B5B', art: 'rosette',   rating: '4.9', reviews: 168, badge: 'Limited',    tags: 'mandalas flowers' }
  ];

  // Add-ons offered as upsells in the side cart (line icons, no images needed)
  const ADDONS = [
    { id: 'pencils',  title: 'Artist Pencil Set',     sub: '36 soft-core colours in a tin', price: 34,
      icon: '<svg viewBox="0 0 40 40"><path d="M8 32 26 8l4 3-18 24-5 1Z"/><path d="m24 11 4 3M8 32l3 2"/><path d="M15 34 30 14l4 3-15 20"/></svg>' },
    { id: 'printables', title: 'The Printable Library', sub: '30-page PDF, instant download', price: 12,
      icon: '<svg viewBox="0 0 40 40"><rect x="9" y="6" width="22" height="28" rx="1"/><circle cx="20" cy="18" r="6"/><circle cx="20" cy="18" r="2.5"/><path d="M14 29h12"/></svg>' },
    { id: 'blending', title: 'Blending & Eraser Kit', sub: 'Paper stumps, kneaded eraser',  price: 9,
      icon: '<svg viewBox="0 0 40 40"><path d="M10 30 26 14l4 4-16 16H10Z"/><path d="m22 18 4 4"/><path d="M30 8l2 2M26 6v3M34 12h-3"/></svg>' }
  ];
  const ALL = [...BOOKS.map((b) => ({ ...b, kind: 'book' })), ...ADDONS.map((a) => ({ ...a, kind: 'addon' }))];
  const byId = (id) => ALL.find((p) => p.id === id);

  // Small cover / thumbnail markup
  const miniCover = (p) => p.kind === 'addon'
    ? `<span class="addon-thumb" aria-hidden="true">${p.icon}</span>`
    : `<span class="mini-cover" style="--cover:${p.color}" aria-hidden="true"><img src="assets/cover-${p.art}.svg" alt=""></span>`;

  /* ---------- 2. Render best sellers ---------- */
  const grid = $('#product-grid');
  grid.innerHTML = BOOKS.map((b) => `
    <li class="reveal">
      <article class="product-card">
        <a href="#best-sellers" class="product-media" aria-label="${b.title}">
          ${b.badge ? `<span class="badge">${b.badge}</span>` : ''}
          <div class="cover" style="--cover:${b.color}" role="img" aria-label="${b.title} book cover">
            <span class="cover-brand">Quiet Hours</span>
            <img src="assets/cover-${b.art}.svg" alt="" loading="lazy" width="200" height="200">
            <span class="cover-title">${b.title}</span>
          </div>
        </a>
        <div class="product-info">
          <p class="product-meta">${b.sub}</p>
          <h3>${b.title}</h3>
          <div class="product-row">
            <span class="price">${money(b.price)}</span>
            <span class="rating"><span aria-hidden="true">★</span> ${b.rating} (${b.reviews})</span>
          </div>
          <button class="add-btn" data-add="${b.id}">Add to Cart</button>
        </div>
      </article>
    </li>`).join('');

  /* ---------- 3. Cart state (persisted locally) ---------- */
  let cart = {};
  let gift = false;
  try {
    const saved = JSON.parse(localStorage.getItem('qh-cart') || '{}');
    cart = saved.items || {};
    gift = !!saved.gift;
  } catch (e) { /* storage unavailable — start empty */ }

  const save = () => { try { localStorage.setItem('qh-cart', JSON.stringify({ items: cart, gift })); } catch (e) {} };
  const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const subtotal = () => Object.entries(cart).reduce((sum, [id, q]) => sum + byId(id).price * q, 0) + (gift && count() ? GIFT_PRICE : 0);

  const drawer = $('#cart-drawer');
  const overlay = $('#overlay');
  const cartBtn = $('#cart-open');
  const cartCount = $('.cart-count');
  const giftInput = $('#gift-wrap');
  giftInput.checked = gift;

  function renderCart() {
    const items = Object.entries(cart);
    const n = count();
    const total = subtotal();

    // Header badge
    cartCount.textContent = n;
    cartCount.classList.toggle('has-items', n > 0);
    cartBtn.setAttribute('aria-label', `Open cart, ${n} item${n === 1 ? '' : 's'}`);
    $('#cart-head-count').textContent = `(${n})`;
    drawer.classList.toggle('is-empty', n === 0);

    // Line items
    $('#cart-items').innerHTML = items.map(([id, q]) => {
      const p = byId(id);
      return `<li>
        ${miniCover(p)}
        <div>
          <p class="cart-item-title">${p.title}</p>
          <p class="cart-item-sub">${p.sub}</p>
          <div class="qty" role="group" aria-label="Quantity for ${p.title}">
            <button data-dec="${id}" aria-label="Decrease quantity">−</button>
            <span aria-live="polite">${q}</span>
            <button data-inc="${id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <div class="cart-item-end">
          <span class="cart-item-price">${money(p.price * q)}</span>
          <button class="remove-btn" data-remove="${id}">Remove</button>
        </div>
      </li>`;
    }).join('');

    // Free-shipping progress (gift wrap excluded from the threshold)
    const goods = total - (gift && n ? GIFT_PRICE : 0);
    const pct = Math.min(100, (goods / FREE_SHIPPING) * 100);
    $('#ship-fill').style.width = pct + '%';
    $('.ship-bar').setAttribute('aria-valuenow', Math.round(pct));
    $('#ship-msg').innerHTML = goods >= FREE_SHIPPING
      ? 'You’ve unlocked <strong>complimentary shipping</strong>. Enjoy.'
      : `You’re <strong>${money(FREE_SHIPPING - goods)}</strong> away from complimentary shipping`;

    // Upsells: pair a book the customer doesn't have yet with relevant add-ons
    const bookSuggestion = BOOKS.find((b) => !cart[b.id] && Object.keys(cart).some((id) => byId(id).kind === 'book'))
      || BOOKS.find((b) => !cart[b.id]);
    const suggestions = [...ADDONS.filter((a) => !cart[a.id]).slice(0, 2), bookSuggestion]
      .filter(Boolean).map((p) => ({ ...byId(p.id) })).slice(0, 3);
    $('#upsell-list').innerHTML = suggestions.map((p) => `
      <li class="upsell">
        ${miniCover(p)}
        <div>
          <p class="upsell-title">${p.title}</p>
          <p class="upsell-sub">${p.sub}</p>
          <p class="upsell-price">${money(p.price)}</p>
        </div>
        <button class="upsell-add" data-add="${p.id}" data-upsell aria-label="Add ${p.title} to bag">Add</button>
      </li>`).join('');
    $('.upsells').hidden = suggestions.length === 0;

    $('#cart-subtotal').textContent = money(total);
    $('#checkout-btn').disabled = n === 0;
    save();
  }

  function addToCart(id, btn) {
    cart[id] = (cart[id] || 0) + 1;
    renderCart();
    cartCount.classList.remove('bump'); void cartCount.offsetWidth; cartCount.classList.add('bump');
    if (btn && btn.classList.contains('add-btn')) {
      btn.classList.add('added'); btn.textContent = 'Added';
      setTimeout(() => { btn.classList.remove('added'); btn.textContent = 'Add to Cart'; }, 1600);
    }
    if (!drawer.classList.contains('is-open')) openCart(btn);
  }

  /* ---------- 4. Drawer open / close with focus management ---------- */
  let lastFocus = null;
  function openCart(trigger) {
    lastFocus = trigger || document.activeElement;
    overlay.hidden = false;
    requestAnimationFrame(() => overlay.classList.add('is-open'));
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    cartBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
    setTimeout(() => $('#cart-close').focus(), 60);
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

  // Keep keyboard focus inside the open drawer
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

  // One delegated listener for every add / qty / remove button on the page
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-add],[data-inc],[data-dec],[data-remove]');
    if (!t) return;
    const d = t.dataset;
    if (d.add) {
      addToCart(d.add, t);
      if ('upsell' in d) toast(`${byId(d.add).title} added`);
    }
    if (d.inc) { cart[d.inc]++; renderCart(); }
    if (d.dec) { if (--cart[d.dec] <= 0) delete cart[d.dec]; renderCart(); }
    if (d.remove) { delete cart[d.remove]; renderCart(); $('#cart-close').focus(); }
  });

  /* ---------- 5. Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  /* ---------- 6. Header: scroll state, mobile menu, search ---------- */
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
    const list = (q ? ALL.filter((p) => (p.title + ' ' + p.sub + ' ' + (p.tags || '')).toLowerCase().includes(q)) : BOOKS.slice(0, 4));
    results.innerHTML = list.length
      ? list.map((p) => `<li><button data-add="${p.id}">${miniCover(p)}<span><strong>${p.title}</strong><small>${p.sub} · ${money(p.price)}</small></span></button></li>`).join('')
      : `<li class="empty">Nothing found for “${q}”. Try “mandala”, “nature” or “gift”.</li>`;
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

  /* ---------- 7. Preview lightbox ---------- */
  const lb = $('#lightbox'), lbImg = $('#lb-img'), lbCap = $('#lb-cap');
  const pages = $$('.preview-item');
  let lbIndex = 0, lbTrigger = null;
  function showPage(i) {
    lbIndex = (i + pages.length) % pages.length;
    const img = $('img', pages[lbIndex]);
    lbImg.src = img.src; lbImg.alt = img.alt;
    lbCap.textContent = `${$('span', pages[lbIndex]).textContent} — page ${lbIndex + 1} of ${pages.length}`;
  }
  pages.forEach((btn, i) => btn.addEventListener('click', () => {
    lbTrigger = btn; showPage(i); lb.hidden = false; document.body.classList.add('no-scroll'); $('#lb-close').focus();
  }));
  function closeLb() { lb.hidden = true; document.body.classList.remove('no-scroll'); if (lbTrigger) lbTrigger.focus(); }
  $('#lb-close').addEventListener('click', closeLb);
  $('#lb-prev').addEventListener('click', () => showPage(lbIndex - 1));
  $('#lb-next').addEventListener('click', () => showPage(lbIndex + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });

  // Global keyboard shortcuts: Esc closes whatever is open, arrows page the lightbox
  document.addEventListener('keydown', (e) => {
    if (!lb.hidden) {
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowRight') showPage(lbIndex + 1);
      if (e.key === 'ArrowLeft') showPage(lbIndex - 1);
      return;
    }
    if (e.key === 'Escape') {
      if (drawer.classList.contains('is-open')) closeCart();
      else if (!searchPanel.hidden) toggleSearch(false);
    }
  });

  /* ---------- 8. Newsletter ---------- */
  const form = $('#newsletter-form'), email = $('#email'), note = $('#form-note');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim());
    email.setAttribute('aria-invalid', String(!ok));
    if (!ok) {
      note.className = 'form-note error';
      note.textContent = 'Please enter a valid email address so we can send your page.';
      email.focus();
      return;
    }
    note.className = 'form-note success';
    note.innerHTML = 'Thank you, it’s on its way. Can’t wait? <a href="assets/page-mandala.svg" download="quiet-hours-free-mandala.svg">Download your free page now</a>.';
    form.reset();
  });

  /* ---------- 9. Gentle fade-in on scroll ---------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        // small stagger for siblings in the same row
        const sibs = Array.from(en.target.parentElement.children);
        en.target.style.transitionDelay = Math.min(sibs.indexOf(en.target), 5) * 80 + 'ms';
        en.target.classList.add('is-visible');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  renderCart();
})();
