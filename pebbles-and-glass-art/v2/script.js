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
const thumb = p => p.img ? `<img src="${p.shot || `../img/${p.img}.webp`}" alt="" ${p.op ? `style="object-position:${p.op}"` : ''}>` : p.shot ? `<img src="${p.shot}" alt="">` : `<span class="thumb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${p.svg || ''}</svg></span>`;

/* ---------- cart ---------- */
let cart = [], gift = false, opener = null; const KEY = 'pga-cart-v2';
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
  $$('[data-add]').forEach(b => { const i = has(b.dataset.add); b.classList.toggle('in', i); b.textContent = b.closest('.lab') ? (i ? 'Added' : 'Add') : i ? 'In your cart' : 'Add to cart'; });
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
$('#grid').innerHTML = P.map((p, i) => `<li class="item i${i}" data-type="${p.type}"><button class="pic ${p.dark ? 'dark fit' : ''}" data-view="${p.id}" aria-label="Look closer at ${p.name}"><img src="../img/${p.img}.webp" alt="${p.name}: ${p.line}" loading="lazy" style="--op:${p.op || '50% 50%'}"></button><div class="lab"><div><h3>${p.name}</h3><p>${p.line}</p></div><b>${money(p.price)}</b><button class="btn buy" data-add="${p.id}">Add to cart</button></div></li>`).join('');
const types = ['Everything', ...new Set(P.map(p => p.type))];
$('#chips').innerHTML = types.map((t, i) => `<button aria-pressed="${!i}">${t}</button>`).join('');
$('#chips').onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('#chips button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#grid').classList.toggle('even', b.textContent !== types[0]); $$('.item').forEach(i => i.hidden = b.textContent !== types[0] && i.dataset.type !== b.textContent); };
const FROM = money(Math.min(...P.map(p => p.price))); $$('[data-from]').forEach(e => e.textContent = FROM);
document.addEventListener('click', e => {
  const a = e.target.closest('[data-add]'); if (a) { if (!has(a.dataset.add)) add(a.dataset.add); if (view.open) view.close(); openCart(a); }
  const v = e.target.closest('[data-view]'); if (v) { e.preventDefault(); look(v.dataset.view); }
});
const view = $('#view');
function look(id) {
  const p = find(id);
  view.innerHTML = `<button class="x" aria-label="Close">&#215;</button><div class="pic ${p.dark ? 'dark fit' : ''}"><img src="../img/${p.img}.webp" alt="${p.name}" style="--op:${p.op || '50% 50%'}"></div><div class="info"><h2 id="vName">${p.name}</h2><p class="price">${money(p.price)}</p><p>${p.text}</p><dl><div><dt>Style</dt><dd>${p.line}</dd></div><div><dt>Made</dt><dd>By hand, ${p.type === 'Bouquets' ? 'to order' : 'one only'}</dd></div><div><dt>Ships</dt><dd>Wrapped and boxed, free from ${money(FREE)}</dd></div></dl><button class="btn buy full" data-add="${p.id}">Add to cart</button><button class="lnk" data-ask="${p.id}">Ask for it in other colors</button></div>`;
  view.showModal(); sync();
}
view.onclick = e => { if (e.target === view || e.target.closest('.x')) view.close(); const a = e.target.closest('[data-ask]'); if (a) { const p = find(a.dataset.ask); view.close(); ask({ 'Hanging planters': 'Hanging planter', 'Hanging strands': 'Hanging strand', Bouquets: 'Bouquet' }[p.type] || p.type, `Like ${p.name}, but in `); } };

/* ---------- swatches ---------- */
function swatches(el, items, pick, first) { items.forEach(([key, name, hex]) => { const b = document.createElement('button'); b.type = 'button'; b.style.setProperty('--c', hex); b.setAttribute('aria-label', name); b.title = name; b.setAttribute('aria-pressed', key === first); b.onclick = () => { $$('button', el).forEach(x => x.setAttribute('aria-pressed', x === b)); pick(key, hex, name); }; el.append(b); }); }

