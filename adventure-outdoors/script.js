/* Adventure Outdoors — homepage concept v2. Product data from adventure-outdoors.ca (Dec 2026). */
const VEH = {
  'Chevrolet': { 'Colorado': { b: 'truck' }, 'Equinox': { b: 'suv', r: 'raised' }, 'Silverado 1500': { b: 'truck' } },
  'Ford': { 'Bronco': { b: 'suv', r: 'fixed' }, 'Explorer': { b: 'suv', r: 'flush' }, 'F-150': { b: 'truck' }, 'Maverick': { b: 'truck' }, 'Ranger': { b: 'truck' } },
  'GMC': { 'Sierra 1500': { b: 'truck' } },
  'Honda': { 'Civic': { b: 'sedan', r: 'naked' }, 'CR-V': { b: 'suv', r: 'naked' }, 'Pilot': { b: 'suv', r: 'flush' }, 'Ridgeline': { b: 'truck' } },
  'Hyundai': { 'Santa Fe': { b: 'suv', r: 'flush' }, 'Tucson': { b: 'suv', r: 'flush' } },
  'Jeep': { 'Grand Cherokee': { b: 'suv', r: 'raised' }, 'Wrangler': { b: 'suv', r: 'fixed' } },
  'Kia': { 'Sportage': { b: 'suv', r: 'flush' }, 'Telluride': { b: 'suv', r: 'raised' } },
  'Mazda': { 'CX-5': { b: 'suv', r: 'flush' }, 'CX-50': { b: 'suv', r: 'raised' } },
  'Nissan': { 'Frontier': { b: 'truck' }, 'Rogue': { b: 'suv', r: 'flush' } },
  'Ram': { '1500': { b: 'truck' } },
  'Rivian': { 'R1S': { b: 'suv', r: 'fixed' }, 'R1T': { b: 'truck' } },
  'Subaru': { 'Crosstrek': { b: 'wagon', r: 'raised' }, 'Forester': { b: 'suv', r: 'raised' }, 'Outback': { b: 'wagon', r: 'raised' }, 'WRX': { b: 'sedan', r: 'naked' } },
  'Tesla': { 'Model 3': { b: 'sedan', r: 'fixed' }, 'Model Y': { b: 'suv', r: 'fixed' } },
  'Toyota': { '4Runner': { b: 'suv', r: 'raised' }, 'Corolla': { b: 'sedan', r: 'naked' }, 'Highlander': { b: 'suv', r: 'raised' }, 'RAV4': { b: 'suv', r: 'raised' }, 'Tacoma': { b: 'truck' }, 'Tundra': { b: 'truck' } },
  'Volkswagen': { 'Atlas': { b: 'suv', r: 'raised' }, 'ID.4': { b: 'suv', r: 'flush' }, 'Tiguan': { b: 'suv', r: 'raised' } }
};
const YEARS = []; for (let y = 2027; y >= 2008; y--) YEARS.push(y);
const ROOF = { naked: 'Bare / naked roof', raised: 'Raised side rails', flush: 'Flush side rails', fixed: 'Fixed mount points', truck: 'Truck bed' };
const P = [
  {"id":"ev","n":"Everest AO × Roahtrip Roof Cargo Box (Large)","br":"AO × Roahtrip","t":"box","c":"box","p":694.24,"w":799.24,"u":524.24,"pre":594.24,"sku":"AO-EVEREST","r":4.9,"rc":186,"rent":39,"inst":29.24,"big":1,"stock":"In stock · Burnaby","need":"rack","img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/Everest_AO_Roof_Cargo_Box-Large_Aerodynamic_Cargo_Box.webp","url":"https://www.adventure-outdoors.ca/products/everest-ao-roof-cargo-box"},
  {"id":"stream","n":"Stream AO × Roahtrip Low-Profile Cargo Box","br":"AO × Roahtrip","t":"box","c":"box","p":644.24,"w":744.24,"u":444.24,"pre":574.24,"sku":"AO-STREAM","r":4.8,"rc":92,"rent":35,"inst":29.24,"big":1,"stock":"In stock · Burnaby","need":"rack","img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/Stream_AO_Roof_Cargo_Box_Aerodynamic_Rooftop_Storage_adeb0915-2ec6-441d-939b-de9027d06411.webp","url":"https://www.adventure-outdoors.ca/products/stream-ao-roof-cargo-box"},
  {"id":"woods","n":"Woods AO × Roahtrip Cargo Box (Dual-Side)","br":"AO × Roahtrip","t":"box","c":"box","p":574.24,"w":694.24,"u":394.24,"pre":524.24,"sku":"AO-WOODS","r":4.8,"rc":77,"rent":29,"inst":24.24,"big":1,"stock":"Low stock · 3 left","lo":1,"need":"rack","img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/woods-ao-roof-cargo-box-glossy-black-aerodynamic-closed-view.jpg","url":"https://www.adventure-outdoors.ca/products/woods-ao-cargo-box"},
  {"id":"ab","n":"AetherBars AO × Roahtrip Roof Rack (Locks & T-Slot)","br":"AetherBars","t":"rack","c":"rack","p":244.24,"w":424.24,"sku":"AO-AETHER","r":4.8,"rc":241,"stock":"In stock · Burnaby","need":"roof","img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/aetherbars-ao-raised-rails-roof-rack-foot-pack-lock-core.webp","url":"https://www.adventure-outdoors.ca/products/aetherbars-ao-raised-rails-roof-racks"},
  {"id":"ykr","n":"Yakima TimberLine FX Roof Rack — Raised Rails","br":"Yakima","t":"rack","c":"rack","p":389.99,"sku":"YK-TIMBERFX","r":4.9,"rc":64,"stock":"In stock · Burnaby","need":"roof","roof":"raised","img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/Yakima_TimberLine_FX_1.webp","url":"https://www.adventure-outdoors.ca/products/yakima-timberline-fx-raised-rail-roof-rack-integrated-crossbars"},
  {"id":"ykn","n":"Yakima BaseLine FX Roof Rack — Bare Roof","br":"Yakima","t":"rack","c":"rack","p":389.99,"sku":"YK-BASEFX","r":4.8,"rc":51,"stock":"In stock · Burnaby","need":"roof","roof":"naked","img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/AdventureOutdoorsBaseLineFXIntegratedCrossbarforNakedRoofVehicles-1.webp","url":"https://www.adventure-outdoors.ca/products/baseline-fx-integrated-crossbars-naked-roof-vehicles"},
  {"id":"ykf","n":"Yakima SightLine FX Roof Rack — Flush Rails","br":"Yakima","t":"rack","c":"rack","p":389.99,"sku":"YK-SIGHTFX","r":4.8,"rc":38,"stock":"In stock · Burnaby","need":"roof","roof":"flush","img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/SightLineFXIntegratedCrossbarforFlushRails-AdventureOutdoors.webp","url":"https://www.adventure-outdoors.ca/products/yakima-sightline-fx-flush-rail-crossbar-jetstream-black"},
  {"id":"ykx","n":"Yakima SkyLine FX Roof Rack — Fixed Points","br":"Yakima","t":"rack","c":"rack","p":389.99,"sku":"YK-SKYFX","r":4.8,"rc":29,"stock":"In stock · Burnaby","need":"roof","roof":"fixed","img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/SkyLineFXIntegratedCrossbarForFixedPointsandTracks-AdventureOutdoors_e122952b-8a3e-4f05-b08d-c0a2754c77d8.webp","url":"https://www.adventure-outdoors.ca/products/skyline-fx-integrated-roof-rack-crossbars-fixed-points"},
  {"id":"cc","n":"2025 Cocoon AO Clamshell Rooftop Tent","br":"Cocoon AO","t":"tent","c":"tent","p":1624.24,"w":2424.24,"sku":"AO-COCOON25","r":4.9,"rc":97,"rent":89,"inst":74.24,"big":1,"stock":"Low stock · 3 left","lo":1,"need":"rack","img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/cocoon-ao-clamshell-rooftop-tent-side-profile-open.webp","url":"https://www.adventure-outdoors.ca/products/2025-cocoon-ao-clamshell-rooftop-tent"},
  {"id":"ovs","n":"OVS XD Everest Hard Shell Rooftop Tent","br":"Overland Vehicle Systems","t":"tent","c":"tent","p":3786.63,"w":4369.19,"sku":"OVS-XD-EVR","r":4.9,"rc":21,"inst":74.24,"big":1,"stock":"In stock · Burnaby","need":"rack","img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/ovs-xd-everest-roof-top-tent-open-hero.webp","url":"https://www.adventure-outdoors.ca/products/ovs-xd-everest-cantilever-aluminium-hard-shell-roof-top-tent"},
  {"id":"ore","n":"Ore AO × Roahtrip Basket-Platform Hybrid","br":"AO × Roahtrip","t":"basket","c":"box","p":224.24,"w":424.24,"sku":"AO-ORE","r":4.8,"rc":73,"stock":"In stock · Burnaby","need":"rack","img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/ore-ao-cargo-basket-platform-angled-roof-rack-basket.webp","url":"https://www.adventure-outdoors.ca/products/ore-ao-cargo-basket-platform"},
  {"id":"alloy","n":"Alloy AO × Roahtrip Heavy-Duty Cargo Basket","br":"AO × Roahtrip","t":"basket","c":"box","p":344.24,"w":374.24,"u":194.24,"pre":294.24,"sku":"AO-ALLOY","r":4.7,"rc":58,"stock":"In stock · Burnaby","need":"rack","img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/Alloy_AO_Heavy_Duty_Cargo_Baskets.webp","url":"https://www.adventure-outdoors.ca/products/alloy-ao-heavy-duty-roof-cargo-basket"},
  {"id":"bike","n":"RockyMounts MachTen Roof Bike Rack","br":"RockyMounts","t":"bike","c":"rack","p":399.99,"sku":"RM-MACHTEN","r":4.8,"rc":39,"inst":27.24,"stock":"In stock · Burnaby","need":"rack","img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/rockymounts-machten-roof-bike-rack-01-open-product.webp","url":"https://www.adventure-outdoors.ca/products/rockymounts-machten-roof-bike-rack"},
  {"id":"hitch","n":"INNO Quick Base Hitch Cargo Tray","br":"INNO","t":"hitchbox","c":"box","p":549.99,"sku":"INNO-INH10","r":4.7,"rc":31,"inst":24.24,"stock":"In stock · Burnaby","need":"hitch","img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/inno-quick-base-hitch-cargo-tray-inh10-matte-black.webp","url":"https://www.adventure-outdoors.ca/products/inno-quick-base-hitch-cargo-tray"},
  {"id":"awn","n":"San Hima 270° Free-Standing Awning","br":"San Hima","t":"awning","c":"tent","p":894.24,"w":994.24,"sku":"SH-AWN270","r":4.8,"rc":26,"inst":47.24,"big":1,"stock":"In stock · Burnaby","need":"rack","img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/San-Hima-270-Degree-Freestanding-Awning-Vehicle-Campsite.webp","url":"https://www.adventure-outdoors.ca/products/san-hima-270-freestanding-awning-led-l-brackets"},
  {"id":"sup","n":"AO Aqua Stand-Up Paddleboard","br":"Adventure Outdoors","t":"sup","c":"rack","p":194.24,"w":344.24,"sku":"AO-AQUA","r":4.7,"rc":44,"rent":35,"stock":"In stock · Burnaby","uni":1,"img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/AO_Aqua_Stand-Up_Paddleboard.webp","url":"https://www.adventure-outdoors.ca/products/ao-aqua-stand-up-paddleboard"},
  {"id":"bedr","n":"OVS Ruff Rax Bed Rack — Silverado / Sierra 1500 (2014–18)","br":"Overland Vehicle Systems","t":"bedrack","c":"truck","p":1893.31,"w":3779.34,"sku":"OVS-RUFFRAX","r":4.8,"rc":19,"inst":97.24,"big":1,"stock":"In stock · Burnaby","fits":["Chevrolet|Silverado 1500","GMC|Sierra 1500"],"yr":[2014,2018],"img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/ovs-ruff-rax-bed-rack-chevrolet-silverado-installed-rear-three-quarter.webp","url":"https://www.adventure-outdoors.ca/products/ovs-ruff-rax-bed-rack-for-2014-2018-chevrolet-silverado-and-gmc-sierra-1500"},
  {"id":"ton","n":"EnthuZe R-Series Hard Tri-Fold Tonneau — Tacoma","br":"EnthuZe","t":"tonneau","c":"truck","p":999.99,"sku":"EZ-RTRI-TAC","r":4.6,"rc":22,"inst":57.24,"big":1,"stock":"Ships in 3–5 days","fits":["Toyota|Tacoma"],"img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/enthuze-r-series-low-profile-hard-tri-fold-tonneau-cover-white-background-closed-side-view.webp","url":"https://www.adventure-outdoors.ca/products/enthuze-r-series-hard-tri-fold-tonneau-cover-toyota-tacoma-2005-2015"},
  {"id":"gwt","n":"GullWing Aluminum Truck Cap — Toyota Tacoma (2016–23)","br":"GullWing Caps","t":"cap","c":"truck","p":2244.24,"w":3069.24,"sku":"GW-GWT","r":5,"rc":64,"inst":194.24,"big":1,"stock":"In stock · ships free","fits":["Toyota|Tacoma"],"yr":[2016,2023],"img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/toyota_Tacoma_with_gullwing_caps_aerowing_truck_Canopy_9b314894-df2d-4472-82fc-6488c577a417.webp","url":"https://www.adventure-outdoors.ca/products/2016-2023-toyota-tacoma-truck-cap"},
  {"id":"gwf","n":"GullWing Aluminum Truck Cap — Ford F-150","br":"GullWing Caps","t":"cap","c":"truck","p":2624.24,"w":3169.24,"sku":"GW-GWF","r":5,"rc":58,"inst":194.24,"big":1,"stock":"In stock · ships free","fits":["Ford|F-150"],"img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/ford_f150_with_gullwing_caps_aerowing_truck_Canopy.webp","url":"https://www.adventure-outdoors.ca/products/ford-f150-truck-cap"},
  {"id":"gws","n":"GullWing Aluminum Truck Cap — Chevrolet Silverado 1500 (2019+)","br":"GullWing Caps","t":"cap","c":"truck","p":2374.24,"w":3169.24,"sku":"GW-GWS","r":5,"rc":41,"inst":194.24,"big":1,"stock":"In stock · ships free","fits":["Chevrolet|Silverado 1500"],"yr":[2019,2027],"img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/chevy_silverado_1500_with_gullwing_caps_aerowing_truck_Canopy_7dba3d0a-c489-4b2c-95a2-63c2d8e2af7b.webp","url":"https://www.adventure-outdoors.ca/products/chevy-silverado-1500-truck-cap"},
  {"id":"gwsi","n":"GullWing Aluminum Truck Cap — GMC Sierra 1500 (2019+)","br":"GullWing Caps","t":"cap","c":"truck","p":2374.24,"w":3169.24,"sku":"GW-GWSI","r":5,"rc":18,"inst":194.24,"big":1,"stock":"In stock · ships free","fits":["GMC|Sierra 1500"],"yr":[2019,2027],"img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/gmc_sierra_1500_hd_with_gullwing_caps_aerowing_truck_Canopy_24d187e9-0c9d-4863-b1f2-34ae2f1d0d07.webp","url":"https://www.adventure-outdoors.ca/products/gmc-sierra-1500-truck-cap"},
  {"id":"gwm","n":"GullWing Aluminum Truck Cap — Ford Maverick","br":"GullWing Caps","t":"cap","c":"truck","p":2624.24,"w":3014.24,"sku":"GW-GWM","r":5,"rc":33,"inst":194.24,"big":1,"stock":"In stock · ships free","fits":["Ford|Maverick"],"img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/White-Ford-Maverick-with-Gullwing-caps-canopy.webp","url":"https://www.adventure-outdoors.ca/products/ford-maverick-truck-cap"},
  {"id":"gwtu","n":"GullWing Aluminum Truck Cap — Toyota Tundra","br":"GullWing Caps","t":"cap","c":"truck","p":2444.24,"w":2964.24,"sku":"GW-GWTU","r":5,"rc":12,"inst":194.24,"big":1,"stock":"In stock · ships free","fits":["Toyota|Tundra"],"img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/toyota_tundra_with_gullwing_caps_aerowing_truck_Canopy.webp","url":"https://www.adventure-outdoors.ca/products/toyota-tundra-truck-cap"},
  {"id":"gwr","n":"GullWing Aluminum Truck Cap — RAM 1500","br":"GullWing Caps","t":"cap","c":"truck","p":2624.24,"w":3164.24,"sku":"GW-GWR","r":5,"rc":12,"inst":194.24,"big":1,"stock":"In stock · ships free","fits":["Ram|1500"],"img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/ram_1500_with_gullwing_caps_aerowing_truck_Canopy.webp","url":"https://www.adventure-outdoors.ca/products/ram-1500-truck-cap"},
  {"id":"gwc","n":"GullWing Aluminum Truck Cap — Chevrolet Colorado (2015–22)","br":"GullWing Caps","t":"cap","c":"truck","p":2394.24,"w":3069.24,"sku":"GW-GWC","r":5,"rc":12,"inst":194.24,"big":1,"stock":"In stock · ships free","fits":["Chevrolet|Colorado"],"yr":[2015,2022],"img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/chevy_colorado_with_gullwing_caps_aerowing_truck_Canopy.webp","url":"https://www.adventure-outdoors.ca/products/2015-2022-chevy-colorado-truck-cap"},
  {"id":"gwn","n":"GullWing Aluminum Truck Cap — Nissan Frontier","br":"GullWing Caps","t":"cap","c":"truck","p":2244.24,"w":3069.24,"sku":"GW-GWN","r":5,"rc":12,"inst":194.24,"big":1,"stock":"In stock · ships free","fits":["Nissan|Frontier"],"img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/Nissan_Frontier_PRO-4X_with_gullwing_caps_aerowing_truck_Canopy.webp","url":"https://www.adventure-outdoors.ca/products/nissan-frontier-truck-cap"},
  {"id":"gwrg","n":"GullWing Aluminum Truck Cap — Ford Ranger","br":"GullWing Caps","t":"cap","c":"truck","p":2274.24,"w":3069.24,"sku":"GW-GWRG","r":5,"rc":12,"inst":194.24,"big":1,"stock":"In stock · ships free","fits":["Ford|Ranger"],"img":"https://cdn.shopify.com/s/files/1/0748/3857/3296/files/ford_ranger_with_gullwing_caps_aerowing_truck_Canopy.webp","url":"https://www.adventure-outdoors.ca/products/ford-ranger-truck-cap"},
  {"id":"lb","n":"12V Truck Cap Interior Light Bar","br":"GullWing Caps","t":"light","c":"truck","p":144.24,"w":174.24,"sku":"GW-LB12","r":4.9,"rc":88,"stock":"In stock","uni":1,"img":"https://cdn.shopify.com/s/files/1/0801/3850/2180/files/Truck_Cap_Interior_Light_Bar-Truck_Topper_12V_Light.webp"}
];

