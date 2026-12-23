import { $, $$, money, calm, C, P, ADD, FREE, IMG, find, room, add, has, sub, sync, openCart, drawer, toast } from '../cart.js';

/* one page, four planters: flower color picks the piece. Pin positions are per photo. Sizes are samples. */
const PIECES = {
  orchid: { pot: '#c8683f', wall: ['#33553f', '#4f6e50', '#0c2a1f'], pins: [[.45, .36], [.37, .265], [.52, .56], [.21, .2]] },
  ruby: { pot: '#1b1a1f', wall: ['#4d5238', '#68734a', '#17261b'], pins: [[.66, .295], [.69, .21], [.53, .69], [.49, .08]] },
  sky: { pot: '#8fb6ee', wall: ['#2f5656', '#4c7570', '#0b2a2c'], pins: [[.48, .54], [.48, .43], [.73, .6], [.53, .2]], cord: 1 },
  ivory: { pot: '#1b1a1f', wall: ['#4a5a3c', '#707a4e', '#142a1d'], pins: [[.43, .37], [.5, .44], [.21, .72], [.455, .22]] }
};
const qs = new URLSearchParams(location.search);
let id = PIECES[qs.get('piece')] ? qs.get('piece') : 'orchid', H = null, chain = false, hook = false, seen = 0, tod = 20, touched = false;
const piece = () => find(id), cut = i => `${IMG}cut-${i}.webp`;

/* sizes: the piece in the photo is the Medium. The others are strung to order. All measurements and prices are samples. */
const SIZES = {
  s: { n: 'Small', L: 16, W: 9, up: -16, beads: 'About 520', trails: 14, fl: 18 },
  m: { n: 'Medium', L: 24, W: 12, up: 0, beads: 'About 900', trails: 18, fl: 30 },
  l: { n: 'Large', L: 32, W: 15, up: 38, beads: 'About 1,350', trails: 22, fl: 42 }
};
let size = 'm';
const key = () => size === 'm' ? id : `${id}-${size}`, cost = () => find(id).price + SIZES[size].up;
const item = () => { const p = find(id), z = SIZES[size]; return size === 'm' ? undefined : { ...p, id: key(), price: cost(), line: `${z.n}, ${z.L} in, made to order` }; };
$('#sizes').insertAdjacentHTML('beforeend', '<div>' + Object.entries(SIZES).map(([k, z]) => `<button type="button" data-z="${k}"><b>${z.n}</b><span>${z.L} in</span><em></em></button>`).join('') + '</div>');
$('#sizes').onclick = e => { const b = e.target.closest('button'); if (!b) return; size = b.dataset.z; sized(); fit(); price(); };
function sized() {
  const z = SIZES[size], p = find(id), rows = [['Beads', z.beads], ['Trails', z.trails], ['Flowers', `${z.fl}, ${C[p.c][0].toLowerCase()}`], ['Length', `${z.L} in, ring to lowest bead`], ['Width', `${z.W} in across`], ['Pot', p.line.split(', ')[1].replace(/^./, c => c.toUpperCase())], ['Glass', 'Faceted on every side'], ['Hangs from', id === 'sky' ? 'Soft blue cord and ring' : 'Metal chain and ring']];
  $$('#sizes button').forEach(b => { b.setAttribute('aria-pressed', b.dataset.z === size); $('em', b).textContent = money(p.price + SIZES[b.dataset.z].up); });
  $('#price').textContent = money(cost()); $('#avail').textContent = size === 'm' ? 'One made. When it sells, it is gone.' : 'Strung for you in about 2 weeks.';
  $('#spec').innerHTML = rows.map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join(''); $('#specSize').textContent = `${p.name}, ${z.n.toLowerCase()}`;
}

/* ---------- swatches ---------- */
function beads(el, keys, first, pick) { keys.forEach(k => { const b = document.createElement('button'); b.type = 'button'; b.style.setProperty('--c', C[k][1]); b.setAttribute('aria-label', C[k][0]); b.title = C[k][0]; b.dataset.k = k; b.setAttribute('aria-pressed', k === first); b.onclick = () => { $$('button', el).forEach(x => x.setAttribute('aria-pressed', x === b)); pick(k); }; el.append(b); }); }
beads($('#pieceSw'), Object.keys(PIECES).map(i => find(i).c), piece().c, k => { id = P.find(p => p.c === k && PIECES[p.id]).id; qs.set('piece', id); history.replaceState(null, '', '?' + qs); show(); });
beads($('#ownSw'), Object.keys(C), 'lilac', own);
function own(k) { const n = C[k][0].toLowerCase(); $('#ownName').textContent = C[k][0]; $('#ownGo').textContent = `Ask for it in ${n}`; $('#ownGo').href = `../?ask=${encodeURIComponent(`Like ${piece().name}, but with ${n} flowers`)}#custom`; $('#ownGo').dataset.k = k; }

