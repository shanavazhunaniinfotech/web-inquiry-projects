/* Adventure Outdoors × GullWing Caps — homepage concept (HTML/CSS/JS prototype of a Shopify OS 2.0 build) */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = n => '$' + n.toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const money0 = n => '$' + Math.round(n).toLocaleString('en-CA');
const ic = (id, s = 16) => `<svg width="${s}" height="${s}"><use href="#i-${id}"/></svg>`;
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('ao_' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('ao_' + k, JSON.stringify(v)); } catch {} }
};
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ================= DATA ================= */
// In Shopify: "vehicle" metaobject (year range, make, model, body, roof type) + product metafield list.vehicle_reference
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
const BODY = { suv: 'SUV', wagon: 'Wagon / crossover', sedan: 'Sedan', truck: 'Pickup truck' };

// Real products, prices and photos from adventure-outdoors.ca (public product feed, Dec 2026). u = used price, pre = pre-order price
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
const byId = id => P.find(p => p.id === id);
const BEST = ['ev', 'ykr', 'cc', 'gwt', 'stream', 'ore', 'gwf', 'alloy', 'bike', 'hitch', 'awn', 'lb', 'woods', 'ovs', 'bedr', 'ton', 'sup'];

/* ================= SVG ART ================= */
const D = '#1b2420', M = '#3a4741', L = '#62706a', A = '#03a84e', S = '#9aa39e';
const ART = {
  box: `<path d="M18 96 Q22 64 72 58 L148 56 Q184 56 188 84 L189 96 Q188 104 177 104 L29 104 Q18 104 18 96Z" fill="${D}"/><path d="M30 70 Q60 62 148 61 Q172 61 180 74" fill="none" stroke="${L}" stroke-width="3" stroke-linecap="round"/><path d="M20 90 L188 90" stroke="#0d1210" stroke-width="2"/><rect x="92" y="94" width="26" height="4" rx="2" fill="${A}"/><rect x="50" y="104" width="10" height="10" fill="${M}"/><rect x="146" y="104" width="10" height="10" fill="${M}"/><rect x="34" y="114" width="140" height="5" rx="2.5" fill="${S}"/>`,
  rack: `<g><path d="M20 70 L180 56 L184 62 L24 77Z" fill="${D}"/><path d="M24 77 L184 62 L184 66 L24 81Z" fill="#0d1210"/><path d="M24 104 L184 90 L188 96 L28 111Z" fill="${D}"/><path d="M28 111 L188 96 L188 100 L28 115Z" fill="#0d1210"/><rect x="34" y="72" width="12" height="18" rx="3" fill="${M}"/><rect x="156" y="60" width="12" height="18" rx="3" fill="${M}"/><rect x="38" y="104" width="12" height="18" rx="3" fill="${M}"/><rect x="160" y="91" width="12" height="18" rx="3" fill="${M}"/><circle cx="40" cy="80" r="2.5" fill="${A}"/><circle cx="162" cy="68" r="2.5" fill="${A}"/></g>`,
  tent: `<path d="M28 98 L176 98 L176 112 L28 112Z" fill="${D}"/><path d="M28 98 L176 98 L44 32Z" fill="${A}"/><path d="M44 32 L176 98" stroke="#0d1210" stroke-width="5" stroke-linecap="round"/><path d="M28 98 L44 32" stroke="${M}" stroke-width="3"/><path d="M70 98 L58 60 L104 98" fill="#027a39" opacity=".55"/><rect x="34" y="112" width="6" height="22" fill="${S}"/><path d="M40 116 h-8 M40 124 h-8" stroke="${S}" stroke-width="2"/><rect x="24" y="112" width="156" height="4" fill="#0d1210"/>`,
  basket: `<path d="M24 90 L176 90 L184 76 L32 76Z" fill="none" stroke="${D}" stroke-width="5" stroke-linejoin="round"/><path d="M24 90 L24 104 L176 104 L176 90" fill="none" stroke="${D}" stroke-width="5"/><path d="M60 90V104M100 90V104M140 90V104" stroke="${D}" stroke-width="4"/><path d="M28 98 H180" stroke="${M}" stroke-width="3"/><path d="M42 76 L50 64 L164 64 L172 76" fill="none" stroke="${A}" stroke-width="4" stroke-linejoin="round"/><rect x="40" y="104" width="10" height="10" fill="${M}"/><rect x="150" y="104" width="10" height="10" fill="${M}"/>`,
  cap: `<path d="M14 112 L14 58 Q14 46 26 46 L166 44 Q184 44 188 60 L190 112Z" fill="${D}"/><path d="M30 56 L104 56 L104 100 L30 100Z" fill="${M}"/><path d="M114 56 L174 56 Q180 56 180 64 L180 100 L114 100Z" fill="${M}"/><path d="M30 56 L104 56" stroke="${A}" stroke-width="3"/><circle cx="68" cy="94" r="2.5" fill="${S}"/><circle cx="146" cy="94" r="2.5" fill="${S}"/><rect x="10" y="112" width="184" height="8" rx="3" fill="#0d1210"/>`,
  light: `<rect x="20" y="66" width="164" height="22" rx="11" fill="${D}"/><rect x="30" y="71" width="144" height="12" rx="6" fill="#fff6d6"/><g fill="#ffe08a" opacity=".55"><path d="M30 88 L16 128 L188 128 L174 88Z"/></g><circle cx="24" cy="77" r="3" fill="${A}"/>`,
  tonneau: `<path d="M16 78 L184 70 L190 84 L22 92Z" fill="${D}"/><path d="M22 92 L190 84 L190 92 L22 100Z" fill="#0d1210"/><g stroke="${L}" stroke-width="1.5"><path d="M50 77 L56 90M84 75 L90 89M118 74 L124 87M152 72 L158 86"/></g><rect x="150" y="96" width="36" height="16" rx="8" fill="${M}"/><circle cx="168" cy="104" r="3" fill="${A}"/>`,
  fitkit: `<rect x="30" y="58" width="56" height="44" rx="8" fill="${D}"/><rect x="40" y="68" width="36" height="8" rx="4" fill="${L}"/><rect x="40" y="82" width="22" height="8" rx="4" fill="${A}"/><path d="M110 104 L110 72 Q110 60 122 60 L170 60 L170 70 L124 70 Q120 70 120 74 L120 104Z" fill="${M}"/><circle cx="150" cy="90" r="12" fill="none" stroke="${D}" stroke-width="5"/><circle cx="150" cy="90" r="3" fill="${D}"/>`,
  lock: `<rect x="58" y="70" width="60" height="44" rx="10" fill="${D}"/><path d="M70 70 V58 a18 18 0 0 1 36 0 V70" fill="none" stroke="${M}" stroke-width="8"/><circle cx="88" cy="90" r="6" fill="${A}"/><rect x="86" y="92" width="4" height="12" fill="${A}"/><path d="M128 96 h40 l6 6 -6 6 h-8 l-4 -4 -4 4 -4 -4 -4 4 h-16z" fill="${S}"/><circle cx="130" cy="102" r="10" fill="${M}"/>`,
  bike: `<circle cx="54" cy="96" r="26" fill="none" stroke="${D}" stroke-width="5"/><circle cx="150" cy="96" r="26" fill="none" stroke="${D}" stroke-width="5"/><path d="M54 96 L84 60 L132 60 L150 96 M84 60 L102 96 L132 60 M102 96 L54 96 M126 50 L134 60 M78 52 h16" fill="none" stroke="${A}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><rect x="20" y="124" width="164" height="6" rx="3" fill="${S}"/>`,
  hitchbox: `<rect x="30" y="54" width="120" height="50" rx="10" fill="${D}"/><path d="M38 64 H142" stroke="${L}" stroke-width="3" stroke-linecap="round"/><rect x="80" y="92" width="22" height="4" rx="2" fill="${A}"/><rect x="40" y="104" width="100" height="8" fill="${M}"/><rect x="138" y="108" width="50" height="10" fill="${M}"/><circle cx="184" cy="113" r="6" fill="${S}"/>`,
  awning: `<rect x="20" y="52" width="164" height="18" rx="9" fill="${D}"/><path d="M28 70 L176 70 L196 118 L8 118Z" fill="${A}" opacity=".9"/><path d="M28 70 L8 118 M102 70 L102 118 M176 70 L196 118" stroke="#027a39" stroke-width="2"/><path d="M8 118 V136 M196 118 V136" stroke="${S}" stroke-width="3"/>`,
  bedrack: `<path d="M20 110 V58 H184 V110" fill="none" stroke="${D}" stroke-width="6"/><path d="M20 80 H184 M70 58 V110 M134 58 V110" stroke="${M}" stroke-width="4"/><path d="M14 58 H190" stroke="${A}" stroke-width="5" stroke-linecap="round"/><rect x="10" y="110" width="184" height="8" rx="3" fill="#0d1210"/>`,
  sup: `<path d="M14 92 Q100 70 190 86 Q100 104 14 92Z" fill="${A}"/><path d="M40 90 Q100 80 170 87" stroke="#fff" stroke-width="2" opacity=".6"/><path d="M120 40 L96 118" stroke="${D}" stroke-width="4" stroke-linecap="round"/><path d="M92 112 l8 16 l-14 -4z" fill="${D}"/>`
};
const cdn = (u, w = 600) => u + (u.includes('?') ? '&' : '?') + 'width=' + w;
const pic = (p, w = 600) => p.img ? `<img src="${cdn(p.img, w)}" alt="${p.n.replace(/"/g, '')}" loading="lazy" decoding="async">` : pic(p);
const art = (t, cls = '') => `<svg viewBox="0 0 200 150" class="${cls}" aria-hidden="true">${ART[t] || ART.box}</svg>`;

