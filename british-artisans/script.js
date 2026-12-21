/* British Artisans — v2 homepage concept */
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
  const heartSVG = '<svg viewBox="0 0 24 24"><path d="M12 21s-7-4.4-9.3-9A5.3 5.3 0 0112 6a5.3 5.3 0 019.3 6c-2.3 4.6-9.3 9-9.3 9z"/></svg>';
  const extSVG = '<svg viewBox="0 0 24 24" style="width:14px;height:14px"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/></svg>';

  /* =================== SMOOTH SCROLL =================== */
  let lenis = null;
  if (window.Lenis && !reduced) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    if (hasGSAP) { lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    else { const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
    lenis.stop();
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

  /* =================== PRELOADER =================== */
  const loadNum = $("#loadNum");
  const seen = (() => { try { return sessionStorage.getItem("ba2_seen") === "1"; } catch (e) { return false; } })();
  const minT = seen || reduced ? 350 : 1500;
  const t0 = performance.now();
  let loaded = false;
  addEventListener("load", () => (loaded = true));
  setTimeout(() => (loaded = true), 3500);
  (function tick() {
    const pct = Math.min(100, Math.round(((performance.now() - t0) / minT) * 100));
    loadNum.textContent = String(loaded ? pct : Math.min(pct, 92)).padStart(3, "0");
    if (pct >= 100 && loaded) return finishLoad();
    requestAnimationFrame(tick);
  })();
  function finishLoad() {
    try { sessionStorage.setItem("ba2_seen", "1"); } catch (e) {}
    document.body.classList.add("is-loaded");
    document.body.classList.remove("is-loading");
    if (lenis) lenis.start();
    setTimeout(() => $("#loader").remove(), 1300);
    heroIntro();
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
    lock(open);
    onScroll();
  });
  function closeMenus() {
    setMega(false);
    if (!mmenu.hidden) { mmenu.hidden = true; burger.setAttribute("aria-expanded", false); lock(false); onScroll(); }
  }

  /* =================== CURSOR =================== */
  const cursor = $("#cursor"), cLabel = $("#cursorLabel");
  if (mq("(hover:hover) and (pointer:fine)")) {
    let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
    addEventListener("mousemove", (e) => { tx = e.clientX; ty = e.clientY; cursor.classList.add("is-on"); });
    document.addEventListener("mouseleave", () => cursor.classList.remove("is-on"));
    (function loop() { cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2; cursor.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
    document.addEventListener("mouseover", (e) => {
      const t = e.target.closest("[data-cursor], .card__media img, .arch, .mini__img");
      if (t) { cursor.classList.add("is-big"); cLabel.textContent = t.dataset?.cursor || (t.closest(".arch") ? "Gift" : "View"); }
      else cursor.classList.remove("is-big");
    });
  }

  /* =================== HERO =================== */
  // split characters
  $$(".split:not(.foil)").forEach((el) => {
    const words = el.textContent.split(" ");
    el.innerHTML = words.map((w) => `<span style="display:inline-block;white-space:nowrap">${[...w].map((c) => `<span class="ch">${c}</span>`).join("")}</span>`).join(" ");
  });
  if (hasGSAP && !reduced) {
    gsap.set([".hero__title .ch", ".hero__title .foil"], { yPercent: 115 });
    gsap.set([".arch", ".concierge", ".hero__trust", ".hero__side", ".hero__pick"], { opacity: 0 });
  }
  function heroIntro() {
    if (!hasGSAP || reduced) return;
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.to(".hero__title .ht--1 .ch", { yPercent: 0, duration: 1.4, stagger: 0.025 }, 0.15)
      .to(".hero__title .foil", { yPercent: 0, duration: 1.5 }, 0.4)
      .to(".hero__title .ht--3 .ch", { yPercent: 0, duration: 1.4, stagger: 0.02 }, 0.6)
      .fromTo(".arch", { opacity: 0, y: 80, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 1.6 }, 0.2)
      .fromTo(".hero__pick", { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 1 }, 1)
      .fromTo(".concierge", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.2 }, 0.7)
      .fromTo([".hero__trust", ".hero__side"], { opacity: 0 }, { opacity: 1, duration: 1.2 }, 1.1);
  }
  // arch slideshow
  const archImgs = $$(".arch__img");
  const archCaps = ["Hand-thrown in Dorset", "Hand-poured in Perthshire", "Distilled in Speyside", "Woven in Belfast"];
  let ai = 0;
  setInterval(() => {
    if (document.hidden) return;
    const prev = archImgs[ai];
    ai = (ai + 1) % archImgs.length;
    archImgs.forEach((im) => im.classList.remove("is-out"));
    prev.classList.remove("is-on"); prev.classList.add("is-out");
    archImgs[ai].classList.add("is-on");
    $("#archNo").textContent = "Nº 0" + (ai + 1);
    $("#archCap").textContent = archCaps[ai];
  }, 4200);
  // mouse glow + arch parallax
  hero.addEventListener("mousemove", (e) => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
    hero.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
    if (hasGSAP && desktop()) {
      const dx = (e.clientX / innerWidth - 0.5), dy = (e.clientY / innerHeight - 0.5);
      gsap.to(".arch__frame", { x: dx * 18, y: dy * 14, rotateY: dx * 4, duration: 1.2, ease: "power3.out" });
      gsap.to(".hero__title", { x: dx * -14, duration: 1.4, ease: "power3.out" });
    }
  });
  // gold dust
  (function dust() {
    const cv = $("#dust"); if (!cv || reduced) return;
    const ctx = cv.getContext("2d");
    let W, H, parts = [], dpr = Math.min(devicePixelRatio || 1, 2), mx = -999, my = -999, run = true;
    const size = () => { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); addEventListener("resize", size);
    const n = Math.round(Math.min(110, (W * H) / 14000));
    for (let i = 0; i < n; i++) parts.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.6 + 0.3, vx: (Math.random() - 0.5) * 0.15, vy: -Math.random() * 0.25 - 0.05, a: Math.random() * 0.6 + 0.2, t: Math.random() * 6 });
    hero.addEventListener("mousemove", (e) => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
    new IntersectionObserver(([en]) => (run = en.isIntersecting)).observe(hero);
    (function frame() {
      requestAnimationFrame(frame);
      if (!run) return;
      ctx.clearRect(0, 0, W, H);
      for (const p of parts) {
        p.t += 0.02; p.x += p.vx + Math.sin(p.t) * 0.08; p.y += p.vy;
        const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy);
        if (d < 120) { p.x += (dx / d) * 1.2; p.y += (dy / d) * 1.2; }
        if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
        if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fillStyle = `rgba(230,207,150,${p.a * (0.6 + Math.sin(p.t * 2) * 0.4)})`; ctx.fill();
      }
    })();
  })();

  /* =================== GIFT CONCIERGE =================== */
  const answers = { who: "her", love: "cosy", budget: "75" };
  const labels = { who: "my partner", love: "cosy nights in", budget: "£75" };
  $$(".pick").forEach((pk) => {
    const btn = $(".pick__btn", pk), key = pk.dataset.pick;
    $$("li", pk)[0] && $$("li", pk).forEach((li) => { if (li.textContent === labels[key]) li.classList.add("is-sel"); });
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = !pk.classList.contains("is-open");
      $$(".pick").forEach((x) => { x.classList.remove("is-open"); $(".pick__btn", x).setAttribute("aria-expanded", false); });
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
    $("#cresTitle").innerHTML = `Four gifts for <em>${labels.who}</em>, who loves <em>${labels.love}</em>${max < 999 ? `, all under <em>${labels.budget}</em>` : ""}.`;
    $("#cresGrid").innerHTML = cMatches.map((p, i) => card(p, i === 0 ? "Best match" : "")).join("");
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

  /* =================== MANIFESTO + COUNTERS =================== */
  const mt = $("#manifestoText");
  (function splitWords(node) {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((t) => { if (!t) return; if (/^\s+$/.test(t)) frag.append(t); else { const s = document.createElement("span"); s.className = "w"; s.textContent = t; frag.append(s); } });
        n.replaceWith(frag);
      }
    });
  })(mt);
  const words = $$(".w", mt);
  if (hasGSAP && !reduced) {
    ScrollTrigger.create({ trigger: mt, start: "top 80%", end: "bottom 45%", scrub: true, onUpdate: (s) => { const n = Math.round(s.progress * words.length); words.forEach((w, i) => w.classList.toggle("is-lit", i < n)); } });
    gsap.from(".pill", { width: 0, duration: 1.2, ease: "expo.out", stagger: 0.15, scrollTrigger: { trigger: mt, start: "top 75%" } });
  } else words.forEach((w) => w.classList.add("is-lit"));
  $$("[data-count]").forEach((c) => {
    if (!hasGSAP || reduced) { c.textContent = c.dataset.count; return; }
    const o = { v: 0 };
    ScrollTrigger.create({ trigger: c, start: "top 92%", once: true, onEnter: () => gsap.to(o, { v: +c.dataset.count, duration: 2, ease: "power2.out", onUpdate: () => (c.textContent = Math.round(o.v)) }) });
  });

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
  function setFilter(f, scroll) {
    filter = f; shown = 8;
    $$(".tab").forEach((t) => t.classList.toggle("is-on", t.dataset.filter === f));
    moveLine(); renderGrid(true);
    if (scroll) scrollToEl("#gifts");
  }
  $$(".tab").forEach((t) => t.addEventListener("click", () => setFilter(t.dataset.filter)));
  $("#sortSel").addEventListener("change", (e) => { sort = e.target.value; renderGrid(true); });
  $("#loadMore").addEventListener("click", () => { shown += 8; renderGrid(true); });
  addEventListener("resize", moveLine);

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
  function toast(html, ms = 2600) { toastEl.innerHTML = html; toastEl.classList.add("is-on"); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("is-on"), ms); }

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
  function renderSearch(q) {
    q = q.trim().toLowerCase();
    let res;
    if (!q) res = P.slice().sort((a, b) => b.saves - a.saves).slice(0, 4);
    else if (/under|£50/.test(q)) res = P.filter((p) => p.price < 50);
    else { const k = q.replace(/s$/, ""); res = P.filter((p) => { const m = MAKERS[p.maker]; return (p.name + " " + m.name + " " + m.place + " " + m.nation + " " + p.cat + " " + p.desc).toLowerCase().includes(k); }); }
    $("#sRes").innerHTML = (q ? "" : '<p class="search__lbl">Trending gifts</p>') + (res.length ? res.slice(0, 8).map((p) => `<button class="sres" type="button" data-quick="${p.id}"><img src="${U(p.img, 320)}" alt="" loading="lazy"><b>${p.name}</b><small>${MAKERS[p.maker].name} · ${gbp(p.price)}</small></button>`).join("") : `<p class="search__empty">No matches for “${q.replace(/[<>&]/g, "")}” yet. Try the <button class="ulink" type="button" data-open-concierge>Gift Concierge</button>.</p>`);
  }
  sInput.addEventListener("input", () => renderSearch(sInput.value));
  $$(".search__tags button").forEach((b) => b.addEventListener("click", () => { sInput.value = b.textContent; renderSearch(b.textContent); }));

  /* =================== GUIDES (horizontal pin) =================== */
  if (hasGSAP && !reduced) {
    ScrollTrigger.matchMedia({
      "(min-width:1025px)": () => {
        const track = $("#guidesTrack"), vp = $(".guides__viewport");
        const dist = () => Math.max(0, track.scrollWidth - vp.clientWidth);
        const tw = gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: "#guidesPin", start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 } });
        $$(".guide img", track).forEach((img) => gsap.fromTo(img, { xPercent: -6, scale: 1.12 }, { xPercent: 6, ease: "none", scrollTrigger: { trigger: img.parentNode, containerAnimation: tw, start: "left right", end: "right left", scrub: true } }));
        return () => {};
      }
    });
  }

  /* =================== MAP OF MAKERS =================== */
  (function map() {
    const svg = $("#ukmap"), D = window.BA_MAP; if (!D) return;
    const k = Math.cos((55.5 * Math.PI) / 180), S = 1000 / (60.95 - 49.8);
    const proj = ([lon, lat]) => [((lon + 10.6) * k) * S, (60.95 - lat) * S];
    const dots = (str, cls) => str.split(" ").map((p) => { const [x, y] = p.split(","); return `<circle class="d ${cls}" cx="${x}" cy="${y}" r="2.6" style="--dl:${Math.round(y * 1.3 + (x % 7) * 20)}ms"/>`; }).join("");
    let html = `<g>${dots(D.ie, "ie")}${dots(D.uk, "uk")}</g><g id="pins">`;
    Object.entries(MAKERS).forEach(([key, m]) => {
      const [x, y] = proj(m.ll);
      const left = x > 420;
      html += `<g class="pin" data-key="${key}" data-nation="${m.nation}" transform="translate(${x.toFixed(0)},${y.toFixed(0)})" tabindex="0" role="button" aria-label="${m.name}, ${m.place}"><circle class="p" r="7"/><circle class="c" r="7"/><text x="${left ? -16 : 16}" y="5" text-anchor="${left ? "end" : "start"}">${m.name}</text></g>`;
    });
    svg.innerHTML = html + "</g>";
    const pins = $$(".pin", svg), dotsEls = $$(".d.uk", svg);
    let cur = null, auto = true, autoT;
    function show(key) {
      cur = key; const m = MAKERS[key];
      pins.forEach((p) => p.classList.toggle("is-on", p.dataset.key === key));
      const [px, py] = proj(m.ll);
      dotsEls.forEach((d) => d.classList.toggle("lit", Math.hypot(d.cx.baseVal.value - px, d.cy.baseVal.value - py) < 42));
      const count = P.filter((p) => p.maker === key).length;
      const c = $("#mcard");
      c.classList.remove("swap"); void c.offsetWidth; c.classList.add("swap");
      c.innerHTML = `<div class="mcard__img"><img src="${U(m.img, 400)}" alt="Work by ${m.name}"></div>
        <div><small>${m.nation} · Est. ${m.est}</small><h3>${m.name}</h3><p class="mcard__loc">◆ ${m.place}</p><p class="mcard__blurb">${m.blurb}</p>
        <div class="mcard__btns"><a class="btn btn--brass" href="#gifts" data-filter-link="maker:${key}">See ${count} gift${count > 1 ? "s" : ""}</a><button class="ulink" type="button" data-next-maker>Next maker →</button></div></div>`;
    }
    const visible = () => pins.filter((p) => !p.classList.contains("is-off")).map((p) => p.dataset.key);
    const next = () => { const v = visible(); show(v[(v.indexOf(cur) + 1) % v.length]); };
    pins.forEach((p) => {
      p.addEventListener("click", () => { auto = false; show(p.dataset.key); });
      p.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); auto = false; show(p.dataset.key); } });
    });
    $("#mcard").addEventListener("click", (e) => { if (e.target.closest("[data-next-maker]")) { auto = false; next(); } });
    $$("#nations button").forEach((b) => b.addEventListener("click", () => {
      auto = false;
      $$("#nations button").forEach((x) => x.classList.toggle("is-on", x === b));
      const n = b.dataset.nation;
      pins.forEach((p) => p.classList.toggle("is-off", n !== "all" && p.dataset.nation !== n));
      const v = visible(); show(v[0]);
    }));
    show("thornbury");
    new IntersectionObserver(([en]) => { clearInterval(autoT); if (en.isIntersecting) autoT = setInterval(() => auto && next(), 3800); }, { threshold: 0.3 }).observe($("#map"));
    new IntersectionObserver(([en], o) => { if (en.isIntersecting) { svg.classList.add("is-in"); o.disconnect(); } }, { threshold: 0.15 }).observe(svg);
  })();

  /* =================== STORY (pinned steps) =================== */
  const sImgs = $$(".story__img"), sSteps = $$(".story__step");
  function setStory(i) {
    sImgs.forEach((im, k) => im.classList.toggle("is-on", k <= i));
    sSteps.forEach((s, k) => s.classList.toggle("is-on", k === i));
    $("#storyNum").textContent = "0" + (i + 1);
    $("#storyBar").style.width = ((i + 1) / 4) * 100 + "%";
  }
  if (hasGSAP && !reduced) {
    ScrollTrigger.matchMedia({
      "(min-width:1025px)": () => {
        let last = -1;
        ScrollTrigger.create({ trigger: "#storyPin", start: "top top", end: "+=220%", pin: true, scrub: true, anticipatePin: 1, onUpdate: (s) => { const i = Math.min(3, Math.floor(s.progress * 4)); if (i !== last) { last = i; setStory(i); } } });
      },
      "(max-width:1024px)": () => {
        sSteps.forEach((s, i) => ScrollTrigger.create({ trigger: s, start: "top 70%", end: "bottom 30%", onToggle: (st) => st.isActive && sImgs.forEach((im, k) => im.classList.toggle("is-on", k <= i)) }));
      }
    });
  }

  /* =================== CATEGORY HOVER IMAGE =================== */
  const cf = $("#cfloat"), cfi = $("#cfloatImg");
  if (mq("(hover:hover)")) {
    let fx = 0, fy = 0, tx = 0, ty = 0, on = false;
    $$("#clist a").forEach((a) => {
      a.addEventListener("mouseenter", () => { cfi.src = a.dataset.img; cf.classList.add("is-on"); on = true; cursor.classList.add("is-big"); cLabel.textContent = "Shop"; });
      a.addEventListener("mouseleave", () => { cf.classList.remove("is-on"); on = false; });
      a.addEventListener("mousemove", (e) => { tx = e.clientX; ty = e.clientY; });
    });
    (function loop() { fx += (tx - fx) * 0.12; fy += (ty - fy) * 0.12; if (on) cf.style.left = fx + "px", cf.style.top = fy + "px"; requestAnimationFrame(loop); })();
  }

  /* =================== MAKER OF MONTH =================== */
  $("#motmShop").innerHTML = ["p1", "p13", "p6"].map((id) => { const p = byId[id]; return `<button class="mini" type="button" data-quick="${id}"><span class="mini__img"><img src="${U(p.img, 420)}" alt="${p.name}" loading="lazy"></span><b>${p.name}</b><span>${gbp(p.price)}</span></button>`; }).join("");

  /* =================== REVIEWS =================== */
  const revs = $$(".rev"), dotsWrap = $("#revDots");
  let ri = 0, rT;
  dotsWrap.innerHTML = revs.map((_, i) => `<button type="button" aria-label="Review ${i + 1}" class="${i ? "" : "is-on"}"></button>`).join("");
  const rDots = $$("button", dotsWrap);
  const goRev = (i) => { ri = (i + revs.length) % revs.length; revs.forEach((r, k) => r.classList.toggle("is-on", k === ri)); rDots.forEach((d, k) => d.classList.toggle("is-on", k === ri)); clearInterval(rT); rT = setInterval(() => goRev(ri + 1), 6500); };
  $("#revNext").addEventListener("click", () => goRev(ri + 1));
  $("#revPrev").addEventListener("click", () => goRev(ri - 1));
  rDots.forEach((d, i) => d.addEventListener("click", () => goRev(i)));
  goRev(0);

  /* =================== ENVELOPE =================== */
  const env = $("#envelope");
  new IntersectionObserver(([en]) => { if (en.isIntersecting) setTimeout(() => env.classList.add("is-open"), 500); }, { threshold: 0.6 }).observe(env);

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
    gsap.to("#bigmarq", { xPercent: -50, ease: "none", repeat: -1, duration: 40 });
    const vel = { v: 0 };
    ScrollTrigger.create({ onUpdate: (s) => { const v = gsap.utils.clamp(-6, 6, s.getVelocity() / 300); gsap.to(vel, { v, duration: 0.4, onUpdate: () => gsap.set("#bigmarq", { skewX: -vel.v * 0.6 }) }); } });
    $$(".shead, .guides__intro, .mapsec__copy, .faq__grid > div:first-child, .letter__copy, .join__in").forEach((el) => gsap.from([...el.children].filter((c) => !c.classList.contains("display")), { y: 50, opacity: 0, duration: 1.2, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 82%" } }));
    $$(".display").forEach((d) => gsap.from(d, { clipPath: "inset(0 0 100% 0)", y: 30, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: d, start: "top 88%" } }));
    ScrollTrigger.batch(".clist li, .occ__cloud a, .acc details, .mini", { start: "top 92%", once: true, onEnter: (els) => gsap.from(els, { y: 40, opacity: 0, duration: 1, stagger: 0.06, ease: "expo.out", clearProps: "all" }) });
    gsap.fromTo("[data-parallax]", { yPercent: -7 }, { yPercent: 7, ease: "none", scrollTrigger: { trigger: ".motm", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.from(".motm__arch", { clipPath: "inset(100% 0 0 0)", duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: ".motm", start: "top 70%" } });
    gsap.from(".foot__giant", { yPercent: 60, opacity: 0, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: ".foot", start: "top 70%" } });
    gsap.from(".mcard", { y: 40, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: "#map", start: "top 70%" } });
    addEventListener("load", () => ScrollTrigger.refresh());
  }

  /* =================== INIT =================== */
  renderGrid(false); requestAnimationFrame(moveLine);
  renderList(); syncHearts();

  /* =================== CRO NOTES (?notes=1) =================== */
  const NOTES = [
    ["Announcement ticker", "A slow, premium ticker that repeats our 3 promises (British-made, buy direct, gift-wrap). It also links straight to the Gift Concierge, for visitors who arrive with no idea what to buy."],
    ["Header", "Centred crest logo, the classic luxury-house layout. The right side holds the only two actions that matter: the Gift Concierge, and a brass Gift List button with a live counter (our side cart).", ["The header hides as you scroll down and returns when you scroll up, so it stays out of the way while reading.", "The Gift Guides mega menu is organised by who it's for, occasion and budget: how people actually shop for gifts."]],
    ["Hero + Gift Concierge", "The big headline sells the feeling (British craft, given with love). The arch window rotates real maker moments, so it feels like a museum display rather than a template.", ["The conversion engine is the Gift Concierge sentence: “I'm looking for a gift for my partner who loves cosy nights in, under £75.” Three taps, no typing, no sign-up.", "It answers the #1 gifting problem (“I don't know what to buy”) above the fold, and returns 4 personal matches that can all be saved in one tap.", "The trust line underneath (100% British, direct, zero paid placements) removes doubt before the first click."]],
    ["Manifesto + numbers", "Words light up as you scroll, with small product images inside the sentence. It tells the brand story in 10 seconds and explains the business model (you buy direct, at the maker's price) in a way that builds trust instead of confusion."],
    ["Gift Guides (horizontal)", "Gifting is the client's main focus, so the guides get the most dramatic moment on the page: the section pins and the cards glide sideways as you scroll.", ["“For Her” is first and tagged “Most popular” because it's the biggest gifting search.", "“Under £50” is its own guide, for budget and secret-Santa shoppers."]],
    ["Most-loved gifts", "The money section: every “View at maker” click is a future affiliate click.", ["Tabs filter instantly, with no reloads. Sort by most saved or price.", "Hover shows Quick look and View at maker. On mobile the button is always visible.", "Badges and save counts add social proof. The heart saves to the Gift List, so visitors who aren't ready yet are captured."]],
    ["Map of Makers", "Our signature feature, and the strongest proof that everything is British. An interactive dot map of Britain with a pin for every maker, filterable by England, Scotland, Wales and Northern Ireland.", ["Each maker card shows when they were founded and where, then links to their gifts.", "It auto-tours the makers until the visitor interacts, so the section is never static.", "In Shopify each maker is a Metaobject (name, town, nation, coordinates, story, logo, website)."]],
    ["Workshop → doorstep", "A pinned storytelling section that explains how the site works in four steps: Made by hand, Chosen by us, Bought direct, Given with love.", ["Visitors leave our site to buy, so explaining it clearly here means no one is surprised at click-out."]],
    ["Shop by category", "A large editorial list for the 4 categories (placeholder names until the client confirms). On hover a photo follows the cursor, a signature award-site interaction that's still very easy to use."],
    ["Maker of the month", "An editorial feature with the founder's quote and story. People buy stories, and this gives repeat visitors something new each month. The maker's products are shoppable right inside the story."],
    ["Occasions", "Big tappable pills for the occasions people search for (birthday, anniversary, wedding…), with product counts that show there's plenty of choice. Corporate gifting is a future revenue line."],
    ["Reviews", "One large quote at a time, like a magazine pull-quote. Each review names a real buying situation (Dad's 70th, housewarming) so visitors can picture themselves. Placeholder reviews until launch."],
    ["Gift Letter + reminders", "Most visitors aren't buying today, so we capture them for later.", ["The envelope opens to reveal the free guide “50 British Gifts Under £50”, a lead magnet that converts far better than “subscribe”.", "Gift reminders bring visitors back exactly when they need to buy. Repeat visits drive affiliate income."]],
    ["FAQ", "Answers the 5 questions that stop clicks (Do I buy here? Will I pay more? Who delivers? How are makers chosen? What's the Gift List?), including an honest affiliate disclosure."],
    ["For makers", "A bold brass band asking makers to apply. It grows the supply side and signals that the site is selective, which raises perceived quality."],
    ["Footer", "A giant wordmark finish, the main routes repeated, and the affiliate disclosure required for UK affiliate links."],
    ["Gift List drawer (premium side cart)", "This replaces a normal cart: visitors build a Gift List and buy each item from its maker.", ["“Who's it for?” tags plan gifts for the whole family.", "Reward bar: 3 saves unlock free printable gift tags, 5 unlock a hand-wrapping guide. This drives more saves and email capture.", "“Pairs beautifully with” upsells use each product's pairings, with a one-tap + to add.", "Share list, plus email-me-my-list, which captures leads."]]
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
    setTimeout(() => show(0), minT + 900);
  }
})();
