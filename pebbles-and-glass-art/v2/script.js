import { $, $$, money, calm, C, P, FREE, IMG, PHOTO, find, room, add, has, sync, openCart, drawer } from './cart.js';
import { pc, swatches, hang, notes } from './wall.js';
import './flecks.js';

/* ---------- shop ---------- */
$('#grid').innerHTML = P.map(p => `<li class="item" data-type="${p.type}"><button class="tile" style="--t:${p.tint}" data-view="${p.id}" aria-label="Look closer at ${p.name}"><img class="room" src="${room(p.id)}" alt="${p.name}: ${p.line}" width="800" height="1000" loading="lazy"><span class="flag">${p.type === 'Bouquets' ? 'Made to order' : 'One made'}</span><img class="real" src="${PHOTO}${p.photo}.webp" alt="" loading="lazy" style="object-position:${p.op || '50% 50%'}"></button><div class="lab"><h3>${p.name}</h3><b>${money(p.price)}</b><p>${p.line}</p><button class="btn sm" data-add="${p.id}">Add</button></div></li>`).join('');
const types = ['Everything', ...new Set(P.map(p => p.type))];
$('#chips').innerHTML = types.map((t, i) => `<button aria-pressed="${!i}">${t}</button>`).join('');
$('#chips').onclick = e => { let b = e.target.closest('button'); if (!b) return; if (b.className === 'now') b = $('#chips button'); pick(b, i => b.textContent === types[0] || i.type === b.textContent); };
function pick(b, keep) { $$('#chips button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#chips .now')?.remove(); $$('.item').forEach((el, i) => el.hidden = !keep(P[i])); }
$$('[data-price]').forEach(a => a.addEventListener('click', () => { const [lo, hi] = a.dataset.price.split('-').map(Number); pick(null, p => p.price >= lo && p.price < hi); $('#chips').insertAdjacentHTML('beforeend', `<button class="now" aria-pressed="true">${$('b', a).textContent}</button>`); }));
$('#flip').onclick = e => { const b = e.currentTarget, o = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', o); $('#grid').classList.toggle('real-on', o); };
const FROM = money(Math.min(...P.map(p => p.price))); $$('[data-from]').forEach(e => e.textContent = FROM);
document.addEventListener('click', e => {
  const a = e.target.closest('[data-add]'); if (a) { if (!has(a.dataset.add)) add(a.dataset.add); if (view.open) view.close(); openCart(a); }
  const v = e.target.closest('[data-view]'); if (v) { e.preventDefault(); look(v.dataset.view); }
});
const view = $('#view');
function look(id) {
  const p = find(id);
  view.innerHTML = `<button class="x" aria-label="Close">&#215;</button><div class="v-pics"><div class="tile"><img class="room" src="${room(p.id)}" alt="${p.name} in window light"></div><figure><img src="${PHOTO}${p.photo}.webp" alt="${p.name}, the real piece" style="object-position:${p.op || '50% 50%'}"><figcaption>The real piece</figcaption></figure></div><div class="info"><h2 id="vName">${p.name}</h2><p class="price">${money(p.price)}</p><p>${p.text}</p><dl><div><dt>Style</dt><dd>${p.line}</dd></div><div><dt>Made</dt><dd>By hand, ${p.type === 'Bouquets' ? 'to order' : 'one only'}</dd></div><div><dt>Ships</dt><dd>Wrapped and boxed, free from ${money(FREE)}</dd></div></dl><button class="btn full" data-add="${p.id}">Add to cart</button>${p.c ? `<a class="lnk" href="planter/?piece=${p.id}">See it in your light</a>` : `<button class="lnk" data-ask="${p.id}">Ask for it in other colors</button>`}</div>`;
  view.showModal(); sync();
}
view.onclick = e => { if (e.target === view || e.target.closest('.x')) view.close(); const a = e.target.closest('[data-ask]'); if (a) { const p = find(a.dataset.ask); view.close(); ask({ 'Hanging planters': 'Hanging planter', 'Hanging strands': 'Hanging strand', Bouquets: 'Bouquet' }[p.type] || p.type, `Like ${p.name}, but in `); } };

/* ---------- the planter rail: pick a flower, the next one slides to the front ---------- */
const RAIL = ['orchid', 'ruby', 'sky', 'ivory']; let cur = 0;
$('#rail').innerHTML = RAIL.map((id, i) => `<button class="slot" data-i="${i}" aria-label="Show ${find(id).name}"><span class="hang">${pc(id, '', !i)}</span></button>`).join('');
function rail() {
  const p = find(RAIL[cur]); $$('.slot').forEach((s, i) => { const d = (i - cur + 4) % 4; s.style.setProperty('--d', d); s.classList.toggle('now', !d); s.tabIndex = d ? 0 : -1; });
  $('#planter').style.setProperty('--t', p.tint); $('#htName').textContent = p.name; $('#htPrice').textContent = money(p.price); $('#htMore').href = `planter/?piece=${p.id}`; $$('#heroSw button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === p.c)); heroBtn();
}
function heroBtn() { $('#htAdd').textContent = has(RAIL[cur]) ? 'In your cart' : 'Add to cart'; }
swatches($('#heroSw'), RAIL.map(i => find(i).c).map(k => [k, C[k][0], C[k][1]]), 'pink', k => { cur = RAIL.findIndex(i => find(i).c === k); rail(); });
$('#rail').onclick = e => { const b = e.target.closest('.slot'); if (b) { cur = +b.dataset.i; rail(); } };
$('#htAdd').onclick = e => { if (!has(RAIL[cur])) add(RAIL[cur]); openCart(e.currentTarget); }; rail(); hang();

/* ---------- bouquet: rendered stems set into a rendered pot. Units are pot widths, so it scales freely ---------- */
const POTS = [['Blue', '#4c66d8'], ['Red', '#c81f33'], ['Green', '#17714b'], ['White', '#f4f4f6']], POT = 14, MAX = 12, MIN = 3;
const ST = { bloom: ['Open flower', 6], tulip: ['Tulip', 6], berry: ['Berry cluster', 5], spray: ['Bud spray', 4], fern: ['Green fern', 3] };
const SEAT = [[0, .1], [-19, .22], [20, .18], [-9, .62], [12, .68], [-37, .42], [37, .45], [5, -.12], [-29, .8], [31, .84], [-52, .68], [52, .7]];
let col = 'pink', pot = 'Blue', bqN = 0, stems = [['bloom', 'pink'], ['tulip', 'lilac'], ['berry', 'coral'], ['bloom', 'blue'], ['spray', 'cream'], ['fern', 'pink']];
const src = ([k, c]) => `${IMG}st-${k === 'fern' ? 'fern' : `${k}-${c}`}.webp`, label = ([t, c]) => t === 'fern' ? ST[t][0] : `${C[c][0]} ${ST[t][0].toLowerCase()}`;
$('#stemBtns').innerHTML = Object.entries(ST).map(([k, [n, p]]) => `<button data-s="${k}"><i><img alt="" width="420" height="860"></i><span>${n}</span><b>${money(p)}</b></button>`).join('');
const tint = () => $$('#stemBtns button').forEach(b => $('img', b).src = src([b.dataset.s, col])); tint();
swatches($('#stemSw'), Object.keys(C).map(k => [k, C[k][0], C[k][1]]), 'pink', k => { col = k; tint(); });
swatches($('#potSw'), POTS.map(p => [p[0], p[0], p[1]]), 'Blue', k => { pot = k; $('#potImg').src = `${IMG}pot${k}.webp`; });
const bqPrice = () => POT + stems.reduce((n, s) => n + ST[s[0]][1], 0);
let drawn = [];
function bq(msg = '') {
  const box = $('#stems'); stems.forEach((s, i) => { let el = drawn[i]; const key = s.join(); if (!el) { el = document.createElement('img'); el.alt = ''; el.className = 'stem new'; el.width = 420; el.height = 860; box.append(el); drawn[i] = el; requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('new'))); } if (el.dataset.k !== key) { el.dataset.k = key; el.src = src(s); } el.style.cssText = `--a:${SEAT[i][0]}deg;--y:${SEAT[i][1]};z-index:${Math.round(SEAT[i][1] * 10) + 3}`; });
  drawn.splice(stems.length).forEach(e => e.remove());
  $('#bqList').innerHTML = stems.map((s, i) => `<li><button data-i="${i}" aria-label="Remove ${label(s)}" title="Remove ${label(s)}"><img src="${src(s)}" alt="" width="420" height="860"></button></li>`).join('') + '<li class="empty"></li>'.repeat(MAX - stems.length);
  $('#bqNum').textContent = `${stems.length} stem${stems.length === 1 ? '' : 's'} and pot`; $('#bqTotal').textContent = money(bqPrice());
  const need = MIN - stems.length; $('#bqAdd').disabled = need > 0; $('#bqHint').textContent = need > 0 ? `Add ${need} more to finish it` : msg;
}
$('#stemBtns').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (stems.length >= MAX) return bq('The pot is full. Remove one to swap it.'); stems.push([b.dataset.s, col]); bq(stems.length === MAX ? 'That fills the pot nicely.' : ''); };
$('#bqList').onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; stems.splice(i, 1); bq(); ($$('#bqList button')[Math.min(i, stems.length - 1)] || $('#bqClear')).focus({ preventScroll: true }); };
$('#bqClear').onclick = () => { stems = []; bq(); };
const MIXES = [['pink', 'coral', 'cream'], ['blue', 'lilac', 'cream'], ['red', 'pink', 'lilac'], ['coral', 'cream', 'blue'], ['lilac', 'pink', 'blue']]; let mix = 0;
$('#bqLuck').onclick = () => { const m = MIXES[mix++ % MIXES.length]; stems = ['bloom', 'tulip', 'berry', 'bloom', 'spray', 'fern', 'tulip', 'berry', 'fern'].map((t, i) => [t, m[(i + mix) % 3]]); bq(); };
function shot() {   /* the picture of their own bouquet for the cart */
  const c = document.createElement('canvas'), g = c.getContext('2d'), u = 72; c.width = 260; c.height = 260; g.translate(130, 176); g.save(); g.beginPath(); g.rect(-130, -176, 260, 180); g.clip();
  drawn.map((el, i) => [el, ...SEAT[i]]).sort((a, b) => a[2] - b[2]).forEach(([el, a, y]) => { g.save(); g.rotate(a * Math.PI / 180); g.drawImage(el, -1.13 * u, (-3.315 + y) * u, 2.26 * u, 4.63 * u); g.restore(); });
  g.restore(); g.drawImage($('#potImg'), -2.315 * u, -1.593 * u, 4.63 * u, 4.096 * u); return c.toDataURL('image/webp', .85);
}
$('#bqAdd').onclick = e => { let s = ''; try { s = shot(); } catch (x) { } bqN = Date.now(); add('bq' + bqN, { id: 'bq' + bqN, name: 'Your bouquet', price: bqPrice(), line: `${stems.length} stems, ${pot.toLowerCase()} pot`, shot: s || `${IMG}posy.webp`, tint: '#e6e2ea' }); openCart(e.currentTarget); };
bq();

