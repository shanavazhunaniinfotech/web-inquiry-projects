(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const G = window.gsap, calm = matchMedia('(prefers-reduced-motion:reduce)').matches || !G || !window.ScrollTrigger;
if (calm) document.documentElement.classList.add('still'); else G.registerPlugin(ScrollTrigger);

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
].map(([id, name, text, price, type, c]) => ({ id, name, text, price, type, c, per: true, img: `assets/${id}-s.webp`, big: `assets/${id}.webp` }));
const EXTRAS = [
  ['mint', 'Mint and lime cooler bar', 7, true, 'x-mint', ['tacos', 'paella']],
  ['cups', 'Strawberry cream cups', 6, true, 'x-cups', ['garden', 'salad', 'chicken']],
  ['service', 'Two servers for 4 hours', 280, false, 's-buffet', ['paella', 'basil']],
  ['cake', 'Chocolate party cake', 85, false, 'x-cake', ['shrimp', 'board']],
  ['linen', 'Plates, glasses and linen', 5, true, 'o-wed', ['fig']],
  ['taste', 'Tasting box for two', 45, false, 'shrimp-s', []]
].map(([id, name, price, per, img, goes]) => ({ id, name, price, per, goes, img: `assets/${img}.webp` }));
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
$('#wheel').innerHTML = DISHES.map((d, i) => `<button class="plate" type="button" tabindex="-1" data-i="${i}" aria-label="Show ${d.name}"><img src="${d.big}" alt="" draggable="false"></button>`).join('');
$('#dishes').innerHTML = DISHES.map((d, i) => `<article class="dish" data-type="${d.type}" style="--c:${d.c}"><img src="${d.big}" alt="${d.name} seen from above" width="880" height="880" loading="lazy"><h3>${d.name}</h3><p>${d.text}</p><div class="btm"><b>${money(d.price)}</b><button class="add" type="button" data-t="${d.id}" data-fly aria-label="${d.name}"></button></div></article>`).join('');
$('#occ').innerHTML = OCC.map((o, i) => `<article class="panel${i ? '' : ' on'}" data-p="${i}"><img src="assets/${o[1]}.webp" alt="${o[2]}" loading="lazy"><button class="pt" type="button" aria-expanded="${!i}">${o[0]}</button><div class="pin"><h3>${o[0]}</h3><p>${o[5]}</p><div class="prow"><button class="btn" type="button" data-occ="${i}">Use this menu, ${money(o[4].reduce((s, id) => s + ALL[id].price, 0))} a guest</button><div class="mini">${o[4].map(id => `<img src="${ALL[id].img}" alt="${ALL[id].name}" loading="lazy">`).join('')}</div></div></div></article>`).join('');

