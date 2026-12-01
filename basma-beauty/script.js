/* ==========================================================
   BASMA Beauty — CRO concept
   Shared JS: catalog, side cart, shade matcher, CRO notes,
   product page, review-page calculator.
   ========================================================== */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var BASE = document.body.getAttribute("data-base") || "";
  var IMG = BASE + "images/";
  var FREE_SHIP = 60;
  var SHIP_COST = 8;

  /* ---------- Real shade data (from basmabeauty.com) ---------- */
  var SHADE_RAW = [
    ["040", "#fce9de", "Fair with neutral undertones"], ["039", "#fce5d9", "Fair with cool pink undertones"],
    ["038", "#fbe2cb", "Fair with warm-neutral undertones"], ["037", "#f4d4b2", "Fair with warm yellow undertones"],
    ["036", "#fbe3c7", "Fair with warm undertones"], ["035", "#eed4b9", "Light with neutral-olive undertones"],
    ["034", "#e2bba0", "Light-medium with warm undertones"], ["033", "#c39975", "Light with cool undertones"],
    ["032", "#c39975", "Light with warm yellow undertones"], ["031", "#ce9b77", "Light with warm undertones"],
    ["030", "#fff1dd", "Light-medium with cool-neutral undertones"], ["029", "#ffebd3", "Light-medium with warm-neutral undertones"],
    ["028", "#ffe5ca", "Light-medium with warm undertones"], ["027", "#ffdfc0", "Light-medium with neutral-yellow undertones"],
    ["026", "#ffd8b7", "Light-medium with warm undertones"], ["025", "#fcd2ae", "Medium with warm peach undertones"],
    ["024", "#facba5", "Medium with very neutral undertones"], ["023", "#f7c49d", "Medium with cool undertones"],
    ["022", "#f3bd94", "Medium with neutral peach undertones"], ["021", "#f0b78c", "Medium with warm-olive undertones"],
    ["020", "#ebb185", "Medium-tan with warm golden undertones"], ["019", "#e7aa7c", "Medium-tan with warm undertones"],
    ["018", "#e2a374", "Medium-tan with cool peach undertones"], ["017", "#dd9d6d", "Medium-tan with warm golden undertones"],
    ["016", "#d79565", "Medium-tan with cool undertones"], ["015", "#cf8c5d", "Tan with warm-neutral undertones"],
    ["014", "#c98759", "Tan with neutral undertones"], ["013", "#c17d53", "Tan with warm undertones"],
    ["012", "#b7744b", "Tan with cool-peach undertones"], ["011", "#ae6c43", "Tan with warm undertones"],
    ["010", "#a5663d", "Deep with very warm undertones"], ["009", "#9a5d35", "Deep with warm golden undertones"],
    ["008", "#915730", "Deep with warm undertones"], ["007", "#89512c", "Deep with warm-neutral undertones"],
    ["006", "#7f4a28", "Deep with cool-red undertones"], ["005", "#7b4623", "Deep with neutral undertones"],
    ["004", "#744122", "Rich with cool-red undertones"], ["003", "#6d3b1e", "Rich with warm undertones"],
    ["002", "#6c3c1f", "Rich with cool undertones"], ["001", "#5d3417", "Rich with neutral undertones"],
    ["0.5", "#372825", "Rich with neutral undertones"], ["000", "#221812", "Rich with neutral undertones"]
  ];
  var SOLD_OUT = { "018": 1, "012": 1, "008": 1, "006": 1, "003": 1, "001": 1 };
  var SHADES = SHADE_RAW.map(function (s) {
    return { code: s[0], hex: s[1], desc: s[2], depth: s[2].split(" with ")[0], out: !!SOLD_OUT[s[0]] };
  });
  var DEPTHS = ["Fair", "Light", "Light-medium", "Medium", "Medium-tan", "Tan", "Deep", "Rich"];

  function shadeImg(code) { return IMG + "fs-" + code + ".webp"; }
  function findShade(code) { for (var i = 0; i < SHADES.length; i++) if (SHADES[i].code === code) return SHADES[i]; return null; }

  /* ---------- Catalog ---------- */
  var P = {
    foundation: { name: "The Foundation Stick", price: 40, img: function (v) { return shadeImg(v || "022"); }, rating: "4.8", reviews: 2312,
      variants: SHADES.map(function (s) { return { v: s.code, hex: s.hex, out: s.out, label: s.code }; }), url: BASE + "product/" },
    blush: { name: "The Cream Blush", price: 28, rating: "4.8", reviews: 603, img: function (v) { return IMG + "blush-" + slug(v || "Bubble Gum Pink") + ".webp"; },
      variants: [["Bubble Gum Pink", "#ff8ebb"], ["Mauve", "#ab5f66"], ["Pink Yet Coral", "#f45a66"], ["Peach", "#ef5b4f"], ["Fuchsia", "#f5166f"], ["Cherry Red", "#c90017"], ["Burnt Orange", "#e13b16"]].map(vv) },
    liner: { name: "The Lip Lock Liner", price: 22, rating: "4.9", reviews: 20, img: function (v) { return IMG + "liner-" + slug(v || "Shade 01") + ".webp"; },
      variants: [["Shade 01", "#b56a62"], ["Shade 02", "#a4514b"], ["Shade 03", "#8c4a40"], ["Shade 04", "#6c3a33"]].map(vv) },
    lipstick: { name: "The Ultra-Hydrating Liquid Lipstick", short: "Liquid Lipstick", price: 26, rating: "4.8", reviews: 485, img: function (v) { return IMG + "lip-" + slug(v || "Nude") + ".webp"; },
      variants: [["Nude", "#c98b7b"], ["Mauve", "#a8606a"], ["Raspberry", "#a3234a"], ["Brown", "#7a4434"]].map(vv) },
    bronzer: { name: "The Bronzer", price: 32, rating: "4.8", reviews: 0, img: function (v) { return IMG + "bronzer-" + slug(v || "Tan") + ".webp"; },
      variants: [["Light", "#c99674"], ["Tan", "#b37c59"], ["Medium", "#a06b4b"], ["Deep", "#7d4e35"]].map(vv) },
    brush: { name: "The Complexion Brush", price: 36, img: function () { return IMG + "p-brush.webp"; } },
    buff: { name: "The Sculpt + Buff Brush", price: 40, img: function () { return IMG + "p-sculpt-buff-brush.webp"; } },
    everyday: { name: "The Everyday Set", price: 75, compare: 88, img: function () { return IMG + "p-everyday-set.webp"; }, note: "Foundation Stick + Cream Blush + Lip Lock Liner" },
    fullface: { name: "The Full Face Set", price: 98, img: function () { return IMG + "p-full-face-set.webp"; } },
    everything: { name: "The Everything Set", price: 112, img: function () { return IMG + "p-everything-set.webp"; } },
    lipset: { name: "The Lip Set", price: 40, img: function () { return IMG + "p-lip-set.webp"; } },
    mini: { name: "The Cream Blush Mini – Cherry Red", price: 15, img: function () { return IMG + "p-mini-blush-cherry-red.webp"; } }
  };
  function vv(a) { return { v: a[0], hex: a[1], label: a[0] }; }
  function slug(s) { return String(s).toLowerCase().replace(/\s+/g, "-"); }
  function money(n) { return "$" + (Math.round(n * 100) / 100).toFixed(n % 1 ? 2 : 0); }
  function money2(n) { return "$" + n.toFixed(2); }
  function hexOf(id, v) { var p = P[id]; if (!p || !p.variants) return null; for (var i = 0; i < p.variants.length; i++) if (p.variants[i].v === v) return p.variants[i].hex; return null; }

  /* ---------- Complements (what pairs with what) ---------- */
  var PAIRS = {
    foundation: ["brush", "blush", "bronzer", "liner"],
    blush: ["liner", "foundation", "lipstick", "bronzer"],
    liner: ["lipstick", "blush", "foundation"],
    lipstick: ["liner", "blush", "foundation"],
    bronzer: ["buff", "blush", "foundation"],
    brush: ["foundation", "blush"],
    buff: ["bronzer", "foundation"],
    everyday: ["brush", "bronzer", "lipstick"],
    fullface: ["brush", "lipstick"],
    everything: ["lipstick"],
    lipset: ["blush", "foundation"]
  };

  /* ---------- Delivery estimate (3–6 business days, US) ---------- */
  function addBiz(d, n) { var x = new Date(d); while (n > 0) { x.setDate(x.getDate() + 1); var w = x.getDay(); if (w !== 0 && w !== 6) n--; } return x; }
  function fmt(d) { return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }); }
  function eta() { var now = new Date(); return fmt(addBiz(now, 3)) + " – " + fmt(addBiz(now, 6)); }
  function cutoff() {
    var now = new Date(); var c = new Date(now); c.setHours(14, 0, 0, 0);
    if (now > c || now.getDay() === 0 || now.getDay() === 6) return null;
    var m = Math.round((c - now) / 60000); return Math.floor(m / 60) + "h " + (m % 60) + "m";
  }
  document.querySelectorAll("[data-eta]").forEach(function (el) { el.textContent = eta(); });
  document.querySelectorAll("[data-cutoff]").forEach(function (el) {
    var c = cutoff(); el.textContent = c ? "Order in the next " + c + " and it ships today." : "Orders placed now ship next business day.";
  });

  /* ---------- Storage (per-viewer convenience only) ---------- */
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ==========================================================
     CART
     ========================================================== */
  var cart = store.get("basma-cart", []);
  var cartEl = document.querySelector(".cart");
  function saveCart() { store.set("basma-cart", cart); }
  function count() { return cart.reduce(function (a, l) { return a + l.qty; }, 0); }
  function subtotal() { return cart.reduce(function (a, l) { return a + P[l.id].price * l.qty; }, 0); }

  function addToCart(id, v, qty, opts) {
    qty = qty || 1; var key = id + "|" + (v || "");
    var ex = cart.filter(function (l) { return l.key === key; })[0];
    if (ex) ex.qty += qty; else cart.push({ key: key, id: id, v: v || "", qty: qty });
    saveCart(); renderCart();
    var c = document.querySelectorAll(".cart-count");
    c.forEach(function (el) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); });
    if (!opts || !opts.silent) openCart();
  }
  window.basmaAdd = addToCart;

  function openCart() { if (!cartEl) return; cartEl.classList.add("open"); cartEl.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; var x = cartEl.querySelector(".cart__x"); if (x) setTimeout(function () { x.focus(); }, 300); }
  function closeCart() { if (!cartEl) return; cartEl.classList.remove("open"); cartEl.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; }

  function upsellCandidates(gap) {
    var inCart = {}; cart.forEach(function (l) { inCart[l.id] = 1; });
    var order = [];
    cart.forEach(function (l) { (PAIRS[l.id] || []).forEach(function (p) { if (order.indexOf(p) < 0) order.push(p); }); });
    ["liner", "blush", "lipstick", "brush", "bronzer", "foundation"].forEach(function (p) { if (order.indexOf(p) < 0) order.push(p); });
    order = order.filter(function (p) { return !inCart[p] && !(inCart.everyday && (p === "foundation" || p === "blush" || p === "liner")); });
    if (gap > 0) {
      // the item that closes the free-shipping gap for the least money goes first
      var closers = order.filter(function (p) { return P[p].price >= gap; }).sort(function (a, b) { return P[a].price - P[b].price; });
      if (closers.length) { order.splice(order.indexOf(closers[0]), 1); order.unshift(closers[0]); }
    }
    return order.slice(0, 4);
  }

  function lineHTML(l) {
    var p = P[l.id], hex = hexOf(l.id, l.v);
    return '<div class="line" data-key="' + l.key + '">' +
      '<img src="' + p.img(l.v) + '" alt="" width="84" height="84" loading="lazy">' +
      '<div><div class="line__t">' + p.name + '</div>' +
      (l.v ? '<div class="line__v">' + (hex ? '<i style="background:' + hex + '"></i>' : "") + "Shade " + l.v.replace("Shade ", "") + (l.id === "foundation" && findShade(l.v) ? " · " + findShade(l.v).desc.split(" with ")[0] : "") + "</div>" : (p.note ? '<div class="line__v">' + p.note + "</div>" : "")) +
      '<div class="line__ctrl"><div class="mini-qty"><button type="button" data-q="-1" aria-label="Decrease">−</button><span>' + l.qty + '</span><button type="button" data-q="1" aria-label="Increase">+</button></div><button type="button" class="line__rm">Remove</button></div></div>' +
      '<div class="line__p">' + money(p.price * l.qty) + (p.compare ? "<s>" + money(p.compare * l.qty) + "</s>" : "") + "</div></div>";
  }

  function renderCart() {
    document.querySelectorAll(".cart-count").forEach(function (el) { var n = count(); el.textContent = n; el.classList.toggle("has", n > 0); });
    if (!cartEl) return;
    var body = cartEl.querySelector(".cart__body"), foot = cartEl.querySelector(".cart__foot");
    var n = count(), sub = subtotal(), gap = Math.max(0, FREE_SHIP - sub);
    cartEl.querySelector(".cart__n").textContent = n;
    var ship = cartEl.querySelector(".cart__ship");
    if (!n) {
      ship.style.display = "none"; foot.style.display = "none";
      body.innerHTML = '<div class="cart__empty"><h4>Your bag is empty</h4><p class="muted">Start with the product 2,312 reviewers rate 4.8★.</p></div>' + upsellHTML(["foundation", "blush", "liner", "everyday"], 0, "Best sellers");
      bindUpsell(body); return;
    }
    ship.style.display = ""; foot.style.display = "";
    ship.querySelector("p").innerHTML = gap > 0 ? "You’re <b>" + money(gap) + "</b> away from <b>free US shipping</b>" : "🎉 You’ve unlocked <b>free US shipping</b>";
    ship.querySelector(".meter i").style.width = Math.min(100, (sub / FREE_SHIP) * 100) + "%";

    var html = cart.map(lineHTML).join("");
    html += '<div class="line line--gift"><img src="' + P.mini.img() + '" alt="" width="84" height="84" loading="lazy"><div><div class="line__t">' + P.mini.name + '</div><div class="line__v">Free gift with every order</div></div><div class="line__p">FREE<s>$15</s></div></div>';

    var has = {}; cart.forEach(function (l) { has[l.id] = l; });
    if (has.foundation && has.blush && !has.everyday) {
      html += '<div class="cart__swap"><img src="' + P.everyday.img() + '" alt="" loading="lazy"><div><b>Make it The Everyday Set</b><p>Foundation + Cream Blush + Lip Lock Liner for $75 ($88 value). You’d get the liner too.</p><button type="button" data-swap>Upgrade for ' + money(Math.max(0, 75 - (P.foundation.price + P.blush.price))) + " more</button></div></div>";
    }
    html += upsellHTML(upsellCandidates(gap), gap, gap > 0 ? "Complete your routine" : "Pairs well with your bag");
    body.innerHTML = html;

    foot.querySelector("[data-sub]").textContent = money2(sub);
    var sh = foot.querySelector("[data-ship]");
    if (gap > 0) { sh.textContent = money2(SHIP_COST); sh.className = ""; } else { sh.textContent = "FREE"; sh.className = "free"; }
    foot.querySelector("[data-total]").textContent = money2(sub + (gap > 0 ? SHIP_COST : 0));
    foot.querySelector("[data-checkout]").textContent = "Checkout · " + money2(sub + (gap > 0 ? SHIP_COST : 0));
    var ap = foot.querySelector("[data-afterpay]"); if (ap) ap.textContent = money2((sub + (gap > 0 ? SHIP_COST : 0)) / 4);

    body.querySelectorAll(".line[data-key]").forEach(function (row) {
      var key = row.getAttribute("data-key");
      row.querySelectorAll("[data-q]").forEach(function (b) {
        b.addEventListener("click", function () {
          var l = cart.filter(function (x) { return x.key === key; })[0]; if (!l) return;
          l.qty += +b.getAttribute("data-q"); if (l.qty < 1) cart = cart.filter(function (x) { return x !== l; });
          saveCart(); renderCart();
        });
      });
      row.querySelector(".line__rm").addEventListener("click", function () { cart = cart.filter(function (x) { return x.key !== key; }); saveCart(); renderCart(); });
    });
    var sw = body.querySelector("[data-swap]");
    if (sw) sw.addEventListener("click", function () {
      var f = has.foundation.v;
      cart = cart.filter(function (l) { return !((l.id === "foundation" && l.v === f) || l.id === "blush" && l === has.blush); });
      cart.push({ key: "everyday|" + f, id: "everyday", v: "", qty: 1 });
      saveCart(); renderCart(); toast("Swapped to The Everyday Set — you saved $13");
    });
    bindUpsell(body);
  }

  function upsellHTML(ids, gap, title) {
    if (!ids.length) return "";
    return '<div class="upsell"><h4>' + title + "</h4><p>" + (gap > 0 ? "Add one of these and shipping is on us." : "Picked to go with what’s in your bag.") + '</p><div class="upsell__rail">' +
      ids.map(function (id) {
        var p = P[id], fit = gap > 0 && p.price >= gap;
        var sel = p.variants ? '<select aria-label="Shade for ' + p.name + '">' + p.variants.filter(function (x) { return !x.out; }).map(function (x) { return "<option>" + x.v + "</option>"; }).join("") + "</select>" : "";
        if (id === "foundation") sel = '<select aria-label="Shade">' + SHADES.filter(function (s) { return !s.out; }).map(function (s) { return "<option" + (s.code === "022" ? " selected" : "") + ">" + s.code + "</option>"; }).join("") + "</select>";
        return '<div class="ucard" data-id="' + id + '"><img src="' + p.img() + '" alt="" width="72" height="72" loading="lazy"><div>' + (fit ? '<span class="ucard__fit">Unlocks free shipping</span>' : "") + "<b>" + (p.short || p.name) + "</b><small>" + money(p.price) + (p.reviews ? " · ★ " + p.rating : "") + '</small><div class="ucard__row">' + sel + '<button type="button">+ Add</button></div></div></div>';
      }).join("") + "</div></div>";
  }
  function bindUpsell(root) {
    root.querySelectorAll(".ucard").forEach(function (c) {
      c.querySelector("button").addEventListener("click", function () {
        var s = c.querySelector("select"); addToCart(c.getAttribute("data-id"), s ? s.value : "", 1, { silent: true });
        toast(P[c.getAttribute("data-id")].name + " added");
      });
    });
  }

  if (cartEl) {
    cartEl.querySelector(".cart__bg").addEventListener("click", closeCart);
    cartEl.querySelector(".cart__x").addEventListener("click", closeCart);
    var ct = cartEl.querySelector(".code-toggle");
    if (ct) ct.addEventListener("click", function () { cartEl.querySelector(".code-row").classList.toggle("open"); });
    var cr = cartEl.querySelector(".code-row button");
    if (cr) cr.addEventListener("click", function () { toast("Codes apply at checkout in the live store"); });
    cartEl.querySelectorAll("[data-checkout], .cart__express .xbtn").forEach(function (b) { b.addEventListener("click", function () { openModal("checkout-modal"); }); });
  }
  document.querySelectorAll("[data-open-cart]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); openCart(); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeCart(); closeModals(); closeMenu(); hidePop(); } });
  renderCart();

  /* ---------- Toast ---------- */
  var toastEl;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast"; toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add("show"); clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function () { toastEl.classList.remove("show"); }, 2400);
  }

  /* ---------- Modals ---------- */
  function openModal(id) { var m = document.getElementById(id); if (!m) return; m.classList.add("open"); m.setAttribute("aria-hidden", "false"); }
  function closeModals() { document.querySelectorAll(".modal.open").forEach(function (m) { m.classList.remove("open"); m.setAttribute("aria-hidden", "true"); }); }
  document.querySelectorAll(".modal").forEach(function (m) {
    m.querySelectorAll(".modal__bg, .modal__x, [data-close]").forEach(function (b) { b.addEventListener("click", closeModals); });
  });
  document.querySelectorAll("[data-modal]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); openModal(b.getAttribute("data-modal")); }); });

  /* ---------- Mobile menu ---------- */
  var mnav = document.querySelector(".mnav");
  function closeMenu() { if (mnav) mnav.classList.remove("open"); }
  document.querySelectorAll(".menu-btn").forEach(function (b) { b.addEventListener("click", function () { mnav.classList.add("open"); }); });
  if (mnav) mnav.querySelectorAll(".mnav__bg, .mnav__x, a").forEach(function (b) { b.addEventListener("click", closeMenu); });

  /* ---------- Reveal ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" }) : null;
  document.querySelectorAll(".reveal").forEach(function (el) { if (io) io.observe(el); else el.classList.add("in"); });

  /* ==========================================================
     QUICK-ADD PRODUCT CARDS
     ========================================================== */
  document.querySelectorAll(".pcard[data-id]").forEach(function (card) {
    var id = card.getAttribute("data-id"), p = P[id], chosen = card.getAttribute("data-default") || "";
    var lbl = card.querySelector(".pcard__shade"), img = card.querySelector(".pcard__media img:not(.alt)");
    card.querySelectorAll(".sw[data-v]").forEach(function (b) {
      b.addEventListener("click", function () {
        chosen = b.getAttribute("data-v");
        card.querySelectorAll(".sw[data-v]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        if (lbl) lbl.textContent = "Shade: " + chosen + (id === "foundation" ? " · " + findShade(chosen).desc : "");
        if (img) img.src = p.img(chosen);
      });
    });
    var qa = card.querySelector(".quick-add");
    if (qa) qa.addEventListener("click", function () { addToCart(id, chosen); });
  });
  document.querySelectorAll("[data-add]").forEach(function (b) {
    b.addEventListener("click", function () { addToCart(b.getAttribute("data-add"), b.getAttribute("data-v") || ""); });
  });

  /* ==========================================================
     SHADE MATCHER (3 questions → real BASMA shade)
     ========================================================== */
  function depthHex(d) { var g = SHADES.filter(function (s) { return s.depth === d; }); return g[Math.floor(g.length / 2)].hex; }
  function score(s, tone) {
    var t = s.desc.toLowerCase(), w = /warm|golden|yellow|olive|peach/.test(t), c = /cool|pink|red/.test(t), n = /neutral/.test(t);
    var sc = 0;
    if (tone === "warm") sc = (w ? 2 : 0) + (n ? 1 : 0) - (c ? 1 : 0);
    if (tone === "cool") sc = (c ? 2 : 0) + (n ? 1 : 0) - (w && !c ? 1 : 0);
    if (tone === "neutral") sc = (n ? 2 : 0) + (/very neutral/.test(t) ? 1 : 0) + ((w || c) && n ? 0.5 : 0);
    if (tone === "olive") sc = (/olive/.test(t) ? 3 : 0) + (n ? 1 : 0) + (w ? 0.5 : 0);
    if (tone === "warm" && /warm/.test(t)) sc += 1;
    if (tone === "cool" && /cool/.test(t)) sc += 1;
    return sc + (s.out ? -5 : 0);
  }
  function matchShades(depth, tone) {
    var g = SHADES.filter(function (s) { return s.depth === depth; });
    return g.slice().sort(function (a, b) { return score(b, tone) - score(a, tone); });
  }

  function buildQuiz(root) {
    var mode = root.getAttribute("data-quiz"); // "home" | "pdp"
    var st = { depth: null, veins: null, sun: null };
    root.innerHTML =
      '<div class="quiz__progress" aria-hidden="true"><i class="on"></i><i></i><i></i><i></i></div>' +
      '<div class="quiz__step active" data-s="1"><p class="small muted">Question 1 of 3</p><p class="quiz__q">Which looks closest to your skin in daylight?</p><div class="quiz__opts quiz__opts--4">' +
      DEPTHS.map(function (d) { return '<button type="button" class="qopt qopt--col" data-depth="' + d + '"><span class="dot" style="background:' + depthHex(d) + '"></span>' + d + "</button>"; }).join("") + "</div></div>" +
      '<div class="quiz__step" data-s="2"><p class="small muted">Question 2 of 3</p><p class="quiz__q">Look at the veins on your inner wrist. They look…</p><div class="quiz__opts">' +
      '<button type="button" class="qopt" data-veins="warm"><span class="dot" style="background:#5f8a5a"></span><span>Greenish<br><small>Usually warm</small></span></button>' +
      '<button type="button" class="qopt" data-veins="cool"><span class="dot" style="background:#5b5fa8"></span><span>Blue or purple<br><small>Usually cool</small></span></button>' +
      '<button type="button" class="qopt" data-veins="neutral"><span class="dot" style="background:linear-gradient(90deg,#5f8a5a 50%,#5b5fa8 50%)"></span><span>A mix / hard to tell<br><small>Usually neutral</small></span></button>' +
      '<button type="button" class="qopt" data-veins="olive"><span class="dot" style="background:#8a8a4e"></span><span>Skin looks a bit green-grey<br><small>Usually olive</small></span></button>' +
      '</div><button type="button" class="quiz__back" data-back="1">← Back</button></div>' +
      '<div class="quiz__step" data-s="3"><p class="small muted">Question 3 of 3</p><p class="quiz__q">Which looks better on you?</p><div class="quiz__opts">' +
      '<button type="button" class="qopt" data-sun="warm"><span class="dot" style="background:linear-gradient(135deg,#f6d77a,#b8892c)"></span>Gold jewelry</button>' +
      '<button type="button" class="qopt" data-sun="cool"><span class="dot" style="background:linear-gradient(135deg,#f2f2f2,#9aa0a6)"></span>Silver jewelry</button>' +
      '<button type="button" class="qopt" data-sun="neutral"><span class="dot" style="background:linear-gradient(135deg,#f6d77a 50%,#c8ccd0 50%)"></span>Both look good</button>' +
      '<button type="button" class="qopt" data-sun="skip"><span class="dot" style="background:#eee"></span>Not sure</button>' +
      '</div><button type="button" class="quiz__back" data-back="2">← Back</button></div>' +
      '<div class="quiz__step" data-s="4" aria-live="polite"></div>';

    var steps = root.querySelectorAll(".quiz__step"), bars = root.querySelectorAll(".quiz__progress i");
    function go(n) { steps.forEach(function (s) { s.classList.toggle("active", +s.getAttribute("data-s") === n); }); bars.forEach(function (b, i) { b.classList.toggle("on", i < n); }); }
    root.querySelectorAll("[data-depth]").forEach(function (b) { b.addEventListener("click", function () { st.depth = b.getAttribute("data-depth"); mark(b); setTimeout(function () { go(2); }, 180); }); });
    root.querySelectorAll("[data-veins]").forEach(function (b) { b.addEventListener("click", function () { st.veins = b.getAttribute("data-veins"); mark(b); setTimeout(function () { go(3); }, 180); }); });
    root.querySelectorAll("[data-sun]").forEach(function (b) { b.addEventListener("click", function () { st.sun = b.getAttribute("data-sun"); mark(b); setTimeout(result, 180); }); });
    root.querySelectorAll("[data-back]").forEach(function (b) { b.addEventListener("click", function () { go(+b.getAttribute("data-back")); }); });
    function mark(b) { b.parentNode.querySelectorAll(".qopt").forEach(function (x) { x.classList.toggle("sel", x === b); }); }

    function result() {
      var tone = st.veins;
      if (st.sun !== "skip" && st.sun !== st.veins && tone !== "olive") tone = st.sun === "neutral" || st.veins === "neutral" ? "neutral" : st.veins;
      var list = matchShades(st.depth, tone), best = list[0], alts = list.slice(1, 3);
      var box = root.querySelector('[data-s="4"]');
      box.innerHTML = '<p class="small muted">Your BASMA match</p>' +
        '<div class="result"><img src="' + shadeImg(best.code) + '" alt="Foundation Stick shade ' + best.code + '"><div><h4>Shade ' + best.code + "</h4><p>" + best.desc + '</p><div class="alts">Also try: ' +
        alts.map(function (a) { return '<button type="button" class="sw" style="background:' + a.hex + '" data-alt="' + a.code + '" title="' + a.code + " · " + a.desc + '" aria-label="Shade ' + a.code + '"></button><span>' + a.code + "</span>"; }).join("") + "</div></div></div>" +
        '<button type="button" class="btn btn--block btn--lg" data-take="' + best.code + '">' + (mode === "pdp" ? "Select shade " + best.code : "Add shade " + best.code + " to bag — $40") + ' <span class="arrow">→</span></button>' +
        '<div class="guarantee-inline"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg><span><b>Shade Match Guarantee™.</b> If it isn’t right, BASMA helps you land it — or refunds you.</span></div>' +
        '<button type="button" class="quiz__back" data-restart>↺ Start over</button>';
      go(4);
      var take = box.querySelector("[data-take]");
      function setTake(code) { take.setAttribute("data-take", code); take.innerHTML = (mode === "pdp" ? "Select shade " + code : "Add shade " + code + " to bag — $40") + ' <span class="arrow">→</span>'; box.querySelector(".result img").src = shadeImg(code); box.querySelector(".result h4").textContent = "Shade " + code; box.querySelector(".result p").textContent = findShade(code).desc; }
      box.querySelectorAll("[data-alt]").forEach(function (b) { b.addEventListener("click", function () { setTake(b.getAttribute("data-alt")); }); });
      take.addEventListener("click", function () {
        var code = take.getAttribute("data-take");
        if (mode === "pdp" && window.basmaSelectShade) { window.basmaSelectShade(code, true); closeModals(); toast("Shade " + code + " selected"); }
        else addToCart("foundation", code);
      });
      box.querySelector("[data-restart]").addEventListener("click", function () { root.querySelectorAll(".qopt").forEach(function (x) { x.classList.remove("sel"); }); go(1); });
    }
  }
  document.querySelectorAll("[data-quiz]").forEach(buildQuiz);

  /* ---------- Before / after ---------- */
  document.querySelectorAll(".ba").forEach(function (ba) {
    var r = ba.querySelector("input"), after = ba.querySelector(".ba__after"), h = ba.querySelector(".ba__handle");
    function set(v) { after.style.clipPath = "inset(0 0 0 " + v + "%)"; h.style.left = v + "%"; }
    r.addEventListener("input", function () { set(r.value); }); set(r.value);
  });

  /* ---------- Sticky mobile CTA (home) ---------- */
  var mcta = document.querySelector(".mcta"), heroEl = document.querySelector(".hero");
  if (mcta && heroEl && "IntersectionObserver" in window) {
    var vis = { hero: true, finder: false };
    var finderEl = document.getElementById("finder");
    function upd() { mcta.classList.toggle("show", !vis.hero && !vis.finder); }
    new IntersectionObserver(function (es) { vis.hero = es[0].isIntersecting; upd(); }).observe(heroEl);
    if (finderEl) new IntersectionObserver(function (es) { vis.finder = es[0].isIntersecting; upd(); }, { threshold: 0.15 }).observe(finderEl);
  }

  /* ==========================================================
     PRODUCT PAGE
     ========================================================== */
  var pdp = document.querySelector("[data-pdp]");
  if (pdp) (function () {
    var cur = findShade("022"), filter = "All";
    var grid = pdp.querySelector(".shade-grid"), chips = pdp.querySelector(".depth-chips");
    var selDot = pdp.querySelector(".big-dot"), selCode = pdp.querySelector("[data-sel-code]"), selDesc = pdp.querySelector("[data-sel-desc]");
    var atc = pdp.querySelector("[data-atc]"), qtyIn = pdp.querySelector(".qty input"), addon = pdp.querySelector("#addon-brush");
    var track = document.querySelector(".gallery__track"), slides = track ? track.children : [], idx = 0;
    var thumbs = document.querySelectorAll(".gallery__thumbs button"), dots = document.querySelectorAll(".gallery__dots i");
    var sb = document.querySelector(".stickybar");

    chips.innerHTML = ["All"].concat(DEPTHS).map(function (d) { return '<button type="button" aria-pressed="' + (d === "All") + '">' + d + "</button>"; }).join("");
    grid.innerHTML = SHADES.map(function (s) { return '<button type="button" class="shade' + (s.out ? " out" : "") + '" style="background:' + s.hex + '" data-code="' + s.code + '" aria-pressed="false" aria-label="Shade ' + s.code + ", " + s.desc + (s.out ? ", sold out" : "") + '" title="' + s.code + " · " + s.desc + (s.out ? " (sold out)" : "") + '"></button>'; }).join("");

    chips.querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function () {
        filter = b.textContent; chips.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
        grid.querySelectorAll(".shade").forEach(function (s) { var d = findShade(s.getAttribute("data-code")).depth; s.hidden = !(filter === "All" || d === filter); });
      });
    });
    grid.querySelectorAll(".shade").forEach(function (b) {
      b.addEventListener("click", function () { select(b.getAttribute("data-code")); });
      b.addEventListener("mouseenter", function () { var s = findShade(b.getAttribute("data-code")); pdp.querySelector(".shade-tip").textContent = s.code + " · " + s.desc + (s.out ? " — sold out" : ""); });
      b.addEventListener("mouseleave", function () { pdp.querySelector(".shade-tip").textContent = "Hover or tap a shade to see its undertone."; });
    });

    function select(code, scroll) {
      cur = findShade(code);
      grid.querySelectorAll(".shade").forEach(function (x) { x.setAttribute("aria-pressed", x.getAttribute("data-code") === code); });
      selDot.style.background = cur.hex; selCode.textContent = "Shade " + cur.code; selDesc.textContent = cur.desc;
      if (slides[0]) slides[0].querySelector("img").src = shadeImg(code);
      if (thumbs[0]) thumbs[0].querySelector("img").src = shadeImg(code);
      update(); goSlide(0);
      if (sb) { sb.querySelector("[data-sb-dot]").style.background = cur.hex; sb.querySelector("[data-sb-shade]").textContent = "Shade " + cur.code; sb.querySelector("img").src = shadeImg(code); }
      if (scroll) pdp.querySelector(".shade-box").scrollIntoView({ behavior: "smooth", block: "center" });
    }
    window.basmaSelectShade = select;
    function total() { return (P.foundation.price * (+qtyIn.value || 1)) + (addon && addon.checked ? P.brush.price : 0); }
    function update() {
      var t = total();
      if (cur.out) { atc.innerHTML = "Notify me when " + cur.code + " is back"; atc.classList.add("btn--ink"); }
      else { atc.innerHTML = "Add to bag · " + money(t) + ' <span class="arrow">→</span>'; atc.classList.remove("btn--ink"); }
      pdp.querySelector("[data-ap]").textContent = money2(t / 4);
      var gap = FREE_SHIP - t;
      pdp.querySelector("[data-ship-msg]").innerHTML = gap > 0 ? "<b>$8 flat US shipping</b>, or <b>free over $60</b> — add " + money(gap) + " more to unlock it." : "<b>Free US shipping</b> on this order.";
      if (sb) { var sbb = sb.querySelector("button"); sbb.textContent = cur.out ? "Notify me" : "Add · " + money(t); }
    }
    pdp.querySelectorAll(".qty button").forEach(function (b) { b.addEventListener("click", function () { qtyIn.value = Math.max(1, Math.min(9, (+qtyIn.value || 1) + +b.getAttribute("data-d"))); update(); }); });
    qtyIn.addEventListener("change", function () { qtyIn.value = Math.max(1, Math.min(9, +qtyIn.value || 1)); update(); });
    if (addon) addon.addEventListener("change", update);
    function doAdd() {
      if (cur.out) { toast("We’ll email you when shade " + cur.code + " is back"); return; }
      addToCart("foundation", cur.code, +qtyIn.value || 1, { silent: true });
      if (addon && addon.checked) addToCart("brush", "", 1, { silent: true });
      openCart();
    }
    atc.addEventListener("click", doAdd);
    pdp.querySelectorAll(".express .xbtn").forEach(function (b) { b.addEventListener("click", function () { openModal("checkout-modal"); }); });
    if (sb) sb.querySelector("button").addEventListener("click", doAdd);

    /* gallery */
    function goSlide(i) {
      if (!track) return; idx = (i + slides.length) % slides.length; track.style.transform = "translateX(" + (-idx * 100) + "%)";
      thumbs.forEach(function (t, k) { t.setAttribute("aria-current", k === idx); }); dots.forEach(function (d, k) { d.classList.toggle("on", k === idx); });
    }
    thumbs.forEach(function (t, k) { t.addEventListener("click", function () { goSlide(k); }); });
    document.querySelectorAll("[data-gal]").forEach(function (b) { b.addEventListener("click", function () { goSlide(idx + +b.getAttribute("data-gal")); }); });
    if (track) {
      var x0 = null, y0 = null;
      track.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
      track.addEventListener("touchend", function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) goSlide(idx + (dx < 0 ? 1 : -1)); x0 = null; }, { passive: true });
    }
    /* sticky add-to-bag when the main button is off screen */
    if (sb && "IntersectionObserver" in window) {
      var seen = false;
      new IntersectionObserver(function (es) { if (es[0].isIntersecting) seen = true; sb.classList.toggle("show", seen && !es[0].isIntersecting && es[0].boundingClientRect.top < 0); }).observe(atc);
    }
    /* review filters */
    var rvb = document.querySelectorAll(".rv-filters button");
    rvb.forEach(function (b) {
      b.addEventListener("click", function () {
        var f = b.getAttribute("data-f"); rvb.forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
        document.querySelectorAll(".rv-list .rv").forEach(function (r) { r.hidden = !(f === "all" || (r.getAttribute("data-tags") || "").indexOf(f) > -1); });
      });
    });
    document.querySelectorAll("[data-pick-shade]").forEach(function (b) { b.addEventListener("click", function () { select(b.getAttribute("data-pick-shade"), true); }); });
    select("022");
  })();

  /* ==========================================================
     CRO NOTES LAYER — numbered pins explaining each decision
     ========================================================== */
  var notes = document.querySelectorAll("[data-cro]"), pop, popFor = null;
  function hidePop() { if (pop) pop.classList.remove("show"); popFor = null; }
  if (notes.length) {
    var tg = document.querySelector(".cro-toggle");
    notes.forEach(function (el, i) {
      var pin = document.createElement("button"); pin.type = "button"; pin.className = "cro-pin"; pin.textContent = i + 1;
      pin.setAttribute("aria-label", "Why this is here: " + el.getAttribute("data-cro-title"));
      if (getComputedStyle(el).position === "static") el.style.position = "relative";
      el.appendChild(pin);
      pin.addEventListener("click", function (e) {
        e.stopPropagation(); e.preventDefault();
        if (!pop) { pop = document.createElement("div"); pop.className = "cro-pop"; pop.setAttribute("role", "dialog"); document.body.appendChild(pop); }
        if (popFor === pin) { hidePop(); return; }
        popFor = pin;
        pop.innerHTML = '<button type="button" aria-label="Close">×</button><small>Design note ' + (i + 1) + "</small><h5>" + el.getAttribute("data-cro-title") + "</h5><p>" + el.getAttribute("data-cro") + "</p>" + (el.getAttribute("data-cro-fix") ? '<div class="fixes">Fixes: ' + el.getAttribute("data-cro-fix") + "</div>" : "");
        pop.querySelector("button").addEventListener("click", hidePop);
        var r = pin.getBoundingClientRect(), w = Math.min(340, window.innerWidth - 32);
        var left = Math.max(16, Math.min(window.innerWidth - w - 16, r.left + r.width / 2 - w / 2));
        pop.style.left = left + "px"; pop.style.top = "0px"; pop.classList.add("show");
        var h = pop.offsetHeight, top = r.bottom + 10; if (top + h > window.innerHeight - 10) top = Math.max(10, r.top - h - 10);
        pop.style.top = top + "px";
      });
    });
    document.addEventListener("click", function (e) { if (pop && !pop.contains(e.target)) hidePop(); });
    window.addEventListener("scroll", hidePop, { passive: true });
    var on = store.get("basma-cro", true);
    function setOn(v) { document.documentElement.classList.toggle("cro-on", v); if (tg) tg.setAttribute("aria-pressed", v); store.set("basma-cro", v); if (!v) hidePop(); }
    setOn(new URLSearchParams(location.search).get("notes") === "off" ? false : on);
    if (tg) tg.addEventListener("click", function () { setOn(!document.documentElement.classList.contains("cro-on")); });
  }

  /* ==========================================================
     REVIEW PAGE — funnel + what-if calculator
     ========================================================== */
  var calc = document.querySelector("[data-calc]");
  if (calc) (function () {
    var f = function (n) { return calc.querySelector('[name="' + n + '"]'); };
    var ATC = 0.0803, C2C_NOW = 0.5895, CO_NOW = 0.4788;
    function run() {
      var s = +f("sessions").value || 0, aov = +f("aov").value || 0, c2c = +f("c2c").value / 100, co = +f("co").value / 100;
      calc.querySelector('[for="c2c"] output').textContent = (c2c * 100).toFixed(0) + "%";
      calc.querySelector('[for="co"] output').textContent = (co * 100).toFixed(0) + "%";
      var now = s * ATC * (1 - C2C_NOW) * (1 - CO_NOW), next = s * ATC * (1 - c2c) * (1 - co);
      var lift = now ? (next / now - 1) * 100 : 0;
      calc.querySelector("[data-o-lift]").textContent = (lift >= 0 ? "+" : "") + lift.toFixed(0) + "%";
      calc.querySelector("[data-o-now]").textContent = Math.round(now).toLocaleString("en-US");
      calc.querySelector("[data-o-next]").textContent = Math.round(next).toLocaleString("en-US");
      calc.querySelector("[data-o-extra]").textContent = "+" + Math.round(next - now).toLocaleString("en-US");
      calc.querySelector("[data-o-rev]").textContent = "+$" + Math.round((next - now) * aov).toLocaleString("en-US");
      calc.querySelector("[data-o-cr]").textContent = ((now / s) * 100 || 0).toFixed(2) + "% → " + ((next / s) * 100 || 0).toFixed(2) + "%";
    }
    calc.querySelectorAll("input").forEach(function (i) { i.addEventListener("input", run); }); run();
  })();

  /* funnel bars animate in */
  var fn = document.querySelector(".funnel");
  if (fn && "IntersectionObserver" in window) {
    var bars = fn.querySelectorAll(".fstep__bar i");
    bars.forEach(function (b) { b.style.transform = "scaleX(0)"; b.style.transition = "transform 1.4s cubic-bezier(.22,1,.36,1)"; });
    new IntersectionObserver(function (es, o) {
      if (!es[0].isIntersecting) return; o.disconnect();
      bars.forEach(function (b, i) { setTimeout(function () { b.style.transform = "scaleX(1)"; }, 200 + i * 220); });
    }, { threshold: 0.3 }).observe(fn);
  }
  /* count-up numbers */
  document.querySelectorAll("[data-count]").forEach(function (el) {
    var end = parseFloat(el.getAttribute("data-count")), dec = (el.getAttribute("data-count").split(".")[1] || "").length, suf = el.getAttribute("data-suffix") || "", pre = el.getAttribute("data-prefix") || "";
    function play() { var t0 = performance.now(); (function tick(t) { var k = Math.min(1, (t - t0) / 1300), e = 1 - Math.pow(1 - k, 3); el.textContent = pre + (end * e).toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + suf; if (k < 1) requestAnimationFrame(tick); })(t0); }
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { o.disconnect(); play(); } }, { threshold: 0.5 }).observe(el); else el.textContent = pre + end + suf;
  });
})();
