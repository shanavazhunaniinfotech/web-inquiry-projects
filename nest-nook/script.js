(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = { get(k){ try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };

/* ---------- Product data (sizes and prices as listed on nest-nook.com) ---------- */
const BOX = {
  24: { w: 32, d: 32, cols: 6, rows: 4, kind: 'sock', name: '24 compartments', use: 'Socks and small things' },
  7:  { w: 32, d: 32, cols: 1, rows: 7, kind: 'bra',  name: '7 compartments',  use: 'Bras and soft tops' },
  6:  { w: 32, d: 17, cols: 6, rows: 1, kind: 'roll', name: '6 compartments',  use: 'Rolled tops' },
  8:  { w: 28, d: 15, cols: 4, rows: 2, kind: 'brief', name: '8 compartments', use: 'Underwear' }
};
const PAL = {
  Beige:  { wall: '#EFE6CC', in: '#DCD1B1', trim: '#3A2620', note: 'Warm cream with dark brown trim.' },
  Grey:   { wall: '#5F6264', in: '#47494B', trim: '#34373A', note: 'Dark grey all over.' },
  Yellow: { wall: '#F8F2D3', in: '#EAE2B9', trim: '#D3C890', note: 'Pale, creamy yellow with light trim.' }
};
const PACK = 34.99;
const UPS = [
  { id: 'window',  img: 'up-window',  name: 'Fabric storage box with window', opt: 'Small, one box', why: 'One small box, for shoes', price: 12.97 },
  { id: 'divider', img: 'up-divider', name: 'Slim divided box', opt: 'Beige, 38.5 × 10 × 11 cm', why: 'For belts. Needs 11 cm of height', price: 9.12 },
  { id: 'basket',  img: 'up-basket',  name: 'Woven basket with lid', opt: 'One, small, 29 × 19 × 12 cm', why: 'One small basket, for the shelf', price: 15.11 },
  { id: 'trays',   img: 'up-trays',   name: 'Clear drawer trays', opt: 'Set of 7', why: 'For jewellery and make-up', price: 14.63 }
];
let colour = 'Beige', unit = 'cm', dest = 'CA';
const money = n => 'CA$' + n.toFixed(2);
const num = cm => unit === 'cm' ? String(+cm.toFixed(1)) : (cm / 2.54).toFixed(1);
const len = cm => num(cm) + ' ' + unit;

/* ---------- Drawing: everything is in millimetres, so boxes stay to scale ---------- */
const slots = n => { const b = BOX[n], out = [], cw = b.w * 10 / b.cols, ch = b.d * 10 / b.rows;
  for (let r = 0; r < b.rows; r++) for (let c = 0; c < b.cols; c++) out.push({ x: (c + .5) * cw, y: (r + .5) * ch, w: cw, h: ch, c, r }); return out; };

function boxArt(n, p) {
  const b = BOX[n], W = b.w * 10, H = b.d * 10; let g = '';
  for (let c = 1; c < b.cols; c++) { const x = W / b.cols * c; let d = `M${x} 7`;
    if (n == 24) for (let r = 0; r < 4; r++) d += `q${r % 2 ? 7 : -7} ${(H - 14) / 8} 0 ${(H - 14) / 4}`; else d += `V${H - 7}`; g += `<path d="${d}"/>`; }
  for (let r = 1; r < b.rows; r++) { const y = H / b.rows * r; g += `<path d="M7 ${y}H${W - 7}"/>`; }
  return `<rect x="4" y="9" width="${W}" height="${H}" rx="9" fill="#2b2214" opacity=".2"/>
  <rect width="${W}" height="${H}" rx="7" fill="${p.wall}"/><rect x="7" y="7" width="${W - 14}" height="${H - 14}" rx="3" fill="${p.in}"/>
  <path d="M7 7H${W - 7}V17H17V${H - 7}H7Z" fill="#000" opacity=".1"/>
  <g fill="none" stroke="${p.trim}" stroke-width="3" opacity=".85">${g}</g>
  <rect x="2.500" y="2.500" width="${W - 5}" height="${H - 5}" rx="5.500" fill="none" stroke="${p.trim}" stroke-width="5"/>`.replace(/\.500/g, '.5');
}
function itemArt(kind, w, h, c) {
  const line = c === '#33302E' || c === '#4A2B21' || c === '#44484C' ? 'rgba(255,255,255,.26)' : 'rgba(60,40,20,.28)';
  const X = w / 2, Y = h / 2, r = (rx, extra = '') => `<rect x="${-X}" y="${-Y}" width="${w}" height="${h}" rx="${rx}" fill="${c}"/>${extra}`;
  const sh = `<rect x="${-X + 1}" y="${-Y + 4}" width="${w}" height="${h}" rx="12" fill="#2b2214" opacity=".2"/>`;
  if (kind === 'sock') return sh + r(15, `<path d="M${-X + 9} ${Y - 12}V${-Y + 18}q0-9 7-9t7 9V${Y - 20}q0 9 6 9t6-9V${-Y + 13}" fill="none" stroke="${line}" stroke-width="3" stroke-linecap="round"/>`);
  if (kind === 'brief') return sh + r(9, `<path d="M${-X} ${-Y + 15}H${X}M${-X + 14} ${-Y + 22}V${Y - 7}M0 ${-Y + 22}V${Y - 7}M${X - 14} ${-Y + 22}V${Y - 7}" stroke="${line}" stroke-width="2"/>`);
  if (kind === 'roll') return sh + r(18, `<rect x="${-X + 8}" y="${-Y + 6}" width="8" height="${h - 12}" rx="4" fill="#fff" opacity=".22"/><path d="M${-X + 7} ${Y - 15}q${X - 7} 17 ${w - 14} 0M${-X + 14} ${Y - 9}q${X - 14} 9 ${w - 28} 0" fill="none" stroke="${line}" stroke-width="2.5"/>`);
  const one = x => `M${x - 60} ${Y - 6}C${x - 66} ${-Y * .5} ${x - 40} ${-Y} ${x} ${-Y}S${x + 66} ${-Y * .5} ${x + 60} ${Y - 6}Q${x} ${Y + 10} ${x - 60} ${Y - 6}Z`;
  const both = one(-64) + one(64);
  return `<path d="${both}" transform="translate(1 5)" fill="#2b2214" opacity=".22"/><path d="M-10 ${Y - 16}h20v14h-20zM-124 ${Y - 14}l-13 -4v12l13 6zM124 ${Y - 14}l13 -4v12l-13 6z" fill="${c}"/><path d="${both}" fill="${c}"/>
  <path d="M-108 ${Y - 12}Q-104 ${-Y + 13} -64 ${-Y + 11}M20 ${Y - 12}Q24 ${-Y + 13} 64 ${-Y + 11}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".28"/><path d="${both}" fill="none" stroke="${line}" stroke-width="2"/>`;
}
const SIZE = { sock: [40, 62], brief: [58, 60], roll: [41, 142], bra: [270, 42] };
const TONE = { sock: ['#7E6455', '#E9DDC4', '#4A2B21', '#F7F5EF'], brief: ['#F7F5EF', '#EAD9C6', '#C98F84'], roll: ['#D9A97E', '#D9A97E', '#D9A97E', '#44484C', '#44484C', '#44484C'], bra: ['#A85B52', '#A85B52', '#E6C9A5', '#E6C9A5', '#EFE3CB', '#EFE3CB', '#EFE3CB'] };
const tone = (k, s) => k === 'sock' ? TONE.sock[s.r] : k === 'brief' ? TONE.brief[(s.c + s.r) % 3] : TONE[k][s.c + s.r];

function drawerArt(W, D) { // inside width/depth in mm
  let grain = ''; for (let i = 1; i < 6; i++) { const y = D / 6 * i; grain += `<path d="M0 ${y}C${W * .3} ${y - 9} ${W * .6} ${y + 9} ${W} ${y - 3}"/>`; }
  return `<rect x="-14" y="-6" width="${W + 28}" height="${D + 62}" rx="10" fill="#2b2214" opacity=".16"/>
  <rect x="-22" y="-22" width="${W + 44}" height="${D + 44}" rx="8" fill="#C99B66"/><rect x="-22" y="-22" width="${W + 44}" height="8" rx="4" fill="#DDB585"/>
  <rect width="${W}" height="${D}" fill="#E7CDA5"/><g fill="none" stroke="#C99B66" stroke-width="1.5" opacity=".5">${grain}</g>
  <path d="M0 0H${W}V14H14V${D}H0Z" fill="#6b4417" opacity=".2"/>
  <rect x="-36" y="${D + 12}" width="${W + 72}" height="34" rx="6" fill="#B98650"/><rect x="-36" y="${D + 12}" width="${W + 72}" height="7" rx="3.5" fill="#D5A66F"/>
  <rect x="${W / 2 - 50}" y="${D + 42}" width="100" height="15" rx="7.5" fill="#5E4326"/>`;
}

/* ---------- Problem and solution drawer ---------- */
const messEl = $('#messDrawer'), messIn = $('.mess-in');
let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
(() => {
  const W = 664, D = 512, at = { 24: [8, 8], 7: [336, 8], 6: [8, 334], 8: [350, 342] };
  let boxes = '', items = [];
  for (const n of [24, 7, 6, 8]) {
    const [bx, by] = at[n], k = BOX[n].kind, [w, h] = SIZE[k];
    boxes += `<g class="bx" style="transition-delay:${[24, 7, 6, 8].indexOf(n) * 90}ms"><g transform="translate(${bx} ${by})">${boxArt(n, PAL.Beige)}</g></g>`;
    slots(n).forEach(s => {
      const big = k === 'bra' ? 135 : k === 'roll' ? 75 : 45;
      items.push({ x: bx + s.x, y: by + s.y, mx: big + rnd() * (W - 2 * big), my: 55 + rnd() * (D - 110), a: Math.round(rnd() * (k === 'bra' ? 70 : 340) - (k === 'bra' ? 35 : 170)), art: itemArt(k, w, h, tone(k, s)), o: rnd() });
    });
  }
  messEl.innerHTML = `<svg viewBox="-40 -26 ${W + 80} ${D + 88}" role="img" aria-label="A drawer seen from above. Before, clothes are jumbled together. After, each piece sits in its own compartment.">${drawerArt(W, D)}${boxes}${items.sort((a, b) => a.o - b.o).map(() => '<g class="it"></g>').join('')}</svg>`;
  const gs = $$('.it', messEl);
  gs.forEach((g, i) => { g.innerHTML = items[i].art; });
  const set = (s, instant) => {
    messEl.dataset.state = s; messIn.dataset.now = s;
    gs.forEach((g, i) => { const t = items[i];
      g.style.transitionDelay = instant ? '0ms' : (s === 'after' ? 260 + i * 22 : i * 8) + 'ms';
      g.style.transform = s === 'after' ? `translate(${t.x}px,${t.y}px) rotate(0deg) scale(1)` : `translate(${t.mx}px,${t.my}px) rotate(${t.a}deg) scale(1.38)`; });
    $$('[data-mess]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mess === s));
  };
  let touched = false;
  $$('[data-mess]').forEach(b => b.onclick = () => { touched = true; set(b.dataset.mess); });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return set('after', true);
  set('before', true);
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); setTimeout(() => touched || set('after'), 900); } }, { threshold: .6 });
  io.observe(messEl);
})();

