/* Tint N Tools · Wholesale store demo. Nothing is sent or saved except the cart in this browser. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var money = function (n) { return "$" + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ","); };
  var FREE_SHIP = 500, TIER = 0.10;

  /* ---- Simple product illustrations (stand-ins until Moe's tool photos go in) ---- */
  var ART = {
    film: '<svg viewBox="0 0 120 120"><defs><linearGradient id="gf" x1="0" x2="1"><stop offset="0" stop-color="#2a2a30"/><stop offset=".5" stop-color="#55555e"/><stop offset="1" stop-color="#1a1a1f"/></linearGradient></defs><rect x="18" y="38" width="84" height="44" rx="6" fill="url(#gf)"/><ellipse cx="18" cy="60" rx="8" ry="22" fill="#3a3a42"/><ellipse cx="18" cy="60" rx="3.5" ry="9" fill="#111"/><path d="M102 50 L114 104 L60 104 L60 82 L102 82 Z" fill="#ff4d00" opacity=".55"/><rect x="40" y="52" width="40" height="5" rx="2" fill="#ff4d00"/></svg>',
    squeegee: '<svg viewBox="0 0 120 120"><rect x="22" y="40" width="76" height="46" rx="10" fill="#1f5fff" transform="rotate(-12 60 63)"/><rect x="22" y="78" width="76" height="8" rx="3" fill="#f3f1ec" opacity=".85" transform="rotate(-12 60 63)"/><rect x="44" y="50" width="32" height="5" rx="2" fill="#fff" opacity=".4" transform="rotate(-12 60 63)"/></svg>',
    blade: '<svg viewBox="0 0 120 120"><rect x="16" y="52" width="58" height="18" rx="9" fill="#ff4d00"/><rect x="24" y="57" width="26" height="8" rx="4" fill="#111" opacity=".5"/><path d="M72 52 L106 60 L72 70 Z" fill="#cfd2d8"/><path d="M72 52 L106 60 L72 60 Z" fill="#fff" opacity=".6"/></svg>',
    heat: '<svg viewBox="0 0 120 120"><rect x="20" y="38" width="66" height="28" rx="12" fill="#2b2b31"/><rect x="82" y="44" width="22" height="16" rx="3" fill="#9a9aa2"/><path d="M38 64 L54 64 L48 100 L34 100 Z" fill="#ff4d00"/><circle cx="34" cy="52" r="6" fill="#111"/><path d="M108 46 q6 6 0 12 M112 42 q9 10 0 20" stroke="#ff7a2e" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
    clean: '<svg viewBox="0 0 120 120"><rect x="40" y="40" width="40" height="64" rx="10" fill="#e9eef7" opacity=".9"/><rect x="40" y="62" width="40" height="24" fill="#1f5fff"/><rect x="50" y="22" width="20" height="20" rx="3" fill="#2b2b31"/><path d="M70 28 L92 24 L92 34 L70 34 Z" fill="#ff4d00"/><circle cx="100" cy="26" r="2" fill="#9ad"/><circle cx="104" cy="32" r="1.6" fill="#9ad"/></svg>',
    kit: '<svg viewBox="0 0 120 120"><rect x="16" y="44" width="88" height="56" rx="8" fill="#26262c"/><rect x="16" y="44" width="88" height="14" rx="6" fill="#ff4d00"/><rect x="48" y="34" width="24" height="12" rx="4" fill="none" stroke="#9a9aa2" stroke-width="4"/><rect x="30" y="68" width="18" height="22" rx="3" fill="#1f5fff"/><rect x="54" y="70" width="10" height="20" rx="3" fill="#cfd2d8"/><rect x="70" y="68" width="20" height="22" rx="3" fill="#3a3a42"/></svg>'
  };

  var P = [
    { id: "TNT-CER-IR60", cat: "film", n: "Ceramic IR film · 60\" × 100'", m: "5 / 15 / 20 / 35 / 50% VLT", r: 389, t: 299, tag: "Best seller" },
    { id: "TNT-CER-40", cat: "film", n: "Nano ceramic film · 40\" × 100'", m: "Lifetime warranty film", r: 259, t: 189 },
    { id: "TNT-CAR-40", cat: "film", n: "Carbon film · 40\" × 100'", m: "Matte, no signal fade", r: 149, t: 104 },
    { id: "TNT-SQ-BLU", cat: "squeegee", n: "Blue max squeegee", m: "Medium-hard, 4\"", r: 9.5, t: 5.9, tag: "Pros' pick" },
    { id: "TNT-SQ-CARD", cat: "squeegee", n: "Felt-edge hard card · 3 pack", m: "Scratch-free finishing", r: 14, t: 8.75 },
    { id: "TNT-SQ-CONQ", cat: "squeegee", n: "Conqueror long-reach tool", m: "For dash & rear deck", r: 22, t: 14.5 },
    { id: "TNT-KNF-PRO", cat: "blade", n: "Snap-off knife · 30° pro", m: "Stainless, auto-lock", r: 18, t: 11.5 },
    { id: "TNT-BLD-100", cat: "blade", n: "30° snap blades · 100 pack", m: "Carbon steel, 9 mm", r: 24, t: 14.9, tag: "Reorder" },
    { id: "TNT-HG-1800", cat: "heat", n: "Heat gun 1800W · digital", m: "LCD temp, 2 nozzles", r: 119, t: 82 },
    { id: "TNT-SLP-1G", cat: "clean", n: "Slip solution concentrate · 1 gal", m: "Makes 64 gal", r: 32, t: 19.5 },
    { id: "TNT-SCR-6", cat: "clean", n: "6\" glass scraper + 10 blades", m: "Pre-clean prep", r: 16, t: 9.9 },
    { id: "TNT-KIT-PRO", cat: "kit", n: "Pro install kit · 24 pieces", m: "Everything for one bay", r: 189, t: 129, tag: "Bundle" }
  ];
  var byId = {}; P.forEach(function (p) { byId[p.id] = p; });
  var UPSELL = ["TNT-BLD-100", "TNT-SQ-CARD", "TNT-SLP-1G", "TNT-SCR-6", "TNT-SQ-BLU", "TNT-KNF-PRO"];

  /* ---- state ---- */
  var cart = {};
  try { cart = JSON.parse(localStorage.getItem("tnt-ws-cart") || "{}"); } catch (e) { cart = {}; }
  var logged = sessionStorage.getItem("tnt-ws-in") === "1";
  var cat = "all", q = "";

  /* ---- toast ---- */
  var tt;
  function toast(m) { var t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove("show"); }, 3000); }

  /* ---- login ---- */
  function setLogged(name) {
    logged = true; sessionStorage.setItem("tnt-ws-in", "1");
    document.body.classList.add("logged");
    $("#acct").classList.add("in"); $("#acctTxt").textContent = name || "My account";
    $("#lcName").textContent = name || "Pro";
    $("#loginForm").hidden = true; $("#lcDone").hidden = false;
  }
  if (logged) setLogged(sessionStorage.getItem("tnt-ws-name"));
  $("#loginForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var em = $("#lgEmail"), pw = $("#lgPass"), ok = true;
    [em, pw].forEach(function (i) { i.classList.remove("err"); });
    if (!/\S+@\S+\.\S+/.test(em.value)) { em.classList.add("err"); ok = false; }
    if (pw.value.length < 1) { pw.classList.add("err"); ok = false; }
    if (!ok) { toast("Enter any email and password to try the demo."); return; }
    var nm = em.value.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, function (c) { return c.toUpperCase(); });
    sessionStorage.setItem("tnt-ws-name", nm);
    setLogged(nm); toast("Logged in. Trade prices unlocked.");
  });
  $("#guestBtn").addEventListener("click", function () { setLogged("Guest"); toast("Guest preview: trade prices unlocked."); setTimeout(function () { $("#shop").scrollIntoView({ behavior: "smooth" }); }, 500); });

  /* ---- count-up stats ---- */
  $$("[data-count]").forEach(function (el) {
    var end = +el.dataset.count, s = null;
    function step(ts) { if (!s) s = ts; var k = Math.min((ts - s) / 1400, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); }
    setTimeout(function () { requestAnimationFrame(step); }, 400);
  });

  /* ---- catalog ---- */
  var qtys = {};
  function card(p) {
    var off = Math.round((1 - p.t / p.r) * 100);
    qtys[p.id] = qtys[p.id] || 1;
    return '<article class="p" data-id="' + p.id + '">' +
      '<div class="p-img">' + ART[p.cat] + (p.tag ? '<span class="p-tag' + (p.tag === "Reorder" ? " alt" : "") + '">' + p.tag + "</span>" : "") + "</div>" +
      '<div class="p-b"><span class="p-sku">' + p.id + '</span><h3 class="p-name">' + p.n + '</h3><p class="p-meta">' + p.m + "</p>" +
      '<div class="p-price"><b>' + money(p.t) + "</b><s>" + money(p.r) + "</s><em>−" + off + "%</em></div>" +
      '<div class="p-act"><div class="qty"><button type="button" data-d="-1" aria-label="Less">−</button><span>' + qtys[p.id] + '</span><button type="button" data-d="1" aria-label="More">+</button></div>' +
      '<button type="button" class="add">Add to order</button></div></div></article>';
  }
  function render() {
    var list = P.filter(function (p) {
      return (cat === "all" || p.cat === cat) && (!q || (p.n + " " + p.id + " " + p.m).toLowerCase().indexOf(q) > -1);
    });
    $("#grid").innerHTML = list.length ? list.map(card).join("") : '<p class="empty">No tools match “' + q.replace(/</g, "&lt;") + '”.</p>';
    reveal();
  }
  function reveal() {
    var cards = $$(".p:not(.in)");
    if (!("IntersectionObserver" in window)) { cards.forEach(function (c) { c.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { var i = cards.indexOf(e.target); setTimeout(function () { e.target.classList.add("in"); }, (i % 4) * 70); io.unobserve(e.target); } });
    }, { threshold: .12 });
    cards.forEach(function (c) { io.observe(c); });
  }
  $("#filters").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    $$("#filters button").forEach(function (x) { x.classList.toggle("on", x === b); });
    cat = b.dataset.cat; render();
  });
  $("#q").addEventListener("input", function (e) { q = e.target.value.trim().toLowerCase(); render(); });
  $("#grid").addEventListener("click", function (e) {
    var a = e.target.closest(".p"); if (!a) return; var id = a.dataset.id;
    var d = e.target.closest("[data-d]");
    if (d) { qtys[id] = Math.max(1, qtys[id] + +d.dataset.d); $(".qty span", a).textContent = qtys[id]; return; }
    var add = e.target.closest(".add");
    if (add) {
      if (!logged) { toast("Log in (or preview as a guest) to order at trade prices."); $("#login").scrollIntoView({ behavior: "smooth" }); return; }
      addTo(id, qtys[id]); add.textContent = "Added ✓"; add.classList.add("done");
      setTimeout(function () { add.textContent = "Add to order"; add.classList.remove("done"); }, 1400);
      openCart();
    }
  });

  /* ---- cart ---- */
  function save() { try { localStorage.setItem("tnt-ws-cart", JSON.stringify(cart)); } catch (e) {} }
  function addTo(id, n) { cart[id] = (cart[id] || 0) + n; save(); drawCart(); var b = $("#cartBtn"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }
  function drawCart() {
    var ids = Object.keys(cart).filter(function (k) { return byId[k] && cart[k] > 0; });
    var count = 0, sub = 0;
    ids.forEach(function (k) { count += cart[k]; sub += byId[k].t * cart[k]; });
    $("#cartN").textContent = count;
    $("#cartCount").textContent = count + (count === 1 ? " item" : " items");
    $("#cartBody").innerHTML = ids.length ? ids.map(function (k) {
      var p = byId[k];
      return '<div class="ci" data-id="' + k + '"><div class="ci-img">' + ART[p.cat] + '</div><div><p class="ci-n">' + p.n + '</p><p class="ci-s">' + k + " · " + money(p.t) + ' ea</p><div class="qty"><button type="button" data-d="-1" aria-label="Less">−</button><span>' + cart[k] + '</span><button type="button" data-d="1" aria-label="More">+</button></div></div><div class="ci-r"><b>' + money(p.t * cart[k]) + '</b><button type="button" class="ci-rm">Remove</button></div></div>';
    }).join("") : '<div class="cart-empty"><p>Your order is empty.</p><a href="#shop" class="btn btn-ghost js-close">Browse tools</a></div>';
    var save$ = sub * TIER, tot = sub - save$;
    $("#sub").textContent = money(sub); $("#save").textContent = "−" + money(save$); $("#tot").textContent = money(tot);
    $("#tierRow").style.display = sub ? "" : "none";
    var left = FREE_SHIP - tot, ship = $(".ship");
    ship.classList.toggle("got", left <= 0);
    $("#shipTxt").innerHTML = left > 0 ? "Add <b>" + money(left) + "</b> more for free shipping" : "<b>Free shipping unlocked</b>. Nice order!";
    $("#shipFill").style.width = Math.min(100, (tot / FREE_SHIP) * 100) + "%";
    var ups = UPSELL.filter(function (k) { return !cart[k]; }).slice(0, 4);
    $(".ups").style.display = ups.length ? "" : "none";
    $("#upsRow").innerHTML = ups.map(function (k) {
      var p = byId[k];
      return '<div class="up" data-id="' + k + '"><div class="up-img">' + ART[p.cat] + '</div><p class="up-n">' + p.n + '</p><div class="up-f"><b>' + money(p.t) + '</b><button type="button" class="up-add" aria-label="Add ' + p.n + '">+</button></div></div>';
    }).join("");
  }
  $("#cartBody").addEventListener("click", function (e) {
    var row = e.target.closest(".ci");
    if (e.target.closest(".js-close")) { closeCart(); return; }
    if (!row) return; var id = row.dataset.id;
    var d = e.target.closest("[data-d]");
    if (d) { cart[id] = Math.max(0, cart[id] + +d.dataset.d); if (!cart[id]) delete cart[id]; save(); drawCart(); }
    if (e.target.closest(".ci-rm")) { delete cart[id]; save(); drawCart(); }
  });
  $("#upsRow").addEventListener("click", function (e) {
    var b = e.target.closest(".up-add"); if (!b) return;
    var id = b.closest(".up").dataset.id; addTo(id, 1); toast(byId[id].n + " added.");
  });
  function openCart() { $("#cart").classList.add("on"); $("#scrim").classList.add("on"); $("#cart").setAttribute("aria-hidden", "false"); document.body.classList.add("lock"); }
  function closeCart() { $("#cart").classList.remove("on"); $("#scrim").classList.remove("on"); $("#cart").setAttribute("aria-hidden", "true"); document.body.classList.remove("lock"); }
  $("#cartBtn").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  $("#scrim").addEventListener("click", closeCart);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeCart(); });
  $("#checkout").addEventListener("click", function () {
    if (!Object.keys(cart).length) { toast("Add a tool first."); return; }
    toast("Demo: this goes to your store's secure checkout.");
  });

  /* ---- quick reorder ---- */
  $("#quickForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var msg = $("#quickMsg"); msg.classList.remove("bad");
    if (!logged) { setLogged("Guest"); }
    var added = 0, bad = [];
    $("#quickTxt").value.split(/\n+/).forEach(function (line) {
      line = line.trim(); if (!line) return;
      var m = line.split(/[,\s]+/), sku = (m[0] || "").toUpperCase(), n = parseInt(m[1], 10) || 1;
      if (byId[sku]) { addTo(sku, n); added += n; } else bad.push(sku);
    });
    if (added) { msg.textContent = added + " items added to your order." + (bad.length ? " Unknown: " + bad.join(", ") : ""); openCart(); }
    else { msg.textContent = "No matching SKUs. Try TNT-BLD-100, 2"; msg.classList.add("bad"); }
  });

  /* ---- apply ---- */
  $("#applyForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var req = $$("[required]", this), ok = req.every(function (i) { return i.value.trim(); });
    req.forEach(function (i) { i.classList.toggle("err", !i.value.trim()); });
    var m = $("#applyMsg"); m.classList.toggle("bad", !ok);
    m.textContent = ok ? "Thanks! (Demo) We'd review this and email you within 1 business day." : "Please fill in your name, shop and email.";
  });

  $("#yr").textContent = new Date().getFullYear();
  render(); drawCart();
})();