/* ================= APP ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ic = (n, s = 16) => `<svg width="${s}" height="${s}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const money = n => '$' + Number(n).toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const money0 = n => '$' + Math.round(n).toLocaleString('en-CA');
const byId = id => P.find(p => p.id === id);
const img = (u, w = 600) => u ? u + (u.includes('?') ? '&' : '?') + 'width=' + w : '';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = () => innerWidth <= 760;
const shortName = n => n.replace(/ AO × Roahtrip/, '').replace(/ — .*/, '').replace(/ \(.*\)/, '');

/* ---------- toast ---------- */
let toastT;
function toast(msg) {
  const t = $('#toast');
  t.innerHTML = ic('check', 16) + '<span>' + msg + '</span>';
  t.classList.add('is-on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-on'), 2600);
}

/* ================= VEHICLE ================= */
let veh = LS.get('ao_veh', null);
function vInfo(v = veh) {
  if (!v) return null;
  const d = (VEH[v.mk] || {})[v.md] || { b: 'suv', r: 'raised' };
  return { b: d.b, r: d.b === 'truck' ? 'truck' : d.r, short: `${v.y} ${v.md}`, full: `${v.y} ${v.mk} ${v.md}` };
}
function fitOf(p, v = veh) {
  if (!v) return { s: 'na', t: 'Add your vehicle to check fit' };
  const vi = vInfo(v);
  if (p.uni) return { s: 'ok', t: 'Universal fit' };
  if (p.fits) {
    const ok = p.fits.includes(v.mk + '|' + v.md) && (!p.yr || (v.y >= p.yr[0] && v.y <= p.yr[1]));
    return ok ? { s: 'ok', t: `Fits your ${vi.short}` } : { s: 'no', t: `Doesn't fit your ${vi.short}` };
  }
  if (p.need === 'hitch') return { s: 'ok', t: 'Fits with a 2" hitch' };
  if (vi.b === 'truck') {
    if (p.t === 'tent' || p.t === 'awning') return { s: 'ok', t: 'Fits with a bed rack' };
    if (p.need === 'roof' || p.need === 'rack') return { s: 'no', t: 'Cab roof not recommended' };
  }
  if (p.need === 'roof') {
    if (p.roof && p.roof !== vi.r) return { s: 'no', t: `For ${ROOF[p.roof].toLowerCase()}` };
    return { s: 'ok', t: `Fits your ${vi.short}` };
  }
  if (p.need === 'rack') return { s: 'ok', t: `Fits your ${vi.short} with a rack` };
  return { s: 'ok', t: `Fits your ${vi.short}` };
}
const RACK_BY_ROOF = { naked: 'ykn', raised: 'ykr', flush: 'ykf', fixed: 'ykx' };

