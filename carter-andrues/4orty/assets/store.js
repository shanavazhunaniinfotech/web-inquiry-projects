/* =========================================================
   4ORTY — shared store logic for the collection and product pages
   (catalogue, cart drawer shared with the homepage, header, menu, toast)
   Paths: pages live one folder down, so assets resolve via BASE = "../".
   ========================================================= */
window.FOURTY = (function () {
  "use strict";
  var BASE = "../";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* Collection 001 — concept catalogue. Prices are placeholders. */
  var PRODUCTS = [
    {
      id: "cap", name: "The Tour Cap", price: 65, kicker: "Hero piece · Accessories", cats: ["accessories", "men", "women"],
      spec: "Structured, curved brim, laser-perforated", flag: "Hero piece", sizes: ["One size"],
      colors: [ { name: "Phthalo", hex: "#293D32", img: "assets/tour-cap-phthalo.jpg" }, { name: "Chalk", hex: "#F1EFE8", img: "assets/tour-cap-chalk.jpg" } ],
      gallery: ["assets/tour-cap-detail.jpg"],
      story: "Our signature piece. A structured six-panel performance cap with a pre-curved brim, laser-perforated side panels for airflow and the 40 monogram in clean, raised embroidery.",
      details: ["Structured six-panel crown, pre-curved brim", "Laser-perforated side panels for airflow", "40 monogram in raised embroidery", "Adjustable back strap with metal hardware", "Moisture-wicking interior sweatband"],
      fabric: "Performance twill. Spot clean only. Do not machine wash or tumble dry. Reshape while damp.",
      fit: "One size, adjustable. Fits most head sizes from 54 to 61 cm."
    },
    {
      id: "polo", name: "Heritage Performance Polo", price: 145, kicker: "Polos", cats: ["men"],
      spec: "Tailored technical piqué", flag: "New", sizes: ["S", "M", "L", "XL"],
      colors: [ { name: "Phthalo", hex: "#293D32", img: "assets/heritage-polo-phthalo.jpg" }, { name: "Mineral", hex: "#64766B", img: "assets/heritage-polo-mineral.jpg" } ],
      gallery: ["assets/heritage-polo-detail.jpg"],
      story: "A tailored tennis polo cut from a fine technical piqué. It breathes through a long rally and still looks sharp in the clubhouse afterwards.",
      details: ["Tailored fit with a clean, flat-knit collar", "Two-button placket with tonal buttons", "40 monogram embroidered at the chest", "Woven 4ORTY neck label", "Breathable technical piqué that keeps its shape"],
      fabric: "Technical piqué. Machine wash cold, inside out. Do not tumble dry. Cool iron if needed.",
      fit: "Tailored fit. Take your usual size; size up for a more relaxed look."
    },
    {
      id: "jacket", name: "Club Jacket", price: 295, kicker: "Outerwear", cats: ["men", "women"],
      spec: "Stand collar, zip, contrast detailing", flag: "New", sizes: ["XS", "S", "M", "L", "XL"],
      colors: [ { name: "Chalk", hex: "#F1EFE8", img: "assets/club-jacket-chalk.jpg" } ],
      gallery: ["assets/club-jacket-detail.jpg", "assets/hero-club-jacket.jpg"],
      story: "A refined club jacket with a stand collar, smooth zip and contrast detailing. Light enough for the warm-up, polished enough for everything after.",
      details: ["Refined stand collar with contrast trim", "Full-length smooth zip", "40 monogram embroidered at the chest", "Relaxed, easy fit through the body", "Lightweight, packable shell"],
      fabric: "Lightweight technical shell. Machine wash cold, gentle cycle. Hang to dry.",
      fit: "Relaxed fit, unisex sizing. Take your usual size."
    },
    {
      id: "tee", name: "Court Performance Tee", price: 95, kicker: "Performance", cats: ["men", "women"],
      spec: "Breathable athletic jersey", flag: "New", sizes: ["S", "M", "L", "XL"],
      colors: [ { name: "Chalk", hex: "#F1EFE8", img: "assets/court-tee-chalk.jpg" } ],
      gallery: ["assets/court-tee-detail.jpg"],
      story: "A breathable athletic tee made for the court, not a basic cotton tee. Finished with a Phthalo woven 4ORTY label at the hem.",
      details: ["Breathable, quick-drying performance jersey", "Clean crew neck that holds its shape", "Phthalo woven 40 label at the hem", "Athletic fit that moves with you"],
      fabric: "Performance jersey. Machine wash cold. Do not tumble dry.",
      fit: "Athletic fit. Size up for a looser feel."
    }
  ];
  var byId = function (id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; };
  var src = function (path) { return /^assets\//.test(path) ? BASE + path : path; };

  /* ---------------- cart (same storage key as the homepage) ---------------- */
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem("fourty_cart") || "[]") || []; } catch (e) { cart = []; }
  var toastT;
  function toast(t) { var el = $(".toast"); el.textContent = t; el.classList.add("is-show"); clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove("is-show"); }, 2600); }
  function save() { try { localStorage.setItem("fourty_cart", JSON.stringify(cart)); } catch (e) {} }
  function render() {
    var n = 0, t = 0; cart.forEach(function (i) { n += i.qty; t += i.qty * i.price; });
    $$(".bag-count").forEach(function (el) { el.textContent = n; });
    $("#cartTotal").textContent = "$" + t;
    $(".cart__ship em").style.transform = "scaleX(" + Math.min(t / 200, 1) + ")";
    $("#shipMsg").textContent = t >= 200 ? "You've unlocked complimentary shipping" : "$" + (200 - t) + " away from complimentary shipping";
    var ul = $("#cartItems");
    if (!cart.length) { ul.innerHTML = '<li class="cart__empty">Your bag is empty.</li>'; return; }
    ul.innerHTML = cart.map(function (i, k) {
      return '<li><img src="' + src(i.img) + '" alt=""><div><b>' + i.name + "</b><small>" + i.variant + " · Qty " + i.qty + '</small><br><button type="button" class="rm" data-rm="' + k + '">Remove</button></div><span>$' + i.qty * i.price + "</span></li>";
    }).join("");
  }
  function add(item) {
    var f = cart.filter(function (c) { return c.name === item.name && c.variant === item.variant; })[0];
    if (f) f.qty++; else cart.push({ name: item.name, price: item.price, img: item.img, variant: item.variant, qty: 1 });
    save(); render();
    $$(".bag-count").forEach(function (el) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); });
    toast(item.name + " added to your bag");
  }
  function openCart() { document.body.classList.add("cart-open"); $(".cart").setAttribute("aria-hidden", "false"); }
  function closeCart() { document.body.classList.remove("cart-open"); $(".cart").setAttribute("aria-hidden", "true"); }

  function init() {
    render();
    document.addEventListener("click", function (e) {
      var rm = e.target.closest("[data-rm]");
      if (rm) { cart.splice(+rm.getAttribute("data-rm"), 1); save(); render(); return; }
      if (e.target.closest("[data-open-cart]")) { openCart(); return; }
      if (e.target.closest("[data-close-cart]")) { closeCart(); return; }
    });
    var mb = $(".menu-btn"), mm = $(".mmenu");
    function menu(open) {
      if (typeof open !== "boolean") open = mb.getAttribute("aria-expanded") !== "true";
      mb.setAttribute("aria-expanded", String(open)); mm.classList.toggle("is-open", open); mm.setAttribute("aria-hidden", String(!open));
    }
    mb.addEventListener("click", function () { menu(); });
    $$(".mmenu a").forEach(function (l) { l.addEventListener("click", function () { menu(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeCart(); menu(false); } });
    var header = $("#header"), lastY = 0;
    window.addEventListener("scroll", function () {
      var y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 10);
      header.classList.toggle("is-hidden", y > 500 && y > lastY && !document.body.classList.contains("cart-open"));
      lastY = y;
    }, { passive: true });
  }

  return { PRODUCTS: PRODUCTS, byId: byId, src: src, add: add, toast: toast, init: init, $: $, $$: $$ };
})();
