/* Zay Carbon homepage prototype. Product data pulled from the live store catalogue. */
const PRODUCTS = [{"id": "m4-style-carbon-fiber-rear-spoiler-for-infiniti-q50","t": "M4 Style Carbon Fiber Rear Spoiler for Infiniti Q50","type": "spoiler","make": "Infiniti","price": 280,"opts": false,"img": ["https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-sp-q50-2.jpg","https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-sp-q50-1.jpg","https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-sp-q50-3.jpg"],"tags": ["Infiniti","Plain","Q50","Spoiler"],"led": false,"mto": false,"codes": ["Q50"]},{"id": "m4-style-carbon-fiber-rear-spoiler-for-bmw-g20","t": "M4 Style Carbon Fiber Rear Spoiler for BMW G20","type": "spoiler","make": "BMW","price": 275,"opts": false,"img": ["https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-sp-g20-1.jpg","https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-sp-g20-3.jpg","https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-sp-g20-2.jpg"],"tags": ["BMW","G20","Plain","Spoiler"],"led": false,"mto": false,"codes": ["G20"]},{"id": "m4-style-carbon-fiber-rear-spoiler-for-audi-a5-b9-4-door","t": "M4 Style Carbon Fiber Rear Spoiler for Audi A5 B9 4-Door","type": "spoiler","make": "Audi","price": 270,"opts": false,"img": ["https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-sp-a5-3.jpg","https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-sp-a5-2.jpg","https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-sp-a5-1.jpg"],"tags": ["A5","Audi","B9","Plain","Spoiler"],"led": false,"mto": false,"codes": ["A5","B9"]},{"id": "infiniti-g35-d-shaped-carbon-fiber-steering-wheel-2003-2006","t": "Infiniti G35 D-Shaped Carbon Fiber Steering Wheel (2003-2006)","type": "wheel","make": "Infiniti","price": 499,"opts": false,"img": ["https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-inf-g35-1-clean.jpg"],"tags": ["G35","Infiniti","Made to order","Plain","Steering wheel"],"led": false,"mto": true,"codes": ["G35"]},{"id": "infiniti-g37-custom-purple-carbon-fiber-steering-wheel-alcantara","t": "Infiniti G37 Custom Purple Carbon Fiber Steering Wheel – Alcantara","type": "wheel","make": "Infiniti","price": 480,"opts": false,"img": ["https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-inf-purple-1.jpg","https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-inf-purple-2.jpg","https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-inf-purple-3.jpg"],"tags": ["G37","Infiniti","Made to order","Plain","Steering wheel"],"led": false,"mto": true,"codes": ["G37"]},{"id": "infiniti-g37-real-carbon-fiber-steering-wheel-perforated-leather","t": "Infiniti G37 Real Carbon Fiber Steering Wheel – Perforated Leather","type": "wheel","make": "Infiniti","price": 480,"opts": false,"img": ["https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-inf-black-1.jpg","https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-inf-black-2.jpg","https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-inf-black-3.jpg"],"tags": ["G37","Infiniti","Made to order","Plain","Steering wheel"],"led": false,"mto": true,"codes": ["G37"]},{"id": "dodge-carbon-fiber-alcantara-steering-wheel-green-stripe","t": "Dodge Carbon Fiber & Alcantara Steering Wheel – Green Stripe","type": "wheel","make": "Dodge","price": 700,"opts": true,"img": ["https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-dodge-7.jpg"],"tags": ["Challenger","Charger","Dodge","Made to order","Steering wheel"],"led": false,"mto": true,"codes": ["Challenger","Charger"]},{"id": "ram-1500-trx-matte-carbon-alcantara-steering-wheel-red-stripe","t": "Ram 1500 TRX Matte Carbon Alcantara Steering Wheel – Red Stripe","type": "wheel","make": "Dodge","price": 700,"opts": true,"img": ["https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-dodge-6.jpg"],"tags": ["Dodge","Made to order","Ram","Ram 1500","Steering wheel","TRX"],"led": false,"mto": true,"codes": ["Ram 1500","TRX"]},{"id": "ram-1500-carbon-fiber-led-steering-wheel-red-stitch","t": "Ram 1500 Carbon Fiber LED Steering Wheel – Red Stitch","type": "wheel","make": "Dodge","price": 1050,"opts": true,"img": ["https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-dodge-5.jpg"],"tags": ["Dodge","LED","Made to order","Ram","Ram 1500","Steering wheel"],"led": true,"mto": true,"codes": ["Ram 1500"]},{"id": "dodge-carbon-fiber-led-steering-wheel-perforated-leather","t": "Dodge Carbon Fiber LED Steering Wheel – Perforated Leather","type": "wheel","make": "Dodge","price": 950,"opts": true,"img": ["https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-dodge-4.jpg"],"tags": ["Challenger","Charger","Dodge","Durango","LED","Made to order","Steering wheel"],"led": true,"mto": true,"codes": ["Challenger","Charger","Durango"]},{"id": "dodge-purple-forged-carbon-led-steering-wheel","t": "Dodge Purple Forged Carbon LED Steering Wheel","type": "wheel","make": "Dodge","price": 950,"opts": true,"img": ["https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-dodge-3.jpg"],"tags": ["Challenger","Charger","Dodge","Durango","LED","Made to order","Steering wheel"],"led": true,"mto": true,"codes": ["Challenger","Charger","Durango"]},{"id": "dodge-carbon-fiber-alcantara-steering-wheel-white-stitching","t": "Dodge Carbon Fiber & Alcantara Steering Wheel – White Stitching","type": "wheel","make": "Dodge","price": 650,"opts": true,"img": ["https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-dodge-2.jpg"],"tags": ["Challenger","Charger","Dodge","Made to order","Steering wheel"],"led": false,"mto": true,"codes": ["Challenger","Charger"]},{"id": "dodge-forged-carbon-fiber-steering-wheel-silver-fleck","t": "Dodge Forged Carbon Fiber Steering Wheel – Silver Fleck","type": "wheel","make": "Dodge","price": 900,"opts": true,"img": ["https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-dodge-1.jpg"],"tags": ["Challenger","Charger","Dodge","Durango","Jeep","Made to order","Steering wheel","Trackhawk"],"led": false,"mto": true,"codes": ["Challenger","Charger","Durango","Trackhawk"]},{"id": "audi-carbon-fiber-alcantara-steering-wheel-rs-badge","t": "Audi Carbon Fiber Alcantara Steering Wheel – RS Badge","type": "wheel","make": "Audi","price": 800,"opts": true,"img": ["https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-audi-8.jpg"],"tags": ["A4","A5","Audi","Made to order","RS","RS3","RS4","RS5","Steering wheel"],"led": false,"mto": true,"codes": ["A4","A5","RS","RS3","RS4","RS5"]},{"id": "audi-carbon-fiber-alcantara-steering-wheel-red-stripe-with-carbon-paddles","t": "Audi Carbon Fiber Alcantara Steering Wheel – Red Stripe with Carbon Paddles","type": "wheel","make": "Audi","price": 750,"opts": true,"img": ["https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-audi-7.jpg"],"tags": ["A3","A4","A5","A6","Audi","Made to order","Q5","Steering wheel"],"led": false,"mto": true,"codes": ["A3","A4","A5","A6","Q5"]},{"id": "audi-custom-carbon-fiber-led-display-steering-wheel-blue-resin","t": "Audi Custom Carbon Fiber LED Display Steering Wheel – Blue Resin","type": "wheel","make": "Audi","price": 900,"opts": true,"img": ["https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-audi-6.jpg"],"tags": ["A4","A5","Audi","LED","Made to order","RS","RS3","RS4","RS5","Steering wheel"],"led": true,"mto": true,"codes": ["A4","A5","RS","RS3","RS4","RS5"]},{"id": "audi-flat-bottom-perforated-leather-steering-wheel-rs-badge-with-red-stitch","t": "Audi Flat Bottom Perforated Leather Steering Wheel – RS Badge with Red Stitch","type": "wheel","make": "Audi","price": 600,"opts": true,"img": ["https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-audi-5.jpg"],"tags": ["A3","A4","A5","Audi","Made to order","RS","RS3","RS4","RS5","S3","S4","S5","Steering wheel"],"led": false,"mto": true,"codes": ["A3","A4","A5","RS","RS3","RS4","RS5","S3","S4","S5"]},{"id": "audi-carbon-fiber-alcantara-steering-wheel-yellow-paddles","t": "Audi Carbon Fiber Alcantara Steering Wheel – Yellow Paddles","type": "wheel","make": "Audi","price": 750,"opts": true,"img": ["https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-audi-3.jpg","https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-audi-4.jpg"],"tags": ["A3","A4","A5","Audi","Made to order","RS","RS3","RS4","RS5","S3","S4","S5","Steering wheel"],"led": false,"mto": true,"codes": ["A3","A4","A5","RS","RS3","RS4","RS5","S3","S4","S5"]},{"id": "audi-carbon-fiber-steering-wheel-perforated-leather-with-pink-stitch","t": "Audi Carbon Fiber Steering Wheel – Perforated Leather with Pink Stitch","type": "wheel","make": "Audi","price": 700,"opts": true,"img": ["https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-audi-2.jpg"],"tags": ["A3","A4","A5","A6","Audi","Made to order","S3","S4","S5","S6","Steering wheel"],"led": false,"mto": true,"codes": ["A3","A4","A5","A6","S3","S4","S5","S6"]},{"id": "audi-rs-carbon-fiber-led-shift-light-steering-wheel-alcantara-with-start-button","t": "Audi RS Carbon Fiber LED Shift Light Steering Wheel – Alcantara with Start Button","type": "wheel","make": "Audi","price": 950,"opts": true,"img": ["https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-audi-1.jpg"],"tags": ["Audi","LED","Made to order","RS","RS3","RS4","RS5","RS6","RS7","Steering wheel"],"led": true,"mto": true,"codes": ["RS","RS3","RS4","RS5","RS6","RS7"]},{"id": "bmw-g-series-g-style-led-carbon-fiber-steering-wheel-tan-leather","t": "BMW G20 G22 G80 G82 G87 G Style LED Carbon Fiber Steering Wheel – Tan Leather","type": "wheel","make": "BMW","price": 750,"opts": true,"img": ["https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-w750-g-led-tan-1.jpg"],"tags": ["BMW","G Series","G20","G21","G22","G26","G30","G42","G80","G82","G87","LED","Made to order","Steering wheel"],"led": true,"mto": true,"codes": ["G20","G21","G22","G26","G30","G42","G80","G82","G87"]},{"id": "bmw-g-series-cs-style-led-carbon-fiber-steering-wheel","t": "BMW G20 G22 G80 G82 G87 CS Style LED Carbon Fiber Steering Wheel","type": "wheel","make": "BMW","price": 700,"opts": true,"img": ["https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-w700-g-cs-led-1.jpg"],"tags": ["BMW","CS","G Series","G20","G21","G22","G26","G30","G42","G80","G82","G87","LED","Made to order","Steering wheel"],"led": true,"mto": true,"codes": ["G20","G21","G22","G26","G30","G42","G80","G82","G87"]},{"id": "bmw-g-series-carbon-fiber-steering-wheel-perforated-leather","t": "BMW G20 G22 G80 G82 G87 Carbon Fiber Steering Wheel – Perforated Leather","type": "wheel","make": "BMW","price": 525,"opts": true,"img": ["https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-w525-g-1.jpg"],"tags": ["BMW","G Series","G20","G21","G22","G26","G30","G42","G80","G82","G87","Made to order","Steering wheel"],"led": false,"mto": true,"codes": ["G20","G21","G22","G26","G30","G42","G80","G82","G87"]},{"id": "bmw-f-series-carbon-fiber-steering-wheel-perforated-leather","t": "BMW F30 F32 F80 F82 F87 Carbon Fiber Steering Wheel – Perforated Leather","type": "wheel","make": "BMW","price": 550,"opts": true,"img": ["https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-w550-f-1.jpg"],"tags": ["BMW","F Series","F10","F30","F31","F32","F33","F36","F80","F82","F83","F87","F90","Made to order","Steering wheel"],"led": false,"mto": true,"codes": ["F10","F30","F31","F32","F33","F36","F80","F82","F83","F87","F90"]},{"id": "bmw-f-series-carbon-fiber-steering-wheel-alcantara-with-red-trim","t": "BMW F30 F32 F80 F82 F87 Carbon Fiber LED Steering Wheel – Alcantara with Red Trim","type": "wheel","make": "BMW","price": 650,"opts": true,"img": ["https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-w650-f-red-1.jpg","https://cdn.shopify.com/s/files/1/1011/8440/5823/files/zay-carbon-w650-f-red-2.jpg"],"tags": ["BMW","F Series","F10","F30","F31","F32","F33","F36","F80","F82","F83","F87","F90","LED","Made to order","Steering wheel"],"led": true,"mto": true,"codes": ["F10","F30","F31","F32","F33","F36","F80","F82","F83","F87","F90"]}];

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = n => '$' + (Math.round(n * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
const im = (u, w = 600) => u + '?width=' + w;
const byId = id => PRODUCTS.find(p => p.id === id);
const store = {
  get(k, d) { try { const v = localStorage.getItem('zc_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('zc_' + k, JSON.stringify(v)); } catch (e) {} }
};
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shortT = t => t.replace(/ Carbon Fiber/, ' Carbon').replace(/\s+–\s+/, ' – ');
const ARROW = '<svg viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

/* ---------- garage data (from current store nav + product tags) ---------- */
const GARAGE = [
  { make: 'BMW', models: [['G20 3 Series', 'G20'], ['G22 4 Series', 'G22'], ['G80 M3', 'G80'], ['G82 M4', 'G82'], ['G87 M2', 'G87'], ['G30 5 Series', 'G30'], ['G42 2 Series', 'G42'], ['F30 3 Series', 'F30'], ['F32 4 Series', 'F32'], ['F80 M3', 'F80'], ['F82 M4', 'F82'], ['F87 M2', 'F87'], ['F10 5 Series', 'F10'], ['F90 M5', 'F90']] },
  { make: 'Audi', models: [['A3', 'A3'], ['S3', 'S3'], ['RS3', 'RS3'], ['A4', 'A4'], ['S4', 'S4'], ['RS4', 'RS4'], ['A5 / B9', 'A5'], ['S5', 'S5'], ['RS5', 'RS5'], ['A6', 'A6'], ['S6', 'S6'], ['RS6', 'RS6'], ['RS7', 'RS7'], ['Q5', 'Q5']] },
  { make: 'Dodge', models: [['Charger 2015–2023', 'Charger'], ['Challenger 2015–2023', 'Challenger'], ['Durango 2015+', 'Durango']] },
  { make: 'Ram', models: [['1500 2019+', 'Ram 1500'], ['1500 TRX', 'TRX']] },
  { make: 'Jeep', models: [['Grand Cherokee Trackhawk', 'Trackhawk']] },
  { make: 'Infiniti', models: [['G35 2003–2006', 'G35'], ['G37 2008–2013', 'G37'], ['Q50 2014+', 'Q50']] }
];
const SOON = [['Ford', 'Mustang 2015+'], ['Chevrolet', 'Camaro ZL1'], ['Honda', 'Accord'], ['Lexus', 'IS'], ['Subaru', 'WRX']];
let garage = store.get('garage', null); // {make, label, tag}

const fits = (p, g = garage) => !!g && p.tags.includes(g.tag);

/* ---------- mega + mobile menu ---------- */
(function menus() {
  const cols = [
    ['BMW', GARAGE[0].models.slice(0, 7)],
    ['BMW F-chassis', GARAGE[0].models.slice(7)],
    ['Audi', GARAGE[1].models.filter((m, i) => i % 1 === 0).slice(0, 9)],
    ['Dodge · Ram · Jeep', [...GARAGE[2].models, ...GARAGE[3].models, ...GARAGE[4].models]],
    ['Infiniti', GARAGE[5].models]
  ];
  const makeOf = tag => GARAGE.find(g => g.models.some(m => m[1] === tag));
  const link = ([label, tag]) => `<a href="#shop" data-garage="${esc(tag)}">${esc(label)}</a>`;
  $('#mega').innerHTML = `<div class="mega__in">${cols.map(([h, ms], i) => `<div><h5>${h}</h5>${ms.map(link).join('')}${i === 4 ? '<h5 style="margin-top:22px">Coming soon</h5>' + SOON.map(s => `<span class="soon">${s[0]} ${s[1]}<em>SOON</em></span>`).join('') : ''}</div>`).join('')}
    <a class="mega__feat" href="#spotlight"><img src="${im(byId('bmw-g-series-cs-style-led-carbon-fiber-steering-wheel').img[0], 600)}" alt=""><div><span class="mono dim">New for G-chassis</span><b>CS Style LED carbon wheel</b><span class="price"><small>From</small>$700</span></div></a></div>`;
  $('#mmenuIn').innerHTML = `<div>${GARAGE.map(g => `<details><summary>${g.make}<span>+</span></summary>${g.models.map(link).join('')}</details>`).join('')}
    <details><summary>Coming soon<span>+</span></summary>${SOON.map(s => `<span>${s[0]} ${s[1]}</span>`).join('')}</details>
    <a href="#shop" data-close>Steering wheels</a><a href="#exterior" data-close>Spoilers</a><a href="#finishes" data-close>Carbon guide</a><a href="#faq" data-close>Support</a></div>`;
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-garage]');
    if (a) { const g = makeOf(a.dataset.garage); const m = g.models.find(m => m[1] === a.dataset.garage); setGarage({ make: g.make, label: `${g.make} ${m[0]}`, tag: m[1] }); closeMenu(); }
    if (e.target.closest('[data-close]')) closeMenu();
  });
  const burger = $('#burger'), mm = $('#mmenu');
  function closeMenu() { mm.classList.remove('is-open'); burger.classList.remove('x'); document.body.style.overflow = ''; }
  burger.addEventListener('click', () => { const o = mm.classList.toggle('is-open'); burger.classList.toggle('x', o); document.body.style.overflow = o ? 'hidden' : ''; });
  // close mega after click
  $('#mega').addEventListener('click', e => { if (e.target.closest('a')) { $('#mega').style.display = 'none'; setTimeout(() => $('#mega').style.display = '', 300); } });
})();

/* ---------- finder / garage ---------- */
const fMake = $('#fMake'), fModel = $('#fModel');
fMake.innerHTML += GARAGE.map(g => `<option>${g.make}</option>`).join('');
fMake.addEventListener("change", e => {
  const g = GARAGE.find(g => g.make === fMake.value);
  fModel.disabled = !g;
  fModel.innerHTML = '<option value="">Select model</option>' + (g ? g.models.map(m => `<option value="${esc(m[1])}">${esc(m[0])}</option>`).join('') : '');
  if (g && e.isTrusted) fModel.focus();
});
$('#finder').addEventListener('submit', e => {
  e.preventDefault();
  const g = GARAGE.find(g => g.make === fMake.value); if (!g) return fMake.focus();
  const m = g.models.find(m => m[1] === fModel.value); if (!m) return fModel.focus();
  setGarage({ make: g.make, label: `${g.make} ${m[0]}`, tag: m[1] });
});
function setGarage(g, scroll = true) {
  garage = g; store.set('garage', g);
  currentTab = 'all'; $$('.tab').forEach(t => t.classList.toggle('is-on', t.dataset.f === 'all'));
  syncGarage(); renderGrid(true); renderCart();
  if (scroll && g) $('#shop').scrollIntoView({ behavior: 'smooth' });
}
function syncGarage() {
  const pill = $('#garagePill');
  pill.classList.toggle('is-set', !!garage);
  $('#garageLabel').textContent = garage ? garage.label : 'Add your car';
  $('#fitbar').hidden = !garage;
  if (garage) {
    const n = PRODUCTS.filter(p => fits(p)).length;
    $('#fitbarCar').textContent = `${garage.label} · ${n} part${n === 1 ? '' : 's'}`;
    $('#finderNote').innerHTML = `Saved to your garage: <b>${esc(garage.label)}</b>. ${n} part${n === 1 ? '' : 's'} fit${n === 1 ? 's' : ''} this car.`;
    fMake.value = garage.make; fMake.dispatchEvent(new Event('change')); fModel.value = garage.tag;
  }
}
$('#garagePill').addEventListener('click', () => { $('#top').scrollIntoView({ behavior: 'smooth' }); setTimeout(() => fMake.focus({ preventScroll: true }), 600); });
$('#fitbarClear').addEventListener('click', () => { garage = null; store.set('garage', null); syncGarage(); renderGrid(true); $('#finderNote').textContent = 'Fitment is double-checked by hand before your part goes into production.'; fMake.value = ''; fMake.dispatchEvent(new Event('change')); });
$('#mstickBtn').addEventListener('click', () => { $('#top').scrollIntoView({ behavior: 'smooth' }); setTimeout(() => fMake.focus({ preventScroll: true }), 600); });

/* ---------- platform tiles ---------- */
const PLATS = [
  { code: 'G-CHASSIS', name: 'BMW G20 · G80 · G82 · G87', sub: 'G22 / G30 / G42 and more', tab: 'BMW', test: p => p.tags.includes('G20'), img: 'bmw-g-series-cs-style-led-carbon-fiber-steering-wheel' },
  { code: 'F-CHASSIS', name: 'BMW F30 · F80 · F82 · F87', sub: 'F32 / F10 / F90 and more', tab: 'BMW', test: p => p.tags.includes('F30'), img: 'bmw-f-series-carbon-fiber-steering-wheel-alcantara-with-red-trim' },
  { code: 'AUDI', name: 'A3 · A4 · A5 · A6 · RS', sub: 'S and RS models included', tab: 'Audi', test: p => p.make === 'Audi', img: 'audi-carbon-fiber-alcantara-steering-wheel-red-stripe-with-carbon-paddles' },
  { code: 'MOPAR', name: 'Dodge · Ram · Jeep', sub: 'Charger / Challenger / TRX', tab: 'Dodge', test: p => p.make === 'Dodge', img: 'dodge-purple-forged-carbon-led-steering-wheel' },
  { code: 'INFINITI', name: 'G35 · G37 · Q50', sub: 'Wheels and spoilers', tab: 'Infiniti', test: p => p.make === 'Infiniti', img: 'infiniti-g37-custom-purple-carbon-fiber-steering-wheel-alcantara' }
];
$('#platGrid').innerHTML = PLATS.map((p, i) => `<a class="plat reveal" href="#shop" data-tab="${p.tab}">
  <div class="plat__img"><img src="${im(byId(p.img).img[0], i < 2 ? 1000 : 700)}" alt="" loading="lazy"></div>
  <div class="plat__top"><span class="plat__code">${p.code}</span><span class="tag">${PRODUCTS.filter(p.test).length} parts</span></div>
  <div class="plat__bot"><div><h3>${p.name}</h3><p>${p.sub}</p></div><span class="plat__go">${ARROW}</span></div></a>`).join('');
$('#platGrid').addEventListener('click', e => { const a = e.target.closest('[data-tab]'); if (a) setTab(a.dataset.tab); });

/* ---------- spotlight configurator ---------- */
const STYLES = [
  { id: 'bmw-g-series-g-style-led-carbon-fiber-steering-wheel-tan-leather', label: 'G Style LED · Tan', title: 'G Style LED carbon fiber steering wheel', desc: 'A complete real carbon fiber replacement wheel with an LED shift display and tan leather grips, made for your exact BMW G-chassis. Not a cover, not an overlay.' },
  { id: 'bmw-g-series-cs-style-led-carbon-fiber-steering-wheel', label: 'CS Style LED', title: 'CS Style LED carbon fiber steering wheel', desc: 'The CS look: gloss carbon top and bottom, LED shift display and Alcantara grips. Built for G-chassis cars with no core return.' },
  { id: 'bmw-g-series-carbon-fiber-steering-wheel-perforated-leather', label: 'Perforated leather', title: 'Carbon fiber steering wheel, perforated leather', desc: 'The clean daily option: real carbon top and bottom with perforated leather grips that stay comfortable on long drives.' }
];
const spot = { s: 0, airbag: ['No', 0], heat: ['None', 0] };
$('#styleVals').innerHTML = STYLES.map((s, i) => `<button class="pill ${i ? '' : 'is-on'}" data-s="${i}">${s.label}</button>`).join('');
$('#spotThumbs').innerHTML = STYLES.map((s, i) => `<button class="${i ? '' : 'is-on'}" data-s="${i}" aria-label="${s.label}"><img src="${im(byId(s.id).img[0], 200)}" alt=""></button>`).join('');
function spotRender() {
  const st = STYLES[spot.s], p = byId(st.id);
  const price = p.price + spot.airbag[1] + spot.heat[1];
  $('#spotTitle').textContent = st.title; $('#spotDesc').textContent = st.desc;
  $('#optStyleVal').textContent = st.label; $('#optAirbagVal').textContent = spot.airbag[0]; $('#optHeatVal').textContent = spot.heat[0];
  $('#spotPrice').textContent = money(price);
  $('#spotSplit').textContent = `or 4 × ${money(price / 4)} with Shop Pay`;
  const img = $('#spotImg'); const src = im(p.img[0], 1200);
  if (!img.src.startsWith(src.split('?')[0])) { img.style.opacity = 0; setTimeout(() => { img.src = src; img.onload = () => img.style.opacity = 1; }, 200); }
  $$('#styleVals .pill, #spotThumbs button').forEach(b => b.classList.toggle('is-on', +b.dataset.s === spot.s));
}
$('#spotlight').addEventListener('click', e => {
  const s = e.target.closest('[data-s]'); if (s) { spot.s = +s.dataset.s; return spotRender(); }
  const pill = e.target.closest('.opt .pill'); if (!pill) return;
  const key = pill.closest('.opt').dataset.opt; if (key === 'style') return;
  $$('.pill', pill.parentElement).forEach(b => b.classList.toggle('is-on', b === pill));
  spot[key] = [pill.dataset.v, +pill.dataset.add]; spotRender();
});
$('#spotAdd').addEventListener('click', () => {
  const p = byId(STYLES[spot.s].id);
  addToCart(p, { airbag: spot.airbag, heat: spot.heat });
});

/* ---------- anatomy ---------- */
function anat(i) {
  $$('.hot').forEach(h => h.classList.toggle('is-on', +h.dataset.i === i));
  $$('#anatList li').forEach(l => l.classList.toggle('is-on', +l.dataset.i === i));
}
document.addEventListener('click', e => { const h = e.target.closest('.hot, #anatList li'); if (h) anat(+h.dataset.i); });
anat(0);

/* ---------- product grid ---------- */
let currentTab = 'all', shown = 8;
function setTab(f) { currentTab = f; shown = 8; $$('.tab').forEach(t => t.classList.toggle('is-on', t.dataset.f === f)); renderGrid(); }
$('#tabs').addEventListener('click', e => { const t = e.target.closest('.tab'); if (t) setTab(t.dataset.f); });
$$('[data-filter]').forEach(a => a.addEventListener('click', () => setTab('all')));
function list() {
  let l = PRODUCTS.slice();
  if (currentTab === 'spoiler') l = l.filter(p => p.type === 'spoiler');
  else if (currentTab !== 'all') l = l.filter(p => p.make === currentTab);
  if (garage) l = l.filter(p => fits(p));
  // newest wheels first, spoilers last (matches current store ordering)
  const order = ['BMW', 'Audi', 'Dodge', 'Infiniti'];
  return l.sort((a, b) => ((a.type === 'spoiler') - (b.type === 'spoiler')) || (order.indexOf(a.make) - order.indexOf(b.make)) || (b.led - a.led));
}
function card(p) {
  const codes = p.codes.filter(c => !['Made to order'].includes(c)).slice(0, 5).join(' · ');
  return `<article class="card${p.type === 'spoiler' ? ' card--sp' : ''}">
    <div class="card__img">
      <div class="card__tags">${p.led ? '<span class="tag tag--red">LED</span>' : ''}${p.mto ? '<span class="tag">Made to order</span>' : '<span class="tag">Ready to ship</span>'}</div>
      <img src="${im(p.img[0], 600)}" alt="${esc(p.t)}" loading="lazy" width="600" height="600">
      ${fits(p) ? `<span class="card__fit">✓ Fits your ${esc(garage.tag)}</span>` : ''}
      <button class="card__quick" data-add="${p.id}">${p.opts ? 'Quick add · base spec' : 'Add to cart'}</button>
    </div>
    <div class="card__b"><span class="mono dim">${esc(codes)}</span><h3>${esc(shortT(p.t))}</h3><p class="price">${p.opts ? '<small>From</small>' : ''}${money(p.price)}</p></div>
  </article>`;
}
function renderGrid(reset) {
  if (reset) shown = 8;
  const l = list();
  $('#grid').innerHTML = l.length ? l.slice(0, shown).map(card).join('') :
    `<div class="grid__empty"><p>Nothing in this category for <b>${esc(garage ? garage.label : '')}</b> yet.</p><p style="margin-top:8px">We build custom too. <a class="link" href="#crew">Ask about your car</a></p></div>`;
  $('#loadMore').style.display = l.length > shown ? '' : 'none';
}
$('#loadMore').addEventListener('click', () => { shown += 8; renderGrid(); });
document.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) { const p = byId(b.dataset.add); addToCart(p, p.opts ? { airbag: ['No', 0], heat: ['None', 0] } : null); } });

