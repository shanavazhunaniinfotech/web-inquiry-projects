/* VT Plumbing Group — CRO home page concept */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- icons ---------- */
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
    toilet: ic('<path d="M6 3h6v7H6zM4 10h14a0 0 0 0 1 0 0 6 6 0 0 1-6 6H9a5 5 0 0 1-5-5zM9 16l-1 5h7l-1-5"/>'),
    water: ic('<path d="M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0M12 3v5"/>'),
    calc: ic('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M8 18h2M12 18h4"/>'),
    plus: '+'
  };

  /* ---------- services data (from vtpg.com.au) ---------- */
  const SVC = {
    // maintenance
    ppm: { arm: 'maintenance', ic: 'calendar', t: 'Planned preventative maintenance', d: 'Asset registers and scheduled programs that catch problems before tenants do.' },
    reactive: { arm: 'maintenance', ic: 'drop', t: 'Reactive callouts & leak response', d: 'Fast attendance for burst pipes, blockages and water damage, logged and reported.' },
    backflow: { arm: 'maintenance', ic: 'shield', t: 'Backflow & TMV testing', d: 'Annual testing, tagging and certification to keep your compliance file current.' },
    grease: { arm: 'maintenance', ic: 'grease', t: 'Grease trap & trade waste servicing', d: 'Servicing and pump-outs on schedule, with permit-condition record keeping.' },
    cctv: { arm: 'maintenance', ic: 'cam', t: 'CCTV drain inspection', d: 'Camera surveys and locating to diagnose recurring faults and confirm repairs.' },
    hotwater: { arm: 'maintenance', ic: 'flame', t: 'Commercial hot water systems', d: 'Service, repair and replacement of gas, electric and heat-pump plant.' },
    gas: { arm: 'maintenance', ic: 'gas', t: 'Gas services & leak detection', d: 'Fault-finding, repairs, appliance servicing and compliance for kitchens and plant.' },
    reno: { arm: 'maintenance', ic: 'hammer', t: 'Installations & renovations', d: 'Tenancy alterations, bathroom and kitchen upgrades and small works on occupied sites.' },
    // projects
    civil: { arm: 'projects', ic: 'digger', t: 'Civil drainage', d: 'In-ground drainage, pits, connections and site works coordinated with the civil program.' },
    sewer: { arm: 'projects', ic: 'pipe', t: 'Sewer & stormwater', d: 'Gravity and pumped systems, detention and disposal, approvals and inspections.' },
    pgas: { arm: 'projects', ic: 'gas', t: 'Gas reticulation', d: 'Natural gas and LPG for commercial kitchens, plant and central hot water.' },
    tradewaste: { arm: 'projects', ic: 'waste', t: 'Trade waste systems', d: 'Pre-treatment, grease arrestors and trade waste systems built to permit conditions.' },
    hcw: { arm: 'projects', ic: 'tap', t: 'Hot & cold water services', d: 'Full internal reticulation, plant rooms, tempering and fixture fit-off.' },
    sanitary: { arm: 'projects', ic: 'toilet', t: 'Sanitary fit-off', d: 'Fixtures, tapware and pans installed, commissioned and protected for handover.' },
    watercorp: { arm: 'projects', ic: 'water', t: 'Water Corporation works', d: 'Property connections, extensions and mains work to Water Corporation standards.' },
    estimating: { arm: 'projects', ic: 'calc', t: 'Tender pricing & estimating', d: 'Tender-ready pricing, take-offs and value engineering from our own estimators.' }
  };
  // "Sites like yours often add" — related services for the request drawer
  const PAIRS = {
    backflow: ['ppm', 'hotwater'], grease: ['cctv', 'ppm'], cctv: ['reactive', 'grease'], reactive: ['ppm', 'cctv'],
    ppm: ['backflow', 'grease'], hotwater: ['gas', 'backflow'], gas: ['hotwater', 'ppm'], reno: ['hotwater', 'backflow'],
    civil: ['sewer', 'watercorp'], sewer: ['civil', 'watercorp'], pgas: ['tradewaste', 'hcw'], tradewaste: ['pgas', 'sanitary'],
    hcw: ['sanitary', 'pgas'], sanitary: ['hcw', 'ppm'], watercorp: ['sewer', 'civil'], estimating: ['civil', 'hcw']
  };
  const WHY = {
    ppm: 'Keep it running after handover, by the team that built it',
    backflow: 'Annual certification, sent to your compliance file',
    hotwater: 'Often serviced on the same visit',
    grease: 'Permit records kept for you',
    cctv: 'Find the cause, not just the blockage',
    reactive: 'Same-day crew when something goes wrong',
    gas: 'Same crew, one visit',
    sewer: 'Same crews and plant, one program',
    civil: 'Our own excavators and operators',
    watercorp: 'Connections handled in-house',
    tradewaste: 'Built to permit conditions',
    pgas: 'One hydraulic package, one contractor',
    hcw: 'One hydraulic package, one contractor',
    sanitary: 'Fit-off by the crew that roughed in'
  };

  /* ---------- render service cards ---------- */
  $$('[data-svc-grid]').forEach(grid => {
    const arm = grid.dataset.svcGrid;
    grid.innerHTML = Object.entries(SVC).filter(([, s]) => s.arm === arm).map(([id, s]) => `
      <article class="svc" data-reveal>
        <div class="svc__ic">${I[s.ic]}</div>
        <h4>${s.t}</h4>
        <p>${s.d}</p>
        <button class="svc__add" type="button" data-add="${id}" aria-pressed="false"><span class="pl" aria-hidden="true">+</span><span class="lbl">Add to request</span></button>
      </article>`).join('');
  });

  /* ---------- projects data ---------- */
  const WORK = [
    { img: 'proj-yagan-square', t: 'Yagan Square Redevelopment', d: 'Perth CBD · public realm & retail hydraulics', c: 'commercial', k: 'Landmark' },
    { img: 'proj-the-station', t: 'The Station', d: 'Sewer, stormwater, gas, fire, trade waste', c: 'hospitality', k: 'Hospitality' },
    { img: 'proj-pta-forrestfield', t: 'PTA Forrestfield Bus Depot', d: 'Civil drainage & wash-bay services', c: 'infrastructure', k: 'Infrastructure' },
    { img: 'proj-claremont', t: 'Claremont Quarter', d: 'Retail precinct amenities upgrades', c: 'commercial', k: 'Retail' },
    { img: 'proj-beaufort', t: 'The Beaufort', d: 'Kitchen, gas and trade waste', c: 'hospitality', k: 'Hospitality' },
    { img: 'proj-st-andrews', t: "St Andrew's Grammar", d: 'New facilities & staged upgrades', c: 'education', k: 'Education' },
    { img: 'proj-synergy', t: 'Synergy Data Centre', d: 'Critical infrastructure hydraulics', c: 'infrastructure', k: 'Critical' },
    { img: 'proj-rottnest', t: 'Rottnest Island accommodation', d: 'Remote works & reticulation', c: 'hospitality', k: 'Remote' },
    { img: 'proj-banksia-hill', t: 'Banksia Hill Admission Building', d: 'Government · new facility', c: 'education', k: 'Government' },
    { img: 'proj-qv1', t: 'QV1 Fitout', d: 'Perth CBD tenancy fit-out', c: 'commercial', k: 'Fit-out' },
    { img: 'proj-papl', t: 'Perth Airport T1', d: 'Terminal fit-out services', c: 'infrastructure', k: 'Aviation' },
    { img: 'proj-owstens-hotel', t: "Owsten's Hotel Fremantle", d: 'Sewer, heated & domestic water', c: 'hospitality', k: 'Boutique hotel' }
  ];
  const wg = $('[data-work-grid]');
  wg.innerHTML = WORK.map(w => `
    <article class="wcard" data-cat="${w.c}">
      <img src="assets/${w.img}.jpg" alt="${w.t}" loading="lazy">
      <div class="wcard__body"><span class="wcard__k">${w.k}</span><h3>${w.t}</h3><p>${w.d}</p></div>
    </article>`).join('');
  const firstLayout = () => {
    // keep the big tile layout on the first visible card
    let n = 0;
    $$('.wcard', wg).forEach(c => {
      if (c.classList.contains('is-hidden')) return;
      n++; c.style.gridColumn = ''; c.style.gridRow = '';
    });
  };
  $$('[data-filter]').forEach(b => b.addEventListener('click', () => {
    $$('[data-filter]').forEach(x => x.classList.toggle('is-on', x === b));
    const f = b.dataset.filter;
    const cards = $$('.wcard', wg);
    const apply = () => {
      cards.forEach(c => c.classList.toggle('is-hidden', f !== 'all' && c.dataset.cat !== f));
      // re-order so visible ones get the feature slots
      cards.filter(c => !c.classList.contains('is-hidden')).forEach(c => wg.appendChild(c));
      cards.filter(c => c.classList.contains('is-hidden')).forEach(c => wg.appendChild(c));
      firstLayout();
    };
    apply();
    if (window.gsap && !reduce) {
      gsap.fromTo($$('.wcard:not(.is-hidden)', wg), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .45, stagger: .05, ease: 'power3.out', overwrite: true });
    } else $$('.wcard', wg).forEach(c => { c.style.opacity = 1; c.style.transform = 'none'; });
  }));

  /* ---------- header ---------- */
  const hdr = $('#hdr');
  const mbar = $('[data-mbar]');
  const onScroll = () => {
    const y = window.scrollY;
    hdr.classList.toggle('is-scrolled', y > 10);
    mbar && mbar.classList.toggle('is-on', y > 500);
  };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = $('[data-burger]'), mnav = $('[data-mnav]');
  burger.addEventListener('click', () => {
    const o = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!o)); mnav.classList.toggle('is-open', !o);
  });
  $$('a', mnav).forEach(a => a.addEventListener('click', () => { burger.setAttribute('aria-expanded', 'false'); mnav.classList.remove('is-open'); }));

  /* ---------- tabs ---------- */
  const tabs = $('.tabs');
  const setTab = (name, focus) => {
    tabs.dataset.active = name;
    $$('[data-tab]').forEach(t => t.setAttribute('aria-selected', String(t.dataset.tab === name)));
    $$('[data-panel]').forEach(p => { const on = p.dataset.panel === name; p.hidden = !on; p.classList.toggle('is-active', on); });
    if (focus) $(`[data-tab="${name}"]`).focus();
    if (window.ScrollTrigger) ScrollTrigger.refresh();
    $$('[data-panel="' + name + '"] [data-reveal]').forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; });
  };
  $$('[data-tab]').forEach(t => {
    t.addEventListener('click', () => setTab(t.dataset.tab));
    t.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') setTab(t.dataset.tab === 'projects' ? 'maintenance' : 'projects', true);
    });
  });
  $$('[data-tab-link]').forEach(a => a.addEventListener('click', () => setTab(a.dataset.tabLink)));

  /* ---------- process toggle ---------- */
  $$('[data-proc]').forEach(b => b.addEventListener('click', () => {
    $$('[data-proc]').forEach(x => x.classList.toggle('is-on', x === b));
    $$('[data-proc-list]').forEach(l => l.hidden = l.dataset.procList !== b.dataset.proc);
  }));

  /* ---------- multi-step quote form ---------- */
  const form = $('[data-qform]');
  const qbox = $('.qform');
  let step = 1;
  const labels = { 1: 'Step 1 of 3 · What do you need?', 2: 'Step 2 of 3 · About the site', 3: 'Step 3 of 3 · Where should we reply?' };
  const nextBtn = $('[data-next]'), backBtn = $('[data-back]');
  const typeVal = () => (form.querySelector('input[name="type"]:checked') || {}).value;
  const showStep = n => {
    step = n;
    $$('.qstep', form).forEach(f => f.classList.toggle('is-active', +f.dataset.step === n));
    $('[data-progress]').style.width = (n / 3 * 100) + '%';
    $('[data-step-label]').textContent = labels[n];
    backBtn.hidden = n === 1;
    nextBtn.innerHTML = n === 3 ? 'Send enquiry <span aria-hidden="true">→</span>' : 'Continue <span aria-hidden="true">→</span>';
    const t = typeVal();
    $$('[data-when]', form).forEach(w => w.hidden = !(w.dataset.when === t || (w.dataset.when === 'maintenance' && t === 'urgent')));
    if (n === 2 && t === 'urgent') $('[data-step-label]').textContent = 'Step 2 of 3 · Where is the problem?';
  };
  const valid = () => {
    if (step === 1) {
      if (!typeVal()) { toast('Pick what you need to continue'); return false; }
      return true;
    }
    if (step === 3) {
      let ok = true;
      $$('.qstep[data-step="3"] [required]', form).forEach(i => {
        const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)) || (i.type === 'tel' && i.value.replace(/\D/g, '').length < 8);
        i.classList.toggle('is-bad', bad); if (bad && ok) { i.focus(); ok = false; }
      });
      return ok;
    }
    return true;
  };
  // auto-advance on choice (one less click)
  $$('input[name="type"]', form).forEach(r => r.addEventListener('change', () => {
    $$('.route__card').forEach(c => c.classList.toggle('is-picked', c.dataset.route === r.value));
    setTimeout(() => step === 1 && showStep(2), 260);
  }));
  nextBtn.addEventListener('click', () => {
    if (!valid()) return;
    if (step < 3) return showStep(step + 1);
    // submit (demo — no backend in concept)
    const name = $('#q-name').value.trim().split(' ')[0];
    const t = typeVal();
    $$('.qstep', form).forEach(f => f.classList.remove('is-active'));
    $('[data-qnav]').hidden = true; $('.qform__micro').hidden = true;
    $('[data-done]').hidden = false;
    $('[data-done-name]').textContent = name || 'we’ve got it';
    $('[data-done-msg]').textContent = t === 'projects'
      ? 'Your enquiry is with our estimating team. Email drawings to projects@vtpg.com.au to speed up your price.'
      : t === 'urgent'
        ? 'Service coordination has your job. For a burst pipe right now, please also call (08) 6386 9500.'
        : 'Your request is with service coordination. A real person will be in touch, not a call centre.';
    $('[data-progress]').style.width = '100%';
    $('[data-step-label]').textContent = 'Sent';
  });
  backBtn.addEventListener('click', () => showStep(Math.max(1, step - 1)));
  form.addEventListener('submit', e => e.preventDefault());
  $$('input', form).forEach(i => i.addEventListener('input', () => i.classList.remove('is-bad')));

  // any "route" button picks the path in the hero form and takes the user there
  $$('[data-route]').forEach(b => b.addEventListener('click', () => {
    const v = b.dataset.route;
    const r = form.querySelector(`input[name="type"][value="${v}"]`);
    if (!$('[data-done]').hidden) { /* already sent */ }
    else { r.checked = true; r.dispatchEvent(new Event('change')); }
    const inHero = b.closest('.hero');
    if (!inHero || window.innerWidth < 1100) {
      qbox.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    }
    qbox.classList.remove('flash'); void qbox.offsetWidth; qbox.classList.add('flash');
  }));

  /* ---------- request list drawer (side "cart") ---------- */
  const drawer = $('[data-drawer]'), scrim = $('[data-scrim]');
  const KEY = 'vtpg-request';
  let list = [];
  try { list = JSON.parse(localStorage.getItem(KEY) || '[]').filter(id => SVC[id]); } catch (e) { list = []; }
  let lastFocus = null;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {} };
  const openDrawer = () => {
    lastFocus = document.activeElement;
    scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add('is-on'));
    drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => $('.drawer__x').focus(), 50);
  };
  const closeDrawer = () => {
    scrim.classList.remove('is-on'); setTimeout(() => scrim.hidden = true, 350);
    drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastFocus && lastFocus.focus && lastFocus.focus();
  };
  const render = () => {
    const n = list.length;
    $$('[data-count]').forEach(c => c.textContent = n);
    $('.req-btn').classList.toggle('has-items', n > 0);
    $('[data-count-text]').textContent = n === 1 ? '1 service' : n + ' services';
    $('[data-empty]').hidden = n > 0;
    $('[data-dform]').hidden = n === 0;
    $('[data-dfoot]').hidden = n === 0;
    $('[data-items]').innerHTML = list.map(id => `
      <li class="ditem"><span class="ditem__ic">${I[SVC[id].ic]}</span>
        <div><strong>${SVC[id].t}</strong><span>${SVC[id].arm === 'projects' ? 'VTPG Projects' : 'VTPG Maintenance'}</span></div>
        <button type="button" data-remove="${id}" aria-label="Remove ${SVC[id].t}">Remove</button></li>`).join('');
    // upsells: related services not already in the list
    const sugg = [];
    list.slice().reverse().forEach(id => (PAIRS[id] || []).forEach(p => { if (!list.includes(p) && !sugg.includes(p)) sugg.push(p); }));
    const top = sugg.slice(0, 3);
    $('[data-upsell]').hidden = top.length === 0;
    $('[data-upsell-list]').innerHTML = top.map(id => `
      <li class="up"><span class="ditem__ic">${I[SVC[id].ic]}</span><div><strong>${SVC[id].t}</strong><span>${WHY[id] || SVC[id].d}</span></div>
      <button type="button" data-add="${id}">+ Add</button></li>`).join('');
    $$('.svc__add').forEach(b => {
      const on = list.includes(b.dataset.add);
      b.classList.toggle('is-added', on); b.setAttribute('aria-pressed', String(on));
      b.querySelector('.lbl').textContent = on ? 'Added to request' : 'Add to request';
      b.querySelector('.pl').textContent = on ? '✓' : '+';
    });
  };
  const add = (id, fromDrawer) => {
    if (list.includes(id)) { list = list.filter(x => x !== id); save(); render(); return; }
    list.push(id); save(); render();
    const btn = $('.req-btn'); btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump');
    if (!fromDrawer) {
      if (list.length === 1) openDrawer();
      else toast(`${SVC[id].t} added`, true);
    }
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]');
    if (a) { add(a.dataset.add, !!a.closest('.drawer')); return; }
    const r = e.target.closest('[data-remove]');
    if (r) { list = list.filter(x => x !== r.dataset.remove); save(); render(); return; }
    if (e.target.closest('[data-open-drawer]')) { openDrawer(); return; }
    if (e.target.closest('[data-close-drawer]')) {
      closeDrawer();
      if (e.target.closest('[data-goto-teams]')) $('#teams').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    }
  });
  scrim.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer();
    if (e.key === 'Tab' && drawer.classList.contains('is-open')) {
      const f = $$('button:not([hidden]),input,a[href]', drawer).filter(el => el.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  $('[data-send]').addEventListener('click', () => {
    const df = $('[data-dform]');
    let ok = true;
    $$('[required]', df).forEach(i => {
      const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value));
      i.classList.toggle('is-bad', bad); if (bad && ok) { i.focus(); ok = false; }
    });
    if (!ok) return;
    $('[data-items]').innerHTML = ''; $('[data-upsell]').hidden = true; df.hidden = true; $('[data-dfoot]').hidden = true;
    $('[data-ddone]').hidden = false;
    list = []; save();
    $$('[data-count]').forEach(c => c.textContent = 0); $('.req-btn').classList.remove('has-items');
    $$('.svc__add').forEach(b => { b.classList.remove('is-added'); b.querySelector('.lbl').textContent = 'Add to request'; b.querySelector('.pl').textContent = '+'; });
    setTimeout(() => { $('[data-ddone]').hidden = true; render(); }, 6000);
  });
  render();

  /* ---------- toast ---------- */
  const tEl = $('[data-toast]'); let tT;
  function toast(msg, withView) {
    tEl.innerHTML = `<span>${msg}</span>` + (withView ? '<button type="button" data-open-drawer>View request</button>' : '');
    tEl.classList.add('is-on'); clearTimeout(tT); tT = setTimeout(() => tEl.classList.remove('is-on'), 3200);
  }

  /* ---------- CRO notes (presentation mode) ---------- */
  $$('[data-cro]').forEach((s, i) => {
    const n = document.createElement('div');
    n.className = 'cro-note';
    n.innerHTML = `<b>Why ${String(i + 1).padStart(2, '0')}</b><span>${s.dataset.cro}</span>`;
    const host = s.querySelector('.wrap') && !s.classList.contains('urgent-bar') ? s : s;
    host.prepend(n);
  });
  const croBtn = $('[data-cro-toggle]');
  croBtn.addEventListener('click', () => {
    const on = document.body.classList.toggle('show-cro');
    croBtn.setAttribute('aria-pressed', String(on));
    $('.cro-toggle__t').textContent = on ? 'Hide design notes' : 'Show design notes';
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });
  if (/[?&]notes=1/.test(location.search)) croBtn.click();

  /* ---------- motion (GSAP) ---------- */
  const countUp = el => {
    const to = +el.dataset.countTo, suf = el.dataset.suffix || '';
    if (to === 0 || to > 1000) { el.textContent = to + suf; return; }
    if (!window.gsap || reduce) { el.textContent = to + suf; return; }
    const o = { v: 0 };
    gsap.to(o, { v: to, duration: 1.6, ease: 'power2.out', onUpdate: () => el.textContent = Math.round(o.v) + suf });
  };
  const initMotion = () => {
    if (!window.gsap || reduce) {
      $$('[data-reveal]').forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; });
      $$('[data-count-to]').forEach(el => el.textContent = el.dataset.countTo + (el.dataset.suffix || ''));
      const bar = $('.steps-line__bar span'); if (bar) bar.style.width = '100%';
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    // hero entrance
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hero .eyebrow', { y: 16, opacity: 0, duration: .6 })
      .from('.hero__title .line', { yPercent: 60, opacity: 0, duration: .9, stagger: .1 }, '-=.3')
      .from('.hero__sub', { y: 16, opacity: 0, duration: .6 }, '-=.5')
      .from('.route__card', { y: 24, opacity: 0, duration: .7, stagger: .1 }, '-=.35')
      .from('.hero__trust li', { y: 10, opacity: 0, duration: .5, stagger: .06 }, '-=.4')
      .from('.qform', { y: 40, opacity: 0, duration: 1 }, .35);
    gsap.to('.hero__bg img', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    // generic reveals
    const autoReveal = ['.sec-head', '.panel__intro', '.life__head', '.life__stats', '.sl', '.wcard', '.compare__head', '.ctable', '.proc li', '.pc', '.qcard', '.creds__media', '.creds__text', '.faq__head', '.acc details', '.final__box', '.careers__in', '.work__foot', '.sectors'];
    autoReveal.forEach(s => $$(s).forEach(el => el.setAttribute('data-reveal', '')));
    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 88%', once: true,
      onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: .8, stagger: .08, ease: 'power3.out', overwrite: true })
    });
    // stat counters
    $$('[data-count-to]').forEach(el => ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => countUp(el) }));
    // lifecycle progress line
    gsap.to('.steps-line__bar span', { width: '100%', ease: 'none', scrollTrigger: { trigger: '.steps-line', start: 'top 85%', end: 'top 35%', scrub: true } });
    // comparison rows tick in
    gsap.from('.ctable__row:not(.ctable__row--head) i.ok', { scale: 0, duration: .4, stagger: .08, ease: 'back.out(3)', scrollTrigger: { trigger: '.ctable', start: 'top 75%' } });
    // safety: show anything still hidden after load
    setTimeout(() => $$('[data-reveal]').forEach(el => { if (el.getBoundingClientRect().top < innerHeight) gsap.to(el, { opacity: 1, y: 0, duration: .5 }); }), 1500);
  };
  if (document.readyState === 'complete') initMotion(); else window.addEventListener('load', initMotion);
})();
