/* SK Steel Industries · "Forged" CRO concept */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasG = !!(window.gsap && window.ScrollTrigger);
  if (!hasG) root.classList.add('no-gsap');
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ref = () => 'SK-' + String(new Date().getFullYear()).slice(2) + '-' + Math.floor(10000 + Math.random() * 89999);

  /* =======================================================
     SVG product illustrations (drawer, quick view, fallback)
  ======================================================= */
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
    let s = faces.map(f => `<polygon points="${P(f.q)}" fill="${f.horiz ? '#c9cfd6' : '#7b8592'}" stroke="#59626d" stroke-width=".6" stroke-linejoin="round"/>`).join('');
    if (hole) s += `<path d="M${hole.map(p => p.join(',')).join('L')}Z" fill="url(#gDark)"/>`;
    s += `<path d="M${pts.map(p => p.join(',')).join('L')}Z${hole ? 'M' + hole.map(p => p.join(',')).join('L') + 'Z' : ''}" fill="url(#gSteel)" fill-rule="evenodd" stroke="#59626d" stroke-width=".8" stroke-linejoin="round"/>`;
    return s;
  }
  const SVG = {
    rebar() { let s = '<g transform="rotate(-16 100 75)">'; [44, 62, 80, 98].forEach((y, k) => { const x0 = 18 + k * 6, w = 164 - k * 6; s += `<rect x="${x0}" y="${y}" width="${w}" height="12" rx="6" fill="url(#gSteel)" stroke="#59626d" stroke-width=".7"/>`; for (let x = x0 + 6; x < x0 + w - 6; x += 7) s += `<path d="M${x},${y + 1}l4,10" stroke="#6f7986" stroke-width="1.2" opacity=".8"/>`; }); return s + '</g>'; },
    ibeam() { return extrude([[40, 40], [100, 40], [100, 52], [75, 52], [75, 118], [100, 118], [100, 130], [40, 130], [40, 118], [65, 118], [65, 52], [40, 52]], [70, -25]); },
    angle() { return extrude([[38, 34], [52, 34], [52, 112], [104, 112], [104, 126], [38, 126]], [68, -24]) + `<g transform="translate(96 0)">${extrude([[18, 58], [62, 58], [62, 68], [28, 68], [28, 112], [62, 112], [62, 122], [18, 122]], [22, -8])}</g>`; },
    plate() { let s = ''; [0, -14, -28, -42].forEach((dy, i) => { const y = 108 + dy, h = i === 3 ? 4 : 9; s += `<polygon points="20,${y} 120,${y} 182,${y - 34} 82,${y - 34}" fill="${i === 3 ? 'url(#gSteelH)' : '#c9cfd6'}" stroke="#59626d" stroke-width=".7"/><polygon points="20,${y} 120,${y} 120,${y + h} 20,${y + h}" fill="url(#gSteel)" stroke="#59626d" stroke-width=".7"/><polygon points="120,${y} 182,${y - 34} 182,${y - 34 + h} 120,${y + h}" fill="#7b8592" stroke="#59626d" stroke-width=".7"/>`; }); return s; },
    coil() { let s = `<ellipse cx="112" cy="76" rx="44" ry="56" fill="#7b8592"/><rect x="70" y="20" width="42" height="112" fill="#7b8592"/><ellipse cx="70" cy="76" rx="44" ry="56" fill="url(#gSteelH)" stroke="#59626d" stroke-width=".8"/>`; for (let r = 50; r > 18; r -= 5) s += `<ellipse cx="70" cy="76" rx="${r * .79}" ry="${r}" fill="none" stroke="#6f7986" stroke-width=".7" opacity=".7"/>`; return s + `<ellipse cx="70" cy="76" rx="13" ry="17" fill="url(#gDark)"/>`; },
    pipes() { let s = ''; [[70, 92], [110, 92], [150, 92], [90, 58], [130, 58], [110, 24]].forEach(([x, y]) => { s += `<path d="M${x},${y - 19} l22,-10 v38 l-22,10z" fill="#7b8592"/><circle cx="${x}" cy="${y}" r="20" fill="url(#gSteel)" stroke="#59626d" stroke-width=".8"/><circle cx="${x}" cy="${y}" r="14" fill="url(#gDark)"/>`; }); return `<g transform="translate(-10 18)">${s}</g>`; },
    shs() { let s = ''; [[40, 50], [92, 50], [66, 16]].forEach(([x, y]) => { s += `<g transform="translate(${x - 40} ${y - 20})">${extrude([[40, 40], [86, 40], [86, 86], [40, 86]], [30, -11], [[48, 48], [78, 48], [78, 78], [48, 78]])}</g>`; }); return s; },
    ss() { let s = `<polygon points="18,104 120,104 184,60 82,60" fill="url(#gSteelH)" stroke="#59626d" stroke-width=".7"/><polygon points="18,104 120,104 120,110 18,110" fill="url(#gSteel)"/><polygon points="120,104 184,60 184,66 120,110" fill="#7b8592"/>`; for (let i = 0; i < 14; i++) s += `<path d="M${26 + i * 7},104 L${90 + i * 7},60" stroke="#fff" stroke-opacity=".35" stroke-width=".6"/>`; return s + `<g transform="rotate(-34 100 60)"><rect x="40" y="40" width="120" height="22" rx="2" fill="url(#gSteel)" stroke="#59626d" stroke-width=".7"/><ellipse cx="160" cy="51" rx="5" ry="11" fill="url(#gDark)" stroke="#59626d"/></g>`; },
    wire() { let s = ''; for (let i = 0; i < 9; i++) s += `<ellipse cx="${70 + i * 7}" cy="75" rx="18" ry="44" fill="none" stroke="url(#gSteelH)" stroke-width="4"/>`; return s; },
    coupler() { let s = `<rect x="30" y="64" width="50" height="16" rx="8" fill="url(#gSteel)" stroke="#59626d"/><rect x="120" y="64" width="50" height="16" rx="8" fill="url(#gSteel)" stroke="#59626d"/><rect x="72" y="52" width="56" height="40" rx="5" fill="url(#gSteel)" stroke="#59626d"/>`; for (let x = 78; x < 126; x += 6) s += `<path d="M${x},54v36" stroke="#6f7986"/>`; return s; },
    baseplate() { let s = extrude([[40, 92], [140, 92], [140, 104], [40, 104]], [30, -30]); [[58, 86], [124, 86], [82, 68], [148, 68]].forEach(([x, y]) => { s += `<rect x="${x - 4}" y="${y - 40}" width="8" height="42" fill="url(#gSteelH)" stroke="#59626d" stroke-width=".6"/>`; }); return s; },
    flange() { let s = `<ellipse cx="112" cy="75" rx="40" ry="52" fill="#7b8592"/><rect x="92" y="23" width="20" height="104" fill="#7b8592"/><ellipse cx="92" cy="75" rx="40" ry="52" fill="url(#gSteelH)" stroke="#59626d"/><ellipse cx="92" cy="75" rx="18" ry="24" fill="url(#gDark)"/>`; for (let a = 0; a < 8; a++) { const t = a * Math.PI / 4; s += `<ellipse cx="${92 + Math.cos(t) * 29}" cy="${75 + Math.sin(t) * 38}" rx="4" ry="5" fill="#3a414c"/>`; } return s; },
    bolt() { let s = `<polygon points="60,40 92,40 104,60 92,80 60,80 48,60" fill="url(#gSteel)" stroke="#59626d"/><rect x="104" y="50" width="70" height="20" fill="url(#gSteelH)" stroke="#59626d"/>`; for (let x = 112; x < 174; x += 5) s += `<path d="M${x},50l3,20" stroke="#6f7986"/>`; return s; },
    saw() { let s = `<circle cx="100" cy="75" r="50" fill="url(#gSteelH)" stroke="#59626d"/>`; for (let a = 0; a < 24; a++) { const t = a * Math.PI / 12; s += `<path d="M${100 + Math.cos(t) * 50},${75 + Math.sin(t) * 50} L${100 + Math.cos(t + .14) * 58},${75 + Math.sin(t + .14) * 58} L${100 + Math.cos(t + .26) * 50},${75 + Math.sin(t + .26) * 50}Z" fill="#9aa4b1" stroke="#59626d" stroke-width=".5"/>`; } return s + `<circle cx="100" cy="75" r="12" fill="url(#gDark)"/><circle cx="160" cy="30" r="14" fill="url(#gHot)"/>`; },
    bend() { return `<path d="M30,120 H90 Q120,120 120,90 V30" fill="none" stroke="url(#gSteelH)" stroke-width="14" stroke-linecap="round"/><path d="M140,100 A40,40 0 0 0 100,60" fill="none" stroke="#ff4d00" stroke-width="1.6" stroke-dasharray="4 3"/>`; },
    galv() { let s = extrude([[40, 70], [140, 70], [140, 90], [40, 90]], [30, -22]); for (let i = 0; i < 18; i++) s += `<circle cx="${45 + (i * 37) % 110}" cy="${74 + (i * 13) % 14}" r="1.6" fill="#fff" opacity=".7"/>`; return s; },
    drill() { return extrude([[30, 90], [150, 90], [150, 104], [30, 104]], [26, -22]) + `<rect x="94" y="18" width="12" height="56" fill="url(#gSteelH)" stroke="#59626d"/><path d="M94,74 L100,86 L106,74Z" fill="#9aa4b1" stroke="#59626d"/>`; }
  };
  const svg = k => `<svg viewBox="0 0 200 150" aria-hidden="true">${(SVG[k] || SVG.plate)()}</svg>`;

  /* =======================================================
     Data
  ======================================================= */
  const P = {
    tmt: { name: 'TMT Rebar', tag: 'Best seller', grades: ['Fe 500D', 'Fe 550D', 'B500B', 'ASTM A615 Gr 60'], sizes: '8–40 mm · 12 m lengths', std: 'IS 1786 · BS 4449 · ASTM A615', unit: 'MT', svg: 'rebar', desc: 'High-strength thermo-mechanically treated bars with excellent ductility and bond. Straight, coiled, or cut and bent to your BBS.', ups: ['binding', 'couplers', 'bending', 'beams'] },
    beams: { name: 'Structural Beams', tag: 'Ready stock', grades: ['IS 2062 E250', 'IS 2062 E350', 'ASTM A992', 'S275JR', 'S355JR'], sizes: 'I / H / UB / UC · 100–900 mm', std: 'IS 808 · ASTM A6 · EN 10365', unit: 'MT', svg: 'ibeam', desc: 'Hot-rolled I-beams, H-beams and universal sections for frames, bridges and industrial sheds.', ups: ['baseplates', 'fasteners', 'cutting', 'galv'] },
    channels: { name: 'Channels & Angles', tag: '', grades: ['IS 2062 E250', 'ASTM A36', 'S275JR'], sizes: '25×25 to 200×200 mm', std: 'IS 808 · ASTM A6 · EN 10056', unit: 'MT', svg: 'angle', desc: 'Equal and unequal angles plus parallel and taper flange channels for bracing, purlins and fabrication.', ups: ['fasteners', 'galv', 'cutting', 'beams'] },
    plates: { name: 'HR Plates & Sheets', tag: 'Cut to size', grades: ['S355J2+N', 'ASTM A36', 'A516 Gr 70', 'IS 2062 E350'], sizes: '1.6–150 mm · up to 3,000 mm wide', std: 'EN 10025 · ASTM A6 · IS 2062', unit: 'MT', svg: 'plate', desc: 'Structural, pressure-vessel and shipbuilding plate, cut to size or profile-cut to your drawing.', ups: ['cutting', 'drilling', 'baseplates', 'coils'] },
    coils: { name: 'HR / CR / GI Coils', tag: '', grades: ['SAE 1008', 'DC01', 'DX51D Z120', 'DX51D Z275'], sizes: '0.3–25 mm · 900–2,000 mm wide', std: 'EN 10130 · EN 10346 · ASTM A653', unit: 'MT', svg: 'coil', desc: 'Hot-rolled, cold-rolled and galvanised coils, also slit or cut-to-length for roofing, panels and auto parts.', ups: ['cutting', 'plates', 'stainless'] },
    pipes: { name: 'MS & Seamless Pipes', tag: 'Best seller', grades: ['API 5L X42–X70', 'ASTM A106 Gr B', 'ASTM A53', 'IS 1239'], sizes: '½″–48″ NB · SCH 10 to XXS', std: 'API 5L · ASTM A106 · ASME B36.10', unit: 'MT', svg: 'pipes', desc: 'ERW, LSAW and seamless pipe for oil & gas, water, structural and process lines, with full heat traceability.', ups: ['flanges', 'galv', 'cutting', 'hollow'] },
    hollow: { name: 'Hollow Sections', tag: '', grades: ['IS 4923 YSt 310', 'EN 10219 S355J2H', 'ASTM A500 Gr B'], sizes: 'SHS / RHS · 20–400 mm · 1.6–16 mm wall', std: 'EN 10219 · ASTM A500 · IS 4923', unit: 'MT', svg: 'shs', desc: 'Square and rectangular hollow sections for columns, trusses, canopies and solar mounting structures.', ups: ['baseplates', 'galv', 'cutting', 'fasteners'] },
    stainless: { name: 'Stainless Steel', tag: 'Premium', grades: ['304 / 304L', '316 / 316L', '202', '430'], sizes: '0.4–50 mm · 2B, BA, No.4, HL', std: 'ASTM A240 · A312 · EN 10088', unit: 'MT', svg: 'ss', desc: 'Sheet, coil, plate and pipe in austenitic and ferritic grades for food, pharma, chemical and architectural work.', ups: ['flanges', 'cutting', 'fasteners'] },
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
  let cart = store.get('sk-q2', []).filter(i => P[i.id]);

  /* =======================================================
     Lenis smooth scroll
  ======================================================= */
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ lerp: .09, smoothWheel: true });
    if (hasG) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  }
  const scrollToEl = (el, off = -70) => { if (!el) return; if (lenis) lenis.scrollTo(el, { offset: off, duration: 1.4 }); else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const t = document.querySelector(id); if (!t) return;
    e.preventDefault(); closeMenu(); scrollToEl(t, id === '#top' ? 0 : -70);
  });

  /* =======================================================
     Header + mobile menu
  ======================================================= */
  const hdr = $('.hdr'), burger = $('.burger'), mnav = $('#mnav');
  function closeMenu() { mnav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); if (lenis && !drawer.classList.contains('is-open')) lenis.start(); }
  burger.addEventListener('click', () => {
    const o = !mnav.classList.contains('is-open');
    mnav.classList.toggle('is-open', o); burger.setAttribute('aria-expanded', String(o));
    if (lenis) o ? lenis.stop() : lenis.start();
  });
  let lastY = 0;
  const mbar = $('.mbar');
  function onScroll() {
    const y = window.scrollY;
    hdr.classList.toggle('is-solid', y > 40);
    hdr.classList.toggle('is-hidden', y > 700 && y > lastY + 2 && !mnav.classList.contains('is-open'));
    if (y < lastY - 2) hdr.classList.remove('is-hidden');
    mbar.classList.toggle('is-on', y > innerHeight * .7);
    lastY = y;
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* =======================================================
     Product explorer
  ======================================================= */
  const plist = $('#plist');
  plist.innerHTML = MAIN.map((k, i) => `<li${i ? '' : ' class="is-on"'}><button type="button" data-ex="${i}"><small>${String(i + 1).padStart(2, '0')}</small>${esc(P[k].name)}</button></li>`).join('');
  const fb = $('.explorer__fallback');
  let exIdx = -1;
  function setEx(i, force) {
    if (i === exIdx && !force) return; exIdx = i;
    const k = MAIN[i], p = P[k];
    $$('#plist li').forEach((li, j) => li.classList.toggle('is-on', j === i));
    const on = $('#plist li.is-on'); if (on && innerWidth <= 1100) plist.scrollTo({ left: on.offsetLeft - 16, behavior: 'smooth' });
    $('[data-ex-n]').textContent = String(i + 1).padStart(2, '0');
    $('[data-ex-tag]').textContent = p.tag || '';
    $('[data-ex-name]').textContent = p.name;
    $('[data-ex-desc]').textContent = p.desc;
    $('[data-ex-sizes]').textContent = p.sizes;
    $('[data-ex-grades]').textContent = p.grades.join(' · ');
    $('[data-ex-std]').textContent = p.std;
    const add = $('[data-ex-add]'); add.dataset.add = k;
    $('[data-ex-qv]').dataset.qv = k;
    const card = $('.pcard'); card.classList.remove('is-swap'); void card.offsetWidth; card.classList.add('is-swap');
    fb.innerHTML = svg(p.svg);
    $('.explorer__prog i').style.width = ((i + 1) / MAIN.length * 100) + '%';
    window.SK_ACTIVE = i;
    window.dispatchEvent(new CustomEvent('sk:product', { detail: i }));
    syncAdded();
  }
  setEx(0, true);
  let exST = null;
  plist.addEventListener('click', e => {
    const b = e.target.closest('[data-ex]'); if (!b) return;
    const i = +b.dataset.ex;
    if (exST && exST.isActive !== undefined && innerWidth > 1100) {
      const y = exST.start + (exST.end - exST.start) * ((i + .5) / MAIN.length);
      lenis ? lenis.scrollTo(y, { duration: 1.2 }) : scrollTo({ top: y, behavior: 'smooth' });
    } else setEx(i);
  });

  /* =======================================================
     Quote list drawer
  ======================================================= */
  const drawer = $('#drawer'), scrim = $('[data-scrim]');
  let lastFocus = null;
  const GOAL = 3;
  const save = () => store.set('sk-q2', cart);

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
      const s = b.querySelector('span');
      if (s && b.matches('[data-ex-add]')) s.textContent = on ? '✓ In quote list' : '+ Add to quote';
      else if (s && b.closest('.svc__list')) s.textContent = on ? '✓ Added' : '+ Add';
    });
  }
  function render() {
    const n = cart.length;
    $$('[data-cart-count]').forEach(el => el.textContent = n);
    $('[data-cart-sub]').textContent = n + (n === 1 ? ' product' : ' products');
    $('[data-lines]').innerHTML = cart.map(it => {
      const p = P[it.id];
      const qty = p.service ? '<span class="line__svc">Priced per line in your quote</span>' :
        `<span class="step"><button type="button" data-st="-1" aria-label="Decrease">−</button><input type="number" min="0" step="any" inputmode="decimal" value="${esc(it.qty)}" data-f="qty" aria-label="Quantity"><button type="button" data-st="1" aria-label="Increase">+</button></span>
         <select data-f="unit" aria-label="Unit">${['MT', 'Pieces', 'Metres'].map(u => `<option${u === it.unit ? ' selected' : ''}>${u}</option>`).join('')}</select>`;
      const gr = p.grades ? `<select data-f="grade" aria-label="Grade">${p.grades.map(g => `<option${g === it.grade ? ' selected' : ''}>${esc(g)}</option>`).join('')}</select>` : '';
      return `<li class="line" data-id="${it.id}"><div class="line__v">${svg(p.svg)}</div><div><h4>${esc(p.name)}</h4><div class="line__c">${qty}${gr}</div></div><button class="line__rm" type="button" data-rm aria-label="Remove ${esc(p.name)}">×</button></li>`;
    }).join('');
    $('[data-empty]').hidden = n > 0;
    const want = [];
    cart.forEach(it => (P[it.id].ups || []).forEach(u => { if (!want.includes(u)) want.push(u); }));
    if (n && want.length < 2) ['tmt', 'beams', 'plates', 'pipes'].forEach(u => want.push(u));
    const ups = want.filter(u => !cart.some(i => i.id === u)).slice(0, 6);
    $('[data-ups]').hidden = !ups.length;
    $('[data-ups-row]').innerHTML = ups.map(u => {
      const p = P[u];
      return `<div class="up"><div class="up__v">${svg(p.svg)}</div><span class="up__tag">${esc(p.why || 'Popular pairing')}</span><b>${esc(p.name)}</b><small>${esc(p.short || p.sizes)}</small><button type="button" data-add="${u}">+ Add to list</button></div>`;
    }).join('');
    const left = Math.max(0, GOAL - n), g = $('[data-progress]');
    g.classList.toggle('is-done', !left);
    $('[data-progress-msg]').textContent = left ? `Add ${left} more product${left > 1 ? 's' : ''} to unlock consolidated freight` : '✓ Consolidated freight unlocked: your list ships together';
    $('[data-progress-bar]').style.width = Math.min(100, n / GOAL * 100) + '%';
    $('[data-dnext]').disabled = !n;
    $('[data-rfq-list]').hidden = !n;
    $('[data-rfq-count]').textContent = n;
    syncAdded();
  }
  const lines = $('[data-lines]');
  lines.addEventListener('input', e => { const li = e.target.closest('.line'), f = e.target.dataset.f; if (!li || !f) return; const it = cart.find(i => i.id === li.dataset.id); if (it) { it[f] = e.target.value; save(); } });
  lines.addEventListener('click', e => {
    const li = e.target.closest('.line'); if (!li) return;
    if (e.target.closest('[data-rm]')) { li.style.transition = 'opacity .3s, transform .4s'; li.style.opacity = 0; li.style.transform = 'translateX(30px)'; setTimeout(() => { cart = cart.filter(i => i.id !== li.dataset.id); save(); render(); }, 280); return; }
    const st = e.target.closest('[data-st]');
    if (st) { const inp = $('input', li), it = cart.find(i => i.id === li.dataset.id); const v = Math.max(0, (parseFloat(inp.value) || 0) + (+st.dataset.st)); inp.value = +v.toFixed(2); it.qty = inp.value; save(); }
  });
  $('[data-ups-prev]').addEventListener('click', () => $('[data-ups-row]').scrollBy({ left: -220, behavior: 'smooth' }));
  $('[data-ups-next]').addEventListener('click', () => $('[data-ups-row]').scrollBy({ left: 220, behavior: 'smooth' }));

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

  /* =======================================================
     Modals + quick view
  ======================================================= */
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
    $('[data-qv]').innerHTML = `<div class="qv__v">${svg(p.svg)}</div><div class="qv__b">
      <p class="kicker kicker--dark">Specification</p><h3 id="qvTitle">${esc(p.name)}</h3><p>${esc(p.desc)}</p>
      <table class="spec"><tbody>
        <tr><th>Size range</th><td>${esc(p.sizes)}</td></tr><tr><th>Grades</th><td>${esc(p.grades.join(', '))}</td></tr>
        <tr><th>Standards</th><td>${esc(p.std)}</td></tr><tr><th>Lead time</th><td>Stock 24–72 h · Mill 2–4 weeks</td></tr>
        <tr><th>Certificate</th><td>EN 10204 3.1 MTC</td></tr><tr><th>Minimum order</th><td>None on stock sizes</td></tr>
      </tbody></table>
      <form class="qv__f" data-qvform="${k}"><label class="fld"><span>Grade</span><select name="grade">${p.grades.map(g => `<option>${esc(g)}</option>`).join('')}</select></label>
      <label class="fld"><span>Quantity (MT)</span><input name="qty" type="number" min="0" step="any" inputmode="decimal" placeholder="e.g. 20"></label>
      <button class="btn btn--molten btn--block" type="submit"><span>+ Add to quote list</span></button></form></div>`;
    openModal('qvModal');
  }
  document.addEventListener('submit', e => {
    const f = e.target.closest('[data-qvform]'); if (!f) return;
    e.preventDefault(); closeModal($('#qvModal'));
    addItem(f.dataset.qvform, { grade: f.grade.value, qty: f.qty.value || 1, unit: 'MT' });
  });

  document.addEventListener('click', e => {
    const t = e.target;
    const add = t.closest('[data-add]'); if (add) { e.preventDefault(); addItem(add.dataset.add); return; }
    const qv = t.closest('[data-qv]'); if (qv && qv.dataset.qv) { quickView(qv.dataset.qv); return; }
    if (t.closest('[data-open-cart]')) { e.preventDefault(); const m = $('.modal:not([hidden])'); if (m) closeModal(m); openCart(); return; }
    if (t.closest('[data-close-cart]')) { closeCart(); return; }
    const op = t.closest('[data-open]'); if (op) { e.preventDefault(); const m = t.closest('.modal'); if (m) m.hidden = true; openModal(op.dataset.open); return; }
    const cl = t.closest('[data-close]'); if (cl) { const m = t.closest('.modal'); if (m) closeModal(m); return; }
    if (t.classList.contains('modal')) closeModal(t);
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const m = $('.modal:not([hidden])'); if (m) closeModal(m); else if (drawer.classList.contains('is-open')) closeCart(); else closeMenu();
  });

  /* =======================================================
     Forms
  ======================================================= */
  const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  function validate(scope) {
    let first = null;
    $$('input[required],select[required],textarea[required]', scope).forEach(inp => {
      const bad = !inp.value.trim() || (inp.type === 'email' && !emailOk(inp.value.trim()));
      const f = inp.closest('.fld'); if (f) f.classList.toggle('is-err', bad);
      inp.setAttribute('aria-invalid', String(bad)); if (bad && !first) first = inp;
    });
    if (first) first.focus();
    return !first;
  }
  document.addEventListener('input', e => { const f = e.target.closest('.fld.is-err'); if (f) { f.classList.remove('is-err'); e.target.removeAttribute('aria-invalid'); } });

  const qq = $('#quickQuote');
  const qqStep = n => { $$('.qq__pane', qq).forEach(p => p.classList.toggle('is-on', p.dataset.pane === String(n))); $('[data-qq-step]', qq).textContent = n; $('.qq__bar i', qq).style.width = n === 1 ? '50%' : '100%'; };
  $('[data-qq-next]', qq).addEventListener('click', () => { qqStep(2); setTimeout(() => qq.qname.focus({ preventScroll: true }), 80); });
  $('[data-qq-back]', qq).addEventListener('click', () => qqStep(1));
  qq.addEventListener('submit', e => {
    e.preventDefault(); if (!validate($('[data-pane="2"]', qq))) return;
    $$('.qq__pane', qq).forEach(p => p.classList.remove('is-on'));
    $('.qq__top', qq).hidden = true; $('.qq__bar', qq).hidden = true;
    const d = $('.qq__done', qq); d.hidden = false; $('[data-ref]', d).textContent = ref();
  });

  const rfq = $('#rfqForm');
  rfq.addEventListener('submit', e => {
    e.preventDefault(); if (!validate(rfq)) return;
    const d = $('.rfq__done', rfq); $('[data-ref]', d).textContent = ref(); d.hidden = false;
    cart = []; save(); render();
  });
  $$('[data-ind]').forEach(a => a.addEventListener('click', () => { rfq.msg.value = `Industry: ${a.dataset.ind}\n`; }));

  function showFiles(lbl, files) {
    if (!files || !files.length) return;
    $('.drop__t b', lbl).textContent = files.length === 1 ? files[0].name : `${files.length} files attached`;
    $('.drop__t small', lbl).textContent = 'Ready to send ✓';
  }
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
  $('.catform').addEventListener('submit', e => {
    e.preventDefault(); const f = e.target; if (!validate(f)) return;
    $('[data-cat-msg]', f).textContent = '✓ Sent. Check your inbox shortly (demo: no email is actually sent).';
    f.querySelector('button[type=submit]').disabled = true;
  });
  $('#newsForm').addEventListener('submit', e => {
    e.preventDefault(); const i = $('#newsEmail');
    if (!emailOk(i.value.trim())) { i.focus(); toast('!', 'Check your email', 'Please enter a valid work email'); return; }
    i.value = ''; toast('✓', 'Subscribed', 'Steel price update, every Monday');
  });

  /* =======================================================
     Tonnage lab (calculator)
  ======================================================= */
  const calc = $('#calc');
  let lastMT = 0, shownMT = 0;
  const fmt = (n, d) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  function calcRun() {
    const shape = (calc.elements.shape && calc.elements.shape.value) || 'bar';
    $$('.lab__fields .fld[data-for]').forEach(f => f.classList.toggle('is-off', !f.dataset.for.split(' ').includes(shape)));
    const v = n => Math.max(0, parseFloat(calc[n].value) || 0), rho = +calc.mat.value;
    let a = 0;
    if (shape === 'bar') a = Math.PI * v('d') ** 2 / 4;
    if (shape === 'plate') a = v('t') * v('w');
    if (shape === 'pipe') { const id = Math.max(0, v('od') - 2 * v('wt')); a = Math.PI / 4 * (v('od') ** 2 - id ** 2); }
    if (shape === 'shs') { const i = Math.max(0, v('side') - 2 * v('wt')); a = v('side') ** 2 - i ** 2; }
    const kgm = a * 1e-6 * rho, kg = kgm * v('len') * v('pcs'); lastMT = kg / 1000;
    $('[data-out="kgm"]').textContent = fmt(kgm, 2);
    $('[data-out="kg"]').textContent = fmt(kg, 0);
    const el = $('[data-out="mt"]');
    if (hasG && !reduce) { const o = { v: shownMT }; gsap.to(o, { v: lastMT, duration: .6, ease: 'power3.out', onUpdate: () => { el.textContent = fmt(o.v, 2); shownMT = o.v; } }); }
    else el.textContent = fmt(lastMT, 2);
  }
  calc.addEventListener('input', calcRun); calc.addEventListener('change', calcRun);
  $('.seg').addEventListener('change', calcRun);
  calcRun();
  $('[data-calc-add]').addEventListener('click', () => {
    const shape = calc.elements.shape.value, ss = calc.mat.value === '7930';
    addItem(ss ? 'stainless' : { bar: 'tmt', plate: 'plates', pipe: 'pipes', shs: 'hollow' }[shape], { qty: lastMT ? lastMT.toFixed(2) : '', unit: 'MT' });
  });

  /* =======================================================
     Toasts, live ticker, exit intent
  ======================================================= */
  const tEl = $('.toast'); let tT;
  function toast(ic, t, s) {
    tEl.innerHTML = `<span class="toast__i">${esc(ic)}</span><div><b>${esc(t)}</b>${esc(s)}</div>`;
    tEl.classList.add('is-on'); clearTimeout(tT); tT = setTimeout(() => tEl.classList.remove('is-on'), 5200);
  }
  const act = [['EPC contractor, Dubai', 'requested a quote for API 5L X52 pipe · 6 min ago'], ['Fabricator, Houston', 'added 40 MT of S355 plate to a quote · 14 min ago'], ['Developer, Nairobi', 'downloaded the catalogue · 22 min ago'], ['Solar EPC, Riyadh', 'requested galvanised SHS for 12 MW · 31 min ago']];
  let ai = 0;
  setTimeout(() => { const tick = () => { if (drawer.classList.contains('is-open') || $('.modal:not([hidden])') || document.hidden || ai >= act.length) return; toast('SK', act[ai][0], act[ai][1]); ai++; }; tick(); setInterval(tick, 32000); }, 16000);
  const live = ['42 MT TMT rebar dispatched to Pune · 2h ago', '18 MT S355 plate shipped to Jebel Ali · 4h ago', 'API 5L X60 line pipe cleared QA · 5h ago', '96 MT hollow sections loaded for Riyadh · 7h ago'];
  let li = 0; const liveEl = $('[data-live]');
  setInterval(() => { li = (li + 1) % live.length; liveEl.style.opacity = 0; setTimeout(() => { liveEl.textContent = live[li]; liveEl.style.opacity = 1; }, 300); }, 4200);
  liveEl.style.transition = 'opacity .3s';
  const t0 = Date.now();
  document.addEventListener('mouseout', e => {
    if (e.relatedTarget || e.clientY > 0 || Date.now() - t0 < 10000) return;
    if (drawer.classList.contains('is-open') || $('.modal:not([hidden])') || document.body.classList.contains('notes-on') || !$('.rfq__done').hidden) return;
    try { if (sessionStorage.getItem('sk-exit')) return; sessionStorage.setItem('sk-exit', '1'); } catch (_) {}
    openModal('exitModal');
  });

  /* =======================================================
     CRO notes
  ======================================================= */
  const NOTES = {
    1: ['Header: the CTA never leaves', 'Live "engineers online" signal and phone in the top bar; quote list counter and "Get a quote" always visible. The bar hides when scrolling down and returns when scrolling up, so it never blocks reading.'],
    2: ['Hero: outcome headline + live 3D', 'A real-time 3D steel beam with a freshly cut, glowing end creates the "wow" first impression that makes the brand feel premium. The headline sells the outcome (your spec, on time); certifications sit above it and proof numbers below.'],
    3: ['Quick quote above the fold', '2 steps, easy taps first, contact details last. Ready buyers convert without scrolling at all.'],
    4: ['Social proof straight after the promise', 'Client logos and big, specific numbers answer "can they handle my order?" in two seconds.'],
    5: ['Manifesto: the brand promise', 'Words light up as you scroll, so the key promise (traceable, committed dates, one quote) actually gets read.'],
    6: ['3D product explorer', 'Scroll and the 3D model morphs through all 8 product families, each with sizes, grades and standards plus Add to quote. It feels like a showroom and qualifies buyers before they ask.'],
    7: ['Objections as stacking cards', 'The four reasons steel orders fail, each with the fix and proof. Cards stack as you scroll for a memorable, premium feel.'],
    8: ['Tonnage lab: lead magnet', 'A tool estimators bookmark and revisit. The result goes into the quote list in one click.'],
    9: ['Industries: self-selection', 'Horizontal scroll gallery where buyers see "people like me"; each card opens the quote form with the sector pre-filled.'],
    10: ['BOQ upload: lowest-effort conversion', 'One tap to send a BOQ; the file attaches itself to the final quote form.'],
    11: ['Process removes risk', 'A molten line draws as you scroll through the 4 steps with timings, so buyers know exactly what happens after they click.'],
    12: ['Services raise order value', 'Hover a row to preview it; each service can be added to the quote list.'],
    13: ['Proof at decision time', 'One case study with hard numbers plus short reviews, placed after the offer.'],
    14: ['Compliance + catalogue capture', 'Certifications answer procurement checklists; the catalogue PDF captures emails from visitors not ready to quote yet.'],
    15: ['FAQ: last objections', 'MOQ, lead time, MTCs, payment terms and export, answered right before the form.'],
    16: ['The close', 'Giant "Let\'s build." statement, three contact routes and a short form. Quote list items attach automatically.'],
    17: ['Mobile action bar', 'Call, WhatsApp, Quote list and Get quote always within thumb reach.']
  };
  $$('[data-note]').forEach(el => {
    const d = NOTES[el.dataset.note]; if (!d) return;
    const pin = document.createElement('div'); pin.className = 'note-pin'; pin.setAttribute('aria-hidden', 'true');
    pin.innerHTML = `<b><span>${el.dataset.note}</span>${esc(d[0])}</b><p>${esc(d[1])}</p>`;
    el.prepend(pin);
  });
  const nt = $('.notes-toggle');
  const setNotes = on => { document.body.classList.toggle('notes-on', on); nt.setAttribute('aria-pressed', String(on)); if (hasG) setTimeout(() => ScrollTrigger.refresh(), 100); };
  nt.addEventListener('click', () => setNotes(!document.body.classList.contains('notes-on')));
  if (/[?&]notes=1/.test(location.search)) setNotes(true);

  /* =======================================================
     Cursor, magnetic buttons, hover images, tilt
  ======================================================= */
  if (fine && !reduce) {
    const cur = $('.cursor'), dot = $('.cursor__dot'), ring = $('.cursor__ring'), lbl = $('[data-cursor-label]');
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px)`; cur.classList.add('is-on'); }, { passive: true });
    document.addEventListener('mouseleave', () => cur.classList.remove('is-on'));
    (function loop() { rx += (mx - rx) * .18; ry += (my - ry) * .18; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); })();
    document.addEventListener('mouseover', e => {
      const l = e.target.closest('[data-cursor]');
      cur.classList.toggle('is-label', !!l); if (l) lbl.textContent = l.dataset.cursor;
      cur.classList.toggle('is-link', !l && !!e.target.closest('a,button,label,select,input,textarea,summary'));
    });
    $$('.magnetic').forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
        el.style.transform = `translate(${(x - r.width / 2) * .22}px,${(y - r.height / 2) * .3}px)`;
        el.style.setProperty('--mx', x + 'px'); el.style.setProperty('--my', y + 'px');
      });
      el.addEventListener('mouseleave', () => { el.style.transition = 'transform .6s cubic-bezier(.16,1,.3,1)'; el.style.transform = ''; setTimeout(() => el.style.transition = '', 600); });
    });
    const fl = $('.svc__float'), fimg = $('img', fl);
    let fx = 0, fy = 0, tx = 0, ty = 0, fOn = false;
    $$('.svc__list li').forEach(liEl => {
      liEl.addEventListener('mouseenter', () => { fimg.src = liEl.dataset.img; fl.classList.add('is-on'); fOn = true; });
      liEl.addEventListener('mouseleave', () => { fl.classList.remove('is-on'); fOn = false; });
    });
    addEventListener('mousemove', e => { tx = e.clientX + 170; ty = e.clientY; }, { passive: true });
    (function fl2() { fx += (tx - fx) * .12; fy += (ty - fy) * .12; if (fOn || fl.classList.contains('is-on')) { fl.style.left = fx + 'px'; fl.style.top = fy + 'px'; } requestAnimationFrame(fl2); })();
    const book = $('[data-tilt]'), bc = $('.book__c');
    book.addEventListener('mousemove', e => { const r = book.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; bc.style.transform = `rotateY(${-18 + x * 30}deg) rotateX(${6 - y * 20}deg)`; });
    book.addEventListener('mouseleave', () => { bc.style.transform = ''; });
  }

  /* =======================================================
     Hero sparks
  ======================================================= */
  const cv = $('.hero__sparks');
  if (cv && !reduce) {
    const ctx = cv.getContext('2d'); let W, H, sp = [], vis = true;
    const size = () => { const d = Math.min(2, devicePixelRatio || 1); W = cv.offsetWidth; H = cv.offsetHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    size(); addEventListener('resize', size);
    new IntersectionObserver(es => { vis = es[0].isIntersecting; }).observe(cv);
    const spawn = () => { const ox = window.SK_HOT ? window.SK_HOT.x : W * .7, oy = window.SK_HOT ? window.SK_HOT.y : H * .5; const a = Math.random() * Math.PI * 2, s = 1 + Math.random() * 4; return { x: ox + (Math.random() - .5) * 30, y: oy + (Math.random() - .5) * 30, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 2, l: 0, m: 50 + Math.random() * 70, r: .5 + Math.random() * 1.4 }; };
    (function loop() {
      requestAnimationFrame(loop); if (!vis) return;
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < 3; i++) if (sp.length < (W < 700 ? 60 : 140)) sp.push(spawn());
      ctx.globalCompositeOperation = 'lighter';
      sp = sp.filter(s => {
        s.l++; s.vy += .09; s.vx *= .99; const px = s.x, py = s.y; s.x += s.vx; s.y += s.vy;
        const a = Math.max(0, 1 - s.l / s.m);
        ctx.strokeStyle = `rgba(255,${150 + a * 90 | 0},${60 * a | 0},${a})`; ctx.lineWidth = s.r;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(s.x, s.y); ctx.stroke();
        return a > 0 && s.y < H + 20;
      });
      ctx.globalCompositeOperation = 'source-over';
    })();
  }

  /* =======================================================
     Counters
  ======================================================= */
  const cio = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; cio.unobserve(en.target);
    const el = en.target, end = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0);
    if (reduce) return;
    const t1 = performance.now(), dur = 1800;
    (function step(now) { const p = Math.min(1, (now - t1) / dur), e = 1 - Math.pow(1 - p, 4); el.textContent = fmt(end * e, dec); if (p < 1) requestAnimationFrame(step); })(t1);
  }), { threshold: .5 });
  $$('[data-count]').forEach(c => cio.observe(c));

  render();

  /* =======================================================
     Preloader → intro → scroll choreography
  ======================================================= */
  function intro() {
    try { sessionStorage.setItem('sk-loaded', '1'); } catch (_) {}
    window.SK_INTRO = true;
    window.dispatchEvent(new Event('sk:intro'));
    if (!hasG || reduce) return;
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hero__h .ln>span', { yPercent: 115, rotate: 4, duration: 1.4, stagger: .1 })
      .from('.tagline .chip', { y: 20, opacity: 0, duration: 1, stagger: .06 }, 0.1)
      .from('.hero__p, .hero__cta, .hero__stats', { y: 30, opacity: 0, duration: 1.2, stagger: .1 }, .45)
      .from('.qq', { y: 60, opacity: 0, duration: 1.4 }, .5)
      .from('.hdr', { y: -40, opacity: 0, duration: 1.2 }, .3)
      .from('.hero__foot', { opacity: 0, duration: 1 }, .9);
  }
  const loader = $('.loader');
  if (root.classList.contains('no-loader') || reduce) { loader.remove(); intro(); }
  else {
    const n = $('[data-loader-n]'), bar = $('.loader__bar i'), t1 = performance.now(), dur = 1500;
    (function step(now) {
      const p = Math.min(1, (now - t1) / dur), e = 1 - Math.pow(1 - p, 3);
      n.textContent = Math.round(1538 * e).toLocaleString('en-US'); bar.style.width = e * 100 + '%';
      if (p < 1) return requestAnimationFrame(step);
      if (hasG) gsap.to(loader, { yPercent: -100, duration: 1, ease: 'expo.inOut', delay: .15, onStart: () => setTimeout(intro, 350), onComplete: () => loader.remove() });
      else { loader.remove(); intro(); }
    })(t1);
  }

  if (!hasG || reduce) { $$('.proc__list li').forEach(l => l.classList.add('is-on')); return; }
  gsap.registerPlugin(ScrollTrigger);

  // generic reveals
  const rvSel = '.head, .nums li, .scard__txt > *, .lab__copy > *, .lab__box, .proc__list li > div, .svc__list li, .case, .quotes figure, .seals span, .book, .faq__side > *, .acc details, .rfq__side > *, .rfq__form, .ftr__top > div, .boq__in > *';
  $$(rvSel).forEach(el => el.classList.add('rv'));
  ScrollTrigger.batch('.rv', { start: 'top 90%', once: true, onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 1.2, stagger: .08, ease: 'expo.out', overwrite: true }) });

  // manifesto words
  const mt = $('[data-words]');
  (function wrap(node) {
    Array.from(node.childNodes).forEach(c => {
      if (c.nodeType === 3) {
        const f = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) f.appendChild(document.createTextNode(' ')); else { const s = document.createElement('span'); s.className = 'w'; s.textContent = w; f.appendChild(s); } });
        c.replaceWith(f);
      } else if (c.nodeType === 1 && c.classList.contains('pill')) c.classList.add('w');
      else if (c.nodeType === 1) wrap(c);
    });
  })(mt);
  gsap.fromTo($$('.w', mt), { opacity: .14 }, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: mt, start: 'top 80%', end: 'bottom 45%', scrub: .6 } });

  // hero parallax out
  gsap.to('.hero__in', { yPercent: -12, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  const mm = gsap.matchMedia();
  mm.add('(min-width: 1101px)', () => {
    exST = ScrollTrigger.create({
      trigger: '.explorer', pin: '.explorer__pin', start: 'top top', end: () => '+=' + innerHeight * MAIN.length * .55, scrub: true,
      onUpdate: s => setEx(Math.min(MAIN.length - 1, Math.floor(s.progress * MAIN.length * .999)))
    });
    return () => { exST = null; };
  });
  mm.add('(min-width: 901px)', () => {
    const track = $('.ind__track');
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.ind', pin: '.ind__pin', start: 'top top', end: () => '+=' + dist(), scrub: .6, invalidateOnRefresh: true } });
    $$('.icard img').forEach(img => gsap.fromTo(img, { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: '.ind', start: 'top top', end: () => '+=' + dist(), scrub: true } }));
  });
  mm.add('(min-width: 861px)', () => {
    const cards = $$('.scard');
    cards.forEach((c, i) => {
      if (i === cards.length - 1) return;
      gsap.to(c, { scale: .9 + i * .02, filter: 'brightness(.55)', ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 150px', scrub: true } });
    });
    $$('.scard__img img').forEach(img => gsap.to(img, { scale: 1, ease: 'none', scrollTrigger: { trigger: img.closest('.scard'), start: 'top bottom', end: 'top 150px', scrub: true } }));
  });

  // process line
  const pl = $$('.proc__list li');
  gsap.to('.proc__line i', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.proc__body', start: 'top 65%', end: 'bottom 65%', scrub: .5, onUpdate: s => pl.forEach((l, i) => l.classList.toggle('is-on', s.progress >= i / (pl.length - 1) - .04)) } });

  // case parallax, footer word
  gsap.fromTo('.case__img img', { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.case', scrub: true } });
  gsap.from('.ftr__word', { yPercent: 40, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.ftr', start: 'top 90%', end: 'bottom bottom', scrub: true } });
  gsap.fromTo('.rfq__big span', { xPercent: i => i ? 20 : -20 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: '.rfq', start: 'top bottom', end: 'top top', scrub: true } });

  addEventListener('load', () => ScrollTrigger.refresh());
})();