/* ---------- exterior ---------- */
$('#extList').innerHTML = PRODUCTS.filter(p => p.type === 'spoiler').map(p => `<div class="ext-row">
  <img src="${im(p.img[0], 200)}" alt="" loading="lazy"><div><span class="mono dim">${esc(p.codes.join(' · '))}</span><b>${esc(p.t.replace('M4 Style Carbon Fiber Rear Spoiler for ', ''))}</b></div>
  <span class="price">${money(p.price)}</span><button class="btn btn--ghost" data-add="${p.id}">Add</button></div>`).join('');

/* ---------- reviews (placeholder copy until a reviews app is connected) ---------- */
const REVIEWS = [
  ['Honestly better than I expected for the price. The weave lines up perfectly top to bottom and the LED display plugged straight in.', 'Marcus T.', 'G82 M4'],
  ['Was nervous about ordering a made-to-order wheel online. They messaged me to confirm my year before building it. Arrived in 9 days total.', 'Daniel R.', 'Charger SRT'],
  ['Swapped my buttons and airbag over in about an hour. Alcantara grips are thick in the right places. Feels like a different car.', 'Kevin L.', 'RS5'],
  ['The purple carbon looks unreal in the sun. Everyone at the meet asked where I got it.', 'Andre P.', 'G37 Coupe'],
  ['Matte TRX wheel matches the interior perfectly. Heating option works exactly like factory.', 'Josh M.', 'Ram TRX'],
  ['Spoiler fit without any trimming. Clear coat is deep, no pinholes. Ordering the wheel next.', 'Chris D.', 'G20 330i']
];
$('#revTrack').innerHTML = REVIEWS.map(r => `<article class="rev reveal"><span class="stars">★★★★★</span><p>“${r[0]}”</p><footer><b>${r[1]}</b><span class="chip">${r[2]}</span></footer></article>`).join('');

