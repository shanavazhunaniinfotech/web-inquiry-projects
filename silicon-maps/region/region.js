/* Silicon Maps: regional map page template */
(function () {
  "use strict";
  var R = window.REGION || { spots: [] };
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var G = window.gsap, ST = window.ScrollTrigger, hasG = !!(G && ST);
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var IMG = "../images/r/";
  var money = function (n) { return "$" + Math.round(n).toLocaleString("en-US"); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  document.documentElement.classList.add("js");
  if (hasG) G.registerPlugin(ST);

  var toastT;
  function toast(m) { var t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("show"); }, 2800); }

  /* ================= Personalization from email links (?co=Acme&name=Jane) ================= */
  var qs = new URLSearchParams(location.search);
  var CO = (qs.get("co") || qs.get("company") || "").trim().slice(0, 40);
  var NAME = (qs.get("name") || "").trim().slice(0, 40);
  function setCompany(v) {
    var show = v || "Your Company";
    $$(".js-co").forEach(function (e) { e.textContent = show; });
  }
  if (CO) {
    $("#hello").hidden = false; $("#helloCo").textContent = CO;
    $$(".js-co-input").forEach(function (i) { i.value = CO; });
    $("#mkCo").value = CO;
    $$('input[name="name"]').forEach(function (i) { if (NAME) i.value = NAME; });
  }
  setCompany(CO);

  /* ================= Nav ================= */
  var nav = $("#nav"), hero = $(".hero");
  function onScroll() {
    var hb = hero.getBoundingClientRect().bottom;
    nav.classList.toggle("is-light", hb < 70);
    stickyCheck();
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  var burger = $("#burger"), sheet = $("#sheet");
  function setSheet(open) { sheet.classList.toggle("open", open); sheet.setAttribute("aria-hidden", !open); burger.setAttribute("aria-expanded", open); }
  burger.addEventListener("click", function () { setSheet(!sheet.classList.contains("open")); });
  sheet.addEventListener("click", function (e) { if (e.target.closest("a")) setSheet(false); });

  /* ================= Hero: imprint rotation + lens ================= */
  (function heroPoster() {
    var slides = $$("#heroImprint .imprint__slide"), cap = $("#imprintCap"), i = 0;
    var names = (R.imprints || []).concat(["you"]);
    function show(k) {
      slides.forEach(function (s, j) { s.classList.toggle("is-on", j === k); });
      var n = names[k];
      cap.innerHTML = n === "you" ? "Your custom imprint: <b>" + esc(CO || "your company here") + "</b>" : "Custom imprint: <b>" + esc(n) + "</b>";
    }
    if (CO) { i = slides.length - 1; show(i); }
    if (!reduce && slides.length > 1) setInterval(function () { i = (i + 1) % slides.length; show(i); }, CO ? 3200 : 2600);

    var poster = $("#heroPoster"), frame = $(".poster__frame", poster), img = $("#heroImg"), lens = $("#lens"), loaded = false;
    if (!fine) return;
    frame.addEventListener("mouseenter", function () {
      if (!loaded) { loaded = true; lens.style.backgroundImage = "url('" + img.src + "')"; var hi = new Image(); hi.onload = function () { lens.style.backgroundImage = "url('" + hi.src + "')"; }; hi.src = poster.dataset.full; }
      poster.classList.add("zooming");
    });
    frame.addEventListener("mouseleave", function () { poster.classList.remove("zooming"); });
    frame.addEventListener("mousemove", function (e) {
      var r = img.getBoundingClientRect(), fr = frame.getBoundingClientRect(), Z = 3, h = 95;
      var x = Math.max(0, Math.min(r.width, e.clientX - r.left)), y = Math.max(0, Math.min(r.height, e.clientY - r.top));
      lens.style.transform = "translate(" + (e.clientX - fr.left - h) + "px," + (e.clientY - fr.top - h) + "px)";
      lens.style.backgroundSize = r.width * Z + "px " + r.height * Z + "px";
      lens.style.backgroundPosition = (-x * Z + h) + "px " + (-y * Z + h) + "px";
    });
  })();

  /* ================= Motion ================= */
  if (hasG && !reduce) {
    G.from(".hero__copy > *", { y: 26, opacity: 0, duration: .9, stagger: .08, ease: "power3.out" });
    G.from(".hero__art", { y: 40, opacity: 0, duration: 1.1, delay: .2, ease: "power3.out" });
    ST.batch(".rv", { start: "top 90%", onEnter: function (els) { G.to(els, { opacity: 1, y: 0, duration: .9, stagger: .08, ease: "power3.out", overwrite: true }); } });
    $$("[data-count]").forEach(function (el) {
      var end = +el.dataset.count, o = { v: 0 };
      el.textContent = "0";
      ST.create({ trigger: el, start: "top 92%", once: true, onEnter: function () { G.to(o, { v: end, duration: 1.8, ease: "power2.out", onUpdate: function () { el.textContent = Math.round(o.v).toLocaleString("en-US"); } }); } });
    });
  } else $$(".rv").forEach(function (e) { e.style.opacity = 1; e.style.transform = "none"; });

  /* ================= Interactive map ================= */
  var stage = $("#xStage"), layer = $("#xLayer"), ximg = $("#xImg"), spotsEl = $("#xSpots"), tip = $("#xTip"), xlens = $("#xLens");
  var S = { s: 1, tx: 0, ty: 0, baseW: 0, baseH: 0 }, fullLoaded = false, activeIdx = -1;
  var AR = 2560 / 1766;
  R.spots.forEach(function (sp, i) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "spot spot--" + (sp.kind === "expanded" ? "exp" : sp.kind === "person" ? "person" : "basic");
    b.style.left = sp.x + "%"; b.style.top = sp.y + "%"; b.style.width = sp.w + "%"; b.style.height = sp.h + "%";
    b.dataset.i = i; b.setAttribute("aria-label", sp.name + (sp.kind === "expanded" ? ", Expanded Profile" : sp.kind === "person" ? ", tech pioneer" : ""));
    spotsEl.appendChild(b);
  });
  var spotBtns = $$(".spot", spotsEl);
  // Never let the browser scroll the map box itself (focus/tap can do this); the map moves only via transform.
  stage.addEventListener("scroll", function () { stage.scrollLeft = 0; stage.scrollTop = 0; });
  spotsEl.addEventListener("focusin", function (e) {
    var b = e.target.closest(".spot"); if (!b) return;
    var r = b.getBoundingClientRect(), sr = stage.getBoundingClientRect();
    if (r.left < sr.left || r.right > sr.right || r.top < sr.top || r.bottom > sr.bottom) focusSpot(+b.dataset.i);
  });
  function fit() {
    var W = stage.clientWidth, H = stage.clientHeight;
    S.baseW = Math.min(W, H / AR); S.baseH = S.baseW * AR;
    layer.style.width = S.baseW + "px";
    S.s = 1; S.tx = (W - S.baseW) / 2; S.ty = (H - S.baseH) / 2; apply();
  }
  function clamp() {
    var W = stage.clientWidth, H = stage.clientHeight, w = S.baseW * S.s, h = S.baseH * S.s;
    S.tx = w <= W ? (W - w) / 2 : Math.min(0, Math.max(W - w, S.tx));
    S.ty = h <= H ? (H - h) / 2 : Math.min(0, Math.max(H - h, S.ty));
  }
  function apply() {
    clamp();
    layer.style.transform = "translate(" + S.tx + "px," + S.ty + "px) scale(" + S.s + ")";
    if (!fullLoaded && S.s > 1.5) { fullLoaded = true; var hi = new Image(); hi.onload = function () { ximg.src = hi.src; }; hi.src = R.mapFull; }
    if (!tip.hidden && activeIdx > -1) placeTip(activeIdx);
  }
  function zoomAt(f, cx, cy) {
    var ns = Math.max(1, Math.min(7, S.s * f)), k = ns / S.s;
    S.tx = cx - (cx - S.tx) * k; S.ty = cy - (cy - S.ty) * k; S.s = ns; apply();
  }
  function animateTo(ns, tx, ty, done) {
    var from = { s: S.s, tx: S.tx, ty: S.ty }, t0 = performance.now(), D = reduce ? 1 : 650;
    (function step(now) {
      var k = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3);
      S.s = from.s + (ns - from.s) * e; S.tx = from.tx + (tx - from.tx) * e; S.ty = from.ty + (ty - from.ty) * e; apply();
      if (k < 1) requestAnimationFrame(step); else if (done) done();
    })(t0);
  }
  function focusSpot(i, open) {
    var sp = R.spots[i], W = stage.clientWidth, H = stage.clientHeight, ns = Math.max(S.s, 3.2);
    var cx = (sp.x + sp.w / 2) / 100 * S.baseW * ns, cy = (sp.y + sp.h / 2) / 100 * S.baseH * ns;
    hideTip();
    animateTo(ns, W / 2 - cx, H / 2 - cy, function () { showTip(i); if (open) openSpot(i); });
  }
  fit();
  if (!ximg.complete) ximg.addEventListener("load", function () { if (S.s === 1 && tip.hidden) fit(); }, { once: true });
  window.addEventListener("resize", function () { var s = S.s; fit(); if (s > 1) zoomAt(s, stage.clientWidth / 2, stage.clientHeight / 2); });

  // pointer pan / pinch / click
  var ptrs = {}, start = null, moved = 0, downTarget = null, pinch = null;
  stage.addEventListener("pointerdown", function (e) {
    if (e.target.closest(".xtip, .xmap__ctrl")) return;
    ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
    downTarget = e.target.closest(".spot"); moved = 0;
    start = { x: e.clientX, y: e.clientY, tx: S.tx, ty: S.ty };
    var ids = Object.keys(ptrs);
    if (ids.length === 2) { var a = ptrs[ids[0]], b = ptrs[ids[1]]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), s: S.s }; }
    try { stage.setPointerCapture(e.pointerId); } catch (err) {}
  });
  stage.addEventListener("pointermove", function (e) {
    if (stage.classList.contains("lensing")) moveLens(e);
    if (!ptrs[e.pointerId]) return;
    ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
    var ids = Object.keys(ptrs);
    if (ids.length === 2 && pinch) {
      var a = ptrs[ids[0]], b = ptrs[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y), r = stage.getBoundingClientRect();
      zoomAt((pinch.s * d / pinch.d) / S.s, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top); moved = 99; return;
    }
    var dx = e.clientX - start.x, dy = e.clientY - start.y; moved = Math.max(moved, Math.abs(dx) + Math.abs(dy));
    if (moved > 4) { stage.classList.add("dragging"); S.tx = start.tx + dx; S.ty = start.ty + dy; apply(); hint(); }
  });
  function endPtr(e) {
    if (!ptrs[e.pointerId]) return;
    delete ptrs[e.pointerId]; pinch = null; stage.classList.remove("dragging");
    if (moved < 5 && downTarget) { var i = +downTarget.dataset.i; showTip(i); if (R.spots[i].kind !== "basic" && e.pointerType === "mouse") { /* card first; profile on button */ } }
    else if (moved < 5 && !downTarget) hideTip();
    if (Object.keys(ptrs).length === 1) { var id = Object.keys(ptrs)[0]; start = { x: ptrs[id].x, y: ptrs[id].y, tx: S.tx, ty: S.ty }; }
  }
  stage.addEventListener("pointerup", endPtr);
  stage.addEventListener("pointercancel", endPtr);
  stage.addEventListener("dblclick", function (e) { if (e.target.closest(".xtip, .xmap__ctrl")) return; var r = stage.getBoundingClientRect(); zoomAt(2, e.clientX - r.left, e.clientY - r.top); });
  stage.addEventListener("wheel", function (e) {
    if (!(e.ctrlKey || e.metaKey)) { hintShow("Hold Ctrl (or ⌘) and scroll to zoom, or use + and −"); return; }
    e.preventDefault(); var r = stage.getBoundingClientRect(); zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - r.left, e.clientY - r.top);
  }, { passive: false });
  stage.addEventListener("keydown", function (e) {
    var W = stage.clientWidth / 2, H = stage.clientHeight / 2, step = 60;
    if (e.key === "+" || e.key === "=") zoomAt(1.4, W, H); else if (e.key === "-") zoomAt(1 / 1.4, W, H);
    else if (e.key === "ArrowLeft") { S.tx += step; apply(); } else if (e.key === "ArrowRight") { S.tx -= step; apply(); }
    else if (e.key === "ArrowUp") { S.ty += step; apply(); } else if (e.key === "ArrowDown") { S.ty -= step; apply(); }
    else if (e.key === "Enter" && e.target.classList.contains("spot")) { showTip(+e.target.dataset.i); }
    else return;
    e.preventDefault();
  });
  $("#zIn").addEventListener("click", function () { zoomAt(1.5, stage.clientWidth / 2, stage.clientHeight / 2); });
  $("#zOut").addEventListener("click", function () { zoomAt(1 / 1.5, stage.clientWidth / 2, stage.clientHeight / 2); });
  $("#zFit").addEventListener("click", function () { hideTip(); animateTo(1, (stage.clientWidth - S.baseW) / 2, (stage.clientHeight - S.baseH) / 2); });
  var lensBtn = $("#zLens");
  lensBtn.addEventListener("click", function () {
    var on = lensBtn.getAttribute("aria-pressed") !== "true";
    lensBtn.setAttribute("aria-pressed", on); stage.classList.toggle("lensing", on);
    if (on && !fullLoaded) { fullLoaded = true; var hi = new Image(); hi.onload = function () { ximg.src = hi.src; }; hi.src = R.mapFull; }
    hintShow(on ? "Magnifier on: move over the map" : "Magnifier off");
  });
  function moveLens(e) {
    var r = layer.getBoundingClientRect(), sr = stage.getBoundingClientRect(), Z = 2.6, h = 105;
    var x = e.clientX - r.left, y = e.clientY - r.top;
    xlens.style.left = (e.clientX - sr.left - h) + "px"; xlens.style.top = (e.clientY - sr.top - h) + "px";
    xlens.style.backgroundImage = "url('" + (fullLoaded ? R.mapFull : ximg.src) + "')";
    xlens.style.backgroundSize = r.width * Z + "px " + r.height * Z + "px";
    xlens.style.backgroundPosition = (-x * Z + h) + "px " + (-y * Z + h) + "px";
  }
  var hintEl = $("#xHint"), hintT;
  function hint() { hintEl.style.opacity = 0; }
  function hintShow(m) { hintEl.textContent = m; hintEl.style.opacity = 1; clearTimeout(hintT); hintT = setTimeout(function () { hintEl.style.opacity = 0; }, 2600); }

  // tooltip card
  function social(u) { return /linkedin/.test(u) ? "in" : /facebook/.test(u) ? "f" : /twitter|x\.com/.test(u) ? "X" : /youtube/.test(u) ? "▶" : "↗"; }
  function tipHTML(i) {
    var sp = R.spots[i];
    if (sp.kind === "person") {
      return '<button class="xtip__x" aria-label="Close">×</button><div class="xtip__head">' + (sp.img ? '<img src="' + IMG + sp.img + '" alt="">' : "") + '<div><span class="xtip__k">Tech pioneer</span><h4>' + esc(sp.name) + "</h4></div></div><p>" + esc(sp.role) + '</p><div class="xtip__row"><button class="btn btn--cta btn--sm" data-open="' + i + '">Bio &amp; video</button></div>';
    }
    if (sp.kind === "expanded") {
      return '<button class="xtip__x" aria-label="Close">×</button><div class="xtip__head">' + (sp.adspace ? '<img src="' + IMG + sp.adspace + '" alt="">' : "") + '<div><span class="xtip__k">Expanded Profile</span><h4>' + esc(sp.name) + "</h4></div></div><p>" + esc((sp.address || []).join(", ")) + (sp.phone ? "<br>Tel: " + esc(sp.phone) : "") + '</p><div class="xtip__row"><button class="btn btn--cta btn--sm" data-open="' + i + '">Open profile</button>' + (sp.url ? '<a class="btn btn--line btn--sm" href="' + esc(sp.url) + '" target="_blank" rel="noopener">Website ↗</a>' : "") + "</div>";
    }
    return '<button class="xtip__x" aria-label="Close">×</button><span class="xtip__k">On the ' + esc(R.name) + ' map</span><h4>' + esc(sp.name) + "</h4><p>" + esc(sp.domain || "") + '</p><div class="xtip__row">' + (sp.url ? '<a class="btn btn--ink btn--sm" href="' + esc(sp.url) + '" target="_blank" rel="noopener">Visit website ↗</a>' : "") + '</div><span class="xtip__up">Basic listing. With an Expanded Profile, this logo would open a full company page. <a href="#profile">See how</a></span>';
  }
  function showTip(i) {
    activeIdx = i; tip.innerHTML = tipHTML(i); tip.hidden = false;
    spotBtns.forEach(function (b, k) { b.classList.toggle("is-active", k === i); });
    $$("#xList button").forEach(function (b) { b.classList.toggle("is-active", b.dataset.name === R.spots[i].name); });
    placeTip(i);
  }
  function placeTip(i) {
    if (window.innerWidth <= 640) { tip.style.left = ""; tip.style.top = ""; return; }
    var b = spotBtns[i].getBoundingClientRect(), sr = stage.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
    var x = b.right - sr.left + 12, y = b.top - sr.top + b.height / 2 - th / 2;
    if (x + tw > sr.width - 66) x = b.left - sr.left - tw - 12;
    x = Math.max(10, Math.min(sr.width - tw - 10, x)); y = Math.max(10, Math.min(sr.height - th - 10, y));
    tip.style.left = x + "px"; tip.style.top = y + "px";
  }
  function hideTip() { tip.hidden = true; activeIdx = -1; spotBtns.forEach(function (b) { b.classList.remove("is-active"); }); }
  tip.addEventListener("click", function (e) {
    if (e.target.closest(".xtip__x")) { hideTip(); return; }
    var o = e.target.closest("[data-open]"); if (o) openSpot(+o.dataset.open);
  });

  // side list + search
  var list = $("#xList"), seen = {};
  var items = [];
  R.spots.forEach(function (sp, i) { if (seen[sp.name]) return; seen[sp.name] = 1; items.push({ i: i, sp: sp }); });
  items.sort(function (a, b) { var w = { expanded: 0, person: 1, basic: 2 }; return (w[a.sp.kind] - w[b.sp.kind]) || a.sp.name.localeCompare(b.sp.name); });
  list.innerHTML = items.map(function (it) {
    var k = it.sp.kind === "expanded" ? "Profile" : it.sp.kind === "person" ? "Pioneer" : "";
    return '<li><button type="button" class="k-' + (it.sp.kind === "expanded" ? "exp" : it.sp.kind) + '" data-i="' + it.i + '" data-name="' + esc(it.sp.name) + '"><i></i>' + esc(it.sp.name) + (k ? "<small>" + k + "</small>" : "") + "</button></li>";
  }).join("");
  list.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; focusSpot(+b.dataset.i); if (window.innerWidth <= 1100) stage.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); });
  $("#xFind").addEventListener("input", function () {
    var q = this.value.trim().toLowerCase(), xm = $(".xmap");
    $$("li", list).forEach(function (li) { li.hidden = q && li.textContent.toLowerCase().indexOf(q) < 0; });
    xm.classList.toggle("find-on", !!q);
    spotBtns.forEach(function (b, k) { b.classList.toggle("is-match", !!q && R.spots[k].name.toLowerCase().indexOf(q) > -1); });
  });

  /* ================= Profile modal ================= */
  var pModal = $("#pModal"), pBody = $("#pBody"), lastFocus;
  function ytBtn(id) { return id ? '<button class="ep__vid" type="button" data-yt="' + esc(id) + '"><img src="https://i.ytimg.com/vi/' + esc(id) + '/hqdefault.jpg" alt="" loading="lazy"><span aria-label="Play video"></span></button>' : ""; }
  function openSpot(i) {
    var sp = R.spots[i], h;
    if (sp.kind === "person") {
      h = '<div class="ep"><div class="ep__left">' + (sp.img ? '<img class="ep__ad" src="' + IMG + sp.img + '" alt="' + esc(sp.name) + '">' : "") + '<span class="ep__k">Tech pioneer on the ' + esc(R.name) + ' map</span><h3 id="pmName">' + esc(sp.name) + '</h3><p class="ep__addr">' + esc(sp.role) + (sp.born ? "<br><b>Born:</b> " + esc(sp.born) : "") + "</p>" + (sp.more ? '<a class="btn btn--line btn--sm" href="' + esc(sp.more) + '" target="_blank" rel="noopener">Read more ↗</a>' : "") + '</div><div class="ep__right"><p>' + esc(sp.bio) + "</p>" + ytBtn(sp.video) + "</div></div>";
    } else if (sp.kind === "expanded") {
      h = '<div class="ep"><div class="ep__left">' + (sp.adspace ? '<img class="ep__ad" src="' + IMG + sp.adspace + '" alt="' + esc(sp.name) + ' ad space on the map">' : "") + '<span class="ep__k">Expanded Profile</span><h3 id="pmName">' + esc(sp.name) + '</h3><p class="ep__addr">' + esc((sp.address || []).join(", ")) + (sp.phone ? "<br>Tel: " + esc(sp.phone) : "") + "</p>" +
        (sp.social && sp.social.length ? '<div class="ep__social">' + sp.social.map(function (u) { return '<a href="' + esc(u) + '" target="_blank" rel="noopener" aria-label="Social link">' + social(u) + "</a>"; }).join("") + "</div>" : "") +
        (sp.links && sp.links.length ? '<ul class="ep__links">' + sp.links.map(function (l) { return '<li><a href="' + esc(l.u) + '" target="_blank" rel="noopener">' + esc(l.t) + "</a></li>"; }).join("") + "</ul>" : "") +
        (sp.url ? '<a class="btn btn--ink btn--sm" href="' + esc(sp.url) + '" target="_blank" rel="noopener">Visit website ↗</a>' : "") +
        '</div><div class="ep__right"><p>' + esc(sp.about) + "</p>" + (sp.photos && sp.photos.length ? '<div class="ep__gal">' + sp.photos.map(function (p) { return '<img src="' + IMG + p + '" alt="" loading="lazy">'; }).join("") + "</div>" : "") + ytBtn(sp.video) +
        '<div class="ep__note">This is what a Gold or Platinum sponsor gets when someone clicks their logo. <a href="#packages" data-close>Get an Expanded Profile →</a></div></div></div>';
    } else { showTip(i); return; }
    pBody.innerHTML = h; lastFocus = document.activeElement;
    pModal.classList.add("open"); pModal.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
    setTimeout(function () { $(".x", pModal).focus(); }, 60);
  }
  pBody.addEventListener("click", function (e) {
    var v = e.target.closest("[data-yt]"); if (!v) return;
    v.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.dataset.yt) + '?autoplay=1&rel=0" title="Company video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
  });
  $$("[data-open-spot]").forEach(function (b) { b.addEventListener("click", function () { openSpot(+b.dataset.openSpot); }); });

  function closeModals() {
    $$(".modal.open").forEach(function (m) { m.classList.remove("open"); m.setAttribute("aria-hidden", "true"); });
    pBody.innerHTML = pBody.innerHTML.replace(/<iframe[^>]*><\/iframe>/g, "");
    document.body.style.overflow = ""; if (lastFocus) lastFocus.focus();
  }
  document.addEventListener("click", function (e) { if (e.target.closest("[data-close]")) closeModals(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeModals(); hideTip(); setSheet(false); } });

  /* ================= Poster maker ================= */
  var mkCo = $("#mkCo"), mkTag = $("#mkTag"), outTag = $("#mkOutTag"), heroYouTag = $("#heroImprint .imprint__slide--you small");
  function updMaker() {
    var c = mkCo.value.trim(), t = mkTag.value.trim();
    setCompany(c || CO);
    var tg = t || "Your message · your website · 365 days a year";
    outTag.textContent = tg; if (heroYouTag) heroYouTag.textContent = tg;
    $$(".js-co-input").forEach(function (i) { if (!i.dataset.touched) i.value = c || CO; });
  }
  mkCo.addEventListener("input", updMaker); mkTag.addEventListener("input", updMaker);
  $$(".js-co-input").forEach(function (i) { i.addEventListener("input", function () { i.dataset.touched = 1; }); });
  updMaker();

  /* ================= Packages ================= */
  var DISC = { 1: 0, 2: .10, 3: .20 }, adMaps = $("#adMaps");
  function st() {
    var t = $("input[name=tier]:checked"), y = +$("input[name=yrs]:checked").value, d = DISC[y], per = +t.dataset.price * (1 - d), adds = [], total = per;
    $$(".addons input").forEach(function (c) { if (c.checked && !c.disabled) { total += +c.dataset.price; adds.push([c.closest(".addon").querySelector("b").textContent, +c.dataset.price]); } });
    return { tier: t.dataset.name, key: t.value, base: +t.dataset.price, per: per, years: y, d: d, adds: adds, total: total };
  }
  var lastTotal = null;
  function upd() {
    var s = st(), basic = s.key === "basic";
    adMaps.disabled = basic; if (basic) adMaps.checked = false; adMaps.closest(".addon").classList.toggle("disabled", basic);
    if (basic) s = st();
    $$(".js-tp").forEach(function (b) { b.textContent = money(+b.dataset.base * (1 - s.d)); });
    var L = "<div><dt>Map</dt><dd>" + esc(R.name) + " 2028</dd></div><div><dt>" + esc(s.tier) + "</dt><dd>" + money(s.per) + "/yr</dd></div>";
    if (s.years > 1) L += "<div><dt>" + s.years + "-year commitment</dt><dd>save " + Math.round(s.d * 100) + "%</dd></div>";
    $("#rLines").innerHTML = L;
    var el = $("#sumTotal");
    if (hasG && !reduce && lastTotal !== null && lastTotal !== s.total) { var o = { v: lastTotal }; G.to(o, { v: s.total, duration: .5, ease: "power2.out", onUpdate: function () { el.textContent = money(o.v); } }); }
    else el.textContent = money(s.total);
    lastTotal = s.total;
    $("#sumNote").innerHTML = s.years > 1 ? "Then <b>" + money(s.per) + "/yr</b> for years 2" + (s.years === 3 ? "–3" : "") + ", locked in" : "About <b>" + money2(s.total / 365) + " a day</b> to be on the wall all year";
  }
  function money2(n) { return "$" + n.toFixed(2); }
  $$("input[name=tier], input[name=yrs], .addons input").forEach(function (i) { i.addEventListener("change", upd); });
  upd();

  var rModal = $("#rModal");
  $("#reserveBtn").addEventListener("click", function () {
    var s = st(); lastFocus = document.activeElement;
    $("#rmSum").textContent = s.tier + " · " + money(s.total) + " first year" + (s.years > 1 ? " · " + s.years + "-year commitment (save " + Math.round(s.d * 100) + "%)" : "") + (s.adds.length ? " · incl. " + s.adds.map(function (a) { return a[0]; }).join(", ") : "");
    $(".rm__form", rModal).hidden = false; $(".rm__ok", rModal).hidden = true;
    rModal.classList.add("open"); rModal.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
    setTimeout(function () { var f = $$("#reserveForm input").filter(function (i) { return !i.value; })[0]; (f || $("#reserveForm button")).focus(); }, 80);
  });
  function valid(form) {
    var ok = true;
    $$("input[required]", form).forEach(function (i) { var bad = !i.value.trim() || (i.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value)); i.classList.toggle("invalid", bad); if (bad && ok) { i.focus(); ok = false; } });
    return ok;
  }
  $("#reserveForm").addEventListener("submit", function (e) { e.preventDefault(); if (!valid(this)) return; $(".rm__form", rModal).hidden = true; $(".rm__ok", rModal).hidden = false; });
  $("#leadForm").addEventListener("submit", function (e) { e.preventDefault(); if (!valid(this)) return; $(".form__ok", this).hidden = false; });
  $$("[data-interest]").forEach(function (a) { a.addEventListener("click", function () { var s = $("#leadInterest"); $$("option", s).forEach(function (o) { if (o.textContent === a.dataset.interest) s.value = o.value; }); }); });

  /* ================= Directory ================= */
  var dItems = $$("#dList li"), dNone = $("#dNone"), dList = $("#dList"), dMore = null;
  dItems.forEach(function (li) { li.dataset.t = li.textContent; });
  if (dItems.length > 40) {
    dList.classList.add("collapsed");
    dMore = document.createElement("button"); dMore.type = "button"; dMore.className = "btn btn--line dmore";
    dMore.textContent = "Show all " + dItems.length + " participants";
    dMore.addEventListener("click", function () { dList.classList.remove("collapsed"); dMore.hidden = true; if (ST) ST.refresh(); });
    dList.after(dMore);
  }
  $("#dFind").addEventListener("input", function () {
    var q = this.value.trim().toLowerCase(), n = 0;
    if (q && dMore) { dList.classList.remove("collapsed"); dMore.hidden = true; }
    dItems.forEach(function (li) {
      var t = li.dataset.t, i = t.toLowerCase().indexOf(q), m = !q || i > -1;
      li.classList.toggle("hide", !m); if (m) n++;
      li.innerHTML = q && i > -1 ? esc(t.slice(0, i)) + "<mark>" + esc(t.slice(i, i + q.length)) + "</mark>" + esc(t.slice(i + q.length)) : esc(t);
    });
    dNone.hidden = n > 0;
  });

  /* ================= Buy / preview ================= */
  $("#buyBtn").addEventListener("click", function () { toast("Prototype: this adds the 2027 " + R.name + " poster to the cart"); });
  $("#previewBtn").addEventListener("click", function (e) { e.preventDefault(); toast("The 2028 " + R.name + " preview will be posted here in January"); });

  /* ================= Sticky ================= */
  var sticky = $("#sticky");
  function stickyCheck() {
    var vh = window.innerHeight, past = hero.getBoundingClientRect().bottom < 0;
    var avoid = ["#packages", "#contact", "#explore"].some(function (s) { var r = $(s).getBoundingClientRect(); return r.top < vh * .75 && r.bottom > vh * .25; });
    sticky.classList.toggle("show", past && !avoid && !sheet.classList.contains("open"));
  }
  onScroll();
  window.addEventListener("load", function () { if (ST) ST.refresh(); if (S.s === 1 && tip.hidden) fit(); });
})();
