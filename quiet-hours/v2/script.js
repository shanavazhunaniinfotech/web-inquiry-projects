/* ==========================================================
   DoodlePop — Homepage, Version 2 interactions
   1. Intro animations (word rise, book fan, count-up)
   2. Best-seller rail (render, filter, drag, arrows, progress)
   3. Side cart (progress steps, upsell rail, gift switch)
   4. Header (hide on scroll, search, mobile menu)
   5. Before/after page compare
   6. Reviews slider, newsletter, reveals, cursor, magnetic buttons
   ========================================================== */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const money = (n) => '$' + n.toFixed(2);
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(pointer: fine)').matches;
  const A = '../assets/';
  const FREE_SHIPPING = 35, GIFT_PRICE = 4;

  /* ---------- Catalogue ---------- */
  const BOOKS = [
    { id: 'dino',   title: 'Dino Stomp!',    sub: 'Dinosaurs · 50 pages',        price: 14.99, c: '#FFD3DE', art: 'dino',   age: '4–8', group: 'older', rating: '4.9', reviews: 842,  tag: 'New', tags: 'dinosaur dino roar' },
    { id: 'owl',    title: 'Hoot & Friends', sub: 'Woodland animals · 50 pages', price: 12.99, c: '#FFEFA8', art: 'owl',    age: '3–6', group: 'young', rating: '4.9', reviews: 1204, tag: 'Best seller', tags: 'owl animals forest woodland' },
    { id: 'rocket', title: 'Blast Off!',     sub: 'Space adventures · 48 pages', price: 14.99, c: '#DCD1FF', art: 'rocket', age: '5–9', group: 'older', rating: '4.8', reviews: 653,  tags: 'space rocket planets stars' },
    { id: 'whale',  title: 'Splash Pals',    sub: 'Under the sea · 48 pages',    price: 12.99, c: '#C8F0DE', art: 'whale',  age: '3–7', group: 'young', rating: '4.9', reviews: 511,  tags: 'ocean sea whale fish' },
    { id: 'cat',    title: 'Purr-fect Pets', sub: 'Kittens & puppies · 50 pages', price: 12.99, c: '#CFE6FF', art: 'cat',    age: '3–6', group: 'young', rating: '4.8', reviews: 470,  tags: 'cat kitten pets puppy animals' },
    { id: 'garden', title: 'Bloom & Buzz',   sub: 'Flowers & bugs · 44 pages',   price: 11.99, c: '#E4F7B5', art: 'garden', age: '3–7', group: 'young', rating: '4.8', reviews: 388,  tag: 'Gift pick', tags: 'flowers garden butterfly bugs nature' }
  ];
  const ADDONS = [
    { id: 'crayons', title: 'Jumbo Crayon Tin', sub: '24 washable crayons', price: 9.99, c: '#FFEFA8',
      icon: '<svg viewBox="0 0 40 40" stroke="#15151F" stroke-width="1.6"><rect x="7" y="12" width="7" height="22" rx="2" fill="#FF6B4A"/><path d="M7 12l3.5-7L14 12Z" fill="#FF6B4A"/><rect x="16.5" y="10" width="7" height="24" rx="2" fill="#5AA9FF"/><path d="M16.5 10 20 3l3.5 7Z" fill="#5AA9FF"/><rect x="26" y="12" width="7" height="22" rx="2" fill="#2DBE87"/><path d="M26 12l3.5-7L33 12Z" fill="#2DBE87"/></svg>' },
    { id: 'stickers', title: 'Sparkle Stickers', sub: '120 reward stickers', price: 5.99, c: '#FFD3DE',
      icon: '<svg viewBox="0 0 40 40" stroke="#15151F" stroke-width="1.6"><path d="M20 4l4.5 9.5 10.5 1.2-7.8 7.2 2.2 10.3L20 27l-9.4 5.2 2.2-10.3L5 14.7l10.5-1.2Z" fill="#FFC93C"/></svg>' },
    { id: 'printables', title: 'Rainy Day Printables', sub: '30-page PDF', price: 4.99, c: '#C8F0DE',
      icon: '<svg viewBox="0 0 40 40" stroke="#15151F" stroke-width="1.6"><rect x="9" y="6" width="22" height="28" rx="3" fill="#fff"/><circle cx="20" cy="18" r="6" fill="#FF8FB1"/><path d="M14 28h12"/></svg>' }
  ];
  const ALL = [...BOOKS.map((b) => ({ ...b, kind: 'book' })), ...ADDONS.map((a) => ({ ...a, kind: 'addon' }))];
  const byId = (id) => ALL.find((p) => p.id === id);
  const media = (p) => p.kind === 'addon' ? p.icon : `<img src="${A}art-${p.art}.svg" alt="">`;

  /* ---------- 1. Intro ---------- */
  $$('.hero-title .w').forEach((w, i) => w.style.setProperty('--d', i));
  const fan = $('#fan');
  $$('.fan-card', fan).forEach((c) => { c.style.zIndex = 10 - Math.abs(+c.style.getPropertyValue('--i')); });
  requestAnimationFrame(() => {
    document.body.classList.add('loaded');
    setTimeout(() => fan.classList.add('open'), reduce ? 0 : 600);
  });
  if (fine && !reduce) {
    const hero = $('.hero');
    hero.addEventListener('mousemove', (e) => {
      const x = e.clientX / window.innerWidth - 0.5;
      fan.style.setProperty('--tilt', (x * 6).toFixed(2) + 'deg');
      $$('.fan-card', fan).forEach((c) => c.style.setProperty('--tilt', (x * 6).toFixed(2) + 'deg'));
    });
  }
  // count-up numbers in the proof bar
  function countUp(el) {
    const end = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now(), dur = 1600;
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
      el.textContent = v.toLocaleString() + suf;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------- 2. Rail ---------- */
  const rail = $('#rail');
  rail.innerHTML = BOOKS.map((b) => `
    <li class="card" data-group="${b.group}">
      <div class="card-media" style="--c:${b.c}">
        ${b.tag ? `<span class="card-tag${b.tag === 'New' ? ' new' : ''}">${b.tag}</span>` : ''}
        <div class="bk" style="--bg:#fff" role="img" aria-label="${esc(b.title)} book cover"><img src="${A}art-${b.art}.svg" alt="" loading="lazy" width="400" height="400"><span>${esc(b.title)}</span></div>
        <button class="quick-add" data-add="${b.id}" aria-label="Add ${esc(b.title)} to cart"><span class="qa-plus" aria-hidden="true">+</span><span class="qa-text">Add to Cart</span></button>
      </div>
      <div class="card-info">
        <div class="card-row"><h3>${esc(b.title)}</h3><span class="card-price">${money(b.price)}</span></div>
        <p class="card-meta"><span>Ages ${b.age}</span><span>${b.sub.split(' · ')[1]}</span><span><span class="stars" aria-hidden="true">★</span> ${b.rating} (${b.reviews.toLocaleString()})</span></p>
      </div>
    </li>`).join('');

  const railBar = $('#rail-bar');
  function railProgress() {
    const max = rail.scrollWidth - rail.clientWidth;
    const vis = rail.clientWidth / rail.scrollWidth;
    railBar.style.width = Math.max(vis * 100, 12) + '%';
    railBar.style.transform = `translateX(${max > 0 ? (rail.scrollLeft / max) * ((1 / Math.max(vis, .12)) - 1) * 100 : 0}%)`;
  }
  rail.addEventListener('scroll', railProgress, { passive: true });
  window.addEventListener('resize', railProgress);
  const step = () => ($('.card:not(.hidden)', rail)?.offsetWidth || 300) + 22;
  $('#prev').addEventListener('click', () => rail.scrollBy({ left: -step(), behavior: 'smooth' }));
  $('#next').addEventListener('click', () => rail.scrollBy({ left: step(), behavior: 'smooth' }));
  rail.addEventListener('keydown', (e) => {
    if (e.target !== rail) return;
    if (e.key === 'ArrowRight') rail.scrollBy({ left: step(), behavior: 'smooth' });
    if (e.key === 'ArrowLeft') rail.scrollBy({ left: -step(), behavior: 'smooth' });
  });
  // drag to scroll with the mouse
  let dragX = null, startLeft = 0, moved = false;
  rail.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || e.target.closest('button')) return; dragX = e.clientX; startLeft = rail.scrollLeft; moved = false; });
  window.addEventListener('pointermove', (e) => {
    if (dragX === null) return;
    const dx = e.clientX - dragX;
    if (Math.abs(dx) > 5) { moved = true; rail.classList.add('dragging'); }
    rail.scrollLeft = startLeft - dx;
  });
  window.addEventListener('pointerup', () => { dragX = null; setTimeout(() => rail.classList.remove('dragging'), 0); });
  rail.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  // age filters
  $$('.filter').forEach((f) => f.addEventListener('click', () => {
    $$('.filter').forEach((x) => { x.classList.toggle('is-active', x === f); x.setAttribute('aria-pressed', String(x === f)); });
    $$('.card', rail).forEach((c) => c.classList.toggle('hidden', f.dataset.filter !== 'all' && c.dataset.group !== f.dataset.filter));
    rail.scrollTo({ left: 0 });
    requestAnimationFrame(railProgress);
  }));
  railProgress();

  /* ---------- 3. Cart ---------- */
  let cart = {}, gift = false;
  try {
    const s = JSON.parse(localStorage.getItem('dp2-cart') || '{}');
    cart = s.items || {}; gift = !!s.gift;
    Object.keys(cart).forEach((id) => { if (!byId(id)) delete cart[id]; });
  } catch (e) {}
  const save = () => { try { localStorage.setItem('dp2-cart', JSON.stringify({ items: cart, gift })); } catch (e) {} };
  const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const goods = () => Object.entries(cart).reduce((s, [id, q]) => s + byId(id).price * q, 0);

  const drawer = $('#cart-drawer'), overlay = $('#overlay'), cartBtn = $('#cart-open'), giftInput = $('#gift-wrap');
  giftInput.checked = gift;

  function renderCart() {
    const n = count(), g = goods(), total = g + (gift && n ? GIFT_PRICE : 0);
    $('.cart-count').textContent = n;
    cartBtn.setAttribute('aria-label', `Open cart, ${n} item${n === 1 ? '' : 's'}`);
    $('#cart-head-count').textContent = n;
    drawer.classList.toggle('is-empty', n === 0);

    $('#cart-items').innerHTML = Object.entries(cart).map(([id, q]) => {
      const p = byId(id);
      return `<li>
        <span class="ci-img" style="--c:${p.c}" aria-hidden="true">${media(p)}</span>
        <div>
          <p class="ci-title">${esc(p.title)}</p>
          <p class="ci-sub">${p.sub}</p>
          <div class="qty" role="group" aria-label="Quantity for ${esc(p.title)}">
            <button data-dec="${id}" aria-label="Decrease quantity">−</button><span>${q}</span><button data-inc="${id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <div class="ci-end"><span class="ci-price">${money(p.price * q)}</span><button class="ci-remove" data-remove="${id}">Remove</button></div>
      </li>`;
    }).join('');

    const pct = Math.min(100, (g / FREE_SHIPPING) * 100);
    $('#ship-fill').style.width = pct + '%';
    $('.ship-bar').setAttribute('aria-valuenow', Math.round(pct));
    $('#ship-msg').innerHTML = g >= FREE_SHIPPING
      ? '🎉 You’ve unlocked <strong>free shipping</strong> and a free sticker sheet!'
      : g >= 20 ? `Free sticker sheet unlocked! <strong>${money(FREE_SHIPPING - g)}</strong> more for free shipping`
      : `You’re <strong>${money(FREE_SHIPPING - g)}</strong> away from free shipping`;
    const steps = $$('.ship-steps li');
    steps[0].classList.toggle('done', n > 0); steps[1].classList.toggle('done', g >= 20); steps[2].classList.toggle('done', g >= FREE_SHIPPING);

    const picks = [...ADDONS.filter((a) => !cart[a.id]), ...BOOKS.filter((b) => !cart[b.id])].slice(0, 5).map((p) => byId(p.id));
    $('#upsell-list').innerHTML = picks.map((p) => `
      <li class="upsell">
        <div class="up-media" style="--c:${p.c}">${media(p)}<button class="up-add" data-add="${p.id}" data-upsell aria-label="Add ${esc(p.title)} to bag">+</button></div>
        <p class="up-title">${esc(p.title)}</p><p class="up-price">${money(p.price)}</p>
      </li>`).join('');
    $('.upsells').hidden = picks.length === 0;

    $('#cart-subtotal').textContent = money(total);
    $('#checkout-btn').disabled = n === 0;
    save();
  }

  function addToCart(id, btn) {
    cart[id] = (cart[id] || 0) + 1;
    renderCart();
    cartBtn.classList.remove('bump'); void cartBtn.offsetWidth; cartBtn.classList.add('bump');
    if (btn && btn.classList.contains('quick-add')) {
      btn.classList.add('added'); $('.qa-plus', btn).textContent = '✓';
      setTimeout(() => { btn.classList.remove('added'); $('.qa-plus', btn).textContent = '+'; }, 1500);
    }
    if (!drawer.classList.contains('is-open')) setTimeout(() => openCart(btn), 250);
  }

  let lastFocus = null;
  function openCart(trigger) {
    lastFocus = trigger || document.activeElement;
    overlay.hidden = false; requestAnimationFrame(() => overlay.classList.add('is-open'));
    drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false');
    cartBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
    setTimeout(() => $('#cart-close').focus(), 80);
  }
  function closeCart() {
    overlay.classList.remove('is-open');
    drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true');
    cartBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
    setTimeout(() => { overlay.hidden = true; }, 450);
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
  $('#cart-empty-shop').addEventListener('click', () => { closeCart(); $('#shop').scrollIntoView(); });
  giftInput.addEventListener('change', () => { gift = giftInput.checked; renderCart(); });
  $('#checkout-btn').addEventListener('click', () => toast('Checkout opens on the live store. This is a design preview.'));

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-add],[data-inc],[data-dec],[data-remove]');
    if (!t) return;
    const d = t.dataset;
    if (d.add) { addToCart(d.add, t); if ('upsell' in d) toast(`${byId(d.add).title} added`); }
    if (d.inc) { cart[d.inc]++; renderCart(); }
    if (d.dec) { if (--cart[d.dec] <= 0) delete cart[d.dec]; renderCart(); }
    if (d.remove) { delete cart[d.remove]; renderCart(); $('#cart-close').focus(); }
  });

  let toastTimer;
  function toast(msg) {
    const el = $('#toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  /* ---------- 4. Header ---------- */
  const header = $('.site-header');
  let lastY = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const menuOpen = !$('#mobile-nav').hidden || !$('#search-panel').hidden;
    header.classList.toggle('hide', y > lastY && y > 400 && !menuOpen);
    lastY = y;
  }, { passive: true });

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
      ? list.map((p) => `<li><button data-add="${p.id}" aria-label="Add ${esc(p.title)} to bag"><span class="sr-img" style="--c:${p.c}">${media(p)}</span><span><strong>${esc(p.title)}</strong><small>${p.sub} · ${money(p.price)}</small></span></button></li>`).join('')
      : `<li class="empty">Nothing for “${esc(q)}” yet. Try “dino”, “space” or “cat”.</li>`;
  }
  function toggleSearch(force) {
    const open = typeof force === 'boolean' ? force : searchPanel.hidden;
    searchPanel.hidden = !open;
    searchBtn.setAttribute('aria-expanded', String(open));
    if (open) { header.classList.remove('hide'); renderSearch(searchInput.value); searchInput.focus(); } else searchBtn.focus();
  }
  searchBtn.addEventListener('click', () => toggleSearch());
  $('#search-close').addEventListener('click', () => toggleSearch(false));
  searchInput.addEventListener('input', () => renderSearch(searchInput.value));

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (drawer.classList.contains('is-open')) closeCart();
    else if (!searchPanel.hidden) toggleSearch(false);
  });

  /* ---------- 5. Before / after compare ---------- */
  const compare = $('#compare'), range = $('#cmp-range');
  const setPos = (v) => compare.style.setProperty('--pos', v + '%');
  range.addEventListener('input', () => setPos(range.value));
  $$('.thumb').forEach((t) => t.addEventListener('click', () => {
    $$('.thumb').forEach((x) => { x.classList.toggle('is-active', x === t); x.setAttribute('aria-selected', String(x === t)); });
    const n = t.dataset.name;
    $('#cmp-line').src = `${A}page-${n}.svg`;
    $('#cmp-line').alt = `${t.dataset.book} coloring page shown as line art on one side and fully colored on the other`;
    $('#cmp-color').src = `${A}page-${n}-color.svg`;
    $('#from-book').textContent = t.dataset.book;
    compare.classList.remove('swapping'); void compare.offsetWidth; compare.classList.add('swapping');
  }));
  // a gentle sweep when the slider first comes into view, as a hint
  function sweep() {
    if (reduce) return;
    const t0 = performance.now();
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / 2200);
      const v = 50 + Math.sin(k * Math.PI * 2) * 30 * (1 - k);
      setPos(v.toFixed(1)); range.value = v;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------- 6a. Reviews ---------- */
  const quotes = $$('.quote'), dots = $$('.q-dot');
  let qi = 0, qTimer;
  function showQuote(i) {
    qi = (i + quotes.length) % quotes.length;
    quotes.forEach((q, k) => q.classList.toggle('is-active', k === qi));
    dots.forEach((d, k) => { d.classList.toggle('is-active', k === qi); d.setAttribute('aria-pressed', String(k === qi)); });
  }
  const autoplay = () => { clearInterval(qTimer); if (!reduce) qTimer = setInterval(() => showQuote(qi + 1), 6000); };
  dots.forEach((d, k) => d.addEventListener('click', () => { showQuote(k); autoplay(); }));
  $('#quotes').addEventListener('mouseenter', () => clearInterval(qTimer));
  $('#quotes').addEventListener('mouseleave', autoplay);
  autoplay();

  /* ---------- 6b. Newsletter ---------- */
  const form = $('#newsletter-form'), email = $('#email'), note = $('#form-note');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim());
    email.setAttribute('aria-invalid', String(!ok));
    if (!ok) { note.className = 'form-note error'; note.textContent = 'Hmm, that email doesn’t look quite right.'; email.focus(); return; }
    note.className = 'form-note success';
    note.innerHTML = 'You’re in! Your free page is on its way. <a href="../assets/page-cat.svg" download="doodlepop-free-kitty-page.svg">Download it now</a>.';
    form.reset();
  });

  /* ---------- 6c. Scroll reveals ---------- */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      if (el.classList.contains('reveal')) {
        const sibs = Array.from(el.parentElement.children).filter((x) => x.classList.contains('reveal'));
        el.style.transitionDelay = Math.min(sibs.indexOf(el), 4) * 90 + 'ms';
        el.classList.add('is-visible');
        setTimeout(() => { el.style.transitionDelay = ''; }, 1500);
      }
      if (el.classList.contains('proof')) $$('[data-count]', el).forEach(countUp);
      if (el === compare) setTimeout(sweep, 500);
      io.unobserve(el);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' }) : null;
  if (io) { $$('.reveal').forEach((el) => io.observe(el)); io.observe($('.proof')); io.observe(compare); }
  else $$('.reveal').forEach((el) => el.classList.add('is-visible'));

  /* ---------- 6d. Cursor + magnetic buttons ---------- */
  if (fine && !reduce) {
    const cur = $('.cursor');
    let x = -100, y = -100, cx = -100, cy = -100;
    window.addEventListener('mousemove', (e) => { x = e.clientX; y = e.clientY; cur.classList.add('on'); }, { passive: true });
    document.addEventListener('mouseleave', () => cur.classList.remove('on'));
    const loop = () => { cx += (x - cx) * 0.2; cy += (y - cy) * 0.2; cur.style.transform = `translate(${cx}px, ${cy}px)`; requestAnimationFrame(loop); };
    loop();
    document.addEventListener('mouseover', (e) => cur.classList.toggle('big', !!e.target.closest('a, button, .compare, .rail')));

    $$('.magnetic').forEach((b) => {
      b.addEventListener('mousemove', (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
      });
      b.addEventListener('mouseleave', () => { b.style.transform = ''; });
    });
  }

  renderCart();
})();