/* ---------- search ---------- */
const sBox = $('#search'), sIn = $('#searchInput');
$('#searchBtn').addEventListener('click', () => { const o = sBox.classList.toggle('is-open'); if (o) setTimeout(() => sIn.focus(), 200); });
sIn.addEventListener('input', () => {
  const q = sIn.value.trim().toLowerCase();
  const r = q.length < 2 ? [] : PRODUCTS.filter(p => (p.t + ' ' + p.tags.join(' ')).toLowerCase().includes(q)).slice(0, 8);
  $('#searchRes').innerHTML = r.map(p => `<a class="sr" href="#shop" data-add-s="${p.id}"><img src="${im(p.img[0], 120)}" alt=""><div><b>${esc(shortT(p.t))}</b><span class="mono dim">${p.opts ? 'From ' : ''}${money(p.price)}</span></div></a>`).join('') || (q.length >= 2 ? '<p class="dim">No parts match. Try a chassis code like G80 or Q50.</p>' : '');
});
$('#searchRes').addEventListener('click', e => { const a = e.target.closest('[data-add-s]'); if (a) { e.preventDefault(); const p = byId(a.dataset.addS); addToCart(p, p.opts ? { airbag: ['No', 0], heat: ['None', 0] } : null); sBox.classList.remove('is-open'); } });

