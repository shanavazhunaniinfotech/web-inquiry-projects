/* Adventure Outdoors × GullWing Caps — homepage concept (HTML/CSS/JS prototype of a Shopify OS 2.0 build) */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = n => '$' + n.toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const money0 = n => '$' + Math.round(n).toLocaleString('en-CA');
const ic = (id, s = 16) => `<svg width="${s}" height="${s}"><use href="#i-${id}"/></svg>`;
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('ao_' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('ao_' + k, JSON.stringify(v)); } catch {} }
};
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ================= DATA ================= */
// In Shopify: "vehicle" metaobject (year range, make, model, body, roof type) + product metafield list.vehicle_reference
const VEH = {
  'Chevrolet': { 'Colorado': { b: 'truck' }, 'Equinox': { b: 'suv', r: 'raised' }, 'Silverado 1500': { b: 'truck' } },
  'Ford': { 'Bronco': { b: 'suv', r: 'fixed' }, 'Explorer': { b: 'suv', r: 'flush' }, 'F-150': { b: 'truck' }, 'Maverick': { b: 'truck' }, 'Ranger': { b: 'truck' } },
  'GMC': { 'Sierra 1500': { b: 'truck' } },
  'Honda': { 'Civic': { b: 'sedan', r: 'naked' }, 'CR-V': { b: 'suv', r: 'naked' }, 'Pilot': { b: 'suv', r: 'flush' }, 'Ridgeline': { b: 'truck' } },
  'Hyundai': { 'Santa Fe': { b: 'suv', r: 'flush' }, 'Tucson': { b: 'suv', r: 'flush' } },
  'Jeep': { 'Grand Cherokee': { b: 'suv', r: 'raised' }, 'Wrangler': { b: 'suv', r: 'fixed' } },
  'Kia': { 'Sportage': { b: 'suv', r: 'flush' }, 'Telluride': { b: 'suv', r: 'raised' } },
  'Mazda': { 'CX-5': { b: 'suv', r: 'flush' }, 'CX-50': { b: 'suv', r: 'raised' } },
  'Nissan': { 'Frontier': { b: 'truck' }, 'Rogue': { b: 'suv', r: 'flush' } },
  'Ram': { '1500': { b: 'truck' } },
  'Rivian': { 'R1S': { b: 'suv', r: 'fixed' }, 'R1T': { b: 'truck' } },
  'Subaru': { 'Crosstrek': { b: 'wagon', r: 'raised' }, 'Forester': { b: 'suv', r: 'raised' }, 'Outback': { b: 'wagon', r: 'raised' }, 'WRX': { b: 'sedan', r: 'naked' } },
  'Tesla': { 'Model 3': { b: 'sedan', r: 'fixed' }, 'Model Y': { b: 'suv', r: 'fixed' } },
  'Toyota': { '4Runner': { b: 'suv', r: 'raised' }, 'Corolla': { b: 'sedan', r: 'naked' }, 'Highlander': { b: 'suv', r: 'raised' }, 'RAV4': { b: 'suv', r: 'raised' }, 'Tacoma': { b: 'truck' }, 'Tundra': { b: 'truck' } },
  'Volkswagen': { 'Atlas': { b: 'suv', r: 'raised' }, 'ID.4': { b: 'suv', r: 'flush' }, 'Tiguan': { b: 'suv', r: 'raised' } }
};
const YEARS = []; for (let y = 2027; y >= 2008; y--) YEARS.push(y);
const ROOF = { naked: 'Bare / naked roof', raised: 'Raised side rails', flush: 'Flush side rails', fixed: 'Fixed mount points', truck: 'Truck bed' };
const BODY = { suv: 'SUV', wagon: 'Wagon / crossover', sedan: 'Sedan', truck: 'Pickup truck' };

// Real names/prices from adventure-outdoors.ca & gullwingcaps.com; ph:true = placeholder price for the concept
const P = [
  { id: 'ev', n: 'Everest AO × Roahtrip Roof Cargo Box 450L', br: 'AO × Roahtrip', t: 'box', c: 'box', p: 524.24, w: 799.24, sku: 'AO-EV450', r: 4.9, rc: 186, rent: 39, inst: 49, big: 1, stock: 'In stock · Burnaby', need: 'rack' },
  { id: 'ab', n: 'AetherBars AO × Roahtrip Roof Rack (Locks & T-Slot)', br: 'AetherBars', t: 'rack', c: 'rack', p: 244.24, w: 424.24, sku: 'AO-AB-NKD', r: 4.8, rc: 241, inst: 79, stock: 'In stock · Burnaby', need: 'roof' },
  { id: 'cc', n: '2025 Cocoon AO Clamshell Rooftop Tent', br: 'Cocoon AO', t: 'tent', c: 'tent', p: 1624.24, w: 2424.24, sku: 'AO-CC25', r: 4.9, rc: 97, rent: 89, inst: 149, big: 1, stock: 'Low stock · 3 left', lo: 1, need: 'rack' },
  { id: 'gwm', n: 'GullWing Aluminum Truck Cap — Ford Maverick', br: 'GullWing Caps', t: 'cap', c: 'truck', p: 1944.24, w: 2799.24, sku: 'GW-MAV-45', r: 5, rc: 64, inst: 199, big: 1, stock: 'In stock · ships free', fits: ['Ford|Maverick'] },
  { id: 'ore', n: 'Ore AO × Roahtrip Cargo Basket-Platform Hybrid', br: 'AO × Roahtrip', t: 'basket', c: 'box', p: 224.24, w: 424.24, sku: 'AO-ORE-HB', r: 4.8, rc: 73, inst: 49, stock: 'In stock · Burnaby', need: 'rack' },
  { id: 'gws', n: 'GullWing Aluminum Truck Cap — Silverado 1500 (2014–18)', br: 'GullWing Caps', t: 'cap', c: 'truck', p: 2594.24, w: 2999.24, sku: 'GW-SIL-1418', r: 5, rc: 41, inst: 199, big: 1, stock: 'In stock · ships free', fits: ['Chevrolet|Silverado 1500'], yr: [2014, 2018] },
  { id: 'alloy', n: 'Alloy AO × Roahtrip Heavy-Duty Cargo Basket', br: 'AO × Roahtrip', t: 'basket', c: 'box', p: 194.24, w: 374.24, sku: 'AO-ALY-HD', r: 4.7, rc: 58, inst: 49, stock: 'In stock · Burnaby', need: 'rack' },
  { id: 'lb', n: '12V Truck Cap Interior Light Bar', br: 'GullWing Caps', t: 'light', c: 'truck', p: 144.24, w: 174.24, sku: 'GW-LB12', r: 4.9, rc: 88, stock: 'In stock', uni: 1 },
  { id: 'ton', n: 'Bestwyll Retractable Hard Tonneau — Silverado 1500', br: 'Bestwyll', t: 'tonneau', c: 'truck', p: 1499, sku: 'BW-RT-SIL', r: 4.6, rc: 22, inst: 149, big: 1, stock: 'Ships in 3–5 days', fits: ['Chevrolet|Silverado 1500'] },
  { id: 'bike', n: 'Roof Bike Carrier — Fork Mount', br: 'AO', t: 'bike', c: 'rack', p: 189.24, w: 249.24, sku: 'AO-BK-FM', r: 4.7, rc: 39, inst: 29, stock: 'In stock · Burnaby', need: 'rack', ph: 1 },
  { id: 'hitch', n: 'Hitch Cargo Box — 2" Receiver', br: 'AO', t: 'hitchbox', c: 'box', p: 349.24, w: 499.24, sku: 'AO-HCB-2', r: 4.6, rc: 31, rent: 29, stock: 'In stock · Burnaby', need: 'hitch', ph: 1 },
  { id: 'awn', n: 'AO 270° Vehicle Awning', br: 'AO', t: 'awning', c: 'tent', p: 899.24, w: 1199.24, sku: 'AO-AWN270', r: 4.8, rc: 26, inst: 79, big: 1, stock: 'Pre-order · ships Feb', lo: 1, need: 'rack', ph: 1 },
  { id: 'bedr', n: 'Overland Truck Bed Rack', br: 'AO', t: 'bedrack', c: 'truck', p: 749.24, w: 949.24, sku: 'AO-BR-OV', r: 4.8, rc: 19, inst: 129, big: 1, stock: 'In stock · Burnaby', truck: 1, ph: 1 },
  { id: 'gwc', n: 'GullWing Aluminum Truck Cap — Colorado (2015–22)', br: 'GullWing Caps', t: 'cap', c: 'truck', p: 2494.24, w: 2799.24, sku: 'GW-COL-1522', r: 5, rc: 33, inst: 199, big: 1, stock: 'In stock · ships free', fits: ['Chevrolet|Colorado'], yr: [2015, 2022] },
  { id: 'gwsi', n: 'GullWing Aluminum Truck Cap — Sierra 1500 (2014–18)', br: 'GullWing Caps', t: 'cap', c: 'truck', p: 2594.24, w: 2999.24, sku: 'GW-SIE-1418', r: 5, rc: 18, inst: 199, big: 1, stock: 'In stock · ships free', fits: ['GMC|Sierra 1500'], yr: [2014, 2018] },
  { id: 'fk', n: 'Vehicle-Specific Rack Fit Kit', br: 'Thule / Yakima', t: 'fitkit', c: 'rack', p: 89.95, sku: 'TH-145001', r: 4.8, rc: 112, stock: 'In stock · Burnaby', need: 'roof', ph: 1 },
  { id: 'lock', n: 'Cargo Box Lock & Key Set (2 keys)', br: 'AO', t: 'lock', c: 'box', p: 39.95, sku: 'AO-LK2', r: 4.7, rc: 54, stock: 'In stock', uni: 1, ph: 1 },
  { id: 'cmp', n: 'Compact AO Cargo Box 330L', br: 'AO', t: 'box', c: 'box', p: 399.24, w: 549.24, sku: 'AO-CB330', r: 4.7, rc: 44, rent: 29, inst: 49, big: 1, stock: 'In stock · Burnaby', need: 'rack', ph: 1 },
  { id: 'alp', n: 'Alpine AO Cargo Box 520L', br: 'AO', t: 'box', c: 'box', p: 749.24, w: 999.24, sku: 'AO-ALP520', r: 4.9, rc: 61, rent: 45, inst: 49, big: 1, stock: 'Low stock · 2 left', lo: 1, need: 'rack', ph: 1 }
];
const byId = id => P.find(p => p.id === id);
const BEST = ['ev', 'ab', 'cc', 'gwm', 'ore', 'gws', 'alloy', 'lb', 'bike', 'hitch', 'awn', 'bedr', 'ton'];

