/* ==========================================================
   BOPZI: homepage concept (prototype logic)
   ========================================================== */
(() => {
'use strict';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const fmt = n => '$' + n.toFixed(2);
const INK = '#1D1433';

/* ----------------------------------------------------------
   1. PRODUCT ART: one consistent "studio" illustration style
   (stand-ins until the client's own 4-photo sets are shot)
   ---------------------------------------------------------- */
let uid = 0;
const shadow = '<ellipse cx="150" cy="268" rx="92" ry="11" fill="#1D1433" opacity=".13"/>';
const face = (cx, cy, s = 1) => `
  <g>
    <ellipse cx="${cx - 44 * s}" cy="${cy + 20 * s}" rx="${13 * s}" ry="${7 * s}" fill="#FF4FA3" opacity=".35"/>
    <ellipse cx="${cx + 44 * s}" cy="${cy + 20 * s}" rx="${13 * s}" ry="${7 * s}" fill="#FF4FA3" opacity=".35"/>
    <circle cx="${cx - 22 * s}" cy="${cy}" r="${15 * s}" fill="#fff" stroke="${INK}" stroke-width="${4.5 * s}"/>
    <circle cx="${cx + 22 * s}" cy="${cy}" r="${16 * s}" fill="#fff" stroke="${INK}" stroke-width="${4.5 * s}"/>
    <circle cx="${cx - 19 * s}" cy="${cy + 2 * s}" r="${8 * s}" fill="${INK}"/>
    <circle cx="${cx + 25 * s}" cy="${cy + 2 * s}" r="${8.5 * s}" fill="${INK}"/>
    <circle cx="${cx - 16 * s}" cy="${cy - 2 * s}" r="${2.8 * s}" fill="#fff"/>
    <circle cx="${cx + 28 * s}" cy="${cy - 2 * s}" r="${3 * s}" fill="#fff"/>
    <path d="M${cx - 13 * s} ${cy + 22 * s} Q${cx} ${cy + 36 * s} ${cx + 13 * s} ${cy + 22 * s}Z" fill="${INK}" stroke="${INK}" stroke-width="${3 * s}" stroke-linejoin="round"/>
    <path d="M${cx - 8 * s} ${cy + 23 * s} l${3.5 * s} ${7 * s} l${3.5 * s} ${-7 * s}Z" fill="#fff"/>
  </g>`;
const glitter = (pts) => pts.map(([x, y, r, c]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
const gloss = (x, y, rx, ry, rot = -30, o = .55) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="#fff" opacity="${o}"/>`;
const rad = (id, a, b, cx = '35%', cy = '30%') => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="80%"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const fuzz = (cx, cy, r, n = 34) => {
  let d = '';
  for (let i = 0; i <= n * 2; i++) {
    const a = Math.PI * 2 * i / (n * 2) - Math.PI / 2, rr = i % 2 ? r * .86 : r;
    const x = cx + rr * Math.cos(a), y = cy + rr * Math.sin(a);
    d += (i ? (i % 2 ? 'Q' : ' ') : 'M') + x.toFixed(1) + ' ' + y.toFixed(1) + ' ';
  }
  return d + 'Z';
};

const ART = {
  dumpling(u) {
    return `<defs>${rad(u, '#FFE6F1', '#FF7DB8')}</defs>${shadow}
    <path d="M150 74 q-14 -20 4 -32 q16 6 2 22" fill="#FFB3D6" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M46 205 C46 150 95 96 150 72 C205 96 254 150 254 205 C254 240 205 254 150 254 C95 254 46 240 46 205Z" fill="url(#${u})" stroke="${INK}" stroke-width="6"/>
    <g stroke="${INK}" stroke-width="3.5" opacity=".28" fill="none" stroke-linecap="round"><path d="M150 78 C128 96 108 112 92 140"/><path d="M150 78 C140 100 132 118 126 142"/><path d="M150 78 C160 100 168 118 174 142"/><path d="M150 78 C172 96 192 112 208 140"/></g>
    ${glitter([[80, 200, 3, '#fff'], [215, 210, 3.5, '#FFC21A'], [110, 230, 2.5, '#20B8C0'], [200, 168, 2.5, '#fff'], [232, 190, 2, '#B45CDC'], [70, 180, 2, '#FFC21A'], [180, 236, 3, '#fff'], [125, 128, 2.5, '#FFC21A'], [190, 130, 2, '#fff']])}
    ${gloss(92, 160, 15, 30)}${face(150, 188, 1)}`;
  },
  cheese(u) {
    return `<defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE98F"/><stop offset="1" stop-color="#FFB800"/></linearGradient></defs>${shadow}
    <path d="M38 214 L74 104 Q80 92 94 96 L254 146 Q266 150 266 162 L266 228 Q266 244 250 246 L54 250 Q38 250 38 234Z" fill="url(#${u})" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M74 104 Q80 92 94 96 L254 146 Q262 150 256 156 L62 160 Q52 160 56 150Z" fill="#FFF3B8" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <g fill="#E9A100" stroke="${INK}" stroke-width="3"><ellipse cx="70" cy="200" rx="13" ry="10"/><ellipse cx="236" cy="200" rx="14" ry="11"/><ellipse cx="120" cy="232" rx="9" ry="6"/><ellipse cx="220" cy="236" rx="8" ry="5"/></g>
    <ellipse cx="150" cy="130" rx="12" ry="6" fill="#F3C400" opacity=".7"/>
    ${gloss(60, 186, 6, 18, -10, .6)}${face(158, 200, .9)}`;
  },
  peanut(u) {
    return `<defs>${rad(u, '#FBE3C2', '#D79A57')}</defs>${shadow}
    <g stroke="${INK}" stroke-width="12"><circle cx="105" cy="168" r="72"/><circle cx="202" cy="150" r="64"/></g>
    <g fill="url(#${u})"><circle cx="105" cy="168" r="72"/><circle cx="202" cy="150" r="64"/></g>
    <g fill="#B9783A" opacity=".35">${[[70, 130], [95, 120], [130, 128], [60, 170], [150, 190], [180, 110], [215, 100], [240, 135], [235, 175], [205, 192], [80, 215], [125, 225]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g>
    ${gloss(72, 128, 12, 24)}${gloss(180, 108, 10, 20)}${face(110, 170, .85)}`;
  },
  ghost(u) {
    return `<defs>${rad(u, '#FFFFFF', '#D9CCFF')}</defs>${shadow}
    <path d="M68 240 L68 140 C68 84 106 52 150 52 C194 52 232 84 232 140 L232 240 Q215 222 199 240 Q182 258 165 240 Q150 224 135 240 Q118 258 101 240 Q85 222 68 240Z" fill="url(#${u})" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M68 170 q-28 -4 -30 22 q14 4 30 -6" fill="#F3EEFF" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M232 170 q28 -4 30 22 q-14 4 -30 -6" fill="#F3EEFF" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    ${glitter([[100, 200, 3, '#B45CDC'], [196, 206, 3, '#20B8C0'], [150, 220, 2.5, '#FF3E97'], [120, 90, 2.5, '#FFC21A']])}
    ${gloss(100, 100, 13, 26)}${face(150, 140, 1)}`;
  },
  strawberry(u) {
    return `<defs>${rad(u, '#FFB0BC', '#EE2F55')}</defs>${shadow}
    <path d="M150 256 C92 226 50 176 53 128 C56 90 92 76 122 87 C136 92 146 97 150 99 C154 97 164 92 178 87 C208 76 244 90 247 128 C250 176 208 226 150 256Z" fill="url(#${u})" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M150 104 L126 74 L146 84 L150 58 L156 84 L178 72 L160 102 L190 98 L162 112 L138 112 L110 98Z" fill="#45C46E" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <g fill="#FFE27A" stroke="${INK}" stroke-width="1.5">${[[90, 140], [205, 140], [80, 180], [220, 180], [115, 215], [185, 215], [150, 236], [110, 112], [192, 112]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3.5" ry="5.5"/>`).join('')}</g>
    ${gloss(86, 120, 11, 22)}${face(150, 160, .95)}`;
  },
  peach(u) {
    return `<defs>${rad(u, '#FFE0C9', '#FF7F63')}</defs>${shadow}
    <circle cx="150" cy="164" r="96" fill="url(#${u})" stroke="${INK}" stroke-width="6"/>
    <path d="M150 70 Q134 104 148 134" fill="none" stroke="#E2563A" stroke-width="5" stroke-linecap="round" opacity=".7"/>
    <path d="M152 70 q2 -22 -6 -30" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    <path d="M152 58 C170 30 214 34 222 46 C204 66 172 70 152 58Z" fill="#45C46E" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    ${gloss(96, 120, 14, 28)}${face(150, 182, .95)}`;
  },
  cube(u) {
    return `<defs><linearGradient id="${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#B8F1F1"/><stop offset="1" stop-color="#1FA9B3"/></linearGradient></defs>${shadow}
    <rect x="58" y="72" width="184" height="184" rx="46" fill="url(#${u})" stroke="${INK}" stroke-width="6"/>
    <rect x="80" y="94" width="140" height="140" rx="34" fill="#fff" opacity=".22"/>
    ${glitter([[120, 170, 6, 'rgba(255,255,255,.6)'], [180, 140, 9, 'rgba(255,255,255,.45)'], [170, 200, 5, 'rgba(255,255,255,.6)'], [110, 120, 4, 'rgba(255,255,255,.7)']])}
    <path d="M84 110 Q86 92 104 88" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".85"/>
    <circle cx="122" cy="86" r="5" fill="#fff" opacity=".85"/>`;
  },
  gumdrop(u) {
    return `<defs>${rad(u, '#FFC2DE', '#F23C93')}</defs>${shadow}
    <path d="M52 236 C52 124 94 70 150 70 C206 70 248 124 248 236 Q150 256 52 236Z" fill="url(#${u})" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <g fill="#fff" opacity=".8">${[[90, 150], [120, 120], [160, 104], [200, 130], [220, 180], [100, 200], [140, 170], [180, 160], [170, 220], [120, 230], [210, 220], [80, 190], [150, 140]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="6" height="6" rx="1.5" transform="rotate(${i * 27} ${x} ${y})"/>`).join('')}</g>
    ${gloss(98, 126, 13, 28)}`;
  },
  snowball(u) {
    return `<defs>${rad(u, '#FFFFFF', '#BFDDFB')}</defs>${shadow}
    <circle cx="150" cy="160" r="98" fill="url(#${u})" stroke="${INK}" stroke-width="6"/>
    <g>${Array.from({ length: 46 }, (_, i) => { const a = i * 2.39996, r = 12 * Math.sqrt(i) + 4; const x = 150 + r * Math.cos(a), y = 160 + r * Math.sin(a); return r < 88 ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(5 + (i % 3)).toFixed(1)}" fill="${i % 4 ? '#fff' : '#A9D2F7'}" stroke="#8DB7E0" stroke-width="1.2"/>` : ''; }).join('')}</g>
    ${gloss(104, 110, 14, 26, -30, .8)}`;
  },
  gummy(u) {
    return `<defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD38A"/><stop offset="1" stop-color="#FF8A1A"/></linearGradient></defs>${shadow}
    <g stroke="${INK}" stroke-width="12"><circle cx="106" cy="62" r="22"/><circle cx="194" cy="62" r="22"/><ellipse cx="150" cy="196" rx="72" ry="62"/><circle cx="150" cy="104" r="56"/><ellipse cx="84" cy="176" rx="20" ry="28"/><ellipse cx="216" cy="176" rx="20" ry="28"/><ellipse cx="112" cy="250" rx="26" ry="16"/><ellipse cx="188" cy="250" rx="26" ry="16"/></g>
    <g fill="url(#${u})"><circle cx="106" cy="62" r="22"/><circle cx="194" cy="62" r="22"/><ellipse cx="150" cy="196" rx="72" ry="62"/><circle cx="150" cy="104" r="56"/><ellipse cx="84" cy="176" rx="20" ry="28"/><ellipse cx="216" cy="176" rx="20" ry="28"/><ellipse cx="112" cy="250" rx="26" ry="16"/><ellipse cx="188" cy="250" rx="26" ry="16"/></g>
    <ellipse cx="150" cy="200" rx="40" ry="34" fill="#fff" opacity=".25"/>
    ${gloss(118, 84, 10, 20)}`;
  },
  swirl(u) {
    return `<defs><clipPath id="${u}c"><rect x="58" y="72" width="184" height="184" rx="46"/></clipPath></defs>${shadow}
    <rect x="58" y="72" width="184" height="184" rx="46" fill="#E9C6FA"/>
    <g clip-path="url(#${u}c)">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${-20 + i * 70} 290 C${30 + i * 70} 210 ${-10 + i * 70} 140 ${60 + i * 70} 60" stroke="${['#FF7DB8', '#7FE0E2', '#FFD95A'][i % 3]}" stroke-width="26" fill="none" opacity=".9"/>`).join('')}</g>
    <rect x="58" y="72" width="184" height="184" rx="46" fill="none" stroke="${INK}" stroke-width="6"/>
    <path d="M84 110 Q86 92 104 88" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".85"/>`;
  },
  dreamdrop(u) {
    return `<defs>${rad(u, '#E7DEFF', '#7B61FF')}</defs>${shadow}
    <path d="M150 46 C190 108 242 150 242 196 C242 242 200 264 150 264 C100 264 58 242 58 196 C58 150 110 108 150 46Z" fill="url(#${u})" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    ${glitter([[120, 190, 3, '#fff'], [180, 210, 3.5, '#FFC21A'], [150, 160, 2.5, '#fff'], [200, 180, 2.5, '#FF7DB8'], [110, 230, 2.5, '#fff'], [170, 240, 2, '#7FE0E2'], [140, 120, 2, '#FFC21A'], [95, 200, 2, '#FF7DB8']])}
    ${gloss(108, 170, 12, 28, -20, .6)}`;
  },
  mystery(u) {
    return `<defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9A6F2"/><stop offset="1" stop-color="#9B3FCB"/></linearGradient></defs>${shadow}
    <rect x="62" y="110" width="176" height="146" rx="18" fill="url(#${u})" stroke="${INK}" stroke-width="6"/>
    <rect x="48" y="84" width="204" height="44" rx="14" fill="#E3BBF6" stroke="${INK}" stroke-width="6"/>
    <rect x="138" y="84" width="24" height="172" fill="#FFC21A" stroke="${INK}" stroke-width="5"/>
    <path d="M150 84 C120 40 88 62 110 82 Z M150 84 C180 40 212 62 190 82Z" fill="#FFC21A" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <text x="100" y="205" font-family="Lilita One, sans-serif" font-size="58" fill="#fff" stroke="${INK}" stroke-width="5" paint-order="stroke">?</text>
    <text x="178" y="205" font-family="Lilita One, sans-serif" font-size="58" fill="#fff" stroke="${INK}" stroke-width="5" paint-order="stroke">?</text>`;
  },
  'mini-monster'(u) {
    return `<defs>${rad(u, '#FF9BCB', '#E01F7E')}</defs>
    <path d="${fuzz(150, 150, 136)}" fill="url(#${u})" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>${face(150, 140, 2.2)}`;
  }
};
const art = kind => { const u = 'a' + (++uid); return `<svg viewBox="0 0 300 300" aria-hidden="true">${ART[kind] ? ART[kind](u) : ''}</svg>`; };
const paintArt = (root = document) => $$('[data-art]', root).forEach(el => { if (!el.dataset.painted) { el.insertAdjacentHTML('afterbegin', art(el.dataset.art)); el.dataset.painted = 1; } });

/* ----------------------------------------------------------
   2. PRODUCTS
   MAGNA-TILES names, prices and photos: official magnatiles.com catalogue.
   BOPZI and NeeDoh: names and prices from Walmart listings (placeholder prices).
   ---------------------------------------------------------- */
const MT = f => `https://cdn.shopify.com/s/files/1/0734/5009/4831/files/${f}&width=600`;
const P = [
  { id: 'bopzi-dumpling', brand: 'BOPZI', name: 'Jumbo Glitter Dumpling Squishy', type: 'squish', price: 14.95, was: 24.99, art: 'dumpling', bg: '#FFE3F0', ages: [3, 5, 8, 13], age: '3+', spec: '4.7 in', rating: 4.8, reviews: 2140, badge: ['own', 'Bestseller'], stock: 7, pop: 100, calm: 1 },
  { id: 'needoh-cube', brand: 'NeeDoh', name: 'NeeDoh Nice Cube', type: 'squish', price: 9.99, was: null, art: 'cube', bg: '#DDF6F6', ages: [5, 8, 13], age: '3+', spec: '2.5 in cube', rating: 4.9, reviews: 3412, badge: ['hot', 'Viral'], pop: 98, calm: 1 },
  { id: 'mt-classic100', brand: 'MAGNA-TILES', name: 'Classic™ 100 Piece Set', type: 'build', price: 119.99, was: 139.99, img: MT('25Classic100_FR11_RGB.jpg?v=1748977990'), bg: '#F3F0FA', ages: [3, 5, 8], age: '3+', spec: '100 pcs', rating: 4.9, reviews: 1876, badge: ['hot', 'Top gift'], pop: 97 },
  { id: 'bopzi-cheese', brand: 'BOPZI', name: 'Jumbo Cheese Squishy', type: 'squish', price: 13.74, was: 24.99, art: 'cheese', bg: '#FFF2C7', ages: [5, 8, 13], age: '3+', spec: '5.1 in', rating: 4.7, reviews: 864, badge: ['own', 'BOPZI'], pop: 92, calm: 1 },
  { id: 'needoh-gumdrop', brand: 'NeeDoh', name: 'NeeDoh Gumdrop', type: 'squish', price: 12.99, was: 14.99, art: 'gumdrop', bg: '#FFE3F0', ages: [3, 5, 8], age: '3+', spec: '3 in', rating: 4.8, reviews: 1290, badge: [], pop: 90, calm: 1 },
  { id: 'mt-classic32', brand: 'MAGNA-TILES', name: 'Classic™ 32 Piece Set', type: 'build', price: 49.99, was: null, img: MT('25Classic32_FR11_RGB.jpg?v=1748978065'), bg: '#F3F0FA', ages: [3, 5], age: '3+', spec: '32 pcs', rating: 4.9, reviews: 2210, badge: [], pop: 89 },
  { id: 'bopzi-ghost', brand: 'BOPZI', name: 'Glow Ghost Squishy', type: 'squish', price: 14.95, was: 22.99, art: 'ghost', bg: '#EFE4FB', ages: [8, 13], age: '3+', spec: '4.5 in', rating: 4.8, reviews: 512, badge: ['new', 'New'], stock: 11, pop: 88, calm: 1 },
  { id: 'mt-castle48', brand: 'MAGNA-TILES', name: 'Castle Deluxe™ 48 Piece Set', type: 'build', price: 69.99, was: null, img: MT('24CastleDLX_FR11_RGB.jpg?v=1751909420'), bg: '#F3F0FA', ages: [3, 5, 8], age: '3+', spec: '48 pcs', rating: 4.8, reviews: 640, badge: [], pop: 86 },
  { id: 'needoh-snowball', brand: 'NeeDoh', name: 'NeeDoh Snowball Crunch', type: 'squish', price: 7.98, was: 10.98, art: 'snowball', bg: '#E3F1FF', ages: [5, 8, 13], age: '3+', spec: '2.5 in', rating: 4.7, reviews: 980, badge: [], pop: 85, calm: 1 },
  { id: 'bopzi-strawberry', brand: 'BOPZI', name: 'Jumbo Strawberry Squishy', type: 'squish', price: 13.74, was: 19.99, art: 'strawberry', bg: '#FFE0E4', ages: [3, 5], age: '3+', spec: '4.3 in', rating: 4.7, reviews: 433, badge: ['own', 'BOPZI'], pop: 84 },
  { id: 'mt-space32', brand: 'MAGNA-TILES', name: 'Space™ 32 Piece Set', type: 'build', price: 49.99, was: null, img: MT('24Space_FR11_RGB.jpg?v=1751909278'), bg: '#F3F0FA', ages: [5, 8], age: '3+', spec: '32 pcs', rating: 4.8, reviews: 702, badge: [], pop: 83 },
  { id: 'needoh-dream', brand: 'NeeDoh', name: 'NeeDoh Dream Drop', type: 'squish', price: 9.99, was: null, art: 'dreamdrop', bg: '#E8E4FF', ages: [8, 13], age: '3+', spec: '3.5 in', rating: 4.6, reviews: 377, badge: ['new', 'New'], pop: 80, calm: 1 },
  { id: 'mt-rail33', brand: 'MAGNA-TILES', name: 'Rail Racers™ 33 Piece Set', type: 'build', price: 39.99, was: null, img: MT('25Rail_Racers_pkg_FR11_RGB.jpg?v=1748984882'), bg: '#F3F0FA', ages: [5, 8], age: '3+', spec: '33 pcs', rating: 4.7, reviews: 318, badge: ['new', 'New'], pop: 79 },
  { id: 'bopzi-peanut', brand: 'BOPZI', name: 'Jumbo Peanut Squishy', type: 'squish', price: 13.74, was: 19.99, art: 'peanut', bg: '#F7EBDD', ages: [5, 8], age: '3+', spec: '5.5 in', rating: 4.6, reviews: 288, badge: ['own', 'BOPZI'], stock: 5, pop: 77, calm: 1 },
  { id: 'needoh-gummy', brand: 'NeeDoh', name: 'NeeDoh Gummy Bear', type: 'squish', price: 9.99, was: null, art: 'gummy', bg: '#FFEBD2', ages: [3, 5], age: '3+', spec: '3 in', rating: 4.7, reviews: 690, badge: [], pop: 76, calm: 1 },
  { id: 'mt-micro70', brand: 'MAGNA-TILES', name: 'microMAGS™ 70 Piece Set', type: 'build', price: 49.99, was: null, img: MT('24MicroMAGS_FR11_RGB.jpg?v=1751909299'), bg: '#F3F0FA', ages: [8, 13], age: '3+', spec: '70 pcs', rating: 4.7, reviews: 415, badge: [], pop: 75 },
  { id: 'bopzi-peach', brand: 'BOPZI', name: 'Jumbo Peach Squishy', type: 'squish', price: 13.74, was: 19.99, art: 'peach', bg: '#FFE6D6', ages: [8, 13], age: '3+', spec: '4.5 in', rating: 4.7, reviews: 301, badge: ['own', 'BOPZI'], pop: 74 },
  { id: 'needoh-swirl', brand: 'NeeDoh', name: 'NeeDoh Swirl Nice Cube', type: 'squish', price: 11.99, was: 14.99, art: 'swirl', bg: '#F1E3FA', ages: [8, 13], age: '3+', spec: '2.5 in cube', rating: 4.8, reviews: 522, badge: [], pop: 73, calm: 1 },
  { id: 'mt-dolphin', brand: 'MAGNA-TILES', name: 'Dolphin Bay™ 13 Piece Set', type: 'build', price: 19.99, was: null, img: MT('26Dolphin_Bay_FR1_RGB.jpg?v=1778176930'), bg: '#F3F0FA', ages: [3, 5], age: '3+', spec: '13 pcs', rating: 4.8, reviews: 96, badge: ['new', 'New'], pop: 70 },
  { id: 'mt-travel26', brand: 'MAGNA-TILES', name: 'microMAGS Travel™ 26 Piece Set', type: 'build', price: 19.99, was: null, img: MT('25MM_Travel_FR11_RGB.jpg?v=1775146261'), bg: '#F3F0FA', ages: [8, 13], age: '3+', spec: '26 pcs', rating: 4.7, reviews: 240, badge: [], pop: 68 }
];
// impulse add-ons for the side cart (not in the main grid)
const EXTRAS = [
  { id: 'mystery-squish', brand: 'BOPZI', name: 'Mystery Mini Squish', price: 4.99, was: 9.99, art: 'mystery', bg: '#F1E3FA', tag: '-50%' },
  { id: 'mt-cars', brand: 'MAGNA-TILES', name: 'Cars 2 Piece Expansion', price: 14.99, was: null, img: MT('25Cars_GY_FR11_RGB.jpg?v=1749133033'), bg: '#F3F0FA', tag: 'Add-on' },
  { id: 'mt-bin', brand: 'MAGNA-TILES', name: 'MAGNA-TILES Storage Bin', price: 24.99, was: null, img: MT('25Storage_Bin_FR11.jpg?v=1749503587'), bg: '#F3F0FA', tag: 'Pairs well' }
];
const ALL = [...P, ...EXTRAS];
const byId = id => ALL.find(p => p.id === id);
const thumb = p => p.img ? `<img src="${p.img}" alt="${p.name}" loading="lazy">` : art(p.art);
['needoh-snowball', 'needoh-cube'].forEach(id => EXTRAS.splice(1, 0, byId(id)));

/* ----------------------------------------------------------
   3. PRODUCT GRID + FILTERS
   ---------------------------------------------------------- */
const F = { type: 'all', age: 'all', brand: 'all', sort: 'pop', u20: false, q: '' };
const grid = $('#productGrid');
const favs = new Set(JSON.parse(localStorage.getItem('bopzi-favs') || '[]'));

function cardHTML(p) {
  const save = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
  const badges = [];
  if (save >= 15) badges.push(`<span class="badge badge--sale">-${save}%</span>`);
  if (p.badge && p.badge[0]) badges.push(`<span class="badge badge--${p.badge[0]}">${p.badge[1]}</span>`);
  return `<article class="card" style="--bg:${p.bg}">
    <div class="card__media">
      <div class="badges">${badges.join('')}</div>
      <button class="card__fav ${favs.has(p.id) ? 'is-on' : ''}" data-fav="${p.id}" aria-label="Save ${p.name}"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></button>
      ${thumb(p)}
      <button class="btn btn--pink btn--block card__quick" data-add="${p.id}">Quick add +</button>
    </div>
    <div class="card__body">
      <span class="card__brand">${p.brand}</span>
      <h3 class="card__name">${p.name}</h3>
      <div class="card__meta"><span>Ages ${p.age}</span><span>${p.spec}</span></div>
      <div class="card__rating"><span class="stars">★★★★★</span> ${p.rating} (${p.reviews.toLocaleString()})</div>
      <div class="card__price"><b>${fmt(p.price)}</b>${p.was ? `<s>${fmt(p.was)}</s><em>Save ${fmt(p.was - p.price)}</em>` : ''}</div>
      ${p.stock ? `<div class="card__stock">Only ${p.stock} left</div>` : ''}
      <button class="btn btn--pink btn--block card__add" data-add="${p.id}">Add to bag</button>
    </div>
  </article>`;
}
function renderGrid() {
  let list = P.filter(p =>
    (F.type === 'all' || p.type === F.type) &&
    (F.age === 'all' || p.ages.includes(+F.age)) &&
    (F.brand === 'all' || p.brand === F.brand) &&
    (!F.u20 || p.price < 20));
  const s = { pop: (a, b) => b.pop - a.pop, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, save: (a, b) => ((b.was || b.price) - b.price) - ((a.was || a.price) - a.price) }[F.sort];
  list.sort(s);
  grid.innerHTML = list.map(cardHTML).join('');
  $$('.card', grid).forEach((c, i) => c.style.animationDelay = (i * 0.035) + 's');
  $('#gridEmpty').hidden = list.length > 0;
  $('#shopCount').textContent = `${list.length} toy${list.length === 1 ? '' : 's'}`;
}
function setChip(group, val) {
  F[group] = val;
  $$(`.chips[data-group="${group}"] .chip`).forEach(c => c.classList.toggle('is-on', c.dataset.val === String(val)));
}
$$('.chips').forEach(g => g.addEventListener('click', e => {
  const c = e.target.closest('.chip'); if (!c) return;
  setChip(g.dataset.group, c.dataset.val); renderGrid();
}));
$('#brandSelect').addEventListener('change', e => { F.brand = e.target.value; renderGrid(); });
$('#sortSelect').addEventListener('change', e => { F.sort = e.target.value; renderGrid(); });
$('#under20').addEventListener('change', e => { F.u20 = e.target.checked; renderGrid(); });
function resetFilters() {
  setChip('type', 'all'); setChip('age', 'all'); F.brand = 'all'; F.u20 = false;
  $('#brandSelect').value = 'all'; $('#under20').checked = false;
}
$('#resetFilters').addEventListener('click', () => { resetFilters(); renderGrid(); });

// links that pre-filter the grid (nav, categories, brand cards)
document.addEventListener('click', e => {
  const a = e.target.closest('[data-filter-type],[data-filter-brand],[data-filter-price]');
  if (!a) return;
  resetFilters();
  if (a.dataset.filterType) setChip('type', a.dataset.filterType);
  if (a.dataset.filterBrand) { F.brand = a.dataset.filterBrand; $('#brandSelect').value = F.brand; }
  if (a.dataset.filterPrice) { F.u20 = true; $('#under20').checked = true; }
  renderGrid();
});
$$('.age').forEach(b => b.addEventListener('click', () => {
  resetFilters(); setChip('age', b.dataset.age); renderGrid();
  $('#shop').scrollIntoView({ behavior: 'smooth' });
  toast(`Showing toys for ages ${b.querySelector('b').textContent}${b.dataset.age === '13' ? '' : ' yrs'}`);
}));
grid.addEventListener('click', e => {
  const f = e.target.closest('[data-fav]'); if (!f) return;
  const id = f.dataset.fav;
  favs.has(id) ? favs.delete(id) : favs.add(id);
  f.classList.toggle('is-on', favs.has(id));
  localStorage.setItem('bopzi-favs', JSON.stringify([...favs]));
  toast(favs.has(id) ? '💖 Saved to your wishlist' : 'Removed from wishlist');
});

/* ----------------------------------------------------------
   4. SEARCH
   ---------------------------------------------------------- */
const sIn = $('#searchInput'), sOut = $('#searchResults');
sIn.addEventListener('input', () => {
  const q = sIn.value.trim().toLowerCase();
  if (!q) { sOut.hidden = true; return; }
  const hits = P.filter(p => (p.name + ' ' + p.brand + ' ' + p.type).toLowerCase().includes(q)).slice(0, 6);
  sOut.innerHTML = hits.length ? hits.map(p => `<div class="sr" data-add="${p.id}"><span class="sr__img" style="--bg:${p.bg}">${thumb(p)}</span><span><b>${p.name}</b><small>${fmt(p.price)} · tap to add</small></span></div>`).join('') : `<p class="sr-none">No matches for “${sIn.value}”. Try “squishy” or “tiles”.</p>`;
  sOut.hidden = false;
});
document.addEventListener('click', e => { if (!e.target.closest('.search,.search-results')) sOut.hidden = true; });

/* ----------------------------------------------------------
   5. CART (premium side cart with upsells)
   ---------------------------------------------------------- */
const FREE_SHIP = 49, GIFT_AT = 75, SHIP_FEE = 5.99, WRAP = 3.99;
let cart = JSON.parse(localStorage.getItem('bopzi-cart') || '[]');
let code = localStorage.getItem('bopzi-code') || '';
let lastRemoved = null, prevSub = 0, reserveEnd = 0;
const body = document.body;

const lineTotal = l => l.price * l.qty;
const merchSub = () => cart.reduce((s, l) => s + lineTotal(l), 0);
function addToCart(id, opts = {}) {
  const p = byId(id); if (!p) return;
  const price = opts.price ?? p.price;
  const tag = opts.tag || '';
  const ex = cart.find(l => l.id === id && l.price === price);
  if (ex) ex.qty += opts.qty || 1;
  else cart.push({ id, qty: opts.qty || 1, price, was: p.was || (price < p.price ? p.price : null), tag });
  if (!reserveEnd) reserveEnd = Date.now() + 10 * 60 * 1000;
  saveCart(); renderCart();
  bumpCount();
}
function saveCart() { localStorage.setItem('bopzi-cart', JSON.stringify(cart)); }
function bumpCount() { $$('[data-cart-count]').forEach(c => { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }); }

function totals() {
  const sub = merchSub();
  const disc = code === 'WILD20' ? sub * .2 : 0;
  const after = sub - disc;
  const wrap = $('#giftWrap').checked ? WRAP : 0;
  const ship = after >= FREE_SHIP || !cart.length ? 0 : SHIP_FEE;
  const savings = cart.reduce((s, l) => s + ((l.was || l.price) - l.price) * l.qty, 0) + disc + (after >= GIFT_AT ? 9.99 : 0);
  return { sub, disc, after, wrap, ship, total: after + wrap + ship, savings };
}

function renderCart() {
  const t = totals();
  const count = cart.reduce((s, l) => s + l.qty, 0);
  $$('[data-cart-count]').forEach(c => { c.textContent = count; c.style.display = count ? '' : 'none'; });
  $('#cartQty').textContent = count ? `(${count})` : '';
  body.classList.toggle('cart-empty', !cart.length);
  $('#cartEmpty').hidden = !!cart.length;

  // items
  const items = cart.map((l, i) => {
    const p = byId(l.id);
    return `<li class="ci" style="--bg:${p.bg}" data-i="${i}">
      <div class="ci__img">${thumb(p)}</div>
      <div><div class="ci__name">${p.name}</div><div class="ci__sub">${p.brand}${p.spec ? ' · ' + p.spec : ''}</div>${l.tag ? `<span class="ci__tag">${l.tag}</span>` : ''}
        <div class="qty"><button data-q="-1" aria-label="Decrease">−</button><span>${l.qty}</span><button data-q="1" aria-label="Increase">+</button></div></div>
      <div class="ci__right"><div class="ci__price"><b>${fmt(lineTotal(l))}</b>${l.was ? `<s>${fmt(l.was * l.qty)}</s>` : ''}</div><button class="ci__rm" data-rm>Remove</button></div>
    </li>`;
  });
  if (t.after >= GIFT_AT) items.push(`<li class="ci ci--gift" style="--bg:#F1E3FA"><div class="ci__img">${art('mystery')}</div><div><div class="ci__name">FREE Mystery Squish 🎁</div><div class="ci__sub">Unlocked at $${GIFT_AT}</div><span class="ci__tag">Gift</span></div><div class="ci__right"><div class="ci__price"><b>FREE</b><s>$9.99</s></div></div></li>`);
  $('#cartItems').innerHTML = items.join('');

  // goal bar
  const pct = Math.min(100, t.after / GIFT_AT * 100);
  $('#goalFill').style.width = pct + '%';
  $('#pt1').classList.toggle('is-hit', t.after >= FREE_SHIP);
  $('#pt2').classList.toggle('is-hit', t.after >= GIFT_AT);
  const gm = $('#goalMsg'), goal = $('#cartGoal');
  if (t.after < FREE_SHIP) { gm.innerHTML = `You're <b>${fmt(FREE_SHIP - t.after)}</b> away from <b>FREE shipping</b> 🚚`; goal.classList.remove('is-win'); }
  else if (t.after < GIFT_AT) { gm.innerHTML = `✅ Free shipping unlocked! Add <b>${fmt(GIFT_AT - t.after)}</b> for a <b>FREE Mystery Squish</b> 🎁`; goal.classList.remove('is-win'); }
  else { gm.innerHTML = '🎉 You unlocked FREE shipping + a FREE Mystery Squish!'; goal.classList.add('is-win'); }
  if (prevSub < FREE_SHIP && t.after >= FREE_SHIP && cart.length) { confetti(); toast('🚚 Woohoo! FREE shipping unlocked'); }
  else if (prevSub < GIFT_AT && t.after >= GIFT_AT) { confetti(); toast('🎁 FREE Mystery Squish added!'); }
  prevSub = t.after;

  // smart add-on: the one item that closes the gap
  const smart = $('#smartAdd');
  const target = t.after < FREE_SHIP ? FREE_SHIP : t.after < GIFT_AT ? GIFT_AT : 0;
  if (cart.length && target) {
    const gap = target - t.after;
    const pick = [...EXTRAS, ...P].filter(p => !cart.some(l => l.id === p.id) && p.price >= gap).sort((a, b) => a.price - b.price)[0];
    if (pick && pick.price - gap < 20) {
      smart.innerHTML = `<span class="smart__img" style="background:${pick.bg}">${thumb(pick)}</span><p>Add <b>${pick.name}</b> for ${fmt(pick.price)} and unlock <b>${target === FREE_SHIP ? 'FREE shipping' : 'a FREE gift'}</b></p><button class="btn btn--pink" data-add="${pick.id}" data-no-open>Add</button>`;
      smart.hidden = false;
    } else smart.hidden = true;
  } else smart.hidden = true;

  // upsells
  $('#upsellTrack').innerHTML = EXTRAS.map(p => {
    const added = cart.some(l => l.id === p.id);
    return `<div class="up"><div class="up__img" style="--bg:${p.bg}">${p.tag ? `<em>${p.tag}</em>` : ''}${thumb(p)}</div><b>${p.name}</b><div class="up__price">${fmt(p.price)}${p.was ? `<s>${fmt(p.was)}</s>` : ''}</div><button data-add="${p.id}" data-no-open class="${added ? 'is-added' : ''}">${added ? '✓ Added' : '+ Add'}</button></div>`;
  }).join('');

  // summary
  $('#sumSub').textContent = fmt(t.sub);
  $('#sumSave').textContent = '−' + fmt(t.savings);
  $('#sumSaveRow').style.display = t.savings > 0 ? '' : 'none';
  $('#sumShip').innerHTML = t.ship ? fmt(t.ship) : '<b style="color:var(--green)">FREE</b>';
  $('#sumTotal').textContent = fmt(t.total);
  $('#codeMsg').textContent = code ? `✓ ${code} applied: 20% off (−${fmt(t.disc)})` : '';
}

$('#cartItems').addEventListener('click', e => {
  const li = e.target.closest('.ci'); if (!li || li.dataset.i === undefined) return;
  const i = +li.dataset.i;
  const q = e.target.closest('[data-q]');
  if (q) {
    cart[i].qty += +q.dataset.q;
    if (cart[i].qty < 1) return removeLine(i, li);
    saveCart(); renderCart();
  }
  if (e.target.closest('[data-rm]')) removeLine(i, li);
});
function removeLine(i, li) {
  lastRemoved = { line: cart[i], i };
  li.classList.add('is-out');
  setTimeout(() => {
    cart.splice(i, 1); saveCart(); renderCart();
    $('#undoText').textContent = `Removed ${byId(lastRemoved.line.id).name}`;
    $('#cartUndo').hidden = false;
    clearTimeout(removeLine.t); removeLine.t = setTimeout(() => $('#cartUndo').hidden = true, 5000);
  }, 280);
}
$('#undoBtn').addEventListener('click', () => {
  if (!lastRemoved) return;
  cart.splice(lastRemoved.i, 0, lastRemoved.line); lastRemoved = null;
  $('#cartUndo').hidden = true; saveCart(); renderCart();
});
$$('[data-up]').forEach(b => b.addEventListener('click', () => $('#upsellTrack').scrollBy({ left: b.dataset.up * 180, behavior: 'smooth' })));
$('#giftWrap').addEventListener('change', renderCart);
$('#codeForm').addEventListener('submit', e => {
  e.preventDefault();
  const v = $('#codeInput').value.trim().toUpperCase();
  if (v === 'WILD20') { code = v; localStorage.setItem('bopzi-code', v); renderCart(); toast('🎉 20% off applied'); }
  else { $('#codeMsg').textContent = 'Hmm, that code didn\'t work. Try WILD20'; $('#codeMsg').style.color = '#E0461F'; setTimeout(() => $('#codeMsg').style.color = '', 2500); }
});
$('#checkoutBtn').addEventListener('click', () => toast('🔒 Prototype: this goes to Shopify checkout'));
$$('.xp').forEach(b => b.addEventListener('click', () => toast(`⚡ Prototype: opens ${b.getAttribute('aria-label')} express checkout`)));

function openCart() { body.classList.add('cart-open'); $('#cart').setAttribute('aria-hidden', 'false'); }
function closeCart() { body.classList.remove('cart-open'); $('#cart').setAttribute('aria-hidden', 'true'); }
document.addEventListener('click', e => {
  if (e.target.closest('[data-open-cart]')) { e.preventDefault(); openCart(); }
  if (e.target.closest('[data-close-cart]')) closeCart();
  const add = e.target.closest('[data-add]');
  if (add) {
    e.preventDefault();
    const id = add.dataset.add, over = add.dataset.priceOverride;
    flyToCart(add, byId(id));
    addToCart(id, over ? { price: +over, tag: 'Toy of the Month' } : {});
    sOut.hidden = true;
    if (add.dataset.noOpen === undefined) setTimeout(openCart, 450);
    else toast(`Added ${byId(id).name}`);
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); closePop(); closeMenu(); } });

// swipe down to close on mobile
let ty = null;
$('.cart__head').addEventListener('touchstart', e => ty = e.touches[0].clientY, { passive: true });
$('.cart__head').addEventListener('touchend', e => { if (ty !== null && e.changedTouches[0].clientY - ty > 60) closeCart(); ty = null; });

function flyToCart(from, p) {
  const src = from.closest('.card')?.querySelector('.card__media') || from;
  const r = src.getBoundingClientRect();
  const targets = $$('[data-open-cart]').filter(t => t.offsetParent);
  const tgt = targets.find(t => t.closest('.appbar') && getComputedStyle($('.appbar')).display !== 'none') || $('.cart-btn');
  if (!tgt || !p) return;
  const tr = tgt.getBoundingClientRect();
  const f = document.createElement('div');
  f.className = 'fly'; f.style.background = p.bg; f.innerHTML = thumb(p);
  f.style.left = (r.left + r.width / 2 - 35) + 'px'; f.style.top = (r.top + r.height / 2 - 35) + 'px';
  document.body.appendChild(f);
  requestAnimationFrame(() => {
    f.style.transform = `translate(${tr.left + tr.width / 2 - (r.left + r.width / 2)}px, ${tr.top + tr.height / 2 - (r.top + r.height / 2)}px) scale(.2)`;
    f.style.opacity = '.4';
  });
  setTimeout(() => f.remove(), 800);
}

// reservation timer + delivery estimate
function tickCart() {
  if (cart.length) {
    if (!reserveEnd) reserveEnd = Date.now() + 10 * 60 * 1000;
    let left = Math.max(0, reserveEnd - Date.now());
    if (!left) { reserveEnd = Date.now() + 10 * 60 * 1000; left = 600000; }
    $('#reserveTimer').textContent = `${Math.floor(left / 60000)}:${String(Math.floor(left / 1000) % 60).padStart(2, '0')}`;
  }
  const now = new Date();
  const cut = new Date(now); cut.setHours(14, 0, 0, 0);
  const ms = cut - now;
  $('#cutoff').textContent = ms > 0 ? `order in ${Math.floor(ms / 3600000)}h ${Math.floor(ms / 60000) % 60}m to ship today` : 'ships first thing tomorrow';
}
function etaText() {
  const add = n => { const d = new Date(); let c = 0; while (c < n) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) c++; } return d; };
  const o = { weekday: 'short', month: 'short', day: 'numeric' };
  return `${add(2).toLocaleDateString('en-US', o)} – ${add(4).toLocaleDateString('en-US', o)}`;
}
$('#etaDate').textContent = etaText();

/* ----------------------------------------------------------
   6. TOY OF THE MONTH COUNTDOWN
   ---------------------------------------------------------- */
const dealEnd = (() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth() + 1, 0, 23, 59, 59); })();
function tickDeal() {
  const ms = Math.max(0, dealEnd - Date.now());
  const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
  const p = n => String(n).padStart(2, '0');
  $$('[data-countdown]').forEach(el => el.textContent = `${d}d ${p(h)}:${p(m)}:${p(s)}`);
  const map = { d, h, m, s };
  $$('[data-cd]').forEach(el => el.textContent = p(map[el.dataset.cd]));
}
setInterval(() => { tickDeal(); tickCart(); }, 1000);

/* ----------------------------------------------------------
   7. TOY FINDER QUIZ
   ---------------------------------------------------------- */
const Q = {}; let picks = [];
const steps = $$('.quiz__step');
function goStep(n) {
  steps.forEach(s => s.classList.toggle('is-on', +s.dataset.step === n));
  $('#quizBar').style.width = [8, 40, 72, 100][n] + '%';
}
$('#quiz').addEventListener('click', e => {
  const b = e.target.closest('[data-q]'); if (!b) return;
  Q[b.dataset.q] = b.dataset.v;
  const cur = +b.closest('.quiz__step').dataset.step;
  if (cur < 2) return goStep(cur + 1);
  // score products
  const age = +Q.age, budget = +Q.budget;
  picks = P.filter(p => p.ages.includes(age) && p.price <= budget)
    .map(p => ({ p, s: p.pop + (Q.vibe === p.type ? 60 : 0) + (Q.vibe === 'calm' && p.calm ? 60 : 0) + (p.brand === 'BOPZI' ? 8 : 0) }))
    .sort((a, b) => b.s - a.s).slice(0, 3).map(x => x.p);
  if (picks.length < 3) picks = [...picks, ...P.filter(p => p.price <= Math.max(budget, 20) && !picks.includes(p))].slice(0, 3);
  const why = p => Q.vibe === 'build' && p.type === 'build' ? 'Builds focus & creativity' : Q.vibe === 'calm' && p.calm ? 'Great for calm-down time' : p.brand === 'BOPZI' ? 'Our own fan favorite' : 'Top-rated for this age';
  $('#quizPicks').innerHTML = picks.map(p => `<div class="qp"><div class="qp__img" style="--bg:${p.bg}">${thumb(p)}</div><b>${p.name}</b><span>${fmt(p.price)}</span><small class="qp__why">${why(p)}</small></div>`).join('');
  const total = picks.reduce((s, p) => s + p.price, 0);
  $('#quizAddAll').textContent = `Add all 3: ${fmt(total * .9)} (save ${fmt(total * .1)})`;
  goStep(3);
});
$('#quizRestart').addEventListener('click', () => goStep(0));
$('#quizAddAll').addEventListener('click', e => {
  picks.forEach(p => addToCart(p.id, { price: +(p.price * .9).toFixed(2), tag: 'Finder pick −10%' }));
  flyToCart(e.currentTarget, picks[0]);
  setTimeout(openCart, 400);
});

/* ----------------------------------------------------------
   8. BUNDLE BUILDER: "Squish Squad"
   ---------------------------------------------------------- */
const squishies = P.filter(p => p.type === 'squish');
let squad = [];
const tierPct = n => n >= 4 ? .2 : n === 3 ? .15 : n === 2 ? .1 : 0;
$('#bundlePick').innerHTML = squishies.map(p => `<button class="bp" data-b="${p.id}"><span class="bp__check">✓</span><span class="bp__qty"></span><span class="bp__img" style="--bg:${p.bg}">${art(p.art)}</span><b>${p.name.replace('Squishy', '').replace('NeeDoh ', 'NeeDoh ')}</b><small>${fmt(p.price)}</small></button>`).join('');
$('#bundlePick').addEventListener('click', e => {
  const b = e.target.closest('[data-b]'); if (!b) return;
  const id = b.dataset.b;
  if (squad.includes(id)) squad = squad.filter(x => x !== id);
  else if (squad.length < 6) squad.push(id);
  else toast('Max 6 in a squad');
  renderBundle();
});
function renderBundle() {
  $$('.bp').forEach(b => b.classList.toggle('is-on', squad.includes(b.dataset.b)));
  const slots = Array.from({ length: Math.max(4, squad.length) }, (_, i) => {
    const p = squad[i] && byId(squad[i]);
    return p ? `<div class="slot is-full" style="--bg:${p.bg}">${art(p.art)}</div>` : `<div class="slot">+</div>`;
  });
  $('#bundleSlots').innerHTML = slots.slice(0, 4).join('');
  const n = squad.length, pct = tierPct(n);
  const was = squad.reduce((s, id) => s + byId(id).price, 0);
  $('#bundleBar').style.width = Math.min(100, n / 4 * 100) + '%';
  $$('.tiers span').forEach(s => s.classList.toggle('is-hit', +s.dataset.tier === Math.min(4, n)));
  const next = n < 2 ? `Add ${2 - n} more to unlock <b>10% off</b>` : n === 2 ? 'Add 1 more to bump it to <b>15% off</b>' : n === 3 ? 'Add 1 more for the max <b>20% off</b> 🔥' : `Max savings unlocked: <b>20% off</b> 🎉`;
  $('#bundleMsg').innerHTML = next;
  $('#bundleWas').textContent = pct ? fmt(was) : '';
  $('#bundleNow').textContent = fmt(was * (1 - pct));
  const btn = $('#bundleAdd');
  btn.disabled = n < 2;
  btn.textContent = n < 2 ? 'Pick at least 2' : `Add squad to bag: save ${fmt(was * pct)}`;
}
$('#bundleAdd').addEventListener('click', e => {
  const pct = tierPct(squad.length);
  squad.forEach(id => addToCart(id, { price: +(byId(id).price * (1 - pct)).toFixed(2), tag: `Squad −${pct * 100}%` }));
  flyToCart(e.currentTarget, byId(squad[0]));
  squad = []; renderBundle(); confetti();
  setTimeout(openCart, 400);
});

/* ----------------------------------------------------------
   9. MYSTERY DISCOUNT POP-UP (pop a bubble)
   ---------------------------------------------------------- */
const pop = $('#pop');
function openPop() { pop.classList.add('is-open'); pop.setAttribute('aria-hidden', 'false'); $('#popTab').hidden = true; sessionStorage.setItem('bopzi-pop', 1); }
function closePop() {
  if (!pop.classList.contains('is-open')) return;
  pop.classList.remove('is-open'); pop.setAttribute('aria-hidden', 'true');
  if (!code) $('#popTab').hidden = false;
}
$$('[data-close-pop]').forEach(b => b.addEventListener('click', closePop));
pop.addEventListener('click', e => { if (e.target === pop) closePop(); });
$('#popTab').addEventListener('click', openPop);
$$('.bubble').forEach(b => b.addEventListener('click', () => {
  b.classList.add('is-popped');
  confetti(40);
  setTimeout(() => { $('#popStage').hidden = true; $('#popWon').hidden = false; }, 450);
}));
$('#popForm').addEventListener('submit', e => {
  e.preventDefault();
  code = 'WILD20'; localStorage.setItem('bopzi-code', code); renderCart();
  $('#popWon').hidden = true; $('#popDone').hidden = false; confetti();
});
if (!sessionStorage.getItem('bopzi-pop') && !code) {
  const t = setTimeout(openPop, 9000);
  document.addEventListener('mouseout', function exit(e) {
    if (!e.relatedTarget && e.clientY < 10) { clearTimeout(t); if (!sessionStorage.getItem('bopzi-pop')) openPop(); document.removeEventListener('mouseout', exit); }
  });
} else if (!code) $('#popTab').hidden = false;

/* ----------------------------------------------------------
   10. "ASK BOP" ASSISTANT (scripted preview of the AI helper)
   ---------------------------------------------------------- */
const bop = $('#bop'), log = $('#bopLog');
const quick = ['🎁 Gift for a 4-year-old', '📦 When will it arrive?', '🔎 Track my order', '↩️ Returns', '🧲 Are MAGNA-TILES real?'];
$('#bopQuick').innerHTML = quick.map(q => `<button>${q}</button>`).join('');
let bopStarted = false;
function say(html, who = 'bot') {
  const m = document.createElement('div'); m.className = 'msg msg--' + who; m.innerHTML = html; log.appendChild(m); log.scrollTop = log.scrollHeight;
}
function botReply(html) {
  const t = document.createElement('div'); t.className = 'msg msg--bot typing'; t.innerHTML = '<i></i><i></i><i></i>'; log.appendChild(t); log.scrollTop = log.scrollHeight;
  setTimeout(() => { t.remove(); say(html); }, 700 + Math.random() * 500);
}
function answer(q) {
  const s = q.toLowerCase();
  const n = (s.match(/\d+/) || [])[0];
  if (/track|where.*order|order #|#\d/.test(s)) return 'Sure! In the live store I\'ll pull your order instantly. For example: <b>Order #10482</b> shipped yesterday with USPS and is <b>out for delivery today</b> 🚚. You\'ll also get text updates.';
  if (/arriv|ship|deliver|when/.test(s)) return `Orders placed before 2pm ET ship <b>today</b>. Standard delivery arrives <b>${etaText()}</b>, and it's <b>free over $49</b>.`;
  if (/return|refund|exchange/.test(s)) return 'Easy: <b>30-day happy returns</b>. Just tell me your order number and I\'ll email a prepaid label. 💛';
  if (/magna|tile|real|authentic|fake/.test(s)) return 'Yes, 100% authentic MAGNA-TILES®, straight from official stock. Every set connects with every other set, so they grow with your kiddo.';
  if (n || /gift|age|old|year|recommend|kid|son|daughter/.test(s)) {
    const age = n ? +n : 5;
    const band = age <= 4 ? 3 : age <= 7 ? 5 : age <= 12 ? 8 : 13;
    const recs = P.filter(p => p.ages.includes(band)).sort((a, b) => b.pop - a.pop).slice(0, 2);
    return `For a ${n ? age + '-year-old' : 'kiddo that age'}, families love:<br>${recs.map(p => `• <b>${p.name}</b>, ${fmt(p.price)}`).join('<br>')}<br><button class="btn btn--pink" data-add="${recs[0].id}" data-no-open>Add ${recs[0].name.split(' ').slice(0, 3).join(' ')}</button>`;
  }
  return 'Great question! I can help with gift ideas by age, delivery dates, tracking and returns. Try one of the buttons below 👇';
}
function openBop() {
  bop.classList.add('is-open'); bop.setAttribute('aria-hidden', 'false');
  if (!bopStarted) { bopStarted = true; botReply('Hey! I\'m <b>Bop</b> 👋 Need a gift idea, a delivery date or help with an order? Ask me anything.'); }
}
$('#bopBtn').addEventListener('click', () => bop.classList.contains('is-open') ? (bop.classList.remove('is-open'), bop.setAttribute('aria-hidden', 'true')) : openBop());
$('#bopClose').addEventListener('click', () => { bop.classList.remove('is-open'); bop.setAttribute('aria-hidden', 'true'); });
$('#bopQuick').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; say(b.textContent, 'me'); botReply(answer(b.textContent)); });
$('#bopForm').addEventListener('submit', e => { e.preventDefault(); const i = e.target.querySelector('input'); const v = i.value.trim(); if (!v) return; say(v.replace(/</g, '&lt;'), 'me'); i.value = ''; botReply(answer(v)); });

