(() => {
'use strict';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = n => '$' + (Number.isInteger(n) ? n : n.toFixed(2));
const money2 = n => '$' + n.toFixed(2);
const hasGsap = !!window.gsap;
if (hasGsap) document.documentElement.classList.add('js');

/* ---------- Data (from the live Sleep by Jabal catalogue) ---------- */
const CDN = 'https://cdn.shopify.com/s/files/1/0715/3205/2678/files/';
const img = (c, kind, w = 800) => `${CDN}sleep-by-jabal-${c}-organic-cotton-sateen-${kind}.png?width=${w}`;
const COLORS = [
  { id: 'snow-white', name: 'Snow White', hex: '#F4F2EC', mood: 'Crisp and bright — the classic hotel-fresh bed, warmed by winter lamplight.' },
  { id: 'sandy-beige', name: 'Sandy Beige', hex: '#D8C6AA', mood: 'Soft, sun-warmed neutrals for a calm, grounded room that glows at golden hour.' },
  { id: 'butter-yellow', name: 'Butter Yellow', hex: '#EAD38F', mood: 'A gentle, buttery warmth — like morning light on a slow Sunday.' },
  { id: 'coral-blush', name: 'Coral Blush', hex: '#E4A898', mood: 'A soft, flattering blush that makes the whole room feel kinder.' },
  { id: 'clay-terracotta', name: 'Clay Terracotta', hex: '#B5715A', mood: 'Earthy and enveloping — firelight tones for the longest nights.' },
  { id: 'sage-green', name: 'Sage Green', hex: '#A8B498', mood: 'Quiet, botanical and restorative — a retreat from the festive rush.' },
  { id: 'forest-green', name: 'Forest Green', hex: '#3E5443', mood: 'Deep evergreen — the most festive way to dress a bed without trying.' },
  { id: 'sky-blue', name: 'Sky Blue', hex: '#A9C2D5', mood: 'Airy, coastal and cool — a breath of fresh air for hot sleepers.' },
  { id: 'midnight-blue', name: 'Midnight Blue', hex: '#25314A', mood: 'Moody, hotel-dark and endlessly elegant — made for winter evenings.' }
];
const C = Object.fromEntries(COLORS.map(c => [c.id, c]));

const PIECES = {
  quilt:  { name: 'Quilt Cover', kind: 'bedding-set-bedroom', alt: 'fabric-close-up', note: 'Hidden zip along the base', prices: { Single: 80, Double: 100, Queen: 120, King: 150 } },
  fitted: { name: 'Fitted Sheet', kind: 'fitted-sheet', alt: 'sheet-set-folded', note: '40cm pocket · 50cm Extra Deep', prices: { Single: 60, Double: 70, Queen: 80, King: 90, 'Queen Extra Deep': 85, 'King Extra Deep': 95 } },
  flat:   { name: 'Flat Sheet', kind: 'sheet-set-folded', alt: 'fabric-close-up', note: 'Cut generously to tuck in', prices: { Single: 60, Double: 70, Queen: 80, King: 90 } },
  pillow: { name: 'Pillowcase Pair', kind: 'pillowcase-pair', alt: 'sheet-set-folded', note: '50 × 75cm, envelope closure', prices: { 'One Pair': 40, 'Two Pairs': 80 } }
};
const LOOKS = [
  { id: 'midnight-hotel', name: 'Midnight Hotel', color: 'midnight-blue', file: 'midnight-hotel-midnight-blue' },
  { id: 'sage-retreat', name: 'Sage Retreat', color: 'sage-green', file: 'sage-retreat-sage-green-and-white' },
  { id: 'terracotta-dusk', name: 'Terracotta Dusk', color: 'clay-terracotta', file: 'terracotta-dusk-clay-terracotta' },
  { id: 'coastal-haven', name: 'Coastal Haven', color: 'sky-blue', file: 'coastal-haven-sky-blue' },
  { id: 'evergreen-sanctuary', name: 'Evergreen Sanctuary', color: 'forest-green', file: 'evergreen-sanctuary-forest-green' }
];
const lookImg = (l, w = 800) => `${CDN}sleep-by-jabal-${l.file}-sateen-bedding.png?width=${w}`;

const PRODUCTS = [
  { id: 'quilt', type: 'piece', piece: 'quilt', cat: 'quilt', badge: 'Bestseller', color: 'snow-white' },
  { id: 'fitted', type: 'piece', piece: 'fitted', cat: 'sheets', badge: 'Most reviewed', color: 'sandy-beige' },
  { id: 'midnight-hotel', type: 'look', cat: 'looks', badge: 'Winter pick', gold: true },
  { id: 'pillow', type: 'piece', piece: 'pillow', cat: 'pillow', badge: 'Gift idea', gold: true, color: 'butter-yellow' },
  { id: 'flat', type: 'piece', piece: 'flat', cat: 'sheets', color: 'sage-green' },
  { id: 'evergreen-sanctuary', type: 'look', cat: 'looks', badge: 'Festive' },
  { id: 'terracotta-dusk', type: 'look', cat: 'looks' },
  { id: 'sage-retreat', type: 'look', cat: 'looks' },
  { id: 'coastal-haven', type: 'look', cat: 'looks' }
];
const lookById = id => LOOKS.find(l => l.id === id);
const minPrice = piece => Math.min(...Object.values(PIECES[piece].prices));

/* ---------- Announcement rotator ---------- */
(() => {
  const ps = $$('.announce p'); let i = 0;
  setInterval(() => {
    const cur = ps[i]; cur.classList.remove('is-active'); cur.classList.add('is-out');
    setTimeout(() => cur.classList.remove('is-out'), 700);
    i = (i + 1) % ps.length; ps[i].classList.add('is-active');
  }, 4200);
})();

/* ---------- Mega menu swatches ---------- */
$('#megaSwatches').innerHTML = COLORS.map(c => `<a href="#room" data-room="${c.id}"><i style="background:${c.hex}"></i>${c.name}</a>`).join('');

/* ---------- Product grid ---------- */
const grid = $('#productGrid');
function cardHTML(p) {
  if (p.type === 'look') {
    const l = lookById(p.id);
    return `<article class="pcard" data-cat="${p.cat}">
      <div class="pcard__media" data-quick="${l.id}">
        ${p.badge ? `<span class="pcard__badge ${p.gold ? 'pcard__badge--gold' : ''}">${p.badge}</span>` : ''}
        <img class="main" src="${lookImg(l, 700)}" alt="${l.name} styled bedding" loading="lazy">
        <img class="alt" src="${img(l.color, 'sheet-set-folded', 700)}" alt="" loading="lazy">
        <div class="pcard__quick"><button data-quick="${l.id}">Shop the look</button></div>
      </div>
      <div class="pcard__info">
        <div class="pcard__row"><h3 class="pcard__title">${l.name}</h3><span class="pcard__price">From $40</span></div>
        <p class="pcard__sub">Styled look · ${C[l.color].name}</p>
        <div class="swatches"><span class="sw is-active" style="background:${C[l.color].hex}"></span></div>
      </div></article>`;
  }
  const pc = PIECES[p.piece];
  const def = p.piece === 'pillow' ? 'One Pair' : 'Queen';
  return `<article class="pcard" data-cat="${p.cat}" data-piece="${p.piece}" data-color="${p.color}">
    <div class="pcard__media" data-quick="${p.piece}">
      ${p.badge ? `<span class="pcard__badge ${p.gold ? 'pcard__badge--gold' : ''}">${p.badge}</span>` : ''}
      <img class="main" src="${img(p.color, pc.kind, 700)}" alt="${C[p.color].name} ${pc.name}" loading="lazy">
      <img class="alt" src="${img(p.color, pc.alt, 700)}" alt="" loading="lazy">
      <div class="pcard__quick"><button data-quickadd>Add ${def}</button><button data-quick="${p.piece}">Choose options</button></div>
    </div>
    <div class="pcard__info">
      <div class="pcard__row"><h3 class="pcard__title">Organic Sateen ${pc.name}</h3><span class="pcard__price">From ${money(minPrice(p.piece))}</span></div>
      <p class="pcard__sub">${pc.note}</p>
      <div class="swatches" role="radiogroup" aria-label="Colour">${COLORS.map(c => `<button class="sw ${c.id === p.color ? 'is-active' : ''}" style="background:${c.hex}" data-sw="${c.id}" aria-label="${c.name}" title="${c.name}"></button>`).join('')}</div>
      <p class="pcard__colour">${C[p.color].name} · 9 colours</p>
    </div></article>`;
}
function renderGrid(tab = 'all') {
  let list = PRODUCTS.filter(p => tab === 'all' || p.cat === tab);
  if (tab === 'all') list = list.slice(0, 8);
  grid.innerHTML = list.map(cardHTML).join('');
  if (hasGsap) gsap.fromTo($$('.pcard', grid), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .9, stagger: .07, ease: 'power3.out' });
}
renderGrid();
$('#bsTabs').addEventListener('click', e => {
  const t = e.target.closest('.tab'); if (!t) return;
  $$('.tab').forEach(x => x.classList.toggle('is-active', x === t));
  renderGrid(t.dataset.tab);
});
$$('.piece').forEach(a => a.addEventListener('click', () => {
  const map = { fitted: 'sheets', flat: 'sheets', quilt: 'quilt', pillow: 'pillow' };
  const t = $(`.tab[data-tab="${map[a.dataset.filter]}"]`); t && t.click();
}));
grid.addEventListener('click', e => {
  const sw = e.target.closest('[data-sw]');
  const card = e.target.closest('.pcard');
  if (sw && card) {
    const c = sw.dataset.sw, pc = PIECES[card.dataset.piece];
    card.dataset.color = c;
    $$('.sw', card).forEach(s => s.classList.toggle('is-active', s === sw));
    const main = $('.main', card), alt = $('.alt', card);
    main.style.opacity = 0;
    const nm = new Image(); nm.src = img(c, pc.kind, 700);
    nm.onload = () => { main.src = nm.src; main.style.opacity = ''; };
    alt.src = img(c, pc.alt, 700);
    main.alt = `${C[c].name} ${pc.name}`;
    $('.pcard__colour', card).textContent = `${C[c].name} · 9 colours`;
    return;
  }
  if (e.target.closest('[data-quickadd]') && card) {
    const piece = card.dataset.piece, size = piece === 'pillow' ? 'One Pair' : 'Queen';
    addPiece(piece, card.dataset.color, size, 1);
    return;
  }
  const q = e.target.closest('[data-quick]');
  if (q && card) openQV(q.dataset.quick, card.dataset.color);
});
// hover preview on swatches (desktop)
grid.addEventListener('mouseover', e => {
  const sw = e.target.closest('[data-sw]'); const card = e.target.closest('.pcard');
  if (sw && card && matchMedia('(hover:hover)').matches) $('.pcard__colour', card).textContent = `${C[sw.dataset.sw].name} · 9 colours`;
});
grid.addEventListener('mouseout', e => {
  const card = e.target.closest('.pcard');
  if (card && card.dataset.color && e.target.closest('[data-sw]')) $('.pcard__colour', card).textContent = `${C[card.dataset.color].name} · 9 colours`;
});

/* ---------- Quick view ---------- */
const qv = $('#qv'), overlay = $('#overlay');
const QS = { kind: 'piece', piece: 'quilt', look: null, color: 'snow-white', size: 'Queen', qty: 1 };
function openQV(id, color) {
  const look = lookById(id);
  if (look) { Object.assign(QS, { kind: 'look', look, piece: 'quilt', color: look.color, size: 'Queen', qty: 1 }); }
  else { Object.assign(QS, { kind: 'piece', look: null, piece: id, color: color || 'snow-white', size: id === 'pillow' ? 'One Pair' : 'Queen', qty: 1 }); }
  renderQV(true);
  qv.classList.add('is-open'); qv.setAttribute('aria-hidden', 'false'); overlay.classList.add('is-on');
  lenis && lenis.stop();
  setTimeout(() => $('.qv__close').focus(), 50);
}
function closeQV() { qv.classList.remove('is-open'); qv.setAttribute('aria-hidden', 'true'); if (!cartEl.classList.contains('is-open')) { overlay.classList.remove('is-on'); lenis && lenis.start(); } }
function renderQV(resetImg) {
  const pc = PIECES[QS.piece];
  if (!pc.prices[QS.size]) QS.size = QS.piece === 'pillow' ? 'One Pair' : 'Queen';
  $('#qvEyebrow').textContent = QS.kind === 'look' ? 'Styled look · organic cotton sateen' : '100% organic cotton sateen';
  $('#qvTitle').textContent = QS.kind === 'look' ? QS.look.name : `Organic Sateen ${pc.name}`;
  const price = pc.prices[QS.size] * QS.qty;
  $('#qvPrice').textContent = money(price);
  $('#qvAfter').textContent = money2(price / 4);
  $('#qvColour').textContent = C[QS.color].name;
  $('#qvPieceGroup').style.display = QS.kind === 'look' ? '' : 'none';
  $('#qvPieces').innerHTML = Object.entries(PIECES).map(([k, v]) => `<button data-piece="${k}" class="${k === QS.piece ? 'is-active' : ''}">${v.name}</button>`).join('');
  $('#qvSwatches').innerHTML = (QS.kind === 'look' ? [C[QS.color]] : COLORS).map(c => `<button class="sw ${c.id === QS.color ? 'is-active' : ''}" style="background:${c.hex}" data-c="${c.id}" aria-label="${c.name}" title="${c.name}"></button>`).join('');
  $('#qvSizes').innerHTML = Object.keys(pc.prices).map(s => `<button data-size="${s}" class="${s === QS.size ? 'is-active' : ''}">${s} <span class="muted">· ${money(pc.prices[s])}</span></button>`).join('');
  $('#qvQty').textContent = QS.qty;
  const imgs = QS.kind === 'look'
    ? [lookImg(QS.look, 1000), img(QS.color, 'bedding-set-bedroom', 1000), img(QS.color, pc.kind, 1000), img(QS.color, 'fabric-close-up', 1000)]
    : [img(QS.color, pc.kind, 1000), img(QS.color, 'bedding-set-bedroom', 1000), img(QS.color, pc.alt, 1000), img(QS.color, 'fabric-close-up', 1000)];
  const uniq = [...new Set(imgs)];
  $('#qvThumbs').innerHTML = uniq.map((u, i) => `<button class="${i === 0 ? 'is-active' : ''}" data-img="${u}"><img src="${u.replace('width=1000', 'width=160')}" alt=""></button>`).join('');
  if (resetImg !== false) swapImg($('#qvImg'), uniq[0], `${C[QS.color].name} ${pc.name}`);
}
function swapImg(el, src, alt) { el.style.opacity = 0; const i = new Image(); i.src = src; i.onload = () => { el.src = src; el.alt = alt || ''; el.style.opacity = 1; }; }
qv.addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return;
  if (t.dataset.piece) { QS.piece = t.dataset.piece; renderQV(); }
  else if (t.dataset.c) { QS.color = t.dataset.c; renderQV(); }
  else if (t.dataset.size) { QS.size = t.dataset.size; renderQV(false); }
  else if (t.dataset.q) { QS.qty = Math.max(1, QS.qty + +t.dataset.q); renderQV(false); }
  else if (t.dataset.img) { $$('#qvThumbs button').forEach(b => b.classList.toggle('is-active', b === t)); swapImg($('#qvImg'), t.dataset.img); }
  else if (t.id === 'qvAdd') { addPiece(QS.piece, QS.color, QS.size, QS.qty, QS.look && QS.look.name); closeQV(); }
});
$$('[data-close-qv]').forEach(b => b.addEventListener('click', closeQV));
document.addEventListener('click', e => {
  const q = e.target.closest('[data-quick]');
  if (q && !e.target.closest('#productGrid')) openQV(q.dataset.quick);
});

