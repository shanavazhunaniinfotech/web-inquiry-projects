(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs = {}, parent) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  };
  const hasGsap = typeof window.gsap !== 'undefined';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (hasGsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  /* ---------- notice, nav ---------- */
  $('.wsp__x').addEventListener('click', () => $('#wsp').classList.add('hide'));
  const nav = $('#nav');
  let lastY = 0;
  addEventListener('scroll', () => {
    const y = scrollY;
    nav.classList.toggle('up', y > 400 && y > lastY && !nav.classList.contains('menu'));
    lastY = y;
  }, { passive: true });
  $('#burger').addEventListener('click', () => nav.classList.toggle('menu'));
  $$('.nav__links a').forEach(a => a.addEventListener('click', () => nav.classList.remove('menu')));

  /* ---------- hero GIS line drawing ---------- */
  const gis = $('#gis');
  const g0 = el('g', {}, gis);
  for (let x = 0; x <= 1600; x += 80) el('line', { x1: x, y1: 0, x2: x, y2: 900, class: 'gridl' }, g0);
  for (let y = 0; y <= 900; y += 80) el('line', { x1: 0, y1: y, x2: 1600, y2: y, class: 'gridl' }, g0);

  const parcels = [
    'M880 120 L1080 100 L1110 260 L900 290 Z',
    'M1110 260 L1300 230 L1340 400 L1140 430 Z',
    'M1300 90 L1520 70 L1540 220 L1320 240 Z',
    'M940 420 L1140 430 L1160 600 L960 620 Z',
    'M1340 400 L1560 380 L1580 560 L1360 580 Z'
  ];
  const feeders = [
    'M-20 470 H420 L520 370 H860 L960 270 H1240 L1320 190 H1620',
    'M520 370 V560 H760 L840 640 H1180 L1260 560 H1620',
    'M960 270 V120 H1180',
    'M1180 640 V860',
    'M760 560 V800 H1020'
  ];
  const feeders2 = [
    'M-20 700 C260 690 380 620 560 640 S900 760 1100 740 S1450 640 1620 660',
    'M1240 270 L1360 420 L1460 470 H1620'
  ];
  const nodes = [[520, 370], [960, 270], [1240, 270], [760, 560], [1180, 640], [1320, 190], [1260, 560]];
  const surveys = [[640, 470], [1040, 190], [1420, 330], [900, 520], [1500, 610], [1080, 760], [1220, 480]];
  const labels = [
    [536, 356, 'SUB-04 · 115/12.47 kV'],
    [976, 258, 'FDR-12'],
    [1256, 258, 'RECLOSER R-7'],
    [1196, 628, 'FDR-19 · TIE'],
    [1360, 178, '41.8517° N  72.6437° W'],
    [776, 548, 'PAD-MOUNT T-221']
  ];
  const gp = el('g', {}, gis), gf = el('g', {}, gis), gn = el('g', {}, gis), gt = el('g', {}, gis);
  const parcelEls = parcels.map(d => el('path', { d, class: 'parcel' }, gp));
  const feederEls = feeders.map(d => el('path', { d, class: 'feeder' }, gf))
    .concat(feeders2.map(d => el('path', { d, class: 'feeder-2' }, gf)));
  const pulseEls = nodes.map(([x, y]) => el('circle', { cx: x, cy: y, r: 9, class: 'pulse' }, gn));
  const nodeEls = nodes.map(([x, y]) => el('circle', { cx: x, cy: y, r: 9, class: 'node' }, gn));
  const surveyEls = surveys.map(([x, y]) => {
    const g = el('g', { class: 'sv' }, gn);
    el('circle', { cx: x, cy: y, r: 4, class: 'survey' }, g);
    el('path', { d: `M${x - 12} ${y}H${x - 6}M${x + 6} ${y}H${x + 12}M${x} ${y - 12}V${y - 6}M${x} ${y + 6}V${y + 12}`, stroke: '#fff', 'stroke-width': 1 }, g);
    return g;
  });
  const labelEls = labels.map(([x, y, t]) => { const n = el('text', { x, y }, gt); n.textContent = t; return n; });

  const prepDash = p => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; return L; };
  if (hasGsap && !reduce) {
    feederEls.forEach(prepDash);
    const tl = gsap.timeline({ delay: .3 });
    tl.from('.h1 .line > span', { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: .12 }, 0)
      .from('.panel', { y: 40, opacity: 0, duration: 1, ease: 'power3.out' }, 0)
      .from('.panel .lead, .panel__cta, .panel__index li', { y: 18, opacity: 0, duration: .8, stagger: .08, ease: 'power3.out' }, .4)
      .from(parcelEls, { opacity: 0, duration: .8, stagger: .12 }, .2)
      .to(feederEls, { strokeDashoffset: 0, duration: 2.4, ease: 'power2.inOut', stagger: .22 }, .4)
      .from(nodeEls, { scale: 0, transformOrigin: 'center', duration: .5, stagger: .14, ease: 'back.out(3)' }, 1.4)
      .from(surveyEls, { opacity: 0, scale: .4, transformOrigin: 'center', duration: .4, stagger: .1 }, 1.7)
      .from(labelEls, { opacity: 0, x: -10, duration: .5, stagger: .12 }, 2.1)
      .from('.legend', { opacity: 0, x: 20, duration: .8 }, 1.2);
    pulseEls.forEach((p, i) => gsap.fromTo(p, { attr: { r: 9 }, opacity: .9 }, { attr: { r: 34 }, opacity: 0, duration: 2.2, repeat: -1, delay: 2 + i * .35, ease: 'power1.out' }));
    gsap.to('[data-parallax] img', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to(gis, { yPercent: -6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }
  // cursor coordinate readout
  const ro = $('#readout').children;
  $('#hero').addEventListener('mousemove', e => {
    const r = e.currentTarget.getBoundingClientRect();
    const fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
    ro[0].textContent = `LAT ${(41.86 - fy * .03).toFixed(4)}° N`;
    ro[1].textContent = `LON ${(72.66 - fx * .04).toFixed(4)}° W`;
  });

  /* ---------- services ---------- */
  $('#svcMore').addEventListener('click', e => {
    const svc = $('.svc'); svc.classList.toggle('all');
    e.currentTarget.textContent = svc.classList.contains('all') ? '− Show fewer' : '+ Show all 16 practices';
  });

  /* ---------- market strips ---------- */
  const strips = $$('.strip');
  const open = s => strips.forEach(x => x.classList.toggle('is-open', x === s));
  const isMobile = () => matchMedia('(max-width:760px)').matches;
  strips.forEach(s => {
    s.addEventListener('mouseenter', () => { if (!isMobile()) open(s); });
    s.querySelector('a').addEventListener('focus', () => open(s));
    s.querySelector('a').addEventListener('click', e => { if (!s.classList.contains('is-open')) { e.preventDefault(); open(s); } else e.preventDefault(); });
  });

  /* ---------- grid load chart ---------- */
  const base = [62, 58, 55, 54, 55, 60, 70, 80, 84, 82, 78, 75, 73, 73, 75, 79, 85, 93, 100, 98, 92, 85, 76, 68];
  const fut = [80, 77, 75, 74, 76, 82, 93, 100, 94, 84, 76, 71, 69, 70, 75, 86, 100, 115, 126, 123, 115, 105, 95, 86];
  const hrs = h => `${String(h).padStart(2, '0')}:00`;
  const chartBox = $('#loadChart');
  const W = 640, H = 300, P = { l: 34, r: 92, t: 14, b: 26 };
  const x = i => P.l + (i / 23) * (W - P.l - P.r);
  const y = v => P.t + (1 - (v - 40) / (130 - 40)) * (H - P.t - P.b);
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Illustrative 24-hour grid load: today versus with electrification and large loads' }, chartBox);
  const defs = el('defs', {}, svg);
  const lg = el('linearGradient', { id: 'gfut', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  el('stop', { offset: 0, 'stop-color': '#B4F03C', 'stop-opacity': .28 }, lg);
  el('stop', { offset: 1, 'stop-color': '#B4F03C', 'stop-opacity': 0 }, lg);
  const grid = el('g', { class: 'grid' }, svg), ax = el('g', { class: 'ax' }, svg);
  [40, 60, 80, 100, 120].forEach(v => {
    el('line', { x1: P.l, x2: W - P.r, y1: y(v), y2: y(v) }, grid);
    const t = el('text', { x: P.l - 8, y: y(v) + 3, 'text-anchor': 'end' }, ax); t.textContent = v;
  });
  [0, 6, 12, 18, 23].forEach(i => { const t = el('text', { x: x(i), y: H - 6, 'text-anchor': 'middle' }, ax); t.textContent = hrs(i); });
  const line = arr => arr.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('');
  const area = el('path', { d: line(fut) + `L${x(23)} ${y(40)}L${x(0)} ${y(40)}Z`, class: 'a-fut' }, svg);
  const lb = el('path', { d: line(base), class: 'l-base' }, svg);
  const lf = el('path', { d: line(fut), class: 'l-fut' }, svg);
  const dl1 = el('text', { x: x(23) + 8, y: y(fut[23]) + 4, class: 'dlab' }, svg); dl1.textContent = 'Future';
  const dl2 = el('text', { x: x(23) + 8, y: y(base[23]) + 4, class: 'dlab' }, svg); dl2.textContent = 'Today';
  const pk = el('text', { x: x(18), y: y(126) - 10, class: 'dlab', 'text-anchor': 'middle' }, svg); pk.textContent = 'Evening peak 126';
  const xh = el('line', { class: 'xh', y1: P.t, y2: H - P.b, opacity: 0 }, svg);
  const m1 = el('circle', { r: 5, class: 'mk', fill: '#9FD0EA', opacity: 0 }, svg);
  const m2 = el('circle', { r: 5, class: 'mk', fill: '#B4F03C', opacity: 0 }, svg);
  const tip = document.createElement('div'); tip.className = 'tip'; chartBox.appendChild(tip);
  const hit = el('rect', { x: P.l, y: 0, width: W - P.l - P.r, height: H, fill: 'transparent' }, svg);
  const move = ev => {
    const r = svg.getBoundingClientRect();
    const px = (ev.clientX - r.left) / r.width * W;
    const i = Math.max(0, Math.min(23, Math.round((px - P.l) / (W - P.l - P.r) * 23)));
    [xh, m1, m2].forEach(n => n.setAttribute('opacity', 1));
    xh.setAttribute('x1', x(i)); xh.setAttribute('x2', x(i));
    m1.setAttribute('cx', x(i)); m1.setAttribute('cy', y(base[i]));
    m2.setAttribute('cx', x(i)); m2.setAttribute('cy', y(fut[i]));
    tip.innerHTML = `<b>${hrs(i)}</b><i style="border-top:2px solid #B4F03C"></i>Future ${fut[i]}<br><i style="border-top:2px dashed #9FD0EA"></i>Today ${base[i]}<br>Δ ${fut[i] - base[i] > 0 ? '+' : ''}${fut[i] - base[i]}`;
    const left = x(i) / W * r.width;
    tip.style.left = Math.min(left + 14, r.width - 180) + 'px';
    tip.style.top = (y(fut[i]) / H * r.height - 20) + 'px';
    tip.style.opacity = 1;
  };
  hit.addEventListener('mousemove', move);
  hit.addEventListener('touchmove', e => move(e.touches[0]), { passive: true });
  hit.addEventListener('mouseleave', () => { [xh, m1, m2].forEach(n => n.setAttribute('opacity', 0)); tip.style.opacity = 0; });
  // table view
  const tbl = $('#loadTable');
  tbl.innerHTML = '<tr><th>Hour</th><th>Today</th><th>Future</th></tr>' + base.map((v, i) => i % 3 === 0 ? `<tr><td>${hrs(i)}</td><td>${v}</td><td>${fut[i]}</td></tr>` : '').join('');
  $('#tableToggle').addEventListener('click', e => { tbl.hidden = !tbl.hidden; e.currentTarget.textContent = tbl.hidden ? 'Table view' : 'Chart only'; });
  if (hasGsap && !reduce) {
    const Lb = prepDash(lb), Lf = lf.getTotalLength();
    lf.style.strokeDasharray = Lf; lf.style.strokeDashoffset = Lf;
    gsap.set([area, dl1, dl2, pk], { opacity: 0 });
    gsap.timeline({ scrollTrigger: { trigger: chartBox, start: 'top 80%' } })
      .to(lb, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' })
      .to(lf, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut' }, .3)
      .to(area, { opacity: 1, duration: .8 }, 1.4)
      .to([dl1, dl2, pk], { opacity: 1, duration: .5, stagger: .1 }, 1.8)
      .add(() => { lb.style.strokeDasharray = '6 5'; });
  }

  /* ---------- map with animated nodes ---------- */
  const G = window.TRC_GEO;
  const cv = $('#mapCanvas'), msvg = $('#mapSvg');
  const drawDots = () => {
    if (!G) return;
    const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = r.width * dpr; cv.height = r.height * dpr;
    const ctx = cv.getContext('2d');
    const s = r.width / 975;
    ctx.setTransform(dpr * s, 0, 0, dpr * s, 0, 0);
    const p = new Path2D(G.nation);
    const step = 11;
    for (let yy = 4; yy < 610; yy += step) for (let xx = 4; xx < 975; xx += step) {
      if (ctx.isPointInPath(p, xx * dpr * s, yy * dpr * s)) {
        ctx.fillStyle = 'rgba(159,208,234,' + (0.28 + 0.25 * Math.sin(xx * .02 + yy * .03) ** 2) + ')';
        ctx.beginPath(); ctx.arc(xx, yy, 2.1, 0, 7); ctx.fill();
      }
    }
  };
  if (G) {
    drawDots();
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(drawDots, 200); });
    const P2 = G.pts;
    const sites = [
      ['windsor', 'Windsor, CT', 'TRC headquarters', true],
      ['tacoma', 'Tacoma, WA', 'Tacoma Power · modern GIS'],
      ['everett', 'Everett, WA', 'Snohomish County PUD · AMI / MDMS'],
      ['sanb', 'San Bernardino Co., CA', 'I-15 Freight & Express Lanes'],
      ['boston', 'Boston, MA', 'Massport · energy transition'],
      ['albany', 'New York State', 'NYSERDA · workforce development'],
      ['wv', 'West Virginia', 'Longest-bridge routine inspection'],
      ['boise', 'Boise, ID', 'School district energy efficiency'],
      ['la', 'Louisiana', 'Power plant environmental permitting'],
      ['hartford', 'Hartford, CT', 'PFAS pilot-scale treatment']
    ];
    const hq = P2.windsor;
    const arcs = el('g', {}, msvg), pts = el('g', {}, msvg);
    const arcEls = [];
    sites.forEach(([k, name, note, isHq]) => {
      const [px, py] = P2[k];
      if (!isHq && k !== 'hartford') {
        const mx = (px + hq[0]) / 2, my = Math.min(py, hq[1]) - Math.abs(px - hq[0]) * .22 - 20;
        arcEls.push(el('path', { d: `M${hq[0]} ${hq[1]} Q${mx} ${my} ${px} ${py}`, class: 'arc' }, arcs));
      }
      const g = el('g', { class: 'pt' + (isHq ? ' hq' : ''), tabindex: 0 }, pts);
      const ring = el('circle', { cx: px, cy: py, r: 8, class: 'r' }, g);
      el('circle', { cx: px, cy: py, r: isHq ? 9 : 7, class: 'c' }, g);
      el('circle', { cx: px, cy: py, r: 22, fill: 'transparent' }, g);
      const t = el('text', { x: px + (px > 700 ? -14 : 14), y: py - 12, 'text-anchor': px > 700 ? 'end' : 'start' }, g);
      t.textContent = name;
      const show = () => { $('#mapNote').textContent = `${name} — ${note}`; $$('.pt', msvg).forEach(n => n.classList.toggle('on', n === g)); };
      g.addEventListener('mouseenter', show); g.addEventListener('focus', show); g.addEventListener('click', show);
      if (hasGsap && !reduce) gsap.fromTo(ring, { attr: { r: 8 }, opacity: .9 }, { attr: { r: 30 }, opacity: 0, duration: 2.4, repeat: -1, delay: Math.random() * 2, ease: 'power1.out' });
    });
    if (hasGsap && !reduce) {
      arcEls.forEach(prepDash);
      gsap.timeline({ scrollTrigger: { trigger: msvg, start: 'top 80%' } })
        .from($$('.pt', msvg), { scale: 0, transformOrigin: 'center', opacity: 0, duration: .5, stagger: .08, ease: 'back.out(3)' })
        .to(arcEls, { strokeDashoffset: 0, duration: 1.4, stagger: .1, ease: 'power2.out' }, .3)
        .from(cv, { opacity: 0, duration: 1 }, 0);
    }
  }

  /* ---------- counters ---------- */
  const fmt = (n, sep) => sep ? n.toLocaleString('en-US') : String(n);
  const runCount = (node, to, sep) => {
    if (!hasGsap || reduce) { node.textContent = fmt(to, sep); return; }
    const o = { v: 0 };
    gsap.to(o, { v: to, duration: 1.8, ease: 'power3.out', onUpdate: () => node.textContent = fmt(Math.round(o.v), sep),
      scrollTrigger: { trigger: node, start: 'top 88%', once: true } });
  };
  $$('.count').forEach(n => runCount(n, +n.dataset.to, n.dataset.sep));

  // years since 1969 + ruler
  const now = new Date().getFullYear();
  const yrs = now - 1969;
  $('#yearNow').textContent = now;
  const ruler = $('#ruler');
  for (let yv = 1969; yv <= now; yv++) { const i = document.createElement('i'); if (yv % 10 === 0 || yv === 1969) i.className = 'maj'; ruler.appendChild(i); }
  const ticks = $$('i', ruler);
  const yc = $('#yearsCount');
  if (hasGsap && !reduce) {
    const o = { v: 0 };
    gsap.to(o, { v: yrs, duration: 2.4, ease: 'power2.out', scrollTrigger: { trigger: ruler, start: 'top 90%', once: true },
      onUpdate: () => { const v = Math.round(o.v); yc.textContent = v; ticks.forEach((t, i) => t.classList.toggle('lit', i <= v)); } });
  } else { yc.textContent = yrs; ticks.forEach(t => t.classList.add('lit')); }

  /* ---------- insights + briefing pack ---------- */
  const ITEMS = [
    { id: 'megatrends', t: '5 Megatrends Powering the Shift in Today’s Utility Landscape', d: 'The power industry is in the midst of a significant transformation.', type: 'insight', tl: 'Power', img: 'assets/i-city.jpg', feat: true },
    { id: 'ehss-value', t: 'Creating and Protecting Business Value Through Integrated EHS&S Systems', d: 'Key components of a strategy to achieve EHS&S performance excellence.', type: 'paper', tl: 'White paper', img: 'assets/i-ehs.jpg' },
    { id: 'water-sec', t: 'From Security Risk to Resilience: A Practical Guide for Water Utility Leaders', d: 'Water security has been a growing conversation for years.', type: 'insight', tl: 'Insights', img: 'assets/i-water-plant.jpg' },
    { id: 'ami', t: 'The AMI 1.0 Lifecycle Cliff Is Real — What Utilities Need to Know', d: 'How a strategic AMI 2.0 upgrade turns stranded costs into value.', type: 'insight', tl: 'Insights', img: 'assets/c-snopud.jpg' },
    { id: 'large-load', t: 'A Regulatory Roadmap for Large Load Reliability', d: 'How NERC and utilities must respond to protect the bulk power system.', type: 'reg', tl: 'Regulatory update', img: 'assets/i-grid.jpg' },
    { id: 'brownfields', t: 'Key Considerations and Tips for Winning Brownfields Grants', d: 'Five key tips for a successful Brownfields grant application.', type: 'insight', tl: 'Insights', img: 'assets/i-brownfield.jpg' },
    { id: 'ehss-data', t: 'Unlocking Cross-Functional Insights Through Connected EHS&S Data', d: 'Turn fragmented information into actionable business insight.', type: 'insight', tl: 'Insights', img: 'assets/i-data.jpg' },
    { id: 'airports', t: 'The Sky’s the Limit for Zero Emission Airport Projects', d: 'U.S. airports can reach net-zero by 2050 through integrated planning.', type: 'insight', tl: 'Insights', img: 'assets/c-massport.jpg' },
    { id: 'smart-grid', t: 'Smart Grid Solutions: Cutting-Edge Solutions to Modernize Operations', d: 'How utilities modernize operations with smart grid technology.', type: 'insight', tl: 'Services & Solutions', img: 'assets/m-power.jpg' },
    { id: 'wsp', t: 'WSP Completes Acquisition of TRC', d: 'TRC is now a member of WSP.', type: 'news', tl: 'News', img: 'assets/i-solar-aerial.jpg' },
    { id: 'case-tacoma', t: 'Case study: Tacoma Power deploys modern GIS', type: 'case', tl: 'Case study', img: 'assets/c-tacoma.jpg' },
    { id: 'case-i15', t: 'Case study: I-15 Freight & Express Lanes', type: 'case', tl: 'Case study', img: 'assets/c-i15.jpg' },
    { id: 'case-snopud', t: 'Case study: Snohomish County PUD meter data', type: 'case', tl: 'Case study', img: 'assets/c-snopud.jpg' },
    { id: 'case-massport', t: 'Case study: Massport energy transition', type: 'case', tl: 'Case study', img: 'assets/c-massport.jpg' }
  ];
  const byId = Object.fromEntries(ITEMS.map(i => [i.id, i]));
  let pack = [];
  try { pack = JSON.parse(localStorage.getItem('trc-pack') || '[]').filter(id => byId[id]); } catch (e) { pack = []; }
  const persist = () => { try { localStorage.setItem('trc-pack', JSON.stringify(pack)); } catch (e) {} };

  const ins = $('#ins');
  ins.innerHTML = ITEMS.filter(i => i.type !== 'case' && i.type !== 'news').map(i => `
    <article class="icard${i.feat ? ' feat' : ''}" data-type="${i.type}">
      <div class="icard__img"><img src="${i.img}" alt="" loading="lazy"><span class="icard__type mono">${i.tl}</span></div>
      <div class="icard__b"><h3>${i.t}</h3><p>${i.d}</p>
        <div class="icard__f"><a href="#">Learn more →</a><button class="save" data-id="${i.id}">+ Save</button></div></div>
    </article>`).join('');
  // save buttons on case studies
  const caseIds = ['case-tacoma', 'case-i15', 'case-snopud', 'case-massport'];
  $$('.case').forEach((c, i) => { const b = document.createElement('button'); b.className = 'save'; b.dataset.id = caseIds[i]; b.textContent = '+ Save'; $('.case__tag', c).appendChild(b); });

  $$('.filters button').forEach(b => b.addEventListener('click', () => {
    $$('.filters button').forEach(x => x.classList.toggle('is-on', x === b));
    const f = b.dataset.f;
    $$('.icard').forEach(c => c.classList.toggle('hide', f !== 'all' && c.dataset.type !== f));
    $$('.icard').forEach(c => c.classList.toggle('feat', f === 'all' && byId[$('.save', c).dataset.id].feat));
  }));

  const drawer = $('#drawer'), list = $('#packList');
  const toast = (msg) => { const t = $('#toast'); t.innerHTML = msg; t.classList.add('show'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 2400); };
  const render = () => {
    $('#packCount').textContent = pack.length;
    drawer.classList.toggle('has', pack.length > 0);
    list.innerHTML = pack.map(id => { const i = byId[id]; return `<li><img src="${i.img}" alt=""><div><p class="mono">${i.tl}</p><h4>${i.t}</h4></div><button data-rm="${id}" aria-label="Remove">×</button></li>`; }).join('');
    const n = Math.min(pack.length, 3);
    $('#meterBar').style.width = (n / 3 * 100) + '%';
    $('#meterTxt').textContent = pack.length >= 3 ? 'Unlocked: a 30-minute briefing with a TRC practitioner is included with your pack.' : `Add ${3 - pack.length} more read${3 - pack.length > 1 ? 's' : ''} to unlock a 30-minute briefing with a TRC practitioner.`;
    $('#packCta').classList.toggle('disabled', pack.length === 0);
    const recs = ITEMS.filter(i => !pack.includes(i.id) && i.type !== 'news');
    // recommend related: prefer same type as last saved
    const last = byId[pack[pack.length - 1]];
    recs.sort((a, b) => (last && b.type === last.type) - (last && a.type === last.type));
    $('#recs').innerHTML = recs.slice(0, 2).map(i => `<div class="rec"><img src="${i.img}" alt=""><div><h5>${i.t}</h5><button data-add="${i.id}">+ Add to pack</button></div></div>`).join('');
    $$('.save').forEach(b => { const on = pack.includes(b.dataset.id); b.classList.toggle('on', on); b.textContent = on ? '✓ Saved' : '+ Save'; });
  };
  const add = id => {
    if (pack.includes(id)) return;
    pack.push(id); persist(); render();
    const pb = $('#packOpen'); pb.classList.remove('bump'); void pb.offsetWidth; pb.classList.add('bump');
    toast(`Saved to briefing pack · <b>${pack.length}/3</b>`);
  };
  const remove = id => { pack = pack.filter(x => x !== id); persist(); render(); };
  document.addEventListener('click', e => {
    const s = e.target.closest('.save');
    if (s) { e.preventDefault(); pack.includes(s.dataset.id) ? remove(s.dataset.id) : add(s.dataset.id); if (pack.length === 1 && pack.includes(s.dataset.id)) openPack(); return; }
    const a = e.target.closest('[data-add]'); if (a) { add(a.dataset.add); return; }
    const r = e.target.closest('[data-rm]'); if (r) remove(r.dataset.rm);
  });
  const openPack = () => { document.body.classList.add('pack-open'); drawer.setAttribute('aria-hidden', 'false'); };
  const closePack = () => { document.body.classList.remove('pack-open'); drawer.setAttribute('aria-hidden', 'true'); };
  $('#packOpen').addEventListener('click', openPack);
  $('#packClose').addEventListener('click', closePack);
  $('#scrim').addEventListener('click', closePack);
  addEventListener('keydown', e => { if (e.key === 'Escape') closePack(); });
  $('#packCta').addEventListener('click', () => { closePack(); toast('Briefing requested · <b>a practitioner will be in touch</b>'); });
  render();

  /* ---------- reveals ---------- */
  if (hasGsap && !reduce) {
    const targets = $$('.sec-head, .h2, .pos__text .body, .pos__cut, .svc__list li, .grid-frame, .card-dark, .trend-list, .case, .nums__big, .stat, .frame, .quote, .icard, .cta__grid > *');
    targets.forEach(t => t.classList.add('rv'));
    ScrollTrigger.batch(targets, { start: 'top 90%', once: true, onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: .9, ease: 'power3.out', stagger: .07, onComplete: () => b.forEach(x => { x.classList.remove('rv'); gsap.set(x, { clearProps: 'opacity,transform' }); }) }) });
    gsap.from('.cutout img', { scale: 1.35, ease: 'none', scrollTrigger: { trigger: '.pos__cut', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.cta__lines path', { strokeDasharray: 600, strokeDashoffset: 600, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: '.cta', start: 'top 70%' } });
    gsap.to('.texture img', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '#data', start: 'top bottom', end: 'bottom top', scrub: true } });
    addEventListener('load', () => ScrollTrigger.refresh());
  }
})();
