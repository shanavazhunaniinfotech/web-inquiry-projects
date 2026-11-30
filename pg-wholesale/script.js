/* PG Wholesale — home page concept */
(() => {
'use strict';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const hasG = typeof window.gsap !== 'undefined';
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};

/* ---------------- Data ---------------- */
const IMG = 'https://cdn.shopify.com/s/files/1/0737/0480/0462/files/';
const STORE = 'https://pgohio.myshopify.com/collections/';

const ZONES = [
  { id: 'paper', code: 'A1', col: 0, row: 0, style: 'c-kraft', levels: [4, 4, 4], icon: 'roll', handle: 'paper-products',
    name: { en: 'Paper Products', es: 'Productos de papel' },
    desc: { en: 'Bath tissue, kitchen towels and facial tissue from Magnolia — by the case, for restrooms, kitchens and front counters.',
            es: 'Papel higiénico, toallas de cocina y pañuelos faciales Magnolia — por caja, para baños, cocinas y mostradores.' } },
  { id: 'shopping', code: 'A2', col: 1, row: 0, style: 'c-kraft', tapeY: true, levels: [4, 3, 3], icon: 'bag', handle: 'plastic-shopping-bags-and-paper-bags',
    name: { en: 'Shopping Bags', es: 'Bolsas de compra' },
    desc: { en: 'Heavy-duty T-shirt bags, thank-you bags and kraft paper bags for busy checkout lines.',
            es: 'Bolsas camiseta reforzadas, bolsas “Thank You” y bolsas de papel kraft para cajas con mucho movimiento.' } },
  { id: 'shipping', code: 'A3', col: 2, row: 0, style: 'c-light', levels: [4, 4, 2], icon: 'box', handle: 'shipping-supplies',
    name: { en: 'Shipping Supplies', es: 'Suministros de envío' },
    desc: { en: 'Poly mailers, packing tape and corrugated boxes to keep your packing table moving.',
            es: 'Sobres de polietileno, cinta de embalaje y cajas corrugadas para que su mesa de empaque no pare.' } },
  { id: 'thermal', code: 'B1', col: 0, row: 1, style: 'c-white', tapeY: true, levels: [4, 4, 3], icon: 'thermal', handle: 'thermal-paper',
    name: { en: 'Thermal Paper', es: 'Papel térmico' },
    desc: { en: 'POS and card-terminal receipt rolls in the sizes your registers actually use.',
            es: 'Rollos para POS y terminales de tarjeta en los tamaños que usan sus cajas.' } },
  { id: 'trash', code: 'B2', col: 1, row: 1, style: 'c-dark', levels: [4, 3, 2], icon: 'trash', handle: 'trash-bags',
    name: { en: 'Trash Bags', es: 'Bolsas de basura' },
    desc: { en: 'Can liners and contractor bags, rated by gallon and mil thickness.',
            es: 'Bolsas para bote y de contratista, clasificadas por galones y espesor (mil).' } },
  { id: 'clear', code: 'B3', col: 2, row: 1, style: 'c-clear', levels: [4, 4, 4], icon: 'clear', handle: 'clear-bags',
    name: { en: 'Clear Bags', es: 'Bolsas transparentes' },
    desc: { en: 'Food-safe clear gusseted bags — a thousand to a case.',
            es: 'Bolsas transparentes con fuelle, aptas para alimentos — mil por caja.' } }
];

const PRODUCTS = [
  { id: 'bt96', zone: 'paper', sku: 'PG-PP-096', pack: 96, unit: 'rolls', price: 44.00, img: 'MagnoliaBathTissueWholesaleDisplay.png', icon: 'roll',
    name: { en: 'Magnolia Bath Tissue — 96 rolls', es: 'Papel higiénico Magnolia — 96 rollos' } },
  { id: 'bt48', zone: 'paper', sku: 'PG-PP-048', pack: 48, unit: 'rolls', price: 19.20, img: 'MagnoliaBathTissue.png', icon: 'roll',
    name: { en: 'Bath Tissue — double roll', es: 'Papel higiénico — rollo doble' } },
  { id: 'krt', zone: 'paper', sku: 'PG-PP-KRT', pack: 30, unit: 'rolls', price: 29.40, img: 'MagnoliaPaperTowels.png', icon: 'roll',
    name: { en: 'Kitchen Roll Towel', es: 'Toalla de cocina en rollo' } },
  { id: 'fac', zone: 'paper', sku: 'PG-PP-FAC', pack: 30, unit: 'boxes', price: 24.00, img: 'MagnoliaFacialTissueWholesaleAdvertisement.png', icon: 'box',
    name: { en: 'Magnolia Facial Tissue', es: 'Pañuelos faciales Magnolia' } },
  { id: 'blk', zone: 'shopping', sku: 'PG-SB-BLK', pack: 500, unit: 'bags', price: 21.00, icon: 'bag',
    name: { en: 'Black Heavy Shopping Bags', es: 'Bolsas negras reforzadas' } },
  { id: 'wht', zone: 'shopping', sku: 'PG-SB-WHT', pack: 500, unit: 'bags', price: 21.00, icon: 'bag',
    name: { en: 'White Heavy Shopping Bags', es: 'Bolsas blancas reforzadas' } },
  { id: 'thx', zone: 'shopping', sku: 'PG-SB-THX', pack: 1000, unit: 'bags', price: 18.50, img: 'ColorfulT-ShirtShoppingBagsandWholesaleBox.png', icon: 'bag',
    name: { en: 'Thank You Shopping Bags', es: 'Bolsas “Thank You”' } },
  { id: 'pbag', zone: 'shopping', sku: 'PG-SB-KR8', pack: 500, unit: 'bags', price: 32.00, icon: 'bag',
    name: { en: 'Kraft Paper Bags #8', es: 'Bolsas de papel kraft #8' } },
  { id: 'pm', zone: 'shipping', sku: 'PG-SH-PM1', pack: 500, unit: 'mailers', price: 38.00, icon: 'mailer',
    name: { en: 'Poly Mailers 10×13', es: 'Sobres de polietileno 10×13' } },
  { id: 'tape', zone: 'shipping', sku: 'PG-SH-TP2', pack: 36, unit: 'rolls', price: 54.00, icon: 'tape',
    name: { en: 'Packing Tape 2" × 110 yd', es: 'Cinta de embalaje 2" × 110 yd' } },
  { id: 'cbox', zone: 'shipping', sku: 'PG-SH-B12', pack: 25, unit: 'boxes', price: 32.00, icon: 'box',
    name: { en: 'Corrugated Boxes 12×12×12', es: 'Cajas corrugadas 12×12×12' } },
  { id: 't318', zone: 'thermal', sku: 'PG-TH-318', pack: 50, unit: 'rolls', price: 42.00, icon: 'thermal',
    name: { en: 'Thermal Rolls 3⅛" × 230\'', es: 'Rollos térmicos 3⅛" × 230\'' } },
  { id: 't214', zone: 'thermal', sku: 'PG-TH-214', pack: 50, unit: 'rolls', price: 28.00, icon: 'thermal',
    name: { en: 'Thermal Rolls 2¼" × 50\'', es: 'Rollos térmicos 2¼" × 50\'' } },
  { id: 'tb33', zone: 'trash', sku: 'PG-TB-033', pack: 100, unit: 'bags', price: 34.00, icon: 'trash',
    name: { en: 'Trash Bags 33 gal · 1.5 mil', es: 'Bolsas de basura 33 gal · 1.5 mil' } },
  { id: 'tb55', zone: 'trash', sku: 'PG-TB-055', pack: 50, unit: 'bags', price: 39.00, icon: 'trash',
    name: { en: 'Contractor Bags 55 gal · 3 mil', es: 'Bolsas de contratista 55 gal · 3 mil' } },
  { id: 'cb2', zone: 'clear', sku: 'PG-CB-200', pack: 1000, unit: 'bags', price: 35.00, icon: 'clear',
    name: { en: 'Clear Bags 8×4×18 · 2 mil', es: 'Bolsas transparentes 8×4×18 · 2 mil' } },
  { id: 'cb12', zone: 'clear', sku: 'PG-CB-120', pack: 1000, unit: 'bags', price: 26.00, icon: 'clear',
    name: { en: 'Clear Bags 8×4×18 · 1.2 mil', es: 'Bolsas transparentes 8×4×18 · 1.2 mil' } }
];
const PBY = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
const ZBY = Object.fromEntries(ZONES.map(z => [z.id, z]));
const UPSELL = {
  paper: ['krt', 'fac', 'tb33', 'bt96'], shopping: ['t318', 'thx', 'cb2', 'tb33'], shipping: ['tape', 'pm', 'cbox', 'cb2'],
  thermal: ['t214', 'blk', 'fac'], trash: ['tb55', 'tb33', 'bt96'], clear: ['cb12', 'cb2', 'tape']
};
const TIERS = [{ min: 1, off: 0 }, { min: 10, off: 0.06 }, { min: 50, off: 0.12 }];
const PALLET = 50, FREE_DEL = 250;

/* ---------------- i18n ---------------- */
const ES = {
  skip: 'Saltar al contenido',
  util1: 'Despacho el mismo día en pedidos antes de las 2PM ET', util2: 'Crédito Net-30 para cuentas aprobadas', util3: 'We speak English', util4: 'Llamar a ventas',
  logoSub: 'Papel · Bolsas · Suministros', nav1: 'Colecciones', nav2: 'Precios al mayor', nav3: 'Pedido rápido', nav4: 'Abrir una cuenta', order: 'Pedido',
  heroEye: 'Plano de piso · Distribución en Ohio',
  heroH: 'Suministros al mayor, <span class="hl">apilados</span> y enviados.',
  heroP: 'Papel, bolsas, suministros de envío y térmicos por caja — con precios para negocios que piden cada semana. Pase el cursor por una zona para inspeccionarla y haga clic para abrir su ficha.',
  heroC1: 'Empezar pedido rápido', heroC2: 'Cotizar pedido al mayor',
  mfHead: 'Manifiesto', mfZones: 'zonas cargadas', mfCases: 'Cajas en piso', hint: 'Desplácese para cargar el piso',
  zEye: 'Seis colecciones, un muelle', zH: 'Compre por zona.',
  zP: 'Cada colección está en inventario por caja y lista para enviar. El tamaño de caja y el pedido mínimo están en cada ficha — sin adivinar, sin llamadas.',
  pEye: 'Niveles de pedido al mayor', pH: 'Más cajas, menor precio por caja.',
  eH: 'Estimador de cantidad y precio', eProd: 'Producto', eUnit: 'Pedir por', eCases: 'Cajas', ePallets: 'Tarimas', eQty: 'Cantidad',
  eTier: 'Nivel', eUnits: 'Unidades totales', ePer: 'Precio / caja', eSave: 'Usted ahorra', eSub: 'Subtotal estimado', eAdd: 'Agregar al pedido', eQuote: 'Pedir cotización',
  t1: 'Caja', cs: 'cajas', t1p: 'Precio de lista. Combine cualquier producto, sin cuenta.',
  t2: 'Mayoreo', t2p: 'Descuento automático en todo su pedido.',
  t3: 'Tarima', t3p: 'Precio por tarima completa y entrega programada al muelle.',
  lH: 'English o Español — todo su escritorio de pedidos.', lP: 'Cambie cada etiqueta, nota de precio y ficha con un toque.',
  s1: 'Pedido mínimo para entrega', s2: 'Bolsas por caja de bolsas transparentes',
  nH: 'Crédito Net-30', nP: 'Los negocios aprobados piden hoy y pagan con factura.', nL: 'Solicitar →',
  qEye: 'Hecho para pedidos repetidos', qH: 'Hoja de pedido rápido.',
  qP: 'Escriba cantidades y agregue. O recargue su último pedido con un clic — como realmente funcionan las compras.',
  qRe: 'Repetir último pedido', qc1: 'Producto', qc2: 'Empaque', qc3: '$/caja', qc4: 'Cajas', qc5: 'Línea', qSel: 'Seleccionado', qAdd: 'Agregar selección al pedido',
  hEye: 'Del muelle a su puerta', hH: 'Rápido y predecible, siempre.',
  h1: 'Pida en línea o por teléfono', h1p: 'Hoja de pedido rápido, listas guardadas y número de PO en cada pedido.',
  h2: 'Preparado el mismo día', h2p: 'Los pedidos recibidos antes de las <b>2</b>PM ET salen hoy del muelle.',
  h3: 'Entregado o enviado', h3p: 'Entrega local en pedidos de más de <b>$250</b>, flete a cualquier otro lugar.',
  who: 'Abastecemos a', w1: 'Tiendas de conveniencia', w2: 'Restaurantes y delis', w3: 'Boutiques', w4: 'Oficinas', w5: 'Equipos de limpieza', w6: 'Tiendas en línea',
  fEye: 'Antes de pedir', fH: 'Respuestas claras.',
  f1: '¿Necesito una cuenta de negocio para pedir?', f1a: 'No. Cualquiera puede pedir por caja. Una cuenta gratuita de negocio activa listas para repetir, números de PO y crédito Net-30.',
  f2: '¿Puedo combinar productos para alcanzar un nivel?', f2a: 'Sí. Los niveles cuentan cada caja de su pedido, en las seis colecciones.',
  f3: '¿De qué tamaño es una tarima?', f3a: 'Unas 50 cajas, según el producto. Su estimado muestra cuántas tarimas llena su pedido.',
  f4: '¿Ofrecen bolsas impresas personalizadas?', f4a: 'Consulte a ventas — cotizamos impresiones personalizadas en bolsas de compra y bolsas “Thank You”.',
  aH: 'Abra una cuenta mayorista', aP: 'Aprobación normalmente en un día hábil.', a1: 'Nombre del negocio', a2: 'Correo', a3: 'Teléfono', a4: 'Tipo de negocio',
  a5: 'Quiero solicitar crédito Net-30', a6: 'Enviar solicitud', a7: 'Gracias — nuestro equipo de ventas le contactará en un día hábil.',
  ftP: 'Productos de papel, bolsas y suministros para negocios por caja. Con base en Ohio, envíos a todo el país.',
  ft1: 'Colecciones', ft2: 'Pedidos', ft3: 'Contacto', ft4: 'Lun–Vie · 8AM–5PM ET', ft5: 'Diseño conceptual — los precios son ilustrativos.', ft6: 'Escribir a ventas',
  cH: 'Su pedido'
};
const T = {
  en: {
    rolls: 'rolls', boxes: 'boxes', bags: 'bags', mailers: 'mailers', perCase: '/ case', case: 'case', cases: 'cases', add: '+ Case',
    skus: 'SKUs', size: 'Case size', min: 'Min. order', one: '1 case', openTip: 'Click to open spec sheet', from: 'From',
    queued: 'Queued', loading: 'Loading', loaded: 'Loaded',
    inZone: 'In this zone', priceIt: 'Price this in bulk', viewAll: 'Open full collection ↗', openSheet: 'Open spec sheet →',
    tiers: ['Case', 'Bulk', 'Pallet'], uCase: '(cases)', uPal: '(pallets)', pallets: 'pallets', all: 'All',
    tier0: 'Add <b>{n} more {c}</b> to unlock Bulk pricing (−6%).', tier1: 'Bulk pricing unlocked ✓ <b>{n} more {c}</b> to Pallet pricing (−12%).',
    tier2: '<b>Pallet pricing unlocked ✓</b> Best case price applied.', tierE: 'Tiers count every case in your order — mix any products.',
    delOk: 'Free local delivery unlocked', delAway: '{x} away from free local delivery',
    emptyH: 'Your floor is empty', emptyP: 'Start with a best-seller:', upH: 'Often added with this order', swipe: 'Swipe →',
    po: 'PO number (optional)', saveList: 'Save as reorder list', sub: 'Subtotal (list)', save: 'Tier savings', del: 'Delivery', free: 'Free', atCo: 'At checkout',
    total: 'Est. total', checkout: 'Secure checkout', n30: 'Net-30 available', sameDay: 'Ships same day', remove: 'Remove',
    added: '{n} × {name} added to order', savedL: 'Saved as your reorder list', reloaded: 'Last order loaded into the pad', demoCo: 'Concept demo — checkout connects to the Shopify store',
    enter: 'Enter a quantity first', formErr: 'Please add a business name and a valid email',
    tape: 'PG WHOLESALE ▲ BULK ORDER ▲ THIS SIDE UP ▲ HANDLE WITH CARE ▲ '
  },
  es: {
    rolls: 'rollos', boxes: 'cajas', bags: 'bolsas', mailers: 'sobres', perCase: '/ caja', case: 'caja', cases: 'cajas', add: '+ Caja',
    skus: 'SKUs', size: 'Tamaño de caja', min: 'Pedido mín.', one: '1 caja', openTip: 'Clic para abrir la ficha', from: 'Desde',
    queued: 'En cola', loading: 'Cargando', loaded: 'Cargado',
    inZone: 'En esta zona', priceIt: 'Cotizar al mayor', viewAll: 'Ver colección completa ↗', openSheet: 'Ver ficha →',
    tiers: ['Caja', 'Mayoreo', 'Tarima'], uCase: '(cajas)', uPal: '(tarimas)', pallets: 'tarimas', all: 'Todo',
    tier0: 'Agregue <b>{n} {c} más</b> para precio Mayoreo (−6%).', tier1: 'Precio Mayoreo activado ✓ <b>{n} {c} más</b> para precio Tarima (−12%).',
    tier2: '<b>Precio Tarima activado ✓</b> Mejor precio por caja aplicado.', tierE: 'Los niveles cuentan cada caja del pedido — combine productos.',
    delOk: 'Entrega local gratis activada', delAway: 'Le faltan {x} para entrega local gratis',
    emptyH: 'Su piso está vacío', emptyP: 'Empiece con un favorito:', upH: 'Suelen agregarse con este pedido', swipe: 'Deslice →',
    po: 'Número de PO (opcional)', saveList: 'Guardar para repetir', sub: 'Subtotal (lista)', save: 'Ahorro por nivel', del: 'Entrega', free: 'Gratis', atCo: 'Al pagar',
    total: 'Total est.', checkout: 'Pago seguro', n30: 'Net-30 disponible', sameDay: 'Envío el mismo día', remove: 'Quitar',
    added: '{n} × {name} agregado al pedido', savedL: 'Guardado como lista para repetir', reloaded: 'Último pedido cargado en la hoja', demoCo: 'Demo conceptual — el pago se conecta con la tienda Shopify',
    enter: 'Primero ingrese una cantidad', formErr: 'Agregue el nombre del negocio y un correo válido',
    tape: 'PG WHOLESALE ▲ PEDIDO AL MAYOR ▲ ESTE LADO ARRIBA ▲ FRÁGIL ▲ '
  }
};
let lang = store.get('pg_lang', 'en');
if (lang !== 'en' && lang !== 'es') lang = 'en';
const t = (k, vars) => {
  let s = (T[lang] && T[lang][k]) ?? T.en[k] ?? k;
  if (vars) Object.keys(vars).forEach(v => { s = s.replace('{' + v + '}', vars[v]); });
  return s;
};
const L = o => o[lang] || o.en;
const money = n => new Intl.NumberFormat(lang === 'es' ? 'es-US' : 'en-US', { style: 'currency', currency: 'USD' }).format(n);
const num = n => new Intl.NumberFormat(lang === 'es' ? 'es-US' : 'en-US').format(Math.round(n));
const tierOf = c => (c >= 50 ? 2 : c >= 10 ? 1 : 0);

/* ---------------- Icons ---------------- */
const ICON = {
  roll: '<ellipse cx="17" cy="24" rx="8" ry="14"/><path d="M17 10h15a8 14 0 0 1 0 28H17"/><ellipse cx="17" cy="24" rx="3" ry="5"/>',
  bag: '<path d="M10 17h28l-3 25H13z"/><path d="M18 17v-4a6 6 0 0 1 12 0v4"/><path d="M16 26h16" stroke="#E8B800" stroke-width="3"/>',
  box: '<path d="M8 16l16-8 16 8v18l-16 8-16-8z"/><path d="M8 16l16 8 16-8M24 24v18"/><path d="M16 12l16 8v6" stroke="#E8B800" stroke-width="3"/>',
  tape: '<circle cx="22" cy="24" r="14"/><circle cx="22" cy="24" r="6"/><path d="M36 24h8v8" stroke="#E8B800" stroke-width="3"/>',
  mailer: '<rect x="7" y="12" width="34" height="24" rx="2"/><path d="M7 18h34M30 29h7"/><path d="M12 29h12" stroke="#E8B800" stroke-width="3"/>',
  thermal: '<circle cx="15" cy="22" r="9"/><circle cx="15" cy="22" r="3"/><path d="M15 13h20v28l-3-2-3 2-3-2-3 2-3-2-3 2V31"/><path d="M26 21h5M26 26h5" stroke="#E8B800" stroke-width="2.5"/>',
  trash: '<path d="M14 15c-2 8-2 20 0 27h20c2-7 2-19 0-27z"/><path d="M14 15c4-4 6 0 10-4 4 4 6 0 10 4"/><path d="M19 24v10M29 24v10"/>',
  clear: '<rect x="13" y="6" width="22" height="36" rx="2" stroke-dasharray="3 2"/><path d="M13 13h22"/><path d="M18 22l6 6" stroke="#E8B800" stroke-width="2.5"/>'
};
const icon = k => `<svg viewBox="0 0 48 48" fill="none" stroke="#1F1F1D" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${ICON[k]}</svg>`;
const thumb = p => `<span class="thumb">${p.img ? `<img src="${IMG + p.img}&width=160" alt="" loading="lazy" width="64" height="64" onerror="this.style.display='none'">` : icon(p.icon)}</span>`;
/* Shopify CDN accepts ?v= & width; build URL safely */
PRODUCTS.forEach(p => { if (p.img) p.img = p.img + '?'; });

/* ---------------- Isometric helpers ---------------- */
const C = 0.866, S = 0.5;
const P = (x, y, z) => [(x - y) * C, (x + y) * S - z];
const pts = a => a.map(p => P(...p).map(n => n.toFixed(1)).join(',')).join(' ');
const poly = (a, cls, extra = '') => `<polygon class="${cls}" points="${pts(a)}" ${extra}/>`;
const line = (a, b, cls) => { const p = P(...a), q = P(...b); return `<line class="${cls}" x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}"/>`; };

function boxSVG(x, y, z, w, d, h, style, opt = {}) {
  const top = [[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]];
  const fl = [[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]];
  const fr = [[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]];
  const m = x + w / 2, tw = Math.max(3, w * 0.07);
  const tapeTop = [[m - tw, y, z + h], [m + tw, y, z + h], [m + tw, y + d, z + h], [m - tw, y + d, z + h]];
  const tapeF = [[m - tw, y + d, z + h], [m + tw, y + d, z + h], [m + tw, y + d, z + h * 0.6], [m - tw, y + d, z + h * 0.6]];
  const lb = [[x + w, y + d * 0.2, z + h * 0.25], [x + w, y + d * 0.55, z + h * 0.25], [x + w, y + d * 0.55, z + h * 0.6], [x + w, y + d * 0.2, z + h * 0.6]];
  const tc = 'tp' + (opt.tapeY ? ' yt' : '');
  return `<g class="${opt.cls || 'carton'} ${style}">` +
    poly(fl, 'face fl') + poly(fr, 'face fr') + poly(top, 'face ft') +
    poly(tapeTop, tc) + poly(tapeF, tc) +
    (opt.label !== false ? poly(lb, 'lbl') + line([x + w, y + d * 0.26, z + h * 0.48], [x + w, y + d * 0.49, z + h * 0.48], 'lbl-l') : '') +
    `</g>`;
}

/* ---------------- Warehouse ---------------- */
const wh = $('#wh');
const ZW = 130, GAP = 30, H = 124, CW = 52, CH = 36;
const SLOTS = [[10, 10], [66, 10], [10, 66], [66, 66]];
const zoneCartons = [];

function buildWarehouse() {
  let base = '';
  // floor slab + grid
  const fx0 = -30, fy0 = -30, fx1 = 480, fy1 = 320;
  base += poly([[fx0, fy0, 0], [fx1, fy0, 0], [fx1, fy1, 0], [fx0, fy1, 0]], 'floor-base');
  base += poly([[fx0, fy1, 0], [fx1, fy1, 0], [fx1, fy1, -12], [fx0, fy1, -12]], 'floor-base');
  base += poly([[fx1, fy0, 0], [fx1, fy1, 0], [fx1, fy1, -12], [fx1, fy0, -12]], 'floor-base');
  for (let x = fx0 + 40; x < fx1; x += 40) base += line([x, fy0, 0], [x, fy1, 0], 'floor-grid-l');
  for (let y = fy0 + 40; y < fy1; y += 40) base += line([fx0, y, 0], [fx1, y, 0], 'floor-grid-l');
  // dock marking
  for (let i = 0; i < 6; i++) base += poly([[180 + i * 22, 296, 0], [192 + i * 22, 296, 0], [186 + i * 22, 318, 0], [174 + i * 22, 318, 0]], 'dock-y');
  const dk = P(250, 336, 0);
  base += `<text class="dim-t" x="${dk[0]}" y="${dk[1] + 14}" text-anchor="middle">DOCK 01 ▸</text>`;
  // dimension lines
  const d1 = P(0, -55, 0), d2 = P(450, -55, 0);
  base += `<path class="dim" d="M${d1} L${d2}"/>` + line([0, -45, 0], [0, -65, 0], 'dim') + line([450, -45, 0], [450, -65, 0], 'dim');
  const dm = P(225, -70, 0);
  base += `<text class="dim-t" x="${dm[0]}" y="${dm[1]}" text-anchor="middle" transform="rotate(30 ${dm[0]} ${dm[1]})">48'-0"</text>`;
  const e1 = P(-55, 0, 0), e2 = P(-55, 290, 0);
  base += `<path class="dim" d="M${e1} L${e2}"/>` + line([-45, 0, 0], [-65, 0, 0], 'dim') + line([-45, 290, 0], [-65, 290, 0], 'dim');
  const em = P(-70, 145, 0);
  base += `<text class="dim-t" x="${em[0]}" y="${em[1]}" text-anchor="middle" transform="rotate(-30 ${em[0]} ${em[1]})">32'-0"</text>`;
  // north arrow
  base += `<g transform="translate(400,-150)"><circle r="18" class="dim"/><path d="M0 -14 L6 6 L0 2 L-6 6Z" fill="#1F1F1D"/><text class="dim-t" y="34" text-anchor="middle">N</text></g>`;

  const order = [...ZONES].sort((a, b) => (a.col + a.row) - (b.col + b.row) || a.row - b.row);
  let zonesHTML = '', signs = '', hits = '';
  order.forEach(z => {
    const ox = z.col * (ZW + GAP), oy = z.row * (ZW + GAP);
    const U = (a, b, c) => [ox + a, oy + b, c];
    let g = `<g class="zone" data-z="${z.id}">`;
    g += poly([U(0, 0, 0), U(ZW, 0, 0), U(ZW, ZW, 0), U(0, ZW, 0)], 'plate');
    const zc = P(...U(ZW / 2, ZW + 10, 0));
    g += `<text class="dim-t" x="${zc[0] - 52}" y="${zc[1] + 4}" transform="rotate(-30 ${zc[0] - 52} ${zc[1] + 4})" opacity=".6">${z.code}</text>`;
    g += `<g class="zcart">`;
    // back uprights + back beams
    [[4, 4], [126, 4], [4, 126]].forEach(([a, b]) => { g += line(U(a, b, 0), U(a, b, H), 'rack'); });
    g += line(U(4, 4, H), U(126, 4, H), 'rack') + line(U(4, 4, H), U(4, 126, H), 'rack');
    z.levels.forEach((n, li) => {
      const zz = li * 42;
      if (li > 0) g += poly([U(4, 4, zz - 2), U(126, 4, zz - 2), U(126, 126, zz - 2), U(4, 126, zz - 2)], 'deck');
      SLOTS.slice(0, n).forEach(([sx, sy]) => {
        g += boxSVG(ox + sx, oy + sy, zz, CW, CW, CH, z.style, { tapeY: z.tapeY });
      });
    });
    g += line(U(126, 126, 0), U(126, 126, H), 'rack');
    g += line(U(126, 4, H), U(126, 126, H), 'rack') + line(U(4, 126, H), U(126, 126, H), 'rack');
    g += `</g></g>`;
    zonesHTML += g;

    signs += signSVG(z, U);
    // hit area (hexagon silhouette)
    hits += `<polygon class="hit" data-z="${z.id}" tabindex="0" role="button" aria-label="${z.code} ${L(z.name)}" points="${pts([U(0, 0, H + 30), U(ZW, 0, H + 30), U(ZW, 0, 0), U(ZW, ZW, 0), U(0, ZW, 0), U(0, ZW, H + 30)])}"/>`;
  });
  wh.innerHTML = `<g>${base}</g><g>${zonesHTML}</g><g>${signs}</g><g>${hits}</g>`;
  ZONES.forEach((z, i) => { zoneCartons[i] = $$(`.zone[data-z="${z.id}"] .carton`, wh); });
}

function signSVG(z, U) {
  const nm = L(z.name), w = 50 + nm.length * 6.9;
  const s0 = P(...U(65, 65, H)), s1 = P(...U(65, 65, H + 26)), x0 = s1[0] - w / 2;
  return `<g class="sign" data-z="${z.id}"><line x1="${s0[0]}" y1="${s0[1]}" x2="${s1[0]}" y2="${s1[1]}"/>
      <rect x="${x0}" y="${s1[1] - 24}" width="${w}" height="24" rx="3"/>
      <text class="sc" x="${x0 + 8}" y="${s1[1] - 7}">${z.code}</text>
      <text class="sn" x="${x0 + 34}" y="${s1[1] - 8}">${nm}</text>
      <circle class="ok" cx="${x0 + w}" cy="${s1[1] - 24}" r="7"/><path class="ok" d="M${x0 + w - 3.5} ${s1[1] - 24} l2.5 2.5 l4.5 -5" stroke="#1F1F1D" stroke-width="1.6" fill="none"/></g>`;
}
function renderSigns() {
  const layer = wh.children[2]; if (!layer) return;
  const order = [...ZONES].sort((a, b) => (a.col + a.row) - (b.col + b.row) || a.row - b.row);
  layer.innerHTML = order.map(z => { const ox = z.col * (ZW + GAP), oy = z.row * (ZW + GAP); return signSVG(z, (a, b, c) => [ox + a, oy + b, c]); }).join('');
  hud(lastP, true);
}

/* ---------------- Manifest / HUD ---------------- */
const mfList = $('#manifest');
function renderManifest() {
  mfList.innerHTML = ZONES.map(z => `<li><button type="button" class="mf-row" data-z="${z.id}">
    <b>${z.code}</b><span>${L(z.name)}</span><span class="mf-bar"><i></i></span><span class="mf-st">${t('queued')}</span></button></li>`).join('');
  hud(lastP, true);
}
let lastP = 0;
const loadedState = ZONES.map(() => false);
function hud(p, silent) {
  lastP = p;
  let cases = 0, done = 0;
  const rows = $$('.mf-row', mfList);
  ZONES.forEach((z, i) => {
    const local = Math.max(0, Math.min(1, (p * 6 - i) / 0.92));
    const n = zoneCartons[i] ? zoneCartons[i].length : 12;
    cases += Math.round(local * n * 6); // ~6 cases per carton-stack unit on the drawing
    const isDone = local >= 0.999;
    if (isDone) done++;
    const r = rows[i];
    if (r) {
      r.querySelector('i').style.width = (local * 100) + '%';
      r.querySelector('.mf-st').textContent = isDone ? t('loaded') + ' ✓' : local > 0 ? t('loading') : t('queued');
      r.classList.toggle('done', isDone);
    }
    const zg = $(`.zone[data-z="${z.id}"]`, wh), sg = $(`.sign[data-z="${z.id}"]`, wh);
    if (zg) zg.classList.toggle('loaded', isDone);
    if (sg) sg.classList.toggle('loaded', isDone);
    if (isDone && !loadedState[i] && !silent) thud(zg);
    loadedState[i] = isDone;
  });
  $('#casesCount').textContent = String(cases).padStart(3, '0');
  $('#zonesCount').textContent = done;
  const hint = $('#scrollHint');
  if (hint) hint.style.opacity = p > 0.02 ? 0 : 1;
}
function thud(zg) {
  if (!hasG || reduced || !zg) return;
  zg.classList.add('flash');
  setTimeout(() => zg.classList.remove('flash'), 380);
  gsap.fromTo('#wh', { y: 0 }, { y: 3, duration: 0.05, yoyo: true, repeat: 3, ease: 'power1.inOut', clearProps: 'transform' });
}

/* hover + tooltip */
const tip = $('#tip'), stage = $('#stage');
let hoverId = null;
function setHover(id) {
  hoverId = id;
  $$('.zone,.sign', wh).forEach(g => g.classList.toggle('is-hover', g.dataset.z === id));
  $$('.mf-row', mfList).forEach(r => r.classList.toggle('is-hover', r.dataset.z === id));
}
function tipHTML(z) {
  const ps = PRODUCTS.filter(p => p.zone === z.id);
  const packs = ps.map(p => p.pack);
  return `<span class="tag tag-y">${z.code}</span><b>${L(z.name)}</b>
    <dl><dt>${t('skus')}</dt><dd>${ps.length}</dd><dt>${t('size')}</dt><dd>${num(Math.min(...packs))}–${num(Math.max(...packs))}</dd>
    <dt>${t('from')}</dt><dd>${money(Math.min(...ps.map(p => p.price)))} ${t('perCase')}</dd><dt>${t('min')}</dt><dd>${t('one')}</dd></dl><em>${t('openTip')}</em>`;
}
function bindWarehouse() {
  wh.addEventListener('pointerover', e => {
    const h = e.target.closest('.hit'); if (!h) return;
    setHover(h.dataset.z);
    tip.innerHTML = tipHTML(ZBY[h.dataset.z]); tip.hidden = false;
  });
  wh.addEventListener('pointerout', e => {
    if (e.target.closest('.hit') && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('.hit'))) { setHover(null); tip.hidden = true; }
  });
  stage.addEventListener('pointermove', e => {
    if (tip.hidden) return;
    const r = stage.getBoundingClientRect();
    let x = e.clientX - r.left, y = e.clientY - r.top;
    x = Math.max(120, Math.min(r.width - 120, x));
    tip.style.left = x + 'px'; tip.style.top = Math.max(170, y) + 'px';
  });
  wh.addEventListener('click', e => { const h = e.target.closest('.hit'); if (h) openZone(h.dataset.z, h); });
  wh.addEventListener('keydown', e => { const h = e.target.closest('.hit'); if (h && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openZone(h.dataset.z, h); } });
  wh.addEventListener('focusin', e => { const h = e.target.closest('.hit'); if (h) setHover(h.dataset.z); });
  wh.addEventListener('focusout', () => setHover(null));
  mfList.addEventListener('pointerover', e => { const r = e.target.closest('.mf-row'); if (r) setHover(r.dataset.z); });
  mfList.addEventListener('pointerleave', () => setHover(null));
  mfList.addEventListener('click', e => { const r = e.target.closest('.mf-row'); if (r) openZone(r.dataset.z, r); });
}

