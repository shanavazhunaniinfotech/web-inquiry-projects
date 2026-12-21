/* Wildfolde — homepage concept interactions */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);
  const C = { onyx:'#2a231d', morel:'#f7e6c8', sundown:'#f9ac80', limon:'#f0d64a', badlands:'#b87e2c', olive:'#7a762f', berry:'#8d3b7b', forest:'#36543c' };
  const IMG = id => `https://images.unsplash.com/${id}?w=900&q=80&auto=format&fit=crop`;
  let uid = 0;

  /* ---------- Art generators (all SVG, in brand colours) ---------- */
  function motif(type, ink, ac) {
    switch (type) {
      case 'mtn': return `<path d="M3 27 L11 15 L15 20 L22 9 L33 27Z" fill="${ink}"/><path d="M20 12 L22 9 L25 14 L22.5 13.2Z" fill="${ac}"/><circle cx="30" cy="8" r="2.6" fill="${ac}"/>`;
      case 'sun': return `<circle cx="18" cy="18" r="5" fill="${ink}"/><g stroke="${ac}" stroke-width="2" stroke-linecap="round"><path d="M18 6v4M18 26v4M6 18h4M26 18h4M9.5 9.5l2.8 2.8M23.7 23.7l2.8 2.8M9.5 26.5l2.8-2.8M23.7 12.3l2.8-2.8"/></g>`;
      case 'sprig': return `<path d="M18 31 C18 22 17 14 19 5" stroke="${ink}" stroke-width="2" fill="none"/><g fill="${ink}"><ellipse cx="13.5" cy="20" rx="5" ry="2.3" transform="rotate(-30 13.5 20)"/><ellipse cx="23" cy="15" rx="5" ry="2.3" transform="rotate(30 23 15)"/><ellipse cx="14" cy="11" rx="4" ry="2" transform="rotate(-35 14 11)"/></g><circle cx="19.2" cy="4.5" r="2.4" fill="${ac}"/>`;
      case 'dot': return `<circle cx="9" cy="9" r="3.4" fill="${ink}"/><circle cx="27" cy="27" r="3.4" fill="${ink}"/><circle cx="27" cy="9" r="1.6" fill="${ac}"/><circle cx="9" cy="27" r="1.6" fill="${ac}"/>`;
      case 'wave': return `<path d="M0 12 q4.5 -6 9 0 t9 0 t9 0 t9 0" stroke="${ink}" stroke-width="2.4" fill="none"/><path d="M0 26 q4.5 -6 9 0 t9 0 t9 0 t9 0" stroke="${ac}" stroke-width="1.6" fill="none"/>`;
      default: return `<use href="#wf-emblem" x="6" y="5" width="22" height="22" style="color:${ink}"/><circle cx="31" cy="30" r="2" fill="${ac}"/>`;
    }
  }
  function bandana(p, o = {}) {
    const id = 'b' + (++uid), c = p.c;
    const rot = p.motif === 'emblem' || p.motif === 'mtn' ? '' : ' patternTransform="rotate(45)"';
    const split = p.c.bg2 ? `<polygon points="0,0 200,0 0,200" fill="${c.bg2}"/>` : '';
    return `<svg class="${o.cls || ''}" viewBox="0 0 200 200" aria-hidden="true"><defs><pattern id="${id}" width="36" height="36" patternUnits="userSpaceOnUse"${rot}>${motif(p.motif, c.ink, c.ac)}</pattern></defs>
      <rect width="200" height="200" rx="4" fill="${c.bg}"/>${split}
      <rect x="24" y="24" width="152" height="152" fill="url(#${id})" opacity=".95"/>
      <rect x="9" y="9" width="182" height="182" fill="none" stroke="${c.ink}" stroke-width="8"/>
      <rect x="18.5" y="18.5" width="163" height="163" fill="none" stroke="${c.ac}" stroke-width="1.3" stroke-dasharray="3.5 3"/>
      <circle cx="100" cy="100" r="31" fill="${c.bg2 || c.bg}" stroke="${c.ink}" stroke-width="2.5"/><circle cx="100" cy="100" r="25" fill="none" stroke="${c.ac}" stroke-width="1.2" stroke-dasharray="2 3"/>
      <use href="#wf-emblem" x="81" y="80" width="38" height="38" style="color:${c.ink}"/>
      ${[[9,9],[191,9],[9,191],[191,191]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${c.ac}" stroke="${c.ink}" stroke-width="2"/>`).join('')}
    </svg>`;
  }
  function loop(p, o = {}) {
    const id = 'l' + (++uid), c = p.c;
    return `<svg class="${o.cls || ''}" viewBox="0 0 200 200" aria-hidden="true"><defs><pattern id="${id}" width="36" height="36" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">${motif(p.motif, c.ink, c.ac)}</pattern></defs>
      <ellipse cx="100" cy="112" rx="82" ry="70" fill="none" stroke="${c.bg}" stroke-width="44"/>
      <ellipse cx="100" cy="112" rx="82" ry="70" fill="none" stroke="url(#${id})" stroke-width="40"/>
      <ellipse cx="100" cy="112" rx="104" ry="92" fill="none" stroke="${c.ink}" stroke-width="3"/>
      <ellipse cx="100" cy="112" rx="60" ry="48" fill="none" stroke="${c.ink}" stroke-width="3"/>
      <ellipse cx="100" cy="112" rx="97" ry="85" fill="none" stroke="${c.ac}" stroke-width="1.2" stroke-dasharray="3 3"/>
      <rect x="86" y="30" width="28" height="22" rx="6" fill="${c.ink}"/><use href="#wf-emblem" x="91" y="32" width="18" height="18" style="color:${c.ac}"/></svg>`;
  }
  function balm(p, o = {}) {
    const c = p.c;
    return `<svg class="${o.cls || ''}" viewBox="0 0 200 200" aria-hidden="true">
      <ellipse cx="100" cy="150" rx="78" ry="22" fill="${C.onyx}" opacity=".18"/>
      <ellipse cx="100" cy="132" rx="78" ry="30" fill="${c.ink}"/><rect x="22" y="92" width="156" height="40" fill="${c.ink}"/>
      <ellipse cx="100" cy="92" rx="78" ry="30" fill="${c.bg}" stroke="${c.ink}" stroke-width="4"/>
      <ellipse cx="100" cy="92" rx="62" ry="22" fill="none" stroke="${c.ac}" stroke-width="2" stroke-dasharray="4 3"/>
      <use href="#wf-emblem" x="84" y="72" width="32" height="32" style="color:${c.ink}"/>
      <text x="100" y="140" text-anchor="middle" font-family="Space Mono, monospace" font-size="12" letter-spacing="3" fill="${c.bg}">BASE BALM</text></svg>`;
  }
  function cap(p, o = {}) {
    const c = p.c;
    return `<svg class="${o.cls || ''}" viewBox="0 0 200 200" aria-hidden="true">
      <path d="M30 120 C30 66 66 44 104 44 C146 44 168 74 168 120Z" fill="${c.bg}" stroke="${c.ink}" stroke-width="4"/>
      <path d="M100 44 C92 70 92 100 96 120" fill="none" stroke="${c.ink}" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="M22 120 H176 C190 120 194 136 180 140 L40 146 C20 146 14 124 22 120Z" fill="${c.ink}"/>
      <circle cx="104" cy="44" r="6" fill="${c.ink}"/>
      <rect x="54" y="78" width="40" height="30" rx="7" fill="${c.ac}" stroke="${c.ink}" stroke-width="2.5"/>
      <use href="#wf-emblem" x="62" y="80" width="25" height="25" style="color:${c.ink}"/></svg>`;
  }
  function slide(p, o = {}) {
    const c = p.c;
    return `<svg class="${o.cls || ''}" viewBox="0 0 200 200" aria-hidden="true">
      <rect x="40" y="56" width="120" height="88" rx="44" fill="none" stroke="${c.bg}" stroke-width="26"/>
      <rect x="40" y="56" width="120" height="88" rx="44" fill="none" stroke="${c.ink}" stroke-width="2" stroke-dasharray="4 4"/>
      <rect x="74" y="36" width="52" height="40" rx="10" fill="${c.ink}"/><use href="#wf-emblem" x="86" y="40" width="28" height="28" style="color:${c.ac}"/></svg>`;
  }
  const ART = { bandana, split: bandana, infinite: loop, balm, cap, slide };
  const art = (p, o) => ART[p.kind](p, o);

  /* ---------- Catalogue (placeholder names & prices) ---------- */
  const P = {
    sundown: { name:'Field Notes Bandana', variant:'Sundown', cat:'bandanas', kind:'bandana', price:28, motif:'emblem', c:{bg:C.sundown, ink:C.forest, ac:C.morel}, badge:'Best seller', rev:31 },
    berry:   { name:'Wildscape Bandana', variant:'Berry Good', cat:'bandanas', kind:'bandana', price:28, motif:'sprig', c:{bg:C.berry, ink:C.limon, ac:C.sundown}, badge:'New', rev:12 },
    desert:  { name:'High Desert Bandana', variant:'Badlands', cat:'bandanas', kind:'bandana', price:28, motif:'mtn', c:{bg:C.badlands, ink:C.onyx, ac:C.morel}, rev:19 },
    forest:  { name:'The Rooted Bandana', variant:'Forest Floor', cat:'bandanas', kind:'bandana', price:28, motif:'sun', c:{bg:C.forest, ink:C.morel, ac:C.limon}, rev:24 },
    night:   { name:'Night Hike Bandana', variant:'Onyx', cat:'bandanas', kind:'bandana', price:28, motif:'mtn', c:{bg:C.onyx, ink:C.sundown, ac:C.limon}, rev:9 },
    sunday:  { name:'Sunday Bandana', variant:'Limoncello', cat:'bandanas', kind:'bandana', price:28, motif:'sun', c:{bg:C.limon, ink:C.forest, ac:C.berry}, rev:15 },
    trail:   { name:'Trailhead Bandana', variant:'Not Olive', cat:'bandanas', kind:'bandana', price:28, motif:'emblem', c:{bg:C.olive, ink:C.limon, ac:C.morel}, rev:7 },
    special: { name:'Wildflower Bandana', variant:'Special Edition', cat:'bandanas', kind:'bandana', price:32, motif:'sprig', c:{bg:C.morel, ink:C.berry, ac:C.sundown}, badge:'Limited', rev:6 },
    split:   { name:'Bandana Split', variant:'Limoncello / Sundown', cat:'splits', kind:'split', price:34, motif:'dot', c:{bg:C.limon, bg2:C.sundown, ink:C.berry, ac:C.forest}, badge:'2-in-1', rev:11 },
    infinite:{ name:'Infinite Bandana', variant:'Not Olive', cat:'infinite', kind:'infinite', price:32, motif:'wave', c:{bg:C.olive, ink:C.morel, ac:C.limon}, badge:'No knot', rev:17 },
    balm:    { name:'Base Balm', variant:'Trail-ready · 2 oz', cat:'balms', kind:'balm', price:16, c:{bg:C.morel, ink:C.forest, ac:C.sundown}, rev:14 },
    cap:     { name:'Field Cap', variant:'Forest Floor', cat:'hats', kind:'cap', price:36, c:{bg:C.forest, ink:C.onyx, ac:C.limon}, rev:8 },
    slide:   { name:'Bandana Slide', variant:'Brass & leather', cat:'acc', kind:'slide', price:12, c:{bg:C.badlands, ink:C.onyx, ac:C.limon}, rev:5 }
  };
  Object.keys(P).forEach(k => P[k].id = k);
  const BANDANAS = ['sundown','berry','desert','forest','night','sunday','trail','special'];
  const GRID = ['sundown','berry','split','infinite','desert','forest','balm','cap'];
  const SWATCH = { sundown:['sundown','sunday','night'], berry:['berry','special','trail'], desert:['desert','night','forest'], forest:['forest','trail','sundown'] };

  /* ---------- Product grid ---------- */
  const grid = $('[data-products]');
  function cardHTML(p, base) {
    const sw = SWATCH[base];
    return `<article class="card" data-card="${base}" data-cat="${p.cat}" ${p.kind === 'bandana' || p.kind === 'split' ? 'data-foldable' : ''}>
      <div class="card__media" style="background:${tint(p)}">
        ${p.badge ? `<span class="card__badge ${p.badge === 'Limited' || p.badge === 'New' ? 'card__badge--berry' : ''}">${p.badge}</span>` : ''}
        ${art(p, { cls:'card__art' })}
        <button class="card__quick" data-add="${p.id}">Quick add · ${money(p.price)}</button>
      </div>
      <div class="card__info"><div><h3>${p.name}</h3><span class="variant">${p.variant}</span></div><span class="card__price">${money(p.price)}</span></div>
      <div class="card__rate"><span class="stars">${'<svg><use href="#i-star"/></svg>'.repeat(5)}</span> 5.0 (${p.rev})</div>
      ${sw ? `<div class="swatches">${sw.map(k => `<button aria-label="${P[k].variant}" title="${P[k].variant}" data-swatch="${k}" style="background:${P[k].c.bg}" class="${k === p.id ? 'is-on' : ''}"></button>`).join('')}</div>` : ''}
    </article>`;
  }
  function tint(p) {
    const map = { [C.sundown]:'#fde0cc', [C.berry]:'#ecd3e0', [C.badlands]:'#efdcbc', [C.forest]:'#d5e0cf', [C.limon]:'#f8ecb0', [C.olive]:'#e3e0be', [C.morel]:'#efe1c3', [C.onyx]:'#ddd2c4' };
    return map[p.c.bg] || '#efe1c3';
  }
  function renderGrid(filter = 'all') {
    const list = filter === 'all' ? GRID : [...GRID, ...BANDANAS].filter((k, i, a) => a.indexOf(k) === i && P[k].cat === filter);
    grid.innerHTML = list.map((k, i) => cardHTML(P[k], k).replace('class="card"', `class="card" style="animation-delay:${i * 60}ms"`)).join('');
  }
  renderGrid();
  grid.addEventListener('click', e => {
    const sw = e.target.closest('[data-swatch]');
    if (sw) {
      const card = sw.closest('.card'), p = P[sw.dataset.swatch];
      card.querySelector('.card__art').outerHTML = art(p, { cls:'card__art' });
      card.querySelector('.card__media').style.background = tint(p);
      card.querySelector('.card__info h3').textContent = p.name;
      card.querySelector('.variant').textContent = p.variant;
      card.querySelector('[data-add]').dataset.add = p.id;
      $$('[data-swatch]', card).forEach(b => b.classList.toggle('is-on', b === sw));
    }
  });
  $$('[data-filter]').forEach(b => b.addEventListener('click', () => {
    $$('[data-filter]').forEach(x => { x.classList.toggle('is-active', x === b); x.setAttribute('aria-selected', x === b); });
    renderGrid(b.dataset.filter);
  }));
  $$('[data-filter-link]').forEach(a => a.addEventListener('click', () => {
    const b = $(`[data-filter="${a.dataset.filterLink}"]`); if (b) setTimeout(() => b.click(), 300);
  }));

  /* ---------- Hero, tiles, drop, newsletter art ---------- */
  $('[data-hero-bandana]').innerHTML = bandana(P.sundown);
  const tileArt = {
    sundown: () => bandana(P.sundown), split: () => bandana(P.split), infinite: () => loop(P.infinite),
    balm: () => balm({ c:{ bg:C.morel, ink:C.onyx, ac:C.sundown } }), cap: () => cap({ c:{ bg:C.limon, ink:C.forest, ac:C.sundown } }),
    bundle: () => `<div style="position:relative;width:70%;max-width:220px;aspect-ratio:1">${['berry','forest','sundown'].map((k, i) => `<div style="position:absolute;inset:0;transform:translate(${(i - 1) * 16}%, ${(i - 1) * -6}%) rotate(${(i - 1) * 10}deg)">${bandana(P[k], { cls:'' })}</div>`).join('')}</div>`
  };
  $$('[data-tile-art]').forEach(el => el.innerHTML = tileArt[el.dataset.tileArt]());
  $$('.tile__art > div svg').forEach(s => { s.style.width = '100%'; s.style.maxWidth = 'none'; });

  const drops = [
    { n:'Alpine', c:C.berry, img:'photo-1464822759023-fed622ff2c3b', r:'-4deg', h:'berry good' },
    { n:'High Desert', c:C.badlands, img:'photo-1500530855697-b586d89ba3ee', r:'3deg', h:'badlands' },
    { n:'Meadow', c:C.limon, img:'photo-1501555088652-021faa106b9b', r:'2deg', h:'limoncello' },
    { n:'Lakeside', c:C.forest, img:'photo-1506905925346-21bda4d32df4', r:'-3deg', h:'forest floor' }
  ];
  $('[data-drop-swatches]').innerHTML = drops.map(d => `<div class="sw" style="background:${d.c};--r:${d.r}"><img loading="lazy" src="https://images.unsplash.com/${d.img}?w=500&h=500&q=70&auto=format&fit=crop" alt="${d.n} wildscape print"><em>${d.h}</em><span>${d.n}</span></div>`).join('');

  const np = $('.news__pattern');
  if (np) {
    let h = '';
    for (let i = 0; i < 26; i++) {
      const x = (i * 37) % 100, y = (i * 53) % 100, r = (i * 47) % 50 - 25, t = i % 3;
      h += t === 0 ? `<svg style="left:${x}%;top:${y}%;width:46px;height:46px;color:${C.berry};transform:rotate(${r}deg)"><use href="#wf-emblem"/></svg>`
        : t === 1 ? `<span style="position:absolute;left:${x}%;top:${y}%;font-family:'Caveat Brush';font-size:38px;color:${C.berry};transform:rotate(${r}deg);white-space:nowrap">Wildfolde</span>`
        : `<span style="position:absolute;left:${x}%;top:${y}%;font-family:'Space Mono';font-size:10px;letter-spacing:.16em;color:${C.berry};transform:rotate(${r}deg);line-height:1.4;text-align:center">A LITTLE<br>WILD<br>A LOT ROOTED</span>`;
    }
    np.innerHTML = h;
  }

  /* ---------- Ways to wear ---------- */
  const F = {
    sq: `<svg viewBox="0 0 48 48"><rect x="8" y="8" width="32" height="32" rx="2" fill="currentColor"/></svg>`,
    tri: `<svg viewBox="0 0 48 48"><path d="M6 12h36L24 40z" fill="currentColor"/></svg>`,
    band: `<svg viewBox="0 0 48 48"><rect x="4" y="19" width="40" height="10" rx="3" fill="currentColor"/></svg>`,
    roll: `<svg viewBox="0 0 48 48"><rect x="4" y="21" width="40" height="6" rx="3" fill="currentColor"/><path d="M10 21v6M18 21v6M26 21v6M34 21v6" stroke="#fbf1de" stroke-width="1.5"/></svg>`,
    knot: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="6" fill="currentColor"/><path d="M19 22 6 12v24l13-10M29 22l13-10v24L29 26" fill="currentColor"/></svg>`,
    flat: `<svg viewBox="0 0 48 48"><path d="M6 30 24 18l18 12-18 12z" fill="currentColor"/></svg>`
  };
  const WAYS = [
    { t:'The hair wrap', img:'photo-1496440737103-cd596325d314', s:[['sq','Lay flat'],['tri','Fold to triangle'],['band','Fold to band'],['knot','Tie at nape']], x:'Fold it into a band, wrap it over your hair and tie it low at the back. Done in thirty seconds and good for three days of not washing it.' },
    { t:'The neck scarf', img:'photo-1544005313-94ddf0286df2', s:[['sq','Lay flat'],['tri','Triangle'],['knot','Knot to the side']], x:'The classic. Triangle, point to the front, small knot off to one side. Dress it up, dress it down, it doesn\'t mind.' },
    { t:'The headband', img:'photo-1517841905240-472988babdf9', s:[['sq','Lay flat'],['tri','Triangle'],['roll','Roll tight'],['knot','Tie on top']], x:'Roll it tight and tie it on top for a little bounce, or underneath for something quieter. Keeps hair out of your face on the trail.' },
    { t:'The wrist wrap', img:'photo-1485462537746-965f33f7f6a7', s:[['tri','Triangle'],['roll','Roll thin'],['knot','Double knot']], x:'Roll it thin, wrap it twice and double knot. It\'s on hand for whatever comes next — sweat, sun, a sudden ponytail.' },
    { t:'The bag charm', img:'photo-1483985988355-763728e1935b', s:[['tri','Triangle'],['roll','Roll'],['knot','Tie to handle']], x:'Tie it on your tote or backpack handle. A little colour that travels with you — and a spare when you need one.' },
    { t:'The pup bandana', img:'photo-1587300003388-59208cc962cb', s:[['sq','Lay flat'],['tri','Triangle'],['knot','Loose knot']], x:'Triangle, loose knot, two fingers of room at the collar. Your dog is now the best-dressed one at the trailhead.' },
    { t:'The sun cover', img:'photo-1551632811-561732d1e306', s:[['sq','Soak in water'],['tri','Triangle'],['knot','Tie behind neck']], x:'Soak it, wring it, tie it at the back of your neck. A tiny bit of shade and a lot of relief on long, hot miles.' },
    { t:'The picnic cloth', img:'photo-1478131143081-80f7f84ca84d', s:[['sq','Shake out'],['flat','Lay it down']], x:'Lay it flat for snacks on a rock, wrap a gift in it, or use it as a napkin. A bandana is never just one thing.' }
  ];
  const wl = $('[data-ways-list]');
  wl.innerHTML = WAYS.map((w, i) => `<li><button data-way="${i}" class="${i ? '' : 'is-on'}"><span>${String(i + 1).padStart(2, '0')}</span>${w.t.replace('The ', '')}</button></li>`).join('');
  const wimg = $('[data-ways-img]');
  function setWay(i) {
    const w = WAYS[i];
    $$('[data-way]').forEach(b => b.classList.toggle('is-on', +b.dataset.way === i));
    $('[data-ways-num]').textContent = String(i + 1).padStart(2, '0');
    $('[data-ways-title]').textContent = w.t;
    $('[data-ways-text]').textContent = w.x;
    $('[data-ways-steps]').innerHTML = w.s.map(([k, l]) => `<div>${F[k]}<span>${l}</span></div>`).join('');
    wimg.classList.add('is-swap');
    const pre = new Image();
    pre.onload = () => { wimg.src = pre.src; wimg.alt = w.t; requestAnimationFrame(() => wimg.classList.remove('is-swap')); };
    pre.src = IMG(w.img);
  }
  wl.addEventListener('click', e => { const b = e.target.closest('[data-way]'); if (b) setWay(+b.dataset.way); });
  setWay(0);
  WAYS.forEach(w => { const i = new Image(); i.src = IMG(w.img); });

  /* ---------- Countdown (placeholder drop date) ---------- */
  const target = new Date('2027-01-22T17:00:00Z').getTime();
  function tick() {
    let d = Math.max(0, target - Date.now()) / 1000;
    const v = { d:Math.floor(d / 86400), h:Math.floor(d % 86400 / 3600), m:Math.floor(d % 3600 / 60), s:Math.floor(d % 60) };
    Object.keys(v).forEach(k => $(`[data-cd="${k}"]`).textContent = String(v[k]).padStart(2, '0'));
  }
  tick(); setInterval(tick, 1000);

  /* ---------- Forms (Klaviyo placeholder) ---------- */
  $$('[data-klaviyo-form]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const msg = f.parentElement.querySelector('[data-form-msg]');
    msg.textContent = "You're in. Check your inbox for your welcome code ✺";
    f.reset();
  }));

  /* ---------- Cart ---------- */
  const cart = { lines:[], gift:false };
  const FREE = 50;
  const body = document.body;
  const openCart = () => { body.classList.add('cart-open'); $('[data-cart]').setAttribute('aria-hidden', 'false'); };
  const closeCart = () => { body.classList.remove('cart-open'); $('[data-cart]').setAttribute('aria-hidden', 'true'); };
  $$('[data-cart-open]').forEach(b => b.addEventListener('click', openCart));
  $$('[data-cart-close]').forEach(b => b.addEventListener('click', closeCart));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });

  function addLine(line) {
    const ex = cart.lines.find(l => l.key === line.key);
    if (ex) ex.qty += line.qty || 1; else cart.lines.push({ qty:1, ...line });
    renderCart(); openCart();
    const cc = $('[data-cart-count]'); cc.classList.add('bump'); setTimeout(() => cc.classList.remove('bump'), 350);
  }
  function addProduct(id) { const p = P[id]; addLine({ key:id, id, name:p.name, variant:p.variant, price:p.price }); }
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]');
    if (a) { e.preventDefault(); addProduct(a.dataset.add); }
  });

  function lineArt(l) {
    if (l.bundle) return `<div class="line__img" style="background:${C.berry};position:relative">${bandana(P[l.bundle[0]])}</div>`;
    const p = P[l.id]; return `<div class="line__img" style="background:${tint(p)}">${art(p)}</div>`;
  }
  function renderCart() {
    const lines = cart.lines;
    const count = lines.reduce((s, l) => s + l.qty, 0);
    let sub = lines.reduce((s, l) => s + l.price * l.qty, 0) + (cart.gift && count ? 4 : 0);
    const save = lines.filter(l => l.bundle).reduce((s, l) => s + l.full * 0.15 * l.qty, 0);
    $('[data-cart-count]').textContent = count;
    $('[data-cart-items-label]').textContent = count + (count === 1 ? ' item' : ' items');
    $('[data-cart-subtotal]').textContent = money(sub);
    $('[data-cart-save]').hidden = !save; $('[data-cart-save-val]').textContent = '−' + money(save);
    const left = Math.max(0, FREE - sub);
    $('[data-ship-msg]').innerHTML = left > 0 ? `You're <b>${money(left)}</b> away from free shipping` : `Nice — <b>free shipping</b> is on us ✺`;
    $('[data-ship-bar]').style.width = Math.min(100, sub / FREE * 100) + '%';
    const bodyEl = $('[data-cart-body]');
    bodyEl.innerHTML = lines.length ? lines.map((l, i) => `<div class="line">${lineArt(l)}
        <div><h4>${l.name}</h4><small>${l.variant}</small>
          <div class="qty"><button data-q="-1" data-i="${i}" aria-label="Decrease">−</button><span>${l.qty}</span><button data-q="1" data-i="${i}" aria-label="Increase">+</button></div></div>
        <div class="line__right"><b>${money(l.price * l.qty)}</b><button class="line__rm" data-rm="${i}">Remove</button></div></div>`).join('')
      : `<div class="cart__empty"><svg><use href="#wf-emblem"/></svg><p>Your bag is empty.</p><p class="mono">The world is wide — start somewhere.</p><a href="#shop" class="btn btn--forest btn--sm" data-cart-close>Shop bandanas</a></div>`;
    $$('[data-cart-close]', bodyEl).forEach(b => b.addEventListener('click', closeCart));
    renderUpsell();
  }
  $('[data-cart-body]').addEventListener('click', e => {
    const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]');
    if (q) { const l = cart.lines[+q.dataset.i]; l.qty += +q.dataset.q; if (l.qty < 1) cart.lines.splice(+q.dataset.i, 1); renderCart(); }
    if (rm) { cart.lines.splice(+rm.dataset.rm, 1); renderCart(); }
  });
  $('[data-gift]').addEventListener('change', e => { cart.gift = e.target.checked; renderCart(); });

  const UPS = ['balm', 'slide', 'cap', 'special', 'infinite', 'split'];
  function renderUpsell() {
    const inCart = new Set(cart.lines.map(l => l.id));
    const list = UPS.filter(k => !inCart.has(k)).slice(0, 5);
    $('[data-upsell-track]').innerHTML = list.map(k => { const p = P[k]; return `<div class="up"><div class="up__img" style="background:${tint(p)}">${art(p)}</div><div><b>${p.name}</b><small>${money(p.price)}</small><br><button data-add="${k}">+ Add</button></div></div>`; }).join('');
  }
  const track = $('[data-upsell-track]');
  $('[data-upsell-next]').addEventListener('click', () => track.scrollBy({ left:242 }));
  $('[data-upsell-prev]').addEventListener('click', () => track.scrollBy({ left:-242 }));
  renderCart();

  /* ---------- Bundle builder ---------- */
  const picks = [];
  const pickEl = $('[data-bundle-pick]');
  pickEl.innerHTML = BANDANAS.map(k => `<button class="pick" data-pick="${k}"><span class="count"></span><span class="plus">+</span>${bandana(P[k], { cls:'b' })}<b>${P[k].name.replace(' Bandana', '')}</b><small>${P[k].variant} · ${money(P[k].price)}</small></button>`).join('');
  pickEl.addEventListener('click', e => {
    const b = e.target.closest('[data-pick]'); if (!b) return;
    if (picks.length >= 3) { toast('Your bundle is full — remove one to swap'); return; }
    picks.push(b.dataset.pick); renderBundle();
  });
  $('[data-bundle-slots]').addEventListener('click', e => {
    const x = e.target.closest('[data-unpick]'); if (!x) return;
    picks.splice(+x.dataset.unpick, 1); renderBundle();
  });
  function renderBundle() {
    const slots = [0, 1, 2].map(i => picks[i] ? `<div class="slot is-full">${bandana(P[picks[i]])}<button data-unpick="${i}" aria-label="Remove">✕</button></div>` : `<div class="slot">${i + 1}</div>`).join('');
    $('[data-bundle-slots]').innerHTML = slots;
    const full = picks.reduce((s, k) => s + P[k].price, 0);
    const done = picks.length === 3;
    $('[data-bundle-bar]').style.width = picks.length / 3 * 100 + '%';
    $('[data-bundle-msg]').textContent = done ? '15% off unlocked. Nice picks ✺' : `Add ${3 - picks.length} more to unlock 15% off.`;
    $('[data-bundle-total]').innerHTML = done ? `<s>${money(full)}</s>${money(full * 0.85)}` : money(full);
    $('[data-bundle-add]').disabled = !done;
    $$('[data-pick]').forEach(b => { const n = picks.filter(k => k === b.dataset.pick).length; b.classList.toggle('is-in', n > 0); b.querySelector('.count').textContent = '×' + n; });
  }
  renderBundle();
  $('[data-bundle-add]').addEventListener('click', () => {
    const full = picks.reduce((s, k) => s + P[k].price, 0);
    addLine({ key:'bundle-' + picks.join('-'), bundle:[...picks], name:'Bundle of 3', variant:picks.map(k => P[k].variant).join(' · '), price:+(full * 0.85).toFixed(2), full });
    if ($('[data-bundle-gift]').checked && !cart.gift) { cart.gift = true; $('[data-gift]').checked = true; renderCart(); }
    picks.length = 0; renderBundle();
  });

  /* ---------- Misc ---------- */
  let tt;
  function toast(t) { const el = $('[data-toast]'); el.textContent = t; el.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('is-on'), 2400); }

  const header = $('.header');
  addEventListener('scroll', () => header.classList.toggle('is-scrolled', scrollY > 10), { passive:true });
  $('[data-menu-toggle]').addEventListener('click', e => {
    const open = header.classList.toggle('menu-open'); e.currentTarget.setAttribute('aria-expanded', open);
  });
  $$('[data-mobile-nav] a').forEach(a => a.addEventListener('click', () => header.classList.remove('menu-open')));

  // Reveal on scroll
  const rv = $$('.sec-head, .bento, .ways__grid, .drop__inner, .bundle__grid, .story__grid, .symbols, .review-row, .ugc__grid, .impact__inner, .news__card');
  rv.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { threshold:.12 });
  rv.forEach(el => io.observe(el));

  // Counters
  const co = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, to = +el.dataset.count, t0 = performance.now();
    (function step(t) { const k = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + (to === 100 && k === 1 ? '+' : ''); if (k < 1) requestAnimationFrame(step); })(t0);
    co.unobserve(el);
  }), { threshold:.6 });
  $$('[data-count]').forEach(el => co.observe(el));
})();
