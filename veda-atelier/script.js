/* Veda Atelier — storefront behaviour (vanilla JS, no dependencies) */
(function () {
  "use strict";
  var D = document, W = window;
  var ROOT = D.body.getAttribute("data-root") || "";
  var CAT = W.VEDA || { products: [], freeShip: 150 };
  var BY = {}; CAT.products.forEach(function (p) { BY[p.id] = p; });
  var FREE = CAT.freeShip;
  var reduce = W.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function $(s, c) { return (c || D).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || D).querySelectorAll(s)); }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  function eur(n) {
    var neg = n < 0; n = Math.abs(n);
    var s = (Math.round(n * 100) % 100) ? n.toFixed(2).replace(".", ",") : String(Math.round(n));
    var parts = s.split(","); parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return (neg ? "− " : "") + "€ " + parts.join(",");
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function img(id, ci, w) { var p = BY[id], k = ci ? "-" + p.colors[ci].name.toLowerCase() : ""; return ROOT + "img/p/" + id + "-a" + k + "-" + w + ".webp"; }
  function link(id) { return ROOT + "product/" + id + "/"; }

  /* ---------- Toast ---------- */
  var toastEl = $("#toast"), tt;
  function toast(m) { if (!toastEl) return; toastEl.textContent = m; toastEl.classList.add("show"); clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove("show"); }, 2600); }
  W.vedaToast = toast;
  $$("[data-preview]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); toast(b.getAttribute("data-preview")); }); });

  /* ---------- Panels (menu, search, cart) ---------- */
  var scrim = $("#scrim"), openEl = null, back = null;
  function open(el) {
    if (!el) return;
    if (openEl) close(true);
    back = D.activeElement; openEl = el;
    el.classList.add("open"); el.removeAttribute("inert"); el.setAttribute("aria-hidden", "false");
    if (scrim) scrim.classList.add("open");
    D.body.classList.add("lock");
    setTimeout(function () { var f = $("[data-autofocus]", el) || $("button, a, input", el); if (f) f.focus(); }, 80);
  }
  function close(silent) {
    if (!openEl) return;
    openEl.classList.remove("open"); openEl.setAttribute("inert", ""); openEl.setAttribute("aria-hidden", "true");
    if (scrim) scrim.classList.remove("open");
    D.body.classList.remove("lock"); openEl = null;
    if (!silent && back) back.focus();
  }
  $$("[data-open]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); open(D.getElementById(b.getAttribute("data-open"))); }); });
  $$("[data-close]").forEach(function (b) { b.addEventListener("click", function () { close(); }); });
  if (scrim) scrim.addEventListener("click", function () { close(); });
  D.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { close(); closeMega(); }
    if (e.key === "Tab" && openEl) { // simple focus trap
      var f = $$("a[href], button:not([disabled]), input, select", openEl).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && D.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && D.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  $$("#menu a").forEach(function (a) { a.addEventListener("click", function () { close(true); }); });

  /* ---------- Mega menu ---------- */
  var megaBtn = $("#mega-btn"), mega = $("#mega"), mt;
  function openMega() { if (!mega) return; clearTimeout(mt); mega.classList.add("open"); megaBtn.setAttribute("aria-expanded", "true"); }
  function closeMega() { if (!mega) return; mega.classList.remove("open"); megaBtn.setAttribute("aria-expanded", "false"); }
  if (megaBtn) {
    megaBtn.addEventListener("click", function () { mega.classList.contains("open") ? closeMega() : openMega(); });
    [megaBtn, mega].forEach(function (el) {
      el.addEventListener("mouseenter", openMega);
      el.addEventListener("mouseleave", function () { mt = setTimeout(closeMega, 180); });
    });
    mega.addEventListener("focusout", function (e) { if (!mega.contains(e.relatedTarget) && e.relatedTarget !== megaBtn) closeMega(); });
    D.addEventListener("click", function (e) { if (!mega.contains(e.target) && e.target !== megaBtn && !megaBtn.contains(e.target)) closeMega(); });
  }

  /* ---------- Search ---------- */
  var q = $("#q"), res = $("#search-res");
  function runSearch() {
    var t = q.value.trim().toLowerCase();
    if (!t) { res.innerHTML = ""; return; }
    var hits = CAT.products.filter(function (p) { return (p.name + " " + p.catName + " " + p.mat + " " + p.colors.map(function (c) { return c.name; }).join(" ")).toLowerCase().indexOf(t) > -1; });
    res.innerHTML = hits.length ? hits.map(function (p) {
      return '<a href="' + link(p.id) + '"><img src="' + img(p.id, 0, 200) + '" alt="" width="56" height="70" loading="lazy"><span><b style="font-weight:500">' + esc(p.name) + '</b><br><span class="muted small">' + esc(p.mat) + "</span></span><span class=\"price small\">" + eur(p.price) + "</span></a>";
    }).join("") : '<p class="muted" style="padding:16px 0">No pieces match “' + esc(q.value) + '”. Try “tote” or “leather”.</p>';
  }
  if (q) {
    q.addEventListener("input", runSearch);
    $$("[data-q]").forEach(function (b) { b.addEventListener("click", function () { q.value = b.getAttribute("data-q"); runSearch(); q.focus(); }); });
  }

  /* ---------- Wishlist ---------- */
  var wish = (store("veda-wish") || []).filter(function (id) { return BY[id]; });
  function syncWish() {
    $$("[data-wish]").forEach(function (b) {
      var on = wish.indexOf(b.getAttribute("data-wish")) > -1, n = BY[b.getAttribute("data-wish")];
      b.setAttribute("aria-pressed", on ? "true" : "false");
      if (n) b.setAttribute("aria-label", (on ? "Remove " : "Add ") + n.name + (on ? " from" : " to") + " wishlist");
    });
    $$("[data-wish-count]").forEach(function (el) { el.textContent = wish.length; el.setAttribute("data-n", wish.length); });
  }
  D.addEventListener("click", function (e) {
    var b = e.target.closest("[data-wish]"); if (!b) return;
    e.preventDefault();
    var id = b.getAttribute("data-wish"), i = wish.indexOf(id);
    if (i > -1) { wish.splice(i, 1); toast("Removed from your wishlist"); } else { wish.push(id); toast("Saved to your wishlist"); }
    store("veda-wish", wish); syncWish(); renderWishPage();
  });

  /* ---------- Cart ---------- */
  var items = (store("veda-bag") || []).filter(function (it) { return BY[it.id] && BY[it.id].colors[it.c]; });
  function save() { store("veda-bag", items); renderCart(); }
  function add(id, ci, qty) {
    ci = ci || 0; qty = qty || 1;
    var ex = items.filter(function (it) { return it.id === id && it.c === ci; })[0];
    if (ex) ex.q = Math.min(9, ex.q + qty); else items.push({ id: id, c: ci, q: qty });
    save();
    $$("[data-cart-count]").forEach(function (el) { el.classList.add("pop"); setTimeout(function () { el.classList.remove("pop"); }, 250); });
    open($("#cart"));
  }
  function renderCart() {
    var n = 0, sub = 0;
    items.forEach(function (it) { n += it.q; sub += it.q * BY[it.id].price; });
    $$("[data-cart-count]").forEach(function (el) { el.textContent = n; el.setAttribute("data-n", n); });
    var lines = $("#cart-lines"); if (!lines) return;
    $("#cart-n").textContent = n ? "(" + n + ")" : "";
    $("#cart-sub").textContent = eur(sub);
    var left = FREE - sub;
    $("#ship-msg").innerHTML = !sub ? "Complimentary EU shipping on orders over <b>" + eur(FREE) + "</b>" :
      left > 0 ? "You are <b>" + eur(left) + "</b> away from complimentary shipping" : "<b>Complimentary shipping unlocked.</b> Duties included.";
    $("#ship-bar").style.transform = "scaleX(" + Math.min(1, sub / FREE) + ")";
    $("#checkout").disabled = !n;
    lines.innerHTML = items.length ? items.map(function (it, i) {
      var p = BY[it.id], c = p.colors[it.c];
      return '<div class="line"><a class="line-img" href="' + link(p.id) + '"><img src="' + img(p.id, it.c, 200) + '" alt="' + esc(p.name + " in " + c.name) + '" width="80" height="100" loading="lazy"></a><div>' +
        '<div class="line-top"><a class="hlink" href="' + link(p.id) + '">' + esc(p.name) + '</a><span class="price">' + eur(p.price * it.q) + "</span></div>" +
        '<p class="line-meta">' + esc(c.name) + " · " + esc(p.mat) + "</p>" +
        '<div class="line-ctrl"><div class="qty"><button type="button" data-dec="' + i + '" aria-label="Decrease quantity of ' + esc(p.name) + '">−</button><output aria-live="polite">' + it.q + '</output><button type="button" data-inc="' + i + '" aria-label="Increase quantity of ' + esc(p.name) + '">+</button></div>' +
        '<button class="rm hlink" type="button" data-rm="' + i + '">Remove</button></div></div></div>';
    }).join("") : '<div class="cart-empty"><p class="h3">Your bag is empty.</p><p>Start with a piece you will carry every day.</p><a class="btn" href="' + ROOT + 'shop/">Shop the collection</a></div>';

    var inBag = items.map(function (it) { return it.id; });
    var ups = ["fold", "vela", "laila", "kesar", "mira"].filter(function (id) { return BY[id] && inBag.indexOf(id) < 0; }).slice(0, 3);
    $("#upsell").hidden = !ups.length || !items.length;
    $("#upsell-list").innerHTML = ups.map(function (id) {
      var p = BY[id], unlock = sub && sub < FREE && sub + p.price >= FREE;
      return '<div class="up"><a href="' + link(id) + '"><img src="' + img(id, 0, 200) + '" alt="' + esc(p.name) + '" width="64" height="80" loading="lazy"></a><div><p><a class="hlink" href="' + link(id) + '">' + esc(p.name) + '</a></p><span>' + eur(p.price) + (unlock ? " · unlocks free shipping" : "") + '</span></div><button class="btn btn--ghost" type="button" data-up="' + id + '" aria-label="Add ' + esc(p.name) + ' to bag">Add</button></div>';
    }).join("");
  }
  var cartEl = $("#cart");
  if (cartEl) cartEl.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return; var i;
    if ((i = b.getAttribute("data-inc")) !== null) { items[i].q = Math.min(9, items[i].q + 1); save(); }
    else if ((i = b.getAttribute("data-dec")) !== null) { items[i].q--; if (items[i].q < 1) items.splice(i, 1); save(); }
    else if ((i = b.getAttribute("data-rm")) !== null) { items.splice(i, 1); save(); }
    else if ((i = b.getAttribute("data-up")) !== null) { add(i, 0, 1); }
  });
  D.addEventListener("click", function (e) {
    var b = e.target.closest("[data-add]"); if (!b) return;
    e.preventDefault(); add(b.getAttribute("data-add"), 0, 1);
  });
  var co = $("#checkout");
  if (co) co.addEventListener("click", function () { toast("Preview store: secure checkout is connected at launch."); });

  /* ---------- Product card swipe dots (touch) ---------- */
  $$(".pc-track").forEach(function (t) {
    var dots = $$(".pc-dots i", t.parentNode.parentNode);
    if (!dots.length) return;
    t.addEventListener("scroll", function () { var i = Math.round(t.scrollLeft / t.clientWidth); dots.forEach(function (d, k) { d.classList.toggle("on", k === i); }); }, { passive: true });
  });

  /* ---------- Filters (home tabs + shop page) ---------- */
  $$("[data-filter-for]").forEach(function (bar) {
    var grid = D.getElementById(bar.getAttribute("data-filter-for"));
    var tabs = $$("[data-filter]", bar), empty = $("#" + bar.getAttribute("data-filter-for") + "-empty");
    var isShop = bar.hasAttribute("data-url");
    function apply(f, push) {
      var shown = 0;
      tabs.forEach(function (t) { t.setAttribute("aria-selected", t.getAttribute("data-filter") === f ? "true" : "false"); });
      $$(".pc", grid).forEach(function (c) {
        var on = f === "all" || (" " + c.getAttribute("data-tags") + " ").indexOf(" " + f + " ") > -1;
        c.hidden = !on; if (on) { shown++; c.classList.add("in"); }
      });
      if (empty) empty.hidden = shown > 0;
      var count = $("#shop-count"); if (count) count.textContent = shown + (shown === 1 ? " piece" : " pieces");
      if (isShop) {
        var title = $("#shop-title"), names = CAT.filterNames || {};
        if (title) title.textContent = names[f] || "All bags";
        if (push) history.replaceState(null, "", f === "all" ? "./" : "./?filter=" + f);
        D.title = (names[f] || "All bags") + " — Veda Atelier";
      }
    }
    tabs.forEach(function (t) { t.addEventListener("click", function () { apply(t.getAttribute("data-filter"), true); }); });
    var start = "all";
    if (isShop) { var f = new URLSearchParams(location.search).get("filter"); if (f && (CAT.filterNames || {})[f]) start = f; }
    apply(start, false);
    // keep the active tab visible on small screens
    var act = $('[aria-selected="true"]', bar); if (act && act.scrollIntoView && start !== "all") bar.scrollLeft = act.offsetLeft - 20;
  });
  var sort = $("#sort");
  if (sort) sort.addEventListener("change", function () {
    var grid = $("#shop-grid"), cards = $$(".pc", grid), v = sort.value;
    cards.sort(function (a, b) {
      if (v === "price-asc") return a.getAttribute("data-price") - b.getAttribute("data-price");
      if (v === "price-desc") return b.getAttribute("data-price") - a.getAttribute("data-price");
      if (v === "new") return (b.getAttribute("data-tags").indexOf("new") > -1) - (a.getAttribute("data-tags").indexOf("new") > -1) || a.getAttribute("data-order") - b.getAttribute("data-order");
      return a.getAttribute("data-order") - b.getAttribute("data-order");
    }).forEach(function (c) { grid.appendChild(c); });
  });

  /* ---------- Forms ---------- */
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  $$("form[data-form]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = $(".form-msg", f), email = $('input[type="email"]', f), consent = $('input[type="checkbox"][required]', f);
      msg.className = "form-msg";
      if (email && !EMAIL.test(email.value.trim())) { msg.classList.add("err"); msg.textContent = "Please enter a valid email address."; email.focus(); return; }
      var req = $$("[required]", f).filter(function (x) { return x.type !== "checkbox" && !x.value.trim(); });
      if (req.length) { msg.classList.add("err"); msg.textContent = "Please complete the required fields."; req[0].focus(); return; }
      if (consent && !consent.checked) { msg.classList.add("err"); msg.textContent = "Please tick the box to confirm you agree to receive our emails."; consent.focus(); return; }
      msg.classList.add("ok"); msg.textContent = f.getAttribute("data-form");
      f.reset();
    });
  });

  /* ---------- Cookie settings ---------- */
  var ck = $("#cookie-form");
  if (ck) {
    var saved = store("veda-cookies") || {};
    $$("input[name]", ck).forEach(function (i) { if (saved[i.name] !== undefined) i.checked = saved[i.name]; });
    ck.addEventListener("submit", function (e) {
      e.preventDefault(); var o = {};
      $$("input[name]", ck).forEach(function (i) { o[i.name] = i.checked; });
      store("veda-cookies", o); $(".form-msg", ck).textContent = "Your preferences have been saved."; $(".form-msg", ck).className = "form-msg ok";
    });
  }

  /* ---------- Wishlist page ---------- */
  function renderWishPage() {
    var g = $("#wish-grid"); if (!g) return;
    $$(".pc", g).forEach(function (c) { c.hidden = wish.indexOf(c.getAttribute("data-id")) < 0; if (!c.hidden) c.classList.add("in"); });
    $("#wish-empty").hidden = wish.length > 0;
    $("#wish-count").textContent = wish.length + (wish.length === 1 ? " piece" : " pieces");
  }
  renderWishPage();

  /* =====================================================================
     PRODUCT PAGE
     ===================================================================== */
  var pdp = $("#pdp");
  if (pdp) {
    var p = BY[pdp.getAttribute("data-id")], ci = 0, qty = 1;
    var track = $("#gal-track"), slides = $$(".gal-slide", track), dots = $$(".gal-dots button"), thumbs = $$(".thumbs button");
    var desktop = W.matchMedia("(min-width: 1024px)");
    function setCur(i) {
      dots.concat(thumbs).forEach(function (b) { b.setAttribute("aria-current", +b.getAttribute("data-go") === i ? "true" : "false"); });
    }
    var st;
    track.addEventListener("scroll", function () { clearTimeout(st); st = setTimeout(function () { setCur(Math.round(track.scrollLeft / track.clientWidth)); }, 50); }, { passive: true });
    dots.concat(thumbs).forEach(function (b) {
      b.addEventListener("click", function () {
        var i = +b.getAttribute("data-go");
        if (desktop.matches) slides[i].scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        else track.scrollTo({ left: i * track.clientWidth, behavior: reduce ? "auto" : "smooth" });
        setCur(i);
      });
    });
    if ("IntersectionObserver" in W) {
      var so = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting && desktop.matches) setCur(slides.indexOf(x.target)); }); }, { threshold: .6 });
      slides.forEach(function (s) { so.observe(s); });
    }
    // Zoom (desktop): click to zoom, move to pan
    slides.forEach(function (s) {
      var im = $("img", s);
      s.addEventListener("click", function (e) {
        if (!desktop.matches) return;
        s.classList.toggle("zoomed"); pan(e);
      });
      s.addEventListener("mousemove", pan);
      s.addEventListener("mouseleave", function () { s.classList.remove("zoomed"); });
      s.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); s.classList.toggle("zoomed"); } });
      function pan(e) {
        if (!s.classList.contains("zoomed")) return;
        var r = s.getBoundingClientRect();
        im.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + "% " + ((e.clientY - r.top) / r.height * 100) + "%";
      }
    });

    // Colour swatches
    var cname = $("#c-name"), stockEl = $("#stock");
    function stockText() {
      var s = p.colors[ci].stock;
      stockEl.classList.toggle("low", s <= 3);
      $("span", stockEl).textContent = s <= 3 ? "Only " + s + " left in " + p.colors[ci].name + " — order soon" : "In stock · ships within 24 hours";
    }
    $$(".sw button").forEach(function (b) {
      b.addEventListener("click", function () {
        ci = +b.getAttribute("data-ci");
        $$(".sw button").forEach(function (x) { x.setAttribute("aria-checked", x === b ? "true" : "false"); });
        cname.textContent = p.colors[ci].name;
        var main = $("img", slides[0]), k = ci ? "-" + p.colors[ci].name.toLowerCase() : "", base = ROOT + "img/p/" + p.id + "-a" + k + "-";
        main.classList.add("fade");
        var n = new Image();
        n.onload = function () {
          main.srcset = base + "640.webp 640w, " + base + "960.webp 960w, " + base + "1400.webp 1400w";
          main.src = base + "960.webp"; main.alt = p.name + " in " + p.colors[ci].name + ", front view";
          main.classList.remove("fade");
        };
        n.src = base + (desktop.matches ? "960" : "640") + ".webp";
        if (thumbs[0]) $("img", thumbs[0]).src = base + "200.webp";
        $$("[data-sticky-color]").forEach(function (x) { x.textContent = p.colors[ci].name; });
        if (!desktop.matches) track.scrollTo({ left: 0, behavior: reduce ? "auto" : "smooth" });
        stockText();
      });
    });
    stockText();

    // Quantity
    var qo = $("#qty-out");
    $$("#qty button").forEach(function (b) { b.addEventListener("click", function () { qty = Math.max(1, Math.min(9, qty + (b.hasAttribute("data-plus") ? 1 : -1))); qo.textContent = qty; }); });
    $$("[data-atc]").forEach(function (b) { b.addEventListener("click", function () { add(p.id, ci, qty); }); });

    // Sticky add-to-bag bar (mobile) once the main button scrolls away
    var bar = $("#sticky-bar"), mainBtn = $("#atc-main");
    if (bar && "IntersectionObserver" in W) {
      D.body.classList.add("has-sticky");
      new IntersectionObserver(function (en) { var x = en[0]; bar.classList.toggle("show", !x.isIntersecting && x.boundingClientRect.top < 0); }, { threshold: 0 }).observe(mainBtn);
    }

    // Delivery estimate by country (business days)
    var sel = $("#country"), out = $("#deliv-out");
    var RANGES = { IT: [1, 2], AT: [2, 3], BE: [2, 3], FR: [2, 3], DE: [2, 3], NL: [2, 3], LU: [2, 3], ES: [3, 4], PT: [3, 4], IE: [3, 4], DK: [3, 4], SE: [3, 5], FI: [3, 5], PL: [3, 5], GR: [3, 5], EU: [3, 6] };
    function addDays(d, n) { d = new Date(d); while (n > 0) { d.setDate(d.getDate() + 1); var w = d.getDay(); if (w !== 0 && w !== 6) n--; } return d; }
    function fmt(d) { return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }); }
    function deliv() {
      var r = RANGES[sel.value] || RANGES.EU, now = new Date(), start = now.getHours() >= 14 ? 1 : 0;
      out.innerHTML = "Order today, arrives <strong>" + fmt(addDays(now, r[0] + start)) + " – " + fmt(addDays(now, r[1] + start)) + "</strong>. " +
        (p.price >= FREE ? "Complimentary shipping, duties included." : "Duties included. Free shipping on orders over " + eur(FREE) + ".");
      store("veda-country", sel.value);
    }
    if (sel) { var sc = store("veda-country"); if (sc && RANGES[sc]) sel.value = sc; sel.addEventListener("change", deliv); deliv(); }

    // Review sorting
    var rs = $("#rev-sort");
    if (rs) rs.addEventListener("change", function () {
      var list = $("#rev-list"), rv = $$(".rev", list), v = rs.value;
      rv.sort(function (a, b) {
        if (v === "high") return b.getAttribute("data-r") - a.getAttribute("data-r");
        if (v === "low") return a.getAttribute("data-r") - b.getAttribute("data-r");
        return b.getAttribute("data-d").localeCompare(a.getAttribute("data-d"));
      }).forEach(function (x) { list.appendChild(x); });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  if ("IntersectionObserver" in W && !reduce) {
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }); }, { rootMargin: "0px 0px -6% 0px" });
    $$(".rv").forEach(function (el) { io.observe(el); });
  } else { $$(".rv").forEach(function (el) { el.classList.add("in"); }); }

  renderCart(); syncWish();
})();