/* ================= STATE ================= */
let veh = store.get('veh', null); // {y,mk,md}
const vInfo = v => v ? { ...VEH[v.mk][v.md], label: `${v.y} ${v.mk} ${v.md}`, short: `${v.mk} ${v.md}` } : null;

function fitOf(p, v = veh) {
  if (!v) return { s: 'na', t: 'Add your vehicle to check fit' };
  const vi = vInfo(v);
  if (p.uni) return { s: 'ok', t: 'Universal fit' };
  if (p.fits) {
    const ok = p.fits.includes(v.mk + '|' + v.md) && (!p.yr || (v.y >= p.yr[0] && v.y <= p.yr[1]));
    return ok ? { s: 'ok', t: `Fits your ${vi.short}` } : { s: 'no', t: `Doesn't fit your ${vi.short}` };
  }
  if (p.truck) return vi.b === 'truck' ? { s: 'ok', t: `Fits your ${vi.short}` } : { s: 'no', t: 'For pickup trucks' };
  if (p.need === 'hitch') return { s: 'ok', t: 'Fits with a 2" hitch' };
  if (vi.b === 'truck') {
    if (p.t === 'tent' || p.t === 'awning') return { s: 'ok', t: 'Fits with a bed rack' };
    if (p.need === 'roof' || p.need === 'rack') return { s: 'no', t: 'Cab roof not recommended' };
  }
  if (p.need === 'roof') return { s: 'ok', t: `Fits your ${vi.short} (${ROOF[vi.r].toLowerCase()})` };
  if (p.need === 'rack') return { s: 'ok', t: `Fits your ${vi.short} with rack` };
  return { s: 'ok', t: `Fits your ${vi.short}` };
}

/* ================= HEADER ================= */
const hdr = $('#hdr');
const onScroll = () => {
  hdr.classList.toggle('is-stuck', scrollY > 40);
  $('#mbar').classList.toggle('is-on', scrollY > 600);
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

// rotating announcement
(() => {
  const s = $$('.announce__rot span'); let i = 0;
  setInterval(() => { s[i].classList.remove('is-on'); i = (i + 1) % s.length; s[i].classList.add('is-on'); }, 4200);
})();

// mega menu
const mega = $('.has-mega'), megaBtn = $('.nav__btn');
let megaT;
const openMega = o => { mega.classList.toggle('is-open', o); megaBtn.setAttribute('aria-expanded', o); };
megaBtn.addEventListener('click', () => openMega(!mega.classList.contains('is-open')));
mega.addEventListener('mouseenter', () => { if (innerWidth > 1080) { clearTimeout(megaT); openMega(true); } });
mega.addEventListener('mouseleave', () => { if (innerWidth > 1080) megaT = setTimeout(() => openMega(false), 160); });
$$('.mega a').forEach(a => a.addEventListener('click', () => { openMega(false); closeNav(); }));

// mobile nav
const nav = $('.nav');
const navClose = document.createElement('button');
navClose.className = 'ico navclose'; navClose.setAttribute('aria-label', 'Close menu'); navClose.innerHTML = ic('x', 22); navClose.hidden = true;
document.body.appendChild(navClose);
function closeNav() { nav.classList.remove('is-open'); navClose.hidden = true; document.body.style.overflow = ''; }
$('#burger').addEventListener('click', () => { nav.classList.add('is-open'); navClose.hidden = false; document.body.style.overflow = 'hidden'; });
navClose.addEventListener('click', closeNav);
$$('.nav > ul > li > a').forEach(a => a.addEventListener('click', closeNav));

/* ================= TOAST ================= */
let toastT;
function toast(msg) {
  const t = $('#toast'); t.innerHTML = ic('check', 16) + msg; t.classList.add('is-on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-on'), 2600);
}

/* ================= VEHICLE STAGE (real store photos) ================= */
const SHOP = 'https://cdn.shopify.com/s/files/1/0748/3857/3296/files/';
const ACCS = {
  car: [
    ['rack', 'Roof rack', 'ykr', 'Adventure_Outdoors_TimberLine_FX_5.webp', 'Yakima TimberLine FX roof rack on a Subaru Crosstrek by a lake'],
    ['box', 'Cargo box', 'ev', 'ao-everest-roof-cargo-box-loaded-suv.webp', 'Everest AO cargo box open and packed on an SUV at a mountain lookout'],
    ['bike', 'Bike rack', 'bike', 'rockymounts-machten-roof-bike-rack-07-suv-campsite.webp', 'RockyMounts MachTen roof bike rack on an SUV at a campsite'],
    ['basket', 'Basket', 'alloy', 'Alloy_AO_Heavy-Duty_Baskets_14.webp', 'Alloy AO cargo basket with a paddleboard on the roof at the beach']
  ],
  truck: [
    ['cap', 'GullWing cap', 'gwt', 'gullwing-caps-molle-panel-truck-canopy-off-roading_8f11305a-6ba5-4da0-8302-5beaeca81b9e.webp', 'Toyota Tacoma with a GullWing MOLLE panel cap driving through mud'],
    ['tent', 'Cap + tent', 'ovs', 'gullwing_caps_sliding_windows_panel_truck_canopy_with_rtt_d83fa5ed-930b-4151-a9fa-ddae1be5ce29.webp', 'GullWing cap with a rooftop tent under the northern lights'],
    ['tonneau', 'Tonneau', 'ton', 'enthuze-r-series-low-profile-hard-tri-fold-tonneau-cover-closed-outdoor-view.webp', 'Hard tri-fold tonneau cover on a pickup truck'],
    ['hitch', 'Hitch carrier', 'hitch', 'inno-quick-base-hitch-cargo-tray-inh10-pickup-folded-rear.webp', 'INNO hitch cargo tray on a pickup truck']
  ]
};
let stageBody = 'suv', stageAcc = 'box';
function stageInfo(p) {
  const bits = [];
  bits.push(p.rent ? `Rent from $${p.rent}/day` : 'From ' + money0(p.p));
  bits.push(p.inst ? `Install ${money(p.inst)}` : 'Install available');
  return bits.join(' · ');
}
function renderStage(animate = true) {
  const isTruck = stageBody === 'truck';
  const list = ACCS[isTruck ? 'truck' : 'car'];
  if (!list.find(a => a[0] === stageAcc)) stageAcc = list[0][0];
  $('#accBtns').innerHTML = list.map(([k, l]) => `<button data-acc="${k}" class="${k === stageAcc ? 'is-on' : ''}" aria-pressed="${k === stageAcc}">${l}</button>`).join('');
  const [, , pid, file, alt] = list.find(a => a[0] === stageAcc), p = byId(pid);
  const box = $('#stageMedia'), src = cdn(SHOP + file, innerWidth < 760 ? 900 : 1400);
  const cur = box.querySelector('img.is-on');
  if (!cur || cur.dataset.k !== file) {
    const img = new Image(); img.alt = alt; img.decoding = 'async'; img.dataset.k = file; img.src = src;
    const show = () => {
      box.appendChild(img);
      requestAnimationFrame(() => requestAnimationFrame(() => img.classList.add('is-on')));
      if (cur) { cur.classList.remove('is-on'); setTimeout(() => cur.parentNode && cur.parentNode.removeChild(cur), 800); }
    };
    if (!cur) { img.fetchPriority = 'high'; img.classList.add('is-on'); box.appendChild(img); }
    else if (img.complete) show(); else img.onload = show;
  }
  const vi = vInfo(veh);
  $('#stageVeh').textContent = vi ? vi.label : (isTruck ? 'Shown on · Pickup truck' : 'Shown on · SUV / crossover');
  $('#stageRoof').textContent = vi ? (vi.b === 'truck' ? 'Truck bed' : ROOF[vi.r]) : (isTruck ? 'Truck bed' : 'Raised side rails');
  const f = vi ? fitOf(p) : null;
  $('#stageProd').innerHTML = `<span class="stage__thumb">${pic(p, 160)}</span><span class="stage__pt"><b>${p.n}</b><small>${f ? f.t : stageInfo(p)}</small></span><span class="stage__pp">${money(p.p)}</span><button class="addmini" data-add="${p.id}" aria-label="Add ${p.n} to cart">${ic('plus', 16)}</button>`;
  $('#stagePill span').textContent = (f && f.s === 'ok' ? 'Fits · ' : '') + stageInfo(p);
  if (animate && window.gsap && !RM) {
    gsap.fromTo('#stageProd', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .5, ease: 'power3.out' });
    gsap.fromTo('#stagePill', { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: .45, delay: .2 });
  }
}
$('#accBtns').addEventListener('click', e => { const b = e.target.closest('[data-acc]'); if (!b) return; stageAcc = b.dataset.acc; renderStage(); });

