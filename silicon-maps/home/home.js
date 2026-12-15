/* Silicon Maps: home page + promotional products page */
(function () {
  "use strict";
  var H = window.HOME || { dir: [], maps: [] };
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

  /* Map picker: one large poster, list of all maps */
  var view = $("#pkView");
  if (view && H.maps) {
    var img = $("#pvImg"), kEl = $("#pvK"), nEl = $("#pvName"), mEl = $("#pvMeta"), aEl = $("#pvActs");
    var show = function (i, scroll) {
      var m = H.maps[i]; if (!m) return;
      $$(".pk-item").forEach(function (b) { var on = +b.dataset.i === i; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); });
      view.classList.add("is-swap");
      setTimeout(function () {
        img.src = "../images/" + m.img; img.alt = m.img.indexOf("poster-soon") > -1 ? "" : m.n + " Map & Calendar poster";
        view.classList.toggle("is-soon", !m.u);
        kEl.textContent = (m.c === "bio" ? "Bioscience" : "High Tech") + " · " + m.a;
        nEl.textContent = m.n;
        mEl.textContent = m.u ? "2027 edition out now" + (m.size ? " · " + m.size + " poster" : "") + " · 12-month calendar" : "Page coming soon. The poster and 2028 placements are available now.";
        aEl.innerHTML = m.u
          ? '<a class="btn btn--cta" href="' + esc(m.u) + '">Explore the map →</a><a class="btn btn--ghost" href="' + esc(m.u) + '#feature">Feature your company</a><a class="btn btn--ghost" href="' + esc(m.u) + '#buy">Buy a poster · $25</a>'
          : '<a class="btn btn--cta" href="#contact" data-map="' + esc(m.n) + '">Ask about this map</a>';
        view.classList.remove("is-swap");
      }, reduce ? 0 : 160);
      if (scroll && window.innerWidth < 900) view.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    };
    $(".picker__list").addEventListener("click", function (e) {
      var t = e.target.closest(".ptabs button");
      if (t) {
        $$(".ptabs button").forEach(function (x) { var on = x === t; x.classList.toggle("is-on", on); x.setAttribute("aria-selected", on); });
        $$(".pgrp").forEach(function (g) { g.hidden = g.dataset.cat !== t.dataset.cat; });
        var first = $('.pgrp[data-cat="' + t.dataset.cat + '"] .pk-item'); if (first) show(+first.dataset.i, false);
        return;
      }
      var b = e.target.closest(".pk-item"); if (b) show(+b.dataset.i, true);
    });
    view.addEventListener("click", function (e) {
      var a = e.target.closest("[data-map]"); if (!a) return;
      var sel = $('#leadForm select[name="map"]'); if (sel) sel.value = a.dataset.map;
    });
    show(0, false);
  }

  /* Directory search across all maps */
  var find = $("#hFind");
  if (find) {
    var D = H.dir || [], res = $("#hRes"), none = $("#hNone"), timer;
    var hl = function (text, q) { if (!q) return esc(text); var i = text.toLowerCase().indexOf(q); return i < 0 ? esc(text) : esc(text.slice(0, i)) + "<mark>" + esc(text.slice(i, i + q.length)) + "</mark>" + esc(text.slice(i + q.length)); };
    var initials = function (n) { return n.split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase(); };
    var search = function () {
      var q = find.value.trim().toLowerCase();
      $$("#hChips button").forEach(function (b) { b.classList.toggle("is-on", b.textContent.toLowerCase() === q); });
      var list = !q ? D.filter(function (c) { return c.l; }).slice(0, 4) : D.filter(function (c) {
        return (c.n + " " + c.i + " " + c.t.join(" ")).toLowerCase().indexOf(q) > -1;
      });
      var shown = list.slice(0, 5);
      res.innerHTML = shown.map(function (c) {
        return "<li>" + (c.l ? '<img src="../images/' + esc(c.l) + '" alt="" loading="lazy">' : '<span class="ini" aria-hidden="true">' + esc(initials(c.n)) + "</span>") +
          '<span class="hres__t"><b>' + hl(c.n, q) + "</b><small>" + hl([c.i].concat(c.t).filter(Boolean).join(" · "), q) + "</small></span>" +
          '<span class="hres__r">' + c.r.map(function (r) { return '<a href="' + esc(r[1]) + '#directory">' + esc(r[0]) + " →</a>"; }).join("") + "</span></li>";
      }).join("") + (list.length > shown.length ? '<li class="hres__more">+ ' + (list.length - shown.length) + " more on the regional pages</li>" : "");
      none.hidden = list.length > 0;
      if (q) { clearTimeout(timer); timer = setTimeout(function () { track("directory_search", { term: q, results: list.length }); }, 800); }
    };
    find.addEventListener("input", search);
    $("#hChips").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; find.value = b.textContent; search(); });
    search();
  }

  /* Pre-select form topics */
  $$("[data-interest]").forEach(function (a) {
    a.addEventListener("click", function () {
      var sel = $("#leadInterest"), v = a.dataset.interest; if (!sel) return;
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
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var bad = $$("[required]", form).filter(function (i) { var ok = i.value.trim() && (i.type !== "email" || /.+@.+\..+/.test(i.value)); i.classList.toggle("invalid", !ok); return !ok; });
      if (bad.length) { bad[0].focus(); return; }
      track(ev, {}); $(".form__ok", form).hidden = false;
    });
  }
  wire($("#leadForm"), "contact_submit");
  wire($("#promoForm"), "promo_inquiry");

  /* Analytics hook: clicks to company websites */
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[data-out]"); if (a) track("outbound_click", { company: a.dataset.out, url: a.href });
  });
})();
