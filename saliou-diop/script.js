(() => {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const eur = n => '€' + Math.round(n).toLocaleString('en-US');
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------------- data ---------------- */
  const FIN = {
    oak:    { name: 'Natural Oak',    k: 1,    note: 'FSC solid oak, matt oil', tag: 'Standard', code: 'F-01' },
    walnut: { name: 'Smoked Walnut',  k: 1.15, note: 'American walnut veneer', tag: '+15%', code: 'F-02' },
    fabric: { name: 'Wool Felt',      k: 1.05, note: 'Acoustic wool upholstery', tag: '+5%', code: 'F-03' },
    powder: { name: 'Graphite Powder-coat', k: 0.95, note: 'Steel, textured RAL 7024', tag: '−5%', code: 'F-04' }
  };
  const CAT = {
    desk:   { name: 'Trestle Desk',          code: 'D-01', w: 160, h: 80,  price: 890,  sub: 'Solid trestle frame, shown with side chair', img: 'desk',   ar: 720 / 699 },
    bench:  { name: 'Fluted Executive Desk', code: 'D-02', w: 220, h: 90,  price: 2450, sub: 'Fluted modesty panel, cable drop',          img: 'fluted', ar: 637 / 258 },
    chair:  { name: 'Mesh Task Chair',       code: 'C-01', w: 62,  h: 62,  price: 420,  sub: 'Synchro tilt, lumbar pad, 5 casters',        img: 'chair',  ar: 458 / 720 },
    table:  { name: 'Plank Meeting Table',   code: 'T-01', w: 200, h: 90,  price: 2150, sub: 'Seats 6, shown with shell chairs',           img: 'table',  ar: 466 / 392 },
    lounge: { name: 'Soft Lounge Chair',     code: 'L-01', w: 86,  h: 86,  price: 780,  sub: 'Wool upholstery, shown with side table',     img: 'lounge', ar: 567 / 348, iw: 150 },
    sofa:   { name: 'Field Sofa',            code: 'L-02', w: 210, h: 90,  price: 1890, sub: 'Three seat, solid oak plinth',               img: 'sofa',   ar: 720 / 288 },
    store:  { name: 'Fluted Credenza',       code: 'S-01', w: 180, h: 45,  price: 1340, sub: 'Push-latch doors, oak top',                  img: 'store',  ar: 625 / 585 },
    booth:  { name: 'Quiet Booth',           code: 'B-01', w: 120, h: 120, price: 3900, sub: '1 person, 32 dB reduction',                  img: 'booth',  ar: 503 / 720 },
    plant:  { name: 'Planter Ø50',           code: 'P-01', w: 50,  h: 50,  price: 160,  sub: 'Ceramic pot, live plant',                    img: 'plant',  ar: 372 / 720 }
  };
  const photo = (k, cls = '') => CAT[k] ? `<img class="cut ${cls}" src="img/p-${CAT[k].img}.webp" alt="${CAT[k].name}" loading="lazy" decoding="async" draggable="false">` : '';
  const ACC = {
    arm:    { name: 'Dual Monitor Arm', code: 'A-01', price: 140, sub: 'Gas spring, clamp', w: 90, h: 40, fits: ['desk', 'bench'] },
    spine:  { name: 'Cable Spine',      code: 'A-02', price: 65,  sub: 'Floor-to-desk', w: 30, h: 70, fits: ['desk', 'bench', 'table'] },
    screen: { name: 'Felt Desk Screen', code: 'A-03', price: 190, sub: 'Acoustic divider', w: 140, h: 14, fits: ['desk', 'bench'] },
    lamp:   { name: 'Pivot Task Lamp',  code: 'A-04', price: 120, sub: 'LED, 3 temps', w: 50, h: 50, fits: ['desk', 'lounge', 'sofa'] },
    side:   { name: 'Disc Side Table',  code: 'A-05', price: 210, sub: 'Ø45 cm', w: 46, h: 46, fits: ['lounge', 'sofa', 'booth'] },
    hooks:  { name: 'Coat Rail',        code: 'A-06', price: 95,  sub: 'Wall-mounted, 6 hooks', w: 90, h: 12, fits: ['store', 'table'] }
  };
  const isPiece = k => !!CAT[k];
  const item = k => CAT[k] || ACC[k];
  let mat = store.get('sd-mat', 'oak'); if (!FIN[mat]) mat = 'oak';
  const unit = k => isPiece(k) ? Math.round(CAT[k].price * FIN[mat].k / 5) * 5 : ACC[k].price;

  /* ---------------- plan-view drawings ---------------- */
  function draw(type, w, h) {
    const hw = w / 2, hh = h / 2;
    switch (type) {
      case 'desk':
        return `<rect class="pc" x="${-hw}" y="${-hh}" width="${w}" height="${h}" rx="2"/>
          <rect class="ink-f" x="${-w * .2}" y="${-hh + 7}" width="${w * .4}" height="5" rx="2"/>
          <circle class="hole" cx="${hw - 13}" cy="${-hh + 12}" r="4"/>`;
      case 'bench':
        return `<rect class="pc" x="${-hw}" y="${-hh}" width="${w}" height="${hh - 2}" rx="2"/>
          <rect class="pc" x="${-hw}" y="2" width="${w}" height="${hh - 2}" rx="2"/>
          <rect class="ink-f" x="${-hw + 6}" y="-3" width="${w - 12}" height="6" rx="2"/>
          <rect class="ink-f" x="${-w * .18}" y="-15" width="${w * .36}" height="4" rx="2"/>
          <rect class="ink-f" x="${-w * .18}" y="11" width="${w * .36}" height="4" rx="2"/>`;
      case 'chair': {
        const s = w / 62;
        return `<g transform="scale(${s})"><rect class="pc" x="-23" y="-25" width="46" height="40" rx="10"/>
          <rect class="ink-f" x="-25" y="13" width="50" height="12" rx="6"/>
          <rect class="ink-f" x="-30" y="-14" width="6" height="24" rx="3"/>
          <rect class="ink-f" x="24" y="-14" width="6" height="24" rx="3"/></g>`;
      }
      case 'table':
        return `<rect class="pc" x="${-hw}" y="${-hh}" width="${w}" height="${h}" rx="${Math.min(hh, 46)}"/>
          <line class="thin" x1="${-hw + 40}" y1="0" x2="${hw - 40}" y2="0"/>
          <rect class="ink-f" x="-14" y="-6" width="28" height="12" rx="2"/>`;
      case 'lounge':
        return `<rect class="pc" x="${-hw}" y="${-hh}" width="${w}" height="${h}" rx="14"/>
          <rect class="cush" x="${-hw + 14}" y="${-hh + 5}" width="${w - 28}" height="${h - 26}" rx="9"/>`;
      case 'sofa': {
        const iw = w - 28, cw = (iw - 6) / 3;
        let c = '';
        for (let i = 0; i < 3; i++) c += `<rect class="cush" x="${-hw + 14 + i * (cw + 3)}" y="${-hh + 5}" width="${cw}" height="${h - 26}" rx="7"/>`;
        return `<rect class="pc" x="${-hw}" y="${-hh}" width="${w}" height="${h}" rx="14"/>${c}`;
      }
      case 'store': {
        const n = Math.max(2, Math.round(w / 42));
        let l = '';
        for (let i = 1; i < n; i++) l += `<line class="thin" x1="${-hw + i * w / n}" y1="${-hh}" x2="${-hw + i * w / n}" y2="${hh}"/>`;
        return `<rect class="pc" x="${-hw}" y="${-hh}" width="${w}" height="${h}" rx="1"/>${l}
          <line class="thin" x1="${-hw}" y1="${hh - 6}" x2="${hw}" y2="${hh - 6}"/>`;
      }
      case 'booth':
        return `<rect class="shell" x="${-hw}" y="${-hh}" width="${w}" height="${h}" rx="4"/>
          <rect fill="#fff" x="${-hw + 7}" y="${-hh + 7}" width="${w - 14}" height="${h - 14}"/>
          <line class="glass" x1="${-hw + 4}" y1="${-hh + 3}" x2="${hw - 4}" y2="${-hh + 3}"/>
          <rect class="pc" x="${-hw + 12}" y="${hh - 46}" width="${w - 24}" height="34" rx="6"/>
          <rect class="pc" x="${-hw + 22}" y="${-hh + 16}" width="${w - 44}" height="26" rx="2"/>`;
      case 'plant': {
        const r = w / 2;
        let lv = '';
        for (let i = 0; i < 7; i++) lv += `<ellipse class="leaf" cx="0" cy="${-r * .45}" rx="${r * .22}" ry="${r * .48}" transform="rotate(${i * 51.4})"/>`;
        return `<circle class="pot" r="${r}"/>${lv}<circle class="ink-f" r="${r * .12}"/>`;
      }
      case 'reception':
        return `<path class="pc" d="M${-hw} ${-hh} H${hw} V${hh} H${hw - 56} V${-hh + 56} H${-hw} Z"/>
          <path class="thin" d="M${-hw} ${-hh + 16} H${hw - 16} V${hh}"/>
          <rect class="ink-f" x="-30" y="${-hh + 26}" width="60" height="5" rx="2"/>`;
      case 'counter':
        return `<rect class="pc" x="${-hw}" y="${-hh}" width="${w}" height="${h}" rx="3"/>
          <rect class="ink-f" x="${-hw}" y="${-hh}" width="${w}" height="10" rx="2"/>
          <line class="thin" x1="${-hw + 10}" y1="${hh - 10}" x2="${hw - 10}" y2="${hh - 10}"/>`;
      case 'slats': {
        let sl = ''; const n = Math.floor(w / 26);
        for (let i = 0; i < n; i++) sl += `<rect class="pc" x="${-hw + i * 26}" y="${-hh}" width="14" height="${h}"/>`;
        return sl;
      }
      case 'coffee':
        return `<circle class="pc" r="${w / 2}"/><circle class="thin" r="${w / 2 - 8}"/>`;
      /* accessories (icons only) */
      case 'arm':
        return `<rect class="ink-f" x="-6" y="-6" width="12" height="12" rx="2"/>
          <path d="M0 0 L-28 -6 M0 0 L28 -6" stroke="#1f2021" stroke-width="3" fill="none" stroke-linecap="round"/>
          <rect class="pc" x="-45" y="-16" width="34" height="6" rx="2"/><rect class="pc" x="11" y="-16" width="34" height="6" rx="2"/>`;
      case 'spine': {
        let v = '';
        for (let i = 0; i < 6; i++) v += `<rect class="pc" x="-9" y="${-35 + i * 12}" width="18" height="10" rx="3"/>`;
        return v;
      }
      case 'screen':
        return `<rect class="pc" x="${-hw}" y="${-hh}" width="${w}" height="${h}" rx="3"/><line class="thin" x1="${-hw + 6}" y1="0" x2="${hw - 6}" y2="0"/>`;
      case 'lamp':
        return `<circle class="pc" r="12"/><path d="M0 0 L18 -18" stroke="#1f2021" stroke-width="3"/><circle class="ink-f" cx="20" cy="-20" r="8"/><circle fill="#ff5a1f" cx="20" cy="-20" r="3"/>`;
      case 'side':
        return `<circle class="pc" r="${w / 2}"/><circle class="thin" r="${w / 2 - 6}"/>`;
      case 'hooks': {
        let hk = '';
        for (let i = 0; i < 6; i++) hk += `<circle class="ink-f" cx="${-37 + i * 14.8}" cy="0" r="3"/>`;
        return `<rect class="pc" x="${-hw}" y="${-hh}" width="${w}" height="${h}" rx="3"/>${hk}`;
      }
    }
    return '';
  }
  const icon = (type, pad = 8, w, h) => {
    const d = item(type) || {}; w = w || d.w; h = h || d.h;
    const s = Math.max(w, h);
    return `<svg viewBox="${-s / 2 - pad} ${-h / 2 - pad - (s - h) / 4} ${s + pad * 2} ${h + pad * 2 + (s - h) / 2}" aria-hidden="true"><g>${draw(type, w, h)}</g></svg>`;
  };
  const pieceIcon = (type) => {
    const d = item(type);
    const pad = 6, w = d.w, h = d.h;
    return `<svg viewBox="${-w / 2 - pad} ${-h / 2 - pad} ${w + pad * 2} ${h + pad * 2}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><g>${draw(type, w, h)}</g></svg>`;
  };

  /* ---------------- material switching ---------------- */
  const root = document.documentElement;
  const matSvg = k => `<img class="macro" src="img/mat-${k}.jpg" alt="" loading="lazy" decoding="async">`;
  function setMat(k, fromUser) {
    if (!FIN[k]) return;
    mat = k; store.set('sd-mat', k);
    root.dataset.mat = k;
    root.style.setProperty('--mat', `url(#m-${k})`);
    $$('.fin-name').forEach(e => e.textContent = FIN[k].name);
    const bf = $('#bFinish'); if (bf) bf.textContent = 'FINISH: ' + FIN[k].name.toUpperCase();
    $$('[data-mat-btn]').forEach(b => {
      const on = b.dataset.matBtn === k;
      b.setAttribute('aria-checked', on); b.classList.toggle('on', on);
    });
    renderSchedule(); updateTally(); renderCart(); updateBuildValue();
    if (fromUser) {
      const f = document.createElement('div'); f.className = 'swap-flash'; document.body.append(f);
      setTimeout(() => f.remove(), 800);
      if (hasGsap && !reduce) {
        gsap.fromTo('.pc', { opacity: .35 }, { opacity: 1, duration: .5, stagger: { each: .003, from: 'random' }, overwrite: true, clearProps: 'opacity' });
      }
      toast(`Finish → ${FIN[k].name} · applied to every piece`);
    }
  }
  function buildStrip() {
    const strip = $('#strip');
    Object.entries(FIN).forEach(([k, f]) => {
      const b = document.createElement('button');
      b.className = 'sw'; b.setAttribute('role', 'radio'); b.dataset.matBtn = k;
      b.setAttribute('aria-label', f.name);
      b.innerHTML = matSvg(k) + `<span>${f.name.split(' ')[1] ? f.name.split(' ').slice(-1)[0] : f.name}</span>`;
      b.addEventListener('click', () => setMat(k, true));
      strip.append(b);
    });
    const cards = $('#matCards');
    Object.entries(FIN).forEach(([k, f]) => {
      const b = document.createElement('button');
      b.className = 'mat-card rv'; b.dataset.matBtn = k; b.setAttribute('role', 'radio');
      b.innerHTML = `<span class="mc-ph"><img src="img/mat-${k}.jpg" alt="${f.name} close-up" loading="lazy" decoding="async"><i class="mono">${f.code} · MACRO ×4</i></span>
        <div class="mc-b"><span>${f.note}</span><b>${f.name}</b><em>${f.tag}</em></div>`;
      b.addEventListener('click', () => setMat(k, true));
      cards.append(b);
    });
    const dsw = $('#dSw');
    Object.entries(FIN).forEach(([k, f]) => {
      const b = document.createElement('button');
      b.dataset.matBtn = k; b.setAttribute('role', 'radio');
      b.innerHTML = matSvg(k) + `<span>${f.name.split(' ').slice(-1)[0]}</span>`;
      b.addEventListener('click', () => setMat(k, true));
      dsw.append(b);
    });
    // show strip after hero
    const hero = $('#hero');
    new IntersectionObserver(([e]) => strip.classList.toggle('show', !e.isIntersecting), { threshold: .15 }).observe(hero);
  }

  /* ---------------- main floor plan ---------------- */
  const plan = $('#fplan');
  const ZONES = [
    { name: 'RECEPTION', sub: '42 m² · arrival', floor: [0, 900, 700, 600], label: [320, 1262],
      items: [['slats', 360, 935, 0, 560, 34], ['counter', 360, 1095, 0, 320, 90], ['chair', 300, 1010, 180], ['chair', 420, 1010, 180],
        ['plant', 600, 1040, 0], ['lounge', 110, 1250, 90], ['lounge', 110, 1380, 90], ['coffee', 230, 1315, 0, 80, 80], ['plant', 640, 1440, 0]],
      dims: [[0, 1600, 700, 1600, '7.00 m', 'h'], [-90, 900, -90, 1500, '6.00 m', 'v']] },
    { name: 'OPEN-PLAN DESKS', sub: '153 m² · 22 seats', floor: [0, 0, 1700, 900], label: [40, 70],
      items: (() => {
        const a = [];
        [220, 430, 640, 850, 1060].forEach(x => [270, 650].forEach(y => {
          a.push(['bench', x, y, 0]); a.push(['chair', x, y - 108, 180]); a.push(['chair', x, y + 108, 0]);
        }));
        a.push(['table', 1420, 440, 90, 280, 120]);
        [340, 540].forEach(y => { a.push(['chair', 1312, y, 90]); a.push(['chair', 1528, y, -90]); });
        a.push(['store', 1650, 200, 90, 160, 45], ['store', 1650, 760, 90, 160, 45], ['plant', 1560, 70, 0], ['plant', 1240, 840, 0]);
        return a;
      })(),
      dims: [[0, -95, 1700, -95, '17.00 m', 'h']] },
    { name: 'BOARDROOM', sub: '56 m² · 10 seats', floor: [1700, 0, 700, 800], label: [1740, 70],
      items: (() => {
        const a = [['table', 2050, 400, 90, 400, 140]];
        [255, 355, 455, 555].forEach(y => { a.push(['chair', 1942, y, 90]); a.push(['chair', 2158, y, -90]); });
        a.push(['screen', 2050, 30, 0, 220, 16], ['chair', 2050, 165, 180], ['chair', 2050, 635, 0], ['store', 2370, 400, 90, 220, 45], ['plant', 1770, 740, 0], ['plant', 2340, 740, 0]);
        return a;
      })(),
      dims: [[2495, 0, 2495, 800, '8.00 m', 'v'], [1700, -95, 2400, -95, '7.00 m', 'h']] },
    { name: 'QUIET NOOK', sub: '49 m² · focus', floor: [1700, 800, 700, 700], label: [1740, 870],
      items: [['booth', 2300, 930, 0], ['lounge', 1880, 1170, 90], ['lounge', 2100, 1170, -90], ['coffee', 1990, 1170, 0, 56, 56],
        ['sofa', 2050, 1430, 0], ['plant', 1770, 1440, 0], ['store', 2375, 1220, 90, 160, 45], ['lamp', 1800, 1050, 0, 50, 50]],
      dims: [[2495, 800, 2495, 1500, '7.00 m', 'v'], [1700, 1600, 2400, 1600, '7.00 m', 'h']] }
  ];
  // value of each zone (for build meter)
  const PLANP = { bench: 1290, counter: 2600, slats: 1400, screen: 0, coffee: 210, lamp: 120 };
  const zoneVal = z => z.items.reduce((s, it) => s + (PLANP[it[0]] || (CAT[it[0]] ? CAT[it[0]].price : 0)), 0);
  const ROOMS = [
    { img: 'reception', alt: 'Reception with a backlit stone counter, timber slat walls and planting', cap: 'Reception', note: 'Arrival counter · timber slats · planting' },
    { img: 'openplan', alt: 'Bright open-plan office with long rows of desks and task chairs', cap: 'Open-plan desks', note: 'Bench rows · task seating · daylight' },
    { img: 'boardroom', alt: 'Boardroom with a long wooden table, leather chairs and wall screens', cap: 'Boardroom', note: 'Plank table · 10 seats · AV wall' },
    { img: 'nook', alt: 'Quiet lounge with soft armchairs, a sofa, floor lamp and plants', cap: 'Quiet nook', note: 'Lounge pair · sofa · soft light' }
  ];
  // viewBox focused on each zone (same aspect as the full sheet)
  const FULL_VB = [-170, -170, 2740, 1860];
  const zoneVB = z => {
    const [fx, fy, fw, fh] = z.floor; const pad = 150, ar = FULL_VB[2] / FULL_VB[3];
    let w = fw + pad * 2, h = fh + pad * 2;
    if (w / h > ar) h = w / ar; else w = h * ar;
    return [fx + fw / 2 - w / 2, fy + fh / 2 - h / 2, w, h].map(Math.round).join(' ');
  };
  const zoneCount = z => z.items.length;

  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.append(e);
    return e;
  }
  function dim(g, x1, y1, x2, y2, label, dir) {
    const dg = el('g', { class: 'dim' }, g);
    const ext = 50;
    if (dir === 'h') {
      el('line', { class: 'dext', x1, y1: y1 - ext, x2: x1, y2: y1 + ext * .6 }, dg);
      el('line', { class: 'dext', x1: x2, y1: y1 - ext, x2, y2: y1 + ext * .6 }, dg);
    } else {
      el('line', { class: 'dext', x1: x1 - ext * .6, y1, x2: x1 + ext, y2: y1 }, dg);
      el('line', { class: 'dext', x1: x1 - ext * .6, y1: y2, x2: x1 + ext, y2 }, dg);
    }
    el('line', { class: 'dline', x1, y1, x2, y2, pathLength: 1 }, dg);
    el('line', { class: 'dtick', x1: x1 - 18, y1: y1 + 18, x2: x1 + 18, y2: y1 - 18 }, dg);
    el('line', { class: 'dtick', x1: x2 - 18, y1: y2 + 18, x2: x2 + 18, y2: y2 - 18 }, dg);
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    const tg = el('g', { class: 'dtg', transform: `translate(${mx} ${my})${dir === 'v' ? ' rotate(-90)' : ''}` }, dg);
    el('rect', { class: 'dbg', x: -95, y: -26, width: 190, height: 52 }, tg);
    const t = el('text', { class: 'dtx', x: 0, y: 2 }, tg); t.textContent = label;
  }
  function buildPlan() {
    if (!plan) return;
    const shell = el('g', { class: 'shell-g' }, plan);
    el('rect', { x: 0, y: 0, width: 2400, height: 1500, fill: '#fbfbfa' }, shell);
    const floors = el('g', {}, plan);
    // walls
    const walls = el('g', {}, plan);
    const W = (d, c) => el('path', { d, class: c + ' wall-draw', pathLength: 1 }, walls);
    W('M460 1500 H2400 V0 H0 V1500 H300', 'wall-d');
    W('M0 900 H520', 'part-d');
    W('M1700 0 V640', 'glass-d');
    W('M1700 760 V1000 M1700 1130 V1500', 'part-d');
    W('M1700 800 H2400', 'part-d');
    const deco = el('g', { class: 'deco' }, plan);
    [[150, 550], [700, 1100], [1250, 1600], [1850, 2250]].forEach(([a, b]) => el('rect', { class: 'window', x: a, y: -8, width: b - a, height: 16 }, deco));
    [[200, 700]].forEach(([a, b]) => el('rect', { class: 'window', x: -8, y: a, width: 16, height: b - a }, deco));
    [[1000, 1400]].forEach(([a, b]) => el('rect', { class: 'window', x: 2392, y: a, width: 16, height: b - a }, deco));
    el('path', { class: 'door', d: 'M300 1500 V1340 A160 160 0 0 1 460 1500' }, deco);
    el('path', { class: 'door', d: 'M1700 640 H1820 A120 120 0 0 1 1700 760' }, deco);
    el('path', { class: 'door', d: 'M1700 1000 H1830 A130 130 0 0 1 1700 1130' }, deco);
    [[850, 450], [850, 1200], [1260, 1200]].forEach(([x, y]) => el('rect', { class: 'col', x: x - 20, y: y - 20, width: 40, height: 40 }, deco));
    const ct = el('text', { class: 'circ', x: 1200, y: 1340, 'text-anchor': 'middle' }, deco); ct.textContent = 'CIRCULATION';
    const ent = el('text', { class: 'circ', x: 380, y: 1470, 'text-anchor': 'middle' }, deco); ent.textContent = 'ENTRY ↑';
    // north arrow
    const n = el('g', { transform: 'translate(2470 1640)' }, deco);
    el('path', { class: 'north', d: 'M0 -40 L22 30 L0 18 L-22 30 Z' }, n);
    const nt = el('text', { class: 'ntx', x: 0, y: -52, 'text-anchor': 'middle' }, n); nt.textContent = 'N';

    ZONES.forEach((z, i) => {
      const [fx, fy, fw, fh] = z.floor;
      el('rect', { class: `zfloor z${i}`, 'data-z': i, x: fx + 10, y: fy + 10, width: fw - 20, height: fh - 20 }, floors);
      const g = el('g', { class: 'zone', 'data-z': i }, plan);
      const lab = el('g', { class: 'zl' }, g);
      const t = el('text', { class: 'zlabel', x: z.label[0], y: z.label[1] }, lab); t.textContent = z.name;
      const s = el('text', { class: 'zsub', x: z.label[0], y: z.label[1] + 38 }, lab); s.textContent = z.sub;
      const fg = el('g', { class: 'furn' }, g);
      z.items.forEach(([type, x, y, rot, w, h]) => {
        const d = CAT[type] || ACC[type] || {};
        w = w || d.w; h = h || d.h;
        const pw = el('g', { class: 'pw' }, fg);
        const inner = el('g', { transform: `translate(${x} ${y}) rotate(${rot || 0})` }, pw);
        inner.innerHTML = draw(type, w, h);
      });
      const dg = el('g', { class: 'dims' }, g);
      z.dims.forEach(d => dim(dg, ...d));
    });
    // photographed rooms (one per zone) sit in a layer over the drawing
    const stage = $('#rooms');
    stage.innerHTML = ROOMS.map((r, i) => `<figure class="room" data-z="${i}">
        <img src="img/room-${r.img}.jpg" alt="${r.alt}" loading="${i ? 'lazy' : 'eager'}" decoding="async">
        <figcaption><span class="mono">0${i + 1} / 04 · As built</span><b>${r.cap}</b><small class="mono">${r.note}</small></figcaption>
      </figure>`).join('');
    // mini-map: the concept plan stays visible while a room photo is up
    const mm = $('#minimap');
    mm.innerHTML = `<svg viewBox="-40 -40 2480 1580" aria-hidden="true"><rect x="0" y="0" width="2400" height="1500" class="mm-shell"/>
      ${ZONES.map((z, i) => `<rect class="mm-z" data-z="${i}" x="${z.floor[0] + 20}" y="${z.floor[1] + 20}" width="${z.floor[2] - 40}" height="${z.floor[3] - 40}"/>`).join('')}</svg>
      <span class="mono">Concept plan</span>`;
  }

  let buildStep = 0;
  const stepVal = [0];
  const stepCnt = [0];
  ZONES.forEach((z, i) => { stepVal[i + 1] = stepVal[i] + zoneVal(z); stepCnt[i + 1] = stepCnt[i] + zoneCount(z); });
  function setStep(s) {
    buildStep = s;
    $$('#steps li').forEach((li, i) => { li.classList.toggle('on', i === s); li.classList.toggle('done', i < s); });
    $('#bCount').textContent = stepCnt[s];
    $$('#minimap .mm-z').forEach((r, i) => { r.classList.toggle('on', i === s - 1); r.classList.toggle('done', i < s - 1); });
    updateBuildValue();
  }
  let photoMode = false;
  function setMode(p) {
    if (p === photoMode) return;
    photoMode = p;
    const m = $('#bMode'); if (m) m.innerHTML = p ? '<i class="dot"></i>Photographed room' : 'Concept layer · 1:50';
    $('.plan-paper').classList.toggle('is-photo', p);
  }
  function updateBuildValue() {
    const v = $('#bValue'); if (v) v.textContent = eur(stepVal[buildStep] * FIN[mat].k);
  }

  function animatePlan() {
    const showAll = () => {
      $$('.wall-draw, .dline', plan).forEach(p => { p.style.strokeDasharray = 'none'; });
      $('.plan-paper').classList.add('static');
      setStep(4);
    };
    if (!hasGsap || reduce) { showAll(); return; }
    gsap.registerPlugin(ScrollTrigger);
    gsap.set('.wall-draw, .dline', { strokeDasharray: 1, strokeDashoffset: 1 });
    gsap.set('.room', { autoAlpha: 0 });
    gsap.set('.room img', { scale: 1.1 });
    gsap.set('#minimap', { autoAlpha: 0, y: 10 });
    const tl = gsap.timeline({ defaults: { ease: 'none' } });
    tl.to('.wall-draw', { strokeDashoffset: 0, duration: 1.2, stagger: .12 })
      .from('#fplan .deco > *', { opacity: 0, duration: .4, stagger: .02 }, '-=.4');
    const labels = [0];
    const photoSpans = [];
    ZONES.forEach((z, i) => {
      const sel = `.zone[data-z="${i}"]`;
      const L = 'z' + i;
      tl.addLabel(L, '+=.2');
      labels.push(tl.duration());
      // leave the previous room photo, return to the drawing, pan to this zone
      if (i > 0) {
        tl.to(`.room[data-z="${i - 1}"]`, { autoAlpha: 0, duration: .45 }, L)
          .to('#fplan', { opacity: 1, duration: .45 }, L)
          .to('#minimap', { autoAlpha: 0, y: 10, duration: .3 }, L);
      }
      tl.to('#fplan', { attr: { viewBox: zoneVB(z) }, duration: .7, ease: 'power2.inOut' }, L + (i > 0 ? '+=.2' : ''));
      tl.from(`.zfloor[data-z="${i}"]`, { opacity: 0, duration: .3 }, '-=.2')
        .from(`${sel} .zl`, { opacity: 0, y: 20, duration: .3 }, '<')
        .from(`${sel} .pw`, { opacity: 0, scale: 1.6, transformOrigin: '50% 50%', ease: 'back.out(2.4)', duration: .45, stagger: { each: .02, from: 'random' } }, '<+=.1')
        .to(`${sel} .dline`, { strokeDashoffset: 0, duration: .45 }, '-=.15')
        .from(`${sel} .dext, ${sel} .dtick`, { opacity: 0, duration: .2 }, '<')
        .from(`${sel} .dtg`, { opacity: 0, scale: .6, transformOrigin: '50% 50%', duration: .25, ease: 'back.out(3)' }, '-=.15')
        .to({}, { duration: .35 });
      // crossfade the line drawing into the photographed room with the same layout
      const ps = tl.duration();
      tl.to(`.room[data-z="${i}"]`, { autoAlpha: 1, duration: .7, ease: 'power1.inOut' }, ps)
        .to(`.room[data-z="${i}"] img`, { scale: 1, duration: 1.6, ease: 'power1.out' }, ps)
        .to('#fplan', { opacity: 0, duration: .7, ease: 'power1.inOut' }, ps)
        .to('#minimap', { autoAlpha: 1, y: 0, duration: .4 }, ps + .3)
        .fromTo(`.room[data-z="${i}"] figcaption`, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .4 }, ps + .35)
        .to({}, { duration: .9 });
      photoSpans.push([ps + .35, tl.duration()]);
    });
    // finale: back to the whole furnished plan
    tl.addLabel('end', '+=.1')
      .to('.room[data-z="3"]', { autoAlpha: 0, duration: .45 }, 'end')
      .to('#fplan', { opacity: 1, duration: .45 }, 'end')
      .to('#minimap', { autoAlpha: 0, duration: .3 }, 'end')
      .to('#fplan', { attr: { viewBox: FULL_VB.join(' ') }, duration: .8, ease: 'power2.inOut' }, 'end+=.15')
      .to({}, { duration: .6 });
    const total = tl.duration();
    ScrollTrigger.create({
      trigger: '.build', start: 'top top', end: () => '+=' + Math.round(innerHeight * 6),
      pin: '.build-pin', scrub: .7, animation: tl, anticipatePin: 1,
      onUpdate: self => {
        const t = self.progress * total;
        let s = 0; labels.forEach((l, i) => { if (t >= l - .05 && i > 0) s = i; });
        if (s !== buildStep) setStep(s);
        setMode(photoSpans.some(([a, b]) => t >= a && t <= b));
      }
    });
    // clickable steps
    $$('#steps li').forEach((li, i) => {
      li.style.cursor = 'pointer';
      li.addEventListener('click', () => {
        const st = ScrollTrigger.getAll().find(s => s.pin && s.trigger === $('.build'));
        if (!st) return;
        const p = i === 0 ? 0.02 : Math.min(1, (photoSpans[i - 1][0] + .4) / total);
        window.scrollTo({ top: st.start + (st.end - st.start) * p, behavior: 'smooth' });
      });
    });
  }

  /* ---------------- schedule ---------------- */
  function renderSchedule() {
    const wrap = $('#schedRows'); if (!wrap) return;
    wrap.innerHTML = Object.entries(CAT).map(([k, c]) => `
      <div class="tr" role="row">
        <span class="ic" role="cell">${photo(k)}</span>
        <span class="code" role="cell">${c.code}</span>
        <span class="nm" role="cell"><b>${c.name}</b><small>${c.sub}</small></span>
        <span class="fp" role="cell">${c.w} × ${c.h} cm</span>
        <span class="fn" role="cell"><i style="background:url(img/mat-${mat}.jpg) center/cover"></i>${FIN[mat].name}</span>
        <span class="pr" role="cell">${eur(unit(k))}</span>
        <span class="ad" role="cell"><button class="add" data-add="${k}" aria-label="Add ${c.name} to quote">+ Add</button></span>
      </div>`).join('');
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add]');
    if (!b) return;
    addCart(b.dataset.add, 1);
    b.classList.add('ok'); b.textContent = '✓ Added';
    setTimeout(() => { b.classList.remove('ok'); b.textContent = '+ Add'; }, 1400);
  });

  /* ---------------- planner ---------------- */
  const pl = $('#pl'), plItems = $('#plItems');
  const ROOM = { w: 800, h: 500 };
  const PAL = ['desk', 'bench', 'chair', 'table', 'lounge', 'sofa', 'store', 'booth', 'plant'];
  let items = [], sel = null, uid = 0;
  const footprint = it => { const c = CAT[it.type]; return it.rot % 180 ? [c.h, c.w] : [c.w, c.h]; };
  const snap = v => Math.round(v / 10) * 10;
  function clampIt(it) {
    const [w, h] = footprint(it);
    it.x = Math.max(w / 2, Math.min(ROOM.w - w / 2, it.x));
    it.y = Math.max(h / 2, Math.min(ROOM.h - h / 2, it.y));
  }
  function svgPt(e) {
    const p = pl.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
    return p.matrixTransform(pl.getScreenCTM().inverse());
  }
  // each piece = its true footprint on the grid + a photographed cut-out standing in it
  function place(it) {
    const c = CAT[it.type], [fw, fh] = footprint(it);
    const iw = c.iw || c.w, ih = iw / c.ar;
    it.el.setAttribute('transform', `translate(${it.x} ${it.y})`);
    const fp = it.el.querySelector('.fp');
    fp.setAttribute('x', -fw / 2); fp.setAttribute('y', -fh / 2); fp.setAttribute('width', fw); fp.setAttribute('height', fh);
    const sh = it.el.querySelector('.sh');
    sh.setAttribute('cy', fh / 2 - 3); sh.setAttribute('rx', iw * .42); sh.setAttribute('ry', Math.max(6, iw * .06));
    const im = it.el.querySelector('image');
    im.setAttribute('x', -iw / 2); im.setAttribute('y', fh / 2 - ih); im.setAttribute('width', iw); im.setAttribute('height', ih);
  }
  function zsort() {
    items.slice().sort((a, b) => (a.y + footprint(a)[1] / 2) - (b.y + footprint(b)[1] / 2)).forEach(i => plItems.append(i.el));
  }
  function addItem(type, x, y, rot = 0, silent) {
    const it = { id: ++uid, type, x: snap(x), y: snap(y), rot };
    clampIt(it);
    const c = CAT[type];
    const g = el('g', { class: 'pl-item pop', 'data-id': it.id, tabindex: 0, role: 'button', 'aria-label': c.name }, plItems);
    g.innerHTML = `<rect class="fp"/><ellipse class="sh" cx="0"/><image href="img/p-${c.img}.webp" preserveAspectRatio="xMidYMax meet"/>`;
    it.el = g; items.push(it); place(it); zsort();
    if (!silent) { select(it); flashRow(type); }
    updateTally(); hint();
    return it;
  }
  function select(it) {
    sel = it;
    items.forEach(i => i.el.classList.toggle('sel', i === it));
    ['#tRot', '#tDup', '#tDel'].forEach(s => $(s).disabled = !it);
  }
  function removeItem(it) {
    if (!it) return;
    it.el.remove(); items = items.filter(i => i !== it);
    select(null); updateTally(); hint();
  }
  function rotateItem(it) { if (!it) return; it.rot = (it.rot + 90) % 360; clampIt(it); place(it); zsort(); checkClash(); }
  function checkClash() {
    const box = it => { const [w, h] = footprint(it); return [it.x - w / 2, it.y - h / 2, it.x + w / 2, it.y + h / 2]; };
    items.forEach(i => i.el.classList.remove('clash'));
    for (let a = 0; a < items.length; a++) for (let b = a + 1; b < items.length; b++) {
      const A = box(items[a]), B = box(items[b]);
      if (A[0] < B[2] - 2 && A[2] > B[0] + 2 && A[1] < B[3] - 2 && A[3] > B[1] + 2) { items[a].el.classList.add('clash'); items[b].el.classList.add('clash'); }
    }
  }
  function hint() { $('#plHint').classList.toggle('hide', items.length > 0); }
  function flashRow(type) {
    requestAnimationFrame(() => { const r = $(`#tList li[data-k="${type}"]`); if (r) { r.classList.remove('flash'); void r.offsetWidth; r.classList.add('flash'); } });
  }
  function counts() { const c = {}; items.forEach(i => c[i.type] = (c[i.type] || 0) + 1); return c; }
  function updateTally() {
    if (!pl) return;
    checkClash();
    const c = counts();
    const keys = Object.keys(c);
    const n = items.length;
    $('#tItems').textContent = n + (n === 1 ? ' item' : ' items');
    $('#tList').innerHTML = keys.length ? keys.map(k => `<li data-k="${k}"><span class="q">${c[k]}×</span><span>${CAT[k].name}</span><span class="p">${eur(unit(k) * c[k])}</span></li>`).join('')
      : '<li class="empty">Nothing placed yet.</li>';
    const foot = items.reduce((s, i) => s + CAT[i.type].w * CAT[i.type].h, 0) / 10000;
    $('#tFoot').textContent = foot.toFixed(1) + ' m²';
    $('#tUse').textContent = Math.round(foot / 40 * 100) + '%';
    const tot = keys.reduce((s, k) => s + unit(k) * c[k], 0);
    const tt = $('#tTotal');
    const from = +(tt.dataset.v || 0);
    tt.dataset.v = tot;
    if (hasGsap && !reduce) { const o = { v: from }; gsap.to(o, { v: tot, duration: .5, ease: 'power2.out', onUpdate: () => tt.textContent = eur(o.v) }); }
    else tt.textContent = eur(tot);
  }
  function buildPlanner() {
    if (!pl) return;
    const tray = $('#tray');
    PAL.forEach(k => {
      const c = CAT[k];
      const b = document.createElement('button');
      b.className = 'pal'; b.type = 'button'; b.dataset.k = k;
      b.innerHTML = `<span class="pal-ph">${photo(k)}</span><span><b>${c.name}</b><small>${c.w}×${c.h} · ${eur(unit(k))}</small></span>`;
      tray.append(b);
    });
    // palette drag
    let pd = null;
    tray.addEventListener('pointerdown', e => {
      const b = e.target.closest('.pal'); if (!b) return;
      e.preventDefault();
      pd = { k: b.dataset.k, x: e.clientX, y: e.clientY, ghost: null, id: e.pointerId, src: b };
      b.setPointerCapture(e.pointerId);
    });
    tray.addEventListener('pointermove', e => {
      if (!pd || e.pointerId !== pd.id) return;
      if (!pd.ghost && Math.hypot(e.clientX - pd.x, e.clientY - pd.y) > 6) {
        const c = CAT[pd.k];
        const sc = pl.getBoundingClientRect().width / 920;
        const g = document.createElement('div'); g.className = 'ghost';
        const iw = (c.iw || c.w) * sc;
        g.style.width = iw + 'px'; g.style.height = iw / c.ar + 'px';
        g.style.transform = `translate(-50%, calc(-100% + ${c.h * sc / 2}px))`;
        g.innerHTML = photo(pd.k);
        document.body.append(g); pd.ghost = g;
      }
      if (pd.ghost) { pd.ghost.style.left = e.clientX + 'px'; pd.ghost.style.top = e.clientY + 'px'; }
    });
    const endPal = e => {
      if (!pd || e.pointerId !== pd.id) return;
      if (pd.ghost) {
        pd.ghost.remove();
        const r = pl.getBoundingClientRect();
        if (e.type === 'pointerup' && e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom) {
          const p = svgPt(e); addItem(pd.k, p.x, p.y);
        }
      } else if (e.type === 'pointerup') {
        const n = items.length;
        addItem(pd.k, 400 + ((n % 5) - 2) * 60, 250 + ((Math.floor(n / 5) % 3) - 1) * 70);
      }
      pd = null;
    };
    tray.addEventListener('pointerup', endPal);
    tray.addEventListener('pointercancel', endPal);
    tray.addEventListener('keydown', e => {
      const b = e.target.closest('.pal');
      if (b && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); addItem(b.dataset.k, 400, 250); }
    });

    // move items
    let mv = null;
    pl.addEventListener('pointerdown', e => {
      const g = e.target.closest('.pl-item');
      if (!g) { select(null); return; }
      const it = items.find(i => i.el === g);
      select(it);
      const p = svgPt(e);
      mv = { it, dx: p.x - it.x, dy: p.y - it.y, id: e.pointerId };
      g.classList.add('drag'); g.classList.remove('pop');
      pl.setPointerCapture(e.pointerId);
      plItems.append(g); // bring to front
    });
    pl.addEventListener('pointermove', e => {
      if (!mv || e.pointerId !== mv.id) return;
      const p = svgPt(e);
      mv.it.x = snap(p.x - mv.dx); mv.it.y = snap(p.y - mv.dy);
      clampIt(mv.it); place(mv.it); checkClash();
    });
    const endMv = () => { if (mv) { mv.it.el.classList.remove('drag'); mv = null; zsort(); } };
    pl.addEventListener('pointerup', endMv);
    pl.addEventListener('pointercancel', endMv);
    pl.addEventListener('dblclick', e => { const g = e.target.closest('.pl-item'); if (g) rotateItem(items.find(i => i.el === g)); });

    $('#tRot').addEventListener('click', () => rotateItem(sel));
    $('#tDel').addEventListener('click', () => removeItem(sel));
    $('#tDup').addEventListener('click', () => { if (sel) { const n = addItem(sel.type, sel.x + 30, sel.y + 30, sel.rot); clampIt(n); place(n); } });
    $('#tClear').addEventListener('click', () => { items.forEach(i => i.el.remove()); items = []; select(null); updateTally(); hint(); });
    document.addEventListener('keydown', e => {
      if (!sel || /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
      if (!pl.closest('section').contains(document.activeElement) && document.activeElement !== document.body) return;
      const k = e.key.toLowerCase();
      if (k === 'r') rotateItem(sel);
      else if (k === 'd') $('#tDup').click();
      else if (k === 'delete' || k === 'backspace') { e.preventDefault(); removeItem(sel); }
      else if (k === 'escape') select(null);
      else if (k.startsWith('arrow')) {
        e.preventDefault();
        sel.x += k === 'arrowleft' ? -10 : k === 'arrowright' ? 10 : 0;
        sel.y += k === 'arrowup' ? -10 : k === 'arrowdown' ? 10 : 0;
        clampIt(sel); place(sel); checkClash();
      }
    });
    const planToCart = () => {
      const c = counts();
      if (!items.length) { toast('Place a few pieces on the plan first'); return false; }
      Object.entries(c).forEach(([k, n]) => addCart(k, n, true));
      toast(`${items.length} pieces added from your plan`);
      return true;
    };
    $('#tAdd').addEventListener('click', () => { if (planToCart()) openCart(); });
    $('#tQuote').addEventListener('click', () => { if (planToCart()) { openCart(); showStep(2); } });

    // starter layout
    addItem('desk', 160, 150, 0, true); addItem('desk', 360, 150, 0, true);
    addItem('chair', 520, 170, 0, true); addItem('sofa', 250, 420, 0, true);
    addItem('lounge', 600, 400, 0, true); addItem('plant', 750, 440, 0, true);
    select(null);
    items.forEach(i => i.el.classList.remove('pop'));
  }

  /* ---------------- quote drawer / cart ---------------- */
  let cart = store.get('sd-cart', []).filter(l => item(l.k));
  const drawer = $('#drawer'), scrim = $('#scrim');
  function addCart(k, n = 1, quiet) {
    const l = cart.find(x => x.k === k);
    if (l) l.q += n; else cart.push({ k, q: n });
    store.set('sd-cart', cart);
    renderCart();
    const cc = $('.cart-count'); cc.classList.remove('bump'); void cc.offsetWidth; cc.classList.add('bump');
    if (!quiet) toast(`${item(k).name} added to quote list`);
  }
  function renderCart() {
    const lines = $('#dLines'); if (!lines) return;
    const n = cart.reduce((s, l) => s + l.q, 0);
    $('.cart-count').textContent = n;
    $('#dCount').textContent = n;
    $('#dEmpty').classList.toggle('on', !cart.length);
    lines.innerHTML = cart.map(l => {
      const d = item(l.k);
      return `<li class="dr-line">
        <span class="th-ic">${isPiece(l.k) ? photo(l.k) : pieceIcon(l.k)}</span>
        <div class="nm"><b>${d.name}</b><small>${d.code} · ${isPiece(l.k) ? FIN[mat].name : d.sub}</small>
          <div class="ctl"><div class="qty"><button data-q="-1" data-k="${l.k}" aria-label="Decrease">−</button><span>${l.q}</span><button data-q="1" data-k="${l.k}" aria-label="Increase">+</button></div>
          <button class="rm" data-rm="${l.k}">Remove</button></div></div>
        <span class="lp">${eur(unit(l.k) * l.q)}</span></li>`;
    }).join('');
    const sub = cart.reduce((s, l) => s + unit(l.k) * l.q, 0);
    const del = sub >= 3000 || !sub ? 0 : 240;
    const ins = sub >= 6000 || !sub ? 0 : Math.max(180, Math.round(sub * .06 / 10) * 10);
    $('#dSub').textContent = eur(sub);
    $('#dDel').textContent = del ? eur(del) : (sub ? 'Free' : '—');
    $('#dIns').textContent = ins ? eur(ins) : (sub ? 'Free' : '—');
    $('#dDel').classList.toggle('free', !del && !!sub);
    $('#dIns').classList.toggle('free', !ins && !!sub);
    $('#dTot').textContent = eur(sub + del + ins);
    $('#dBar').style.width = Math.min(100, sub / 6000 * 100) + '%';
    $('#dProgTxt').innerHTML = sub >= 6000 ? '<b>Unlocked:</b> free delivery + free night-time installation'
      : sub >= 3000 ? `<b>Free delivery unlocked.</b> Add ${eur(6000 - sub)} for free installation`
      : `Add <b>${eur(3000 - sub)}</b> for free delivery`;
    $('#dGo').disabled = !cart.length;
    $('#dGo').style.opacity = cart.length ? 1 : .4;
    // upsells: relevant to cart contents
    const inCart = new Set(cart.map(l => l.k));
    let ups = Object.keys(ACC).filter(a => !inCart.has(a) && (cart.length === 0 || ACC[a].fits.some(f => inCart.has(f))));
    if (ups.length < 3) ups = ups.concat(Object.keys(ACC).filter(a => !inCart.has(a) && !ups.includes(a))).slice(0, 4);
    $('#dUps').innerHTML = ups.map((a, i) => `<div class="up">
      <div class="up-ic">${i === 0 && cart.length ? '<em>Most added</em>' : ''}${icon(a, 10)}</div>
      <div class="up-b"><b>${ACC[a].name}</b><small>${ACC[a].sub}</small><span class="up-p">${eur(ACC[a].price)}</span></div>
      <button data-up="${a}">+ Add to list</button></div>`).join('');
    $('.dr-ups').style.display = ups.length ? '' : 'none';
  }
  $('#dBody').addEventListener('click', e => {
    const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]'), up = e.target.closest('[data-up]');
    if (q) {
      const l = cart.find(x => x.k === q.dataset.k);
      l.q += +q.dataset.q; if (l.q < 1) cart = cart.filter(x => x !== l);
    } else if (rm) cart = cart.filter(x => x.k !== rm.dataset.rm);
    else if (up) { addCart(up.dataset.up, 1); return; }
    else if (e.target.closest('[data-close]')) { closeCart(); return; }
    else return;
    store.set('sd-cart', cart); renderCart();
  });
  function openCart() {
    drawer.classList.add('on'); scrim.classList.add('on'); drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => $('#closeCart').focus(), 300);
  }
  function closeCart() {
    drawer.classList.remove('on'); scrim.classList.remove('on'); drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if ($('#dStep3').hidden === false) showStep(1);
  }
  function showStep(n) {
    $('#dStep1').hidden = n !== 1; $('#dStep2').hidden = n !== 2; $('#dStep3').hidden = n !== 3;
    $('.dr-prog').style.display = n === 3 ? 'none' : '';
    $('#dFoot').style.display = n === 3 ? 'none' : '';
    $('#dGo').innerHTML = n === 2 ? 'Send request <span aria-hidden="true">→</span>' : 'Request formal quote <span aria-hidden="true">→</span>';
    $('#dBody').scrollTop = 0;
  }
  $('#openCart').addEventListener('click', openCart);
  $('#closeCart').addEventListener('click', closeCart);
  scrim.addEventListener('click', closeCart);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && drawer.classList.contains('on')) closeCart(); });
  $('#dBack').addEventListener('click', () => showStep(1));
  $('#dGo').addEventListener('click', () => {
    if (!cart.length) return;
    if ($('#dStep2').hidden) { showStep(2); return; }
    if (!validate($('#dStep2'))) return;
    $('#dRef').textContent = 'SD-Q-' + Math.floor(1000 + Math.random() * 9000);
    cart = []; store.set('sd-cart', cart); renderCart();
    showStep(3);
  });
  $('#dNew').addEventListener('click', () => { showStep(1); closeCart(); });
  function validate(form) {
    let ok = true;
    $$('input[required]', form).forEach(i => {
      const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value));
      i.classList.toggle('bad', bad); if (bad && ok) { i.focus(); ok = false; }
    });
    return ok;
  }

  /* ---------------- contact ---------------- */
  const cf = $('#cForm');
  cf.addEventListener('submit', e => {
    e.preventDefault();
    if (!validate(cf)) return;
    const ok = $('.c-ok', cf); $('b', ok).textContent = 'SD-' + Math.floor(10000 + Math.random() * 90000);
    ok.hidden = false; cf.querySelector('button[type=submit]').disabled = true;
  });
  const fi = $('.file input', cf);
  fi.addEventListener('change', () => { $('.file em', cf).textContent = fi.files[0] ? '✓ ' + fi.files[0].name : 'Drop a file or browse'; });

  /* ---------------- misc ---------------- */
  let tt;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2200);
  }
  // burger
  const bg = $('#burger'), mn = $('#mnav');
  bg.addEventListener('click', () => { const o = mn.classList.toggle('open'); bg.setAttribute('aria-expanded', o); });
  $$('a', mn).forEach(a => a.addEventListener('click', () => { mn.classList.remove('open'); bg.setAttribute('aria-expanded', false); }));
  // hero crosshair
  const hero = $('#hero');
  hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    hero.style.setProperty('--mx', x + 'px'); hero.style.setProperty('--my', y + 'px');
    $('.xh-read').textContent = `X ${(x / 100).toFixed(2)} m · Y ${(y / 100).toFixed(2)} m`;
  });
  // process line + counters
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    if (e.target.matches('.stats')) $$('[data-n]', e.target).forEach(b => {
      const n = +b.dataset.n;
      if (hasGsap && !reduce) { const o = { v: 0 }; gsap.to(o, { v: n, duration: 1.6, ease: 'power3.out', onUpdate: () => b.textContent = Math.round(o.v).toLocaleString('en-US') }); }
      else b.textContent = n.toLocaleString('en-US');
    });
    io.unobserve(e.target);
  }), { threshold: .3 });
  $$('.proc, .stats').forEach(x => io.observe(x));

  /* ---------------- init ---------------- */
  buildPlan();
  buildStrip();
  buildPlanner();
  setMat(mat, false);
  renderCart();
  setStep(0);
  animatePlan();

  // reveals
  if (hasGsap && !reduce) {
    $$('.sec-head, .table, .planner, .proc-steps article, .quote, .c-form, .contact-in > div:first-child').forEach(x => x.classList.add('rv'));
    ScrollTrigger.batch('.rv', { start: 'top 88%', once: true, onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: .9, ease: 'power3.out', stagger: .08 }) });
    gsap.from('.hero-h', { y: 60, opacity: 0, duration: 1.1, ease: 'power4.out', delay: .15 });
    gsap.from('.hero-row, .title-block', { y: 30, opacity: 0, duration: 1, ease: 'power3.out', delay: .45, stagger: .12 });
    window.addEventListener('load', () => ScrollTrigger.refresh());
  } else {
    $$('.rv').forEach(x => x.classList.remove('rv'));
  }
})();
