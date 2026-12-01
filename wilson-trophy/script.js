/* Wilson Trophy Co. — CRO concept (homepage + PDP + side cart)
   All products, prices, options and tiers are taken from wilsontrophy.com (Dec 2026). */
(function () {
  "use strict";
  var BASE = document.body.getAttribute("data-base") || "";
  var PAGE = document.body.getAttribute("data-page") || "home";
  var PDP_URL = BASE + "product/";
  var FREE_SHIP = 200, RUSH_FEE = 50;
  var PROD_DAYS = 10, SHIP_DAYS = 5, MIN_RUSH_DAYS = 6; // business days (lead time from the live PDP copy)

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var money = function (n) { return "$" + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ","); };
  var img = function (f) { return BASE + "img/p/" + f; };

  /* ---------- catalogue (real) ---------- */
  var P = [
    { id: "fob-bsb", n: "Figure on Base Trophy Series - Baseball", c: "Trophies", s: ["baseball"], p: 9.08, i: "503g.jpg", b: ["Best seller"], tiers: [[1, 9.08], [100, 8.72], [250, 8.40], [500, 7.95]], custom: true },
    { id: "fob-tball", n: "Figure on Base Trophy Series - Baseball T-Ball", c: "Trophies", s: ["baseball"], p: 9.90, i: "4029-g.jpg", custom: true },
    { id: "f82060", n: "Ball Holder Trophy Series - Baseball", c: "Trophies", s: ["baseball"], p: 12.87, i: "f82060.jpg", custom: true },
    { id: "f-756", n: "Shining Star Soccer Trophy", c: "Trophies", s: ["soccer"], p: 8.19, i: "f756.jpg", b: ["Trending"], custom: true },
    { id: "gt41", n: "Ignite Soccer Resin - F", c: "Resins", s: ["soccer"], p: 6.50, was: 9.99, i: "gt41.jpg", b: ["Sale"], custom: true },
    { id: "spin6-s", n: "Spinning Ball Trophy Series - Soccer", c: "Trophies", s: ["soccer"], p: 13.23, i: "spin6s.jpg", custom: true },
    { id: "wp-333", n: "Riser Trophy Series - Soccer", c: "Trophies", s: ["soccer"], p: 10.53, i: "wp-333.jpg", custom: true },
    { id: "rp89495", n: "3 Star Spinner Trophy Series - Baseball", c: "Trophies", s: ["baseball"], p: 13.16, i: "rp894951.jpg", custom: true },
    { id: "663-g-sft-ll", n: "Astro Star Figure Trophy - Little League Softball", c: "Trophies", s: ["softball"], p: 8.53, i: "663-g-sft-ll.jpg", lic: true, custom: true },
    { id: "llm100", n: "LM100 Little League Medal Series", c: "Medals", s: ["baseball", "medals"], p: 5.27, i: "llm100-g.jpg", lic: true },
    { id: "llm104-fc", n: "Little League Keystone Series Medal - Full Color", c: "Medals", s: ["baseball", "medals"], p: 4.72, i: "llm104-fc.jpg", lic: true },
    { id: "llm106", n: "LLM106 Little League Medal - Baseball Spinner", c: "Medals", s: ["baseball", "medals"], p: 6.59, i: "llm106-g1.jpg", lic: true },
    { id: "llring-chp", n: "Little League Ring Series - CHAMPION", c: "Rings", s: ["baseball", "rings"], p: 12.50, i: "new_ll-gem-ring_champion-front.jpg", lic: true, b: ["Trending"] },
    { id: "llring-bling", n: "Little League White Ring Series - Bling", c: "Rings", s: ["baseball", "rings"], p: 10.50, i: "whitell_ring_square_allgems1.jpg", lic: true },
    { id: "llring-chphp", n: "Little League Home Plate Ring - Champion", c: "Rings", s: ["baseball", "rings"], p: 12.50, i: "llring-chphp.jpg", lic: true },
    { id: "llp203", n: "Little League Tournament Pin - District - New Logo", c: "Pins & Patches", s: ["baseball", "medals"], p: 1.09, i: "llbb-llp203-district.png", lic: true },
    { id: "usy-e64", n: "US Youth Soccer Patch - E64", c: "Pins & Patches", s: ["soccer", "medals"], p: 1.10, i: "USY-E64_1.jpg", usys: true },
    { id: "laser-bat", n: "Laser Bat Trophy Series", c: "Custom Awards", s: ["baseball"], p: 27.50, i: "bat-05-red_3.png", custom: true },
    { id: "scrchp2", n: "SCRCHP2 Series Trophies (3-Post)", c: "Trophies", s: ["soccer"], p: 74.99, i: "SCRCHP2_1.jpg", custom: true },
    { id: "columntrophy", n: "Column Trophy Series - Baseball", c: "Trophies", s: ["baseball"], p: 17.81, i: "atr401a.jpg", custom: true }
  ];
  var byId = {}; P.forEach(function (p) { byId[p.id] = p; });

  /* ---------- storage (best effort) ---------- */
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- dates ---------- */
  function addBiz(d, n) { var x = new Date(d); var c = 0; while (c < n) { x.setDate(x.getDate() + 1); var w = x.getDay(); if (w && w !== 6) c++; } return x; }
  function bizBetween(a, b) { var x = new Date(a), c = 0; x.setHours(0, 0, 0, 0); var t = new Date(b); t.setHours(0, 0, 0, 0); while (x < t) { x.setDate(x.getDate() + 1); var w = x.getDay(); if (w && w !== 6) c++; } return c; }
  function fmt(d) { return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }); }
  function iso(d) { var z = new Date(d.getTime() - d.getTimezoneOffset() * 60000); return z.toISOString().slice(0, 10); }
  var TODAY = new Date(); TODAY.setHours(0, 0, 0, 0);
  var STD_DATE = addBiz(TODAY, PROD_DAYS + SHIP_DAYS);
  var RUSH_DATE = addBiz(TODAY, MIN_RUSH_DAYS);
  /* returns {k:'ok'|'rush'|'call', html} */
  function judge(val) {
    if (!val) return null;
    var d = new Date(val + "T00:00:00");
    if (d < TODAY) return { k: "call", html: "That date has passed — pick your event date." };
    var biz = bizBetween(TODAY, d);
    if (d >= STD_DATE) {
      var orderBy = new Date(d); var c = 0; while (c < PROD_DAYS + SHIP_DAYS) { orderBy.setDate(orderBy.getDate() - 1); var w = orderBy.getDay(); if (w && w !== 6) c++; }
      return { k: "ok", html: "<b>You're on time.</b> Order by <b>" + fmt(orderBy) + "</b> for standard delivery — no rush fee." };
    }
    if (biz >= MIN_RUSH_DAYS) return { k: "rush", html: "<b>Tight, but doable.</b> Choose a rush in-hands date at checkout (+$" + RUSH_FEE + " per order)." };
    return { k: "call", html: "<b>That's very soon.</b> Call <a href='tel:18006355005'>1-800-635-5005</a> — we'll tell you what can ship in time." };
  }
  function setMin(inp) { if (inp) { inp.min = iso(TODAY); } }

  /* ---------- announcement ---------- */
  var annSpans = $$(".ann__rot > span"), annI = 0;
  if (annSpans.length > 1) setInterval(function () { annSpans[annI].classList.remove("on"); annI = (annI + 1) % annSpans.length; annSpans[annI].classList.add("on"); }, 4200);

  /* ---------- header ---------- */
  var hdr = $(".hdr");
  window.addEventListener("scroll", function () { if (hdr) hdr.classList.toggle("scrolled", window.scrollY > 10); }, { passive: true });
  var burger = $(".burger");
  if (burger) burger.addEventListener("click", function () { var n = $(".nav"); var o = n.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });

  /* ---------- search suggestions ---------- */
  var sIn = $(".search input"), sSug = $(".search__sug");
  if (sIn && sSug) {
    var renderSug = function () {
      var q = sIn.value.trim().toLowerCase();
      var list = q ? P.filter(function (p) { return (p.n + " " + p.c + " " + p.s.join(" ")).toLowerCase().indexOf(q) > -1; }).slice(0, 5)
                   : P.filter(function (p) { return p.b; }).slice(0, 4);
      sSug.innerHTML = '<div class="tag">' + (q ? (list.length ? "Products" : "No exact match") : "Popular right now") + "</div>" +
        list.map(function (p) { return '<a href="' + PDP_URL + '"><img src="' + img(p.i) + '" alt=""><span>' + p.n + "<small>" + p.c + " · " + money(p.p) + "</small></span></a>"; }).join("") +
        (q && !list.length ? '<a href="#quote"><span>Can\'t find it? <small>Get a custom quote — we make it.</small></span></a>' : "");
      sSug.classList.add("open");
    };
    sIn.addEventListener("focus", renderSug);
    sIn.addEventListener("input", renderSug);
    document.addEventListener("click", function (e) { if (!e.target.closest(".search")) sSug.classList.remove("open"); });
    $(".search").addEventListener("submit", function (e) { e.preventDefault(); renderSug(); });
  }

  /* ---------- toast ---------- */
  var toastEl = document.createElement("div"); toastEl.className = "toast"; toastEl.setAttribute("role", "status");
  document.body.appendChild(toastEl); var tT;
  function toast(m) { toastEl.innerHTML = '<svg class="icon"><use href="#i-check"/></svg>' + m; toastEl.classList.add("on"); clearTimeout(tT); tT = setTimeout(function () { toastEl.classList.remove("on"); }, 2400); }

  /* ======================================================================
     SIDE CART
     ====================================================================== */
  var cart = store.get("wtc_cart", []);
  var cartDate = store.get("wtc_date", "");
  var cartEl = $("#cart"), scrim = $(".scrim");
  function unitFor(line) {
    var p = byId[line.id]; var base = p.p;
    if (p.tiers) { p.tiers.forEach(function (t) { if (line.q >= t[0]) base = t[1]; }); }
    return base + (line.add || 0);
  }
  function nextTier(line) {
    var p = byId[line.id]; if (!p.tiers) return null;
    for (var i = 0; i < p.tiers.length; i++) if (line.q < p.tiers[i][0]) return p.tiers[i];
    return null;
  }
  function totals() {
    var sub = 0, save = 0, rush = 0;
    cart.forEach(function (l) { var u = unitFor(l); sub += u * l.q; var full = byId[l.id].p + (l.add || 0); save += (full - u) * l.q; if (l.rush) rush = RUSH_FEE; });
    return { sub: sub, save: save, rush: rush, tot: sub + rush, count: cart.reduce(function (a, l) { return a + l.q; }, 0), lines: cart.length };
  }
  function saveCart() { store.set("wtc_cart", cart); }
  function addToCart(item, silent) {
    var key = item.id + "|" + JSON.stringify(item.opts || []);
    var ex = cart.filter(function (l) { return l.key === key; })[0];
    if (ex) ex.q += item.q; else cart.push({ key: key, id: item.id, q: item.q, opts: item.opts || [], add: item.add || 0, rush: !!item.rush });
    if (item.date) cartDate = item.date;
    saveCart(); renderCart();
    var cc = $$(".cart-count"); cc.forEach(function (c) { c.classList.add("bump"); setTimeout(function () { c.classList.remove("bump"); }, 300); });
    if (!silent) openCart();
  }
  function openCart() { if (!cartEl) return; cartEl.classList.add("on"); scrim.classList.add("on"); cartEl.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; setTimeout(function () { var c = $(".cart__close"); if (c) c.focus(); }, 300); }
  function closeCart() { if (!cartEl) return; cartEl.classList.remove("on"); scrim.classList.remove("on"); cartEl.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; }
  /* upsell logic: complete the podium — pins/patches/medals that match what's in the cart */
  function upsells() {
    var inCart = {}; cart.forEach(function (l) { inCart[l.id] = 1; });
    var sports = {}; cart.forEach(function (l) { byId[l.id].s.forEach(function (s) { sports[s] = 1; }); });
    var pool = [];
    if (sports.baseball || sports.softball || !cart.length) pool.push(["llp203", "Team pin"], ["llm100", "Pairs with trophy"], ["llring-chp", "Champions"], ["llm104-fc", "Full color"]);
    if (sports.soccer) pool.push(["usy-e64", "Team patch"], ["gt41", "On sale"], ["f-756", "Coach award"]);
    pool.push(["llring-bling", "Fan favorite"], ["llm106", "Spinner medal"]);
    var seen = {}; return pool.filter(function (x) { if (inCart[x[0]] || seen[x[0]]) return false; seen[x[0]] = 1; return true; }).slice(0, 6);
  }
  function renderCart() {
    var t = totals();
    $$(".cart-count").forEach(function (c) { c.textContent = t.count; c.style.display = t.count ? "grid" : "none"; });
    if (!cartEl) return;
    $(".cart__h sup", cartEl).textContent = t.count;
    var ship = $(".ship", cartEl), left = Math.max(0, FREE_SHIP - t.sub);
    ship.classList.toggle("done", left === 0);
    $(".ship p", cartEl).innerHTML = '<svg class="icon"><use href="#i-truck"/></svg>' + (left === 0 ? "<span>You've unlocked <b>FREE delivery</b> on this order</span>" : "<span>You're <b>" + money(left) + "</b> away from <b>free delivery</b></span>");
    $(".ship__bar i", cartEl).style.width = Math.min(100, t.sub / FREE_SHIP * 100) + "%";
    var body = $(".cart__body", cartEl);
    if (!cart.length) {
      body.innerHTML = '<div class="cart__empty"><div class="em"><svg class="icon"><use href="#i-trophy"/></svg></div><h3>Your cart is empty</h3><p>Most teams start with a trophy, then add medals or pins for every player.</p><a class="btn btn--ink btn--sm" href="' + PDP_URL + '">Shop the #1 baseball trophy</a></div>' + upsellHTML();
    } else {
      body.innerHTML = cart.map(function (l, i) {
        var p = byId[l.id], u = unitFor(l), nt = nextTier(l);
        var nudge = nt ? '<div class="line__nudge"><span>Add <b>' + (nt[0] - l.q) + "</b> more → " + money(nt[1] + (l.add || 0)) + '/ea</span><button data-tier="' + i + '" data-to="' + nt[0] + '">Update</button></div>' : "";
        return '<div class="line"><div class="line__img"><img src="' + img(p.i) + '" alt=""></div><div><div class="line__t"><b>' + p.n + '</b><span class="pr">' + money(u * l.q) + '</span></div><div class="line__opts">' +
          l.opts.map(function (o) { return "<span>" + o + "</span>"; }).join("") + "<span>" + money(u) + " each" + (l.rush ? " · Rush" : "") + '</span></div><div class="line__ctl"><div class="stepper"><button data-dec="' + i + '" aria-label="Decrease">−</button><input type="number" min="1" value="' + l.q + '" data-q="' + i + '" aria-label="Quantity"><button data-inc="' + i + '" aria-label="Increase">+</button></div><button class="line__rm" data-rm="' + i + '">Remove</button></div></div>' + nudge + "</div>";
      }).join("") + dateHTML() + upsellHTML();
      var di = $(".cart__date input", body); setMin(di);
      if (di) { di.value = cartDate; showCartDate(); di.addEventListener("change", function () { cartDate = di.value; store.set("wtc_date", cartDate); showCartDate(); }); }
    }
    var f = $(".cart__f", cartEl);
    f.innerHTML = cart.length ? '<div class="sumrow"><span>Subtotal</span><span>' + money(t.sub) + "</span></div>" +
      (t.save > 0 ? '<div class="sumrow save"><span>Team bulk savings</span><span>−' + money(t.save) + "</span></div>" : "") +
      (t.rush ? '<div class="sumrow"><span>Rush in-hands date</span><span>' + money(t.rush) + "</span></div>" : "") +
      '<div class="sumrow"><span>Delivery</span><span>' + (t.sub >= FREE_SHIP ? '<b style="color:var(--green)">FREE</b>' : "Calculated at checkout") + "</span></div>" +
      '<div class="sumrow tot"><span>Total</span><span>' + money(t.tot) + '</span></div><a class="btn btn--red btn--block" href="#" data-checkout><svg class="icon"><use href="#i-lock"/></svg>Secure checkout · ' + money(t.tot) + '</a><div class="cart__trust"><span><svg class="icon"><use href="#i-shield"/></svg>Secure payment</span><span><svg class="icon"><use href="#i-phone"/></svg>1-800-635-5005</span><span><svg class="icon"><use href="#i-upload"/></svg>Name lists welcome</span></div>'
      : '<a class="btn btn--ink btn--block" href="' + BASE + '#best">Browse best sellers</a>';
  }
  function dateHTML() {
    return '<div class="cart__date"><svg class="icon"><use href="#i-cal"/></svg><div style="flex:1"><b>When do you need it in hand?</b>We\'ll make sure your awards arrive before your event.<input type="date" aria-label="In-hands date"><div class="res"></div></div></div>';
  }
  function showCartDate() {
    var r = $(".cart__date .res"); if (!r) return; var j = judge(cartDate);
    r.className = "res " + (j ? j.k : ""); r.innerHTML = j ? j.html : "";
  }
  function upsellHTML() {
    var u = upsells(); if (!u.length) return "";
    return '<div class="ups"><div class="ups__h"><div><b>' + (cart.length ? "Complete the podium" : "Team favorites") + '</b><br><small>Every player gets something to keep</small></div><div class="ups__nav"><button data-ups="-1" aria-label="Previous"><svg class="icon" style="width:16px;height:16px"><use href="#i-left"/></svg></button><button data-ups="1" aria-label="Next"><svg class="icon" style="width:16px;height:16px"><use href="#i-right"/></svg></button></div></div><div class="ups__track">' +
      u.map(function (x) { var p = byId[x[0]]; return '<div class="up"><div class="im"><span class="why">' + x[1] + '</span><img src="' + img(p.i) + '" alt="" loading="lazy"></div><b>' + p.n + '</b><div class="row"><span>' + money(p.p) + '</span><button class="add" data-up="' + p.id + '"><svg class="icon" style="width:14px;height:14px"><use href="#i-plus"/></svg>Add</button></div></div>'; }).join("") + "</div></div>";
  }
  if (cartEl) {
    cartEl.addEventListener("click", function (e) {
      var b = e.target.closest("button,a"); if (!b) return;
      var d = b.dataset;
      if (b.classList.contains("cart__close")) return closeCart();
      if (d.inc) { cart[+d.inc].q++; }
      else if (d.dec) { cart[+d.dec].q = Math.max(1, cart[+d.dec].q - 1); }
      else if (d.rm) { cart.splice(+d.rm, 1); }
      else if (d.tier) { cart[+d.tier].q = +d.to; toast("Bulk price unlocked"); }
      else if (d.up) { addToCart({ id: d.up, q: 1, opts: ["Added from cart"] }, true); toast("Added to your order"); return; }
      else if (d.ups) { var tr = $(".ups__track", cartEl); tr.scrollBy({ left: +d.ups * tr.clientWidth * .5, behavior: "smooth" }); return; }
      else if (d.checkout !== undefined) { e.preventDefault(); toast("Concept demo — this goes to Magento checkout"); return; }
      else return;
      saveCart(); renderCart();
    });
    cartEl.addEventListener("change", function (e) { var d = e.target.dataset; if (d.q) { cart[+d.q].q = Math.max(1, parseInt(e.target.value, 10) || 1); saveCart(); renderCart(); } });
    scrim.addEventListener("click", closeCart);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeCart(); closePop(); } });
    $$("[data-open-cart]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); openCart(); }); });
  }
  renderCart();

  /* ---------- product card ---------- */
  function cardHTML(p) {
    var badges = (p.b || []).map(function (b) { return '<span class="badge ' + (b === "Sale" ? "badge--red" : b === "Best seller" ? "badge--gold" : "") + '">' + b + "</span>"; }).join("");
    if (p.lic) badges += '<span class="badge badge--line">Little League®</span>';
    if (p.usys) badges += '<span class="badge badge--line">US Youth Soccer</span>';
    var low = p.tiers ? '<div class="card__bulk"><svg class="icon" style="width:15px;height:15px"><use href="#i-tag"/></svg>As low as ' + money(p.tiers[p.tiers.length - 1][1]) + " at 500+</div>" : "";
    return '<article class="card" data-cat="' + p.s.join(" ") + '"><a class="card__img" href="' + PDP_URL + '"><div class="badges">' + badges + '</div><img src="' + img(p.i) + '" alt="' + p.n + '" loading="lazy"></a><div class="card__b"><span class="card__cat">' + p.c + '</span><a class="card__t" href="' + PDP_URL + '">' + p.n + '</a><div class="card__p"><b>' + money(p.p) + "</b>" + (p.was ? "<s>" + money(p.was) + "</s>" : "") + "<small>/ each</small></div>" + low +
      '<div class="card__a">' + (p.custom ? '<a class="btn btn--ink" href="' + PDP_URL + '">Customize</a>' : '<button class="btn btn--ink" data-quick="' + p.id + '">Add to cart</button>') +
      '<button class="ibtn" data-quick="' + p.id + '" aria-label="Quick add ' + p.n + '"><svg class="icon"><use href="#i-bag"/></svg></button></div><div class="card__lead"><svg class="icon" style="width:14px;height:14px"><use href="#i-clock"/></svg>Ships in ~10 business days · rush available</div></div></article>';
  }
  document.addEventListener("click", function (e) {
    var q = e.target.closest("[data-quick]"); if (!q) return;
    e.preventDefault(); addToCart({ id: q.dataset.quick, q: 1, opts: byId[q.dataset.quick].custom ? ["No engraving (add details later)"] : [] });
  });

  /* ======================================================================
     HOME
     ====================================================================== */
  if (PAGE === "home") {
    /* hero stage tabs */
    var STAGE = {
      baseball: [["4029-g.jpg", "T-Ball Figure", "$9.90"], ["503g.jpg", "Figure on Base", "$9.08"], ["new_ll-gem-ring_champion-front.jpg", "LL Champion Ring", "$12.50"]],
      soccer: [["gt41.jpg", "Ignite Resin", "$6.50"], ["f756.jpg", "Shining Star", "$8.19"], ["spin6s.jpg", "Spinning Ball", "$13.23"]],
      medals: [["llm104-fc.jpg", "Keystone Medal", "$4.72"], ["llm100-g.jpg", "LM100 Medal", "$5.27"], ["llbb-llp203-district.png", "District Pin", "$1.09"]]
    };
    $$(".stage__tabs button").forEach(function (b) {
      b.addEventListener("click", function () {
        $$(".stage__tabs button").forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); });
        var set = STAGE[b.dataset.k];
        $$(".stage__prods figure").forEach(function (f, i) {
          var im = $("img", f); im.style.opacity = 0; im.style.transform = "translateY(14px)";
          setTimeout(function () { im.src = img(set[i][0]); $("figcaption", f).innerHTML = "<b>" + set[i][2] + "</b>" + set[i][1]; im.style.opacity = 1; im.style.transform = ""; }, 260);
        });
      });
    });
    /* deadline checker */
    var hd = $("#heroDate"), ho = $(".deadline__out");
    if (hd) {
      setMin(hd);
      var upd = function () {
        var j = judge(hd.value);
        ho.className = "deadline__out " + (j ? j.k : "");
        ho.innerHTML = '<span class="dot"></span><span>' + (j ? j.html : "Standard orders arrive by about <b>" + fmt(STD_DATE) + "</b>. Pick your date and we'll tell you exactly when to order.") + "</span>";
        if (j) store.set("wtc_date", hd.value), cartDate = hd.value;
      };
      hd.addEventListener("change", upd); hd.addEventListener("input", upd); upd();
    }
    /* best sellers */
    var grid = $("#bestGrid");
    if (grid) {
      var BEST = ["fob-bsb", "f-756", "llring-chp", "gt41", "llm100", "f82060", "usy-e64", "llp203", "spin6-s", "llm104-fc", "fob-tball", "llring-chphp", "wp-333", "rp89495", "llm106", "llring-bling"];
      var renderGrid = function (k) {
        var list = BEST.map(function (id) { return byId[id]; }).filter(function (p) { return k === "all" || p.s.indexOf(k) > -1; }).slice(0, 8);
        grid.innerHTML = list.map(cardHTML).join("");
        if (window.gsap) gsap.fromTo($$(".card", grid), { y: 18, opacity: 0 }, { y: 0, opacity: 1, stagger: .05, duration: .45, ease: "power2.out", clearProps: "transform,opacity" });
      };
      $$("#bestTabs button").forEach(function (b) { b.addEventListener("click", function () { $$("#bestTabs button").forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); }); renderGrid(b.dataset.k); }); });
      renderGrid("all");
    }
    /* bulk calculator — real FOB-BSB tiers */
    var rng = $("#calcQty");
    if (rng) {
      var T = byId["fob-bsb"].tiers, outQ = $("#calcOut");
      var calc = function () {
        var q = +rng.value, u = T[0][1]; T.forEach(function (t) { if (q >= t[0]) u = t[1]; });
        outQ.textContent = q;
        $$(".tier").forEach(function (el, i) { var lo = T[i][0], hi = T[i + 1] ? T[i + 1][0] : 1e9; el.classList.toggle("on", q >= lo && q < hi); });
        $("#cUnit").textContent = money(u); $("#cTot").textContent = money(u * q); $("#cSave").textContent = money((T[0][1] - u) * q);
        var nt = null; for (var i = 0; i < T.length; i++) if (q < T[i][0]) { nt = T[i]; break; }
        $(".calc__nudge").innerHTML = nt ? "Add <b>" + (nt[0] - q) + " more</b> and every trophy drops to <b>" + money(nt[1]) + "</b>." : "<b>Best price unlocked.</b> Need 1,000+? Ask for league pricing.";
        rng.style.background = "linear-gradient(90deg,#EC1C29 " + (q - 1) / (+rng.max - 1) * 100 + "%,#2A2D35 0)";
        $("#calcGo").href = PDP_URL + "?qty=" + q;
        $("#calcGo span").textContent = "Customize " + q + " trophies";
      };
      rng.addEventListener("input", calc);
      $$(".tier").forEach(function (el, i) { el.addEventListener("click", function () { rng.value = Math.max(T[i][0], 12); calc(); }); });
      calc();
    }
  }

  /* ---------- quote + newsletter forms ---------- */
  $$("form[data-demo]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = $(".form-ok", f); if (ok) { ok.classList.add("show"); ok.focus && ok.setAttribute("tabindex", "-1"); }
      toast(f.dataset.demo); f.reset();
    });
  });
  $$(".drop input[type=file]").forEach(function (inp) {
    inp.addEventListener("change", function () { var s = $("small", inp.closest(".drop")); if (s && inp.files[0]) s.textContent = "Attached: " + inp.files[0].name; });
  });
  var qd = $("#qDate"); setMin(qd);

  /* ======================================================================
     PDP
     ====================================================================== */
  if (PAGE === "pdp") {
    var prod = byId["fob-bsb"];
    var st = { fig: null, plate: null, plateAdd: 0, plateCls: "", eng: "no", mode: "same", lines: ["", "", ""], date: "", q: 12 };
    var qp = new URLSearchParams(location.search).get("qty"); if (qp) st.q = Math.max(1, Math.min(5000, parseInt(qp, 10) || 12));

    /* gallery */
    var slides = $$(".gal__slide"), thumbs = $$(".gal__thumbs button");
    thumbs.forEach(function (t, i) { t.addEventListener("click", function () { go(i); }); });
    function go(i) { slides.forEach(function (s, k) { s.classList.toggle("on", k === i); }); thumbs.forEach(function (t, k) { t.classList.toggle("on", k === i); t.setAttribute("aria-current", k === i); }); }
    /* hover zoom on main photo */
    var zt = $(".troph--zoom");
    if (zt && matchMedia("(hover:hover)").matches) {
      var zimg = $("img", zt);
      zt.addEventListener("mousemove", function (e) { var r = zt.getBoundingClientRect(); zimg.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + "% " + ((e.clientY - r.top) / r.height * 100) + "%"; zimg.style.transform = "scale(1.7)"; $(".plate", zt).style.opacity = 0; });
      zt.addEventListener("mouseleave", function () { zimg.style.transform = ""; $(".plate", zt).style.opacity = ""; });
    }

    var plateEls = $$(".troph .plate");
    function paintPlate(pulse) {
      plateEls.forEach(function (pl) {
        pl.className = "plate " + (st.plateCls || "p-gold");
        var spans = $$("span", pl);
        var L = st.eng === "yes" && st.mode === "same" ? st.lines : st.eng === "yes" ? ["Each player's name", "from your list", ""] : ["", "", ""];
        if (st.eng !== "yes") { L = st.plate ? ["YOUR TEAM", "PLAYER NAME", "2026 SEASON"] : ["", "", ""]; pl.style.opacity = st.plate ? .55 : 0; } else pl.style.opacity = "";
        spans.forEach(function (s, i) { s.textContent = L[i] || ""; });
        if (pulse) { pl.classList.remove("pulse"); void pl.offsetWidth; pl.classList.add("pulse"); }
      });
    }

    /* figure */
    $$("#optFig .chip-o").forEach(function (b) { b.addEventListener("click", function () { $$("#optFig .chip-o").forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); }); st.fig = b.dataset.v; mark("#optFig"); refresh(); }); });
    /* plate */
    $$("#optPlate .sw button").forEach(function (b) { b.addEventListener("click", function () { $$("#optPlate .sw button").forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); }); st.plate = b.dataset.v; st.plateAdd = +b.dataset.add; st.plateCls = b.dataset.cls; $("#plateSel").innerHTML = "<b>" + st.plate + "</b> +" + money(st.plateAdd); mark("#optPlate"); go(0); paintPlate(true); refresh(); }); });
    /* engraving */
    $$("#optEng .seg button").forEach(function (b) { b.addEventListener("click", function () { $$("#optEng .seg button").forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); }); st.eng = b.dataset.v; $(".engr").classList.toggle("show", st.eng === "yes"); mark("#optEng"); go(0); paintPlate(true); refresh(); }); });
    $$(".engr__mode button").forEach(function (b) { b.addEventListener("click", function () { $$(".engr__mode button").forEach(function (x) { x.classList.toggle("on", x === b); }); st.mode = b.dataset.m; $("#engSame").style.display = st.mode === "same" ? "grid" : "none"; $("#engList").style.display = st.mode === "list" ? "flex" : "none"; paintPlate(true); refresh(); }); });
    $$("#engSame input").forEach(function (inp, i) { inp.addEventListener("input", function () { st.lines[i] = inp.value.toUpperCase(); var c = inp.nextElementSibling; if (c) c.textContent = inp.value.length + "/24"; go(0); paintPlate(false); }); });
    /* date */
    var pd = $("#pdpDate"); setMin(pd);
    var showPd = function () {
      st.date = pd.value; var j = judge(pd.value), r = $(".datebox .res");
      r.className = "res " + (j ? j.k : ""); r.innerHTML = '<svg class="icon" style="width:18px;height:18px;flex:none"><use href="#i-cal"/></svg><span>' + (j ? j.html : "Standard delivery: in hand by about <b>" + fmt(STD_DATE) + "</b>. Need it sooner? Pick a date — rush is +$" + RUSH_FEE + " per order.") + "</span>";
      if (pd.value) mark("#optDate"); refresh();
    };
    pd.addEventListener("change", showPd);
    $$(".datebox .quick button").forEach(function (b) { b.addEventListener("click", function () { var d = b.dataset.d === "std" ? STD_DATE : addBiz(TODAY, +b.dataset.d); pd.value = iso(d); showPd(); }); });
    var savedD = store.get("wtc_date", ""); if (savedD && new Date(savedD + "T00:00:00") >= TODAY) pd.value = savedD;
    showPd();

    /* qty + tiers */
    var qi = $("#pdpQty");
    qi.value = st.q;
    $("#qMinus").addEventListener("click", function () { st.q = Math.max(1, st.q - 1); qi.value = st.q; refresh(); });
    $("#qPlus").addEventListener("click", function () { st.q++; qi.value = st.q; refresh(); });
    qi.addEventListener("input", function () { st.q = Math.max(1, parseInt(qi.value, 10) || 1); refresh(); });
    $$(".tierrow button").forEach(function (b) { b.addEventListener("click", function () { st.q = +b.dataset.q; qi.value = st.q; refresh(); toast(money(+b.dataset.p) + " per trophy unlocked"); }); });

    function mark(sel) { var o = $(sel); o.classList.add("done"); o.classList.remove("err"); }
    function unit() { var u = prod.tiers[0][1]; prod.tiers.forEach(function (t) { if (st.q >= t[0]) u = t[1]; }); return u; }
    function isRush() { var j = judge(st.date); return j && j.k === "rush"; }
    function refresh() {
      var u = unit(), each = u + st.plateAdd, sub = each * st.q, save = (prod.p - u) * st.q, rush = isRush() ? RUSH_FEE : 0;
      $("#pPrice").textContent = money(u);
      $$(".tierrow button").forEach(function (b, i) { var lo = prod.tiers[i][0], hi = prod.tiers[i + 1] ? prod.tiers[i + 1][0] : 1e9; b.classList.toggle("on", st.q >= lo && st.q < hi); });
      var nt = null; for (var i = 0; i < prod.tiers.length; i++) if (st.q < prod.tiers[i][0]) { nt = prod.tiers[i]; break; }
      var prevLo = 1; prod.tiers.forEach(function (t) { if (st.q >= t[0]) prevLo = t[0]; });
      $(".qtynudge span").innerHTML = nt ? "Add <b>" + (nt[0] - st.q) + " more</b> to pay <b>" + money(nt[1]) + "</b>/ea" : "<b>Best price unlocked</b> — " + money(u) + "/ea";
      $(".qtybar i").style.width = nt ? Math.min(100, (st.q - prevLo) / (nt[0] - prevLo) * 100) + "%" : "100%";
      $("#sumUnit").textContent = money(u) + " × " + st.q;
      $("#sumPlate").textContent = st.plate ? "+" + money(st.plateAdd * st.q) : "Choose plate";
      $("#sumSaveRow").style.display = save > 0 ? "flex" : "none"; $("#sumSave").textContent = "−" + money(save);
      $("#sumRushRow").style.display = rush ? "flex" : "none";
      $("#sumShip").innerHTML = sub >= FREE_SHIP ? '<b style="color:var(--green)">FREE</b>' : "Free over $200 (" + money(FREE_SHIP - sub) + " to go)";
      $("#sumTot").textContent = money(sub + rush);
      $("#sumEach").textContent = money(each) + " per trophy incl. plate";
      $$(".atc-total").forEach(function (x) { x.textContent = money(sub + rush); });
      $(".sticky-atc .t small").textContent = st.q + " trophies · " + (st.plate || "choose a plate");
    }
    function validate() {
      var miss = [];
      if (!st.fig) miss.push("#optFig");
      if (!st.plate) miss.push("#optPlate");
      if (st.eng === "yes" && st.mode === "same" && !st.lines.join("").trim()) miss.push("#optEng");
      miss.forEach(function (s) { var o = $(s); o.classList.remove("err"); void o.offsetWidth; o.classList.add("err"); });
      if (miss.length) { var first = $(miss[0]); window.scrollTo({ top: first.getBoundingClientRect().top + scrollY - 170, behavior: "smooth" }); toast("Pick the highlighted option to continue"); }
      return !miss.length;
    }
    function doAdd() {
      if (!validate()) return;
      var opts = ["Figure: " + st.fig, "Plate: " + st.plate];
      if (st.eng === "yes") opts.push(st.mode === "same" ? "Engraving: " + st.lines.filter(Boolean).join(" / ") : "Engraving: from uploaded name list");
      if (st.date) opts.push("In hands: " + fmt(new Date(st.date + "T00:00:00")));
      addToCart({ id: prod.id, q: st.q, opts: opts, add: st.plateAdd, rush: isRush(), date: st.date });
    }
    $$("[data-atc]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); doAdd(); }); });

    /* sticky ATC */
    var main = $(".buy__cta");
    if (main && "IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { var s = $(".sticky-atc"); var past = en[0].boundingClientRect.top < 0; s.classList.toggle("on", !en[0].isIntersecting && past); }).observe(main);
    }

    /* bundle */
    var bundleBoxes = $$(".bitem input");
    var bsum = function () {
      var t = 0, n = 0; bundleBoxes.forEach(function (c) { var it = c.closest(".bitem"); it.classList.toggle("off", !c.checked); if (c.checked) { t += (c.dataset.id === prod.id ? unit() + (st.plateAdd || 1) : +c.dataset.p) * st.q; n++; } });
      $("#bTot").textContent = money(t); $("#bQty").textContent = st.q; $("#bCount").textContent = n;
    };
    bundleBoxes.forEach(function (c) { c.addEventListener("change", bsum); });
    var bb = $("#bundleAdd");
    if (bb) bb.addEventListener("click", function () {
      if (!st.fig || !st.plate) { validate(); return; }
      bundleBoxes.forEach(function (c, i) { if (!c.checked) return; if (i === 0) doAdd(); else addToCart({ id: c.dataset.id, q: st.q, opts: ["Team package"] }, true); });
      renderCart(); openCart();
    });
    var origRefresh = refresh; refresh = function () { origRefresh(); bsum(); };

    /* detail tabs */
    $$(".dtabs__nav button").forEach(function (b) { b.addEventListener("click", function () { $$(".dtabs__nav button").forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); }); $$(".dpanel").forEach(function (p) { p.classList.toggle("on", p.id === b.dataset.t); }); }); });

    /* related */
    var rel = $("#relGrid");
    if (rel) rel.innerHTML = ["fob-tball", "f82060", "rp89495", "llring-chp"].map(function (id) { return cardHTML(byId[id]); }).join("");

    paintPlate(false); refresh();
  }

  /* ======================================================================
     CRO NOTES MODE ("Why this layout?")
     ====================================================================== */
  var notes = $$("[data-note]"), pop = document.createElement("div"), cur = -1;
  pop.className = "npop"; pop.setAttribute("role", "dialog"); document.body.appendChild(pop);
  notes.forEach(function (el, i) {
    var b = document.createElement("button"); b.className = "npin"; b.textContent = i + 1; b.setAttribute("aria-label", "Why: note " + (i + 1));
    b.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); openPop(i); });
    el.appendChild(b);
  });
  function openPop(i) {
    cur = i; var el = notes[i], r = $(".npin", el).getBoundingClientRect();
    pop.innerHTML = '<button class="x" aria-label="Close">×</button><b>' + (i + 1) + ". " + el.dataset.noteT + "</b>" + el.dataset.note + '<div class="nav-n"><button data-n="-1"' + (i ? "" : " hidden") + '>← Prev</button><span>' + (i + 1) + " / " + notes.length + '</span><button data-n="1"' + (i < notes.length - 1 ? "" : " hidden") + ">Next →</button></div>";
    pop.classList.add("on");
    var w = pop.offsetWidth, h = pop.offsetHeight;
    var left = Math.min(window.innerWidth - w - 16, Math.max(16, r.right - w));
    var top = r.bottom + 10; if (top + h > window.innerHeight - 10) top = Math.max(10, r.top - h - 10);
    pop.style.left = left + "px"; pop.style.top = top + "px";
  }
  function closePop() { pop.classList.remove("on"); cur = -1; }
  pop.addEventListener("click", function (e) {
    if (e.target.closest(".x")) return closePop();
    var n = e.target.closest("[data-n]"); if (!n) return;
    var j = cur + +n.dataset.n; var t = notes[j];
    window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 160, behavior: "smooth" });
    setTimeout(function () { openPop(j); }, 450);
  });
  document.addEventListener("click", function (e) { if (cur > -1 && !e.target.closest(".npop") && !e.target.closest(".npin")) closePop(); });
  window.addEventListener("scroll", function () { if (cur > -1) closePop(); }, { passive: true });
  var fab = $(".notes-fab");
  function setNotes(on) { document.body.classList.toggle("notes-on", on); if (fab) { fab.setAttribute("aria-pressed", on); $(".lbl", fab).textContent = on ? "Hide CRO notes" : "Why this layout?"; } if (!on) closePop(); }
  if (fab) fab.addEventListener("click", function () { setNotes(!document.body.classList.contains("notes-on")); });
  if (/[?&]notes=1/.test(location.search)) setNotes(true);

  /* ======================================================================
     MOTION (GSAP, progressive — page is fully usable without it)
     ====================================================================== */
  if (window.gsap && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
    var hero = $(".hero");
    if (hero) {
      gsap.from(".hero [data-h]", { y: 28, opacity: 0, duration: .8, stagger: .08, ease: "power3.out", clearProps: "transform,opacity" });
      gsap.from(".stage", { y: 40, opacity: 0, rotate: 1.5, duration: 1, delay: .2, ease: "power3.out", clearProps: "transform,opacity" });
      gsap.from(".stage__prods figure", { y: 50, opacity: 0, duration: .9, stagger: .1, delay: .45, ease: "back.out(1.4)", clearProps: "transform,opacity" });
      gsap.from(".hero__stripes i", { xPercent: 40, opacity: 0, duration: 1.2, stagger: .1, ease: "power3.out" });
    }
    /* IntersectionObserver-driven reveals: immune to layout shifts from late-loading images/fonts */
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (ents) {
        ents.forEach(function (en) {
          if (!en.isIntersecting) return;
          var el = en.target; io.unobserve(el);
          if (el.hasAttribute("data-count")) {
            var to = parseFloat(el.dataset.count), dec = (el.dataset.count.split(".")[1] || "").length, o = { v: 0 };
            gsap.to(o, { v: to, duration: 1.4, ease: "power2.out", onUpdate: function () { el.textContent = o.v.toFixed(dec); } });
            return;
          }
          var kids = el.hasAttribute("data-stagger") ? Array.prototype.slice.call(el.children) : [el];
          gsap.fromTo(kids, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: .8, ease: "power3.out", stagger: .07, clearProps: "transform,opacity" });
        });
      }, { rootMargin: "0px 0px -8% 0px" });
      $$("[data-reveal]").forEach(function (el) {
        var kids = el.hasAttribute("data-stagger") ? Array.prototype.slice.call(el.children) : [el];
        if (el.getBoundingClientRect().top < window.innerHeight) return; // already on screen: leave visible
        gsap.set(kids, { opacity: 0, y: 34 }); io.observe(el);
      });
      $$("[data-count]").forEach(function (el) { io.observe(el); });
    }
  }
})();
