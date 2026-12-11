/* Pretty Decent Goods — homepage concept */
(function () {
  "use strict";

  var CDN = "https://cdn.shopify.com/s/files/1/0581/4003/3164/files/";
  var img = function (f, w) { return CDN + f + "?width=" + (w || 600); };
  var money = function (n) { return "$" + n.toFixed(2); };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------------- products ---------------- */
  var PRODUCTS = [
    { id: "tee-human", t: "Pretty Decent Human Black Tee", v: "PDGoods Originals", p: 20, c: 34, cat: "originals", b: "sale", i: img("PRODUCTPHOTOS112026-3_25d1568f-b57f-4010-806b-d08698435c1d.jpg") },
    { id: "crew-pb", t: "Pretty Decent Human Remix Peanut Butter Crewneck", v: "PDGoods Originals", p: 54, c: 74, cat: "originals", b: "limited", i: img("PRODUCTPHOTOS112026-2_46959eba-4f0e-4151-b1f3-eab33124cd58.jpg") },
    { id: "kk-black", t: "Classic Black Kit Cat Klock", v: "Kit Cat Klock", p: 60, cat: "klocks", b: "best", i: img("3da512761b58ad489c33d35ea0a432a86de555a9bf7324522548935eaf8e4fe0.jpg"), contain: true },
    { id: "tee-leash", t: "Off the Leash Printshop Tee", v: "PDGoods Originals", p: 20, c: 34, cat: "originals", b: "sale", i: img("PRODUCTPHOTOS112026-5.jpg") },
    { id: "nw-patch", t: "Depressed In The Northwest Patch", v: "World Famous Original", p: 8, cat: "patches", i: img("577caf41b0be65e7f2cd7ec1865def362ab205d9f512b13be6ee6885f3919a99.png"), contain: true },
    { id: "astral", t: "Astral Alliance Division Tee", v: "PDGoods Originals", p: 35, cat: "originals", b: "new", i: img("Astral_Alliance.png") },
    { id: "moon", t: "Moonstruck Hoops – 18k Gold Plated", v: "Peter and June", p: 30, cat: "jewelry", i: img("53080d7447e8a8030974f2c547707efeaff4c597a997d8e8be447b979f81eccc.jpg") },
    { id: "kk-heart", t: "Kit Cat Klock – Heart Eyes Limited Edition", v: "Kit Cat Klock", p: 70, cat: "klocks", b: "limited", i: img("8e8e1276cc6567e99f79b8efdcb83a505a7f91a9804877dbb1e090f188f08b60.jpg"), contain: true },
    { id: "noworries", t: "No Worries If Not Patch", v: "World Famous Original", p: 8, cat: "patches", i: img("300088d09ddcaf0d682a76eaf838ddf75c3be121c7d6747e82fb9edb6034e28e.png"), contain: true },
    { id: "crew-pdh", t: "Pretty Decent Human Athletic Crewneck", v: "PDGoods Originals", p: 50, cat: "originals", i: img("SpringSummerRelease300dpi-11.jpg") },
    { id: "spike", t: "Handmade Spike Earrings", v: "Bisjoux", p: 68, cat: "jewelry", i: img("efbe107083d1376876293a842e848ddb91d250db475f2b222963c540c3489b45.jpg") },
    { id: "kk-lilac", t: "Pastel Lilac Kit Cat Klock", v: "Kit Cat Klock", p: 70, cat: "klocks", i: img("b1bf638638a7530410021f5aef7072dc949719dd084ed4c48c9f554181f4b80f.jpg"), contain: true },
    { id: "luna", t: "Hiking Club Luna & Sol Tee", v: "PDGoods Originals", p: 34, cat: "originals", i: img("F7D36CD4-28C3-467B-9EDC-81BF35848D38.jpg") },
    { id: "legs", t: "Mystery Girly Legs Keychain", v: "Hellcats USA", p: 12, cat: "patches", i: img("5a2f71722209996be81c19b5fe41b1c0032af0d7f4e5b1c3fe740ea64a871128.png") },
    { id: "studs", t: "Drip Drop Dot Studs: Onyx", v: "Peter and June", p: 34, cat: "jewelry", i: img("TrinketsShoot-36.jpg") },
    { id: "dark-patch", t: "Let's Get Dark Together Patch", v: "Hellcats USA", p: 4, cat: "patches", i: img("8751870d5c01dec98c76df2f95a80a4c80304c3f65ff0384bf95f990c61e28d5.png"), contain: true }
  ];
  var UPSELLS = [
    { id: "pickle", t: "Can I Have Your Pickle? Button", p: 3, i: img("dce085bcd8e7182ba69e97abf73e1b7ef52e1c26f57a5403cd53c660b6684732.png", 300) },
    { id: "stop", t: "Stop Expecting Things Sticker", p: 4, i: img("b65e326f8e799d6455a471ae901f661d05f916c31b841fbd3f1fc9753ce13392.png", 300) },
    { id: "dark-patch", t: "Let's Get Dark Together Patch", p: 4, i: img("8751870d5c01dec98c76df2f95a80a4c80304c3f65ff0384bf95f990c61e28d5.png", 300) },
    { id: "pickle2", t: "Do You Want My Pickle? Button", p: 3, i: img("293b1f3f6a372195d64852f8243d77223899627d59b7d1f2fe013142cc43dd64.png", 300) },
    { id: "noworries", t: "No Worries If Not Patch", p: 8, i: img("300088d09ddcaf0d682a76eaf838ddf75c3be121c7d6747e82fb9edb6034e28e.png", 300) },
    { id: "legs", t: "Mystery Girly Legs Keychain", p: 12, i: img("5a2f71722209996be81c19b5fe41b1c0032af0d7f4e5b1c3fe740ea64a871128.png", 300) }
  ];
  var KLOCKS = {
    black: { n: "Classic Black", p: 60, f: "3da512761b58ad489c33d35ea0a432a86de555a9bf7324522548935eaf8e4fe0.jpg", g: "#d9d4cc" },
    heart: { n: "Heart Eyes Limited Edition", p: 70, f: "8e8e1276cc6567e99f79b8efdcb83a505a7f91a9804877dbb1e090f188f08b60.jpg", g: "#ffc2cc" },
    lilac: { n: "Pastel Lilac", p: 70, f: "b1bf638638a7530410021f5aef7072dc949719dd084ed4c48c9f554181f4b80f.jpg", g: "#cdbdf5" },
    orange: { n: "Festival Orange", p: 70, f: "481b8cfe9b205e1ae5f8f37a591fe12518e45095b41aea936d7ee8dd247da8f2.jpg", g: "#ffd29a" },
    cherry: { n: "Space Cherry", p: 70, f: "a7e24c4afb2114d51f489e792e482dfe7fc34ab6afe3028a9ab606d455d1b14f.jpg", g: "#ffb3b3" },
    green: { n: "Classic Green", p: 70, f: "84c2900b0cd2fc12bcbe542f2256e65c0e3703080d6f0e961e969233d92e74d6.jpg", g: "#b6e8bf", out: true }
  };
  var CATALOG = {};
  PRODUCTS.concat(UPSELLS).forEach(function (p) { if (!CATALOG[p.id]) CATALOG[p.id] = p; });
  Object.keys(KLOCKS).forEach(function (k) {
    var o = KLOCKS[k];
    if (!CATALOG["kk-" + k]) CATALOG["kk-" + k] = { id: "kk-" + k, t: o.n + " Kit Cat Klock", p: o.p, i: img(o.f), contain: true };
  });

  /* ---------------- render grid ---------------- */
  var grid = $(".js-grid");
  var badgeTxt = { sale: "Sale", limited: "Limited", new: "New", best: "Best seller" };
  grid.innerHTML = PRODUCTS.map(function (p, idx) {
    var save = p.c ? Math.round((1 - p.p / p.c) * 100) : 0;
    return '<article class="card" data-cat="' + p.cat + '" data-idx="' + idx + '">' +
      '<div class="card__media">' +
      (p.b ? '<span class="badge badge--' + p.b + '">' + badgeTxt[p.b] + "</span>" : "") +
      '<img src="' + p.i + '" alt="' + p.t + '" loading="lazy"' + (p.contain ? ' class="contain"' : "") + ">" +
      '<button class="card__quick js-add" data-id="' + p.id + '">Quick add +</button>' +
      "</div>" +
      '<div class="card__body"><p class="card__vendor">' + p.v + '</p><h3 class="card__title">' + p.t + "</h3>" +
      '<p class="card__price">' + money(p.p) + (p.c ? "<s>" + money(p.c) + '</s><span class="save">Save ' + save + "%</span>" : "") + "</p></div>" +
      "</article>";
  }).join("");

  var LIMIT = 8;
  function applyFilter(f) {
    var shown = 0;
    $$(".card", grid).forEach(function (c) {
      var ok = (f === "all" || c.dataset.cat === f) && shown < LIMIT;
      if (ok) shown++;
      c.classList.toggle("is-hidden", !ok);
    });
    if (window.gsap) gsap.fromTo($$(".card:not(.is-hidden)", grid), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .5, stagger: .05, ease: "power3.out" });
  }
  applyFilter("all");
  $$(".chip").forEach(function (b) {
    b.addEventListener("click", function () {
      $$(".chip").forEach(function (x) { x.classList.remove("is-active"); x.setAttribute("aria-selected", "false"); });
      b.classList.add("is-active"); b.setAttribute("aria-selected", "true");
      applyFilter(b.dataset.filter);
    });
  });

  /* ---------------- panels (cart / menu / search) ---------------- */
  var scrim = $(".scrim");
  function openPanel(id) {
    closeAll();
    var el = document.querySelector('[data-panel-id="' + id + '"]');
    if (!el) return;
    el.classList.add(id === "search" ? "is-open" : "is-open");
    el.setAttribute("aria-hidden", "false");
    if (id !== "search") scrim.classList.add("is-on");
    document.body.style.overflow = "hidden";
    if (id === "search") setTimeout(function () { $("input", el).focus(); }, 100);
  }
  function closeAll() {
    $$("[data-panel-id]").forEach(function (el) { el.classList.remove("is-open"); el.setAttribute("aria-hidden", "true"); });
    scrim.classList.remove("is-on");
    document.body.style.overflow = "";
  }
  document.addEventListener("click", function (e) {
    var o = e.target.closest("[data-open]");
    if (o) { e.preventDefault(); openPanel(o.dataset.open); return; }
    if (e.target.closest("[data-close]")) closeAll();
    if (e.target.classList.contains("search-ov")) closeAll();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeAll(); closeCro(); } });

  /* ---------------- cart ---------------- */
  var FREE = 75;
  var cart = [];
  var gift = false;
  try { cart = JSON.parse(localStorage.getItem("pdg-cart") || "[]"); } catch (e) { cart = []; }

  function addToCart(id, open) {
    var p = CATALOG[id]; if (!p) return;
    var line = cart.filter(function (l) { return l.id === id; })[0];
    if (line) line.q++; else cart.push({ id: id, q: 1 });
    renderCart();
    var cnt = $(".js-count"); cnt.classList.remove("bump"); void cnt.offsetWidth; cnt.classList.add("bump");
    if (open !== false) openPanel("cart"); else toast("Added " + p.t);
  }
  function subtotal() {
    return cart.reduce(function (s, l) { return s + CATALOG[l.id].p * l.q; }, 0) + (gift && cart.length ? 4 : 0);
  }
  function renderCart() {
    localStorage.setItem("pdg-cart", JSON.stringify(cart));
    var count = cart.reduce(function (s, l) { return s + l.q; }, 0);
    $(".js-count").textContent = count;
    $(".js-count-text").textContent = "(" + count + ")";
    $(".js-cart-items").innerHTML = cart.map(function (l) {
      var p = CATALOG[l.id];
      return '<div class="cline"><img src="' + p.i + '" alt=""' + (p.contain ? ' style="object-fit:contain"' : "") + ">" +
        '<div><p class="cline__title">' + p.t + '</p><p class="cline__meta">' + money(p.p) + " each</p>" +
        '<div class="qty"><button data-q="-1" data-id="' + l.id + '" aria-label="Decrease">−</button><span>' + l.q + '</span><button data-q="1" data-id="' + l.id + '" aria-label="Increase">+</button></div></div>' +
        '<div class="cline__right"><span class="cline__price">' + money(p.p * l.q) + '</span><button class="cline__rm" data-rm="' + l.id + '">Remove</button></div></div>';
    }).join("");
    $(".js-cart-empty").classList.toggle("is-on", !cart.length);

    var sub = subtotal();
    $(".js-subtotal").textContent = money(sub);
    var pct = Math.min(100, (sub / FREE) * 100);
    $(".js-ship-bar").style.width = pct + "%";
    $(".js-ship-truck").style.left = Math.max(3, pct) + "%";
    $(".ship__bar").classList.toggle("is-done", sub >= FREE);
    $(".js-ship-msg").innerHTML = sub >= FREE
      ? "🎉 Nice! You've unlocked <b style='color:var(--green)'>free shipping</b>"
      : "You're <b>" + money(FREE - sub) + "</b> away from free shipping";

    var inCart = cart.map(function (l) { return l.id; });
    var ups = UPSELLS.filter(function (u) { return inCart.indexOf(u.id) < 0; }).slice(0, 5);
    $(".upsell").style.display = ups.length ? "" : "none";
    $(".js-upsell").innerHTML = ups.map(function (u) {
      return '<div class="up"><img src="' + u.i + '" alt="" loading="lazy"><p>' + u.t + "</p><b>" + money(u.p) + '</b><button class="js-add" data-id="' + u.id + '" data-stay="1">+ Add</button></div>';
    }).join("");
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest(".js-add");
    if (a) { e.preventDefault(); addToCart(a.dataset.id, !a.dataset.stay); if (a.dataset.stay) toast("Added to cart ✓"); return; }
    var q = e.target.closest("[data-q]");
    if (q) {
      var l = cart.filter(function (x) { return x.id === q.dataset.id; })[0];
      l.q += +q.dataset.q;
      if (l.q < 1) cart.splice(cart.indexOf(l), 1);
      renderCart(); return;
    }
    var rm = e.target.closest("[data-rm]");
    if (rm) { cart = cart.filter(function (x) { return x.id !== rm.dataset.rm; }); renderCart(); }
  });
  $(".js-gift").addEventListener("change", function (e) { gift = e.target.checked; renderCart(); });
  renderCart();

  var toastEl = $(".js-toast"), toastT;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add("is-on");
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove("is-on"); }, 2200);
  }

  /* ---------------- klock swatches ---------------- */
  var klockKey = "black";
  $$(".sw").forEach(function (b) {
    b.addEventListener("click", function () {
      $$(".sw").forEach(function (x) { x.classList.remove("is-active"); });
      b.classList.add("is-active");
      klockKey = b.dataset.k;
      var k = KLOCKS[klockKey], im = $(".js-klock-img");
      im.classList.add("swap");
      setTimeout(function () { im.src = img(k.f, 700); im.alt = k.n + " Kit Cat Klock"; im.onload = function () { im.classList.remove("swap"); }; }, 220);
      $(".js-klock-name").textContent = k.n;
      $(".js-klock-price").textContent = money(k.p);
      document.querySelector(".klock__ring").style.setProperty("--g", k.g);
      $(".klock__ring").style.background = "radial-gradient(circle, " + k.g + " 0%, #fffdf8 62%)";
      var st = $(".js-klock-stock"), btn = $(".js-klock-add");
      if (k.out) {
        st.classList.add("is-out"); st.innerHTML = "Sold out — back soon";
        btn.textContent = "Notify me when it's back";
      } else {
        st.classList.remove("is-out"); st.innerHTML = '<span class="pulse"></span> In stock — ships in 1–2 days';
        btn.textContent = "Add to cart";
      }
    });
  });
  $(".js-klock-add").addEventListener("click", function () {
    if (KLOCKS[klockKey].out) { toast("We'll email you when Classic Green is back 💚"); return; }
    addToCart("kk-" + klockKey);
  });

  /* ---------------- sticker calculator ---------------- */
  var QTYS = [50, 100, 250, 500, 1000];
  var BASE = { 2: .9, 3: 1.18, 4: 1.5, 5: 1.85 };          // per sticker @ 50 pcs
  var DISC = [1, .58, .42, .33, .26];                       // volume curve
  var SHAPE = { die: 1, circle: .95, square: .92, rect: .95 };
  var calc = { shape: "die", size: "3", qty: 1 };
  function calcRender() {
    var each = BASE[calc.size] * SHAPE[calc.shape] * DISC[calc.qty];
    var q = QTYS[calc.qty];
    var total = Math.round(each * q);
    $(".js-total").textContent = "$" + total;
    $(".js-each").textContent = "$" + (total / q).toFixed(2) + " each";
    $(".js-qty-label").textContent = q;
    $(".js-save").textContent = "Save " + Math.round((1 - DISC[calc.qty]) * 100) + "%";
  }
  function bindOpts(sel, key) {
    $$(sel + " .opt").forEach(function (b) {
      b.addEventListener("click", function () {
        $$(sel + " .opt").forEach(function (x) { x.classList.remove("is-active"); });
        b.classList.add("is-active"); calc[key] = b.dataset.v; calcRender();
      });
    });
  }
  bindOpts(".js-shape", "shape"); bindOpts(".js-size", "size");
  $(".js-qty").addEventListener("input", function (e) { calc.qty = +e.target.value; calcRender(); });
  calcRender();

  /* ---------------- client shop search ---------------- */
  $(".js-shop-search").addEventListener("input", function (e) {
    var v = e.target.value.trim().toLowerCase();
    var any = false;
    $$(".shop-card").forEach(function (c) {
      var hit = !v || c.dataset.name.indexOf(v) > -1 || c.classList.contains("shop-card--cta");
      if (hit && !c.classList.contains("shop-card--cta")) any = true;
      c.classList.toggle("is-hidden", !hit);
    });
    $(".js-shops-empty").style.fontWeight = v && !any ? "700" : "";
  });

  /* ---------------- countdowns ---------------- */
  function tick() {
    $$(".countdown[data-end]").forEach(function (c) {
      var ms = new Date(c.dataset.end) - new Date();
      var out = $(".js-cd", c);
      if (ms <= 0) { out.textContent = "Closing soon"; return; }
      var d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
      out.textContent = d + "d " + String(h).padStart(2, "0") + "h " + String(m).padStart(2, "0") + "m " + String(s).padStart(2, "0") + "s";
    });
    var hol = $(".js-holiday");
    if (hol) {
      var ms = new Date("2026-12-13T23:59:00") - new Date();
      var d = Math.ceil(ms / 864e5);
      hol.textContent = ms <= 0 ? "soon" : d <= 1 ? "less than a day" : d + " days";
    }
  }
  tick(); setInterval(tick, 1000);

  /* ---------------- announcement rotator ---------------- */
  var msgs = $$(".announce__msg"), mi = 0;
  setInterval(function () {
    var cur = msgs[mi]; cur.classList.remove("is-active"); cur.classList.add("is-out");
    setTimeout(function () { cur.classList.remove("is-out"); }, 650);
    mi = (mi + 1) % msgs.length; msgs[mi].classList.add("is-active");
  }, 4500);

  /* ---------------- wholesale tabs ---------------- */
  function setTab(t) {
    $$(".tab").forEach(function (x) { x.classList.toggle("is-active", x.dataset.tab === t); });
    $$(".wh-form").forEach(function (f) { f.classList.toggle("is-active", f.dataset.panel === t); });
  }
  $$(".tab").forEach(function (b) { b.addEventListener("click", function () { setTab(b.dataset.tab); }); });
  $$("[data-tab-link]").forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); setTab(a.dataset.tabLink); }); });

  /* ---------------- header + mobile bar ---------------- */
  var header = $(".header"), mbar = $(".mobile-bar");
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 10);
    mbar.classList.toggle("is-on", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------------- CRO notes ---------------- */
  var croPanel = $(".js-cro-panel"), croBtn = $(".js-cro-toggle");
  function closeCro() { croPanel.classList.remove("is-open"); croPanel.setAttribute("aria-hidden", "true"); croBtn.setAttribute("aria-expanded", "false"); }
  croBtn.addEventListener("click", function () {
    var open = !croPanel.classList.contains("is-open");
    croPanel.classList.toggle("is-open", open); croPanel.setAttribute("aria-hidden", String(!open)); croBtn.setAttribute("aria-expanded", String(open));
  });
  $(".js-cro-close").addEventListener("click", closeCro);
  $(".js-pins").addEventListener("change", function (e) { document.body.classList.toggle("show-pins", e.target.checked); });

  /* ---------------- motion (GSAP) ---------------- */
  window.addEventListener("load", function () {
    if (!window.gsap || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".hero__title .line > span", { yPercent: 110, duration: 1, stagger: .1, ease: "power4.out" });
    gsap.from(".hero__sub, .hero__ask, .door, .hero__trust", { y: 24, opacity: 0, duration: .8, stagger: .08, delay: .35, ease: "power3.out" });
    gsap.from(".stk, .hero__tag, .hero__price", { scale: .6, opacity: 0, duration: .9, stagger: .08, delay: .3, ease: "back.out(1.6)", clearProps: "scale" });
    gsap.from(".blob", { scale: .7, opacity: 0, duration: 1.2, ease: "power3.out" });

    // gentle float
    $$(".stk").forEach(function (el, i) {
      gsap.to(el, { y: i % 2 ? 12 : -12, duration: 2.6 + i * .3, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 1.2 });
    });

    // mouse parallax on hero art
    var art = $(".hero__art");
    if (art && window.matchMedia("(pointer:fine)").matches) {
      art.parentElement.addEventListener("mousemove", function (e) {
        var r = art.getBoundingClientRect();
        var dx = (e.clientX - r.left - r.width / 2) / r.width, dy = (e.clientY - r.top - r.height / 2) / r.height;
        $$("[data-depth]", art).forEach(function (el) {
          var d = +el.dataset.depth;
          gsap.to(el, { x: dx * 26 * d, rotationY: dx * 4, duration: .8, ease: "power2.out", overwrite: "auto" });
        });
      });
    }

    // section heads + reveal
    $$(".sec-head, .klock__copy, .stickers__copy, .printshop__copy, .wholesale__copy, .faq__inner > div:first-child").forEach(function (el) {
      gsap.from(el.children, { y: 34, opacity: 0, duration: .8, stagger: .08, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } });
    });
    ScrollTrigger.batch(".reveal, .shop-card, .ugc__item, .acc details", {
      start: "top 90%",
      onEnter: function (b) { gsap.from(b, { y: 40, opacity: 0, duration: .8, stagger: .08, ease: "power3.out" }); },
      once: true
    });
    gsap.from(".calc", { rotate: 6, y: 60, opacity: 0, duration: 1, ease: "back.out(1.4)", scrollTrigger: { trigger: ".calc", start: "top 85%" } });
    gsap.from(".wh-card", { y: 60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".wh-card", start: "top 85%" } });
    gsap.from(".klock__img", { y: 40, rotate: -8, opacity: 0, duration: 1.1, ease: "back.out(1.5)", scrollTrigger: { trigger: ".klock", start: "top 75%" } });
    gsap.to(".printshop__media img", { yPercent: -6, ease: "none", scrollTrigger: { trigger: ".printshop", scrub: true } });
    $$(".sf").forEach(function (el, i) {
      gsap.to(el, { y: i % 2 ? -40 : 40, rotate: "+=10", ease: "none", scrollTrigger: { trigger: ".stickers", scrub: true } });
    });

    // count up
    $$(".js-count-up").forEach(function (el) {
      var o = { v: 0 };
      gsap.to(o, { v: +el.dataset.to, duration: 1.4, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%" }, onUpdate: function () { el.textContent = Math.round(o.v); } });
    });
  });
})();
