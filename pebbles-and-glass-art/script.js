const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = n => '$' + n, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const C = { pink: ['Pink', '#ff4fae'], red: ['Red', '#e01840'], blue: ['Blue', '#1fa6ee'], cream: ['Cream', '#f6e3ad'], coral: ['Coral', '#ff6a4d'], lilac: ['Lilac', '#a67df5'] };

/* sample catalogue: the photos are the real pieces, names and prices are to be confirmed */
const P = [
  { id: 'orchid', type: 'Hanging planters', name: 'Orchid Spill', price: 58, img: 'planter-pink', op: '20% 30%', line: 'Pink flowers, clay pot', text: 'Emerald trails spilling over a small clay pot, with glassy pink flowers and a tuft of moss on top.', c: 'pink' },
  { id: 'ruby', type: 'Hanging planters', name: 'Ruby Trail', price: 58, img: 'planter-red', op: '62% 50%', line: 'Red flowers, black pot', text: 'Deep green trails with bright red flowers. The black pot disappears, so the beads do all the talking.', c: 'red' },
  { id: 'sky', type: 'Hanging planters', name: 'Sky Cascade', price: 64, img: 'planter-blue', op: '40% 60%', line: 'Blue flowers, sky blue pot', text: 'The fullest of the planters. Blue flowers all the way down the trails, on a soft blue pot and cord.', c: 'blue' },
  { id: 'ivory', type: 'Hanging planters', name: 'Ivory Fall', price: 62, img: 'planter-cream', op: '50% 60%', line: 'Cream flowers, black pot', text: 'Dark green trails with cream flowers that look lit from inside when the sun is low.', c: 'cream' },
  { id: 'coral', type: 'Hanging strands', name: 'Coral Spiral', price: 46, img: 'strand-coral', op: '45% 40%', line: 'Coral beads on spiral wire', text: 'Coral and rose beads wound around a spiral that turns slowly in a breeze.' },
  { id: 'green', type: 'Hanging planters', name: 'Evergreen', price: 48, img: 'strand-green', op: '50% 40%', line: 'All green, no flowers', text: 'Just trails, in every green from bottle to jade. An easy one for a shelf, a porch or a small window.' },
  { id: 'posy', type: 'Bouquets', name: 'Market Posy', price: 42, img: 'posy', fit: 1, line: 'Seven bead stems in a pot', text: 'A ready-made bunch of seven stems in mixed colors, for when you want to skip the choosing.' },
  { id: 'gold', type: 'Dot art', name: 'Gold Mandala', price: 85, img: 'mandala', dark: 1, line: 'Gold, white and yellow on black', text: 'Raised dots in gold, white and yellow, worked outward from the centre of a black disc.' }
];
const ADD = {
  hook: { id: 'hook', name: 'Swivel ceiling hook', price: 9, line: 'Lets your piece turn on its own', svg: '<path d="M12 2v5M8 2h8M12 7a2 2 0 0 1 0 4v2a4 4 0 1 1-4 4" />' },
  chain: { id: 'chain', name: 'Extra 12 inch chain', price: 8, line: 'For high ceilings', svg: '<rect x="9.5" y="1.5" width="5" height="8" rx="2.5"/><path d="M12 7v6"/><rect x="9.5" y="11" width="5" height="8" rx="2.5"/><path d="M12 17v5"/>' },
  sun: { id: 'sun', name: 'Mini suncatcher', price: 18, line: 'Leftover beads, one small strand', svg: '<path d="M12 1v5"/><circle cx="12" cy="8.5" r="2.5"/><circle cx="12" cy="13.5" r="2"/><path d="m12 16 3 3.500-3 3.500-3-3.500z"/>' }
};
for (const k in ADD) ADD[k].svg = ADD[k].svg.replace(/\.500/g, '.5');
const FREE = 100, find = id => P.find(p => p.id === id) || ADD[id];
const thumb = p => p.img ? `<img src="${p.shot || `img/${p.img}.webp`}" alt="" ${p.op ? `style="object-position:${p.op}"` : ''}>` : p.shot ? `<img src="${p.shot}" alt="">` : `<span class="thumb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${p.svg || ''}</svg></span>`;

