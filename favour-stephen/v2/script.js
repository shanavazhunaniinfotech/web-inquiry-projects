/* Deskwell — Design 2 script */
(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const IMG = (id, w = 600) => `https://images.unsplash.com/photo-${id}?w=${w}&q=72&auto=format&fit=crop`;
  const WA = "2348000000000";
  const RATE = 1550;
  const FREE_SHIP = 300000, GIFT = 600000;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lenis = null;

  /* ---------- Data (same catalogue as Design 1) ---------- */
  const P = {
    halo: { name: "Halo Ergonomic Task Chair", cat: "chairs", price: 189000, was: 235000, img: "1580480055273-228ff5388ef8", rating: 4.9, reviews: 412, colors: [["Stone", "#9a948b"], ["Black", "#1d1d1b"], ["Navy", "#33465a"]], badge: ["#1 Best seller", "hot"], stock: 7,
      desc: "Our best-selling chair. Adaptive lumbar support, cool high-density foam and a 5-year warranty — built for 8+ hour days.",
      specs: [["Seat height", "44–54 cm"], ["Max weight", "130 kg"], ["Warranty", "5 years"], ["Assembly", "Free"]] },
    lift: { name: "Lift Pro Electric Standing Desk", cat: "desks", price: 520000, was: 610000, img: "1518455027359-f3f8164ba6bd", rating: 4.9, reviews: 188, colors: [["White", "#f1efe9"], ["Oak", "#c89c6b"], ["Black", "#222"]], badge: ["Save 15%", "hot"], stock: 5,
      desc: "Dual-motor sit-stand desk with 4 memory presets. Switch from sitting to standing in 12 seconds.",
      specs: [["Top size", "140 × 70 cm"], ["Height", "62–127 cm"], ["Motors", "Dual, quiet"], ["Warranty", "5 years"]] },
    mira: { name: "Mira Leather Task Chair", cat: "chairs", price: 215000, was: 249000, img: "1612372606404-0ab33e7187ee", rating: 4.8, reviews: 203, colors: [["Cognac", "#a0522d"], ["Black", "#1d1d1b"]], badge: ["New", "new"], stock: 14,
      desc: "Soft-touch leather, swivel base and tilt lock. Looks great in a home office or client-facing space.",
      specs: [["Seat height", "45–55 cm"], ["Max weight", "120 kg"], ["Warranty", "5 years"], ["Material", "PU leather"]] },
    pedestal: { name: "Oak 3-Drawer Pedestal", cat: "storage", price: 145000, was: null, img: "1616464916356-3a777b2b60b1", rating: 4.8, reviews: 121, colors: [["Oak", "#c89c6b"], ["White", "#f1efe9"]], badge: null, stock: 30,
      desc: "Rolls under any desk. Three soft-close drawers, one lockable for files and valuables.",
      specs: [["Size", "40 × 50 × 60 cm"], ["Drawers", "3 soft-close"], ["Lock", "Yes"], ["Warranty", "5 years"]] },
    chairman: { name: "Chairman Executive Leather Chair", cat: "chairs", price: 345000, was: null, img: "1505797149-43b0069ec26b", rating: 4.8, reviews: 156, colors: [["Tan", "#8a4b2a"], ["Black", "#1d1d1b"]], badge: ["Executive pick", ""], stock: 22,
      desc: "High-back executive chair with chrome frame and full-grain leather finish. Made for the corner office.",
      specs: [["Seat height", "46–56 cm"], ["Max weight", "150 kg"], ["Warranty", "5 years"], ["Material", "Leather + chrome"]] },
    oslo: { name: "Oslo Solid Wood Writing Desk", cat: "desks", price: 265000, was: null, img: "1611269154421-4e27233ac5c7", rating: 4.7, reviews: 97, colors: [["Walnut", "#6b4a2f"], ["Oak", "#c89c6b"]], badge: null, stock: 18,
      desc: "Slim solid-wood desk with a hidden cable tray. Perfect for home offices and smaller rooms.",
      specs: [["Top size", "120 × 60 cm"], ["Height", "75 cm"], ["Material", "Solid wood"], ["Warranty", "5 years"]] },
    conf: { name: "Assembly 8-Seat Conference Table", cat: "meeting", price: 850000, was: 960000, img: "1517502884422-41eaead166d4", rating: 4.9, reviews: 42, colors: [["Oak", "#c89c6b"], ["Walnut", "#6b4a2f"]], badge: ["Bulk favourite", ""], stock: 4,
      desc: "Solid timber boardroom table for 8 with built-in power and cable ports.",
      specs: [["Size", "240 × 110 cm"], ["Seats", "8"], ["Power", "Built-in"], ["Warranty", "5 years"]] },
    float: { name: "Float Wall Storage Unit", cat: "storage", price: 168000, was: 189000, img: "1595515106969-1ce29566ff1c", rating: 4.6, reviews: 58, colors: [["Oak", "#c89c6b"], ["Black", "#222"]], badge: null, stock: 11,
      desc: "Wall-mounted shelving and cabinet that frees up floor space. Installed free by our team.",
      specs: [["Width", "120 cm"], ["Shelves", "3 + cabinet"], ["Install", "Free"], ["Warranty", "5 years"]] },
    regent: { name: "Regent Executive Desk", cat: "desks", price: 480000, was: 540000, img: "1544140708-514b7837e6b5", rating: 4.8, reviews: 64, colors: [["Grey", "#7d7f80"], ["Walnut", "#6b4a2f"]], badge: null, stock: 9,
      desc: "Wide executive desk with lockable drawers and space for two monitors.",
      specs: [["Top size", "180 × 80 cm"], ["Height", "75 cm"], ["Drawers", "3, lockable"], ["Warranty", "5 years"]] },
    sofa: { name: "Lobby 3-Seat Reception Sofa", cat: "meeting", price: 690000, was: null, img: "1555041469-a586c61ea9bc", rating: 4.7, reviews: 37, colors: [["Forest", "#1f4a3c"], ["Grey", "#8a8a88"]], badge: null, stock: 6,
      desc: "Commercial-grade velvet sofa for reception and waiting areas. Stain-resistant fabric.",
      specs: [["Width", "210 cm"], ["Seats", "3"], ["Fabric", "Stain-resistant"], ["Warranty", "5 years"]] },
    lounge: { name: "Rest Lounge Armchair", cat: "meeting", price: 155000, was: 175000, img: "1501045661006-fcebe0257c3f", rating: 4.7, reviews: 49, colors: [["Tan", "#b07a4f"], ["Grey", "#8a8a88"]], badge: null, stock: 13,
      desc: "Mid-century armchair for receptions, breakout spaces and executive offices.",
      specs: [["Size", "70 × 75 × 80 cm"], ["Frame", "Steel"], ["Seat", "Leather"], ["Warranty", "5 years"]] },
    nordic: { name: "Nordic Visitor Chair", cat: "chairs", price: 49000, was: 59000, img: "1592078615290-033ee584e267", rating: 4.6, reviews: 230, colors: [["Black", "#1d1d1b"], ["White", "#f1efe9"]], badge: null, stock: 40,
      desc: "Padded visitor and meeting chair with solid beech legs. Great value in packs of 4.",
      specs: [["Seat height", "46 cm"], ["Legs", "Solid beech"], ["Stackable", "No"], ["Warranty", "2 years"]] },
  };
  const ICON = {
    arm: '<rect x="7" y="3" width="13" height="9" rx="1"/><path d="M13 12v3l-6 3v3M4 21h6"/>',
    foot: '<path d="M3 17l3-6h12l3 6zM6 17v3M18 17v3"/>',
    tray: '<path d="M3 9h18v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM7 9V6M12 9V6M17 9V6"/>',
    lamp: '<path d="M9 3l6 3-3 5-6-3zM12 11l2 8M8 21h10"/>',
    mat: '<rect x="3" y="7" width="18" height="10" rx="2"/><path d="M15 10h3"/>',
  };
  const A = {
    monitorArm: { name: "Gas-Spring Monitor Arm", price: 38000, was: 45000, icon: "arm", acc: true },
    footrest: { name: "Ergonomic Footrest", price: 24000, was: null, icon: "foot", acc: true },
    cableTray: { name: "Under-Desk Cable Tray", price: 15000, was: null, icon: "tray", acc: true },
    deskLamp: { name: "LED Task Lamp", price: 32000, was: 39000, icon: "lamp", acc: true },
    deskMat: { name: "Leather Desk Mat", price: 12000, was: null, icon: "mat", acc: true },
  };
  const ALL = { ...P, ...A };
  const ORDER = ["halo", "lift", "mira", "pedestal", "chairman", "oslo", "conf", "float", "regent", "sofa", "lounge", "nordic"];

  /* ---------- Money ---------- */
  let cur = localStorage.getItem("dw_cur") || "NGN";
  const fmt = (n) => cur === "USD" ? "$" + Math.round(n / RATE).toLocaleString("en-US") : "₦" + Math.round(n).toLocaleString("en-NG");
  const paintMoney = (root = document) => $$("[data-money]", root).forEach((el) => (el.textContent = fmt(+el.dataset.money)));
  const setCurUI = () => $$("[data-cur]").forEach((b) => { const on = b.dataset.cur === cur; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); });
  $$("[data-cur]").forEach((b) => b.addEventListener("click", () => { cur = b.dataset.cur; localStorage.setItem("dw_cur", cur); setCurUI(); refreshAll(); }));

  $$("[data-wa]").forEach((a) => { a.href = `https://wa.me/${WA}?text=${encodeURIComponent("Hi Deskwell, I'd like help choosing office furniture.")}`; a.target = "_blank"; a.rel = "noopener"; });

  /* ---------- Header ---------- */
  const hd = $("#hd");
  addEventListener("scroll", () => hd.classList.toggle("is-stuck", scrollY > 40), { passive: true });
  const burger = $("#burger"), menu = $("#menu");
  const setMenu = (on) => { menu.classList.toggle("is-on", on); burger.setAttribute("aria-expanded", on); };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("is-on")));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));

  /* ---------- Toast ---------- */
  let tt;
  const toast = (m) => { const t = $("#toast"); t.innerHTML = m; t.classList.add("is-on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("is-on"), 2600); };

  /* ---------- Categories index ---------- */
  (() => {
    const img = $("#catImg"), label = $("#catLabel"); let cur = "";
    const set = (a) => {
      $$("#catList a").forEach((x) => x.classList.toggle("is-on", x === a));
      if (a.dataset.img === cur) return; cur = a.dataset.img;
      img.classList.add("is-swap");
      const next = new Image(); next.src = IMG(cur, 1000);
      next.onload = () => { img.src = next.src; img.classList.remove("is-swap"); };
      label.textContent = $(".cats__t", a).firstChild.textContent.trim();
    };
    $$("#catList a").forEach((a) => { a.addEventListener("mouseenter", () => set(a)); a.addEventListener("focus", () => set(a)); });
    cur = $("#catList a").dataset.img;
  })();

  /* ---------- Product grid ---------- */
  const grid = $("#productGrid");
  const stars = (r) => "★★★★★".slice(0, Math.round(r));
  function card(id, i) {
    const p = P[id], save = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
    const badge = p.badge ? `<span class="pc__badge ${p.badge[1] ? "pc__badge--" + p.badge[1] : ""}">${p.badge[0]}</span>` : "";
    return `<article class="pc${i === 0 ? " is-feature" : ""}" data-cat="${p.cat}" data-id="${id}">
      <div class="pc__media" data-qv="${id}" role="button" tabindex="-1" aria-label="Quick view ${p.name}">
        <img src="${IMG(p.img, i === 0 ? 1100 : 640)}" alt="${p.name}" loading="lazy">
        ${badge}
        <button class="pc__wish" aria-label="Save ${p.name}" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></button>
        <span class="pc__qvh">Quick view</span>
        ${p.stock <= 9 ? `<span class="pc__stock">Only ${p.stock} left</span>` : ""}
        <button class="plus" data-add="${id}" aria-label="Add ${p.name} to cart"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button>
      </div>
      <div class="pc__info">
        <h3 class="pc__name"><button data-qv="${id}">${p.name}</button></h3>
        <p class="pc__price"><b>${fmt(p.price)}</b>${p.was ? `<s>${fmt(p.was)}</s>` : ""}</p>
        <p class="pc__meta"><span class="stars">★</span>${p.rating} (${p.reviews}) <span class="pc__sw">${p.colors.map((c) => `<i style="--c:${c[1]}" title="${c[0]}"></i>`).join("")}</span>${save ? `<span class="pc__save">Save ${save}%</span>` : ""}</p>
      </div>
    </article>`;
  }
  let filter = "all";
  function renderGrid() {
    grid.innerHTML = ORDER.map(card).join("");
    applyFilter(filter, false);
    $$(".pc__wish", grid).forEach((b) => b.addEventListener("click", (e) => {
      e.stopPropagation(); const on = b.classList.toggle("is-on"); b.setAttribute("aria-pressed", on);
      toast(on ? "♥ Saved to your wishlist" : "Removed from wishlist");
    }));
  }
  function moveInk() {
    const on = $(".ftabs button.is-on"), ink = $(".ftabs__ink"); if (!on || !ink) return;
    ink.style.left = on.offsetLeft + "px"; ink.style.width = on.offsetWidth + "px";
  }
  function applyFilter(f, animate = true) {
    filter = f;
    $$(".ftabs button").forEach((b) => { const on = b.dataset.filter === f; b.classList.toggle("is-on", on); b.setAttribute("aria-selected", on); });
    moveInk();
    let n = 0;
    $$(".pc", grid).forEach((c, i) => {
      const show = f === "all" ? n < 7 : c.dataset.cat === f;
      c.classList.toggle("is-hidden", !show);
      c.classList.toggle("is-feature", show && n === 0);
      if (show) n++;
    });
    if (animate && window.gsap && !reduce) gsap.fromTo($$(".pc:not(.is-hidden)", grid), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .6, stagger: .05, ease: "power3.out" });
  }
  $$(".ftabs button").forEach((b) => b.addEventListener("click", () => applyFilter(b.dataset.filter)));
  $$("[data-filter-link]").forEach((a) => a.addEventListener("click", () => applyFilter(a.dataset.filterLink)));
  addEventListener("resize", moveInk);
  document.fonts && document.fonts.ready.then(moveInk);

  /* Hero finder bar */
  $("#heroFinder").addEventListener("submit", (e) => {
    e.preventDefault();
    const what = $("#fbWhat").value, forv = $("#fbFor").value;
    if (forv === "My team") { toast("Tip: teams of 5+ save up to 15% — see the bulk quote below"); }
    applyFilter(what);
    const t = $("#shop"); lenis ? lenis.scrollTo(t, { offset: -90 }) : t.scrollIntoView({ behavior: "smooth" });
  });

  /* ---------- Cart ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem("dw_cart") || "[]").filter((l) => ALL[l.id]); } catch (e) { cart = []; }
  const extras = { warranty: false, removal: false };
  const cartEl = $("#cart"), scrim = $("#scrim");
  const unit = (l) => Math.round(ALL[l.id].price * (l.bundle ? 0.9 : 1));
  const save = () => localStorage.setItem("dw_cart", JSON.stringify(cart));
  const count = () => cart.reduce((s, l) => s + l.qty, 0);
  const subtotal = () => cart.reduce((s, l) => s + unit(l) * l.qty, 0);
  const savings = () => cart.reduce((s, l) => { const p = ALL[l.id]; return s + ((p.was || p.price) - unit(l)) * l.qty; }, 0);
  function addToCart(id, qty = 1, o = {}) {
    const key = id + (o.bundle ? "-b" : "");
    const l = cart.find((x) => x.key === key);
    if (l) l.qty += qty; else cart.push({ key, id, qty, bundle: !!o.bundle, color: o.color || (P[id] ? P[id].colors[0][0] : "") });
    save(); renderCart();
    const b = $("#cartOpen"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
    if (!o.silent) openCart();
  }
  function setQty(key, q) {
    const l = cart.find((x) => x.key === key); if (!l) return;
    l.qty = Math.max(0, Math.min(99, q)); if (!l.qty) cart = cart.filter((x) => x.key !== key);
    save(); renderCart();
  }
  const shipCost = () => { const s = subtotal(); if (!s || s >= FREE_SHIP) return 0; return $("#etaCity").value === "Other" ? 25000 : 15000; };
  function etaText() {
    const days = { Lagos: 2, Abuja: 3, Ibadan: 2, Other: 5 }[$("#etaCity").value] || 3;
    const d = new Date(); let a = 0; while (a < days) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0) a++; }
    return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  }
  function renderCart() {
    const n = count(), sub = subtotal();
    $("#cartCount").textContent = n; $("#mbarCount").textContent = n;
    $("#cartHeadCount").textContent = `${n} item${n === 1 ? "" : "s"}`;
    $("#cartOpen").setAttribute("aria-label", `Open cart, ${n} item${n === 1 ? "" : "s"}`);
    cartEl.classList.toggle("is-empty", !n);
    const rows = cart.map((l) => {
      const p = ALL[l.id];
      const media = p.acc ? `<div class="ci__ic"><svg viewBox="0 0 24 24">${ICON[p.icon]}</svg></div>` : `<img src="${IMG(p.img, 200)}" alt="">`;
      const ref = p.was || (l.bundle ? p.price : 0);
      return `<li class="ci">${media}<div><h3>${p.name}</h3><p class="ci__meta">${l.bundle ? "Workstation bundle · −10%" : l.color ? l.color : "Accessory"}</p>
        <div class="ci__row"><div class="qty"><button data-q="-1" data-k="${l.key}" aria-label="Decrease quantity">−</button><span>${l.qty}</span><button data-q="1" data-k="${l.key}" aria-label="Increase quantity">+</button></div><button class="ci__rm" data-rm="${l.key}">Remove</button></div></div>
        <p class="ci__price">${fmt(unit(l) * l.qty)}${ref ? `<s>${fmt(ref * l.qty)}</s>` : ""}</p></li>`;
    });
    if (sub >= GIFT) rows.push(`<li class="ci ci--gift"><div class="ci__ic"><svg viewBox="0 0 24 24">${ICON.lamp}</svg></div><div><h3>LED Task Lamp</h3><p class="ci__meta">Free gift unlocked 🎁</p></div><p class="ci__price">${fmt(0)}<s>${fmt(32000)}</s></p></li>`);
    $("#cartItems").innerHTML = rows.join("");
    $("#goalFill1").style.width = Math.min(100, sub / FREE_SHIP * 100) + "%";
    $("#goal1").classList.toggle("is-hit", sub >= FREE_SHIP);
    $("#goal2").classList.toggle("is-hit", sub >= GIFT);
    const msg = $("#cartGoalMsg");
    msg.classList.toggle("is-done", sub >= GIFT);
    msg.innerHTML = sub < FREE_SHIP ? `Add <b>${fmt(FREE_SHIP - sub)}</b> more for <b>free delivery &amp; assembly</b>`
      : sub < GIFT ? `✓ Free delivery unlocked · add <b>${fmt(GIFT - sub)}</b> for a <b>free LED lamp</b>`
      : "🎉 Free delivery, assembly and a free lamp — all unlocked!";
    if (sub >= FREE_SHIP) $("#goalFill1").style.width = "100%";
    const ex = (extras.warranty ? 18000 : 0) + (extras.removal ? 10000 : 0), ship = shipCost(), tot = sub + ex + ship, sv = savings();
    $("#cartSub").textContent = fmt(sub);
    $("#cartSaveRow").hidden = sv <= 0; $("#cartSave").textContent = "−" + fmt(sv);
    $("#cartShip").textContent = ship ? fmt(ship) : "Free";
    $("#cartTotal").textContent = fmt(tot);
    $("#cartSplit").innerHTML = `or 3 payments of <b>${fmt(Math.ceil(tot / 3))}</b> · Pay on delivery available`;
    $("#etaDate").textContent = etaText();
    renderUpsells(); paintMoney(cartEl);
  }
  function renderUpsells() {
    const inCart = new Set(cart.map((l) => l.id));
    const has = (c) => cart.some((l) => P[l.id] && P[l.id].cat === c);
    let list, title = "Complete your setup";
    if (!cart.length) { list = [["halo", "Our #1 best seller"], ["lift", "Save 15% this week"], ["pedestal", "Top rated storage"], ["nordic", "Great value visitor chair"]]; title = "Most-loved right now"; }
    else {
      list = [];
      if (has("desks")) list.push(["monitorArm", "Pairs with your desk"], ["cableTray", "Hides messy cables"], ["deskLamp", "Eye-friendly light"]);
      if (has("chairs")) list.push(["footrest", "Completes your posture"], ["deskMat", "Protects your desk"]);
      if (!has("desks")) list.push(["lift", "Most bought with chairs"]);
      if (!has("chairs")) list.push(["halo", "Most popular chair"]);
      if (!has("storage")) list.push(["pedestal", "Fits under any desk"]);
      if (has("meeting")) list.push(["nordic", "Add visitor chairs"]);
      list.push(["monitorArm", "Frequently added"], ["footrest", "Frequently added"]);
    }
    const seen = new Set();
    list = list.filter(([id]) => !inCart.has(id) && !seen.has(id) && seen.add(id)).slice(0, 4);
    $("#upsTitle").textContent = title; $("#ups").hidden = !list.length;
    $("#upsList").innerHTML = list.map(([id, why]) => {
      const p = ALL[id];
      const m = p.acc ? `<svg viewBox="0 0 24 24">${ICON[p.icon]}</svg>` : `<img src="${IMG(p.img, 160)}" alt="" loading="lazy">`;
      return `<li class="up"><div class="up__img">${m}</div><div><h4>${p.name}</h4><p>${why} · <b>${fmt(p.price)}</b></p></div><button class="up__add" data-up="${id}" aria-label="Add ${p.name}">+ Add</button></li>`;
    }).join("");
  }
  cartEl.addEventListener("click", (e) => {
    const q = e.target.closest("[data-q]"); if (q) { const l = cart.find((x) => x.key === q.dataset.k); setQty(q.dataset.k, l.qty + +q.dataset.q); return; }
    const rm = e.target.closest("[data-rm]"); if (rm) { setQty(rm.dataset.rm, 0); return; }
    const up = e.target.closest("[data-up]"); if (up) { addToCart(up.dataset.up, 1, { silent: true }); toast(`Added ${ALL[up.dataset.up].name}`); }
  });
  $("#xWarranty").addEventListener("change", (e) => { extras.warranty = e.target.checked; renderCart(); });
  $("#xGift").addEventListener("change", (e) => { extras.removal = e.target.checked; renderCart(); });
  $("#etaCity").addEventListener("change", renderCart);
  $("#checkoutBtn").addEventListener("click", () => toast("Demo only — this opens Shopify checkout on the live store"));

  let lastFocus, openModal = null;
  function openCart() {
    lastFocus = document.activeElement;
    scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add("is-on"));
    cartEl.classList.add("is-on"); cartEl.setAttribute("aria-hidden", "false"); cartEl.inert = false;
    document.body.style.overflow = "hidden"; lenis && lenis.stop();
    setTimeout(() => $("#cartClose").focus(), 80);
  }
  function closeCart() {
    scrim.classList.remove("is-on"); cartEl.classList.remove("is-on"); cartEl.setAttribute("aria-hidden", "true"); cartEl.inert = true;
    setTimeout(() => { scrim.hidden = true; }, 450);
    document.body.style.overflow = ""; lenis && lenis.start();
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  $("#cartOpen").addEventListener("click", openCart);
  $$("[data-open-cart]").forEach((b) => b.addEventListener("click", openCart));
  $("#cartClose").addEventListener("click", closeCart);
  scrim.addEventListener("click", closeCart);

  function flash(b) {
    if (b.classList.contains("plus")) { b.classList.add("is-added"); b.innerHTML = '<svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg>'; setTimeout(() => { b.classList.remove("is-added"); b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>'; }, 1400); return; }
    if (!b.classList.contains("btn")) return;
    const t = b.innerHTML; b.classList.add("is-added"); b.textContent = "✓ Added";
    setTimeout(() => { b.classList.remove("is-added"); b.innerHTML = t; }, 1400);
  }
  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) { e.preventDefault(); e.stopPropagation(); addToCart(add.dataset.add); flash(add); return; }
    if (e.target.closest(".pc__wish")) return;
    const qv = e.target.closest("[data-qv]");
    if (qv) { e.preventDefault(); if (openModal) hideModal(openModal, true); openQV(qv.dataset.qv); }
  });

  /* ---------- Modals ---------- */
  function showModal(m) {
    if (!openModal) lastFocus = document.activeElement;
    m.hidden = false; requestAnimationFrame(() => m.classList.add("is-on"));
    openModal = m; document.body.style.overflow = "hidden"; lenis && lenis.stop();
    setTimeout(() => { const f = $("input, .btn, [data-close]", m); f && f.focus(); }, 90);
  }
  function hideModal(m = openModal, quick) {
    if (!m) return;
    m.classList.remove("is-on");
    if (quick) m.hidden = true; else setTimeout(() => { m.hidden = true; }, 320);
    openModal = null; document.body.style.overflow = ""; lenis && lenis.start();
    if (!quick && lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$(".modal, .search").forEach((m) => m.addEventListener("click", (e) => { if (e.target === m || e.target.closest("[data-close]")) hideModal(m); }));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { if (openModal) hideModal(); else if (cartEl.classList.contains("is-on")) closeCart(); else setMenu(false); }
    if (e.key === "/" && !openModal && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
  });

  function openQV(id) {
    const p = P[id]; if (!p) return;
    let qty = 1, color = p.colors[0][0];
    const sv = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
    $("#qvBody").innerHTML = `<div class="qv__img"><img src="${IMG(p.img, 1000)}" alt="${p.name}"></div>
      <div class="qv__b">
        <p class="qv__rate"><span class="stars">${stars(p.rating)}</span> ${p.rating} · ${p.reviews} reviews</p>
        <h2 id="qvTitle">${p.name}</h2>
        <p class="qv__pr">${fmt(p.price)}${p.was ? `<s>${fmt(p.was)}</s><small>−${sv}%</small>` : ""}</p>
        <p class="muted" style="font-size:14px;margin-top:-8px">or 3 payments of <b style="color:var(--ink)">${fmt(Math.ceil(p.price / 3))}</b></p>
        <p class="qv__desc">${p.desc}</p>
        <div><p style="font-size:14px;font-weight:600;margin-bottom:8px">Colour · <span id="qvColor">${color}</span></p><div class="qv__col">${p.colors.map((c, i) => `<button class="${i ? "" : "is-on"}" style="--c:${c[1]}" data-c="${c[0]}" aria-label="${c[0]}"></button>`).join("")}</div></div>
        <dl class="qv__specs">${p.specs.map((s) => `<div><dt>${s[0]}</dt><dd>${s[1]}</dd></div>`).join("")}</dl>
        <div class="qv__buy"><div class="qty"><button data-qq="-1" aria-label="Decrease">−</button><span id="qvQty">1</span><button data-qq="1" aria-label="Increase">+</button></div><button class="btn btn--accent btn--lg" id="qvAdd">Add to cart · ${fmt(p.price)}</button></div>
        <p class="qv__eta">✓ ${p.stock <= 9 ? `Only ${p.stock} left · ` : "In stock · "}free delivery &amp; assembly by ${etaText()}</p>
      </div>`;
    const b = $("#qvBody");
    $$("[data-c]", b).forEach((x) => x.addEventListener("click", () => { $$("[data-c]", b).forEach((y) => y.classList.remove("is-on")); x.classList.add("is-on"); color = x.dataset.c; $("#qvColor").textContent = color; }));
    $$("[data-qq]", b).forEach((x) => x.addEventListener("click", () => { qty = Math.max(1, qty + +x.dataset.qq); $("#qvQty").textContent = qty; $("#qvAdd").textContent = `Add to cart · ${fmt(p.price * qty)}`; }));
    $("#qvAdd").addEventListener("click", () => { hideModal(); setTimeout(() => addToCart(id, qty, { color }), 260); });
    showModal($("#qv"));
  }

  /* Search */
  const search = $("#search"), sIn = $("#searchInput");
  function doSearch(q) {
    q = q.trim().toLowerCase();
    const words = { ergonomic: ["halo", "mira"], standing: ["lift"], conference: ["conf"], storage: ["pedestal", "float"] };
    let res = Object.keys(P).filter((id) => !q || (P[id].name + " " + P[id].cat).toLowerCase().includes(q));
    Object.keys(words).forEach((w) => { if (q && w.startsWith(q)) words[w].forEach((id) => res.includes(id) || res.unshift(id)); });
    if (!q) res = ["halo", "lift", "chairman", "pedestal"];
    $("#searchRes").innerHTML = res.length ? res.slice(0, 6).map((id) => `<button class="sr-item" data-qv="${id}"><img src="${IMG(P[id].img, 140)}" alt=""><span><strong>${P[id].name}</strong><small>${fmt(P[id].price)} · ★ ${P[id].rating}</small></span></button>`).join("")
      : `<p class="sr-none">No results for "${q.replace(/[<>&"]/g, "")}". Try "chair" or "desk" — or <a href="https://wa.me/${WA}" target="_blank" rel="noopener" style="color:var(--blue);font-weight:600">ask us on WhatsApp</a>.</p>`;
  }
  function openSearch() { doSearch(sIn.value); showModal(search); setTimeout(() => sIn.focus(), 120); }
  $("#searchOpen").addEventListener("click", openSearch);
  sIn.addEventListener("input", () => doSearch(sIn.value));
  $$("[data-q]", search).forEach((b) => b.addEventListener("click", () => { sIn.value = b.dataset.q; doSearch(b.dataset.q); }));

  /* ---------- Quiz ---------- */
  (() => {
    const quiz = $("#quiz"), qs = $$(".quiz__q", quiz), steps = $$("#quizSteps li"), back = $("#quizBack"), res = $("#quizResult");
    let i = 0; const ans = [];
    const show = (n) => {
      i = n; qs.forEach((q, k) => q.classList.toggle("is-on", k === n));
      steps.forEach((s, k) => { s.classList.toggle("is-on", k === n); s.classList.toggle("is-done", k < n); });
      back.hidden = n === 0; res.hidden = true;
    };
    qs.forEach((q, k) => $$("button", q).forEach((b) => b.addEventListener("click", () => {
      $$("button", q).forEach((x) => x.classList.remove("is-sel")); b.classList.add("is-sel"); ans[k] = b.dataset.v;
      setTimeout(() => (k < 2 ? show(k + 1) : result()), 240);
    })));
    back.addEventListener("click", () => show(Math.max(0, i - 1)));
    function result() {
      const [h, who, b] = ans;
      let id = "halo", why = "Built for long days: adaptive lumbar support and cool foam keep you comfortable past 5pm.";
      if (who === "exec" || b === "b3") { id = "chairman"; why = "A high-back executive chair that looks the part and supports you through long meetings."; }
      else if (h === "low" && b === "b1") { id = "nordic"; why = "For shorter sessions and visitors, a padded chair gives the best value."; }
      else if (h === "mid" && b === "b2" && who === "me") { id = "mira"; why = "Stylish and comfortable for a normal workday — great for a home office."; }
      const p = P[id];
      qs.forEach((q) => q.classList.remove("is-on")); steps.forEach((s) => { s.classList.remove("is-on"); s.classList.add("is-done"); });
      back.hidden = true; res.hidden = false;
      res.innerHTML = `<div class="qr"><img src="${IMG(p.img, 500)}" alt="${p.name}"><div>
        <span class="qr__m">✓ 96% match for you</span><h3>${p.name}</h3><p class="qr__why">${why}</p>
        <p class="qr__p">${fmt(p.price)}${p.was ? `<s>${fmt(p.was)}</s>` : ""}</p>
        <div class="qr__btns"><button class="btn btn--accent" data-add="${id}">Add to cart</button><button class="btn btn--line" data-qv="${id}">See details</button></div>
        ${who === "team" ? `<p class="qr__team">Buying 5+? Save up to 15% with a bulk quote →</p>` : ""}</div></div>
        <button class="qr__redo" id="quizRedo">Start again</button>`;
      $("#quizRedo").addEventListener("click", () => { ans.length = 0; $$(".is-sel", quiz).forEach((x) => x.classList.remove("is-sel")); show(0); });
    }
  })();

  /* ---------- Story (scroll-activated features) ---------- */
  (() => {
    const feats = $$(".feat"), pins = $$(".pin"), num = $("#storyNum");
    const set = (n) => {
      feats.forEach((f) => f.classList.toggle("is-on", f.dataset.pt === String(n)));
      pins.forEach((p) => p.classList.toggle("is-on", p.dataset.pt === String(n)));
      num.textContent = String(+n + 1).padStart(2, "0");
    };
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) set(en.target.dataset.pt); }), { rootMargin: "-45% 0px -45% 0px" });
    feats.forEach((f) => { io.observe(f); f.addEventListener("mouseenter", () => set(f.dataset.pt)); });
  })();

  /* ---------- Bundle slots ---------- */
  const B = { desk: ["lift", "oslo", "regent"], chair: ["halo", "mira", "chairman"], storage: ["pedestal", "float", null] };
  const idx = { desk: 0, chair: 0, storage: 0 };
  function renderSlot(slot) {
    const el = $(`.slot[data-slot="${slot}"]`), id = B[slot][idx[slot]];
    const view = $(".slot__view", el);
    const cap = id ? `<b>${P[id].name}</b><span>${fmt(P[id].price)}</span>` : `<b>No storage</b><span>${fmt(0)}</span>`;
    view.innerHTML = id ? `<img src="${IMG(P[id].img, 600)}" alt="${P[id].name}"><div class="slot__cap">${cap}</div>` : `<div class="slot__none">No storage<br><small>Skip this one</small></div>`;
    let info = $(".slot__info", el);
    if (!info) { info = document.createElement("div"); info.className = "slot__info"; view.after(info); }
    info.innerHTML = `<div class="slot__cap">${cap}</div>`;
    $(".slot__dots", el).innerHTML = B[slot].map((_, k) => `<i class="${k === idx[slot] ? "is-on" : ""}"></i>`).join("");
  }
  function renderBundle() {
    Object.keys(B).forEach(renderSlot);
    const ids = Object.keys(B).map((s) => B[s][idx[s]]).filter(Boolean);
    const full = ids.reduce((s, id) => s + P[id].price, 0), now = Math.round(full * .9);
    $("#bundleNow").textContent = fmt(now); $("#bundleWas").textContent = fmt(full);
    $("#bundleSave").textContent = `You save ${fmt(full - now)}`;
  }
  $("#slots").addEventListener("click", (e) => {
    const b = e.target.closest("[data-dir]"); if (!b) return;
    const slot = b.closest(".slot").dataset.slot, len = B[slot].length;
    idx[slot] = (idx[slot] + +b.dataset.dir + len) % len; renderBundle();
  });
  $("#bundleAdd").addEventListener("click", (e) => {
    Object.keys(B).map((s) => B[s][idx[s]]).filter(Boolean).forEach((id) => addToCart(id, 1, { bundle: true, silent: true }));
    flash(e.currentTarget); openCart();
  });

  /* ---------- Volume discount ---------- */
  function vol() {
    const r = $("#volRange"), n = +r.value;
    r.style.setProperty("--p", ((n - 1) / 59 * 100) + "%");
    $("#volN").textContent = n === 60 ? "60+" : n;
    const t = n >= 25 ? 3 : n >= 10 ? 2 : n >= 5 ? 1 : 0, pct = [0, 5, 10, 15][t];
    $$(".vol__tiers span").forEach((s) => s.classList.toggle("is-on", +s.dataset.t === t));
    const full = n * P.halo.price, off = Math.round(full * pct / 100);
    $("#volOut").innerHTML = pct ? `${n} Halo chairs: <b>${fmt(full - off)}</b> — you save <b>${fmt(off)}</b>${t === 3 ? " + free space plan" : ""}` : `${n} Halo chair${n > 1 ? "s" : ""}: <b>${fmt(full)}</b> — add ${5 - n} more to save 5%`;
  }
  $("#volRange").addEventListener("input", vol);

  /* ---------- Before / after ---------- */
  (() => {
    const ba = $("#ba"), r = $("#baRange"), set = (v) => ba.style.setProperty("--pos", v + "%");
    r.addEventListener("input", () => set(r.value));
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting || reduce) return; io.disconnect();
      let t0; const run = (t) => { t0 = t0 || t; const p = (t - t0) / 1800; if (p > 1) { set(50); r.value = 50; return; } const v = 50 + Math.sin(p * Math.PI * 2) * 20; set(v); requestAnimationFrame(run); };
      requestAnimationFrame(run);
    }), { threshold: .5 });
    io.observe(ba);
  })();

  /* ---------- Pay calc ---------- */
  let months = 3;
  function calc() {
    const r = $("#calcRange"), v = +r.value;
    r.style.setProperty("--p", ((v - r.min) / (r.max - r.min) * 100) + "%");
    $("#calcTotal").textContent = fmt(v);
    $("#calcEach").textContent = fmt(Math.ceil(v / months));
    $("#calcNote").textContent = `today, then ${months - 1} monthly payments`;
  }
  $("#calcRange").addEventListener("input", calc);
  $$(".calc__m button").forEach((b) => b.addEventListener("click", () => {
    months = +b.dataset.m; $$(".calc__m button").forEach((x) => { const on = x === b; x.classList.toggle("is-on", on); x.setAttribute("aria-pressed", on); }); calc();
  }));

  /* ---------- Forms ---------- */
  function validate(inputs) {
    let ok = true;
    inputs.forEach((i) => { const bad = i.value.trim().length < 3; i.classList.toggle("is-err", bad); if (bad && ok) { i.focus(); ok = false; } });
    return ok;
  }
  $("#quoteForm").addEventListener("submit", (e) => { e.preventDefault(); const f = e.currentTarget; if (!validate($$("[required]", f))) return; $(".qf__in", f).hidden = true; $(".qf__ok", f).hidden = false; });
  $("#newsForm").addEventListener("submit", (e) => { e.preventDefault(); const f = e.currentTarget, i = $("input", f); if (!validate([i])) return; i.hidden = true; $("button", f).hidden = true; $(".final__ok", f).hidden = false; });
  $("#popForm").addEventListener("submit", (e) => { e.preventDefault(); const f = e.currentTarget; if (!validate([$("input", f)])) return; f.hidden = true; $(".pop__ok").hidden = false; $(".pop__no").textContent = "Continue shopping"; sessionStorage.setItem("dw_pop", "1"); });

  /* ---------- Showroom status (WAT) ---------- */
  (() => {
    const now = new Date(), h = (now.getUTCHours() + 1) % 24, d = new Date(now.getTime() + 3600e3).getUTCDay();
    const open = d !== 0 && h >= 9 && h < 18;
    $("#openNow").textContent = open ? "Open now · until 6pm" : (d === 6 && h >= 18) || d === 0 ? "Closed · opens Monday 9am" : "Closed · opens 9am";
    $("#openDot").classList.toggle("dot--off", !open);
  })();

  /* ---------- Social proof ---------- */
  (() => {
    const feed = [["Kemi in Lekki", "halo", "4 min ago"], ["A law firm in Abuja", "conf", "12 min ago"], ["Tobi in Ibadan", "lift", "21 min ago"]];
    const box = $("#proof"); let n = 0;
    const show = () => {
      if (n >= feed.length || cartEl.classList.contains("is-on") || openModal) return;
      const [who, id, when] = feed[n++];
      box.innerHTML = `<img src="${IMG(P[id].img, 120)}" alt=""><div><strong>${who} just ordered</strong>${P[id].name}<br><small>${when} · verified</small></div>`;
      box.classList.add("is-on"); setTimeout(() => box.classList.remove("is-on"), 5000);
    };
    setTimeout(() => { show(); setInterval(show, 28000); }, 15000);
  })();

  /* ---------- Mobile bar ---------- */
  new IntersectionObserver(([en]) => $("#mbar").classList.toggle("is-on", !en.isIntersecting && en.boundingClientRect.top < 0)).observe($(".hero"));

  /* ---------- Exit popup ---------- */
  const params = new URLSearchParams(location.search);
  (() => {
    const pop = $("#popup");
    const fire = () => { if (sessionStorage.getItem("dw_pop") || openModal || cartEl.classList.contains("is-on")) return; sessionStorage.setItem("dw_pop", "1"); showModal(pop); };
    if (params.get("popup") === "1") { sessionStorage.removeItem("dw_pop"); setTimeout(fire, 900); return; }
    document.addEventListener("mouseout", (e) => { if (!e.relatedTarget && e.clientY < 8 && scrollY > 600) fire(); });
    if (matchMedia("(max-width:760px)").matches) setTimeout(() => { if (scrollY > 1500) fire(); }, 50000);
  })();

  /* ---------- CRO notes (?notes=1) ---------- */
  const NOTES = [
    ["Announcement marquee", "A slow, endless ticker shows all 5 buying reasons without taking space. It pauses on hover so people can read it.", ["Free delivery, pay on delivery, warranty, bulk savings and the trial — the 5 things that stop people buying furniture online"]],
    ["Hero with smart finder", "A full-width photo hero feels premium, like a high-end furniture brand. The key difference from Design 1 is the 'I need… / For… / Budget' finder bar.", ["Visitors tell us what they want in 2 clicks and jump straight to matching products — fewer clicks, more sales", "Rating and '2,400+ offices' badges sit on the photo for instant trust", "Glass product card = buy the best seller without scrolling", "Bulk-quote link and 4 trust pills right under the hero for business buyers"]],
    ["Category index", "An editorial list instead of tiles. Hovering a row swaps the big photo, which feels interactive and premium, and every row shows the 'from' price so there are no surprises."],
    ["Best sellers (bento)", "The #1 product gets a big feature tile; the rest are clean cards with a one-tap '+' add button right on the photo.", ["Stock and savings shown on the card", "Click the photo for quick view", "Sliding filter tabs"]],
    ["Chair finder quiz", "Big, tappable tiles on a soft lilac panel. 3 taps → 1 recommendation, which removes choice overload and builds confidence."],
    ["Scroll story", "As you scroll, each feature lights up and the matching number glows on the chair. It explains why the price is worth it, then a clear Add to cart sits at the end, followed by a simple comparison table."],
    ["Workstation builder", "Arrow through desk, chair and storage like a configurator. The total and savings update live in a dark bar — designed to raise average order value."],
    ["Business section", "Interactive volume calculator: drag the slider and see the discount level and naira saving instantly. Next to it a sticky dark quote form, short so more businesses complete it.", ["3-step timeline shows it's easy", "Client logo ticker for trust"]],
    ["Projects", "A large before/after slider with a stats card, plus 3 project photos — proof for business buyers."],
    ["Reviews wall", "A big rating circle and a masonry wall of reviews (some with photos) feel real and easy to scan."],
    ["Pay + showroom", "Payment calculator and the showroom side by side: two ways to remove the last doubts (price and trust). Live open/closed status on the showroom photo."],
    ["FAQ", "Answers the usual WhatsApp questions, with a 'Chat with us' button for anyone still unsure."],
    ["Final offer", "A bright lime panel that stands out at the end: ₦10,000 off the first order to capture emails/WhatsApp numbers.", ["Exit popup (?popup=1)", "Floating side cart: free delivery + gift goals, smart upsells, toggles for warranty and removal, delivery date and the total right on the checkout button"]],
  ];
  if (params.get("notes") === "1") {
    const secs = $$("[data-note]"), panel = $("#notes"), body = $("#notesBody");
    const showNote = (n) => {
      const [t, p, list] = NOTES[n];
      body.innerHTML = `<h3>${n}. ${t}</h3><p>${p}</p>${list ? `<ul>${list.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}<div class="notes__nav"><button ${n ? "" : "disabled"} data-nn="${n - 1}">← Previous</button><button ${n < NOTES.length - 1 ? "" : "disabled"} data-nn="${n + 1}">Next →</button></div>`;
      panel.hidden = false;
    };
    secs.forEach((s) => {
      const n = +s.dataset.note; if (!NOTES[n]) return;
      const pin = document.createElement("button"); pin.type = "button"; pin.className = "note-pin";
      pin.innerHTML = `<b>${n}</b>Why it's here`; pin.addEventListener("click", () => showNote(n));
      if (s.classList.contains("ann")) pin.style.cssText = "top:4px;right:auto;left:50%;transform:translateX(-50%) scale(.8);padding-block:2px;z-index:75";
      if (s.classList.contains("hero")) pin.style.top = "40px";
      s.appendChild(pin);
    });
    $(".ann").style.overflow = "visible";
    body.addEventListener("click", (e) => {
      const b = e.target.closest("[data-nn]"); if (!b) return;
      const n = +b.dataset.nn; showNote(n);
      const s = secs.find((x) => +x.dataset.note === n);
      s && (lenis ? lenis.scrollTo(s, { offset: -90 }) : s.scrollIntoView({ behavior: "smooth" }));
    });
    $("#notesClose").addEventListener("click", () => (panel.hidden = true));
    showNote(1);
  }

  function refreshAll() { paintMoney(); renderGrid(); renderCart(); renderBundle(); calc(); vol(); }

  /* ---------- Motion ---------- */
  function motion() {
    if (reduce || !window.gsap) return;
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis && !matchMedia("(pointer: coarse)").matches) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
      $$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
        const id = a.getAttribute("href"); if (id.length < 2) return; const t = $(id); if (!t) return;
        e.preventDefault(); lenis.scrollTo(t, { offset: -90 });
      }));
    }
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(".hero__panel", { clipPath: "inset(6% 4% 6% 4% round 60px)", duration: 1.6 }, 0)
      .from(".hero__bg", { scale: 1.25, duration: 2.2 }, 0)
      .from(".hero__title .ln>span", { yPercent: 110, duration: 1.3, stagger: .1 }, .35)
      .from(".hero__top .chip, .hero__sub", { y: 20, opacity: 0, duration: 1, stagger: .08 }, .7)
      .from(".finder-bar", { y: 30, opacity: 0, duration: 1.1 }, .85)
      .from(".hero__prod", { x: 40, opacity: 0, duration: 1.1 }, 1)
      .from(".hero__under > *", { y: 16, opacity: 0, duration: .9, stagger: .08, clearProps: "transform,opacity" }, 1.05);
    gsap.to(".hero__bg", { yPercent: 10, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

    $$(".head, .cats__list li, .cats__preview, .pc, .finder__panel, .story__stick, .feat, .story__buy, .vs, .slot, .btotal, .biz__l > *, .qf, .logos, .ba, .case, .rev__score, .rc, .paycard, .visit, .faq__l, .acc details, .final__panel").forEach((el) => el.classList.add("rv-up"));
    ScrollTrigger.batch(".rv-up", { start: "top 90%", once: true, onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1, stagger: .07, ease: "expo.out", overwrite: true }) });
    gsap.from(".story__stage img", { scale: 1.15, ease: "none", scrollTrigger: { trigger: ".story", start: "top bottom", end: "center center", scrub: true } });
    gsap.from(".ft__word", { yPercent: 40, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".ft", start: "top 80%" } });
    const num = $("#revNum");
    ScrollTrigger.create({ trigger: num, start: "top 85%", once: true, onEnter: () => { const o = { v: 0 }; gsap.to(o, { v: 4.9, duration: 1.5, ease: "power2.out", onUpdate: () => (num.textContent = o.v.toFixed(1)) }); } });
    addEventListener("load", () => ScrollTrigger.refresh());
  }

  /* ---------- Init ---------- */
  cartEl.inert = true;
  setCurUI(); paintMoney(); renderGrid(); renderCart(); renderBundle(); calc(); vol();
  if (window.gsap) motion(); else addEventListener("load", motion, { once: true });
})();