/* ---------- gallery ---------- */
const views = () => { const p = piece(), pin = PIECES[id].pins; return [{ t3: 1 }, { room: 1, op: '50% 50%', z: 1, cap: 'In evening light. Tap to zoom.' }, { op: p.op, z: 1, cap: 'The real piece, not a render. Tap to zoom.' }, { op: '50% 50%', z: 2.1, at: pin[0], cap: 'The flowers up close.' }, { op: '50% 50%', z: 2.1, at: pin[2], cap: 'The bead trails up close.' }]; };
function gallery(i) {
  const v = views()[seen = i], img = $('#photoImg'), box = $('.stagebox');
  $$('#thumbs button').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  box.classList.toggle('isphoto', !!i); $('#photo').hidden = !i; $('#sill').hidden = !!i; $('#cap').hidden = !i; H && H.live(!i);
  if (i) { const s = v.room ? room(id) : `${IMG}${piece().img}.webp`; if (img.getAttribute('src') !== s) img.src = s; img.alt = `${piece().name}: ${v.cap}`; img.style.setProperty('--op', v.op); zoom(v.z, v.at); $('#cap').textContent = v.cap; }
}
function zoom(z, at) { const im = $('#photoImg'); im.style.setProperty('--z', z); if (at) { im.style.setProperty('--ox', at[0] * 100 + '%'); im.style.setProperty('--oy', at[1] * 100 + '%'); } $('#photo').classList.toggle('in', z > 1.05); $('#photo').setAttribute('aria-label', z > 1.05 ? 'Zoom out' : 'Zoom the photo'); }
$('#photo').onclick = e => { const b = e.currentTarget.getBoundingClientRect(), on = $('#photo').classList.contains('in'); zoom(on ? 1 : 2.3, on ? 0 : e.detail ? [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height] : [.5, .4]); };
$('#photo').onpointermove = e => { if (e.pointerType !== 'mouse' || !$('#photo').classList.contains('in')) return; const b = e.currentTarget.getBoundingClientRect(); zoom(2.3, [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height]); };

/* ---------- the day ---------- */
const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
function light(v) {
  tod = v; const t = v / 100, w = PIECES[id].wall, m = Math.round((7 + t * 12.5) * 4) * 15, h = Math.floor(m / 60), sec = $('#view'), say = t < .3 ? 'Low sun comes through the trails' : t < .66 ? 'Every facet throws a flash' : 'The flowers hold the last light';
  $('#hour').textContent = `${(h + 11) % 12 + 1}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`; if ($('#light').textContent !== say) $('#light').textContent = say;
  $('#sun').setAttribute('aria-valuetext', $('#hour').textContent);
  sec.style.setProperty('--wall', t < .5 ? mix(w[0], w[1], t * 2) : t < .75 ? mix(w[1], '#a9713a', t * 4 - 2) : mix('#a9713a', w[2], t * 4 - 3)); sec.style.setProperty('--sx', ((.5 - t) * 2).toFixed(3)); H && H.day(t);
}
$('#sun').oninput = e => { touched = true; light(+e.target.value); };

