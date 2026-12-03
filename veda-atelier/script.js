/* Veda Atelier — shared store script (home + product page) */
(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");

  var ROOT = document.body.getAttribute("data-root") || "";
  var IMG = "https://images.unsplash.com/photo-";
  var FREE_SHIP = 1999;

  /* ---------- Colour variants (rendered on the fly by the image CDN) ---------- */
  var C = {
    cognac:   { n: "Cognac",   hex: "#A5532F", x: "" },
    espresso: { n: "Espresso", hex: "#3B2419", x: "&bri=-28&sat=-35&con=10" },
    taupe:    { n: "Taupe",    hex: "#A39183", x: "&sat=-70&bri=12" },
    wine:     { n: "Wine",     hex: "#7A2335", x: "&hue=-25&sat=-10&bri=-10" }
  };
  function col(name, hex, x) { return { n: name, hex: hex, x: x || "" }; }

  /* ---------- Catalogue ---------- */
  var P = [
    { id: "sahara", name: "Sahara Woven Tote", em: "Woven", cat: "Totes", price: 6490, img: "1598532163257-ae3c6b2524b6", fp: [.6, .4], isNew: true, rating: 4.9, count: 128,
      colors: [C.cognac, C.espresso, C.taupe, C.wine], dims: [32, 44, 14], fits: ["phone", "wallet", "keys", "sunglasses", "laptop"],
      blurb: "Wide strips of vegetable-tanned leather, hand-woven into a soft, slouchy tote with a brass curb chain. Big enough for a 13\" laptop, light enough for every day." },
    { id: "mira", name: "Mira Saddle Crossbody", em: "Saddle", cat: "Crossbody", price: 3890, img: "1600857062241-98e5dba7f214", fp: [.6, .5], isNew: true, rating: 4.8, count: 94,
      colors: [col("Tan", "#A0582F"), C.espresso, C.taupe, C.wine], dims: [17, 23, 7], fits: ["phone", "wallet", "keys", "sunglasses"],
      blurb: "A clean saddle silhouette with a magnetic flap and an adjustable strap that goes from shoulder to cross-body in seconds." },
    { id: "noor", name: "Noor Top-Handle", em: "Top-Handle", cat: "Crossbody", price: 4990, img: "1606522754091-a3bbf9ad4cb3", fp: [.45, .5], isNew: true, rating: 4.9, count: 61,
      colors: [col("Ivory", "#E9E2D6"), col("Sand", "#CDB79C", "&sat=40&bri=-6"), col("Stone", "#9C968F", "&bri=-22&sat=-40")], dims: [20, 26, 10], fits: ["phone", "wallet", "keys", "sunglasses"],
      blurb: "Structured, quietly polished and finished with a turn-lock in brushed gold. Carry it by the handle or clip on the long strap." },
    { id: "kesar", name: "Kesar Rattan Bag", em: "Rattan", cat: "Mini Bags", price: 4290, img: "1590874103328-eac38a683ce7", fp: [.5, .55], isNew: true, rating: 4.7, count: 47,
      colors: [col("Saffron", "#C8743E"), C.espresso, C.taupe], dims: [22, 24, 13], fits: ["phone", "wallet", "keys", "sunglasses"],
      blurb: "Hand-woven cane meets smooth leather in a little box bag made for long lunches and summer weddings." },
    { id: "rover", name: "Rover Leather Backpack", em: "Leather", cat: "Backpacks", price: 5490, img: "1622560480605-d83c853bc5c3", fp: [.5, .55], isNew: true, rating: 4.8, count: 83,
      colors: [col("Rust", "#8E4A3A"), C.espresso, C.taupe], dims: [40, 30, 14], fits: ["phone", "wallet", "keys", "sunglasses", "laptop"],
      blurb: "Waxed, full-grain leather that only gets better with every commute. Padded sleeve fits a 14\" laptop." },
    { id: "laila", name: "Laila Croc Mini", em: "Mini", cat: "Mini Bags", price: 2990, img: "1575032617751-6ddec2089882", fp: [.55, .55], isNew: true, rating: 4.7, count: 39,
      colors: [col("Wine", "#6C1F2A"), C.espresso, col("Cognac", "#A5532F", "&hue=25&sat=10&bri=8")], dims: [18, 15, 6], fits: ["phone", "keys", "sunglasses"],
      blurb: "Croc-embossed leather and a sculpted gold clasp. Small on purpose: phone, lipstick, keys and out the door." },
    { id: "dune", name: "Dune Satchel", em: "Satchel", cat: "Crossbody", price: 4690, img: "1612902456551-333ac5afa26e", fp: [.55, .6], isNew: true, rating: 4.8, count: 52,
      colors: [col("Butter", "#D9C48E"), C.taupe, C.espresso], dims: [21, 27, 9], fits: ["phone", "wallet", "keys", "sunglasses"],
      blurb: "A heritage satchel with a push-lock front and two inner pockets. The bag your mother kept, made lighter." },
    { id: "atlas", name: "Atlas Work Tote", em: "Work", cat: "Totes", price: 5290, img: "1614179689702-355944cd0918", fp: [.5, .6], isNew: true, rating: 4.9, count: 106,
      colors: [col("Onyx", "#1D1A18"), col("Graphite", "#5D5A57", "&bri=22&sat=-100")], dims: [30, 38, 15], fits: ["phone", "wallet", "keys", "sunglasses", "laptop"],
      blurb: "A clean, structured tote with a zipped laptop sleeve, a key leash and feet on the base. Monday to Friday, sorted." },
    { id: "vela", name: "Vela Snake Clutch", em: "Clutch", cat: "Clutches", price: 2490, img: "1563904092230-7ec217b65fe2", fp: [.5, .45], rating: 4.6, count: 28,
      colors: [col("Natural", "#CFC2AE"), C.espresso], dims: [11, 20, 6], fits: ["phone", "keys"],
      blurb: "Snake-print leather with a sculpted ring clasp. Your evening, in one hand." },
    { id: "fold", name: "Fold Leather Wallet", em: "Wallet", cat: "Small Leather", price: 1490, img: "1627123424574-724758594e93", fp: [.5, .5], rating: 4.8, count: 211,
      colors: [col("Chestnut", "#7B4A2D"), C.espresso], dims: [9, 11, 2], fits: ["wallet"],
      blurb: "Eight card slots, a note pocket and nothing you don't need." },
    { id: "trail", name: "Trail Canvas Backpack", em: "Canvas", cat: "Backpacks", price: 4890, img: "1577733966973-d680bffd2e80", fp: [.5, .5], rating: 4.7, count: 44,
      colors: [col("Moss", "#3E4A3C"), C.espresso], dims: [42, 31, 15], fits: ["phone", "wallet", "keys", "sunglasses", "laptop"],
      blurb: "Waxed canvas body with leather trims and buckle straps. Built for weekends that turn into trips." }
  ];
  var byId = {}; P.forEach(function (p) { byId[p.id] = p; });

  /* ---------- Helpers ---------- */
  function src(id, w, h, x) { return IMG + id + "?auto=format&fm=webp&fit=crop&q=72&w=" + w + "&h=" + h + (x || ""); }
  function srcset(id, ratio, widths, x) { return widths.map(function (w) { return src(id, w, Math.round(w * ratio), x) + " " + w + "w"; }).join(", "); }
  function zoom(p, z, dx, dy) { return "&crop=focalpoint&fp-x=" + ((p.fp[0] + (dx || 0)).toFixed(2)) + "&fp-y=" + ((p.fp[1] + (dy || 0)).toFixed(2)) + "&fp-z=" + z; }
  function inr(n) { return "₹" + n.toLocaleString("en-IN"); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function emName(p) { return esc(p.name).replace(esc(p.em), "<em>" + esc(p.em) + "</em>"); }
  function link(p) { return ROOT + "product/?id=" + p.id; }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }

  var ICON = {
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>'
  };
  function stars(n) { var s = ""; for (var i = 0; i < 5; i++) s += ICON.star; return '<span class="stars" aria-label="' + n + ' out of 5 stars">' + s + "</span>"; }

  /* ---------- Toast ---------- */
  var toastEl = document.createElement("div");
  toastEl.className = "toast"; toastEl.setAttribute("role", "status"); toastEl.setAttribute("aria-live", "polite");
  document.body.appendChild(toastEl);
  var toastT;
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove("show"); }, 2400); }

  /* ---------- Overlays: scrim, menu drawer, search, cart ---------- */
  var scrim = document.createElement("div"); scrim.className = "scrim"; document.body.appendChild(scrim);

  var cats = ["Totes", "Crossbody", "Clutches", "Backpacks", "Mini Bags"];
  var menu = document.createElement("aside");
  menu.className = "drawer"; menu.id = "menu"; menu.setAttribute("aria-label", "Menu"); menu.setAttribute("aria-hidden", "true");
  menu.innerHTML =
    '<div class="drawer-head"><span class="eyebrow">Menu</span><button class="icon-btn" data-close aria-label="Close menu">' + ICON.close + "</button></div>" +
    "<nav>" +
    '<a href="' + ROOT + 'index.html#new">New arrivals <small>' + P.filter(function (p) { return p.isNew; }).length + " pieces</small></a>" +
    cats.map(function (c) { return '<a href="' + ROOT + 'index.html#new" data-filter="' + c + '">' + c + " <small>Shop</small></a>"; }).join("") +
    '<a href="' + ROOT + 'index.html#story">Our story <small>Atelier</small></a>' +
    "</nav>" +
    '<div class="drawer-foot"><a href="https://wa.me/?text=Hi%20Veda%20Atelier" target="_blank" rel="noopener">Chat with us on WhatsApp</a><a href="' + ROOT + 'index.html#care">Shipping &amp; returns</a><p>Mon–Sat, 10am–7pm IST</p></div>';
  document.body.appendChild(menu);

  var search = document.createElement("div");
  search.className = "search"; search.id = "search"; search.setAttribute("role", "dialog"); search.setAttribute("aria-label", "Search"); search.setAttribute("aria-hidden", "true");
  search.innerHTML =
    '<div class="wrap"><div class="search-bar"><label class="sr-only" for="q">Search bags</label><input id="q" type="search" placeholder="Search bags…" autocomplete="off"><button class="icon-btn" data-close aria-label="Close search">' + ICON.close + "</button></div>" +
    '<div class="search-hints">' + cats.map(function (c) { return '<button class="chip" type="button" data-q="' + c + '">' + c + "</button>"; }).join("") + "</div>" +
    '<div class="search-results" id="results"></div></div>';
  document.body.appendChild(search);

  var cart = document.createElement("aside");
  cart.className = "cart"; cart.id = "cart"; cart.setAttribute("aria-label", "Your bag"); cart.setAttribute("aria-hidden", "true");
  cart.innerHTML =
    '<div class="cart-head"><h2>Your <em>bag</em><sup id="cart-n">0</sup></h2><button class="icon-btn" data-close aria-label="Close bag">' + ICON.close + "</button></div>" +
    '<div class="ship-bar"><p id="ship-msg"></p><div class="ship-track"><i id="ship-fill"></i></div></div>' +
    '<div class="cart-body"><div id="lines"></div>' +
    '<div class="upsell" id="upsell"><div class="upsell-head"><h3>Pairs <em>well</em> with</h3><span class="eyebrow">Swipe</span></div><div class="upsell-track" id="upsell-track"></div></div>' +
    '<label class="gift"><input type="checkbox" id="gift"> <span>Add a hand-written note &amp; gift wrap <b>· Free</b></span></label>' +
    "</div>" +
    '<div class="cart-foot"><div class="totals"><span>Subtotal</span><b id="subtotal">₹0</b></div><p class="fine">Taxes included. Shipping calculated at checkout.</p>' +
    '<button class="btn block" id="checkout">Checkout securely ' + ICON.arrow + "</button>" +
    '<div class="trustline"><span>UPI &amp; cards</span><span>COD</span><span>7-day returns</span></div></div>';
  document.body.appendChild(cart);

  var openPanel = null, lastFocus = null;
  function open(panel) {
    if (openPanel) close(true);
    lastFocus = document.activeElement;
    openPanel = panel; panel.classList.add("open"); panel.setAttribute("aria-hidden", "false");
    if (panel !== search) scrim.classList.add("open");
    document.body.classList.add("lock");
    setTimeout(function () { var f = panel === search ? $("#q") : $("[data-close]", panel); if (f) f.focus(); }, 60);
  }
  function close(silent) {
    if (!openPanel) return;
    openPanel.classList.remove("open"); openPanel.setAttribute("aria-hidden", "true");
    scrim.classList.remove("open"); document.body.classList.remove("lock");
    openPanel = null;
    if (!silent && lastFocus) lastFocus.focus();
  }
  scrim.addEventListener("click", function () { close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  $$("[data-close]").forEach(function (b) { b.addEventListener("click", function () { close(); }); });
  $$("[data-open]").forEach(function (b) {
    b.addEventListener("click", function (e) { e.preventDefault(); open(document.getElementById(b.getAttribute("data-open"))); });
  });
  $$("a", menu).forEach(function (a) {
    a.addEventListener("click", function () {
      var f = a.getAttribute("data-filter");
      if (f) store("veda-filter", f);
      close(true);
      if (f && window.vedaFilter) window.vedaFilter(f);
    });
  });

  $$("[data-filter-link]").forEach(function (a) { a.addEventListener("click", function () { store("veda-filter", a.getAttribute("data-filter-link")); }); });

  /* ---------- Search ---------- */
  var q = $("#q"), results = $("#results");
  function runSearch() {
    var t = q.value.trim().toLowerCase();
    if (!t) { results.innerHTML = ""; return; }
    var hits = P.filter(function (p) { return (p.name + " " + p.cat).toLowerCase().indexOf(t) > -1 || (t.length > 2 && p.blurb.toLowerCase().indexOf(t) > -1); });
    results.innerHTML = hits.length ? hits.map(function (p) {
      return '<a href="' + link(p) + '"><img src="' + src(p.img, 112, 112) + '" alt="" width="56" height="56" loading="lazy"><div><strong>' + esc(p.name) + "</strong><span>" + p.cat + " · " + inr(p.price) + "</span></div></a>";
    }).join("") : '<p class="search-empty">Nothing for “' + esc(q.value) + '” yet — try “tote” or “mini”.</p>';
  }
  q.addEventListener("input", runSearch);
  $$("[data-q]", search).forEach(function (b) { b.addEventListener("click", function () { q.value = b.getAttribute("data-q"); runSearch(); q.focus(); }); });

  /* ---------- Wishlist ---------- */
  var wish = store("veda-wish") || [];
  function syncWish() {
    $$("[data-wish]").forEach(function (b) { b.setAttribute("aria-pressed", wish.indexOf(b.getAttribute("data-wish")) > -1 ? "true" : "false"); });
    $$(".wish-count").forEach(function (el) { el.textContent = wish.length; el.setAttribute("data-count", wish.length); });
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-wish]"); if (!b) return;
    e.preventDefault();
    var id = b.getAttribute("data-wish"), i = wish.indexOf(id);
    if (i > -1) { wish.splice(i, 1); toast("Removed from your wishlist"); } else { wish.push(id); toast("Saved to your wishlist ♡"); }
    store("veda-wish", wish); syncWish();
  });
  $$(".wish-link").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      if (!wish.length) { toast("Tap ♡ on any bag to save it here"); return; }
      open(search); q.value = ""; results.innerHTML = '<p class="eyebrow" style="padding-top:8px">Your wishlist</p>' + wish.map(function (id) {
        var p = byId[id]; if (!p) return "";
        return '<a href="' + link(p) + '"><img src="' + src(p.img, 112, 112) + '" alt="" width="56" height="56"><div><strong>' + esc(p.name) + "</strong><span>" + inr(p.price) + "</span></div></a>";
      }).join("");
    });
  });

  /* ---------- Cart ---------- */
  var items = store("veda-cart") || [];
  items = items.filter(function (it) { return byId[it.id]; });
  function saveCart() { store("veda-cart", items); renderCart(); }
  function addToCart(id, ci, qty) {
    ci = ci || 0; qty = qty || 1;
    var ex = items.filter(function (it) { return it.id === id && it.c === ci; })[0];
    if (ex) ex.q = Math.min(9, ex.q + qty); else items.push({ id: id, c: ci, q: qty });
    saveCart();
    $$(".cart-count").forEach(function (el) { el.classList.add("bump"); setTimeout(function () { el.classList.remove("bump"); }, 300); });
  }
  window.vedaAdd = addToCart;

  function renderCart() {
    var count = 0, total = 0;
    items.forEach(function (it) { count += it.q; total += it.q * byId[it.id].price; });
    $$(".cart-count").forEach(function (el) { el.textContent = count; el.setAttribute("data-count", count); });
    $("#cart-n").textContent = count;
    $("#subtotal").textContent = inr(total);
    var left = FREE_SHIP - total;
    $("#ship-msg").innerHTML = total === 0 ? "Free shipping on orders over <b>" + inr(FREE_SHIP) + "</b>" :
      left > 0 ? "You're <b>" + inr(left) + "</b> away from free shipping" : "<b>You've unlocked free shipping.</b> Nice choice.";
    $("#ship-fill").style.width = Math.min(100, (total / FREE_SHIP) * 100) + "%";
    $("#checkout").disabled = !count; $("#checkout").style.opacity = count ? 1 : .5;

    var lines = $("#lines");
    if (!items.length) {
      lines.innerHTML = '<div class="cart-empty"><p class="serif">Your bag is <em>empty</em>.</p><p>Start with something you\'ll carry every day.</p><a class="btn ghost" href="' + ROOT + 'index.html#new">Shop new arrivals</a></div>';
    } else {
      lines.innerHTML = items.map(function (it, i) {
        var p = byId[it.id], c = p.colors[it.c] || p.colors[0];
        return '<div class="line"><a class="thumb" href="' + link(p) + '"><img src="' + src(p.img, 168, 200, c.x) + '" alt="' + esc(p.name) + '" width="84" height="100" loading="lazy"></a>' +
          '<div><div class="row" style="display:flex;justify-content:space-between;gap:8px"><h3>' + esc(p.name) + '</h3><span class="price">' + inr(p.price * it.q) + "</span></div>" +
          '<p class="meta">' + c.n + " · " + p.cat + "</p>" +
          '<div class="ctrl"><div class="qty"><button type="button" data-dec="' + i + '" aria-label="Decrease quantity">−</button><output aria-live="polite">' + it.q + '</output><button type="button" data-inc="' + i + '" aria-label="Increase quantity">+</button></div>' +
          '<button class="rm" type="button" data-rm="' + i + '">Remove</button></div></div></div>';
      }).join("");
    }

    // Upsells: small add-ons first, never something already in the bag
    var inBag = items.map(function (it) { return it.id; });
    var pool = ["fold", "vela", "laila", "mira", "kesar"].filter(function (id) { return inBag.indexOf(id) < 0; }).slice(0, 4);
    $("#upsell").style.display = pool.length ? "" : "none";
    $("#upsell-track").innerHTML = pool.map(function (id) {
      var p = byId[id];
      return '<div class="ucard"><img src="' + src(p.img, 152, 152) + '" alt="" width="76" height="76" loading="lazy"><div><strong>' + esc(p.name) + "</strong><span>" + inr(p.price) + (total && total < FREE_SHIP && total + p.price >= FREE_SHIP ? " · unlocks free shipping" : "") +
        '</span><br><button class="add" type="button" data-up="' + id + '">+ Add</button></div></div>';
    }).join("");
  }
  cart.addEventListener("click", function (e) {
    var t = e.target.closest("button"); if (!t) return;
    var i;
    if ((i = t.getAttribute("data-inc")) !== null) { items[i].q = Math.min(9, items[i].q + 1); saveCart(); }
    else if ((i = t.getAttribute("data-dec")) !== null) { items[i].q -= 1; if (items[i].q < 1) items.splice(i, 1); saveCart(); }
    else if ((i = t.getAttribute("data-rm")) !== null) { items.splice(i, 1); saveCart(); }
    else if ((i = t.getAttribute("data-up")) !== null) { addToCart(i, 0, 1); toast(byId[i].name + " added"); }
  });
  $("#checkout").addEventListener("click", function () { toast("This is a preview store — checkout goes live at launch."); });
  window.vedaOpenCart = function () { open(cart); };

  /* ---------- Product card ---------- */
  function card(p, opts) {
    opts = opts || {};
    var sizes = opts.sizes || "(min-width:1024px) 24vw, (min-width:768px) 31vw, 46vw";
    return '<article class="pcard reveal" data-cat="' + p.cat + '">' +
      '<a class="media" href="' + link(p) + '" aria-label="' + esc(p.name) + '">' +
      '<img class="img-a" src="' + src(p.img, 480, 480) + '" srcset="' + srcset(p.img, 1, [320, 480, 720]) + '" sizes="' + sizes + '" alt="' + esc(p.name) + ' in ' + p.colors[0].n.toLowerCase() + '" width="480" height="480" loading="lazy" decoding="async">' +
      '<img class="img-b" src="' + src(p.img, 480, 480, zoom(p, 2.1)) + '" srcset="' + srcset(p.img, 1, [320, 480, 720], zoom(p, 2.1)) + '" sizes="' + sizes + '" alt="" aria-hidden="true" width="480" height="480" loading="lazy" decoding="async">' +
      (p.isNew && !opts.noTag ? '<span class="tag">New</span>' : "") + "</a>" +
      '<button class="wish" type="button" data-wish="' + p.id + '" aria-pressed="false" aria-label="Save ' + esc(p.name) + ' to wishlist"><span>' + ICON.heart + "</span></button>" +
      '<div class="body"><span class="cat-label">' + p.cat + '</span><h3><a href="' + link(p) + '">' + esc(p.name) + "</a></h3>" +
      '<div class="row"><span class="price">' + inr(p.price) + '</span><span class="dots" aria-label="' + p.colors.length + ' colours">' + p.colors.map(function (c) { return '<i style="background:' + c.hex + '"></i>'; }).join("") + "</span></div></div></article>";
  }

  // Mobile: first tap reveals the second image, second tap opens the product
  var noHover = window.matchMedia("(hover: none)");
  document.addEventListener("click", function (e) {
    var m = e.target.closest(".pcard .media"); if (!m || !noHover.matches) return;
    var c = m.closest(".pcard");
    if (!c.classList.contains("flipped")) {
      e.preventDefault();
      $$(".pcard.flipped").forEach(function (x) { x.classList.remove("flipped"); });
      c.classList.add("flipped");
    }
  });

  /* ---------- Reveal on scroll ---------- */
  var io = "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ?
    new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }); }, { rootMargin: "0px 0px -8% 0px", threshold: .08 }) : null;
  function watchReveal(ctx) { $$(".reveal:not(.in)", ctx).forEach(function (el) { if (io) io.observe(el); else el.classList.add("in"); }); }

  /* ---------- Newsletter ---------- */
  var nl = $("#nl");
  if (nl) nl.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = $("input", nl).value.trim(), msg = $("#nl-msg");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { msg.textContent = "That email doesn't look quite right."; return; }
    msg.textContent = "Welcome in. Your code VEDA10 is on its way."; nl.reset();
  });

  /* =========================================================
     HOME
     ========================================================= */
  var grid = $("#grid");
  if (grid) {
    var news = P.filter(function (p) { return p.isNew; });
    grid.innerHTML = news.map(function (p) { return card(p); }).join("");
    var chips = $$("#filters .chip");
    var setFilter = function (f) {
      chips.forEach(function (c) { c.setAttribute("aria-pressed", c.getAttribute("data-f") === f ? "true" : "false"); });
      var shown = 0;
      $$(".pcard", grid).forEach(function (c) { var on = f === "All" || c.getAttribute("data-cat") === f; c.hidden = !on; if (on) { shown++; c.classList.add("in"); } });
      var extra = $("#grid-extra");
      if (!shown) {
        var more = P.filter(function (p) { return p.cat === f; });
        extra.innerHTML = more.map(function (p) { return card(p, { noTag: true }); }).join("");
        $$(".pcard", extra).forEach(function (c) { c.classList.add("in"); });
        syncWish();
      } else extra.innerHTML = "";
    };
    window.vedaFilter = function (f) { setFilter(f); };
    chips.forEach(function (c) { c.addEventListener("click", function () { setFilter(c.getAttribute("data-f")); }); });
    $$("[data-cat-link]").forEach(function (a) { a.addEventListener("click", function () { setFilter(a.getAttribute("data-cat-link")); }); });
    var saved = store("veda-filter");
    if (saved) { store("veda-filter", ""); setFilter(saved); }
  }

  /* =========================================================
     PRODUCT PAGE
     ========================================================= */
  var pdp = $("#pdp");
  if (pdp) {
    var params = new URLSearchParams(location.search);
    var p = byId[params.get("id")] || byId.sahara;
    var ci = 0, qty = 1;

    document.title = p.name + " — Veda Atelier";
    $("#crumb-cat").textContent = p.cat; $("#crumb-name").textContent = p.name;
    $("#p-cat").textContent = p.cat + (p.isNew ? " · New season" : "");
    $("#p-name").innerHTML = emName(p);
    $("#p-rating").innerHTML = stars(p.rating) + ' <span>' + p.rating + ' · <a href="#reviews">' + p.count + " reviews</a></span>";
    $("#p-price").textContent = inr(p.price);
    $("#p-emi").innerHTML = "or 3 interest-free payments of <b>" + inr(Math.ceil(p.price / 3)) + "</b> with UPI";
    $("#p-blurb").textContent = p.blurb;
    $("#m-name").textContent = p.name; $("#m-price").textContent = inr(p.price);

    var views = [
      { x: "", alt: "front" },
      { x: zoom(p, 2.1), alt: "close-up of the leather" },
      { x: zoom(p, 1.5, -.08, .05), alt: "three-quarter view" },
      { x: zoom(p, 3, .05, -.04), alt: "hardware detail" }
    ];
    var track = $("#g-track"), dotsEl = $("#g-dots"), thumbs = $("#g-thumbs");
    function drawGallery(first) {
      var c = p.colors[ci];
      track.innerHTML = views.map(function (v, i) {
        return '<div class="g-slide" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + ' of 4"><img src="' + src(p.img, 900, 1125, v.x + c.x) + '" srcset="' + srcset(p.img, 1.25, [480, 720, 900, 1200], v.x + c.x) + '" sizes="(min-width:1024px) 55vw, 100vw" alt="' + esc(p.name) + " in " + c.n.toLowerCase() + ", " + v.alt + '" width="900" height="1125"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + ' decoding="async"></div>';
      }).join("");
      thumbs.innerHTML = views.map(function (v, i) {
        return '<button type="button" data-go="' + i + '" aria-label="Show image ' + (i + 1) + '"' + (i ? "" : ' aria-current="true"') + '><img src="' + src(p.img, 200, 200, v.x + c.x) + '" alt="" width="100" height="100" loading="lazy"></button>';
      }).join("");
      if (first) dotsEl.innerHTML = views.map(function (v, i) { return '<button type="button" data-go="' + i + '" aria-label="Image ' + (i + 1) + '"' + (i ? "" : ' aria-current="true"') + "></button>"; }).join("");
      else track.scrollTo({ left: 0 });
    }
    drawGallery(true);
    function current(i) {
      $$("[data-go]", dotsEl).concat($$("[data-go]", thumbs)).forEach(function (b) { b.setAttribute("aria-current", +b.getAttribute("data-go") === i ? "true" : "false"); });
      $("#g-count").textContent = (i + 1) + " / 4";
    }
    var st;
    track.addEventListener("scroll", function () { clearTimeout(st); st = setTimeout(function () { current(Math.round(track.scrollLeft / track.clientWidth)); }, 60); }, { passive: true });
    $("#gallery").addEventListener("click", function (e) {
      var b = e.target.closest("[data-go]"); if (!b) return;
      var i = +b.getAttribute("data-go");
      track.scrollTo({ left: i * track.clientWidth, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      current(i);
    });

    var sw = $("#swatches");
    sw.innerHTML = p.colors.map(function (c, i) { return '<button class="swatch" type="button" role="radio" aria-checked="' + (i ? "false" : "true") + '" aria-label="' + c.n + '" data-ci="' + i + '"><i style="background:' + c.hex + '"></i></button>'; }).join("");
    $("#color-name").textContent = p.colors[0].n;
    sw.addEventListener("click", function (e) {
      var b = e.target.closest("[data-ci]"); if (!b) return;
      ci = +b.getAttribute("data-ci");
      $$(".swatch", sw).forEach(function (s) { s.setAttribute("aria-checked", s === b ? "true" : "false"); });
      $("#color-name").textContent = p.colors[ci].n;
      drawGallery(false); current(0);
    });

    var qOut = $("#qty-out");
    $("#qty").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      qty = Math.max(1, Math.min(9, qty + (b.hasAttribute("data-plus") ? 1 : -1))); qOut.textContent = qty;
    });
    $$("[data-atc]").forEach(function (b) {
      b.addEventListener("click", function () { addToCart(p.id, ci, qty); toast(p.name + " · " + p.colors[ci].n + " added"); setTimeout(function () { open(cart); }, 250); });
    });
    $("#p-wish").setAttribute("data-wish", p.id);

    // Pincode → delivery estimate
    $("#pin-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var v = $("#pin").value.trim(), out = $("#pin-out");
      if (!/^[1-9][0-9]{5}$/.test(v)) { out.innerHTML = '<span class="err">Please enter a valid 6-digit pincode.</span>'; return; }
      var metro = ["11", "40", "56", "60", "70", "50", "41", "38"].indexOf(v.slice(0, 2)) > -1;
      var d1 = new Date(), d2 = new Date(), add = metro ? 2 : 4;
      function bump(d, n) { while (n > 0) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0) n--; } return d; }
      bump(d1, add); bump(d2, add + 2);
      var f = function (d) { return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }); };
      out.innerHTML = "Arrives <b>" + f(d1) + " – " + f(d2) + "</b> to " + v + ". COD available" + (metro ? " · express city delivery" : "") + ".";
      store("veda-pin", v);
    });
    var savedPin = store("veda-pin"); if (savedPin) { $("#pin").value = savedPin; }

    // Dimensions + what fits
    var d = p.dims;
    $("#dim-h").textContent = d[0] + " cm"; $("#dim-w").textContent = d[1] + " cm"; $("#dim-d").textContent = d[2] + " cm";
    $("#dl-h").textContent = d[0]; $("#dl-w").textContent = d[1]; $("#dl-d").textContent = d[2];
    $$(".fit[data-fit]").forEach(function (f) { var ok = p.fits.indexOf(f.getAttribute("data-fit")) > -1; f.classList.toggle("no", !ok); $("small", f).textContent = ok ? "Fits" : "Too snug"; });
    var lap = $(".fit[data-fit=laptop]"); if (lap && p.fits.indexOf("laptop") < 0) lap.hidden = true;

    // Related
    var rel = P.filter(function (x) { return x.id !== p.id; }).sort(function (a, b) { return (b.cat === p.cat) - (a.cat === p.cat); }).slice(0, 4);
    $("#related").innerHTML = rel.map(function (x) { return card(x, { sizes: "(min-width:1024px) 24vw, (min-width:600px) 31vw, 46vw" }); }).join("");
  }

  /* ---------- Init ---------- */
  renderCart(); syncWish(); watchReveal(document);
})();