/* ---------- hero ---------- */
let H = null, heroId = 'orchid';
function heroBtn() { const p = find(heroId), im = $('#htImg'), src = `../img/${p.img}.webp`; if (im.getAttribute('src') !== src) im.src = src; im.style.objectPosition = p.op; $('#htName').textContent = p.name; $('#htPrice').textContent = money(p.price); $('#htAdd').textContent = has(heroId) ? 'In your cart' : 'Add to cart'; }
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
  $('#bqList').innerHTML = stems.map(([t, c], i) => { const n = t === 'fern' ? ST[t][0] : `${C[c][0]} ${ST[t][0].toLowerCase()}`; return `<li><button data-i="${i}" style="--c:${t === 'fern' ? '#12b07a' : C[c][1]}" aria-label="Remove ${n}" title="Remove ${n}"><svg viewBox="0 0 32 32" aria-hidden="true">${ico[t].replace(/\.500/g, '.5')}</svg></button></li>`; }).join('') + '<li class="slot"></li>'.repeat(MAX - stems.length);
  $('#bqNum').textContent = `${stems.length} stem${stems.length === 1 ? '' : 's'} and pot`; $('#bqTotal').textContent = money(bqPrice());
  const need = MIN - stems.length; $('#bqAdd').disabled = need > 0; $('#bqHint').textContent = need > 0 ? `Add ${need} more to finish it` : msg;
}
$('#stemBtns').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (stems.length >= MAX) return bq('The pot is full. Remove one to swap it.'); stems.push([b.dataset.s, col]); B && B.add(b.dataset.s, col); bq(stems.length === MAX ? 'That fills the pot nicely.' : '');  };
$('#bqList').onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; stems.splice(i, 1); B && B.remove(i); bq(); ($$('#bqList button')[Math.min(i, stems.length - 1)] || $('#bqClear')).focus({ preventScroll: true }); };
const refill = list => { stems = list; if (B) { B.clear(); stems.forEach((s, i) => setTimeout(() => stems === list && B.add(...s), calm ? 0 : i * 90)); } bq(); };
$('#bqClear').onclick = () => { stems = []; B && B.clear(); bq(); };
const MIXES = [['pink', 'coral', 'cream'], ['blue', 'lilac', 'cream'], ['red', 'pink', 'lilac'], ['coral', 'cream', 'blue'], ['lilac', 'pink', 'blue']]; let mix = 0;
$('#bqLuck').onclick = () => { const m = MIXES[mix++ % MIXES.length], k = ['bloom', 'tulip', 'berry', 'bloom', 'spray', 'fern', 'tulip', 'berry', 'fern']; refill(k.map((t, i) => [t, m[(i + mix) % 3]])); };
$('#bqAdd').onclick = e => { let shot = ''; if (B) try { shot = B.shot(); } catch (x) { } bqN = Date.now(); add('bq' + bqN, { id: 'bq' + bqN, name: 'Your bouquet', price: bqPrice(), line: `${stems.length} stems, ${pot[0].toLowerCase()} pot`, shot: shot || '../img/posy.webp' }); openCart(e.currentTarget); };
bq();

/* ---------- dot art ---------- */
let pal = 'Gold';
swatches($('#dotSw'), [['Gold', 'Gold', '#e2a42f'], ['Emerald', 'Emerald', '#12b07a'], ['Lagoon', 'Lagoon', '#1f9fe0'], ['Orchid', 'Orchid', '#ff4b9f']], k => { pal = k; $('#dotAsk').textContent = `Ask for one in ${k}`; H && H.palette(k); }, 'Gold');
$('#dotAsk').onclick = () => ask('Dot art', `A mandala in the ${pal} palette`);

/* ---------- forms ---------- */
function ask(what, idea) { const r = $(`#customForm input[value="${what}"]`); if (r) r.checked = true; const t = $('#cfIdea'); if (t) t.value = idea; $('#custom').scrollIntoView(); if (t) setTimeout(() => { t.focus({ preventScroll: true }); t.setSelectionRange(idea.length, idea.length); }, calm ? 0 : 700); }
const mail = v => /^\S+@\S+\.\S+$/.test(v.trim());
$('#customForm').onsubmit = e => { e.preventDefault(); const i = $('#cfIdea'), m = $('#cfMail'), err = $('#cfErr'); if (!i.value.trim()) { err.textContent = 'Tell us a little about the colors or idea.'; return i.focus(); } if (!mail(m.value)) { err.textContent = 'Enter an email so we can send your price.'; return m.focus(); } e.target.innerHTML = '<div class="done" tabindex="-1"><strong>That is all we need</strong><p>On the live site this goes straight to the studio inbox, and your price and finish date come back by email.</p></div>'; $('.done').focus(); };
$('#joinForm').onsubmit = e => { e.preventDefault(); const m = $('#joinMail'); if (!mail(m.value)) { $('#joinErr').textContent = 'Enter an email address like you@example.com.'; return m.focus(); } e.target.innerHTML = '<p class="lead" role="status">You are on the list. See you at the next market.</p>'; };

