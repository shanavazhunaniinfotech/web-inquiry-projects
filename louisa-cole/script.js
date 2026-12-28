(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---- Sample menu and prices: change everything here ---- */
const FREE_SETUP = 1500, SETUP = 120;
const DISHES = [
  ['paella', 'Seafood paella', 'Mussels, shrimp, squid and saffron rice, finished with lemon.', 16, 'sea'],
  ['tacos', 'Street tacos', 'Corn tortillas, slow-cooked meat, fresh salsa and lime.', 11, 'meat'],
  ['shrimp', 'Garlic shrimp pasta', 'Seared shrimp, cherry tomatoes and green onion.', 13, 'sea'],
  ['basil', 'Basil chicken skillet', 'Chicken, sweet peppers, tomato and shaved parmesan.', 12, 'meat'],
  ['garden', 'Rainbow garden bowl', 'Avocado, chickpeas, sweet potato and crisp greens.', 9, 'veg'],
  ['board', 'Cheese and charcuterie', 'Brie, cured meats, olives, grapes and pickles.', 10, 'meat'],
  ['chicken', 'Spiced chicken bowl', 'Chicken, egg, corn, edamame and red cabbage.', 11, 'meat'],
  ['fig', 'Fig and prosciutto plate', 'Fresh figs, soft eggs, hard cheese and almonds.', 9, 'meat'],
  ['salad', 'Olive and walnut salad', 'Leaves, feta, olives, red onion and toasted walnuts.', 8, 'veg']
].map(([id, name, text, price, type]) => ({ id, name, text, price, type, per: true, img: `assets/${id}.webp` }));
const EXTRAS = [
  ['mint', 'Mint and lime cooler bar', 7, true, 'x-mint', ['tacos', 'paella']],
  ['cups', 'Strawberry cream cups', 6, true, 'x-cups', ['garden', 'salad', 'chicken']],
  ['service', 'Two servers for 4 hours', 280, false, 'x-service', ['paella', 'basil']],
  ['cake', 'Chocolate party cake', 85, false, 'x-cake', ['tacos', 'shrimp']],
  ['linen', 'Plates, glasses and linen', 5, true, 'x-linen', ['board', 'fig']],
  ['taste', 'Tasting box for two', 45, false, 'hands', []]
].map(([id, name, price, per, img, goes]) => ({ id, name, price, per, goes, img: `assets/${img}.webp` }));
const OCC = [
  ['Weddings', 'wedding', 'Long wedding table with white linen and flowers', 100, ['paella', 'board', 'garden', 'basil', 'salad']],
  ['Birthdays and house parties', 'toast', 'Friends raising a toast under string lights', 40, ['tacos', 'paella', 'board', 'salad']],
  ['Office lunches', 'office', 'Shared lunch dishes on a white table', 25, ['chicken', 'garden', 'tacos']],
  ['Private dinners', 'dinner', 'Plated dinner in a candlelit dining room', 12, ['fig', 'shrimp', 'salad']]
];
const ALL = Object.fromEntries([...DISHES, ...EXTRAS].map(d => [d.id, d]));
const state = { guests: 30, on: ['paella', 'tacos', 'board', 'salad'] };
const money = n => '$' + n.toLocaleString('en-US');
const cost = d => d.per ? d.price * state.guests : d.price;
const has = id => state.on.includes(id);
const say = t => { $('#live').textContent = t; };

/* ---- Build repeated content ---- */
$('#picks').innerHTML = DISHES.map(d => `<button class="pick" type="button" data-t="${d.id}" aria-label="${d.name}, ${money(d.price)} a guest" title="${d.name}"><img src="${d.img}" alt="" width="66" height="66"></button>`).join('');
$('#dishes').innerHTML = DISHES.map(d => `<article class="dish" data-type="${d.type}"><img src="${d.img}" alt="${d.name} seen from above" width="124" height="124" loading="lazy"><div><h3>${d.name}</h3><p>${d.text}</p><div class="btm"><b>${money(d.price)}</b><button class="add" type="button" data-t="${d.id}" data-fly aria-label="${d.name}"></button></div></div></article>`).join('');
$('#occ').innerHTML = OCC.map((o, i) => `<article class="oc"><img src="assets/${o[1]}.webp" alt="${o[2]}" loading="lazy"><h3>${o[0]}</h3><p>${o[4].length} dishes, ${money(o[4].reduce((s, id) => s + ALL[id].price, 0))} a guest</p><button class="btn small" type="button" data-occ="${i}">Start with this table</button></article>`).join('');

/* ---- The table ---- */
const box = $('#heroTable');
box.innerHTML = '<div class="cloth"></div>';
let first = true;
function drawTable() {
  const phone = innerWidth <= 640, pitch = phone ? 62 : 98;
  const max = Math.ceil(innerWidth / pitch) + 1, min = phone ? 4 : 5;
  const n = Math.round(min + (max - min) * Math.pow((state.guests - 10) / 140, .62));
  const w = n * pitch + 24;
  box.style.width = w + 'px';
  ['t', 'b'].forEach(side => {
    const seats = $$('.seat.' + side, box);
    while (seats.length > n) seats.pop().remove();
    while (seats.length < n) { const s = document.createElement('i'); s.className = 'seat ' + side; s.style.animationDelay = (first ? seats.length * 35 : 0) + 'ms'; box.append(s); seats.push(s); }
    seats.forEach((s, i) => s.style.left = 12 + pitch * (i + .5) + 'px');
  });
  const ids = state.on.filter(id => DISHES.includes(ALL[id])), seen = Math.min(w, innerWidth) - 24;
  const gap = seen / Math.max(ids.length, 1), size = Math.min(phone ? 104 : 158, Math.max(gap * .94, phone ? 58 : 84));
  const step = Math.min(gap, size * 1.25);
  $$('.platter', box).forEach(p => { if (!ids.includes(p.dataset.id) && !p.classList.contains('out')) { p.classList.add('out'); setTimeout(() => p.remove(), 260); } });
  ids.forEach((id, i) => {
    let p = $(`.platter[data-id="${id}"]:not(.out)`, box);
    if (!p) { p = new Image(); p.src = ALL[id].img; p.alt = ''; p.dataset.id = id; p.className = 'platter in'; p.style.animationDelay = (first ? 350 + i * 170 : 0) + 'ms'; box.append(p); }
    p.style.width = p.style.height = size + 'px';
    p.style.left = w / 2 + (i - (ids.length - 1) / 2) * step + 'px';
  });
  let e = $('.empty', box);
  if (!ids.length && !e) { e = document.createElement('div'); e.className = 'empty'; e.innerHTML = '<span>Your table is empty. Tap a dish.</span>'; box.append(e); }
  if (ids.length && e) e.remove();
  first = false;
}

/* ---- One render keeps every part of the page in step ---- */
function render() {
  const items = state.on.map(id => ALL[id]);
  const food = items.reduce((s, d) => s + cost(d), 0);
  const setup = food >= FREE_SETUP || !food ? 0 : SETUP;
  const pp = items.filter(d => DISHES.includes(d)).reduce((s, d) => s + d.price, 0);
  const put = (k, v) => $$(`[data-${k}]`).forEach(e => e.textContent = v);
  put('guests', state.guests); put('count', items.length); put('pp', money(pp)); put('total', money(food + setup));
  put('setup', !food ? money(0) : setup ? money(setup) : 'Free');
  $('#gRange').value = state.guests; $('#gRange').setAttribute('aria-valuetext', state.guests + ' guests');
  if (document.activeElement !== $('#fg')) $('#fg').value = state.guests;
  $$('[data-t]').forEach(b => { const on = has(b.dataset.t); b.setAttribute('aria-pressed', on); if (b.classList.contains('add')) b.textContent = on ? 'On the table' : 'Add'; });
  $('#goalT').textContent = !food ? `Setup and clear-up is free from ${money(FREE_SETUP)}.` : setup ? `${money(FREE_SETUP - food)} more and setup and clear-up is free.` : 'Setup and clear-up is free on this order.';
  $('#goalB').style.transform = `scaleX(${Math.min(1, food / FREE_SETUP)})`;
  $('#lines').innerHTML = items.length ? items.map(d => `<li><img src="${d.img}" alt=""><span>${d.name}<small>${money(d.price)}${d.per ? ' a guest' : ''}</small></span><b>${money(cost(d))}</b><button class="rm" type="button" data-rm="${d.id}" aria-label="Remove ${d.name}">×</button></li>`).join('') : '<li class="none" style="display:block">Nothing on the table yet. Pick a dish from the menu, or start with one of the extras below.</li>';
  const ups = EXTRAS.filter(x => !has(x.id)).map(x => [x, x.goes.filter(has).length]).sort((a, b) => b[1] - a[1]).slice(0, 3).map(a => a[0]);
  $('#upT').hidden = !ups.length;
  $('#ups').innerHTML = ups.map(x => { const m = x.goes.find(has); return `<div class="up"><img src="${x.img}" alt=""><span>${x.name}<small>${money(x.price)}${x.per ? ' a guest' : ''}${m ? `, good with ${ALL[m].name.toLowerCase()}` : ''}</small></span><button class="add" type="button" data-up="${x.id}" aria-label="Add ${x.name}">Add</button></div>`; }).join('');
  $('#thumbs').innerHTML = items.map(d => `<img src="${d.img}" alt="${d.name}">`).join('');
  $('[data-taste]').textContent = has('taste') ? 'Tasting box added. See my table' : 'Add a tasting box, $45';
  drawTable();
}
const bump = () => { const b = $('.bag'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); };
function toggle(id, force) {
  const on = force ?? !has(id);
  state.on = state.on.filter(x => x !== id); if (on) state.on.push(id);
  render(); bump(); say(`${ALL[id].name} ${on ? 'added to' : 'removed from'} your table`);
}
function setGuests(n) { state.guests = Math.min(150, Math.max(10, Math.round(n) || 10)); render(); }

/* ---- Side drawer ---- */
const drawer = $('#drawer'), shade = $('#shade'); let back;
function openD() { back = document.activeElement; shade.hidden = false; drawer.inert = false; drawer.classList.add('on'); document.body.classList.add('lock'); $('.x', drawer).focus({ preventScroll: true }); }
function closeD(refocus = true) { if (!drawer.classList.contains('on')) return; drawer.classList.remove('on'); drawer.inert = true; shade.hidden = true; document.body.classList.remove('lock'); if (refocus && back) back.focus({ preventScroll: true }); }
shade.onclick = () => closeD();
drawer.addEventListener('keydown', e => {
  if (e.key !== 'Tab') return;
  const f = $$('button,a[href]', drawer), a = f[0], z = f[f.length - 1];
  if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
});
const nav = $('#nav'), burger = $('.burger');
const menu = on => { nav.classList.toggle('on', on); burger.setAttribute('aria-expanded', on); burger.setAttribute('aria-label', on ? 'Close menu' : 'Open menu'); };
burger.onclick = () => menu(!nav.classList.contains('on'));
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeD(); menu(false); } });