/* ================= FITMENT FINDER ================= */
const fY = $('#fYear'), fMk = $('#fMake'), fMd = $('#fModel'), fGo = $('#fitGo');
const fillYears = sel => { sel.innerHTML = '<option value="">Year</option>' + YEARS.map(y => `<option>${y}</option>`).join(''); };
const fillMakes = (sel, on) => { sel.innerHTML = '<option value="">Make</option>' + Object.keys(VEH).map(m => `<option>${m}</option>`).join(''); sel.disabled = !on; };
const fillModels = (sel, mk) => { sel.innerHTML = '<option value="">Model</option>' + (mk ? Object.keys(VEH[mk]).map(m => `<option>${m}</option>`).join('') : ''); sel.disabled = !mk; };
fillYears(fY); fillMakes(fMk, false); fillModels(fMd, null);
fY.addEventListener('change', () => { fMk.disabled = !fY.value; if (fY.value && !fMk.value) fMk.focus(); sync(); });
fMk.addEventListener('change', () => { fillModels(fMd, fMk.value); if (fMk.value) fMd.focus(); sync(); });
fMd.addEventListener('change', () => { sync(); if (fMd.value) previewBody(); });
function sync() { fGo.disabled = !(fY.value && fMk.value && fMd.value); }
function previewBody() { const b = VEH[fMk.value][fMd.value].b; if (b !== stageBody) { stageBody = b; renderStage(); } }
$('#fitForm').addEventListener('submit', e => { e.preventDefault(); setVeh({ y: +fY.value, mk: fMk.value, md: fMd.value }, true); });
$$('[data-quick]').forEach(b => b.addEventListener('click', () => {
  const [y, mk, md] = b.dataset.quick.split('|');
  fY.value = y; fMk.disabled = false; fMk.value = mk; fillModels(fMd, mk); fMd.value = md; sync();
  setVeh({ y: +y, mk, md }, true);
}));
// tabs
$$('.finder__tabs button').forEach(b => b.addEventListener('click', () => {
  $$('.finder__tabs button').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-selected', x === b); });
  $$('.finder__pane').forEach(p => p.classList.toggle('is-on', p.dataset.pane === b.dataset.tab));
  if (b.dataset.tab === 'part') $('#partInput').focus();
}));
// part number search
const searchP = q => {
  q = q.trim().toLowerCase(); if (!q) return [];
  return P.filter(p => (p.n + ' ' + p.sku + ' ' + p.br + ' ' + p.t).toLowerCase().includes(q));
};
const presHTML = (p, q = '') => {
  const hl = s => q ? s.replace(new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>') : s;
  return `<div class="pres"><span class="pres__art">${pic(p)}</span><span class="pres__t"><b>${hl(p.n)}</b><code>${hl(p.sku)} · ${p.stock}</code></span><span class="pres__p">${money(p.p)}</span><button class="addmini" data-add="${p.id}" aria-label="Add ${p.n} to cart">${ic('plus', 16)}</button></div>`;
};
function partSearch() {
  const q = $('#partInput').value, r = searchP(q).slice(0, 4);
  $('#partRes').innerHTML = q.trim() ? (r.length ? r.map(p => presHTML(p, q.trim())).join('') : `<div class="pres"><span class="pres__t"><b>No exact match for "${q.replace(/</g, '')}"</b><code>Send us the part # and we'll source it — reply within 24h</code></span></div>`) : '';
}
$('#partInput').addEventListener('input', partSearch);
$('#partForm').addEventListener('submit', e => { e.preventDefault(); partSearch(); });

function setVeh(v, fromHero = false) {
  veh = v; store.set('veh', v);
  const vi = vInfo(v);
  if (vi) { stageBody = vi.b; }
  renderStage();
  renderGarage(); renderFitRes(fromHero); renderBest(); renderBook(); renderCart(); renderBuilderVeh(); syncGW();
  if (v) toast(`Saved: ${vi.label}. Showing gear that fits.`);
}
function renderGarage() {
  const vi = vInfo(veh);
  $('#garageLabel').textContent = vi ? vi.label : 'Add vehicle';
  $('#garageBtn').classList.toggle('has-veh', !!vi);
  $('#mbarLbl').textContent = vi ? vi.label : 'Add your vehicle';
  $('#mbarVeh').classList.toggle('has-veh', !!vi);
  const fo = $('#fitOnly'); fo.disabled = !vi; if (!vi) fo.checked = false;
  $('#fitOnlyLbl').textContent = vi ? `Only show what fits my ${vi.short}` : 'Only show what fits my vehicle';
}
function renderFitRes(scroll) {
  const box = $('#fitRes'), vi = vInfo(veh);
  if (!vi) { box.hidden = true; return; }
  const n = P.filter(p => fitOf(p).s === 'ok').length;
  const links = vi.b === 'truck'
    ? `<a href="#gullwing">Truck caps</a><a href="#best" data-f="truck">Bed racks & tonneaus</a><a href="#install">Book install</a>`
    : `<a href="#builder">Build my rack</a><a href="#best" data-f="box">Cargo boxes</a><a href="#rent">Rent a box or tent</a>`;
  box.innerHTML = `<span class="fitres__ic">${ic('check', 20)}</span><div class="fitres__t"><b>${n} products fit your ${vi.label}</b><span>${BODY[vi.b]} · ${vi.b === 'truck' ? 'Truck bed' : ROOF[vi.r]} · <button class="link" style="font-size:13px;color:inherit;text-decoration:underline" id="changeVeh">Change</button></span></div><div class="fitres__links">${links}</div>`;
  box.hidden = false;
  $('#changeVeh').addEventListener('click', openVmod);
  $$('[data-f]', box).forEach(a => a.addEventListener('click', () => setFilter(a.dataset.f)));
  if (window.gsap && !RM) gsap.fromTo(box, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: .5 });
}

/* vehicle modal */
const vmod = $('#vmod'), mY = $('#mYear'), mMk = $('#mMake'), mMd = $('#mModel');
fillYears(mY); fillMakes(mMk, true); fillModels(mMd, null);
mMk.addEventListener('change', () => fillModels(mMd, mMk.value));
function openVmod() {
  if (veh) { mY.value = veh.y; mMk.value = veh.mk; fillModels(mMd, veh.mk); mMd.value = veh.md; }
  $('#mClear').hidden = !veh; vmod.hidden = false; setTimeout(() => mY.focus(), 50);
}
const closeVmod = () => { vmod.hidden = true; };
$('#garageBtn').addEventListener('click', openVmod);
$('#mbarVeh').addEventListener('click', openVmod);
$('#vmodClose').addEventListener('click', closeVmod);
vmod.addEventListener('click', e => { if (e.target === vmod) closeVmod(); });
$('#mSave').addEventListener('click', () => {
  if (!(mY.value && mMk.value && mMd.value)) { toast('Pick year, make and model'); return; }
  const v = { y: +mY.value, mk: mMk.value, md: mMd.value };
  fY.value = v.y; fMk.disabled = false; fMk.value = v.mk; fillModels(fMd, v.mk); fMd.value = v.md; sync();
  closeVmod(); setVeh(v);
});
$('#mClear').addEventListener('click', () => { closeVmod(); setVeh(null); toast('Vehicle removed'); });

/* ================= SEARCH OVERLAY ================= */
const srch = $('#srch'), srchIn = $('#srchIn');
function renderSrch() {
  const q = srchIn.value.trim();
  if (!q) {
    $('#srchBody').innerHTML = `<h5>Popular searches</h5><div class="srch__chips">${['cargo box', 'rooftop tent', 'Maverick cap', 'AO-EV450', 'roof rack', 'light bar', 'basket'].map(s => `<button data-q="${s}">${s}</button>`).join('')}</div><h5>Trending now</h5><div class="srch__res">${['ev', 'cc', 'gwm'].map(i => presHTML(byId(i))).join('')}</div>`;
  } else {
    const r = searchP(q);
    $('#srchBody').innerHTML = r.length ? `<h5>${r.length} result${r.length > 1 ? 's' : ''}${veh ? ' · fit checked for ' + vInfo(veh).short : ''}</h5><div class="srch__res">${r.map(p => presHTML(p, q)).join('')}</div>` : `<h5>No results</h5><p class="muted">Try a product type, brand or part number — or <a href="#visit" style="text-decoration:underline">ask our team</a>.</p>`;
  }
}
const openSrch = () => { srch.hidden = false; renderSrch(); setTimeout(() => srchIn.focus(), 30); document.body.style.overflow = 'hidden'; };
const closeSrch = () => { srch.hidden = true; document.body.style.overflow = ''; };
$('#openSearch').addEventListener('click', openSrch);
$('#srchClose').addEventListener('click', closeSrch);
srch.addEventListener('click', e => { if (e.target === srch) closeSrch(); const c = e.target.closest('[data-q]'); if (c) { srchIn.value = c.dataset.q; renderSrch(); } });
srchIn.addEventListener('input', renderSrch);
addEventListener('keydown', e => {
  if (e.key === '/' && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); openSrch(); }
  if (e.key === 'Escape') { closeSrch(); closeVmod(); closeCart(); openMega(false); closeNav(); }
});