/* ---------- pins ---------- */
const NOTES = [['Petals you can see through', 'Thin and glassy, so they look lit from inside when the sun is behind them.'], ['Moss that never dries out', 'A small tuft on top hides where the trails begin. No soil, nothing to water.'], ['Cut on every side', 'Each bead is faceted, so the trails flash a little every time the piece turns.'], ['Ready for one hook', 'It comes on its own chain and ring. Lift it out of the box and hang it.']];
let pinN = 0;
function pin(i) {
  pinN = i; const [x, y] = PIECES[id].pins[i], Z = 5.2, n = i === 3 && PIECES[id].cord ? ['Ready for one hook', 'This one hangs from a soft blue cord that matches the pot.'] : NOTES[i]; $$('.pin1').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  const L = $('#lens'), im = $('#pinImg'), ar = (im.naturalHeight || 1119) / (im.naturalWidth || 840), w = Math.max(230, L.clientWidth) , bw = w * Z / 2, bh = bw * ar;
  L.style.backgroundImage = `url(${im.src})`; L.style.backgroundSize = `${bw}px ${bh}px`; L.style.backgroundPosition = `${Math.min(0, Math.max(w - bw, w / 2 - x * bw))}px ${Math.min(0, Math.max(w - bh, w / 2 - y * bh))}px`;
  $('#pinT').textContent = n[0]; $('#pinP').textContent = n[1];
}
NOTES.forEach((n, i) => { const b = document.createElement('button'); b.className = 'pin1'; b.setAttribute('aria-label', n[0]); b.onclick = () => pin(i); b.onpointerenter = e => e.pointerType === 'mouse' && pin(i); $('#pins').append(b); });
function layPins() {   /* photo is cropped by object-fit, so place pins on the visible part */
  const im = $('#pinImg'), W = im.clientWidth, Ht = im.clientHeight, nw = im.naturalWidth || 840, nh = im.naturalHeight || 1119, k = Math.max(W / nw, Ht / nh);
  $$('.pin1').forEach((b, i) => { const [x, y] = PIECES[id].pins[i]; b.style.left = x * nw * k - (nw * k - W) / 2 + 'px'; b.style.top = y * nh * k - (nh * k - Ht) / 2 + 'px'; }); pin(pinN);
}
$('#pinImg').onload = layPins; new ResizeObserver(layPins).observe($('#pins'));

