/* Taylor Mafia Surf Store · homepage prototype interactions */
(() => {
  const CDN = "https://cdn.shopify.com/s/files/1/0729/5044/8433/files/";
  const UNS = (id, w = 700) => `https://images.unsplash.com/photo-${id}?w=${w}&q=70&auto=format&fit=crop`;
  const FREE_SHIP = 99;

  const PRODUCTS = {
    tee:    { name: "Wavy Boxy Crew Tee", price: 20.45, was: 27.00, img: CDN + "boxy-fit-tee-black-front-6b1240d2f1b9c.jpg?v=1796358368", alt: UNS("1521572163474-6864f9cf17ab"), badge: "sale", colors: ["#111", "#f4f1ea", "#5d7d7a"], sizes: ["S", "M", "L", "XL"], rating: "4.9 (128)" },
    sweats: { name: "Heavyweight Sweatpants", price: 52.77, img: CDN + "unisex-heavyweight-sweatpants-black-front-6b123c477d5fb.jpg?v=1796357199", alt: UNS("1556821840-3a63f95609a7"), badge: "best", colors: ["#111", "#8a8f86"], sizes: ["S", "M", "L", "XL"], rating: "4.8 (94)" },
    pants:  { name: "Wavy Heavyweight Pants", price: 56.00, img: CDN + "unisex-heavyweight-pants-black-front-6b123fea6d2cf.jpg?v=1796358131", alt: UNS("1490481651871-ab68de25d43d"), badge: "new", colors: ["#111", "#c7b89e"], sizes: ["S", "M", "L", "XL"], rating: "4.8 (41)" },
    hat:    { name: "Corduroy Hat", price: 26.15, img: CDN + "corduroy-hat-black-front-6b12df259c7d2.jpg?v=1796398898", alt: UNS("1588850561407-ed78c282e89b"), badge: "best", colors: ["#111", "#7a5a3a", "#e9e1d0"], sizes: ["One size"], rating: "4.9 (77)" },
    shoes:  { name: "Men's Athletic Shoes", price: 62.13, img: CDN + "mens-athletic-shoes-black-front-6b1251131787b.jpg?v=1796362541", alt: UNS("1542291026-7eec264c27ff"), badge: "", colors: ["#111", "#fff"], sizes: ["8", "9", "10", "11"], rating: "4.7 (63)" },
    slides: { name: "Women's Slides", price: 52.44, img: CDN + "womens-slides-black-front-6b124c8a0f523.jpg?v=1796361378", alt: UNS("1515886657613-9f3515b0c78f"), badge: "new", colors: ["#111", "#f2d9cc"], sizes: ["6", "7", "8", "9"], rating: "4.8 (38)" },
    flips:  { name: "Surf Flip-Flops", price: 29.37, img: CDN + "sublimation-flip-flops-white-right-6b12481f32153.jpg?v=1796360238", alt: UNS("1507525428034-b723cf961d3e"), badge: "new", colors: ["#fff", "#2b8a8f"], sizes: ["S", "M", "L"], rating: "4.6 (29)" },
    bottle: { name: "Stainless Steel Water Bottle 17oz", price: 45.28, img: CDN + "stainless-steel-water-bottle-black-17-oz-right-6b1263d57b1b7.jpg?v=1796367328", alt: UNS("1505459668311-8dfac7952bf0"), badge: "", colors: ["#111", "#fff"], sizes: ["17 oz"], rating: "4.9 (52)" },
    mug:    { name: "Black Glossy Mug", price: 24.80, img: CDN + "black-glossy-mug-black-11-oz-handle-on-right-6b1254cb70dbc.jpg?v=1796363477", alt: UNS("1483683804023-6ccdb62f86ef"), badge: "", colors: ["#111"], sizes: ["11 oz"], rating: "4.8 (46)" }
  };

  const TABS = {
    best:  ["tee", "sweats", "hat", "shoes"],
    new:   ["pants", "slides", "flips", "bottle"],
    under: ["tee", "hat", "flips", "mug"]
  };
  const UPSELLS = ["hat", "mug", "flips", "bottle", "tee"];
  const LOOK = ["hat", "tee", "pants"];

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = n => "$" + n.toFixed(2);

  /* ---------- Cart state ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem("tmss-cart") || "[]").filter(l => PRODUCTS[l.id]); } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem("tmss-cart", JSON.stringify(cart)); } catch (e) {} };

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

  /* ---------- Product grid ---------- */
  const grid = $("#productGrid");
  function cardHTML(id) {
    const p = PRODUCTS[id];
    const badge = p.badge === "sale" ? `<span class="badge badge--sale">-${Math.round((1 - p.price / p.was) * 100)}%</span>`
      : p.badge === "new" ? `<span class="badge badge--new">New</span>`
      : p.badge === "best" ? `<span class="badge">Bestseller</span>` : "";
    const sizes = p.sizes.length > 1
      ? `<div class="card__sizes">${p.sizes.map((s, i) => `<button type="button" data-size="${s}" class="${i === 1 ? "is-sel" : ""}">${s}</button>`).join("")}</div>`
      : `<div class="card__sizes"><button type="button" class="is-sel" data-size="${p.sizes[0]}">${p.sizes[0]}</button></div>`;
    return `
      <article class="card" data-id="${id}">
        <div class="card__media">
          ${badge}
          <button class="card__wish" type="button" aria-label="Save ${p.name}"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg></button>
          <img class="main" src="${p.img}&width=700" alt="${p.name}" loading="lazy">
          <img class="alt" src="${p.alt}" alt="" aria-hidden="true" loading="lazy">
          <div class="card__quick">${sizes}<button type="button" class="card__add">Quick add</button></div>
        </div>
        <div class="card__body">
          <div class="card__row"><span class="card__title">${p.name}</span><span class="card__price">${money(p.price)}${p.was ? `<s>${money(p.was)}</s>` : ""}</span></div>
          <div class="card__meta"><span><span class="stars">★</span> ${p.rating}</span><span class="swatches">${p.colors.map(c => `<i style="background:${c}"></i>`).join("")}</span></div>
        </div>
      </article>`;
  }
  function renderGrid(tab) { grid.innerHTML = TABS[tab].map(cardHTML).join(""); }
  renderGrid("best");

  $$(".tab").forEach(t => t.addEventListener("click", () => {
    $$(".tab").forEach(x => { x.classList.toggle("is-active", x === t); x.setAttribute("aria-selected", x === t); });
    renderGrid(t.dataset.tab);
  }));

  grid.addEventListener("click", e => {
    const card = e.target.closest(".card"); if (!card) return;
    const id = card.dataset.id;
    const sizeBtn = e.target.closest("[data-size]");
    if (sizeBtn) { $$("[data-size]", card).forEach(b => b.classList.toggle("is-sel", b === sizeBtn)); return; }
    if (e.target.closest(".card__wish")) {
      const w = e.target.closest(".card__wish"); w.classList.toggle("is-on");
      toast(w.classList.contains("is-on") ? "Saved to your wishlist ♥" : "Removed from wishlist"); return;
    }
    if (e.target.closest(".card__add")) {
      const sel = $("[data-size].is-sel", card);
      addToCart(id, sel && sel.dataset.size);
    }
  });

  $$("[data-add]").forEach(b => b.addEventListener("click", () => addToCart(b.dataset.add)));

  /* ---------- Shop the look ---------- */
  const lookList = $("#lookList");
  lookList.innerHTML = LOOK.map((id, i) => {
    const p = PRODUCTS[id];
    return `<li class="look-item" data-i="${i}"><img src="${p.img}&width=200" alt="${p.name}" loading="lazy"><div><strong>${p.name}</strong><span>${money(p.price)}</span></div><button type="button" aria-label="Add ${p.name}" data-look-add="${id}">+</button></li>`;
  }).join("");
  const lookSum = LOOK.reduce((s, id) => s + PRODUCTS[id].price, 0);
  $("#lookTotal").textContent = money(lookSum * 0.9);
  $("#lookWas").textContent = money(lookSum);

  function activateSpot(i) {
    $$(".hotspot").forEach(h => h.classList.toggle("is-active", +h.dataset.spot === i));
    $$(".look-item").forEach(li => li.classList.toggle("is-active", +li.dataset.i === i));
  }
  $$(".hotspot").forEach(h => {
    h.addEventListener("mouseenter", () => activateSpot(+h.dataset.spot));
    h.addEventListener("click", () => activateSpot(+h.dataset.spot));
  });
  $$(".look-item").forEach(li => li.addEventListener("mouseenter", () => activateSpot(+li.dataset.i)));
  lookList.addEventListener("click", e => { const b = e.target.closest("[data-look-add]"); if (b) addToCart(b.dataset.lookAdd); });
  $("#addLook").addEventListener("click", () => {
    LOOK.forEach(id => addToCart(id, null, 1, { open: false }));
    openCart(); toast("Full look added · 10% bundle saving applied");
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

  function bundleSaving() {
    const sets = Math.min(...LOOK.map(id => cart.filter(l => l.id === id).reduce((s, l) => s + l.qty, 0)));
    return sets > 0 ? sets * lookSum * 0.1 : 0;
  }

  function renderCart() {
    const count = cart.reduce((s, l) => s + l.qty, 0);
    const sub = cart.reduce((s, l) => s + PRODUCTS[l.id].price * l.qty, 0);
    const saving = bundleSaving();
    const gift = $("#giftWrap").checked && count ? 4 : 0;
    const total = sub - saving + gift;

    $("#cartCount").textContent = count;
    $("#cartHeadCount").textContent = `(${count})`;
    cartEl.classList.toggle("has-items", count > 0);

    $("#cartItems").innerHTML = cart.map((l, i) => {
      const p = PRODUCTS[l.id];
      return `<li class="line">
        <img src="${p.img}&width=200" alt="${p.name}">
        <div class="line__info"><strong>${p.name}</strong><span>${l.size}</span><br>
          <div class="qty"><button type="button" data-dec="${i}" aria-label="Decrease">−</button><span>${l.qty}</span><button type="button" data-inc="${i}" aria-label="Increase">+</button></div>
        </div>
        <div class="line__right"><strong>${money(p.price * l.qty)}</strong><button type="button" class="line__remove" data-rm="${i}">Remove</button></div>
      </li>`;
    }).join("");

    $("#cartSubtotal").textContent = money(total);
    $("#saveRow").hidden = !saving;
    $("#cartSave").textContent = "−" + money(saving);

    const left = Math.max(0, FREE_SHIP - (sub - saving));
    const pct = Math.min(100, ((sub - saving) / FREE_SHIP) * 100);
    $("#shipBar").style.width = pct + "%";
    $(".cart__bar-wave").style.left = pct + "%";
    $(".cart__ship").classList.toggle("is-free", left === 0);
    $("#shipMsg").innerHTML = left === 0
      ? `🎉 Nice! You’ve unlocked <b>free shipping</b>`
      : `You’re <b>${money(left)}</b> away from <b>free shipping</b>`;

    // Upsells: suggest what's not already in the bag
    const inCart = new Set(cart.map(l => l.id));
    let ups = UPSELLS.filter(id => !inCart.has(id));
    if (!ups.length) ups = ["mug", "bottle"];
    $("#upsellRail").innerHTML = ups.map(id => {
      const p = PRODUCTS[id];
      const tag = left > 0 && p.price >= left ? "Unlocks free ship" : p.price < 30 ? "Under $30" : "Crew pick";
      return `<div class="up"><div class="up__img"><span class="up__tag">${tag}</span><img src="${p.img}&width=300" alt="${p.name}" loading="lazy"></div>
        <strong>${p.name}</strong><div class="up__row"><span>${money(p.price)}</span><button type="button" data-up="${id}">+ Add</button></div></div>`;
    }).join("");
  }

  $("#cartItems").addEventListener("click", e => {
    const t = e.target;
    if (t.dataset.inc) cart[+t.dataset.inc].qty++;
    else if (t.dataset.dec) { const l = cart[+t.dataset.dec]; l.qty--; if (l.qty < 1) cart.splice(+t.dataset.dec, 1); }
    else if (t.dataset.rm) cart.splice(+t.dataset.rm, 1);
    else return;
    save(); renderCart();
  });
  $("#upsellRail").addEventListener("click", e => {
    const b = e.target.closest("[data-up]"); if (!b) return;
    addToCart(b.dataset.up, null, 1, { open: false, toast: `${PRODUCTS[b.dataset.up].name} added` });
  });
  $("#upPrev").addEventListener("click", () => $("#upsellRail").scrollBy({ left: -200 }));
  $("#upNext").addEventListener("click", () => $("#upsellRail").scrollBy({ left: 200 }));
  $("#giftWrap").addEventListener("change", renderCart);
  $(".cart__checkout").addEventListener("click", () => toast(cart.length ? "Prototype: this goes to Shopify checkout" : "Your bag is empty"));
  renderCart();

  /* ---------- Toast ---------- */
  let tt;
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("is-show");
    clearTimeout(tt); tt = setTimeout(() => t.classList.remove("is-show"), 2400);
  }

  /* ---------- Header + mobile menu ---------- */
  const header = $("#header");
  const onScroll = () => header.classList.toggle("is-solid", window.scrollY > 40);
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  const menu = $("#mobileMenu");
  function closeMenu() { menu.classList.remove("is-open"); menu.setAttribute("aria-hidden", "true"); document.body.classList.remove("lock"); }
  $("#menuOpen").addEventListener("click", () => { menu.classList.add("is-open"); menu.setAttribute("aria-hidden", "false"); document.body.classList.add("lock"); });
  $("#menuClose").addEventListener("click", closeMenu);
  menu.addEventListener("click", e => { if (e.target === menu || e.target.tagName === "A") closeMenu(); });

  /* ---------- Reveal + counters ---------- */
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("is-in");
    $$("[data-count]", en.target).forEach(countUp);
    io.unobserve(en.target);
  }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });

  function countUp(el) {
    const end = +el.dataset.count, start = performance.now(), dur = 1400;
    const step = now => {
      const p = Math.min(1, (now - start) / dur);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + (p === 1 ? "+" : "");
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- Newsletter ---------- */
  $("#newsForm").addEventListener("submit", e => {
    e.preventDefault();
    e.target.hidden = true; $("#newsOk").hidden = false;
  });
})();