/* ---- Hero wheel ---- */
const hero = $('#hero'), stage = $('#stage'), wheel = $('#wheel'), plates = $$('.plate'), N = DISHES.length, STEP = 360 / N;
const rot = { a: 0 }; let cur = -1, target = 0, tween, timer, playing = !calm, seen = true;
const mod = (n, m) => ((n % m) + m) % m;
function place() {
  const P = stage.offsetWidth, R = P * 2.050;
  plates.forEach((p, i) => {
    let d = mod(i * STEP + rot.a + 180, 360) - 180;
    const near = Math.max(0, 1 - Math.abs(d) / STEP), rad = d * Math.PI / 180;
    p.style.transform = `translate(${Math.sin(rad) * R}px,${(1 - Math.cos(rad)) * R}px) rotate(${d * 1.600}deg) scale(${.72 + .28 * near})`;
    p.style.visibility = Math.abs(d) > 90 ? 'hidden' : '';
  });
  show(mod(Math.round(-rot.a / STEP), N));
}
function heroBtn() { const d = DISHES[cur], b = $('#hAdd'); b.textContent = has(d.id) ? 'On my menu' : 'Add to my party'; b.setAttribute('aria-pressed', has(d.id)); }
function show(i) {
  if (i === cur) return; const first = cur < 0; cur = i; const d = DISHES[i];
  hero.style.setProperty('--dish', d.c); $('meta[name=theme-color]').content = d.c;
  $('#hName').textContent = d.name; $('#hText').textContent = d.text; $('#hPrice').textContent = money(d.price); heroBtn();
  if (!calm && !first) G.fromTo(['#hName', '#hText', '#hPrice'], { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .5, stagger: .05, ease: 'power3.out', overwrite: true });
}
function go(n, t = 1.100) { target = n; tween && tween.kill(); if (calm) { rot.a = -n * STEP; return place(); } tween = G.to(rot, { a: -n * STEP, duration: t, ease: 'power3.inOut', onUpdate: place }); }
function setPlay(on) { playing = on && !calm; clearInterval(timer); $('#play').classList.toggle('paused', !playing); $('#play').setAttribute('aria-label', playing ? 'Pause the wheel' : 'Play the wheel'); $('#hInfo').setAttribute('aria-live', playing ? 'off' : 'polite'); if (playing) timer = setInterval(() => { if (seen && !document.hidden && !drawer.classList.contains('on')) go(target + 1); }, 4200); }
$('#prev').onclick = () => { setPlay(false); go(target - 1, .8); }; $('#next').onclick = () => { setPlay(false); go(target + 1, .8); };
$('#play').onclick = () => setPlay(!playing); if (calm) $('#play').hidden = true;
$('#hAdd').onclick = () => { setPlay(false); const d = DISHES[cur]; if (!has(d.id)) fly($('img', plates[cur])); toggle(d.id); };
let drag = null, moved = 0;
stage.addEventListener('pointerdown', e => { if (e.button) return; drag = { x: e.clientX, a: rot.a, id: e.pointerId }; moved = 0; });
addEventListener('pointermove', e => { if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.x; moved = Math.abs(dx); if (moved > 5) { if (playing) setPlay(false); tween && tween.kill(); rot.a = drag.a + dx / (stage.offsetWidth * 2.050) * 57.300 * 1.100; place(); } });
const drop = e => { if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.x; drag = null; if (moved > 5) { let n = Math.round(-rot.a / STEP); if (n === target && Math.abs(dx) > 45) n += dx < 0 ? 1 : -1; go(n, .6); } };
addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
wheel.addEventListener('click', e => { const p = e.target.closest('.plate'); if (!p || moved > 5) return; let k = +p.dataset.i - cur; if (k > N / 2) k -= N; if (k < -N / 2) k += N; if (k) { setPlay(false); go(target + k, .9); } });