/* ---------- fit ---------- */
function fit() {
  const LONG = SIZES[size].L, h = +$('#fitR').value, need = LONG + (chain ? 12 : 0), left = h - need, box = $('#frame').clientHeight; $('#fitH').textContent = `${h} in`;
  $('#frame').style.setProperty('--k', box / h + 'px'); $('#frame').style.setProperty('--z', LONG / 24); $('#frame').style.setProperty('--c', chain ? 12 : 0); $('#draw').classList.toggle('over', left < 0); $('#dim').textContent = `Hangs ${need} in`;
  $$('#fitPicks button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.h === h));
  $('#verdict').textContent = left < 0 ? `Too long by ${-left} inches. ${chain ? 'Leave the extra chain out for this one.' : 'Pick a smaller size for this window.'}` : left < 3 ? 'It fits, but only just. A slightly taller window would show it better.' : left < 8 ? `It fills the window, with ${left} inches to spare.` : left < 34 ? `A good fit. It leaves ${left} inches of clear glass below.` : chain ? `It hangs in the upper part, with ${left} inches below.` : `It sits high, with ${left} inches below. The extra chain brings it closer to eye level.`;
}
$('#fitR').oninput = fit; $('#fitPicks').onclick = e => { const b = e.target.closest('button'); if (b) { $('#fitR').value = b.dataset.h; fit(); } }; new ResizeObserver(fit).observe($('#draw'));

/* ---------- options, price, cart ---------- */
const total = () => (has(key()) ? 0 : cost()) + (hook && !has('hook') ? 9 : 0) + (chain && !has('chain') ? 8 : 0);
$$('[data-chain]').forEach(c => c.onchange = () => { chain = c.checked; $$('[data-chain]').forEach(x => x.checked = chain); fit(); price(); });
$('#xHook').onchange = e => { hook = e.target.checked; price(); };
function price() {
  const t = total(), inn = has(key()), label = !t ? 'In your cart' : inn ? `Add extras, ${money(t)}` : `Add to cart, ${money(t)}`, after = sub() + t;
  [$('#addBtn'), $('#barAdd')].forEach(b => { b.classList.toggle('in', !t); }); $('#addBtn').textContent = label; $('#barAdd').textContent = !t ? 'In your cart' : inn ? 'Add extras' : 'Add to cart'; $('#barPrice').textContent = money(t || cost());
  $('#shipHint').textContent = after >= FREE ? 'This order ships free in the US.' : `${money(FREE - after)} away from free US shipping.`; bundle();
}
function buy(e) { if (!has(key())) add(key(), item()); if (hook && !has('hook')) add('hook'); if (chain && !has('chain')) add('chain'); openCart(e.currentTarget); }
$('#addBtn').onclick = $('#barAdd').onclick = buy;

/* ---------- fill the window ---------- */
const SET = [['coral', '64px'], ['sun', '118px'], ['green', '34px']]; const on = { coral: true, sun: false, green: false };
const catcher = '<svg viewBox="0 0 120 240" aria-hidden="true"><path d="M60 0v200" stroke="#fff" stroke-width="2"/><g stroke="none"><circle cx="60" cy="24" r="12" fill="#1fae7c"/><circle cx="60" cy="48" r="9" fill="#ffc02e"/><circle cx="60" cy="78" r="18" fill="#ff4fae"/><circle cx="60" cy="108" r="9" fill="#7fd7ff"/><circle cx="60" cy="134" r="14" fill="#1fae7c"/><circle cx="60" cy="157" r="7" fill="#fff0c4"/><path d="M60 166l24 32-24 36-24-36z" fill="#9fe3ff"/><path d="M60 166v68M36 198h48" stroke="#fff" stroke-width="2"/><g fill="#fff" opacity=".85"><circle cx="55" cy="19" r="3"/><circle cx="53" cy="71" r="5"/><circle cx="55" cy="129" r="3.500"/></g></g></svg>'.replace('3.500', '3.5');
function hangs() {
  const p = piece(); $('#rod').innerHTML = `<div class="hangs fix" style="--d:0px"><span class="art cut"><img src="${cut(id)}" alt="${p.name}"></span><span class="cp"><b>${p.name}</b>${money(p.price)}</span><span class="tg">This piece</span></div>` + SET.map(([k, d]) => { const x = find(k); return `<button class="hangs" data-h="${k}" aria-pressed="${on[k]}" style="--d:${d}"><i class="cord"></i><span class="art">${x.img ? `<img src="${room(k)}" alt="" loading="lazy">` : catcher}</span><span class="cp"><b>${x.name}</b>${money(x.price)}</span><span class="tg"></span></button>`; }).join('');
}
$('#rod').onclick = e => { const b = e.target.closest('[data-h]'); if (b) { on[b.dataset.h] = !on[b.dataset.h]; bundle(); } };
function bundle() {
  const ids = [id, ...SET.map(s => s[0]).filter(k => on[k])], sum = ids.reduce((n, k) => n + (k === id ? cost() : find(k).price), 0), fresh = ids.filter(k => !has(k === id ? key() : k));
  $$('#rod [data-h]').forEach(b => { const o = on[b.dataset.h]; b.setAttribute('aria-pressed', o); $('.tg', b).textContent = o ? 'Added to the set' : 'Hang it too'; });
  $('#setNum').textContent = ids.length === 1 ? 'Just the planter' : `${ids.length} pieces`; $('#setTotal').textContent = money(sum); $('#setLine').textContent = sum >= FREE ? 'Two or three at different heights catch far more light. This set ships free.' : `Two or three at different heights catch far more light. ${money(FREE - sum)} more and it ships free.`;
  $('#setAdd').textContent = !fresh.length ? 'All in your cart' : ids.length === 1 ? 'Add the planter' : ids.length === 2 ? 'Add both to cart' : `Add all ${ids.length} to cart`;
}
$('#setAdd').onclick = e => { [id, ...SET.map(s => s[0]).filter(k => on[k])].forEach(k => { if (k === id) { if (!has(key())) add(key(), item()); } else if (!has(k)) add(k); }); openCart(e.currentTarget); };

/* ---------- show a piece ---------- */
function show() {
  const p = piece(), src = `${IMG}${p.img}.webp`; document.title = `${p.name}, beaded hanging planter | Pebbles and Glass Art`;
  $('#name').textContent = $('#barName').textContent = p.name; sized(); $('#text').textContent = p.text; $('#swName').textContent = C[p.c][0]; $('#view').style.setProperty('--fl', C[p.c][1] + 'aa');
  $('#thumbs').innerHTML = views().map((v, i) => v.t3 ? `<button class="t3" aria-label="3D view in your light"><img src="${cut(id)}" alt=""><span>3D</span></button>` : `<button aria-label="${v.cap}"><img src="${v.room ? room(id) : src}" alt="" style="object-position:${v.op};${v.at ? `transform:scale(2.4);transform-origin:${v.at[0] * 100}% ${v.at[1] * 100}%` : ''}"></button>`).join('');
  $$('#thumbs button').forEach((b, i) => b.onclick = () => gallery(i)); $('#pinImg').src = src; $('#pinImg').alt = `${p.name}, the real piece`; $('#barImg').src = room(id); $('#fitImg').src = cut(id); $('#still').src = cut(id); $('#specImg').src = room(id);
  H && (H.color(p.c), H.clay(PIECES[id].pot)); gallery(seen); light(tod); hangs(); price(); own($('#ownGo').dataset.k || 'lilac'); layPins();
}
addEventListener('cart:sync', price); sync(); show(); fit();

/* ---------- header, sticky buy bar ---------- */
const burger = $('#burger'), nav = $('#nav'); function menu(o) { nav.classList.toggle('on', o); burger.setAttribute('aria-expanded', o); if (!drawer.classList.contains('on')) document.body.classList.toggle('lock', o); }
burger.onclick = () => menu(!nav.classList.contains('on')); addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
const inView = {}; function bar() { const o = !Object.values(inView).some(Boolean) && !drawer.classList.contains('on'); $('#buybar').classList.toggle('on', o); $('#buybar').inert = !o; }
['addBtn', 'setAdd', 'ownGo'].forEach(k => new IntersectionObserver(e => { inView[k] = e[0].isIntersecting; bar(); }).observe($('#' + k))); addEventListener('cart:move', bar);

/* ---------- footer beads ---------- */
$('#drip').innerHTML = Array.from({ length: Math.min(70, Math.round(innerWidth / 27)) }, (_, k) => `<div style="animation-delay:${-(k * .37 % 5)}s">${Array.from({ length: 2 + Math.round(1.6 + 1.6 * Math.sin(k * .62) + (k * 7 % 3) * .5) }, (_, j) => `<i style="--s:${[20, 9, 16, 8][(j + k) % 4]}px;--c:${['#0a8f6c', '#ff3d92', '#1fae7c', '#ffc02e', '#7a45ec', '#2d6cff', '#ff8f5c'][(j * 3 + k * 2) % 7]}"></i>`).join('')}</div>`).join('');

/* ---------- 3D: loads after the page can already sell ---------- */
(async () => {
  try {
    const t = document.createElement('canvas'); if (!(t.getContext('webgl2') || t.getContext('webgl'))) throw 0;
    const m = await import('../gl.js'); H = m.stage({ sky: $('#psky'), beads: $('#pbeads'), solo: true }); H.color(piece().c); H.clay(PIECES[id].pot); document.documentElement.classList.add('gl'); window.__pga = H;
    $('#pbeads').addEventListener('pointerdown', e => H.grab(e.clientX)); new IntersectionObserver(e => H.live(e[0].isIntersecting && !seen)).observe($('#win')); light(tod);
    if (!calm && !touched) { const t0 = performance.now(), go = t => { if (touched) return; const k = Math.min(1, (t - t0) / 3800), v = Math.round(4 + 34 * (1 - Math.pow(1 - k, 3))); $('#sun').value = v; light(v); if (k < 1) requestAnimationFrame(go); }; requestAnimationFrame(go); }   /* the sun comes up once */
  } catch (e) { document.documentElement.classList.add('no-gl'); $('#still').hidden = false; }
})();

/* ---------- design notes for the client call: ?notes=1 ---------- */
const WHY = {
  view: ['Why the page opens in a window', 'Glass only makes sense with light behind it. Moving the sun shows what a photo cannot, and the real photos are one tap away so nobody feels tricked. Name, price and Add to cart are on the first screen on computers, and a buy bar keeps them there on phones.'],
  closer: ['Why the close-ups come next', 'At a market people pick the piece up. Here they tap it. It answers "is it well made?" with your own photo instead of claims.'],
  fit: ['Why there is a window tool', 'Size is the most common reason people hesitate or return something that hangs. Seeing it to scale in their own window removes the doubt. It follows the size they picked above, an idea Nano Exotics uses well with its six sizes.'],
  set: ['Why we suggest a set', 'One planter is below the free shipping line and two pieces pass it. It raises the order value by helping, without discounts or pressure.'],
  count: ['Why we list everything', 'Nano Exotics tells buyers exactly how many beads and strands they get, and it makes the price feel fair. The numbers here are samples until we measure your pieces, and they change with the size.'],
  know: ['Why the questions sit here', 'By now people want small facts: cleaning, outdoors, breakage. Anyone still unsure can send a message instead of leaving.'],
  own: ['Why custom comes last', 'If none of the four is right, this keeps the visitor. The request opens with their color already filled in.']
};
if (qs.has('notes')) $$('[data-why]').forEach(s => { const w = WHY[s.dataset.why], d = document.createElement('div'); d.className = 'why'; d.innerHTML = `<b>${w[0]}</b>${w[1]}`; s.prepend(d); });