function fillVeh(ySel, mSel, dSel, v, onChange) {
  ySel.innerHTML = '<option value="">Year</option>' + YEARS.map(y => `<option>${y}</option>`).join('');
  const makes = Object.keys(VEH).sort();
  const setMakes = () => {
    const prev = mSel.value;
    mSel.innerHTML = '<option value="">Make</option>' + makes.map(m => `<option>${m}</option>`).join('');
    mSel.value = prev;
    mSel.disabled = !ySel.value;
  };
  const setModels = () => {
    const prev = dSel.value;
    const ms = mSel.value ? Object.keys(VEH[mSel.value]).sort() : [];
    dSel.innerHTML = '<option value="">Model</option>' + ms.map(m => `<option>${m}</option>`).join('');
    if (ms.includes(prev)) dSel.value = prev;
    dSel.disabled = !mSel.value;
  };
  setMakes(); setModels();
  if (v) { ySel.value = v.y; setMakes(); mSel.value = v.mk; setModels(); dSel.value = v.md; }
  ySel.onchange = () => { setMakes(); setModels(); onChange(); };
  mSel.onchange = () => { setModels(); onChange(); };
  dSel.onchange = onChange;
  const get = () => ySel.value && mSel.value && dSel.value ? { y: +ySel.value, mk: mSel.value, md: dSel.value } : null;
  return { get, set(v2) { ySel.value = v2.y; setMakes(); mSel.value = v2.mk; setModels(); dSel.value = v2.md; onChange(); } };
}

function setVeh(v, silent) {
  veh = v; LS.set('ao_veh', v);
  renderVehUI();
  if (v && !silent) toast(`Saved: ${vInfo().full}`);
}
function renderVehUI() {
  const vi = vInfo();
  $('#garageTxt').textContent = vi ? vi.short : 'Add vehicle';
  $('#garageBtn').classList.toggle('has', !!vi);
  $('#mbarTxt').textContent = vi ? `Shop for my ${vi.short}` : 'Check what fits';
  renderFitRes(); renderBest(); renderCats(); renderBookVeh(); renderGWDefault(); renderRoofs(); renderCart();
}

/* ================= HEADER / NAV ================= */
const hdr = $('#hdr');
function onScroll() {
  const y = scrollY;
  hdr.classList.toggle('is-stuck', y > 40);
  const f = $('#fit').getBoundingClientRect();
  $('#mbar').classList.toggle('is-on', f.bottom < 0);
}
addEventListener('scroll', onScroll, { passive: true });

const nav = $('#nav');
const navX = document.createElement('button');
navX.className = 'circ navx'; navX.setAttribute('aria-label', 'Close menu'); navX.innerHTML = ic('x', 18);
nav.prepend(navX);
function navOpen(on) {
  nav.classList.toggle('is-on', on);
  $('#menuBtn').setAttribute('aria-expanded', on);
  scrim(on, 'nav');
}
$('#menuBtn').onclick = () => navOpen(true);
navX.onclick = () => navOpen(false);
$$('a', nav).forEach(a => a.addEventListener('click', () => {
  if (a.dataset.f) setFilter(a.dataset.f);
  if (nav.classList.contains('is-on')) navOpen(false);
}));

/* scrim shared by cart + mobile nav */
let scrimFor = null;
function scrim(on, who) {
  scrimFor = on ? who : null;
  $('#scrim').classList.toggle('is-on', on);
  document.documentElement.style.overflow = on ? 'hidden' : '';
  if (window.__lenis) on ? __lenis.stop() : __lenis.start();
}
$('#scrim').onclick = () => { if (scrimFor === 'nav') navOpen(false); else cartOpen(false); };

/* smooth anchors */
function goTo(sel) {
  const el = typeof sel === 'string' ? $(sel) : sel; if (!el) return;
  if (window.__lenis) __lenis.scrollTo(el, { offset: -80, duration: 1.2 });
  else el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || a.getAttribute('href').length < 2) return;
  e.preventDefault();
  goTo(a.getAttribute('href'));
});

/* ================= HERO ================= */
const SCENES = [
  { k: 'Bike racks', img: 'hero-bike', pid: 'bike', alt: 'SUV with a mountain bike on a roof bike rack at a forest campsite' },
  { k: 'Rooftop tents', img: 'hero-rtt', pid: 'ovs', alt: 'Truck with a hard shell rooftop tent at a riverside camp' },
  { k: 'Truck caps', img: 'hero-cap', pid: 'gwt', alt: 'Toyota Tacoma with a GullWing aluminum truck cap on a muddy trail' },
  { k: 'Cargo boxes', img: 'hero-box', pid: 'ev', alt: 'Tacoma with a truck cap and a roof cargo box on a lakeside road' }
];
let scene = 0;
const hero = $('#top'), heroMedia = $('#heroMedia'), heroTabs = $('#heroTabs'), pin = $('#heroPin');
heroMedia.innerHTML = SCENES.map((s, i) => `<figure class="hs${i === 0 ? ' is-on' : ''}"><img src="img/${s.img}-m.webp" srcset="img/${s.img}-m.webp 900w, img/${s.img}.webp 1600w" sizes="100vw" alt="${s.alt}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}></figure>`).join('');
heroTabs.innerHTML = SCENES.map((s, i) => `<button class="htab${i === 0 ? ' is-on' : ''}" role="tab" aria-selected="${i === 0}" data-i="${i}"><b>0${i + 1}</b>${s.k}</button>`).join('');
if (RM) hero.classList.add('is-paused');
function renderPin() {
  const p = byId(SCENES[scene].pid);
  pin.innerHTML = `<div class="pin__img"><img src="${img(p.img, 200)}" alt=""></div>
    <div><span class="pin__k"><i></i>In this photo</span><p class="pin__t">${shortName(p.n)}</p>
    <div class="pin__row"><span class="pin__p">${money(p.p)}${p.w ? `<small><s>${money(p.w)}</s></small>` : ''}</span><button class="pin__add" data-add="${p.id}">${ic('plus', 13)}Add</button></div></div>`;
}
function setScene(i) {
  scene = (i + SCENES.length) % SCENES.length;
  $$('.hs', heroMedia).forEach((f, j) => f.classList.toggle('is-on', j === scene));
  $$('.htab', heroTabs).forEach((t, j) => {
    t.classList.toggle('is-on', j === scene);
    t.classList.toggle('is-done', j < scene);
    t.setAttribute('aria-selected', j === scene);
    if (j === scene) { t.style.animation = 'none'; void t.offsetWidth; t.style.animation = ''; }
  });
  pin.classList.add('is-out');
  setTimeout(() => { renderPin(); pin.classList.remove('is-out'); }, 300);
}
renderPin();
heroTabs.addEventListener('click', e => { const t = e.target.closest('.htab'); if (t) setScene(+t.dataset.i); });
heroTabs.addEventListener('animationend', e => { if (e.target.classList.contains('is-on') && !RM) setScene(scene + 1); });
const heroFrame = $('.hero__frame');
let heroVisible = true, heroHover = false;
const updPause = () => hero.classList.toggle('is-paused', RM || !heroVisible || heroHover || document.hidden);
heroFrame.addEventListener('mouseenter', () => { heroHover = true; updPause(); });
heroFrame.addEventListener('mouseleave', () => { heroHover = false; updPause(); });
document.addEventListener('visibilitychange', updPause);
new IntersectionObserver(([en]) => { heroVisible = en.isIntersecting; updPause(); }).observe(heroFrame);

