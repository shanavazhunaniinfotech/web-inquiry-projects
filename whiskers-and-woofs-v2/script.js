/* Whiskers & Woofs — pet advisor home page */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DELIVERY = 130;
  const fmt = n => 'R ' + n.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/ /g, ' ');

  /* ---------- Thin line icons for products ---------- */
  const ART = {
    clicker: '<rect x="7" y="3.5" width="10" height="17" rx="5"/><circle cx="12" cy="9" r="2"/><path d="M12 15v2"/>',
    feather: '<path d="M4 20 14 10"/><path d="M14 10c4-1 6-4 6-7-3 0-6 2-7 6"/><path d="M13 9c-3 0-6 2-7 6 3 0 5-1 7-3"/><path d="M4 4v6"/><circle cx="4" cy="3" r="1"/>',
    harness: '<path d="M6 6c0 5 3 8 6 8s6-3 6-8"/><path d="M8 11h8"/><circle cx="12" cy="14" r="1.5"/><path d="M12 15.5V21"/>',
    bone: '<path d="M8.5 8.5l7 7"/><circle cx="6.5" cy="8.3" r="2"/><circle cx="8.3" cy="6.5" r="2"/><circle cx="15.7" cy="17.5" r="2"/><circle cx="17.5" cy="15.7" r="2"/>',
    pretzel: '<path d="M12 18c-5 0-8-3-8-7a4 4 0 0 1 8 0 4 4 0 0 1 8 0c0 4-3 7-8 7z"/><path d="M8 18l8-7M16 18l-8-7"/>',
    bird: '<path d="M4 15c0-4 3-7 7-7 3 0 5 2 5 2l4-1-2 3c0 4-3 7-7 7H6"/><circle cx="14" cy="10.5" r=".6"/><path d="M9 13l2 2"/>',
    cricket: '<ellipse cx="12" cy="13" rx="5" ry="3.5"/><path d="M7 11 4 6M17 11l3-5M9 16l-2 3M15 16l2 3"/>',
    ball: '<circle cx="12" cy="12" r="8"/><path d="M5 9c4 2 10 2 14 0M5 15c4-2 10-2 14 0"/>',
    balls: '<circle cx="9" cy="13" r="5"/><circle cx="16" cy="9" r="4"/>',
    mouse: '<path d="M4 15c0-4 4-7 9-7 3 0 5 2 5 4s-2 3-5 3z"/><circle cx="15" cy="10.5" r=".6"/><path d="M4 15c-1 2 0 4 3 4"/><circle cx="11" cy="8" r="2"/>',
    spray: '<rect x="7" y="9" width="8" height="12" rx="2"/><path d="M9 9V6h4v3M13 6h3l2-2M19 6.5h.01M19 9h.01"/>',
    jar: '<rect x="6" y="7" width="12" height="13" rx="3"/><path d="M7 4h10v3H7z"/><path d="M10 13c1-2 3-2 4 0"/>',
    avocado: '<path d="M12 3c-3 0-4 4-5 7-1 3-2 5-2 7a7 7 0 0 0 14 0c0-2-1-4-2-7-1-3-2-7-5-7z"/><circle cx="12" cy="15" r="2.5"/>',
    consult: '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="m9 12 2 2 4-4"/>',
    gift: '<rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M4 13h16M12 9v11M12 9c-2-4-6-4-6-1.5S10 9 12 9zM12 9c2-4 6-4 6-1.5S14 9 12 9z"/>'
  };
  const icon = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ART[k] || ART.ball}</svg>`;

  /* ---------- Catalogue (names & prices from the client's current store) ---------- */
  const P = {
    'd-clicker': { name: 'Adjustable All in One Clicker', price: 105, art: 'clicker', cat: 'Training', pet: 'both', tone: 'sage', tag: 'Giulia’s pick', why: 'The simplest way to start reward-based training.', needs: ['training', 'newpet'], ages: ['young', 'adult', 'senior'] },
    'c-wand': { name: 'Catwand Feather Teaser', price: 159, art: 'feather', cat: 'Cat toys', pet: 'cat', tone: 'terra', why: 'Interactive play that satisfies the hunting instinct.', needs: ['play', 'newpet'], ages: ['young', 'adult', 'senior'] },
    'harness': { name: 'Avocado Harness and Lead', price: 245, art: 'harness', cat: 'Accessories', pet: 'both', tone: 'oat', tag: 'Cats & dogs', why: 'Comfortable, secure fit for calm walks.', needs: ['outdoors', 'training'], ages: ['young', 'adult', 'senior'] },
    'd-bone': { name: 'Alpha Core Bone (Medium)', price: 225, art: 'bone', cat: 'Dog toys', pet: 'dog', tone: 'terra', tag: 'Tough chewers', why: 'Durable chewing outlet for busy jaws.', needs: ['play', 'treats'], ages: ['young', 'adult'] },
    'c-pretzel': { name: 'Catnip Plaque Away Pretzel', price: 90, art: 'pretzel', cat: 'Cat treats', pet: 'cat', tone: 'sage', tag: 'Dental', why: 'Chew-time with a dental benefit.', needs: ['treats'], ages: ['adult', 'senior'] },
    'c-bird': { name: 'Bird Melody Chaser', price: 179, art: 'bird', cat: 'Cat toys', pet: 'cat', tone: 'oat', why: 'Sound-activated toy for solo enrichment.', needs: ['play'], ages: ['young', 'adult'] },
    'd-ball': { name: 'Ball Red/Purple (Large)', price: 139, art: 'ball', cat: 'Dog toys', pet: 'dog', tone: 'sage', why: 'A reliable fetch ball for the garden.', needs: ['play', 'outdoors'], ages: ['adult', 'senior'] },
    'c-mice': { name: 'Catnip Chew Mice', price: 115, art: 'mouse', cat: 'Cat toys', pet: 'cat', tone: 'terra', why: 'Small, light and easy to bat around.', needs: ['play', 'newpet'], ages: ['young', 'adult', 'senior'] },
    'd-avo': { name: 'Avocado Toy (Small)', price: 65, art: 'avocado', cat: 'Dog toys', pet: 'dog', tone: 'oat', why: 'A gentle first toy for puppies and small dogs.', needs: ['play', 'newpet'], ages: ['young', 'senior'] },
    'c-jar': { name: 'Catnip Herbs Glass Jar', price: 79, art: 'jar', cat: 'Cat treats', pet: 'cat', tone: 'sage', why: 'Refresh toys and scratchers to renew interest.', needs: ['treats', 'play'], ages: ['adult', 'senior'] },
    'd-2pack': { name: 'Ball 2 Pack (Medium)', price: 219, art: 'balls', cat: 'Dog toys', pet: 'dog', tone: 'terra', why: 'One to throw, one to swap: great for recall games.', needs: ['outdoors', 'training', 'play'], ages: ['young', 'adult'] },
    'c-spray': { name: 'Catnip Spray', price: 39, art: 'spray', cat: 'Cat toys', pet: 'cat', tone: 'oat', why: 'Encourage use of new scratchers and beds.', needs: ['newpet', 'treats'], ages: ['young', 'adult', 'senior'] },
    'c-cricket': { name: 'Cricket Melody Chaser', price: 155, art: 'cricket', cat: 'Cat toys', pet: 'cat', tone: 'sage', why: 'Chirping toy that sparks curiosity.', needs: ['play'], ages: ['young', 'adult'] },
    'd-ballS': { name: 'Ball Red/Purple (Small)', price: 95, art: 'ball', cat: 'Dog toys', pet: 'dog', tone: 'oat', why: 'Sized for smaller mouths.', needs: ['play', 'outdoors'], ages: ['young', 'senior'] }
  };
  const SVC = {
    'svc-assess': { name: 'Behaviour Assessment: Initial', price: 950, art: 'consult', meta: 'In-home consult with Giulia', tone: 'sage' },
    'svc-package': { name: 'Behaviour Assessment: Package', price: 3750, art: 'consult', meta: 'Assessment, plan and follow-ups', tone: 'sage' },
    'svc-train': { name: 'Pet Training at Home: Initial', price: 550, art: 'consult', meta: 'Training session', tone: 'sage' }
  };
  const getItem = id => {
    if (id.startsWith('gift-')) { const a = +id.slice(5); return { name: `eGift card · ${fmt(a).replace(',00', '')}`, price: a, art: 'gift', meta: 'Delivered by email', tone: 'terra', noShip: true }; }
    return P[id] || SVC[id];
  };

  const RAIL = ['d-clicker', 'c-wand', 'harness', 'd-bone', 'c-pretzel', 'c-bird', 'd-2pack', 'c-mice', 'd-avo'];

  const cardHTML = (id, tagOn = true) => {
    const p = P[id];
    return `<li class="pcard">
      <div class="pcard__art pcard__art--${p.tone}">${tagOn && p.tag ? `<span class="pcard__tag">${p.tag}</span>` : ''}${icon(p.art)}</div>
      <div class="pcard__body">
        <span class="pcard__cat">${p.cat}</span>
        <h3>${p.name}</h3>
        <p class="pcard__why">${p.why}</p>
        <div class="pcard__row"><span class="pcard__price">${fmt(p.price)}</span>
          <button class="add" data-add="${id}" aria-label="Add ${p.name} to cart"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button></div>
      </div></li>`;
  };

  /* ---------- Rail ---------- */
  const rail = $('#rail');
  rail.innerHTML = RAIL.map(id => cardHTML(id)).join('');
  rail.setAttribute('role', 'list');
  $$('.pcard', rail).forEach(c => c.setAttribute('role', 'listitem'));
  $$('[data-rail]').forEach(b => b.addEventListener('click', () => {
    const w = $('.pcard', rail).getBoundingClientRect().width + 18;
    rail.scrollBy({ left: +b.dataset.rail * w * 2, behavior: reduce ? 'auto' : 'smooth' });
  }));

  /* ---------- Finder ---------- */
  const finder = $('#finder');
  const youngLbl = $('.js-young');
  const NEED_COPY = {
    play: ['Play & enrichment', 'Short, daily play sessions build confidence and reduce boredom-related behaviour.'],
    training: ['Training & behaviour', 'Reward-based tools make learning enjoyable for you both. Consistency matters more than session length.'],
    outdoors: ['Walks & outdoors', 'A well-fitted harness and a game to bring out keep walks calm and safe.'],
    treats: ['Treats & dental care', 'Treats work best as rewards, and chews double up as dental care.'],
    newpet: ['Settling a new pet in', 'Keep the first weeks quiet and predictable, with a few familiar, comforting items.']
  };
  const AGE = { young: { cat: 'kitten', dog: 'puppy' }, adult: { cat: 'adult cat', dog: 'adult dog' }, senior: { cat: 'senior cat', dog: 'senior dog' } };
  finder.addEventListener('change', e => {
    if (e.target.name === 'pet') youngLbl.textContent = e.target.value === 'cat' ? 'Kitten' : 'Puppy';
  });
  finder.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(finder);
    const pet = fd.get('pet'), age = fd.get('age'), need = fd.get('need');
    const score = id => { const p = P[id]; let s = 0; if (p.pet === pet || p.pet === 'both') s += 4; else return -1; if (p.needs.includes(need)) s += 3 + (p.needs[0] === need ? 1 : 0); if (p.ages.includes(age)) s += 1; return s; };
    const picks = Object.keys(P).map(id => [id, score(id)]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]);
    $('#resultTitle').textContent = `For your ${AGE[age][pet]}`;
    $('#resultEyebrow').textContent = `Giulia’s picks · ${NEED_COPY[need][0]}`;
    $('#resultNote').textContent = NEED_COPY[need][1];
    $('#resultService').textContent = need === 'training' || need === 'newpet' ? 'Want a personal plan? Book a behaviour assessment' : 'Not sure? Ask Giulia with a behaviour consult';
    $('#resultList').innerHTML = picks.map(id => cardHTML(id, false)).join('');
    const r = $('#result'); r.hidden = false;
    r.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    r.focus({ preventScroll: true });
  });

  /* ---------- Cart ---------- */
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem('ww-advisor-cart') || '{}'); } catch (_) { cart = {}; }
  const save = () => { try { localStorage.setItem('ww-advisor-cart', JSON.stringify(cart)); } catch (_) {} };
  const cartEl = $('#cart'), scrim = $('#scrim');
  let lastFocus = null;

  function render() {
    const ids = Object.keys(cart).filter(id => getItem(id));
    let count = 0, sub = 0, ship = false;
    $('#cartItems').innerHTML = ids.map(id => {
      const it = getItem(id), q = cart[id];
      count += q; sub += it.price * q;
      if (!it.noShip && !SVC[id]) ship = true;
      return `<li class="ci">
        <div class="ci__art pcard__art--${it.tone || 'oat'}">${icon(it.art)}</div>
        <div><div class="ci__name">${it.name}</div><div class="ci__meta">${it.meta || it.cat || ''}</div>
          <div class="qty"><button data-dec="${id}" aria-label="Decrease quantity of ${it.name}">−</button><span aria-live="polite">${q}</span><button data-inc="${id}" aria-label="Increase quantity of ${it.name}">+</button></div></div>
        <div class="ci__right"><span class="ci__price">${fmt(it.price * q)}</span><button class="ci__rm" data-rm="${id}">Remove</button></div>
      </li>`;
    }).join('');
    const delivery = ship ? DELIVERY : 0;
    $('#cartEmpty').hidden = ids.length > 0;
    $('#cartCount').textContent = `${count} item${count === 1 ? '' : 's'}`;
    $('#cartSub').textContent = fmt(sub);
    $('#cartShip').textContent = ship ? fmt(DELIVERY) : (ids.length ? 'No delivery needed' : fmt(0));
    $('#cartTotal').textContent = fmt(sub + delivery);
    $('#hdrTotal').textContent = fmt(sub + delivery);
    const c = $('#hdrCount'); c.textContent = count; c.classList.toggle('has', count > 0);
    $('#checkout').disabled = !ids.length;
    $('#checkout').style.opacity = ids.length ? 1 : .5;
    $('#consultUp').hidden = ids.some(id => SVC[id]);
    renderUpsells(ids);
  }

  function renderUpsells(ids) {
    const inCart = new Set(ids);
    const pets = new Set(ids.map(id => P[id]?.pet).filter(Boolean));
    const needs = new Set(ids.flatMap(id => P[id]?.needs || []));
    const cands = Object.keys(P).filter(id => !inCart.has(id)).map(id => {
      const p = P[id]; let s = 0;
      if (!pets.size || pets.has(p.pet) || p.pet === 'both' || pets.has('both')) s += 2;
      p.needs.forEach(n => { if (needs.has(n)) s += 1; });
      if (RAIL.indexOf(id) > -1) s += (10 - RAIL.indexOf(id)) / 10;
      return [id, s];
    }).sort((a, b) => b[1] - a[1]).slice(0, 4).map(x => x[0]);
    $('#upsellTitle').textContent = ids.length ? 'Pairs well with your cart' : 'Giulia recommends';
    $('#upsellList').innerHTML = cands.map(id => {
      const p = P[id];
      return `<li class="uc"><div class="uc__art pcard__art--${p.tone}">${icon(p.art)}</div><div class="uc__name">${p.name}</div>
        <div class="uc__row"><b>${fmt(p.price)}</b><button class="add" data-add="${id}" aria-label="Add ${p.name} to cart"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button></div></li>`;
    }).join('');
  }

  function add(id, btn) {
    cart[id] = (cart[id] || 0) + 1; save(); render();
    const it = getItem(id);
    toast(`Added: ${it.name}`);
    const cb = $('#cartOpen'); cb.classList.remove('bump'); void cb.offsetWidth; cb.classList.add('bump');
    if (btn && btn.classList.contains('add')) { btn.classList.add('done'); setTimeout(() => btn.classList.remove('done'), 900); }
    if (!cartEl.classList.contains('is-open')) openCart();
  }

  function openCart() {
    lastFocus = document.activeElement;
    scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add('is-on'));
    cartEl.classList.add('is-open'); cartEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('#fab').classList.add('is-hidden');
    setTimeout(() => $('#cartClose').focus(), 60);
  }
  function closeCart() {
    scrim.classList.remove('is-on'); setTimeout(() => (scrim.hidden = true), 400);
    cartEl.classList.remove('is-open'); cartEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    updateFab();
    if (lastFocus) lastFocus.focus();
  }
  $('#cartOpen').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  scrim.addEventListener('click', closeCart);
  $('#checkout').addEventListener('click', () => toast('Concept only: checkout would continue to PayFast'));

  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]'); if (a) { add(a.dataset.add, a); return; }
    const i = e.target.closest('[data-inc]'); if (i) { cart[i.dataset.inc]++; save(); render(); return; }
    const d = e.target.closest('[data-dec]'); if (d) { const id = d.dataset.dec; if (--cart[id] <= 0) delete cart[id]; save(); render(); return; }
    const r = e.target.closest('[data-rm]'); if (r) { delete cart[r.dataset.rm]; save(); render(); }
  });

  // Focus trap for cart
  cartEl.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const f = $$('button:not([disabled]), a[href], input', cartEl).filter(x => x.offsetParent !== null);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });

  /* ---------- Gift card ---------- */
  let giftAmt = 500;
  $$('.gift__amts button').forEach(b => b.addEventListener('click', () => {
    $$('.gift__amts button').forEach(x => x.setAttribute('aria-checked', 'false'));
    b.setAttribute('aria-checked', 'true'); giftAmt = +b.dataset.amt;
    $('#gcardAmt').textContent = fmt(giftAmt).replace(',00', '');
  }));
  $('.gift__amts').addEventListener('keydown', e => {
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    const bs = $$('.gift__amts button'); const i = bs.indexOf(document.activeElement);
    const n = bs[(i + (e.key === 'ArrowRight' ? 1 : bs.length - 1)) % bs.length]; n.focus(); n.click();
  });
  $('#giftAdd').addEventListener('click', e => add('gift-' + giftAmt, e.currentTarget));

  /* ---------- Accordion ---------- */
  $$('#acc button').forEach(b => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') === 'true';
    $$('#acc button').forEach(x => { x.setAttribute('aria-expanded', 'false'); $('#' + x.getAttribute('aria-controls')).hidden = true; });
    if (!open) { b.setAttribute('aria-expanded', 'true'); $('#' + b.getAttribute('aria-controls')).hidden = false; }
  }));

  /* ---------- Newsletter ---------- */
  $('#nlForm').addEventListener('submit', e => {
    e.preventDefault();
    const n = $('#nlName'), m = $('#nlEmail'), msg = $('#nlMsg');
    const okN = n.value.trim().length > 0, okM = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.value.trim());
    n.setAttribute('aria-invalid', !okN); m.setAttribute('aria-invalid', !okM);
    if (!okN || !okM) { msg.className = 'nl__msg err'; msg.textContent = !okN ? 'Please add your first name.' : 'Please enter a valid email address.'; (!okN ? n : m).focus(); return; }
    msg.className = 'nl__msg'; msg.textContent = `Thank you, ${n.value.trim()}. Giulia’s next tips will land in your inbox.`;
    e.target.reset();
  });

  /* ---------- Search ---------- */
  const search = $('#search'), q = $('#q'), res = $('#searchRes');
  const INDEX = [
    ...Object.entries(P).map(([id, p]) => ({ id, name: p.name, sub: `${p.cat} · ${fmt(p.price)}`, art: p.art, tone: p.tone, add: true })),
    ...Object.entries(SVC).map(([id, p]) => ({ id, name: p.name + ' consult', sub: `${p.meta} · from ${fmt(p.price)}`, art: p.art, tone: p.tone, add: true })),
    { id: 'gift', name: 'eGift cards', sub: 'From R 250, delivered by email', art: 'gift', tone: 'terra', href: '#giftTitle' }
  ];
  function runSearch() {
    const t = q.value.trim().toLowerCase();
    if (!t) { res.innerHTML = ''; return; }
    const hits = INDEX.filter(x => (x.name + ' ' + x.sub).toLowerCase().includes(t)).slice(0, 8);
    res.innerHTML = hits.length ? hits.map(x => `<li><span class="s-ic pcard__art--${x.tone}">${icon(x.art)}</span><span class="s-name">${x.name}<small>${x.sub}</small></span>${x.add ? `<button class="btn btn--line btn--xs" data-add="${x.id}">Add</button>` : `<a class="btn btn--line btn--xs" href="${x.href}" data-close>View</a>`}</li>`).join('')
      : `<li class="search__empty">No matches for “${t.replace(/[<>&"]/g, '')}”. Try “toy”, “cat” or “training”.</li>`;
  }
  const openSearch = () => { search.hidden = false; document.body.style.overflow = 'hidden'; setTimeout(() => q.focus(), 30); };
  const closeSearch = () => { search.hidden = true; document.body.style.overflow = ''; $('#searchOpen').focus(); };
  $('#searchOpen').addEventListener('click', openSearch);
  $('#searchClose').addEventListener('click', closeSearch);
  search.addEventListener('click', e => { if (e.target === search || e.target.closest('[data-close]')) closeSearch(); if (e.target.closest('[data-add]')) closeSearch(); });
  q.addEventListener('input', runSearch);
  $$('[data-q]').forEach(b => b.addEventListener('click', () => { q.value = b.dataset.q; runSearch(); q.focus(); }));

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!search.hidden) closeSearch();
    else if (cartEl.classList.contains('is-open')) closeCart();
    else if (!$('#mnav').hidden) toggleMenu(false);
  });

  /* ---------- Mobile menu ---------- */
  const menuBtn = $('#menuOpen'), mnav = $('#mnav');
  function toggleMenu(force) {
    const open = typeof force === 'boolean' ? force : mnav.hidden;
    mnav.hidden = !open; menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menuBtn.innerHTML = open ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg>';
  }
  menuBtn.addEventListener('click', () => toggleMenu());
  $$('a', mnav).forEach(a => a.addEventListener('click', () => toggleMenu(false)));

  /* ---------- Header + fab ---------- */
  const hdr = $('.hdr'), fab = $('#fab'), ftr = $('.ftr');
  let ftrVisible = false;
  function updateFab() {
    const hide = window.scrollY < 380 || ftrVisible || cartEl.classList.contains('is-open');
    fab.classList.toggle('is-hidden', hide);
  }
  window.addEventListener('scroll', () => { hdr.classList.toggle('is-scrolled', window.scrollY > 8); updateFab(); }, { passive: true });
  new IntersectionObserver(([en]) => { ftrVisible = en.isIntersecting; updateFab(); }).observe(ftr);
  updateFab();

  /* ---------- Reveal ---------- */
  $$('.sec__head, .svc__card, .choose__steps li, .post, .giulia__copy, .nl__preview, .strip__list li').forEach(el => el.classList.add('fade'));
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(ens => ens.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { threshold: .15, rootMargin: '0px 0px -40px 0px' });
    $$('.reveal, .fade').forEach((el, i) => { if (el.classList.contains('fade')) el.style.transitionDelay = (i % 3) * 80 + 'ms'; io.observe(el); });
  } else $$('.reveal, .fade').forEach(el => el.classList.add('is-in'));

  /* ---------- Toast ---------- */
  let tt;
  function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('is-on'), 2200); }

  render();
})();
