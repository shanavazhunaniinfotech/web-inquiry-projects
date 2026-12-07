/* ARFUF v2 — storefront + app prototype (phone = app, ≥1000px = website) */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k, d) { try { const v = localStorage.getItem('arfuf2_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('arfuf2_' + k, JSON.stringify(v)); } catch (e) {} }
  };
  const qs = new URLSearchParams(location.search);
  let LANG = qs.get('lang') || store.get('lang', 'ar');
  if (!['ar', 'en'].includes(LANG)) LANG = 'ar';
  const AR = () => LANG === 'ar';
  const H2 = document.body.dataset.home === '2';

  /* ================= copy ================= */
  const T = {
    home: ['Home', 'الرئيسية'], categories: ['Categories', 'الفئات'], boutiques: ['Boutiques', 'البوتيكات'], following: ['Following', 'المتابَعة'], account: ['Account', 'حسابي'], bag: ['Bag', 'السلة'],
    sPh: [['Search “abaya”', 'Search “oud perfume”', 'Search “gift for mum”', 'Search “candles”', 'Search a boutique…'], ['ابحث عن «عباية»', 'ابحث عن «عطر عود»', 'ابحث عن «هدية لأمي»', 'ابحث عن «شموع»', 'ابحث عن بوتيك…']],
    search: ['Search products or boutiques…', 'ابحث عن منتج أو بوتيك…'], viewAll: ['View all', 'عرض الكل'],
    t1: ['Next-day delivery', 'توصيل خلال ٢٤ ساعة'], t1s: ['Across Kuwait', 'لكل مناطق الكويت'], t2: ['Free 7-day returns', 'إرجاع مجاني ٧ أيام'], t2s: ['We collect it', 'نستلمه من بابك'], t3: ['Secure payment', 'دفع آمن'], t3s: ['KNET · Apple Pay', 'كي نت · Apple Pay'], t4: ['Checked by Arfuf', 'مفحوص من أرفف'], t4s: ['Every item, every time', 'كل منتج قبل الشحن'],
    shopNow: ['Shop the edit', 'تسوّق التشكيلة'], visitB: ['Visit boutique', 'زيارة البوتيك'],
    catsK: ['Browse', 'تصفّح'], catsT: ['Shop by category', 'تسوّق حسب الفئة'],
    dealT: ['Today’s deals', 'عروض اليوم'], dealS: ['Ends at midnight. Limited stock.', 'تنتهي منتصف الليل، الكمية محدودة'], claimed: ['claimed', 'تم بيع'],
    spotK: ['Boutique of the week', 'بوتيك الأسبوع'], spotQ: ['I started blending oud in my mother’s kitchen five years ago. Today Arfuf delivers my blends to homes all over Kuwait.', 'بدأت أخلط العود في مطبخ أمي قبل خمس سنوات، واليوم أرفف توصل خلطاتي لكل بيت في الكويت.'], spotC: ['Umm Khaled, founder', 'أم خالد، المؤسسة'],
    shelvesK: ['Updated live', 'تتحدث تلقائياً'], shelvesT: ['Trending shelves', 'رفوف رائجة'], shelvesS: ['Ranked by this week’s sales', 'حسب مبيعات هذا الأسبوع'],
    bestK: ['Most loved', 'الأكثر حباً'], bestT: ['Best sellers in Kuwait', 'الأكثر مبيعاً في الكويت'],
    occK: ['Shop the moment', 'تسوّق للمناسبة'], occT: ['Made for every occasion', 'لكل مناسبة هديتها'],
    o1: ['Eid gifts', 'هدايا العيد'], o1s: ['Sweets, oud and more', 'حلويات وعود والمزيد'], o2: ['The cosy home', 'البيت الدافئ'], o2s: ['Calm corners', 'زوايا هادئة'], o3: ['Under 10 KWD', 'أقل من ١٠ د.ك'], o3s: ['Small gifts, big smiles', 'هدايا صغيرة بفرحة كبيرة'], o4: ['Made in Kuwait', 'صُنع في الكويت'], o4s: ['Support local makers', 'ادعم المشاريع المحلية'],
    newK: ['Just opened', 'افتُتحت حديثاً'], newT: ['New on Arfuf', 'جديد في أرفف'],
    proofT: ['Loved by 12,000+ shoppers', 'أكثر من ١٢٬٠٠٠ عميل يثقون بنا'], proofS: ['from 4,800 verified reviews', 'من ٤٬٨٠٠ تقييم موثّق'], verBuy: ['Verified purchase', 'شراء موثّق'], bought: ['Bought', 'اشترت'],
    vK: ['For small businesses', 'للمشاريع الصغيرة'], vTitle: ['Your products deserve a shelf in every home.', 'منتجاتك تستاهل رفّ في كل بيت.'],
    vText: ['We store, sell, pack and deliver. You keep making what you love, and watch your sales in your own dashboard.', 'نحن نخزّن ونبيع ونغلّف ونوصّل، وأنت تستمر بصناعة ما تحب وتتابع مبيعاتك من لوحتك الخاصة.'],
    vs1: ['Tell us about your business', 'أخبرنا عن مشروعك'], vs2: ['Send your products to our warehouse', 'أرسل منتجاتك لمستودعنا'], vs3: ['Your boutique goes live', 'بوتيكك يصير متاح للجميع'], vBtn: ['Become a vendor', 'انضم كبائع'],
    follow: ['Follow', 'متابعة'], followingBtn: ['Following', 'تتابعه'], followers: ['followers', 'متابع'], products: ['Products', 'المنتجات'], items: ['items', 'منتج'], rating: ['Rating', 'التقييم'],
    allCats: ['All', 'الكل'], popular: ['Most popular', 'الأكثر طلباً'], newest: ['Newest', 'الأحدث'], rated: ['Top rated', 'الأعلى تقييماً'], az: ['A–Z', 'أ–ي'], priceLow: ['Price: low to high', 'السعر: من الأقل'], priceHigh: ['Price: high to low', 'السعر: من الأعلى'],
    bK: ['The directory', 'الدليل'], bS: ['Every boutique is checked and delivered by Arfuf', 'كل بوتيك موثّق والتوصيل من أرفف'], findB: ['Find a boutique…', 'ابحث عن بوتيك…'], showing: ['boutiques', 'بوتيك'],
    reviews: ['Reviews', 'التقييمات'], about: ['About', 'عن البوتيك'], verifiedB: ['Verified', 'موثّق'], deliveredBy: ['Delivered by Arfuf', 'التوصيل من أرفف'], madeKw: ['Made in Kuwait', 'صُنع في الكويت'], newBoutique: ['New boutique', 'بوتيك جديد'],
    hlNew: ['New in', 'جديد'], hlBest: ['Best', 'الأكثر طلباً'], hlGift: ['Gifts', 'هدايا'], hlRev: ['Reviews', 'آراء'],
    joined: ['On Arfuf since', 'في أرفف منذ'], category: ['Category', 'الفئة'], fulfil: ['Stored, packed and delivered by Arfuf', 'التخزين والتغليف والتوصيل من أرفف'], ret7: ['Free returns within 7 days', 'إرجاع مجاني خلال ٧ أيام'],
    viewing: ['people viewing now', 'يشاهدونه الآن'], sold: ['sold', 'بيعت'], save: ['Save', 'وفّر'], size: ['Size', 'المقاس'], guide: ['Size guide', 'دليل المقاسات'], volume: ['Size', 'الحجم'], colour: ['Colour', 'اللون'],
    onlyLeft: ['Only {n} left. Selling fast.', 'باقي {n} قطع فقط، تنفد بسرعة'], etaA: ['Order within', 'اطلب خلال'], etaB: ['to get it tomorrow', 'ليصلك غداً'],
    addBag: ['Add to bag', 'أضف إلى السلة'], buyNow: ['Buy with', 'اشترِ بـ'], added: ['Added to your bag', 'تمت الإضافة إلى السلة'],
    a1: ['Next-day delivery', 'توصيل خلال ٢٤ ساعة'], a2: ['Free returns', 'إرجاع مجاني'], a3: ['Authentic & checked', 'أصلي ومفحوص'],
    soldBy: ['Sold by', 'يباع من'], bundleT: ['Complete the look', 'أكمل الطقم'], bundleS: ['Bought together often · 10% off together', 'تُشترى معاً غالباً · خصم ١٠٪ عند الشراء معاً'], addAll: ['Add all', 'أضف الكل'], youSave: ['You save', 'توفّر'],
    desc: ['Description', 'الوصف'], descTx: ['Carefully made by a local boutique and checked by the Arfuf team before it ships. Photos show the actual product; colours may vary slightly with lighting.', 'منتج مصنوع بعناية من بوتيك محلي ومفحوص من فريق أرفف قبل الشحن. الصور للمنتج الفعلي وقد يختلف اللون قليلاً حسب الإضاءة.'],
    shipRet: ['Delivery & returns', 'التوصيل والإرجاع'], shipRetTx: ['Next-day delivery across Kuwait, same-day express in Capital and Hawalli. Free returns within 7 days; we collect from your door.', 'توصيل خلال ٢٤ ساعة لكل الكويت، وتوصيل سريع بنفس اليوم في العاصمة وحولي. إرجاع مجاني خلال ٧ أيام ونستلمه من بابك.'],
    moreFrom: ['More from', 'المزيد من'], alsoLike: ['You may also like', 'قد يعجبك أيضاً'],
    recent: ['Recent searches', 'عمليات البحث الأخيرة'], popularS: ['Trending searches', 'الأكثر بحثاً'], recentV: ['Recently viewed', 'شاهدتها مؤخراً'], noRes: ['No results', 'لا توجد نتائج'], noResTx: ['Try another word, or browse boutiques by category.', 'جرّب كلمة أخرى أو تصفّح البوتيكات حسب الفئة.'], results: ['results for', 'نتيجة لـ'],
    fEmpty: ['Follow your favourite boutiques', 'تابع بوتيكاتك المفضلة'], fEmptyTx: ['See their new arrivals here and get a notification the moment they add something.', 'شاهد جديدهم هنا ويصلك تنبيه أول ما يضيفون شي جديد.'], suggested: ['Suggested for you', 'مقترحة لك'], newFromF: ['New from your boutiques', 'جديد من بوتيكاتك'], yourB: ['Boutiques you follow', 'بوتيكات تتابعها'], newItems: ['new', 'جديد'],
    hi: ['Hi, Sara', 'أهلاً، سارة'], tierT: ['Arfuf Gold member', 'عضوية أرفف الذهبية'], tierS: ['Spend 18 KWD more to unlock free express delivery', 'باقي ١٨ د.ك لتحصل على توصيل سريع مجاني'], points: ['points', 'نقطة'],
    orders: ['My orders', 'طلباتي'], wishlist: ['Wishlist', 'المفضلة'], addresses: ['Addresses', 'العناوين'], lang: ['Language', 'اللغة'], notif: ['Notifications', 'الإشعارات'], help: ['Help & support', 'المساعدة والدعم'], signout: ['Sign out', 'تسجيل الخروج'],
    lastOrder: ['Latest order', 'آخر طلب'], placed: ['Placed', 'تم الطلب'], packed: ['Packed', 'تم التغليف'], onWay: ['On the way', 'في الطريق'], delivered: ['Delivered', 'تم التوصيل'], oneDelivery: ['One delivery from Arfuf, even from several boutiques', 'توصيلة واحدة من أرفف حتى من عدة بوتيكات'],
    yourBag: ['Your bag', 'سلتك'], emptyBag: ['Your bag is empty', 'سلتك فارغة'], emptyBagTx: ['Discover boutiques and add something you love.', 'اكتشف البوتيكات وأضف ما يعجبك.'], explore: ['Explore boutiques', 'اكتشف البوتيكات'],
    freeLeft: ['Add {x} for free delivery', 'أضف {x} للتوصيل المجاني'], freeOk: ['Free delivery unlocked', 'حصلت على توصيل مجاني'], giftLeft: ['{x} more for a free gift box', 'باقي {x} لعلبة هدايا مجانية'], allOk: ['Free delivery + free gift box unlocked', 'حصلت على توصيل وعلبة هدايا مجاناً'],
    mFree: ['Free delivery', 'توصيل مجاني'], mGift: ['Free gift box', 'علبة هدايا'],
    goesWith: ['Complete your order', 'أكمل طلبك'], giftWrap: ['Gift wrapping', 'تغليف هدية'], giftWrapS: ['Arfuf box + handwritten card · 0.500 KWD', 'علبة أرفف وبطاقة مكتوبة · ٠٫٥٠٠ د.ك'], giftFree: ['Free with your order', 'مجاناً مع طلبك'],
    subtotal: ['Subtotal', 'المجموع الفرعي'], savings: ['Your savings', 'وفّرت'], total: ['Total', 'الإجمالي'], checkout: ['Checkout', 'إتمام الطلب'], visit: ['Visit', 'زيارة'],
    expressP: ['Express checkout', 'دفع سريع'], orPay: ['or pay with details', 'أو أكمل البيانات'],
    contact: ['Delivery address', 'عنوان التوصيل'], name: ['Full name', 'الاسم الكامل'], phone: ['Mobile number', 'رقم الجوال'], gov: ['Governorate', 'المحافظة'], area: ['Area', 'المنطقة'], block: ['Block', 'القطعة'], street: ['Street', 'الشارع'], house: ['House / building', 'المنزل / المبنى'],
    delivery: ['Delivery', 'التوصيل'], std: ['Tomorrow', 'غداً'], stdS: ['Next-day delivery, anywhere in Kuwait', 'توصيل خلال ٢٤ ساعة لكل الكويت'], exp: ['Today, express', 'اليوم، توصيل سريع'], expS: ['Order before 2 pm', 'اطلب قبل ٢ ظهراً'], bestV: ['Most chosen', 'الأكثر اختياراً'],
    payment: ['Payment', 'الدفع'], knetS: ['Kuwaiti debit card', 'بطاقة السحب الكويتية'], appleS: ['Fast and secure', 'سريع وآمن'], cardS: ['Visa, Mastercard', 'فيزا وماستركارد'], card: ['Credit / debit card', 'بطاقة ائتمان'],
    summary: ['Order summary', 'ملخص الطلب'], deliveryFee: ['Delivery', 'التوصيل'], free: ['Free', 'مجاني'], promo: ['Promo code', 'كود الخصم'], apply: ['Apply', 'تطبيق'], promoOk: ['ARFUF10 applied: 10% off', 'تم تطبيق ARFUF10: خصم ١٠٪'], discount: ['Discount', 'الخصم'],
    place: ['Place order', 'تأكيد الطلب'], g1: ['Secure payment by Tap', 'دفع آمن عبر Tap'], g2: ['Free returns within 7 days', 'إرجاع مجاني خلال ٧ أيام'], g3: ['Checked & packed by Arfuf', 'مفحوص ومغلّف من أرفف'],
    thanks: ['Thank you! Your order is confirmed', 'شكراً لك! تم تأكيد طلبك'], thanksTx: ['We’re packing it in the Arfuf warehouse now. You’ll get an SMS when it’s on the way.', 'نجهّز طلبك الآن في مستودع أرفف، وتصلك رسالة عند خروجه للتوصيل.'], orderNo: ['Order number', 'رقم الطلب'], arrives: ['Arrives', 'يصلك'], tomorrow: ['Tomorrow', 'غداً'], keep: ['Continue shopping', 'متابعة التسوق'], track: ['Track order', 'تتبع الطلب'],
    vFormT: ['Get your shelf on Arfuf', 'احجز رفّك في أرفف'], vFormS: ['Tell us about your business. Our vendor team replies within 2 working days.', 'أخبرنا عن مشروعك، وفريق البائعين يرد عليك خلال يومي عمل.'], bizName: ['Business name', 'اسم المشروع'], bizCat: ['What do you sell?', 'ماذا تبيع؟'], insta: ['Instagram (optional)', 'إنستغرام (اختياري)'], send: ['Send request', 'إرسال الطلب'], sent: ['Request sent. We’ll be in touch soon.', 'تم إرسال طلبك وسنتواصل معك قريباً.'],
    shareT: ['Link copied', 'تم نسخ الرابط'], wishAdd: ['Saved to your wishlist', 'تمت الإضافة للمفضلة'], followT: ['You’re following', 'أنت تتابع الآن'],
    exclusive: ['Exclusive', 'حصري'], newTag: ['New', 'جديد'], bestTag: ['Bestseller', 'الأكثر مبيعاً'],
    promoK: ['This week', 'هذا الأسبوع'], promoB: ['New arrivals are on the shelf', 'وصلت تشكيلة جديدة'],
    ann: [['<b>Free delivery</b> on orders over 20 KWD', '<b>One delivery</b>, even from several boutiques', 'Use <b>ARFUF10</b> for 10% off your first order'], ['<b>توصيل مجاني</b> للطلبات فوق ٢٠ د.ك', '<b>توصيلة واحدة</b> حتى من عدة بوتيكات', 'استخدم <b>ARFUF10</b> لخصم ١٠٪ على أول طلب']],
    track2: ['Track order', 'تتبع طلبك'], helpS: ['Help', 'المساعدة'],
    footTx: ['Every small business deserves its own shelf. Arfuf stores, sells and delivers for local boutiques across Kuwait.', 'لكل مشروع صغير رفّه الخاص. أرفف تخزّن وتبيع وتوصّل لبوتيكات الكويت المحلية.'], newsPh: ['Your email for new boutiques', 'بريدك لتصلك البوتيكات الجديدة'], join: ['Join', 'اشترك'],
    shop: ['Shop', 'تسوّق'], company: ['Arfuf', 'أرفف'], aboutUs: ['About us', 'من نحن'], vendors: ['For vendors', 'للبائعين'], contactUs: ['Contact us', 'تواصل معنا'], faq: ['FAQs', 'الأسئلة الشائعة'], returns: ['Returns', 'الإرجاع'], vendorLogin: ['Vendor login', 'دخول البائعين'], rights: ['© 2026 Arfuf · Design prototype', '© 2026 أرفف · نموذج تصميم'],
    boutiquesIn: ['boutiques', 'بوتيك'], productsIn: ['products', 'منتج'], qty: ['Qty', 'الكمية'], back: ['Back', 'رجوع'], deals: ['Deals', 'العروض'],
    heroEb: ['Arfuf edit', 'مختارات أرفف']
  };
  const t = (k, v) => { let s = T[k] ? T[k][AR() ? 1 : 0] : k; if (v) Object.keys(v).forEach(x => { s = s.replace('{' + x + '}', v[x]); }); return s; };
  const L = o => (o ? (AR() ? o.ar : o.en) : '');
  const nf = n => Number(n).toFixed(3);
  const money = n => AR() ? `${nf(n)} د.ك` : `KWD ${nf(n)}`;
  const kfmt = n => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, '') + (AR() ? ' ألف' : 'k') : String(n);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ================= derived data ================= */
  const hash = s => [...s].reduce((a, c) => a + c.charCodeAt(0), 0);
  const stockOf = p => (hash(p.id) % 13) + 2;
  const altImg = p => { const o = productsOf(p.b).filter(x => x.id !== p.id); return o.length ? o[hash(p.id) % o.length].img : p.img; };
  const HERO = [
    { img: '1617019114583-affb34d1b3cd', b: 'noor-abayas', en: ['New season,', 'local designers'], ar: ['موسم جديد،', 'بأيادٍ محلية'], s: { en: 'Fresh abayas and kaftans from Kuwaiti boutiques.', ar: 'عبايات وقفاطين جديدة من بوتيكات كويتية.' }, link: '#/c/abayas' },
    { img: '1603006905003-be475563bc59', b: 'shamaa', en: ['The cosy', 'home edit'], ar: ['تشكيلة', 'البيت الدافئ'], s: { en: 'Hand-poured candles, ceramics and calm corners.', ar: 'شموع يدوية وخزف وزوايا هادئة.' }, link: '#/c/home' },
    { img: '1563729784474-d77dbb933a9e', b: 'halwa-house', en: ['Sweet gifts from', 'home kitchens'], ar: ['هدايا حلوة', 'من مطابخ البيت'], s: { en: 'Baked every morning, delivered by Arfuf.', ar: 'تُخبز كل صباح وتوصلها أرفف.' }, link: '#/c/sweets' }
  ];
  const DEALS = ['olive-set', 'over-ear', 'ritual-set', 'red-gown', 'glow-serum', 'tan-bag'].map(pById).filter(Boolean);
  const dealCompare = p => p.compare || +(p.price * 1.25).toFixed(1);

  /* ================= icons ================= */
  const P = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
    store: '<path d="M4 9.5V20h16V9.5"/><path d="M3 9.5 5 4h14l2 5.5a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z"/><path d="M10 20v-5h4v5"/>',
    heart: '<path d="M12 20s-7.5-4.6-9.2-9.3C1.7 7.5 3.8 4.5 7 4.5c2 0 3.3 1.1 5 3 1.7-1.9 3-3 5-3 3.2 0 5.3 3 4.2 6.2C19.5 15.4 12 20 12 20z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
    bag: '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
    bagplus: '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/><path d="M12 12v5M9.5 14.5h5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    back: '<path d="M15 5l-7 7 7 7"/>', chev: '<path d="m9 6 6 6-6 6"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', down: '<path d="m6 9 6 6 6-6"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    share: '<path d="M12 3v12M7.5 7.5 12 3l4.5 4.5"/><path d="M5 12v8h14v-8"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/>',
    truck: '<path d="M2.5 6.5h11v10h-11z"/><path d="M13.5 10h4l3 3v3.5h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.7 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.8 7.5-9.5V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    ret: '<path d="M4 9h11a5 5 0 0 1 0 10H8"/><path d="M8 5 4 9l4 4"/>',
    gift: '<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8.5h14V12M12 8v12.5"/><path d="M12 8C10.5 4.5 7 4.5 7 6.5S10 8 12 8zm0 0c1.5-3.5 5-3.5 5-1.5S14 8 12 8z"/>',
    box: '<path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17v.01"/>',
    out: '<path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10"/>', star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>', sparkle: '<path d="M12 3c.6 4.5 2.5 6.4 7 7-4.5.6-6.4 2.5-7 7-.6-4.5-2.5-6.4-7-7 4.5-.6 6.4-2.5 7-7z"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>', bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>', eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', crown: '<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>', users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 2.9-6 6.5-6s6.5 2.5 6.5 6"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14c2 .8 3 2.8 3 6"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>', apple: '<path fill="currentColor" stroke="none" d="M16.4 12.6c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.8-3.5.8s-1.8-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.2.8 1.1 1.7 2.3 2.9 2.3 1.1-.1 1.6-.8 3-.8s1.8.8 3 .7c1.2 0 2-1.1 2.8-2.2.9-1.3 1.2-2.5 1.2-2.6 0 0-2.4-.9-2.4-3.5zM14.1 5.6c.6-.8 1.1-1.8 1-2.9-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.8-1 2.8 1 .1 2.1-.5 2.7-1.3z"/>'
  };
  const I = (n, c = '') => `<svg class="ico ${c}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;
  const VER = '<svg class="verified" viewBox="0 0 24 24" aria-label="verified"><path fill="currentColor" d="M12 2l2.4 1.8 3-.2 1 2.8 2.6 1.6-.8 2.9.8 2.9-2.6 1.6-1 2.8-3-.2L12 22l-2.4-1.8-3 .2-1-2.8L3 15.8l.8-2.9L3 10l2.6-1.6 1-2.8 3 .2z"/><path d="m8.5 12 2.4 2.4 4.6-4.8" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const MARK = `<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="2" y="2" width="28" height="28" rx="9" fill="currentColor"/><path d="M8 13h16M8 20.5h16" stroke="var(--cream)" stroke-width="2.2" stroke-linecap="round"/><rect x="10" y="7.2" width="3.6" height="5" rx="1.1" fill="#C99A52"/><rect x="14.6" y="8.6" width="3" height="3.6" rx="1" fill="#E3C691"/><rect x="17.5" y="14.6" width="4" height="5" rx="1.2" fill="#C99A52"/><rect x="11" y="22.2" width="5.5" height="3.6" rx="1" fill="#E3C691"/></svg>`;
  const LOGO = () => `<span class="logo">${MARK}<b>${AR() ? 'أرفف' : 'Arfuf'}</b></span>`;
  const stars = (r, n) => `<span class="stars"><svg viewBox="0 0 24 24">${P.star}</svg>${r.toFixed(1)}${n ? ` <em>(${n.toLocaleString('en-US')})</em>` : ''}</span>`;
  const mono = (b, size = 44, ring = false) => `<span class="mono ${ring ? 'ring' : ''}" style="width:${size}px;height:${size}px;background-color:${b.color};font-size:${Math.round(size * 0.42)}px">${AR() ? b.mono : b.monoEn}</span>`;

  /* ================= state ================= */
  let cart = store.get('cart', []);
  let wish = store.get('wish', ['tan-bag', 'royal-oud']);
  let follows = store.get('follows', ['noor-abayas', 'halwa-house', 'shamaa']);
  let gift = store.get('gift', false);
  let promo = store.get('promo', false);
  let viewed = store.get('viewed', ['royal-oud', 'burgundy-abaya', 'oud-candle']);
  const save = () => { store.set('cart', cart); store.set('wish', wish); store.set('follows', follows); store.set('gift', gift); store.set('promo', promo); store.set('viewed', viewed); };
  const FREE = 20, GIFT = 35;
  const cartCount = () => cart.reduce((a, i) => a + i.q, 0);
  const cartSub = () => cart.reduce((a, i) => a + (pById(i.id)?.price || 0) * i.q, 0);
  const cartSave = () => cart.reduce((a, i) => { const p = pById(i.id); return a + (p && p.compare ? (p.compare - p.price) * i.q : 0); }, 0);
  const seedCart = () => { if (!cart.length) { cart = [{ id: 'burgundy-abaya', q: 1 }, { id: 'olive-set', q: 1 }, { id: 'choc-cookies', q: 2 }]; save(); } };

  /* ================= components ================= */
  const tagPill = p => {
    if (p.compare) return `<span class="pill sale">-${Math.round((1 - p.price / p.compare) * 100)}%</span>`;
    if (p.tags.includes('exclusive')) return `<span class="pill dark">${I('crown', 'xxs')}${t('exclusive')}</span>`;
    if (p.tags.includes('new')) return `<span class="pill">${t('newTag')}</span>`;
    if (p.tags.includes('best')) return `<span class="pill gold">${t('bestTag')}</span>`;
    return '';
  };
  const urgency = p => { const s = stockOf(p); return s <= 5 ? `<span class="urg low">${I('bolt', 'xxs')}${AR() ? `باقي ${s} فقط` : `Only ${s} left`}</span>` : `<span class="urg fast">${I('truck', 'xxs')}${AR() ? 'يصلك غداً' : 'Arrives tomorrow'}</span>`; };
  const pcard = (p, rank) => {
    const b = bById(p.b);
    return `<a class="pc" href="#/p/${p.id}">
      <div class="pc-img"><img loading="lazy" src="${IMG(p.img, 480, 600)}" alt="${esc(L(p))}"><img class="alt" loading="lazy" src="${IMG(altImg(p), 480, 600)}" alt="">
        <div class="pc-tags">${tagPill(p)}</div>
        <button class="wish ${wish.includes(p.id) ? 'on' : ''}" data-wish="${p.id}" aria-label="wishlist">${I('heart')}</button>
        <button class="qadd" data-add="${p.id}" aria-label="${t('addBag')}">${I('bagplus')}<span>${t('addBag')}</span></button>
        ${rank ? `<span class="rank">${rank}</span>` : ''}</div>
      <div class="pc-b" ${rank ? 'style="padding-top:20px"' : ''}><span class="by">${esc(L(b))} ${VER}</span><h4>${esc(L(p))}</h4>
        <div class="row"><span class="price">${money(p.price)}${p.compare ? `<s>${money(p.compare)}</s>` : ''}</span>${stars(p.rating)}</div>${urgency(p)}</div></a>`;
  };
  const followBtn = b => { const on = follows.includes(b.id); return `<button class="follow ${on ? 'on' : ''}" data-follow="${b.id}">${on ? I('check') : I('plus')}${on ? t('followingBtn') : t('follow')}</button>`; };
  const shelf = b => {
    const ps = productsOf(b.id).slice(0, 3);
    while (ps.length < 3) ps.push(ps[0]);
    return `<div class="shelf">
      <div class="sh-top"><a href="#/b/${b.id}">${mono(b, 46, true)}</a><a class="sh-name" href="#/b/${b.id}"><h4>${esc(L(b))} ${VER}</h4><p>${stars(b.rating)}<span>·</span>${kfmt(b.followers)} ${t('followers')}</p></a>${followBtn(b)}</div>
      <div class="sh-stage">${ps.map(p => `<a href="#/p/${p.id}"><img loading="lazy" src="${IMG(p.img, 260, 340)}" alt=""><span class="pr">${nf(p.price)}</span></a>`).join('')}</div>
      <a class="sh-foot" href="#/b/${b.id}"><span>${esc(L(b.tag))}</span>${I('arrow', 'xs flip')}</a></div>`;
  };
  const bcard = b => {
    const ps = productsOf(b.id);
    return `<div class="bcard"><a class="bc-cover" href="#/b/${b.id}"><img loading="lazy" src="${IMG(b.cover, 700, 300)}" alt="">${b.isNew ? `<span class="pill new">${t('newBoutique')}</span>` : b.kuwait ? `<span class="pill kw">${t('madeKw')}</span>` : ''}</a>
      <div class="bc-body"><div class="bc-row"><a href="#/b/${b.id}">${mono(b, 58)}</a>${followBtn(b)}</div>
        <a href="#/b/${b.id}"><h4>${esc(L(b))} ${VER}</h4><p class="t">${esc(L(b.tag))}</p></a>
        <div class="bc-meta">${stars(b.rating, b.reviews)}<span>${I('users')}${kfmt(b.followers)}</span><span>${I('grid')}${L(catById(b.cat))}</span></div>
        <a class="bc-thumbs" href="#/b/${b.id}">${ps.slice(0, 3).map(p => `<img loading="lazy" src="${IMG(p.img, 200, 200)}" alt="">`).join('')}<span>+${ps.length > 3 ? ps.length - 3 + 8 : 6}</span></a></div></div>`;
  };
  const sh = (k, title, sub, link) => `<div class="sec-h rv"><div>${k ? `<div class="k">${I('sparkle', 'xxs')}${k}</div>` : ''}<h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div>${link ? `<a class="more" href="${link}">${t('viewAll')}</a>` : ''}</div>`;

  /* ================= chrome ================= */
  function chrome() {
    document.documentElement.lang = LANG;
    document.documentElement.dir = AR() ? 'rtl' : 'ltr';
    document.title = AR() ? 'أرفف — لكل مشروع رفّه' : 'Arfuf — every business deserves its shelf';
    const nav = [['home', 'home', '#/home'], ['grid', 'categories', '#/cats'], ['store', 'boutiques', '#/boutiques'], ['heart', 'following', '#/following'], ['user', 'account', '#/account']];
    $('#tabbar').innerHTML = nav.map(([i, k, h]) => `<a href="${h}" data-tab="${k}">${I(i)}<span>${t(k)}</span></a>`).join('');
    const ann = T.ann[AR() ? 1 : 0];
    $('#dhead').innerHTML = `
      <div class="ann"><div class="wrap"><div class="ann-side"><a href="#/account">${t('track2')}</a><a href="#/account">${t('helpS')}</a></div><div class="ann-roll">${ann.map((a, i) => `<span style="${i ? 'opacity:0;transform:translateY(100%)' : ''}">${I('sparkle', 'xxs')}${a}</span>`).join('')}</div>
        <div class="ann-side"><a href="#" data-vendor>${t('vBtn')}</a><div class="lang-tg" style="margin:0;background:rgba(255,255,255,.08)"><button data-lang="ar" class="${AR() ? 'on' : ''}" style="height:26px">ع</button><button data-lang="en" class="${AR() ? '' : 'on'}" style="height:26px">EN</button></div></div></div></div>
      <div class="wrap dh-main"><a href="#/home">${LOGO()}</a>
        <form class="search" data-search>${I('search', 'sm')}<input name="q" placeholder="${t('search')}" autocomplete="off"><button class="s-btn" aria-label="search">${I('arrow', 'sm flip')}</button></form>
        <div class="dh-act"><a href="#/following">${I('heart')}<span>${t('following')}</span></a><a href="#/account">${I('user')}<span>${t('account')}</span></a>
          <button class="bagbtn" data-open-cart>${I('bag')}<span>${t('bag')}</span><span class="count-dot" data-count></span></button></div></div>
      <div class="wrap dh-nav"><a href="#/home" data-nav="home">${t('home')}</a><a href="#/boutiques" data-nav="boutiques">${t('boutiques')}</a><a href="#/home" class="hot" data-deals>${I('bolt', 'xs')} ${t('deals')}</a><span class="sep"></span>
        ${CATS.map(c => `<a href="#/c/${c.id}" data-nav="c-${c.id}">${L(c)}</a>`).join('')}
        <a href="#" class="vend" data-vendor>${I('store', 'xs')}${t('vBtn')}</a></div>`;
    $('#dfoot').innerHTML = `<div class="wrap"><div class="df-top">
      <div>${LOGO()}<p>${t('footTx')}</p><form class="news" data-news><input placeholder="${t('newsPh')}" type="email"><button class="btn gold">${t('join')}</button></form></div>
      <div><h5>${t('shop')}</h5><ul><li><a href="#/boutiques">${t('boutiques')}</a></li><li><a href="#/cats">${t('categories')}</a></li>${CATS.slice(0, 4).map(c => `<li><a href="#/c/${c.id}">${L(c)}</a></li>`).join('')}</ul></div>
      <div><h5>${t('vendors')}</h5><ul><li><a href="#" data-vendor>${t('vBtn')}</a></li><li><a href="#">${t('vendorLogin')}</a></li></ul></div>
      <div><h5>${t('company')}</h5><ul><li><a href="#">${t('aboutUs')}</a></li><li><a href="#">${t('faq')}</a></li><li><a href="#">${t('returns')}</a></li><li><a href="#">${t('contactUs')}</a></li></ul></div></div>
      <div class="df-bot"><span>${t('rights')}</span><div class="pay-icons"><span>KNET</span><span>Apple Pay</span><span>VISA</span><span>Mastercard</span></div></div></div>`;
    updateCount();
  }
  let annI = 0, annT;
  function rollAnn() {
    clearInterval(annT);
    annT = setInterval(() => {
      const s = $$('.ann-roll span'); if (!s.length) return;
      const cur = s[annI]; annI = (annI + 1) % s.length; const nx = s[annI];
      cur.style.transform = 'translateY(-100%)'; cur.style.opacity = 0;
      nx.style.transition = 'none'; nx.style.transform = 'translateY(100%)'; nx.offsetWidth; nx.style.transition = ''; nx.style.transform = 'none'; nx.style.opacity = 1;
    }, 4000);
  }
  function topbar(r) {
    const tb = $('#topbar');
    const isTab = ['home', 'cats', 'boutiques', 'following', 'account'].includes(r.name);
    const over = ['home', 'b', 'p'].includes(r.name) && !(H2 && r.name === 'home');
    const bagBtn = `<button class="tb-btn" data-open-cart aria-label="bag">${I('bag')}<span class="count-dot" data-count></span></button>`;
    const titles = { cats: t('categories'), boutiques: t('boutiques'), following: t('following'), account: t('account'), search: '', checkout: t('checkout'), done: '', c: L(catById(r.arg)), b: '', p: '' };
    let left, mid, right;
    if (r.name === 'home') { left = `<a class="tb-btn" href="#/search" aria-label="search">${I('search')}</a>`; mid = `<a class="tb-logo" href="#/home">${LOGO()}</a>`; right = bagBtn; }
    else { left = isTab ? `<a class="tb-btn" href="#/search">${I('search')}</a>` : `<button class="tb-btn" data-back aria-label="${t('back')}">${I('back', 'flip')}</button>`; mid = `<div class="tb-title">${esc(titles[r.name] || '')}</div>`; right = r.name === 'checkout' ? '<span class="tb-btn"></span>' : `<div class="tb-side">${r.name === 'b' || r.name === 'p' ? `<button class="tb-btn" data-share aria-label="share">${I('share', 'sm')}</button>` : ''}${bagBtn}</div>`; }
    tb.innerHTML = `<div class="tb-in">${left}${mid}${right}</div>`;
    tb.className = 'topbar' + (over ? ' over' : '');
    $('#tabbar').hidden = !isTab;
    document.body.classList.toggle('no-tab', !isTab);
    const map = { home: 'home', cats: 'categories', boutiques: 'boutiques', following: 'following', account: 'account' };
    $$('#tabbar a').forEach(a => a.classList.toggle('on', a.dataset.tab === map[r.name]));
    $$('.dh-nav a[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === (r.name === 'c' ? 'c-' + r.arg : r.name)));
    updateCount();
  }
  function updateCount(bump) {
    const n = cartCount();
    $$('[data-count]').forEach(el => { el.textContent = n; el.hidden = !n; if (bump) { el.classList.remove('bump'); el.offsetWidth; el.classList.add('bump'); } });
  }

  /* ================= views ================= */
  const V = {};
  V.home = () => {
    const shelves = [...BOUTIQUES].sort((a, b) => b.sales - a.sales).slice(0, 8);
    const best = [...PRODUCTS].sort((a, b) => b.sold - a.sold).slice(0, 10);
    const newB = BOUTIQUES.filter(b => b.isNew);
    const spot = bById('dar-al-oud'), spotP = productsOf(spot.id);
    const revs = [
      { n: 'Fatma A.', p: 'burgundy-abaya', en: 'The quality is beautiful and it arrived the next morning, wrapped like a gift.', ar: 'الجودة رائعة ووصلت ثاني يوم الصبح، مغلّفة كأنها هدية.' },
      { n: 'Dana K.', p: 'royal-oud', en: 'Finally one place for all the small Kuwaiti brands I follow on Instagram.', ar: 'أخيراً مكان واحد لكل المشاريع الكويتية اللي أتابعها في إنستغرام.' },
      { n: 'Noura S.', p: 'rose-cupcakes', en: 'Ordered from three boutiques and it all came in one delivery. Perfect.', ar: 'طلبت من ثلاث بوتيكات ووصل كله بتوصيلة وحدة. ممتاز.' },
      { n: 'Abdullah M.', p: 'oud-candle', en: 'Paid with KNET in seconds. Easy returns too, no questions.', ar: 'دفعت بالكي نت بثواني، والإرجاع سهل بدون أسئلة.' }
    ];
    return `<div class="home">
      <section class="hero" data-hero>
        ${HERO.map((h, i) => `<a class="slide ${i ? '' : 'on'}" href="${h.link}" data-slide="${i}"><img src="${IMG(h.img, 1600, 1100)}" alt="" ${i ? 'loading="lazy"' : ''}></a>`).join('')}
        <div class="h-bars">${HERO.map((_, i) => `<i class="${i ? '' : 'run'}"><b></b></i>`).join('')}</div>
        <div class="h-nav m-only"><button data-hnav="-1" aria-label="previous"></button><button data-hnav="1" aria-label="next"></button></div>
        <div class="h-tx" data-htx></div>
        <div class="h-thumbs">${HERO.map((h, i) => `<button data-hgo="${i}" class="${i ? '' : 'on'}"><img src="${IMG(h.img, 240, 300)}" alt=""><span>${L({ en: h.en.join(' '), ar: h.ar.join(' ') })}</span></button>`).join('')}</div>
      </section>
      <div class="dock"><a class="search m-only" href="#/search">${I('search', 'sm')}<span class="s-ph" data-sph><span>${T.sPh[AR() ? 1 : 0][0]}</span></span><span class="s-btn">${I('arrow', 'sm flip')}</span></a>
        <div class="trust">${[['truck', 't1', 't1s'], ['ret', 't2', 't2s'], ['shield', 't3', 't3s'], ['check', 't4', 't4s']].map(([ic, a, b], i) => `<div class="${i === 3 ? 'd-only' : ''}">${I(ic)}<span><b>${t(a)}</b><small class="d-only">${t(b)}</small></span></div>`).join('')}</div></div>

      <div class="wrap">
        <section class="sec">${sh(t('catsK'), t('catsT'), '', '#/cats')}
          <div class="orbs rv"><a class="orb all" href="#/cats"><span class="im">${I('grid')}</span>${t('allCats')}</a>${CATS.slice(0, 9).map(c => `<a class="orb" href="#/c/${c.id}"><span class="im"><img loading="lazy" src="${IMG(c.img, 220, 220)}" alt=""></span>${L(c)}</a>`).join('')}</div></section>

        <section class="sec"><div class="deal rv" id="deals">
          <div class="deal-h"><div><h2>${I('bolt')}${t('dealT')}</h2><p>${t('dealS')}</p></div><div class="timer" data-timer><span>00</span><i>:</i><span>00</span><i>:</i><span>00</span></div></div>
          <div class="hscroll">${DEALS.map(p => { const c = dealCompare(p), pct = 55 + (hash(p.id) % 40); return `<a class="dcard" href="#/p/${p.id}"><div class="im"><img loading="lazy" src="${IMG(p.img, 320, 320)}" alt=""><span class="pill sale">-${Math.round((1 - p.price / c) * 100)}%</span></div><div class="b"><h4>${esc(L(p))}</h4><span class="price">${money(p.price)}<s>${money(c)}</s></span><div class="sbar"><b style="width:${pct}%"></b></div><small>${pct}% ${t('claimed')}</small></div></a>`; }).join('')}</div></div></section>

        <section class="sec"><div class="spot rv">
          <div class="spot-cover"><img loading="lazy" src="${IMG('1588405748880-12d1d2a59f75', 1200, 900)}" alt=""><span class="pill gold spot-k">${I('crown', 'xxs')}${t('spotK')}</span></div>
          <div class="spot-b">${mono(spot, 72)}<h3>${esc(L(spot))} ${VER}</h3>
            <blockquote>“${t('spotQ')}”<cite>${t('spotC')}</cite></blockquote>
            <div class="spot-stats"><div><b>${spot.rating.toFixed(1)}</b>${t('rating')}</div><div><b>${kfmt(spot.followers)}</b>${t('followers')}</div><div><b>${spot.sales.toLocaleString('en-US')}</b>${AR() ? 'طلب' : 'orders'}</div></div>
            <div class="spot-prods">${spotP.slice(0, 3).map(p => `<a href="#/p/${p.id}"><img loading="lazy" src="${IMG(p.img, 300, 400)}" alt=""><span>${nf(p.price)}</span></a>`).join('')}</div>
            <div class="spot-cta"><a class="btn light" href="#/b/${spot.id}">${t('visitB')}</a>${followBtn(spot)}</div></div></div></section>

        <section class="sec">${sh(t('shelvesK'), t('shelvesT'), t('shelvesS'), '#/boutiques')}<div class="hscroll shelves">${shelves.map(shelf).join('')}</div></section>

        <section class="sec">${sh(t('bestK'), t('bestT'), '', '#/search?q=&tab=p')}<div class="hscroll">${best.map((p, i) => pcard(p, i + 1)).join('')}</div></section>

        <section class="sec">${sh(t('occK'), t('occT'))}
          <div class="bento rv">
            <a class="bt tall" href="#/c/sweets"><img loading="lazy" src="${IMG('1563729784474-d77dbb933a9e', 800, 1100)}" alt=""><span class="go">${I('arrow', 'sm flip')}</span><div><small>${t('o1s')}</small><h3>${t('o1')}</h3></div></a>
            <a class="bt" href="#/c/home"><img loading="lazy" src="${IMG('1586023492125-27b2c045efd7', 700, 600)}" alt=""><span class="go">${I('arrow', 'sm flip')}</span><div><small>${t('o2s')}</small><h3>${t('o2')}</h3></div></a>
            <a class="bt" href="#/search?q=&tab=p&f=u10"><img loading="lazy" src="${IMG('1488477181946-6428a0291777', 700, 600)}" alt=""><span class="go">${I('arrow', 'sm flip')}</span><div><small>${t('o3s')}</small><h3>${t('o3')}</h3></div></a>
            <a class="bt wide" href="#/boutiques?f=kw"><img loading="lazy" src="${IMG('1602874801007-bd458bb1b8b6', 1200, 500)}" alt=""><span class="go">${I('arrow', 'sm flip')}</span><div><small>${t('o4s')}</small><h3>${t('o4')}</h3></div></a></div></section>

        <section class="sec">${sh(t('newK'), t('newT'), '', '#/boutiques?sort=new')}<div class="hscroll shelves">${newB.concat(shelves.slice(0, 1)).map(shelf).join('')}</div></section>

        <section class="sec"><div class="proof rv"><div class="proof-h"><b>4.9</b><div>${'<span class="stars">' + `<svg viewBox="0 0 24 24">${P.star}</svg>`.repeat(5) + '</span>'}<h3 style="font-size:17px;margin-top:4px">${t('proofT')}</h3><p class="muted" style="font-size:12.5px">${t('proofS')}</p></div></div>
          <div class="hscroll">${revs.map(r => { const p = pById(r.p); return `<div class="rvw">${'<span class="stars">' + `<svg viewBox="0 0 24 24">${P.star}</svg>`.repeat(5) + '</span>'}<p>“${L(r)}”</p><div class="rvw-f"><img loading="lazy" src="${IMG(p.img, 100, 100)}" alt=""><div><b>${r.n}</b><span class="ver-buy">${I('check', 'xxs')}${t('verBuy')}</span></div></div></div>`; }).join('')}</div></div></section>

        <section class="sec last"><div class="vband rv"><div><span class="k">${t('vK')}</span><h3>${t('vTitle')}</h3><p>${t('vText')}</p></div>
          <div><div class="vsteps"><div><i>1</i>${t('vs1')}</div><div><i>2</i>${t('vs2')}</div><div><i>3</i>${t('vs3')}</div></div><button class="btn gold" data-vendor>${t('vBtn')} ${I('arrow', 'sm flip')}</button></div></div></section>
      </div>
      <div class="marquee d-only"><div class="mq-in">${[0, 1].map(() => `<span>${BOUTIQUES.map(b => esc(L(b))).join('</span><span>')}</span>`).join('')}</div></div>
    </div>`;
  };

  V.cats = () => `<div class="wrap page"><div class="ph rv"><div class="k">${t('catsK')}</div><h1>${t('categories')}</h1><p>${BOUTIQUES.length} ${t('boutiquesIn')} · ${PRODUCTS.length} ${t('productsIn')}</p></div>
    <div class="cgrid">${CATS.map(c => {
      const nb = BOUTIQUES.filter(b => b.cat === c.id).length, np = PRODUCTS.filter(p => bById(p.b).cat === c.id).length;
      return `<a class="bt rv" href="#/c/${c.id}"><img loading="lazy" src="${IMG(c.img, 700, 700)}" alt=""><span class="go">${I('arrow', 'sm flip')}</span><div><h3>${L(c)}</h3><p>${nb} ${t('boutiquesIn')} · ${np} ${t('productsIn')}</p></div></a>`;
    }).join('')}</div></div>`;

  const optLabel = o => t(o === 'low' ? 'priceLow' : o === 'high' ? 'priceHigh' : o === 'new' ? 'newest' : o);
  const sortSel = (cur, opts) => `<label class="select">${I('filter', 'xs')}<select data-sort>${opts.map(o => `<option value="${o}" ${o === cur ? 'selected' : ''}>${optLabel(o)}</option>`).join('')}</select>${I('down', 'xxs')}</label>`;
  const sortB = (list, s) => { const l = [...list]; if (s === 'new') l.sort((a, b) => b.since - a.since || b.sales - a.sales); else if (s === 'rated') l.sort((a, b) => b.rating - a.rating); else if (s === 'az') l.sort((a, b) => L(a).localeCompare(L(b), LANG)); else l.sort((a, b) => b.sales - a.sales); return l; };
  const sortP = (list, s) => { const l = [...list]; if (s === 'new') l.sort((a, b) => (b.tags.includes('new') - a.tags.includes('new')) || b.sold - a.sold); else if (s === 'low') l.sort((a, b) => a.price - b.price); else if (s === 'high') l.sort((a, b) => b.price - a.price); else if (s === 'rated') l.sort((a, b) => b.rating - a.rating); else l.sort((a, b) => b.sold - a.sold); return l; };

  V.boutiques = r => {
    const cat = r.q.get('cat') || '', s = r.q.get('sort') || 'popular', q = (r.q.get('bq') || '').trim().toLowerCase(), f = r.q.get('f');
    const list = sortB(BOUTIQUES.filter(b => (!cat || b.cat === cat) && (!f || (f === 'kw' && b.kuwait)) && (!q || (b.en + ' ' + b.ar).toLowerCase().includes(q))), s);
    const mk = c => `#/boutiques?${new URLSearchParams({ ...(c ? { cat: c } : {}), sort: s, ...(f ? { f } : {}) })}`;
    return `<div class="wrap page"><div class="ph rv"><div class="k">${t('bK')}</div><h1>${f === 'kw' ? t('madeKw') : t('boutiques')}</h1><p>${t('bS')}</p></div>
      <div class="listing"><aside class="side d-only"><h4>${t('categories')}</h4><a href="${mk('')}" class="${!cat ? 'on' : ''}">${t('allCats')}<span>${BOUTIQUES.length}</span></a>${CATS.map(c => `<a href="${mk(c.id)}" class="${cat === c.id ? 'on' : ''}">${L(c)}<span>${BOUTIQUES.filter(b => b.cat === c.id).length}</span></a>`).join('')}</aside>
      <div><form class="search" data-bsearch style="box-shadow:none;height:52px;margin-bottom:12px">${I('search', 'sm')}<input name="bq" value="${esc(q)}" placeholder="${t('findB')}" autocomplete="off"></form>
        <div class="chips cats-chips"><a class="chip ${!cat ? 'on' : ''}" href="${mk('')}">${t('allCats')}</a>${CATS.map(c => `<a class="chip ${cat === c.id ? 'on' : ''}" href="${mk(c.id)}">${L(c)}</a>`).join('')}</div>
        <div class="toolbar">${sortSel(s, ['popular', 'new', 'rated', 'az'])}<span class="count">${list.length} ${t('showing')}</span></div>
        ${list.length ? `<div class="bgrid">${list.map(b => `<div class="rv">${bcard(b)}</div>`).join('')}</div>` : `<div class="empty">${I('store')}<h3>${t('noRes')}</h3><p>${t('noResTx')}</p></div>`}</div></div></div>`;
  };

  V.c = r => {
    const c = catById(r.arg) || CATS[0], tab = r.q.get('tab') || 'p', s = r.q.get('sort') || 'popular';
    const bs = BOUTIQUES.filter(b => b.cat === c.id), ps = sortP(PRODUCTS.filter(p => bById(p.b).cat === c.id), s);
    return `<div class="wrap page"><div class="ph rv"><div class="k">${t('categories')}</div><h1>${L(c)}</h1><p>${bs.length} ${t('boutiquesIn')} · ${ps.length} ${t('productsIn')}</p></div>
      <div class="listing"><aside class="side d-only"><h4>${t('categories')}</h4>${CATS.map(x => `<a href="#/c/${x.id}" class="${x.id === c.id ? 'on' : ''}">${L(x)}<span>${PRODUCTS.filter(p => bById(p.b).cat === x.id).length}</span></a>`).join('')}</aside>
      <div><div class="seg" style="max-width:480px"><button data-go="#/c/${c.id}?tab=p" class="${tab === 'p' ? 'on' : ''}">${I('grid', 'sm')}${t('products')} (${ps.length})</button><button data-go="#/c/${c.id}?tab=b" class="${tab === 'b' ? 'on' : ''}">${I('store', 'sm')}${t('boutiques')} (${bs.length})</button></div>
      ${tab === 'p' ? `<div class="toolbar">${sortSel(s, ['popular', 'new', 'low', 'high'])}<span class="count">${ps.length} ${t('items')}</span></div><div class="pgrid">${ps.map(p => pcard(p)).join('')}</div>` : `<div class="bgrid" style="margin-top:14px">${bs.map(bcard).join('')}</div>`}</div></div></div>`;
  };

  V.b = r => {
    const b = bById(r.arg) || BOUTIQUES[0], tab = r.q.get('tab') || 'products', s = r.q.get('sort') || 'popular';
    const all = productsOf(b.id), ps = sortP(all, s);
    let body;
    if (tab === 'products') body = `<div class="chips" style="margin-bottom:16px">${['popular', 'new', 'low', 'high'].map(o => `<a class="chip ${s === o ? 'on' : ''}" href="#/b/${b.id}?sort=${o}">${optLabel(o)}</a>`).join('')}</div><div class="pgrid">${ps.map(p => pcard(p)).join('')}</div>`;
    else if (tab === 'reviews') body = `<div class="rv-sum"><div><b>${b.rating.toFixed(1)}</b><div style="margin-top:6px">${stars(b.rating, b.reviews)}</div></div><div class="bars">${[[5, 84], [4, 11], [3, 3], [2, 1], [1, 1]].map(([n, w]) => `<div><span>${n}</span><i style="--w:${w}%"></i></div>`).join('')}</div></div>
      ${REVIEWS.map((x, i) => `<div class="rev"><div class="rev-h rv-h"><span>${x.n}</span>${stars(x.r)}</div><p>${L(x)}</p>${i < 2 ? `<div class="rv-ph">${all.slice(i, i + 2).map(p => `<img loading="lazy" src="${IMG(p.img, 120, 120)}" alt="">`).join('')}</div>` : ''}<span class="ver-buy" style="margin-top:8px">${I('check', 'xxs')}${t('verBuy')}</span></div>`).join('')}`;
    else body = `<div class="story"><blockquote>“${L(b.tag)} ${AR() ? 'كل قطعة نختارها بحب ونجهزها لتوصل لكم بأفضل حال.' : 'Every piece is chosen with love and prepared to reach you in perfect condition.'}”</blockquote><cite>— ${esc(L(b))}</cite></div>
      <div class="facts"><div>${I('grid')}${t('category')}<span>${L(catById(b.cat))}</span></div><div>${I('cal')}${t('joined')}<span>${b.since}</span></div>${b.kuwait ? `<div>${I('flag')}${t('madeKw')}<span>✓</span></div>` : ''}<div>${I('truck')}${t('fulfil')}</div><div>${I('ret')}${t('ret7')}</div></div>`;
    const hls = [[t('hlNew'), all[0]], [t('hlBest'), all[1] || all[0]], [t('hlGift'), all[2] || all[0]], [t('hlRev'), all[3] || all[0]]];
    return `<div class="bp"><div class="bp-cover"><img src="${IMG(b.cover, 1800, 700)}" alt=""></div>
      <div class="wrap"><div class="bp-wrap"><div class="bp-aside">
        <div class="bp-head">${mono(b, 104)}<h1>${esc(L(b))} ${VER}</h1><p>${esc(L(b.tag))}</p>
          <div class="bp-badges"><span class="pill line">${I('shield', 'xxs')}${t('verifiedB')}</span>${b.kuwait ? `<span class="pill kw">${t('madeKw')}</span>` : ''}${b.isNew ? `<span class="pill new">${t('newBoutique')}</span>` : ''}<span class="pill line">${I('truck', 'xxs')}${t('deliveredBy')}</span></div>
          <div class="bp-stats"><div><b>${b.rating.toFixed(1)}</b><span>${t('rating')}</span></div><div><b>${kfmt(b.followers)}</b><span>${t('followers')}</span></div><div><b>${all.length}</b><span>${t('products')}</span></div></div>
          <div class="bp-actions">${followBtn(b)}<button class="icon-btn" data-share aria-label="share">${I('share', 'sm')}</button><a class="icon-btn" href="#/b/${b.id}?tab=about" aria-label="info">${I('info', 'sm')}</a></div></div>
        <div class="hl">${hls.map(([l, p]) => `<a href="#/b/${b.id}?sort=${l === t('hlNew') ? 'new' : 'popular'}"><span class="im"><img loading="lazy" src="${IMG(p.img, 160, 160)}" alt=""></span>${l}</a>`).join('')}</div></div>
      <div class="bp-main"><div class="tabs"><a href="#/b/${b.id}" class="${tab === 'products' ? 'on' : ''}">${t('products')} (${all.length})</a><a href="#/b/${b.id}?tab=reviews" class="${tab === 'reviews' ? 'on' : ''}">${t('reviews')}</a><a href="#/b/${b.id}?tab=about" class="${tab === 'about' ? 'on' : ''}">${t('about')}</a></div>${body}</div></div></div></div>`;
  };

  V.p = r => {
    const p = pById(r.arg) || PRODUCTS[0], b = bById(p.b);
    viewed = [p.id, ...viewed.filter(x => x !== p.id)].slice(0, 8); save();
    const more = productsOf(b.id).filter(x => x.id !== p.id);
    const gal = [p.img, ...more.slice(0, 3).map(x => x.img)];
    const like = PRODUCTS.filter(x => x.b !== b.id && bById(x.b).cat === b.cat).concat(PRODUCTS.filter(x => x.tags.includes('best') && x.b !== b.id)).filter((x, i, a) => a.indexOf(x) === i).slice(0, 8);
    const st = stockOf(p), cat = b.cat;
    const sizeOpts = ['abayas', 'fashion', 'men'].includes(cat) ? ['52', '54', '56', '58', '60'] : cat === 'perfume' ? ['50ml', '100ml'] : null;
    const bundle = [p, ...PRODUCTS.filter(x => x.id !== p.id && (x.b === p.b || x.tags.includes('addon'))).slice(0, 2)];
    const bSum = bundle.reduce((a, x) => a + x.price, 0);
    return `<div class="pp-page"><div class="wrap"><div class="pp">
      <div class="pp-gal"><div class="pp-main" data-gal>${gal.map(g => `<img src="${IMG(g, 1100, 1260)}" alt="">`).join('')}</div>
        <div class="pp-thumbs">${gal.map((g, i) => `<button data-thumb="${i}" class="${i ? '' : 'on'}"><img src="${IMG(g, 180, 220)}" alt=""></button>`).join('')}</div>
        <div class="pp-dots">${gal.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>
        <span class="pp-views"><i></i>${8 + (hash(p.id) % 30)} ${t('viewing')}</span>
        <div class="pp-float m-only"><button class="wish ${wish.includes(p.id) ? 'on' : ''}" data-wish="${p.id}" aria-label="wishlist">${I('heart')}</button></div></div>
      <div class="pp-info">
        <a class="by" href="#/b/${b.id}">${mono(b, 28)}${esc(L(b))} ${VER}</a>
        <h1>${esc(L(p))}</h1>
        <div class="pp-rate">${stars(p.rating, 40 + (hash(p.id) % 300))}<a href="#/b/${b.id}?tab=reviews">${t('reviews')}</a><span class="muted">· ${p.sold.toLocaleString('en-US')} ${t('sold')}</span>${tagPill(p)}</div>
        <div class="pp-price"><span class="price">${money(p.price)}${p.compare ? `<s>${money(p.compare)}</s>` : ''}</span>${p.compare ? `<span class="save">${t('save')} ${money(p.compare - p.price)}</span>` : ''}</div>
        ${sizeOpts ? `<div class="opt-h"><span>${cat === 'perfume' ? t('volume') : t('size')}</span>${cat !== 'perfume' ? `<a href="#">${t('guide')}</a>` : ''}</div><div class="sizes">${sizeOpts.map((s, i) => `<button data-size class="${i === 1 ? 'on' : ''} ${i === sizeOpts.length - 1 && sizeOpts.length > 2 ? 'out' : ''}">${s}</button>`).join('')}</div>` : ''}
        ${st <= 6 ? `<div class="stock">${I('bolt', 'xxs')} ${t('onlyLeft', { n: st })}<i><b style="width:${st * 12}%"></b></i></div>` : ''}
        <div class="eta">${I('truck')}<span>${t('etaA')} <b data-eta>--</b> ${t('etaB')}</span></div>
        <div class="buy" data-buy><div class="qty"><button data-pq="-1" aria-label="-">${I('minus', 'sm')}</button><span data-pqv>1</span><button data-pq="1" aria-label="+">${I('plus', 'sm')}</button></div>
          <button class="btn" data-add="${p.id}" data-qty-from="pq">${I('bag', 'sm')}${t('addBag')}</button>
          <button class="btn apple" dir="ltr" data-buynow="${p.id}">${t('buyNow')} ${I('apple', 'sm')} Pay</button></div>
        <div class="assure"><div>${I('truck')}${t('a1')}</div><div>${I('ret')}${t('a2')}</div><div>${I('shield')}${t('a3')}</div></div>
        <a class="seller" href="#/b/${b.id}">${mono(b, 50, true)}<div><small>${t('soldBy')}</small><b>${esc(L(b))} ${VER}</b><em>${stars(b.rating)}<span>${kfmt(b.followers)} ${t('followers')}</span></em></div>${followBtn(b)}</a>
        <div class="acc"><details open><summary>${t('desc')}${I('plus', 'sm')}</summary><p>${t('descTx')}</p></details><details><summary>${t('shipRet')}${I('plus', 'sm')}</summary><p>${t('shipRetTx')}</p></details></div>
      </div></div>
      <section class="sec"><div class="bundle rv"><div class="sec-h" style="margin-bottom:12px"><div><h2 style="font-size:19px">${t('bundleT')}</h2><p>${t('bundleS')}</p></div></div>
        <div class="bundle-items" data-bundle>${bundle.map((x, i) => `${i ? `<span class="plus">${I('plus', 'sm')}</span>` : ''}<label><input type="checkbox" checked data-bx="${x.id}" data-price="${x.price}"><img loading="lazy" src="${IMG(x.img, 200, 230)}" alt=""><small>${esc(L(x))}</small><span class="price" style="font-size:12.5px">${money(x.price)}</span></label>`).join('')}</div>
        <div class="bundle-f"><div><b data-btotal>${money(bSum * 0.9)}</b><small data-bsave>${t('youSave')} ${money(bSum * 0.1)}</small></div><button class="btn gold sm" data-addall>${I('bagplus', 'sm')}${t('addAll')}</button></div></div></section>
      ${more.length ? `<section class="sec">${sh('', `${t('moreFrom')} ${esc(L(b))}`, '', `#/b/${b.id}`)}<div class="hscroll">${more.map(x => pcard(x)).join('')}</div></section>` : ''}
      <section class="sec" style="padding-bottom:40px">${sh('', t('alsoLike'))}<div class="hscroll">${like.map(x => pcard(x)).join('')}</div></section></div>
      <div class="sticky-buy m-only" data-sticky><img src="${IMG(p.img, 100, 120)}" alt=""><div class="p"><small>${esc(L(p))}</small><span class="price">${money(p.price)}</span></div><button class="btn" data-add="${p.id}">${I('bag', 'sm')}${t('addBag')}</button></div></div>`;
  };

  V.search = r => {
    const q = (r.q.get('q') || '').trim(), tab = r.q.get('tab') || 'p', f = r.q.get('f'), ql = q.toLowerCase();
    const mp = p => { const b = bById(p.b), c = catById(b.cat); return !ql || [p.en, p.ar, b.en, b.ar, c.en, c.ar].join(' ').toLowerCase().includes(ql); };
    let ps = PRODUCTS.filter(mp);
    if (f === 'new') ps = ps.filter(p => p.tags.includes('new'));
    if (f === 'u10') ps = ps.filter(p => p.price < 10);
    ps = sortP(ps, 'popular');
    const bs = BOUTIQUES.filter(b => !ql || [b.en, b.ar, catById(b.cat).en, catById(b.cat).ar, b.tag.en, b.tag.ar].join(' ').toLowerCase().includes(ql));
    const showSug = !q && !f && !r.q.has('tab');
    const head = `<form class="s-top" data-search><div class="search">${I('search', 'sm')}<input name="q" value="${esc(q)}" placeholder="${t('search')}" autocomplete="off" ${showSug ? 'data-autofocus' : ''}><button class="s-btn" aria-label="search">${I('arrow', 'sm flip')}</button></div></form>`;
    if (showSug) {
      const pop = AR() ? ['عباية', 'عود', 'كوكيز', 'شمعة', 'لؤلؤ', 'هدية'] : ['abaya', 'oud', 'cookies', 'candle', 'pearl', 'gift'];
      const rec = AR() ? ['عبايات نور', 'طقم هدايا'] : ['Noor Abayas', 'gift set'];
      return `<div class="wrap page">${head}<div class="s-sug"><h4>${t('recent')}</h4><div class="chips">${rec.map(x => `<a class="chip" href="#/search?q=${encodeURIComponent(x)}">${I('clock', 'xs')}${x}</a>`).join('')}</div>
        <h4>${t('popularS')}</h4><div class="chips">${pop.map((x, i) => `<a class="chip" href="#/search?q=${encodeURIComponent(x)}">${i < 2 ? I('bolt', 'xs') : I('search', 'xs')}${x}</a>`).join('')}</div>
        <h4>${t('recentV')}</h4><div class="recent">${viewed.map(pById).filter(Boolean).map(p => `<a href="#/p/${p.id}"><img loading="lazy" src="${IMG(p.img, 170, 200)}" alt=""><span>${esc(L(p))}</span></a>`).join('')}</div></div>
        <section class="sec">${sh('', t('shelvesT'), '', '#/boutiques')}<div class="hscroll shelves">${sortB(BOUTIQUES, 'popular').slice(0, 6).map(shelf).join('')}</div></section></div>`;
    }
    const title = f === 'new' ? (AR() ? 'وصل حديثاً' : 'New in') : f === 'u10' ? t('o3') : q ? `${ps.length + bs.length} ${t('results')} “${esc(q)}”` : t('bestT');
    const base = `#/search?q=${encodeURIComponent(q)}${f ? '&f=' + f : ''}`;
    return `<div class="wrap page">${head}<div class="ph" style="padding-top:0"><h1 style="font-size:24px">${title}</h1></div>
      <div class="seg" style="margin-bottom:16px;max-width:480px"><button data-go="${base}&tab=p" class="${tab === 'p' ? 'on' : ''}">${I('grid', 'sm')}${t('products')} (${ps.length})</button><button data-go="${base}&tab=b" class="${tab === 'b' ? 'on' : ''}">${I('store', 'sm')}${t('boutiques')} (${bs.length})</button></div>
      ${tab === 'p' ? (ps.length ? `<div class="pgrid">${ps.map(p => pcard(p)).join('')}</div>` : `<div class="empty">${I('search')}<h3>${t('noRes')}</h3><p>${t('noResTx')}</p></div>`) : (bs.length ? `<div class="bgrid">${bs.map(bcard).join('')}</div>` : `<div class="empty">${I('store')}<h3>${t('noRes')}</h3><p>${t('noResTx')}</p></div>`)}</div>`;
  };

  V.following = () => {
    const fol = follows.map(bById).filter(Boolean);
    if (!fol.length) return `<div class="wrap page"><div class="empty">${I('heart')}<h3>${t('fEmpty')}</h3><p>${t('fEmptyTx')}</p></div><section class="sec">${sh('', t('suggested'), '', '#/boutiques')}<div class="hscroll shelves">${sortB(BOUTIQUES, 'popular').slice(0, 6).map(shelf).join('')}</div></section></div>`;
    const feed = sortP(PRODUCTS.filter(p => follows.includes(p.b)), 'new');
    return `<div class="wrap page"><div class="ph d-only"><h1>${t('following')}</h1><p>${t('fEmptyTx')}</p></div>
      <div class="fol-row">${fol.map((b, i) => `<a href="#/b/${b.id}"><span class="ring ${i > 1 ? 'seen' : ''}"><span>${mono(b, 62)}</span></span><span class="nm">${esc(L(b))}</span>${i < 2 ? `<em>${i + 2} ${t('newItems')}</em>` : ''}</a>`).join('')}<a href="#/boutiques"><span class="ring seen"><span><span class="mono" style="width:62px;height:62px;background:var(--sand);color:var(--ink)">${I('plus')}</span></span></span><span class="nm">${t('explore')}</span></a></div>
      <section class="sec">${sh('', t('newFromF'))}<div class="pgrid">${feed.map(p => pcard(p)).join('')}</div></section>
      <section class="sec">${sh('', t('suggested'), '', '#/boutiques')}<div class="hscroll shelves">${BOUTIQUES.filter(b => !follows.includes(b.id)).slice(0, 6).map(shelf).join('')}</div></section></div>`;
  };

  V.account = () => {
    const o = store.get('lastOrder', null), items = o ? o.items : [{ id: 'burgundy-abaya' }, { id: 'choc-cookies' }, { id: 'oud-candle' }];
    const step = o ? 1 : 2, steps = [t('placed'), t('packed'), t('onWay'), t('delivered')];
    return `<div class="wrap page"><div class="ph d-only"><h1>${t('account')}</h1></div><div class="acct-wrap"><div>
      <div class="acct"><span class="av">${AR() ? 'س' : 'S'}</span><div><h3>${t('hi')}</h3><p dir="ltr">+965 •••• 4471</p></div></div>
      <div class="tier"><div class="tier-h"><b>${I('crown', 'xs')} ${t('tierT')}</b><span class="muted">1,240 ${t('points')}</span></div><i><b></b></i><small>${t('tierS')}</small></div>
      <div class="menu"><a href="#/account">${I('box')}${t('orders')}<span class="r">${I('chev', 'xs flip')}</span></a><a href="#/search?q=&tab=p">${I('heart')}${t('wishlist')}<span class="r">${wish.length} ${I('chev', 'xs flip')}</span></a><a href="#/account">${I('pin')}${t('addresses')}<span class="r">${I('chev', 'xs flip')}</span></a>
        <div class="row">${I('globe')}${t('lang')}<div class="lang-tg"><button data-lang="ar" class="${AR() ? 'on' : ''}">العربية</button><button data-lang="en" class="${AR() ? '' : 'on'}">English</button></div></div>
        <label>${I('bell')}${t('notif')}<input type="checkbox" checked hidden><span class="switch"></span></label></div>
      <div class="menu"><button data-vendor>${I('store')}${t('vBtn')}<span class="r">${I('chev', 'xs flip')}</span></button><a href="#/account">${I('help')}${t('help')}<span class="r">${I('chev', 'xs flip')}</span></a><a href="#/account">${I('out')}${t('signout')}</a></div></div>
      <div><div class="order"><div class="order-h"><b>${t('lastOrder')}</b><span class="muted">#${o ? o.no : 'AF-20418'}</span></div><div class="order-imgs">${items.map(i => pById(i.id)).filter(Boolean).slice(0, 5).map(p => `<img src="${IMG(p.img, 120, 140)}" alt="">`).join('')}</div>
        <div class="track">${steps.map((s, i) => `<div class="${i < step ? 'done' : ''} ${i === step ? 'now' : ''}">${s}</div>`).join('')}</div></div>
        <div class="order" style="display:flex;gap:12px;align-items:center">${I('truck')}<div style="font-size:13.5px">${t('oneDelivery')}</div></div>
        <section class="sec">${sh('', t('recentV'))}<div class="hscroll">${viewed.map(pById).filter(Boolean).map(p => pcard(p)).join('')}</div></section></div></div></div>`;
  };

  V.checkout = () => {
    seedCart(); updateCount();
    const sub = cartSub() + (gift && cartSub() < GIFT ? 0.5 : 0), disc = promo ? sub * 0.1 : 0, fee = sub >= FREE ? 0 : 1;
    return `<div class="wrap page"><div class="ph d-only"><h1>${t('checkout')}</h1></div><div class="co-wrap"><div class="co">
      <div class="express"><p>${t('expressP')}</p><div class="express-btns"><button class="btn apple" dir="ltr" data-place>${I('apple', 'sm')} Pay</button><button class="btn" style="background:#0B4EA2" data-place>KNET</button></div></div>
      <div class="or">${t('orPay')}</div>
      <div class="box"><h3><em>1</em>${t('contact')}</h3><div class="fgrid">
        <div class="field"><label>${t('name')}</label><input value="${AR() ? 'سارة العتيبي' : 'Sara Alotaibi'}" autocomplete="name"></div><div class="field"><label>${t('phone')}</label><input dir="ltr" value="+965 5000 4471" inputmode="tel"></div>
        <div class="field"><label>${t('gov')}</label><select>${(AR() ? ['العاصمة', 'حولي', 'الفروانية', 'الأحمدي', 'الجهراء', 'مبارك الكبير'] : ['Capital', 'Hawalli', 'Farwaniya', 'Ahmadi', 'Jahra', 'Mubarak Al-Kabeer']).map(x => `<option>${x}</option>`).join('')}</select></div>
        <div class="field"><label>${t('area')}</label><input value="${AR() ? 'السالمية' : 'Salmiya'}"></div><div class="field"><label>${t('block')}</label><input value="4" inputmode="numeric"></div><div class="field"><label>${t('street')}</label><input value="12"></div>
        <div class="field full"><label>${t('house')}</label><input value="${AR() ? 'منزل ٢١' : 'House 21'}"></div></div></div>
      <div class="box"><h3><em>2</em>${t('delivery')}</h3>
        <label class="opt on" data-opt="d"><span class="best">${t('bestV')}</span><input type="radio" name="d" value="${fee}" checked><span class="rd"></span><div><b>${t('std')}</b><small>${t('stdS')}</small></div><span class="tag">${fee ? money(fee) : t('free')}</span></label>
        <label class="opt" data-opt="d"><input type="radio" name="d" value="2.5"><span class="rd"></span><div><b>${t('exp')}</b><small>${t('expS')}</small></div><span class="tag">${money(2.5)}</span></label></div>
      <div class="box"><h3><em>3</em>${t('payment')}</h3>
        <label class="opt on" data-opt="p"><input type="radio" name="p" checked><span class="rd"></span><div><b>KNET</b><small>${t('knetS')}</small></div><span class="pm-logo" style="color:#0B4EA2">KNET</span></label>
        <label class="opt" data-opt="p"><input type="radio" name="p"><span class="rd"></span><div><b>Apple Pay</b><small>${t('appleS')}</small></div><span class="pm-logo" style="background:#000;color:#fff;border-color:#000">${I('apple', 'xxs')}Pay</span></label>
        <label class="opt" data-opt="p"><input type="radio" name="p"><span class="rd"></span><div><b>${t('card')}</b><small>${t('cardS')}</small></div><span class="pm-logo" style="color:#1A1F71">VISA</span></label></div></div>
      <div class="summary"><div class="box"><h3>${t('summary')}</h3>
        ${cart.map(i => { const p = pById(i.id); return p ? `<div class="sum-item"><span class="im"><img src="${IMG(p.img, 100, 116)}" alt=""><em>${i.q}</em></span><div><b style="font-weight:500">${esc(L(p))}</b><small>${esc(L(bById(p.b)))}</small></div><span class="price">${money(p.price * i.q)}</span></div>` : ''; }).join('')}
        <form class="promo" data-promo><input placeholder="${t('promo')} · ARFUF10" value="${promo ? 'ARFUF10' : ''}"><button class="btn sm ghost">${t('apply')}</button></form>${promo ? `<p style="font-size:12.5px;color:var(--ok);font-weight:600">${I('check', 'xxs')} ${t('promoOk')}</p>` : ''}
        <div style="margin-top:10px"><div class="sum-line"><span>${t('subtotal')}</span><span>${money(sub)}</span></div>${cartSave() ? `<div class="sum-line sv"><span>${t('savings')}</span><span>-${money(cartSave())}</span></div>` : ''}${promo ? `<div class="sum-line sv"><span>${t('discount')}</span><span>-${money(disc)}</span></div>` : ''}
        <div class="sum-line"><span>${t('deliveryFee')}</span><span data-dfee>${fee ? money(fee) : t('free')}</span></div><div class="sum-line tot"><span>${t('total')}</span><span data-total data-base="${sub - disc}">${money(sub - disc + fee)}</span></div></div>
        <button class="btn block gold" style="margin-top:14px;height:56px;font-size:16px" data-place>${I('shield', 'sm')}${t('place')}</button>
        <div class="guar"><div>${I('shield')}${t('g1')}</div><div>${I('ret')}${t('g2')}</div><div>${I('check')}${t('g3')}</div></div></div></div></div></div>`;
  };

  V.done = () => {
    const o = store.get('lastOrder', { no: 'AF-20419' });
    return `<div class="wrap page"><div class="done-card"><div class="done-ic">${I('check')}</div><h1 style="font-size:28px">${t('thanks')}</h1><p class="muted" style="max-width:440px;margin:10px auto 0">${t('thanksTx')}</p>
      <div class="box" style="max-width:440px;margin:24px auto;text-align:start"><div class="sum-line"><span>${t('orderNo')}</span><b>#${o.no}</b></div><div class="sum-line"><span>${t('arrives')}</span><b>${t('tomorrow')}</b></div></div>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn" href="#/home">${t('keep')}</a><a class="btn ghost" href="#/account">${t('track')}</a></div></div></div>`;
  };

  /* ================= cart ================= */
  function renderCart() {
    const body = $('#cd-body'), foot = $('#cd-foot');
    $('#cd-title').innerHTML = `${t('yourBag')} <small>(${cartCount()})</small>`;
    if (!cart.length) { body.innerHTML = `<div class="cd-empty">${I('bag')}<h3>${t('emptyBag')}</h3><p class="muted" style="font-size:14px;margin:6px 0 20px">${t('emptyBagTx')}</p><a class="btn" href="#/boutiques" data-close-cart>${t('explore')}</a></div><div style="margin-top:24px">${upsells()}</div>`; foot.hidden = true; return; }
    foot.hidden = false;
    const sub = cartSub(), sv = cartSave(), giftFree = sub >= GIFT;
    const groups = {}; cart.forEach(i => { const p = pById(i.id); if (p) (groups[p.b] = groups[p.b] || []).push(i); });
    const msg = sub < FREE ? t('freeLeft', { x: `<b>${money(FREE - sub)}</b>` }) : sub < GIFT ? `<b class="ok">${I('check', 'xxs')} ${t('freeOk')}</b> · ${t('giftLeft', { x: money(GIFT - sub) })}` : `<b class="ok">${I('check', 'xxs')} ${t('allOk')}</b>`;
    const pos = v => `${(v / GIFT) * 100}%`;
    body.innerHTML = `<div class="ship">${msg}<div class="ship-line" style="--w:${Math.min(100, (sub / GIFT) * 100)}%"><b></b>
        <span class="${sub >= FREE ? 'ok' : ''}" style="inset-inline-start:${pos(FREE)}">${I('truck')}<em>${t('mFree')}</em></span><span class="${giftFree ? 'ok' : ''}" style="inset-inline-start:calc(100% - 12px)">${I('gift')}<em style="inset-inline-end:0">${t('mGift')}</em></span></div></div>
      ${Object.entries(groups).map(([bid, items]) => { const b = bById(bid); return `<div class="cgroup"><div class="cgroup-h">${mono(b, 26)}${esc(L(b))} ${VER}<a href="#/b/${b.id}" data-close-cart>${t('visit')}</a></div>
        ${items.map(i => { const p = pById(i.id); return `<div class="citem"><img src="${IMG(p.img, 150, 180)}" alt=""><div class="i"><h5>${esc(L(p))}</h5><span class="price" style="font-size:14px">${money(p.price)}${p.compare ? `<s>${money(p.compare)}</s>` : ''}</span>
          <div class="row"><div class="qty"><button data-q="${p.id}" data-d="-1" aria-label="-">${I('minus', 'xs')}</button><span>${i.q}</span><button data-q="${p.id}" data-d="1" aria-label="+">${I('plus', 'xs')}</button></div><button class="rm" data-rm="${p.id}" aria-label="remove">${I('trash', 'sm')}</button></div></div></div>`; }).join('')}</div>`; }).join('')}
      ${upsells()}
      <label class="gift"><input type="checkbox" hidden data-gift ${gift || giftFree ? 'checked' : ''} ${giftFree ? 'disabled' : ''}>${I('gift')}<div style="flex:1">${t('giftWrap')}<small>${giftFree ? t('giftFree') : t('giftWrapS')}</small></div><span class="switch"></span></label>`;
    const tot = sub + (gift && !giftFree ? 0.5 : 0);
    $('#cd-lines').innerHTML = `<div class="cd-line"><span>${t('subtotal')}</span><span>${money(sub + sv)}</span></div>${sv ? `<div class="cd-line sv"><span>${t('savings')}</span><span>-${money(sv)}</span></div>` : ''}`;
    $('#cd-sub').textContent = money(tot);
    $('[data-i18n-tot]').textContent = t('total'); $('[data-i18n-co]').innerHTML = `${t('checkout')} ${I('arrow', 'sm flip')}`; $('[data-i18n-one]').textContent = t('oneDelivery');
  }
  function upsells() {
    const inCart = cart.map(i => i.id), bIn = cart.map(i => pById(i.id)?.b);
    const list = PRODUCTS.filter(p => !inCart.includes(p.id) && p.tags.includes('addon')).sort((a, b) => (bIn.includes(b.b) - bIn.includes(a.b)) || b.sold - a.sold).slice(0, 6);
    if (!list.length) return '';
    return `<div class="ups"><h4>${I('sparkle', 'sm')}${t('goesWith')}</h4><div class="hscroll">${list.map(p => `<div class="up"><div class="im"><a href="#/p/${p.id}" data-close-cart><img loading="lazy" src="${IMG(p.img, 280, 280)}" alt=""></a><button data-upadd="${p.id}" aria-label="add">${I('plus', 'xs')}</button></div><div class="b"><h6>${esc(L(p))}</h6><span class="price">${money(p.price)}</span></div></div>`).join('')}</div></div>`;
  }
  const openCart = () => { renderCart(); $('#cd').classList.add('open'); document.body.style.overflow = 'hidden'; };
  const closeCart = () => { $('#cd').classList.remove('open'); document.body.style.overflow = ''; };
  function flyFrom(el) {
    const src = el && el.closest('.pc, .pp-page, .up, .dcard');
    const img = src && $('img', src); const target = [...$$('[data-open-cart]')].find(x => x.offsetParent);
    if (!img || !target) return;
    const a = img.getBoundingClientRect(), b = target.getBoundingClientRect();
    const f = document.createElement('img'); f.src = img.currentSrc || img.src; f.className = 'fly';
    Object.assign(f.style, { left: a.left + 'px', top: a.top + 'px', width: Math.min(a.width, 160) + 'px', height: Math.min(a.height, 190) + 'px' });
    document.body.appendChild(f);
    requestAnimationFrame(() => Object.assign(f.style, { left: b.left + b.width / 2 - 14 + 'px', top: b.top + b.height / 2 - 14 + 'px', width: '28px', height: '28px', opacity: '.4', borderRadius: '50%' }));
    setTimeout(() => f.remove(), 800);
  }
  function addToCart(id, q = 1, mode = 'open', el) {
    const ex = cart.find(i => i.id === id); if (ex) ex.q += q; else cart.push({ id, q });
    save();
    if (mode === 'fly') { flyFrom(el); setTimeout(() => { updateCount(true); toast(t('added')); }, 700); }
    else if (mode === 'quiet') { updateCount(true); renderCart(); }
    else { updateCount(true); openCart(); }
  }

  /* ================= misc ================= */
  let toastT;
  function toast(msg) { const el = $('#toast'); el.innerHTML = I('check') + msg; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2300); }
  function vendorSheet() {
    const s = $('#sheet');
    s.innerHTML = `<div class="sheet-in"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px"><h3>${t('vFormT')}</h3><button class="tb-btn" data-close-sheet style="margin:-8px">${I('close')}</button></div><p>${t('vFormS')}</p>
      <form class="fgrid" data-vform><div class="field full"><label>${t('bizName')}</label><input required placeholder="${AR() ? 'مثال: بيت الحلوى' : 'e.g. Halwa House'}"></div><div class="field"><label>${t('name')}</label><input required></div><div class="field"><label>${t('phone')}</label><input dir="ltr" required value="+965 "></div>
      <div class="field full"><label>${t('bizCat')}</label><select>${CATS.map(c => `<option>${L(c)}</option>`).join('')}</select></div><div class="field full"><label>${t('insta')}</label><input dir="ltr" placeholder="@"></div>
      <button class="btn gold block full" style="margin-top:6px">${t('send')}</button></form></div>`;
    s.classList.add('open');
  }
  const pad = n => String(n).padStart(2, '0');
  function tick() {
    const now = new Date(), mid = new Date(now); mid.setHours(24, 0, 0, 0);
    let d = Math.max(0, Math.floor((mid - now) / 1000));
    const tm = $('[data-timer]'); if (tm) { const s = $$('span', tm); s[0].textContent = pad(Math.floor(d / 3600)); s[1].textContent = pad(Math.floor(d / 60) % 60); s[2].textContent = pad(d % 60); }
    $$('[data-eta]').forEach(eta => { const c = new Date(now); c.setHours(14, 0, 0, 0); if (c <= now) c.setDate(c.getDate() + 1); const e = Math.floor((c - now) / 1000); eta.textContent = AR() ? `${Math.floor(e / 3600)} س ${pad(Math.floor(e / 60) % 60)} د` : `${Math.floor(e / 3600)}h ${pad(Math.floor(e / 60) % 60)}m`; });
  }
  setInterval(tick, 1000);
  let phT, phI = 0;
  function rotatePh() {
    clearInterval(phT);
    const box = $('[data-sph]'); if (!box) return;
    const list = T.sPh[AR() ? 1 : 0];
    phT = setInterval(() => { const sp = $('span', box); if (!sp) return; sp.style.transform = 'translateY(-110%)'; sp.style.opacity = 0; setTimeout(() => { phI = (phI + 1) % list.length; sp.textContent = list[phI]; sp.style.transition = 'none'; sp.style.transform = 'translateY(110%)'; sp.offsetWidth; sp.style.transition = ''; sp.style.transform = 'none'; sp.style.opacity = 1; }, 450); }, 2600);
  }

  /* hero stories */
  let heroT, heroI = 0;
  function hero() {
    clearTimeout(heroT);
    const h = $('[data-hero]'); if (!h) return;
    const go = k => {
      heroI = (k + HERO.length) % HERO.length; const s = HERO[heroI], b = bById(s.b);
      $$('.slide', h).forEach((x, i) => x.classList.toggle('on', i === heroI));
      $$('.h-bars i', h).forEach((x, i) => { x.className = i < heroI ? 'done' : ''; });
      const bar = $$('.h-bars i', h)[heroI]; bar.offsetWidth; bar.className = 'run';
      $$('.h-thumbs button', h).forEach((x, i) => x.classList.toggle('on', i === heroI));
      const tx = $('[data-htx]', h);
      tx.innerHTML = `<span class="eb fade">${mono(b, 20)}${esc(L(b))} · ${t('heroEb')}</span><h1 class="fade">${AR() ? s.ar[0] : s.en[0]} <span class="accent">${AR() ? s.ar[1] : s.en[1]}</span></h1><p class="fade">${L(s.s)}</p><div class="h-cta fade"><a class="btn gold" href="${s.link}">${t('shopNow')} ${I('arrow', 'sm flip')}</a><a class="btn glass" href="#/b/${b.id}">${t('visitB')}</a></div>`;
      clearTimeout(heroT); heroT = setTimeout(() => go(heroI + 1), 6000);
    };
    h.onclick = e => { const n = e.target.closest('[data-hnav]'); const g = e.target.closest('[data-hgo]'); if (n) { e.preventDefault(); go(heroI + +n.dataset.hnav); } if (g) { e.preventDefault(); go(+g.dataset.hgo); } };
    go(0);
  }

  /* ================= HOME · VERSION 2 (editorial layout) ================= */
  const tx = (en, ar) => AR() ? ar : en;
  const EDIT_TABS = ['all', 'abayas', 'perfume', 'beauty', 'sweets', 'home', 'accessories'];
  const editList = c => sortP(PRODUCTS.filter(p => c === 'all' || bById(p.b).cat === c), 'popular').slice(0, 8);
  const GF_WHO = { mum: { en: 'Mum', ar: 'أمي', c: ['abayas', 'perfume', 'flowers', 'home', 'accessories'] }, wife: { en: 'Wife', ar: 'زوجتي', c: ['perfume', 'accessories', 'beauty', 'flowers', 'fashion'] }, friend: { en: 'A friend', ar: 'صديقة', c: ['sweets', 'beauty', 'home', 'flowers'] }, him: { en: 'Him', ar: 'له', c: ['men', 'electronics', 'perfume'] }, kids: { en: 'Kids', ar: 'الأطفال', c: ['kids', 'sweets'] } };
  const GF_B = { u10: { en: 'Under 10', ar: 'أقل من ١٠', f: p => p.price < 10 }, mid: { en: '10 – 30', ar: '١٠ – ٣٠', f: p => p.price >= 10 && p.price <= 30 }, hi: { en: '30+', ar: '+٣٠', f: p => p.price > 30 } };
  let gfWho = 'mum', gfB = 'mid', editTab = 'all', revI = 0;
  const gfList = () => { const w = GF_WHO[gfWho]; let l = PRODUCTS.filter(p => w.c.includes(bById(p.b).cat)); const f = l.filter(GF_B[gfB].f); return sortP(f.length >= 2 ? f : l, 'popular').slice(0, 4); };
  const gfCard = p => `<a class="h2-gc" href="#/p/${p.id}"><span class="im"><img loading="lazy" src="${IMG(p.img, 320, 380)}" alt=""></span><span class="b"><small>${esc(L(bById(p.b)))}</small><b>${esc(L(p))}</b><span class="price">${money(p.price)}</span></span><button class="h2-plus" data-add="${p.id}" aria-label="${t('addBag')}">${I('plus', 'sm')}</button></a>`;
  const REV2 = [
    { n: 'Fatma A.', a: tx('Salmiya', 'السالمية'), p: 'burgundy-abaya', en: 'The quality is beautiful and it arrived the next morning, wrapped like a gift. I have already ordered twice more.', ar: 'الجودة رائعة ووصلت ثاني يوم الصبح مغلّفة كأنها هدية. طلبت مرتين بعدها.' },
    { n: 'Dana K.', a: tx('Jabriya', 'الجابرية'), p: 'royal-oud', en: 'Finally one place for all the small Kuwaiti brands I follow on Instagram, with one delivery and KNET.', ar: 'أخيراً مكان واحد لكل المشاريع الكويتية اللي أتابعها في إنستغرام، بتوصيلة وحدة وكي نت.' },
    { n: 'Noura S.', a: tx('Mishref', 'مشرف'), p: 'rose-cupcakes', en: 'Ordered from three boutiques for my mum’s birthday and everything came together. Perfect.', ar: 'طلبت من ثلاث بوتيكات لعيد ميلاد أمي ووصل كله مع بعض. ممتاز.' }
  ];
  const revHtml = i => { const r = REV2[i], p = pById(r.p); return `<div class="h2-q fade"><span class="stars">${`<svg viewBox="0 0 24 24">${P.star}</svg>`.repeat(5)}</span><blockquote>“${L(r)}”</blockquote><div class="h2-qf"><img src="${IMG(p.img, 120, 120)}" alt=""><div><b>${r.n} · ${r.a}</b><span class="ver-buy">${I('check', 'xxs')}${t('verBuy')} · ${esc(L(p))}</span></div></div></div>`; };

  function home2() {
    const deal = pById('olive-set'), dc = dealCompare(deal);
    const minis = ['over-ear', 'ritual-set', 'glow-serum'].map(pById);
    const top = [...PRODUCTS].sort((a, b) => b.sold - a.sold).slice(0, 10);
    const makers = ['dar-al-oud', 'noor-abayas', 'halwa-house', 'shamaa', 'qamar-jewels', 'lulu-beauty'].map(bById);
    const heroP = pById('linen-kaftan'), heroB = bById('dar-al-oud');
    const avatars = ['noor-abayas', 'dar-al-oud', 'halwa-house', 'lulu-beauty', 'ward'].map(bById);
    const trend = AR() ? ['عباية', 'عود', 'هدايا', 'شموع'] : ['Abayas', 'Oud', 'Gifts', 'Candles'];
    return `<div class="h2">
    <section class="h2-hero"><div class="wrap h2-hero-in">
      <div class="h2-copy">
        <span class="h2-live"><i></i>${tx('1,000+ local boutiques · one delivery', 'أكثر من ١٠٠٠ بوتيك محلي · توصيلة واحدة')}</span>
        <h1>${tx('Kuwait’s small brands,', 'مشاريع الكويت الصغيرة،')} <span class="accent">${tx('beautifully delivered.', 'توصلك بأناقة.')}</span></h1>
        <p>${tx('Abayas, oud, sweets and gifts from verified local boutiques. Checked, packed and delivered tomorrow by Arfuf.', 'عبايات وعود وحلويات وهدايا من بوتيكات محلية موثّقة، مفحوصة ومغلّفة وتوصلك غداً من أرفف.')}</p>
        <form class="h2-search" data-search>${I('search', 'sm')}<input name="q" data-h2ph placeholder="${T.sPh[AR() ? 1 : 0][0]}" autocomplete="off"><button class="btn gold">${tx('Search', 'ابحث')}</button></form>
        <div class="h2-trend"><span>${tx('Trending:', 'الأكثر بحثاً:')}</span>${trend.map(x => `<a href="#/search?q=${encodeURIComponent(x)}&tab=p">${x}</a>`).join('')}</div>
        <div class="h2-social"><div class="h2-avs">${avatars.map(b => mono(b, 38)).join('')}</div><div><b>${stars(4.9)} ${tx('from 4,800 reviews', 'من ٤٬٨٠٠ تقييم')}</b><small>${tx('Loved by 12,000+ shoppers in Kuwait', 'يثق بنا أكثر من ١٢٬٠٠٠ عميل في الكويت')}</small></div></div>
      </div>
      <div class="h2-collage">
        <a class="h2-c1" href="#/c/abayas"><img src="${IMG('1617019114583-affb34d1b3cd', 900, 1150)}" alt="">
          <div class="h2-float" onclick="event.preventDefault()"><img src="${IMG(heroP.img, 120, 140)}" alt=""><div><small>${esc(L(bById(heroP.b)))} ${VER}</small><b>${esc(L(heroP))}</b><span class="price">${money(heroP.price)}</span></div><button class="h2-plus dark" data-add="${heroP.id}" aria-label="${t('addBag')}">${I('bagplus', 'sm')}</button></div></a>
        <a class="h2-c2" href="#/b/${heroB.id}"><img src="${IMG('1588405748880-12d1d2a59f75', 700, 760)}" alt=""><span class="h2-tagb">${mono(heroB, 26)}${esc(L(heroB))} ${VER}</span></a>
        <div class="h2-c3"><span class="h2-c3i">${I('truck')}</span><div><small>${tx('Next-day delivery', 'توصيل خلال ٢٤ ساعة')}</small><b>${tx('Order within', 'اطلب خلال')} <em data-eta>--</em></b></div></div>
        <span class="h2-ring" aria-hidden="true"><svg viewBox="0 0 120 120"><defs><path id="h2c" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"/></defs><text><textPath href="#h2c">${tx('MADE IN KUWAIT · CHECKED BY ARFUF · ', 'صُنع في الكويت · مفحوص من أرفف · ')}</textPath></text></svg>${MARK}</span>
      </div></div>
      <div class="wrap"><div class="h2-perks">${[['truck', tx('Delivered tomorrow', 'يصلك غداً'), tx('Anywhere in Kuwait', 'لكل مناطق الكويت')], ['box', tx('One delivery', 'توصيلة واحدة'), tx('Even from 5 boutiques', 'حتى من ٥ بوتيكات')], ['ret', tx('Free returns', 'إرجاع مجاني'), tx('7 days, we collect', '٧ أيام ونستلمه')], ['shield', tx('Pay your way', 'ادفع كما تحب'), 'KNET · Apple Pay']].map(([i, a, b]) => `<div>${I(i)}<span><b>${a}</b><small>${b}</small></span></div>`).join('')}</div></div>
    </section>

    <div class="wrap">
      <section class="sec h2-cats-s">${sh(t('catsK'), tx('What are you shopping for?', 'شو تدوّر عليه اليوم؟'), '', '#/cats')}
        <div class="h2-cats rv">${CATS.map(c => `<a href="#/c/${c.id}"><span class="im"><img loading="lazy" src="${IMG(c.img, 300, 360)}" alt=""></span><b>${L(c)}</b><small>${PRODUCTS.filter(p => bById(p.b).cat === c.id).length * 9 + 14} ${t('productsIn')}</small></a>`).join('')}</div></section>

      <section class="sec">${sh(tx('Hand-picked', 'مختارة بعناية'), tx('The Arfuf edit', 'تشكيلة أرفف'), tx('What Kuwait is buying this week', 'اللي تطلبه الكويت هالأسبوع'), '#/search?q=&tab=p')}
        <div class="h2-tabs">${EDIT_TABS.map(c => `<button data-h2tab="${c}" class="${c === editTab ? 'on' : ''}">${c === 'all' ? t('allCats') : L(catById(c))}</button>`).join('')}</div>
        <div class="pgrid h2-edit" data-h2edit>${editList(editTab).map(p => pcard(p)).join('')}</div></section>

      <section class="sec"><div class="h2-deal rv" id="deals">
        <a class="h2-deal-im" href="#/p/${deal.id}"><img loading="lazy" src="${IMG(deal.img, 900, 1000)}" alt=""><span class="pill sale">-${Math.round((1 - deal.price / dc) * 100)}%</span></a>
        <div class="h2-deal-b"><span class="h2-k">${I('bolt', 'xs')}${tx('Deal of the day', 'عرض اليوم')}</span>
          <small class="h2-by">${esc(L(bById(deal.b)))} ${VER}</small><h3>${esc(L(deal))}</h3>
          <div class="h2-dprice"><span class="price">${money(deal.price)}<s>${money(dc)}</s></span><span class="save">${t('save')} ${money(dc - deal.price)}</span></div>
          <p class="h2-ends">${tx('Offer ends in', 'ينتهي العرض خلال')}</p>
          <div class="timer h2-timer" data-timer><span>00</span><i>:</i><span>00</span><i>:</i><span>00</span></div>
          <div class="h2-claim"><div><b>72%</b> ${tx('claimed', 'تم بيعها')}</div><div>${tx('Only 4 left', 'باقي ٤ فقط')}</div></div><div class="sbar"><b style="width:72%"></b></div>
          <div class="h2-dbtn"><button class="btn" data-add="${deal.id}">${I('bag', 'sm')}${t('addBag')}</button><button class="btn apple" dir="ltr" data-buynow="${deal.id}">${I('apple', 'sm')} Pay</button></div></div>
        <div class="h2-minis"><h4>${tx('More deals ending tonight', 'عروض أخرى تنتهي الليلة')}</h4>${minis.map(p => { const c = dealCompare(p); return `<a href="#/p/${p.id}"><img loading="lazy" src="${IMG(p.img, 160, 160)}" alt=""><div><b>${esc(L(p))}</b><span class="price">${money(p.price)}<s>${money(c)}</s></span></div><span class="pill sale">-${Math.round((1 - p.price / c) * 100)}%</span></a>`; }).join('')}<a class="more" href="#/search?q=&tab=p">${tx('See all deals', 'كل العروض')}</a></div>
      </div></section>

      <section class="sec">${sh(tx('The people behind it', 'الناس وراء المنتج'), tx('Meet the makers', 'تعرّف على أصحاب المشاريع'), tx('Every boutique on Arfuf is a real local business', 'كل بوتيك في أرفف مشروع محلي حقيقي'), '#/boutiques')}
        <div class="hscroll h2-makers">${makers.map(b => { const ps = productsOf(b.id); return `<div class="h2-mk"><a href="#/b/${b.id}" class="h2-mk-bg"><img loading="lazy" src="${IMG(b.cover, 600, 820)}" alt=""></a>
          <div class="h2-mk-top">${b.isNew ? `<span class="pill new">${t('newBoutique')}</span>` : b.kuwait ? `<span class="pill kw">${t('madeKw')}</span>` : '<span></span>'}${followBtn(b)}</div>
          <div class="h2-mk-b"><a href="#/b/${b.id}">${mono(b, 48, true)}<h4>${esc(L(b))} ${VER}</h4><p>${esc(L(b.tag))}</p></a>
            <div class="h2-mk-meta">${stars(b.rating)}<span>${kfmt(b.followers)} ${t('followers')}</span></div>
            <div class="h2-mk-ps">${ps.slice(0, 3).map(p => `<a href="#/p/${p.id}"><img loading="lazy" src="${IMG(p.img, 160, 160)}" alt=""></a>`).join('')}</div></div></div>`; }).join('')}</div></section>

      <section class="sec"><div class="h2-gift rv">
        <div class="h2-gift-l"><span class="h2-k light">${I('gift', 'xs')}${tx('Gift finder', 'مساعد الهدايا')}</span><h3>${tx('The perfect gift,', 'الهدية المثالية')} <span class="accent">${tx('in 10 seconds.', 'في ١٠ ثواني.')}</span></h3>
          <p>${tx('Tell us who it’s for and your budget. We’ll pick the most-loved gifts, wrapped free on orders over 35 KWD.', 'قل لنا لمن الهدية وميزانيتك، ونختار لك أكثر الهدايا حباً، مع تغليف مجاني للطلبات فوق ٣٥ د.ك.')}</p>
          <div class="h2-step"><small>1 · ${tx('Who is it for?', 'لمن الهدية؟')}</small><div>${Object.entries(GF_WHO).map(([k, v]) => `<button data-gfw="${k}" class="${k === gfWho ? 'on' : ''}">${L(v)}</button>`).join('')}</div></div>
          <div class="h2-step"><small>2 · ${tx('Budget (KWD)', 'الميزانية (د.ك)')}</small><div>${Object.entries(GF_B).map(([k, v]) => `<button data-gfb="${k}" class="${k === gfB ? 'on' : ''}">${L(v)}</button>`).join('')}</div></div></div>
        <div class="h2-gift-r" data-gfr>${gfList().map(gfCard).join('')}</div></div></section>

      <section class="sec">${sh(tx('Updated every hour', 'تتحدث كل ساعة'), tx('Top 10 this week', 'أفضل ١٠ هذا الأسبوع'), '', '#/search?q=&tab=p')}
        <ol class="h2-top rv">${top.map((p, i) => `<li><a href="#/p/${p.id}"><span class="n">${String(i + 1).padStart(2, '0')}</span><img loading="lazy" src="${IMG(p.img, 140, 140)}" alt=""><div><small>${esc(L(bById(p.b)))}</small><b>${esc(L(p))}</b><span>${stars(p.rating)} · ${p.sold.toLocaleString('en-US')} ${t('sold')}<em class="price pm">${money(p.price)}</em></span></div><span class="price pd">${money(p.price)}</span><button class="h2-plus" data-add="${p.id}" aria-label="${t('addBag')}">${I('plus', 'sm')}</button></a></li>`).join('')}</ol></section>

      <section class="sec"><div class="h2-proof rv">
        <div class="h2-stats">${[['4.9', tx('average rating', 'متوسط التقييم')], ['12k+', tx('happy shoppers', 'عميل سعيد')], ['1,000+', tx('local boutiques', 'بوتيك محلي')], ['24h', tx('delivery in Kuwait', 'توصيل في الكويت')]].map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>
        <div class="h2-qwrap" data-h2rev>${revHtml(revI)}</div>
        <div class="h2-dots">${REV2.map((_, i) => `<button data-h2r="${i}" class="${i === revI ? 'on' : ''}" aria-label="review ${i + 1}"></button>`).join('')}</div></div></section>

      <section class="sec last"><div class="h2-duo">
        <div class="h2-app rv"><span class="h2-k light">${I('sparkle', 'xs')}${tx('The Arfuf app', 'تطبيق أرفف')}</span><h3>${tx('Follow boutiques. Get first dibs on new drops.', 'تابع بوتيكاتك، وكن أول من يشوف الجديد.')}</h3><p>${tx('Get 10% off your first app order with ARFUF10.', 'خصم ١٠٪ على أول طلب من التطبيق بكود ARFUF10.')}</p>
          <div class="h2-stores"><span>${I('apple', 'sm')}<small>${tx('Download on the', 'حمّله من')}<b>App Store</b></small></span><span>${I('sparkle', 'sm')}<small>${tx('Get it on', 'احصل عليه من')}<b>Google Play</b></small></span></div>
          <img class="h2-app-im" loading="lazy" src="${IMG('1603006905003-be475563bc59', 500, 600)}" alt=""></div>
        <div class="h2-sell rv rv-d1"><span class="h2-k">${I('store', 'xs')}${t('vK')}</span><h3>${t('vTitle')}</h3><p>${t('vText')}</p>
          <ul>${['vs1', 'vs2', 'vs3'].map((k, i) => `<li><i>${i + 1}</i>${t(k)}</li>`).join('')}</ul><button class="btn" data-vendor>${t('vBtn')} ${I('arrow', 'sm flip')}</button></div>
      </div></section>
    </div></div>`;
  }
  const home1 = V.home;
  V.home = r => H2 ? home2(r) : home1(r);
  let h2T, h2phT;
  function home2Init() {
    clearInterval(h2T); clearInterval(h2phT);
    if (!H2 || !$('.h2')) return;
    h2T = setInterval(() => { if (!$('[data-h2rev]')) return clearInterval(h2T); setRev((revI + 1) % REV2.length); }, 6000);
    let k = 0; const list = T.sPh[AR() ? 1 : 0];
    h2phT = setInterval(() => { const i = $('[data-h2ph]'); if (!i) return clearInterval(h2phT); if (document.activeElement !== i) { k = (k + 1) % list.length; i.placeholder = list[k]; } }, 2600);
  }
  function setRev(i) { revI = i; const w = $('[data-h2rev]'); if (!w) return; w.innerHTML = revHtml(i); $$('[data-h2r]').forEach((d, j) => d.classList.toggle('on', j === i)); }
  document.addEventListener('click', e => {
    const tb = e.target.closest('[data-h2tab]'), gw = e.target.closest('[data-gfw]'), gb = e.target.closest('[data-gfb]'), rv = e.target.closest('[data-h2r]');
    if (tb) { editTab = tb.dataset.h2tab; $$('[data-h2tab]').forEach(x => x.classList.toggle('on', x === tb)); const g = $('[data-h2edit]'); g.classList.remove('swap'); g.offsetWidth; g.innerHTML = editList(editTab).map(p => pcard(p)).join(''); g.classList.add('swap'); }
    if (gw || gb) { if (gw) { gfWho = gw.dataset.gfw; $$('[data-gfw]').forEach(x => x.classList.toggle('on', x === gw)); } if (gb) { gfB = gb.dataset.gfb; $$('[data-gfb]').forEach(x => x.classList.toggle('on', x === gb)); } const r = $('[data-gfr]'); r.classList.remove('swap'); r.offsetWidth; r.innerHTML = gfList().map(gfCard).join(''); r.classList.add('swap'); }
    if (rv) { clearInterval(h2T); setRev(+rv.dataset.h2r); }
  });

  /* ================= router ================= */
  function parse() {
    const h = location.hash.replace(/^#\/?/, '') || 'home';
    const [path, query] = h.split('?'); const [name, arg] = path.split('/');
    return { name: V[name] ? name : (name === 'bag' ? 'bag' : 'home'), arg, q: new URLSearchParams(query || '') };
  }
  let io;
  function reveal() {
    if (io) io.disconnect();
    io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }) : null;
    $$('#view .rv').forEach(el => io ? io.observe(el) : el.classList.add('in'));
    if (document.documentElement.classList.contains('in-frame')) $$('#view .rv').forEach(el => el.classList.add('in'));
  }
  function render() {
    const r = parse();
    if (r.name === 'bag') { seedCart(); r.name = 'home'; setTimeout(openCart, 80); } else closeCart();
    topbar(r);
    $('#view').innerHTML = `<div class="fade">${V[r.name](r)}</div>`;
    window.scrollTo(0, 0);
    const af = $('[data-autofocus]'); if (af && innerWidth >= 1000) setTimeout(() => af.focus(), 50);
    reveal(); hero(); rotatePh(); home2Init(); tick(); onScroll();
    const gal = $('[data-gal]');
    if (gal) gal.addEventListener('scroll', () => { const i = Math.round(Math.abs(gal.scrollLeft) / gal.clientWidth); $$('.pp-dots i').forEach((d, j) => d.classList.toggle('on', j === i)); $$('.pp-thumbs button').forEach((d, j) => d.classList.toggle('on', j === i)); }, { passive: true });
    const buy = $('[data-buy]'), sticky = $('[data-sticky]');
    if (buy && sticky && 'IntersectionObserver' in window) new IntersectionObserver(([e]) => sticky.classList.toggle('show', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(buy);
    try { if (parent !== window) parent.postMessage({ arfuf: location.hash }, '*'); } catch (e) {}
  }
  function onScroll() {
    const tb = $('#topbar'); if (tb && tb.classList.contains('over')) tb.classList.toggle('solid', scrollY > 80);
    const dh = $('#dhead'); if (dh) dh.classList.toggle('sc', scrollY > 10);
  }
  addEventListener('scroll', onScroll, { passive: true });

  /* ================= events ================= */
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-add],[data-upadd],[data-wish],[data-follow],[data-open-cart],[data-close-cart],[data-q],[data-rm],[data-lang],[data-vendor],[data-close-sheet],[data-back],[data-go],[data-share],[data-place],[data-pq],[data-thumb],[data-opt],[data-size],[data-addall],[data-buynow],[data-deals]');
    if (!el) { if (e.target.classList.contains('cd-scrim')) closeCart(); if (e.target.id === 'sheet') $('#sheet').classList.remove('open'); return; }
    const d = el.dataset;
    if (d.add) { e.preventDefault(); e.stopPropagation(); const q = d.qtyFrom ? +($('[data-pqv]')?.textContent || 1) : 1; el.classList.add('done'); setTimeout(() => el.classList.remove('done'), 1000); addToCart(d.add, q, el.closest('.pc') ? 'fly' : 'open', el); }
    else if (d.upadd) { e.preventDefault(); el.classList.add('done'); addToCart(d.upadd, 1, 'quiet'); }
    else if (d.buynow) { e.preventDefault(); addToCart(d.buynow, 1, 'quiet'); location.hash = '#/checkout'; }
    else if ('addall' in d) { e.preventDefault(); $$('[data-bx]:checked').forEach(x => { const ex = cart.find(i => i.id === x.dataset.bx); if (ex) ex.q++; else cart.push({ id: x.dataset.bx, q: 1 }); }); save(); updateCount(true); openCart(); }
    else if (d.wish) { e.preventDefault(); e.stopPropagation(); const on = wish.includes(d.wish); wish = on ? wish.filter(x => x !== d.wish) : [...wish, d.wish]; save(); $$(`[data-wish="${d.wish}"]`).forEach(w => w.classList.toggle('on', !on)); if (!on) toast(t('wishAdd')); }
    else if (d.follow) { e.preventDefault(); e.stopPropagation(); const on = follows.includes(d.follow); follows = on ? follows.filter(x => x !== d.follow) : [...follows, d.follow]; save(); $$(`[data-follow="${d.follow}"]`).forEach(b => { b.outerHTML = followBtn(bById(d.follow)); }); if (!on) toast(`${t('followT')} ${L(bById(d.follow))}`); }
    else if ('openCart' in d) { e.preventDefault(); openCart(); }
    else if ('closeCart' in d) closeCart();
    else if (d.q) { const it = cart.find(i => i.id === d.q); if (it) { it.q += +d.d; if (it.q < 1) cart = cart.filter(i => i !== it); save(); updateCount(); renderCart(); } }
    else if (d.rm) { cart = cart.filter(i => i.id !== d.rm); save(); updateCount(); renderCart(); }
    else if (d.lang) { e.preventDefault(); LANG = d.lang; store.set('lang', LANG); phI = 0; chrome(); render(); }
    else if ('vendor' in d) { e.preventDefault(); closeCart(); vendorSheet(); }
    else if ('closeSheet' in d) $('#sheet').classList.remove('open');
    else if ('back' in d) { if (history.length > 1) history.back(); else location.hash = '#/home'; }
    else if (d.go) location.hash = d.go;
    else if ('deals' in d) { e.preventDefault(); if (parse().name !== 'home') { location.hash = '#/home'; setTimeout(() => $('#deals')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 300); } else $('#deals')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    else if ('share' in d) { try { navigator.clipboard && navigator.clipboard.writeText(location.href); } catch (er) {} toast(t('shareT')); }
    else if ('place' in d) { e.preventDefault(); const no = 'AF-' + (20420 + Math.floor(Math.random() * 500)); store.set('lastOrder', { no, items: cart.slice() }); cart = []; promo = false; save(); updateCount(); location.hash = '#/done'; }
    else if (d.pq) { const s = $('[data-pqv]'); s.textContent = Math.max(1, +s.textContent + +d.pq); }
    else if ('size' in d) { if (!el.classList.contains('out')) $$('[data-size]').forEach(x => x.classList.toggle('on', x === el)); }
    else if (d.thumb) { const g = $('[data-gal]'); g.scrollTo({ left: (AR() ? -1 : 1) * g.clientWidth * +d.thumb, behavior: 'smooth' }); }
    else if (d.opt) {
      $$(`[data-opt="${d.opt}"]`).forEach(o => o.classList.toggle('on', o === el));
      if (d.opt === 'd') { const fee = +$('input', el).value; const tot = $('[data-total]'); $('[data-dfee]').textContent = fee ? money(fee) : t('free'); tot.textContent = money(+tot.dataset.base + fee); }
    }
  });
  document.addEventListener('change', e => {
    if (e.target.matches('[data-gift]')) { gift = e.target.checked; save(); renderCart(); }
    if (e.target.matches('[data-sort]')) { const r = parse(); r.q.set('sort', e.target.value); location.hash = `#/${r.name}${r.arg ? '/' + r.arg : ''}?${r.q}`; }
    if (e.target.matches('[data-bx]')) {
      const all = $$('[data-bx]'), on = all.filter(x => x.checked); all.forEach(x => x.closest('label').classList.toggle('off', !x.checked));
      const sum = on.reduce((a, x) => a + +x.dataset.price, 0), full = on.length === all.length;
      $('[data-btotal]').textContent = money(full ? sum * 0.9 : sum); $('[data-bsave]').textContent = full ? `${t('youSave')} ${money(sum * 0.1)}` : '';
    }
  });
  document.addEventListener('submit', e => {
    if (e.target.matches('[data-search]')) { e.preventDefault(); location.hash = `#/search?q=${encodeURIComponent(e.target.q.value.trim())}&tab=p`; }
    if (e.target.matches('[data-bsearch]')) { e.preventDefault(); const r = parse(); r.q.set('bq', e.target.bq.value.trim()); location.hash = `#/boutiques?${r.q}`; }
    if (e.target.matches('[data-vform]')) { e.preventDefault(); $('#sheet').classList.remove('open'); toast(t('sent')); }
    if (e.target.matches('[data-promo]')) { e.preventDefault(); promo = /arfuf10/i.test($('input', e.target).value) || !$('input', e.target).value; save(); render(); }
    if (e.target.matches('[data-news]')) { e.preventDefault(); toast(AR() ? 'تم الاشتراك' : 'You’re subscribed'); }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeCart(); $('#sheet').classList.remove('open'); }
    if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) { const i = $('.dhead [data-search] input'); if (i && innerWidth >= 1000) { e.preventDefault(); i.focus(); } }
  });
  addEventListener('hashchange', render);
  try { if (parent !== window) document.documentElement.classList.add('in-frame'); } catch (e) {}

  chrome(); rollAnn(); render();
})();