/* ---------- side cart ---------- */
const FREE = 1000;
const ACCESSORIES = [
  { id: 'acc-paddles', t: 'Carbon paddle shifter extensions', price: 149, tag: 'Pairs with wheels', icon: '<svg viewBox="0 0 32 32"><path d="M6 10h8l4 12h-8z" fill="none" stroke="#e10600" stroke-width="1.6"/><path d="M26 10h-8" stroke="#888" stroke-width="1.6"/></svg>' },
  { id: 'acc-care', t: 'Carbon care kit · ceramic detailer + 2 microfibers', price: 35, tag: 'Keeps the gloss', icon: '<svg viewBox="0 0 32 32"><rect x="11" y="9" width="10" height="17" rx="2" fill="none" stroke="#888" stroke-width="1.6"/><path d="M13 9V6h6v3" fill="none" stroke="#888" stroke-width="1.6"/><path d="M11 17h10" stroke="#e10600" stroke-width="1.6"/></svg>' },
  { id: 'acc-tools', t: 'Install kit · trim tools, Torx bits, guide', price: 29, tag: 'DIY in an hour', icon: '<svg viewBox="0 0 32 32"><path d="M8 24 20 12m0 0 3-6 3 3-6 3" fill="none" stroke="#888" stroke-width="1.6"/><circle cx="8" cy="24" r="2.5" fill="#e10600"/></svg>' }
];
let cart = store.get('cart', []);
const cartEl = $('#cart'), scrim = $('#scrim');
function openCart() { cartEl.classList.add('on'); scrim.classList.add('on'); cartEl.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; }
function closeCart() { cartEl.classList.remove('on'); scrim.classList.remove('on'); cartEl.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
$('#cartBtn').addEventListener('click', openCart); $('#cartClose').addEventListener('click', closeCart); scrim.addEventListener('click', closeCart);
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); sBox.classList.remove('is-open'); } });