/* ---------- Cart ---------- */
const cartEl = $('#cart');
let cart = [];
try { cart = JSON.parse(localStorage.getItem('sbj_cart') || '[]'); } catch (_) { cart = []; }
const FREE_SHIP = 99;
const pieceUnits = it => it.bedding ? it.qty * (it.size === 'Two Pairs' ? 2 : 1) : 0;
function totals() {
  const sub = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const units = cart.reduce((s, i) => s + pieceUnits(i), 0);
  const beddingSub = cart.filter(i => i.bedding).reduce((s, i) => s + i.price * i.qty, 0);
  const save = units >= 3 ? beddingSub * 0.10 : 0;
  return { sub, units, save, total: sub - save };
}
function addItem(item) {
  const ex = cart.find(i => i.key === item.key);
  if (ex) ex.qty += item.qty; else cart.push(item);
  saveCart(); renderCart(); openCart();
  const cc = $('#cartCount'); cc.classList.remove('bump'); void cc.offsetWidth; cc.classList.add('bump');
}
function addPiece(piece, color, size, qty = 1, lookName) {
  const pc = PIECES[piece];
  addItem({ key: `${piece}|${color}|${size}`, title: `${pc.name}`, sub: `${lookName ? lookName + ' · ' : ''}${C[color].name} · ${size}`, price: pc.prices[size], qty, img: img(color, pc.kind, 300), bedding: true, size, color });
}
function saveCart() { try { localStorage.setItem('sbj_cart', JSON.stringify(cart)); } catch (_) {} }
function renderCart() {
  const t = totals();
  const count = cart.reduce((s, i) => s + i.qty, 0);
  $('#cartCount').textContent = count; $('#cartHeadCount').textContent = `(${count})`;
  $('#cartItems').innerHTML = cart.map((i, idx) => `<li class="citem">
      <img src="${i.img}" alt="">
      <div><h4>${i.title}</h4><small>${i.sub}</small>
        <div class="qty"><button data-ci="${idx}" data-d="-1" aria-label="Less">−</button><span>${i.qty}</span><button data-ci="${idx}" data-d="1" aria-label="More">+</button></div></div>
      <div class="citem__right"><span>${i.price === 0 ? 'Free' : money2(i.price * i.qty)}</span><button class="citem__rm" data-rm="${idx}">Remove</button></div>
    </li>`).join('');
  $('#cartEmpty').classList.toggle('is-on', !cart.length);
  const left = Math.max(0, FREE_SHIP - t.total);
  $('#shipText').innerHTML = left > 0 ? `You're <b>${money2(left)}</b> away from <b>free shipping</b>` : `✦ You've unlocked <b>free shipping</b>`;
  $('#shipBar').style.width = Math.min(100, (t.total / FREE_SHIP) * 100) + '%';
  const ms = $('#bundleMs');
  ms.textContent = t.units >= 3 ? '10% bundle saving applied' : `10% off · ${3 - t.units} more piece${3 - t.units === 1 ? '' : 's'}`;
  ms.classList.toggle('done', t.units >= 3);
  ms.previousElementSibling.classList.toggle('done', left === 0 && cart.length > 0);
  $('#cartSub').textContent = money2(t.sub);
  $('#cartSave').textContent = '−' + money2(t.save);
  $('#cartSaveRow').classList.toggle('is-on', t.save > 0);
  $('#cartTotal').textContent = money2(t.total);
  $('#checkoutBtn').disabled = !cart.length;
  renderUpsells();
}
function renderUpsells() {
  const last = [...cart].reverse().find(i => i.color);
  const col = last ? last.color : 'snow-white';
  const has = k => cart.some(i => i.key.startsWith(k));
  const list = [];
  if (!has(`pillow|${col}`)) list.push({ id: 'u-pillow', t: 'Pillowcase Pair', s: `${C[col].name} · $40`, img: img(col, 'pillowcase-pair', 320), add: () => addPiece('pillow', col, 'One Pair') });
  if (!has('fitted|')) list.push({ id: 'u-fitted', t: 'Fitted Sheet', s: `${C[col].name} · Queen $80`, img: img(col, 'fitted-sheet', 320), add: () => addPiece('fitted', col, 'Queen') });
  if (!has('quilt|')) list.push({ id: 'u-quilt', t: 'Quilt Cover', s: `${C[col].name} · Queen $120`, img: img(col, 'bedding-set-bedroom', 320), add: () => addPiece('quilt', col, 'Queen') });
  if (!has('giftcard')) list.push({ id: 'u-gc', t: 'Gift Card', s: 'From $50 · Instant delivery', img: `${CDN}sleep-by-jabal-gift-card-350.jpg?width=320`, add: () => addItem({ key: 'giftcard|50', title: 'Digital Gift Card', sub: '$50 · emailed instantly', price: 50, qty: 1, img: `${CDN}sleep-by-jabal-gift-card-350.jpg?width=300` }) });
  if (!has('swatch')) list.push({ id: 'u-sw', t: 'Fabric Swatch', s: 'Complimentary · All 9 colours', img: `${CDN}sleep-by-jabal-complimentary-fabric-swatches-all-nine-colours.png?width=320`, add: () => addItem({ key: 'swatch', title: 'Fabric Swatch Set', sub: 'All nine colours', price: 0, qty: 1, img: `${CDN}sleep-by-jabal-complimentary-fabric-swatches-all-nine-colours.png?width=300` }) });
  upsellFns = Object.fromEntries(list.map(u => [u.id, u.add]));
  $('#upsells').innerHTML = list.map(u => `<div class="ups"><div class="ups__img"><img src="${u.img}" alt="" loading="lazy"></div><h5>${u.t}</h5><p>${u.s}</p><button data-ups="${u.id}">+ Add</button></div>`).join('');
}
let upsellFns = {};
cartEl.addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return;
  if (t.dataset.ups) { upsellFns[t.dataset.ups](); toast('Added to your bag'); }
  else if (t.dataset.rm != null) { cart.splice(+t.dataset.rm, 1); saveCart(); renderCart(); }
  else if (t.dataset.ci != null) { const it = cart[+t.dataset.ci]; it.qty += +t.dataset.d; if (it.qty < 1) cart.splice(+t.dataset.ci, 1); saveCart(); renderCart(); }
  else if (t.id === 'checkoutBtn') toast('Demo checkout — connects to Shopify checkout on build');
});
function openCart() { cartEl.classList.add('is-open'); cartEl.setAttribute('aria-hidden', 'false'); overlay.classList.add('is-on'); lenis && lenis.stop(); }
function closeCart() { cartEl.classList.remove('is-open'); cartEl.setAttribute('aria-hidden', 'true'); if (!qv.classList.contains('is-open')) { overlay.classList.remove('is-on'); lenis && lenis.start(); } }
$$('[data-open-cart]').forEach(b => b.addEventListener('click', openCart));
$$('[data-close-cart]').forEach(b => b.addEventListener('click', closeCart));
overlay.addEventListener('click', () => { closeCart(); closeQV(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); closeQV(); closeMenu(); } });