/* ================= RACK BUILDER ================= */
const ROOF_ART = {
  naked: `<rect x="30" y="40" width="140" height="20" rx="10" fill="#cfc8b8"/><path d="M40 40 Q100 22 160 40" fill="none" stroke="#1b2420" stroke-width="4"/>`,
  raised: `<rect x="30" y="40" width="140" height="20" rx="10" fill="#cfc8b8"/><path d="M40 38 Q100 20 160 38" fill="none" stroke="#1b2420" stroke-width="4"/><path d="M48 30 H152" stroke="#03a84e" stroke-width="5" stroke-linecap="round"/><path d="M58 30 V38 M142 30 V38" stroke="#03a84e" stroke-width="4"/>`,
  flush: `<rect x="30" y="40" width="140" height="20" rx="10" fill="#cfc8b8"/><path d="M40 38 Q100 20 160 38" fill="none" stroke="#1b2420" stroke-width="4"/><path d="M50 33 Q100 22 150 33" fill="none" stroke="#03a84e" stroke-width="5" stroke-linecap="round"/>`,
  fixed: `<rect x="30" y="40" width="140" height="20" rx="10" fill="#cfc8b8"/><path d="M40 38 Q100 20 160 38" fill="none" stroke="#1b2420" stroke-width="4"/><g fill="#03a84e"><circle cx="66" cy="31" r="4"/><circle cx="134" cy="31" r="4"/></g>`
};
const roofSVG = k => `<svg viewBox="0 0 200 70" aria-hidden="true">${ROOF_ART[k]}</svg>`;
const ROOF_TXT = { naked: 'Smooth roof, nothing on top.', raised: 'Rails with a gap underneath.', flush: 'Rails sit tight to the roof.', fixed: 'Hidden mount points under covers.' };
$('#roofOpts').innerHTML = Object.keys(ROOF_ART).map(k => `<button class="roof" data-roof="${k}">${roofSVG(k)}<b>${ROOF[k]}</b><small>${ROOF_TXT[k]}</small></button>`).join('');
const CARRY = [['box', 'Cargo box', 'Luggage & camping'], ['tent', 'Rooftop tent', 'Sleep on the roof'], ['bike', 'Bikes', 'Up to 4 bikes'], ['basket', 'Basket', 'Bulky & wet gear'], ['rack', 'Just the rack', 'Add later'], ['sup', 'Paddleboard / kayak', 'Watersport']];
const CARRY_P = { box: 'ev', tent: 'cc', bike: 'bike', basket: 'ore', rack: 'ykr', sup: 'sup' };
$('#carryOpts').innerHTML = CARRY.map(([k, l, s]) => `<button data-carry="${k}"><span class="carry__img">${pic(byId(CARRY_P[k]), 300)}</span><span>${l}</span><small>${s}</small></button>`).join('');
let bRoof = null, bCarry = null;
function bGo(n) {
  $$('.bstep').forEach(s => s.classList.toggle('is-on', +s.dataset.step === n));
  $$('#bSteps li').forEach((l, i) => { l.classList.toggle('is-on', i + 1 === n); l.classList.toggle('is-done', i + 1 < n); });
}
$('#roofOpts').addEventListener('click', e => { const b = e.target.closest('[data-roof]'); if (!b) return; bRoof = b.dataset.roof; bGo(2); });
$('#carryOpts').addEventListener('click', e => { const b = e.target.closest('[data-carry]'); if (!b) return; bCarry = b.dataset.carry; renderSys(); bGo(3); });
$$('[data-back]').forEach(b => b.addEventListener('click', () => bGo(+b.dataset.back)));
function sysItems() {
  const rack = { naked: 'ykn', raised: 'ykr', flush: 'ykf', fixed: 'ykx' }[bRoof];
  const items = [{ id: rack, v: 'Matched to your ' + ROOF[bRoof].toLowerCase() + ' · towers included' }];
  const add = { box: 'ev', tent: 'cc', bike: 'bike', basket: 'ore', sup: 'sup', rack: null }[bCarry];
  if (add) items.push({ id: add });
  if (bCarry === 'box') items.push({ id: 'bike', opt: 1, v: 'Optional · fits next to the box' });
  if (bCarry === 'tent') items.push({ id: 'awn', opt: 1, v: 'Optional · shade for camp' });
  return items;
}
function renderSys() {
  const items = sysItems();
  $('#sysOut').innerHTML = `<p class="sys__veh">${ic('car', 16)}<span>${veh ? 'For your <b>' + vInfo(veh).label + '</b>' : '<b>Tip:</b> add your vehicle at the top for exact fit kits'}</span></p>
  <div class="sys__list">${items.map(it => { const p = byId(it.id); return `<label class="sysi"><input type="checkbox" ${it.opt ? '' : 'checked'} data-sys="${p.id}"><span class="sysi__art">${pic(p)}</span><span class="sysi__t"><b>${p.n}</b><small>${it.v || p.stock}</small></span><span class="sysi__p">${money(p.p)}${p.w ? `<s>${money(p.w)}</s>` : ''}</span></label>`; }).join('')}
  <label class="sysi"><input type="checkbox" checked data-sysinst><span class="sysi__art" style="display:grid;place-items:center;color:var(--acc2)">${ic('wrench', 26)}</span><span class="sysi__t"><b>Professional installation</b><small>Burnaby bay · we confirm fit before you arrive</small></span><span class="sysi__p">${money(sysInst())}*</span></label></div>
  <div class="sys__tot"><div><small class="muted" style="font-size:13px">System total</small><br><b id="sysTot"></b></div><span id="sysSave"></span></div>
  <div class="sys__ctas"><button class="btn btn--accent" id="sysAdd">Add system to cart ${ic('arrow', 18)}</button><a class="btn btn--line-dark" href="#rent">Rent instead</a></div>`;
  calcSys();
  $('#sysOut').addEventListener('change', calcSys);
}
function sysInst() { return sysItems().reduce((s, it) => s + (byId(it.id).inst || 0), 0); }
function calcSys() {
  let t = 0, w = 0;
  $$('[data-sys]').forEach(c => { if (c.checked) { const p = byId(c.dataset.sys); t += p.p; w += (p.w || p.p) - p.p; } });
  const inst = $('[data-sysinst]')?.checked ? sysInst() : 0;
  $('#sysTot').textContent = money(t + inst);
  $('#sysSave').textContent = w ? `You save ${money(w)}` : '';
}
document.addEventListener('click', e => {
  if (e.target.closest('#sysAdd')) {
    const inst = $('[data-sysinst]').checked;
    $$('[data-sys]').forEach(c => { if (c.checked) addToCart(c.dataset.sys, { inst: inst && !!byId(c.dataset.sys).inst, quiet: true }); });
    openCart(); toast('Roof system added to cart');
  }
});
function renderBuilderVeh() { if (veh && vInfo(veh).r && !bRoof) { /* pre-highlight roof */ $$('.roof').forEach(r => r.style.borderColor = r.dataset.roof === vInfo(veh).r ? 'var(--ok)' : ''); } if ($('.bstep[data-step="3"]').classList.contains('is-on')) renderSys(); }

/* ================= BEST SELLERS ================= */
let bestF = 'all';
function card(p) {
  const f = fitOf(p);
  const fitCls = f.s === 'ok' ? 'ok' : f.s === 'no' ? 'no' : 'na';
  const fitIc = f.s === 'ok' ? ic('check', 14) : f.s === 'no' ? ic('x', 14) : ic('car', 14);
  const sale = p.w ? Math.round((1 - p.p / p.w) * 100) : 0;
  return `<article class="pc" data-c="${p.c}" data-id="${p.id}">
    <div class="pc__img">${pic(p)}<div class="pc__tags">${sale ? `<span class="tag tag--sale">-${sale}%</span>` : ''}${p.rent ? `<span class="tag tag--rent">Rent $${p.rent}/day</span>` : ''}${p.ph ? '<span class="tag">Placeholder</span>' : ''}</div>
      <div class="pc__fit ${fitCls}">${fitIc}${f.t}</div></div>
    <div class="pc__body">
      <span class="pc__brand">${p.br} · <span style="letter-spacing:0">${p.sku}</span></span>
      <h3 class="pc__t">${p.n}</h3>
      <div class="pc__rate"><span class="stars">${ic('star')}${ic('star')}${ic('star')}${ic('star')}${ic('star')}</span>${p.r} (${p.rc})</div>
      <div class="pc__meta"><span><i class="${p.lo ? 'lo' : ''}"></i>${p.stock}</span>${p.inst ? `<span>${ic('wrench', 13)}Install ${money(p.inst)}</span>` : ''}</div>
      ${p.u ? `<div class="pc__cond" aria-label="Other ways to buy"><span class="u">Used from ${money(p.u)}</span><span>Pre-order ${money(p.pre)}</span></div>` : ''}
      <div class="pc__row"><div class="pc__price"><b>${money(p.p)}</b>${p.w ? `<s>${money(p.w)}</s>` : ''}<small>or 4 × ${money(p.p / 4)}</small></div><button class="addbtn" data-add="${p.id}" aria-label="Add ${p.n} to cart">${ic('plus', 16)}Add</button></div>
    </div></article>`;
}
function renderBest() {
  const onlyFit = $('#fitOnly').checked;
  let list = BEST.map(byId).filter(p => bestF === 'all' || p.c === bestF);
  if (onlyFit) list = list.filter(p => fitOf(p).s === 'ok');
  if (veh) list.sort((a, b) => (fitOf(b).s === 'ok') - (fitOf(a).s === 'ok'));
  $('#bestRail').innerHTML = list.length ? list.map(card).join('') : `<div class="empty">Nothing in this category fits your vehicle yet — <a href="#visit" style="text-decoration:underline">ask our team</a> about custom options.</div>`;
  $('#bestRail').scrollLeft = 0; railBar();
}
function setFilter(f) { bestF = f; $$('#bestFilter button').forEach(b => b.classList.toggle('is-on', b.dataset.f === f)); renderBest(); }
$('#bestFilter').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) setFilter(b.dataset.f); });
$('#fitOnly').addEventListener('change', renderBest);
const rail = $('#bestRail');
function railBar() { const m = rail.scrollWidth - rail.clientWidth; const w = Math.max(12, rail.clientWidth / rail.scrollWidth * 100); $('#railBar').style.width = w + '%'; $('#railBar').style.transform = `translateX(${m > 0 ? (rail.scrollLeft / m) * (100 / w * 100 - 100) : 0}%)`; }
rail.addEventListener('scroll', railBar, { passive: true }); addEventListener('resize', railBar);
$$('[data-rail]').forEach(b => b.addEventListener('click', () => rail.scrollBy({ left: rail.clientWidth * .8 * +b.dataset.rail, behavior: 'smooth' })));
// category tiles → filter
$$('.cat[data-cat]').forEach(a => a.addEventListener('click', () => { const m = { box: 'box', tent: 'tent', sport: 'rack' }[a.dataset.cat]; if (m) setFilter(m); }));