/* ---------- dot art ---------- */
const PAL = [['Gold', '#e2a42f'], ['Emerald', '#12a06c'], ['Lagoon', '#1f86d0'], ['Orchid', '#e8418d']]; let pal = 'Gold';
$('#spin').innerHTML = PAL.map(([k]) => `<img src="${IMG}dot${k}.webp" alt="" loading="lazy" width="1000" height="1000" data-p="${k}" class="${k === pal ? 'on' : ''}">`).join('');
swatches($('#dotSw'), PAL.map(([k, h]) => [k, k, h]), 'Gold', k => { pal = k; $('#dotAsk').textContent = `Ask for one in ${k}`; $$('#spin img').forEach(i => i.classList.toggle('on', i.dataset.p === k)); });
$('#dotAsk').onclick = () => ask('Dot art', `A mandala in the ${pal} palette`);
if (!calm) { const turn = () => { const b = $('#dots').getBoundingClientRect(); if (b.bottom > 0 && b.top < innerHeight) { $('#spin').style.rotate = (b.top / innerHeight * -38).toFixed(1) + 'deg'; } const c = $('#custom').getBoundingClientRect(); if (c.bottom > 0 && c.top < innerHeight) $('#petal').style.rotate = (c.top / innerHeight * 16).toFixed(1) + 'deg'; }; addEventListener('scroll', turn, { passive: true }); turn(); }

