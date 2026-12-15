/* Silicon Maps: regional map page template (v2: map first, three paths, fewer moving parts) */
(function () {
  "use strict";
  var R = window.REGION || { spots: [], dir: [], logos: {} };
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var IMG = "../images/r/";
  var money = function (n) { return "$" + Math.round(n).toLocaleString("en-US"); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var norm = function (s) { return String(s || "").toLowerCase().replace(/[^a-z0-9]/g, ""); };
  document.documentElement.classList.add("js");

  var toastT;
  function toast(m) { var t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("show"); }, 2800); }

  /* ================= Personalization (?co=Company&logo=URL&tag=Text) ================= */
  var qs = new URLSearchParams(location.search);
  var CO = (qs.get("co") || qs.get("company") || "").trim().slice(0, 40);
  var TAG = (qs.get("tag") || "").trim().slice(0, 80);
  var LOGO = "";
  var qLogo = (qs.get("logo") || "").trim();
  if (/^https?:\/\//i.test(qLogo) || /^\.\.\/images\//.test(qLogo)) LOGO = qLogo;
  if (!LOGO && CO) { // company already in Silicon Maps' data: use its real logo from the map
    var k = norm(CO), hit = Object.keys(R.logos || {}).filter(function (n) { var m = norm(n); return m === k || (k.length > 3 && (m.indexOf(k) === 0 || k.indexOf(m) === 0)); })[0];
    if (hit) LOGO = "../images/" + R.logos[hit];
  }
  function paint(co, tag, logo) {
    $$(".js-co").forEach(function (e) { e.textContent = co || "Your Company"; });
    $$(".js-tag").forEach(function (e) { e.textContent = tag || "Your message · your website"; });
    $$(".js-co-logo").forEach(function (im) {
      if (logo) { im.src = logo; im.hidden = false; } else { im.hidden = true; im.removeAttribute("src"); }
      im.parentNode.classList.toggle("has-logo", !!logo);
    });
  }
  var state = { co: CO, tag: TAG, logo: LOGO };
  paint(state.co, state.tag, state.logo);
  if (CO) {
    $("#hello").hidden = false; $("#helloCo").textContent = CO;
    $$(".js-co-input").forEach(function (i) { i.value = CO; });
    $("#mkCo").value = CO;
    if (TAG) $("#mkTag").value = TAG;
  }

  /* ================= Nav ================= */
  var nav = $("#nav"), hero = $(".hero");
  function onScroll() { nav.classList.toggle("is-light", hero.getBoundingClientRect().bottom < 70); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  var burger = $("#burger"), sheet = $("#sheet");
  function setSheet(open) { sheet.classList.toggle("open", open); sheet.setAttribute("aria-hidden", !open); burger.setAttribute("aria-expanded", open); }
  burger.addEventListener("click", function () { setSheet(!sheet.classList.contains("open")); });
  sheet.addEventListener("click", function (e) { if (e.target.closest("a, button")) setSheet(false); });

  /* ================= Hero: sponsor imprints (poster + large view), lens ================= */
  (function heroPoster() {
    var small = $$("#heroImprint .imprint__slide"), nameEl = $("#impName");
    var names = (R.imprints || []).concat(["you"]), i = 0;
    function show(k) {
      small.forEach(function (s, j) { s.classList.toggle("is-on", j === k); });
      if (nameEl) nameEl.textContent = names[k] === "you" ? (state.co ? state.co + " (your company)" : "Your company could be next") : names[k];
    }
    // personalized visitors see their own imprint every other slide
    var seq = [], you = names.length - 1;
    for (var n = 0; n < you; n++) { if (CO) seq.push(you); seq.push(n); }
    if (!CO) seq.push(you);
    var p = 0; show(seq[0]);
    if (!reduce && seq.length > 1) setInterval(function () { p = (p + 1) % seq.length; show(seq[p]); }, 3600);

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

  /* ================= Interactive map ================= */
  var stage = $("#xStage"), layer = $("#xLayer"), ximg = $("#xImg"), spotsEl = $("#xSpots"), tip = $("#xTip"), xlens = $("#xLens");
  var S = { s: 1, tx: 0, ty: 0, baseW: 0, baseH: 0 }, fullLoaded = false, activeIdx = -1;
  var AR = 2560 / 1766, zoomEl = $("#xZoom");
  var IND = {}; (R.dir || []).forEach(function (c) { IND[c.name] = (c.ind + " " + c.tags.join(" ")).toLowerCase(); });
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
    zoomEl.textContent = Math.round(S.s * 100) + "%";
    if (!fullLoaded && S.s > 1.5) { fullLoaded = true; var hi = new Image(); hi.onload = function () { ximg.src = hi.src; }; hi.src = R.mapFull; }
    if (!tip.hidden && activeIdx > -1) placeTip(activeIdx);
  }
  function zoomAt(f, cx, cy) {
    var ns = Math.max(1, Math.min(12, S.s * f)), k = ns / S.s;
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
    var sp = R.spots[i], W = stage.clientWidth, H = stage.clientHeight, ns = Math.max(S.s, 4);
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
    $$("li", list).forEach(function (li) { var n = li.firstChild.dataset.name; li.hidden = q && (n + " " + (IND[n] || "")).toLowerCase().indexOf(q) < 0; });
    xm.classList.toggle("find-on", !!q);
    spotBtns.forEach(function (b, k) { var n = R.spots[k].name; b.classList.toggle("is-match", !!q && (n + " " + (IND[n] || "")).toLowerCase().indexOf(q) > -1); });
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

  /* ================= Poster preview (logo upload / name / tagline) ================= */
  var mkCo = $("#mkCo"), mkTag = $("#mkTag"), mkLogo = $("#mkLogo"), upURL = null;
  function updMaker() {
    state.co = mkCo.value.trim() || CO; state.tag = mkTag.value.trim() || TAG;
    paint(state.co, state.tag, state.logo);
    $$(".js-co-input").forEach(function (i) { if (!i.dataset.touched) i.value = state.co; });
  }
  mkCo.addEventListener("input", function () {
    if (!upURL) { // auto-use the company's real logo if it is already on the map
      var k = norm(mkCo.value), hit = k.length > 2 && Object.keys(R.logos || {}).filter(function (n) { return norm(n) === k; })[0];
      state.logo = hit ? "../images/" + R.logos[hit] : (mkCo.value.trim() ? "" : LOGO);
    }
    updMaker();
  });
  mkTag.addEventListener("input", updMaker);
  mkLogo.addEventListener("change", function () {
    var f = mkLogo.files && mkLogo.files[0]; if (!f) return;
    if (!/^image\//.test(f.type)) { toast("Please choose an image file"); return; }
    if (upURL) URL.revokeObjectURL(upURL);
    upURL = URL.createObjectURL(f); state.logo = upURL; updMaker();
    $(".maker__drop b").textContent = "Logo added: " + f.name.slice(0, 28);
  });
  $$(".js-co-input").forEach(function (i) { i.addEventListener("input", function () { i.dataset.touched = 1; }); });

  /* ================= Packages ================= */
  var DISC = { 1: 0, 2: .10, 3: .20 }, adMaps = $("#adMaps");
  function st() {
    var t = $("input[name=tier]:checked"), y = +$("input[name=yrs]:checked").value, d = DISC[y], per = +t.dataset.price * (1 - d), adds = [], total = per;
    $$(".addons input").forEach(function (c) { if (c.checked && !c.disabled) { total += +c.dataset.price; adds.push(c.closest(".addon").querySelector("b").textContent); } });
    return { tier: t.dataset.name, key: t.value, per: per, years: y, d: d, adds: adds, total: total };
  }
  function upd() {
    var s = st(), basic = s.key === "basic";
    adMaps.disabled = basic; if (basic) adMaps.checked = false; adMaps.closest(".addon").classList.toggle("disabled", basic);
    if (basic) s = st();
    $$(".js-tp").forEach(function (b) { b.textContent = money(+b.dataset.base * (1 - s.d)); });
    var L = "<div><dt>Map</dt><dd>" + esc(R.name) + " 2028</dd></div><div><dt>" + esc(s.tier) + "</dt><dd>" + money(s.per) + "/yr</dd></div>";
    if (s.years > 1) L += "<div><dt>" + s.years + "-year commitment</dt><dd>save " + Math.round(s.d * 100) + "%</dd></div>";
    $("#rLines").innerHTML = L;
    $("#sumTotal").textContent = money(s.total);
    $("#sumNote").innerHTML = s.years > 1 ? "Then <b>" + money(s.per) + "/yr</b> " + (s.years === 3 ? "in years 2 and 3" : "in year 2") + ", price locked in" : "About <b>$" + (s.total / 365).toFixed(2) + " a day</b> for a full year on the wall";
  }
  $$("input[name=tier], input[name=yrs], .addons input").forEach(function (i) { i.addEventListener("change", upd); });
  upd();

  function openModal(m, focusSel) {
    lastFocus = document.activeElement;
    m.classList.add("open"); m.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
    setTimeout(function () { var f = focusSel && $$(focusSel, m).filter(function (i) { return !i.value; })[0]; (f || $(".x", m)).focus(); }, 80);
  }
  var rModal = $("#rModal");
  $("#reserveBtn").addEventListener("click", function () {
    var s = st();
    $("#rmSum").textContent = s.tier + " · " + money(s.total) + " first year" + (s.years > 1 ? " · " + s.years + "-year commitment (save " + Math.round(s.d * 100) + "%)" : "") + (s.adds.length ? " · incl. " + s.adds.join(", ") : "");
    $(".rm__form", rModal).hidden = false; $(".rm__ok", rModal).hidden = true;
    openModal(rModal, "#reserveForm input");
  });
  function valid(form) {
    var ok = true;
    $$("input[required]", form).forEach(function (i) { var bad = !i.value.trim() || (i.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value)); i.classList.toggle("invalid", bad); if (bad && ok) { i.focus(); ok = false; } });
    return ok;
  }
  $("#reserveForm").addEventListener("submit", function (e) { e.preventDefault(); if (!valid(this)) return; $(".rm__form", rModal).hidden = true; $(".rm__ok", rModal).hidden = false; });
  $("#leadForm").addEventListener("submit", function (e) { e.preventDefault(); if (!valid(this)) return; $(".form__ok", this).hidden = false; });
  $$("[data-interest]").forEach(function (a) { a.addEventListener("click", function () { var s = $("#leadInterest"); $$("option", s).forEach(function (o) { if (o.textContent === a.dataset.interest) s.value = o.value; }); }); });

  /* ================= Schedule a call ================= */
  var sModal = $("#sModal"), sDays = $("#sDays"), sTimes = $("#sTimes"), pick = { d: null, t: null };
  (function buildDays() {
    var d = new Date(), out = [], names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], mon = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    while (out.length < 5) { d.setDate(d.getDate() + 1); if (d.getDay() % 6) out.push(names[d.getDay()] + "|" + mon[d.getMonth()] + " " + d.getDate()); }
    sDays.innerHTML = out.map(function (x, i) { var p = x.split("|"); return '<button type="button" class="slot" role="radio" aria-checked="false" data-v="' + p[0] + ", " + p[1] + '">' + p[0] + "<small>" + p[1] + "</small></button>"; }).join("");
    sTimes.innerHTML = ["9:00 am", "10:30 am", "1:00 pm", "2:30 pm", "4:00 pm"].map(function (t) { return '<button type="button" class="slot" role="radio" aria-checked="false" data-v="' + t + '">' + t + "</button>"; }).join("");
  })();
  function choose(wrap, key, e) { var b = e.target.closest(".slot"); if (!b) return; $$(".slot", wrap).forEach(function (x) { x.setAttribute("aria-checked", x === b); }); pick[key] = b.dataset.v; }
  sDays.addEventListener("click", function (e) { choose(sDays, "d", e); });
  sTimes.addEventListener("click", function (e) { choose(sTimes, "t", e); });
  $$("[data-schedule]").forEach(function (b) { b.addEventListener("click", function () { $(".sm__form", sModal).hidden = false; $(".sm__ok", sModal).hidden = true; openModal(sModal); }); });
  $("#scheduleForm").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!pick.d || !pick.t) { toast("Please pick a day and a time"); return; }
    if (!valid(this)) return;
    $("#sOkTxt").textContent = pick.d + " at " + pick.t + " Pacific Time. A calendar invite is on its way to " + this.email.value + ".";
    $(".sm__form", sModal).hidden = true; $(".sm__ok", sModal).hidden = false;
  });

  /* ================= Company directory ================= */
  var D = R.dir || [], dGrid = $("#dGrid"), dFind = $("#dFind"), dCount = $("#dCount"), dNone = $("#dNone"), dMore = $("#dMore"), ind = "", limit = 12;
  function hl(text, q) { if (!q) return esc(text); var i = text.toLowerCase().indexOf(q); return i < 0 ? esc(text) : esc(text.slice(0, i)) + "<mark>" + esc(text.slice(i, i + q.length)) + "</mark>" + esc(text.slice(i + q.length)); }
  function initials(n) { return n.split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase(); }
  function renderDir() {
    var q = dFind.value.trim().toLowerCase();
    var res = D.filter(function (c) {
      if (ind && c.ind !== ind) return false;
      if (!q) return true;
      return (c.name + " " + c.ind + " " + c.tags.join(" ")).toLowerCase().indexOf(q) > -1;
    });
    var shown = (q || ind) ? res : res.slice(0, limit);
    dGrid.innerHTML = shown.map(function (c) {
      return '<article class="dc' + (c.profile ? " dc--pro" : "") + '">' +
        '<div class="dc__top">' + (c.logo ? '<img class="dc__logo" src="../images/' + c.logo + '" alt="" loading="lazy">' : '<span class="dc__ini" aria-hidden="true">' + esc(initials(c.name)) + "</span>") +
        '<div><div class="dc__name">' + hl(c.name, q) + "</div>" + (c.ind ? '<span class="dc__ind">' + esc(c.ind) + "</span>" : "") + "</div></div>" +
        (c.tags.length ? '<div class="dc__tags">' + c.tags.map(function (t) { return "<span>" + hl(t, q) + "</span>"; }).join("") + "</div>" : "") +
        '<div class="dc__row">' + (c.profile ? '<span class="dc__badge">Expanded Profile</span><button class="btn btn--cta btn--sm" type="button" data-prof="' + c.spot + '">View profile</button>'
          : c.spot !== null && c.spot !== undefined ? '<button class="btn btn--line btn--sm" type="button" data-onmap="' + c.spot + '">Show on map</button>' + (c.url ? '<a class="btn btn--line btn--sm" href="' + esc(c.url) + '" target="_blank" rel="noopener">Website ↗</a>' : "")
          : '<span class="dc__badge" style="color:var(--mute)">On the map</span>') + "</div></article>";
    }).join("");
    dCount.textContent = (q || ind) ? res.length + (res.length === 1 ? " match" : " matches") : "All listed companies";
    dNone.hidden = res.length > 0;
    dMore.parentNode.hidden = !!(q || ind) || res.length <= limit;
    dMore.textContent = "Show more companies";
  }
  dFind.addEventListener("input", renderDir);
  $("#dChips").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    ind = b.dataset.ind; $$("#dChips button").forEach(function (x) { x.classList.toggle("is-on", x === b); }); renderDir();
  });
  dMore.addEventListener("click", function () { limit = 9999; renderDir(); });
  dGrid.addEventListener("click", function (e) {
    var p = e.target.closest("[data-prof]"); if (p) { openSpot(+p.dataset.prof); return; }
    var m = e.target.closest("[data-onmap]"); if (m) { $("#explore").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); setTimeout(function () { focusSpot(+m.dataset.onmap); }, reduce ? 0 : 650); }
  });
  renderDir();

  /* ================= Buy / preview ================= */
  $$("[data-buy]").forEach(function (b) { b.addEventListener("click", function () { toast("Prototype: “" + b.dataset.buy + "” would be added to the cart"); }); });

  /* ================= Smooth accordions (FAQ + About the Map) ================= */
  $$(".acc details").forEach(function (d) {
    var sum = $("summary", d), body = $(".acc__body", d); if (!body) return;
    sum.addEventListener("click", function (e) {
      if (reduce) return;
      e.preventDefault();
      if (d.open) {
        body.style.height = body.scrollHeight + "px"; body.offsetHeight; body.style.height = "0px";
        d.classList.add("closing");
        body.addEventListener("transitionend", function f() { body.removeEventListener("transitionend", f); d.open = false; d.classList.remove("closing"); body.style.height = ""; });
      } else {
        d.open = true; body.style.height = "0px"; body.offsetHeight; body.style.height = body.scrollHeight + "px";
        body.addEventListener("transitionend", function f() { body.removeEventListener("transitionend", f); body.style.height = ""; });
      }
    });
  });

  /* ================= Analytics hook: clicks to company websites ================= */
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[data-out]"); if (!a) return;
    if (window.gtag) window.gtag("event", "outbound_click", { company: a.dataset.out, url: a.href, region: R.name });
  });
})();