let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-on'), 2600); }

/* ---------- Mobile menu ---------- */
const mm = $('#mmenu');
function closeMenu() { mm.classList.remove('is-open'); mm.setAttribute('aria-hidden', 'true'); }
$$('[data-open-menu]').forEach(b => b.addEventListener('click', () => { mm.classList.add('is-open'); mm.setAttribute('aria-hidden', 'false'); }));
$$('[data-close-menu]').forEach(b => b.addEventListener('click', closeMenu));

/* ---------- Gift edit ---------- */
let gcAmt = 50;
$('#gcAmounts').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('#gcAmounts button').forEach(x => x.classList.toggle('is-active', x === b));
  gcAmt = parseInt(b.textContent.replace('$', ''), 10); $('#gcPrice').textContent = '$' + gcAmt;
});
document.addEventListener('click', e => {
  const g = e.target.closest('[data-gift]'); if (!g) return;
  const k = g.dataset.gift;
  if (k === 'card') addItem({ key: `giftcard|${gcAmt}`, title: 'Digital Gift Card', sub: `$${gcAmt} · emailed instantly`, price: gcAmt, qty: 1, img: `${CDN}sleep-by-jabal-gift-card-350.jpg?width=300` });
  else if (k === 'pillow') openQV('pillow', 'butter-yellow');
  else if (k === 'complete') { presetBuilder(); scrollToEl('#builder'); }
});