/* ---------- forms ---------- */
function ask(what, idea) { const r = $(`#customForm input[value="${what}"]`); if (r) r.checked = true; const t = $('#cfIdea'); if (t) t.value = idea; $('#custom').scrollIntoView(); if (t) setTimeout(() => { t.focus({ preventScroll: true }); t.setSelectionRange(idea.length, idea.length); }, calm ? 0 : 700); }
const mail = v => /^\S+@\S+\.\S+$/.test(v.trim());
$('#customForm').onsubmit = e => { e.preventDefault(); const i = $('#cfIdea'), m = $('#cfMail'), err = $('#cfErr'); if (!i.value.trim()) { err.textContent = 'Tell us a little about the colors or idea.'; return i.focus(); } if (!mail(m.value)) { err.textContent = 'Enter an email so we can send your price.'; return m.focus(); } e.target.innerHTML = '<div class="done" tabindex="-1"><strong>That is all we need</strong><p>On the live site this goes straight to the studio inbox, and your price and finish date come back by email.</p></div>'; $('.done').focus(); };
$('#joinForm').onsubmit = e => { e.preventDefault(); const m = $('#joinMail'); if (!mail(m.value)) { $('#joinErr').textContent = 'Enter an email address like you@example.com.'; return m.focus(); } e.target.innerHTML = '<p class="lead" role="status">You are on the list. See you at the next market.</p>'; };