/* ================= FINDER ================= */
const finder = fillVeh($('#fYear'), $('#fMake'), $('#fModel'), veh, () => { $('#fitGo').disabled = !finder.get(); });
$('#fitGo').disabled = !finder.get();
$('#fit').addEventListener('submit', e => {
  e.preventDefault();
  const v = finder.get(); if (!v) return;
  setVeh(v);
  $('#fitRes').hidden = false;
  if (window.gsap && !RM) gsap.fromTo('#fitRes', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .6, ease: 'power3.out' });
});
$$('.qp').forEach(b => b.onclick = () => {
  const [y, mk, md] = b.dataset.v.split('|');
  switchMode('veh');
  finder.set({ y: +y, mk, md });
  $('#fit').requestSubmit();
});
function switchMode(m) {
  $$('.finder__mode button').forEach(b => { const on = b.dataset.mode === m; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on); });
  $('#modeVeh').hidden = m !== 'veh';
  $('#modePart').hidden = m !== 'part';
  $('#partRes').hidden = m !== 'part' || !$('#partIn').value.trim();
  if (m === 'part') $('#partIn').focus();
}
$$('.finder__mode button').forEach(b => b.onclick = () => switchMode(b.dataset.mode));

function searchP(q) {
  q = q.trim().toLowerCase(); if (!q) return [];
  const terms = q.split(/\s+/);
  return P.map(p => {
    const hay = (p.n + ' ' + p.sku + ' ' + p.br + ' ' + p.t).toLowerCase();
    let s = 0;
    for (const t of terms) { if (!hay.includes(t)) return null; s += p.sku.toLowerCase().includes(t) ? 3 : 1; }
    return { p, s };
  }).filter(Boolean).sort((a, b) => b.s - a.s).map(x => x.p);
}
const hl = (s, q) => {
  let out = esc(s);
  q.trim().split(/\s+/).filter(t => t.length > 1).forEach(t => {
    out = out.replace(new RegExp('(' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>');
  });
  return out;
};
function presRow(p, q) {
  const f = fitOf(p);
  return `<div class="pres"><div class="pres__img"><img src="${img(p.img, 120)}" alt="" loading="lazy"></div>
    <div><b>${hl(p.n, q)}</b><code>${hl(p.sku, q)}</code>${veh ? ` <small class="${f.s === 'ok' ? 'u' : ''}" style="font-size:12px;color:${f.s === 'ok' ? 'var(--accd)' : 'var(--warn)'}"> · ${f.t}</small>` : ''}</div>
    <span class="pres__p">${money(p.p)}</span><button class="mini" data-add="${p.id}" aria-label="Add ${esc(p.n)} to cart">${ic('plus', 16)}</button></div>`;
}
$('#partIn').addEventListener('input', e => {
  const q = e.target.value, r = searchP(q).slice(0, 4);
  const box = $('#partRes');
  box.hidden = !q.trim();
  box.innerHTML = r.length ? r.map(p => presRow(p, q)).join('') : `<p class="muted" style="margin:4px">No match for "${esc(q)}". <a href="tel:+17786527496" style="text-decoration:underline">Call us</a> — we stock parts that aren't online yet.</p>`;
});

function renderFitRes() {
  const box = $('#fitRes'), vi = vInfo();
  if (!vi) { box.hidden = true; return; }
  const fitting = P.filter(p => fitOf(p).s === 'ok');
  const rack = vi.b === 'truck' ? byId('bedr') : byId(RACK_BY_ROOF[vi.r]);
  const cap = P.find(p => p.t === 'cap' && fitOf(p).s === 'ok');
  const cnt = c => fitting.filter(p => p.c === c).length;
  const cats = [
    { f: 'rack', l: vi.b === 'truck' ? 'Bed racks' : 'Roof racks', p: rack, s: vi.b === 'truck' ? (fitOf(rack).s === 'ok' ? 'Fits your truck' : 'Ask about your truck') : ROOF[vi.r] },
    { f: 'box', l: 'Cargo boxes', p: byId('ev'), s: `${cnt('box')} fit your ${veh.md}` },
    { f: 'tent', l: 'Rooftop tents', p: byId('cc'), s: `${cnt('tent')} fit · rent from $69/day` },
    { f: 'truck', l: 'Truck caps', p: cap || byId('gwt'), s: cap ? `GullWing cap from ${money0(cap.p)}` : 'For pickup trucks', no: !cap }
  ];
  box.innerHTML = `<div class="fitres__top"><div><span class="fitres__k">${ic('check', 14)}Saved to your garage</span>
    <h3>${fitting.length} products fit your ${vi.full}.</h3><p>${vi.b === 'truck' ? 'Truck bed setup' : ROOF[vi.r]} · we'll check fit again in your cart.</p></div>
    <div class="fitres__acts"><button class="btn btn--acc" data-shopfit>Shop what fits${ic('arrow', 18)}</button><button class="btn btn--ghost" data-garage>Change</button></div></div>
    <div class="fitres__cats">${cats.map(c => `<button class="fcat${c.no ? ' is-no' : ''}" data-cat="${c.f}"><span class="fcat__img"><img src="${img(c.p.img, 160)}" alt="" loading="lazy"></span><span><b>${c.l}</b><small>${c.s}</small></span></button>`).join('')}</div>`;
}
$('#fitRes').addEventListener('click', e => {
  if (e.target.closest('[data-shopfit]')) { $('#fitOnly').checked = true; setFilter('all'); goTo('#best'); }
  const c = e.target.closest('[data-cat]');
  if (c) { if (c.dataset.cat === 'truck') { location.href = 'gullwing-caps/'; return; } setFilter(c.dataset.cat); goTo('#best'); }
});

/* garage modal */
const vmod = $('#vmod');
let modal;
function vmodOpen(on) {
  vmod.hidden = !on;
  if (on) {
    modal = fillVeh($('#mYear'), $('#mMake'), $('#mModel'), veh, () => { $('#mSave').disabled = !modal.get(); });
    $('#mSave').disabled = !modal.get();
    $('#mClear').hidden = !veh;
    setTimeout(() => $('#mYear').focus(), 50);
  }
}
$('#garageBtn').onclick = () => vmodOpen(true);
$('#vmodX').onclick = () => vmodOpen(false);
vmod.addEventListener('click', e => { if (e.target === vmod) vmodOpen(false); });
$('#mSave').onclick = () => { const v = modal.get(); if (!v) return; finder.set(v); setVeh(v); vmodOpen(false); };
$('#mClear').onclick = () => { setVeh(null); vmodOpen(false); toast('Vehicle removed'); };
document.addEventListener('click', e => { if (e.target.closest('[data-garage]')) vmodOpen(true); });
$('#mbarFit').onclick = () => veh ? ($('#fitOnly').checked = true, setFilter('all'), goTo('#best')) : goTo('#fit');

/* ================= SEARCH OVERLAY ================= */
const srch = $('#srch');
function srchOpen(on) {
  srch.hidden = !on;
  if (on) { $('#srchIn').value = ''; renderSrch(''); setTimeout(() => $('#srchIn').focus(), 30); }
}
function renderSrch(q) {
  const r = searchP(q).slice(0, 6), box = $('#srchRes');
  if (!q.trim()) {
    box.innerHTML = `<h4>Popular</h4><div class="srch__chips">${['Cargo box', 'Rooftop tent', 'Tacoma cap', 'Bike rack', 'AO-EVEREST', 'Paddleboard'].map(t => `<button class="qp" data-q="${t}">${t}</button>`).join('')}</div>
      <h4>Best sellers</h4>${['ev', 'cc', 'bike'].map(id => presRow(byId(id), '')).join('')}`;
    return;
  }
  box.innerHTML = r.length ? `<h4>${r.length} result${r.length > 1 ? 's' : ''}</h4>` + r.map(p => presRow(p, q)).join('') : `<p class="muted" style="padding:12px">Nothing found for "${esc(q)}". Try a part number, or <a href="tel:+17786527496" style="text-decoration:underline">call the shop</a>.</p>`;
}
$('#searchBtn').onclick = () => srchOpen(true);
$('#srchX').onclick = () => srchOpen(false);
srch.addEventListener('click', e => {
  if (e.target === srch) srchOpen(false);
  const c = e.target.closest('[data-q]'); if (c) { $('#srchIn').value = c.dataset.q; renderSrch(c.dataset.q); }
});
$('#srchIn').addEventListener('input', e => renderSrch(e.target.value));
document.addEventListener('keydown', e => {
  if (e.key === '/' && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); srchOpen(true); }
  if (e.key === 'Escape') { srchOpen(false); vmodOpen(false); cartOpen(false); navOpen(false); }
});

/* ================= CATEGORIES ================= */
const CATS = [
  { f: 'box', l: 'Cargo boxes', id: 'ev', tag: 'Rent from $29/day' },
  { f: 'tent', l: 'Rooftop tents', id: 'cc' },
  { f: 'rack', l: 'Roof racks', id: 'ab' },
  { f: 'bike', l: 'Bike & water', id: 'bike' },
  { f: 'truck', l: 'Truck caps & beds', id: 'gwt', href: 'gullwing-caps/' }
];
function renderCats() {
  $('#catGrid').innerHTML = CATS.map((c, i) => {
    const items = P.filter(p => c.f === 'bike' ? (p.t === 'bike' || p.t === 'sup' || p.t === 'hitchbox') : p.c === c.f);
    const from = Math.min(...items.filter(p => p.t !== 'awning').map(p => p.p));
    const fits = veh ? items.filter(p => fitOf(p).s === 'ok').length : 0;
    return `<a class="cat" href="${c.href || '#best'}" data-catf="${c.f}">
      <span class="cat__img"><img src="${img(byId(c.id).img, i ? 700 : 1000)}" alt="" loading="lazy"></span>
      <span class="cat__t"><span><span class="cat__n">0${i + 1} · ${items.length} products</span><h3>${c.l}</h3></span></span>
      ${c.tag && !i ? `<span class="cat__tag">${c.tag}</span>` : ''}
      <span class="cat__b"><span class="cat__p">${veh ? `<b>${fits}</b> fit your ${veh.md}` : `From <b>${money0(from)}</b>`}</span><span class="cat__go">${ic('arrow', 18)}</span></span></a>`;
  }).join('');
}
$('#catGrid').addEventListener('click', e => {
  const a = e.target.closest('[data-catf]'); if (!a || a.getAttribute('href') !== '#best') return;
  setFilter(a.dataset.catf === 'bike' ? 'all' : a.dataset.catf);
});

/* ================= BEST SELLERS ================= */
const ORDER = ['ev', 'cc', 'ab', 'bike', 'stream', 'ovs', 'gwt', 'ykr', 'woods', 'ore', 'awn', 'hitch', 'sup', 'gwf', 'alloy', 'ton', 'bedr', 'ykn', 'ykf', 'ykx', 'lb', 'gws', 'gwtu', 'gwr', 'gwm', 'gwc', 'gwn', 'gwrg', 'gwsi'];
let bf = 'all', bShown = 8;
function setFilter(f) {
  bf = f; bShown = 8;
  $$('#bestF button').forEach(b => b.classList.toggle('is-on', b.dataset.f === f));
  renderBest();
}
function bestList() {
  let l = ORDER.map(byId).filter(Boolean);
  if (bf !== 'all') l = l.filter(p => p.c === bf);
  if ($('#fitOnly').checked && veh) l = l.filter(p => fitOf(p).s === 'ok');
  else if (bf === 'all') {
    // keep caps from crowding the grid when not filtered by vehicle
    let caps = 0; l = l.filter(p => p.t !== 'cap' || ++caps <= 2);
  }
  return l;
}
function card(p) {
  const f = fitOf(p);
  let tag = '';
  if (veh) tag = `<span class="pc__tag pc__tag--${f.s === 'ok' ? 'ok' : 'no'}">${ic(f.s === 'ok' ? 'check' : 'x', 12)}${f.s === 'ok' ? 'Fits' : 'No fit'}</span>`;
  else if (p.w && p.w > p.p) tag = `<span class="pc__tag pc__tag--sale">Save ${money0(p.w - p.p)}</span>`;
  const meta = [`<i>${ic('star', 12)} ${p.r} (${p.rc})</i>`];
  if (p.u) meta.push(`<span class="u">Used from ${money0(p.u)}</span>`);
  else if (p.rent) meta.push(`<span class="u">Rent ${money0(p.rent)}/day</span>`);
  else if (p.inst) meta.push(`<i>Install ${money0(p.inst)}</i>`);
  return `<article class="pc" data-rv>
    <div class="pc__img"><img src="${img(p.img, 600)}" alt="${esc(p.n)}" loading="lazy">${tag}
      <button class="pc__add" data-add="${p.id}" aria-label="Add ${esc(p.n)} to cart">${ic('plus', 16)}<span>Add</span></button></div>
    <div class="pc__b"><span class="pc__br">${esc(p.br)}</span><h3 class="pc__t">${esc(shortName(p.n) === p.n ? p.n : p.n)}</h3>
      <div class="pc__price"><b>${money(p.p)}</b>${p.w ? `<s>${money(p.w)}</s>` : ''}</div>
      <div class="pc__meta">${meta.join('')}</div></div></article>`;
}
function renderBest() {
  const l = bestList(), vi = vInfo();
  $('#bestKick').textContent = vi && $('#fitOnly').checked ? `Fits your ${vi.full}` : 'Best sellers';
  $('#bestGrid').innerHTML = l.length ? l.slice(0, bShown).map(card).join('') :
    `<div class="empty">Nothing in this category fits your ${vi ? vi.short : 'vehicle'} yet. <a href="#" data-allf>Show everything</a> or <a href="tel:+17786527496">ask our team</a>.</div>`;
  $('#bestMore').hidden = l.length <= bShown;
  $('#bestMore').textContent = `Show more (${l.length - bShown})`;
  if (window.ScrollTrigger) ScrollTrigger.refresh();
}
$('#bestF').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setFilter(b.dataset.f); });
$('#fitOnly').addEventListener('change', e => {
  if (e.target.checked && !veh) { e.target.checked = false; vmodOpen(true); return; }
  bShown = 8; renderBest();
});
$('#bestMore').onclick = () => { bShown += 8; renderBest(); };
$('#bestGrid').addEventListener('click', e => { if (e.target.closest('[data-allf]')) { e.preventDefault(); $('#fitOnly').checked = false; setFilter('all'); } });