/* countdown to Christmas delivery cut-off (AEDT) */
(() => {
  const end = new Date('2026-12-17T23:59:59+11:00').getTime();
  const els = { d: $('[data-cd="d"]'), h: $('[data-cd="h"]'), m: $('[data-cd="m"]'), s: $('[data-cd="s"]') };
  const pad = n => String(n).padStart(2, '0');
  const tick = () => {
    let ms = Math.max(0, end - Date.now());
    const d = Math.floor(ms / 864e5); ms -= d * 864e5;
    const h = Math.floor(ms / 36e5); ms -= h * 36e5;
    const m = Math.floor(ms / 6e4); const s = Math.floor((ms - m * 6e4) / 1000);
    els.d.textContent = pad(d); els.h.textContent = pad(h); els.m.textContent = pad(m); els.s.textContent = pad(s);
  };
  tick(); setInterval(tick, 1000);
})();

/* ---------- Room colour selector ---------- */
const frame = $('#roomFrame');
frame.innerHTML = COLORS.map((c, i) => `<img src="${i === 0 ? img(c.id, 'bedding-set-bedroom', 1200) : ''}" data-src="${img(c.id, 'bedding-set-bedroom', 1200)}" alt="Bedroom dressed in ${c.name} organic cotton sateen" class="${i === 0 ? 'is-active' : ''}">`).join('');
$('#roomSwatches').innerHTML = COLORS.map((c, i) => `<button class="rsw ${i === 0 ? 'is-active' : ''}" style="background:${c.hex}" data-room="${c.id}" role="radio" aria-checked="${i === 0}" aria-label="${c.name}"><span>${c.name}</span></button>`).join('');
let roomColor = 'snow-white';
function setRoom(id) {
  roomColor = id; const i = COLORS.findIndex(c => c.id === id);
  $$('#roomFrame img').forEach((im, k) => { if (k === i && !im.getAttribute('src')) im.src = im.dataset.src; im.classList.toggle('is-active', k === i); });
  $$('.rsw').forEach(b => { const on = b.dataset.room === id; b.classList.toggle('is-active', on); b.setAttribute('aria-checked', on); });
  $('#roomIndex').textContent = String(i + 1).padStart(2, '0');
  $('#roomName').textContent = C[id].name; $('#roomMood').textContent = C[id].mood;
  $('#roomShop').textContent = `Shop ${C[id].name}`;
  if (hasGsap) gsap.fromTo('#roomName,#roomMood', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .6, stagger: .06, ease: 'power3.out' });
}
setRoom('snow-white');
$('#roomSwatches').addEventListener('click', e => { const b = e.target.closest('[data-room]'); b && setRoom(b.dataset.room); });
// preload remaining room images after load
window.addEventListener('load', () => setTimeout(() => $$('#roomFrame img').forEach(im => { if (!im.getAttribute('src')) im.src = im.dataset.src; }), 1500));
$('#roomShop').addEventListener('click', () => openQV('quilt', roomColor));
$('#roomSwatch').addEventListener('click', () => { addItem({ key: 'swatch', title: 'Fabric Swatch Set', sub: 'All nine colours', price: 0, qty: 1, img: `${CDN}sleep-by-jabal-complimentary-fabric-swatches-all-nine-colours.png?width=300` }); });
$('#megaSwatches').addEventListener('click', e => { const a = e.target.closest('[data-room]'); if (a) setRoom(a.dataset.room); });

