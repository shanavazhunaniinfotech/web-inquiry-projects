/* Verde Virtus demo: shared data store + site renderer
   Used by the WordPress dashboard demo (../dashboard/) and the live site preview (../preview/).
   Everything is saved in the browser (localStorage) so edits in the dashboard show up on the preview. */
(function () {
  var KEY = 'vv-demo-v1';
  var IMG = '../assets/img/';
  var PARTNER = 'https://www.espressocoffeeshop.com/en/';

  function sec(id, label, layout, style, els) { return { id: id, label: label, layout: layout, style: style, els: els }; }
  var _n = 0;
  function el(type, props) { var o = { id: 'e' + (++_n), type: type }; for (var k in props) o[k] = props[k]; return o; }

  function homeSections() {
    return [
      sec('s-hero', 'Hero', 'split', { bg: '#1f3524', fg: '#f3efe4', pad: 'l' }, [
        el('eyebrow', { text: 'Verde Virtus · Trade supply from Dubrovnik' }),
        el('heading', { text: 'Wholesale matcha, granola & bar supplies for hospitality', tag: 'h1', size: 'xl', align: 'left' }),
        el('text', { text: 'From our bars in Old Town Dubrovnik to yours. Ceremonial matcha, house-baked granola, compostable rice straws and professional coffee equipment for cafés, restaurants, hotels and brands across Croatia.' }),
        el('button', { text: 'Request trade pricing', link: '#quote', variant: 'light' }),
        el('button', { text: 'Browse products', link: '#products', variant: 'ghost' }),
        el('image', { src: IMG + 'shop.webp', alt: 'GreenGo bar in Old Town Dubrovnik' })
      ]),
      sec('s-cats', 'What we supply', 'stack', { bg: '#f6f3ec', fg: '#1b241c', pad: 'm' }, [
        el('eyebrow', { text: 'What we supply' }),
        el('heading', { text: 'Four ranges, one trusted supplier', tag: 'h2', size: 'l', align: 'center' }),
        el('text', { text: 'Everything we serve in our own bars, packed in trade sizes and delivered across Croatia.', align: 'center' }),
        el('categories', {})
      ]),
      sec('s-matcha', 'Wholesale matcha', 'stack', { bg: '#ffffff', fg: '#1b241c', pad: 'm', anchor: 'products' }, [
        el('eyebrow', { text: '01 · Matcha' }),
        el('heading', { text: 'Wholesale matcha', tag: 'h2', size: 'l', align: 'left' }),
        el('text', { text: 'Single-origin Japanese matcha in ceremonial, barista and culinary grades. Consistent colour, smooth taste and steady supply for your menu.' }),
        el('products', { cat: 'matcha', limit: 8 })
      ]),
      sec('s-granola', 'Wholesale granola', 'stack', { bg: '#f6f3ec', fg: '#1b241c', pad: 'm' }, [
        el('eyebrow', { text: '02 · Granola' }),
        el('heading', { text: 'House-baked granola', tag: 'h2', size: 'l', align: 'left' }),
        el('text', { text: 'Small-batch granola baked in Dubrovnik, in 3 kg bulk bags for breakfast buffets, bowls and takeaway.' }),
        el('products', { cat: 'granola', limit: 8 })
      ]),
      sec('s-straws', 'Rice straws', 'stack', { bg: '#ffffff', fg: '#1b241c', pad: 'm' }, [
        el('eyebrow', { text: '03 · Rice straws' }),
        el('heading', { text: 'Rice straws, on request', tag: 'h2', size: 'l', align: 'left' }),
        el('text', { text: 'Plastic-free straws made from rice. They stay firm in cold drinks and are fully compostable.' }),
        el('products', { cat: 'straws', limit: 8 })
      ]),
      sec('s-equipment', 'Bar equipment', 'stack', { bg: '#14231a', fg: '#f3efe4', pad: 'm' }, [
        el('eyebrow', { text: '04 · Bar equipment · with Espresso Coffee Shop' }),
        el('heading', { text: 'Pro coffee equipment for your bar', tag: 'h2', size: 'l', align: 'left' }),
        el('text', { text: 'Machines, grinders and bar tools picked by our baristas. You buy these directly from our partner, Espresso Coffee Shop.' }),
        el('products', { cat: 'equipment', limit: 8 })
      ]),
      sec('s-about', 'About', 'split', { bg: '#f6f3ec', fg: '#1b241c', pad: 'm' }, [
        el('image', { src: IMG + 'people.webp', alt: 'The Verde Virtus team in Dubrovnik' }),
        el('eyebrow', { text: 'About us' }),
        el('heading', { text: 'Born behind the bar', tag: 'h2', size: 'l', align: 'left' }),
        el('text', { text: 'Verde Virtus is a Dubrovnik-based brand built on green living and strength. We run specialty coffee and healthy bars, so every product we supply is one we use every day.' }),
        el('button', { text: 'Contact our team', link: '#quote', variant: 'dark' })
      ]),
      sec('s-cta', 'Trade account CTA', 'stack', { bg: '#1f3524', fg: '#f3efe4', pad: 'm' }, [
        el('heading', { text: 'Open a trade account', tag: 'h2', size: 'l', align: 'center' }),
        el('text', { text: 'Tell us what you need and we will send trade pricing within one working day.', align: 'center' }),
        el('button', { text: 'Request trade pricing', link: '#quote', variant: 'light', align: 'center' })
      ])
    ];
  }

  function simplePage(title, intro, cat) {
    var els = [
      el('eyebrow', { text: 'Verde Virtus' }),
      el('heading', { text: title, tag: 'h1', size: 'xl', align: 'left' }),
      el('text', { text: intro })
    ];
    var s = [sec('s-' + (++_n), 'Page header', 'stack', { bg: '#1f3524', fg: '#f3efe4', pad: 'l' }, els)];
    if (cat) s.push(sec('s-' + (++_n), 'Products', 'stack', { bg: '#ffffff', fg: '#1b241c', pad: 'm' }, [el('products', { cat: cat, limit: 12 })]));
    s.push(sec('s-' + (++_n), 'CTA', 'stack', { bg: '#f6f3ec', fg: '#1b241c', pad: 'm' }, [
      el('heading', { text: 'Ready to order?', tag: 'h2', size: 'l', align: 'center' }),
      el('button', { text: 'Request trade pricing', link: '#quote', variant: 'dark', align: 'center' })
    ]));
    return s;
  }

  function p(id, name, cat, o) {
    var b = { id: id, name: name, cat: cat, type: 'simple', status: 'publish', featured: false, sku: '', price: '', sale: '', stock: 'instock', qty: '', manage: false, moq: '', packs: '', lead: '2–3 working days', url: '', btn: '', short: '', desc: '', img: '', tags: '', date: '2026-11-20', seoTitle: '', seoDesc: '', focus: '' };
    for (var k in o) b[k] = o[k];
    return b;
  }

  function seed() {
    _n = 0;
    return {
      v: 1,
      settings: { title: 'Verde Virtus', tagline: 'Wholesale matcha, granola & bar supplies from Dubrovnik', email: 'info@verdevirtus.hr', user: 'Karla', tz: 'Europe/Zagreb', showPrices: false, currency: '€' },
      cats: [
        { id: 'matcha', name: 'Wholesale Matcha', slug: 'wholesale-matcha', desc: 'Ceremonial, barista and culinary grade matcha in trade sizes.' },
        { id: 'granola', name: 'Wholesale Granola', slug: 'wholesale-granola', desc: 'House-baked granola in 3 kg bulk bags.' },
        { id: 'straws', name: 'Rice Straws', slug: 'rice-straws', desc: 'Compostable rice straws, on open request.' },
        { id: 'equipment', name: 'Bar Equipment', slug: 'bar-equipment', desc: 'Coffee machines and bar tools via our partner, Espresso Coffee Shop.' }
      ],
      products: [
        p(1, 'Ceremonial Grade Matcha – 1 kg', 'matcha', { sku: 'VV-MAT-CER-1000', price: '189', qty: 48, manage: true, moq: '2 kg', packs: '100 g, 500 g, 1 kg', img: IMG + 'p-matcha.webp', featured: true, tags: 'matcha, ceremonial, japan', short: 'Single-origin ceremonial matcha from Uji. Vivid green, naturally sweet and smooth. Made for straight matcha and premium lattes.', desc: '<p>Our ceremonial grade matcha is stone-ground from first-harvest tencha grown in Uji, Japan. It whisks smooth with no bitterness, and it is the same matcha we serve every day at GreenGo in Dubrovnik.</p><ul><li>First harvest, shade grown</li><li>Packed in nitrogen-flushed foil</li><li>Best before: 12 months unopened</li></ul>', seoTitle: 'Wholesale Ceremonial Matcha 1 kg | Verde Virtus Croatia', seoDesc: 'Buy ceremonial grade matcha wholesale for cafés and restaurants in Croatia. Single-origin Uji matcha, 1 kg trade packs, fast delivery from Dubrovnik.', focus: 'wholesale matcha', date: '2026-11-12' }),
        p(2, 'Barista Grade Matcha – 1 kg', 'matcha', { sku: 'VV-MAT-BAR-1000', price: '129', qty: 64, manage: true, moq: '2 kg', packs: '500 g, 1 kg', img: IMG + 'cups-matcha.webp', featured: true, tags: 'matcha, latte', short: 'Bold, bright matcha made for lattes, iced drinks and signature menus. It holds its colour and flavour with milk.', desc: '<p>A barista blend built for milk drinks. Strong enough to come through oat and dairy milk, and smooth enough for iced lattes.</p>', date: '2026-11-12' }),
        p(3, 'Culinary Grade Matcha – 1 kg', 'matcha', { sku: 'VV-MAT-CUL-1000', price: '79', qty: 31, manage: true, moq: '1 kg', packs: '1 kg', img: IMG + 'matcha-culinary.svg', short: 'For baking, smoothies and desserts. Great colour at a kitchen-friendly price.', desc: '<p>Culinary grade matcha for pastry kitchens, smoothie bars and dessert menus.</p>', date: '2026-11-14' }),
        p(4, 'Roasted Hojicha Powder – 500 g', 'matcha', { sku: 'VV-HOJ-500', price: '59', qty: 22, manage: true, moq: '1 kg', packs: '500 g', img: IMG + 'p-hojicha.webp', short: 'Roasted green tea powder with warm, toasty notes and low caffeine. A favourite for evening lattes.', desc: '<p>Hojicha is roasted green tea. It is naturally low in caffeine and has a warm, nutty taste.</p>', date: '2026-11-15' }),
        p(5, 'Classic Oat & Honey Granola – 3 kg', 'granola', { sku: 'VV-GRA-CLS-3', price: '36', qty: 40, manage: true, moq: '2 bags', packs: '3 kg bulk bag', img: IMG + 'granola-classic.svg', featured: true, tags: 'granola, breakfast', short: 'Crunchy oat clusters with local honey and almonds. Baked in small batches in Dubrovnik.', desc: '<p>Our best-selling granola, baked fresh every week in Dubrovnik.</p>', date: '2026-11-18' }),
        p(6, 'Cacao & Hazelnut Granola – 3 kg', 'granola', { sku: 'VV-GRA-CAC-3', price: '41', qty: 18, manage: true, moq: '2 bags', packs: '3 kg bulk bag', img: IMG + 'granola-cacao.svg', short: 'Dark cacao and roasted hazelnuts with a light touch of coconut sugar.', desc: '<p>Rich, chocolatey and not too sweet.</p>', date: '2026-11-18' }),
        p(7, 'Matcha Coconut Granola – 3 kg', 'granola', { sku: 'VV-GRA-MAT-3', price: '44', status: 'draft', stock: 'onbackorder', moq: '2 bags', packs: '3 kg bulk bag', img: IMG + 'granola-matcha.svg', short: 'Our new seasonal blend with ceremonial matcha and toasted coconut. Launching in January.', desc: '<p>Coming soon.</p>', date: '2026-12-02' }),
        p(8, 'Rice Straws 6 mm – 1,000 pcs', 'straws', { sku: 'VV-STR-06-1000', price: '32', qty: 120, manage: true, moq: '5 boxes', packs: '1,000 pcs box', img: IMG + 'straws-6.svg', tags: 'eco, straws', short: 'Standard 6 mm rice straws for cold drinks, cocktails and iced coffee. Plastic-free and compostable.', desc: '<p>Made from rice and tapioca. They stay firm for hours in cold drinks.</p>', date: '2026-11-20' }),
        p(9, 'Rice Straws 12 mm (bubble tea) – 500 pcs', 'straws', { sku: 'VV-STR-12-500', price: '', stock: 'onbackorder', moq: '5 boxes', packs: '500 pcs box', img: IMG + 'straws-12.svg', short: 'Wide 12 mm rice straws for bubble tea and smoothies. Made to order. Ask us for lead times.', desc: '<p>Made to order on open request.</p>', lead: '2–3 weeks', date: '2026-11-20' }),
        p(10, 'Rocket Appartamento Espresso Machine', 'equipment', { type: 'external', sku: 'ECS-ROCKET-APP', price: '1690', url: PARTNER, btn: 'Buy at Espresso Coffee Shop', img: IMG + 'rocket-appartamento.webp', featured: true, short: 'Compact heat-exchanger machine for small bars and pop-ups. Sold and shipped by Espresso Coffee Shop.', date: '2026-11-22' }),
        p(11, 'Rancilio Silvia Pro X', 'equipment', { type: 'external', sku: 'ECS-RANC-SPX', price: '2190', url: PARTNER, btn: 'Buy at Espresso Coffee Shop', img: IMG + 'rancilio-silvia.webp', short: 'Dual-boiler precision for consistent shots at every service. Sold and shipped by Espresso Coffee Shop.', date: '2026-11-22' }),
        p(12, 'Eureka Mignon Specialità Grinder', 'equipment', { type: 'external', sku: 'ECS-EUR-SPEC', price: '549', url: PARTNER, btn: 'Buy at Espresso Coffee Shop', img: IMG + 'eureka-mignon.webp', short: 'Quiet, fast on-demand grinder with stepless adjustment. Sold and shipped by Espresso Coffee Shop.', date: '2026-11-22' }),
        p(13, 'Acaia Pearl Brewing Scale', 'equipment', { type: 'external', sku: 'ECS-ACAIA-PRL', price: '189', url: PARTNER, btn: 'Buy at Espresso Coffee Shop', img: IMG + 'acaia-pearl.webp', short: 'Barista scale with a built-in timer for dialling in espresso and filter. Sold by Espresso Coffee Shop.', date: '2026-11-23' }),
        p(14, 'Fellow Stagg EKG Kettle', 'equipment', { type: 'external', sku: 'ECS-FEL-EKG', price: '199', url: PARTNER, btn: 'Buy at Espresso Coffee Shop', img: IMG + 'fellow-stagg.webp', short: 'Precise pour-over kettle with variable temperature control. Also ideal for whisking matcha at 80°C.', date: '2026-11-23' }),
        p(15, 'Rancilio Bottomless Portafilter', 'equipment', { type: 'external', sku: 'ECS-RANC-BPF', price: '89', url: PARTNER, btn: 'Buy at Espresso Coffee Shop', img: IMG + 'rancilio-portafilter.webp', short: 'See every shot as it extracts. A great training tool for new baristas.', date: '2026-11-23' })
      ],
      inquiries: [
        { id: 1, date: '2026-12-05T09:12', status: 'new', name: 'Ana Kovačić', business: 'Kavana Stradun', type: 'Café', email: 'ana@kavanastradun.example', phone: '+385 91 234 5678', city: 'Dubrovnik', items: [{ pid: 1, qty: 4 }, { pid: 8, qty: 5 }], volume: 'About 4 kg of matcha a month', message: 'Hi! We would like to add matcha lattes to our winter menu. Could you send trade prices for ceremonial matcha and rice straws? We would also love a tasting if possible.', notes: [], source: 'Website · Request trade pricing' },
        { id: 2, date: '2026-12-04T16:40', status: 'new', name: 'Marko Perić', business: 'Lapad Bay Hotel', type: 'Hotel', email: 'fb@lapadbay.example', phone: '+385 98 765 4321', city: 'Dubrovnik', items: [{ pid: 5, qty: 6 }, { pid: 6, qty: 6 }], volume: '12 bags a month (breakfast buffet)', message: 'We are changing our breakfast buffet supplier for 2027 and would like samples of both granolas.', notes: [], source: 'Website · Quote list' },
        { id: 3, date: '2026-12-03T11:05', status: 'read', name: 'Ivana Horvat', business: 'Green Spoon Bistro', type: 'Restaurant', email: 'ivana@greenspoon.example', phone: '+385 95 111 2233', city: 'Split', items: [{ pid: 3, qty: 3 }, { pid: 4, qty: 2 }], volume: 'Monthly order', message: 'Looking for culinary matcha and hojicha for our dessert menu.', notes: [], source: 'Website · Quote list' },
        { id: 4, date: '2026-12-01T14:22', status: 'replied', name: 'Luka Babić', business: 'Brew & Bloom', type: 'Café', email: 'luka@brewbloom.example', phone: '+385 99 444 5566', city: 'Zagreb', items: [{ pid: 2, qty: 5 }, { pid: 9, qty: 4 }], volume: '5 kg barista matcha a month', message: 'Do you deliver to Zagreb? We need barista matcha and bubble tea straws.', notes: [{ t: 'Sent price list and delivery info for Zagreb.', date: '2026-12-01T17:03', by: 'Karla' }], source: 'Website · Quote list' },
        { id: 5, date: '2026-11-28T10:30', status: 'quoted', name: 'Sara Marić', business: 'Hvar Sunset Beach Club', type: 'Bar', email: 'sara@hvarsunset.example', phone: '+385 91 777 8899', city: 'Hvar', items: [{ pid: 8, qty: 20 }], volume: 'Seasonal (May–October)', message: 'We need around 20,000 straws for next season, delivered in April.', notes: [{ t: 'Quote sent: 20 boxes, delivery in April 2027.', date: '2026-11-29T09:15', by: 'Karla' }], source: 'Website · Request trade pricing' },
        { id: 6, date: '2026-11-24T08:50', status: 'closed', name: 'Petra Jurić', business: 'Nest Coworking', type: 'Office', email: 'petra@nestcowork.example', phone: '+385 92 333 4455', city: 'Rijeka', items: [{ pid: 5, qty: 2 }], volume: 'One-off', message: 'Granola for our team kitchen.', notes: [{ t: 'Order delivered. Closed.', date: '2026-11-27T12:00', by: 'Karla' }], source: 'Website · Quote list' }
      ],
      pages: [
        { id: 'home', title: 'Home', slug: '', status: 'publish', date: '2026-12-05', front: true, sections: homeSections() },
        { id: 'matcha', title: 'Wholesale Matcha', slug: 'wholesale-matcha', status: 'publish', date: '2026-12-03', sections: simplePage('Wholesale Matcha', 'Ceremonial, barista and culinary grade matcha for cafés, restaurants and brands.', 'matcha') },
        { id: 'granola', title: 'Wholesale Granola', slug: 'wholesale-granola', status: 'publish', date: '2026-12-03', sections: simplePage('Wholesale Granola', 'Small-batch granola baked in Dubrovnik, in 3 kg bulk bags.', 'granola') },
        { id: 'straws', title: 'Rice Straws', slug: 'rice-straws', status: 'publish', date: '2026-12-03', sections: simplePage('Rice Straws', 'Plastic-free, compostable straws made from rice. Available on request.', 'straws') },
        { id: 'equipment', title: 'Bar Equipment', slug: 'bar-equipment', status: 'publish', date: '2026-12-03', sections: simplePage('Bar Equipment', 'Professional coffee equipment for bars, sold by our partner Espresso Coffee Shop.', 'equipment') },
        { id: 'about', title: 'About Us', slug: 'about', status: 'publish', date: '2026-12-02', sections: simplePage('About Verde Virtus', 'A Dubrovnik-based brand built on green living and strength. We run specialty coffee and healthy bars, and we supply the products we love to other businesses.') },
        { id: 'contact', title: 'Contact', slug: 'contact', status: 'publish', date: '2026-12-02', sections: simplePage('Contact us', 'Getaldićeva 12, 20000 Dubrovnik · info@verdevirtus.hr. Send us your request and we reply within one working day.') },
        { id: 'terms', title: 'Terms of Trade', slug: 'terms-of-trade', status: 'draft', date: '2026-12-04', sections: simplePage('Terms of Trade', 'Payment terms, delivery and returns for trade customers.') },
        { id: 'privacy', title: 'Privacy Policy', slug: 'privacy-policy', status: 'publish', date: '2026-11-30', sections: simplePage('Privacy Policy', 'How we collect and use your information.') }
      ],
      posts: [
        { id: 1, title: 'How to choose the right matcha grade for your café', status: 'publish', date: '2026-11-30', cat: 'Guides' },
        { id: 2, title: 'Why we switched to rice straws in all our bars', status: 'draft', date: '2026-12-04', cat: 'News' }
      ],
      media: [],
      users: [
        { id: 1, login: 'karla', name: 'Karla', email: 'info@verdevirtus.hr', role: 'Administrator', posts: 2 },
        { id: 2, login: 'vv-team', name: 'Verde Virtus Team', email: 'team@verdevirtus.example', role: 'Shop manager', posts: 0 },
        { id: 3, login: 'brewbloom', name: 'Luka Babić (Brew & Bloom)', email: 'luka@brewbloom.example', role: 'Trade customer', posts: 0 }
      ],
      plugins: [
        { id: 'woo', name: 'WooCommerce', desc: 'An e-commerce toolkit that helps you sell anything. Manages your products, categories and stock.', ver: '10.4', active: true },
        { id: 'forms', name: 'Fluent Forms', desc: 'Collects the "Request trade pricing" and quote list forms and saves every entry as a Trade Inquiry.', ver: '6.1', active: true },
        { id: 'seo', name: 'Rank Math SEO', desc: 'Google titles, descriptions, sitemaps and schema so businesses can find Verde Virtus on Google.', ver: '1.0', active: true },
        { id: 'wholesale', name: 'B2B Wholesale Suite', desc: 'Trade customer accounts, wholesale prices and minimum order quantities (ready for phase 2).', ver: '2.3', active: false },
        { id: 'cache', name: 'LiteSpeed Cache', desc: 'Page caching and image optimisation for fast loading on Bluehost.', ver: '7.2', active: true },
        { id: 'security', name: 'Wordfence Security', desc: 'Firewall and login security.', ver: '8.1', active: true },
        { id: 'backup', name: 'UpdraftPlus Backup', desc: 'Automatic daily backups to cloud storage.', ver: '1.25', active: true }
      ],
      activity: [
        { t: 'Inquiry received from <b>Kavana Stradun</b>', date: '2026-12-05T09:12' },
        { t: 'Page <b>Home</b> updated in Bricks', date: '2026-12-05T08:40' },
        { t: 'Inquiry received from <b>Lapad Bay Hotel</b>', date: '2026-12-04T16:40' },
        { t: 'Product <b>Matcha Coconut Granola – 3 kg</b> saved as draft', date: '2026-12-02T15:10' },
        { t: 'Reply sent to <b>Brew & Bloom</b>', date: '2026-12-01T17:03' }
      ],
      nextId: { product: 16, inquiry: 7, user: 4, media: 1, post: 3, el: 500 }
    };
  }

  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) return s; } catch (e) {}
    var d = seed(); save(d); return d;
  }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { console.warn('Could not save demo data', e); } }
  function reset() { localStorage.removeItem(KEY); return load(); }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function money(st, v) { if (v === '' || v == null) return ''; var n = parseFloat(v); if (isNaN(n)) return ''; return st.settings.currency + n.toLocaleString('en-GB', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); }
  function cat(st, id) { for (var i = 0; i < st.cats.length; i++) if (st.cats[i].id === id) return st.cats[i]; return { id: id, name: id }; }
  function product(st, id) { id = +id; for (var i = 0; i < st.products.length; i++) if (st.products[i].id === id) return st.products[i]; return null; }
  function allMedia(st) {
    var seen = {}, out = [];
    st.products.forEach(function (p) { if (p.img && !seen[p.img]) { seen[p.img] = 1; out.push({ id: 'p' + p.id, src: p.img, title: p.name, alt: p.name, date: p.date }); } });
    [['shop.webp', 'GreenGo bar, Old Town Dubrovnik'], ['people.webp', 'Our team'], ['cups-matcha.webp', 'Matcha and cold brew']].forEach(function (m) { var src = IMG + m[0]; if (!seen[src]) { seen[src] = 1; out.push({ id: m[0], src: src, title: m[1], alt: m[1], date: '2026-11-12' }); } });
    return st.media.concat(out);
  }

  /* ---------- Site renderer (shared by Bricks canvas and live preview) ---------- */
  function renderCard(st, p, builder) {
    var c = cat(st, p.cat), ext = p.type === 'external';
    var price = st.settings.showPrices && p.price ? money(st, p.price) + (ext ? '' : ' <small>/ unit, ex. VAT</small>') : (ext ? (p.price ? 'from ' + money(st, p.price) : '') : (p.price ? 'Trade price on request' : 'Price on request'));
    if (ext && p.price) price = money(st, p.price);
    var meta = ext ? '<span class="vvs-partner"><i></i>Partner · Espresso Coffee Shop</span>' : '<span>MOQ ' + esc(p.moq || '—') + '</span><span>' + esc(p.packs || '') + '</span>';
    var action = ext
      ? '<a class="vvs-cbtn vvs-cbtn--ext" href="' + esc(p.url || PARTNER) + '" target="_blank" rel="noopener"' + (builder ? ' tabindex="-1"' : '') + '>' + esc(p.btn || 'Buy at Espresso Coffee Shop') + ' <span aria-hidden="true">↗</span></a>'
      : '<button type="button" class="vvs-cbtn" data-quote="' + p.id + '">Add to quote list</button>';
    return '<article class="vvs-card' + (ext ? ' is-ext' : '') + '">' +
      '<div class="vvs-card-img">' + (p.img ? '<img src="' + esc(p.img) + '" alt="' + esc(p.name) + '" loading="lazy">' : '') + (p.stock === 'onbackorder' ? '<span class="vvs-tag">Made to order</span>' : '') + (p.featured && !ext ? '<span class="vvs-tag vvs-tag--best">Best seller</span>' : '') + '</div>' +
      '<div class="vvs-card-body"><span class="vvs-card-cat">' + esc(c.name) + '</span><h3>' + esc(p.name) + '</h3><p>' + esc(p.short) + '</p>' +
      '<div class="vvs-card-meta">' + meta + '</div>' +
      '<div class="vvs-card-foot"><span class="vvs-price">' + price + '</span>' + action + '</div></div></article>';
  }

  function renderEl(st, e, builder) {
    var a = e.align ? ' style="text-align:' + e.align + '"' : '';
    var d = ' data-el="' + e.id + '"';
    switch (e.type) {
      case 'eyebrow': return '<p class="vvs-eyebrow"' + d + a + '>' + esc(e.text) + '</p>';
      case 'heading': var t = e.tag || 'h2'; return '<' + t + ' class="vvs-h vvs-h--' + (e.size || 'l') + '"' + d + a + (e.color ? ' style="text-align:' + (e.align || 'left') + ';color:' + e.color + '"' : '') + '>' + esc(e.text) + '</' + t + '>';
      case 'text': return '<p class="vvs-p"' + d + a + '>' + esc(e.text) + '</p>';
      case 'button': return '<a class="vvs-btn vvs-btn--' + (e.variant || 'dark') + '" href="' + esc(e.link || '#') + '"' + d + '>' + esc(e.text) + '</a>';
      case 'image': return '<figure class="vvs-img"' + d + '><img src="' + esc(e.src) + '" alt="' + esc(e.alt || '') + '"></figure>';
      case 'spacer': return '<div class="vvs-spacer"' + d + '></div>';
      case 'categories':
        return '<div class="vvs-cats"' + d + '>' + st.cats.map(function (c) {
          var ps = st.products.filter(function (p) { return p.cat === c.id && p.status === 'publish'; });
          var img = ps[0] ? ps[0].img : '';
          return '<a class="vvs-cat" href="#cat-' + c.id + '"><div class="vvs-cat-img">' + (img ? '<img src="' + esc(img) + '" alt="">' : '') + '</div><div class="vvs-cat-body"><h3>' + esc(c.name) + '</h3><p>' + esc(c.desc || '') + '</p><span>' + ps.length + ' products →</span></div></a>';
        }).join('') + '</div>';
      case 'products':
        var list = st.products.filter(function (p) { return p.status === 'publish' && (e.cat === 'all' || !e.cat || p.cat === e.cat); }).slice(0, e.limit || 8);
        return '<div class="vvs-grid" id="cat-' + esc(e.cat || 'all') + '"' + d + '>' + (list.length ? list.map(function (p) { return renderCard(st, p, builder); }).join('') : '<p class="vvs-empty">No published products in this category yet.</p>') + '</div>';
    }
    return '';
  }

  function renderSection(st, s, builder) {
    var st_ = s.style || {};
    var cls = 'vvs-sec vvs-' + (s.layout || 'stack') + ' vvs-pad-' + (st_.pad || 'm') + (isDark(st_.bg) ? ' is-dark' : '');
    var style = 'background:' + (st_.bg || '#fff') + ';color:' + (st_.fg || '#1b241c');
    var inner;
    if (s.layout === 'split') {
      var media = [], body = [];
      var imgFirst = s.els.length && s.els[0].type === 'image';
      s.els.forEach(function (e) { (e.type === 'image' ? media : body).push(e); });
      var mh = '<div class="vvs-col vvs-col--media">' + media.map(function (e) { return renderEl(st, e, builder); }).join('') + '</div>';
      var bh = '<div class="vvs-col">' + group(st, body, builder) + '</div>';
      inner = imgFirst ? mh + bh : bh + mh;
    } else inner = group(st, s.els, builder);
    return '<section class="' + cls + '" style="' + style + '" data-sec="' + s.id + '"' + (st_.anchor ? ' id="' + st_.anchor + '"' : '') + '><div class="vvs-wrap">' + inner + '</div></section>';
  }
  function group(st, els, builder) {
    var out = '', btns = [];
    function flush() { if (btns.length) { var al = btns[0].align === 'center' ? ' style="justify-content:center"' : ''; out += '<div class="vvs-btns"' + al + '>' + btns.map(function (b) { return renderEl(st, b, builder); }).join('') + '</div>'; btns = []; } }
    els.forEach(function (e) { if (e.type === 'button') btns.push(e); else { flush(); out += renderEl(st, e, builder); } });
    flush();
    return out;
  }
  function isDark(hex) { if (!hex || hex[0] !== '#' || hex.length < 7) return false; var r = parseInt(hex.substr(1, 2), 16), g = parseInt(hex.substr(3, 2), 16), b = parseInt(hex.substr(5, 2), 16); return (r * 299 + g * 587 + b * 114) / 1000 < 128; }
  function renderPage(st, page, builder) { return page.sections.map(function (s) { return renderSection(st, s, builder); }).join(''); }

  window.VV = { load: load, save: save, reset: reset, esc: esc, money: money, cat: cat, product: product, allMedia: allMedia, renderPage: renderPage, renderSection: renderSection, renderCard: renderCard, IMG: IMG, PARTNER: PARTNER, KEY: KEY };
})();
