(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---- Sample menu and prices: change everything here ---- */
const FREE_SETUP = 1500, SETUP = 120;
const DISHES = [
  ['paella', 'Seafood paella', 'Mussels, shrimp, squid and saffron rice, finished with lemon.', 16, 'sea', '#8A2412'],
  ['tacos', 'Street tacos', 'Corn tortillas, slow-cooked meat, fresh salsa and lime.', 11, 'meat', '#0A5F68'],
  ['garden', 'Rainbow garden bowl', 'Avocado, chickpeas, sweet potato and crisp greens.', 9, 'veg', '#23592C'],
  ['fig', 'Fig and prosciutto', 'Fresh figs, soft eggs, hard cheese and almonds.', 9, 'meat', '#4C2163'],
  ['shrimp', 'Garlic shrimp pasta', 'Seared shrimp, cherry tomatoes and green onion.', 13, 'sea', '#A33708'],
  ['board', 'Cheese and charcuterie', 'Brie, cured meats, olives, grapes and pickles.', 10, 'meat', '#7A1535'],
  ['chicken', 'Spiced chicken bowl', 'Chicken, egg, corn, edamame and red cabbage.', 11, 'meat', '#93205E'],
  ['basil', 'Basil chicken skillet', 'Chicken, sweet peppers, tomato and parmesan.', 12, 'meat', '#173F78'],
  ['salad', 'Olive and walnut salad', 'Leaves, feta, olives, red onion and walnuts.', 8, 'veg', '#4B5413']
].map(([id, name, text, price, type, c]) => ({ id, name, text, price, type, c, per: true, img: `../assets/${id}-s.webp`, big: `../assets/${id}.webp` }));
const EXTRAS = [
  ['mint', 'Mint and lime cooler bar', 7, true, 'x-mint', ['tacos', 'paella']],
  ['cups', 'Strawberry cream cups', 6, true, 'x-cups', ['garden', 'salad', 'chicken']],
  ['service', 'Two servers for 4 hours', 280, false, 's-buffet', ['paella', 'basil']],
  ['cake', 'Chocolate party cake', 85, false, 'x-cake', ['shrimp', 'board']],
  ['linen', 'Plates, glasses and linen', 5, true, 'o-wed', ['fig']],
  ['taste', 'Tasting box for two', 45, false, 'shrimp-s', []]
].map(([id, name, price, per, img, goes]) => ({ id, name, price, per, goes, img: `../assets/${img}.webp` }));
const OCC = [
  ['Weddings', 'o-wed', 'Long white wedding table with flowers', 100, ['paella', 'board', 'garden', 'basil', 'salad'], 'Five sharing dishes down one long table, with something for every guest.'],
  ['Birthdays', 'o-toast', 'Friends raising a toast under string lights', 40, ['tacos', 'paella', 'board', 'salad'], 'Food people can hold in one hand, with a drink in the other.'],
  ['Office lunches', 'o-office', 'Shared lunch dishes on a white table', 25, ['chicken', 'garden', 'tacos'], 'Fresh, quick and on time, so the 1 pm meeting still happens.'],
  ['Private dinners', 'o-dinner', 'Plated dinner in a candlelit room', 12, ['fig', 'shrimp', 'salad'], 'Three courses at your own table, served one by one.']
];
const ALL = Object.fromEntries([...DISHES, ...EXTRAS].map(d => [d.id, d])), isDish = d => DISHES.includes(d);
const state = { guests: 30, on: ['paella', 'tacos', 'board', 'salad'] };
const money = n => '$' + n.toLocaleString('en-US'), cost = d => d.per ? d.price * state.guests : d.price, has = id => state.on.includes(id);
const say = t => { $('#live').textContent = t; }, X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

/* ---- Build repeated content ---- */
$('#plates').innerHTML = DISHES.map(d => `<div class="plate" data-id="${d.id}"><img src="${d.big}" alt=""></div>`).join('');
$('#dishes').innerHTML = DISHES.map(d => `<article class="dish" data-type="${d.type}" data-id="${d.id}"><div class="slot" role="img" aria-label="${d.name} seen from above"></div><div class="dt"><h3>${d.name}</h3><b>${money(d.price)}</b></div><p>${d.text}</p><button class="add" type="button" data-t="${d.id}" aria-label="${d.name}"></button></article>`).join('');
$('#olist').innerHTML = OCC.map((o, i) => `<div class="oi${i ? '' : ' on'}" data-p="${i}"><button class="ob" type="button" aria-expanded="${!i}">${o[0]} <span>${money(o[4].reduce((s, id) => s + ALL[id].price, 0))} a guest</span></button><div class="od"><div><p>${o[5]}</p><div class="orow"><button class="btn" type="button" data-occ="${i}">Use this menu</button><div class="mini">${o[4].map(id => `<img src="${ALL[id].img}" alt="${ALL[id].name}" loading="lazy">`).join('')}</div></div></div></div></div>`).join('');
$('#oimgs').innerHTML = OCC.map((o, i) => `<img src="../assets/${o[1]}.webp" alt="${o[2]}" loading="lazy"${i ? '' : ' class="on"'}>`).join('');
$('#ticks').innerHTML = Array.from({ length: 12 }, (_, i) => `<path d="M200 ${i % 3 ? 24 : 20}V${i % 3 ? 36 : 46}" stroke="#1A3FD6" stroke-width="${i % 3 ? 3 : 5}" stroke-linecap="round" transform="rotate(${i * 30} 200 200)"/>`).join('');

/* ---- One render keeps every part of the page in step ---- */
let printed = [];
function render() {
  const items = state.on.map(id => ALL[id]), food = items.reduce((s, d) => s + cost(d), 0), setup = food >= FREE_SETUP || !food ? 0 : SETUP;
  const pp = items.filter(isDish).reduce((s, d) => s + d.price, 0), put = (k, v) => $$(`[data-${k}]`).forEach(e => e.textContent = v);
  put('guests', state.guests); put('count', items.length); put('pp', money(pp)); put('total', money(food + setup)); put('setup', !food ? money(0) : setup ? money(setup) : 'Free');
  if (document.activeElement !== $('#fg')) $('#fg').value = state.guests;
  $$('[data-t]').forEach(b => { const on = has(b.dataset.t); b.setAttribute('aria-pressed', on); if (b.matches('.add')) b.textContent = on ? 'Added' : 'Add to my party'; else $('b', b).textContent = on ? '✓' : '+'; });
  $('#goalT').textContent = !food ? `Setup and clear-up is free from ${money(FREE_SETUP)}` : setup ? `${money(FREE_SETUP - food)} more and we set up and clear up for free` : 'Setup and clear-up is free on this order';
  $('#goalB').style.transform = `scaleX(${Math.min(1, food / FREE_SETUP)})`;
  $('#lines').innerHTML = items.length ? items.map(d => `<li><img src="${d.img}" alt=""><span>${d.name}<small>${money(d.price)}${d.per ? ' a guest' : ''}</small></span><b>${money(cost(d))}</b><button class="rm" type="button" data-rm="${d.id}" aria-label="Remove ${d.name}">${X}</button></li>`).join('') : '<li class="none">Your party is empty. Add a dish from the menu, or start with an extra below.</li>';
  const ups = EXTRAS.filter(x => !has(x.id)).map(x => [x, x.goes.filter(has).length]).sort((a, b) => b[1] - a[1]).slice(0, 3).map(a => a[0]);
  $('#upT').hidden = !ups.length;
  $('#ups').innerHTML = ups.map(x => { const m = x.goes.find(has); return `<div class="up"><img src="${x.img}" alt=""><span>${x.name}<small>${money(x.price)}${x.per ? ' a guest' : ''}${m ? `, good with ${ALL[m].name.toLowerCase()}` : ''}</small></span><button class="add" type="button" data-up="${x.id}" aria-label="Add ${x.name}">Add</button></div>`; }).join('');
  $('#mList').innerHTML = items.length ? items.map(d => `<li class="${printed.includes(d.id) ? '' : 'new'}"><img src="${d.img}" alt="">${d.name}</li>`).join('') : '<li class="txt">Your dishes will show here</li>'; printed = [...state.on];
  $('[data-taste]').textContent = has('taste') ? 'Added. See my party' : 'Add a tasting box, $45';
}
const bump = () => { const b = $('.bag'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); };
function toggle(id, force) { const on = force ?? !has(id); state.on = state.on.filter(x => x !== id); if (on) state.on.push(id); render(); bump(); say(`${ALL[id].name} ${on ? 'added to' : 'removed from'} your party`); }
function setGuests(n) { state.guests = Math.min(150, Math.max(10, Math.round(n) || 10)); render(); $('#fg').value = state.guests; }

/* ---- The tablecloth: plates start around the headline and glide to their place in the menu ---- */
const cloth = $('#cloth'), layer = $('#plates');
// x and y are a share of the first screen, s is the size at 1440 x 900
const WIDE = { paella: [.075, .8, 450], tacos: [.915, .27, 330], garden: [.925, .86, 430], fig: [.105, .25, 290], shrimp: [.315, 1.040, 270], board: [.68, 1.050, 300], chicken: [1.005, .555, 190], basil: [-.005, .5, 200], salad: [.5, 1.090, 220] };
// phones and tablets: x is a share of the width, y is the distance below the end of the hero text
const TALL = { paella: [.5, 196, 270], tacos: [1.010, 108, 170], garden: [-.01, 112, 180], fig: [.03, 285, 170], board: [.99, 290, 180], shrimp: [-.6, 200, 150], chicken: [1.600, 200, 130], basil: [-.6, 200, 130], salad: [1.600, 200, 130] };
const pl = DISHES.map((d, i) => ({ id: d.id, i, el: $(`.plate[data-id=${d.id}]`), slot: $(`.dish[data-id=${d.id}] .slot`), x: 0, y: 0, s: .2, r: -120 - i * 30, live: false }));
const tags = ['paella', 'tacos', 'garden'].map(id => { const b = document.createElement('button'); b.type = 'button'; b.className = 'tag'; b.dataset.t = id; b.setAttribute('aria-label', `${ALL[id].name}, ${money(ALL[id].price)} a guest`); b.innerHTML = `${ALL[id].name} ${money(ALL[id].price)} <b aria-hidden="true">+</b>`; $('#hero').after(b); return { el: b, p: pl.find(p => p.id === id) }; });
let W, H, mx = 0, my = 0, t0 = performance.now();
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = t => t * t * (3 - 2 * t);
function measure() {
  W = document.documentElement.clientWidth; H = innerHeight; const c = cloth.getBoundingClientRect(), small = W <= 900, set = small ? TALL : WIDE, foot = $('.hin').getBoundingClientRect().bottom - c.top, heroH = $('#hero').offsetHeight;
  const k = small ? clamp(W / 390, .8, 1.600) : clamp(Math.min(W / 1440, heroH / 900), .5, 1.500);
  pl.forEach(p => { const [x, y, s] = set[p.id], r = p.slot.getBoundingClientRect(); p.a = [x * W, small ? foot + y * k : y * heroH, s * k / 440]; p.shown = r.width > 0; if (p.shown) p.b = [r.left - c.left + r.width / 2, r.top - c.top + r.height / 2, r.width / 440]; p.side = p.b[0] < W * .4 ? -1 : 1; });
  const live = pl.filter(p => p.shown), y0 = Math.min(...live.map(p => p.b[1]));
  pl.forEach(p => { p.fly = Math.abs(p.b[1] - y0) < 8; p.end = p.fly ? Math.max(H * .42, p.b[1] - H * .82) : H * .4; });
}
function frame(now) {
  const top = -cloth.getBoundingClientRect().top, age = now - t0; let moving = false;
  if (top < cloth.offsetHeight + 100) pl.forEach(p => {
    if (!p.live) { if (calm || age > 150 + p.i * 90) p.live = true; else { p.x = W / 2; p.y = p.a[1] + H * .3; moving = true; } }
    // First row: glides from the hero to its slot. Other rows: leave by the side, then roll in along their own row, never over text
    const q = calm ? +(top > H * .3) : ease(clamp(top / p.end)), l = i => p.a[i] + (p.b[i] - p.a[i]) * q, d = (1 - q) * p.a[2] * 26;
    let tx = l(0) + mx * d, ty = l(1) + my * d, ts = l(2), tr = (1 - q) * (p.i % 2 ? 24 : -18);
    if (!p.fly && !calm) {
      const out = p.a[0] < W / 2 ? -260 : W + 260, inn = p.side < 0 ? -W * .3 - 240 : W * 1.300 + 240, r = clamp((top - p.b[1] + H * 1.120) / (H * .34)), away = q > .98 || r > 0;
      if (away) { const g = 1 - Math.pow(1 - r, 3); tx = inn + (p.b[0] - inn) * g; ty = p.b[1]; ts = p.b[2]; tr = (tx - p.b[0]) / (220 * ts) * 57.300; if (!p.away) { p.x = tx; p.y = ty; p.s = ts; p.r = tr; } }
      else { tx = p.a[0] + (out - p.a[0]) * q + mx * d; ty = p.a[1] + my * d; ts = p.a[2]; tr = tr - q * 90; if (p.away) { p.x = out; p.y = ty; p.s = ts; p.r = tr; } }
      p.away = away;
    }
    if (p.live) { const e = calm ? 1 : .11; p.x += (tx - p.x) * e; p.y += (ty - p.y) * e; p.s += (ts - p.s) * e; p.r += (tr - p.r) * e; if (Math.abs(tx - p.x) + Math.abs(ty - p.y) > .3) moving = true; }
    p.q = q; p.el.style.transform = `translate3d(${p.x}px,${p.y}px,0) rotate(${p.r}deg) scale(${p.s})`; p.el.classList.toggle('gone', !p.shown || !p.live);
  });
  const lead = pl.find(p => p.fly); $('.mhead').style.opacity = !lead ? 1 : clamp((lead.q - .78) / .2);
  tags.forEach(({ el, p }) => { const w = el.offsetWidth, R = 220 * p.s; el.style.transform = `translate3d(${clamp(p.x - w / 2, 12, W - w - 12)}px,${p.y + (W <= 900 ? R * .3 : p.y + R > H - 60 ? R * .12 : R * .62)}px,0)`; el.classList.toggle('off', p.q > .12 || !p.live || (W <= 900 && p.id !== 'paella')); });
  clock(); requestAnimationFrame(frame);
}
$$('.dish').forEach(d => { const p = pl.find(p => p.id === d.dataset.id); d.addEventListener('pointerenter', () => p.el.classList.add('hov')); d.addEventListener('pointerleave', () => p.el.classList.remove('hov')); });
if (!calm && matchMedia('(hover:hover)').matches) addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; mx *= -2; my *= -2; }, { passive: true });