/* ---------- header, menu, mobile bar ---------- */
const burger = $('#burger'), nav = $('#nav');
function menu(on) { nav.classList.toggle('on', on); burger.setAttribute('aria-expanded', on); if (!drawer.classList.contains('on')) document.body.classList.toggle('lock', on); }
burger.onclick = () => menu(!nav.classList.contains('on')); nav.onclick = e => { if (e.target.closest('a')) menu(false); };
const seenBy = {}; ['hero', 'planter', 'shop', 'bouquet', 'dots', 'custom', 'end'].forEach(id => new IntersectionObserver(e => { seenBy[id] = e[0].isIntersecting; bar(); }).observe($('#' + id)));
function bar() { $('#bar').classList.toggle('on', !Object.values(seenBy).some(Boolean) && scrollY > 500 && !drawer.classList.contains('on')); }
sync();

/* ---------- the beads: loaded after the page is usable, moved by scroll ---------- */
const scenes = ['planter', 'bouquet', 'dots', 'end'].map(id => $('#' + id)), solids = $$('.scene');
function travel() {
  if (!H) return; const vh = innerHeight; let p = 0;
  scenes.forEach((s, i) => { const t = s.getBoundingClientRect().top, a = (vh - t) / (vh * (i ? .7 : 1)); p += Math.max(0, Math.min(1, a)); });
  H.progress(p); H.live(solids.some(s => { const b = s.getBoundingClientRect(); return b.bottom > 0 && b.top < vh; }) && !view.open);
}
async function three() {
  try {
    const t = document.createElement('canvas'); if (!(t.getContext('webgl2') || t.getContext('webgl'))) throw 0;
    const m = await import('./gl.js'); H = B = m.stage({ sky: $('#sky'), beads: $('#beads') });
    H.color(P.find(p => p.id === heroId).c); H.palette(pal); B.pot(pot[1]); stems.forEach(s => B.add(...s)); document.documentElement.classList.add('gl');
    addEventListener('scroll', travel, { passive: true }); addEventListener('resize', travel); travel(); window.__pga = H;
    $$('.scene').forEach(s => s.addEventListener('pointerdown', e => { if (!e.target.closest('button,a,.tag,.panel,input')) H.grab(e.clientX); }));
  } catch (e) { document.documentElement.classList.add('no-gl'); }
}
three();
/* pieces swing in as if they were just hung up */
if (!calm) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('hung'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }); $$('.item').forEach(i => { i.classList.add('swing'); io.observe(i); }); }

/* ---------- the thread through the three photos ---------- */
(() => {
  const box = $('#string'), path = $('#thread'), tiny = $('#tiny'), pics = $$('img', box), COL = ['#067a58', '#ff3d92', '#0a8f6c', '#ffc02e', '#7a45ec', '#1c9a5a', '#2d6cff', '#067a58']; let len = 0, spots = [];
  function lay() {
    const b = box.getBoundingClientRect(), tall = innerWidth < 821, c = pics.map(i => { const x = i.offsetLeft + i.offsetWidth / 2, y = i.offsetTop + i.offsetHeight / 2; return [x, y, i.offsetWidth / 2]; });
    const pts = tall ? [[c[0][0], -40], ...c, [c[2][0], b.height + 40]] : [[-90, c[0][1] - 70], ...c, [b.width + 90, c[2][1] - 90]];
    path.setAttribute('d', pts.slice(1).reduce((d, p, i) => { const a = pts[i], mx = (a[0] + p[0]) / 2, my = (a[1] + p[1]) / 2; return d + (tall ? `C${a[0]} ${my} ${p[0]} ${my} ${p[0]} ${p[1]}` : `C${mx} ${a[1]} ${mx} ${p[1]} ${p[0]} ${p[1]}`); }, `M${pts[0][0]} ${pts[0][1]}`));
    len = path.getTotalLength(); path.style.strokeDasharray = len; tiny.innerHTML = ''; spots = [];
    for (let d = 14, k = 0; d < len; k++) { const s = [24, 14, 19, 11][k % 4], p = path.getPointAtLength(d); if (!c.some(q => Math.hypot(q[0] - p.x, q[1] - p.y) < q[2] + s * .7)) { const i = document.createElement('i'); i.style.cssText = `--s:${s}px;--c:${COL[k % 8]};left:${p.x}px;top:${p.y}px`; tiny.append(i); spots.push([d, i]); } d += s + 7; }
    draw();
  }
  function draw() { const b = box.getBoundingClientRect(), t = calm ? 1 : Math.max(0, Math.min(1, (innerHeight * .92 - b.top) / (b.height * .5 + innerHeight * .3))); path.style.strokeDashoffset = len * (1 - t); spots.forEach(([d, i]) => i.classList.toggle('on', d <= len * t)); }
  lay(); new ResizeObserver(lay).observe(box); addEventListener('scroll', draw, { passive: true });
})();

