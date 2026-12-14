/* ==========================================================
   ARC. Brow Science — v2 "Warm Luxe" — shared script
   ========================================================== */
(() => {
  'use strict';
  const D = document, H = D.documentElement;
  const BASE = H.dataset.base || '';
  const PAGE = H.dataset.page || 'home';
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const $ = (s, c = D) => c.querySelector(s);
  const $$ = (s, c = D) => [...c.querySelectorAll(s)];
  const money = n => '£' + (Math.round(n * 100) % 100 === 0 ? Math.round(n) : n.toFixed(2));
  const money2 = n => '£' + n.toFixed(2);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ss = { get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} } };
  if (RM) H.classList.add('no-motion');

  /* ---------------- catalog ---------------- */
  const SINGLE = 29, FREE = 75, SHIP = 3.95, KEY = 'arc-v2-cart';
  const CATALOG = {
    single: { name: 'Recovery Serum', sub: 'Single · 1 × 10 ml', price: 29, bottles: 1 },
    duo: { name: 'Recovery Serum Duo', sub: '2 × 10 ml', price: 54, bottles: 2 },
    artist: { name: 'Artist Pack', sub: '3 × 10 ml · Most popular', price: 78, bottles: 3 },
    salon: { name: 'Salon Pack', sub: '6 × 10 ml · Best value', price: 144, bottles: 6 },
    cards: { name: 'Client aftercare cards (50)', sub: 'Concept add-on', price: 6, img: 'img/cards.svg', sq: true },
    spoolie: { name: 'Pro spoolie set', sub: 'Concept add-on', price: 8, img: 'img/spoolie.svg', sq: true }
  };
  const isSerum = id => !!CATALOG[id] && !!CATALOG[id].bottles;
  const imgOf = id => BASE + (CATALOG[id].img || 'img/bottle.svg');

  /* ---------------- cart state ---------------- */
  let state = { items: [], note: '' };
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && Array.isArray(s.items)) state = { items: s.items.filter(i => CATALOG[i.id] && i.qty > 0), note: s.note || '' }; } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };
  const count = () => state.items.reduce((a, i) => a + i.qty, 0);
  const subtotal = () => state.items.reduce((a, i) => a + CATALOG[i.id].price * i.qty, 0);
  const serumBottles = () => state.items.reduce((a, i) => a + (CATALOG[i.id].bottles || 0) * i.qty, 0);
  const serumSub = () => state.items.reduce((a, i) => a + (isSerum(i.id) ? CATALOG[i.id].price * i.qty : 0), 0);
  const packSavings = () => state.items.reduce((a, i) => a + (isSerum(i.id) ? (CATALOG[i.id].bottles * SINGLE - CATALOG[i.id].price) * i.qty : 0), 0);

  /* ---------------- inject cart UI ---------------- */
  D.body.insertAdjacentHTML('beforeend', `
  <div class="cart-ov" data-close-cart></div>
  <aside class="cart" id="cart" role="dialog" aria-modal="true" aria-labelledby="cartT" aria-hidden="true" tabindex="-1">
    <div class="cart__head"><h2 id="cartT">Your bag<sup class="js-cc">0</sup></h2><button class="cart__x" type="button" data-close-cart aria-label="Close bag">×</button></div>
    <div class="cart__ship"><p class="js-shipmsg"></p><div class="cart__bar" role="progressbar" aria-valuemin="0" aria-valuemax="75" aria-label="Progress to free shipping"><i class="js-shipbar"></i></div></div>
    <div class="cart__body">
      <div class="js-lines"></div>
      <div class="js-upg"></div>
      <div class="ups js-upswrap"><div class="ups__h"><h3>Complete your kit</h3><div class="ups__nav"><button type="button" data-ups="-1" aria-label="Previous add-on">‹</button><button type="button" data-ups="1" aria-label="Next add-on">›</button></div></div><div class="ups__track js-ups"></div></div>
      <div class="note js-note"><button class="note__t" type="button" aria-expanded="false">Add an order note</button><label class="sr" for="cartNote">Order note</label><textarea id="cartNote" placeholder="Delivery instructions, studio name…"></textarea></div>
    </div>
    <div class="cart__foot">
      <div class="cart__row"><span>Subtotal</span><span class="js-sub">£0</span></div>
      <div class="cart__row save js-saverow"><span>Pack savings</span><span class="js-save">−£0</span></div>
      <div class="cart__row"><span>UK shipping</span><span class="js-ship">£3.95</span></div>
      <div class="cart__row total"><span>Total <small>incl. VAT</small></span><span class="js-total">£0</span></div>
      <button class="btn btn--dark btn--full btn--big js-checkout" type="button"><span class="btn__t">Secure checkout</span><span class="btn__sweep" aria-hidden="true"></span></button>
      <div class="cart__trust"><span>Secure SSL</span><span>Dispatched in 24h</span><span>Love-it-or-replace</span><span>Apple Pay · Klarna</span></div>
    </div>
  </aside>
  <div class="toast" role="status" aria-live="polite"><span class="toast__t"></span><button type="button" hidden>Undo</button></div>`);

  const cart = $('#cart'), ov = $('.cart-ov'), toastEl = $('.toast');
  let lastFocus = null, lenis = null, toastTimer = null, undoData = null;

  function toast(msg, undo) {
    $('.toast__t', toastEl).textContent = msg;
    const b = $('button', toastEl); b.hidden = !undo;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.classList.remove('is-on'); undoData = null; }, undo ? 5000 : 2600);
  }
  $('button', toastEl).addEventListener('click', () => {
    if (!undoData) return;
    state.items.splice(undoData.index, 0, { id: undoData.id, qty: undoData.qty });
    undoData = null; save(); render(); toastEl.classList.remove('is-on');
  });

  function lineHTML(it) {
    const p = CATALOG[it.id];
    const was = isSerum(it.id) && p.bottles > 1 ? `<s>${money(p.bottles * SINGLE * it.qty)}</s>` : '';
    const badge = p.bottles > 1 ? `<b>×${p.bottles}</b>` : '';
    return `<div class="line" data-id="${it.id}">
      <div class="line__img"><img class="${p.sq ? 'sq' : ''}" src="${imgOf(it.id)}" alt="">${badge}</div>
      <div><p class="line__t">${p.name}</p><p class="line__s">${p.sub}</p>
        <div class="line__q"><button type="button" data-dec="${it.id}" aria-label="Decrease ${p.name}">−</button><span aria-live="polite">${it.qty}</span><button type="button" data-inc="${it.id}" aria-label="Increase ${p.name}">+</button></div></div>
      <div class="line__r"><p class="line__p">${was}${money(p.price * it.qty)}</p><button class="line__rm" type="button" data-rm="${it.id}">Remove</button></div>
    </div>`;
  }

  function upgradeTarget() {
    const b = serumBottles();
    if (b < 1) return null;
    let t = null;
    if (b <= 2) t = 'artist'; else if (b <= 5) t = 'salon';
    if (!t) return null;
    // only if the serum lines are not already exactly the target
    const only = state.items.filter(i => isSerum(i.id));
    if (only.length === 1 && only[0].id === t && only[0].qty === 1) return null;
    if (CATALOG[t].bottles < b) return null; // never reduce bottle count
    return t;
  }

  function render() {
    const n = count();
    $$('.bag-count').forEach(e => e.textContent = n);
    $$('.bag-btn').forEach(e => e.setAttribute('aria-label', `Open bag, ${n} item${n === 1 ? '' : 's'}`));
    $('.js-cc', cart).textContent = n;
    cart.classList.toggle('is-empty', n === 0);
    const lines = $('.js-lines', cart);
    if (!n) {
      lines.innerHTML = `<div class="cart__empty"><img src="${BASE}img/bottle.svg" alt=""><h3>Your bag is empty</h3><p>Most artists start with the Artist Pack: three bottles, about 120 treatments.</p><button class="btn btn--gold" type="button" data-add="artist"><span class="btn__t">Add Artist Pack — £78</span><span class="btn__sweep" aria-hidden="true"></span></button><a class="ulink tiny" href="${BASE}product/index.html">or view the product</a></div>`;
    } else {
      lines.innerHTML = state.items.map(lineHTML).join('');
    }
    // shipping
    const sub = subtotal(), left = Math.max(0, FREE - sub);
    $('.js-shipmsg', cart).innerHTML = left > 0 ? `You’re <b>${money2(left)}</b> away from <b>free UK shipping</b>` : `<b>You’ve unlocked free UK shipping</b> ✦`;
    $('.js-shipbar', cart).style.transform = `scaleX(${clamp(sub / FREE, 0, 1)})`;
    $('.cart__bar', cart).setAttribute('aria-valuenow', Math.min(sub, FREE).toFixed(0));
    // upgrade
    const t = upgradeTarget(), upg = $('.js-upg', cart);
    if (t && n) {
      const extra = CATALOG[t].price - serumSub();
      const saveV = CATALOG[t].bottles * SINGLE - CATALOG[t].price;
      const more = CATALOG[t].bottles - serumBottles();
      upg.innerHTML = `<div class="upg"><div><p>Upgrade &amp; save</p><strong>Make it the <em>${CATALOG[t].name}</em>: ${more > 0 ? '+' + more + ' bottle' + (more > 1 ? 's' : '') + ' for ' + (extra > 0 ? money(extra) : 'less') : 'same bottles for less'}, save ${money(saveV)}</strong></div><button class="btn btn--gold btn--sm" type="button" data-upgrade="${t}"><span class="btn__t">Upgrade</span></button></div>`;
    } else upg.innerHTML = '';
    // upsells
    const ids = state.items.map(i => i.id);
    const ups = ['salon', 'cards', 'spoolie'].filter(id => !ids.includes(id) && !(id === 'salon' && serumBottles() >= 6));
    $('.js-upswrap', cart).style.display = n && ups.length ? '' : 'none';
    $('.js-ups', cart).innerHTML = ups.map(id => {
      const p = CATALOG[id];
      return `<div class="upc"><div class="upc__img"><img class="${p.sq ? 'sq' : ''}" src="${imgOf(id)}" alt=""></div><div><b>${p.name}</b><small>${money(p.price)}${id === 'salon' ? ' · save £30' : ' · concept'}</small><br><button type="button" data-add="${id}" data-noopen>Add +</button></div></div>`;
    }).join('');
    // totals
    const ps = packSavings();
    $('.js-sub', cart).textContent = money2(sub);
    $('.js-saverow', cart).style.display = ps > 0 ? '' : 'none';
    $('.js-save', cart).textContent = '−' + money2(ps);
    const ship = sub >= FREE || !sub ? 0 : SHIP;
    $('.js-ship', cart).textContent = ship ? money2(ship) : 'Free';
    $('.js-total', cart).textContent = money2(sub + ship);
    $('#cartNote').value = state.note;
    D.dispatchEvent(new CustomEvent('cart:change'));
  }

  function add(id, qty = 1, src, open = true) {
    if (!CATALOG[id]) return;
    const f = state.items.find(i => i.id === id);
    if (f) f.qty = Math.min(99, f.qty + qty); else state.items.push({ id, qty });
    save();
    const hdr = $('#hdr'); hdr && hdr.classList.remove('is-hidden');
    if (src && src.classList.contains('btn')) {
      const t = $('.btn__t', src), old = t ? t.textContent : '';
      src.classList.add('is-added'); if (t) t.textContent = 'Added ✓';
      setTimeout(() => { src.classList.remove('is-added'); if (t) t.textContent = old; }, 1600);
    }
    fly(src).then(() => { render(); if (open) openCart(); else toast(`${CATALOG[id].name} added`); });
  }

  function fly(from) {
    const bag = $$('.bag-btn').find(b => b.offsetParent !== null) || $('.bag-btn');
    if (!from || !bag || RM || cart.classList.contains('is-open')) return Promise.resolve();
    const a = from.getBoundingClientRect(), c = bag.getBoundingClientRect();
    const el = D.createElement('div'); el.className = 'fly'; el.style.left = '0'; el.style.top = '0'; D.body.appendChild(el);
    const x0 = a.left + a.width / 2 - 23, y0 = a.top + a.height / 2 - 23, x1 = c.left + c.width / 2 - 23, y1 = c.top + c.height / 2 - 23;
    const an = el.animate([
      { transform: `translate(${x0}px,${y0}px) scale(.4)`, opacity: 0 },
      { transform: `translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) - 140}px) scale(1)`, opacity: 1, offset: .45 },
      { transform: `translate(${x1}px,${y1}px) scale(.25)`, opacity: .9 }
    ], { duration: 820, easing: 'cubic-bezier(.55,0,.25,1)' });
    return an.finished.then(() => { el.remove(); bag.classList.remove('bump'); void bag.offsetWidth; bag.classList.add('bump'); }).catch(() => el.remove());
  }

  function focusables() { return $$('button,a[href],input,textarea,select,[tabindex]:not([tabindex="-1"])', cart).filter(e => !e.disabled && e.offsetParent !== null); }
  function openCart() {
    if (cart.classList.contains('is-open')) return;
    lastFocus = D.activeElement;
    cart.classList.add('is-open'); ov.classList.add('is-open'); cart.setAttribute('aria-hidden', 'false');
    lenis && lenis.stop();
    D.body.style.overflow = 'hidden';
    if (window.gsap && !RM) gsap.fromTo($$('.line,.cart__empty,.upg,.ups', cart), { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: .9, stagger: .07, ease: 'expo.out', delay: .25, clearProps: 'transform,opacity' });
    setTimeout(() => $('.cart__x', cart).focus(), 60);
  }
  function closeCart() {
    if (!cart.classList.contains('is-open')) return;
    cart.classList.remove('is-open'); ov.classList.remove('is-open'); cart.setAttribute('aria-hidden', 'true');
    lenis && lenis.start();
    D.body.style.overflow = '';
    lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
  }
  window.ARCcart = { add, open: openCart, close: closeCart, state: () => state };

  D.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeCart(); closeModal(); closeMenu(); }
    if (e.key === 'Tab' && cart.classList.contains('is-open')) {
      const f = focusables(); if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && D.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && D.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  D.addEventListener('click', e => {
    const t = e.target.closest('[data-add],[data-open-cart],[data-close-cart],[data-inc],[data-dec],[data-rm],[data-upgrade],[data-ups],.js-checkout,.note__t');
    if (!t) return;
    if (t.matches('[data-add]')) { e.preventDefault(); add(t.dataset.add, +(t.dataset.qty || 1), t, !t.hasAttribute('data-noopen')); }
    else if (t.matches('[data-open-cart]')) openCart();
    else if (t.matches('[data-close-cart]')) closeCart();
    else if (t.matches('[data-inc]')) { const i = state.items.find(x => x.id === t.dataset.inc); if (i) { i.qty = Math.min(99, i.qty + 1); save(); render(); } }
    else if (t.matches('[data-dec]')) { const i = state.items.find(x => x.id === t.dataset.dec); if (i) { if (i.qty > 1) { i.qty--; save(); render(); } else removeLine(i.id); } }
    else if (t.matches('[data-rm]')) removeLine(t.dataset.rm);
    else if (t.matches('[data-upgrade]')) {
      const id = t.dataset.upgrade;
      state.items = state.items.filter(i => !isSerum(i.id));
      state.items.unshift({ id, qty: 1 }); save(); render();
      toast(`Upgraded to the ${CATALOG[id].name} ✦`);
    }
    else if (t.matches('[data-ups]')) { const tr = $('.js-ups', cart); tr.scrollBy({ left: +t.dataset.ups * tr.clientWidth * .8, behavior: 'smooth' }); }
    else if (t.matches('.js-checkout')) toast('Demo store: checkout is disabled in this concept');
    else if (t.matches('.note__t')) { const n = t.parentElement; n.classList.toggle('is-open'); t.setAttribute('aria-expanded', n.classList.contains('is-open')); if (n.classList.contains('is-open')) $('textarea', n).focus(); }
  });
  $('#cartNote').addEventListener('input', e => { state.note = e.target.value; save(); });

  function removeLine(id) {
    const index = state.items.findIndex(i => i.id === id); if (index < 0) return;
    const it = state.items[index];
    const row = $(`.line[data-id="${id}"]`, cart);
    const finish = () => { state.items.splice(index, 1); undoData = { id, qty: it.qty, index }; save(); render(); toast(`${CATALOG[id].name} removed`, true); };
    if (row && !RM) { row.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(40px)' }], { duration: 320, easing: 'ease-in' }).finished.then(finish); }
    else finish();
  }

  window.addEventListener('storage', e => { if (e.key === KEY) { try { state = JSON.parse(e.newValue) || { items: [], note: '' }; } catch (x) {} render(); } });
  render();

  /* ---------------- header / menu ---------------- */
  const hdr = $('#hdr'), burger = $('.burger'), mnav = $('#mnav');
  let lastY = 0;
  function onScroll() {
    const y = window.scrollY;
    if (hdr) {
      hdr.classList.toggle('is-scrolled', y > 40);
      hdr.classList.toggle('is-hidden', y > 700 && y > lastY + 2 && !cart.classList.contains('is-open'));
      if (y < lastY - 2) hdr.classList.remove('is-hidden');
    }
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function closeMenu() { if (!mnav || !mnav.classList.contains('is-open')) return; mnav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); setTimeout(() => { if (!mnav.classList.contains('is-open')) mnav.hidden = true; }, 800); lenis && lenis.start(); }
  burger && burger.addEventListener('click', () => {
    if (mnav.classList.contains('is-open')) return closeMenu();
    mnav.hidden = false; requestAnimationFrame(() => mnav.classList.add('is-open')); burger.setAttribute('aria-expanded', 'true'); lenis && lenis.stop();
  });
  mnav && $$('a', mnav).forEach(a => a.addEventListener('click', closeMenu));

  /* ---------------- accordions ---------------- */
  $$('[data-acc]').forEach(acc => acc.addEventListener('click', e => {
    const b = e.target.closest('.acc__btn'); if (!b) return;
    const item = b.parentElement, open = !item.classList.contains('is-open');
    item.classList.toggle('is-open', open); b.setAttribute('aria-expanded', open);
    setTimeout(() => window.ScrollTrigger && ScrollTrigger.refresh(), 650);
  }));

  /* ---------------- before / after ---------------- */
  $$('[data-ba]').forEach(f => {
    const r = $('.ba__range', f);
    const set = v => f.style.setProperty('--x', v + '%');
    r.addEventListener('input', () => set(r.value));
    if (!RM && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(en => {
        if (!en.isIntersecting) return; io.disconnect();
        const seq = [50, 22, 78, 50]; let i = 0;
        const step = () => { if (i >= seq.length - 1) return; const a = seq[i], b = seq[i + 1], t0 = performance.now();
          const tick = now => { const p = Math.min(1, (now - t0) / 900), e2 = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2, v = a + (b - a) * e2; set(v); r.value = v; if (p < 1) requestAnimationFrame(tick); else { i++; step(); } };
          requestAnimationFrame(tick); };
        setTimeout(step, 400);
      }), { threshold: .5 });
      io.observe(f);
    }
  });

  /* ---------------- calculator ---------------- */
  const cT = $('#calcT');
  if (cT) {
    const cP = $('#calcP');
    const fill = el => el.style.setProperty('--p', ((el.value - el.min) / (el.max - el.min) * 100) + '%');
    const calc = () => {
      const t = +cT.value, price = +cP.value;
      $('#calcTOut').textContent = t; $('#calcPOut').textContent = '£' + price;
      fill(cT); fill(cP);
      const monthly = t * 52 / 12, bm = monthly / 40;
      const need = Math.max(1, Math.round(bm * 3));
      let pack = need <= 1 ? 'single' : need === 2 ? 'duo' : need === 3 ? 'artist' : 'salon';
      const qty = pack === 'salon' ? Math.ceil(need / 6) : 1;
      const p = CATALOG[pack], cpt = p.price / p.bottles / 40, months = p.bottles * qty * 40 / monthly;
      $('#cTm').textContent = Math.round(monthly);
      $('#cBm').textContent = bm.toFixed(1);
      $('#cCpt').textContent = money2(cpt);
      $('#cPct').textContent = (cpt / price * 100).toFixed(1) + '%';
      $('#cRec').textContent = (qty > 1 ? qty + ' × ' : '') + p.name.replace('Recovery Serum Duo', 'Duo').replace('Recovery Serum', 'Single bottle') + (p.bottles > 1 ? ` (${p.bottles * qty})` : '');
      $('#cRecWhy').textContent = `Covers about ${months.toFixed(1)} months at ${t} a week · saves ${money(Math.max(0, (p.bottles * SINGLE - p.price) * qty))} vs singles`;
      const btn = $('#cAdd'); btn.dataset.add = pack; btn.dataset.qty = qty;
      $('.btn__t', btn).textContent = `Add — ${money(p.price * qty)}`;
    };
    cT.addEventListener('input', calc); cP.addEventListener('input', calc); calc();
  }

  /* ---------------- forms ---------------- */
  function bindForm(form, okMsg) {
    if (!form) return;
    form.addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;
      $$('input,select', form).forEach(el => {
        const wrap = el.closest('.fl,.check');
        const bad = el.required && (el.type === 'checkbox' ? !el.checked : !el.value || (el.type === 'email' && !/^\S+@\S+\.\S+$/.test(el.value)));
        wrap && wrap.classList.toggle('is-bad', bad); if (bad) ok = false;
      });
      const msg = $('.tform__msg', form);
      if (!ok) { msg.className = 'tform__msg err'; msg.textContent = 'Please complete the highlighted fields.'; return; }
      msg.className = 'tform__msg ok'; msg.textContent = okMsg;
      form.classList.add('is-done');
      ss.set('arc2-exit', '1');
    });
  }
  bindForm($('#tradeForm'), 'Thank you. Your application is in: we’ll verify your certification and email your trade pricing within one working day (demo).');
  bindForm($('.exitform'), 'Your 10% trade code is on its way ✦ (demo: no email is sent)');
  $$('.exitform').forEach(f => f.addEventListener('submit', () => { if (f.classList.contains('is-done')) $$('.fl,.check,.btn', f).forEach(x => x.style.display = 'none'); }));

  /* ---------------- exit intent ---------------- */
  const modal = $('#exitModal');
  let modalLast = null;
  function openModal() {
    if (!modal || !modal.hidden || cart.classList.contains('is-open')) return;
    modalLast = D.activeElement; modal.hidden = false; ss.set('arc2-exit', '1'); lenis && lenis.stop();
    setTimeout(() => $('input', modal).focus({ preventScroll: true }), 80);
  }
  function closeModal() { if (!modal || modal.hidden) return; modal.hidden = true; lenis && lenis.start(); modalLast && modalLast.focus && modalLast.focus({ preventScroll: true }); }
  if (modal) {
    $$('[data-close-modal]', modal).forEach(b => b.addEventListener('click', closeModal));
    modal.addEventListener('keydown', e => {
      if (e.key !== 'Tab') return;
      const f = $$('button,input', modal).filter(x => x.offsetParent !== null); const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && D.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && D.activeElement === z) { e.preventDefault(); a.focus(); }
    });
    const armedAt = Date.now();
    if (FINE) D.addEventListener('mouseout', e => {
      if (e.relatedTarget || e.clientY > 8 || ss.get('arc2-exit') || Date.now() - armedAt < 5000) return;
      openModal();
    });
    if (/[?&]exit=1/.test(location.search)) setTimeout(openModal, 600);
  }

  /* ---------------- sticky bars ---------------- */
  const sbar = $('#sbar');
  if (sbar) {
    const hero = $('.hero'), fin = $('.final'), ftr = $('.ftr');
    const upd = () => {
      const hb = hero.getBoundingClientRect().bottom;
      const fr = fin ? fin.getBoundingClientRect().top : 1e9;
      const fo = ftr ? ftr.getBoundingClientRect().top : 1e9;
      const on = hb < 60 && fr > innerHeight * .6 && fo > innerHeight;
      sbar.classList.toggle('is-on', on); sbar.setAttribute('aria-hidden', !on);
      $('button', sbar).tabIndex = on ? 0 : -1;
      on ? D.body.setAttribute('data-sbar', '') : D.body.removeAttribute('data-sbar');
    };
    window.addEventListener('scroll', upd, { passive: true }); upd(); setInterval(upd, 600);
  }

  /* ---------------- PDP ---------------- */
  if (PAGE === 'pdp') initPDP();
  function initPDP() {
    const radios = $$('input[name="pack"]'), qty = $('#pQty'), addB = $('#pAdd'), sSel = $('#sSel'), sAdd = $('#sAdd');
    const sel = () => (radios.find(r => r.checked) || radios[0]).value;
    const q = () => clamp(parseInt(qty.value, 10) || 1, 1, 20);
    const upd = () => {
      const id = sel(), p = CATALOG[id], n = q();
      $('#pPrice').textContent = money(p.price * n);
      const was = $('#pWas'); was.hidden = p.bottles === 1; was.textContent = money(p.bottles * SINGLE * n);
      $('#pPer').textContent = `${money2(p.price / p.bottles)} / bottle · ${money2(p.price / p.bottles / 40)} / treatment`;
      $('.btn__t', addB).textContent = `Add to bag — ${money(p.price * n)}`;
      sSel.value = id;
      $('.btn__t', sAdd).textContent = `Add — ${money(p.price * n)}`;
      $('#sPack').textContent = `${p.name === 'Recovery Serum' ? 'Single' : p.name.replace('Recovery Serum ', '')} · ${p.bottles * n} bottle${p.bottles * n > 1 ? 's' : ''}${n > 1 ? ' (×' + n + ')' : ''}`;
      const total = subtotal() + p.price * n, left = FREE - total;
      $('#pShipBar').style.width = clamp(total / FREE * 100, 4, 100) + '%';
      $('#pShipHint').textContent = left > 0 ? `Add ${money2(left)} more (incl. your bag) for free UK shipping` : 'This order qualifies for free UK shipping ✦';
    };
    radios.forEach(r => r.addEventListener('change', upd));
    $$('[data-q]').forEach(b => b.addEventListener('click', () => { qty.value = clamp(q() + +b.dataset.q, 1, 20); upd(); }));
    qty.addEventListener('change', () => { qty.value = q(); upd(); });
    sSel.addEventListener('change', () => { const r = radios.find(x => x.value === sSel.value); if (r) { r.checked = true; upd(); } });
    addB.addEventListener('click', () => add(sel(), q(), addB));
    sAdd.addEventListener('click', () => add(sel(), q(), sAdd));
    D.addEventListener('cart:change', upd);
    upd();

    // delivery estimate
    const fmt = d => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
    const nextWorkday = d => { const x = new Date(d); do { x.setDate(x.getDate() + 1); } while (x.getDay() === 0 || x.getDay() === 6); return x; };
    const delivery = () => {
      const now = new Date(), wd = now.getDay() > 0 && now.getDay() < 6, cut = new Date(now); cut.setHours(14, 0, 0, 0);
      const sameDay = wd && now < cut;
      const dispatch = sameDay ? now : nextWorkday(now);
      const arrive = nextWorkday(dispatch), arrive2 = nextWorkday(arrive);
      $('#pDeliver').textContent = `${fmt(arrive)} – ${fmt(arrive2)}`;
      if (sameDay) { const m = Math.round((cut - now) / 60000); $('#pCutoff').innerHTML = `order within <b>${Math.floor(m / 60)}h ${m % 60}m</b> for same-day dispatch`; }
      else $('#pCutoff').innerHTML = `order now for dispatch <b>${fmt(dispatch)}</b>`;
    };
    delivery(); setInterval(delivery, 30000);

    // thumbs
    const stage3d = $('.gallery__3d'), photo = $('.gallery__photo');
    $$('.thumb').forEach(t => t.addEventListener('click', () => {
      $$('.thumb').forEach(x => { x.classList.toggle('is-on', x === t); x.setAttribute('aria-selected', x === t); });
      if (t.dataset.thumb === '3d') { photo.hidden = true; stage3d.style.visibility = ''; }
      else { const im = $('img', photo); im.src = t.dataset.thumb; im.alt = $('img', t).alt; photo.hidden = false; stage3d.style.visibility = 'hidden'; }
    }));

    // bundle
    const bBoxes = $$('.bi input:not([disabled])');
    const bUpd = () => { const tot = 29 + bBoxes.filter(b => b.checked).reduce((a, b) => a + CATALOG[b.value].price, 0); $('#bTotal').textContent = money(tot); const n = 1 + bBoxes.filter(b => b.checked).length; $('.btn__t', $('#bAdd')).textContent = n === 1 ? 'Add serum to bag' : `Add all ${n === 3 ? 'three' : 'two'} to bag`; };
    bBoxes.forEach(b => b.addEventListener('change', bUpd)); bUpd();
    $('#bAdd').addEventListener('click', e => {
      const ids = ['single', ...bBoxes.filter(b => b.checked).map(b => b.value)];
      ids.forEach(id => { const f = state.items.find(i => i.id === id); if (f) f.qty++; else state.items.push({ id, qty: 1 }); });
      save(); fly(e.currentTarget).then(() => { render(); openCart(); });
    });

    // sticky ATC
    const satc = $('#satc');
    const sUpd = () => {
      const on = addB.getBoundingClientRect().bottom < 0;
      if (on === satc.classList.contains('is-on')) return;
      satc.classList.toggle('is-on', on); satc.setAttribute('aria-hidden', !on);
      [sSel, sAdd].forEach(x => x.tabIndex = on ? 0 : -1);
    };
    addEventListener('scroll', sUpd, { passive: true }); setInterval(sUpd, 500); sUpd();
  }

  /* ---------------- CRO notes overlay ---------------- */
  const NOTES = {
    home: [
      ['Audience qualifier', 'First line says “professional aftercare” so artists self-identify and consumers self-select out: fewer wasted sessions, better conversion rate.'],
      ['Priced primary CTA + soft secondary', 'Price in the button removes the “how much?” click. “See the science” catches researchers without leaving the page. Rating sits right beside the CTA.'],
      ['Objection chips above the fold', 'Legitimacy (pro-only), shipping cost, speed and ethics, the four top hesitations, answered before the first scroll.'],
      ['Social proof early', 'Artist count, studio wordmarks and photo UGC immediately after the hero build trust before any feature talk.'],
      ['Problem → agitation → solution', 'Frames aftercare around the artist’s reputation and rebookings, not just the hair. Emotional cost precedes the product.'],
      ['Ritual story = low behaviour change', 'The pinned story slots ARC. in as step 3 of a workflow artists already do, so adoption feels effortless.'],
      ['Interactive proof', 'Before/after drag invites interaction (dwell time) and shows the outcome visually. Labelled placeholder until real client photos exist.'],
      ['Comparison anchors value', 'Puts ARC. against doing nothing and generic oils, with cost per treatment included to defuse the price objection.'],
      ['Cost-per-treatment calculator', 'Reframes £29 as pennies per client and a % of their service price, then recommends a pack with one-click add (AOV lever).'],
      ['Price anchoring + decoy', 'Strikethrough single-bottle equivalents, per-bottle & per-treatment prices, save badges, “Most popular” Artist Pack visually elevated and above the free-shipping line.'],
      ['Editorial reviews + distribution', 'A magazine-style pull quote adds aspiration; the star distribution (not all 5★) feels more believable.'],
      ['Trade capture + exit intent', 'Pros not ready to buy can apply for trade (lead capture). On desktop, an exit-intent offer of 10% off the first trade order shows once per session.']
    ],
    pdp: [
      ['3D 360° + real photos', 'Drag-to-rotate gives a tactile feel for size and finish, reducing “what will I get” uncertainty. Photo thumbs show texture and context.'],
      ['Benefit bullets before options', 'Four scannable outcomes answer “why this” before the shopper meets pack choices.'],
      ['Pack selector with anchoring', 'Per-bottle price and save badges on every card; “Most popular” and “Best value” labels guide choice and lift AOV.'],
      ['Live-price ATC', 'The button always shows the exact total for the selected pack and quantity: no surprises at checkout.'],
      ['Honest urgency + shipping progress', 'Real dispatch cut-off countdown and computed delivery dates, plus a free-shipping progress bar that includes items already in the bag.'],
      ['Ingredient deep-dive', 'Professionals want to know what they’re putting on clients. Detail here builds authority without cluttering the buy box.'],
      ['Frequently bought together', 'Pre-ticked low-cost add-ons, one click to add all: classic AOV lever.'],
      ['Reviews with distribution + photos', 'Summary bars, attribute scores and photo reviews increase trust; “Verified trade” tags reinforce the pro audience.'],
      ['Sticky add-to-cart', 'Appears once the main button scrolls away, with a pack switcher, so the buy action is always one tap away.'],
      ['Premium side cart', 'Free-shipping bar, one-click pack upgrade (never reduces bottles), add-on carousel, savings line and undo-able removes.']
    ]
  };
  if (/[?&]notes=1/.test(location.search)) {
    const list = NOTES[PAGE] || [];
    const panel = D.createElement('aside');
    panel.className = 'notes-panel is-open'; panel.setAttribute('aria-label', 'CRO notes');
    panel.innerHTML = `<button class="notes-x" type="button" aria-label="Close notes">×</button><h2>CRO notes</h2><p>${list.length} conversion decisions on this page. Click a note to jump to it.</p><ol>${list.map((n, i) => `<li data-goto="${i + 1}"><i>${i + 1}</i><div><b>${n[0]}</b><span>${n[1]}</span></div></li>`).join('')}</ol>`;
    D.body.appendChild(panel);
    const tog = D.createElement('button'); tog.className = 'notes-toggle'; tog.type = 'button'; tog.textContent = 'CRO notes'; D.body.appendChild(tog);
    tog.addEventListener('click', () => panel.classList.toggle('is-open'));
    $('.notes-x', panel).addEventListener('click', () => panel.classList.remove('is-open'));
    $$('[data-note]').forEach(el => {
      const n = el.dataset.note;
      if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
      const pin = D.createElement('button'); pin.type = 'button'; pin.className = 'note-pin'; pin.textContent = n; pin.setAttribute('aria-label', 'CRO note ' + n);
      pin.addEventListener('click', ev => { ev.preventDefault(); ev.stopPropagation(); panel.classList.add('is-open'); $$('li', panel).forEach(li => li.classList.toggle('is-hl', li.dataset.goto === n)); const li = $(`li[data-goto="${n}"]`, panel); li && li.scrollIntoView({ block: 'nearest' }); });
      el.appendChild(pin);
    });
    panel.addEventListener('click', e => {
      const li = e.target.closest('li[data-goto]'); if (!li) return;
      const el = $(`[data-note="${li.dataset.goto}"]`); if (!el) return;
      lenis ? lenis.scrollTo(el, { offset: -120 }) : el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.remove('note-flash'); void el.offsetWidth; el.classList.add('note-flash');
      if (innerWidth < 700) panel.classList.remove('is-open');
    });
    if (innerWidth < 700) panel.classList.remove('is-open');
  }

  /* ---------------- cursor + magnetic ---------------- */
  if (FINE && !RM) {
    H.classList.add('has-cursor');
    const cur = $('.cursor'), dot = $('.cursor__dot'), ring = $('.cursor__ring'), lab = $('.cursor__label');
    let mx = -100, my = -100, rx = -100, ry = -100;
    addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px)`; }, { passive: true });
    (function loop() { rx += (mx - rx) * .16; ry += (my - ry) * .16; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); })();
    D.addEventListener('pointerover', e => {
      const l = e.target.closest('[data-cursor]');
      const a = e.target.closest('a,button,input[type=range],label,select');
      cur.classList.toggle('is-label', !!l); lab.textContent = l ? l.dataset.cursor : '';
      cur.classList.toggle('is-link', !l && !!a);
    });
    D.addEventListener('pointerleave', () => cur.classList.add('is-hidden'));
    D.addEventListener('pointerenter', () => cur.classList.remove('is-hidden'));
    $$('.magnetic').forEach(m => {
      m.addEventListener('pointermove', e => { const r = m.getBoundingClientRect(); const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; m.style.transform = `translate(${x * .22}px,${y * .3}px)`; });
      m.addEventListener('pointerleave', () => { m.style.transform = ''; });
    });
  }

  /* ---------------- split text ---------------- */
  function split(el) {
    const walk = node => {
      [...node.childNodes].forEach(ch => {
        if (ch.nodeType === 3) {
          const parts = ch.textContent.split(/(\s+)/); const frag = D.createDocumentFragment();
          parts.forEach(p => { if (!p) return; if (/^\s+$/.test(p)) frag.appendChild(D.createTextNode(' ')); else { const w = D.createElement('span'); w.className = 'w'; const i = D.createElement('span'); i.textContent = p; w.appendChild(i); frag.appendChild(w); } });
          ch.replaceWith(frag);
        } else if (ch.nodeType === 1 && ch.tagName !== 'BR') walk(ch);
      });
    };
    walk(el); el.classList.add('is-split');
    return $$('.w > span', el);
  }

  /* ---------------- motion ---------------- */
  let heroIntro = () => {};
  function initMotion() {
    const hasG = window.gsap && window.ScrollTrigger;
    if (!hasG || RM) {
      H.classList.add('no-motion');
      $$('[data-split]').forEach(e => e.classList.add('is-split'));
      $('.ritual') && $('.ritual').classList.add('ritual--static');
      initRitualStatic();
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis) {
      lenis = new Lenis({ duration: 1.25, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
      D.addEventListener('click', e => {
        const a = e.target.closest('a[href^="#"]'); if (!a) return;
        const id = a.getAttribute('href'); if (id.length < 2) return; const t = $(id); if (!t) return;
        e.preventDefault(); lenis.scrollTo(t, { offset: id === '#top' ? 0 : -70, duration: 1.6 });
      });
    }

    // split headings
    $$('[data-split]').forEach(el => {
      const words = split(el);
      if (el.classList.contains('hero__title')) { gsap.set(words, { yPercent: 115, rotate: 6 }); heroIntro = () => gsap.to(words, { yPercent: 0, rotate: 0, duration: 1.6, stagger: .08, ease: 'expo.out' }); return; }
      gsap.set(words, { yPercent: 115, rotate: 4 });
      ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => gsap.to(words, { yPercent: 0, rotate: 0, duration: 1.3, stagger: .05, ease: 'expo.out' }) });
    });
    // reveals
    ScrollTrigger.batch('[data-reveal]', { start: 'top 90%', once: true, onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 1.3, stagger: .1, ease: 'expo.out', overwrite: true }) });
    $$('[data-clip]').forEach(el => gsap.to(el, { clipPath: 'inset(0% 0 0 0 round 999px 999px 20px 20px)', duration: 1.8, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 82%', once: true } }));
    $$('[data-parallax]').forEach(img => gsap.fromTo(img, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
    // rating bars
    $$('.bars').forEach(b => { $$('i', b).forEach(i => i.style.setProperty('--s', 0)); ScrollTrigger.create({ trigger: b, start: 'top 85%', once: true, onEnter: () => $$('i', b).forEach((i, k) => setTimeout(() => i.style.setProperty('--s', 1), k * 90)) }); });
    // counters
    $$('[data-count]').forEach(el => { const to = +el.dataset.count, o = { v: 0 }; gsap.to(o, { v: to, duration: 2, ease: 'power3.out', delay: PAGE === 'home' ? 2 : 0, onUpdate: () => el.textContent = String(Math.round(o.v)).padStart(String(to).length, '0') }); });
    // hero elements
    if (PAGE === 'home') {
      gsap.from('.arch--hero', { clipPath: 'inset(100% 0 0 0 round 999px 999px 24px 24px)', duration: 1.8, ease: 'expo.inOut', delay: H.classList.contains('seen') ? .1 : 1.05 });
      gsap.from('.arch-line', { opacity: 0, x: 0, y: 0, duration: 1.6, ease: 'expo.out', delay: H.classList.contains('seen') ? .6 : 1.6 });
      gsap.from('.hn', { opacity: 0, x: (i) => i === 1 ? 30 : -30, duration: 1.2, stagger: .15, ease: 'expo.out', delay: H.classList.contains('seen') ? .9 : 1.9 });
      gsap.from('.hero__base > *', { opacity: 0, y: 24, duration: 1.2, stagger: .1, ease: 'expo.out', delay: H.classList.contains('seen') ? .7 : 1.6 });
      gsap.to('.hero__copy', { yPercent: -10, opacity: .3, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    }

    const mm = gsap.matchMedia();
    // ritual pin (all sizes)
    initRitual(mm);
    // horizontal ingredients
    mm.add('(min-width: 961px)', () => {
      const sec = $('.ingr'), track = $('.ingr__track'); if (!sec || !track) return;
      const dist = () => Math.max(0, track.scrollWidth - innerWidth);
      const tw = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 } });
      $$('.ing__img img', track).forEach(img => gsap.fromTo(img, { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: img, containerAnimation: tw, start: 'left right', end: 'center center', scrub: true } }));
    });
    addEventListener('load', () => ScrollTrigger.refresh());
  }

  /* ritual */
  const SHAPES = ['260px 260px 18px 18px', '260px 260px 260px 260px', '260px 18px 260px 18px', '18px 260px 260px 260px'];
  const NUMS = ['I', 'II', 'III', 'IV'], TIMES = ['00', '08', '10', '11'];
  const LABELS = ['Cuticle: <b>open</b>', 'Bonds: <b>re-formed</b>', 'Keratin + ceramides: <b>in</b>', 'Cuticle: <b>sealed</b>'];
  let scales = [], dots = [];
  function buildStrand() {
    const g = $('.strand__scales'), dg = $('.strand__dots'); if (!g) return;
    const NS = 'http://www.w3.org/2000/svg';
    const mk = (flip) => { const grp = D.createElementNS(NS, 'g'); if (flip) grp.setAttribute('transform', 'translate(0,200) scale(1,-1)'); g.appendChild(grp); return grp; };
    const top = mk(false), bot = mk(true);
    for (let i = 0; i < 13; i++) {
      [top, bot].forEach((grp, k) => {
        const x = 34 + i * 44 + (k ? 22 : 0), y = 88;
        if (x > 590) return;
        const p = D.createElementNS(NS, 'path');
        p.setAttribute('d', `M${x},${y} C${x + 10},${y - 14} ${x + 36},${y - 15} ${x + 48},${y - 3} L${x + 48},${y + 2} L${x},${y + 2} Z`);
        grp.appendChild(p); scales.push(p);
      });
    }
    for (let i = 0; i < 26; i++) { const c = D.createElementNS(NS, 'circle'); c.setAttribute('cx', 40 + Math.random() * 560); c.setAttribute('cy', 100); c.setAttribute('r', 2 + Math.random() * 2.5); c.style.opacity = 0; dg.appendChild(c); dots.push(c); }
  }
  function strandState(i, instant) {
    if (!scales.length || !window.gsap) return;
    const d = instant ? 0 : 1.1;
    const ang = [-30, -16, -6, 0][i], fill = ['#9C8474', '#A48A73', '#B59670', '#C8A97E'][i];
    scales.forEach((p, idx) => { p.style.transitionDelay = instant ? '0s' : (idx * .012) + 's'; p.style.transform = `rotate(${ang * (0.75 + ((idx * 37) % 10) / 20)}deg)`; p.style.fill = fill; });
    gsap.to('.strand__gloss', { opacity: i === 3 ? 1 : 0, duration: d });
    gsap.to('.strand__core', { attr: { d: i === 1 ? 'M20 104 C 180 80, 320 120, 620 96' : 'M20 100 C 180 100, 300 100, 620 100' }, duration: d, ease: 'expo.out' });
    dots.forEach((c, k) => gsap.to(c, { attr: { cy: i >= 2 ? 100 + (k % 2 ? -6 : 6) : (k % 2 ? 20 : 180) }, opacity: i === 2 ? 1 : i === 3 ? .0 : 0, duration: d * 1.2, ease: 'expo.out', delay: instant ? 0 : k * .02 }));
    const lab = $('.strand__label'); if (lab) lab.innerHTML = LABELS[i];
  }
  let curChap = -1;
  function setChapter(i, instant) {
    if (i === curChap) return; curChap = i;
    $$('.chap').forEach((c, k) => c.classList.toggle('is-on', k === i));
    $$('.ritual__img').forEach((c, k) => c.classList.toggle('is-on', k === i));
    $$('.ritual__steps li').forEach((c, k) => { c.classList.toggle('is-on', k === i); c.classList.toggle('is-done', k < i); });
    const num = $('.ritual__numeral'); if (num) num.textContent = NUMS[i];
    const tm = $('.ritual__time b'); if (tm) tm.textContent = TIMES[i];
    if (window.gsap) {
      gsap.to('.ritual__mask', { borderRadius: SHAPES[i], duration: instant ? 0 : 1.4, ease: 'expo.inOut' });
      if (!instant) gsap.fromTo('.ritual__numeral', { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, ease: 'expo.out' });
    }
    strandState(i, instant);
  }
  function initRitual(mm) {
    const sec = $('.ritual'); if (!sec) return;
    buildStrand(); setChapter(0, true);
    mm.add('(min-width: 0px)', () => {
      const st = ScrollTrigger.create({
        trigger: sec, start: 'top top', end: () => '+=' + innerHeight * 3, pin: true, scrub: true, anticipatePin: 1,
        snap: { snapTo: [0, 1 / 3, 2 / 3, 1], duration: { min: .3, max: .8 }, ease: 'power2.inOut', delay: .08 },
        onUpdate: s => { setChapter(Math.round(s.progress * 3)); gsap.set('.ritual__bar i', { scaleX: s.progress }); }
      });
      gsap.fromTo('.ritual__img', { yPercent: 0 }, { yPercent: -4, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + innerHeight * 3, scrub: true } });
      return () => st.kill();
    });
  }
  function initRitualStatic() {
    const sec = $('.ritual'); if (!sec) return;
    buildStrand();
    $$('.chap,.ritual__img').forEach(c => c.classList.add('is-on'));
    strandState(3, true);
    const lab = $('.strand__label'); if (lab) lab.innerHTML = LABELS[3];
  }

  /* ---------------- preloader ---------------- */
  function preloader() {
    const L = $('#loader');
    if (!L || H.classList.contains('seen') || RM) { L && L.remove(); heroIntro(); return; }
    ss.set('arc2-seen', '1');
    const num = $('#loadNum'), t0 = performance.now(), dur = 1050;
    const tick = now => { const p = Math.min(1, (now - t0) / dur); num.textContent = String(Math.round(p * 100)).padStart(2, '0'); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
    setTimeout(() => { L.classList.add('is-done'); setTimeout(heroIntro, 150); setTimeout(() => L.remove(), 850); }, dur + 50);
  }

  /* ---------------- 3D bottle ---------------- */
  function webglOK() { try { const c = D.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); } catch (e) { return false; } }
  async function initBottle(host) {
    const canvas = $('.bottle-canvas', host);
    if (!canvas || !webglOK()) return;
    let THREE, RoomEnvironment;
    try { THREE = await import('three'); ({ RoomEnvironment } = await import('three/addons/environments/RoomEnvironment.js')); }
    catch (e) { console.warn('3D bottle unavailable, using fallback'); return; }
    try { await Promise.all([D.fonts.load('700 200px "Cormorant Garamond"'), D.fonts.load('italic 500 60px "Cormorant Garamond"'), D.fonts.load('300 40px Jost'), D.fonts.load('400 40px Jost')]); } catch (e) {}

    const isPdp = host.dataset.bottle === 'pdp';
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' }); }
    catch (e) { return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    const scene = new THREE.Scene();

    const mkCanvas = (w, h) => { const c = D.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
    // background gradient matching the arch
    {
      const [c, g] = mkCanvas(64, 512);
      const lg = g.createLinearGradient(0, 0, 0, 512); lg.addColorStop(0, '#F5ECE0'); lg.addColorStop(.55, '#ECDDCA'); lg.addColorStop(1, '#D8C1A5');
      g.fillStyle = lg; g.fillRect(0, 0, 64, 512);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; scene.background = t;
    }
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), .04).texture;

    const camera = new THREE.PerspectiveCamera(26, 1, .1, 100);
    const target = new THREE.Vector3(0, 1.32, 0);

    scene.add(new THREE.HemisphereLight(0xfff3e0, 0x8a7060, .6));
    const key = new THREE.DirectionalLight(0xffe2b8, 2.4); key.position.set(3, 5, 4); scene.add(key);
    const rim = new THREE.DirectionalLight(0xffc98a, 1.6); rim.position.set(-4, 2.5, -3); scene.add(rim);
    const glow = new THREE.PointLight(0xffb45e, 9, 7, 1.6); glow.position.set(0, .8, -1.3); scene.add(glow);

    const V = (x, y) => new THREE.Vector2(x, y);
    const outer = new THREE.Group(), bottle = new THREE.Group(); outer.add(bottle); scene.add(outer);

    // glass body
    const bodyPts = [V(0, 0), V(.46, 0), V(.56, .015), V(.615, .06), V(.63, .14), V(.63, 1.42), V(.622, 1.52), V(.59, 1.61), V(.53, 1.69), V(.45, 1.755), V(.37, 1.8), V(.3, 1.84), V(.272, 1.88), V(.265, 1.98)];
    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xC98A45, metalness: 0, roughness: .07, transmission: .94, thickness: 1.2, ior: 1.5, attenuationColor: new THREE.Color(0x8f4510), attenuationDistance: .75, clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: 1.3, specularIntensity: 1 });
    const body = new THREE.Mesh(new THREE.LatheGeometry(bodyPts, 112), glassMat); bottle.add(body);
    // liquid
    const liqMat = new THREE.MeshPhysicalMaterial({ color: 0xC4842F, roughness: .18, emissive: 0x6b3508, emissiveIntensity: .45, clearcoat: .6 });
    const liq = new THREE.Mesh(new THREE.LatheGeometry([V(0, .05), V(.5, .05), V(.585, .1), V(.595, .17), V(.595, 1.26), V(.4, 1.262), V(0, 1.262)], 64), liqMat); bottle.add(liq);
    // label
    const L = Math.PI * 1.12, labelH = .98, labelR = .638;
    {
      const W = 2048, Hh = Math.round(W * labelH / (labelR * L));
      const [c, g] = mkCanvas(W, Hh);
      g.fillStyle = '#F3EBDF'; g.fillRect(0, 0, W, Hh);
      for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(138,112,96,${Math.random() * .05})`; g.fillRect(Math.random() * W, Math.random() * Hh, 1.5, 1.5); }
      g.fillStyle = '#C8A97E'; g.fillRect(0, 34, W, 3); g.fillRect(0, Hh - 37, W, 3); g.fillRect(0, 46, W, 1); g.fillRect(0, Hh - 47, W, 1);
      const cx = W / 2; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
      g.fillStyle = '#2B1E17'; g.font = '700 300px "Cormorant Garamond", Georgia, serif'; g.fillText('ARC.', cx, Hh * .45);
      g.font = '400 58px Jost, Helvetica, sans-serif'; if ('letterSpacing' in g) g.letterSpacing = '24px'; g.fillText('BROW SCIENCE', cx + 12, Hh * .545);
      if ('letterSpacing' in g) g.letterSpacing = '0px';
      g.fillStyle = '#C8A97E'; g.fillRect(cx - 60, Hh * .6, 120, 4);
      g.fillStyle = '#5A4537'; g.font = 'italic 500 92px "Cormorant Garamond", Georgia, serif'; g.fillText('Lamination Recovery Serum', cx, Hh * .715);
      g.fillStyle = '#8A7060'; g.font = '500 34px Jost, Helvetica, sans-serif'; if ('letterSpacing' in g) g.letterSpacing = '8px'; g.fillText('10 ML · 0.34 FL OZ · PROFESSIONAL USE ONLY', cx, Hh * .82);
      g.font = '400 26px Jost, sans-serif'; g.fillStyle = '#B9A595'; g.fillText('N°01', cx - 640, Hh * .5); g.fillText('BATCH 0126', cx + 640, Hh * .5);
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      const lab = new THREE.Mesh(new THREE.CylinderGeometry(labelR, labelR, labelH, 128, 1, true, -L / 2, L), new THREE.MeshStandardMaterial({ map: tex, roughness: .62, metalness: 0, side: THREE.FrontSide }));
      lab.position.y = .8; bottle.add(lab);
    }
    // brushed champagne collar
    {
      const [c, g] = mkCanvas(512, 256);
      g.fillStyle = '#6a6a6a'; g.fillRect(0, 0, 512, 256);
      for (let y = 0; y < 256; y++) { const v = 90 + Math.random() * 80; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, y, 512, 1); }
      const rough = new THREE.CanvasTexture(c);
      const pts = [V(.25, 1.94), V(.312, 1.945), V(.326, 1.965)];
      for (let y = 1.98; y < 2.36; y += .02) { pts.push(V(.326, y)); pts.push(V(.319, y + .01)); }
      pts.push(V(.326, 2.37), V(.322, 2.4), V(.3, 2.418), V(.24, 2.42));
      const col = new THREE.Mesh(new THREE.LatheGeometry(pts, 96), new THREE.MeshPhysicalMaterial({ color: 0xD6B98A, metalness: 1, roughness: .34, roughnessMap: rough, clearcoat: .35, clearcoatRoughness: .25, envMapIntensity: 1.4 }));
      bottle.add(col);
    }
    // rubber bulb
    const bulb = new THREE.Mesh(new THREE.LatheGeometry([V(.23, 2.4), V(.244, 2.45), V(.25, 2.54), V(.236, 2.62), V(.228, 2.72), V(.236, 2.82), V(.226, 2.92), V(.192, 3.0), V(.135, 3.05), V(.065, 3.076), V(0, 3.082)], 64),
      new THREE.MeshPhysicalMaterial({ color: 0x2B1E17, roughness: .48, sheen: 1, sheenColor: new THREE.Color(0x8A7060), sheenRoughness: .45, clearcoat: .25, clearcoatRoughness: .4 }));
    bottle.add(bulb);
    // pipette
    const pip = new THREE.Mesh(new THREE.CylinderGeometry(.05, .032, 1.62, 24, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .05, transparent: true, opacity: .28, envMapIntensity: 1.5 }));
    pip.position.y = 1.15; bottle.add(pip);

    // floor: golden pool, contact shadow, ripples
    const radial = (stops, size = 256) => { const [c, g] = mkCanvas(size, size); const r = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2); stops.forEach(s => r.addColorStop(s[0], s[1])); g.fillStyle = r; g.fillRect(0, 0, size, size); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
    const FLOOR = -.5;
    const pool = new THREE.Mesh(new THREE.CircleGeometry(2.3, 64), new THREE.MeshBasicMaterial({ map: radial([[0, 'rgba(250,222,175,1)'], [.4, 'rgba(226,190,140,.45)'], [1, 'rgba(200,169,126,0)']]), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .5, toneMapped: false }));
    pool.rotation.x = -Math.PI / 2; pool.position.y = FLOOR - .01; scene.add(pool);
    const shadow = new THREE.Mesh(new THREE.CircleGeometry(1.05, 64), new THREE.MeshBasicMaterial({ map: radial([[0, 'rgba(60,34,18,.75)'], [.45, 'rgba(60,34,18,.35)'], [1, 'rgba(60,34,18,0)']]), transparent: true, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2; shadow.position.y = FLOOR; scene.add(shadow);
    const caustic = new THREE.Mesh(new THREE.CircleGeometry(.9, 64), new THREE.MeshBasicMaterial({ map: radial([[0, 'rgba(255,200,130,.85)'], [.5, 'rgba(235,175,100,.3)'], [1, 'rgba(235,175,100,0)']]), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
    caustic.rotation.x = -Math.PI / 2; caustic.position.set(.45, FLOOR + .005, .55); caustic.scale.set(1.3, .8, 1); scene.add(caustic);
    const DROP_X = .92, DROP_Z = .75;
    const rings = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.RingGeometry(.975, 1, 96), new THREE.MeshBasicMaterial({ color: 0xE9C98F, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; m.position.set(DROP_X, FLOOR + .01, DROP_Z); scene.add(m); return m; });
    const drop = new THREE.Mesh(new THREE.LatheGeometry([V(0, -.1), V(.04, -.088), V(.062, -.055), V(.062, -.01), V(.045, .04), V(.02, .085), V(0, .11)], 32), new THREE.MeshPhysicalMaterial({ color: 0xE3AA52, roughness: .04, metalness: .25, clearcoat: 1, emissive: 0x8a5214, emissiveIntensity: .55 }));
    drop.position.set(DROP_X, 6, DROP_Z); scene.add(drop);

    // sizing
    let w = 0, h = 0;
    function resize() {
      const r = host.getBoundingClientRect(); w = Math.max(1, r.width); h = Math.max(1, r.height);
      renderer.setSize(w, h, false); camera.aspect = w / h;
      const fitH = isPdp ? 4.5 : 4.55, fitW = isPdp ? 2.9 : 2.55;
      const dv = fitH / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const dh = fitW / 2 / (Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect);
      const d = Math.max(dv, dh);
      camera.position.set(0, target.y + d * .2, d); camera.lookAt(target); camera.updateProjectionMatrix();
    }
    resize();
    new ResizeObserver(resize).observe(host);

    // interaction
    let mx = 0, my = 0, smx = 0, smy = 0;
    if (!isPdp) addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
    let dragging = false, lastX = 0, vel = 0, rotY = -.35, idleT = 0;
    if (isPdp) {
      host.addEventListener('pointerdown', e => { dragging = true; lastX = e.clientX; vel = 0; host.setPointerCapture(e.pointerId); });
      host.addEventListener('pointermove', e => { if (!dragging) { const r = host.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5; return; } const dx = e.clientX - lastX; lastX = e.clientX; vel = dx * .012; rotY += vel; idleT = 0; });
      const up = () => { dragging = false; };
      host.addEventListener('pointerup', up); host.addEventListener('pointercancel', up);
      host.addEventListener('pointerleave', () => { mx = 0; my = 0; });
    }
    const heroEl = $('.hero');
    let visible = true;
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) loop(); }, { threshold: 0 }).observe(host);
    D.addEventListener('visibilitychange', () => { if (!D.hidden) loop(); });

    const clock = new THREE.Clock(); let t = 0, running = false, first = true;
    const CYCLE = 4.6;
    function loop() { if (running) return; running = true; clock.getDelta(); requestAnimationFrame(frame); }
    function frame() {
      if (!visible || D.hidden) { running = false; return; }
      const dt = Math.min(clock.getDelta(), .05); t += dt;
      smx += (mx - smx) * .05; smy += (my - smy) * .05;
      const bob = RM ? 0 : Math.sin(t * 1.1) * .08 + .06;
      bottle.position.y = bob;
      if (isPdp) {
        if (!dragging) { vel *= .94; rotY += vel; idleT += dt; if (idleT > 2.5 && !RM) rotY += dt * .22; }
        bottle.rotation.y = rotY;
        outer.rotation.x = smy * .12; outer.rotation.z = -smx * .05;
      } else {
        if (!RM) bottle.rotation.y = -.35 + Math.sin(t * .35) * .55 + t * .12;
        let p = 0;
        if (heroEl) { const r = heroEl.getBoundingClientRect(); p = clamp(-r.top / Math.max(1, r.height), 0, 1); }
        outer.rotation.y = smx * .5 + p * 2.2;
        outer.rotation.x = smy * .14 + p * .15;
        outer.rotation.z = -smx * .06 - p * .18;
        outer.position.y = -p * .9; outer.position.x = p * .2;
        const s = 1 - p * .12; outer.scale.setScalar(s);
      }
      shadow.scale.setScalar(1.05 - bob * 1.2); shadow.material.opacity = .9 - bob * 2;
      // drop + ripples
      if (!RM) {
        const ct = t % CYCLE, fallT = 1.05;
        if (ct < fallT) { const k = ct / fallT; drop.visible = true; drop.position.y = 4.6 - (4.6 - FLOOR) * k * k; drop.scale.set(1, 1 + k * .5, 1); }
        else drop.visible = false;
        rings.forEach((r, i) => { const rt = ct - fallT - i * .28; if (rt > 0 && rt < 2.2) { const k = rt / 2.2; const s = .05 + k * (1.2 + i * .25); r.scale.set(s, s, 1); r.material.opacity = (1 - k) * (1 - k) * .55; } else r.material.opacity = 0; });
        const flash = ct > fallT && ct < fallT + 1.2 ? 1 - (ct - fallT) / 1.2 : 0;
        pool.material.opacity = .26 + flash * .2; caustic.material.opacity = .45 + Math.sin(t * 2.2) * .1 + flash * .25;
        glow.intensity = 9 + Math.sin(t * 1.6) * 1.5 + flash * 5;
      } else drop.visible = false;
      renderer.render(scene, camera);
      if (first) { first = false; host.classList.add('is-3d'); }
      requestAnimationFrame(frame);
    }
    loop();
  }

  /* ---------------- boot ---------------- */
  function boot() {
    initMotion();
    if (PAGE === 'home') preloader(); else heroIntro();
    $$('[data-bottle]').forEach(h => initBottle(h).catch(e => console.warn('3D init failed', e)));
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', boot); else boot();
})();