/* ---- The plate clock ---- */
const TIMES = [600, 990, 1080, 1290], steps = $$('.steps li'), hh = $('#hh'), mh = $('#mh'); let shownT = 600;
function clock() {
  const g = $('#dgrid').getBoundingClientRect(); if (g.bottom < -50 || g.top > innerHeight + 50) return;
  const mid = innerHeight * .55, c = steps.map(s => { const r = $('img', s).getBoundingClientRect(); return r.top + r.height / 2; });
  let t = TIMES[0]; for (let i = 0; i < 3; i++) if (mid >= c[i]) t = TIMES[i] + (TIMES[i + 1] - TIMES[i]) * ease(clamp((mid - c[i]) / (c[i + 1] - c[i]) * 1.250));
  shownT += (t - shownT) * (calm ? 1 : .12);
  hh.setAttribute('transform', `rotate(${shownT / 2} 200 200)`); mh.setAttribute('transform', `rotate(${shownT * 6} 200 200)`);
}

/* ---- Side drawer and phone menu ---- */
const drawer = $('#drawer'), shade = $('#shade'); let back;
function openD() { back = document.activeElement; shade.classList.add('on'); drawer.inert = false; drawer.classList.add('on'); document.body.classList.add('lock'); $('.x', drawer).focus({ preventScroll: true }); }
function closeD(refocus = true) { if (!drawer.classList.contains('on')) return; drawer.classList.remove('on'); drawer.inert = true; shade.classList.remove('on'); document.body.classList.remove('lock'); if (refocus && back) back.focus({ preventScroll: true }); }
shade.onclick = () => closeD();
drawer.addEventListener('keydown', e => { if (e.key !== 'Tab') return; const f = $$('button,a[href]', drawer), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } });
const nav = $('#nav'), burger = $('.burger'), topBar = $('#top');
const solid = () => topBar.classList.toggle('solid', scrollY > 40 || nav.classList.contains('on'));
const menu = on => { nav.classList.toggle('on', on); burger.setAttribute('aria-expanded', on); burger.setAttribute('aria-label', on ? 'Close menu' : 'Open menu'); solid(); };
burger.onclick = () => menu(!nav.classList.contains('on')); addEventListener('scroll', solid, { passive: true }); solid();
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeD(); menu(false); } });