/* ================= SVG ART ================= */
const D = '#1b2420', M = '#3a4741', L = '#62706a', A = '#f2621f', S = '#9aa39e';
const ART = {
  box: `<path d="M18 96 Q22 64 72 58 L148 56 Q184 56 188 84 L189 96 Q188 104 177 104 L29 104 Q18 104 18 96Z" fill="${D}"/><path d="M30 70 Q60 62 148 61 Q172 61 180 74" fill="none" stroke="${L}" stroke-width="3" stroke-linecap="round"/><path d="M20 90 L188 90" stroke="#0d1210" stroke-width="2"/><rect x="92" y="94" width="26" height="4" rx="2" fill="${A}"/><rect x="50" y="104" width="10" height="10" fill="${M}"/><rect x="146" y="104" width="10" height="10" fill="${M}"/><rect x="34" y="114" width="140" height="5" rx="2.5" fill="${S}"/>`,
  rack: `<g><path d="M20 70 L180 56 L184 62 L24 77Z" fill="${D}"/><path d="M24 77 L184 62 L184 66 L24 81Z" fill="#0d1210"/><path d="M24 104 L184 90 L188 96 L28 111Z" fill="${D}"/><path d="M28 111 L188 96 L188 100 L28 115Z" fill="#0d1210"/><rect x="34" y="72" width="12" height="18" rx="3" fill="${M}"/><rect x="156" y="60" width="12" height="18" rx="3" fill="${M}"/><rect x="38" y="104" width="12" height="18" rx="3" fill="${M}"/><rect x="160" y="91" width="12" height="18" rx="3" fill="${M}"/><circle cx="40" cy="80" r="2.5" fill="${A}"/><circle cx="162" cy="68" r="2.5" fill="${A}"/></g>`,
  tent: `<path d="M28 98 L176 98 L176 112 L28 112Z" fill="${D}"/><path d="M28 98 L176 98 L44 32Z" fill="${A}"/><path d="M44 32 L176 98" stroke="#0d1210" stroke-width="5" stroke-linecap="round"/><path d="M28 98 L44 32" stroke="${M}" stroke-width="3"/><path d="M70 98 L58 60 L104 98" fill="#c84d14" opacity=".55"/><rect x="34" y="112" width="6" height="22" fill="${S}"/><path d="M40 116 h-8 M40 124 h-8" stroke="${S}" stroke-width="2"/><rect x="24" y="112" width="156" height="4" fill="#0d1210"/>`,
  basket: `<path d="M24 90 L176 90 L184 76 L32 76Z" fill="none" stroke="${D}" stroke-width="5" stroke-linejoin="round"/><path d="M24 90 L24 104 L176 104 L176 90" fill="none" stroke="${D}" stroke-width="5"/><path d="M60 90V104M100 90V104M140 90V104" stroke="${D}" stroke-width="4"/><path d="M28 98 H180" stroke="${M}" stroke-width="3"/><path d="M42 76 L50 64 L164 64 L172 76" fill="none" stroke="${A}" stroke-width="4" stroke-linejoin="round"/><rect x="40" y="104" width="10" height="10" fill="${M}"/><rect x="150" y="104" width="10" height="10" fill="${M}"/>`,
  cap: `<path d="M14 112 L14 58 Q14 46 26 46 L166 44 Q184 44 188 60 L190 112Z" fill="${D}"/><path d="M30 56 L104 56 L104 100 L30 100Z" fill="${M}"/><path d="M114 56 L174 56 Q180 56 180 64 L180 100 L114 100Z" fill="${M}"/><path d="M30 56 L104 56" stroke="${A}" stroke-width="3"/><circle cx="68" cy="94" r="2.5" fill="${S}"/><circle cx="146" cy="94" r="2.5" fill="${S}"/><rect x="10" y="112" width="184" height="8" rx="3" fill="#0d1210"/>`,
  light: `<rect x="20" y="66" width="164" height="22" rx="11" fill="${D}"/><rect x="30" y="71" width="144" height="12" rx="6" fill="#fff6d6"/><g fill="#ffe08a" opacity=".55"><path d="M30 88 L16 128 L188 128 L174 88Z"/></g><circle cx="24" cy="77" r="3" fill="${A}"/>`,
  tonneau: `<path d="M16 78 L184 70 L190 84 L22 92Z" fill="${D}"/><path d="M22 92 L190 84 L190 92 L22 100Z" fill="#0d1210"/><g stroke="${L}" stroke-width="1.5"><path d="M50 77 L56 90M84 75 L90 89M118 74 L124 87M152 72 L158 86"/></g><rect x="150" y="96" width="36" height="16" rx="8" fill="${M}"/><circle cx="168" cy="104" r="3" fill="${A}"/>`,
  fitkit: `<rect x="30" y="58" width="56" height="44" rx="8" fill="${D}"/><rect x="40" y="68" width="36" height="8" rx="4" fill="${L}"/><rect x="40" y="82" width="22" height="8" rx="4" fill="${A}"/><path d="M110 104 L110 72 Q110 60 122 60 L170 60 L170 70 L124 70 Q120 70 120 74 L120 104Z" fill="${M}"/><circle cx="150" cy="90" r="12" fill="none" stroke="${D}" stroke-width="5"/><circle cx="150" cy="90" r="3" fill="${D}"/>`,
  lock: `<rect x="58" y="70" width="60" height="44" rx="10" fill="${D}"/><path d="M70 70 V58 a18 18 0 0 1 36 0 V70" fill="none" stroke="${M}" stroke-width="8"/><circle cx="88" cy="90" r="6" fill="${A}"/><rect x="86" y="92" width="4" height="12" fill="${A}"/><path d="M128 96 h40 l6 6 -6 6 h-8 l-4 -4 -4 4 -4 -4 -4 4 h-16z" fill="${S}"/><circle cx="130" cy="102" r="10" fill="${M}"/>`,
  bike: `<circle cx="54" cy="96" r="26" fill="none" stroke="${D}" stroke-width="5"/><circle cx="150" cy="96" r="26" fill="none" stroke="${D}" stroke-width="5"/><path d="M54 96 L84 60 L132 60 L150 96 M84 60 L102 96 L132 60 M102 96 L54 96 M126 50 L134 60 M78 52 h16" fill="none" stroke="${A}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><rect x="20" y="124" width="164" height="6" rx="3" fill="${S}"/>`,
  hitchbox: `<rect x="30" y="54" width="120" height="50" rx="10" fill="${D}"/><path d="M38 64 H142" stroke="${L}" stroke-width="3" stroke-linecap="round"/><rect x="80" y="92" width="22" height="4" rx="2" fill="${A}"/><rect x="40" y="104" width="100" height="8" fill="${M}"/><rect x="138" y="108" width="50" height="10" fill="${M}"/><circle cx="184" cy="113" r="6" fill="${S}"/>`,
  awning: `<rect x="20" y="52" width="164" height="18" rx="9" fill="${D}"/><path d="M28 70 L176 70 L196 118 L8 118Z" fill="${A}" opacity=".9"/><path d="M28 70 L8 118 M102 70 L102 118 M176 70 L196 118" stroke="#c84d14" stroke-width="2"/><path d="M8 118 V136 M196 118 V136" stroke="${S}" stroke-width="3"/>`,
  bedrack: `<path d="M20 110 V58 H184 V110" fill="none" stroke="${D}" stroke-width="6"/><path d="M20 80 H184 M70 58 V110 M134 58 V110" stroke="${M}" stroke-width="4"/><path d="M14 58 H190" stroke="${A}" stroke-width="5" stroke-linecap="round"/><rect x="10" y="110" width="184" height="8" rx="3" fill="#0d1210"/>`,
  sup: `<path d="M14 92 Q100 70 190 86 Q100 104 14 92Z" fill="${A}"/><path d="M40 90 Q100 80 170 87" stroke="#fff" stroke-width="2" opacity=".6"/><path d="M120 40 L96 118" stroke="${D}" stroke-width="4" stroke-linecap="round"/><path d="M92 112 l8 16 l-14 -4z" fill="${D}"/>`
};
const art = (t, cls = '') => `<svg viewBox="0 0 200 150" class="${cls}" aria-hidden="true">${ART[t] || ART.box}</svg>`;

/* ================= STATE ================= */
let veh = store.get('veh', null); // {y,mk,md}
const vInfo = v => v ? { ...VEH[v.mk][v.md], label: `${v.y} ${v.mk} ${v.md}`, short: `${v.mk} ${v.md}` } : null;

function fitOf(p, v = veh) {
  if (!v) return { s: 'na', t: 'Add your vehicle to check fit' };
  const vi = vInfo(v);
  if (p.uni) return { s: 'ok', t: 'Universal fit' };
  if (p.fits) {
    const ok = p.fits.includes(v.mk + '|' + v.md) && (!p.yr || (v.y >= p.yr[0] && v.y <= p.yr[1]));
    return ok ? { s: 'ok', t: `Fits your ${vi.short}` } : { s: 'no', t: `Doesn't fit your ${vi.short}` };
  }
  if (p.truck) return vi.b === 'truck' ? { s: 'ok', t: `Fits your ${vi.short}` } : { s: 'no', t: 'For pickup trucks' };
  if (p.need === 'hitch') return { s: 'ok', t: 'Fits with a 2" hitch' };
  if (vi.b === 'truck') {
    if (p.t === 'tent' || p.t === 'awning') return { s: 'ok', t: 'Fits with a bed rack' };
    if (p.need === 'roof' || p.need === 'rack') return { s: 'no', t: 'Cab roof not recommended' };
  }
  if (p.need === 'roof') return { s: 'ok', t: `Fits your ${vi.short} (${ROOF[vi.r].toLowerCase()})` };
  if (p.need === 'rack') return { s: 'ok', t: `Fits your ${vi.short} with rack` };
  return { s: 'ok', t: `Fits your ${vi.short}` };
}

/* ================= HEADER ================= */
const hdr = $('#hdr');
const onScroll = () => {
  hdr.classList.toggle('is-stuck', scrollY > 40);
  $('#mbar').classList.toggle('is-on', scrollY > 600);
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

// rotating announcement
(() => {
  const s = $$('.announce__rot span'); let i = 0;
  setInterval(() => { s[i].classList.remove('is-on'); i = (i + 1) % s.length; s[i].classList.add('is-on'); }, 4200);
})();

// mega menu
const mega = $('.has-mega'), megaBtn = $('.nav__btn');
let megaT;
const openMega = o => { mega.classList.toggle('is-open', o); megaBtn.setAttribute('aria-expanded', o); };
megaBtn.addEventListener('click', () => openMega(!mega.classList.contains('is-open')));
mega.addEventListener('mouseenter', () => { if (innerWidth > 1080) { clearTimeout(megaT); openMega(true); } });
mega.addEventListener('mouseleave', () => { if (innerWidth > 1080) megaT = setTimeout(() => openMega(false), 160); });
$$('.mega a').forEach(a => a.addEventListener('click', () => { openMega(false); closeNav(); }));

// mobile nav
const nav = $('.nav');
const navClose = document.createElement('button');
navClose.className = 'ico navclose'; navClose.setAttribute('aria-label', 'Close menu'); navClose.innerHTML = ic('x', 22); navClose.hidden = true;
document.body.appendChild(navClose);
function closeNav() { nav.classList.remove('is-open'); navClose.hidden = true; document.body.style.overflow = ''; }
$('#burger').addEventListener('click', () => { nav.classList.add('is-open'); navClose.hidden = false; document.body.style.overflow = 'hidden'; });
navClose.addEventListener('click', closeNav);
$$('.nav > ul > li > a').forEach(a => a.addEventListener('click', closeNav));

/* ================= TOAST ================= */
let toastT;
function toast(msg) {
  const t = $('#toast'); t.innerHTML = ic('check', 16) + msg; t.classList.add('is-on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-on'), 2600);
}