/* ---------- The four boxes, to scale ---------- */
function drawBoxes() {
  const p = PAL[colour];
  $('#boxes').innerHTML = [24, 7, 6, 8].map(n => { const b = BOX[n], W = b.w * 10, H = b.d * 10;
    return `<li><svg viewBox="-6 -6 332 ${H + 58}" role="img" aria-label="${b.name}, seen from above">${boxArt(n, p)}${slots(n).map(s => `<g transform="translate(${s.x} ${s.y})">${itemArt(b.kind, ...SIZE[b.kind], tone(b.kind, s))}</g>`).join('')}
      <g stroke="#8B8F86" stroke-width="1.5"><path d="M1 ${H + 25}v10M${W - 1} ${H + 25}v10M1 ${H + 30}H${W / 2 - 56}M${W / 2 + 56} ${H + 30}H${W - 1}"/></g><text class="dimt" x="${W / 2}" y="${H + 38}" text-anchor="middle">${len(b.w)}</text></svg>
      <h3>${b.name}</h3><p>${b.use}</p><p class="sz">${num(b.w)} × ${num(b.d)} × ${num(10)} ${unit}</p></li>`; }).join('');
}

/* ---------- Fit guide: tries every order and rotation, keeps the best layout ---------- */
const fit = { w: 68, d: 52, h: 14 };
function pack(W, D) {
  const ids = [24, 7, 6, 8]; let best = { n: 0, area: 0, at: [] };
  const go = (left, put, area) => {
    if (put.length > best.n || (put.length === best.n && area > best.area)) best = { n: put.length, area, at: put.slice() };
    if (best.n === 4) return;
    for (const id of left) { const b = BOX[id];
      for (const [w, d, rot] of [[b.w, b.d, 0], [b.d, b.w, 1]]) { if (rot && b.w === b.d) continue;
        const xs = [0, ...put.map(q => q.x + q.w)], ys = [0, ...put.map(q => q.y + q.d)];
        for (const y of new Set(ys)) for (const x of new Set(xs)) {
          if (x + w > W + 1e-6 || y + d > D + 1e-6 || put.some(q => x < q.x + q.w && q.x < x + w && y < q.y + q.d && q.y < y + d)) continue;
          put.push({ id, x, y, w, d, rot }); go(left.filter(i => i !== id), put, area + w * d); put.pop();
          if (best.n === 4) return; } } } };
  go(ids, [], 0); return best.at;
}
const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1);
$('#fitDrawer').innerHTML = `<svg viewBox="0 0 900 740" role="img" aria-label="Your drawer from above, with the boxes that fit"><g id="fd0"></g>${[24, 7, 6, 8].map(n => `<g class="fitb" id="fb${n}"></g>`).join('')}</svg>`;
function drawFit() {
  const { w, d, h } = fit, msg = $('#fitMsg'), ok = v => v >= 8 && v <= 200;
  if (!ok(w) || !ok(d) || !(h > 0)) { msg.innerHTML = 'Add all three measurements and we’ll lay the boxes out for you.'; return; }
  const put = pack(w, d), W = w * 10, D = d * 10, shallow = h < 10, out = [24, 7, 6, 8].filter(n => !put.some(q => q.id === n));
  const s = Math.min(800 / (W + 72), 690 / (D + 90)), ox = 450 - W * s / 2, oy = 6 + 22 * s;
  $('#fd0').innerHTML = `<g transform="translate(${ox} ${oy}) scale(${s})">${drawerArt(W, D)}</g>`;
  $('#fitCap').textContent = `Your drawer: ${len(w)} wide, ${len(d)} deep`;
  const gx = put.length ? (w - Math.max(...put.map(q => q.x + q.w))) * 5 : 0, gy = put.length ? (d - Math.max(...put.map(q => q.y + q.d))) * 5 : 0;
  for (const n of [24, 7, 6, 8]) { const g = $('#fb' + n), q = put.find(q => q.id === n);
    g.innerHTML = boxArt(n, PAL[colour]) + `<g transform="translate(${BOX[n].w * 5} ${BOX[n].d * 5})${q && q.rot ? ' rotate(-90)' : ''}"><circle r="31" fill="#fff"/><text y="11" text-anchor="middle" style="font:600 32px Familjen,sans-serif;fill:#2B2D2A">${n}</text></g>`;
    g.style.opacity = q ? (shallow ? .35 : 1) : 0;
    if (q) { const x = ox + (q.x * 10 + gx) * s, y = oy + (q.y * 10 + gy) * s;
      g.style.transform = q.rot ? `translate(${x + q.w * 10 * s}px,${y}px) rotate(90deg) scale(${s})` : `translate(${x}px,${y}px) rotate(0deg) scale(${s})`; } }
  const nm = n => `the ${n}`, count = ['None', 'One', 'Two', 'Three', 'All four'][put.length];
  msg.innerHTML = shallow ? `<b>Too shallow to close.</b>The boxes are ${len(10)} tall and your drawer is ${len(h)}. A closet shelf would work better.`
    : put.length === 4 ? `<b>All four fit.</b>Here’s one way to lay them out. Leave a little wiggle room, since fabric isn’t perfectly square.`
    : put.length ? `<b>${count} of the four ${put.length === 1 ? 'fits' : 'fit'}.</b>There isn’t room for ${list(out.map(nm))}-compartment box${out.length > 1 ? 'es' : ''} here. Use ${out.length > 1 ? 'them' : 'it'} in another drawer or on a shelf.`
    : `<b>None of the boxes fit flat.</b>The smallest needs ${num(28)} × ${num(15)} ${unit}. Try a bigger drawer or a closet shelf.`;
}
const F = { w: $('#fw'), d: $('#fd'), h: $('#fh') };
const fillFit = () => { for (const k in F) F[k].value = Number.isFinite(fit[k]) ? num(fit[k]) : ''; };
for (const k in F) F[k].addEventListener('input', () => { const v = parseFloat(F[k].value.replace(',', '.')); fit[k] = v * (unit === 'in' ? 2.54 : 1); drawFit(); });