/* ---------- instagram flower, footer beads, footer shop links ---------- */
if (!calm) { const bl = $('#bloom'), turn = () => { const b = bl.getBoundingClientRect(); if (b.bottom > -80 && b.top < innerHeight + 80) bl.style.setProperty('--r', ((b.top + b.height / 2 - innerHeight / 2) / innerHeight * -50).toFixed(1) + 'deg'); }; addEventListener('scroll', turn, { passive: true }); turn(); }
$('#drip').innerHTML = Array.from({ length: Math.min(70, Math.round(innerWidth / 27)) }, (_, k) => `<div style="animation-delay:${-(k * .37 % 5)}s">${Array.from({ length: 2 + Math.round(1.6 + 1.6 * Math.sin(k * .62) + (k * 7 % 3) * .5) }, (_, j) => `<i style="--s:${[20, 9, 16, 8][(j + k) % 4]}px;--c:${['#0a8f6c', '#ff3d92', '#1fae7c', '#ffc02e', '#7a45ec', '#2d6cff', '#ff8f5c'][(j * 3 + k * 2) % 7]}"></i>`).join('')}</div>`).join('');
$$('[data-cat]').forEach(a => a.addEventListener('click', () => $$('#chips button').find(b => b.textContent.trim() === a.dataset.cat)?.click()));

/* ---------- design notes for the client call: add ?notes=1 ---------- */
const WHY = {
  hero: ['Why it opens like this', 'Glass sells when light goes through it, and a flat photo cannot show that. The bead curtain makes people stop and touch, and the price and Shop button are there from the first second.'],
  planter: ['Why the planter is next', 'The same beads become your best known piece. People can spin it, change the flowers, see the real photo and buy it in one tap. Today the only way to order is a message on Instagram.'],
  end: ['Why it ends like this', 'Most pages end in small print. This one closes the curtain and gives a last clear step to people who read everything and are ready to buy.'],
  insta: ['Why Instagram sits here', 'Her audience lives there, and most first-time visitors will not buy today. Following keeps them close for the next piece. It comes after the shop and custom orders so it never pulls ready buyers away.'],
  shop: ['Why the shop comes this early', 'People coming from Instagram already like the work. They want to know what is available and how much it costs. Price and Add to cart are always visible, and "One made" gives an honest reason not to wait.'],
  bouquet: ['Why the bouquet builder is here', 'This is your Pick, Mix, Create table from the markets, brought online. It opens with six stems so nobody faces an empty pot, and the price updates with every tap. Things people make themselves are harder to leave behind.'],
  close: ['Why this follows the products', 'By now the question is "will it reach me in one piece, and how do I hang it?". These three answers sit right where that doubt starts.'],
  dots: ['Why dot art has its own space', 'It is a different craft at a higher price, so it needs a moment to show the work behind it. Choosing a palette leads straight into a custom request.'],
  custom: ['Why the form is this short', 'Custom work is in your bio, but a DM is easy to lose. Two fields and a choice keep it easy to send, and every request lands in one inbox.'],
  markets: ['Why the markets matter online', 'A real stall in real places builds trust. The email sign-up gives you a list you own, so you can announce new pieces without depending on Instagram.'],
  faq: ['Why questions close the page', 'These answers remove the last reasons not to buy. They are also written so Google and AI assistants can quote them directly, which supports the SEO, AEO and GEO you asked for.']
};
if (new URLSearchParams(location.search).has('notes')) $$('[data-why]').forEach(s => { const w = WHY[s.dataset.why], d = document.createElement('div'); d.className = 'why'; d.innerHTML = `<b>${w[0]}</b>${w[1]}`; s.prepend(d); });