/* ================= VEHICLE STAGE ================= */
const BODIES = {
  suv: { roof: 74, x0: 248, x1: 500, body: 'M52 222 L48 186 Q48 166 72 162 L168 150 L222 100 Q232 90 248 90 L500 90 Q520 90 528 106 L560 156 Q588 162 592 184 L594 222 Z', win: 'M236 148 L262 108 Q266 102 274 102 L360 102 L360 148 Z M370 102 L494 102 Q506 102 512 112 L534 148 L370 148 Z', w: [150, 490] },
  wagon: { roof: 92, x0: 268, x1: 500, body: 'M52 222 L48 192 Q48 174 72 170 L176 156 L244 112 Q254 106 268 106 L496 106 Q520 106 532 122 L566 164 Q590 170 592 188 L594 222 Z', win: 'M248 154 L276 120 Q280 116 288 116 L370 116 L370 154 Z M380 116 L494 116 Q506 116 514 126 L540 154 L380 154 Z', w: [150, 490] },
  sedan: { roof: 96, x0: 290, x1: 430, body: 'M52 222 L50 196 Q50 180 74 176 L180 164 L252 118 Q264 110 282 110 L420 110 Q440 110 456 124 L500 162 L580 170 Q594 174 594 192 L594 222 Z', win: 'M262 160 L290 126 Q294 120 302 120 L368 120 L368 160 Z M378 120 L420 120 Q436 120 448 132 L474 160 L378 160 Z', w: [150, 500] },
  truck: { roof: 72, x0: 230, x1: 350, bed: [376, 596, 132], body: 'M52 222 L48 186 Q48 166 72 162 L160 150 L212 98 Q222 88 238 88 L356 88 Q368 88 370 102 L374 148 L590 148 Q596 148 596 156 L596 222 Z', win: 'M224 144 L246 108 Q250 102 258 102 L300 102 L300 144 Z M308 102 L356 102 Q360 102 360 108 L362 144 L308 144 Z', w: [150, 510] }
};
function vehicleSVG(b) {
  const B = BODIES[b];
  const wheel = x => `<circle cx="${x}" cy="222" r="44" fill="#0b100e"/><circle cx="${x}" cy="222" r="34" fill="#0a0c0b" stroke="#2c3330" stroke-width="3"/><circle cx="${x}" cy="222" r="17" fill="#4b5551"/><circle cx="${x}" cy="222" r="5" fill="#1b2420"/>`;
  return `<path d="${B.body}" fill="url(#gBody)" stroke="#55635c" stroke-width="1.2"/>
    <path d="${B.win}" fill="url(#gGlass)" opacity=".95"/>
    <path d="M60 176 L84 176" stroke="#f4ead0" stroke-width="7" stroke-linecap="round"/>
    <path d="M590 ${b === 'truck' ? 160 : 168} L590 ${b === 'truck' ? 178 : 184}" stroke="#ff4a3d" stroke-width="5" stroke-linecap="round"/>
    <path d="M${B.w[0] + 60} ${b === 'sedan' ? 172 : 162} L${B.w[0] + 60} 214 M${B.w[1] - 120} ${b === 'sedan' ? 166 : 156} L${B.w[1] - 120} 214" stroke="#0e1311" stroke-width="2" opacity=".7"/>
    ${b === 'truck' ? '<path d="M376 148 L596 148" stroke="#6b7a73" stroke-width="2"/>' : ''}
    ${wheel(B.w[0])}${wheel(B.w[1])}`;
}
const ACCS = {
  car: [['rack', 'Roof rack'], ['box', 'Cargo box'], ['tent', 'Rooftop tent'], ['bike', 'Bike carrier']],
  truck: [['cap', 'GullWing cap'], ['bedrack', 'Bed rack'], ['tent', 'Rooftop tent'], ['tonneau', 'Tonneau']]
};
const ACC_INFO = {
  rack: 'Base rack · from $244 · Install $79*', box: 'Rent from $39/day · Install available', tent: 'Rent from $89/day · Install available', bike: 'From $189* · Install available',
  cap: 'Rent-to-own available · Install $199*', bedrack: 'From $749* · Install available', tonneau: 'From $1,499 · Install available'
};
function accSVG(b, a) {
  const B = BODIES[b], R = B.roof;
  const bars = (x0, x1, y) => `<rect x="${x0}" y="${y - 12}" width="10" height="14" rx="2" fill="#0d1210"/><rect x="${x1}" y="${y - 12}" width="10" height="14" rx="2" fill="#0d1210"/><rect x="${x0 - 6}" y="${y - 18}" width="22" height="7" rx="3" fill="#2a332f"/><rect x="${x1 - 6}" y="${y - 18}" width="22" height="7" rx="3" fill="#2a332f"/>`;
  if (b === 'truck') {
    const [bx0, bx1, by] = B.bed;
    if (a === 'cap') return `<g class="acc"><path d="M${bx0 + 2} ${by} L${bx0 + 2} ${R + 10} Q${bx0 + 2} ${R} ${bx0 + 14} ${R} L${bx1 - 20} ${R} Q${bx1 - 4} ${R} ${bx1 - 2} ${R + 16} L${bx1} ${by} Z" fill="url(#gBox)" stroke="#5d6b64"/><path d="M${bx0 + 20} ${R + 14} L${bx0 + 104} ${R + 14} L${bx0 + 104} ${by - 12} L${bx0 + 20} ${by - 12}Z" fill="#2b3633" stroke="#55635c"/><path d="M${bx0 + 114} ${R + 14} L${bx1 - 24} ${R + 14} L${bx1 - 18} ${by - 12} L${bx0 + 114} ${by - 12}Z" fill="#2b3633" stroke="#55635c"/><path d="M${bx0 + 20} ${R + 14} L${bx0 + 104} ${R + 14}" stroke="#f2621f" stroke-width="3"/></g>`;
    const rack = `<path d="M${bx0 + 6} ${by} V${R + 6} H${bx1 - 6} V${by} M${bx0 + 80} ${R + 6} V${by} M${bx1 - 80} ${R + 6} V${by}" fill="none" stroke="#2a332f" stroke-width="7"/><path d="M${bx0} ${R + 4} H${bx1}" stroke="#f2621f" stroke-width="4" stroke-linecap="round"/>`;
    if (a === 'bedrack') return `<g class="acc">${rack}</g>`;
    if (a === 'tent') return `<g class="acc">${rack}<path d="M${bx0 + 4} ${R - 2} L${bx1 - 4} ${R - 2} L${bx1 - 4} ${R - 22} L${bx0 + 4} ${R - 22} Z" fill="#1b2420"/><path d="M${bx0 + 4} ${R - 22} L${bx1 - 4} ${R - 22} L${bx0 + 24} ${R - 120} Z" fill="url(#gAcc)"/><path d="M${bx0 + 24} ${R - 120} L${bx1 - 4} ${R - 22}" stroke="#0d1210" stroke-width="5" stroke-linecap="round"/></g>`;
    if (a === 'tonneau') return `<g class="acc"><rect x="${bx0}" y="${by - 8}" width="${bx1 - bx0}" height="9" rx="3" fill="#0d1210"/><rect x="${bx1 - 34}" y="${by - 20}" width="30" height="14" rx="7" fill="#2a332f"/></g>`;
    return '';
  }
  const x0 = B.x0, x1 = B.x1, y = R + 16 - 16;
  const bar = bars(x0 + 10, x1 - 30, R);
  if (a === 'rack') return `<g class="acc">${bar}</g>`;
  if (a === 'box') return `<g class="acc">${bar}<path d="M${x0 - 14} ${R - 20} Q${x0 - 8} ${R - 58} ${x0 + 50} ${R - 62} L${x1 - 30} ${R - 64} Q${x1 + 6} ${R - 64} ${x1 + 10} ${R - 34} L${x1 + 10} ${R - 22} Q${x1 + 8} ${R - 16} ${x1 - 2} ${R - 16} L${x0} ${R - 16} Q${x0 - 14} ${R - 16} ${x0 - 14} ${R - 20}Z" fill="url(#gBox)" stroke="#5d6b64"/><path d="M${x0 + 4} ${R - 48} Q${x0 + 40} ${R - 58} ${x1 - 30} ${R - 58}" stroke="#76847d" stroke-width="2.5" fill="none" stroke-linecap="round"/><rect x="${(x0 + x1) / 2 - 16}" y="${R - 26}" width="32" height="4" rx="2" fill="#f2621f"/></g>`;
  if (a === 'tent') return `<g class="acc">${bar}<path d="M${x0 - 10} ${R - 18} L${x1 + 4} ${R - 18} L${x1 + 4} ${R - 36} L${x0 - 10} ${R - 36}Z" fill="#1b2420" stroke="#5d6b64"/><path d="M${x0 - 10} ${R - 36} L${x1 + 4} ${R - 36} L${x0 + 6} ${R - 138}Z" fill="url(#gAcc)"/><path d="M${x0 + 6} ${R - 138} L${x1 + 4} ${R - 36}" stroke="#0d1210" stroke-width="6" stroke-linecap="round"/><path d="M${x0 + 30} ${R - 36} L${x0 + 20} ${R - 80} L${x0 + 70} ${R - 36}" fill="#b8410f" opacity=".6"/><path d="M${x0 - 6} ${R - 18} L${x0 - 40} 222" stroke="#9aa39e" stroke-width="4"/><path d="M${x0 - 2} ${R - 18} L${x0 - 34} 222" stroke="#9aa39e" stroke-width="2"/></g>`;
  if (a === 'bike') { const cx = (x0 + x1) / 2; return `<g class="acc">${bar}<circle cx="${cx - 56}" cy="${R - 46}" r="28" fill="none" stroke="#1b2420" stroke-width="5"/><circle cx="${cx + 56}" cy="${R - 46}" r="28" fill="none" stroke="#1b2420" stroke-width="5"/><path d="M${cx - 56} ${R - 46} L${cx - 22} ${R - 88} L${cx + 34} ${R - 88} L${cx + 56} ${R - 46} M${cx - 22} ${R - 88} L${cx} ${R - 46} L${cx + 34} ${R - 88} M${cx} ${R - 46} L${cx - 56} ${R - 46} M${cx + 26} ${R - 100} L${cx + 36} ${R - 88} M${cx - 30} ${R - 96} h20" fill="none" stroke="#f2621f" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M${x0 - 2} ${R - 16} H${x1 + 2}" stroke="#2a332f" stroke-width="5"/></g>`; }
  return '';
}
let stageBody = 'suv', stageAcc = 'box';
function renderStage(animate = true) {
  const isTruck = stageBody === 'truck';
  const list = ACCS[isTruck ? 'truck' : 'car'];
  if (!list.find(a => a[0] === stageAcc)) stageAcc = list[0][0];
  $('#accBtns').innerHTML = list.map(([k, l]) => `<button data-acc="${k}" class="${k === stageAcc ? 'is-on' : ''}" aria-pressed="${k === stageAcc}">${l}</button>`).join('');
  $('#vehLayer').innerHTML = vehicleSVG(stageBody);
  $('#accLayer').innerHTML = accSVG(stageBody, stageAcc);
  const vi = vInfo(veh);
  $('#stageVeh').textContent = vi ? vi.label : 'Preview · ' + (stageBody === 'truck' ? 'Pickup truck' : 'Mid-size SUV');
  $('#stageRoof').textContent = vi ? (vi.b === 'truck' ? 'Truck bed' : ROOF[vi.r]) : (isTruck ? 'Truck bed' : 'Raised side rails');
  $('#stagePill span').textContent = (vi ? 'Fits · ' : '') + ACC_INFO[stageAcc];
  if (animate && window.gsap && !RM) {
    const g = $('#accLayer .acc');
    if (g) gsap.fromTo(g, { y: -70, opacity: 0 }, { y: 0, opacity: 1, duration: .8, ease: 'bounce.out' });
    gsap.fromTo('#stagePill', { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: .45, delay: .3 });
  }
}
$('#accBtns').addEventListener('click', e => { const b = e.target.closest('[data-acc]'); if (!b) return; stageAcc = b.dataset.acc; renderStage(); });

