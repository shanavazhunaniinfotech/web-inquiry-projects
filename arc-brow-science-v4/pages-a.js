/* ARC. Brow Science V4 — Group A page scripts (shop, starter-kit, cart, account).
   Runs after ../script.js. Shares the same cart (localStorage "arc_v4_cart") and item ids/prices. */
(function () {
  "use strict";
  var doc = document, body = doc.body;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------------- catalog mirror (same ids + prices as script.js) ---------------- */
  var KEY = "arc_v4_cart", TRADE_KEY = "arc_v4_trade";
  // currency follows the shared CUR constant (read from the drawer the shared script renders)
  var CUR = (function () { var s = $(".cart .sbar__m span"); var t = s ? s.textContent : "£0"; return t.replace(/[0-9.,\s]+$/, "") || "£"; })();
  var FREE_SHIP = 75, SHIP_FEE = 3.95, PER_JAR = 50, RRP = 22, WHOLESALE = 12;
  var JAR = "ARC. Browplex Conditioner", WAND = "ARC. Brow Repair Conditioner";
  var CAT = {
    jar1: { line: "jar", name: JAR, variant: "Single · 1 × 20 g", short: "Single jar", price: 32, jars: 1, cmp: 32, art: "jar1", order: 1, url: "../product/index.html" },
    jar2: { line: "jar", name: JAR, variant: "Duo · 2 × 20 g", short: "Duo", price: 58, jars: 2, cmp: 64, art: "jar2", order: 2, url: "../product/index.html" },
    jar4: { line: "jar", name: JAR, variant: "Salon 4-pack · 4 × 20 g", short: "Salon 4-pack", price: 108, jars: 4, cmp: 128, art: "jar4", order: 3, url: "../product/index.html" },
    jar8: { line: "jar", name: JAR, variant: "Salon 8-pack · 8 × 20 g", short: "Salon 8-pack", price: 200, jars: 8, cmp: 256, art: "jar8", order: 4, url: "../product/index.html" },
    wand1: { line: "wand", name: WAND, variant: "Single · 8 ml wand", short: "Single wand", price: 22, wands: 1, cmp: 22, art: "wand1", order: 5, url: "../retail/index.html" },
    wand2: { line: "wand", name: WAND, variant: "2 for £38 · 2 × 8 ml", short: "2 for £38", price: 38, wands: 2, cmp: 44, art: "wand2", order: 6, url: "../retail/index.html" },
    wand6: { line: "trade", name: WAND, variant: "Salon wholesale · 6 × 8 ml", short: "Wholesale 6-pack", price: 72, cmp: 72, rrp: 132, art: "wand6", order: 7, url: "../trade/index.html" },
    kit: { line: "trade", name: "Salon Retail Starter Kit", variant: "2 jars + 12 wands + counter display", short: "Starter Kit", price: 229, cmp: 229, rrp: 264, art: "kit", order: 8, url: "../starter-kit/index.html" },
    cards: { line: "add", name: "Client aftercare cards", variant: "Pack of 50", short: "Aftercare cards", price: 6, cmp: 6, art: "cards", concept: true, order: 9, url: "../how-to-use/index.html" },
    spoolie: { line: "add", name: "Disposable spoolies", variant: "Pack of 50", short: "Spoolies", price: 8, cmp: 8, art: "spoolie", concept: true, order: 10, url: "../how-to-use/index.html" }
  };
  function money(n) { n = Math.round(n * 100) / 100; return CUR + n.toLocaleString("en-GB", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); }
  function read() {
    try { var r = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(r) ? r.filter(function (l) { return l && CAT[l.id] && l.qty > 0; }) : []; }
    catch (e) { return []; }
  }
  var listeners = [], emitT;
  function onCart(fn) { listeners.push(fn); }
  function emit() { clearTimeout(emitT); emitT = setTimeout(function () { var c = read(); listeners.forEach(function (f) { f(c); }); }, 0); }
  // hear every write, including the shared drawer's own saves
  try {
    var _set = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k) { var r = _set.apply(this, arguments); if (k === KEY) emit(); return r; };
  } catch (e) {}
  window.addEventListener("storage", function (e) { if (e.key === KEY) emit(); });
  function bump() { $$("[data-cart-count]").forEach(function (b) { b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }); }
  function write(c) {
    c = c.filter(function (l) { return CAT[l.id] && l.qty > 0; });
    c.sort(function (a, b) { return CAT[a.id].order - CAT[b.id].order; });
    try {
      localStorage.setItem(KEY, JSON.stringify(c));
      if (c.some(function (l) { return CAT[l.id].line === "jar" || CAT[l.id].line === "trade"; })) localStorage.setItem(TRADE_KEY, "1");
    } catch (e) {}
    // tell the shared drawer + badges to reload from storage
    try { window.dispatchEvent(new StorageEvent("storage", { key: KEY })); } catch (e) {}
  }
  function addItems(list, opts) {
    opts = opts || {};
    var c = read();
    list.forEach(function (x) {
      if (!CAT[x[0]] || !(x[1] > 0)) return;
      var l = null; c.forEach(function (y) { if (y.id === x[0]) l = y; });
      if (l) l.qty = Math.min(99, l.qty + x[1]); else c.push({ id: x[0], qty: Math.min(99, x[1]) });
    });
    write(c); bump();
    if (opts.open) openDrawer(); else if (opts.msg !== false) toast(opts.msg || "Added to your bag");
  }
  function openDrawer() { var b = $(".cartbtn[data-open-cart]") || $("[data-open-cart]"); if (b) setTimeout(function () { b.click(); }, 30); }
  var toastT;
  function toast(msg, undo) {
    var t = $(".toast"); if (!t) return;
    t.innerHTML = "<span>" + msg + "</span>" + (undo ? '<button type="button" data-a-undo>Undo</button>' : "");
    t.classList.add("is-shown"); t._undo = undo || null;
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("is-shown"); t._undo = null; }, 4200);
  }
  doc.addEventListener("click", function (e) {
    var u = e.target.closest("[data-a-undo]"); if (!u) return;
    var t = $(".toast"); if (t && t._undo) t._undo(); if (t) t.classList.remove("is-shown");
  });

  /* ---------------- art cloning (art is rendered by script.js into a hidden bank) ---------------- */
  var cloneN = 0;
  function art(key) {
    var b = $('[data-bank="' + key + '"]'); if (!b) return "";
    var html = b.innerHTML; cloneN += 1;
    var ids = []; html.replace(/id="([^"]+)"/g, function (m, id) { ids.push(id); return m; });
    ids.forEach(function (id) {
      var n = id + "c" + cloneN;
      html = html.split('id="' + id + '"').join('id="' + n + '"').split("#" + id + ")").join("#" + n + ")").split("#" + id + '"').join("#" + n + '"');
    });
    return html;
  }
  function refresh() { if (window.ScrollTrigger) setTimeout(function () { window.ScrollTrigger.refresh(); }, 60); }
  function lockScroll(on) { body.classList.toggle("no-scroll", on); }

  /* ---------------- reveal ---------------- */
  function reveal(sel) {
    if (reduce || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { var t = e.target; t.classList.add("is-in"); io.unobserve(t); setTimeout(function () { t.style.transitionDelay = ""; t.classList.remove("fx-in", "is-in"); }, 1500); } }); }, { rootMargin: "0px 0px -6% 0px" });
    $$(sel).forEach(function (el, i) { el.classList.add("fx-in"); el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
  }

  /* ---------------- shared helpers ---------------- */
  function eta() {
    var d = new Date(), h = d.getHours();
    var wk = function (x) { var w = x.getDay(); return w !== 0 && w !== 6; };
    var ship = new Date(d); if (!wk(ship) || h >= 14) { do { ship.setDate(ship.getDate() + 1); } while (!wk(ship)); }
    var a = new Date(ship); do { a.setDate(a.getDate() + 1); } while (!wk(a));
    var b = new Date(a); do { b.setDate(b.getDate() + 1); } while (!wk(b));
    var f = function (x) { return x.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }); };
    return { text: f(a) + " – " + f(b), dispatch: (h < 14 && wk(d)) ? "today" : f(ship) };
  }
  function stepper(root, get, set) {
    $$("[data-st]", root).forEach(function (b) { b.addEventListener("click", function () { set(get() + +b.dataset.st); }); });
  }

  /* =================================================================
     SHOP
  ================================================================= */
  function initShop() {
    var grid = $("[data-pcs]"); if (!grid) return;
    var cards = $$(".prd", grid), seg = $(".seg"), pill = $(".seg__pill"), filter = "all";
    function count(f) { return cards.filter(function (c) { return f === "all" || c.dataset.aud.split(" ").indexOf(f) > -1; }).length; }
    $$("[data-fc]").forEach(function (s) { s.textContent = count(s.dataset.fc); });
    $$("[data-pc-total]").forEach(function (s) { s.textContent = cards.length; });
    function movePill() {
      var on = $(".seg button.is-on"); if (!on || !pill) return;
      pill.style.width = on.offsetWidth + "px"; pill.style.transform = "translateX(" + on.offsetLeft + "px)";
    }
    function setFilter(f) {
      filter = f;
      $$(".seg button").forEach(function (b) { var on = b.dataset.filter === f; b.classList.toggle("is-on", on); b.setAttribute("aria-selected", on ? "true" : "false"); });
      var n = 0;
      cards.forEach(function (c) {
        var show = f === "all" || c.dataset.aud.split(" ").indexOf(f) > -1;
        if (show) n++;
        if (show && c.classList.contains("is-out")) { c.classList.remove("is-out"); if (!reduce && c.animate) c.animate([{ opacity: 0, transform: "translateY(24px) scale(.98)" }, { opacity: 1, transform: "none" }], { duration: 600, easing: "cubic-bezier(.22,1,.36,1)" }); }
        else if (!show) c.classList.add("is-out");
              });
      $$("[data-pc-count]").forEach(function (x) { x.textContent = n; });
      movePill(); refresh();
    }
    $$(".seg button").forEach(function (b) { b.addEventListener("click", function () { setFilter(b.dataset.filter); }); });
    $$("[data-jump]").forEach(function (a) { a.addEventListener("click", function () { setFilter(a.dataset.jump); }); });
    window.addEventListener("resize", movePill);
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(movePill);
    movePill();
    var sel = $("[data-sort]");
    sel && sel.addEventListener("change", function () {
      var k = sel.value;
      var s = cards.slice().sort(function (a, b) {
        if (k === "low") return a.dataset.price - b.dataset.price;
        if (k === "high") return b.dataset.price - a.dataset.price;
        if (k === "save") return b.dataset.save - a.dataset.save;
        return a.dataset.order - b.dataset.order;
      });
      s.forEach(function (c) { grid.appendChild(c); });
      if (!reduce) s.forEach(function (c, i) { if (c.animate && !c.classList.contains("is-out")) c.animate([{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], { duration: 500, delay: i * 40, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" }); });
    });
    // tilt + reveal-origin for hover image swap
    if (fine && !reduce) $$(".prd__media").forEach(function (m) {
      m.addEventListener("pointermove", function (e) {
        var r = m.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        m.style.setProperty("--mx", (x * 100).toFixed(1) + "%"); m.style.setProperty("--my", (y * 100).toFixed(1) + "%");
        m.style.setProperty("--ry", ((x - .5) * 18).toFixed(2) + "deg"); m.style.setProperty("--rx", ((.5 - y) * 14).toFixed(2) + "deg");
      });
      m.addEventListener("pointerleave", function () { m.style.setProperty("--rx", "0deg"); m.style.setProperty("--ry", "0deg"); });
    });
    reveal(".prd, .door");
    initQV(); initBuilder(); initQuiz();
  }

  /* quick view */
  var QV_GROUP = { jar: ["jar1", "jar2", "jar4", "jar8"], wand: ["wand1", "wand2"] };
  var QV_INFO = {
    jar: { aud: "For salons", title: "ARC<i>.</i> Browplex Conditioner", sub: "20 g frosted jar · ≈ 50 treatments · in-chair", rate: "4.9 · 212 artist reviews", bul: ["Applied straight after the setting lotion: 60 sec, no rinse", "Keratin, ceramides &amp; pro-vitamin B5 for lifted hairs", "Won't relax or drop your set · safe to tint after 2–3 min"] },
    wand: { aud: "For clients", title: "ARC<i>.</i> Brow Repair Conditioner", sub: "8 ml tube · silicone spatula wand · daily", rate: "4.8 · 128 client reviews", bul: ["Use once a day from 24h after your lamination", "Keeps laminated hairs soft, glossy and flexible", "One tube lasts ≈ 3 months of daily use"] },
    wand6: { aud: "Trade", title: "Wholesale wands · 6-pack", sub: "6 × 8 ml Brow Repair Conditioner · RRP £22 each", rate: "4.9 · 54 salon reviews", bul: ["£12 each wholesale, sells at £22: £10 margin per wand", "Recommend at the mirror, straight after the lamination", "Free trade account unlocks repeat wholesale pricing"] },
    kit: { aud: "Salon bundle", title: "Salon Retail Starter Kit", sub: "2 jars + 12 wands + counter display · concept", rate: "5.0 · 36 salon reviews", bul: ["Everything to finish every lamination and retail aftercare", "£120 retail margin built in at RRP", "Counter display, aftercare cards &amp; spoolies included"] },
    cards: { aud: "Add-on", title: "Client aftercare cards", sub: "Pack of 50 · concept", rate: "New · concept", bul: ["Do's and don'ts for the first 48h", "Space to write the client's rebook date", "Fits the counter display"] },
    spoolie: { aud: "Add-on", title: "Disposable spoolies", sub: "Pack of 50 · concept", rate: "New · concept", bul: ["Single-use, hygienic application", "Lime handle to match the ARC. kit", "One per client, in the chair"] }
  };
  function initQV() {
    var qv = $("#qv"); if (!qv) return;
    var box = $("[data-qv-box]", qv), last = null, sel = null, qty = 1, ids = [];
    qv.setAttribute("data-lenis-prevent", "");
    function info(id) { var l = CAT[id].line; return QV_INFO[l === "jar" || l === "wand" ? l : id]; }
    function render() {
      var P = CAT[sel], I = info(sel), tot = P.price * qty, cmp = P.cmp * qty;
      $("[data-qv-art]", box).innerHTML = art(P.art);
      $("[data-qv-price]", box).textContent = money(tot);
      var w = $("[data-qv-was]", box); w.hidden = cmp <= tot; w.textContent = money(cmp);
      var per = P.jars ? money(P.price / P.jars) + " / jar · " + money(+(P.price / (P.jars * PER_JAR)).toFixed(2)) + " per client" : P.wands ? money(P.price / P.wands) + " / wand" : P.rrp ? "RRP value " + money(P.rrp) : "";
      $("[data-qv-per]", box).textContent = per + (cmp > tot ? " · save " + money(cmp - tot) : "");
      $("[data-qty]", box).textContent = qty;
      var add = $("[data-qv-add]", box); add.dataset.add = sel; add.dataset.qty = qty;
      var t = $(".btn__t", add); if (t) { t.dataset.t = "Add to bag — " + money(tot); t.innerHTML = '<span class="roll"><span>' + t.dataset.t + '</span><span aria-hidden="true">' + t.dataset.t + "</span></span>"; }
      var ship = $("[data-qv-ship]", box);
      ship.innerHTML = tot >= FREE_SHIP ? "<b>Ships free</b> · dispatched within 24h" : "Add <b>" + money(FREE_SHIP - tot) + "</b> more for free UK shipping";
      void I;
    }
    function open(group, s, src) {
      last = src; sel = s; qty = 1;
      ids = QV_GROUP[group] || [s];
      var I = info(s), P = CAT[s];
      var opts = ids.length > 1 ? '<fieldset class="opts' + (ids.length === 2 ? " opts--2" : "") + '"><legend class="mono">Choose your pack</legend>' + ids.map(function (id) {
        var p = CAT[id], unit = p.jars ? money(p.price / p.jars) + " / jar" : p.wands ? money(p.price / p.wands) + " / wand" : "";
        return '<label class="opt"><input type="radio" name="qvpack" value="' + id + '"' + (id === s ? " checked" : "") + '><span class="opt__b">' + (p.cmp > p.price ? '<span class="opt__save mono">−' + money(p.cmp - p.price) + "</span>" : "") + (id === "jar4" ? '<span class="opt__flag mono">Most popular</span>' : "") + '<span class="opt__art">' + art(p.art) + "</span><b>" + p.short + '</b><em class="mono">' + p.variant.split(" · ").pop() + '</em><span class="opt__p">' + money(p.price) + '</span><span class="opt__per mono">' + unit + "</span></span></label>";
      }).join("") + "</fieldset>" : "";
      box.innerHTML = '<button class="qv__x" type="button" data-qv-close aria-label="Close quick view">×</button>' +
        '<div class="qv__art"><span class="tag mono' + (P.line === "wand" ? " tag--ink" : "") + '">' + I.aud + '</span><div data-qv-art></div></div>' +
        '<div class="qv__c"><span class="buy__rate"><span class="stars" aria-hidden="true">★★★★★</span><span>' + I.rate + '</span><em class="ph">sample</em></span>' +
        '<h2 id="qvT">' + I.title + '</h2><p class="buy__s mono">' + I.sub + "</p>" +
        '<div class="buy__price"><b data-qv-price></b><s data-qv-was hidden></s><span class="mono" data-qv-per></span></div>' +
        '<ul class="buy__bul">' + I.bul.map(function (b) { return "<li>" + b + "</li>"; }).join("") + "</ul>" + opts +
        '<div class="atc"><div class="qty" aria-label="Quantity"><button type="button" data-qvq="-1" aria-label="Decrease quantity">−</button><output data-qty>1</output><button type="button" data-qvq="1" aria-label="Increase quantity">+</button></div>' +
        '<button class="btn btn--lime btn--big" type="button" data-qv-add data-add="' + s + '"><span class="btn__t" data-t="Add to bag">Add to bag</span><span class="btn__i" aria-hidden="true">+</span></button></div>' +
        '<div class="ship"><p class="ship__hint mono" data-qv-ship></p></div>' +
        '<a class="ulink qv__more" href="' + P.url + '">' + (P.line === "trade" && s === "wand6" ? "Trade programme details →" : "View full details →") + "</a></div>";
      render();
      $$('input[name="qvpack"]', box).forEach(function (r) { r.addEventListener("change", function () { sel = r.value; render(); }); });
      $$("[data-qvq]", box).forEach(function (b) { b.addEventListener("click", function () { qty = Math.max(1, Math.min(20, qty + +b.dataset.qvq)); render(); }); });
      qv.hidden = false; lockScroll(true);
      if (!reduce && box.animate) box.animate([{ opacity: 0, transform: "translateY(40px) scale(.97)" }, { opacity: 1, transform: "none" }], { duration: 700, easing: "cubic-bezier(.22,1,.36,1)" });
      setTimeout(function () { var x = $(".qv__x", box); x && x.focus(); }, 50);
    }
    function close() { if (qv.hidden) return; qv.hidden = true; lockScroll(false); if (last && last.focus) last.focus(); }
    doc.addEventListener("click", function (e) {
      var b = e.target.closest("[data-qv]"); if (b) { e.preventDefault(); open(b.dataset.qv, b.dataset.sel, b); return; }
      if (e.target.closest("[data-qv-close]")) { close(); return; }
      if (e.target.closest("[data-qv-add]")) { setTimeout(close, 0); }
    });
    doc.addEventListener("keydown", function (e) {
      if (qv.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        var f = $$("button, a[href], input", qv).filter(function (x) { return x.offsetParent !== null; }); if (!f.length) return;
        if (e.shiftKey && doc.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && doc.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
  }

  /* bundle builder */
  function packJars(n) {
    var out = [], r = n;
    [["jar8", 8], ["jar4", 4], ["jar2", 2], ["jar1", 1]].forEach(function (p) { var q = Math.floor(r / p[1]); if (q) { out.push([p[0], q]); r -= q * p[1]; } });
    return out;
  }
  function cost(list) { return list.reduce(function (s, x) { return s + CAT[x[0]].price * x[1]; }, 0); }
  function initBuilder() {
    var root = $("#build"); if (!root) return;
    var st = { jars: 4, wands: 6 }, lines = [];
    var jEl = $("[data-bb-jars]", root), wEl = $("[data-bb-wands]", root);
    stepper($('[data-step="jars"]', root), function () { return st.jars; }, function (v) { st.jars = Math.max(1, Math.min(24, v)); upd(); });
    stepper($('[data-step="wands"]', root), function () { return st.wands; }, function (v) { st.wands = Math.max(0, Math.min(60, v)); upd(); });
    $$("[data-bb-add]", root).forEach(function (c) { c.addEventListener("change", upd); });
    function upd() {
      jEl.textContent = st.jars; wEl.textContent = st.wands;
      var jl = packJars(st.jars), wl = st.wands ? [["wand6", st.wands / 6]] : [];
      var al = $$("[data-bb-add]", root).filter(function (c) { return c.checked; }).map(function (c) { return [c.dataset.bbAdd, 1]; });
      lines = jl.concat(wl, al);
      var jc = cost(jl), total = cost(lines), cmp = lines.reduce(function (s, x) { return s + CAT[x[0]].cmp * x[1]; }, 0);
      $("[data-bb-lines]", root).innerHTML = lines.map(function (x) {
        var p = CAT[x[0]], label = (p.line === "jar" ? "Browplex " + p.short : p.short) + (x[1] > 1 ? " × " + x[1] : "");
        return "<li><span>" + label + "</span><span>" + (p.cmp > p.price ? "<s>" + money(p.cmp * x[1]) + "</s>" : "") + money(p.price * x[1]) + "</span></li>";
      }).join("");
      $("[data-bb-total]", root).textContent = money(total);
      $("[data-bb-save]", root).textContent = cmp > total ? "Save " + money(cmp - total) : "";
      $("[data-bb-treat]", root).textContent = st.jars * PER_JAR;
      $("[data-bb-cpt]", root).textContent = money(+(jc / (st.jars * PER_JAR)).toFixed(2));
      $("[data-bb-margin]", root).textContent = money(st.wands * (RRP - WHOLESALE));
      // tiers
      var pos = st.jars >= 8 ? 100 : st.jars >= 4 ? 66.6 + (st.jars - 4) / 4 * 33.4 : st.jars >= 2 ? 33.3 + (st.jars - 2) / 2 * 33.3 : 0;
      $("[data-bb-tbar]", root).style.width = Math.max(4, pos) + "%";
      $$("[data-tier]", root).forEach(function (t) { t.classList.toggle("is-on", st.jars >= +t.dataset.tier); });
      var nudge = "", next = [2, 4, 8].filter(function (t) { return t > st.jars; })[0];
      var bigger = next ? cost(packJars(next)) : 0;
      if (next && bigger - jc <= 6) nudge = "For just <b>" + money(bigger - jc) + "</b> more, get " + next + " jars (" + CAT[packJars(next)[0][0]].short + ").<button type=\"button\" data-bb-to=\"" + next + "\">Switch</button>";
      else if (next) { var pj = CAT[packJars(next)[0][0]]; nudge = "Add " + (next - st.jars) + " more jar" + (next - st.jars > 1 ? "s" : "") + " to unlock <b>" + money(pj.price / pj.jars) + " / jar</b>.<button type=\"button\" data-bb-to=\"" + next + "\">Add</button>"; }
      else nudge = "<b>Lowest price unlocked</b> · " + money(25) + " per jar.";
      $("[data-bb-nudge]", root).innerHTML = nudge;
      $("[data-bb-ship]", root).innerHTML = total >= FREE_SHIP ? "Ships free · dispatched within 24h" : "Add " + money(FREE_SHIP - total) + " more for free UK shipping";
      var btn = $("[data-bb-addall]", root), t = $(".btn__t", btn);
      if (t) { t.dataset.t = "Add salon order — " + money(total); t.innerHTML = '<span class="roll"><span>' + t.dataset.t + '</span><span aria-hidden="true">' + t.dataset.t + "</span></span>"; }
    }
    root.addEventListener("click", function (e) { var b = e.target.closest("[data-bb-to]"); if (b) { st.jars = +b.dataset.bbTo; upd(); } });
    $("[data-bb-addall]", root).addEventListener("click", function () { addItems(lines, { open: true }); });
    upd();
  }

  /* quiz */
  var QZ = {
    q1: { q: "Who are you shopping for?", o: [["salon", "My salon or treatment room", "I do brow laminations"], ["me", "Myself", "I've just had (or booked) a lamination"], ["gift", "A gift", "For a friend with laminated brows"]] },
    salon: [{ q: "How many brow laminations do you do a week?", o: [["lo", "Up to 5", "Just getting started"], ["mid", "5 to 15", "A steady column"], ["hi", "15 or more", "Busy studio or team"]] },
      { q: "Do you sell aftercare at the desk?", o: [["yes", "Yes, already", "I retail products"], ["start", "I'd like to start", "Show me the easy way"], ["no", "Not for now", "Just the in-chair step"]] }],
    me: [{ q: "How often do you get your brows laminated?", o: [["first", "It's my first time", "Want to keep it perfect"], ["regular", "Every 6 to 8 weeks", "It's part of my routine"]] },
      { q: "Will you share it?", o: [["solo", "Just for me", "One tube, ≈ 3 months"], ["share", "With a friend or partner", "Two wands, one saving"]] }],
    gift: [{ q: "What's your budget?", o: [["20", "Around £20", "A thoughtful extra"], ["40", "Around £40", "Something to share"]] },
      { q: "Have they had a lamination yet?", o: [["y", "Yes, recently", "Perfect timing"], ["n", "Not yet, it's booked", "Ready for day one"]] }]
  };
  function quizResult(a) {
    if (a[0] === "salon") {
      var jp = { lo: "jar2", mid: "jar4", hi: "jar8" }[a[1]];
      if (a[2] === "start") { var extra = { lo: null, mid: "jar2", hi: "jar4" }[a[1]]; return { items: [["kit", 1]].concat(extra ? [[extra, 1]] : []), title: "Salon Retail Starter Kit" + (extra ? " + " + CAT[extra].short : ""), art: "kit", why: ["2 Browplex jars, 12 wands and a counter display in one box", "£120 retail margin built in at £22 RRP", extra ? "Extra " + CAT[extra].short + " covers your weekly volume" : "Covers ≈ 100 treatments to start"] }; }
      if (a[2] === "yes") return { items: [[jp, 1], ["wand6", 1]], title: CAT[jp].short + " + 6 wholesale wands", art: jp, why: [CAT[jp].jars * PER_JAR + " treatments at " + money(+(CAT[jp].price / (CAT[jp].jars * PER_JAR)).toFixed(2)) + " per client", "Wands at £12, sell at £22: £60 margin per 6-pack", "Ships free, dispatched within 24h"] };
      return { items: [[jp, 1]], title: "Browplex " + CAT[jp].short, art: jp, why: [CAT[jp].jars * PER_JAR + " treatments at " + money(+(CAT[jp].price / (CAT[jp].jars * PER_JAR)).toFixed(2)) + " per client", "60 seconds, no rinse, won't drop the set", "Add wands any time to start retailing"] };
    }
    if (a[0] === "me") {
      var two = a[2] === "share" || a[1] === "regular";
      return { items: [[two ? "wand2" : "wand1", 1]], title: two ? "Brow Repair · 2 for £38" : "ARC. Brow Repair Conditioner", art: two ? "wand2" : "wand1", why: ["Use daily from 24h after your lamination", two ? (a[2] === "share" ? "One for you, one to share · save £6" : "Two tubes ≈ 6 months · save £6") : "One tube ≈ 3 months of daily use", "Keeps hairs soft, glossy and flexible until you rebook"] };
    }
    var g2 = a[1] === "40";
    return { items: [[g2 ? "wand2" : "wand1", 1]], title: g2 ? "Brow-bestie duo · 2 for £38" : "ARC. Brow Repair Conditioner", art: g2 ? "wand2" : "wand1", why: [a[2] === "n" ? "Ready for day one after their lamination" : "Perfect timing: start any day after 24h", g2 ? "One for them, one for you" : "Fits in any make-up bag", "Free UK shipping on orders over £75"] };
  }
  function initQuiz() {
    var root = $("[data-quiz]"); if (!root) return;
    var stage = $("[data-qz-stage]", root), stepEl = $("[data-qz-step]", root), prog = $("[data-qz-prog]", root), ans = [];
    function anim() { if (!reduce && stage.animate) stage.animate([{ opacity: 0, transform: "translateX(24px)" }, { opacity: 1, transform: "none" }], { duration: 500, easing: "cubic-bezier(.22,1,.36,1)" }); }
    function show() {
      var i = ans.length;
      if (i >= 3) return result();
      var Q = i === 0 ? QZ.q1 : QZ[ans[0]][i - 1];
      stepEl.textContent = "Question " + (i + 1) + " of 3"; prog.style.width = ((i + 1) / 3 * 100) + "%";
      stage.innerHTML = '<h3 class="qz__q">' + Q.q + '</h3><div class="qz__opts">' + Q.o.map(function (o, k) { return '<button type="button" class="qz__o" data-qa="' + o[0] + '"><span class="mono">' + "ABC"[k] + "</span><span><b>" + o[1] + "</b><small>" + o[2] + '</small></span><i aria-hidden="true">→</i></button>'; }).join("") + "</div>" + (i ? '<button type="button" class="qz__back" data-qback>← Back</button>' : "");
      anim();
    }
    function result() {
      var R = quizResult(ans), tot = cost(R.items), cmp = R.items.reduce(function (s, x) { return s + CAT[x[0]].cmp * x[1]; }, 0);
      stepEl.textContent = "Your match"; prog.style.width = "100%";
      stage.innerHTML = '<div class="qz__res"><div class="qz__res-art">' + art(R.art) + '</div><div><span class="tag mono">Recommended for you</span><h3>' + R.title + '</h3><div class="prd__p"><b>' + money(tot) + "</b>" + (cmp > tot ? "<s>" + money(cmp) + "</s>" : "") + "</div></div></div>" +
        '<ul class="qz__why">' + R.why.map(function (w) { return "<li>" + w + "</li>"; }).join("") + "</ul>" +
        '<div class="qz__acts"><button class="btn btn--lime" type="button" data-qadd><span class="btn__t">Add to bag — ' + money(tot) + '</span><span class="btn__i" aria-hidden="true">+</span></button><button class="btn btn--line" type="button" data-qreset><span class="btn__t">Start again</span></button></div>';
      $("[data-qadd]", stage).addEventListener("click", function () { addItems(R.items, { open: true }); });
      anim();
    }
    stage.addEventListener("click", function (e) {
      var o = e.target.closest("[data-qa]"); if (o) { ans.push(o.dataset.qa); show(); return; }
      if (e.target.closest("[data-qback]")) { ans.pop(); show(); return; }
      if (e.target.closest("[data-qreset]")) { ans = []; show(); }
    });
    show();
  }

  /* =================================================================
     STARTER KIT
  ================================================================= */
  function initKit() {
    var page = $(".kitpdp"); if (!page) return;
    var views = $$(".gal__view", page), thumbs = $$("[data-kthumb]", page), gi = 0;
    function show(i) {
      gi = (i + views.length) % views.length;
      views.forEach(function (v, k) { v.classList.toggle("is-on", k === gi); });
      thumbs.forEach(function (t, k) { t.classList.toggle("is-on", k === gi); t.setAttribute("aria-selected", k === gi ? "true" : "false"); });
    }
    thumbs.forEach(function (t) { t.addEventListener("click", function () { show(+t.dataset.kthumb); }); });
    $$("[data-kgal]", page).forEach(function (b) { b.addEventListener("click", function () { show(gi + +b.dataset.kgal); }); });
    var qty = 1, price = CAT.kit.price;
    function upd() {
      $$("[data-kqty]").forEach(function (o) { o.textContent = qty; });
      $$("[data-kprice]").forEach(function (o) { o.textContent = money(price * qty); });
      $$("[data-kwas]").forEach(function (o) { o.textContent = money(251 * qty); });
      $$("[data-kadd]").forEach(function (b) {
        b.dataset.qty = qty; var t = $(".btn__t", b); if (!t) return;
        t.dataset.t = (b.closest(".satc") ? "Add — " : innerWidth < 560 ? "Add kit — " : "Add kit to bag — ") + money(price * qty);
        t.innerHTML = '<span class="roll"><span>' + t.dataset.t + '</span><span aria-hidden="true">' + t.dataset.t + "</span></span>";
      });
      var sub = read().reduce(function (s, l) { return s + CAT[l.id].price * l.qty; }, 0), tot = sub + price * qty;
      var h = $("[data-kship]"); if (h) h.innerHTML = tot >= FREE_SHIP ? "<b>This order ships free</b> · UK tracked delivery" : "Add <b>" + money(FREE_SHIP - tot) + "</b> more for free UK shipping";
      var bar = $("[data-kbar]"); if (bar) bar.style.width = Math.min(100, tot / FREE_SHIP * 100) + "%";
    }
    $$("[data-kq]").forEach(function (b) { b.addEventListener("click", function () { qty = Math.max(1, Math.min(10, qty + +b.dataset.kq)); upd(); }); });
    onCart(upd); upd();
    var e = eta(); $$("[data-keta]").forEach(function (x) { x.textContent = e.text; });
    var satc = $("#satc"), main = $("[data-main-atc]");
    if (satc && main && "IntersectionObserver" in window) new IntersectionObserver(function (en) {
      var on = !en[0].isIntersecting && en[0].boundingClientRect.top < 0;
      satc.classList.toggle("is-on", on); satc.setAttribute("aria-hidden", on ? "false" : "true"); $$(".btn", satc).forEach(function (b) { b.tabIndex = on ? 0 : -1; });
    }).observe(main);
    // ROI
    var w = $("#roiW"), l = $("#roiL"); if (!w) return;
    var bars = $("[data-roi-bars]"), N = 16;
    bars.innerHTML = new Array(N + 1).join("<i></i>") + '<span class="roi__line"><span>Kit paid back</span></span>';
    function fill(x) { x.style.setProperty("--v", ((x.value - x.min) / (x.max - x.min) * 100) + "%"); }
    function roi() {
      fill(w); fill(l);
      var ws = +w.value, lw = +l.value;
      $("#roiWo").textContent = ws; $("#roiLo").textContent = lw;
      var weekly = ws * RRP, pay = ws ? Math.ceil(price / weekly) : 0;
      $("#roiPay").textContent = ws ? pay + (pay === 1 ? " week" : " weeks") : "—";
      $("#roiMonth").textContent = money(Math.round(ws * 4.33 * (RRP - WHOLESALE)));
      $("#roiSell").textContent = ws ? Math.ceil(12 / ws) + " wk" : "—";
      $("#roiJar").textContent = lw ? Math.max(1, Math.round(100 / lw)) + " wk" : "—";
      $("#roiYear").textContent = money(Math.round(ws * 52 * (RRP - WHOLESALE)));
      var max = Math.max(price * 1.25, weekly * N), line = $(".roi__line", bars);
      $$("i", bars).forEach(function (b, k) { var v = weekly * (k + 1); b.style.height = Math.max(2, v / max * 100) + "%"; b.classList.toggle("is-paid", v >= price); });
      line.style.bottom = (price / max * 100) + "%";
      var rec = $("#roiRec"); if (rec) rec.textContent = ws >= 8 ? "At this pace, add a Wholesale 6-pack to restock wands every " + Math.max(1, Math.round(6 / ws * 7)) + " days." : ws ? "Your 12 wands sell through in about " + Math.ceil(12 / ws) + " weeks; reorder at £12 each." : "Even without retail, the 2 jars cover ≈ 100 treatments.";
    }
    [w, l].forEach(function (x) { x.addEventListener("input", roi); });
    roi();
    reveal(".irow, .gcard, .dsteps li");
  }

  /* =================================================================
     CART PAGE
  ================================================================= */
  function initCartPage() {
    var root = $("[data-cpage]"); if (!root) return;
    var DKEY = "arc_v4_disc", NKEY = "arc_v4_note";
    var disc = null; try { disc = sessionStorage.getItem(DKEY); } catch (e) {}
    var linesEl = $("[data-c-lines]", root), sumEl = $("[data-c-sum]", root), fullEl = $("[data-c-full]", root), emptyEl = $("[data-c-empty]", root), xsEl = $("[data-c-xs]");
    var note = $("[data-c-note]", root);
    try { if (note) note.value = sessionStorage.getItem(NKEY) || ""; } catch (e) {}
    note && note.addEventListener("input", function () { try { sessionStorage.setItem(NKEY, note.value); } catch (e) {} });
    var E = eta(); $$("[data-c-eta]").forEach(function (x) { x.textContent = E.text; });
    $$("[data-c-dispatch]").forEach(function (x) { x.textContent = E.dispatch === "today" ? "Order before 2pm, dispatched today" : "Dispatched " + E.dispatch; });

    function totals(c) {
      var sub = 0, cmp = 0, count = 0, jars = 0;
      c.forEach(function (l) { var p = CAT[l.id]; sub += p.price * l.qty; cmp += p.cmp * l.qty; count += l.qty; if (p.jars) jars += p.jars * l.qty; });
      return { sub: sub, cmp: cmp, save: cmp - sub, count: count, jars: jars };
    }
    function upgrade(c) {
      var T = totals(c), jl = c.filter(function (l) { return CAT[l.id].line === "jar"; });
      if (T.jars) {
        var spend = jl.reduce(function (s, l) { return s + CAT[l.id].price * l.qty; }, 0);
        var only = jl.length === 1 && jl[0].qty === 1 ? jl[0].id : null, target = null;
        if (T.jars <= 4 && only !== "jar4") target = "jar4";
        else if (T.jars <= 8 && only !== "jar8") target = "jar8";
        if (target) { var tp = CAT[target], diff = tp.price - spend; return { kind: "jar", target: target, tag: diff <= 0 ? "Same jars · pay less" : "Best per-jar price", title: "Upgrade to " + tp.short + ", save " + money(tp.cmp - tp.price), sub: tp.jars + " jars · " + money(tp.price / tp.jars) + " each" + (tp.price >= FREE_SHIP ? " · ships free" : ""), btn: diff <= 0 ? "Switch · save " + money(-diff) : "Upgrade +" + money(diff), art: tp.art }; }
      }
      var w1 = c.filter(function (l) { return l.id === "wand1"; })[0];
      if (w1) {
        if (w1.qty === 1) return { kind: "wand", tag: "Most clients take two", title: "Make it 2 for £38, save £6", sub: "One for now, one for next month (or a friend)", btn: "Upgrade +" + money(CAT.wand2.price - CAT.wand1.price), art: "wand2" };
        var pairs = Math.floor(w1.qty / 2);
        return { kind: "wand", tag: "Same wands · pay less", title: "Switch to the 2 for £38 deal", sub: "Same " + w1.qty + " wands · " + pairs + " × 2-for pack" + (w1.qty % 2 ? " + 1 single" : ""), btn: "Switch · save " + money(pairs * 6), art: "wand2" };
      }
      return null;
    }
    function doUpgrade(u) {
      var c = read();
      if (u.kind === "jar") { c = c.filter(function (l) { return CAT[l.id].line !== "jar"; }); c.push({ id: u.target, qty: 1 }); write(c); toast("Upgraded to " + CAT[u.target].short); }
      else {
        var w1 = c.filter(function (l) { return l.id === "wand1"; })[0]; if (!w1) return;
        var q = w1.qty, pairs = q === 1 ? 1 : Math.floor(q / 2);
        c = c.filter(function (l) { return l.id !== "wand1"; }); if (q > 1 && q % 2) c.push({ id: "wand1", qty: 1 });
        var w2 = c.filter(function (l) { return l.id === "wand2"; })[0]; if (w2) w2.qty += pairs; else c.push({ id: "wand2", qty: pairs });
        write(c); toast("Switched to the 2 for £38 deal");
      }
      bump();
    }
    function xsList(c) {
      var has = function (id) { return c.some(function (l) { return l.id === id; }); };
      var jar = c.some(function (l) { return CAT[l.id].line === "jar"; }), list;
      if (!c.length) list = ["jar4", "wand2", "kit", "jar1", "wand1", "wand6"];
      else if (jar || has("wand6") || has("kit")) list = ["wand6", "kit", "cards", "spoolie", "jar4", "wand2"];
      else list = ["wand2", "wand1", "jar1", "spoolie", "cards", "kit"];
      return list.filter(function (id) { return !has(id); });
    }
    var XSUB = { jar1: "20 g · in-chair step", jar4: "4 × 20 g · £27 / jar", wand1: "8 ml · daily home care", wand2: "2 × 8 ml · save £6", wand6: "6 × 8 ml · £60 margin", kit: "2 jars + 12 wands + display", cards: "50 cards · rebook prompts", spoolie: "50 disposable spoolies" };
    var XTAG = { jar4: "Most popular", wand2: "Save £6", kit: "Best for salons", wand6: "Trade" };
    var last = "";
    function render(c) {
      var T = totals(c);
      $$("[data-c-count]").forEach(function (x) { x.textContent = T.count ? "(" + T.count + ")" : ""; });
      fullEl.hidden = !c.length; emptyEl.hidden = !!c.length;
      // free shipping
      var left = FREE_SHIP - T.sub, sh = $("[data-c-ship]", root);
      sh.closest(".cship").classList.toggle("is-free", T.sub >= FREE_SHIP);
      sh.innerHTML = left > 0 ? "You're <b>" + money(left) + "</b> away from free UK shipping" : "<b>Free UK shipping unlocked.</b> Dispatched within 24h.";
      $("[data-c-bar]", root).style.width = Math.min(100, T.sub / FREE_SHIP * 100) + "%";
      linesEl.innerHTML = c.map(function (l) {
        var p = CAT[l.id], tot = p.price * l.qty, cmp = p.cmp * l.qty;
        var per = p.jars ? money(p.price / p.jars) + " / jar" : p.wands ? money(p.price / p.wands) + " / wand" : l.qty > 1 ? money(p.price) + " each" : "";
        return '<div class="cline" data-cl="' + l.id + '"><a class="cline__art" href="' + p.url + '" aria-label="' + p.name + '">' + art(p.art) + '</a>' +
          '<div class="cline__n"><a href="' + p.url + '"><b>' + p.name + '</b></a><span class="mono">' + p.variant + "</span>" +
          (p.rrp ? '<span class="tag mono">RRP value ' + money(p.rrp * l.qty) + " · margin " + money((p.rrp - (l.id === "kit" ? 144 : p.price)) * l.qty) + "</span>" : "") + (p.concept ? '<em class="ph">concept</em>' : "") +
          '<button type="button" class="cline__rm" data-cr="' + l.id + '">Remove</button></div>' +
          '<div class="stp"><button type="button" data-cd="' + l.id + '" aria-label="Decrease ' + p.short + '">−</button><output>' + l.qty + '</output><button type="button" data-ci="' + l.id + '" aria-label="Increase ' + p.short + '">+</button></div>' +
          '<div class="cline__r"><b>' + money(tot) + "</b>" + (cmp > tot ? "<s>" + money(cmp) + "</s>" : "") + (per ? '<span class="mono">' + per + "</span>" : "") + "</div></div>";
      }).join("");
      var u = upgrade(c), ue = $("[data-c-upg]", root);
      ue.innerHTML = u ? '<div class="cupg"><div class="cupg__art">' + art(u.art) + '</div><div class="cupg__t"><span class="mono">' + u.tag + "</span><b>" + u.title + "</b><span>" + u.sub + '</span></div><button class="btn btn--lime btn--sm" type="button" data-c-upgrade><span class="btn__t">' + u.btn + "</span></button></div>" : "";
      ue._u = u;
      // summary
      var ship = T.sub >= FREE_SHIP || !T.sub ? 0 : SHIP_FEE, dv = disc ? Math.round(T.sub * 0.1 * 100) / 100 : 0, total = Math.max(0, T.sub - dv + ship);
      sumEl.innerHTML = '<div class="csum__row"><span>Subtotal (' + T.count + " item" + (T.count === 1 ? "" : "s") + ")</span><span>" + money(T.cmp) + "</span></div>" +
        (T.save > 0 ? '<div class="csum__row csum__row--save"><span>Pack savings</span><span>−' + money(T.save) + "</span></div>" : "") +
        (dv ? '<div class="csum__row csum__row--disc"><span>' + disc + ' · 10% trade</span><span>−' + money(dv) + "</span></div>" : "") +
        '<div class="csum__row"><span>Shipping</span><span>' + (ship ? money(SHIP_FEE) : "Free") + "</span></div>" +
        '<div class="csum__row csum__row--tot"><span>Total<small>Incl. VAT · GBP</small></span><span>' + money(total) + "</span></div>";
      var cb = $("[data-c-checkout] .btn__t", root);
      if (cb) { cb.dataset.t = "Secure checkout · " + money(total); cb.innerHTML = '<span class="roll"><span>' + cb.dataset.t + '</span><span aria-hidden="true">' + cb.dataset.t + "</span></span>"; }
      // cross-sell rail (only rebuild if the list changed)
      var xl = xsList(c), sig = xl.join(",");
      if (xsEl && sig !== last) {
        last = sig;
        $("[data-c-xs-t]").textContent = !c.length ? "Bestsellers to start with" : c.some(function (l) { return CAT[l.id].line === "jar" || CAT[l.id].line === "trade"; }) ? "Salons also add" : "Complete the routine";
        $("[data-c-xs-track]").innerHTML = xl.map(function (id) {
          var p = CAT[id];
          return '<article class="xc"><a class="xc__art" href="' + p.url + '" aria-label="' + p.name + '">' + (XTAG[id] ? '<span class="tag mono' + (id === "wand6" ? " tag--ink" : "") + '">' + XTAG[id] + "</span>" : "") + art(p.art) + '</a><div class="xc__b"><b>' + (p.line === "jar" ? "Browplex " + p.short : p.line === "wand" ? "Brow Repair " + p.short : id === "wand6" ? "Wholesale wands · 6-pack" : p.name) + '</b><span class="mono">' + XSUB[id] + "</span>" + (p.concept ? '<em class="ph">concept</em>' : "") +
            '<div class="xc__p"><b>' + money(p.price) + '</b><button class="xc__add" type="button" data-cadd="' + id + '" aria-label="Add ' + p.short + " " + money(p.price) + '">+ Add</button></div></div></article>';
        }).join("");
      }
      refresh();
    }
    function setQty(id, q) { var c = read(); c.forEach(function (l) { if (l.id === id) l.qty = Math.max(0, Math.min(99, q)); }); write(c); }
    function remove(id, row) {
      var c = read(), idx = -1; c.forEach(function (l, i) { if (l.id === id) idx = i; }); if (idx < 0) return;
      var removed = c[idx];
      var go = function () {
        setQty(id, 0);
        toast(CAT[id].short + " removed", function () { var n = read(); if (!n.some(function (l) { return l.id === id; })) { n.splice(Math.min(idx, n.length), 0, removed); write(n); } });
      };
      if (row && !reduce) { row.classList.add("is-leaving"); setTimeout(go, 320); } else go();
    }
    root.addEventListener("click", function (e) {
      var t = e.target.closest("button"); if (!t) return;
      if (t.dataset.ci) { var l = read().filter(function (x) { return x.id === t.dataset.ci; })[0]; if (l) setQty(l.id, l.qty + 1); bump(); return; }
      if (t.dataset.cd) { var l2 = read().filter(function (x) { return x.id === t.dataset.cd; })[0]; if (!l2) return; if (l2.qty <= 1) remove(l2.id, t.closest(".cline")); else setQty(l2.id, l2.qty - 1); return; }
      if (t.dataset.cr) { remove(t.dataset.cr, t.closest(".cline")); return; }
      if (t.hasAttribute("data-c-upgrade")) { var u = $("[data-c-upg]", root)._u; if (u) doUpgrade(u); return; }
      if (t.hasAttribute("data-c-checkout")) { toast("Demo store: checkout would open Shopify here"); return; }
    });
    doc.addEventListener("click", function (e) {
      var a = e.target.closest("[data-cadd]"); if (!a) return;
      addItems([[a.dataset.cadd, 1]], { msg: CAT[a.dataset.cadd].short + " added to your bag" });
      a.classList.add("is-done"); a.textContent = "✓ Added";
    });
    var xsNav = $$("[data-xs]");
    xsNav.forEach(function (b) { b.addEventListener("click", function () { var tr = $("[data-c-xs-track]"); tr.scrollBy({ left: +b.dataset.xs * tr.clientWidth * .8, behavior: reduce ? "auto" : "smooth" }); }); });
    // discount
    var df = $("[data-c-disc]", root), din = $("input", df), dmsg = $("[data-c-dmsg]", root);
    function dShow() { if (disc) { dmsg.className = "disc__msg is-ok"; dmsg.innerHTML = "<b>" + disc + "</b> applied · 10% off <button type=\"button\" class=\"ulink\" data-c-drm>Remove</button>"; din.value = disc; } }
    df.addEventListener("submit", function (e) {
      e.preventDefault(); var v = din.value.trim().toUpperCase();
      if (v === "ARCTRADE10") { disc = v; try { sessionStorage.setItem(DKEY, v); } catch (er) {} dShow(); render(read()); toast("Trade code applied · 10% off"); }
      else { disc = null; try { sessionStorage.removeItem(DKEY); } catch (er) {} dmsg.className = "disc__msg is-err"; dmsg.textContent = v ? "That code isn't valid. Try ARCTRADE10 (demo)." : "Enter a code first."; render(read()); }
    });
    root.addEventListener("click", function (e) { if (e.target.closest("[data-c-drm]")) { disc = null; try { sessionStorage.removeItem(DKEY); } catch (er) {} din.value = ""; dmsg.className = "disc__msg"; dmsg.textContent = ""; render(read()); } });
    dShow();
    onCart(render); render(read());
    reveal(".cperks li");
  }

  /* =================================================================
     ACCOUNT
  ================================================================= */
  function initAccount() {
    var auth = $("[data-auth]"), dash = $("[data-dash]"); if (!auth || !dash) return;
    var tabs = $$(".atabs [role=tab]"), panes = $$(".apane"), tl = $(".atabs");
    function tab(i) {
      tabs.forEach(function (t, k) { t.setAttribute("aria-selected", k === i ? "true" : "false"); t.tabIndex = k === i ? 0 : -1; });
      panes.forEach(function (p, k) { p.hidden = k !== i; });
      tl.dataset.on = i;
      if (!reduce && panes[i].animate) panes[i].animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: 500, easing: "cubic-bezier(.22,1,.36,1)" });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { tab(i); });
      t.addEventListener("keydown", function (e) { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { var n = (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length; tab(n); tabs[n].focus(); } });
    });
    $$("[data-goto-tab]").forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); tab(+a.dataset.gotoTab); }); });
    // account type
    var types = $$('input[name="atype"]'), tradeBox = $("[data-atrade]"), ben = $$("[data-ben]");
    function setType(v) {
      tradeBox.hidden = v !== "trade";
      $$("input, select", tradeBox).forEach(function (i) { if (i.dataset.req) i.required = v === "trade"; });
      ben.forEach(function (b) { b.hidden = b.dataset.ben !== v; });
      var sub = $("[data-create-btn] .btn__t"); if (sub) { sub.dataset.t = v === "trade" ? "Apply for a trade account" : "Create my account"; sub.innerHTML = '<span class="roll"><span>' + sub.dataset.t + '</span><span aria-hidden="true">' + sub.dataset.t + "</span></span>"; }
      var img = $(".aben__img img"); if (img) img.src = img.dataset[v];
      refresh();
    }
    types.forEach(function (r) { r.addEventListener("change", function () { setType(r.value); }); });
    if (/[?&]type=trade/.test(location.search)) { var tr = types.filter(function (r) { return r.value === "trade"; })[0]; if (tr) { tr.checked = true; tab(1); } }
    setType((types.filter(function (r) { return r.checked; })[0] || {}).value || "client");
    // password reveal
    $$("[data-pw]").forEach(function (b) { b.addEventListener("click", function () { var i = b.previousElementSibling, on = i.type === "password"; i.type = on ? "text" : "password"; b.textContent = on ? "Hide" : "Show"; b.setAttribute("aria-pressed", on ? "true" : "false"); }); });
    // upload placeholder
    $$(".upl").forEach(function (u) {
      var i = $("input", u), lab = $("[data-upl-name]", u);
      i.addEventListener("change", function () { var f = i.files && i.files[0]; u.classList.toggle("is-set", !!f); lab.textContent = f ? f.name + " · ready (demo, not uploaded)" : "PDF, JPG or PNG · max 10 MB"; });
      ["dragenter", "dragover"].forEach(function (ev) { u.addEventListener(ev, function () { u.classList.add("is-drag"); }); });
      ["dragleave", "drop"].forEach(function (ev) { u.addEventListener(ev, function () { u.classList.remove("is-drag"); }); });
    });
    function validate(f) {
      var ok = true;
      $$("input[required], select[required]", f).forEach(function (i) {
        if (i.offsetParent === null && i.type !== "checkbox") return;
        var v = i.type === "checkbox" ? i.checked : i.value.trim() && (i.type !== "email" || /.+@.+\..+/.test(i.value)) && (i.type !== "password" || i.value.length >= 6);
        var fl = i.closest(".afld") || i.closest(".achk"); if (fl) fl.classList.toggle("is-err", !v); if (!v) ok = false;
      });
      return ok;
    }
    $$("[data-afrm]").forEach(function (f) {
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!validate(f)) { toast("Please complete the highlighted fields"); return; }
        var kind = f.dataset.afrm;
        if (kind === "create") {
          var tv = (types.filter(function (r) { return r.checked; })[0] || {}).value;
          if (tv === "trade") { try { localStorage.setItem(TRADE_KEY, "1"); } catch (er) {} }
          toast(tv === "trade" ? "Trade application sent · approved within 24h (demo)" : "Account created (demo)");
        } else if (kind === "reset") { $(".aok", f).hidden = false; return; }
        else toast("Signed in (demo)");
        setTimeout(function () { showDash(true); }, 250);
      });
    });
    // dashboard
    function showDash(on) {
      auth.hidden = on; dash.hidden = !on;
      var u = new URL(location.href); if (on) u.searchParams.set("demo", "1"); else u.searchParams.delete("demo");
      try { history.replaceState(null, "", u.pathname + u.search + u.hash); } catch (e) {}
      if (on) {
        var b = $("[data-tier-bar]"); if (b) { b.style.width = "0"; setTimeout(function () { b.style.width = b.dataset.w; }, 200); }
        if (!reduce) $$(".dcard, .dnav", dash).forEach(function (c, i) { if (c.animate) c.animate([{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }], { duration: 700, delay: i * 70, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" }); });
      }
      window.scrollTo(0, 0); refresh();
    }
    $$("[data-demo]").forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); showDash(true); }); });
    $$("[data-signout]").forEach(function (a) { a.addEventListener("click", function () { showDash(false); toast("Signed out (demo)"); }); });
    $$("[data-reorder]").forEach(function (b) {
      b.addEventListener("click", function () { var list = JSON.parse(b.dataset.reorder); addItems(list, { open: true }); });
    });
    $$(".freq button").forEach(function (b) {
      b.addEventListener("click", function () {
        $$(".freq button").forEach(function (x) { x.classList.toggle("is-on", x === b); x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        var d = new Date(); d.setDate(d.getDate() + +b.dataset.days);
        $("[data-next]").textContent = d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
        toast("Auto-restock set to every " + b.textContent.toLowerCase() + " (demo)");
      });
    });
    var nb = $(".freq button.is-on"); if (nb) { var d0 = new Date(); d0.setDate(d0.getDate() + +nb.dataset.days); $("[data-next]").textContent = d0.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }); }
    var swi = $("[data-restock-sw]");
    swi && swi.addEventListener("change", function () { $(".restock").classList.toggle("is-off", !swi.checked); toast(swi.checked ? "Auto-restock on (demo)" : "Auto-restock paused (demo)"); });
    $$("[data-dl]").forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); toast("Demo: " + a.dataset.dl + " would download here"); }); });
    $$("[data-addr-add]").forEach(function (a) { a.addEventListener("click", function () { toast("Demo: address form would open here"); }); });
    // dashboard section nav highlight
    var dl = $$(".dnav a[href^='#']");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) dl.forEach(function (a) { a.classList.toggle("is-on", a.getAttribute("href") === "#" + e.target.id); }); }); }, { rootMargin: "-40% 0px -55% 0px" });
      dl.forEach(function (a) { var t = $(a.getAttribute("href")); if (t) io.observe(t); });
    }
    if (/[?&]demo=1/.test(location.search)) showDash(true);
    reveal(".apanel, .aben");
  }

  initShop(); initKit(); initCartPage(); initAccount();
})();