/* ---------- cart ---------- */
let cart = [], gift = false, opener = null; const KEY = 'pga-cart';
try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { cart = []; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) { } };
const has = id => cart.some(l => l.id === id);
const sub = () => cart.reduce((n, l) => n + l.price * l.q, 0);
function add(id, extra) {
  const p = extra || find(id), old = cart.find(l => l.id === id);
  if (old) { if (old.many) old.q++; } else cart.push({ id: p.id, name: p.name, price: p.price, line: p.line, img: p.img, shot: p.shot, op: p.op, q: 1, many: !!ADD[id] });
  sync(); const b = $('.cart-btn'); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
}
function picks() {
  const list = [], planter = cart.some(l => (find(l.id) || {}).type === 'Hanging planters' || l.id === 'coral'), bq = cart.some(l => l.id.startsWith('bq') || l.id === 'posy'), put = (id, why) => { if (!has(id) && !list.some(x => x.p.id === id)) list.push({ p: find(id), why }); };
  if (!cart.length) { put('orchid', 'Pink flowers, clay pot'); put('coral', 'Turns in the breeze'); put('posy', 'Ready to gift'); return ['A good place to start', list]; }
  if (planter) { put('hook', 'Lets your planter turn on its own'); put('chain', 'For high ceilings'); }
  if (bq) put('sun', 'Hang it in the same window');
  if (cart.some(l => l.id === 'gold')) put('green', 'Quiet green beside the gold');
  put('sun', 'Made from the same beads'); put('coral', 'Pairs well with green'); put('posy', 'For the table below'); put('orchid', 'The pink planter');
  return [planter ? 'To go with your planter' : 'Goes well with it', list.slice(0, 3)];
}
function sync() {
  save(); const n = cart.reduce((a, l) => a + l.q, 0), t = sub(), left = FREE - t;
  $('#cartCount').textContent = n; $('.cart-btn').setAttribute('aria-label', `Open cart, ${n} item${n === 1 ? '' : 's'}`);
  $('#shipMsg').textContent = !n ? `Free US shipping from ${money(FREE)}` : left > 0 ? `${money(left)} more for free US shipping` : 'Shipping is on us';
  const on = Math.min(14, Math.floor(t / FREE * 14)); $$('#strand i').forEach((b, i) => b.classList.toggle('on', i < on));
  $('#lines').innerHTML = n ? cart.map(l => { const p = Object.assign({}, find(l.id), l); return `<li>${thumb(p)}<div><strong>${l.name}</strong><small>${l.line}</small>${l.many ? `<span class="qty"><button data-q="-1" data-id="${l.id}" aria-label="One less">&#8722;</button><span>${l.q}</span><button data-q="1" data-id="${l.id}" aria-label="One more">+</button></span>` : ''}<button class="rm" data-rm="${l.id}" aria-label="Remove ${l.name}">Remove</button></div><b>${money(l.price * l.q)}</b></li>`; }).join('') : '<li class="none"><strong>Nothing hanging here yet</strong><small>Pick a piece below, or build a bouquet of your own.</small></li>';
  const [title, list] = picks(); $('#upTitle').textContent = title; $('.up').hidden = !list.length;
  $('#ups').innerHTML = list.map(({ p, why }) => `<li>${thumb(p)}<div><strong>${p.name}</strong><small>${why}</small></div><button data-up="${p.id}" aria-label="Add ${p.name} for ${money(p.price)}">Add ${money(p.price)}</button></li>`).join('');
  $('#gift').hidden = !n; if (!n) gift = $('#giftOn').checked = false;
  $('#cartTotal').textContent = money(t + (gift ? 6 : 0)); $('#checkout').disabled = !n;
  $$('[data-add]').forEach(b => { const i = has(b.dataset.add); b.classList.toggle('in', i); b.textContent = i ? 'In your cart' : 'Add to cart'; });
  heroBtn();
}
$('#strand').innerHTML = '<i></i>'.repeat(14);
const drawer = $('#cart'), veil = $('#veil');
function openCart(from) { opener = from || document.activeElement; $('#coHint').textContent = 'Shipping is worked out at checkout.'; drawer.inert = false; drawer.classList.add('on'); veil.classList.add('on'); document.body.classList.add('lock'); $('.x', drawer).focus({ preventScroll: true }); bar(); }
function closeCart() { if (!drawer.classList.contains('on')) return; drawer.classList.remove('on'); veil.classList.remove('on'); document.body.classList.remove('lock'); if (opener && opener.isConnected) opener.focus({ preventScroll: true }); drawer.inert = true; bar(); }
veil.onclick = closeCart;
addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeCart(); menu(false); }
  if (e.key === 'Tab' && drawer.classList.contains('on')) { const f = $$('button,input,textarea', drawer).filter(x => !x.disabled && x.offsetParent), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
});
drawer.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if ('cartClose' in d) closeCart();
  if (d.rm) { cart = cart.filter(l => l.id !== d.rm); sync(); $('.x', drawer).focus(); }
  if (d.q) { const l = cart.find(x => x.id === d.id); l.q += +d.q; if (l.q < 1) cart = cart.filter(x => x !== l); sync(); ($(`[data-q="${d.q}"][data-id="${d.id}"]`, drawer) || $('.x', drawer)).focus(); }
  if (d.up) { add(d.up); toast(`${find(d.up).name} added`); $('.x', drawer).focus({ preventScroll: true }); }
});
$('#giftOn').onchange = e => { gift = e.target.checked; $('#giftNote').hidden = !gift; if (gift) $('#giftNote').focus(); sync(); };
$('#checkout').onclick = () => { $('#coHint').textContent = 'This is a design preview. Secure checkout opens here on the live store.'; };
$$('[data-cart-open]').forEach(b => b.onclick = () => openCart(b));
let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2400); }