/* ---------------- Mini stacks (cards & panel) ---------------- */
function miniStack(z) {
  let s = boxSVG(-8, -8, -10, 100, 100, 8, 'c-light', { label: false, cls: 'pal' });
  const lv = [[[0, 0], [46, 0], [0, 46], [46, 46]], [[0, 0], [46, 0], [0, 46]], [[0, 0]]];
  lv.forEach((slots, i) => slots.forEach(([x, y]) => { s += boxSVG(x, y, i * 34, 42, 42, 32, z.style, { tapeY: z.tapeY }); }));
  return `<svg viewBox="-100 -120 200 200" aria-hidden="true"><g>${s}</g></svg>`;
}

/* ---------------- Zone cards ---------------- */
function renderZoneCards() {
  $('#zoneCards').innerHTML = ZONES.map(z => {
    const ps = PRODUCTS.filter(p => p.zone === z.id);
    const maxPack = Math.max(...ps.map(p => p.pack));
    const minPrice = Math.min(...ps.map(p => p.price));
    return `<a href="#zones" class="zcard flip" data-z="${z.id}">
      <span class="zc-top"><span class="tag">${z.code}</span><span class="mono-s">${t('openSheet')}</span></span>
      <span class="zc-art">${miniStack(z)}</span>
      <h3>${L(z.name)}</h3>
      <p>${L(z.desc)}</p>
      <span class="zc-spec">
        <span><b class="cu" data-to="${ps.length}">${ps.length}</b>${t('skus')}</span>
        <span><b>≤<span class="cu" data-to="${maxPack}">${num(maxPack)}</span></b>${t('size')}</span>
        <span><b>${money(minPrice).replace(/\.00$/, '')}</b>${t('from')}</span>
      </span>
    </a>`;
  }).join('');
}
$('#zoneCards').addEventListener('click', e => { const c = e.target.closest('.zcard'); if (c) { e.preventDefault(); openZone(c.dataset.z, c); } });

