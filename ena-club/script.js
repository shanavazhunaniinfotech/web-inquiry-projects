/* ENA CLUB · homepage interactions */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.remove("no-js");
  doc.classList.add("js");

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasGSAP = typeof window.gsap !== "undefined";
  if (hasGSAP && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  /* ---------- smooth scroll ---------- */
  var lenis = null;
  if (!reduce && typeof window.Lenis !== "undefined") {
    lenis = new Lenis({ duration: 1.15, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); } });
    if (hasGSAP) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    } else {
      (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(0);
    }
  }
  function scrollToEl(el) {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -84 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 84, behavior: reduce ? "auto" : "smooth" });
  }

  /* in-page anchors (+ studio tab focus) */
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id.length < 2) return;
      var target = $(id);
      if (!target) return;
      e.preventDefault();
      closeMenu();
      var tab = a.getAttribute("data-tab");
      var dest = tab ? $("#tab-" + tab) : target;
      scrollToEl(dest);
      if (tab && dest) { dest.classList.remove("is-flash"); void dest.offsetWidth; dest.classList.add("is-flash"); }
    });
  });

  /* ---------- preloader + hero intro ---------- */
  var loader = $("#loader");
  function intro() {
    if (!hasGSAP || reduce) {
      if (loader) loader.classList.add("is-done");
      $$("[data-reveal]").forEach(function (el) { el.style.opacity = 1; el.style.transform = "none"; });
      return;
    }
    var tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.to(loader, { yPercent: -100, duration: 1, ease: "expo.inOut", delay: .35 })
      .set(loader, { display: "none" })
      .from("[data-hero-frame]", { clipPath: "inset(8% 6% 8% 6% round 22px)", duration: 1.4 }, "-=.55")
      .from("[data-hero-img]", { scale: 1.25, duration: 2.2 }, "<")
      .from("[data-hero-line]", { yPercent: 110, duration: 1.2 }, "-=1.6")
      .from("[data-hero-rise]", { y: 30, opacity: 0, duration: 1, stagger: .08 }, "-=1")
      .from(".hero__top > *", { y: -14, opacity: 0, duration: .8, stagger: .1 }, "-=.9")
      .from(".hdr__in > *, .ann__in", { y: -16, opacity: 0, duration: .8, stagger: .08 }, "<")
      .from(".way", { y: 24, opacity: 0, duration: .9, stagger: .08 }, "-=.6");
  }
  if (document.readyState === "complete") intro();
  else window.addEventListener("load", intro);
  setTimeout(function () { if (loader && getComputedStyle(loader).display !== "none" && !hasGSAP) loader.classList.add("is-done"); }, 2500);

  /* ---------- scroll animations ---------- */
  if (hasGSAP && window.ScrollTrigger && !reduce) {
    // hero image drift
    gsap.to("[data-hero-img]", { yPercent: 10, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

    // reveals, batched
    ScrollTrigger.batch("[data-reveal]", {
      start: "top 88%",
      onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: .1, overwrite: true }); }
    });

    // parallax images
    $$("[data-parallax]").forEach(function (img) {
      gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
    });

    // day panel: rings pop in sequence
    gsap.from(".moment__ring", { scale: .6, opacity: 0, duration: 1, ease: "back.out(1.6)", stagger: .12, scrollTrigger: { trigger: ".moments", start: "top 80%" } });
    gsap.from(".moment__stem", { scaleY: 0, transformOrigin: "top", duration: .8, stagger: .12, delay: .4, scrollTrigger: { trigger: ".moments", start: "top 80%" } });

    // membership feature card lift
    gsap.from(".plan__badge", { scale: 0, duration: .8, ease: "back.out(2)", scrollTrigger: { trigger: ".mem__grid", start: "top 75%" } });
  }

  /* ---------- header behaviour ---------- */
  var hdr = $("#top-bar"), mbar = $("[data-mbar]"), lastY = 0;
  function onScroll() {
    var y = window.scrollY;
    hdr.classList.toggle("is-scrolled", y > 30);
    hdr.classList.toggle("is-hidden", y > 400 && y > lastY && !document.body.classList.contains("menu-open"));
    if (mbar) mbar.classList.toggle("is-on", y > window.innerHeight * .8);
    lastY = y;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // active nav
  if ("IntersectionObserver" in window) {
    var navLinks = $$(".nav a");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (l) { l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id && !l.dataset.tab); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["spaces", "wellness", "food", "membership", "journal"].forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------- mobile menu ---------- */
  var burger = $("[data-menu-toggle]"), mmenu = $("#mmenu");
  function closeMenu() {
    if (!mmenu.classList.contains("is-open")) return;
    mmenu.classList.remove("is-open"); mmenu.setAttribute("aria-hidden", "true");
    burger.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open", "is-locked");
    if (lenis) lenis.start();
  }
  burger.addEventListener("click", function () {
    var open = !mmenu.classList.contains("is-open");
    if (!open) return closeMenu();
    mmenu.classList.add("is-open"); mmenu.setAttribute("aria-hidden", "false");
    burger.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open", "is-locked");
    if (lenis) lenis.stop();
    if (hasGSAP && !reduce) gsap.from(".mmenu__nav a", { y: 40, opacity: 0, duration: .8, ease: "expo.out", stagger: .06, delay: .2 });
  });

  /* ---------- featured galleries ---------- */
  $$("[data-gallery]").forEach(function (g) {
    var main = $("[data-main]", g), thumbs = $$(".fcard__thumbs > button", g), idx = 0;
    function show(i) {
      idx = (i + thumbs.length) % thumbs.length;
      var src = thumbs[idx].getAttribute("data-src");
      thumbs.forEach(function (t, k) { t.classList.toggle("is-active", k === idx); });
      var gc = $("[data-gcur]", g); if (gc) gc.textContent = idx + 1;
      main.classList.add("is-fading");
      var pre = new Image();
      pre.onload = pre.onerror = function () { setTimeout(function () { main.src = src; main.classList.remove("is-fading"); }, 220); };
      pre.src = src;
    }
    thumbs.forEach(function (t, k) { t.addEventListener("click", function () { show(k); }); });
    $("[data-prev]", g).addEventListener("click", function () { show(idx - 1); });
    $("[data-next]", g).addEventListener("click", function () { show(idx + 1); });
  });

  /* ---------- generic fade slider ---------- */
  function fadeSlider(root, slidesSel, opts) {
    opts = opts || {};
    var slides = $$(slidesSel, root), i = 0, timer = null, dur = opts.interval || 5500;
    var dots = $("[data-dots]", root), cur = $("[data-cur]", root), prog = $("[data-progress]", root);
    if (dots) slides.forEach(function (_, k) {
      var b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", "Slide " + (k + 1));
      b.addEventListener("click", function () { go(k); }); dots.appendChild(b);
    });
    function go(k) {
      slides[i].classList.remove("is-active");
      i = (k + slides.length) % slides.length;
      slides[i].classList.add("is-active");
      if (dots) $$("button", dots).forEach(function (d, n) { d.classList.toggle("is-active", n === i); });
      if (cur) cur.textContent = String(i + 1).padStart(2, "0");
      if (opts.onChange) opts.onChange(i);
      restart();
    }
    function restart() {
      clearTimeout(timer);
      if (prog && hasGSAP && !reduce) gsap.fromTo(prog, { width: "0%" }, { width: "100%", duration: dur / 1000, ease: "none" });
      if (!reduce) timer = setTimeout(function () { go(i + 1); }, dur);
    }
    var p = $("[data-prev]", root), n = $("[data-next]", root);
    if (p) p.addEventListener("click", function () { go(i - 1); });
    if (n) n.addEventListener("click", function () { go(i + 1); });
    root.addEventListener("mouseenter", function () { clearTimeout(timer); if (prog && hasGSAP) gsap.killTweensOf(prog); });
    root.addEventListener("mouseleave", restart);
    // swipe
    var sx = null;
    root.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    root.addEventListener("touchend", function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); sx = null; });
    go(0);
    return { go: go };
  }
  var exp = $("[data-slider]"); if (exp) fadeSlider(exp, ".exp__slides figure", { interval: 5000 });
  var jour = $("[data-journal]"), jbtns = $$("[data-jlist] button"), japi = null;
  if (jour) japi = fadeSlider(jour, ".jour__slides article", { interval: 6000, onChange: function (k) { jbtns.forEach(function (b, n) { b.classList.toggle("is-active", n === k); }); } });
  jbtns.forEach(function (b) { b.addEventListener("click", function () { if (japi) japi.go(+b.getAttribute("data-go")); }); });

  /* ---------- shop rail arrows ---------- */
  var rail = $("[data-shop-rail]");
  function railStep() { var c = rail.querySelector(".prod"); return c ? c.getBoundingClientRect().width + 20 : 300; }
  $("[data-shop-prev]").addEventListener("click", function () { rail.scrollBy({ left: -railStep(), behavior: "smooth" }); });
  $("[data-shop-next]").addEventListener("click", function () { rail.scrollBy({ left: railStep(), behavior: "smooth" }); });

  /* =========================================================
     SIDE CART with upsells
     ========================================================= */
  var CATALOG = {
    daypass:   { name: "ENA Day pass", meta: "Class or court · baths · coffee", price: 350, img: "images/hero.jpg" },
    club:      { name: "ENA CLUB membership", meta: "Monthly · first month", price: 1950, img: "images/courts-garden.jpg" },
    court60:   { name: "Padel court · 60 min", meta: "ENA Courts · up to 4 players", price: 280, img: "images/courts-garden.jpg" },
    class1:    { name: "Studio class", meta: "ENA Studio · 50 min", price: 140, img: "images/studio-mat.jpg" },
    class10:   { name: "Studio pack · 10 classes", meta: "Valid 3 months · save AED 250", price: 1150, img: "images/studio-flow.jpg" },
    massage60: { name: "Signature massage · 60 min", meta: "ENA Wellness", price: 450, img: "images/wellness-massage.jpg" },
    recovery:  { name: "Sports recovery · 75 min", meta: "ENA Wellness · stretch & massage", price: 520, img: "images/wellness-oil.jpg" },
    baths:     { name: "Bath ritual add-on", meta: "Warm, cold & steam · 45 min", price: 120, img: "images/wellness-bath.jpg" },
    brunch:    { name: "Garden brunch for two", meta: "ENA Table · weekends", price: 260, img: "images/garden-night.jpg" },
    coaching:  { name: "Private padel coaching", meta: "45 min with a club coach", price: 320, img: "images/courts-aerial.jpg" },
    matset:    { name: "Studio mat & bottle", meta: "ENA Shop", price: 420, img: "images/obj-studio.jpg" },
    tote:      { name: "Club tote & cap", meta: "ENA Shop", price: 260, img: "images/obj-club.jpg" },
    towel:     { name: "Wellness towel", meta: "ENA Shop", price: 180, img: "images/obj-wellness.jpg" },
    cups:      { name: "Café cup set", meta: "ENA Shop", price: 150, img: "images/obj-cafe.jpg" },
    gift:      { name: "ENA gift card", meta: "Any space · AED 500", price: 500, img: "images/obj-private.jpg" }
  };
  // what pairs well with what
  var PAIRS = {
    daypass: ["baths", "brunch", "towel"],
    club: ["class10", "matset", "massage60"],
    court60: ["coaching", "baths", "tote"],
    class1: ["class10", "matset", "baths"],
    class10: ["matset", "towel", "baths"],
    massage60: ["baths", "towel", "brunch"],
    matset: ["class1", "towel", "tote"],
    tote: ["cups", "towel", "gift"],
    towel: ["baths", "massage60", "matset"],
    cups: ["brunch", "tote", "gift"],
    gift: ["cups", "brunch", "massage60"],
    baths: ["massage60", "towel", "brunch"],
    brunch: ["daypass", "cups", "gift"],
    coaching: ["court60", "tote", "baths"],
    recovery: ["baths", "towel", "court60"]
  };
  var DEFAULT_UPS = ["daypass", "class1", "matset"];
  var PERK = 600;
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem("ena_cart") || "[]").filter(function (l) { return CATALOG[l.id]; }); } catch (e) { cart = []; }

  var elCart = $("#cart"), elItems = $("[data-cart-items]"), elUps = $("[data-upsells]");
  var elSub = $("[data-cart-sub]"), elCount = $("[data-cart-count]"), elCountL = $("[data-cart-count-label]");
  var elPerk = $("[data-perk-text]"), elBar = $("[data-perk-bar]");
  var aed = function (n) { return "AED " + n.toLocaleString("en-US"); };
  var lastFocus = null;

  function save() { try { localStorage.setItem("ena_cart", JSON.stringify(cart)); } catch (e) {} }
  function find(id) { for (var k = 0; k < cart.length; k++) if (cart[k].id === id) return cart[k]; return null; }

  function add(id, silent) {
    if (!CATALOG[id]) return;
    var line = find(id);
    if (line) line.qty++; else cart.push({ id: id, qty: 1 });
    save(); render(id);
    elCount.classList.remove("bump"); void elCount.offsetWidth; elCount.classList.add("bump");
    if (!silent) openCart();
    toast(CATALOG[id].name + " added to your bag");
  }
  function setQty(id, q) {
    var line = find(id); if (!line) return;
    line.qty = q;
    if (line.qty <= 0) cart = cart.filter(function (l) { return l.id !== id; });
    save(); render();
  }

  function render(lastId) {
    var count = 0, sub = 0;
    elItems.innerHTML = "";
    cart.forEach(function (l) {
      var p = CATALOG[l.id]; count += l.qty; sub += p.price * l.qty;
      var li = document.createElement("li");
      li.innerHTML =
        '<img src="' + p.img + '" alt="">' +
        '<div><h4>' + p.name + '</h4><p class="meta">' + p.meta + '</p>' +
        '<div class="qty"><button type="button" data-dec aria-label="Decrease quantity"><svg><use href="#i-minus"/></svg></button><span>' + l.qty + '</span><button type="button" data-inc aria-label="Increase quantity"><svg><use href="#i-plus"/></svg></button></div></div>' +
        '<div class="right"><span class="price">' + aed(p.price * l.qty) + '</span><button type="button" class="rm" data-rm>Remove</button></div>';
      $("[data-dec]", li).addEventListener("click", function () { setQty(l.id, l.qty - 1); });
      $("[data-inc]", li).addEventListener("click", function () { setQty(l.id, l.qty + 1); });
      $("[data-rm]", li).addEventListener("click", function () { setQty(l.id, 0); });
      elItems.appendChild(li);
    });
    elCart.classList.toggle("has-items", cart.length > 0);
    elSub.textContent = aed(sub);
    elCount.textContent = count;
    elCount.classList.toggle("has", count > 0);
    elCountL.textContent = "(" + count + ")";

    // perk meter
    var left = PERK - sub;
    elBar.style.width = Math.min(100, (sub / PERK) * 100) + "%";
    elPerk.innerHTML = left > 0
      ? "Add <b>" + aed(left) + "</b> to unlock a complimentary ENA Café welcome for two."
      : "<b>Unlocked:</b> a complimentary ENA Café welcome for two is on us.";

    // upsells: smart pairs of the latest / largest line, excluding items already in bag
    var basis = lastId || (cart.length ? cart[cart.length - 1].id : null);
    var pool = (basis && PAIRS[basis] ? PAIRS[basis] : []).concat(DEFAULT_UPS, ["baths", "brunch", "towel", "gift"]);
    var picks = [];
    pool.forEach(function (id) { if (picks.length < 3 && picks.indexOf(id) < 0 && !find(id)) picks.push(id); });
    elUps.innerHTML = "";
    picks.forEach(function (id) {
      var p = CATALOG[id];
      var d = document.createElement("div");
      d.className = "up";
      d.innerHTML = '<img src="' + p.img + '" alt=""><div><h5>' + p.name + '</h5><p>' + p.meta + ' · <b>' + aed(p.price) + '</b></p></div>' +
        '<button type="button" aria-label="Add ' + p.name + '"><svg><use href="#i-plus"/></svg></button>';
      $("button", d).addEventListener("click", function () { add(id, true); });
      elUps.appendChild(d);
    });
  }

  function openCart() {
    lastFocus = document.activeElement;
    document.body.classList.add("cart-open", "is-locked");
    elCart.setAttribute("aria-hidden", "false");
    if (lenis) lenis.stop();
    setTimeout(function () { elCart.focus(); }, 50);
  }
  function closeCart() {
    document.body.classList.remove("cart-open", "is-locked");
    elCart.setAttribute("aria-hidden", "true");
    if (lenis) lenis.start();
    if (lastFocus) lastFocus.focus();
  }
  $$("[data-cart-open]").forEach(function (b) { b.addEventListener("click", openCart); });
  $$("[data-cart-close]").forEach(function (b) { b.addEventListener("click", closeCart); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { if (document.body.classList.contains("cart-open")) closeCart(); closeMenu(); }
  });
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-add]");
    if (t) { e.preventDefault(); add(t.getAttribute("data-add")); }
  });
  $("[data-checkout]").addEventListener("click", function () {
    if (!cart.length) { toast("Your bag is empty. Add a day pass to begin."); return; }
    toast("Prototype: checkout would continue to secure payment.");
  });
  render();


  /* ---------- announcement bar ---------- */
  (function () {
    var bar = $("[data-ann]"); if (!bar) return;
    var msgs = $$(".ann__msgs p", bar), i = 0, t;
    try { if (sessionStorage.getItem("ena_ann_off")) hdr.classList.add("ann-off"); } catch (e) {}
    function show(k) {
      var old = msgs[i];
      old.classList.remove("is-active"); old.classList.add("is-out");
      setTimeout(function () { old.classList.remove("is-out"); }, 600);
      i = (k + msgs.length) % msgs.length; msgs[i].classList.add("is-active");
      clearTimeout(t); if (!reduce) t = setTimeout(function () { show(i + 1); }, 4500);
    }
    $("[data-ann-next]").addEventListener("click", function () { show(i + 1); });
    $("[data-ann-prev]").addEventListener("click", function () { show(i - 1); });
    $("[data-ann-close]").addEventListener("click", function () {
      hdr.classList.add("ann-off"); clearTimeout(t);
      try { sessionStorage.setItem("ena_ann_off", "1"); } catch (e) {}
    });
    if (!reduce) t = setTimeout(function () { show(1); }, 4500);
  })();

  /* ---------- hero quick booking ---------- */
  (function () {
    var q = $("[data-qbook]"); if (!q) return;
    var days = $("[data-days]", q), names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], d = new Date();
    for (var k = 0; k < 3; k++) {
      var dt = new Date(d.getTime() + k * 864e5), b = document.createElement("button");
      b.type = "button"; if (!k) b.className = "is-active";
      b.innerHTML = (k === 0 ? "Today" : k === 1 ? "Tomorrow" : names[dt.getDay()]) + "<small>" + dt.getDate() + " " + dt.toLocaleString("en-GB", { month: "short" }) + "</small>";
      days.appendChild(b);
    }
    var item = "court60";
    function single(group) {
      $$("button", group).forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (btn.disabled) return;
          $$("button", group).forEach(function (x) {
            x.classList.remove("is-active");
            if (x.getAttribute("role") === "tab") x.setAttribute("aria-selected", "false");
          });
          btn.classList.add("is-active");
          if (btn.getAttribute("role") === "tab") btn.setAttribute("aria-selected", "true");
          if (btn.dataset.q) { item = btn.dataset.q; $("[data-qprice]", q).textContent = "AED " + CATALOG[item].price; }
        });
      });
    }
    single($(".qbook__tabs", q)); single(days); single($(".qbook__times", q));
    q.addEventListener("submit", function (e) { e.preventDefault(); add(item); });
  })();

  /* ---------- slot pickers ---------- */
  $$("[data-slots] div").forEach(function (g) {
    $$("button", g).forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.disabled) return;
        $$("button", g).forEach(function (x) { x.classList.toggle("is-active", x === btn); });
      });
    });
  });

  /* ---------- stats count-up, day track, ways ---------- */
  if (hasGSAP && window.ScrollTrigger && !reduce) {
    $$("[data-count]").forEach(function (el) {
      var end = +el.getAttribute("data-count"), o = { v: 0 };
      ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: function () {
        gsap.to(o, { v: end, duration: 1.6, ease: "power2.out", onUpdate: function () { el.textContent = Math.round(o.v); } });
      } });
    });
    var fill = $("[data-day-fill]");
    if (fill) gsap.to(fill, { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".moments", start: "top 85%", end: "bottom 55%", scrub: true } });
  }

  /* ---------- billing toggle ---------- */
  (function () {
    var bill = $("[data-bill]"); if (!bill) return;
    var priceEl = $("[data-price-m]"), per = $("[data-per]"), save = $("[data-save]");
    $$("button", bill).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var y = btn.dataset.period === "year";
        $$("button", bill).forEach(function (x) { x.classList.toggle("is-active", x === btn); });
        bill.classList.toggle("is-year", y);
        priceEl.textContent = priceEl.getAttribute(y ? "data-price-y" : "data-price-m");
        per.textContent = y ? "/ month, billed yearly" : "/ month";
        save.textContent = y ? "You save AED 3,504 a year" : "Founding offer: first month AED 975";
        if (hasGSAP && !reduce) gsap.fromTo(priceEl, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: .5 });
      });
    });
  })();

  /* ---------- shop filters, wishlist, progress ---------- */
  (function () {
    var f = $("[data-filters]"); if (!f) return;
    var bar = $("[data-shop-progress]");
    function prog() {
      var max = rail.scrollWidth - rail.clientWidth, vis = Math.max(rail.clientWidth / rail.scrollWidth, .12);
      bar.style.width = (vis * 100) + "%";
      bar.style.transform = "translateX(" + (max > 0 ? (rail.scrollLeft / max) * (100 / vis - 100) : 0) + "%)";
    }
    $$("button", f).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var c = btn.dataset.filter;
        $$("button", f).forEach(function (x) { x.classList.toggle("is-active", x === btn); });
        $$(".shop__rail .prod").forEach(function (p) { p.classList.toggle("is-hidden", c !== "all" && p.dataset.cat !== c); });
        rail.scrollTo({ left: 0 }); prog();
      });
    });
    $$("[data-fav]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        btn.classList.toggle("is-on");
        toast(btn.classList.contains("is-on") ? "Saved to your wishlist" : "Removed from your wishlist");
      });
    });
    rail.addEventListener("scroll", prog, { passive: true });
    window.addEventListener("resize", prog); prog();
  })();

  /* ---------- tour steps ---------- */
  (function () {
    var form = $("[data-form]"), steps = $$(".steps li"); if (!form) return;
    function upd() {
      var s1 = $$("[data-pills] input:checked", form).length > 0;
      var s2 = s1 && !!$("input[name=date]", form).value;
      var s3 = s2 && $("input[name=name]", form).value.trim() && $("input[name=email]", form).value.trim();
      [s1, s2, s3].forEach(function (on, k) { if (steps[k]) steps[k].classList.toggle("is-on", !!on); });
    }
    form.addEventListener("input", upd); form.addEventListener("change", upd); upd();
  })();

  /* ---------- about team switcher ---------- */
  (function () {
    var t = $("[data-team]"); if (!t) return;
    var main = $("[data-team-main]", t), role = $("[data-team-role]", t), btns = $$("[data-team-src]", t);
    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        btns.forEach(function (x) { x.classList.toggle("is-active", x === btn); });
        main.classList.add("is-fading");
        setTimeout(function () { main.src = btn.dataset.teamSrc; role.innerHTML = btn.dataset.role; main.classList.remove("is-fading"); }, 250);
      });
    });
  })();

  /* ---------- FAQ: topics + single open ---------- */
  (function () {
    var list = $("[data-faq]"), cats = $("[data-faq-cats]"); if (!list) return;
    var items = $$(".qa", list);
    items.forEach(function (d) {
      d.addEventListener("toggle", function () { if (d.open) items.forEach(function (o) { if (o !== d) o.open = false; }); });
    });
    function filter(c, animate) {
      var first = null;
      items.forEach(function (d) { var show = d.dataset.cat === c; d.classList.toggle("is-hidden", !show); d.open = false; if (show && !first) first = d; });
      if (first) first.open = true;
      if (animate && hasGSAP && !reduce) gsap.from(items.filter(function (d) { return !d.classList.contains("is-hidden"); }), { y: 16, opacity: 0, duration: .6, stagger: .06, ease: "expo.out" });
    }
    $$("button", cats).forEach(function (btn) {
      btn.addEventListener("click", function () {
        $$("button", cats).forEach(function (x) { x.classList.toggle("is-active", x === btn); });
        filter(btn.dataset.cat, true);
      });
    });
    filter("visit", false);
  })();


  /* ---------- toast ---------- */
  var tEl = $("[data-toast]"), tTimer;
  function toast(msg) {
    tEl.textContent = msg; tEl.classList.add("is-on");
    clearTimeout(tTimer); tTimer = setTimeout(function () { tEl.classList.remove("is-on"); }, 2600);
  }

  /* ---------- forms ---------- */
  var form = $("[data-form]");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var ok = true;
    $$("input[required]", form).forEach(function (inp) {
      var bad = !inp.value.trim() || (inp.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value));
      inp.classList.toggle("is-err", bad); if (bad) ok = false;
    });
    if (!ok) { toast("Please add your name and a valid email."); return; }
    $("[data-form-ok]").hidden = false;
    $("button[type=submit]", form).disabled = true;
    form.reset();
  });
  var news = $("[data-news]");
  news.addEventListener("submit", function (e) {
    e.preventDefault();
    var inp = $("input", news);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value)) { inp.focus(); toast("Please enter a valid email."); return; }
    $("[data-news-ok]").hidden = false; news.reset();
  });
})();
