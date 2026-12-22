/* British Artisans — Version 2 “The Atelier” homepage concept */
(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const U = (id, w = 800) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;
  const params = new URLSearchParams(location.search);
  const mq = (q) => matchMedia(q).matches;
  const reduced = mq("(prefers-reduced-motion: reduce)");
  const desktop = () => mq("(min-width:1025px)");
  const gbp = (n) => "£" + n.toLocaleString("en-GB");
  const hasGSAP = !!(window.gsap && window.ScrollTrigger);
  if (hasGSAP) gsap.registerPlugin(ScrollTrigger);

  /* =================== DATA (placeholders until client content) =================== */
  const MAKERS = {
    thornbury: { name: "Thornbury Pottery", place: "Bridport, Dorset", nation: "England", est: 1998, img: "1610701596007-11502861dcfa", ll: [-2.76, 50.73], blurb: "Hand-thrown stoneware made in a converted Dorset dairy, with clay dug twelve miles away." },
    ashcombe: { name: "Ashcombe Leather", place: "Northampton", nation: "England", est: 1921, img: "1600857062241-98e5dba7f214", ll: [-0.9, 52.24], blurb: "Four generations of saddlers making bridle-leather goods built to last a lifetime." },
    hearth: { name: "Highland Hearth", place: "Perthshire, Scotland", nation: "Scotland", est: 2016, img: "1603006905003-be475563bc59", ll: [-3.9, 56.6], blurb: "Small-batch candles hand-poured in a stone bothy, scented with Scottish botanicals." },
    kestrel: { name: "Kestrel Distillery", place: "Speyside, Scotland", nation: "Scotland", est: 1887, img: "1470337458703-46ad1756a187", ll: [-3.2, 57.45], blurb: "A family-run Speyside distillery still using its original copper stills." },
    wren: { name: "Wren & Bramble", place: "Herefordshire", nation: "England", est: 2009, img: "1558642452-9d2a7deb7f62", ll: [-2.72, 52.06], blurb: "Raw wildflower honey and all-butter shortbread from a working Herefordshire farm." },
    harlow: { name: "Harlow Studio", place: "Jewellery Quarter, Birmingham", nation: "England", est: 2012, img: "1617038220319-276d3cfab638", ll: [-1.9, 52.49], blurb: "Recycled gold and freshwater pearls, hand-finished in Birmingham’s Jewellery Quarter." },
    penrose: { name: "Penrose Stationers", place: "Falmouth, Cornwall", nation: "England", est: 1974, img: "1517842645767-c639042777db", ll: [-5.07, 50.15], blurb: "Cloth-bound notebooks and brass fountain pens, made by the Cornish coast." },
    coppice: { name: "Coppice Workshop", place: "Lake District, Cumbria", nation: "England", est: 2005, img: "1611486212557-88be5ff6f941", ll: [-3.05, 54.45], blurb: "Furniture made from fallen Cumbrian oak and ash, finished with natural oils." },
    skye: { name: "Sea & Heather", place: "Isle of Skye", nation: "Scotland", est: 2018, img: "1608571423902-eed4a5ad8108", ll: [-6.2, 57.3], blurb: "Botanical bath oils blended in small batches on the Isle of Skye." },
    brindle: { name: "Brindle Chocolate", place: "Bristol", nation: "England", est: 2014, img: "1606312619070-d48b4c652a52", ll: [-2.59, 51.45], blurb: "Bean-to-bar chocolate made in a Bristol railway arch, wrapped by hand." },
    lagan: { name: "Lagan Linen Co.", place: "Belfast, Northern Ireland", nation: "Northern Ireland", est: 1897, img: "1616627561950-9f746e330187", ll: [-5.93, 54.6], blurb: "Irish linen woven on restored Victorian looms beside the River Lagan." },
    tygwyn: { name: "Tŷ Gwyn Lighting", place: "Snowdonia, Wales", nation: "Wales", est: 2011, img: "1540932239986-30128078f3c5", ll: [-3.9, 52.95], blurb: "Spun-brass pendant lights, turned by hand in a slate workshop in Snowdonia." },
    withy: { name: "Withy & Wool", place: "Somerset Levels", nation: "England", est: 1956, img: "1600369671236-e74521d4b6ad", ll: [-2.9, 51.08], blurb: "Willow baskets and dog beds woven from withies grown on the Somerset Levels." }
  };
  const P = [
    { id: "p1", name: "Hand-thrown Stoneware Mug Set", maker: "thornbury", price: 48, img: "1610701596007-11502861dcfa", cat: "home", for: ["her", "home"], saves: 412, badge: ["Most saved", "brass"], wrap: true, desc: "Four speckled stoneware mugs, each thrown and glazed by hand. No two are quite the same.", why: "The thumbprint in every glaze makes it feel personal, not shop-bought.", pairs: ["p13", "p6"] },
    { id: "p2", name: "Bridle Leather Crossbody", maker: "ashcombe", price: 165, img: "1600857062241-98e5dba7f214", cat: "style", for: ["her"], saves: 356, badge: ["Since 1921", "green"], wrap: true, desc: "Full-grain bridle leather, saddle-stitched by hand in Northampton. Ages beautifully.", why: "Made by a fourth-generation saddler. It will still look good in twenty years.", pairs: ["p7", "p8"] },
    { id: "p3", name: "Fig & Cedar Candle", maker: "hearth", price: 34, img: "1602874801007-bd458bb1b8b6", cat: "home", for: ["her", "home"], saves: 389, badge: ["Editor’s pick", "brass"], wrap: true, desc: "A 60-hour soy candle hand-poured in Perthshire, with ripe fig, cedar and wood smoke.", why: "Smells like a fireside in a Highland lodge. Our most re-bought gift.", pairs: ["p10", "p17"] },
    { id: "p4", name: "Wildflower Honey Trio", maker: "wren", price: 24, img: "1558642452-9d2a7deb7f62", cat: "food", for: ["food", "her"], saves: 241, badge: null, wrap: false, desc: "Three raw honeys from different Herefordshire meadows, from spring blossom to heather.", why: "A tasting flight in a box. Perfect as a thank-you.", pairs: ["p15", "p6"] },
    { id: "p5", name: "Speyside Single Malt Set", maker: "kestrel", price: 72, img: "1470337458703-46ad1756a187", cat: "food", for: ["him", "food"], saves: 298, badge: ["Bestseller", "green"], wrap: true, desc: "A 12-year single malt with two hand-cut crystal tumblers, in a presentation box.", why: "From a distillery still using its 1887 copper stills.", pairs: ["p11", "p14"] },
    { id: "p6", name: "Breakfast Tea & Stoneware Pot", maker: "thornbury", price: 39, img: "1564890369478-c89ca6d9cde9", cat: "food", for: ["home", "food", "her"], saves: 187, badge: null, wrap: true, desc: "A hand-glazed stoneware teapot with a caddy of loose-leaf breakfast tea.", why: "The most British gift there is, made properly.", pairs: ["p4", "p1"] },
    { id: "p7", name: "Freshwater Pearl Necklace", maker: "harlow", price: 120, img: "1515562141207-7a88fb7ce338", cat: "style", for: ["her"], saves: 334, badge: ["Gift boxed", ""], wrap: true, desc: "Hand-knotted freshwater pearls on silk with a recycled gold clasp.", why: "Timeless, and made a few streets from where it’s designed.", pairs: ["p12", "p3"] },
    { id: "p8", name: "Fountain Pen & Notebook", maker: "penrose", price: 58, img: "1517842645767-c639042777db", cat: "style", for: ["him", "her"], saves: 176, badge: null, wrap: true, desc: "A brass fountain pen with a cloth-bound, hand-stitched Cornish notebook.", why: "For the letter-writer, the journaller or the graduate.", pairs: ["p14", "p6"] },
    { id: "p9", name: "Cumbrian Oak Side Table", maker: "coppice", price: 295, img: "1611486212557-88be5ff6f941", cat: "home", for: ["home", "him"], saves: 143, badge: ["Heirloom", "green"], wrap: false, desc: "Made from a single fallen oak, finished with natural oils. Every grain is unique.", why: "A gift that becomes a family piece.", pairs: ["p18", "p13"] },
    { id: "p10", name: "Skye Botanical Bath Oil", maker: "skye", price: 28, img: "1608571423902-eed4a5ad8108", cat: "well", for: ["her"], saves: 205, badge: null, wrap: true, desc: "Seaweed, heather and wild rose oils, blended in small batches on Skye.", why: "Turns an ordinary bath into an island escape.", pairs: ["p3", "p11"] },
    { id: "p11", name: "Dark Chocolate Collection", maker: "brindle", price: 22, img: "1606312619070-d48b4c652a52", cat: "food", for: ["food", "her", "him"], saves: 268, badge: ["Stocking filler", ""], wrap: true, desc: "Six single-origin bars made bean-to-bar in Bristol, wrapped in hand-printed paper.", why: "The easiest yes on the whole site.", pairs: ["p5", "p4"] },
    { id: "p12", name: "Recycled Gold Hoops", maker: "harlow", price: 85, img: "1617038220319-276d3cfab638", cat: "style", for: ["her"], saves: 221, badge: null, wrap: true, desc: "Chunky hoops cast in recycled 9ct gold and hand-polished in Birmingham.", why: "Everyday luxury with a clear conscience.", pairs: ["p7", "p10"] },
    { id: "p13", name: "Stoneware Bud Vase", maker: "thornbury", price: 42, img: "1612196808214-b8e1d6145a8c", cat: "home", for: ["home", "her"], saves: 159, badge: null, wrap: true, desc: "A tall chalk-white bud vase, thrown on the wheel with a satin glaze.", why: "Simple, sculptural and at home anywhere.", pairs: ["p1", "p17"] },
    { id: "p14", name: "Field Watch, Brass & Leather", maker: "ashcombe", price: 245, img: "1524592094714-0f0654e20314", cat: "style", for: ["him"], saves: 197, badge: ["Engravable", "green"], wrap: true, desc: "A brass field watch on a bridle-leather strap. Can be engraved on the back.", why: "A milestone gift that means more every year.", pairs: ["p8", "p5"] },
    { id: "p15", name: "All-Butter Shortbread Tin", maker: "wren", price: 14, img: "1558961363-fa8fdf82db35", cat: "food", for: ["food", "him"], saves: 133, badge: null, wrap: false, desc: "Rich, crumbly shortbread baked with farm butter, in a keepsake tin.", why: "The little extra that completes any gift.", pairs: ["p4", "p6"] },
    { id: "p16", name: "Waxed Canvas Weekender", maker: "ashcombe", price: 189, img: "1491637639811-60e2756cc1c7", cat: "style", for: ["him"], saves: 174, badge: null, wrap: false, desc: "Waxed canvas and bridle leather, built for country weekends.", why: "Made in the same workshop as their 1921 saddles.", pairs: ["p14", "p8"] },
    { id: "p17", name: "Irish Linen Cushion Pair", maker: "lagan", price: 55, img: "1616627561950-9f746e330187", cat: "home", for: ["home", "her"], saves: 192, badge: ["Woven since 1897", "green"], wrap: true, desc: "A pair of striped Irish linen cushion covers, woven on restored Victorian looms.", why: "Softens with every wash. A proper heirloom textile.", pairs: ["p3", "p13"] },
    { id: "p18", name: "Spun Brass Pendant Light", maker: "tygwyn", price: 145, img: "1540932239986-30128078f3c5", cat: "home", for: ["home"], saves: 128, badge: ["Made in Wales", ""], wrap: false, desc: "A spun-brass pendant, hand-turned in Snowdonia. Develops a warm patina with age.", why: "The housewarming gift they’ll see every single day.", pairs: ["p9", "p17"] },
    { id: "p19", name: "Woven Willow Dog Bed", maker: "withy", price: 78, img: "1600369671236-e74521d4b6ad", cat: "home", for: ["dog", "home"], saves: 164, badge: ["For the dog lover", ""], wrap: false, desc: "A deep willow basket woven on the Somerset Levels, with a wool cushion.", why: "The only gift the dog will thank you for.", pairs: ["p15", "p17"] },
    { id: "p20", name: "The Great British Hamper", maker: "wren", price: 150, img: "1607344645866-009c320b63e0", cat: "food", for: ["food", "him", "her"], saves: 151, badge: ["Hand-packed", "green"], wrap: true, desc: "Honey, shortbread, tea, chocolate and a single malt miniature, hand-packed in a willow hamper.", why: "Six makers in one box. The ultimate thank-you.", pairs: ["p5", "p11"] }
  ];
  const byId = Object.fromEntries(P.map((p) => [p.id, p]));
  const XMAS = ["p20", "p5", "p11", "p3", "p15", "p1", "p4", "p17"]; // gifts in the Christmas guide
  const BRANDS = ["thornbury", "ashcombe", "hearth", "kestrel", "harlow", "wren", "lagan", "tygwyn"]; // brands in the Featured brands grid
  const heartSVG = '<svg viewBox="0 0 24 24"><path d="M12 21s-7-4.4-9.3-9A5.3 5.3 0 0112 6a5.3 5.3 0 019.3 6c-2.3 4.6-9.3 9-9.3 9z"/></svg>';
  const extSVG = '<svg viewBox="0 0 24 24" style="width:14px;height:14px"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/></svg>';

  /* =================== SMOOTH SCROLL =================== */
  let lenis = null;
  if (window.Lenis && !reduced) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    if (hasGSAP) { lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    else { const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  }
  const hdr = $("#hdr");
  function scrollToEl(target, cb) {
    const el = typeof target === "string" ? $(target) : target;
    if (!el) return;
    const off = -(hdr.offsetHeight - 1);
    if (lenis) lenis.scrollTo(el, { offset: off, duration: 1.4, onComplete: cb });
    else { scrollTo({ top: el.getBoundingClientRect().top + scrollY + off, behavior: "smooth" }); if (cb) setTimeout(cb, 700); }
  }
  let locks = 0;
  function lock(on) {
    locks = Math.max(0, locks + (on ? 1 : -1));
    const l = locks > 0;
    document.body.style.overflow = l ? "hidden" : "";
    if (lenis) l ? lenis.stop() : lenis.start();
  }

  /* =================== HEADER =================== */
  const hero = $(".hero"), mbar = $("#mbar");
  let lastY = 0;
  function onScroll() {
    const y = scrollY;
    const heroEnd = hero.offsetHeight;
    const megaOpen = hdr.classList.contains("mega-open");
    hdr.classList.toggle("is-solid", y > 40 || megaOpen || !$("#mmenu").hidden);
    hdr.classList.toggle("is-hidden", y > heroEnd && y > lastY + 2 && !megaOpen && $("#mmenu").hidden);
    if (y < lastY - 2) hdr.classList.remove("is-hidden");
    mbar.classList.toggle("is-on", y > heroEnd * 0.55);
    lastY = y;
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const megaBtn = $("#megaBtn"), mega = $("#mega");
  let megaT;
  const setMega = (o) => { hdr.classList.toggle("mega-open", o); megaBtn.setAttribute("aria-expanded", o); onScroll(); };
  [megaBtn, mega].forEach((el) => {
    el.addEventListener("mouseenter", () => { if (!desktop()) return; clearTimeout(megaT); setMega(true); });
    el.addEventListener("mouseleave", () => { megaT = setTimeout(() => setMega(false), 180); });
  });
  megaBtn.addEventListener("click", () => setMega(!hdr.classList.contains("mega-open")));

  const burger = $("#burger"), mmenu = $("#mmenu");
  burger.addEventListener("click", () => {
    const open = mmenu.hidden;
    mmenu.hidden = !open;
    burger.setAttribute("aria-expanded", open);
    document.documentElement.classList.toggle("menu-open", open);
    if (open) mmenu.style.top = hdr.offsetHeight + "px";
    lock(open);
    onScroll();
  });
  function closeMenus() {
    setMega(false);
    if (!mmenu.hidden) { mmenu.hidden = true; burger.setAttribute("aria-expanded", false); document.documentElement.classList.remove("menu-open"); lock(false); onScroll(); }
  }

  /* =================== SEASONAL COUNTDOWN + OCCASIONS =================== */
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const yr = today.getFullYear();
  const nextDate = (m, d) => { let t = new Date(yr, m, d); if (t < today) t = new Date(yr + 1, m, d); return t; };
  const fromTable = (tab) => { for (const y of [yr, yr + 1]) { const v = tab[y]; if (v) { const t = new Date(y, v[0], v[1]); if (t >= today) return t; } } return null; };
  const OCC = [
    { name: "Christmas", date: nextDate(11, 25), f: "all" },
    { name: "Burns Night", date: nextDate(0, 25), f: "food" },
    { name: "Valentine’s Day", date: nextDate(1, 14), f: "her" },
    { name: "Mother’s Day", date: fromTable({ 2026: [2, 15], 2027: [2, 7], 2028: [2, 26] }), f: "her" },
    { name: "Father’s Day", date: fromTable({ 2026: [5, 21], 2027: [5, 20], 2028: [5, 18] }), f: "him" }
  ].filter((o) => o.date).map((o) => ({ ...o, days: Math.round((o.date - today) / 864e5) })).sort((a, b) => a.days - b.days).slice(0, 4);
  const inDays = (n) => (n === 0 ? "Today" : n === 1 ? "Tomorrow" : `In ${n} days`);
  if (OCC[0]) {
    const o = OCC[0];
    $("#countdown").innerHTML = o.days === 0 ? `Happy ${o.name}! Gifts for next time are below.` : `${o.name} is in <b>${o.days} day${o.days > 1 ? "s" : ""}</b>. Many makers still ship in time.`;
  }
  $("#occRow").innerHTML = OCC.map((o, i) => `<a class="ocard ${i ? "" : "ocard--next"}" href="#gifts" data-filter-link="${o.f}">
      <div class="ocard__date"><b>${o.date.getDate()}</b><span>${o.date.toLocaleString("en-GB", { month: "short" })}</span></div>
      <h3>${o.name}</h3><span class="ocard__left">${inDays(o.days)}</span><span class="ocard__go">Shop gifts →</span></a>`).join("");

  /* =================== HERO INTRO + PARALLAX =================== */
  if (hasGSAP && !reduced) {
    gsap.set("[data-line]", { yPercent: 110 });
    gsap.set("[data-rise]", { opacity: 0, y: 24 });
    gsap.set("[data-tile]", { opacity: 0, scale: 0.94 });
    const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.1 });
    tl.to("[data-line]", { yPercent: 0, duration: 1.3, stagger: 0.1 })
      .to("[data-tile]", { opacity: 1, scale: 1, duration: 1.4, stagger: 0.08, clearProps: "transform" }, 0.1)
      .to("[data-rise]", { opacity: 1, y: 0, duration: 1, stagger: 0.07, clearProps: "transform" }, 0.35);
    gsap.utils.toArray("[data-par]").forEach((img) => gsap.fromTo(img, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: img.parentNode, start: "top bottom", end: "bottom top", scrub: true } }));
  }

  /* =================== COUNTERS =================== */
  $$("[data-count]").forEach((c) => {
    if (!hasGSAP || reduced) { c.textContent = c.dataset.count; return; }
    const o = { v: 0 };
    ScrollTrigger.create({ trigger: c, start: "top 95%", once: true, onEnter: () => gsap.to(o, { v: +c.dataset.count, duration: 2, ease: "power2.out", onUpdate: () => (c.textContent = Math.round(o.v)) }) });
  });

  /* =================== GIFT CONCIERGE =================== */
  const answers = { who: "her", love: "cosy", budget: "75" };
  const labels = { who: "my partner", love: "cosy nights in", budget: "£75" };
  // Open the list upwards when there is not enough room below it
  function placeList(pk) {
    const ul = $(".pick__list", pk), r = pk.getBoundingClientRect(), bar = $(".mbar");
    const floor = bar && bar.offsetHeight ? Math.min(innerHeight, bar.getBoundingClientRect().top) : innerHeight;
    const below = floor - r.bottom - 30, above = r.top - Math.max(0, hdr.getBoundingClientRect().bottom) - 50;
    ul.style.maxHeight = "";
    const up = ul.offsetHeight > below && above > below;
    pk.classList.toggle("is-up", up);
    ul.style.maxHeight = Math.max(150, up ? above : below) + "px";
  }
  $$(".pick").forEach((pk) => {
    const btn = $(".pick__btn", pk), key = pk.dataset.pick;
    $$("li", pk)[0] && $$("li", pk).forEach((li) => { if (li.textContent === labels[key]) li.classList.add("is-sel"); });
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = !pk.classList.contains("is-open");
      $$(".pick").forEach((x) => { x.classList.remove("is-open"); $(".pick__btn", x).setAttribute("aria-expanded", false); });
      if (open) placeList(pk);
      pk.classList.toggle("is-open", open); btn.setAttribute("aria-expanded", open);
    });
    $$("li", pk).forEach((li) => li.addEventListener("click", (e) => {
      e.stopPropagation();
      answers[key] = li.dataset.v; labels[key] = li.textContent;
      $("span", btn).textContent = li.textContent;
      $$("li", pk).forEach((x) => x.classList.toggle("is-sel", x === li));
      pk.classList.remove("is-open"); btn.setAttribute("aria-expanded", false);
      if (hasGSAP) gsap.fromTo($("span", btn), { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" });
    }));
  });
  document.addEventListener("click", () => $$(".pick.is-open").forEach((x) => x.classList.remove("is-open")));

  let cMatches = [];
  $("#concierge").addEventListener("submit", (e) => {
    e.preventDefault();
    const max = +answers.budget, who = answers.who;
    const loveCat = { cosy: ["home", "well"], style: ["style"], taste: ["food"], craft: ["home", "style"], well: ["well", "home"] }[answers.love];
    const score = (p) => (p.for.includes(who) ? 4 : 0) + (loveCat.includes(p.cat) ? 3 : 0) + (p.price <= max ? 3 + (p.price / max) : -6) + p.saves / 1000;
    cMatches = P.slice().sort((a, b) => score(b) - score(a)).slice(0, 4);
    const under = max < 999 ? `, all under <em>${labels.budget}</em>` : "";
    const fits = cMatches.some((p) => p.for.includes(who)), note = $("#cresNote");
    $("#cresTitle").innerHTML = fits ? `Four gifts for <em>${labels.who}</em>, who loves <em>${labels.love}</em>${under}.` : `Four other ideas${under}.`;
    note.hidden = fits;
    if (!fits) {
      const near = P.filter((p) => p.for.includes(who)).sort((a, b) => a.price - b.price)[0];
      note.innerHTML = `We do not have a gift for ${labels.who} under ${labels.budget} yet.` + (near ? ` The closest is the <button class="ulink" type="button" data-quick="${near.id}">${near.name}</button> at ${gbp(near.price)}.` : "");
    }
    $("#cresGrid").innerHTML = cMatches.map((p, i) => card(p, i === 0 && fits ? "Best match" : "")).join("");
    syncHearts();
    openModal($("#cres"));
  });
  $("#cresSave").addEventListener("click", () => { cMatches.forEach((p) => toggleList(p.id, true)); closeModal($("#cres")); toast(`<b>${cMatches.length} gifts saved</b> to your Gift List <button type="button" data-open-list-toast>View list</button>`, 3600); });
  $("#cresEdit").addEventListener("click", () => { closeModal($("#cres")); setTimeout(() => focusConcierge(), 400); });
  function focusConcierge() {
    closeMenus(); closeAllModals(); if (drawer.classList.contains("is-open")) closeDrawer();
    const go = () => {
      const c = $("#concierge");
      if (hasGSAP) gsap.fromTo(c, { boxShadow: "0 0 0 0 rgba(201,164,92,.7)" }, { boxShadow: "0 0 0 18px rgba(201,164,92,0)", duration: 1.2, repeat: 1 });
      setTimeout(() => $(".pick__btn").click(), 250);
    };
    if (scrollY < 60) go(); else scrollToEl("#top", go);
  }

  /* =================== GIFT GRID =================== */
  function card(p, flag) {
    const m = MAKERS[p.maker];
    return `<article class="card" data-id="${p.id}">
      <div class="card__media">
        <img src="${U(p.img, 700)}" alt="${p.name} by ${m.name}" loading="lazy">
        ${flag ? `<span class="cres__match">${flag}</span>` : p.badge ? `<span class="card__badge ${p.badge[1] ? "b-" + p.badge[1] : ""}">${p.badge[0]}</span>` : ""}
        <button class="heart" type="button" data-heart="${p.id}" aria-pressed="false" aria-label="Save to Gift List">${heartSVG}</button>
        <span class="card__made">◆ ${m.place.split(",")[0]}</span>
        <div class="card__hover"><button type="button" data-quick="${p.id}">Quick look</button><button type="button" data-buy="${p.id}">View at maker</button></div>
      </div>
      <div class="card__body">
        <p class="card__maker">${m.name}</p>
        <h3 class="card__name"><button type="button" data-quick="${p.id}">${p.name}</button></h3>
        <div class="card__row"><span class="card__price">${gbp(p.price)}</span><span class="card__proof">${heartSVG} ${p.saves} saves</span><button class="card__buy" type="button" data-buy="${p.id}">View at maker ${extSVG}</button></div>
      </div>
    </article>`;
  }
  const grid = $("#grid");
  let filter = "all", sort = "pop", shown = 8;
  function match(p, f) {
    if (f === "all") return true;
    if (f === "xmas") return XMAS.includes(p.id);
    if (f === "u50") return p.price < 50;
    if (f === "u100") return p.price < 100;
    if (f === "lux") return p.price >= 150;
    if (f.startsWith("maker:")) return p.maker === f.slice(6);
    if (["style", "well"].includes(f)) return p.cat === f;
    if (["home", "food"].includes(f)) return p.cat === f || p.for.includes(f);
    return p.for.includes(f);
  }
  function renderGrid(anim) {
    let items = P.filter((p) => match(p, filter));
    if (sort === "pop") items.sort((a, b) => b.saves - a.saves);
    if (sort === "low") items.sort((a, b) => a.price - b.price);
    if (sort === "high") items.sort((a, b) => b.price - a.price);
    const total = items.length;
    items = items.slice(0, shown);
    grid.innerHTML = items.map((p) => card(p)).join("");
    $("[data-shown]").textContent = items.length;
    $("#meterBar").style.width = (items.length / Math.max(total, 1)) * 100 + "%";
    $("#loadMore").hidden = items.length >= total;
    syncHearts();
    if (anim && hasGSAP && !reduced) gsap.from(".grid .card", { y: 40, opacity: 0, duration: 0.8, stagger: 0.06, ease: "expo.out", clearProps: "all" });
    if (hasGSAP) ScrollTrigger.refresh();
  }
  const tabLine = $("#tabLine");
  function moveLine() { const on = $(".tab.is-on"); if (!on) { tabLine.style.width = 0; return; } tabLine.style.width = on.offsetWidth + "px"; tabLine.style.transform = `translateX(${on.offsetLeft}px)`; }
  // Filters that have no tab of their own show their name above the grid
  const FNAMES = { xmas: "Christmas gifts", dog: "gifts for dog lovers", u100: "gifts under £100", lux: "heirloom gifts, £150+", well: "wellbeing & grooming" };
  function setFilter(f, scroll) {
    filter = f; shown = 8;
    $$(".tab").forEach((t) => t.classList.toggle("is-on", t.dataset.filter === f));
    const name = f.startsWith("maker:") ? MAKERS[f.slice(6)].name : FNAMES[f];
    $("#gfilter").hidden = !name; $("#gfilterName").textContent = name || "";
    moveLine(); renderGrid(true);
    if (scroll) scrollToEl("#gifts");
  }
  $$(".tab").forEach((t) => t.addEventListener("click", () => setFilter(t.dataset.filter)));
  $("#gfilterClear").addEventListener("click", () => setFilter("all"));
  $("#sortSel").addEventListener("change", (e) => { sort = e.target.value; renderGrid(true); });
  $("#loadMore").addEventListener("click", () => { shown += 8; renderGrid(true); });
  addEventListener("resize", moveLine);

  /* =================== FEATURED BRANDS =================== */
  $("#brandGrid").innerHTML = BRANDS.map((key) => {
    const m = MAKERS[key], n = P.filter((p) => p.maker === key).length;
    return `<a class="brand" href="#gifts" data-filter-link="maker:${key}">
      <span class="brand__img"><img src="${U(m.img, 600)}" alt="" loading="lazy"><span class="brand__logo"><b>${m.name}</b><small>Est. ${m.est}</small></span></span>
      <span class="brand__row"><span>${m.place.split(",")[0]}</span><span class="brand__go">${n} gift${n > 1 ? "s" : ""} →</span></span></a>`;
  }).join("");

  /* =================== GLOBAL CLICK DELEGATION =================== */
  document.addEventListener("click", (e) => {
    const t = e.target;
    const fl = t.closest("[data-filter-link]");
    if (fl) { e.preventDefault(); closeMenus(); closeAllModals(); if (drawer.classList.contains("is-open")) closeDrawer(); setFilter(fl.dataset.filterLink, true); return; }
    if (t.closest("[data-open-concierge]")) { e.preventDefault(); focusConcierge(); return; }
    if (t.closest("[data-open-list]") || t.closest("[data-open-list-toast]")) { openDrawer(); return; }
    const h = t.closest("[data-heart]");
    if (h) { const on = toggleList(h.dataset.heart); h.classList.remove("pop"); void h.offsetWidth; h.classList.add("pop"); toast(on ? `<b>Saved</b> to your Gift List <button type="button" data-open-list-toast>View list</button>` : "Removed from your Gift List"); return; }
    const b = t.closest("[data-buy]"); if (b) { clickOut(b.dataset.buy); return; }
    const q = t.closest("[data-quick]"); if (q) { if (!$("#cres").hidden) closeModal($("#cres")); closeSearch(); openQuick(q.dataset.quick); return; }
    const a = t.closest('a[href^="#"]');
    if (a && a.getAttribute("href").length > 1) { const el = $(a.getAttribute("href")); if (el) { e.preventDefault(); closeMenus(); scrollToEl(el); } }
  });

  /* =================== GIFT LIST =================== */
  const KEY = "ba2_giftlist";
  let list = [];
  try { list = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) {}
  list = list.filter((x) => byId[x.id]);
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {} };
  const inList = (id) => list.some((x) => x.id === id);
  function toggleList(id, force) {
    const has = inList(id), want = force === undefined ? !has : force;
    if (want && !has) list.push({ id, for: "" });
    if (!want && has) list = list.filter((x) => x.id !== id);
    save(); syncHearts(); renderList();
    if (want && !has) $$(".bagcount, .mbar__b b").forEach((b) => { b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); });
    return want;
  }
  function syncHearts() {
    $$("[data-heart]").forEach((h) => { const on = inList(h.dataset.heart); h.classList.toggle("is-on", on); h.setAttribute("aria-pressed", on); h.setAttribute("aria-label", on ? "Remove from Gift List" : "Save to Gift List"); });
    $$("[data-list-count]").forEach((c) => (c.textContent = list.length));
    const qs = $("#qvSave"); if (qs.dataset.id) qs.innerHTML = inList(qs.dataset.id) ? "♥ Saved to your Gift List" : "♡ Save to Gift List";
  }
  const drawer = $("#drawer"), scrim = $("#scrim");
  let lastFocus;
  function openDrawer() {
    closeMenus(); closeAllModals();
    if (drawer.classList.contains("is-open")) return;
    lastFocus = document.activeElement;
    scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add("is-on"));
    drawer.classList.add("is-open"); drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
    clearTimeout(toastT); toastEl.classList.remove("is-on"); // the list is open now, so drop any "Saved" message
    lock(true);
    if (hasGSAP && !reduced) gsap.from("#drawer .ditem, #drawer .drawer__empty", { x: 40, opacity: 0, duration: 0.8, stagger: 0.07, delay: 0.25, ease: "expo.out", clearProps: "all" });
    setTimeout(() => $(".xbtn", drawer).focus(), 350);
  }
  function closeDrawer() {
    if (!drawer.classList.contains("is-open")) return;
    drawer.classList.remove("is-open"); drawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("drawer-open");
    scrim.classList.remove("is-on"); setTimeout(() => (scrim.hidden = true), 500);
    lock(false);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  $("[data-close]", drawer).addEventListener("click", closeDrawer);
  scrim.addEventListener("click", closeDrawer);
  function renderList() {
    const items = list.map((x) => ({ ...byId[x.id], for_: x.for }));
    drawer.classList.toggle("is-empty", !items.length);
    $("#listEmpty").hidden = !!items.length;
    $("#listItems").innerHTML = items.map((p) => {
      const m = MAKERS[p.maker];
      return `<li class="ditem"><img src="${U(p.img, 240)}" alt="">
        <div>
          <div class="ditem__top"><div><small>${m.name}</small><h4>${p.name}</h4></div><button class="ditem__rm" type="button" data-rm="${p.id}" aria-label="Remove ${p.name}">×</button></div>
          <div class="ditem__mid"><select class="ditem__for" data-for="${p.id}" aria-label="Who is this gift for?">${["", "Partner", "Mum", "Dad", "Sister", "Brother", "Friend", "Colleague", "Me"].map((o) => `<option value="${o}" ${o === p.for_ ? "selected" : ""}>${o ? "For " + o : "Who’s it for?"}</option>`).join("")}</select><span class="ditem__price">${gbp(p.price)}</span></div>
          <div class="ditem__bot"><span class="ditem__note">${p.wrap ? "✦ Gift wrap available" : "◆ " + m.place.split(",")[0]}</span><button class="ditem__buy" type="button" data-buy="${p.id}">Buy from maker →</button></div>
        </div></li>`;
    }).join("");
    $("#listTotal").textContent = gbp(items.reduce((s, p) => s + p.price, 0));
    const n = items.length;
    $("#goalBar").style.width = Math.min(100, (n / 5) * 100) + "%";
    $$(".goal__track i").forEach((i, k) => i.classList.toggle("hit", n >= (k ? 5 : 3)));
    $("#goalTxt").innerHTML = n >= 5 ? "<b>Both rewards unlocked!</b> Email your list below to receive them." : n >= 3 ? `<b>Gift tags unlocked!</b> Save ${5 - n} more for our hand-wrapping guide.` : `Save <b>${3 - n} more gift${3 - n > 1 ? "s" : ""}</b> to unlock free printable gift tags`;
    let ups = [];
    items.forEach((p) => p.pairs.forEach((id) => { if (!inList(id) && !ups.includes(id)) ups.push(id); }));
    P.slice().sort((a, b) => b.saves - a.saves).forEach((p) => { if (ups.length < 6 && !inList(p.id) && !ups.includes(p.id)) ups.push(p.id); });
    $("#upsTitle").textContent = n ? "Pairs beautifully with" : "Most-loved right now";
    $("#upsRail").innerHTML = ups.slice(0, 6).map((id) => { const p = byId[id]; return `<div class="up"><div class="up__img"><img src="${U(p.img, 320)}" alt="${p.name}" loading="lazy"><button type="button" data-add="${p.id}" aria-label="Add ${p.name}">+</button></div><b>${p.name}</b><small>${MAKERS[p.maker].name} · ${gbp(p.price)}</small></div>`; }).join("");
  }
  drawer.addEventListener("click", (e) => {
    const rm = e.target.closest("[data-rm]"); if (rm) toggleList(rm.dataset.rm, false);
    const add = e.target.closest("[data-add]"); if (add) { toggleList(add.dataset.add, true); toast("<b>Added</b> to your Gift List"); }
  });
  drawer.addEventListener("change", (e) => { const s = e.target.closest("[data-for]"); if (s) { const it = list.find((x) => x.id === s.dataset.for); if (it) { it.for = s.value; save(); } } });
  $("#shareList").addEventListener("click", async () => {
    const text = "My British Artisans Gift List:\n" + list.map((x) => { const p = byId[x.id]; return `• ${p.name} (${MAKERS[p.maker].name}) ${gbp(p.price)}${x.for ? " for " + x.for : ""}`; }).join("\n");
    try { if (navigator.share) await navigator.share({ title: "My Gift List", text }); else { await navigator.clipboard.writeText(text); toast("<b>Copied.</b> Paste your Gift List anywhere to share it"); } } catch (e) {}
  });
  $("#buyAll").addEventListener("click", () => { const n = new Set(list.map((x) => byId[x.id].maker)).size; toast(`<span class="spin"></span>Opening <b>${n} maker shop${n > 1 ? "s" : ""}</b> in new tabs…`, 3200); });
  function clickOut(id) {
    const p = byId[id], m = MAKERS[p.maker];
    if (!inList(id)) toggleList(id, true);
    toast(`<span class="spin"></span>Taking you to <b>${m.name}</b>… saved to your Gift List so you can find it again`, 3400);
    // Live build: window.open(product.metafields.custom.external_url, "_blank", "noopener") — affiliate-ready
  }

  /* =================== TOAST =================== */
  const toastEl = $("#toast"); let toastT;
  function toast(html, ms = 2600) { toastEl.innerHTML = html; toastEl.style.setProperty("--foot", $(".drawer__foot").offsetHeight + "px"); toastEl.classList.add("is-on"); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("is-on"), ms); }

  /* =================== MODALS =================== */
  function openModal(m) { if (!m.hidden) return; lastFocus = document.activeElement; m.hidden = false; requestAnimationFrame(() => m.classList.add("is-on")); lock(true); setTimeout(() => $(".modal__x", m)?.focus(), 250); }
  function closeModal(m) { if (m.hidden) return; m.classList.remove("is-on"); setTimeout(() => (m.hidden = true), 420); lock(false); lastFocus?.focus?.({ preventScroll: true }); }
  function closeAllModals() { $$(".modal").forEach((m) => !m.hidden && closeModal(m)); closeSearch(); }
  $$(".modal").forEach((m) => m.addEventListener("click", (e) => { if (e.target === m || e.target.closest("[data-close]")) closeModal(m); }));
  addEventListener("keydown", (e) => { if (e.key !== "Escape") return; $$(".modal").forEach((m) => !m.hidden && closeModal(m)); closeDrawer(); closeSearch(); closeMenus(); $$(".pick.is-open").forEach((x) => x.classList.remove("is-open")); });
  function openQuick(id) {
    const p = byId[id], m = MAKERS[p.maker];
    $("#qvImg").src = U(p.img, 1100); $("#qvImg").alt = p.name;
    $("#qvMade").textContent = "◆ Made in " + m.place;
    $("#qvMaker").textContent = m.name;
    $("#qvTitle").textContent = p.name;
    $("#qvPrice").textContent = gbp(p.price);
    $("#qvDesc").textContent = p.desc;
    $("#qvWhy").textContent = p.why;
    $("#qvMeta").innerHTML = [`${m.name}, est. ${m.est}`, m.nation, p.wrap ? "Maker offers gift-wrap" : "Ships direct from maker", `${p.saves} saves this month`].map((t) => `<li>${t}</li>`).join("");
    $("#qvBuy").innerHTML = `View at ${m.name} ${extSVG}`; $("#qvBuy").dataset.buy = id;
    $("#qvSave").dataset.id = id;
    $("#qvPairs").innerHTML = p.pairs.map((pid) => { const q = byId[pid]; return `<button class="qpair" type="button" data-quick="${pid}"><img src="${U(q.img, 120)}" alt=""><span><b>${q.name}</b><span>${gbp(q.price)}</span></span></button>`; }).join("");
    syncHearts();
    const m2 = $("#qv"); if (!m2.hidden) { $(".modal__box", m2).scrollTop = 0; return; }
    openModal(m2);
  }
  $("#qvSave").addEventListener("click", (e) => { const on = toggleList(e.currentTarget.dataset.id); toast(on ? "<b>Saved</b> to your Gift List" : "Removed from your Gift List"); });

  /* =================== SEARCH =================== */
  const search = $("#search"), sInput = $("#sInput");
  function openSearch() { closeMenus(); search.hidden = false; lock(true); renderSearch(""); setTimeout(() => sInput.focus(), 60); }
  function closeSearch() { if (search.hidden) return; search.hidden = true; lock(false); }
  $("#searchBtn").addEventListener("click", openSearch);
  search.addEventListener("click", (e) => { if (e.target === search || e.target.closest("[data-close]")) closeSearch(); });
  // Words shoppers use that are not in the product text
  const SYN = { whisky: ["malt"], whiskey: ["malt"], scotch: ["malt"], bag: ["crossbody", "weekender"], handbag: ["crossbody"], earring: ["hoop"], jewellery: ["pearl", "gold"], jewelry: ["pearl", "gold"], lamp: ["pendant"], biscuit: ["shortbread"], sweet: ["chocolate", "honey"] };
  const WHO = { him: "him", his: "him", men: "him", man: "him", dad: "him", father: "him", brother: "him", husband: "him", boyfriend: "him", grandad: "him", her: "her", women: "her", woman: "her", mum: "her", mother: "her", sister: "her", wife: "her", girlfriend: "her", gran: "her", foodie: "food" };
  const SKIP = new Set("a an and the for of in from to with my or some gift present idea something under below less than up lover".split(" "));
  const plain = (t) => " " + t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f’']/g, "").replace(/[^a-z0-9]+/g, " ").trim() + " ";
  const single = (w) => (/(ch|sh|ss|x)es$/.test(w) ? w.slice(0, -2) : w.length > 3 ? w.replace(/s$/, "") : w);
  const HAY = Object.fromEntries(P.map((p) => { const m = MAKERS[p.maker]; return [p.id, plain([p.name, m.name, m.place, m.nation, p.cat, p.desc, XMAS.includes(p.id) ? "christmas" : ""].join(" "))]; }));
  function findGifts(q) {
    const price = q.match(/(?:under|below|less than|up to)\s*£?\s*(\d+)|£\s*(\d+)/);
    const max = price ? +(price[1] || price[2]) : Infinity;
    const words = plain(price ? q.replace(price[0], " ") : q).trim().split(" ").map((w) => (WHO[w] ? w : single(w))).filter((w) => w && !SKIP.has(w));
    const hit = (p, w) => { const who = WHO[w]; return who ? p.for.includes(who) : [w, ...(SYN[w] || [])].some((x) => HAY[p.id].includes(" " + x)); };
    const pool = P.filter((p) => p.price < max).map((p) => ({ p, n: words.filter((w) => hit(p, w)).length }));
    const all = pool.filter((x) => x.n === words.length);
    // No gift matches every word: show the ones that match the most
    return (all.length ? all : pool.filter((x) => x.n).sort((a, b) => b.n - a.n)).map((x) => x.p);
  }
  function renderSearch(q) {
    q = q.trim().toLowerCase();
    const res = q ? findGifts(q) : P.slice().sort((a, b) => b.saves - a.saves).slice(0, 4);
    $("#sRes").innerHTML = (q ? "" : '<p class="search__lbl">Trending gifts</p>') + (res.length ? res.slice(0, 8).map((p) => `<button class="sres" type="button" data-quick="${p.id}"><img src="${U(p.img, 320)}" alt="" loading="lazy"><b>${p.name}</b><small>${MAKERS[p.maker].name} · ${gbp(p.price)}</small></button>`).join("") : `<p class="search__empty">No matches for “${q.replace(/[<>&]/g, "")}” yet. Try the <button class="ulink" type="button" data-open-concierge>Gift Concierge</button>.</p>`);
  }
  sInput.addEventListener("input", () => renderSearch(sInput.value));
  $$(".search__tags button").forEach((b) => b.addEventListener("click", () => { sInput.value = b.textContent; renderSearch(b.textContent); }));

  /* =================== MAP OF MAKERS (list + map) =================== */
  (function map() {
    const svg = $("#ukmap"), D = window.BA_MAP, mlist = $("#mlist"); if (!D) return;
    const k = Math.cos((55.5 * Math.PI) / 180), S = 1000 / (60.95 - 49.8);
    const proj = ([lon, lat]) => [((lon + 10.6) * k) * S, (60.95 - lat) * S];
    const dots = (str, cls) => str.split(" ").map((p) => { const [x, y] = p.split(","); return `<circle class="d ${cls}" cx="${x}" cy="${y}" r="2.6" style="--dl:${Math.round(y * 1.2 + (x % 7) * 20)}ms"/>`; }).join("");
    let html = `<g>${dots(D.ie, "ie")}${dots(D.uk, "uk")}</g><g>`;
    Object.entries(MAKERS).forEach(([key, m]) => {
      const [x, y] = proj(m.ll);
      html += `<g class="pin" data-key="${key}" data-nation="${m.nation}" transform="translate(${x.toFixed(0)},${y.toFixed(0)})" tabindex="0" role="button" aria-label="${m.name}, ${m.place}"><circle class="p" r="7"/><circle class="c" r="7"/></g>`;
    });
    svg.innerHTML = html + "</g>";
    mlist.innerHTML = Object.entries(MAKERS).map(([key, m]) => `<li data-key="${key}" data-nation="${m.nation}"><button type="button"><img src="${U(m.img, 120)}" alt="" loading="lazy"><span><b>${m.name}</b><small>${m.place.split(",")[0]}</small></span><i>${m.nation === "Northern Ireland" ? "N. Ireland" : m.nation}</i></button></li>`).join("");
    const pins = $$(".pin", svg), items = $$("li", mlist), dotsEls = $$(".d.uk", svg);
    let cur = null, auto = true, autoT;
    function show(key, fromAuto) {
      cur = key; const m = MAKERS[key];
      pins.forEach((p) => p.classList.toggle("is-on", p.dataset.key === key));
      items.forEach((li) => li.classList.toggle("is-on", li.dataset.key === key));
      const [px, py] = proj(m.ll);
      dotsEls.forEach((d) => d.classList.toggle("lit", Math.hypot(d.cx.baseVal.value - px, d.cy.baseVal.value - py) < 42));
      const count = P.filter((p) => p.maker === key).length;
      const c = $("#mcard");
      c.classList.remove("swap"); void c.offsetWidth; c.classList.add("swap");
      c.innerHTML = `<div class="mcard__img"><img src="${U(m.img, 300)}" alt="Work by ${m.name}"></div>
        <div><small>${m.nation} · Est. ${m.est}</small><h3>${m.name}</h3><p>${m.blurb}</p></div>
        <div class="mcard__btns"><a class="btn btn--dark" href="#gifts" data-filter-link="maker:${key}">See ${count} gift${count > 1 ? "s" : ""}</a><button class="ulink" type="button" data-next-maker>Next maker →</button></div>`;
      const li = items.find((x) => x.dataset.key === key);
      if (li && fromAuto) mlist.scrollTo({ top: li.offsetTop - 8, left: li.offsetLeft - 8, behavior: "smooth" });
    }
    const visible = () => pins.filter((p) => !p.classList.contains("is-off")).map((p) => p.dataset.key);
    const next = (a) => { const v = visible(); show(v[(v.indexOf(cur) + 1) % v.length], a); };
    const pick = (key) => { auto = false; show(key); };
    pins.forEach((p) => {
      p.addEventListener("click", () => pick(p.dataset.key));
      p.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(p.dataset.key); } });
    });
    items.forEach((li) => $("button", li).addEventListener("click", () => pick(li.dataset.key)));
    $("#mcard").addEventListener("click", (e) => { if (e.target.closest("[data-next-maker]")) { auto = false; next(true); } });
    $$("#nations button").forEach((b) => b.addEventListener("click", () => {
      auto = false;
      $$("#nations button").forEach((x) => x.classList.toggle("is-on", x === b));
      const n = b.dataset.nation;
      pins.forEach((p) => p.classList.toggle("is-off", n !== "all" && p.dataset.nation !== n));
      items.forEach((li) => li.classList.toggle("is-off", n !== "all" && li.dataset.nation !== n));
      show(visible()[0], true);
    }));
    show("thornbury");
    new IntersectionObserver(([en], o) => { if (en.isIntersecting) { svg.classList.add("is-in"); o.disconnect(); } }, { threshold: 0.15 }).observe(svg);
    new IntersectionObserver(([en]) => { clearInterval(autoT); if (en.isIntersecting) autoT = setInterval(() => auto && next(true), 4000); }, { threshold: 0.35 }).observe($("#map"));
  })();

  /* =================== GIFT JOURNEY (how it works) =================== */
  const jWrap = $("#jsteps"), jBg = $("#jpathBg"), jFg = $("#jpathFg"), jTok = $("#jtoken"), jSteps = $$(".jstep");
  let jLen = 0, jStops = [], jProg = 0;
  const buildJourney = () => {
    if (!jWrap) return;
    const r = jWrap.getBoundingClientRect(), vertical = innerWidth <= 1024;
    const pts = jSteps.map((s) => { const b = s.querySelector(".jstep__img").getBoundingClientRect(); return [b.left - r.left + b.width / 2, b.top - r.top + b.height / 2]; });
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
      if (vertical) { const k = (y1 - y0) * 0.5, sw = i % 2 ? 70 : -70; d += ` C${x0 + sw},${y0 + k} ${x1 + sw},${y1 - k} ${x1},${y1}`; }
      else { const k = (x1 - x0) * 0.55; d += ` C${x0 + k},${y0} ${x1 - k},${y1} ${x1},${y1}`; }
    }
    jBg.setAttribute("d", d); jFg.setAttribute("d", d);
    jLen = jFg.getTotalLength();
    // where along the path each step centre sits
    jStops = pts.map(([x, y]) => { let best = 0, bd = 1e9; for (let l = 0; l <= jLen; l += 4) { const p = jFg.getPointAtLength(l), dd = (p.x - x) ** 2 + (p.y - y) ** 2; if (dd < bd) { bd = dd; best = l; } } return best / jLen; });
    jFg.style.strokeDasharray = jLen; setJourney(jProg);
  };
  const setJourney = (t) => {
    jProg = t; if (!jLen) return;
    jFg.style.strokeDashoffset = jLen * (1 - t);
    const p = jFg.getPointAtLength(jLen * t);
    jTok.style.transform = `translate(${p.x}px,${p.y}px)`;
    jSteps.forEach((s, i) => s.classList.toggle("is-on", t >= jStops[i] - 0.02));
  };
  if (jWrap) {
    buildJourney();
    addEventListener("resize", () => requestAnimationFrame(buildJourney));
    addEventListener("load", buildJourney);
    $$(".jstep img").forEach((im) => im.addEventListener("load", buildJourney, { once: true }));
    if (hasGSAP && !reduced) {
      ScrollTrigger.create({ trigger: jWrap, start: "top 70%", end: "bottom 60%", scrub: 0.6, onUpdate: (st) => setJourney(st.progress) });
    } else setJourney(1);
  }

  /* =================== SHOPFRONT HOUSES (categories) =================== */
  $$("[data-peek]").forEach((box) => {
    const top = P.filter((p) => p.cat === box.dataset.peek).sort((a, b) => b.saves - a.saves).slice(0, 3);
    box.innerHTML = top.map((p) => `<button type="button" class="peek" data-quick="${p.id}" aria-label="Quick view: ${p.name}"><img src="${U(p.img, 160)}" alt="" loading="lazy"><span>${gbp(p.price)}</span></button>`).join("");
  });
  const houses = $("#houses");
  const hStep = (dir) => { const h = houses.querySelector(".house"); houses.scrollBy({ left: dir * (h.offsetWidth + 16), behavior: "smooth" }); };
  $("#catPrev")?.addEventListener("click", () => hStep(-1));
  $("#catNext")?.addEventListener("click", () => hStep(1));


  /* =================== MAKER OF MONTH =================== */
  $("#motmShop").innerHTML = ["p1", "p13", "p6"].map((id) => { const p = byId[id]; return `<button class="mini" type="button" data-quick="${id}"><span class="mini__img"><img src="${U(p.img, 420)}" alt="${p.name}" loading="lazy"></span><b>${p.name}</b><span>${gbp(p.price)}</span></button>`; }).join("");

  /* =================== FORMS =================== */
  $$("form[data-form]").forEach((f) => f.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    $$("input[required]", f).forEach((i) => { const bad = !i.value.trim() || (i.type === "email" && !/^\S+@\S+\.\S+$/.test(i.value)); i.classList.toggle("is-invalid", bad); if (bad) ok = false; });
    if (!ok) { $(".is-invalid", f)?.focus(); return; }
    const msg = { letter: "You’re in. Your free guide is on its way.", remind: "Reminder set. We’ll email you two weeks before, with ideas.", list: "Sent! Check your inbox for your list and free gift tags.", exit: "Your guide is on its way. Happy gifting!" }[f.dataset.form];
    const ok_ = document.createElement("div"); ok_.className = "form-ok"; ok_.textContent = msg;
    if (f.dataset.form === "list") ok_.style.color = "var(--ink)";
    f.replaceWith(ok_);
    if (f.dataset.form === "exit") setTimeout(() => closeModal($("#exitPop")), 1800);
  }));
  document.addEventListener("input", (e) => e.target.classList?.remove("is-invalid"));

  /* =================== EXIT INTENT =================== */
  const exitPop = $("#exitPop");
  let exitShown = (() => { try { return sessionStorage.getItem("ba2_exit") === "1"; } catch (e) { return false; } })();
  function showExit(force) {
    if ((exitShown && !force) || drawer.classList.contains("is-open") || $$(".modal").some((m) => !m.hidden)) return;
    exitShown = true; try { sessionStorage.setItem("ba2_exit", "1"); } catch (e) {}
    openModal(exitPop);
  }
  if (params.get("popup") === "1") setTimeout(() => showExit(true), 2600);
  setTimeout(() => document.addEventListener("mouseout", (e) => { if (!e.relatedTarget && e.clientY < 6 && desktop()) showExit(); }), 10000);

  /* =================== MAGNETIC =================== */
  if (mq("(hover:hover)")) $$(".magnetic").forEach((b) => {
    b.addEventListener("mousemove", (e) => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px,${(e.clientY - r.top - r.height / 2) * 0.32}px)`; });
    b.addEventListener("mouseleave", () => (b.style.transform = ""));
  });

  /* =================== SCROLL REVEALS =================== */
  if (hasGSAP && !reduced) {
    $$(".shead, .promise__copy, .mapbox__side > :not(.mlist), .faq__grid > div:first-child, .letter__copy, .join__card > *").forEach((el) => {
      const kids = el.matches(".mapbox__side > *") ? [el] : [...el.children];
      gsap.from(kids, { y: 40, opacity: 0, duration: 1.1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 86%" } });
    });
    ScrollTrigger.batch(".gtile, .brand, .stat, .ocard, .rcard, .acc details, .house, .chips--lg a", { start: "top 92%", once: true, onEnter: (els) => gsap.from(els, { y: 50, opacity: 0, duration: 1.1, stagger: 0.07, ease: "expo.out", clearProps: "transform,opacity" }) });
    gsap.from(".foot__word", { yPercent: 40, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".foot", start: "top 75%" } });
    gsap.from(".mapbox, .motm__card, .letter__card", { y: 60, duration: 1.4, ease: "expo.out", stagger: 0, scrollTrigger: { trigger: ".mapbox", start: "top 92%" } });
    addEventListener("load", () => ScrollTrigger.refresh());
  }

  /* =================== SMALL UI: drawer slider, footer accordion, review dots =================== */
  document.addEventListener("click", (e) => {
    const u = e.target.closest("[data-ups]");
    if (u) { const r = $("#upsRail"), c = $(".up", r); r.scrollBy({ left: +u.dataset.ups * ((c ? c.offsetWidth : 136) + 10) * 2, behavior: "smooth" }); return; }
    const t = e.target.closest(".foot__tog");
    if (t && innerWidth <= 720) { const col = t.closest(".foot__col"), on = !col.classList.contains("is-open"); col.classList.toggle("is-open", on); t.setAttribute("aria-expanded", on); }
  });
  const wall = $("#wall"), wallDots = $("#wallDots");
  if (wall && wallDots) {
    const cardsW = $$(".rcard", wall);
    wallDots.innerHTML = cardsW.map((_, i) => `<button type="button" aria-label="Review ${i + 1}"${i ? "" : ' class="is-on"'}></button>`).join("");
    const dots = $$("button", wallDots);
    dots.forEach((d, i) => d.addEventListener("click", () => wall.scrollTo({ left: cardsW[i].offsetLeft - wall.offsetLeft - 16, behavior: "smooth" })));
    let wt;
    wall.addEventListener("scroll", () => { cancelAnimationFrame(wt); wt = requestAnimationFrame(() => {
      const mid = wall.scrollLeft + wall.clientWidth / 2; let best = 0, bd = 1e9;
      cardsW.forEach((c, i) => { const d = Math.abs(c.offsetLeft - wall.offsetLeft + c.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = i; } });
      dots.forEach((d, i) => d.classList.toggle("is-on", i === best));
    }); }, { passive: true });
  }

  /* =================== INIT =================== */
  renderGrid(false); requestAnimationFrame(moveLine);
  if (document.fonts) document.fonts.ready.then(moveLine);
  renderList(); syncHearts();

  /* =================== CRO NOTES (?notes=1) =================== */
  const NOTES = [
    ["Seasonal countdown bar", "Instead of a generic announcement, the top bar counts down to the next big gifting date (it updates itself: Christmas now, then Burns Night, Valentine’s and so on). Honest urgency is one of the strongest gifting triggers, and the link opens the 3-tap gift finder."],
    ["Floating header", "A clean glass “pill” header that floats over the page. It hides while you read and comes back the moment you scroll up.", ["Only two actions stand out: “Find a gift” and the Gift List with a live counter (our side cart).", "The menu is Brands, Categories, Gift Guides and About. Gift Guides opens by who it’s for, season, budget and how to explore."]],
    ["Hero: finder + bento", "Version 2 is shopping-led. The left side sells the idea in one line, gives two clear buttons (Shop Gift Guides and Discover Brands) and puts the gift finder right under them, styled like a search bar people already know (Airbnb style): who, what they love, budget, go.", ["“Popular” quick links under the finder catch people who already know what they want.", "The bento on the right is instant proof: a real maker’s story, a one-tap editor’s pick and “42 independent makers”.", "Four trust tiles answer the big questions before anyone asks: British-made, buy direct, no paid placements, save a Gift List."]],
    ["Gift guides bento", "Right after the maker logos (social proof), we show the six gift guides as a bento grid, with a wide seasonal tile for Christmas. “For Her” is the biggest tile because it’s the biggest gifting search, and “Under £50” gets its own bold tile for budget shoppers."],
    ["Featured brands", "A grid of eight brands with their name on a photo of their work. Tapping one shows that brand’s gifts. Later, each one can link to its own brand page."],
    ["Most-loved gifts", "Products appear early, within two scrolls of the top. This suits visitors from Google, Pinterest and ads who want to see products straight away.", ["A modern segmented filter with a sliding pill switches instantly.", "Hover shows Quick look and View at maker. On mobile, “View at maker” is always visible.", "Badges and saves add social proof. The heart captures visitors who aren’t ready to buy yet."]],
    ["Our promise + numbers", "Once people have seen the products, we explain why they can trust us: who we pick, no paid placements, buy direct at the maker’s price. Big numbers make it believable at a glance."],
    ["Map of makers", "Our signature feature in a new form: a maker list beside a live map. Tap a maker (or a pin) to see their story and gifts. Filter by nation.", ["On mobile the list becomes a swipeable row, so it’s easy to use with a thumb.", "It tours the makers on its own until someone interacts."]],
    ["How it works: the gift journey", "A gold path draws itself as you scroll, and a little gift box travels from the workshop to your door, lighting up each step on the way: Made by hand, Chosen by us, Bought direct, Given with love. It makes the link-out model easy to understand, so nobody is surprised when they land on the maker’s site.", ["The strip underneath repeats the three big trust points: maker’s price, every maker checked, one gift list.", "Ends with a Find your gift button that opens the gift finder."]],
    ["Shop by category: shopfronts", "Each category is a clean square shop window with its own soft colour. Hover one and its three most-saved gifts pop up, so people can quick-view a product without leaving the homepage. One tap on the window opens the full category.", ["On mobile the shopfronts swipe sideways, with arrow buttons for desktop-sized tablets.", "Category names and counts are placeholders until the client confirms them."]],
    ["Maker of the month", "An editorial story card with a founder quote and three shoppable products. People buy stories, and it gives returning visitors something new each month."],
    ["Coming up: occasions", "Cards count down to the next gifting dates automatically, with the nearest one highlighted. This turns “someday” browsing into “I need to sort this now”. Other occasions sit below as quick chips."],
    ["Review wall", "A modern masonry wall that mixes written reviews with product photos (like user posts). Each review names a real buying situation, so visitors can picture themselves. Reviews are placeholders until launch."],
    ["Free guide + reminders", "Most visitors aren’t buying today, so we capture them for later.", ["The guide “50 British Gifts Under £50” is a lead magnet that converts much better than a plain “subscribe”.", "Birthday reminders bring people back exactly when they need to buy."]],
    ["FAQ", "Answers the 5 questions that stop clicks, including an honest note about affiliate commission, which builds trust."],
    ["For makers", "A calm band inviting makers to apply. It grows the catalogue and shows the site is selective."],
    ["Footer", "Clear routes, the affiliate disclosure needed for UK affiliate links, and a large wordmark finish."],
    ["Gift List drawer (premium side cart)", "A floating rounded drawer that replaces a normal cart.", ["Reward bar: 3 saves unlock free printable gift tags, 5 unlock a hand-wrapping guide.", "“Who’s it for?” tags help plan for the whole family.", "“Pairs beautifully with” upsells come from each product’s pairings, one tap to add.", "Share list and email-me-my-list capture leads."]]
  ];
  if (params.get("notes") === "1") {
    const panel = $("#notes"), body = $("#notesBody"), fab = $("#notesFab");
    const secs = $$("[data-note]").sort((a, b) => a.dataset.note - b.dataset.note);
    secs.forEach((s) => { const b = document.createElement("button"); b.type = "button"; b.className = "npin"; b.textContent = s.dataset.note; b.addEventListener("click", (e) => { e.stopPropagation(); show(+s.dataset.note - 1); }); if (getComputedStyle(s).position === "static") s.style.position = "relative"; s.appendChild(b); });
    const show = (n) => {
      panel.hidden = false; fab.hidden = true;
      const [t, p, l] = NOTES[n];
      body.innerHTML = `<h3>${n + 1}. ${t}</h3><p>${p}</p>${l ? `<ul>${l.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}<div class="notes__nav"><button type="button" data-nn="${n - 1}" ${n ? "" : "disabled"}>← Prev</button><span style="font-size:12px;color:#888">${n + 1} / ${NOTES.length}</span><button type="button" data-nn="${n + 1}" ${n < NOTES.length - 1 ? "" : "disabled"}>Next →</button></div>`;
      $$(".note-active").forEach((x) => x.classList.remove("note-active"));
      if (n === NOTES.length - 1) { openDrawer(); return; }
      closeDrawer();
      const sec = secs[n]; if (sec) { sec.classList.add("note-active"); scrollToEl(sec); }
    };
    body.addEventListener("click", (e) => { const b = e.target.closest("[data-nn]"); if (b) show(+b.dataset.nn); });
    $("#notesClose").addEventListener("click", () => { panel.hidden = true; fab.hidden = false; });
    fab.addEventListener("click", () => show(0));
    fab.hidden = false;
    setTimeout(() => show(0), 1400);
  }
})();