/* ---------------- Zone panel ---------------- */
const zp = $('#zp'), scrim = $('#scrim');
let lastFocus = null, openZoneId = null;
function zoneHTML(z) {
  const ps = PRODUCTS.filter(p => p.zone === z.id);
  const packs = ps.map(p => p.pack);
  return `<div class="zp-top"><span class="tag tag-d">SPEC SHEET · ${z.code}</span><button type="button" class="x" data-close aria-label="Close">×</button></div>
    <div class="zp-art"><span class="code">${z.code}</span>${miniStack(z)}</div>
    <h2 id="zpTitle">${L(z.name)}</h2><p class="zp-d">${L(z.desc)}</p>
    <div class="zp-spec"><div><b class="zcu" data-to="${ps.length}">0</b>${t('skus')}</div><div><b><span class="zcu" data-to="${Math.min(...packs)}">0</span>–<span class="zcu" data-to="${Math.max(...packs)}">0</span></b>${t('size')}</div><div><b class="zcu" data-to="1">0</b>${t('min')}</div></div>
    <h4>${t('inZone')}</h4>
    ${ps.map(p => `<div class="prow">${thumb(p)}<div><p class="pn">${L(p.name)}</p><p class="pm">${p.sku} · ${num(p.pack)} ${t(p.unit)} ${t('perCase')}</p><p class="pp">${money(p.price)} <small class="mono-s">${t('perCase')}</small></p></div><button type="button" class="addc" data-add="${p.id}">${t('add')}</button></div>`).join('')}
    <div class="est-act" style="margin-top:18px"><button type="button" class="btn btn-y" data-price="${ps[0].id}">${t('priceIt')}</button></div>
    <a class="zp-link" href="${STORE + z.handle}" target="_blank" rel="noopener">${t('viewAll')}</a>`;
}
function openZone(id, from) {
  const z = ZBY[id]; if (!z) return;
  closeCart(true);
  lastFocus = from || document.activeElement; openZoneId = id;
  $('#zpIn').innerHTML = zoneHTML(z);
  zp.classList.add('on'); zp.setAttribute('aria-hidden', 'false');
  showScrim();
  setTimeout(() => $('[data-close]', zp).focus({ preventScroll: true }), 60);
  $$('.zcu', zp).forEach((el, i) => countTo(el, +el.dataset.to, 0.9, 0.25 + i * 0.08));
  if (hasG && !reduced) gsap.from($$('.prow', zp), { x: -30, opacity: 0, duration: 0.5, stagger: 0.06, delay: 0.2, ease: 'power3.out' });
}
function closeZone() {
  if (!zp.classList.contains('on')) return;
  zp.classList.remove('on'); zp.setAttribute('aria-hidden', 'true'); openZoneId = null;
  if (!cartEl.classList.contains('on')) hideScrim();
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}
zp.addEventListener('click', e => {
  if (e.target.closest('[data-close]')) closeZone();
  const a = e.target.closest('[data-add]'); if (a) { addToCart(a.dataset.add, 1, a); }
  const pr = e.target.closest('[data-price]');
  if (pr) { closeZone(); est.prod = pr.dataset.price; $('#estProd').value = est.prod; updateEst(); $('#estimator').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' }); }
});
function showScrim() { scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add('on')); document.body.style.overflow = 'hidden'; }
function hideScrim() { scrim.classList.remove('on'); setTimeout(() => { if (!scrim.classList.contains('on')) scrim.hidden = true; }, 350); document.body.style.overflow = ''; }
scrim.addEventListener('click', () => { closeZone(); closeCart(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeZone(); closeCart(); } });

