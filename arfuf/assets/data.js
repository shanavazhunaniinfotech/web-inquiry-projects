/* Arfuf design prototype — placeholder boutiques, products and prices (KWD). */
const IMG = (id, w = 600, h) => `https://images.unsplash.com/photo-${id}?w=${w}${h ? `&h=${h}` : ''}&q=72&auto=format&fit=crop`;

const CATS = [
  { id: 'abayas', en: 'Abayas', ar: 'عبايات', img: '1585487000160-6ebcfceb0d03', icon: 'abaya' },
  { id: 'perfume', en: 'Perfume', ar: 'عطور', img: '1608528577891-eb055944f2e7', icon: 'perfume' },
  { id: 'beauty', en: 'Beauty', ar: 'تجميل وعناية', img: '1596462502278-27bfdc403348', icon: 'beauty' },
  { id: 'fashion', en: 'Women', ar: 'أزياء نسائية', img: '1591369822096-ffd140ec948f', icon: 'dress' },
  { id: 'men', en: 'Men', ar: 'رجالي', img: '1617137968427-85924c800a22', icon: 'shirt' },
  { id: 'accessories', en: 'Jewellery', ar: 'مجوهرات', img: '1515562141207-7a88fb7ce338', icon: 'gem' },
  { id: 'home', en: 'Home', ar: 'المنزل', img: '1586023492125-27b2c045efd7', icon: 'home' },
  { id: 'sweets', en: 'Sweets', ar: 'حلويات', img: '1558961363-fa8fdf82db35', icon: 'cake' },
  { id: 'kids', en: 'Kids', ar: 'أطفال', img: '1515488042361-ee00e0ddd4e4', icon: 'kid' },
  { id: 'flowers', en: 'Flowers', ar: 'ورود', img: '1561181286-d3fee7d55364', icon: 'flower' },
  { id: 'electronics', en: 'Electronics', ar: 'إلكترونيات', img: '1505740420928-5e560c06d30e', icon: 'tech' }
];

