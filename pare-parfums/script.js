/* Paré Parfums — homepage interactions (vanilla JS) */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const inr = n => '₹' + n.toLocaleString('en-IN');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- data ---------------- */
  const P = {
    lueur: {
      id: 'lueur', name: 'Lueur', no: 'No. 01', price: 3450, rating: '4.9 · 214 reviews', size: '100 ml · Eau de Parfum',
      tag: 'The glow just before golden hour', family: 'Floral · Fruity',
      img: 'images/lueur-main.jpg', gallery: ['images/lueur-main.jpg', 'images/lueur-notes.jpg', 'images/lueur-silk.jpg', 'images/lueur-closeup.jpg', 'images/lueur-box.jpg'],
      desc: 'A luminous floral that opens with a sparkle of pink grapefruit and blackcurrant, softens into rose and orange blossom, then settles as clean, warm skin.',
      notes: {
        Top: [['n-citrus', 'Pink Grapefruit', 'Bright, juicy, sparkling'], ['n-berry', 'Blackcurrant', 'Tart, green, playful']],
        Heart: [['n-rose', 'Rose', 'Soft petals, dewy'], ['n-blossom', 'Orange Blossom', 'Sunny, honeyed white floral']],
        Base: [['n-musk', 'White Musk', 'Clean skin, cashmere'], ['n-wood', 'Sandalwood', 'Creamy, quietly warm']]
      },
      meters: [['Longevity', '8–10 h', .82], ['Projection', 'Moderate', .6], ['Best for', 'Day · Spring/Summer', .7]]
    },
    ombre: {
      id: 'ombre', name: 'Ombre', no: 'No. 02', price: 3450, rating: '4.8 · 167 reviews', size: '100 ml · Eau de Parfum',
      tag: 'The hush that follows the light', family: 'Woody · Smoky',
      img: 'images/ombre-main.jpg', gallery: ['images/ombre-main.jpg', 'images/ombre-lifestyle.jpg', 'images/ombre-box.jpg'],
      desc: 'A smoky, woody amber. Black pepper and bergamot crackle at first, vetiver and soft incense drift through the heart, and amber with tonka keeps it warm until morning.',
      notes: {
        Top: [['n-pepper', 'Black Pepper', 'Crisp, spiced, magnetic'], ['n-berg', 'Bergamot', 'Bitter-bright citrus']],
        Heart: [['n-grass', 'Vetiver', 'Earthy, rooted, dry'], ['n-smoke', 'Incense', 'Soft smoke, temple-calm']],
        Base: [['n-amber', 'Amber', 'Resinous, glowing'], ['n-bean', 'Tonka Bean', 'Warm almond and vanilla']]
      },
      meters: [['Longevity', '10–12 h', .92], ['Projection', 'Moderate–strong', .76], ['Best for', 'Night · Autumn/Winter', .7]]
    },
    duo: {
      id: 'duo', name: 'The Paré Duo', no: 'Gift set', price: 5990, compare: 6900, size: 'Lueur + Ombre · 2 × 100 ml',
      img: 'images/lueur-box.jpg'
    },
    vials: { id: 'vials', name: 'Discovery Vials', price: 690, size: '2 × 5 ml · Lueur & Ombre', img: 'images/ombre-box.jpg' },
    wrap: { id: 'wrap', name: 'Signature Gift Wrap', price: 150, size: 'Linen ribbon + wax seal', img: 'images/lueur-box.jpg' }
  };
  const REWARD = 5000;

  /* ---------------- loader ---------------- */
  const ready = () => { document.body.classList.remove('is-loading'); setTimeout(() => document.body.classList.add('is-ready'), 250); };
  window.addEventListener('load', () => setTimeout(ready, reduce ? 0 : 900));
  setTimeout(ready, 3500); // fallback

  /* ---------------- marquees: clone tracks ---------------- */
  $$('.marquee').forEach(m => {
    const t = $('.marquee__track', m);
    m.style.setProperty('--dur', (m.dataset.speed || 40) + 's');
    t.style.setProperty('--dur', (m.dataset.speed || 40) + 's');
    for (let i = 0; i < 2; i++) { const c = t.cloneNode(true); c.setAttribute('aria-hidden', 'true'); m.appendChild(c); }
  });

  /* ---------------- header ---------------- */
  const header = $('#header');
  let lastY = 0;
  const onScroll = () => {
    const y = scrollY;
    header.classList.toggle('is-solid', y > 40);
    header.classList.toggle('is-hidden', y > 500 && y > lastY && !document.body.classList.contains('is-locked'));
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------------- reveal + counters ---------------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    $$('[data-count-to]', e.target).forEach(countUp);
    if (e.target.matches('[data-count-to]')) countUp(e.target);
    io.unobserve(e.target);
  }), { threshold: .14, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => io.observe(el));
  function countUp(el) {
    if (el.dataset.done) return; el.dataset.done = 1;
    const to = +el.dataset.countTo, t0 = performance.now(), d = 1600;
    const step = t => { const p = Math.min(1, (t - t0) / d); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  /* ---------------- rotating word ---------------- */
  const rot = $$('.rotator__inner > span');
  if (rot.length) {
    let ri = 0;
    setInterval(() => {
      const cur = rot[ri]; ri = (ri + 1) % rot.length; const nxt = rot[ri];
      cur.classList.remove('is-on'); cur.classList.add('is-out');
      nxt.classList.remove('is-out'); nxt.classList.add('is-on');
      setTimeout(() => cur.classList.remove('is-out'), 900);
    }, 2400);
  }

  /* ---------------- parallax ---------------- */
  const px = $$('[data-parallax]');
  if (!reduce && px.length) {
    const run = () => {
      px.forEach(img => {
        const r = img.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        img.style.transform = `translateY(${(-8 + p * -10).toFixed(2)}%)`;
      });
    };
    addEventListener('scroll', () => requestAnimationFrame(run), { passive: true }); run();
  }

  /* ---------------- cursor + magnetic ---------------- */
  const cur = $('.cursor');
  if (matchMedia('(hover:hover) and (pointer:fine)').matches && !reduce) {
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
    addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; cur.classList.add('is-live'); });
    (function loop() { cx += (x - cx) * .2; cy += (y - cy) * .2; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
    document.addEventListener('mouseover', e => cur.classList.toggle('is-hover', !!e.target.closest('a,button,input,label,summary,.compare')));
    $$('.magnetic').forEach(b => {
      b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
      b.addEventListener('mouseleave', () => b.style.transform = '');
    });
    const tilt = $('[data-tilt]');
    if (tilt) {
      tilt.addEventListener('mousemove', e => { const r = tilt.getBoundingClientRect(); const dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5; tilt.style.transform = `rotateY(${dx * 8}deg) rotateX(${-dy * 8}deg)`; });
      tilt.addEventListener('mouseleave', () => tilt.style.transform = '');
      tilt.style.transition = 'transform .6s cubic-bezier(.22,1,.36,1)';
    }
  } else cur && cur.remove();

  /* ---------------- compare slider ---------------- */
  const cmp = $('[data-compare]');
  if (cmp) {
    const range = $('.compare__range', cmp);
    const set = v => { cmp.style.setProperty('--pos', v + '%'); cmp.classList.toggle('a-low', v < 30); cmp.classList.toggle('b-low', v > 70); };
    range.addEventListener('input', () => set(+range.value));
    // gentle intro sweep when in view
    const cio = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || reduce) return; cio.disconnect();
      const t0 = performance.now();
      const step = t => { const p = Math.min(1, (t - t0) / 2200); const v = 50 + Math.sin(p * Math.PI * 2) * 18 * (1 - p); range.value = v; set(v); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }, { threshold: .5 });
    cio.observe(cmp);
  }

  /* ---------------- notes tabs ---------------- */
  let current = 'lueur';
  const pill = $('.tabs__pill');
  const tabs = $$('.tab');
  function placePill() { const on = $('.tab.is-on'); if (!on || !pill) return; pill.style.width = on.offsetWidth + 'px'; pill.style.transform = `translateX(${on.offsetLeft - 5}px)`; }
  function renderNotes(id) {
    const p = P[id]; current = id;
    $('[data-desc]').textContent = p.desc;
    $('[data-nf-name]').textContent = p.name;
    $('[data-nf-family]').textContent = p.family;
    $('[data-cur-name]').textContent = p.name;
    $$('.nv').forEach(img => img.classList.toggle('is-on', img.classList.contains('nv--' + id)));
    let d = 0;
    $('[data-pyramid]').innerHTML = Object.entries(p.notes).map(([tier, list], ti) => `
      <div class="tier"><div class="tier__label"><b>${tier}</b>${['First 15 min', 'Hours 1–4', 'All day'][ti]}</div>
      <div class="tier__notes">${list.map(([ic, n, s]) => `<div class="note" style="animation-delay:${(d++) * 70}ms"><svg><use href="#${ic}"/></svg><span><b>${n}</b><small>${s}</small></span></div>`).join('')}</div></div>`).join('');
    $('[data-meters]').innerHTML = p.meters.map(([l, v, n]) => `<div class="meter"><span>${l}<b>${v}</b></span><i style="--v:0" data-v="${n}"></i></div>`).join('');
    requestAnimationFrame(() => requestAnimationFrame(() => $$('[data-v]').forEach(i => i.style.setProperty('--v', i.dataset.v))));
  }
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => { x.classList.toggle('is-on', x === t); x.setAttribute('aria-selected', x === t); });
    placePill(); renderNotes(t.dataset.tab);
  }));
  renderNotes('lueur');
  addEventListener('load', placePill); addEventListener('resize', placePill); setTimeout(placePill, 100);
  document.fonts && document.fonts.ready.then(placePill);
  $('[data-add-current]').addEventListener('click', () => addToCart(current));
  $('[data-quickview-current]').addEventListener('click', () => openQV(current));

  /* ---------------- quiz ---------------- */
  const Q = [
    { q: 'When do you feel most like yourself?', o: [['i-sun', 'Morning light', 'Coffee, open windows, a full day ahead', 'lueur'], ['i-moon', 'After dark', 'Dinners, candles, slow conversations', 'ombre']] },
    { q: 'Pick a fabric to live in.', o: [['n-musk', 'Crisp white linen', 'Light, airy and effortless', 'lueur'], ['n-amber', 'Soft cashmere', 'Warm, enveloping, close', 'ombre']] },
    { q: 'Which would you rather breathe in?', o: [['n-rose', 'Petals & fruit', 'Rose, grapefruit, blossom', 'lueur'], ['n-smoke', 'Woods & smoke', 'Vetiver, incense, amber', 'ombre']] }
  ];
  const stage = $('[data-q-stage]'), bar = $('[data-q-bar]'), stepEl = $('[data-q-step]'), back = $('[data-q-back]');
  let qi = 0, ans = [];
  function renderQ() {
    if (qi >= Q.length) return renderResult();
    const q = Q[qi];
    stepEl.textContent = `Question ${qi + 1} of ${Q.length}`;
    bar.style.width = ((qi + 1) / Q.length * 100) + '%';
    back.hidden = qi === 0;
    stage.innerHTML = `<div class="qstep"><h3>${q.q}</h3><div class="qopts">${q.o.map(([ic, b, s, v]) =>
      `<button class="qopt" data-v="${v}"><span class="qopt__ic"><svg class="${ic.startsWith('n-') ? 'big' : ''}"><use href="#${ic}"/></svg></span><span><b>${b}</b><small>${s}</small></span><svg><use href="#i-arrow"/></svg></button>`).join('')}</div></div>`;
    $$('.qopt', stage).forEach(b => b.addEventListener('click', () => { ans[qi] = b.dataset.v; qi++; renderQ(); }));
  }
  function renderResult() {
    const l = ans.filter(a => a === 'lueur').length;
    const id = l === 3 ? 'lueur' : l === 0 ? 'ombre' : (l >= 2 ? 'lueur' : 'ombre');
    const split = l !== 0 && l !== 3;
    const p = P[id], pct = split ? 78 : 96;
    stepEl.textContent = 'Your match';
    bar.style.width = '100%';
    back.hidden = true;
    stage.innerHTML = `<div class="qstep qres">
      <div class="qres__img"><img src="${id === 'ombre' ? 'images/ombre-lifestyle.jpg' : 'images/lueur-silk.jpg'}" alt="${p.name}"></div>
      <div><span class="qres__kicker">You are</span><h3>${p.name}</h3><p>${p.tag}. ${p.family}.</p>
      <span class="qres__match"><svg><use href="#i-spark"/></svg>${pct}% match${split ? ' — you have a side of both' : ''}</span>
      <p style="margin-top:12px;font-size:13.5px">Use code <b style="color:var(--brass-2);font-weight:500">MATCH10</b> at checkout for 10% off.</p></div>
      <div class="qres__buy">
        <button class="btn btn--dark" data-qadd="${id}"><svg><use href="#i-bag"/></svg><span>Add ${p.name} — ${inr(p.price)}</span></button>
        ${split ? `<button class="btn btn--ghost" style="color:var(--linen)" data-qadd="duo"><span>Or get the Duo</span></button>` : ''}
        <button class="qres__restart" data-qrestart>Retake</button>
      </div></div>`;
    $$('[data-qadd]', stage).forEach(b => b.addEventListener('click', () => addToCart(b.dataset.qadd)));
    $('[data-qrestart]', stage).addEventListener('click', () => { qi = 0; ans = []; renderQ(); });
  }
  back.addEventListener('click', () => { if (qi > 0) { qi--; renderQ(); } });
  renderQ();

  /* ---------------- overlay / drawers ---------------- */
  const overlay = $('[data-overlay]');
  let openEl = null;
  function open(el) {
    if (openEl && openEl !== el) close(true);
    openEl = el; el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false');
    overlay.classList.add('is-on'); document.body.classList.add('is-locked');
    header.classList.remove('is-hidden');
    setTimeout(() => { const f = $('input[type=search]', el) || $('[data-close]', el); f && f.focus({ preventScroll: true }); }, 350);
  }
  function close(silent) {
    if (!openEl) return;
    openEl.classList.remove('is-open'); openEl.setAttribute('aria-hidden', 'true'); openEl = null;
    if (silent !== true) { overlay.classList.remove('is-on'); document.body.classList.remove('is-locked'); }
  }
  overlay.addEventListener('click', close);
  addEventListener('keydown', e => e.key === 'Escape' && close());
  $$('[data-open]').forEach(b => b.addEventListener('click', () => open($('#' + b.dataset.open))));
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-close]');
    if (!c) return;
    close();
    if (c.dataset.goto) { e.preventDefault(); setTimeout(() => $(c.dataset.goto).scrollIntoView({ behavior: 'smooth' }), 300); }
  });

  /* ---------------- cart ---------------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('pare-cart') || '[]').filter(i => P[i.id]); } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem('pare-cart', JSON.stringify(cart)); } catch (e) { } };
  const cartEl = $('#cart');

  function addToCart(id, qty = 1, silent) {
    const line = cart.find(i => i.id === id);
    line ? line.qty += qty : cart.push({ id, qty });
    save(); renderCart();
    const btn = $('.cart-btn'); btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump');
    if (!silent) { if ($('#qv').classList.contains('is-open')) close(true); open(cartEl); }
  }
  function priceOf(i) { const p = P[i.id]; return i.id === 'lueur' || i.id === 'ombre' ? p.price : p.price; }
  function renderCart() {
    const n = cart.reduce((s, i) => s + i.qty, 0);
    const sub = cart.reduce((s, i) => s + priceOf(i) * i.qty, 0);
    $$('[data-count]').forEach(c => { c.textContent = n; c.classList.toggle('has', n > 0); });
    $('[data-count-text]').textContent = `(${n})`;
    $('[data-subtotal]').textContent = inr(sub);
    $('[data-subtotal2]').textContent = inr(sub);
    cartEl.classList.toggle('has-items', n > 0);
    $('[data-checkout]').disabled = n === 0;
    $('[data-checkout]').style.opacity = n ? 1 : .5;

    const hasDuo = cart.some(i => i.id === 'duo');
    const left = REWARD - sub, done = left <= 0 || hasDuo;
    $('[data-reward-bar]').style.width = Math.min(100, sub / REWARD * 100) + '%';
    if (hasDuo) $('[data-reward-bar]').style.width = '100%';
    $('.cart__reward').classList.toggle('is-done', done);
    $('[data-step2]').classList.toggle('is-on', done);
    $('[data-reward-text]').innerHTML = done
      ? 'You\'ve unlocked a <b>free 10 ml travel atomiser</b> — it\'s in your bag.'
      : `You're <b>${inr(left)}</b> away from a free 10 ml travel atomiser`;

    $('[data-items]').innerHTML = cart.map(i => {
      const p = P[i.id];
      return `<div class="citem"><div class="citem__img"><img src="${p.img}" alt="${p.name}"></div>
        <div><div class="citem__row"><div><h4>${p.name}</h4><small>${p.size}</small></div><span class="citem__price">${inr(priceOf(i) * i.qty)}</span></div>
        <div class="citem__ctrl"><div class="qty"><button data-dec="${i.id}" aria-label="Decrease"><svg><use href="#i-minus"/></svg></button><span>${i.qty}</span><button data-inc="${i.id}" aria-label="Increase"><svg><use href="#i-plus"/></svg></button></div>
        <button class="citem__rm" data-rm="${i.id}">Remove</button></div></div></div>`;
    }).join('') + (done && n ? `<div class="citem"><div class="citem__img" style="display:grid;place-items:center;color:var(--brass)"><svg style="width:30px;height:30px"><use href="#i-gift"/></svg></div><div><div class="citem__row"><div><h4>Travel Atomiser</h4><small>10 ml · your choice of scent</small></div><span class="citem__price">Free</span></div></div></div>` : '');

    // upsells: suggest what's not in the bag
    const inBag = new Set(cart.map(i => i.id));
    const ups = [];
    if (!inBag.has('duo')) {
      if (inBag.has('lueur') && !inBag.has('ombre')) ups.push(['ombre', 'Complete the pair with Ombre', 'Its evening counterpart']);
      else if (inBag.has('ombre') && !inBag.has('lueur')) ups.push(['lueur', 'Complete the pair with Lueur', 'Its daytime counterpart']);
      else if (!inBag.has('lueur') && !inBag.has('ombre')) ups.push(['duo', 'The Paré Duo', 'Both scents · save ₹910']);
    }
    if (!inBag.has('vials')) ups.push(['vials', 'Discovery Vials', '2 × 5 ml — for your handbag']);
    if (!inBag.has('wrap')) ups.push(['wrap', 'Signature Gift Wrap', 'Linen ribbon & wax seal']);
    $('[data-upsells]').innerHTML = ups.slice(0, 3).map(([id, t, s]) => {
      const p = P[id];
      return `<div class="ucard"><div class="ucard__img"><img src="${id === 'ombre' ? 'images/ombre-lifestyle.jpg' : p.img}" alt=""></div>
        <div><b>${t}</b><small>${s}</small><div class="ucard__price">${inr(p.price)}${p.compare ? `<s>${inr(p.compare)}</s>` : ''}</div></div>
        <button class="ucard__add" data-up="${id}" aria-label="Add ${p.name}"><svg><use href="#i-plus"/></svg></button></div>`;
    }).join('');
    $('.upsell').style.display = ups.length ? '' : 'none';
  }
  cartEl.addEventListener('click', e => {
    const t = e.target.closest('[data-inc],[data-dec],[data-rm],[data-up]');
    if (!t) return;
    if (t.dataset.up) return addToCart(t.dataset.up, 1, true), toast(t.dataset.up);
    const id = t.dataset.inc || t.dataset.dec || t.dataset.rm;
    const line = cart.find(i => i.id === id); if (!line) return;
    if (t.dataset.inc) line.qty++;
    if (t.dataset.dec) line.qty--;
    if (t.dataset.rm || line.qty < 1) cart = cart.filter(i => i !== line);
    save(); renderCart();
  });
  const gn = $('[data-giftnote]'), gm = $('[data-giftmsg]');
  gn.addEventListener('change', () => { gm.hidden = !gn.checked; if (gn.checked) gm.focus(); });
  $('[data-checkout]').addEventListener('click', () => toastMsg('Checkout opens Shopify\'s secure checkout in the live store'));
  document.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) addToCart(b.dataset.add); });
  renderCart();

  /* ---------------- toast ---------------- */
  const toastEl = $('[data-toast]'); let tt;
  function toast(id) { const p = P[id]; toastEl.innerHTML = `<img src="${p.img}" alt=""><span><b style="font-weight:500">${p.name}</b> added to your bag</span>`; show(); }
  function toastMsg(m) { toastEl.innerHTML = `<span style="padding-left:8px">${m}</span>`; show(); }
  function show() { toastEl.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('is-on'), 2600); }

  /* ---------------- wishlist ---------------- */
  $$('.pcard__wish').forEach(b => b.addEventListener('click', () => { b.classList.toggle('is-on'); toastMsg(b.classList.contains('is-on') ? 'Saved to your wishlist' : 'Removed from wishlist'); }));

  /* ---------------- quick view ---------------- */
  const qv = $('#qv'); let qvId = 'lueur', qvQty = 1;
  function openQV(id) {
    const p = P[id]; qvId = id; qvQty = 1;
    $('[data-qv-no]').textContent = p.no;
    $('[data-qv-name]').textContent = p.name;
    $('[data-qv-tag]').textContent = p.tag;
    $('[data-qv-price]').textContent = inr(p.price) + ' · 100 ml';
    $('[data-qv-rating]').textContent = p.rating;
    $('[data-qv-desc]').textContent = p.desc;
    $('[data-qv-qty]').textContent = 1;
    $('[data-qv-notes]').innerHTML = Object.entries(p.notes).map(([t, l]) => `<div><span>${t}</span>${l.map(n => n[1]).join(' · ')}</div>`).join('');
    const main = $('[data-qv-main]'); main.src = p.gallery[0]; main.alt = p.name;
    $('[data-qv-thumbs]').innerHTML = p.gallery.map((g, i) => `<button class="${i ? '' : 'is-on'}" data-g="${g}" aria-label="View image ${i + 1}"><img src="${g}" alt=""></button>`).join('');
    open(qv);
  }
  $('[data-qv-thumbs]').addEventListener('click', e => {
    const b = e.target.closest('[data-g]'); if (!b) return;
    $$('[data-qv-thumbs] button').forEach(x => x.classList.toggle('is-on', x === b));
    const m = $('[data-qv-main]'); m.style.animation = 'none'; void m.offsetWidth; m.style.animation = ''; m.src = b.dataset.g;
  });
  $('[data-qv-minus]').addEventListener('click', () => { qvQty = Math.max(1, qvQty - 1); $('[data-qv-qty]').textContent = qvQty; });
  $('[data-qv-plus]').addEventListener('click', () => { qvQty++; $('[data-qv-qty]').textContent = qvQty; });
  $('[data-qv-add]').addEventListener('click', () => addToCart(qvId, qvQty));
  document.addEventListener('click', e => { const b = e.target.closest('[data-quickview]'); if (b) openQV(b.dataset.quickview); });

  /* ---------------- reviews ---------------- */
  const track = $('[data-rtrack]');
  $$('[data-rev]').forEach(b => b.addEventListener('click', () => track.scrollBy({ left: +b.dataset.rev * (track.querySelector('.rcard:not(.is-hidden)')?.offsetWidth + 20 || 400), behavior: 'smooth' })));
  $$('[data-filter]').forEach(b => b.addEventListener('click', () => {
    $$('[data-filter]').forEach(x => x.classList.toggle('is-on', x === b));
    $$('.rcard', track).forEach(c => c.classList.toggle('is-hidden', b.dataset.filter !== 'all' && c.dataset.scent !== b.dataset.filter));
    track.scrollTo({ left: 0, behavior: 'smooth' });
  }));
  // drag to scroll (desktop)
  let down = false, sx = 0, sl = 0, moved = false;
  track.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = track.scrollLeft; });
  addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) { moved = true; track.classList.add('is-drag'); } track.scrollLeft = sl - dx; });
  addEventListener('pointerup', () => { down = false; track.classList.remove('is-drag'); });
  track.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);

  /* ---------------- FAQ: one open at a time ---------------- */
  $$('.acc details').forEach(d => d.addEventListener('toggle', () => { if (d.open) $$('.acc details').forEach(o => o !== d && (o.open = false)); }));

  /* ---------------- newsletter ---------------- */
  const nf = $('[data-news]');
  nf.addEventListener('submit', e => {
    e.preventDefault();
    const v = $('input', nf).value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { nf.classList.remove('is-err'); void nf.offsetWidth; nf.classList.add('is-err'); return; }
    nf.hidden = true; $('[data-news-ok]').hidden = false;
  });

  /* ---------------- search ---------------- */
  const si = $('[data-search-input]'), sr = $('[data-search-results]');
  const idx = ['lueur', 'ombre', 'duo'].map(id => ({ id, p: P[id], text: (P[id].name + ' ' + (P[id].family || '') + ' ' + (P[id].notes ? Object.values(P[id].notes).flat().map(n => n[1]).join(' ') : 'gift set lueur ombre')).toLowerCase() }));
  function renderSearch() {
    const q = si.value.trim().toLowerCase();
    const res = q ? idx.filter(r => r.text.includes(q)) : idx;
    sr.innerHTML = res.length ? res.map(({ id, p }) => `<a href="#collection" class="sres" data-sres="${id}"><img src="${id === 'ombre' ? 'images/ombre-lifestyle.jpg' : p.img}" alt=""><span><b>${p.name}</b><small>${p.family || p.size} · ${inr(p.price)}</small></span></a>`).join('')
      : `<p class="search__hint">Nothing for “${si.value}”. Try rose, vetiver or amber.</p>`;
  }
  si.addEventListener('input', renderSearch); renderSearch();
  sr.addEventListener('click', e => { const a = e.target.closest('[data-sres]'); if (!a) return; e.preventDefault(); close(); const id = a.dataset.sres; setTimeout(() => id === 'duo' ? $('#duo').scrollIntoView({ behavior: 'smooth' }) : openQV(id), 300); });
})();
