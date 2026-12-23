import { $, $$, money, calm, C, P, ADD, FREE, IMG, PHOTO, find, room, add, has, sub, sync, openCart, drawer } from '../cart.js';
import { pc, swatches, hang, notes } from '../wall.js';

/* one page, four planters: the flower picks the piece. Close-up positions are per photo. Sizes are samples. */
const PIECES = {
  orchid: { pins: [[.45, .36], [.37, .265], [.52, .56], [.21, .2]] },
  ruby: { pins: [[.66, .295], [.69, .21], [.53, .69], [.49, .08]] },
  sky: { pins: [[.48, .54], [.48, .43], [.73, .6], [.53, .2]], cord: 1 },
  ivory: { pins: [[.43, .37], [.5, .44], [.21, .72], [.455, .22]] }
};
const qs = new URLSearchParams(location.search);
let id = Object.hasOwn(PIECES, qs.get('piece') || '') ? qs.get('piece') : 'orchid', chain = false, hook = false, tod = 22, touched = false;
const piece = () => find(id), photo = () => `${PHOTO}${piece().photo}.webp`;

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

/* ---------- choose the flowers ---------- */
$('#faces').insertAdjacentHTML('beforeend', '<div>' + Object.keys(PIECES).map(i => `<button type="button" data-p="${i}" style="--t:${find(i).tint}" aria-label="${C[find(i).c][0]}, ${find(i).name}"><img src="${IMG}full-${i}.webp" alt="" width="1000" height="1500"></button>`).join('') + '</div>');
$('#faces').onclick = e => { const b = e.target.closest('button'); if (!b) return; id = b.dataset.p; qs.set('piece', id); history.replaceState(null, '', '?' + qs); show(); };
let ownK = 'lilac';
function own(k) { ownK = k; const n = C[k][0].toLowerCase(); $('#ownName').textContent = C[k][0]; $('#ownGo').textContent = `Ask for it in ${n}`; $('#ownGo').href = `../?ask=${encodeURIComponent(`Like ${piece().name}, but with ${n} flowers`)}#custom`; $('#own').style.setProperty('--t', { pink: '#f4ddd6', red: '#f1d9cb', blue: '#dbe5e2', cream: '#f2e6c9', coral: '#f5e0d5', lilac: '#e6e2ea' }[k]); $$('#ownFl img').forEach(i => i.classList.toggle('on', i.dataset.k === k)); }
$('#ownFl').innerHTML = Object.keys(C).map(k => `<img data-k="${k}" src="${IMG}macro-${k}.webp" alt="" width="1200" height="1200" loading="lazy">`).join('');
swatches($('#ownSw'), Object.keys(C).map(k => [k, C[k][0], C[k][1]]), 'lilac', own);

/* ---------- the day: move the sun, the shadow crosses the wall ---------- */
const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
const SKY = ['#d9b79a', '#e3d0b3', '#e8dcc6', '#dfc19b', '#8f7f86'];
function light(v) {
  tod = v; const t = v / 100, m = Math.round((7 + t * 12.5) * 4) * 15, h = Math.floor(m / 60), k = Math.min(3, Math.floor(t * 4)), st = $('#studio').style, say = t < .3 ? 'Low sun comes through the trails' : t < .66 ? 'Every facet throws a flash' : 'The flowers hold the last light', far = Math.abs(t - .5) * 2;
  $('#hour').textContent = `${(h + 11) % 12 + 1}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`; if ($('#light').textContent !== say) $('#light').textContent = say; $('#sun').setAttribute('aria-valuetext', $('#hour').textContent);
  st.setProperty('--wall', mix(SKY[k], SKY[k + 1], t * 4 - k)); st.setProperty('--sx', ((.5 - t) * 1.25).toFixed(3)); st.setProperty('--sy', (1 - far).toFixed(3)); st.setProperty('--far', far.toFixed(3));
}
$('#sun').oninput = e => { touched = true; light(+e.target.value); };

/* ---------- photos ---------- */
const full = $('#full'); $$('.shot').forEach(b => b.onclick = () => { const i = $('img', full); i.src = b.dataset.z === '0' ? room(id) : photo(); i.alt = $('img', b).alt; full.showModal(); }); full.onclick = e => { if (e.target === full || e.target.closest('.x')) full.close(); };

