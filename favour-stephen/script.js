/* Deskwell — homepage concept script */
(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const IMG = (id, w = 600) => `https://images.unsplash.com/photo-${id}?w=${w}&q=72&auto=format&fit=crop`;
  const WA = "2348000000000";
  const RATE = 1550; // NGN per USD (placeholder rate)
  const FREE_SHIP = 300000, GIFT = 600000;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Data ---------- */
  const P = {
    halo: { name: "Halo Ergonomic Task Chair", cat: "chairs", price: 189000, was: 235000, img: "1580480055273-228ff5388ef8", rating: 4.9, reviews: 412, colors: [["Stone", "#9a948b"], ["Black", "#1d1d1b"], ["Navy", "#33465a"]], badge: ["Best seller", "hot"], stock: 7,
      desc: "Our best-selling chair. Adaptive lumbar support, cool high-density foam and a 5-year warranty — built for 8+ hour days.",
      specs: [["Seat height", "44–54 cm"], ["Max weight", "130 kg"], ["Warranty", "5 years"], ["Assembly", "Free"]] },
    mira: { name: "Mira Leather Task Chair", cat: "chairs", price: 215000, was: 249000, img: "1612372606404-0ab33e7187ee", rating: 4.8, reviews: 203, colors: [["Cognac", "#a0522d"], ["Black", "#1d1d1b"]], badge: ["New", "new"], stock: 14,
      desc: "Soft-touch leather, swivel base and tilt lock. Looks great in a home office or a client-facing space.",
      specs: [["Seat height", "45–55 cm"], ["Max weight", "120 kg"], ["Warranty", "5 years"], ["Material", "PU leather"]] },
    chairman: { name: "Chairman Executive Leather Chair", cat: "chairs", price: 345000, was: null, img: "1505797149-43b0069ec26b", rating: 4.8, reviews: 156, colors: [["Tan", "#8a4b2a"], ["Black", "#1d1d1b"]], badge: ["Executive pick", ""], stock: 22,
      desc: "High-back executive chair with chrome frame and full-grain leather finish. Made for the corner office.",
      specs: [["Seat height", "46–56 cm"], ["Max weight", "150 kg"], ["Warranty", "5 years"], ["Material", "Leather + chrome"]] },
    lift: { name: "Lift Pro Electric Standing Desk", cat: "desks", price: 520000, was: 610000, img: "1518455027359-f3f8164ba6bd", rating: 4.9, reviews: 188, colors: [["White", "#f1efe9"], ["Oak", "#c89c6b"], ["Black", "#222"]], badge: ["Save 15%", "hot"], stock: 5,
      desc: "Dual-motor sit-stand desk with 4 memory presets. Switch from sitting to standing in 12 seconds.",
      specs: [["Top size", "140 × 70 cm"], ["Height", "62–127 cm"], ["Motors", "Dual, quiet"], ["Warranty", "5 years"]] },
    oslo: { name: "Oslo Solid Wood Writing Desk", cat: "desks", price: 265000, was: null, img: "1611269154421-4e27233ac5c7", rating: 4.7, reviews: 97, colors: [["Walnut", "#6b4a2f"], ["Oak", "#c89c6b"]], badge: null, stock: 18,
      desc: "Slim solid-wood desk with a hidden cable tray. Perfect for home offices and smaller rooms.",
      specs: [["Top size", "120 × 60 cm"], ["Height", "75 cm"], ["Material", "Solid wood"], ["Warranty", "5 years"]] },
    regent: { name: "Regent Executive Desk", cat: "desks", price: 480000, was: 540000, img: "1544140708-514b7837e6b5", rating: 4.8, reviews: 64, colors: [["Grey", "#7d7f80"], ["Walnut", "#6b4a2f"]], badge: null, stock: 9,
      desc: "Wide executive desk with lockable drawers and space for two monitors.",
      specs: [["Top size", "180 × 80 cm"], ["Height", "75 cm"], ["Drawers", "3, lockable"], ["Warranty", "5 years"]] },
    pedestal: { name: "Oak 3-Drawer Pedestal", cat: "storage", price: 145000, was: null, img: "1616464916356-3a777b2b60b1", rating: 4.8, reviews: 121, colors: [["Oak", "#c89c6b"], ["White", "#f1efe9"]], badge: null, stock: 30,
      desc: "Rolls under any desk. Three soft-close drawers, one lockable for files and valuables.",
      specs: [["Size", "40 × 50 × 60 cm"], ["Drawers", "3 soft-close"], ["Lock", "Yes"], ["Warranty", "5 years"]] },
    float: { name: "Float Wall Storage Unit", cat: "storage", price: 168000, was: 189000, img: "1595515106969-1ce29566ff1c", rating: 4.6, reviews: 58, colors: [["Oak", "#c89c6b"], ["Black", "#222"]], badge: null, stock: 11,
      desc: "Wall-mounted shelving and cabinet that frees up floor space. Installed free by our team.",
      specs: [["Width", "120 cm"], ["Shelves", "3 + cabinet"], ["Install", "Free"], ["Warranty", "5 years"]] },
    conf: { name: "Assembly 8-Seat Conference Table", cat: "meeting", price: 850000, was: 960000, img: "1517502884422-41eaead166d4", rating: 4.9, reviews: 42, colors: [["Oak", "#c89c6b"], ["Walnut", "#6b4a2f"]], badge: ["Bulk favourite", ""], stock: 4,
      desc: "Solid timber boardroom table for 8 with built-in power and cable ports.",
      specs: [["Size", "240 × 110 cm"], ["Seats", "8"], ["Power", "Built-in"], ["Warranty", "5 years"]] },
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
  const GRID_ORDER = ["halo", "lift", "mira", "pedestal", "chairman", "oslo", "conf", "float", "regent", "sofa", "lounge", "nordic"];

  /* ---------- Money ---------- */
  let cur = localStorage.getItem("dw_cur") || "NGN";
  const fmt = (n) => cur === "USD" ? "$" + Math.round(n / RATE).toLocaleString("en-US") : "₦" + Math.round(n).toLocaleString("en-NG");
  const fmtShort = (n) => cur === "USD" ? "$" + Math.round(n / RATE).toLocaleString("en-US") : "₦" + (n >= 1000 ? Math.round(n / 1000) + "k" : n);
  function paintMoney(root = document) {
    $$("[data-money]", root).forEach((el) => {
      const n = +el.dataset.money;
      el.textContent = el.closest(".prog__labels") ? fmtShort(n) : fmt(n);
    });
  }
  $$("[data-cur]").forEach((b) => b.addEventListener("click", () => {
    cur = b.dataset.cur; localStorage.setItem("dw_cur", cur); setCurUI(); refreshAll();
  }));
  function setCurUI() { $$("[data-cur]").forEach((b) => { const on = b.dataset.cur === cur; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); }); }

  /* ---------- WhatsApp links ---------- */
  $$("[data-wa]").forEach((a) => {
    a.href = `https://wa.me/${WA}?text=${encodeURIComponent("Hi Deskwell, I'd like help choosing office furniture.")}`;
    a.target = "_blank"; a.rel = "noopener";
  });

  /* ---------- Topbar ticker ---------- */
  (() => {
    const ps = $$(".topbar__ticker p"); let i = 0;
    if (ps.length < 2) return;
    setInterval(() => {
      const a = ps[i]; i = (i + 1) % ps.length; const b = ps[i];
      a.classList.remove("is-on"); a.classList.add("is-out");
      b.classList.remove("is-out"); b.classList.add("is-on");
      setTimeout(() => a.classList.remove("is-out"), 700);
    }, 4200);
  })();

  /* ---------- Header ---------- */
  const header = $("#header");
  const onScroll = () => header.classList.toggle("is-stuck", scrollY > 50);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const megaItem = $(".has-mega"), megaBtn = megaItem && $(".nav__link", megaItem);
  if (megaItem) {
    let t;
    const open = (v) => { megaItem.classList.toggle("is-open", v); megaBtn.setAttribute("aria-expanded", v); };
    megaItem.addEventListener("mouseenter", () => { clearTimeout(t); open(true); });
    megaItem.addEventListener("mouseleave", () => { t = setTimeout(() => open(false), 160); });
    megaBtn.addEventListener("click", () => open(!megaItem.classList.contains("is-open")));
    $$("a", megaItem).forEach((a) => a.addEventListener("click", () => open(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") open(false); });
  }
  const burger = $("#burger"), mnav = $("#mnav");
  burger.addEventListener("click", () => {
    const on = !mnav.classList.contains("is-on");
    mnav.classList.toggle("is-on", on); burger.setAttribute("aria-expanded", on);
  });
  $$("a", mnav).forEach((a) => a.addEventListener("click", () => { mnav.classList.remove("is-on"); burger.setAttribute("aria-expanded", false); }));

  /* ---------- Product grid ---------- */
  const grid = $("#productGrid");
  const stars = (r) => "★★★★★".slice(0, Math.round(r));
  function card(id) {
    const p = P[id];
    const save = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
    const badge = p.badge ? `<span class="tag ${p.badge[1] ? "tag--" + p.badge[1] : ""}">${p.badge[0]}</span>` : "";
    const stock = p.stock <= 9 ? `<p class="pc__stock">Only ${p.stock} left in stock</p>` : `<p class="pc__stock pc__stock--ok">In stock · ships in 24h</p>`;
    return `<article class="pc" data-cat="${p.cat}" data-id="${id}">
      <div class="pc__media">
        <img src="${IMG(p.img, 600)}" alt="${p.name}" loading="lazy" width="600" height="600">
        <div class="pc__tags">${badge}</div>
        <button class="pc__wish" aria-label="Save ${p.name} to wishlist" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></button>
        <button class="pc__qv" data-qv="${id}">Quick view</button>
      </div>
      <div class="pc__body">
        <p class="pc__rate"><span class="stars">${stars(p.rating)}</span>${p.rating} (${p.reviews})</p>
        <h3 class="pc__name"><button data-qv="${id}">${p.name}</button></h3>
        <div class="pc__sw">${p.colors.map((c) => `<i style="--c:${c[1]}" title="${c[0]}"></i>`).join("")}<small>${p.colors.length} colours</small></div>
        <div class="pc__price"><b>${fmt(p.price)}</b>${p.was ? `<s>${fmt(p.was)}</s><span class="save">-${save}%</span>` : ""}</div>
        ${stock}
        <button class="btn btn--dark btn--block pc__add" data-add="${id}">Add to cart</button>
      </div>
    </article>`;
  }
  function renderGrid() {
    grid.innerHTML = GRID_ORDER.map(card).join("");
    applyFilter(currentFilter, false);
    $$(".pc__wish", grid).forEach((b) => b.addEventListener("click", () => {
      const on = b.classList.toggle("is-on"); b.setAttribute("aria-pressed", on);
      toast(on ? "Saved to your wishlist" : "Removed from wishlist");
    }));
  }
  let currentFilter = "all";
  function applyFilter(f, animate = true) {
    currentFilter = f;
    $$(".tabs button").forEach((b) => { const on = b.dataset.filter === f; b.classList.toggle("is-on", on); b.setAttribute("aria-selected", on); });
    let shown = 0;
    $$(".pc", grid).forEach((c) => {
      const show = (f === "all" ? shown < 8 : c.dataset.cat === f);
      c.classList.toggle("is-hidden", !show);
      if (show) shown++;
    });
    if (animate && window.gsap && !reduce) gsap.fromTo($$(".pc:not(.is-hidden)", grid), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .5, stagger: .05, ease: "power3.out" });
  }
  $$(".tabs button").forEach((b) => b.addEventListener("click", () => applyFilter(b.dataset.filter)));
  $$("[data-filter-link]").forEach((a) => a.addEventListener("click", () => applyFilter(a.dataset.filterLink)));

  /* ---------- Cart ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem("dw_cart") || "[]").filter((l) => ALL[l.id]); } catch (e) { cart = []; }
  const extras = { warranty: false, removal: false };
  const cartEl = $("#cart"), scrim = $("#scrim");
  const unit = (l) => Math.round(ALL[l.id].price * (l.bundle ? 0.9 : 1));
  const save = () => localStorage.setItem("dw_cart", JSON.stringify(cart));
  const count = () => cart.reduce((s, l) => s + l.qty, 0);
  const subtotal = () => cart.reduce((s, l) => s + unit(l) * l.qty, 0);
  const savings = () => cart.reduce((s, l) => { const p = ALL[l.id]; const ref = p.was || p.price; return s + (ref - unit(l)) * l.qty; }, 0);

  function addToCart(id, qty = 1, opts = {}) {
    const key = id + (opts.bundle ? "-b" : "");
    const line = cart.find((l) => l.key === key);
    if (line) line.qty += qty; else cart.push({ key, id, qty, bundle: !!opts.bundle, color: opts.color || (P[id] ? P[id].colors[0][0] : "") });
    save(); renderCart();
    const btn = $("#cartOpen"); btn.classList.remove("bump"); void btn.offsetWidth; btn.classList.add("bump");
    if (!opts.silent) openCart();
  }
  function setQty(key, q) {
    const l = cart.find((x) => x.key === key); if (!l) return;
    l.qty = Math.max(0, Math.min(99, q));
    if (!l.qty) cart = cart.filter((x) => x.key !== key);
    save(); renderCart();
  }
  const shipCost = () => {
    const sub = subtotal(); if (!sub || sub >= FREE_SHIP) return 0;
    return $("#etaCity").value === "Other" ? 25000 : 15000;
  };
  function etaText() {
    const days = { Lagos: 2, Abuja: 3, Ibadan: 2, Other: 5 }[$("#etaCity").value] || 3;
    const d = new Date(); let added = 0;
    while (added < days) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0) added++; }
    return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  }
  function renderCart() {
    const n = count(), sub = subtotal();
    $("#cartCount").textContent = n; $("#mbarCount").textContent = n;
    $("#cartHeadCount").textContent = `(${n})`;
    $("#cartOpen").setAttribute("aria-label", `Open cart, ${n} item${n === 1 ? "" : "s"}`);
    cartEl.classList.toggle("is-empty", !n);

    const items = cart.map((l) => {
      const p = ALL[l.id];
      const media = p.acc ? `<div class="ci__ic"><svg viewBox="0 0 24 24">${ICON[p.icon]}</svg></div>` : `<img src="${IMG(p.img, 200)}" alt="">`;
      const ref = p.was || (l.bundle ? p.price : 0);
      return `<li class="ci">${media}
        <div><h3>${p.name}</h3><p class="ci__meta">${l.bundle ? "Workstation bundle · 10% off" : (l.color ? "Colour: " + l.color : "Accessory")}</p>
        <div class="ci__row"><div class="qty"><button aria-label="Decrease quantity" data-q="-1" data-k="${l.key}">−</button><span>${l.qty}</span><button aria-label="Increase quantity" data-q="1" data-k="${l.key}">+</button></div><button class="ci__rm" data-rm="${l.key}">Remove</button></div></div>
        <p class="ci__price">${fmt(unit(l) * l.qty)}${ref ? `<s>${fmt(ref * l.qty)}</s>` : ""}</p></li>`;
    });
    if (sub >= GIFT) items.push(`<li class="ci"><div class="ci__ic"><svg viewBox="0 0 24 24">${ICON.lamp}</svg></div><div><h3>LED Task Lamp — free gift</h3><p class="ci__meta">Unlocked on orders over ${fmt(GIFT)}</p></div><p class="ci__price">${fmt(0)}<s>${fmt(32000)}</s></p></li>`);
    $("#cartItems").innerHTML = items.join("");

    // progress
    const pct = Math.min(100, sub / GIFT * 100);
    $("#progFill").style.width = pct + "%";
    const ms = $$(".prog__m"); ms[0].classList.toggle("is-hit", sub >= FREE_SHIP); ms[1].classList.toggle("is-hit", sub >= GIFT);
    const msg = $("#cartProgressMsg");
    if (sub < FREE_SHIP) { msg.innerHTML = `You're <b>${fmt(FREE_SHIP - sub)}</b> away from <strong>free delivery &amp; assembly</strong>`; msg.classList.remove("is-done"); }
    else if (sub < GIFT) { msg.innerHTML = `✓ Free delivery unlocked! Add <b>${fmt(GIFT - sub)}</b> more for a <strong>free LED desk lamp</strong>`; msg.classList.remove("is-done"); }
    else { msg.innerHTML = "🎉 Free delivery, assembly <b>and</b> a free desk lamp unlocked!"; msg.classList.add("is-done"); }

    // totals
    const ex = (extras.warranty ? 18000 : 0) + (extras.removal ? 10000 : 0);
    const ship = shipCost(), total = sub + ex + ship, sv = savings();
    $("#cartSub").textContent = fmt(sub);
    $("#cartSaveRow").hidden = sv <= 0; $("#cartSave").textContent = "−" + fmt(sv);
    $("#cartShip").textContent = ship ? fmt(ship) : "Free";
    $("#cartTotal").textContent = fmt(total);
    $("#cartSplit").innerHTML = `or 3 interest-free payments of <b>${fmt(Math.ceil(total / 3))}</b>`;
    $("#etaDate").textContent = etaText();
    renderUpsells();
    paintMoney(cartEl);
  }
  function renderUpsells() {
    const inCart = new Set(cart.map((l) => l.id));
    const has = (c) => cart.some((l) => P[l.id] && P[l.id].cat === c);
    let list = [], title = "Complete your setup";
    if (!cart.length) { list = [["halo", "Best seller"], ["lift", "Save 15%"], ["pedestal", "Top rated"], ["nordic", "Under " + fmt(50000)]]; title = "Most-loved pieces"; }
    else {
      if (has("desks")) list.push(["monitorArm", "Pairs with your desk"], ["cableTray", "Hide messy cables"], ["deskLamp", "Bright, eye-friendly light"]);
      if (has("chairs")) list.push(["footrest", "Completes your posture"], ["deskMat", "Protects your desk"]);
      if (!has("desks")) list.push(["lift", "Customers also bought"]);
      if (!has("chairs")) list.push(["halo", "Most popular chair"]);
      if (!has("storage")) list.push(["pedestal", "Fits under any desk"]);
      if (has("meeting")) list.push(["nordic", "Add visitor chairs"]);
      list.push(["monitorArm", "Frequently added"], ["footrest", "Frequently added"]);
    }
    const seen = new Set();
    list = list.filter(([id]) => !inCart.has(id) && !seen.has(id) && seen.add(id)).slice(0, 6);
    $("#upsTitle").textContent = title;
    $("#ups").hidden = !list.length;
    $("#upsTrack").innerHTML = list.map(([id, why]) => {
      const p = ALL[id];
      const media = p.acc ? `<svg viewBox="0 0 24 24">${ICON[p.icon]}</svg>` : `<img src="${IMG(p.img, 300)}" alt="" loading="lazy">`;
      return `<div class="up"><div class="up__img">${media}</div><p class="up__why">${why}</p><h4>${p.name}</h4><p class="up__p">${fmt(p.price)}${p.was ? `<s>${fmt(p.was)}</s>` : ""}</p><button class="btn btn--ghost btn--sm" data-up="${id}">+ Add</button></div>`;
    }).join("");
  }
  cartEl.addEventListener("click", (e) => {
    const q = e.target.closest("[data-q]"); if (q) { const l = cart.find((x) => x.key === q.dataset.k); setQty(q.dataset.k, l.qty + +q.dataset.q); return; }
    const rm = e.target.closest("[data-rm]"); if (rm) { setQty(rm.dataset.rm, 0); return; }
    const up = e.target.closest("[data-up]"); if (up) { addToCart(up.dataset.up, 1, { silent: true }); toast(`Added ${ALL[up.dataset.up].name}`); return; }
    const sc = e.target.closest("[data-ups]"); if (sc) { const t = $("#upsTrack"); t.scrollBy({ left: +sc.dataset.ups * t.clientWidth * .5, behavior: "smooth" }); }
  });
  $("#xWarranty").addEventListener("change", (e) => { extras.warranty = e.target.checked; renderCart(); });
  $("#xGift").addEventListener("change", (e) => { extras.removal = e.target.checked; renderCart(); });
  $("#etaCity").addEventListener("change", renderCart);
  $("#checkoutBtn").addEventListener("click", () => toast("Demo only — this goes to Shopify checkout on the live store"));

  let lastFocus;
  function openCart() {
    lastFocus = document.activeElement;
    scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add("is-on"));
    cartEl.classList.add("is-on"); cartEl.setAttribute("aria-hidden", "false"); cartEl.inert = false;
    document.body.style.overflow = "hidden"; lenis && lenis.stop();
    setTimeout(() => $("#cartClose").focus(), 60);
  }
  function closeCart() {
    scrim.classList.remove("is-on"); cartEl.classList.remove("is-on"); cartEl.setAttribute("aria-hidden", "true"); cartEl.inert = true;
    setTimeout(() => { scrim.hidden = true; }, 400);
    document.body.style.overflow = ""; lenis && lenis.start();
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  $("#cartOpen").addEventListener("click", openCart);
  $$("[data-open-cart]").forEach((b) => b.addEventListener("click", openCart));
  $("#cartClose").addEventListener("click", closeCart);
  scrim.addEventListener("click", closeCart);

  // global add / quick view delegation
  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add && !add.closest(".qv")) {
      e.preventDefault();
      addToCart(add.dataset.add);
      flashBtn(add);
      return;
    }
    const qv = e.target.closest("[data-qv]");
    if (qv) { e.preventDefault(); openQV(qv.dataset.qv); }
  });
  function flashBtn(b) {
    if (!b.classList.contains("btn")) return;
    const t = b.innerHTML; b.classList.add("is-added"); b.innerHTML = "✓ Added";
    setTimeout(() => { b.classList.remove("is-added"); b.innerHTML = t; }, 1400);
  }

  /* ---------- Modals ---------- */
  let openModal = null;
  function showModal(m) {
    lastFocus = document.activeElement;
    m.hidden = false; requestAnimationFrame(() => m.classList.add("is-on"));
    openModal = m; document.body.style.overflow = "hidden"; lenis && lenis.stop();
    setTimeout(() => { const f = $("input, button.btn, [data-close]", m); f && f.focus(); }, 80);
  }
  function hideModal(m = openModal) {
    if (!m) return;
    m.classList.remove("is-on"); setTimeout(() => { m.hidden = true; }, 300);
    openModal = null; document.body.style.overflow = ""; lenis && lenis.start();
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  $$(".modal, .search").forEach((m) => m.addEventListener("click", (e) => {
    if (e.target === m || e.target.closest("[data-close]")) hideModal(m);
  }));
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (openModal) hideModal(); else if (cartEl.classList.contains("is-on")) closeCart();
  });

  /* Quick view */
  function openQV(id) {
    const p = P[id]; if (!p) return;
    let qty = 1, color = p.colors[0][0];
    const save = p.was ? Math.round((1 - p.price / p.was) * 100) : 0;
    $("#qvBody").innerHTML = `<div class="qv__img"><img src="${IMG(p.img, 900)}" alt="${p.name}"></div>
      <div class="qv__body">
        <p class="pc__rate"><span class="stars">${stars(p.rating)}</span>${p.rating} · ${p.reviews} reviews</p>
        <h2 id="qvTitle">${p.name}</h2>
        <div class="pc__price"><b>${fmt(p.price)}</b>${p.was ? `<s>${fmt(p.was)}</s><span class="save">Save ${save}%</span>` : ""}</div>
        <p class="muted" style="font-size:14px">or 3 payments of <b style="color:var(--ink)">${fmt(Math.ceil(p.price / 3))}</b></p>
        <p class="qv__desc">${p.desc}</p>
        <div><p style="font-weight:700;font-size:14px;margin-bottom:8px">Colour: <span id="qvColor">${color}</span></p>
        <div class="qv__colors">${p.colors.map((c, i) => `<button class="${i ? "" : "is-on"}" style="--c:${c[1]}" data-c="${c[0]}" aria-label="${c[0]}"></button>`).join("")}</div></div>
        <ul class="qv__specs">${p.specs.map((s) => `<li><b>${s[0]}</b>${s[1]}</li>`).join("")}</ul>
        <div class="qv__buy"><div class="qty"><button data-qq="-1" aria-label="Decrease">−</button><span id="qvQty">1</span><button data-qq="1" aria-label="Increase">+</button></div><button class="btn btn--cta btn--lg" id="qvAdd">Add to cart · ${fmt(p.price)}</button></div>
        <p class="qv__eta">✓ ${p.stock <= 9 ? `Only ${p.stock} left · ` : "In stock · "}free delivery &amp; assembly by ${etaText()}</p>
      </div>`;
    const body = $("#qvBody");
    $$("[data-c]", body).forEach((b) => b.addEventListener("click", () => {
      $$("[data-c]", body).forEach((x) => x.classList.remove("is-on")); b.classList.add("is-on");
      color = b.dataset.c; $("#qvColor").textContent = color;
    }));
    $$("[data-qq]", body).forEach((b) => b.addEventListener("click", () => {
      qty = Math.max(1, qty + +b.dataset.qq); $("#qvQty").textContent = qty;
      $("#qvAdd").textContent = `Add to cart · ${fmt(p.price * qty)}`;
    }));
    $("#qvAdd").addEventListener("click", () => { hideModal(); setTimeout(() => addToCart(id, qty, { color }), 250); });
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
    $("#searchRes").innerHTML = res.length ? res.slice(0, 6).map((id) => `<button class="sr-item" data-qv="${id}"><img src="${IMG(P[id].img, 120)}" alt=""><span><strong>${P[id].name}</strong><small>${P[id].cat === "meeting" ? "Meeting & reception" : P[id].cat}</small></span><b>${fmt(P[id].price)}</b></button>`).join("") : `<p class="sr-none">No results for "${q}". Try "chair" or "desk" — or <a href="https://wa.me/${WA}" target="_blank" rel="noopener" style="color:var(--cta);font-weight:700">ask us on WhatsApp</a>.</p>`;
  }
  $("#searchOpen").addEventListener("click", () => { doSearch(""); showModal(search); setTimeout(() => sIn.focus(), 100); });
  sIn.addEventListener("input", () => doSearch(sIn.value));
  $$("[data-q]", search).forEach((b) => b.addEventListener("click", () => { sIn.value = b.dataset.q; doSearch(b.dataset.q); }));
  $("#searchRes").addEventListener("click", (e) => { if (e.target.closest("[data-qv]")) { search.classList.remove("is-on"); search.hidden = true; openModal = null; } });

  /* ---------- Quiz ---------- */
  (() => {
    const quiz = $("#quiz"); if (!quiz) return;
    const qs = $$(".quiz__q", quiz), bar = $("#quizBar"), step = $("#quizStep"), back = $("#quizBack"), res = $("#quizResult");
    let i = 0; const ans = [];
    const show = (n) => {
      i = n; qs.forEach((q, k) => q.classList.toggle("is-on", k === n));
      bar.style.width = ((n + 1) / 3 * 100) + "%"; step.textContent = `Question ${n + 1} of 3`;
      back.hidden = n === 0; res.hidden = true; step.hidden = false;
    };
    qs.forEach((q, k) => $$("button", q).forEach((b) => b.addEventListener("click", () => {
      $$("button", q).forEach((x) => x.classList.remove("is-sel")); b.classList.add("is-sel");
      ans[k] = b.dataset.v;
      setTimeout(() => (k < 2 ? show(k + 1) : result()), 220);
    })));
    back.addEventListener("click", () => show(Math.max(0, i - 1)));
    function result() {
      const [h, who, b] = ans;
      let id = "halo", why = "Built for long days: adaptive lumbar support and cool foam keep you comfortable past 5pm.";
      if (who === "exec" || b === "b3") { id = "chairman"; why = "A high-back executive chair that looks the part and supports you through long meetings."; }
      else if (h === "low" && b === "b1") { id = "nordic"; why = "For shorter sessions and visitors, a padded chair gives the best value."; }
      else if (h === "mid" && b === "b2" && who === "me") { id = "mira"; why = "Stylish and comfortable for a normal workday — great for a home office."; }
      const p = P[id];
      const team = who === "team" ? `<p class="tag tag--new" style="margin-top:6px">Buying 5+? Save up to 15% with a bulk quote</p>` : "";
      qs.forEach((q) => q.classList.remove("is-on")); step.hidden = true; back.hidden = true; bar.style.width = "100%";
      res.hidden = false;
      res.innerHTML = `<div class="qr"><img src="${IMG(p.img, 500)}" alt="${p.name}">
        <div><p class="qr__match">✓ 96% match for you</p><h3>${p.name}</h3><p class="qr__why">${why}</p>
        <div class="pc__price"><b>${fmt(p.price)}</b>${p.was ? `<s>${fmt(p.was)}</s>` : ""}</div>${team}
        <div class="qr__btns"><button class="btn btn--cta" data-add="${id}">Add to cart</button><button class="btn btn--ghost" data-qv="${id}">See details</button></div></div></div>
        <button class="qr__redo" id="quizRedo">Start again</button>`;
      $("#quizRedo").addEventListener("click", () => { ans.length = 0; $$(".is-sel", quiz).forEach((x) => x.classList.remove("is-sel")); show(0); });
    }
  })();

  /* ---------- Spotlight ---------- */
  (() => {
    const items = $$("#spotlight [data-pt]");
    const set = (n) => items.forEach((el) => el.classList.toggle("is-on", el.dataset.pt === String(n)));
    items.forEach((el) => {
      el.addEventListener("mouseenter", () => set(el.dataset.pt));
      el.addEventListener("click", () => set(el.dataset.pt));
    });
    let k = 0, auto = setInterval(() => { k = (k + 1) % 5; set(k); }, 3200);
    $("#spotlight").addEventListener("pointerenter", () => clearInterval(auto), { once: true });
  })();

  /* ---------- Bundle ---------- */
  const B = { desk: ["oslo", "lift", "regent"], chair: ["halo", "mira", "chairman"], storage: ["pedestal", "float", null] };
  const sel = { desk: "lift", chair: "halo", storage: "pedestal" };
  function renderBundleOpts() {
    const map = { desk: "#optDesk", chair: "#optChair", storage: "#optStorage" };
    Object.keys(B).forEach((slot) => {
      $(map[slot]).innerHTML = B[slot].map((id) => id
        ? `<button type="button" class="bopt ${sel[slot] === id ? "is-on" : ""}" data-slot="${slot}" data-id="${id}" aria-pressed="${sel[slot] === id}"><img src="${IMG(P[id].img, 360)}" alt="" loading="lazy"><span>${P[id].name}<small>${fmt(P[id].price)}</small></span></button>`
        : `<button type="button" class="bopt bopt--none ${sel[slot] === null ? "is-on" : ""}" data-slot="${slot}" data-id="" aria-pressed="${sel[slot] === null}"><span>No storage<small>Skip this step</small></span></button>`).join("");
    });
    renderBundleSum();
  }
  function renderBundleSum() {
    const ids = [sel.desk, sel.chair, sel.storage].filter(Boolean);
    const full = ids.reduce((s, id) => s + P[id].price, 0), now = Math.round(full * 0.9);
    $("#bundleVisual").innerHTML = ids.map((id) => `<div><img src="${IMG(P[id].img, 300)}" alt="${P[id].name}"></div>`).join("");
    $("#bundleVisual").style.gridTemplateColumns = `repeat(${ids.length},1fr)`;
    $("#bundleLines").innerHTML = ids.map((id) => `<li><span>${P[id].name}</span><span>${fmt(P[id].price)}</span></li>`).join("");
    $("#bundleWas").textContent = fmt(full);
    $("#bundleNow").textContent = fmt(now);
    $("#bundleSave").textContent = `You save ${fmt(full - now)} + free delivery`;
  }
  $(".bundle__steps").addEventListener("click", (e) => {
    const b = e.target.closest(".bopt"); if (!b) return;
    sel[b.dataset.slot] = b.dataset.id || null;
    $$(`.bopt[data-slot="${b.dataset.slot}"]`).forEach((x) => { const on = x === b; x.classList.toggle("is-on", on); x.setAttribute("aria-pressed", on); });
    renderBundleSum();
  });
  $("#bundleAdd").addEventListener("click", (e) => {
    [sel.desk, sel.chair, sel.storage].filter(Boolean).forEach((id) => addToCart(id, 1, { bundle: true, silent: true }));
    flashBtn(e.currentTarget); openCart();
  });

  /* ---------- Before / after ---------- */
  (() => {
    const ba = $("#ba"), r = $("#baRange"); if (!ba) return;
    const set = (v) => ba.style.setProperty("--pos", v + "%");
    r.addEventListener("input", () => set(r.value));
    // gentle hint animation when visible
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting || reduce) return; io.disconnect();
      let t0; const run = (t) => { t0 = t0 || t; const p = (t - t0) / 1600; if (p > 1) { set(50); return; } const v = 50 + Math.sin(p * Math.PI * 2) * 18; set(v); r.value = v; requestAnimationFrame(run); };
      requestAnimationFrame(run);
    }), { threshold: .5 });
    io.observe(ba);
  })();

  /* ---------- Reviews nav ---------- */
  $$("[data-rv]").forEach((b) => b.addEventListener("click", () => {
    const t = $("#rvTrack"); const c = $(".rv", t);
    t.scrollBy({ left: +b.dataset.rv * (c.offsetWidth + 20), behavior: "smooth" });
  }));

  /* ---------- Instalment calc ---------- */
  let months = 3;
  function calc() {
    const r = $("#calcRange"), v = +r.value;
    r.style.setProperty("--p", ((v - r.min) / (r.max - r.min) * 100) + "%");
    $("#calcTotal").textContent = fmt(v);
    const each = Math.ceil(v / months);
    $("#calcToday").textContent = fmt(each);
    $("#calcMonthly").textContent = `${fmt(each)} × ${months - 1}`;
  }
  $("#calcRange").addEventListener("input", calc);
  $$(".calc__months button").forEach((b) => b.addEventListener("click", () => {
    months = +b.dataset.m;
    $$(".calc__months button").forEach((x) => { const on = x === b; x.classList.toggle("is-on", on); x.setAttribute("aria-pressed", on); });
    calc();
  }));

  /* ---------- Forms ---------- */
  function validate(inputs) {
    let ok = true;
    inputs.forEach((i) => { const bad = !i.value.trim() || i.value.trim().length < 3; i.classList.toggle("is-err", bad); if (bad && ok) { i.focus(); ok = false; } });
    return ok;
  }
  $("#quoteForm").addEventListener("submit", (e) => {
    e.preventDefault(); const f = e.currentTarget;
    if (!validate($$("[required]", f))) return;
    $(".quote__body", f).hidden = true; $(".quote__ok", f).hidden = false;
  });
  $("#newsForm").addEventListener("submit", (e) => {
    e.preventDefault(); const f = e.currentTarget; const i = $("input", f);
    if (!validate([i])) return;
    i.hidden = true; $("button", f).hidden = true; $(".final__ok", f).hidden = false;
  });
  $("#popForm").addEventListener("submit", (e) => {
    e.preventDefault(); const f = e.currentTarget;
    if (!validate([$("input", f)])) return;
    f.hidden = true; $(".pop__ok").hidden = false; $(".pop__no").textContent = "Continue shopping";
    sessionStorage.setItem("dw_pop", "1");
  });

  /* ---------- Showroom open status (WAT, UTC+1) ---------- */
  (() => {
    const now = new Date(), h = (now.getUTCHours() + 1) % 24, d = new Date(now.getTime() + 3600e3).getUTCDay();
    const open = d !== 0 && h >= 9 && h < 18;
    const el = $("#openNow"); if (!el) return;
    el.textContent = open ? "Open now · until 6pm" : (d === 6 && h >= 18) || d === 0 ? "Closed · opens Monday 9am" : "Closed · opens 9am";
    el.parentElement.classList.toggle("is-closed", !open);
  })();

  /* ---------- Toast + social proof ---------- */
  let tt;
  function toast(msg) {
    const t = $("#toast"); t.innerHTML = msg; t.classList.add("is-on");
    clearTimeout(tt); tt = setTimeout(() => t.classList.remove("is-on"), 2600);
  }
  (() => {
    const feed = [["Kemi in Lekki", "halo", "4 minutes ago"], ["A law firm in Abuja", "conf", "12 minutes ago"], ["Tobi in Ibadan", "lift", "21 minutes ago"]];
    const box = $("#proof"); let n = 0;
    const show = () => {
      if (n >= feed.length || cartEl.classList.contains("is-on") || openModal) return;
      const [who, id, when] = feed[n++];
      box.innerHTML = `<img src="${IMG(P[id].img, 120)}" alt=""><div><strong>${who} just ordered</strong>${P[id].name}<br><small>${when} · verified</small></div>`;
      box.classList.add("is-on"); setTimeout(() => box.classList.remove("is-on"), 5000);
    };
    setTimeout(() => { show(); setInterval(show, 28000); }, 14000);
  })();

  /* ---------- Mobile sticky bar ---------- */
  (() => {
    const bar = $("#mbar"), hero = $(".hero");
    const io = new IntersectionObserver(([en]) => bar.classList.toggle("is-on", !en.isIntersecting && en.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(hero);
  })();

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
    ["Announcement bar", "The first thing every visitor reads. We use it for the three biggest buying blockers in furniture: delivery cost, how to pay, and bulk pricing.", ["Rotates 3 short messages so it never feels crowded", "WhatsApp number on top — most Nigerian buyers want to ask a quick question before paying", "₦/$ switch for diaspora and international buyers"]],
    ["Hero", "Visitors decide in about 5 seconds if they are in the right place. The hero answers: what do you sell, why you, and what do I do next.", ["Star rating + '2,400+ offices furnished' above the headline = instant trust", "One strong orange button (Shop best sellers) + one for business buyers (bulk quote) — two audiences, two clear paths", "Free delivery, warranty and sit trial under the buttons remove the main risks", "Clickable hotspots and a 'Best seller · 7 left' product card let people start shopping straight from the hero", "'Shop by space' chips help people who think in rooms, not product types"]],
    ["Trust / USP strip", "Repeats the 4 reasons to buy right after the hero, where the eye lands next. These are the promises that stop people from leaving to compare prices elsewhere."],
    ["Shop by category", "Big photo tiles let visitors jump to what they came for in one click. 'From ₦…' prices set expectations early so nobody is surprised later.", ["Chairs get the biggest tile — they are the most searched and most bought office item"]],
    ["Best sellers", "Social proof sells: showing what others buy most reduces choice overload.", ["Every card has rating, savings %, stock level and a one-click 'Add to cart'", "Quick view lets people check details without leaving the page", "Low stock and 'order before 2pm, ships today' create honest urgency", "Tabs filter instantly, no page reload"]],
    ["Chair finder quiz", "Too many choices = no choice. A 3-question quiz guides unsure visitors to one recommended product, and quizzes usually convert much better than plain browsing.", ["Recommends one chair with a clear reason why", "Team answers show the bulk discount — a natural bridge to the B2B section"]],
    ["Product spotlight", "Office chairs are a 'why is this one more expensive?' purchase. This section shows the value part by part, then compares it with a cheap market chair.", ["Interactive numbered points keep people engaged", "Price + instalment + Add to cart right inside the section, so the decision and the action are in the same place"]],
    ["Workstation bundle", "Increases average order value. Customers who need a desk usually need a chair and storage too — we make it one click and give 10% off.", ["Live total and savings update as they choose", "Sticky summary keeps the price and button in view"]],
    ["Business / bulk quote", "Office furniture has two buyers: individuals and companies. Companies spend 10–100× more. This section speaks only to them.", ["3 simple steps show it's easy", "Volume discount table makes savings clear before they ask", "Short form (name, phone, city, size, needs) — fewer fields means more leads", "WhatsApp option for people who prefer chatting"]],
    ["Projects (before / after)", "Business buyers want proof you can deliver at scale. The drag slider is interactive and memorable, and the project cards show real numbers."],
    ["Reviews", "Placed after the big asks (bulk quote) to answer the last doubt: 'can I trust them?'", ["Big 4.9 score with rating bars", "Topic tags (comfortable, fast delivery…) answer common worries at a glance", "Photo reviews and 'Verified' labels feel more real"]],
    ["Pay your way", "Price is the #1 reason people leave. Showing a monthly amount makes larger orders feel affordable, and listing pay-on-delivery removes fear of paying online."],
    ["FAQ + showroom", "Answers the questions people would otherwise send on WhatsApp before buying. The showroom card (with live open/closed status) gives local buyers the confidence to visit or order.", ["FAQ items are SEO friendly too"]],
    ["Final offer", "A last reason to act for people who scrolled to the bottom: ₦10,000 off the first order. It also grows the email/WhatsApp list for future sales.", ["Exit popup (?popup=1 to preview) catches people about to leave", "Side cart: free-delivery progress bar, smart upsells based on what's in the cart, warranty add-on, delivery date and instalment price — all to lift order value and reduce abandonment"]],
  ];
  if (params.get("notes") === "1") {
    const secs = $$("[data-note]"); const panel = $("#notes"), body = $("#notesBody");
    const showNote = (n) => {
      const [t, p, list] = NOTES[n];
      body.innerHTML = `<h3>${n}. ${t}</h3><p>${p}</p>${list ? `<ul>${list.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}<div class="notes__nav"><button ${n ? "" : "disabled"} data-nn="${n - 1}">← Previous</button><button ${n < NOTES.length - 1 ? "" : "disabled"} data-nn="${n + 1}">Next →</button></div>`;
      panel.hidden = false;
    };
    secs.forEach((s) => {
      const n = +s.dataset.note; if (!NOTES[n]) return;
      const pin = document.createElement("button"); pin.className = "note-pin"; pin.type = "button";
      pin.innerHTML = `<b>${n}</b>Why it's here`; pin.addEventListener("click", () => showNote(n));
      if (s.classList.contains("topbar")) { pin.style.cssText = "top:5px;left:50%;transform:translateX(-50%) scale(.85);z-index:70;padding-block:3px"; }
      s.appendChild(pin);
    });
    body.addEventListener("click", (e) => {
      const b = e.target.closest("[data-nn]"); if (!b) return;
      const n = +b.dataset.nn; showNote(n);
      const s = secs.find((x) => +x.dataset.note === n);
      s && (lenis ? lenis.scrollTo(s, { offset: -80 }) : s.scrollIntoView({ behavior: "smooth" }));
    });
    $("#notesClose").addEventListener("click", () => { panel.hidden = true; });
    showNote(1);
  }

  /* ---------- Refresh on currency change ---------- */
  function refreshAll() {
    paintMoney(); renderGrid(); renderCart(); renderBundleOpts(); calc();
  }

  /* ---------- Motion ---------- */
  let lenis = null;
  function motion() {
    if (reduce || !window.gsap) { $$(".rv-up").forEach((e) => e.classList.remove("rv-up")); return; }
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis && !matchMedia("(pointer: coarse)").matches) {
      lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
      $$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
        const id = a.getAttribute("href"); if (id.length < 2) return;
        const t = $(id); if (!t) return; e.preventDefault(); lenis.scrollTo(t, { offset: -80 });
      }));
    }
    // hero intro
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.from(".hero__rating", { y: 16, opacity: 0, duration: .7 })
      .from(".hero__title .line", { yPercent: 60, opacity: 0, duration: 1, stagger: .1 }, "-=.4")
      .from(".hero__sub, .hero__ctas, .hero__proof", { y: 20, opacity: 0, duration: .8, stagger: .08 }, "-=.6")
      .from(".hero__img", { clipPath: "inset(12% 12% 12% 12% round 28px)", duration: 1.3 }, 0.1)
      .from(".hero__img img", { scale: 1.2, duration: 1.6 }, 0.1)
      .from(".hero__card", { y: 30, opacity: 0, duration: .8 }, "-=.8")
      .from(".hero__badge", { scale: 0, rotate: -90, duration: .9, ease: "back.out(1.6)" }, "-=.6")
      .from(".hero__rooms > *", { y: 10, opacity: 0, stagger: .05, duration: .5, clearProps: "opacity,transform" }, "-=.6");
    gsap.to(".hero__img img", { yPercent: 8, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

    // section reveals
    $$(".sec-head, .usp__item, .cat, .quiz, .finder__intro, .spot__list li, .spot__stage, .spot__compare, .bstep, .bundle__sum, .biz__copy > *, .quote, .ba, .proj, .score, .reviews__head, .rv, .pay__grid > *, .acc, .showroom, .final__box").forEach((el) => el.classList.add("rv-up"));
    ScrollTrigger.batch(".rv-up", {
      start: "top 88%", once: true,
      onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: .9, stagger: .07, ease: "power3.out", overwrite: true }),
    });
    gsap.from(".bars i", { "--w": "0%", duration: 1.2, stagger: .08, ease: "power2.out", scrollTrigger: { trigger: ".bars", start: "top 85%" } });
    const num = $(".score__num");
    if (num) ScrollTrigger.create({ trigger: num, start: "top 85%", once: true, onEnter: () => { const o = { v: 0 }; gsap.to(o, { v: 4.9, duration: 1.4, ease: "power2.out", onUpdate: () => (num.textContent = o.v.toFixed(1)) }); } });
    gsap.from(".spot__stage img", { scale: .85, rotate: -4, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: ".spot__stage", start: "top 80%" } });
    addEventListener("load", () => ScrollTrigger.refresh());
  }

  /* ---------- Init ---------- */
  cartEl.inert = true;
  setCurUI();
  paintMoney();
  renderGrid();
  renderCart();
  renderBundleOpts();
  calc();
  if (document.readyState === "complete" || window.gsap) motion();
  else addEventListener("load", motion, { once: true });
})();