/* ================= FITMENT FINDER ================= */
const fY = $('#fYear'), fMk = $('#fMake'), fMd = $('#fModel'), fGo = $('#fitGo');
const fillYears = sel => { sel.innerHTML = '<option value="">Year</option>' + YEARS.map(y => `<option>${y}</option>`).join(''); };
const fillMakes = (sel, on) => { sel.innerHTML = '<option value="">Make</option>' + Object.keys(VEH).map(m => `<option>${m}</option>`).join(''); sel.disabled = !on; };
const fillModels = (sel, mk) => { sel.innerHTML = '<option value="">Model</option>' + (mk ? Object.keys(VEH[mk]).map(m => `<option>${m}</option>`).join('') : ''); sel.disabled = !mk; };
fillYears(fY); fillMakes(fMk, false); fillModels(fMd, null);
fY.addEventListener('change', () => { fMk.disabled = !fY.value; if (fY.value && !fMk.value) fMk.focus(); sync(); });
fMk.addEventListener('change', () => { fillModels(fMd, fMk.value); if (fMk.value) fMd.focus(); sync(); });
fMd.addEventListener('change', () => { sync(); if (fMd.value) previewBody(); });
function sync() { fGo.disabled = !(fY.value && fMk.value && fMd.value); }
function previewBody() { const b = VEH[fMk.value][fMd.value].b; if (b !== stageBody) { stageBody = b; renderStage(); } }
$('#fitForm').addEventListener('submit', e => { e.preventDefault(); setVeh({ y: +fY.value, mk: fMk.value, md: fMd.value }, true); });
$$('[data-quick]').forEach(b => b.addEventListener('click', () => {
  const [y, mk, md] = b.dataset.quick.split('|');
  fY.value = y; fMk.disabled = false; fMk.value = mk; fillModels(fMd, mk); fMd.value = md; sync();
  setVeh({ y: +y, mk, md }, true);
}));
// tabs
$$('.finder__tabs button').forEach(b => b.addEventListener('click', () => {
  $$('.finder__tabs button').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-selected', x === b); });
  $$('.finder__pane').forEach(p => p.classList.toggle('is-on', p.dataset.pane === b.dataset.tab));
  if (b.dataset.tab === 'part') $('#partInput').focus();
}));
// part number search
const searchP = q => {
  q = q.trim().toLowerCase(); if (!q) return [];
  return P.filter(p => (p.n + ' ' + p.sku + ' ' + p.br + ' ' + p.t).toLowerCase().includes(q));
};
const presHTML = (p, q = '') => {
  const hl = s => q ? s.replace(new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>') : s;
  return `<div class="pres"><span class="pres__art">${art(p.t)}</span><span class="pres__t"><b>${hl(p.n)}</b><code>${hl(p.sku)} · ${p.stock}</code></span><span class="pres__p">${money(p.p)}</span><button class="addmini" data-add="${p.id}" aria-label="Add ${p.n} to cart">${ic('plus', 16)}</button></div>`;
};
function partSearch() {
  const q = $('#partInput').value, r = searchP(q).slice(0, 4);
  $('#partRes').innerHTML = q.trim() ? (r.length ? r.map(p => presHTML(p, q.trim())).join('') : `<div class="pres"><span class="pres__t"><b>No exact match for "${q.replace(/</g, '')}"</b><code>Send us the part # and we'll source it — reply within 24h</code></span></div>`) : '';
}
$('#partInput').addEventListener('input', partSearch);
$('#partForm').addEventListener('submit', e => { e.preventDefault(); partSearch(); });

function setVeh(v, fromHero = false) {
  veh = v; store.set('veh', v);
  const vi = vInfo(v);
  if (vi) { stageBody = vi.b; }
  renderStage();
  renderGarage(); renderFitRes(fromHero); renderBest(); renderBook(); renderCart(); renderBuilderVeh(); syncGW();
  if (v) toast(`Saved: ${vi.label}. Showing gear that fits.`);
}
function renderGarage() {
  const vi = vInfo(veh);
  $('#garageLabel').textContent = vi ? vi.label : 'Add vehicle';
  $('#garageBtn').classList.toggle('has-veh', !!vi);
  $('#mbarLbl').textContent = vi ? vi.label : 'Add your vehicle';
  $('#mbarVeh').classList.toggle('has-veh', !!vi);
  const fo = $('#fitOnly'); fo.disabled = !vi; if (!vi) fo.checked = false;
  $('#fitOnlyLbl').textContent = vi ? `Only show what fits my ${vi.short}` : 'Only show what fits my vehicle';
}
function renderFitRes(scroll) {
  const box = $('#fitRes'), vi = vInfo(veh);
  if (!vi) { box.hidden = true; return; }
  const n = P.filter(p => fitOf(p).s === 'ok').length;
  const links = vi.b === 'truck'
    ? `<a href="#gullwing">Truck caps</a><a href="#best" data-f="truck">Bed racks & tonneaus</a><a href="#install">Book install</a>`
    : `<a href="#builder">Build my rack</a><a href="#best" data-f="box">Cargo boxes</a><a href="#rent">Rent a box or tent</a>`;
  box.innerHTML = `<span class="fitres__ic">${ic('check', 20)}</span><div class="fitres__t"><b>${n} products fit your ${vi.label}</b><span>${BODY[vi.b]} · ${vi.b === 'truck' ? 'Truck bed' : ROOF[vi.r]} · <button class="link" style="font-size:13px;color:inherit;text-decoration:underline" id="changeVeh">Change</button></span></div><div class="fitres__links">${links}</div>`;
  box.hidden = false;
  $('#changeVeh').addEventListener('click', openVmod);
  $$('[data-f]', box).forEach(a => a.addEventListener('click', () => setFilter(a.dataset.f)));
  if (window.gsap && !RM) gsap.fromTo(box, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: .5 });
}

/* vehicle modal */
const vmod = $('#vmod'), mY = $('#mYear'), mMk = $('#mMake'), mMd = $('#mModel');
fillYears(mY); fillMakes(mMk, true); fillModels(mMd, null);
mMk.addEventListener('change', () => fillModels(mMd, mMk.value));
function openVmod() {
  if (veh) { mY.value = veh.y; mMk.value = veh.mk; fillModels(mMd, veh.mk); mMd.value = veh.md; }
  $('#mClear').hidden = !veh; vmod.hidden = false; setTimeout(() => mY.focus(), 50);
}
const closeVmod = () => { vmod.hidden = true; };
$('#garageBtn').addEventListener('click', openVmod);
$('#mbarVeh').addEventListener('click', openVmod);
$('#vmodClose').addEventListener('click', closeVmod);
vmod.addEventListener('click', e => { if (e.target === vmod) closeVmod(); });
$('#mSave').addEventListener('click', () => {
  if (!(mY.value && mMk.value && mMd.value)) { toast('Pick year, make and model'); return; }
  const v = { y: +mY.value, mk: mMk.value, md: mMd.value };
  fY.value = v.y; fMk.disabled = false; fMk.value = v.mk; fillModels(fMd, v.mk); fMd.value = v.md; sync();
  closeVmod(); setVeh(v);
});
$('#mClear').addEventListener('click', () => { closeVmod(); setVeh(null); toast('Vehicle removed'); });

/* ================= SEARCH OVERLAY ================= */
const srch = $('#srch'), srchIn = $('#srchIn');
function renderSrch() {
  const q = srchIn.value.trim();
  if (!q) {
    $('#srchBody').innerHTML = `<h5>Popular searches</h5><div class="srch__chips">${['cargo box', 'rooftop tent', 'Maverick cap', 'AO-EV450', 'roof rack', 'light bar', 'basket'].map(s => `<button data-q="${s}">${s}</button>`).join('')}</div><h5>Trending now</h5><div class="srch__res">${['ev', 'cc', 'gwm'].map(i => presHTML(byId(i))).join('')}</div>`;
  } else {
    const r = searchP(q);
    $('#srchBody').innerHTML = r.length ? `<h5>${r.length} result${r.length > 1 ? 's' : ''}${veh ? ' · fit checked for ' + vInfo(veh).short : ''}</h5><div class="srch__res">${r.map(p => presHTML(p, q)).join('')}</div>` : `<h5>No results</h5><p class="muted">Try a product type, brand or part number — or <a href="#visit" style="text-decoration:underline">ask our team</a>.</p>`;
  }
}
const openSrch = () => { srch.hidden = false; renderSrch(); setTimeout(() => srchIn.focus(), 30); document.body.style.overflow = 'hidden'; };
const closeSrch = () => { srch.hidden = true; document.body.style.overflow = ''; };
$('#openSearch').addEventListener('click', openSrch);
$('#srchClose').addEventListener('click', closeSrch);
srch.addEventListener('click', e => { if (e.target === srch) closeSrch(); const c = e.target.closest('[data-q]'); if (c) { srchIn.value = c.dataset.q; renderSrch(); } });
srchIn.addEventListener('input', renderSrch);
addEventListener('keydown', e => {
  if (e.key === '/' && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); openSrch(); }
  if (e.key === 'Escape') { closeSrch(); closeVmod(); closeCart(); openMega(false); closeNav(); }
});

