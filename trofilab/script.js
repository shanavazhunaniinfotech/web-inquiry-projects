(function () {
  "use strict";

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var gbp = function (n) { return "£" + n.toFixed(2); };

  /* ---------------- Catalogue ---------------- */
  var P = {
    starter: { title: "Nitric Oxide Plus — The Starter", meta: "1 tub · 30-day supply", price: 34.99, was: 34.99, tier: 1, img: "images/bottle.webp", kind: "bundle" },
    sixty:   { title: "Nitric Oxide Plus — 60 Days", meta: "2 tubs · £22.50 per tub", price: 44.99, was: 69.98, tier: 2, img: "images/bottle.webp", kind: "bundle", gift: "+ Free 60-Day Momentum Plan" },
    ninety:  { title: "Nitric Oxide Plus — Full Effect 90 Days", meta: "3 tubs · £18.33 per tub", price: 54.99, was: 104.97, tier: 3, img: "images/bottle.webp", kind: "bundle", gift: "+ Free 90-Day Performance Blueprint" },
    plan90:  { title: "90-Day Performance Blueprint", meta: "Digital plan · instant download", blurb: "3 structured stages, daily wins & check-ins", price: 12.0, was: 12.0, img: "images/plan-90.webp", kind: "plan", cover: true },
    plan60:  { title: "60-Day Momentum Plan", meta: "Digital plan · instant download", blurb: "Better daily habits + action checklists", price: 12.0, was: 12.0, img: "images/plan-60.webp", kind: "plan", cover: true },
    extra:   { title: "Nitric Oxide Plus — Extra tub", meta: "1 tub · for a partner or gym bag", blurb: "Share the routine — one more 30-day tub", price: 34.99, was: 34.99, img: "images/review-bottle.webp", kind: "extra", cover: true }
  };

  var cart = [];
  try { cart = JSON.parse(localStorage.getItem("trofilab-cart") || "[]"); } catch (e) { cart = []; }
  cart = cart.filter(function (l) { return P[l.id]; });

  var save = function () { try { localStorage.setItem("trofilab-cart", JSON.stringify(cart)); } catch (e) {} };
  var find = function (id) { for (var i = 0; i < cart.length; i++) if (cart[i].id === id) return cart[i]; return null; };
  var bestTier = function () { var t = 0; cart.forEach(function (l) { if (P[l.id].tier) t = Math.max(t, P[l.id].tier); }); return t; };

  function add(id, qty) {
    var p = P[id];
    if (p.kind === "bundle") {
      // Only one bundle at a time — choosing a new bundle replaces the old one.
      cart = cart.filter(function (l) { return P[l.id].kind !== "bundle" || l.id === id; });
    }
    var line = find(id);
    if (line) line.qty += qty || 1; else cart.push({ id: id, qty: qty || 1 });
    save(); render(); bump();
  }
  function setQty(id, q) {
    var line = find(id); if (!line) return;
    line.qty = q;
    if (q <= 0) cart = cart.filter(function (l) { return l.id !== id; });
    save(); render();
  }

  /* ---------------- Cart rendering ---------------- */
  var els = {
    items: $("[data-cart-items]"), empty: $("[data-cart-empty]"), sub: $("[data-subtotal]"),
    saveRow: $("[data-saving-row]"), saving: $("[data-saving]"), count: $("[data-cart-count]"),
    label: $("[data-cart-items-label]"), ptext: $("[data-progress-text]"), pbar: $("[data-progress-bar]"),
    upgrade: $("[data-upgrade]"), upText: $("[data-upgrade-text]"), upBtn: $("[data-upgrade-btn]"), ups: $("[data-upsells]")
  };

  function render() {
    var count = 0, sub = 0, was = 0;
    els.items.innerHTML = cart.map(function (l) {
      var p = P[l.id];
      count += l.qty; sub += p.price * l.qty; was += p.was * l.qty;
      return '<li class="item">' +
        '<div class="item__img"><img src="' + p.img + '" alt="" class="' + (p.cover ? "cover" : "") + '"></div>' +
        '<div><div class="item__title">' + p.title + '</div><div class="item__meta">' + p.meta + '</div>' +
        '<div class="qty"><button aria-label="Decrease" data-dec="' + l.id + '">−</button><span>' + l.qty + '</span><button aria-label="Increase" data-inc="' + l.id + '">+</button></div></div>' +
        '<div class="item__right"><b>' + gbp(p.price * l.qty) + '</b>' + (p.was > p.price ? '<s>' + gbp(p.was * l.qty) + '</s>' : "") +
        '<button class="item__remove" data-remove="' + l.id + '">Remove</button></div></li>';
    }).join("");

    // Free digital plan included with 60/90-day bundles
    var tierNow = bestTier();
    if (tierNow >= 2) {
      var gp = tierNow === 3 ? P.plan90 : P.plan60;
      was += gp.price;
      els.items.innerHTML += '<li class="item item--free">' +
        '<div class="item__img"><img src="' + gp.img + '" alt="" class="cover"></div>' +
        '<div><div class="item__title">' + gp.title + '</div><div class="item__meta">Free gift · instant download</div></div>' +
        '<div class="item__right"><b>FREE</b><s>' + gbp(gp.price) + '</s></div></li>';
    }

    els.empty.style.display = cart.length ? "none" : "";
    els.sub.textContent = gbp(sub);
    els.saveRow.hidden = was - sub < 0.01;
    els.saving.textContent = gbp(was - sub);
    els.count.textContent = count;
    els.label.textContent = count ? "(" + count + ")" : "";

    // Progress toward best value
    var t = bestTier();
    var msgs = [
      "Choose a bundle to unlock a <b>free digital plan</b> and up to <b>48% off</b>.",
      "Upgrade to 60 days to unlock a <b>free Momentum Plan</b> and save 36%.",
      "Nice — <b>free plan unlocked</b>. Go 90 days to save <b>48%</b>.",
      "🎉 You’ve unlocked <b>48% off</b> + the <b>free 90-Day Blueprint</b>."
    ];
    els.ptext.innerHTML = msgs[t];
    els.pbar.style.width = [4, 33, 66, 100][t] + "%";

    // Upgrade offer
    if (t === 1 || t === 2) {
      var cur = t === 1 ? "starter" : "sixty";
      var diff = P.ninety.price - P[cur].price;
      els.upText.innerHTML = t === 1
        ? "Get <b>2 extra tubs</b> + the free Blueprint for just <b>" + gbp(diff) + " more</b>."
        : "Add a <b>3rd tub</b> + the Blueprint for just <b>" + gbp(diff) + "</b> — save 48%.";
      els.upBtn.dataset.from = cur;
      els.upgrade.hidden = false;
    } else {
      els.upgrade.hidden = true;
    }

    // Upsells — hide what's in the cart or already included free
    var hide = {};
    cart.forEach(function (l) { hide[l.id] = true; });
    if (t === 3) hide.plan90 = true;
    if (t === 2) hide.plan60 = true;
    var list = ["plan90", "plan60", "extra"].filter(function (id) { return !hide[id]; });
    if (!cart.length) list = ["plan90", "plan60"];
    els.ups.parentNode.style.display = list.length ? "" : "none";
    els.ups.innerHTML = list.map(function (id) {
      var p = P[id];
      return '<div class="ups"><img src="' + p.img + '" alt="" loading="lazy"><div><b>' + p.title + '</b><small>' + p.blurb + '</small>' +
        '<div class="ups__row"><span>' + gbp(p.price) + '</span><button class="ups__add" data-ups="' + id + '">Add</button></div></div></div>';
    }).join("");
  }

  function bump() { els.count.classList.remove("bump"); void els.count.offsetWidth; els.count.classList.add("bump"); }

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-inc],[data-dec],[data-remove],[data-ups],[data-upgrade-btn],[data-quick-add]");
    if (!t) return;
    if (t.dataset.inc) { var l = find(t.dataset.inc); setQty(t.dataset.inc, l.qty + 1); }
    else if (t.dataset.dec) { var d = find(t.dataset.dec); setQty(t.dataset.dec, d.qty - 1); }
    else if (t.dataset.remove) setQty(t.dataset.remove, 0);
    else if (t.dataset.ups) { t.classList.add("is-added"); t.textContent = "Added ✓"; setTimeout(function () { add(t.dataset.ups); toast("Added to your routine"); }, 350); }
    else if (t.hasAttribute("data-upgrade-btn")) { add("ninety"); toast("Upgraded — you’re saving 48%"); }
    else if (t.hasAttribute("data-quick-add")) { add(t.dataset.quickAdd); if (t.hasAttribute("data-open-cart")) openCart(); }
  });

  /* ---------------- Open / close cart ---------------- */
  var cartEl = $("[data-cart]");
  function openCart() { document.body.classList.add("cart-open"); cartEl.setAttribute("aria-hidden", "false"); setTimeout(function () { var b = $("[data-cart-close].icon-btn"); b && b.focus(); }, 300); }
  function closeCart() { document.body.classList.remove("cart-open"); cartEl.setAttribute("aria-hidden", "true"); }
  $$("[data-cart-open]").forEach(function (b) { b.addEventListener("click", openCart); });
  $$("[data-cart-close]").forEach(function (b) { b.addEventListener("click", closeCart); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeCart(); });

  $("[data-checkout]").addEventListener("click", function () {
    toast(cart.length ? "Prototype — checkout connects to Shopify on launch" : "Your cart is empty");
  });

  /* ---------------- Bundle selector ---------------- */
  var ctaPrice = $("[data-cta-price]");
  $$('input[name="bundle"]').forEach(function (r) {
    r.addEventListener("change", function () { ctaPrice.textContent = gbp(P[r.value].price); });
  });
  $("[data-add-bundle]").addEventListener("click", function () {
    var v = $('input[name="bundle"]:checked').value;
    add(v); openCart();
  });

  /* ---------------- Gallery ---------------- */
  var main = $("[data-gallery-main]");
  $$(".gallery__thumbs button").forEach(function (b) {
    b.addEventListener("click", function () {
      $$(".gallery__thumbs button").forEach(function (x) { x.classList.remove("is-active"); });
      b.classList.add("is-active");
      main.style.opacity = 0;
      setTimeout(function () {
        main.src = b.dataset.src;
        main.classList.toggle("is-cover", b.dataset.src.indexOf("bottle") === -1);
        main.style.opacity = 1;
      }, 180);
    });
  });

  /* ---------------- Header / menu / buy bar ---------------- */
  var header = $("#header"), buybar = $("[data-buybar]"), shop = $("#shop");
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 10);
    var r = shop.getBoundingClientRect();
    var inShop = r.top < window.innerHeight && r.bottom > 0;
    buybar.classList.toggle("is-on", y > 700 && !inShop);
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  var menuBtn = $("[data-menu-toggle]");
  menuBtn.addEventListener("click", function () {
    var open = header.classList.toggle("menu-open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  $$("[data-mobile-nav] a").forEach(function (a) { a.addEventListener("click", function () { header.classList.remove("menu-open"); menuBtn.setAttribute("aria-expanded", "false"); }); });


  /* ---------------- Formula explorer ---------------- */
  var LAB = [
    { role: "Nitric oxide pathway · 1", name: "Beetroot Extract 10:1", stat: "3,500", unit: "mg", label: "whole-beetroot equivalent",
      desc: "A concentrated 10:1 extract delivering natural dietary nitrates — the equivalent of 3,500mg of whole beetroot in every serving.",
      facts: ["350mg extract per serving", "10:1 concentration", "Natural dietary nitrates"] },
    { role: "Nitric oxide pathway · 2", name: "L-Citrulline", stat: "800", unit: "mg", label: "per daily serving",
      desc: "A popular amino acid in performance-focused formulas — included at a meaningful 800mg, not a token sprinkle for the label.",
      facts: ["800mg per serving", "Works alongside L-Arginine", "Stimulant free"] },
    { role: "Nitric oxide pathway · 3", name: "L-Arginine", stat: "800", unit: "mg", label: "per daily serving",
      desc: "Paired with L-Citrulline so the two amino acids work as a team — the third route in our triple nitric-oxide stack.",
      facts: ["800mg per serving", "Completes the triple NO stack", "In a plant-based capsule"] },
    { role: "Energy · active forms", name: "Vitamin B6 & B12", stat: "2000", unit: "% NRV", label: "B12 as methylcobalamin",
      desc: "Pyridoxal-5'-phosphate and methylcobalamin — the active forms your body can use. Both contribute to normal energy-yielding metabolism and the reduction of tiredness and fatigue.*",
      facts: ["B6 · 5mg · 357% NRV", "B12 · 50µg · 2000% NRV", "Verified UK health claims"] },
    { role: "Absorption", name: "Black Pepper Extract", stat: "95", unit: "%", label: "standardised piperine",
      desc: "A premium black pepper extract standardised to 95% piperine — included to help your body absorb the formula. Most supplements skip this step.",
      facts: ["5mg per serving", "95% piperine", "Helps absorption"] }
  ];
  var lab = $("[data-lab]");
  if (lab) {
    var li = 0, labTimer, labInView = false;
    var tabs = $$(".lab__tabs button", lab), detail = $(".lab__detail", lab);
    var showLab = function (n, user) {
      li = (n + LAB.length) % LAB.length;
      var d = LAB[li];
      tabs.forEach(function (b, k) { b.classList.toggle("is-active", k === li); b.setAttribute("aria-selected", k === li); });
      $("[data-lab-role]").textContent = d.role;
      $("[data-lab-name]").textContent = d.name;
      $("[data-lab-desc]").textContent = d.desc;
      $("[data-lab-facts]").innerHTML = d.facts.map(function (f) { return "<li>" + f + "</li>"; }).join("");
      $("[data-lab-stat]").innerHTML = d.stat + "<small>" + d.unit + "</small>";
      $("[data-lab-statlabel]").textContent = d.label;
      $("[data-lab-idx]").textContent = "0" + (li + 1);
      $("[data-lab-ring]").style.strokeDashoffset = 100 - (li + 1) * 20;
      detail.classList.remove("lab__swap"); void detail.offsetWidth; detail.classList.add("lab__swap");
      if (user) lab.classList.add("is-paused");
      clearTimeout(labTimer);
      if (!lab.classList.contains("is-paused") && labInView) labTimer = setTimeout(function () { showLab(li + 1); }, 6000);
    };
    tabs.forEach(function (b, k) { b.addEventListener("click", function () { showLab(k, true); }); });
    $("[data-lab-prev]").addEventListener("click", function () { showLab(li - 1, true); });
    $("[data-lab-next]").addEventListener("click", function () { showLab(li + 1, true); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) {
        labInView = en[0].isIntersecting;
        if (labInView) showLab(li); else clearTimeout(labTimer);
      }, { threshold: 0.35 }).observe(lab);
    }
  }

  /* ---------------- Journey dial ---------------- */
  var jr = $("[data-journey]");
  if (jr) {
    var PH = [
      { max: 10, title: "The Foundation", text: "Your body starts receiving the active forms of B6 and B12 it needs to support normal energy metabolism. Most men notice mornings feeling a little easier.*",
        list: ["Energy metabolism supported from day one", "Tiredness and fatigue start to reduce*", "One simple daily habit established"] },
      { max: 45, title: "Building Momentum", text: "With consistent use, Beetroot, L-Citrulline and L-Arginine are supporting your body’s own nitric oxide pathways. Many men find stamina and recovery start to feel different.*",
        list: ["Nitric oxide pathways being supported", "Your routine feels established", "Recovery may start to feel different*"] },
      { max: 90, title: "The TROFILAB Effect", text: "This is where it clicks. Consistent energy. Real vitality. Feeling like yourself again — every single day.*",
        list: ["Sustained energy all day*", "Vitality in every area of life", "Confidence that comes from within"] }
    ];
    var range = $("[data-jr-range]"), dayEl = $("[data-jr-day]"), ring = $("[data-jr-ring]");
    var phaseBtns = $$("[data-jr-go]"), panel = $("[data-jr-panel]"), curPh = -1, anim;
    var setDay = function (d) {
      d = Math.max(1, Math.min(90, Math.round(d)));
      range.value = d;
      range.style.setProperty("--p", ((d - 1) / 89 * 100) + "%");
      dayEl.textContent = d < 10 ? "0" + d : d;
      ring.style.strokeDashoffset = 100 - d / 90 * 100;
      var p = d <= PH[0].max ? 0 : d <= PH[1].max ? 1 : 2;
      if (p !== curPh) {
        curPh = p;
        phaseBtns.forEach(function (b, k) { b.classList.toggle("is-active", k === p); });
        $("[data-jr-title]").textContent = PH[p].title;
        $("[data-jr-text]").textContent = PH[p].text;
        $("[data-jr-list]").innerHTML = PH[p].list.map(function (x) { return "<li>" + x + "</li>"; }).join("");
        panel.classList.remove("lab__swap"); void panel.offsetWidth; panel.classList.add("lab__swap");
      }
    };
    var animateTo = function (target) {
      cancelAnimationFrame(anim);
      var from = +range.value, t0 = null;
      var step = function (ts) {
        if (!t0) t0 = ts;
        var k = Math.min(1, (ts - t0) / 700), e = 1 - Math.pow(1 - k, 3);
        setDay(from + (target - from) * e);
        if (k < 1) anim = requestAnimationFrame(step);
      };
      anim = requestAnimationFrame(step);
    };
    range.addEventListener("input", function () { cancelAnimationFrame(anim); setDay(+range.value); });
    phaseBtns.forEach(function (b) { b.addEventListener("click", function () { animateTo(+b.dataset.jrGo); }); });
    setDay(1);
    if ("IntersectionObserver" in window) {
      var jio = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { animateTo(7); jio.disconnect(); } }, { threshold: 0.4 });
      jio.observe(jr);
    } else setDay(7);
  }

  /* ---------------- Back to top ---------------- */
  var topBtn = $("[data-top]");
  if (topBtn) topBtn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  /* ---------------- Reveal on scroll ---------------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach(function (el, n) { el.style.transitionDelay = (n % 4) * 70 + "ms"; io.observe(el); });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------------- Newsletter ---------------- */
  var news = $("[data-news]");
  news.addEventListener("submit", function (e) { e.preventDefault(); news.reset(); $("[data-news-msg]").hidden = false; });

  /* ---------------- Toast ---------------- */
  var toastEl = $("[data-toast]"), tt;
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add("is-on"); clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove("is-on"); }, 2600); }

  render();
})();