const BOUTIQUES = [
  { id: 'noor-abayas', en: 'Noor Abayas', ar: 'عبايات نور', mono: 'ن', monoEn: 'N', cat: 'abayas', color: '#3B2A21',
    tag: { en: 'Modern abayas, tailored in Kuwait.', ar: 'عبايات عصرية بتفصيل كويتي.' },
    cover: '1618244972963-dbee1a7edc95', rating: 4.9, reviews: 1240, followers: 18200, sales: 9200, since: 2022, kuwait: true, isNew: false },
  { id: 'dar-al-oud', en: 'Dar Al Oud', ar: 'دار العود', mono: 'د', monoEn: 'D', cat: 'perfume', color: '#6B3F2A',
    tag: { en: 'Oud, musk and bakhoor, blended by hand.', ar: 'عود ومسك وبخور بخلطات يدوية.' },
    cover: '1588405748880-12d1d2a59f75', rating: 4.8, reviews: 2310, followers: 24500, sales: 12800, since: 2021, kuwait: true, isNew: false },
  { id: 'halwa-house', en: 'Halwa House', ar: 'بيت الحلوى', mono: 'ح', monoEn: 'H', cat: 'sweets', color: '#9C6B3A',
    tag: { en: 'Home-kitchen sweets, baked every morning.', ar: 'حلويات البيت، تُخبز كل صباح.' },
    cover: '1563729784474-d77dbb933a9e', rating: 4.9, reviews: 1980, followers: 15100, sales: 8800, since: 2023, kuwait: true, isNew: false },
  { id: 'gadget-corner', en: 'Gadget Corner', ar: 'ركن الأجهزة', mono: 'ر', monoEn: 'G', cat: 'electronics', color: '#2B3A55',
    tag: { en: 'Audio and wearables, checked before they ship.', ar: 'سماعات وساعات ذكية مفحوصة قبل الشحن.' },
    cover: '1583394838336-acd977736f90', rating: 4.6, reviews: 980, followers: 12000, sales: 7400, since: 2021, kuwait: false, isNew: false },
  { id: 'lulu-beauty', en: 'Lulu Beauty', ar: 'لولو بيوتي', mono: 'ل', monoEn: 'L', cat: 'beauty', color: '#B0645A',
    tag: { en: 'Everyday makeup and skincare, picked with care.', ar: 'مكياج وعناية يومية مختارة بعناية.' },
    cover: '1596462502278-27bfdc403348', rating: 4.7, reviews: 860, followers: 9100, sales: 6100, since: 2022, kuwait: false, isNew: false },
  { id: 'qamar-jewels', en: 'Qamar Jewels', ar: 'قمر للمجوهرات', mono: 'ق', monoEn: 'Q', cat: 'accessories', color: '#9A7434',
    tag: { en: 'Pearls and fine pieces for every occasion.', ar: 'لؤلؤ وقطع ناعمة لكل مناسبة.' },
    cover: '1515562141207-7a88fb7ce338', rating: 4.8, reviews: 690, followers: 11000, sales: 5600, since: 2022, kuwait: true, isNew: false },
  { id: 'sadu-home', en: 'Sadu Home', ar: 'سدو هوم', mono: 'س', monoEn: 'S', cat: 'home', color: '#7A5A3A',
    tag: { en: 'Calm furniture and ceramics for Kuwaiti homes.', ar: 'أثاث هادئ وخزف للبيوت الكويتية.' },
    cover: '1616486338812-3dadae4b4ace', rating: 4.8, reviews: 540, followers: 6400, sales: 4300, since: 2023, kuwait: true, isNew: false },
  { id: 'layla-studio', en: 'Layla Studio', ar: 'ليلى ستوديو', mono: 'ل', monoEn: 'L', cat: 'fashion', color: '#5E4B6B',
    tag: { en: 'Easy dresses and bags for everyday.', ar: 'فساتين وحقائب يومية مريحة.' },
    cover: '1617019114583-affb34d1b3cd', rating: 4.6, reviews: 430, followers: 5200, sales: 3900, since: 2024, kuwait: false, isNew: false },
  { id: 'wasm', en: 'Wasm Menswear', ar: 'وسم للرجال', mono: 'و', monoEn: 'W', cat: 'men', color: '#2F3B45',
    tag: { en: 'Sharp tailoring and weekend basics.', ar: 'تفصيل أنيق وأساسيات الويكند.' },
    cover: '1507679799987-c73779587ccf', rating: 4.5, reviews: 380, followers: 4400, sales: 2800, since: 2024, kuwait: false, isNew: false },
  { id: 'little-bayt', en: 'Little Bayt', ar: 'بيت الصغار', mono: 'ب', monoEn: 'B', cat: 'kids', color: '#4E7A6B',
    tag: { en: 'Soft toys and outfits for little ones.', ar: 'ألعاب وملابس ناعمة للصغار.' },
    cover: '1515488042361-ee00e0ddd4e4', rating: 4.7, reviews: 120, followers: 1800, sales: 900, since: 2026, kuwait: true, isNew: true },
  { id: 'shamaa', en: 'Shamaa Candles', ar: 'شمعة', mono: 'ش', monoEn: 'S', cat: 'home', color: '#8A6A4F',
    tag: { en: 'Hand-poured candles with oud and amber.', ar: 'شموع مصبوبة يدوياً بالعود والعنبر.' },
    cover: '1603006905003-be475563bc59', rating: 4.9, reviews: 150, followers: 2100, sales: 1100, since: 2026, kuwait: true, isNew: true },
  { id: 'ward', en: 'Ward Florals', ar: 'ورد', mono: 'و', monoEn: 'W', cat: 'flowers', color: '#A2506A',
    tag: { en: 'Fresh bouquets, delivered the same day.', ar: 'باقات طازجة بتوصيل في نفس اليوم.' },
    cover: '1490750967868-88aa4486c946', rating: 4.8, reviews: 95, followers: 1500, sales: 700, since: 2026, kuwait: true, isNew: true }
];