/* ---------- shop ---------- */
$('#grid').innerHTML = P.map(p => `<li class="item" data-type="${p.type}"><button class="pic ${p.dark ? 'dark fit' : ''}" data-view="${p.id}" aria-label="Look closer at ${p.name}"><img src="img/${p.img}.webp" alt="${p.name}: ${p.line}" loading="lazy" style="--op:${p.op || '50% 50%'}">${p.type === 'Bouquets' ? '' : '<span>One made</span>'}</button><div class="tag-row"><h3><button data-view="${p.id}">${p.name}</button></h3><b>${money(p.price)}</b></div><p>${p.line}</p><button class="add" data-add="${p.id}">Add to cart</button></li>`).join('');
const types = ['Everything', ...new Set(P.map(p => p.type))];
$('#chips').innerHTML = types.map((t, i) => `<button aria-pressed="${!i}">${t}</button>`).join('');
$('#chips').onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('#chips button').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.item').forEach(i => i.hidden = b.textContent !== types[0] && i.dataset.type !== b.textContent); };
$('#barFrom').textContent = money(Math.min(...P.map(p => p.price)));
document.addEventListener('click', e => {
  const a = e.target.closest('[data-add]'); if (a) { if (!has(a.dataset.add)) add(a.dataset.add); if (view.open) view.close(); openCart(a); }
  const v = e.target.closest('[data-view]'); if (v) look(v.dataset.view);
});
const view = $('#view');
function look(id) {
  const p = find(id);
  view.innerHTML = `<button class="x" aria-label="Close">&#215;</button><div class="pic ${p.dark ? 'dark fit' : ''}"><img src="img/${p.img}.webp" alt="${p.name}" style="--op:${p.op || '50% 50%'}"></div><div class="info"><h2 id="vName">${p.name}</h2><p class="price">${money(p.price)}</p><p>${p.text}</p><dl><div><dt>Style</dt><dd>${p.line}</dd></div><div><dt>Made</dt><dd>By hand, ${p.type === 'Bouquets' ? 'to order' : 'one only'}</dd></div><div><dt>Ships</dt><dd>Wrapped and boxed, free from ${money(FREE)}</dd></div></dl><button class="btn full" data-add="${p.id}">Add to cart</button><button class="link" data-ask="${p.id}">Ask for it in other colors</button></div>`;
  view.showModal(); sync();
}
view.onclick = e => { if (e.target === view || e.target.closest('.x')) view.close(); const a = e.target.closest('[data-ask]'); if (a) { const p = find(a.dataset.ask); view.close(); ask({ 'Hanging planters': 'Hanging planter', 'Hanging strands': 'Hanging strand', Bouquets: 'Bouquet' }[p.type] || p.type, `Like ${p.name}, but in `); } };

/* ---------- swatches ---------- */
function swatches(el, items, pick, first) { items.forEach(([key, name, hex]) => { const b = document.createElement('button'); b.type = 'button'; b.style.setProperty('--c', hex); b.setAttribute('aria-label', name); b.title = name; b.setAttribute('aria-pressed', key === first); b.onclick = () => { $$('button', el).forEach(x => x.setAttribute('aria-pressed', x === b)); pick(key, hex, name); }; el.append(b); }); }

