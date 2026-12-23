import { $, $$, money, calm, C, P, FREE, IMG, find, room, add, has, sync, openCart, drawer, toast } from './cart.js';
import './flecks.js';

/* ---------- shop ---------- */
$('#grid').innerHTML = P.map((p, i) => `<li class="item i${i}" data-type="${p.type}"><button class="pic" data-view="${p.id}" aria-label="Look closer at ${p.name}"><img src="${room(p.id)}" alt="${p.name}: ${p.line}" loading="lazy"><img class="real" src="${IMG}${p.img}.webp" alt="" loading="lazy" style="--op:${p.op || '50% 50%'}"></button><div class="lab"><div><h3>${p.name}</h3><p>${p.line}</p></div><b>${money(p.price)}</b><button class="btn buy" data-add="${p.id}">Add to cart</button></div></li>`).join('');
const types = ['Everything', ...new Set(P.map(p => p.type))];
$('#chips').innerHTML = types.map((t, i) => `<button aria-pressed="${!i}">${t}</button>`).join('');
$('#chips').onclick = e => { let b = e.target.closest('button'); if (!b) return; if (b.className === 'now') b = $('#chips button'); pick(b, i => b.textContent === types[0] || i.type === b.textContent); };
function pick(b, keep) { $$('#chips button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#chips .now')?.remove(); $$('.item').forEach((el, i) => el.hidden = !keep(P[i])); $('#grid').classList.toggle('even', P.some(p => !keep(p))); }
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
  view.innerHTML = `<button class="x" aria-label="Close">&#215;</button><div class="pic"><img src="${room(p.id)}" alt="${p.name} in evening light"><figure><img src="${IMG}${p.img}.webp" alt="${p.name}, the real piece" style="object-position:${p.op || '50% 50%'}"><figcaption>The real piece</figcaption></figure></div><div class="info"><h2 id="vName">${p.name}</h2><p class="price">${money(p.price)}</p><p>${p.text}</p><dl><div><dt>Style</dt><dd>${p.line}</dd></div><div><dt>Made</dt><dd>By hand, ${p.type === 'Bouquets' ? 'to order' : 'one only'}</dd></div><div><dt>Ships</dt><dd>Wrapped and boxed, free from ${money(FREE)}</dd></div></dl><button class="btn buy full" data-add="${p.id}">Add to cart</button>${p.c ? `<a class="lnk" href="planter/?piece=${p.id}">See it in your light</a>` : `<button class="lnk" data-ask="${p.id}">Ask for it in other colors</button>`}</div>`;
  view.showModal(); sync();
}
view.onclick = e => { if (e.target === view || e.target.closest('.x')) view.close(); const a = e.target.closest('[data-ask]'); if (a) { const p = find(a.dataset.ask); view.close(); ask({ 'Hanging planters': 'Hanging planter', 'Hanging strands': 'Hanging strand', Bouquets: 'Bouquet' }[p.type] || p.type, `Like ${p.name}, but in `); } };

/* ---------- swatches ---------- */
function swatches(el, items, pick, first) { items.forEach(([key, name, hex]) => { const b = document.createElement('button'); b.type = 'button'; b.style.setProperty('--c', hex); b.setAttribute('aria-label', name); b.title = name; b.setAttribute('aria-pressed', key === first); b.onclick = () => { $$('button', el).forEach(x => x.setAttribute('aria-pressed', x === b)); pick(key, hex, name); }; el.append(b); }); }

