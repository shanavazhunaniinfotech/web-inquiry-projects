/* Mahalli prototype data. Boutiques, products and prices are placeholders. */
const IMG = (id, w = 600, h) => `https://images.unsplash.com/photo-${id}?w=${w}${h ? `&h=${h}` : ''}&q=72&auto=format&fit=crop`;

/* ---------- Language (English / Arabic + RTL) ---------- */
const LANG = window.FORCE_LANG || (() => { try { return localStorage.getItem('mahalli_lang') || 'en'; } catch (e) { return 'en'; } })();
const AR = LANG === 'ar';
document.documentElement.lang = LANG;
document.documentElement.dir = AR ? 'rtl' : 'ltr';
const L = (en, ar) => (AR && ar ? ar : en);
const nm = o => (AR && o.ar ? o.ar : o.name);

/* ---------- Boutiques (vendors) ---------- */
const VENDORS = [
  { id: 'bayt-studio', name: 'Bayt Studio', ar: 'بيت ستوديو', cat: 'home', area: 'Salmiya', areaAr: 'السالمية', rating: 4.9, reviews: 312, since: 2024, color: '#7a5a3a',
    tagline: 'Calm furniture and hand-thrown ceramics for Kuwaiti homes.', taglineAr: 'أثاث هادئ وخزف مصنوع يدوياً للبيوت الكويتية.', banner: '1524758631624-e2822e304c36', phone: '+965 •••• 1182' },
  { id: 'gadget-corner', name: 'Gadget Corner', ar: 'ركن الأجهزة', cat: 'tech', area: 'Hawally', areaAr: 'حولي', rating: 4.7, reviews: 1204, since: 2023, color: '#2b3a67',
    tagline: 'Audio and wearables, checked by our team before they ship.', taglineAr: 'سماعات وساعات ذكية يفحصها فريقنا قبل الشحن.', banner: '1556740738-b6a63e27c4df', phone: '+965 •••• 7720' },
  { id: 'dar-al-oud', name: 'Dar Al Oud', ar: 'دار العود', cat: 'beauty', area: 'Kuwait City', areaAr: 'مدينة الكويت', rating: 4.9, reviews: 876, since: 2024, color: '#8a3b34',
    tagline: 'Oud, musk and botanical skincare, blended in Kuwait.', taglineAr: 'عود ومسك وعناية طبيعية بالبشرة، مصنوعة في الكويت.', banner: '1612817288484-6f916006741a', phone: '+965 •••• 4471' },
  { id: 'noor-atelier', name: 'Noor Atelier', ar: 'أتيليه نور', cat: 'fashion', area: 'Jabriya', areaAr: 'الجابرية', rating: 4.6, reviews: 541, since: 2025, color: '#3f5f4a',
    tagline: 'Everyday essentials, designed and sewn locally.', taglineAr: 'أساسيات يومية مصممة ومخيطة محلياً.', banner: '1490481651871-ab68de25d43d', phone: '+965 •••• 9034' },
  { id: 'qahwa-house', name: 'Qahwa House', ar: 'بيت القهوة', cat: 'coffee', area: 'Shuwaikh', areaAr: 'الشويخ', rating: 4.9, reviews: 958, since: 2024, color: '#5b3b2a',
    tagline: 'Specialty coffee, roasted every Sunday.', taglineAr: 'قهوة مختصة، تحمَّص كل يوم أحد.', banner: '1447933601403-0c6688de566e', phone: '+965 •••• 3308' }
];

const CATEGORIES = [
  { id: 'home', name: 'Home & Living', ar: 'المنزل والمعيشة', img: '1513694203232-719a280e022f' },
  { id: 'tech', name: 'Electronics', ar: 'إلكترونيات', img: '1505740420928-5e560c06d30e' },
  { id: 'beauty', name: 'Beauty & Fragrance', ar: 'الجمال والعطور', img: '1608528577891-eb055944f2e7' },
  { id: 'fashion', name: 'Fashion', ar: 'أزياء', img: '1490481651871-ab68de25d43d' },
  { id: 'coffee', name: 'Coffee', ar: 'قهوة', img: '1559056199-641a0ac8b55e' }
];

