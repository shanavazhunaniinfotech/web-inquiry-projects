/* VT Plumbing Group — V2 */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- data (from vtpg.com.au) ---------- */
  const ic = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = {
    calendar: ic('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 14l2 2 4-4"/>'),
    drop: ic('<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9 14a3 3 0 0 0 3 3"/>'),
    shield: ic('<path d="M12 3 5 6v5c0 4.5 3 8.4 7 10 4-1.6 7-5.5 7-10V6z"/><path d="M9 12l2 2 4-4"/>'),
    grease: ic('<path d="M4 8h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 12h16M9 4h6v4H9z"/>'),
    cam: ic('<rect x="2" y="7" width="14" height="10" rx="2"/><path d="M16 11l6-3v8l-6-3"/><circle cx="9" cy="12" r="2"/>'),
    flame: ic('<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>'),
    gas: ic('<path d="M6 21V7a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v14M4 21h14M10 9h2M18 8l2 2v7a1 1 0 0 1-2 0v-3h-2"/>'),
    hammer: ic('<path d="M14 6l4 4M3 21l9-9M12 4l3-1 6 6-1 3-3-3-2 2-4-4 2-2z"/>'),
    digger: ic('<path d="M2 18h12M4 18v-4h7l2 4M6 14V9h4l1 5M14 12l4-6 3 2-2 5h-3"/><circle cx="5" cy="20" r="1.5"/><circle cx="11" cy="20" r="1.5"/>'),
    pipe: ic('<path d="M3 8h8a3 3 0 0 1 3 3v10M3 12h6a1 1 0 0 1 1 1v8M3 6v8M12 21h4"/>'),
    waste: ic('<path d="M4 7h16M10 11v6M14 11v6M5 7l1 13h12l1-13M9 7V4h6v3"/>'),
    tap: ic('<path d="M4 9h10a3 3 0 0 1 3 3v2M10 5v4M7 5h6M17 17v.01M17 20v.01"/>'),
    toilet: ic('<path d="M6 3h6v7H6zM4 10h14a6 6 0 0 1-6 6H9a5 5 0 0 1-5-5zM9 16l-1 5h7l-1-5"/>'),
    water: ic('<path d="M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0M12 3v5"/>'),
    calc: ic('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M8 15h2M12 15h2M8 18h2M12 18h4"/>')
  };
  const SVC = {
    civil: { arm: 'projects', ic: 'digger', t: 'Civil drainage', d: 'In-ground drainage, pits and connections, coordinated with the civil program.' },
    sewer: { arm: 'projects', ic: 'pipe', t: 'Sewer & stormwater', d: 'Gravity and pumped systems, detention, approvals and inspections.' },
    pgas: { arm: 'projects', ic: 'gas', t: 'Gas reticulation', d: 'Natural gas and LPG for commercial kitchens, plant and hot water.' },
    tradewaste: { arm: 'projects', ic: 'waste', t: 'Trade waste systems', d: 'Pre-treatment and grease arrestors built to permit conditions.' },
    hcw: { arm: 'projects', ic: 'tap', t: 'Hot & cold water services', d: 'Internal reticulation, plant rooms, tempering and fit-off.' },
    sanitary: { arm: 'projects', ic: 'toilet', t: 'Sanitary fit-off', d: 'Fixtures and tapware installed, commissioned and protected.' },
    watercorp: { arm: 'projects', ic: 'water', t: 'Water Corporation works', d: 'Property connections, extensions and mains work to WC standards.' },
    estimating: { arm: 'projects', ic: 'calc', t: 'Tender pricing & estimating', d: 'Tender-ready pricing and value engineering from our own estimators.' },
    ppm: { arm: 'maintenance', ic: 'calendar', t: 'Planned preventative maintenance', d: 'Asset registers and programs that catch problems before tenants do.' },
    reactive: { arm: 'maintenance', ic: 'drop', t: 'Reactive callouts & leaks', d: 'Burst pipes, blockages and water damage, logged and reported.' },
    backflow: { arm: 'maintenance', ic: 'shield', t: 'Backflow & TMV testing', d: 'Annual testing, tagging and certification for your compliance file.' },
    grease: { arm: 'maintenance', ic: 'grease', t: 'Grease trap & trade waste', d: 'Servicing and pump-outs with permit-condition record keeping.' },
    cctv: { arm: 'maintenance', ic: 'cam', t: 'CCTV drain inspection', d: 'Camera surveys to diagnose recurring faults and confirm repairs.' },
    hotwater: { arm: 'maintenance', ic: 'flame', t: 'Commercial hot water', d: 'Service, repair and replacement of gas, electric and heat-pump plant.' },
    gas: { arm: 'maintenance', ic: 'gas', t: 'Gas services & leak detection', d: 'Fault-finding, repairs and compliance for kitchens and plant.' },
    reno: { arm: 'maintenance', ic: 'hammer', t: 'Installations & renovations', d: 'Tenancy alterations and small works on occupied sites.' }
  };
  const PAIRS = {
    backflow: ['ppm', 'hotwater'], grease: ['cctv', 'ppm'], cctv: ['reactive', 'grease'], reactive: ['ppm', 'cctv'],
    ppm: ['backflow', 'grease'], hotwater: ['gas', 'backflow'], gas: ['hotwater', 'ppm'], reno: ['hotwater', 'backflow'],
    civil: ['sewer', 'watercorp'], sewer: ['civil', 'watercorp'], pgas: ['tradewaste', 'hcw'], tradewaste: ['pgas', 'sanitary'],
    hcw: ['sanitary', 'pgas'], sanitary: ['hcw', 'ppm'], watercorp: ['sewer', 'civil'], estimating: ['civil', 'hcw']
  };
  const WHY = {
    ppm: 'Keep it running after handover, by the team that built it', backflow: 'Annual certification, sent to your file',
    hotwater: 'Often serviced on the same visit', grease: 'Permit records kept for you', cctv: 'Find the cause, not just the blockage',
    reactive: 'Same-day crew when something goes wrong', gas: 'Same crew, one visit', sewer: 'Same crews and plant, one program',
    civil: 'Our own excavators and operators', watercorp: 'Connections handled in-house', tradewaste: 'Built to permit conditions',
    pgas: 'One hydraulic package, one contractor', hcw: 'One hydraulic package, one contractor', sanitary: 'Fit-off by the crew that roughed in'
  };
  const WORK = [
    { img: 'proj-yagan-square', t: 'Yagan Square Redevelopment', d: 'Perth CBD · public realm & retail hydraulics', c: 'commercial', k: 'Landmark' },
    { img: 'proj-the-station', t: 'The Station', d: 'Sewer, stormwater, gas, fire & trade waste', c: 'hospitality', k: 'Hospitality' },
    { img: 'proj-papl', t: 'Perth Airport T1', d: 'Terminal fit-out services', c: 'infrastructure', k: 'Aviation' },
    { img: 'proj-claremont', t: 'Claremont Quarter', d: 'Retail precinct amenities upgrades', c: 'commercial', k: 'Retail' },
    { img: 'proj-st-andrews', t: "St Andrew's Grammar", d: 'New facilities & staged upgrades', c: 'education', k: 'Education' },
    { img: 'proj-beaufort', t: 'The Beaufort', d: 'Kitchen, gas and trade waste', c: 'hospitality', k: 'Hospitality' },
    { img: 'proj-pta-forrestfield', t: 'PTA Forrestfield Bus Depot', d: 'Civil drainage & wash-bay services', c: 'infrastructure', k: 'Infrastructure' },
    { img: 'proj-synergy', t: 'Synergy Data Centre', d: 'Critical infrastructure hydraulics', c: 'infrastructure', k: 'Critical' },
    { img: 'proj-banksia-hill', t: 'Banksia Hill Admission', d: 'Government · new facility', c: 'education', k: 'Government' },
    { img: 'proj-rottnest', t: 'Rottnest Island', d: 'Remote accommodation & reticulation', c: 'hospitality', k: 'Remote' },
    { img: 'proj-qv1', t: 'QV1 Fitout', d: 'Perth CBD tenancy fit-out', c: 'commercial', k: 'Fit-out' },
    { img: 'proj-owstens-hotel', t: "Owsten's Hotel Fremantle", d: 'Sewer, heated & domestic water', c: 'hospitality', k: 'Boutique hotel' }
  ];

  /* ---------- smooth scroll (Lenis) ---------- */
  let lenis = null;
  const scrollToEl = (el, off = -90) => {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: off, duration: 1.3 });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute('href').length < 2) return;
    const t = $(a.getAttribute('href'));
    if (!t) return;
    e.preventDefault(); scrollToEl(t);
  });

  /* ---------- nav ---------- */
  const nav = $('#nav'), mbar = $('[data-mbar]');
  let lastY = 0;
  const onScroll = () => {
    const y = scrollY;
    const mopen = $('[data-mnav]').classList.contains('is-open');
    nav.classList.toggle('is-hidden', y > 600 && y > lastY + 4 && !mopen);
    if (y < lastY - 4 || y < 600) nav.classList.remove('is-hidden');
    lastY = y;
    mbar.classList.toggle('is-on', y > 520);
  };
  addEventListener('scroll', onScroll, { passive: true });
  const burger = $('[data-burger]'), mnav = $('[data-mnav]');
  burger.addEventListener('click', () => {
    const o = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!o)); mnav.classList.toggle('is-open', !o);
  });
  $$('a,button', mnav).forEach(a => a.addEventListener('click', () => { burger.setAttribute('aria-expanded', 'false'); mnav.classList.remove('is-open'); }));
  // active link
  const links = $$('.nav__links a');
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) links.forEach(l => l.classList.toggle('is-on', l.getAttribute('href') === '#' + en.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(l => { const t = $(l.getAttribute('href')); t && io.observe(t); });

  /* ---------- services list ---------- */
  const slist = $('[data-slist]');
  let arm = 'projects';
  const renderList = () => {
    let n = 0;
    slist.innerHTML = Object.entries(SVC).filter(([, s]) => s.arm === arm).map(([id, s]) => `
      <li class="srow"><span class="srow__n">${String(++n).padStart(2, '0')}</span><span class="srow__ic">${I[s.ic]}</span>
        <div><h3>${s.t}</h3><p>${s.d}</p></div>
        <button class="add" type="button" data-add="${id}" aria-pressed="false" aria-label="Add ${s.t} to request"><span class="pl" aria-hidden="true">+</span><span class="tip">Add to request</span></button></li>`).join('');
    slist.classList.remove('is-swap'); void slist.offsetWidth; slist.classList.add('is-swap');
    syncAdds();
  };
  const bindSwitch = (sel, attr, cb) => $$(sel).forEach((b, i, all) => b.addEventListener('click', () => {
    all.forEach(x => x.setAttribute('aria-selected', String(x === b)));
    b.closest('.switch').dataset.on = String(i);
    cb(b.getAttribute(attr));
  }));
  bindSwitch('[data-svc-tab]', 'data-svc-tab', v => { arm = v; renderList(); });
  bindSwitch('[data-proc]', 'data-proc', v => $$('[data-proc-list]').forEach(l => l.hidden = l.dataset.procList !== v));

  /* ---------- doors: tap to expand on touch ---------- */
  $$('[data-door]').forEach(d => d.addEventListener('mouseenter', () => $$('[data-door]').forEach(x => x.classList.remove('is-big'))));

  /* ---------- work carousel ---------- */
  const track = $('[data-car-track]');
  const renderWork = f => {
    const items = WORK.filter(w => f === 'all' || w.c === f);
    track.innerHTML = items.map(w => `
      <article class="pcard"><div class="pcard__img"><img src="../assets/${w.img}.jpg" alt="${w.t}" loading="lazy" draggable="false"><span class="pcard__k">${w.k}</span></div>
      <h3>${w.t}</h3><p>${w.d}</p></article>`).join('') + `
      <article class="pcard pcard--cta"><div class="pcard__img"><h3>Your project <i class="serif">could be next.</i></h3><div><p>Send the drawings and our estimators will price it.</p><br><button class="btn-lime" type="button" data-route="projects">Send your project <span aria-hidden="true">→</span></button></div></div></article>`;
    track.scrollLeft = 0; updBar();
    if (window.gsap && !reduce) gsap.from($$('.pcard', track), { opacity: 0, x: 40, duration: .7, stagger: .05, ease: 'power3.out' });
  };
  const bar = $('[data-car-bar]');
  function updBar() {
    const max = track.scrollWidth - track.clientWidth;
    const vis = track.clientWidth / track.scrollWidth;
    bar.style.width = Math.max(10, vis * 100) + '%';
    const p = max > 0 ? track.scrollLeft / max : 0;
    bar.style.transform = `translateX(${p * (100 / Math.max(vis, .1) - 100)}%)`;
  }
  track.addEventListener('scroll', updBar, { passive: true });
  addEventListener('resize', updBar);
  $$('[data-car]').forEach(b => b.addEventListener('click', () => track.scrollBy({ left: +b.dataset.car * track.clientWidth * .8, behavior: 'smooth' })));
  $$('[data-filter]').forEach(b => b.addEventListener('click', () => {
    $$('[data-filter]').forEach(x => x.classList.toggle('is-on', x === b)); renderWork(b.dataset.filter);
  }));
  // drag to scroll (mouse)
  let down = false, sx = 0, sl = 0, moved = 0;
  track.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.target.closest('button')) return; down = true; moved = 0; sx = e.clientX; sl = track.scrollLeft; });
  addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; moved = Math.abs(dx); if (moved > 4) track.classList.add('is-drag'); track.scrollLeft = sl - dx; });
  addEventListener('pointerup', () => { if (!down) return; down = false; track.classList.remove('is-drag'); });
  track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') track.scrollBy({ left: 300, behavior: 'smooth' }); if (e.key === 'ArrowLeft') track.scrollBy({ left: -300, behavior: 'smooth' }); });

  /* ---------- story (sticky steps) ---------- */
  const scards = $$('[data-scard]');
  const sio = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const i = en.target.dataset.scard;
    scards.forEach(c => c.classList.toggle('is-on', c === en.target));
    $$('[data-sstep]').forEach(s => s.classList.toggle('is-on', s.dataset.sstep === i));
  }), { rootMargin: '-40% 0px -40% 0px' });
  scards.forEach(c => sio.observe(c));
  scards[0].classList.add('is-on');

  /* ---------- people hover ---------- */
  const frame = $('[data-pframe]'), cap = $('[data-pcap]');
  let curImg = frame.getAttribute('src');
  const showP = li => {
    $$('.plist li').forEach(x => x.classList.toggle('is-on', x === li));
    const src = li.dataset.pimg; if (src === curImg) return; curImg = src;
    frame.classList.add('is-out');
    setTimeout(() => { frame.src = src; cap.innerHTML = li.dataset.pcap; frame.onload = () => frame.classList.remove('is-out'); if (frame.complete) frame.classList.remove('is-out'); }, 220);
  };
  $$('.plist li').forEach(li => { li.addEventListener('mouseenter', () => showP(li)); li.addEventListener('focus', () => showP(li)); });
  $('.plist li').classList.add('is-on');
  $$('.plist li').forEach(li => { const im = new Image(); im.src = li.dataset.pimg; });

  /* ---------- quotes slider ---------- */
  const qs = $$('.q'), dots = $('[data-qdots]');
  let qi = 0, qT;
  dots.innerHTML = qs.map((_, i) => `<button type="button" aria-label="Quote ${i + 1}"></button>`).join('');
  const goQ = i => {
    qi = (i + qs.length) % qs.length;
    qs.forEach((q, k) => q.classList.toggle('is-on', k === qi));
    $$('button', dots).forEach((d, k) => d.classList.toggle('is-on', k === qi));
    clearInterval(qT); if (!reduce) qT = setInterval(() => goQ(qi + 1), 7000);
  };
  $$('button', dots).forEach((d, k) => d.addEventListener('click', () => goQ(k)));
  $$('[data-q]').forEach(b => b.addEventListener('click', () => goQ(qi + +b.dataset.q)));
  goQ(0);

  /* ---------- overlay helpers (sheet + drawer) ---------- */
  const scrim = $('[data-scrim]');
  let openEl = null, lastFocus = null;
  const openPanel = el => {
    if (openEl && openEl !== el) closePanel(true);
    lastFocus = document.activeElement; openEl = el;
    scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add('is-on'));
    el.classList.add('is-open'); el.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; lenis && lenis.stop();
    setTimeout(() => $('.x', el).focus(), 60);
  };
  const closePanel = keepScrim => {
    if (!openEl) return;
    openEl.classList.remove('is-open'); openEl.setAttribute('aria-hidden', 'true'); openEl = null;
    if (!keepScrim) {
      scrim.classList.remove('is-on'); setTimeout(() => { if (!openEl) scrim.hidden = true; }, 450);
      document.body.style.overflow = ''; lenis && lenis.start();
      lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
    }
  };
  scrim.addEventListener('click', () => closePanel());
  document.addEventListener('keydown', e => {
    if (!openEl) return;
    if (e.key === 'Escape') closePanel();
    if (e.key === 'Tab') {
      const f = $$('button,input,select,textarea,a[href]', openEl).filter(el => el.offsetParent !== null && !el.disabled);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* ---------- quote sheet ---------- */
  const sheet = $('[data-sheet]'), sform = $('[data-sform]');
  const snext = $('[data-snext]'), sback = $('[data-sback]');
  let sstep = 1;
  const stype = () => (sform.querySelector('input[name="stype"]:checked') || {}).value;
  const TITLES = { projects: 'Price a construction project', maintenance: 'Book a service', urgent: 'Urgent leak or blockage' };
  const setS = n => {
    sstep = n;
    $$('[data-sst]', sform).forEach(f => f.classList.toggle('is-on', +f.dataset.sst === n));
    $('[data-sprog]').style.width = (n === 1 ? 50 : 100) + '%';
    sback.hidden = n !== 2;
    $('[data-sfoot]').hidden = n === 3;
    snext.innerHTML = n === 2 ? 'Send enquiry <span aria-hidden="true">→</span>' : 'Continue <span aria-hidden="true">→</span>';
    const t = stype();
    $$('[data-when]', sform).forEach(w => w.hidden = w.dataset.when !== t);
    $('[data-sheet-title]').textContent = TITLES[t] || 'Tell us about the job';
    if (n === 2) {
      const items = list.map(id => SVC[id].t);
      const site = $('#s-sub').value.trim();
      $('[data-sum]').innerHTML = `<b>Your enquiry</b>${TITLES[t] || ''}${site ? ' · ' + site : ''}${items.length ? '<br>' + items.join(', ') : ''}`;
    }
  };
  $$('input[name="stype"]', sform).forEach(r => r.addEventListener('change', () => { $('[data-sheet-title]').textContent = TITLES[r.value]; $$('[data-when]', sform).forEach(w => w.hidden = w.dataset.when !== r.value); }));
  const openQuote = (type, site) => {
    if (sstep === 3) { sform.reset(); }
    if (type) { const r = sform.querySelector(`input[name="stype"][value="${type}"]`); r.checked = true; }
    if (site) $('#s-sub').value = site;
    setS(1); openPanel(sheet);
  };
  const bad = (i) => {
    const v = i.value.trim();
    return !v || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(v)) || (i.type === 'tel' && v.replace(/\D/g, '').length < 8);
  };
  snext.addEventListener('click', () => {
    if (sstep === 1) {
      if (!stype()) { toast('Choose what you need first'); return; }
      return setS(2);
    }
    let ok = true;
    $$('[data-sst="2"] [required]', sform).forEach(i => { const b = bad(i); i.classList.toggle('is-bad', b); if (b && ok) { i.focus(); ok = false; } });
    if (!ok) return;
    const name = $('#s-name').value.trim().split(' ')[0], t = stype();
    $('[data-sdone-h]').textContent = `Thanks ${name}, it's with the right team.`;
    $('[data-sdone-p]').textContent = t === 'projects' ? 'Our estimating team has it. Email drawings to projects@vtpg.com.au to speed up your price.'
      : t === 'urgent' ? 'Service coordination has your job. For a burst pipe right now, please also call (08) 6386 9500.'
        : 'Service coordination has your request. A real person will be in touch.';
    if (list.length) { list = []; save(); renderBag(); }
    setS(3);
  });
  sback.addEventListener('click', () => setS(1));
  sform.addEventListener('submit', e => e.preventDefault());
  $$('input', sform).forEach(i => i.addEventListener('input', () => i.classList.remove('is-bad')));

  // command bar → sheet
  $('[data-cmd]').addEventListener('submit', e => {
    e.preventDefault();
    openQuote($('input[name="ctype"]:checked').value, $('#c-sub').value.trim());
  });
  document.addEventListener('click', e => {
    const q = e.target.closest('[data-open-quote]'); if (q) { openQuote(); return; }
    const r = e.target.closest('[data-route]'); if (r && !track.classList.contains('is-drag')) { openQuote(r.dataset.route); return; }
  });

  /* ---------- request list ("cart") ---------- */
  const drawer = $('[data-drawer]');
  const KEY = 'vtpg-request-v2';
  let list = [];
  try { list = JSON.parse(localStorage.getItem(KEY) || '[]').filter(id => SVC[id]); } catch (e) { }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) { } };
  function syncAdds() {
    $$('.add').forEach(b => {
      const on = list.includes(b.dataset.add);
      b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on));
      b.querySelector('.pl').textContent = on ? '✓' : '+';
      b.querySelector('.tip').textContent = on ? 'Added' : 'Add to request';
    });
  }
  function renderBag() {
    const n = list.length;
    $$('[data-count]').forEach(c => c.textContent = n);
    $('.bag').classList.toggle('has', n > 0);
    $('[data-count-text]').textContent = n === 1 ? '1 service' : n + ' services';
    $('[data-empty]').hidden = n > 0; $('[data-dfoot]').hidden = n === 0;
    $('[data-items]').innerHTML = list.map(id => `<li class="ditem"><span class="dic">${I[SVC[id].ic]}</span><div><strong>${SVC[id].t}</strong><span>${SVC[id].arm === 'projects' ? 'VTPG Projects' : 'VTPG Maintenance'}</span></div><button type="button" data-remove="${id}" aria-label="Remove ${SVC[id].t}">✕</button></li>`).join('');
    const sugg = [];
    list.slice().reverse().forEach(id => (PAIRS[id] || []).forEach(p => { if (!list.includes(p) && !sugg.includes(p)) sugg.push(p); }));
    const top = sugg.slice(0, 3);
    $('[data-upsell]').hidden = !top.length;
    $('[data-upsell-list]').innerHTML = top.map(id => `<li class="up"><span class="dic">${I[SVC[id].ic]}</span><div><strong>${SVC[id].t}</strong><span>${WHY[id] || ''}</span></div><button type="button" data-add="${id}">+ Add</button></li>`).join('');
    syncAdds();
  }
  const toggleAdd = (id, inDrawer) => {
    if (list.includes(id)) list = list.filter(x => x !== id); else {
      list.push(id);
      const b = $('.bag'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
      if (!inDrawer) { if (list.length === 1) openPanel(drawer); else toast(`${SVC[id].t} added`, true); }
    }
    save(); renderBag();
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]'); if (a) { toggleAdd(a.dataset.add, !!a.closest('.drawer')); return; }
    const r = e.target.closest('[data-remove]'); if (r) { list = list.filter(x => x !== r.dataset.remove); save(); renderBag(); return; }
    if (e.target.closest('[data-open-drawer]')) { openPanel(drawer); return; }
    const c = e.target.closest('[data-close]');
    if (c) { closePanel(); if (c.dataset.goto) setTimeout(() => scrollToEl($(c.dataset.goto)), 300); }
  });
  $('[data-send]').addEventListener('click', () => {
    const hasP = list.some(id => SVC[id].arm === 'projects'), hasM = list.some(id => SVC[id].arm === 'maintenance');
    closePanel(true); openQuote(hasP && !hasM ? 'projects' : 'maintenance');
  });

  /* ---------- final inline form ---------- */
  const cform = $('[data-cform]');
  cform.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    $$('[required]', cform).forEach(i => { const b = bad(i); i.classList.toggle('is-bad', b); if (b && ok) { i.focus(); ok = false; } });
    if (ok) $('[data-cdone]').hidden = false;
  });
  $$('input', cform).forEach(i => i.addEventListener('input', () => i.classList.remove('is-bad')));

  /* ---------- toast ---------- */
  const tEl = $('[data-toast]'); let tT;
  function toast(msg, view) {
    tEl.innerHTML = `<span>${msg}</span>` + (view ? '<button type="button" data-open-drawer>View request</button>' : '');
    tEl.classList.add('is-on'); clearTimeout(tT); tT = setTimeout(() => tEl.classList.remove('is-on'), 3200);
  }

  /* ---------- design notes ---------- */
  $$('[data-cro]').forEach((s, i) => {
    const n = document.createElement('div'); n.className = 'cro-note';
    n.innerHTML = `<b>Why ${String(i + 1).padStart(2, '0')}</b><span>${s.dataset.cro}</span>`;
    if (s.classList.contains('nav')) return;
    (s.classList.contains('ftr') ? s.querySelector('.wrap') : s).prepend(n);
  });
  // nav note goes above hero
  const navNote = document.createElement('div'); navNote.className = 'cro-note';
  navNote.innerHTML = `<b>Why 00</b><span>${nav.dataset.cro}</span>`;
  $('.hero .wrap').prepend(navNote);
  const nb = $('[data-cro-toggle]');
  nb.addEventListener('click', () => {
    const on = document.body.classList.toggle('show-cro');
    nb.setAttribute('aria-pressed', String(on));
    $('.notes-btn__t').textContent = on ? 'Hide notes' : 'Design notes';
    window.ScrollTrigger && ScrollTrigger.refresh();
  });
  if (/[?&]notes=1/.test(location.search)) nb.click();

  renderList(); renderBag(); renderWork('all');

  /* ---------- motion ---------- */
  const init = () => {
    if (!window.gsap || reduce) { $$('[data-r]').forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; }); return; }
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis && !reduce) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
    }
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hero__top > *', { y: 20, opacity: 0, duration: 1, stagger: .08 })
      .from('.hero__h .ln > span', { yPercent: 110, duration: 1.3, stagger: .12 }, '-=.8')
      .from('.hero__sub', { y: 20, opacity: 0, duration: 1 }, '-=.9')
      .from('.cmd', { y: 30, opacity: 0, scale: .97, duration: 1.1 }, '-=.8')
      .from('.hero__micro span', { opacity: 0, y: 8, duration: .6, stagger: .06 }, '-=.7')
      .from('.hm', { y: 120, opacity: 0, duration: 1.4, stagger: .1 }, '-=1')
      .from('.float', { scale: .7, opacity: 0, duration: .9, stagger: .12, ease: 'back.out(1.6)' }, '-=.7');
    gsap.to('.hm--a img', { yPercent: -8, scale: 1.08, scrollTrigger: { trigger: '.hero__media', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.to('.hm--c img', { yPercent: -10, scale: 1.08, scrollTrigger: { trigger: '.hero__media', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.to('.float--award', { y: -30, scrollTrigger: { trigger: '.hero__media', start: 'top bottom', end: 'bottom top', scrub: true } });

    ['.head', '.door', '.srow', '.slist__foot', '.band__in > div', '.story__sticky', '.scard', '.vs__card', '.steps li', '.people__frame', '.plist li', '.b', '.faq__side', '.acc details', '.final', '.ftr__careers']
      .forEach(s => $$(s).forEach(el => el.setAttribute('data-r', '')));
    ScrollTrigger.batch('[data-r]', { start: 'top 90%', once: true, onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 1.1, stagger: .07, ease: 'expo.out', overwrite: true }) });
    // band count
    $$('[data-count-to]').forEach(el => ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => { const o = { v: 0 }; gsap.to(o, { v: +el.dataset.countTo, duration: 1.6, ease: 'power2.out', onUpdate: () => el.textContent = Math.round(o.v) + (el.dataset.suffix || '') }); } }));
    // footer wordmark
    gsap.from('.ftr__mark', { xPercent: 8, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.ftr__mark', start: 'top 95%' } });
    setTimeout(() => $$('[data-r]').forEach(el => { if (el.getBoundingClientRect().top < innerHeight && getComputedStyle(el).opacity === '0') gsap.to(el, { opacity: 1, y: 0, duration: .6 }); }), 1800);
  };
  if (document.readyState === 'complete') init(); else addEventListener('load', init);
})();
