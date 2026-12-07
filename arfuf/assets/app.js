/* Arfuf — storefront + app prototype (one codebase: phone = app, desktop = website) */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k, d) { try { const v = localStorage.getItem('arfuf_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('arfuf_' + k, JSON.stringify(v)); } catch (e) {} }
  };
  const qs = new URLSearchParams(location.search);
  let LANG = qs.get('lang') || store.get('lang', 'ar');
  if (!['ar', 'en'].includes(LANG)) LANG = 'ar';

  /* ---------------- text ---------------- */
  const T = {
    home: ['Home', 'الرئيسية'], categories: ['Categories', 'الفئات'], boutiques: ['Boutiques', 'البوتيكات'], following: ['Following', 'المتابَعة'], account: ['Account', 'حسابي'],
    search: ['Search products or boutiques…', 'ابحث عن منتج أو بوتيك…'], bag: ['Bag', 'السلة'], viewAll: ['View all', 'عرض الكل'],
    trending: ['Trending boutiques', 'بوتيكات رائجة'], trendingSub: ['Ranked by this week’s sales', 'حسب مبيعات هذا الأسبوع'], auto: ['Auto', 'تلقائي'],
    best: ['Best sellers', 'الأكثر مبيعاً'], bestSub: ['Across all boutiques', 'من كل البوتيكات'],
    newB: ['New on Arfuf', 'جديد في أرفف'], newBSub: ['Boutiques that just opened their shelf', 'بوتيكات افتتحت رفّها حديثاً'],
    excl: ['Arfuf exclusives', 'حصرياً في أرفف'], exclSub: ['Only available here', 'متوفرة هنا فقط'],
    fromFollow: ['From boutiques you follow', 'من البوتيكات التي تتابعها'], newItems: ['new', 'جديد'],
    shopNow: ['Shop now', 'تسوق الآن'], follow: ['Follow', 'متابعة'], followingBtn: ['Following', 'تتابعه'],
    newIn: ['New in', 'وصل حديثاً'], newInSub: ['Fresh this week', 'جديد هذا الأسبوع'], madeKw: ['Made in Kuwait', 'صُنع في الكويت'], madeKwSub: ['Support local makers', 'ادعم المشاريع المحلية'],
    under10: ['Gifts under 10 KWD', 'هدايا أقل من ١٠ د.ك'], under10Sub: ['Small treats, big smiles', 'هدايا صغيرة بفرحة كبيرة'],
    vTitle: ['Have a small business? Get your own shelf on Arfuf.', 'عندك مشروع صغير؟ احجز رفّك الخاص في أرفف.'],
    vText: ['We store, sell, pack and deliver for you. You focus on making great products.', 'نخزّن ونبيع ونغلّف ونوصّل عنك. وأنت ركّز على منتجاتك.'],
    vBtn: ['Become a vendor', 'انضم كبائع'], vP1: ['Your own boutique page', 'صفحة بوتيك خاصة بك'], vP2: ['We handle delivery', 'نتولى التوصيل'], vP3: ['Sales dashboard', 'لوحة مبيعات'],
    products: ['Products', 'المنتجات'], allCats: ['All', 'الكل'], sort: ['Sort', 'ترتيب'], popular: ['Most popular', 'الأكثر طلباً'], newest: ['Newest', 'الأحدث'], rated: ['Top rated', 'الأعلى تقييماً'], az: ['A–Z', 'أ–ي'],
    priceLow: ['Price: low to high', 'السعر: من الأقل'], priceHigh: ['Price: high to low', 'السعر: من الأعلى'],
    showing: ['boutiques', 'بوتيك'], items: ['items', 'منتج'], followers: ['Followers', 'متابع'], rating: ['Rating', 'التقييم'],
    reviews: ['Reviews', 'التقييمات'], about: ['About', 'عن البوتيك'], verifiedB: ['Verified boutique', 'بوتيك موثّق'], deliveredBy: ['Delivered by Arfuf', 'التوصيل من أرفف'],
    soldBy: ['Sold by', 'يباع من'], addBag: ['Add to bag', 'أضف إلى السلة'], added: ['Added to your bag', 'تمت الإضافة إلى السلة'],
    deliv1: ['Delivered by Arfuf in 1–2 days', 'توصيل من أرفف خلال ١–٢ يوم'], deliv1s: ['Free delivery on orders over 20 KWD', 'توصيل مجاني للطلبات فوق ٢٠ د.ك'],
    deliv2: ['Checked and packed in our warehouse', 'يُفحص ويُغلّف في مستودعنا'], deliv2s: ['Every item is quality-checked before it ships', 'كل منتج يُفحص قبل الشحن'],
    deliv3: ['Easy 7-day returns', 'إرجاع سهل خلال ٧ أيام'], deliv3s: ['Arfuf collects it from your door', 'نستلمه من باب بيتك'],
    desc: ['Description', 'الوصف'], descTx: ['Carefully made and checked by the Arfuf team. Photos are of the actual product; colours may vary slightly with lighting.', 'منتج مصنوع بعناية ومفحوص من فريق أرفف. الصور للمنتج الفعلي وقد يختلف اللون قليلاً حسب الإضاءة.'],
    shipRet: ['Delivery & returns', 'التوصيل والإرجاع'], shipRetTx: ['Standard delivery 1–2 days across Kuwait. Express same-day in Kuwait City and Hawalli. Returns within 7 days.', 'توصيل عادي ١–٢ يوم لكل مناطق الكويت، وتوصيل سريع بنفس اليوم في العاصمة وحولي. الإرجاع خلال ٧ أيام.'],
    moreFrom: ['More from', 'المزيد من'], alsoLike: ['You may also like', 'قد يعجبك أيضاً'], visit: ['Visit boutique', 'زيارة البوتيك'],
    recent: ['Recent searches', 'عمليات البحث الأخيرة'], popularS: ['Popular right now', 'الأكثر بحثاً الآن'], noRes: ['No results', 'لا توجد نتائج'], noResTx: ['Try another word, or browse boutiques by category.', 'جرّب كلمة أخرى أو تصفّح البوتيكات حسب الفئة.'],
    results: ['results for', 'نتيجة لـ'],
    fEmpty: ['Follow your favourite boutiques', 'تابع بوتيكاتك المفضلة'], fEmptyTx: ['You’ll see their new arrivals here and get a notification when they add something new.', 'ستظهر لك منتجاتهم الجديدة هنا ويصلك تنبيه عند إضافة أي جديد.'],
    suggested: ['Suggested for you', 'مقترحة لك'], newFromF: ['New from your boutiques', 'جديد من بوتيكاتك'], yourB: ['Boutiques you follow', 'بوتيكات تتابعها'],
    hi: ['Hi, Sara', 'أهلاً، سارة'], orders: ['My orders', 'طلباتي'], wishlist: ['Wishlist', 'المفضلة'], addresses: ['Addresses', 'العناوين'], lang: ['Language', 'اللغة'], notif: ['Notifications', 'الإشعارات'], help: ['Help & support', 'المساعدة والدعم'], signout: ['Sign out', 'تسجيل الخروج'],
    lastOrder: ['Latest order', 'آخر طلب'], placed: ['Placed', 'تم الطلب'], packed: ['Packed', 'تم التغليف'], onWay: ['On the way', 'في الطريق'], delivered: ['Delivered', 'تم التوصيل'],
    yourBag: ['Your bag', 'سلتك'], emptyBag: ['Your bag is empty', 'سلتك فارغة'], emptyBagTx: ['Browse boutiques and add something you love.', 'تصفح البوتيكات وأضف ما يعجبك.'],
    freeLeft: ['away from free delivery', 'متبقي للتوصيل المجاني'], freeOk: ['You’ve unlocked free delivery', 'حصلت على توصيل مجاني'],
    goesWith: ['Goes well with your bag', 'يناسب سلتك'], giftWrap: ['Add gift wrapping', 'أضف تغليف هدية'], giftWrapS: ['Arfuf gift box and a handwritten card · 0.500 KWD', 'علبة هدايا أرفف وبطاقة مكتوبة · ٠٫٥٠٠ د.ك'],
    subtotal: ['Subtotal', 'المجموع الفرعي'], oneDelivery: ['One delivery from Arfuf, even from several boutiques', 'توصيلة واحدة من أرفف حتى من عدة بوتيكات'], checkout: ['Checkout', 'إتمام الطلب'], remove: ['Remove', 'حذف'],
    contact: ['Delivery address', 'عنوان التوصيل'], name: ['Full name', 'الاسم الكامل'], phone: ['Mobile number', 'رقم الجوال'], gov: ['Governorate', 'المحافظة'], area: ['Area', 'المنطقة'], block: ['Block', 'القطعة'], street: ['Street', 'الشارع'], house: ['House / building', 'المنزل / المبنى'],
    delivery: ['Delivery', 'التوصيل'], std: ['Standard', 'عادي'], stdS: ['1–2 days, anywhere in Kuwait', '١–٢ يوم لكل الكويت'], exp: ['Express, same day', 'سريع بنفس اليوم'], expS: ['Order before 2 pm', 'اطلب قبل ٢ ظهراً'],
    payment: ['Payment', 'الدفع'], knetS: ['Pay with your Kuwaiti debit card', 'ادفع ببطاقة الكي نت'], appleS: ['Fast and secure', 'سريع وآمن'], cardS: ['Visa, Mastercard', 'فيزا وماستركارد'], card: ['Credit / debit card', 'بطاقة ائتمان'],
    summary: ['Order summary', 'ملخص الطلب'], deliveryFee: ['Delivery', 'التوصيل'], free: ['Free', 'مجاني'], total: ['Total', 'الإجمالي'], place: ['Place order', 'تأكيد الطلب'], secure: ['Secure payment by Tap', 'دفع آمن عبر Tap'],
    thanks: ['Thank you! Your order is confirmed', 'شكراً لك! تم تأكيد طلبك'], thanksTx: ['We’re packing it in the Arfuf warehouse now. You’ll get an SMS when it’s on the way.', 'نجهّز طلبك الآن في مستودع أرفف، وستصلك رسالة عند خروجه للتوصيل.'], orderNo: ['Order number', 'رقم الطلب'], keep: ['Continue shopping', 'متابعة التسوق'], track: ['Track order', 'تتبع الطلب'],
    vFormT: ['Join Arfuf as a vendor', 'انضم إلى أرفف كبائع'], vFormS: ['Tell us about your business. Our vendor team will contact you within 2 working days.', 'أخبرنا عن مشروعك، وسيتواصل معك فريق البائعين خلال يومي عمل.'],
    bizName: ['Business name', 'اسم المشروع'], bizCat: ['What do you sell?', 'ماذا تبيع؟'], insta: ['Instagram (optional)', 'إنستغرام (اختياري)'], send: ['Send request', 'إرسال الطلب'], sent: ['Request sent. Our team will be in touch soon.', 'تم إرسال طلبك وسيتواصل معك فريقنا قريباً.'],
    joined: ['On Arfuf since', 'في أرفف منذ'], category: ['Category', 'الفئة'], fulfil: ['Stored, packed and delivered by Arfuf', 'التخزين والتغليف والتوصيل من أرفف'],
    shareT: ['Link copied', 'تم نسخ الرابط'], wishAdd: ['Saved to your wishlist', 'تمت الإضافة إلى المفضلة'], followT: ['You’re following', 'أنت تتابع الآن'],
    exclusive: ['Exclusive', 'حصري'], newTag: ['New', 'جديد'], bestTag: ['Bestseller', 'الأكثر مبيعاً'], newBoutique: ['New boutique', 'بوتيك جديد'],
    promoSmall: ['THIS WEEK', 'هذا الأسبوع'], promoBig: ['New arrivals are on the shelf', 'وصلت تشكيلة جديدة'],
    strip: ['<b>Free delivery</b> across Kuwait on orders over 20 KWD · One delivery, even from several boutiques', '<b>توصيل مجاني</b> لكل الكويت للطلبات فوق ٢٠ د.ك · توصيلة واحدة حتى من عدة بوتيكات'],
    footTx: ['Every small business deserves its own shelf. Arfuf stores, sells and delivers for local boutiques across Kuwait.', 'لكل مشروع صغير رفّه الخاص. أرفف تخزّن وتبيع وتوصّل لبوتيكات الكويت.'],
    shop: ['Shop', 'تسوّق'], company: ['Arfuf', 'أرفف'], aboutUs: ['About us', 'من نحن'], vendors: ['For vendors', 'للبائعين'], contactUs: ['Contact us', 'تواصل معنا'], faq: ['FAQs', 'الأسئلة الشائعة'], returns: ['Returns', 'الإرجاع'], vendorLogin: ['Vendor login', 'دخول البائعين'],
    rights: ['© 2026 Arfuf. Design prototype.', '© 2026 أرفف. نموذج تصميم.'],
    boutiquesIn: ['boutiques', 'بوتيك'], productsIn: ['products', 'منتج'], within: ['in', 'في'], qty: ['Qty', 'الكمية'], back: ['Back', 'رجوع'],
    bagTitle: ['Bag', 'السلة'], findB: ['Find a boutique…', 'ابحث عن بوتيك…'], all: ['All boutiques', 'كل البوتيكات'],
    seeAllB: ['Browse all boutiques', 'تصفح كل البوتيكات'], kwd: ['KWD', 'د.ك']
  };
  const t = k => (T[k] ? T[k][LANG === 'ar' ? 1 : 0] : k);
  const L = o => (o ? (LANG === 'ar' ? o.ar : o.en) : '');
  const money = n => LANG === 'ar' ? `${Number(n).toFixed(3)} د.ك` : `KWD ${Number(n).toFixed(3)}`;
  const kfmt = n => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, '') + (LANG === 'ar' ? ' ألف' : 'k') : String(n);

  /* ---------------- icons ---------------- */
  const P = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
    store: '<path d="M4 9.5V20h16V9.5"/><path d="M3 9.5 5 4h14l2 5.5a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z"/><path d="M10 20v-5h4v5"/>',
    heart: '<path d="M12 20s-7.5-4.6-9.2-9.3C1.7 7.5 3.8 4.5 7 4.5c2 0 3.3 1.1 5 3 1.7-1.9 3-3 5-3 3.2 0 5.3 3 4.2 6.2C19.5 15.4 12 20 12 20z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
    bag: '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
    bagplus: '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/><path d="M12 12v5M9.5 14.5h5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    chev: '<path d="m9 6 6 6-6 6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    share: '<path d="M12 3v12M7.5 7.5 12 3l4.5 4.5"/><path d="M5 12v8h14v-8"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/>',
    truck: '<path d="M2.5 6.5h11v10h-11z"/><path d="M13.5 10h4l3 3v3.5h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.7 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.8 7.5-9.5V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    ret: '<path d="M4 9h11a5 5 0 0 1 0 10H8"/><path d="M8 5 4 9l4 4"/>',
    gift: '<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8.5h14V12M12 8v12.5"/><path d="M12 8C10.5 4.5 7 4.5 7 6.5S10 8 12 8zm0 0c1.5-3.5 5-3.5 5-1.5S14 8 12 8z"/>',
    box: '<path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17v.01"/>',
    out: '<path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    ucheck: '<circle cx="10" cy="8" r="4"/><path d="M3 21c0-4 3.1-7 7-7 1.4 0 2.6.3 3.7.9M15.5 18l2 2 4-4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    sparkle: '<path d="M12 3c.6 4.5 2.5 6.4 7 7-4.5.6-6.4 2.5-7 7-.6-4.5-2.5-6.4-7-7 4.5-.6 6.4-2.5 7-7z"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    abaya: '<path d="M9 3h6l1 3-2 1v0l5 14H5L10 7 8 6z"/><path d="M12 7v14"/>',
    perfume: '<rect x="6" y="9" width="12" height="12" rx="3"/><path d="M10 9V6h4v3M9 3.5h6v2.5H9z"/>',
    beauty: '<path d="M9 21V11h6v10z"/><path d="M10 11V7l4-3v7"/>',
    dress: '<path d="M9 3h6l-1 5 4 13H6l4-13z"/><path d="M10 8h4"/>',
    shirt: '<path d="M8 3 3.5 6l2 4L8 9v12h8V9l2.5 1 2-4L16 3a4 4 0 0 1-8 0z"/>',
    gem: '<path d="M6 3h12l3 6-9 12L3 9z"/><path d="M3 9h18M9 3l3 18 3-18"/>',
    cake: '<path d="M4 21h16v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z"/><path d="M4 15.5c1.3 1 2.7 1 4 0s2.7-1 4 0 2.7 1 4 0 2.7-1 4 0M12 11V7"/><path d="M12 3.5c.8 1 .8 2 0 3-.8-1-.8-2 0-3z"/>',
    kid: '<circle cx="12" cy="6" r="3"/><path d="M8 21v-5l-2-2 2-4h8l2 4-2 2v5"/>',
    flower: '<circle cx="12" cy="9" r="2.5"/><path d="M12 6.5C12 3 15.5 3 15 6s-3 3-3 3 3 0 3.5 2.5S12 14 12 11.5M12 6.5C12 3 8.5 3 9 6s3 3 3 3-3 0-3.5 2.5S12 14 12 11.5M12 12v9M12 17c2-2 4-2 5-1.5M12 18.5c-1.5-1.5-3-1.5-4-1"/>',
    tech: '<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10.5 18.5h3"/>',
    home2: '<path d="M3 21h18M5 21V10l7-6 7 6v11"/><path d="M9.5 21v-6h5v6"/>'
  };
  const I = (n, c = '') => `<svg class="ico ${c}" viewBox="0 0 24 24">${P[n] || ''}</svg>`;
  const VER = '<svg class="verified" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2l2.4 1.8 3-.2 1 2.8 2.6 1.6-.8 2.9.8 2.9-2.6 1.6-1 2.8-3-.2L12 22l-2.4-1.8-3 .2-1-2.8L3 15.8l.8-2.9L3 10l2.6-1.6 1-2.8 3 .2z"/><path d="m8.5 12 2.4 2.4 4.6-4.8" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const CAT_ICON = { abaya: 'abaya', perfume: 'perfume', beauty: 'beauty', dress: 'dress', shirt: 'shirt', gem: 'gem', home: 'home2', cake: 'cake', kid: 'kid', flower: 'flower', tech: 'tech' };
  const MARK = `<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="2" y="2" width="28" height="28" rx="9" fill="currentColor"/><path d="M8 13h16M8 20.5h16" stroke="#F7F2EC" stroke-width="2.2" stroke-linecap="round"/><rect x="10" y="7.2" width="3.6" height="5" rx="1.1" fill="#C99A52"/><rect x="14.6" y="8.6" width="3" height="3.6" rx="1" fill="#E3C691"/><rect x="17.5" y="14.6" width="4" height="5" rx="1.2" fill="#C99A52"/><rect x="11" y="22.2" width="5.5" height="3.6" rx="1" fill="#E3C691"/></svg>`;
  const LOGO = () => `<span class="logo">${MARK}<b>${LANG === 'ar' ? 'أرفف' : 'Arfuf'}</b></span>`;
  const stars = r => `<span class="stars"><svg viewBox="0 0 24 24">${P.star}</svg>${r.toFixed(1)}</span>`;
  const mono = (b, size = 44) => `<span class="mono" style="width:${size}px;height:${size}px;background:${b.color};font-size:${Math.round(size * 0.42)}px">${LANG === 'ar' ? b.mono : b.monoEn}</span>`;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------------- state ---------------- */
  let cart = store.get('cart', []);
  let wish = store.get('wish', ['tan-bag', 'royal-oud']);
  let follows = store.get('follows', ['noor-abayas', 'halwa-house', 'shamaa']);
  let gift = store.get('gift', false);
  const save = () => { store.set('cart', cart); store.set('wish', wish); store.set('follows', follows); store.set('gift', gift); };
  const FREE = 20;
  const cartCount = () => cart.reduce((a, i) => a + i.q, 0);
  const cartSub = () => cart.reduce((a, i) => a + (pById(i.id)?.price || 0) * i.q, 0);

  /* ---------------- components ---------------- */
  const tagPill = p => {
    if (p.tags.includes('exclusive')) return `<span class="pill dark">${t('exclusive')}</span>`;
    if (p.compare) return `<span class="pill" style="background:var(--sale);color:#fff">-${Math.round((1 - p.price / p.compare) * 100)}%</span>`;
    if (p.tags.includes('new')) return `<span class="pill new">${t('newTag')}</span>`;
    if (p.tags.includes('best')) return `<span class="pill">${t('bestTag')}</span>`;
    return '';
  };
  const pcard = p => {
    const b = bById(p.b);
    return `<a class="pc" href="#/p/${p.id}">
      <div class="pc-img"><img loading="lazy" src="${IMG(p.img, 420, 454)}" alt="">
        <div class="pc-tags">${tagPill(p)}</div>
        <button class="wish ${wish.includes(p.id) ? 'on' : ''}" data-wish="${p.id}" aria-label="wishlist">${I('heart')}</button></div>
      <div class="pc-b"><small>${esc(L(b))} ${VER}</small><h4>${esc(L(p))}</h4>
        <div class="pc-row"><span class="price">${money(p.price)}${p.compare ? `<s>${money(p.compare)}</s>` : ''}</span>
        <button class="pc-add" data-add="${p.id}" aria-label="add">${I('bagplus')}</button></div></div></a>`;
  };
  const followBtn = b => {
    const on = follows.includes(b.id);
    return `<button class="follow ${on ? 'on' : ''}" data-follow="${b.id}">${on ? I('check') : I('plus')}${on ? t('followingBtn') : t('follow')}</button>`;
  };
  const bcard = b => {
    const ps = productsOf(b.id);
    const thumbs = ps.slice(0, 3).map(p => `<img loading="lazy" src="${IMG(p.img, 200, 200)}" alt="">`).join('');
    const extra = ps.length < 3 ? `<span>+${t('newTag')}</span>` : '';
    return `<div class="bc">
      <div class="bc-top"><a href="#/b/${b.id}">${mono(b, 48)}</a>
        <a class="bc-name" href="#/b/${b.id}"><h4>${esc(L(b))} ${VER}</h4><p>${esc(L(b.tag))}</p></a>${followBtn(b)}</div>
      <a class="bc-thumbs" href="#/b/${b.id}">${thumbs}${extra}</a>
      <div class="bc-meta">${stars(b.rating)}<span class="sep"></span><span>${kfmt(b.followers)} ${t('followers')}</span><span class="sep"></span><span>${L(catById(b.cat))}</span>
        ${b.isNew ? `<span class="pill new">${t('newBoutique')}</span>` : b.kuwait ? `<span class="pill kw">${t('madeKw')}</span>` : ''}</div></div>`;
  };
  const sec = (title, sub, link, body, cls = '', autoTag = false) => `
    <section class="sec ${cls}"><div class="sec-h"><div><h2>${title}${autoTag ? `<span class="auto">${I('sparkle', 'xs')}${t('auto')}</span>` : ''}</h2>${sub ? `<p>${sub}</p>` : ''}</div>
    ${link ? `<a class="more" href="${link}">${t('viewAll')} ${I('chev', 'xs flip')}</a>` : ''}</div>${body}</section>`;

  /* ---------------- chrome ---------------- */
  function chrome() {
    document.documentElement.lang = LANG;
    document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr';
    document.title = LANG === 'ar' ? 'أرفف — لكل مشروع رفّه' : 'Arfuf — every business has its shelf';
    const nav = [['home', 'home', '#/home'], ['grid', 'categories', '#/cats'], ['store', 'boutiques', '#/boutiques'], ['heart', 'following', '#/following'], ['user', 'account', '#/account']];
    $('#tabbar').innerHTML = nav.map(([i, k, h]) => `<a href="${h}" data-tab="${k}">${I(i)}<span>${t(k)}</span></a>`).join('');
    $('#dhead').innerHTML = `
      <div class="dh-strip">${t('strip')}</div>
      <div class="wrap dh-main"><a href="#/home">${LOGO()}</a>
        <form class="search" data-search>${I('search', 'sm')}<input name="q" placeholder="${t('search')}" autocomplete="off"><kbd>/</kbd></form>
        <div class="dh-act">
          <div class="lang-tg"><button data-lang="ar" class="${LANG === 'ar' ? 'on' : ''}">ع</button><button data-lang="en" class="${LANG === 'en' ? 'on' : ''}">EN</button></div>
          <a href="#/following">${I('heart')}<span>${t('following')}</span></a>
          <a href="#/account">${I('user')}<span>${t('account')}</span></a>
          <button data-open-cart>${I('bag')}<span>${t('bag')}</span><span class="badge-dot" data-count></span></button></div></div>
      <div class="wrap dh-nav"><a href="#/home" data-nav="home">${t('home')}</a><a href="#/boutiques" data-nav="boutiques">${t('boutiques')}</a><span class="sep"></span>
        ${CATS.map(c => `<a href="#/c/${c.id}" data-nav="c-${c.id}">${L(c)}</a>`).join('')}
        <a href="#" class="vend" data-vendor>${t('vBtn')}</a></div>`;
    $('#dfoot').innerHTML = `<div class="wrap"><div class="df-in">
      <div>${LOGO()}<p>${t('footTx')}</p></div>
      <div><h5>${t('shop')}</h5><ul><li><a href="#/boutiques">${t('boutiques')}</a></li><li><a href="#/cats">${t('categories')}</a></li><li><a href="#/c/abayas">${L(catById('abayas'))}</a></li><li><a href="#/c/perfume">${L(catById('perfume'))}</a></li></ul></div>
      <div><h5>${t('vendors')}</h5><ul><li><a href="#" data-vendor>${t('vBtn')}</a></li><li><a href="#">${t('vendorLogin')}</a></li></ul></div>
      <div><h5>${t('company')}</h5><ul><li><a href="#">${t('aboutUs')}</a></li><li><a href="#">${t('faq')}</a></li><li><a href="#">${t('returns')}</a></li><li><a href="#">${t('contactUs')}</a></li></ul></div></div>
      <div class="df-bot"><span>${t('rights')}</span><span>KNET · Apple Pay · Visa · Mastercard</span></div></div>`;
    updateCount();
  }
  function topbar(r) {
    const tb = $('#topbar');
    const isTab = ['home', 'cats', 'boutiques', 'following', 'account'].includes(r.name);
    const bagBtn = `<button class="tb-btn" data-open-cart aria-label="bag">${I('bag')}<span class="badge-dot" data-count></span></button>`;
    if (r.name === 'home') tb.innerHTML = `<div class="tb-in"><a class="tb-btn" href="#/account">${I('user')}</a><a class="tb-logo" href="#/home">${LOGO()}</a>${bagBtn}</div>`;
    else {
      const titles = { cats: t('categories'), boutiques: t('boutiques'), following: t('following'), account: t('account'), search: '', checkout: t('checkout'), done: '', c: L(catById(r.arg)), b: L(bById(r.arg)), p: '' };
      const left = isTab ? `<span></span>` : `<button class="tb-btn" data-back aria-label="${t('back')}">${I('back', 'flip')}</button>`;
      tb.innerHTML = `<div class="tb-in">${left}<div class="tb-title">${esc(titles[r.name] || '')}</div>${r.name === 'checkout' ? '<span></span>' : bagBtn}</div>`;
    }
    $('#tabbar').hidden = !isTab;
    document.body.classList.toggle('no-tab', !isTab);
    $$('#tabbar a').forEach(a => a.classList.toggle('on', a.dataset.tab === ({ home: 'home', cats: 'categories', boutiques: 'boutiques', following: 'following', account: 'account' })[r.name]));
    $$('.dh-nav a').forEach(a => a.classList.toggle('on', a.dataset.nav === (r.name === 'c' ? 'c-' + r.arg : r.name)));
    updateCount();
  }
  function updateCount() {
    const n = cartCount();
    $$('[data-count]').forEach(el => { el.textContent = n; el.hidden = !n; });
  }

  /* ---------------- views ---------------- */
  const V = {};

  V.home = () => {
    const trending = [...BOUTIQUES].sort((a, b) => b.sales - a.sales).slice(0, 8);
    const best = [...PRODUCTS].filter(p => p.tags.includes('best')).sort((a, b) => b.sold - a.sold);
    const newB = BOUTIQUES.filter(b => b.isNew);
    const excl = PRODUCTS.filter(p => p.tags.includes('exclusive'));
    const fol = follows.map(bById).filter(Boolean);
    return `<div class="wrap home home-top">
      <form class="search m-only" data-search style="margin:4px 0 14px">${I('search', 'sm')}<input name="q" placeholder="${t('search')}" autocomplete="off"></form>
      <div class="hero" data-hero><div class="hero-track">${BANNERS.map(s => `<a class="slide" href="${s.link}"><img src="${IMG(s.img, 1400, 700)}" alt=""><div class="slide-tx"><small>${LANG === 'ar' ? 'أرفف' : 'ARFUF EDIT'}</small><h3>${L({ en: s.en[0], ar: s.ar[0] })}</h3><p>${L({ en: s.en[1], ar: s.ar[1] })}</p><span class="btn">${t('shopNow')}</span></div></a>`).join('')}</div>
        <div class="dots">${BANNERS.map((_, i) => `<button data-dot="${i}" class="${i ? '' : 'on'}" aria-label="slide"></button>`).join('')}</div></div>
      <section class="sec" style="padding-top:22px"><div class="cats">
        <a class="cat" href="#/cats"><span class="ci">${I('grid')}</span>${t('allCats')}</a>
        ${CATS.slice(0, 9).map(c => `<a class="cat" href="#/c/${c.id}"><span class="ci">${I(CAT_ICON[c.icon])}</span>${L(c)}</a>`).join('')}</div></section>
      ${fol.length ? sec(t('fromFollow'), '', '#/following', `<div class="stories">${fol.map((b, i) => `<a class="story" href="#/b/${b.id}"><span class="ring ${i > 1 ? 'seen' : ''}"><div>${mono(b, 60)}</div></span><span class="nm">${esc(L(b))}</span>${i < 2 ? `<em>${i + 2} ${t('newItems')}</em>` : ''}</a>`).join('')}
        <a class="story" href="#/boutiques"><span class="ring seen"><div><span class="mono" style="width:60px;height:60px;background:var(--soft);color:var(--brand)">${I('plus')}</span></div></span><span class="nm">${t('seeAllB')}</span></a></div>`) : ''}
      ${sec(t('trending'), t('trendingSub'), '#/boutiques?sort=popular', `<div class="hscroll bs">${trending.map(bcard).join('')}</div>`, '', true)}
      ${sec(t('best'), t('bestSub'), '#/search?q=&tab=p', `<div class="hscroll">${best.map(pcard).join('')}</div>`, '', true)}
      <section class="sec"><div class="tiles">
        <a class="tile wide" href="#/search?q=&tab=p&f=new"><img loading="lazy" src="${IMG('1445205170230-053b83016050', 1000, 600)}" alt=""><div><h3>${t('newIn')}</h3><p>${t('newInSub')}</p></div></a>
        <a class="tile" href="#/boutiques?f=kw"><img loading="lazy" src="${IMG('1602874801007-bd458bb1b8b6', 600, 640)}" alt=""><div><h3>${t('madeKw')}</h3><p>${t('madeKwSub')}</p></div></a>
        <a class="tile" href="#/search?q=&tab=p&f=u10"><img loading="lazy" src="${IMG('1488477181946-6428a0291777', 600, 640)}" alt=""><div><h3>${t('under10')}</h3><p>${t('under10Sub')}</p></div></a></div></section>
      ${sec(t('newB'), t('newBSub'), '#/boutiques?sort=new', `<div class="hscroll bs">${newB.map(bcard).join('')}</div>`, '', true)}
      ${sec(t('excl'), t('exclSub'), '', `<div class="hscroll">${excl.concat(best.filter(p => !excl.includes(p)).slice(0, 2)).map(pcard).join('')}</div>`)}
      <section class="sec"><div class="vband"><div><h3>${t('vTitle')}</h3><p>${t('vText')}</p>
        <ul><li>${I('check', 'xs')}${t('vP1')}</li><li>${I('check', 'xs')}${t('vP2')}</li><li>${I('check', 'xs')}${t('vP3')}</li></ul>
        <button class="btn" data-vendor>${t('vBtn')}</button></div>
        <svg class="shelves" viewBox="0 0 32 32">${MARK.replace(/<svg[^>]*>|<\/svg>/g, '')}</svg></div></section>
    </div>`;
  };

  V.cats = () => `<div class="wrap page"><div class="ph"><h1>${t('categories')}</h1><p>${BOUTIQUES.length} ${t('boutiquesIn')} · ${PRODUCTS.length} ${t('productsIn')}</p></div>
    <div class="cgrid">${CATS.map(c => {
      const nb = BOUTIQUES.filter(b => b.cat === c.id).length, np = PRODUCTS.filter(p => bById(p.b).cat === c.id).length;
      return `<a class="cg fade" href="#/c/${c.id}"><img loading="lazy" src="${IMG(c.img, 500, 450)}" alt=""><div><h3>${L(c)}</h3><p>${nb} ${t('boutiquesIn')} · ${np} ${t('productsIn')}</p></div></a>`;
    }).join('')}</div></div>`;

  const sortSel = (cur, opts, key) => `<label class="select">${I('filter', 'xs')}<select data-sort="${key}">${opts.map(o => `<option value="${o}" ${o === cur ? 'selected' : ''}>${t(o === 'low' ? 'priceLow' : o === 'high' ? 'priceHigh' : o === 'new' ? 'newest' : o)}</option>`).join('')}</select></label>`;
  const sortB = (list, s) => {
    const l = [...list];
    if (s === 'new') l.sort((a, b) => b.since - a.since || b.sales - a.sales);
    else if (s === 'rated') l.sort((a, b) => b.rating - a.rating);
    else if (s === 'az') l.sort((a, b) => L(a).localeCompare(L(b), LANG));
    else l.sort((a, b) => b.sales - a.sales);
    return l;
  };
  const sortP = (list, s) => {
    const l = [...list];
    if (s === 'new') l.sort((a, b) => (b.tags.includes('new') - a.tags.includes('new')) || b.sold - a.sold);
    else if (s === 'low') l.sort((a, b) => a.price - b.price);
    else if (s === 'high') l.sort((a, b) => b.price - a.price);
    else if (s === 'rated') l.sort((a, b) => b.rating - a.rating);
    else l.sort((a, b) => b.sold - a.sold);
    return l;
  };
  const sideCats = (active, base) => `<aside class="side d-only"><h4>${t('categories')}</h4>
    <a href="${base}" class="${!active ? 'on' : ''}">${t('allCats')}<span>${BOUTIQUES.length}</span></a>
    ${CATS.map(c => `<a href="${base}${base.includes('?') ? '&' : '?'}cat=${c.id}" class="${active === c.id ? 'on' : ''}">${L(c)}<span>${BOUTIQUES.filter(b => b.cat === c.id).length}</span></a>`).join('')}</aside>`;

  V.boutiques = (r) => {
    const cat = r.q.get('cat') || '', s = r.q.get('sort') || 'popular', q = (r.q.get('bq') || '').trim().toLowerCase(), f = r.q.get('f');
    let list = BOUTIQUES.filter(b => (!cat || b.cat === cat) && (!f || (f === 'kw' && b.kuwait)) && (!q || (b.en + ' ' + b.ar).toLowerCase().includes(q)));
    list = sortB(list, s);
    const mk = (c) => `#/boutiques?${new URLSearchParams({ ...(c ? { cat: c } : {}), sort: s, ...(f ? { f } : {}) })}`;
    return `<div class="wrap page"><div class="ph"><h1>${f === 'kw' ? t('madeKw') : t('boutiques')}</h1><p>${t('trendingSub')}</p></div>
      <div class="listing">${sideCats(cat, `#/boutiques?sort=${s}${f ? '&f=' + f : ''}`)}
      <div><form class="search" data-bsearch style="margin-bottom:12px">${I('search', 'sm')}<input name="bq" value="${esc(q)}" placeholder="${t('findB')}" autocomplete="off"></form>
        <div class="chips cats-chips"><a class="chip ${!cat ? 'on' : ''}" href="${mk('')}">${t('allCats')}</a>${CATS.map(c => `<a class="chip ${cat === c.id ? 'on' : ''}" href="${mk(c.id)}">${L(c)}</a>`).join('')}</div>
        <div class="toolbar">${sortSel(s, ['popular', 'new', 'rated', 'az'], 'b')}<span class="count">${list.length} ${t('showing')}</span></div>
        ${list.length ? `<div class="bgrid">${list.map(b => `<div class="fade">${bcard(b)}</div>`).join('')}</div>` : `<div class="empty">${I('store')}<h3>${t('noRes')}</h3><p>${t('noResTx')}</p></div>`}
      </div></div></div>`;
  };

  V.c = (r) => {
    const c = catById(r.arg) || CATS[0];
    const tab = r.q.get('tab') || 'p', s = r.q.get('sort') || 'popular';
    const bs = BOUTIQUES.filter(b => b.cat === c.id);
    const ps = sortP(PRODUCTS.filter(p => bById(p.b).cat === c.id), s);
    return `<div class="wrap page"><div class="ph d-only"><h1>${L(c)}</h1><p>${bs.length} ${t('boutiquesIn')} · ${ps.length} ${t('productsIn')}</p></div>
      <div class="listing"><aside class="side d-only"><h4>${t('categories')}</h4>${CATS.map(x => `<a href="#/c/${x.id}" class="${x.id === c.id ? 'on' : ''}">${L(x)}<span>${PRODUCTS.filter(p => bById(p.b).cat === x.id).length}</span></a>`).join('')}</aside>
      <div><div class="seg" style="margin-bottom:12px"><button data-go="#/c/${c.id}?tab=p" class="${tab === 'p' ? 'on' : ''}">${I('grid', 'sm')}${t('products')} (${ps.length})</button><button data-go="#/c/${c.id}?tab=b" class="${tab === 'b' ? 'on' : ''}">${I('store', 'sm')}${t('boutiques')} (${bs.length})</button></div>
      ${tab === 'p' ? `<div class="toolbar">${sortSel(s, ['popular', 'new', 'low', 'high'], 'c')}<span class="count">${ps.length} ${t('items')}</span></div><div class="pgrid">${ps.map(pcard).join('')}</div>`
        : `<div class="bgrid">${bs.map(bcard).join('')}</div>`}</div></div></div>`;
  };

  V.b = (r) => {
    const b = bById(r.arg) || BOUTIQUES[0];
    const tab = r.q.get('tab') || 'products', s = r.q.get('sort') || 'popular';
    const ps = sortP(productsOf(b.id), s);
    let body = '';
    if (tab === 'products') body = `<div class="chips" style="margin-bottom:14px">${['popular', 'new', 'low', 'high'].map(o => `<a class="chip ${s === o ? 'on' : ''}" href="#/b/${b.id}?sort=${o}">${t(o === 'low' ? 'priceLow' : o === 'high' ? 'priceHigh' : o === 'new' ? 'newest' : o)}</a>`).join('')}</div><div class="pgrid">${ps.map(pcard).join('')}</div>`;
    else if (tab === 'reviews') body = `<div class="rv-sum"><div><b>${b.rating.toFixed(1)}</b><div class="stars" style="margin-top:6px">${'<svg viewBox="0 0 24 24">' + P.star + '</svg>'.repeat(1)} ${b.reviews.toLocaleString()} ${t('reviews')}</div></div>
      <div class="bars">${[[5, 82], [4, 12], [3, 4], [2, 1], [1, 1]].map(([n, w]) => `<div><span>${n}</span><i style="--w:${w}%"></i></div>`).join('')}</div></div>
      ${REVIEWS.map(x => `<div class="rv"><div class="rv-h"><span>${x.n}</span>${stars(x.r)}</div><p>${L(x)}</p></div>`).join('')}`;
    else body = `<div class="facts">
      <div>${I('info')}${L(b.tag)}</div>
      <div>${I('grid')}${t('category')}<span>${L(catById(b.cat))}</span></div>
      <div>${I('cal')}${t('joined')}<span>${b.since}</span></div>
      ${b.kuwait ? `<div>${I('flag')}${t('madeKw')}<span>✓</span></div>` : ''}
      <div>${I('truck')}${t('fulfil')}</div>
      <div>${I('ret')}${t('deliv3')}</div></div>`;
    const tabs = `<div class="tabs"><a href="#/b/${b.id}" class="${tab === 'products' ? 'on' : ''}">${t('products')} (${ps.length})</a><a href="#/b/${b.id}?tab=reviews" class="${tab === 'reviews' ? 'on' : ''}">${t('reviews')}</a><a href="#/b/${b.id}?tab=about" class="${tab === 'about' ? 'on' : ''}">${t('about')}</a></div>`;
    return `<div class="wrap" style="padding-bottom:40px"><div class="bp-cover"><img src="${IMG(b.cover, 1600, 520)}" alt=""></div>
      <div class="bp-wrap"><div class="bp-aside">
        <div class="bp-head">${mono(b, 92)}<div class="bp-name"><h1>${esc(L(b))} ${VER}</h1><p>${esc(L(b.tag))}</p></div></div>
        <div class="bp-badges"><span class="pill" style="border:1px solid var(--line)">${VER.replace('verified', 'verified" style="width:13px;height:13px')}${t('verifiedB')}</span>${b.kuwait ? `<span class="pill kw">${t('madeKw')}</span>` : ''}${b.isNew ? `<span class="pill new">${t('newBoutique')}</span>` : ''}<span class="pill" style="border:1px solid var(--line)">${I('truck', 'xs')}${t('deliveredBy')}</span></div>
        <div class="bp-stats"><div><b>${b.rating.toFixed(1)}</b><span>${t('rating')}</span></div><div><b>${kfmt(b.followers)}</b><span>${t('followers')}</span></div><div><b>${productsOf(b.id).length}</b><span>${t('products')}</span></div></div>
        <div class="bp-actions">${followBtn(b)}<button class="icon-btn" data-share aria-label="share">${I('share', 'sm')}</button><a class="icon-btn" href="#/b/${b.id}?tab=about" aria-label="info">${I('info', 'sm')}</a></div>
      </div>
      <div class="bp-main"><div class="bp-promo"><img loading="lazy" src="${IMG(ps[0]?.img || b.cover, 1200, 400)}" alt=""><div><small>${t('promoSmall')}</small><h3>${t('promoBig')}</h3></div></div>
        ${tabs}${body}</div></div></div>`;
  };

  V.p = (r) => {
    const p = pById(r.arg) || PRODUCTS[0], b = bById(p.b);
    const more = productsOf(b.id).filter(x => x.id !== p.id);
    const gal = [p.img, ...more.slice(0, 2).map(x => x.img)];
    const like = PRODUCTS.filter(x => x.b !== b.id && bById(x.b).cat === b.cat).concat(PRODUCTS.filter(x => x.tags.includes('best') && x.b !== b.id)).filter((x, i, a) => a.indexOf(x) === i).slice(0, 8);
    return `<div class="wrap" style="padding-bottom:75px"><div class="pp">
      <div class="pp-gal"><div class="pp-main" data-gal>${gal.map(g => `<img src="${IMG(g, 1000, 1080)}" alt="">`).join('')}</div>
        <div class="pp-thumbs">${gal.map((g, i) => `<button data-thumb="${i}" class="${i ? '' : 'on'}"><img src="${IMG(g, 160, 160)}" alt=""></button>`).join('')}</div>
        <div class="pp-dots">${gal.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div></div>
      <div class="pp-info">
        <a class="sold-by" href="#/b/${b.id}">${mono(b, 42)}<div><small>${t('soldBy')}</small><b>${esc(L(b))} ${VER}</b></div>${followBtn(b)}</a>
        <h1>${esc(L(p))}</h1>
        <div style="display:flex;gap:10px;align-items:center">${stars(p.rating)}<span class="muted" style="font-size:13px">· ${p.sold} ${LANG === 'ar' ? 'بيعت' : 'sold'}</span>${tagPill(p)}</div>
        <div class="pp-price"><span class="price">${money(p.price)}${p.compare ? `<s>${money(p.compare)}</s>` : ''}</span>${p.compare ? `<span class="off">-${Math.round((1 - p.price / p.compare) * 100)}%</span>` : ''}</div>
        <div class="buy-row d-only"><div class="qty"><button data-pq="-1">${I('minus', 'sm')}</button><span data-pqv>1</span><button data-pq="1">${I('plus', 'sm')}</button></div>
          <button class="btn" data-add="${p.id}" data-qty-from="pq">${I('bag', 'sm')}${t('addBag')}</button>
          <button class="icon-btn wish ${wish.includes(p.id) ? 'on' : ''}" style="position:static;width:48px;height:48px" data-wish="${p.id}">${I('heart')}</button></div>
        <div class="deliv"><div>${I('truck')}<span>${t('deliv1')}<small>${t('deliv1s')}</small></span></div><div>${I('shield')}<span>${t('deliv2')}<small>${t('deliv2s')}</small></span></div><div>${I('ret')}<span>${t('deliv3')}<small>${t('deliv3s')}</small></span></div></div>
        <div class="acc"><details open><summary>${t('desc')}${I('down', 'sm')}</summary><p>${t('descTx')}</p></details><details><summary>${t('shipRet')}${I('down', 'sm')}</summary><p>${t('shipRetTx')}</p></details></div>
      </div></div>
      ${more.length ? sec(`${t('moreFrom')} ${esc(L(b))}`, '', `#/b/${b.id}`, `<div class="hscroll">${more.map(pcard).join('')}</div>`) : ''}
      ${sec(t('alsoLike'), '', '', `<div class="hscroll">${like.map(pcard).join('')}</div>`)}
      <div class="sticky-buy m-only"><span class="price">${money(p.price)}</span><button class="btn" data-add="${p.id}">${I('bag', 'sm')}${t('addBag')}</button></div></div>`;
  };

  V.search = (r) => {
    const q = (r.q.get('q') || '').trim(), tab = r.q.get('tab') || 'p', f = r.q.get('f');
    const ql = q.toLowerCase();
    const mp = p => { const b = bById(p.b); return !ql || [p.en, p.ar, b.en, b.ar, catById(b.cat).en, catById(b.cat).ar].join(' ').toLowerCase().includes(ql); };
    let ps = PRODUCTS.filter(mp);
    if (f === 'new') ps = ps.filter(p => p.tags.includes('new'));
    if (f === 'u10') ps = ps.filter(p => p.price < 10);
    ps = sortP(ps, 'popular');
    const bs = BOUTIQUES.filter(b => !ql || [b.en, b.ar, catById(b.cat).en, catById(b.cat).ar, b.tag.en, b.tag.ar].join(' ').toLowerCase().includes(ql));
    const showSug = !q && !f && !r.q.has('tab');
    const head = `<form class="s-top" data-search><div class="search">${I('search', 'sm')}<input name="q" value="${esc(q)}" placeholder="${t('search')}" autocomplete="off" ${showSug ? 'data-autofocus' : ''}></div></form>`;
    if (showSug) {
      const pop = LANG === 'ar' ? ['عباية', 'عود', 'كوكيز', 'شمعة', 'لؤلؤ', 'سماعات'] : ['abaya', 'oud', 'cookies', 'candle', 'pearl', 'headphones'];
      const rec = LANG === 'ar' ? ['عبايات نور', 'هدايا'] : ['Noor Abayas', 'gift set'];
      return `<div class="wrap page">${head}<div class="s-sug"><h4>${t('recent')}</h4><div class="chips">${rec.map(x => `<a class="chip" href="#/search?q=${encodeURIComponent(x)}">${I('clock', 'xs')}${x}</a>`).join('')}</div>
        <h4>${t('popularS')}</h4><div class="chips">${pop.map(x => `<a class="chip" href="#/search?q=${encodeURIComponent(x)}">${I('search', 'xs')}${x}</a>`).join('')}</div></div>
        ${sec(t('trending'), '', '#/boutiques', `<div class="hscroll bs">${sortB(BOUTIQUES, 'popular').slice(0, 6).map(bcard).join('')}</div>`)}</div>`;
    }
    const title = f === 'new' ? t('newIn') : f === 'u10' ? t('under10') : q ? `${ps.length + bs.length} ${t('results')} “${esc(q)}”` : t('best');
    const base = `#/search?q=${encodeURIComponent(q)}${f ? '&f=' + f : ''}`;
    return `<div class="wrap page">${head}<div class="ph" style="padding-top:0"><h1 style="font-size:20px">${title}</h1></div>
      <div class="seg" style="margin-bottom:14px;max-width:460px"><button data-go="${base}&tab=p" class="${tab === 'p' ? 'on' : ''}">${I('grid', 'sm')}${t('products')} (${ps.length})</button><button data-go="${base}&tab=b" class="${tab === 'b' ? 'on' : ''}">${I('store', 'sm')}${t('boutiques')} (${bs.length})</button></div>
      ${tab === 'p' ? (ps.length ? `<div class="pgrid">${ps.map(pcard).join('')}</div>` : `<div class="empty">${I('search')}<h3>${t('noRes')}</h3><p>${t('noResTx')}</p></div>`)
        : (bs.length ? `<div class="bgrid">${bs.map(bcard).join('')}</div>` : `<div class="empty">${I('store')}<h3>${t('noRes')}</h3><p>${t('noResTx')}</p></div>`)}</div>`;
  };

  V.following = () => {
    const fol = follows.map(bById).filter(Boolean);
    if (!fol.length) return `<div class="wrap page"><div class="empty">${I('heart')}<h3>${t('fEmpty')}</h3><p>${t('fEmptyTx')}</p></div>
      ${sec(t('suggested'), '', '#/boutiques', `<div class="bgrid">${sortB(BOUTIQUES, 'popular').slice(0, 4).map(bcard).join('')}</div>`)}</div>`;
    const feed = sortP(PRODUCTS.filter(p => follows.includes(p.b)), 'new');
    return `<div class="wrap page"><div class="ph d-only"><h1>${t('following')}</h1><p>${t('fEmptyTx')}</p></div>
      <div class="stories" style="margin-bottom:8px">${fol.map((b, i) => `<a class="story" href="#/b/${b.id}"><span class="ring ${i > 1 ? 'seen' : ''}"><div>${mono(b, 60)}</div></span><span class="nm">${esc(L(b))}</span></a>`).join('')}</div>
      ${sec(t('newFromF'), '', '', `<div class="pgrid">${feed.map(pcard).join('')}</div>`)}
      ${sec(t('yourB'), '', '', `<div class="bgrid">${fol.map(bcard).join('')}</div>`)}
      ${sec(t('suggested'), '', '#/boutiques', `<div class="hscroll bs">${BOUTIQUES.filter(b => !follows.includes(b.id)).slice(0, 6).map(bcard).join('')}</div>`)}</div>`;
  };

  V.account = () => {
    const o = store.get('lastOrder', null);
    const items = o ? o.items : [{ id: 'burgundy-abaya' }, { id: 'choc-cookies' }, { id: 'oud-candle' }];
    const step = o ? 1 : 2;
    const steps = [t('placed'), t('packed'), t('onWay'), t('delivered')];
    return `<div class="wrap page"><div class="ph d-only"><h1>${t('account')}</h1></div><div class="acct-wrap"><div>
      <div class="acct"><span class="av">${LANG === 'ar' ? 'س' : 'S'}</span><div><h3>${t('hi')}</h3><p dir="ltr">+965 •••• 4471</p></div></div>
      <div class="menu"><a href="#/account">${I('box')}${t('orders')}<span class="r">${I('chev', 'xs flip')}</span></a>
        <a href="#/search?q=&tab=p">${I('heart')}${t('wishlist')}<span class="r">${wish.length} ${I('chev', 'xs flip')}</span></a>
        <a href="#/account">${I('pin')}${t('addresses')}<span class="r">${I('chev', 'xs flip')}</span></a>
        <div style="display:flex;align-items:center;gap:12px;padding:14px">${I('globe')}${t('lang')}<div class="lang-tg"><button data-lang="ar" class="${LANG === 'ar' ? 'on' : ''}">العربية</button><button data-lang="en" class="${LANG === 'en' ? 'on' : ''}">English</button></div></div>
        <label>${I('bell')}${t('notif')}<input type="checkbox" checked hidden><span class="switch"></span></label></div>
      <div class="menu"><button data-vendor>${I('store')}${t('vBtn')}<span class="r">${I('chev', 'xs flip')}</span></button><a href="#/account">${I('help')}${t('help')}<span class="r">${I('chev', 'xs flip')}</span></a><a href="#/account">${I('out')}${t('signout')}</a></div></div>
      <div><div class="order"><div class="order-h"><b>${t('lastOrder')}</b><span class="muted">#${o ? o.no : 'AF-20418'}</span></div>
        <div class="order-imgs">${items.map(i => pById(i.id)).filter(Boolean).slice(0, 5).map(p => `<img src="${IMG(p.img, 120, 120)}" alt="">`).join('')}</div>
        <div class="track">${steps.map((s, i) => `<div class="${i < step ? 'done' : ''} ${i === step ? 'now' : ''}">${s}</div>`).join('')}</div></div>
        <div class="order" style="display:flex;gap:12px;align-items:center">${I('truck')}<div style="font-size:13.5px">${t('oneDelivery')}</div></div></div></div></div>`;
  };

  V.checkout = () => {
    if (!cart.length) { cart = [{ id: 'burgundy-abaya', q: 1 }, { id: 'royal-oud', q: 1 }, { id: 'choc-cookies', q: 2 }]; save(); updateCount(); }
    const sub = cartSub() + (gift ? 0.5 : 0);
    return `<div class="wrap page"><div class="ph d-only"><h1>${t('checkout')}</h1></div><div class="co-wrap"><div class="co">
      <div class="box"><h3><em>1</em>${t('contact')}</h3><div class="fgrid">
        <div class="field"><label>${t('name')}</label><input value="${LANG === 'ar' ? 'سارة العتيبي' : 'Sara Alotaibi'}"></div>
        <div class="field"><label>${t('phone')}</label><input dir="ltr" value="+965 5000 4471"></div>
        <div class="field"><label>${t('gov')}</label><select>${(LANG === 'ar' ? ['العاصمة', 'حولي', 'الفروانية', 'الأحمدي', 'الجهراء', 'مبارك الكبير'] : ['Capital', 'Hawalli', 'Farwaniya', 'Ahmadi', 'Jahra', 'Mubarak Al-Kabeer']).map(x => `<option>${x}</option>`).join('')}</select></div>
        <div class="field"><label>${t('area')}</label><input value="${LANG === 'ar' ? 'السالمية' : 'Salmiya'}"></div>
        <div class="field"><label>${t('block')}</label><input value="4"></div><div class="field"><label>${t('street')}</label><input value="12"></div>
        <div class="field full"><label>${t('house')}</label><input value="${LANG === 'ar' ? 'منزل ٢١' : 'House 21'}"></div></div></div>
      <div class="box"><h3><em>2</em>${t('delivery')}</h3>
        <label class="opt on" data-opt="d"><input type="radio" name="d" value="0" checked><span class="rd"></span><div><b>${t('std')}</b><small>${t('stdS')}</small></div><span class="tag">${sub >= FREE ? t('free') : money(1)}</span></label>
        <label class="opt" data-opt="d"><input type="radio" name="d" value="2.5"><span class="rd"></span><div><b>${t('exp')}</b><small>${t('expS')}</small></div><span class="tag">${money(2.5)}</span></label></div>
      <div class="box"><h3><em>3</em>${t('payment')}</h3>
        <label class="opt on" data-opt="p"><input type="radio" name="p" checked><span class="rd"></span><div><b>KNET</b><small>${t('knetS')}</small></div><span class="pm-logo" style="color:#0B4EA2">KNET</span></label>
        <label class="opt" data-opt="p"><input type="radio" name="p"><span class="rd"></span><div><b>Apple Pay</b><small>${t('appleS')}</small></div><span class="pm-logo" style="background:#000;color:#fff;border-color:#000"> Pay</span></label>
        <label class="opt" data-opt="p"><input type="radio" name="p"><span class="rd"></span><div><b>${t('card')}</b><small>${t('cardS')}</small></div><span class="pm-logo" style="color:#1A1F71">VISA</span></label></div></div>
      <div class="summary"><div class="box"><h3>${t('summary')}</h3>
        ${cart.map(i => { const p = pById(i.id); return p ? `<div class="sum-item"><img src="${IMG(p.img, 100, 100)}" alt=""><div><b style="font-weight:500">${esc(L(p))}</b><small>${esc(L(bById(p.b)))} · ${t('qty')} ${i.q}</small></div><span class="price">${money(p.price * i.q)}</span></div>` : ''; }).join('')}
        <div style="margin-top:10px"><div class="sum-line"><span>${t('subtotal')}</span><span>${money(sub)}</span></div>
        <div class="sum-line"><span>${t('deliveryFee')}</span><span data-dfee>${sub >= FREE ? t('free') : money(1)}</span></div>
        <div class="sum-line tot"><span>${t('total')}</span><span data-total>${money(sub + (sub >= FREE ? 0 : 1))}</span></div></div>
        <button class="btn block gold" style="margin-top:14px" data-place>${t('place')}</button>
        <p class="cd-note" style="justify-content:center;margin:10px 0 0">${I('shield')}${t('secure')}</p></div></div></div></div>`;
  };

  V.done = () => {
    const o = store.get('lastOrder', { no: 'AF-20419' });
    return `<div class="wrap page"><div class="done-card"><div class="done-ic">${I('check')}</div><h1 style="font-size:24px">${t('thanks')}</h1><p class="muted" style="max-width:420px;margin:8px auto 0">${t('thanksTx')}</p>
      <div class="box" style="max-width:420px;margin:22px auto;text-align:start"><div class="sum-line"><span>${t('orderNo')}</span><b>#${o.no}</b></div><div class="sum-line"><span>${t('delivery')}</span><span>${t('deliv1')}</span></div></div>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn" href="#/home">${t('keep')}</a><a class="btn ghost" href="#/account">${t('track')}</a></div></div></div>`;
  };

  /* ---------------- cart drawer ---------------- */
  function renderCart() {
    const body = $('#cd-body'), foot = $('#cd-foot');
    $('#cd-title').innerHTML = `${t('yourBag')} <small>(${cartCount()})</small>`;
    $('[data-i18n-sub]').textContent = t('subtotal');
    $('[data-i18n-one]').textContent = t('oneDelivery');
    $('[data-i18n-co]').textContent = t('checkout');
    if (!cart.length) {
      body.innerHTML = `<div class="cd-empty">${I('bag')}<h3>${t('emptyBag')}</h3><p class="muted" style="font-size:13.5px;margin:6px 0 18px">${t('emptyBagTx')}</p><a class="btn" href="#/boutiques" data-close-cart>${t('seeAllB')}</a></div>
        ${upsells()}`;
      foot.hidden = true; return;
    }
    foot.hidden = false;
    const sub = cartSub(), left = Math.max(0, FREE - sub);
    const groups = {};
    cart.forEach(i => { const p = pById(i.id); if (p) (groups[p.b] = groups[p.b] || []).push(i); });
    body.innerHTML = `<div class="ship-bar">${left > 0 ? `<b style="color:var(--ink)">${money(left)}</b> ${t('freeLeft')}` : `<b>${I('check', 'xs')} ${t('freeOk')}</b>`}<i style="--w:${Math.min(100, (sub / FREE) * 100)}%"></i></div>
      ${Object.entries(groups).map(([bid, items]) => { const b = bById(bid); return `<div class="cgroup"><div class="cgroup-h">${mono(b, 26)}${esc(L(b))} ${VER}<a href="#/b/${b.id}" data-close-cart>${t('visit')}</a></div>
        ${items.map(i => { const p = pById(i.id); return `<div class="citem"><img src="${IMG(p.img, 140, 150)}" alt=""><div class="i"><h5>${esc(L(p))}</h5><span class="price" style="font-size:13.5px">${money(p.price)}</span>
          <div class="row"><div class="qty"><button data-q="${p.id}" data-d="-1">${I('minus', 'xs')}</button><span>${i.q}</span><button data-q="${p.id}" data-d="1">${I('plus', 'xs')}</button></div><button class="rm" data-rm="${p.id}">${t('remove')}</button></div></div></div>`; }).join('')}</div>`; }).join('')}
      ${upsells()}
      <label class="gift"><input type="checkbox" hidden data-gift ${gift ? 'checked' : ''}>${I('gift')}<div style="flex:1">${t('giftWrap')}<small>${t('giftWrapS')}</small></div><span class="switch"></span></label>`;
    $('#cd-sub').textContent = money(sub + (gift ? 0.5 : 0));
  }
  function upsells() {
    const inCart = cart.map(i => i.id), bIn = cart.map(i => pById(i.id)?.b);
    let list = PRODUCTS.filter(p => !inCart.includes(p.id) && p.tags.includes('addon'));
    list.sort((a, b) => (bIn.includes(b.b) - bIn.includes(a.b)) || b.sold - a.sold);
    list = list.slice(0, 6);
    if (!list.length) return '';
    return `<div class="ups"><h4>${I('sparkle', 'xs')}${t('goesWith')}</h4><div class="hscroll">${list.map(p => `<div class="up"><a href="#/p/${p.id}" data-close-cart><img loading="lazy" src="${IMG(p.img, 260, 260)}" alt=""></a><div><h6>${esc(L(p))}</h6><small class="muted" style="font-size:10.5px">${esc(L(bById(p.b)))}</small><div class="r"><span class="price">${money(p.price)}</span><button data-upadd="${p.id}" aria-label="add">${I('plus', 'xs')}</button></div></div></div>`).join('')}</div></div>`;
  }
  const openCart = () => { renderCart(); $('#cd').classList.add('open'); document.body.style.overflow = 'hidden'; };
  const closeCart = () => { $('#cd').classList.remove('open'); document.body.style.overflow = ''; };
  function addToCart(id, q = 1, open = true) {
    const ex = cart.find(i => i.id === id);
    if (ex) ex.q += q; else cart.push({ id, q });
    save(); updateCount();
    if (open) openCart(); else { renderCart(); toast(t('added')); }
  }

  /* ---------------- misc ---------------- */
  let toastT;
  function toast(msg) {
    const el = $('#toast'); el.innerHTML = I('check') + msg; el.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2200);
  }
  function vendorSheet() {
    const s = $('#sheet');
    s.innerHTML = `<div class="sheet-in"><div style="display:flex;justify-content:space-between;align-items:flex-start"><div><h3>${t('vFormT')}</h3></div><button class="tb-btn" data-close-sheet style="margin:-8px">${I('close')}</button></div><p>${t('vFormS')}</p>
      <form class="fgrid" data-vform><div class="field full"><label>${t('bizName')}</label><input required placeholder="${LANG === 'ar' ? 'مثال: بيت الحلوى' : 'e.g. Halwa House'}"></div>
      <div class="field"><label>${t('name')}</label><input required></div><div class="field"><label>${t('phone')}</label><input dir="ltr" required value="+965 "></div>
      <div class="field full"><label>${t('bizCat')}</label><select>${CATS.map(c => `<option>${L(c)}</option>`).join('')}</select></div>
      <div class="field full"><label>${t('insta')}</label><input dir="ltr" placeholder="@"></div>
      <button class="btn block full" style="margin-top:6px">${t('send')}</button></form></div>`;
    s.classList.add('open');
  }

  /* ---------------- router ---------------- */
  function parse() {
    const h = location.hash.replace(/^#\/?/, '') || 'home';
    const [path, query] = h.split('?');
    const [name, arg] = path.split('/');
    return { name: V[name] ? name : (name === 'bag' ? 'bag' : 'home'), arg, q: new URLSearchParams(query || '') };
  }
  let heroTimer;
  function render() {
    const r = parse();
    if (r.name === 'bag') {
      if (!cart.length) { cart = [{ id: 'burgundy-abaya', q: 1 }, { id: 'royal-oud', q: 1 }, { id: 'choc-cookies', q: 2 }]; save(); }
      r.name = 'home';
      setTimeout(openCart, 60);
    } else closeCart();
    topbar(r);
    const v = $('#view');
    v.innerHTML = `<div class="fade">${V[r.name](r)}</div>`;
    window.scrollTo(0, 0);
    const af = $('[data-autofocus]'); if (af && innerWidth > 0) setTimeout(() => af.focus(), 50);
    clearInterval(heroTimer);
    const hero = $('[data-hero]');
    if (hero) {
      let i = 0; const n = BANNERS.length;
      const go = k => { i = (k + n) % n; $('.hero-track', hero).style.transform = `translateX(${(LANG === 'ar' ? 1 : -1) * i * 100}%)`; $$('.dots button', hero).forEach((d, j) => d.classList.toggle('on', j === i)); };
      hero.addEventListener('click', e => { const d = e.target.closest('[data-dot]'); if (d) { e.preventDefault(); go(+d.dataset.dot); } });
      heroTimer = setInterval(() => go(i + 1), 5000);
    }
    const gal = $('[data-gal]');
    if (gal) gal.addEventListener('scroll', () => {
      const i = Math.round(Math.abs(gal.scrollLeft) / gal.clientWidth);
      $$('.pp-dots i').forEach((d, j) => d.classList.toggle('on', j === i));
      $$('.pp-thumbs button').forEach((d, j) => d.classList.toggle('on', j === i));
    }, { passive: true });
    try { parent !== window && parent.postMessage({ arfuf: location.hash }, '*'); } catch (e) {}
  }

  /* ---------------- events ---------------- */
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-add],[data-upadd],[data-wish],[data-follow],[data-open-cart],[data-close-cart],[data-q],[data-rm],[data-lang],[data-vendor],[data-close-sheet],[data-back],[data-go],[data-share],[data-place],[data-pq],[data-thumb],[data-opt]');
    if (!el) { if (e.target.classList.contains('cd-scrim')) closeCart(); if (e.target.id === 'sheet') $('#sheet').classList.remove('open'); return; }
    const d = el.dataset;
    if (d.add) { e.preventDefault(); let q = 1; if (d.qtyFrom) q = +($('[data-pqv]')?.textContent || 1); el.classList.add('done'); setTimeout(() => el.classList.remove('done'), 900); addToCart(d.add, q, true); }
    else if (d.upadd) { e.preventDefault(); addToCart(d.upadd, 1, false); }
    else if (d.wish) { e.preventDefault(); const on = wish.includes(d.wish); wish = on ? wish.filter(x => x !== d.wish) : [...wish, d.wish]; save(); $$(`[data-wish="${d.wish}"]`).forEach(w => w.classList.toggle('on', !on)); if (!on) toast(t('wishAdd')); }
    else if (d.follow) { e.preventDefault(); e.stopPropagation(); const on = follows.includes(d.follow); follows = on ? follows.filter(x => x !== d.follow) : [...follows, d.follow]; save(); $$(`[data-follow="${d.follow}"]`).forEach(b => { b.outerHTML = followBtn(bById(d.follow)); }); if (!on) toast(`${t('followT')} ${L(bById(d.follow))}`); }
    else if ('openCart' in d) { e.preventDefault(); openCart(); }
    else if ('closeCart' in d) { closeCart(); }
    else if (d.q) { const it = cart.find(i => i.id === d.q); if (it) { it.q += +d.d; if (it.q < 1) cart = cart.filter(i => i !== it); save(); updateCount(); renderCart(); } }
    else if (d.rm) { cart = cart.filter(i => i.id !== d.rm); save(); updateCount(); renderCart(); }
    else if (d.lang) { e.preventDefault(); LANG = d.lang; store.set('lang', LANG); chrome(); render(); }
    else if ('vendor' in d) { e.preventDefault(); closeCart(); vendorSheet(); }
    else if ('closeSheet' in d) { $('#sheet').classList.remove('open'); }
    else if ('back' in d) { if (history.length > 1) history.back(); else location.hash = '#/home'; }
    else if (d.go) { location.hash = d.go; }
    else if ('share' in d) { try { navigator.clipboard && navigator.clipboard.writeText(location.href); } catch (er) {} toast(t('shareT')); }
    else if ('place' in d) { const no = 'AF-' + (20420 + Math.floor(Math.random() * 500)); store.set('lastOrder', { no, items: cart.slice() }); cart = []; save(); updateCount(); location.hash = '#/done'; }
    else if (d.pq) { const s = $('[data-pqv]'); s.textContent = Math.max(1, +s.textContent + +d.pq); }
    else if (d.thumb) { const g = $('[data-gal]'); g.scrollTo({ left: (LANG === 'ar' ? -1 : 1) * g.clientWidth * +d.thumb, behavior: 'smooth' }); }
    else if (d.opt) {
      $$(`[data-opt="${d.opt}"]`).forEach(o => o.classList.toggle('on', o === el));
      if (d.opt === 'd') { const sub = cartSub() + (gift ? 0.5 : 0); const fee = +$('input', el).value || (sub >= FREE ? 0 : 1); $('[data-dfee]').textContent = fee ? money(fee) : t('free'); $('[data-total]').textContent = money(sub + fee); }
    }
  });
  document.addEventListener('change', e => {
    if (e.target.matches('[data-gift]')) { gift = e.target.checked; save(); renderCart(); }
    if (e.target.matches('[data-sort]')) {
      const r = parse(); r.q.set('sort', e.target.value);
      location.hash = `#/${r.name}${r.arg ? '/' + r.arg : ''}?${r.q}`;
    }
  });
  document.addEventListener('submit', e => {
    if (e.target.matches('[data-search]')) { e.preventDefault(); const q = e.target.q.value.trim(); location.hash = `#/search?q=${encodeURIComponent(q)}&tab=p`; }
    if (e.target.matches('[data-bsearch]')) { e.preventDefault(); const r = parse(); r.q.set('bq', e.target.bq.value.trim()); location.hash = `#/boutiques?${r.q}`; }
    if (e.target.matches('[data-vform]')) { e.preventDefault(); $('#sheet').classList.remove('open'); toast(t('sent')); }
  });
  document.addEventListener('focusin', e => {
    if (e.target.matches('.m-only[data-search] input') && innerWidth < 900) { e.target.blur(); location.hash = '#/search'; }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeCart(); $('#sheet').classList.remove('open'); }
    if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) { const i = $('.dhead [data-search] input'); if (i && innerWidth >= 900) { e.preventDefault(); i.focus(); } }
  });
  window.addEventListener('hashchange', render);

  chrome();
  render();
})();
