/* Home Gym Equipment Australia, homepage Design V2 */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = (n) => "$" + n.toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const short = (n) => "$" + n.toLocaleString("en-AU", { maximumFractionDigits: 2 });
  const G = (k, n) => Array.from({ length: n }, (_, i) => `../images/g-${k}-${i + 1}.webp`);

  /* ---------- catalogue (names & prices from homegymequipment.com.au) ---------- */
  const P = {
    hpt: { name: "Endurance HPT Incline Treadmill", price: 1699, was: 3199, img: "../images/p-hpt.webp", alt: "../images/g-hpt-2.webp", altPhoto: true, gallery: G("hpt", 4), cat: "treadmill", rating: 4.9, reviews: 42, badge: "Save $1,500", sale: true, tags: ["High incline", "Flat run", "Free app"],
      desc: "Two machines in one: steep hill-walking for low-impact fat burn, then drop flat for a tempo run.",
      bullets: ["Flat running and high-incline walking modes", "Free workout app options, no subscription", "Free delivery, set up by treadmill specialists"] },
    marathon: { folds: true, name: "Endurance Marathon Treadmill", price: 1699, img: "../images/p-marathon.webp", alt: "../images/g-marathon-2.webp", gallery: G("marathon", 4), cat: "treadmill", rating: 4.8, reviews: 36, badge: "Free workout app", tags: ["Foldable", "SuperGrip belt", "Free app"],
      desc: "A quiet, cushioned everyday treadmill that folds away when you're done.",
      bullets: ["SuperGrip running belt", "Space-saving folding design", "Free workout app included"] },
    predator: { folds: true, name: "Endurance Predator Treadmill", price: 2299, img: "../images/p-predator.webp", alt: "../images/g-predator-2.webp", gallery: G("predator", 4), cat: "treadmill", rating: 4.9, reviews: 28, badge: "Max cushion deck", tags: ["Max cushion", "Foldable", "Free app"],
      desc: "Built for runners who rack up the kilometres, with a max-cushion deck that's kind on knees.",
      bullets: ["Max cushion running deck", "Folds upright to save space", "Premium maintenance kit included"] },
    kona: { folds: true, name: "Endurance Kona Treadmill", price: 4499, img: "../images/p-kona.webp", alt: "../images/g-kona-2.webp", gallery: G("kona", 4), cat: "treadmill", rating: 5.0, reviews: 14, badge: "Commercial grade", tags: ["Commercial", "Foldable", "Free app"],
      desc: "A commercial-grade machine for busy households where everyone trains.",
      bullets: ["Commercial-grade frame and motor", "Still folds for storage", "Workout app compatible"] },
    cardio: { folds: true, name: "Endurance Cardio Treadmill", price: 2499, img: "../images/p-cardio.webp", alt: "../images/g-cardio-2.webp", gallery: G("cardio", 4), cat: "treadmill", rating: 4.8, reviews: 21, badge: "Max cushion deck", tags: ["Max cushion", "LCD console", "Free app"],
      desc: "A roomy, max-cushion treadmill with a clear LCD console, made to stay set up and ready.",
      bullets: ["Max cushion deck", "Large LCD console with quick keys", "Free workout app options"] },
    boots: { name: "Endurance Sport Recovery Boots", price: 799, was: 1299, img: "../images/p-boots-sport.webp", alt: "../images/g-boots-3.webp", gallery: G("boots", 4), cat: "recovery", rating: 4.85, reviews: 137, badge: "Best seller", sale: true, tags: ["Higher pressure", "3 modes"], area: "Legs", forWho: "Runners, team sport and Hyrox",
      desc: "Higher-pressure sequential compression for heavy, tired legs. Our most-reviewed product.",
      bullets: ["Higher-pressure sequential compression", "3 massage modes, adjustable intensity", "Control unit and carry bag included"],
      review: { t: "Purchased a week before my Hyrox race. I felt refreshed and ready to go after using them.", n: "Ewan Harrison" } },
    pro3: { name: "Endurance 3.0 Pro for Legs, Hips & Glutes", price: 1649, was: 1899, img: "../images/p-pro3.webp", alt: "../images/g-pro3-4.webp", altPhoto: true, gallery: G("pro3", 4), cat: "recovery", rating: 4.91, reviews: 56, badge: "Top rated", sale: true, tags: ["Full lower body", "Backpack"], area: "Full lower body", forWho: "Full recovery of legs, hips and glutes",
      desc: "Full-length recovery pants that cover legs, hips and glutes in one session.",
      bullets: ["Covers legs, hips and glutes", "Portable control unit", "Travel backpack included"],
      review: { t: "After 3 weeks my legs no longer feel heavy and tired. Would definitely recommend.", n: "Joshua Bashford" } },
    shorts: { name: "Recovery Shorts for Hips & Glutes", price: 399, img: "../images/p-shorts-prod.webp", alt: "../images/g-shorts-1.webp", altPhoto: true, gallery: G("shorts", 2), cat: "recovery", rating: 4.9, reviews: 18, tags: ["Hips", "Glutes"], area: "Hips & glutes", forWho: "Tight hips, glutes and lower back",
      desc: "Targeted compression for hips and glutes. A great add-on to your recovery boots.",
      bullets: ["Targets hips and glutes", "Easy on, easy off", "Use on the couch or in bed"] },
    gun: { name: "Endurance Massage Gun", price: 199, img: "../images/p-massage-gun.webp", alt: "../images/g-gun-3.webp", gallery: G("gun", 4), cat: "recovery", rating: 4.8, reviews: 22, badge: "Under $200", tags: ["10 speeds", "4 heads"], area: "On the go", forWho: "Gym bag, travel and quick release",
      desc: "Deep-tissue percussion in your gym bag, for quick release before or after training.",
      bullets: ["10 speed levels", "4 professional massage heads", "High-torque, quiet motor"] },
    mat: { name: "Endurance Treadmill Floor Mat", price: 95, img: "../images/p-mat.webp", gallery: G("mat", 1), cat: "acc", rating: 4.9, reviews: 31, tags: ["Protects floors"],
      desc: "Protects floors and reduces noise and vibration under your treadmill.", bullets: ["Protects floors and carpets", "Reduces noise and vibration", "Fits most home treadmills"] },
    lube: { name: "Endurance Silicone Belt Lube", price: 47.95, img: "../images/p-lube.webp", gallery: G("lube", 1), cat: "acc", rating: 4.8, reviews: 19, tags: ["6 pack"],
      desc: "Keeps your belt running smoothly and extends the life of your motor.", bullets: ["100% silicone formula", "Extends belt and motor life", "Easy applicator bottle"] },
    ball: { name: "Trigger Point Massage Ball", price: 79, img: "../images/p-ball.webp", alt: "../images/g-ball-3.webp", gallery: G("ball", 4), cat: "acc", rating: 4.7, reviews: 12, tags: ["Vibrating"],
      desc: "A vibrating trigger-point ball for feet, calves, glutes and back.", bullets: ["Multi-speed vibration", "Targets knots and trigger points", "Fits in any gym bag"] },
    icebath: { name: "Portable Ice Bath", price: 799, img: "../images/p-ice-bath.webp", alt: "../images/g-icebath-3.webp", gallery: G("icebath", 4), cat: "acc", rating: 4.8, reviews: 9, badge: "New", tags: ["Insulated", "Portable"],
      desc: "An insulated, portable ice bath for cold therapy at home or on the road.", bullets: ["5-layer insulated fabric", "Sets up in minutes", "Packs down to travel"] },
  };
  const STARS = '<span class="stars">' + '<svg><use href="#i-star"/></svg>'.repeat(5) + "</span>";
  const STARS_SM = '<span class="stars stars--sm">' + '<svg><use href="#i-star"/></svg>'.repeat(5) + "</span>";
  const TICK = '<svg><use href="#i-check"/></svg>';
  const ap = (n) => money(n / 4);
  const fmtR = (r) => (r % 1 ? String(r) : r.toFixed(1));
  const priceHTML = (p, save = true) => `<div class="price ${p.was ? "is-sale" : ""}"><span>${money(p.price)}</span>${p.was ? `<s>${money(p.was)}</s>${save ? `<em>Save ${short(p.was - p.price)}</em>` : ""}` : ""}</div>`;

  /* ---------- announcement ---------- */
  const msgs = $$(".ann__msgs span");
  let ai = 0;
  setInterval(() => { msgs[ai].classList.remove("is-on"); ai = (ai + 1) % msgs.length; msgs[ai].classList.add("is-on"); }, 4000);

  /* ---------- header, search, mobile menu ---------- */
  const hd = $("#hd");
  addEventListener("scroll", () => hd.classList.toggle("is-scrolled", scrollY > 10), { passive: true });
  const srch = $("#srch");
  $("#searchBtn").addEventListener("click", () => { srch.classList.toggle("is-open"); if (srch.classList.contains("is-open")) setTimeout(() => $("input", srch).focus(), 200); });
  const mm = $("#mm");
  const closeMM = () => { mm.classList.remove("is-open"); mm.setAttribute("aria-hidden", "true"); };
  $("#burger").addEventListener("click", () => { mm.classList.add("is-open"); mm.setAttribute("aria-hidden", "false"); });
  $("#mmClose").addEventListener("click", closeMM);
  mm.addEventListener("click", (e) => { if (e.target === mm || e.target.closest("a")) closeMM(); });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeQV(); closeCart(); closeMM(); srch.classList.remove("is-open"); }
  });

  /* ---------- hero: 8 photo slides, auto-advances every 5s, never pauses on hover ---------- */
  const hx = $("#hx");
  const slides = $$(".hz__s", hx);
  const htabs = $$(".hzt", hx);
  const hxNum = $("#hxNum"), hxLabel = $("#hxLabel");
  const DUR = 5000;
  let cur = 0, timer;
  hx.style.setProperty("--dur", DUR / 1000 + "s");
  function go(i) {
    slides[cur].classList.remove("is-on");
    cur = (i + slides.length) % slides.length;
    const s = slides[cur];
    s.classList.add("is-on");
    hx.style.setProperty("--acc", s.dataset.acc);
    hxNum.textContent = String(cur + 1).padStart(2, "0");
    hxLabel.textContent = s.dataset.label;
    htabs.forEach((t, n) => {
      t.classList.toggle("is-on", n === cur);
      t.classList.toggle("is-done", n < cur);
      t.setAttribute("aria-selected", n === cur);
      const em = $("em", t); em.style.animation = "none"; void em.offsetWidth; em.style.animation = "";
    });
    clearTimeout(timer); timer = setTimeout(() => go(cur + 1), DUR);
  }
  htabs.forEach((t, i) => t.addEventListener("click", () => go(i)));
  $("#hxPrev").addEventListener("click", () => go(cur - 1));
  $("#hxNext").addEventListener("click", () => go(cur + 1));
  let tx = 0;
  hx.addEventListener("touchstart", (e) => (tx = e.touches[0].clientX), { passive: true });
  hx.addEventListener("touchend", (e) => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) go(cur + (d < 0 ? 1 : -1)); });
  // warm the next photos so cross-fades never show a blank frame
  setTimeout(() => slides.forEach((s) => { const im = $("img", s); im.loading = "eager"; }), 1200);
  hx.style.setProperty("--acc", slides[0].dataset.acc);
  timer = setTimeout(() => go(1), DUR);
  // keep the floating review badge and version switch off the hero progress bar
  new IntersectionObserver(([e]) => document.body.classList.toggle("at-hero", e.isIntersecting)).observe($(".hz__bar", hx));

  /* ---------- best sellers ---------- */
  const grid = $("#productGrid");
  const sets = { treadmill: ["hpt", "marathon", "predator", "kona"], recovery: ["boots", "pro3", "shorts", "gun"], acc: ["mat", "lube", "ball", "icebath"] };
  const FEAT = { treadmill: "Our #1 treadmill right now", recovery: "Our most-reviewed product", acc: "Most popular add-on" };
  function featured(key, tab) {
    const p = P[key];
    return `<article class="bf">
      <div class="bf__media" data-qv="${key}">
        ${p.badge ? `<span class="tag ${p.sale ? "tag--sale" : ""}">${p.badge}</span>` : ""}
        <button class="pc__wish wish" aria-label="Add to wishlist"><svg><use href="#i-heart"/></svg></button>
        <img src="${p.img}" alt="${p.name}" class="main ${p.alt ? "has-alt" : ""}">
        ${p.alt ? `<img src="${p.alt}" alt="" loading="lazy" class="alt ${p.altPhoto ? "photo" : ""}">` : ""}
      </div>
      <div class="bf__info">
        <div class="bf__top"><span class="bf__eyebrow">${FEAT[tab]}</span><span class="rate" title="Judge.me preview badge">${STARS_SM}<b>${fmtR(p.rating)}</b>(${p.reviews})</span></div>
        <h3 data-qv="${key}">${p.name}</h3>
        <p class="bf__desc">${p.desc}</p>
        <ul class="bf__list">${p.bullets.map((b) => `<li>${TICK}${b}</li>`).join("")}</ul>
        <div class="bf__buy">
          <div>${priceHTML(p)}<p class="pc__ap">or 4 × <b>${ap(p.price)}</b> with Afterpay</p></div>
          <div class="bf__ctas"><button class="b b--red" data-add="${key}">Add to bag</button><button class="b b--line" data-qv="${key}"><svg><use href="#i-eye"/></svg>Quick view</button></div>
        </div>
      </div>
    </article>`;
  }
  function rowCard(key, i) {
    const p = P[key];
    return `<article class="br" style="animation-delay:${(i + 1) * 80}ms">
      <div class="br__media" data-qv="${key}">
        ${p.badge ? `<span class="tag ${p.sale ? "tag--sale" : ""}">${p.badge}</span>` : ""}
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        <span class="br__qv"><svg><use href="#i-eye"/></svg>Quick view</span>
      </div>
      <div class="br__info">
        <div class="pc__top"><span class="rate">${STARS_SM}<b>${fmtR(p.rating)}</b>(${p.reviews})</span><span class="pc__stock"><i></i>In stock</span></div>
        <h3 class="pc__name" data-qv="${key}">${p.name}</h3>
        <div class="pc__tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
        <div class="pc__foot">
          <div>${priceHTML(p)}<p class="pc__ap">or 4 × <b>${ap(p.price)}</b> · ${p.cat === "treadmill" ? "Free delivery" : "Ships fast"}</p></div>
          <button class="pc__add" data-add="${key}" aria-label="Add ${p.name} to bag"><svg><use href="#i-plus"/></svg></button>
        </div>
      </div>
    </article>`;
  }
  const renderGrid = (tab) => {
    const k = sets[tab];
    grid.innerHTML = featured(k[0], tab) + `<div class="bs__list">${k.slice(1).map(rowCard).join("")}</div>`;
  };
  const utabs = $$(".utab"), ubar = $(".utabs__bar");
  const moveBar = (t) => { ubar.style.left = t.offsetLeft + "px"; ubar.style.width = t.offsetWidth + "px"; };
  function setTab(name) {
    const t = utabs.find((x) => x.dataset.tab === name);
    utabs.forEach((x) => { x.classList.toggle("is-on", x === t); x.setAttribute("aria-selected", x === t); });
    moveBar(t); renderGrid(name);
  }
  utabs.forEach((t) => t.addEventListener("click", () => setTab(t.dataset.tab)));
  $$("[data-tab-link]").forEach((a) => a.addEventListener("click", () => setTab(a.dataset.tabLink)));
  renderGrid("treadmill");
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => moveBar($(".utab.is-on")));
  addEventListener("resize", () => moveBar($(".utab.is-on")));

  /* ---------- QUICK VIEW ---------- */
  const qv = $("#qv");
  let qvKey, qvIdx = 0, qvQty = 1, qvImgs = [];
  function qvShow(i) {
    qvIdx = (i + qvImgs.length) % qvImgs.length;
    const im = $("#qvImg"); im.src = qvImgs[qvIdx]; im.style.animation = "none"; void im.offsetWidth; im.style.animation = "";
    $$("#qvThumbs button").forEach((b, n) => b.classList.toggle("is-on", n === qvIdx));
  }
  function openQV(key) {
    const p = P[key]; if (!p) return; qvKey = key; qvQty = 1;
    qvImgs = [p.img, ...p.gallery.filter((g) => !g.endsWith("-1.webp") || p.gallery.length === 1)].slice(0, 5);
    $("#qvBadge").textContent = p.badge || ""; $("#qvBadge").className = "tag" + (p.sale ? " tag--sale" : "");
    $("#qvImg").alt = p.name;
    $("#qvThumbs").innerHTML = qvImgs.map((s, n) => `<button data-i="${n}" aria-label="Image ${n + 1}"><img src="${s}" alt=""></button>`).join("");
    $$(".qv__main .arw").forEach((a) => (a.style.display = qvImgs.length > 1 ? "" : "none"));
    $("#qvRating").innerHTML = `${STARS_SM}<b>${fmtR(p.rating)}</b> · ${p.reviews} verified reviews`;
    $("#qvTitle").textContent = p.name;
    $("#qvPrice").className = "qv__price" + (p.was ? " is-sale" : "");
    $("#qvPrice").innerHTML = `<span>${money(p.price)}</span>${p.was ? `<s>${money(p.was)}</s><em>Save ${short(p.was - p.price)}</em>` : ""}`;
    $("#qvAp").innerHTML = `or 4 interest-free payments of <b>${ap(p.price)}</b> with Afterpay`;
    $("#qvDesc").textContent = p.desc;
    $("#qvBullets").innerHTML = p.bullets.map((b) => `<li>${TICK}${b}</li>`).join("");
    $("#qvShip").textContent = p.cat === "treadmill" ? "Free delivery" : "Fast dispatch";
    $("#qvReview").innerHTML = p.review ? `"${p.review.t}"<small>${p.review.n} · Verified buyer</small>` : "";
    $("#qvQty").textContent = 1;
    qvShow(0);
    qv.classList.add("is-open"); qv.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
    setTimeout(() => $(".qv__x").focus(), 50);
  }
  function closeQV() { if (!qv.classList.contains("is-open")) return; qv.classList.remove("is-open"); qv.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; }
  $$("[data-qv-close]").forEach((b) => b.addEventListener("click", closeQV));
  $("#qvPrev").addEventListener("click", () => qvShow(qvIdx - 1));
  $("#qvNext").addEventListener("click", () => qvShow(qvIdx + 1));
  $("#qvThumbs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) qvShow(+b.dataset.i); });
  $("#qvMinus").addEventListener("click", () => { qvQty = Math.max(1, qvQty - 1); $("#qvQty").textContent = qvQty; });
  $("#qvPlus").addEventListener("click", () => { qvQty++; $("#qvQty").textContent = qvQty; });
  $("#qvAdd").addEventListener("click", () => { closeQV(); addToCart(qvKey, true, qvQty); });

  /* ---------- delegated clicks ---------- */
  document.addEventListener("click", (e) => {
    const w = e.target.closest(".wish");
    if (w) { e.stopPropagation(); w.classList.toggle("is-on"); toast(w.classList.contains("is-on") ? "Saved to your wishlist" : "Removed from wishlist"); return; }
    const a = e.target.closest("[data-add]");
    if (a) { e.preventDefault(); const inCart = cartEl.contains(a); addToCart(a.dataset.add, !inCart); if (inCart) toast(P[a.dataset.add].name + " added"); return; }
    const q = e.target.closest("[data-qv]");
    if (q) { e.preventDefault(); closeCart(); openQV(q.dataset.qv); }
  });

  /* ---------- Judge.me reviews wall (real reviews from the store) ---------- */
  const R = [
    { p: "boots", n: "Ewan Harrison", d: "4 Oct 2024", t: "Ready for race day", b: "Purchased a week before my Hyrox race. Never used recovery boots before. Legs are normally heavy the morning after a big session, but I felt refreshed and ready to go. Now a nightly routine watching Netflix." },
    { p: "pro3", n: "Joshua Bashford", d: "Sep 2024", t: "Legs no longer heavy", b: "After using the Endurance 3.0 recovery pants for 3 weeks my legs no longer feel heavy and tired. I can run constantly and not get sore by the end of a hockey game. Would definitely recommend." },
    { p: "boots", n: "David Simmons", d: "23 Sep 2024", t: "Value for money!", b: "I've tried a few brands of recovery boots and these are as good, if not better, than the more expensive ones. Super comfortable, easy to use and a great help for my recovery. The team are an absolute pleasure to deal with!" },
    { p: "boots", n: "Deb", d: "9 Sep 2024", t: "The whole family uses them", b: "Bought them as a Father's Day present for my husband who has knee pain. He loves them, as do my teenage sons. They've been awesome for footy recovery too." },
    { p: "pro3", n: "Laure Mignot", d: "Aug 2024", t: "Great customer service and product", b: "I had an issue with the first unit and they were prompt in sending a new one. I absolutely love the full leg and hip pants. It helps my training recovery and is so easy to use. Worth it!" },
    { p: "boots", n: "Blair", d: "2 Oct 2024", t: "Use them every night", b: "I love the recovery boots and use them every night. I also have the shorts which are great too. Looking forward to trying the arm sleeves when they come." },
    { p: "pro3", n: "Chris Docker", d: "Aug 2024", t: "Highly recommend!!!", b: "Legs are feeling better every day. Faster on the tennis court!" },
    { p: "boots", n: "Ben Dickson", d: "28 Sep 2024", t: "Recovery boots", b: "Had great results with the boots so far. Very helpful in my lower-leg recovery." },
    { p: "pro3", n: "Tanya", d: "Jul 2024", t: "Teens love them", b: "Boots are great. The teens love them and their legs feel refreshed between sport sessions." },
  ];
  const track = $("#revTrack"), bar = $("#revBar");
  let rFilter = "all";
  function renderReviews() {
    const list = R.filter((r) => rFilter === "all" || r.p === rFilter);
    track.innerHTML = list.map((r, i) => {
      const p = P[r.p];
      const ini = r.n.split(" ").map((x) => x[0]).join("").slice(0, 2);
      return `<article class="rcard" style="animation-delay:${Math.min(i, 5) * 60}ms">
        <div class="rcard__who"><span class="rcard__av">${ini}</span><div><b>${r.n}</b><small><svg><use href="#i-verified"/></svg>Verified buyer</small></div><span class="rcard__date">${r.d}</span></div>
        ${STARS}
        <h4>${r.t}</h4><p>${r.b}</p>
        <a href="#" class="rcard__prod" data-qv="${r.p}"><img src="${p.img}" alt=""><span>${p.name.replace("Endurance ", "")}<small>${short(p.price)} · View product</small></span><svg><use href="#i-arrow"/></svg></a>
      </article>`;
    }).join("");
    track.scrollLeft = 0; updBar();
  }
  function updBar() {
    const max = track.scrollWidth - track.clientWidth;
    const vis = Math.max((track.clientWidth / track.scrollWidth) * 100, 10);
    bar.style.width = vis + "%";
    bar.style.left = (max > 0 ? (track.scrollLeft / max) * (100 - vis) : 0) + "%";
  }
  track.addEventListener("scroll", updBar, { passive: true });
  addEventListener("resize", updBar);
  const stepR = () => (track.firstElementChild ? track.firstElementChild.offsetWidth + 18 : 300);
  $("#revNext").addEventListener("click", () => track.scrollBy({ left: stepR(), behavior: "smooth" }));
  $("#revPrev").addEventListener("click", () => track.scrollBy({ left: -stepR(), behavior: "smooth" }));
  /* drag to scroll with the mouse (touch already scrolls natively) */
  let dragX = 0, dragStart = 0, dragged = false, down = false;
  track.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    down = true; dragged = false; dragX = e.clientX; dragStart = track.scrollLeft;
  });
  addEventListener("pointermove", (e) => {
    if (!down) return;
    const d = e.clientX - dragX;
    if (!dragged && Math.abs(d) > 5) { dragged = true; track.classList.add("is-drag"); }
    if (dragged) track.scrollLeft = dragStart - d;
  });
  addEventListener("pointerup", () => {
    if (!down) return;
    down = false;
    if (dragged) {
      track.classList.remove("is-drag");
      const st = stepR();
      track.scrollTo({ left: Math.round(track.scrollLeft / st) * st, behavior: "smooth" });
      setTimeout(() => (dragged = false), 0);
    }
  });
  track.addEventListener("click", (e) => { if (dragged) { e.preventDefault(); e.stopPropagation(); } }, true);
  $$(".chip").forEach((c) => c.addEventListener("click", () => {
    $$(".chip").forEach((x) => x.classList.toggle("is-on", x === c)); rFilter = c.dataset.filter; renderReviews();
  }));
  renderReviews();

  /* ---------- recovery: product picker ---------- */
  const REC = ["boots", "pro3", "shorts", "gun"];
  const SHORT = { boots: "Sport Boots", pro3: "3.0 Pro", shorts: "Shorts", gun: "Massage Gun" };
  $("#recPicks").innerHTML = REC.map((k, i) => `<button class="pick ${i ? "" : "is-on"}" data-rec="${k}" role="tab" aria-selected="${!i}"><img src="${P[k].img}" alt=""><span>${SHORT[k]}<small>${short(P[k].price)}</small></span></button>`).join("");
  function renderRec(k) {
    const p = P[k];
    const tags = p.bullets.slice(0, 2).concat(p.area ? ["Targets: " + p.area.toLowerCase()] : []);
    $("#recPanel").innerHTML = `<div class="rp">
      <div class="rp__top"><div><h3>${p.name}</h3><p class="rp__for">Best for: <b>${p.forWho}</b></p></div><span class="rate">${STARS_SM}<b>${fmtR(p.rating)}</b>(${p.reviews})</span></div>
      <div class="rp__tags">${tags.map((t) => `<span><svg><use href="#i-check"/></svg>${t}</span>`).join("")}</div>
      <div class="rp__buy">${priceHTML(p)}<div class="rp__ctas"><button class="b b--ink" data-add="${k}">Add to bag</button><button class="b b--line" data-qv="${k}">Quick view</button></div></div>
    </div>`;
  }
  $$("#recPicks .pick").forEach((b) => b.addEventListener("click", () => {
    $$("#recPicks .pick").forEach((x) => { x.classList.toggle("is-on", x === b); x.setAttribute("aria-selected", x === b); });
    renderRec(b.dataset.rec);
  }));
  renderRec("boots");

  /* ---------- treadmill finder: live sentence builder ---------- */
  const MATCH = {
    walk: { fold: ["marathon", "hpt"], room: ["cardio", "marathon"] },
    run: { fold: ["predator", "marathon"], room: ["cardio", "predator"] },
    incline: { fold: ["hpt", "predator"], room: ["hpt", "cardio"] },
    heavy: { fold: ["kona", "predator"], room: ["kona", "cardio"] },
  };
  const WHY = {
    walk: "Smooth and quiet for daily walking and weight loss",
    run: "A cushioned deck that's kind to your joints at pace",
    incline: "Steep hill-walking burns more with less impact",
    heavy: "Built tough for the whole family, every day",
    fold: "Folds away when you're done",
    room: "Stays set up, ready whenever you are",
  };
  const WORD = { walk: "walking", run: "running", incline: "incline walking", heavy: "the whole family", fold: "needs to fold away", room: "can stay set up" };
  const F = { goal: "walk", space: "fold" };
  function showMatch(forceKey) {
    const [k, altK] = MATCH[F.goal][F.space];
    const key = forceKey || k, other = forceKey ? k : altK;
    const p = P[key], o = P[other];
    $("#fndRes").innerHTML = `<div class="fr">
      <div class="fr__top"><span class="fr__badge"><i></i>${forceKey ? "Also a great fit" : "Your best match"}</span><div class="rate">${STARS_SM}<b>${fmtR(p.rating)}</b>(${p.reviews})</div></div>
      <div class="fr__img"><img src="${p.img}" alt="${p.name}"></div>
      <h3>${p.name}</h3>
      <ul><li>${TICK}${WHY[F.goal]}</li><li>${TICK}${F.space === "fold" && !p.folds ? "Two machines in one footprint saves floor space" : WHY[F.space]}</li><li>${TICK}${p.bullets[0]}</li></ul>
      <div class="fr__buy">${priceHTML(p)}<div class="fr__ctas"><button class="b b--red" data-add="${key}">Add to bag</button><button class="b b--line" data-qv="${key}">Quick view</button></div></div>
      <p class="fr__alt">Also consider <button data-alt="${other}">${o.name}</button></p>
    </div>`;
  }
  $$(".opts").forEach((g) => g.addEventListener("click", (e) => {
    const b = e.target.closest(".opt"); if (!b) return;
    const grp = g.dataset.group;
    $$(".opt", g).forEach((x) => { x.classList.toggle("is-on", x === b); x.setAttribute("aria-pressed", x === b); });
    F[grp] = b.dataset.v;
    const slot = $(grp === "goal" ? "#slotGoal" : "#slotSpace");
    slot.textContent = WORD[b.dataset.v]; slot.classList.remove("flash"); void slot.offsetWidth; slot.classList.add("flash");
    showMatch();
  }));
  $("#fndRes").addEventListener("click", (e) => {
    const alt = e.target.closest("[data-alt]");
    if (alt) { const [k] = MATCH[F.goal][F.space]; showMatch(alt.dataset.alt === k ? undefined : alt.dataset.alt); }
  });
  showMatch();

  /* ---------- newsletter ---------- */
  $("#newsletter").addEventListener("submit", (e) => { e.preventDefault(); e.target.reset(); toast("You're in! Check your inbox for $50 off."); });

  /* ---------- footer wordmark: per-letter hover colours + fit to width ---------- */
  const wm = $("#wordmark");
  const COLORS = ["#ff4b3e", "#f2a81d", "#4fb3f2", "#3ddc97", "#ff8a3d", "#a48bff"];
  let ci = 0;
  $$(".wordmark__w", wm).forEach((w, wi) => {
    w.innerHTML = [...w.textContent].map((ch) => `<span class="ch${wi === 1 ? " serif" : ""}" style="--c:${COLORS[ci++ % COLORS.length]}">${ch}</span>`).join("");
  });
  wm.addEventListener("touchstart", (e) => { const c = e.target.closest(".ch"); if (c) { c.classList.add("lit"); setTimeout(() => c.classList.remove("lit"), 900); } }, { passive: true });
  function fitWordmark() {
    wm.style.fontSize = "100px";
    const stacked = getComputedStyle(wm).flexDirection === "column";
    const avail = wm.clientWidth;
    const words = $$(".wordmark__w", wm).map((w) => w.getBoundingClientRect().width);
    const gap = 0.2 * 100;
    const need = stacked ? Math.max(...words) : words.reduce((x, y) => x + y, 0) + gap * (words.length - 1);
    wm.style.fontSize = Math.floor((100 * avail) / need) - 1 + "px";
  }
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(fitWordmark);
  addEventListener("resize", fitWordmark);

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }), { threshold: 0.12 });
  $$(".rv").forEach((el) => io.observe(el));

  /* ---------- SIDE CART ---------- */
  const cart = [];
  const FREE = 500;
  const cartEl = $("#cart"), overlay = $("#cartOverlay");
  function openCart() { cartEl.classList.add("is-open"); overlay.classList.add("is-open"); cartEl.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; }
  function closeCart() { if (!cartEl.classList.contains("is-open")) return; cartEl.classList.remove("is-open"); overlay.classList.remove("is-open"); cartEl.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; }
  $("#bagBtn").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);
  $$("[data-close-cart]").forEach((a) => a.addEventListener("click", closeCart));

  function addToCart(key, open = true, qty = 1) {
    const line = cart.find((l) => l.key === key);
    line ? (line.qty += qty) : cart.push({ key, qty });
    renderCart();
    const c = $("#bagCount"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
    if (open) openCart();
  }
  function upsellKeys() {
    const has = (c) => cart.some((l) => P[l.key].cat === c);
    let pool, title;
    if (has("treadmill")) { pool = ["mat", "lube", "boots", "gun", "ball"]; title = "Complete your home gym"; }
    else if (has("recovery")) { pool = ["gun", "ball", "shorts", "icebath", "boots"]; title = "Recover even better"; }
    else { pool = ["boots", "hpt", "gun", "mat", "ball"]; title = "Popular right now"; }
    return { title, keys: pool.filter((k) => !cart.some((l) => l.key === k)) };
  }
  function renderCart() {
    const count = cart.reduce((a, l) => a + l.qty, 0);
    const hasTm = cart.some((l) => P[l.key].cat === "treadmill");
    const protect = $("#protect");
    if (!hasTm) protect.checked = false;
    const sub = cart.reduce((a, l) => a + P[l.key].price * l.qty, 0) + (protect.checked ? 79 : 0);
    $("#bagCount").textContent = count;
    $("#cartHeadCount").textContent = `(${count})`;
    $("#cartItems").innerHTML = cart.map((l) => {
      const p = P[l.key];
      return `<div class="ci"><img src="${p.img}" alt=""><div>
        <div class="ci__top"><strong>${p.name}</strong><button class="ci__rm" data-rm="${l.key}">Remove</button></div>
        <div class="ci__meta">★ ${fmtR(p.rating)} · ${p.reviews} reviews${p.cat === "treadmill" ? " · Free delivery" : ""}</div>
        <div class="ci__bot"><div class="qty"><button data-q="-1" data-k="${l.key}" aria-label="Decrease"><svg><use href="#i-minus"/></svg></button><span>${l.qty}</span><button data-q="1" data-k="${l.key}" aria-label="Increase"><svg><use href="#i-plus"/></svg></button></div>
        <span class="ci__price">${p.was ? `<s>${money(p.was * l.qty)}</s>` : ""}${money(p.price * l.qty)}</span></div>
      </div></div>`;
    }).join("");
    $("#cartEmpty").classList.toggle("is-on", !cart.length);
    $("#cartFoot").classList.toggle("is-hidden", !cart.length);
    $(".cart__protect").classList.toggle("is-hidden", !hasTm);
    $("#cartSubtotal").textContent = money(sub);
    $("#cartAp").textContent = ap(sub);
    const left = FREE - sub;
    $("#shipMsg").innerHTML = hasTm ? "Your treadmill ships with <b>free delivery</b>" : left > 0 ? `Add <b>${money(left)}</b> more for <b>free express delivery</b>` : "You've unlocked <b>free express delivery</b>";
    $("#shipBar").style.width = (hasTm ? 100 : Math.min(100, (sub / FREE) * 100)) + "%";
    const u = upsellKeys();
    $("#upsellTitle").textContent = u.title;
    $("#upsellTrack").innerHTML = u.keys.map((k) => {
      const p = P[k];
      return `<div class="uc"><img src="${p.img}" alt=""><strong>${p.name}</strong><div class="uc__row"><span>${short(p.price)}</span><small>★ ${fmtR(p.rating)}</small></div><button data-add="${k}">+ Add</button></div>`;
    }).join("");
  }
  $("#cartItems").addEventListener("click", (e) => {
    const q = e.target.closest("[data-q]"), rm = e.target.closest("[data-rm]");
    if (q) { const l = cart.find((x) => x.key === q.dataset.k); l.qty += +q.dataset.q; if (l.qty < 1) cart.splice(cart.indexOf(l), 1); renderCart(); }
    if (rm) { cart.splice(cart.findIndex((x) => x.key === rm.dataset.rm), 1); renderCart(); }
  });
  $("#protect").addEventListener("change", renderCart);
  const ut = $("#upsellTrack");
  $("#upNext").addEventListener("click", () => ut.scrollBy({ left: ut.clientWidth / 2, behavior: "smooth" }));
  $("#upPrev").addEventListener("click", () => ut.scrollBy({ left: -ut.clientWidth / 2, behavior: "smooth" }));
  renderCart();

  /* ---------- toast ---------- */
  let tt;
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("is-on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("is-on"), 2600); }
})();