function fly(btn) {
  const bag = $('.bag').offsetParent !== null ? $('.bag') : $('.mbar'), img = $('img', btn.closest('.dish'));
  if (calm || !img || !img.animate) return;
  const a = img.getBoundingClientRect(), b = bag.getBoundingClientRect(), c = img.cloneNode();
  c.className = 'fly'; c.style.left = a.left + 'px'; c.style.top = a.top + 'px'; document.body.append(c);
  c.animate([{ transform: 'none' }, { transform: `translate(${b.left + b.width / 2 - a.left - 62}px,${b.top + b.height / 2 - a.top - 62}px) scale(.18) rotate(160deg)`, opacity: .6 }], { duration: 650, easing: 'cubic-bezier(.4,0,.3,1)' }).onfinish = () => c.remove();
}

document.addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset;
  if (d.g) setGuests(state.guests + +d.g);
  else if (d.t) { if ('fly' in d && !has(d.t)) fly(b); toggle(d.t); }
  else if (d.rm) { toggle(d.rm, false); ($('.rm', drawer) || $('.x', drawer)).focus(); }
  else if (d.up) { toggle(d.up, true); ($('[data-up]', drawer) || $('.x', drawer)).focus({ preventScroll: true }); }
  else if (d.occ) { const o = OCC[d.occ]; state.on = [...o[4]]; state.guests = o[3]; render(); bump(); say(`${o[0]} table loaded`); openD(); }
  else if ('taste' in d) { if (!has('taste')) toggle('taste', true); openD(); }
  else if ('open' in d) openD();
  else if ('close' in d) closeD(b.tagName !== 'A');
  else if (d.f) { $$('[data-f]').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.dish').forEach(x => x.hidden = d.f !== 'all' && x.dataset.type !== d.f); }
  if (b.closest('#nav')) menu(false);
});
$('#gRange').oninput = e => setGuests(+e.target.value);