/* ---- One render keeps every part of the page in step ---- */
let printed = [];
function render() {
  const items = state.on.map(id => ALL[id]), food = items.reduce((s, d) => s + cost(d), 0), setup = food >= FREE_SETUP || !food ? 0 : SETUP;
  const pp = items.filter(isDish).reduce((s, d) => s + d.price, 0), put = (k, v) => $$(`[data-${k}]`).forEach(e => e.textContent = v);
  put('guests', state.guests); put('count', items.length); put('pp', money(pp)); put('total', money(food + setup)); put('setup', !food ? money(0) : setup ? money(setup) : 'Free');
  $('#gRange').value = state.guests; $('#gRange').setAttribute('aria-valuetext', state.guests + ' guests');
  $$('[data-t]').forEach(b => { const on = has(b.dataset.t); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Added' : 'Add'; });
  $('#goalT').textContent = !food ? `Setup and clear-up is free from ${money(FREE_SETUP)}` : setup ? `${money(FREE_SETUP - food)} more and we set up and clear up for free` : 'Setup and clear-up is free on this order';
  $('#goalB').style.transform = `scaleX(${Math.min(1, food / FREE_SETUP)})`;
  $('#lines').innerHTML = items.length ? items.map(d => `<li><img src="${d.img}" alt=""><span>${d.name}<small>${money(d.price)}${d.per ? ' a guest' : ''}</small></span><b>${money(cost(d))}</b><button class="rm" type="button" data-rm="${d.id}" aria-label="Remove ${d.name}">${X}</button></li>`).join('') : '<li class="none">Your menu is empty. Add a dish from the menu, or start with an extra below.</li>';
  const ups = EXTRAS.filter(x => !has(x.id)).map(x => [x, x.goes.filter(has).length]).sort((a, b) => b[1] - a[1]).slice(0, 4).map(a => a[0]);
  $('#upT').hidden = $('#ups').hidden = !ups.length;
  $('#ups').innerHTML = ups.map(x => { const m = x.goes.find(has); return `<div class="up"><img src="${x.img}" alt=""><div><span><strong>${x.name}</strong><small>${money(x.price)}${x.per ? ' a guest' : ''}${m ? `, good with ${ALL[m].name.toLowerCase()}` : ''}</small></span><button class="add" type="button" data-up="${x.id}" aria-label="Add ${x.name}">Add</button></div></div>`; }).join('');
  $('#mList').innerHTML = items.length ? items.map(d => `<li class="${printed.includes(d.id) ? '' : 'new'}">${d.name}${d.text ? `<small>${d.text}</small>` : ''}</li>`).join('') : '<li>Your dishes will print here</li>'; printed = [...state.on];
  $('[data-taste]').textContent = has('taste') ? 'Added. See my party' : 'Add a tasting box, $45';
  if (cur >= 0) heroBtn();
}
const bump = () => { const b = $('.bag'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); };
function toggle(id, force) { const on = force ?? !has(id); state.on = state.on.filter(x => x !== id); if (on) state.on.push(id); render(); bump(); say(`${ALL[id].name} ${on ? 'added to' : 'removed from'} your party`); }
function setGuests(n) { state.guests = Math.min(150, Math.max(10, Math.round(n) || 10)); render(); }
function fly(img) {
  if (calm || !img) return; const bag = $('.bag').offsetParent ? $('.bag') : $('.mbar'), a = img.getBoundingClientRect(), b = bag.getBoundingClientRect(), c = img.cloneNode(), s = Math.min(a.width, a.height);
  c.className = 'fly'; Object.assign(c.style, { left: a.left + (a.width - s) / 2 + 'px', top: a.top + 'px', width: s + 'px', height: s + 'px' }); document.body.append(c);
  G.to(c, { x: b.left + b.width / 2 - a.left - a.width / 2, y: Math.min(b.top, innerHeight - 40) + b.height / 2 - a.top - s / 2, scale: .1, rotation: 200, duration: .8, ease: 'power3.in', onComplete: () => c.remove() });
}

/* ---- Side drawer and phone menu ---- */
const drawer = $('#drawer'), shade = $('#shade'); let back;
function openD() { back = document.activeElement; shade.classList.add('on'); drawer.inert = false; drawer.classList.add('on'); document.body.classList.add('lock'); $('.x', drawer).focus({ preventScroll: true }); }
function closeD(refocus = true) { if (!drawer.classList.contains('on')) return; drawer.classList.remove('on'); drawer.inert = true; shade.classList.remove('on'); document.body.classList.remove('lock'); if (refocus && back) back.focus({ preventScroll: true }); }
shade.onclick = () => closeD();
drawer.addEventListener('keydown', e => { if (e.key !== 'Tab') return; const f = $$('button,a[href]', drawer), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } });
const nav = $('#nav'), burger = $('.burger'), top = $('#top');
const solid = () => top.classList.toggle('solid', scrollY > 40 || nav.classList.contains('on'));
const menu = on => { nav.classList.toggle('on', on); burger.setAttribute('aria-expanded', on); burger.setAttribute('aria-label', on ? 'Close menu' : 'Open menu'); solid(); };
burger.onclick = () => menu(!nav.classList.contains('on')); addEventListener('scroll', solid, { passive: true }); solid();
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeD(); menu(false); } });