/* ---------------- Count-up ---------------- */
function countTo(el, to, dur = 1.4, delay = 0) {
  const pre = el.dataset.pre || '', suf = el.dataset.suf || '';
  if (!hasG || reduced) { el.textContent = pre + num(to) + suf; return; }
  const o = { v: 0 };
  gsap.to(o, { v: to, duration: dur, delay, ease: 'power2.out', onUpdate: () => { el.textContent = pre + num(o.v) + suf; } });
}
function bindCounts(root = document) {
  $$('.cu', root).forEach(el => {
    if (el.dataset.bound) return; el.dataset.bound = 1;
    if (!hasG || reduced || !window.ScrollTrigger) { countTo(el, +el.dataset.to); return; }
    el.textContent = (el.dataset.pre || '') + '0';
    ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => { countTo(el, +el.dataset.to); el.dataset.done = 1; } });
  });
}

/* ---------------- Conveyor ---------------- */
const belt = $('#beltTrack');
let beltTween = null;
function renderBelt() {
  const one = PRODUCTS.map((p, i) => `<span class="parcel${i % 3 === 1 ? ' alt' : ''}"><i>${p.sku} · ${num(p.pack)} ${t(p.unit)}</i><b>${L(p.name)}</b></span>`).join('');
  belt.innerHTML = one + one;
}