/* ================= RACK BUILDER ================= */
const ROOF_ART = {
  naked: `<rect x="30" y="40" width="140" height="20" rx="10" fill="#cfc8b8"/><path d="M40 40 Q100 22 160 40" fill="none" stroke="#1b2420" stroke-width="4"/>`,
  raised: `<rect x="30" y="40" width="140" height="20" rx="10" fill="#cfc8b8"/><path d="M40 38 Q100 20 160 38" fill="none" stroke="#1b2420" stroke-width="4"/><path d="M48 30 H152" stroke="#f2621f" stroke-width="5" stroke-linecap="round"/><path d="M58 30 V38 M142 30 V38" stroke="#f2621f" stroke-width="4"/>`,
  flush: `<rect x="30" y="40" width="140" height="20" rx="10" fill="#cfc8b8"/><path d="M40 38 Q100 20 160 38" fill="none" stroke="#1b2420" stroke-width="4"/><path d="M50 33 Q100 22 150 33" fill="none" stroke="#f2621f" stroke-width="5" stroke-linecap="round"/>`,
  fixed: `<rect x="30" y="40" width="140" height="20" rx="10" fill="#cfc8b8"/><path d="M40 38 Q100 20 160 38" fill="none" stroke="#1b2420" stroke-width="4"/><g fill="#f2621f"><circle cx="66" cy="31" r="4"/><circle cx="134" cy="31" r="4"/></g>`
};
const roofSVG = k => `<svg viewBox="0 0 200 70" aria-hidden="true">${ROOF_ART[k]}</svg>`;
const ROOF_TXT = { naked: 'Smooth roof, nothing on top.', raised: 'Rails with a gap underneath.', flush: 'Rails sit tight to the roof.', fixed: 'Hidden mount points under covers.' };
$('#roofOpts').innerHTML = Object.keys(ROOF_ART).map(k => `<button class="roof" data-roof="${k}">${roofSVG(k)}<b>${ROOF[k]}</b><small>${ROOF_TXT[k]}</small></button>`).join('');
const CARRY = [['box', 'Cargo box', 'Luggage & camping'], ['tent', 'Rooftop tent', 'Sleep on the roof'], ['bike', 'Bikes', 'Up to 4 bikes'], ['basket', 'Basket', 'Bulky & wet gear'], ['rack', 'Just the rack', 'Add later'], ['sup', 'Paddleboard / kayak', 'Watersport']];
$('#carryOpts').innerHTML = CARRY.map(([k, l, s]) => `<button data-carry="${k}">${art(k)}<span>${l}</span><small>${s}</small></button>`).join('');
let bRoof = null, bCarry = null;
function bGo(n) {
  $$('.bstep').forEach(s => s.classList.toggle('is-on', +s.dataset.step === n));
  $$('#bSteps li').forEach((l, i) => { l.classList.toggle('is-on', i + 1 === n); l.classList.toggle('is-done', i + 1 < n); });
}
$('#roofOpts').addEventListener('click', e => { const b = e.target.closest('[data-roof]'); if (!b) return; bRoof = b.dataset.roof; bGo(2); });
$('#carryOpts').addEventListener('click', e => { const b = e.target.closest('[data-carry]'); if (!b) return; bCarry = b.dataset.carry; renderSys(); bGo(3); });
$$('[data-back]').forEach(b => b.addEventListener('click', () => bGo(+b.dataset.back)));
function sysItems() {
  const items = [{ id: 'ab', v: 'Variant: ' + ROOF[bRoof] }];
  if (bRoof !== 'naked') items.push({ id: 'fk', v: 'Matched to your ' + ROOF[bRoof].toLowerCase() });
  const add = { box: 'ev', tent: 'cc', bike: 'bike', basket: 'ore', sup: null, rack: null }[bCarry];
  if (add) items.push({ id: add });
  if (bCarry === 'box') items.push({ id: 'lock', opt: 1 });
  if (bCarry === 'sup') items.push({ id: 'alloy', v: 'Doubles as a board carrier' });
  return items;
}
function renderSys() {
  const items = sysItems();
  $('#sysOut').innerHTML = `<p class="sys__veh">${ic('car', 16)}<span>${veh ? 'For your <b>' + vInfo(veh).label + '</b>' : '<b>Tip:</b> add your vehicle at the top for exact fit kits'}</span></p>
  <div class="sys__list">${items.map(it => { const p = byId(it.id); return `<label class="sysi"><input type="checkbox" ${it.opt ? '' : 'checked'} data-sys="${p.id}"><span class="sysi__art">${art(p.t)}</span><span class="sysi__t"><b>${p.n}</b><small>${it.v || p.stock}</small></span><span class="sysi__p">${money(p.p)}${p.w ? `<s>${money(p.w)}</s>` : ''}</span></label>`; }).join('')}
  <label class="sysi"><input type="checkbox" checked data-sysinst><span class="sysi__art" style="display:grid;place-items:center;color:var(--acc2)">${ic('wrench', 26)}</span><span class="sysi__t"><b>Professional installation</b><small>Burnaby bay · we confirm fit before you arrive</small></span><span class="sysi__p">${money(sysInst())}*</span></label></div>
  <div class="sys__tot"><div><small class="muted" style="font-size:13px">System total</small><br><b id="sysTot"></b></div><span id="sysSave"></span></div>
  <div class="sys__ctas"><button class="btn btn--accent" id="sysAdd">Add system to cart ${ic('arrow', 18)}</button><a class="btn btn--line-dark" href="#rent">Rent instead</a></div>`;
  calcSys();
  $('#sysOut').addEventListener('change', calcSys);
}
function sysInst() { return sysItems().reduce((s, it) => s + (byId(it.id).inst || 0), 0); }
function calcSys() {
  let t = 0, w = 0;
  $$('[data-sys]').forEach(c => { if (c.checked) { const p = byId(c.dataset.sys); t += p.p; w += (p.w || p.p) - p.p; } });
  const inst = $('[data-sysinst]')?.checked ? sysInst() : 0;
  $('#sysTot').textContent = money(t + inst);
  $('#sysSave').textContent = w ? `You save ${money(w)}` : '';
}
document.addEventListener('click', e => {
  if (e.target.closest('#sysAdd')) {
    const inst = $('[data-sysinst]').checked;
    $$('[data-sys]').forEach(c => { if (c.checked) addToCart(c.dataset.sys, { inst: inst && !!byId(c.dataset.sys).inst, quiet: true }); });
    openCart(); toast('Roof system added to cart');
  }
});
function renderBuilderVeh() { if (veh && vInfo(veh).r && !bRoof) { /* pre-highlight roof */ $$('.roof').forEach(r => r.style.borderColor = r.dataset.roof === vInfo(veh).r ? 'var(--ok)' : ''); } if ($('.bstep[data-step="3"]').classList.contains('is-on')) renderSys(); }

/* ================= BEST SELLERS ================= */
let bestF = 'all';
function card(p) {
  const f = fitOf(p);
  const fitCls = f.s === 'ok' ? 'ok' : f.s === 'no' ? 'no' : 'na';
  const fitIc = f.s === 'ok' ? ic('check', 14) : f.s === 'no' ? ic('x', 14) : ic('car', 14);
  const sale = p.w ? Math.round((1 - p.p / p.w) * 100) : 0;
  return `<article class="pc" data-c="${p.c}" data-id="${p.id}">
    <div class="pc__img">${art(p.t)}<div class="pc__tags">${sale ? `<span class="tag tag--sale">-${sale}%</span>` : ''}${p.rent ? `<span class="tag tag--rent">Rent $${p.rent}/day</span>` : ''}${p.ph ? '<span class="tag">Placeholder</span>' : ''}</div>
      <div class="pc__fit ${fitCls}">${fitIc}${f.t}</div></div>
    <div class="pc__body">
      <span class="pc__brand">${p.br} · <span style="letter-spacing:0">${p.sku}</span></span>
      <h3 class="pc__t">${p.n}</h3>
      <div class="pc__rate"><span class="stars">${ic('star')}${ic('star')}${ic('star')}${ic('star')}${ic('star')}</span>${p.r} (${p.rc})</div>
      <div class="pc__meta"><span><i class="${p.lo ? 'lo' : ''}"></i>${p.stock}</span>${p.inst ? `<span>${ic('wrench', 13)}Install $${p.inst}*</span>` : ''}</div>
      <div class="pc__row"><div class="pc__price"><b>${money(p.p)}</b>${p.w ? `<s>${money(p.w)}</s>` : ''}<small>or 4 × ${money(p.p / 4)}</small></div><button class="addbtn" data-add="${p.id}" aria-label="Add ${p.n} to cart">${ic('plus', 16)}Add</button></div>
    </div></article>`;
}
function renderBest() {
  const onlyFit = $('#fitOnly').checked;
  let list = BEST.map(byId).filter(p => bestF === 'all' || p.c === bestF);
  if (onlyFit) list = list.filter(p => fitOf(p).s === 'ok');
  if (veh) list.sort((a, b) => (fitOf(b).s === 'ok') - (fitOf(a).s === 'ok'));
  $('#bestRail').innerHTML = list.length ? list.map(card).join('') : `<div class="empty">Nothing in this category fits your vehicle yet — <a href="#visit" style="text-decoration:underline">ask our team</a> about custom options.</div>`;
  $('#bestRail').scrollLeft = 0; railBar();
}
function setFilter(f) { bestF = f; $$('#bestFilter button').forEach(b => b.classList.toggle('is-on', b.dataset.f === f)); renderBest(); }
$('#bestFilter').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) setFilter(b.dataset.f); });
$('#fitOnly').addEventListener('change', renderBest);
const rail = $('#bestRail');
function railBar() { const m = rail.scrollWidth - rail.clientWidth; const w = Math.max(12, rail.clientWidth / rail.scrollWidth * 100); $('#railBar').style.width = w + '%'; $('#railBar').style.transform = `translateX(${m > 0 ? (rail.scrollLeft / m) * (100 / w * 100 - 100) : 0}%)`; }
rail.addEventListener('scroll', railBar, { passive: true }); addEventListener('resize', railBar);
$$('[data-rail]').forEach(b => b.addEventListener('click', () => rail.scrollBy({ left: rail.clientWidth * .8 * +b.dataset.rail, behavior: 'smooth' })));
// category tiles → filter
$$('.cat[data-cat]').forEach(a => a.addEventListener('click', () => { const m = { box: 'box', tent: 'tent', sport: 'rack' }[a.dataset.cat]; if (m) setFilter(m); }));