const PRODUCTS = [
  { id: 'burgundy-abaya', b: 'noor-abayas', en: 'Burgundy Pleated Abaya', ar: 'عباية خمري بكسرات', price: 38.5, img: '1585487000160-6ebcfceb0d03', rating: 4.9, sold: 320, tags: ['best', 'exclusive'] },
  { id: 'olive-set', b: 'noor-abayas', en: 'Olive Long Set with Coat', ar: 'طقم زيتي طويل مع معطف', price: 45, compare: 52, img: '1618244972963-dbee1a7edc95', rating: 4.8, sold: 210, tags: ['best'] },
  { id: 'linen-kaftan', b: 'noor-abayas', en: 'White Linen Kaftan', ar: 'قفطان كتان أبيض', price: 29.75, img: '1617019114583-affb34d1b3cd', rating: 4.8, sold: 140, tags: ['new'] },
  { id: 'sky-coat', b: 'noor-abayas', en: 'Sky Blue Open Abaya', ar: 'عباية مفتوحة أزرق سماوي', price: 41, img: '1539109136881-3be0616acf4b', rating: 4.7, sold: 96, tags: ['new'] },

  { id: 'royal-oud', b: 'dar-al-oud', en: 'Royal Oud Eau de Parfum 100ml', ar: 'عطر العود الملكي ١٠٠ مل', price: 38.5, img: '1608528577891-eb055944f2e7', rating: 4.9, sold: 610, tags: ['best', 'exclusive'] },
  { id: 'amber-night', b: 'dar-al-oud', en: 'Amber Night Perfume 75ml', ar: 'عطر ليلة العنبر ٧٥ مل', price: 26, img: '1588405748880-12d1d2a59f75', rating: 4.8, sold: 420, tags: ['best'] },
  { id: 'ritual-set', b: 'dar-al-oud', en: 'Oud & Rose Gift Set', ar: 'طقم هدايا العود والورد', price: 28.9, compare: 34.5, img: '1612817288484-6f916006741a', rating: 4.8, sold: 230, tags: [] },

  { id: 'choc-cookies', b: 'halwa-house', en: 'Chocolate Chip Cookies, box of 12', ar: 'كوكيز بالشوكولاتة، ١٢ حبة', price: 4.5, img: '1558961363-fa8fdf82db35', rating: 4.9, sold: 880, tags: ['best', 'addon'] },
  { id: 'rose-cupcakes', b: 'halwa-house', en: 'Rose & Strawberry Cupcakes, 6 pcs', ar: 'كب كيك الورد والفراولة، ٦ حبات', price: 6.25, img: '1563729784474-d77dbb933a9e', rating: 4.9, sold: 540, tags: ['best'] },
  { id: 'panna-cotta', b: 'halwa-house', en: 'Strawberry Panna Cotta Cups, 4 pcs', ar: 'بانا كوتا بالفراولة، ٤ أكواب', price: 5.5, img: '1488477181946-6428a0291777', rating: 4.8, sold: 300, tags: ['addon', 'new'] },
  { id: 'donut-box', b: 'halwa-house', en: 'Sprinkle Donut Box, 6 pcs', ar: 'علبة دونات ملونة، ٦ حبات', price: 3.75, img: '1551024601-bec78aea704b', rating: 4.7, sold: 410, tags: ['addon'] },

  { id: 'over-ear', b: 'gadget-corner', en: 'Over-Ear Wireless Headphones', ar: 'سماعات رأس لاسلكية', price: 24.5, compare: 29, img: '1505740420928-5e560c06d30e', rating: 4.8, sold: 390, tags: ['best'] },
  { id: 'smartwatch', b: 'gadget-corner', en: 'Active Smartwatch', ar: 'ساعة ذكية أكتيف', price: 32, img: '1546868871-7041f2a55e12', rating: 4.7, sold: 260, tags: ['new'] },
  { id: 'studio-phones', b: 'gadget-corner', en: 'Studio Monitor Headphones', ar: 'سماعات استوديو', price: 19.9, img: '1583394838336-acd977736f90', rating: 4.5, sold: 120, tags: [] },

  { id: 'makeup-kit', b: 'lulu-beauty', en: 'Rose Gold Makeup Kit', ar: 'طقم مكياج روز جولد', price: 16.5, img: '1596462502278-27bfdc403348', rating: 4.7, sold: 330, tags: ['best'] },
  { id: 'glow-serum', b: 'lulu-beauty', en: 'Amber Glow Face Serum 30ml', ar: 'سيروم العنبر للوجه ٣٠ مل', price: 9.75, img: '1608571423902-eed4a5ad8108', rating: 4.9, sold: 450, tags: ['best', 'addon'] },
  { id: 'musk-lotion', b: 'lulu-beauty', en: 'White Musk Body Lotion', ar: 'لوشن المسك الأبيض', price: 4.9, img: '1620916566398-39f1143ab7be', rating: 4.7, sold: 280, tags: ['addon'] },

  { id: 'pearl-necklace', b: 'qamar-jewels', en: 'Freshwater Pearl Necklace', ar: 'عقد لؤلؤ طبيعي', price: 65, img: '1515562141207-7a88fb7ce338', rating: 4.9, sold: 140, tags: ['exclusive'] },
  { id: 'layered-chain', b: 'qamar-jewels', en: 'Layered Gold Chain', ar: 'سلسلة ذهبية متعددة الطبقات', price: 22, img: '1599643478518-a784e5dc4c8f', rating: 4.7, sold: 190, tags: ['new'] },
  { id: 'halo-ring', b: 'qamar-jewels', en: 'Halo Stone Ring', ar: 'خاتم هالة', price: 48, img: '1605100804763-247f67b3557e', rating: 4.8, sold: 85, tags: [] },
  { id: 'steel-watch', b: 'qamar-jewels', en: 'Minimal Steel Watch', ar: 'ساعة ستيل ناعمة', price: 27.5, img: '1523275335684-37898b6baf30', rating: 4.6, sold: 120, tags: [] },

  { id: 'yellow-chair', b: 'sadu-home', en: 'Mustard Lounge Chair', ar: 'كرسي استرخاء خردلي', price: 89, img: '1586023492125-27b2c045efd7', rating: 4.8, sold: 46, tags: ['exclusive'] },
  { id: 'oak-stool', b: 'sadu-home', en: 'Pale Oak Counter Stool', ar: 'كرسي بار من خشب البلوط', price: 34.5, img: '1503602642458-232111445657', rating: 4.7, sold: 70, tags: [] },
  { id: 'cup-set', b: 'sadu-home', en: 'Hand-thrown Cup Set of 4', ar: 'طقم ٤ أكواب يدوية', price: 15.5, img: '1610701596007-11502861dcfa', rating: 4.8, sold: 160, tags: ['new'] },
  { id: 'stone-mug', b: 'sadu-home', en: 'Stoneware Mug, Chalk', ar: 'كوب خزفي أبيض', price: 3.75, img: '1514228742587-6b1558fcca3d', rating: 4.9, sold: 300, tags: ['addon'] },

  { id: 'denim-dress', b: 'layla-studio', en: 'Soft Denim Shirt Dress', ar: 'فستان جينز ناعم', price: 18.5, img: '1591369822096-ffd140ec948f', rating: 4.6, sold: 140, tags: ['new'] },
  { id: 'red-gown', b: 'layla-studio', en: 'Flowing Red Evening Gown', ar: 'فستان سهرة أحمر', price: 54, compare: 62, img: '1595777457583-95e059d581b8', rating: 4.7, sold: 60, tags: [] },
  { id: 'tan-bag', b: 'layla-studio', en: 'Tan Leather Crossbody Bag', ar: 'حقيبة كتف جلد بني', price: 24, img: '1600857062241-98e5dba7f214', rating: 4.8, sold: 210, tags: ['best'] },
  { id: 'knit-poncho', b: 'layla-studio', en: 'Cotton Knit Poncho', ar: 'بونشو قطني محبوك', price: 15.75, img: '1434389677669-e08b4cac3105', rating: 4.6, sold: 90, tags: [] },

  { id: 'navy-suit', b: 'wasm', en: 'Navy Two-Piece Suit', ar: 'بدلة كحلية قطعتين', price: 79, img: '1617137968427-85924c800a22', rating: 4.6, sold: 55, tags: [] },
  { id: 'check-suit', b: 'wasm', en: 'Blue Check Three-Piece Suit', ar: 'بدلة مربعات زرقاء ٣ قطع', price: 95, img: '1594938298603-c8148c4dae35', rating: 4.5, sold: 32, tags: ['new'] },
  { id: 'black-tee', b: 'wasm', en: 'Oversized Piped Tee, Black', ar: 'تيشيرت أسود واسع', price: 7.5, img: '1622519407650-3df9883f76a5', rating: 4.6, sold: 260, tags: ['addon'] },
  { id: 'sunglasses', b: 'wasm', en: 'Classic Black Sunglasses', ar: 'نظارة شمسية سوداء', price: 9, img: '1572635196237-14b3f281503f', rating: 4.6, sold: 180, tags: ['addon'] },

  { id: 'toy-set', b: 'little-bayt', en: 'Soft Animal Friends Set', ar: 'مجموعة حيوانات ناعمة', price: 12.5, img: '1515488042361-ee00e0ddd4e4', rating: 4.8, sold: 40, tags: ['new'] },
  { id: 'boy-outfit', b: 'little-bayt', en: 'Little Gent Cardigan Outfit', ar: 'طقم كارديجان للأولاد', price: 14, img: '1519238263530-99bdd11df2ea', rating: 4.7, sold: 28, tags: ['new'] },

  { id: 'oud-candle', b: 'shamaa', en: 'Oud & Amber Candle, 300g', ar: 'شمعة العود والعنبر ٣٠٠ غ', price: 8.5, img: '1602874801007-bd458bb1b8b6', rating: 4.9, sold: 70, tags: ['new', 'addon'] },
  { id: 'cozy-candle', b: 'shamaa', en: 'Winter Musk Candle, 300g', ar: 'شمعة مسك الشتاء ٣٠٠ غ', price: 8.5, img: '1603006905003-be475563bc59', rating: 4.9, sold: 55, tags: ['new'] },

  { id: 'tulips', b: 'ward', en: 'Pink Tulip Bouquet', ar: 'باقة توليب وردي', price: 11, img: '1561181286-d3fee7d55364', rating: 4.8, sold: 60, tags: ['new', 'addon'] },
  { id: 'sunny-poppies', b: 'ward', en: 'Golden Poppy Bunch', ar: 'باقة خشخاش ذهبي', price: 9.5, img: '1490750967868-88aa4486c946', rating: 4.7, sold: 30, tags: ['new'] }
];