/* ---------- hero ---------- */
let H = null, heroId = 'orchid';
function heroBtn() { const p = find(heroId); $('#htName').textContent = p.name; $('#htPrice').textContent = money(p.price); $('#htAdd').textContent = has(heroId) ? 'In your cart' : 'Add to cart'; }
swatches($('#heroSw'), ['pink', 'red', 'blue', 'cream'].map(k => [k, C[k][0], C[k][1]]), k => { heroId = P.find(p => p.c === k).id; heroBtn(); H && H.color(k); }, 'pink');
$('#htAdd').onclick = e => { if (!has(heroId)) add(heroId); openCart(e.currentTarget); };

/* ---------- bouquet ---------- */
const POTS = [['Blue', '#7f96f0'], ['Red', '#d8283f'], ['Green', '#1f8f63'], ['White', '#f4f1fa']], POT = 14;
const ico = { bloom: '<g fill="currentColor"><circle cx="16" cy="8" r="6"/><circle cx="24" cy="14" r="6"/><circle cx="21" cy="24" r="6"/><circle cx="11" cy="24" r="6"/><circle cx="8" cy="14" r="6"/></g><circle cx="16" cy="17" r="4" fill="#ffd34d"/>', tulip: '<path fill="currentColor" d="M7 6c4 1 6 4 9-2 3 6 5 3 9 2 2 10-2 17-9 17S5 16 7 6Z"/><path d="M16 23v8" stroke="#3fc48f" stroke-width="2.5"/>', berry: '<g fill="currentColor"><circle cx="16" cy="7" r="4"/><circle cx="9" cy="12" r="4"/><circle cx="23" cy="12" r="4"/><circle cx="16" cy="15" r="4"/><circle cx="10" cy="20" r="4"/><circle cx="22" cy="20" r="4"/><circle cx="16" cy="24" r="4"/></g>', spray: '<path d="M16 31V6" stroke="#3fc48f" stroke-width="2"/><g fill="currentColor"><ellipse cx="16" cy="5" rx="3" ry="4.5"/><ellipse cx="10" cy="12" rx="3" ry="4.5"/><ellipse cx="22" cy="12" rx="3" ry="4.5"/><ellipse cx="9" cy="22" rx="3" ry="4.5"/><ellipse cx="23" cy="22" rx="3" ry="4.5"/></g>', fern: '<path d="M16 31V4" stroke="#3fc48f" stroke-width="2"/><g fill="#3fc48f"><circle cx="16" cy="4" r="3"/><circle cx="11" cy="10" r="3"/><circle cx="21" cy="10" r="3"/><circle cx="10" cy="17" r="3"/><circle cx="22" cy="17" r="3"/><circle cx="9" cy="24" r="3"/><circle cx="23" cy="24" r="3"/></g>' };
const ST = { bloom: ['Open flower', 6], tulip: ['Tulip', 6], berry: ['Berry cluster', 5], spray: ['Bud spray', 4], fern: ['Green fern', 3] }, MAX = 12, MIN = 3;
let B = null, col = 'pink', pot = POTS[0], stems = [['bloom', 'pink'], ['berry', 'coral'], ['tulip', 'lilac'], ['bloom', 'blue'], ['fern', 'pink'], ['spray', 'cream']], bqN = 0;
$('#stemBtns').innerHTML = Object.entries(ST).map(([k, [n, p]]) => `<button data-s="${k}"><svg viewBox="0 0 32 32" aria-hidden="true">${ico[k].replace(/\.500/g, '.5')}</svg><span>${n}</span><b>${money(p)}</b></button>`).join('');
const tint = () => $('#stemBtns').style.setProperty('--c', C[col][1]); tint();
swatches($('#potSw'), POTS.map(p => [p[0], p[0], p[1]]), (k, hex) => { pot = POTS.find(p => p[0] === k); B && B.pot(hex); }, 'Blue');
swatches($('#stemSw'), Object.keys(C).map(k => [k, C[k][0], C[k][1]]), k => { col = k; tint(); }, 'pink');
const bqPrice = () => POT + stems.reduce((n, s) => n + ST[s[0]][1], 0);
function bq(msg = '') {
  $('#bqList').innerHTML = stems.length ? stems.map(([t, c], i) => `<li style="--c:${t === 'fern' ? '#0a8f6c' : C[c][1]}"><i></i><span>${t === 'fern' ? '' : C[c][0] + ' '}${t === 'fern' ? ST[t][0] : ST[t][0].toLowerCase()}</span><button data-i="${i}" aria-label="Remove ${ST[t][0]}">&#215;</button></li>`).join('') : '<li><span>An empty pot, for now</span></li>';
  $('#bqNum').textContent = `${stems.length} stem${stems.length === 1 ? '' : 's'} and pot`; $('#bqTotal').textContent = money(bqPrice());
  const need = MIN - stems.length; $('#bqAdd').disabled = need > 0; $('#bqHint').textContent = need > 0 ? `Add ${need} more to finish it` : msg;
}
$('#stemBtns').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (stems.length >= MAX) return bq('The pot is full. Remove one to swap it.'); stems.push([b.dataset.s, col]); B && B.add(b.dataset.s, col); bq(stems.length === MAX ? 'That fills the pot nicely.' : ''); const l = $('#bqList'); l.scrollTop = l.scrollHeight; };
$('#bqList').onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; stems.splice(i, 1); B && B.remove(i); bq(); ($$('#bqList button')[Math.min(i, stems.length - 1)] || $('#bqClear')).focus({ preventScroll: true }); };
const refill = list => { stems = list; if (B) { B.clear(); stems.forEach((s, i) => setTimeout(() => stems === list && B.add(...s), calm ? 0 : i * 90)); } bq(); };
$('#bqClear').onclick = () => { stems = []; B && B.clear(); bq(); };
const MIXES = [['pink', 'coral', 'cream'], ['blue', 'lilac', 'cream'], ['red', 'pink', 'lilac'], ['coral', 'cream', 'blue'], ['lilac', 'pink', 'blue']]; let mix = 0;
$('#bqLuck').onclick = () => { const m = MIXES[mix++ % MIXES.length], k = ['bloom', 'tulip', 'berry', 'bloom', 'spray', 'fern', 'tulip', 'berry', 'fern']; refill(k.map((t, i) => [t, m[(i + mix) % 3]])); };
$('#bqAdd').onclick = e => { let shot = ''; if (B) try { shot = B.shot(); } catch (x) { } bqN = Date.now(); add('bq' + bqN, { id: 'bq' + bqN, name: 'Your bouquet', price: bqPrice(), line: `${stems.length} stems, ${pot[0].toLowerCase()} pot`, shot: shot || 'img/posy.webp' }); openCart(e.currentTarget); };
bq();