/* ---- Occasion panels ---- */
const openP = p => $$('.panel').forEach(x => { const on = x === p; x.classList.toggle('on', on); $('.pt', x).setAttribute('aria-expanded', on); });
$$('.panel').forEach(p => { p.addEventListener('click', () => openP(p)); p.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && innerWidth > 900) openP(p); }); });

document.addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset;
  if (d.g) setGuests(state.guests + +d.g);
  else if (d.t) { if (!has(d.t)) fly($('img', b.closest('.dish'))); toggle(d.t); }
  else if (d.rm) { toggle(d.rm, false); ($('.rm', drawer) || $('.x', drawer)).focus(); }
  else if (d.up) { toggle(d.up, true); ($('[data-up]', drawer) || $('.x', drawer)).focus({ preventScroll: true }); }
  else if (d.occ) { const o = OCC[d.occ]; state.on = [...o[4]]; state.guests = o[3]; render(); bump(); say(`${o[0]} menu loaded`); openD(); }
  else if ('taste' in d) { if (!has('taste')) toggle('taste', true); openD(); }
  else if ('open' in d) openD();
  else if ('close' in d) closeD(b.tagName !== 'A');
  else if (d.f) { $$('[data-f]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#dishes').classList.toggle('filtered', d.f !== 'all'); $$('.dish').forEach(x => x.hidden = d.f !== 'all' && x.dataset.type !== d.f); if (!calm) { G.fromTo('.dish:not([hidden])', { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .5, stagger: .05, ease: 'power3.out', overwrite: true }); ScrollTrigger.refresh(); } }
  if (b.closest('#nav')) menu(false);
});
$('#gRange').oninput = e => setGuests(+e.target.value);