/* ---- Occasions ---- */
function openO(i) { const im = $$('#oimgs img'); if (im[i].classList.contains('on')) return; $$('.oi').forEach((x, k) => { x.classList.toggle('on', k === i); $('.ob', x).setAttribute('aria-expanded', k === i); }); im.forEach(x => { x.classList.toggle('was', x.classList.contains('on')); }); im.forEach((x, k) => x.classList.toggle('on', k === i)); }

document.addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset;
  if (d.g) setGuests(state.guests + +d.g);
  else if (d.t) toggle(d.t);
  else if (d.rm) { toggle(d.rm, false); ($('.rm', drawer) || $('.x', drawer)).focus(); }
  else if (d.up) { toggle(d.up, true); ($('[data-up]', drawer) || $('.x', drawer)).focus({ preventScroll: true }); }
  else if (d.occ) { const o = OCC[d.occ]; state.on = [...o[4]]; setGuests(o[3]); bump(); say(`${o[0]} menu loaded`); openD(); }
  else if (b.matches('.ob')) openO(+b.parentNode.dataset.p);
  else if ('taste' in d) { if (!has('taste')) toggle('taste', true); openD(); }
  else if ('open' in d) openD();
  else if ('close' in d) closeD(b.tagName !== 'A');
  else if (d.f) { $$('[data-f]').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.dish').forEach(x => x.hidden = d.f !== 'all' && x.dataset.type !== d.f); measure(); }
  if (b.closest('#nav')) menu(false);
});

