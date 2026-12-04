/* RAW Forest Foods — Concept B */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const $m = n => '$' + n.toFixed(2);
  const SUB = .2, FREE = 75;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TINT = { 'Forest Manna': 'var(--t-manna)', 'Forest Prana': 'var(--t-prana)', 'Forest Aurum': 'var(--t-aurum)' };

  /* real catalogue from rawforestfoods.com */
  const P = {
    'manna-powder':    { l:'Forest Manna', n:'RAW Pine Pollen™ Powder', i:'p-manna-powder', f:['powder'], r:4.80, c:54, tag:'#1 Best seller', b:'Whole, cracked-cell pollen for daily nourishment.*', s:[['70 g',29.95],['280 g',79.95]], k:'raw pine pollen powder manna' },
    'manna-tincture':  { l:'Forest Manna', n:'Pine Pollen Tincture', i:'p-manna-tincture', f:['tincture'], r:4.55, c:82, tag:'Most reviewed', b:'Dual-stage extraction, precise dosing.*', s:[['2 fl oz',32.95],['4 fl oz',54.95]], k:'pine pollen tincture manna royal' },
    'extract-powder':  { l:'Forest Prana', n:'Pine Pollen Extract Powder', i:'p-extract-powder', f:['powder','formula'], r:4.82, c:34, tag:'Top rated', b:'Ultra-pure 50:1 extract with piperine.*', s:[['70 g',36.95]], k:'pine pollen extract powder prana' },
    'elixir-tincture': { l:'Forest Prana', n:'Pine Pollen & Nettle Root Elixir Tincture', i:'p-elixir-tincture', f:['tincture','formula'], r:4.96, c:27, tag:'4.96 rated', b:'Pine pollen + stinging nettle root formula.*', s:[['2 fl oz',32.95],['4 fl oz',54.95]], k:'nettle root elixir tincture prana' },
    'aurum-tincture':  { l:'Forest Aurum', n:'Pine Pollen Nectar Tincture', i:'p-aurum-tincture', f:['tincture'], r:4.89, c:9, tag:'Premium', b:'Our most concentrated pollen nectar.*', s:[['2 fl oz',44.95],['4 fl oz',75.95]], k:'aurum nectar tincture' },
    'manna-capsules':  { l:'Forest Manna', n:'RAW Pine Pollen™ Capsules', i:'p-manna-capsules', f:['capsule'], r:4.77, c:13, b:'The same RAW pollen, on the go.', s:[['120 ct',29.95]], k:'raw pine pollen capsules manna' },
    'extract-capsules':{ l:'Forest Prana', n:'Pine Pollen Extract Capsules', i:'p-extract-capsules', f:['capsule','formula'], r:5.00, c:8, b:'The golden mean, in a capsule.*', s:[['120 ct',36.95]], k:'pine pollen extract capsules prana' },
    'elixir-powder':   { l:'Forest Prana', n:'Pine Pollen & Nettle Root Elixir Powder', i:'p-elixir-powder', f:['powder','formula'], r:4.75, c:8, b:'Elemental elixir with Chún Fěn extracts.*', s:[['70 g',36.95]], k:'nettle root elixir powder prana' },
    'elixir-capsules': { l:'Forest Prana', n:'Pine Pollen & Nettle Root Elixir Capsules', i:'p-elixir-capsules', f:['capsule','formula'], r:5.00, c:3, b:'The elixir, measured for you.*', s:[['120 ct',36.95]], k:'nettle root elixir capsules prana' },
  };
  const SHELF = ['manna-powder','manna-tincture','extract-powder','elixir-tincture','aurum-tincture','manna-capsules','extract-capsules','elixir-powder'];
  const full = id => `${P[id].l} ${P[id].n}`;
  const img = id => `../img/${P[id].i}.webp`;
  const tint = id => TINT[P[id].l];

  /* ---------- shelf ---------- */
  const grid = $('#grid');
  grid.innerHTML = SHELF.map(id => {
    const p = P[id];
    return `<article class="prod" data-id="${id}" data-f="${p.f.join(' ')}">
      <div class="prod__art" style="--tint:${tint(id)}">
        ${p.tag ? `<span class="prod__tag mono ${id === 'manna-powder' ? 'prod__tag--y' : ''}">${p.tag}</span>` : ''}
        <span class="prod__rate">★ ${p.r.toFixed(2)} <span style="opacity:.6">(${p.c})</span></span>
        <img src="${img(id)}" alt="${full(id)}" loading="lazy" width="800" height="800">
      </div>
      <div class="prod__body">
        <p class="mono prod__line">${p.l}</p>
        <h3 class="prod__name">${p.n}</h3>
        <p class="prod__ben">${p.b}</p>
        <div class="prod__ctl">
          ${p.s.length > 1 ? `<div class="prod__sizes" role="group" aria-label="Size">${p.s.map((s, i) => `<button type="button" data-s="${i}" aria-pressed="${!i}">${s[0]}</button>`).join('')}</div>` : `<div class="prod__sizes"><button type="button" aria-pressed="true" tabindex="-1">${p.s[0][0]}</button></div>`}
          <label class="sw"><input type="checkbox" data-sub><span class="sw__t"></span><span>Subscribe <b><span class="sw__d">&amp; save </span><span class="sw__m">−</span>20%</b></span></label>
          <div class="prod__buy"><p class="prod__price"></p><button class="btn btn--ink prod__add" data-buy><span>Add</span><i class="btn__arr">→</i></button></div>
        </div>
      </div></article>`;
  }).join('');
  const st = el => ({ s: +($('[data-s][aria-pressed=true]', el)?.dataset.s || 0), sub: $('[data-sub]', el).checked });
  const paint = el => { const p = P[el.dataset.id], o = st(el), b = p.s[o.s][1]; $('.prod__price', el).innerHTML = o.sub ? `<s>${$m(b)}</s>${$m(b * (1 - SUB))}` : $m(b); };
  $$('.prod').forEach(paint);
  grid.addEventListener('click', e => {
    const el = e.target.closest('.prod'); if (!el) return;
    const s = e.target.closest('[data-s]'); if (s) { $$('[data-s]', el).forEach(b => b.setAttribute('aria-pressed', b === s)); paint(el); }
    const b = e.target.closest('[data-buy]'); if (b) { const o = st(el); add(el.dataset.id, o.s, o.sub); done(b); }
  });
  grid.addEventListener('change', e => { const el = e.target.closest('.prod'); if (el) paint(el); });

  const pills = $('#pills');
  function filter(f) {
    $$('button', pills).forEach(b => b.setAttribute('aria-selected', b.dataset.f === f));
    $$('.prod').forEach(p => p.classList.toggle('is-off', f !== 'all' && !p.dataset.f.includes(f)));
    window.ScrollTrigger && ScrollTrigger.refresh();
  }
  pills.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) filter(b.dataset.f); });
  document.addEventListener('click', e => { const a = e.target.closest('a[data-f]'); if (a) filter(a.dataset.f); });

  /* ---------- cart ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('rff-b-cart') || '[]').filter(x => x.ritual || P[x.id]); } catch (_) {}
  const keep = () => { try { localStorage.setItem('rff-b-cart', JSON.stringify(cart)); } catch (_) {} };
  const list = x => x.ritual ? x.items.reduce((s, id) => s + P[id].s[0][1], 0) : P[x.id].s[x.s][1];
  const unit = x => x.ritual ? list(x) * (1 - (x.items.length >= 3 ? .15 : .10)) : list(x) * (x.sub ? 1 - SUB : 1);
  const subtotal = () => cart.reduce((a, x) => a + unit(x) * x.q, 0);

  function add(id, s = 0, sub = false) {
    const f = cart.find(x => !x.ritual && x.id === id && x.s === s && x.sub === sub);
    f ? f.q++ : cart.push({ id, s, sub, q: 1 });
    added(full(id));
  }
  function addRitual(items) { cart.push({ ritual: true, items: [...items], q: 1 }); added('Your ritual'); }
  function added(name) { keep(); draw(); open(); const c = $('#cartBtn'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); toast(`Added — ${name}`); }

  const PAIRS = [
    ['manna-tincture', 'Evening tincture to pair with powder'],
    ['manna-powder', 'The foundation of every ritual'],
    ['extract-capsules', 'Extract strength, no measuring'],
    ['elixir-tincture', '4.96★ · pollen + nettle root'],
    ['aurum-tincture', 'Most concentrated nectar'],
    ['manna-capsules', 'Travel-friendly RAW pollen'],
  ];
  function drawFbt() {
    const have = new Set(cart.flatMap(x => x.ritual ? x.items : [x.id]));
    const sub = subtotal(), gap = FREE - sub;
    let opts = PAIRS.filter(([id]) => !have.has(id));
    if (sub > 0 && gap > 0) opts.sort((a, b) => (P[b[0]].s[0][1] >= gap) - (P[a[0]].s[0][1] >= gap) || P[a[0]].s[0][1] - P[b[0]].s[0][1]);
    $('#fbtList').innerHTML = opts.slice(0, 3).map(([id, why]) => {
      const unlock = sub > 0 && gap > 0 && P[id].s[0][1] >= gap;
      return `<div class="fb"><img src="${img(id)}" alt="" style="background:${tint(id)}" width="58" height="58" loading="lazy">
        <div><b>${full(id)}</b>${unlock ? '<em>Unlocks free shipping</em>' : why}</div>
        <button data-add="${id}">+ ${$m(P[id].s[0][1])}</button></div>`;
    }).join('');
  }
  function draw() {
    const n = cart.reduce((a, x) => a + x.q, 0), sub = subtotal();
    const saved = cart.reduce((a, x) => a + (list(x) - unit(x)) * x.q, 0);
    $('#cartN').textContent = n; $('#cartCnt').textContent = n;
    $('#cart').classList.toggle('is-empty', !n);
    $('#lines').innerHTML = cart.map((x, k) => {
      if (x.ritual) return `<li class="ln2" data-k="${k}"><div class="ln2__art" style="--tint:var(--pollen-2)"><img src="${img(x.items[0])}" alt=""></div>
        <div><p class="ln2__n">Your ritual · ${x.items.length} items</p><p class="ln2__m">${x.items.map(id => P[id].n.replace(/ Pine Pollen/, '')).join(' + ')}</p><p class="ln2__m" style="color:var(--moss);font-weight:600">${x.items.length >= 3 ? '15' : '10'}% ritual saving</p></div>
        <div class="ln2__r"><p class="ln2__p"><s>${$m(list(x) * x.q)}</s>${$m(unit(x) * x.q)}</p><div class="qt"><button data-a="-" aria-label="Decrease">−</button><span>${x.q}</span><button data-a="+" aria-label="Increase">+</button></div><button class="ln2__rm" data-a="x">Remove</button></div></li>`;
      const p = P[x.id];
      return `<li class="ln2" data-k="${k}"><div class="ln2__art" style="--tint:${tint(x.id)}"><img src="${img(x.id)}" alt=""></div>
        <div><p class="ln2__n">${full(x.id)}</p><p class="ln2__m">${p.s[x.s][0]}</p>
        <label class="sw"><input type="checkbox" data-a="sub" ${x.sub ? 'checked' : ''}><span class="sw__t"></span><span>${x.sub ? 'Subscribed · <b>−20%</b>' : 'Subscribe &amp; <b>save 20%</b>'}</span></label></div>
        <div class="ln2__r"><p class="ln2__p">${x.sub ? `<s>${$m(list(x) * x.q)}</s>` : ''}${$m(unit(x) * x.q)}</p><div class="qt"><button data-a="-" aria-label="Decrease">−</button><span>${x.q}</span><button data-a="+" aria-label="Increase">+</button></div><button class="ln2__rm" data-a="x">Remove</button></div></li>`;
    }).join('');
    $('#cartSub').textContent = $m(sub);
    $('#cartSave').hidden = saved < .01;
    $('#cartSave').textContent = `You're saving ${$m(saved)} on this order`;
    const gap = FREE - sub;
    $('#goal').classList.toggle('is-done', gap <= 0);
    $('#goalMsg').innerHTML = gap <= 0 ? 'Free shipping unlocked — <b>enjoy the trail.</b>' : `Add <b>${$m(gap)}</b> for free US shipping`;
    $('#goalFill').style.width = Math.min(100, sub / FREE * 100) + '%';
    drawFbt();
  }
  $('#lines').addEventListener('click', e => {
    const b = e.target.closest('button[data-a]'); if (!b) return;
    const x = cart[+b.closest('.ln2').dataset.k];
    if (b.dataset.a === '+') x.q++; if (b.dataset.a === '-') x.q--; if (b.dataset.a === 'x') x.q = 0;
    cart = cart.filter(y => y.q > 0); keep(); draw();
  });
  $('#lines').addEventListener('change', e => {
    if (e.target.dataset.a !== 'sub') return;
    cart[+e.target.closest('.ln2').dataset.k].sub = e.target.checked; keep(); draw();
  });
  const cartEl = $('#cart'), veil = $('#veil'); let back;
  function open() { back = document.activeElement; cartEl.classList.add('is-on'); veil.classList.add('is-on'); cartEl.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; hideOffer(); setTimeout(() => $('#cartX').focus({ preventScroll: true }), 120); }
  function close() { cartEl.classList.remove('is-on'); veil.classList.remove('is-on'); cartEl.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; back?.focus?.({ preventScroll: true }); }
  $('#cartBtn').addEventListener('click', open); $('#cartX').addEventListener('click', close); veil.addEventListener('click', close);
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { close(); closeSrch(); menu(false); }
    if (e.key === 'Tab' && cartEl.classList.contains('is-on')) {
      const f = $$('button,a,input,textarea', cartEl).filter(x => x.offsetParent);
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
      else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
    }
  });
  document.addEventListener('click', e => { const a = e.target.closest('[data-add]'); if (a) { add(a.dataset.add); done(a); } });
  $('#noteCk').addEventListener('change', e => $('#noteTx').hidden = !e.target.checked);
  $('#checkout').addEventListener('click', () => toast('Demo — this would continue to WooCommerce checkout'));
  function done(b) { if (!b.classList.contains('btn')) return; const h = b.innerHTML; b.classList.add('is-done'); b.innerHTML = '<span>Added ✓</span>'; setTimeout(() => { b.classList.remove('is-done'); b.innerHTML = h; }, 1400); }
  let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2300); }
  draw();

  /* ---------- ritual builder ---------- */
  const RIT = ['manna-powder','manna-tincture','extract-capsules','elixir-tincture','aurum-tincture','manna-capsules'];
  let pick = [];
  $('#rgrid').innerHTML = RIT.map(id => `<button class="rp" data-r="${id}" aria-pressed="false" type="button">
    <span class="rp__art" style="--tint:${tint(id)}"><img src="${img(id)}" alt="" loading="lazy" width="300" height="300"></span>
    <span class="rp__ck" aria-hidden="true">+</span><b>${full(id)}</b><span>${P[id].s[0][0]} · ${$m(P[id].s[0][1])}</span></button>`).join('');
  function drawTray() {
    $$('.rp').forEach(b => { const on = pick.includes(b.dataset.r); b.setAttribute('aria-pressed', on); $('.rp__ck', b).textContent = on ? '✓' : '+'; });
    $$('#slots li').forEach((li, i) => {
      const id = pick[i];
      li.classList.toggle('is-full', !!id);
      li.innerHTML = id ? `<img src="${img(id)}" alt="" style="--tint:${tint(id)}"><span>${full(id)}</span><button data-un="${id}" aria-label="Remove ${full(id)}">×</button>` : '';
    });
    const base = pick.reduce((s, id) => s + P[id].s[0][1], 0), d = pick.length >= 3 ? .15 : pick.length === 2 ? .10 : 0;
    $$('.tray__tiers span').forEach(s => s.classList.toggle('is-on', pick.length >= +s.dataset.t && (pick.length === 3 || s.dataset.t === '2')));
    $('#trayWas').textContent = d ? $m(base) : '';
    $('#trayNow').textContent = $m(base * (1 - d));
    $('#trayMsg').textContent = !pick.length ? 'Choose 2 products to begin' : pick.length === 1 ? 'Add 1 more to unlock 10% off' : pick.length === 2 ? `Saving ${$m(base * d)} · add 1 more for 15%` : `Saving ${$m(base * d)}${base * (1 - d) >= FREE ? ' · ships free' : ''}`;
    $('#trayAdd').disabled = pick.length < 2;
  }
  $('#rgrid').addEventListener('click', e => {
    const b = e.target.closest('[data-r]'); if (!b) return;
    const id = b.dataset.r;
    if (pick.includes(id)) pick = pick.filter(x => x !== id);
    else if (pick.length < 3) pick.push(id);
    else { toast('Your ritual holds 3 — remove one to swap'); return; }
    drawTray();
  });
  $('#slots').addEventListener('click', e => { const b = e.target.closest('[data-un]'); if (b) { pick = pick.filter(x => x !== b.dataset.un); drawTray(); } });
  $('#trayAdd').addEventListener('click', () => { addRitual(pick); pick = []; drawTray(); });
  drawTray();

  /* ---------- finder ---------- */
  const Q = [
    ['What brings you to Pine Pollen?', [['nourish','Daily nourishment','Foundational nutrition & energy'],['vital','Vitality & drive','Phyto- & proandrogenic support*'],['tonic','Adaptogenic balance','Resilience & recovery*'],['prostate','Men\'s & prostate health','Pollen with nettle root*']]],
    ['Which form fits your day?', [['powder','Powder','Stir into water or a smoothie'],['capsule','Capsules','Grab-and-go, no taste'],['tincture','Tincture','A few drops, fast and precise'],['any','No preference','Recommend the best fit']]],
    ['How familiar are you with Pine Pollen?', [['new','Brand new','Start gentle and foundational'],['some','I\'ve tried it','Ready for something stronger'],['pro','Experienced','Want the most concentrated'],['prac','Practitioner','Formulas & precise dosing']]],
  ];
  const A = [], box = $('#finderBox');
  function rec() {
    const [g, f0, lv] = A;
    const map = { powder:{nourish:'manna-powder',vital:'extract-powder',tonic:'extract-powder',prostate:'elixir-powder'}, capsule:{nourish:'manna-capsules',vital:'extract-capsules',tonic:'extract-capsules',prostate:'elixir-capsules'}, tincture:{nourish:'manna-tincture',vital:lv === 'pro' ? 'aurum-tincture' : 'manna-tincture',tonic:'elixir-tincture',prostate:'elixir-tincture'} };
    const f = f0 === 'any' ? (lv === 'new' ? 'powder' : g === 'vital' ? 'tincture' : 'powder') : f0;
    let m = map[f][g];
    if (g === 'nourish' && lv !== 'new' && f === 'powder') m = 'extract-powder';
    if (g === 'nourish' && lv === 'pro' && f === 'tincture') m = 'aurum-tincture';
    let alt = f === 'tincture' ? (g === 'prostate' ? 'elixir-powder' : 'manna-powder') : (g === 'prostate' ? 'elixir-tincture' : 'manna-tincture');
    if (alt === m) alt = 'manna-capsules';
    const why = { nourish:'You want a foundation. Whole RAW Pine Pollen™ is functional nutrition in the form the forest makes it.*', vital:'For vitality and drive, extracts and tinctures carry Pine Pollen\'s phyto- and proandrogenic constituents most directly.*', tonic:'For adaptogenic balance, the extract and elixir are the “golden mean” of daily tonic support.*', prostate:'Forest Prana Elixir pairs Pine Pollen with Stinging Nettle Root, traditionally used for men\'s and prostate health.*' }[g];
    return { m, alt, why };
  }
  function fdraw() {
    const i = A.length;
    $('#fStep').textContent = '0' + Math.min(i + 1, 3);
    $('#fBar').style.width = (i / 3 * 100) + '%';
    if (i < 3) {
      const [h, o] = Q[i];
      box.innerHTML = `<div class="fq"><p class="mono" style="margin-bottom:12px;opacity:.6">Question ${i + 1} of 3</p><p class="fq__h">${h}</p>
        <div class="fq__o">${o.map((x, k) => `<button data-v="${x[0]}"><span class="mono">0${k + 1}</span><span><b>${x[1]}</b><small>${x[2]}</small></span><i>→</i></button>`).join('')}</div>
        ${i ? '<button class="fq__back" data-back>← Previous question</button>' : ''}</div>`;
    } else {
      const r = rec(), p = P[r.m], a = P[r.alt];
      box.innerHTML = `<div class="fres"><div class="fres__art" style="--tint:${tint(r.m)}"><img src="${img(r.m)}" alt="" width="200" height="200"></div>
        <div><p class="mono" style="color:var(--moss)">Your match · ★ ${p.r.toFixed(2)} (${p.c})</p><p class="fres__name">${full(r.m)}</p><p class="fres__why">${r.why}</p>
        <div class="fres__row"><button class="btn btn--ink" data-add="${r.m}"><span>Add · ${$m(p.s[0][1])}</span><i class="btn__arr">→</i></button><button class="fq__back" data-restart style="margin:0">Start over</button></div></div>
        <div class="fres__alt"><div><img src="${img(r.alt)}" alt="" style="background:${tint(r.alt)}"><span>Also great: <b>${full(r.alt)}</b></span></div><button data-add="${r.alt}">Add · ${$m(a.s[0][1])}</button></div></div>`;
    }
  }
  box.addEventListener('click', e => {
    const o = e.target.closest('[data-v]'); if (o) { A.push(o.dataset.v); fdraw(); }
    if (e.target.closest('[data-back]')) { A.pop(); fdraw(); }
    if (e.target.closest('[data-restart]')) { A.length = 0; fdraw(); }
  });
  fdraw();

  /* ---------- reviews ---------- */
  const R = [
    ['Forest Manna RAW Pine Pollen is a must add to your daily regimen. At 54, physically active and super aware of what I allow in my body — top tier tonics.', 'Randy', 'manna-powder'],
    ['From day 1 I could feel an effect… It wasn\'t until day 4 that I really saw the effects. More endurance, strength — I felt happier using it. Will definitely buy more.', 'Dee', 'extract-powder'],
    ['The research and preparation work have always been to the highest standards. A happy customer since 2012.', 'Yates', null, 'Customer since 2012'],
    ['This Pine Pollen is a god send, makes you feel amazing, all naturally. Love it!', 'Rathan', 'manna-tincture'],
    ['I\'ve bought from a lot of different suppliers over the years, and in my opinion RAW Forest Foods does a great job providing high-quality products.', 'Jim', null, 'Compared many suppliers'],
    ['Everything is always well packaged and delivered quickly. I have always been very satisfied with all products I have purchased.', 'Jon L.', null, 'Fast, careful shipping'],
  ];
  let ri = 0; const qEl = $('#quote');
  function qdraw() {
    const [t, who, id, lab] = R[ri];
    qEl.classList.remove('is-in');
    qEl.innerHTML = `<p class="quote__q">${t.split(' ').map((w, i) => `<span class="w" style="transition-delay:${i * 18}ms">${w}</span>`).join(' ')}</p>
      <div class="quote__by"><p><b>${who}</b> · Verified customer · <span class="stars">${who === 'Rathan' ? '★★★★☆' : '★★★★★'}</span></p>
      ${id ? `<div class="quote__p"><img src="${img(id)}" alt="" style="--tint:${tint(id)}"><span>${full(id)}</span><button data-add="${id}">+ Add</button></div>` : `<div class="quote__p is-brand">${lab}</div>`}</div>`;
    requestAnimationFrame(() => requestAnimationFrame(() => qEl.classList.add('is-in')));
    $('#qCount').textContent = `0${ri + 1} / 0${R.length}`;
  }
  const qgo = d => { ri = (ri + d + R.length) % R.length; qdraw(); };
  $('#qPrev').addEventListener('click', () => qgo(-1)); $('#qNext').addEventListener('click', () => qgo(1));
  let sx = null; qEl.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
  qEl.addEventListener('touchend', e => { if (sx == null) return; const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 40) qgo(d < 0 ? 1 : -1); sx = null; });
  qdraw();

  /* ---------- story (sticky) ---------- */
  const imgs = $$('#storyMedia img'), steps = $$('.sstep');
  steps.forEach((s, i) => { const im = imgs[i].cloneNode(); im.className = 'sstep__img'; im.removeAttribute('class'); im.classList.add('sstep__img'); s.prepend(im); });
  const sio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const i = steps.indexOf(e.target);
    steps.forEach((s, k) => s.classList.toggle('is-on', k === i));
    imgs.forEach((m, k) => m.classList.toggle('is-on', k === i));
    $('#storyIdx').textContent = `0${i + 1}/04`;
  }), { rootMargin: '-45% 0px -45% 0px' });
  steps.forEach(s => sio.observe(s));

  /* ---------- subscribe calculator ---------- */
  const cp = $('#calcP');
  cp.innerHTML = SHELF.map(id => `<option value="${id}">${full(id)} — ${P[id].s[0][0]}</option>`).join('');
  let months = 1.5;
  function calc() {
    const base = P[cp.value].s[0][1], per = 12 / months;
    $('#calcEach').textContent = $m(base * (1 - SUB));
    $('#calcYear').textContent = $m(base * SUB * Math.round(per));
  }
  cp.addEventListener('change', calc);
  $('#calcF').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (!b) return; months = +b.dataset.m; $$('#calcF button').forEach(x => x.setAttribute('aria-checked', x === b)); calc(); });
  $('#calcAdd').addEventListener('click', e => { add(cp.value, 0, true); done(e.currentTarget); });
  calc();

  /* ---------- needs accordion ---------- */
  const pans = $$('.pan');
  pans.forEach(p => {
    const act = () => pans.forEach(x => x.classList.toggle('is-on', x === p));
    p.addEventListener('mouseenter', act); p.addEventListener('focus', act);
    p.addEventListener('click', e => { if (!p.classList.contains('is-on')) { e.preventDefault(); act(); } });
  });

  /* ---------- index hover image ---------- */
  const fl = $('#idxFloat');
  if (matchMedia('(hover:hover) and (min-width:761px)').matches) {
    let x = 0, y = 0, cx = 0, cy = 0, on = false;
    $$('#idx a').forEach(a => {
      a.addEventListener('mouseenter', () => { fl.src = a.dataset.img; fl.classList.add('is-on'); on = true; });
      a.addEventListener('mouseleave', () => { fl.classList.remove('is-on'); on = false; });
    });
    addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; });
    (function loop() { cx += (x - cx) * .14; cy += (y - cy) * .14; if (on) fl.style.left = cx + 'px', fl.style.top = cy + 'px'; requestAnimationFrame(loop); })();
  }

  /* ---------- search ---------- */
  const sr = $('#srch'), si = $('#srchIn'), so = $('#srchRes');
  const openSrch = () => { sr.classList.add('is-on'); $('#srchBtn').setAttribute('aria-expanded', 'true'); setTimeout(() => si.focus(), 60); runS(); };
  function closeSrch() { sr.classList.remove('is-on'); $('#srchBtn').setAttribute('aria-expanded', 'false'); }
  $('#srchBtn').addEventListener('click', () => sr.classList.contains('is-on') ? closeSrch() : openSrch());
  document.addEventListener('click', e => { if (!sr.contains(e.target)) closeSrch(); });
  function runS() {
    const q = si.value.trim().toLowerCase();
    const ids = Object.keys(P).filter(id => !q || q.split(/\s+/).every(w => (P[id].k + ' ' + full(id)).toLowerCase().includes(w)));
    so.innerHTML = ids.length ? ids.slice(0, 6).map(id => `<li><a href="#shelf" data-go="${id}"><img src="${img(id)}" alt="" style="background:${tint(id)}"><span>${full(id)}<small>★ ${P[id].r.toFixed(2)} · from ${$m(P[id].s[0][1])}</small></span></a></li>`).join('')
      : `<li class="srch__none">Nothing for “${si.value.replace(/[<>&]/g, '')}” — try “powder” or “tincture”.</li>`;
  }
  si.addEventListener('input', runS);
  $$('.srch__tags button').forEach(b => b.addEventListener('click', () => { si.value = b.dataset.q; runS(); si.focus(); }));
  so.addEventListener('click', e => { const a = e.target.closest('[data-go]'); if (!a) return; closeSrch(); filter('all'); setTimeout(() => $(`.prod[data-id="${a.dataset.go}"] .prod__art`)?.animate([{ boxShadow: '0 0 0 4px #e9c84a' }, { boxShadow: '0 0 0 0 transparent' }], { duration: 1600 }), 700); });

  /* ---------- menu ---------- */
  const dr = $('#drawer'), mb = $('#menuBtn');
  function menu(on) { dr.classList.toggle('is-on', on); mb.setAttribute('aria-expanded', on); dr.setAttribute('aria-hidden', !on); document.body.style.overflow = on ? 'hidden' : ''; }
  mb.addEventListener('click', () => menu(!dr.classList.contains('is-on')));
  $$('a', dr).forEach(a => a.addEventListener('click', () => menu(false)));

  /* ---------- scroll state ---------- */
  const hd = $('#hd'), mob = $('#mob'), hero = $('.hero'), shelf = $('#shelf');
  function onScroll() {
    const y = scrollY;
    hd.classList.toggle('is-stuck', y > 10);
    const r = shelf.getBoundingClientRect();
    mob.classList.toggle('is-on', y > hero.offsetTop + hero.offsetHeight - 100 && !(r.top < innerHeight * .6 && r.bottom > 0));
    if (y / (document.documentElement.scrollHeight - innerHeight) > .6) offer();
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- offer ---------- */
  const of = $('#offer'); let shown = false;
  try { shown = sessionStorage.getItem('rff-b-offer') === '1' || localStorage.getItem('rff-joined') === '1'; } catch (_) {}
  function offer() {
    if (shown || cartEl.classList.contains('is-on') || document.body.classList.contains('notes')) return;
    shown = true; of.hidden = false; document.body.classList.add('offer-on');
    try { sessionStorage.setItem('rff-b-offer', '1'); } catch (_) {}
  }
  function hideOffer() { of.hidden = true; document.body.classList.remove('offer-on'); }
  $('#offerX').addEventListener('click', hideOffer);
  setTimeout(offer, 40000);
  $$('[data-signup]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault(); $('.ok', f).hidden = false; $$('input,button', f).forEach(x => x.style.display = 'none');
    try { localStorage.setItem('rff-joined', '1'); } catch (_) {}
  }));

  /* ---------- notes ---------- */
  $$('[data-note]').forEach(s => {
    const [n, t, b] = s.dataset.note.split('|');
    const d = document.createElement('div'); d.className = 'note-c';
    d.innerHTML = `<div class="note-c__in"><span class="note-c__n">${n.padStart(2, '0')}</span><b>${t}</b>${b}</div>`;
    if (s.classList.contains('founder')) { s.classList.add('has-note'); s.prepend(d); }
    else s.prepend(d);
  });
  const why = $('#why');
  const notes = on => { document.body.classList.toggle('notes', on); why.setAttribute('aria-pressed', on); $('em', why).textContent = on ? 'Hide notes' : 'Why this layout'; if (on) hideOffer(); window.ScrollTrigger && ScrollTrigger.refresh(); };
  why.addEventListener('click', () => notes(!document.body.classList.contains('notes')));
  if (/[?&]notes=1/.test(location.search)) notes(true);

  /* ---------- counters / bars ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    if (e.target.classList.contains('rbars')) return e.target.classList.add('is-in');
    if (reduce) return;
    const end = +e.target.dataset.count, t0 = performance.now();
    const f = t => { const k = Math.min(1, (t - t0) / 1600); e.target.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))).toLocaleString('en-US'); k < 1 && requestAnimationFrame(f); };
    requestAnimationFrame(f);
  }), { threshold: .4 });
  $$('[data-count], .rbars').forEach(el => io.observe(el));

  /* ---------- pollen dust in arch ---------- */
  const cv = $('#dust');
  if (cv && !reduce) {
    const x = cv.getContext('2d'); let W, H, run = true; const pts = [];
    const sz = () => { W = cv.offsetWidth; H = cv.offsetHeight; cv.width = W * 2; cv.height = H * 2; x.setTransform(2, 0, 0, 2, 0, 0); };
    sz(); addEventListener('resize', sz);
    for (let i = 0; i < 70; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.8 + .4, v: Math.random() * .4 + .1, p: Math.random() * 6, a: Math.random() * .7 + .2 });
    new IntersectionObserver(([e]) => { run = e.isIntersecting; run && loop(); }).observe(cv);
    function loop() {
      if (!run) return; x.clearRect(0, 0, W, H);
      for (const q of pts) { q.p += .015; q.y -= q.v; q.x += Math.sin(q.p) * .4 + .15; if (q.y < -4) { q.y = H + 4; q.x = Math.random() * W; } if (q.x > W + 4) q.x = -4;
        x.fillStyle = `rgba(250,224,140,${q.a})`; x.beginPath(); x.arc(q.x, q.y, q.r, 0, 6.28); x.fill(); }
      requestAnimationFrame(loop);
    }
    loop();
  }

  /* ---------- GSAP ---------- */
  if (window.gsap && !reduce) {
    gsap.registerPlugin(ScrollTrigger);
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hero__h .ln>span', { yPercent: 110, duration: 1.4, stagger: .1 })
      .from('.rv-h', { y: 24, opacity: 0, duration: 1, stagger: .08 }, '-=1.1')
      .from('.arch', { clipPath: 'inset(100% 0 0 0 round 999px 999px 28px 28px)', duration: 1.6 }, 0.1)
      .from('.arch img', { scale: 1.4, duration: 2 }, 0.1)
      .from('.hero__jar', { y: 80, rotate: -8, opacity: 0, duration: 1.4 }, .6)
      .from('.hero__chip', { x: 30, opacity: 0, duration: 1 }, 1)
      .from('.seal,.seal__mark', { scale: 0, opacity: 0, duration: 1 }, .8);
    gsap.to('.hero__jar', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.arch img', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.fromTo('.founder__bg', { yPercent: -10 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.founder', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.ft__big', { yPercent: 30, ease: 'none', scrollTrigger: { trigger: '.ft', start: 'top bottom', end: 'top 30%', scrub: true } });
    const els = ['.sh', '.acc5', '.prod', '.finder__l', '.finder__r', '.forms4 > div', '.rp', '.tray', '.revs__l', '.revs__r', '.subs__in > div', '.calc', '.idx li', '.hub', '.faq__h', '.faq__list', '.trail__in > *'];
    els.forEach(s => $$(s).forEach(el => el.classList.add('rv')));
    ScrollTrigger.batch('.rv', { start: 'top 90%', once: true, onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: .07, overwrite: true }) });
  }
})();