/* ---------- dot art ---------- */
(() => {
  const cv = $('#mandala'), x = cv.getContext('2d'), S = 1100, Q = S / 2;
  const PAL = { Gold: ['#d8a13a', '#f6f1e4', '#f4cf3f', '#b27a22'], Emerald: ['#12a06f', '#e9fff4', '#8be0b4', '#0b6e58'], Lagoon: ['#1f9fe0', '#ffffff', '#7fe0e6', '#2c5fd0'], Orchid: ['#ec4b9c', '#fff0f7', '#ffb46b', '#8a4be0'] }; let pal = 'Gold', D = [], n = 0, target = 0, run = false, sprites = {};
  const dot = (r, a, s, c) => D.push([Q + Math.cos(a) * r, Q + Math.sin(a) * r, s, c]), TAU = Math.PI * 2;
  const ring = (r, k, s, c, o = 0) => { for (let i = 0; i < k; i++) dot(r, (i + o) / k * TAU, s, c); };
  ring(112, 32, 9, 0); ring(134, 32, 7, 1, .5);
  const fan = (N, r0, len, off, big) => { for (let i = 0; i < N; i++) { const a = (i + off) / N * TAU; dot(r0, a, big, 0); for (let f = -3; f <= 3; f++) { const sp = f * .34, L = len * (1 - Math.abs(f) * .13); for (let j = 1; j <= 7; j++) { const t = j / 7, d = L * t, bend = sp * (1 + t * .55), X = r0 + big * .7 + Math.cos(bend) * d, Y = Math.sin(bend) * d; dot(Math.hypot(X, Y), a + Math.atan2(Y, X), 3 + t * t * 7.5 * (len / 100), f % 2 ? 1 : (f ? 2 : 0)); } } } };
  fan(16, 166, 88, 0, 12); ring(196, 16, 7, 3, .5); ring(218, 16, 9, 2, .5); ring(243, 16, 12, 0, .5); ring(284, 96, 5, 1);
  fan(16, 318, 118, .5, 17); ring(330, 16, 13, 3); ring(364, 16, 10, 2); ring(392, 16, 8, 1); ring(416, 16, 12, 0); ring(442, 16, 7, 2); ring(478, 120, 6, 0); ring(498, 60, 9, 1); ring(516, 120, 4, 2);
  const spr = c => sprites[c] || (sprites[c] = (() => { const k = document.createElement('canvas'); k.width = k.height = 64; const g = k.getContext('2d'); g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 5; g.shadowOffsetY = 3; g.fillStyle = c; g.beginPath(); g.arc(32, 31, 26, 0, TAU); g.fill(); g.shadowColor = 'transparent'; const q = g.createRadialGradient(24, 20, 1, 32, 32, 28); q.addColorStop(0, 'rgba(255,255,255,.85)'); q.addColorStop(.25, 'rgba(255,255,255,.2)'); q.addColorStop(.6, 'rgba(255,255,255,0)'); q.addColorStop(1, 'rgba(0,0,0,.35)'); g.fillStyle = q; g.beginPath(); g.arc(32, 31, 26, 0, TAU); g.fill(); return k; })());
  const base = () => { x.clearRect(0, 0, S, S); let g = x.createRadialGradient(Q - 160, Q - 220, 40, Q, Q, 545); g.addColorStop(0, '#3a3440'); g.addColorStop(.6, '#0d090f'); g.addColorStop(1, '#050306'); x.fillStyle = g; x.beginPath(); x.arc(Q, Q, 545, 0, TAU); x.fill(); g = x.createRadialGradient(Q - 24, Q - 30, 6, Q, Q, 92); g.addColorStop(0, '#6a6270'); g.addColorStop(.35, '#1b161e'); g.addColorStop(1, '#030204'); x.fillStyle = g; x.beginPath(); x.arc(Q, Q, 90, 0, TAU); x.fill(); };
  const put = i => { const d = D[i], s = d[2] * 2.46; x.drawImage(spr(PAL[pal][d[3]]), d[0] - s / 2, d[1] - s / 2, s, s); };
  const redraw = () => { base(); for (let i = 0; i < n; i++) put(i); }, out = $('#dotCount');
  const tick = () => { const k = Math.max(3, Math.ceil((target - n) * .035)); for (let i = 0; i < k && n < target; i++) put(n++); out.textContent = n.toLocaleString('en-US'); if (n < target) requestAnimationFrame(tick); else run = false; };
  const go = t => { target = Math.max(target, Math.min(D.length, t)); if (calm) { n = target = D.length; redraw(); out.textContent = n.toLocaleString('en-US'); } else if (!run && n < target) { run = true; requestAnimationFrame(tick); } };
  base(); window.__mandala = () => { n = target = D.length; redraw(); };
  /* painting follows the scroll, and always finishes once the disc is centred */
  let seen = false; new IntersectionObserver(e => { seen = e[0].isIntersecting; paint(); }).observe(cv);
  function paint() { if (!seen) return; const b = cv.getBoundingClientRect(), p = (innerHeight - b.top) / (innerHeight * .5 + b.height * .5); go(p > .92 ? D.length : D.length * p); }
  addEventListener('scroll', paint, { passive: true });
  swatches($('#dotSw'), Object.entries(PAL).map(([k, v]) => [k, k, v[0]]), k => { pal = k; redraw(); if (n < D.length) go(D.length); }, 'Gold');
  $('#dotAgain').onclick = () => { n = 0; target = 0; base(); go(D.length); };
  $('#dotAsk').onclick = () => ask('Dot art', `A mandala in the ${pal} palette`);
})();