/* ================= COMPARE ================= */
const CMP = [
  { id: 'stream', need: 's', cap: '330 L · 11.6 cu ft', best: 'Sedans & low garages', size: 'One size, low profile' },
  { id: 'ev', need: 'm', cap: '450 L', best: 'Families & ski trips', size: 'Large · dual-side opening' },
  { id: 'woods', need: 'l', cap: 'Small or Large', best: 'Pick your length', size: 'Two sizes · dual-side opening' }
];
const ROWS = [['cap', 'Capacity'], ['best', 'Best for'], ['size', 'Sizes'], ['used', 'Used from'], ['pre', 'Pre-order'], ['rent', 'Rent it first'], ['inst', 'We install it']];
function renderCmp(need = 'm') {
  const lbl = `<div class="cmp__lbls"><div class="cmp__c cmp__c--lbl cmp__h">Model</div>${ROWS.map(r => `<div class="cmp__c cmp__c--lbl">${r[1]}</div>`).join('')}<div class="cmp__c cmp__c--lbl cmp__ft"></div></div>`;
  const cols = CMP.map(c => {
    const p = byId(c.id);
    const v = k => k === 'used' ? `<span class="yes">${money(p.u)}</span>` : k === 'pre' ? money(p.pre) + ' <small class="muted">· ETA ~10 wks</small>' : k === 'inst' ? money(p.inst) : k === 'rent' ? (p.rent ? `<span class="yes">${ic('check', 14)}$${p.rent}/day</span>` : '<span class="no">—</span>') : c[k];
    return `<div class="cmp__col ${c.need === need ? 'is-pick' : ''}"><div class="cmp__c cmp__h"><span class="cmp__pick">Best for you</span><span class="pres__art">${pic(p)}</span><b>${p.n}</b><span class="pc__price"><b>${money(p.p)}</b>${p.w ? `<s>${money(p.w)}</s>` : ''}</span></div>
      ${ROWS.map(r => `<div class="cmp__c" data-l="${r[1]}">${v(r[0])}</div>`).join('')}
      <div class="cmp__ft"><button class="btn ${c.need === need ? 'btn--accent' : 'btn--dark'}" data-add="${p.id}">Add to cart</button>${p.rent ? '<a class="link" href="#rent">or rent it first</a>' : ''}</div></div>`;
  }).join('');
  $('#cmp').innerHTML = lbl + cols;
}
renderCmp();
$('#sizer').addEventListener('click', e => {
  const b = e.target.closest('[data-need]'); if (!b) return;
  $$('#sizer button').forEach(x => x.classList.toggle('is-on', x === b)); renderCmp(b.dataset.need);
  if (innerWidth < 760) { const pick = $('.cmp__col.is-pick'); $('#cmp').scrollTo({ left: pick.offsetLeft - 16, behavior: 'smooth' }); }
});

/* ================= GULLWING ================= */
const TRUCKS = [
  ['Toyota|Tacoma', 'Toyota Tacoma (2016–23) · 5 / 6 ft', 'gwt'],
  ['Ford|F-150', 'Ford F-150 · 5.5 / 6.5 ft', 'gwf'],
  ['Chevrolet|Silverado 1500', 'Chevrolet Silverado 1500 (2019+) · 5.8 / 6.6 ft', 'gws'],
  ['GMC|Sierra 1500', 'GMC Sierra 1500 (2019+) · 5.8 / 6.6 ft', 'gwsi'],
  ['Ram|1500', 'RAM 1500 · 5.7 / 6.4 ft', 'gwr'],
  ['Toyota|Tundra', 'Toyota Tundra · 5.5 / 6.5 ft', 'gwtu'],
  ['Ford|Maverick', 'Ford Maverick · 4.5 ft bed', 'gwm'],
  ['Chevrolet|Colorado', 'Chevrolet Colorado (2015–22) · 5 / 6 ft', 'gwc'],
  ['Nissan|Frontier', 'Nissan Frontier · 5 / 6 ft', 'gwn'],
  ['Ford|Ranger', 'Ford Ranger · 5 / 6 ft', 'gwrg']
];
const gwT = $('#gwTruck');
gwT.innerHTML = TRUCKS.map(([k, l]) => `<option value="${k}">${l}</option>`).join('');
function renderGW() {
  const t = TRUCKS.find(x => x[0] === gwT.value), p = t[2] && byId(t[2]);
  $('#gwRes').innerHTML = p
    ? `<span class="gw__thumb">${pic(p, 200)}</span><div><b>${p.n.replace('GullWing Aluminum Truck Cap — ', 'GullWing cap · ')}</b><small>${p.stock} · Install ${money(p.inst)} · Rent-to-own available</small></div><div class="pc__price"><b>${money(p.p)}</b><s>${money(p.w)}</s></div><button class="btn btn--accent" data-add="${p.id}">Add to cart ${ic('arrow', 18)}</button>`
    : `<div><b>Custom fit for your ${t[1].split(' · ')[0]}</b><small>Get a quote with exact bed measurements — reply within 24h</small></div><a class="btn btn--accent" href="#visit">Get a custom quote ${ic('arrow', 18)}</a>`;
}
gwT.addEventListener('change', renderGW);
function syncGW() { if (veh && vInfo(veh).b === 'truck') { const k = veh.mk + '|' + veh.md; if (TRUCKS.find(t => t[0] === k)) { gwT.value = k; renderGW(); } } }
renderGW();
let capStyle = 'molle';
const CAP_IMG = {
  molle: ['https://cdn.shopify.com/s/files/1/0748/3857/3296/files/gullwing_caps_sliding_windows_panel_truck_canopy_with_rtt_d83fa5ed-930b-4151-a9fa-ddae1be5ce29.webp', 'GullWing cap carrying a rooftop tent under the northern lights'],
  aero: ['https://cdn.shopify.com/s/files/1/0748/3857/3296/files/toyota_Tacoma_with_gullwing_caps_aerowing_truck_Canopy_9b314894-df2d-4472-82fc-6488c577a417.webp', 'AEROWING panel cap on a Toyota Tacoma'],
  slide: ['https://cdn.shopify.com/s/files/1/0748/3857/3296/files/gullwing-caps-sliding-windows-panel-truck-canopy-with-roof-cargo-box_26101ac4-1d99-42f5-96e7-a57c1c37c20f.webp', 'Sliding window cap with a roof cargo box on a Toyota Tacoma']
};
function renderCap(anim = true) {
  const [u, alt] = CAP_IMG[capStyle], box = $('#capPhoto');
  const img = new Image(); img.src = cdn(u, 1200); img.alt = alt; img.decoding = 'async';
  const old = box.querySelector('img.is-on');
  img.onload = () => { box.appendChild(img); requestAnimationFrame(() => img.classList.add('is-on')); if (old) { old.classList.remove('is-on'); setTimeout(() => old.parentNode && old.parentNode.removeChild(old), 700); } };
  if (!anim && !old) { img.classList.add('is-on'); box.appendChild(img); img.onload = null; }
}
$('#gwStyles').addEventListener('click', e => { const b = e.target.closest('[data-style]'); if (!b) return; capStyle = b.dataset.style; $$('.gws').forEach(x => x.classList.toggle('is-on', x === b)); renderCap(); });

