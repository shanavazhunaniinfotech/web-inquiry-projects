/* Wilson Trophy Co. — Version 2 "Podium" (homepage + PDP + side cart)
   Same catalogue, prices, options and rules as Version 1; new layout & interactions. */
(function () {
  "use strict";
  var BASE = document.body.getAttribute("data-base") || "";      // link base inside v2
  var ASSET = document.body.getAttribute("data-assets") || "";   // path to /wilson-trophy/
  var PAGE = document.body.getAttribute("data-page") || "home";
  var PDP_URL = BASE + "product/";
  var FREE_SHIP = 200, RUSH_FEE = 50, PROD_DAYS = 10, SHIP_DAYS = 5, MIN_RUSH_DAYS = 6;

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var money = function (n) { return "$" + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ","); };
  var img = function (f) { return ASSET + "img/p/" + f; };
  var ico = function (id, s) { return '<svg class="icon"' + (s ? ' style="width:' + s + "px;height:" + s + 'px"' : "") + '><use href="#' + id + '"/></svg>'; };

  /* ---------- catalogue (real, from wilsontrophy.com) ---------- */
  var P = [
    { id: "fob-bsb", n: "Figure on Base Trophy Series - Baseball", c: "Trophies", s: ["baseball"], p: 9.08, i: "503g.jpg", b: ["Best seller"], tiers: [[1, 9.08], [100, 8.72], [250, 8.40], [500, 7.95]], custom: true },
    { id: "fob-tball", n: "Figure on Base Trophy - Baseball T-Ball", c: "Trophies", s: ["baseball"], p: 9.90, i: "4029-g.jpg", custom: true },
    { id: "f82060", n: "Ball Holder Trophy Series - Baseball", c: "Trophies", s: ["baseball"], p: 12.87, i: "f82060.jpg", custom: true },
    { id: "f-756", n: "Shining Star Soccer Trophy", c: "Trophies", s: ["soccer"], p: 8.19, i: "f756.jpg", b: ["Trending"], custom: true },
    { id: "gt41", n: "Ignite Soccer Resin - F", c: "Resins", s: ["soccer"], p: 6.50, was: 9.99, i: "gt41.jpg", b: ["Sale"], custom: true },
    { id: "spin6-s", n: "Spinning Ball Trophy Series - Soccer", c: "Trophies", s: ["soccer"], p: 13.23, i: "spin6s.jpg", custom: true },
    { id: "wp-333", n: "Riser Trophy Series - Soccer", c: "Trophies", s: ["soccer"], p: 10.53, i: "wp-333.jpg", custom: true },
    { id: "rp89495", n: "3 Star Spinner Trophy Series - Baseball", c: "Trophies", s: ["baseball"], p: 13.16, i: "rp894951.jpg", custom: true },
    { id: "llm100", n: "LM100 Little League Medal Series", c: "Medals", s: ["baseball", "medals"], p: 5.27, i: "llm100-g.jpg", lic: true },
    { id: "llm104-fc", n: "Little League Keystone Medal - Full Color", c: "Medals", s: ["baseball", "medals"], p: 4.72, i: "llm104-fc.jpg", lic: true },
    { id: "llm106", n: "LLM106 Little League Medal - Spinner", c: "Medals", s: ["baseball", "medals"], p: 6.59, i: "llm106-g1.jpg", lic: true },
    { id: "llring-chp", n: "Little League Ring Series - CHAMPION", c: "Rings", s: ["baseball", "rings"], p: 12.50, i: "new_ll-gem-ring_champion-front.jpg", lic: true, b: ["Trending"] },
    { id: "llring-bling", n: "Little League White Ring - Bling", c: "Rings", s: ["baseball", "rings"], p: 10.50, i: "whitell_ring_square_allgems1.jpg", lic: true },
    { id: "llring-chphp", n: "Little League Home Plate Ring - Champion", c: "Rings", s: ["baseball", "rings"], p: 12.50, i: "llring-chphp.jpg", lic: true },
    { id: "llp203", n: "Little League Tournament Pin - District", c: "Pins & Patches", s: ["baseball", "medals"], p: 1.09, i: "llbb-llp203-district.png", lic: true },
    { id: "usy-e64", n: "US Youth Soccer Patch - E64", c: "Pins & Patches", s: ["soccer", "medals"], p: 1.10, i: "USY-E64_1.jpg", usys: true }
  ];
  var byId = {}; P.forEach(function (p) { byId[p.id] = p; });

  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- dates ---------- */
  function addBiz(d, n) { var x = new Date(d), c = 0; while (c < n) { x.setDate(x.getDate() + 1); var w = x.getDay(); if (w && w !== 6) c++; } return x; }
  function bizBetween(a, b) { var x = new Date(a), c = 0; x.setHours(0, 0, 0, 0); var t = new Date(b); t.setHours(0, 0, 0, 0); while (x < t) { x.setDate(x.getDate() + 1); var w = x.getDay(); if (w && w !== 6) c++; } return c; }
  function fmt(d) { return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }); }
  function iso(d) { var z = new Date(d.getTime() - d.getTimezoneOffset() * 60000); return z.toISOString().slice(0, 10); }
  var TODAY = new Date(); TODAY.setHours(0, 0, 0, 0);
  var STD_DATE = addBiz(TODAY, PROD_DAYS + SHIP_DAYS);
  function judge(val) {
    if (!val) return null;
    var d = new Date(val + "T00:00:00");
    if (d < TODAY) return { k: "call", html: "That date has passed — pick your event date." };
    var biz = bizBetween(TODAY, d);
    if (d >= STD_DATE) {
      var ob = new Date(d), c = 0; while (c < PROD_DAYS + SHIP_DAYS) { ob.setDate(ob.getDate() - 1); var w = ob.getDay(); if (w && w !== 6) c++; }
      return { k: "ok", html: "<b>You're on time.</b> Order by <b>" + fmt(ob) + "</b> — no rush fee." };
    }
    if (biz >= MIN_RUSH_DAYS) return { k: "rush", html: "<b>Tight, but doable.</b> Pick a rush in-hands date (+$" + RUSH_FEE + " per order)." };
    return { k: "call", html: "<b>Very soon.</b> Call <a href='tel:18006355005'>1-800-635-5005</a> and we'll tell you what ships in time." };
  }
  function setMin(inp) { if (inp) inp.min = iso(TODAY); }

  /* ---------- chrome ---------- */
  var tb = $$(".topbar__rot > span"), ti = 0;
  if (tb.length > 1) setInterval(function () { tb[ti].classList.remove("on"); ti = (ti + 1) % tb.length; tb[ti].classList.add("on"); }, 4200);
  var hdr = $(".hdr");
  window.addEventListener("scroll", function () { if (hdr) hdr.classList.toggle("scrolled", scrollY > 10); }, { passive: true });
  var burger = $(".burger");
  if (burger) burger.addEventListener("click", function () { var o = $(".mnav").classList.toggle("open"); burger.setAttribute("aria-expanded", o); });

  /* segmented controls with sliding indicator */
  function seg(el) {
    var ind = $(".seg__ind", el); if (!ind) return;
    var on = $("button.on", el); if (!on) return;
    ind.style.left = on.offsetLeft + "px"; ind.style.width = on.offsetWidth + "px";
  }
  function bindSeg(el, cb) {
    $$("button", el).forEach(function (b) {
      b.addEventListener("click", function () {
        $$("button", el).forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); });
        seg(el); cb && cb(b.dataset.k);
      });
    });
    seg(el);
  }
  window.addEventListener("resize", function () { $$(".seg").forEach(seg); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { $$(".seg").forEach(seg); });

  /* search */
  var sIn = $(".search input"), sSug = $(".search__sug");
  if (sIn && sSug) {
    var renderSug = function () {
      var q = sIn.value.trim().toLowerCase();
      var list = q ? P.filter(function (p) { return (p.n + " " + p.c + " " + p.s.join(" ")).toLowerCase().indexOf(q) > -1; }).slice(0, 5) : P.filter(function (p) { return p.b; }).slice(0, 4);
      sSug.innerHTML = '<div class="tag">' + (q ? (list.length ? "Products" : "No exact match") : "Popular right now") + "</div>" +
        list.map(function (p) { return '<a href="' + PDP_URL + '"><img src="' + img(p.i) + '" alt=""><span>' + p.n + "<small>" + p.c + " · " + money(p.p) + "</small></span></a>"; }).join("") +
        (q && !list.length ? '<a href="' + BASE + '#quote"><span>Can\'t find it?<small>Get a custom quote — we make it.</small></span></a>' : "");
      sSug.classList.add("open");
    };
    sIn.addEventListener("focus", renderSug); sIn.addEventListener("input", renderSug);
    document.addEventListener("click", function (e) { if (!e.target.closest(".search")) sSug.classList.remove("open"); });
    $(".search").addEventListener("submit", function (e) { e.preventDefault(); renderSug(); });
    document.addEventListener("keydown", function (e) { if (e.key === "/" && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); sIn.focus(); } });
  }

  var toastEl = document.createElement("div"); toastEl.className = "toast"; toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl); var tT;
  function toast(m) { toastEl.innerHTML = ico("i-check") + m; toastEl.classList.add("on"); clearTimeout(tT); tT = setTimeout(function () { toastEl.classList.remove("on"); }, 2400); }

  /* ======================================================================
     SIDE CART (v2): ring progress, card lines, list-style upsells
     ====================================================================== */
  var cart = store.get("wtc2_cart", []), cartDate = store.get("wtc_date", "");
  var cartEl = $("#cart"), scrim = $(".scrim");
  function unitFor(l) { var p = byId[l.id], u = p.p; if (p.tiers) p.tiers.forEach(function (t) { if (l.q >= t[0]) u = t[1]; }); return u + (l.add || 0); }
  function nextTier(l) { var p = byId[l.id]; if (!p.tiers) return null; for (var i = 0; i < p.tiers.length; i++) if (l.q < p.tiers[i][0]) return p.tiers[i]; return null; }
  function totals() {
    var sub = 0, save = 0, rush = 0;
    cart.forEach(function (l) { var u = unitFor(l); sub += u * l.q; save += (byId[l.id].p + (l.add || 0) - u) * l.q; if (l.rush) rush = RUSH_FEE; });
    return { sub: sub, save: save, rush: rush, tot: sub + rush, count: cart.reduce(function (a, l) { return a + l.q; }, 0) };
  }
  function saveCart() { store.set("wtc2_cart", cart); }
  function addToCart(item, silent) {
    var key = item.id + "|" + JSON.stringify(item.opts || []);
    var ex = cart.filter(function (l) { return l.key === key; })[0];
    if (ex) ex.q += item.q; else cart.push({ key: key, id: item.id, q: item.q, opts: item.opts || [], add: item.add || 0, rush: !!item.rush });
    if (item.date) cartDate = item.date;
    saveCart(); renderCart();
    $$(".cart-count").forEach(function (c) { c.classList.add("bump"); setTimeout(function () { c.classList.remove("bump"); }, 300); });
    if (!silent) openCart();
  }
  function openCart() { cartEl.classList.add("on"); scrim.classList.add("on"); cartEl.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; setTimeout(function () { $(".cart__close").focus(); }, 350); }
  function closeCart() { cartEl.classList.remove("on"); scrim.classList.remove("on"); cartEl.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; }
  function upsells() {
    var inC = {}, sp = {}; cart.forEach(function (l) { inC[l.id] = 1; byId[l.id].s.forEach(function (s) { sp[s] = 1; }); });
    var pool = [];
    if (sp.baseball || !cart.length) pool.push(["llp203", "Every player"], ["llm100", "Pairs with trophy"], ["llring-chp", "For champions"]);
    if (sp.soccer) pool.push(["usy-e64", "Every player"], ["gt41", "On sale"], ["f-756", "Coach award"]);
    pool.push(["llm104-fc", "Full color"], ["llring-bling", "Fan favorite"]);
    var seen = {}; return pool.filter(function (x) { if (inC[x[0]] || seen[x[0]]) return false; seen[x[0]] = 1; return true; }).slice(0, 4);
  }
  function renderCart() {
    var t = totals();
    $$(".cart-count").forEach(function (c) { c.textContent = t.count; });
    if (!cartEl) return;
    $(".cart__h sup", cartEl).textContent = t.count;
    var left = Math.max(0, FREE_SHIP - t.sub), pct = Math.min(1, t.sub / FREE_SHIP), C = 2 * Math.PI * 25;
    var ring = $(".ring", cartEl); ring.classList.toggle("done", !left);
    $(".ring .fg", cartEl).style.strokeDasharray = C; $(".ring .fg", cartEl).style.strokeDashoffset = C * (1 - pct);
    var sh = $(".cart__h .ship", cartEl); sh.classList.toggle("done", !left);
    sh.innerHTML = left ? "<b>" + money(left) + "</b> to free delivery" : "<b>Free delivery</b> unlocked";
    var body = $(".cart__body", cartEl);
    var html = "";
    if (!cart.length) html = '<div class="cart__empty"><div class="em">' + ico("i-trophy") + '</div><h3>Your cart is empty</h3><p>Most teams start with a trophy, then add a medal or pin for every player.</p><a class="btn btn--ink btn--sm" href="' + PDP_URL + '">Shop the #1 baseball trophy</a></div>';
    else {
      html = cart.map(function (l, i) {
        var p = byId[l.id], u = unitFor(l), nt = nextTier(l);
        return '<div class="line"><div class="line__img"><img src="' + img(p.i) + '" alt=""></div><div><div class="line__t"><b>' + p.n + '</b><span class="pr">' + money(u * l.q) + '</span></div><div class="line__opts">' +
          l.opts.map(function (o) { return "<span>" + o + "</span>"; }).join("") + "<span>" + money(u) + " each" + (l.rush ? " · Rush" : "") + '</span></div><div class="line__ctl"><div class="stepper"><button data-dec="' + i + '" aria-label="Decrease">−</button><input type="number" min="1" value="' + l.q + '" data-q="' + i + '" aria-label="Quantity"><button data-inc="' + i + '" aria-label="Increase">+</button></div><button class="line__rm" data-rm="' + i + '" aria-label="Remove">' + ico("i-close", 16) + "</button></div></div>" +
          (nt ? '<div class="line__nudge"><span>Add <b>' + (nt[0] - l.q) + "</b> more → " + money(nt[1] + (l.add || 0)) + '/ea</span><button data-tier="' + i + '" data-to="' + nt[0] + '">Unlock price</button></div>' : "") + "</div>";
      }).join("") + '<div class="cart__date"><div class="hd">' + ico("i-cal", 18) + 'When do you need it in hand?</div>We\'ll make sure your awards arrive before the event.<input type="date" aria-label="In-hands date"><div class="res"></div></div>';
    }
    var u = upsells();
    if (u.length) html += '<div class="ups"><div class="ups__h"><b>' + (cart.length ? "Complete the set" : "Team favorites") + '</b><small>Matched to your order</small></div>' +
      u.map(function (x) { var p = byId[x[0]]; return '<div class="up"><div class="im"><img src="' + img(p.i) + '" alt="" loading="lazy"></div><div><span class="why">' + x[1] + "</span><b>" + p.n + '</b><span class="pr">' + money(p.p) + ' each</span></div><button class="add" data-up="' + p.id + '" aria-label="Add ' + p.n + '">' + ico("i-plus", 18) + "</button></div>"; }).join("") + "</div>";
    body.innerHTML = html;
    var di = $(".cart__date input", body);
    if (di) { setMin(di); di.value = cartDate; showCD(); di.addEventListener("change", function () { cartDate = di.value; store.set("wtc_date", cartDate); showCD(); }); }
    $(".cart__f", cartEl).innerHTML = cart.length ? '<div class="sumrow"><span>Subtotal</span><span>' + money(t.sub) + "</span></div>" +
      (t.save > 0 ? '<div class="sumrow save"><span>Team bulk savings</span><span>−' + money(t.save) + "</span></div>" : "") +
      (t.rush ? '<div class="sumrow"><span>Rush in-hands date</span><span>' + money(t.rush) + "</span></div>" : "") +
      '<div class="sumrow"><span>Delivery</span><span>' + (t.sub >= FREE_SHIP ? '<b style="color:var(--green)">Free</b>' : "Calculated at checkout") + '</span></div><div class="sumrow tot"><span>Total</span><span>' + money(t.tot) + '</span></div><a class="btn btn--red btn--block" href="#" data-checkout>' + ico("i-lock", 18) + "Checkout securely · " + money(t.tot) + '</a><div class="cart__trust"><span>' + ico("i-shield") + "Secure payment</span><span>" + ico("i-phone") + "1-800-635-5005</span><span>" + ico("i-upload") + "Name lists welcome</span></div>"
      : '<a class="btn btn--ink btn--block" href="' + BASE + '#best">Browse best sellers</a>';
  }
  function showCD() { var r = $(".cart__date .res"); if (!r) return; var j = judge(cartDate); r.className = "res " + (j ? j.k : ""); r.innerHTML = j ? j.html : ""; }
  if (cartEl) {
    cartEl.addEventListener("click", function (e) {
      var b = e.target.closest("button,a"); if (!b) return; var d = b.dataset;
      if (b.classList.contains("cart__close")) return closeCart();
      if (d.inc) cart[+d.inc].q++;
      else if (d.dec) cart[+d.dec].q = Math.max(1, cart[+d.dec].q - 1);
      else if (d.rm) cart.splice(+d.rm, 1);
      else if (d.tier) { cart[+d.tier].q = +d.to; toast("Bulk price unlocked"); }
      else if (d.up) { addToCart({ id: d.up, q: 1, opts: ["Added from cart"] }, true); toast("Added to your order"); return; }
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

  /* ---------- product card (v2) ---------- */
  function cardHTML(p) {
    var tags = (p.b || []).map(function (b) { return '<span class="tg ' + (b === "Sale" ? "tg--red" : b === "Best seller" ? "tg--gold" : "tg--ink") + '">' + b + "</span>"; }).join("");
    if (p.lic) tags += '<span class="tg">Little League®</span>';
    if (p.usys) tags += '<span class="tg">US Youth Soccer</span>';
    return '<article class="pc"><div class="pc__img"><div class="pc__tags">' + tags + '</div><a href="' + PDP_URL + '" aria-label="' + p.n + '"><img src="' + img(p.i) + '" alt="' + p.n + '" loading="lazy"></a><div class="pc__qa">' +
      (p.custom ? '<a class="btn btn--ink" href="' + PDP_URL + '">Customize</a><button class="btn btn--white" data-quick="' + p.id + '">Quick add</button>' : '<button class="btn btn--ink" data-quick="' + p.id + '">' + ico("i-plus", 16) + "Add to cart</button>") +
      '</div></div><div class="pc__b"><div class="pc__row"><a class="pc__t" href="' + PDP_URL + '">' + p.n + '</a><span class="pc__p">' + money(p.p) + (p.was ? "<s>" + money(p.was) + "</s>" : "") + '</span></div><div class="pc__m"><span>' + p.c + "</span>" +
      (p.tiers ? '<span class="g">From ' + money(p.tiers[p.tiers.length - 1][1]) + " at 500+</span>" : "<span>~10 business days</span>") + "</div></div></article>";
  }
  document.addEventListener("click", function (e) {
    var q = e.target.closest("[data-quick]"); if (!q) return; e.preventDefault();
    addToCart({ id: q.dataset.quick, q: 1, opts: byId[q.dataset.quick].custom ? ["No engraving (add details later)"] : [] });
  });

  /* ======================================================================
     HOME
     ====================================================================== */
  if (PAGE === "home") {
    var PODIUM = {
      baseball: [["4029-g.jpg", "T-Ball Figure", "$9.90"], ["503g.jpg", "Figure on Base", "$9.08"], ["new_ll-gem-ring_champion-front.jpg", "LL Champion Ring", "$12.50"]],
      soccer: [["gt41.jpg", "Ignite Resin", "$6.50"], ["f756.jpg", "Shining Star", "$8.19"], ["spin6s.jpg", "Spinning Ball", "$13.23"]],
      medals: [["llm104-fc.jpg", "Keystone Medal", "$4.72"], ["llm100-g.jpg", "LM100 Medal", "$5.27"], ["llbb-llp203-district.png", "District Pin", "$1.09"]]
    };
    var ps = $(".arena .seg");
    if (ps) bindSeg(ps, function (k) {
      $$(".podium figure").forEach(function (f, i) {
        var im = $("img", f), d = PODIUM[k][i];
        im.style.opacity = 0; im.style.transform = "translateY(20px) scale(.96)";
        setTimeout(function () { im.src = img(d[0]); $(".pl", f).innerHTML = "<b>" + d[2] + "</b>" + d[1]; im.style.opacity = 1; im.style.transform = ""; }, 280 + i * 60);
      });
    });
    var hd = $("#heroDate"), ho = $(".deadline__out");
    if (hd) {
      setMin(hd);
      var upd = function () {
        var j = judge(hd.value); ho.className = "deadline__out " + (j ? j.k : "");
        ho.innerHTML = '<span class="dot"></span><span>' + (j ? j.html : "Standard orders arrive by about <b>" + fmt(STD_DATE) + "</b>. Enter your date to check.") + "</span>";
        if (j) { store.set("wtc_date", hd.value); cartDate = hd.value; }
      };
      hd.addEventListener("change", upd); hd.addEventListener("input", upd); upd();
    }
    /* sports accordion */
    $$(".acc__p").forEach(function (p) {
      var act = function () { $$(".acc__p").forEach(function (x) { x.classList.toggle("on", x === p); x.setAttribute("aria-expanded", x === p); }); };
      p.addEventListener("mouseenter", function () { if (matchMedia("(hover:hover) and (min-width:761px)").matches) act(); });
      p.addEventListener("click", function (e) { if (!p.classList.contains("on")) { e.preventDefault(); act(); } });
      p.addEventListener("focus", act);
    });
    /* best sellers */
    var grid = $("#bestGrid");
    if (grid) {
      var BEST = ["fob-bsb", "f-756", "llring-chp", "gt41", "llm100", "f82060", "usy-e64", "llp203", "spin6-s", "llm104-fc", "fob-tball", "llring-chphp", "wp-333", "rp89495", "llm106", "llring-bling"];
      var rg = function (k) {
        grid.innerHTML = BEST.map(function (id) { return byId[id]; }).filter(function (p) { return k === "all" || p.s.indexOf(k) > -1; }).slice(0, 8).map(cardHTML).join("");
        if (window.gsap) gsap.fromTo($$(".pc", grid), { y: 24, opacity: 0 }, { y: 0, opacity: 1, stagger: .05, duration: .55, ease: "power3.out", clearProps: "transform,opacity" });
      };
      bindSeg($("#bestTabs"), rg); rg("all");
    }
    /* how it works: active step + counter */
    var steps = $$(".st");
    if (steps.length && "IntersectionObserver" in window) {
      var so = new IntersectionObserver(function (en) {
        en.forEach(function (e) {
          if (!e.isIntersecting) return;
          var i = steps.indexOf(e.target);
          steps.forEach(function (s, k) { s.classList.toggle("act", k === i); });
          $(".how__count b").textContent = "0" + (i + 1); $(".how__bar i").style.width = ((i + 1) / steps.length * 100) + "%";
        });
      }, { rootMargin: "-45% 0px -45% 0px" });
      steps.forEach(function (s) { so.observe(s); }); steps[0].classList.add("act");
    }
    /* bulk calc */
    var rng = $("#calcQty");
    if (rng) {
      var T = byId["fob-bsb"].tiers;
      var calc = function () {
        var q = +rng.value, u = T[0][1]; T.forEach(function (t) { if (q >= t[0]) u = t[1]; });
        $("#calcOut").textContent = q;
        $$(".tier").forEach(function (el, i) { var lo = T[i][0], hi = T[i + 1] ? T[i + 1][0] : 1e9; el.classList.toggle("on", q >= lo && q < hi); });
        $("#cUnit").textContent = money(u); $("#cTot").textContent = money(u * q); $("#cSave").textContent = money((T[0][1] - u) * q);
        var nt = null; for (var i = 0; i < T.length; i++) if (q < T[i][0]) { nt = T[i]; break; }
        $(".calc__nudge").innerHTML = nt ? "Add <b>" + (nt[0] - q) + " more</b> and every trophy drops to <b>" + money(nt[1]) + "</b>." : "<b>Best price unlocked.</b> Need 1,000+? Ask for league pricing.";
        rng.style.background = "linear-gradient(90deg,#EC1C29 " + (q - 1) / (+rng.max - 1) * 100 + "%,#2B2E35 0)";
        $("#calcGo").href = PDP_URL + "?qty=" + q; $("#calcGo .t").textContent = "Customize " + q + " trophies";
      };
      rng.addEventListener("input", calc);
      $$(".tier").forEach(function (el, i) { el.addEventListener("click", function () { rng.value = Math.max(T[i][0], 12); calc(); }); });
      calc();
    }
    /* seasons switcher */
    $$(".seas__list button").forEach(function (b, i) {
      var go = function () { $$(".seas__list button").forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); }); $$(".seas__view img").forEach(function (im, k) { im.classList.toggle("on", k === i); }); };
      b.addEventListener("mouseenter", go); b.addEventListener("click", go); b.addEventListener("focus", go);
    });
    /* reviews carousel */
    var items = $$(".rv__item"), dots = $$(".rv__dots button"), ri = 0, rT;
    if (items.length) {
      var show = function (i) {
        ri = (i + items.length) % items.length;
        items.forEach(function (it, k) { it.classList.toggle("on", k === ri); });
        dots.forEach(function (d, k) { d.classList.remove("on"); d.classList.toggle("done", k < ri); });
        void dots[ri].offsetWidth; dots[ri].classList.add("on");
        clearTimeout(rT); rT = setTimeout(function () { show(ri + 1); }, 6000);
      };
      dots.forEach(function (d, k) { d.addEventListener("click", function () { show(k); }); });
      $("[data-rv='-1']").addEventListener("click", function () { show(ri - 1); });
      $("[data-rv='1']").addEventListener("click", function () { show(ri + 1); });
      show(0);
    }
  }

  /* forms */
  $$("form[data-demo]").forEach(function (f) { f.addEventListener("submit", function (e) { e.preventDefault(); var ok = $(".form-ok", f); if (ok) ok.classList.add("show"); toast(f.dataset.demo); f.reset(); }); });
  $$(".drop input[type=file]").forEach(function (inp) { inp.addEventListener("change", function () { var s = $("small", inp.closest(".drop")); if (s && inp.files[0]) s.textContent = "Attached: " + inp.files[0].name; }); });
  setMin($("#qDate"));

  /* ======================================================================
     PDP
     ====================================================================== */
  if (PAGE === "pdp") {
    var prod = byId["fob-bsb"];
    var st = { fig: null, plate: null, plateAdd: 0, plateCls: "", eng: "no", mode: "same", lines: ["", "", ""], date: "", q: 12 };
    var qp = new URLSearchParams(location.search).get("qty"); if (qp) st.q = Math.max(1, Math.min(5000, parseInt(qp, 10) || 12));

    var zt = $(".troph--zoom");
    if (zt && matchMedia("(hover:hover)").matches) {
      var zi = $("img", zt);
      zt.addEventListener("mousemove", function (e) { var r = zt.getBoundingClientRect(); zi.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + "% " + ((e.clientY - r.top) / r.height * 100) + "%"; zi.style.transform = "scale(1.7)"; $(".plate", zt).style.opacity = 0; });
      zt.addEventListener("mouseleave", function () { zi.style.transform = ""; $(".plate", zt).style.opacity = ""; });
    }

    var plates = $$("[data-live-plate]");
    function paint(pulse) {
      plates.forEach(function (pl) {
        var xl = pl.hasAttribute("data-xl");
        pl.className = "plate " + (st.plateCls || "p-gold") + (xl && !st.plate ? " empty" : "");
        var L;
        if (st.eng === "yes") L = st.mode === "same" ? st.lines : ["EACH PLAYER'S NAME", "FROM YOUR LIST", ""];
        else L = st.plate ? ["YOUR TEAM", "PLAYER NAME", "2026 SEASON"] : ["", "", ""];
        if (xl && !st.plate) L = ["", "", ""];
        if (!xl) pl.style.opacity = st.plate || st.eng === "yes" ? (st.eng === "yes" ? "" : .6) : 0;
        $$("span", pl).forEach(function (s, i) { s.textContent = L[i] || ""; });
        if (pulse) { pl.classList.remove("pulse"); void pl.offsetWidth; pl.classList.add("pulse"); }
      });
    }
    function mark(sel) { var o = $(sel); o.classList.add("done"); o.classList.remove("err"); progress(); }
    function progress() { var n = $$(".opt.done[data-step]").length, tot = $$(".opt[data-step]").length; $(".prog .mono").textContent = n + " of " + tot + " set"; $(".prog__bar i").style.width = (n / tot * 100) + "%"; }

    $$("#optFig .chip-o").forEach(function (b) { b.addEventListener("click", function () { $$("#optFig .chip-o").forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); }); st.fig = b.dataset.v; $("#figSel").innerHTML = "<b>" + st.fig + "</b>"; mark("#optFig"); refresh(); }); });
    $$("#optPlate .sw button").forEach(function (b) { b.addEventListener("click", function () { $$("#optPlate .sw button").forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); }); st.plate = b.dataset.v; st.plateAdd = +b.dataset.add; st.plateCls = b.dataset.cls; $("#plateSel").innerHTML = "<b>" + st.plate + "</b> · +" + money(st.plateAdd); mark("#optPlate"); paint(true); refresh(); }); });
    var sw = $("#engSwitch");
    sw.addEventListener("click", function () { var on = sw.getAttribute("aria-checked") !== "true"; sw.setAttribute("aria-checked", on); st.eng = on ? "yes" : "no"; $(".engr").classList.toggle("show", on); paint(true); refresh(); });
    $$(".engr__mode button").forEach(function (b) { b.addEventListener("click", function () { $$(".engr__mode button").forEach(function (x) { x.classList.toggle("on", x === b); }); st.mode = b.dataset.m; $("#engSame").style.display = st.mode === "same" ? "grid" : "none"; $("#engList").style.display = st.mode === "list" ? "grid" : "none"; paint(true); }); });
    $$("#engSame input").forEach(function (inp, i) { inp.addEventListener("input", function () { st.lines[i] = inp.value.toUpperCase(); var c = inp.nextElementSibling; if (c) c.textContent = inp.value.length + "/24"; paint(false); }); });

    var pd = $("#pdpDate"); setMin(pd);
    var showPd = function () {
      st.date = pd.value; var j = judge(pd.value), r = $(".datebox .res");
      r.className = "res " + (j ? j.k : ""); r.innerHTML = ico("i-cal", 18) + "<span>" + (j ? j.html : "Standard: in hand by about <b>" + fmt(STD_DATE) + "</b>. Sooner? Rush is +$" + RUSH_FEE + " per order.") + "</span>";
      if (pd.value) mark("#optDate"); refresh();
    };
    pd.addEventListener("change", showPd);
    $$(".datebox .quick button").forEach(function (b) { b.addEventListener("click", function () { pd.value = iso(b.dataset.d === "std" ? STD_DATE : addBiz(TODAY, +b.dataset.d)); showPd(); }); });
    var sd = store.get("wtc_date", ""); if (sd && new Date(sd + "T00:00:00") >= TODAY) pd.value = sd;

    var qi = $("#pdpQty"); qi.value = st.q;
    $("#qMinus").addEventListener("click", function () { st.q = Math.max(1, st.q - 1); qi.value = st.q; refresh(); });
    $("#qPlus").addEventListener("click", function () { st.q++; qi.value = st.q; refresh(); });
    qi.addEventListener("input", function () { st.q = Math.max(1, parseInt(qi.value, 10) || 1); refresh(); });
    $$(".tierrow button").forEach(function (b) { b.addEventListener("click", function () { st.q = +b.dataset.q; qi.value = st.q; refresh(); toast(money(+b.dataset.p) + " per trophy unlocked"); }); });

    function unit() { var u = prod.tiers[0][1]; prod.tiers.forEach(function (t) { if (st.q >= t[0]) u = t[1]; }); return u; }
    function isRush() { var j = judge(st.date); return j && j.k === "rush"; }
    var bBoxes = $$(".bitem input");
    function bsum() { var t = 0, n = 0; bBoxes.forEach(function (c) { c.closest(".bitem").classList.toggle("off", !c.checked); if (c.checked) { t += (c.dataset.id === prod.id ? unit() + (st.plateAdd || 1) : +c.dataset.p) * st.q; n++; } }); $("#bTot").textContent = money(t); $("#bQty").textContent = st.q; $("#bCount").textContent = n; }
    bBoxes.forEach(function (c) { c.addEventListener("change", bsum); });
    function refresh() {
      var u = unit(), each = u + st.plateAdd, sub = each * st.q, save = (prod.p - u) * st.q, rush = isRush() ? RUSH_FEE : 0;
      $("#pPrice").textContent = money(u);
      var ti2 = 0; prod.tiers.forEach(function (t, i) { if (st.q >= t[0]) ti2 = i; });
      $$(".tierrow button").forEach(function (b, i) { b.classList.toggle("on", i === ti2); b.classList.toggle("past", i < ti2); });
      $(".track__fill").style.width = (ti2 / (prod.tiers.length - 1) * 100) + "%";
      var nt = prod.tiers[ti2 + 1], lo = prod.tiers[ti2][0];
      $(".qtynudge span").innerHTML = nt ? "Add <b>" + (nt[0] - st.q) + " more</b> to pay <b>" + money(nt[1]) + "</b>/ea" : "<b>Best price unlocked</b> — " + money(u) + "/ea";
      $(".qtybar i").style.width = nt ? Math.min(100, (st.q - lo) / (nt[0] - lo) * 100) + "%" : "100%";
      $("#sumUnit").textContent = money(u) + " × " + st.q;
      $("#sumPlate").textContent = st.plate ? "+" + money(st.plateAdd * st.q) : "Choose plate";
      $("#sumSaveRow").style.display = save > 0 ? "flex" : "none"; $("#sumSave").textContent = "−" + money(save);
      $("#sumRushRow").style.display = rush ? "flex" : "none";
      $("#sumShip").innerHTML = sub >= FREE_SHIP ? '<b style="color:var(--green)">Free</b>' : "Free over $200 (" + money(FREE_SHIP - sub) + " to go)";
      $("#sumTot").textContent = money(sub + rush); $("#sumEach").textContent = money(each) + " per trophy incl. plate";
      $$(".atc-total").forEach(function (x) { x.textContent = money(sub + rush); });
      $(".sticky-atc .t small").textContent = st.q + " trophies · " + (st.plate || "choose a plate");
      bsum();
    }
    function validate() {
      var miss = [];
      if (!st.fig) miss.push("#optFig");
      if (!st.plate) miss.push("#optPlate");
      if (st.eng === "yes" && st.mode === "same" && !st.lines.join("").trim()) miss.push("#optEng");
      miss.forEach(function (s) { var o = $(s); o.classList.remove("err"); void o.offsetWidth; o.classList.add("err"); });
      if (miss.length) { window.scrollTo({ top: $(miss[0]).getBoundingClientRect().top + scrollY - 140, behavior: "smooth" }); toast("Pick the highlighted option to continue"); }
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
    var bb = $("#bundleAdd");
    if (bb) bb.addEventListener("click", function () {
      if (!st.fig || !st.plate) { validate(); return; }
      bBoxes.forEach(function (c) { if (!c.checked) return; if (c.dataset.id === prod.id) doAdd(); else addToCart({ id: c.dataset.id, q: st.q, opts: ["Team set"] }, true); });
      renderCart(); openCart();
    });
    var mainCta = $(".buy__cta");
    if (mainCta && "IntersectionObserver" in window) new IntersectionObserver(function (en) { $(".sticky-atc").classList.toggle("on", !en[0].isIntersecting && en[0].boundingClientRect.top < 0); }).observe(mainCta);
    var rel = $("#relGrid"); if (rel) rel.innerHTML = ["fob-tball", "f82060", "rp89495", "llring-chp"].map(function (id) { return cardHTML(byId[id]); }).join("");
    paint(false); showPd(); progress();
  }

  /* ======================================================================
     CRO NOTES
     ====================================================================== */
  var notes = $$("[data-note]"), pop = document.createElement("div"), cur = -1;
  pop.className = "npop"; pop.setAttribute("role", "dialog"); document.body.appendChild(pop);
  notes.forEach(function (el, i) {
    var b = document.createElement("button"); b.className = "npin"; b.type = "button"; b.textContent = (i < 9 ? "0" : "") + (i + 1); b.setAttribute("aria-label", "Why: note " + (i + 1));
    b.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); openPop(i); }); el.appendChild(b);
  });
  function openPop(i) {
    cur = i; var el = notes[i], r = $(".npin", el).getBoundingClientRect();
    pop.innerHTML = '<button class="x" aria-label="Close">×</button><b>' + el.dataset.noteT + "</b>" + el.dataset.note + '<div class="nav-n"><button data-n="-1"' + (i ? "" : " hidden") + ">← Prev</button><span>" + (i + 1) + " / " + notes.length + '</span><button data-n="1"' + (i < notes.length - 1 ? "" : " hidden") + ">Next →</button></div>";
    pop.classList.add("on");
    var w = pop.offsetWidth, h = pop.offsetHeight, left = Math.min(innerWidth - w - 16, Math.max(16, r.right - w)), top = r.bottom + 10;
    if (top + h > innerHeight - 10) top = Math.max(10, r.top - h - 10);
    pop.style.left = left + "px"; pop.style.top = top + "px";
  }
  function closePop() { pop.classList.remove("on"); cur = -1; }
  pop.addEventListener("click", function (e) {
    if (e.target.closest(".x")) return closePop();
    var n = e.target.closest("[data-n]"); if (!n) return; var j = cur + +n.dataset.n;
    window.scrollTo({ top: notes[j].getBoundingClientRect().top + scrollY - 140, behavior: "smooth" }); setTimeout(function () { openPop(j); }, 450);
  });
  document.addEventListener("click", function (e) { if (cur > -1 && !e.target.closest(".npop,.npin")) closePop(); });
  window.addEventListener("scroll", function () { if (cur > -1) closePop(); }, { passive: true });
  var fab = $(".notes-fab");
  function setNotes(on) { document.body.classList.toggle("notes-on", on); if (fab) { fab.setAttribute("aria-pressed", on); $(".lbl", fab).textContent = on ? "Hide notes" : "Why this layout?"; } if (!on) closePop(); }
  if (fab) fab.addEventListener("click", function () { setNotes(!document.body.classList.contains("notes-on")); });
  if (/[?&]notes=1/.test(location.search)) setNotes(true);

  /* ======================================================================
     MOTION (GSAP, progressive enhancement)
     ====================================================================== */
  if (window.gsap && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    if ($(".hero")) {
      gsap.from(".hero h1 .hl>span", { yPercent: 110, duration: 1, stagger: .09, ease: "power4.out", clearProps: "transform" });
      gsap.from(".hero__aside > *", { y: 20, opacity: 0, duration: .8, stagger: .08, delay: .3, ease: "power3.out", clearProps: "transform,opacity" });
      gsap.from(".arena", { y: 50, opacity: 0, duration: 1.1, delay: .35, ease: "power3.out", clearProps: "transform,opacity" });
      gsap.from(".podium figcaption", { scaleY: 0, transformOrigin: "bottom", duration: .9, stagger: .1, delay: .6, ease: "power4.out", clearProps: "transform" });
      gsap.from(".podium img", { y: 40, opacity: 0, duration: .9, stagger: .1, delay: .9, ease: "back.out(1.5)", clearProps: "transform,opacity" });
      gsap.from(".dbar", { y: 30, opacity: 0, duration: .8, delay: 1.1, ease: "power3.out", clearProps: "transform,opacity" });
    }
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (ents) {
        ents.forEach(function (en) {
          if (!en.isIntersecting) return; var el = en.target; io.unobserve(el);
          if (el.hasAttribute("data-count")) { var to = parseFloat(el.dataset.count), dec = (el.dataset.count.split(".")[1] || "").length, o = { v: 0 }; gsap.to(o, { v: to, duration: 1.6, ease: "power2.out", onUpdate: function () { el.textContent = o.v.toFixed(dec); } }); return; }
          var kids = el.hasAttribute("data-stagger") ? Array.prototype.slice.call(el.children) : [el];
          gsap.fromTo(kids, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .9, ease: "power3.out", stagger: .07, clearProps: "transform,opacity" });
        });
      }, { rootMargin: "0px 0px -8% 0px" });
      $$("[data-reveal]").forEach(function (el) {
        if (el.getBoundingClientRect().top < innerHeight) return;
        gsap.set(el.hasAttribute("data-stagger") ? Array.prototype.slice.call(el.children) : [el], { opacity: 0, y: 40 }); io.observe(el);
      });
      $$("[data-count]").forEach(function (el) { io.observe(el); });
    }
  }
})();