/* ================= COMPARE ================= */
const CMP = [
  { id: 'cmp', need: 's', cap: '330 L', len: '160 cm', ski: 'Up to 150 cm', open: 'Passenger side', load: '50 kg', mount: 'Quick-clamp', fam: 2, inst: '10 min' },
  { id: 'ev', need: 'm', cap: '450 L', len: '190 cm', ski: 'Up to 180 cm', open: 'Dual-side', load: '75 kg', mount: 'Quick-clamp + T-slot', fam: 4, inst: '10 min' },
  { id: 'alp', need: 'l', cap: '520 L', len: '225 cm', ski: 'Up to 215 cm', open: 'Dual-side', load: '75 kg', mount: 'Quick-clamp + T-slot', fam: 5, inst: '12 min' }
];
const ROWS = [['cap', 'Capacity'], ['ski', 'Skis / boards'], ['open', 'Opens from'], ['load', 'Max load'], ['fam', 'Fits a family of'], ['rent', 'Rent it first'], ['inst', 'Mount time']];
function renderCmp(need = 'm') {
  const lbl = `<div class="cmp__lbls"><div class="cmp__c cmp__c--lbl cmp__h">Model</div>${ROWS.map(r => `<div class="cmp__c cmp__c--lbl">${r[1]}</div>`).join('')}<div class="cmp__c cmp__c--lbl cmp__ft"></div></div>`;
  const cols = CMP.map(c => {
    const p = byId(c.id);
    const v = k => k === 'fam' ? `${c.fam} <span class="bar5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= c.fam ? 'on' : ''}"></i>`).join('')}</span>` : k === 'rent' ? (p.rent ? `<span class="yes">${ic('check', 14)}$${p.rent}/day</span>` : '<span class="no">—</span>') : c[k];
    return `<div class="cmp__col ${c.need === need ? 'is-pick' : ''}"><div class="cmp__c cmp__h"><span class="cmp__pick">Best for you</span><span class="pres__art">${art('box')}</span><b>${p.n}</b><span class="pc__price"><b>${money(p.p)}</b>${p.w ? `<s>${money(p.w)}</s>` : ''}</span></div>
      ${ROWS.map(r => `<div class="cmp__c" data-l="${r[1]}">${v(r[0])}</div>`).join('')}
      <div class="cmp__ft"><button class="btn ${c.need === need ? 'btn--accent' : 'btn--dark'}" data-add="${p.id}">Add to cart</button>${p.rent ? '<a class="link" href="#rent">or rent it first</a>' : ''}</div></div>`;
  }).join('');
  $('#cmp').innerHTML = lbl + cols;
}
renderCmp();
$('#sizer').addEventListener('click', e => {
  const b = e.target.closest('[data-need]'); if (!b) return;
  $$('#sizer button').forEach(x => x.classList.toggle('is-on', x === b)); renderCmp(b.dataset.need);
  if (innerWidth < 760) { const pick = $('.cmp__col.is-pick'); $('#cmp').scrollTo({ left: pick.offsetLeft - 16, behavior: 'smooth' }); }
});

/* ================= GULLWING ================= */
const TRUCKS = [
  ['Ford|Maverick', 'Ford Maverick · 4.5 ft bed', 'gwm'],
  ['Chevrolet|Silverado 1500', 'Chevrolet Silverado 1500 (2014–18) · 5.8 / 6.6 ft', 'gws'],
  ['GMC|Sierra 1500', 'GMC Sierra 1500 (2014–18) · 5.8 / 6.6 ft', 'gwsi'],
  ['Chevrolet|Colorado', 'Chevrolet Colorado (2015–22) · 5 / 6 ft', 'gwc'],
  ['Ford|F-150', 'Ford F-150 · 5.5 / 6.5 ft', null],
  ['Toyota|Tacoma', 'Toyota Tacoma · 5 / 6 ft', null],
  ['Toyota|Tundra', 'Toyota Tundra · 5.5 / 6.5 ft', null],
  ['Ram|1500', 'Ram 1500 · 5.7 / 6.4 ft', null],
  ['Nissan|Frontier', 'Nissan Frontier · 5 / 6 ft', null],
  ['Ford|Ranger', 'Ford Ranger · 5 / 6 ft', null]
];
const gwT = $('#gwTruck');
gwT.innerHTML = TRUCKS.map(([k, l]) => `<option value="${k}">${l}</option>`).join('');
function renderGW() {
  const t = TRUCKS.find(x => x[0] === gwT.value), p = t[2] && byId(t[2]);
  $('#gwRes').innerHTML = p
    ? `<div><b>${p.n.replace('GullWing Aluminum Truck Cap — ', 'GullWing cap · ')}</b><small>${p.stock} · Install $${p.inst}* · Rent-to-own available</small></div><div class="pc__price"><b>${money(p.p)}</b><s>${money(p.w)}</s></div><button class="btn btn--accent" data-add="${p.id}">Add to cart ${ic('arrow', 18)}</button>`
    : `<div><b>Custom fit for your ${t[1].split(' · ')[0]}</b><small>Get a quote with exact bed measurements — reply within 24h</small></div><a class="btn btn--accent" href="#visit">Get a custom quote ${ic('arrow', 18)}</a>`;
}
gwT.addEventListener('change', renderGW);
function syncGW() { if (veh && vInfo(veh).b === 'truck') { const k = veh.mk + '|' + veh.md; if (TRUCKS.find(t => t[0] === k)) { gwT.value = k; renderGW(); } } }
renderGW();
let capStyle = 'molle';
function capSVG(st) {
  const side = st === 'molle'
    ? `<g fill="#0d1210">${Array.from({ length: 6 }, (_, r) => Array.from({ length: 14 }, (_, c) => `<rect x="${352 + c * 12}" y="${92 + r * 11}" width="7" height="4" rx="2"/>`).join('')).join('')}</g>`
    : st === 'slide' ? `<rect x="352" y="90" width="168" height="54" rx="8" fill="#2b3b39" stroke="#76847d"/><path d="M436 90 V144" stroke="#76847d" stroke-width="2"/><path d="M360 98 L420 98" stroke="#9fb4b0" stroke-width="2" opacity=".5"/>`
    : `<path d="M352 98 H520" stroke="#55635c" stroke-width="1.5"/><path d="M352 136 H520" stroke="#55635c" stroke-width="1.5"/>`;
  return `<defs><linearGradient id="cb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b5752"/><stop offset="1" stop-color="#1a211e"/></linearGradient><linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e5dc"/><stop offset="1" stop-color="#b9b3a6"/></linearGradient></defs>
  <ellipse cx="320" cy="232" rx="290" ry="12" fill="#000" opacity=".45"/>
  <path d="M40 210 L36 176 Q36 156 60 152 L146 140 L196 92 Q206 82 222 82 L322 82 Q334 82 336 96 L340 148 L596 148 Q602 148 602 156 L602 210Z" fill="url(#tb)"/>
  <path d="M210 138 L230 102 Q234 96 242 96 L280 96 L280 138Z M288 96 L322 96 Q326 96 326 102 L328 138 L288 138Z" fill="#2b3b39"/>
  <g class="capbody"><path d="M342 148 L342 84 Q342 70 356 70 L566 68 Q590 68 596 88 L600 148Z" fill="url(#cb)" stroke="#76847d"/>
  <g class="capdoor" style="transform-origin:436px 82px">${side}<rect x="346" y="84" width="180" height="62" rx="6" fill="none" stroke="#f2621f" stroke-width="2" stroke-dasharray="${st === 'aero' ? '0' : '6 4'}"/></g>
  <path d="M350 76 H560" stroke="#f2621f" stroke-width="3" stroke-linecap="round"/><text x="540" y="140" font-family="Archivo,sans-serif" font-weight="800" font-size="11" fill="#9aa39e" letter-spacing="1">GULLWING</text></g>
  <circle cx="140" cy="210" r="38" fill="#0b100e"/><circle cx="140" cy="210" r="30" fill="#111" stroke="#333" stroke-width="3"/><circle cx="140" cy="210" r="14" fill="#555"/>
  <circle cx="500" cy="210" r="38" fill="#0b100e"/><circle cx="500" cy="210" r="30" fill="#111" stroke="#333" stroke-width="3"/><circle cx="500" cy="210" r="14" fill="#555"/>`;
}
function renderCap(anim = true) {
  $('#capSvg').innerHTML = capSVG(capStyle);
  if (anim && window.gsap && !RM) {
    const tl = gsap.timeline();
    tl.fromTo('#capSvg .capbody', { y: -40, opacity: 0 }, { y: 0, opacity: 1, duration: .6, ease: 'power3.out' })
      .to('#capSvg .capdoor', { rotateX: 0, y: -46, scaleY: .25, duration: .6, ease: 'power2.inOut' }, '+=.2')
      .to('#capSvg .capdoor', { y: 0, scaleY: 1, duration: .6, ease: 'power2.inOut' }, '+=.5');
  }
}
$('#gwStyles').addEventListener('click', e => { const b = e.target.closest('[data-style]'); if (!b) return; capStyle = b.dataset.style; $$('.gws').forEach(x => x.classList.toggle('is-on', x === b)); renderCap(); });
$('#gwBuild').addEventListener('click', e => { e.preventDefault(); toast('Opens the GullWing configurator with ' + gwT.options[gwT.selectedIndex].text.split(' · ')[0]); });

/* ================= RENTALS ================= */
const RENT = [['pbox', 'Premium cargo box', 39, 'box'], ['ebox', 'Essential cargo box', 29, 'box'], ['ptent', 'Premium rooftop tent', 89, 'tent'], ['etent', 'Essential rooftop tent', 69, 'tent'], ['hbox', 'Hitch cargo box', 29, 'hitchbox'], ['sup', 'Paddleboard', 35, 'sup']];
let rSel = 'pbox';
$('#rGear').innerHTML = RENT.map(([k, l, p, t]) => `<button class="rg ${k === rSel ? 'is-on' : ''}" data-r="${k}">${art(t)}<b>${l}</b><small>from $${p}/day*</small></button>`).join('');
const iso = d => d.toISOString().slice(0, 10);
const today = new Date(); const fri = new Date(today); fri.setDate(today.getDate() + ((5 - today.getDay() + 7) % 7 || 7)); const sun = new Date(fri); sun.setDate(fri.getDate() + 2);
$('#rFrom').value = iso(fri); $('#rTo').value = iso(sun); $('#rFrom').min = $('#rTo').min = iso(today);
function renderRent() {
  const r = RENT.find(x => x[0] === rSel);
  let d = Math.round((new Date($('#rTo').value) - new Date($('#rFrom').value)) / 864e5); if (!(d > 0)) d = 1;
  const total = r[2] * d * (d >= 7 ? .8 : 1);
  $('#rSum').innerHTML = `<div><span>${r[1]} · ${d} day${d > 1 ? 's' : ''}${d >= 7 ? ' · 20% weekly rate' : ''}</span><br><span class="avail"><i></i>Available for these dates</span></div><b>${money0(total)}</b>`;
}
$('#rGear').addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (!b) return; rSel = b.dataset.r; $$('.rg').forEach(x => x.classList.toggle('is-on', x === b)); renderRent(); });
$('#rFrom').addEventListener('change', () => { if ($('#rTo').value <= $('#rFrom').value) { const t = new Date($('#rFrom').value); t.setDate(t.getDate() + 2); $('#rTo').value = iso(t); } $('#rTo').min = $('#rFrom').value; renderRent(); });
$('#rTo').addEventListener('change', renderRent);
$('#rBook').addEventListener('click', () => toast('Hands off to the rental booking system (FareHarbor) with dates pre-filled'));
renderRent();

/* ================= INSTALL BOOKING ================= */
let bDay = null, bSlot = null;
const SLOTS = ['9:00', '10:30', '12:00', '1:30', '3:00', '4:30', '6:00', '7:30'];
function renderBook() {
  const vi = vInfo(veh), bv = $('#bookVeh');
  bv.classList.toggle('ok', !!vi);
  bv.innerHTML = vi ? `${ic('check', 16)}<span>Parts prepped for your ${vi.label}</span>` : `${ic('car', 16)}<span>Add your vehicle above so we prep the right parts.</span>`;
}
function renderDays() {
  const out = []; const d = new Date(); let n = 0;
  while (out.length < 5) { d.setDate(d.getDate() + 1); if (d.getDay() === 0) continue; n++; out.push({ k: iso(d), dw: d.toLocaleDateString('en-CA', { weekday: 'short' }), dd: d.getDate(), left: [2, 5, 1, 6, 4][out.length] }); }
  $('#bookDays').innerHTML = out.map(o => `<button class="bday ${o.k === bDay ? 'is-on' : ''}" data-day="${o.k}"><small>${o.dw}</small><b>${o.dd}</b><em class="${o.left <= 2 ? 'lo' : ''}">${o.left} left</em></button>`).join('');
}
function renderSlots() {
  const seed = bDay ? +bDay.slice(-2) : 0;
  $('#bookSlots').innerHTML = SLOTS.slice(0, 8).map((s, i) => { const off = ((i * 7 + seed) % 5 === 0); return `<button class="bslot ${s === bSlot ? 'is-on' : ''}" data-slot="${s}" ${!bDay || off ? 'disabled' : ''}>${s}${+s.split(':')[0] < 8 ? ' pm' : ' am'}</button>`; }).join('');
  const go = $('#bookGo'); go.disabled = !(bDay && bSlot);
  go.innerHTML = bDay && bSlot ? `Book ${new Date(bDay + 'T12:00').toLocaleDateString('en-CA', { weekday: 'short', month: 'short', day: 'numeric' })} at ${bSlot} ${ic('arrow', 18)}` : bDay ? 'Choose a time' : 'Choose a day';
}
$('#bookDays').addEventListener('click', e => { const b = e.target.closest('[data-day]'); if (!b) return; bDay = b.dataset.day; bSlot = null; renderDays(); renderSlots(); });
$('#bookSlots').addEventListener('click', e => { const b = e.target.closest('[data-slot]'); if (!b || b.disabled) return; bSlot = b.dataset.slot; renderSlots(); });
$('#bookMode').addEventListener('click', e => { const b = e.target.closest('[data-mode]'); if (!b) return; $$('#bookMode button').forEach(x => x.classList.toggle('is-on', x === b)); toast(b.dataset.mode === 'onsite' ? 'Onsite Pro: we come to your driveway (Metro Vancouver)' : 'Install in our Burnaby bay'); });
$('#bookGo').addEventListener('click', () => toast('Booking request sent — confirmation by email & text'));
bDay = null; renderBook(); renderDays(); bDay = $('#bookDays .bday')?.dataset.day; renderDays(); renderSlots();

/* ================= REVIEWS ================= */
const RV = [
  { k: 'install', q: 'Booked the install online and the rack and Everest box were on my RAV4 in under an hour. They even showed me how to set the clamps.', n: 'Priya S.', v: '2022 Toyota RAV4' },
  { k: 'fit', q: 'Super knowledgeable, friendly, and never pushed me into buying something I didn\'t need.', n: 'Google review', v: 'Truck cap customer', real: 1 },
  { k: 'rent', q: 'Rented the rooftop tent for a Tofino weekend and bought one a month later. Easiest decision we made all year.', n: 'Jenna L.', v: '2019 Toyota 4Runner' },
  { k: 'cap', q: 'The GullWing cap on my Maverick looks factory. Side doors that open from the ground are a game changer for getting gear out.', n: 'Dave R.', v: '2023 Ford Maverick' },
  { k: 'fit', q: 'Wasn\'t sure if my Outback\'s rails would work. Sent a photo and had the exact parts list the same day.', n: 'Mark D.', v: '2021 Subaru Outback' },
  { k: 'install', q: 'They installed our canopy and double-checked every clamp before we left. Fair price and a quick turnaround.', n: 'Sam K.', v: '2017 Chevrolet Silverado' },
  { k: 'rent', q: 'The hitch cargo box rental saved our family road trip to the Okanagan. Pickup took ten minutes.', n: 'Andrea M.', v: '2018 Honda Pilot' },
  { k: 'cap', q: 'Compared caps for weeks. Seeing the MOLLE panels in the showroom sold me — built for real overland use.', n: 'Chris T.', v: '2020 Chevrolet Colorado' }
];
function renderRv(k = 'all') {
  $('#rvGrid').innerHTML = RV.filter(r => k === 'all' || r.k === k).slice(0, 6).map(r => `<article class="rv"><span class="stars">${ic('star')}${ic('star')}${ic('star')}${ic('star')}${ic('star')}</span><p>"${r.q}"</p><span class="rv__veh">${ic('car', 13)}${r.v}</span><div class="rv__by"><div><b>${r.n}</b><small>${{ install: 'Installation', rent: 'Rental', cap: 'Truck cap', fit: 'Fitment help' }[r.k]}</small></div><span class="rv__ok">${ic('shield', 13)}${r.real ? 'From gullwingcaps.com' : 'Verified buyer'}</span></div></article>`).join('');
}
$('#rvFilter').addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (!b) return; $$('#rvFilter button').forEach(x => x.classList.toggle('is-on', x === b)); renderRv(b.dataset.r); });
renderRv();

/* ================= FAQ / misc ================= */
$$('.qa__i button').forEach(b => b.addEventListener('click', () => { const i = b.parentElement, o = !i.classList.contains('is-open'); i.classList.toggle('is-open', o); b.setAttribute('aria-expanded', o); }));
$('#nl').addEventListener('submit', e => { e.preventDefault(); $('.nl__ok').hidden = false; e.target.querySelector('input').value = ''; });
$('#askExpert').addEventListener('click', () => toast('Opens fitment form: vehicle + roof photo — reply within 24h'));
(() => { const h = new Date().getHours(), day = new Date().getDay(); const open = h >= 10 && h < 18; $('#openNow').textContent = open ? '· until 6 pm' : '· opens 10 am'; if (!open) $('#openNow').style.color = '#b36b00'; $('#openNow').previousSibling.textContent = open ? 'Open now ' : (day === 6 ? 'Closed now ' : 'Closed now '); })();

/* ================= CART ================= */
let cart = store.get('cart', []); // {id, q, inst}
let lastRemoved = null, ful = 'ship';
const cartEl = $('#cart'), scrim = $('#scrim');
function openCart() { renderCart(); cartEl.classList.add('is-on'); scrim.classList.add('is-on'); cartEl.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; setTimeout(() => $('#closeCart').focus(), 300); }
function closeCart() { cartEl.classList.remove('is-on'); scrim.classList.remove('is-on'); cartEl.setAttribute('aria-hidden', 'true'); if (srch.hidden && vmod.hidden) document.body.style.overflow = ''; }
$('#openCart').addEventListener('click', openCart); $('#mbarCart').addEventListener('click', openCart);
$('#closeCart').addEventListener('click', closeCart); scrim.addEventListener('click', closeCart);
function addToCart(id, o = {}) {
  const ex = cart.find(c => c.id === id);
  if (ex) ex.q++; else cart.push({ id, q: 1, inst: !!o.inst });
  store.set('cart', cart); renderCart();
  const b = $('#openCart'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
  if (!o.quiet) openCart();
}
document.addEventListener('click', e => {
  const a = e.target.closest('[data-add]'); if (!a) return;
  e.preventDefault(); addToCart(a.dataset.add);
  if (a.classList.contains('addbtn')) { a.classList.add('ok'); a.innerHTML = ic('check', 16) + 'Added'; setTimeout(() => { a.classList.remove('ok'); a.innerHTML = ic('plus', 16) + 'Add'; }, 1600); }
  if (!srch.hidden) closeSrch();
});
function upsellIds() {
  const has = new Set(cart.map(c => c.id)), types = new Set(cart.map(c => byId(c.id).t)); const u = [];
  if (types.has('box')) u.push('lock', 'ab', 'fk', 'bike');
  if (types.has('tent')) u.push('awn', 'ab', 'fk');
  if (types.has('rack')) u.push('ev', 'fk', 'bike', 'ore');
  if (types.has('basket')) u.push('ab', 'fk', 'lock');
  if (types.has('cap')) u.push('lb', 'bedr', 'cc');
  if (types.has('bedrack')) u.push('cc', 'lb');
  u.push('lock', 'lb', 'fk', 'bike');
  return [...new Set(u)].filter(i => !has.has(i)).filter(i => !veh || fitOf(byId(i)).s !== 'no').slice(0, 4);
}
function renderCart() {
  const n = cart.reduce((s, c) => s + c.q, 0);
  $('#cartCount').textContent = n; $('#cartCount').classList.toggle('has', n > 0); $('#mbarN').textContent = n; $('#cartHdN').textContent = `(${n})`;
  let sub = 0, save = 0, big = false;
  cart.forEach(c => { const p = byId(c.id); sub += p.p * c.q + (c.inst ? p.inst || 0 : 0); save += ((p.w || p.p) - p.p) * c.q; if (p.big) big = true; });
  // shipping bar
  const pct = Math.min(100, sub / 100 * 100), done = sub >= 100;
  const sm = $('#shipMsg');
  if (ful === 'pickup') { sm.innerHTML = `<b>Free pickup</b> in Burnaby · ready in about 2 hours*`; sm.className = 'done'; $('#shipBar').style.width = '100%'; $('#shipBar').className = 'done'; $('#shipTruck').style.left = '100%'; }
  else { sm.innerHTML = done ? `<b>You've unlocked free shipping!</b>${big ? ' Oversized items ship at cost — or pick up free.' : ''}` : `You're <b>${money(100 - sub)}</b> away from free shipping`; sm.className = done ? 'done' : ''; $('#shipBar').style.width = pct + '%'; $('#shipBar').className = done ? 'done' : ''; $('#shipTruck').style.left = pct + '%'; }
  // vehicle banner
  const cv = $('#cartVeh'), vi = vInfo(veh);
  if (!n) cv.innerHTML = '';
  else if (!vi) { cv.className = 'cart__veh warn'; cv.innerHTML = `${ic('car', 16)}Add your vehicle so we can confirm fit <button id="cvAdd">Add</button>`; $('#cvAdd').onclick = () => { closeCart(); openVmod(); }; }
  else { const bad = cart.some(c => fitOf(byId(c.id)).s === 'no'); cv.className = 'cart__veh' + (bad ? ' warn' : ''); cv.innerHTML = bad ? `${ic('x', 16)}One item may not fit your ${vi.label}` : `${ic('check', 16)}Everything fits your ${vi.label}`; }
  // items
  const body = $('#cartBody');
  let html = '';
  if (lastRemoved) html += `<div class="undo"><span>Removed ${byId(lastRemoved.id).n.slice(0, 32)}…</span><button id="undoBtn">Undo</button></div>`;
  if (!n) {
    html += `<div class="cempty"><span class="cempty__ic">${ic('bag', 30)}</span><b>Your cart is empty</b><p>Start with what fits your vehicle — or rent gear for your next trip.</p><a class="btn btn--dark" href="#best" id="cemptyGo">Shop best sellers</a></div>`;
  } else {
    html += cart.map(c => {
      const p = byId(c.id), f = fitOf(p);
      return `<div class="ci" data-ci="${p.id}"><span class="ci__art">${art(p.t)}</span><div><p class="ci__t">${p.n}</p><p class="ci__v">${p.sku} · ${p.stock}</p>${veh ? `<span class="ci__fit ${f.s === 'no' ? 'warn' : ''}">${ic(f.s === 'no' ? 'x' : 'check', 12)}${f.t}</span>` : ''}
        <div class="ci__row"><div class="qty"><button data-q="-1" aria-label="Decrease">${ic('minus', 14)}</button><span>${c.q}</span><button data-q="1" aria-label="Increase">${ic('plus', 14)}</button></div><span class="ci__p">${p.w ? `<s>${money(p.w * c.q)}</s>` : ''}${money(p.p * c.q)}</span></div></div>
        <button class="ci__rm" data-rm aria-label="Remove">${ic('x', 16)}</button>
        ${p.inst ? `<label class="ci__inst"><input type="checkbox" data-inst ${c.inst ? 'checked' : ''}>${ic('wrench', 15)}<b>Add professional installation</b><span>+${money(p.inst)}*</span></label>` : ''}</div>`;
    }).join('');
  }
  const ups = upsellIds();
  if (ups.length) html += `<div class="ups"><div class="ups__h"><b>${n ? 'Complete your setup' : 'Popular right now'}</b><small>${veh ? 'Fits your vehicle' : 'Customers also add'}</small></div><div class="ups__rail">${ups.map(id => { const p = byId(id); return `<div class="up"><span class="up__art">${art(p.t)}</span><div><b>${p.n}</b><small>${p.w ? `<s>${money(p.w)}</s> ` : ''}<span class="up__p">${money(p.p)}</span></small></div><button data-add="${p.id}" aria-label="Add ${p.n}">${ic('plus', 16)}</button></div>`; }).join('')}</div></div>`;
  body.innerHTML = html;
  $('#cartSub').textContent = money(sub);
  $('#cartSave').textContent = save ? `You're saving ${money(save)} today` : '';
  $('#checkout').disabled = !n;
  const ub = $('#undoBtn'); if (ub) ub.onclick = () => { cart.push(lastRemoved); lastRemoved = null; store.set('cart', cart); renderCart(); };
  const cg = $('#cemptyGo'); if (cg) cg.onclick = closeCart;
}
$('#cartBody').addEventListener('click', e => {
  const ci = e.target.closest('[data-ci]'); if (!ci) return; const id = ci.dataset.ci, item = cart.find(c => c.id === id);
  const q = e.target.closest('[data-q]');
  if (q) { item.q += +q.dataset.q; if (item.q < 1) { lastRemoved = { ...item, q: 1 }; cart = cart.filter(c => c.id !== id); } store.set('cart', cart); renderCart(); }
  if (e.target.closest('[data-rm]')) { lastRemoved = { ...item }; cart = cart.filter(c => c.id !== id); store.set('cart', cart); renderCart(); }
});
$('#cartBody').addEventListener('change', e => { if (e.target.matches('[data-inst]')) { const id = e.target.closest('[data-ci]').dataset.ci; cart.find(c => c.id === id).inst = e.target.checked; store.set('cart', cart); renderCart(); } });
$('#fulfil').addEventListener('click', e => { const b = e.target.closest('[data-ful]'); if (!b) return; ful = b.dataset.ful; $$('#fulfil button').forEach(x => x.classList.toggle('is-on', x === b)); renderCart(); });
$('#checkout').addEventListener('click', () => toast('Demo: hands off to Shopify checkout'));

