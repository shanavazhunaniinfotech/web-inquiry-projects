/* Namesake — product-first homepage concept. 360° viewers, scroll rotation, cart, quick view, search, bundles. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) document.documentElement.classList.add('reduced');

  /* ---------- Data (from the reference store, NZD) ---------- */
  const COLORS = [
    { n: 'Black', h: '#232325', bg: '#e6e1d6' },
    { n: 'Blue', h: '#2f5fae', bg: '#dce6f4' },
    { n: 'Pink', h: '#e58aae', bg: '#f7e0e9' },
    { n: 'Purple', h: '#7b5ea7', bg: '#e9e2f4' },
    { n: 'Gold', h: '#d9a62e', bg: '#f6eacb' },
    { n: 'Red', h: '#c8333a', bg: '#f5dbd8' }
  ];
  const col = n => COLORS.find(c => c.n === n) || COLORS[0];

  const PRODUCTS = [
    { id: 'harness', cat: 'harness', type: 'harness', name: 'Premium No-Pull Harness', sub: 'Padded · dual D-rings · reflective', price: 54.95, sizes: ['M', 'L', 'XL'], colors: true, badge: '2 patches included',
      feats: ['Personalised name patches (included)', 'Fast slip-on fit', 'Padded webbing', 'Two-way adjustability', 'Sturdy grab handle', 'Reflective stitching', 'Lightweight, durable & quick-drying'],
      kw: 'harness no-pull no pull personalised name patch dog' },
    { id: 'harness-small', cat: 'harness', type: 'harness', name: 'Premium Harness – Small & X Small', sub: 'Sized for little dogs', price: 44.95, sizes: ['XS', 'S'], colors: true,
      feats: ['Personalised name patches (included)', 'Padded webbing', 'Reflective stitching', 'Sturdy grab handle'], kw: 'harness small xs puppy little' },
    { id: 'collar', cat: 'collar', type: 'collar', name: 'Signature Collar', sub: 'One-click fit · neoprene liner', price: 17.47, was: 24.95, sizes: ['XS', 'S', 'M', 'L'], colors: true,
      feats: ['Quick-dry neoprene liner', 'Lightweight one-click collar', 'Stainless steel D-ring', 'Reflective stitching', 'Free Lost & Found registration'], kw: 'collar neck' },
    { id: 'lead', cat: 'lead', type: 'lead', name: 'Signature Lead 1.2m', sub: 'Padded grip · steel clip', price: 17.47, was: 24.95, sizes: ['1.2m'], colors: true,
      feats: ['Perfect length (1.2m)', 'Comfortable padded grip handle', 'Reflective stitching', 'Rust-resistant stainless steel clip', 'Weather-resistant materials', 'Lightweight design'], kw: 'lead leash' },
    { id: 'seatbelt', cat: 'travel', type: 'seatbelt', name: 'Signature Seat Belt', sub: 'Matches your harness', price: 13.27, was: 18.95, sizes: [], colors: true,
      feats: ['Colour-matched to harness, lead & collar'], kw: 'seat belt seatbelt car travel' },
    { id: 'patches', cat: 'patch', type: 'patches', name: '2 × Custom Name Patches', sub: 'Velcro attachable · set of 2', price: 13.50, was: 15.00, sizes: ['S', 'L', 'XL'], colors: false, textReq: true,
      sizeNote: { S: '7cm × 2.5cm · fits XS & S harnesses', L: '11cm × 3cm · fits M & L harnesses', XL: '12cm × 3cm' },
      feats: ['Water resistant', 'Durable and long-lasting', 'Easy to clean', 'Secure attachment design'], kw: 'name patch tag tags velcro spare custom' }
  ];
  const BUNDLES = [
    { id: 'walker', name: 'The Walker', kicker: 'Harness & lead set', price: 53.06, items: ['harness', 'lead'], has: ['Premium harness', 'Signature lead', '2 name patches'], not: ['Collar', 'Car seatbelt'] },
    { id: 'monty', name: 'The Full Monty', kicker: 'Complete pet safety set', price: 79.19, tag: 'Best value', items: ['harness', 'lead', 'collar', 'seatbelt'], has: ['Premium harness', 'Signature lead', 'Signature collar', 'Car seatbelt', '2 name patches'], not: [] }
  ];
  const P = id => PRODUCTS.find(p => p.id === id);
  const FREE_SHIP = 75;

  /* ---------- SVG product art + 360° viewer ---------- */
  function shade(hex, amt) {
    let n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const f = v => Math.max(0, Math.min(255, Math.round(v + (amt < 0 ? v * amt : (255 - v) * amt))));
    return '#' + [f(r), f(g), f(b)].map(v => v.toString(16).padStart(2, '0')).join('');
  }
  const steel = '#c9ccd1';
  function patchSvg(x, y, w, h, c, text, rot = 0) {
    const t = (text || '').toUpperCase().slice(0, 14);
    const fs = Math.min(h * .48, (w * 1.55) / Math.max(t.length, 4));
    return `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${shade(c, -.28)}"/><rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" rx="5" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.4" stroke-dasharray="4 3"/><text x="${x + w / 2}" y="${y + h / 2}" fill="#fff" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="${fs.toFixed(1)}" letter-spacing="1.5" text-anchor="middle" dominant-baseline="central">${esc(t)}</text></g>`;
  }
  // Shape markup only (no shadow, no patch) so the 360° viewer can transform it.
  const SHAPE = {
    harness(c) {
      const d = shade(c, -.24);
      return `<ellipse cx="50" cy="126" rx="28" ry="60" fill="none" stroke="${d}" stroke-width="15"/>
      <ellipse cx="218" cy="160" rx="24" ry="50" fill="none" stroke="${d}" stroke-width="15"/>
      <rect x="203" y="198" width="30" height="18" rx="5" fill="#2a2a2c"/><rect x="209" y="203" width="18" height="8" rx="2" fill="#4a4a4e"/>
      <path d="M118 80C124 54 172 54 178 78" fill="none" stroke="${d}" stroke-width="12" stroke-linecap="round"/>
      <path d="M38 102C58 70 242 62 264 98c10 16 4 44-12 56-52 18-150 20-198 2C36 148 28 120 38 102z" fill="${c}"/>
      <path d="M48 106c20-26 188-32 206-4 7 12 3 32-8 40-48 15-140 17-184 2-12-8-20-26-14-38z" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="1.6" stroke-dasharray="5 5"/>
      <path d="M44 98C80 74 230 68 262 100" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="7" stroke-linecap="round"/>
      <circle cx="196" cy="74" r="8" fill="none" stroke="${steel}" stroke-width="4"/>
      <circle cx="50" cy="190" r="12" fill="none" stroke="${steel}" stroke-width="5"/>`;
    },
    collar(c) {
      const d = shade(c, -.25);
      return `<ellipse cx="150" cy="118" rx="104" ry="62" fill="none" stroke="${c}" stroke-width="26"/>
      <ellipse cx="150" cy="118" rx="91" ry="50" fill="none" stroke="${d}" stroke-width="4"/>
      <ellipse cx="150" cy="118" rx="104" ry="62" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.5" stroke-dasharray="5 5"/>
      <rect x="28" y="98" width="46" height="40" rx="10" fill="#2a2a2c"/><rect x="36" y="108" width="30" height="20" rx="5" fill="#46464a"/>
      <circle cx="150" cy="198" r="15" fill="none" stroke="${steel}" stroke-width="5"/>`;
    },
    lead(c) {
      const d = shade(c, -.25);
      return `<path d="M84 116C30 128 22 50 70 40c40-8 58 40 30 70" fill="none" stroke="${c}" stroke-width="16" stroke-linecap="round"/>
      <path d="M58 54c18-8 34 4 36 20" fill="none" stroke="${d}" stroke-width="16" stroke-linecap="round"/>
      <path d="M96 112C170 92 150 200 238 188" fill="none" stroke="${c}" stroke-width="13" stroke-linecap="round"/>
      <path d="M96 112C170 92 150 200 238 188" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.4" stroke-dasharray="5 5"/>
      <rect x="232" y="178" width="22" height="20" rx="5" fill="${steel}"/><path d="M252 188c18 0 22 26 4 30" fill="none" stroke="${steel}" stroke-width="6" stroke-linecap="round"/>`;
    },
    seatbelt(c) {
      return `<path d="M60 190L196 74" stroke="${c}" stroke-width="20" stroke-linecap="round"/>
      <path d="M60 190L196 74" stroke="#fff" stroke-opacity=".7" stroke-width="1.4" stroke-dasharray="5 5"/>
      <rect x="40" y="186" width="22" height="16" rx="4" fill="#ece7dc" transform="rotate(-40 51 194)"/>
      <g transform="rotate(-40 214 58)"><rect x="196" y="46" width="40" height="24" rx="6" fill="#2a2a2c"/><rect x="236" y="51" width="34" height="14" rx="3" fill="${steel}"/><rect x="246" y="55" width="14" height="6" rx="2" fill="#8c9096"/></g>
      <circle cx="46" cy="208" r="13" fill="none" stroke="${steel}" stroke-width="5"/>`;
    }
  };
  const shadow = (rx = 112) => `<ellipse class="s-sh" cx="150" cy="228" rx="${rx}" ry="8" fill="#000" opacity=".09"/>`;
  function art(type, colorName, t = 'MILO', t2 = 'FRIENDLY') {
    const c = col(colorName).h;
    if (type === 'patches') return `<svg viewBox="0 0 300 240" role="img" aria-label="Name patches"><ellipse cx="150" cy="216" rx="100" ry="8" fill="#000" opacity=".08"/>${patchSvg(50, 62, 200, 62, COLORS[3].h, t, -5)}${patchSvg(60, 132, 190, 58, shade(COLORS[3].h, .2), t2 || ' ', 4)}</svg>`;
    return `<svg viewBox="0 0 300 240" role="img" aria-label="${type} illustration">${shadow()}${SHAPE[type](c)}${type === 'harness' ? patchSvg(92, 92, 116, 42, c, t) : ''}</svg>`;
  }

  /* 360° viewer.
     Photo mode: give a product `spin360: { Purple: ['frame-01.jpg', … 24–36 frames] }` from the
     supplier photo shoot and the viewer swaps frames as you drag. Until then it renders
     an illustrated placeholder that rotates the same way. */
  const SPIN_PHOTOS = {}; // e.g. SPIN_PHOTOS.harness = { Purple: [...urls] }
  function mountSpin(el, opts = {}) {
    const st = { deg: opts.deg || 20, type: el.dataset.type, color: el.dataset.color || 'Purple', auto: el.dataset.auto === '1', paused: false, t1: 'MILO', t2: 'FRIENDLY' };
    let svg, gShape, gDepth, gPatch, sh, imgs;
    function build() {
      const photos = SPIN_PHOTOS[st.type] && SPIN_PHOTOS[st.type][st.color];
      if (photos && photos.length) {
        el.innerHTML = `<img alt="" draggable="false">`; imgs = photos; svg = null; draw(); return;
      }
      imgs = null;
      const c = col(st.color).h;
      el.innerHTML = `<svg viewBox="0 0 300 240" aria-hidden="true">${shadow()}<g class="s-depth" style="filter:brightness(.62)">${SHAPE[st.type](c)}</g><g class="s-shape">${SHAPE[st.type](c)}</g><g class="s-patch"></g></svg>`;
      svg = $('svg', el); gShape = $('.s-shape', svg); gDepth = $('.s-depth', svg); gPatch = $('.s-patch', svg); sh = $('.s-sh', svg);
      draw(true);
    }
    let lastSide = null;
    function draw(force) {
      const deg = ((st.deg % 360) + 360) % 360;
      if (imgs) { const i = Math.round(deg / 360 * imgs.length) % imgs.length; $('img', el).src = imgs[i]; return; }
      const r = deg * Math.PI / 180, cos = Math.cos(r), sin = Math.sin(r);
      const sx = Math.sign(cos || 1) * Math.max(Math.abs(cos), .07);
      const tf = s => `translate(150 0) scale(${s.toFixed(3)} 1) translate(-150 0)`;
      gShape.setAttribute('transform', tf(sx));
      gDepth.setAttribute('transform', `translate(${(sin * 9).toFixed(2)} 3) ` + tf(sx));
      gDepth.style.opacity = Math.min(1, Math.abs(sin) * 1.4).toFixed(2);
      sh.setAttribute('rx', (70 + 42 * Math.abs(cos)).toFixed(1));
      if (st.type === 'harness') {
        const side = cos >= 0 ? 'f' : 'b';
        if (side !== lastSide || force) {
          gPatch.innerHTML = patchSvg(92, 92, 116, 42, col(st.color).h, side === 'f' ? st.t1 : st.t2);
          lastSide = side;
        }
        gPatch.setAttribute('transform', tf(Math.max(Math.abs(cos), .07)));
        gPatch.style.opacity = Math.abs(cos) < .18 ? 0 : 1;
      }
    }
    // drag
    let dragging = false, x0 = 0, d0 = 0, resume;
    el.addEventListener('pointerdown', e => { dragging = true; x0 = e.clientX; d0 = st.deg; st.paused = true; el.setPointerCapture(e.pointerId); el.classList.add('grab'); });
    el.addEventListener('pointermove', e => { if (!dragging) return; st.deg = d0 - (e.clientX - x0) * .9; draw(); });
    const up = () => { if (!dragging) return; dragging = false; el.classList.remove('grab'); clearTimeout(resume); resume = setTimeout(() => st.paused = false, 2500); };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); st.paused = true; st.deg += e.key === 'ArrowRight' ? 15 : -15; draw(); }
    });
    // auto spin (only on screen)
    let visible = true;
    new IntersectionObserver(es => es.forEach(x => visible = x.isIntersecting)).observe(el);
    if (st.auto && !reduced) {
      let last = performance.now();
      const loop = now => { const dt = now - last; last = now; if (visible && !st.paused && !dragging) { st.deg += dt * .022; draw(); } requestAnimationFrame(loop); };
      requestAnimationFrame(loop);
    }
    build();
    el._spin = {
      setColor(c) { st.color = c; build(); },
      setDeg(d) { st.deg = d; draw(); },
      pause(v) { st.paused = v; }
    };
    return el._spin;
  }

  /* ---------- State ---------- */
  const state = {
    cart: JSON.parse(localStorage.getItem('ns_cart') || '[]'),
    market: { m: 'NZ', c: 'NZD' },
    heroColor: 'Purple'
  };
  const save = () => localStorage.setItem('ns_cart', JSON.stringify(state.cart));

  /* ---------- Toast ---------- */
  let tt;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2400); }

  /* ---------- Swatch helper ---------- */
  function swatches(el, current, onPick, label = 'colour') {
    el.innerHTML = COLORS.map(c => `<button type="button" class="sw" role="radio" style="--c:${c.h}" aria-checked="${c.n === current}" aria-label="${c.n} ${label}" data-c="${c.n}"></button>`).join('');
    el.addEventListener('click', e => {
      const b = e.target.closest('.sw'); if (!b) return;
      $$('.sw', el).forEach(s => s.setAttribute('aria-checked', s === b));
      onPick(b.dataset.c);
    });
  }
  function sizePills(el, sizes, current, onPick) {
    el.innerHTML = sizes.map(s => `<button type="button" class="sz" role="radio" aria-checked="${s === current}" data-s="${s}">${s}</button>`).join('');
    el.addEventListener('click', e => {
      const b = e.target.closest('.sz'); if (!b) return;
      $$('.sz', el).forEach(s => s.setAttribute('aria-checked', s === b));
      onPick(b.dataset.s);
    });
  }

  /* ---------- Hero ---------- */
  const heroSpin = mountSpin($('#heroSpin'), { deg: 25 });
  swatches($('#heroSwatches'), 'Purple', c => heroSpin.setColor(c));
  $('#storySw').innerHTML = COLORS.map(c => `<span style="--c:${c.h}" title="${c.n}"></span>`).join('');

  /* ---------- Product showcase rows ---------- */
  const ROW_COPY = {
    harness: { kicker: 'The everyday no-pull', lede: 'A padded, fast slip-on harness with a front D-ring for no-pull walks and a back ring for easy days.', extra: 'Includes 2 removable name patches + free Lost & Found registration' },
    collar: { kicker: 'Click, and go', lede: 'A lightweight one-click collar with a quick-dry neoprene liner and a stainless steel D-ring.', extra: 'Free Lost & Found registration' },
    lead: { kicker: 'The perfect 1.2m', lede: 'A comfortable padded grip, a rust-resistant steel clip and weather-resistant materials.', extra: 'Matches every harness and collar colour' },
    seatbelt: { kicker: 'For the car', lede: 'Clip your harness in for the drive to the park, in the same colour as the rest of the set.', extra: 'Colour-matched to harness, lead and collar' }
  };
  const rowState = {};
  $$('.row').forEach(row => {
    const id = row.dataset.id, p = P(id), copy = ROW_COPY[id];
    const spinEl = $('.spin', row), spin = mountSpin(spinEl, { deg: 30 });
    const s = rowState[id] = { color: spinEl.dataset.color, size: p.sizes.length === 1 ? p.sizes[0] : null };
    const info = $('.row__info', row);
    info.innerHTML = `
      <p class="row__kicker">${copy.kicker}</p>
      <h2 class="row__title">${p.name}</h2>
      <p class="row__lede">${copy.lede}</p>
      <ul class="row__feats">${p.feats.slice(0, 6).map(f => `<li>${f}</li>`).join('')}</ul>
      <div class="row__price"><b>${money(p.price)}</b>${p.was ? `<s>${money(p.was)}</s><span class="save">Save ${money(p.was - p.price)}</span>` : '<small>NZD</small>'}</div>
      <p class="row__opt">Colour — <span class="row__cn">${s.color}</span></p>
      <div class="swatches row__sw" role="radiogroup" aria-label="${p.name} colour"></div>
      ${p.sizes.length > 1 ? `<p class="row__opt">Size <button type="button" class="linkbtn" data-open="sizeModal">Size guide</button></p><div class="sizes row__sz" role="radiogroup" aria-label="${p.name} size"></div>` : ''}
      <div class="row__buy">
        <button class="btn btn--lg row__add" type="button">Add to cart <span class="arr">→</span></button>
        <button class="btn btn--lg btn--ghost row__more" type="button">Details</button>
      </div>
      <p class="pc__hint row__hint" aria-live="polite"></p>
      <p class="row__extra">✓ ${copy.extra}</p>`;
    swatches($('.row__sw', info), s.color, c => { s.color = c; spin.setColor(c); $('.row__cn', info).textContent = c; row.style.setProperty('--tint', col(c).bg); });
    if (p.sizes.length > 1) sizePills($('.row__sz', info), p.sizes, null, z => { s.size = z; $('.row__hint', info).textContent = ''; });
    $('.row__add', info).addEventListener('click', () => {
      if (!s.size && p.sizes.length) { $('.row__hint', info).textContent = 'Choose a size first'; return; }
      addToCart({ id, color: s.color, size: s.size || '' });
    });
    $('.row__more', info).addEventListener('click', () => openQV(id, s.color));
  });

  /* ---------- Meet the harness: scroll-driven rotation ---------- */
  const meetSpin = mountSpin($('#meetSpin'), { deg: 0 });
  const meetCards = $$('#meetCards .mc');
  function setMeet(p) {
    const deg = p * 540;
    meetSpin.setDeg(deg);
    $('#meetDeg').textContent = Math.round(deg % 360) + '°';
    $('#meetBar').style.width = (p * 100) + '%';
    const i = Math.min(meetCards.length - 1, Math.floor(p * meetCards.length));
    meetCards.forEach((c, k) => c.classList.toggle('on', k === i));
  }
  setMeet(0);

  /* ---------- How no-pull works demo ---------- */
  (() => {
    const dog = $('#howDog'), lead = $('#howLead'), cap = $('#howCap'), steps = $$('.how__steps li');
    const hand = [60, 170];
    const phases = [
      { x: 190, r: 0, cap: 'Lead clipped to the front D-ring' },
      { x: 300, r: 0, cap: 'They pull forward…' },
      { x: 250, r: -14, cap: '…the front clip turns them back towards you' }
    ];
    let cur = { x: 190, r: 0 }, phase = 0, t0 = performance.now(), visible = false;
    new IntersectionObserver(es => es.forEach(e => visible = e.isIntersecting)).observe($('.how__demo'));
    function render() {
      dog.setAttribute('transform', `translate(${cur.x} 196) rotate(${cur.r} 56 14)`);
      const rad = cur.r * Math.PI / 180;
      const rx = cur.x + 56 * Math.cos(rad) - 14 * Math.sin(rad), ry = 196 + 56 * Math.sin(rad) + 14 * Math.cos(rad);
      const sag = Math.max(0, 70 - (rx - hand[0]) * .25);
      lead.setAttribute('d', `M${hand[0]} ${hand[1]} Q ${(hand[0] + rx) / 2} ${Math.max(hand[1], ry) + sag} ${rx.toFixed(1)} ${ry.toFixed(1)}`);
    }
    function tick(now) {
      if (visible) {
        const target = phases[phase];
        cur.x += (target.x - cur.x) * .06; cur.r += (target.r - cur.r) * .06;
        render();
        if (now - t0 > 2200) { phase = (phase + 1) % phases.length; t0 = now; cap.textContent = phases[phase].cap; steps.forEach((s, i) => s.classList.toggle('on', i === phase)); }
      } else t0 = now;
      requestAnimationFrame(tick);
    }
    $('#howSvg circle[r="9"]').setAttribute('cx', hand[0]); $('#howSvg circle[r="9"]').setAttribute('cy', hand[1]);
    render(); steps[0].classList.add('on'); cap.textContent = phases[0].cap;
    if (!reduced) requestAnimationFrame(tick);
  })();

  /* ---------- Product grid ---------- */
  const cardState = {};
  const DEFAULT_COL = { harness: 'Purple', 'harness-small': 'Pink', collar: 'Gold', lead: 'Blue', seatbelt: 'Red', patches: 'Purple' };
  function cardHTML(p) {
    const s = cardState[p.id] = cardState[p.id] || { color: DEFAULT_COL[p.id], size: p.sizes.length === 1 ? p.sizes[0] : null };
    const c = col(s.color);
    const badge = p.badge ? `<span class="pc__badge">${p.badge}</span>` : p.was ? `<span class="pc__badge pc__badge--save">Save ${money(p.was - p.price)}</span>` : '';
    return `<article class="pc reveal" data-id="${p.id}" data-cat="${p.cat}">
      <div class="pc__media" style="--bg:${p.colors ? c.bg : '#e9e2f4'}" data-qv="${p.id}" tabindex="0" role="button" aria-label="Quick view ${esc(p.name)}">${badge}${art(p.type, s.color)}<span class="pc__qv">${p.type === 'patches' ? 'Quick view' : '360° quick view'}</span></div>
      <div class="pc__body">
        <div class="pc__top"><div><h3 class="pc__name">${p.name}</h3><p class="pc__sub">${p.sub}</p></div>
        <div class="pc__price">${money(p.price)}${p.was ? `<s>${money(p.was)}</s>` : '<small>NZD</small>'}</div></div>
        <div class="pc__opts">
          ${p.colors ? `<div class="swatches" role="radiogroup" aria-label="Colour">${COLORS.map(x => `<button type="button" class="sw" role="radio" style="--c:${x.h}" aria-checked="${x.n === s.color}" aria-label="${x.n}" data-c="${x.n}"></button>`).join('')}</div>` : ''}
          ${p.sizes.length > 1 ? `<div class="sizes" role="radiogroup" aria-label="Size">${p.sizes.map(z => `<button type="button" class="sz" role="radio" aria-checked="${z === s.size}" data-s="${z}">${z}</button>`).join('')}</div>` : ''}
        </div>
        <p class="pc__hint" aria-live="polite"></p>
        <button class="pc__add" type="button">${p.textReq ? 'Choose names' : 'Quick add'} <span>→</span></button>
      </div></article>`;
  }
  function renderGrid(filter = 'all') {
    const g = $('#pgrid');
    g.innerHTML = PRODUCTS.filter(p => filter === 'all' || p.cat === filter).map(cardHTML).join('');
    if (window.gsap && !reduced) gsap.fromTo($$('.pc', g), { opacity: 0, y: 30 }, { opacity: 1, y: 0, stagger: .06, duration: .7, ease: 'power3.out' });
    else $$('.pc', g).forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; });
  }
  renderGrid();
  $('#pgrid').addEventListener('click', e => {
    const card = e.target.closest('.pc'); if (!card) return;
    const p = P(card.dataset.id), s = cardState[p.id];
    const sw = e.target.closest('.sw');
    if (sw) {
      s.color = sw.dataset.c;
      $$('.sw', card).forEach(x => x.setAttribute('aria-checked', x === sw));
      const media = $('.pc__media', card);
      media.style.setProperty('--bg', col(s.color).bg);
      $('svg', media).outerHTML = art(p.type, s.color);
      return;
    }
    const sz = e.target.closest('.sz');
    if (sz) { s.size = sz.dataset.s; $$('.sz', card).forEach(x => x.setAttribute('aria-checked', x === sz)); $('.pc__hint', card).textContent = ''; return; }
    if (e.target.closest('[data-qv]')) { openQV(p.id, s.color); return; }
    const add = e.target.closest('.pc__add');
    if (add) {
      if (p.textReq) { openQV(p.id, s.color); return; }
      if (p.sizes.length > 1 && !s.size) { $('.pc__hint', card).textContent = 'Choose a size first'; $('.sizes', card).animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'translateX(0)' }], { duration: 300 }); return; }
      addToCart({ id: p.id, color: s.color, size: s.size || '' });
      add.classList.add('added'); add.innerHTML = 'Added ✓';
      setTimeout(() => { add.classList.remove('added'); add.innerHTML = 'Quick add <span>→</span>'; }, 1600);
    }
  });
  $('#pgrid').addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-qv]')) { e.preventDefault(); const p = P(e.target.dataset.qv); openQV(p.id, cardState[p.id].color); } });

  function setFilter(f) {
    $$('#prodTabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.f === f));
    renderGrid(f);
  }
  $('#prodTabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setFilter(b.dataset.f); });
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-filter]'); if (!a) return;
    setFilter(a.dataset.filter); closeMenu();
  });

  /* ---------- Bundles ---------- */
  const bstate = { color: 'Blue', walker: { size: null }, monty: { size: null, collar: null } };
  function renderBundles() {
    const c = bstate.color;
    $('#bundlesGrid').innerHTML = BUNDLES.map(b => `
      <article class="bd bd--${b.id}" data-b="${b.id}">
        ${b.tag ? `<span class="bd__tag">${b.tag}</span>` : ''}
        <h3><em>${b.kicker}</em>${b.name}</h3>
        <div class="bd__art">${b.items.map(i => art(P(i).type, c, 'MILO')).join('')}</div>
        <div>
          <ul class="bd__inc">${b.has.map(x => `<li>${x}</li>`).join('')}${b.not.map(x => `<li class="no">${x}</li>`).join('')}</ul>
        </div>
        <div>
          <p class="qv__label">Harness size</p>
          <div class="sizes" data-k="size">${['M', 'L', 'XL'].map(s => `<button type="button" class="sz" role="radio" aria-checked="${bstate[b.id].size === s}" data-s="${s}">${s}</button>`).join('')}</div>
          ${b.items.includes('collar') ? `<p class="qv__label" style="margin-top:14px">Collar size</p><div class="sizes" data-k="collar">${P('collar').sizes.map(s => `<button type="button" class="sz" role="radio" aria-checked="${bstate[b.id].collar === s}" data-s="${s}">${s}</button>`).join('')}</div>` : ''}
          <div class="bd__foot" style="margin-top:20px">
            <div class="bd__price"><small>From</small>${money(b.price)}</div>
            <button class="btn btn--forest btn--lg" data-addb="${b.id}">Add ${b.name} <span class="arr">→</span></button>
          </div>
          <p class="pc__hint" aria-live="polite" style="margin-top:8px"></p>
        </div>
      </article>`).join('');
  }
  swatches($('#bundleSwatches'), 'Blue', c => { bstate.color = c; renderBundles(); });
  renderBundles();
  $('#bundlesGrid').addEventListener('click', e => {
    const card = e.target.closest('.bd'); if (!card) return;
    const id = card.dataset.b;
    const sz = e.target.closest('.sz');
    if (sz) { const k = sz.parentElement.dataset.k; bstate[id][k] = sz.dataset.s; $$('.sz', sz.parentElement).forEach(x => x.setAttribute('aria-checked', x === sz)); $('.pc__hint', card).textContent = ''; return; }
    if (e.target.closest('[data-addb]')) {
      const st = bstate[id];
      if (!st.size || (id === 'monty' && !st.collar)) { $('.pc__hint', card).textContent = id === 'monty' ? 'Choose a harness size and a collar size' : 'Choose a harness size'; return; }
      addToCart({ id, bundle: true, color: bstate.color, size: id === 'monty' ? `Harness ${st.size} · Collar ${st.collar}` : `Harness ${st.size}`, p1: '' });
    }
  });

  /* ---------- Quick view (with 360° viewer) ---------- */
  const qv = $('#qv'), overlay = $('#overlay');
  let qvState = {}, qvSpin = null;
  function openQV(id, color) {
    const p = P(id);
    qvState = { id, color: color || 'Purple', size: p.sizes.length === 1 ? p.sizes[0] : null };
    const c = col(qvState.color);
    const isHarness = p.type === 'harness';
    $('#qvIn').innerHTML = `
      <div class="qv__media" id="qvMedia" style="--bg:${p.colors ? c.bg : '#e9e2f4'}">
        ${p.type === 'patches' ? art('patches', null) : `<div class="spin" id="qvSpin" data-type="${p.type}" data-color="${qvState.color}" data-auto="1" tabindex="0" role="img" aria-label="${esc(p.name)}, drag to rotate"></div><span class="spin-hint spin-hint--dark"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/></svg>Drag · 360°</span>`}
      </div>
      <div><h3>${p.name}</h3><p class="pc__sub" style="margin:6px 0 10px">${p.sub}</p>
      <p class="qv__price">${money(p.price)} <small style="font-weight:600;color:var(--muted);font-size:12px">NZD</small>${p.was ? `<s>${money(p.was)}</s><span class="save">Save ${money(p.was - p.price)}</span>` : ''}</p></div>
      ${p.colors ? `<div><p class="qv__label">Colour — <span id="qvCol">${qvState.color}</span></p><div class="swatches" id="qvSw"></div></div>` : ''}
      ${p.sizes.length > 1 ? `<div><p class="qv__label">Size <button type="button" class="linkbtn" data-open="sizeModal">Size guide</button></p><div class="sizes" id="qvSz"></div><p class="pc__sub" id="qvSzNote" style="margin-top:8px"></p></div>` : ''}
      ${p.textReq ? `<div class="qv__names"><label>Patch 1 *<input id="qvP1" maxlength="12" placeholder="Name"></label><label>Patch 2<input id="qvP2" maxlength="14" placeholder="Phone or message"></label></div>` : ''}
      ${isHarness ? `<details class="qv__opt"><summary>Add names to the 2 included patches <small>(optional)</small></summary><div class="qv__names"><label>Patch 1<input id="qvP1" maxlength="12" placeholder="Name"></label><label>Patch 2<input id="qvP2" maxlength="14" placeholder="e.g. Friendly"></label></div></details>` : ''}
      <ul class="qv__feat">${p.feats.map(f => `<li>${f}</li>`).join('')}</ul>
      <div class="qv__trust"><span>↺ Size exchanges</span><span>30-day returns on unused items</span><span>◎ Free Lost &amp; Found registration</span><span>Hand wash cold, dry flat</span></div>
      <p class="pform__err" id="qvErr" role="alert"></p>
      <button class="btn btn--forest btn--lg btn--block" id="qvAdd">Add to cart · ${money(p.price)}</button>`;
    qvSpin = p.type === 'patches' ? null : mountSpin($('#qvSpin'), { deg: 20 });
    if (p.colors) swatches($('#qvSw'), qvState.color, c2 => {
      qvState.color = c2; $('#qvCol').textContent = c2;
      $('#qvMedia').style.setProperty('--bg', col(c2).bg); qvSpin && qvSpin.setColor(c2);
    });
    if (p.sizes.length > 1) sizePills($('#qvSz'), p.sizes, null, s => { qvState.size = s; $('#qvErr').textContent = ''; if (p.sizeNote) $('#qvSzNote').textContent = p.sizeNote[s]; });
    if (p.textReq) {
      const sync = () => { $('#qvMedia').innerHTML = art('patches', null, $('#qvP1').value || 'NAME', $('#qvP2').value); };
      $('#qvP1').addEventListener('input', sync); $('#qvP2').addEventListener('input', sync);
    }
    $('#qvAdd').addEventListener('click', () => {
      if (p.sizes.length > 1 && !qvState.size) { $('#qvErr').textContent = 'Choose a size'; return; }
      if (p.textReq && !$('#qvP1').value.trim()) { $('#qvErr').textContent = 'Add what Patch 1 should say'; return; }
      const v = sel => ($(sel) ? $(sel).value.trim().toUpperCase() : '');
      addToCart({ id, color: p.colors ? qvState.color : '', size: qvState.size || '', p1: v('#qvP1'), p2: v('#qvP2') }, true);
    });
    openPanel(qv);
  }

  /* ---------- Panels ---------- */
  let lastFocus;
  function openPanel(el) {
    lastFocus = document.activeElement;
    $$('.cart.open,.qv.open').forEach(x => x !== el && closePanel(x, true));
    el.classList.add('open'); el.setAttribute('aria-hidden', 'false'); overlay.classList.add('show');
    document.body.style.overflow = 'hidden'; window.lenis && window.lenis.stop();
    setTimeout(() => { const f = el.querySelector('button, input'); f && f.focus({ preventScroll: true }); }, 350);
  }
  function closePanel(el, keepOverlay) {
    el.classList.remove('open'); el.setAttribute('aria-hidden', 'true');
    if (!keepOverlay) { overlay.classList.remove('show'); document.body.style.overflow = ''; window.lenis && window.lenis.start(); lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true }); }
  }
  function openModal(id) { const m = $('#' + id); m.classList.add('open'); m.setAttribute('aria-hidden', 'false'); setTimeout(() => $('.x', m).focus(), 50); }
  function closeAll() {
    $$('.modal.open').forEach(m => { m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); });
    if ($('.modal.open')) return;
    $$('.cart.open,.qv.open').forEach(x => closePanel(x));
    closeSearch();
  }
  overlay.addEventListener('click', () => $$('.cart.open,.qv.open').forEach(x => closePanel(x)));
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]'); if (o) { openModal(o.dataset.open); return; }
    const c = e.target.closest('[data-close]'); if (!c) return;
    const m = c.closest('.modal'); if (m) { m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); return; }
    const s = c.closest('.search'); if (s) { closeSearch(); return; }
    closePanel(c.closest('.cart,.qv'));
  });
  $$('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m) { m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); } }));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { const m = $('.modal.open'); if (m) { m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); } else closeAll(); }
  });

  /* ---------- Cart ---------- */
  const keyOf = i => [i.id, i.color, i.size, i.p1, i.p2].join('|');
  function itemInfo(i) {
    if (i.bundle) { const b = BUNDLES.find(x => x.id === i.id); return { name: b.name, price: b.price, type: 'harness' }; }
    const p = P(i.id); return { name: p.name, price: p.price, type: p.type };
  }
  function addToCart(item, fromQV) {
    item = { p1: '', p2: '', ...item };
    const k = keyOf(item);
    const ex = state.cart.find(x => x.key === k);
    if (ex) ex.qty++; else state.cart.push({ ...item, key: k, qty: 1 });
    save(); renderCart();
    const cc = $('#cartCount'); cc.classList.remove('bump'); void cc.offsetWidth; cc.classList.add('bump');
    if (fromQV) closePanel(qv, true);
    openPanel($('#cart'));
  }
  function subtotal() { return state.cart.reduce((s, i) => s + itemInfo(i).price * i.qty, 0); }
  function renderCart() {
    const n = state.cart.reduce((s, i) => s + i.qty, 0);
    $('#cartCount').textContent = n; $('#cartN').textContent = `(${n})`;
    const sub = subtotal();
    $('#cartSub').textContent = money(sub) + ' NZD';
    // shipping bar
    const nz = state.market.m === 'NZ';
    const pct = Math.min(100, sub / FREE_SHIP * 100);
    $('#shipBar').style.width = (nz ? pct : 100) + '%';
    $('#shipDog').style.left = (nz ? pct : 100) + '%';
    $('#shipMsg').innerHTML = !nz ? `Shipping to ${$('#marketList [data-m="' + state.market.m + '"]').textContent.split(' ·')[0]} is calculated at checkout`
      : sub >= FREE_SHIP ? '🎉 You\'ve unlocked <b>free NZ shipping</b>' : `You're <b>${money(FREE_SHIP - sub)}</b> away from free NZ shipping`;
    // lines
    const body = $('#cartBody');
    if (!state.cart.length) {
      body.innerHTML = `<div class="cart__empty"><div class="patch" style="--c:#7b5ea7"><span>EMPTY</span></div><p>Your cart's ready for its first walk.</p><a class="btn btn--forest" href="#harness-row" data-close>Shop the harness</a></div>`;
    } else {
      body.innerHTML = state.cart.map(i => {
        const info = itemInfo(i);
        const meta = [i.color && `Colour: <b>${i.color}</b>`, i.size && `Size: <b>${esc(i.size)}</b>`, i.p1 && !i.bundle && `Patch 1: <b>${esc(i.p1)}</b>`, i.p2 && `Patch 2: <b>${esc(i.p2)}</b>`, (i.bundle || /^harness/.test(i.id)) && !i.p1 && `Includes 2 name patches`].filter(Boolean).join('<br>');
        const ah = i.id === 'patches' ? art('patches', null, i.p1, i.p2) : art(info.type, i.color || 'Purple', i.p1 || 'NAME');
        return `<div class="ci" data-k="${esc(i.key)}"><div class="ci__img" style="--bg:${i.color ? col(i.color).bg : '#e9e2f4'}">${ah}</div>
          <div><h4>${info.name}</h4><div class="ci__meta">${meta}</div>
          <div class="qty"><button aria-label="Decrease quantity" data-q="-1">−</button><span>${i.qty}</span><button aria-label="Increase quantity" data-q="1">+</button></div></div>
          <div class="ci__r"><b>${money(info.price * i.qty)}</b><button class="ci__rm" data-rm>Remove</button></div></div>`;
      }).join('');
    }
    renderUpsells();
    $('#cartMarket').textContent = state.market.c === 'NZD' ? 'NZD' : `NZD shown · ${state.market.c} at checkout`;
  }
  $('#cartBody').addEventListener('click', e => {
    const row = e.target.closest('.ci'); if (!row) return;
    const it = state.cart.find(x => x.key === row.dataset.k); if (!it) return;
    const q = e.target.closest('[data-q]');
    if (q) { it.qty += +q.dataset.q; if (it.qty < 1) state.cart = state.cart.filter(x => x !== it); }
    if (e.target.closest('[data-rm]')) state.cart = state.cart.filter(x => x !== it);
    save(); renderCart();
  });

  function renderUpsells() {
    const ups = $('#cartUps');
    if (!state.cart.length) {
      ups.innerHTML = `<div class="ups__h"><b>Start with a favourite</b></div><div class="ups__rail">${['harness', 'collar', 'lead'].map(id => upCard(P(id), id === 'harness' ? 'Purple' : 'Gold')).join('')}</div>`;
      return;
    }
    const ids = state.cart.map(i => i.id);
    const base = (state.cart.find(i => i.color) || {}).color || 'Purple';
    const hasHarness = ids.some(i => i === 'harness' || i === 'harness-small' || i === 'walker' || i === 'monty');
    let nudge = '';
    const h = state.cart.find(i => i.id === 'harness'), l = state.cart.find(i => i.id === 'lead');
    if (h && l && h.color === l.color && h.qty === 1 && l.qty === 1) {
      nudge = `<div class="bundle-nudge"><div><b>Make it The Walker</b>Harness + lead as a colour-matched set, from ${money(BUNDLES[0].price)}</div><button data-swap>Swap to bundle</button></div>`;
    }
    const owned = new Set(ids.flatMap(i => i === 'monty' ? ['harness', 'lead', 'collar', 'seatbelt'] : i === 'walker' ? ['harness', 'lead'] : [i]));
    const recs = ['lead', 'collar', 'seatbelt', 'patches', 'harness'].filter(id => !owned.has(id) && !(id === 'harness' && hasHarness));
    if (!recs.length && !nudge) { ups.innerHTML = ''; return; }
    ups.innerHTML = `${nudge}${recs.length ? `<div class="ups__h"><b>Complete the ${base} set</b><span>Matches across the range</span></div><div class="ups__rail">${recs.map(id => upCard(P(id), base)).join('')}</div>` : ''}`;
  }
  function upCard(p, color) {
    const c = col(color);
    const ah = p.type === 'patches' ? art('patches', null, 'MILO', '') : art(p.type, color, 'MILO');
    const direct = !p.textReq && p.sizes.length <= 1;
    return `<div class="up"><div class="up__img" style="--bg:${p.colors ? c.bg : '#e9e2f4'}">${ah}</div><b>${p.name}</b><small>${money(p.price)}${p.was ? ` · <s>${money(p.was)}</s>` : ''}</small>
      <button data-up="${p.id}" data-c="${color}" data-direct="${direct}">${direct ? '+ Add' : 'Choose options'}</button></div>`;
  }
  $('#cartUps').addEventListener('click', e => {
    if (e.target.closest('[data-swap]')) {
      const h = state.cart.find(i => i.id === 'harness'), l = state.cart.find(i => i.id === 'lead');
      state.cart = state.cart.filter(i => i !== h && i !== l);
      const item = { id: 'walker', bundle: true, color: h.color, size: `Harness ${h.size}`, p1: h.p1, p2: h.p2, qty: 1 };
      item.key = keyOf(item); state.cart.push(item); save(); renderCart(); toast('Swapped to The Walker bundle');
      return;
    }
    const b = e.target.closest('[data-up]'); if (!b) return;
    if (b.dataset.direct === 'true') {
      const p = P(b.dataset.up);
      const item = { id: p.id, color: b.dataset.c, size: p.sizes[0] || '', p1: '', p2: '' };
      const k = keyOf(item); const ex = state.cart.find(x => x.key === k);
      if (ex) ex.qty++; else state.cart.push({ ...item, key: k, qty: 1 });
      save(); renderCart(); toast(`${p.name} added`);
    } else { openQV(b.dataset.up, b.dataset.c); }
  });

  $('#cartBtn').addEventListener('click', () => openPanel($('#cart')));
  $('#codeBtn').addEventListener('click', () => {
    const v = $('#codeIn').value.trim();
    $('#codeMsg').textContent = v ? `“${v.toUpperCase()}” will be checked at Shopify checkout.` : 'Enter a code first.';
  });
  $('#checkoutBtn').addEventListener('click', () => {
    if (!state.cart.length) { toast('Your cart is empty'); return; }
    $('#coList').innerHTML = state.cart.map(i => `<li>${i.qty} × ${itemInfo(i).name}${i.color ? ' · ' + i.color : ''}${i.size ? ' · ' + esc(i.size) : ''}${i.p1 ? ' · “' + esc(i.p1) + '”' : ''}</li>`).join('');
    openModal('checkoutModal');
  });
  renderCart();

  /* ---------- Market ---------- */
  const mBtn = $('#marketBtn'), mList = $('#marketList');
  mBtn.addEventListener('click', e => { e.stopPropagation(); const o = mList.hidden; mList.hidden = !o; mBtn.setAttribute('aria-expanded', o); });
  mList.addEventListener('click', e => {
    const li = e.target.closest('[data-m]'); if (!li) return;
    state.market = { m: li.dataset.m, c: li.dataset.c };
    $('#marketFlag').textContent = li.dataset.m === 'GB' ? 'UK' : li.dataset.m; $('#marketCur').textContent = li.dataset.c;
    $$('[data-m]', mList).forEach(x => x.setAttribute('aria-selected', x === li));
    mList.hidden = true; renderCart(); toast(`Shopping from ${li.textContent.split(' ·')[0]}`);
  });
  document.addEventListener('click', e => { if (!e.target.closest('.market__list')) { mList.hidden = true; mBtn.setAttribute('aria-expanded', false); } });

  /* ---------- Search ---------- */
  const search = $('#search'), sIn = $('#searchInput');
  function openSearch() { search.classList.add('open'); search.setAttribute('aria-hidden', 'false'); doSearch(''); setTimeout(() => sIn.focus(), 80); document.body.style.overflow = 'hidden'; }
  function closeSearch() { if (!search.classList.contains('open')) return; search.classList.remove('open'); search.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  function doSearch(q) {
    q = q.toLowerCase().trim();
    const list = [...PRODUCTS.map(p => ({ ...p, kind: 'p' })), ...BUNDLES.map(b => ({ ...b, kind: 'b', kw: 'bundle set ' + b.kicker.toLowerCase(), sub: b.kicker, type: 'harness' }))]
      .filter(p => !q || (p.name + ' ' + p.kw).toLowerCase().includes(q));
    $('#searchRes').innerHTML = list.length ? list.map(p => `<button class="sr-item" data-sr="${p.id}" data-k="${p.kind}"><div style="--bg:${col('Purple').bg}">${p.type === 'patches' ? art('patches', null, 'NAME', '') : art(p.type, 'Purple', 'NAME')}</div><div><b>${p.name}</b><small>${p.kind === 'b' ? 'From ' : ''}${money(p.price)} NZD</small></div></button>`).join('')
      : `<p>No results for “${esc(q)}”. Try harness, collar or bundle.</p>`;
  }
  $('#searchBtn').addEventListener('click', openSearch);
  sIn.addEventListener('input', () => doSearch(sIn.value));
  $$('.search__pop button').forEach(b => b.addEventListener('click', () => { sIn.value = b.textContent; doSearch(b.textContent); }));
  $('#searchRes').addEventListener('click', e => {
    const b = e.target.closest('[data-sr]'); if (!b) return;
    closeSearch();
    if (b.dataset.k === 'b') { document.getElementById('bundles').scrollIntoView({ behavior: 'smooth' }); } else openQV(b.dataset.sr, 'Purple');
  });

  /* ---------- Mobile menu ---------- */
  const burger = $('#burger'), mnav = $('#mnav');
  function closeMenu() { mnav.classList.remove('open'); burger.setAttribute('aria-expanded', false); mnav.setAttribute('aria-hidden', 'true'); }
  burger.addEventListener('click', () => { const o = !mnav.classList.contains('open'); mnav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); mnav.setAttribute('aria-hidden', !o); });
  $$('a', mnav).forEach(a => a.addEventListener('click', closeMenu));
  $('#accountBtn').addEventListener('click', e => { e.preventDefault(); toast('Customer accounts use Shopify sign-in at launch'); });
  $$('a[href="#account"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); toast('Customer accounts use Shopify sign-in at launch'); }));

  /* ---------- Lost & Found tabs ---------- */
  $$('.phone__tabs button').forEach(b => b.addEventListener('click', () => {
    $$('.phone__tabs button').forEach(x => x.setAttribute('aria-selected', x === b));
    $$('.phone__panel').forEach(p => p.hidden = p.dataset.p !== b.dataset.t);
  }));
  // decorative QR pattern
  (() => {
    const n = 21, cv = document.createElement('canvas'); cv.width = cv.height = n; const x = cv.getContext('2d');
    x.fillStyle = '#fff'; x.fillRect(0, 0, n, n); x.fillStyle = '#1f3b2d';
    let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (rnd() > .52) x.fillRect(i, j, 1, 1);
    const finder = (a, b) => { x.fillStyle = '#1f3b2d'; x.fillRect(a, b, 7, 7); x.fillStyle = '#fff'; x.fillRect(a + 1, b + 1, 5, 5); x.fillStyle = '#1f3b2d'; x.fillRect(a + 2, b + 2, 3, 3); };
    finder(0, 0); finder(14, 0); finder(0, 14);
    $('.qr').style.setProperty('--qr', `url(${cv.toDataURL()})`);
  })();

  /* ---------- Newsletter ---------- */
  $('#newsForm').addEventListener('submit', e => { e.preventDefault(); const v = $('#newsEmail').value; $('#newsMsg').textContent = /.+@.+\..+/.test(v) ? 'Thanks — in the live store this adds you to Shopify Email.' : 'Please enter a valid email.'; });

  /* ---------- Header + sticky bar ---------- */
  const hdr = $('#hdr'), sticky = $('#sticky');
  let lastY = 0;
  function onScroll() {
    const y = window.scrollY;
    hdr.classList.toggle('is-scrolled', y > 10);
    hdr.classList.toggle('is-hidden', y > 500 && y > lastY && !$('.mnav.open'));
    lastY = y;
    const ft = $('.ftr').getBoundingClientRect(), rows = $('#products').getBoundingClientRect();
    const inRows = rows.top < innerHeight * .6 && rows.bottom > innerHeight * .4;
    sticky.classList.toggle('show', y > innerHeight * .9 && !inRows && ft.top > innerHeight);
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Motion ---------- */
  function initMotion() {
    if (reduced || !window.gsap) { $$('.reveal').forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; }); return; }
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis) {
      const lenis = window.lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
      document.addEventListener('click', e => {
        const a = e.target.closest('a[href^="#"]'); if (!a || a.getAttribute('href').length < 2 || a.getAttribute('href') === '#account') return;
        const t = document.querySelector(a.getAttribute('href')); if (!t) return;
        e.preventDefault(); lenis.scrollTo(t, { offset: -70 });
      });
    }
    gsap.from('.hero2__title .line>span', { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: .12, delay: .1 });
    gsap.from('.hero2__stage', { scale: .8, opacity: 0, duration: 1.3, delay: .35, ease: 'power3.out' });
    gsap.from('.hero2__foot > *, .hero2 .eyebrow', { opacity: 0, y: 24, duration: .9, stagger: .1, delay: .6, ease: 'power3.out' });
    gsap.from('.hero2__photo', { opacity: 0, scale: .6, rotate: 0, duration: 1, stagger: .15, delay: .8, ease: 'back.out(1.5)' });
    gsap.to('.hero2__title', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.hero2', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero2__photo--a', { yPercent: -40, ease: 'none', scrollTrigger: { trigger: '.hero2', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero2__photo--b', { yPercent: -70, ease: 'none', scrollTrigger: { trigger: '.hero2', start: 'top top', end: 'bottom top', scrub: true } });
    // pinned 360° harness: scroll turns it and walks through the features
    ScrollTrigger.create({ trigger: '.meet', start: 'top top', end: '+=' + Math.round(innerHeight * 2.4), pin: '.meet__pin', scrub: true, onUpdate: st => setMeet(st.progress) });
    $$('.row').forEach(r => gsap.from($('.row__stage', r), { y: 60, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: r, start: 'top 75%' } }));
    ScrollTrigger.batch('.reveal:not(.pc)', { start: 'top 88%', once: true, onEnter: b => gsap.to(b, { opacity: 1, y: 0, stagger: .08, duration: .9, ease: 'power3.out' }) });
    gsap.from('.phone', { y: 80, rotate: 4, opacity: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.lf', start: 'top 70%' } });
    gsap.from('.cta__title', { yPercent: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.cta', start: 'top 75%' } });
    gsap.from('.cta__dog', { y: 140, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.cta', start: 'top 60%' } });
    gsap.from('.ftr__word', { yPercent: 50, opacity: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.ftr__word', start: 'top 95%' } });
    // magnetic buttons
    if (matchMedia('(hover:hover)').matches) $$('.magnetic').forEach(b => {
      b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .4 }); });
      b.addEventListener('mouseleave', () => gsap.to(b, { x: 0, y: 0, duration: .6, ease: 'elastic.out(1,.4)' }));
    });
  }
  if (document.readyState === 'complete') initMotion(); else addEventListener('load', initMotion);
})();
