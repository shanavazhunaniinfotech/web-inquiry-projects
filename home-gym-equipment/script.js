/* Home Gym Equipment Australia, homepage prototype */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = (n) => "$" + n.toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const short = (n) => "$" + n.toLocaleString("en-AU", { maximumFractionDigits: 2 });

  /* ---------- catalogue (prices from homegymequipment.com.au) ---------- */
  const P = {
    hpt:      { name: "Endurance HPT Incline Treadmill", price: 1699, was: 3199, img: "images/p-hpt.webp", cat: "treadmill", rating: 4.9, reviews: 42, badge: "Save $1,500", sale: true, note: "Flat running plus steep hill-walking in one machine." },
    marathon: { name: "Endurance Marathon Treadmill", price: 1699, img: "images/p-marathon.webp", cat: "treadmill", rating: 4.8, reviews: 36, badge: "Free workout app", note: "Quiet, cushioned and folds away. A great daily walker." },
    predator: { name: "Endurance Predator Treadmill", price: 2299, img: "images/p-predator.webp", cat: "treadmill", rating: 4.9, reviews: 28, badge: "Max cushion deck", note: "Max cushion deck for higher-mileage running at home." },
    kona:     { name: "Endurance Kona Treadmill", price: 4499, img: "images/p-kona.webp", cat: "treadmill", rating: 5.0, reviews: 14, badge: "Commercial grade", note: "Commercial-grade build for busy, multi-user households." },
    boots:    { name: "Endurance Sport Recovery Boots", price: 799, was: 1299, img: "images/p-boots-sport.webp", cat: "recovery", rating: 4.85, reviews: 137, badge: "Best seller", sale: true },
    pro3:     { name: "Endurance 3.0 Pro for Legs, Hips & Glutes", price: 1649, was: 1899, img: "images/p-pro3.webp", cat: "recovery", rating: 4.91, reviews: 56, badge: "Top rated", sale: true },
    shorts:   { name: "Recovery Shorts for Hips & Glutes", price: 399, img: "images/p-shorts-prod.webp", cat: "recovery", rating: 4.9, reviews: 18 },
    gun:      { name: "Endurance Massage Gun", price: 199, img: "images/p-massage-gun.webp", cat: "recovery", rating: 4.8, reviews: 22, badge: "Under $200" },
    mat:      { name: "Endurance Treadmill Floor Mat", price: 95, img: "images/p-mat.webp", cat: "acc", rating: 4.9, reviews: 31 },
    lube:     { name: "Endurance Silicone Belt Lube", price: 47.95, img: "images/p-lube.webp", cat: "acc", rating: 4.8, reviews: 19 },
    ball:     { name: "Trigger Point Massage Ball", price: 79, img: "images/p-ball.webp", cat: "acc", rating: 4.7, reviews: 12 },
    icebath:  { name: "Portable Ice Bath", price: 799, img: "images/p-ice-bath.webp", cat: "recovery", rating: 4.8, reviews: 9 },
  };
  const STARS = '<span class="stars">' + '<svg><use href="#i-star"/></svg>'.repeat(5) + "</span>";
  const ap = (n) => money(n / 4);

  /* ---------- announcement bar ---------- */
  const msgs = $$(".topbar__msgs span");
  let ai = 0;
  const showMsg = (d) => { msgs[ai].classList.remove("is-active"); ai = (ai + d + msgs.length) % msgs.length; msgs[ai].classList.add("is-active"); };
  $$("[data-ann]").forEach((b) => b.addEventListener("click", () => showMsg(+b.dataset.ann)));
  setInterval(() => showMsg(1), 4500);

  /* ---------- header ---------- */
  const header = $("#header");
  addEventListener("scroll", () => header.classList.toggle("is-scrolled", scrollY > 10), { passive: true });
  const menu = $("#mobileMenu");
  $("#burger").addEventListener("click", () => menu.classList.add("is-open"));
  $("#menuClose").addEventListener("click", () => menu.classList.remove("is-open"));
  menu.addEventListener("click", (e) => { if (e.target === menu || e.target.closest("a")) menu.classList.remove("is-open"); });
  addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement.tagName !== "INPUT") { const s = $(".search input"); if (s && s.offsetParent) { e.preventDefault(); s.focus(); } }
    if (e.key === "Escape") closeCart();
  });

  /* ---------- hero slider ---------- */
  const hero = $("#hero");
  const slides = $$(".slide", hero);
  const dots = $$(".dot", hero);
  const DUR = 7000;
  let cur = 0, timer;
  hero.style.setProperty("--dur", DUR / 1000 + "s");
  slides.forEach((s) => s.style.setProperty("--sa", s.dataset.accent));
  const fc = $("#featureCard");
  function setFeature(key) {
    const p = P[key];
    fc.classList.remove("swap"); void fc.offsetWidth; fc.classList.add("swap");
    setTimeout(() => {
      $("#fcImg").src = p.img;
      $("#fcName").textContent = p.name;
      $("#fcPrice").innerHTML = money(p.price) + (p.was ? "<s>" + money(p.was) + "</s>" : "");
      fc.dataset.key = key;
    }, 220);
  }
  function go(i) {
    slides[cur].classList.remove("is-active"); dots[cur].classList.remove("is-active");
    cur = (i + slides.length) % slides.length;
    slides[cur].classList.add("is-active"); dots[cur].classList.add("is-active");
    // restart ring animation
    const c = dots[cur].querySelector("circle"); c.style.animation = "none"; void c.offsetWidth; c.style.animation = "";
    setFeature(slides[cur].dataset.product);
    restart();
  }
  function restart() { clearTimeout(timer); if (!hero.classList.contains("is-paused")) timer = setTimeout(() => go(cur + 1), DUR); }
  dots.forEach((d, i) => d.addEventListener("click", () => go(i)));
  hero.addEventListener("mouseenter", () => { hero.classList.add("is-paused"); clearTimeout(timer); });
  hero.addEventListener("mouseleave", () => { hero.classList.remove("is-paused"); restart(); });
  let tx = 0;
  hero.addEventListener("touchstart", (e) => (tx = e.touches[0].clientX), { passive: true });
  hero.addEventListener("touchend", (e) => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) go(cur + (d < 0 ? 1 : -1)); });
  setFeature("marathon");
  restart();
  $("#fcAdd").addEventListener("click", () => addToCart(fc.dataset.key || "marathon"));

  /* ---------- best sellers ---------- */
  const grid = $("#productGrid");
  const sets = { treadmill: ["hpt", "marathon", "predator", "kona"], recovery: ["boots", "pro3", "shorts", "gun"] };
  function card(key, i) {
    const p = P[key];
    return `<article class="pcard" style="animation-delay:${i * 70}ms">
      <div class="pcard__media">
        ${p.badge ? `<span class="badge ${p.sale ? "badge--sale" : ""}">${p.badge}</span>` : ""}
        <img src="${p.img}" alt="${p.name}" loading="lazy">
      </div>
      <button class="wish" aria-label="Add to wishlist"><svg><use href="#i-heart"/></svg></button>
      <button class="quick" data-add="${key}"><svg><use href="#i-plus"/></svg><span>Quick add</span></button>
      <div class="pcard__body">
        <div class="jdgm-badge" title="Judge.me preview badge">${STARS}<b>${p.rating % 1 ? p.rating : p.rating.toFixed(1)}</b>(${p.reviews} reviews)</div>
        <a href="#" class="pcard__title">${p.name}</a>
        <div class="pcard__price ${p.was ? "is-sale" : ""}"><span>${money(p.price)}</span>${p.was ? `<s>${money(p.was)}</s>` : ""}</div>
        <p class="pcard__ap">or 4 × <b>${ap(p.price)}</b> with Afterpay</p>
      </div>
    </article>`;
  }
  function renderGrid(tab) {
    grid.innerHTML = sets[tab].map(card).join("");
    // keep the quick-add button inside the media box on all sizes
    $$(".pcard", grid).forEach((c) => { const m = $(".pcard__media", c); m.append($(".wish", c), $(".quick", c)); });
  }
  const tabs = $$(".tab"), pill = $(".tabs__pill");
  function movePill(t) { pill.style.left = t.offsetLeft + "px"; pill.style.width = t.offsetWidth + "px"; }
  tabs.forEach((t) => t.addEventListener("click", () => {
    tabs.forEach((x) => x.classList.toggle("is-active", x === t)); movePill(t); renderGrid(t.dataset.tab);
  }));
  renderGrid("treadmill");
  requestAnimationFrame(() => movePill($(".tab.is-active")));
  addEventListener("resize", () => movePill($(".tab.is-active")));
  document.addEventListener("click", (e) => {
    const w = e.target.closest(".wish"); if (w) { w.classList.toggle("is-on"); toast(w.classList.contains("is-on") ? "Saved to your wishlist" : "Removed from wishlist"); }
  });

  /* ---------- mini recovery products ---------- */
  $("#miniRecovery").innerHTML = ["boots", "pro3", "shorts", "gun"].map((k) => {
    const p = P[k];
    return `<div class="mini"><img src="${p.img}" alt="" loading="lazy"><div><strong>${p.name}</strong><span>${short(p.price)}${p.was ? `<s>${short(p.was)}</s>` : ""}</span><small><svg><use href="#i-star"/></svg>${p.rating} · ${p.reviews} reviews</small></div><button data-add="${k}" aria-label="Add ${p.name}"><svg><use href="#i-plus"/></svg></button></div>`;
  }).join("");

  /* ---------- Judge.me reviews (real reviews from the store) ---------- */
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
  const track = $("#revTrack");
  function renderReviews(f) {
    const list = R.filter((r) => f === "all" || r.p === f);
    track.innerHTML = list.map((r, i) => {
      const p = P[r.p];
      const ini = r.n.split(" ").map((x) => x[0]).join("").slice(0, 2);
      return `<article class="rev" style="animation-delay:${i * 60}ms">
        <div class="rev__top">${STARS}<span class="rev__date">${r.d}</span></div>
        <h4>${r.t}</h4><p>${r.b}</p>
        <a href="#" class="rev__product"><img src="${p.img}" alt="">${p.name}</a>
        <div class="rev__author"><span class="rev__av">${ini}</span><div><b>${r.n}</b><span class="rev__verified"><svg><use href="#i-verified"/></svg>Verified buyer</span></div></div>
      </article>`;
    }).join("");
    track.scrollLeft = 0; updBar();
  }
  const bar = $("#revBar");
  function updBar() {
    const max = track.scrollWidth - track.clientWidth;
    const vis = track.clientWidth / track.scrollWidth;
    bar.style.width = Math.max(vis * 100, 12) + "%";
    bar.style.marginLeft = (max > 0 ? (track.scrollLeft / max) * (100 - Math.max(vis * 100, 12)) : 0) + "%";
  }
  track.addEventListener("scroll", updBar, { passive: true });
  addEventListener("resize", updBar);
  const step = () => (track.firstElementChild ? track.firstElementChild.offsetWidth + 20 : 300);
  $("#revNext").addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
  $("#revPrev").addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
  $$(".chip").forEach((c) => c.addEventListener("click", () => { $$(".chip").forEach((x) => x.classList.toggle("is-active", x === c)); renderReviews(c.dataset.filter); }));
  renderReviews("all");

  /* ---------- countdown (rolls to next Sunday midnight) ---------- */
  function nextSunday() { const d = new Date(); d.setHours(23, 59, 59, 0); d.setDate(d.getDate() + ((7 - d.getDay()) % 7)); return d; }
  const end = nextSunday();
  const cd = Object.fromEntries($$("[data-cd]").map((e) => [e.dataset.cd, e]));
  function tick() {
    let s = Math.max(0, Math.floor((end - new Date()) / 1000));
    const v = { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
    for (const k in v) cd[k].textContent = String(v[k]).padStart(2, "0");
  }
  tick(); setInterval(tick, 1000);

  /* ---------- treadmill finder ---------- */
  const tags = { marathon: "Best for walking", predator: "Best for runners", hpt: "Best for incline", kona: "Best for heavy use" };
  $$("#finderOpts button").forEach((b) => b.addEventListener("click", () => {
    $$("#finderOpts button").forEach((x) => x.classList.toggle("is-active", x === b));
    const k = b.dataset.pick, p = P[k];
    $("#finderResult").innerHTML = `<div class="match"><img src="${p.img}" alt="${p.name}"><div>
      <span class="match__tag">${tags[k]} · Your match</span><h3>${p.name}</h3><p>${p.note}</p>
      <div class="pcard__price ${p.was ? "is-sale" : ""}"><span>${money(p.price)}</span>${p.was ? `<s>${money(p.was)}</s>` : ""}</div>
      <button class="btn btn--dark" data-add="${k}">Add to bag <svg><use href="#i-arrow"/></svg></button></div></div>`;
  }));
  $("#callback").addEventListener("submit", (e) => { e.preventDefault(); e.target.reset(); toast("Thanks! A treadmill expert will call you soon."); });
  $("#newsletter").addEventListener("submit", (e) => { e.preventDefault(); e.target.reset(); toast("You're in! Check your inbox for $50 off."); });

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }), { threshold: 0.15 });
  $$(".reveal, .histogram").forEach((el) => io.observe(el));

  /* ---------- SIDE CART ---------- */
  const cart = [];
  const FREE = 500;
  const cartEl = $("#cart"), overlay = $("#cartOverlay");
  function openCart() { cartEl.classList.add("is-open"); overlay.classList.add("is-open"); cartEl.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; }
  function closeCart() { cartEl.classList.remove("is-open"); overlay.classList.remove("is-open"); cartEl.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; }
  $("#bagBtn").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);
  $$("[data-close-cart]").forEach((a) => a.addEventListener("click", closeCart));

  function addToCart(key, open = true) {
    const line = cart.find((l) => l.key === key);
    line ? line.qty++ : cart.push({ key, qty: 1 });
    renderCart();
    const c = $("#bagCount"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
    if (open) openCart();
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-add]"); if (!b) return;
    e.preventDefault();
    const inCart = cartEl.contains(b);
    addToCart(b.dataset.add, !inCart);
    if (inCart) toast(P[b.dataset.add].name + " added");
  });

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
    let sub = cart.reduce((a, l) => a + P[l.key].price * l.qty, 0) + (protect.checked ? 79 : 0);
    $("#bagCount").textContent = count;
    $("#cartHeadCount").textContent = `(${count})`;
    $("#cartItems").innerHTML = cart.map((l) => {
      const p = P[l.key];
      return `<div class="citem"><img src="${p.img}" alt=""><div>
        <div class="citem__top"><strong>${p.name}</strong><button class="citem__rm" data-rm="${l.key}">Remove</button></div>
        <div class="citem__meta"><svg><use href="#i-star"/></svg>${p.rating} · ${p.reviews} reviews${p.cat === "treadmill" ? " · Free delivery" : ""}</div>
        <div class="citem__bottom"><div class="qty"><button data-q="-1" data-k="${l.key}" aria-label="Decrease"><svg><use href="#i-minus"/></svg></button><span>${l.qty}</span><button data-q="1" data-k="${l.key}" aria-label="Increase"><svg><use href="#i-plus"/></svg></button></div>
        <span class="citem__price">${p.was ? `<s>${money(p.was * l.qty)}</s>` : ""}${money(p.price * l.qty)}</span></div>
      </div></div>`;
    }).join("");
    $("#cartEmpty").classList.toggle("is-on", !cart.length);
    $("#cartFoot").classList.toggle("is-hidden", !cart.length);
    $(".cart__protect").classList.toggle("is-hidden", !hasTm);
    $("#cartSubtotal").textContent = money(sub);
    $("#cartAp").textContent = ap(sub);
    const left = FREE - sub;
    $("#shipMsg").innerHTML = hasTm ? "Your treadmill ships with <b>free delivery</b> 🎉" : left > 0 ? `Add <b>${money(left)}</b> more for <b>free express delivery</b>` : "You've unlocked <b>free express delivery</b> 🎉";
    $("#shipBar").style.width = (hasTm ? 100 : Math.min(100, (sub / FREE) * 100)) + "%";
    const u = upsellKeys();
    $("#upsellTitle").textContent = u.title;
    $("#upsellTrack").innerHTML = u.keys.map((k) => {
      const p = P[k];
      return `<div class="ucard"><img src="${p.img}" alt=""><strong>${p.name}</strong><div class="ucard__row"><span>${short(p.price)}</span><small><svg><use href="#i-star"/></svg>${p.rating}</small></div><button data-add="${k}"><svg><use href="#i-plus"/></svg>Add</button></div>`;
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