/* ================= RACK BUILDER ================= */
const ROOFSVG = {
  naked: '<path d="M20 44c10-14 28-20 60-20s50 6 60 20" fill="none" stroke="#0e1411" stroke-width="3" stroke-linecap="round"/>',
  raised: '<path d="M20 48c10-14 28-20 60-20s50 6 60 20" fill="none" stroke="#0e1411" stroke-width="3" stroke-linecap="round"/><path d="M38 24h84" stroke="#03a84e" stroke-width="4" stroke-linecap="round"/><path d="M44 24v6M116 24v6" stroke="#03a84e" stroke-width="3"/>',
  flush: '<path d="M20 46c10-14 28-20 60-20s50 6 60 20" fill="none" stroke="#0e1411" stroke-width="3" stroke-linecap="round"/><path d="M40 27h80" stroke="#03a84e" stroke-width="5" stroke-linecap="round"/>',
  fixed: '<path d="M20 46c10-14 28-20 60-20s50 6 60 20" fill="none" stroke="#0e1411" stroke-width="3" stroke-linecap="round"/><g fill="#03a84e"><circle cx="50" cy="28" r="3.5"/><circle cx="110" cy="28" r="3.5"/><circle cx="80" cy="26" r="3.5"/></g>'
};
const ROOFTXT = { naked: 'Smooth roof, no rails', raised: 'Rails with a gap underneath', flush: 'Rails sit on the roof', fixed: 'Hidden mounting points' };
const CARRY = [
  { k: 'box', l: 'Cargo box', id: 'ev', s: 'Luggage, ski gear' },
  { k: 'tent', l: 'Rooftop tent', id: 'cc', s: 'Sleep on the roof' },
  { k: 'bike', l: 'Bikes', id: 'bike', s: 'Fork or wheel mount' },
  { k: 'basket', l: 'Basket', id: 'ore', s: 'Coolers, bins' },
  { k: 'sup', l: 'Paddleboard', id: 'sup', s: 'SUP & kayak' },
  { k: 'rack', l: 'Just the rack', id: 'ab', s: 'Add more later' }
];
const CARRY_ID = { box: 'ev', tent: 'cc', bike: 'bike', basket: 'ore', sup: 'sup', rack: null };
const EXTRA = { box: 'bike', tent: 'awn' };
let bRoof = null, bCarry = null;
function bStep(n) {
  $$('.bstep').forEach(s => s.classList.toggle('is-on', +s.dataset.step === n));
  $$('#bSteps li').forEach((li, i) => { li.classList.toggle('is-on', i + 1 === n); li.classList.toggle('is-done', i + 1 < n); });
}
function renderRoofs() {
  const vr = vInfo() && vInfo().r;
  $('#roofOpts').innerHTML = Object.keys(ROOFSVG).map(r => `<button class="roof${vr === r ? ' is-match' : ''}" data-roof="${r}"><svg viewBox="0 0 160 64" aria-hidden="true">${ROOFSVG[r]}</svg><b>${ROOF[r]}</b><small>${ROOFTXT[r]}</small>${vr === r ? `<span class="roof__m">Your ${veh.md}</span>` : ''}</button>`).join('');
}
$('#carryOpts').innerHTML = CARRY.map(c => `<button data-carry="${c.k}"><span class="carry__img"><img src="${img(byId(c.id).img, 300)}" alt="" loading="lazy"></span><b>${c.l}</b><small>${c.s}</small></button>`).join('');
$('#roofOpts').addEventListener('click', e => { const b = e.target.closest('[data-roof]'); if (b) { bRoof = b.dataset.roof; bStep(2); } });
$('#carryOpts').addEventListener('click', e => { const b = e.target.closest('[data-carry]'); if (b) { bCarry = b.dataset.carry; renderSys(); bStep(3); } });
$$('[data-back]').forEach(b => b.onclick = () => bStep(+b.dataset.back));
function renderSys() {
  const rack = byId(RACK_BY_ROOF[bRoof]), main = CARRY_ID[bCarry] && byId(CARRY_ID[bCarry]), extra = EXTRA[bCarry] && byId(EXTRA[bCarry]);
  const rows = [{ p: rack, on: 1, why: 'Base rack for ' + ROOF[bRoof].toLowerCase() }];
  if (main) rows.push({ p: main, on: 1, why: 'Mounts on the rack' });
  if (extra) rows.push({ p: extra, on: 0, why: 'Often added' });
  const inst = (rack.inst || 0) + (main && main.inst || 0);
  $('#sysOut').innerHTML = `<p class="sys__veh">${ic('car', 16)}${veh && vInfo().r === bRoof ? `Built for your ${vInfo().full}` : ROOF[bRoof]}</p>
    <p class="sys__h">Your system</p>
    ${rows.map((r, i) => `<label class="sysi"><input type="checkbox" data-sys="${r.p.id}" ${r.on ? 'checked' : ''}><span class="sysi__img"><img src="${img(r.p.img, 160)}" alt=""></span><span><b>${esc(shortName(r.p.n))}</b><small>${r.why}</small></span><span class="sysi__p">${money(r.p.p)}${r.p.w ? `<s>${money(r.p.w)}</s>` : ''}</span></label>`).join('')}
    <label class="sysi"><input type="checkbox" data-sysinst checked><span class="sysi__img">${ic('wrench', 22)}</span><span><b>Professional install</b><small>Burnaby bay or at your home</small></span><span class="sysi__p">${money(inst || 29.24)}</span></label>
    <div class="sys__tot"><div><small class="muted">System total</small><br><b id="sysTot"></b></div><span class="sys__save" id="sysSave"></span></div>
    <div class="sys__ctas"><button class="btn btn--acc" id="sysAdd">Add system to cart${ic('arrow', 18)}</button><a class="btn btn--line" href="#install">Book install only</a></div>`;
  sysTotal();
}
function sysTotal() {
  const ids = $$('[data-sys]:checked').map(i => i.dataset.sys), ps = ids.map(byId);
  const inst = $('[data-sysinst]') && $('[data-sysinst]').checked;
  const instP = ps.reduce((s, p) => s + (p.inst || 0), 0);
  const tot = ps.reduce((s, p) => s + p.p, 0) + (inst ? instP : 0);
  const save = ps.reduce((s, p) => s + (p.w ? p.w - p.p : 0), 0);
  $('#sysTot').textContent = money(tot);
  $('#sysSave').textContent = save ? `You save ${money0(save)}` : 'Price Beat Guarantee';
}
$('#sysOut').addEventListener('change', sysTotal);
$('#sysOut').addEventListener('click', e => {
  if (!e.target.closest('#sysAdd')) return;
  const inst = $('[data-sysinst]').checked;
  $$('[data-sys]:checked').forEach(i => addToCart(i.dataset.sys, { inst, quiet: true }));
  cartOpen(true);
});