/* ----------------------------------------------------------
   11. UI POLISH: menu, header, parallax, reveal, toast, confetti
   ---------------------------------------------------------- */
const menu = $('#menu');
function closeMenu() { menu.classList.remove('is-open'); menu.setAttribute('aria-hidden', 'true'); }
$('[data-open-menu]').addEventListener('click', () => { menu.classList.add('is-open'); menu.setAttribute('aria-hidden', 'false'); });
$$('[data-close-menu]').forEach(b => b.addEventListener('click', closeMenu));
menu.addEventListener('click', e => { if (e.target === menu) closeMenu(); });

const header = $('.header');
addEventListener('scroll', () => header.classList.toggle('is-stuck', scrollY > 10), { passive: true });

// app bar active state
const appLinks = $$('.appbar a');
const io2 = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) appLinks.forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === '#' + en.target.id || (en.target.classList.contains('hero') && a.getAttribute('href') === '#top')));
}), { threshold: .4 });
['.hero', '#shop', '#finder', '#deal'].forEach(s => $(s) && io2.observe($(s)));

// hero parallax
const stage = $('#heroStage');
if (matchMedia('(pointer:fine)').matches) {
  addEventListener('mousemove', e => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    $$('.float', stage).forEach(f => { const d = +f.dataset.depth; f.style.transform = `translate(${x * d}px, ${y * d}px)`; });
  }, { passive: true });
}

