/* =====================================================================
   BASMA — "Shade Atelier" CRO concept · v2
   Catalog, shade spectrum, premium side cart, matcher, product page,
   motion (GSAP + Lenis), design notes, review calculator.
   ===================================================================== */
(function () {
  "use strict";
  var root = document.documentElement;
  var BASE = document.body.getAttribute("data-base") || "";
  var IMG = BASE + "images/";
  var CUT = IMG + "cut/";
  var FREE_SHIP = 60, SHIP = 8;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasGsap = !!(window.gsap && window.ScrollTrigger) && !reduce;
  if (hasGsap) { root.classList.add("js-motion"); gsap.registerPlugin(ScrollTrigger); }

  /* ---------- data (from basmabeauty.com) ---------- */
  var RAW = [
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
  var OUT = { "018": 1, "012": 1, "008": 1, "006": 1, "003": 1, "001": 1 };
  var SH = RAW.map(function (s) { return { code: s[0], hex: s[1], desc: s[2], depth: s[2].split(" with ")[0], out: !!OUT[s[0]] }; });
  // spectrum order: light → deep by luminance so the ribbon reads as a gradient
  function lum(h) { var r = parseInt(h.substr(1, 2), 16), g = parseInt(h.substr(3, 2), 16), b = parseInt(h.substr(5, 2), 16); return 0.299 * r + 0.587 * g + 0.114 * b; }
  var SPEC = SH.slice().sort(function (a, b) { return lum(b.hex) - lum(a.hex); });
  var DEPTHS = ["Fair", "Light", "Light-medium", "Medium", "Medium-tan", "Tan", "Deep", "Rich"];
  function shade(c) { for (var i = 0; i < SH.length; i++) if (SH[i].code === c) return SH[i]; return null; }
  function stickImg(c) { return CUT + "fs-" + c + ".webp"; }
  function mix(hex, w) { var r = parseInt(hex.substr(1, 2), 16), g = parseInt(hex.substr(3, 2), 16), b = parseInt(hex.substr(5, 2), 16); r = Math.round(r + (255 - r) * w); g = Math.round(g + (255 - g) * w); b = Math.round(b + (255 - b) * w); return "rgb(" + r + "," + g + "," + b + ")"; }
  function slug(s) { return String(s).toLowerCase().replace(/\s+/g, "-"); }
  function vv(a) { return { v: a[0], hex: a[1] }; }

  var P = {
    foundation: { name: "The Foundation Stick", short: "Foundation Stick", price: 40, rating: "4.8", tint: "#fbe6d6", img: function (v) { return stickImg(v || "022"); }, variants: SH.map(function (s) { return { v: s.code, hex: s.hex, out: s.out }; }) },
    blush: { name: "The Cream Blush", short: "Cream Blush", price: 28, rating: "4.8", tint: "#ffe1e6", img: function (v) { return CUT + "blush-" + slug(v || "Pink Yet Coral") + ".webp"; }, variants: [["Bubble Gum Pink", "#ff8ebb"], ["Mauve", "#ab5f66"], ["Pink Yet Coral", "#f45a66"], ["Peach", "#ef5b4f"], ["Fuchsia", "#f5166f"], ["Cherry Red", "#c90017"], ["Burnt Orange", "#e13b16"]].map(vv) },
    liner: { name: "The Lip Lock Liner", short: "Lip Lock Liner", price: 22, rating: "4.9", tint: "#f6e2dc", img: function (v) { return CUT + "liner-" + slug(v || "Shade 01") + ".webp"; }, variants: [["Shade 01", "#b56a62"], ["Shade 02", "#a4514b"], ["Shade 03", "#8c4a40"], ["Shade 04", "#6c3a33"]].map(vv) },
    lipstick: { name: "The Ultra-Hydrating Liquid Lipstick", short: "Liquid Lipstick", price: 26, rating: "4.8", tint: "#f3e0e3", img: function (v) { return CUT + "lip-" + slug(v || "Nude") + ".webp"; }, variants: [["Nude", "#c98b7b"], ["Mauve", "#a8606a"], ["Raspberry", "#a3234a"], ["Brown", "#7a4434"]].map(vv) },
    bronzer: { name: "The Bronzer", short: "Bronzer", price: 32, tint: "#f1dfcf", img: function (v) { return CUT + "bronzer-" + slug(v || "Tan") + ".webp"; }, variants: [["Light", "#c99674"], ["Tan", "#b37c59"], ["Medium", "#a06b4b"], ["Deep", "#7d4e35"]].map(vv) },
    brush: { name: "The Complexion Brush", short: "Complexion Brush", price: 36, tint: "#efe5db", img: function () { return CUT + "p-brush.webp"; } },
    buff: { name: "The Sculpt + Buff Brush", short: "Sculpt + Buff Brush", price: 40, tint: "#efe5db", img: function () { return CUT + "p-sculpt-buff-brush.webp"; } },
    everyday: { name: "The Everyday Set", short: "Everyday Set", price: 75, compare: 88, tint: "#ffd3ea", note: "Foundation + Cream Blush + Liner", img: function () { return CUT + "p-everyday-set.webp"; } },
    fullface: { name: "The Full Face Set", short: "Full Face Set", price: 98, tint: "#ffd3ea", img: function () { return CUT + "p-full-face-set.webp"; } },
    everything: { name: "The Everything Set", short: "Everything Set", price: 112, tint: "#ffd3ea", img: function () { return CUT + "p-everything-set.webp"; } },
    lipset: { name: "The Lip Set", short: "Lip Set", price: 40, tint: "#f3e0e3", img: function () { return CUT + "p-lip-set.webp"; } },
    mini: { name: "Cream Blush Mini – Cherry Red", price: 15, img: function () { return CUT + "p-mini-blush-cherry-red.webp"; } }
  };
  var PAIRS = { foundation: ["brush", "blush", "bronzer", "liner"], blush: ["liner", "foundation", "lipstick", "bronzer"], liner: ["lipstick", "blush", "foundation"], lipstick: ["liner", "blush", "foundation"], bronzer: ["buff", "blush", "foundation"], brush: ["foundation", "blush"], buff: ["bronzer", "foundation"], everyday: ["brush", "bronzer", "lipstick"], fullface: ["brush", "lipstick"], everything: ["lipstick"], lipset: ["blush", "foundation"] };
  function hexOf(id, v) { var p = P[id]; if (!p || !p.variants) return null; for (var i = 0; i < p.variants.length; i++) if (p.variants[i].v === v) return p.variants[i].hex; return null; }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function money(n) { return "$" + (n % 1 ? n.toFixed(2) : n); }
  function m2(n) { return "$" + n.toFixed(2); }

  /* ---------- live shade (drives CSS vars everywhere) ---------- */
  function setShadeVars(code) { var s = shade(code); if (!s) return; root.style.setProperty("--shade", s.hex); root.style.setProperty("--shade-soft", mix(s.hex, 0.62)); }

  /* ---------- delivery ---------- */
  function addBiz(d, n) { var x = new Date(d); while (n > 0) { x.setDate(x.getDate() + 1); var w = x.getDay(); if (w && w !== 6) n--; } return x; }
  function fmt(d) { return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }); }
  function eta() { var n = new Date(); return fmt(addBiz(n, 3)) + " – " + fmt(addBiz(n, 6)); }
  $$("[data-eta]").forEach(function (e) { e.textContent = eta(); });
  $$("[data-cutoff]").forEach(function (e) { var n = new Date(), c = new Date(n); c.setHours(14, 0, 0, 0); if (n < c && n.getDay() && n.getDay() !== 6) { var m = Math.round((c - n) / 60000); e.textContent = "Order within " + Math.floor(m / 60) + "h " + (m % 60) + "m and it ships today."; } else e.textContent = "Ships next business day."; });

  var store = { get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

  /* ---------- toast ---------- */
  var toastEl;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast"; toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl); }
    toastEl.innerHTML = "<i>✓</i>" + msg; toastEl.classList.add("show"); clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function () { toastEl.classList.remove("show"); }, 2400);
  }

  /* =====================================================================
     CART
     ===================================================================== */
  var cart = store.get("basma-cart-b", []);
  var cartEl = $(".cart"), inline = cartEl && cartEl.classList.contains("cart--inline");
  if (inline && !cart.length) cart = [{ key: "foundation|022", id: "foundation", v: "022", qty: 1 }];
  function save() { store.set("basma-cart-b", cart); }
  function count() { return cart.reduce(function (a, l) { return a + l.qty; }, 0); }
  function sub() { return cart.reduce(function (a, l) { return a + P[l.id].price * l.qty; }, 0); }
  function add(id, v, q, opt) {
    q = q || 1; var key = id + "|" + (v || ""), ex = cart.filter(function (l) { return l.key === key; })[0];
    if (ex) ex.qty += q; else cart.push({ key: key, id: id, v: v || "", qty: q });
    save(); render();
    $$(".bag-n").forEach(function (e) { e.classList.remove("bump"); void e.offsetWidth; e.classList.add("bump"); });
    if (!opt || !opt.silent) openCart(); else if (opt.toast !== false) toast((P[id].short || P[id].name) + (v ? " · " + v : "") + " added");
  }
  function openCart() { if (!cartEl || inline) return; cartEl.classList.add("open"); cartEl.setAttribute("aria-hidden", "false"); if (window.__lenis) window.__lenis.stop(); document.body.style.overflow = "hidden"; var x = $(".cart__x", cartEl); if (x) setTimeout(function () { x.focus({ preventScroll: true }); }, 350); }
  function closeCart() { if (!cartEl || inline) return; cartEl.classList.remove("open"); cartEl.setAttribute("aria-hidden", "true"); if (window.__lenis) window.__lenis.start(); document.body.style.overflow = ""; }
  function candidates(gap) {
    var has = {}; cart.forEach(function (l) { has[l.id] = 1; });
    var order = [];
    cart.forEach(function (l) { (PAIRS[l.id] || []).forEach(function (p) { if (order.indexOf(p) < 0) order.push(p); }); });
    ["liner", "blush", "lipstick", "brush", "bronzer", "foundation"].forEach(function (p) { if (order.indexOf(p) < 0) order.push(p); });
    order = order.filter(function (p) { return !has[p] && !(has.everyday && /foundation|blush|liner/.test(p)); });
    if (gap > 0) { var c = order.filter(function (p) { return P[p].price >= gap; }).sort(function (a, b) { return P[a].price - P[b].price; }); if (c.length) { order.splice(order.indexOf(c[0]), 1); order.unshift(c[0]); } }
    return order.slice(0, 4);
  }
  function selFor(id) {
    var p = P[id]; if (!p.variants) return "";
    var opts = p.variants.filter(function (x) { return !x.out; }).map(function (x) { return "<option" + (id === "foundation" && x.v === "022" ? " selected" : "") + ">" + x.v + "</option>"; }).join("");
    return '<select aria-label="Shade for ' + p.name + '">' + opts + "</select>";
  }
  function upsHTML(ids, gap, title) {
    if (!ids.length) return "";
    return '<div class="ups"><div class="ups__h"><h4>' + title + "</h4><span>" + (gap > 0 ? "Any one unlocks free shipping" : "Picked for your bag") + '</span></div><div class="ups__rail">' + ids.map(function (id) {
      var p = P[id], fit = gap > 0 && p.price >= gap;
      return '<div class="uc" data-id="' + id + '" style="--tint:' + (p.tint || "#f6efe8") + '"><div class="uc__s">' + (fit ? '<span class="uc__fit">Free shipping</span>' : "") + '<img src="' + p.img() + '" alt="" loading="lazy"></div><div class="uc__b"><b>' + (p.short || p.name) + "</b><small>" + money(p.price) + (p.rating ? " · ★ " + p.rating : "") + '</small><div class="uc__row">' + selFor(id) + '<button type="button">+ Add</button></div></div></div>';
    }).join("") + "</div></div>";
  }
  function render() {
    $$(".bag-n").forEach(function (e) { e.textContent = count(); });
    if (!cartEl) return;
    var body = $(".cart__b", cartEl), foot = $(".cart__f", cartEl), rw = $(".reward", cartEl);
    var n = count(), s = sub(), gap = Math.max(0, FREE_SHIP - s);
    $(".cart__n", cartEl).textContent = n;
    if (!n) {
      rw.style.display = "none"; foot.style.display = "none";
      body.innerHTML = '<div class="cart__empty"><h4>Your bag is empty</h4><p>Start with the stick 2,312 reviewers rate 4.8★.</p></div>' + upsHTML(["foundation", "blush", "liner", "everyday"], 0, "Best sellers");
      bindUps(body); return;
    }
    rw.style.display = ""; foot.style.display = "";
    $("p", rw).innerHTML = gap > 0 ? "Free gift unlocked ✓ &nbsp;Add <b>" + money(gap) + "</b> for <b>free US shipping</b>" : "🎉 Free gift <b>+</b> free US shipping unlocked";
    $(".track__fill", rw).style.width = Math.min(100, (s / FREE_SHIP) * 100) + "%";
    $(".ms.last", rw).classList.toggle("hit", gap <= 0);

    var html = cart.map(function (l) {
      var p = P[l.id], hx = hexOf(l.id, l.v), sd = l.id === "foundation" ? shade(l.v) : null;
      return '<div class="li" data-key="' + l.key + '"><div class="li__img" style="--lt:' + (hx ? mix(hx, 0.45) : "#fff") + '"><img src="' + p.img(l.v) + '" alt="" loading="lazy"></div><div><div class="li__t">' + p.name + '</div><div class="li__v">' +
        (l.v ? (hx ? '<span class="dot" style="background:' + hx + '"></span>' : "") + (l.id === "foundation" ? "Shade " : "") + l.v + (sd ? " · " + sd.depth : "") : (p.note || "")) +
        '</div><div class="li__c"><div class="mq"><button type="button" data-q="-1" aria-label="Decrease">−</button><span>' + l.qty + '</span><button type="button" data-q="1" aria-label="Increase">+</button></div><button type="button" class="li__rm">Remove</button></div></div><div class="li__p">' + money(p.price * l.qty) + (p.compare ? "<s>" + money(p.compare * l.qty) + "</s>" : "") + "</div></div>";
    }).join("");
    html += '<div class="li li--gift"><div class="li__img"><img src="' + P.mini.img() + '" alt="" loading="lazy"></div><div><div class="li__t">' + P.mini.name + '</div><div class="li__v">Free gift with every order</div></div><div class="li__p">FREE<s>$15</s></div></div>';
    var has = {}; cart.forEach(function (l) { has[l.id] = l; });
    if (has.foundation && has.blush && !has.everyday) {
      var extra = Math.max(0, 75 - (P.foundation.price + P.blush.price));
      html += '<div class="upg"><img src="' + P.everyday.img() + '" alt=""><div><b>Make it The Everyday Set</b><p>Foundation + Cream Blush + Lip Lock Liner for $75 ($88 value).</p><button type="button" data-swap>Add the liner for ' + money(extra) + " more</button></div></div>";
    }
    html += upsHTML(candidates(gap), gap, gap > 0 ? "Complete the look" : "Pairs beautifully");
    body.innerHTML = html;

    var ship = gap > 0 ? SHIP : 0, tot = s + ship;
    $("[data-sub]", foot).textContent = m2(s);
    var shEl = $("[data-ship]", foot); shEl.textContent = ship ? m2(ship) : "FREE"; shEl.className = ship ? "" : "free";
    $("[data-total]", foot).textContent = m2(tot);
    $("[data-go]", foot).innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg> Checkout · ' + m2(tot);
    var ap = $("[data-ap4]", foot); if (ap) ap.textContent = m2(tot / 4);

    $$(".li[data-key]", body).forEach(function (row) {
      var key = row.getAttribute("data-key");
      $$("[data-q]", row).forEach(function (b) { b.addEventListener("click", function () { var l = cart.filter(function (x) { return x.key === key; })[0]; if (!l) return; l.qty += +b.getAttribute("data-q"); if (l.qty < 1) cart = cart.filter(function (x) { return x !== l; }); save(); render(); }); });
      $(".li__rm", row).addEventListener("click", function () { var gone = cart.filter(function (x) { return x.key === key; })[0]; cart = cart.filter(function (x) { return x.key !== key; }); save(); render(); if (gone) toast((P[gone.id].short || P[gone.id].name) + " removed"); });
    });
    var sw = $("[data-swap]", body);
    if (sw) sw.addEventListener("click", function () {
      var f = has.foundation, b = has.blush;
      f.qty -= 1; b.qty -= 1; cart = cart.filter(function (l) { return l.qty > 0; });
      cart.push({ key: "everyday|", id: "everyday", v: "", qty: 1 }); save(); render(); toast("Upgraded to The Everyday Set — $13 saved");
    });
    bindUps(body);
  }
  function bindUps(r) { $$(".uc", r).forEach(function (c) { $("button", c).addEventListener("click", function () { var s = $("select", c); add(c.getAttribute("data-id"), s ? s.value : "", 1, { silent: true }); }); }); }
  if (cartEl) {
    var bg = $(".cart__bg", cartEl); if (bg) bg.addEventListener("click", closeCart);
    var xb = $(".cart__x", cartEl); if (xb) xb.addEventListener("click", function () { if (inline) toast("In the live store this closes the bag"); else closeCart(); });
    $(".code-t", cartEl).addEventListener("click", function () { $(".code-r", cartEl).classList.toggle("open"); });
    $(".code-r button", cartEl).addEventListener("click", function () { toast("Codes apply at Shopify checkout"); });
    $$("[data-go], .cart__x3 .xb", cartEl).forEach(function (b) { b.addEventListener("click", function () { openModal("co-modal"); }); });
  }
  $$("[data-open-cart]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); openCart(); }); });
  $$("[data-add]").forEach(function (b) { b.addEventListener("click", function () { add(b.getAttribute("data-add"), b.getAttribute("data-v") || "", 1, b.hasAttribute("data-silent") ? { silent: true } : null); }); });
  $$("[data-reset]").forEach(function (b) { b.addEventListener("click", function () { cart = []; save(); render(); toast("Bag emptied"); }); });
  render();

  /* ---------- modals / menu ---------- */
  function openModal(id) { var m = document.getElementById(id); if (!m) return; m.classList.add("open"); m.setAttribute("aria-hidden", "false"); }
  function closeModals() { $$(".modal.open").forEach(function (m) { m.classList.remove("open"); m.setAttribute("aria-hidden", "true"); }); }
  $$(".modal").forEach(function (m) { $$(".modal__bg, .modal__x, [data-close]", m).forEach(function (b) { b.addEventListener("click", closeModals); }); });
  $$("[data-modal]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); openModal(b.getAttribute("data-modal")); }); });
  var mnav = $(".mnav");
  function closeMenu() { if (mnav) mnav.classList.remove("open"); }
  $$(".menu-btn").forEach(function (b) { b.addEventListener("click", function () { mnav.classList.add("open"); }); });
  if (mnav) $$(".mnav__bg, .mnav__x, a", mnav).forEach(function (b) { b.addEventListener("click", closeMenu); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeCart(); closeModals(); closeMenu(); hidePop(); } });

  /* ---------- header ---------- */
  var hdr = $(".hdr"), lastY = 0;
  if (hdr) window.addEventListener("scroll", function () {
    var y = window.scrollY; hdr.classList.toggle("scrolled", y > 20);
    hdr.classList.toggle("hide", y > 500 && y > lastY + 4); if (y < lastY - 4) hdr.classList.remove("hide"); lastY = y;
  }, { passive: true });

  /* =====================================================================
     QUICK-ADD CARDS
     ===================================================================== */
  $$(".pc[data-id]").forEach(function (card) {
    var id = card.getAttribute("data-id"), p = P[id], v = card.getAttribute("data-default") || "";
    var lbl = $(".pc__shade", card), img = $(".cut", card), btn = $(".pc__add .btn", card);
    $$(".sw[data-v]", card).forEach(function (b) {
      b.addEventListener("click", function () {
        v = b.getAttribute("data-v"); $$(".sw[data-v]", card).forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
        if (lbl) lbl.textContent = id === "foundation" ? v + " · " + shade(v).desc : v;
        if (img) img.src = p.img(v);
      });
    });
    if (btn) btn.addEventListener("click", function () { add(id, v); });
  });

  /* =====================================================================
     HERO SHADE SPECTRUM (home)
     ===================================================================== */
  var spec = $("[data-ring]");
  var heroShade = "022";
  if (spec) (function () {
    /* 42-segment shade ring (SVG). Drag around it or tap a segment. */
    var bar = $(".ring__svg", spec), N = SPEC.length, R1 = 198, R0 = 150, C = 200;
    function arc(i, r0, r1) {
      var a0 = (i / N) * Math.PI * 2 - Math.PI / 2 + 0.012, a1 = ((i + 1) / N) * Math.PI * 2 - Math.PI / 2 - 0.012;
      function p(r, a) { return (C + r * Math.cos(a)).toFixed(2) + " " + (C + r * Math.sin(a)).toFixed(2); }
      return "M" + p(r1, a0) + " A" + r1 + " " + r1 + " 0 0 1 " + p(r1, a1) + " L" + p(r0, a1) + " A" + r0 + " " + r0 + " 0 0 0 " + p(r0, a0) + "Z";
    }
    bar.innerHTML = SPEC.map(function (s, i) { return '<path class="seg' + (s.out ? " out" : "") + '" d="' + arc(i, R0, R1) + '" fill="' + s.hex + '" data-code="' + s.code + '"><title>' + s.code + " · " + s.desc + (s.out ? " (sold out)" : "") + "</title></path>"; }).join("") + '<path class="seg-on" d="" fill="none"></path>';
    var onPath = $(".seg-on", bar), tip = $(".ring__tip", spec);
    var stick = $("[data-stick]"), code = $("[data-stick-code]"), auto = true, timer;
    var cardCode = $("[data-hs-code]"), cardDesc = $("[data-hs-desc]"), buy = $("[data-hs-buy]"), mb = $(".mbar");
    // preload sticks
    SPEC.forEach(function (s) { var i = new Image(); i.src = stickImg(s.code); });
    function pick(c, user) {
      var s = shade(c); if (!s) return; heroShade = c;
      var i = SPEC.findIndex(function (x) { return x.code === c; });
      $$(".seg", bar).forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-code") === c); });
      onPath.setAttribute("d", arc(i, R0 - 10, R1 + 1)); onPath.setAttribute("fill", s.hex);
      if (tip) { var a = ((i + 0.5) / N) * 360; tip.style.transform = "rotate(" + a + "deg)"; $("span", tip).style.transform = "rotate(" + (-a) + "deg)"; $("span", tip).textContent = s.code; }
      if (stick) stick.src = stickImg(c);
      if (code) code.textContent = c;
      $$("[data-hs-code]").forEach(function (e) { e.textContent = "Shade " + c; });
      $$("[data-hs-desc]").forEach(function (e) { e.textContent = s.desc; });
      setShadeVars(c);
      if (buy) buy.innerHTML = s.out ? "Notify me · " + c : "Add " + c + " to bag · $40" + ' <span class="ar">→</span>';
      if (mb) { $(".mbar__t b", mb).textContent = "Shade " + c + " · $40"; $(".mbar__t span", mb).textContent = s.desc; }
      if (user) { auto = false; clearInterval(timer); }
    }
    window.__heroPick = pick;
    var dragging = false;
    function at(x, y) {
      var r = bar.getBoundingClientRect(), dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height / 2);
      var a = Math.atan2(dy, dx) + Math.PI / 2; if (a < 0) a += Math.PI * 2;
      return { code: SPEC[Math.min(N - 1, Math.floor(a / (Math.PI * 2) * N))].code, onRing: Math.sqrt(dx * dx + dy * dy) > r.width * 0.3 };
    }
    bar.addEventListener("pointerdown", function (e) { var h = at(e.clientX, e.clientY); if (!h.onRing) return; dragging = true; bar.setPointerCapture(e.pointerId); pick(h.code, true); });
    bar.addEventListener("pointermove", function (e) { if (dragging) { var c = at(e.clientX, e.clientY).code; if (c !== heroShade) pick(c, true); } });
    bar.addEventListener("pointerup", function () { dragging = false; });
    bar.setAttribute("tabindex", "0");
    bar.addEventListener("keydown", function (e) { var i = SPEC.findIndex(function (s) { return s.code === heroShade; }); if (e.key === "ArrowRight") { pick(SPEC[Math.min(SPEC.length - 1, i + 1)].code, true); e.preventDefault(); } if (e.key === "ArrowLeft") { pick(SPEC[Math.max(0, i - 1)].code, true); e.preventDefault(); } });
    // gentle auto-demo through a few shades until the shopper interacts
    var demo = ["022", "036", "015", "005", "000", "027", "009", "022"], di = 0;
    if (!reduce) timer = setInterval(function () { if (!auto) return; di = (di + 1) % demo.length; pick(demo[di]); }, 2200);
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { if (!es[0].isIntersecting) { auto = false; clearInterval(timer); } }).observe(spec);
    window.addEventListener("resize", function () { pick(heroShade); });
    if (buy) buy.addEventListener("click", function () { var s = shade(heroShade); if (s.out) { toast("We’ll email you when " + s.code + " is back"); return; } add("foundation", heroShade); });
    if (mb) $(".btn", mb).addEventListener("click", function (e) { e.preventDefault(); var s = shade(heroShade); if (s.out) { toast("We’ll email you when " + s.code + " is back"); return; } add("foundation", heroShade); });
    pick("022");
  })();
  // sticky mobile bar on home: shows after hero, hides at matcher
  var mbar = $(".mbar"), heroEl = $(".hero"), matchEl = $("#match");
  if (mbar && heroEl && "IntersectionObserver" in window) {
    var st = { h: true, m: false }; function up() { mbar.classList.toggle("show", !st.h && !st.m); }
    new IntersectionObserver(function (es) { st.h = es[0].isIntersecting; up(); }).observe(heroEl);
    if (matchEl) new IntersectionObserver(function (es) { st.m = es[0].isIntersecting; up(); }, { threshold: 0.1 }).observe(matchEl);
  }

  /* =====================================================================
     MATCHER
     ===================================================================== */
  function depthHex(d) { var g = SH.filter(function (s) { return s.depth === d; }); return g[Math.floor(g.length / 2)].hex; }
  function score(s, tone) {
    var t = s.desc.toLowerCase(), w = /warm|golden|yellow|olive|peach/.test(t), c = /cool|pink|red/.test(t), n = /neutral/.test(t), sc = 0;
    if (tone === "warm") sc = (w ? 2 : 0) + (n ? 1 : 0) - (c ? 1 : 0) + (/warm/.test(t) ? 1 : 0);
    if (tone === "cool") sc = (c ? 2 : 0) + (n ? 1 : 0) - (w && !c ? 1 : 0) + (/cool/.test(t) ? 1 : 0);
    if (tone === "neutral") sc = (n ? 2 : 0) + (/very neutral/.test(t) ? 1 : 0) + ((w || c) && n ? 0.5 : 0);
    if (tone === "olive") sc = (/olive/.test(t) ? 3 : 0) + (n ? 1 : 0) + (w ? 0.5 : 0);
    return sc + (s.out ? -5 : 0);
  }
  function buildQuiz(el) {
    var mode = el.getAttribute("data-quiz"), st = {};
    el.innerHTML = '<div class="quiz__bar" aria-hidden="true"><i class="on"></i><i></i><i></i><i></i></div>' +
      '<div class="qs active" data-s="1"><span class="qs__n">01 / 03 · Depth</span><p class="qs__q">Which looks closest to your skin in daylight?</p><div class="opts opts--4">' +
      DEPTHS.map(function (d) { return '<button type="button" class="opt opt--col" data-depth="' + d + '"><span class="sdot" style="background:' + depthHex(d) + '"></span>' + d + "</button>"; }).join("") + "</div></div>" +
      '<div class="qs" data-s="2"><span class="qs__n">02 / 03 · Undertone</span><p class="qs__q">The veins on your inner wrist look…</p><div class="opts">' +
      '<button type="button" class="opt" data-veins="warm"><span class="sdot" style="background:#5f8a5a"></span><span>Greenish<small>Usually warm</small></span></button>' +
      '<button type="button" class="opt" data-veins="cool"><span class="sdot" style="background:#5b5fa8"></span><span>Blue or purple<small>Usually cool</small></span></button>' +
      '<button type="button" class="opt" data-veins="neutral"><span class="sdot" style="background:linear-gradient(90deg,#5f8a5a 50%,#5b5fa8 50%)"></span><span>A mix<small>Usually neutral</small></span></button>' +
      '<button type="button" class="opt" data-veins="olive"><span class="sdot" style="background:#8a8a4e"></span><span>Skin looks green-grey<small>Usually olive</small></span></button>' +
      '</div><button type="button" class="qback" data-back="1">← Back</button></div>' +
      '<div class="qs" data-s="3"><span class="qs__n">03 / 03 · Check</span><p class="qs__q">Which jewelry flatters you more?</p><div class="opts">' +
      '<button type="button" class="opt" data-sun="warm"><span class="sdot" style="background:linear-gradient(135deg,#f6d77a,#b8892c)"></span>Gold</button>' +
      '<button type="button" class="opt" data-sun="cool"><span class="sdot" style="background:linear-gradient(135deg,#f2f2f2,#9aa0a6)"></span>Silver</button>' +
      '<button type="button" class="opt" data-sun="neutral"><span class="sdot" style="background:linear-gradient(135deg,#f6d77a 50%,#c8ccd0 50%)"></span>Both</button>' +
      '<button type="button" class="opt" data-sun="skip"><span class="sdot" style="background:rgba(255,255,255,.3)"></span>Not sure</button>' +
      '</div><button type="button" class="qback" data-back="2">← Back</button></div><div class="qs" data-s="4" aria-live="polite"></div>';
    var steps = $$(".qs", el), bars = $$(".quiz__bar i", el);
    function go(n) { steps.forEach(function (s) { s.classList.toggle("active", +s.getAttribute("data-s") === n); }); bars.forEach(function (b, i) { b.classList.toggle("on", i < n); }); }
    function mark(b) { $$(".opt", b.parentNode).forEach(function (x) { x.classList.toggle("sel", x === b); }); }
    $$("[data-depth]", el).forEach(function (b) { b.addEventListener("click", function () { st.d = b.getAttribute("data-depth"); mark(b); setTimeout(function () { go(2); }, 200); }); });
    $$("[data-veins]", el).forEach(function (b) { b.addEventListener("click", function () { st.v = b.getAttribute("data-veins"); mark(b); setTimeout(function () { go(3); }, 200); }); });
    $$("[data-sun]", el).forEach(function (b) { b.addEventListener("click", function () { st.s = b.getAttribute("data-sun"); mark(b); setTimeout(result, 200); }); });
    $$("[data-back]", el).forEach(function (b) { b.addEventListener("click", function () { go(+b.getAttribute("data-back")); }); });
    function result() {
      var tone = st.v; if (st.s !== "skip" && st.s !== st.v && tone !== "olive") tone = (st.s === "neutral" || st.v === "neutral") ? "neutral" : st.v;
      var list = SH.filter(function (s) { return s.depth === st.d; }).sort(function (a, b) { return score(b, tone) - score(a, tone); });
      var best = list[0], alts = list.slice(1, 3), box = $('[data-s="4"]', el);
      box.innerHTML = '<span class="qs__n">Your BASMA match</span><div class="res"><div class="res__img" style="--rs:' + best.hex + '"><img src="' + stickImg(best.code) + '" alt=""></div><div><h4>Shade ' + best.code + "</h4><p>" + best.desc + '</p><div class="alts">Also try ' + alts.map(function (a) { return '<button type="button" class="sw" style="background:' + a.hex + '" data-alt="' + a.code + '" aria-label="Shade ' + a.code + '"></button>' + a.code; }).join(" ") + "</div></div></div>" +
        '<button type="button" class="btn btn--pink btn--block" data-take></button>' +
        '<div class="guar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg><span><b>Shade Match Guarantee™.</b> If it isn’t right, BASMA helps you land it, or refunds you.</span></div><button type="button" class="qback" data-restart>↺ Start over</button>';
      go(4);
      var take = $("[data-take]", box);
      function set(c) { var s = shade(c); take.setAttribute("data-c", c); take.innerHTML = (mode === "pdp" ? "Select shade " + c : "Add shade " + c + " · $40") + ' <span class="ar">→</span>'; $(".res__img", box).style.setProperty("--rs", s.hex); $(".res__img img", box).src = stickImg(c); $("h4", box).textContent = "Shade " + c; $(".res p", box).textContent = s.desc; setShadeVars(c); var art = $("[data-match-img]"); if (art) art.src = stickImg(c); var mb = $("[data-match-code]"); if (mb) mb.textContent = c; }
      set(best.code);
      $$("[data-alt]", box).forEach(function (b) { b.addEventListener("click", function () { set(b.getAttribute("data-alt")); }); });
      take.addEventListener("click", function () { var c = take.getAttribute("data-c"); if (mode === "pdp" && window.__pdpPick) { window.__pdpPick(c, true); closeModals(); toast("Shade " + c + " selected"); } else { if (window.__heroPick) window.__heroPick(c, true); add("foundation", c); } });
      $("[data-restart]", box).addEventListener("click", function () { $$(".opt", el).forEach(function (x) { x.classList.remove("sel"); }); go(1); });
    }
  }
  $$("[data-quiz]").forEach(buildQuiz);

  /* ---------- before / after ---------- */
  $$(".ba").forEach(function (ba) { var r = $("input", ba), a = $(".ba__r", ba), h = $(".ba__h", ba); function set(v) { a.style.clipPath = "inset(0 0 0 " + v + "%)"; h.style.left = v + "%"; } r.addEventListener("input", function () { set(r.value); }); set(r.value); });

  /* =====================================================================
     PRODUCT PAGE
     ===================================================================== */
  var pdp = $("[data-pdp]");
  if (pdp) (function () {
    var cur = shade("022"), grid = $(".sgrid", pdp), chips = $(".depths", pdp), ms = $(".mini-spec", pdp);
    var atc = $("[data-atc]", pdp), qty = $(".qty input", pdp), addon = $("#addon-brush");
    var track = $(".gal__track"), slides = track ? track.children : [], idx = 0, thumbs = $$(".gal__thumbs button"), dots = $$(".gal__dots i"), gcode = $(".gal__code"), sb = $(".sbar");
    chips.innerHTML = ["All"].concat(DEPTHS).map(function (d) { return '<button type="button" aria-pressed="' + (d === "All") + '">' + d + "</button>"; }).join("");
    grid.innerHTML = SPEC.map(function (s) { return '<button type="button" class="sh' + (s.out ? " out" : "") + '" style="background:' + s.hex + '" data-code="' + s.code + '" aria-pressed="false" aria-label="Shade ' + s.code + ", " + s.desc + (s.out ? ", sold out" : "") + '" title="' + s.code + " · " + s.desc + '"></button>'; }).join("");
    ms.innerHTML = SPEC.map(function (s) { return '<button type="button" style="background:' + s.hex + '" data-code="' + s.code + '" aria-label="Shade ' + s.code + '" tabindex="-1"></button>'; }).join("");
    $$("button", chips).forEach(function (b) { b.addEventListener("click", function () { var f = b.textContent; $$("button", chips).forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); $$(".sh", grid).forEach(function (s) { s.hidden = !(f === "All" || shade(s.getAttribute("data-code")).depth === f); }); }); });
    $$(".sh, .mini-spec button", pdp).forEach(function (b) {
      b.addEventListener("click", function () { pick(b.getAttribute("data-code")); });
      b.addEventListener("mouseenter", function () { var s = shade(b.getAttribute("data-code")); $(".picker__tip", pdp).textContent = s.code + " · " + s.desc + (s.out ? " (sold out)" : ""); });
    });
    function total() { return P.foundation.price * (+qty.value || 1) + (addon && addon.checked ? P.brush.price : 0); }
    function upd() {
      var t = total();
      atc.innerHTML = cur.out ? "Notify me when " + cur.code + " is back" : "Add to bag · " + money(t) + ' <span class="ar">→</span>';
      $("[data-ap]", pdp).textContent = m2(t / 4);
      var gap = FREE_SHIP - t; $("[data-shipmsg]", pdp).innerHTML = gap > 0 ? "<b>$8 flat US shipping</b> · free over $60. Add " + money(gap) + " more to unlock it." : "<b>Free US shipping</b> on this order.";
      if (sb) $(".btn", sb).innerHTML = cur.out ? "Notify me" : "Add · " + money(t);
    }
    function pick(c, scroll) {
      cur = shade(c); setShadeVars(c);
      $$(".sh", grid).forEach(function (x) { x.setAttribute("aria-pressed", x.getAttribute("data-code") === c); });
      $$("button", ms).forEach(function (x) { x.classList.toggle("on", x.getAttribute("data-code") === c); });
      $("[data-sel-code]", pdp).textContent = "Shade " + c; $("[data-sel-desc]", pdp).textContent = cur.desc + (cur.out ? " · sold out" : "");
      if (slides[0]) $("img", slides[0]).src = stickImg(c);
      if (thumbs[0]) $("img", thumbs[0]).src = stickImg(c);
      if (gcode) gcode.textContent = c;
      if (sb) { $(".sbar__img img", sb).src = stickImg(c); $("[data-sb]", sb).textContent = "Shade " + c + " · " + cur.depth; }
      upd(); go(0);
      if (scroll) $(".picker", pdp).scrollIntoView({ behavior: "smooth", block: "center" });
    }
    window.__pdpPick = pick;
    $$(".qty button", pdp).forEach(function (b) { b.addEventListener("click", function () { qty.value = Math.max(1, Math.min(9, (+qty.value || 1) + +b.getAttribute("data-d"))); upd(); }); });
    qty.addEventListener("change", function () { qty.value = Math.max(1, Math.min(9, +qty.value || 1)); upd(); });
    if (addon) addon.addEventListener("change", upd);
    function doAdd() { if (cur.out) { toast("We’ll email you when " + cur.code + " is back"); return; } add("foundation", cur.code, +qty.value || 1, { silent: true, toast: false }); if (addon && addon.checked) add("brush", "", 1, { silent: true, toast: false }); openCart(); }
    atc.addEventListener("click", doAdd);
    if (sb) $(".btn", sb).addEventListener("click", doAdd);
    $$(".xpay .xb", pdp).forEach(function (b) { b.addEventListener("click", function () { openModal("co-modal"); }); });
    function go(i) {
      if (!track) return; idx = (i + slides.length) % slides.length; track.style.transform = "translateX(" + (-idx * 100) + "%)";
      thumbs.forEach(function (t, k) { t.setAttribute("aria-current", k === idx); }); dots.forEach(function (d, k) { d.classList.toggle("on", k === idx); });
      if (gcode) gcode.style.opacity = idx === 0 ? 1 : 0;
    }
    thumbs.forEach(function (t, k) { t.addEventListener("click", function () { go(k); }); });
    $$("[data-gal]").forEach(function (b) { b.addEventListener("click", function () { go(idx + +b.getAttribute("data-gal")); }); });
    if (track) { var x0 = null, y0; track.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true }); track.addEventListener("touchend", function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(idx + (dx < 0 ? 1 : -1)); x0 = null; }, { passive: true }); }
    if (sb) { var sbu = function () { sb.classList.toggle("show", atc.getBoundingClientRect().bottom < 0); }; window.addEventListener("scroll", sbu, { passive: true }); sbu(); }
    var rb = $$(".rv-f button"); rb.forEach(function (b) { b.addEventListener("click", function () { var f = b.getAttribute("data-f"); rb.forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); $$(".rv-grid .rcard").forEach(function (r) { r.hidden = !(f === "all" || (r.getAttribute("data-tags") || "").indexOf(f) > -1); }); if (window.ScrollTrigger) ScrollTrigger.refresh(); }); });
    $$("[data-pick]").forEach(function (b) { b.addEventListener("click", function () { pick(b.getAttribute("data-pick"), true); }); });
    pick("022");
  })();

  /* =====================================================================
     V2 EXTRAS — shade index, tabs, cart-feature highlight
     ===================================================================== */
  $$("[data-index]").forEach(function (box) {
    var tabs = $(".idx__tabs", box), list = $(".idx__list", box), more = $(".idx__more", box), filt = "All", open = false;
    tabs.innerHTML = ["All"].concat(DEPTHS).map(function (d) { return '<button type="button" aria-pressed="' + (d === "All") + '">' + d + "</button>"; }).join("");
    function draw() {
      var rows = SPEC.filter(function (s) { return filt === "All" || s.depth === filt; });
      var lim = open || filt !== "All" ? rows.length : 8;
      list.innerHTML = rows.slice(0, lim).map(function (s) {
        var tone = s.desc.split(" with ")[1].replace(" undertones", "");
        return '<li class="idx__row' + (s.out ? " out" : "") + '"><span class="idx__sw" style="background:' + s.hex + '"></span><b>' + s.code + "</b><span class=\"idx__d\">" + s.depth + '</span><span class="idx__t">' + tone + '</span><button type="button" class="idx__add" data-code="' + s.code + '">' + (s.out ? "Notify me" : "Add · $40") + "</button></li>";
      }).join("");
      if (more) { more.hidden = filt !== "All" || open; more.textContent = "Show all 42 shades"; }
      $$(".idx__add", list).forEach(function (b) { b.addEventListener("click", function () { var s = shade(b.getAttribute("data-code")); if (s.out) toast("We’ll email you when " + s.code + " is back"); else add("foundation", s.code); }); });
      $$(".idx__row", list).forEach(function (r) { r.addEventListener("mouseenter", function () { var c = $(".idx__add", r).getAttribute("data-code"); setShadeVars(c); var im = $("[data-idx-img]", box); if (im) im.src = stickImg(c); var lb = $("[data-idx-lbl]", box); if (lb) lb.textContent = c; }); });
    }
    list.addEventListener("mouseleave", function () { var sel = $("[data-sel-code]"); setShadeVars(sel ? sel.textContent.replace("Shade ", "") : heroShade); });
    $$("button", tabs).forEach(function (b) { b.addEventListener("click", function () { filt = b.textContent; $$("button", tabs).forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); draw(); }); });
    if (more) more.addEventListener("click", function () { open = true; draw(); if (window.ScrollTrigger) ScrollTrigger.refresh(); });
    draw();
  });
  $$("[data-panels]").forEach(function (w) {
    var ps = $$(".panel", w);
    ps.forEach(function (p) { function o() { ps.forEach(function (x) { x.classList.toggle("open", x === p); }); } p.addEventListener("mouseenter", o); p.addEventListener("click", o); p.addEventListener("focusin", o); });
  });
  // sticky buy panel: if it is taller than the screen, pin it by its bottom so "Add to bag" never hides below the fold
  var pb = $(".panel-buy");
  if (pb) { var fit = function () { pb.style.top = ""; if (getComputedStyle(pb).position !== "sticky") return; var h = pb.offsetHeight, vh = innerHeight; pb.style.top = (h > vh - 110 ? vh - h - 16 : 94) + "px"; }; fit(); window.addEventListener("resize", fit); window.addEventListener("load", fit); }
  var tocLinks = $$(".toc a[href^='#']");
  if (tocLinks.length && "IntersectionObserver" in window) {
    var tio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) tocLinks.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id); }); }); }, { rootMargin: "-40% 0px -55% 0px" });
    tocLinks.forEach(function (a) { var s = $(a.getAttribute("href")); if (s) tio.observe(s); });
  }
  $$("[data-tabs]").forEach(function (t) {
    var bs = $$("[role=tab]", t), ps = $$("[role=tabpanel]", t);
    bs.forEach(function (b, i) { b.addEventListener("click", function () { bs.forEach(function (x, k) { x.setAttribute("aria-selected", k === i); ps[k].hidden = k !== i; }); }); });
  });
  $$("[data-hl]").forEach(function (f) {
    function on() { $$(".hl").forEach(function (x) { x.classList.remove("hl"); }); $$("[data-hl]").forEach(function (x) { x.classList.toggle("act", x === f); }); var t = $(f.getAttribute("data-hl")); if (t) { t.classList.add("hl"); var sc = t.closest(".cart__b"); if (sc) sc.scrollTo({ top: t.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - 16, behavior: "smooth" }); } }
    f.addEventListener("mouseenter", on); f.addEventListener("click", on); f.addEventListener("focus", on);
  });

  /* =====================================================================
     DESIGN NOTES
     ===================================================================== */
  var notes = $$("[data-cro]"), pop, popFor = null;
  function hidePop() { if (pop) pop.classList.remove("show"); popFor = null; }
  if (notes.length) {
    var tg = $(".notes-t");
    notes.forEach(function (el, i) {
      var pin = document.createElement("button"); pin.type = "button"; pin.className = "pin"; pin.textContent = i + 1;
      pin.setAttribute("aria-label", "Design note " + (i + 1) + ": " + el.getAttribute("data-cro-title"));
      if (getComputedStyle(el).position === "static") el.style.position = "relative";
      el.appendChild(pin);
      pin.addEventListener("click", function (e) {
        e.stopPropagation(); e.preventDefault();
        if (!pop) { pop = document.createElement("div"); pop.className = "pop"; pop.setAttribute("role", "dialog"); document.body.appendChild(pop); }
        if (popFor === pin) { hidePop(); return; } popFor = pin;
        pop.innerHTML = '<button type="button" aria-label="Close">×</button><small>Design note ' + (i + 1) + "</small><h5>" + el.getAttribute("data-cro-title") + "</h5><p>" + el.getAttribute("data-cro") + "</p>" + (el.getAttribute("data-cro-fix") ? '<div class="fx">Fixes: ' + el.getAttribute("data-cro-fix") + "</div>" : "");
        $("button", pop).addEventListener("click", hidePop);
        var r = pin.getBoundingClientRect(), w = Math.min(360, innerWidth - 32), l = Math.max(16, Math.min(innerWidth - w - 16, r.left + r.width / 2 - w / 2));
        pop.style.left = l + "px"; pop.style.top = "0px"; pop.classList.add("show");
        var h = pop.offsetHeight, t = r.bottom + 10; if (t + h > innerHeight - 10) t = Math.max(10, r.top - h - 10); pop.style.top = t + "px";
      });
    });
    document.addEventListener("click", function (e) { if (pop && !pop.contains(e.target)) hidePop(); });
    window.addEventListener("scroll", hidePop, { passive: true });
    function setOn(v) { root.classList.toggle("notes-on", v); if (tg) tg.setAttribute("aria-pressed", v); store.set("basma-notes-b", v); if (!v) hidePop(); }
    setOn(new URLSearchParams(location.search).get("notes") === "off" ? false : store.get("basma-notes-b", true));
    if (tg) tg.addEventListener("click", function () { setOn(!root.classList.contains("notes-on")); });
  }

  /* =====================================================================
     REVIEW PAGE — calculator + funnel
     ===================================================================== */
  var calc = $("[data-calc]");
  if (calc) (function () {
    function f(n) { return $('[name="' + n + '"]', calc); }
    function run() {
      var s = +f("sessions").value || 0, aov = +f("aov").value || 0, c2c = +f("c2c").value / 100, co = +f("co").value / 100;
      $('[for="c2c"] output', calc).textContent = Math.round(c2c * 100) + "%"; $('[for="co"] output', calc).textContent = Math.round(co * 100) + "%";
      var now = s * 0.0803 * (1 - 0.5895) * (1 - 0.4788), nx = s * 0.0803 * (1 - c2c) * (1 - co), lift = now ? (nx / now - 1) * 100 : 0;
      $("[data-o-lift]", calc).textContent = (lift >= 0 ? "+" : "") + lift.toFixed(0) + "%";
      $("[data-o-now]", calc).textContent = Math.round(now).toLocaleString("en-US");
      $("[data-o-next]", calc).textContent = Math.round(nx).toLocaleString("en-US");
      $("[data-o-extra]", calc).textContent = "+" + Math.round(nx - now).toLocaleString("en-US");
      $("[data-o-rev]", calc).textContent = "+$" + Math.round((nx - now) * aov).toLocaleString("en-US");
      $("[data-o-cr]", calc).textContent = (s ? (now / s * 100).toFixed(2) : "0") + "% → " + (s ? (nx / s * 100).toFixed(2) : "0") + "%";
    }
    $$("input", calc).forEach(function (i) { i.addEventListener("input", run); }); run();
  })();

  /* =====================================================================
     MOTION
     ===================================================================== */
  // count-up
  $$("[data-count]").forEach(function (el) {
    var end = parseFloat(el.getAttribute("data-count")), dec = (el.getAttribute("data-count").split(".")[1] || "").length, suf = el.getAttribute("data-suffix") || "";
    function play() { var t0 = performance.now(); (function tick(t) { var k = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - k, 3); el.textContent = (end * e).toFixed(dec) + suf; if (k < 1) requestAnimationFrame(tick); })(t0); }
    if (reduce || !("IntersectionObserver" in window)) { el.textContent = end + suf; return; }
    new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { o.disconnect(); play(); } }, { threshold: 0.4 }).observe(el);
  });
  // founder quote lights up word by word
  $$("[data-quote]").forEach(function (q) {
    q.innerHTML = q.textContent.trim().split(/\s+/).map(function (w) { return '<span class="qw">' + w + "</span>"; }).join(" ");
    var ws = $$(".qw", q);
    if (hasGsap) ScrollTrigger.create({ trigger: q, start: "top 85%", end: "bottom 45%", scrub: true, onUpdate: function (s) { var n = Math.round(s.progress * ws.length); ws.forEach(function (w, i) { w.classList.toggle("lit", i < n); }); } });
    else ws.forEach(function (w) { w.classList.add("lit"); });
  });
  // funnel
  var fn = $(".funnel");
  if (fn && hasGsap) gsap.from($$(".fs__b i", fn), { scaleX: 0, duration: 1.6, ease: "expo.out", stagger: 0.2, scrollTrigger: { trigger: fn, start: "top 80%" } });

  if (hasGsap) {
    // smooth scroll
    if (window.Lenis && matchMedia("(pointer: fine)").matches) {
      var lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      window.__lenis = lenis; lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); }); gsap.ticker.lagSmoothing(0);
      $$('a[href^="#"]').forEach(function (a) { a.addEventListener("click", function (e) { var id = a.getAttribute("href"); if (id.length > 1 && $(id)) { e.preventDefault(); lenis.scrollTo(id, { offset: -70, duration: 1.4 }); } }); });
    }
    // split words
    $$("[data-split]").forEach(function (el) {
      var walk = function (node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (n) {
          if (n.nodeType === 3 && n.textContent.trim()) {
            var frag = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach(function (part) { if (!part) return; if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; } var w = document.createElement("span"); w.className = "w"; var i = document.createElement("span"); i.textContent = part; w.appendChild(i); frag.appendChild(w); });
            n.parentNode.replaceChild(frag, n);
          } else if (n.nodeType === 1 && !n.classList.contains("pill-img")) walk(n);
        });
      };
      walk(el); el.classList.add("split");
      gsap.set($$(".w > span", el), { y: 0, yPercent: 105 });
      gsap.to($$(".w > span", el), { yPercent: 0, duration: 1.1, ease: "expo.out", stagger: 0.045, delay: el.hasAttribute("data-split-now") ? 0.15 : 0, scrollTrigger: el.hasAttribute("data-split-now") ? null : { trigger: el, start: "top 88%" }, onComplete: function () { el.classList.add("done"); } });
    });
    // reveals
    ScrollTrigger.batch(".rv", { start: "top 90%", onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: 0.08, overwrite: true }); } });
    $$(".rv-img").forEach(function (el) { gsap.to(el, { clipPath: "inset(0% 0% 0% 0% round 30px)", duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%" } }); });
    // parallax
    $$("[data-par]").forEach(function (el) { var k = parseFloat(el.getAttribute("data-par")); gsap.fromTo(el, { yPercent: -k * 50 }, { yPercent: k * 50, ease: "none", scrollTrigger: { trigger: el.parentNode, start: "top bottom", end: "bottom top", scrub: true } }); });
    // hero entrance
    var stickWrap = $(".stick");
    if (stickWrap) { gsap.from(stickWrap, { y: 120, rotate: -8, opacity: 0, duration: 1.6, ease: "expo.out", delay: 0.2 }); gsap.to(stickWrap, { y: -14, duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1.8 }); gsap.from(".hero__side > *", { y: 40, opacity: 0, duration: 1.2, ease: "expo.out", stagger: 0.1, delay: 0.45 }); gsap.from(".spectrum", { y: 50, opacity: 0, duration: 1.2, ease: "expo.out", delay: 0.6 }); }
    // horizontal real-skin rail (desktop)
    var skin = $("[data-hscroll]");
    if (skin && matchMedia("(min-width: 961px)").matches) {
      var tr = $(".skin__track", skin);
      gsap.to(tr, { x: function () { return -(tr.scrollWidth - innerWidth); }, ease: "none", scrollTrigger: { trigger: skin, start: "top top", end: function () { return "+=" + (tr.scrollWidth - innerWidth); }, pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1, refreshPriority: 10 } });
      ScrollTrigger.sort(); ScrollTrigger.refresh();
    } else if (skin) { skin.style.overflowX = "auto"; skin.style.scrollSnapType = "x mandatory"; $$(".face", skin).forEach(function (f) { f.style.scrollSnapAlign = "center"; }); }
    // tilt on product cards (desktop)
    if (matchMedia("(pointer: fine)").matches) $$(".pc__stage, .set__stage").forEach(function (el) {
      var img = $(".cut, img", el); if (!img) return;
      el.addEventListener("mousemove", function (e) { var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; gsap.to(img, { rotateY: x * 16, rotateX: -y * 12, x: x * 14, duration: 0.8, ease: "expo.out", transformPerspective: 700 }); });
      el.addEventListener("mouseleave", function () { gsap.to(img, { rotateY: 0, rotateX: 0, x: 0, duration: 1, ease: "expo.out" }); });
    });
    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
  } else {
    $$("[data-hscroll]").forEach(function (s) { s.style.overflowX = "auto"; });
  }

  // magnetic buttons + cursor (desktop)
  if (matchMedia("(pointer: fine)").matches && !reduce) {
    $$("[data-mag]").forEach(function (b) {
      b.addEventListener("mousemove", function (e) { var r = b.getBoundingClientRect(); b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * 0.22) + "px," + ((e.clientY - r.top - r.height / 2) * 0.3) + "px)"; });
      b.addEventListener("mouseleave", function () { b.style.transform = ""; });
    });
    var cur = document.createElement("div"); cur.className = "cursor"; cur.innerHTML = "<span></span>"; document.body.appendChild(cur);
    var cx = 0, cy = 0, tx = 0, ty = 0;
    window.addEventListener("mousemove", function (e) { tx = e.clientX; ty = e.clientY; cur.classList.add("on"); var t = e.target.closest ? e.target.closest("[data-cursor]") : null; cur.classList.toggle("big", !!t); $("span", cur).textContent = t ? t.getAttribute("data-cursor") : ""; }, { passive: true });
    document.addEventListener("mouseleave", function () { cur.classList.remove("on"); });
    (function loop() { cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2; cur.style.transform = "translate(" + cx + "px," + cy + "px)"; requestAnimationFrame(loop); })();
  }
})();
