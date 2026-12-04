/* Taylor Mafia Surf Gang · homepage prototype v2 */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = n => "$" + n.toFixed(2);
  const img = k => `images/p-${k}.jpg`;
  const FREE_SHIP = 99;
  const PLUS = '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>';

  /* ---------- Real in-stock catalogue (from taylormafiasurfstore.com) ---------- */
  const PRODUCTS = {
    hood:    { name: "All-Over Print Cotton Hoodie", price: 91.00, img: img("hood"), alt: img("hoodb"), badge: "best", sizes: ["S", "M", "L", "XL"], colors: ["#fff"], rating: "4.9 (112)" },
    jacket:  { name: "Women's Denim Jacket", price: 65.46, img: img("jacket"), alt: img("jacketb"), badge: "best", sizes: ["S", "M", "L", "XL"], colors: ["#6f8fb3"], rating: "4.8 (64)" },
    snap:    { name: "TMSG Snapback Hat", price: 35.53, img: img("snap"), badge: "best", sizes: ["One size"], colors: ["#111", "#5b3a7a", "#7a1f2b", "#2a4f7a"], rating: "4.9 (88)" },
    shoes:   { name: "Men's Athletic Shoes", price: 62.13, img: img("shoes"), badge: "", sizes: ["8", "9", "10", "11"], colors: ["#fff", "#111"], rating: "4.7 (41)" },
    zip:     { name: "Heavy Blend Zip Hoodie", price: 73.00, img: img("zip"), alt: img("zipb"), badge: "new", sizes: ["S", "M", "L", "XL"], colors: ["#fff"], rating: "4.8 (27)" },
    fanny:   { name: "All-Over Print Fanny Pack", price: 38.80, img: img("fanny"), alt: img("fannylife"), badge: "new", sizes: ["S/M", "M/L"], colors: ["#fff"], rating: "4.9 (36)" },
    rope:    { name: "TMSG Golf Rope Cap", price: 27.22, img: img("rope"), badge: "new", sizes: ["One size"], colors: ["#111", "#1d2b4f"], rating: "4.8 (22)" },
    bucket:  { name: "Distressed Denim Bucket Hat", price: 29.33, img: img("bucket"), badge: "new", sizes: ["One size"], colors: ["#7d9cc0", "#2b3f66"], rating: "4.7 (19)" },
    swim:    { name: "BeachMood Two-Piece Swimsuit", price: 16.50, was: 22.00, img: img("swim"), alt: img("swimb"), badge: "sale", sizes: ["S", "M", "L"], colors: ["#7fa3e6"], rating: "4.8 (31)" },
    tumbler: { name: "40oz Car Tumbler Cup", price: 12.75, was: 17.00, img: img("tumbler"), badge: "sale", sizes: ["40 oz"], colors: ["#7fd8e0", "#1d2b4f", "#111"], rating: "4.9 (58)" },
    cross:   { name: "Utility Crossbody Bag", price: 26.50, img: img("cross"), badge: "", sizes: ["One size"], colors: ["#fff"], rating: "4.8 (17)" },
    mug:     { name: "TMSG Black Glossy Mug", price: 24.80, img: img("mug"), alt: img("mugb"), badge: "", sizes: ["11 oz", "15 oz"], colors: ["#111"], rating: "4.9 (46)" },
    handbag: { name: "TMSG Stylish Handbag", price: 26.00, img: img("handbag"), badge: "", sizes: ["One size"], colors: ["#fff"], rating: "4.7 (14)" },
    coaster: { name: "Cork-Back Coaster", price: 11.00, img: img("coaster"), badge: "", sizes: ["One size"], colors: ["#fff"], rating: "4.8 (12)" }
  };
  const TABS = { best: ["hood", "jacket", "snap", "shoes"], new: ["zip", "fanny", "rope", "bucket"], under: ["swim", "tumbler", "cross", "mug"] };
  const UPSELLS = ["rope", "tumbler", "mug", "cross", "coaster", "bucket", "snap"];

  /* ---------- Cart state ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem("tmsg-cart-v2") || "[]").filter(l => PRODUCTS[l.id]); } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem("tmsg-cart-v2", JSON.stringify(cart)); } catch (e) {} };

  function addToCart(id, size, qty = 1, opts = {}) {
    const p = PRODUCTS[id];
    size = size || p.sizes[Math.min(1, p.sizes.length - 1)];
    const line = cart.find(l => l.id === id && l.size === size);
    if (line) line.qty += qty; else cart.push({ id, size, qty });
    save(); renderCart();
    const c = $("#cartCount"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
    if (opts.open !== false) openCart();
    if (opts.toast) toast(opts.toast);
  }

  /* ---------- Utility bar messages ---------- */
  const msgs = $$(".utility__track span"); let mi = 0;
  function showMsg(n) {
    msgs[mi].classList.remove("is-active"); msgs[mi].classList.add("is-out");
    const old = msgs[mi]; setTimeout(() => old.classList.remove("is-out"), 500);
    mi = (n + msgs.length) % msgs.length; msgs[mi].classList.add("is-active");
  }
  let msgTimer = setInterval(() => showMsg(mi + 1), 4200);
  const resetMsg = () => { clearInterval(msgTimer); msgTimer = setInterval(() => showMsg(mi + 1), 4200); };
  $("#msgNext").addEventListener("click", () => { showMsg(mi + 1); resetMsg(); });
  $("#msgPrev").addEventListener("click", () => { showMsg(mi - 1); resetMsg(); });

  /* ---------- Search shortcut ---------- */
  document.addEventListener("keydown", e => {
    if (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); $("#searchInput").focus(); }
  });

  /* ---------- Hero slider ---------- */
  const hero = $(".hero"), slides = $$(".slide"), dots = $$(".dot-btn");
  const DUR = 6500; let si = 0, timer;
  function go(i) {
    slides[si].classList.remove("is-active"); dots[si].classList.remove("is-active");
    si = (i + slides.length) % slides.length;
    slides[si].classList.add("is-active");
    hero.classList.toggle("is-light", slides[si].classList.contains("slide--light"));
    const d = dots[si]; d.classList.add("is-active");
    const c = $("circle", d); c.style.animation = "none"; void c.getBoundingClientRect(); c.style.animation = "";
    restart();
  }
  function restart() { clearTimeout(timer); timer = setTimeout(() => { if (!hero.classList.contains("is-paused")) go(si + 1); else restart(); }, DUR); }
  hero.style.setProperty("--dur", DUR + "ms");
  dots.forEach(d => d.addEventListener("click", () => go(+d.dataset.go)));
  hero.addEventListener("mouseenter", () => hero.classList.add("is-paused"));
  hero.addEventListener("mouseleave", () => { hero.classList.remove("is-paused"); restart(); });
  let tx = null;
  hero.addEventListener("touchstart", e => { tx = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener("touchend", e => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) go(si + (dx < 0 ? 1 : -1)); tx = null; });
  restart();

  /* ---------- Product grid ---------- */
  const grid = $("#productGrid");
  function cardHTML(id) {
    const p = PRODUCTS[id];
    const badge = p.badge === "sale" ? `<span class="badge badge--sale">Save ${Math.round((1 - p.price / p.was) * 100)}%</span>`
      : p.badge === "new" ? `<span class="badge badge--new">New</span>`
      : p.badge === "best" ? `<span class="badge">Bestseller</span>` : "";
    const sel = Math.min(1, p.sizes.length - 1);
    return `
      <article class="card${p.alt ? " has-alt" : ""}" data-id="${id}">
        <div class="card__media">
          ${badge}
          <button class="card__wish" type="button" aria-label="Save ${p.name}"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg></button>
          <img class="main" src="${p.img}" alt="${p.name}" loading="lazy">
          ${p.alt ? `<img class="alt" src="${p.alt}" alt="" aria-hidden="true" loading="lazy">` : ""}
          <div class="card__quick"><div class="card__sizes">${p.sizes.map((s, i) => `<button type="button" data-size="${s}" class="${i === sel ? "is-sel" : ""}">${s}</button>`).join("")}</div><button type="button" class="card__add">Quick add</button></div>
        </div>
        <div class="card__body">
          <div class="card__row"><span class="card__title">${p.name}</span><span class="card__price">${money(p.price)}${p.was ? `<s>${money(p.was)}</s>` : ""}</span></div>
          <div class="card__meta"><span><span class="stars">★</span> ${p.rating}</span><span class="swatches">${p.colors.map(c => `<i style="background:${c}"></i>`).join("")}</span></div>
        </div>
      </article>`;
  }
  const renderGrid = tab => { grid.innerHTML = TABS[tab].map(cardHTML).join(""); };
  renderGrid("best");
  const ink = $(".tabs__ink");
  function moveInk(t) { ink.style.width = t.offsetWidth + "px"; ink.style.transform = `translateX(${t.offsetLeft - 5}px)`; }
  $$(".tab").forEach(t => t.addEventListener("click", () => {
    $$(".tab").forEach(x => { x.classList.toggle("is-active", x === t); x.setAttribute("aria-selected", x === t); });
    moveInk(t); renderGrid(t.dataset.tab);
  }));
  const initInk = () => moveInk($(".tab.is-active"));
  initInk(); window.addEventListener("resize", initInk); document.fonts && document.fonts.ready.then(initInk);

  grid.addEventListener("click", e => {
    const card = e.target.closest(".card"); if (!card) return;
    const sizeBtn = e.target.closest("[data-size]");
    if (sizeBtn) { $$("[data-size]", card).forEach(b => b.classList.toggle("is-sel", b === sizeBtn)); return; }
    const w = e.target.closest(".card__wish");
    if (w) { w.classList.toggle("is-on"); toast(w.classList.contains("is-on") ? "Saved to your wishlist ♥" : "Removed from wishlist"); return; }
    if (e.target.closest(".card__add")) { const s = $("[data-size].is-sel", card); addToCart(card.dataset.id, s && s.dataset.size); }
  });

  /* ---------- Shop the look (boards built from real product photos) ---------- */
  const LOOKS = [
    { label: "Look 01 · Beach day", word: "BEACH", cls: "", desc: "Swim, shade and a hands-free bag. Everything you need from the car to the break.",
      items: [
        { id: "bucket",  box: [5, 6, 36, 32] },
        { id: "swim",    box: [36, 6, 32, 64] },
        { id: "tumbler", box: [70, 24, 25, 50] },
        { id: "fanny",   box: [6, 44, 30, 40], photo: true }
      ] },
    { label: "Look 02 · Street", word: "STREET", cls: "board--street", desc: "The all-over print hoodie, a snapback and clean kicks for the walk back from the beach.",
      items: [
        { id: "hood",  box: [4, 6, 50, 70] },
        { id: "snap",  box: [56, 4, 38, 34] },
        { id: "cross", box: [60, 38, 30, 34] },
        { id: "shoes", box: [44, 70, 46, 26] }
      ] }
  ];
  const lookSum = l => l.items.reduce((s, it) => s + PRODUCTS[it.id].price, 0);
  let li = 0;
  function renderLook(n) {
    li = n; const L = LOOKS[n];
    $("#lookMedia").innerHTML = `<div class="board ${L.cls}"><div class="board__bg"></div><span class="board__word">${L.word}</span>
      ${L.items.map((it, i) => { const [x, y, w, h] = it.box; const p = PRODUCTS[it.id];
        return `<div class="board__item${it.photo ? " board__item--photo" : ""}" data-i="${i}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%">
          <img src="${it.photo ? p.alt || p.img : p.img}" alt="${p.name}"></div>
          <button class="hotspot" data-i="${i}" style="left:${x + w / 2}%;top:${y + h / 2}%" aria-label="${p.name}">${i + 1}</button>`; }).join("")}
    </div>`;
    $("#lookLabel").textContent = L.label; $("#lookDesc").textContent = L.desc;
    $("#lookList").innerHTML = L.items.map((it, i) => { const p = PRODUCTS[it.id];
      return `<li class="look-item" data-i="${i}"><span class="look-item__n">${i + 1}</span><img src="${p.img}" alt="${p.name}" loading="lazy">
        <div><strong>${p.name}</strong><span>${money(p.price)}${p.was ? `<s>${money(p.was)}</s>` : ""}</span></div>
        <button type="button" data-look-add="${it.id}" aria-label="Add ${p.name}">${PLUS}</button></li>`; }).join("");
    const sum = lookSum(L);
    $("#lookWas").textContent = money(sum); $("#lookTotal").textContent = money(sum * 0.9);
    activateSpot(0);
  }
  function activateSpot(i) {
    $$("#lookMedia .hotspot, #lookMedia .board__item, .look-item").forEach(el => el.classList.toggle("is-active", +el.dataset.i === i));
  }
  $("#lookMedia").addEventListener("mouseover", e => { const t = e.target.closest("[data-i]"); if (t) activateSpot(+t.dataset.i); });
  $("#lookMedia").addEventListener("click", e => { const t = e.target.closest(".hotspot"); if (t) activateSpot(+t.dataset.i); });
  $("#lookList").addEventListener("mouseover", e => { const t = e.target.closest(".look-item"); if (t) activateSpot(+t.dataset.i); });
  $("#lookList").addEventListener("click", e => { const b = e.target.closest("[data-look-add]"); if (b) addToCart(b.dataset.lookAdd); });
  $$(".look__switch button").forEach(b => b.addEventListener("click", () => {
    $$(".look__switch button").forEach(x => { x.classList.toggle("is-active", x === b); x.setAttribute("aria-selected", x === b); });
    renderLook(+b.dataset.look);
  }));
  $("#addLook").addEventListener("click", () => {
    LOOKS[li].items.forEach(it => addToCart(it.id, null, 1, { open: false }));
    openCart(); toast("Full look added · 10% bundle saving applied");
  });
  renderLook(0);

  /* ---------- Reviews (draggable) ---------- */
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
  const initials = n => n.split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();
  $("#revTrack").innerHTML = REVIEWS.map(r => { const p = PRODUCTS[r.p];
    return `<article class="review">
      <div class="review__media"><img src="${p.img}" alt="${p.name}" loading="lazy" draggable="false">
        <span class="review__rating"><i>★</i> 5.0</span>
        <span class="review__verified"><svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>Verified</span></div>
      <div class="review__body"><svg class="review__q" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 7H6a3 3 0 0 0-3 3v4h5v-4H6a1 1 0 0 1 1-1h3V7Zm11 0h-4a3 3 0 0 0-3 3v4h5v-4h-2a1 1 0 0 1 1-1h3V7Z"/></svg>
        <span class="stars" aria-label="5 out of 5 stars">★★★★★</span>
        <h3>${r.t}</h3><p>${r.b}</p></div>
      <footer><span class="avatar">${initials(r.n)}</span><div><strong>${r.n}</strong><span>Purchased: ${p.name}</span></div>
        <a class="review__shop" href="#shop" aria-label="Shop ${p.name}"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></footer>
    </article>`; }).join("");

  const rail = $("#revRail"), bar = $("#revBar"), cur = $("#dragCursor");
  const updBar = () => {
    const max = rail.scrollWidth - rail.clientWidth;
    const vis = rail.clientWidth / rail.scrollWidth;
    bar.style.width = Math.max(12, vis * 100 + (max ? rail.scrollLeft / max : 0) * (100 - vis * 100)) + "%";
  };
  rail.addEventListener("scroll", updBar, { passive: true }); window.addEventListener("resize", updBar); updBar();
  let down = false, sx = 0, sl = 0, moved = false, vel = 0, lastX = 0, raf;
  rail.addEventListener("pointerdown", e => {
    if (e.pointerType === "touch") return;
    down = true; moved = false; sx = lastX = e.clientX; sl = rail.scrollLeft; vel = 0; cancelAnimationFrame(raf);
    rail.classList.add("is-dragging"); cur.classList.add("is-down"); rail.setPointerCapture(e.pointerId);
  });
  rail.addEventListener("pointermove", e => {
    cur.style.left = e.clientX + "px"; cur.style.top = e.clientY + "px";
    if (!down) return;
    const dx = e.clientX - sx; if (Math.abs(dx) > 3) moved = true;
    vel = e.clientX - lastX; lastX = e.clientX;
    rail.scrollLeft = sl - dx;
  });
  const end = () => {
    if (!down) return; down = false; rail.classList.remove("is-dragging"); cur.classList.remove("is-down");
    const glide = () => { if (Math.abs(vel) < .5) return; rail.scrollLeft -= vel; vel *= .92; raf = requestAnimationFrame(glide); };
    glide();
  };
  rail.addEventListener("pointerup", end); rail.addEventListener("pointercancel", end);
  rail.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") cur.classList.add("is-on"); });
  rail.addEventListener("pointerleave", () => cur.classList.remove("is-on"));
  const step = () => ($(".review").offsetWidth + 20);
  $("#revNext").addEventListener("click", () => rail.scrollBy({ left: step(), behavior: "smooth" }));
  $("#revPrev").addEventListener("click", () => rail.scrollBy({ left: -step(), behavior: "smooth" }));
  rail.addEventListener("keydown", e => { if (e.key === "ArrowRight") rail.scrollBy({ left: step(), behavior: "smooth" }); if (e.key === "ArrowLeft") rail.scrollBy({ left: -step(), behavior: "smooth" }); });

  /* ---------- UGC rows ---------- */
  const shot = (n, i) => `<figure class="shot${i % 3 === 1 ? " shot--tall" : ""}"><img src="images/ugc-u${n}.jpg" alt="Taylor Mafia Surf Gang customer photo" loading="lazy">
    <figcaption><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/></svg>
    <span>#WearYourOwnWave<br><b>Shop the fit →</b></span></figcaption></figure>`;
  const rowA = [1, 2, 3, 4, 5, 6], rowB = [7, 8, 9, 10, 11, 12];
  $("#ugcRowA").innerHTML = [...rowA, ...rowA].map(shot).join("");
  $("#ugcRowB").innerHTML = [...rowB, ...rowB].map(shot).join("");

  /* ---------- Footer wordmark (per-letter hover colour) ---------- */
  const wm = $(".wordmark__line");
  let k = 0;
  wm.innerHTML = [...wm.dataset.text].map(ch => ch === " " ? `<span class="ch sp"> </span>` : `<span class="ch c${(k++ % 4) + 1}">${ch}</span>`).join("");
  const chars = $$(".ch:not(.sp)", wm);
  chars.forEach((c, i) => {
    c.addEventListener("mouseenter", () => { [chars[i - 1], chars[i + 1]].forEach(n => n && n.classList.add("near")); });
    c.addEventListener("mouseleave", () => { [chars[i - 1], chars[i + 1]].forEach(n => n && n.classList.remove("near")); });
  });

  /* ---------- Side cart ---------- */
  const cartEl = $("#cart"), overlay = $("#overlay");
  function openCart() { cartEl.classList.add("is-open"); overlay.classList.add("is-open"); cartEl.setAttribute("aria-hidden", "false"); document.body.classList.add("lock"); }
  function closeCart() { cartEl.classList.remove("is-open"); overlay.classList.remove("is-open"); cartEl.setAttribute("aria-hidden", "true"); document.body.classList.remove("lock"); }
  $("#cartOpen").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);
  $$("[data-close-cart]").forEach(a => a.addEventListener("click", closeCart));
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeCart(); closeMenu(); } });

  const qtyOf = id => cart.filter(l => l.id === id).reduce((s, l) => s + l.qty, 0);
  function bundleSaving() {
    return LOOKS.reduce((s, L) => { const sets = Math.min(...L.items.map(it => qtyOf(it.id))); return s + (sets > 0 ? sets * lookSum(L) * 0.1 : 0); }, 0);
  }
  function renderCart() {
    const count = cart.reduce((s, l) => s + l.qty, 0);
    const sub = cart.reduce((s, l) => s + PRODUCTS[l.id].price * l.qty, 0);
    const saving = bundleSaving();
    const gift = $("#giftWrap").checked && count ? 4 : 0;
    const net = sub - saving;

    $("#cartCount").textContent = count;
    $("#cartHeadCount").textContent = `(${count})`;
    cartEl.classList.toggle("has-items", count > 0);
    $("#cartItems").innerHTML = cart.map((l, i) => { const p = PRODUCTS[l.id];
      return `<li class="line"><img src="${p.img}" alt="${p.name}">
        <div class="line__info"><strong>${p.name}</strong><span>${l.size}</span><br>
          <div class="qty"><button type="button" data-dec="${i}" aria-label="Decrease">−</button><span>${l.qty}</span><button type="button" data-inc="${i}" aria-label="Increase">+</button></div></div>
        <div class="line__right"><strong>${money(p.price * l.qty)}</strong><button type="button" class="line__remove" data-rm="${i}">Remove</button></div></li>`; }).join("");
    $("#cartSubtotal").textContent = money(net + gift);
    $("#saveRow").hidden = !saving; $("#cartSave").textContent = "−" + money(saving);

    const left = Math.max(0, FREE_SHIP - net), pct = Math.min(100, (net / FREE_SHIP) * 100);
    $("#shipBar").style.width = pct + "%"; $(".cart__bar-wave").style.left = pct + "%";
    $("#shipMsg").innerHTML = left === 0 ? `🎉 Nice! You’ve unlocked <b>free shipping</b>` : `You’re <b>${money(left)}</b> away from <b>free shipping</b>`;

    const inCart = new Set(cart.map(l => l.id));
    let ups = UPSELLS.filter(id => !inCart.has(id)); if (!ups.length) ups = ["coaster", "mug"];
    $("#upsellRail").innerHTML = ups.map(id => { const p = PRODUCTS[id];
      const tag = left > 0 && p.price >= left ? "Unlocks free ship" : p.was ? "On sale" : p.price < 30 ? "Under $30" : "Gang pick";
      return `<div class="up"><div class="up__img"><span class="up__tag">${tag}</span><img src="${p.img}" alt="${p.name}" loading="lazy"></div>
        <strong>${p.name}</strong><div class="up__row"><span>${money(p.price)}</span><button type="button" data-up="${id}">+ Add</button></div></div>`; }).join("");
  }
  $("#cartItems").addEventListener("click", e => {
    const t = e.target;
    if (t.dataset.inc) cart[+t.dataset.inc].qty++;
    else if (t.dataset.dec) { const l = cart[+t.dataset.dec]; l.qty--; if (l.qty < 1) cart.splice(+t.dataset.dec, 1); }
    else if (t.dataset.rm) cart.splice(+t.dataset.rm, 1);
    else return;
    save(); renderCart();
  });
  $("#upsellRail").addEventListener("click", e => { const b = e.target.closest("[data-up]"); if (b) addToCart(b.dataset.up, null, 1, { open: false, toast: `${PRODUCTS[b.dataset.up].name} added` }); });
  $("#upPrev").addEventListener("click", () => $("#upsellRail").scrollBy({ left: -200 }));
  $("#upNext").addEventListener("click", () => $("#upsellRail").scrollBy({ left: 200 }));
  $("#giftWrap").addEventListener("change", renderCart);
  $(".cart__checkout").addEventListener("click", () => toast(cart.length ? "Prototype: this goes to Shopify checkout" : "Your bag is empty"));
  renderCart();

  /* ---------- Toast ---------- */
  let tt;
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("is-show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("is-show"), 2400); }

  /* ---------- Header + mobile menu ---------- */
  const header = $("#header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
  const menu = $("#mobileMenu");
  function closeMenu() { menu.classList.remove("is-open"); menu.setAttribute("aria-hidden", "true"); document.body.classList.remove("lock"); }
  $("#menuOpen").addEventListener("click", () => { menu.classList.add("is-open"); menu.setAttribute("aria-hidden", "false"); document.body.classList.add("lock"); });
  $("#menuClose").addEventListener("click", closeMenu);
  menu.addEventListener("click", e => { if (e.target === menu || e.target.tagName === "A") closeMenu(); });

  /* ---------- Reveal ---------- */
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return; en.target.classList.add("is-in"); io.unobserve(en.target);
  }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });

  /* ---------- Story statement word fill ---------- */
  const stmt = $("#storyStatement");
  if (stmt) {
    [...stmt.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(t => {
          if (!t) return;
          if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; }
          const sp = document.createElement("span"); sp.className = "w"; sp.textContent = t; frag.appendChild(sp);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName === "EM") { n.classList.add("w"); }
    });
    const words = $$(".w", stmt);
    const fill = () => {
      const r = stmt.getBoundingClientRect(), vh = window.innerHeight;
      const prog = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const n = Math.round(prog * words.length);
      words.forEach((w, i) => w.classList.toggle("on", i < n));
    };
    fill(); window.addEventListener("scroll", fill, { passive: true }); window.addEventListener("resize", fill);
  }

  /* ---------- Count-up ---------- */
  const cio = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return; cio.unobserve(en.target);
    const el = en.target, end = +el.dataset.count, suf = el.dataset.suffix || "", pre = el.dataset.prefix || "", t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - k, 3);
      el.textContent = pre + Math.round(end * e) + suf; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: 0.5 });
  $$("[data-count]").forEach(el => cio.observe(el));

  /* ---------- Newsletter forms ---------- */
  $("#newsForm").addEventListener("submit", e => { e.preventDefault(); e.target.hidden = true; $("#newsOk").hidden = false; });
  $("#footForm").addEventListener("submit", e => { e.preventDefault(); e.target.reset(); toast("You’re on the list 🌊"); });
})();