function lineKey(id, o) { return id + (o ? '|' + o.airbag[0] + '|' + o.heat[0] : ''); }
function addToCart(p, o, silent) {
  const key = lineKey(p.id, o);
  const ex = cart.find(l => l.key === key);
  if (ex) ex.qty++;
  else cart.push({ key, id: p.id, t: p.t, img: p.img ? p.img[0] : null, base: p.price, o, qty: 1, acc: !p.img });
  saveCart(); renderCart();
  const b = $('#cartBtn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
  if (!silent) openCart();
}
const linePrice = l => l.base + (l.o ? l.o.airbag[1] + l.o.heat[1] : 0);
function saveCart() { store.set('cart', cart); }
function renderCart() {
  const count = cart.reduce((a, l) => a + l.qty, 0);
  const total = cart.reduce((a, l) => a + linePrice(l) * l.qty, 0);
  const cc = $('#cartCount'); cc.textContent = count; cc.classList.toggle('on', count > 0);
  $('#cartSub').textContent = `${count} item${count === 1 ? '' : 's'}${garage ? ' · ' + garage.label : ''}`;
  const left = Math.max(0, FREE - total);
  $('#shipMsg').innerHTML = total === 0 ? `Free insured shipping on orders over <b>${money(FREE)}</b>` : left > 0 ? `You're <b>${money(left)}</b> away from free insured shipping` : `<b style="color:#4ade80">Free insured shipping unlocked</b> · tracked to your door`;
  $('#shipBar').style.width = Math.min(100, total / FREE * 100) + '%';
  $('.ship').classList.toggle('done', total >= FREE);
  $('#cartTotal').textContent = money(total);
  $('#cartSplit').textContent = total ? `or 4 interest-free payments of ${money(total / 4)}` : '';
  $('#cartBody').innerHTML = cart.length ? cart.map(l => {
    const p = byId(l.id);
    const acc = ACCESSORIES.find(a => a.id === l.id);
    const fitTxt = p && garage && fits(p) ? `<span class="ci__fit">✓ Fits your ${esc(garage.label)}</span>` : '';
    const upg = l.o && l.o.heat[0] === 'None' ? `<div class="ci__up"><span>Keep factory heating?</span><button data-heat="${esc(l.key)}">Add heating +$50</button></div>` : '';
    return `<div class="ci">
      <div class="ci__img">${l.img ? `<img src="${im(l.img, 200)}" alt="">` : `<div class="up__ph" style="width:100%;height:100%">${acc ? acc.icon : ''}</div>`}</div>
      <div>
        <div class="ci__t"><b>${esc(shortT(l.t))}</b><span class="price">${money(linePrice(l) * l.qty)}</span></div>
        ${l.o ? `<p class="ci__v">Airbag: ${l.o.airbag[0]} · ${l.o.heat[0] === 'None' ? 'No heating/vibration' : l.o.heat[0]}</p>` : ''}
        ${p && p.mto ? '<p class="ci__v">Made to order · ships in 5–7 business days</p>' : ''}
        ${fitTxt}
        <div class="ci__row"><div class="qty"><button data-q="-1" data-k="${esc(l.key)}" aria-label="Decrease">−</button><span>${l.qty}</span><button data-q="1" data-k="${esc(l.key)}" aria-label="Increase">+</button></div><button class="ci__rm" data-rm="${esc(l.key)}">Remove</button></div>
        ${upg}
      </div></div>`;
  }).join('') : `<div class="cart__empty"><h3>Your build is empty</h3><p>Start with your car and we'll show what fits.</p><button class="btn btn--ghost" id="cartFind">Find parts for my car</button></div>`;
  renderUpsells();
}
function renderUpsells() {
  const inCart = new Set(cart.map(l => l.id));
  const hasWheel = cart.some(l => byId(l.id) && byId(l.id).type === 'wheel');
  let spoilers = PRODUCTS.filter(p => p.type === 'spoiler' && !inCart.has(p.id));
  if (garage) spoilers.sort((a, b) => fits(b) - fits(a));
  let wheels = garage ? PRODUCTS.filter(p => p.type === 'wheel' && fits(p) && !inCart.has(p.id)).slice(0, 2) : [];
  const acc = ACCESSORIES.filter(a => !inCart.has(a.id));
  const items = [
    ...(hasWheel ? acc.slice(0, 1) : []),
    ...spoilers.slice(0, garage ? 1 : 2).map(p => ({ p, tag: fits(p) ? `Fits your ${garage.tag}` : 'Finish the back end' })),
    ...wheels.map(p => ({ p, tag: `Fits your ${garage.tag}` })),
    ...acc.slice(hasWheel ? 1 : 0)
  ];
  $('#upsTrack').innerHTML = items.map(x => {
    if (x.p) return `<div class="up"><img src="${im(x.p.img[0], 160)}" alt=""><div><span class="up__tag">${esc(x.tag)}</span><b>${esc(shortT(x.p.t).replace('M4 Style Carbon Rear Spoiler for', 'M4 style spoiler ·'))}</b><div class="up__f"><span>${x.p.opts ? 'From ' : ''}${money(x.p.price)}</span><button data-ups="${x.p.id}">+ Add</button></div></div></div>`;
    return `<div class="up"><div class="up__ph">${x.icon}</div><div><span class="up__tag">${esc(x.tag)}</span><b>${esc(x.t)}</b><div class="up__f"><span>${money(x.price)}</span><button data-ups="${x.id}">+ Add</button></div></div></div>`;
  }).join('');
  $('#cartUps').style.display = items.length ? '' : 'none';
}
cartEl.addEventListener('click', e => {
  const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]'), up = e.target.closest('[data-ups]'), heat = e.target.closest('[data-heat]');
  if (q) { const l = cart.find(l => l.key === q.dataset.k); l.qty += +q.dataset.q; if (l.qty < 1) cart = cart.filter(x => x !== l); }
  if (rm) cart = cart.filter(l => l.key !== rm.dataset.rm);
  if (heat) { const l = cart.find(l => l.key === heat.dataset.heat); l.o.heat = ['Heating', 50]; l.key = lineKey(l.id, l.o); toast('Heating added: factory function retained'); }
  if (up) {
    const p = byId(up.dataset.ups);
    if (p) addToCart(p, p.opts ? { airbag: ['No', 0], heat: ['None', 0] } : null, true);
    else { const a = ACCESSORIES.find(a => a.id === up.dataset.ups); addToCart({ id: a.id, t: a.t, price: a.price }, null, true); }
    toast('Added to your build');
    return;
  }
  if (e.target.closest('#cartFind')) { closeCart(); $('#top').scrollIntoView({ behavior: 'smooth' }); return; }
  if (q || rm || heat) { saveCart(); renderCart(); }
});
$('#upsPrev').addEventListener('click', () => $('#upsTrack').scrollBy({ left: -246, behavior: 'smooth' }));
$('#upsNext').addEventListener('click', () => $('#upsTrack').scrollBy({ left: 246, behavior: 'smooth' }));
$('#checkout').addEventListener('click', () => toast(cart.length ? 'Prototype: this goes to Shopify checkout' : 'Your cart is empty'));
$$('.xp').forEach(b => b.addEventListener('click', () => toast('Prototype: express checkout opens here')));