/* ---------------- Tape ---------------- */
function renderTape() { $$('.tape-txt').forEach(s => { s.textContent = t('tape').repeat(10); }); }

/* ---------------- Estimator ---------------- */
const est = { prod: 'bt96', unit: 'case', qty: 12 };
function renderEstSelect() {
  $('#estProd').innerHTML = ZONES.map(z => `<optgroup label="${z.code} · ${L(z.name)}">${PRODUCTS.filter(p => p.zone === z.id).map(p => `<option value="${p.id}">${L(p.name)} — ${money(p.price)}</option>`).join('')}</optgroup>`).join('');
  $('#estProd').value = est.prod;
}
function buildPallet() {
  let s = boxSVG(-56, -56, -12, 112, 112, 10, 'c-light', { label: false, cls: 'pal' });
  // slat lines on pallet front
  for (let i = 0; i < 4; i++) { s += line([-56 + i * 37, 56, -12], [-56 + i * 37, 56, -2], 'lbl-l'); }
  for (let lvl = 0; lvl < 2; lvl++) {
    const cells = [];
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) cells.push([i, j]);
    cells.sort((a, b) => (a[0] + a[1]) - (b[0] + b[1]) || a[1] - b[1]);
    cells.forEach(([i, j]) => { s += boxSVG(-55 + i * 22.2, -55 + j * 22.2, lvl * 22, 20.5, 20.5, 21, 'c-kraft', { label: false, cls: 'pb' }); });
  }
  s += `<text class="px" id="palX" x="70" y="-78" text-anchor="middle"></text>`;
  $('#pallet').innerHTML = s;
  $('#pallet').setAttribute('viewBox', '-112 -100 224 165');
}
let unitsTween = { v: 0 };
function updateEst() {
  const p = PBY[est.prod];
  const max = est.unit === 'pallet' ? 10 : 120;
  est.qty = Math.max(1, Math.min(est.unit === 'pallet' ? 99 : 9999, Math.round(est.qty) || 1));
  const cases = est.unit === 'pallet' ? est.qty * PALLET : est.qty;
  const ti = tierOf(cases), off = TIERS[ti].off;
  const per = p.price * (1 - off), sub = per * cases, save = p.price * cases - sub;
  const r = $('#estRange'); r.max = max; r.value = Math.min(est.qty, max);
  r.style.setProperty('--p', ((Math.min(est.qty, max) - 1) / (max - 1) * 100) + '%');
  $('#estQty').value = est.qty;
  $('#estUnitLbl').textContent = est.unit === 'pallet' ? t('uPal') : t('uCase');
  $('#oTier').textContent = t('tiers')[ti] + (off ? ` −${off * 100}%` : '');
  $('#oPer').textContent = money(per);
  $('#oSave').textContent = money(save);
  $('#oTotal').textContent = money(sub);
  const units = cases * p.pack;
  if (hasG && !reduced) gsap.to(unitsTween, { v: units, duration: 0.5, ease: 'power2.out', overwrite: true, onUpdate: () => { $('#oUnits').textContent = num(unitsTween.v) + ' ' + t(p.unit); } });
  else $('#oUnits').textContent = num(units) + ' ' + t(p.unit);
  // pallet viz
  const show = Math.min(cases, PALLET);
  $$('#pallet .pb').forEach((b, i) => { b.style.transitionDelay = (Math.abs(i - show) * 6) + 'ms'; b.classList.toggle('on', i < show); });
  const pal = cases / PALLET;
  $('#palX').textContent = pal >= 1 ? `×${pal % 1 ? pal.toFixed(1) : pal} ${t('pallets')}` : `${cases}/${PALLET}`;
  $$('.t-tier').forEach(tl => tl.classList.toggle('on', +tl.dataset.tier === ti));
}
$('#estProd').addEventListener('change', e => { est.prod = e.target.value; updateEst(); });
$('#estUnit').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.u === est.unit) return;
  $$('#estUnit button').forEach(x => x.classList.toggle('on', x === b));
  est.qty = b.dataset.u === 'pallet' ? Math.max(1, Math.round(est.qty / PALLET)) : est.qty * PALLET;
  est.unit = b.dataset.u; updateEst();
});
$('#estRange').addEventListener('input', e => { est.qty = +e.target.value; updateEst(); });
$('#estQty').addEventListener('change', e => { est.qty = +e.target.value; updateEst(); });
$('#estMinus').addEventListener('click', () => { est.qty--; updateEst(); });
$('#estPlus').addEventListener('click', () => { est.qty++; updateEst(); });
$('#estAdd').addEventListener('click', e => { addToCart(est.prod, est.unit === 'pallet' ? est.qty * PALLET : est.qty, e.currentTarget); });