/* ---------- hero ---------- */
let H = null, heroId = 'orchid';
function heroBtn() { const p = find(heroId), im = $('#htImg'), src = `${IMG}${p.img}.webp`; if (im.getAttribute('src') !== src) im.src = src; im.style.objectPosition = p.op; $('#htName').textContent = p.name; $('#htPrice').textContent = money(p.price); $('#htMore').href = `planter/?piece=${p.id}`; $('#htAdd').textContent = has(heroId) ? 'In your cart' : 'Add to cart'; }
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
$('#bqAdd').onclick = e => { let shot = ''; if (B) try { shot = B.shot(); } catch (x) { } bqN = Date.now(); add('bq' + bqN, { id: 'bq' + bqN, name: 'Your bouquet', price: bqPrice(), line: `${stems.length} stems, ${pot[0].toLowerCase()} pot`, shot: shot || `${IMG}posy.webp` }); openCart(e.currentTarget); };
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
addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
burger.onclick = () => menu(!nav.classList.contains('on')); nav.onclick = e => { if (e.target.closest('a')) menu(false); };
const seenBy = {}; ['hero', 'planter', 'shop', 'bouquet', 'dots', 'custom', 'end'].forEach(id => new IntersectionObserver(e => { seenBy[id] = e[0].isIntersecting; bar(); }).observe($('#' + id)));
function bar() { $('#bar').classList.toggle('on', !Object.values(seenBy).some(Boolean) && scrollY > 500 && !drawer.classList.contains('on')); }
addEventListener('cart:sync', heroBtn); addEventListener('cart:move', bar); sync();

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
  const box = $('#string'), path = $('#thread'), tiny = $('#tiny'), pics = $$('img', box), COL = ['#067a58', '#e58aa4', '#0a8f6c', '#e3bd78', '#c79a4b', '#1c9a5a', '#6f9fb0', '#067a58']; let len = 0, spots = [];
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
$('#drip').innerHTML = Array.from({ length: Math.min(70, Math.round(innerWidth / 27)) }, (_, k) => `<div style="animation-delay:${-(k * .37 % 5)}s">${Array.from({ length: 2 + Math.round(1.6 + 1.6 * Math.sin(k * .62) + (k * 7 % 3) * .5) }, (_, j) => `<i style="--s:${[20, 9, 16, 8][(j + k) % 4]}px;--c:${['#0a8f6c', '#e58aa4', '#1fae7c', '#e3bd78', '#c79a4b', '#6f9fb0', '#d98a5f'][(j * 3 + k * 2) % 7]}"></i>`).join('')}</div>`).join('');
$$('[data-cat]').forEach(a => a.addEventListener('click', () => $$('#chips button').find(b => b.textContent.trim() === a.dataset.cat)?.click()));

/* ---------- design notes for the client call: add ?notes=1 ---------- */
const WHY = {
  hero: ['Why it opens like this', 'Your reference sites sell a mood: dark green, gold and evening light. This page keeps that mood and adds something none of them can show in a photo, beads that move. The curtain makes people stop and touch, and the price and Shop button are there from the first second.'],
  planter: ['Why the planter is next', 'The same beads become your best known piece. People can spin it, change the flowers, see the real photo and buy it in one tap. Today the only way to order is a message on Instagram.'],
  end: ['Why it ends like this', 'Most pages end in small print. This one closes the curtain and gives a last clear step to people who read everything and are ready to buy.'],
  gifts: ['Why gifts by price', 'BobbleSprig and BeadLeaves both do this. Many buyers are looking for a present and start from a budget, so one tap shows only the pieces that fit it.'],
  maker: ['Why the maker gets a section', 'Elisan Arts sells the person as much as the piece. Your photo and a few lines in your own words go here. It is the one thing a bigger shop cannot copy.'],
  homes: ['Why buyers get this space', 'All four of your reference shops show reviews. We left the cards empty on purpose and will fill them with your real ones. Five kind words from Instagram messages are enough to start.'],
  insta: ['Why Instagram sits here', 'Her audience lives there, and most first-time visitors will not buy today. Following keeps them close for the next piece. It comes after the shop and custom orders so it never pulls ready buyers away.'],
  shop: ['Why the shop comes this early', 'People coming from Instagram already like the work. They want to know what is available and how much it costs. Price and Add to cart are always visible, and "One made" gives an honest reason not to wait.'],
  bouquet: ['Why the bouquet builder is here', 'This is your Pick, Mix, Create table from the markets, brought online. It opens with six stems so nobody faces an empty pot, and the price updates with every tap. Things people make themselves are harder to leave behind.'],
  close: ['Why this follows the products', 'By now the question is "will it reach me in one piece, and how do I hang it?". These three answers sit right where that doubt starts.'],
  dots: ['Why dot art has its own space', 'It is a different craft at a higher price, so it needs a moment to show the work behind it. Choosing a palette leads straight into a custom request.'],
  custom: ['Why the form is this short', 'Custom work is in your bio, but a DM is easy to lose. Two fields and a choice keep it easy to send, and every request lands in one inbox.'],
  markets: ['Why the markets matter online', 'A real stall in real places builds trust. The email sign-up gives you a list you own, so you can announce new pieces without depending on Instagram.'],
  faq: ['Why questions close the page', 'These answers remove the last reasons not to buy. They are also written so Google and AI assistants can quote them directly, which supports the SEO, AEO and GEO you asked for.']
};
{ const w = new URLSearchParams(location.search).get('ask'); if (w) ask('Hanging planter', w.slice(0, 120)); }
if (new URLSearchParams(location.search).has('notes')) $$('[data-why]').forEach(s => { const w = WHY[s.dataset.why], d = document.createElement('div'); d.className = 'why'; d.innerHTML = `<b>${w[0]}</b>${w[1]}`; s.prepend(d); });