/* ================= RENTALS ================= */
const RENT = [['pbox', 'Premium cargo box', 39, 'ev'], ['ebox', 'Essential cargo box', 29, 'woods'], ['ptent', 'Premium rooftop tent', 89, 'ovs'], ['etent', 'Essential rooftop tent', 69, 'cc'], ['hbox', 'Hitch cargo carrier', 29, 'hitch'], ['sup', 'Paddleboard', 35, 'sup']];
let rSel = 'pbox';
$('#rGear').innerHTML = RENT.map(([k, l, p, t]) => `<button class="rg ${k === rSel ? 'is-on' : ''}" data-r="${k}"><span class="rg__img">${pic(byId(t), 300)}</span><b>${l}</b><small>from $${p}/day*</small></button>`).join('');
const iso = d => d.toISOString().slice(0, 10);
const today = new Date(); const fri = new Date(today); fri.setDate(today.getDate() + ((5 - today.getDay() + 7) % 7 || 7)); const sun = new Date(fri); sun.setDate(fri.getDate() + 2);
$('#rFrom').value = iso(fri); $('#rTo').value = iso(sun); $('#rFrom').min = $('#rTo').min = iso(today);
function renderRent() {
  const r = RENT.find(x => x[0] === rSel);
  let d = Math.round((new Date($('#rTo').value) - new Date($('#rFrom').value)) / 864e5); if (!(d > 0)) d = 1;
  const total = r[2] * d * (d >= 7 ? .8 : 1);
  $('#rSum').innerHTML = `<div><span>${r[1]} · ${d} day${d > 1 ? 's' : ''}${d >= 7 ? ' · 20% weekly rate' : ''}</span><br><span class="avail"><i></i>Available for these dates</span></div><b>${money0(total)}</b>`;
}
$('#rGear').addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (!b) return; rSel = b.dataset.r; $$('.rg').forEach(x => x.classList.toggle('is-on', x === b)); renderRent(); });
$('#rFrom').addEventListener('change', () => { if ($('#rTo').value <= $('#rFrom').value) { const t = new Date($('#rFrom').value); t.setDate(t.getDate() + 2); $('#rTo').value = iso(t); } $('#rTo').min = $('#rFrom').value; renderRent(); });
$('#rTo').addEventListener('change', renderRent);
$('#rBook').addEventListener('click', () => toast('Hands off to the rental booking system (FareHarbor) with dates pre-filled'));
renderRent();

/* ================= INSTALL BOOKING ================= */
let bDay = null, bSlot = null;
const SLOTS = ['9:00', '10:30', '12:00', '1:30', '3:00', '4:30', '6:00', '7:30'];
function renderBook() {
  const vi = vInfo(veh), bv = $('#bookVeh');
  bv.classList.toggle('ok', !!vi);
  bv.innerHTML = vi ? `${ic('check', 16)}<span>Parts prepped for your ${vi.label}</span>` : `${ic('car', 16)}<span>Add your vehicle above so we prep the right parts.</span>`;
}
function renderDays() {
  const out = []; const d = new Date(); let n = 0;
  while (out.length < 5) { d.setDate(d.getDate() + 1); if (d.getDay() === 0) continue; n++; out.push({ k: iso(d), dw: d.toLocaleDateString('en-CA', { weekday: 'short' }), dd: d.getDate(), left: [2, 5, 1, 6, 4][out.length] }); }
  $('#bookDays').innerHTML = out.map(o => `<button class="bday ${o.k === bDay ? 'is-on' : ''}" data-day="${o.k}"><small>${o.dw}</small><b>${o.dd}</b><em class="${o.left <= 2 ? 'lo' : ''}">${o.left} left</em></button>`).join('');
}
function renderSlots() {
  const seed = bDay ? +bDay.slice(-2) : 0;
  $('#bookSlots').innerHTML = SLOTS.slice(0, 8).map((s, i) => { const off = ((i * 7 + seed) % 5 === 0); return `<button class="bslot ${s === bSlot ? 'is-on' : ''}" data-slot="${s}" ${!bDay || off ? 'disabled' : ''}>${s}${+s.split(':')[0] < 8 ? ' pm' : ' am'}</button>`; }).join('');
  const go = $('#bookGo'); go.disabled = !(bDay && bSlot);
  go.innerHTML = bDay && bSlot ? `Book ${new Date(bDay + 'T12:00').toLocaleDateString('en-CA', { weekday: 'short', month: 'short', day: 'numeric' })} at ${bSlot} ${ic('arrow', 18)}` : bDay ? 'Choose a time' : 'Choose a day';
}
$('#bookDays').addEventListener('click', e => { const b = e.target.closest('[data-day]'); if (!b) return; bDay = b.dataset.day; bSlot = null; renderDays(); renderSlots(); });
$('#bookSlots').addEventListener('click', e => { const b = e.target.closest('[data-slot]'); if (!b || b.disabled) return; bSlot = b.dataset.slot; renderSlots(); });
$('#bookMode').addEventListener('click', e => { const b = e.target.closest('[data-mode]'); if (!b) return; $$('#bookMode button').forEach(x => x.classList.toggle('is-on', x === b)); toast(b.dataset.mode === 'onsite' ? 'Onsite Pro: we come to your driveway (Metro Vancouver)' : 'Install in our Burnaby bay'); });
$('#bookGo').addEventListener('click', () => toast('Booking request sent — confirmation by email & text'));
bDay = null; renderBook(); renderDays(); bDay = $('#bookDays .bday')?.dataset.day; renderDays(); renderSlots();

/* ================= REVIEWS ================= */
const RV = [
  { k: 'install', q: 'Booked the install online and the rack and Everest box were on my RAV4 in under an hour. They even showed me how to set the clamps.', n: 'Priya S.', v: '2022 Toyota RAV4' },
  { k: 'fit', q: 'Super knowledgeable, friendly, and never pushed me into buying something I didn\'t need.', n: 'Google review', v: 'Truck cap customer', real: 1 },
  { k: 'rent', q: 'Rented the rooftop tent for a Tofino weekend and bought one a month later. Easiest decision we made all year.', n: 'Jenna L.', v: '2019 Toyota 4Runner' },
  { k: 'cap', q: 'The GullWing cap on my Maverick looks factory. Side doors that open from the ground are a game changer for getting gear out.', n: 'Dave R.', v: '2023 Ford Maverick' },
  { k: 'fit', q: 'Wasn\'t sure if my Outback\'s rails would work. Sent a photo and had the exact parts list the same day.', n: 'Mark D.', v: '2021 Subaru Outback' },
  { k: 'install', q: 'They installed our canopy and double-checked every clamp before we left. Fair price and a quick turnaround.', n: 'Sam K.', v: '2017 Chevrolet Silverado' },
  { k: 'rent', q: 'The hitch cargo box rental saved our family road trip to the Okanagan. Pickup took ten minutes.', n: 'Andrea M.', v: '2018 Honda Pilot' },
  { k: 'cap', q: 'Compared caps for weeks. Seeing the MOLLE panels in the showroom sold me — built for real overland use.', n: 'Chris T.', v: '2020 Chevrolet Colorado' }
];
function renderRv(k = 'all') {
  $('#rvGrid').innerHTML = RV.filter(r => k === 'all' || r.k === k).slice(0, 6).map(r => `<article class="rv"><span class="stars">${ic('star')}${ic('star')}${ic('star')}${ic('star')}${ic('star')}</span><p>"${r.q}"</p><span class="rv__veh">${ic('car', 13)}${r.v}</span><div class="rv__by"><div><b>${r.n}</b><small>${{ install: 'Installation', rent: 'Rental', cap: 'Truck cap', fit: 'Fitment help' }[r.k]}</small></div><span class="rv__ok">${ic('shield', 13)}${r.real ? 'From gullwingcaps.com' : 'Verified buyer'}</span></div></article>`).join('');
}
$('#rvFilter').addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (!b) return; $$('#rvFilter button').forEach(x => x.classList.toggle('is-on', x === b)); renderRv(b.dataset.r); });
renderRv();

/* ================= FAQ / misc ================= */
$$('.qa__i button').forEach(b => b.addEventListener('click', () => { const i = b.parentElement, o = !i.classList.contains('is-open'); i.classList.toggle('is-open', o); b.setAttribute('aria-expanded', o); }));
$('#nl').addEventListener('submit', e => { e.preventDefault(); $('.nl__ok').hidden = false; e.target.querySelector('input').value = ''; });
$('#askExpert').addEventListener('click', () => toast('Opens fitment form: vehicle + roof photo — reply within 24h'));
(() => { const h = new Date().getHours(), day = new Date().getDay(); const open = h >= 10 && h < 18; $('#openNow').textContent = open ? '· until 6 pm' : '· opens 10 am'; if (!open) $('#openNow').style.color = '#b36b00'; $('#openNow').previousSibling.textContent = open ? 'Open now ' : (day === 6 ? 'Closed now ' : 'Closed now '); })();

