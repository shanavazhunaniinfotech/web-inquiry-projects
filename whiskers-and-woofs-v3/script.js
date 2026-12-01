/* Whiskers & Woofs — Living page (V3)
   Signature moments: 1 hero film + finder · 2 pinned "A day with your pet" · 3 shelf tilt + fly-to-cart
                      4 self-drawing services path · 5 Giulia arch reveal + word-by-word quote
   Everything degrades: no GSAP / reduced motion / small screens get the plain, fully readable page. */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const mqReduce = matchMedia('(prefers-reduced-motion: reduce)');
  const reduce = mqReduce.matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const conn = navigator.connection || {};
  const lowData = conn.saveData || /(^|-)2g/.test(conn.effectiveType || '');
  const G = window.gsap, ST = window.ScrollTrigger;
  const hasGsap = !!(G && ST) && !reduce;
  if (hasGsap) G.registerPlugin(ST);
  const DELIVERY = 130;
  const fmt = n => 'R ' + n.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/[  ]/g, ' ');
  const fmt0 = n => fmt(n).replace(',00', '');
  const IMG = k => `media/p/${k}.webp`;

  /* ---------- Catalogue: real products, prices & photos from the client's store ---------- */
  const P = {
    'finger-clicker': { name: 'Finger Clicker', brand: 'Rosewood', price: 79, pet: 'both', needs: ['training'], why: 'Marks the exact moment your pet gets it right.', tone: 'b', tag: 'Giulia’s pick' },
    'bird-chaser': { name: 'Bird Melody Chaser', brand: 'GiGwi', price: 179, pet: 'cat', needs: ['play', 'training'], why: 'Sound-activated chirps spark the hunting instinct.', tone: 'a' },
    'harness-blue': { name: 'Re-Cotton Harness (Small) – Blue', brand: 'WAUDOG', price: 205, pet: 'dog', needs: ['outdoors', 'training'], why: 'Soft recycled cotton, pressure kept off the neck.', tone: 'c', tag: 'Eco' },
    'treat-tumble': { name: 'Treat Tumble (small)', brand: 'Puzzle feeder', price: 189, pet: 'dog', needs: ['play', 'settle'], why: 'Slows fast eaters and gives busy minds a job.', tone: 'b' },
    'liker': { name: 'Liker Ball 7', brand: 'Liker', price: 75, pet: 'dog', needs: ['outdoors', 'play'], why: 'Soft, floating and easy on teeth for fetch.', tone: 'a' },
    'catnip-jar': { name: 'Catnip Herbs Glass Jar', brand: 'Feline Flair', price: 79, pet: 'cat', needs: ['settle', 'play'], why: 'Refreshes toys and invites cats to new beds.', tone: 'c' },
    'orka-bone': { name: 'Orka Bone', brand: 'Petstages', price: 199, pet: 'dog', needs: ['settle', 'play'], why: 'A durable chew for winding down in the evening.', tone: 'b', tag: 'Tough chewers' },
    'catnip-mice': { name: 'Catnip Chew Mice', brand: 'Catnip toy', price: 115, pet: 'cat', needs: ['settle', 'play'], why: 'Light, batt-able and filled with catnip.', tone: 'a' },
    'mouse-chaser': { name: 'Mouse Melody Chaser', brand: 'GiGwi', price: 129, pet: 'cat', needs: ['play'], why: 'Squeaks on touch for solo play.', tone: 'c' },
    'cricket-chaser': { name: 'Cricket Melody Chaser', brand: 'GiGwi', price: 155, pet: 'cat', needs: ['play'], why: 'Chirping cricket that keeps curiosity going.', tone: 'b' },
    'catnip-spray': { name: 'Catnip Spray', brand: 'Catnip', price: 39, pet: 'cat', needs: ['settle', 'training'], why: 'Encourage use of a new scratcher or bed.', tone: 'a' },
    'harness-etno': { name: 'Etno Green Harness (Small)', brand: 'WAUDOG', price: 245, pet: 'dog', needs: ['outdoors'], why: 'Adjustable fit for calm, comfortable walks.', tone: 'b' },
    'rope-bone': { name: 'Rope Bone (Medium)', brand: 'Rope toy', price: 139, pet: 'dog', needs: ['play', 'training'], why: 'A tug reward for training games.', tone: 'c' },
    'avocado': { name: 'Avocado Toy (Small)', brand: 'Plush toy', price: 65, pet: 'dog', needs: ['settle', 'play'], why: 'A gentle comfort toy for small dogs and puppies.', tone: 'a' }
  };
  const SVC = {
    'svc-assess': { name: 'Behaviour Assessment: Initial', price: 950, meta: 'In-home consult with Giulia' },
    'svc-package': { name: 'Behaviour Assessment: Package', price: 3750, meta: 'Assessment, plan & follow-ups' },
    'svc-train': { name: 'Pet Training at Home: Initial', price: 550, meta: 'Training session' }
  };
  const SHELF = ['finger-clicker', 'bird-chaser', 'harness-blue', 'treat-tumble', 'liker', 'catnip-jar', 'orka-bone', 'catnip-mice'];
  const getItem = id => {
    if (id.startsWith('gift-')) { const a = +id.slice(5); return { name: `eGift card · ${fmt0(a)}`, price: a, meta: 'Delivered by email', noShip: true, kind: 'gift' }; }
    if (SVC[id]) return { ...SVC[id], noShip: true, kind: 'svc' };
    return P[id] ? { ...P[id], img: IMG(id) } : null;
  };
  const plus = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  const shield = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="m9 12 2 2 4-4"/></svg>';
  const giftIc = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M4 13h16M12 9v11M12 9c-2-4-6-4-6-1.5S10 9 12 9zM12 9c2-4 6-4 6-1.5S14 9 12 9z"/></svg>';

  /* ---------- Render product UI ---------- */
  $('#grid').innerHTML = SHELF.map(id => {
    const p = P[id];
    return `<li class="card" data-cursor="shop">
      <div class="card__stage tone-${p.tone}">${p.tag ? `<span class="card__tag">${p.tag}</span>` : ''}
        <img class="card__img" src="${IMG(id)}" alt="${p.name}" loading="lazy">
        <span class="card__glare"></span></div>
      <div class="card__body"><span class="card__brand">${p.brand}</span><h3>${p.name}</h3><p class="card__why">${p.why}</p>
        <div class="card__row"><span class="card__price">${fmt(p.price)}</span><button class="add" data-add="${id}" aria-label="Add ${p.name} to cart">${plus}</button></div></div></li>`;
  }).join('');
  $$('.scene__prods').forEach(ul => {
    ul.innerHTML = ul.dataset.products.split(',').map(id => {
      const p = P[id];
      return `<li class="mini"><div class="mini__img"><img src="${IMG(id)}" alt="" loading="lazy"></div><b>${p.name}</b>
        <div class="mini__row"><span>${fmt0(p.price)}</span><button class="add" data-add="${id}" aria-label="Add ${p.name} to cart">${plus}</button></div></li>`;
    }).join('');
  });

  /* ---------- Hero video (skipped on Save-Data / 2G / reduced motion: poster only) ---------- */
  const video = $('#heroVideo');
  const small = matchMedia('(max-width: 699px)').matches;
  if (small) video.poster = video.dataset.posterMobile;
  if (!reduce && !lowData) {
    if (small) video.innerHTML = `<source src="${video.dataset.srcMobile}" type="video/mp4">`;
    else video.innerHTML = `<source src="${video.dataset.srcDesktopWebm}" type="video/webm"><source src="${video.dataset.srcDesktopMp4}" type="video/mp4">`;
    video.preload = 'auto'; video.load();
    const tryPlay = () => video.play().catch(() => {});
    tryPlay();
    new IntersectionObserver(([e]) => e.isIntersecting ? tryPlay() : video.pause()).observe(video);
  }

  /* ---------- Hero: words slide up, products drift & follow the cursor ---------- */
  const hero = $('.hero');
  if (hasGsap) {
    G.to('.hero__title .w', { y: 0, duration: 1.2, ease: 'expo.out', stagger: .09, delay: .15 });
    G.from(['.hero__tag', '.hero__facts', '.hero__ctas', '.finder'], { y: 28, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, delay: .55 });
    G.from('.float', { opacity: 0, scale: .6, duration: 1.4, ease: 'expo.out', stagger: .1, delay: .4 });
    $$('.float').forEach((el, i) => {
      G.to(el, { yPercent: i % 2 ? 14 : -14, rotation: i % 2 ? 6 : -6, duration: 3.2 + i * .6, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    });
    G.to('.hero__video', { yPercent: 8, scale: 1.1, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    G.to('.hero__floats', { yPercent: -30, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    if (finePointer) {
      const movers = $$('.float').map(el => ({ d: +el.dataset.depth, x: G.quickTo(el, 'x', { duration: 1.2, ease: 'power3' }), y: G.quickTo(el, 'y', { duration: 1.2, ease: 'power3' }) }));
      hero.addEventListener('pointermove', e => {
        const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5;
        movers.forEach(m => { m.x(-nx * m.d * 2); m.y(-ny * m.d * 2); });
      });
    }
  } else {
    hero.classList.add('is-ready');
  }

  /* ---------- Finder: three steps, animated transitions, fanning results ---------- */
  const finder = $('#finder'), steps = $$('.fstep', finder), dots = $$('.finder__dots li', finder);
  const back = $('#finderBack'), live = $('#finderLive');
  let cur = 0;
  const AGE = { young: { cat: 'kitten', dog: 'puppy' }, adult: { cat: 'adult cat', dog: 'adult dog' }, senior: { cat: 'senior cat', dog: 'senior dog' } };
  const NEED = {
    play: ['Play & enrichment', 'Short daily play builds confidence and eases boredom.'],
    training: ['Training & behaviour', 'Mark, reward, repeat. Short sessions work best.'],
    outdoors: ['Walks & outdoors', 'Comfortable fit first, then make coming back worth it.'],
    settle: ['Settling & calm', 'Chewing, sniffing and routine help pets settle.']
  };
  function go(n) {
    if (n === cur) return;
    steps[cur].classList.remove('is-active');
    steps[cur].classList.toggle('is-out', n > cur);
    steps[n].classList.remove('is-out');
    steps[n].classList.add('is-active');
    cur = n;
    dots.forEach((d, i) => d.classList.toggle('on', i <= Math.min(n, 2)));
    back.hidden = n === 0;
    const focusEl = n === 3 ? steps[3] : $('input', steps[n]);
    setTimeout(() => focusEl && focusEl.focus({ preventScroll: true }), 80);
  }
  finder.addEventListener('change', e => {
    const t = e.target;
    if (t.name === 'pet') $('.js-young').textContent = t.value === 'cat' ? 'Kitten' : 'Puppy';
    if (t.name === 'pet') { live.textContent = 'Step 2 of 3: age'; setTimeout(() => go(1), 260); }
    if (t.name === 'age') { live.textContent = 'Step 3 of 3: need'; setTimeout(() => go(2), 260); }
    if (t.name === 'need') setTimeout(showResult, 260);
  });
  back.addEventListener('click', () => go(Math.max(0, cur - 1)));
  finder.addEventListener('submit', e => e.preventDefault());
  function showResult() {
    const fd = new FormData(finder), pet = fd.get('pet') || 'cat', age = fd.get('age') || 'adult', need = fd.get('need') || 'play';
    const score = id => { const p = P[id]; if (p.pet !== pet && p.pet !== 'both') return -1; let s = 2; if (p.needs.includes(need)) s += 4 + (p.needs[0] === need ? 1 : 0); return s; };
    const picks = Object.keys(P).map(id => [id, score(id)]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]);
    $('#fresultEyebrow').textContent = `Giulia’s picks · ${NEED[need][0]}`;
    $('#fresultTitle').textContent = `For your ${AGE[age][pet]}`;
    $('#fresultNote').textContent = NEED[need][1];
    $('#fan').innerHTML = picks.map(id => `<li><div class="fan__img"><img src="${IMG(id)}" alt=""></div><b>${P[id].name}</b><div class="fan__row"><span>${fmt0(P[id].price)}</span><button class="add" type="button" data-add="${id}" aria-label="Add ${P[id].name} to cart">${plus}</button></div></li>`).join('');
    live.textContent = `Your recommendations: ${picks.map(id => P[id].name).join(', ')}`;
    go(3);
    if (hasGsap) G.from('#fan li', { y: 60, rotation: 0, xPercent: (i) => (1 - i) * 96, opacity: 0, duration: .9, ease: 'back.out(1.4)', stagger: .07, clearProps: 'opacity' });
  }

  /* ---------- Cart ---------- */
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem('ww-living-cart') || '{}'); } catch (_) { cart = {}; }
  const save = () => { try { localStorage.setItem('ww-living-cart', JSON.stringify(cart)); } catch (_) {} };
  const cartEl = $('#cart'), scrim = $('#scrim'), cartBtn = $('#cartOpen');
  let lastFocus = null;
  const art = it => it.img ? `<img src="${it.img}" alt="">` : (it.kind === 'gift' ? giftIc : shield);

  function render() {
    const ids = Object.keys(cart).filter(getItem);
    let count = 0, sub = 0, ship = false;
    $('#cartItems').innerHTML = ids.map(id => {
      const it = getItem(id), q = cart[id];
      count += q; sub += it.price * q; if (!it.noShip) ship = true;
      return `<li class="ci"><div class="ci__art">${art(it)}</div>
        <div><div class="ci__name">${it.name}</div><div class="ci__meta">${it.meta || it.brand || ''}</div>
        <div class="qty"><button data-dec="${id}" aria-label="Decrease quantity of ${it.name}">−</button><span>${q}</span><button data-inc="${id}" aria-label="Increase quantity of ${it.name}">+</button></div></div>
        <div class="ci__right"><span class="ci__price">${fmt(it.price * q)}</span><button class="ci__rm" data-rm="${id}">Remove</button></div></li>`;
    }).join('');
    const del = ship ? DELIVERY : 0;
    $('#cartEmpty').hidden = ids.length > 0;
    $('#cartCount').textContent = `${count} item${count === 1 ? '' : 's'}`;
    $('#cartSub').textContent = fmt(sub);
    $('#cartShip').textContent = ship ? fmt(DELIVERY) : (ids.length ? 'No delivery needed' : fmt(0));
    $('#cartTotal').textContent = fmt(sub + del);
    $('#hdrTotal').textContent = fmt(sub + del);
    const c = $('#hdrCount'); c.textContent = count; c.classList.toggle('has', count > 0);
    $('#checkout').disabled = !ids.length; $('#checkout').style.opacity = ids.length ? 1 : .5;
    $('#consultUp').hidden = ids.some(id => SVC[id]);
    // upsells: same pet / overlapping needs, not already in cart
    const inCart = new Set(ids), pets = new Set(ids.map(id => P[id]?.pet).filter(Boolean)), needs = new Set(ids.flatMap(id => P[id]?.needs || []));
    const ups = Object.keys(P).filter(id => !inCart.has(id)).map(id => {
      const p = P[id]; let s = SHELF.includes(id) ? 1 : 0;
      if (!pets.size || pets.has(p.pet) || p.pet === 'both') s += 2;
      p.needs.forEach(n => needs.has(n) && (s += 1));
      return [id, s];
    }).sort((a, b) => b[1] - a[1]).slice(0, 4).map(x => x[0]);
    $('#upsellTitle').textContent = ids.length ? 'Pairs well with your cart' : 'Giulia recommends';
    $('#upsellList').innerHTML = ups.map(id => `<li class="uc"><div class="uc__art tone-${P[id].tone}"><img src="${IMG(id)}" alt="" loading="lazy"></div><div class="uc__name">${P[id].name}</div><div class="uc__row"><b>${fmt0(P[id].price)}</b><button class="add" data-add="${id}" aria-label="Add ${P[id].name} to cart">${plus}</button></div></li>`).join('');
  }

  function bumpCart() { cartBtn.classList.remove('bump'); void cartBtn.offsetWidth; cartBtn.classList.add('bump'); }

  // Fly-to-cart: the product cutout arcs into the header cart
  function fly(fromImg, done) {
    const target = cartBtn.getBoundingClientRect();
    if (!hasGsap || !fromImg || target.width === 0) { done(); return; }
    const r = fromImg.getBoundingClientRect();
    const f = fromImg.cloneNode(); f.className = 'flyer'; f.removeAttribute('loading');
    Object.assign(f.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
    document.body.appendChild(f);
    const dx = target.left + target.width / 2 - (r.left + r.width / 2), dy = target.top + target.height / 2 - (r.top + r.height / 2);
    const tl = G.timeline({ onComplete: () => { f.remove(); done(); } });
    tl.to(f, { x: dx, duration: .85, ease: 'power2.inOut' }, 0)
      .to(f, { y: dy, duration: .85, ease: 'back.in(1.6)' }, 0)
      .to(f, { scale: .18, rotation: 25, duration: .85, ease: 'power2.in' }, 0)
      .to(f, { opacity: 0, duration: .15 }, .72);
  }

  function add(id, btn) {
    const it = getItem(id); if (!it) return;
    const src = btn && btn.closest('.card, .mini, .uc, .fan li, .search__res li');
    const img = src && $('img', src);
    if (btn && btn.classList.contains('add')) { btn.classList.add('done'); setTimeout(() => btn.classList.remove('done'), 900); }
    const finish = () => { cart[id] = (cart[id] || 0) + 1; save(); render(); bumpCart(); toast(`Added: ${it.name}`, true); };
    if (cartEl.classList.contains('is-open')) { cart[id] = (cart[id] || 0) + 1; save(); render(); return; }
    if (it.kind === 'svc' || it.kind === 'gift' || !img) { finish(); openCart(); return; }
    fly(img, finish);
  }
  function openCart() {
    lastFocus = document.activeElement;
    scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add('is-on'));
    cartEl.classList.add('is-open'); cartEl.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden'; lenis && lenis.stop();
    updateFab(); setTimeout(() => $('#cartClose').focus(), 60);
  }
  function closeCart() {
    scrim.classList.remove('is-on'); setTimeout(() => (scrim.hidden = true), 400);
    cartEl.classList.remove('is-open'); cartEl.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = ''; lenis && lenis.start();
    updateFab(); lastFocus && lastFocus.focus();
  }
  cartBtn.addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  scrim.addEventListener('click', closeCart);
  $('#checkout').addEventListener('click', () => toast('Concept preview: checkout would continue to PayFast'));
  cartEl.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const f = $$('button:not([disabled]), a[href], input', cartEl).filter(x => x.offsetParent !== null);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]'); if (a) { e.preventDefault(); add(a.dataset.add, a); return; }
    const i = e.target.closest('[data-inc]'); if (i) { cart[i.dataset.inc]++; save(); render(); return; }
    const d = e.target.closest('[data-dec]'); if (d) { const id = d.dataset.dec; if (--cart[id] <= 0) delete cart[id]; save(); render(); return; }
    const r = e.target.closest('[data-rm]'); if (r) { delete cart[r.dataset.rm]; save(); render(); }
  });

  /* ---------- Gift card ---------- */
  let giftAmt = 500;
  const amts = $$('.gift__amts button');
  amts.forEach(b => b.addEventListener('click', () => {
    amts.forEach(x => x.setAttribute('aria-checked', 'false')); b.setAttribute('aria-checked', 'true');
    giftAmt = +b.dataset.amt; $('#gcardAmt').textContent = fmt0(giftAmt);
  }));
  $('.gift__amts').addEventListener('keydown', e => {
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    const i = amts.indexOf(document.activeElement); const n = amts[(i + (e.key === 'ArrowRight' ? 1 : amts.length - 1)) % amts.length]; n.focus(); n.click();
  });
  $('#giftAdd').addEventListener('click', () => add('gift-' + giftAmt));

  /* ---------- FAQ accordion ---------- */
  $$('#acc button').forEach(b => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') === 'true';
    $$('#acc button').forEach(x => { x.setAttribute('aria-expanded', 'false'); $('#' + x.getAttribute('aria-controls')).hidden = true; });
    if (!open) { b.setAttribute('aria-expanded', 'true'); $('#' + b.getAttribute('aria-controls')).hidden = false; }
    hasGsap && ST.refresh();
  }));

  /* ---------- Newsletter ---------- */
  $('#nlForm').addEventListener('submit', e => {
    e.preventDefault();
    const n = $('#nlName'), m = $('#nlEmail'), msg = $('#nlMsg');
    const okN = !!n.value.trim(), okM = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.value.trim());
    n.setAttribute('aria-invalid', !okN); m.setAttribute('aria-invalid', !okM);
    if (!okN || !okM) { msg.className = 'nl__msg err'; msg.textContent = !okN ? 'Please add your first name.' : 'Please enter a valid email address.'; (!okN ? n : m).focus(); return; }
    msg.className = 'nl__msg'; msg.textContent = `Thank you, ${n.value.trim()}. Giulia’s next tips will land in your inbox.`; e.target.reset();
  });

  /* ---------- Search ---------- */
  const search = $('#search'), q = $('#q'), res = $('#searchRes');
  const INDEX = [
    ...Object.entries(P).map(([id, p]) => ({ id, name: p.name, sub: `${p.brand} · ${fmt0(p.price)}`, img: IMG(id) })),
    ...Object.entries(SVC).map(([id, p]) => ({ id, name: p.name + ' (consult)', sub: `${p.meta} · from ${fmt0(p.price)}` }))
  ];
  const esc = s => s.replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  function runSearch() {
    const t = q.value.trim().toLowerCase();
    if (!t) { res.innerHTML = ''; return; }
    const hits = INDEX.filter(x => (x.name + ' ' + x.sub).toLowerCase().includes(t)).slice(0, 8);
    res.innerHTML = hits.length ? hits.map(x => `<li><span class="s-ic">${x.img ? `<img src="${x.img}" alt="">` : shield}</span><span class="s-name">${x.name}<small>${x.sub}</small></span><button class="add" data-add="${x.id}" aria-label="Add ${x.name} to cart">${plus}</button></li>`).join('')
      : `<li>No matches for “${esc(t)}”. Try “toy”, “cat” or “harness”.</li>`;
  }
  const openSearch = () => { search.hidden = false; lenis && lenis.stop(); setTimeout(() => q.focus(), 30); };
  const closeSearch = () => { search.hidden = true; lenis && lenis.start(); $('#searchOpen').focus(); };
  $('#searchOpen').addEventListener('click', openSearch);
  $('#searchClose').addEventListener('click', closeSearch);
  search.addEventListener('click', e => { if (e.target === search) closeSearch(); });
  q.addEventListener('input', runSearch);
  $$('[data-q]').forEach(b => b.addEventListener('click', () => { q.value = b.dataset.q; runSearch(); q.focus(); }));

  /* ---------- Menu, header, fab ---------- */
  const menuBtn = $('#menuOpen'), mnav = $('#mnav'), hdr = $('.hdr'), fab = $('#fab'), ftr = $('.ftr');
  function toggleMenu(force) {
    const open = typeof force === 'boolean' ? force : mnav.hidden;
    mnav.hidden = !open; menuBtn.setAttribute('aria-expanded', open); menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    hdr.classList.toggle('menu-open', open); onScroll();
  }
  menuBtn.addEventListener('click', () => toggleMenu());
  $$('a', mnav).forEach(a => a.addEventListener('click', () => toggleMenu(false)));
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!search.hidden) closeSearch(); else if (cartEl.classList.contains('is-open')) closeCart(); else if (!mnav.hidden) toggleMenu(false);
  });
  let ftrIn = false;
  function updateFab() { fab.classList.toggle('is-hidden', scrollY < innerHeight * .6 || ftrIn || cartEl.classList.contains('is-open')); }
  function onScroll() { hdr.classList.toggle('is-solid', scrollY > innerHeight * .55 || hdr.classList.contains('menu-open')); updateFab(); }
  addEventListener('scroll', onScroll, { passive: true });
  new IntersectionObserver(([e]) => { ftrIn = e.isIntersecting; updateFab(); }).observe(ftr);
  onScroll();

  /* ---------- Toast ---------- */
  let tt;
  function toast(t, withCart) {
    const el = $('#toast');
    el.innerHTML = `<span>${t}</span>${withCart ? '<button type="button" id="toastCart">View cart</button>' : ''}`;
    el.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('is-on'), 3200);
    const b = $('#toastCart'); b && b.addEventListener('click', () => { el.classList.remove('is-on'); openCart(); });
  }

  /* ---------- Quote: split into words (highlight runs on scroll) ---------- */
  const quoteP = $('#quote p');
  const HL = ['best', 'interests', 'welfare'];
  quoteP.innerHTML = quoteP.textContent.trim().split(/\s+/).map(w => `<span class="qw${HL.some(h => w.toLowerCase().startsWith(h)) ? ' hl' : ''}">${w}</span>`).join(' ');
  const qwords = $$('.qw', quoteP);

  /* ---------- Simple reveal for the quieter sections ---------- */
  const rvEls = $$('.sec__head, .scene, .card, .step, .post, .acc, .nl__grid > *, .gift__grid > *, .strip__list li, .creds li, .brands');
  if (!reduce && 'IntersectionObserver' in window) {
    rvEls.forEach((el, i) => { el.classList.add('rv'); el.style.transitionDelay = (i % 4) * 70 + 'ms'; });
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const t = e.target; t.classList.add('in'); io.unobserve(t); setTimeout(() => { t.classList.remove('rv', 'in'); t.style.transitionDelay = ''; }, 1400); } }), { rootMargin: '0px 0px -8% 0px' });
    rvEls.forEach(el => io.observe(el));
  }

  /* ---------- Motion layer (GSAP + ScrollTrigger + Lenis) ---------- */
  let lenis = null;
  if (hasGsap) {
    if (window.Lenis && finePointer) {
      lenis = new window.Lenis({ lerp: .1, wheelMultiplier: 1 });
      lenis.on('scroll', ST.update);
      G.ticker.add(t => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0);
      document.addEventListener('click', e => {
        const a = e.target.closest('a[href^="#"]'); if (!a || a.getAttribute('href').length < 2) return;
        const t = $(a.getAttribute('href')); if (!t) return;
        e.preventDefault(); lenis.scrollTo(t, { offset: -70, duration: 1.4 });
      });
    }

    const mm = G.matchMedia();

    // 2 · A day with your pet — pinned on large screens, simple stacked scenes elsewhere
    const day = $('#day');
    const MESH = [
      { '--c1': '#f6d6b7', '--c2': '#f3e9da', '--c3': '#eebf95', '--fg': '#141815' },
      { '--c1': '#cfe0c2', '--c2': '#eef2e6', '--c3': '#f3d9a8', '--fg': '#141815' },
      { '--c1': '#f4c8a6', '--c2': '#ece4d4', '--c3': '#c6d6c0', '--fg': '#141815' },
      { '--c1': '#c4622c', '--c2': '#1f3a2e', '--c3': '#4a3550', '--fg': '#ffffff' }
    ];
    mm.add('(min-width: 1000px)', () => {
      day.classList.add('is-pinned');
      const frames = $$('.day__img', day), scenes = $$('.scene', day), prog = $$('.day__progress li', day);
      G.set(day, MESH[0]);
      G.set(frames, { opacity: 0 }); G.set(frames[0], { opacity: 1 });
      G.set(scenes, { autoAlpha: 0 }); G.set(scenes[0], { autoAlpha: 1 });
      const tl = G.timeline({ defaults: { ease: 'power2.inOut' }, scrollTrigger: {
        trigger: day, start: 'top top', end: '+=320%', pin: '.day__pin', scrub: .8, anticipatePin: 1,
        onUpdate: () => {
          const t = tl.time(); let i = 0;
          for (let k = 1; k < 4; k++) if (t >= tl.labels['s' + k] + .5) i = k;
          prog.forEach((p, k) => p.classList.toggle('on', k === i));
          day.classList.toggle('is-evening', i === 3);
        } } });
      tl.to({}, { duration: .6 });
      for (let i = 1; i < 4; i++) {
        tl.addLabel('s' + i)
          .to(day, { ...MESH[i], duration: 1 }, 's' + i)
          .to(frames[i - 1], { opacity: 0, scale: 1.06, duration: 1 }, 's' + i)
          .fromTo(frames[i], { opacity: 0, scale: 1.12 }, { opacity: 1, scale: 1, duration: 1 }, 's' + i)
          .to(scenes[i - 1], { autoAlpha: 0, y: -40, duration: .5 }, 's' + i)
          .fromTo(scenes[i], { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: .6 }, `s${i}+=.45`)
          .from($$('.mini', scenes[i]), { x: 90, opacity: 0, rotation: 4, stagger: .12, duration: .55, ease: 'power3.out' }, `s${i}+=.6`)
          .to({}, { duration: .6 });
      }
      return () => { day.classList.remove('is-pinned', 'is-evening'); G.set([frames, scenes, $$('.mini', day)], { clearProps: 'all' }); G.set(day, { clearProps: '--c1,--c2,--c3,--fg' }); };
    });
    mm.add('(max-width: 999px)', () => {
      $$('.scene', day).forEach((s, i) => {
        ST.create({ trigger: s, start: 'top 60%', end: 'bottom 40%', onToggle: self => self.isActive && G.to(day, { ...MESH[Math.min(i, 2)], duration: 1 }) });
      });
    });

    // 3 · Shelf cards rise in, then 3D tilt on fine pointers
    if (finePointer) {
      $$('.card').forEach(card => {
        const rx = G.quickTo(card, 'rotationX', { duration: .6, ease: 'power3' }), ry = G.quickTo(card, 'rotationY', { duration: .6, ease: 'power3' });
        card.addEventListener('pointermove', e => {
          const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          ry((x - .5) * 14); rx((.5 - y) * 12);
          card.style.setProperty('--gx', x * 100 + '%'); card.style.setProperty('--gy', y * 100 + '%');
        });
        card.addEventListener('pointerleave', () => { rx(0); ry(0); });
      });
    }

    // 4 · Services: the path draws itself between Assess → Plan → Follow up
    const path = $('#svcPath');
    if (path) {
      const len = path.getTotalLength();
      G.set(path, { strokeDasharray: len, strokeDashoffset: len });
      G.to(path, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.path', start: 'top 75%', end: 'bottom 60%', scrub: .6 } });
    }
    G.from('.step__num', { scale: 0, duration: .8, ease: 'back.out(2)', stagger: .2, scrollTrigger: { trigger: '.steps', start: 'top 70%' } });

    // Line-art illustrations draw on scroll
    $$('.lineart').forEach(svg => {
      const parts = $$('path, circle', svg);
      parts.forEach(p => { const l = p.getTotalLength ? p.getTotalLength() : 100; G.set(p, { strokeDasharray: l, strokeDashoffset: l }); });
      G.to(parts, { strokeDashoffset: 0, ease: 'none', stagger: .05, scrollTrigger: { trigger: svg, start: 'top 90%', end: 'top 35%', scrub: .8 } });
    });

    // 5 · Giulia: arch reveal + word-by-word pull quote
    G.fromTo('#arch', { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 32px 32px)' },
      { clipPath: 'inset(0% 0% 0% 0% round 999px 999px 32px 32px)', ease: 'power2.out', scrollTrigger: { trigger: '.giulia', start: 'top 80%', end: 'top 25%', scrub: .8 } });
    G.fromTo('#arch img', { scale: 1.3, yPercent: 8 }, { scale: 1, yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.giulia', start: 'top 80%', end: 'bottom 40%', scrub: true } });
    $('#quote').classList.add('is-split');
    ST.create({ trigger: '#quote', start: 'top 80%', end: 'bottom 45%', scrub: true,
      onUpdate: s => { const n = Math.round(s.progress * qwords.length); qwords.forEach((w, i) => w.classList.toggle('on', i < n)); },
      onLeave: () => qwords.forEach(w => w.classList.add('on')) });

    // Gift card gently follows scroll
    G.fromTo('.gcard', { rotation: -10, y: 40 }, { rotation: -3, y: -20, ease: 'none', scrollTrigger: { trigger: '.gift', start: 'top bottom', end: 'bottom top', scrub: true } });

    addEventListener('load', () => ST.refresh());
  }

  /* ---------- Custom cursor: "Shop" over products, "View" over articles ---------- */
  if (finePointer && !reduce) {
    document.documentElement.classList.add('has-cursor');
    const cur = $('.cursor'), label = $('.cursor__label');
    let mx = -100, my = -100, x = -100, y = -100;
    addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; });
    (function loop() { x += (mx - x) * .2; y += (my - y) * .2; cur.style.transform = `translate3d(${x}px,${y}px,0)`; requestAnimationFrame(loop); })();
    document.addEventListener('pointerover', e => {
      const t = e.target.closest('[data-cursor]');
      const onCtl = e.target.closest('button, input, select, label, .add');
      if (t && !onCtl) { label.textContent = t.dataset.cursor === 'view' ? 'View' : 'Shop'; cur.classList.add('is-label'); }
      else cur.classList.remove('is-label');
    });
    document.addEventListener('pointerleave', () => cur.classList.add('is-hidden'));
    document.addEventListener('pointerenter', () => cur.classList.remove('is-hidden'));
  }

  render();
})();