/* ================= RENT ================= */
const RENT = [['pbox', 'Premium cargo box', 39, 'ev'], ['ebox', 'Essential cargo box', 29, 'woods'], ['ptent', 'Premium rooftop tent', 89, 'ovs'], ['etent', 'Essential rooftop tent', 69, 'cc'], ['hbox', 'Hitch cargo carrier', 29, 'hitch'], ['sup', 'Paddleboard', 35, 'sup']];
let rSel = 'pbox';
$('#rGear').innerHTML = RENT.map(([k, l, r, id]) => `<button class="rg${k === rSel ? ' is-on' : ''}" role="radio" aria-checked="${k === rSel}" data-r="${k}"><span class="rg__img"><img src="${img(byId(id).img, 300)}" alt="" loading="lazy"></span><b>${l}</b><small>${money0(r)}/day</small></button>`).join('');
const iso = d => d.toISOString().slice(0, 10);
(() => {
  const d = new Date(); d.setDate(d.getDate() + ((5 - d.getDay() + 7) % 7 || 7));
  const e = new Date(d); e.setDate(d.getDate() + 2);
  $('#rFrom').value = iso(d); $('#rTo').value = iso(e);
  $('#rFrom').min = iso(new Date());
})();
function renderRent() {
  const r = RENT.find(x => x[0] === rSel);
  const a = new Date($('#rFrom').value), b = new Date($('#rTo').value);
  let days = Math.round((b - a) / 864e5); if (!(days > 0)) days = 1;
  const p = byId(r[3]);
  $('#rSum').innerHTML = `<div><span class="ok">Available these dates</span><small>${r[1]} · ${days} day${days > 1 ? 's' : ''} × ${money0(r[2])} · fitted at pickup</small></div><b>${money0(days * r[2])}</b>`;
  $('#rBook').dataset.sum = `${r[1]}, ${days} day${days > 1 ? 's' : ''}`;
  $('#rBook').dataset.buy = p.id;
}
$('#rGear').addEventListener('click', e => {
  const b = e.target.closest('[data-r]'); if (!b) return;
  rSel = b.dataset.r;
  $$('.rg').forEach(x => { const on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-checked', on); });
  renderRent();
});
['rFrom', 'rTo'].forEach(id => $('#' + id).addEventListener('change', () => {
  if ($('#rTo').value <= $('#rFrom').value) { const d = new Date($('#rFrom').value); d.setDate(d.getDate() + 1); $('#rTo').value = iso(d); }
  renderRent();
}));
$('#rBook').onclick = () => toast(`Reserved: ${$('#rBook').dataset.sum} (demo)`);
renderRent();

/* ================= INSTALL ================= */
const INST = [['Cargo box', 29.24], ['Bike rack', 27.24], ['Rooftop tent', 74.24], ['Awning', 47.24], ['Truck cap', 194.24], ['Bed rack', 97.24], ['Tonneau cover', 57.24], ['Hitch bike rack', 49.24]];
$('#priceList').innerHTML = INST.map(([l, p]) => `<li><span>${l}</span><b>${money(p)}</b></li>`).join('');
$('#bookSvc').innerHTML = INST.map(([l, p], i) => `<option value="${i}">${l} — ${money(p)}</option>`).join('');
let bkMode = 'bay', bkDay = 0, bkSlot = null;
const DAYS = (() => { const out = [], d = new Date(); while (out.length < 5) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0) out.push(new Date(d)); } return out; })();
const SLOTS = ['8:30', '9:30', '10:30', '11:30', '1:00', '2:00', '3:00', '4:30'];
function renderDays() {
  $('#bookDays').innerHTML = DAYS.map((d, i) => `<button class="day${i === bkDay ? ' is-on' : ''}" data-d="${i}"><small>${d.toLocaleDateString('en-CA', { weekday: 'short' })}</small><b>${d.getDate()}</b><i>${8 - ((i * 3 + 2) % 5)} open</i></button>`).join('');
  $('#bookSlots').innerHTML = SLOTS.map((s, j) => `<button class="slot${bkSlot === j ? ' is-on' : ''}" data-s="${j}" ${(j * 7 + bkDay * 3) % 5 === 0 ? 'disabled' : ''}>${s}</button>`).join('');
  const go = $('#bookGo');
  go.disabled = bkSlot === null;
  const [l, p] = INST[$('#bookSvc').value];
  go.innerHTML = bkSlot === null ? 'Pick a time' : `Book ${DAYS[bkDay].toLocaleDateString('en-CA', { weekday: 'short', day: 'numeric' })} · ${SLOTS[bkSlot]} — ${money(p)}`;
}
function renderBookVeh() {
  const vi = vInfo();
  $('#bookVeh').innerHTML = vi ? `${ic('car', 16)}For your ${vi.full}<button data-garage>Change</button>` : `${ic('car', 16)}Add your vehicle so we bring the right parts<button data-garage>Add</button>`;
}
$('#bookMode').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  bkMode = b.dataset.m; $$('#bookMode button').forEach(x => x.classList.toggle('is-on', x === b));
  toast(bkMode === 'home' ? 'Onsite install: we come to you (Metro Vancouver)' : 'Install in our Burnaby bay');
});
$('#bookDays').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) { bkDay = +b.dataset.d; bkSlot = null; renderDays(); } });
$('#bookSlots').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b && !b.disabled) { bkSlot = +b.dataset.s; renderDays(); } });
$('#bookSvc').onchange = renderDays;
$('#bookGo').onclick = () => toast(`Booked (demo): ${INST[$('#bookSvc').value][0]} · ${SLOTS[bkSlot]}`);
renderDays();

/* ================= GULLWING ================= */
const TRUCKS = [
  ['Toyota|Tacoma', 'Toyota Tacoma (2016–23)', 'gwt'], ['Ford|F-150', 'Ford F-150', 'gwf'], ['Chevrolet|Silverado 1500', 'Chevrolet Silverado 1500', 'gws'],
  ['GMC|Sierra 1500', 'GMC Sierra 1500', 'gwsi'], ['Ram|1500', 'RAM 1500', 'gwr'], ['Toyota|Tundra', 'Toyota Tundra', 'gwtu'],
  ['Ford|Maverick', 'Ford Maverick', 'gwm'], ['Chevrolet|Colorado', 'Chevrolet Colorado', 'gwc'], ['Nissan|Frontier', 'Nissan Frontier', 'gwn'], ['Ford|Ranger', 'Ford Ranger', 'gwrg']
];
const gwT = $('#gwTruck');
gwT.innerHTML = TRUCKS.map(([k, l]) => `<option value="${k}">${l}</option>`).join('');
function renderGW() {
  const t = TRUCKS.find(x => x[0] === gwT.value), p = byId(t[2]);
  $('#gwRes').innerHTML = `<div class="gw__img"><img src="${img(p.img, 300)}" alt="" loading="lazy"></div>
    <div><b>${esc(p.n.replace('GullWing ', ''))}</b><small>Aluminum · gull-wing side doors · ${p.stock}</small>
    <div class="gw__price"><b>${money(p.p)}</b>${p.w ? `<s>${money(p.w)}</s>` : ''}</div></div>
    <div class="gw__add"><button class="btn btn--ghost" data-add="${p.id}">Add to cart</button><button class="btn btn--ghost" data-inst="${p.id}">Add with install · ${money0(p.inst)}</button></div>`;
}
function renderGWDefault() {
  if (veh) { const k = veh.mk + '|' + veh.md; if (TRUCKS.some(t => t[0] === k)) gwT.value = k; }
  renderGW();
}
gwT.onchange = renderGW;
$('#gwRes').addEventListener('click', e => { const b = e.target.closest('[data-inst]'); if (b) addToCart(b.dataset.inst, { inst: true }); });

