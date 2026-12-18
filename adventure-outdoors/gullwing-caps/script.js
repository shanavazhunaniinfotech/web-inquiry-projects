/* =========================================================
   GullWing Caps — homepage concept v2 interactions
   ========================================================= */
(function () {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const money = n => '$' + Number(n).toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const money0 = n => '$' + Math.round(n).toLocaleString('en-CA');
  const CDN = 'https://cdn.shopify.com/s/files/1/0801/3850/2180/files/';
  const img = (file, w) => CDN + file + (file.includes('?') ? '&' : '?') + 'width=' + w;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mq = q => window.matchMedia(q).matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };
  const ICON = id => `<svg width="18" height="18" aria-hidden="true"><use href="#i-${id}"/></svg>`;

  /* ---------------------------------------------------------
     DATA — from the live gullwingcaps.com product feed
     n = caps & campers listing that model, from = lowest price,
     gw = GullWing house cap [price, compare-at] (AEROWING, shortest bed)
  --------------------------------------------------------- */
  const FIT = {
    Ford: {
      'F-150': { y: [2015, 2026], beds: ['5.5 ft', '6.5 ft', '8 ft'], n: 17, from: 1549.99, gw: [2624.24, 2999.24] },
      'F-250': { y: [2017, 2026], beds: ['6.75 ft', '8 ft'], n: 14, from: 1689.99, gw: [2674.24, 2994.24] },
      'F-350': { y: [2017, 2026], beds: ['6.75 ft', '8 ft'], n: 14, from: 1689.99, gw: [2674.24, 2994.24] },
      Ranger: { y: [2019, 2026], beds: ['5 ft'], n: 18, from: 1399.99, gw: [2274.24, 2899.24] },
      Maverick: { y: [2022, 2026], beds: ['4.5 ft'], n: 11, from: 1545.00, gw: [2444.24, 2899.24] }
    },
    Toyota: {
      Tacoma: { y: [2016, 2026], beds: ['5 ft', '6 ft'], n: 22, from: 1399.99, gw: [2544.24, 2824.24], gwOld: [2244.24, 2899.24] },
      Tundra: { y: [2007, 2026], beds: ['5.5 ft', '6.5 ft', '8.1 ft'], n: 17, from: 1549.99, gw: [2444.24, 2794.24] }
    },
    Chevrolet: {
      'Silverado 1500': { y: [2014, 2026], beds: ['5.8 ft', '6.6 ft', '8.2 ft'], n: 13, from: 1549.99, gw: [2374.24, 2999.24] },
      'Silverado 2500HD': { y: [2015, 2026], beds: ['6.9 ft', '8.2 ft'], n: 10, from: 2574.24, gw: [2574.24, 2999.24] },
      'Silverado 3500HD': { y: [2015, 2026], beds: ['6.9 ft', '8.2 ft'], n: 8, from: 2474.24, gw: [2474.24, 3444.24] },
      Colorado: { y: [2015, 2026], beds: ['5.2 ft', '6.2 ft'], n: 17, from: 1399.99, gw: [2394.24, 2899.24] }
    },
    GMC: {
      'Sierra 1500': { y: [2014, 2026], beds: ['5.8 ft', '6.6 ft', '8.2 ft'], n: 14, from: 1549.99, gw: [2374.24, 2999.24] },
      'Sierra 2500HD': { y: [2015, 2026], beds: ['6.9 ft', '8.2 ft'], n: 10, from: 2374.24, gw: [2374.24, 3444.24] },
      'Sierra 3500HD': { y: [2015, 2026], beds: ['6.9 ft', '8.2 ft'], n: 8, from: 2374.24, gw: [2374.24, 3444.24] },
      Canyon: { y: [2015, 2026], beds: ['5.2 ft', '6.2 ft'], n: 16, from: 1399.99, gw: [2394.24, 2899.24] }
    },
    RAM: {
      '1500': { y: [2009, 2026], beds: ['5.7 ft', '6.4 ft', '8 ft'], n: 16, from: 1549.99, gw: [2624.24, 2994.24] },
      '2500': { y: [2010, 2026], beds: ['6.4 ft', '8 ft'], n: 9, from: 1689.99, gw: null },
      '3500': { y: [2010, 2026], beds: ['6.4 ft', '8 ft'], n: 9, from: 1689.99, gw: null }
    },
    Jeep: { Gladiator: { y: [2020, 2026], beds: ['5 ft'], n: 13, from: 1399.99, gw: [2494.24, 2799.24] } },
    Nissan: {
      Frontier: { y: [2005, 2026], beds: ['5 ft', '6 ft'], n: 9, from: 2035.00, gw: [2244.24, 2899.24] },
      Titan: { y: [2016, 2024], beds: ['5.5 ft', '6.5 ft'], n: 2, from: 2245.00, gw: null }
    },
    Honda: { Ridgeline: { y: [2017, 2026], beds: ['5.3 ft'], n: 2, from: 2035.00, gw: null } }
  };
  const MAKE_COUNT = { Ford: 70, GMC: 50, Chevrolet: 48, Toyota: 39, RAM: 34, Jeep: 13, Nissan: 9, Honda: 2 };
  const MAKE_IMG = {
    Ford: 'gullwing-caps-molle-panel-truck-canopy-in-winter-driving.webp?v=1791669003',
    GMC: 'gullwing_caps_sliding_windows_panel_truck_canopy_with_kayak_rack.webp?v=1791678243',
    Chevrolet: 'aerowingchevy_28550c0e-8377-42a2-b434-d5fe391edf3f.webp?v=1793777944',
    Toyota: 'gullwing-caps-molle-panel-truck-canopy-off-roading.webp?v=1791669034',
    RAM: 'gullwing_low_profile_canopy_for_ram_1500-truck_topper_c47cb320-2063-41f5-9be6-cade61dc3ac0.webp?v=1793777913',
    Jeep: 'Jeep-Gladiator-gullwing-aluminum-truck-cap-overland-canopy-2_80bdd486-ee21-4642-aa2a-0b0bbecbfe46.webp?v=1793777883',
    Nissan: 'nissan-frontier-gullwing-aluminum-truck-cap-overland-canopy-1_7df83310-0340-4dcb-9c7a-9eda4b16107c.webp?v=1793777906',
    Honda: 'FLATED-Air-Topper-Honda-Ridgeline-Black-Truck-Side-View.webp?v=1794185535'
  };
  const STYLE = {
    aero: {
      name: 'AEROWING', d: 0, i: '01',
      life: 'gullwing-caps-aerowing-panel-truck-canopy-city-driving.webp?v=1791668946',
      build: 'gullwing-caps-aerowing-panel-truck-canopy-with-rtt.webp?v=1791667177',
      p: 'Smooth, solid aluminum sides. Clean and quiet, with nothing on show. The pick for work trucks and daily drivers.',
      f: 'Work trucks, city driving', alt: 'GullWing cap with smooth AEROWING panels driving at night in the city'
    },
    molle: {
      name: 'MOLLE', d: 70, i: '02',
      life: 'gullwing-caps-molle-panel-truck-canopy-off-roading.webp?v=1791669034',
      build: 'gullwing-caps-molle-panel-truck-canopy-off-roading.webp?v=1791669034',
      p: 'An aluminum mounting panel on the outside. Bolt on recovery boards, a shovel or fuel cans and keep the bed free.',
      f: 'Overland and rooftop tent builds', alt: 'Toyota Tacoma with a GullWing MOLLE cap driving through mud'
    },
    slide: {
      name: 'Sliding Window', d: 170, i: '03',
      life: 'gullwing_caps_sliding_windows_panel_truck_canopy_with_kayak_rack.webp?v=1791678243',
      build: 'gullwing_caps_sliding_windows_panel_truck_canopy_with_kayak_rack.webp?v=1791678243',
      p: 'Tinted sliding side windows for fresh air and light. Great for sleeping in the bed, camping and travelling with a dog.',
      f: 'Camping, pets, road trips', alt: 'GMC Sierra with a GullWing Sliding Window cap and kayaks by a lake'
    }
  };
  const INSTALL = { cap: ['Canopy install', 194.24], light: ['Interior lights install', 144.24], toolbox: ['Toolbox install', 94.24], ladder: ['Ladder install', 74.24], brake: ['Brake lights install', 70.00] };

  const P = {
    'gw-tacoma': { brand: 'GullWing Caps', n: 'GullWing Aluminum Cap', v: 'Toyota Tacoma 2024–26 · 5 ft', price: 2544.24, cmp: 2824.24, img: 'toyota_Tacoma_with_gullwing_caps_aerowing_truck_Canopy.webp?v=1791676573', kind: 'cap', cat: 'alu', fits: ['Toyota|Tacoma'], inst: 'cap' },
    'gw-f150': { brand: 'GullWing Caps', n: 'GullWing Aluminum Cap', v: 'Ford F-150 · 5.5 ft', price: 2624.24, cmp: 2999.24, img: 'ford_f150_with_gullwing_caps_aerowing_truck_Canopy.webp?v=1791676574', kind: 'cap', cat: 'alu', fits: ['Ford|F-150'], inst: 'cap' },
    'ao-maverick': { brand: 'Adventure Outdoors × GullWing', n: 'GullWing Overland Cap', v: 'Ford Maverick · MOLLE', price: 2494.24, cmp: 2799.24, img: 'Ford-Maverick-gullwing-aluminum-truck-cap-overland-canopy-2_f9edd0c1-e893-4fcb-b0a9-dd858c56588b.webp?v=1795024606', kind: 'cap', cat: 'alu', fits: ['Ford|Maverick'], inst: 'cap' },
    'gw-ram-lp': { brand: 'GullWing Caps', n: 'GullWing Low Profile Cap', v: 'RAM 1500 · 5.7 ft', price: 2694.24, cmp: 3424.24, img: 'gullwing_low_profile_canopy_for_ram_1500-truck_topper_c47cb320-2063-41f5-9be6-cade61dc3ac0.webp?v=1793777913', kind: 'cap', cat: 'alu', fits: ['RAM|1500'], inst: 'cap' },
    'ovs-tacoma': { brand: 'OVS', n: 'Explorer Soft Shell Cap', v: 'Toyota Tacoma 2024–27', price: 1399.99, cmp: 0, img: 'ovs-explorer-soft-shell-truck-cap-toyota-tacoma-2024-2027-01.webp?v=1795229095', kind: 'cap', cat: 'soft', fits: ['Toyota|Tacoma'], inst: 'cap' },
    'flated-tacoma': { brand: 'FLATED', n: 'Air-Topper T24 Inflatable Cap', v: 'Toyota Tacoma · 5 & 6 ft', price: 2035.00, cmp: 0, img: 'FLATED-Air-Topper-Toyota-Tacoma-Black-Side-Profile.webp?v=1793737033', kind: 'cap', cat: 'soft', fits: ['Toyota|Tacoma'], inst: null, sku: 'T24 CAP50 CAP60' },
    'atlas-canyon': { brand: 'Atlas Expedition', n: 'Atlas Expedition Truck Cap', v: 'GMC Canyon 2020+', price: 2699.00, cmp: 0, img: 'Atlas_Expedition_truck_cap_Studio_Showcase_a6a0a67f-2fb3-478d-9ac7-16d4652b9eaf.webp?v=1793135477', kind: 'cap', cat: 'alu', fits: ['GMC|Canyon'], inst: 'cap' },
    'smartcap-tacoma': { brand: 'SmartCap', n: 'EVO Stainless Steel Canopy', v: 'Toyota Tacoma · EVOh', price: 4671.00, cmp: 0, img: 'smartcap-evos-sport-stainless-steel-truck-canopy-tacoma-front-three-quarter-s01-ao-toyota-tacoma-full.webp?v=1794983380', kind: 'cap', cat: 'steel', fits: ['Toyota|Tacoma'], inst: 'cap' },
    // accessories
    light: { brand: 'GullWing Caps', n: '12V Interior Light Bar', v: 'Cap accessory', price: 144.24, cmp: 174.24, img: 'Truck_Cap_Interior_Light_Bar-Truck_Topper_12V_Light.webp?v=1787789770', kind: 'acc', inst: 'light', why: 'See your gear at night' },
    sidebox: { brand: 'GullWing Caps', n: 'Side Storage Box', v: 'Cap accessory', price: 299.24, cmp: 349.24, img: 'Truck_Cap_Side_Storage_Box_Modular_Overland_Bed_Cap_Tool_Box.webp?v=1787789769', kind: 'acc', inst: 'toolbox', why: 'Lockable storage behind the door' },
    platform: { brand: 'GullWing Caps', n: 'Roof Platform Rack', v: 'Cap accessory', price: 499.24, cmp: 597.24, img: 'Truck_Cap_Canopy_Platform_Rack-Platform_for_T_Tracks_On_top_of_canopy_right_side.webp?v=1787789768', kind: 'acc', inst: null, why: 'Carry a rooftop tent' },
    roofbars: { brand: 'GullWing Caps', n: 'Roof Bars for T-Tracks', v: 'Cap accessory', price: 344.24, cmp: 394.24, img: 'Truck_Cap_Canopy_Rack-Roof_Bars_for_T-Tracks_1.jpg?v=1787789766', kind: 'acc', inst: null, why: 'Bikes, kayaks and boxes' },
    lprack: { brand: 'GullWing Caps', n: 'Low Profile Roof Rack', v: 'Cap accessory', price: 394.24, cmp: 444.24, img: 'Truck_Cap_Canopy_Rack-Multi_Channel_Roof_Bars_for_T_Tracks.webp?v=1787789771', kind: 'acc', inst: null, why: 'Fits under most garages' },
    ladder: { brand: 'GullWing Caps', n: 'Folding Side Ladder', v: 'Cap accessory', price: 574.24, cmp: 744.24, img: 'olding-truck-side-ladder-aluminum-bed-accessory.webp?v=1787789764', kind: 'acc', inst: 'ladder', why: 'Easy roof access' },
    'sc-loadbars': { brand: 'SmartCap', n: 'SmartCap Load Bars (Pair)', v: 'Cap accessory', price: 431.00, cmp: 0, img: 'smartcap-sa0430-sa0431-load-bars-t-slot-close-up.webp_ed9525bc-a776-410e-a1d6-cfcc752a3e09.webp?v=1794983374', kind: 'acc', inst: null, sku: 'SA0430 SA0431' },
    'flated-brake': { brand: 'FLATED', n: 'Air-Topper 3rd Brake Light Kit', v: 'Cap accessory', price: 85.00, cmp: 0, img: 'FLATED-Air-Topper-LED-Third-Brake-Light-Wiring-Kit.webp?v=1793737037', kind: 'acc', inst: 'brake' }
  };
  const BEST = ['gw-tacoma', 'gw-f150', 'ao-maverick', 'gw-ram-lp', 'ovs-tacoma', 'flated-tacoma', 'atlas-canyon', 'smartcap-tacoma'];
  const BUILD_ACC = ['light', 'sidebox', 'platform', 'roofbars', 'lprack', 'ladder'];
  const UPSELL = ['light', 'sidebox', 'roofbars', 'ladder', 'platform'];

  /* ---------------------------------------------------------
     TOAST
  --------------------------------------------------------- */
  const toastEl = $('#toast');
  let toastT;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('on'), 2800);
  }

  /* ---------------------------------------------------------
     TRUCK STATE
  --------------------------------------------------------- */
  let truck = store.get('gw_truck', null);
  if (truck && !(FIT[truck.make] && FIT[truck.make][truck.model])) truck = null;
  const tKey = t => t ? t.make + '|' + t.model : '';
  const tName = t => t ? `${t.year} ${t.make} ${t.model}` : '';
  const fitInfo = t => t && FIT[t.make] && FIT[t.make][t.model];
  function gwPrice(t) {
    const f = fitInfo(t);
    if (!f || !f.gw) return null;
    if (t.model === 'Tacoma' && +t.year && +t.year < 2024) return f.gwOld;
    return f.gw;
  }
  const fits = (id, t) => t ? (P[id].fits ? P[id].fits.includes(tKey(t)) : true) : null;
  const subs = new Set();
  function setTruck(t, silent) {
    truck = t;
    store.set('gw_truck', t);
    subs.forEach(fn => fn(t));
    if (!silent && t) toast(`Saved: ${tName(t)}`);
  }
  const onTruck = fn => { subs.add(fn); fn(truck); };

  onTruck(t => {
    $$('[data-truck-label]').forEach(el => { el.textContent = t ? `${t.year} ${t.model}` : 'Add my truck'; });
    $$('[data-truck-short]').forEach(el => { el.textContent = t ? t.model : 'My truck'; });
    $('#truckChip').classList.toggle('has-truck', !!t);
  });

  /* ---------------------------------------------------------
     CHAINED SELECTS
  --------------------------------------------------------- */
  function chain(ids, onChange) {
    const [mk, md, yr, bd] = ids.map(id => id && document.getElementById(id));
    const opt = (sel, ph, vals) => {
      sel.innerHTML = `<option value="">${ph}</option>` + vals.map(v => `<option value="${esc(v)}">${esc(v)}</option>`).join('');
    };
    opt(mk, 'Select', Object.keys(FIT));
    const cur = () => FIT[mk.value] && FIT[mk.value][md.value];
    function fillModels() {
      const m = FIT[mk.value];
      opt(md, 'Select', m ? Object.keys(m) : []);
      md.disabled = !m;
      fillYears();
    }
    function fillYears() {
      const f = cur(); const ys = [];
      if (f) for (let y = f.y[1]; y >= f.y[0]; y--) ys.push(y);
      opt(yr, 'Select', ys);
      yr.disabled = !f;
      fillBeds();
    }
    function fillBeds() {
      if (!bd) return onChange();
      const f = cur();
      opt(bd, 'Select', f && yr.value ? f.beds : []);
      bd.disabled = !(f && yr.value);
      if (f && f.beds.length === 1 && yr.value) bd.value = f.beds[0];
      onChange();
    }
    mk.addEventListener('change', fillModels);
    md.addEventListener('change', fillYears);
    yr.addEventListener('change', fillBeds);
    if (bd) bd.addEventListener('change', onChange);
    return {
      get: () => ({ make: mk.value, model: md.value, year: yr.value, bed: bd ? bd.value : (cur() ? cur().beds[0] : '') }),
      set(t) {
        if (!t) { mk.value = ''; fillModels(); return; }
        mk.value = t.make || ''; fillModels();
        if (t.model) { md.value = t.model; fillYears(); }
        if (t.year) { yr.value = t.year; fillBeds(); }
        if (bd && t.bed) { bd.value = t.bed; onChange(); }
      },
      focusNext() { (!mk.value ? mk : !md.value ? md : !yr.value ? yr : (bd && !bd.value ? bd : mk)).focus(); }
    };
  }

  /* ---------------------------------------------------------
     HERO FINDER
  --------------------------------------------------------- */
  const fRes = $('#fRes'), fGo = $('#fGo');
  let finder = null;
  finder = chain(['fMake', 'fModel', 'fYear'], () => {
    const v = finder ? finder.get() : {};
    const f = FIT[v.make] && FIT[v.make][v.model];
    fGo.disabled = !(f && v.year);
    if (f && v.year) {
      const gw = gwPrice(v);
      fRes.innerHTML = `<div class="fres"><span class="fres__n">${f.n}</span><span class="fres__t">caps &amp; campers fit your ${esc(v.year)} ${esc(v.make)} ${esc(v.model)}</span><span class="fres__p">${gw ? `GullWing from <b>${money(gw[0])}</b>` : `From <b>${money(f.from)}</b>`} · ships free in stock</span></div>`;
    } else if (f) {
      fRes.innerHTML = `<p class="finder__hint">${f.n} caps and campers for the ${esc(v.make)} ${esc(v.model)}. Pick your year.</p>`;
    } else if (v.make) {
      fRes.innerHTML = `<p class="finder__hint">${MAKE_COUNT[v.make]} caps and campers for ${esc(v.make)}. Pick your model.</p>`;
    } else {
      fRes.innerHTML = `<p class="finder__hint">279 caps and campers, matched by make, model, year and bed.</p>`;
    }
  });
  if (truck) finder.set(truck);
  $('#finder').addEventListener('submit', e => {
    e.preventDefault();
    const v = finder.get();
    if (!v.year) return;
    setTruck({ make: v.make, model: v.model, year: v.year, bed: (truck && tKey(truck) === tKey(v) && truck.bed) || v.bed });
    setFilter('fit');
    scrollToEl($('#shop'));
  });
  subs.add(t => { if (t) { const v = finder.get(); if (tKey(v) !== tKey(t) || v.year !== t.year) finder.set(t); } });

  function finderJump() {
    scrollToEl($('#top'), () => setTimeout(() => finder.focusNext(), 50));
  }
  $$('[data-finder-jump]').forEach(b => b.addEventListener('click', () => { closeAll(); finderJump(); }));

  /* ---------------------------------------------------------
     MY TRUCK MODAL
  --------------------------------------------------------- */
  const tm = $('#truckModal'), tSave = $('#tSave');
  let tmChain = null;
  tmChain = chain(['tMake', 'tModel', 'tYear', 'tBed'], () => {
    const v = tmChain ? tmChain.get() : {};
    tSave.disabled = !(v.make && v.model && v.year && v.bed);
  });
  function openTruck(pre) {
    tmChain.set(pre || truck);
    openLayer(tm);
    setTimeout(() => tmChain.focusNext(), 60);
  }
  $$('[data-truck-open]').forEach(b => b.addEventListener('click', () => openTruck()));
  $('#tmForm').addEventListener('submit', e => {
    e.preventDefault();
    const v = tmChain.get();
    if (!(v.make && v.model && v.year && v.bed)) return;
    setTruck(v);
    closeAll();
  });
  $('#tClear').addEventListener('click', () => { setTruck(null, true); tmChain.set(null); toast('Saved truck cleared'); });

  /* ---------------------------------------------------------
     LAYERS (cart, search, modal)
  --------------------------------------------------------- */
  const scrim = $('#scrim');
  let open = null, lastFocus = null;
  function openLayer(el) {
    if (open && open !== el) closeAll(true);
    lastFocus = document.activeElement;
    open = el;
    el.hidden = false;
    scrim.hidden = false;
    el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lock');
    if (lenis) lenis.stop();
    requestAnimationFrame(() => requestAnimationFrame(() => { el.classList.add('on'); scrim.classList.add('on'); }));
  }
  function closeAll(keepFocus) {
    if (!open) return;
    const el = open; open = null;
    el.classList.remove('on'); scrim.classList.remove('on');
    el.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lock');
    if (lenis) lenis.start();
    setTimeout(() => { if (!el.classList.contains('on')) { if (el !== $('#cart')) el.hidden = true; if (!open) scrim.hidden = true; } }, 450);
    if (!keepFocus && lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  scrim.addEventListener('click', () => closeAll());
  $$('[data-close]').forEach(b => b.addEventListener('click', () => closeAll()));
  tm.addEventListener('click', e => { if (e.target === tm) closeAll(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeAll();
    if (e.key === '/' && !open && !/input|select|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
  });

  /* ---------------------------------------------------------
     SHOP BY TRUCK
  --------------------------------------------------------- */
  const makesEl = $('#makes');
  makesEl.innerHTML = Object.keys(MAKE_COUNT).map((mk, i) => {
    const models = Object.keys(FIT[mk]);
    return `<li class="make" data-make="${esc(mk)}">
      <button class="make__btn" aria-expanded="false" aria-controls="mk-${i}">
        <span class="make__i mono">${String(i + 1).padStart(2, '0')}</span>
        <span class="make__n">${esc(mk)}<i class="dot" aria-hidden="true"></i></span>
        <span class="make__m">${models.map(esc).join(' · ')}</span>
        <span class="make__c mono">${MAKE_COUNT[mk]} caps</span>
        <span class="make__a" aria-hidden="true">${ICON('arrow')}</span>
      </button>
      <div class="make__drop" id="mk-${i}"><div><div class="models">${models.map(m => `<button class="model" data-model="${esc(m)}">${esc(m)}<small>${FIT[mk][m].n}</small></button>`).join('')}</div></div></div>
    </li>`;
  }).join('');
  makesEl.addEventListener('click', e => {
    const mb = e.target.closest('.model');
    if (mb) { openTruck({ make: mb.closest('.make').dataset.make, model: mb.dataset.model }); return; }
    const b = e.target.closest('.make__btn'); if (!b) return;
    const li = b.parentElement, on = !li.classList.contains('is-open');
    $$('.make.is-open', makesEl).forEach(x => { x.classList.remove('is-open'); x.firstElementChild.setAttribute('aria-expanded', 'false'); });
    li.classList.toggle('is-open', on);
    b.setAttribute('aria-expanded', String(on));
    setTimeout(() => window.ScrollTrigger && ScrollTrigger.refresh(), 600);
  });
  // hover peek (fine pointers only)
  const peek = $('#makesPeek'), peekImg = $('#makesPeekImg');
  if (mq('(hover: hover) and (pointer: fine)') && !reduce) {
    let px = 0, py = 0, cx = 0, cy = 0, raf = 0;
    const loop = () => { cx += (px - cx) * .18; cy += (py - cy) * .18; peek.style.left = cx + 'px'; peek.style.top = cy + 'px'; raf = requestAnimationFrame(loop); };
    makesEl.addEventListener('mousemove', e => { px = e.clientX + 190; py = e.clientY; });
    $$('.make__btn', makesEl).forEach(b => b.addEventListener('mouseenter', e => {
      const mk = b.parentElement.dataset.make;
      const src = img(MAKE_IMG[mk], 640);
      if (peekImg.getAttribute('src') !== src) peekImg.src = src;
      if (!peek.classList.contains('on')) { cx = px = e.clientX + 190; cy = py = e.clientY; }
      peek.classList.add('on');
      if (!raf) loop();
    }));
    makesEl.addEventListener('mouseleave', () => { peek.classList.remove('on'); cancelAnimationFrame(raf); raf = 0; });
    // preload
    Object.values(MAKE_IMG).forEach(f => { const i = new Image(); i.src = img(f, 640); });
  }

  /* ---------------------------------------------------------
     GULL-WING DOOR FRAMES
  --------------------------------------------------------- */
  const frames = $$('.frame'), dsteps = $$('.dstep'), framesCap = $('#framesCap'), doorsBar = $('#doorsBar');
  const CAPS = ['Door · closed', 'Door · open', 'Inside · from the ground'];
  let frameIdx = 0, doorAuto = null;
  function setFrame(i) {
    if (i === frameIdx) return;
    frameIdx = i;
    frames.forEach((f, k) => { f.classList.toggle('is-on', k === i); f.classList.toggle('is-past', k < i); });
    dsteps.forEach((s, k) => { s.classList.toggle('is-on', k === i); s.setAttribute('aria-pressed', String(k === i)); });
    framesCap.textContent = CAPS[i];
    doorsBar.style.width = ((i + 1) / 3 * 100) + '%';
  }
  dsteps.forEach((s, k) => s.addEventListener('click', () => {
    if (doorAuto) { clearInterval(doorAuto); doorAuto = null; }
    if (pinST && pinST.isActive !== undefined && window.ScrollTrigger && lenis && pinST.start !== pinST.end) {
      const y = pinST.start + (pinST.end - pinST.start) * ((k + .5) / 3);
      lenis.scrollTo(y, { duration: 1 });
    }
    setFrame(k);
  }));
  let pinST = null;

  /* ---------------------------------------------------------
     PANEL STYLES
  --------------------------------------------------------- */
  const stabs = $$('.stab'), spanel = $('#stylePanel'), sImg = $('#styleImg');
  let styleCur = 'aero';
  function showStyle(k, focus) {
    if (k === styleCur) return;
    styleCur = k;
    const s = STYLE[k];
    stabs.forEach(t => { const on = t.dataset.style === k; t.classList.toggle('is-on', on); t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus(); });
    spanel.classList.add('is-swapping');
    sImg.classList.add('swap');
    const next = new Image();
    next.src = img(s.life, 1400);
    const apply = () => {
      sImg.src = next.src; sImg.alt = s.alt;
      $('#styleK').textContent = s.i + ' / 03';
      $('#styleH').textContent = s.name;
      $('#styleP').textContent = s.p;
      $('#styleFor').textContent = s.f;
      $('#stylePrice').textContent = s.d ? `+${money(s.d)} vs AEROWING` : 'Base price';
      const cta = $('#styleCta'); cta.dataset.pickStyle = k; cta.querySelector('span').textContent = `Build with ${s.name}`;
      requestAnimationFrame(() => { sImg.classList.remove('swap'); spanel.classList.remove('is-swapping'); });
    };
    let done = false; const go = () => { if (!done) { done = true; setTimeout(apply, 220); } };
    next.onload = go; next.onerror = go; setTimeout(go, 900);
  }
  stabs.forEach((t, i) => {
    t.addEventListener('click', () => showStyle(t.dataset.style));
    t.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const n = stabs[(i + (e.key === 'ArrowRight' ? 1 : stabs.length - 1)) % stabs.length];
      showStyle(n.dataset.style, true);
    });
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-pick-style]');
    if (a) setStyle(a.dataset.pickStyle);
  });

  /* ---------------------------------------------------------
     BEST SELLERS
  --------------------------------------------------------- */
  const grid = $('#grid');
  let filter = 'all';
  function card(id) {
    const p = P[id];
    const off = p.cmp ? Math.round((1 - p.price / p.cmp) * 100) : 0;
    return `<article class="pc" data-id="${id}" data-cat="${p.cat}">
      <div class="pc__img">
        <span class="pc__bdg" data-bdg ${off ? '' : 'hidden'}>Save ${off}%</span>
        <img loading="lazy" src="${img(p.img, 600)}" alt="${esc(p.n + ' for ' + p.v)}" width="600" height="600">
        <button class="pc__add" data-add="${id}" aria-label="Add ${esc(p.n)} to cart">${ICON('plus')}<span>Quick add</span></button>
      </div>
      <p class="pc__brand mono">${esc(p.brand)}</p>
      <h3 class="pc__t">${esc(p.n)}</h3>
      <p class="pc__v">${esc(p.v)}</p>
      <div class="pc__ft"><span class="pc__p">${money(p.price)}${p.cmp ? `<s>${money(p.cmp)}</s>` : ''}</span><span class="pc__fit" data-fit></span></div>
    </article>`;
  }
  grid.innerHTML = BEST.map(card).join('');
  function renderFit() {
    $$('.pc', grid).forEach(c => {
      const id = c.dataset.id, p = P[id], f = fits(id, truck);
      const fe = $('[data-fit]', c), b = $('[data-bdg]', c);
      const off = p.cmp ? Math.round((1 - p.price / p.cmp) * 100) : 0;
      if (f === true) { fe.className = 'pc__fit yes'; fe.innerHTML = `${ICON('check').replace('18', '14').replace('18', '14')}Fits your ${esc(truck.model)}`; b.hidden = false; b.className = 'pc__bdg pc__bdg--fit'; b.innerHTML = '<i class="dot"></i>Fits your truck'; }
      else if (f === false) { fe.className = 'pc__fit no'; fe.textContent = `Not for ${truck.model}`; b.className = 'pc__bdg'; b.textContent = `Save ${off}%`; b.hidden = !off; }
      else { fe.className = 'pc__fit'; fe.textContent = p.inst ? `Install ${money(INSTALL[p.inst][1])}` : 'Ships free'; b.className = 'pc__bdg'; b.textContent = `Save ${off}%`; b.hidden = !off; }
    });
  }
  function applyFilter() {
    let shown = 0;
    $$('.pc', grid).forEach(c => {
      const id = c.dataset.id, p = P[id];
      let ok = true;
      if (filter === 'fit') ok = truck ? fits(id, truck) : true;
      else if (filter === 'alu') ok = p.cat === 'alu';
      else if (filter === 'soft') ok = p.cat === 'soft';
      c.classList.toggle('is-hidden', !ok);
      if (ok) shown++;
    });
    $('#gridEmpty').hidden = shown > 0;
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }
  function setFilter(f) {
    if (f === 'fit' && !truck) { openTruck(); return; }
    filter = f;
    $$('.chip', $('#chips')).forEach(c => { const on = c.dataset.f === f; c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', String(on)); });
    applyFilter();
  }
  $('#chips').addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) setFilter(c.dataset.f); });
  onTruck(() => { renderFit(); if (filter === 'fit' && !truck) setFilter('all'); else applyFilter(); });
  grid.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) addToCart(b.dataset.add, { inst: false }); });

  /* ---------------------------------------------------------
     BUILD YOUR CAP
  --------------------------------------------------------- */
  const cfg = { style: 'aero', acc: new Set(['light']), install: true };
  $('#cfgAcc').innerHTML = BUILD_ACC.map(id => {
    const p = P[id];
    return `<button class="acc${cfg.acc.has(id) ? ' is-on' : ''}" data-acc="${id}" aria-pressed="${cfg.acc.has(id)}">
      <span class="acc__ck">${ICON('check').replace(/18/g, '14')}</span>
      <img loading="lazy" src="${img(p.img, 300)}" alt="" width="150" height="112">
      <b>${esc(p.n)}</b><small>${money(p.price)}</small></button>`;
  }).join('');
  $('#cfgAcc').addEventListener('click', e => {
    const b = e.target.closest('.acc'); if (!b) return;
    const id = b.dataset.acc;
    cfg.acc.has(id) ? cfg.acc.delete(id) : cfg.acc.add(id);
    b.classList.toggle('is-on', cfg.acc.has(id)); b.setAttribute('aria-pressed', String(cfg.acc.has(id)));
    renderBuild();
  });
  function setStyle(k) {
    cfg.style = k;
    $$('#cfgStyle .seg__o').forEach(o => { const on = o.dataset.style === k; o.classList.toggle('is-on', on); o.setAttribute('aria-checked', String(on)); });
    renderBuild();
  }
  $('#cfgStyle').addEventListener('click', e => { const o = e.target.closest('.seg__o'); if (o) setStyle(o.dataset.style); });
  $('#cfgInst').addEventListener('click', e => {
    const o = e.target.closest('.seg__o'); if (!o) return;
    cfg.install = o.dataset.inst === '1';
    $$('#cfgInst .seg__o').forEach(x => { const on = x === o; x.classList.toggle('is-on', on); x.setAttribute('aria-checked', String(on)); });
    renderBuild();
  });
  function buildTruck() { return truck && gwPrice(truck) ? truck : { make: 'Toyota', model: 'Tacoma', year: '2025', bed: '5 ft', example: true }; }
  function buildCalc() {
    const t = buildTruck(), gw = gwPrice(t), s = STYLE[cfg.style];
    const lines = [[`Cap · ${t.make} ${t.model}`, gw[0]]];
    if (s.d) lines.push([`${s.name} panels`, s.d]);
    let save = gw[1] - gw[0], inst = [];
    cfg.acc.forEach(id => { const p = P[id]; lines.push([p.n, p.price]); if (p.cmp) save += p.cmp - p.price; if (p.inst) inst.push(INSTALL[p.inst]); });
    if (cfg.install) { inst.unshift(INSTALL.cap); inst.forEach(i => lines.push([i[0], i[1]])); }
    const total = lines.reduce((a, l) => a + l[1], 0);
    return { t, gw, s, lines, save, total, inst };
  }
  function renderBuild() {
    const b = buildCalc();
    const tEl = $('#cfgTruck');
    if (b.t.example) {
      tEl.innerHTML = `<div><b>Toyota Tacoma</b><p>${truck ? `No GullWing cap for the ${esc(truck.model)} yet. Showing a Tacoma example.` : 'Example truck. Add yours for exact pricing.'}</p></div><button class="btn btn--dark" data-truck-open style="height:44px;padding:0 18px;font-size:14px">${truck ? 'Change truck' : 'Add my truck'}</button>`;
    } else {
      tEl.innerHTML = `<div><b>${esc(tName(b.t))}</b><p>${esc(b.t.bed || '')} bed · fit confirmed</p></div><button class="lnk" data-truck-open>Change</button>`;
    }
    $('[data-truck-open]', tEl).addEventListener('click', () => openTruck());
    $('#sumTitle').textContent = `GullWing Aluminum Cap · ${b.s.name}`;
    $('#sumList').innerHTML = b.lines.map(l => `<li><span>${esc(l[0])}</span><b>${money(l[1])}</b></li>`).join('');
    $('#sumTotal').textContent = money(b.total);
    $('#sumSave').textContent = b.save > 0 ? `You save ${money(b.save)} vs regular price` : '';
    $('#sumMonthly').textContent = money0(b.total / 12);
    $('#cfgInstTxt').textContent = `Cap install ${money(INSTALL.cap[1])}${b.inst.length > 1 ? ' + ' + (b.inst.length - 1) + ' more' : ''}`;
    const src = img(b.s.build, 900), si = $('#sumImg');
    if (si.getAttribute('src') !== src) { si.style.opacity = .3; const n = new Image(); n.onload = n.onerror = () => { si.src = src; si.alt = `GullWing ${b.s.name} cap`; si.style.opacity = 1; }; n.src = src; }
  }
  onTruck(renderBuild);
  $('#sumAdd').addEventListener('click', () => {
    const b = buildCalc();
    const capId = 'build-' + b.t.make + '-' + b.t.model + '-' + cfg.style;
    P[capId] = { brand: 'GullWing Caps', n: `GullWing Aluminum Cap · ${b.s.name}`, v: `${b.t.make} ${b.t.model}${b.t.bed ? ' · ' + b.t.bed : ''}`, price: b.gw[0] + b.s.d, cmp: b.gw[1] + b.s.d, img: b.s.build, kind: 'cap', fits: [tKey(b.t)], inst: 'cap', life: true };
    addToCart(capId, { inst: cfg.install, silent: true });
    cfg.acc.forEach(id => addToCart(id, { inst: cfg.install && !!P[id].inst, silent: true }));
    openCart();
  });

  /* ---------------------------------------------------------
     INSTALL BOOKING
  --------------------------------------------------------- */
  const daysEl = $('#days'), slotsEl = $('#slots'), bookBtn = $('#bookBtn');
  const book = { day: null, slot: null };
  (function () {
    const out = []; const d = new Date(); d.setHours(12);
    while (out.length < 6) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0) out.push(new Date(d)); }
    daysEl.innerHTML = out.map((x, i) => `<button type="button" role="radio" aria-checked="false" class="pill${i === 2 ? ' is-taken' : ''}" data-day="${x.toDateString()}"${i === 2 ? ' disabled aria-label="Fully booked"' : ''}><small>${x.toLocaleDateString('en-CA', { weekday: 'short' })}</small>${x.toLocaleDateString('en-CA', { month: 'short', day: 'numeric' })}</button>`).join('');
  })();
  function renderSlots() {
    const S = ['8:30 am', '10:30 am', '1:00 pm', '3:00 pm'];
    slotsEl.innerHTML = S.map((s, i) => { const taken = book.day && (new Date(book.day).getDate() + i) % 4 === 1; return `<button type="button" role="radio" aria-checked="false" class="pill${taken ? ' is-taken' : ''}" data-slot="${s}"${taken || !book.day ? ' disabled' : ''}>${s}</button>`; }).join('');
  }
  renderSlots();
  function updBook() {
    const [name, price] = $('#svc').value.split('|');
    bookBtn.disabled = !(book.day && book.slot);
    bookBtn.querySelector('span').textContent = book.day && book.slot ? `Request ${book.slot} · ${money(+price)}` : 'Pick a day and time';
  }
  daysEl.addEventListener('click', e => {
    const p = e.target.closest('.pill'); if (!p || p.disabled) return;
    book.day = p.dataset.day; book.slot = null;
    $$('.pill', daysEl).forEach(x => { x.classList.toggle('is-on', x === p); x.setAttribute('aria-checked', String(x === p)); });
    renderSlots(); updBook();
  });
  slotsEl.addEventListener('click', e => {
    const p = e.target.closest('.pill'); if (!p || p.disabled) return;
    book.slot = p.dataset.slot;
    $$('.pill', slotsEl).forEach(x => { x.classList.toggle('is-on', x === p); x.setAttribute('aria-checked', String(x === p)); });
    updBook();
  });
  $('#svc').addEventListener('change', updBook);
  $('#book').addEventListener('submit', e => {
    e.preventDefault();
    if (!(book.day && book.slot)) return;
    const d = new Date(book.day).toLocaleDateString('en-CA', { weekday: 'long', month: 'short', day: 'numeric' });
    toast(`Requested ${d}, ${book.slot}. We'll confirm by text (concept).`);
  });

  /* ---------------------------------------------------------
     REVIEWS
  --------------------------------------------------------- */
  const quotes = $$('.quote'); let qi = 0;
  function showQ(i) {
    qi = (i + quotes.length) % quotes.length;
    quotes.forEach((q, k) => { q.classList.toggle('is-on', k === qi); q.setAttribute('aria-hidden', String(k !== qi)); });
    $('#qCount').textContent = `${String(qi + 1).padStart(2, '0')} / ${String(quotes.length).padStart(2, '0')}`;
  }
  $('#qPrev').addEventListener('click', () => showQ(qi - 1));
  $('#qNext').addEventListener('click', () => showQ(qi + 1));
  showQ(0);

  /* ---------------------------------------------------------
     CART
  --------------------------------------------------------- */
  const SHIP_MIN = 500; // placeholder threshold for accessory-only orders
  let cart = store.get('gw_cart', []).filter(i => P[i.id]);
  let undo = null, undoT;
  const cartEl = $('#cart');
  function saveCart() { store.set('gw_cart', cart.filter(i => !i.id.startsWith('build-'))); }
  function addToCart(id, o = {}) {
    const ex = cart.find(i => i.id === id);
    if (ex) ex.qty++;
    else cart.push({ id, qty: 1, inst: !!o.inst && !!P[id].inst });
    saveCart(); renderCart();
    const cb = $('#cartOpen'); cb.classList.remove('bump'); void cb.offsetWidth; cb.classList.add('bump');
    if (!o.silent) { toast(`Added: ${P[id].n}`); openCart(); }
  }
  function openCart() { renderCart(); openLayer(cartEl); setTimeout(() => cartEl.focus({ preventScroll: true }), 80); }
  $('#cartOpen').addEventListener('click', openCart);
  $$('[data-cart-open]').forEach(b => b.addEventListener('click', openCart));
  function renderCart() {
    const count = cart.reduce((a, i) => a + i.qty, 0);
    $$('[data-cart-count]').forEach(el => { el.textContent = count; });
    $('.cartbtn__n').classList.toggle('on', count > 0);
    const empty = !cart.length;
    $('#cempty').hidden = !empty; $('#cartFt').hidden = empty;
    let goods = 0, save = 0, inst = 0, hasBig = false;
    $('#citems').innerHTML = cart.map(it => {
      const p = P[it.id];
      goods += p.price * it.qty;
      if (p.cmp) save += (p.cmp - p.price) * it.qty;
      if (p.kind === 'cap' || p.kind === 'camper') hasBig = true;
      const ip = p.inst ? INSTALL[p.inst] : null;
      if (it.inst && ip) inst += ip[1] * it.qty;
      return `<li class="ci" data-id="${esc(it.id)}">
        <div class="ci__img"><img src="${img(p.img, 200)}" alt="" width="84" height="84"${p.life ? ' style="object-fit:cover;padding:0;mix-blend-mode:normal"' : ''}></div>
        <div>
          <div class="ci__top"><div><p class="ci__t">${esc(p.n)}</p><p class="ci__v">${esc(p.v)}</p></div><p class="ci__p">${money(p.price * it.qty)}${p.cmp ? `<s>${money(p.cmp * it.qty)}</s>` : ''}</p></div>
          ${ip ? `<label class="sw"><input type="checkbox" data-inst ${it.inst ? 'checked' : ''}><i></i><span>Install in Burnaby <b>+${money(ip[1])}</b></span></label>` : ''}
          <div class="ci__row"><div class="qty"><button data-q="-1" aria-label="Decrease quantity">${ICON('minus').replace(/18/g, '14')}</button><span>${it.qty}</span><button data-q="1" aria-label="Increase quantity">${ICON('plus').replace(/18/g, '14')}</button></div><button class="ci__rm" data-rm>Remove</button></div>
        </div></li>`;
    }).join('');
    // shipping
    const ship = $('#cartShip');
    if (empty) ship.innerHTML = `<p>Free shipping on all in-stock caps.</p><div class="sbar"><i style="width:0%"></i></div>`;
    else if (hasBig || goods >= SHIP_MIN) ship.innerHTML = `<p><b>Free shipping unlocked.</b> ${hasBig ? 'Caps ship free when in stock.' : ''}</p><div class="sbar"><i style="width:100%"></i></div>`;
    else ship.innerHTML = `<p>Add <b>${money(SHIP_MIN - goods)}</b> more for free shipping.</p><div class="sbar"><i style="width:${Math.min(100, goods / SHIP_MIN * 100)}%"></i></div><small>$500 accessory threshold is a placeholder.</small>`;
    // fit
    const fitEl = $('#cartFit');
    const caps = cart.filter(i => P[i.id].kind === 'cap');
    if (caps.length && truck) {
      const bad = caps.filter(i => !fits(i.id, truck));
      fitEl.hidden = false;
      fitEl.className = 'cart__fit' + (bad.length ? ' warn' : '');
      fitEl.innerHTML = bad.length ? `<i class="dot"></i><span>${esc(P[bad[0].id].n)} is not listed for your ${esc(tName(truck))}. <button class="lnk" data-truck-open>Check truck</button></span>` : `<i class="dot"></i><span>Fits your <b>${esc(tName(truck))}</b>${truck.bed ? ' · ' + esc(truck.bed) : ''}</span>`;
      const tb = $('[data-truck-open]', fitEl); if (tb) tb.addEventListener('click', () => openTruck());
    } else if (caps.length) {
      fitEl.hidden = false; fitEl.className = 'cart__fit warn';
      fitEl.innerHTML = `<i class="dot"></i><span>Add your truck so we can confirm fit. <button class="lnk" data-truck-open>Add truck</button></span>`;
      $('[data-truck-open]', fitEl).addEventListener('click', () => openTruck());
    } else fitEl.hidden = true;
    // upsells
    const ups = hasBig ? UPSELL.filter(id => !cart.some(i => i.id === id)).slice(0, 3) : (empty ? [] : ['light', 'roofbars'].filter(id => !cart.some(i => i.id === id)));
    $('#ups').hidden = !ups.length;
    $('#upsList').innerHTML = ups.map(id => { const p = P[id]; return `<li class="up"><img src="${img(p.img, 160)}" alt="" width="56" height="56"><div><b>${esc(p.n)}</b><small>${money(p.price)} · ${esc(p.why || '')}</small></div><button class="up__add" data-up="${id}" aria-label="Add ${esc(p.n)}">${ICON('plus').replace(/18/g, '14')}Add</button></li>`; }).join('');
    // totals
    $('#cSub').textContent = money(goods + inst);
    $('#cSave').textContent = money(save);
    $('#cSaveRow').hidden = save <= 0;
    $('#cShipTxt').textContent = hasBig || goods >= SHIP_MIN ? 'Free' : 'Calculated at checkout';
  }
  $('#citems').addEventListener('click', e => {
    const li = e.target.closest('.ci'); if (!li) return;
    const it = cart.find(i => i.id === li.dataset.id); if (!it) return;
    const q = e.target.closest('[data-q]');
    if (q) { it.qty += +q.dataset.q; if (it.qty < 1) return removeItem(it); saveCart(); renderCart(); }
    if (e.target.closest('[data-rm]')) removeItem(it);
  });
  $('#citems').addEventListener('change', e => {
    if (!e.target.matches('[data-inst]')) return;
    const it = cart.find(i => i.id === e.target.closest('.ci').dataset.id);
    it.inst = e.target.checked; saveCart(); renderCart();
  });
  function removeItem(it) {
    const idx = cart.indexOf(it);
    cart.splice(idx, 1);
    undo = { it, idx };
    saveCart(); renderCart();
    const u = $('#cundo');
    u.hidden = false;
    u.innerHTML = `<span>Removed ${esc(P[it.id].n)}</span><button id="undoBtn">Undo</button>`;
    $('#undoBtn').addEventListener('click', () => {
      if (!undo) return;
      cart.splice(Math.min(undo.idx, cart.length), 0, undo.it);
      undo = null; u.hidden = true; saveCart(); renderCart();
    });
    clearTimeout(undoT); undoT = setTimeout(() => { u.hidden = true; undo = null; }, 6000);
  }
  $('#upsList').addEventListener('click', e => { const b = e.target.closest('[data-up]'); if (b) { addToCart(b.dataset.up, { inst: !!P[b.dataset.up].inst, silent: true }); toast(`Added: ${P[b.dataset.up].n}`); } });
  $('#checkout').addEventListener('click', () => toast('Concept: this would go to Shopify checkout.'));
  $$('[data-pay]').forEach(b => b.addEventListener('click', () => toast(`Concept: this would open ${b.dataset.pay}.`)));
  subs.add(renderCart);
  renderCart();

  /* ---------------------------------------------------------
     SEARCH
  --------------------------------------------------------- */
  const sEl = $('#search'), q = $('#q'), qRes = $('#qRes');
  function openSearch() { openLayer(sEl); setTimeout(() => q.focus(), 60); runSearch(); }
  $('#searchOpen').addEventListener('click', openSearch);
  function hl(s, term) { if (!term) return esc(s); const i = s.toLowerCase().indexOf(term.toLowerCase()); return i < 0 ? esc(s) : esc(s.slice(0, i)) + '<mark>' + esc(s.slice(i, i + term.length)) + '</mark>' + esc(s.slice(i + term.length)); }
  function runSearch() {
    const term = q.value.trim();
    if (!term) { qRes.innerHTML = ''; return; }
    const t = term.toLowerCase().replace(/[-\s]/g, '');
    const norm = s => String(s || '').toLowerCase().replace(/[-\s]/g, '');
    const hits = Object.keys(P).filter(id => !id.startsWith('build-')).filter(id => {
      const p = P[id];
      return [p.n, p.v, p.brand, p.sku, (p.fits || []).join(' '), p.cat === 'alu' ? 'aluminum hard shell molle aerowing' : '', p.cat === 'soft' ? 'soft shell inflatable' : ''].some(x => norm(x).includes(t));
    }).slice(0, 8);
    const truckHits = [];
    Object.keys(FIT).forEach(mk => Object.keys(FIT[mk]).forEach(md => { if (norm(mk + md).includes(t) || norm(md).includes(t)) truckHits.push([mk, md]); }));
    let html = truckHits.slice(0, 3).map(([mk, md]) => `<li><button class="sr__i" data-truck="${esc(mk)}|${esc(md)}"><img src="${img(MAKE_IMG[mk], 160)}" alt="" style="object-fit:cover;padding:0"><span><b>${hl(mk + ' ' + md, term)}</b><small>${FIT[mk][md].n} caps &amp; campers fit · set as my truck</small></span><span class="sr__p">${money(FIT[mk][md].from)}+</span></button></li>`).join('');
    html += hits.map(id => { const p = P[id]; return `<li><button class="sr__i" data-pid="${id}"><img src="${img(p.img, 160)}" alt=""><span><b>${hl(p.n, term)}</b><small>${hl(p.brand + ' · ' + p.v, term)}${p.sku ? ' · Part ' + hl(p.sku, term) : ''}</small></span><span class="sr__p">${money(p.price)}</span></button></li>`; }).join('');
    qRes.innerHTML = html || `<li class="sr__none">No match for "${esc(term)}". Try a truck (Tacoma), a style (MOLLE) or a part number (SA0430).</li>`;
  }
  q.addEventListener('input', runSearch);
  $('#qSug').addEventListener('click', e => { const c = e.target.closest('[data-q]'); if (c) { q.value = c.dataset.q; runSearch(); q.focus(); } });
  qRes.addEventListener('click', e => {
    const b = e.target.closest('.sr__i'); if (!b) return;
    if (b.dataset.pid) { addToCart(b.dataset.pid); }
    else { const [mk, md] = b.dataset.truck.split('|'); openTruck({ make: mk, model: md }); }
  });

  /* ---------------------------------------------------------
     MOBILE BAR + HEADER STATE
  --------------------------------------------------------- */
  const hdr = $('#hdr'), mbar = $('#mbar'), hero = $('#top');
  function onScroll() {
    const y = window.scrollY;
    hdr.classList.toggle('is-solid', y > 24);
    mbar.classList.toggle('show', y > hero.offsetHeight - 200);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------------------------------------------------
     DESIGN NOTES
  --------------------------------------------------------- */
  const NOTES = {
    hero: ['"Will this fit my truck?" is the first question. We answer it on the first screen with a 3-step fit check, over a real photo of the product in use.', ['Fit check starts vs completions', '"See caps for my truck" clicks', 'Homepage bounce rate'], 'Custom "Hero + fit check" section. Image, heading and trust items are blocks. Make / model / year come from a "Fitment" metaobject, so staff add trucks in admin, no code.'],
    makes: ['Many people think "I have a Ford" before they know the trim. A big, calm list is the fastest way in, and the counts show the range is real.', ['Clicks per make', 'Model clicks → truck saved'], 'Section with one block per make. Counts read from smart collections tagged by make. Model chips come from the Fitment metaobject.'],
    doors: ['The gull-wing door is what makes this cap different. Showing closed → open → inside explains it in seconds without a spec sheet.', ['Scroll depth through the 3 steps', 'Step clicks', 'Clicks into Build'], '"Feature story" section: 3 step blocks, each with an image and text. Pin and scroll effects are progressive, the section works without them.'],
    styles: ['Choosing a side panel is the main decision on the product page. Making it here, with the real upcharge, means fewer people stall later.', ['Tab switches', '"Build with…" clicks per style'], 'Tabs section with 3 blocks linked to the cap "Style" variant option. Upcharge reads from variant prices.'],
    best: ['Calm cards: one badge, one price, one line about fit or install. "Fits my truck" uses the saved truck so people only see what works.', ['Quick-add rate', '"Fits my truck" filter use', 'Add-to-cart from homepage'], '"Featured collection" with a filter block. Fit badge reads a product "fits" metafield (list of Fitment metaobjects).'],
    compare: ['People compare cap types in other tabs. A short, honest table keeps them here and points to the best value.', ['Scroll on mobile table', '"Build a GullWing cap" clicks'], 'Comparison section powered by a "Cap type" metaobject (price from, access, security, roof load, install). Highlighted column is a setting.'],
    build: ['A $2,500+ decision feels safer when the total, savings and install are clear before checkout. One button adds the full build.', ['Builds started vs added to cart', 'Average build value', 'Attach rate of accessories and install'], 'Section or app block using the Ajax Cart API to add cap variant + accessories + install products in one call. Accessory list is a product list setting.'],
    install: ['Local install is a big reason to buy here and not online. Real prices and a time picker turn "maybe" into a booked visit.', ['Slot requests', 'Directions and call clicks'], 'Install services are products (real prices). The time picker connects to a booking app or calendar. Address is a shop metafield.'],
    reviews: ['One real quote, big, is stronger than a wall of stars. It talks about "no pressure", the main worry with a big purchase.', ['Review carousel clicks', 'Conversion of visitors who reach this section'], 'Reviews app block (Judge.me / Okendo) plus a Google rating block. Placeholder quotes are replaced by real reviews.'],
    xsell: ['Cap buyers need racks, boxes and tents next. Sending them to the sister store keeps the sale in the family and fills one install visit.', ['Clicks to Adventure Outdoors', 'Cross-store orders'], 'Image banner section with a link setting. Could use Shopify Markets or a shared customer account across both stores.'],
    faq: ['These are the questions that stop people at checkout. Answering them here cuts calls and abandoned carts.', ['Which questions get opened', 'Calls from this section'], 'Collapsible content section, one block per question. FAQ schema for Google rich results.'],
    final: ['A last, clear way back to the fit check for people who scrolled the whole page.', ['Clicks on "Check my truck"', 'Calls'], 'Image banner section with two button blocks.']
  };
  const notesBtn = $('#notesBtn');
  function setNotes(on) {
    notesBtn.setAttribute('aria-pressed', String(on));
    notesBtn.querySelector('span').textContent = on ? 'Hide notes' : 'Why this layout?';
    $$('.dnote-wrap').forEach(n => n.remove());
    if (on) {
      $$('[data-note]').forEach(sec => {
        const d = NOTES[sec.dataset.note]; if (!d) return;
        const holder = document.createElement('div');
        holder.className = 'wrap dnote-wrap';
        holder.innerHTML = `<aside class="dnote" aria-label="Design note"><p class="dnote__h"><b>Note</b>${esc(sec.dataset.note)}</p><div class="dnote__g">
          <div><h4>Why it's here</h4><p>${esc(d[0])}</p></div>
          <div><h4>What we'd measure</h4><ul>${d[1].map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
          <div><h4>Shopify build</h4><p>${esc(d[2])}</p></div></div></aside>`;
        sec.insertBefore(holder, sec.firstElementChild);
      });
    }
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }
  notesBtn.addEventListener('click', () => {
    const on = notesBtn.getAttribute('aria-pressed') !== 'true';
    setNotes(on);
    const u = new URL(location.href);
    on ? u.searchParams.set('notes', '1') : u.searchParams.delete('notes');
    history.replaceState(null, '', u);
  });

  /* ---------------------------------------------------------
     SCROLL HELPERS
  --------------------------------------------------------- */
  let lenis = null;
  function scrollToEl(el, cb) {
    if (!el) return;
    const off = el.id === 'top' ? 0 : -70;
    if (lenis) lenis.scrollTo(el.id === 'top' ? 0 : el, { offset: off, duration: 1.2, onComplete: cb });
    else { el.id === 'top' ? window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }) : el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); if (cb) setTimeout(cb, reduce ? 0 : 700); }
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const h = a.getAttribute('href');
    const t = h === '#top' ? $('#top') : document.querySelector(h);
    if (!t) return;
    e.preventDefault();
    closeAll(true);
    scrollToEl(t);
  });

  /* ---------------------------------------------------------
     MOTION (progressive — content is visible without it)
  --------------------------------------------------------- */
  function splitLines(el) {
    // wrap each <br>-separated chunk in a mask line
    const parts = el.innerHTML.split(/<br\s*\/?>/i);
    el.innerHTML = parts.map(p => `<span class="line"><span>${p}</span></span>`).join('');
    return $$('.line > span', el);
  }
  function mobileDoorsAuto() {
    if (reduce) return;
    const sec = $('#doors');
    new IntersectionObserver(([en]) => {
      if (en.isIntersecting && !doorAuto) doorAuto = setInterval(() => setFrame((frameIdx + 1) % 3), 3200);
      else if (!en.isIntersecting && doorAuto) { clearInterval(doorAuto); doorAuto = null; }
    }, { threshold: .5 }).observe(sec);
  }

  function initMotion() {
    const G = window.gsap, ST = window.ScrollTrigger;
    if (!G || !ST || reduce) { if (!mq('(min-width: 961px)')) mobileDoorsAuto(); return; }
    G.registerPlugin(ST);

    if (window.Lenis) {
      lenis = new window.Lenis({ duration: 1.1, smoothWheel: true });
      lenis.on('scroll', ST.update);
      G.ticker.add(t => lenis.raf(t * 1000));
      G.ticker.lagSmoothing(0);
    }

    // hero intro
    const hh = splitLines($('.hero__h'));
    const heroTl = G.timeline({ defaults: { ease: 'expo.out' } });
    heroTl.from('.hero__img', { scale: 1.14, duration: 2.4, ease: 'power3.out' }, 0)
      .from(hh, { yPercent: 110, duration: 1.3, stagger: .1 }, .15)
      .from('.hero [data-fade]', { y: 24, autoAlpha: 0, duration: 1, stagger: .1 }, .5)
      .from('.hdr__in > *', { y: -12, autoAlpha: 0, duration: .8, stagger: .06 }, .3);
    G.to('.hero__img', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    // headline line reveals
    $$('[data-split]').forEach(el => {
      if (el.closest('.hero')) return;
      const lines = splitLines(el);
      G.from(lines, { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });
    $$('[data-fade]').forEach(el => {
      if (el.closest('.hero')) return;
      G.from(el, { y: 20, autoAlpha: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });
    // clip reveals
    $$('[data-clip]').forEach(el => {
      G.fromTo(el, { clipPath: 'inset(12% 8% 12% 8% round 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 22px)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true }, clearProps: 'clipPath' });
      const im = $('img', el);
      if (im) G.from(im, { scale: 1.18, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
    });
    // parallax photos
    $$('[data-parallax]').forEach(im => {
      G.fromTo(im, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: im.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    // list + grid staggers
    ST.batch('.make', { start: 'top 92%', once: true, onEnter: b => G.from(b, { y: 30, autoAlpha: 0, duration: .9, ease: 'power3.out', stagger: .06 }) });
    ST.batch('.pc', { start: 'top 92%', once: true, onEnter: b => G.from(b, { y: 40, autoAlpha: 0, duration: 1, ease: 'power3.out', stagger: .08 }) });
    ST.batch('.ctab tbody tr, .qa', { start: 'top 94%', once: true, onEnter: b => G.from(b, { y: 16, autoAlpha: 0, duration: .7, ease: 'power3.out', stagger: .05 }) });
    G.from('.sum', { y: 40, autoAlpha: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.cfg', start: 'top 80%', once: true } });

    // gull-wing door: pinned story on desktop
    const mm = G.matchMedia();
    mm.add('(min-width: 961px)', () => {
      pinST = ST.create({
        trigger: '#doorsPin', start: 'center center', end: '+=1500', pin: true, anticipatePin: 1,
        onUpdate: s => setFrame(Math.min(2, Math.floor(s.progress * 3))),
        onLeaveBack: () => setFrame(0)
      });
      const sc = G.fromTo('.frames', { scale: .92 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '#doors', start: 'top bottom', end: 'top top', scrub: true } });
      return () => { pinST && pinST.kill(); pinST = null; sc.scrollTrigger && sc.scrollTrigger.kill(); };
    });
    mm.add('(max-width: 960px)', () => { mobileDoorsAuto(); });

    window.addEventListener('load', () => ST.refresh());
  }

  function boot() {
    try { initMotion(); } catch (err) { console.warn('Motion skipped:', err); }
    if (new URLSearchParams(location.search).get('notes') === '1') setNotes(true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