/* price in KWD; stock = units in the Mahalli warehouse; sold = units sold this month */
const PRODUCTS = [
  { id: 'velvet-sofa', name: 'Juniper Velvet 3-Seater Sofa', ar: 'كنبة جونيبر مخمل ٣ مقاعد', vendor: 'bayt-studio', cat: 'home', price: 289, compare: 335, rating: 4.9, reviews: 64, img: '1555041469-a586c61ea9bc', badge: 'best', stock: 5, sold: 7 },
  { id: 'terracotta-sofa', name: 'Terracotta Lounge Sofa', ar: 'كنبة تيراكوتا', vendor: 'bayt-studio', cat: 'home', price: 239, rating: 4.8, reviews: 41, img: '1567016432779-094069958ea5', stock: 3, sold: 4 },
  { id: 'oak-stool', name: 'Pale Oak Counter Stool', ar: 'كرسي بار من خشب البلوط', vendor: 'bayt-studio', cat: 'home', price: 34.5, rating: 4.7, reviews: 88, img: '1503602642458-232111445657', stock: 18, sold: 22 },
  { id: 'shell-chair', name: 'Shell Bar Chair, Matte Black', ar: 'كرسي بار أسود مطفي', vendor: 'bayt-studio', cat: 'home', price: 46, compare: 52, rating: 4.6, reviews: 37, img: '1581539250439-c96689b516dd', stock: 11, sold: 9 },
  { id: 'stone-mug', name: 'Stoneware Mug, Chalk', ar: 'كوب خزفي أبيض', vendor: 'bayt-studio', cat: 'home', price: 5.75, rating: 4.9, reviews: 210, img: '1514228742587-6b1558fcca3d', addon: true, stock: 96, sold: 64 },
  { id: 'cup-set', name: 'Hand-thrown Cup Set of 4', ar: 'طقم ٤ أكواب مصنوعة يدوياً', vendor: 'bayt-studio', cat: 'home', price: 15.5, rating: 4.8, reviews: 96, img: '1610701596007-11502861dcfa', stock: 24, sold: 19 },

  { id: 'steel-watch', name: 'Minimal Steel Watch, White', ar: 'ساعة ستيل بيضاء', vendor: 'gadget-corner', cat: 'tech', price: 57, rating: 4.6, reviews: 152, img: '1523275335684-37898b6baf30', stock: 14, sold: 11 },
  { id: 'over-ear', name: 'Over-Ear Wireless Headphones', ar: 'سماعات رأس لاسلكية', vendor: 'gadget-corner', cat: 'tech', price: 74.5, compare: 89, rating: 4.8, reviews: 411, img: '1505740420928-5e560c06d30e', badge: 'best', stock: 21, sold: 38 },
  { id: 'smartwatch', name: 'Active Smartwatch Series 4', ar: 'ساعة ذكية أكتيف ٤', vendor: 'gadget-corner', cat: 'tech', price: 106, rating: 4.7, reviews: 302, img: '1546868871-7041f2a55e12', badge: 'new', stock: 3, sold: 12 },
  { id: 'studio-phones', name: 'Studio Monitor Headphones', ar: 'سماعات استوديو', vendor: 'gadget-corner', cat: 'tech', price: 45.5, rating: 4.5, reviews: 98, img: '1583394838336-acd977736f90', stock: 30, sold: 8 },

  { id: 'royal-oud', name: 'Royal Oud Eau de Parfum 100ml', ar: 'عطر العود الملكي ١٠٠ مل', vendor: 'dar-al-oud', cat: 'beauty', price: 38.5, rating: 4.9, reviews: 164, img: '1608528577891-eb055944f2e7', badge: 'best', stock: 26, sold: 41 },
  { id: 'glow-serum', name: 'Amber Glow Face Serum 30ml', ar: 'سيروم العنبر للوجه ٣٠ مل', vendor: 'dar-al-oud', cat: 'beauty', price: 14.75, rating: 4.9, reviews: 388, img: '1608571423902-eed4a5ad8108', stock: 48, sold: 57 },
  { id: 'ritual-set', name: 'Oud & Rose Ritual Gift Set', ar: 'طقم هدايا العود والورد', vendor: 'dar-al-oud', cat: 'beauty', price: 28.9, compare: 34.5, rating: 4.8, reviews: 121, img: '1612817288484-6f916006741a', stock: 12, sold: 23 },
  { id: 'musk-lotion', name: 'White Musk Body Lotion 200ml', ar: 'لوشن المسك الأبيض ٢٠٠ مل', vendor: 'dar-al-oud', cat: 'beauty', price: 7.9, rating: 4.7, reviews: 207, img: '1620916566398-39f1143ab7be', addon: true, stock: 70, sold: 46 },

  { id: 'knit-poncho', name: 'Cotton Knit Poncho, Natural', ar: 'بونشو قطني محبوك', vendor: 'noor-atelier', cat: 'fashion', price: 19.75, rating: 4.6, reviews: 58, img: '1434389677669-e08b4cac3105', stock: 17, sold: 6 },
  { id: 'tracksuit', name: 'Saffron Fleece Tracksuit', ar: 'بدلة رياضية زعفراني', vendor: 'noor-atelier', cat: 'fashion', price: 32, compare: 37, rating: 4.5, reviews: 74, img: '1515886657613-9f3515b0c78f', badge: 'new', stock: 12, sold: 9 },
  { id: 'essentials', name: 'Weekend Essentials Bundle', ar: 'مجموعة أساسيات الويكند', vendor: 'noor-atelier', cat: 'fashion', price: 41, rating: 4.7, reviews: 49, img: '1544441893-675973e31985', stock: 7, sold: 5 },
  { id: 'sunglasses', name: 'Classic Black Sunglasses', ar: 'نظارة شمسية سوداء', vendor: 'noor-atelier', cat: 'fashion', price: 13, rating: 4.6, reviews: 133, img: '1572635196237-14b3f281503f', addon: true, stock: 40, sold: 27 },
  { id: 'city-backpack', name: 'City Commuter Backpack, Navy', ar: 'حقيبة ظهر كحلية', vendor: 'noor-atelier', cat: 'fashion', price: 23.9, rating: 4.8, reviews: 205, img: '1553062407-98eeb64c6a62', stock: 25, sold: 14 },

  { id: 'single-origin', name: 'Ethiopia Single Origin, 250g', ar: 'قهوة إثيوبية مختصة ٢٥٠ غ', vendor: 'qahwa-house', cat: 'coffee', price: 6.25, rating: 4.9, reviews: 512, img: '1559056199-641a0ac8b55e', badge: 'best', stock: 140, sold: 118 },
  { id: 'house-blend', name: 'House Espresso Blend, 1kg', ar: 'خلطة إسبريسو ١ كغ', vendor: 'qahwa-house', cat: 'coffee', price: 15.5, rating: 4.8, reviews: 301, img: '1447933601403-0c6688de566e', stock: 52, sold: 37 },
  { id: 'thermal-bottle', name: 'Thermal Bottle 500ml, Sage', ar: 'مطارة حرارية ٥٠٠ مل', vendor: 'qahwa-house', cat: 'coffee', price: 9.75, rating: 4.7, reviews: 145, img: '1602143407151-7111542de6e8', addon: true, stock: 63, sold: 21 }
];

