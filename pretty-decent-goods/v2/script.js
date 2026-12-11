/* Pretty Decent Goods — Homepage V2 */
(function () {
  "use strict";

  var CDN = "https://cdn.shopify.com/s/files/1/0581/4003/3164/files/";
  var img = function (f, w) { return CDN + f + "?width=" + (w || 700); };
  var money = function (n) { return "$" + n.toFixed(2); };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var fine = window.matchMedia("(pointer: fine)").matches;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- data ---------------- */
  var PRODUCTS = [
    { id: "tee-human", t: "Pretty Decent Human Tee", v: "PDGoods Originals", p: 20, c: 34, cat: "originals", b: "sale", i: img("PRODUCTPHOTOS112026-3_25d1568f-b57f-4010-806b-d08698435c1d.jpg") },
    { id: "kk-black", t: "Classic Black Kit Cat Klock", v: "Kit Cat Klock", p: 60, cat: "klocks", b: "best", i: img("3da512761b58ad489c33d35ea0a432a86de555a9bf7324522548935eaf8e4fe0.jpg"), contain: true },
    { id: "crew-pb", t: "Peanut Butter Remix Crewneck", v: "PDGoods Originals", p: 54, c: 74, cat: "originals", b: "limited", i: img("PRODUCTPHOTOS112026-2_46959eba-4f0e-4151-b1f3-eab33124cd58.jpg") },
    { id: "nw-patch", t: "Depressed In The Northwest Patch", v: "World Famous Original", p: 8, cat: "patches", i: img("577caf41b0be65e7f2cd7ec1865def362ab205d9f512b13be6ee6885f3919a99.png"), contain: true },
    { id: "tee-leash", t: "Off the Leash Printshop Tee", v: "PDGoods Originals", p: 20, c: 34, cat: "originals", b: "sale", i: img("PRODUCTPHOTOS112026-5.jpg") },
    { id: "moon", t: "Moonstruck Hoops, 18k Gold", v: "Peter and June", p: 30, cat: "jewelry", i: img("53080d7447e8a8030974f2c547707efeaff4c597a997d8e8be447b979f81eccc.jpg") },
    { id: "kk-heart", t: "Kit Cat Klock, Heart Eyes", v: "Limited edition", p: 70, cat: "klocks", b: "limited", i: img("8e8e1276cc6567e99f79b8efdcb83a505a7f91a9804877dbb1e090f188f08b60.jpg"), contain: true },
    { id: "astral", t: "Astral Alliance Division Tee", v: "PDGoods Originals", p: 35, cat: "originals", b: "new", i: img("Astral_Alliance.png") },
    { id: "noworries", t: "No Worries If Not Patch", v: "World Famous Original", p: 8, cat: "patches", i: img("300088d09ddcaf0d682a76eaf838ddf75c3be121c7d6747e82fb9edb6034e28e.png"), contain: true },
    { id: "crew-pdh", t: "Pretty Decent Human Athletic Crew", v: "PDGoods Originals", p: 50, cat: "originals", i: img("SpringSummerRelease300dpi-11.jpg") },
    { id: "spike", t: "Handmade Spike Earrings", v: "Bisjoux", p: 68, cat: "jewelry", i: img("efbe107083d1376876293a842e848ddb91d250db475f2b222963c540c3489b45.jpg") },
    { id: "kk-lilac", t: "Pastel Lilac Kit Cat Klock", v: "Kit Cat Klock", p: 70, cat: "klocks", i: img("b1bf638638a7530410021f5aef7072dc949719dd084ed4c48c9f554181f4b80f.jpg"), contain: true },
    { id: "luna", t: "Hiking Club Luna & Sol Tee", v: "PDGoods Originals", p: 34, cat: "originals", i: img("F7D36CD4-28C3-467B-9EDC-81BF35848D38.jpg") },
    { id: "legs", t: "Mystery Girly Legs Keychain", v: "Hellcats USA", p: 12, cat: "patches", i: img("5a2f71722209996be81c19b5fe41b1c0032af0d7f4e5b1c3fe740ea64a871128.png") },
    { id: "studs", t: "Drip Drop Dot Studs, Onyx", v: "Peter and June", p: 34, cat: "jewelry", i: img("TrinketsShoot-36.jpg") }
  ];
  var UPSELLS = [
    { id: "pickle", t: "Can I Have Your Pickle? Button", p: 3, i: img("dce085bcd8e7182ba69e97abf73e1b7ef52e1c26f57a5403cd53c660b6684732.png", 200) },
    { id: "stop", t: "Stop Expecting Things Sticker", p: 4, i: img("b65e326f8e799d6455a471ae901f661d05f916c31b841fbd3f1fc9753ce13392.png", 200) },
    { id: "dark-patch", t: "Let's Get Dark Together Patch", p: 4, i: img("8751870d5c01dec98c76df2f95a80a4c80304c3f65ff0384bf95f990c61e28d5.png", 200) },
    { id: "noworries", t: "No Worries If Not Patch", p: 8, i: img("300088d09ddcaf0d682a76eaf838ddf75c3be121c7d6747e82fb9edb6034e28e.png", 200) },
    { id: "legs", t: "Mystery Girly Legs Keychain", p: 12, i: img("5a2f71722209996be81c19b5fe41b1c0032af0d7f4e5b1c3fe740ea64a871128.png", 200) }
  ];
  var KLOCKS = {
    black: { n: "Classic Black", p: 60, f: "3da512761b58ad489c33d35ea0a432a86de555a9bf7324522548935eaf8e4fe0.jpg", bg: "#e7e3dc" },
    heart: { n: "Heart Eyes, Limited Edition", p: 70, f: "8e8e1276cc6567e99f79b8efdcb83a505a7f91a9804877dbb1e090f188f08b60.jpg", bg: "#f7d4da" },
    lilac: { n: "Pastel Lilac", p: 70, f: "b1bf638638a7530410021f5aef7072dc949719dd084ed4c48c9f554181f4b80f.jpg", bg: "#e3d9f6" },
    orange: { n: "Festival Orange", p: 70, f: "481b8cfe9b205e1ae5f8f37a591fe12518e45095b41aea936d7ee8dd247da8f2.jpg", bg: "#fbe0c0" },
    cherry: { n: "Space Cherry", p: 70, f: "a7e24c4afb2114d51f489e792e482dfe7fc34ab6afe3028a9ab606d455d1b14f.jpg", bg: "#f6cccc" },
    green: { n: "Classic Green", p: 70, f: "84c2900b0cd2fc12bcbe542f2256e65c0e3703080d6f0e961e969233d92e74d6.jpg", bg: "#d4ecd6", out: true }
  };
  var CATALOG = {};
  PRODUCTS.concat(UPSELLS).forEach(function (p) { if (!CATALOG[p.id]) CATALOG[p.id] = p; });
  Object.keys(KLOCKS).forEach(function (k) {
    if (!CATALOG["kk-" + k]) CATALOG["kk-" + k] = { id: "kk-" + k, t: KLOCKS[k].n + " Kit Cat Klock", p: KLOCKS[k].p, i: img(KLOCKS[k].f), contain: true };
  });

  /* ---------------- hero switch ---------------- */
  var sw = $(".switch");
  $$(".switch__opt").forEach(function (b) {
    b.addEventListener("click", function () {
      var m = b.dataset.mode;
      sw.dataset.mode = m;
      $$(".switch__opt").forEach(function (x) { var on = x === b; x.classList.toggle("is-active", on); x.setAttribute("aria-selected", on); });
      $$(".hero [data-panel]").forEach(function (p) { p.classList.toggle("is-active", p.dataset.panel === m); });
    });
  });

  /* ---------------- product rail ---------------- */
  var rail = $(".js-rail");
  var badge = { sale: "Sale", limited: "Limited", new: "New", best: "Best seller" };
  rail.innerHTML = PRODUCTS.map(function (p) {
    return '<article class="pcard" data-cat="' + p.cat + '">' +
      '<div class="pcard__media">' + (p.b ? '<span class="pcard__badge pcard__badge--' + p.b + '">' + badge[p.b] + "</span>" : "") +
      '<img src="' + p.i + '" alt="' + p.t + '" loading="lazy" draggable="false"' + (p.contain ? ' class="contain"' : "") + ">" +
      '<button class="pcard__add js-add" data-id="' + p.id + '" aria-label="Add ' + p.t + ' to cart"><b>+</b><span>Add to cart</span></button></div>' +
      '<div class="pcard__body"><div><h3 class="pcard__t">' + p.t + '</h3><p class="pcard__v">' + p.v + "</p></div>" +
      '<p class="pcard__p">' + money(p.p) + (p.c ? "<s>" + money(p.c) + "</s>" : "") + "</p></div></article>";
  }).join("");

  function railProgress() {
    var max = rail.scrollWidth - rail.clientWidth;
    var vis = rail.clientWidth / rail.scrollWidth;
    var bar = $(".js-rail-bar");
    bar.style.width = Math.max(8, vis * 100) + "%";
    bar.style.transform = "translateX(" + (max > 0 ? (rail.scrollLeft / max) * ((1 / vis) - 1) * 100 : 0) + "%)";
  }
  rail.addEventListener("scroll", railProgress, { passive: true });
  window.addEventListener("resize", railProgress);
  var step = function () { var c = $(".pcard:not(.is-hidden)", rail); return c ? c.offsetWidth + 20 : 300; };
  $(".js-next").addEventListener("click", function () { rail.scrollBy({ left: step() * 2, behavior: "smooth" }); });
  $(".js-prev").addEventListener("click", function () { rail.scrollBy({ left: -step() * 2, behavior: "smooth" }); });

  // drag to scroll (desktop)
  var drag = { on: false, x: 0, s: 0, moved: false };
  rail.addEventListener("pointerdown", function (e) {
    if (e.pointerType !== "mouse" || e.target.closest("button")) return;
    drag.on = true; drag.moved = false; drag.x = e.clientX; drag.s = rail.scrollLeft;
  });
  window.addEventListener("pointermove", function (e) {
    if (!drag.on) return;
    var dx = e.clientX - drag.x;
    if (Math.abs(dx) > 4) { drag.moved = true; rail.classList.add("is-drag"); }
    rail.scrollLeft = drag.s - dx;
  });
  window.addEventListener("pointerup", function () { drag.on = false; rail.classList.remove("is-drag"); });

  $$(".tab").forEach(function (t) {
    t.addEventListener("click", function () {
      $$(".tab").forEach(function (x) { x.classList.toggle("is-active", x === t); });
      var f = t.dataset.filter;
      $$(".pcard", rail).forEach(function (c) { c.classList.toggle("is-hidden", f !== "all" && c.dataset.cat !== f); });
      rail.scrollTo({ left: 0 });
      if (window.gsap && !reduce) gsap.fromTo($$(".pcard:not(.is-hidden)", rail), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .6, stagger: .05, ease: "power3.out" });
      setTimeout(railProgress, 50);
    });
  });
  railProgress();

  /* ---------------- panels ---------------- */
  var scrim = $(".scrim");
  var lenis = null;
  function openPanel(id) {
    closeAll();
    var el = $('[data-panel-id="' + id + '"]'); if (!el) return;
    el.classList.add("is-open"); el.setAttribute("aria-hidden", "false");
    if (id === "cart") scrim.classList.add("is-on");
    document.documentElement.style.overflow = "hidden";
    if (lenis) lenis.stop();
    if (id === "search") setTimeout(function () { $("input", el).focus(); }, 150);
  }
  function closeAll() {
    $$("[data-panel-id]").forEach(function (el) { el.classList.remove("is-open"); el.setAttribute("aria-hidden", "true"); });
    scrim.classList.remove("is-on");
    document.documentElement.style.overflow = "";
    if (lenis) lenis.start();
  }
  document.addEventListener("click", function (e) {
    var o = e.target.closest("[data-open]");
    if (o) { e.preventDefault(); openPanel(o.dataset.open); return; }
    if (e.target.closest("[data-close]") || e.target.classList.contains("search")) closeAll();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeAll(); closeCro(); } });

  /* ---------------- cart ---------------- */
  var T1 = 75, T2 = 120;
  var cart = [], gift = false;
  try { cart = JSON.parse(localStorage.getItem("pdg-cart-v2") || "[]").filter(function (l) { return CATALOG[l.id]; }); } catch (e) { cart = []; }

  function add(id, open) {
    if (!CATALOG[id]) return;
    var l = cart.filter(function (x) { return x.id === id; })[0];
    if (l) l.q++; else cart.push({ id: id, q: 1 });
    render();
    $$(".js-count").forEach(function (c) { c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); });
    if (open) openPanel("cart"); else toast("Added to cart ✓");
  }
  function sub() { return cart.reduce(function (s, l) { return s + CATALOG[l.id].p * l.q; }, 0) + (gift && cart.length ? 4 : 0); }
  function render() {
    localStorage.setItem("pdg-cart-v2", JSON.stringify(cart));
    var n = cart.reduce(function (s, l) { return s + l.q; }, 0);
    $$(".js-count").forEach(function (c) { c.textContent = n; });
    $(".js-lines").innerHTML = cart.map(function (l) {
      var p = CATALOG[l.id];
      return '<div class="cl"><img src="' + p.i + '" alt=""' + (p.contain ? ' style="object-fit:contain;padding:6px"' : "") + ">" +
        '<div><p class="cl__t">' + p.t + '</p><p class="cl__m">' + money(p.p) + "</p>" +
        '<div class="qty"><button data-q="-1" data-id="' + l.id + '" aria-label="Decrease">−</button><span>' + l.q + '</span><button data-q="1" data-id="' + l.id + '" aria-label="Increase">+</button></div></div>' +
        '<div class="cl__r"><span class="cl__p">' + money(p.p * l.q) + '</span><button class="cl__rm" data-rm="' + l.id + '">Remove</button></div></div>';
    }).join("");
    $(".js-empty").classList.toggle("is-on", !cart.length);
    var s = sub();
    $(".js-sub").textContent = money(s);
    $(".js-tier-bar").style.width = Math.min(100, (s / T2) * 100) + "%";
    $$(".tiers__node").forEach(function (nd) { nd.classList.toggle("is-hit", s >= +nd.dataset.at); });
    $(".js-tier-msg").innerHTML = s >= T2 ? "You've unlocked <b style='color:var(--green)'>free shipping + a free sticker pack</b> 🎉"
      : s >= T1 ? "Free shipping unlocked ✓ Add <b>" + money(T2 - s) + "</b> for a free sticker pack"
      : "Add <b>" + money(T1 - s) + "</b> for free shipping";
    var ids = cart.map(function (l) { return l.id; });
    var ups = UPSELLS.filter(function (u) { return ids.indexOf(u.id) < 0; }).slice(0, 3);
    $(".ups").style.display = ups.length ? "" : "none";
    $(".js-ups").innerHTML = ups.map(function (u) {
      return '<div class="up"><img src="' + u.i + '" alt="" loading="lazy"><div><p>' + u.t + "</p><small>" + money(u.p) + '</small></div><button class="js-add" data-id="' + u.id + '" data-stay="1">Add</button></div>';
    }).join("");
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest(".js-add");
    if (a) {
      e.preventDefault();
      if (drag.moved) { drag.moved = false; return; }
      add(a.dataset.id, !a.dataset.stay); return;
    }
    var q = e.target.closest("[data-q]");
    if (q) { var l = cart.filter(function (x) { return x.id === q.dataset.id; })[0]; l.q += +q.dataset.q; if (l.q < 1) cart.splice(cart.indexOf(l), 1); render(); return; }
    var r = e.target.closest("[data-rm]");
    if (r) { cart = cart.filter(function (x) { return x.id !== r.dataset.rm; }); render(); }
  });
  $(".js-gift").addEventListener("change", function (e) { gift = e.target.checked; render(); });
  render();

  var toastEl = $(".js-toast"), tt;
  function toast(m) { toastEl.textContent = m; toastEl.classList.add("is-on"); clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove("is-on"); }, 2200); }

  /* ---------------- klock ---------------- */
  var kk = "black";
  $$(".sw").forEach(function (b) {
    b.addEventListener("click", function () {
      kk = b.dataset.k; var k = KLOCKS[kk];
      $$(".sw").forEach(function (x) { x.classList.toggle("is-active", x === b); });
      $(".klock").style.setProperty("--kbg", k.bg);
      var im = $(".js-klock-img"); im.classList.add("swap");
      setTimeout(function () { im.onload = function () { im.classList.remove("swap"); }; im.src = img(k.f); im.alt = k.n + " Kit Cat Klock"; }, 250);
      $(".js-klock-name").textContent = k.n;
      $(".js-klock-price").textContent = money(k.p);
      var st = $(".js-klock-stock"), btn = $(".js-klock-add span");
      st.classList.toggle("is-out", !!k.out);
      st.innerHTML = k.out ? '<span class="dot"></span> Sold out · back soon' : '<span class="dot"></span> In stock · ships in 1–2 days';
      btn.textContent = k.out ? "Notify me when it's back" : "Add to cart";
    });
  });
  $(".js-klock-add").addEventListener("click", function () {
    if (KLOCKS[kk].out) { toast("We'll email you when Classic Green is back"); return; }
    add("kk-" + kk, true);
  });

  /* ---------------- sticker studio ---------------- */
  var QTY = [50, 100, 250, 500, 1000], BASE = { 2: .9, 3: 1.18, 4: 1.5, 5: 1.85 }, DISC = [1, .58, .42, .33, .26], SHP = { die: 1, circle: .95, square: .92, rect: .95 };
  var st = { shape: "die", size: "3", qty: 1 };
  var sticker = $(".js-sticker");
  function studio() {
    var each = BASE[st.size] * SHP[st.shape] * DISC[st.qty], q = QTY[st.qty], total = Math.round(each * q);
    $(".js-total").textContent = "$" + total;
    $(".js-each").textContent = "$" + (total / q).toFixed(2) + " each";
    $(".js-save").textContent = st.qty ? "you save " + Math.round((1 - DISC[st.qty]) * 100) + "%" : "best value at 250+";
    $(".js-qty-label").textContent = q;
    sticker.dataset.shape = st.shape;
    sticker.style.setProperty("--s", { 2: .72, 3: 1, 4: 1.18, 5: 1.32 }[st.size]);
    $(".js-dim").textContent = st.shape === "rect" ? st.size + "″ × " + Math.max(1, Math.round(st.size * .6)) + "″" : st.size + "″ × " + st.size + "″";
  }
  [["js-shape", "shape"], ["js-size", "size"], ["js-qty", "qty"]].forEach(function (g) {
    $$("." + g[0] + " button").forEach(function (b) {
      b.addEventListener("click", function () {
        $$("." + g[0] + " button").forEach(function (x) { x.classList.toggle("is-active", x === b); });
        st[g[1]] = g[1] === "qty" ? +b.dataset.v : b.dataset.v; studio();
      });
    });
  });
  studio();

  /* ---------------- shops ---------------- */
  $(".js-shop-search").addEventListener("input", function (e) {
    var v = e.target.value.trim().toLowerCase(), any = false;
    $$(".srow").forEach(function (r) { var hit = !v || r.dataset.name.indexOf(v) > -1; if (hit) any = true; r.classList.toggle("is-hidden", !hit); });
    $(".js-none").classList.toggle("is-on", !any);
  });
  function tick() {
    $$(".srow__cd[data-end]").forEach(function (c) {
      var ms = new Date(c.dataset.end) - new Date(), o = $(".js-cd", c);
      if (ms <= 0) { o.textContent = "Closing soon"; return; }
      var d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
      o.textContent = d + "d " + String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
    });
    var hol = $(".js-holiday");
    if (hol) { var ms = new Date("2026-12-13T23:59:00") - new Date(), d = Math.ceil(ms / 864e5); hol.textContent = ms <= 0 ? "soon" : d <= 1 ? "today" : "in " + d + " days"; }
  }
  tick(); setInterval(tick, 1000);

  /* ---------------- collections accordion ---------------- */
  $$(".panel").forEach(function (p) {
    var open = function () { $$(".panel").forEach(function (x) { x.classList.toggle("is-open", x === p); }); };
    p.addEventListener("mouseenter", function () { if (fine) open(); });
    p.addEventListener("focus", open);
    p.addEventListener("click", function (e) { if (!p.classList.contains("is-open")) { e.preventDefault(); open(); } });
  });

  /* ---------------- reviews ---------------- */
  var qs = $$(".rv__q"), qi = 0, qt;
  function showQ(i) {
    qi = (i + qs.length) % qs.length;
    qs.forEach(function (q, n) { q.classList.toggle("is-active", n === qi); });
    $(".js-rv-i").textContent = "0" + (qi + 1) + " / 0" + qs.length;
    clearInterval(qt); qt = setInterval(function () { showQ(qi + 1); }, 6500);
  }
  $(".js-rv-next").addEventListener("click", function () { showQ(qi + 1); });
  $(".js-rv-prev").addEventListener("click", function () { showQ(qi - 1); });
  showQ(0);

  /* ---------------- wholesale tabs ---------------- */
  function setTab(t) {
    $$(".wh__tabs button").forEach(function (b) { b.classList.toggle("is-active", b.dataset.tab === t); });
    $$(".wh__form").forEach(function (f) { f.classList.toggle("is-active", f.dataset.form === t); });
  }
  $$(".wh__tabs button").forEach(function (b) { b.addEventListener("click", function () { setTab(b.dataset.tab); }); });
  $$("[data-tab-link]").forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); setTab(a.dataset.tabLink); }); });

  /* ---------------- CRO ---------------- */
  var cro = $(".js-cro"), croBtn = $(".js-cro-toggle");
  function closeCro() { cro.classList.remove("is-open"); cro.setAttribute("aria-hidden", "true"); croBtn.setAttribute("aria-expanded", "false"); }
  croBtn.addEventListener("click", function () { var o = !cro.classList.contains("is-open"); cro.classList.toggle("is-open", o); cro.setAttribute("aria-hidden", String(!o)); croBtn.setAttribute("aria-expanded", String(o)); });
  $(".js-cro-close").addEventListener("click", closeCro);
  $(".js-pins").addEventListener("change", function (e) { document.body.classList.toggle("show-pins", e.target.checked); });

  /* ---------------- nav + dock ---------------- */
  var nav = $(".nav"), dock = $(".dock"), lastY = 0;
  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle("is-scrolled", y > 20);
    nav.classList.toggle("is-hidden", y > 500 && y > lastY + 4);
    if (y < lastY - 4) nav.classList.remove("is-hidden");
    dock.classList.toggle("is-on", y > 500);
    lastY = y;
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------------- cursor, index float, magnetic ---------------- */
  if (fine && !reduce) {
    var cur = $(".cursor"), cx = 0, cy = 0, tx = 0, ty = 0;
    window.addEventListener("mousemove", function (e) { tx = e.clientX; ty = e.clientY; });
    (function loop() { cx += (tx - cx) * .2; cy += (ty - cy) * .2; cur.style.transform = "translate(" + cx + "px," + cy + "px)"; requestAnimationFrame(loop); })();
    document.addEventListener("mouseover", function (e) { cur.classList.toggle("is-big", !!e.target.closest("a, button, .panel, .sw, input, label")); });

    var fl = $(".idx__float"), fimg = $("img", fl), fx = 0, fy = 0, gx = 0, gy = 0;
    $$(".idx__row").forEach(function (r) {
      r.addEventListener("mouseenter", function () { fimg.src = r.dataset.img; fl.classList.add("is-on"); });
      r.addEventListener("mouseleave", function () { fl.classList.remove("is-on"); });
    });
    window.addEventListener("mousemove", function (e) { gx = e.clientX + 30; gy = e.clientY - 170; });
    (function loop2() { fx += (gx - fx) * .12; fy += (gy - fy) * .12; fl.style.left = fx + "px"; fl.style.top = fy + "px"; requestAnimationFrame(loop2); })();

    $$(".magnetic").forEach(function (m) {
      m.addEventListener("mousemove", function (e) {
        var r = m.getBoundingClientRect();
        m.style.transform = "translate(" + (e.clientX - r.left - r.width / 2) * .18 + "px," + (e.clientY - r.top - r.height / 2) * .3 + "px)";
      });
      m.addEventListener("mouseleave", function () { m.style.transform = ""; });
    });
  }

  /* ---------------- smooth scroll + motion ---------------- */
  window.addEventListener("load", function () {
    if (reduce) return;
    if (window.Lenis) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      document.documentElement.classList.add("lenis");
      $$('a[href^="#"]').forEach(function (a) {
        a.addEventListener("click", function (e) {
          var id = a.getAttribute("href"); if (id.length < 2) return;
          var t = $(id); if (!t) return; e.preventDefault(); closeAll(); lenis.scrollTo(t, { offset: -90 });
        });
      });
    }
    if (!window.gsap) { if (lenis) (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(); return; }
    gsap.registerPlugin(ScrollTrigger);
    if (lenis) { lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add(function (t) { lenis.raf(t * 1000); }); gsap.ticker.lagSmoothing(0); }

    gsap.from(".hero__title .w", { yPercent: 105, opacity: 0, duration: 1.1, stagger: .06, ease: "power4.out" });
    gsap.from(".hero__left > *", { y: 30, opacity: 0, duration: .9, stagger: .08, delay: .45, ease: "power3.out" });
    gsap.from(".hero__stage.is-active .hm", { clipPath: "inset(100% 0 0 0)", duration: 1.3, stagger: .12, delay: .2, ease: "expo.out" });
    gsap.from(".hero__stage.is-active .hcard", { y: 40, opacity: 0, duration: .9, delay: 1, ease: "power3.out" });

    $$(".head, .klock__info, .stickers__intro, .print__flow > .print__lead, .wh__grid > div:first-child, .faq__grid > div:first-child, .rv__meta").forEach(function (el) {
      gsap.from(el.children, { y: 40, opacity: 0, duration: 1, stagger: .08, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } });
    });
    ScrollTrigger.batch(".idx li, .srow, .print__steps li, .qa details, .panel, .wh__facts div", {
      start: "top 92%", once: true,
      onEnter: function (b) { gsap.from(b, { y: 40, opacity: 0, duration: .9, stagger: .07, ease: "power3.out" }); }
    });
    gsap.from(".pcard", { x: 80, opacity: 0, duration: 1, stagger: .06, ease: "power3.out", scrollTrigger: { trigger: ".rail", start: "top 85%" } });
    gsap.from(".studio", { y: 80, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ".studio", start: "top 85%" } });
    gsap.from(".klock__img", { y: 80, rotate: -10, opacity: 0, duration: 1.2, ease: "back.out(1.4)", scrollTrigger: { trigger: ".klock", start: "top 70%" } });
    gsap.from(".klock__buy", { x: 60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".klock", start: "top 65%" } });
    gsap.fromTo(".klock__word", { xPercent: -42 }, { xPercent: -58, ease: "none", scrollTrigger: { trigger: ".klock", scrub: true } });
    gsap.to(".print__img img", { yPercent: -12, ease: "none", scrollTrigger: { trigger: ".printshop", scrub: true } });
    gsap.from(".popup", { scale: .94, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".popup", start: "top 88%" } });
    gsap.from(".su", { clipPath: "inset(12% 6% 12% 6% round 36px)", duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".su", start: "top 85%" } });
    gsap.from(".footer__word", { yPercent: 40, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".footer__word", start: "top 98%" } });
  });
})();