const BANNERS = [
  { img: '1617019114583-affb34d1b3cd', en: ['New season, local designers', 'Fresh pieces from Kuwaiti boutiques'], ar: ['موسم جديد، مصممات محليات', 'قطع جديدة من بوتيكات كويتية'], link: '#/c/abayas' },
  { img: '1603006905003-be475563bc59', en: ['The cosy home edit', 'Candles, ceramics and calm corners'], ar: ['تشكيلة البيت الدافئ', 'شموع وخزف وزوايا هادئة'], link: '#/c/home' },
  { img: '1563729784474-d77dbb933a9e', en: ['Sweet gifts from home kitchens', 'Baked fresh, delivered by Arfuf'], ar: ['هدايا حلوة من مطابخ البيت', 'تُخبز طازجة وتوصلها أرفف'], link: '#/c/sweets' }
];

const REVIEWS = [
  { n: 'Fatma A.', r: 5, en: 'Beautiful quality and it arrived the next day, packed so nicely.', ar: 'جودة رائعة ووصلت ثاني يوم بتغليف جميل.' },
  { n: 'Dana K.', r: 5, en: 'My second order from this boutique. The sizes are exactly right.', ar: 'ثاني طلب لي من هذا البوتيك والمقاسات مضبوطة.' },
  { n: 'Abdullah S.', r: 4, en: 'Great value. Delivery was quick and the driver was polite.', ar: 'قيمة ممتازة والتوصيل سريع.' }
];

const bById = id => BOUTIQUES.find(b => b.id === id);
const pById = id => PRODUCTS.find(p => p.id === id);
const catById = id => CATS.find(c => c.id === id);
const productsOf = id => PRODUCTS.filter(p => p.b === id);
