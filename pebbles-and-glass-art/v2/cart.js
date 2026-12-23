/* catalogue, cart and small helpers, shared by the homepage and the product page */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = n => '$' + n, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const C = { pink: ['Pink', '#ff4fae'], red: ['Red', '#e01840'], blue: ['Blue', '#1fa6ee'], cream: ['Cream', '#f6e3ad'], coral: ['Coral', '#ff6a4d'], lilac: ['Lilac', '#a67df5'] };

/* sample catalogue: the photos are the real pieces, names and prices are to be confirmed */
const P = [
  { id: 'orchid', type: 'Hanging planters', name: 'Orchid Spill', price: 58, img: 'orchid', photo: 'planter-pink', tint: '#f4ddd6', op: '20% 30%', line: 'Pink flowers, clay pot', text: 'Emerald trails spilling over a small clay pot, with glassy pink flowers and a tuft of moss on top.', c: 'pink' },
  { id: 'ruby', type: 'Hanging planters', name: 'Ruby Trail', price: 58, img: 'ruby', photo: 'planter-red', tint: '#f1d9cb', op: '62% 50%', line: 'Red flowers, black pot', text: 'Deep green trails with bright red flowers. The black pot disappears, so the beads do all the talking.', c: 'red' },
  { id: 'sky', type: 'Hanging planters', name: 'Sky Cascade', price: 64, img: 'sky', photo: 'planter-blue', tint: '#dbe5e2', op: '40% 60%', line: 'Blue flowers, sky blue pot', text: 'The fullest of the planters. Blue flowers all the way down the trails, on a soft blue pot and cord.', c: 'blue' },
  { id: 'ivory', type: 'Hanging planters', name: 'Ivory Fall', price: 62, img: 'ivory', photo: 'planter-cream', tint: '#f2e6c9', op: '50% 60%', line: 'Cream flowers, black pot', text: 'Dark green trails with cream flowers that look lit from inside when the sun is low.', c: 'cream' },
  { id: 'coral', type: 'Hanging strands', name: 'Coral Spiral', price: 46, img: 'coral', photo: 'strand-coral', tint: '#f5e0d5', op: '45% 40%', line: 'Coral beads on spiral wire', text: 'Coral and rose beads wound around a spiral that turns slowly in a breeze.' },
  { id: 'green', type: 'Hanging planters', name: 'Evergreen', price: 48, img: 'green', photo: 'strand-green', tint: '#dfe6d3', op: '50% 40%', line: 'All green, no flowers', text: 'Just trails, in every green from bottle to jade. An easy one for a shelf, a porch or a small window.' },
  { id: 'posy', type: 'Bouquets', name: 'Market Posy', price: 42, img: 'posy', photo: 'posy', tint: '#e6e2ea', fit: 1, line: 'Seven bead stems in a pot', text: 'A ready-made bunch of seven stems in mixed colors, for when you want to skip the choosing.' },
  { id: 'gold', type: 'Dot art', name: 'Gold Mandala', price: 85, img: 'dotGold', photo: 'mandala', tint: '#f2e6c9', dark: 1, line: 'Gold, white and yellow on black', text: 'Raised dots in gold, white and yellow, worked outward from the centre of a black disc.' }
];
const ADD = {
  hook: { id: 'hook', name: 'Swivel ceiling hook', price: 9, line: 'Lets your piece turn on its own', svg: '<path d="M12 2v5M8 2h8M12 7a2 2 0 0 1 0 4v2a4 4 0 1 1-4 4" />' },
  chain: { id: 'chain', name: 'Extra 12 inch chain', price: 8, line: 'For high ceilings', svg: '<rect x="9.5" y="1.5" width="5" height="8" rx="2.5"/><path d="M12 7v6"/><rect x="9.5" y="11" width="5" height="8" rx="2.5"/><path d="M12 17v5"/>' },
  sun: { id: 'sun', name: 'Mini suncatcher', price: 18, img: 'sun', tint: '#e4ebe6', line: 'Leftover beads, one small strand', svg: '<path d="M12 1v5"/><circle cx="12" cy="8.5" r="2.5"/><circle cx="12" cy="13.5" r="2"/><path d="m12 16 3 3.500-3 3.500-3-3.500z"/>' }
};
for (const k in ADD) ADD[k].svg = ADD[k].svg.replace(/\.500/g, '.5');
const IMG = new URL('img/', import.meta.url).href, PHOTO = new URL('../img/', import.meta.url).href, FREE = 100, find = id => P.find(p => p.id === id) || ADD[id] || P.find(p => id.startsWith(p.id + '-'));
const room = id => `${IMG}room-${id}.webp`, thumb = p => `<span class="th${p.type && !p.shot ? ' rm1' : ''}" style="--t:${p.tint || '#efe8da'}">${p.shot || p.img ? `<img src="${p.shot || (p.type ? room(find(p.id).id) : `${IMG}${p.img}.webp`)}" alt="">` : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${p.svg || ''}</svg>`}</span>`;

/* ---------- cart ---------- */
let cart = [], gift = false, opener = null; const KEY = 'pga-second-cart';
try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { cart = []; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) { } };
const has = id => cart.some(l => l.id === id);
const sub = () => cart.reduce((n, l) => n + l.price * l.q, 0);
function add(id, extra) {
  const p = extra || find(id), old = cart.find(l => l.id === id);
  if (old) { if (old.many) old.q++; } else cart.push({ id: p.id, name: p.name, price: p.price, line: p.line, img: p.img, shot: p.shot, tint: p.tint, q: 1, many: !!ADD[id] });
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
  $$('[data-add]').forEach(b => { const i = has(b.dataset.add); b.classList.toggle('in', i); b.textContent = b.closest('.lab') ? (i ? 'Added' : 'Add') : i ? 'In your cart' : 'Add to cart'; });
  dispatchEvent(new Event('cart:sync'));
}
$('#strand').innerHTML = '<i></i>'.repeat(14);
const drawer = $('#cart'), veil = $('#veil');
function openCart(from) { opener = from || document.activeElement; $('#coHint').textContent = 'Shipping is worked out at checkout.'; drawer.inert = false; drawer.classList.add('on'); veil.classList.add('on'); document.body.classList.add('lock'); $('.x', drawer).focus({ preventScroll: true }); dispatchEvent(new Event('cart:move')); }
function closeCart() { if (!drawer.classList.contains('on')) return; drawer.classList.remove('on'); veil.classList.remove('on'); document.body.classList.remove('lock'); if (opener && opener.isConnected) opener.focus({ preventScroll: true }); drawer.inert = true; dispatchEvent(new Event('cart:move')); }
veil.onclick = closeCart;
addEventListener('keydown', e => {
  if (e.key === 'Escape') closeCart();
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

/* first order offer in the footer */
$('#offerForm').onsubmit = e => { e.preventDefault(); const m = $('#offerMail'); if (!/^\S+@\S+\.\S+$/.test(m.value.trim())) { $('#offerErr').textContent = 'Enter an email address like you@example.com.'; return m.focus(); } $('.of-in').innerHTML = '<p class="of-ok" role="status">Thank you. On the live site your code lands in your inbox within a minute.</p>'; };

export { $, $$, money, calm, C, P, ADD, FREE, IMG, PHOTO, find, room, thumb, add, has, sub, sync, openCart, closeCart, drawer, toast };