/* ================= DESIGN NOTES ================= */
const NOTES = {
  1: ['Hero = the #1 customer question', 'The brief says the top question is "Will this fit my vehicle?", so the first thing on the page answers it: year / make / model, plus a part # tab for people who already know what they want. The live vehicle preview makes the answer visual and shows rent + install right away.', 'Finder starts ÷ sessions, "show what fits" clicks, part # searches with zero results (catalogue gaps), and conversion rate of visitors who saved a vehicle vs. those who didn\'t.', 'Section "fitment-finder" + a Vehicle metaobject (years, make, model, body, roof type). Products list the vehicles they fit in a metafield, so staff edit fitment in one place. Can be backed by an app like EasySearch / Convermax if the catalogue grows.'],
  2: ['Category tiles under the fold', 'Many visitors come to browse, not search. Big photo tiles with "from" prices let them pick a lane in one tap. Cargo boxes get the large tile because they are both a top seller and a top rental.', 'Tile click-through by category, and scroll depth past this section.', 'Section "collection-tiles" with blocks: image, collection, label, badge. Staff swap seasonal order (skis in winter, paddle in summer) in the theme editor.'],
  3: ['Buy / Rent / Install side by side', 'This is what makes AO different from Amazon. Showing all three ways up front answers "Can I rent it or have your team install it?" before the visitor has to ask, and sends each type of visitor to the right flow.', 'Clicks per path, rental reservations, install bookings started from the homepage.', 'Section "service-paths" with 3 blocks (title, bullets, button, highlight toggle).'],
  4: ['Rack builder removes the most common confusion', 'Customers who want a cargo box often don\'t know they need towers, bars and a fit kit. The builder turns that into 3 taps and adds the whole system at once, which raises order value and cuts "what do I need?" phone calls and returns.', 'Builder completion rate, "add system" average order value vs. single-item orders, fewer fitment support tickets.', 'Custom section using roof-type metafields + a product "system" metaobject (base rack + fit kit + add-on). Staff update parts per roof type without code.'],
  5: ['Best sellers that know your vehicle', 'Every card shows fit, stock in Burnaby, rental price and install price, so a mobile shopper can decide without opening five product pages. With a saved vehicle, items that fit move to the front and a "only show what fits" switch hides the rest.', 'Add-to-cart rate from cards, use of the fit-only toggle, product page bounce rate.', 'Standard featured-collection section extended with metafields: rental_price, install_price, stock_location, fitment list.'],
  6: ['Comparison before choosing', 'Cargo boxes look similar but differ in length, capacity and opening side. A short comparison with a "what do you carry" selector points to the right size and reduces wrong-size returns. "Rent it first" removes risk for the unsure buyer.', 'Use of the size selector, add-to-cart from the table, returns for "wrong size".', 'Section "product-compare" reading spec metafields (capacity, length, max load) from up to 4 chosen products.'],
  7: ['GullWing gets its own stage', 'Truck caps are the highest-value orders, so they get a dark, premium block with a truck picker that answers fit straight away, the 3 real cap styles, and a showroom CTA for people who want to see it first.', 'Truck picker use, "Build my cap" clicks, custom-quote form leads, cap revenue from homepage sessions.', 'Section "truck-cap-finder" using the same Vehicle metaobject (bed length field). Cap styles are blocks. Links into the existing /pages/truck-cap-finder configurator.'],
  8: ['Rentals with real dates and a price', 'A date picker with an instant total turns "maybe" into a reservation. Pre-filled to the coming weekend because most rentals are weekend trips. Rent-to-own is framed as the bridge to buying.', 'Rental searches, reservations, and rent-to-purchase conversions.', 'Section "rental-estimator" with item blocks (name, daily rate, product link). Booking hands off to FareHarbor (current tool) with dates prefilled.'],
  9: ['Install booking you can finish on your phone', 'Installation is a key reason people choose AO. Showing real next-available days and time slots (with scarcity) makes booking feel easy and urgent, and the saved vehicle means parts are prepped in advance.', 'Install bookings started/completed, install attach rate in cart.', 'Section "install-booking" — slots can come from a booking app (e.g. Sesami / BookThatApp) or a simple form to start. Services and prices are blocks.'],
  10: ['Social proof by job type', '1,300+ five-star reviews is a big asset. A filter by Installation / Rentals / Truck caps / Fitment help lets each visitor see proof for the thing they\'re worried about, with their kind of vehicle shown on each review.', 'Review filter use; conversion for sessions that see reviews.', 'Reviews app (Judge.me / Okendo) with a custom "vehicle" and "service" field, or Google reviews widget.'],
  11: ['Ways to save, placed late on purpose', 'Price-sensitive shoppers who scrolled this far need a reason to stay. Rent-to-own, trade-in, used marketplace and the Price Beat Guarantee all exist today but are hidden in menus.', 'Clicks to trade-in / marketplace / price-beat form.', 'Section "icon-cards" with 4 blocks; each links to an existing page.'],
  12: ['Showroom = local trust', 'Big-ticket buyers want to see it in person. Address, open-now status, phone and directions in one place, plus a fitment-question button for those who can\'t visit.', 'Direction clicks, calls, fitment form submissions.', 'Section "store-info" with Google Business hours; LocalBusiness schema for local SEO.'],
  13: ['Guides for search traffic', 'Answer the questions people Google ("which roof rack do I need") and send them into the store. Good for SEO and builds confidence before purchase.', 'Organic sessions to guides, guide → product clicks.', 'Shopify blog with an article template that can embed products and the fitment finder.'],
  14: ['FAQ answers last objections', 'Covers the five questions the team answers most. Also marked up as FAQ schema for search results.', 'FAQ open rate; drop in the same questions in support inbox.', 'Section "faq" with blocks; FAQPage JSON-LD output from the same blocks.'],
  15: ['Capture the not-ready-yet visitor', 'People planning a summer trip in winter won\'t buy today. A vehicle-based alert list brings them back for restocks and rental openings.', 'Signup rate, revenue from email flows.', 'Shopify Forms / Klaviyo with the saved vehicle passed as a profile property.']
};
$$('[data-note]').forEach(sec => {
  const k = sec.dataset.note, n = NOTES[k]; if (!n) return;
  const d = document.createElement('aside'); d.className = 'dnote';
  d.innerHTML = `<span class="dnote__n">${k}</span><div><h6>Why it's here</h6><h5>${n[0]}</h5><p>${n[1]}</p></div><div><h6>What we'd measure</h6><p>${n[2]}</p></div><div><h6>Shopify build</h6><p>${n[3]}</p></div>`;
  sec.prepend(d);
});
function setNotes(on) {
  document.body.classList.toggle('notes-on', on); $('#notesToggle').setAttribute('aria-pressed', on); $('#notesIntro').hidden = !on;
  const u = new URL(location); on ? u.searchParams.set('notes', '1') : u.searchParams.delete('notes'); history.replaceState(null, '', u);
  if (window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 60);
}
$('#notesToggle').addEventListener('click', () => setNotes(!document.body.classList.contains('notes-on')));
$('#notesOff').addEventListener('click', () => setNotes(false));
if (new URLSearchParams(location.search).get('notes') === '1' || location.hash === '#notes') setNotes(true);

