/* ARC. Brow Science V4 · Group B pages (trade, stockists, about, science, how-to-use).
   Runs after ../script.js (cart, header, Lenis, GSAP set-up live there). */
(function () {
  "use strict";
  var doc = document, body = doc.body;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var G = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  // currency follows the shared CUR constant (rendered by script.js into the bag's shipping meter)
  var CUR = (function () { var s = $(".sbar__m span"); return s ? s.textContent.replace(/0$/, "") : "£"; })();
  function money(n, dp) { var v = dp ? n.toFixed(2) : Math.round(n).toLocaleString("en-GB"); return CUR + v; }
  function setBtn(btn, text) {
    var t = $(".btn__t", btn); if (!t) return;
    t.dataset.t = text;
    t.innerHTML = '<span class="roll"><span>' + text + '</span><span aria-hidden="true">' + text + "</span></span>";
  }
  function scrollToEl(el) {
    if (!el) return;
    var r = el.getBoundingClientRect();
    if (r.top > 70 && r.top < innerHeight * .6) return;
    var y = r.top + window.scrollY - 90;
    var hasLenis = doc.documentElement.classList.contains("lenis");
    window.scrollTo({ top: y, behavior: reduce || hasLenis ? "auto" : "smooth" });
  }
  var TRADE_KEY = "arc_v4_trade";

  /* ---------- generic reveal ---------- */
  function initReveal() {
    var els = $$("[data-rv]");
    if (!els.length) return;
    if (!G || reduce) return;
    gsap.set(els, { opacity: 0, y: 50 });
    ScrollTrigger.batch(els, { start: "top 92%", once: true, onEnter: function (b) { gsap.to(b, { y: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: .08, overwrite: true }); } });
  }

  /* ==================================================================
     TRADE
  ================================================================== */
  var TIERS = {
    starter: { jar: 28.8, wand: 12, label: "Starter" },
    pro: { jar: 27.2, wand: 11, label: "Pro" },
    partner: { jar: 25.6, wand: 10, label: "Partner" }
  };
  function initTradeCalc() {
    var W = $("#tcW"); if (!W) return;
    var A = $("#tcA"), R = $("#tcR"), btn = $("#tcAdd");
    function fill(x) { x.style.setProperty("--v", ((x.value - x.min) / (x.max - x.min) * 100) + "%"); }
    function tier() { var c = $('input[name="ctier"]:checked'); return TIERS[c ? c.value : "pro"]; }
    function upd() {
      [W, A, R].forEach(fill);
      var t = tier(), wk = +W.value, att = +A.value / 100, rrp = +R.value;
      $("#tcWo").textContent = wk; $("#tcAo").textContent = Math.round(att * 100) + "%"; $("#tcRo").textContent = money(rrp);
      var perMonth = Math.round(wk * 4.33);
      var cpt = t.jar / 50, wm = Math.round(perMonth * att), margin = rrp - t.wand, profit = wm * margin;
      var jarCost = Math.ceil(perMonth / 50) * t.jar;
      $("#tcCpt").textContent = money(cpt, true);
      $("#tcM").textContent = money(margin);
      $("#tcWm").textContent = wm;
      $("#tcP").textContent = money(profit);
      $("#tcY").textContent = money(profit * 12);
      var mx = Math.max(jarCost, profit, 1);
      $("#tcBc").style.width = (jarCost / mx * 100) + "%"; $("#tcBp").style.width = (profit / mx * 100) + "%";
      $("#tcBcv").textContent = money(jarCost); $("#tcBpv").textContent = money(profit);
      var jars = Math.max(1, Math.ceil(perMonth / 50)), pack = jars <= 1 ? "Single jar" : jars === 2 ? "Duo" : jars <= 4 ? "Salon 4-pack" : "Salon 8-pack";
      if (jars > 8) pack = Math.ceil(jars / 8) + " × Salon 8-pack";
      var six = Math.ceil(wm / 6);
      $("#tcRec").textContent = pack + (six ? " + " + six + " × wholesale 6-pack" : "");
      $("#tcRecS").textContent = "Covers " + perMonth + " treatments" + (six ? " · " + six * 6 + " wands to sell" : "");
      var q = Math.max(1, six);
      btn.dataset.qty = q;
      setBtn(btn, "Add " + q + " × 6 wands — " + money(q * 72));
    }
    [W, A, R].forEach(function (x) { x.addEventListener("input", upd); });
    $$('input[name="ctier"]').forEach(function (x) { x.addEventListener("change", upd); });
    upd();
  }

  function initTradeForm() {
    var f = $("#tApply"); if (!f) return;
    var steps = $$(".tform__step", f), cur = 0;
    var next = $("[data-tf-next]", f), back = $("[data-tf-back]", f);
    var prog = $$(".tform__prog li", f), bar = $("[data-tf-bar]", f), count = $("[data-tf-count]", f);
    var LABELS = ["Continue to certification", "Continue to order volume", "Submit application"];
    var PC = /^([A-Z]{1,2}\d[A-Z\d]?)\s*(\d[A-Z]{2})$/i;

    function fieldOk(el) {
      if (el.type === "radio") return !!$('input[name="' + el.name + '"]:checked', f);
      if (el.type === "checkbox") return el.checked;
      var v = el.value.trim();
      if (!v) return false;
      if (el.type === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
      if (el.hasAttribute("data-pc")) return PC.test(v);
      return true;
    }
    function wrap(el) { return el.closest(".tf") || el.closest(".tchk"); }
    function validate(step, focus) {
      var ok = true, first = null, seen = {};
      $$("[required]", step).forEach(function (el) {
        if (el.type === "radio") { if (seen[el.name]) return; seen[el.name] = 1; }
        var good = fieldOk(el), w = wrap(el);
        if (w) { w.classList.toggle("is-err", !good); w.classList.toggle("is-ok", good && el.type !== "radio" && el.type !== "checkbox"); }
        el.setAttribute("aria-invalid", good ? "false" : "true");
        if (!good) { ok = false; if (!first) first = el; }
      });
      $$("[data-group]", step).forEach(function (g) {
        var any = $$("input:checked", g).length > 0;
        g.classList.toggle("is-err", !any);
        if (!any) { ok = false; if (!first) first = $("input", g); }
      });
      if (!ok && focus && first) { first.focus({ preventScroll: true }); scrollToEl(wrap(first) || first); }
      return ok;
    }
    function show(i) {
      cur = i;
      steps.forEach(function (s, k) { s.classList.toggle("is-on", k === i); });
      prog.forEach(function (p, k) { p.classList.toggle("is-on", k === i); p.classList.toggle("is-done", k < i); });
      bar.style.width = ((i + 1) / steps.length * 100) + "%";
      count.textContent = "Step " + (i + 1) + " of " + steps.length;
      back.hidden = i === 0;
      setBtn(next, LABELS[i]);
      if (G) ScrollTrigger.refresh();
    }
    // live re-validation once a field has errored
    f.addEventListener("input", function (e) {
      var w = wrap(e.target); if (!w || !w.classList.contains("is-err")) return;
      var good = fieldOk(e.target); w.classList.toggle("is-err", !good);
    });
    f.addEventListener("change", function (e) {
      var g = e.target.closest("[data-group]"); if (g && $$("input:checked", g).length) g.classList.remove("is-err");
      var w = wrap(e.target); if (w && w.classList.contains("is-err") && fieldOk(e.target)) w.classList.remove("is-err");
      if (e.target.type === "file") { var n = $("[data-fname]", f); n.textContent = e.target.files && e.target.files[0] ? e.target.files[0].name : "No file chosen · demo only"; }
    });
    var drop = $(".tf__drop", f);
    if (drop) {
      ["dragenter", "dragover"].forEach(function (ev) { drop.addEventListener(ev, function () { drop.classList.add("is-drag"); }); });
      ["dragleave", "drop"].forEach(function (ev) { drop.addEventListener(ev, function () { drop.classList.remove("is-drag"); }); });
    }
    // uppercase postcode on blur
    var pc = $("[data-pc]", f); if (pc) pc.addEventListener("blur", function () { var m = pc.value.trim().match(PC); if (m) pc.value = (m[1] + " " + m[2]).toUpperCase(); });

    back.addEventListener("click", function () { if (cur > 0) { show(cur - 1); scrollToEl(f); } });
    next.addEventListener("click", function () {
      if (!validate(steps[cur], true)) return;
      if (cur < steps.length - 1) { show(cur + 1); scrollToEl(f); return; }
      submit();
    });
    f.addEventListener("submit", function (e) { e.preventDefault(); next.click(); });
    f.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target.tagName === "INPUT" && e.target.type !== "checkbox" && e.target.type !== "radio") { e.preventDefault(); next.click(); } });

    function val(n) { var el = f.elements[n]; if (!el) return ""; if (el.length && !el.tagName) { var c = $('input[name="' + n + '"]:checked', f); return c ? c.value : ""; } return (el.value || "").trim(); }
    function submit() {
      try { localStorage.setItem(TRADE_KEY, "1"); } catch (e) {}
      $("[data-tf-name]", f).textContent = val("name").split(" ")[0] || "there";
      $("[data-tf-studio]", f).textContent = val("studio");
      $("[data-tf-email]", f).textContent = val("email");
      var wants = $$('input[name="want"]:checked', f).map(function (x) { return x.value; }).join(", ");
      var tsel = f.elements.tier; var tl = tsel.options[tsel.selectedIndex].text.split(" · ")[0];
      var rows = [["Salon", val("studio") + ", " + val("city")], ["Laminations / week", val("vol")], ["Expected tier", tl], ["Interested in", wants], ["Certificate", val("cert")], ["Postcode", val("postcode").toUpperCase()]];
      $("[data-tf-sum]", f).innerHTML = rows.map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + esc(r[1]) + "</dd></div>"; }).join("");
      f.classList.add("is-done");
      var ok = $("[data-tf-ok]", f); ok.hidden = false; ok.focus({ preventScroll: true });
      scrollToEl(f);
      if (G && !reduce) gsap.from($$(".tform__ok > *", f), { y: 24, opacity: 0, stagger: .06, duration: .9, ease: "expo.out" });
      var bar2 = $("#tbar"); if (bar2) bar2.classList.add("is-hidden");
      if (G) ScrollTrigger.refresh();
    }
    $$("[data-copy]", f).forEach(function (b) {
      b.addEventListener("click", function () {
        var t = b.dataset.copy;
        var done = function () { b.textContent = "Copied ✓"; setTimeout(function () { b.textContent = "Copy"; }, 1800); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, done); else done();
      });
    });
    // tier CTAs pre-fill the form
    $$("[data-tier]").forEach(function (a) {
      a.addEventListener("click", function () {
        var s = $("[data-tier-select]"); if (s) s.value = a.dataset.tier;
        var r = $('input[name="ctier"][value="' + a.dataset.tier + '"]'); if (r) { r.checked = true; r.dispatchEvent(new Event("change")); }
      });
    });
    show(0);
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function initTbar() {
    var bar = $("#tbar"), hero = $(".thero"), apply = $("#apply"), foot = $(".foot");
    if (!bar || !hero || !("IntersectionObserver" in window)) return;
    var past = false, inApply = false, inFoot = false;
    var upd = function () {
      var on = past && !inApply && !inFoot && !bar.classList.contains("is-hidden");
      bar.classList.toggle("is-on", on); bar.setAttribute("aria-hidden", on ? "false" : "true");
      $$("a", bar).forEach(function (a) { a.tabIndex = on ? 0 : -1; });
    };
    new IntersectionObserver(function (en) { past = !en[0].isIntersecting && en[0].boundingClientRect.top < 0; upd(); }).observe(hero);
    new IntersectionObserver(function (en) { inApply = en[0].isIntersecting; upd(); }, { threshold: .15 }).observe(apply);
    new IntersectionObserver(function (en) { inFoot = en[0].isIntersecting; upd(); }).observe(foot);
  }
  function initTradeMotion() {
    if (!$(".thero") || !G || reduce) return;
    gsap.from(".thero__photo", { clipPath: "inset(12% 12% 12% 12% round 40px)", scale: 1.04, duration: 1.6, ease: "expo.out" });
    gsap.from(".thero__kit", { y: 60, opacity: 0, duration: 1.2, ease: "expo.out", delay: .3 });
    gsap.from(".thero__chip", { y: 30, opacity: 0, duration: 1, ease: "expo.out", stagger: .12, delay: .5 });
    gsap.from(".thero__copy > *:not(h1)", { y: 30, opacity: 0, duration: 1, ease: "expo.out", stagger: .07, delay: .1 });
    gsap.to(".thero__ghost", { yPercent: 25, ease: "none", scrollTrigger: { trigger: ".thero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".thero__photo img", { yPercent: 8, scale: 1.08, ease: "none", scrollTrigger: { trigger: ".thero", start: "top top", end: "bottom top", scrub: true } });
    $$(".ladder li").forEach(function (l, i) { gsap.from(l, { scaleY: 0, duration: 1.2, ease: "expo.out", delay: i * .1, scrollTrigger: { trigger: ".ladder", start: "top 85%" } }); });
  }


  /* ==================================================================
     STOCKISTS (sample data, stylised SVG map, no external API)
  ================================================================== */
  var SALONS = [
    { n: "Brow Atelier", c: "London", a: "Marylebone High St, London W1U", pc: "W1U", lat: 51.52, lon: -0.15, lam: 1, ret: 1, feat: 1, h: "Open today · 9–7" },
    { n: "Studio Nº9", c: "London", a: "Redchurch St, Shoreditch E2", pc: "E2", lat: 51.524, lon: -0.075, lam: 1, ret: 0, h: "Open today · 10–8" },
    { n: "Shoreline Brows", c: "Brighton", a: "Gardner St, Brighton BN1", pc: "BN1", lat: 50.824, lon: -0.139, lam: 0, ret: 1, h: "Open today · 9–6" },
    { n: "Halo Brow Bar", c: "Bristol", a: "Park St, Bristol BS1", pc: "BS1", lat: 51.455, lon: -2.6, lam: 1, ret: 1, h: "Open today · 9–6" },
    { n: "Cwtch Brow Studio", c: "Cardiff", a: "Wellfield Rd, Cardiff CF24", pc: "CF24", lat: 51.495, lon: -3.165, lam: 1, ret: 1, feat: 1, h: "Open today · 9–7" },
    { n: "Brow Theory", c: "Birmingham", a: "Colmore Row, Birmingham B3", pc: "B3", lat: 52.481, lon: -1.9, lam: 1, ret: 1, h: "Open today · 9–8" },
    { n: "The Lash Lab", c: "Manchester", a: "King St, Manchester M2", pc: "M2", lat: 53.481, lon: -2.245, lam: 1, ret: 1, feat: 1, h: "Open today · 9–8" },
    { n: "Arch & Co.", c: "Leeds", a: "Briggate, Leeds LS1", pc: "LS1", lat: 53.798, lon: -1.542, lam: 0, ret: 1, h: "Open today · 10–6" },
    { n: "North Arch", c: "Newcastle", a: "Grey St, Newcastle NE1", pc: "NE1", lat: 54.972, lon: -1.612, lam: 1, ret: 0, h: "Closed today · opens Tue" },
    { n: "Ink & Arch", c: "Edinburgh", a: "Thistle St, Edinburgh EH2", pc: "EH2", lat: 55.954, lon: -3.199, lam: 1, ret: 0, h: "Open today · 9–6" },
    { n: "Brow House", c: "Glasgow", a: "West Nile St, Glasgow G1", pc: "G1", lat: 55.862, lon: -4.254, lam: 1, ret: 1, feat: 1, h: "Open today · 9–7" },
    { n: "Lagan Lash & Brow", c: "Belfast", a: "Lisburn Rd, Belfast BT9", pc: "BT9", lat: 54.58, lon: -5.95, lam: 1, ret: 1, h: "Open today · 10–6" }
  ];
  var PLACES = {
    london: [51.507, -0.128], brighton: [50.822, -0.137], bristol: [51.454, -2.588], bath: [51.381, -2.36], cardiff: [51.481, -3.179], swansea: [51.621, -3.944],
    birmingham: [52.486, -1.89], coventry: [52.407, -1.51], leicester: [52.637, -1.139], nottingham: [52.954, -1.158], oxford: [51.752, -1.258], cambridge: [52.205, 0.122],
    manchester: [53.48, -2.242], liverpool: [53.408, -2.991], leeds: [53.801, -1.549], sheffield: [53.381, -1.47], york: [53.96, -1.082], hull: [53.745, -0.336],
    newcastle: [54.978, -1.618], sunderland: [54.906, -1.381], edinburgh: [55.953, -3.188], glasgow: [55.864, -4.252], aberdeen: [57.149, -2.094], dundee: [56.462, -2.971],
    inverness: [57.478, -4.224], belfast: [54.597, -5.93], derry: [54.997, -7.309], southampton: [50.909, -1.404], portsmouth: [50.819, -1.088], plymouth: [50.375, -4.143],
    exeter: [50.718, -3.534], norwich: [52.63, 1.297], reading: [51.454, -0.978], milton: [52.04, -0.759], northampton: [52.24, -0.902], stoke: [53.003, -2.18], preston: [53.763, -2.703],
    bournemouth: [50.72, -1.88], canterbury: [51.28, 1.08], ipswich: [52.056, 1.148], lincoln: [53.234, -0.538], derby: [52.921, -1.476], wolverhampton: [52.587, -2.129], chester: [53.193, -2.893]
  };
  var AREAS = {
    E: "london", EC: "london", N: "london", NW: "london", SE: "london", SW: "london", W: "london", WC: "london", BR: "london", CR: "london", HA: "london", IG: "london", KT: "london", RM: "london", SM: "london", TW: "london", UB: "london", EN: "london",
    BN: "brighton", BS: "bristol", BA: "bath", CF: "cardiff", SA: "swansea", B: "birmingham", CV: "coventry", LE: "leicester", NG: "nottingham", OX: "oxford", CB: "cambridge",
    M: "manchester", L: "liverpool", LS: "leeds", S: "sheffield", YO: "york", HU: "hull", NE: "newcastle", SR: "sunderland", EH: "edinburgh", G: "glasgow", AB: "aberdeen", DD: "dundee",
    IV: "inverness", BT: "belfast", SO: "southampton", PO: "portsmouth", PL: "plymouth", EX: "exeter", NR: "norwich", RG: "reading", MK: "milton", NN: "northampton", ST: "stoke", PR: "preston",
    BH: "bournemouth", CT: "canterbury", IP: "ipswich", LN: "lincoln", DE: "derby", WV: "wolverhampton", CH: "chester", OL: "manchester", SK: "manchester", WA: "liverpool", BD: "leeds", HX: "leeds", WF: "leeds", DH: "newcastle", KY: "edinburgh", PA: "glasgow", ML: "glasgow", NP: "cardiff", GL: "bristol", TA: "bristol", WR: "birmingham", DY: "birmingham", WS: "birmingham"
  };
  function miles(a, b) {
    var R = 3958.8, r = Math.PI / 180, dLat = (b[0] - a[0]) * r, dLon = (b[1] - a[1]) * r;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function locate(q) {
    q = q.trim().toLowerCase().replace(/[^a-z0-9 ]/g, "");
    if (!q) return null;
    var cityKey = Object.keys(PLACES).filter(function (k) { return q === k || q.indexOf(k) === 0 || (k.indexOf(q) === 0 && q.length >= 3); })[0];
    if (cityKey) return { at: PLACES[cityKey], label: cityKey.charAt(0).toUpperCase() + cityKey.slice(1).replace("Milton", "Milton Keynes") };
    var m = q.toUpperCase().match(/^([A-Z]{1,2})\d/);
    if (m) { var area = AREAS[m[1]] || AREAS[m[1].charAt(0)]; if (area) return { at: PLACES[area], label: q.toUpperCase() }; }
    return null;
  }
  function initStockists() {
    var list = $("#stList"), svg = $(".ukmap__svg"); if (!list || !svg) return;
    var pinsG = $("[data-pins]", svg), tip = $("[data-st-tip]"), msg = $("[data-st-msg]"), mapBox = $(".ukmap");
    var L0 = +svg.dataset.lon0, A0 = +svg.dataset.lat0, K = +svg.dataset.k, C = +svg.dataset.c;
    var NS = "http://www.w3.org/2000/svg";
    var filter = "all", origin = null, sel = -1;
    function proj(lat, lon) { return [(lon - L0) * C * K, (A0 - lat) * K]; }
    SALONS.forEach(function (s, i) { s.i = i; s.xy = proj(s.lat, s.lon); });
    // pins
    SALONS.forEach(function (s) {
      var g = doc.createElementNS(NS, "g");
      g.setAttribute("class", "pin " + (s.feat ? "pin--feat" : s.lam ? "pin--lam" : "pin--ret"));
      g.setAttribute("transform", "translate(" + s.xy[0].toFixed(1) + " " + s.xy[1].toFixed(1) + ")");
      g.setAttribute("tabindex", "0"); g.setAttribute("role", "button"); g.setAttribute("aria-label", s.n + ", " + s.c);
      g.dataset.i = s.i;
      g.innerHTML = '<circle class="pin__halo" r="14"/><circle class="pin__c" r="' + (s.feat ? 7.5 : 6) + '"/>';
      pinsG.appendChild(g);
      s.pin = g;
    });
    var youDot = null;
    function counts() {
      $("[data-st-c=all]").textContent = SALONS.length;
      $("[data-st-c=lam]").textContent = SALONS.filter(function (s) { return s.lam; }).length;
      $("[data-st-c=ret]").textContent = SALONS.filter(function (s) { return s.ret; }).length;
    }
    function visible() {
      var v = SALONS.filter(function (s) { return filter === "all" || s[filter]; });
      if (origin) { v.forEach(function (s) { s.d = miles(origin, [s.lat, s.lon]); }); v.sort(function (a, b) { return a.d - b.d; }); }
      else v.sort(function (a, b) { return (b.feat || 0) - (a.feat || 0) || a.i - b.i; });
      return v;
    }
    function render() {
      var v = visible();
      $("[data-st-count]").textContent = v.length + (v.length === 1 ? " salon" : " salons") + (origin ? " · nearest first" : "");
      list.innerHTML = v.length ? v.map(function (s, k) {
        var dir = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(s.n + " " + s.a);
        return '<article class="stc' + (s.i === sel ? " is-on" : "") + '" data-i="' + s.i + '" tabindex="0" aria-label="' + esc(s.n) + ', ' + esc(s.c) + '">' +
          '<div class="stc__top mono"><span>' + String(k + 1).padStart(2, "0") + " · " + s.c + "</span>" + (origin ? '<span class="stc__d">' + (s.d < 1 ? "&lt; 1" : Math.round(s.d)) + " mi</span>" : s.feat ? '<span class="stc__feat">Featured</span>' : "") + "</div>" +
          "<h3>" + esc(s.n) + '</h3><p class="stc__a">' + esc(s.a) + "</p>" +
          '<ul class="stc__tags">' + (s.lam ? '<li><i class="dot dot--lam"></i>Lamination with Browplex</li>' : "") + (s.ret ? '<li><i class="dot dot--ret"></i>Sells the home wand</li>' : "") + "</ul>" +
          '<div class="stc__act"><span class="mono"><i class="dotg"></i>' + s.h + '</span><a class="ulink" href="' + dir + '" target="_blank" rel="noopener">Directions ↗</a></div></article>';
      }).join("") : '<div class="stempty"><b>No salons match this filter.</b><br>Try “All”, or <a class="ulink" href="../retail/index.html">buy the wand online</a>.</div>';
      SALONS.forEach(function (s) { var on = v.indexOf(s) > -1; s.pin.classList.toggle("is-off", !on); s.pin.classList.toggle("is-on", s.i === sel); });
      if (G) ScrollTrigger.refresh();
    }
    function showTip(s) {
      if (!s) { tip.hidden = true; return; }
      var r = svg.getBoundingClientRect(), b = mapBox.getBoundingClientRect(), vb = svg.viewBox.baseVal;
      var sc = Math.min(r.width / vb.width, r.height / vb.height), ox = r.left + (r.width - vb.width * sc) / 2 - b.left, oy = r.top + (r.height - vb.height * sc) / 2 - b.top;
      tip.innerHTML = "<b>" + esc(s.n) + "</b>" + s.c + (s.feat ? " · featured" : "");
      tip.style.left = (ox + s.xy[0] * sc) + "px"; tip.style.top = (oy + s.xy[1] * sc) + "px"; tip.hidden = false;
    }
    function select(i, fromMap) {
      sel = i; var s = SALONS[i];
      $$(".stc", list).forEach(function (c) { c.classList.toggle("is-on", +c.dataset.i === i); });
      SALONS.forEach(function (x) { x.pin.classList.toggle("is-on", x.i === i); });
      showTip(s);
      if (fromMap) { var card = $('.stc[data-i="' + i + '"]', list); if (card && card.offsetParent === null) { var mb = $(".stmore button"); if (mb) mb.click(); } if (card) { if (list.scrollHeight > list.clientHeight + 4) list.scrollTo({ top: card.offsetTop - list.offsetTop - 8, behavior: reduce ? "auto" : "smooth" }); else card.scrollIntoView({ block: "nearest" }); } }
    }
    list.addEventListener("click", function (e) { if (e.target.closest("a")) return; var c = e.target.closest(".stc"); if (c) select(+c.dataset.i, false); });
    list.addEventListener("keydown", function (e) { var c = e.target.closest(".stc"); if (c && (e.key === "Enter" || e.key === " ") && e.target === c) { e.preventDefault(); select(+c.dataset.i, false); } });
    list.addEventListener("mouseover", function (e) { var c = e.target.closest(".stc"); if (c) { SALONS[+c.dataset.i].pin.classList.add("is-on"); showTip(SALONS[+c.dataset.i]); } });
    list.addEventListener("mouseout", function (e) { var c = e.target.closest(".stc"); if (c && !c.contains(e.relatedTarget)) { var i = +c.dataset.i; if (i !== sel) SALONS[i].pin.classList.remove("is-on"); showTip(sel > -1 ? SALONS[sel] : null); } });
    pinsG.addEventListener("click", function (e) { var p = e.target.closest(".pin"); if (p) select(+p.dataset.i, true); });
    pinsG.addEventListener("keydown", function (e) { var p = e.target.closest(".pin"); if (p && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); select(+p.dataset.i, true); } });
    pinsG.addEventListener("mouseover", function (e) { var p = e.target.closest(".pin"); if (p) showTip(SALONS[+p.dataset.i]); });
    pinsG.addEventListener("mouseout", function (e) { var p = e.target.closest(".pin"); if (p && !p.contains(e.relatedTarget)) showTip(sel > -1 ? SALONS[sel] : null); });
    $$("[data-st-f]").forEach(function (b) {
      b.addEventListener("click", function () {
        filter = b.dataset.stF;
        $$("[data-st-f]").forEach(function (x) { var on = x === b; x.classList.toggle("is-on", on); x.setAttribute("aria-pressed", on ? "true" : "false"); });
        if (sel > -1 && !(filter === "all" || SALONS[sel][filter])) { sel = -1; showTip(null); }
        render();
      });
    });
    function setOrigin(at, label) {
      origin = at;
      if (!youDot) { youDot = doc.createElementNS(NS, "circle"); youDot.setAttribute("class", "ukmap__you"); youDot.setAttribute("r", "6"); pinsG.parentNode.insertBefore(youDot, pinsG); }
      var xy = proj(at[0], at[1]); youDot.setAttribute("cx", xy[0].toFixed(1)); youDot.setAttribute("cy", xy[1].toFixed(1));
      var v = visible(), near = v[0];
      msg.innerHTML = near ? "Nearest to <b>" + esc(label) + "</b>: " + esc(near.n) + ", " + Math.max(1, Math.round(near.d)) + " mi away." : "";
      sel = near ? near.i : -1;
      render(); if (near) { select(near.i, true); }
    }
    var form = $("#stSearch"), q = $("#stQ");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var val = q.value.trim();
      if (!val) { origin = null; msg.textContent = "Type a town, city or postcode to sort by distance."; if (youDot) { youDot.remove(); youDot = null; } render(); q.focus(); return; }
      var r = locate(val);
      if (!r) { msg.innerHTML = "We couldn't place <b>" + esc(val) + "</b>. Try a city (e.g. Leeds) or the start of a postcode (e.g. LS1)."; return; }
      setOrigin(r.at, r.label);
      if (innerWidth < 1025) scrollToEl($("#finder"));
    });
    $$("[data-st-try]").forEach(function (b) { b.addEventListener("click", function () { q.value = b.dataset.stTry; form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event("submit")); }); });
    $("[data-st-near]").addEventListener("click", function () {
      var fallback = function () { setOrigin(PLACES.london, "London (demo location)"); };
      if (!navigator.geolocation) return fallback();
      msg.textContent = "Finding you…";
      var done = false, t = setTimeout(function () { if (!done) { done = true; fallback(); } }, 4000);
      navigator.geolocation.getCurrentPosition(function (p) { if (done) return; done = true; clearTimeout(t); setOrigin([p.coords.latitude, p.coords.longitude], "your location"); }, function () { if (done) return; done = true; clearTimeout(t); fallback(); }, { timeout: 3500, maximumAge: 600000 });
    });
    window.addEventListener("resize", function () { if (sel > -1) showTip(SALONS[sel]); });
    var more = doc.createElement("div"); more.className = "stmore";
    more.innerHTML = '<button type="button" class="btn btn--line btn--sm"><span class="btn__t">Show all salons</span></button>';
    list.parentNode.insertBefore(more, list.nextSibling);
    list.classList.add("is-clip");
    $("button", more).addEventListener("click", function () { list.classList.remove("is-clip"); more.remove(); if (G) ScrollTrigger.refresh(); });
    counts(); render();
    if (G && !reduce) {
      gsap.from($$(".ukmap__dots circle", svg), { opacity: 0, duration: .6, stagger: { amount: 1.4, from: "random" }, scrollTrigger: { trigger: mapBox, start: "top 80%" } });
      gsap.from($$(".pin", svg), { scale: 0, transformOrigin: "50% 50%", duration: .8, ease: "back.out(2)", stagger: .06, delay: .6, scrollTrigger: { trigger: mapBox, start: "top 80%" } });
    }
  }


  /* ==================================================================
     ABOUT
  ================================================================== */
  function initAbout() {
    var mt = $("[data-ab-words]");
    if (mt) {
      mt.innerHTML = mt.textContent.trim().split(/\s+/).map(function (w) { return '<span class="wd">' + w + "</span>"; }).join(" ");
      var ws = $$(".wd", mt);
      if (G && !reduce) ScrollTrigger.create({ trigger: mt, start: "top 80%", end: "bottom 45%", scrub: true, onUpdate: function (s) { var n = s.progress * ws.length; ws.forEach(function (w, i) { w.style.opacity = clamp(.16 + (n - i) * .84, .16, 1); }); } });
    }
    var tl = $(".tl");
    if (tl) {
      var prog = doc.createElement("i"); prog.className = "tl__prog"; tl.appendChild(prog);
      if ("IntersectionObserver" in window) { var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -40% 0px" }); $$(".tl__i", tl).forEach(function (i) { io.observe(i); }); }
      else $$(".tl__i", tl).forEach(function (i) { i.classList.add("is-in"); });
      if (G && !reduce) gsap.fromTo(prog, { height: 0 }, { height: function () { return tl.offsetHeight - 20; }, ease: "none", scrollTrigger: { trigger: tl, start: "top 60%", end: "bottom 60%", scrub: true, invalidateOnRefresh: true } });
      else prog.style.height = "calc(100% - 20px)";
    }
    var arc = $(".abdot__arc path");
    if (arc && G && !reduce) {
      gsap.fromTo(arc, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: ".abdot", start: "top 75%", end: "center 55%", scrub: true } });
      gsap.fromTo(".abdot__word i", { y: -260, scale: .4, opacity: 0 }, { y: 0, scale: 1, opacity: 1, ease: "bounce.out", duration: 1.3, scrollTrigger: { trigger: ".abdot__word", start: "top 75%" } });
    }
    if ($(".abhero") && G && !reduce) {
      gsap.from(".abhero__img--a", { y: 80, opacity: 0, rotate: -3, duration: 1.4, ease: "expo.out", delay: .15 });
      gsap.from(".abhero__img--b", { clipPath: "inset(0 0 100% 0 round 24px)", duration: 1.5, ease: "expo.inOut" });
      gsap.from(".abhero__stamp", { scale: 0, rotate: -90, duration: 1.2, ease: "back.out(1.6)", delay: .6 });
      gsap.to(".abhero__img--a", { yPercent: -8, ease: "none", scrollTrigger: { trigger: ".abhero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".abhero__img--b", { yPercent: 6, ease: "none", scrollTrigger: { trigger: ".abhero", start: "top top", end: "bottom top", scrub: true } });
    }
  }


  /* ==================================================================
     SCIENCE
  ================================================================== */
  function initScience() {
    var sc = $("[data-xsec-scales]");
    if (sc) {
      var NS = "http://www.w3.org/2000/svg", out = "";
      for (var k = 0; k < 36; k++) {
        var a = k / 36 * Math.PI * 2, r1 = 149, r2 = 163, a2 = a + 0.16;
        out += '<path d="M' + (260 + Math.cos(a) * r1).toFixed(1) + " " + (260 + Math.sin(a) * r1).toFixed(1) + " L" + (260 + Math.cos(a2) * r2).toFixed(1) + " " + (260 + Math.sin(a2) * r2).toFixed(1) + '" stroke="#6E472C" stroke-width="9" stroke-linecap="round"/>';
      }
      sc.innerHTML = out;
      var fb = $("[data-xsec-fibs]"), f = "";
      for (var j = 0; j < 70; j++) { var rr = 44 + Math.sqrt((Math.sin(j * 12.9898) * 43758.5453 % 1 + 1) % 1) * 96, aa = j * 2.399; f += '<circle cx="' + (260 + Math.cos(aa) * rr).toFixed(1) + '" cy="' + (260 + Math.sin(aa) * rr).toFixed(1) + '" r="' + (5 + (j % 4)) + '"/>'; }
      fb.innerHTML = f;
      if (G && !reduce) {
        gsap.from(".xsec__svg", { scale: .85, rotate: -20, opacity: 0, duration: 1.6, ease: "expo.out", transformOrigin: "50% 50%" });
        gsap.from(".xsec__lab", { opacity: 0, y: 20, duration: 1, ease: "expo.out", stagger: .12, delay: .5 });
        gsap.to(".xsec__cut", { rotation: 360, svgOrigin: "260 260", duration: 90, ease: "none", repeat: -1 });
      }
    }
    var tabs = $$(".ptabs [role=tab]");
    if (tabs.length) {
      var act = function (t, focus) {
        tabs.forEach(function (x) { var on = x === t; x.classList.toggle("is-on", on); x.setAttribute("aria-selected", on ? "true" : "false"); x.tabIndex = on ? 0 : -1; var p = $("#" + x.getAttribute("aria-controls")); p.hidden = !on; p.classList.toggle("is-on", on); });
        if (focus) t.focus();
        if (G) ScrollTrigger.refresh();
      };
      tabs.forEach(function (t, i) {
        t.addEventListener("click", function () { act(t); });
        t.addEventListener("keydown", function (e) { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); act(tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length], true); } });
      });
    }
    if ($(".phs") && G && !reduce) {
      gsap.from(".phs__m", { opacity: 0, y: -20, duration: .9, ease: "back.out(2)", stagger: .15, scrollTrigger: { trigger: ".phs", start: "top 80%" } });
      gsap.from(".phs__grad", { scaleX: 0, transformOrigin: "left", duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".phs", start: "top 85%" } });
    }
    if ($(".free") && G && !reduce) gsap.from(".free li", { opacity: 0, y: 30, scale: .9, duration: .9, ease: "expo.out", stagger: .06, scrollTrigger: { trigger: ".free", start: "top 85%" } });
  }


  /* ==================================================================
     HOW TO USE
  ================================================================== */
  function initHowTo() {
    var panes = { artists: $("#artists.hupan"), clients: $("#clients.hupan") };
    if (!panes.artists || !panes.clients) return;
    var tabs = $$("[data-hu-tab]"), buy = $("[data-hu-buy]");
    function show(k, scroll, init) {
      Object.keys(panes).forEach(function (n) { var on = n === k; panes[n].hidden = !on; panes[n].classList.toggle("is-on", on); });
      tabs.forEach(function (t) { var on = t.dataset.huTab === k; t.classList.toggle("is-on", on); t.setAttribute("aria-selected", on ? "true" : "false"); t.tabIndex = on ? 0 : -1; });
      if (buy) { buy.href = k === "clients" ? "../retail/index.html" : "../product/index.html"; buy.textContent = k === "clients" ? "Shop the wand · " + CUR + "22 →" : "Shop Browplex · " + CUR + "32 →"; }
      if (history.replaceState && !init) history.replaceState(null, "", "#" + k);
      if (G) {
        ScrollTrigger.refresh();
        var fresh = $$("[data-rv]", panes[k]).filter(function (e) { return +getComputedStyle(e).opacity < .05; });
        fresh.forEach(function (e) { if (e.getBoundingClientRect().top < innerHeight) gsap.to(e, { opacity: 1, y: 0, duration: .9, ease: "expo.out" }); });
      }
      if (scroll) { var bar = $("[data-hu-bar]"); scrollToEl(bar); }
    }
    tabs.forEach(function (t) {
      t.addEventListener("click", function () { show(t.dataset.huTab, !!t.closest(".hupick") || window.scrollY > ($("[data-hu-bar]").offsetTop + 10)); });
      t.addEventListener("keydown", function (e) {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
        e.preventDefault(); var next = t.dataset.huTab === "artists" ? "clients" : "artists"; show(next, false);
        var grp = t.parentNode, n = $('[data-hu-tab="' + next + '"]', grp); if (n) n.focus();
      });
    });
    var h = (location.hash || "").replace("#", "");
    show(h === "clients" ? "clients" : "artists", false, true);

    // 60-second timer
    var tm = $("[data-timer]");
    if (tm) {
      var fg = $(".timer__fg", tm), v = $("[data-timer-v]", tm), btn = $("[data-timer-btn]", tm), raf = 0, t0 = 0, D = 60000;
      var setP = function (p) { fg.style.strokeDashoffset = String(p); };
      var stop = function (label) { cancelAnimationFrame(raf); raf = 0; tm.classList.remove("is-run"); btn.textContent = label; };
      btn.addEventListener("click", function () {
        if (raf) { stop("Restart timer"); return; }
        tm.classList.remove("is-done"); tm.classList.add("is-run"); btn.textContent = "Stop"; t0 = performance.now();
        (function tick(now) {
          var k = clamp((now - t0) / D, 0, 1);
          setP(k); v.textContent = Math.ceil(60 * (1 - k));
          if (k < 1) raf = requestAnimationFrame(tick); else { stop("Again"); tm.classList.add("is-done"); v.textContent = "✓"; }
        })(t0);
      });
    }
    // video placeholders
    $$("[data-vid]").forEach(function (vd) {
      var b = $("[data-vid-play]", vd), s = $(".vid__soon", vd);
      b.addEventListener("click", function () { s.hidden = false; clearTimeout(vd._t); vd._t = setTimeout(function () { s.hidden = true; }, 2600); });
    });
    // aftercare card download (placeholder)
    var dl = $("[data-card-dl]"), msg = $("[data-card-msg]");
    if (dl) dl.addEventListener("click", function () { msg.textContent = "Placeholder: the print-ready PDF will be supplied by the brand. Salons can order printed packs below."; });
    // drag-to-scroll week track
    $$("[data-drag]").forEach(function (tr) {
      var down = false, sx = 0, sl = 0, moved = false;
      tr.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse") return; down = true; moved = false; sx = e.clientX; sl = tr.scrollLeft; tr.classList.add("is-drag"); });
      window.addEventListener("pointermove", function (e) { if (!down) return; var dx = e.clientX - sx; if (Math.abs(dx) > 3) moved = true; tr.scrollLeft = sl - dx; });
      window.addEventListener("pointerup", function () { if (!down) return; down = false; tr.classList.remove("is-drag"); });
    });
    if ($(".hupick") && G && !reduce) gsap.from(".hupick__c", { y: 40, opacity: 0, duration: 1.2, ease: "expo.out", stagger: .12, delay: .2 });
    if ($(".hutime") && G && !reduce) gsap.from(".hutime__bar span", { scaleX: 0, transformOrigin: "left", duration: 1, ease: "expo.out", stagger: .08, scrollTrigger: { trigger: ".hutime", start: "top 85%" } });
  }

  /* ==================================================================
     BOOT
  ================================================================== */
  function boot() {
    initReveal();
    initTradeCalc(); initTradeForm(); initTbar(); initTradeMotion();
    initStockists(); initAbout(); initScience(); initHowTo();
    if (G) ScrollTrigger.refresh();
  }
  boot();
})();