/* ---------- forms ---------- */
function ask(what, idea) { const r = $(`#customForm input[value="${what}"]`); if (r) r.checked = true; const t = $('#cfIdea'); if (t) t.value = idea; $('#custom').scrollIntoView(); if (t) setTimeout(() => { t.focus({ preventScroll: true }); t.setSelectionRange(idea.length, idea.length); }, calm ? 0 : 700); }
const mail = v => /^\S+@\S+\.\S+$/.test(v.trim());
$('#customForm').onsubmit = e => { e.preventDefault(); const i = $('#cfIdea'), m = $('#cfMail'), err = $('#cfErr'); if (!i.value.trim()) { err.textContent = 'Tell us a little about the colors or idea.'; return i.focus(); } if (!mail(m.value)) { err.textContent = 'Enter an email so we can send your price.'; return m.focus(); } e.target.innerHTML = '<div class="done" tabindex="-1"><strong>That is all we need</strong><p>On the live site this goes straight to the studio inbox, and your price and finish date come back by email.</p></div>'; $('.done').focus(); };
$('#joinForm').onsubmit = e => { e.preventDefault(); const m = $('#joinMail'); if (!mail(m.value)) { $('#joinErr').textContent = 'Enter an email address like you@example.com.'; return m.focus(); } e.target.innerHTML = '<p class="lead" role="status">You are on the list. See you at the next market.</p>'; };

