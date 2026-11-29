/* ENA CLUB · Version B interactions */
(function () {
  "use strict";
  var root = document.documentElement;
  root.classList.remove("no-js"); root.classList.add("js");
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var G = typeof window.gsap !== "undefined" && !reduce;
  if (G && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  /* smooth scroll */
  var lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ duration: 1.1 });
    if (G) { lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add(function (t) { lenis.raf(t * 1000); }); gsap.ticker.lagSmoothing(0); }
    else { (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(0); }
  }
  function goTo(el) { if (!el) return; if (lenis) lenis.scrollTo(el, { offset: -70 }); else window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 70, behavior: "smooth" }); }
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href"); if (id.length < 2) return;
      var t = $(id); if (!t) return; e.preventDefault(); closeMenu(); goTo(t);
    });
  });

  /* top line + header */
  var top = $("[data-topline]");
  try { if (sessionStorage.getItem("enaB_top")) top.classList.add("is-off"); } catch (e) {}
  $("[data-topline-close]").addEventListener("click", function () { top.classList.add("is-off"); try { sessionStorage.setItem("enaB_top", "1"); } catch (e) {} });
  var hd = $("#hd"), fab = $("[data-fab]");
  function onScroll() { hd.classList.toggle("is-scrolled", scrollY > 20); fab.classList.toggle("on", scrollY > innerHeight * .9 && !document.body.classList.contains("cart-on")); }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* menu */
  var mbtn = $("[data-menu]"), drawer = $("#drawer");
  function closeMenu() { drawer.classList.remove("is-open"); drawer.setAttribute("aria-hidden", "true"); mbtn.setAttribute("aria-expanded", "false"); document.body.classList.remove("lock"); if (lenis) lenis.start(); }
  mbtn.addEventListener("click", function () {
    if (drawer.classList.contains("is-open")) return closeMenu();
    drawer.classList.add("is-open"); drawer.setAttribute("aria-hidden", "false"); mbtn.setAttribute("aria-expanded", "true"); document.body.classList.add("lock"); if (lenis) lenis.stop();
  });

  /* intro */
  if (G) {
    var tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from("[data-arch]", { clipPath: "inset(100% 0 0 0 round 999px 999px 18px 18px)", duration: 1.6 })
      .from("[data-arch-img]", { scale: 1.3, duration: 2.2 }, "<")
      .from("[data-ln]", { yPercent: 110, duration: 1.2, stagger: .09 }, "-=1.9")
      .to(".hero [data-up], .bbar", { opacity: 1, y: 0, duration: 1, stagger: .08 }, "-=.9");
    gsap.to("[data-arch-img]", { yPercent: 8, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero__round", { yPercent: -40, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    ScrollTrigger.batch("[data-up]:not(.hero [data-up]):not(.bbar)", { start: "top 88%", onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: .1 }); } });
  } else {
    $$("[data-up]").forEach(function (el) { el.style.opacity = 1; el.style.transform = "none"; });
  }

  /* manifesto word reveal */
  (function () {
    var h = $("[data-words]"); if (!h) return;
    Array.prototype.slice.call(h.childNodes).forEach(function (n) {
      if (n.nodeType !== 3 || !n.textContent.trim()) return;
      var frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(function (w) {
        if (!w.trim()) { frag.appendChild(document.createTextNode(w)); return; }
        var s = document.createElement("span"); s.className = "w"; s.textContent = w; frag.appendChild(s);
      });
      h.replaceChild(frag, n);
    });
    var words = $$(".w", h);
    if (!G) { words.forEach(function (w) { w.classList.add("on"); }); return; }
    ScrollTrigger.create({ trigger: h, start: "top 80%", end: "bottom 45%", scrub: true, onUpdate: function (st) { var k = Math.round(st.progress * words.length); words.forEach(function (w, i) { w.classList.toggle("on", i < k); }); } });
  })();

  /* expanding panels */
  (function () {
    var ps = $$("[data-panels] .panel");
    function open(p) { ps.forEach(function (x) { x.classList.toggle("is-open", x === p); }); }
    ps.forEach(function (p) {
      p.addEventListener("mouseenter", function () { if (matchMedia("(hover: hover) and (min-width: 961px)").matches) open(p); });
      p.addEventListener("click", function (e) { if (!e.target.closest("button, a")) open(p); });
      p.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { if (e.target === p) { e.preventDefault(); open(p); } } });
      p.addEventListener("focus", function () { open(p); });
    });
  })();

  /* timetable */
  (function () {
    var days = $("[data-days]"), list = $("[data-tt]"); if (!days) return;
    var S = [
      ["07:00", "Reformer Foundations", "Coach Lina", "Studio 1", "studio", 8, 10, "class1"],
      ["07:30", "Morning padel clinic", "Coach Marco", "Court 3", "court", 2, 4, "court60"],
      ["09:00", "Vinyasa Flow", "Coach Aisha", "Studio 2", "studio", 10, 10, "class1"],
      ["12:15", "Lagree Express", "Coach Sam", "Studio 1", "studio", 5, 10, "class1"],
      ["16:30", "Bath ritual", "ENA Wellness", "The baths", "well", 3, 8, "baths"],
      ["18:00", "Sunset padel social", "Coach Marco", "Courts 1–4", "court", 9, 16, "court60"],
      ["19:30", "Mobility & breath", "Coach Lina", "Studio 2", "studio", 6, 10, "class1"]
    ];
    var names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], now = new Date();
    for (var k = 0; k < 7; k++) {
      var d = new Date(now.getTime() + k * 864e5), b = document.createElement("button");
      b.type = "button"; b.setAttribute("role", "tab"); b.setAttribute("aria-selected", k === 0 ? "true" : "false");
      if (!k) b.className = "is-on";
      b.innerHTML = "<small>" + (k ? names[d.getDay()] : "Today") + "</small><b>" + d.getDate() + "</b>";
      b.dataset.k = k; days.appendChild(b);
    }
    function render(k) {
      list.innerHTML = "";
      S.forEach(function (r, i) {
        var taken = Math.min(r[6], Math.max(0, r[5] - ((k * 3 + i) % 4)));
        var left = r[6] - taken, full = left === 0;
        var li = document.createElement("li"); li.style.animationDelay = (i * 40) + "ms";
        li.innerHTML = '<span class="tt__time">' + r[0] + '</span>' +
          '<span class="tt__s"><b><i class="lg lg--' + r[4] + '"></i>' + r[1] + '</b><span>' + r[2] + '</span></span>' +
          '<span class="tt__w">' + r[3] + '</span>' +
          '<span class="tt__spots">' + (full ? "Full · waitlist" : left + " left") + '<i style="--p:' + Math.round(taken / r[6] * 100) + '%"></i></span>' +
          '<button class="pill ' + (full ? "pill--line" : "pill--dark") + '" type="button" ' + (full ? "disabled" : 'data-add="' + r[7] + '"') + '>' + (full ? "Full" : "Book") + '</button>';
        list.appendChild(li);
      });
    }
    $$("button", days).forEach(function (b) { b.addEventListener("click", function () { $$("button", days).forEach(function (x) { x.classList.toggle("is-on", x === b); x.setAttribute("aria-selected", x === b ? "true" : "false"); }); render(+b.dataset.k); }); });
    render(0);
  })();

  /* wellness sticky swap */
  (function () {
    var imgs = $$("[data-well-frame] img"), items = $$("[data-ritual]"), n = $("[data-well-n]");
    function set(i) { imgs.forEach(function (im, k) { im.classList.toggle("is-on", k === i); }); items.forEach(function (it, k) { it.classList.toggle("is-on", k === i); }); n.textContent = "0" + (i + 1); }
    set(0);
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) set(+e.target.dataset.ritual); }); }, { rootMargin: "-45% 0px -45% 0px" });
    items.forEach(function (it) { io.observe(it); });
  })();

  /* booking bar */
  var bb = $("[data-bbar]"), dIn = $("[data-today]");
  if (dIn) { var t = new Date(); dIn.value = t.toISOString().slice(0, 10); dIn.min = dIn.value; }
  bb.addEventListener("submit", function (e) { e.preventDefault(); add(bb.act.value); });

  /* =========================================================
     CART with upsells
     ========================================================= */
  var C = {
    daypass: ["ENA Day pass", "Class or court · baths · coffee", 350, "hero.jpg"],
    club: ["ENA CLUB membership", "Monthly · first month", 1950, "courts-garden.jpg"],
    court60: ["Padel court · 60 min", "ENA Courts · up to 4", 280, "courts-garden.jpg"],
    class1: ["Studio class", "ENA Studio · 50 min", 140, "studio-mat.jpg"],
    class10: ["10-class pack", "ENA Studio · 3 months", 1150, "studio-flow.jpg"],
    massage60: ["Signature massage", "ENA Wellness · 60 min", 450, "wellness-massage.jpg"],
    baths: ["Bath ritual", "ENA Wellness · 45 min", 120, "wellness-bath.jpg"],
    recovery: ["Sports recovery", "ENA Wellness · 75 min", 520, "wellness-oil.jpg"],
    brunch: ["Garden table for two", "ENA Table", 260, "garden-night.jpg"],
    coaching: ["Padel coaching", "45 min private", 320, "courts-aerial.jpg"],
    matset: ["Studio mat & bottle", "ENA Shop", 420, "obj-studio.jpg"],
    tote: ["Tote & cap", "ENA Shop", 260, "obj-club.jpg"],
    towel: ["Wellness towel", "ENA Shop", 180, "obj-wellness.jpg"],
    book: ["Table cookbook", "ENA Shop", 190, "obj-table.jpg"],
    gift: ["ENA gift card", "AED 500", 500, "obj-private.jpg"]
  };
  var P = { daypass: ["baths", "brunch", "towel"], club: ["class10", "matset", "massage60"], court60: ["coaching", "baths", "tote"], class1: ["class10", "matset", "baths"], class10: ["matset", "towel", "baths"], massage60: ["baths", "towel", "brunch"], baths: ["massage60", "towel", "brunch"], recovery: ["baths", "towel", "court60"], brunch: ["daypass", "book", "gift"], coaching: ["court60", "tote", "baths"], matset: ["class1", "towel", "tote"], tote: ["towel", "book", "gift"], towel: ["baths", "massage60", "matset"], book: ["brunch", "tote", "gift"], gift: ["book", "brunch", "massage60"] };
  var bag = [];
  try { bag = JSON.parse(localStorage.getItem("enaB_bag") || "[]").filter(function (l) { return C[l.id]; }); } catch (e) {}
  var cartEl = $(".cart"), listEl = $("[data-cart-list]"), upsEl = $("[data-ups]");
  var aed = function (n) { return "AED " + n.toLocaleString("en-US"); };
  var last = null;
  function save() { try { localStorage.setItem("enaB_bag", JSON.stringify(bag)); } catch (e) {} }
  function line(id) { for (var i = 0; i < bag.length; i++) if (bag[i].id === id) return bag[i]; return null; }
  function add(id, quiet) { if (!C[id]) return; var l = line(id); if (l) l.qty++; else bag.push({ id: id, qty: 1 }); save(); render(id); if (!quiet) openCart(); toast(C[id][0] + " added to your bag"); }
  function qty(id, q) { var l = line(id); if (!l) return; l.qty = q; if (q <= 0) bag = bag.filter(function (x) { return x.id !== id; }); save(); render(); }
  function render(lastId) {
    var count = 0, sub = 0; listEl.innerHTML = "";
    bag.forEach(function (l) {
      var p = C[l.id]; count += l.qty; sub += p[2] * l.qty;
      var li = document.createElement("li");
      li.innerHTML = '<img src="../images/' + p[3] + '" alt=""><div><h4>' + p[0] + '</h4><p class="m">' + p[1] + '</p><div class="cart__q"><button type="button" data-d aria-label="Decrease"><svg><use href="#minus"/></svg></button><span>' + l.qty + '</span><button type="button" data-i aria-label="Increase"><svg><use href="#plus"/></svg></button></div></div><div class="r">' + aed(p[2] * l.qty) + '<button type="button" class="x" data-x>Remove</button></div>';
      $("[data-d]", li).onclick = function () { qty(l.id, l.qty - 1); };
      $("[data-i]", li).onclick = function () { qty(l.id, l.qty + 1); };
      $("[data-x]", li).onclick = function () { qty(l.id, 0); };
      listEl.appendChild(li);
    });
    cartEl.classList.toggle("has", bag.length > 0);
    $("[data-cart-sub]").textContent = aed(sub);
    var cc = $("[data-cart-count]"); cc.textContent = count; cc.classList.toggle("has", count > 0);
    $("[data-cart-label]").textContent = count + (count === 1 ? " item" : " items");
    var left = 600 - sub;
    $("[data-goal-bar]").style.width = Math.min(100, sub / 6) + "%";
    $("[data-goal]").innerHTML = left > 0 ? "Spend <b>" + aed(left) + "</b> more for a complimentary ENA Café welcome for two." : "<b>Unlocked:</b> a complimentary ENA Café welcome for two.";
    last = lastId || last || (bag.length ? bag[bag.length - 1].id : null);
    var pool = (last && P[last] ? P[last] : []).concat(["daypass", "baths", "matset", "brunch", "gift"]), picks = [];
    pool.forEach(function (id) { if (picks.length < 3 && picks.indexOf(id) < 0 && !line(id)) picks.push(id); });
    upsEl.innerHTML = "";
    picks.forEach(function (id) {
      var p = C[id], d = document.createElement("div"); d.className = "up";
      d.innerHTML = '<img src="../images/' + p[3] + '" alt=""><h5>' + p[0] + '</h5><p>' + aed(p[2]) + '</p><button type="button">Add <svg><use href="#plus"/></svg></button>';
      $("button", d).onclick = function () { add(id, true); };
      upsEl.appendChild(d);
    });
  }
  var lastFocus = null;
  function openCart() { lastFocus = document.activeElement; document.body.classList.add("cart-on", "lock"); cartEl.setAttribute("aria-hidden", "false"); if (lenis) lenis.stop(); setTimeout(function () { cartEl.focus(); }, 60); onScroll(); }
  function closeCart() { document.body.classList.remove("cart-on", "lock"); cartEl.setAttribute("aria-hidden", "true"); if (lenis) lenis.start(); if (lastFocus) lastFocus.focus(); onScroll(); }
  $$("[data-cart-open]").forEach(function (b) { b.onclick = openCart; });
  $$("[data-cart-close]").forEach(function (b) { b.onclick = closeCart; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { if (document.body.classList.contains("cart-on")) closeCart(); closeMenu(); } });
  document.addEventListener("click", function (e) { var t = e.target.closest("[data-add]"); if (t && !t.disabled) { e.preventDefault(); add(t.getAttribute("data-add")); } });
  $("[data-checkout]").onclick = function () { toast(bag.length ? "Prototype: checkout continues to secure payment." : "Your bag is empty."); };
  render();

  var tEl = $("[data-toast]"), tT;
  function toast(m) { tEl.textContent = m; tEl.classList.add("on"); clearTimeout(tT); tT = setTimeout(function () { tEl.classList.remove("on"); }, 2600); }

  /* forms */
  var vf = $("[data-vform]");
  vf.addEventListener("submit", function (e) {
    e.preventDefault(); var ok = true;
    $$("input[required]", vf).forEach(function (i) { var bad = !i.value.trim() || (i.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value)); i.classList.toggle("err", bad); if (bad) ok = false; });
    if (!ok) { toast("Please add your name and a valid email."); return; }
    $("[data-vform-ok]").hidden = false; vf.reset();
  });
  var nf = $("[data-news]");
  nf.addEventListener("submit", function (e) { e.preventDefault(); var i = $("input", nf); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value)) { toast("Please enter a valid email."); return; } $("[data-news-ok]").hidden = false; nf.reset(); });

  /* FAQ: one open at a time */
  var fqs = $$(".fq"); fqs.forEach(function (d) { d.addEventListener("toggle", function () { if (d.open) fqs.forEach(function (o) { if (o !== d) o.open = false; }); }); });
})();