const vendorById = id => VENDORS.find(v => v.id === id);
const productById = id => PRODUCTS.find(p => p.id === id);
const catById = id => CATEGORIES.find(c => c.id === id);
const money = n => {
  const s = Number(n).toLocaleString('en-US', { minimumFractionDigits: 3, maximumFractionDigits: 3 });
  return AR ? `${s} د.ك` : `KWD ${s}`;
};

/* ---------- Settings (editable by admin, saved in this browser) ---------- */
const SETTINGS_DEFAULT = { fee: 30, commission: 10, reminders: [7, 3, 1] };

/* ---------- Subscriptions ----------
   paidUntil: last day the boutique is paid for. override: null (automatic), 'on' or 'off' (admin). */
const DEMO_TODAY = '2026-11-30';
const SUBS_DEFAULT = {
  'bayt-studio':   { paidUntil: '2026-12-21', approved: true, override: null, auto: 'card', last4: '4242' },
  'gadget-corner': { paidUntil: '2026-12-14', approved: true, override: null, auto: 'card', last4: '1881' },
  'dar-al-oud':    { paidUntil: '2026-12-03', approved: true, override: null, auto: null },
  'noor-atelier':  { paidUntil: '2026-12-26', approved: true, override: null, auto: 'card', last4: '0005' },
  'qahwa-house':   { paidUntil: '2026-12-09', approved: true, override: null, auto: null }
};

/* November figures per boutique (deductions and what has already been paid out) */
const FIN = {
  'bayt-studio':   { discounts: 312, refunds: 46, cancelled: 0, paidOut: 3600 },
  'gadget-corner': { discounts: 420.5, refunds: 74.5, cancelled: 57, paidOut: 3800 },
  'dar-al-oud':    { discounts: 86.4, refunds: 38.5, cancelled: 14.75, paidOut: 2577.4 },
  'noor-atelier':  { discounts: 64, refunds: 0, cancelled: 13, paidOut: 900 },
  'qahwa-house':   { discounts: 40, refunds: 15.5, cancelled: 0, paidOut: 1100 }
};
