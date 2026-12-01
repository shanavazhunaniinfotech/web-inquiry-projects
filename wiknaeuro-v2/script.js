/* WiknaEuro — homepage concept V2 interactions */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* =======================================================
     1. TRANSLATIONS (Ukrainian lives in the HTML; English here)
     ======================================================= */
  var EN = {
    "skip": "Skip to content",
    "top.addr": "Kyiv, 10A Tuluzy St.",
    "top.hours": "Mon–Fri, 9:00–18:00 · measurements daily",
    "top.promo": "Made in 2–4 days · 0% instalments with monobank & PrivatBank",
    "logo.tag": "Quality · reliability · warmth",
    "nav.catalog": "Catalogue", "nav.projects": "Our work", "nav.finance": "Instalments", "nav.warranty": "Warranty", "nav.about": "About us", "nav.blog": "Blog", "nav.contacts": "Contacts",
    "mega.win": "Windows", "mega.balc": "Balconies & doors", "mega.sys": "Sliding systems", "mega.acc": "Accessories & components",
    "mega.promoT": "Window configurator", "mega.promoS": "Build your window in 60 seconds →",
    "cat.pvc": "Metal-plastic windows", "cat.alu": "Aluminium windows & doors", "cat.pano": "Panoramic windows", "cat.glass": "Glass units",
    "cat.balcony": "Turnkey balconies", "cat.loggia": "Loggia glazing", "cat.bdoor": "Balcony doors", "cat.doors": "PVC & aluminium doors", "cat.sliding": "Sliding systems",
    "hdr.call": "Free call",
    "cta.measure": "Free measurement",
    "hero.eyebrow": "Our own factory in Kyiv · full production cycle",
    "hero.title": "Windows that keep in the <em>warmth</em>, the quiet and the&nbsp;city&nbsp;view",
    "hero.lead": "Metal-plastic and aluminium windows, doors and turnkey balconies. Free measurement, production in 2–4 days and installation backed by a 20-year warranty — at factory prices.",
    "hero.cta1": "Get a price", "hero.cta2": "Browse catalogue",
    "hero.t1": "20-year warranty", "hero.t2": "Free measuring & delivery", "hero.t3": "Official contract",
    "hero.pay": "Pay in parts:", "hero.evid": "eVidnovlennia",
    "hc.live": "Manager online", "hc.title": "An exact price in 15 minutes", "hc.sub": "Leave your number — we'll calculate the cost and book a free measurement.",
    "hc.what": "What do you need?", "hc.o1": "Windows", "hc.o2": "Balcony", "hc.o3": "Doors", "hc.o4": "Panoramic",
    "f.name": "Your name", "f.nameph": "Olena", "f.phone": "Phone",
    "hc.submit": "Get my quote", "hc.note": "No spam. We call back 9:00–18:00.",
    "ok.t": "Thank you, request sent!", "ok.s": "A manager will call you within 15 minutes during working hours.", "ok.s2": "We'll send your proposal via Viber or call you within 15 minutes.",
    "u.min": "min", "u.days": "days", "u.years": "years", "u.colors": "colours",
    "st.1": "to calculate the exact cost of your order", "st.2": "to manufacture and deliver your windows", "st.3": "warranty on products and installation", "st.4": "lamination finishes — from white to Sheffield oak",
    "mq.1": "Metal-plastic windows", "mq.2": "Aluminium systems", "mq.3": "Turnkey balconies", "mq.4": "Panoramic glazing", "mq.5": "Glass units",

    "cat.eyebrow": "Product catalogue", "cat.title": "Everything for your windows and doors — <em>in one place</em>",
    "cat.lead": "Add items to your quote list — a manager will prepare an exact proposal based on the measurements.",
    "cat.s1": "models & components", "cat.s2": "lamination colours",
    "tag.best": "Best seller", "cat.pvcd": "Energy-efficient profiles, single and double-chamber glass units, 41 lamination colours. For flats, houses and offices.",
    "cat.f1": "5–7 chamber profiles", "cat.f2": "Energy-saving glass", "cat.f3": "Micro-ventilation hardware",
    "cat.models": "models", "cat.cfgit": "Configure", "add": "Add to quote",
    "cat.turnkey": "Turnkey", "cat.balconyd": "Glazing, insulation, finishing and furniture — from design to clean-up.",
    "cat.f4": "Aluminium or PVC", "cat.f5": "Extension & insulation",
    "cat.from2": "from 2 days", "cat.floor": "Floor-to-ceiling", "cat.systems": "systems",
    "cat.slide": "HST, PSK & sliding systems", "cat.slided": "Wide spans, level terrace access and effortless opening even for heavy sashes.",
    "cat.helpT": "Not sure what to choose?", "cat.helpS": "An engineer will match the profile, glass unit and hardware to your home and budget — free, in 15 minutes.",
    "cat.helpCall": "Get advice", "cat.also": "Also in the catalogue:", "cat.doors2": "Entrance & interior doors", "cat.fur": "Hardware",
    "ex.mesh": "Mosquito nets", "ex.roll": "Roller blinds", "ex.sill": "Window sills",

    "cfg.eyebrow": "Online configurator", "cfg.title": "Build your window <em>in 60 seconds</em>",
    "cfg.lead": "Pick the type, profile, glass unit and colour — we'll save your configuration and confirm the exact price after a free measurement.",
    "cfg.quick": "Quick start:", "cfg.pr1": "Apartment", "cfg.pr2": "House", "cfg.pr3": "Quiet by a road", "cfg.pr4": "Panoramic",
    "cfg.your": "Your configuration", "cfg.heat": "Heat retention", "cfg.noise": "Sound insulation", "cfg.light": "Light transmission",
    "cfg.s1": "Construction type", "cfg.t1": "1 sash", "cfg.t2": "2 sashes", "cfg.t3": "3 sashes", "cfg.t4": "Balcony unit",
    "cfg.s5": "Size", "cfg.approx": "approximate — our engineer measures precisely", "cfg.w": "Width", "cfg.h": "Height",
    "cfg.s2": "Profile", "cfg.p1": "PVC 5-chamber", "cfg.p2": "PVC 7-chamber", "cfg.p3": "Aluminium",
    "cfg.p1d": "The sweet spot for apartments", "cfg.p2d": "Maximum warmth for houses", "cfg.p3d": "Slim frames, wide spans", "cfg.pop": "Popular",
    "cfg.s3": "Glass unit", "cfg.g1": "Single-chamber", "cfg.g2": "Double-chamber", "cfg.g3": "Energy-saving",
    "cfg.g1d": "For balconies & country homes", "cfg.g2d": "Everyday warmth & quiet", "cfg.g3d": "Lower heating bills",
    "cfg.s4": "Lamination colour", "cfg.add": "Add to quote list", "cfg.fine": "Price fixed in the contract after measuring · no prepayment for measuring",

    "why.eyebrow": "Why WiknaEuro", "why.title": "We control every stage — <em>from profile to sealant</em>",
    "why.lead2": "For over 20 years we've been manufacturing, delivering and installing windows and doors in Kyiv and the region. Hundreds of completed projects — from apartments to industrial sites.",
    "why.exp": "years of experience in window systems", "why.chip": "20-year warranty on products & installation",
    "why.1": "Factory prices", "why.1d": "No dealer or reseller mark-ups.", "why.2": "Turnkey installation", "why.2d": "Removal, fitting, reveals and clean-up.",
    "why.3": "Official contract", "why.3d": "Fixed price and deadlines on paper.", "why.4": "Energy efficiency", "why.4d": "Lower heating bills from the very first winter.",
    "why.5": "Custom sizes", "why.5d": "Non-standard units — up to 16 sections.", "why.6": "Our own crews", "why.6d": "Surveyors and installers with years of experience.",
    "cmp.t": "Manufacturer vs. middleman", "cmp.s": "What you get when you order direct", "cmp.them": "Typical dealer",
    "cmp.r1": "Price", "cmp.r1a": "Factory price", "cmp.r1b": "Reseller mark-up",
    "cmp.r2": "Measuring & delivery", "cmp.r2a": "Free of charge", "cmp.r2b": "Often charged extra",
    "cmp.r3": "Lead time", "cmp.r3a": "2–4 days, own production", "cmp.r3b": "Depends on partner factory",
    "cmp.r4": "Warranty", "cmp.r4a": "20 years — products & installation", "cmp.r4b": "Split between contractors",
    "cmp.r5": "Pay in instalments", "cmp.r5b": "Not always available",

    "st.eyebrow": "How we work", "st.title": "From call to new windows — <em>4 days on average</em>",
    "pt.1": "quote", "pt.2": "measuring", "pt.3": "production",

    "pr.eyebrow": "Our projects", "pr.title": "Real homes. <em>Real deadlines.</em>",
    "pr.m1": "case studies with photos & details", "pr.m2": "average rating · 108 votes",

    "fi.eyebrow": "Payment & support", "fi.title": "New windows now — <em>pay in parts</em>",
    "fi.lead": "We work with official state programmes and banks so you can restore your home without a large one-off payment.",
    "calc.e": "Payment calculator", "calc.t": "What's that per month?", "calc.sum": "Order amount", "calc.m": "Number of payments",
    "calc.per": "Monthly payment", "calc.cta": "Arrange with a manager", "calc.fine": "Indicative estimate. Exact terms, fees and number of payments are set by the bank.",
    "pm.1": "Pay on delivery", "pm.1d": "After delivery, where available for your order", "pm.2": "Bank transfer", "pm.2d": "For individuals and companies",
    "pm.3": "Online payment", "pm.3d": "No bank branch visits needed", "pm.4": "Delivery in Kyiv", "pm.4d": "Free, with status tracking",

    "ex.eyebrow": "Complete the set", "ex.title": "Details that make a window <em>truly yours</em>",
    "ex.lead": "Tap the dots on the photo to see what you can add. Everything is made to fit your window and installed in the same visit.",
    "ex.tap": "Tap a dot", "ex.bt": "Build your set", "ex.bs": "Pick accessories — we'll add them to your quote together",
    "ex.note": "Accessories installed together with your windows — no extra visit",

    "rv.eyebrow": "Reviews", "rv.title": "Warmth at home — <em>and in our clients' words</em>", "rv.score2": "108 client ratings on our site",
    "rv.leave": "Become our next happy client",

    "fq.title": "Answers to <em>common questions</em>", "fq.lead": "Didn't find your answer? Our engineer will advise you for free.",
    "fq.exT": "Engineer-consultant", "fq.exS": "Online · we reply within 15 min", "fq.search": "Search: warranty, instalments, timing…",
    "fq.none": "Nothing found — ask us directly and we'll reply within 15 minutes.",

    "bl.eyebrow": "Blog", "bl.title": "What to know <em>when choosing windows</em>", "bl.all": "All articles",

    "ct.eyebrow": "Create comfort with professionals", "ct.title": "Book a <em>free measurement</em> today",
    "ct.lead": "Leave a request — a specialist will calculate the exact cost within 30 minutes and visit at a time that suits you.",
    "ct.addr": "Kyiv, 10A Tuluzy St. (office) · 107 Zhylianska St., 2nd floor, office 206", "ct.hours": "Mon–Fri, 9:00–18:00",
    "ct.form": "Request a call-back", "ct.how": "How should we contact you?", "ct.v1": "Call",
    "ct.msg": "Comment (optional)", "ct.msgph": "E.g. 3 windows in a flat, 9th floor", "ct.submit": "Book a measurement",

    "ft.nT": "Window care tips — once a month", "ft.nPh": "Your e-mail", "ft.nB": "Subscribe", "ft.nOk": "Thank you! Your first letter is on its way.",
    "ft.soc": "Follow us", "ft.votes": "108 ratings", "ft.cl": "For clients", "ft.co": "Company", "ft.about2": "About us",
    "ft.about": "Manufacturer of metal-plastic and aluminium windows, doors and glazing systems in Kyiv. Full cycle: from design to turnkey installation.",
    "ft.pay": "Delivery & payment", "ft.addr": "10A Tuluzy St. (office)<br>107 Zhylianska St., office 206", "ft.rights": "All rights reserved", "ft.privacy": "Privacy policy",

    "mb.call": "Call", "mb.list": "Quote", "mb.measure": "Free measurement",
    "c.eyebrow": "Your quote list", "c.title": "Proposal", "c.p1": "Measuring 0 ₴", "c.p2": "Delivery 0 ₴", "c.p3": "20-yr warranty",
    "c.emptyT": "Your list is empty", "c.emptyS": "Add windows, doors or accessories and we'll prepare an exact proposal.", "c.toCfg": "Open configurator",
    "c.up": "Frequently added together", "c.upS": "A perfect match for your selection",
    "c.pay": "Payment method", "c.pay1": "Pay in full", "c.send": "Get my proposal", "c.fine": "Prices are calculated individually after measuring. No prepayment.",
    "pr.m0": "Floor-to-ceiling glazing for apartments, houses and terraces — maximum light and view.",
    "cat.alud": "Slim frames, high strength and modern design — for commercial sites and panoramic glazing.",
    "w.back": "Back", "w.next": "Next", "ct.hoursT": "Hours",
    "md.tag": "Free of charge", "md.t": "Free measurement & consultation", "md.s": "An engineer brings profile samples and colour swatches. You get the quote on the spot.", "md.b": "Book now"
  };

  /* Strings used only by script-rendered UI */
  var T = {
    uk: {
      added: "Додано до розрахунку", view: "Переглянути",
      kit: function (n) { return n >= 4 ? "<b>Комплект під ключ зібрано!</b> Монтаж усього за один виїзд." : "Комплект під ключ: <b>" + n + " з 4</b> — додайте москітну сітку, підвіконня та водозлив, щоб змонтувати все за один виїзд."; },
      upAdd: "Додати", upIn: "Додано", cfgItem: "Ваша конфігурація",
      title: "WiknaEuro — вікна та двері від виробника в Києві | ПВХ та алюміній",
      sw: ["Класичні", "Деревні", "Кольорові"],
      step: "Крок", you: "Від вас", next: "Далі", book: "Записатися на замір",
      inst: "Монтаж", term: "Строки", type: "Роботи", feat: "Особливість", votes: "голосів", want: "Хочу так само",
      photos: "фото", fin: "Оформити", docs: "Що знадобиться",
      kitBtn: function (n) { return n ? "Додати " + n + " " + (n === 1 ? "аксесуар" : n < 5 ? "аксесуари" : "аксесуарів") + " до розрахунку" : "Оберіть аксесуари"; },
      inKit: "До комплекту", inKitOn: "У комплекті", inCart: "У розрахунку",
      verified: "Перевірений клієнт", done: "Виконано", read: "Читати статтю", min: "хв читання", isNew: "Нове", more: "корисних статей про догляд, вибір і ремонт вікон у нашому блозі", allPosts: "Усі статті",
      all: "Усі", open: "Зараз відкрито · до 18:00", closed: "Зараз зачинено · відкриємо о 9:00",
      payN: function (n, x) { return n + " платежів по " + x; }, gov: "Вартість покривається компенсацією за умовами програми"
    },
    en: {
      added: "Added to your quote", view: "View",
      kit: function (n) { return n >= 4 ? "<b>Turnkey set complete!</b> Everything installed in a single visit." : "Turnkey set: <b>" + n + " of 4</b> — add a mosquito net, window sill and drip sill to get it all fitted in one visit."; },
      upAdd: "Add", upIn: "Added", cfgItem: "Your configuration",
      title: "WiknaEuro — windows & doors direct from the manufacturer in Kyiv | PVC & aluminium",
      sw: ["Classic", "Wood", "Colour"],
      step: "Step", you: "From you", next: "Next", book: "Book a measurement",
      inst: "Install", term: "Lead time", type: "Works", feat: "Highlight", votes: "votes", want: "I want the same",
      photos: "photos", fin: "Apply", docs: "What you'll need",
      kitBtn: function (n) { return n ? "Add " + n + " accessor" + (n === 1 ? "y" : "ies") + " to quote" : "Choose accessories"; },
      inKit: "Add to set", inKitOn: "In your set", inCart: "In quote",
      verified: "Verified client", done: "Completed", read: "Read article", min: "min read", isNew: "New", more: "helpful articles on choosing, caring for and repairing windows on our blog", allPosts: "All articles",
      all: "All", open: "Open now · until 18:00", closed: "Closed now · opens at 9:00",
      payN: function (n, x) { return n + " payments of " + x; }, gov: "Covered by your compensation under programme rules"
    }
  };

  var lang = "uk";
  var orig = new Map();
  var origPh = new Map();
  function L(o) { return o[lang] || o.uk; }

  function applyLang(l) {
    lang = l === "en" ? "en" : "uk";
    document.documentElement.lang = lang === "en" ? "en" : "uk";
    $$("[data-i18n]").forEach(function (el) {
      if (!orig.has(el)) orig.set(el, el.innerHTML);
      var k = el.getAttribute("data-i18n");
      el.innerHTML = lang === "en" && EN[k] != null ? EN[k] : orig.get(el);
    });
    $$("[data-i18n-ph]").forEach(function (el) {
      if (!origPh.has(el)) origPh.set(el, el.placeholder);
      var k = el.getAttribute("data-i18n-ph");
      el.placeholder = lang === "en" && EN[k] ? EN[k] : origPh.get(el);
    });
    document.title = T[lang].title;
    $$(".lang").forEach(function (g) {
      g.setAttribute("data-active", lang);
      $$(".lang__btn", g).forEach(function (b) {
        var on = b.getAttribute("data-lang") === lang;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on);
      });
    });
    store.set("wk_lang", lang);
    renderAll();
  }

  /* =======================================================
     2. PRODUCT DATA
     ======================================================= */
  var P = {
    pvc: { img: "images/cat-aluminium.webp", uk: ["Металопластикові вікна", "Профіль ПВХ · під ваші розміри"], en: ["Metal-plastic windows", "PVC profile · made to measure"] },
    balcony: { img: "images/cat-balcony.webp", uk: ["Балкон під ключ", "Засклення, утеплення, оздоблення"], en: ["Turnkey balcony", "Glazing, insulation, finishing"] },
    pano: { img: "images/cat-glazing.webp", uk: ["Панорамні вікна", "Вікна до підлоги"], en: ["Panoramic windows", "Floor-to-ceiling glazing"] },
    alu: { img: "images/cat-hst.webp", uk: ["Алюмінієві вікна та двері", "Тепла / холодна система"], en: ["Aluminium windows & doors", "Thermal / non-thermal system"] },
    hst: { img: "images/cat-sliding.webp", uk: ["Розсувна система HST / PSK", "Вихід на терасу без порогу"], en: ["HST / PSK sliding system", "Level terrace access"] },
    mesh: { acc: 1, img: "images/acc-mesh.webp", tag: { uk: "89 моделей", en: "89 models" }, uk: ["Москітні сітки", "Рамкові, роликові та плісе — захист від комах без втрати світла."], en: ["Mosquito nets", "Framed, roller and pleated — keep insects out, let light in."] },
    sill: { acc: 1, img: "images/acc-sill.webp", tag: { uk: "38 моделей", en: "38 models" }, uk: ["Підвіконня", "ПВХ, камінь, дерево — під колір ламінації вікна."], en: ["Window sills", "PVC, stone or wood — matched to your frame colour."] },
    drip: { acc: 1, img: "images/acc-drip.webp", tag: { uk: "17 моделей", en: "17 models" }, uk: ["Водозливи", "Відводять воду від фасаду і захищають монтажний шов."], en: ["Drip sills", "Channel water away and protect the installation seam."] },
    rollers: { acc: 1, img: "images/acc-rollers.webp", tag: { uk: "219 моделей", en: "219 models" }, uk: ["Рулонні ролети", "Тканинні ролети день-ніч та блекаут для спальні."], en: ["Roller blinds", "Day-night and blackout fabric rollers for bedrooms."] },
    pleated: { acc: 1, img: "images/acc-pleated.webp", tag: { uk: "78 моделей", en: "78 models" }, uk: ["Жалюзі-плісе", "Для нестандартних і мансардних вікон, керування зверху й знизу."], en: ["Pleated blinds", "For non-standard and roof windows, top-down & bottom-up."] },
    blinds: { acc: 1, img: "images/acc-blinds.webp", tag: { uk: "7 моделей", en: "7 models" }, uk: ["Жалюзі", "Горизонтальні та вертикальні — точний контроль світла."], en: ["Venetian blinds", "Horizontal and vertical — precise light control."] }
  };
  var ACC = ["mesh", "sill", "drip", "rollers", "pleated", "blinds"];

  /* =======================================================
     3. CONFIGURATOR
     ======================================================= */
  var COLORS = [
    { id: "white", g: 0, hex: "#f3f3ef", uk: "Білий", en: "White" },
    { id: "silver", g: 0, hex: "#b7bbbf", uk: "Сріблястий металік", en: "Silver metallic" },
    { id: "anth", g: 0, hex: "#383e43", uk: "Антрацит", en: "Anthracite" },
    { id: "blkbr", g: 0, hex: "#2c2522", uk: "Чорно-коричневий", en: "Black-brown" },
    { id: "goak", g: 1, hex: "#b4752e", wood: 1, uk: "Золотий дуб", en: "Golden oak" },
    { id: "walnut", g: 1, hex: "#6a3f22", wood: 1, uk: "Горіх", en: "Walnut" },
    { id: "montana", g: 1, hex: "#9b6c3f", wood: 1, uk: "Дуб Монтана", en: "Montana oak" },
    { id: "turner", g: 1, hex: "#a77c50", wood: 1, uk: "Дуб Тернер", en: "Turner oak" },
    { id: "sheff", g: 1, hex: "#8f8b84", wood: 1, uk: "Дуб Шеффілд сірий", en: "Sheffield oak grey" },
    { id: "mahog", g: 1, hex: "#5b2a1e", wood: 1, uk: "Махагоні", en: "Mahogany" },
    { id: "cherry", g: 1, hex: "#4b1e1b", wood: 1, uk: "Темна вишня", en: "Dark cherry" },
    { id: "green", g: 2, hex: "#2f4a35", uk: "Зелений лісовий", en: "Forest green" },
    { id: "blue", g: 2, hex: "#25395b", uk: "Синій морський", en: "Sea blue" }
  ];
  var cfg = { type: "2", profile: "pvc5", glass: "2", color: "white", w: 130, h: 140 };
  var cfgQty = 1;
  var PRESETS = {
    flat: { type: "2", profile: "pvc5", glass: "2", color: "white", w: 130, h: 140 },
    house: { type: "3", profile: "pvc7", glass: "2e", color: "goak", w: 210, h: 150 },
    quiet: { type: "2", profile: "pvc7", glass: "2e", color: "white", w: 140, h: 145 },
    pano: { type: "3", profile: "alu", glass: "2e", color: "anth", w: 300, h: 240 }
  };
  var LBL = {
    type: { "1": ["Вікно, 1 стулка", "Window, 1 sash"], "2": ["Вікно, 2 стулки", "Window, 2 sashes"], "3": ["Вікно, 3 стулки", "Window, 3 sashes"], door: ["Балконний блок", "Balcony unit"] },
    profile: { pvc5: ["ПВХ 5 камер", "PVC 5-chamber"], pvc7: ["ПВХ 7 камер", "PVC 7-chamber"], alu: ["Алюміній", "Aluminium"] },
    glass: { "1": ["1-камерний склопакет", "single-chamber glass"], "2": ["2-камерний склопакет", "double-chamber glass"], "2e": ["енергозберігаючий склопакет", "energy-saving glass"] }
  };
  var U = { pvc5: { "1": 1.6, "2": 1.1, "2e": 0.9 }, pvc7: { "1": 1.4, "2": 0.95, "2e": 0.75 }, alu: { "1": 1.9, "2": 1.4, "2e": 1.2 } };
  var DB = { "1": 30, "2": 34, "2e": 36 };
  function li(o) { return o[lang === "en" ? 1 : 0]; }
  function cm() { return lang === "en" ? " cm" : " см"; }
  function colorOf(id) { for (var i = 0; i < COLORS.length; i++) if (COLORS[i].id === id) return COLORS[i]; return COLORS[0]; }
  function cfgText(c) {
    return li(LBL.type[c.type]) + " · " + (c.w || 130) + "×" + (c.h || 140) + cm() + " · " + li(LBL.profile[c.profile]) + " · " + li(LBL.glass[c.glass]) + " · " + colorOf(c.color)[lang];
  }

  function windowSVG(c, small) {
    var col = colorOf(c.color), f = col.hex;
    var w = c.w || 130, h = c.h || 140;
    var s = Math.min(320 / w, 245 / h);
    var W = w * s, H = h * s, x0 = 70 + (320 - W) / 2, y0 = 272 - H;
    var ft = c.profile === "alu" ? 8 : (c.profile === "pvc7" ? 13 : 11);
    var gTop = c.glass === "2e" ? "#d3ebe2" : "#d7ecfb", gBot = c.glass === "2e" ? "#8fb8ab" : "#9cc7ea";
    var uid = small ? "s" + Math.random().toString(36).slice(2, 7) : "m";
    var secs = [], dw = Math.max(W * 0.36, 60);
    if (c.type === "door") {
      secs.push({ x: x0, y: y0, w: dw, h: H, open: 1, door: 1 });
      secs.push({ x: x0 + dw, y: y0, w: W - dw, h: H * 0.62, open: 1 });
    } else {
      var n = +c.type, sw = W / n;
      for (var i = 0; i < n; i++) secs.push({ x: x0 + i * sw, y: y0, w: sw, h: H, open: n !== 3 || i !== 1 });
    }
    var o = '<defs>' +
      '<linearGradient id="gl' + uid + '" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="' + gTop + '"/><stop offset="1" stop-color="' + gBot + '"/></linearGradient>' +
      '<linearGradient id="sh' + uid + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
      '<pattern id="wd' + uid + '" width="6" height="40" patternUnits="userSpaceOnUse"><path d="M1 0v40M4 0c1 10-1 20 0 40" stroke="#000" stroke-opacity=".13" stroke-width="1" fill="none"/></pattern></defs>';
    secs.forEach(function (q) {
      o += '<rect x="' + q.x + '" y="' + q.y + '" width="' + q.w + '" height="' + q.h + '" fill="' + f + '" stroke="rgba(0,0,0,.28)" stroke-width="1.2"/>';
      if (col.wood) o += '<rect x="' + q.x + '" y="' + q.y + '" width="' + q.w + '" height="' + q.h + '" fill="url(#wd' + uid + ')"/>';
      var gx = q.x + ft, gy = q.y + ft, gw = Math.max(q.w - ft * 2, 4), gh = Math.max(q.h - ft * 2, 4);
      if (q.open) o += '<rect x="' + (q.x + 4) + '" y="' + (q.y + 4) + '" width="' + (q.w - 8) + '" height="' + (q.h - 8) + '" fill="none" stroke="rgba(0,0,0,.22)" stroke-width="1.1"/>';
      if (q.door) {
        var mid = q.y + q.h * 0.55;
        o += '<rect x="' + gx + '" y="' + gy + '" width="' + gw + '" height="' + (mid - gy - 4) + '" fill="url(#gl' + uid + ')"/>';
        o += '<rect x="' + gx + '" y="' + (mid + 4) + '" width="' + gw + '" height="' + Math.max(q.y + q.h - ft - mid - 4, 2) + '" fill="' + f + '" stroke="rgba(0,0,0,.18)"/>';
      } else {
        o += '<rect x="' + gx + '" y="' + gy + '" width="' + gw + '" height="' + gh + '" fill="url(#gl' + uid + ')"/>';
        o += '<polygon points="' + gx + ',' + (gy + gh * .65) + ' ' + (gx + gw * .55) + ',' + gy + ' ' + (gx + gw * .85) + ',' + gy + ' ' + gx + ',' + (gy + gh * .95) + '" fill="url(#sh' + uid + ')" opacity=".6"/>';
      }
      if (q.open && !small) {
        var hx = q.x + q.w - 9, my = q.door ? q.y + q.h * .45 : q.y + q.h / 2;
        o += '<path d="M' + gx + ' ' + gy + ' L' + (gx + gw) + ' ' + (q.door ? q.y + q.h * .3 : my) + ' L' + gx + ' ' + (gy + gh) + '" fill="none" stroke="rgba(14,26,20,.35)" stroke-width="1" stroke-dasharray="5 5"/>';
        o += '<rect x="' + (hx - 3) + '" y="' + (my - 14) + '" width="6" height="28" rx="3" fill="#d9dad5" stroke="rgba(0,0,0,.3)"/>';
      }
    });
    var isDoor = c.type === "door";
    var sillX = isDoor ? x0 + dw : x0, sillW = isDoor ? W - dw : W, sillY = isDoor ? y0 + H * 0.62 : y0 + H;
    o += '<rect x="' + (sillX - 10) + '" y="' + sillY + '" width="' + (sillW + 20) + '" height="10" rx="3" fill="#ecebe6" stroke="rgba(0,0,0,.15)"/>';
    if (!small) {
      var dy = y0 + H + 34, dx = x0 - 26, dc = "rgba(255,255,255,.55)", u = cm().trim();
      o += '<g stroke="' + dc + '" stroke-width="1"><path d="M' + x0 + ' ' + dy + 'H' + (x0 + W) + 'M' + x0 + ' ' + (dy - 6) + 'v12M' + (x0 + W) + ' ' + (dy - 6) + 'v12"/>' +
        '<path d="M' + dx + ' ' + y0 + 'V' + (y0 + H) + 'M' + (dx - 6) + ' ' + y0 + 'h12M' + (dx - 6) + ' ' + (y0 + H) + 'h12"/></g>';
      o += '<rect x="' + (x0 + W / 2 - 31) + '" y="' + (dy - 11) + '" width="62" height="22" rx="11" fill="#f28c28"/>';
      o += '<text x="' + (x0 + W / 2) + '" y="' + (dy + 4.5) + '" fill="#fff" font-size="12.5" font-weight="700" text-anchor="middle" font-family="Onest, sans-serif">' + w + " " + u + "</text>";
      o += '<g transform="translate(' + dx + ' ' + (y0 + H / 2) + ') rotate(-90)"><rect x="-31" y="-11" width="62" height="22" rx="11" fill="#f28c28"/><text y="4.5" fill="#fff" font-size="12.5" font-weight="700" text-anchor="middle" font-family="Onest, sans-serif">' + h + " " + u + "</text></g>";
    }
    return o;
  }

  function setRangeFill(inp) {
    var p = (inp.value - inp.min) / (inp.max - inp.min) * 100;
    inp.style.setProperty("--p", p + "%");
  }
  function syncCfgUI() {
    $$("[data-cfg]").forEach(function (g) {
      var k = g.getAttribute("data-cfg");
      $$("button", g).forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-v") === String(cfg[k])); });
    });
    $$("[data-cfg-range]").forEach(function (r) { r.value = cfg[r.getAttribute("data-cfg-range")]; setRangeFill(r); });
  }
  function renderCfg() {
    var svg = $("[data-win]");
    if (!svg) return;
    svg.innerHTML = windowSVG(cfg);
    $("[data-cfg-summary]").textContent = cfgText(cfg);
    $("[data-cfg-colorname]").textContent = colorOf(cfg.color)[lang];
    $('[data-out="w"]').textContent = cfg.w + cm();
    $('[data-out="h"]').textContent = cfg.h + cm();
    var u = U[cfg.profile][cfg.glass], db = DB[cfg.glass] + (cfg.profile === "pvc7" ? 2 : cfg.profile === "alu" ? -1 : 0);
    $('[data-cfg-out="u"]').textContent = "U ≈ " + (lang === "en" ? String(u) : String(u).replace(".", ",")) + (lang === "en" ? " W/m²K" : " Вт/м²K");
    $('[data-cfg-out="db"]').textContent = "−" + db + " dB";
    var area = (cfg.w * cfg.h / 10000).toFixed(1);
    $('[data-cfg-out="area"]').textContent = (lang === "en" ? area + " m²" : area.replace(".", ",") + " м²");
    var heat = Math.round((2.1 - u) / 1.45 * 100), noise = Math.round((db - 26) / 14 * 100);
    var light = { "1": 92, "2": 82, "2e": 76 }[cfg.glass];
    $('[data-meter="heat"]').style.width = heat + "%";
    $('[data-meter="noise"]').style.width = noise + "%";
    $('[data-meter="light"]').style.width = light + "%";
    $("[data-cfg-qty]").textContent = cfgQty;
    $("[data-swatches]").innerHTML = [0, 1, 2].map(function (g) {
      return '<div class="swg"><span>' + T[lang].sw[g] + "</span><div>" + COLORS.filter(function (c) { return c.g === g; }).map(function (c) {
        var bg = c.wood ? "background:repeating-linear-gradient(100deg," + c.hex + " 0 5px, rgba(0,0,0,.12) 5px 6px)," + c.hex : "background:" + c.hex;
        return '<button class="sw' + (c.id === cfg.color ? " is-on" : "") + '" data-c="' + c.id + '" style="' + bg + '" title="' + c[lang] + '" aria-label="' + c[lang] + '"></button>';
      }).join("") + "</div></div>";
    }).join("");
  }
  function clearPreset() { $$("[data-preset]").forEach(function (x) { x.classList.remove("is-on"); }); }
  function initCfg() {
    if (!$("[data-win]")) return;
    $("[data-swatches]").addEventListener("click", function (e) {
      var b = e.target.closest(".sw"); if (!b) return;
      cfg.color = b.getAttribute("data-c"); clearPreset(); renderCfg();
    });
    $$("[data-cfg]").forEach(function (g) {
      g.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        cfg[g.getAttribute("data-cfg")] = b.getAttribute("data-v");
        if (cfg.type === "door" && cfg.h < 200) cfg.h = 215;
        clearPreset(); syncCfgUI(); renderCfg();
      });
    });
    $$("[data-cfg-range]").forEach(function (r) {
      setRangeFill(r);
      r.addEventListener("input", function () { cfg[r.getAttribute("data-cfg-range")] = +r.value; setRangeFill(r); clearPreset(); renderCfg(); });
    });
    $$("[data-preset]").forEach(function (b) {
      b.addEventListener("click", function () {
        var p = PRESETS[b.getAttribute("data-preset")];
        Object.keys(p).forEach(function (k) { cfg[k] = p[k]; });
        $$("[data-preset]").forEach(function (x) { x.classList.toggle("is-on", x === b); });
        syncCfgUI(); renderCfg();
      });
    });
    $$("[data-cqty]").forEach(function (b) {
      b.addEventListener("click", function () { cfgQty = Math.max(1, Math.min(30, cfgQty + +b.getAttribute("data-cqty"))); $("[data-cfg-qty]").textContent = cfgQty; });
    });
    $("[data-add-config]").addEventListener("click", function () {
      cart.push({ id: "cfg", key: "cfg-" + Date.now(), qty: cfgQty, cfg: JSON.parse(JSON.stringify(cfg)) });
      saveCart(); renderCart(); bump(); openCart();
    });
    syncCfgUI();
  }

  /* =======================================================
     4. HOW WE WORK — interactive timeline
     ======================================================= */
  var STEPS = [
    { img: "images/cat-panoramic.webp", time: { uk: "День 1 · 15 хв", en: "Day 1 · 15 min" }, ic: "i-chat",
      uk: { t: "Заявка і консультація", s: "Розрахунок за 15 хвилин", d: "Залиште номер на сайті, зателефонуйте або напишіть у Viber. Менеджер уточнить задачу, порадить профіль і склопакет та надішле попередній розрахунок.", l: ["Попередня ціна за 15 хвилин", "Підбір профілю та склопакета", "Відповіді у Viber і Telegram", "Запис на замір у зручний час"], y: "2 хвилини, щоб залишити номер" },
      en: { t: "Request & consultation", s: "A quote in 15 minutes", d: "Leave your number, call or message us on Viber. A manager clarifies the job, recommends a profile and glass unit, and sends a preliminary quote.", l: ["Preliminary price in 15 minutes", "Profile & glass recommendations", "Answers on Viber and Telegram", "Measurement booked at your convenience"], y: "2 minutes to leave your number" } },
    { img: "images/pj4-a.webp", time: { uk: "День 1–2", en: "Day 1–2" }, ic: "i-ruler",
      uk: { t: "Безкоштовний замір", s: "Інженер у день звернення", d: "Замірник приїжджає в день звернення або наступного дня — зі зразками профілів і кольорів. Враховуємо всі технічні нюанси прорізу та будівлі.", l: ["Виїзд у день звернення", "Зразки профілів і 41 колір", "Точні заміри й технічні нюанси", "Розрахунок прямо на місці"], y: "30–40 хвилин удома" },
      en: { t: "Free measurement", s: "An engineer the same day", d: "A surveyor visits the same or next day with profile and colour samples, taking every technical detail of the opening and the building into account.", l: ["Visit on the day you call", "Profile samples & 41 colours", "Precise measurements", "Quote right on the spot"], y: "30–40 minutes at home" } },
    { img: "images/blog-2.webp", time: { uk: "День 2", en: "Day 2" }, ic: "i-doc",
      uk: { t: "Кошторис і договір", s: "Ціна фіксується на папері", d: "Готуємо точний кошторис без прихованих платежів. Ви обираєте спосіб оплати — повністю, частинами від банку чи через єВідновлення — і підписуєте офіційний договір.", l: ["Точний кошторис без сюрпризів", "Оплата частинами або єВідновлення", "Фіксовані ціна і терміни", "Без передоплати за замір"], y: "Обрати зручний спосіб оплати" },
      en: { t: "Estimate & contract", s: "The price is fixed on paper", d: "We prepare an exact estimate with no hidden fees. You choose how to pay — in full, in bank instalments or via eVidnovlennia — and sign an official contract.", l: ["Exact estimate, no surprises", "Instalments or eVidnovlennia", "Fixed price and deadlines", "No prepayment for measuring"], y: "Choose how you'd like to pay" } },
    { img: "images/cat-aluminium.webp", time: { uk: "2–4 дні", en: "2–4 days" }, ic: "i-factory",
      uk: { t: "Виробництво", s: "На власних лініях", d: "Конструкції виготовляються на власному обладнанні з перевірених комплектуючих. Контроль якості — на кожному етапі, а менеджер інформує про статус замовлення.", l: ["Власні автоматизовані лінії", "Контроль якості на кожному етапі", "Перевірені комплектуючі", "Статус замовлення на кожному етапі"], y: "Нічого — просто чекайте" },
      en: { t: "Production", s: "On our own lines", d: "Your units are made on our own equipment from proven components, with quality checks at every stage — and a manager keeps you updated on the status.", l: ["Our own automated lines", "Quality checks at every stage", "Proven components", "Order status updates"], y: "Nothing — just wait" } },
    { img: "images/pj3-b.webp", time: { uk: "від 0,5 год/вікно", en: "from 30 min/window" }, ic: "i-truck",
      uk: { t: "Доставка і монтаж", s: "Акуратно і за один день", d: "Безкоштовно доставляємо по Києву, демонтуємо старі вікна та встановлюємо нові за технічними стандартами. Після робіт — прибирання.", l: ["Безкоштовна доставка по Києву", "Демонтаж старих конструкцій", "Монтаж за стандартами", "Прибирання після робіт"], y: "Звільнити доступ до вікон" },
      en: { t: "Delivery & installation", s: "Neat and in one day", d: "Free delivery across Kyiv. We remove your old windows, install the new ones to technical standards and clean up afterwards.", l: ["Free delivery in Kyiv", "Removal of old units", "Installation to standards", "Clean-up after the job"], y: "Clear access to the windows" } },
    { img: "images/blog-3.webp", time: { uk: "20 років", en: "20 years" }, ic: "i-shield",
      uk: { t: "Гарантія і сервіс", s: "Ми поруч і після монтажу", d: "20 років гарантії на вироби та монтажні роботи. Регулювання, сервісне обслуговування й огляд — достатньо надіслати фото або відео проблеми.", l: ["Гарантія на вироби і монтаж", "Регулювання та сервіс", "Звернення з фото чи відео", "Післягарантійне обслуговування"], y: "Насолоджуватися теплом і тишею" },
      en: { t: "Warranty & service", s: "Here for you after installation", d: "A 20-year warranty on products and installation. Adjustments, servicing and inspections — just send us a photo or video of the issue.", l: ["Products & installation covered", "Adjustment and servicing", "Claims via photo or video", "Post-warranty service"], y: "Enjoy the warmth and quiet" } }
  ];
  var pIdx = 0, pTimer = null, pAuto = true, pVisible = false;
  function renderProcList() {
    var list = $("[data-proc-list]"); if (!list) return;
    list.innerHTML = STEPS.map(function (s, i) {
      var c = L(s);
      return '<li><button class="pstep' + (i === pIdx ? " is-on" : i < pIdx ? " is-done" : "") + '" data-pstep="' + i + '"><span class="pstep__n">0' + (i + 1) + '</span><span><b>' + c.t + "</b><small>" + c.s + '</small></span><span class="pstep__t">' + L(s.time) + '</span><span class="pstep__bar"></span></button></li>';
    }).join("");
  }
  function renderProcPanel() {
    var panel = $("[data-proc-panel]"); if (!panel) return;
    var s = STEPS[pIdx], c = L(s), t = T[lang], last = pIdx === STEPS.length - 1;
    panel.innerHTML = '<div class="ppanel__img"><img src="' + s.img + '" alt="' + c.t + '" loading="lazy"><div class="ppanel__badge"><span><svg class="ic"><use href="#i-clock"/></svg>' + L(s.time) + '</span><span><svg class="ic"><use href="#' + s.ic + '"/></svg>' + t.step + " " + (pIdx + 1) + "/" + STEPS.length + '</span></div><span class="ppanel__big">0' + (pIdx + 1) + "</span></div>" +
      '<div class="ppanel__body"><h3>' + c.t + "</h3><p>" + c.d + '</p><ul class="ppanel__list">' + c.l.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" +
      '<div class="ppanel__foot"><p>' + t.you + ": <b>" + c.y + '</b></p><div class="ppanel__nav"><button class="icon-btn" data-pgo="-1" aria-label="Prev"><svg class="ic" style="transform:scaleX(-1)"><use href="#i-arrow"/></svg></button><button class="btn btn--' + (last ? "orange" : "dark") + ' btn--sm" data-pgo="1"><span>' + (last ? t.book : t.next) + '</span><svg class="ic"><use href="#i-arrow"/></svg></button></div></div></div>';
  }
  function scheduleProc() {
    clearTimeout(pTimer);
    var proc = $("[data-proc]"); if (!proc) return;
    proc.classList.toggle("is-paused", !pAuto || !pVisible);
    if (!pAuto || !pVisible || reduceMotion) return;
    pTimer = setTimeout(function () { setStep(pIdx + 1); }, 6000);
  }
  function setStep(i, user) {
    pIdx = (i + STEPS.length) % STEPS.length;
    if (user) pAuto = false;
    renderProcList(); renderProcPanel(); scheduleProc();
  }
  function initProc() {
    var proc = $("[data-proc]"); if (!proc) return;
    proc.addEventListener("click", function (e) {
      var b = e.target.closest("[data-pstep]");
      if (b) { setStep(+b.getAttribute("data-pstep"), true); return; }
      var g = e.target.closest("[data-pgo]");
      if (g) {
        if (pIdx === STEPS.length - 1 && +g.getAttribute("data-pgo") === 1) { openModal(); return; }
        setStep(pIdx + +g.getAttribute("data-pgo"), true);
      }
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { pVisible = es[0].isIntersecting; scheduleProc(); }, { threshold: 0.35 }).observe(proc);
    }
  }

  /* =======================================================
     5. PROJECTS — case viewer + lightbox
     ======================================================= */
  var PROJECTS = [
    { imgs: ["pj8-a"], r: 5.0, v: 13, date: "11.12.2024",
      uk: { t: "Остіклення балкону «вікна до полу»", loc: "Київ", d: "Спеціаліст приїхав у день звернення для точних замірів. Балкон отримав панорамне скління від підлоги до стелі — і нову кімнату з видом на місто.", inst: "1,5 години", type: "Виготовлення, доставка та встановлення", term: "2 дні", f: "Спеціальне напівпровідникове скло" },
      en: { t: "Floor-to-ceiling balcony glazing", loc: "Kyiv", d: "Our specialist came the day we were called for precise measurements. The balcony got floor-to-ceiling glazing — and a new room with a city view.", inst: "1.5 hours", type: "Manufacturing, delivery & installation", term: "2 days", f: "Special semi-conductive glass" } },
    { imgs: ["pj1-a", "pj1-b", "pj1-c", "pj1-d"], r: 4.9, v: 13, date: "11.01.2025",
      uk: { t: "Металопластикові вікна до підлоги та швидкий монтаж", loc: "Київ, вул. Татарська", d: "Встановили вікна до підлоги та балконний блок з видом на місто у найкоротші терміни. Спеціаліст приїхав у день звернення, а монтаж зайняв півтори години.", inst: "1,5 години", type: "Виготовлення, доставка та встановлення", term: "2 дні", f: "Великі вікна до підлоги + напівпрозоре скло" },
      en: { t: "Floor-to-ceiling metal-plastic windows, fast install", loc: "Kyiv, Tatarska St.", d: "Floor-to-ceiling windows and a balcony unit with a city view, delivered on the tightest deadline. Our specialist came the day we were called; installation took an hour and a half.", inst: "1.5 hours", type: "Manufacturing, delivery & installation", term: "2 days", f: "Large floor-length windows + semi-transparent glass" } },
    { imgs: ["pj2-a", "pj2-b"], r: 5.0, v: 13, date: "09.01.2025",
      uk: { t: "Вікна для промислового об'єкту", loc: "Нові Петрівці, Київська обл.", d: "Реалізували скління виробничого цеху з урахуванням специфічних потреб замовника: велика нестандартна конструкція та монтаж на висоті.", inst: "1,5 години", type: "Виготовлення, доставка та встановлення", term: "2 дні", f: "Широке й високе нестандартне вікно на 16 секцій" },
      en: { t: "Windows for an industrial site", loc: "Novi Petrivtsi, Kyiv region", d: "Glazing for a production building tailored to the client's specific needs: a large non-standard unit installed at height.", inst: "1.5 hours", type: "Manufacturing, delivery & installation", term: "2 days", f: "Wide, tall non-standard window with 16 sections" } },
    { imgs: ["pj6-a", "pj6-b", "pj6-c", "pj6-d"], r: 5.0, v: 10, date: "02.01.2025",
      uk: { t: "Заміна вікон і дверей по всій будівлі", loc: "Київ, приватний будинок", d: "Замінили вхідні двері та вікна в усьому будинку — сучасний вигляд фасаду й енергоефективність для кожного поверху, включно з високим арочним склінням.", inst: "5 годин", type: "Виготовлення, доставка та встановлення", term: "2 дні", f: "Широка нестандартна дверна конструкція на 4 секції" },
      en: { t: "Windows & doors replaced across a whole building", loc: "Kyiv, private house", d: "We replaced the entrance doors and windows throughout the house — a modern facade and energy efficiency on every floor, including tall arched glazing.", inst: "5 hours", type: "Manufacturing, delivery & installation", term: "2 days", f: "Wide non-standard 4-section door unit" } },
    { imgs: ["pj7-a", "pj7-b", "pj7-c", "pj7-d"], r: 4.9, v: 10, date: "12.12.2024",
      uk: { t: "Швидка заміна вікон у Києві", loc: "Київ, вул. Бережанська, 24", d: "Встановили чотирисекційне вікно швидко та якісно, з урахуванням усіх побажань клієнта. Замір — у день звернення.", inst: "1,5 години", type: "Виготовлення, доставка та встановлення", term: "2 дні", f: "Широке нестандартне вікно на 4 секції" },
      en: { t: "Fast window replacement in Kyiv", loc: "Kyiv, 24 Berezhanska St.", d: "A four-section window installed quickly and neatly, exactly as the client wanted. Measured on the day of the call.", inst: "1.5 hours", type: "Manufacturing, delivery & installation", term: "2 days", f: "Wide non-standard 4-section window" } },
    { imgs: ["pj5-a", "pj5-b"], r: 5.0, v: 11, date: "06.01.2025",
      uk: { t: "Балконний блок і вікно в короткі терміни", loc: "Київ, вул. Вінстона Черчилля", d: "Встановили балконний блок і вікно у максимально короткі терміни, включно з демонтажем старих конструкцій.", inst: "2 години", type: "Виготовлення, встановлення + демонтаж старих", term: "3 дні", f: "Балконний блок і вікно за один виїзд" },
      en: { t: "Balcony unit and window on a tight deadline", loc: "Kyiv, Winston Churchill St.", d: "A balcony unit and window installed on the shortest possible deadline, including removal of the old frames.", inst: "2 hours", type: "Manufacturing, installation + removal", term: "3 days", f: "Balcony unit and window in one visit" } },
    { imgs: ["pj3-a", "pj3-b", "pj3-d", "pj3-c"], r: 5.0, v: 12, date: "08.01.2025",
      uk: { t: "Монтаж вікон швидко по всьому Києву", loc: "Київ, Харківське шосе", d: "Доставка та монтаж вікон у будь-якому районі Києва — швидко, якісно й комфортно для кожного клієнта.", inst: "0,5 год / вікно", type: "Виготовлення, доставка та встановлення", term: "у середньому 2 дні", f: "Доставка та монтаж по всьому Києву" },
      en: { t: "Fast window installation anywhere in Kyiv", loc: "Kyiv, Kharkivske Hwy", d: "Window delivery and installation in any district of Kyiv — fast, high-quality and hassle-free for every client.", inst: "30 min / window", type: "Manufacturing, delivery & installation", term: "2 days on average", f: "Delivery & installation across Kyiv" } },
    { imgs: ["pj4-a", "pj4-b", "pj4-c"], r: 5.0, v: 9, date: "08.01.2025",
      uk: { t: "Термінова заміна вікна в Києві", loc: "Київ", d: "Клієнту потрібно було якомога швидше — виготовили, демонтували старе вікно й встановили нове з акуратними відкосами.", inst: "1,5 години", type: "Виготовлення, демонтаж і встановлення", term: "2 дні", f: "Виконати якомога швидше" },
      en: { t: "Urgent window replacement in Kyiv", loc: "Kyiv", d: "The client needed it as fast as possible — we manufactured the unit, removed the old window and fitted the new one with neat reveals.", inst: "1.5 hours", type: "Manufacturing, removal & installation", term: "2 days", f: "As fast as possible" } },
    { imgs: ["pj9-a"], r: 4.7, v: 17, date: "18.06.2024",
      uk: { t: "Котедж під Києвом", loc: "Київська область", d: "Господарі зателефонували — і спеціаліст приїхав того ж дня для замірів. Панорамне скління фасаду виготовили та встановили за 4 дні.", inst: "3 години", type: "Виготовлення та встановлення", term: "4 дні", f: "Панорамне скління фасаду" },
      en: { t: "Country house near Kyiv", loc: "Kyiv region", d: "The owners called and our specialist came the same day to measure. Panoramic facade glazing was made and installed in 4 days.", inst: "3 hours", type: "Manufacturing & installation", term: "4 days", f: "Panoramic facade glazing" } }
  ];
  var cIdx = 0, cImg = 0;
  function stars(n) { var s = ""; for (var i = 0; i < 5; i++) s += "<svg" + (i >= Math.round(n) ? ' style="opacity:.3"' : "") + '><use href="#i-star"/></svg>'; return '<span class="stars">' + s + "</span>"; }
  function num1(x) { return lang === "en" ? x.toFixed(1) : x.toFixed(1).replace(".", ","); }
  function renderCase() {
    var box = $("[data-case]"); if (!box) return;
    var p = PROJECTS[cIdx], c = L(p), t = T[lang];
    box.innerHTML = '<div class="case__gal"><img class="case__main" src="images/' + p.imgs[cImg] + '.webp" alt="' + c.t + '">' +
      '<div class="case__top"><span class="case__cnt">' + (cImg + 1) + " / " + p.imgs.length + " " + t.photos + '</span><button class="case__zoom" data-lb aria-label="Fullscreen"><svg class="ic"><use href="#i-expand"/></svg></button></div>' +
      (p.imgs.length > 1 ? '<div class="case__thumbs">' + p.imgs.map(function (im, i) { return '<button class="' + (i === cImg ? "is-on" : "") + '" data-cimg="' + i + '" aria-label="Photo ' + (i + 1) + '"><img src="images/' + im + '.webp" alt="" loading="lazy"></button>'; }).join("") + "</div>" : "") + "</div>" +
      '<div class="case__info"><div class="case__meta">' + stars(p.r) + "<b>" + num1(p.r) + "/5</b><span>· " + p.v + " " + t.votes + "</span><span>· " + p.date + "</span></div>" +
      "<h3>" + c.t + '</h3><span class="case__loc"><svg class="ic"><use href="#i-pin"/></svg>' + c.loc + "</span><p>" + c.d + "</p>" +
      '<dl class="case__specs"><div><dt><svg class="ic"><use href="#i-clock"/></svg>' + t.inst + "</dt><dd>" + c.inst + '</dd></div><div><dt><svg class="ic"><use href="#i-cal"/></svg>' + t.term + "</dt><dd>" + c.term + '</dd></div><div class="wide"><dt><svg class="ic"><use href="#i-tool"/></svg>' + t.type + "</dt><dd>" + c.type + '</dd></div><div class="wide"><dt><svg class="ic"><use href="#i-star"/></svg>' + t.feat + "</dt><dd>" + c.f + "</dd></div></dl>" +
      '<div class="case__foot"><button class="icon-btn" data-cgo="-1" aria-label="Prev"><svg class="ic" style="transform:scaleX(-1)"><use href="#i-arrow"/></svg></button><button class="btn btn--orange" data-open-modal><span>' + t.want + '</span><svg class="ic"><use href="#i-arrow"/></svg></button><button class="icon-btn" data-cgo="1" aria-label="Next"><svg class="ic"><use href="#i-arrow"/></svg></button></div></div>';
    $("[data-case-strip]").innerHTML = PROJECTS.map(function (q, i) {
      var cc = L(q);
      return '<button class="cs' + (i === cIdx ? " is-on" : "") + '" data-case-i="' + i + '" role="tab" aria-selected="' + (i === cIdx) + '"><img src="images/' + q.imgs[0] + '.webp" alt="" loading="lazy"><span><b>' + cc.t + "</b><small>" + cc.inst + " · " + cc.term + "</small></span></button>";
    }).join("");
  }
  function setCase(i, scroll) {
    cIdx = (i + PROJECTS.length) % PROJECTS.length; cImg = 0; renderCase();
    if (scroll) { var b = $('[data-case-i="' + cIdx + '"]'); if (b) b.parentNode.scrollTo({ left: b.offsetLeft - b.parentNode.offsetLeft - 10, behavior: "smooth" }); }
  }
  function initCase() {
    var sec = $("#projects"); if (!sec) return;
    sec.addEventListener("click", function (e) {
      var a = e.target.closest("[data-case-i]"); if (a) { setCase(+a.getAttribute("data-case-i")); return; }
      var g = e.target.closest("[data-cgo]"); if (g) { setCase(cIdx + +g.getAttribute("data-cgo"), true); return; }
      var im = e.target.closest("[data-cimg]"); if (im) { cImg = +im.getAttribute("data-cimg"); renderCase(); return; }
      if (e.target.closest("[data-lb]") || e.target.closest(".case__main")) openLb();
    });
  }
  var lb = document.createElement("div");
  lb.className = "lightbox"; lb.setAttribute("aria-hidden", "true"); lb.setAttribute("role", "dialog");
  lb.innerHTML = '<img alt=""><button class="icon-btn lb-x" data-lbx aria-label="Close"><svg class="ic"><use href="#i-close"/></svg></button><button class="icon-btn lb-p" data-lbg="-1" aria-label="Prev"><svg class="ic" style="transform:scaleX(-1)"><use href="#i-arrow"/></svg></button><button class="icon-btn lb-n" data-lbg="1" aria-label="Next"><svg class="ic"><use href="#i-arrow"/></svg></button><p class="lb-cap"></p>';
  document.body.appendChild(lb);
  function drawLb() {
    var p = PROJECTS[cIdx];
    $("img", lb).src = "images/" + p.imgs[cImg] + ".webp";
    $(".lb-cap", lb).textContent = L(p).t + " · " + (cImg + 1) + "/" + p.imgs.length;
  }
  function openLb() { drawLb(); lb.classList.add("is-open"); lb.setAttribute("aria-hidden", "false"); }
  function closeLb() { lb.classList.remove("is-open"); lb.setAttribute("aria-hidden", "true"); renderCase(); }
  lb.addEventListener("click", function (e) {
    var g = e.target.closest("[data-lbg]");
    if (g) { var n = PROJECTS[cIdx].imgs.length; cImg = (cImg + +g.getAttribute("data-lbg") + n) % n; drawLb(); return; }
    if (e.target.closest("[data-lbx]") || e.target === lb) closeLb();
  });

  /* =======================================================
     6. PAYMENT & SUPPORT — tabs + calculator
     ======================================================= */
  var FIN = [
    { logo: "m", bg: "#111", ibg: "#000", img: "images/pay-mono.webp", months: [3, 6, 10, 15, 25],
      uk: { t: "Покупка частинами", s: "monobank", d: "Оформлення прямо в застосунку monobank за кілька хвилин — без довідок і походів до банку. Ціна вікон не змінюється.", st: ["Замір і точний кошторис", "Оформлення в застосунку за кілька хвилин", "Підтвердження та запуск виробництва", "Щомісячні платежі з картки"], docs: ["Застосунок monobank", "Номер телефону"] },
      en: { t: "Purchase in parts", s: "monobank", d: "Set it up right in the monobank app in minutes — no paperwork or bank visits. The price of your windows stays the same.", st: ["Measurement and exact estimate", "Apply in the app in minutes", "Confirmation and production start", "Monthly payments from your card"], docs: ["monobank app", "Phone number"] } },
    { logo: "П", bg: "#3d8b2f", ibg: "#f3f3f3", img: "images/pay-privat.webp", months: [3, 6, 10, 12, 24],
      uk: { t: "Оплата частинами", s: "ПриватБанк", d: "«Оплата частинами» або «Миттєва розстрочка» — оберіть варіант, який підходить саме вам. Повний розрахунок платежів отримаєте ще до підписання.", st: ["Погоджуємо конструкцію і вартість", "Обираєте програму ПриватБанку", "Підтверджуєте заявку в Приват24", "Монтаж — платите поступово"], docs: ["Паспорт", "ІПН", "Приват24"] },
      en: { t: "Pay in instalments", s: "PrivatBank", d: "“Pay in parts” or “Instant instalments” — choose what suits you. You'll see the full payment schedule before signing anything.", st: ["We agree the design and price", "You choose a PrivatBank plan", "Confirm in Privat24", "Installation — you pay over time"], docs: ["Passport", "Tax ID", "Privat24"] } },
    { logo: "є", bg: "#2a5bd7", cover: 1, img: "images/pay-evidnovlennia.webp", gov: 1,
      uk: { t: "єВідновлення", s: "Державна програма", d: "Якщо ваше житло пошкоджене і ви отримали компенсацію за програмою єВідновлення, її можна використати для заміни вікон і дверей у WiknaEuro.", st: ["Отримайте компенсацію за програмою", "Залиште заявку — проконсультуємо", "Замір і підбір енергоефективного рішення", "Виготовлення та монтаж під ключ"], docs: ["Дія", "Сертифікат єВідновлення", "Документи на житло"] },
      en: { t: "eVidnovlennia", s: "State programme", d: "If your home was damaged and you received compensation under the eVidnovlennia programme, you can use it to replace windows and doors with WiknaEuro.", st: ["Receive compensation under the programme", "Send a request — we'll advise you", "Measurement and energy-efficient options", "Turnkey manufacturing & installation"], docs: ["Diia app", "eVidnovlennia certificate", "Property documents"] } }
  ];
  var fIdx = 0, calcM = 10, calcSum = 40000;
  function money(n) {
    var s = String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, lang === "en" ? "," : " ");
    return s + " ₴";
  }
  function renderFin() {
    var tabs = $("[data-fin-tabs]"); if (!tabs) return;
    var t = T[lang];
    tabs.innerHTML = FIN.map(function (f, i) {
      var c = L(f);
      return '<button class="ftab' + (i === fIdx ? " is-on" : "") + '" data-ftab="' + i + '" role="tab" aria-selected="' + (i === fIdx) + '"><span class="ftab__logo" style="background:' + f.bg + '">' + f.logo + "</span><span><b>" + c.t + "</b><small>" + c.s + "</small></span></button>";
    }).join("");
    var f = FIN[fIdx], c = L(f);
    $("[data-fin-panel]").innerHTML = '<div class="fpanel"><div class="fpanel__img' + (f.cover ? " fpanel__img--cover" : "") + '" style="background:' + (f.ibg || "var(--soft)") + '"><img src="' + f.img + '" alt="' + c.t + '" loading="lazy"></div><div class="fpanel__body"><h3>' + c.t + "</h3><p>" + c.d + '</p><ol class="fsteps">' + c.st.map(function (x) { return "<li>" + x + "</li>"; }).join("") + '</ol><p class="fdocs__lbl">' + t.docs + '</p><div class="fdocs">' + c.docs.map(function (x) { return "<span>" + x + "</span>"; }).join("") + '</div><button class="link" data-open-modal><span>' + t.fin + '</span><svg class="ic"><use href="#i-arrow"/></svg></button></div></div>';
    if (f.months && f.months.indexOf(calcM) < 0) calcM = f.months[2];
    renderCalc();
  }
  function renderCalc() {
    var calc = $("[data-calc]"); if (!calc) return;
    var f = FIN[fIdx], t = T[lang], months = f.months || [3, 6, 10, 12, 24];
    calc.classList.toggle("is-gov", !!f.gov);
    $("[data-calc-months]").innerHTML = months.map(function (m) { return '<button class="' + (m === calcM ? "is-on" : "") + '" data-cm="' + m + '">' + m + "</button>"; }).join("");
    $('[data-calc-out="sum"]').textContent = money(calcSum);
    if (f.gov) {
      $('[data-calc-out="pay"]').textContent = "0 ₴";
      $('[data-calc-out="note"]').textContent = t.gov;
    } else {
      $('[data-calc-out="pay"]').textContent = money(calcSum / calcM);
      $('[data-calc-out="note"]').textContent = t.payN(calcM, money(calcSum / calcM)) + " · " + L(f).s;
    }
  }
  function initFin() {
    var sec = $("#finance"); if (!sec || !$("[data-fin-tabs]")) return;
    sec.addEventListener("click", function (e) {
      var b = e.target.closest("[data-ftab]"); if (b) { fIdx = +b.getAttribute("data-ftab"); renderFin(); return; }
      var m = e.target.closest("[data-cm]"); if (m) { calcM = +m.getAttribute("data-cm"); renderCalc(); }
    });
    var r = $("[data-calc-sum]");
    setRangeFill(r);
    r.addEventListener("input", function () { calcSum = +r.value; setRangeFill(r); renderCalc(); });
  }

  /* V2: three payment option cards */
  function renderFinCards() {
    var box = $("[data-fin-cards]"); if (!box) return;
    var t = T[lang];
    box.innerHTML = FIN.map(function (f) {
      var c = L(f);
      return '<article class="fcard"><div class="fcard__img" style="background:' + (f.ibg || "#1d2552") + '"><img src="' + f.img + '" alt="' + c.t + '" loading="lazy"></div>' +
        '<div class="fcard__body"><div class="fcard__top"><span class="fcard__logo" style="background:' + f.bg + '">' + f.logo + "</span><small>" + c.s + "</small></div><h3>" + c.t + "</h3><p>" + c.d + "</p>" +
        '<p class="fdocs__lbl">' + t.docs + '</p><div class="fdocs">' + c.docs.map(function (x) { return "<span>" + x + "</span>"; }).join("") + "</div>" +
        '<button class="btn btn--ink btn--block" data-open-modal><span>' + t.fin + '</span><svg class="ic"><use href="#i-arrow"/></svg></button></div></article>';
    }).join("");
  }

  /* =======================================================
     7. COMPLETE THE SET — hotspots + bundle builder
     ======================================================= */
  var kitSel = {};
  function renderKit() {
    var list = $("[data-kit-list]"); if (!list) return;
    var t = T[lang], n = 0;
    list.innerHTML = ACC.map(function (id) {
      var p = P[id], on = !!kitSel[id], inc = inCart(id);
      if (on) n++;
      return '<li class="kitem' + (on ? " is-on" : "") + (inc && !on ? " is-cart" : "") + '" data-kit="' + id + '" role="checkbox" aria-checked="' + on + '" tabindex="0"><img src="' + p.img + '" alt="" loading="lazy"><div><b>' + p[lang][0] + "</b><small>" + (inc && !on ? '<span class="kitem__in">✓ ' + t.inCart + "</span> · " : "") + p.tag[lang] + '</small></div><span class="tgl"><svg class="ic"><use href="#i-check"/></svg></span></li>';
    }).join("");
    $("[data-kit-count]").textContent = n;
    $("[data-kit-btn]").textContent = t.kitBtn(n);
    $("[data-kit-add]").disabled = !n;
    $$("[data-hs]").forEach(function (h) { var id = h.getAttribute("data-hs"); h.classList.toggle("is-in", !!kitSel[id] || inCart(id)); });
    var card = $("[data-hs-card]");
    if (card && !card.hidden && card.getAttribute("data-for")) fillHsCard(card.getAttribute("data-for"));
  }
  function toggleKit(id) {
    if (kitSel[id]) delete kitSel[id]; else kitSel[id] = 1;
    renderKit();
    var row = $('[data-kit="' + id + '"]'); if (row) row.classList.add("is-flash");
    var c = $("[data-kit-count]"); c.style.transform = "scale(1.3)"; setTimeout(function () { c.style.transform = ""; }, 250);
  }
  function fillHsCard(id) {
    var card = $("[data-hs-card]"), p = P[id], on = !!kitSel[id], t = T[lang];
    card.setAttribute("data-for", id);
    card.innerHTML = '<img src="' + p.img + '" alt=""><div><small>' + p.tag[lang] + "</small><b>" + p[lang][0] + "</b><p>" + p[lang][1] + '</p><button class="' + (on ? "is-in" : "") + '" data-hs-toggle="' + id + '"><svg class="ic"><use href="#' + (on ? "i-check" : "i-plus") + '"/></svg>' + (on ? t.inKitOn : t.inKit) + "</button></div>";
  }
  function initKit() {
    var scene = $("[data-scene]"); if (!scene) return;
    var card = $("[data-hs-card]");
    scene.addEventListener("click", function (e) {
      var tg = e.target.closest("[data-hs-toggle]");
      if (tg) { toggleKit(tg.getAttribute("data-hs-toggle")); return; }
      var h = e.target.closest("[data-hs]");
      if (!h) { if (!e.target.closest("[data-hs-card]")) { card.hidden = true; $$("[data-hs]").forEach(function (x) { x.classList.remove("is-on"); }); } return; }
      var id = h.getAttribute("data-hs");
      if (!card.hidden && card.getAttribute("data-for") === id) { card.hidden = true; h.classList.remove("is-on"); return; }
      $$("[data-hs]").forEach(function (x) { x.classList.toggle("is-on", x === h); });
      fillHsCard(id); card.hidden = false;
      var sw = scene.clientWidth, sh = scene.clientHeight, cw = card.offsetWidth, ch = card.offsetHeight;
      var x = h.offsetLeft + 30, y = h.offsetTop - 40;
      if (x + cw > sw - 12) x = h.offsetLeft - 30 - cw;
      if (x < 12) x = Math.max(12, (sw - cw) / 2);
      y = Math.max(12, Math.min(y, sh - ch - 12));
      card.style.left = x + "px"; card.style.top = y + "px";
    });
    var list = $("[data-kit-list]");
    list.addEventListener("click", function (e) { var r = e.target.closest("[data-kit]"); if (r) toggleKit(r.getAttribute("data-kit")); });
    list.addEventListener("keydown", function (e) { if ((e.key === " " || e.key === "Enter") && e.target.matches("[data-kit]")) { e.preventDefault(); toggleKit(e.target.getAttribute("data-kit")); } });
    $("[data-kit-add]").addEventListener("click", function () {
      Object.keys(kitSel).forEach(function (id) { addItem(id, true); });
      kitSel = {}; card.hidden = true;
      saveCart(); renderCart(); renderKit(); bump(); openCart();
    });
  }

  /* =======================================================
     8. REVIEWS (sample reviews — replace with real ones)
     ======================================================= */
  var REVIEWS = [
    { av: 1, img: "pj1-a", date: "14.01.2025", uk: { n: "Олена Коваленко", c: "Київ, Шевченківський р-н", w: "Вікна до підлоги + балконний блок", q: "Замір зробили в день дзвінка, а через два дні вже стояли нові вікна до підлоги. Монтажники все зробили за півтори години й прибрали за собою. Тепер у кімнаті тихо, хоча вікна виходять на вулицю." }, en: { n: "Olena Kovalenko", c: "Kyiv, Shevchenkivskyi", w: "Floor-to-ceiling windows + balcony unit", q: "They measured on the day I called, and two days later the new floor-to-ceiling windows were in. The installers finished in an hour and a half and cleaned up after themselves. The room is quiet now even facing the street." } },
    { av: 2, img: "pj5-a", date: "09.01.2025", uk: { n: "Андрій Мельник", c: "Київ, Дніпровський р-н", w: "Балконний блок і вікно", q: "Потрібно було терміново замінити старий балконний блок. Оформили покупку частинами в monobank прямо під час заміру — без жодних довідок. Через три дні все було готово." }, en: { n: "Andrii Melnyk", c: "Kyiv, Dniprovskyi", w: "Balcony unit and window", q: "We needed to replace an old balcony unit urgently. We set up monobank instalments right during the measurement — no paperwork at all. Three days later it was done." } },
    { av: 4, img: "pj2-a", date: "15.01.2025", uk: { n: "Сергій Бондар", c: "Нові Петрівці", w: "Вікно на 16 секцій для цеху", q: "Нестандартне вікно на 16 секцій для виробничого приміщення — інші компанії називали терміни в кілька тижнів. Тут виготовили за два дні й акуратно змонтували на висоті. Рекомендую для комерційних об'єктів." }, en: { n: "Serhii Bondar", c: "Novi Petrivtsi", w: "16-section window for a workshop", q: "A non-standard 16-section window for our production building — other companies quoted several weeks. WiknaEuro made it in two days and installed it neatly at height. Recommended for commercial sites." } },
    { av: 5, img: "pj8-a", date: "17.12.2024", uk: { n: "Наталія Савчук", c: "Київ, Печерський р-н", w: "Остіклення балкону до підлоги", q: "Мріяла про балкон з панорамою — тепер це моя улюблена кімната. Порадили спеціальне скло, щоб улітку не було спекотно. Все чітко за договором, без доплат." }, en: { n: "Nataliia Savchuk", c: "Kyiv, Pecherskyi", w: "Floor-to-ceiling balcony glazing", q: "I dreamed of a balcony with a view — now it's my favourite room. They recommended special glass so it doesn't overheat in summer. Everything exactly as per contract, no extra charges." } },
    { av: 6, img: "pj6-a", date: "08.01.2025", uk: { n: "Олександр Дяченко", c: "Київ, приватний будинок", w: "Заміна вікон і дверей у будинку", q: "Міняли всі вікна і вхідні двері в будинку, включно з високим арочним вікном. Бригада відпрацювала за один день. Взимку вже відчули різницю в рахунках за опалення." }, en: { n: "Oleksandr Diachenko", c: "Kyiv, private house", w: "Windows & doors across the house", q: "We replaced every window and the entrance doors, including a tall arched window. The crew did it all in one day. This winter we've already noticed lower heating bills." } },
    { av: 7, img: "pj7-a", date: "16.12.2024", uk: { n: "Марина Литвин", c: "Київ, вул. Бережанська", w: "Вікно на 4 секції", q: "Широке вікно на 4 секції в старій квартирі — думала, буде складно. Замірник приїхав того ж дня, допоміг обрати фурнітуру з мікропровітрюванням. Дуже задоволена результатом." }, en: { n: "Maryna Lytvyn", c: "Kyiv, Berezhanska St.", w: "4-section window", q: "A wide 4-section window in an old flat — I thought it would be tricky. The surveyor came the same day and helped choose hardware with micro-ventilation. Really happy with the result." } },
    { av: 8, img: "pj3-a", date: "10.01.2025", uk: { n: "Віктор Руденко", c: "Київ, Харківське шосе", w: "Заміна 3 вікон у квартирі", q: "Три вікна поміняли швидше, ніж я очікував — по пів години на вікно. Відкоси акуратні, сміття забрали. Ціна від виробника справді нижча, ніж у дилерів." }, en: { n: "Viktor Rudenko", c: "Kyiv, Kharkivske Hwy", w: "3 windows replaced in a flat", q: "Three windows replaced faster than I expected — half an hour per window. Neat reveals, rubbish taken away. The factory price really is lower than dealers'." } },
    { av: 3, img: "pj9-a", date: "24.06.2024", uk: { n: "Ірина Степаненко", c: "Київська область", w: "Панорамне скління котеджу", q: "Робили панорамні вікна в котеджі під Києвом. Допомогли підібрати колір профілю під фасад, привезли й встановили за 4 дні. Окреме дякую за терпіння до всіх моїх питань!" }, en: { n: "Iryna Stepanenko", c: "Kyiv region", w: "Panoramic cottage glazing", q: "They made panoramic windows for our cottage outside Kyiv, helped match the frame colour to the facade, and delivered and installed everything in 4 days. Special thanks for their patience with all my questions!" } }
  ];
  function renderReviews() {
    var rail = $("[data-rv-rail]"); if (!rail) return;
    var t = T[lang];
    rail.innerHTML = REVIEWS.map(function (r) {
      var c = L(r);
      return '<article class="rcard"><div class="rcard__img"><img src="images/' + r.img + '.webp" alt="' + c.w + '" loading="lazy" draggable="false"><div class="rcard__work"><span><svg class="ic"><use href="#i-check"/></svg>' + t.done + "</span><em>" + r.date + "</em></div></div>" +
        '<div class="rcard__body"><div class="rcard__who"><span class="rcard__av"><img src="images/av-' + r.av + '.webp" alt="' + c.n + '" loading="lazy" draggable="false"><svg class="ic"><use href="#i-badge"/></svg></span><div><b>' + c.n + '</b><small><svg class="ic"><use href="#i-pin"/></svg>' + c.c + "</small></div></div>" +
        '<div class="rcard__stars">' + stars(5) + "<b>5.0</b></div>" +
        '<p class="rcard__q"><svg class="ic"><use href="#i-quote"/></svg>' + c.q + "</p>" +
        '<div class="rcard__foot"><span>' + t.verified + "</span><b>" + c.w + "</b></div></div></article>";
    }).join("");
    rvProgress();
  }
  function rvProgress() {
    var rail = $("[data-rv-rail]"), bar = $("[data-rv-progress]"); if (!rail || !bar) return;
    var max = rail.scrollWidth - rail.clientWidth, vis = rail.clientWidth / rail.scrollWidth;
    bar.style.width = (vis * 100) + "%";
    bar.style.transform = "translateX(" + (max > 0 ? rail.scrollLeft / max * (1 / vis - 1) * 100 : 0) + "%)";
  }
  function initReviews() {
    var rail = $("[data-rv-rail]"); if (!rail) return;
    rail.addEventListener("scroll", rvProgress, { passive: true });
    window.addEventListener("resize", rvProgress);
    $$("[data-rv]").forEach(function (b) { b.addEventListener("click", function () { rail.scrollBy({ left: +b.getAttribute("data-rv") * 410, behavior: "smooth" }); }); });
    var down = false, sx = 0, sl = 0;
    rail.addEventListener("mousedown", function (e) { down = true; sx = e.pageX; sl = rail.scrollLeft; });
    window.addEventListener("mousemove", function (e) { if (!down) return; var d = e.pageX - sx; if (Math.abs(d) > 4) rail.classList.add("is-drag"); rail.scrollLeft = sl - d; });
    window.addEventListener("mouseup", function () { if (!down) return; down = false; rail.classList.remove("is-drag"); });
  }

  /* =======================================================
     9. FAQ — categories + search
     ======================================================= */
  var FAQC = [{ id: "all" }, { id: "price", uk: "Ціни та оплата", en: "Prices & payment" }, { id: "time", uk: "Терміни", en: "Timing" }, { id: "warr", uk: "Гарантія", en: "Warranty" }, { id: "inst", uk: "Замір і монтаж", en: "Measuring & install" }];
  var FAQ = [
    { c: "price", uk: { q: "Скільки коштує виготовлення металопластикових вікон?", a: "Ціна залежить від профілю, склопакета, розмірів конструкції, фурнітури та додаткових опцій. Точну вартість визначаємо після безкоштовного заміру, а попередній розрахунок надішлемо за 15 хвилин." }, en: { q: "How much do metal-plastic windows cost?", a: "The price depends on the profile, glass unit, size, hardware and extras. We confirm the exact cost after a free measurement — a preliminary quote arrives within 15 minutes." } },
    { c: "price", uk: { q: "Як купити вікна в розстрочку?", a: "Доступні «Покупка частинами» від monobank, «Оплата частинами» та «Миттєва розстрочка» від ПриватБанку. Зазвичай знадобляться:", l: ["документ, що посвідчує особу", "ІПН", "номер телефону для підтвердження", "банківський застосунок або картка"] }, en: { q: "How can I buy windows in instalments?", a: "You can use monobank “Purchase in parts”, or PrivatBank “Pay in parts” and “Instant instalments”. You'll usually need:", l: ["an ID document", "tax ID number", "a phone number for confirmation", "a banking app or card"] } },
    { c: "price", uk: { q: "Чи можна замінити вікна за програмою єВідновлення?", a: "Так. Якщо ви отримали компенсацію за програмою єВідновлення, її можна використати для заміни вікон і дверей. Ми проконсультуємо, зробимо замір, виготовимо й змонтуємо конструкції." }, en: { q: "Can I replace windows through eVidnovlennia?", a: "Yes. If you received compensation under eVidnovlennia, you can use it to replace windows and doors. We'll advise you, measure, manufacture and install everything." } },
    { c: "price", uk: { q: "Які способи оплати доступні?", a: "Оплата при отриманні (якщо доступно для замовлення), безготівкова оплата за рахунком для фізичних і юридичних осіб, онлайн-оплата, а також оплата частинами та єВідновлення." }, en: { q: "Which payment methods are available?", a: "Payment on delivery (where available), bank transfer for individuals and companies, online payment, plus instalments and eVidnovlennia." } },
    { c: "time", uk: { q: "Які терміни виготовлення та монтажу?", a: "Виготовлення займає від 2 до 4 днів залежно від складності. Монтаж — від 0,5 години на одне вікно." }, en: { q: "How long do production and installation take?", a: "Production takes 2 to 4 days depending on complexity. Installation starts from 30 minutes per window." } },
    { c: "time", uk: { q: "Як швидко приїде замірник?", a: "Здебільшого — у день звернення або наступного дня, у зручний для вас час. Замір безкоштовний." }, en: { q: "How soon can a surveyor come?", a: "Usually the same or next day, at a time that suits you. Measuring is free." } },
    { c: "time", uk: { q: "Скільки триває доставка?", a: "Зазвичай 4–6 днів з моменту оформлення. Строк залежить від типу та комплектації виробу, обсягу замовлення, регіону доставки та завантаження виробництва. Про будь-які зміни менеджер повідомить заздалегідь." }, en: { q: "How long does delivery take?", a: "Usually 4–6 days from order. It depends on the product type, order volume, delivery region and production load. Your manager will let you know about any changes in advance." } },
    { c: "warr", uk: { q: "Яка гарантія на вікна та монтаж?", a: "20 років гарантії як на самі вироби, так і на монтажні роботи — це прописано в договорі." }, en: { q: "What warranty do you give?", a: "20 years on both the products and the installation work — written into the contract." } },
    { c: "warr", uk: { q: "Що покриває гарантія?", a: "Гарантійні зобов'язання поширюються на:", l: ["конструктивну цілісність виробу", "коректну роботу механізмів і фурнітури", "відповідність монтажних робіт стандартам", "усунення виробничих дефектів"] }, en: { q: "What does the warranty cover?", a: "The warranty covers:", l: ["structural integrity of the product", "correct operation of mechanisms and hardware", "installation to approved standards", "fixing manufacturing defects"] } },
    { c: "warr", uk: { q: "Як скористатися гарантією?", a: "Усе просто:", l: ["підготуйте номер замовлення або договір", "зв'яжіться з нашою службою підтримки", "опишіть ситуацію, додайте фото чи відео", "спеціаліст узгодить дату огляду"] }, en: { q: "How do I make a warranty claim?", a: "It's simple:", l: ["have your order number or contract ready", "contact our support team", "describe the issue, add a photo or video", "a specialist will schedule an inspection"] } },
    { c: "warr", uk: { q: "У яких випадках гарантія не діє?", a: "Гарантія не поширюється на:", l: ["механічні пошкодження після приймання робіт", "самостійне втручання в конструкцію", "порушення правил експлуатації", "форс-мажорні обставини та природний знос"] }, en: { q: "When doesn't the warranty apply?", a: "The warranty does not cover:", l: ["mechanical damage after handover", "DIY interference with the unit", "misuse", "force majeure and natural wear"] } },
    { c: "inst", uk: { q: "Чи можна замовити вікна за індивідуальними розмірами?", a: "Так, усі конструкції виготовляються під конкретний об'єкт — з урахуванням точних замірів, архітектури будівлі, побажань щодо дизайну та бюджету. Робимо навіть вікна на 16 секцій." }, en: { q: "Can I order windows in custom sizes?", a: "Yes — every unit is made for a specific property, based on exact measurements, the building's architecture, your design wishes and budget. We even make 16-section windows." } },
    { c: "inst", uk: { q: "Що перевірити при отриманні замовлення?", a: "Радимо:", l: ["перевірити комплектність замовлення", "оглянути вироби на видимі пошкодження", "переконатися, що характеристики відповідають договору"] }, en: { q: "What should I check on delivery?", a: "We recommend you:", l: ["check the order is complete", "inspect for visible damage", "confirm the specs match the contract"] } },
    { c: "inst", uk: { q: "Як обрати виробника вікон у Києві?", a: "Звертайте увагу на власне виробництво, досвід компанії, якість комплектуючих, гарантії та відгуки, а також повний цикл послуг — від виготовлення до монтажу. Саме так працює WiknaEuro." }, en: { q: "How do I choose a window manufacturer in Kyiv?", a: "Look for in-house production, experience, quality components, warranties, reviews and a full service from manufacturing to installation. That's exactly how WiknaEuro works." } }
  ];
  var fqCat = "all", fqQ = "", fqOpen = 0;
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function escHtml(s) { return s.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function hl(s) { return fqQ ? s.replace(new RegExp("(" + escRe(escHtml(fqQ)) + ")", "gi"), "<mark>$1</mark>") : s; }
  function renderFaq() {
    var list = $("[data-faq-list]"); if (!list) return;
    var t = T[lang];
    $("[data-faq-tabs]").innerHTML = FAQC.map(function (c) {
      var n = c.id === "all" ? FAQ.length : FAQ.filter(function (f) { return f.c === c.id; }).length;
      return '<button class="' + (c.id === fqCat ? "is-on" : "") + '" data-fqc="' + c.id + '">' + (c.id === "all" ? t.all : c[lang]) + "<i>" + n + "</i></button>";
    }).join("");
    var q = fqQ.toLowerCase();
    var items = FAQ.map(function (f, i) { return { f: f, i: i }; }).filter(function (o) {
      var c = L(o.f);
      if (fqCat !== "all" && o.f.c !== fqCat) return false;
      return !q || (c.q + " " + c.a + " " + (c.l || []).join(" ")).toLowerCase().indexOf(q) > -1;
    });
    var html = items.map(function (o, k) {
      var c = L(o.f), open = o.i === fqOpen || (q && k === 0);
      return '<div class="fq' + (open ? " is-open" : "") + '"><button class="fq__q" data-fq="' + o.i + '" aria-expanded="' + open + '"><span class="fq__n">' + (k + 1 < 10 ? "0" : "") + (k + 1) + "</span><span>" + hl(c.q) + '</span><span class="fq__ic"><svg class="ic"><use href="#i-plus"/></svg></span></button><div class="fq__a"><div><p>' + hl(c.a) + "</p>" + (c.l ? "<ul>" + c.l.map(function (x) { return "<li>" + hl(x) + "</li>"; }).join("") + "</ul>" : "") + "</div></div></div>";
    });
    var hf = Math.ceil(html.length / 2);
    list.innerHTML = html.length ? '<div class="fqcol">' + html.slice(0, hf).join("") + '</div><div class="fqcol">' + html.slice(hf).join("") + "</div>" : "";
    $("[data-faq-none]").hidden = items.length > 0;
  }
  function initFaq() {
    var sec = $("#faq"); if (!sec) return;
    sec.addEventListener("click", function (e) {
      var c = e.target.closest("[data-fqc]"); if (c) { fqCat = c.getAttribute("data-fqc"); renderFaq(); return; }
      var q = e.target.closest("[data-fq]");
      if (q) { var item = q.parentNode, open = !item.classList.contains("is-open"); item.classList.toggle("is-open", open); q.setAttribute("aria-expanded", open); fqOpen = open ? +q.getAttribute("data-fq") : -1; }
    });
    $("[data-faq-q]").addEventListener("input", function (e) { fqQ = e.target.value.trim(); renderFaq(); });
  }

  /* =======================================================
     10. BLOG
     ======================================================= */
  var POSTS = [
    { img: "blog-1", date: "30.07.2026", views: 145, min: 5, isNew: 1, uk: { c: "Догляд", t: "Як перевести пластикові вікна в зимовий режим?", e: "З настанням холодів багато власників металопластикових вікон шукають відповідь, як перевести вікна в зимовий режим. Насправді це займає кілька хвилин — розповідаємо, які цапфи крутити і коли." }, en: { c: "Care", t: "How do you switch PVC windows to winter mode?", e: "When it gets cold, many owners of PVC windows wonder how to switch them to winter mode. It actually takes just a few minutes — here's which trunnions to turn and when." } },
    { img: "blog-2", date: "30.07.2026", views: 160, min: 4, uk: { c: "Ремонт", t: "Вікно не закривається або заклинило — причини та рішення", e: "Ситуація, коли пластикове вікно раптово не закривається або ручка не повертається до кінця, трапляється часто. У більшості випадків проблема вирішується за кілька хвилин." }, en: { c: "Repair", t: "Window won't close or is stuck — causes and fixes", e: "A PVC window that suddenly won't close, or a handle that won't turn all the way, is a common problem. In most cases it can be fixed in minutes." } },
    { img: "blog-3", date: "30.07.2026", views: 159, min: 6, uk: { c: "Поради", t: "Як відрегулювати пластикові вікна самостійно?", e: "Металопластикові вікна розраховані на десятки років, однак навіть найякісніші конструкції з часом потребують регулювання. Покрокова інструкція." }, en: { c: "Tips", t: "How to adjust PVC windows yourself", e: "PVC windows are built to last decades, but even the best units need adjusting over time. A step-by-step guide." } },
    { img: "blog-4", date: "22.06.2026", views: 175, min: 5, uk: { c: "Мікроклімат", t: "Чому з'являється пліснява біля вікон і як її прибрати?", e: "Темні плями на укосах — поширена проблема квартир, будинків та офісів. Пояснюємо причини та як позбутися плісняви назавжди." }, en: { c: "Indoor climate", t: "Why mould appears around windows and how to remove it", e: "Dark spots on window reveals are common in flats, houses and offices. We explain the causes and how to get rid of mould for good." } },
    { img: "blog-5", date: "22.06.2026", views: 151, min: 4, uk: { c: "Утеплення", t: "Чому продувають пластикові вікна і що з цим робити?", e: "Навіть якісні металопластикові вікна можуть почати продувати. Розбираємо головні причини протягів і способи їх усунути." }, en: { c: "Insulation", t: "Why PVC windows let in draughts and what to do", e: "Even good-quality PVC windows can start letting in draughts. We break down the main causes and how to fix them." } },
    { img: "blog-6", date: "22.06.2026", views: 134, min: 4, uk: { c: "Мікроклімат", t: "Чому запотівають вікна і як позбутися конденсату?", e: "Краплі води на склі не лише псують вигляд, а й шкодять відкосам. Що впливає на конденсат і як його уникнути." }, en: { c: "Indoor climate", t: "Why windows fog up and how to stop condensation", e: "Water droplets on glass don't just look bad — they damage the reveals. What causes condensation and how to prevent it." } }
  ];
  function renderBlog() {
    var box = $("[data-blog]"); if (!box) return;
    var t = T[lang];
    box.innerHTML = POSTS.map(function (p, i) {
      var c = L(p);
      var meta = '<div class="bmeta"><span><svg class="ic"><use href="#i-cal"/></svg>' + p.date + '</span><span><svg class="ic"><use href="#i-eye"/></svg>' + p.views + '</span><span><svg class="ic"><use href="#i-clock"/></svg>' + p.min + " " + t.min + "</span></div>";
      if (i === 0) {
        return '<a class="bpost bpost--feat" href="#blog"><div class="bpost__img"><img src="images/' + p.img + '.webp" alt="" loading="lazy"></div>' + (p.isNew ? '<span class="bpost__new">' + t.isNew + "</span>" : "") +
          '<div class="bpost__body"><span class="bpost__cat">' + c.c + "</span><h3>" + c.t + "</h3><p>" + c.e + "</p>" + meta + '<span class="bpost__more">' + t.read + '<svg class="ic"><use href="#i-arrow"/></svg></span></div></a>';
      }
      var wide = i === POSTS.length - 1 ? " bpost--wide" : "";
      return '<a class="bpost' + wide + '" href="#blog"><div class="bpost__img"><img src="images/' + p.img + '.webp" alt="" loading="lazy"><span class="bpost__cat">' + c.c + '</span></div><div class="bpost__body">' + meta + "<h3>" + c.t + "</h3><p>" + c.e + '</p><span class="bpost__more">' + t.read + '<svg class="ic"><use href="#i-arrow"/></svg></span></div></a>';
    }).join("") + '<div class="bcta"><b>16+</b><p>' + t.more + '</p><a class="btn btn--orange btn--sm" href="#blog"><span>' + t.allPosts + '</span><svg class="ic"><use href="#i-arrow"/></svg></a></div>';
  }

  /* =======================================================
     11. QUOTE LIST (side cart)
     ======================================================= */
  var cart = [];
  try { cart = JSON.parse(store.get("wk_cart") || "[]") || []; } catch (e) { cart = []; }
  cart = cart.filter(function (i) { return i && (i.id === "cfg" ? i.cfg : P[i.id]); });
  function saveCart() { store.set("wk_cart", JSON.stringify(cart)); }
  function countItems() { return cart.reduce(function (a, i) { return a + i.qty; }, 0); }
  function inCart(id) { return cart.some(function (i) { return i.id === id; }); }
  function addItem(id, silent) {
    var ex = cart.filter(function (i) { return i.id === id; })[0];
    if (ex) ex.qty++; else cart.push({ id: id, key: id, qty: 1 });
    if (silent) return;
    saveCart(); renderCart(); renderKit(); bump(); toast();
  }
  function renderCart() {
    var list = $("[data-cart-items]"); if (!list) return;
    var t = T[lang];
    list.innerHTML = cart.map(function (i) {
      var img, name, sub;
      if (i.id === "cfg") {
        img = '<div class="ci__img ci__img--svg"><svg viewBox="40 0 360 300">' + windowSVG(i.cfg, true) + "</svg></div>";
        name = t.cfgItem; sub = cfgText(i.cfg);
      } else {
        var p = P[i.id];
        img = '<img class="ci__img" src="' + p.img + '" alt="">';
        name = p[lang][0]; sub = p[lang][1];
      }
      return '<li class="ci" data-key="' + i.key + '">' + img +
        "<div><b>" + name + "</b><small>" + sub + "</small></div>" +
        '<div class="ci__side"><button class="ci__rm" data-rm aria-label="Remove"><svg class="ic"><use href="#i-trash"/></svg></button>' +
        '<div class="qty"><button data-q="-1" aria-label="-">−</button><span>' + i.qty + '</span><button data-q="1" aria-label="+">+</button></div></div></li>';
    }).join("");
    var n = countItems();
    $$("[data-cart-count]").forEach(function (el) { el.textContent = n; });
    $("[data-cart]").classList.toggle("has-items", cart.length > 0);
    var hasMain = cart.some(function (i) { return i.id === "cfg" || (P[i.id] && !P[i.id].acc); });
    var kit = (hasMain ? 1 : 0) + ["mesh", "sill", "drip"].filter(inCart).length;
    $("[data-progress-text]").innerHTML = t.kit(kit);
    $("[data-progress-bar]").style.width = (kit / 4 * 100) + "%";
    var ups = ACC.filter(function (id) { return !inCart(id); });
    if (ups.length < 2) ups = ACC.slice();
    $("[data-upsell]").innerHTML = ups.map(function (id) {
      var p = P[id], on = inCart(id);
      return '<div class="up' + (on ? " is-in" : "") + '"><img src="' + p.img + '" alt="" loading="lazy"><div><b>' + p[lang][0] + '</b><button data-add="' + id + '"><svg class="ic"><use href="#' + (on ? "i-check" : "i-plus") + '"/></svg>' + (on ? t.upIn : t.upAdd) + "</button></div></div>";
    }).join("");
  }
  function bump() { $$(".quote-btn__n").forEach(function (b) { b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }); }

  var cartEl = $("[data-cart]"), scrim = $("[data-scrim]");
  var lastFocus = null;
  function openCart() {
    lastFocus = document.activeElement;
    cartEl.classList.add("is-open"); scrim.classList.add("is-on");
    cartEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setTimeout(function () { var x = $("[data-close-cart]", cartEl); if (x) x.focus(); }, 50);
  }
  function closeCart() {
    if (!cartEl.classList.contains("is-open")) return;
    cartEl.classList.remove("is-open"); scrim.classList.remove("is-on");
    cartEl.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-add]");
    if (a) {
      e.preventDefault();
      addItem(a.getAttribute("data-add"));
      if (a.classList.contains("add")) { a.classList.add("is-added"); setTimeout(function () { a.classList.remove("is-added"); }, 1400); }
      return;
    }
    if (e.target.closest("[data-open-cart]")) { openCart(); return; }
    if (e.target.closest("[data-close-cart]") || e.target === scrim) { closeCart(); return; }
    var q = e.target.closest("[data-q]"), rm = e.target.closest("[data-rm]");
    if (q || rm) {
      var key = e.target.closest(".ci").getAttribute("data-key");
      cart = cart.map(function (i) {
        if (i.key !== key) return i;
        if (rm) return null;
        i.qty += +q.getAttribute("data-q");
        return i.qty > 0 ? i : null;
      }).filter(Boolean);
      saveCart(); renderCart(); renderKit();
    }
  });
  var toastEl = $("[data-toast]"), tt;
  function toast() {
    if (cartEl.classList.contains("is-open")) return;
    toastEl.innerHTML = "<span>✓ " + T[lang].added + '</span><button type="button" data-open-cart>' + T[lang].view + "</button>";
    toastEl.classList.add("is-on");
    clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove("is-on"); }, 2600);
  }

  /* =======================================================
     12. MODAL, MENU, HEADER, FOOTER STATUS
     ======================================================= */
  var modal = $("[data-modal]");
  function openModal() { modal.classList.add("is-open"); modal.setAttribute("aria-hidden", "false"); setTimeout(function () { $("input", modal).focus(); }, 80); }
  function closeModal() { modal.classList.remove("is-open"); modal.setAttribute("aria-hidden", "true"); }
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-open-modal]")) { e.preventDefault(); openModal(); }
    if (e.target.closest("[data-close-modal]") || e.target === modal) closeModal();
  });
  var mnav = $("[data-mnav]");
  document.addEventListener("keydown", function (e) {
    if (lb.classList.contains("is-open")) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { var n = PROJECTS[cIdx].imgs.length; cImg = (cImg + (e.key === "ArrowRight" ? 1 : -1) + n) % n; drawLb(); }
      if (e.key === "Escape") closeLb();
      return;
    }
    if (e.key !== "Escape") return;
    closeModal(); closeCart(); mnav.classList.remove("is-open");
  });
  $$("[data-burger]").forEach(function (b) { b.addEventListener("click", function () { mnav.classList.toggle("is-open"); }); });
  mnav.addEventListener("click", function (e) { if (e.target === mnav || e.target.closest("a")) mnav.classList.remove("is-open"); });
  var mega = $(".has-mega");
  if (mega) {
    var mb = $(".nav__link", mega);
    mb.addEventListener("click", function () { var o = mega.classList.toggle("is-open"); mb.setAttribute("aria-expanded", o); });
    document.addEventListener("click", function (e) { if (!mega.contains(e.target)) mega.classList.remove("is-open"); });
  }
  var header = $("#header");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 10); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  $$(".lang__btn").forEach(function (b) { b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang")); }); });

  function renderOpen() {
    var el = $("[data-open-status]"); if (!el) return;
    var open = false;
    try {
      var parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Kyiv", weekday: "short", hour: "numeric", hour12: false }).formatToParts(new Date());
      var wd = "", hr = 0;
      parts.forEach(function (p) { if (p.type === "weekday") wd = p.value; if (p.type === "hour") hr = +p.value; });
      open = ["Mon", "Tue", "Wed", "Thu", "Fri"].indexOf(wd) > -1 && hr >= 9 && hr < 18;
    } catch (e) {}
    el.textContent = open ? T[lang].open : T[lang].closed;
    el.classList.toggle("is-closed", !open);
  }

  /* =======================================================
     13. FORMS (demo submit)
     ======================================================= */
  $$("[data-phone]").forEach(function (inp) {
    inp.addEventListener("focus", function () { if (!inp.value) inp.value = "+38 0"; });
    inp.addEventListener("input", function () {
      var d = inp.value.replace(/\D/g, "").replace(/^38/, "").slice(0, 10);
      var o = "+38 ";
      if (d.length) o += d.slice(0, 3);
      if (d.length > 3) o += " " + d.slice(3, 6);
      if (d.length > 6) o += " " + d.slice(6, 8);
      if (d.length > 8) o += " " + d.slice(8, 10);
      inp.value = o;
    });
  });
  $$("[data-lead-form]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      var name = f.querySelector('[name="name"]'), phone = f.querySelector('[name="phone"]');
      [[name, name && name.value.trim().length > 1], [phone, phone && phone.value.replace(/\D/g, "").length >= 12]].forEach(function (p) {
        if (!p[0]) return;
        p[0].closest(".field").classList.toggle("is-err", !p[1]);
        if (!p[1]) ok = false;
      });
      if (!ok) { f.querySelector(".is-err input").focus(); return; }
      var done = f.querySelector(".form-ok");
      done.hidden = false;
      if (f.hasAttribute("data-cart-form")) { cart = []; saveCart(); setTimeout(function () { renderCart(); renderKit(); done.hidden = true; f.reset(); }, 4000); }
      else setTimeout(function () { done.hidden = true; f.reset(); }, 6000);
    });
    f.addEventListener("input", function (e) { var fl = e.target.closest(".field"); if (fl) fl.classList.remove("is-err"); });
  });
  var news = $("[data-news]");
  if (news) news.addEventListener("submit", function (e) {
    e.preventDefault();
    var inp = $("input", news);
    if (!/^\S+@\S+\.\S+$/.test(inp.value)) { inp.focus(); news.style.borderColor = "#d94a3a"; return; }
    news.hidden = true; $(".f-news__ok").hidden = false;
  });

  /* =======================================================
     14. REVEAL + COUNTERS
     ======================================================= */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (!en.isIntersecting) return; en.target.classList.add("in"); io.unobserve(en.target); });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach(function (el) {
      var sib = el.parentElement ? $$(":scope > .reveal", el.parentElement).indexOf(el) : 0;
      el.style.transitionDelay = Math.min(sib, 5) * 70 + "ms";
      io.observe(el);
    });
    var co = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, to = +el.getAttribute("data-count"), t0 = null;
        (function step(ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / 1400, 1);
          el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(step);
        })(performance.now());
        co.unobserve(el);
      });
    }, { threshold: 0.6 });
    $$("[data-count]").forEach(function (el) { co.observe(el); });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  /* =======================================================
     V2 — expanding catalogue panels, configurator wizard,
     scroll progress, hero parallax
     ======================================================= */
  (function () {
    var pnls = $$("[data-pnl]");
    function on(p) { pnls.forEach(function (x) { x.classList.toggle("is-on", x === p); }); }
    pnls.forEach(function (p) {
      p.addEventListener("mouseenter", function () { if (window.innerWidth > 900) on(p); });
      p.addEventListener("focusin", function () { on(p); });
      p.addEventListener("click", function () { on(p); });
    });

    var tabs = $$("[data-wtab]"), steps = $$("[data-wstep]"), w = 0;
    function go(i) {
      w = Math.max(0, Math.min(steps.length - 1, i));
      tabs.forEach(function (t, k) { t.classList.toggle("is-on", k === w); t.classList.toggle("is-done", k < w); });
      steps.forEach(function (s, k) { s.classList.toggle("is-on", k === w); });
      var bar = $("[data-wbar]"); if (bar) bar.style.width = ((w + 1) / steps.length * 100) + "%";
      var c = $("[data-wcount]"); if (c) c.textContent = (w + 1) + " / " + steps.length;
      $$("[data-wgo]").forEach(function (b) { var d = +b.getAttribute("data-wgo"); b.disabled = (d < 0 && w === 0) || (d > 0 && w === steps.length - 1); });
    }
    tabs.forEach(function (t) { t.addEventListener("click", function () { go(+t.getAttribute("data-wtab")); }); });
    $$("[data-wgo]").forEach(function (b) { b.addEventListener("click", function () { go(w + +b.getAttribute("data-wgo")); }); });
    if (steps.length) go(0);

    var sbar = $("[data-scrollbar]"), par = $("[data-parallax] img"), ticking = false;
    function frame() {
      ticking = false;
      var h = document.documentElement.scrollHeight - innerHeight;
      if (sbar) sbar.style.transform = "scaleX(" + (h > 0 ? scrollY / h : 0) + ")";
      if (par && !reduceMotion && scrollY < innerHeight * 1.2) par.style.transform = "translateY(" + (scrollY * 0.12) + "px) scale(1.08)";
    }
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
    frame();
  })();

  /* =======================================================
     INIT
     ======================================================= */
  function renderAll() {
    renderCfg(); renderCart(); renderKit(); renderProcList(); renderProcPanel(); renderCase(); renderFin(); renderFinCards(); renderReviews(); renderFaq(); renderBlog(); renderOpen();
  }
  initCfg(); initProc(); initCase(); initFin(); initKit(); initReviews(); initFaq();
  var qs = (location.search.match(/[?&]lang=(en|uk|ua)/) || [])[1];
  applyLang(qs === "en" ? "en" : qs ? "uk" : (store.get("wk_lang") || "uk"));
})();