/* ================= REVIEWS ================= */
const RV = [
  { q: 'Super knowledgeable, friendly, and never pushed me into buying something I didn\'t need.', n: 'Google review', v: 'Truck cap customer', real: 1 },
  { q: 'Booked the install online and the rack and box were on my RAV4 in under an hour.', n: 'Priya S.', v: '2022 Toyota RAV4' },
  { q: 'Rented the rooftop tent for a Tofino weekend and bought one a month later.', n: 'Jenna L.', v: '2019 Toyota 4Runner' },
  { q: 'Wasn\'t sure my Outback\'s rails would work. Sent a photo and had the parts list the same day.', n: 'Mark D.', v: '2021 Subaru Outback' },
  { q: 'The GullWing cap on my Maverick looks factory. Side doors you open from the ground change everything.', n: 'Dave R.', v: '2023 Ford Maverick' }
];
let qi = 0, qT;
$('#qTrack').innerHTML = RV.map((r, i) => `<figure class="q${i === 0 ? ' is-on' : ''}" aria-hidden="${i !== 0}"><blockquote>“${esc(r.q)}”</blockquote>
  <figcaption class="q__by"><span class="q__av">${r.n[0]}</span><span><b>${r.n}</b><small>${r.v}</small></span><span class="q__tag${r.real ? ' real' : ''}">${r.real ? 'Real Google review' : 'Placeholder'}</span></figcaption></figure>`).join('');
$('#qDots').innerHTML = RV.map((_, i) => `<button class="${i === 0 ? 'is-on' : ''}" aria-label="Review ${i + 1}" data-q="${i}"></button>`).join('');
function setQ(i) {
  qi = (i + RV.length) % RV.length;
  $$('.q').forEach((q, j) => { q.classList.toggle('is-on', j === qi); q.setAttribute('aria-hidden', j !== qi); });
  $$('#qDots button').forEach((b, j) => b.classList.toggle('is-on', j === qi));
  clearInterval(qT); if (!RM) qT = setInterval(() => setQ(qi + 1), 7000);
}
$('#qPrev').onclick = () => setQ(qi - 1);
$('#qNext').onclick = () => setQ(qi + 1);
$('#qDots').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (b) setQ(+b.dataset.q); });
setQ(0);

/* ================= FAQ ================= */
$$('.qa button').forEach(b => b.onclick = () => {
  const qa = b.parentElement, on = !qa.classList.contains('is-open');
  qa.classList.toggle('is-open', on); b.setAttribute('aria-expanded', on);
});

/* ================= CART ================= */
let cart = LS.get('ao_cart', []), ful = LS.get('ao_ful', 'ship'), lastRemoved = null;
const FREE = 100;
const saveCart = () => LS.set('ao_cart', cart);
function addToCart(id, o = {}) {
  const p = byId(id); if (!p) return;
  const it = cart.find(x => x.id === id);
  if (it) { it.q++; if (o.inst) it.inst = true; } else cart.push({ id, q: 1, inst: !!o.inst });
  saveCart(); renderCart();
  if (!o.quiet) cartOpen(true);
  bump();
}
function bump() {
  ['#cartN', '#mbarN'].forEach(s => { const n = $(s); if (window.gsap && !RM) gsap.fromTo(n, { scale: 1.5 }, { scale: 1, duration: .5, ease: 'back.out(3)', clearProps: 'scale' }); });
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-add]'); if (!b) return;
  e.preventDefault(); addToCart(b.dataset.add);
});
function cartOpen(on) {
  const c = $('#cart');
  if (on === c.classList.contains('is-on')) return;
  c.classList.toggle('is-on', on); c.setAttribute('aria-hidden', !on);
  scrim(on, 'cart');
  if (on) setTimeout(() => $('#cartX').focus(), 100);
}
$('#cartBtn').onclick = () => cartOpen(true);
$('#mbarCart').onclick = () => cartOpen(true);
$('#cartX').onclick = () => cartOpen(false);

function upsellIds() {
  const types = new Set(cart.map(i => byId(i.id).t));
  const ids = new Set(cart.map(i => i.id));
  let pool = [];
  if (types.has('box') || types.has('basket')) pool.push(veh && vInfo().b !== 'truck' ? RACK_BY_ROOF[vInfo().r] : 'ab', 'bike', 'awn');
  if (types.has('tent')) pool.push('awn', veh && vInfo().b === 'truck' ? 'bedr' : 'ab', 'ore');
  if (types.has('rack')) pool.push('ev', 'bike', 'ore', 'sup');
  if (types.has('cap')) pool.push('lb', 'ev', 'ovs');
  if (types.has('bike') || types.has('sup')) pool.push('ab', 'ev');
  pool.push('lb', 'bike', 'ore', 'sup', 'hitch');
  const hasRack = cart.some(i => byId(i.id).t === 'rack');
  return [...new Set(pool)].filter(id => {
    const p = byId(id); if (!p || ids.has(id)) return false;
    if (hasRack && p.t === 'rack') return false;
    if (p.t === 'light' && !types.has('cap') && !(veh && vInfo().b === 'truck')) return false;
    return fitOf(p).s !== 'no';
  }).slice(0, 4);
}
function why(p) {
  if (p.t === 'rack') return 'Needed to mount your gear';
  if (p.t === 'awning') return 'Shade at camp';
  if (p.t === 'light') return 'Popular with caps';
  if (p.t === 'bike') return 'Add a bike';
  return 'Often bought together';
}
function renderCart() {
  const items = cart.map(i => ({ ...i, p: byId(i.id) })).filter(i => i.p);
  const n = items.reduce((s, i) => s + i.q, 0);
  ['#cartN', '#mbarN'].forEach(s => { $(s).textContent = n; $(s).classList.toggle('has', n > 0); });
  $('#cartHdN').textContent = n ? `(${n})` : '';
  const sub = items.reduce((s, i) => s + i.p.p * i.q, 0);
  const inst = items.reduce((s, i) => s + (i.inst && i.p.inst ? i.p.inst * i.q : 0), 0);
  const save = items.reduce((s, i) => s + (i.p.w ? (i.p.w - i.p.p) * i.q : 0), 0);
  const left = Math.max(0, FREE - sub);
  $('#ship').hidden = !n;
  $('#ship').innerHTML = ful === 'pick' ? `${ic('pin', 14)} Free pickup in Burnaby — ready in 1–2 days` :
    (left ? `Add <b>${money(left)}</b> for free shipping` : `<b>Free shipping unlocked.</b> Your order ships free across Canada.`) + `<div class="ship__bar"><i style="width:${Math.min(100, sub / FREE * 100)}%"></i></div>`;

  const vi = vInfo(), bad = items.filter(i => fitOf(i.p).s === 'no');
  let body = '';
  if (n) {
    body += vi ? (bad.length ? `<div class="cveh warn">${ic('x', 15)}${bad.length} item${bad.length > 1 ? 's' : ''} may not fit your ${vi.short}<button data-garage>Change</button></div>` :
      `<div class="cveh ok">${ic('check', 15)}Everything fits your ${vi.full}</div>`) :
      `<div class="cveh warn">${ic('car', 15)}Add your vehicle so we can check fit<button data-garage>Add</button></div>`;
    body += items.map(i => {
      const f = fitOf(i.p);
      return `<div class="ci"><div class="ci__img"><img src="${img(i.p.img, 200)}" alt=""></div><div>
        <p class="ci__t">${esc(i.p.n)}</p>${vi ? `<span class="ci__fit ${f.s === 'ok' ? 'ok' : 'no'}">${ic(f.s === 'ok' ? 'check' : 'x', 13)}${f.t}</span>` : ''}
        <div class="ci__row"><div class="qty"><button data-qty="-1" data-id="${i.id}" aria-label="Less">${ic('minus', 14)}</button><span>${i.q}</span><button data-qty="1" data-id="${i.id}" aria-label="More">${ic('plus', 14)}</button></div>
        <span class="ci__p">${i.p.w ? `<s>${money(i.p.w * i.q)}</s>` : ''}${money(i.p.p * i.q)}</span></div>
        ${i.p.inst ? `<label class="ci__inst"><input type="checkbox" data-inst-t="${i.id}" ${i.inst ? 'checked' : ''}>${ic('wrench', 14)}Add pro install<b>+${money(i.p.inst)}</b></label>` : ''}
        <button class="ci__rm" data-rm="${i.id}">Remove</button></div></div>`;
    }).join('');
  } else {
    body += `<div class="cempty"><b>Your cart is empty</b><p>${vi ? `Start with gear that fits your ${vi.short}.` : 'Tell us what you drive and we\'ll show what fits.'}</p><button class="btn btn--dark" data-shopfit2>${vi ? 'Shop what fits' : 'Check what fits'}${ic('arrow', 16)}</button></div>`;
  }
  if (lastRemoved) body += `<div class="undo"><span>Removed ${esc(shortName(byId(lastRemoved.id).n))}</span><button data-undo>Undo</button></div>`;
  const ups = n ? upsellIds() : ['ev', 'cc', 'bike', 'ab'];
  body += `<div class="ups"><div class="ups__h"><b>${n ? 'Complete your setup' : 'Best sellers'}</b><small>${n ? 'Picked for your cart' : 'Most added this month'}</small></div><div class="ups__rail">${ups.map(id => {
    const p = byId(id);
    return `<div class="up"><div class="up__img"><img src="${img(p.img, 300)}" alt=""></div><b>${esc(shortName(p.n))}</b><small>${n ? why(p) : (fitOf(p).s === 'ok' ? fitOf(p).t : p.br)}</small><div class="up__row"><span>${money0(p.p)}</span><button class="mini" data-add="${p.id}" aria-label="Add ${esc(p.n)}">${ic('plus', 15)}</button></div></div>`;
  }).join('')}</div></div>`;
  $('#cartBody').innerHTML = body;

  const ship = ful === 'pick' || left === 0 ? 0 : 19.99;
  const tot = sub + inst + (n ? ship : 0);
  $('#cartFt').hidden = !n;
  $('#cartFt').innerHTML = `<div class="ful"><button data-ful="ship" class="${ful === 'ship' ? 'is-on' : ''}">${ic('truck', 14)} Ship to me</button><button data-ful="pick" class="${ful === 'pick' ? 'is-on' : ''}">${ic('pin', 14)} Pick up · Burnaby</button></div>
    <div class="tot"><div><span>Subtotal</span><span>${money(sub)}</span></div>${inst ? `<div><span>Installation</span><span>${money(inst)}</span></div>` : ''}
    <div><span>${ful === 'pick' ? 'Pickup' : 'Shipping'}</span><span>${ship ? money(ship) : 'Free'}</span></div>${save ? `<div class="sv"><span>You save</span><span>−${money(save)}</span></div>` : ''}
    <div class="big"><span>Total</span><span>${money(tot)}</span></div></div>
    <button class="btn btn--acc btn--full btn--lg" data-checkout>${ic('lock', 16)}Checkout · ${money(tot)}</button>
    <div class="xpay"><button class="sp" data-checkout>shop<b style="font-weight:800">Pay</b></button><button class="ap" data-checkout> Pay</button><button class="gp" data-checkout>G Pay</button></div>
    <p class="trust">${ic('lock', 12)}Secure checkout · Price Beat Guarantee</p>`;
}
$('#cart').addEventListener('click', e => {
  const t = e.target;
  const q = t.closest('[data-qty]');
  if (q) { const it = cart.find(x => x.id === q.dataset.id); it.q += +q.dataset.qty; if (it.q < 1) { lastRemoved = { ...it, q: 1 }; cart = cart.filter(x => x !== it); } saveCart(); renderCart(); return; }
  const rm = t.closest('[data-rm]');
  if (rm) { const it = cart.find(x => x.id === rm.dataset.rm); lastRemoved = it; cart = cart.filter(x => x !== it); saveCart(); renderCart(); return; }
  if (t.closest('[data-undo]')) { cart.push(lastRemoved); lastRemoved = null; saveCart(); renderCart(); return; }
  const f = t.closest('[data-ful]');
  if (f) { ful = f.dataset.ful; LS.set('ao_ful', ful); renderCart(); return; }
  if (t.closest('[data-checkout]')) { toast('This is a design concept — checkout opens in Shopify'); return; }
  if (t.closest('[data-shopfit2]')) { cartOpen(false); if (veh) { $('#fitOnly').checked = true; setFilter('all'); goTo('#best'); } else goTo('#fit'); }
});
$('#cart').addEventListener('change', e => {
  const c = e.target.closest('[data-inst-t]'); if (!c) return;
  cart.find(x => x.id === c.dataset.instT).inst = c.checked; saveCart(); renderCart();
});