let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2200); }

/* ---------- newsletter ---------- */
$('#crewForm').addEventListener('submit', e => { e.preventDefault(); $('#crewMsg').textContent = "You're in. Watch your inbox for the next drop."; e.target.reset(); });

/* ---------- reveal + sticky ---------- */
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .12 });
function watchReveal() { $$('.reveal:not(.in)').forEach(el => io.observe(el)); }
watchReveal();
$$('.sec__head, .steps li, .fin, .guar__i').forEach(el => { el.classList.add('reveal'); io.observe(el); });
const heroIO = new IntersectionObserver(([en]) => $('#mstick').classList.toggle('on', !en.isIntersecting), { threshold: 0 });
heroIO.observe($('#finder'));

/* ---------- carbon weave renderer ---------- */
function weaveLayers(w, h, cell, opts = {}) {
  const contrast = opts.contrast ?? 1;
  const mk = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const H = mk(), V = mk(), hx = H.getContext('2d'), vx = V.getContext('2d');
  const cols = Math.ceil(w / cell) + 1, rows = Math.ceil(h / cell) + 1;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const horiz = ((i + j) % 4) < 2;
    const x = i * cell, y = j * cell;
    const ctx = horiz ? hx : vx;
    const g = horiz ? ctx.createLinearGradient(0, y, 0, y + cell) : ctx.createLinearGradient(x, 0, x + cell, 0);
    const lo = 18, hi = 18 + 52 * contrast;
    g.addColorStop(0, `rgb(${lo},${lo},${lo + 3})`);
    g.addColorStop(.5, `rgb(${hi},${hi},${hi + 5})`);
    g.addColorStop(1, `rgb(${lo},${lo},${lo + 3})`);
    ctx.fillStyle = g; ctx.fillRect(x, y, cell, cell);
    // fiber strands
    ctx.strokeStyle = `rgba(255,255,255,${.035 * contrast})`; ctx.lineWidth = 1;
    ctx.beginPath();
    for (let k = 2; k < cell; k += 3) { if (horiz) { ctx.moveTo(x, y + k); ctx.lineTo(x + cell, y + k); } else { ctx.moveTo(x + k, y); ctx.lineTo(x + k, y + cell); } }
    ctx.stroke();
    ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillRect(x, y, cell, .8); ctx.fillRect(x, y, .8, cell);
  }
  return { H, V };
}
function drawWeave(ctx, L, w, h, lx, ly, o = {}) {
  const ang = Math.atan2(ly - h / 2, lx - w / 2);
  const aH = .3 + .7 * Math.abs(Math.sin(ang)), aV = .3 + .7 * Math.abs(Math.cos(ang));
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#09090a'; ctx.fillRect(0, 0, w, h);
  ctx.globalAlpha = aH; ctx.drawImage(L.H, 0, 0);
  ctx.globalAlpha = aV; ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(L.V, 0, 0);
  ctx.globalAlpha = 1;
  const r = Math.max(w, h) * (o.spread || .55);
  const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, r);
  g.addColorStop(0, `rgba(255,255,255,${o.spec ?? .16})`); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = 'source-over';
  if (o.clear !== false) { // clear coat gloss band
    const gb = ctx.createLinearGradient(0, 0, w, h);
    const p = Math.min(.9, Math.max(.1, lx / w));
    gb.addColorStop(Math.max(0, p - .12), 'rgba(255,255,255,0)'); gb.addColorStop(p, `rgba(255,255,255,${o.gloss ?? .05})`); gb.addColorStop(Math.min(1, p + .12), 'rgba(255,255,255,0)');
    ctx.fillStyle = gb; ctx.fillRect(0, 0, w, h);
  }
}
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// hero
(function hero() {
  const c = $('#weave'), ctx = c.getContext('2d');
  let L, w, h, dpr, tx = .7, ty = .3, lx = .7, ly = .3, vis = true, raf, idle = true, t0 = performance.now();
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = c.width = c.offsetWidth * dpr; h = c.height = c.offsetHeight * dpr;
    L = weaveLayers(w, h, 15 * dpr, { contrast: .85 });
    frame();
  }
  function frame() {
    if (idle && !reduce) { const t = (performance.now() - t0) / 4000; tx = .62 + .28 * Math.cos(t); ty = .35 + .25 * Math.sin(t * 1.3); }
    lx += (tx - lx) * .06; ly += (ty - ly) * .06;
    drawWeave(ctx, L, w, h, lx * w, ly * h, { spec: .2, spread: .5, gloss: .06 });
  }
  function loop() { if (vis) frame(); raf = requestAnimationFrame(loop); }
  addEventListener('resize', () => { clearTimeout(size.t); size.t = setTimeout(size, 150); });
  c.parentElement.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width; ty = (e.clientY - r.top) / r.height; idle = false; clearTimeout(loop.t); loop.t = setTimeout(() => idle = true, 2500); });
  new IntersectionObserver(([en]) => vis = en.isIntersecting).observe(c);
  size(); if (!reduce) loop();
})();