/* ---- Sentence form and party card ---- */
const form = $('#form'), done = $('#done'), dt = $('#date'), iso = d => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const day = () => new Date(dt.value + 'T12:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
const card = () => { $('#mName').textContent = $('#party').value.trim() || 'Your Miami party'; $('#mDate').textContent = dt.value ? day() : 'Date to be picked'; };
dt.min = iso(new Date()); $('#party').addEventListener('input', card); dt.addEventListener('input', card); card();
const pen = document.createElement('canvas').getContext('2d');
const fit = el => { const c = getComputedStyle(el); pen.font = `${c.fontWeight} ${c.fontSize} ${c.fontFamily}`; el.style.width = Math.ceil(pen.measureText(el.value || el.placeholder).width - parseFloat(c.fontSize) * .03 * (el.value || el.placeholder).length + 36) + 'px'; }, fits = ['#party', '#name', '#contact'].map(s => $(s));
fits.forEach(el => el.addEventListener('input', () => fit(el))); const fitAll = () => fits.forEach(fit); fitAll();
$('#fg').addEventListener('input', e => { const n = +e.target.value; if (n >= 10 && n <= 150) { state.guests = Math.round(n); render(); } });
const RULES = {
  fg: v => +v >= 10 && +v <= 150 ? '' : 'Enter 10 to 150 guests. For more, please call us.',
  date: v => !v ? 'Choose your party date.' : v < dt.min ? 'Choose a date from today on.' : '',
  name: v => v.trim() ? '' : 'Tell us your name.',
  contact: v => /^\S+@\S+\.\S{2,}$/.test(v.trim()) || (/^[\d\s()+.-]+$/.test(v) && v.replace(/\D/g, '').length >= 10) ? '' : 'Enter a full phone number or email so we can reply.'
};
function check(id) { const el = $('#' + id), m = RULES[id](el.value); $('#e-' + id).textContent = m; el.setAttribute('aria-invalid', !!m); el.setAttribute('aria-describedby', 'e-' + id); return !m; }
Object.keys(RULES).forEach(id => $('#' + id).addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') check(id); }));
form.onsubmit = e => {
  e.preventDefault(); const bad = Object.keys(RULES).filter(id => !check(id)); if (bad.length) return $('#' + bad[0]).focus();
  $('h3', done).textContent = `Thank you, ${$('#name').value.trim().split(' ')[0]}.`;
  $('p', done).textContent = `We have your party plan for ${state.guests} guests on ${day()}. We'll check the date and send your fixed price to ${$('#contact').value.trim()}.`;
  form.hidden = true; done.hidden = false; done.focus();
};
$('#again').onclick = () => { done.hidden = true; form.hidden = false; $('#name').focus(); };

/* ---- Open now, in Miami time ---- */
(() => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  const h = +p.hour, end = p.weekday === 'Sun' ? 0 : p.weekday === 'Sat' ? 21 : 18;
  $('#open').textContent = h >= 9 && h < end ? `Open now until ${end - 12} pm` : 'Closed now. Send your plan any time.';
})();

/* ---- Layout notes for the client: add ?notes=1 to the link ---- */
if (new URLSearchParams(location.search).get('notes') === '1') {
  const T = {
    1: ['Hero: calm page, exciting food', 'With a clean white page, the food is the only colour, so people look at it first. The message, the main button and dish prices are all visible before any scrolling.'],
    2: ['Menu: straight after the hero', 'The same plates slide into the menu with a clear price under each one. Visitors keep scrolling to see where they land, and they reach the prices without looking for them.'],
    3: ['Occasions: a quick start', 'A bride and an office manager need different things. Each one opens their own event and gets a ready menu with a price in one click.'],
    4: ['The day: remove the worry', 'The biggest fear is that something goes wrong. The plate clock moves through the party day, so it is easy to understand and easy to remember.'],
    5: ['Reviews: proof at the right moment', 'Reviews come after the price and the plan, when people start looking for proof. They will come from your Google Business Profile.'],
    6: ['Tasting box: a small first yes', 'Some visitors like the food but are not ready to book. A low-cost box is an easy first step, and you still win the customer.'],
    7: ['Booking: one sentence, not a long form', 'A normal form feels like work. Filling in one friendly sentence feels quick, and the party card beside it shows the dishes and total. Requests can go straight to your new business email.'],
    8: ['Questions, map and hours', 'These answer the last doubts. The details will match your Google Business Profile, which helps people find you in local search.']
  };
  $$('[data-note]').forEach(s => { const n = T[s.dataset.note], d = document.createElement('aside'); d.className = 'why'; d.innerHTML = `<b>${n[0]}</b>${n[1]}${s.dataset.note === '1' ? ' <a href="./">See the design without notes</a>' : ''}`; ($('.hin,.wrap', s)).prepend(d); if (!$('.wrap', s) || !$('.wrap', s).matches('.occ,.tgrid,.pgrid,.qa')) return; d.style.gridColumn = '1/-1'; });
}

/* ---- Start ---- */
render(); measure(); requestAnimationFrame(frame);
new ResizeObserver(() => { measure(); fitAll(); }).observe(cloth); addEventListener('resize', measure); addEventListener('load', measure); document.fonts && document.fonts.ready.then(() => { measure(); fitAll(); });
if ('IntersectionObserver' in window) { const vis = new Set([$('#hero')]), io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)); $('.mbar').classList.toggle('off', vis.size > 0); }); io.observe($('#hero')); io.observe($('#plan')); }
})();