/* newsletter */
$('#news').addEventListener('submit', e => { e.preventDefault(); toast('You\'re in — watch your inbox for trip-ready deals'); e.target.reset(); });

/* ================= DESIGN NOTES ================= */
const NOTES = {
  1: ['Hero + fit checker', 'The #1 question is "will this fit my vehicle?", so we answer it before anything else. The photo tabs show the four main things they sell, each with a "shop this photo" card.', 'Fit checker use rate, % of visitors who save a vehicle, add-to-cart from the photo card.', 'Custom hero section with blocks per scene; vehicle data in a metaobject; saved vehicle in a cart attribute.'],
  2: ['Three ways to gear up', 'Shoppers come with three different goals: buy, rent, or get it installed. One clear path for each stops people leaving because they think the store only sells.', 'Clicks per path, scroll depth past this section.', 'Section with 3 blocks (image, title, text, link). Editable in the theme editor.'],
  3: ['Shop by category', 'Big visual tiles let browsers jump straight in. Once a vehicle is saved, each tile shows how many products fit.', 'Category tile CTR, time to first product view.', 'Collection list section; fit counts from product metafields (fitment list).'],
  4: ['Best sellers with fit filter', 'Social proof (what others buy) plus a one-tap "only what fits" switch. Each card shows a fit badge, savings and the used or rental price.', 'Add-to-cart rate from the grid, use of the fit switch, used/rental clicks.', 'Featured collection section; fit badge from metafields; quick add uses the AJAX cart API.'],
  5: ['Rack builder', 'Most returns and lost sales come from buying the wrong rack. Three taps give the full system — rack, gear and install — and raise order value.', 'Builder completions, system add-to-cart, average order value.', 'Custom section reading a "roof type" metaobject that maps to rack products.'],
  6: ['Rentals', 'Renting is how many people try a $1,600 tent. Showing price and dates right here turns "maybe later" into a booking — and rent-to-own leads to a sale.', 'Rental reservations, rent-to-own conversions.', 'Section linking to the booking app (e.g. Sesami / BookThatApp) with product variants for rental days.'],
  7: ['Installation booking', 'People are scared to install it wrong. Clear prices and a real time slot remove that worry, and install revenue is profit.', 'Install add-on rate, bookings per week.', 'Prices from a metaobject; booking via an appointment app; install added as a cart line item.'],
  8: ['GullWing Caps', 'Truck owners are a different shopper. We give them their own store but catch them here with a "pick your truck" price check.', 'Clicks to the GullWing store, cap add-to-cart from this block.', 'Section with a product picker; caps live on the GullWing store (second Shopify store or a market).'],
  9: ['Reviews', 'A 4.9 score with 1,300+ reviews is their strongest trust signal, so we show it big, then real stories that match each service.', 'Scroll-through rate, conversion of visitors who see reviews.', 'Judge.me or Okendo widget, or Google reviews via an app.'],
  10: ['Showroom + FAQ', 'Many buyers want to see the gear on a vehicle first. Address, phone and directions sit next to the questions that block a sale.', 'Direction clicks, calls, FAQ opens.', 'Store info from shop settings; FAQ from a metaobject list (also outputs FAQ schema for SEO).'],
  11: ['Final call to action', 'One last, simple step for anyone who scrolled this far: check fit or talk to a person.', 'Clicks on both buttons.', 'Simple rich-text section with two buttons.']
};
$$('[data-note]').forEach(s => {
  const n = s.dataset.note, d = NOTES[n]; if (!d) return;
  const el = document.createElement('div');
  el.className = 'dnote';
  el.innerHTML = `<span class="dnote__n">${n}</span><div><h5>Why it's here</h5><b>${d[0]}</b><p>${d[1]}</p></div><div><h5>What we'd measure</h5><p>${d[2]}</p></div><div><h5>Shopify build</h5><p>${d[3]}</p></div>`;
  s.prepend(el);
});
function setNotes(on) {
  document.body.classList.toggle('notes', on);
  $('#notesBtn').setAttribute('aria-pressed', on);
  if (window.ScrollTrigger) ScrollTrigger.refresh();
}
$('#notesBtn').onclick = () => setNotes(!document.body.classList.contains('notes'));
$('#notesFtr').onclick = () => { setNotes(!document.body.classList.contains('notes')); if (document.body.classList.contains('notes')) goTo('#top'); };
if (new URLSearchParams(location.search).get('notes') === '1') setNotes(true);

/* ================= INIT ================= */
renderVehUI();
if (veh) $('#fitRes').hidden = false;
onScroll();

/* ================= MOTION ================= */
function motion() {
  if (!window.gsap || RM) return;
  gsap.registerPlugin(ScrollTrigger);
  if (window.Lenis) {
    const lenis = new Lenis({ lerp: .11, smoothWheel: true });
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  // hero intro
  gsap.from('.hero__h .ln>span', { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: .09, delay: .1 });
  gsap.from('.hero__copy .kicker, .hero__sub', { opacity: 0, y: 16, duration: .9, ease: 'power3.out', delay: .45, stagger: .1 });
  gsap.from('.hero__tabs', { opacity: 0, duration: 1, delay: .7 });
  gsap.from('.finder', { y: 40, opacity: 0, duration: 1, ease: 'power3.out', delay: .35 });
  gsap.fromTo('.hero__media', { scale: 1.08 }, { scale: 1, duration: 1.8, ease: 'power3.out' });

  const rv = (sel, o = {}) => $$(sel).forEach(el => gsap.from(el, {
    y: o.y ?? 40, opacity: 0, duration: o.d ?? 1, ease: 'power3.out', delay: o.delay ?? 0,
    scrollTrigger: { trigger: el, start: 'top 88%', once: true }
  }));
  rv('.sec .head, .builder__intro, .rent__tool, .gw__copy, .score, .store, .final__h');
  rv('.final__cta', { delay: .15 });
  $$('.ways__grid, .proof, .install__grid, .faq').forEach(g => gsap.from(g.children, {
    y: 50, opacity: 0, duration: 1, ease: 'power3.out', stagger: .1,
    scrollTrigger: { trigger: g, start: 'top 85%', once: true }
  }));
  ScrollTrigger.batch('.cat', { start: 'top 90%', once: true, onEnter: b => gsap.from(b, { y: 50, opacity: 0, duration: 1, ease: 'power3.out', stagger: .08 }) });
  rv('.bcard', { y: 60 }); rv('.gw__card', { y: 60, delay: .1 }); rv('.quotes', { delay: .1 });
  // clip reveal for big images
  $$('.rent__img, .way__img').forEach(f => gsap.fromTo(f, { clipPath: 'inset(12% 8% 12% 8% round 28px)' }, {
    clipPath: 'inset(0% 0% 0% 0% round 24px)', duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: f, start: 'top 90%', once: true }
  }));
  // parallax
  gsap.to('.gw__bg img', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.gw', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('.rent__img img', { yPercent: -8 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.rent__img', start: 'top bottom', end: 'bottom top', scrub: true } });
  addEventListener('load', () => ScrollTrigger.refresh());
}
try { motion(); } catch (e) { console.warn('motion off', e); }