/* ================= CART ================= */
let cart = store.get('cart', []); // {id, q, inst}
let lastRemoved = null, ful = 'ship';
const cartEl = $('#cart'), scrim = $('#scrim');
function openCart() { renderCart(); cartEl.classList.add('is-on'); scrim.classList.add('is-on'); cartEl.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; setTimeout(() => $('#closeCart').focus(), 300); }
function closeCart() { cartEl.classList.remove('is-on'); scrim.classList.remove('is-on'); cartEl.setAttribute('aria-hidden', 'true'); if (srch.hidden && vmod.hidden) document.body.style.overflow = ''; }
$('#openCart').addEventListener('click', openCart); $('#mbarCart').addEventListener('click', openCart);
$('#closeCart').addEventListener('click', closeCart); scrim.addEventListener('click', closeCart);
function addToCart(id, o = {}) {
  const ex = cart.find(c => c.id === id);
  if (ex) ex.q++; else cart.push({ id, q: 1, inst: !!o.inst });
  store.set('cart', cart); renderCart();
  const b = $('#openCart'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
  if (!o.quiet) openCart();
}
document.addEventListener('click', e => {
  const a = e.target.closest('[data-add]'); if (!a) return;
  e.preventDefault(); addToCart(a.dataset.add);
  if (a.classList.contains('addbtn')) { a.classList.add('ok'); a.innerHTML = ic('check', 16) + 'Added'; setTimeout(() => { a.classList.remove('ok'); a.innerHTML = ic('plus', 16) + 'Add'; }, 1600); }
  if (!srch.hidden) closeSrch();
});
function upsellIds() {
  const has = new Set(cart.map(c => c.id)), types = new Set(cart.map(c => byId(c.id).t)); const u = [];
  const rack = veh && vInfo(veh).r ? { naked: 'ykn', raised: 'ykr', flush: 'ykf', fixed: 'ykx' }[vInfo(veh).r] : 'ykr';
  if (types.has('box')) u.push(rack, 'bike', 'awn');
  if (types.has('tent')) u.push('awn', rack);
  if (types.has('rack')) u.push('ev', 'bike', 'ore');
  if (types.has('basket')) u.push(rack, 'sup');
  if (types.has('cap')) u.push('lb', 'ev', 'ovs');
  if (types.has('bedrack') || types.has('tonneau')) u.push('ovs', 'lb');
  u.push('lb', 'bike', 'ore', 'sup');
  const hasRack = [...types].includes('rack');
  return [...new Set(u)].filter(i => !has.has(i)).filter(i => !(hasRack && byId(i).t === 'rack')).filter(i => !veh || fitOf(byId(i)).s !== 'no').slice(0, 4);
}
function renderCart() {
  const n = cart.reduce((s, c) => s + c.q, 0);
  $('#cartCount').textContent = n; $('#cartCount').classList.toggle('has', n > 0); $('#mbarN').textContent = n; $('#cartHdN').textContent = `(${n})`;
  let sub = 0, save = 0, big = false;
  cart.forEach(c => { const p = byId(c.id); sub += p.p * c.q + (c.inst ? p.inst || 0 : 0); save += ((p.w || p.p) - p.p) * c.q; if (p.big) big = true; });
  // shipping bar
  const pct = Math.min(100, sub / 100 * 100), done = sub >= 100;
  const sm = $('#shipMsg');
  if (ful === 'pickup') { sm.innerHTML = `<b>Free pickup</b> in Burnaby · ready in about 2 hours*`; sm.className = 'done'; $('#shipBar').style.width = '100%'; $('#shipBar').className = 'done'; $('#shipTruck').style.left = '100%'; }
  else { sm.innerHTML = done ? `<b>You've unlocked free shipping!</b>${big ? ' Oversized items ship at cost — or pick up free.' : ''}` : `You're <b>${money(100 - sub)}</b> away from free shipping`; sm.className = done ? 'done' : ''; $('#shipBar').style.width = pct + '%'; $('#shipBar').className = done ? 'done' : ''; $('#shipTruck').style.left = pct + '%'; }
  // vehicle banner
  const cv = $('#cartVeh'), vi = vInfo(veh);
  if (!n) cv.innerHTML = '';
  else if (!vi) { cv.className = 'cart__veh warn'; cv.innerHTML = `${ic('car', 16)}Add your vehicle so we can confirm fit <button id="cvAdd">Add</button>`; $('#cvAdd').onclick = () => { closeCart(); openVmod(); }; }
  else { const bad = cart.some(c => fitOf(byId(c.id)).s === 'no'); cv.className = 'cart__veh' + (bad ? ' warn' : ''); cv.innerHTML = bad ? `${ic('x', 16)}One item may not fit your ${vi.label}` : `${ic('check', 16)}Everything fits your ${vi.label}`; }
  // items
  const body = $('#cartBody');
  let html = '';
  if (lastRemoved) html += `<div class="undo"><span>Removed ${byId(lastRemoved.id).n.slice(0, 32)}…</span><button id="undoBtn">Undo</button></div>`;
  if (!n) {
    html += `<div class="cempty"><span class="cempty__ic">${ic('bag', 30)}</span><b>Your cart is empty</b><p>Start with what fits your vehicle — or rent gear for your next trip.</p><a class="btn btn--dark" href="#best" id="cemptyGo">Shop best sellers</a></div>`;
  } else {
    html += cart.map(c => {
      const p = byId(c.id), f = fitOf(p);
      return `<div class="ci" data-ci="${p.id}"><span class="ci__art">${pic(p)}</span><div><p class="ci__t">${p.n}</p><p class="ci__v">${p.sku} · ${p.stock}</p>${veh ? `<span class="ci__fit ${f.s === 'no' ? 'warn' : ''}">${ic(f.s === 'no' ? 'x' : 'check', 12)}${f.t}</span>` : ''}
        <div class="ci__row"><div class="qty"><button data-q="-1" aria-label="Decrease">${ic('minus', 14)}</button><span>${c.q}</span><button data-q="1" aria-label="Increase">${ic('plus', 14)}</button></div><span class="ci__p">${p.w ? `<s>${money(p.w * c.q)}</s>` : ''}${money(p.p * c.q)}</span></div></div>
        <button class="ci__rm" data-rm aria-label="Remove">${ic('x', 16)}</button>
        ${p.inst ? `<label class="ci__inst"><input type="checkbox" data-inst ${c.inst ? 'checked' : ''}>${ic('wrench', 15)}<b>Add professional installation</b><span>+${money(p.inst)}*</span></label>` : ''}</div>`;
    }).join('');
  }
  const ups = upsellIds();
  if (ups.length) html += `<div class="ups"><div class="ups__h"><b>${n ? 'Complete your setup' : 'Popular right now'}</b><small>${veh ? 'Fits your vehicle' : 'Customers also add'}</small></div><div class="ups__rail">${ups.map(id => { const p = byId(id); return `<div class="up"><span class="up__art">${pic(p)}</span><div><b>${p.n}</b><small>${p.w ? `<s>${money(p.w)}</s> ` : ''}<span class="up__p">${money(p.p)}</span></small></div><button data-add="${p.id}" aria-label="Add ${p.n}">${ic('plus', 16)}</button></div>`; }).join('')}</div></div>`;
  body.innerHTML = html;
  $('#cartSub').textContent = money(sub);
  $('#cartSave').textContent = save ? `You're saving ${money(save)} today` : '';
  $('#checkout').disabled = !n;
  const ub = $('#undoBtn'); if (ub) ub.onclick = () => { cart.push(lastRemoved); lastRemoved = null; store.set('cart', cart); renderCart(); };
  const cg = $('#cemptyGo'); if (cg) cg.onclick = closeCart;
}
$('#cartBody').addEventListener('click', e => {
  const ci = e.target.closest('[data-ci]'); if (!ci) return; const id = ci.dataset.ci, item = cart.find(c => c.id === id);
  const q = e.target.closest('[data-q]');
  if (q) { item.q += +q.dataset.q; if (item.q < 1) { lastRemoved = { ...item, q: 1 }; cart = cart.filter(c => c.id !== id); } store.set('cart', cart); renderCart(); }
  if (e.target.closest('[data-rm]')) { lastRemoved = { ...item }; cart = cart.filter(c => c.id !== id); store.set('cart', cart); renderCart(); }
});
$('#cartBody').addEventListener('change', e => { if (e.target.matches('[data-inst]')) { const id = e.target.closest('[data-ci]').dataset.ci; cart.find(c => c.id === id).inst = e.target.checked; store.set('cart', cart); renderCart(); } });
$('#fulfil').addEventListener('click', e => { const b = e.target.closest('[data-ful]'); if (!b) return; ful = b.dataset.ful; $$('#fulfil button').forEach(x => x.classList.toggle('is-on', x === b)); renderCart(); });
$('#checkout').addEventListener('click', () => toast('Demo: hands off to Shopify checkout'));

/* ================= DESIGN NOTES ================= */
const NOTES = {
  1: ['Hero = the #1 customer question', 'The brief says the top question is "Will this fit my vehicle?", so the first thing on the page answers it: year / make / model, plus a part # tab for people who already know what they want. The preview uses real photos from the store of each accessory on a vehicle, with the product, price, rent and install price under it, so the visitor sees the real thing, not a drawing.', 'Finder starts ÷ sessions, "show what fits" clicks, part # searches with zero results (catalogue gaps), and conversion rate of visitors who saved a vehicle vs. those who didn\'t.', 'Section "fitment-finder" + a Vehicle metaobject (years, make, model, body, roof type). Products list the vehicles they fit in a metafield, so staff edit fitment in one place. Can be backed by an app like EasySearch / Convermax if the catalogue grows.'],
  2: ['Category tiles under the fold', 'Many visitors come to browse, not search. Big photo tiles with "from" prices let them pick a lane in one tap. Cargo boxes get the large tile because they are both a top seller and a top rental.', 'Tile click-through by category, and scroll depth past this section.', 'Section "collection-tiles" with blocks: image, collection, label, badge. Staff swap seasonal order (skis in winter, paddle in summer) in the theme editor.'],
  3: ['Buy / Rent / Install side by side', 'This is what makes AO different from Amazon. Showing all three ways up front answers "Can I rent it or have your team install it?" before the visitor has to ask, and sends each type of visitor to the right flow.', 'Clicks per path, rental reservations, install bookings started from the homepage.', 'Section "service-paths" with 3 blocks (title, bullets, button, highlight toggle).'],
  4: ['Rack builder removes the most common confusion', 'Customers who want a cargo box often don\'t know they need a rack, and that the rack depends on the roof type. The builder picks the right Yakima FX rack for their roof and turns the whole system into 3 taps and adds the whole system at once, which raises order value and cuts "what do I need?" phone calls and returns.', 'Builder completion rate, "add system" average order value vs. single-item orders, fewer fitment support tickets.', 'Custom section using roof-type metafields + a product "system" metaobject (base rack + fit kit + add-on). Staff update parts per roof type without code.'],
  5: ['Best sellers that know your vehicle', 'Every card shows fit, stock in Burnaby, rental price, install price and the cheaper used or pre-order price where the store has one (these variants already exist on the live store), so a mobile shopper can decide without opening five product pages. With a saved vehicle, items that fit move to the front and a "only show what fits" switch hides the rest.', 'Add-to-cart rate from cards, use of the fit-only toggle, product page bounce rate.', 'Standard featured-collection section extended with metafields: rental_price, install_price, stock_location, fitment list.'],
  6: ['Comparison before choosing', 'The three AO × Roahtrip boxes look similar but suit different cars and budgets. A short comparison with a "what do you carry" selector points to the right size and reduces wrong-size returns. "Rent it first" removes risk for the unsure buyer.', 'Use of the size selector, add-to-cart from the table, returns for "wrong size".', 'Section "product-compare" reading spec metafields (capacity, length, max load) from up to 4 chosen products.'],
  7: ['GullWing gets its own stage', 'Truck caps are the highest-value orders and GullWing has its own store, so this block is the bridge between the two: a truck picker that shows the real cap and price for that truck, the 3 cap styles with real photos, and a link to the GullWing Caps store.', 'Truck picker use, clicks to the GullWing store, custom-quote form leads, cap revenue from homepage sessions.', 'Section "truck-cap-finder" using the same Vehicle metaobject (bed length field). Cap styles are blocks. Links into the existing /pages/truck-cap-finder configurator.'],
  8: ['Rentals with real dates and a price', 'A date picker with an instant total turns "maybe" into a reservation. Pre-filled to the coming weekend because most rentals are weekend trips. Rent-to-own is framed as the bridge to buying.', 'Rental searches, reservations, and rent-to-purchase conversions.', 'Section "rental-estimator" with item blocks (name, daily rate, product link). Booking hands off to FareHarbor (current tool) with dates prefilled.'],
  9: ['Install booking you can finish on your phone', 'Installation is a key reason people choose AO. Showing real next-available days and time slots (with scarcity) makes booking feel easy and urgent, and the saved vehicle means parts are prepped in advance.', 'Install bookings started/completed, install attach rate in cart.', 'Section "install-booking" — slots can come from a booking app (e.g. Sesami / BookThatApp) or a simple form to start. Services and prices are blocks.'],
  10: ['Social proof by job type', '1,300+ five-star reviews is a big asset. A filter by Installation / Rentals / Truck caps / Fitment help lets each visitor see proof for the thing they\'re worried about, with their kind of vehicle shown on each review.', 'Review filter use; conversion for sessions that see reviews.', 'Reviews app (Judge.me / Okendo) with a custom "vehicle" and "service" field, or Google reviews widget.'],
  11: ['Ways to save, placed late on purpose', 'Price-sensitive shoppers who scrolled this far need a reason to stay. Rent-to-own, trade-in, used marketplace and the Price Beat Guarantee all exist today but are hidden in menus.', 'Clicks to trade-in / marketplace / price-beat form.', 'Section "icon-cards" with 4 blocks; each links to an existing page.'],
  12: ['Showroom = local trust', 'Big-ticket buyers want to see it in person. Address, open-now status, phone and directions in one place, plus a fitment-question button for those who can\'t visit.', 'Direction clicks, calls, fitment form submissions.', 'Section "store-info" with Google Business hours; LocalBusiness schema for local SEO.'],
  13: ['Guides for search traffic', 'Answer the questions people Google ("which roof rack do I need") and send them into the store. Good for SEO and builds confidence before purchase.', 'Organic sessions to guides, guide → product clicks.', 'Shopify blog with an article template that can embed products and the fitment finder.'],
  14: ['FAQ answers last objections', 'Covers the five questions the team answers most. Also marked up as FAQ schema for search results.', 'FAQ open rate; drop in the same questions in support inbox.', 'Section "faq" with blocks; FAQPage JSON-LD output from the same blocks.'],
  15: ['Capture the not-ready-yet visitor', 'People planning a summer trip in winter won\'t buy today. A vehicle-based alert list brings them back for restocks and rental openings.', 'Signup rate, revenue from email flows.', 'Shopify Forms / Klaviyo with the saved vehicle passed as a profile property.']
};
$$('[data-note]').forEach(sec => {
  const k = sec.dataset.note, n = NOTES[k]; if (!n) return;
  const d = document.createElement('aside'); d.className = 'dnote';
  d.innerHTML = `<span class="dnote__n">${k}</span><div><h6>Why it's here</h6><h5>${n[0]}</h5><p>${n[1]}</p></div><div><h6>What we'd measure</h6><p>${n[2]}</p></div><div><h6>Shopify build</h6><p>${n[3]}</p></div>`;
  sec.prepend(d);
});
function setNotes(on) {
  document.body.classList.toggle('notes-on', on); $('#notesToggle').setAttribute('aria-pressed', on); $('#notesIntro').hidden = !on;
  const u = new URL(location); on ? u.searchParams.set('notes', '1') : u.searchParams.delete('notes'); history.replaceState(null, '', u);
  if (window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 60);
}
$('#notesToggle').addEventListener('click', () => setNotes(!document.body.classList.contains('notes-on')));
$('#notesOff').addEventListener('click', () => setNotes(false));
if (new URLSearchParams(location.search).get('notes') === '1' || location.hash === '#notes') setNotes(true);

/* ================= INIT ================= */
if (veh && !VEH[veh.mk]?.[veh.md]) veh = null;
if (veh) { const vi = vInfo(veh); stageBody = vi.b; fY.value = veh.y; fMk.disabled = false; fMk.value = veh.mk; fillModels(fMd, veh.mk); fMd.value = veh.md; sync(); }
renderGarage(); renderStage(false); renderFitRes(); renderBest(); renderCart(); renderCap(false); syncGW();

/* ================= MOTION ================= */
function motion() {
  if (!window.gsap || RM) return;
  gsap.registerPlugin(ScrollTrigger);
  if (window.Lenis && innerWidth > 1080) {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const id = a.getAttribute('href'); if (id.length > 1 && $(id)) { e.preventDefault(); lenis.scrollTo(id, { offset: -80 }); } }));
  }
  // hero intro
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  tl.from('.hero__h .ln', { yPercent: 105, duration: 1, stagger: .09 })
    .from('.hero__sub, .finder, .hero .eyebrow', { y: 24, opacity: 0, duration: .8, stagger: .08 }, '-=.6')
    .from('.stage', { x: 40, opacity: 0, duration: 1 }, '-=.9')
    .from('#stageMedia', { scale: 1.08, duration: 1.4, ease: 'power3.out' }, '-=.9')
    .add(() => renderStage(true), '-=.2')
    .from('.trust__item', { y: 16, opacity: 0, stagger: .06, duration: .6 }, '-=.6');
  gsap.to('.hero__bg img', { yPercent: 12, scale: 1.14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.gw__bg img', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.gw', start: 'top bottom', end: 'bottom top', scrub: true } });
  // section heads + groups
  $$('.sec__head, .builder__intro, .gw__copy, .rent__tool, .visit__info, .faq__in > div:first-child, .reviews__top').forEach(el => gsap.from(el.children, { y: 30, opacity: 0, duration: .9, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } }));
  [['.cats__grid .cat', .08], ['.paths__grid .path', .1], ['.save__grid .sv', .08], ['.guides__grid .guide', .1], ['.gw__styles > *', .06], ['.install__grid > *', .12]].forEach(([s, st]) => {
    const els = $$(s); if (!els.length) return;
    gsap.from(els, { y: 50, opacity: 0, duration: 1, stagger: st, ease: 'power3.out', scrollTrigger: { trigger: els[0].parentElement, start: 'top 88%', once: true } });
  });
  gsap.from('.builder__card', { y: 60, rotate: 1.5, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.builder', start: 'top 75%' } });
  gsap.from('.rent__media img', { scale: 1.25, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: '.rent', start: 'top 80%' } });
  gsap.from('.map__pin', { y: -80, opacity: 0, duration: 1, ease: 'bounce.out', scrollTrigger: { trigger: '.visit', start: 'top 70%' } });
  setTimeout(() => ScrollTrigger.refresh(), 1200);
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  ScrollTrigger.create({ trigger: '.gw', start: 'top 60%', once: true, onEnter: () => renderCap(true) });
  gsap.from('.score__n', { textContent: 0, duration: 1.2, snap: { textContent: .1 }, ease: 'power2.out', scrollTrigger: { trigger: '.reviews', start: 'top 75%' }, onUpdate() { const e = $('.score__n'); e.textContent = (+e.textContent).toFixed(1); } });
}
if (document.readyState === 'complete') motion(); else addEventListener('load', motion);
})();
