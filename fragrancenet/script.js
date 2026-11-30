/* FragranceNet — homepage concept */
(() => {
'use strict';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouch = matchMedia('(hover: none)').matches;
const money = n => '$' + n.toFixed(2);
const hasGsap = typeof window.gsap !== 'undefined';
if (hasGsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

/* ------------------------------------------------------------------
   CATALOG (concept prices — illustrative)
------------------------------------------------------------------ */
const P = {};
const add = (id, o) => (P[id] = { id, ...o });
// Citrus
add('c1', { brand: 'Dolce & Gabbana', name: 'Light Blue', type: 'Eau de Toilette · 3.3 oz', price: 54.99, retail: 118, shape: 'rect', liquid: '#a9d4ee', cap: 'white', fam: 'citrus', g: 'f', notes: ['bergamot', 'lemon', 'sea'] });
add('c2', { brand: 'Acqua di Parma', name: 'Colonia', type: 'Eau de Cologne · 3.4 oz', price: 109.99, retail: 172, shape: 'tall', liquid: '#f2c057', cap: 'black', fam: 'citrus', g: 'u', notes: ['bergamot', 'neroli', 'vetiver'] });
add('c3', { brand: 'Versace', name: 'Pour Homme', type: 'Eau de Toilette · 3.4 oz', price: 39.99, retail: 102, shape: 'square', liquid: '#d3e8f2', cap: 'gold', fam: 'citrus', g: 'm', notes: ['neroli', 'bergamot', 'sea'] });
// Oud & Amber
add('o1', { brand: 'Tom Ford', name: 'Oud Wood', type: 'Eau de Parfum · 1.7 oz', price: 189.99, retail: 295, shape: 'rect', liquid: '#6a3518', cap: 'black', fam: 'oud', g: 'u', notes: ['oud', 'sandalwood', 'amber'] });
add('o2', { brand: 'Yves Saint Laurent', name: 'Black Opium', type: 'Eau de Parfum · 3.0 oz', price: 98.99, retail: 160, shape: 'facet', liquid: '#2a1424', cap: 'black', fam: 'oud', g: 'f', notes: ['vanilla', 'pepper', 'amber'] });
add('o3', { brand: 'Creed', name: 'Royal Oud', type: 'Eau de Parfum · 3.3 oz', price: 279.99, retail: 445, shape: 'tall', liquid: '#9a5a22', cap: 'silver', fam: 'oud', g: 'u', notes: ['oud', 'pepper', 'sandalwood'] });
// Floral
add('f1', { brand: 'Dior', name: "J'adore", type: 'Eau de Parfum · 3.4 oz', price: 124.99, retail: 170, shape: 'amphora', liquid: '#f2c35a', cap: 'gold', fam: 'floral', g: 'f', notes: ['jasmine', 'rose', 'neroli'] });
add('f2', { brand: 'Gucci', name: 'Bloom', type: 'Eau de Parfum · 3.3 oz', price: 84.99, retail: 150, shape: 'rect', liquid: '#f3c2cc', cap: 'pink', fam: 'floral', g: 'f', notes: ['jasmine', 'rose', 'musk'] });
add('f3', { brand: 'Versace', name: 'Bright Crystal', type: 'Eau de Toilette · 3.0 oz', price: 49.99, retail: 108, shape: 'facet', liquid: '#f5b4c6', cap: 'silver', fam: 'floral', g: 'f', notes: ['rose', 'pepper', 'musk'] });
// Fresh & Clean
add('r1', { brand: 'Creed', name: 'Silver Mountain Water', type: 'Eau de Parfum · 3.3 oz', price: 289.99, retail: 435, shape: 'tall', liquid: '#e2ecf0', cap: 'silver', fam: 'fresh', g: 'u', notes: ['tea', 'bergamot', 'musk'] });
add('r2', { brand: 'Giorgio Armani', name: 'Acqua di Giò', type: 'Eau de Toilette · 3.4 oz', price: 64.99, retail: 116, shape: 'round', liquid: '#cfe2ea', cap: 'white', fam: 'fresh', g: 'm', notes: ['sea', 'mint', 'vetiver'] });
add('r3', { brand: 'Davidoff', name: 'Cool Water', type: 'Eau de Toilette · 4.2 oz', price: 24.99, retail: 78, shape: 'square', liquid: '#4aa3d4', cap: 'white', fam: 'fresh', g: 'm', notes: ['mint', 'sea', 'sandalwood'] });
// Brand drum extras
add('d2', { brand: 'Dior', name: 'Sauvage', type: 'Eau de Toilette · 3.4 oz', price: 99.99, retail: 135, shape: 'rect', liquid: '#2f4f8c', cap: 'black', fam: 'fresh', g: 'm', notes: ['bergamot', 'pepper', 'amber'] });
add('d3', { brand: 'Dior', name: 'Miss Dior Blooming Bouquet', type: 'Eau de Toilette · 3.4 oz', price: 94.99, retail: 140, shape: 'square', liquid: '#f6c9d3', cap: 'silver', fam: 'floral', g: 'f', notes: ['peony', 'rose', 'musk'] });
add('t2', { brand: 'Tom Ford', name: 'Black Orchid', type: 'Eau de Parfum · 3.4 oz', price: 139.99, retail: 200, shape: 'facet', liquid: '#1d1216', cap: 'gold', fam: 'oud', g: 'u', notes: ['vanilla', 'amber', 'rose'] });
add('t3', { brand: 'Tom Ford', name: 'Lost Cherry', type: 'Eau de Parfum · 1.7 oz', price: 289.99, retail: 395, shape: 'rect', liquid: '#8e1527', cap: 'black', fam: 'oud', g: 'u', notes: ['amber', 'vanilla', 'rose'] });
add('v3', { brand: 'Versace', name: 'Eros', type: 'Eau de Toilette · 3.4 oz', price: 59.99, retail: 116, shape: 'square', liquid: '#3fb1a4', cap: 'gold', fam: 'fresh', g: 'm', notes: ['mint', 'vanilla', 'vetiver'] });
add('k3', { brand: 'Creed', name: 'Aventus', type: 'Eau de Parfum · 3.3 oz', price: 319.99, retail: 495, shape: 'tall', liquid: '#2a2a2c', cap: 'silver', fam: 'citrus', g: 'm', notes: ['bergamot', 'oud', 'musk'] });
add('y2', { brand: 'Yves Saint Laurent', name: 'Libre', type: 'Eau de Parfum · 3.0 oz', price: 104.99, retail: 160, shape: 'square', liquid: '#f1d49a', cap: 'gold', fam: 'floral', g: 'f', notes: ['neroli', 'jasmine', 'vanilla'] });
add('a2', { brand: 'Giorgio Armani', name: 'Sì', type: 'Eau de Parfum · 3.4 oz', price: 89.99, retail: 152, shape: 'rect', liquid: '#3a1f26', cap: 'black', fam: 'floral', g: 'f', notes: ['rose', 'vanilla', 'amber'] });
add('g2', { brand: 'Gucci', name: 'Guilty Pour Homme', type: 'Eau de Toilette · 3.0 oz', price: 59.99, retail: 118, shape: 'tall', liquid: '#b7c2c8', cap: 'silver', fam: 'citrus', g: 'm', notes: ['lemon', 'pepper', 'vetiver'] });
add('p1', { brand: 'Prada', name: 'Paradoxe', type: 'Eau de Parfum · 3.0 oz', price: 109.99, retail: 160, shape: 'facet', liquid: '#f4d9c4', cap: 'gold', fam: 'floral', g: 'f', notes: ['neroli', 'amber', 'musk'] });
add('p2', { brand: 'Prada', name: 'Luna Rossa Carbon', type: 'Eau de Toilette · 3.4 oz', price: 69.99, retail: 128, shape: 'round', liquid: '#3d4148', cap: 'black', fam: 'fresh', g: 'm', notes: ['bergamot', 'pepper', 'vetiver'] });
add('h1', { brand: 'Carolina Herrera', name: 'Good Girl', type: 'Eau de Parfum · 2.7 oz', price: 89.99, retail: 152, shape: 'facet', liquid: '#1b2347', cap: 'gold', fam: 'oud', g: 'f', notes: ['jasmine', 'vanilla', 'amber'] });
add('h2', { brand: 'Carolina Herrera', name: '212 VIP Men', type: 'Eau de Toilette · 3.4 oz', price: 54.99, retail: 112, shape: 'tall', liquid: '#2b2b2f', cap: 'silver', fam: 'fresh', g: 'm', notes: ['mint', 'pepper', 'amber'] });
add('x1', { brand: 'Paco Rabanne', name: '1 Million', type: 'Eau de Toilette · 3.4 oz', price: 64.99, retail: 118, shape: 'square', liquid: '#e4ae3d', cap: 'gold', fam: 'oud', g: 'm', notes: ['mandarin', 'amber', 'leather'] });
add('x2', { brand: 'Paco Rabanne', name: 'Lady Million', type: 'Eau de Parfum · 2.7 oz', price: 69.99, retail: 128, shape: 'facet', liquid: '#f2b84a', cap: 'gold', fam: 'floral', g: 'f', notes: ['neroli', 'jasmine', 'amber'] });
// Gift sets
add('s1', { brand: 'Versace', name: 'Eros 3-Piece Gift Set', type: '3.4 oz EDT · shower gel · travel spray', price: 69.99, retail: 150, shape: 'square', liquid: '#3fb1a4', cap: 'gold', set: true, gc: '#3fb1a4' });
add('s2', { brand: 'Gucci', name: 'Bloom 2-Piece Gift Set', type: '3.3 oz EDP · 0.25 oz rollerball', price: 89.99, retail: 168, shape: 'rect', liquid: '#f3c2cc', cap: 'pink', set: true, gc: '#d98aa2' });
add('s3', { brand: 'Carolina Herrera', name: 'Good Girl 3-Piece Gift Set', type: '2.7 oz EDP · lotion · mini', price: 99.99, retail: 190, shape: 'facet', liquid: '#1b2347', cap: 'gold', set: true, gc: '#7b3466' });
add('s4', { brand: 'Paco Rabanne', name: '1 Million 2-Piece Gift Set', type: '3.4 oz EDT · travel spray', price: 64.99, retail: 128, shape: 'square', liquid: '#e4ae3d', cap: 'gold', set: true, gc: '#e0a54a' });
// Upsells
add('u1', { brand: 'FragranceNet', name: 'Rose-gold travel atomizer', type: 'Refillable · 5 ml', price: 9.99, retail: 19, shape: 'mini', liquid: '#e9b8a3', cap: 'rose', up: 'Pocket your scent' });
add('u2', { brand: 'FragranceNet', name: 'Discovery vial set ×10', type: '10 designer samples', price: 14.99, retail: 30, shape: 'mini', liquid: '#f2c057', cap: 'gold', up: 'Try 10 before you buy' });
add('u3', { brand: 'Versace', name: 'Bright Crystal body lotion', type: '6.7 oz', price: 19.99, retail: 45, shape: 'tube', liquid: '#f5b4c6', cap: 'silver', up: 'Layer it longer' });
add('u4', { brand: 'Dior', name: 'Sauvage mini', type: '0.34 oz travel spray', price: 24.99, retail: 38, shape: 'mini', liquid: '#2f4f8c', cap: 'black', up: 'Bestseller in miniature' });

/* ------------------------------------------------------------------
   BOTTLE SVG GENERATOR
------------------------------------------------------------------ */
let uid = 0;
const CAPS = {
  gold: ['#7a5418', '#f6d488', '#b07d2c'],
  black: ['#050505', '#3a3a3a', '#0e0e0e'],
  silver: ['#6d7378', '#f1f3f5', '#9aa1a6'],
  white: ['#c9c6c0', '#ffffff', '#dedad3'],
  pink: ['#c98d99', '#fbe2e7', '#e0aab4'],
  rose: ['#9c5f4d', '#f6cdb9', '#c98a74']
};
const SHAPES = {
  rect: { body: 'M20 95h80a8 8 0 0 1 8 8v144a8 8 0 0 1-8 8H20a8 8 0 0 1-8-8V103a8 8 0 0 1 8-8z', top: 95, neck: [50, 78, 20, 18], cap: '<rect x="34" y="24" width="52" height="56" rx="4" fill="url(#C)"/>', label: 165, nozzle: 82 },
  tall: { body: 'M36 70h48a6 6 0 0 1 6 6v173a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6V76a6 6 0 0 1 6-6z', top: 70, neck: [52, 56, 16, 16], cap: '<rect x="40" y="10" width="40" height="48" rx="3" fill="url(#C)"/>', label: 160, nozzle: 60 },
  round: { body: 'M60 118a68 68 0 1 1-.1 0z', top: 118, neck: [50, 98, 20, 24], cap: '<circle cx="60" cy="74" r="28" fill="url(#C)"/>', label: 188, nozzle: 100 },
  square: { body: 'M26 108h68l10 12v130a5 5 0 0 1-5 5H21a5 5 0 0 1-5-5V120z', top: 108, neck: [50, 92, 20, 18], cap: '<rect x="32" y="34" width="56" height="60" rx="28" fill="url(#C)"/>', label: 180, nozzle: 96 },
  amphora: { body: 'M60 96C42 96 46 122 30 152 14 186 22 255 60 255s46-69 30-103C74 122 78 96 60 96z', top: 96, neck: [53, 58, 14, 40], cap: '<circle cx="60" cy="40" r="20" fill="url(#C)"/><rect x="49" y="60" width="22" height="5" rx="2" fill="url(#C)"/><rect x="49" y="70" width="22" height="5" rx="2" fill="url(#C)"/><rect x="49" y="80" width="22" height="5" rx="2" fill="url(#C)"/>', label: 200, nozzle: 62 },
  facet: { body: 'M32 100h56l22 38v86l-22 31H32l-22-31v-86z', top: 100, neck: [50, 84, 20, 18], cap: '<path d="M38 30h44l10 28-10 28H38L28 58z" fill="url(#C)"/>', label: 180, nozzle: 88 },
  mini: { body: 'M44 140h32a6 6 0 0 1 6 6v103a6 6 0 0 1-6 6H44a6 6 0 0 1-6-6V146a6 6 0 0 1 6-6z', top: 140, neck: [53, 128, 14, 14], cap: '<rect x="44" y="92" width="32" height="38" rx="4" fill="url(#C)"/>', label: 200, nozzle: 130 },
  tube: { body: 'M30 60h60l-6 160H36z', top: 60, neck: [42, 218, 36, 6], cap: '<rect x="38" y="222" width="44" height="33" rx="5" fill="url(#C)"/>', label: 130, nozzle: 60, nolevel: true }
};
function bottle(p, opts = {}) {
  const s = SHAPES[p.shape] || SHAPES.rect;
  const id = 'b' + (++uid);
  const cap = CAPS[p.cap] || CAPS.gold;
  const lvl = s.nolevel ? s.top : s.top + (255 - s.top) * 0.2;
  const label = (p.brand || '').toUpperCase().replace('GIORGIO ', '').replace('YVES SAINT LAURENT', 'YSL').replace('DOLCE & GABBANA', 'D&amp;G').replace('CAROLINA HERRERA', 'CH').replace('PACO RABANNE', 'RABANNE').replace('FRAGRANCENET', 'FN');
  const [nx, ny, nw, nh] = s.neck;
  return `<svg viewBox="0 0 120 260" role="img" aria-label="${p.brand} ${p.name} bottle" data-nozzle="${s.nozzle}">
  <defs>
    <linearGradient id="${id}G" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset=".25" stop-color="#fff" stop-opacity=".06"/><stop offset=".75" stop-color="#fff" stop-opacity=".03"/><stop offset="1" stop-color="#fff" stop-opacity=".24"/></linearGradient>
    <linearGradient id="${id}L" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.liquid}" stop-opacity=".95"/><stop offset="1" stop-color="${p.liquid}" stop-opacity=".7"/></linearGradient>
    <linearGradient id="${id}S" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient>
    <linearGradient id="${id}C" x1="0" x2="1"><stop offset="0" stop-color="${cap[0]}"/><stop offset=".45" stop-color="${cap[1]}"/><stop offset="1" stop-color="${cap[2]}"/></linearGradient>
    <clipPath id="${id}K"><path d="${s.body}"/></clipPath>
  </defs>
  <rect x="${nx}" y="${ny}" width="${nw}" height="${nh}" fill="url(#${id}C)" opacity=".85"/>
  ${s.cap.replace(/url\(#C\)/g, `url(#${id}C)`)}
  <g clip-path="url(#${id}K)">
    <rect x="0" y="${lvl}" width="120" height="${260 - lvl}" fill="url(#${id}L)"/>
    <rect x="0" y="${lvl}" width="120" height="3" fill="#fff" opacity=".35"/>
    <rect x="0" y="0" width="120" height="260" fill="url(#${id}S)"/>
    <rect x="0" y="0" width="120" height="260" fill="url(#${id}G)"/>
    <rect x="22" y="${s.top}" width="7" height="${255 - s.top}" fill="#fff" opacity=".28" rx="3"/>
    <rect x="33" y="${s.top}" width="2" height="${255 - s.top}" fill="#fff" opacity=".18"/>
  </g>
  <path d="${s.body}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".9"/>
  ${opts.nolabel ? '' : `<text x="60" y="${s.label}" text-anchor="middle" font-family="Bodoni Moda, serif" font-size="${label.length > 11 ? 6.5 : label.length > 8 ? 8 : 10}" letter-spacing="1.6" fill="#fff" fill-opacity=".85">${label}</text>`}
</svg>`;
}

/* ------------------------------------------------------------------
   CHAPTERS
------------------------------------------------------------------ */
const CHAPTERS = [
  { id: 'citrus', num: 'I', dark: '#150d04', flood: '#c47a1e', glow: '#f6c25b', mist: [255, 196, 96],
    title: ['Citrus,', '<em>sun-struck.</em>'], eyebrow: 'Chapter one · Citrus',
    copy: 'Bergamot pressed at dawn, neroli and bitter orange. Bright, effervescent openings that make any morning feel like the Amalfi coast.',
    notes: ['Bergamot', 'Neroli', 'Lemon', 'Mandarin', 'Petitgrain'], items: ['c1', 'c2', 'c3'] },
  { id: 'oud', num: 'II', dark: '#120806', flood: '#7c3511', glow: '#e89a4f', mist: [232, 140, 72],
    title: ['Oud &amp;', '<em>Amber</em>'], eyebrow: 'Chapter two · Oud &amp; Amber',
    copy: 'Resin, smoke and warm skin. Agarwood, labdanum and vanilla that linger in the room long after you have left it.',
    notes: ['Oud', 'Amber', 'Labdanum', 'Vanilla', 'Sandalwood'], items: ['o1', 'o2', 'o3'] },
  { id: 'floral', num: 'III', dark: '#150711', flood: '#7b2a5e', glow: '#f2a3c4', mist: [242, 160, 196],
    title: ['Floral,', '<em>in full bloom.</em>'], eyebrow: 'Chapter three · Floral',
    copy: 'Rose de Mai, jasmine sambac and peony, gathered at their most opulent. Soft, radiant and unmistakably romantic.',
    notes: ['Rose', 'Jasmine', 'Peony', 'Tuberose', 'Iris'], items: ['f1', 'f2', 'f3'] },
  { id: 'fresh', num: 'IV', dark: '#071012', flood: '#2a6466', glow: '#a9e3dc', mist: [176, 228, 222],
    title: ['Fresh &amp;', '<em>Clean</em>'], eyebrow: 'Chapter four · Fresh &amp; Clean',
    copy: 'Sea spray, cool vetiver and white musk. Linen snapping in the wind and the first swim of summer, bottled.',
    notes: ['Sea Salt', 'Mint', 'Vetiver', 'White Musk', 'Green Tea'], items: ['r1', 'r2', 'r3'] }
];
const pct = p => Math.round((1 - p.price / p.retail) * 100);
$('#chapters').innerHTML = CHAPTERS.map(c => `
<section class="chapter" id="ch-${c.id}" data-chap="${c.id}" style="--dark:${c.dark};--flood:${c.flood};--glow:${c.glow}">
  <div class="chapter__flood"></div>
  <div class="chapter__num" aria-hidden="true">${c.num}</div>
  <div class="chapter__head">
    <div>
      <p class="eyebrow"><span class="dot"></span>${c.eyebrow}</p>
      <h2 class="chapter__title">${c.title.map(t => `<span class="ln"><span>${t}</span></span>`).join('')}</h2>
    </div>
    <div class="chapter__copy">
      <p class="lede">${c.copy}</p>
      <div class="notes-row">${c.notes.map(n => `<span class="note-chip">${n}</span>`).join('')}</div>
      <a class="chapter__link" href="#">Shop all ${c.id === 'oud' ? 'Oud &amp; Amber' : c.id === 'fresh' ? 'Fresh &amp; Clean' : c.title[0].replace(',', '')} <span>→</span></a>
    </div>
  </div>
  <div class="stage">
    ${c.items.map(id => { const p = P[id]; return `
    <article class="bottle-card">
      <div class="bottle-wrap" tabindex="0" data-spritz="${c.mist.join(',')}" aria-label="Spritz ${p.brand} ${p.name}">
        <span class="spot"></span><span class="halo"></span>
        <span class="spritz-hint">${isTouch ? 'Tap' : 'Hover'} to spritz</span>
        ${bottle(p)}
      </div>
      <div class="pedestal"></div>
      <div class="b-meta">
        <span class="b-brand">${p.brand}</span>
        <span class="b-name">${p.name}</span>
        <span class="b-type">${p.type}</span>
        <div class="b-price"><strong>${money(p.price)}</strong><s>${money(p.retail)}</s><em>${pct(p)}% off</em></div>
        <button class="b-add" data-add="${id}">Add to vanity</button>
      </div>
    </article>`; }).join('')}
  </div>
</section>`).join('');

/* ------------------------------------------------------------------
   MIST CANVAS (cursor-following particles, colour per chapter)
------------------------------------------------------------------ */
const mist = $('#mist'), mctx = mist.getContext('2d');
const fx = $('#fx'), fctx = fx.getContext('2d');
let W = 0, H = 0, DPR = Math.min(devicePixelRatio || 1, 2);
const sprite = document.createElement('canvas'); sprite.width = sprite.height = 64;
const tinted = document.createElement('canvas'); tinted.width = tinted.height = 64;
(() => { const g = sprite.getContext('2d'); const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.35, 'rgba(255,255,255,.45)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); })();
const col = { cur: [217, 160, 139], target: [217, 160, 139] };
let lastTint = '';
function tint() {
  const c = col.cur.map(Math.round).join(',');
  if (c === lastTint) return; lastTint = c;
  const g = tinted.getContext('2d');
  g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, 64, 64); g.drawImage(sprite, 0, 0);
  g.globalCompositeOperation = 'source-in'; g.fillStyle = `rgb(${c})`; g.fillRect(0, 0, 64, 64);
}
function resize() {
  W = innerWidth; H = innerHeight;
  [mist, fx].forEach(c => { c.width = W * DPR; c.height = H * DPR; });
  mctx.setTransform(DPR, 0, 0, DPR, 0, 0); fctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
resize(); addEventListener('resize', resize);

const mouse = { x: W / 2, y: H / 2, vx: 0, vy: 0, active: false };
const N = W < 720 ? 46 : 110;
const motes = Array.from({ length: N }, () => ({
  x: Math.random() * W, y: Math.random() * H, vx: 0, vy: 0,
  r: 6 + Math.random() * 34, a: .05 + Math.random() * .16, ph: Math.random() * 6.28, sp: .15 + Math.random() * .4
}));
const puffs = []; // cursor trail mist
addEventListener('pointermove', e => {
  mouse.vx = e.clientX - mouse.x; mouse.vy = e.clientY - mouse.y;
  mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true;
  if (!reduce && e.pointerType === 'mouse' && puffs.length < 90) {
    for (let i = 0; i < 2; i++) puffs.push({ x: mouse.x + (Math.random() - .5) * 20, y: mouse.y + (Math.random() - .5) * 20, vx: mouse.vx * .04 + (Math.random() - .5) * .6, vy: mouse.vy * .04 - Math.random() * .5, r: 10 + Math.random() * 26, life: 1 });
  }
}, { passive: true });
addEventListener('pointerleave', () => (mouse.active = false));

// spritz particles
const drops = [];
function spritz(x, y, rgb, power = 1) {
  if (reduce) return;
  const dir = -Math.PI / 2 + .55; // up and to the right
  for (let i = 0; i < 70 * power; i++) {
    const a = dir + (Math.random() - .5) * .9, v = 2 + Math.random() * 7 * power;
    drops.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: .6 + Math.random() * 2.2, life: 1, decay: .012 + Math.random() * .02, rgb, kind: 'drop' });
  }
  for (let i = 0; i < 14 * power; i++) {
    const a = dir + (Math.random() - .5) * 1.1, v = 1 + Math.random() * 3;
    drops.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 14 + Math.random() * 30, life: 1, decay: .008 + Math.random() * .01, rgb, kind: 'cloud' });
  }
}

let t = 0, visible = true;
document.addEventListener('visibilitychange', () => (visible = !document.hidden));
function frame() {
  requestAnimationFrame(frame);
  if (!visible) return;
  t += .016;
  for (let i = 0; i < 3; i++) col.cur[i] += (col.target[i] - col.cur[i]) * .04;
  tint();
  mctx.clearRect(0, 0, W, H);
  for (const m of motes) {
    if (!reduce) {
      m.vx += Math.cos(t * m.sp + m.ph) * .02; m.vy += -0.012 + Math.sin(t * m.sp * 1.3 + m.ph) * .015;
      if (mouse.active) {
        const dx = mouse.x - m.x, dy = mouse.y - m.y, d = Math.hypot(dx, dy);
        if (d < 320 && d > 1) { const f = (1 - d / 320) * .09; m.vx += dx / d * f - dy / d * f * .9; m.vy += dy / d * f + dx / d * f * .9; }
      }
      m.vx *= .96; m.vy *= .96; m.x += m.vx; m.y += m.vy;
      if (m.y < -60) { m.y = H + 40; m.x = Math.random() * W; }
      if (m.y > H + 60) m.y = -40; if (m.x < -60) m.x = W + 40; if (m.x > W + 60) m.x = -40;
    }
    mctx.globalAlpha = m.a * (.75 + Math.sin(t + m.ph) * .25);
    mctx.drawImage(tinted, m.x - m.r, m.y - m.r, m.r * 2, m.r * 2);
  }
  for (let i = puffs.length - 1; i >= 0; i--) {
    const p = puffs[i]; p.x += p.vx; p.y += p.vy; p.vy -= .01; p.r += .5; p.life -= .018;
    if (p.life <= 0) { puffs.splice(i, 1); continue; }
    mctx.globalAlpha = p.life * .22; mctx.drawImage(tinted, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
  }
  mctx.globalAlpha = 1;
  // fx
  fctx.clearRect(0, 0, W, H);
  for (let i = drops.length - 1; i >= 0; i--) {
    const d = drops[i];
    d.x += d.vx; d.y += d.vy; d.vx *= .95; d.vy = d.vy * .95 + (d.kind === 'drop' ? .03 : -.01);
    if (d.kind === 'cloud') d.r += .6;
    d.life -= d.decay;
    if (d.life <= 0) { drops.splice(i, 1); continue; }
    if (d.kind === 'drop') { fctx.globalAlpha = d.life; fctx.fillStyle = `rgb(${d.rgb})`; fctx.beginPath(); fctx.arc(d.x, d.y, d.r, 0, 6.283); fctx.fill(); }
    else { fctx.globalAlpha = d.life * .3; fctx.drawImage(tinted, d.x - d.r, d.y - d.r, d.r * 2, d.r * 2); }
  }
  fctx.globalAlpha = 1;
}
requestAnimationFrame(frame);

function nozzleOf(svg) {
  const r = svg.getBoundingClientRect();
  const ny = +svg.dataset.nozzle || 80;
  return { x: r.left + r.width * .5 + r.width * .12, y: r.top + r.height * (ny / 260) };
}
function bindSpritz(root = document) {
  $$('.bottle-wrap', root).forEach(w => {
    let last = 0;
    const go = () => {
      const now = performance.now(); if (now - last < 650) return; last = now;
      const svg = $('svg', w); const n = nozzleOf(svg);
      spritz(n.x, n.y, w.dataset.spritz || '255,220,180');
      if (hasGsap && !reduce) gsap.fromTo(svg.querySelector('rect,circle,path'), { y: 0 }, { y: 3, duration: .08, yoyo: true, repeat: 1 });
    };
    w.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') go(); });
    w.addEventListener('click', go);
    w.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });
}
bindSpritz();

/* ------------------------------------------------------------------
   FRAGRANCE FINDER (hero quiz with note orbs)
------------------------------------------------------------------ */
const NOTES = [
  { k: 'bergamot', l: 'Bergamot', s: 'citrus', c: '#e8b23d', f: 'citrus' },
  { k: 'oud', l: 'Oud', s: 'smoky wood', c: '#7a3a14', f: 'oud' },
  { k: 'rose', l: 'Rose', s: 'velvet petal', c: '#c24f7d', f: 'floral' },
  { k: 'sea', l: 'Sea Salt', s: 'marine', c: '#3f8f95', f: 'fresh' },
  { k: 'neroli', l: 'Neroli', s: 'orange blossom', c: '#f0c46e', f: 'citrus' },
  { k: 'amber', l: 'Amber', s: 'warm resin', c: '#c17424', f: 'oud' },
  { k: 'jasmine', l: 'Jasmine', s: 'heady white', c: '#e7c9a8', f: 'floral' },
  { k: 'mint', l: 'Mint', s: 'cool green', c: '#5da88d', f: 'fresh' },
  { k: 'vanilla', l: 'Vanilla', s: 'gourmand', c: '#d9a46a', f: 'oud' },
  { k: 'peony', l: 'Peony', s: 'blush floral', c: '#e48ca6', f: 'floral' },
  { k: 'vetiver', l: 'Vetiver', s: 'earthy root', c: '#6f7d4a', f: 'fresh' },
  { k: 'pepper', l: 'Pink Pepper', s: 'spark', c: '#b8456a', f: 'oud' }
];
const MOMENTS = [
  { k: 'day', l: 'Sunlit days', s: 'bright & easy', c: '#e8b23d', w: { citrus: 2, fresh: 1 } },
  { k: 'night', l: 'After dark', s: 'deep & magnetic', c: '#7b3466', w: { oud: 2, floral: 1 } },
  { k: 'every', l: 'Every day', s: 'signature', c: '#3f8f95', w: { fresh: 2, citrus: 1 } },
  { k: 'special', l: 'Special nights', s: 'unforgettable', c: '#c24f7d', w: { floral: 2, oud: 1 } }
];
const WHO = [
  { k: 'f', l: 'For her', s: 'feminine', c: '#c24f7d' },
  { k: 'm', l: 'For him', s: 'masculine', c: '#7a3a14' },
  { k: 'u', l: 'For anyone', s: 'shareable', c: '#d9a08b' }
];
const STEPS = [
  { q: 'Which notes pull you in?', sub: 'Choose up to three', data: NOTES, max: 3 },
  { q: 'When will you wear it?', sub: 'Pick one moment', data: MOMENTS, max: 1 },
  { q: 'Who is it for?', sub: 'Pick one', data: WHO, max: 1 }
];
const quiz = { step: 0, sel: [[], [], []] };
const orbsEl = $('#orbs'), qNext = $('#qNext'), qBack = $('#qBack'), orbitQ = $('#orbitQ'), resultEl = $('#result');

function layout(n, w, h) {
  const mob = w < 560;
  if (n === 12) {
    const cols = mob ? 3 : 4, rows = mob ? 4 : 3;
    const xs = mob ? [19, 50, 81] : [17, 39, 61, 83];
    const ys = mob ? [27, 44, 61, 78] : [33, 54, 75];
    const s = Math.min(w / cols * .82, (h * .62) / rows * .9, 128);
    return Array.from({ length: 12 }, (_, i) => ({ x: xs[i % cols] + ((i / cols | 0) % 2 ? 3 : -3) * (mob ? 0 : 1), y: ys[i / cols | 0], s }));
  }
  if (n === 4) { const s = Math.min(w * .36, h * .27, 170); return [[30, 38], [70, 40], [32, 70], [68, 72]].map(([x, y]) => ({ x, y, s })); }
  const s = Math.min(w * .3, h * .3, 170);
  return mob ? [[50, 30], [28, 60], [72, 60]].map(([x, y]) => ({ x, y, s: Math.min(s, 120) })) : [[22, 52], [50, 52], [78, 52]].map(([x, y]) => ({ x, y, s }));
}
let floaters = [];
function renderStep() {
  const st = STEPS[quiz.step];
  orbitQ.innerHTML = `${st.q} <small>${st.sub}</small>`;
  const r = orbsEl.getBoundingClientRect();
  const pos = layout(st.data.length, r.width || 600, r.height || 600);
  floaters.forEach(f => f.kill()); floaters = [];
  orbsEl.innerHTML = st.data.map((d, i) => `<button class="orb ${quiz.sel[quiz.step].includes(d.k) ? 'sel' : ''}" data-k="${d.k}" aria-pressed="${quiz.sel[quiz.step].includes(d.k)}" style="--x:${pos[i].x}%;--y:${pos[i].y}%;--s:${pos[i].s}px;--c:${d.c};margin:${-pos[i].s / 2}px 0 0 ${-pos[i].s / 2}px;transform:none">${d.l}<span>${d.s}</span></button>`).join('');
  $$('.orb', orbsEl).forEach(o => {
    o.style.setProperty('transform', 'none');
    o.addEventListener('click', () => pick(o));
  });
  if (hasGsap) {
    gsap.fromTo($$('.orb', orbsEl), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: .8, ease: 'back.out(1.6)', stagger: .04 });
    if (!reduce) $$('.orb', orbsEl).forEach((o, i) => floaters.push(gsap.to(o, { x: `random(-10,10)`, y: `random(-12,12)`, duration: 2.6 + (i % 4) * .5, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: .8 })));
  }
  qBack.hidden = quiz.step === 0;
  qNext.disabled = !quiz.sel[quiz.step].length;
  qNext.innerHTML = quiz.step === 2 ? 'Reveal my match <span>✦</span>' : 'Continue <span>→</span>';
  $$('#steps span').forEach((s, i) => { s.classList.toggle('on', i === quiz.step); s.classList.toggle('done', i < quiz.step); });
}
function pick(o) {
  const st = STEPS[quiz.step], arr = quiz.sel[quiz.step], k = o.dataset.k;
  if (arr.includes(k)) arr.splice(arr.indexOf(k), 1);
  else { if (arr.length >= st.max) { const out = arr.shift(); const old = $(`.orb[data-k="${out}"]`, orbsEl); old && old.classList.remove('sel'); } arr.push(k); }
  $$('.orb', orbsEl).forEach(x => { const on = arr.includes(x.dataset.k); x.classList.toggle('sel', on); x.setAttribute('aria-pressed', on); });
  qNext.disabled = !arr.length;
  const r = o.getBoundingClientRect();
  const c = getComputedStyle(o).getPropertyValue('--c').trim();
  spritz(r.left + r.width / 2, r.top + r.height / 2, hexToRgb(c), .5);
  if (hasGsap) gsap.fromTo(o, { scale: .9 }, { scale: 1, duration: .6, ease: 'elastic.out(1,.4)' });
}
function hexToRgb(h) { h = h.replace('#', ''); const n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(','); }
qNext.addEventListener('click', () => {
  if (quiz.step < 2) { quiz.step++; renderStep(); } else showResult();
});
qBack.addEventListener('click', () => { if (quiz.step > 0) { quiz.step--; renderStep(); } });

const FAM = { citrus: ['Citrus', '#f6c25b', 'Sparkling, sunlit and effortless. You love an opening that wakes the whole room up.'], oud: ['Oud &amp; Amber', '#e89a4f', 'Warm, resinous and magnetic. You want a scent that is remembered after you leave.'], floral: ['Floral', '#f2a3c4', 'Romantic, radiant and generous. Petals at full bloom, never shy.'], fresh: ['Fresh &amp; Clean', '#a9e3dc', 'Crisp, airy and clean-skinned. Effortless confidence, every single day.'] };
function showResult() {
  const [notes, [moment], [who]] = quiz.sel;
  const score = { citrus: 0, oud: 0, floral: 0, fresh: 0 };
  notes.forEach(k => score[NOTES.find(n => n.k === k).f] += 3);
  Object.entries(MOMENTS.find(m => m.k === moment).w).forEach(([f, v]) => (score[f] += v));
  if (who === 'f') score.floral += 1;
  const fam = Object.entries(score).sort((a, b) => b[1] - a[1])[0][0];
  const pool = Object.values(P).filter(p => p.fam && !p.set && !p.up && (who === 'u' || p.g === who || p.g === 'u'));
  const ranked = pool.map(p => ({ p, s: (p.fam === fam ? 4 : score[p.fam] * .4) + p.notes.filter(n => notes.includes(n)).length * 2.5 + (p.g === who ? .5 : 0) })).sort((a, b) => b.s - a.s).slice(0, 3);
  const max = ranked[0].s || 1;
  const [name, rc, copy] = FAM[fam];
  resultEl.style.setProperty('--rc', rc);
  resultEl.innerHTML = `
    <p class="eyebrow"><span class="dot" style="background:${rc};box-shadow:0 0 12px ${rc}"></span>Your scent profile</p>
    <h3>You are drawn to <em>${name}</em>.</h3>
    <p>${copy} Here are three bottles poured for you.</p>
    <div class="result__picks">${ranked.map(({ p, s }, i) => `
      <div class="pick"><div class="mini">${bottle(p, { nolabel: true })}</div>
        <span class="match">${Math.max(80, Math.round(97 - i * 3 - (max - s) * 1.5))}% match</span>
        <b>${p.brand} ${p.name}</b><small>${p.type}</small>
        <div class="row"><strong>${money(p.price)}</strong><button class="add-sm" data-add="${p.id}">Add</button></div></div>`).join('')}</div>
    <div class="result__actions">
      <button class="btn btn--gold" data-addall="${ranked.map(r => r.p.id).join(',')}">Add all three <span>→</span></button>
      <a class="btn btn--ghost" href="#ch-${fam}">Explore the chapter</a>
      <button class="btn btn--ghost" id="retake">Retake</button>
    </div>`;
  resultEl.hidden = false; $('#orbit').classList.add('is-done');
  $$('#steps span').forEach((s, i) => { s.classList.toggle('on', i === 3); s.classList.toggle('done', i < 3); });
  col.target = hexToRgb(rc).split(',').map(Number);
  if (hasGsap) gsap.fromTo(resultEl.children, { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: .07, duration: .7, ease: 'power3.out' });
  const r = resultEl.getBoundingClientRect();
  spritz(r.left + r.width / 2, r.top + 60, hexToRgb(rc), 1.4);
  $('#retake').addEventListener('click', () => { quiz.step = 0; quiz.sel = [[], [], []]; resultEl.hidden = true; $('#orbit').classList.remove('is-done'); renderStep(); });
}
renderStep();
let rT; addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(() => { if (resultEl.hidden) renderStep(); }, 200); });

/* ------------------------------------------------------------------
   BRAND DRUM
------------------------------------------------------------------ */
const BRANDS = [
  { n: 'Dior', blurb: 'Parisian couture since 1947. From the rose fields of Grasse to the wild blue of Sauvage.', items: ['d2', 'f1', 'd3'] },
  { n: 'Tom Ford', blurb: 'Private Blend opulence. Dark, sensual and unapologetically luxurious.', items: ['o1', 't2', 't3'] },
  { n: 'Versace', blurb: 'Mediterranean glamour, Medusa-stamped. Bold, bright and seductive.', items: ['v3', 'f3', 'c3'] },
  { n: 'Creed', blurb: 'A heritage house of master perfumers, blending by hand since 1760.', items: ['k3', 'r1', 'o3'] },
  { n: 'Saint Laurent', blurb: 'Rive Gauche rebellion poured into glass. Freedom with a black-lacquered edge.', items: ['o2', 'y2'] },
  { n: 'Armani', blurb: 'Quiet Italian elegance, from the sea-washed Acqua di Giò to the velvet of Sì.', items: ['r2', 'a2'] },
  { n: 'Gucci', blurb: 'Florentine romance re-imagined, a garden of tuberose, jasmine and rangoon creeper.', items: ['f2', 'g2'] },
  { n: 'Prada', blurb: 'Milanese intellect in scent. Clean architecture, unexpected warmth.', items: ['p1', 'p2'] },
  { n: 'Carolina Herrera', blurb: 'New York nights and stiletto silhouettes. Daring duality in every bottle.', items: ['h1', 'h2'] },
  { n: 'Rabanne', blurb: 'Gold-bar swagger and molten amber. Pure, polished showmanship.', items: ['x1', 'x2'] }
];
const drum = $('#drum'), stage = $('#drumStage'), panel = $('#brandPanel');
const NB = BRANDS.length, STEP = 360 / NB;
let R = 210;
drum.innerHTML = BRANDS.map((b, i) => `<div class="drum__face" data-i="${i}"><span>${b.n}</span></div>`).join('');
const faces = $$('.drum__face', drum);
let rot = 0, activeIdx = -1;
function placeFaces() {
  R = stage.clientHeight < 480 ? 160 : 210;
  faces.forEach((f, i) => (f.style.transform = `rotateX(${-i * STEP}deg) translateZ(${R}px)`));
}
function applyRot() {
  drum.style.transform = `translateZ(${-R}px) rotateX(${rot}deg)`;
  const idx = ((Math.round(rot / STEP) % NB) + NB) % NB;
  if (idx !== activeIdx) { activeIdx = idx; setBrand(idx); }
}
function setBrand(i) {
  faces.forEach((f, j) => f.classList.toggle('active', j === i));
  $('#drumIdx').textContent = String(i + 1).padStart(2, '0') + ' / ' + NB;
  const b = BRANDS[i];
  panel.innerHTML = `<p class="eyebrow"><span class="dot"></span>Now turning</p><h3>${b.n}</h3><p>${b.blurb}</p>
    <div class="bp-list">${b.items.map(id => { const p = P[id]; return `<div class="bp-item"><div class="mini">${bottle(p, { nolabel: true })}</div><div><b>${p.name}</b><small>${p.type}</small></div><div class="pr">${money(p.price)}<s>${money(p.retail)}</s><button class="add-sm" data-add="${id}">Add</button></div></div>`; }).join('')}</div>
    <a class="chapter__link" href="#">Shop all ${b.n} <span>→</span></a>`;
  if (hasGsap) gsap.fromTo(panel.children, { opacity: 0, y: 12 }, { opacity: 1, y: 0, stagger: .05, duration: .5, ease: 'power2.out' });
}
function goTo(i) {
  const target = i * STEP;
  // shortest path
  let cur = rot, diff = ((target - cur) % 360 + 540) % 360 - 180;
  if (hasGsap) gsap.to({ v: cur }, { v: cur + diff, duration: .9, ease: 'power3.inOut', onUpdate() { rot = this.targets()[0].v; applyRot(); } });
  else { rot = cur + diff; applyRot(); }
}
placeFaces(); applyRot();
addEventListener('resize', () => { placeFaces(); applyRot(); });
$('#drumDown').addEventListener('click', () => { stopAuto(); goTo(activeIdx + 1); });
$('#drumUp').addEventListener('click', () => { stopAuto(); goTo(activeIdx - 1); });
faces.forEach(f => f.addEventListener('click', () => { if (!dragMoved) { stopAuto(); goTo(+f.dataset.i); } }));
let dragging = false, dragMoved = false, sy = 0, sr = 0;
stage.addEventListener('pointerdown', e => { dragging = true; dragMoved = false; sy = e.clientY; sr = rot; stopAuto(); stage.setPointerCapture(e.pointerId); });
stage.addEventListener('pointermove', e => { if (!dragging) return; const dy = e.clientY - sy; if (Math.abs(dy) > 4) dragMoved = true; rot = sr - dy * .35; applyRot(); });
const endDrag = () => { if (!dragging) return; dragging = false; if (dragMoved) goTo(Math.round(rot / STEP)); setTimeout(() => (dragMoved = false), 50); };
stage.addEventListener('pointerup', endDrag); stage.addEventListener('pointercancel', endDrag);
let autoT = null;
function startAuto() { if (reduce || autoT) return; autoT = setInterval(() => goTo(activeIdx + 1), 3200); }
function stopAuto() { clearInterval(autoT); autoT = null; clearTimeout(resumeT); resumeT = setTimeout(startAuto, 9000); }
let resumeT;
$('#brands').addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { clearInterval(autoT); autoT = null; } });
$('#brands').addEventListener('pointerleave', () => startAuto());
startAuto();

/* ------------------------------------------------------------------
   GIFTS, REVIEWS, CLUB
------------------------------------------------------------------ */
$('#giftGrid').innerHTML = ['s1', 's2', 's3', 's4'].map(id => { const p = P[id]; return `
  <article class="gift" style="--g:${p.gc}">
    <div class="gift__art"><span class="gift__ribbon">Save ${pct(p)}%</span>${bottle(p)}${bottle({ ...p, shape: 'mini' }, { nolabel: true })}</div>
    <span class="b-brand" style="--glow:${p.gc};color:var(--rose-2)">${p.brand}</span>
    <b>${p.name}</b><small>${p.type}</small>
    <div class="row"><span><strong>${money(p.price)}</strong><s>${money(p.retail)}</s></span><button class="add-sm" data-add="${id}">Add</button></div>
  </article>`; }).join('');

const REVIEWS = [
  { q: 'Same Oud Wood I pay full price for at the counter, for a fraction. Batch code checked out.', n: 'Marcus T.', b: 'Tom Ford Oud Wood', c: '#e89a4f', x: 1, y: 0 },
  { q: 'Arrived in two days, perfectly sealed. My J\'adore smells exactly like my first bottle.', n: 'Priya S.', b: 'Dior J\'adore', c: '#f2a3c4', x: 35, y: 7, r: 1 },
  { q: 'The finder quiz nailed it. Three picks, all fresh, and I love all of them.', n: 'Dana W.', b: 'Acqua di Giò', c: '#a9e3dc', x: 69, y: 1 },
  { q: 'Bought Aventus for my husband\'s birthday and saved over $170. He thinks I splurged.', n: 'Lauren K.', b: 'Creed Aventus', c: '#d9a08b', x: 1, y: 34, r: 1 },
  { q: 'Twelve years ordering from here. Never once a fake.', n: 'Robert M.', b: 'Versace Eros', c: '#f6c25b', x: 35, y: 41 },
  { q: 'The gift set came wrapped beautifully. Felt like a boutique, not a discount site.', n: 'Aisha N.', b: 'Good Girl Set', c: '#c24f7d', x: 69, y: 35, r: 1 },
  { q: 'Light Blue is my summer every year. Cheaper here than duty free.', n: 'Sofia R.', b: 'D&G Light Blue', c: '#f6c25b', x: 1, y: 68 },
  { q: 'Free shipping kicked in, plus a sample I ended up buying full size.', n: 'Ken L.', b: 'Bleu sample', c: '#a9e3dc', x: 35, y: 75, r: 1 },
  { q: 'Black Opium for $60 off. Customer service answered in minutes.', n: 'Mia C.', b: 'YSL Black Opium', c: '#e89a4f', x: 69, y: 69 }
];
$('#bubbleField').innerHTML = REVIEWS.map(r => `
  <figure class="bubble ${r.r ? 'r' : ''}" style="--x:${r.x}%;--y:${r.y}%;--c:${r.c}">
    <span class="stars">★★★★★</span><q>${r.q}</q>
    <span class="bought">Verified purchase · ${r.b}</span>
    <figcaption class="who"><span class="av">${r.n[0]}</span><b>${r.n}</b></figcaption>
  </figure>`).join('');

$('#clubBottle').innerHTML = bottle({ brand: 'FragranceNet', name: 'Signature', shape: 'amphora', liquid: '#e9a8b8', cap: 'rose' });
$('#clubForm').addEventListener('submit', e => { e.preventDefault(); toast('Welcome to the Scent Letter. Your 15% code is on its way.'); e.target.reset(); });

/* ------------------------------------------------------------------
   SIDE CART
------------------------------------------------------------------ */
const FREE = 59, GIFT = 99;
let cart = [];
try { cart = JSON.parse(localStorage.getItem('fn-cart') || '[]').filter(l => P[l.id]); } catch (e) { cart = []; }
const save = () => { try { localStorage.setItem('fn-cart', JSON.stringify(cart)); } catch (e) {} };
const cartEl = $('#cart'), scrim = $('#scrim');
function openCart() { cartEl.classList.add('on'); scrim.classList.add('on'); cartEl.setAttribute('aria-hidden', 'false'); }
function closeCart() { cartEl.classList.remove('on'); scrim.classList.remove('on'); cartEl.setAttribute('aria-hidden', 'true'); }
$('#cartBtn').addEventListener('click', openCart);
$('#cartClose').addEventListener('click', closeCart);
scrim.addEventListener('click', closeCart);
addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });

function addToCart(id, src, quiet) {
  const l = cart.find(x => x.id === id);
  l ? l.qty++ : cart.push({ id, qty: 1 });
  save(); renderCart();
  const cc = $('#cartCount'); cc.classList.remove('bump'); void cc.offsetWidth; cc.classList.add('bump');
  if (src) { const r = src.getBoundingClientRect(); spritz(r.left + r.width / 2, r.top, '240,200,150', .6); }
  if (!quiet) { toast(`${P[id].brand} ${P[id].name} added to your vanity`); setTimeout(openCart, 250); }
}
document.addEventListener('click', e => {
  const a = e.target.closest('[data-add]');
  if (a) { addToCart(a.dataset.add, a); return; }
  const all = e.target.closest('[data-addall]');
  if (all) { all.dataset.addall.split(',').forEach(id => addToCart(id, null, true)); toast('Your three matches are in your vanity'); setTimeout(openCart, 250); }
});

function renderCart() {
  const body = $('#cartBody');
  const count = cart.reduce((s, l) => s + l.qty, 0);
  $('#cartCount').textContent = count;
  $('#cartItemsLabel').textContent = count === 1 ? '1 bottle' : `${count} bottles`;
  if (!cart.length) {
    body.innerHTML = `<div class="empty"><div class="ring">ø</div><p>Your vanity is empty.<br>Take the Fragrance Finder and let your nose decide.</p><a href="#finder" class="btn btn--ghost" id="emptyCta">Find my scent</a></div>`;
    $('#emptyCta').addEventListener('click', closeCart);
  } else {
    body.innerHTML = cart.map(l => { const p = P[l.id]; return `
      <div class="line" style="--c:${p.liquid}">
        <div class="mini">${bottle(p, { nolabel: true })}</div>
        <div><b>${p.brand === 'FragranceNet' ? '' : p.brand + ' '}${p.name}</b><small>${p.type}</small><br>
          <span class="qty"><button data-q="-1" data-id="${l.id}" aria-label="Decrease">−</button><span>${l.qty}</span><button data-q="1" data-id="${l.id}" aria-label="Increase">+</button></span></div>
        <div class="pr">${money(p.price * l.qty)}<s>${money(p.retail * l.qty)}</s><button class="rm" data-rm="${l.id}">Remove</button></div>
      </div>`; }).join('');
  }
  const wrap = $('#giftWrap').checked ? 4.99 : 0;
  const sub = cart.reduce((s, l) => s + P[l.id].price * l.qty, 0);
  const retail = cart.reduce((s, l) => s + P[l.id].retail * l.qty, 0);
  $('#subTotal').textContent = money(sub + wrap);
  $('#retailTotal').textContent = money(retail);
  $('#saveTotal').textContent = money(retail - sub);
  const prog = Math.min(sub / GIFT, 1) * 100;
  $('#shipBar').style.width = prog + '%'; $('#shipDrop').style.left = prog + '%';
  const tiers = $$('.ship__tiers span');
  tiers[0].classList.toggle('hit', sub >= FREE); tiers[1].classList.toggle('hit', sub >= GIFT);
  $('#shipMsg').innerHTML = sub >= GIFT ? '✦ <b>Free shipping</b> and a <b>free deluxe sample</b> unlocked'
    : sub >= FREE ? `Free shipping unlocked. Add <b>${money(GIFT - sub)}</b> for a free deluxe sample`
    : `Add <b>${money(FREE - sub)}</b> for free U.S. shipping`;
  // upsells: exclude ones in cart, add brand-relevant pick
  const inCart = new Set(cart.map(l => l.id));
  const ups = ['u1', 'u2', 'u3', 'u4', 's4', 'v3'].filter(id => !inCart.has(id));
  $('#upsellRail').innerHTML = ups.map(id => { const p = P[id]; return `
    <div class="up"><div class="mini">${bottle(p, { nolabel: true })}</div><div><b>${p.name}</b><small>${p.up || 'Pairs beautifully'}</small>
      <div class="row">${money(p.price)}<button class="plus" data-add="${id}" aria-label="Add ${p.name}">+</button></div></div></div>`; }).join('');
}
$('#cartBody').addEventListener('click', e => {
  const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]');
  if (q) { const l = cart.find(x => x.id === q.dataset.id); l.qty += +q.dataset.q; if (l.qty < 1) cart = cart.filter(x => x !== l); }
  if (rm) cart = cart.filter(x => x.id !== rm.dataset.rm);
  if (q || rm) { save(); renderCart(); }
});
$('#giftWrap').addEventListener('change', renderCart);
$$('[data-up]').forEach(b => b.addEventListener('click', () => $('#upsellRail').scrollBy({ left: +b.dataset.up * 210, behavior: 'smooth' })));
$('#checkoutBtn').addEventListener('click', () => toast(cart.length ? 'Design concept: checkout connects to the live store' : 'Add a bottle first'));
renderCart();

let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }

/* ------------------------------------------------------------------
   HEADER / NAV
------------------------------------------------------------------ */
const hdr = $('#hdr');
addEventListener('scroll', () => hdr.classList.toggle('is-scrolled', scrollY > 40), { passive: true });
$('#burger').addEventListener('click', () => $('#mobileNav').classList.toggle('on'));
$$('#mobileNav a').forEach(a => a.addEventListener('click', () => $('#mobileNav').classList.remove('on')));

/* ------------------------------------------------------------------
   SCROLL CHOREOGRAPHY
------------------------------------------------------------------ */
const ZONES = [
  { el: '#finder', c: [217, 160, 139] },
  { el: '.trust', c: [224, 165, 74] },
  ...CHAPTERS.map(c => ({ el: '#ch-' + c.id, c: c.mist })),
  { el: '#brands', c: [190, 110, 170] },
  { el: '#gifts', c: [224, 165, 74] },
  { el: '#reviews', c: [240, 200, 182] },
  { el: '.club', c: [224, 165, 74] }
];
if (hasGsap && window.ScrollTrigger) {
  ZONES.forEach(z => ScrollTrigger.create({ trigger: z.el, start: 'top 55%', end: 'bottom 55%', onToggle: s => { if (s.isActive) { col.target = z.c.slice(); document.documentElement.style.setProperty('--chap', `rgb(${z.c.join(',')})`); } } }));

  if (!reduce) {
    // hero intro
    gsap.from('.finder__intro > *', { y: 40, opacity: 0, duration: 1.1, stagger: .1, ease: 'power3.out', delay: .1 });
    gsap.from('.orbit', { scale: .94, opacity: 0, duration: 1.3, ease: 'power3.out', delay: .25 });

    CHAPTERS.forEach(c => {
      const sec = '#ch-' + c.id;
      gsap.fromTo(`${sec} .chapter__flood`, { clipPath: 'circle(0% at 50% 65%)' }, { clipPath: 'circle(120% at 50% 65%)', ease: 'none', scrollTrigger: { trigger: sec, start: 'top 90%', end: 'top 15%', scrub: .6 } });
      gsap.from(`${sec} .chapter__title .ln > span`, { yPercent: 110, duration: 1.1, stagger: .12, ease: 'power4.out', scrollTrigger: { trigger: sec, start: 'top 60%' } });
      gsap.from(`${sec} .chapter__copy > *`, { y: 30, opacity: 0, duration: .9, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: sec, start: 'top 55%' } });
      gsap.from(`${sec} .bottle-card`, { y: 120, opacity: 0, duration: 1.3, stagger: .14, ease: 'power3.out', scrollTrigger: { trigger: `${sec} .stage`, start: 'top 85%' } });
      gsap.fromTo(`${sec} .chapter__num`, { yPercent: -10 }, { yPercent: 30, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } });
      // auto-spritz the middle bottle once, as a cue
      ScrollTrigger.create({ trigger: `${sec} .stage`, start: 'top 55%', once: true, onEnter: () => setTimeout(() => { const w = $$(`${sec} .bottle-wrap`)[1]; if (w) { const n = nozzleOf($('svg', w)); spritz(n.x, n.y, c.mist.join(','), .8); } }, 900) });
    });

    gsap.from('.brands__copy > *, .brand-panel', { y: 40, opacity: 0, duration: 1, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: '#brands', start: 'top 70%' } });
    gsap.from('.gifts .sec-head > *, .gift', { y: 50, opacity: 0, duration: 1, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: '#gifts', start: 'top 70%' } });
    gsap.from('.reviews .sec-head > *', { y: 30, opacity: 0, duration: .9, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: '#reviews', start: 'top 70%' } });
    gsap.from('.bubble', { y: 80, scale: .85, opacity: 0, duration: 1.2, ease: 'back.out(1.4)', stagger: { each: .12, from: 'random' }, scrollTrigger: { trigger: '.bubble-field', start: 'top 80%' } });
    $$('.bubble').forEach((b, i) => gsap.to(b, { y: `+=${8 + (i % 3) * 5}`, x: `+=${(i % 2 ? -1 : 1) * 6}`, duration: 3 + (i % 4) * .6, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 1.5 + i * .2 }));
    gsap.from('.club__card', { y: 60, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.club', start: 'top 75%' } });
    gsap.to('#clubBottle svg', { rotate: 4, y: -10, duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  } else {
    $$('.chapter__flood').forEach(f => (f.style.clipPath = 'none'));
  }
} else {
  $$('.chapter__flood').forEach(f => (f.style.clipPath = 'none'));
}

// bubble parallax with cursor
if (!isTouch && !reduce) {
  const field = $('#bubbleField');
  field.addEventListener('pointermove', e => {
    const r = field.getBoundingClientRect(), dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5;
    $$('.bubble', field).forEach((b, i) => { const d = 6 + (i % 3) * 8; b.style.translate = `${-dx * d}px ${-dy * d}px`; });
  });
}
})();