/* ---------------- Quick order pad ---------------- */
const qState = {};
let qFilter = 'all';
function renderQTabs() {
  $('#qTabs').innerHTML = [`<button type="button" role="tab" data-f="all" class="${qFilter === 'all' ? 'on' : ''}">${t('all')}</button>`]
    .concat(ZONES.map(z => `<button type="button" role="tab" data-f="${z.id}" class="${qFilter === z.id ? 'on' : ''}">${z.code} · ${L(z.name)}</button>`)).join('');
}
function renderQ() {
  const rows = PRODUCTS.filter(p => qFilter === 'all' || p.zone === qFilter);
  $('#qBody').innerHTML = rows.map(p => {
    const q = qState[p.id] || 0;
    return `<div class="qrow${q ? ' has' : ''}" data-id="${p.id}"><span class="sku">${p.sku}</span><span class="nm">${L(p.name)}</span>
      <span class="pk">${num(p.pack)} ${t(p.unit)}</span><span class="pr">${money(p.price)}</span>
      <span class="qq"><button type="button" data-q="-1" aria-label="−">−</button><input type="number" min="0" inputmode="numeric" value="${q}" aria-label="${p.sku}"><button type="button" data-q="1" aria-label="+">+</button></span>
      <span class="ln">${q ? money(q * p.price) : '—'}</span></div>`;
  }).join('');
  qTotals();
}
function qTotals() {
  let c = 0, s = 0;
  Object.entries(qState).forEach(([id, q]) => { c += q; s += q * PBY[id].price; });
  $('#qCases').textContent = c;
  $('#qTotal').textContent = money(s * (1 - TIERS[tierOf(c)].off));
}
function qSet(id, v) {
  v = Math.max(0, Math.min(9999, Math.round(v) || 0));
  if (v) qState[id] = v; else delete qState[id];
  const row = $(`.qrow[data-id="${id}"]`);
  if (row) { row.classList.toggle('has', !!v); $('input', row).value = v; $('.ln', row).textContent = v ? money(v * PBY[id].price) : '—'; }
  qTotals();
}
$('#qTabs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; qFilter = b.dataset.f; renderQTabs(); renderQ(); });
$('#qBody').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (!b) return; const id = b.closest('.qrow').dataset.id; qSet(id, (qState[id] || 0) + +b.dataset.q); });
$('#qBody').addEventListener('change', e => { if (e.target.matches('input')) qSet(e.target.closest('.qrow').dataset.id, +e.target.value); });
$('#qAdd').addEventListener('click', e => {
  const ids = Object.keys(qState);
  if (!ids.length) { toast(t('enter')); return; }
  ids.forEach(id => { cart[id] = (cart[id] || 0) + qState[id]; delete qState[id]; });
  saveCart(); renderQ(); renderCart(); bumpCount(); openCart(e.currentTarget);
});
$('#reorder').addEventListener('click', () => {
  const last = store.get('pg_last', null) || { bt96: 6, blk: 4, t318: 3, tb33: 2, cb2: 2 };
  Object.keys(qState).forEach(k => delete qState[k]);
  Object.assign(qState, last);
  qFilter = 'all'; renderQTabs(); renderQ();
  if (hasG && !reduced) gsap.from('#qBody .qrow.has', { backgroundColor: 'rgba(255,210,31,.5)', duration: 1.2, stagger: 0.08 });
  toast(t('reloaded'));
});

