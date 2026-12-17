/* ARC. Brow Science — Group C page behaviour (reviews, journal, article, FAQ, contact, policies).
   Runs after the shared script.js; cart actions go through its [data-add] click handling. */
(function () {
  "use strict";
  var doc = document, body = doc.body;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var G = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  function refresh() { if (G) ScrollTrigger.refresh(); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

  /* ---------- generic reveal ---------- */
  var io = "IntersectionObserver" in window && !reduce ? new IntersectionObserver(function (en) {
    en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" }) : null;
  function rv(sel) { $$(sel).forEach(function (el, i) { el.setAttribute("data-rv", ""); el.style.transitionDelay = (i % 4) * 0.07 + "s"; if (io) io.observe(el); else el.classList.add("is-in"); }); }
  rv(".rsum, .ugc__i, .rprod, .jfeat__card, .jcard, .jlead, .jnews__box, .hcard, .qlink, .cform-wrap, .cbox, .cinfo, .chours, .lcard, .lrates, .ltimeline, .fgroup__h, .tldr, .iprod, .pq, .author, .prose__fig");

  /* ---------- scroll-spy for side navs ---------- */
  function spy(list, onProgress) {
    if (!list) return;
    var links = $$("a[href^='#']", list), targets = links.map(function (a) { return $(a.getAttribute("href")); });
    function upd() {
      var y = innerHeight * 0.3, cur = -1;
      targets.forEach(function (t, i) { if (t && !t.hidden && t.getBoundingClientRect().top <= y) cur = i; });
      if (cur < 0) cur = 0;
      links.forEach(function (a, i) { a.classList.toggle("is-on", i === cur); });
      if (onProgress) onProgress();
    }
    window.addEventListener("scroll", upd, { passive: true }); window.addEventListener("resize", upd); upd();
  }
  function bodyProgress(el) {
    var r = el.getBoundingClientRect(), h = r.height - innerHeight * 0.6;
    return Math.max(0, Math.min(1, -r.top / Math.max(1, h) + 0.02));
  }

  /* ==================================================================
     REVIEWS
  ================================================================== */
  (function reviews() {
    var grid = $("[data-masonry]"); if (!grid) return;
    var first = true, cards = $$(".rc", grid), state = { f: "all", prod: "all", q: "", sort: "recent", more: false };
    var count = $("[data-rcount]"), empty = $("[data-rempty]"), moreWrap = $(".rlist__more"), clears = $$("[data-clear]");
    var orig = {}; cards.forEach(function (c) { var p = $(".rc__b > p", c); orig[c.dataset.i] = p.innerHTML; });
    var Q = { soft: /soft/i, set: /set\b|droop|flatten|weigh/i, gloss: /gloss|shin|shine/i, wand: /wand/i, sell: /sell|desk|retail|counter/i, tint: /tint/i };
    var QW = { soft: "soft", set: "set|droop|flatten", gloss: "gloss|shine", wand: "wand", sell: "sell|desk|counter", tint: "tint" };
    function apply() {
      var sorted = cards.slice().sort(function (a, b) {
        if (state.sort === "helpful") return b.dataset.help - a.dataset.help;
        if (state.sort === "high") return b.dataset.stars - a.dataset.stars || (b.dataset.date > a.dataset.date ? 1 : -1);
        if (state.sort === "low") return a.dataset.stars - b.dataset.stars || (b.dataset.date > a.dataset.date ? 1 : -1);
        if (state.sort === "photo") return b.dataset.photo - a.dataset.photo || (b.dataset.date > a.dataset.date ? 1 : -1);
        return b.dataset.date > a.dataset.date ? 1 : -1;
      });
      sorted.forEach(function (c) { grid.appendChild(c); });
      var shown = 0, match = 0, limit = state.more ? 999 : (innerWidth < 760 ? 6 : 10);
      sorted.forEach(function (c) {
        var ok = (state.f === "all" || (state.f === "photo" ? c.dataset.photo === "1" : c.dataset.kind === state.f)) &&
          (state.prod === "all" || c.dataset.prod === state.prod) &&
          (!state.q || Q[state.q].test(c.textContent));
        var p = $(".rc__b > p", c); p.innerHTML = orig[c.dataset.i];
        if (ok && state.q) p.innerHTML = p.innerHTML.replace(new RegExp("(" + QW[state.q] + ")", "gi"), "<mark>$1</mark>");
        if (ok) match++;
        var vis = ok && match <= limit;
        c.hidden = !vis;
        if (vis) { shown++; if (!first) { c.classList.remove("is-pre"); c.classList.add("is-shown"); } }
      });
      var filtered = state.f !== "all" || state.prod !== "all" || state.q;
      var tot = filtered ? match : 340;
      count.textContent = "Showing " + shown + " of " + tot + (filtered ? " matching" : "") + " reviews" + (filtered ? "" : " (sample)");
      empty.hidden = match > 0;
      moreWrap.hidden = state.more || match <= limit;
      clears.forEach(function (b) { if (b.classList.contains("rlist__clear")) b.hidden = !filtered; });
      first = false;
      refresh();
    }
    $$("[data-f]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.f = b.dataset.f;
        $$("[data-f]").forEach(function (x) { var on = x === b; x.classList.toggle("is-on", on); x.setAttribute("aria-selected", on ? "true" : "false"); });
        apply();
      });
    });
    $("[data-prod-f]").addEventListener("change", function () { state.prod = this.value; apply(); });
    $("[data-sort]").addEventListener("change", function () { state.sort = this.value; apply(); });
    $$("[data-q]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.q = state.q === b.dataset.q ? "" : b.dataset.q;
        $$("[data-q]").forEach(function (x) { x.classList.toggle("is-on", x.dataset.q === state.q); x.setAttribute("aria-pressed", x.dataset.q === state.q ? "true" : "false"); });
        apply();
        var t = $("#all-reviews .rbar"); if (t && t.getBoundingClientRect().top > innerHeight * 0.6) t.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      });
    });
    clears.forEach(function (b) {
      b.addEventListener("click", function () {
        state.f = "all"; state.prod = "all"; state.q = "";
        $("[data-prod-f]").value = "all";
        $$("[data-f]").forEach(function (x) { var on = x.dataset.f === "all"; x.classList.toggle("is-on", on); x.setAttribute("aria-selected", on ? "true" : "false"); });
        $$("[data-q]").forEach(function (x) { x.classList.remove("is-on"); x.setAttribute("aria-pressed", "false"); });
        apply();
      });
    });
    $("[data-more]").addEventListener("click", function () { state.more = true; apply(); });
    grid.addEventListener("click", function (e) {
      var h = e.target.closest(".rc__help"); if (!h) return;
      var on = h.getAttribute("aria-pressed") !== "true", n = $("span", h);
      h.setAttribute("aria-pressed", on ? "true" : "false"); n.textContent = +n.textContent + (on ? 1 : -1);
    });
    // staggered reveal
    if (io) {
      var rio = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-shown"); rio.unobserve(e.target); } }); }, { rootMargin: "0px 0px -6% 0px" });
      cards.forEach(function (c, i) { c.classList.add("is-pre"); c.style.transitionDelay = (i % 3) * 0.08 + "s"; rio.observe(c); });
    }
    $$("[data-q]").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
    apply();
    // sticky filter bar state
    var bar = $(".rbar");
    if (bar) window.addEventListener("scroll", function () { var t = bar.getBoundingClientRect().top; bar.classList.toggle("is-stuck", t <= parseFloat(getComputedStyle(bar).top) + 1); }, { passive: true });
  })();

  /* ---------- modal (write a review) ---------- */
  (function modal() {
    var m = $("#reviewModal"); if (!m) return;
    var last = null, form = $("[data-rform]", m), ok = $("[data-rform-ok]", m);
    function open() {
      last = doc.activeElement; m.hidden = false; body.classList.add("no-scroll");
      if (G && !reduce) gsap.fromTo($(".cmodal__box", m), { y: 40, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: "expo.out" });
      setTimeout(function () { var i = $("input[name=name]", m); if (i) i.focus({ preventScroll: true }); }, 60);
    }
    function close() { if (m.hidden) return; m.hidden = true; body.classList.remove("no-scroll"); if (last && last.focus) last.focus(); }
    $$("[data-open-review]").forEach(function (b) { b.addEventListener("click", open); });
    $$("[data-close-modal]", m).forEach(function (b) { b.addEventListener("click", close); });
    doc.addEventListener("keydown", function (e) {
      if (m.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        var f = $$("button, input, select, textarea, a[href]", m).filter(function (x) { return x.offsetParent !== null; });
        if (!f.length) return; var a = f[0], z = f[f.length - 1];
        if (e.shiftKey && doc.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && doc.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    });
    var labels = ["Not for me", "Could be better", "It's okay", "Really good", "Loved it"];
    var stars = $$(".starpick label", m), st = $("[data-star-t]", m);
    function paint(n) { stars.forEach(function (l, i) { l.classList.toggle("is-on", i < n); }); st.textContent = labels[n - 1]; }
    stars.forEach(function (l, i) {
      $("input", l).addEventListener("change", function () { paint(i + 1); });
      l.addEventListener("mouseenter", function () { paint(i + 1); });
    });
    $(".starpick", m).addEventListener("mouseleave", function () { var c = $(".starpick input:checked", m); paint(c ? +c.value : 5); });
    paint(5);
    var file = $("[data-file]", m);
    file.addEventListener("change", function () { $("[data-file-name]", m).textContent = file.files[0] ? file.files[0].name : "Optional · JPG or PNG · demo"; });
    form.addEventListener("submit", function (e) {
      e.preventDefault(); var good = true;
      $$("[required]", form).forEach(function (i) { var v = i.value.trim().length > 1; i.closest(".cfld").classList.toggle("is-err", !v); if (!v) good = false; });
      if (!good) { var f = $(".is-err input, .is-err textarea", form); if (f) f.focus(); return; }
      form.hidden = true; ok.hidden = false;
    });
  })();

  /* ==================================================================
     JOURNAL
  ================================================================== */
  (function journal() {
    var g = $("[data-jgrid]"); if (!g) return;
    var bs = $$("[data-jf]"), items = $$(".jcard, .jlead", g);
    bs.forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.dataset.jf;
        bs.forEach(function (x) { var on = x === b; x.classList.toggle("is-on", on); x.setAttribute("aria-selected", on ? "true" : "false"); });
        items.forEach(function (it, i) {
          var show = k === "all" || it.dataset.cat.split(" ").indexOf(k) > -1;
          it.hidden = !show;
          if (show) { it.classList.add("is-in"); if (G && !reduce) gsap.fromTo(it, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "expo.out", delay: (i % 6) * 0.04, clearProps: "transform,opacity" }); }
        });
        refresh();
      });
    });
  })();
  // simple capture forms (lead magnet, journal newsletter)
  $$("[data-cform]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var inp = $("input[type=email]", f), good = /.+@.+\..+/.test(inp.value);
      var row = inp.closest(".jnews__row") || f; row.classList.toggle("is-err", !good);
      if (!good) { inp.focus(); return; }
      if (f.classList.contains("jlead__f")) { f.hidden = true; var ok = f.parentNode.querySelector(".jlead__ok"); if (ok) ok.hidden = false; }
      else { $$(".jnews__row, .jnews__who, .jnews__fine", f).forEach(function (x) { x.hidden = true; x.style.display = "none"; }); var o = $(".jnews__ok", f); if (o) o.hidden = false; }
    });
  });

  /* ==================================================================
     ARTICLE
  ================================================================== */
  (function article() {
    var prose = $(".prose"); if (!prose) return;
    var bar = $("[data-rprog]"), tbar = $("[data-rbar]"), tt = $("[data-rtime]"), MIN = 6;
    function prog() {
      var p = bodyProgress(prose);
      if (bar) bar.style.transform = "scaleX(" + p + ")";
      if (tbar) tbar.style.transform = "scaleX(" + p + ")";
      if (tt) { var left = Math.ceil(MIN * (1 - p)); tt.textContent = p > 0.97 ? "Finished · nice one" : left + " min left"; }
    }
    spy($(".ptoc [data-spy]"), prog);
    window.addEventListener("scroll", prog, { passive: true }); prog();
    // mobile contents: close after choosing
    $$(".ptoc-m a").forEach(function (a) { a.addEventListener("click", function () { a.closest("details").open = false; }); });
    // add both products (re-uses shared cart via hidden [data-add] buttons)
    var duo = $("[data-add-duo]");
    if (duo) duo.addEventListener("click", function () {
      ["jar1", "wand1"].forEach(function (id) { var b = doc.createElement("button"); b.type = "button"; b.hidden = true; b.setAttribute("data-add", id); b.setAttribute("data-nofly", ""); body.appendChild(b); b.click(); b.remove(); });
    });
    // helpful
    var hp = $("[data-helpful]");
    if (hp) $$("[data-hv]", hp).forEach(function (b) { b.addEventListener("click", function () { $$("[data-hv]", hp).forEach(function (x) { x.classList.toggle("is-on", x === b); }); $(".helpful__ok", hp).hidden = false; }); });
  })();
  // share buttons
  $$(".share").forEach(function (s) {
    s.addEventListener("click", function (e) {
      var b = e.target.closest("[data-share]"); if (!b) return;
      var url = location.href.split("?")[0].split("#")[0], t = doc.title, k = b.dataset.share;
      if (k === "copy") {
        var done = function () { s.classList.add("is-copied"); setTimeout(function () { s.classList.remove("is-copied"); }, 1800); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, done); else done();
        return;
      }
      var href = k === "pinterest" ? "https://www.pinterest.com/pin/create/button/?url=" + encodeURIComponent(url) + "&description=" + encodeURIComponent(t)
        : k === "whatsapp" ? "https://wa.me/?text=" + encodeURIComponent(t + " " + url)
        : "mailto:?subject=" + encodeURIComponent(t) + "&body=" + encodeURIComponent(url);
      if (k === "email") location.href = href; else window.open(href, "_blank", "noopener,width=640,height=560");
    });
  });

  /* ==================================================================
     FAQ
  ================================================================== */
  (function faq() {
    var inp = $("[data-fsearch]"); if (!inp) return;
    var qs = $$("[data-fq]"), groups = $$("[data-fgroup]"), cnt = $("[data-fcount]"), empty = $("[data-fempty]"), term = $("[data-fterm]");
    var orig = qs.map(function (d) { return { s: $("summary", d).innerHTML, b: $(".acc__b", d).innerHTML, t: d.textContent.toLowerCase() }; });
    function mark(html, re) { return html.replace(/(<[^>]+>)|([^<]+)/g, function (m, tag, txt) { return tag ? tag : txt.replace(re, "<mark>$1</mark>"); }); }
    var tmr;
    function run() {
      var v = inp.value.trim().toLowerCase(), words = v.split(/\s+/).filter(function (w) { return w.length > 1; }), n = 0;
      var re = words.length ? new RegExp("(" + words.map(escRe).join("|") + ")", "gi") : null;
      qs.forEach(function (d, i) {
        var ok = !words.length || words.every(function (w) { return orig[i].t.indexOf(w) > -1; });
        d.hidden = !ok;
        $("summary", d).innerHTML = ok && re ? mark(orig[i].s, re) : orig[i].s;
        $(".acc__b", d).innerHTML = ok && re ? mark(orig[i].b, re) : orig[i].b;
        if (ok) { n++; d.style.opacity = 1; d.style.transform = "none"; }
        if (words.length && ok && n <= 2) d.open = true; else if (!words.length) d.open = false;
      });
      groups.forEach(function (g) {
        var vis = $$("[data-fq]", g).filter(function (d) { return !d.hidden; }).length;
        g.hidden = vis === 0;
        var c = $('[data-cat-count="' + g.dataset.fgroup + '"]'); if (c) c.textContent = vis;
      });
      cnt.textContent = words.length ? n + " result" + (n === 1 ? "" : "s") : qs.length + " answers";
      empty.hidden = n > 0; term.textContent = inp.value.trim();
      refresh();
    }
    inp.addEventListener("input", function () { clearTimeout(tmr); tmr = setTimeout(run, 90); });
    $$("[data-fq-set]").forEach(function (b) { b.addEventListener("click", function () { inp.value = b.dataset.fqSet; run(); var f = $(".faqp"); if (f) f.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); }); });
    $$("[data-fclear]").forEach(function (b) { b.addEventListener("click", function () { inp.value = ""; run(); inp.focus(); }); });
    spy($(".fside [data-spy]"));
    if (/[?&]q=/.test(location.search)) { inp.value = decodeURIComponent(location.search.split("q=")[1].split("&")[0].replace(/\+/g, " ")); run(); }
  })();

  /* ==================================================================
     CONTACT
  ================================================================== */
  function ukNow() {
    try { var s = new Date().toLocaleString("en-GB", { timeZone: "Europe/London", weekday: "short", hour: "numeric", hour12: false }); var p = s.split(" "); return { d: p[0].replace(",", ""), h: +p[p.length - 1] }; }
    catch (e) { var d = new Date(); return { d: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getDay()], h: d.getHours() }; }
  }
  function online() { var n = ukNow(); if (n.d === "Sun") return false; if (n.d === "Sat") return n.h >= 10 && n.h < 14; return n.h >= 9 && n.h < 17; }
  (function contact() {
    var f = $("[data-contact]"); if (!f) return;
    var st = $("[data-status]"), on = online();
    if (st) { st.classList.toggle("is-off", !on); $("[data-status-t]", st).textContent = on ? "We're online · replies in about 2 hours" : "Offline right now · we reply from 9am UK time"; }
    var cs = $("[data-chat-status]"); if (cs) cs.textContent = on ? "Online · replies in ~2h" : "Away · replies from 9am UK";
    var n = ukNow(), map = { Sat: 1, Sun: 2 }, rows = $$(".chours dl div"), idx = map[n.d] !== undefined ? map[n.d] : 0;
    if (rows[idx]) rows[idx].classList.add("is-today");
    function topic() {
      var v = $("input[name=topic]:checked", f).value;
      $$("[data-topic-f]", f).forEach(function (el) { el.hidden = el.dataset.topicF !== v; });
      var msg = $("[data-msg]", f);
      msg.placeholder = { order: "Tell us what's happened with your order…", trade: "Tell us about your salon and what you'd like to stock…", press: "Tell us about your feature, deadline and what you need…", other: "How can we help?" }[v];
      refresh();
    }
    $$("input[name=topic]", f).forEach(function (r) { r.addEventListener("change", topic); }); topic();
    var msg = $("[data-msg]", f), mc = $("[data-msg-n]", f);
    msg.maxLength = 1000; msg.addEventListener("input", function () { mc.textContent = msg.value.length + " / 1000"; });
    f.addEventListener("submit", function (e) {
      e.preventDefault(); var good = true;
      $$("[required]", f).forEach(function (i) {
        var v = i.type === "checkbox" ? i.checked : i.type === "email" ? /.+@.+\..+/.test(i.value) : i.value.trim().length > 1;
        var w = i.closest(".cfld") || i.closest(".chk"); if (w) w.classList.toggle("is-err", !v); if (!v) good = false;
      });
      if (!good) { var x = $(".is-err input, .is-err textarea", f); if (x) x.focus(); return; }
      var ok = $("[data-contact-ok]");
      $("[data-ticket]", ok).textContent = "#ARC-" + (1000 + Math.floor(Math.random() * 8999));
      $("[data-ok-name]", ok).textContent = esc(($("input[name=name]", f).value.trim().split(" ")[0]) || "there");
      f.hidden = true; ok.hidden = false;
      if (G && !reduce) gsap.from(ok.children, { y: 24, opacity: 0, stagger: 0.07, duration: 0.8, ease: "expo.out" });
      refresh();
    });
  })();
  (function chat() {
    var c = $("[data-chat]"); if (!c) return;
    var win = $(".chat__win", c), bodyEl = $("[data-chat-body]", c), input = $("[data-chat-in]", c);
    function open() { c.classList.add("is-open"); win.setAttribute("aria-hidden", "false"); setTimeout(function () { input.focus({ preventScroll: true }); }, 200); }
    function close() { c.classList.remove("is-open"); win.setAttribute("aria-hidden", "true"); }
    $$("[data-chat-open]").forEach(function (b) { b.addEventListener("click", open); });
    $("[data-chat-close]", c).addEventListener("click", close);
    doc.addEventListener("keydown", function (e) { if (e.key === "Escape" && c.classList.contains("is-open")) close(); });
    var R = {
      "Where's my order?": "Pop your order number in here and we'll check tracking for you. Orders before 2pm Mon–Fri leave the same day.",
      "I'd like a trade account": "Lovely! You can apply in two minutes on our trade page, and we verify within one working day.",
      "Which product do I need?": "Artists: Browplex Conditioner (20 g jar) for the chair. Clients: the Brow Repair wand for home. Want links to both?"
    };
    function send(t) {
      if (!t) return;
      bodyEl.insertAdjacentHTML("beforeend", '<div class="msg msg--me"><p>' + esc(t) + '</p><span class="mono">You</span></div>');
      var ty = doc.createElement("div"); ty.className = "msg msg--typing"; ty.innerHTML = "<p><i></i><i></i><i></i></p>"; bodyEl.appendChild(ty);
      bodyEl.scrollTop = bodyEl.scrollHeight;
      setTimeout(function () {
        ty.remove();
        var a = R[t] || "Thanks! This is a demo chat. At launch it connects to our WhatsApp Business line and a real person replies.";
        if (t === "I'd like a trade account") a += ' <a href="../trade/index.html">Open the trade page →</a>';
        bodyEl.insertAdjacentHTML("beforeend", '<div class="msg"><p>' + a + '</p><span class="mono">ARC. Team · demo</span></div>');
        bodyEl.scrollTop = bodyEl.scrollHeight;
      }, 900);
    }
    $$("[data-cq]", c).forEach(function (b) { b.addEventListener("click", function () { send(b.dataset.cq); }); });
    $("[data-chat-form]", c).addEventListener("submit", function (e) { e.preventDefault(); var v = input.value.trim(); input.value = ""; send(v); });
  })();

  /* ==================================================================
     POLICIES
  ================================================================== */
  (function legal() {
    var l = $(".lprose"); if (!l) return;
    var tb = $(".ltoc [data-rbar]");
    spy($(".ltoc [data-spy]"), function () { if (tb) tb.style.transform = "scaleX(" + bodyProgress(l) + ")"; });
    $$(".ltoc-m a").forEach(function (a) { a.addEventListener("click", function () { a.closest("details").open = false; }); });
    $$("[data-print]").forEach(function (b) { b.addEventListener("click", function () { window.print(); }); });
  })();

  if (G) window.addEventListener("load", refresh);
})();
