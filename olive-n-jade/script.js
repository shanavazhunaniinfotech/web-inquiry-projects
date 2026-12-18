/* Olive n Jade — PDP concept */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const money = n => '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

  const METALS = { yellow: '14K Yellow Gold', rose: '14K Rose Gold', white: '14K White Gold' };
  const CARATS = {
    '1.5': { price: 1890, was: 5200, mm: [10.0, 6.3] },
    '2.0': { price: 2450, was: 6900, mm: [11.2, 7.0] },
    '2.5': { price: 2980, was: 8600, mm: [12.0, 7.6] },
    '3.0': { price: 3650, was: 10900, mm: [12.8, 8.2] }
  };
  const SIZES = [3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9];
  const RING_NAME = 'Pear Three-Stone Ring';
  const ANGLE_LABELS = ['Top view', 'Profile', 'Side view', 'Inside the band'];

  const UPSELLS = [
    { id: 'e68', name: 'Pear Drop Earrings', meta: 'Lab diamond pavé · 14K white gold', price: 1150, img: 'images/e68-pear-drops.jpg' },
    { id: 'b20', name: 'Infinity Tennis Bracelet', meta: 'Lab diamond · 14K white gold', price: 1650, img: 'images/b20-tennis.jpg' },
    { id: 'e74', name: 'Twisted Pavé Huggies', meta: 'Everyday sparkle · 14K white gold', price: 690, img: 'images/e74-huggies.jpg' },
    { id: 'p62', name: 'Paperclip Link Necklace', meta: 'Two-tone · pavé links · 18 in', price: 1290, img: 'images/p62-paperclip.jpg' },
    { id: 'e66', name: 'Sculpted Link Earrings', meta: 'Half pavé · 14K yellow gold', price: 890, img: 'images/e66-link.jpg' }
  ];
  const RELATED = [
    { id: 'r317', name: 'The Celeste', sub: 'Oval three-stone', price: 2690, metals: ['yellow', 'rose', 'white'], tag: 'New' },
    { id: 'r318', name: 'The Wren', sub: 'Pear bypass solitaire', price: 1980, metals: ['rose', 'yellow', 'white'] },
    { id: 'r319', name: 'The Margaux', sub: 'Three pear', price: 2780, metals: ['rose', 'yellow', 'white'], tag: 'Bestseller' },
    { id: 'r384', name: 'The Elodie', sub: 'Emerald step-cut', price: 3150, metals: ['yellow', 'rose', 'white'] },
    { id: 'r450', name: 'The Isla', sub: 'Pear with pavé band', price: 2190, metals: ['yellow', 'white'] }
  ];
  const GIFT_AT = 3500;

  const TONES = { fair: ['Fair', '#EBC5AD'], light: ['Light', '#DFA583'], medium: ['Medium', '#CC9068'], tan: ['Tan', '#A9663C'], deep: ['Deep', '#824A2F'] };
  const state = { metal: 'yellow', carat: '2.0', size: null, engraving: '', tone: 'medium' };
  const handImg = (t, m) => `images/r316-hand-${t}-${m}.jpg`;
  const ringImg = (m, n) => `images/r316-${m}-${n}.jpg`;
  const ringPrice = () => CARATS[state.carat].price;

  /* ---------- Announcement ---------- */
  const ann = $$('#announceTrack p');
  let annI = 0;
  const annGo = d => { ann[annI].classList.remove('is-active'); annI = (annI + d + ann.length) % ann.length; ann[annI].classList.add('is-active'); };
  let annT = setInterval(() => annGo(1), 4200);
  [['#annPrev', -1], ['#annNext', 1]].forEach(([sel, d]) => $(sel).addEventListener('click', () => { annGo(d); clearInterval(annT); annT = setInterval(() => annGo(1), 4200); }));

  /* ---------- Header ---------- */
  const header = $('#header');
  addEventListener('scroll', () => header.classList.toggle('is-scrolled', scrollY > 10), { passive: true });

  /* ---------- Gallery ---------- */
  const grid = $('#galleryGrid');
  const dots = $('#galleryDots');
  let lbImages = [];

  function renderGallery(fade) {
    const m = state.metal;
    const html = [
      handTile(m),
      `<div class="g-item g-item--video" data-video><video muted loop playsinline preload="metadata" poster="images/r316-${m}-poster.jpg"><source src="video/r316-${m}.mp4" type="video/mp4"></video><span class="g-badge">360&deg; live view</span><a href="#spin" class="g-more">Full 360&deg; view</a></div>`,
      still(m, 1, 1), still(m, 2, 2), still(m, 3, 3), still(m, 4, 4)
    ].join('');
    lbImages = [handImg(state.tone, m), ...[1, 2, 3, 4].map(n => ringImg(m, n))];
    const apply = () => {
      grid.innerHTML = html;
      dots.innerHTML = '<i class="is-active"></i>'.concat('<i></i>'.repeat(5));
      watchVideos();
      bindTones();
      $$('.g-item[data-idx]', grid).forEach(el => el.addEventListener('click', () => openLb(+el.dataset.idx)));
    };
    if (!fade) return apply();
    $$('.g-item', grid).forEach(el => el.classList.add('is-fading'));
    setTimeout(apply, 220);
  }
  function still(m, n, idx) {
    return `<div class="g-item" data-idx="${idx}"><img src="${ringImg(m, n)}" alt="Pear three-stone ring in ${METALS[m]}, ${ANGLE_LABELS[n - 1].toLowerCase()}" ${n > 1 ? 'loading="lazy"' : ''}><span class="g-label">${ANGLE_LABELS[n - 1]}</span></div>`;
  }
  function handTile(m) {
    const t = state.tone;
    const sw = Object.entries(TONES).map(([k, [label, c]]) =>
      `<button type="button" class="tone${k === t ? ' is-active' : ''}" data-tone="${k}" style="--tone:${c}" role="radio" aria-checked="${k === t}" aria-label="${label} skin tone" title="${label}"></button>`).join('');
    return `<div class="g-item g-item--hand" data-idx="0">
      <img src="${handImg(t, m)}" alt="Pear three-stone ring in ${METALS[m]} worn on a hand, ${TONES[t][0].toLowerCase()} skin tone" fetchpriority="high">
      <span class="g-badge g-badge--plain">On hand</span>
      <div class="tones" role="radiogroup" aria-label="Skin tone"><span class="tones__label">Skin tone &middot; <b id="toneName">${TONES[t][0]}</b></span><div class="tones__row">${sw}</div></div>
    </div>`;
  }
  function bindTones() {
    $$('.tone', grid).forEach(b => b.addEventListener('click', e => {
      e.stopPropagation();
      const t = b.dataset.tone;
      if (t === state.tone) return;
      state.tone = t;
      $$('.tone', grid).forEach(x => { const on = x === b; x.classList.toggle('is-active', on); x.setAttribute('aria-checked', on); });
      $('#toneName').textContent = TONES[t][0];
      const img = $('.g-item--hand img', grid);
      const src = handImg(t, state.metal);
      const next = new Image();
      img.style.opacity = 0;
      next.onload = () => { img.src = src; img.alt = `Pear three-stone ring in ${METALS[state.metal]} worn on a hand, ${TONES[t][0].toLowerCase()} skin tone`; img.style.opacity = 1; };
      next.src = src;
      lbImages[0] = src;
    }));
    setTimeout(() => Object.keys(TONES).forEach(t => { const i = new Image(); i.src = handImg(t, state.metal); }), 1500);
  }
  grid.addEventListener('scroll', () => {
    const i = Math.round(grid.scrollLeft / grid.clientWidth);
    $$('i', dots).forEach((d, k) => d.classList.toggle('is-active', k === i));
  }, { passive: true });

  const vidObs = new IntersectionObserver(entries => entries.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
  }), { threshold: 0.35 });
  function watchVideos() { $$('video').forEach(v => vidObs.observe(v)); }

  /* ---------- Lightbox ---------- */
  const lb = $('#lightbox'), lbImg = $('#lbImg'), lbStage = $('#lbStage');
  let lbI = 0;
  let lbList = null;
  const lbSrc = () => lbList || lbImages;
  function openLbWith(list, i) { lbList = list; lbI = i; showLb(); lb.classList.add('is-on'); lb.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; }
  function openLb(i) { lbList = null; lbI = i; showLb(); lb.classList.add('is-on'); lb.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; }
  function showLb() { const L = lbSrc(); lbImg.src = L[lbI]; lbImg.alt = lbList ? 'Customer photo' : lbI === 0 ? 'On hand' : ANGLE_LABELS[lbI - 1]; $('#lbCount').textContent = `${lbI + 1} / ${L.length}`; lbStage.classList.remove('is-zoom'); }
  function closeLb() { lb.classList.remove('is-on'); lb.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  $('#lbClose').onclick = closeLb;
  $('#lbPrev').onclick = () => { const n = lbSrc().length; lbI = (lbI + n - 1) % n; showLb(); };
  $('#lbNext').onclick = () => { lbI = (lbI + 1) % lbSrc().length; showLb(); };
  lbStage.addEventListener('click', e => {
    const r = lbStage.getBoundingClientRect();
    lbImg.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    lbStage.classList.toggle('is-zoom');
  });

  /* ---------- Options ---------- */
  function setMetal(m) {
    if (m === state.metal) return;
    state.metal = m;
    $$('.swatch').forEach(b => { const on = b.dataset.metal === m; b.classList.toggle('is-active', on); b.setAttribute('aria-checked', on); });
    $$('.metal-tabs button').forEach(b => b.classList.toggle('is-active', b.dataset.metal === m));
    $$('[data-metal-name]').forEach(el => el.textContent = METALS[m]);
    renderGallery(true);
    setSpin(m);
    $('#stickyImg').src = ringImg(m, 1);
    update();
  }
  $$('.swatch').forEach(b => b.addEventListener('click', () => setMetal(b.dataset.metal)));
  $$('.metal-tabs button').forEach(b => b.addEventListener('click', () => setMetal(b.dataset.metal)));

  $$('#caratPills .pill').forEach(b => {
    b.setAttribute('aria-checked', b.classList.contains('is-active'));
    b.addEventListener('click', () => {
      state.carat = b.dataset.carat;
      $$('#caratPills .pill').forEach(x => { x.classList.toggle('is-active', x === b); x.setAttribute('aria-checked', x === b); });
      update();
    });
  });

  const sizesEl = $('#sizes');
  sizesEl.innerHTML = SIZES.map(s => `<button class="size" role="radio" aria-checked="false" data-size="${s}">${s}</button>`).join('') +
    '<button class="size size--sizer" role="radio" aria-checked="false" data-size="sizer">Not sure? Free sizer</button>';
  const SIZER = 'sizer';
  const sizeLabel = s => s === SIZER ? 'Free sizer first' : 'Size ' + s;
  function setSize(s) {
    state.size = s;
    $$('.size', sizesEl).forEach(b => { const on = String(b.dataset.size) === String(s); b.classList.toggle('is-active', on); b.setAttribute('aria-checked', on); });
    $$('#sizeTable tr').forEach(tr => tr.classList.toggle('is-active', +tr.dataset.size === s));
    const help = $('#sizeHelp');
    help.classList.remove('is-warn');
    sizesEl.classList.remove('is-need');
    help.textContent = s === SIZER
      ? 'We\u2019ll mail a free ring sizer first and confirm your size before the ring is made.'
      : 'Size ' + s + ' selected. Free resizing if it isn\u2019t perfect.';
    update();
  }
  $$('.size', sizesEl).forEach(b => b.addEventListener('click', () => setSize(b.dataset.size === SIZER ? SIZER : +b.dataset.size)));

  // size table
  $('#sizeTable').innerHTML = SIZES.map(s => {
    const d = s * 0.8128 + 11.63;
    return `<tr data-size="${s}"><td>${s}</td><td>${d.toFixed(1)} mm</td><td>${(d * Math.PI).toFixed(1)} mm</td></tr>`;
  }).join('');
  $$('#sizeTable tr').forEach(tr => tr.addEventListener('click', () => { setSize(+tr.dataset.size); setTimeout(closeAll, 350); }));

  // engraving
  const engT = $('#engraveToggle'), engF = $('#engraveField'), engI = $('#engraveText');
  engT.addEventListener('change', () => { engF.hidden = !engT.checked; if (engT.checked) engI.focus(); else { engI.value = ''; state.engraving = ''; update(); } });
  engI.addEventListener('input', () => {
    state.engraving = engI.value;
    $('#engraveCount').textContent = engI.value.length;
    $('#engravePreview').textContent = engI.value || '\u00a0';
    update();
  });

  function pearPath(L, W) {
    const u = 112 / 16.5; // svg units per mm (ring circle = size 6 finger)
    L *= u; W *= u;
    const t = 60 - L / 2, cy = 60 + L / 2 - W / 2, r = W / 2;
    return `M60 ${t} C${60 + W * 0.14} ${t + L * 0.22} ${60 + r} ${cy - W * 0.42} ${60 + r} ${cy} A${r} ${r} 0 0 1 ${60 - r} ${cy} C${60 - r} ${cy - W * 0.42} ${60 - W * 0.14} ${t + L * 0.22} 60 ${t} Z`;
  }

  function summaryText(withSize = true) {
    const parts = [METALS[state.metal], state.carat + ' ct pear'];
    if (withSize) parts.push(state.size ? sizeLabel(state.size) : 'Select size');
    if (state.engraving) parts.push('Engraved \u201C' + state.engraving + '\u201D');
    return parts.join(' \u00b7 ');
  }

  function update() {
    const c = CARATS[state.carat];
    $('#priceNow').textContent = money(c.price);
    $('#priceWas').textContent = money(c.was);
    $('#priceSave').textContent = money(c.was - c.price);
    $('#priceSplit').textContent = money(c.price / 4);
    $('#ctaPrice').textContent = money(c.price);
    $('#stickyPrice').textContent = money(c.price);
    $('#caratLabel').textContent = state.carat + ' ct pear';
    $('#summary').textContent = summaryText();
    $('#stickySummary').textContent = summaryText();
    const tcw = (parseFloat(state.carat) + 0.4).toFixed(2);
    $('[data-spec="carat"]').textContent = parseFloat(state.carat).toFixed(2);
    $('[data-spec="carat2"]').textContent = parseFloat(state.carat).toFixed(2);
    $('[data-spec="tcw"]').textContent = tcw + ' ctw total';
    $('[data-spec="tcw2"]').textContent = tcw + ' ctw';
    $('#gradeLine').textContent = tcw + ' ctw \u00b7 E-F \u00b7 VS1';
    $('#hintSummary').textContent = summaryText(false);
    $('#hintImg').src = ringImg(state.metal, 1);
    $('#scalePear').setAttribute('d', pearPath(c.mm[0], c.mm[1]));
    $('#scaleText').textContent = `${state.carat} ct \u00b7 ${c.mm[0].toFixed(1)} \u00d7 ${c.mm[1].toFixed(1)} mm`;
    const pr = $$('.ct-row').pop();
    pr.children[0].textContent = `Price for ${state.carat} ct E-F VS1`;
    pr.children[1].innerHTML = `<strong>${money(c.price)}</strong>`;
    pr.children[2].textContent = '~' + money(c.was) + '+';
    renderLook();
  }

  /* ---------- 360 section ---------- */
  const spinV = $('#spinVideo');
  function setSpin(m) {
    spinV.poster = `images/r316-${m}-poster.jpg`;
    spinV.innerHTML = `<source src="video/r316-${m}.mp4" type="video/mp4">`;
    spinV.load();
    const r = spinV.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) spinV.play().catch(() => {});
  }
  vidObs.observe(spinV);

  /* ---------- Delivery estimate ---------- */
  function addBusinessDays(d, n) { const x = new Date(d); while (n > 0) { x.setDate(x.getDate() + 1); const w = x.getDay(); if (w && w !== 6) n--; } return x; }
  function tickDelivery() {
    const now = new Date();
    const cut = new Date(now); cut.setHours(14, 0, 0, 0);
    if (now > cut || [0, 6].includes(now.getDay())) { do { cut.setDate(cut.getDate() + 1); } while ([0, 6].includes(cut.getDay())); }
    const ms = cut - now, h = Math.floor(ms / 36e5), m = Math.floor(ms % 36e5 / 6e4);
    $('#countdown').textContent = `${h}h ${m}m`;
    const arrive = addBusinessDays(cut, 17); // 2–3 weeks to make + insured transit
    $('#arrive').textContent = arrive.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  }
  tickDelivery(); setInterval(tickDelivery, 30000);

  /* ---------- Complete the look ---------- */
  const lookSel = new Set(['e68']);
  const LOOK = ['e68', 'b20', 'p62'].map(id => UPSELLS.find(u => u.id === id));
  function renderLook() {
    const ring = { name: RING_NAME, meta: summaryText(false), price: ringPrice(), img: ringImg(state.metal, 1) };
    $('#lookItems').innerHTML =
      `<div class="look-card is-on is-fixed"><span class="tick"></span><div class="look-card__img"><img src="${ring.img}" alt=""></div><h3>${ring.name}</h3><p>${money(ring.price)}</p><span class="plus">+</span></div>` +
      LOOK.map((u, i) => `<div class="look-card ${lookSel.has(u.id) ? 'is-on' : ''}" data-id="${u.id}" role="checkbox" tabindex="0" aria-checked="${lookSel.has(u.id)}"><span class="tick"></span><div class="look-card__img"><img src="${u.img}" alt="" loading="lazy"></div><h3>${u.name}</h3><p>${money(u.price)}</p>${i < LOOK.length - 1 ? '<span class="plus">+</span>' : ''}</div>`).join('');
    const items = [ring, ...LOOK.filter(u => lookSel.has(u.id))];
    const total = items.reduce((a, b) => a + b.price, 0);
    const disc = items.length > 1 ? total * 0.9 : total;
    $('#lookList').innerHTML = items.map(i => `<li><span>${i.name}</span><span>${money(i.price)}</span></li>`).join('');
    $('#lookWas').textContent = items.length > 1 ? money(total) : '';
    $('#lookNow').textContent = money(Math.round(disc));
    $('#lookAdd').textContent = items.length > 1 ? `Add set to bag \u00b7 save ${money(Math.round(total - disc))}` : 'Add ring to bag';
    $$('#lookItems .look-card[data-id]').forEach(el => {
      const toggle = () => { lookSel.has(el.dataset.id) ? lookSel.delete(el.dataset.id) : lookSel.add(el.dataset.id); renderLook(); };
      el.addEventListener('click', toggle);
      el.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(); } });
    });
  }
  $('#lookAdd').addEventListener('click', () => {
    if (!needSize()) return;
    addRing(true);
    LOOK.filter(u => lookSel.has(u.id)).forEach(u => addItem({ ...u, set: lookSel.size > 0 }, 'silent'));
    openCart();
  });

  /* ---------- Related ---------- */
  const relTrack = $('#relatedTrack');
  relTrack.innerHTML = RELATED.map(r => `
    <article class="r-card" data-id="${r.id}">
      <div class="r-card__img">
        ${r.tag ? `<span class="r-card__tag">${r.tag}</span>` : ''}
        <img src="images/${r.id}-${r.metals[0]}.jpg" alt="${r.name} ${r.sub}" loading="lazy">
        <button class="r-card__quick">Quick add</button>
      </div>
      <h3>${r.name}</h3>
      <div class="r-card__row"><span class="muted">${r.sub}</span><span>From ${money(r.price)}</span></div>
      <div class="r-card__row"><div class="r-card__sw">${r.metals.map((m, i) => `<button class="${i ? '' : 'is-active'}" data-m="${m}" aria-label="${METALS[m]}"><i class="sw sw--${m}"></i></button>`).join('')}</div></div>
    </article>`).join('');
  $$('.r-card').forEach(card => {
    const r = RELATED.find(x => x.id === card.dataset.id);
    const img = $('img', card);
    let metal = r.metals[0];
    $$('.r-card__sw button', card).forEach(b => b.addEventListener('click', () => {
      metal = b.dataset.m;
      $$('.r-card__sw button', card).forEach(x => x.classList.toggle('is-active', x === b));
      img.style.opacity = 0;
      setTimeout(() => { img.src = `images/${r.id}-${metal}.jpg`; img.onload = () => img.style.opacity = 1; }, 200);
    }));
    $('.r-card__quick', card).addEventListener('click', () => {
      addItem({ id: r.id + '-' + metal, name: r.name, meta: `${METALS[metal]} \u00b7 ${r.sub} \u00b7 sizer included`, price: r.price, img: `images/${r.id}-${metal}.jpg` });
    });
  });
  const relStep = () => relTrack.querySelector('.r-card').offsetWidth + 20;
  $('#relPrev').onclick = () => relTrack.scrollBy({ left: -relStep(), behavior: 'smooth' });
  $('#relNext').onclick = () => relTrack.scrollBy({ left: relStep(), behavior: 'smooth' });

  /* ---------- Cart ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('onj-cart') || '[]'); } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem('onj-cart', JSON.stringify(cart)); } catch (e) {} };

  function needSize() {
    if (state.size) return true;
    const help = $('#sizeHelp');
    help.textContent = 'Choose your ring size to continue. Not sure? Tap \u201CFree sizer\u201D and we\u2019ll mail one.';
    help.classList.add('is-warn');
    sizesEl.classList.add('is-need');
    sizesEl.classList.remove('is-shake'); void sizesEl.offsetWidth; sizesEl.classList.add('is-shake');
    const r = sizesEl.getBoundingClientRect();
    if (r.top < 90 || r.bottom > innerHeight - 90) sizesEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return false;
  }
  function addRing(set = false) {
    const id = ['r316', state.metal, state.carat, state.size, state.engraving].join('|');
    addItem({ id, name: RING_NAME, meta: summaryText(), price: ringPrice(), img: ringImg(state.metal, 1), set }, 'silent');
  }
  function addItem(item, open = true) {
    const ex = cart.find(i => i.id === item.id);
    if (ex) { ex.qty++; if (item.set) ex.set = true; } else cart.push({ ...item, qty: 1 });
    save(); renderCart();
    const cc = $('#cartCount'); cc.classList.remove('bump'); void cc.offsetWidth; cc.classList.add('bump');
    if (open === true) openCart(); else if (open !== 'silent' && !$('#cart').classList.contains('is-open')) toast(item.name + ' added to bag');
  }
  function renderCart() {
    const count = cart.reduce((a, i) => a + i.qty, 0);
    const cc = $('#cartCount');
    cc.textContent = count; cc.classList.toggle('has', count > 0);
    $('#cartHeadCount').textContent = count ? `(${count})` : '';
    $('#cartEmpty').hidden = count > 0;
    $('#cartItems').innerHTML = cart.map((i, k) => `
      <li class="c-item">
        <div class="c-item__img"><img src="${i.img}" alt=""></div>
        <div>
          <div class="c-item__top"><h3>${i.name}</h3><span class="c-item__price">${money(i.price * i.qty)}</span></div>
          <p class="c-item__meta">${i.meta}${i.set ? ' \u00b7 <span style="color:var(--green)">Set price</span>' : ''}</p>
          <div class="c-item__bottom">
            <div class="qty"><button data-q="-1" data-k="${k}" aria-label="Decrease">&minus;</button><span>${i.qty}</span><button data-q="1" data-k="${k}" aria-label="Increase">+</button></div>
            <button class="c-item__remove" data-rm="${k}">Remove</button>
          </div>
        </div>
      </li>`).join('');
    $$('#cartItems [data-q]').forEach(b => b.onclick = () => { const it = cart[+b.dataset.k]; it.qty += +b.dataset.q; if (it.qty < 1) cart.splice(+b.dataset.k, 1); save(); renderCart(); });
    $$('#cartItems [data-rm]').forEach(b => b.onclick = () => { cart.splice(+b.dataset.rm, 1); save(); renderCart(); });

    // upsells not already in cart
    const inCart = new Set(cart.map(i => i.id));
    const ups = UPSELLS.filter(u => !inCart.has(u.id));
    $('#cartUpsell').hidden = !ups.length;
    $('#upsellTrack').innerHTML = ups.map(u => `
      <div class="u-card">
        <img src="${u.img}" alt="">
        <div>
          <h4>${u.name}</h4>
          <p>${u.meta}</p>
          <div class="u-card__row"><strong>${money(u.price)}</strong><button class="u-card__add" data-up="${u.id}">+ Add</button></div>
        </div>
      </div>`).join('');
    $$('[data-up]').forEach(b => b.onclick = () => { b.classList.add('is-added'); b.textContent = 'Added'; setTimeout(() => addItem(UPSELLS.find(u => u.id === b.dataset.up), false), 350); });

    // totals
    const sub = cart.reduce((a, i) => a + i.price * i.qty, 0);
    const setItems = cart.filter(i => i.set);
    const setSave = setItems.length > 1 ? Math.round(setItems.reduce((a, i) => a + i.price * i.qty, 0) * 0.1) : 0;
    const care = $('#careToggle').checked && count ? 89 : 0;
    const total = sub - setSave + care;
    $('#cartSubtotal').textContent = money(sub + care);
    $('#setSaveRow').hidden = !setSave;
    $('#setSave').textContent = '\u2212' + money(setSave);
    $('#cartTotal').textContent = money(total);
    $('#cartSplit').textContent = money(Math.round(total / 4 * 100) / 100);
    $('#checkoutBtn').disabled = !count;
    $('#checkoutBtn').style.opacity = count ? 1 : .5;

    // progress: free shipping always unlocked, gift studs at GIFT_AT
    const pct = Math.min(100, (total / GIFT_AT) * 100);
    $('#progressBar').style.width = (count ? Math.max(pct, 8) : 0) + '%';
    $('#progressText').innerHTML = !count
      ? 'Free insured shipping on every order.'
      : total >= GIFT_AT
        ? '<strong>You\u2019ve unlocked free lab diamond studs.</strong> We\u2019ll add them to your order.'
        : `Free shipping unlocked. You\u2019re <strong>${money(GIFT_AT - total)}</strong> away from <strong>free lab diamond studs</strong>.`;
  }
  $('#careToggle').addEventListener('change', renderCart);
  $('#giftToggle').addEventListener('change', e => { $('#giftNote').hidden = !e.target.checked; });
  $('#checkoutBtn').addEventListener('click', () => toast('Checkout goes to Shopify checkout on the live store'));

  const upStep = () => ($('.u-card') ? $('.u-card').offsetWidth + 12 : 200);
  $('#upPrev').onclick = () => $('#upsellTrack').scrollBy({ left: -upStep(), behavior: 'smooth' });
  $('#upNext').onclick = () => $('#upsellTrack').scrollBy({ left: upStep(), behavior: 'smooth' });

  /* ---------- Drawers ---------- */
  const overlay = $('#overlay');
  function openPanel(el) {
    closeAll(true);
    el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false');
    overlay.classList.add('is-on'); document.body.style.overflow = 'hidden';
    setTimeout(() => (el.querySelector('button') || el).focus(), 50);
  }
  function closeAll(keepOverlay) {
    $$('.cart, .drawer').forEach(d => { d.classList.remove('is-open'); d.setAttribute('aria-hidden', 'true'); });
    if (keepOverlay !== true) { overlay.classList.remove('is-on'); document.body.style.overflow = ''; }
  }
  const openCart = () => openPanel($('#cart'));
  $('#cartOpen').onclick = openCart;
  $('#cartClose').onclick = closeAll;
  $('#cartEmptyBtn').onclick = closeAll;
  overlay.onclick = closeAll;
  $$('[data-close-drawer]').forEach(b => b.onclick = closeAll);
  $('#sizeGuideBtn').onclick = () => openPanel($('#sizeDrawer'));
  $('#hintBtn').onclick = () => openPanel($('#hintDrawer'));
  $('#hintForm').addEventListener('submit', e => { e.preventDefault(); closeAll(); toast('Hint sent. Fingers crossed!'); e.target.reset(); });
  $('#shopPayBtn').onclick = () => { if (!needSize()) return; toast('Opens Shop Pay express checkout on the live store'); };
  [$('#apptBtn'), $('#apptBtn2')].forEach(b => b.onclick = () => openPanel($('#apptDrawer')));
  addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (lb.classList.contains('is-on')) closeLb(); else closeAll();
  });
  addEventListener('keydown', e => {
    if (!lb.classList.contains('is-on')) return;
    if (e.key === 'ArrowRight') $('#lbNext').click();
    if (e.key === 'ArrowLeft') $('#lbPrev').click();
  });

  // appointment
  const days = []; let d = new Date();
  while (days.length < 5) { d = addBusinessDays(d, 1); days.push(new Date(d)); }
  $('#apptDays').innerHTML = days.map((x, i) => `<button class="pill ${i ? '' : 'is-active'}"><b>${x.toLocaleDateString('en-US', { weekday: 'short' })}</b><small>${x.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</small></button>`).join('');
  ['#apptDays', '#apptTimes'].forEach(sel => $$(sel + ' .pill').forEach(p => p.addEventListener('click', () => { $$(sel + ' .pill').forEach(x => x.classList.toggle('is-active', x === p)); })));
  $('#apptTimes .pill').classList.add('is-active');
  $('#apptForm').addEventListener('submit', e => { e.preventDefault(); closeAll(); toast('Appointment requested. We\u2019ll email your video link.'); e.target.reset(); });

  /* ---------- Add to bag ---------- */
  const atc = () => { if (!needSize()) return; addRing(); openCart(); };
  $('#addToBag').addEventListener('click', atc);
  $('#stickyAdd').addEventListener('click', () => { if (!state.size) { sizesEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(needSize, 450); return; } atc(); });
  $('#wishBtn').addEventListener('click', e => { const on = e.currentTarget.classList.toggle('is-on'); toast(on ? 'Saved to your wishlist' : 'Removed from wishlist'); });

  // sticky bar
  const sticky = $('#stickyAtc');
  const mqMobile = matchMedia('(max-width:860px)');
  const ctaObs = new IntersectionObserver(([e]) => {
    const past = !e.isIntersecting && (e.boundingClientRect.top < 0 || mqMobile.matches);
    sticky.classList.toggle('is-on', past);
    document.body.classList.toggle('has-sticky', past);
    sticky.setAttribute('aria-hidden', !past);
  });
  ctaObs.observe($('#addToBag'));

  // review chips (visual only)
  $$('.review-filters .chip').forEach(c => c.addEventListener('click', () => $$('.review-filters .chip').forEach(x => x.classList.toggle('is-active', x === c))));

  $('#chatBtn').addEventListener('click', () => toast('Opens live chat on the live store'));

  /* ---------- Customer photos ---------- */
  const UGC = ['light-yellow', 'tan-white', 'fair-rose', 'deep-yellow', 'medium-white', 'light-rose', 'tan-yellow', 'fair-white'];
  const ugcSrc = UGC.map(k => `images/r316-hand-${k}.jpg`);
  $('#ugcRow').innerHTML = UGC.map((k, i) => `<button class="ugc__item" data-i="${i}" aria-label="Customer photo ${i + 1}"><img src="${ugcSrc[i]}" alt="" loading="lazy">${i === UGC.length - 1 ? '<span>+24</span>' : ''}</button>`).join('');
  $$('#ugcRow .ugc__item').forEach(b => b.addEventListener('click', () => openLbWith(ugcSrc, +b.dataset.i)));
  $$('.review__photo').forEach(b => b.addEventListener('click', () => openLbWith(ugcSrc, UGC.indexOf(b.dataset.ugc))));

  /* ---------- Toast ---------- */
  let tT;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('is-on'); clearTimeout(tT); tT = setTimeout(() => t.classList.remove('is-on'), 2600); }

  /* ---------- Init ---------- */
  renderGallery(false);
  update();
  renderCart();
})();
