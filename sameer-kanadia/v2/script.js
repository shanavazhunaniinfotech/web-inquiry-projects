/* SK Steel · Design B "Blueprint Studio" */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasG = !!(window.gsap && window.ScrollTrigger);
  if (!hasG) root.classList.add('no-gsap');
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ref = () => 'SK-' + String(new Date().getFullYear()).slice(2) + '-' + Math.floor(10000 + Math.random() * 89999);
  const fmt = (n, d) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

  /* ---------- SVG illustrations ---------- */
  function extrude(pts, d, hole) {
    let area = 0;
    for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; area += a[0] * b[1] - b[0] * a[1]; }
    const cw = area > 0, dl = Math.hypot(d[0], d[1]), faces = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length], ex = b[0] - a[0], ey = b[1] - a[1];
      const n = cw ? [-ey, ex] : [ey, -ex];
      if (n[0] * d[0] + n[1] * d[1] <= 0) continue;
      const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      faces.push({ depth: (mid[0] * d[0] + mid[1] * d[1]) / dl, horiz: Math.abs(ey) < Math.abs(ex), q: [a, b, [b[0] + d[0], b[1] + d[1]], [a[0] + d[0], a[1] + d[1]]] });
    }
    faces.sort((x, y) => x.depth - y.depth);
    const P = q => q.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
    let s = faces.map(f => `<polygon points="${P(f.q)}" fill="${f.horiz ? '#ccd2da' : '#7f8996'}" stroke="#5c6571" stroke-width=".6" stroke-linejoin="round"/>`).join('');
    if (hole) s += `<path d="M${hole.map(p => p.join(',')).join('L')}Z" fill="url(#gDark)"/>`;
    s += `<path d="M${pts.map(p => p.join(',')).join('L')}Z${hole ? 'M' + hole.map(p => p.join(',')).join('L') + 'Z' : ''}" fill="url(#gSteel)" fill-rule="evenodd" stroke="#5c6571" stroke-width=".8" stroke-linejoin="round"/>`;
    return s;
  }
  const SVG = {
    rebar() { let s = '<g transform="rotate(-16 100 75)">'; [44, 62, 80, 98].forEach((y, k) => { const x0 = 18 + k * 6, w = 164 - k * 6; s += `<rect x="${x0}" y="${y}" width="${w}" height="12" rx="6" fill="url(#gSteel)" stroke="#5c6571" stroke-width=".7"/>`; for (let x = x0 + 6; x < x0 + w - 6; x += 7) s += `<path d="M${x},${y + 1}l4,10" stroke="#717b88" stroke-width="1.2" opacity=".8"/>`; }); return s + '</g>'; },
    ibeam() { return extrude([[40, 40], [100, 40], [100, 52], [75, 52], [75, 118], [100, 118], [100, 130], [40, 130], [40, 118], [65, 118], [65, 52], [40, 52]], [70, -25]); },
    angle() { return extrude([[38, 34], [52, 34], [52, 112], [104, 112], [104, 126], [38, 126]], [68, -24]) + `<g transform="translate(96 0)">${extrude([[18, 58], [62, 58], [62, 68], [28, 68], [28, 112], [62, 112], [62, 122], [18, 122]], [22, -8])}</g>`; },
    plate() { let s = ''; [0, -14, -28, -42].forEach((dy, i) => { const y = 108 + dy, h = i === 3 ? 4 : 9; s += `<polygon points="20,${y} 120,${y} 182,${y - 34} 82,${y - 34}" fill="${i === 3 ? 'url(#gSteelH)' : '#ccd2da'}" stroke="#5c6571" stroke-width=".7"/><polygon points="20,${y} 120,${y} 120,${y + h} 20,${y + h}" fill="url(#gSteel)" stroke="#5c6571" stroke-width=".7"/><polygon points="120,${y} 182,${y - 34} 182,${y - 34 + h} 120,${y + h}" fill="#7f8996" stroke="#5c6571" stroke-width=".7"/>`; }); return s; },
    coil() { let s = `<ellipse cx="112" cy="76" rx="44" ry="56" fill="#7f8996"/><rect x="70" y="20" width="42" height="112" fill="#7f8996"/><ellipse cx="70" cy="76" rx="44" ry="56" fill="url(#gSteelH)" stroke="#5c6571" stroke-width=".8"/>`; for (let r = 50; r > 18; r -= 5) s += `<ellipse cx="70" cy="76" rx="${r * .79}" ry="${r}" fill="none" stroke="#717b88" stroke-width=".7" opacity=".7"/>`; return s + `<ellipse cx="70" cy="76" rx="13" ry="17" fill="url(#gDark)"/>`; },
    pipes() { let s = ''; [[70, 92], [110, 92], [150, 92], [90, 58], [130, 58], [110, 24]].forEach(([x, y]) => { s += `<path d="M${x},${y - 19} l22,-10 v38 l-22,10z" fill="#7f8996"/><circle cx="${x}" cy="${y}" r="20" fill="url(#gSteel)" stroke="#5c6571" stroke-width=".8"/><circle cx="${x}" cy="${y}" r="14" fill="url(#gDark)"/>`; }); return `<g transform="translate(-10 18)">${s}</g>`; },
    shs() { let s = ''; [[40, 50], [92, 50], [66, 16]].forEach(([x, y]) => { s += `<g transform="translate(${x - 40} ${y - 20})">${extrude([[40, 40], [86, 40], [86, 86], [40, 86]], [30, -11], [[48, 48], [78, 48], [78, 78], [48, 78]])}</g>`; }); return s; },
    ss() { let s = `<polygon points="18,104 120,104 184,60 82,60" fill="url(#gSteelH)" stroke="#5c6571" stroke-width=".7"/><polygon points="18,104 120,104 120,110 18,110" fill="url(#gSteel)"/><polygon points="120,104 184,60 184,66 120,110" fill="#7f8996"/>`; for (let i = 0; i < 14; i++) s += `<path d="M${26 + i * 7},104 L${90 + i * 7},60" stroke="#fff" stroke-opacity=".35" stroke-width=".6"/>`; return s + `<g transform="rotate(-34 100 60)"><rect x="40" y="40" width="120" height="22" rx="2" fill="url(#gSteel)" stroke="#5c6571" stroke-width=".7"/><ellipse cx="160" cy="51" rx="5" ry="11" fill="url(#gDark)" stroke="#5c6571"/></g>`; },
    wire() { let s = ''; for (let i = 0; i < 9; i++) s += `<ellipse cx="${70 + i * 7}" cy="75" rx="18" ry="44" fill="none" stroke="url(#gSteelH)" stroke-width="4"/>`; return s; },
    coupler() { let s = `<rect x="30" y="64" width="50" height="16" rx="8" fill="url(#gSteel)" stroke="#5c6571"/><rect x="120" y="64" width="50" height="16" rx="8" fill="url(#gSteel)" stroke="#5c6571"/><rect x="72" y="52" width="56" height="40" rx="5" fill="url(#gSteel)" stroke="#5c6571"/>`; for (let x = 78; x < 126; x += 6) s += `<path d="M${x},54v36" stroke="#717b88"/>`; return s; },
    baseplate() { let s = extrude([[40, 92], [140, 92], [140, 104], [40, 104]], [30, -30]); [[58, 86], [124, 86], [82, 68], [148, 68]].forEach(([x, y]) => { s += `<rect x="${x - 4}" y="${y - 40}" width="8" height="42" fill="url(#gSteelH)" stroke="#5c6571" stroke-width=".6"/>`; }); return s; },
    flange() { let s = `<ellipse cx="112" cy="75" rx="40" ry="52" fill="#7f8996"/><rect x="92" y="23" width="20" height="104" fill="#7f8996"/><ellipse cx="92" cy="75" rx="40" ry="52" fill="url(#gSteelH)" stroke="#5c6571"/><ellipse cx="92" cy="75" rx="18" ry="24" fill="url(#gDark)"/>`; for (let a = 0; a < 8; a++) { const t = a * Math.PI / 4; s += `<ellipse cx="${92 + Math.cos(t) * 29}" cy="${75 + Math.sin(t) * 38}" rx="4" ry="5" fill="#3a414c"/>`; } return s; },
    bolt() { let s = `<polygon points="60,40 92,40 104,60 92,80 60,80 48,60" fill="url(#gSteel)" stroke="#5c6571"/><rect x="104" y="50" width="70" height="20" fill="url(#gSteelH)" stroke="#5c6571"/>`; for (let x = 112; x < 174; x += 5) s += `<path d="M${x},50l3,20" stroke="#717b88"/>`; return s; },
    saw() { let s = `<circle cx="100" cy="75" r="50" fill="url(#gSteelH)" stroke="#5c6571"/>`; for (let a = 0; a < 24; a++) { const t = a * Math.PI / 12; s += `<path d="M${100 + Math.cos(t) * 50},${75 + Math.sin(t) * 50} L${100 + Math.cos(t + .14) * 58},${75 + Math.sin(t + .14) * 58} L${100 + Math.cos(t + .26) * 50},${75 + Math.sin(t + .26) * 50}Z" fill="#9aa4b1" stroke="#5c6571" stroke-width=".5"/>`; } return s + `<circle cx="100" cy="75" r="12" fill="url(#gDark)"/>`; },
    bend() { return `<path d="M30,120 H90 Q120,120 120,90 V30" fill="none" stroke="url(#gSteelH)" stroke-width="14" stroke-linecap="round"/><path d="M140,100 A40,40 0 0 0 100,60" fill="none" stroke="#2f54ff" stroke-width="1.6" stroke-dasharray="4 3"/>`; },
    galv() { let s = extrude([[40, 70], [140, 70], [140, 90], [40, 90]], [30, -22]); for (let i = 0; i < 18; i++) s += `<circle cx="${45 + (i * 37) % 110}" cy="${74 + (i * 13) % 14}" r="1.6" fill="#fff" opacity=".7"/>`; return s; },
    drill() { return extrude([[30, 90], [150, 90], [150, 104], [30, 104]], [26, -22]) + `<rect x="94" y="18" width="12" height="56" fill="url(#gSteelH)" stroke="#5c6571"/><path d="M94,74 L100,86 L106,74Z" fill="#9aa4b1" stroke="#5c6571"/>`; }
  };
  const svg = k => `<svg viewBox="0 0 200 150" aria-hidden="true">${(SVG[k] || SVG.plate)()}</svg>`;

  /* ---------- data ---------- */
  const P = {
    tmt: { name: 'TMT Rebar', cat: 'long', tag: 'Best seller', grades: ['Fe 500D', 'Fe 550D', 'B500B', 'ASTM A615 Gr 60'], sizes: '8–40 mm · 12 m', std: 'IS 1786 · BS 4449 · ASTM A615', unit: 'MT', svg: 'rebar', desc: 'High-strength thermo-mechanically treated bars with excellent ductility and bond. Straight, coiled, or cut and bent to your BBS.', ups: ['binding', 'couplers', 'bending', 'beams'] },
    beams: { name: 'Structural Beams', cat: 'long', tag: 'Ready stock', grades: ['IS 2062 E250', 'IS 2062 E350', 'ASTM A992', 'S355JR'], sizes: 'I / H / UB / UC · 100–900 mm', std: 'IS 808 · ASTM A6 · EN 10365', unit: 'MT', svg: 'ibeam', desc: 'Hot-rolled I-beams, H-beams and universal sections for frames, bridges and industrial sheds.', ups: ['baseplates', 'fasteners', 'cutting', 'galv'] },
    channels: { name: 'Channels & Angles', cat: 'long', tag: '', grades: ['IS 2062 E250', 'ASTM A36', 'S275JR'], sizes: '25×25 – 200×200 mm', std: 'IS 808 · ASTM A6 · EN 10056', unit: 'MT', svg: 'angle', desc: 'Equal and unequal angles, parallel and taper flange channels for bracing, purlins and fabrication.', ups: ['fasteners', 'galv', 'cutting', 'beams'] },
    plates: { name: 'HR Plates & Sheets', cat: 'flat', tag: 'Cut to size', grades: ['S355J2+N', 'ASTM A36', 'A516 Gr 70', 'IS 2062 E350'], sizes: '1.6–150 mm · ≤3,000 mm wide', std: 'EN 10025 · ASTM A6 · IS 2062', unit: 'MT', svg: 'plate', desc: 'Structural, pressure-vessel and shipbuilding plate, cut to size or profile-cut to your drawing.', ups: ['cutting', 'drilling', 'baseplates', 'coils'] },
    coils: { name: 'HR / CR / GI Coils', cat: 'flat', tag: '', grades: ['SAE 1008', 'DC01', 'DX51D Z120', 'DX51D Z275'], sizes: '0.3–25 mm · 900–2,000 mm', std: 'EN 10130 · EN 10346 · ASTM A653', unit: 'MT', svg: 'coil', desc: 'Hot-rolled, cold-rolled and galvanised coils, also slit or cut-to-length.', ups: ['cutting', 'plates', 'stainless'] },
    pipes: { name: 'MS & Seamless Pipes', cat: 'pipe', tag: 'Best seller', grades: ['API 5L X42–X70', 'ASTM A106 Gr B', 'ASTM A53', 'IS 1239'], sizes: '½″–48″ NB · SCH 10–XXS', std: 'API 5L · ASTM A106 · ASME B36.10', unit: 'MT', svg: 'pipes', desc: 'ERW, LSAW and seamless pipe for oil & gas, water, structural and process lines with full traceability.', ups: ['flanges', 'galv', 'cutting', 'hollow'] },
    hollow: { name: 'Hollow Sections', cat: 'pipe', tag: '', grades: ['IS 4923 YSt 310', 'EN 10219 S355J2H', 'ASTM A500 Gr B'], sizes: 'SHS / RHS · 20–400 mm', std: 'EN 10219 · ASTM A500 · IS 4923', unit: 'MT', svg: 'shs', desc: 'Square and rectangular hollow sections for columns, trusses, canopies and solar structures.', ups: ['baseplates', 'galv', 'cutting', 'fasteners'] },
    stainless: { name: 'Stainless Steel', cat: 'ss', tag: 'Premium', grades: ['304 / 304L', '316 / 316L', '202', '430'], sizes: '0.4–50 mm · 2B, BA, No.4', std: 'ASTM A240 · A312 · EN 10088', unit: 'MT', svg: 'ss', desc: 'Sheet, coil, plate and pipe for food, pharma, chemical and architectural work.', ups: ['flanges', 'cutting', 'fasteners'] },
    binding: { name: 'Binding Wire', acc: true, short: 'GI / black · 18–22 SWG', unit: 'MT', svg: 'wire', why: 'Needed for every rebar job' },
    couplers: { name: 'Rebar Couplers', acc: true, short: 'Mechanical splices 12–40 mm', unit: 'Pieces', svg: 'coupler', why: 'Cuts lap-length steel' },
    baseplates: { name: 'Base Plates & Anchors', acc: true, short: 'Cut & drilled to drawing', unit: 'Pieces', svg: 'baseplate', why: 'Ships with your columns' },
    flanges: { name: 'Flanges & Fittings', acc: true, short: 'ASME B16.5 / B16.9', unit: 'Pieces', svg: 'flange', why: 'Completes the pipe line' },
    fasteners: { name: 'HSFG Structural Bolts', acc: true, short: 'Gr 8.8 / 10.9, galvanised', unit: 'Pieces', svg: 'bolt', why: 'Matched to your sections' },
    cutting: { name: 'Cut-to-length & Profiling', acc: true, service: true, short: 'Saw, plasma, laser · ±1 mm', svg: 'saw', why: 'Saves days of fabrication' },
    bending: { name: 'Rebar Cutting & Bending', acc: true, service: true, short: 'Straight to your BBS', svg: 'bend', why: 'Zero site scrap' },
    galv: { name: 'Hot-dip Galvanising', acc: true, service: true, short: 'ISO 1461 + certificate', svg: 'galv', why: '25+ years corrosion life' },
    drilling: { name: 'Drill, Blast & Prime', acc: true, service: true, short: 'SA 2.5 + shop primer', svg: 'drill', why: 'Ready to paint on site' }
  };
  const MAIN = Object.keys(P).filter(k => !P[k].acc);
  let cart = store.get('sk-q2b', []).filter(i => P[i.id]);

  /* ---------- Lenis ---------- */
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ lerp: .1, smoothWheel: true });
    if (hasG) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  }
  const scrollToEl = (el, off = -90) => { if (!el) return; lenis ? lenis.scrollTo(el, { offset: off, duration: 1.3 }) : el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    if (a.classList.contains('panel') && !a.classList.contains('is-on')) return;
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const t = document.querySelector(id); if (!t) return;
    e.preventDefault(); closeSheet(); scrollToEl(t, id === '#top' ? 0 : -90);
  });

  /* ---------- nav ---------- */
  const nav = $('.nav'), menu = $('.menu'), sheet = $('#sheet'), mbar = $('.mbar');
  function closeSheet() { sheet.classList.remove('is-open'); menu.setAttribute('aria-expanded', 'false'); }
  menu.addEventListener('click', () => { const o = !sheet.classList.contains('is-open'); sheet.classList.toggle('is-open', o); menu.setAttribute('aria-expanded', String(o)); });
  let lastY = 0;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (y > 500 && y > lastY + 3 && !sheet.classList.contains('is-open')) nav.classList.add('is-hidden');
    if (y < lastY - 3 || y < 200) nav.classList.remove('is-hidden');
    mbar.classList.toggle('is-on', y > innerHeight * .8);
    lastY = y;
  }, { passive: true });

  /* ---------- hero rotating word ---------- */
  const rot = $('[data-rot]'), words = ['TMT rebar', 'I-beams', 'API 5L pipe', 'S355 plate', 'hollow sections', 'stainless 316'];
  let wi = 0;
  setInterval(() => { if (reduce) return; rot.classList.add('out'); setTimeout(() => { wi = (wi + 1) % words.length; rot.textContent = words[wi]; rot.classList.remove('out'); }, 300); }, 2400);

  /* ---------- studio ---------- */
  const tabs = $('#stTabs'), qsel = $('[data-qprod]');
  tabs.innerHTML = MAIN.map((k, i) => `<button type="button" role="tab" aria-selected="${!i}" data-st="${i}">${esc(P[k].name)}</button>`).join('');
  qsel.innerHTML = MAIN.map(k => `<option value="${k}">${esc(P[k].name)}</option>`).join('') + '<option value="boq">Full BOQ / multiple</option>';
  let stI = -1, stAuto = true, stT0 = performance.now();
  const STD = 5200, fbx = $('.studio__fallback');
  function setStudio(i, user) {
    i = (i + MAIN.length) % MAIN.length;
    if (user) stAuto = false;
    stT0 = performance.now();
    if (i === stI) return; stI = i;
    const k = MAIN[i], p = P[k];
    $$('[data-st]', tabs).forEach((b, j) => b.setAttribute('aria-selected', String(j === i)));
    const tb = $$('[data-st]', tabs)[i]; if (tb && tabs.scrollWidth > tabs.clientWidth) tabs.scrollTo({ left: tb.offsetLeft - 20, behavior: 'smooth' });
    $('[data-st-n]').textContent = String(i + 1).padStart(2, '0');
    $('[data-st-name]').textContent = p.name;
    $$('.callout').forEach(c => c.classList.add('swap'));
    setTimeout(() => {
      $('[data-st-grade]').textContent = p.grades[0];
      $('[data-st-size]').textContent = p.sizes.split('·').pop().trim();
      $('[data-st-std]').textContent = p.std.split('·')[0].trim();
      $$('.callout').forEach(c => c.classList.remove('swap'));
    }, 250);
    $('[data-st-add]').dataset.add = k;
    if (qsel.value !== 'boq') qsel.value = k;
    fbx.innerHTML = svg(p.svg);
    window.SK2_ACTIVE = i;
    dispatchEvent(new CustomEvent('sk2:product', { detail: i }));
    syncAdded();
  }
  tabs.addEventListener('click', e => { const b = e.target.closest('[data-st]'); if (b) setStudio(+b.dataset.st, true); });
  $('[data-st-prev]').addEventListener('click', () => setStudio(stI - 1, true));
  $('[data-st-next]').addEventListener('click', () => setStudio(stI + 1, true));
  qsel.addEventListener('change', () => { const i = MAIN.indexOf(qsel.value); if (i > -1) setStudio(i, true); });
  $('.studio__stage').addEventListener('pointerdown', () => { stAuto = false; });
  const timerBar = $('.studio__timer i');
  (function tick(now) {
    requestAnimationFrame(tick);
    if (!stAuto || reduce) { timerBar.style.width = '0'; return; }
    const p = (now - stT0) / STD;
    timerBar.style.width = Math.min(100, p * 100) + '%';
    if (p >= 1) setStudio(stI + 1);
  })(performance.now());

  /* ---------- bento ---------- */
  const bento = $('#bento');
  const layout = { tmt: 'bx--big', beams: 'bx--wide' };
  bento.innerHTML = MAIN.map((k, i) => {
    const p = P[k], big = layout[k] === 'bx--big', wide = layout[k] === 'bx--wide';
    const head = `<div class="bx__top"><span class="bx__tag">${esc(p.tag || '')}</span><span class="bx__n">${String(i + 1).padStart(2, '0')}</span></div>`;
    const vis = `<button class="bx__v" type="button" data-qv="${k}" aria-label="Specifications for ${esc(p.name)}">${svg(p.svg)}</button>`;
    const body = `<div class="bx__row"><div><h3>${esc(p.name)}</h3>${big ? `<p class="bx__d">${esc(p.desc)}</p>` : ''}<p>${esc(p.sizes)}<br>${esc(p.grades.slice(0, big ? 4 : 2).join(' · '))}</p><button type="button" class="bx__specs" data-qv="${k}">Full specs</button></div><button class="bx__add" type="button" data-add="${k}" aria-label="Add ${esc(p.name)} to quote">+</button></div>`;
    if (wide) return `<article class="bx bx--wide" data-cat="${p.cat}"><div class="bx__col">${head}${body}</div>${vis}</article>`;
    return `<article class="bx ${big ? 'bx--big' : ''}" data-cat="${p.cat}">${head}${vis}${body}</article>`;
  }).join('');
  $$('.chips button').forEach(b => b.addEventListener('click', () => {
    const c = b.dataset.cat;
    $$('.chips button').forEach(x => x.setAttribute('aria-selected', String(x === b)));
    bento.classList.toggle('is-filtered', c !== 'all');
    $$('.bx').forEach(x => x.classList.toggle('is-hidden', c !== 'all' && x.dataset.cat !== c));
    if (hasG) ScrollTrigger.refresh();
  }));

  /* ---------- quote list ---------- */
  const drawer = $('#drawer'), scrim = $('[data-scrim]');
  let lastFocus = null;
  const GOAL = 3, save = () => store.set('sk-q2b', cart);
  function addItem(id, o = {}) {
    const p = P[id]; if (!p) return;
    const ex = cart.find(i => i.id === id);
    if (ex) Object.assign(ex, Object.fromEntries(Object.entries(o).filter(([, v]) => v !== '' && v != null)));
    else cart.push({ id, qty: o.qty || (p.service ? '' : 1), unit: o.unit || p.unit || 'MT', grade: o.grade || (p.grades ? p.grades[0] : '') });
    save(); render(); openCart();
    $$('[data-cart-count]').forEach(el => { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); });
  }
  function syncAdded() {
    $$('[data-add]').forEach(b => {
      const on = cart.some(i => i.id === b.dataset.add);
      b.classList.toggle('is-added', on);
      if (b.classList.contains('bx__add')) b.textContent = on ? '✓' : '+';
      if (b.matches('[data-st-add]')) $('span', b).textContent = on ? '✓ In quote list' : '+ Add to quote';
    });
  }
  function render() {
    const n = cart.length;
    $$('[data-cart-count]').forEach(el => el.textContent = n);
    $('[data-cart-sub]').textContent = n + (n === 1 ? ' product' : ' products');
    $('[data-lines]').innerHTML = cart.map(it => {
      const p = P[it.id];
      const qty = p.service ? '<span class="line__svc">Priced per line in your quote</span>' :
        `<span class="step"><button type="button" data-stp="-1" aria-label="Decrease">−</button><input type="number" min="0" step="any" inputmode="decimal" value="${esc(it.qty)}" data-f="qty" aria-label="Quantity"><button type="button" data-stp="1" aria-label="Increase">+</button></span><select data-f="unit" aria-label="Unit">${['MT', 'Pieces', 'Metres'].map(u => `<option${u === it.unit ? ' selected' : ''}>${u}</option>`).join('')}</select>`;
      const gr = p.grades ? `<select data-f="grade" aria-label="Grade">${p.grades.map(g => `<option${g === it.grade ? ' selected' : ''}>${esc(g)}</option>`).join('')}</select>` : '';
      return `<li class="line" data-id="${it.id}"><div class="line__v">${svg(p.svg)}</div><div><h4>${esc(p.name)}</h4><div class="line__c">${qty}${gr}</div></div><button class="line__rm" type="button" data-rm aria-label="Remove ${esc(p.name)}">×</button></li>`;
    }).join('');
    $('[data-empty]').hidden = n > 0;
    const want = [];
    cart.forEach(it => (P[it.id].ups || []).forEach(u => { if (!want.includes(u)) want.push(u); }));
    if (n && want.length < 2) ['tmt', 'beams', 'plates', 'pipes'].forEach(u => want.push(u));
    const ups = want.filter(u => !cart.some(i => i.id === u)).slice(0, 4);
    $('[data-ups]').hidden = !ups.length;
    $('[data-ups-row]').innerHTML = ups.map(u => { const p = P[u]; return `<li class="up"><div class="up__v">${svg(p.svg)}</div><div><em>${esc(p.why || 'Popular pairing')}</em><b>${esc(p.name)}</b><small>${esc(p.short || p.sizes)}</small></div><button type="button" data-add="${u}">+ Add</button></li>`; }).join('');
    const left = Math.max(0, GOAL - n), tiers = $('[data-progress]');
    tiers.classList.toggle('is-done', !left);
    $$('[data-tier]', tiers).forEach(t => t.classList.toggle('is-on', n >= +t.dataset.tier));
    $('[data-progress-msg]').textContent = left ? (n === 0 ? 'Add 3 products to unlock consolidated freight' : n === 1 ? 'Add 1 more for priority handling, 2 for freight savings' : 'Add 1 more product to unlock consolidated freight') : '✓ Freight saver unlocked: your list ships together';
    $('[data-progress-bar]').style.width = Math.min(100, Math.max(0, (n - 1) / (GOAL - 1)) * 100) + '%';
    $('[data-dnext]').disabled = !n;
    $('[data-rfq-list]').hidden = !n; $('[data-rfq-count]').textContent = n;
    syncAdded();
  }
  const lines = $('[data-lines]');
  lines.addEventListener('input', e => { const li = e.target.closest('.line'), f = e.target.dataset.f; if (!li || !f) return; const it = cart.find(i => i.id === li.dataset.id); if (it) { it[f] = e.target.value; save(); } });
  lines.addEventListener('click', e => {
    const li = e.target.closest('.line'); if (!li) return;
    if (e.target.closest('[data-rm]')) { li.style.transition = 'opacity .25s, transform .35s'; li.style.opacity = 0; li.style.transform = 'translateX(24px)'; setTimeout(() => { cart = cart.filter(i => i.id !== li.dataset.id); save(); render(); }, 250); return; }
    const st = e.target.closest('[data-stp]');
    if (st) { const inp = $('input', li), it = cart.find(i => i.id === li.dataset.id); inp.value = +Math.max(0, (parseFloat(inp.value) || 0) + (+st.dataset.stp)).toFixed(2); it.qty = inp.value; save(); }
  });
  function dstep(name) {
    $$('.dstep').forEach(s => s.classList.toggle('is-on', s.dataset.dstep === name));
    $('[data-progress]').hidden = name !== 'list';
    $('[data-foot]').hidden = name === 'done';
    $('[data-dnext] span').textContent = name === 'form' ? 'Send quote request' : 'Request quote for this list';
    $('.drawer__bd').scrollTop = 0;
  }
  function openCart() {
    if (drawer.classList.contains('is-open')) return;
    lastFocus = document.activeElement; dstep('list');
    scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add('is-on'));
    drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false');
    if (lenis) lenis.stop(); document.body.style.overflow = 'hidden';
    setTimeout(() => drawer.focus(), 80);
  }
  function closeCart() {
    if (!drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true');
    scrim.classList.remove('is-on'); setTimeout(() => { scrim.hidden = true; }, 450);
    if (!$('.modal:not([hidden])')) { document.body.style.overflow = ''; if (lenis) lenis.start(); }
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  $('[data-dnext]').addEventListener('click', () => {
    const f = $('#drawerForm');
    if (!f.classList.contains('is-on')) { dstep('form'); setTimeout(() => f.querySelector('input').focus(), 100); return; }
    if (!validate(f)) return;
    $('[data-dstep=done] [data-ref]').textContent = ref();
    cart = []; save(); render(); f.reset(); dstep('done');
  });
  $('[data-dback]').addEventListener('click', () => dstep('list'));
  scrim.addEventListener('click', closeCart);

  /* ---------- modals ---------- */
  function openModal(id) {
    const m = document.getElementById(id); if (!m) return;
    if (!drawer.classList.contains('is-open')) lastFocus = document.activeElement;
    m.hidden = false; document.body.style.overflow = 'hidden'; if (lenis) lenis.stop();
    setTimeout(() => { const f = m.querySelector('input,select') || m.querySelector('.x'); f && f.focus(); }, 60);
  }
  function closeModal(m) {
    m.hidden = true;
    if (!$('.modal:not([hidden])') && !drawer.classList.contains('is-open')) { document.body.style.overflow = ''; if (lenis) lenis.start(); }
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function quickView(k) {
    const p = P[k];
    $('[data-qv]').innerHTML = `<div class="qv__v">${svg(p.svg)}</div><div class="qv__b"><p class="eyebrow">Specification</p><h3 id="qvTitle">${esc(p.name)}</h3><p>${esc(p.desc)}</p>
      <table class="spec"><tbody><tr><th>Size range</th><td>${esc(p.sizes)}</td></tr><tr><th>Grades</th><td>${esc(p.grades.join(', '))}</td></tr><tr><th>Standards</th><td>${esc(p.std)}</td></tr><tr><th>Lead time</th><td>Stock 24–72 h · Mill 2–4 weeks</td></tr><tr><th>Certificate</th><td>EN 10204 3.1 MTC</td></tr><tr><th>Minimum order</th><td>None on stock sizes</td></tr></tbody></table>
      <form class="qv__f" data-qvform="${k}"><label class="fld"><span>Grade</span><select name="grade">${p.grades.map(g => `<option>${esc(g)}</option>`).join('')}</select></label><label class="fld"><span>Quantity (MT)</span><input name="qty" type="number" min="0" step="any" inputmode="decimal" placeholder="e.g. 20"></label><button class="btn btn--blue btn--block" type="submit"><span>+ Add to quote list</span></button></form></div>`;
    openModal('qvModal');
  }
  document.addEventListener('submit', e => { const f = e.target.closest('[data-qvform]'); if (!f) return; e.preventDefault(); closeModal($('#qvModal')); addItem(f.dataset.qvform, { grade: f.grade.value, qty: f.qty.value || 1, unit: 'MT' }); });
  document.addEventListener('click', e => {
    const t = e.target;
    const tile = t.closest('.tile[data-add]');
    if (tile && cart.some(i => i.id === tile.dataset.add)) { cart = cart.filter(i => i.id !== tile.dataset.add); save(); render(); return; }
    const add = t.closest('[data-add]'); if (add) { e.preventDefault(); addItem(add.dataset.add); return; }
    const qv = t.closest('[data-qv]'); if (qv && qv.dataset.qv) { quickView(qv.dataset.qv); return; }
    if (t.closest('[data-open-cart]')) { e.preventDefault(); const m = $('.modal:not([hidden])'); if (m) closeModal(m); openCart(); return; }
    if (t.closest('[data-close-cart]')) { closeCart(); return; }
    const cl = t.closest('[data-close]'); if (cl) { const m = t.closest('.modal'); if (m) closeModal(m); return; }
    if (t.classList.contains('modal')) closeModal(t);
  });
  document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; const m = $('.modal:not([hidden])'); if (m) closeModal(m); else if (drawer.classList.contains('is-open')) closeCart(); else closeSheet(); });

  /* ---------- forms ---------- */
  const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  function validate(scope) {
    let first = null;
    $$('input[required],select[required],textarea[required]', scope).forEach(inp => {
      const bad = !inp.value.trim() || (inp.type === 'email' && !emailOk(inp.value.trim()));
      const f = inp.closest('.fld,.qf,.cat__f'); if (f) f.classList.toggle('is-err', bad);
      inp.setAttribute('aria-invalid', String(bad)); if (bad && !first) first = inp;
    });
    if (first) first.focus();
    return !first;
  }
  document.addEventListener('input', e => { const f = e.target.closest('.is-err'); if (f) { f.classList.remove('is-err'); e.target.removeAttribute('aria-invalid'); } });

  const qq = $('#quickQuote');
  $('[data-qq-next]', qq).addEventListener('click', () => { $('[data-pane="1"]', qq).hidden = true; $('[data-pane="2"]', qq).hidden = false; setTimeout(() => qq.qname.focus({ preventScroll: true }), 60); });
  $('[data-qq-back]', qq).addEventListener('click', () => { $('[data-pane="1"]', qq).hidden = false; $('[data-pane="2"]', qq).hidden = true; });
  qq.addEventListener('submit', e => {
    e.preventDefault(); if (!validate($('[data-pane="2"]', qq))) return;
    $('[data-pane="2"]', qq).hidden = true; const d = $('.qbar__done', qq); d.hidden = false; $('[data-ref]', d).textContent = ref();
  });
  const rfq = $('#rfqForm');
  rfq.addEventListener('submit', e => { e.preventDefault(); if (!validate(rfq)) return; const d = $('.rfq__done', rfq); $('[data-ref]', d).textContent = ref(); d.hidden = false; cart = []; save(); render(); });
  function showFiles(lbl, files) { if (!files || !files.length) return; $('.drop__t b', lbl).textContent = files.length === 1 ? files[0].name : `${files.length} files attached`; $('.drop__t small', lbl).textContent = 'Ready to send ✓'; }
  $$('.drop').forEach(lbl => {
    const inp = $('input', lbl);
    ['dragenter', 'dragover'].forEach(ev => lbl.addEventListener(ev, e => { e.preventDefault(); lbl.classList.add('is-over'); }));
    ['dragleave', 'drop'].forEach(ev => lbl.addEventListener(ev, () => lbl.classList.remove('is-over')));
    lbl.addEventListener('drop', e => { e.preventDefault(); if (e.dataTransfer.files.length) { try { inp.files = e.dataTransfer.files; } catch (_) {} inp.dispatchEvent(new Event('change')); } });
    inp.addEventListener('change', () => {
      showFiles(lbl, inp.files);
      if (lbl.id === 'boqDrop' && inp.files.length) {
        const tgt = $('.rfq__form input[type=file]'); try { tgt.files = inp.files; } catch (_) {}
        showFiles(tgt.closest('.drop'), inp.files); rfq.cat.value = 'Multiple / full BOQ';
        toast('📎', 'BOQ attached', 'Add your details below to send it');
        setTimeout(() => { scrollToEl($('#rfq')); setTimeout(() => rfq.name.focus({ preventScroll: true }), 1400); }, 400);
      }
    });
  });
  $('.cat').addEventListener('submit', e => { e.preventDefault(); const f = e.target; if (!validate(f)) return; $('[data-cat-msg]', f).textContent = '✓ Sent. Check your inbox shortly (demo: no email is actually sent).'; f.querySelector('button').disabled = true; });
  $('#newsForm').addEventListener('submit', e => { e.preventDefault(); const i = $('#newsEmail'); if (!emailOk(i.value.trim())) { i.focus(); toast('!', 'Check your email', 'Please enter a valid work email'); return; } i.value = ''; toast('✓', 'Subscribed', 'Steel price update, every Monday'); });

  /* ---------- calculator + live cross-section ---------- */
  const calc = $('#calc'), xs = $('#xsec');
  let lastMT = 0, shownMT = 0;
  function drawX(shape, v) {
    const C = 120, M = 82, B = '#7b93ff', F = 'rgba(123,147,255,.14)';
    let s = `<g stroke="${B}" fill="none" stroke-width="1" opacity=".35"><path d="M${C},14V226M14,${C}H226" stroke-dasharray="3 5"/></g>`;
    const dimH = (x1, x2, y, t) => `<g stroke="${B}" stroke-width="1"><path d="M${x1},${y}H${x2}M${x1},${y - 5}v10M${x2},${y - 5}v10"/></g><text x="${(x1 + x2) / 2}" y="${y + 18}" fill="#c7d1ff" font-size="11" font-family="JetBrains Mono,monospace" text-anchor="middle">${t}</text>`;
    if (shape === 'bar') { s += `<circle cx="${C}" cy="${C}" r="${M}" fill="${F}" stroke="${B}" stroke-width="2"/>` + dimH(C - M, C + M, C + M + 12, `Ø ${v.d} mm`); }
    if (shape === 'pipe') { const r = Math.max(4, M * Math.max(0, v.od - 2 * v.wt) / Math.max(v.od, 1)); s += `<path d="M${C - M},${C}a${M},${M} 0 1,0 ${2 * M},0a${M},${M} 0 1,0 ${-2 * M},0ZM${C - r},${C}a${r},${r} 0 1,1 ${2 * r},0a${r},${r} 0 1,1 ${-2 * r},0Z" fill="${F}" fill-rule="evenodd" stroke="${B}" stroke-width="2"/>` + dimH(C - M, C + M, C + M + 12, `OD ${v.od} · t ${v.wt}`); }
    if (shape === 'shs') { const i = Math.max(2, M * Math.max(0, v.side - 2 * v.wt) / Math.max(v.side, 1)); s += `<path d="M${C - M},${C - M}h${2 * M}v${2 * M}h${-2 * M}ZM${C - i},${C - i}v${2 * i}h${2 * i}v${-2 * i}Z" fill="${F}" fill-rule="evenodd" stroke="${B}" stroke-width="2"/>` + dimH(C - M, C + M, C + M + 12, `${v.side} × ${v.side} · t ${v.wt}`); }
    if (shape === 'plate') { const ratio = Math.min(.5, Math.max(.03, v.t / Math.max(v.w, 1) * 6)), h = 2 * M * ratio; s += `<rect x="${C - M}" y="${C - h / 2}" width="${2 * M}" height="${h}" fill="${F}" stroke="${B}" stroke-width="2"/>` + dimH(C - M, C + M, C + h / 2 + 18, `${v.w} × ${v.t} mm`); }
    xs.innerHTML = s;
  }
  function calcRun() {
    const shape = calc.elements.shape.value;
    $$('.calc__fields .fld[data-for]').forEach(f => f.classList.toggle('is-off', !f.dataset.for.split(' ').includes(shape)));
    const g = n => Math.max(0, parseFloat(calc[n].value) || 0), rho = +calc.mat.value;
    const v = { d: g('d'), t: g('t'), w: g('w'), od: g('od'), wt: g('wt'), side: g('side') };
    let a = 0;
    if (shape === 'bar') a = Math.PI * v.d ** 2 / 4;
    if (shape === 'plate') a = v.t * v.w;
    if (shape === 'pipe') { const id = Math.max(0, v.od - 2 * v.wt); a = Math.PI / 4 * (v.od ** 2 - id ** 2); }
    if (shape === 'shs') { const i = Math.max(0, v.side - 2 * v.wt); a = v.side ** 2 - i ** 2; }
    const kgm = a * 1e-6 * rho, kg = kgm * g('len') * g('pcs'); lastMT = kg / 1000;
    $('[data-out="kgm"]').textContent = fmt(kgm, 2); $('[data-out="kg"]').textContent = fmt(kg, 0);
    const el = $('[data-out="mt"]');
    if (hasG && !reduce) { const o = { v: shownMT }; gsap.to(o, { v: lastMT, duration: .6, ease: 'power3.out', overwrite: true, onUpdate: () => { el.textContent = fmt(o.v, 2); shownMT = o.v; } }); } else el.textContent = fmt(lastMT, 2);
    drawX(shape, v);
  }
  calc.addEventListener('input', calcRun); calc.addEventListener('change', calcRun); calcRun();
  $$('[data-preset]').forEach(b => b.addEventListener('click', () => {
    const o = JSON.parse(b.dataset.preset);
    Object.entries(o).forEach(([k, v]) => { if (k === 'shape') { const r = calc.querySelector(`input[name=shape][value=${v}]`); if (r) r.checked = true; } else if (calc[k]) calc[k].value = v; });
    calcRun();
  }));
  $('[data-calc-add]').addEventListener('click', () => { const sh = calc.elements.shape.value, ss = calc.mat.value === '7930'; addItem(ss ? 'stainless' : { bar: 'tmt', plate: 'plates', pipe: 'pipes', shs: 'hollow' }[sh], { qty: lastMT ? lastMT.toFixed(2) : '', unit: 'MT' }); });

  /* ---------- industries panels ---------- */
  const panels = $$('.panel'), rfqMsg = rfq.msg;
  const activate = p => panels.forEach(x => x.classList.toggle('is-on', x === p));
  panels.forEach(p => {
    p.addEventListener('mouseenter', () => { if (matchMedia('(hover: hover) and (min-width: 901px)').matches) activate(p); });
    p.addEventListener('focus', () => activate(p));
    p.addEventListener('click', e => {
      if (!p.classList.contains('is-on')) { e.preventDefault(); activate(p); return; }
      rfqMsg.value = `Industry: ${p.dataset.ind}\n`;
    });
  });

  /* ---------- toasts, exit intent ---------- */
  const tEl = $('.toast'); let tT;
  function toast(ic, t, s) { tEl.innerHTML = `<span class="toast__i">${esc(ic)}</span><div><b>${esc(t)}</b>${esc(s)}</div>`; tEl.classList.add('is-on'); clearTimeout(tT); tT = setTimeout(() => tEl.classList.remove('is-on'), 5200); }
  const act = [['EPC contractor, Dubai', 'requested a quote for API 5L X52 pipe · 6 min ago'], ['Fabricator, Houston', 'added 40 MT of S355 plate to a quote · 14 min ago'], ['Developer, Nairobi', 'downloaded the catalogue · 22 min ago'], ['Solar EPC, Riyadh', 'requested galvanised SHS for 12 MW · 31 min ago']];
  let ai = 0;
  setTimeout(() => { const tick = () => { if (drawer.classList.contains('is-open') || $('.modal:not([hidden])') || document.hidden || ai >= act.length) return; toast('SK', act[ai][0], act[ai][1]); ai++; }; tick(); setInterval(tick, 32000); }, 15000);
  const t0 = Date.now();
  document.addEventListener('mouseout', e => {
    if (e.relatedTarget || e.clientY > 0 || Date.now() - t0 < 10000) return;
    if (drawer.classList.contains('is-open') || $('.modal:not([hidden])') || document.body.classList.contains('notes-on') || !$('.rfq__done').hidden) return;
    try { if (sessionStorage.getItem('sk-exit-b')) return; sessionStorage.setItem('sk-exit-b', '1'); } catch (_) {}
    openModal('exitModal');
  });

  /* ---------- CRO notes ---------- */
  const NOTES = {
    1: ['Floating navigation', 'A compact glass "pill" with the phone number, quote list counter and Get a quote. It hides on scroll down and returns on scroll up.'],
    2: ['Hero: promise + 3D product studio', 'The headline sells the outcome (certified, on the promised date). A live 3D studio cycles through all 8 products with spec callouts, so visitors see the range in seconds and can drag to rotate.'],
    3: ['Booking-style quote bar', 'Familiar "search bar" pattern (like booking a flight): product, quantity, city, then contact details. The product picker is synced with the 3D studio.'],
    4: ['Proof straight away', 'Logo strip, star rating and four animated stats answer "can they handle my order?" right after the hero.'],
    5: ['Bento product grid', 'Best-sellers get the biggest tiles. Every tile shows sizes and grades, a one-tap + to add to the quote list, and full specs.'],
    6: ['Comparison table', 'Shows SK Steel against a typical trader, row by row. Comparison tables are one of the most persuasive B2B formats because they answer "why you?" without any fluff.'],
    7: ['Calculator with live cross-section', 'The drawing updates as you type, which feels precise and engineered. The result goes straight into the quote list.'],
    8: ['Expanding industry panels', 'Visitors pick their sector and the panel expands with a tailored message; the CTA pre-fills the quote form with the industry.'],
    9: ['BOQ upload', 'A big, bold drop zone: the lowest-effort way to enquire. The file attaches itself to the final quote form.'],
    10: ['4-step process', 'Steps light up as you scroll with clear timings, which removes the fear of the unknown.'],
    11: ['Services as checkboxes', 'Tick the processing you need and it is added to the quote list, raising the value of every enquiry.'],
    12: ['Case study + moving reviews', 'One project with hard numbers, then a calm marquee of reviews.'],
    13: ['Certifications + inline catalogue', 'Compliance answered at a glance; the catalogue captures emails with one field.'],
    14: ['FAQ', 'The six questions that block orders, answered right before the form.'],
    15: ['The close', 'A focused quote form with a named engineer, three contact routes and the quote list attached automatically.'],
    16: ['Mobile action bar', 'Call, WhatsApp, Quote list and Get quote always within thumb reach.']
  };
  $$('[data-note]').forEach(el => { const d = NOTES[el.dataset.note]; if (!d) return; const pin = document.createElement('div'); pin.className = 'note-pin'; pin.setAttribute('aria-hidden', 'true'); pin.innerHTML = `<b><span>${el.dataset.note}</span>${esc(d[0])}</b><p>${esc(d[1])}</p>`; el.prepend(pin); });
  const nt = $('.notes-toggle');
  const setNotes = on => { document.body.classList.toggle('notes-on', on); nt.setAttribute('aria-pressed', String(on)); if (hasG) setTimeout(() => ScrollTrigger.refresh(), 100); };
  nt.addEventListener('click', () => setNotes(!document.body.classList.contains('notes-on')));
  if (/[?&]notes=1/.test(location.search)) setNotes(true);

  /* ---------- counters + stats bars ---------- */
  const cio = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; cio.unobserve(en.target);
    const el = en.target;
    if (el.classList.contains('stats')) { el.classList.add('is-in'); return; }
    const end = parseFloat(el.dataset.count); if (reduce) return;
    const t1 = performance.now(); (function step(now) { const p = Math.min(1, (now - t1) / 1800), e = 1 - Math.pow(1 - p, 4); el.textContent = fmt(end * e, 0); if (p < 1) requestAnimationFrame(step); })(t1);
  }), { threshold: .4 });
  $$('[data-count], .stats').forEach(c => cio.observe(c));

  setStudio(0);
  render();

  /* ---------- motion ---------- */
  if (!hasG || reduce) { $$('.steps li').forEach(l => l.classList.add('is-on')); return; }
  gsap.registerPlugin(ScrollTrigger);
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('.hero__h .rl>span', { yPercent: 110, duration: 1.3, stagger: .09 })
    .from('.badge', { y: 14, opacity: 0, duration: .9 }, 0)
    .from('.hero__aside > *', { y: 24, opacity: 0, duration: 1, stagger: .08 }, .3)
    .from('.studio__stage', { y: 60, opacity: 0, scale: .97, duration: 1.4 }, .35)
    .from('.qbar', { y: 40, opacity: 0, duration: 1.2 }, .6)
    .from('.nav__pill', { y: -30, opacity: 0, duration: 1 }, .1);
  const rvSel = '.sh, .stats li, .bx, .compare__l > *, .table, .calc__card, .panels, .boq__card, .steps li, .svc__in > div > *, .tile, .case, .certs li, .cat, .acc details, .rfq__card, .ftr__top > div';
  $$(rvSel).forEach(el => el.classList.add('rv'));
  ScrollTrigger.batch('.rv', { start: 'top 90%', once: true, onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 1.1, stagger: .07, ease: 'expo.out', overwrite: true }) });
  const sl = $$('.steps li');
  gsap.to('.steps__bar i', { width: '100%', ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 75%', end: 'bottom 45%', scrub: .5, onUpdate: s => sl.forEach((l, i) => l.classList.toggle('is-on', s.progress >= i / (sl.length - 1) - .05)) } });
  gsap.fromTo('.svc__img img', { yPercent: -8 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.svc', scrub: true } });
  gsap.to('.studio__stage', { scale: .96, ease: 'none', scrollTrigger: { trigger: '.studio', start: 'center center', end: 'bottom top', scrub: true } });
  addEventListener('load', () => ScrollTrigger.refresh());
})();
