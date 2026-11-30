/* Mahalli marketplace prototype: shared behaviour (language, subscriptions, header, footer, cart, guide). */
const ROOT = document.body.dataset.root || '';
const SCREEN = document.body.dataset.screen || '';
const IN_FRAME = window.self !== window.top;
if (IN_FRAME) document.documentElement.classList.add('in-frame');

const store = {
  get(k, d) { try { const v = localStorage.getItem('mahalli_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('mahalli_' + k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem('mahalli_' + k); } catch (e) {} }
};

/* ---------- Static text translation: <el data-ar="…"> and data-ar-ph for placeholders ---------- */
function applyLang(root = document) {
  if (!AR) return;
  root.querySelectorAll('[data-ar]').forEach(el => { el.innerHTML = el.dataset.ar; });
  root.querySelectorAll('[data-ar-ph]').forEach(el => { el.placeholder = el.dataset.arPh; });
  root.querySelectorAll('[data-ar-title]').forEach(el => { el.title = el.dataset.arTitle; });
}
function setLang(l) { try { localStorage.setItem('mahalli_lang', l); } catch (e) {} location.reload(); }
document.addEventListener('click', e => { const b = e.target.closest('[data-lang]'); if (b) { e.preventDefault(); setLang(b.dataset.lang); } });
const langBtn = (cls = 'lang-btn') => `<button class="${cls}" data-lang="${AR ? 'en' : 'ar'}" aria-label="${AR ? 'Switch to English' : 'التبديل إلى العربية'}">${AR ? 'English' : 'عربي'}</button>`;

/* ---------- Settings & subscriptions ---------- */
const DAY = 864e5;
const settings = () => ({ ...SETTINGS_DEFAULT, ...store.get('settings', {}) });
const allSubs = () => { const s = store.get('subs', {}); const out = {}; VENDORS.forEach(v => out[v.id] = { ...SUBS_DEFAULT[v.id], ...(s[v.id] || {}) }); return out; };
const sub = vid => allSubs()[vid];
function saveSub(vid, patch) { const s = store.get('subs', {}); s[vid] = { ...SUBS_DEFAULT[vid], ...(s[vid] || {}), ...patch }; store.set('subs', s); }
const dParse = s => new Date(s + 'T00:00:00');
const dStr = d => d.toISOString().slice(0, 10);
const addDays = (s, n) => { const d = dParse(s); d.setDate(d.getDate() + n); return d.toLocaleDateString('en-CA'); };
const daysLeft = vid => Math.round((dParse(sub(vid).paidUntil) - dParse(DEMO_TODAY)) / DAY);
const fmtDate = s => dParse(s).toLocaleDateString(AR ? 'ar-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
function subState(vid) {
  const s = sub(vid), d = daysLeft(vid);
  if (s.override === 'on') return { live: true, key: 'forced-on', label: L('Active (admin override)', 'نشط (تفعيل يدوي)'), tone: 'info' };
  if (s.override === 'off') return { live: false, key: 'forced-off', label: L('Deactivated by admin', 'معطّل من الإدارة'), tone: 'bad' };
  if (!s.approved) return { live: false, key: 'unapproved', label: L('Not approved', 'غير معتمد'), tone: 'bad' };
  if (d < 0) return { live: false, key: 'expired', label: L('Expired', 'منتهي'), tone: 'bad' };
  if (d <= 7) return { live: true, key: 'due', label: L(`Renews in ${d} day${d === 1 ? '' : 's'}`, `يتجدد خلال ${d} ${d === 1 ? 'يوم' : 'أيام'}`), tone: 'warn' };
  return { live: true, key: 'active', label: L('Active', 'نشط'), tone: 'ok' };
}
const isLive = vid => subState(vid).live;
function renewSub(vid, method) {
  const s = sub(vid), base = daysLeft(vid) >= 0 ? s.paidUntil : addDays(DEMO_TODAY, -1);
  const pays = store.get('subPays', []);
  pays.unshift({ vid, date: DEMO_TODAY, amount: settings().fee, method: method || 'KNET', until: addDays(base, 30) });
  store.set('subPays', pays);
  saveSub(vid, { paidUntil: addDays(base, 30), override: s.override === 'off' ? 'off' : null, ...(method === 'card' ? { auto: 'card', last4: '4242' } : {}) });
}
function expireSub(vid) { saveSub(vid, { paidUntil: addDays(DEMO_TODAY, -1), override: null, auto: null }); }
const liveProducts = () => PRODUCTS.filter(p => isLive(p.vendor));
const liveVendors = () => VENDORS.filter(v => isLive(v.id));

/* Keep every open tab/frame in sync when a subscription changes elsewhere */
addEventListener('storage', e => {
  if (document.body.dataset.noreload || IN_FRAME) return;
  if (['mahalli_subs', 'mahalli_settings', 'mahalli_lang'].includes(e.key)) location.reload();
});

/* ---------- Screens (for the guide pill and phone viewer) ---------- */
const SCREENS = [
  { key: 'hub', path: '', title: 'Overview', role: 'Overview',
    notes: ['Your brief mapped to the screens that show it', 'How it is built on Shopify', 'Start the guided tour or the live subscription demo'] },
  { key: 'store', path: 'store/', title: 'Homepage', role: 'Customer',
    notes: ['Clean, minimal, mobile-first marketplace UI', 'Shop by category or by boutique', 'Arabic / English switch with full RTL (top right)', '"Become a Vendor" button for interested vendors', 'Premium side cart with suggested add-ons'] },
  { key: 'shop', path: 'shop/', title: 'Search & filters', role: 'Customer',
    notes: ['Buy directly without visiting boutiques', 'Search by keyword (try "oud" or "coffee")', 'Filter by category, boutique, price and rating', 'Only products from active boutiques appear'] },
  { key: 'product', path: 'product/?id=royal-oud', title: 'Product page', role: 'Customer',
    notes: ['Photos, price in KWD and stock', '"Sold by" boutique card', 'Packed and delivered by Mahalli', 'If the boutique’s subscription expires, this page shows as unavailable'] },
  { key: 'boutique', path: 'boutique/?v=dar-al-oud', title: 'Vendor boutique', role: 'Customer',
    notes: ['Each vendor gets their own boutique page', 'Banner, story, rating and catalogue', 'Search and sort inside the boutique', 'Hidden automatically when the subscription lapses'] },
  { key: 'checkout', path: 'checkout/', title: 'Checkout (Tap)', role: 'Customer',
    notes: ['One checkout for items from many boutiques', 'Tap Payments: KNET, Visa / Mastercard, Apple Pay', 'One delivery from the Mahalli warehouse', 'Kuwait areas and blocks for the address'] },
  { key: 'become-a-vendor', path: 'become-a-vendor/', title: 'Become a Vendor', role: 'Vendor',
    notes: ['Inquiry form that goes to your vendor support team', 'Shows your 7-step managed onboarding', 'Vendors never publish products themselves'] },
  { key: 'vendor-login', path: 'vendor-login/', title: 'Vendor SMS OTP login', role: 'Vendor',
    notes: ['Passwordless login with a 6-digit SMS code', 'Kuwait mobile numbers (+965)', 'Resend timer and attempt limit', 'The SMS appears on screen in this demo'] },
  { key: 'vendor-dashboard', path: 'vendor-dashboard/', title: 'Vendor dashboard', role: 'Vendor',
    notes: ['View-only: products, stock and sold quantities', 'Daily, weekly and monthly sales', 'Revenue, Mahalli commission and net earnings', 'Outstanding balance, previous and pending payouts', 'Subscription status, renewal date and online renewal', 'Vendor support'] },
  { key: 'admin', path: 'admin/', title: 'Mahalli app in Shopify admin', role: 'Mahalli team',
    notes: ['Your team keeps using Shopify admin for orders, products and stock', 'A small Mahalli app inside Shopify adds vendors, subscriptions, commissions and payouts', 'Manual subscription override', 'Record bank-transfer payouts', 'Fee and commission are editable'] },
  { key: 'demo', path: 'demo/', title: 'Live subscription demo', role: 'Live demo',
    notes: ['Let a subscription expire and watch the boutique disappear', 'Vendor can still log in and see their data', 'Renew and everything comes back automatically', 'Admin override works too'] }
];
const screenIdx = SCREENS.findIndex(s => s.key === SCREEN);
const curScreen = SCREENS[screenIdx];

/* ---------- Icons ---------- */
const I = {
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M4 11 12 4l8 7v9h-5v-6H9v6H4v-9Z"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/></svg>',
  store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M4 9 5.5 4h13L20 9M4 9v11h16V9M4 9c0 1.7 1.3 3 3 3s2.7-1.3 2.7-3c0 1.7 1.3 3 2.8 3s2.8-1.3 2.8-3c0 1.7 1.2 3 2.7 3s3-1.3 3-3"/><path d="M10 20v-5h4v5"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9S14.5 18.4 12 21c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3Z"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.8 6.6 19.6l1.1-6-4.5-4.2 6.1-.8L12 3Z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  arrow: '<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  left: '<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg>',
  right: '<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>',
  desk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5v-9Z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M12 3 4.5 6v6c0 4.5 3.2 7.8 7.5 9 4.3-1.2 7.5-4.5 7.5-9V6L12 3Z"/><path d="m9 12 2 2 4-4"/></svg>',
  verified: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5 14.4 4l2.8-.2 1.2 2.6 2.5 1.3-.2 2.8L22 13l-1.3 2.4.2 2.8-2.6 1.2-1.3 2.5-2.8-.2L12 23.2 9.6 21.7l-2.8.2-1.2-2.6L3 18l.2-2.8L2 12.8l1.3-2.4L3 7.6l2.6-1.2L6.9 4l2.8.2L12 2.5Z" opacity=".95"/><path d="m8.2 12.4 2.6 2.6 5-5" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8S10.5 4 8 4.5 7.5 8 12 8Zm0 0s1.5-4 4-3.5S16.5 8 12 8Z"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>',
  eyeoff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M3 3l18 18M10.6 6.1A9.8 9.8 0 0 1 12 6c5 0 8.5 4.5 9.5 6-.5.8-1.6 2.3-3.1 3.6M6.4 7.6C4.6 8.9 3.2 10.7 2.5 12c1 1.5 4.5 6 9.5 6 1.5 0 2.9-.4 4.1-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>'
};
const stars = r => `<span class="stars" aria-label="${r} / 5">${I.star}<b>${r.toFixed(1)}</b></span>`;
const badgeTxt = b => ({ best: L('Bestseller', 'الأكثر مبيعاً'), new: L('New', 'جديد') }[b] || '');
const initials = v => AR && v.ar ? v.ar.split(' ').map(w => w.replace(/^ال/, '')[0]).join(' ').slice(0, 3) : v.name.split(' ').map(w => w[0]).join('').slice(0, 2);

/* ---------- Cards ---------- */
function productCard(p) {
  const v = vendorById(p.vendor);
  const wish = store.get('wish', []);
  const off = p.compare ? Math.round((1 - p.price / p.compare) * 100) : 0;
  return `<article class="pcard"><div class="pcard-media">
    <a class="pcard-img" href="${ROOT}product/?id=${p.id}">
      <img src="${IMG(p.img, 520, 600)}" alt="${nm(p)}" loading="lazy">
      ${off ? `<span class="pbadge sale">-${off}%</span>` : p.badge ? `<span class="pbadge">${badgeTxt(p.badge)}</span>` : ''}
    </a>
    <button class="wish${wish.includes(p.id) ? ' on' : ''}" data-wish="${p.id}" aria-label="${L('Save to wishlist', 'أضف للمفضلة')}">${I.heart}</button>
    <button class="quick-add" data-add="${p.id}" aria-label="${L('Add to cart', 'أضف إلى السلة')}">${I.plus}<span>${L('Add to cart', 'أضف إلى السلة')}</span></button></div>
    <div class="pcard-body">
      <a class="pcard-vendor" href="${ROOT}boutique/?v=${v.id}"><i style="background:${v.color}">${initials(v).replace(' ', '')[0]}</i>${nm(v)}</a>
      <a class="pcard-name" href="${ROOT}product/?id=${p.id}">${nm(p)}</a>
      <div class="pcard-meta"><span class="price">${money(p.price)}${p.compare ? ` <s>${money(p.compare)}</s>` : ''}</span>${stars(p.rating)}</div>
    </div>
  </article>`;
}

function vendorCard(v) {
  const items = PRODUCTS.filter(p => p.vendor === v.id).slice(0, 3);
  return `<a class="vcard" href="${ROOT}boutique/?v=${v.id}">
    <div class="vcard-banner"><img src="${IMG(v.banner, 600, 300)}" alt="" loading="lazy"></div>
    <div class="vcard-logo" style="background:${v.color}">${initials(v)}</div>
    <div class="vcard-body">
      <strong>${nm(v)} <span class="vtick">${I.verified}</span></strong>
      <span class="muted">${nm(catById(v.cat))} · ${L(v.area, v.areaAr)}</span>
      <div class="vcard-stats">${stars(v.rating)}<span>${v.reviews.toLocaleString('en-US')} ${L('reviews', 'تقييم')}</span></div>
      <div class="vcard-thumbs">${items.map(p => `<img src="${IMG(p.img, 160, 160)}" alt="" loading="lazy">`).join('')}</div>
    </div>
  </a>`;
}

/* Shown instead of a product or boutique when the boutique is not live */
function unavailableBlock(kind) {
  return `<section class="unavail"><div class="unavail-ico">${I.eyeoff}</div>
    <h1>${kind === 'boutique' ? L('This boutique isn’t available right now', 'هذا البوتيك غير متاح حالياً') : L('This product isn’t available right now', 'هذا المنتج غير متاح حالياً')}</h1>
    <p>${L('It may be back soon. In the meantime, there’s plenty more to discover from other boutiques.', 'قد يعود قريباً. وحتى ذلك الحين، اكتشف المزيد من البوتيكات الأخرى.')}</p>
    <div class="unavail-ctas"><a class="btn btn-primary" href="${ROOT}shop/">${L('Shop all products', 'تسوق كل المنتجات')}</a><a class="btn btn-ghost" href="${ROOT}store/#boutiques">${L('Browse boutiques', 'تصفح البوتيكات')}</a></div>
    ${IN_FRAME ? '' : `<p class="unavail-note">${I.info} ${L('Prototype note: the boutique’s subscription has expired, so Shopify has unpublished it. The direct link, search and collections all hide it. Open the <a href="' + ROOT + 'demo/">live demo</a> to renew it.', 'ملاحظة: انتهى اشتراك البوتيك فتم إخفاؤه تلقائياً. افتح <a href="' + ROOT + 'demo/">العرض المباشر</a> لتجديده.')}</p>`}
  </section>`;
}

/* ---------- Site header / footer (customer side) ---------- */
function brandHTML(cls = '') { return `<a class="brand ${cls}" href="${ROOT}store/"><span class="brand-mark">${L('m', 'م')}</span><span>${L('Mahalli', 'محلي')}</span></a>`; }
function renderSiteChrome() {
  const cats = CATEGORIES.map(c => `<a href="${ROOT}shop/?cat=${c.id}">${nm(c)}</a>`).join('');
  const h = document.getElementById('site-header');
  if (h) {
    h.outerHTML = `
    <div class="announce"><div class="wrap"><span>${I.truck} ${L(`Free delivery across Kuwait on orders over ${money(20)} · packed and delivered by Mahalli`, `توصيل مجاني داخل الكويت للطلبات فوق ${money(20)} · التغليف والتوصيل من محلي`)}</span><a href="${ROOT}become-a-vendor/">${L('Become a vendor', 'كن تاجراً معنا')} ${I.arrow}</a></div></div>
    <header class="site-header" id="siteHeader">
      <div class="wrap sh-row">
        <button class="icon-btn only-m" id="menuBtn" aria-label="${L('Menu', 'القائمة')}">${I.menu}</button>
        ${brandHTML()}
        <form class="sh-search" action="${ROOT}shop/" autocomplete="off" role="search">
          ${I.search}<input name="q" id="searchInput" placeholder="${L('Search products, boutiques, categories…', 'ابحث عن منتجات، بوتيكات، فئات…')}" aria-label="${L('Search', 'بحث')}">
          <div class="suggest" id="suggest"></div>
        </form>
        <nav class="sh-actions">
          ${langBtn('lang-btn only-d')}
          <a class="sh-link only-d" href="${ROOT}vendor-login/">${I.store}<span>${L('Vendor login', 'دخول التجار')}</span></a>
          <button class="icon-btn only-m lang-ico" data-lang="${AR ? 'en' : 'ar'}" aria-label="Language">${I.globe}</button>
          <button class="icon-btn cart-btn" data-open-cart aria-label="${L('Open cart', 'افتح السلة')}">${I.bag}<b class="cart-count" hidden>0</b></button>
        </nav>
      </div>
      <nav class="wrap sh-cats">
        <a href="${ROOT}shop/">${L('All products', 'كل المنتجات')}</a>${cats}
        <a href="${ROOT}store/#boutiques">${L('Boutiques', 'البوتيكات')}</a>
        <a class="hot" href="${ROOT}shop/?sort=deals">${L('Offers', 'العروض')}</a>
      </nav>
    </header>
    <div class="mnav" id="mnav"><div class="mnav-panel">
      <div class="mnav-head">${brandHTML()}<button class="icon-btn" data-close-mnav aria-label="${L('Close', 'إغلاق')}">${I.x}</button></div>
      <a href="${ROOT}shop/">${L('All products', 'كل المنتجات')}</a>${cats}
      <a href="${ROOT}store/#boutiques">${L('All boutiques', 'كل البوتيكات')}</a>
      <hr><a href="${ROOT}become-a-vendor/">${L('Become a vendor', 'كن تاجراً معنا')}</a><a href="${ROOT}vendor-login/">${L('Vendor login (SMS code)', 'دخول التجار (رمز SMS)')}</a>
      <a href="#" data-lang="${AR ? 'en' : 'ar'}">${I.globe} ${AR ? 'English' : 'العربية'}</a>
    </div></div>`;
    initSearch();
    document.getElementById('menuBtn').onclick = () => document.getElementById('mnav').classList.add('open');
    document.querySelector('[data-close-mnav]').onclick = () => document.getElementById('mnav').classList.remove('open');
    document.getElementById('mnav').addEventListener('click', e => { if (e.target.id === 'mnav') e.currentTarget.classList.remove('open'); });
  }
  const f = document.getElementById('site-footer');
  if (f) {
    f.outerHTML = `<footer class="site-footer">
      <div class="wrap foot-grid">
        <div>${brandHTML('light')}
          <p>${L('Kuwait’s curated marketplace for local boutiques. Every order is checked, packed and delivered by our own team.', 'سوق كويتي مختار للبوتيكات المحلية. كل طلب يُفحص ويُغلّف ويُوصّل بواسطة فريقنا.')}</p>
          <div class="pay-row"><span>KNET</span><span>Apple Pay</span><span>VISA</span><span>Mastercard</span></div></div>
        <div><h4>${L('Shop', 'تسوق')}</h4>${cats}</div>
        <div><h4>${L('Help', 'المساعدة')}</h4><a href="#">${L('Delivery', 'التوصيل')}</a><a href="#">${L('Returns & refunds', 'الإرجاع والاسترداد')}</a><a href="#">${L('Contact us', 'تواصل معنا')}</a></div>
        <div><h4>${L('Vendors', 'التجار')}</h4><a href="${ROOT}become-a-vendor/">${L('Become a vendor', 'كن تاجراً معنا')}</a><a href="${ROOT}vendor-login/">${L('Vendor login', 'دخول التجار')}</a><a href="${ROOT}vendor-dashboard/">${L('Vendor dashboard', 'لوحة التاجر')}</a></div>
      </div>
      <div class="wrap foot-base"><span>${L('© 2026 Mahalli. Prototype for discussion.', '© 2026 محلي. نموذج أولي للنقاش.')}</span><span>${L('Powered by Shopify · Payments by Tap', 'مبني على Shopify · الدفع عبر Tap')}</span></div>
    </footer>
    <nav class="tabbar" aria-label="Mobile navigation">
      <a href="${ROOT}store/" class="${SCREEN === 'store' ? 'on' : ''}">${I.home}<span>${L('Home', 'الرئيسية')}</span></a>
      <a href="${ROOT}shop/" class="${SCREEN === 'shop' ? 'on' : ''}">${I.grid}<span>${L('Shop', 'تسوق')}</span></a>
      <a href="${ROOT}store/#boutiques" class="${SCREEN === 'boutique' ? 'on' : ''}">${I.store}<span>${L('Boutiques', 'البوتيكات')}</span></a>
      <button data-open-cart>${I.bag}<span>${L('Cart', 'السلة')}</span><b class="cart-count" hidden>0</b></button>
      <button data-lang="${AR ? 'en' : 'ar'}">${I.globe}<span>${AR ? 'English' : 'عربي'}</span></button>
    </nav>`;
  }
}

function initSearch() {
  const inp = document.getElementById('searchInput'), box = document.getElementById('suggest');
  if (!inp) return;
  const q0 = new URLSearchParams(location.search).get('q');
  if (q0) inp.value = q0;
  inp.addEventListener('input', () => {
    const q = inp.value.trim().toLowerCase();
    if (q.length < 2) { box.classList.remove('open'); return; }
    const hay = o => (o.name + ' ' + (o.ar || '')).toLowerCase();
    const ps = liveProducts().filter(p => (hay(p) + hay(catById(p.cat))).includes(q)).slice(0, 4);
    const vs = liveVendors().filter(v => (hay(v) + hay(catById(v.cat))).includes(q)).slice(0, 2);
    const cs = CATEGORIES.filter(c => hay(c).includes(q)).slice(0, 2);
    if (!ps.length && !vs.length && !cs.length) { box.innerHTML = `<div class="sg-empty">${L(`No matches for “${inp.value}”.`, `لا توجد نتائج لـ “${inp.value}”.`)}</div>`; box.classList.add('open'); return; }
    box.innerHTML =
      (ps.length ? `<h6>${L('Products', 'منتجات')}</h6>${ps.map(p => `<a href="${ROOT}product/?id=${p.id}"><img src="${IMG(p.img, 80, 80)}" alt=""><span>${nm(p)}<small>${nm(vendorById(p.vendor))} · ${money(p.price)}</small></span></a>`).join('')}` : '') +
      (vs.length ? `<h6>${L('Boutiques', 'البوتيكات')}</h6>${vs.map(v => `<a href="${ROOT}boutique/?v=${v.id}"><i class="sg-logo" style="background:${v.color}">${initials(v)}</i><span>${nm(v)}<small>${nm(catById(v.cat))}</small></span></a>`).join('')}` : '') +
      (cs.length ? `<h6>${L('Categories', 'الفئات')}</h6>${cs.map(c => `<a href="${ROOT}shop/?cat=${c.id}"><img src="${IMG(c.img, 80, 80)}" alt=""><span>${nm(c)}</span></a>`).join('')}` : '');
    box.classList.add('open');
  });
  document.addEventListener('click', e => { if (!e.target.closest('.sh-search')) box.classList.remove('open'); });
}

/* ---------- Toast ---------- */
function toast(msg, icon = I.check) {
  let t = document.getElementById('toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
  t.innerHTML = `<i>${icon}</i><span>${msg}</span>`;
  t.classList.add('show'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 2600);
}

/* ---------- Cart (premium side cart with upsells) ---------- */
const FREE_SHIP = 20, DELIVERY = 1.5;
const Cart = {
  items: store.get('cart', []),
  save() { store.set('cart', this.items); this.render(); },
  add(id, qty = 1, silent) {
    if (!isLive(productById(id).vendor)) { toast(L('This item isn’t available right now', 'هذا المنتج غير متاح حالياً'), I.info); return; }
    const l = this.items.find(i => i.id === id);
    l ? l.qty += qty : this.items.push({ id, qty });
    this.save();
    if (!silent) this.open();
  },
  setQty(id, q) { const l = this.items.find(i => i.id === id); if (!l) return; l.qty = q; if (q <= 0) this.items = this.items.filter(i => i.id !== id); this.save(); },
  live() { return this.items.filter(i => productById(i.id) && isLive(productById(i.id).vendor)); },
  count() { return this.live().reduce((a, i) => a + i.qty, 0); },
  subtotal() { return this.live().reduce((a, i) => a + productById(i.id).price * i.qty, 0); },
  open() { document.getElementById('cartDrawer').classList.add('open'); document.body.classList.add('no-scroll'); },
  close() { document.getElementById('cartDrawer').classList.remove('open'); document.body.classList.remove('no-scroll'); },
  upsells() {
    const inCart = new Set(this.items.map(i => i.id));
    const cartVendors = new Set(this.live().map(i => productById(i.id).vendor));
    const pool = liveProducts().filter(p => !inCart.has(p.id));
    const same = pool.filter(p => cartVendors.has(p.vendor) && p.price < 20);
    const list = [...new Map([...same, ...pool.filter(p => p.addon), ...pool.filter(p => p.badge === 'best')].map(p => [p.id, p])).values()];
    return list.slice(0, 6);
  },
  render() {
    this.items = this.items.filter(i => productById(i.id));
    document.querySelectorAll('.cart-count').forEach(b => { const c = this.count(); b.textContent = c; b.hidden = !c; });
    const d = document.getElementById('cartDrawer'); if (!d) return;
    const sub = this.subtotal(), left = Math.max(0, FREE_SHIP - sub), pct = Math.min(100, sub / FREE_SHIP * 100);
    const groups = {};
    this.items.forEach(i => { const p = productById(i.id); (groups[p.vendor] = groups[p.vendor] || []).push({ ...i, p }); });
    const nV = Object.keys(groups).filter(isLive).length, n = this.count();
    d.querySelector('.cd-count').textContent = n ? L(`${n} item${n > 1 ? 's' : ''} · ${nV} boutique${nV > 1 ? 's' : ''}`, `${n} منتج · ${nV} بوتيك`) : '';
    d.querySelector('.cd-ship').innerHTML = n ? `
      <p>${left ? L(`You’re <b>${money(left)}</b> away from <b>free delivery</b>`, `باقي <b>${money(left)}</b> على <b>التوصيل المجاني</b>`) : `<b>${I.check} ${L('You unlocked free delivery', 'حصلت على توصيل مجاني')}</b>`}</p>
      <div class="bar"><i style="width:${pct}%"></i></div>` : '';
    const body = d.querySelector('.cd-items');
    if (!this.items.length) {
      body.innerHTML = `<div class="cd-empty"><div class="cd-empty-ico">${I.bag}</div><h4>${L('Your cart is empty', 'سلتك فارغة')}</h4><p>${L('Add from any boutique. Everything arrives together in one Mahalli delivery.', 'أضف من أي بوتيك. يصلك كل شيء معاً في توصيلة واحدة من محلي.')}</p><a class="btn btn-dark" href="${ROOT}shop/">${L('Start shopping', 'ابدأ التسوق')}</a></div>`;
    } else {
      body.innerHTML = Object.entries(groups).map(([vid, ls]) => {
        const v = vendorById(vid), live = isLive(vid);
        return `<div class="cd-group${live ? '' : ' off'}"><div class="cd-vendor"><i style="background:${v.color}">${initials(v).replace(' ', '')[0]}</i><span>${L('From', 'من')} <a href="${ROOT}boutique/?v=${v.id}">${nm(v)}</a></span><small>${live ? `${I.box} ${L('In our warehouse', 'متوفر في مستودعنا')}` : `<span class="tag bad">${L('No longer available', 'غير متاح الآن')}</span>`}</small></div>
        ${ls.map(l => `<div class="cd-line"><img src="${IMG(l.p.img, 160, 180)}" alt="">
          <div class="cd-line-info"><a href="${ROOT}product/?id=${l.p.id}">${nm(l.p)}</a><span class="price">${money(l.p.price)}${l.p.compare ? ` <s>${money(l.p.compare)}</s>` : ''}</span>
            ${live ? `<div class="qty"><button data-q="${l.id}" data-d="-1" aria-label="-">−</button><span>${l.qty}</span><button data-q="${l.id}" data-d="1" aria-label="+">+</button></div>` : `<small class="muted">${L('Removed from checkout', 'لن يُحتسب في الدفع')}</small>`}</div>
          <button class="cd-rm" data-rm="${l.id}" aria-label="${L('Remove', 'إزالة')}">${I.trash}</button></div>`).join('')}</div>`;
      }).join('');
    }
    const ups = this.upsells();
    d.querySelector('.cd-upsell').innerHTML = n && ups.length ? `
      <div class="cd-up-head"><h5>${L('Complete your order', 'أكمل طلبك')}</h5><span>${L('Picked from your boutiques and our bestsellers', 'مختارة من بوتيكاتك والأكثر مبيعاً')}</span></div>
      <div class="cd-up-row">${ups.map(p => `<div class="cd-up"><img src="${IMG(p.img, 200, 200)}" alt=""><div><b>${nm(p)}</b><small>${nm(vendorById(p.vendor))}</small><span>${money(p.price)}</span></div><button data-upadd="${p.id}" aria-label="${L('Add', 'أضف')}">${I.plus}</button></div>`).join('')}</div>` : '';
    d.querySelector('.cd-foot').innerHTML = n ? `
      <label class="cd-gift"><input type="checkbox" id="giftWrap"> <span>${I.gift} ${L('Gift wrap the order', 'تغليف الطلب كهدية')} <b>+ ${money(1)}</b></span></label>
      <div class="cd-sum"><span>${L('Subtotal', 'المجموع الفرعي')}</span><b>${money(sub)}</b></div>
      <p class="cd-note">${nV > 1 ? L(`${nV} boutiques, <b>one payment and one delivery</b>. `, `${nV} بوتيكات، <b>دفعة واحدة وتوصيلة واحدة</b>. `) : ''}${L('Delivery calculated at checkout.', 'يُحسب التوصيل عند الدفع.')}</p>
      <a class="btn btn-primary btn-block" href="${ROOT}checkout/">${I.lock} ${L('Secure checkout', 'إتمام الدفع الآمن')} · ${money(sub)}</a>
      <div class="cd-pay"><span>KNET</span><span>Apple Pay</span><span>VISA</span><span>Mastercard</span></div>` : '';
  }
};

function mountCart() {
  const d = document.createElement('aside');
  d.id = 'cartDrawer'; d.className = 'cart-drawer'; d.setAttribute('aria-label', L('Shopping cart', 'سلة التسوق'));
  d.innerHTML = `<div class="cd-scrim" data-close-cart></div><div class="cd-panel">
    <div class="cd-head"><div><h3>${L('Your cart', 'سلتك')}</h3><span class="cd-count"></span></div><button class="icon-btn" data-close-cart aria-label="${L('Close cart', 'إغلاق السلة')}">${I.x}</button></div>
    <div class="cd-ship"></div><div class="cd-scroll"><div class="cd-items"></div><div class="cd-upsell"></div></div><div class="cd-foot"></div></div>`;
  document.body.appendChild(d);
  Cart.render();
}

/* ---------- Proposal guide (floating pill) ---------- */
function mountGuide() {
  if (IN_FRAME || !curScreen) return;
  const prev = SCREENS[screenIdx - 1], next = SCREENS[screenIdx + 1];
  const roles = ['Overview', 'Customer', 'Vendor', 'Mahalli team', 'Live demo'];
  const g = document.createElement('div');
  g.className = 'guide'; g.dir = 'ltr';
  g.innerHTML = `
    <div class="guide-pop" id="guidePop">
      <div class="gp-head"><span class="gp-role">${curScreen.role} · screen ${screenIdx + 1}/${SCREENS.length}</span><h5>${curScreen.title}</h5><p>What this screen shows from your brief:</p></div>
      <ul>${curScreen.notes.map(n => `<li>${I.check}<span>${n}</span></li>`).join('')}</ul>
      <div class="gp-all"><h6>All screens</h6>${roles.map(r => `<div class="gp-role-group"><span>${r}</span>${SCREENS.filter(s => s.role === r).map(s => `<a href="${ROOT}${s.path}" class="${s.key === SCREEN ? 'on' : ''}">${s.title}</a>`).join('')}</div>`).join('')}
      <div class="gp-role-group"><span>Mobile</span><a href="${ROOT}mobile/?s=${SCREEN === 'hub' ? 'store' : SCREEN}">Phone preview of every screen</a></div></div>
    </div>
    <div class="guide-bar">
      ${prev ? `<a class="g-nav" href="${ROOT}${prev.path}" title="Previous: ${prev.title}">${I.left}</a>` : '<span class="g-nav off">' + I.left + '</span>'}
      <button class="g-info" id="guideBtn" aria-expanded="false"><span class="g-dot"></span><span class="g-txt"><small>Prototype · ${curScreen.role}</small><b>${curScreen.title}</b></span>${I.info}</button>
      <div class="g-view" role="group" aria-label="View"><a class="on" href="${ROOT}${curScreen.path}" title="Desktop view">${I.desk}<span>Desktop</span></a><a href="${ROOT}mobile/?s=${SCREEN === 'hub' ? 'store' : SCREEN}" title="Mobile view">${I.phone}<span>Mobile</span></a></div>
      ${next ? `<a class="g-nav" href="${ROOT}${next.path}" title="Next: ${next.title}">${I.right}</a>` : '<span class="g-nav off">' + I.right + '</span>'}
    </div>`;
  document.body.appendChild(g);
  const btn = g.querySelector('#guideBtn'), pop = g.querySelector('#guidePop');
  btn.onclick = e => { e.stopPropagation(); const o = pop.classList.toggle('open'); btn.setAttribute('aria-expanded', o); };
  document.addEventListener('click', e => { if (!e.target.closest('.guide')) { pop.classList.remove('open'); btn.setAttribute('aria-expanded', false); } });
  if (!store.get('guideSeen', false) && SCREEN !== 'hub' && innerWidth > 900) { setTimeout(() => { pop.classList.add('open'); setTimeout(() => pop.classList.remove('open'), 7000); }, 900); store.set('guideSeen', true); }
}

/* ---------- Global delegated events ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-add],[data-upadd],[data-open-cart],[data-close-cart],[data-q],[data-rm],[data-wish]');
  if (!t) return;
  if (t.dataset.add) { e.preventDefault(); Cart.add(t.dataset.add); }
  else if (t.dataset.upadd) { Cart.add(t.dataset.upadd, 1, true); toast(L('Added to your order', 'أضيف إلى طلبك')); }
  else if (t.hasAttribute('data-open-cart')) Cart.open();
  else if (t.hasAttribute('data-close-cart')) Cart.close();
  else if (t.dataset.q) { const l = Cart.items.find(i => i.id === t.dataset.q); Cart.setQty(t.dataset.q, l.qty + +t.dataset.d); }
  else if (t.dataset.rm) Cart.setQty(t.dataset.rm, 0);
  else if (t.dataset.wish) {
    e.preventDefault();
    let w = store.get('wish', []); const id = t.dataset.wish;
    w = w.includes(id) ? w.filter(x => x !== id) : [...w, id]; store.set('wish', w);
    t.classList.toggle('on'); toast(w.includes(id) ? L('Saved to your wishlist', 'أضيف إلى المفضلة') : L('Removed from wishlist', 'أزيل من المفضلة'), I.heart);
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.getElementById('cartDrawer')) Cart.close(); });

/* ---------- Reveal on scroll ---------- */
function initReveal() {
  const els = document.querySelectorAll('.rv:not(.in)');
  if (!('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => io.observe(el));
}

/* ---------- SMS banner + OTP component (simulated SMS gateway) ---------- */
function smsBanner(text, sender = L('Mahalli', 'محلي'), cta = L('Tap to autofill', 'اضغط للتعبئة التلقائية')) {
  let b = document.getElementById('smsBanner');
  if (!b) { b = document.createElement('div'); b.id = 'smsBanner'; b.className = 'sms-banner'; document.body.appendChild(b); }
  b.innerHTML = `<div class="sb-app"><span>💬</span>${L('MESSAGES', 'الرسائل')}<small>${L('now', 'الآن')}</small></div><b>${sender}</b><p>${text}</p>${cta ? `<em>${cta}</em>` : ''}`;
  b.classList.add('show'); clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove('show'), 9000);
  b.onclick = () => b.classList.remove('show');
  return b;
}
function mountOTP(el, { onSuccess }) {
  let code = '', timer, left = 0, attempts = 0;
  el.innerHTML = `<div class="otp">
      <div class="otp-boxes-in" dir="ltr">${Array.from({ length: 6 }, (_, i) => `<input inputmode="numeric" maxlength="1" aria-label="Digit ${i + 1}" autocomplete="${i ? 'off' : 'one-time-code'}">`).join('')}</div>
      <p class="otp-msg" aria-live="polite"></p>
      <div class="otp-foot"><span class="otp-timer"></span><button type="button" class="otp-resend" disabled>${L('Resend code', 'إعادة إرسال الرمز')}</button></div>
    </div>`;
  const ins = [...el.querySelectorAll('input')], msg = el.querySelector('.otp-msg'), tEl = el.querySelector('.otp-timer'), rs = el.querySelector('.otp-resend');
  function send() {
    code = String(Math.floor(100000 + Math.random() * 900000)); attempts = 0;
    ins.forEach(i => { i.value = ''; i.classList.remove('bad', 'good'); }); msg.textContent = ''; msg.className = 'otp-msg';
    const b = smsBanner(L(`${code} is your Mahalli vendor login code. It expires in 5 minutes. Don’t share it with anyone.`, `${code} هو رمز دخولك إلى لوحة تاجر محلي. صالح لمدة ٥ دقائق. لا تشاركه مع أحد.`));
    b.onclick = () => { ins.forEach((i, k) => i.value = code[k]); b.classList.remove('show'); check(); };
    left = 30; rs.disabled = true; clearInterval(timer);
    const tick = () => { tEl.textContent = left > 0 ? L(`Resend in 0:${String(left).padStart(2, '0')}`, `إعادة الإرسال بعد 0:${String(left).padStart(2, '0')}`) : L('Didn’t get it?', 'لم يصلك الرمز؟'); if (left-- <= 0) { clearInterval(timer); rs.disabled = false; } };
    tick(); timer = setInterval(tick, 1000);
    setTimeout(() => ins[0].focus({ preventScroll: true }), 50);
  }
  function check() {
    const v = ins.map(i => i.value).join('');
    if (v.length < 6) return;
    if (v === code) {
      ins.forEach(i => i.classList.add('good')); msg.className = 'otp-msg ok'; msg.textContent = L('Verified', 'تم التحقق'); clearInterval(timer);
      document.getElementById('smsBanner')?.classList.remove('show');
      setTimeout(() => onSuccess && onSuccess(), 650);
    } else {
      attempts++; ins.forEach(i => i.classList.add('bad')); msg.className = 'otp-msg err';
      msg.textContent = attempts >= 3 ? L('Too many attempts. Please request a new code.', 'محاولات كثيرة. اطلب رمزاً جديداً.') : L(`That code isn’t right. ${3 - attempts} attempt${3 - attempts > 1 ? 's' : ''} left.`, `الرمز غير صحيح. تبقّى ${3 - attempts} محاولة.`);
      setTimeout(() => { ins.forEach(i => { i.classList.remove('bad'); i.value = ''; }); ins[0].focus(); }, 700);
      if (attempts >= 3) { rs.disabled = false; clearInterval(timer); tEl.textContent = ''; }
    }
  }
  ins.forEach((inp, k) => {
    inp.addEventListener('input', () => { inp.value = inp.value.replace(/\D/g, '').slice(-1); if (inp.value && k < 5) ins[k + 1].focus(); check(); });
    inp.addEventListener('keydown', e => { if (e.key === 'Backspace' && !inp.value && k) ins[k - 1].focus(); });
    inp.addEventListener('paste', e => { const t = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 6); if (t.length) { e.preventDefault(); ins.forEach((i, j) => i.value = t[j] || ''); check(); } });
  });
  rs.onclick = () => { send(); toast(L('New code sent by SMS', 'تم إرسال رمز جديد')); };
  send();
  return { resend: send };
}

/* ---------- Boot ---------- */
applyLang();
renderSiteChrome();
if (document.body.dataset.cart !== 'off') mountCart();
mountGuide();
document.addEventListener('DOMContentLoaded', initReveal);
if (document.readyState !== 'loading') initReveal();

/* ---------- Commission & balance per boutique (same maths on every screen) ---------- */
function finance(vid) {
  const f = FIN[vid], extra = store.get('payouts', []).filter(p => p.vid === vid).reduce((a, p) => a + p.amount, 0);
  const gross = PRODUCTS.filter(p => p.vendor === vid).reduce((a, p) => a + p.price * p.sold, 0);
  const net = gross - f.discounts - f.refunds - f.cancelled;
  const rate = settings().commission;
  const commission = net * rate / 100, earnings = net - commission, paid = f.paidOut + extra;
  return { gross, discounts: f.discounts, refunds: f.refunds, cancelled: f.cancelled, net, rate, commission, earnings, paid, outstanding: Math.max(0, Math.round((earnings - paid) * 1000) / 1000) };
}