/* ---------- Options ---------- */
function setUnit(u) { unit = u;
  $$('[data-unit]').forEach(b => b.setAttribute('aria-pressed', b.dataset.unit === u));
  $$('[data-cm]').forEach(e => e.textContent = len(+e.dataset.cm)); $$('[data-u]').forEach(e => e.textContent = u);
  fillFit(); drawBoxes(); drawFit(); renderCart(); }
$$('[data-unit]').forEach(b => b.onclick = () => setUnit(b.dataset.unit));
const shipNote = () => dest === 'CA' ? 'Free shipping. Estimated 9\u2060–\u206016 days, from China.' : 'Shipping is worked out at checkout. Estimated 9\u2060–\u206020 days, from China.';
$$('[name=colour]').forEach(r => r.onchange = () => { colour = r.value; $('#colName').textContent = colour; $('#colNote').textContent = PAL[colour].note; drawBoxes(); drawFit(); });
$$('[name=dest]').forEach(r => r.onchange = () => { dest = r.value; $('#destNote').textContent = shipNote(); setUnit(dest === 'US' ? 'in' : 'cm'); });
$('#colNote').textContent = PAL.Beige.note; $('#destNote').textContent = shipNote();

/* ---------- Cart ---------- */
let cart = store.get('nn-cart'); if (!Array.isArray(cart)) cart = [];
cart = cart.filter(l => l && l.q > 0 && (PAL[l.c] || UPS.some(u => u.id === l.id)));
const dlg = $('#cart');
const mini = c => `<svg viewBox="-6 -6 676 524" aria-hidden="true">${[[24, 0, 0], [7, 334, 0], [6, 0, 334], [8, 334, 334]].map(([n, x, y]) => `<g transform="translate(${x} ${y})">${boxArt(n, PAL[c])}</g>`).join('')}</svg>`;
const keyOf = l => l.id || 'pack-' + l.c;
function renderCart() {
  const n = cart.reduce((a, l) => a + l.q, 0), packs = cart.some(l => l.c), adds = cart.some(l => l.id);
  $('[data-count]').textContent = n; $('.cart-btn').setAttribute('aria-label', `Open cart, ${n} item${n === 1 ? '' : 's'}`);
  $('#lines').innerHTML = cart.length ? cart.map(l => { const u = UPS.find(x => x.id === l.id), nm = u ? u.name : 'Drawer organizer, 4-pack', k = keyOf(l);
    return `<div class="line"><div class="th">${u ? `<img src="assets/${u.img}.webp" alt="">` : mini(l.c)}</div><div><h3>${nm}</h3><p>${u ? u.opt : l.c}</p>
      <div class="row"><div class="qty"><button type="button" data-q="-1" data-k="${k}" aria-label="${l.q > 1 ? 'One fewer' : 'Remove'}: ${nm}">−</button><b>${l.q}</b><button type="button" data-q="1" data-k="${k}" aria-label="One more: ${nm}">+</button></div><span class="amt">${money((u ? u.price : PACK) * l.q)}</span></div></div></div>`; }).join('')
      + (packs ? `<a class="measure" href="#fit" data-close-cart>Is your drawer at least ${len(10)} high inside? Check the fit</a>` : '')
    : `<div class="empty"><p>Nothing here yet. The 4-pack is a good place to start.</p><a class="btn" href="#set" data-close-cart>Shop the 4-pack</a></div>`;
  const ups = UPS.filter(u => !cart.some(l => l.id === u.id)).slice(0, 3);
  $('#ups').hidden = !ups.length;
  $('#ups').innerHTML = `<h3>While you’re at it</h3><p>A few small things for the rest of the closet.</p>` + ups.map(u => `<div class="up"><img src="assets/${u.img}.webp" width="84" height="84" alt=""><div><h4>${u.name}</h4><p>${u.why}</p><b>${money(u.price)}</b></div><button type="button" data-add="${u.id}" aria-label="Add ${u.name}">Add</button></div>`).join('');
  const total = cart.reduce((a, l) => a + l.q * (l.id ? UPS.find(u => u.id === l.id).price : PACK), 0);
  $('#cartFoot').innerHTML = cart.length ? `<div class="sum"><span>Subtotal</span><span>${money(total)}</span></div><p>${dest === 'US' ? 'US shipping is worked out at checkout.' : packs ? 'The 4-pack ships free to Canada.' + (adds ? ' Shipping for other items is shown at checkout.' : '') : 'Shipping is shown at checkout.'}</p><button class="btn" type="button" data-checkout>Go to checkout</button>` : '';
  store.set('nn-cart', cart);
}
const add = l => { const f = cart.find(x => keyOf(x) === keyOf(l)); f ? f.q++ : cart.push({ ...l, q: 1 }); renderCart(); };
const openCart = () => { if (!dlg.open) dlg.showModal(); };
$('#buy').onsubmit = e => { e.preventDefault(); add({ c: colour }); openCart(); $('.cart-body').scrollTop = 0; };
$('[data-open-cart]').onclick = openCart;
dlg.addEventListener('click', e => {
  if (e.target === dlg) return dlg.close();
  const b = e.target.closest('button,a'); if (!b) return;
  if (b.matches('[data-close-cart]')) dlg.close();
  else if (b.dataset.q) { const l = cart.find(x => keyOf(x) === b.dataset.k); l.q += +b.dataset.q; if (l.q < 1) cart = cart.filter(x => x !== l); const sel = `[data-k="${b.dataset.k}"][data-q="${b.dataset.q}"]`; renderCart(); ($(sel, dlg) || $('header button', dlg)).focus(); }
  else if (b.dataset.add) { add({ id: b.dataset.add }); ($('[data-add]', dlg) || $('header button', dlg)).focus({ preventScroll: true }); }
  else if ('checkout' in b.dataset && !$('.demo', dlg)) b.insertAdjacentHTML('afterend', '<p class="demo" role="status">This is a design preview, so checkout is switched off here.</p>');
});

/* ---------- Header and mobile bar ---------- */
const mb = $('.menu-btn'), mn = $('#mnav'), menu = o => { mn.hidden = !o; mb.setAttribute('aria-expanded', o); };
mb.onclick = () => menu(mn.hidden); mn.onclick = () => menu(false);
addEventListener('keydown', e => { if (e.key === 'Escape' && !mn.hidden) { menu(false); mb.focus(); } });
if ('IntersectionObserver' in window) {
  const seen = new Map(), bar = $('#mbar'), io = new IntersectionObserver(es => { es.forEach(e => seen.set(e.target, e.isIntersecting || (e.target.matches('.hero .btn') && e.boundingClientRect.top > 0))); const on = ![...seen.values()].some(Boolean); bar.classList.toggle('on', on); bar.inert = !on; });
  [$('.hero .btn'), $('#boxes'), $('#buy'), $('.end'), $('.foot')].forEach(e => io.observe(e));
}
setUnit('cm');
})();
