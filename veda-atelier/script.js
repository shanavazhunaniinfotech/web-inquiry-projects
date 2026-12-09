/* Veda Atelier — storefront behaviour (vanilla JS, no dependencies) */
(function () {
  "use strict";
  var D = document, W = window;
  var ROOT = D.body.getAttribute("data-root") || "";
  var CAT = W.VEDA || { products: [], freeShip: 150 };
  var BY = {}; CAT.products.forEach(function (p) { BY[p.id] = p; });
  var FREE = CAT.freeShip;
  var reduce = W.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = W.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var hasIO = "IntersectionObserver" in W;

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
  var STAGE = { sahara: "#E4D3C0", mira: "#E8DCCD", noor: "#E6E0D6", vela: "#E2D8CC", rover: "#E6D6CF", laila: "#E9DDDA", atlas: "#DEDAD5", dune: "#E7DDC6", kesar: "#E8D2BD", trail: "#D9DBD0", fold: "#D8D9D4" };
  function pad(n) { return (n < 9 ? "0" : "") + (n + 1); }
  function visible(el, cb, opts) {
    if (!el) return;
    if (!hasIO) { cb(); return; }
    var o = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { cb(); o.disconnect(); } }, opts || { threshold: .25 });
    o.observe(el);
  }

  /* ---------- Toast ---------- */
  var toastEl = $("#toast"), tt;
  function toast(m) { if (!toastEl) return; toastEl.textContent = m; toastEl.classList.add("show"); clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove("show"); }, 2600); }
  W.vedaToast = toast;
  $$("[data-preview]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); toast(b.getAttribute("data-preview")); }); });

  /* ---------- Announcement ticker ---------- */
  var tick = $("[data-ticker]");
  if (tick && !reduce) {
    var tp = $$("p", tick), ti = 0;
    if (tp.length > 1) setInterval(function () {
      var cur = tp[ti]; cur.classList.remove("on"); cur.classList.add("out");
      setTimeout(function () { cur.classList.remove("out"); }, 800);
      ti = (ti + 1) % tp.length; tp[ti].classList.add("on");
    }, 4200);
  }

  /* ---------- Header state ---------- */
  var header = $("#header"), lastY = 0, isHome = D.body.classList.contains("is-home");
  function onScroll() {
    var y = W.scrollY;
    if (header) {
      header.classList.toggle("scrolled", y > (isHome ? 40 : 8));
      var hide = y > 600 && y > lastY + 4 && !(mega && mega.classList.contains("open"));
      if (y < lastY - 4 || y < 600) header.classList.remove("hide"); else if (hide) header.classList.add("hide");
    }
    lastY = y;
  }
  W.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Panels (menu, search, cart) ---------- */
  var scrim = $("#scrim"), openEl = null, back = null;
  function open(el) {
    if (!el) return;
    if (openEl) close(true);
    back = D.activeElement; openEl = el;
    el.classList.add("open"); el.removeAttribute("inert"); el.setAttribute("aria-hidden", "false");
    if (scrim) scrim.classList.add("open");
    D.body.classList.add("lock");
    setTimeout(function () { var f = $("[data-autofocus]", el) || $("button, a, input", el); if (f) f.focus({ preventScroll: true }); }, 80);
  }
  function close(silent) {
    if (!openEl) return;
    openEl.classList.remove("open"); openEl.setAttribute("inert", ""); openEl.setAttribute("aria-hidden", "true");
    if (scrim) scrim.classList.remove("open");
    D.body.classList.remove("lock"); openEl = null;
    if (!silent && back && back.focus) back.focus({ preventScroll: true });
  }
  $$("[data-open]").forEach(function (b) { b.addEventListener("click", function (e) { e.preventDefault(); open(D.getElementById(b.getAttribute("data-open"))); }); });
  $$("[data-close]").forEach(function (b) { b.addEventListener("click", function () { close(); }); });
  if (scrim) scrim.addEventListener("click", function () { close(); });
  D.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { if (lbOpen) return; close(); closeMega(); }
    if (e.key === "Tab" && openEl) {
      var f = $$("a[href], button:not([disabled]), input, select", openEl).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && D.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && D.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  $$("#menu a").forEach(function (a) { a.addEventListener("click", function () { close(true); }); });

  /* ---------- Mega menu ---------- */
  var megaBtn = $("#mega-btn"), mega = $("#mega"), mt;
  function openMega() { if (!mega) return; clearTimeout(mt); mega.classList.add("open"); megaBtn.setAttribute("aria-expanded", "true"); if (header) header.classList.add("mega-on"); }
  function closeMega() { if (!mega) return; mega.classList.remove("open"); megaBtn.setAttribute("aria-expanded", "false"); if (header) header.classList.remove("mega-on"); }
  if (megaBtn && mega) {
    megaBtn.addEventListener("click", function () { mega.classList.contains("open") ? closeMega() : openMega(); });
    [megaBtn, mega].forEach(function (el) {
      el.addEventListener("mouseenter", openMega);
      el.addEventListener("mouseleave", function () { mt = setTimeout(closeMega, 200); });
    });
    mega.addEventListener("focusout", function (e) { if (!mega.contains(e.relatedTarget) && e.relatedTarget !== megaBtn) closeMega(); });
    D.addEventListener("click", function (e) { if (!mega.contains(e.target) && !megaBtn.contains(e.target)) closeMega(); });
    var mImg = $("#mega-img img") || $("#mega-img");
    if (mImg && mImg.tagName === "IMG") $$("[data-mega-img]", mega).forEach(function (a) {
      a.addEventListener("mouseenter", function () {
        var src = ROOT + a.getAttribute("data-mega-img").replace(/^\.\.\/\.\.\//, "");
        if (mImg.getAttribute("src") === src) return;
        mImg.style.opacity = 0;
        var n = new Image(); n.onload = function () { mImg.removeAttribute("srcset"); mImg.src = src; mImg.style.opacity = 1; }; n.src = src;
      });
    });
  }

  /* ---------- Search ---------- */
  var q = $("#q"), res = $("#search-res"), trend = $("#search-trend");
  function runSearch() {
    var t = q.value.trim().toLowerCase();
    if (trend) trend.classList.toggle("hide", !!t);
    if (!t) { res.innerHTML = ""; return; }
    var hits = CAT.products.filter(function (p) { return (p.name + " " + p.catName + " " + p.mat + " " + p.colors.map(function (c) { return c.name; }).join(" ")).toLowerCase().indexOf(t) > -1; });
    res.innerHTML = hits.length ? hits.map(function (p) {
      return '<a href="' + link(p.id) + '"><img src="' + img(p.id, 0, 200) + '" alt="" width="56" height="70" loading="lazy" style="background:' + (STAGE[p.id] || "") + '"><span><b style="font-weight:450;font-family:var(--serif);font-size:22px">' + esc(p.name) + '</b><br><span class="muted small">' + esc(p.mat) + "</span></span><span class=\"price small\">" + eur(p.price) + "</span></a>";
    }).join("") : '<p class="muted" style="padding:16px 0">No pieces match “' + esc(q.value) + '”. Try “tote” or “leather”.</p>';
  }
  if (q && res) {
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
  function bump() { $$("[data-cart-count]").forEach(function (el) { el.classList.add("pop"); setTimeout(function () { el.classList.remove("pop"); }, 300); }); }
  function addRaw(id, ci, qty) {
    ci = ci || 0; qty = qty || 1;
    if (!BY[id] || !BY[id].colors[ci]) ci = 0;
    var ex = items.filter(function (it) { return it.id === id && it.c === ci; })[0];
    if (ex) ex.q = Math.min(9, ex.q + qty); else items.push({ id: id, c: ci, q: qty });
  }
  function add(id, ci, qty, noOpen) {
    addRaw(id, ci, qty); save(); bump();
    if (!noOpen) open($("#cart"));
  }
  function renderCart() {
    var n = 0, sub = 0;
    items.forEach(function (it) { n += it.q; sub += it.q * BY[it.id].price; });
    $$("[data-cart-count]").forEach(function (el) { el.textContent = n; el.setAttribute("data-n", n); });
    var lines = $("#cart-lines"); if (!lines) return;
    $("#cart-n").textContent = n ? "(" + n + ")" : "";
    $("#cart-sub").textContent = eur(sub);
    var inst = $("#cart-inst"); if (inst) inst.textContent = eur(Math.round(sub / 3 * 100) / 100);
    var left = FREE - sub;
    $("#ship-msg").innerHTML = !sub ? "Complimentary EU shipping on orders over <b>" + eur(FREE) + "</b>" :
      left > 0 ? "You are <b>" + eur(left) + "</b> away from complimentary shipping" : "<b>Complimentary shipping unlocked.</b> Duties included.";
    $("#ship-bar").style.transform = "scaleX(" + Math.min(1, sub / FREE) + ")";
    var sh = $(".ship"); if (sh) sh.classList.toggle("done", sub >= FREE);
    $("#checkout").disabled = !n;
    lines.innerHTML = items.length ? items.map(function (it, i) {
      var p = BY[it.id], c = p.colors[it.c];
      return '<div class="line"><a class="line-img" href="' + link(p.id) + '" style="--stage:' + (STAGE[p.id] || "") + '"><img src="' + img(p.id, it.c, 200) + '" alt="' + esc(p.name + " in " + c.name) + '" width="88" height="110" loading="lazy"></a><div>' +
        '<div class="line-top"><a class="hlink" href="' + link(p.id) + '">' + esc(p.name) + '</a><span class="price">' + eur(p.price * it.q) + "</span></div>" +
        '<p class="line-meta">' + esc(c.name) + " · " + esc(p.mat) + "</p>" +
        '<div class="line-ctrl"><div class="qty"><button type="button" data-dec="' + i + '" aria-label="Decrease quantity of ' + esc(p.name) + '">−</button><output aria-live="polite">' + it.q + '</output><button type="button" data-inc="' + i + '" aria-label="Increase quantity of ' + esc(p.name) + '">+</button></div>' +
        '<button class="rm hlink" type="button" data-rm="' + i + '">Remove</button></div></div></div>';
    }).join("") : '<div class="cart-empty"><p class="h3">Your bag is <em>empty</em>.</p><p>Start with a piece you will carry every day.</p><a class="btn" href="' + ROOT + 'shop/"><span>Shop the collection</span></a></div>';

    var inBag = items.map(function (it) { return it.id; });
    var ups = ["fold", "laila", "vela", "kesar", "mira", "noor", "dune"].filter(function (id) { return BY[id] && inBag.indexOf(id) < 0; }).slice(0, 5);
    $("#upsell").hidden = !ups.length || !items.length;
    $("#upsell-list").innerHTML = ups.map(function (id) {
      var p = BY[id], unlock = sub && sub < FREE && sub + p.price >= FREE;
      return '<div class="up"><div class="up-img" style="--stage:' + (STAGE[id] || "") + '"><a href="' + link(id) + '" tabindex="-1"><img src="' + img(id, 0, 400) + '" alt="' + esc(p.name) + '" width="168" height="210" loading="lazy"></a>' +
        '<button class="up-add" type="button" data-up="' + id + '" aria-label="Add ' + esc(p.name) + ' to bag"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button></div>' +
        '<p><a class="hlink" href="' + link(id) + '">' + esc(p.name) + '</a></p><span>' + eur(p.price) + (unlock ? ' · <span class="unlock">unlocks free shipping</span>' : "") + "</span></div>";
    }).join("");
  }
  var cartEl = $("#cart");
  if (cartEl) cartEl.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return; var i;
    if ((i = b.getAttribute("data-inc")) !== null) { items[i].q = Math.min(9, items[i].q + 1); save(); }
    else if ((i = b.getAttribute("data-dec")) !== null) { items[i].q--; if (items[i].q < 1) items.splice(i, 1); save(); }
    else if ((i = b.getAttribute("data-rm")) !== null) { items.splice(i, 1); save(); }
    else if ((i = b.getAttribute("data-up")) !== null) { add(i, 0, 1, true); toast(BY[i].name + " added to your bag"); }
    else if ((i = b.getAttribute("data-upnav")) !== null) { var tr = $("#upsell-list"); tr.scrollBy({ left: +i * 180, behavior: reduce ? "auto" : "smooth" }); }
  });
  D.addEventListener("click", function (e) {
    var b = e.target.closest("[data-add]"); if (!b) return;
    e.preventDefault(); add(b.getAttribute("data-add"), +(b.getAttribute("data-ci") || 0), 1);
  });
  D.addEventListener("click", function (e) {
    var b = e.target.closest("[data-add-many]"); if (!b) return;
    e.preventDefault();
    b.getAttribute("data-add-many").split(",").forEach(function (id) { if (BY[id]) addRaw(id, 0, 1); });
    save(); bump(); open($("#cart"));
  });
  var co = $("#checkout");
  if (co) co.addEventListener("click", function () { toast("Preview store: secure checkout is connected at launch."); });
  var gift = $("#gift");
  if (gift) { gift.checked = !!store("veda-gift"); gift.addEventListener("change", function () { store("veda-gift", gift.checked); toast(gift.checked ? "Gift wrapping added, complimentary" : "Gift wrapping removed"); }); }

  /* ---------- Card colour dots ---------- */
  D.addEventListener("click", function (e) {
    var b = e.target.closest("[data-sw]"); if (!b) return;
    e.preventDefault();
    var card = b.closest(".pc"); if (!card) return;
    var a = $(".pc-a", card), src = ROOT + b.getAttribute("data-src");
    $$("[data-sw]", card).forEach(function (x) { x.classList.toggle("on", x === b); });
    var quick = $(".quick", card); if (quick) quick.setAttribute("data-ci", b.getAttribute("data-sw"));
    if (a) {
      a.classList.add("swap");
      var n = new Image(); n.onload = function () { a.removeAttribute("srcset"); a.src = src; a.classList.remove("swap"); }; n.src = src;
    }
  });
  if (fine) D.addEventListener("mouseover", function (e) {
    var b = e.target.closest && e.target.closest("[data-sw]"); if (b && !b.classList.contains("on")) b.click();
  });

  /* ---------- Filters (home tabs + shop page) ---------- */
  $$("[data-filter-for]").forEach(function (bar) {
    var grid = D.getElementById(bar.getAttribute("data-filter-for")); if (!grid) return;
    var tabs = $$("[data-filter]", bar), empty = $("#" + bar.getAttribute("data-filter-for") + "-empty");
    var isShop = bar.hasAttribute("data-url");
    function apply(f, push) {
      var shown = 0;
      tabs.forEach(function (t) { t.setAttribute("aria-selected", t.getAttribute("data-filter") === f ? "true" : "false"); });
      $$(".pc", grid).forEach(function (c) {
        var on = f === "all" || (" " + c.getAttribute("data-tags") + " ").indexOf(" " + f + " ") > -1;
        c.hidden = !on;
        if (on) { shown++; if (push) { c.classList.remove("in"); c.style.setProperty("--d", Math.min(shown, 8) * 60 + "ms"); requestAnimationFrame(function () { requestAnimationFrame(function () { c.classList.add("in"); }); }); } }
      });
      grid.classList.toggle("shop-filtered", f !== "all");
      if (empty) empty.hidden = shown > 0;
      var count = $("#shop-count"); if (count && isShop) count.textContent = shown + (shown === 1 ? " piece" : " pieces");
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
    var act = $('[aria-selected="true"]', bar); if (act && start !== "all") bar.scrollLeft = act.offsetLeft - 20;
  });
  var sort = $("#sort");
  if (sort) sort.addEventListener("change", function () {
    var grid = $("#shop-grid"), cards = $$(".pc", grid), v = sort.value, ed = $(".pc-ed", grid);
    cards.sort(function (a, b) {
      if (v === "price-asc") return a.getAttribute("data-price") - b.getAttribute("data-price");
      if (v === "price-desc") return b.getAttribute("data-price") - a.getAttribute("data-price");
      if (v === "new") return (b.getAttribute("data-tags").indexOf("new") > -1) - (a.getAttribute("data-tags").indexOf("new") > -1) || a.getAttribute("data-order") - b.getAttribute("data-order");
      return a.getAttribute("data-order") - b.getAttribute("data-order");
    }).forEach(function (c) { grid.appendChild(c); });
    if (ed && cards[4]) grid.insertBefore(ed, cards[5] || null);
  });
  $$("[data-cols]").forEach(function (b) {
    b.addEventListener("click", function () {
      var g = $("#shop-grid"); if (!g) return;
      g.classList.toggle("cols-3", b.getAttribute("data-cols") === "3");
      $$("[data-cols]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
    });
  });

  /* ---------- Forms ---------- */
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  $$("form[data-form]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = $(".form-msg", f), email = $('input[type="email"]', f), consent = $('input[type="checkbox"][required]', f);
      if (!msg) return;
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
      store("veda-cookies", o); var m = $(".form-msg", ck); if (m) { m.textContent = "Your preferences have been saved."; m.className = "form-msg ok"; }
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
     HOME
     ===================================================================== */
  var hero = $("#hero");
  if (hero) {
    var hs = $$(".hs", hero), hb = $$("[data-hs]", hero), cur = 0, timer = null, DUR = 7000, paused = reduce, busy = false;
    var curEl = $("#hs-cur"), pauseBtn = $("#hs-pause");
    hero.style.setProperty("--hdur", DUR / 1000 + "s");
    function tone(s) {
      var dark = s.getAttribute("data-tone") === "dark";
      hero.classList.toggle("dark", dark);
      hero.style.setProperty("--hbg", s.getAttribute("data-bg"));
      hero.style.setProperty("--hacc", s.getAttribute("data-accent"));
      if (header) header.classList.toggle("tone-dark", dark);
    }
    function go(i) {
      i = (i + hs.length) % hs.length;
      if (i === cur || busy) return;
      busy = true;
      var prev = hs[cur], next = hs[i];
      prev.classList.remove("is-active"); prev.classList.add("leaving"); prev.setAttribute("aria-hidden", "true");
      next.classList.add("is-active"); next.removeAttribute("aria-hidden");
      setTimeout(function () { prev.classList.remove("leaving"); busy = false; }, 1000);
      cur = i; tone(next);
      hb.forEach(function (b, k) {
        b.setAttribute("aria-current", k === i ? "true" : "false");
        var bar = $(".hx-bar i", b); if (bar) { bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = ""; }
      });
      if (curEl) curEl.textContent = pad(i);
      schedule();
    }
    function schedule() { clearTimeout(timer); if (!paused) timer = setTimeout(function () { go(cur + 1); }, DUR); }
    hb.forEach(function (b) { b.addEventListener("click", function () { go(+b.getAttribute("data-hs")); }); });
    $$("[data-hs-step]", hero).forEach(function (b) { b.addEventListener("click", function () { go(cur + +b.getAttribute("data-hs-step")); }); });
    function setPaused(v) {
      paused = v; hero.classList.toggle("paused", v);
      if (pauseBtn) { pauseBtn.setAttribute("aria-pressed", v ? "true" : "false"); pauseBtn.setAttribute("aria-label", v ? "Play slideshow" : "Pause slideshow"); }
      if (v) clearTimeout(timer); else schedule();
    }
    if (pauseBtn) pauseBtn.addEventListener("click", function () { setPaused(!paused); });
    hero.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") go(cur + 1); if (e.key === "ArrowLeft") go(cur - 1); });
    var sx = null, sy = 0;
    hero.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    hero.addEventListener("touchend", function (e) {
      if (sx === null) return; var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(cur + (dx < 0 ? 1 : -1)); sx = null;
    }, { passive: true });
    // pause while off-screen / tab hidden
    if (hasIO) new IntersectionObserver(function (en) { if (!en[0].isIntersecting) clearTimeout(timer); else if (!paused) schedule(); if (header) header.classList.toggle("tone-dark", en[0].isIntersecting && hero.classList.contains("dark")); }, { threshold: .2 }).observe(hero);
    D.addEventListener("visibilitychange", function () { if (D.hidden) clearTimeout(timer); else if (!paused) schedule(); });
    tone(hs[0]);
    if (reduce) setPaused(true); else schedule();
  }

  // Manifesto: words light up as you scroll through
  var mf = $("[data-words]");
  if (mf) {
    var words = $$(".w, .pill", mf);
    if (reduce) words.forEach(function (w) { w.classList.add("lit"); });
    else {
      var lit = function () {
        var r = mf.getBoundingClientRect(), vh = W.innerHeight;
        var p = Math.min(1, Math.max(0, (vh * .85 - r.top) / (r.height + vh * .35)));
        var n = Math.round(p * words.length);
        words.forEach(function (w, k) { w.classList.toggle("lit", k < n); });
      };
      W.addEventListener("scroll", lit, { passive: true }); lit();
    }
  }

  // Count-ups
  $$("[data-count]").forEach(function (el) {
    var to = +el.getAttribute("data-count");
    if (reduce) { el.textContent = to; return; }
    el.textContent = "0";
    visible(el, function () {
      var t0 = performance.now(), d = 1400;
      (function step(t) { var k = Math.min(1, (t - t0) / d); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); })(t0);
    }, { threshold: .6 });
  });

  // Shapes accordion
  var shapes = $$(".sh");
  shapes.forEach(function (s) {
    function on() { shapes.forEach(function (x) { x.classList.toggle("is-open", x === s); }); }
    s.addEventListener("mouseenter", on); s.addEventListener("focus", on);
  });

  // Spotlight hotspots
  var spots = $$("[data-spot]"), spotLi = $$("[data-spot-li]");
  function spotOn(i) {
    spots.forEach(function (s) { s.classList.toggle("on", s.getAttribute("data-spot") === String(i)); });
    spotLi.forEach(function (l) { l.classList.toggle("on", l.getAttribute("data-spot-li") === String(i)); });
  }
  spots.forEach(function (s) {
    var i = s.getAttribute("data-spot");
    s.addEventListener("mouseenter", function () { spotOn(i); });
    s.addEventListener("focus", function () { spotOn(i); });
    s.addEventListener("click", function () { spotOn(i); });
  });
  spotLi.forEach(function (l) { l.addEventListener("mouseenter", function () { spotOn(l.getAttribute("data-spot-li")); }); });
  if (spots.length) spotOn(0);
  var spotImg = $("#spot-img img") || $("#spot-img");
  $$("[data-spot-sw]").forEach(function (b) {
    b.addEventListener("click", function () {
      $$("[data-spot-sw]").forEach(function (x) { x.classList.toggle("on", x === b); });
      if (!spotImg || spotImg.tagName !== "IMG") return;
      var src = ROOT + b.getAttribute("data-src");
      spotImg.style.opacity = 0;
      var n = new Image(); n.onload = function () { spotImg.removeAttribute("srcset"); spotImg.src = src; spotImg.style.opacity = 1; }; n.src = src;
    });
  });

  // Craft steps: sticky image follows the step in view
  var steps = $$("[data-step]"), stepImgs = $$("[data-step-img]"), csBar = $("#cs-bar");
  if (steps.length && hasIO) {
    var so = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (!x.isIntersecting) return;
        var i = +x.target.getAttribute("data-step");
        steps.forEach(function (s, k) { s.classList.toggle("on", k === i); });
        stepImgs.forEach(function (m, k) { m.classList.toggle("on", k === i); });
        if (csBar) csBar.style.transform = "scaleX(" + (i + 1) / steps.length + ")";
      });
    }, { rootMargin: "-45% 0px -45% 0px" });
    steps.forEach(function (s) { so.observe(s); });
  }

  // Review quotes
  var rqs = $$("[data-rq]"), rqb = $$("[data-rq-go]"), rqi = 0, rqt;
  function rqGo(i) {
    rqi = (i + rqs.length) % rqs.length;
    rqs.forEach(function (r, k) { r.classList.toggle("on", k === rqi); r.setAttribute("aria-hidden", k === rqi ? "false" : "true"); });
    rqb.forEach(function (b, k) { b.setAttribute("aria-current", k === rqi ? "true" : "false"); });
    clearTimeout(rqt); if (!reduce) rqt = setTimeout(function () { rqGo(rqi + 1); }, 6500);
  }
  rqb.forEach(function (b) { b.addEventListener("click", function () { rqGo(+b.getAttribute("data-rq-go")); }); });
  if (rqs.length > 1) visible(rqs[0], function () { rqGo(0); });

  // Editorial headline
  $$(".edit").forEach(function (el) { if (reduce) el.classList.add("in"); else visible(el, function () { el.classList.add("in"); }, { threshold: .35 }); });

  /* ---------- Parallax ---------- */
  var px = $$("[data-parallax], [data-parallax-in]");
  if (px.length && !reduce) {
    var ticking = false;
    var runPx = function () {
      ticking = false;
      var vh = W.innerHeight;
      px.forEach(function (el) {
        var r = el.getBoundingClientRect(); if (r.bottom < -100 || r.top > vh + 100) return;
        var k = ((r.top + r.height / 2) - vh / 2) / vh;
        var t = el.hasAttribute("data-parallax-in") ? $("img", el) : el;
        if (t) t.style.transform = "translate3d(0," + (k * (el.hasAttribute("data-parallax-in") ? -8 : -10)) + "%,0)";
      });
    };
    W.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(runPx); } }, { passive: true });
    runPx();
  }

  /* ---------- Magnetic buttons + cursor label ---------- */
  if (fine && !reduce) {
    $$("[data-magnetic]").forEach(function (b) {
      b.addEventListener("mousemove", function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = "translate(" + (e.clientX - r.left - r.width / 2) * .18 + "px," + (e.clientY - r.top - r.height / 2) * .3 + "px)";
      });
      b.addEventListener("mouseleave", function () { b.style.transform = ""; });
    });
    var cursor = $("#cursor");
    if (cursor) {
      var label = $("span", cursor), ctgt = null;
      D.addEventListener("mousemove", function (e) {
        cursor.style.setProperty("--x", e.clientX + "px"); cursor.style.setProperty("--y", e.clientY + "px");
        var t = e.target.closest && e.target.closest("[data-cursor]");
        if (t && t.closest(".quick, .wish, .g-chip, button:not([data-cursor])") && t !== e.target.closest("button")) t = null;
        if (e.target.closest && e.target.closest(".quick, .wish, .g-chip")) t = null;
        if (t !== ctgt) { ctgt = t; if (t) label.textContent = t.getAttribute("data-cursor"); cursor.classList.toggle("on", !!t); }
        cursor.classList.add("move");
      }, { passive: true });
      D.addEventListener("mouseleave", function () { cursor.classList.remove("on"); ctgt = null; });
      // keep the scale transition while position updates instantly
      var mv; D.addEventListener("mousemove", function () { clearTimeout(mv); mv = setTimeout(function () { cursor.classList.remove("move"); }, 60); }, { passive: true });
    }
  }

  /* ---------- Rails ---------- */
  $$("[data-rail]").forEach(function (b) {
    b.addEventListener("click", function () {
      var sec = b.closest("section"), rail = sec && $(".rail", sec); if (!rail) return;
      var item = rail.firstElementChild, w = item ? item.getBoundingClientRect().width + 24 : 300;
      rail.scrollBy({ left: +b.getAttribute("data-rail") * w, behavior: reduce ? "auto" : "smooth" });
    });
  });

  /* =====================================================================
     PRODUCT PAGE
     ===================================================================== */
  var pdp = $("#pdp");
  var lbOpen = false;
  if (pdp && BY[pdp.getAttribute("data-id")]) {
    var p = BY[pdp.getAttribute("data-id")], ci = 0, qty = 1;
    var track = $("#gal-track"), slides = $$(".gal-slide", track), dots = $$(".gal-dots button"), thumbs = $$(".thumbs button");
    var desktop = W.matchMedia("(min-width: 1025px)"), galCur = $("#gal-cur"), thBar = $("#th-bar");
    function setCur(i) {
      dots.concat(thumbs).forEach(function (b) { b.setAttribute("aria-current", +b.getAttribute("data-go") === i ? "true" : "false"); });
      if (galCur) galCur.textContent = pad(i);
      if (thBar) thBar.style.transform = "scaleY(" + (i + 1) / slides.length + ")";
    }
    var st;
    track.addEventListener("scroll", function () { clearTimeout(st); st = setTimeout(function () { if (!desktop.matches) setCur(Math.round(track.scrollLeft / track.clientWidth)); }, 50); }, { passive: true });
    dots.concat(thumbs).forEach(function (b) {
      b.addEventListener("click", function () {
        var i = +b.getAttribute("data-go"), s = slides[i]; if (!s) return;
        if (desktop.matches) W.scrollTo({ top: s.getBoundingClientRect().top + W.scrollY - 110, behavior: reduce ? "auto" : "smooth" });
        else track.scrollTo({ left: i * track.clientWidth, behavior: reduce ? "auto" : "smooth" });
        setCur(i);
      });
    });
    if (hasIO) {
      var gso = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting && desktop.matches) setCur(slides.indexOf(x.target)); }); }, { rootMargin: "-40% 0px -40% 0px" });
      slides.forEach(function (s) { gso.observe(s); });
    }

    // Lightbox
    var lb = $("#lb"), lbImg = $("#lb-img"), lbStage = $("#lb-stage"), lbCurEl = $("#lb-cur"), lbi = 0, lbBack = null;
    function bigSrc(s) {
      var im = $("img", s), ss = im.getAttribute("srcset");
      if (ss) { var parts = ss.split(",").map(function (x) { return x.trim().split(" ")[0]; }); return parts[parts.length - 1]; }
      return im.currentSrc || im.src;
    }
    function lbShow(i) {
      lbi = (i + slides.length) % slides.length;
      lbStage.classList.remove("zoomed");
      lbImg.style.opacity = 0;
      var s = slides[lbi], src = bigSrc(s), alt = $("img", s).alt;
      var n = new Image(); n.onload = function () { lbImg.src = src; lbImg.alt = alt; lbImg.style.opacity = 1; }; n.src = src;
      if (lbCurEl) lbCurEl.textContent = pad(lbi);
    }
    function lbOpenAt(i) {
      if (!lb) return;
      lbBack = D.activeElement; lbOpen = true;
      lb.classList.add("open"); lb.removeAttribute("inert"); lb.setAttribute("aria-hidden", "false");
      D.body.classList.add("lock"); lbShow(i);
      setTimeout(function () { $("#lb-close").focus(); }, 60);
    }
    function lbClose() {
      lbOpen = false; lb.classList.remove("open"); lb.setAttribute("inert", ""); lb.setAttribute("aria-hidden", "true");
      D.body.classList.remove("lock"); if (lbBack) lbBack.focus({ preventScroll: true });
    }
    slides.forEach(function (s, k) {
      s.addEventListener("click", function (e) { if (e.target.closest(".g-chip")) return; lbOpenAt(k); });
      s.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); lbOpenAt(k); } });
    });
    if (lb) {
      $("#lb-close").addEventListener("click", lbClose);
      $("#lb-prev").addEventListener("click", function () { lbShow(lbi - 1); });
      $("#lb-next").addEventListener("click", function () { lbShow(lbi + 1); });
      lbStage.addEventListener("click", function (e) { lbStage.classList.toggle("zoomed"); lbPan(e); });
      lbStage.addEventListener("mousemove", lbPan);
      function lbPan(e) {
        if (!lbStage.classList.contains("zoomed")) return;
        var r = lbImg.getBoundingClientRect();
        var x = Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100)), y = Math.max(0, Math.min(100, (e.clientY - r.top) / r.height * 100));
        lbImg.style.transformOrigin = x + "% " + y + "%";
      }
      D.addEventListener("keydown", function (e) {
        if (!lbOpen) return;
        if (e.key === "Escape") lbClose();
        if (e.key === "ArrowRight") lbShow(lbi + 1);
        if (e.key === "ArrowLeft") lbShow(lbi - 1);
        if (e.key === "Tab") { var f = $$("button", lb); if (e.shiftKey && D.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && D.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } }
      });
      var lx = null;
      lbStage.addEventListener("touchstart", function (e) { lx = e.touches[0].clientX; }, { passive: true });
      lbStage.addEventListener("touchend", function (e) { if (lx === null) return; var dx = e.changedTouches[0].clientX - lx; if (Math.abs(dx) > 50) lbShow(lbi + (dx < 0 ? 1 : -1)); lx = null; }, { passive: true });
    }

    // Colour swatches
    var cname = $("#c-name"), stockEl = $("#stock"), sbImg = $("#sb-img"), swBtns = $$(".sw button");
    function stockText() {
      var s = p.colors[ci].stock;
      stockEl.classList.toggle("low", s <= 3);
      $("span", stockEl).textContent = s <= 3 ? "Only " + s + " left in " + p.colors[ci].name + " — order soon" : "In stock · ships within 24 hours";
    }
    function pick(i) {
      ci = i;
      swBtns.forEach(function (x) { x.setAttribute("aria-checked", +x.getAttribute("data-ci") === ci ? "true" : "false"); });
      if (cname) cname.textContent = p.colors[ci].name;
      var main = $("img", slides[0]), k = ci ? "-" + p.colors[ci].name.toLowerCase() : "", base = ROOT + "img/p/" + p.id + "-a" + k + "-";
      main.classList.add("fade");
      var n = new Image();
      n.onload = function () {
        main.srcset = base + "400.webp 400w, " + base + "640.webp 640w, " + base + "960.webp 960w, " + base + "1400.webp 1400w";
        main.src = base + "960.webp"; main.alt = p.name + " in " + p.colors[ci].name + ", front view";
        main.classList.remove("fade");
      };
      n.src = base + (desktop.matches ? "960" : "640") + ".webp";
      if (thumbs[0]) $("img", thumbs[0]).src = base + "200.webp";
      if (sbImg) sbImg.src = base + "200.webp";
      $$("[data-sticky-color]").forEach(function (x) { x.textContent = p.colors[ci].name; });
      if (desktop.matches) { var r = slides[0].getBoundingClientRect(); if (r.bottom < 0) W.scrollTo({ top: r.top + W.scrollY - 110, behavior: reduce ? "auto" : "smooth" }); }
      else track.scrollTo({ left: 0, behavior: reduce ? "auto" : "smooth" });
      stockText();
    }
    swBtns.forEach(function (b) { b.addEventListener("click", function () { pick(+b.getAttribute("data-ci")); }); });
    $$("[data-pick-color]").forEach(function (b) { b.addEventListener("click", function (e) { e.stopPropagation(); pick(+b.getAttribute("data-pick-color")); }); });
    stockText();

    // Quantity + add to bag
    var qo = $("#qty-out"), atcPrice = $$("[data-atc-price]");
    $$("#qty button").forEach(function (b) {
      b.addEventListener("click", function () {
        qty = Math.max(1, Math.min(9, qty + (b.hasAttribute("data-plus") ? 1 : -1))); qo.textContent = qty;
        atcPrice.forEach(function (x) { x.textContent = eur(p.price * qty); });
      });
    });
    var mainBtn = $("#atc-main"), dt;
    $$("[data-atc]").forEach(function (b) {
      b.addEventListener("click", function () {
        add(p.id, ci, qty, true);
        if (mainBtn) { mainBtn.classList.add("done"); clearTimeout(dt); dt = setTimeout(function () { mainBtn.classList.remove("done"); }, 2200); }
        setTimeout(function () { open($("#cart")); }, reduce ? 0 : 650);
      });
    });

    // Sticky add-to-bag bar once the main button scrolls away
    var bar = $("#sticky-bar");
    if (bar && mainBtn && hasIO) {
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
    if (sel && out) { var sc = store("veda-country"); if (sc && RANGES[sc]) sel.value = sc; sel.addEventListener("change", deliv); deliv(); }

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
  if (hasIO && !reduce) {
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }); }, { rootMargin: "0px 0px -6% 0px" });
    $$(".grid, .rail, .occs, .promise-in, .craft").forEach(function (g) { $$(":scope > .rv", g).forEach(function (el, k) { el.style.setProperty("--d", (k % 4) * 90 + "ms"); }); });
    $$(".rv").forEach(function (el) { io.observe(el); });
  } else { $$(".rv").forEach(function (el) { el.classList.add("in"); }); }

  onScroll(); renderCart(); syncWish();
})();