/* ---- Quote form ---- */
const form = $('#form'), done = $('#done'), dt = $('#date');
const iso = d => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
dt.min = iso(new Date());
$('#fg').onchange = e => { const n = +e.target.value; if (n >= 10 && n <= 150) setGuests(n); };
const RULES = {
  date: v => !v ? 'Choose your party date.' : v < dt.min ? 'Choose a date from today on.' : '',
  fg: v => +v >= 10 && +v <= 150 ? '' : 'Enter 10 to 150 guests. For more, please call us.',
  name: v => v.trim() ? '' : 'Tell us your name.',
  contact: v => /^\S+@\S+\.\S{2,}$/.test(v.trim()) || (/^[\d\s()+.-]+$/.test(v) && v.replace(/\D/g, '').length >= 10) ? '' : 'Enter a full phone number or email so we can reply.'
};
function check(id) { const el = $('#' + id), m = RULES[id](el.value); $('#e-' + id).textContent = m; el.setAttribute('aria-invalid', !!m); el.setAttribute('aria-describedby', 'e-' + id); return !m; }
Object.keys(RULES).forEach(id => $('#' + id).addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') check(id); }));
form.onsubmit = e => {
  e.preventDefault();
  const bad = Object.keys(RULES).filter(id => !check(id)); if (bad.length) return $('#' + bad[0]).focus();
  setGuests(+$('#fg').value);
  const day = new Date(dt.value + 'T12:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  $('h3', done).textContent = `Thank you, ${$('#name').value.trim().split(' ')[0]}.`;
  $('p', done).textContent = `We have your table for ${state.guests} on ${day}. We'll check the date and send your fixed price to ${$('#contact').value.trim()}.`;
  form.hidden = true; done.hidden = false; done.focus();
};
$('#again').onclick = () => { done.hidden = true; form.hidden = false; $('#name').focus(); };

/* ---- Open now, in Miami time ---- */
(() => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  const h = +p.hour, end = p.weekday === 'Sun' ? 0 : p.weekday === 'Sat' ? 21 : 18, on = h >= 9 && h < end;
  $('#open').textContent = on ? `Open now until ${end - 12} pm` : 'Closed now. Send your table any time.'; $('#open').classList.toggle('y', on);
})();

/* ---- Hide the phone bar while the hero panel or form is on screen ---- */
if ('IntersectionObserver' in window) { const vis = new Set(), io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)); $('.mbar').classList.toggle('off', vis.size > 0); }); io.observe($('.quote')); io.observe($('.setter')); }

