/* Silicon Maps: home page */
(function () {
  "use strict";
  var H = window.HOME || { dir: [] };
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  document.documentElement.classList.add("js");

  var toastT;
  function toast(m) { var t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("show"); }, 2800); }
  function track(name, data) { if (window.gtag) window.gtag("event", name, data || {}); }

  /* Nav */
  var nav = $("#nav"), hero = $(".hero");
  function onScroll() { nav.classList.toggle("is-light", hero.getBoundingClientRect().bottom < 70); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  var burger = $("#burger"), sheet = $("#sheet");
  function setSheet(open) { sheet.classList.toggle("open", open); sheet.setAttribute("aria-hidden", !open); burger.setAttribute("aria-expanded", open); }
  burger.addEventListener("click", function () { setSheet(!sheet.classList.contains("open")); });
  sheet.addEventListener("click", function (e) { if (e.target.closest("a, button")) setSheet(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setSheet(false); });

  /* Map filter */
  $(".mtabs").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    $$(".mtabs button").forEach(function (x) { x.classList.toggle("is-on", x === b); });
    $$(".mcard").forEach(function (c) { c.hidden = !!b.dataset.cat && c.dataset.cat !== b.dataset.cat; });
  });

  /* Directory search across all maps */
  var D = H.dir || [], find = $("#hFind"), res = $("#hRes"), none = $("#hNone"), timer;
  function hl(text, q) { if (!q) return esc(text); var i = text.toLowerCase().indexOf(q); return i < 0 ? esc(text) : esc(text.slice(0, i)) + "<mark>" + esc(text.slice(i, i + q.length)) + "</mark>" + esc(text.slice(i + q.length)); }
  function initials(n) { return n.split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase(); }
  function search() {
    var q = find.value.trim().toLowerCase();
    $$("#hChips button").forEach(function (b) { b.classList.toggle("is-on", b.textContent.toLowerCase() === q); });
    var list = !q ? D.filter(function (c) { return c.l; }).slice(0, 5) : D.filter(function (c) {
      return (c.n + " " + c.i + " " + c.t.join(" ")).toLowerCase().indexOf(q) > -1;
    });
    var shown = list.slice(0, 6);
    res.innerHTML = shown.map(function (c) {
      return "<li>" + (c.l ? '<img src="../images/' + esc(c.l) + '" alt="" loading="lazy">' : '<span class="ini" aria-hidden="true">' + esc(initials(c.n)) + "</span>") +
        '<span class="hres__t"><b>' + hl(c.n, q) + "</b><small>" + hl([c.i].concat(c.t).filter(Boolean).join(" · "), q) + "</small></span>" +
        '<span class="hres__r">' + c.r.map(function (r) { return '<a href="' + esc(r[1]) + '#directory">' + esc(r[0]) + " →</a>"; }).join("") + "</span></li>";
    }).join("") + (list.length > shown.length ? '<li class="hres__more">+ ' + (list.length - shown.length) + " more on the regional pages</li>" : "");
    none.hidden = list.length > 0;
    if (q) { clearTimeout(timer); timer = setTimeout(function () { track("directory_search", { term: q, results: list.length }); }, 800); }
  }
  find.addEventListener("input", search);
  $("#hChips").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; find.value = b.textContent; search(); });
  search();

  /* Smooth accordions */
  $$(".acc details").forEach(function (d) {
    var sum = $("summary", d), body = $(".acc__body", d); if (!body) return;
    sum.addEventListener("click", function (e) {
      if (reduce) return;
      e.preventDefault();
      if (d.open) {
        body.style.height = body.scrollHeight + "px"; body.offsetHeight; body.style.height = "0px";
        body.addEventListener("transitionend", function f() { body.removeEventListener("transitionend", f); d.open = false; body.style.height = ""; });
      } else {
        d.open = true; body.style.height = "0px"; body.offsetHeight; body.style.height = body.scrollHeight + "px";
        body.addEventListener("transitionend", function f() { body.removeEventListener("transitionend", f); body.style.height = ""; });
      }
    });
  });

  /* Pre-select the contact form topic */
  $$("[data-interest]").forEach(function (a) {
    a.addEventListener("click", function () {
      var sel = $("#leadInterest"), v = a.dataset.interest;
      Array.prototype.forEach.call(sel.options, function (o) { if (o.text === v) sel.value = o.value; });
    });
  });
  $$("[data-promo]").forEach(function (b) {
    b.addEventListener("click", function () {
      $("#promoCat").value = b.dataset.promo;
      var f = $("#promoForm"); f.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
      setTimeout(function () { f.querySelector("input").focus({ preventScroll: true }); }, reduce ? 0 : 500);
    });
  });

  /* Forms (prototype: Zoho CRM in the Webflow build) */
  function wire(form, ev) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var bad = $$("[required]", form).filter(function (i) { var ok = i.value.trim() && (i.type !== "email" || /.+@.+\..+/.test(i.value)); i.classList.toggle("invalid", !ok); return !ok; });
      if (bad.length) { bad[0].focus(); return; }
      track(ev, {}); $(".form__ok", form).hidden = false;
    });
  }
  wire($("#leadForm"), "contact_submit");
  wire($("#promoForm"), "promo_inquiry");

  /* Cart (prototype) */
  $$("[data-buy]").forEach(function (b) { b.addEventListener("click", function () { toast("Prototype: “" + b.dataset.buy + "” would be added to the cart"); }); });

  /* Analytics hook: clicks to company websites */
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[data-out]"); if (a) track("outbound_click", { company: a.dataset.out, url: a.href });
  });
})();