/* ---------------- Cart ---------------- */
const cartEl = $('#cart');
let cart = store.get('pg_cart', {});
Object.keys(cart).forEach(k => { if (!PBY[k] || !(cart[k] > 0)) delete cart[k]; });
const saveCart = () => store.set('pg_cart', cart);
const totalCases = () => Object.values(cart).reduce((a, b) => a + b, 0);
function bumpCount() {
  const el = $('#cartCount'); el.textContent = totalCases();
  el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
}
function addToCart(id, n, fromEl) {
  n = Math.max(1, Math.round(n) || 1);
  cart[id] = (cart[id] || 0) + n; saveCart();
  renderCart(); bumpCount(); flyBox(fromEl);
  toast(t('added', { n, name: L(PBY[id].name) }));
  if (!zp.classList.contains('on')) setTimeout(() => openCart(fromEl), hasG && !reduced ? 450 : 0);
}
function flyBox(fromEl) {
  if (!hasG || reduced || !fromEl || !fromEl.getBoundingClientRect) return;
  const a = fromEl.getBoundingClientRect(), b = $('#cartOpen').getBoundingClientRect();
  const d = document.createElement('div');
  d.style.cssText = `position:fixed;z-index:130;left:${a.left + a.width / 2 - 14}px;top:${a.top + a.height / 2 - 14}px;width:28px;height:28px;background:var(--kraft);border:2px solid #1F1F1D;border-radius:3px;pointer-events:none;box-shadow:inset 9px 0 0 -2px var(--y)`;
  document.body.appendChild(d);
  gsap.timeline({ onComplete: () => d.remove() })
    .to(d, { x: (b.left + b.width / 2) - (a.left + a.width / 2), duration: 0.6, ease: 'power1.inOut' }, 0)
    .to(d, { y: (b.top + b.height / 2) - (a.top + a.height / 2), duration: 0.6, ease: 'back.in(1.4)' }, 0)
    .to(d, { rotation: 200, scale: 0.5, duration: 0.6 }, 0);
}
function renderCart() {
  const ids = Object.keys(cart);
  const c = totalCases(), ti = tierOf(c), off = TIERS[ti].off;
  const list = ids.reduce((s, id) => s + cart[id] * PBY[id].price, 0);
  const saving = list * off, net = list - saving;
  // tier meter
  const pct = Math.min(100, c / 60 * 100);
  let msg = !c ? t('tierE') : ti === 0 ? t('tier0', { n: 10 - c, c: t('cases') }) : ti === 1 ? t('tier1', { n: 50 - c, c: t('cases') }) : t('tier2');
  const delOk = net >= FREE_DEL;
  $('#cartTier').innerHTML = `<p>${msg}</p>
    <div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="60" aria-valuenow="${c}"><i style="width:${pct}%"></i>
      <span style="left:${1 / 60 * 100}%" class="${c >= 1 ? 'hit' : ''}">${t('tiers')[0]}</span>
      <span style="left:${10 / 60 * 100}%" class="${c >= 10 ? 'hit' : ''}">${t('tiers')[1]} −6%</span>
      <span style="left:${50 / 60 * 100}%" class="${c >= 50 ? 'hit' : ''}">${t('tiers')[2]} −12%</span></div>
    <p class="del${delOk ? ' ok' : ''}">${delOk ? '✓ ' + t('delOk') : '▸ ' + t('delAway', { x: money(FREE_DEL - net) })}</p>`;
  // items
  if (!ids.length) {
    $('#cartBody').innerHTML = `<div class="empty"><svg viewBox="-80 -70 160 110" aria-hidden="true">${boxSVG(-40, -40, 0, 80, 80, 8, 'c-light', { label: false, cls: 'pal' })}<path d="M-20 -50l0 -14M0 -56v-14M20 -50v-14" stroke="#1F1F1D" stroke-width="2" stroke-dasharray="3 3"/></svg>
      <h4>${t('emptyH')}</h4><p>${t('emptyP')}</p><div class="chips">${['bt96', 'blk', 't318', 'cb2'].map(id => `<button type="button" data-add="${id}">+ ${L(PBY[id].name)}</button>`).join('')}</div></div>`;
  } else {
    $('#cartBody').innerHTML = ids.map(id => {
      const p = PBY[id], q = cart[id];
      return `<div class="citem" data-id="${id}">${thumb(p)}<div><p class="pn">${L(p.name)}</p><p class="pm">${p.sku} · ${num(q * p.pack)} ${t(p.unit)}</p>
        <span class="cq"><button type="button" data-cq="-1" aria-label="−">−</button><input type="number" min="0" value="${q}" aria-label="${p.sku}"><button type="button" data-cq="1" aria-label="+">+</button></span></div>
        <div class="cr"><b>${money(q * p.price * (1 - off))}</b>${off ? `<s>${money(q * p.price)}</s>` : ''}<button type="button" class="rm" data-rm>${t('remove')}</button></div></div>`;
    }).join('');
  }
  // upsells
  const zonesIn = [...new Set(ids.map(id => PBY[id].zone))];
  const ups = [...new Set(zonesIn.flatMap(z => UPSELL[z]))].filter(id => !cart[id]).slice(0, 4);
  $('#cartUp').innerHTML = ids.length && ups.length ? `<h4><span>${t('upH')}</span><span class="mono-s">${ups.length > 1 ? t('swipe') : ''}</span></h4><div class="ups">${ups.map(id => {
    const p = PBY[id];
    return `<div class="up">${thumb(p)}<div><p class="pn">${L(p.name)}</p><p class="pp"><span>${money(p.price)} ${t('perCase')}</span><button type="button" data-add="${id}">${t('add')}</button></p></div></div>`;
  }).join('')}</div>` : '';
  // footer
  $('#cartFoot').innerHTML = ids.length ? `<div class="po"><input type="text" placeholder="${t('po')}" aria-label="${t('po')}" value="${store.get('pg_po', '')}" id="poIn"><button type="button" id="saveList">↻ ${t('saveList')}</button></div>
    <div class="sum"><div><span>${t('sub')} · ${c} ${c === 1 ? t('case') : t('cases')}</span><span>${money(list)}</span></div>
    ${saving ? `<div class="sv"><span>${t('save')} (${t('tiers')[ti]} −${off * 100}%)</span><span>−${money(saving)}</span></div>` : ''}
    <div><span>${t('del')}</span><span>${delOk ? t('free') : t('atCo')}</span></div>
    <div class="tot"><span>${t('total')}</span><b>${money(net)}</b></div></div>
    <button type="button" class="btn btn-y" id="checkout">${t('checkout')} →</button>
    <p class="sub"><span>✓ ${t('n30')}</span><span>✓ ${t('sameDay')}</span></p>` : '';
  $('#cartCount').textContent = c;
}
cartEl.addEventListener('click', e => {
  const a = e.target.closest('[data-add]'); if (a) { cart[a.dataset.add] = (cart[a.dataset.add] || 0) + 1; saveCart(); renderCart(); bumpCount(); toast(t('added', { n: 1, name: L(PBY[a.dataset.add].name) })); return; }
  const item = e.target.closest('.citem');
  if (item && e.target.closest('[data-cq]')) { setLine(item.dataset.id, cart[item.dataset.id] + +e.target.closest('[data-cq]').dataset.cq); return; }
  if (item && e.target.closest('[data-rm]')) { removeLine(item); return; }
  if (e.target.closest('#saveList')) { store.set('pg_last', cart); toast(t('savedL')); return; }
  if (e.target.closest('#checkout')) { toast(t('demoCo')); }
});
cartEl.addEventListener('change', e => {
  if (e.target.id === 'poIn') { store.set('pg_po', e.target.value); return; }
  const item = e.target.closest('.citem'); if (item && e.target.matches('input')) setLine(item.dataset.id, +e.target.value);
});
function setLine(id, v) {
  v = Math.round(v) || 0;
  if (v <= 0) { const el = $(`.citem[data-id="${id}"]`); return removeLine(el); }
  cart[id] = Math.min(9999, v); saveCart(); renderCart(); bumpCount();
}
function removeLine(el) {
  const id = el.dataset.id;
  const done = () => { delete cart[id]; saveCart(); renderCart(); bumpCount(); };
  if (hasG && !reduced) gsap.to(el, { x: 60, opacity: 0, height: 0, paddingTop: 0, paddingBottom: 0, duration: 0.35, ease: 'power2.in', onComplete: done });
  else done();
}
let cartFrom = null;
function openCart(from) {
  closeZone();
  cartFrom = from || document.activeElement;
  renderCart();
  cartEl.classList.add('on'); cartEl.setAttribute('aria-hidden', 'false'); showScrim();
  setTimeout(() => $('#cartClose').focus({ preventScroll: true }), 60);
  if (hasG && !reduced) gsap.from($$('.citem, .empty', cartEl), { y: 16, opacity: 0, duration: 0.45, stagger: 0.05, delay: 0.25, ease: 'power3.out', clearProps: 'all' });
}
function closeCart(keepScrim) {
  if (!cartEl.classList.contains('on')) return;
  cartEl.classList.remove('on'); cartEl.setAttribute('aria-hidden', 'true');
  if (!keepScrim) hideScrim();
  if (!keepScrim && cartFrom && cartFrom.focus) cartFrom.focus({ preventScroll: true });
}
$('#cartOpen').addEventListener('click', e => openCart(e.currentTarget));
$('#cartClose').addEventListener('click', () => closeCart());