/* ---------- look closer: the camera moves in on the real photo ---------- */
const NOTES = [['Petals you can see through', 'Thin and glassy, so they look lit from inside when the sun is behind them.'], ['Moss that never dries out', 'A small tuft on top hides where the trails begin. No soil, nothing to water.'], ['Cut on every side', 'Each bead is faceted, so the trails flash a little every time the piece turns.'], ['Ready for one hook', 'It comes on its own chain and ring. Lift it out of the box and hang it.']];
let spot = 0;
$('#spots').innerHTML = NOTES.map((n, i) => `<button data-i="${i}"><b>${n[0]}</b><span>${n[1]}</span></button>`).join('');
function cam(i) {
  spot = i; const im = $('#camImg'), W = $('#cam').clientWidth, Ht = $('#cam').clientHeight, nw = im.naturalWidth || 840, nh = im.naturalHeight || 1119, k = Math.max(W / nw, Ht / nh), z = i < 0 ? 1 : 1.75;
  if (i < 0) im.style.transform = 'none'; else { const [px, py] = PIECES[id].pins[i], x = px * nw * k - (nw * k - W) / 2, y = py * nh * k - (nh * k - Ht) / 2, c = (a, v) => Math.min(0, Math.max(a - a * z, a / 2 - v * z)); im.style.transform = `translate(${c(W, x)}px,${c(Ht, y)}px) scale(${z})`; }
  $$('#spots button').forEach((b, n) => b.setAttribute('aria-pressed', n === i)); $('#camOut').hidden = i < 0;
}
$('#spots').onclick = e => { const b = e.target.closest('button'); if (b) cam(+b.dataset.i); }; $('#camOut').onclick = () => { cam(-1); $('#spots button').focus({ preventScroll: true }); };
$('#camImg').onload = () => cam(spot); new ResizeObserver(() => cam(spot)).observe($('#cam'));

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
const SET = [['coral'], ['sun'], ['green']], on = { coral: true, sun: false, green: false };
function hangs() {
  const p = piece(); $('#rod').innerHTML = `<div class="hangs"><span class="hang">${pc(id, p.name)}</span><span class="cp"><b>${p.name}</b>${money(p.price)}<i class="tg">This piece</i></span></div>` + SET.map(([k]) => { const x = find(k); return `<button class="hangs" data-h="${k}" aria-pressed="${on[k]}"><span class="hang">${pc(x.img)}</span><span class="cp"><b>${x.name}</b>${money(x.price)}<i class="tg"></i></span></button>`; }).join(''); hang();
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
  const p = piece(), s = photo(); document.title = `${p.name}, beaded hanging planter | Pebbles and Glass Art`;
  $('#name').textContent = $('#barName').textContent = p.name; sized(); $('#text').textContent = p.text; $('#swName').textContent = C[p.c][0];
  $('#big').innerHTML = pc(id, `${p.name}: ${p.line}`, 1); $$('#faces button').forEach(b => b.setAttribute('aria-pressed', b.dataset.p === id));
  const f = PIECES[id].pins[0]; $$('.shot').forEach((b, i) => { const im = $('img', b); im.src = i ? s : room(id); im.alt = `${p.name}, ${['in morning light', 'the real piece', 'the flowers up close'][i]}`; im.style.cssText = i > 1 ? `transform:scale(1.75);transform-origin:${f[0] * 100}% ${f[1] * 100}%` : i ? `object-position:${p.op}` : ''; b.setAttribute('aria-label', 'Open the photo'); });
  $('#camImg').src = s; $('#camImg').alt = `${p.name}, the real piece`; $('#fitImg').src = `${IMG}full-${id}.webp`; $('#barImg').src = room(id); $('#specImg').src = room(id); $('#fit').style.setProperty('--t', p.tint); $('#barImg').style.setProperty('--t', p.tint);
  light(tod); hangs(); price(); own(ownK); cam(spot);
}
addEventListener('cart:sync', price); sync(); show(); fit();
if (!calm) { const t0 = performance.now(), go = t => { if (touched) return; const k = Math.min(1, Math.max(0, (t - t0) / 3200)), v = Math.round(2 + 24 * (1 - Math.pow(1 - k, 3))); $('#sun').value = v; light(v); if (k < 1) requestAnimationFrame(go); }; requestAnimationFrame(go); }   /* the sun comes up once */

/* ---------- sticky buy bar ---------- */
const inView = {}; function bar() { const o = !Object.values(inView).some(Boolean) && !drawer.classList.contains('on'); $('#buybar').classList.toggle('on', o); $('#buybar').inert = !o; }
['addBtn', 'setAdd', 'ownGo'].forEach(k => new IntersectionObserver(e => { inView[k] = e[0].isIntersecting; bar(); }).observe($('#' + k))); addEventListener('cart:move', bar);

/* ---------- design notes for the client call: ?notes=1 ---------- */
const WHY = {
  view: ['Why the page opens like this', 'The studio picture shows what the glass does with light, and your real photos sit right under it so nobody feels tricked. The buying column stays beside the pictures the whole way down, so price and Add to cart never leave the screen. On phones a buy bar does the same job.'],
  closer: ['Why the close-ups come next', 'At a market people pick the piece up. Here one tap moves the camera in on your own photo. It answers "is it well made?" without making claims.'],
  fit: ['Why there is a window tool', 'Size is the most common reason people hesitate or return something that hangs. Seeing it to scale in their own window removes the doubt. It follows the size they picked above, an idea Nano Exotics uses well with its six sizes.'],
  set: ['Why we suggest a set', 'One planter is below the free shipping line and two pieces pass it. It raises the order value by helping, without discounts or pressure.'],
  count: ['Why we list everything', 'Nano Exotics tells buyers exactly how many beads and strands they get, and it makes the price feel fair. The numbers here are samples until we measure your pieces, and they change with the size.'],
  know: ['Why the questions sit here', 'By now people want small facts: cleaning, outdoors, breakage. Anyone still unsure can send a message instead of leaving.'],
  own: ['Why custom comes last', 'If none of the four is right, this keeps the visitor. The request opens with their color already filled in.']
};
notes(WHY);
