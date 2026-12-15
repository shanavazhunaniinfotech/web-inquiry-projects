(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var U = function (id, w) { return "https://images.unsplash.com/photo-" + id + "?w=" + (w || 600) + "&q=72&auto=format&fit=crop"; };

  var P = [
    { id: "tee", name: "One Love Tee", msg: "One world. One love. Front and centre.", price: 32, img: U("1521572163474-6864f9cf17ab"), us: false, hot: "Best seller" },
    { id: "hoops", name: "Bring Hoops Back Tee", msg: "For everyone who still misses Seattle basketball.", price: 34, img: U("1618354691373-d851c5c3a990"), us: false },
    { id: "hoodie", name: "Mindset Over Everything Hoodie", msg: "Heavyweight fleece for 5am workouts.", price: 58, img: U("1556821840-3a63f95609a7"), us: false, hot: "New" },
    { id: "cap", name: "Kindness Is Strength Cap", msg: "Embroidered, one size fits all.", price: 28, img: U("1588850561407-ed78c282e89b"), us: false },
    { id: "bottle", name: "63 & Still Climbing Bottle", msg: "Insulated steel, keeps it cold for 24 hours.", price: 26, img: U("1602143407151-7111542de6e8"), us: false },
    { id: "poster", name: "Signed Seattle Hoops Poster", msg: "Hand-signed, limited to 100. US only.", price: 40, img: U("1546519638-68e109498ffc"), us: true },
    { id: "towel", name: "Gym Towel, Printshop Edition", msg: "Screenprinted in Washington. US only.", price: 22, img: U("1534438327276-14e5300c3a48"), us: true }
  ];
  var byId = {}; P.forEach(function (p) { byId[p.id] = p; });
  var FREE = 75;
  var money = function (n) { return "$" + n.toFixed(2); };

  /* ---------- Region ---------- */
  var region = localStorage.getItem("owol-region") || "world";
  var grid = $(".js-grid");
  function renderGrid() {
    var list = P.filter(function (p) { return region === "us" || !p.us; });
    grid.innerHTML = list.map(function (p, i) {
      return '<article class="card is-new" style="animation-delay:' + (i * 50) + 'ms">' +
        '<div class="card__img"><img src="' + p.img + '" alt="' + p.name + '" loading="lazy">' +
        '<span class="badge' + (p.us ? " badge--us" : "") + '">' + (p.us ? "🇺🇸 USA only" : "🌍 Ships worldwide") + '</span>' +
        (p.hot ? '<span class="badge badge--hot">' + p.hot + '</span>' : "") + '</div>' +
        '<div class="card__body"><h3 class="card__name">' + p.name + '</h3><p class="card__msg">' + p.msg + '</p>' +
        '<div class="card__row"><span class="card__price">$' + p.price + '</span><button class="card__add js-add" data-id="' + p.id + '">Add to bag</button></div></div></article>';
    }).join("");
    $$(".seg button").forEach(function (b) { b.classList.toggle("is-on", b.dataset.region === region); });
    $$(".js-region").forEach(function (s) { s.value = region; });
    var note = $(".js-region-note");
    note.innerHTML = region === "us"
      ? "🇺🇸 Showing everything, including 2 limited items that only ship inside the US."
      : "🇺🇸 Switch to <b>USA</b> to see 2 limited items that only ship inside the US.";
    var dut = $(".js-duties");
    if (dut) dut.textContent = region === "us" ? "Taxes calculated at checkout." : "Duties & taxes calculated at checkout. No surprises at delivery.";
  }
  function setRegion(r) {
    region = r; localStorage.setItem("owol-region", r);
    renderGrid();
    if (r === "world") {
      var removed = cart.filter(function (l) { return byId[l.id].us; });
      if (removed.length) { cart = cart.filter(function (l) { return !byId[l.id].us; }); save(); toast("USA-only items removed, as they can't ship to you"); }
    }
  }
  $$(".seg button").forEach(function (b) { b.addEventListener("click", function () { setRegion(b.dataset.region); }); });
  $$(".js-region").forEach(function (s) { s.addEventListener("change", function () { setRegion(s.value); }); });

  /* ---------- Cart ---------- */
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem("owol-cart") || "[]").filter(function (l) { return byId[l.id]; }); } catch (e) { cart = []; }
  function save() { localStorage.setItem("owol-cart", JSON.stringify(cart)); renderCart(); }
  function add(id) {
    var l = cart.find(function (x) { return x.id === id; });
    if (l) l.q++; else cart.push({ id: id, q: 1 });
    save();
    var cb = $(".cart-btn"); cb.classList.remove("bump"); void cb.offsetWidth; cb.classList.add("bump");
    openCart();
  }
  function renderCart() {
    var n = 0, sub = 0;
    cart.forEach(function (l) { n += l.q; sub += l.q * byId[l.id].price; });
    $$(".js-count").forEach(function (e) { e.textContent = n; });
    $(".js-count-txt").textContent = "(" + n + ")";
    $(".js-sub").textContent = money(sub);
    $(".js-lines").innerHTML = cart.map(function (l) {
      var p = byId[l.id];
      return '<li class="cline"><img src="' + p.img.replace("w=600", "w=200") + '" alt=""><div><p class="cline__name">' + p.name + '</p><p class="cline__meta">' + (p.us ? "🇺🇸 USA only" : "🌍 Ships worldwide") + '</p>' +
        '<div class="qty"><button data-q="-1" data-id="' + l.id + '" aria-label="Less">−</button><span>' + l.q + '</span><button data-q="1" data-id="' + l.id + '" aria-label="More">+</button></div></div>' +
        '<div class="cline__r"><b>' + money(p.price * l.q) + '</b><button class="cline__rm" data-rm="' + l.id + '">Remove</button></div></li>';
    }).join("");
    $(".js-empty").style.display = cart.length ? "none" : "block";
    var left = FREE - sub;
    $(".js-ship-msg").innerHTML = left > 0
      ? "You're <b>" + money(left) + "</b> away from free " + (region === "us" ? "US" : "worldwide") + " shipping"
      : "🎉 You've unlocked <b>free shipping</b>";
    $(".js-ship-bar").style.width = Math.min(100, sub / FREE * 100) + "%";
    var inCart = cart.map(function (l) { return l.id; });
    var ups = ["cap", "bottle", "hoops", "tee", "hoodie"].filter(function (id) { return inCart.indexOf(id) < 0; }).slice(0, 2);
    $(".js-ups").innerHTML = ups.map(function (id) {
      var p = byId[id];
      return '<div class="up"><img src="' + p.img.replace("w=600", "w=300") + '" alt="' + p.name + '" loading="lazy"><p>' + p.name + '</p><div class="up__row"><span>$' + p.price + '</span><button class="js-add" data-id="' + id + '" aria-label="Add ' + p.name + '">+</button></div></div>';
    }).join("");
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest(".js-add"); if (a) { add(a.dataset.id); return; }
    var q = e.target.closest("[data-q]");
    if (q) { var l = cart.find(function (x) { return x.id === q.dataset.id; }); l.q += +q.dataset.q; if (l.q < 1) cart.splice(cart.indexOf(l), 1); save(); return; }
    var rm = e.target.closest("[data-rm]");
    if (rm) { cart = cart.filter(function (x) { return x.id !== rm.dataset.rm; }); save(); return; }
    if (e.target.closest("[data-open-cart]")) openCart();
    if (e.target.closest("[data-close-cart]")) closeCart();
    if (e.target.closest("[data-open-menu]")) { $(".menu").classList.add("is-open"); $(".menu").setAttribute("aria-hidden", "false"); }
    if (e.target.closest("[data-close-menu]")) { $(".menu").classList.remove("is-open"); $(".menu").setAttribute("aria-hidden", "true"); }
    if (e.target.closest(".js-cro-open")) $(".cro").classList.add("is-open");
    if (e.target.closest("[data-close-cro]")) $(".cro").classList.remove("is-open");
  });
  function openCart() { document.body.classList.add("cart-open"); $(".cart").setAttribute("aria-hidden", "false"); }
  function closeCart() { document.body.classList.remove("cart-open"); $(".cart").setAttribute("aria-hidden", "true"); }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeCart(); $(".menu").classList.remove("is-open"); $(".cro").classList.remove("is-open"); } });
  $(".js-checkout").addEventListener("click", function () { toast(cart.length ? "This is a concept, so checkout opens in the real Shopify store" : "Your bag is empty"); });
  $(".js-kind").addEventListener("change", function (e) { toast(e.target.checked ? "💚 Kindness card added" : "Kindness card removed"); });

  /* ---------- Toast ---------- */
  var tt;
  function toast(m) { var t = $(".js-toast"); t.textContent = m; t.classList.add("is-on"); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove("is-on"); }, 2600); }

  /* ---------- Sign the wall ---------- */
  var wallN = 48213;
  $(".js-wall").addEventListener("submit", function (e) {
    e.preventDefault();
    var inp = $("#wall-name"), v = inp.value.trim().replace(/[<>&"]/g, "");
    if (!v) return;
    wallN++; $(".js-wall-n").textContent = wallN.toLocaleString("en-US");
    var s = document.createElement("span"); s.className = "is-new"; s.textContent = v + " · you";
    $(".js-wall-names").prepend(s); inp.value = "";
    toast("🏀 Thanks " + v + "! You're on the wall");
  });

  /* ---------- Inquiry ---------- */
  $(".js-inq").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, ok = true;
    $$("[required]", f).forEach(function (i) {
      var bad = !i.value.trim() || (i.type === "email" && !/^\S+@\S+\.\S+$/.test(i.value));
      i.classList.toggle("is-bad", bad); if (bad) ok = false;
    });
    if (!ok) { toast("Please fill in your name, email and message"); return; }
    f.classList.add("is-sent");
    f.innerHTML = '<h3>Thank you! 🙏</h3><p>Your inquiry is in. Expect a reply within 3 business days.</p>';
  });
  $(".js-join").addEventListener("submit", function (e) { e.preventDefault(); e.target.reset(); toast("Welcome to the family! Your 10% code is on its way"); });

  /* ---------- Init ---------- */
  renderGrid(); renderCart();

  /* ---------- Motion ---------- */
  if (window.gsap && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from(".hero__title .ln > span", { yPercent: 110, duration: 1, ease: "power4.out", stagger: .1 });
    gsap.from(".kicker, .hero__sub, .hero__ctas, .hero__trust", { y: 24, opacity: 0, duration: .9, ease: "power3.out", stagger: .08, delay: .35 });
    gsap.from(".hero__photo", { clipPath: "inset(100% 0 0 0)", duration: 1.3, ease: "power4.inOut", delay: .1 });
    gsap.from(".chip", { scale: .6, opacity: 0, duration: .7, ease: "back.out(1.8)", stagger: .12, delay: .8 });
    gsap.to(".hero__photo img", { yPercent: 8, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.utils.toArray(".h2, .seattle__title, .foot__big").forEach(function (el) {
      gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
    });
    gsap.utils.toArray(".pillars, .quotes, .flags, .work__list").forEach(function (g) {
      gsap.from(g.children, { y: 40, opacity: 0, duration: .8, ease: "power3.out", stagger: .08, scrollTrigger: { trigger: g, start: "top 85%" } });
    });
    gsap.from(".seattle__card", { y: 80, rotate: 6, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ".seattle", start: "top 70%" } });
    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
    if (document.fonts) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
    $$("[data-count]").forEach(function (el) {
      var o = { v: 0 };
      gsap.to(o, { v: +el.dataset.count, duration: 1.6, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%" }, onUpdate: function () { el.textContent = Math.round(o.v); } });
    });
  } else {
    $$("[data-count]").forEach(function (el) { el.textContent = el.dataset.count; });
  }
})();