/* ---------- Bundle builder ---------- */
const B = {
  size: 'Queen', deep: false, step: 1,
  pieces: {
    quilt: { on: true, color: 'sandy-beige' },
    fitted: { on: true, color: 'snow-white' },
    flat: { on: false, color: 'snow-white' },
    pillow: { on: true, color: 'sandy-beige', opt: 'Two Pairs' }
  }
};
const ORDER = ['fitted', 'flat', 'quilt', 'pillow'];
function bSize(piece) {
  if (piece === 'pillow') return B.pieces.pillow.opt;
  if (piece === 'fitted' && B.deep && (B.size === 'Queen' || B.size === 'King')) return `${B.size} Extra Deep`;
  return B.size;
}
const bPrice = p => PIECES[p].prices[bSize(p)];
function renderBuilderPieces() {
  $('#bPieces').innerHTML = ORDER.map(k => {
    const p = B.pieces[k], pc = PIECES[k];
    return `<div class="bpiece ${p.on ? 'is-on' : ''}" data-bp="${k}">
      <div class="bpiece__img"><img src="${img(p.color, pc.kind, 200)}" alt=""></div>
      <div>
        <h4>${pc.name} <small>${bSize(k)} · ${money(bPrice(k))}</small></h4>
        <div class="swatches">${COLORS.map(c => `<button class="sw ${c.id === p.color ? 'is-active' : ''}" style="background:${c.hex}" data-bc="${c.id}" aria-label="${c.name}" title="${c.name}"></button>`).join('')}</div>
        ${k === 'pillow' ? `<div class="bpiece__opts">${['One Pair', 'Two Pairs'].map(o => `<button data-po="${o}" class="${p.opt === o ? 'is-active' : ''}">${o}</button>`).join('')}</div>` : ''}
      </div>
      <button class="add-toggle" data-bt aria-label="${p.on ? 'Remove' : 'Add'} ${pc.name}" aria-pressed="${p.on}">+</button>
    </div>`;
  }).join('');
}
function bUnits() { return ORDER.reduce((s, k) => s + (B.pieces[k].on ? (k === 'pillow' && B.pieces.pillow.opt === 'Two Pairs' ? 2 : 1) : 0), 0); }
function renderBuilderSummary() {
  const on = ORDER.filter(k => B.pieces[k].on);
  const sub = on.reduce((s, k) => s + bPrice(k), 0);
  const units = bUnits();
  const save = units >= 3 ? sub * 0.10 : 0;
  $('#bSub').textContent = money2(sub); $('#bSave').textContent = '−' + money2(save); $('#bTotal').textContent = money2(sub - save);
  $('#bProgress').style.width = Math.min(100, units / 3 * 100) + '%';
  $('#bProgressText').innerHTML = units >= 3 ? `✦ <b>10% bundle saving unlocked</b> — you save ${money2(save)}` : `Add ${3 - units} more piece${3 - units === 1 ? '' : 's'} to unlock <b>10% off</b>`;
  $('#bAdd').disabled = !on.length;
  $('#bAdd').textContent = on.length ? `Add bundle to cart · ${money2(sub - save)}` : 'Add pieces to begin';
  $('#bpCap').textContent = `${B.size}${B.deep ? ' Extra Deep' : ''} · ${units} piece${units === 1 ? '' : 's'}`;
  const set = (id, k) => { const el = $(id); el.classList.toggle('on', B.pieces[k].on); if (B.pieces[k].on) el.style.fill = C[B.pieces[k].color].hex; else el.style.fill = ''; };
  set('#bpFitted', 'fitted'); set('#bpFlat', 'flat'); set('#bpQuilt', 'quilt'); set('#bpPillowA', 'pillow'); set('#bpPillowB', 'pillow');
  $('#reviewList').innerHTML = on.map(k => `<li><i style="background:${C[B.pieces[k].color].hex}"></i><span>${PIECES[k].name}<small>${C[B.pieces[k].color].name} · ${bSize(k)}</small></span><b>${money(bPrice(k))}</b></li>`).join('') || '<li class="muted">No pieces yet — head back and add a few.</li>';
  $('#deepToggle').classList.toggle('is-disabled', !(B.size === 'Queen' || B.size === 'King'));
}
function goStep(n) {
  B.step = n;
  $$('.step').forEach(s => s.classList.toggle('is-active', +s.dataset.step === n));
  $$('#stepsNav li').forEach(li => { li.classList.toggle('is-active', +li.dataset.step === n); li.classList.toggle('is-done', +li.dataset.step < n); });
}
$('#sizeGrid').addEventListener('click', e => {
  const b = e.target.closest('[data-size]'); if (!b) return;
  B.size = b.dataset.size; $$('#sizeGrid button').forEach(x => x.classList.toggle('is-active', x === b));
  if (!(B.size === 'Queen' || B.size === 'King')) { B.deep = false; $('#deepInput').checked = false; }
  renderBuilderPieces(); renderBuilderSummary();
});
$('#deepInput').addEventListener('change', e => { B.deep = e.target.checked; renderBuilderPieces(); renderBuilderSummary(); });
$('#bPieces').addEventListener('click', e => {
  const row = e.target.closest('[data-bp]'); if (!row) return;
  const k = row.dataset.bp, p = B.pieces[k];
  const c = e.target.closest('[data-bc]'), po = e.target.closest('[data-po]');
  if (c) { p.color = c.dataset.bc; p.on = true; }
  else if (po) { p.opt = po.dataset.po; p.on = true; }
  else if (e.target.closest('[data-bt]')) p.on = !p.on;
  else return;
  renderBuilderPieces(); renderBuilderSummary();
});
$$('[data-next]').forEach(b => b.addEventListener('click', () => goStep(+b.dataset.next)));
$$('#stepsNav li').forEach(li => li.addEventListener('click', () => goStep(+li.dataset.step)));
$('#bAdd').addEventListener('click', () => {
  ORDER.filter(k => B.pieces[k].on).forEach(k => {
    const pc = PIECES[k], p = B.pieces[k], size = bSize(k);
    const ex = cart.find(i => i.key === `${k}|${p.color}|${size}`);
    if (ex) ex.qty++; else cart.push({ key: `${k}|${p.color}|${size}`, title: pc.name, sub: `Bundle · ${C[p.color].name} · ${size}`, price: pc.prices[size], qty: 1, img: img(p.color, pc.kind, 300), bedding: true, size, color: p.color });
  });
  $('#cartGift').checked = $('#giftWrap').checked;
  saveCart(); renderCart(); openCart(); toast('Your bundle is in the bag ✦');
});
function presetBuilder() {
  B.size = 'Queen'; B.deep = false;
  ORDER.forEach(k => { B.pieces[k].on = true; B.pieces[k].color = 'sandy-beige'; });
  B.pieces.pillow.opt = 'Two Pairs';
  $$('#sizeGrid button').forEach(x => x.classList.toggle('is-active', x.dataset.size === 'Queen'));
  renderBuilderPieces(); renderBuilderSummary(); goStep(2);
}
renderBuilderPieces(); renderBuilderSummary();