/* ---------- mobile bar, footer links ---------- */
const seenBy = {}; function bar() { $('#bar').classList.toggle('on', !Object.values(seenBy).some(Boolean) && scrollY > 500 && !drawer.classList.contains('on')); }
['hero', 'planter', 'shop', 'bouquet', 'dots', 'custom', 'end'].forEach(id => new IntersectionObserver(e => { seenBy[id] = e[0].isIntersecting; bar(); }).observe($('#' + id)));
addEventListener('cart:sync', heroBtn); addEventListener('cart:move', bar); sync();
$$('[data-cat]').forEach(a => a.addEventListener('click', () => $$('#chips button').find(b => b.textContent.trim() === a.dataset.cat)?.click()));
{ const w = new URLSearchParams(location.search).get('ask'); if (w) ask('Hanging planter', w.slice(0, 120)); }

/* ---------- design notes for the client call: add ?notes=1 ---------- */
const WHY = {
  hero: ['Why it opens like this', 'All four sites you sent open with a piece hanging in real window light, because that is the moment people fall for it. Here the small rainbows also move when the visitor moves. The price and Shop button are there from the first second.'],
  gifts: ['Why gifts by price', 'BobbleSprig and BeadLeaves both do this. Many buyers are looking for a present and start from a budget, so one tap shows only the pieces that fit it.'],
  maker: ['Why the maker gets a section', 'Elisan Arts sells the person as much as the piece. Your photo and a few lines in your own words go here. It is the one thing a bigger shop cannot copy.'],
  homes: ['Why buyers get this space', 'All four of your reference shops show reviews. We left the cards empty on purpose and will fill them with your real ones. Five kind words from Instagram messages are enough to start.'],
  planter: ['Why the planter is next', 'This is your best known piece. People change the flowers, see the whole room change with them, and buy in one tap. Today the only way to order is a message on Instagram.'],
  end: ['Why it ends like this', 'Most pages end in small print. This one hangs the pieces up again and gives a last clear step to people who read everything and are ready to buy.'],
  insta: ['Why Instagram sits here', 'Her audience lives there, and most first-time visitors will not buy today. Following keeps them close for the next piece. It comes after the shop and custom orders so it never pulls ready buyers away.'],
  shop: ['Why the shop comes this early', 'People coming from Instagram already like the work. They want to know what is available and how much it costs. Price and Add to cart are always visible, and one button swaps every sunlit picture for your real photo, so nobody feels tricked.'],
  bouquet: ['Why the bouquet builder is here', 'This is your Pick, Mix, Create table from the markets, brought online. It opens with six stems so nobody faces an empty pot, and the price updates with every tap. Things people make themselves are harder to leave behind.'],
  close: ['Why this follows the products', 'By now the question is "will it reach me in one piece, and how do I hang it?". These three answers sit right where that doubt starts.'],
  dots: ['Why dot art has its own space', 'It is a different craft at a higher price, so it needs a moment to show the work behind it. Choosing a palette leads straight into a custom request.'],
  custom: ['Why the form is this short', 'Custom work is in your bio, but a DM is easy to lose. Two fields and a choice keep it easy to send, and every request lands in one inbox.'],
  markets: ['Why the markets matter online', 'A real stall in real places builds trust. The email sign-up gives you a list you own, so you can announce new pieces without depending on Instagram.'],
  faq: ['Why questions close the page', 'These answers remove the last reasons not to buy. They are also written so Google and AI assistants can quote them directly, which supports the SEO, AEO and GEO you asked for.']
};
notes(WHY);