/* ================= INIT ================= */
if (veh && !VEH[veh.mk]?.[veh.md]) veh = null;
if (veh) { const vi = vInfo(veh); stageBody = vi.b; fY.value = veh.y; fMk.disabled = false; fMk.value = veh.mk; fillModels(fMd, veh.mk); fMd.value = veh.md; sync(); }
renderGarage(); renderStage(false); renderFitRes(); renderBest(); renderCart(); renderCap(false); syncGW();

/* ================= MOTION ================= */
function motion() {
  if (!window.gsap || RM) return;
  gsap.registerPlugin(ScrollTrigger);
  if (window.Lenis && innerWidth > 1080) {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); if (id.length > 1 && $(id)) { e.preventDefault(); lenis.scrollTo(id, { offset: -80 }); } }));
  }
  // hero intro
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  tl.from('.hero__h .ln', { yPercent: 105, duration: 1, stagger: .09 })
    .from('.hero__sub, .finder, .hero .eyebrow', { y: 24, opacity: 0, duration: .8, stagger: .08 }, '-=.6')
    .from('.stage', { x: 40, opacity: 0, duration: 1 }, '-=.9')
    .from('#vehLayer', { x: -120, opacity: 0, duration: 1.1, ease: 'power3.out' }, '-=.7')
    .add(() => renderStage(true), '-=.2')
    .from('.trust__item', { y: 16, opacity: 0, stagger: .06, duration: .6 }, '-=.6');
  gsap.to('.hero__bg img', { yPercent: 12, scale: 1.14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.gw__bg img', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.gw', start: 'top bottom', end: 'bottom top', scrub: true } });
  // section heads + groups
  $$('.sec__head, .builder__intro, .gw__copy, .rent__tool, .visit__info, .faq__in > div:first-child, .reviews__top').forEach(el => gsap.from(el.children, { y: 30, opacity: 0, duration: .9, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } }));
  [['.cats__grid .cat', .08], ['.paths__grid .path', .1], ['.save__grid .sv', .08], ['.guides__grid .guide', .1], ['.gw__styles > *', .06], ['.install__grid > *', .12]].forEach(([s, st]) => {
    const els = $$(s); if (!els.length) return;
    gsap.from(els, { y: 50, opacity: 0, duration: 1, stagger: st, ease: 'power3.out', scrollTrigger: { trigger: els[0].parentElement, start: 'top 88%', once: true } });
  });
  gsap.from('.builder__card', { y: 60, rotate: 1.5, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.builder', start: 'top 75%' } });
  gsap.from('.rent__media img', { scale: 1.25, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: '.rent', start: 'top 80%' } });
  gsap.from('.map__pin', { y: -80, opacity: 0, duration: 1, ease: 'bounce.out', scrollTrigger: { trigger: '.visit', start: 'top 70%' } });
  setTimeout(() => ScrollTrigger.refresh(), 1200);
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  ScrollTrigger.create({ trigger: '.gw', start: 'top 60%', once: true, onEnter: () => renderCap(true) });
  gsap.from('.score__n', { textContent: 0, duration: 1.2, snap: { textContent: .1 }, ease: 'power2.out', scrollTrigger: { trigger: '.reviews', start: 'top 75%' }, onUpdate() { const e = $('.score__n'); e.textContent = (+e.textContent).toFixed(1); } });
}
if (document.readyState === 'complete') motion(); else addEventListener('load', motion);
})();
