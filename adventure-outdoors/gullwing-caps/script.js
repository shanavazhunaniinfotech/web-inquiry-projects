/* =========================================================
   GullWing Caps — homepage concept interactions
   ========================================================= */
(function () {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const money = n => '$' + Number(n).toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const CDN = 'https://cdn.shopify.com/s/files/1/0801/3850/2180/files/';
  const img = (file, w) => CDN + file + (file.includes('?') ? '&' : '?') + 'width=' + w;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };

  /* ---------------------------------------------------------
     DATA (from the live gullwingcaps.com product feed)
     n = caps & campers listing that model, from = lowest price,
     gw = GullWing house-brand cap [price, compare-at] (AEROWING, shortest bed)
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
  const STYLE = {
    aero: { name: 'AEROWING', d: 0, studio: 'gullwing-caps-aerowing-panel-canopy.webp?v=1791667480', life: 'gullwing-caps-aerowing-panel-truck-canopy-with-rtt.webp?v=1791667177' },
    molle: { name: 'MOLLE Panel', d: 70, studio: 'gullwing-caps-Molle-panel-canopy.webp?v=1791667445', life: 'gullwing-caps-molle-panel-truck-canopy-off-roading.webp?v=1791669034' },
    slide: { name: 'Sliding Window', d: 170, studio: 'gullwing-caps-sliding-window-canopy.webp?v=1791667407', life: 'gullwing_caps_sliding_windows_panel_truck_canopy_with_kayak_rack.webp?v=1791678243' }
  };
  const INSTALL = { cap: ['Canopy install', 194.24], light: ['Interior lights install', 144.24], toolbox: ['Toolbox install', 94.24], ladder: ['Ladder install', 74.24], brake: ['Brake lights install', 70.00] };

  const P = {
    'gw-tacoma': { brand: 'GullWing Caps', t: 'GullWing Aluminum Truck Cap — Toyota Tacoma 2024–2026', v: '5 ft · AEROWING · Preorder', price: 2544.24, cmp: 2824.24, img: 'toyota_Tacoma_with_gullwing_caps_aerowing_truck_Canopy.webp?v=1791676573', kind: 'cap', cat: 'alu', house: 1, fits: ['Toyota|Tacoma'], inst: 'cap' },
    'gw-f150': { brand: 'GullWing Caps', t: 'GullWing Aluminum Truck Cap — Ford F-150', v: '5.5 ft · AEROWING · Preorder', price: 2624.24, cmp: 2999.24, img: 'ford_f150_with_gullwing_caps_aerowing_truck_Canopy.webp?v=1791676574', kind: 'cap', cat: 'alu', house: 1, fits: ['Ford|F-150'], inst: 'cap' },
    'gw-ram-lp': { brand: 'GullWing Caps', t: 'GullWing Aluminum Low Profile Truck Cap — RAM 1500', v: '5.7 ft · Low profile', price: 2694.24, cmp: 3424.24, img: 'gullwing_low_profile_canopy_for_ram_1500-truck_topper_c47cb320-2063-41f5-9be6-cade61dc3ac0.webp?v=1793777913', kind: 'cap', cat: 'alu', house: 1, fits: ['RAM|1500'], inst: 'cap' },
    'ao-maverick': { brand: 'Adventure Outdoors × GullWing', t: 'GullWing Aluminum Truck Cap — Ford Maverick (Overland)', v: 'MOLLE panels · Preorder', price: 2494.24, cmp: 2799.24, img: 'Ford-Maverick-gullwing-aluminum-truck-cap-overland-canopy-2_f9edd0c1-e893-4fcb-b0a9-dd858c56588b.webp?v=1795024606', kind: 'cap', cat: 'alu', house: 1, fits: ['Ford|Maverick'], inst: 'cap' },
    'ovs-tacoma': { brand: 'OVS', t: 'OVS Explorer Soft Shell Truck Cap — Toyota Tacoma 2024–2027', v: 'Soft shell', price: 1399.99, cmp: 0, img: 'ovs-explorer-soft-shell-truck-cap-toyota-tacoma-2024-2027-01.webp?v=1795229095', kind: 'cap', cat: 'soft', fits: ['Toyota|Tacoma'], inst: 'cap' },
    'flated-tacoma': { brand: 'FLATED', t: 'FLATED Air-Topper T24 Inflatable Truck Cap — Toyota Tacoma 5 & 6 ft', v: 'Mid-short · inflatable', price: 2035.00, cmp: 0, img: 'FLATED-Air-Topper-Toyota-Tacoma-Black-Side-Profile.webp?v=1793737033', kind: 'cap', cat: 'soft', fits: ['Toyota|Tacoma'], inst: null, sku: 'T24 CAP50 CAP60' },
    'atlas-canyon': { brand: 'Atlas Expedition', t: 'Atlas Expedition Truck Cap — GMC Canyon 2020+', v: 'Aluminum', price: 2699.00, cmp: 0, img: 'Atlas_Expedition_truck_cap_Studio_Showcase_a6a0a67f-2fb3-478d-9ac7-16d4652b9eaf.webp?v=1793135477', kind: 'cap', cat: 'alu', fits: ['GMC|Canyon'], inst: 'cap' },
    'smartcap-tacoma': { brand: 'SmartCap', t: 'SmartCap EVO Stainless Steel Truck Canopy — Toyota Tacoma', v: 'EVOh Hatchback', price: 4671.00, cmp: 0, img: 'smartcap-evos-sport-stainless-steel-truck-canopy-tacoma-front-three-quarter-s01-ao-toyota-tacoma-full.webp?v=1794983380', kind: 'cap', cat: 'steel', fits: ['Toyota|Tacoma'], inst: 'cap' },
    'atlas-rove': { brand: 'Atlas Expedition', t: 'Atlas Expedition Rove Camper — Canopy Hybrid', v: 'Available now', price: 3000.00, cmp: 0, img: 'atlas-expedition-rove-low-profile-truck-canopy-camper-closed-front_ce03adf4-529a-491d-a7d3-b670c02c1227.webp?v=1795211723', kind: 'camper', cat: 'camper', fits: ['Toyota|Tacoma', 'Toyota|Tundra', 'RAM|1500', 'RAM|2500', 'RAM|3500', 'Nissan|Frontier', 'Jeep|Gladiator'], inst: 'cap' },
    'atlas-popup': { brand: 'Atlas Expedition', t: 'Atlas Expedition Pop-Up Truck Camper — Silverado 2500 & 3500', v: 'Fully loaded · available now', price: 5000.00, cmp: 0, img: 'atlas-expedition-summit-truck-camper-rear-campsite_3bb0f28b-4023-47a5-b9c7-901444fe4a94.webp?v=1794706397', kind: 'camper', cat: 'camper', fits: ['Chevrolet|Silverado 2500HD', 'Chevrolet|Silverado 3500HD'], inst: null },
    // accessories
    'light': { brand: 'GullWing Caps', t: '12V Truck Cap Interior Light Bar', v: 'Accessory', price: 144.24, cmp: 174.24, img: 'Truck_Cap_Interior_Light_Bar-Truck_Topper_12V_Light.webp?v=1787789770', kind: 'acc', inst: 'light', why: 'See your gear at night' },
    'sidebox': { brand: 'GullWing Caps', t: 'Truck Cap Side Storage Box', v: 'Accessory', price: 299.24, cmp: 349.24, img: 'Truck_Cap_Side_Storage_Box_Modular_Overland_Bed_Cap_Tool_Box.webp?v=1787789769', kind: 'acc', inst: 'toolbox', why: 'Lockable storage behind the gull-wing door' },
    'platform': { brand: 'GullWing Caps', t: 'Truck Cap Roof Platform Rack', v: 'Accessory', price: 499.24, cmp: 597.24, img: 'Truck_Cap_Canopy_Platform_Rack-Platform_for_T_Tracks_On_top_of_canopy_right_side.webp?v=1787789768', kind: 'acc', inst: null, why: 'Carry a rooftop tent or gear' },
    'roofbars': { brand: 'GullWing Caps', t: 'Truck Cap Roof Bars for T-Tracks', v: 'Accessory', price: 344.24, cmp: 394.24, img: 'Truck_Cap_Canopy_Rack-Roof_Bars_for_T-Tracks_1.jpg?v=1787789766', kind: 'acc', inst: null, why: 'Bikes, kayaks and boxes' },
    'lprack': { brand: 'GullWing Caps', t: 'Low Profile Truck Cap Roof Rack', v: 'Accessory', price: 394.24, cmp: 444.24, img: 'Truck_Cap_Canopy_Rack-Multi_Channel_Roof_Bars_for_T_Tracks.webp?v=1787789771', kind: 'acc', inst: null, why: 'Fits under most garages' },
    'ladder': { brand: 'GullWing Caps', t: 'Folding Aluminum Truck Cap Side Ladder', v: 'Accessory', price: 574.24, cmp: 744.24, img: 'olding-truck-side-ladder-aluminum-bed-accessory.webp?v=1787789764', kind: 'acc', inst: 'ladder', why: 'Easy roof access' },
    'rc-bars': { brand: 'Rough Country', t: 'Rough Country Bed Cap Crossbars — Adjustable 42" & 47" T-Slot', v: 'Accessory', price: 359.95, cmp: 0, img: 'Rough-Country-Adjustable-Truck-Cap-Crossbars-Installed-On-Truck-Cap.webp?v=1793408570', kind: 'acc', inst: null },
    'flated-brake': { brand: 'FLATED', t: 'FLATED Universal 3rd Brake Light Kit — Air-Topper', v: 'Accessory', price: 85.00, cmp: 0, img: 'FLATED-Air-Topper-LED-Third-Brake-Light-Wiring-Kit.webp?v=1793737037', kind: 'acc', inst: 'brake' },
    'sc-loadbars': { brand: 'SmartCap', t: 'SmartCap Load Bars — Aluminum Roof Rack Crossbars (Pair)', v: 'Accessory', price: 431.00, cmp: 0, img: 'smartcap-sa0430-sa0431-load-bars-t-slot-close-up.webp_ed9525bc-a776-410e-a1d6-cfcc752a3e09.webp?v=1794983374', kind: 'acc', inst: null, sku: 'SA0430 SA0431' }
  };
  const BEST = ['gw-tacoma', 'gw-f150', 'ao-maverick', 'gw-ram-lp', 'ovs-tacoma', 'flated-tacoma', 'atlas-canyon', 'smartcap-tacoma'];
  const BUILD_ACC = ['light', 'sidebox', 'platform', 'roofbars', 'lprack', 'ladder'];

  /* ---------------------------------------------------------
     TRUCK STATE
  --------------------------------------------------------- */
  let truck = store.get('gw_truck', null);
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
    if (!silent && t) toast(`Saved: ${tName(t)} · ${t.bed}`);
  }
  const onTruck = fn => { subs.add(fn); fn(truck); };

  /* ---------------------------------------------------------
     CHAINED SELECTS (finder, configurator, modal)
  --------------------------------------------------------- */
  function chain(ids, onChange) {
    const [mk, md, yr, bd] = ids.map(id => document.getElementById(id));
    const opt = (sel, ph, vals) => {
      sel.innerHTML = `<option value="">${ph}</option>` + vals.map(v => `<option value="${esc(v)}">${esc(v)}</option>`).join('');
    };
    opt(mk, 'Select make', Object.keys(FIT));
    function fillModels() {
      const m = FIT[mk.value];
      opt(md, 'Select model', m ? Object.keys(m) : []);
      md.disabled = !m;
      fillYears();
    }
    function fillYears() {
      const f = FIT[mk.value] && FIT[mk.value][md.value];
      const ys = [];
      if (f) for (let y = f.y[1]; y >= f.y[0]; y--) ys.push(y);
      opt(yr, 'Year', ys);
      yr.disabled = !f;
      fillBeds();
    }
    function fillBeds() {
      const f = FIT[mk.value] && FIT[mk.value][md.value];
      opt(bd, 'Bed', f && yr.value ? f.beds : []);
      bd.disabled = !(f && yr.value);
      if (f && yr.value && f.beds.length === 1) bd.value = f.beds[0];
    }
    const val = () => ({ make: mk.value, model: md.value, year: yr.value, bed: bd.value });
    const emit = () => onChange && onChange(val());
    mk.addEventListener('change', () => { fillModels(); emit(); });
    md.addEventListener('change', () => { fillYears(); emit(); });
    yr.addEventListener('change', () => { fillBeds(); emit(); });
    bd.addEventListener('change', emit);
    return {
      set(t) {
        if (!t) { mk.value = ''; fillModels(); emit(); return; }
        mk.value = t.make || ''; fillModels();
        if (t.model) { md.value = t.model; fillYears(); }
        if (t.year) { yr.value = t.year; fillBeds(); }
        if (t.bed) bd.value = t.bed;
        emit();
      },
      val, els: { mk, md, yr, bd }
    };
  }
  const complete = v => v && v.make && v.model && v.year && v.bed;

  /* ---------------------------------------------------------
     ANNOUNCEMENT BAR
  --------------------------------------------------------- */
  (function ann() {
    const msgs = $$('.ann__msg');
    let i = 0, paused = false;
    const bar = $('.ann');
    bar.addEventListener('mouseenter', () => paused = true);
    bar.addEventListener('mouseleave', () => paused = false);
    bar.addEventListener('focusin', () => paused = true);
    bar.addEventListener('focusout', () => paused = false);
    if (reduce) return;
    setInterval(() => {
      if (paused || document.hidden) return;
      const cur = msgs[i];
      cur.classList.remove('is-on'); cur.classList.add('is-out');
      setTimeout(() => cur.classList.remove('is-out'), 500);
      i = (i + 1) % msgs.length;
      msgs[i].classList.add('is-on');
    }, 4200);
  })();

  /* ---------------------------------------------------------
     HEADER: mega menu, burger
  --------------------------------------------------------- */
  (function header() {
    const items = $$('.has-mega');
    const closeAll = except => items.forEach(li => { if (li !== except) { li.classList.remove('open'); $('.nav__lnk', li).setAttribute('aria-expanded', 'false'); } });
    items.forEach(li => {
      const btn = $('.nav__lnk', li);
      let t;
      btn.addEventListener('click', () => {
        const open = !li.classList.contains('open');
        closeAll(li);
        li.classList.toggle('open', open);
        btn.setAttribute('aria-expanded', String(open));
      });
      li.addEventListener('mouseenter', () => { clearTimeout(t); closeAll(li); li.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); });
      li.addEventListener('mouseleave', () => { t = setTimeout(() => { li.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }, 160); });
      $$('.mega a', li).forEach(a => a.addEventListener('click', () => closeAll()));
    });
    document.addEventListener('click', e => { if (!e.target.closest('.has-mega')) closeAll(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });

    const burger = $('#burger'), mnav = $('#mnav');
    burger.addEventListener('click', () => {
      const open = mnav.hidden;
      mnav.hidden = !open;
      burger.setAttribute('aria-expanded', String(open));
    });
    $$('a', mnav).forEach(a => a.addEventListener('click', () => { mnav.hidden = true; burger.setAttribute('aria-expanded', 'false'); }));
  })();

  /* ---------------------------------------------------------
     TOASTS
  --------------------------------------------------------- */
  function toast(msg) {
    const box = $('#toasts');
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<svg width="18" height="18"><use href="#i-check"/></svg><span>${esc(msg)}</span>`;
    box.appendChild(el);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 320); }, 2800);
  }

  /* ---------------------------------------------------------
     OVERLAYS (shared open/close, focus, Escape)
  --------------------------------------------------------- */
  let lenis = null;
  const openStack = [];
  function openLayer(el, focusSel) {
    el.hidden = false;
    el._ret = document.activeElement;
    openStack.push(el);
    document.documentElement.style.overflow = 'hidden';
    if (lenis) lenis.stop();
    const f = focusSel ? $(focusSel, el) : el.querySelector('button, input, select, a');
    if (f) setTimeout(() => f.focus(), 30);
  }
  function closeLayer(el) {
    if (!el || el.hidden) return;
    el.hidden = true;
    const i = openStack.indexOf(el);
    if (i > -1) openStack.splice(i, 1);
    if (!openStack.length) { document.documentElement.style.overflow = ''; if (lenis) lenis.start(); }
    if (el._ret && el._ret.focus) el._ret.focus();
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && openStack.length) closeLayer(openStack[openStack.length - 1]);
    if (e.key === 'Tab' && openStack.length) {
      const layer = openStack[openStack.length - 1];
      const f = $$('a[href], button:not([disabled]), input, select, [tabindex]:not([tabindex="-1"])', layer).filter(x => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  $$('[data-close]').forEach(b => b.addEventListener('click', e => {
    const layer = b.closest('.modal, .drawer, .search');
    if (b.tagName === 'A') e.preventDefault();
    closeLayer(layer);
    if (b.tagName === 'A') scrollToHash(b.getAttribute('href'));
  }));

  /* ---------------------------------------------------------
     HERO FINDER
  --------------------------------------------------------- */
  const finderRes = $('#finderRes'), finderGo = $('#finderGo');
  const finder = chain(['fMake', 'fModel', 'fYear', 'fBed'], v => {
    const f = FIT[v.make] && FIT[v.make][v.model];
    if (!v.make) {
      finderRes.classList.remove('is-hit');
      finderRes.innerHTML = `<div class="finder__idle"><svg width="18" height="18"><use href="#i-truck"/></svg> 23 trucks covered by our own GullWing cap. Pick yours to see what fits.</div>`;
    } else if (!f) {
      finderRes.classList.remove('is-hit');
      finderRes.innerHTML = `<div class="finder__idle"><svg width="18" height="18"><use href="#i-truck"/></svg> ${MAKE_COUNT[v.make] || 0} caps &amp; campers for ${esc(v.make)}. Now pick your model.</div>`;
    } else {
      const label = complete(v) ? `${v.year} ${v.make} ${v.model} · ${v.bed}` : `${v.make} ${v.model}`;
      const gw = gwPrice(v);
      finderRes.classList.add('is-hit');
      finderRes.innerHTML = `<div class="fres"><span class="fres__n">${f.n}</span><span class="fres__t"><b>caps fit your ${esc(label)}</b><span>From ${money(f.from)}${gw ? ` · GullWing aluminum from <em>${money(gw[0])}</em>` : ' · custom GullWing quotes available'}</span></span></div>`;
    }
    finderGo.disabled = !complete(v);
    finderGo.innerHTML = complete(v) ? `Show my ${f.n} caps <svg width="18" height="18"><use href="#i-arrow"/></svg>` : `Show caps that fit <svg width="18" height="18"><use href="#i-arrow"/></svg>`;
  });
  $('#finder').addEventListener('submit', e => {
    e.preventDefault();
    const v = finder.val();
    if (!complete(v)) return;
    setTruck(v);
    setFilter('fit');
    scrollToHash('#shop');
  });

  /* ---------------------------------------------------------
     MY TRUCK — header chip, modal, mobile bar
  --------------------------------------------------------- */
  const modal = $('#truckModal'), mSave = $('#mSave');
  const mChain = chain(['mMake', 'mModel', 'mYear', 'mBed'], v => { mSave.disabled = !complete(v); });
  function openTruck() { mChain.set(truck); openLayer(modal, '#mMake'); }
  $('#myTruckBtn').addEventListener('click', openTruck);
  $('#mbarTruck').addEventListener('click', openTruck);
  mSave.addEventListener('click', () => { const v = mChain.val(); if (complete(v)) { setTruck(v); closeLayer(modal); } });
  $('#mClear').addEventListener('click', () => { setTruck(null, true); mChain.set(null); toast('Truck cleared'); closeLayer(modal); });

  onTruck(t => {
    $$('[data-truck-label]').forEach(el => el.textContent = t ? tName(t) : 'Add my truck');
    $$('[data-truck-label-short]').forEach(el => el.textContent = t ? `${t.model} '${String(t.year).slice(2)}` : 'My truck');
    $('#myTruckBtn').classList.toggle('has', !!t);
    $('#myTruckBtn').setAttribute('aria-label', t ? `My truck: ${tName(t)}. Change` : 'Add my truck');
    if (t) finder.set(t);
    const nt = $('#newsTruck');
    if (nt) nt.textContent = t ? `We'll alert you about caps for your ${tName(t)}.` : '';
  });

  /* ---------------------------------------------------------
     SHOP BY TRUCK
  --------------------------------------------------------- */
  (function makes() {
    const grid = $('#makesGrid');
    function render() {
      grid.innerHTML = Object.keys(MAKE_COUNT).map(mk => {
        const models = Object.keys(FIT[mk]);
        const from = Math.min(...models.map(m => FIT[mk][m].from));
        const mine = truck && truck.make === mk;
        return `<button class="mk${mine ? ' is-mine' : ''}" data-make="${mk}" data-reveal>
          ${mine ? '<span class="mk__mine">YOUR TRUCK</span>' : ''}
          <span><span class="mk__n">${mk}</span><span class="mk__m">${models.slice(0, 4).join(' · ')}</span></span>
          <span class="mk__f"><span class="mk__c"><b>${MAKE_COUNT[mk]}</b>caps · from ${money(from).replace('.00', '')}</span><span class="mk__go"><svg width="18" height="18"><use href="#i-arrow"/></svg></span></span>
        </button>`;
      }).join('');
    }
    render();
    onTruck(() => {
      // only toggle the "mine" state (keeps reveal animations intact)
      $$('.mk', grid).forEach(b => {
        const mine = truck && truck.make === b.dataset.make;
        b.classList.toggle('is-mine', !!mine);
        const tag = $('.mk__mine', b);
        if (mine && !tag) b.insertAdjacentHTML('afterbegin', '<span class="mk__mine">YOUR TRUCK</span>');
        if (!mine && tag) tag.remove();
      });
    });
    grid.addEventListener('click', e => {
      const b = e.target.closest('.mk');
      if (!b) return;
      finder.set({ make: b.dataset.make });
      scrollToHash('#top');
      setTimeout(() => finder.els.md.focus({ preventScroll: true }), 700);
    });
  })();

  /* ---------------------------------------------------------
     GULL-WING DOOR DEMO + PANEL TABS
  --------------------------------------------------------- */
  (function doors() {
    const demo = $('#demo'), btn = $('#demoBtn');
    btn.addEventListener('click', () => {
      const open = demo.dataset.open !== 'true';
      demo.dataset.open = String(open);
      btn.setAttribute('aria-pressed', String(open));
    });
    // auto-open once when it scrolls into view
    if ('IntersectionObserver' in window && !reduce) {
      const io = new IntersectionObserver(es => es.forEach(en => {
        if (en.isIntersecting) { setTimeout(() => { if (demo.dataset.open !== 'true') btn.click(); }, 900); io.disconnect(); }
      }), { threshold: .6 });
      io.observe(demo);
    }
    const tabs = $$('.tab');
    function select(tab) {
      tabs.forEach(t => {
        const on = t === tab;
        t.classList.toggle('is-on', on);
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
    }
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
          select(n); n.focus();
        }
      });
    });
  })();

  /* ---------------------------------------------------------
     COMPARE BY USE
  --------------------------------------------------------- */
  (function compare() {
    const USE = {
      overland: { best: 'alu', s: { soft: 35, inflate: 30, alu: 95, steel: 80, exp: 90 }, why: '<b>GullWing aluminum</b> takes a rooftop tent on its T-slot tracks, opens from the side, and costs about half of an expedition cap.' },
      work: { best: 'alu', s: { soft: 30, inflate: 20, alu: 90, steel: 95, exp: 75 }, why: 'Locking gull-wing doors put tools at hip height. <b>GullWing aluminum</b> gives you most of a stainless cap\'s security for half the price.' },
      camping: { best: 'alu', s: { soft: 60, inflate: 65, alu: 90, steel: 70, exp: 85 }, why: 'Pick the <b>Sliding Window</b> GullWing for airflow when you sleep in the bed, or go soft shell if you only camp a few nights a year.' },
      budget: { best: 'soft', s: { soft: 95, inflate: 80, alu: 85, steel: 30, exp: 25 }, why: 'The <b>OVS soft shell</b> is the lowest price. If you want hard-shell security, the GullWing is the best value per dollar.' }
    };
    const tab = $('#ctab'), why = $('#cmpWhy');
    function set(u) {
      const d = USE[u];
      $$('.use').forEach(b => { const on = b.dataset.use === u; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); });
      why.innerHTML = d.why;
      $$('[data-col]', tab).forEach(c => c.classList.toggle('is-best', c.dataset.col === d.best));
      $$('.ctab__match td', tab).forEach(td => {
        const v = d.s[td.dataset.col];
        td.innerHTML = `<span class="mbar-s"><i style="--w:${v}%"></i><span>${v}%</span></span>`;
      });
    }
    $$('.use').forEach(b => b.addEventListener('click', () => set(b.dataset.use)));
    set('overland');
  })();

  /* ---------------------------------------------------------
     BEST SELLERS RAIL
  --------------------------------------------------------- */
  let filter = 'all';
  const rail = $('#rail');
  function card(id) {
    const p = P[id];
    const off = p.cmp ? Math.round((1 - p.price / p.cmp) * 100) : 0;
    const f = fits(id, truck);
    const fit = truck == null
      ? `<div class="pc__fit"><svg width="14" height="14"><use href="#i-truck"/></svg>Add your truck to check fit</div>`
      : f ? `<div class="pc__fit ok"><svg width="14" height="14"><use href="#i-check"/></svg>Fits your ${esc(truck.model)}</div>`
        : `<div class="pc__fit no"><svg width="14" height="14"><use href="#i-x"/></svg>Not for your ${esc(truck.model)}</div>`;
    return `<article class="pc">
      <div class="pc__img"><img loading="lazy" src="${img(p.img, 600)}" alt="${esc(p.t)}" width="600" height="600">
        <div class="pc__badges">${off ? `<span class="bdg bdg--sale">-${off}%</span>` : ''}${p.house ? '<span class="bdg bdg--house">House brand</span>' : ''}<span class="bdg bdg--lime">Ships free</span></div></div>
      ${fit}
      <div class="pc__b">
        <span class="pc__brand">${esc(p.brand)}</span>
        <h3 class="pc__t">${esc(p.t)}</h3>
        <div class="pc__p"><b>${money(p.price)}</b>${p.cmp ? `<s>${money(p.cmp)}</s>` : ''}</div>
        <div class="pc__meta">${p.inst ? `<span><svg width="13" height="13"><use href="#i-wrench"/></svg>+ install ${money(INSTALL[p.inst][1])}</span>` : '<span><svg width="13" height="13"><use href="#i-clock"/></svg>~15 min DIY</span>'}<span>${esc(p.v)}</span></div>
        <button class="btn btn--lime btn--sm" data-add="${id}"><svg width="16" height="16"><use href="#i-plus"/></svg> Quick add</button>
      </div>
    </article>`;
  }
  function renderRail() {
    const list = BEST.filter(id => {
      const p = P[id];
      if (filter === 'fit') return truck ? fits(id, truck) : true;
      if (filter === 'alu') return p.cat === 'alu';
      if (filter === 'soft') return p.cat === 'soft';
      if (filter === 'u2500') return p.price < 2500;
      return true;
    });
    rail.innerHTML = list.map(card).join('');
    $('#railEmpty').hidden = list.length > 0;
    rail.scrollLeft = 0;
  }
  function setFilter(f) {
    if (f === 'fit' && !truck) { openTruck(); return; }
    filter = f;
    $$('.chip').forEach(c => { const on = c.dataset.f === f; c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', String(on)); });
    renderRail();
  }
  $$('.chip').forEach(c => c.addEventListener('click', () => setFilter(c.dataset.f)));
  $$('[data-filter]').forEach(a => a.addEventListener('click', () => {
    const f = a.dataset.filter;
    setFilter(f === 'soft' || f === 'alu' ? f : 'all');
  }));
  const step = () => (rail.firstElementChild ? rail.firstElementChild.getBoundingClientRect().width + 14 : 300);
  $('#railPrev').addEventListener('click', () => rail.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }));
  $('#railNext').addEventListener('click', () => rail.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }));
  onTruck(() => renderRail());

  /* ---------------------------------------------------------
     CONFIGURATOR
  --------------------------------------------------------- */
  const cfg = { t: null, style: 'aero', acc: new Set(), install: true };
  const c1Next = $('#c1Next');
  const cChain = chain(['cMake', 'cModel', 'cYear', 'cBed'], v => {
    cfg.t = complete(v) ? v : null;
    const gw = complete(v) ? gwPrice(v) : null;
    const msg = $('#cTruckMsg');
    if (!complete(v)) msg.innerHTML = 'Pick your truck to see your GullWing price.';
    else if (gw) msg.innerHTML = `Good news: a GullWing aluminum cap fits your <b>${esc(tName(v))} · ${esc(v.bed)}</b>, from <b>${money(gw[0])}</b>.`;
    else msg.innerHTML = `We don't list a GullWing cap for the ${esc(v.make)} ${esc(v.model)} yet. <a class="lnk" href="#install">Ask for a custom quote</a>`;
    c1Next.disabled = !(complete(v) && gw);
    renderSum();
  });
  onTruck(t => { if (t && !cfg.t) cChain.set(t); });

  function goStep(n) {
    $$('.cstep').forEach(s => s.hidden = s.dataset.cstep !== String(n));
    $$('.step').forEach(s => {
      const k = +s.dataset.step;
      s.classList.toggle('is-on', k === n);
      s.classList.toggle('is-done', k < n);
      if (k === n) s.setAttribute('aria-current', 'step'); else s.removeAttribute('aria-current');
    });
    if (n === 4) renderReview();
  }
  $$('[data-next]').forEach(b => b.addEventListener('click', () => {
    goStep(+b.dataset.next);
    const top = $('#steps').getBoundingClientRect().top;
    if (top < 60 || top > window.innerHeight * .6) scrollToHash('#steps');
  }));
  $$('.step').forEach(s => s.addEventListener('click', () => {
    const n = +s.dataset.step;
    if (n > 1 && !(cfg.t && gwPrice(cfg.t))) { toast('Add your truck first'); goStep(1); return; }
    goStep(n);
  }));
  $$('input[name="cstyle"]').forEach(r => r.addEventListener('change', () => { cfg.style = r.value; renderSum(); }));
  $$('[data-pick-style]').forEach(a => a.addEventListener('click', () => {
    const s = a.dataset.pickStyle;
    cfg.style = s;
    const r = $(`input[name="cstyle"][value="${s}"]`);
    if (r) r.checked = true;
    renderSum();
    if (cfg.t && gwPrice(cfg.t)) goStep(2);
  }));

  $('#accs').innerHTML = BUILD_ACC.map(id => {
    const p = P[id];
    return `<label class="acc"><input type="checkbox" value="${id}"><img loading="lazy" src="${img(p.img, 200)}" alt="" width="64" height="64">
      <span class="acc__t"><b>${esc(p.t)}</b><span>${money(p.price)}</span>${p.cmp ? `<s>${money(p.cmp)}</s>` : ''}<small>${esc(p.why || '')}${p.inst ? ` · install ${money(INSTALL[p.inst][1])}` : ''}</small></span>
      <span class="acc__ck"><svg width="16" height="16"><use href="#i-check"/></svg></span></label>`;
  }).join('');
  $$('#accs input').forEach(i => i.addEventListener('change', () => { i.checked ? cfg.acc.add(i.value) : cfg.acc.delete(i.value); renderSum(); }));
  $('#cInstall').addEventListener('change', e => { cfg.install = e.target.checked; renderSum(); renderReview(); });

  function buildLines() {
    const gw = cfg.t ? gwPrice(cfg.t) : null;
    if (!gw) return null;
    const st = STYLE[cfg.style];
    const lines = [{ k: `GullWing cap · ${st.name}`, v: gw[0] + st.d, c: gw[1] + st.d }];
    cfg.acc.forEach(id => lines.push({ k: P[id].t, v: P[id].price, c: P[id].cmp || P[id].price }));
    const inst = [];
    if (cfg.install) {
      inst.push(INSTALL.cap);
      cfg.acc.forEach(id => { if (P[id].inst) inst.push(INSTALL[P[id].inst]); });
    }
    const goods = lines.reduce((a, l) => a + l.v, 0);
    const cmp = lines.reduce((a, l) => a + l.c, 0);
    const instT = inst.reduce((a, l) => a + l[1], 0);
    return { lines, inst, goods, cmp, instT, total: goods + instT, save: cmp - goods };
  }
  function renderSum() {
    const st = STYLE[cfg.style];
    const im = $('#sumImg');
    const want = img(st.life, 800);
    if (im.getAttribute('src') !== want) { im.style.opacity = .2; im.onload = () => { im.style.opacity = 1; }; im.src = want; }
    $('#sumTag').textContent = st.name;
    $('#sumTruck').textContent = cfg.t ? `${tName(cfg.t)} · ${cfg.t.bed}` : 'No truck selected';
    const b = buildLines();
    const list = $('#sumList');
    if (!b) {
      list.innerHTML = '<li><span>Add your truck to price your build</span><b>—</b></li>';
      $('#sumTotal').textContent = '$0.00'; $('#sumSave').textContent = ''; $('#addBuild').disabled = true;
      return;
    }
    list.innerHTML = b.lines.map(l => `<li><span>${esc(l.k)}</span><b>${money(l.v)}</b></li>`).join('') +
      (b.instT ? `<li><span>Installation (${b.inst.length})</span><b>${money(b.instT)}</b></li>` : '');
    $('#sumTotal').textContent = money(b.total);
    $('#sumSave').textContent = b.save > 0 ? `You save ${money(b.save)} vs regular prices` : '';
    $('#addBuild').disabled = false;
    $('#cInstallTxt').textContent = cfg.install ? `${b.inst.map(i => i[0] + ' ' + money(i[1])).join(' + ')}` : 'Ship it to me instead (free on in-stock units)';
  }
  function renderReview() {
    const b = buildLines();
    const r = $('#review');
    if (!b) { r.innerHTML = '<div class="review__r"><span>Add your truck first</span></div>'; return; }
    r.innerHTML = `<div class="review__r"><span>Truck</span><b>${esc(tName(cfg.t))} · ${esc(cfg.t.bed)}</b></div>` +
      b.lines.map(l => `<div class="review__r"><span>${esc(l.k)}</span><b>${money(l.v)}</b></div>`).join('') +
      b.inst.map(i => `<div class="review__r"><span>${esc(i[0])}</span><b>${money(i[1])}</b></div>`).join('') +
      (b.save > 0 ? `<div class="review__r"><span>Your savings</span><b>−${money(b.save)}</b></div>` : '') +
      `<div class="review__r tot"><span>Total</span><b>${money(b.total)}</b></div>`;
  }
  $('#addBuild').addEventListener('click', () => {
    const gw = cfg.t && gwPrice(cfg.t);
    if (!gw) return;
    const st = STYLE[cfg.style];
    const id = `gwb-${cfg.t.make}-${cfg.t.model}-${cfg.style}`.toLowerCase().replace(/[^a-z0-9-]/g, '');
    P[id] = { brand: 'GullWing Caps', t: `GullWing Aluminum Truck Cap — ${cfg.t.make} ${cfg.t.model}`, v: `${cfg.t.year} · ${cfg.t.bed} · ${st.name}`, price: gw[0] + st.d, cmp: gw[1] + st.d, img: st.studio, kind: 'cap', cat: 'alu', house: 1, fits: [tKey(cfg.t)], inst: 'cap', dyn: 1 };
    if (!truck) setTruck(cfg.t, true);
    addToCart(id, { install: cfg.install, quiet: true });
    cfg.acc.forEach(a => addToCart(a, { install: cfg.install, quiet: true }));
    toast('Your build is in the cart');
    openCart();
  });
  renderSum();

  /* ---------------------------------------------------------
     INSTALL BOOKING + DEALERS
  --------------------------------------------------------- */
  (function install() {
    const days = $('#days'), slots = $('#slots'), bookBtn = $('#bookBtn');
    const D = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const out = [];
    const d = new Date(); d.setDate(d.getDate() + 1);
    while (out.length < 10) { if (d.getDay() !== 0) out.push(new Date(d)); d.setDate(d.getDate() + 1); }
    days.innerHTML = out.map((x, i) => `<button class="day" role="radio" aria-checked="false" data-i="${i}" aria-label="${D[x.getDay()]} ${x.toLocaleDateString('en-CA', { month: 'long', day: 'numeric' })}">${D[x.getDay()]}<b>${x.getDate()}</b></button>`).join('');
    const TIMES = ['9:00', '11:00', '13:30', '15:30'];
    let pick = { day: null, time: null };
    function renderSlots(i) {
      slots.innerHTML = TIMES.map((t, k) => {
        const full = (i * 3 + k * 5) % 7 === 0;
        return `<button class="slot" role="radio" aria-checked="false" data-t="${t}" ${full ? 'disabled aria-label="' + t + ' full"' : ''}>${t}</button>`;
      }).join('');
    }
    renderSlots(0);
    days.addEventListener('click', e => {
      const b = e.target.closest('.day'); if (!b) return;
      $$('.day', days).forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-checked', String(x === b)); });
      pick = { day: out[+b.dataset.i], time: null };
      renderSlots(+b.dataset.i);
      bookBtn.disabled = true;
    });
    slots.addEventListener('click', e => {
      const b = e.target.closest('.slot'); if (!b || b.disabled) return;
      if (!pick.day) { toast('Pick a day first'); return; }
      $$('.slot', slots).forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-checked', String(x === b)); });
      pick.time = b.dataset.t;
      bookBtn.disabled = false;
      bookBtn.textContent = `Request ${D[pick.day.getDay()]} ${pick.day.getDate()} at ${pick.time}`;
    });
    bookBtn.addEventListener('click', () => {
      const s = $('#svc');
      toast(`Requested: ${s.options[s.selectedIndex].text.split(' — ')[0]} · ${D[pick.day.getDay()]} ${pick.day.getDate()} at ${pick.time}`);
    });

    const DEALERS = [
      { n: 'Adventure Outdoors — Burnaby (HQ)', a: 'Unit 350 – 3625 Brighton Ave, Burnaby, BC', k: 'burnaby vancouver bc v5a v6 v7 surrey richmond coquitlam' },
      { n: 'GullWing dealer — Kelowna', a: 'Placeholder address, Kelowna, BC', k: 'kelowna vernon penticton v1' },
      { n: 'GullWing dealer — Calgary', a: 'Placeholder address, Calgary, AB', k: 'calgary ab t2 t3 alberta' },
      { n: 'GullWing dealer — Edmonton', a: 'Placeholder address, Edmonton, AB', k: 'edmonton ab t5 t6 alberta' },
      { n: 'GullWing dealer — Toronto', a: 'Placeholder address, Toronto, ON', k: 'toronto on m4 m5 ontario gta' }
    ];
    $('#dealer').addEventListener('submit', e => {
      e.preventDefault();
      const q = $('#dealerQ').value.trim().toLowerCase();
      const res = $('#dealerRes');
      if (!q) { res.innerHTML = '<li><span>Type a city or postal code.</span></li>'; return; }
      const hits = DEALERS.map((d, i) => ({ d, s: d.k.split(' ').some(k => q.includes(k) || k.startsWith(q.slice(0, 2))) ? 0 : i + 1 })).sort((a, b) => a.s - b.s).slice(0, 3);
      res.innerHTML = hits.map((h, i) => `<li><div><b>${esc(h.d.n)}</b><span>${esc(h.d.a)}</span></div><em>${[12, 140, 680][i]} km</em></li>`).join('');
    });
  })();

  /* ---------------------------------------------------------
     CART
  --------------------------------------------------------- */
  let cart = store.get('gw_cart', []).filter(i => P[i.id] || i.p);
  // restore dynamic build products
  cart.forEach(i => { if (!P[i.id] && i.p) P[i.id] = i.p; });
  let lastRemoved = null, undoT;
  const cartEl = $('#cart');
  const SHIP_MIN = 500; // placeholder threshold for accessory-only orders

  function saveCart() { store.set('gw_cart', cart.map(i => P[i.id].dyn ? Object.assign({}, i, { p: P[i.id] }) : i)); }
  function addToCart(id, o = {}) {
    if (!P[id]) return;
    const ex = cart.find(i => i.id === id);
    if (ex) ex.qty += 1;
    else cart.push({ id, qty: 1, install: !!(o.install && P[id].inst) });
    saveCart(); renderCart();
    const cb = $('#cartOpen'); cb.classList.remove('bump'); void cb.offsetWidth; cb.classList.add('bump');
    if (!o.quiet) toast(`Added: ${P[id].t}`);
  }
  function openCart() { renderCart(); openLayer(cartEl, '.drawer__hd .iconbtn'); }
  $('#cartOpen').addEventListener('click', openCart);
  $('#mbarCart').addEventListener('click', openCart);
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add]');
    if (!b) return;
    const id = b.dataset.add;
    const p = P[id];
    if (p && truck && p.fits && !fits(id, truck) && p.kind !== 'acc') toast(`Heads up: this one isn't listed for your ${truck.model}`);
    addToCart(id, { install: false });
    if (b.closest('.drawer')) return;
    if (p.kind !== 'acc') openCart();
  });

  function renderCart() {
    const items = $('#citems'), empty = $('#cempty');
    const n = cart.reduce((a, i) => a + i.qty, 0);
    $$('[data-cart-count]').forEach(el => el.textContent = n);
    empty.hidden = cart.length > 0;
    $('#checkout').disabled = !cart.length;

    let sub = 0, save = 0;
    items.innerHTML = cart.map((i, idx) => {
      const p = P[i.id];
      const line = p.price * i.qty;
      const instP = i.install && p.inst ? INSTALL[p.inst][1] * i.qty : 0;
      sub += line + instP;
      if (p.cmp) save += (p.cmp - p.price) * i.qty;
      const f = p.kind === 'acc' ? null : fits(i.id, truck);
      const fit = p.kind === 'acc' ? '' : truck == null ? `<p class="ci__fit no"><svg width="13" height="13"><use href="#i-truck"/></svg>Add your truck to confirm fit</p>` : f ? `<p class="ci__fit ok"><svg width="13" height="13"><use href="#i-check"/></svg>Fits your ${esc(tName(truck))}</p>` : `<p class="ci__fit no"><svg width="13" height="13"><use href="#i-x"/></svg>Not listed for your ${esc(truck.model)} — we'll check</p>`;
      return `<li class="ci" data-idx="${idx}">
        <div class="ci__img"><img src="${img(p.img, 200)}" alt="" width="76" height="76" loading="lazy"></div>
        <div>
          <p class="ci__t">${esc(p.t)}</p>
          <p class="ci__v">${esc(p.v)}</p>
          ${fit}
          <div class="ci__row">
            <div class="qty"><button data-q="-1" aria-label="Decrease quantity"><svg width="14" height="14"><use href="#i-minus"/></svg></button><span aria-live="polite">${i.qty}</span><button data-q="1" aria-label="Increase quantity"><svg width="14" height="14"><use href="#i-plus"/></svg></button></div>
            <div class="ci__p">${money(line)}${p.cmp ? `<s>${money(p.cmp * i.qty)}</s>` : ''}</div>
          </div>
          ${p.inst ? `<label class="ci__inst"><input type="checkbox" data-inst ${i.install ? 'checked' : ''}><span class="toggle__ui" aria-hidden="true"></span><span>${INSTALL[p.inst][0]} in Burnaby</span><b>+${money(INSTALL[p.inst][1])}</b></label>` : ''}
          <button class="ci__rm" data-rm>Remove</button>
        </div>
      </li>`;
    }).join('');
    $('#csub').textContent = money(sub);
    $('#csave').textContent = save > 0 ? `You're saving ${money(save)}` : '';

    // shipping progress
    const hasBig = cart.some(i => P[i.id].kind !== 'acc');
    const goods = cart.reduce((a, i) => a + P[i.id].price * i.qty, 0);
    const ship = $('#ship');
    if (!cart.length) ship.innerHTML = `<p>Free shipping on all in-stock caps &amp; campers.</p><div class="ship__bar"><i style="width:0%"></i></div>`;
    else if (hasBig || goods >= SHIP_MIN) ship.innerHTML = `<p><b>Free shipping unlocked.</b> ${hasBig ? 'Your cap ships free (in-stock units).' : ''}</p><div class="ship__bar"><i style="width:100%"></i></div>`;
    else ship.innerHTML = `<p>Add <b>${money(SHIP_MIN - goods)}</b> more for free accessory shipping.</p><div class="ship__bar"><i style="width:${Math.min(100, goods / SHIP_MIN * 100)}%"></i></div><small>Caps &amp; campers always ship free. $500 accessory threshold is a placeholder.</small>`;

    // fit banner
    const fitEl = $('#cartFit');
    const caps = cart.filter(i => P[i.id].kind !== 'acc');
    fitEl.className = 'cfit';
    if (caps.length) {
      fitEl.classList.add('show');
      if (!truck) fitEl.innerHTML = `<svg width="18" height="18"><use href="#i-truck"/></svg><span>Add your truck so we can confirm fit.</span><button data-mytruck>Add truck</button>`;
      else {
        const bad = caps.filter(i => !fits(i.id, truck)).length;
        if (bad) { fitEl.classList.add('warn'); fitEl.innerHTML = `<svg width="18" height="18"><use href="#i-x"/></svg><span>${bad} item${bad > 1 ? 's' : ''} may not fit your ${esc(tName(truck))}. We'll confirm before shipping.</span>`; }
        else fitEl.innerHTML = `<svg width="18" height="18"><use href="#i-shield"/></svg><span>Fit confirmed for your <b>${esc(tName(truck))} · ${esc(truck.bed)}</b></span>`;
      }
    }

    // upsells
    const ups = $('#cups');
    let rec = [];
    if (caps.length) rec = ['light', 'sidebox', 'platform', 'ladder', 'roofbars'];
    else if (cart.length) rec = [truckCapId()];
    rec = rec.filter(id => id && !cart.find(i => i.id === id)).slice(0, 3);
    ups.innerHTML = rec.length ? `<h3>${caps.length ? 'Finish your setup' : 'Need a cap to go with it?'}</h3>` + rec.map(id => {
      const p = P[id];
      return `<div class="up"><img src="${img(p.img, 150)}" alt="" width="54" height="54" loading="lazy"><div><b>${esc(p.t)}</b><span>${money(p.price)}${p.cmp ? `<s>${money(p.cmp)}</s>` : ''}</span></div><button data-add="${id}" aria-label="Add ${esc(p.t)}">+ Add</button></div>`;
    }).join('') : '';
  }
  function truckCapId() {
    if (!truck) return 'gw-tacoma';
    const hit = BEST.find(id => P[id].house && fits(id, truck));
    return hit || 'gw-tacoma';
  }
  $('#citems').addEventListener('click', e => {
    const li = e.target.closest('.ci'); if (!li) return;
    const idx = +li.dataset.idx, it = cart[idx];
    const q = e.target.closest('[data-q]');
    if (q) {
      it.qty += +q.dataset.q;
      if (it.qty < 1) { removeAt(idx); return; }
      saveCart(); renderCart(); return;
    }
    if (e.target.closest('[data-rm]')) removeAt(idx);
  });
  $('#citems').addEventListener('change', e => {
    if (!e.target.matches('[data-inst]')) return;
    const idx = +e.target.closest('.ci').dataset.idx;
    cart[idx].install = e.target.checked;
    saveCart(); renderCart();
    const ci = $(`.ci[data-idx="${idx}"] [data-inst]`); if (ci) ci.focus();
  });
  function removeAt(idx) {
    lastRemoved = { item: cart[idx], idx };
    cart.splice(idx, 1);
    saveCart(); renderCart();
    const u = $('#cundo');
    u.hidden = false;
    u.innerHTML = `<span>Removed ${esc(P[lastRemoved.item.id].t)}</span><button id="undoBtn"><svg width="16" height="16"><use href="#i-undo"/></svg>Undo</button>`;
    $('#undoBtn').focus();
    clearTimeout(undoT);
    undoT = setTimeout(() => { u.hidden = true; lastRemoved = null; }, 6000);
  }
  $('#cundo').addEventListener('click', e => {
    if (!e.target.closest('#undoBtn') || !lastRemoved) return;
    cart.splice(lastRemoved.idx, 0, lastRemoved.item);
    lastRemoved = null; $('#cundo').hidden = true;
    saveCart(); renderCart(); toast('Item restored');
  });
  cartEl.addEventListener('click', e => { if (e.target.closest('[data-mytruck]')) openTruck(); });
  $('#checkout').addEventListener('click', () => toast('Concept only: this would open Shopify checkout'));
  $$('.xpay__b').forEach(b => b.addEventListener('click', () => toast(`Concept only: ${b.getAttribute('aria-label')} express checkout`)));
  onTruck(() => renderCart());

  /* ---------------------------------------------------------
     SEARCH
  --------------------------------------------------------- */
  (function search() {
    const ov = $('#search'), q = $('#searchQ'), res = $('#searchRes');
    const open = () => { openLayer(ov, '#searchQ'); run(); };
    $('#searchOpen').addEventListener('click', open);
    $('#searchOpen2').addEventListener('click', open);
    $('#searchClose').addEventListener('click', () => closeLayer(ov));
    ov.addEventListener('click', e => { if (e.target === ov) closeLayer(ov); });
    document.addEventListener('keydown', e => {
      if (e.key === '/' && !openStack.length && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); open(); }
    });
    $$('#searchPop button').forEach(b => b.addEventListener('click', () => { q.value = b.dataset.q; run(); q.focus(); }));
    const TRUCKS = [];
    Object.keys(FIT).forEach(mk => Object.keys(FIT[mk]).forEach(md => TRUCKS.push({ mk, md, f: FIT[mk][md] })));
    const PAGES = [
      { t: 'Book a cap install in Burnaby', s: 'Install from $194.24', h: '#install', k: 'install installation book burnaby showroom' },
      { t: 'Why gull-wing doors?', s: 'MOLLE · AEROWING · Sliding Window', h: '#doors', k: 'gullwing gull-wing doors molle aerowing sliding window panel' },
      { t: 'Compare cap types', s: 'Soft vs aluminum vs stainless', h: '#compare', k: 'compare soft hard shell stainless aluminum inflatable expedition' },
      { t: 'Build your setup', s: '4-step configurator', h: '#build', k: 'build configure configurator setup' },
      { t: 'Find a dealer', s: 'Dealers across Canada', h: '#install', k: 'dealer store find near me' }
    ];
    const hl = (s, w) => w ? esc(s).replace(new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>') : esc(s);
    function run() {
      const w = q.value.trim().toLowerCase();
      if (!w) { res.innerHTML = '<p class="sr-h">Best sellers</p>' + BEST.slice(0, 4).map(id => prod(id, '')).join(''); return; }
      const tr = TRUCKS.filter(t => (t.mk + ' ' + t.md).toLowerCase().includes(w) || t.md.toLowerCase().replace('-', '').includes(w.replace('-', ''))).slice(0, 4);
      const pr = Object.keys(P).filter(id => !P[id].dyn && (P[id].t + ' ' + P[id].brand + ' ' + (P[id].sku || '') + ' ' + P[id].v + ' ' + P[id].kind).toLowerCase().includes(w)).slice(0, 6);
      const pg = PAGES.filter(p => (p.t + ' ' + p.k).toLowerCase().includes(w)).slice(0, 3);
      let h = '';
      if (tr.length) h += '<p class="sr-h">Trucks</p>' + tr.map(t => `<button class="sr-i" data-truck="${esc(t.mk)}|${esc(t.md)}"><span class="sr-ic"><svg width="22" height="22"><use href="#i-truck"/></svg></span><span><b>${hl(t.mk + ' ' + t.md, w)}</b><span>${t.f.n} caps fit · from ${money(t.f.from)}</span></span><em>→</em></button>`).join('');
      if (pr.length) h += '<p class="sr-h">Products</p>' + pr.map(id => prod(id, w)).join('');
      if (pg.length) h += '<p class="sr-h">Pages</p>' + pg.map(p => `<a class="sr-i" href="${p.h}" data-close><span class="sr-ic"><svg width="22" height="22"><use href="#i-doc"/></svg></span><span><b>${hl(p.t, w)}</b><span>${esc(p.s)}</span></span></a>`).join('');
      res.innerHTML = h || `<p class="sr-none">No results for "${esc(q.value)}". Try a truck (e.g. Tundra), a style (MOLLE) or a part number (SA0430).</p>`;
      $$('a[data-close]', res).forEach(a => a.addEventListener('click', ev => { ev.preventDefault(); closeLayer(ov); scrollToHash(a.getAttribute('href')); }));
    }
    function prod(id, w) {
      const p = P[id];
      return `<div class="sr-i"><img src="${img(p.img, 150)}" alt="" width="56" height="56" loading="lazy"><span><b>${hl(p.t, w)}</b><span>${esc(p.brand)}<i class="sr-pm"> · ${money(p.price)}</i>${p.sku && w && p.sku.toLowerCase().includes(w) ? ' · Part # ' + hl(p.sku, w) : ''}</span></span><em>${money(p.price)}</em><button class="btn btn--lime btn--sm" data-add="${id}" aria-label="Add ${esc(p.t)} to cart">Add</button></div>`;
    }
    let t;
    q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(run, 90); });
    res.addEventListener('click', e => {
      const b = e.target.closest('[data-truck]');
      if (b) {
        const [mk, md] = b.dataset.truck.split('|');
        closeLayer(ov);
        finder.set({ make: mk, model: md });
        scrollToHash('#top');
        setTimeout(() => finder.els.yr.focus({ preventScroll: true }), 700);
      }
      if (e.target.closest('[data-add]')) closeLayer(ov);
    });
  })();

  /* ---------------------------------------------------------
     NEWSLETTER
  --------------------------------------------------------- */
  $('#newsForm').addEventListener('submit', e => {
    e.preventDefault();
    const em = $('#newsEmail');
    if (!/^\S+@\S+\.\S+$/.test(em.value)) { em.focus(); toast('Please enter a valid email'); return; }
    toast("You're on the list. We'll email you when caps land.");
    em.value = '';
  });

  /* ---------------------------------------------------------
     MOBILE STICKY BAR
  --------------------------------------------------------- */
  (function mbar() {
    const bar = $('#mbar'), hero = $('.hero');
    if (!('IntersectionObserver' in window)) { bar.classList.add('show'); return; }
    new IntersectionObserver(([en]) => bar.classList.toggle('show', !en.isIntersecting), { threshold: 0, rootMargin: '-120px 0px 0px 0px' }).observe(hero);
  })();

  /* ---------------------------------------------------------
     DESIGN NOTES MODE
  --------------------------------------------------------- */
  const NOTES = {
    hero: ['The first question every truck owner has is "will it fit my truck?" We answer it right here, before they scroll. The real photo shows the product in use, not a drawing.', ['Finder starts and completions', 'Clicks on "Show my caps"', 'Bounce rate on the homepage'], 'Custom "Hero with truck finder" section. Image, heading and trust chips are blocks. Make/model/year/bed comes from a "Fitment" metaobject, so staff add a new truck in the admin, no code.'],
    usp: ['Free shipping, local install, fit guarantee and price beat are the four reasons people pick a Canadian store over Amazon. Saying them early removes doubt.', ['Scroll depth past this strip', 'Clicks to the install section'], 'Standard "Multicolumn" section. Each benefit is a block with an icon, title and text staff can edit.'],
    makes: ['Many shoppers think "I have a Ford" before they know their model. Big make tiles are the fastest way in, and the counts show the range is real.', ['Clicks per make tile', 'Finder completions after a tile click'], 'Section that reads collection counts per make (smart collections by "make" tag or metafield). Tiles are blocks, so staff can reorder or add makes.'],
    doors: ['The gull-wing door is the product\'s main difference. Showing it open (not describing it) makes the value clear in 2 seconds. Panel tabs help people pick a style before they reach the product page.', ['Door demo clicks', 'Tab switches', '"Build with…" clicks into the configurator'], '"Feature demo" section with two image settings (closed/open) and hotspot blocks. Panel tabs are blocks linked to the 3 cap-style variants.'],
    compare: ['People compare cap types in other tabs. Keeping the comparison here keeps them on the site, and choosing by job ("Overland", "Work") makes the answer personal. The house brand is shown as best value.', ['Use-case clicks', 'Clicks on "Build yours" vs other columns'], 'Comparison section powered by a "Cap type" metaobject (price from, weight, security, roof load). Use-case scores are block settings staff can tune.'],
    best: ['Real photos, real prices, and a fit badge for the saved truck. Sale %, "ships free" and the install price answer the 3 cost questions on the card, so quick add is safe.', ['Quick-add rate', 'Filter usage ("Fits my truck")', 'Add-to-cart from homepage'], '"Featured collection" section with a filter-chip block. Fit badge reads a product "fits" metafield (list of truck metaobjects). Install price comes from a linked install product.'],
    build: ['This is their 4-step process from the live site, made interactive. A live total with savings and install makes a $2,500+ decision feel clear and safe. One button adds the whole build to the cart.', ['Step 1 → 4 completion rate', 'Average build value', 'Attach rate of accessories and install'], 'Custom app block or section using Shopify\'s Ajax Cart API to add the cap variant + accessories + install products in one call. Accessories list is a product list setting.'],
    campers: ['Campers are "available now" on their site and have a high price. A dedicated band with lifestyle photos catches the camping buyer and sells stock that is ready.', ['Clicks and add-to-carts on campers', 'Time in section'], 'Image banner + 2 product card blocks. "Available now" badge driven by inventory, so it hides itself when sold out.'],
    install: ['Local install is a big reason to buy here. Showing real prices and a slot picker turns "maybe" into a booked visit. The dealer search catches people outside BC.', ['Slot requests', 'Calls and directions clicks', 'Dealer searches'], 'Install prices come from install products. The slot picker would connect to a booking app (e.g. Sesami or a calendar). Dealers are a "Dealer" metaobject list.'],
    reviews: ['A real Google quote builds trust fast. The quote picked talks about "no pressure", which is the main worry when spending this much.', ['Scroll depth', 'Conversion rate of users who see reviews'], 'Reviews app block (Judge.me / Okendo) plus a Google rating block. Placeholder cards would be replaced by real reviews.'],
    save: ['Price is the main objection. Rent-to-own, trade-in and pay-over-time give three ways past it. The sister store link sells roof racks and tents to cap buyers.', ['Clicks per option', 'Clicks through to Adventure Outdoors'], 'Multicolumn section + image banner. Shop Pay Installments works out of the box in Shopify Payments.'],
    guides: ['Guides help buyers who are still researching and bring in Google traffic. The FAQ answers the questions that stop people at checkout.', ['Guide clicks', 'FAQ opens (which questions)'], 'Blog posts section from the "Guides" blog. FAQ is a collapsible content section, each question a block.'],
    news: ['In-stock units go fast, so a "first dibs" offer gives a strong reason to sign up, and we tag the saved truck for better emails.', ['Signup rate', 'Revenue from the in-stock alert flow'], 'Newsletter section connected to Shopify Email or Klaviyo, with the saved truck sent as a customer tag.']
  };
  const notesBtn = $('#notesBtn');
  function setNotes(on) {
    notesBtn.setAttribute('aria-pressed', String(on));
    notesBtn.querySelector('span').textContent = on ? 'Hide notes' : 'Why this layout?';
    $$('.dnote').forEach(n => n.remove());
    if (!on) { if (window.ScrollTrigger) ScrollTrigger.refresh(); return; }
    $$('[data-note]').forEach(sec => {
      const d = NOTES[sec.dataset.note]; if (!d) return;
      const el = document.createElement('aside');
      el.className = 'dnote';
      el.setAttribute('aria-label', 'Design note');
      el.innerHTML = `<p class="dnote__h"><b>Design note</b>${esc(sec.dataset.note)}</p><div class="dnote__g">
        <div><h4>Why it's here</h4><p>${esc(d[0])}</p></div>
        <div><h4>What we'd measure</h4><ul>${d[1].map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
        <div><h4>Shopify build</h4><p>${esc(d[2])}</p></div></div>`;
      const wrap = sec.querySelector(':scope > .wrap') || sec;
      const holder = document.createElement('div');
      holder.className = 'wrap';
      holder.appendChild(el);
      sec.insertBefore(holder, wrap);
    });
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }
  notesBtn.addEventListener('click', () => {
    const on = notesBtn.getAttribute('aria-pressed') !== 'true';
    setNotes(on);
    const u = new URL(location.href);
    on ? u.searchParams.set('notes', '1') : u.searchParams.delete('notes');
    history.replaceState(null, '', u);
  });
  if (new URLSearchParams(location.search).get('notes') === '1') setNotes(true);

  /* ---------------------------------------------------------
     SCROLL + MOTION
  --------------------------------------------------------- */
  function scrollToHash(h) {
    const t = h === '#top' ? document.body : document.querySelector(h);
    if (!t) return;
    if (lenis) lenis.scrollTo(h === '#top' ? 0 : t, { offset: -84 });
    else if (h === '#top') window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    else t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.hasAttribute('data-close') || e.defaultPrevented) return;
    const h = a.getAttribute('href');
    if (h.length < 2) return;
    e.preventDefault();
    scrollToHash(h);
  });
  ['.drawer__body', '.search', '.mnav', '.modal'].forEach(s => $$(s).forEach(el => el.setAttribute('data-lenis-prevent', '')));

  window.addEventListener('load', () => {
    if (reduce || !window.gsap) return;
    const gsap = window.gsap;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
    if (window.Lenis) {
      try {
        lenis = new window.Lenis({ lerp: 0.12, smoothWheel: true });
        if (window.ScrollTrigger) lenis.on('scroll', window.ScrollTrigger.update);
        gsap.ticker.add(t => lenis.raf(t * 1000));
        gsap.ticker.lagSmoothing(0);
      } catch (err) { lenis = null; }
    }
    // hero intro
    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from('.hero__h .ln', { yPercent: 60, opacity: 0, duration: .9, stagger: .1 })
      .from('.hero .eyebrow, .hero__sub', { y: 20, opacity: 0, duration: .7, stagger: .08 }, '-=.6')
      .from('.hero__chips li', { y: 14, opacity: 0, duration: .5, stagger: .06 }, '-=.4')
      .from('.finder', { y: 40, opacity: 0, duration: .9 }, '-=.9');
    gsap.fromTo('#heroImg', { scale: 1.08 }, { scale: 1, duration: 1.8, ease: 'power2.out' });
    if (!window.ScrollTrigger) return;
    gsap.to('.hero__bg img', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.fromTo('.campers__bg img', { yPercent: -8 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: '.campers', start: 'top bottom', end: 'bottom top', scrub: true } });
    // section headers
    $$('.sh, .campers__hd, .faq__h').forEach(el => gsap.from(el.children.length ? el.children : el, { y: 30, opacity: 0, duration: .8, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
    // batched reveals
    window.ScrollTrigger.batch('[data-reveal]', {
      start: 'top 92%', once: true,
      onEnter: b => gsap.fromTo(b, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: .8, stagger: .07, ease: 'power3.out', clearProps: 'transform,opacity' })
    });
    gsap.from('#rail', { x: 60, opacity: 0, duration: 1, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: '#rail', start: 'top 90%', once: true } });
    gsap.from('.ctab tbody tr', { opacity: 0, x: -16, duration: .5, stagger: .05, clearProps: 'transform,opacity', scrollTrigger: { trigger: '.ctab', start: 'top 85%', once: true } });
    // safety net: never leave anything hidden
    setTimeout(() => $$('[data-reveal], .sh > *, #rail').forEach(el => { if (getComputedStyle(el).opacity === '0') gsap.set(el, { clearProps: 'transform,opacity' }); }), 6000);
    window.ScrollTrigger.refresh();
  });
})();