/* ---------- Newsletter ---------- */
$('#newsForm').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); toast('Welcome — your $10 code is on its way ✦'); });

/* ---------- Smooth scroll (Lenis) ---------- */
let lenis = null;
if (window.Lenis && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  if (hasGsap) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
  else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
}
function scrollToEl(sel) {
  const el = $(sel); if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -70 }); else el.scrollIntoView({ behavior: 'smooth' });
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const id = a.getAttribute('href'); if (id.length < 2) return;
  e.preventDefault(); closeMenu(); if (a.closest('.cart')) closeCart();
  scrollToEl(id);
});

/* ---------- Header state ---------- */
const header = $('#header'), hero = $('#hero');
let lastY = 0;
function onScroll() {
  const y = window.scrollY, hh = hero.offsetHeight - 120;
  header.classList.toggle('is-hero', y < hh);
  header.classList.toggle('is-scrolled', y > 24);
  header.classList.toggle('is-hidden', y > hh && y > lastY + 4 && !document.querySelector('.has-mega:hover'));
  if (y < lastY - 4) header.classList.remove('is-hidden');
  lastY = y;
}
window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* ---------- Ambient canvases ---------- */
function ambient(canvas, opts) {
  if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d'); let w, h, parts = [], visible = true;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const resize = () => { w = canvas.clientWidth; h = canvas.clientHeight; canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  resize(); window.addEventListener('resize', resize);
  for (let i = 0; i < opts.count; i++) parts.push(opts.make(Math.random() * 1, true));
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(canvas);
  const loop = t => {
    if (visible) { ctx.clearRect(0, 0, w, h); parts.forEach((p, i) => { opts.step(p, t, w, h); if (p.dead) parts[i] = opts.make(); opts.draw(ctx, p, t, w, h); }); }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
// hero: drifting warm bokeh + a few slow snow specks
ambient($('#heroGlow'), {
  count: window.innerWidth < 700 ? 22 : 46,
  make: (r, init) => {
    const snow = Math.random() < .55;
    return { snow, x: Math.random(), y: init ? Math.random() : (snow ? -0.05 : 1.05), r: snow ? 1 + Math.random() * 1.8 : 8 + Math.random() * 26, v: snow ? .00025 + Math.random() * .0004 : .00008 + Math.random() * .00015, a: snow ? .25 + Math.random() * .35 : .04 + Math.random() * .08, ph: Math.random() * 6.28 };
  },
  step: (p) => { p.y += p.snow ? p.v : -p.v; p.x += Math.sin(p.ph += .006) * .0003; if (p.y > 1.08 || p.y < -0.1) p.dead = true; },
  draw: (ctx, p, t, w, h) => {
    const x = p.x * w, y = p.y * h;
    if (p.snow) { ctx.fillStyle = `rgba(255,246,230,${p.a})`; ctx.beginPath(); ctx.arc(x, y, p.r, 0, 6.283); ctx.fill(); return; }
    const g = ctx.createRadialGradient(x, y, 0, x, y, p.r); g.addColorStop(0, `rgba(255,200,130,${p.a})`); g.addColorStop(1, 'rgba(255,200,130,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, p.r, 0, 6.283); ctx.fill();
  }
});
// gift: twinkling champagne sparkles
ambient($('#giftSparkle'), {
  count: 60,
  make: () => ({ x: Math.random(), y: Math.random(), r: .6 + Math.random() * 1.6, ph: Math.random() * 6.28, sp: .01 + Math.random() * .02 }),
  step: p => { p.ph += p.sp; p.y -= .00005; if (p.y < 0) p.y = 1; },
  draw: (ctx, p, t, w, h) => { const a = (Math.sin(p.ph) + 1) / 2 * .7; ctx.fillStyle = `rgba(230,205,160,${a})`; ctx.beginPath(); ctx.arc(p.x * w, p.y * h, p.r, 0, 6.283); ctx.fill(); }
});

/* ---------- Magnetic buttons ---------- */
if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
  $$('.magnetic').forEach(b => {
    b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
    b.addEventListener('mouseleave', () => { b.style.transform = ''; });
  });
}

/* ---------- GSAP animations ---------- */
if (hasGsap) {
  gsap.registerPlugin(ScrollTrigger);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // hero intro
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('.hero__title .line > span', { yPercent: 110, duration: 1.5, stagger: .12 }, .25)
    .from('.hero__eyebrow', { opacity: 0, y: 14, duration: 1 }, .2)
    .from('.hero__sub, .hero__ctas, .hero__trust', { opacity: 0, y: 24, duration: 1.2, stagger: .1 }, .75)
    .from('.hero__card', { opacity: 0, x: 40, duration: 1.3 }, 1)
    .from('.header__inner > *', { opacity: 0, y: -12, duration: 1, stagger: .08 }, .1);

  if (!reduce) {
    gsap.to('.hero__media', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero__content, .hero__card', { y: 60, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: '55% top', scrub: true } });
    $$('[data-parallax]').forEach(el => {
      const amt = parseFloat(el.dataset.parallax) * 100;
      gsap.fromTo(el, { yPercent: -amt / 2 }, { yPercent: amt / 2, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    $$('[data-parallax-img]').forEach(el => gsap.fromTo(el, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
  }

  ScrollTrigger.batch('.reveal', { start: 'top 88%', once: true, onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 1.2, stagger: .1, ease: 'expo.out' }) });
  $$('.reveal-img').forEach(el => gsap.to(el, { clipPath: 'inset(0% 0 0% 0)', duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } }));

  // headings: soft word rise
  $$('.section .h2').forEach(h => {
    if (h.closest('.reveal') || h.classList.contains('split-words')) return;
    gsap.from(h, { opacity: 0, y: 30, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
  });
  $$('.split-words').forEach(h => {
    h.innerHTML = h.innerHTML.replace(/(<em>|<\/em>)|([^\s<>]+)/g, (m, tag, word) => tag ? tag : `<span class="line" style="display:inline-block"><span>${word}</span></span>`);
    gsap.from($$('.line > span', h), { yPercent: 110, duration: 1.2, stagger: .05, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 85%', once: true } });
  });

  // counters
  $$('[data-count]').forEach(el => {
    const end = parseFloat(el.dataset.count), dec = el.dataset.count.includes('.') ? 1 : 0, o = { v: 0 };
    gsap.to(o, { v: end, duration: 2, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true }, onUpdate: () => { el.textContent = o.v.toFixed(dec); } });
  });
  ScrollTrigger.create({ trigger: '.pricing', start: 'top 85%', once: true, onEnter: () => $('.pricing').classList.add('is-in') });


  window.addEventListener('load', () => ScrollTrigger.refresh());
} else {
  $$('[data-count]').forEach(el => { el.textContent = el.dataset.count; });
  $('.pricing').classList.add('is-in');
}

renderCart();
})();
