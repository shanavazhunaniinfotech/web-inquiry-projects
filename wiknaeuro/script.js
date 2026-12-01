/* WiknaEuro — homepage concept interactions */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* =======================================================
     1. TRANSLATIONS (Ukrainian lives in the HTML; English here)
     ======================================================= */
  var EN = {
    "skip": "Skip to content",
    "top.addr": "Kyiv, 10A Tuluzy St.",
    "top.hours": "Mon–Fri, 9:00–18:00 · measurements daily",
    "top.promo": "Made in 2–4 days · 0% instalments with monobank & PrivatBank",
    "logo.tag": "Quality · reliability · warmth",
    "nav.catalog": "Catalogue", "nav.projects": "Our work", "nav.finance": "Instalments", "nav.warranty": "Warranty", "nav.blog": "Blog", "nav.contacts": "Contacts",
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
    "tag.best": "Best seller", "cat.pvcd": "Energy-efficient profiles, single and double-chamber glass units, 41 lamination colours. For flats, houses and offices.",
    "cat.pvcn": "46 models", "add": "Add to quote", "cat.balconyd": "Glazing, insulation, finishing and furniture — from design to clean-up.",
    "cat.from2": "from 2 days", "cat.floor": "Floor-to-ceiling", "cat.alun": "15 systems",
    "cat.slide": "HST, PSK & sliding systems", "cat.slided": "Wide spans, level terrace access and effortless opening even for heavy sashes.",
    "cat.doors2": "Entrance & interior doors",
    "cfg.eyebrow": "Online configurator", "cfg.title": "Build your window <em>in 60 seconds</em>",
    "cfg.lead": "Pick the type, profile, glass unit and colour — we'll save your configuration and confirm the exact price after a free measurement.",
    "cfg.your": "Your configuration", "cfg.heat": "Heat retention", "cfg.noise": "Sound insulation", "cfg.light": "Light transmission",
    "cfg.s1": "Construction type", "cfg.t1": "1 sash", "cfg.t2": "2 sashes", "cfg.t3": "3 sashes", "cfg.t4": "Balcony unit",
    "cfg.s2": "Profile", "cfg.p1": "PVC 5-chamber", "cfg.p2": "PVC 7-chamber", "cfg.p3": "Aluminium",
    "cfg.s3": "Glass unit", "cfg.g1": "Single-chamber", "cfg.g2": "Double-chamber", "cfg.g3": "Energy-saving",
    "cfg.s4": "Lamination colour", "cfg.add": "Add to quote list", "cfg.fine": "Price fixed in the contract after measuring · no prepayment for measuring",
    "why.fT": "Our own production", "why.fS": "No middlemen — factory prices",
    "why.eyebrow": "Why WiknaEuro", "why.title": "We control every stage — <em>from profile to sealant</em>",
    "why.lead": "A full production cycle on our own equipment: automated lines, proven components and quality checks at every step. That's why we give a 20-year warranty — on both products and installation.",
    "why.1": "Factory prices", "why.1d": "No dealer or reseller mark-ups.", "why.2": "Turnkey installation", "why.2d": "Removal, fitting, reveals and clean-up.",
    "why.3": "Official contract", "why.3d": "Fixed price and deadlines on paper.", "why.4": "Energy efficiency", "why.4d": "Lower heating bills from the very first winter.",
    "st.h": "How we work — 5 steps to new windows",
    "s.1": "Request", "s.1d": "Consultation and a preliminary quote in 15 min", "s.2": "Free measurement", "s.2d": "An engineer visits at a time that suits you",
    "s.3": "Contract & production", "s.3d": "Your units are manufactured in 2–4 days", "s.4": "Delivery & installation", "s.4d": "From 30 minutes per window",
    "s.5": "20-year warranty", "s.5d": "Warranty and post-warranty service",
    "pr.eyebrow": "Our projects", "pr.title": "Real homes. <em>Real deadlines.</em>",
    "pr.all": "All", "pr.flat": "Flats", "pr.balc": "Balconies", "pr.house": "Houses",
    "pr.loc1": "Kyiv · whole building", "pr.1": "Replacing metal-plastic windows and doors across an entire building",
    "pr.type": "Works", "pr.full": "Turnkey", "pr.obj": "Scope", "pr.1a": "Windows & doors",
    "pr.loc2": "Kyiv · apartment", "pr.2": "Four-section floor-to-ceiling windows", "pr.inst": "Install", "pr.term": "Lead time",
    "pr.h15": "1.5 h", "pr.d2": "2 days", "pr.h3": "3 h", "pr.d4": "4 days",
    "pr.loc3": "Kyiv · balcony", "pr.3": "Floor-to-ceiling balcony glazing",
    "pr.loc4": "Kyiv region · country house", "pr.4": "Country house near Kyiv",
    "pr.loc5": "Kyiv · apartment", "pr.5": "Balcony unit and window on a tight deadline", "pr.mk": "Manufacturing & installation",
    "pr.more": "View all projects",
    "fi.eyebrow": "Payment & support", "fi.title": "New windows now — <em>pay in parts</em>",
    "fi.lead": "We work with official state programmes and banks so you can restore your home without a large one-off payment.",
    "fi.gov": "State programme", "fi.govd": "Window and door replacement in damaged homes, funded by the state. We'll help with the paperwork.",
    "fi.apply": "Apply now", "fi.mono": "Purchase in parts", "fi.monod": "Approved in the app in minutes — no paperwork or bank visits.",
    "fi.privat": "Pay in instalments", "fi.privatd": "“Pay in parts” or “Instant instalments” — choose what suits you.",
    "ex.eyebrow": "Complete the set", "ex.title": "Details that make a window <em>truly yours</em>",
    "rv.eyebrow": "Reviews", "rv.title": "Warmth at home — <em>and in our clients' words</em>", "rv.score": "Client ratings on Google and social media",
    "rv.1": "“Measured on Saturday, installed on Wednesday. The team finished in half a day and cleaned up after themselves. The flat went quiet instantly.”",
    "rv.1n": "Olena, Obolon", "rv.1p": "3 windows, PVC",
    "rv.2": "“We set up monobank instalments right during the measurement. The turnkey balcony looks like a brand-new room.”",
    "rv.2n": "Andrii, Pozniaky", "rv.2p": "Turnkey balcony",
    "rv.3": "“They made panoramic windows for our house outside Kyiv and helped match the colour to the facade. Everything exactly as per contract.”",
    "rv.3n": "Iryna, Irpin", "rv.3p": "Panoramic windows",
    "fq.title": "Answers to <em>common questions</em>", "fq.lead": "Didn't find your answer? Our engineer will advise you for free.",
    "fq.q1": "How much do metal-plastic windows cost?", "fq.a1": "The price depends on the profile, glass unit, size, hardware and extras. We confirm the exact cost after a free measurement — a preliminary quote arrives within 15 minutes.",
    "fq.q2": "How long do production and installation take?", "fq.a2": "Production takes 2 to 4 days depending on complexity. Installation starts from 30 minutes per window.",
    "fq.q3": "Can I order windows in custom sizes?", "fq.a3": "Yes — every unit is made for a specific property, based on exact measurements and your preferences.",
    "fq.q4": "What warranty do you give on windows and installation?", "fq.a4": "20 years on both the products and the installation work — written into the contract.",
    "fq.q5": "How do I choose a window manufacturer in Kyiv?", "fq.a5": "Look for in-house production, quality components, warranties, reviews and a full service from manufacturing to installation. That's exactly how WiknaEuro works.",
    "bl.eyebrow": "Blog", "bl.title": "What to know <em>when choosing windows</em>", "bl.all": "All articles",
    "bl.c1": "Care", "bl.c2": "Repair", "bl.c3": "Indoor climate",
    "bl.1": "How do you switch PVC windows to winter mode?", "bl.1d": "A step-by-step guide: which trunnions to turn and exactly when to do it.",
    "bl.2": "Window won't close or is stuck — causes and fixes", "bl.3": "How to adjust PVC windows yourself", "bl.4": "Why mould appears around windows and how to remove it",
    "bl.r4": "4 min read", "bl.r5": "5 min read", "bl.r6": "6 min read",
    "ct.eyebrow": "Create comfort with professionals", "ct.title": "Book a <em>free measurement</em> today",
    "ct.lead": "Leave a request — a specialist will calculate the exact cost within 30 minutes and visit at a time that suits you.",
    "ct.addr": "Kyiv, 10A Tuluzy St. (office) · 107 Zhylianska St., 2nd floor, office 206", "ct.hours": "Mon–Fri, 9:00–18:00",
    "ct.form": "Request a call-back", "ct.how": "How should we contact you?", "ct.v1": "Call",
    "ct.msg": "Comment (optional)", "ct.msgph": "E.g. 3 windows in a flat, 9th floor", "ct.submit": "Book a measurement",
    "ft.about": "Manufacturer of metal-plastic and aluminium windows, doors and glazing systems in Kyiv. Full cycle: from design to turnkey installation.",
    "ft.co": "Company", "ft.about2": "About us", "ft.pay": "Delivery & payment", "ft.privacy": "Privacy policy",
    "mb.call": "Call", "mb.list": "Quote", "mb.measure": "Free measurement",
    "c.eyebrow": "Your quote list", "c.title": "Proposal", "c.p1": "Measuring 0 ₴", "c.p2": "Delivery 0 ₴", "c.p3": "20-yr warranty",
    "c.emptyT": "Your list is empty", "c.emptyS": "Add windows, doors or accessories and we'll prepare an exact proposal.", "c.toCfg": "Open configurator",
    "c.up": "Frequently added together", "c.upS": "A perfect match for your selection",
    "c.pay": "Payment method", "c.pay1": "Pay in full", "c.send": "Get my proposal", "c.fine": "Prices are calculated individually after measuring. No prepayment.",
    "md.tag": "Free of charge", "md.t": "Free measurement & consultation", "md.s": "An engineer brings profile samples and colour swatches. You get the quote on the spot.", "md.b": "Book now"
  };

  /* Strings used only by script-rendered UI */
  var T = {
    uk: {
      added: "Додано до розрахунку", view: "Переглянути", qtyLbl: "шт.",
      kit: function (n) { return n >= 4 ? "<b>Комплект під ключ зібрано!</b> Монтаж усього за один виїзд." : "Комплект під ключ: <b>" + n + " з 4</b> — додайте москітну сітку, підвіконня та водозлив, щоб змонтувати все за один виїзд."; },
      upAdd: "Додати", upIn: "Додано", cfgItem: "Ваша конфігурація", errForm: "Вкажіть ім'я та коректний номер телефону",
      title: "WiknaEuro — вікна та двері від виробника в Києві | ПВХ та алюміній"
    },
    en: {
      added: "Added to your quote", view: "View", qtyLbl: "pcs",
      kit: function (n) { return n >= 4 ? "<b>Turnkey set complete!</b> Everything installed in a single visit." : "Turnkey set: <b>" + n + " of 4</b> — add a mosquito net, window sill and drip sill to get it all fitted in one visit."; },
      upAdd: "Add", upIn: "Added", cfgItem: "Your configuration", errForm: "Please enter your name and a valid phone number",
      title: "WiknaEuro — windows & doors direct from the manufacturer in Kyiv | PVC & aluminium"
    }
  };

  var lang = "uk";
  var orig = new Map();
  var origPh = new Map();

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
    renderCfg();
    renderCart();
    renderRail();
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
    /* accessories — the upsell set */
    mesh: { acc: 1, kit: 1, img: "images/acc-mesh.webp", tag: { uk: "89 моделей", en: "89 models" }, uk: ["Москітні сітки", "Рамкові, роликові та плісе — захист від комах без втрати світла."], en: ["Mosquito nets", "Framed, roller and pleated — keep insects out, let light in."] },
    sill: { acc: 1, kit: 1, img: "images/acc-sill.webp", tag: { uk: "38 моделей", en: "38 models" }, uk: ["Підвіконня", "ПВХ, камінь, дерево — під колір ламінації вікна."], en: ["Window sills", "PVC, stone or wood — matched to your frame colour."] },
    drip: { acc: 1, kit: 1, img: "images/acc-drip.webp", tag: { uk: "17 моделей", en: "17 models" }, uk: ["Водозливи", "Відводять воду від фасаду і захищають монтажний шов."], en: ["Drip sills", "Channel water away and protect the installation seam."] },
    rollers: { acc: 1, img: "images/acc-rollers.webp", tag: { uk: "219 моделей", en: "219 models" }, uk: ["Рулонні ролети", "Тканинні ролети день-ніч та блекаут для спальні."], en: ["Roller blinds", "Day-night and blackout fabric rollers for bedrooms."] },
    pleated: { acc: 1, img: "images/acc-pleated.webp", tag: { uk: "78 моделей", en: "78 models" }, uk: ["Жалюзі-плісе", "Для нестандартних і мансардних вікон, керування зверху й знизу."], en: ["Pleated blinds", "For non-standard and roof windows, top-down & bottom-up."] },
    blinds: { acc: 1, img: "images/acc-blinds.webp", tag: { uk: "7 моделей", en: "7 models" }, uk: ["Жалюзі", "Горизонтальні та вертикальні — точний контроль світла."], en: ["Venetian blinds", "Horizontal and vertical — precise light control."] }
  };
  var ACC = ["mesh", "sill", "drip", "rollers", "pleated", "blinds"];

  /* =======================================================
     3. CONFIGURATOR
     ======================================================= */
  var COLORS = [
    { id: "white", hex: "#f3f3ef", uk: "Білий", en: "White" },
    { id: "goak", hex: "#b4752e", wood: 1, uk: "Золотий дуб", en: "Golden oak" },
    { id: "walnut", hex: "#6a3f22", wood: 1, uk: "Горіх", en: "Walnut" },
    { id: "montana", hex: "#9b6c3f", wood: 1, uk: "Дуб Монтана", en: "Montana oak" },
    { id: "anth", hex: "#383e43", uk: "Антрацит", en: "Anthracite" },
    { id: "turner", hex: "#a77c50", wood: 1, uk: "Дуб Тернер", en: "Turner oak" },
    { id: "sheff", hex: "#8f8b84", wood: 1, uk: "Дуб Шеффілд сірий", en: "Sheffield oak grey" },
    { id: "blkbr", hex: "#2c2522", uk: "Чорно-коричневий", en: "Black-brown" },
    { id: "mahog", hex: "#5b2a1e", wood: 1, uk: "Махагоні", en: "Mahogany" },
    { id: "silver", hex: "#b7bbbf", uk: "Сріблястий металік", en: "Silver metallic" },
    { id: "cherry", hex: "#4b1e1b", wood: 1, uk: "Темна вишня", en: "Dark cherry" },
    { id: "green", hex: "#2f4a35", uk: "Зелений лісовий", en: "Forest green" },
    { id: "blue", hex: "#25395b", uk: "Синій морський", en: "Sea blue" }
  ];
  var cfg = { type: "2", profile: "pvc5", glass: "2", color: "white" };
  var LBL = {
    type: { "1": ["Вікно, 1 стулка", "Window, 1 sash"], "2": ["Вікно, 2 стулки", "Window, 2 sashes"], "3": ["Вікно, 3 стулки", "Window, 3 sashes"], door: ["Балконний блок", "Balcony unit"] },
    profile: { pvc5: ["ПВХ 5 камер", "PVC 5-chamber"], pvc7: ["ПВХ 7 камер", "PVC 7-chamber"], alu: ["Алюміній", "Aluminium"] },
    glass: { "1": ["1-камерний склопакет", "single-chamber glass"], "2": ["2-камерний склопакет", "double-chamber glass"], "2e": ["енергозберігаючий склопакет", "energy-saving glass"] }
  };
  var U = { pvc5: { "1": 1.6, "2": 1.1, "2e": 0.9 }, pvc7: { "1": 1.4, "2": 0.95, "2e": 0.75 }, alu: { "1": 1.9, "2": 1.4, "2e": 1.2 } };
  var DB = { "1": 30, "2": 34, "2e": 36 };
  function li(o) { return o[lang === "en" ? 1 : 0]; }
  function colorOf(id) { for (var i = 0; i < COLORS.length; i++) if (COLORS[i].id === id) return COLORS[i]; return COLORS[0]; }
  function cfgText(c) {
    return li(LBL.type[c.type]) + " · " + li(LBL.profile[c.profile]) + " · " + li(LBL.glass[c.glass]) + " · " + colorOf(c.color)[lang];
  }

  function windowSVG(c, small) {
    var col = colorOf(c.color), f = col.hex;
    var ft = c.profile === "alu" ? 9 : (c.profile === "pvc7" ? 15 : 13);
    var glassTop = c.glass === "2e" ? "#cfe6e0" : "#d7ecfb", glassBot = c.glass === "2e" ? "#8fb8b0" : "#9cc7ea";
    var secs = [];
    if (c.type === "door") {
      secs.push({ x: 20, y: 20, w: 120, h: 260, open: 1, door: 1 });
      secs.push({ x: 140, y: 20, w: 200, h: 160, open: 1 });
    } else {
      var n = +c.type, w = 320 / n;
      for (var i = 0; i < n; i++) secs.push({ x: 20 + i * w, y: 30, w: w, h: 230, open: n === 1 || i !== 1 || n === 2 });
    }
    var uid = small ? "s" + Math.random().toString(36).slice(2, 7) : "m";
    var s = '<defs>' +
      '<linearGradient id="gl' + uid + '" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="' + glassTop + '"/><stop offset="1" stop-color="' + glassBot + '"/></linearGradient>' +
      '<linearGradient id="sh' + uid + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
      '<pattern id="wd' + uid + '" width="6" height="40" patternUnits="userSpaceOnUse"><path d="M1 0v40M4 0c1 10-1 20 0 40" stroke="#000" stroke-opacity=".13" stroke-width="1" fill="none"/></pattern>' +
      '</defs>';
    secs.forEach(function (q) {
      s += '<rect x="' + q.x + '" y="' + q.y + '" width="' + q.w + '" height="' + q.h + '" fill="' + f + '" stroke="rgba(0,0,0,.28)" stroke-width="1.2"/>';
      if (col.wood) s += '<rect x="' + q.x + '" y="' + q.y + '" width="' + q.w + '" height="' + q.h + '" fill="url(#wd' + uid + ')"/>';
      var gx = q.x + ft, gy = q.y + ft, gw = q.w - ft * 2, gh = q.h - ft * 2;
      if (q.open) {
        s += '<rect x="' + (q.x + 5) + '" y="' + (q.y + 5) + '" width="' + (q.w - 10) + '" height="' + (q.h - 10) + '" fill="none" stroke="rgba(0,0,0,.22)" stroke-width="1.2"/>';
      }
      if (q.door) {
        var mid = q.y + q.h * 0.55;
        s += '<rect x="' + gx + '" y="' + gy + '" width="' + gw + '" height="' + (mid - gy - 4) + '" fill="url(#gl' + uid + ')"/>';
        s += '<rect x="' + gx + '" y="' + (mid + 4) + '" width="' + gw + '" height="' + (q.y + q.h - ft - mid - 4) + '" fill="' + f + '" stroke="rgba(0,0,0,.18)"/>';
        s += '<polygon points="' + (gx + 10) + ',' + (gy + gh * .7) + ' ' + (gx + gw * .55) + ',' + gy + ' ' + (gx + gw * .8) + ',' + gy + ' ' + (gx + 20) + ',' + (gy + gh * .55) + '" fill="url(#sh' + uid + ')" opacity=".55"/>';
      } else {
        s += '<rect x="' + gx + '" y="' + gy + '" width="' + gw + '" height="' + gh + '" fill="url(#gl' + uid + ')"/>';
        s += '<polygon points="' + gx + ',' + (gy + gh * .65) + ' ' + (gx + gw * .55) + ',' + gy + ' ' + (gx + gw * .85) + ',' + gy + ' ' + gx + ',' + (gy + gh * .95) + '" fill="url(#sh' + uid + ')" opacity=".6"/>';
      }
      if (q.open && !small) {
        var hx = q.x + q.w - 10, my = q.y + q.h / 2;
        s += '<path d="M' + gx + ' ' + gy + ' L' + (gx + gw) + ' ' + (q.door ? q.y + q.h * .3 : my) + ' L' + gx + ' ' + (gy + gh) + '" fill="none" stroke="rgba(14,26,20,.35)" stroke-width="1" stroke-dasharray="5 5"/>';
        s += '<path d="M' + gx + ' ' + (gy + gh) + ' L' + (gx + gw / 2) + ' ' + gy + ' L' + (gx + gw) + ' ' + (gy + gh) + '" fill="none" stroke="rgba(14,26,20,.2)" stroke-width="1" stroke-dasharray="5 5"/>';
        s += '<rect x="' + (hx - 3) + '" y="' + ((q.door ? q.y + q.h * .45 : my) - 16) + '" width="6" height="32" rx="3" fill="' + (col.id === "white" ? "#d9dad5" : "#c9c9c4") + '" stroke="rgba(0,0,0,.3)"/>';
      }
    });
    var bottom = c.type === "door" ? 280 : 260;
    s += '<rect x="8" y="' + bottom + '" width="344" height="12" rx="3" fill="#ecebe6" stroke="rgba(0,0,0,.15)"/>';
    s += '<rect x="14" y="' + (bottom + 12) + '" width="332" height="5" fill="rgba(0,0,0,.18)"/>';
    return s;
  }

  function renderCfg() {
    var svg = $("[data-win]");
    if (!svg) return;
    svg.innerHTML = windowSVG(cfg);
    svg.setAttribute("viewBox", "0 0 360 300");
    $("[data-cfg-summary]").textContent = cfgText(cfg);
    $("[data-cfg-colorname]").textContent = colorOf(cfg.color)[lang];
    var u = U[cfg.profile][cfg.glass], db = DB[cfg.glass] + (cfg.profile === "pvc7" ? 2 : cfg.profile === "alu" ? -1 : 0);
    $('[data-cfg-out="u"]').textContent = "U ≈ " + u.toFixed(2).replace(/0$/, "") + (lang === "en" ? " W/m²K" : " Вт/м²K");
    $('[data-cfg-out="db"]').textContent = "−" + db + " dB";
    var heat = Math.round((2.1 - u) / 1.45 * 100), noise = Math.round((db - 26) / 14 * 100);
    var light = { "1": 92, "2": 82, "2e": 76 }[cfg.glass];
    $('[data-meter="heat"]').style.width = heat + "%";
    $('[data-meter="noise"]').style.width = noise + "%";
    $('[data-meter="light"]').style.width = light + "%";
    $$("[data-swatches] .sw").forEach(function (b) {
      b.classList.toggle("is-on", b.getAttribute("data-c") === cfg.color);
      b.setAttribute("aria-label", colorOf(b.getAttribute("data-c"))[lang]);
      b.title = colorOf(b.getAttribute("data-c"))[lang];
    });
  }

  function initCfg() {
    var sw = $("[data-swatches]");
    if (!sw) return;
    sw.innerHTML = COLORS.map(function (c) {
      var bg = c.wood ? "background:repeating-linear-gradient(100deg," + c.hex + " 0 5px, rgba(0,0,0,.12) 5px 6px)," + c.hex : "background:" + c.hex;
      return '<button class="sw" data-c="' + c.id + '" style="' + bg + '"></button>';
    }).join("");
    sw.addEventListener("click", function (e) {
      var b = e.target.closest(".sw"); if (!b) return;
      cfg.color = b.getAttribute("data-c"); renderCfg();
    });
    $$("[data-cfg]").forEach(function (g) {
      g.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        $$("button", g).forEach(function (x) { x.classList.toggle("is-on", x === b); });
        cfg[g.getAttribute("data-cfg")] = b.getAttribute("data-v");
        renderCfg();
      });
    });
    $("[data-add-config]").addEventListener("click", function () {
      cart.push({ id: "cfg", key: "cfg-" + Date.now(), qty: 1, cfg: JSON.parse(JSON.stringify(cfg)) });
      saveCart(); renderCart(); renderRail(); bump(); openCart();
    });
  }

  /* =======================================================
     4. QUOTE LIST (side cart)
     ======================================================= */
  var cart = [];
  try { cart = JSON.parse(store.get("wk_cart") || "[]") || []; } catch (e) { cart = []; }
  cart = cart.filter(function (i) { return i && (i.id === "cfg" ? i.cfg : P[i.id]); });
  function saveCart() { store.set("wk_cart", JSON.stringify(cart)); }
  function countItems() { return cart.reduce(function (a, i) { return a + i.qty; }, 0); }
  function inCart(id) { return cart.some(function (i) { return i.id === id; }); }

  function addItem(id) {
    var ex = cart.filter(function (i) { return i.id === id; })[0];
    if (ex) ex.qty++; else cart.push({ id: id, key: id, qty: 1 });
    saveCart(); renderCart(); renderRail(); bump(); toast();
  }

  function renderCart() {
    var list = $("[data-cart-items]"); if (!list) return;
    var t = T[lang];
    list.innerHTML = cart.map(function (i) {
      var img, name, sub;
      if (i.id === "cfg") {
        img = '<div class="ci__img ci__img--svg"><svg viewBox="0 0 360 300">' + windowSVG(i.cfg, true) + "</svg></div>";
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
    var c = $("[data-cart]");
    c.classList.toggle("has-items", cart.length > 0);

    /* turnkey-kit progress: main product + mesh + sill + drip */
    var hasMain = cart.some(function (i) { return i.id === "cfg" || (P[i.id] && !P[i.id].acc); });
    var kit = (hasMain ? 1 : 0) + ["mesh", "sill", "drip"].filter(inCart).length;
    $("[data-progress-text]").innerHTML = t.kit(kit);
    $("[data-progress-bar]").style.width = (kit / 4 * 100) + "%";

    /* upsells: kit pieces first, then décor; things not yet in the list */
    var ups = ACC.filter(function (id) { return !inCart(id); });
    if (ups.length < 2) ups = ACC.slice();
    $("[data-upsell]").innerHTML = ups.map(function (id) {
      var p = P[id], on = inCart(id);
      return '<div class="up' + (on ? " is-in" : "") + '"><img src="' + p.img + '" alt="" loading="lazy"><div><b>' + p[lang][0] + '</b><button data-add="' + id + '"><svg class="ic"><use href="#' + (on ? "i-check" : "i-plus") + '"/></svg>' + (on ? t.upIn : t.upAdd) + "</button></div></div>";
    }).join("");
  }

  function renderRail() {
    var rail = $("[data-rail]"); if (!rail) return;
    rail.innerHTML = ACC.map(function (id) {
      var p = P[id], on = inCart(id);
      return '<article class="prod"><div class="prod__img"><img src="' + p.img + '" alt="' + p[lang][0] + '" loading="lazy"><span class="tag tag--dark">' + p.tag[lang] + '</span></div>' +
        '<div class="prod__body"><h3>' + p[lang][0] + "</h3><p>" + p[lang][1] + '</p><div class="prod__foot"><small>' + (lang === "en" ? "Made to measure" : "Під ваші розміри") + '</small>' +
        '<button class="add' + (on ? " is-added" : "") + '" data-add="' + id + '"><svg class="ic"><use href="#' + (on ? "i-check" : "i-plus") + '"/></svg><span>' + (on ? T[lang].upIn : (lang === "en" ? EN.add : "До розрахунку")) + "</span></button></div></div></article>";
    }).join("");
  }

  function bump() {
    $$(".quote-btn__n").forEach(function (b) { b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); });
  }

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
      saveCart(); renderCart(); renderRail();
    }
  });

  /* toast */
  var toastEl = $("[data-toast]"), tt;
  function toast() {
    if (cartEl.classList.contains("is-open")) return;
    toastEl.innerHTML = '<span>✓ ' + T[lang].added + '</span><button type="button" data-open-cart>' + T[lang].view + "</button>";
    toastEl.classList.add("is-on");
    clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove("is-on"); }, 2600);
  }

  /* =======================================================
     5. MODAL, MENU, HEADER
     ======================================================= */
  var modal = $("[data-modal]");
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-open-modal]")) { e.preventDefault(); modal.classList.add("is-open"); modal.setAttribute("aria-hidden", "false"); setTimeout(function () { $("input", modal).focus(); }, 80); }
    if (e.target.closest("[data-close-modal]") || e.target === modal) { modal.classList.remove("is-open"); modal.setAttribute("aria-hidden", "true"); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    modal.classList.remove("is-open"); closeCart(); mnav.classList.remove("is-open");
  });

  var mnav = $("[data-mnav]");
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

  /* =======================================================
     6. FORMS (demo submit)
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
      if (f.hasAttribute("data-cart-form")) { cart = []; saveCart(); setTimeout(function () { renderCart(); renderRail(); done.hidden = true; f.reset(); }, 4000); }
      else setTimeout(function () { done.hidden = true; f.reset(); }, 6000);
    });
    f.addEventListener("input", function (e) { var fl = e.target.closest(".field"); if (fl) fl.classList.remove("is-err"); });
  });

  /* =======================================================
     7. PROJECT FILTERS, RAIL ARROWS, REVEAL, COUNTERS
     ======================================================= */
  $$(".filters button").forEach(function (b) {
    b.addEventListener("click", function () {
      $$(".filters button").forEach(function (x) { x.classList.toggle("is-on", x === b); });
      var f = b.getAttribute("data-filter");
      $$(".proj").forEach(function (p) { p.classList.toggle("is-hidden", f !== "all" && p.getAttribute("data-cat") !== f); });
    });
  });
  $$("[data-scroll]").forEach(function (b) {
    b.addEventListener("click", function () {
      var r = $("[data-rail]"); r.scrollBy({ left: (+b.getAttribute("data-scroll")) * r.clientWidth * 0.75, behavior: "smooth" });
    });
  });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        io.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach(function (el, i) {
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
     INIT
     ======================================================= */
  initCfg();
  var qs = (location.search.match(/[?&]lang=(en|uk|ua)/) || [])[1];
  applyLang(qs === "en" ? "en" : qs ? "uk" : (store.get("wk_lang") || "uk"));
})();