/* ---------- header, menu, mobile bar ---------- */
const burger = $('#burger'), nav = $('#nav');
function menu(on) { nav.classList.toggle('on', on); burger.setAttribute('aria-expanded', on); if (!drawer.classList.contains('on')) document.body.classList.toggle('lock', on); }
burger.onclick = () => menu(!nav.classList.contains('on')); nav.onclick = e => { if (e.target.closest('a')) menu(false); };
const seenBy = {}; ['hero', 'shop', 'bouquet', 'custom'].forEach(id => new IntersectionObserver(e => { seenBy[id] = e[0].isIntersecting; bar(); }).observe($('#' + id)));
function bar() { $('#bar').classList.toggle('on', !Object.values(seenBy).some(Boolean) && scrollY > 500 && !drawer.classList.contains('on')); }
sync();

/* ---------- 3D, loaded after the page is usable ---------- */
async function three() {
  let m; try { const t = document.createElement('canvas'); if (!(t.getContext('webgl2') || t.getContext('webgl'))) return; m = await import('./scene.js'); } catch (e) { return; }
  try { const cur = P.find(p => p.id === heroId).c; H = m.planter($('#heroCanvas'), { area: $('#hero'), color: cur, narrow: innerWidth < 760 }); $('.hero-art').classList.add('live'); } catch (e) { }
  const st = $('.stage'), io = new IntersectionObserver(e => { if (!e[0].isIntersecting) return; io.disconnect(); try { B = m.bouquet($('#bqCanvas')); B.pot(pot[1]); st.classList.add('live'); stems.forEach(s => B.add(...s)); } catch (x) { B = null; } window.__pga = { H, B }; }, { rootMargin: '500px' }); io.observe(st); window.__pga = { H, B };
}
if (document.readyState === 'complete') three(); else addEventListener('load', three);

/* ---------- design notes for the client call: add ?notes=1 ---------- */
const WHY = {
  hero: ['Why this comes first', 'Beads sell when they move, and photos cannot show that. A visitor can spin the planter, change the flowers and buy it without scrolling. Today the only way to order is a message on Instagram.'],
  shop: ['Why the shop is second', 'People coming from Instagram already like the work. They want to know what is available and how much it costs. Price and Add to cart are always visible, and "One made" gives an honest reason not to wait.'],
  bouquet: ['Why the bouquet builder is here', 'This is your Pick, Mix, Create table from the markets, brought online. It opens with six stems so nobody faces an empty pot, and the price updates with every tap. Things people make themselves are harder to leave behind.'],
  close: ['Why this follows the products', 'By now the question is "will it reach me in one piece, and how do I hang it?". These three answers sit right where that doubt starts.'],
  dots: ['Why dot art has its own space', 'It is a different craft at a higher price, so it needs a moment to show the work behind it. Choosing a palette leads straight into a custom request.'],
  custom: ['Why the form is this short', 'Custom work is in your bio, but a DM is easy to lose. Two fields and a choice keep it easy to send, and every request lands in one inbox.'],
  markets: ['Why the markets matter online', 'A real stall in real places builds trust. The email sign-up gives you a list you own, so you can announce new pieces without depending on Instagram.'],
  faq: ['Why questions close the page', 'These answers remove the last reasons not to buy. They are also written so Google and AI assistants can quote them directly, which supports the SEO, AEO and GEO you asked for.']
};
if (new URLSearchParams(location.search).has('notes')) $$('[data-why]').forEach(s => { const w = WHY[s.dataset.why], d = document.createElement('div'); d.className = 'why'; d.innerHTML = `<b>${w[0]}</b>${w[1]}`; s.prepend(d); });