// scroll reveal
$$('.sec-head, .cats, .ages__grid, .brands__grid, .photos__row, .review-cards, .quiz, .bundle__in, .acc').forEach(el => el.classList.add('rv'));
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { threshold: .12 });
$$('.rv').forEach(el => io.observe(el));

// fake forms
$$('[data-fake-form]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); f.hidden = true; f.nextElementSibling.hidden = false; confetti(50); }));

let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-on'), 2400); }
function confetti(n = 90) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = $('#confetti'), cols = ['#20B8C0', '#FF3E97', '#B45CDC', '#FFC21A', '#22B573'];
  for (let i = 0; i < n; i++) {
    const c = document.createElement('i');
    c.style.left = Math.random() * 100 + 'vw'; c.style.background = cols[i % cols.length];
    c.style.animationDuration = 1.6 + Math.random() * 1.6 + 's'; c.style.animationDelay = Math.random() * .3 + 's';
    c.style.transform = `rotate(${Math.random() * 360}deg)`;
    if (i % 3 === 0) c.style.borderRadius = '50%';
    box.appendChild(c); setTimeout(() => c.remove(), 3600);
  }
}

/* ----------------------------------------------------------
   INIT
   ---------------------------------------------------------- */
// hero floating products
const fl = { f1: 'dumpling', f2: 'ghost', f3: 'cube', f5: 'strawberry' };
Object.entries(fl).forEach(([c, k]) => $('.' + c).insertAdjacentHTML('afterbegin', art(k)));
paintArt();
renderGrid();
renderBundle();
prevSub = totals().after;
renderCart();
tickDeal(); tickCart();
})();
