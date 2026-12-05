/* Taylor Mafia Surf Gang · V2 site core (shared by every page) */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = n => "$" + n.toFixed(2);
  const BASE = document.body.dataset.base || "";          // "" on the homepage, "../" on inner pages
  const IMG = BASE + "../images/";
  const img = k => `${IMG}p-${k}.jpg`;
  const url = {
    home: BASE || "./", shop: BASE + "shop/", cart: BASE + "cart/", about: BASE + "about/",
    product: id => `${BASE}product/?p=${id}`, cat: c => `${BASE}shop/?c=${c}`
  };
  const FREE_SHIP = 99;
  const ICON = {
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    arrow: '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>'
  };

  /* ---------- Catalogue (real in-stock products from taylormafiasurfstore.com) ---------- */
  const PRODUCTS = {
    hood:    { name: "All-Over Print Cotton Hoodie", price: 91.00, img: img("hood"), alt: img("hoodb"), badge: "best", sizes: ["S", "M", "L", "XL"], colors: [["White", "#fff"]], rating: 4.9, count: 112, type: "Hoodie", tags: ["men", "women", "best"],
      desc: "Our signature hoodie, covered in the TMSG palm-and-script print. Relaxed, roomy and made for cool mornings at the break and long nights by the fire." },
    jacket:  { name: "Women's Denim Jacket", price: 65.46, img: img("jacket"), alt: img("jacketb"), badge: "best", sizes: ["S", "M", "L", "XL"], colors: [["Denim", "#6f8fb3"]], rating: 4.8, count: 64, type: "Jacket", tags: ["women", "best"],
      desc: "A classic denim jacket finished with the Taylor Mafia mark on the back. Throw it over a swimsuit or a tee and you're ready for the boardwalk." },
    snap:    { name: "TMSG Snapback Hat", price: 35.53, img: img("snap"), badge: "best", sizes: ["One size"], colors: [["Black", "#111"], ["Purple", "#5b3a7a"], ["Maroon", "#7a1f2b"], ["Navy", "#2a4f7a"]], rating: 4.9, count: 88, type: "Hat", tags: ["hats", "men", "women", "best"],
      desc: "Structured snapback with the embroidered Taylor Mafia Surf Gang logo up front. Adjustable fit, flat brim, all-day shade." },
    shoes:   { name: "Men's Athletic Shoes", price: 62.13, img: img("shoes"), badge: "", sizes: ["8", "9", "10", "11"], colors: [["White", "#fff"], ["Black", "#111"]], rating: 4.7, count: 41, type: "Shoes", tags: ["shoes", "men", "best"],
      desc: "Lightweight athletic sneakers printed with TMSG details. Easy to pull on after a session and comfortable from the car park to the coffee run." },
    zip:     { name: "Heavy Blend Zip Hoodie", price: 73.00, img: img("zip"), alt: img("zipb"), badge: "new", sizes: ["S", "M", "L", "XL"], colors: [["White", "#fff"]], rating: 4.8, count: 27, type: "Hoodie", tags: ["men", "women", "new"],
      desc: "A heavyweight zip hoodie with the TMSG mark. Zip it up when the wind picks up, leave it open when the sun comes out." },
    fanny:   { name: "All-Over Print Fanny Pack", price: 38.80, img: img("fanny"), alt: img("fannylife"), badge: "new", sizes: ["S/M", "M/L"], colors: [["White", "#fff"]], rating: 4.9, count: 36, type: "Bag", tags: ["bags", "new"],
      desc: "Hands-free and beach-ready. Fits your phone, keys and sunscreen, printed with the Stay Wavy palm pattern." },
    rope:    { name: "TMSG Golf Rope Cap", price: 27.22, img: img("rope"), badge: "new", sizes: ["One size"], colors: [["Black", "#111"], ["Navy", "#1d2b4f"]], rating: 4.8, count: 22, type: "Hat", tags: ["hats", "men", "new"],
      desc: "A retro rope cap with the embroidered TMSG logo. Clean, low-key and made to go with everything." },
    bucket:  { name: "Distressed Denim Bucket Hat", price: 29.33, img: img("bucket"), badge: "new", sizes: ["One size"], colors: [["Light denim", "#7d9cc0"], ["Dark denim", "#2b3f66"]], rating: 4.7, count: 19, type: "Hat", tags: ["hats", "women", "new"],
      desc: "Frayed-edge denim bucket hat with the Taylor Mafia script. All-round shade for long beach days." },
    swim:    { name: "BeachMood Two-Piece Swimsuit", price: 16.50, was: 22.00, img: img("swim"), alt: img("swimb"), badge: "sale", sizes: ["S", "M", "L"], colors: [["Blue", "#7fa3e6"]], rating: 4.8, count: 31, type: "Swimwear", tags: ["women", "sale"],
      desc: "The BeachMood two-piece, made for sun, salt and good company. Bold print, easy fit." },
    tumbler: { name: "40oz Car Tumbler Cup", price: 12.75, was: 17.00, img: img("tumbler"), badge: "sale", sizes: ["40 oz"], colors: [["Teal", "#7fd8e0"], ["Navy", "#1d2b4f"], ["Black", "#111"]], rating: 4.9, count: 58, type: "Drinkware", tags: ["mugs", "sale"],
      desc: "A 40oz tumbler that fits your car's cup holder, with a handle and straw lid. Your road-trip essential." },
    cross:   { name: "Utility Crossbody Bag", price: 26.50, img: img("cross"), badge: "", sizes: ["One size"], colors: [["White", "#fff"]], rating: 4.8, count: 17, type: "Bag", tags: ["bags"],
      desc: "A compact crossbody bag printed with the TMSG mark. Keeps your essentials close on the walk to the water." },
    mug:     { name: "TMSG Black Glossy Mug", price: 24.80, img: img("mug"), alt: img("mugb"), badge: "", sizes: ["11 oz", "15 oz"], colors: [["Black", "#111"]], rating: 4.9, count: 46, type: "Mug", tags: ["mugs"],
      desc: "A glossy black mug with the Taylor Mafia Surf Gang logo. For the first coffee before the dawn patrol." },
    handbag: { name: "TMSG Stylish Handbag", price: 26.00, img: img("handbag"), badge: "", sizes: ["One size"], colors: [["White", "#fff"]], rating: 4.7, count: 14, type: "Bag", tags: ["bags", "women"],
      desc: "A clear-style tote handbag with the TMSG script. Easy to carry, easy to spot in the sand." },
    coaster: { name: "Cork-Back Coaster", price: 11.00, img: img("coaster"), badge: "", sizes: ["One size"], colors: [["White", "#fff"]], rating: 4.8, count: 12, type: "Home", tags: ["mugs"],
      desc: "A cork-backed coaster with the TMSG logo. A little bit of the beach for your desk or coffee table." }
  };
  const ORDER = ["hood", "jacket", "snap", "shoes", "zip", "fanny", "rope", "bucket", "swim", "tumbler", "cross", "mug", "handbag", "coaster"];
  const CATS = {
    all: { name: "Shop all", sub: "Every style in the store", img: "hero-board.jpg" },
    new: { name: "New in", sub: "Fresh off the shore", img: "hero-sunset.jpg" },
    best: { name: "Bestsellers", sub: "Crew favourites", img: "ugc-u1.jpg" },
    sale: { name: "On sale", sub: "Good gear, better prices", img: "look-beach.jpg" },
    men: { name: "Men", sub: "Clothing", img: "cat-men.jpg" },
    women: { name: "Women", sub: "Clothing", img: "cat-women.jpg" },
    kids: { name: "Kids", sub: "Mini gang", img: "cat-kids.jpg" },
    hats: { name: "Hats", sub: "Headwear", img: "cat-hats.jpg" },
    shoes: { name: "Shoes", sub: "Footwear", img: "cat-shoes.jpg" },
    bags: { name: "Hand Bags", sub: "Bags & packs", img: "story-main.jpg" },
    mugs: { name: "Mugs", sub: "Drinkware & home", img: "cat-gear.jpg" },
    stickers: { name: "Stickers", sub: "Slap it anywhere", img: "hero-surf.jpg" }
  };
  const UPSELLS = ["rope", "tumbler", "mug", "cross", "coaster", "bucket", "snap"];
  const LOOKS = [
    { label: "Look 01 · Beach day", word: "beach", cls: "", desc: "Swim, shade and a hands-free bag. Everything you need from the car to the break.",
      items: [{ id: "bucket", box: [5, 6, 36, 32] }, { id: "swim", box: [36, 6, 32, 64] }, { id: "tumbler", box: [70, 24, 25, 50] }, { id: "fanny", box: [6, 44, 30, 40], photo: true }] },
    { label: "Look 02 · Street", word: "street", cls: "board--street", desc: "The all-over print hoodie, a snapback and clean kicks for the walk back from the beach.",
      items: [{ id: "hood", box: [4, 6, 50, 70] }, { id: "snap", box: [56, 4, 38, 34] }, { id: "cross", box: [60, 38, 30, 34] }, { id: "shoes", box: [44, 70, 46, 26] }] }
  ];
  const REVIEWS = [
    { t: "Comfortable and Fine", b: "I got the best product that best fit my outing.", n: "Goldie Joe", p: "hood" },
    { t: "Material of shoe is very good", b: "Delivery was fast and product was awesome.", n: "Johhny", p: "shoes" },
    { t: "Delighted with my Clothes", b: "My taste was met and I enjoy it.", n: "Kelly Abourjay", p: "jacket" },
    { t: "My new go-to cap", b: "The embroidery is clean and it fits perfect. Got stopped twice at the beach asking where it was from.", n: "Marcus T.", p: "snap" },
    { t: "Beach bag MVP", b: "Fits my phone, keys and sunscreen. The print looks even better in person.", n: "Alana K.", p: "fanny" },
    { t: "Keeps ice all day", b: "Took it on a road trip down the coast and still had ice by sunset. Love the colour.", n: "Dee R.", p: "tumbler" },
    { t: "So comfy", b: "Heavy, soft and the print is bold without being too much. Size up for a relaxed fit.", n: "Jordan P.", p: "zip" },
    { t: "Great gift", b: "Bought the mug for my brother who surfs every morning. He uses it every day now.", n: "Priya S.", p: "mug" }
  ];
  const lookSum = l => l.items.reduce((s, it) => s + PRODUCTS[it.id].price, 0);
  const initials = n => n.split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();

  /* ---------- Cart state ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem("tmsg-cart-v2") || "[]").filter(l => PRODUCTS[l.id]); } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem("tmsg-cart-v2", JSON.stringify(cart)); } catch (e) {} };
  const listeners = [];
  const changed = () => { save(); renderCart(); listeners.forEach(fn => fn()); };
  function addToCart(id, size, qty = 1, opts = {}) {
    const p = PRODUCTS[id];
    size = size || p.sizes[Math.min(1, p.sizes.length - 1)];
    const line = cart.find(l => l.id === id && l.size === size);
    if (line) line.qty += qty; else cart.push({ id, size, qty });
    changed();
    const c = $("#cartCount"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
    if (opts.open !== false && !document.body.classList.contains("page-cart")) openCart();
    if (opts.toast) toast(opts.toast);
  }
  const qtyOf = id => cart.filter(l => l.id === id).reduce((s, l) => s + l.qty, 0);
  const bundleSaving = () => LOOKS.reduce((s, L) => { const sets = Math.min(...L.items.map(it => qtyOf(it.id))); return s + (sets > 0 ? sets * lookSum(L) * 0.1 : 0); }, 0);
  const totals = () => {
    const count = cart.reduce((s, l) => s + l.qty, 0);
    const sub = cart.reduce((s, l) => s + PRODUCTS[l.id].price * l.qty, 0);
    const saving = bundleSaving();
    return { count, sub, saving, net: sub - saving };
  };
  const upsellsFor = left => {
    const inCart = new Set(cart.map(l => l.id));
    let ups = UPSELLS.filter(id => !inCart.has(id)); if (!ups.length) ups = ["coaster", "mug"];
    return ups.map(id => { const p = PRODUCTS[id];
      const tag = left > 0 && p.price >= left ? "Unlocks free ship" : p.was ? "On sale" : p.price < 30 ? "Under $30" : "Gang pick";
      return `<div class="up"><a class="up__img" href="${url.product(id)}"><span class="up__tag">${tag}</span><img src="${p.img}" alt="${p.name}" loading="lazy"></a>
        <strong>${p.name}</strong><div class="up__row"><span>${money(p.price)}</span><button type="button" data-up="${id}">+ Add</button></div></div>`; }).join("");
  };
  const lineHTML = (l, i) => { const p = PRODUCTS[l.id];
    return `<li class="line"><a href="${url.product(l.id)}"><img src="${p.img}" alt="${p.name}"></a>
      <div class="line__info"><a href="${url.product(l.id)}"><strong>${p.name}</strong></a><span>${l.size}</span><br>
        <div class="qty"><button type="button" data-dec="${i}" aria-label="Decrease">−</button><span>${l.qty}</span><button type="button" data-inc="${i}" aria-label="Increase">+</button></div></div>
      <div class="line__right"><strong>${money(p.price * l.qty)}</strong><button type="button" class="line__remove" data-rm="${i}">Remove</button></div></li>`; };
  const shipMsg = left => left === 0 ? `🎉 Nice! You’ve unlocked <b>free shipping</b>` : `You’re <b>${money(left)}</b> away from <b>free shipping</b>`;
  function lineAction(t) {
    if (t.dataset.inc) cart[+t.dataset.inc].qty++;
    else if (t.dataset.dec) { const l = cart[+t.dataset.dec]; l.qty--; if (l.qty < 1) cart.splice(+t.dataset.dec, 1); }
    else if (t.dataset.rm) cart.splice(+t.dataset.rm, 1);
    else return false;
    changed(); return true;
  }

  /* ---------- Side cart ---------- */
  const cartEl = $("#cart"), overlay = $("#overlay");
  function openCart() { cartEl.classList.add("is-open"); overlay.classList.add("is-open"); cartEl.setAttribute("aria-hidden", "false"); document.body.classList.add("lock"); }
  function closeCart() { cartEl.classList.remove("is-open"); overlay.classList.remove("is-open"); cartEl.setAttribute("aria-hidden", "true"); document.body.classList.remove("lock"); }
  $("#cartOpen").addEventListener("click", () => document.body.classList.contains("page-cart") ? window.scrollTo({ top: 0, behavior: "smooth" }) : openCart());
  $("#cartClose").addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);
  $$("[data-close-cart]").forEach(a => a.addEventListener("click", closeCart));
  function renderCart() {
    const { count, sub, saving, net } = totals();
    const gift = $("#giftWrap").checked && count ? 4 : 0;
    $("#cartCount").textContent = count;
    $("#cartHeadCount").textContent = `(${count})`;
    cartEl.classList.toggle("has-items", count > 0);
    $("#cartItems").innerHTML = cart.map(lineHTML).join("");
    $("#cartSubtotal").textContent = money(net + gift);
    $("#saveRow").hidden = !saving; $("#cartSave").textContent = "−" + money(saving);
    const left = Math.max(0, FREE_SHIP - net), pct = Math.min(100, (net / FREE_SHIP) * 100);
    $("#shipBar").style.width = pct + "%"; $(".cart__bar-wave").style.left = pct + "%";
    $("#shipMsg").innerHTML = shipMsg(left);
    $("#upsellRail").innerHTML = upsellsFor(left);
  }
  $("#cartItems").addEventListener("click", e => lineAction(e.target));
  document.addEventListener("click", e => { const b = e.target.closest("[data-up]"); if (b) addToCart(b.dataset.up, null, 1, { open: false, toast: `${PRODUCTS[b.dataset.up].name} added` }); });
  $("#upPrev").addEventListener("click", () => $("#upsellRail").scrollBy({ left: -180 }));
  $("#upNext").addEventListener("click", () => $("#upsellRail").scrollBy({ left: 180 }));
  $("#giftWrap").addEventListener("change", renderCart);
  $(".cart__checkout").addEventListener("click", () => toast(cart.length ? "Prototype: this goes to Shopify checkout" : "Your bag is empty"));

  /* ---------- Toast ---------- */
  let tt;
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("is-show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("is-show"), 2400); }

  /* ---------- Utility messages ---------- */
  const msgs = $$(".utility__track span"); let mi = 0;
  function showMsg(n) {
    const old = msgs[mi]; old.classList.remove("is-active"); old.classList.add("is-out");
    setTimeout(() => old.classList.remove("is-out"), 500);
    mi = (n + msgs.length) % msgs.length; msgs[mi].classList.add("is-active");
  }
  let msgTimer = setInterval(() => showMsg(mi + 1), 4200);
  const resetMsg = () => { clearInterval(msgTimer); msgTimer = setInterval(() => showMsg(mi + 1), 4200); };
  $("#msgNext").addEventListener("click", () => { showMsg(mi + 1); resetMsg(); });
  $("#msgPrev").addEventListener("click", () => { showMsg(mi - 1); resetMsg(); });

  /* ---------- Search ---------- */
  document.addEventListener("keydown", e => {
    if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); $("#searchInput").focus(); }
  });
  $(".hd__search").addEventListener("submit", e => {
    e.preventDefault(); const q = $("#searchInput").value.trim();
    location.href = url.shop + (q ? "?q=" + encodeURIComponent(q) : "");
  });

  /* ---------- Header, mega menu, mobile menu ---------- */
  const header = $("#header"), mega = $("#mega"), shopBtn = $("#shopBtn");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
  let megaT;
  const setMega = open => { mega.classList.toggle("is-open", open); shopBtn.setAttribute("aria-expanded", open); };
  const openMega = () => { clearTimeout(megaT); setMega(true); };
  const closeMega = () => { megaT = setTimeout(() => setMega(false), 160); };
  shopBtn.addEventListener("mouseenter", openMega);
  shopBtn.addEventListener("mouseleave", closeMega);
  shopBtn.addEventListener("click", () => { clearTimeout(megaT); setMega(!mega.classList.contains("is-open")); });
  mega.addEventListener("mouseenter", openMega);
  mega.addEventListener("mouseleave", closeMega);
  $$(".hd__link:not(#shopBtn)").forEach(a => a.addEventListener("mouseenter", () => { clearTimeout(megaT); setMega(false); }));
  const prevs = $$(".mega__preview > img, .mega__preview > .mega__sticker"), megaLinks = $$(".mega__list a[data-prev]");
  const setPrev = i => {
    prevs.forEach((p, k) => p.classList.toggle("is-on", k === i));
    megaLinks.forEach((a, k) => a.classList.toggle("is-on", k === i));
    $("#megaCap").textContent = megaLinks[i].lastChild.textContent;
  };
  megaLinks.forEach(a => { a.addEventListener("mouseenter", () => setPrev(+a.dataset.prev)); a.addEventListener("focus", () => setPrev(+a.dataset.prev)); });
  setPrev(0);
  const menu = $("#mobileMenu");
  function closeMenu() { menu.classList.remove("is-open"); menu.setAttribute("aria-hidden", "true"); document.body.classList.remove("lock"); }
  $("#menuOpen").addEventListener("click", () => { menu.classList.add("is-open"); menu.setAttribute("aria-hidden", "false"); document.body.classList.add("lock"); });
  $("#menuClose").addEventListener("click", closeMenu);
  menu.addEventListener("click", e => { if (e.target.tagName === "A") closeMenu(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeCart(); closeMenu(); setMega(false); } });

  /* ---------- Product card (shared by home, shop, product pages) ---------- */
  function cardHTML(id) {
    const p = PRODUCTS[id];
    const badge = p.badge === "sale" ? `<span class="pbadge pbadge--sale">Save ${Math.round((1 - p.price / p.was) * 100)}%</span>`
      : p.badge === "new" ? `<span class="pbadge pbadge--new">New</span>`
      : p.badge === "best" ? `<span class="pbadge">Bestseller</span>` : "";
    const sel = Math.min(1, p.sizes.length - 1);
    return `
      <article class="pcard${p.alt ? " has-alt" : ""}" data-id="${id}">
        <div class="pcard__media">
          ${badge}
          <button class="pcard__wish" type="button" aria-label="Save ${p.name}">${ICON.heart}</button>
          <a href="${url.product(id)}" class="pcard__link" aria-label="${p.name}">
            <img class="main" src="${p.img}" alt="${p.name}" loading="lazy">
            ${p.alt ? `<img class="alt" src="${p.alt}" alt="" aria-hidden="true" loading="lazy">` : ""}
          </a>
          <div class="pcard__quick"><div class="pcard__sizes">${p.sizes.map((s, i) => `<button type="button" data-size="${s}" class="${i === sel ? "is-sel" : ""}">${s}</button>`).join("")}</div><button type="button" class="pcard__add">Quick add · ${money(p.price)}</button></div>
          <button type="button" class="pcard__plus" aria-label="Add ${p.name} to bag">${ICON.plus}</button>
        </div>
        <div class="pcard__body">
          <div class="pcard__row"><a href="${url.product(id)}" class="pcard__title">${p.name}</a><span class="pcard__price">${money(p.price)}${p.was ? `<s>${money(p.was)}</s>` : ""}</span></div>
          <div class="pcard__meta"><span><span class="stars">★</span> ${p.rating} (${p.count})</span><span class="swatches">${p.colors.map(c => `<i style="background:${c[1]}" title="${c[0]}"></i>`).join("")}</span></div>
        </div>
      </article>`;
  }
  function bindGrid(grid) {
    grid.addEventListener("click", e => {
      const card = e.target.closest(".pcard"); if (!card) return;
      const sizeBtn = e.target.closest("[data-size]");
      if (sizeBtn) { $$("[data-size]", card).forEach(b => b.classList.toggle("is-sel", b === sizeBtn)); return; }
      const w = e.target.closest(".pcard__wish");
      if (w) { w.classList.toggle("is-on"); toast(w.classList.contains("is-on") ? "Saved to your wishlist ♥" : "Removed from wishlist"); return; }
      if (e.target.closest(".pcard__add")) { const s = $("[data-size].is-sel", card); addToCart(card.dataset.id, s && s.dataset.size); return; }
      if (e.target.closest(".pcard__plus")) addToCart(card.dataset.id);
    });
  }

  /* ---------- Footer wordmark ---------- */
  const wm = $(".wordmark__line");
  if (wm) {
    let k = 0;
    wm.innerHTML = [...wm.dataset.text].map(ch => ch === " " ? `<span class="ch sp"> </span>` : `<span class="ch c${(k++ % 4) + 1}">${ch}</span>`).join("");
    const fitWm = () => { wm.style.fontSize = ""; const cs = getComputedStyle(wm), avail = (wm.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)) * 0.98, w = [...wm.children].reduce((s, c) => s + c.getBoundingClientRect().width, 0); if (w > avail) wm.style.fontSize = (parseFloat(cs.fontSize) * avail / w) + "px"; };
    fitWm(); window.addEventListener("resize", fitWm); document.fonts && document.fonts.ready.then(fitWm);
    const chars = $$(".ch:not(.sp)", wm);
    chars.forEach((c, i) => {
      c.addEventListener("mouseenter", () => [chars[i - 1], chars[i + 1]].forEach(n => n && n.classList.add("near")));
      c.addEventListener("mouseleave", () => [chars[i - 1], chars[i + 1]].forEach(n => n && n.classList.remove("near")));
    });
  }

  /* ---------- Forms ---------- */
  const news = $("#newsForm");
  if (news) news.addEventListener("submit", e => { e.preventDefault(); e.target.hidden = true; $("#newsOk").hidden = false; });
  $("#footForm").addEventListener("submit", e => { e.preventDefault(); e.target.reset(); toast("You’re on the list 🌊"); });

  /* ---------- Reveal + count-up (re-runnable for content rendered later) ---------- */
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return; en.target.classList.add("is-in"); io.unobserve(en.target);
  }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  const cio = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return; cio.unobserve(en.target);
    const el = en.target, end = +el.dataset.count, suf = el.dataset.suffix || "", t0 = performance.now();
    const tick = t => { const k = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(end * e) + suf; if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: 0.5 });
  function observe(root = document) {
    $$(".reveal:not(.is-obs)", root).forEach((el, i) => { el.classList.add("is-obs"); el.style.transitionDelay = (i % 3) * 80 + "ms"; io.observe(el); });
    $$("[data-count]:not(.is-obs)", root).forEach(el => { el.classList.add("is-obs"); cio.observe(el); });
  }

  /* ---------- Accordions (FAQ, product details) ---------- */
  document.addEventListener("click", e => {
    const q = e.target.closest(".acc__q"); if (!q) return;
    const item = q.parentElement, open = !item.classList.contains("is-open");
    if (item.parentElement.dataset.single !== undefined) $$(".acc__item.is-open", item.parentElement).forEach(x => { x.classList.remove("is-open"); $(".acc__q", x).setAttribute("aria-expanded", "false"); });
    item.classList.toggle("is-open", open); q.setAttribute("aria-expanded", open);
  });

  window.TM = { $, $$, money, url, IMG, ICON, PRODUCTS, ORDER, CATS, LOOKS, REVIEWS, FREE_SHIP, lookSum, initials,
    cart: () => cart, totals, addToCart, lineAction, lineHTML, upsellsFor, shipMsg, openCart, onCart: fn => listeners.push(fn),
    cardHTML, bindGrid, toast, observe };
  renderCart();
  document.addEventListener("DOMContentLoaded", () => observe());
  observe();
})();