/* ---------------- Toast ---------------- */
let toastT;
function toast(m) { const el = $('#toast'); el.textContent = m; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2600); }

/* ---------------- Account form ---------------- */
$('#acctForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.currentTarget, biz = f.biz, em = f.email;
  const okB = biz.value.trim().length > 1, okE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim());
  biz.classList.toggle('err', !okB); em.classList.toggle('err', !okE);
  if (!okB || !okE) { toast(t('formErr')); (okB ? em : biz).focus(); return; }
  $('#formOk').hidden = false; f.querySelector('button[type=submit]').disabled = true;
  if (hasG && !reduced) gsap.from('#formOk', { scale: 0.9, opacity: 0, duration: 0.5, ease: 'back.out(2)' });
});

/* ---------------- Footer zones ---------------- */
function renderFooter() {
  $('#ftZones').innerHTML = ZONES.map(z => `<li><a href="#zones" data-oz="${z.id}">${L(z.name)}</a></li>`).join('');
}
$('#ftZones').addEventListener('click', e => { const a = e.target.closest('[data-oz]'); if (a) { e.preventDefault(); openZone(a.dataset.oz, a); } });

/* ---------------- Language ---------------- */
$$('[data-i18n]').forEach(el => { el.dataset.en = el.innerHTML; });
function applyText() {
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach(el => {
    const k = el.dataset.i18n;
    el.innerHTML = lang === 'es' && ES[k] != null ? ES[k] : el.dataset.en;
    $$('.cu', el).forEach(c => { c.textContent = (c.dataset.pre || '') + num(+c.dataset.to); c.dataset.bound = 1; });
  });
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  // dynamic pieces
  renderSigns();
  $$('.hit', wh).forEach(h => h.setAttribute('aria-label', ZBY[h.dataset.z].code + ' ' + L(ZBY[h.dataset.z].name)));
  renderManifest(); renderZoneCards(); renderBelt(); renderTape(); renderEstSelect(); updateEst(); renderQTabs(); renderQ(); renderCart(); renderFooter();
  $$('#zoneCards .cu').forEach(c => { c.dataset.bound = 1; });
  if (openZoneId) { $('#zpIn').innerHTML = zoneHTML(ZBY[openZoneId]); $$('.zcu', zp).forEach(el => { el.textContent = num(+el.dataset.to); }); }
  if (hoverId && !tip.hidden) tip.innerHTML = tipHTML(ZBY[hoverId]);
}
function setLang(l) {
  if (l === lang) return;
  lang = l; store.set('pg_lang', l);
  const vis = $$('.flip').filter(el => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.width > 0; }).slice(0, 28);
  if (!hasG || reduced || !vis.length) { applyText(); return; }
  document.documentElement.lang = l; // move thumb now
  gsap.timeline()
    .to(vis, { rotateX: 90, transformPerspective: 900, duration: 0.2, stagger: 0.025, ease: 'power2.in' })
    .add(() => { applyText(); const nv = $$('.flip').filter(el => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }); gsap.set(nv.filter(x => !vis.includes(x)), { rotateX: 90, transformPerspective: 900 }); vis.push(...nv.filter(x => !vis.includes(x))); })
    .add(() => gsap.fromTo(vis, { rotateX: -90, transformPerspective: 900 }, { rotateX: 0, duration: 0.45, stagger: 0.025, ease: 'back.out(1.8)', clearProps: 'transform' }));
}
document.addEventListener('click', e => { const b = e.target.closest('.lang button'); if (b) setLang(b.dataset.lang); });

/* ---------------- Init ---------------- */
buildWarehouse();
buildPallet();
bindWarehouse();
renderManifest();
renderZoneCards();
renderBelt();
renderTape();
renderEstSelect();
renderQTabs();
renderQ();
renderCart();
renderFooter();
updateEst();
if (lang === 'es') applyText();

if (!hasG || !window.ScrollTrigger) {
  hud(1, true);
  $$('.tape-strip').forEach(s => { s.style.clipPath = 'none'; });
  $$('.cu').forEach(el => { el.textContent = (el.dataset.pre || '') + num(+el.dataset.to); });
  return;
}
gsap.registerPlugin(ScrollTrigger);
bindCounts();

// carton stacking timeline
const tl = gsap.timeline({ paused: true, onUpdate: () => hud(tl.progress()) });
ZONES.forEach((z, i) => {
  tl.fromTo(zoneCartons[i], { y: -260, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42, ease: 'back.out(1.9)', stagger: { amount: 0.5 } }, i);
});
tl.set({}, {}, 6);

const mm = gsap.matchMedia();
mm.add({ desk: '(min-width: 1101px) and (prefers-reduced-motion: no-preference)', mob: '(max-width: 1100px) and (prefers-reduced-motion: no-preference)', rm: '(prefers-reduced-motion: reduce)' }, ctx => {
  const { desk, mob, rm } = ctx.conditions;
  if (rm) { tl.progress(1); hud(1, true); return; }
  if (desk) {
    const hh = $('#hdr').offsetHeight;
    ScrollTrigger.create({
      trigger: '#floor', start: () => 'top ' + hh, end: () => '+=' + Math.round(innerHeight * 1.9),
      pin: true, scrub: 0.6, animation: tl, anticipatePin: 1,
      snap: { snapTo: v => Math.round(v * 6) / 6, inertia: false, duration: { min: 0.2, max: 0.5 }, delay: 0.08, ease: 'power2.inOut' }
    });
  }
  if (mob) {
    tl.progress(0);
    ScrollTrigger.create({ trigger: '#stage', start: 'top 70%', once: true, onEnter: () => tl.timeScale(1.5).play() });
  }
  return () => { tl.pause(); };
});

// hero intro
if (!reduced) {
  gsap.from('.floor-copy > *', { y: 24, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out', clearProps: 'transform,opacity' });
  gsap.from('#wh > g:nth-child(1), #wh .rack, #wh .plate', { opacity: 0, duration: 1, stagger: 0.004, ease: 'power1.out', delay: 0.1 });
}

// conveyor
beltTween = gsap.to(belt, { xPercent: -50, duration: 60, ease: 'none', repeat: -1 });
if (reduced) beltTween.timeScale(0.2);
let beltBoost = 1;
ScrollTrigger.create({
  onUpdate: self => {
    const v = Math.min(Math.abs(self.getVelocity()) / 250, 7);
    if (1 + v > beltBoost) { beltBoost = 1 + v; beltTween.timeScale(beltBoost * (self.direction < 0 ? -1 : 1)); }
  }
});
gsap.ticker.add(() => {
  if (beltBoost > 1) { beltBoost = Math.max(1, beltBoost * 0.94); beltTween.timeScale(beltBoost * Math.sign(beltTween.timeScale() || 1)); }
  else if (beltTween.timeScale() < 0) beltTween.timeScale(1);
});

// tape dividers unroll
$$('.tape-div').forEach(d => {
  if (reduced) return;
  const strip = $('.tape-strip', d), roll = $('.tape-roll', d);
  gsap.timeline({ scrollTrigger: { trigger: d, start: 'top 95%', end: 'top 40%', scrub: 0.5 } })
    .fromTo(strip, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none' }, 0)
    .fromTo(roll, { left: '0%', rotation: 0 }, { left: '100%', rotation: 900, ease: 'none' }, 0);
});

// section reveals
if (!reduced) {
  $$('.sec .sec-head, .zgrid, .bento, .qtable, .steps, .acct').forEach(sec => {
    const kids = sec.matches('.sec-head') ? [...sec.children] : sec.matches('.qtable') ? [sec] : [...sec.children];
    gsap.from(kids, { y: 36, opacity: 0, duration: 0.7, stagger: 0.07, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: sec, start: 'top 85%', once: true } });
  });
  // carton "drop" for zone card art
  ScrollTrigger.batch('.zc-art .carton', { start: 'top 90%', once: true, onEnter: b => gsap.from(b, { y: -60, opacity: 0, duration: 0.5, stagger: 0.04, ease: 'back.out(2)' }) });
}
window.addEventListener('load', () => ScrollTrigger.refresh());
})();
