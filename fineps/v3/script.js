/* FinePS — shared core (header, menus, search, cart, quote form, units, catalog) */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = v => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const money = n => '$' + n.toFixed(2);
  const icon = (id, cls = 'ic') => `<svg class="${cls}"><use href="#i-${id}"/></svg>`;
  const B = document.body.dataset.base || '';
  const im = n => B + '../images/' + n + '.webp';
  const fine = matchMedia('(hover:hover) and (pointer:fine)');

  /* ================= Units (mm / inch) ================= */
  let UNIT = 'in';
  try { UNIT = localStorage.getItem('fineps-unit') === 'mm' ? 'mm' : 'in'; } catch (e) {}
  const mmNum = inch => { const v = inch * 25.4; return v < 10 ? v.toFixed(1).replace(/\.0$/, '') : String(Math.round(v)); };
  const frac = s => s.includes('/') ? s.split('/').reduce((a, b) => parseFloat(a) / parseFloat(b)) : parseFloat(s);
  function fmtSize(s) {
    if (!s) return '';
    const nums = String(s).match(/\d+\/\d+|\d*\.?\d+/g) || [];
    if (UNIT === 'mm') return nums.map(n => mmNum(frac(n))).join('–') + ' mm';
    if (/^\d\.\d{3}$/.test(s)) return s.replace(/^0/, '') + '"';
    return /"$/.test(s) ? s : s + '"';
  }
  function fmtLen(k) {
    if (!k) return '';
    const ft = k.match(/^(\d+)ft$/);
    if (ft) return UNIT === 'mm' ? (ft[1] * 0.3048).toFixed(1).replace(/\.0$/, '') + ' m' : (+ft[1]).toLocaleString() + ' ft';
    return k;
  }
  const fmtYd = yd => UNIT === 'mm' ? (yd * 0.9144).toFixed(1) + ' m' : yd + ' yd';
  const unitWord = () => UNIT === 'mm' ? 'mm' : 'inches';

  /* ================= Catalog ================= */
  const CAT = (window.FINEPS_CATALOG || []).map(p => {
    if (p.f === 'netting' && !p.s) { const m = p.t.match(/(\d?\.\d+)\D{0,4}to\s*(\d?\.\d+)/i); if (m) p.s = (m[1].startsWith('.') ? '0' + m[1] : m[1]) + '–' + m[2] + '"'; else if (/450/.test(p.t)) p.s = '4.50–5.00"'; }
    return p;
  });
  const RENAME = {
    '96-inch-adjustable-bug-seal-press-fit-door-seal': '0.340" Adjustable Press Fit-In Bug Seal for Sliding Screen Doors – 8 ft length',
    '96-inch-adjustable-vinyl-bug-strip-black-screen-door-seal': '0.440" Adjustable Black Vinyl Bug Seal for Screen Doors – 8 ft length'
  };
  CAT.forEach(p => { if (RENAME[p.h]) p.t = RENAME[p.h]; });
  const BY = Object.fromEntries(CAT.map(p => [p.h, p]));
  /* Nick's shipping weights (lb per unit), from his product sheet */
  const WEIGHT = {"green-pet-tape-1-inch-x-72-yard-single-roll": 1.0, "green-pet-tape-2-inch-x-72-yard-single-roll": 1.3, "green-pet-tape-3-inch-x-72-yard-single-roll": 1.5, "green-pet-tape-4-x-72-yard-single-roll-copy": 2.0, "green-pet-tape-5-inch-x-72-yard-single-roll": 2.5, "green-pet-tape-6-inch-x-72-yard-single-roll": 3.0, "glass-cloth-tape-1-5-inch-x-32-yard-single-roll": 0.9, "glass-cloth-tape-2-inch-x-32-yard-single-roll": 1.3, "glass-cloth-tape-3-inch-x-32-yard-single-roll": 1.5, "glass-cloth-tape-4-inch-x-32-yard-single-roll": 2.0, "glass-cloth-tape-5-inch-x-32-yard-single-roll": 2.5, "glass-cloth-tape-6-inch-x-32-yard-single-roll": 3.0, "low-temperature-paper-masking-tape": 0.5, "low-temperature-paper-masking-tape-1-inch-x-54-yard-single-roll": 0.9, "low-temperature-paper-masking-tape-1-5-inch-x-54-yard-single-roll": 1.3, "low-temperature-paper-masking-tape-2-inch-x-54-yard-single-roll": 1.5, "low-temperature-paper-masking-tape-3-inch-x-54-yard-single-roll": 2.0, "mesh-protective-sleeves-1x4-to-1x2-inch": 20.0, "protective-netting-0-500-to-1-inch-diameter-sleeve": 22.0, "mesh-protective-sleeves-1-to-2-inch": 23.0, "poly200green-net": 24.0, "poly250white-net": 20.0, "poly300red-net": 28.0, "poly350black-net": 20.0, "poly400gray-net": 25.0, "poly450brown-net": 20.0, "poly500orange-net": 20.0, "0-105-inch-window-screen-spline": 17.0, "0-110-inch-window-screen-spline": 17.0, "0-120-inch-window-screen-spline": 17.0, "0-125-inch-round-screen-spline-100ft-black": 0.8, "0-125-inch-window-screen-spline": 17.0, "0-125-inch-window-screen-spline-250ft": 2.2, "0-130-inch-window-screen-spline-100ft-black": 0.95, "0-130-inch-window-screen-spline": 17.0, "0-135-inch-window-screen-spline": 17.0, "0-135-inch-window-screen-spline-250ft": 2.4, "0-140-inch-round-screen-spline-15lb-black": 17.0, "0-140-inch-window-screen-spline-250ft": 2.5, "0-145-inch-round-screen-spline-100ft-black": 1.0, "0-145-inch-window-screen-spline": 17.0, "0-145-window-screen-spline-250ft-roll-black": 3.0, "0-150-inch-round-screen-spline-100ft-black": 1.1, "0-150-inch-window-screen-spline": 17.0, "0-150-inch-window-screen-spline-250ft": 3.3, "0-155-inch-screen-spline-15lb-roll": 17.0, "0-155-inch-window-screen-spline-250ft": 3.4, "0-160-inch-window-screen-spline": 17.0, "0-165-inch-round-screen-spline-100ft-black": 1.5, "0-165-diameter-serrated-screen-retainer-spline-bulk-roll": 17.0, "0-165-inch-window-screen-spline-250ft": 4.1, "0-170-inch-window-screen-spline": 17.0, "0-175-inch-round-screen-spline-100ft-black": 1.6, "0-175-inch-window-screen-spline": 17.0, "0-175-inch-round-screen-spline-250ft-black": 4.5, "0-180-inch-round-screen-spline-100ft-black": 1.7, "0-180-inch-window-screen-spline": 17.0, "0-185-inch-screen-retainer-spline-black-100ft": 2.0, "0-185-inch-window-screen-spline": 17.0, "0-185-inch-window-screen-spline-250ft-roll": 4.8, "0-190-screen-spline-15lb-roll-round-retainer-spline-black": 17.0, "0-195-inch-window-screen-spline": 17.0, "0-200-screen-spline-round-retainer-15lb-roll": 17.0, "0-205-inch-window-screen-spline": 17.0, "0-210-inch-window-screen-spline": 17.0, "0-215-inch-window-screen-spline": 17.0, "0-220-inch-window-screen-spline": 17.0, "0-225-inch-window-screen-spline": 17.0, "0-230-inch-screen-spline": 17.0, "0-235-inch-screen-spline": 17.0, "0-240-inch-window-screen-spline": 17.0, "0-245-inch-window-screen-spline": 17.0, "0-250-inch-screen-spline-15lb-black-roll": 17.0, "0-290-inch-flat-screen-spline-1000ft": 16.0, "flat-screen-spline-0-290-100ft-flat-retainer-spline": 1.5, "0-290-inch-flat-screen-spline-250ft": 3.6, "0-290-inch-flat-screen-spline-500ft": 6.7, "0-315-inch-flat-screen-spline-1000ft": 17.0, "0-315-inch-flat-screen-spline-100ft-black": 2.0, "0-315-inch-flat-screen-spline-250ft": 4.6, "0-315-inch-flat-screen-spline-500ft": 8.1, "0-090-inch-gray-smooth-screen-spline-100ft": 0.7, "0-110-inch-smooth-vinyl-screen-spline-gray-100ft": 0.8, "screen-roller-tool-door-window-screen-installation-repair": 0.5, "96-inch-adjustable-bug-seal-press-fit-door-seal": 0.7, "96-inch-adjustable-vinyl-bug-strip-black-screen-door-seal": 0.9, "7-16-inch-window-screen-clips-diecast-zinc-fasteners": 3.0};
  const num = s => { if (!s) return 999; const m = String(s).match(/\d+\/\d+|\d*\.?\d+/); return m ? frac(m[0]) : 999; };
  const short = p => p.t.replace(/\s*[|–-]\s*(Flexible Polyethylene.*|Durable.*|Easy.*)$/i, '').replace(/\s+/g, ' ');
  const TAPE_F = ['pet', 'dots', 'glass', 'paper'];
  const singles = f => CAT.filter(p => p.f === f && p.s && (TAPE_F.includes(f) ? p.k === 'Single roll' : p.k !== 'Case'));
  const famAll = f => CAT.filter(p => p.f === f);
  const minP = list => list.length ? Math.min(...list.map(p => p.p)) : 0;
  const ns = (p, n) => Array.from({ length: n }, (_, i) => 'ns-' + p + '-' + i);
  const NETGAL = { Poly32: ns('poly32', 5), Poly50: ns('poly50', 7), Poly100: ns('poly100', 7), Poly200: ['n-netting-green', ...ns('poly200', 2)], Poly250: ns('poly250', 3), Poly300: ns('poly300', 3), Poly350: ns('poly350', 3), Poly400: ns('poly400', 3), Poly450: ns('poly450', 3), Poly500: ns('poly500', 1) };
  const imgFor = p => {
    if (p.f === 'netting') { const ni = NET.find(r => Math.abs(r[0] - num(p.s)) < .01); return ni ? NETGAL[ni[1]][0] : 'ns-poly300-0'; }
    if (p.f === 'spline') return p.k === '15 lb roll' ? 'p-spline-15lb' : p.k === '100ft' ? 'cut-spline-coil' : 'p-spline-reel';
    if (p.f === 'flat') { const z = num(p.s) > .3 ? '315' : '290'; return p.k === '1000ft' ? 'p-fl290-1000' : p.k === '100ft' ? 'p-fl' + z + '-100' : p.k === '250ft' && z === '315' ? 'p-fl315-250' : 'p-fl' + z + '-500'; }
    return ({ pet: 'cut-green-tape', dots: 'cut-green-dots', glass: 'cut-glass-cloth', paper: 'cut-paper-tape', spiral: 'cut-spiral-wrap', smooth: 'cut-smooth-spline', tool: 'cut-roller-tool', bugseal: 'cut-bug-seal', clips: 'cut-screen-clips', spring: 'cut-tender-spring' })[p.f];
  };

  /* ================= Illustrations for upcoming lines ================= */
  function roll(c, edge, core = '#F2F1EC') {
    return `<svg class="ill" viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="104" rx="40" ry="6" fill="rgba(17,26,21,.12)"/><path d="M22 40v40c0 12 17 22 38 22s38-10 38-22V40" fill="${edge}"/><ellipse cx="60" cy="40" rx="38" ry="22" fill="${c}"/><ellipse cx="60" cy="40" rx="20" ry="11" fill="${core}"/><ellipse cx="60" cy="40" rx="16" ry="8.5" fill="#fff" opacity=".85"/><path d="M28 52c8 8 20 11 32 11" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
  }
  const ILL = {
    hpaper: roll('#EADDB4', '#D8C68F'), polyimide: roll('#D99A2B', '#B97A15'), alu: roll('#D9DEE2', '#AEB6BD'), ds: roll('#FAFAF7', '#E1DED5'), vinyl: roll('#3D7BD6', '#2A5DAE'), silicone: roll('#D6533A', '#B13D27'),
    diecut: `<svg class="ill" viewBox="0 0 120 120" aria-hidden="true"><g fill="#B63B28" transform="translate(1.6 2.4)"><path fill-rule="evenodd" d="M10 40h52v50H10ZM22 52v16h18V52ZM46 76a4 4 0 1 0 .01 0ZM18 80a3 3 0 1 0 .01 0Z"/><path fill-rule="evenodd" d="M86 16a18 18 0 1 0 .01 0Zm0 10a8 8 0 1 0 .01 0Z"/><path fill-rule="evenodd" d="M30 14h34a6 6 0 0 1 6 6v6a6 6 0 0 1-6 6H30a6 6 0 0 1-6-6v-6a6 6 0 0 1 6-6Zm8 5a4 4 0 1 0 .01 0Zm18 0a4 4 0 1 0 .01 0Z"/><ellipse cx="92" cy="72" rx="16" ry="12"/><path fill-rule="evenodd" d="M70 92h20v18H70Zm6 6v6h8v-6Z"/><path d="M96 96h14l-4 16H92Z"/></g><g fill="#DB5640"><path fill-rule="evenodd" d="M10 40h52v50H10ZM22 52v16h18V52ZM46 76a4 4 0 1 0 .01 0ZM18 80a3 3 0 1 0 .01 0Z"/><path fill-rule="evenodd" d="M86 16a18 18 0 1 0 .01 0Zm0 10a8 8 0 1 0 .01 0Z"/><path fill-rule="evenodd" d="M30 14h34a6 6 0 0 1 6 6v6a6 6 0 0 1-6 6H30a6 6 0 0 1-6-6v-6a6 6 0 0 1 6-6Zm8 5a4 4 0 1 0 .01 0Zm18 0a4 4 0 1 0 .01 0Z"/><ellipse cx="92" cy="72" rx="16" ry="12"/><path fill-rule="evenodd" d="M70 92h20v18H70Zm6 6v6h8v-6Z"/><path d="M96 96h14l-4 16H92Z"/></g></svg>`,
    cap: `<svg class="ill" viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="104" rx="36" ry="6" fill="rgba(17,26,21,.12)"/><path d="M34 36h52v54c0 7-12 12-26 12s-26-5-26-12Z" fill="#D6533A"/><ellipse cx="60" cy="36" rx="26" ry="9" fill="#E8735B"/><ellipse cx="60" cy="36" rx="17" ry="5.5" fill="#B83F29"/><path d="M42 48v40" stroke="#fff" stroke-opacity=".3" stroke-width="4" stroke-linecap="round"/></svg>`,
    plug: `<svg class="ill" viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="106" rx="30" ry="5" fill="rgba(17,26,21,.12)"/><path d="M38 30h44l-10 70H48Z" fill="#3D7BD6"/><ellipse cx="60" cy="30" rx="22" ry="7" fill="#6A9BE6"/><path d="M46 40l6 54" stroke="#fff" stroke-opacity=".3" stroke-width="4" stroke-linecap="round"/></svg>`,
    pulltab: `<svg class="ill" viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="106" rx="30" ry="5" fill="rgba(17,26,21,.12)"/><path d="M42 44h36l-8 58H50Z" fill="#E2A32B"/><ellipse cx="60" cy="44" rx="18" ry="6" fill="#F0BF5C"/><path d="M60 40V24a10 10 0 1 1 20 0v6" fill="none" stroke="#E2A32B" stroke-width="7" stroke-linecap="round"/></svg>`,
    shook: `<svg class="ill" viewBox="0 0 120 120" aria-hidden="true"><path d="M60 14c-14 0-14 22 0 22s14 22 0 22-14 22 0 22 14 22 0 22" fill="none" stroke="#7C868D" stroke-width="6" stroke-linecap="round"/><path d="M60 14c-14 0-14 22 0 22" fill="none" stroke="#B5BDC2" stroke-width="2" stroke-linecap="round"/></svg>`,
    jhook: `<svg class="ill" viewBox="0 0 120 120" aria-hidden="true"><path d="M60 12v60a16 16 0 1 1-32 0v-6" fill="none" stroke="#7C868D" stroke-width="6" stroke-linecap="round"/><circle cx="60" cy="12" r="5" fill="none" stroke="#7C868D" stroke-width="4"/></svg>`,
    rack: `<svg class="ill" viewBox="0 0 120 120" aria-hidden="true"><path d="M20 22h80" stroke="#5E676E" stroke-width="7" stroke-linecap="round"/><g fill="none" stroke="#7C868D" stroke-width="4" stroke-linecap="round"><path d="M36 22v40a8 8 0 1 1-16 0"/><path d="M60 22v52a8 8 0 1 1-16 0"/><path d="M84 22v40a8 8 0 1 1-16 0"/></g></svg>`
  };
  const visual = (x, cls = '') => x.img ? `<img src="${im(x.img)}" alt="" loading="lazy" class="${cls}">` : ILL[x.ill];

  /* ---------- extra illustrations ---------- */
  const hook = d => `<svg class="ill" viewBox="0 0 120 120" aria-hidden="true"><path d="${d}" fill="none" stroke="#6F7A81" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  Object.assign(ILL, {
    blue: roll('#2F6FE0', '#2254AE'), pblue: roll('#4F8FE0', '#3570BF'), porange: roll('#F28A2E', '#C96B16'), red: roll('#D64A33', '#AE3522'), clear: roll('#E6F0F4', '#C7D6DD'), sand: roll('#F4F4F0', '#D9D9D2'), ptfe: roll('#EDEDE8', '#CFCFC7'), copper: roll('#D2894A', '#A9692F'),
    disc: `<svg class="ill" viewBox="0 0 120 120" aria-hidden="true"><g fill="#4CB24F"><circle cx="40" cy="44" r="18"/><circle cx="82" cy="44" r="14" opacity=".8"/><circle cx="58" cy="82" r="16" opacity=".9"/></g></svg>`,
    donut: `<svg class="ill" viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="#4CB24F" stroke-width="12"><circle cx="42" cy="46" r="18"/><circle cx="80" cy="78" r="16" opacity=".8"/></g></svg>`,
    square: `<svg class="ill" viewBox="0 0 120 120" aria-hidden="true"><g fill="#4CB24F"><rect x="20" y="24" width="38" height="38" rx="5"/><rect x="66" y="30" width="34" height="22" rx="5" opacity=".8"/><rect x="40" y="70" width="44" height="26" rx="5" opacity=".9"/></g></svg>`,
    pulldisc: `<svg class="ill" viewBox="0 0 120 120" aria-hidden="true"><circle cx="54" cy="60" r="28" fill="#4CB24F"/><path d="M78 52h24v16H78" fill="#7CCB7E"/></svg>`,
    flangecap: `<svg class="ill" viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="98" rx="40" ry="9" fill="#C04A33"/><path d="M40 40h40v56H40Z" fill="#D6533A"/><ellipse cx="60" cy="40" rx="20" ry="7" fill="#E8735B"/></svg>`,
    vinylcap: `<svg class="ill" viewBox="0 0 120 120" aria-hidden="true"><path d="M38 34h44v56c0 6-10 10-22 10s-22-4-22-10Z" fill="#2F6FE0"/><ellipse cx="60" cy="34" rx="22" ry="7" fill="#6A9BE6"/></svg>`,
    flangeplug: `<svg class="ill" viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="34" rx="32" ry="9" fill="#E0A32E"/><path d="M44 36h32l-6 62H50Z" fill="#E9B54C"/></svg>`,
    hollow: `<svg class="ill" viewBox="0 0 120 120" aria-hidden="true"><path d="M38 30h44l-10 70H48Z" fill="#D6533A"/><ellipse cx="60" cy="30" rx="22" ry="7" fill="#E8735B"/><ellipse cx="60" cy="30" rx="10" ry="3.5" fill="#8E2E1E"/></svg>`,
    tube: `<svg class="ill" viewBox="0 0 120 120" aria-hidden="true"><path d="M20 80c20-40 60-40 80-10" fill="none" stroke="#D6533A" stroke-width="14" stroke-linecap="round"/><path d="M20 80c20-40 60-40 80-10" fill="none" stroke="#F0A08F" stroke-width="5" stroke-linecap="round"/></svg>`,
    chook: hook('M60 14v20a22 22 0 1 1-22 22'), vhook: hook('M60 14v30l-22 40M60 44l22 40'), twist: hook('M60 14v44M60 58h24v24'), snap: hook('M48 20h24v52a12 12 0 1 1-24 0V40'),
    spring: hook('M60 12v14m0 0c10 0 10 8 0 8s-10 8 0 8 10 8 0 8-10 8 0 8v20a12 12 0 1 1-20 6'), claw: hook('M60 14v40M60 54l-22 30M60 54l22 30M60 54v34'), ss: hook('M60 14v56a16 16 0 1 1-32 0'), shook2: ILL.shook
  });

  /* ================= Masking tape types ================= */
  const MASK = [
    { id: 'pet', n: 'Polyester Tape – Green', s: 'Polyester Green', pfx: 'FGPT', mil: '2 mil', fam: 'pet', img: 'cut-green-tape', temp: 'Up to 428°F (220°C)', tnote: 'Continuous use to 356°F (180°C), short-term to 428°F (220°C). Holds through powder-coat, E-coat and Cerakote cures.', adh: 'Silicone', yd: 72, best: 'Powder coating, E-coating, plating', badge: 'Best seller', thick: true,
      d: 'Engineered for high-heat finishing lines. Our green polyester tape gives sharp masking lines and peels off clean with no adhesive residue. The 2-mil polyester film resists tearing and shrinking in cure ovens, and the silicone adhesive holds firmly on metal, glass and composites. Ideal for powder coating, E-coating, Cerakote, anodizing and plating.' },
    { id: 'blue', img: 'p-bluepet-1', n: 'Polyester Tape – Blue', s: 'Polyester Blue', pfx: 'FBPT', temp: 'Up to 428°F (220°C)', tnote: 'Continuous use to 356°F (180°C), short-term to 428°F (220°C).', adh: 'Silicone', best: 'Powder coating, E-coating, plating', ill: 'blue', soon: true, yd: 72, isNew: true, opts: '1, 2 & 5 mil', d: 'Blue polyester (PET) masking tape with silicone adhesive for high-temperature masking in powder coating and plating. 72 yd (66 m) rolls.' },
    { id: 'red', n: 'Polyester Tape – Red High Tack', s: 'Polyester Red High Tack', d: 'Red polyester masking tape with a high-tack adhesive for parts where standard tape lifts. Available on request – tell us the width and quantity.', ill: 'red', soon: true },
    { id: 'polyimide', img: 'p-polyimide-1', n: 'Gold Polyimide Tape', pfx: 'FGPMT', s: 'Polyimide', ill: 'polyimide', soon: true, temp: 'Up to 500°F (260°C)', tnote: 'For solder masking and very high heat.', adh: 'Silicone', best: 'Electronics, wave solder, high heat', yd: 72, isNew: true, d: 'Gold (amber) polyimide film tape with silicone adhesive for extreme heat and electronics. It withstands 500°F (260°C), resists chemicals and solvents, and masks PCB gold fingers through wave solder, reflow and dip. Also used as a release surface for parts cured at high temperature. 72 yd (66 m) rolls.' },
    { id: 'glass', n: 'Glass Cloth Tape', pfx: 'FGCT', s: 'Glass Cloth', fam: 'glass', img: 'cut-glass-cloth', temp: '−100°F to 500°F (−73°C to 260°C)', tnote: 'For extreme heat where plastic or paper tapes would fail: thermal and plasma spray, heat treating.', adh: 'Silicone', yd: 32, best: 'Thermal spray, heavy industrial finishing',
      d: 'Built for extreme heat and abrasion. A woven fiberglass backing with silicone adhesive handles −100°F to 500°F (−73°C to 260°C), flame and thermal spray without charring or lifting. It conforms to irregular surfaces and also insulates motors, coils and transformers.' },
    { id: 'vinyl', n: 'Yellow Plating Vinyl Tape', s: 'Plating Vinyl', ill: 'vinyl', soon: true, d: 'Yellow vinyl tape for plating and anodizing lines. It conforms tightly and seals edges against plating solutions. Available on request – tell us the width and quantity.' },
    { id: 'paper', n: 'Low-Temp Paper Masking Tape', s: 'Low Temp Paper', pfx: 'FPTLP', fam: 'paper', img: 'cut-paper-tape', temp: 'Up to 176°F (80°C)', tnote: 'Up to 176°F (80°C) for 1 hour. For painting and room-temperature curing — not for oven cures.', adh: 'Rubber', yd: 54, best: 'General painting, room-temp curing',
      d: 'Dependable, easy-tear crepe paper tape for everyday painting and room-temperature curing. It conforms around curves and corners, tears cleanly by hand and removes without residue. Rubber adhesive, up to 176°F (80°C) for 1 hour.' },
    { id: 'paper-blue', img: 'p-paperblue-1', n: 'Low-Temp Paper Masking Tape – Blue', s: 'Low Temp Paper Blue', pfx: 'FPTLTB', temp: 'Up to 176°F (80°C) for 1 hour', tnote: 'For painting and room-temperature curing.', adh: 'Acrylic', best: 'Painting, auto refinish', ill: 'pblue', soon: true, yd: 54, isNew: true, d: 'Blue crepe paper masking tape for painting and room-temperature curing. Easy to see on the part and removes cleanly. 54 yd (50 m) rolls.' },
    { id: 'paper-orange', img: 'p-paperorange-1', n: 'Low-Temp Paper Masking Tape – Orange (Washi)', s: 'Low Temp Paper Orange', pfx: 'FPTLTO', temp: 'Up to 176°F (80°C) for 1 hour', tnote: 'Thin washi paper for sharp paint lines.', adh: 'Acrylic', best: 'Fine paint lines, painting', ill: 'porange', soon: true, yd: 54, isNew: true, d: 'Orange crepe paper masking tape for painting and room-temperature curing. High-visibility colour, removes cleanly. 54 yd (50 m) rolls.' },
    { id: 'hpaper', n: 'High-Temp Paper Masking Tape', s: 'High-Temp Paper', temp: 'Up to 392°F (200°C) for 30 min', tnote: 'Crepe paper for bake cycles up to 200°C.', adh: 'Rubber', best: 'Paint bake ovens, auto refinish', d: 'Beige high-temperature crepe paper masking tape that holds through paint bake cycles up to 392°F (200°C) for 30 minutes. Easy to tear by hand, easy to write on. 54 yd (50 m) rolls, available on request.', ill: 'hpaper', soon: true },
    { id: 'double', n: 'Double Sided Tape', s: 'Double Sided', ill: 'ds', soon: true, d: 'Double-sided tapes for mounting, splicing and holding parts during finishing. Available on request – tell us the material, width and quantity.' },
    { id: 'sand', n: 'Sand Blasting Tape', s: 'Sand Blasting', ill: 'sand', soon: true, d: 'Thick, tough tape that protects surfaces during sand and grit blasting. Available on request – tell us the width and quantity.' },
    { id: 'duct', n: 'Duct Tape', s: 'Duct Tape', ill: 'alu', soon: true, d: 'Heavy-duty duct tape for blasting booths, bundling and general shop protection. Available on request – tell us the width and quantity.' },
    { id: 'clear', n: 'Clear High-Temp Tape', s: 'Clear High-Temp', ill: 'clear', soon: true, d: 'Clear high-temperature tape for masking where you need to see the part underneath. Available on request – tell us the width and quantity.' },
    { id: 'ptfe', n: 'PTFE Tape', s: 'PTFE', ill: 'ptfe', soon: true, d: 'Slick PTFE tape for heat sealing, release and low-friction surfaces. Available on request – tell us the width and quantity.' },
    { id: 'copper', n: 'Copper Foil Tape', s: 'Copper Foil', ill: 'copper', soon: true, d: 'Conductive copper foil tape for EMI shielding, grounding and electronics. Available on request – tell us the width and quantity.' }
  ];
  const MK = Object.fromEntries(MASK.map(m => [m.id, m]));
  /* Poly netting roll chart (client sheet): stretch range start -> [part no., colour, feet per roll] */
  const NET = [[0.25, 'Poly32', 'Orange', 1500], [0.5, 'Poly50', 'Blue', 1500], [1, 'Poly100', 'Yellow', 1000], [2, 'Poly200', 'Green', 750], [2.5, 'Poly250', 'White', 500], [3, 'Poly300', 'Red', 600], [3.5, 'Poly350', 'Black', 450], [4, 'Poly400', 'Gray', 400], [4.5, 'Poly450', 'Brown', 300], [5, 'Poly500', 'Orange', 350]];
  const PN = {
    pet: { '0.5"': 'FGPT50072', '1"': 'FGPT100072', '2"': 'FGPT200072', '3"': 'FGPT300072', '4"': 'FGPT400072', '5"': 'FGPT500072', '6"': 'FGPT600072' },
    glass: { '1"': 'FGCT100032', '1.5"': 'FGCT150032', '2"': 'FGCT200032', '3"': 'FGCT300032', '4"': 'FGCT400032', '5"': 'FGCT500032', '6"': 'FGCT600032' },
    paper: { '0.5"': 'FPTLP50054', '1"': 'FPTLP100054', '1.5"': 'FPTLP150054', '2"': 'FPTLP200054', '3"': 'FPTLP300054' },
    dots: { '1"': 'FGD10005K', '1.5"': 'FGD15002K', '2"': 'FGD20001K', '3"': 'FGD30005H', '4"': 'FGD4000250H', '5"': 'FGD5000100H', '6"': 'FGD6000100H' }
  };
  /* serrated spline (client sheet, black): 100 ft P10B…, 500 ft P50B…, 15 lb P2215B…; approx. feet per 15 lb roll */
  const SPL_FT = {'0.120': 2530, '0.125': 2530, '0.130': 2350, '0.135': 2100, '0.140': 1830, '0.150': 1650, '0.155': 1600, '0.165': 1400, '0.170': 1300, '0.175': 1125, '0.180': 1100, '0.185': 1040, '0.190': 990, '0.195': 915, '0.200': 900, '0.210': 840, '0.215': 800, '0.220': 730, '0.225': 690, '0.230': 660, '0.240': 600, '0.250': 580, '0.260': 550, '0.270': 500};
  const SPL_NO500 = ['0.200', '0.210', '0.215', '0.220', '0.225', '0.230', '0.240', '0.250', '0.260', '0.270'];
  const splKey = s => { const n = num(s); return n ? n.toFixed(3) : ''; };
  const splPart = (s, k) => { const d = splKey(s), c = d === '0.125' ? '120' : d.slice(2); if (!SPL_FT[d]) return '';
    return k === '100ft' ? 'P10B' + c : k === '500ft' && !SPL_NO500.includes(d) ? 'P50B' + c : k === '15 lb roll' ? 'P2215B' + c : ''; };
  const SPL_FT_X = { '0.105': 2730, '0.110': 2630, '0.145': 1730, '0.160': 1500, '0.205': 870, '0.235': 620, '0.245': 590 };
  const splFt = s => SPL_FT[splKey(s)] || SPL_FT_X[splKey(s)] || 0;
  const SPL_PROF = ['0.110', '0.115', '0.125', '0.130', '0.135', '0.140', '0.145', '0.150', '0.155', '0.160', '0.170', '0.175', '0.180', '0.185', '0.190', '0.195', '0.200', '0.205', '0.210', '0.215', '0.220', '0.225', '0.230', '0.235', '0.240', '0.245', '0.250'];
  const partNo = (fam, s, k) => fam === 'netting' ? ((netInfo(s) || [])[1] || '') : fam === 'spline' ? splPart(s, k) : ((PN[fam] || {})[s] || '');
  
  const netInfo = s => NET.find(r => Math.abs(r[0] - num(s)) < .01);
  const ftLen = ft => UNIT === 'mm' ? Math.round(ft * 0.3048) + ' m' : ft.toLocaleString() + ' ft';
  const tapeItems = m => m.soon ? [] : singles(m.fam).sort((a, b) => num(a.s) - num(b.s));
  const dotsCount = p => { const m = p.t.match(/x\s*([\d,]+)\s*Dots/i); return m ? m[1] + ' dots / roll' : ''; };

  /* ================= Other product lines ================= */
  const LINES = {
    diecut: { n: 'Die-Cut Dots & Shapes', short: 'Die-Cuts', d: 'Masking dots, discs, donuts & custom shapes', img: 'cut-dots-hero',
      cards: [{ t: 'Green Masking Dots', sub: 'Pre-cut polyester discs · up to 400°F', fam: 'dots', lbl: { s: 'Dot diameter' }, badge: 'In stock' }],
      range: [['High-Temp Paper Discs', 'disc'], ['Green Discs', 'disc'], ['Green Donuts (Washer Dots)', 'donut'], ['Squares & Rectangles', 'square'], ['Discs with Pull Tab', 'pulldisc'], ['Polyimide Discs', 'disc'], ['Plating & Anodizing Discs', 'disc'], ['Custom Die-Cut Shapes', 'diecut']] },
    protect: { n: 'Netting & Spiral Wrap', short: 'Netting & Wrap', d: 'PE netting, sleeves & hose wrap', img: 'cut-netting-red',
      cards: [
        { t: 'PE Protective Netting', sub: '10 stretch ranges · colour-coded rolls', fam: 'netting', lbl: { s: 'Stretch range' }, def: '2.00–2.50"', badge: 'Full roll' },
        { t: 'Spiral Cable & Hose Wrap', sub: 'Polyethylene · black or yellow', fam: 'spiral', lbl: { s: 'Size', k: 'Length', v: 'Color' } }],
      range: [['Netting on Sewing Cones', 'tube'], ['Custom Cut Sleeves', 'tube']] },
    caps: { n: 'Caps & Plugs', short: 'Caps & Plugs', d: 'Silicone caps, plugs, tubing & cord', ill: 'cap', isNew: true,
      range: [['Silicone Masking Caps', 'cap'], ['Flat Top Silicone Caps', 'cap'], ['Round Top Silicone Caps', 'cap'], ['Flanged Threaded Plugs', 'plug'], ['Silicone Flange Caps', 'flangecap'], ['Pull-Tab Vinyl Caps', 'vinylcap'], ['Silicone Tapered Plugs', 'plug'], ['Tapered Plugs with Handles', 'pulltab'], ['Silicone Pull Plugs', 'pulltab'], ['Silicone Flange Plugs', 'flangeplug'], ['Hollow Core Plugs', 'hollow'], ['Silicone Tubing & Cord', 'tube']] },
    hooks: { n: 'Hooks', short: 'Hooks', d: 'Powder-coating & racking hooks', ill: 'rack', isNew: true,
      range: [['S Hooks', 'shook'], ['C Hooks', 'chook'], ['V Hooks', 'vhook'], ['90° Twist Hooks', 'twist'], ['Snap Hooks', 'snap'], ['Spring Hooks', 'spring'], ['Claw Hooks', 'claw'], ['Stainless Steel Hooks', 'ss'], ['Racking & Multi-Hooks', 'rack']] },
    screen: { n: 'Screen & Spline', short: 'Screen & Spline', d: '40+ spline sizes, tools & bug seals', img: 'cut-round-spline',
      cards: [
        { t: 'Round Retainer Spline', sub: 'Serrated black vinyl', fam: 'spline', lbl: { s: 'Diameter', k: 'Length' }, def: '0.185', badge: 'Best seller' },
        { t: 'Flat Screen Spline', sub: 'Pool cages & patio enclosures', fam: 'flat', lbl: { s: 'Width', k: 'Length' } }],
      also: ['Smooth Spline', 'Screen Roller Tool', 'Bug Seals', 'Screen Clips'] }
  };
  const LINE_ORDER = ['diecut', 'protect', 'caps', 'hooks', 'screen'];
  function cardItems(c) { return (c.filt ? famAll(c.fam).filter(c.filt) : famAll(c.fam)).filter(p => p.k !== 'Case'); }

  /* ================= Pages & product registry ================= */
  const slug = t => t.toLowerCase().replace(/&/g, 'and').replace(/°/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const CATS = {
    polyester: { n: 'Polyester Tapes', page: B + 'polyester-tapes/', parent: 'masking', img: 'cut-pet-lineup', d: 'High-temperature polyester (PET) masking tapes with silicone adhesive for powder coating, E-coating, anodizing and plating. Low shrink and clean removal after long bake cycles. Green in stock by the single roll; blue arriving soon; red high tack on request.' },
    'polyimide-tapes': { n: 'Polyimide Tapes', page: B + 'polyimide-tapes/', parent: 'masking', img: 'p-polyimide-1', d: 'Gold polyimide film tapes for extreme heat up to 500°F (260°C), solder masking and electronics.' },
    'glass-cloth-tapes': { n: 'Glass Cloth Tapes', page: B + 'glass-cloth-tapes/', parent: 'masking', img: 'cut-glass-cloth', d: 'Woven fiberglass tapes with silicone adhesive for extreme heat, flame and thermal spray, up to 500°F (260°C).' },
    'vinyl-tapes': { n: 'Vinyl Tapes', page: B + 'vinyl-tapes/', parent: 'masking', ill: 'vinyl', d: 'Conformable vinyl tapes that seal edges against plating and anodizing solutions.' },
    'low-temp-paper-tapes': { n: 'Low-Temp Paper Masking Tapes', page: B + 'low-temp-paper-masking-tapes/', parent: 'masking', img: 'cut-paper-tape', d: 'Crepe and washi paper masking tapes for painting and room-temperature curing, up to 176°F (80°C). Natural (white/tan), blue and orange.' },
    'high-temp-paper-tapes': { n: 'High-Temp Paper Masking Tapes', page: B + 'high-temp-paper-masking-tapes/', parent: 'masking', ill: 'hpaper', d: 'High-temperature crepe paper tape and pre-cut discs for paint bake cycles up to 392°F (200°C) for 30 minutes.' },
    'double-sided-tapes': { n: 'Double Sided Tapes', page: B + 'double-sided-tapes/', parent: 'masking', ill: 'ds', d: 'Double-sided tapes for mounting, splicing and holding parts. Available on request.' },
    'blasting-duct-tapes': { n: 'Blasting & Duct Tapes', page: B + 'blasting-duct-tapes/', parent: 'masking', ill: 'sand', d: 'Tough tapes that protect surfaces during sand and grit blasting, plus heavy-duty duct tape. Available on request.' },
    'specialty-tapes': { n: 'Specialty Tapes', page: B + 'specialty-tapes/', parent: 'masking', ill: 'clear', d: 'Clear high-temp, PTFE and copper foil tapes for special jobs. Available on request.' },
    'masking-dots': { n: 'Masking Dots', page: B + 'masking-dots/', parent: 'diecut', img: 'cut-dots-hero', d: 'Pre-cut masking dots and discs: green polyester dots up to 392°F (200°C) and high-temp paper discs for paint bake ovens.' },
    masking: { n: 'Masking Tapes', page: B + 'masking-tapes/', img: 'cut-pet-stack', d: 'High-temperature and general masking tape for powder coating, plating, painting and electronics. In-stock tapes sell by the single roll at a flat price.' },
    diecut: { n: 'Die-Cut Dots & Shapes', page: B + 'die-cuts/', img: 'cut-dots-hero', d: 'Pre-cut masking dots, discs, donuts, squares and custom die-cut shapes that mask holes, studs and grounding points in seconds.' },
    protect: { n: 'Netting & Spiral Wrap', page: B + 'netting-spiral-wrap/', img: 'cut-netting-red', d: 'Expandable PE netting and spiral wrap that protect machined parts, hoses and cables during handling, storage and shipping.' },
    caps: { n: 'Caps & Plugs', page: B + 'caps-plugs/', ill: 'cap', isNew: true, d: 'Reusable high-temperature silicone caps and plugs that mask studs, threads and holes in seconds and survive repeated cure cycles. Size charts on each product – prices on request.' },
    hooks: { n: 'Hooks', page: B + 'hooks/', ill: 'rack', isNew: true, d: 'Powder-coating and racking hooks to hang parts through the spray booth and the cure oven.' },
    screen: { n: 'Screen & Spline', page: B + 'screen-spline/', img: 'cut-round-spline', d: 'Round, serrated, flat and smooth screen spline in 40+ sizes, plus the roller tools, clips and bug seals to finish the job.' },
    auto: { n: 'Automotive', page: B + 'shop/#auto', img: 'cut-tender-spring', d: 'Heavy-duty parts for trucks and trailers.' }
  };
  const FAMINFO = {
    pet: { imgs: ['p-pet-1', 'p-pet-2', 'p-pet-3', 'p-pet-4', 'cut-pet-lineup'], lbl: 'Width',
      spec: [['Carrier', 'Polyester (PET) film, 2 mil (50 micron)'], ['Total thickness', '3.5 mil (90 micron)'], ['Adhesive', 'Silicone'], ['Colour', 'Green'], ['Temperature', 'Continuous 356°F (180°C) · short-term 428°F (220°C)'], ['Adhesion to steel', '10 N/25 mm'], ['Elongation at break', '80%'], ['Roll length', '72 yd (66 m)'], ['Features', 'No residue, corrosion resistant, good insulation, easy to die-cut']],
      uses: ['Powder coating', 'E-coating', 'Cerakote & ceramic coating', 'Plating & anodizing', 'Paint spray protection', 'Die cutting'] },
    glass: { imgs: ['p-glass-2', 'p-glass-1', 'p-glass-3', 'cut-glass-cloth'], lbl: 'Width',
      spec: [['Carrier', 'Woven glass cloth (fiberglass)'], ['Adhesive', 'Silicone'], ['Total thickness', '7 mil (0.18 mm)'], ['Colour', 'White'], ['Temperature', '−100°F to 500°F (−73°C to 260°C)'], ['Adhesion', '≥ 8 N/25 mm'], ['Voltage resistance', '≥ 3 kV'], ['Elongation', '≥ 5%'], ['Roll length', '32 yd (30 m)']],
      uses: ['Thermal & plasma spray', 'Heat treating', 'Aerospace & heavy industrial finishing', 'Motor, coil & transformer insulation', 'Extreme high-heat masking'] },
    paper: { imgs: ['p-paper-1', 'p-paper-2', 'p-paper-3', 'cut-paper-tape'], lbl: 'Width',
      spec: [['Carrier', 'Crepe paper'], ['Adhesive', 'Rubber'], ['Thickness', '0.145 mm (5.7 mil)'], ['Colour', 'Beige'], ['Temperature', 'Up to 176°F (80°C) for 1 hour'], ['Initial tack', '10#'], ['180° peel strength', '≥ 6.5 N/25 mm'], ['Holding power', '≥ 24 h'], ['Tensile strength', '≥ 28 N/cm'], ['Elongation at break', '≤ 16%'], ['Roll length', '54 yd (50 m)'], ['Shelf life', '12 months (store at 59–77°F, 40–70% RH)']],
      uses: ['Painting', 'Auto refinish', 'Appliances', 'Interior finishing'] },
    dots: { n: 'Green Masking Dots', line: 'diecut', imgs: ['p-dots-1', 'p-dots-2', 'cut-dots-hero', 'cut-green-dots'], lbl: 'Dot diameter',
      d: 'Pre-cut green polyester discs that cut masking time on repeat jobs. Peel and place over holes, studs, nuts and grounding points – consistent coverage, no hand cutting and clean removal after cure.',
      spec: [['Material', 'High-temperature polyester film, silicone adhesive'], ['Colour', 'Green'], ['Temperature', 'Up to 392°F (200°C)+ bake cycles'], ['Dots per roll', '1" × 5,000 · 1.5" × 2,000 · 2" × 1,000 · 3" × 500 · 4" × 250 · 5" to 10.25" × 100'], ['Sold as', 'Single roll']],
      uses: ['Holes & studs', 'Nuts & threads', 'Grounding points', 'Mating surfaces'] },
    netting: { n: 'PE Protective Netting', line: 'protect', imgs: ['n-netting-green', 'ns-poly200-0', 'ns-poly200-1'], lbl: 'Stretch range',
      d: 'Prevent dings, scratches and thread damage during handling, storage and shipping. Expandable polyethylene mesh stretches snugly over irregular shapes and lets air through. 10 colour-coded stretch ranges, sold by the full roll.',
      spec: [['Material', 'Polyethylene (PE)'], ['Type', 'Expandable open-mesh sleeve'], ['Sizes', '10 stretch ranges, 0.25" to 5.50"'], ['Roll length', '300 – 1,500 ft by size'], ['Reusable', 'Yes']],
      uses: ['Machined parts', 'Threaded components', 'Shafts & fasteners', 'Tooling', 'Warehouse & packing lines'] },
    spiral: { n: 'Spiral Cable & Hose Wrap', line: 'protect', imgs: ['cut-spiral-wrap', 'app-hydraulic-wrap', 'app-cable-wrap'], lbl: 'Size',
      d: 'Flexible polyethylene spiral wrap that protects and organises hoses, wires and cable bundles. Individual lines can exit the wrap wherever you need.',
      spec: [['Material', 'Polyethylene (PE)'], ['Colours', 'Black, Yellow'], ['Sizes', '3/4", 1.1", 2"'], ['Lengths', '25, 50 & 100 ft']],
      uses: ['Hydraulic hoses', 'Cable management', 'Automotive', 'Construction', 'Electronics'] },
    spline: { n: 'Round Retainer Screen Spline', line: 'screen', imgs: ['p-spline-15lb', 'p-spline-reel', 'cut-spline-coil', 'p-spline-spool', 'p-spline-combined', 'app-screened-porch'], lbl: 'Diameter',
      d: 'Serrated black vinyl spline that locks screen mesh into window and door frames. UV-resistant and crack-resistant, in more sizes than big-box stores carry.',
      spec: [['Material', 'Vinyl, hollow core'], ['Profile', 'Round, serrated'], ['For', 'Aluminum & fiberglass screening'], ['Colour', 'Black'], ['Sizes', '.105" to .250"'], ['Lengths', '100 ft, 250 ft, 15 lb roll (approx. 500–2,530 ft by size)']],
      uses: ['Window screens', 'Door screens', 'Patio & porch', 'Contractors'] },
    flat: { n: 'Flat Screen Spline', line: 'screen', imgs: ['p-fl290-main', 'p-fl290-1000', 'p-fl290-500', 'p-fl290-100', 'p-fl290-detail', 'p-fl-howto', 'app-pool-enclosure'], lbl: 'Width',
      d: 'Flat-profile vinyl spline for frames with shallow grooves, such as pool cages and patio enclosures, where round spline won’t sit securely.',
      spec: [['Material', 'Vinyl'], ['Profile', 'Flat'], ['Colour', 'Black'], ['Widths', '.290", .315"'], ['Lengths', '100 – 1,000 ft']],
      uses: ['Pool cages', 'Patio enclosures', 'Lanais'] },
    smooth: { n: 'Smooth Screen Spline', line: 'screen', imgs: ['cut-smooth-spline'], lbl: 'Diameter',
      d: 'Smooth gray vinyl spline for frames that call for a non-serrated profile.', spec: [['Material', 'Vinyl'], ['Colour', 'Gray'], ['Sizes', '.090", .110"'], ['Length', '100 ft']], uses: ['Window screens', 'Door screens'] },
    tool: { n: 'Screen Roller Tool', line: 'screen', imgs: ['p-rl-1', 'p-rl-2', 'p-rl-dim1', 'p-rl-dim2', 'p-rl-use', 'cut-roller-tool'], d: 'Convex and concave steel-bearing wheels on a hardwood handle — the one tool every screen job needs.', spec: [['Wheels', 'Steel, convex 0.04" & concave 0.099"'], ['Overall length', '8.75"'], ['Handle', 'Hardwood']], uses: ['Screen installs', 'Screen repair'] },
    bugseal: { n: 'Bug Seal', line: 'screen', imgs: ['cut-bug-seal', 'cut-bug-seal-2'], d: 'Adjustable vinyl bug seals for screen doors, 8 ft long. Choose 0.340" press fit-in for sliding screen doors, or 0.440" black vinyl. Trim to fit and press in.', spec: [['Sizes', '0.340" press fit-in · 0.440" black vinyl'], ['Length', '8 ft'], ['Material', 'Vinyl']], uses: ['Sliding screen doors'] },
    clips: { n: 'Window Screen Clips', line: 'screen', imgs: ['cut-screen-clips'], d: '7/16" diecast zinc clips that hold screen frames securely in the window. 100 per pack.', spec: [['Size', '7/16"'], ['Material', 'Diecast zinc'], ['Pack', '100 clips']], uses: ['Window screens'] },
    spring: { n: 'Heavy-Duty Tender Spring Kit', line: 'auto', imgs: ['cut-tender-spring'], d: '25" heavy-duty tracker tender spring kit for semi-trucks and trailers.', spec: [['Length', '25"'], ['Use', 'Semi-truck & trailer']], uses: ['Trucks', 'Trailers'] }
  };
  const PRODUCTS = [
    ...MASK.map(m => ({ id: m.id, n: m.n, line: 'masking', fam: m.fam, soon: m.soon, img: m.img, ill: m.ill, opts: m.opts })),
    { id: 'dots', fam: 'dots' },
    ...LINES.diecut.range.map(([n, ill]) => ({ id: slug(n), n, line: 'diecut', soon: true, ill })),
    { id: 'netting', fam: 'netting' }, { id: 'spiral', fam: 'spiral' },
    ...LINES.protect.range.map(([n, ill]) => ({ id: slug(n), n, line: 'protect', soon: true, ill })),
    ...LINES.caps.range.map(([n, ill]) => ({ id: slug(n), n, line: 'caps', soon: true, ill })),
    ...LINES.hooks.range.map(([n, ill]) => ({ id: slug(n), n, line: 'hooks', soon: true, ill })),
    ...['spline', 'flat', 'smooth', 'tool', 'bugseal', 'clips', 'spring'].map(f => ({ id: f, fam: f }))
  ].map(p => { const fi = FAMINFO[p.fam] || {}; return Object.assign({ n: fi.n, line: fi.line, img: fi.imgs && fi.imgs[0] }, p); });
  const TAPECATS = [{ key: 'polyester', ids: ['pet', 'blue', 'red'] }, { key: 'polyimide-tapes', ids: ['polyimide'] }, { key: 'glass-cloth-tapes', ids: ['glass'] }, { key: 'vinyl-tapes', ids: ['vinyl'] }, { key: 'low-temp-paper-tapes', ids: ['paper', 'paper-blue', 'paper-orange'] }, { key: 'high-temp-paper-tapes', ids: ['hpaper', 'high-temp-paper-discs'] }, { key: 'double-sided-tapes', ids: ['double'] }, { key: 'blasting-duct-tapes', ids: ['sand', 'duct'] }, { key: 'specialty-tapes', ids: ['clear', 'ptfe', 'copper'] }];
  const SUBCATS = TAPECATS.concat([{ key: 'masking-dots', ids: ['dots', 'high-temp-paper-discs'] }]);
  /* size tables from Nick's catalog (mm) */
  const PSIZES = {"silicone-masking-caps": {"cols": ["Inner diameter (d)", "Outer diameter", "Length (h)", "Overall height (H)"], "mm": [0, 1, 2, 3], "rows": [[0.5, 3.6, 12.7, 14.5, "01027002"], [0.9, 3.4, 12.7, 14.4, "01027225"], [1.0, 3.3, 12.7, 14.4, "01027227"], [1.0, 3.3, 19.1, 20.8, "01027261"], [1.6, 3.9, 12.7, 14.7, "01027228"], [1.6, 3.8, 19.1, 21.0, "01027004"], [1.6, 3.8, 25.4, 27.3, "01027262"], [1.8, 4.1, 25.4, 27.5, "01027006"], [2.0, 4.0, 10.0, 12.0, "01027336"], [2.0, 5.1, 12.7, 15.3, "01027229"], [2.0, 5.1, 19.1, 21.7, "01027230"], [2.4, 5.0, 12.7, 15.2, "01027231"], [2.4, 5.0, 19.1, 21.6, "01027010"], [2.4, 5.0, 25.4, 27.9, "01027009"], [2.5, 4.0, 5.0, 6.0, "01027337"], [2.5, 5.1, 12.7, 15.3, "01027014"], [2.5, 5.1, 25.4, 28.0, "01027013"], [2.5, 5.1, 38.1, 40.7, "01027263"], [2.8, 5.8, 12.7, 15.6, "01027232"], [2.8, 5.4, 19.1, 21.8, "01027018"], [2.8, 5.4, 25.4, 28.1, "01027017"], [3.0, 5.6, 6.4, 9.2, "01027264"], [3.0, 5.6, 10.2, 13.0, "01027265"], [3.0, 7.0, 16.5, 20.0, "01027341"], [3.2, 5.8, 12.7, 15.6, "01027021"], [3.2, 5.8, 19.1, 22.0, "01027266"], [3.2, 5.8, 25.4, 28.3, "01027022"], [3.2, 5.8, 38.1, 41.0, "01027267"], [3.5, 6.5, 12.7, 16.0, "01027025"], [3.5, 6.5, 25.4, 28.7, "01027026"], [3.5, 8.0, 50.0, 54.0, "01027344"], [3.6, 6.6, 12.7, 16.0, "01027233"], [3.6, 6.6, 25.4, 28.7, "01027234"], [3.6, 6.6, 38.1, 41.4, "01027269"], [3.7, 5.8, 6.0, 8.9, "01027345"], [3.8, 6.8, 5.0, 8.4, "01027270"], [3.8, 6.8, 8.0, 11.4, "01027271"], [3.8, 6.8, 12.7, 16.1, "01027235"], [3.8, 6.8, 19.1, 22.5, "01027033"], [3.8, 6.8, 25.4, 28.8, "01027032"], [3.8, 6.8, 38.1, 41.5, "01027272"], [4.0, 7.0, 12.7, 16.2, "01027041"], [4.0, 7.0, 25.4, 28.9, "01027042"], [4.0, 7.0, 38.1, 41.6, "01027040"], [4.4, 7.4, 12.7, 16.4, "01027048"], [4.4, 7.4, 25.4, 29.1, "01027049"], [4.4, 7.4, 38.1, 41.8, "01027047"], [4.6, 7.6, 19.1, 22.9, "01027276"], [4.6, 7.6, 25.4, 29.2, "01027050"], [4.7, 7.8, 12.7, 16.6, "01027236"], [4.7, 7.8, 19.1, 23.0, "01027237"], [4.7, 7.8, 25.4, 29.3, "01027238"], [4.7, 7.8, 38.1, 42.0, "01027278"], [5.0, 8.1, 12.7, 16.8, "01027239"], [5.0, 8.1, 19.1, 23.2, "01027279"], [5.0, 8.1, 25.4, 29.5, "01027280"], [5.5, 8.6, 12.7, 17.0, "01027281"], [5.5, 8.6, 25.4, 29.7, "01027059"], [5.7, 8.7, 8.9, 13.3, "01027282"], [5.7, 8.7, 12.7, 17.1, "01027068"], [5.7, 8.7, 19.1, 23.5, "01027240"], [5.7, 8.7, 25.4, 29.8, "01027067"], [5.7, 8.7, 38.1, 42.5, "01027066"], [5.9, 9.0, 12.7, 17.2, "01027076"], [5.9, 9.0, 19.1, 23.6, "01027241"], [5.9, 9.0, 25.4, 29.9, "01027077"], [5.9, 9.0, 38.1, 42.6, "01027075"], [6.4, 9.4, 12.7, 17.4, "01027243"], [6.4, 9.4, 19.1, 23.8, "01027284"], [6.4, 9.4, 25.4, 30.1, "01027081"], [6.4, 9.4, 38.1, 42.8, "01027080"], [6.6, 9.7, 12.7, 17.6, "01027285"], [6.6, 9.7, 25.4, 30.3, "01027244"], [7.1, 10.2, 12.7, 17.8, "01027084"], [7.1, 10.2, 25.4, 30.5, "01027085"], [7.1, 10.2, 50.0, 55.1, "01027286"], [7.5, 10.5, 12.7, 18.0, "01027245"], [7.5, 10.5, 19.1, 24.4, "01027260"], [7.5, 10.5, 25.4, 30.7, "01027246"], [7.5, 10.5, 38.1, 43.4, "01027089"], [7.5, 10.5, 50.0, 55.3, "01027335"], [7.7, 11.0, 25.4, 30.9, "01027288"], [7.9, 11.0, 12.7, 18.2, "01027248"], [7.9, 11.0, 19.1, 24.6, "01027247"], [7.9, 11.0, 25.4, 30.9, "01027095"], [7.9, 11.0, 38.1, 43.6, "01027094"], [8.7, 11.7, 12.7, 18.6, "01027289"], [8.7, 11.7, 25.4, 31.3, "01027097"], [8.7, 11.7, 38.1, 44.0, "01027290"], [9.0, 12.1, 12.7, 18.8, "01027249"], [9.0, 12.1, 19.1, 25.2, "01027334"], [9.0, 12.1, 25.4, 31.5, "01027292"], [9.0, 12.1, 38.1, 44.2, "01027099"], [9.3, 12.4, 38.1, 44.3, "01027294"], [9.5, 12.6, 12.7, 19.0, "01027110"], [9.5, 12.6, 19.1, 25.4, "01027109"], [9.5, 12.6, 25.4, 31.7, "01027111"], [9.5, 12.6, 38.1, 44.4, "01027108"], [9.5, 12.6, 50.0, 56.3, "01027295"], [9.5, 12.6, 74.0, 80.3, "01027296"], [10.3, 13.4, 14.0, 20.7, "01027251"], [10.3, 13.4, 25.4, 32.1, "01027113"], [10.3, 13.4, 38.1, 44.8, "01027297"], [11.0, 14.1, 30.0, 37.1, "01027298"], [11.1, 14.2, 25.4, 32.5, "01027115"], [11.6, 14.6, 12.7, 20.0, "01027258"], [11.6, 14.6, 19.1, 26.4, "01027300"], [11.6, 14.6, 25.4, 32.7, "01027119"], [11.6, 14.6, 38.1, 45.4, "01027118"], [11.6, 14.6, 50.0, 57.3, "01027301"], [11.9, 14.9, 25.4, 32.9, "01027121"], [11.9, 14.9, 38.1, 45.6, "01027252"], [12.1, 15.1, 101.6, 109.2, "01027302"], [12.2, 15.2, 25.4, 33.0, "01027303"], [12.2, 15.2, 38.1, 45.7, "01027123"], [12.7, 15.8, 12.7, 20.6, "01027304"], [12.7, 15.8, 19.1, 27.0, "01027305"], [12.7, 15.8, 38.1, 46.0, "01027129"], [12.7, 15.8, 50.8, 58.7, "01027306"], [12.7, 15.8, 76.2, 84.1, "01027128"], [12.7, 15.8, 101.6, 109.5, "01027127"], [13.6, 16.6, 19.1, 27.4, "01027307"], [13.6, 16.6, 25.4, 33.7, "01027308"], [13.6, 16.6, 38.1, 46.4, "01027133"], [13.6, 16.6, 76.2, 84.5, "01027132"], [14.3, 17.3, 16.7, 25.4, "01027138"], [14.3, 17.3, 20.3, 29.0, "01027309"], [14.3, 17.3, 25.4, 34.1, "01027310"], [14.3, 17.3, 27.9, 36.6, "01027137"], [14.3, 17.3, 38.1, 46.8, "01027139"], [15.2, 18.3, 38.1, 47.3, "01027141"], [15.9, 18.9, 31.8, 41.3, "01027147"], [15.9, 18.9, 38.1, 47.6, "01027148"], [15.9, 18.9, 57.2, 66.7, "01027146"], [15.9, 18.9, 63.5, 73.0, "01027142"], [17.5, 20.5, 15.9, 26.2, "01027156"], [17.5, 20.5, 25.4, 35.7, "01027312"], [17.5, 20.5, 38.1, 48.4, "01027155"], [17.5, 20.5, 44.5, 54.8, "01027154"], [17.5, 20.5, 63.5, 73.8, "01027153"], [18.5, 21.6, 38.1, 48.9, "01027160"], [18.5, 21.6, 109.9, 120.7, "01027159"], [19.1, 22.1, 38.1, 49.2, "01027172"], [19.1, 22.1, 48.9, 60.0, "01027171"], [19.1, 22.1, 88.9, 100.0, "01027170"], [19.1, 22.1, 109.2, 120.3, "01027169"], [19.8, 22.9, 38.1, 49.6, "01027173"], [20.6, 23.7, 25.4, 37.3, "01027178"], [20.6, 23.7, 38.1, 50.0, "01027179"], [21.5, 24.5, 38.1, 50.4, "01027253"], [21.5, 24.5, 72.2, 84.5, "01027182"], [22.2, 25.3, 38.1, 50.8, "01027184"], [22.2, 25.3, 65.0, 77.7, "01027315"], [23.8, 26.9, 38.1, 51.6, "01027186"], [24.6, 27.8, 38.1, 52.0, "01027190"], [24.6, 27.8, 50.8, 64.7, "01027254"], [24.6, 27.8, 101.6, 115.5, "01027189"], [25.4, 28.5, 20.8, 35.1, "01027196"], [25.4, 28.5, 38.1, 52.4, "01027195"], [25.4, 28.5, 50.8, 65.1, "01027191"], [27.0, 30.0, 38.1, 53.1, "01027255"], [27.0, 30.0, 50.8, 65.8, "01027197"], [27.0, 30.0, 86.7, 101.7, "01027317"], [27.5, 30.5, 76.2, 91.5, "01027199"], [28.6, 31.6, 19.1, 34.9, "01027318"], [28.6, 31.6, 38.1, 53.9, "01027200"], [30.1, 33.2, 38.1, 54.7, "01027256"], [30.1, 33.2, 59.0, 75.6, "01027203"], [31.8, 34.8, 28.6, 46.0, "01027319"], [31.8, 34.8, 38.1, 55.5, "01027205"], [34.3, 37.3, 38.1, 56.8, "01027257"], [34.3, 37.3, 44.5, 63.2, "01027206"], [34.3, 37.3, 83.0, 101.7, "01027320"], [35.5, 38.1, 38.1, 57.2, "01027323"], [37.4, 40.6, 38.1, 58.4, "01027346"], [38.1, 41.2, 25.4, 46.0, "01027212"], [38.1, 41.2, 38.1, 58.7, "01027211"], [38.1, 41.2, 44.5, 65.1, "01027210"], [38.1, 41.2, 70.0, 90.6, "01027324"], [41.3, 44.3, 38.1, 60.3, "01027325"], [41.3, 44.3, 50.8, 73.0, "01027214"], [44.5, 47.5, 38.1, 61.9, "01027218"], [44.5, 47.5, 50.8, 74.6, "01027217"], [47.0, 50.0, 60.0, 85.0, "01027326"], [47.6, 50.7, 38.1, 63.5, "01027327"], [47.6, 50.7, 50.8, 76.2, "01027220"], [47.6, 50.7, 110.0, 135.0, "01027347"], [50.8, 53.8, 50.8, 77.7, "01027222"], [53.5, 56.2, 50.8, 78.9, "01027224"], [63.5, 66.6, 88.9, 122.2, "01027329"], [69.9, 72.9, 50.8, 87.3, "01027330"]]}, "flat-top-silicone-caps": {"cols": ["Inner diameter (d)", "Outer diameter (D)", "Inner depth (h)", "Overall height (H)"], "mm": [0, 1, 2, 3], "rows": [[3.0, 6.0, 9.5, 12.0, "01127001"], [3.7, 7.0, 9.0, 11.0, "01127002"], [4.7, 8.0, 9.0, 11.0, "01127003"], [5.7, 9.0, 10.0, 12.0, "01127004"], [6.7, 10.0, 10.0, 12.0, "01127005"], [7.7, 11.0, 11.0, 13.0, "01127006"], [8.7, 12.0, 12.0, 14.0, "01127007"], [9.7, 14.0, 13.0, 15.0, "01127008"], [10.7, 15.0, 14.0, 16.0, "01127009"], [11.7, 16.0, 15.0, 17.0, "01127010"], [12.7, 17.0, 15.0, 18.0, "01127011"], [13.7, 18.0, 15.0, 18.0, "01127012"], [14.7, 19.0, 15.0, 18.0, "01127013"], [15.7, 20.0, 16.0, 19.0, "01127014"], [16.7, 21.0, 16.0, 19.0, "01127015"], [17.7, 22.0, 16.0, 19.0, "01127016"], [18.7, 23.0, 17.0, 20.0, "01127017"], [19.7, 24.0, 17.0, 20.0, "01127018"], [20.7, 25.0, 16.5, 20.0, "01127019"], [21.7, 26.0, 16.5, 20.0, "01127020"], [22.7, 27.0, 17.5, 21.0, "01127021"], [23.7, 28.0, 17.5, 21.0, "01127022"], [24.7, 29.0, 18.5, 22.0, "01127023"], [25.7, 30.0, 19.5, 23.0, "01127024"], [26.7, 31.0, 20.0, 23.0, "01127025"], [27.7, 32.0, 20.5, 24.0, "01127026"], [28.7, 33.0, 21.5, 25.0, "01127027"], [29.7, 34.0, 21.5, 25.0, "01127028"], [30.5, 35.0, 21.5, 25.0, "01127029"], [32.5, 37.0, 21.5, 25.0, "01127030"], [34.5, 39.0, 21.5, 25.0, "01127031"], [36.5, 41.0, 21.5, 25.0, "01127032"], [38.5, 43.0, 21.5, 25.0, "01127033"], [40.5, 45.0, 21.5, 25.0, "01127034"], [42.5, 47.0, 22.5, 26.0, "01127035"], [44.5, 49.0, 23.5, 27.0, "01127036"], [46.5, 51.0, 25.5, 27.0, "01127037"], [48.5, 53.0, 26.5, 29.0, "01127038"], [50.5, 55.0, 29.5, 30.0, "01127039"], [52.5, 57.0, 29.5, 33.0, "01127040"], [54.5, 59.0, 29.5, 33.0, "01127041"], [56.5, 61.0, 29.5, 33.0, "01127042"], [58.5, 63.0, 29.5, 33.0, "01127043"], [60.5, 65.0, 29.5, 33.0, "01127044"]]}, "flanged-threaded-plugs": {"cols": ["Plug diameter (d1)", "Flange (D)", "Length (h)", "Metric hole", "UNF", "BSP"], "mm": [0, 1, 2], "rows": [[2.0, 4.0, 19.1, "M4", "", "", "01029040"], [4.0, 6.0, 25.4, "M6", "1/4\"", "", "01029001"], [4.8, 10.5, 25.4, "", "", "", "01029036"], [6.0, 8.0, 25.4, "M8", "", "", "01029004"], [8.0, 10.0, 25.4, "M10", "3/8\"", "1/8\"", "01029007"], [10.0, 12.0, 25.0, "M12", "", "", "01029010"], [10.3, 11.9, 25.4, "", "", "", "01029041"], [10.5, 16.3, 25.4, "", "", "", "01029037"], [11.9, 14.3, 25.4, "", "", "", "01029042"], [12.0, 14.0, 25.4, "M14", "", "", "01029012"], [14.0, 16.0, 25.4, "M16", "5/8\"", "3/8\"", "01029014"], [15.9, 18.2, 25.4, "", "", "", "01029043"], [16.0, 18.0, 25.4, "M18", "", "", "01029017"], [16.3, 22.1, 25.4, "", "", "", "01029038"], [18.0, 20.0, 25.4, "M20", "3/4\"", "1/2\"", "01029019"], [19.1, 22.2, 25.4, "", "", "", "01029044"], [20.0, 22.0, 25.4, "M22", "", "", "01029023"], [20.0, 22.5, 25.4, "", "", "", "01029045"], [22.0, 24.0, 25.4, "M24", "", "", "01029024"], [22.1, 27.8, 25.4, "", "", "", "01029039"], [22.2, 25.4, 25.4, "", "", "", "01029046"], [24.0, 26.0, 25.4, "M26", "", "", "01029027"], [26.0, 28.0, 25.4, "M28", "11/16\"", "", "01029029"], [27.8, 33.5, 26.4, "M33", "", "", "01029032"], [28.6, 31.8, 25.4, "M30", "13/16\"", "7/8\"", "01029031"], [33.5, 39.3, 27.4, "M36", "1.5\"", "", "01029033"], [39.3, 45.1, 28.4, "M45", "1.75\"", "", "01029034"], [45.1, 50.8, 29.4, "M48", "2\"", "", "01029035"]]}};
  /* products with their own photos (from Nick) */
  const PEXTRA = {
    'polyimide': { imgs: ['p-polyimide-1'], spec: [['Backing', 'Polyimide film'], ['Adhesive', 'Silicone'], ['Total thickness', '60 micron (2.4 mil)'], ['Colour', 'Amber (gold)'], ['Peel strength', '6 N/25 mm'], ['Elongation at break', '≥ 30%'], ['Voltage resistance', '≥ 4.5 kV'], ['Temperature', 'Up to 500°F (260°C)'], ['Roll length', '72 yd (66 m)'], ['Shelf life', '12 months']], uses: ['PCB gold fingers (wave solder, reflow, dip)', 'Electronics & transformers', 'Release surface for high-temp curing', 'Die cutting'] },
    'dots': { pfx: 'FGD', temp: 'Up to 392°F (200°C)' },
    'silicone-masking-caps': { img: 'cat-caps-masking', imgs: ['cat-caps-masking'], d: 'High-temperature silicone caps that slip over studs, pins, pipes and bolts to keep plating, paint and powder off. Flame retardant, elastic and close fitting, and reusable through repeated cure cycles. 191 sizes – pick your size below and request a quote.', spec: [['Material', 'Silicone'], ['Colour', 'White (custom colours available)'], ['Sizes', '191 sizes, inner diameter 0.5 – 69.9 mm'], ['Part numbers', '01027002 – 01027347'], ['Properties', 'Resists high & low temperatures, flame retardant, elastic, close fitting']], uses: ['Electroplating', 'Painting & powder coating', 'Hydraulic & automotive parts', 'Mechanical & electrical parts'] },
    'flat-top-silicone-caps': { img: 'cat-caps-flat', imgs: ['cat-caps-flat'], d: 'Flat top silicone rubber caps for masking studs, bolts and pipe ends. Flame retardant, elastic and close fitting. 44 sizes from 3 mm to 60.5 mm inner diameter – pick your size below.', spec: [['Material', 'Silicone rubber'], ['Colour', 'White / black'], ['Sizes', '44 sizes, inner diameter 3 – 60.5 mm'], ['Part numbers', '01127001 – 01127044'], ['Properties', 'Resists high & low temperatures, flame retardant, elastic, close fitting']], uses: ['Electroplating', 'Painting & powder coating', 'Automotive & hydraulic parts'] },
    'round-top-silicone-caps': { d: 'Round top silicone caps for masking studs and pins during plating, painting and powder coating. Tell us the size and quantity and we\'ll quote.' },
    'flanged-threaded-plugs': { img: 'p-flanged-1', imgs: ['p-flanged-1', 'p-flanged-7', 'p-flanged-3', 'p-flanged-2', 'p-flanged-4', 'p-flanged-5', 'p-flanged-6', 'p-flanged-8'], d: 'High-temperature silicone plugs with a threaded body and flange that seal threaded holes during electroplating, painting, paint baking and coating. Easy to insert and remove. Sizes fit M4 to M48, 1/4" to 2" UNF and 1/8" to 7/8" BSP threads – pick your size below.', spec: [['Material', 'Silicone'], ['Colour', 'White'], ['Fits threads', 'M4 – M48 · UNF 1/4" – 2" · BSP 1/8" – 7/8"'], ['Sizes', '28 sizes'], ['Part numbers', '01029001 – 01029046'], ['Properties', 'Resists high & low temperatures, flame retardant, effective sealing, easy removal']], uses: ['Threaded holes', 'Electroplating', 'Paint baking & powder coating'] },
    'blue': { imgs: ['p-bluepet-1'], spec: [['Backing', 'Polyester film (blue)'], ['Adhesive', 'Silicone'], ['Carrier thickness', '50 micron (2 mil)'], ['Total thickness', '90 micron'], ['Temperature', 'Continuous 356°F (180°C) · short-term 428°F (220°C)'], ['Adhesion to steel', '10 N/25 mm'], ['Elongation at break', '80%'], ['Roll length', '72 yd (66 m)']], uses: ['Powder coating', 'E-coating', 'Plating & anodizing', 'Paint spray protection', 'Die cutting'] },
    'paper-blue': { imgs: ['p-paperblue-1'], spec: [['Carrier', 'Blue crepe paper'], ['Adhesive', 'Acrylic'], ['Thickness', '0.13 mm (5.1 mil)'], ['Temperature', 'Up to 176°F (80°C) for 1 hour'], ['Initial tack', '10#'], ['180° peel strength', '≥ 2 N/25 mm'], ['Holding power', '≥ 24 h'], ['Tensile strength', '≥ 30 N/cm'], ['Elongation at break', '≤ 10%'], ['Roll length', '54 yd (50 m)'], ['Shelf life', '12 months']], uses: ['Automotive repair & painting', 'Interior painting', 'Wrapping light items', 'Packaging'] },
    'paper-orange': { imgs: ['p-paperorange-1'], spec: [['Carrier', 'Orange washi paper'], ['Adhesive', 'Acrylic'], ['Thickness', '0.1 mm (3.9 mil)'], ['Temperature', 'Up to 176°F (80°C) for 1 hour'], ['Initial tack', '11#'], ['180° peel strength', '≥ 2.5 N/25 mm'], ['Holding power', '≥ 24 h'], ['Tensile strength', '≥ 30 N/cm'], ['Elongation at break', '3%'], ['Roll length', '54 yd (50 m)'], ['Shelf life', '12 months']], uses: ['Automotive repair & painting', 'Interior painting', 'Wrapping light items', 'Packaging'] },
    'hpaper': { spec: [['Carrier', 'Crepe paper (beige)'], ['Adhesive', 'Rubber'], ['Thickness', '0.17 mm (6.7 mil)'], ['Temperature', 'Up to 392°F (200°C) for 30 minutes'], ['Initial tack', '4.1 N/25 mm'], ['180° peel strength', '≥ 8 N/25 mm'], ['Holding power', '≥ 24 h'], ['Tensile strength', '≥ 40 N/cm'], ['Elongation at break', '≤ 8%'], ['Roll length', '54 yd (50 m)'], ['Shelf life', '12 months']], uses: ['Automotive repair & painting', 'Interior painting', 'Wrapping light items', 'Packaging'] },
    'high-temp-paper-discs': { temp: 'Up to 392°F (200°C) for 30 min', tnote: 'Same high-temp crepe paper as our high-temp paper masking tape.', d: 'Pre-cut high-temperature crepe paper discs (beige, rubber adhesive) for masking holes and flat areas through paint bake cycles up to 392°F (200°C) for 30 minutes.', spec: [['Material', 'High-temp crepe paper, rubber adhesive'], ['Thickness', '0.17 mm (6.7 mil)'], ['Temperature', 'Up to 392°F (200°C) for 30 minutes'], ['180° peel strength', '≥ 8 N/25 mm'], ['Tensile strength', '≥ 40 N/cm'], ['Dots per roll', '4" × 250 · 5.5" to 10.25" × 100']], uses: ['Paint bake masking', 'Holes & flat areas', 'Automotive refinish'] },
    'custom-die-cut-shapes': { d: 'Masking shapes die-cut to your drawing or sample: gaskets, washers, squares, rectangles and odd shapes, with holes and cut-outs where you need them. Send a drawing or dimensions with the quantity and we\'ll quote.' },
    'netting-on-sewing-cones': { img: 'p-cone-1', imgs: ['p-cone-1', 'p-cone-2'], d: 'Soft poly netting sleeves that hold thread on sewing cones and spools, so thread stays neat and doesn\'t unravel in storage or on the machine. Tell us your cone size and quantity and we\'ll quote.' },
    'custom-cut-sleeves': { img: 'p-cut-sleeves-1', imgs: ['p-cut-sleeves-1', 'p-cut-sleeves-2'], d: 'Poly netting sleeves pre-cut to the length you need, ready to slide straight over your parts. No cutting on your line. Tell us the stretch range, cut length and quantity, and we\'ll quote.' }
  };
  PRODUCTS.forEach(p => { if (PEXTRA[p.id]) Object.assign(p, PEXTRA[p.id]); });
  const COMING = {"pet": [["1.5\"", "FGPT150072", 24], ["5.5\"", "FGPT550072", 6], ["7.5\"", "FGPT750072", 5], ["10.25\"", "FGPT102572", 3]], "dots": [["5.5\"", "FGD5500100H", 10, 100], ["7\"", "FGD7000100H", 6, 100], ["7.5\"", "FGD7500100H", 11, 100], ["8.25\"", "FGD8250100H", 11, 100], ["10.25\"", "FGD10250100H", 9, 100]], "blue": [["0.75\"", "FBPT75072", 15], ["1\"", "FBPT10072", 15]], "polyimide": [["0.75\"", "FGPMT75072", 12], ["1\"", "FGPMT10072", 10]], "paper-blue": [["1\"", "FPTLTB100054", 14], ["1.5\"", "FPTLTB150054", 8], ["2\"", "FPTLTB200054", 6]], "paper-orange": [["1\"", "FPTLTO100054", 14], ["1.5\"", "FPTLTO150054", 8], ["2\"", "FPTLTO200054", 6]], "high-temp-paper-discs": [["4\"", "FHTPD400025H", 5, 250], ["5.5\"", "FHTPD5500100H", 5, 100], ["7\"", "FHTPD7000100H", 5, 100], ["7.5\"", "FHTPD7500100H", 5, 100], ["8.25\"", "FHTPD8250100H", 5, 100], ["10.25\"", "FHTPD10250100H", 5, 100]]};
  const COMING_NAME = { pet: 'Green PET Tape', dots: 'Green Dots', blue: 'Blue PET Tape', polyimide: 'Gold Polyimide Tape', 'paper-blue': 'Blue Low-Temp Paper Tape', 'paper-orange': 'Orange Low-Temp Paper Tape', 'high-temp-paper-discs': 'High-Temp Paper Discs' };
  const comingFor = p => (COMING[p.id] || []).map(([s, pn, way, dots]) => {
    const h = 'new-' + pn.toLowerCase();
    if (!BY[h]) BY[h] = { h, t: `${COMING_NAME[p.id]} ${s}` + (dots ? ` x ${dots.toLocaleString()} Dots` : ''), f: p.fam || p.id, p: null, s, k: dots ? 'Single roll' : 'Single roll', a: false, v: [], pn, way, coming: true };
    return BY[h]; });
  /* live stock from Nick's sheet: in stock if quantity > 0; otherwise show "arriving soon" when more is on the way */
  const STOCK = {"FGCT100032": [0, 36], "FGCT150032": [25, 0], "FGCT200032": [0, 24], "FGCT300032": [20, 24], "FGCT400032": [12, 12], "FGCT500032": [15, 0], "FGCT600032": [12, 0], "FGPT50072": [54, 0], "FGPT100072": [150, 48], "FGPT200072": [159, 24], "FGPT300072": [8, 24], "FGPT400072": [0, 12], "FGPT500072": [22, 0], "FGPT600072": [28, 0], "FGD10005K": [10, 0], "FGD15002K": [10, 0], "FGD20001K": [10, 0], "FGD30005H": [10, 0], "FGD4000250H": [7, 10], "FGD5000100H": [10, 0], "FGD6000100H": [2, 5], "FPTLP50054": [72, 0], "FPTLP100054": [69, 48], "FPTLP150054": [44, 0], "FPTLP200054": [11, 14], "FPTLP300054": [36, 0]};
  CAT.forEach(i => { if (i.k !== 'Single roll') return; const pn = (PN[i.f] || {})[i.s]; if (pn && STOCK[pn]) { i.a = STOCK[pn][0] > 0; i.way = STOCK[pn][1]; } });
  const PBY = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
  const purl = id => B + 'product/?id=' + id;
  const pItems = p => p.soon || !p.fam ? [] : (['pet', 'glass', 'paper', 'dots'].includes(p.fam) ? singles(p.fam) : famAll(p.fam).filter(x => x.k !== 'Case')).sort((a, b) => num(a.s) - num(b.s));
  const pFrom = p => { const it = pItems(p).filter(x => x.a); return it.length ? minP(it) : (pItems(p).length ? minP(pItems(p)) : 0); };
  const INDS = [
    { n: 'Powder coating', img: 'app-machined-parts', d: 'Clean edges through every cure.', rec: [['tape', 'pet'], ['line', 'diecut'], ['line', 'caps'], ['line', 'hooks']] },
    { n: 'Plating & anodizing', img: 'app-shaft-netting', d: 'Masking that holds in the bath.', rec: [['tape', 'vinyl'], ['tape', 'pet'], ['line', 'caps']] },
    { n: 'Paint & auto refinish', img: 'app-gear-netting', d: 'Sharp lines, no residue.', rec: [['tape', 'paper'], ['tape', 'hpaper']] },
    { n: 'Electronics', img: 'app-cable-wrap', d: 'Insulation, PCB and cable work.', rec: [['tape', 'polyimide'], ['tape', 'glass'], ['tape', 'copper']] },
    { n: 'Machining & packaging', img: 'app-red-netting', d: 'Ship parts without a scratch.', rec: [['line', 'protect'], ['tape', 'pet']] },
    { n: 'Window & door', img: 'app-screened-porch', d: 'Screens that stay tight.', rec: [['line', 'screen']] }
  ];

  /* ================= Unit toggle (next to sizes) ================= */
  const ut = () => `<span class="ut" role="group" aria-label="Units"><button type="button" data-unit="in" aria-pressed="${UNIT === 'in'}">in</button><button type="button" data-unit="mm" aria-pressed="${UNIT === 'mm'}">mm</button></span>`;

  /* ================= Toast & cart ================= */
  let tT;
  const toast = m => { const t = $('#toast'); t.innerHTML = icon('check') + m; t.classList.add('is-on'); clearTimeout(tT); tT = setTimeout(() => t.classList.remove('is-on'), 2600); };
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('fineps-cart-3') || '[]').filter(i => BY[i.h]); } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem('fineps-cart-3', JSON.stringify(cart)); } catch (e) {} };
  function addToCart(h, q = 1, v = '') {
    const p = BY[h]; if (!p) return;
    const ex = cart.find(i => i.h === h && i.v === v); ex ? ex.q += q : cart.push({ h, q, v });
    save(); renderCart();
    const c = $('#cartCount'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
    if (!$('#cart').classList.contains('is-open')) openCart();
  }
  /* shipping settings */
  const FREE_SHIP = 50; /* free Standard shipping on orders of $50+ (Nick's updated terms) */
  /* ---- shipping estimate: Nick's zones and Expedited table; weights are estimates until Shopify product weights are set ---- */
  const STATES = [['AL', 'Alabama'], ['AK', 'Alaska'], ['AZ', 'Arizona'], ['AR', 'Arkansas'], ['CA', 'California'], ['CO', 'Colorado'], ['CT', 'Connecticut'], ['DE', 'Delaware'], ['DC', 'Washington, DC'], ['FL', 'Florida'], ['GA', 'Georgia'], ['HI', 'Hawaii'], ['ID', 'Idaho'], ['IL', 'Illinois'], ['IN', 'Indiana'], ['IA', 'Iowa'], ['KS', 'Kansas'], ['KY', 'Kentucky'], ['LA', 'Louisiana'], ['ME', 'Maine'], ['MD', 'Maryland'], ['MA', 'Massachusetts'], ['MI', 'Michigan'], ['MN', 'Minnesota'], ['MS', 'Mississippi'], ['MO', 'Missouri'], ['MT', 'Montana'], ['NE', 'Nebraska'], ['NV', 'Nevada'], ['NH', 'New Hampshire'], ['NJ', 'New Jersey'], ['NM', 'New Mexico'], ['NY', 'New York'], ['NC', 'North Carolina'], ['ND', 'North Dakota'], ['OH', 'Ohio'], ['OK', 'Oklahoma'], ['OR', 'Oregon'], ['PA', 'Pennsylvania'], ['RI', 'Rhode Island'], ['SC', 'South Carolina'], ['SD', 'South Dakota'], ['TN', 'Tennessee'], ['TX', 'Texas'], ['UT', 'Utah'], ['VT', 'Vermont'], ['VA', 'Virginia'], ['WA', 'Washington'], ['WV', 'West Virginia'], ['WI', 'Wisconsin'], ['WY', 'Wyoming']];
  const Z1 = ['CA', 'AZ', 'NV'], Z2 = ['OR', 'WA', 'ID', 'UT', 'MT', 'WY', 'CO', 'NM', 'TX', 'OK', 'KS', 'NE', 'SD', 'ND', 'MN', 'IA', 'MO', 'AR', 'LA'];
  const EXP = [[2, 14.99, 29.99, 34.99], [5, 19.99, 37.99, 44.99], [10, 27.99, 49.99, 59.99], [15, 34.99, 69.99, 84.99], [20, 44.99, 84.99, 99.99], [30, 59.99, 99.99, 119.99]];
  const zoneOf = st => Z1.includes(st) ? 1 : Z2.includes(st) ? 2 : 3;
  const LEN_W = { '15 lb roll': 16, '1000ft': 7, '500ft': 4, '250ft': 2.2, '100ft': .9 };
  const wOf = p => { if (WEIGHT[p.h]) return WEIGHT[p.h]; const w = num(p.s) || 1;
    if (['pet', 'glass', 'paper'].includes(p.f)) return .25 + w * .3;
    if (p.f === 'dots') return .6 + w * .1;
    if (p.f === 'netting') return 8;
    if (LEN_W[p.k]) return LEN_W[p.k];
    return ({ spiral: 1.5, smooth: .9, tool: .5, bugseal: .6, clips: 1.2, spring: 1 })[p.f] || 1; };
  let SHIP = { st: '', zip: '', opt: 'reg', open: false };
  try { SHIP = Object.assign(SHIP, JSON.parse(localStorage.getItem('fineps-ship') || '{}')); } catch (e) {}
  const saveShip = () => { try { localStorage.setItem('fineps-ship', JSON.stringify(SHIP)); } catch (e) {} };
  function shipQuote() {
    if (!SHIP.st) return null;
    const z = zoneOf(SHIP.st), w = cart.reduce((a, i) => a + wOf(BY[i.h]) * i.q, 0);
    if (!z) return { z, w, quote: true };
    const row = EXP.find(x => w <= x[0]);
    return { z, w, exp: row ? row[z] : null };
  }
  const subT = () => cart.reduce((a, i) => a + (BY[i.h].p || 0) * i.q, 0);
  function shipCost() { const q = shipQuote(); return q && SHIP.opt === 'exp' && q.exp ? q.exp : 0; }
  function shipBox() {
    const q = shipQuote();
    const res = !q ? '' : q.quote ? `<p class="se__q">${icon('chat')}<span>Alaska and Hawaii need a shipping quote. <button class="bulk__a" data-quote="Shipping quote" data-note="Ship to ${esc(SHIP.st)} ${esc(SHIP.zip)}">Request a shipping quote</button></span></p>`
      : `<div class="se__r" role="radiogroup" aria-label="Shipping options">
          <label><input type="radio" name="shipopt" value="reg" ${SHIP.opt !== 'exp' ? 'checked' : ''}><span><b>${subT() >= FREE_SHIP ? 'Free Standard Shipping' : 'Standard Shipping'}</b><small>5–8 business days</small></span><b>${subT() >= FREE_SHIP ? '$0.00' : '<small>At checkout</small>'}</b></label>
          ${q.exp ? `<label><input type="radio" name="shipopt" value="exp" ${SHIP.opt === 'exp' ? 'checked' : ''}><span><b>Expedited Shipping</b><small>2–4 days · Zone ${q.z} · approx. ${Math.max(.1, q.w).toFixed(1)} lb</small></span><b>${money(q.exp)}</b></label>`
          : `<p class="se__q">${icon('chat')}<span>Over 30 lb: <button class="bulk__a" data-quote="Expedited shipping quote" data-note="Ship to ${esc(SHIP.st)} ${esc(SHIP.zip)}">get an Expedited quote</button></span></p>`}
        </div>`;
    return `<div class="se__f"><label class="sr" for="seSt">State</label><span class="sel"><select class="se__st" aria-label="State"><option value="">State</option>${STATES.map(([c, n]) => `<option value="${c}" ${c === SHIP.st ? 'selected' : ''}>${n}</option>`).join('')}</select></span><input class="se__zip" inputmode="numeric" maxlength="5" placeholder="ZIP code" aria-label="ZIP code" value="${esc(SHIP.zip)}"><button type="button" class="bt bt--dark bt--sm" data-ship-go>Calculate</button></div>${res}`;
  }
  document.addEventListener('click', e => {
    const go = e.target.closest('[data-ship-go]');
    if (go) { const box = go.closest('.se'); const st = $('.se__st', box).value, zip = $('.se__zip', box).value.trim();
      if (!st) { toast('Please choose your state'); return; }
      if (zip && !/^\d{5}$/.test(zip)) { toast('Please enter a 5-digit ZIP code'); return; }
      SHIP.st = st; SHIP.zip = zip; SHIP.open = true; saveShip(); renderAll(); return; }
    if (e.target.closest('[data-ship-toggle]')) { SHIP.open = !SHIP.open; saveShip(); renderCart(); if (SHIP.open) setTimeout(() => { const s = $('#shipEst .se__st'); s && s.focus(); }, 50); }
  });
  document.addEventListener('change', e => { if (e.target.name === 'shipopt') { SHIP.opt = e.target.value; saveShip(); renderAll(); } });
  const UPSELL = { pet: ['dots', 'glass', 'paper'], glass: ['pet', 'dots', 'paper'], paper: ['pet', 'dots', 'glass'], dots: ['pet', 'glass', 'paper'], netting: ['spiral', 'pet', 'dots'], spiral: ['netting', 'pet'], spline: ['tool', 'clips', 'bugseal'], flat: ['tool', 'clips', 'bugseal'], smooth: ['tool', 'clips', 'bugseal'], tool: ['spline', 'clips'], clips: ['spline', 'tool'], bugseal: ['spline', 'tool'], spring: ['pet', 'dots'] };
  const pickOf = f => { const l = singles(f).filter(p => p.a); return l.find(p => p.s === '1"') || l.sort((a, b) => a.p - b.p)[0]; };
  const prodOf = f => PRODUCTS.find(p => p.fam === f);
  function upsells() {
    const fams = [...new Set(cart.map(i => BY[i.h].f))];
    const want = [...new Set((fams.length ? fams : ['pet']).flatMap(f => UPSELL[f] || ['pet', 'dots', 'paper']).concat(['pet', 'dots', 'paper']))].filter(f => !fams.includes(f));
    return want.map(f => [f, pickOf(f), prodOf(f)]).filter(x => x[1] && x[2]).slice(0, 3);
  }
  function renderCart() {
    const n = cart.reduce((a, i) => a + i.q, 0), sub = cart.reduce((a, i) => a + BY[i.h].p * i.q, 0);
    $('#cartCount').textContent = n; $('#cartN').textContent = n ? `(${n})` : '';
    // shipping bar
    const left = Math.max(0, FREE_SHIP - sub), pct = FREE_SHIP ? Math.min(100, sub / FREE_SHIP * 100) : 100;
    $('#shipBar').innerHTML = FREE_SHIP ? `<p>${icon('truck')}<span>${left > 0 ? `You're <b>${money(left)}</b> away from <b>FREE Standard Shipping</b>` : `<b>You've unlocked FREE Standard Shipping!</b> <small>5–8 business days</small>`}</span></p><div class="sb__t" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}"><i style="width:${pct}%"></i></div>`
      : '';
    $('#shipBar').classList.toggle('is-done', left <= 0);
    // items
    const ups = upsells();
    const upHtml = ups.length ? `<div class="up"><p class="up__h">${cart.length ? 'Customers also add' : 'Popular picks'}</p><div class="up__l">${ups.map(([f, p, P]) => `<div class="up__i"><a href="${purl(P.id)}"><img src="${im(imgFor(p))}" alt=""></a><div><a href="${purl(P.id)}"><b>${P.n}</b></a><small>${[p.s && fmtSize(p.s), f === 'dots' ? dotsCount(p) : p.k === 'Single roll' ? 'single roll' : p.k && fmtLen(p.k)].filter(Boolean).join(' · ')}</small><span>${money(p.p)}</span></div><button class="up__a" data-add="${p.h}" data-variant="${esc((p.v || [])[0] || '')}" aria-label="Add ${esc(P.n)}">${icon('plus')}Add</button></div>`).join('')}</div></div>` : '';
    $('#cartItems').innerHTML = cart.length ? cart.map((i, x) => {
      const p = BY[i.h], P = PRODUCTS.find(q => q.fam === p.f), m = P && MK[P.id], ni = p.f === 'netting' && netInfo(p.s), pn = partNo(p.f, p.s);
      const det = [p.s && fmtSize(p.s), i.v, ni ? ni[2] + ' · ' + ftLen(ni[3]) + ' roll' : m && m.yd ? fmtYd(m.yd) + ' roll' : p.f === 'dots' ? dotsCount(p) : p.k && p.k !== 'Single roll' ? fmtLen(p.k) : 'Single roll'].filter(Boolean).join(' · ');
      return `<div class="ci"><a href="${P ? purl(P.id) : '#'}"><img src="${im(imgFor(p))}" alt=""></a><div class="ci__b"><a href="${P ? purl(P.id) : '#'}"><b>${P ? P.n : short(p)}</b></a><small>${det}</small><small class="ci__u">${pn ? `<span class="ci__pn">Part no. ${pn}</span> · ` : ''}${p.a ? '<i class="ok"></i>In stock' : 'Ships when available'}</small>
        <div class="ci__row"><div class="qty"><button data-q="-1" data-i="${x}" aria-label="Decrease">${icon('minus')}</button><span>${i.q}</span><button data-q="1" data-i="${x}" aria-label="Increase">${icon('plus')}</button></div><button class="ci__rm" data-rm="${x}">Remove</button></div></div><div class="ci__p">${money(p.p * i.q)}${i.q > 1 ? `<small>${money(p.p)} each</small>` : ''}</div></div>`;
    }).join('') + (n >= 10 ? `<div class="ci__bulk">${icon('chat')}<span><b>Ordering ${n}+ rolls?</b> You may qualify for bulk pricing. <button class="bulk__a" data-quote="Bulk order from cart" data-note="${n} items in cart">Get a quote</button></span></div>` : '') + upHtml
      : `<div class="ce">${icon('cart')}<p><b>Your cart is empty</b></p><p>Masking tape sold by the single roll, at a flat price.</p><div class="ce__b"><a class="bt bt--dark bt--sm" href="${B}masking-tapes/">Shop masking tapes</a><a class="bt bt--line bt--sm" href="${B}shop/">Shop all</a></div></div>` + upHtml;
    const sc = shipCost(), q = shipQuote();
    $('#cartSub').textContent = money(sub); $('#cartSub2').textContent = money(sub + sc);
    $('#shipEst').hidden = !SHIP.open || !n; if (SHIP.open && n) $('#shipEst').innerHTML = shipBox();
    $('#cartNi').textContent = n ? `(${n} item${n > 1 ? 's' : ''})` : '';
    $('#cartShip').innerHTML = (sc ? `<b>${money(sc)}</b> Expedited` : sub >= FREE_SHIP ? `<b class="g">FREE</b> Standard` : `Standard, calculated at checkout`) + (q ? ` to ${SHIP.st}` : '') + ` · <button class="sb__l" data-ship-toggle>${SHIP.open ? 'Hide' : q ? 'Change' : 'Estimate'}</button>`;
    $('#cartFoot').classList.toggle('is-empty', !cart.length);
  }
  $('#cartItems').addEventListener('click', e => {
    const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]');
    if (q) { const i = cart[+q.dataset.i]; i.q += +q.dataset.q; if (i.q < 1) cart.splice(+q.dataset.i, 1); }
    if (rm) cart.splice(+rm.dataset.rm, 1);
    if (q || rm) { save(); renderCart(); }
  });
  const openCart = () => { closeMenus(); $('#cart').classList.add('is-open'); $('#cart').setAttribute('aria-hidden', 'false'); };
  const closeCart = () => { $('#cart').classList.remove('is-open'); $('#cart').setAttribute('aria-hidden', 'true'); };
  $('#openCart').addEventListener('click', openCart);
  $('#cart').addEventListener('click', e => { if (e.target.id === 'cart' || e.target.closest('[data-close-cart]')) closeCart(); });
  $('#checkout').addEventListener('click', () => toast('Prototype: this opens Shopify secure checkout'));

  /* ================= Quote modal ================= */
  const md = $('#quote');
  function openQuote(ctx) {
    closeMenus(); closeCart(); closeSearch(); closeMnav();
    $('#qf .md__ok').hidden = true;
    const pr = $('#qfProd');
    if (ctx && ctx.name) { pr.hidden = false; pr.innerHTML = `${ctx.vis || ''}<span><b>${ctx.name}</b><small>${ctx.note || 'Bulk quantity pricing'}</small></span>`; $('#qfProduct').value = ctx.name + (ctx.size ? ' — ' + ctx.size : ''); }
    else { pr.hidden = true; $('#qfProduct').value = ''; }
    md.classList.add('is-open'); md.setAttribute('aria-hidden', 'false');
    setTimeout(() => $('#qf input[name=name]').focus(), 80);
  }
  const closeQuote = () => { md.classList.remove('is-open'); md.setAttribute('aria-hidden', 'true'); };
  md.addEventListener('click', e => { if (e.target === md || e.target.closest('[data-close-quote]')) closeQuote(); });
  $('#qfType').addEventListener('click', e => { const b = e.target.closest('button'); if (b) $$('button', $('#qfType')).forEach(x => x.classList.toggle('is-on', x === b)); });
  $('#qf').addEventListener('submit', e => {
    e.preventDefault(); let ok = true;
    $$('#qf input[required]').forEach(i => { const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)); i.classList.toggle('is-err', bad); if (bad) ok = false; });
    if (ok) $('#qf .md__ok').hidden = false; else toast('Please add your name and a valid email');
  });

  /* ================= Global clicks ================= */
  document.addEventListener('click', e => {
    const u = e.target.closest('[data-unit]');
    if (u) { e.preventDefault(); if (u.dataset.unit !== UNIT) { UNIT = u.dataset.unit; try { localStorage.setItem('fineps-unit', UNIT); } catch (er) {} renderAll(); } return; }
    const a = e.target.closest('[data-add]');
    if (a) { e.preventDefault(); addToCart(a.dataset.add, +(a.dataset.qty || 1), a.dataset.variant || ''); if (a.classList.contains('add')) { const o = a.innerHTML; a.classList.add('is-done'); a.innerHTML = icon('check') + 'Added'; setTimeout(() => { a.classList.remove('is-done'); a.innerHTML = o; }, 1300); } return; }
    const q = e.target.closest('[data-quote]');
    if (q) { e.preventDefault(); const d = q.dataset; openQuote(d.quote ? { name: d.quote, size: d.size, note: d.note, vis: d.vis ? (ILL[d.vis] || `<img src="${im(d.vis)}" alt="">`) : '' } : null); return; }
    const t = e.target.closest('[data-tape]');
    if (t && MK[t.dataset.tape] && FPS.onTape) FPS.onTape(t.dataset.tape, e);
    const l = e.target.closest('[data-line]');
    if (l && LINES[l.dataset.line] && FPS.onLine) FPS.onLine(l.dataset.line, e);
  });

  /* ================= Header menus ================= */
  const nvUl = $('#nvUl');
  const menuLink = x => `<a class="mm__l" href="${x.href}" ${x.attr || ''}><span class="th">${x.vis}</span><span><b>${x.n}${x.isNew ? ' <span class="new">New</span>' : ''}</b><small>${x.d}</small></span></a>`;
  function buildNav() {
    const catDesc = ids => { const ps = ids.map(i => PBY[i]).filter(Boolean), live = ps.filter(p => !p.soon && pItems(p).length), cm = ps.filter(p => p.soon && comingFor(p).length);
      return (ps.length > 1 ? ps.length + ' types · ' : '') + (live.length ? 'from ' + money(Math.min(...live.map(pFrom))) + ' / roll' : cm.length ? 'Arriving soon' : 'Available on request'); };
    const maskLinks = TAPECATS.map(t => ({ n: CATS[t.key].n, d: catDesc(t.ids), vis: CATS[t.key].img ? `<img src="${im(CATS[t.key].img)}" alt="">` : ILL[CATS[t.key].ill], href: CATS[t.key].page }));
    const lineLinks = k => (k === 'diecut' ? [{ n: 'All Masking Dots', d: 'Green polyester dots & high-temp paper discs', vis: `<img src="${im('cut-dots-hero')}" alt="">`, href: CATS['masking-dots'].page }] : []).concat(PRODUCTS.filter(p => p.line === k).map(p => ({ n: p.n, d: p.soon ? (comingFor(p).length ? 'Arriving soon' : 'Available on request') : 'from ' + money(pFrom(p)), vis: visual(p), href: purl(p.id) })));
    const mega = (title, links, promo, page) => `<div class="mm"><div class="w mm__in"><div><div class="mm__h"><b>${title}</b>${page ? `<a class="tl" href="${page}">View all ${icon('arrow')}</a>` : ''}</div><div class="mm__g">${links.map(menuLink).join('')}</div></div>${promo}</div></div>`;
    const promo = (h, s, vis, btn, attr) => `<div class="mm__p"><b>${h}</b><small>${s}</small>${vis}<button class="bt bt--dark bt--sm" ${attr}>${btn}</button></div>`;
    const items = [
      { n: 'Masking Tapes', main: true, panel: mega('Masking tapes', maskLinks, promo('Not sure which tape?', 'Tell us your coating and cure temperature.', `<img src="${im('cut-green-tape')}" alt="">`, 'Ask our team', 'data-quote="Masking tape recommendation"'), CATS.masking.page) },
      ...LINE_ORDER.map(k => ({ n: LINES[k].n, isNew: LINES[k].isNew, panel: mega(LINES[k].n, lineLinks(k), promo('Bulk orders', 'Deeper pricing on larger quantities.', LINES[k].img ? `<img src="${im(LINES[k].img)}" alt="">` : ILL[LINES[k].ill], 'Request a quote', `data-quote="${esc(LINES[k].n)}"`), CATS[k].page) })),
      { n: 'Industries', panel: mega('Shop by industry', INDS.map(i => ({ n: i.n, d: i.d, vis: `<img src="${im(i.img)}" alt="" style="width:50px;height:50px;object-fit:cover">`, href: B + 'industries/#' + slug(i.n) })), promo('One supplier', 'For coating, plating, packaging and screens.', `<img src="${im('cut-glass-cloth')}" alt="">`, 'Talk to sales', 'data-quote="Industry supply"'), B + 'industries/') }
    ];
    nvUl.innerHTML = items.map(x => `<li class="nv__i" data-menu><button class="nv__b ${x.main ? 'nv__b--main' : ''}" aria-expanded="false">${x.n}${x.isNew ? ' <span class="new">New</span>' : ''}${icon('chev', 'ic chev')}</button>${x.panel}</li>`).join('') +
      `<li class="nv__sp"></li><li class="nv__i"><a class="nv__b" href="${B}about/">About</a></li><li class="nv__i"><a class="nv__b" href="${B}contact/">Contact</a></li>`;
    $('#mnavList').innerHTML = items.map((x, i) => `<details class="macc" ${i === 0 ? 'open' : ''}><summary>${x.n}${x.isNew ? ' <span class="new">New</span>' : ''}${icon('chev', 'ic chev')}</summary><div class="macc__b">${(i === 0 ? maskLinks : i === items.length - 1 ? INDS.map(d => ({ n: d.n, href: B + 'industries/#' + slug(d.n) })) : lineLinks(LINE_ORDER[i - 1])).map(l => `<a href="${l.href}">${l.n}</a>`).join('')}<a href="${i === 0 ? CATS.masking.page : i === items.length - 1 ? B + 'industries/' : CATS[LINE_ORDER[i - 1]].page}"><b>View all</b></a></div></details>`).join('') + [B + 'shop/|Shop all products', B + 'bulk-quote/|Bulk quote', B + 'about/|About us', B + 'contact/|Contact', B + 'help/|FAQ & shipping'].map(x => `<a class="mnav__l" href="${x.split('|')[0]}">${x.split('|')[1]}</a>`).join('');
    wireMenus();
  }
  let menus = [];
  const setOpen = (li, on) => { li.classList.toggle('is-open', on); const b = li.querySelector(':scope > button'); if (b) b.setAttribute('aria-expanded', on); };
  function closeMenus(ex) { menus.forEach(m => m !== ex && setOpen(m, false)); }
  function wireMenus() {
    menus = $$('[data-menu]', nvUl);
    menus.forEach(li => {
      let ti, to;
      li.addEventListener('mouseenter', () => { if (!fine.matches) return; clearTimeout(to); ti = setTimeout(() => { closeMenus(li); setOpen(li, true); }, menus.some(m => m.classList.contains('is-open')) ? 0 : 90); });
      li.addEventListener('mouseleave', () => { if (!fine.matches) return; clearTimeout(ti); to = setTimeout(() => setOpen(li, false), 220); });
      li.querySelector(':scope > button').addEventListener('click', () => { const on = !li.classList.contains('is-open'); closeMenus(li); setOpen(li, on); });
      li.addEventListener('focusout', e => { if (!li.contains(e.relatedTarget)) setOpen(li, false); });
      li.addEventListener('click', e => { if (e.target.closest('.mm a, .mm [data-quote]')) setOpen(li, false); });
    });
  }
  document.addEventListener('pointerdown', e => { if (!e.target.closest('[data-menu]')) closeMenus(); if (!e.target.closest('#ps')) closeSearch(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeMenus(); closeCart(); closeQuote(); closeSearch(); closeMnav(); }
    if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); $('#psIn').focus(); }
  });
  const onScroll = () => { $('#hd').classList.toggle('is-s', scrollY > 10); $('#mb').classList.toggle('is-on', scrollY > 700); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const mnav = $('#mnav');
  function closeMnav() { mnav.classList.remove('is-open'); mnav.setAttribute('aria-hidden', 'true'); $('#burger').setAttribute('aria-expanded', 'false'); }
  $('#burger').addEventListener('click', () => { mnav.classList.add('is-open'); mnav.setAttribute('aria-hidden', 'false'); $('#burger').setAttribute('aria-expanded', 'true'); });
  mnav.addEventListener('click', e => { if (e.target === mnav || e.target.closest('[data-close-mnav]') || e.target.closest('.macc__b a')) closeMnav(); });
  (function () { const t = $('#annTrack'), g = t.firstElementChild; let k = 0; while (g.scrollWidth < innerWidth + 200 && k++ < 4) g.insertAdjacentHTML('beforeend', g.innerHTML); const c = g.cloneNode(true); c.setAttribute('aria-hidden', 'true'); t.appendChild(c); })();

  /* ================= Search ================= */
  const ps = $('#ps'), psIn = $('#psIn'), psPop = $('#psPop');
  const IDX = [
    ...MASK.map(m => ({ kind: 'tape', id: m.id, name: m.n, text: (m.n + ' ' + m.s + ' masking tape ' + (m.opts || '')).toLowerCase(), vis: visual(m), soon: m.soon, price: m.soon ? 0 : minP(tapeItems(m)) })),
    ...LINE_ORDER.flatMap(k => (LINES[k].range || []).map(([n, ill]) => ({ kind: 'range', line: k, name: n, text: (n + ' ' + LINES[k].n).toLowerCase(), vis: ILL[ill] })))
  ];
  const PROD = CAT.filter(p => TAPE_F.includes(p.f) ? (p.s && p.k === 'Single roll') : p.k !== 'Case');
  let psSel = -1;
  function openSearch() { ps.classList.add('is-open'); psIn.setAttribute('aria-expanded', 'true'); }
  function closeSearch() { ps.classList.remove('is-open'); psIn.setAttribute('aria-expanded', 'false'); psSel = -1; }
  function psRow(c, hl) {
    const name = hl ? hl(c.name) : c.name;
    if (c.kind === 'tape') return `<a class="ps__r" role="option" href="${purl(c.id)}"><span class="th">${c.vis}</span><span><b>${name}</b><small>${c.soon ? 'Masking tape · available on request' : 'Masking tape · single roll'}</small></span><em class="${c.soon ? 'q' : ''}">${c.soon ? 'Quote' : 'from ' + money(c.price)}</em></a>`;
    return `<a class="ps__r" role="option" href="${purl(slug(c.name))}"><span class="th">${c.vis}</span><span><b>${name}</b><small>${LINES[c.line].n} · available on request</small></span><em class="q">Quote</em></a>`;
  }
  function runSearch() {
    const raw = psIn.value.trim().toLowerCase();
    if (!raw) {
      psPop.innerHTML = `<p class="ps__h">Popular searches</p><div class="ps__cats">${['green PET tape', 'masking dots', 'glass cloth', 'polyimide', 'silicone plugs', 'hooks', '1 inch', '25 mm'].map(s => `<a href="#" data-ps="${esc(s)}">${icon('search')}${s}</a>`).join('')}</div><p class="ps__h">In-stock masking tape</p>` + MASK.filter(m => !m.soon).map(m => psRow({ kind: 'tape', id: m.id, name: m.n, vis: visual(m), price: minP(tapeItems(m)) })).join('');
      return;
    }
    const q = raw.replace(/(\d+(?:\.\d+)?)\s*(?:millimeters|millimeters|mm)\b/g, '$1mm').replace(/(\d+(?:\.\d+)?)\s*(?:inches|inch|in)\b/g, '$1"').replace(/(^|\s)\.(\d)/g, '$10.$2');
    const sizeTok = [];
    const words = q.split(/\s+/).filter(Boolean).filter(t => {
      let m = t.match(/^(\d+(?:\.\d+)?)mm$/); if (m) { sizeTok.push(+m[1] / 25.4); return false; }
      m = t.match(/^(\d+(?:\.\d+)?|\d\/\d)"$/); if (m) { sizeTok.push(frac(m[1])); return false; }
      return true;
    });
    const sizeOk = p => !sizeTok.length || (p.s && sizeTok.every(v => Math.abs(num(p.s) - v) <= Math.max(.02, v * .04)));
    const plural = w => [w, w.replace(/s$/, '')];
    const has = (h, w) => plural(w).some(x => h.includes(x));
    const cats = IDX.filter(x => words.length && words.every(w => has(x.text, w))).slice(0, 6);
    const prods = PROD.filter(p => { const h = (p.t + ' ' + p.f + (p.f === 'pet' ? ' polyester green pet' : '') + (TAPE_F.includes(p.f) ? ' masking tape' : '')).toLowerCase(); return words.every(w => has(h, w)) && sizeOk(p); })
      .sort((a, b) => (TAPE_F.includes(b.f) - TAPE_F.includes(a.f)) || (b.a - a.a)).slice(0, 6);
    const hl = s => { let o = esc(s); words.forEach(w => { if (w.length > 1) o = o.replace(new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>'); }); return o; };
    let html = '';
    if (cats.length) html += `<p class="ps__h">Categories</p>` + cats.map(c => psRow(c, hl)).join('');
    if (prods.length) html += `<p class="ps__h">Products</p>` + prods.map(p => `<div class="ps__r" role="option" data-add="${p.h}" data-variant="${esc(p.v[0] || '')}"><img src="${im(imgFor(p))}" alt=""><span><b>${hl(short(p))}</b><small>${[p.s && fmtSize(p.s), p.k && p.k !== 'Single roll' ? fmtLen(p.k) : 'Single roll', p.a ? 'In stock' : 'Contact us'].filter(Boolean).join(' · ')}</small></span><em>${money(p.p)}</em></div>`).join('');
    if (!html) html = `<p class="ps__none">No exact match for “${esc(psIn.value)}”. <button class="tl" data-quote="${esc(psIn.value)}" data-note="Product request from search">Ask us to source it</button></p>`;
    else html += `<div class="ps__all"><span>${prods.length + cats.length} results</span><button class="tl" data-quote="${esc(psIn.value)}">Bulk quote</button></div>`;
    psPop.innerHTML = html;
  }
  psIn.addEventListener('focus', () => { runSearch(); openSearch(); });
  psIn.addEventListener('input', () => { psSel = -1; runSearch(); openSearch(); });
  psIn.addEventListener('keydown', e => {
    const rows = $$('.ps__r', psPop);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); psSel = (psSel + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length; rows.forEach((r, i) => r.classList.toggle('is-k', i === psSel)); if (rows[psSel]) rows[psSel].scrollIntoView({ block: 'nearest' }); }
    if (e.key === 'Enter') { e.preventDefault(); const r = rows[psSel >= 0 ? psSel : 0]; if (r) r.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
  });
  psPop.addEventListener('click', e => {
    const s = e.target.closest('[data-ps]'); if (s) { e.preventDefault(); psIn.value = s.dataset.ps; runSearch(); psIn.focus(); return; }
    if (e.target.closest('.ps__r, [data-quote]')) closeSearch();
  });

  /* ================= FAQ accordion / newsletter / wordmark ================= */
  document.addEventListener('click', e => { const b = e.target.closest('.qa .q>button'); if (!b) return; const q = b.parentElement, box = q.parentElement, on = !q.classList.contains('is-open'); $$('.q', box).forEach(x => { x.classList.remove('is-open'); x.firstElementChild.setAttribute('aria-expanded', 'false'); }); if (on) { q.classList.add('is-open'); b.setAttribute('aria-expanded', 'true'); } });
  $$('form.nl').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); const ok = $('.nl__ok', f); if (ok) ok.hidden = false; $('input', f).value = ''; }));
  const wm = $('#wm'), WL = wm ? $$('span', wm) : [];
  const hot = i => WL.forEach((l, j) => { l.classList.toggle('is-hot', j === i); l.classList.toggle('is-near', Math.abs(j - i) === 1); });
  if (wm) { wm.addEventListener('mousemove', e => { let b = 0, bd = 1e9; WL.forEach((l, j) => { const r = l.getBoundingClientRect(), dd = Math.abs(e.clientX - (r.left + r.width / 2)); if (dd < bd) { bd = dd; b = j; } }); hot(b); }); wm.addEventListener('mouseleave', () => hot(-9)); }

  /* ================= Init + shared API for page scripts ================= */
  const hooks = [];
  function renderAll() { renderCart(); hooks.forEach(f => f()); if (ps.classList.contains('is-open')) runSearch(); }
  const FPS = window.FPS = { B, PSIZES, PN, TAPECATS, SUBCATS, comingFor, partNo, splFt, SPL_PROF, NETGAL, shipBox, shipCost, $, $$, esc, money, icon, im, fine, fmtSize, fmtLen, fmtYd, unitWord, CAT, BY, num, short, TAPE_F, singles, famAll, minP, imgFor, ILL, visual,
    MASK, MK, NET, netInfo, ftLen, tapeItems, dotsCount, LINES, LINE_ORDER, INDS, ut, toast, addToCart, openQuote, cardItems, slug, CATS, FAMINFO, PRODUCTS, PBY, purl, pItems, pFrom,
    get cart() { return cart; }, setCart(c) { cart = c; save(); renderCart(); }, onUnit(f) { hooks.push(f); }, onTape: null, onLine: null };
  Object.defineProperty(FPS, 'UNIT', { get: () => UNIT });
  buildNav(); renderCart();
})();
