/* British Artisans: shared by every page (data, header, Gift List, search, quick view).
   Page scripts read what they need from window.BA */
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
    { id: "p1", name: "Hand-thrown Stoneware Mug Set", maker: "thornbury", price: 48, img: "1610701596007-11502861dcfa", cat: "home", type: "pottery", for: ["her", "home"], saves: 412, badge: ["Most saved", "brass"], wrap: true, desc: "Four speckled stoneware mugs, each thrown and glazed by hand. No two are quite the same.", why: "The thumbprint in every glaze makes it feel personal, not shop-bought.", pairs: ["p13", "p6"] },
    { id: "p2", name: "Bridle Leather Crossbody", maker: "ashcombe", price: 165, img: "1600857062241-98e5dba7f214", cat: "style", type: "bags", for: ["her"], saves: 356, badge: ["Since 1921", "green"], wrap: true, desc: "Full-grain bridle leather, saddle-stitched by hand in Northampton. Ages beautifully.", why: "Made by a fourth-generation saddler. It will still look good in twenty years.", pairs: ["p7", "p8"] },
    { id: "p3", name: "Fig & Cedar Candle", maker: "hearth", price: 34, img: "1602874801007-bd458bb1b8b6", cat: "home", also: "well", type: "candles", for: ["her", "home"], saves: 389, badge: ["Editor’s pick", "brass"], wrap: true, desc: "A 60-hour soy candle hand-poured in Perthshire, with ripe fig, cedar and wood smoke.", why: "Smells like a fireside in a Highland lodge. Our most re-bought gift.", pairs: ["p10", "p17"] },
    { id: "p4", name: "Wildflower Honey Trio", maker: "wren", price: 24, img: "1558642452-9d2a7deb7f62", cat: "food", type: "sweet", for: ["food", "her"], saves: 241, badge: null, wrap: false, desc: "Three raw honeys from different Herefordshire meadows, from spring blossom to heather.", why: "A tasting flight in a box. Perfect as a thank-you.", pairs: ["p15", "p6"] },
    { id: "p5", name: "Speyside Single Malt Set", maker: "kestrel", price: 72, img: "1470337458703-46ad1756a187", cat: "food", type: "drinks", for: ["him", "food"], saves: 298, badge: ["Bestseller", "green"], wrap: true, desc: "A 12-year single malt with two hand-cut crystal tumblers, in a presentation box.", why: "From a distillery still using its 1887 copper stills.", pairs: ["p11", "p14"] },
    { id: "p6", name: "Breakfast Tea & Stoneware Pot", maker: "thornbury", price: 39, img: "1564890369478-c89ca6d9cde9", cat: "food", type: "drinks", for: ["home", "food", "her"], saves: 187, badge: null, wrap: true, desc: "A hand-glazed stoneware teapot with a caddy of loose-leaf breakfast tea.", why: "The most British gift there is, made properly.", pairs: ["p4", "p1"] },
    { id: "p7", name: "Freshwater Pearl Necklace", maker: "harlow", price: 120, img: "1515562141207-7a88fb7ce338", cat: "style", type: "jewellery", for: ["her"], saves: 334, badge: ["Gift boxed", ""], wrap: true, desc: "Hand-knotted freshwater pearls on silk with a recycled gold clasp.", why: "Timeless, and made a few streets from where it’s designed.", pairs: ["p12", "p3"] },
    { id: "p8", name: "Fountain Pen & Notebook", maker: "penrose", price: 58, img: "1517842645767-c639042777db", cat: "style", type: "writing", for: ["him", "her"], saves: 176, badge: null, wrap: true, desc: "A brass fountain pen with a cloth-bound, hand-stitched Cornish notebook.", why: "For the letter-writer, the journaller or the graduate.", pairs: ["p14", "p6"] },
    { id: "p9", name: "Cumbrian Oak Side Table", maker: "coppice", price: 295, img: "1611486212557-88be5ff6f941", cat: "home", type: "furniture", for: ["home", "him"], saves: 143, badge: ["Heirloom", "green"], wrap: false, desc: "Made from a single fallen oak, finished with natural oils. Every grain is unique.", why: "A gift that becomes a family piece.", pairs: ["p18", "p13"] },
    { id: "p10", name: "Skye Botanical Bath Oil", maker: "skye", price: 28, img: "1608571423902-eed4a5ad8108", cat: "well", type: "bath", for: ["her"], saves: 205, badge: null, wrap: true, desc: "Seaweed, heather and wild rose oils, blended in small batches on Skye.", why: "Turns an ordinary bath into an island escape.", pairs: ["p3", "p11"] },
    { id: "p11", name: "Dark Chocolate Collection", maker: "brindle", price: 22, img: "1606312619070-d48b4c652a52", cat: "food", type: "sweet", for: ["food", "her", "him"], saves: 268, badge: ["Stocking filler", ""], wrap: true, desc: "Six single-origin bars made bean-to-bar in Bristol, wrapped in hand-printed paper.", why: "The easiest yes on the whole site.", pairs: ["p5", "p4"] },
    { id: "p12", name: "Recycled Gold Hoops", maker: "harlow", price: 85, img: "1617038220319-276d3cfab638", cat: "style", type: "jewellery", for: ["her"], saves: 221, badge: null, wrap: true, desc: "Chunky hoops cast in recycled 9ct gold and hand-polished in Birmingham.", why: "Everyday luxury with a clear conscience.", pairs: ["p7", "p10"] },
    { id: "p13", name: "Stoneware Bud Vase", maker: "thornbury", price: 42, img: "1612196808214-b8e1d6145a8c", cat: "home", type: "pottery", for: ["home", "her"], saves: 159, badge: null, wrap: true, desc: "A tall chalk-white bud vase, thrown on the wheel with a satin glaze.", why: "Simple, sculptural and at home anywhere.", pairs: ["p1", "p17"] },
    { id: "p14", name: "Field Watch, Brass & Leather", maker: "ashcombe", price: 245, img: "1524592094714-0f0654e20314", cat: "style", type: "watches", for: ["him"], saves: 197, badge: ["Engravable", "green"], wrap: true, desc: "A brass field watch on a bridle-leather strap. Can be engraved on the back.", why: "A milestone gift that means more every year.", pairs: ["p8", "p5"] },
    { id: "p15", name: "All-Butter Shortbread Tin", maker: "wren", price: 14, img: "1558961363-fa8fdf82db35", cat: "food", type: "sweet", for: ["food", "him"], saves: 133, badge: null, wrap: false, desc: "Rich, crumbly shortbread baked with farm butter, in a keepsake tin.", why: "The little extra that completes any gift.", pairs: ["p4", "p6"] },
    { id: "p16", name: "Waxed Canvas Weekender", maker: "ashcombe", price: 189, img: "1491637639811-60e2756cc1c7", cat: "style", type: "bags", for: ["him"], saves: 174, badge: null, wrap: false, desc: "Waxed canvas and bridle leather, built for country weekends.", why: "Made in the same workshop as their 1921 saddles.", pairs: ["p14", "p8"] },
    { id: "p17", name: "Irish Linen Cushion Pair", maker: "lagan", price: 55, img: "1616627561950-9f746e330187", cat: "home", type: "linen", for: ["home", "her"], saves: 192, badge: ["Woven since 1897", "green"], wrap: true, desc: "A pair of striped Irish linen cushion covers, woven on restored Victorian looms.", why: "Softens with every wash. A proper heirloom textile.", pairs: ["p3", "p13"] },
    { id: "p18", name: "Spun Brass Pendant Light", maker: "tygwyn", price: 145, img: "1540932239986-30128078f3c5", cat: "home", type: "furniture", for: ["home"], saves: 128, badge: ["Made in Wales", ""], wrap: false, desc: "A spun-brass pendant, hand-turned in Snowdonia. Develops a warm patina with age.", why: "The housewarming gift they’ll see every single day.", pairs: ["p9", "p17"] },
    { id: "p19", name: "Woven Willow Dog Bed", maker: "withy", price: 78, img: "1600369671236-e74521d4b6ad", cat: "home", type: "baskets", for: ["dog", "home"], saves: 164, badge: ["For the dog lover", ""], wrap: false, desc: "A deep willow basket woven on the Somerset Levels, with a wool cushion.", why: "The only gift the dog will thank you for.", pairs: ["p15", "p17"] },
    { id: "p20", name: "The Great British Hamper", maker: "wren", price: 150, img: "1607344645866-009c320b63e0", cat: "food", type: "hampers", for: ["food", "him", "her"], saves: 151, badge: ["Hand-packed", "green"], wrap: true, desc: "Honey, shortbread, tea, chocolate and a single malt miniature, hand-packed in a willow hamper.", why: "Six makers in one box. The ultimate thank-you.", pairs: ["p5", "p11"] },
    { id: "p21", name: "Lavender & Honey Soap Set", maker: "wren", price: 18, img: "1600857544200-b2f666a9a2ec", cat: "well", type: "soap", for: ["her", "home"], saves: 126, badge: ["Under £20", ""], wrap: false, desc: "Four bars of soap made with lavender and the farm’s own honey, each tied with string.", why: "It looks lovely by the sink, and it smells of a summer garden.", pairs: ["p10", "p4"] },
    { id: "p22", name: "Heather & Sea Salt Soap Pair", maker: "skye", price: 16, img: "1584305574647-0cc949a2bb9f", cat: "well", type: "soap", for: ["her", "him"], saves: 112, badge: null, wrap: true, desc: "Two hand-cut soaps from Skye, one with heather and one with sea salt.", why: "A small gift that feels like a day by the sea.", pairs: ["p10", "p23"] },
    { id: "p23", name: "Cedar Beard & Shaving Oil", maker: "skye", price: 24, img: "1515377905703-c4788e51af15", cat: "well", type: "grooming", for: ["him"], saves: 118, badge: null, wrap: true, desc: "A light oil with cedar and wild herbs, blended on Skye. Use a few drops before a shave, or on a beard.", why: "A good gift for the man who says he does not need anything.", pairs: ["p22", "p14"] },
    { id: "p24", name: "Bath Brush & Towel Set", maker: "lagan", price: 46, img: "1590439471364-192aa70c0b53", cat: "well", type: "bath", for: ["her", "home"], saves: 97, badge: null, wrap: true, desc: "A soft woven towel, a wooden bath brush and a bar of soap, packed together in Belfast.", why: "Everything they need for a long, quiet bath.", pairs: ["p10", "p3"] }
  ];
  const slug = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  P.forEach((p) => (p.slug = slug(p.name)));
  // Page addresses. Pages in a sub-folder set <html data-root="../">
  const ROOT = document.documentElement.dataset.root || "./";
  const productUrl = (p) => `${ROOT}product/?item=${p.slug}`;
  const brandUrl = (key) => `${ROOT}brands/${slug(MAKERS[key].name)}/`;
  // Each category has its own page inside shop/
  const CATS = { home: "home-interiors", food: "food-drink", style: "style-accessories", well: "wellbeing-grooming" };
  const shopUrl = (q) => { const c = /^category=(\w+)$/.exec(q || ""); return `${ROOT}shop/${c && CATS[c[1]] ? CATS[c[1]] + "/" : q ? "?" + q : ""}`; };
  const byId = Object.fromEntries(P.map((p) => [p.id, p]));
  const XMAS = ["p20", "p5", "p11", "p3", "p15", "p1", "p4", "p17"]; // gifts in the Christmas guide
  const BRANDS = ["thornbury", "ashcombe", "hearth", "kestrel", "harlow", "wren", "lagan", "tygwyn"]; // brands in the Featured brands grid
  const RECENT = "ba2_recent";
  const recent = () => { try { return (JSON.parse(localStorage.getItem(RECENT)) || []).filter((id) => byId[id]); } catch (e) { return []; } };
  const addRecent = (id) => { try { localStorage.setItem(RECENT, JSON.stringify([id, ...recent().filter((x) => x !== id)].slice(0, 9))); } catch (e) {} };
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
    const heroEnd = hero ? hero.offsetHeight : 420;
    const megaOpen = hdr.classList.contains("mega-open");
    hdr.classList.toggle("is-solid", y > 40 || megaOpen || !$("#mmenu").hidden);
    hdr.classList.toggle("is-hidden", y > heroEnd && y > lastY + 2 && !megaOpen && $("#mmenu").hidden);
    if (y < lastY - 2) hdr.classList.remove("is-hidden");
    mbar?.classList.toggle("is-on", y > heroEnd * 0.55);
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
    { name: "Christmas", date: nextDate(11, 25), q: "guide=christmas" },
    { name: "Burns Night", date: nextDate(0, 25), q: "category=food" },
    { name: "Valentine’s Day", date: nextDate(1, 14), q: "for=her" },
    { name: "Mother’s Day", date: fromTable({ 2026: [2, 15], 2027: [2, 7], 2028: [2, 26] }), q: "for=her" },
    { name: "Father’s Day", date: fromTable({ 2026: [5, 21], 2027: [5, 20], 2028: [5, 18] }), q: "for=him" }
  ].filter((o) => o.date).map((o) => ({ ...o, days: Math.round((o.date - today) / 864e5) })).sort((a, b) => a.days - b.days).slice(0, 4);
  const inDays = (n) => (n === 0 ? "Today" : n === 1 ? "Tomorrow" : `In ${n} days`);
  if (OCC[0]) {
    const o = OCC[0];
    $("#countdown").innerHTML = o.days === 0 ? `Happy ${o.name}! Gifts for next time are below.` : `${o.name} is in <b>${o.days} day${o.days > 1 ? "s" : ""}</b>. ${o.days > 4 ? "Many makers still ship in time." : "Check the maker’s delivery time first."}`;
  }
  /* =================== GIFT CARD =================== */
  function card(p, flag) {
    const m = MAKERS[p.maker];
    return `<article class="card" data-id="${p.id}">
      <div class="card__media">
        <a class="card__link" href="${productUrl(p)}" tabindex="-1" aria-hidden="true"><img src="${U(p.img, 700)}" srcset="${U(p.img, 360)} 360w, ${U(p.img, 700)} 700w" sizes="(max-width:720px) 46vw, 320px" alt="${p.name} by ${m.name}" loading="lazy"></a>
        ${flag ? `<span class="cres__match">${flag}</span>` : p.badge ? `<span class="card__badge ${p.badge[1] ? "b-" + p.badge[1] : ""}">${p.badge[0]}</span>` : ""}
        <button class="heart" type="button" data-heart="${p.id}" aria-pressed="false" aria-label="Save to Gift List">${heartSVG}</button>
        <span class="card__made">◆ ${m.place.split(",")[0]}</span>
        <div class="card__hover"><button type="button" data-quick="${p.id}">Quick look</button><button type="button" data-buy="${p.id}">View at maker</button></div>
      </div>
      <div class="card__body">
        <p class="card__maker">${m.name}</p>
        <h3 class="card__name"><a href="${productUrl(p)}">${p.name}</a></h3>
        <div class="card__row"><span class="card__price">${gbp(p.price)}</span><span class="card__proof">${heartSVG} ${p.saves} saves</span><button class="card__buy" type="button" data-buy="${p.id}">View at maker ${extSVG}</button></div>
      </div>
    </article>`;
  }
  // A large card with the reason we chose it (gift guides and brand pages)
  function featureCard(p) {
    const m = MAKERS[p.maker];
    return `<article class="gfeat"><div class="gfeat__img"><a href="${productUrl(p)}" tabindex="-1" aria-hidden="true"><img src="${U(p.img, 900)}" alt="${p.name} by ${m.name}" loading="lazy"></a><button class="heart" type="button" data-heart="${p.id}" aria-pressed="false" aria-label="Save ${p.name} to Gift List">${heartSVG}</button></div>
      <div class="gfeat__copy"><p class="gfeat__maker">${m.name}, ${m.place.split(",")[0]}</p><h3><a href="${productUrl(p)}">${p.name}</a></h3><p>${p.desc}</p><p class="gfeat__why"><b>Why we love it</b>${p.why}</p><p class="gfeat__price">${gbp(p.price)}${p.wrap ? "<small>Gift wrap offered</small>" : ""}</p><div class="gfeat__btns"><button class="btn btn--dark" type="button" data-buy="${p.id}">View at maker ${extSVG}</button><a class="ulink" href="${productUrl(p)}">Full details</a></div></div></article>`;
  }
  /* =================== GLOBAL CLICK DELEGATION =================== */
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (t.closest("[data-open-concierge]")) { e.preventDefault(); BA.finder ? BA.finder() : (location.href = ROOT + "?find=1"); return; }
    if (t.closest("[data-open-list]") || t.closest("[data-open-list-toast]")) { openDrawer(); return; }
    const h = t.closest("[data-heart]");
    if (h) { const on = toggleList(h.dataset.heart); h.classList.remove("pop"); void h.offsetWidth; h.classList.add("pop"); toast(on ? `<b>Saved</b> to your Gift List <button type="button" data-open-list-toast>View list</button>` : "Removed from your Gift List"); return; }
    const b = t.closest("[data-buy]"); if (b) { clickOut(b.dataset.buy); return; }
    const q = t.closest("[data-quick]"); if (q) { const cres = $("#cres"); if (cres && !cres.hidden) closeModal(cres); closeSearch(); openQuick(q.dataset.quick); return; }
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
    $("#qvMore").href = productUrl(p);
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

  /* =================== UK MAP HELPERS =================== */
  const mapK = Math.cos((55.5 * Math.PI) / 180), mapS = 1000 / (60.95 - 49.8);
  const proj = ([lon, lat]) => [((lon + 10.6) * mapK) * mapS, (60.95 - lat) * mapS];
  const mapDots = (str, cls) => str.split(" ").map((p) => { const [x, y] = p.split(","); return `<circle class="d ${cls}" cx="${x}" cy="${y}" r="2.6" style="--dl:${Math.round(y * 1.2 + (x % 7) * 20)}ms"/>`; }).join("");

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

  /* =================== MAGNETIC =================== */
  if (mq("(hover:hover)")) $$(".magnetic").forEach((b) => {
    b.addEventListener("mousemove", (e) => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px,${(e.clientY - r.top - r.height / 2) * 0.32}px)`; });
    b.addEventListener("mouseleave", () => (b.style.transform = ""));
  });

  /* =================== SMALL UI: drawer slider, footer accordion, review dots =================== */
  document.addEventListener("click", (e) => {
    const u = e.target.closest("[data-ups]");
    if (u) { const r = $("#upsRail"), c = $(".up", r); r.scrollBy({ left: +u.dataset.ups * ((c ? c.offsetWidth : 136) + 10) * 2, behavior: "smooth" }); return; }
    const t = e.target.closest(".foot__tog");
    if (t && innerWidth <= 720) { const col = t.closest(".foot__col"), on = !col.classList.contains("is-open"); col.classList.toggle("is-open", on); t.setAttribute("aria-expanded", on); }
  });
  // FAQ and details rows open and close smoothly
  document.addEventListener("click", (e) => {
    const sm = e.target.closest(".acc summary"); if (!sm || reduced) return;
    e.preventDefault();
    const d = sm.parentElement;
    if (d.anim) return;
    const closing = d.open, from = d.offsetHeight;
    if (!closing) d.open = true;
    const to = closing ? sm.offsetHeight + d.offsetHeight - d.clientHeight : d.offsetHeight;
    d.classList.toggle("is-closing", closing);
    d.style.overflow = "hidden";
    d.anim = d.animate({ height: [from + "px", to + "px"] }, { duration: 420, easing: "cubic-bezier(.22,1,.36,1)" });
    d.anim.onfinish = d.anim.oncancel = () => { if (closing) d.open = false; d.classList.remove("is-closing"); d.style.overflow = ""; d.anim = null; if (hasGSAP) ScrollTrigger.refresh(); };
  });

  /* =================== CRO NOTES (?notes=1) =================== */
  // Each page passes its own list. drawerLast: the last note opens the Gift List
  function runNotes(NOTES, drawerLast) {
    if (params.get("notes") !== "1") return;
    const panel = $("#notes"), body = $("#notesBody"), fab = $("#notesFab");
    const secs = $$("[data-note]").sort((a, b) => a.dataset.note - b.dataset.note);
    secs.forEach((s) => { const b = document.createElement("button"); b.type = "button"; b.className = "npin"; b.textContent = s.dataset.note; b.addEventListener("click", (e) => { e.stopPropagation(); show(+s.dataset.note - 1); }); if (getComputedStyle(s).position === "static") s.style.position = "relative"; s.appendChild(b); });
    const show = (n) => {
      panel.hidden = false; fab.hidden = true;
      const [t, p, l] = NOTES[n];
      body.innerHTML = `<h3>${n + 1}. ${t}</h3><p>${p}</p>${l ? `<ul>${l.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}<div class="notes__nav"><button type="button" data-nn="${n - 1}" ${n ? "" : "disabled"}>← Prev</button><span style="font-size:12px;color:#888">${n + 1} / ${NOTES.length}</span><button type="button" data-nn="${n + 1}" ${n < NOTES.length - 1 ? "" : "disabled"}>Next →</button></div>`;
      $$(".note-active").forEach((x) => x.classList.remove("note-active"));
      if (drawerLast && n === NOTES.length - 1) { openDrawer(); return; }
      closeDrawer();
      const sec = secs[n]; if (sec) { sec.classList.add("note-active"); scrollToEl(sec); }
    };
    body.addEventListener("click", (e) => { const b = e.target.closest("[data-nn]"); if (b) show(+b.dataset.nn); });
    $("#notesClose").addEventListener("click", () => { panel.hidden = true; fab.hidden = false; });
    fab.addEventListener("click", () => show(0));
    fab.hidden = false;
    setTimeout(() => show(0), 1400);
  }

  /* =================== INIT =================== */
  const BA = (window.BA = { $, $$, U, params, mq, reduced, desktop, gbp, hasGSAP, MAKERS, P, byId, XMAS, BRANDS, OCC, inDays, heartSVG, extSVG, slug, ROOT, productUrl, shopUrl, brandUrl, featureCard, recent, addRecent, drawer, hdr, scrollToEl, lock, closeMenus, card, toggleList, inList, syncHearts, openDrawer, closeDrawer, toast, openModal, closeModal, closeAllModals, proj, mapDots, runNotes });
  renderList(); syncHearts();
})();