/* ---- Menu card and quote form ---- */
const form = $('#form'), done = $('#done'), dt = $('#date'), iso = d => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const day = () => new Date(dt.value + 'T12:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
const card = () => { $('#mName').textContent = $('#party').value.trim() || 'Your Miami party'; $('#mDate').textContent = dt.value ? day() : 'Date to be picked'; };
dt.min = iso(new Date()); $('#party').oninput = card; dt.addEventListener('input', card); card();
const RULES = {
  date: v => !v ? 'Choose your party date.' : v < dt.min ? 'Choose a date from today on.' : '',
  name: v => v.trim() ? '' : 'Tell us your name.',
  contact: v => /^\S+@\S+\.\S{2,}$/.test(v.trim()) || (/^[\d\s()+.-]+$/.test(v) && v.replace(/\D/g, '').length >= 10) ? '' : 'Enter a full phone number or email so we can reply.'
};
function check(id) { const el = $('#' + id), m = RULES[id](el.value); $('#e-' + id).textContent = m; el.setAttribute('aria-invalid', !!m); el.setAttribute('aria-describedby', 'e-' + id); return !m; }
Object.keys(RULES).forEach(id => $('#' + id).addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') check(id); }));
form.onsubmit = e => {
  e.preventDefault(); const bad = Object.keys(RULES).filter(id => !check(id)); if (bad.length) return $('#' + bad[0]).focus();
  $('h3', done).textContent = `Thank you, ${$('#name').value.trim().split(' ')[0]}.`;
  $('p', done).textContent = `We have your menu for ${state.guests} guests on ${day()}. We'll check the date and send your fixed price to ${$('#contact').value.trim()}.`;
  form.hidden = true; done.hidden = false; done.focus();
};
$('#again').onclick = () => { done.hidden = true; form.hidden = false; $('#name').focus(); };

/* ---- Open now, in Miami time ---- */
(() => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  const h = +p.hour, end = p.weekday === 'Sun' ? 0 : p.weekday === 'Sat' ? 21 : 18;
  $('#open').textContent = h >= 9 && h < end ? `Open now until ${end - 12} pm` : 'Closed now. Send your menu any time.';
})();

/* ---- Layout notes for the client: add ?notes=1 to the link ---- */
if (new URLSearchParams(location.search).get('notes') === '1') {
  const T = {
    1: ['Hero: make them hungry, then make it easy', 'People choose caterers with their eyes. The food is the first and biggest thing they see, and each dish has its price and an add button. "Plan my party" is always the brightest button on the screen.'],
    2: ['The day: remove the worry early', 'The biggest fear when booking a caterer is that something goes wrong. This scroll story shows the full day hour by hour, so the customer can picture themselves relaxed.'],
    3: ['Occasions: a quick start', 'A bride and an office manager need different things. Each one opens their own event and gets a ready menu with a price in one click.'],
    4: ['Menu: clear prices', 'Hidden prices make people leave and compare. A price on every dish builds trust and brings you better inquiries. The biggest tile is the dish you most want to sell.'],
    5: ['Reviews: proof at the right moment', 'Reviews come after the price, when people start looking for proof. They will come from your Google Business Profile.'],
    6: ['Tasting box: a small first yes', 'Some visitors like the food but are not ready to book. A low-cost box is an easy first step, and you still win the customer.'],
    7: ['Your menu: they already feel it is theirs', 'The visitor sees their own party name printed on a menu with their dishes. After that, sending the form feels like finishing something, not starting it. Requests can go straight to your new business email.'],
    8: ['Questions, map and hours', 'These answer the last doubts. The details will match your Google Business Profile, which helps people find you in local search.']
  };
  $$('[data-note]').forEach(s => { const n = T[s.dataset.note], d = document.createElement('aside'); d.className = 'why wrap'; d.innerHTML = `<b>${n[0]}</b>${n[1]}${s.dataset.note === '1' ? ' <a href="./">See the design without notes</a>' : ''}`; const h = s.id === 'hero' && $('h1', s); h ? h.before(d) : s.prepend(d); });
}

/* ---- Motion ---- */
render(); place();
if ('IntersectionObserver' in window) {
  new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe(stage);
  const vis = new Set([hero]), io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)); $('.mbar').classList.toggle('off', vis.size > 0); }); io.observe(hero); io.observe($('#plan'));
}
if (!calm) {
  // Opening: the wheel swings in from the side and settles on the first dish
  rot.a = 150; place(); go(0, 2);
  G.from('h1 span', { yPercent: 60, autoAlpha: 0, duration: 1.100, stagger: .12, ease: 'power4.out' });
  G.fromTo('.hcopy,.spin', { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .8, stagger: .1, delay: .4, ease: 'power3.out', clearProps: 'transform' });
  setTimeout(() => { if (playing) setPlay(true); }, 2200);
  // The day: each scene opens out of a plate-shaped circle
  const sc = $$('.scene'), tl = G.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#dayScroll', start: 'top top', end: 'bottom bottom', scrub: .6 } });
  sc.forEach((s, i) => {
    if (i) { tl.fromTo(s, { clipPath: 'circle(0% at 62% 42%)' }, { clipPath: 'circle(125% at 62% 42%)', duration: 1, ease: 'power1.in' }, i * 1.500 - .7).fromTo($('.cap', s), { y: 90 }, { y: 0, duration: .5, ease: 'power2.out' }, i * 1.500 - .2); }
    tl.fromTo($('img', s), { scale: 1.220 }, { scale: 1, duration: 1.900 }, Math.max(0, i * 1.500 - .7));
  });
  tl.to({}, { duration: .5 });
  // Dishes roll in, tasting box fills up
  $$('.dish').forEach(d => G.from($('img', d), { rotation: -110, scale: .7, duration: 1.200, ease: 'power3.out', clearProps: 'transform', scrollTrigger: { trigger: d, start: 'top 88%', once: true } }));
  G.from('.box img', { y: -220, rotation: -120, autoAlpha: 0, duration: .9, stagger: .13, ease: 'power3.out', scrollTrigger: { trigger: '#box', start: 'top 72%', once: true } });
  G.fromTo('.revbg', { scale: 1.180 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.rev', start: 'top bottom', end: 'bottom top', scrub: true } });
  addEventListener('load', () => ScrollTrigger.refresh());
}
let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(place, 80); });
})();
