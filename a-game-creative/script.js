(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);
  const px = (id, w = 1200) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGsap = typeof gsap !== 'undefined';
  if (hasGsap && typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);

  /* ---------- Smooth scroll ---------- */
  let lenis = null;
  if (!reduce && typeof Lenis !== 'undefined' && hasGsap) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const t = $(id); if (!t) return;
    e.preventDefault();
    lenis ? lenis.scrollTo(t, { offset: 0 }) : t.scrollIntoView({ behavior: 'smooth' });
  }));

  /* ---------- Nav ---------- */
  const nav = $('#nav'); let lastY = 0;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('is-solid', y > innerHeight * 0.8);
    nav.classList.toggle('is-hidden', y > lastY && y > innerHeight && !document.body.classList.contains('cart-open'));
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // keep the hero video playing (some browsers pause muted autoplay until interaction)
  const vid = $('#heroVideo');
  if (vid) { vid.playbackRate = 1; const p = vid.play(); if (p && p.catch) p.catch(() => {}); if (reduce) vid.pause(); }

  /* ---------- Data ---------- */
  const PRODUCTS = [
    { id: 'velvet-lip', cat: 'lip', img: 7256136, tint: '#e9b7b1', badge: 'Bestseller', name: 'Velvet Lip', em: 'Pigment', price: 28,
      desc: 'Blurred-matte colour that feels like a balm.', shades: [['Fig', '#8e4e5c'], ['Rosewood', '#b0636b'], ['Peony', '#d48b8f'], ['Cocoa Kiss', '#6b3f36']] },
    { id: 'glass-gloss', cat: 'lip', img: 7256145, tint: '#f4d3cf', name: 'Glass Gloss', em: 'Balm', price: 24,
      desc: 'Cushiony shine with a whisper of tint.', shades: [['Blush', '#e7a9a6'], ['Mauve', '#a9737f'], ['Champagne', '#e9cba3']] },
    { id: 'cheek-dew', cat: 'cheek', img: 2417855, tint: '#e9b7b1', badge: 'New', name: 'Cheek Dew', em: 'Balm', price: 32,
      desc: 'A sheer, melt-in flush, like you just came in from the cold.', shades: [['Peony', '#e59a9a'], ['Apricot', '#e8a27e'], ['Berry', '#a7506a']] },
    { id: 'lumiere', cat: 'cheek', img: 7256135, tint: '#f3e6d3', name: 'Lumière', em: 'Highlighter', price: 34,
      desc: 'Finely milled light that sits on skin, not in texture.', shades: [['Champagne', '#ead2a8'], ['Rose Gold', '#e2b09c'], ['Bronze', '#b98257']] },
    { id: 'skin-veil', cat: 'skin', img: 7256102, tint: '#d9b98a', badge: '42 shades', name: 'Skin Veil', em: 'Tint', price: 38,
      desc: 'Second-skin coverage that evens and glows.', shades: [['03', '#d9aa88'], ['05', '#a86f4a'], ['06', '#5a3826'], ['01', '#f2d6c9']] },
    { id: 'soft-focus', cat: 'skin', img: 7256133, tint: '#a9737f', name: 'Soft Focus', em: 'Veil', price: 30,
      desc: 'Weightless powder that blurs and leaves a satin finish.', shades: [['Translucent', '#f1e2d3'], ['Warm', '#e3c4a8'], ['Deep', '#a5765a']] }
  ];
  const UPSELLS = [
    { id: 'kabuki', name: 'Kabuki Blending Brush', price: 22, img: 7256086, color: '#d9b98a', shade: 'Vegan bristle' },
    { id: 'primer', name: 'Dew Primer Milk', price: 36, img: 12449960, color: '#f3e6d3', shade: '50 ml' },
    { id: 'liner', name: 'Precision Lip Liner', price: 18, img: 7256136, color: '#8e4e5c', shade: 'Fig' },
    { id: 'mini-gloss', name: 'Mini Glass Gloss', price: 14, img: 7256145, color: '#e7a9a6', shade: 'Blush' },
    { id: 'mist', name: 'Rose Setting Mist', price: 26, img: 4938508, color: '#f4d3cf', shade: '100 ml' },
    { id: 'refill', name: 'Blush Refill Pan', price: 20, img: 7256074, color: '#e59a9a', shade: 'Any shade' }
  ];
  // Six models. Coordinates are % of the source photo: focus point, cheeks, lips, highlight.
  const MODELS = [
    { id: 10210771, ar: 600 / 900, n: '01 Fair', under: 'Cool-pink undertone', hex: '#f1d5c6', focus: [40, 42],
      cheeks: [[25, 49], [53, 48]], bw: 15, lip: [38, 55], lw: 13, hi: [[27, 43], [54, 42]], hw: 12, bo: .45 },
    { id: 10658350, ar: 600 / 752, n: '02 Light', under: 'Neutral undertone', hex: '#e8c3aa', focus: [45, 45],
      cheeks: [[56, 53]], bw: 24, lip: [45, 61], lw: 16, hi: [[58, 45]], hw: 20, bo: .45 },
    { id: 16153366, ar: 600 / 900, n: '03 Light-Medium', under: 'Warm-neutral undertone', hex: '#d7a785', focus: [49, 42],
      cheeks: [[33, 47], [66, 47]], bw: 16, lip: [50, 52], lw: 15, hi: [[34, 41], [65, 41]], hw: 13, bo: .45 },
    { id: 10209448, ar: 600 / 840, n: '04 Tan', under: 'Golden undertone', hex: '#c08d66', focus: [55, 33],
      cheeks: [[46, 34], [66, 34]], bw: 10, lip: [56, 39], lw: 9, hi: [[47, 30], [65, 30]], hw: 8, bo: .5 },
    { id: 25293894, ar: 600 / 900, n: '05 Deep', under: 'Warm-red undertone', hex: '#7d4e33', focus: [72, 42],
      cheeks: [[70, 45], [90, 44]], bw: 11, lip: [79, 50], lw: 10, hi: [[71, 40], [89, 39]], hw: 9, bo: .55, deep: true },
    { id: 33170458, ar: 600 / 750, n: '06 Very Deep', under: 'Deep neutral undertone', hex: '#55331f', focus: [50, 38],
      cheeks: [[36, 41], [65, 41]], bw: 13, lip: [50, 48], lw: 12, hi: [[37, 35], [64, 35]], hw: 11, bo: .55, deep: true }
  ];
  const RITUAL = { id: 3373716, ar: 600 / 899, focus: [42, 55], cheeks: [[60, 62]], bw: 42, lip: [27, 86], lw: 44, hi: [[63, 47]], hw: 38, bo: .42 };

  /* ---------- Retouch engine ---------- */
  const at = (p) => `left:${p[0]}%;top:${p[1]}%`;
  function lookHTML(m, mode, src) {
    const img = src || px(m.id, 1400);
    let h = `<div class="look ${mode}${m.deep ? ' deep' : ''}"><div class="look-inner" data-ar="${m.ar}" data-fx="${m.focus[0]}" data-fy="${m.focus[1]}">`;
    if (mode === 'bare') {
      h += `<img class="bare" src="${img}" alt="" draggable="false">`;
    } else {
      h += `<img class="base" src="${img}" alt="" draggable="false"><img class="soft" src="${img}" alt="" draggable="false"><div class="warm"></div>`;
      h += `<div class="glow" style="--gx:${m.focus[0]}%;--gy:${m.focus[1]}%"></div>`;
      m.cheeks.forEach(c => h += `<span class="blush" style="${at(c)};--bw:${m.bw}%;--bo:${m.bo}"></span>`);
      if (m.lip) h += `<span class="lip" style="${at(m.lip)};width:${m.lw}%"></span>`;
      if (mode === 'set') m.hi.forEach(c => h += `<span class="hi" style="${at(c)};width:${m.hw}%"></span>`);
    }
    return h + '</div></div>';
  }
  // size a source-aspect box to "cover" its container, centred on the photo's focus point
  function fit(inner) {
    const box = inner.parentElement.getBoundingClientRect();
    if (!box.width) return;
    const ar = +inner.dataset.ar, fx = inner.dataset.fx / 100, fy = inner.dataset.fy / 100;
    let w = box.width, h = w / ar;
    if (h < box.height) { h = box.height; w = h * ar; }
    const left = Math.min(0, Math.max(box.width - w, box.width / 2 - w * fx));
    const top = Math.min(0, Math.max(box.height - h, box.height / 2 - h * fy));
    Object.assign(inner.style, { width: w + 'px', height: h + 'px', left: left + 'px', top: top + 'px' });
  }
  const fitAll = () => $$('.look-inner').forEach(fit);
  addEventListener('resize', fitAll);

  /* ---------- Products ---------- */
  const grid = $('#productGrid');
  grid.innerHTML = PRODUCTS.map((p, i) => `
    <article class="product" data-cat="${p.cat}" data-i="${i}" data-pigment="${p.shades[0][1]}" style="--tint:${p.tint}">
      <img class="p-img" src="${px(p.img, 1000)}" alt="${p.name} ${p.em}" loading="lazy">
      ${p.badge ? `<span class="p-badge">${p.badge}</span>` : ''}
      <div class="p-body">
        <p class="p-cat">${p.cat === 'lip' ? 'Lips' : p.cat === 'cheek' ? 'Cheeks' : 'Base'} · $${p.price}</p>
        <h3 class="p-name">${p.name} <em>${p.em}</em></h3>
        <p class="p-desc">${p.desc}</p>
        <div class="p-row">
          <div class="shades" role="radiogroup" aria-label="${p.name} shades">
            ${p.shades.map((s, j) => `<button class="${j ? '' : 'on'}" style="background:${s[1]}" data-j="${j}" aria-label="${s[0]}" title="${s[0]}"></button>`).join('')}
          </div>
          <button class="p-add" data-add>Add · <span class="sh-name">${p.shades[0][0]}</span></button>
        </div>
      </div>
    </article>`).join('');

  grid.addEventListener('click', e => {
    const card = e.target.closest('.product'); if (!card) return;
    const p = PRODUCTS[+card.dataset.i];
    const dot = e.target.closest('.shades button');
    if (dot) {
      $$('.shades button', card).forEach(b => b.classList.toggle('on', b === dot));
      const s = p.shades[+dot.dataset.j];
      card.dataset.pigment = s[1]; card.style.setProperty('--tint', s[1]);
      $('.sh-name', card).textContent = s[0];
      return;
    }
    if (e.target.closest('[data-add]')) {
      const j = +($('.shades .on', card)?.dataset.j || 0), s = p.shades[j];
      addToCart({ id: p.id + '-' + j, name: `${p.name} ${p.em}`, shade: s[0], color: s[1], price: p.price, img: p.img }, e);
    }
  });
  $$('.filters .chip').forEach(c => c.addEventListener('click', () => {
    $$('.filters .chip').forEach(x => x.classList.toggle('is-on', x === c));
    const f = c.dataset.filter;
    $$('.product').forEach(card => {
      const show = f === 'all' || card.dataset.cat === f;
      card.classList.toggle('is-hidden', !show);
      if (show && hasGsap) gsap.fromTo(card, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .7, ease: 'power3.out', clearProps: 'transform' });
    });
    if (hasGsap) ScrollTrigger.refresh();
  }));

  /* ---------- Shade Match ---------- */
  const modelsEl = $('#models'), before = $('#cmpBefore'), after = $('#cmpAfter');
  modelsEl.innerHTML = MODELS.map((m, i) => `<button class="model" role="radio" aria-checked="false" data-m="${i}" aria-label="${m.n}"><img src="${px(m.id, 300)}" alt="" loading="lazy"><span>${m.n.split(' ')[0]}</span></button>`).join('');
  let current = -1;
  function setModel(i) {
    if (i === current) return; current = i;
    const m = MODELS[i];
    const swap = () => {
      before.innerHTML = lookHTML(m, 'bare');
      after.innerHTML = lookHTML(m, 'tint');
      fitAll();
      $('#cmpShade').textContent = m.n;
      $('#cmpUnder').textContent = m.under;
      $('#tagAfter').textContent = 'After · Skin Veil ' + m.n.split(' ')[0];
      $('#matchName').textContent = 'Skin Veil Tint · ' + m.n;
      $('#matchDot').style.background = `radial-gradient(circle at 35% 30%, ${m.hex}, ${m.hex} 60%, rgba(0,0,0,.25))`;
      $('#shade').dataset.pigment = m.hex;
    };
    $$('.model', modelsEl).forEach(b => b.setAttribute('aria-checked', +b.dataset.m === i));
    if (hasGsap && !reduce && before.innerHTML) {
      gsap.to('#compare .cmp-layer', { opacity: 0, duration: .25, onComplete: () => { swap(); gsap.to('#compare .cmp-layer', { opacity: 1, duration: .5 }); } });
    } else swap();
  }
  modelsEl.addEventListener('click', e => { const b = e.target.closest('.model'); if (b) setModel(+b.dataset.m); });
  setModel(2);
  $('#matchAdd').addEventListener('click', e => {
    const m = MODELS[current];
    addToCart({ id: 'skin-veil-m' + current, name: 'Skin Veil Tint', shade: m.n, color: m.hex, price: 38, img: 7256102 }, e);
  });
  const range = $('#cmpRange'), handle = $('#cmpHandle');
  const setCmp = v => { after.style.clipPath = `inset(0 0 0 ${v}%)`; handle.style.left = v + '%'; };
  range.addEventListener('input', () => setCmp(+range.value));
  setCmp(50);
  if (hasGsap && !reduce) {
    const o = { v: 50 }, upd = () => { setCmp(o.v); range.value = o.v; };
    gsap.timeline({ scrollTrigger: { trigger: '#compare', start: 'top 65%', once: true } })
      .to(o, { v: 18, duration: 1.1, ease: 'power2.inOut', onUpdate: upd })
      .to(o, { v: 80, duration: 1.4, ease: 'power2.inOut', onUpdate: upd })
      .to(o, { v: 50, duration: .9, ease: 'power2.out', onUpdate: upd });
  }

  /* ---------- Ritual: press & hold dissolve ---------- */
  const rSrc = px(RITUAL.id, 1400);
  $('.r-bare').innerHTML = lookHTML(RITUAL, 'bare', rSrc);
  $('.r-tint').innerHTML = lookHTML(RITUAL, 'tint', rSrc);
  $('.r-set').innerHTML = lookHTML(RITUAL, 'set', rSrc);
  const layers = [$('.r-bare'), $('.r-bare'), $('.r-tint'), $('.r-set')]; // index = step being applied -> target layer
  const steps = ['Prep', 'Tint', 'Set'];
  const bigs = ['Bare skin.', 'Prepped & dewy.', 'Tinted, even.', 'Set. Soft-focus.'];
  const bars = $$('.r-progress i');
  const holdBtn = $('#holdBtn'), holdTxt = $('#holdTxt');
  let done = 0;
  // step 1 (prep) has no colour, so give the bare layer a dewy sheen as it's applied
  const prepSheen = document.createElement('div');
  prepSheen.className = 'r-layer prep-sheen';
  prepSheen.style.cssText = 'background:radial-gradient(ellipse at 60% 45%,rgba(255,240,225,.38),transparent 55%);mix-blend-mode:screen;z-index:1;transition:none';
  $('#ritualStage').insertBefore(prepSheen, $('.r-over'));
  function preview(p) {
    const next = done + 1;
    if (next === 1) prepSheen.style.opacity = p;
    if (next === 2) $('.r-tint').style.opacity = p;
    if (next === 3) $('.r-set').style.opacity = p;
    if (bars[done]) bars[done].style.setProperty('--p', p);
  }
  function applyStep() {
    done++;
    preview(1);
    $$('.step').forEach(s => { const k = +s.dataset.step; s.classList.toggle('is-done', k <= done); s.classList.toggle('is-active', k === done + 1); });
    $('#rStep').textContent = `Step ${done} · ${steps[done - 1]}`;
    $('#rBig').textContent = bigs[done];
    if (hasGsap) gsap.fromTo('#rBig', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .8, ease: 'expo.out' });
    if (done < 3) holdTxt.textContent = 'Press & hold · ' + steps[done];
    else {
      holdTxt.textContent = 'Ritual complete';
      holdBtn.disabled = true; $('#ritualReset').hidden = false;
      $('#ritualCta').classList.add('unlocked');
      toast('Ritual complete. The full set is unlocked.');
    }
  }
  function resetRitual() {
    done = 0; prepSheen.style.opacity = 0; $('.r-tint').style.opacity = 0; $('.r-set').style.opacity = 0;
    bars.forEach(b => b.style.setProperty('--p', 0));
    $$('.step').forEach(s => { s.classList.remove('is-done'); s.classList.toggle('is-active', s.dataset.step === '1'); });
    $('#rStep').textContent = 'Step 0 · Bare'; $('#rBig').textContent = bigs[0];
    holdBtn.disabled = false; holdTxt.textContent = 'Press & hold · Prep'; $('#ritualReset').hidden = true;
  }
  $$('.r-tint, .r-set').forEach(l => { l.style.transition = 'none'; l.classList.add('is-on'); l.style.opacity = 0; });
  prepSheen.style.opacity = 0;
  (() => {
    let raf = 0, last = 0, p = 0, holding = false;
    const DUR = 1300;
    const tick = t => {
      const dt = last ? t - last : 16; last = t;
      p = holding ? Math.min(1, p + dt / DUR) : Math.max(0, p - dt / 500);
      holdBtn.style.setProperty('--p', p); preview(p);
      if (p >= 1) { holding = false; p = 0; holdBtn.style.setProperty('--p', 0); applyStep(); return; }
      if (holding || p > 0) raf = requestAnimationFrame(tick);
    };
    const start = () => { cancelAnimationFrame(raf); last = 0; raf = requestAnimationFrame(tick); };
    holdBtn.addEventListener('pointerdown', e => { if (holdBtn.disabled) return; e.preventDefault(); holding = true; start(); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => holdBtn.addEventListener(ev, () => { if (holding) { holding = false; start(); } }));
    holdBtn.addEventListener('contextmenu', e => e.preventDefault());
    holdBtn.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat && !holdBtn.disabled) { e.preventDefault(); holding = true; start(); } });
    holdBtn.addEventListener('keyup', e => { if (e.key === 'Enter' || e.key === ' ') { holding = false; start(); } });
  })();
  $('#ritualReset').addEventListener('click', resetRitual);
  $('#ritualAdd').addEventListener('click', e => addToCart({ id: 'ritual-set', name: 'The Ritual Set', shade: 'Primer · Tint · Veil + brush', color: '#d9b98a', price: 98, img: 7256102 }, e));
  requestAnimationFrame(fitAll);
  addEventListener('load', fitAll);

  /* ---------- Cart ---------- */
  let cart = { items: [], gift: false };
  try { const s = JSON.parse(localStorage.getItem('agc-cart-v2') || 'null'); if (s && Array.isArray(s.items)) cart = s; } catch (e) {}
  const save = () => { try { localStorage.setItem('agc-cart-v2', JSON.stringify(cart)); } catch (e) {} };
  const cartEl = $('#cart'), overlay = $('#cartOverlay');
  const FREE_SHIP = 75, FREE_GIFT = 120;
  function openCart() {
    cartEl.classList.add('on'); overlay.classList.add('on'); cartEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('cart-open'); lenis && lenis.stop();
    if (hasGsap) gsap.fromTo('.ci, .up', { opacity: 0, x: 30 }, { opacity: 1, x: 0, stagger: .05, duration: .6, delay: .25, ease: 'power3.out' });
  }
  function closeCart() {
    cartEl.classList.remove('on'); overlay.classList.remove('on'); cartEl.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('cart-open'); lenis && lenis.start();
  }
  $('#bagBtn').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);
  addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });
  cartEl.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeCart(); });

  function addToCart(item, ev) {
    const ex = cart.items.find(i => i.id === item.id);
    ex ? ex.qty++ : cart.items.push({ ...item, qty: 1 });
    save(); render(); flyDot(item.color, ev);
    const c = $('#bagCount'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
    setTimeout(openCart, 380);
  }
  function flyDot(color, ev) {
    if (!ev || !hasGsap || reduce) return;
    nav.classList.remove('is-hidden');
    const b = $('#bagBtn').getBoundingClientRect();
    const d = document.createElement('div');
    Object.assign(d.style, { position: 'fixed', left: ev.clientX + 'px', top: ev.clientY + 'px', width: '20px', height: '20px', margin: '-10px', borderRadius: '50%', background: color, zIndex: 160, pointerEvents: 'none', boxShadow: '0 0 0 2px #fff' });
    document.body.appendChild(d);
    gsap.to(d, { left: b.left + b.width / 2, top: b.top + b.height / 2, scale: .4, duration: .6, ease: 'power2.in', onComplete: () => d.remove() });
  }
  function render() {
    const items = cart.items;
    const count = items.reduce((a, i) => a + i.qty, 0);
    const sub = items.reduce((a, i) => a + i.qty * i.price, 0);
    $('#bagCount').textContent = count;
    $('#cartTitle').textContent = count === 1 ? '1 item' : count + ' items';
    $('#cartEmpty').classList.toggle('on', !items.length);
    $('#cartItems').innerHTML = items.map(i => `
      <li class="ci" data-id="${i.id}">
        <img class="ci-img" src="${px(i.img || 7256133, 200)}" alt="">
        <div><p class="ci-name">${i.name}</p><p class="ci-shade"><i style="background:${i.color}"></i>${i.shade}</p>
          <div class="qty"><button data-q="-1" aria-label="Decrease">−</button><span>${i.qty}</span><button data-q="1" aria-label="Increase">+</button></div></div>
        <div class="ci-right"><p class="ci-price">${money(i.price * i.qty)}</p><button class="ci-rm" data-rm>Remove</button></div>
      </li>`).join('');
    $('#progressBar').style.width = Math.min(1, sub / FREE_GIFT) * 100 + '%';
    $('.tick.t1').classList.toggle('hit', sub >= FREE_SHIP);
    $('.tick.t2').classList.toggle('hit', sub >= FREE_GIFT);
    $('#progressMsg').innerHTML = sub >= FREE_GIFT ? '<b>Free shipping + a free Kabuki brush</b> are yours'
      : sub >= FREE_SHIP ? `Free shipping unlocked. Add <b>${money(FREE_GIFT - sub)}</b> for a free Kabuki brush`
      : `You're <b>${money(FREE_SHIP - sub)}</b> away from free shipping`;
    const gift = cart.gift && items.length ? 5 : 0;
    $('#giftWrap').checked = cart.gift;
    $('#subtotal').textContent = money(sub + gift);
    $('#shipping').textContent = !items.length ? 'Calculated at checkout' : sub >= FREE_SHIP ? 'Free' : '$8.00';
    $('#checkoutTotal').textContent = money(sub + gift + (items.length && sub < FREE_SHIP ? 8 : 0));
    const inCart = new Set(items.map(i => i.id));
    $('#upsellRail').innerHTML = UPSELLS.filter(u => !inCart.has('up-' + u.id)).map(u => `
      <div class="up"><div class="up-img"><img src="${px(u.img, 400)}" alt="${u.name}" loading="lazy"><button data-up="${u.id}">+ Add · $${u.price}</button></div>
      <b>${u.name}</b><small>${u.shade}</small></div>`).join('');
  }
  $('#cartItems').addEventListener('click', e => {
    const li = e.target.closest('.ci'); if (!li) return;
    const it = cart.items.find(i => i.id === li.dataset.id); if (!it) return;
    const q = e.target.closest('[data-q]');
    if (q) { it.qty += +q.dataset.q; if (it.qty < 1) cart.items = cart.items.filter(i => i !== it); }
    if (e.target.closest('[data-rm]')) cart.items = cart.items.filter(i => i !== it);
    save(); render();
  });
  $('#upsellRail').addEventListener('click', e => {
    const b = e.target.closest('[data-up]'); if (!b) return;
    const u = UPSELLS.find(x => x.id === b.dataset.up);
    cart.items.push({ id: 'up-' + u.id, name: u.name, shade: u.shade, color: u.color, price: u.price, img: u.img, qty: 1 });
    save(); render(); toast(u.name + ' added');
  });
  $('#upPrev').addEventListener('click', () => $('#upsellRail').scrollBy({ left: -168, behavior: 'smooth' }));
  $('#upNext').addEventListener('click', () => $('#upsellRail').scrollBy({ left: 168, behavior: 'smooth' }));
  $('#giftWrap').addEventListener('change', e => { cart.gift = e.target.checked; save(); render(); });
  $('#checkoutBtn').addEventListener('click', () => toast(cart.items.length ? 'Demo checkout · design concept' : 'Your bag is empty, add a shade first'));
  $$('.express button').forEach(b => b.addEventListener('click', () => toast('Express pay · demo only')));
  render();

  let tt;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600); }
  $('#clubForm').addEventListener('submit', e => { e.preventDefault(); $('#clubOk').hidden = false; e.target.reset(); });

  /* ---------- Cursor + soft pigment trail ---------- */
  if (finePointer && !reduce) {
    document.documentElement.classList.add('has-cursor');
    const cur = $('#cursor'), label = $('#cursorLabel');
    const cv = $('#trail'), ctx = cv.getContext('2d');
    let W, H; const dpr = Math.min(devicePixelRatio || 1, 1.5);
    const size = () => { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); addEventListener('resize', size);
    let x = -100, y = -100, pxp = null, pyp = null, color = [169, 115, 127], moving = 0, onDark = false;
    const qx = hasGsap ? gsap.quickTo(cur, 'x', { duration: .2, ease: 'power3.out' }) : v => cur.style.left = v + 'px';
    const qy = hasGsap ? gsap.quickTo(cur, 'y', { duration: .2, ease: 'power3.out' }) : v => cur.style.top = v + 'px';
    const hexRgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
    addEventListener('pointermove', e => {
      x = e.clientX; y = e.clientY; qx(x); qy(y); moving = 24;
      const t = e.target;
      const pig = t.closest && t.closest('[data-pigment]');
      const hex = pig ? pig.dataset.pigment : '#a9737f';
      color = hexRgb(hex); cur.style.setProperty('--pig', hex);
      onDark = !!(t.closest && t.closest('.hero, .shade, .club, .footer'));
      const lab = t.closest && t.closest('.compare') ? 'Drag' : t.closest && t.closest('.hold') ? 'Hold' : '';
      label.textContent = lab;
      cur.classList.toggle('is-label', !!lab);
      cur.classList.toggle('is-hover', !lab && !!(t.closest && t.closest('a,button,input,label,.model')));
    }, { passive: true });
    document.addEventListener('mouseleave', () => { pxp = null; cur.style.opacity = 0; });
    document.addEventListener('mouseenter', () => { cur.style.opacity = ''; });
    (function loop() {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,.05)'; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'source-over';
      if (moving > 0 && !onDark) {
        if (pxp === null) { pxp = x; pyp = y; }
        const dx = x - pxp, dy = y - pyp, dist = Math.hypot(dx, dy), n = Math.max(1, Math.floor(dist / 6));
        const r = Math.max(10, Math.min(26, 26 - dist * .12)), [R, G, B] = color;
        for (let i = 0; i < n; i++) {
          const cx = pxp + dx * i / n, cy = pyp + dy * i / n;
          const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
          g.addColorStop(0, `rgba(${R},${G},${B},.1)`); g.addColorStop(1, `rgba(${R},${G},${B},0)`);
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        }
        pxp = x; pyp = y; moving--;
      } else pxp = null;
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- Motion ---------- */
  if (!hasGsap || reduce) {
    $$('[data-count]').forEach(el => el.textContent = el.dataset.count + (el.dataset.suffix || ''));
    return;
  }
  gsap.from('.hero-title .line > span', { yPercent: 105, duration: 1.5, stagger: .12, ease: 'expo.out', delay: .2 });
  gsap.from('.hero .eyebrow, .hero-sub, .hero-ctas, .hero-foot', { opacity: 0, y: 24, duration: 1.2, stagger: .1, delay: .6, ease: 'expo.out' });
  gsap.to('.hero-video', { scale: 1.18, yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-content', { y: -80, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 20%', scrub: true } });

  $$('.band-img').forEach(img => gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));

  // product images: subtle zoom-out reveal
  $$('.product, .panel').forEach(el => {
    const img = $('img', el);
    gsap.fromTo(el, { clipPath: 'inset(12% 0 0 0)', opacity: 0 }, { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
    gsap.fromTo(img, { scale: 1.2 }, { scale: 1, duration: 1.8, ease: 'expo.out', clearProps: 'transform', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });

  $$('.head-row, .shade-head, .ritual-copy, .love-head, .note, .stats > div, .club-inner, .band-content, .shade-side').forEach(el => el.classList.add('rv'));
  ScrollTrigger.batch('.rv', {
    start: 'top 88%', once: true,
    onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 1.2, stagger: .08, ease: 'expo.out', overwrite: true, onComplete: () => els.forEach(el => { el.classList.toggle('rv', false); gsap.set(el, { clearProps: 'transform,opacity' }); }) })
  });
  gsap.fromTo('#compare', { clipPath: 'inset(8% 8% 8% 8% round 6px)' }, { clipPath: 'inset(0% 0% 0% 0% round 6px)', ease: 'none', scrollTrigger: { trigger: '#compare', start: 'top 95%', end: 'top 35%', scrub: true } });
  gsap.fromTo('#ritualStage', { clipPath: 'inset(10% 6% 10% 6%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '#ritualStage', start: 'top 95%', end: 'top 35%', scrub: true } });

  $$('[data-count]').forEach(el => {
    const target = +el.dataset.count, dec = String(target).includes('.') ? 1 : 0, o = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () =>
      gsap.to(o, { v: target, duration: 1.8, ease: 'power3.out', onUpdate: () => el.textContent = o.v.toFixed(dec) + (el.dataset.suffix || '') }) });
  });
  addEventListener('load', () => ScrollTrigger.refresh());
})();