/* ---- Layout notes for the client: add ?notes=1 to the link ---- */
if (new URLSearchParams(location.search).get('notes') === '1') {
  const N = {
    1: ['Hero: visitors start their order right away', 'Most people want to know two things first: what does it look like, and what does it cost? Here they get both without calling. Once someone has set their own table, they are more likely to finish the order. The red button is always the next step.'],
    2: ['Occasions: a quick start', 'A bride and an office manager need different things. Each one finds their own event and gets a ready table in one tap, so nobody starts from zero.'],
    3: ['Menu: clear prices', 'Hidden prices make people leave and compare. Showing the price per guest builds trust and also filters out people who are not a good fit. The filters help guests with diets.'],
    4: ['On the day: remove the worry', 'After the price, the next fear is "will it go smoothly?" This shows each step with a time, so the customer can picture an easy day.'],
    5: ['Reviews: proof at the right moment', 'Reviews sit after the price and the process because that is when people look for proof. They will come from your Google Business Profile, so the website and Google support each other.'],
    6: ['Tasting box: a small first yes', 'Some visitors are interested but not ready to book a full party. A low-cost box gives them an easy first step, and you still win the customer.'],
    7: ['Questions, map and hours', 'These answer the last doubts before booking: final price, timing, allergies and payment. The address details will match your Google Business Profile, which helps people find you in local search.'],
    8: ['Quote form: short and already filled in', 'The table they made is shown beside the form, so there is very little to type. We ask only for what you need to reply. Requests can go straight to your new business email.']
  };
  const top = document.createElement('div'); top.className = 'why lead';
  top.innerHTML = '<b>Layout notes are on</b>The dashed boxes explain why each section is where it is. The side panel (open "My table") suggests extras that match the chosen dishes and shows how close the order is to free setup, to help raise the order value. <a href="./">View the clean design</a>';
  $('#main').prepend(top);
  $$('[data-note]').forEach(s => { const n = N[s.dataset.note], d = document.createElement('aside'); d.className = 'why wrap'; d.innerHTML = `<b>${n[0]}</b>${n[1]}`; s.prepend(d); });
}
let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(drawTable, 120); });
render();
})();