// finish swatches
(function swatches() {
  $$('.fin canvas').forEach(c => {
    const kind = c.dataset.kind, ctx = c.getContext('2d');
    const dpr = Math.min(devicePixelRatio || 1, 2);
    let w, h, L, flakes;
    function build() {
      w = c.width = c.offsetWidth * dpr; h = c.height = c.offsetHeight * dpr;
      if (kind === 'twill' || kind === 'matte') L = weaveLayers(w, h, 13 * dpr, { contrast: kind === 'matte' ? .55 : 1.1 });
      else {
        flakes = []; let seed = kind === 'color' ? 7 : 3;
        const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
        const n = Math.round(w * h / (90 * dpr * dpr));
        for (let i = 0; i < n; i++) flakes.push({ x: rnd() * w, y: rnd() * h, r: (8 + rnd() * 26) * dpr, a: rnd() * Math.PI, s: .25 + rnd() * .75, ar: 2 + rnd() * 3, col: kind === 'color' && rnd() < .22 ? (rnd() < .5 ? 'p' : 's') : null });
      }
    }
    function draw(lx, ly) {
      if (L) return drawWeave(ctx, L, w, h, lx, ly, kind === 'matte' ? { spec: .06, spread: .9, clear: false } : { spec: .22, spread: .55, gloss: .09 });
      ctx.fillStyle = '#0b0b0c'; ctx.fillRect(0, 0, w, h);
      const la = Math.atan2(ly - h / 2, lx - w / 2);
      for (const f of flakes) {
        const k = .25 + .75 * Math.abs(Math.cos(f.a - la)) * f.s;
        let col;
        if (f.col === 'p') col = `rgb(${Math.round(70 + 110 * k)},${Math.round(20 + 40 * k)},${Math.round(110 + 130 * k)})`;
        else if (f.col === 's') { const v = Math.round(90 + 150 * k); col = `rgb(${v},${v},${v + 6})`; }
        else { const v = Math.round(16 + 70 * k); col = `rgb(${v},${v},${v + 3})`; }
        ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.a); ctx.fillStyle = col;
        ctx.beginPath(); ctx.moveTo(-f.r, 0); ctx.quadraticCurveTo(0, -f.r / f.ar, f.r, 0); ctx.quadraticCurveTo(0, f.r / f.ar, -f.r, 0); ctx.fill(); ctx.restore();
      }
      const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, w * .7);
      g.addColorStop(0, 'rgba(255,255,255,.2)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    }
    build(); draw(w * .3, h * .25);
    let pend;
    c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width * w, y = (e.clientY - r.top) / r.height * h; cancelAnimationFrame(pend); pend = requestAnimationFrame(() => draw(x, y)); });
    c.addEventListener('pointerleave', () => draw(w * .3, h * .25));
    addEventListener('resize', () => { clearTimeout(c.t); c.t = setTimeout(() => { build(); draw(w * .3, h * .25); }, 200); });
    c._draw = (x, y) => draw(x * w, y * h);
  });
  addEventListener('deviceorientation', e => {
    if (e.gamma == null) return;
    const x = .5 + Math.max(-.5, Math.min(.5, e.gamma / 60)), y = .5 + Math.max(-.5, Math.min(.5, (e.beta - 40) / 60));
    $$('.fin canvas').forEach(c => c._draw && c._draw(x, y));
  });
})();

/* ---------- init ---------- */
syncGarage(); renderGrid(true); renderCart(); spotRender();
