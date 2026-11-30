/* SK Steel Industries — CRO home page concept */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ref = () => 'SK-' + new Date().getFullYear().toString().slice(2) + '-' + Math.floor(10000 + Math.random() * 89999);

  /* ---------------------------------------------------------
     SVG illustrations (technical, metallic)
  --------------------------------------------------------- */
  function extrude(pts, d, hole) {
    // oblique extrusion of a front polygon
    let area = 0;
    for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; area += a[0] * b[1] - b[0] * a[1]; }
    const cw = area > 0; // y-down screen coords
    const dl = Math.hypot(d[0], d[1]);
    const faces = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      const ex = b[0] - a[0], ey = b[1] - a[1];
      const n = cw ? [-ey, ex] : [ey, -ex];
      if (n[0] * d[0] + n[1] * d[1] <= 0) continue;
      const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const depth = (mid[0] * d[0] + mid[1] * d[1]) / dl;
      const horiz = Math.abs(ey) < Math.abs(ex);
      faces.push({ depth, horiz, q: [a, b, [b[0] + d[0], b[1] + d[1]], [a[0] + d[0], a[1] + d[1]]] });
    }
    faces.sort((x, y) => x.depth - y.depth);
    const P = q => q.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
    let s = faces.map(f => `<polygon points="${P(f.q)}" fill="${f.horiz ? '#c7ced6' : '#7b8592'}" stroke="#5a636f" stroke-width=".6" stroke-linejoin="round"/>`).join('');
    const front = 'M' + pts.map(p => p.join(',')).join('L') + 'Z' + (hole ? 'M' + hole.map(p => p.join(',')).join('L') + 'Z' : '');
    if (hole) s += `<path d="M${hole.map(p => p.join(',')).join('L')}Z" fill="url(#gDark)"/>`;
    s += `<path d="${front}" fill="url(#gSteel)" fill-rule="evenodd" stroke="#5a636f" stroke-width=".8" stroke-linejoin="round"/>`;
    return s;
  }
  const dim = (x1, y1, x2, y2, label, lx, ly) =>
    `<g stroke="#ff5b1f" stroke-width=".9" fill="none"><path d="M${x1},${y1}L${x2},${y2}"/><path d="M${x1},${y1 - 3}v6M${x2},${y2 - 3}v6"/></g><text x="${lx}" y="${ly}" font-family="JetBrains Mono,monospace" font-size="7" fill="#c23d0a">${label}</text>`;

  const SVG = {
    rebar() {
      let s = '<g transform="rotate(-16 100 75)">';
      [44, 62, 80, 98].forEach((y, k) => {
        const x0 = 18 + k * 6;
        s += `<rect x="${x0}" y="${y}" width="${164 - k * 6}" height="12" rx="6" fill="url(#gSteel)" stroke="#5a636f" stroke-width=".7"/>`;
        for (let x = x0 + 6; x < x0 + 158 - k * 6; x += 7) s += `<path d="M${x},${y + 1}l4,10" stroke="#6f7986" stroke-width="1.2" opacity=".8"/>`;
        s += `<path d="M${x0 + 4},${y + 6}H${x0 + 160 - k * 6}" stroke="#55606c" stroke-width="1.1" opacity=".6"/>`;
      });
      return s + '</g>' + dim(30, 136, 170, 136, 'Ø 8–40 mm', 78, 147);
    },
    ibeam() {
      return extrude([[40, 40], [100, 40], [100, 52], [75, 52], [75, 118], [100, 118], [100, 130], [40, 130], [40, 118], [65, 118], [65, 52], [40, 52]], [70, -25]) + dim(40, 140, 100, 140, '100–900', 52, 149);
    },
    angle() {
      return extrude([[38, 34], [52, 34], [52, 112], [104, 112], [104, 126], [38, 126]], [68, -24]) +
        `<g transform="translate(96 0)">${extrude([[18, 58], [62, 58], [62, 68], [28, 68], [28, 112], [62, 112], [62, 122], [18, 122]], [22, -8])}</g>`;
    },
    plate() {
      let s = '';
      [[0, 0], [0, -14], [0, -28], [0, -42]].forEach(([, dy], i) => {
        const y = 108 + dy, h = i === 3 ? 4 : 9;
        s += `<polygon points="20,${y} 120,${y} 182,${y - 34} 82,${y - 34}" fill="${i === 3 ? 'url(#gSteelH)' : '#c7ced6'}" stroke="#5a636f" stroke-width=".7"/>`;
        s += `<polygon points="20,${y} 120,${y} 120,${y + h} 20,${y + h}" fill="url(#gSteel)" stroke="#5a636f" stroke-width=".7"/>`;
        s += `<polygon points="120,${y} 182,${y - 34} 182,${y - 34 + h} 120,${y + h}" fill="#7b8592" stroke="#5a636f" stroke-width=".7"/>`;
      });
      return s + dim(20, 132, 120, 132, '1.6–150 mm', 46, 143);
    },
    coil() {
      let s = `<ellipse cx="112" cy="76" rx="44" ry="56" fill="#7b8592"/><rect x="70" y="20" width="42" height="112" fill="#7b8592"/>`;
      s += `<ellipse cx="70" cy="76" rx="44" ry="56" fill="url(#gSteelH)" stroke="#5a636f" stroke-width=".8"/>`;
      for (let r = 50; r > 18; r -= 5) s += `<ellipse cx="70" cy="76" rx="${r * .79}" ry="${r}" fill="none" stroke="#6f7986" stroke-width=".7" opacity=".7"/>`;
      s += `<ellipse cx="70" cy="76" rx="13" ry="17" fill="url(#gDark)"/>`;
      s += `<path d="M104,110 Q150,128 186,124 L186,132 Q150,136 100,118Z" fill="url(#gSteel)" stroke="#5a636f" stroke-width=".7"/>`;
      return s;
    },
    pipes() {
      let s = '';
      const pos = [[70, 92], [110, 92], [150, 92], [90, 58], [130, 58], [110, 24]];
      pos.forEach(([x, y]) => {
        s += `<path d="M${x},${y - 19} l22,-10 v38 l-22,10z" fill="#7b8592"/>`;
        s += `<circle cx="${x}" cy="${y}" r="20" fill="url(#gSteel)" stroke="#5a636f" stroke-width=".8"/><circle cx="${x}" cy="${y}" r="14" fill="url(#gDark)"/><circle cx="${x - 3}" cy="${y - 3}" r="14" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="3"/>`;
      });
      return `<g transform="translate(-10 18)">${s}</g>`;
    },
    shs() {
      let s = '';
      [[40, 50], [92, 50], [66, 16]].forEach(([x, y], i) => {
        s += `<g transform="translate(${x - 40} ${y - 50 + 30})">${extrude([[40, 40], [86, 40], [86, 86], [40, 86]], [30, -11], [[48, 48], [78, 48], [78, 78], [48, 78]])}</g>`;
      });
      return s + dim(40, 138, 86, 138, '20–400', 47, 148);
    },
    ss() {
      let s = `<polygon points="18,104 120,104 184,60 82,60" fill="url(#gSteelH)" stroke="#5a636f" stroke-width=".7"/><polygon points="18,104 120,104 120,110 18,110" fill="url(#gSteel)"/><polygon points="120,104 184,60 184,66 120,110" fill="#7b8592"/>`;
      for (let i = 0; i < 14; i++) s += `<path d="M${26 + i * 7},104 L${90 + i * 7},60" stroke="#fff" stroke-opacity=".35" stroke-width=".6"/>`;
      s += `<g transform="rotate(-34 100 60)"><rect x="40" y="40" width="120" height="22" rx="2" fill="url(#gSteel)" stroke="#5a636f" stroke-width=".7"/><ellipse cx="160" cy="51" rx="5" ry="11" fill="url(#gDark)" stroke="#5a636f"/><path d="M44,45H156" stroke="#fff" stroke-opacity=".8" stroke-width="2"/></g>`;
      return s;
    },
    wire() {
      let s = '';
      for (let i = 0; i < 9; i++) s += `<ellipse cx="${70 + i * 7}" cy="75" rx="18" ry="44" fill="none" stroke="url(#gSteelH)" stroke-width="4"/>`;
      return s + `<ellipse cx="70" cy="75" rx="18" ry="44" fill="none" stroke="#5a636f" stroke-width="1"/>`;
    },
    coupler() {
      let s = `<rect x="30" y="64" width="50" height="16" rx="8" fill="url(#gSteel)" stroke="#5a636f"/><rect x="120" y="64" width="50" height="16" rx="8" fill="url(#gSteel)" stroke="#5a636f"/><rect x="72" y="52" width="56" height="40" rx="5" fill="url(#gSteel)" stroke="#5a636f"/>`;
      for (let x = 78; x < 126; x += 6) s += `<path d="M${x},54v36" stroke="#6f7986" stroke-width="1"/>`;
      return s;
    },
    baseplate() {
      let s = extrude([[40, 92], [140, 92], [140, 104], [40, 104]], [30, -30]);
      [[58, 86], [124, 86], [82, 68], [148, 68]].forEach(([x, y]) => { s += `<rect x="${x - 4}" y="${y - 40}" width="8" height="42" fill="url(#gSteelH)" stroke="#5a636f" stroke-width=".6"/><ellipse cx="${x}" cy="${y - 40}" rx="6" ry="2.5" fill="#c7ced6" stroke="#5a636f" stroke-width=".6"/>`; });
      return s;
    },
    flange() {
      let s = `<ellipse cx="112" cy="75" rx="40" ry="52" fill="#7b8592"/><rect x="92" y="23" width="20" height="104" fill="#7b8592"/><ellipse cx="92" cy="75" rx="40" ry="52" fill="url(#gSteelH)" stroke="#5a636f"/><ellipse cx="92" cy="75" rx="18" ry="24" fill="url(#gDark)"/>`;
      for (let a = 0; a < 8; a++) { const t = a * Math.PI / 4; s += `<ellipse cx="${92 + Math.cos(t) * 29}" cy="${75 + Math.sin(t) * 38}" rx="4" ry="5" fill="#3a414c"/>`; }
      return s;
    },
    bolt() {
      let s = `<polygon points="60,40 92,40 104,60 92,80 60,80 48,60" fill="url(#gSteel)" stroke="#5a636f"/><rect x="104" y="50" width="70" height="20" fill="url(#gSteelH)" stroke="#5a636f"/>`;
      for (let x = 112; x < 174; x += 5) s += `<path d="M${x},50l3,20" stroke="#6f7986" stroke-width="1"/>`;
      return s;
    },
    saw() {
      let s = `<circle cx="100" cy="75" r="50" fill="url(#gSteelH)" stroke="#5a636f"/>`;
      for (let a = 0; a < 24; a++) { const t = a * Math.PI / 12; s += `<path d="M${100 + Math.cos(t) * 50},${75 + Math.sin(t) * 50} L${100 + Math.cos(t + .14) * 58},${75 + Math.sin(t + .14) * 58} L${100 + Math.cos(t + .26) * 50},${75 + Math.sin(t + .26) * 50}Z" fill="#9aa4b1" stroke="#5a636f" stroke-width=".5"/>`; }
      return s + `<circle cx="100" cy="75" r="12" fill="url(#gDark)"/><circle cx="160" cy="30" r="14" fill="url(#gHot)"/>`;
    },
    bend() {
      return `<path d="M30,120 H90 Q120,120 120,90 V30" fill="none" stroke="url(#gSteelH)" stroke-width="14" stroke-linecap="round"/><path d="M30,120 H90 Q120,120 120,90 V30" fill="none" stroke="#5a636f" stroke-width="1" stroke-dasharray="3 5"/><path d="M140,100 A40,40 0 0 0 100,60" fill="none" stroke="#ff5b1f" stroke-width="1.4" stroke-dasharray="4 3"/><text x="146" y="80" font-family="JetBrains Mono,monospace" font-size="9" fill="#c23d0a">90°</text>`;
    },
    galv() {
      let s = extrude([[40, 70], [140, 70], [140, 90], [40, 90]], [30, -22]);
      for (let i = 0; i < 18; i++) s += `<circle cx="${45 + (i * 37) % 110}" cy="${74 + (i * 13) % 14}" r="1.6" fill="#fff" opacity=".7"/>`;
      return s + `<path d="M150,30 q8,12 0,18 q-8,-6 0,-18z" fill="#9fd3ff" stroke="#5a8fc0"/>`;
    },
    drill() {
      return extrude([[30, 90], [150, 90], [150, 104], [30, 104]], [26, -22]) + `<rect x="94" y="18" width="12" height="56" fill="url(#gSteelH)" stroke="#5a636f"/><path d="M94,74 L100,86 L106,74Z" fill="#9aa4b1" stroke="#5a636f"/><path d="M94,28l12,8M94,40l12,8M94,52l12,8" stroke="#5a636f"/>`;
    }
  };
  const svg = (key, cls = '') => `<svg class="${cls}" viewBox="0 0 200 150" role="img" aria-hidden="true">${(SVG[key] || SVG.plate)()}</svg>`;

  /* ---------------------------------------------------------
     Product data
  --------------------------------------------------------- */
  const P = {
    tmt: { name: 'TMT Rebar', cat: 'long', badge: 'Best seller', hot: true, grades: ['Fe 500D', 'Fe 550D', 'B500B', 'ASTM A615 Gr 60'], sizes: '8–40 mm · 12 m lengths', std: 'IS 1786 · BS 4449 · ASTM A615', unit: 'MT', svg: 'rebar', desc: 'High-strength thermo-mechanically treated bars with excellent ductility and bond strength. Straight lengths, coils, or cut and bent to your bar bending schedule.', ups: ['binding', 'couplers', 'bending', 'beams'] },
    beams: { name: 'Structural Beams (I / H)', cat: 'long', grades: ['IS 2062 E250', 'IS 2062 E350', 'ASTM A992', 'S275JR', 'S355JR'], sizes: '100–900 mm depth', std: 'IS 808 · ASTM A6 · EN 10365', unit: 'MT', svg: 'ibeam', desc: 'Hot-rolled I-beams, H-beams, wide flange and universal sections for frames, bridges and industrial sheds.', ups: ['baseplates', 'fasteners', 'cutting', 'galv'] },
    channels: { name: 'Channels & Angles', cat: 'long', grades: ['IS 2062 E250', 'ASTM A36', 'S275JR'], sizes: '25×25 to 200×200 mm', std: 'IS 808 · ASTM A6 · EN 10056', unit: 'MT', svg: 'angle', desc: 'Equal and unequal angles, parallel and tapered flange channels for bracing, purlins and fabrication.', ups: ['fasteners', 'galv', 'cutting', 'beams'] },
    plates: { name: 'HR Plates & Sheets', cat: 'flat', badge: 'Ready stock', grades: ['S355J2+N', 'ASTM A36', 'ASTM A516 Gr 70', 'IS 2062 E350'], sizes: '1.6–150 mm thick · up to 3,000 mm wide', std: 'EN 10025 · ASTM A6 · IS 2062', unit: 'MT', svg: 'plate', desc: 'Hot-rolled plates and sheets for structural, pressure vessel and shipbuilding use. Cut to size or profile-cut to drawing.', ups: ['cutting', 'drilling', 'baseplates', 'coils'] },
    coils: { name: 'HR / CR / GI Coils', cat: 'flat', grades: ['SAE 1008', 'DC01', 'DX51D Z120', 'DX51D Z275'], sizes: '0.3–25 mm · 900–2,000 mm wide', std: 'EN 10130 · EN 10346 · ASTM A653', unit: 'MT', svg: 'coil', desc: 'Hot-rolled, cold-rolled and galvanised coils, also slit or cut to length for roofing, panels and automotive parts.', ups: ['cutting', 'plates', 'stainless'] },
    pipes: { name: 'MS & Seamless Pipes', cat: 'pipe', badge: 'Best seller', grades: ['API 5L X42–X70', 'ASTM A106 Gr B', 'ASTM A53', 'IS 1239'], sizes: '½″–48″ NB · SCH 10 to XXS', std: 'API 5L · ASTM A106 · ASME B36.10', unit: 'MT', svg: 'pipes', desc: 'ERW, LSAW and seamless pipes for oil & gas, water, structural and process lines with full heat traceability.', ups: ['flanges', 'galv', 'cutting', 'hollow'] },
    hollow: { name: 'Hollow Sections (SHS / RHS)', cat: 'pipe', grades: ['IS 4923 YSt 310', 'EN 10219 S355J2H', 'ASTM A500 Gr B'], sizes: '20×20 to 400×400 mm · 1.6–16 mm wall', std: 'EN 10219 · ASTM A500 · IS 4923', unit: 'MT', svg: 'shs', desc: 'Square and rectangular hollow sections for columns, trusses, canopies and solar mounting structures.', ups: ['baseplates', 'galv', 'cutting', 'fasteners'] },
    stainless: { name: 'Stainless Sheets, Coils & Pipes', cat: 'ss', grades: ['304 / 304L', '316 / 316L', '202', '430'], sizes: '0.4–50 mm · 2B, BA, No.4, HL finish', std: 'ASTM A240 · A312 · EN 10088', unit: 'MT', svg: 'ss', desc: 'Austenitic and ferritic stainless in sheet, coil, plate and pipe for food, pharma, chemical and architectural work.', ups: ['flanges', 'cutting', 'fasteners'] },
    binding: { name: 'Binding Wire (GI / Black)', acc: true, short: '18–22 SWG, 25 kg coils', unit: 'MT', svg: 'wire' },
    couplers: { name: 'Rebar Couplers', acc: true, short: 'Mechanical splices, 12–40 mm', unit: 'Pieces', svg: 'coupler' },
    baseplates: { name: 'Base Plates & Anchor Bolts', acc: true, short: 'Cut and drilled to drawing', unit: 'Pieces', svg: 'baseplate' },
    flanges: { name: 'Flanges & Pipe Fittings', acc: true, short: 'ASME B16.5 / B16.9', unit: 'Pieces', svg: 'flange' },
    fasteners: { name: 'Structural Bolts (HSFG)', acc: true, short: 'Gr 8.8 / 10.9, galvanised', unit: 'Pieces', svg: 'bolt' },
    cutting: { name: 'Cut-to-length & Profile Cutting', acc: true, service: true, short: 'Saw, plasma & laser, ±1 mm', svg: 'saw' },
    bending: { name: 'Rebar Cutting & Bending', acc: true, service: true, short: 'To your bar bending schedule', svg: 'bend' },
    galv: { name: 'Hot-dip Galvanising', acc: true, service: true, short: 'ISO 1461, certificate included', svg: 'galv' },
    drilling: { name: 'Drilling, Blasting & Priming', acc: true, service: true, short: 'SA 2.5 blast + shop primer', svg: 'drill' }
  };
  const MAIN = Object.keys(P).filter(k => !P[k].acc);

  /* ---------------------------------------------------------
     Product grid + filters
  --------------------------------------------------------- */
  const grid = $('#pgrid');
  grid.innerHTML = MAIN.map(k => {
    const p = P[k];
    return `<article class="pcard" data-cat="${p.cat}" data-id="${k}">
      ${p.badge ? `<span class="pcard__badge ${p.hot ? 'pcard__badge--hot' : ''}">${p.badge}</span>` : ''}
      <span class="pcard__stock">In stock</span>
      <button class="pcard__vis" type="button" data-qv="${k}" aria-label="View specifications for ${esc(p.name)}">${svg(p.svg)}</button>
      <div class="pcard__body">
        <h3>${esc(p.name)}</h3>
        <p class="pcard__spec"><b>Sizes</b> ${esc(p.sizes)}<br><b>Grades</b> ${esc(p.grades.slice(0, 3).join(' · '))}</p>
        <div class="pcard__acts">
          <button class="btn btn--hot btn-add" type="button" data-add="${k}">+ Add to quote</button>
          <button class="btn btn--line" type="button" data-qv="${k}">Specs</button>
        </div>
      </div>
    </article>`;
  }).join('');

  function setFilter(cat) {
    $$('.filters button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.cat === cat)));
    $$('.pcard').forEach(c => c.classList.toggle('is-hidden', cat !== 'all' && c.dataset.cat !== cat));
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }
  $$('.filters button').forEach(b => b.addEventListener('click', () => setFilter(b.dataset.cat)));
  $$('[data-filter]').forEach(a => a.addEventListener('click', () => { setFilter(a.dataset.filter); closeMega(); }));

  /* ---------------------------------------------------------
     Quote list (side drawer with upsells)
  --------------------------------------------------------- */
  let cart = store.get('sk-quote', []).filter(i => P[i.id]);
  const drawer = $('#drawer'), scrim = $('[data-scrim]');
  let lastFocus = null;
  const GOAL = 3;

  function save() { store.set('sk-quote', cart); }
  function addItem(id, opts = {}) {
    const p = P[id]; if (!p) return;
    const ex = cart.find(i => i.id === id);
    if (ex) { if (opts.qty) ex.qty = opts.qty; if (opts.grade) ex.grade = opts.grade; if (opts.unit) ex.unit = opts.unit; }
    else cart.push({ id, qty: opts.qty || '', unit: opts.unit || p.unit || 'MT', grade: opts.grade || (p.grades ? p.grades[0] : '') });
    save(); render(); openCart();
    $$('[data-cart-count]').forEach(el => { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); });
  }
  function removeItem(id) { cart = cart.filter(i => i.id !== id); save(); render(); }

  function render() {
    const n = cart.length;
    $$('[data-cart-count]').forEach(el => el.textContent = n);
    $('[data-cart-sub]').textContent = n + (n === 1 ? ' product' : ' products');
    // product buttons state
    $$('[data-add]').forEach(b => {
      const on = cart.some(i => i.id === b.dataset.add);
      b.classList.toggle('is-added', on);
      if (b.classList.contains('btn-add')) b.textContent = on ? '✓ In quote list' : '+ Add to quote';
      const i = b.querySelector('i'); if (i) i.textContent = on ? '✓ Added' : '+ Add';
    });
    // lines
    const lines = $('[data-lines]');
    lines.innerHTML = cart.map(it => {
      const p = P[it.id];
      const qty = p.service ? '<span class="pcard__spec" style="margin:0">Priced per line in your quote</span>' :
        `<input type="number" min="0" step="any" inputmode="decimal" placeholder="Qty" value="${esc(it.qty)}" data-f="qty" aria-label="Quantity for ${esc(p.name)}">
         <select data-f="unit" aria-label="Unit">${['MT', 'Pieces', 'Metres'].map(u => `<option${u === it.unit ? ' selected' : ''}>${u}</option>`).join('')}</select>`;
      const grade = p.grades ? `<select data-f="grade" aria-label="Grade">${p.grades.map(g => `<option${g === it.grade ? ' selected' : ''}>${esc(g)}</option>`).join('')}</select>` : '';
      return `<li class="line" data-id="${it.id}"><div class="line__vis">${svg(p.svg)}</div><div><h4>${esc(p.name)}</h4><div class="line__ctrl">${qty}${grade}</div></div><button class="line__rm" type="button" data-rm>Remove</button></li>`;
    }).join('');
    $('[data-empty]').hidden = n > 0;
    // upsells
    const want = [];
    cart.forEach(it => (P[it.id].ups || []).forEach(u => { if (!want.includes(u)) want.push(u); }));
    if (n && !want.length) ['tmt', 'beams', 'plates', 'pipes'].forEach(u => want.push(u));
    const ups = want.filter(u => !cart.some(i => i.id === u)).slice(0, 4);
    $('[data-ups]').hidden = !ups.length;
    $('[data-ups-row]').innerHTML = ups.map(u => {
      const p = P[u];
      return `<div class="up"><div class="up__vis">${svg(p.svg)}</div><b>${esc(p.name)}</b><small>${esc(p.short || p.sizes)}</small><button type="button" data-add="${u}">+ Add</button></div>`;
    }).join('');
    // progress
    const prog = $('[data-progress]');
    const left = Math.max(0, GOAL - n);
    prog.classList.toggle('is-done', left === 0);
    $('[data-progress-msg]').textContent = left === 0 ? '✓ Consolidated freight unlocked: your list ships together on one load' :
      `Add ${left} more product${left > 1 ? 's' : ''} to unlock consolidated freight pricing`;
    $('[data-progress-bar]').style.width = Math.min(100, n / GOAL * 100) + '%';
    $('[data-dnext]').disabled = n === 0;
    // RFQ form banner
    $('[data-rfq-list]').hidden = n === 0;
    $('[data-rfq-count]').textContent = n;
  }

  $('[data-lines]').addEventListener('input', e => {
    const li = e.target.closest('.line'); if (!li) return;
    const it = cart.find(i => i.id === li.dataset.id); const f = e.target.dataset.f;
    if (it && f) { it[f] = e.target.value; save(); }
  });
  $('[data-lines]').addEventListener('click', e => { if (e.target.closest('[data-rm]')) removeItem(e.target.closest('.line').dataset.id); });

  function dstep(name) {
    $$('.drawer__step').forEach(s => s.classList.toggle('is-active', s.dataset.dstep === name));
    $('[data-progress]').hidden = name !== 'list';
    $('[data-foot]').hidden = name === 'done';
    $('[data-dnext]').textContent = name === 'form' ? 'Send quote request →' : 'Request quote for this list →';
    $('.drawer__body').scrollTop = 0;
  }
  function openCart() {
    if (drawer.classList.contains('is-open')) return;
    lastFocus = document.activeElement;
    dstep('list');
    scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add('is-on'));
    drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => drawer.focus(), 60);
  }
  function closeCart() {
    if (!drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true');
    scrim.classList.remove('is-on'); setTimeout(() => { scrim.hidden = true; }, 350);
    if (!$('.modal:not([hidden])')) document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  $('[data-dnext]').addEventListener('click', () => {
    const form = $('#drawerForm');
    if (!form.classList.contains('is-active')) { dstep('form'); setTimeout(() => form.querySelector('input').focus(), 80); return; }
    if (!validate(form)) return;
    $('[data-dstep="done"] [data-ref]').textContent = ref();
    cart = []; save(); render(); form.reset(); dstep('done');
  });
  $('[data-dback]').addEventListener('click', () => dstep('list'));
  scrim.addEventListener('click', closeCart);

  /* ---------------------------------------------------------
     Quick view modal
  --------------------------------------------------------- */
  function openModal(id) {
    const m = document.getElementById(id); if (!m) return;
    if (!lastFocus || !drawer.classList.contains('is-open')) lastFocus = document.activeElement;
    m.hidden = false; document.body.style.overflow = 'hidden';
    const f = m.querySelector('input,select,button:not(.x),a'); setTimeout(() => (f || m.querySelector('.x')).focus(), 50);
  }
  function closeModal(m) {
    m.hidden = true;
    if (!$('.modal:not([hidden])') && !drawer.classList.contains('is-open')) document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function quickView(k) {
    const p = P[k];
    $('[data-qv]', $('#qvModal')).innerHTML = `
      <div class="qv__vis">${svg(p.svg)}</div>
      <div class="qv__body">
        <p class="eyebrow">${{ long: 'Long products', flat: 'Flat products', pipe: 'Pipes & tubes', ss: 'Stainless steel' }[p.cat]}</p>
        <h3 id="qvTitle">${esc(p.name)}</h3>
        <p>${esc(p.desc)}</p>
        <table class="spec"><tbody>
          <tr><th>Size range</th><td>${esc(p.sizes)}</td></tr>
          <tr><th>Grades</th><td>${esc(p.grades.join(', '))}</td></tr>
          <tr><th>Standards</th><td>${esc(p.std)}</td></tr>
          <tr><th>Lead time</th><td>Stock 24–72 h · Mill 2–4 weeks</td></tr>
          <tr><th>Certificate</th><td>EN 10204 3.1 MTC</td></tr>
          <tr><th>Minimum order</th><td>No minimum on stock sizes</td></tr>
        </tbody></table>
        <form class="qv__form" data-qvform="${k}">
          <label class="field"><span>Grade</span><select name="grade">${p.grades.map(g => `<option>${esc(g)}</option>`).join('')}</select></label>
          <label class="field"><span>Quantity (MT)</span><input name="qty" type="number" min="0" step="any" inputmode="decimal" placeholder="e.g. 20"></label>
          <button class="btn btn--hot btn--block" type="submit">+ Add to quote list</button>
        </form>
      </div>`;
    openModal('qvModal');
  }
  document.addEventListener('submit', e => {
    const f = e.target.closest('[data-qvform]'); if (!f) return;
    e.preventDefault();
    closeModal($('#qvModal'));
    addItem(f.dataset.qvform, { grade: f.grade.value, qty: f.qty.value, unit: 'MT' });
  });

  /* ---------------------------------------------------------
     Global click delegation
  --------------------------------------------------------- */
  document.addEventListener('click', e => {
    const t = e.target;
    const add = t.closest('[data-add]'); if (add) { e.preventDefault(); addItem(add.dataset.add); return; }
    const qv = t.closest('[data-qv]'); if (qv && qv.dataset.qv) { quickView(qv.dataset.qv); return; }
    if (t.closest('[data-open-cart]')) { e.preventDefault(); const m = $('.modal:not([hidden])'); if (m) closeModal(m); openCart(); return; }
    if (t.closest('[data-close-cart]')) { closeCart(); return; }
    const op = t.closest('[data-open]');
    if (op) { e.preventDefault(); const m = t.closest('.modal'); if (m) m.hidden = true; openModal(op.dataset.open); return; }
    const cl = t.closest('[data-close]');
    if (cl) { const m = t.closest('.modal'); if (m) closeModal(m); return; }
    if (t.classList.contains('modal')) closeModal(t);
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const m = $('.modal:not([hidden])');
    if (m) closeModal(m); else closeCart();
    closeMega();
  });

  /* ---------------------------------------------------------
     Header, mega menu, mobile nav, sticky bars
  --------------------------------------------------------- */
  const header = $('.header'), megaLi = $('.has-mega'), megaBtn = $('.nav__btn');
  function closeMega() { megaLi.classList.remove('is-open'); megaBtn.setAttribute('aria-expanded', 'false'); }
  megaBtn.addEventListener('click', () => { const o = !megaLi.classList.contains('is-open'); megaLi.classList.toggle('is-open', o); megaBtn.setAttribute('aria-expanded', String(o)); });
  document.addEventListener('click', e => { if (!e.target.closest('.has-mega')) closeMega(); });
  const burger = $('.burger'), mobnav = $('#mobnav');
  burger.addEventListener('click', () => { const o = !mobnav.classList.contains('is-open'); mobnav.classList.toggle('is-open', o); burger.setAttribute('aria-expanded', String(o)); });
  $$('#mobnav a').forEach(a => a.addEventListener('click', () => { mobnav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); }));

  const mbar = $('.mbar'), hero = $('.hero');
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 10);
    mbar.classList.toggle('is-on', y > hero.offsetHeight * .6);
  };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------------------------------------------------------
     Forms
  --------------------------------------------------------- */
  const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  function validate(scope) {
    let first = null;
    $$('input[required],select[required],textarea[required]', scope).forEach(inp => {
      const bad = !inp.value.trim() || (inp.type === 'email' && !emailOk(inp.value.trim()));
      const f = inp.closest('.field'); if (f) f.classList.toggle('is-err', bad);
      inp.setAttribute('aria-invalid', String(bad));
      if (bad && !first) first = inp;
    });
    if (first) first.focus();
    return !first;
  }
  document.addEventListener('input', e => { const f = e.target.closest('.field.is-err'); if (f) { f.classList.remove('is-err'); e.target.removeAttribute('aria-invalid'); } });

  // Quick quote (2-step)
  const qq = $('#quickQuote');
  const qqStep = n => {
    $$('.qq__pane', qq).forEach(p => p.classList.toggle('is-active', p.dataset.pane === String(n)));
    $('[data-qq-step]', qq).textContent = n; $('.qq__bar i', qq).style.width = n === 1 ? '50%' : '100%';
  };
  $('[data-qq-next]', qq).addEventListener('click', () => { qqStep(2); setTimeout(() => qq.qname.focus(), 60); });
  $('[data-qq-back]', qq).addEventListener('click', () => qqStep(1));
  qq.addEventListener('submit', e => {
    e.preventDefault();
    if (!validate($('[data-pane="2"]', qq))) return;
    $$('.qq__pane', qq).forEach(p => p.classList.remove('is-active'));
    $('.qq__head', qq).hidden = true; $('.qq__bar', qq).hidden = true;
    const d = $('.qq__done', qq); d.hidden = false; $('[data-ref]', d).textContent = ref();
  });

  // Main RFQ
  const rfq = $('#rfqForm');
  rfq.addEventListener('submit', e => {
    e.preventDefault();
    if (!validate(rfq)) return;
    const done = $('.rfq__done', rfq); $('[data-ref]', done).textContent = ref(); done.hidden = false;
    cart = []; save(); render();
  });
  $$('[data-ind]').forEach(a => a.addEventListener('click', () => {
    rfq.msg.value = `Industry: ${a.dataset.ind}\n`; rfq.cat.value = '';
  }));

  // File drops
  function showFiles(lbl, files) {
    if (!files || !files.length) return;
    lbl.classList.add('has-file');
    $('.drop__t b', lbl).textContent = files.length === 1 ? files[0].name : `${files.length} files attached`;
    $('.drop__t small', lbl).textContent = 'Ready to send';
  }
  $$('.drop').forEach(lbl => {
    const inp = $('input', lbl);
    ['dragenter', 'dragover'].forEach(ev => lbl.addEventListener(ev, e => { e.preventDefault(); lbl.classList.add('is-over'); }));
    ['dragleave', 'drop'].forEach(ev => lbl.addEventListener(ev, () => lbl.classList.remove('is-over')));
    lbl.addEventListener('drop', e => { e.preventDefault(); if (e.dataTransfer.files.length) { try { inp.files = e.dataTransfer.files; } catch (_) {} inp.dispatchEvent(new Event('change')); } });
    inp.addEventListener('change', () => {
      showFiles(lbl, inp.files);
      if (lbl.id === 'boqDrop' && inp.files.length) {
        const target = $('.rfq__form input[type=file]');
        try { target.files = inp.files; } catch (_) {}
        showFiles(target.closest('.drop'), inp.files);
        rfq.cat.value = 'Multiple / full BOQ';
        toast('📎', 'BOQ attached', 'Add your details below to send it');
        setTimeout(() => { $('#rfq').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); setTimeout(() => rfq.name.focus({ preventScroll: true }), 700); }, 400);
      }
    });
  });

  // Catalogue
  $('.catform').addEventListener('submit', e => {
    e.preventDefault(); const f = e.target;
    if (!validate(f)) return;
    $('[data-cat-msg]', f).textContent = '✓ Sent. Check your inbox in a minute (demo: no email is actually sent).';
    f.querySelector('button[type=submit]').disabled = true;
  });
  // Newsletter
  $('#newsForm').addEventListener('submit', e => {
    e.preventDefault(); const i = $('#newsEmail');
    if (!emailOk(i.value.trim())) { i.focus(); toast('!', 'Check your email', 'Please enter a valid work email'); return; }
    i.value = ''; toast('✓', 'Subscribed', 'Weekly steel price update, every Monday');
  });

  /* ---------------------------------------------------------
     Weight calculator
  --------------------------------------------------------- */
  const calc = $('#calc');
  let lastMT = 0;
  function calcRun() {
    const shape = calc.shape.value;
    $$('.calc__fields .field[data-for]', calc).forEach(f => f.classList.toggle('is-off', !f.dataset.for.split(' ').includes(shape)));
    const v = n => Math.max(0, parseFloat(calc[n].value) || 0);
    const rho = parseFloat(calc.mat.value);
    let a = 0; // mm²
    if (shape === 'bar') a = Math.PI * v('d') ** 2 / 4;
    if (shape === 'plate') a = v('t') * v('w');
    if (shape === 'pipe') { const id = Math.max(0, v('od') - 2 * v('wt')); a = Math.PI / 4 * (v('od') ** 2 - id ** 2); }
    if (shape === 'shs') { const i = Math.max(0, v('side') - 2 * v('wt')); a = v('side') ** 2 - i ** 2; }
    const kgm = a * 1e-6 * rho, kg = kgm * v('len') * v('pcs'), mt = kg / 1000;
    lastMT = mt;
    const fmt = (n, d) => n.toLocaleString('en-US', { maximumFractionDigits: d, minimumFractionDigits: d });
    $('[data-out="kgm"]', calc).textContent = fmt(kgm, 2);
    $('[data-out="kg"]', calc).textContent = fmt(kg, 0);
    $('[data-out="mt"]', calc).textContent = fmt(mt, 2);
  }
  calc.addEventListener('input', calcRun); calc.addEventListener('change', calcRun); calcRun();
  $('[data-calc-add]').addEventListener('click', () => {
    const shape = calc.shape.value, ss = calc.mat.value === '7930';
    const id = ss ? 'stainless' : { bar: 'tmt', plate: 'plates', pipe: 'pipes', shs: 'hollow' }[shape];
    addItem(id, { qty: lastMT ? lastMT.toFixed(2) : '', unit: 'MT' });
  });

  /* ---------------------------------------------------------
     Toasts: confirmations + recent-activity social proof
  --------------------------------------------------------- */
  const toastEl = $('.toast'); let toastT;
  function toast(ic, title, sub) {
    toastEl.innerHTML = `<span class="toast__ic">${esc(ic)}</span><div><b>${esc(title)}</b><small>${esc(sub)}</small></div>`;
    toastEl.classList.add('is-on'); clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('is-on'), 5200);
  }
  const activity = [
    ['EPC contractor, Dubai', 'requested a quote for API 5L X52 pipe', '6 min ago'],
    ['Fabricator, Houston', 'added 40 MT of S355 plate to a quote', '14 min ago'],
    ['Developer, Nairobi', 'downloaded the product catalogue', '22 min ago'],
    ['Solar EPC, Riyadh', 'requested galvanised SHS for 12 MW', '31 min ago']
  ];
  let ai = 0;
  function proofTick() {
    if (drawer.classList.contains('is-open') || $('.modal:not([hidden])') || document.hidden || ai >= activity.length) return;
    const [who, what, when] = activity[ai++];
    toast('SK', who, `${what} · ${when}`);
  }
  setTimeout(() => { proofTick(); setInterval(proofTick, 30000); }, 14000);

  /* ---------------------------------------------------------
     Exit intent (desktop, once per session)
  --------------------------------------------------------- */
  const t0 = Date.now();
  document.addEventListener('mouseout', e => {
    if (e.relatedTarget || e.clientY > 0 || Date.now() - t0 < 8000) return;
    if (drawer.classList.contains('is-open') || $('.modal:not([hidden])') || document.body.classList.contains('notes-on')) return;
    try { if (sessionStorage.getItem('sk-exit')) return; sessionStorage.setItem('sk-exit', '1'); } catch (_) {}
    if (!$('.rfq__done').hidden) return;
    openModal('exitModal');
  });

  /* ---------------------------------------------------------
     CRO notes (presentation mode)
  --------------------------------------------------------- */
  const NOTES = {
    1: ['Utility bar: the promise', 'The two things B2B buyers worry about most (speed of quote, proof of quality) answered before they scroll, with a click-to-call number visible on every page.'],
    2: ['Hero: outcome, not adjectives', 'The headline sells the outcome buyers pay for: right spec, on time. Two CTAs serve both visitor types: ready to buy (quote) and still researching (products). Proof numbers sit under the CTAs to back up the claim.'],
    3: ['Quick quote above the fold', 'A 2-step form starts with easy clicks (product, quantity) and asks for contact details last. Multi-step forms usually convert better than one long form because people finish what they start.'],
    4: ['Trust strip: social proof early', 'Client logos and hard numbers (tonnage, on-time %, rating) reduce the "can this supplier handle my order?" doubt straight after the hero.'],
    5: ['Products + quote list', 'Buyers can add several products and send one enquiry, like a shopping cart for B2B. Every card shows sizes and grades, so engineers qualify themselves before they ask.'],
    6: ['Why us, framed as problems', 'Each point names a real pain (wrong spec, late delivery, price changes, too many suppliers) and how it is solved. Problem-led copy persuades better than generic "quality / service" claims.'],
    7: ['Weight calculator: a lead magnet', 'A free tool estimators use daily. It brings repeat visits and search traffic, and turns a tonnage result into a quote-list item in one click.'],
    8: ['Industries: self-selection', 'Visitors find "people like me" fast. Each card links to the quote form with the industry pre-filled, so the enquiry arrives with context.'],
    9: ['BOQ upload: lowest-effort path', 'Many buyers already have a BOQ. Letting them drop the file in is the easiest possible conversion, and it attaches itself to the quote form.'],
    10: ['Process: removes uncertainty', 'Showing exactly what happens after they click (and how long each step takes) lowers the risk of making contact.'],
    11: ['Processing services: order value', 'Cutting, bending and galvanising raise the value of each order and make you harder to swap for a cheaper trader. Each one can be added to the quote list.'],
    12: ['Proof: case study + reviews', 'One detailed case study with numbers beats ten vague testimonials. Placed after the offer, right when the visitor is weighing a decision.'],
    13: ['Quality + gated catalogue', 'Certifications answer compliance questions; the catalogue PDF captures emails from visitors who are not ready to request a quote yet.'],
    14: ['FAQ: objection handling', 'MOQ, lead time, certificates, payment terms and export are the top questions that stop a buyer. Answering them here removes the last friction before the form.'],
    15: ['Final RFQ: the close', 'A full quote form with promises, three contact options and a named sales engineer. Products in the quote list attach automatically.'],
    16: ['Mobile action bar', 'On phones the Call / WhatsApp / Quote list / Get quote bar stays within thumb reach after the hero.']
  };
  $$('[data-note]').forEach(el => {
    const n = el.dataset.note, d = NOTES[n]; if (!d) return;
    const pin = document.createElement('div');
    pin.className = 'note-pin'; pin.setAttribute('aria-hidden', 'true');
    pin.innerHTML = `<b><span>${n}</span>${esc(d[0])}</b><p>${esc(d[1])}</p>`;
    el.prepend(pin);
  });
  const nt = $('.notes-toggle');
  const setNotes = on => { document.body.classList.toggle('notes-on', on); nt.setAttribute('aria-pressed', String(on)); };
  nt.addEventListener('click', () => setNotes(!document.body.classList.contains('notes-on')));
  if (/[?&]notes=1/.test(location.search)) setNotes(true);

  /* ---------------------------------------------------------
     Hero sparks (canvas)
  --------------------------------------------------------- */
  const cv = $('.hero__sparks');
  if (cv && !reduce) {
    const ctx = cv.getContext('2d'); let W, H, dpr, sparks = [], vis = true;
    const size = () => { dpr = Math.min(2, window.devicePixelRatio || 1); W = cv.offsetWidth; H = cv.offsetHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); window.addEventListener('resize', size);
    new IntersectionObserver(es => { vis = es[0].isIntersecting; }).observe(cv);
    const spawn = () => ({ x: W * (.55 + Math.random() * .45), y: H + 10, vx: (Math.random() - .6) * 1.2, vy: -(1.2 + Math.random() * 2.6), life: 0, max: 140 + Math.random() * 160, r: .6 + Math.random() * 1.8 });
    (function loop() {
      requestAnimationFrame(loop); if (!vis) return;
      ctx.clearRect(0, 0, W, H);
      if (sparks.length < (W < 700 ? 35 : 80)) sparks.push(spawn());
      ctx.globalCompositeOperation = 'lighter';
      sparks = sparks.filter(s => {
        s.life++; s.x += s.vx + Math.sin(s.life / 18) * .3; s.y += s.vy; s.vy *= .996;
        const a = Math.max(0, 1 - s.life / s.max);
        const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 4);
        g.addColorStop(0, `rgba(255,214,150,${a})`); g.addColorStop(.4, `rgba(255,110,40,${a * .6})`); g.addColorStop(1, 'rgba(255,91,31,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(s.x, s.y, s.r * 4, 0, 7); ctx.fill();
        return a > 0 && s.y > -20;
      });
      ctx.globalCompositeOperation = 'source-over';
    })();
  }

  /* ---------------------------------------------------------
     Counters
  --------------------------------------------------------- */
  const counters = $$('[data-count]');
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; io.unobserve(en.target);
    const el = en.target, end = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0);
    if (reduce) return;
    const t1 = performance.now(), dur = 1600;
    (function step(now) {
      const p = Math.min(1, (now - t1) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = (end * e).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
      if (p < 1) requestAnimationFrame(step);
    })(t1);
  }), { threshold: .4 });
  counters.forEach(c => io.observe(c));

  /* ---------------------------------------------------------
     Process line position
  --------------------------------------------------------- */
  const line = $('.steps__line'), steps = $('.steps');
  function placeLine() {
    const ns = $$('.steps__n'); if (!ns.length) return;
    const wr = line.parentElement.getBoundingClientRect(), a = ns[0].getBoundingClientRect(), b = ns[ns.length - 1].getBoundingClientRect();
    line.style.left = (a.left - wr.left + a.width / 2) + 'px';
    line.style.right = 'auto';
    line.style.width = (b.left - a.left) + 'px';
    line.style.top = (a.top - wr.top + a.height / 2 - 1) + 'px';
  }
  placeLine(); window.addEventListener('resize', placeLine); window.addEventListener('load', placeLine);

  render();

  /* ---------------------------------------------------------
     GSAP motion (progressive enhancement)
  --------------------------------------------------------- */
  function motion() {
    if (!window.gsap || reduce) { $$('.steps li').forEach(l => l.classList.add('is-on')); return; }
    gsap.registerPlugin(ScrollTrigger);
    // split hero headline into words
    const h = $('[data-split]');
    const wrapWords = node => {
      Array.from(node.childNodes).forEach(c => {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(w => {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(' ')); return; }
            const o = document.createElement('span'); o.className = 'w'; const i = document.createElement('span'); i.textContent = w; o.appendChild(i); frag.appendChild(o);
          });
          c.replaceWith(frag);
        } else if (c.nodeType === 1) wrapWords(c);
      });
    };
    wrapWords(h);
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hero .eyebrow', { y: 16, opacity: 0, duration: .6 })
      .from('.hero__title .w>span', { yPercent: 110, duration: .9, stagger: .05 }, '-=.3')
      .from('.hero__sub, .hero__ctas, .hero__proof', { y: 22, opacity: 0, duration: .7, stagger: .1 }, '-=.5')
      .from('.qq', { x: 40, opacity: 0, duration: .9 }, '-=.9');
    gsap.fromTo('.hero__bg img', { scale: 1.18 }, { scale: 1.08, duration: 2.4, ease: 'power2.out' });
    gsap.to('.hero__bg img', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    const sel = '.sec-head, .pcard, .wcard, .ind__card, .steps li, .quotes figure, .case, .badge, .acc details, .calc__box, .calc__copy, .services__img, .svc li, .kpis li, .catalog, .boq__in, .rfq__form, .rfq__side, .products__foot';
    $$(sel).forEach(el => el.setAttribute('data-reveal', ''));
    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 88%', once: true,
      onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: .8, stagger: .08, ease: 'power3.out', overwrite: true })
    });
    gsap.to('.services__img img', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.services', scrub: true } });

    const lis = $$('.steps li');
    ScrollTrigger.create({
      trigger: '.steps', start: 'top 75%', end: 'bottom 45%', scrub: .4,
      onUpdate: s => {
        $('.steps__line i').style.width = (s.progress * 100) + '%';
        lis.forEach((l, i) => l.classList.toggle('is-on', s.progress >= i / (lis.length - 1) - .02));
      }
    });
    window.addEventListener('load', () => ScrollTrigger.refresh());
  }
  motion();
})();
