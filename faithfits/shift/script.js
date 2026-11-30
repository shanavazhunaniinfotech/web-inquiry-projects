/* FaithFits — "A Shift in Scripture" */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var IMG = "../images/";
  var PRICE = 120;

  /* ------------------------------------------------------------------ */
  /* Calling colors (names + verses match faithfitswear.com's sets)      */
  /* ------------------------------------------------------------------ */
  var COLORS = [
    { key: "navy",     word: "Anchored",  color: "Navy Blue",     short: "Navy",     hex: "#1f2a48", ref: "Hebrews 6:19",        abbr: "HEB 6:19",   verse: "Which hope we have as an anchor of the soul, both sure and stedfast.", meaning: "When the floor gets chaotic, your hope holds steady." },
    { key: "maroon",   word: "Chosen",    color: "Maroon",        short: "Maroon",   hex: "#6b1d2c", ref: "1 Peter 2:9",         abbr: "1 PET 2:9",  verse: "But ye are a chosen generation, a royal priesthood.", meaning: "You were picked on purpose, for this work and for these people." },
    { key: "ceil",     word: "Covered",   color: "Ceil Blue",     short: "Ceil Blue",hex: "#6fa0d6", ref: "Psalm 91:4",          abbr: "PS 91:4",    verse: "He shall cover thee with his feathers, and under his wings shalt thou trust.", meaning: "On the longest night shift, you are not unprotected." },
    { key: "charcoal", word: "Steadfast", color: "Charcoal Gray", short: "Charcoal", hex: "#45464a", ref: "1 Corinthians 15:58", abbr: "1 COR 15:58",verse: "Be ye stedfast, unmoveable, always abounding in the work of the Lord.", meaning: "Your work is never in vain. Stand firm." },
    { key: "pink",     word: "Loved",     color: "Pink",          short: "Pink",     hex: "#e9a3b4", ref: "1 John 4:19",         abbr: "1 JN 4:19",  verse: "We love him, because he first loved us.", meaning: "You can pour out care because you were cared for first." }
  ];
  // extra sets that only appear as cart upsells
  var EXTRA = [
    { key: "black", word: "Blessed",  color: "Black",      hex: "#151515" },
    { key: "teal",  word: "Called",   color: "Teal",       hex: "#1fb2b6" },
    { key: "royal", word: "Faithful", color: "Royal Blue", hex: "#1f6fd1" }
  ];
  var ALL = COLORS.concat(EXTRA);
  function colorBy(k) { for (var i = 0; i < ALL.length; i++) if (ALL[i].key === k) return ALL[i]; return COLORS[0]; }
  function photo(line, key) { return IMG + line + "-" + key + ".jpg"; }

  /* ------------------------------------------------------------------ */
  /* helpers                                                              */
  /* ------------------------------------------------------------------ */
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function hex2rgb(h) { h = h.replace("#", ""); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
  function rgb2hex(c) { return "#" + c.map(function (v) { return ("0" + Math.round(v).toString(16)).slice(-2); }).join(""); }
  function mix(a, b, t) { var A = hex2rgb(a), B = hex2rgb(b); return rgb2hex([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t]); }
  function lum(h) { var c = hex2rgb(h); return (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) / 255; }
  function money(n) { return "$" + n.toFixed(2); }

  /* ------------------------------------------------------------------ */
  /* 1. THE SKY: hour of the shift -> light                               */
  /* ------------------------------------------------------------------ */
  var SKY = [
    [5,    "#f0cf8f", 88], // dawn gold
    [6.5,  "#f5e1b6", 60],
    [9,    "#f8eedb", 26],
    [12,   "#fbf6ec", 4],  // bright midday cream
    [14.5, "#f7ebd2", 20],
    [16.5, "#efcf98", 52], // golden hour
    [17.6, "#c99a7a", 74],
    [18.3, "#4e4a6c", 92], // twilight
    [19,   "#141c36", 110] // dusk navy
  ];
  function skyAt(h) {
    if (h <= SKY[0][0]) return { c: SKY[0][1], y: SKY[0][2] };
    for (var i = 1; i < SKY.length; i++) {
      if (h <= SKY[i][0]) {
        var a = SKY[i - 1], b = SKY[i], t = (h - a[0]) / (b[0] - a[0]);
        return { c: mix(a[1], b[1], t), y: a[2] + (b[2] - a[2]) * t };
      }
    }
    var L = SKY[SKY.length - 1]; return { c: L[1], y: L[2] };
  }
  var anchors = $$("[data-hour]");
  var railTime = $("[data-rail-time]"), railAmpm = $("[data-rail-ampm]"), railFill = $("[data-rail-fill]"), railLabel = $("[data-rail-label]");
  var root = document.documentElement, body = document.body, meta = $('meta[name="theme-color"]');
  var night = null, lastLabel = "";

  function currentHour() {
    var y = window.scrollY + window.innerHeight * 0.55, prev = null;
    for (var i = 0; i < anchors.length; i++) {
      var el = anchors[i], top = el.getBoundingClientRect().top + window.scrollY, h = parseFloat(el.getAttribute("data-hour"));
      if (y < top) {
        if (!prev) return { h: h, el: el };
        var f = clamp((y - prev.top) / (top - prev.top), 0, 1); f = Math.pow(f, 1.8); // linger on each hour's scene
        return { h: prev.h + (h - prev.h) * f, el: prev.el };
      }
      prev = { h: h, top: top, el: el };
    }
    // past the last anchor: finish the day once it's in view
    return { h: prev.h, el: prev.el };
  }
  function paintSky() {
    var cur = currentHour(), h = cur.h, s = skyAt(h);
    root.style.setProperty("--sky", s.c);
    root.style.setProperty("--sun-y", s.y + "%");
    root.style.setProperty("--stars", clamp((h - 18) / 1, 0, 1).toFixed(2));
    var L = lum(s.c), dark = L < 0.45;
    root.style.setProperty("--sun", dark ? "rgba(120,140,220,.18)" : (h > 16 ? "rgba(255,170,110,.5)" : "rgba(255,220,150,.55)"));
    if (dark !== night) {
      night = dark;
      body.classList.toggle("is-night", dark);
      root.style.setProperty("--ink", dark ? "#f8f1e4" : "#141c36");
      root.style.setProperty("--ink-soft", dark ? "rgba(248,241,228,.72)" : "rgba(20,28,54,.68)");
      root.style.setProperty("--line", dark ? "rgba(248,241,228,.2)" : "rgba(20,28,54,.18)");
      root.style.setProperty("--card", dark ? "rgba(20,28,54,.45)" : "rgba(255,252,245,.62)");
    }
    if (meta) meta.setAttribute("content", s.c);
    // rail clock
    var mins = Math.round(h * 60 / 5) * 5, hh = Math.floor(mins / 60), mm = mins % 60;
    railTime.textContent = ((hh % 12) || 12) + ":" + ("0" + mm).slice(-2);
    railAmpm.textContent = hh >= 12 ? "PM" : "AM";
    railFill.style.height = clamp((h - 5) / 14, 0, 1) * 100 + "%";
    var label = cur.el.getAttribute("data-label") || "";
    if (label !== lastLabel) { lastLabel = label; railLabel.innerHTML = label; }
  }

  /* ------------------------------------------------------------------ */
  /* 2. Scripture reveals word by word (sticky scenes)                    */
  /* ------------------------------------------------------------------ */
  var KEY = /^(stedfast|unmoveable|labour|vain|all|things|Christ|strengtheneth)/i;
  var scenes = $$(".scene").map(function (sc) {
    var v = $("[data-reveal]", sc), txt = $(".verse__text", v);
    var words = txt.textContent.trim().split(/\s+/);
    txt.innerHTML = words.map(function (w) { return '<span class="w' + (KEY.test(w) ? " key" : "") + '">' + w + "</span>"; }).join(" ");
    return { el: sc, words: $$(".w", txt), v: v, last: -1 };
  });
  function paintScenes() {
    scenes.forEach(function (s) {
      var r = s.el.getBoundingClientRect(), span = s.el.offsetHeight - window.innerHeight;
      var p = reduce ? 1 : clamp(-r.top / Math.max(span, 1), 0, 1);
      var n = Math.round(clamp(p / 0.72, 0, 1) * s.words.length);
      if (n !== s.last) {
        s.words.forEach(function (w, i) { w.classList.toggle("on", i < n); });
        s.last = n;
      }
      var tail = clamp((p - 0.72) / 0.18, 0, 1);
      s.el.style.setProperty("--ink-off", (640 * (1 - tail)).toFixed(0));
      s.el.style.setProperty("--cite-o", tail.toFixed(2));
    });
  }

  /* ------------------------------------------------------------------ */
  /* 3. Calling color dial                                               */
  /* ------------------------------------------------------------------ */
  var dial = $("[data-dial]"), ring = $("[data-dial-ring]"), garment = $("[data-garment]");
  var step = 360 / COLORS.length, rot = 0, sel = 0, line = "w";
  var knobs = COLORS.map(function (c, i) {
    var b = document.createElement("button");
    b.className = "knob"; b.type = "button";
    b.setAttribute("aria-label", c.word + " in " + c.color);
    b.innerHTML = '<span class="knob__dot" style="--c:' + c.hex + '"></span><span class="knob__name">' + c.short + "</span>";
    b.addEventListener("click", function (e) { if (e.detail === 0) goTo(i); }); // keyboard
    ring.appendChild(b);
    return b;
  });
  function placeKnobs() {
    var R = ring.offsetWidth * 0.405;
    knobs.forEach(function (k, i) {
      var a = (i * step) * Math.PI / 180;
      k.style.transform = "translate(" + (Math.sin(a) * R).toFixed(1) + "px," + (-Math.cos(a) * R).toFixed(1) + "px) rotate(" + (-rot) + "deg)";
    });
  }
  function setRot(r) {
    rot = r;
    ring.style.transform = "rotate(" + r + "deg)";
    placeKnobs();
    // live tint: blend between the two nearest shades
    var pos = ((-r / step) % COLORS.length + COLORS.length) % COLORS.length;
    var i0 = Math.floor(pos), i1 = (i0 + 1) % COLORS.length, t = pos - i0;
    var tint = mix(COLORS[i0].hex, COLORS[i1].hex, t);
    garment.style.setProperty("--tint", tint);
    swatchSvg && swatchSvg.style.setProperty("--tint", tint);
    var near = Math.round(pos) % COLORS.length;
    if (near !== sel) select(near);
  }
  var heroImg = $("[data-hero-img]"), heroBox = $(".hero__img");
  var photoA = $("[data-dial-photo]"), photoB = $("[data-dial-photo-b]");
  function select(i, force) {
    if (i === sel && !force) return;
    sel = i;
    var c = COLORS[i];
    knobs.forEach(function (k, j) { k.classList.toggle("is-on", j === i); });
    // crossfade product photo
    var src = photo(line, c.key);
    photoB.src = src;
    photoB.alt = c.word + " " + c.color + " scrub set";
    photoB.classList.remove("is-under"); photoA.classList.add("is-under");
    var tmp = photoA; photoA = photoB; photoB = tmp;
    // copy
    var set = function (sel, v) { $$(sel).forEach(function (el) { el.textContent = v; el.classList.remove("fade-swap"); void el.offsetWidth; el.classList.add("fade-swap"); }); };
    set("[data-c-word]", c.word); set("[data-c-word2]", c.word); set("[data-c-color]", c.color);
    set("[data-c-verse]", "“" + c.verse + "”"); set("[data-c-ref]", c.ref); set("[data-c-meaning]", c.meaning);
    $("[data-garment-ref]").textContent = c.abbr;
    $(".calling__color").style.setProperty("--tint", c.hex);
    $("[data-c-pdp]").href = "../product/?p=" + line + "-" + c.key;
    // re-tint the hero garment up top too
    heroImg.style.opacity = 0;
    setTimeout(function () { heroImg.src = photo(line, c.key); heroImg.style.opacity = 1; }, 220);
    heroBox.style.setProperty("--tint", c.hex);
    $("[data-hero-word]").textContent = c.word;
    $("[data-hero-color]").textContent = c.short;
    $(".hero__cap").lastChild.textContent = ", " + c.ref;
  }
  var curTween = null;
  function tweenRot(to, dur) {
    if (curTween) curTween.kill();
    if (window.gsap && !reduce) {
      var o = { r: rot };
      curTween = gsap.to(o, { r: to, duration: dur || 0.9, ease: "elastic.out(1, 0.65)", onUpdate: function () { setRot(o.r); } });
    } else setRot(to);
  }
  function goTo(i) {
    var target = -i * step, d = ((target - rot) % 360 + 540) % 360 - 180; // shortest way round
    tweenRot(rot + d);
  }
  // drag to spin
  var dragging = false, moved = false, lastA = 0, startR = 0, pid = 0, downKnob = -1;
  function angleOf(e) { var b = ring.getBoundingClientRect(); return Math.atan2(e.clientY - (b.top + b.height / 2), e.clientX - (b.left + b.width / 2)) * 180 / Math.PI; }
  ring.addEventListener("pointerdown", function (e) {
    dragging = true; moved = false; lastA = angleOf(e); startR = rot; pid = e.pointerId;
    var kb = e.target.closest(".knob"); downKnob = kb ? knobs.indexOf(kb) : -1;
  });
  ring.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    var a = angleOf(e), d = ((a - lastA) + 540) % 360 - 180;
    lastA = a;
    if (!moved && Math.abs(rot + d - startR) > 3) { moved = true; if (curTween) curTween.kill(); try { ring.setPointerCapture(pid); } catch (x) {} }
    if (!moved) return;
    setRot(rot + d);
  });
  function endDrag() {
    if (!dragging) return; dragging = false;
    if (moved) tweenRot(Math.round(rot / step) * step, 0.7);
    else if (downKnob >= 0) goTo(downKnob);
    moved = false;
  }
  ring.addEventListener("pointerup", endDrag);
  ring.addEventListener("pointercancel", endDrag);
  dial.setAttribute("tabindex", "0");
  dial.setAttribute("aria-label", "Calling color dial. Use left and right arrows to turn.");
  dial.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); goTo((sel + 1) % COLORS.length); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); goTo((sel + COLORS.length - 1) % COLORS.length); }
  });
  $$("[data-line]").forEach(function (b) {
    b.addEventListener("click", function () {
      line = b.getAttribute("data-line");
      $$("[data-line]").forEach(function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); });
      select(sel, true);
    });
  });
  var size = "M";
  $$(".sizes button").forEach(function (b) {
    b.addEventListener("click", function () {
      size = b.textContent;
      $$(".sizes button").forEach(function (x) { x.setAttribute("aria-checked", x === b ? "true" : "false"); });
    });
  });
  // a single slow turn the first time the dial comes into view, so people see it moves
  var spun = false;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en, ob) {
      en.forEach(function (x) {
        if (x.isIntersecting && !spun && !reduce && window.gsap) {
          spun = true; ob.disconnect();
          var o = { r: rot };
          curTween = gsap.to(o, { r: rot - 360, duration: 3.2, ease: "power2.inOut", delay: 0.2, onUpdate: function () { setRot(o.r); }, onComplete: function () { setRot(0); } });
        }
      });
    }, { threshold: 0.55 }).observe(dial);
  }

  /* ------------------------------------------------------------------ */
  /* 4. Fabric: stretch & recover                                         */
  /* ------------------------------------------------------------------ */
  var swatch = $("[data-swatch]"), swatchSvg = $(".swatch__svg"), weave = $("[data-weave]"), edge = $("[data-edge]"), handle = $("[data-handle]");
  var NT = 15, NP = 26, X0 = 60, X1 = 340, SIG = 120;
  var hPaths = [], vPaths = [];
  for (var t = 0; t < NT; t++) {
    var ph = document.createElementNS("http://www.w3.org/2000/svg", "path");
    ph.setAttribute("class", "weave-h" + (t === 4 || t === 10 ? " weave-gold" : ""));
    weave.appendChild(ph); hPaths.push(ph);
  }
  for (t = 0; t < NT; t++) {
    var pv = document.createElementNS("http://www.w3.org/2000/svg", "path");
    pv.setAttribute("class", "weave-v");
    weave.appendChild(pv); vPaths.push(pv);
  }
  var A = { x: 340, y: 200 }, D = { x: 0, y: 0 }, V = { x: 0, y: 0 }, grabbing = false, idleT = 0;
  function warp(x, y) {
    var dx = x - A.x, dy = y - A.y, f = Math.exp(-(dx * dx + dy * dy) / (2 * SIG * SIG));
    // the whole cloth gives a little too, so it reads as stretch not just a dent
    var g = 0.28;
    var gx = (x - 200) / 140 * D.x * g * Math.sign(A.x - 200 || 1) * (A.x === 200 ? 0 : 1);
    var gy = (y - 200) / 140 * D.y * g * Math.sign(A.y - 200 || 1) * (A.y === 200 ? 0 : 1);
    return [x + D.x * f + gx, y + D.y * f + gy];
  }
  function drawWeave() {
    var gap = (X1 - X0) / (NT - 1), i, j, d, p;
    for (i = 0; i < NT; i++) {
      d = "";
      for (j = 0; j < NP; j++) {
        var x = X0 + (X1 - X0) * j / (NP - 1), y = X0 + gap * i + Math.sin(j * 1.7 + i) * 1.2;
        p = warp(x, y); d += (j ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1);
      }
      hPaths[i].setAttribute("d", d);
      d = "";
      for (j = 0; j < NP; j++) {
        var y2 = X0 + (X1 - X0) * j / (NP - 1), x2 = X0 + gap * i + Math.sin(j * 1.7 + i + 1.5) * 1.2;
        p = warp(x2, y2); d += (j ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1);
      }
      vPaths[i].setAttribute("d", d);
    }
    // stitched edge
    var pts = [], k, M = 20, pad = 46, lo = X0 - pad / 2 - 4, hi = X1 + pad / 2 + 4;
    for (k = 0; k <= M; k++) pts.push(warp(lo + (hi - lo) * k / M, lo));
    for (k = 1; k <= M; k++) pts.push(warp(hi, lo + (hi - lo) * k / M));
    for (k = 1; k <= M; k++) pts.push(warp(hi - (hi - lo) * k / M, hi));
    for (k = 1; k < M; k++) pts.push(warp(lo, hi - (hi - lo) * k / M));
    edge.setAttribute("d", "M" + pts.map(function (q) { return q[0].toFixed(1) + " " + q[1].toFixed(1); }).join("L") + "Z");
    handle.setAttribute("cx", (A.x + D.x).toFixed(1));
    handle.setAttribute("cy", (A.y + D.y).toFixed(1));
    var mag = Math.hypot(D.x, D.y);
    $("[data-stretch]").textContent = Math.round(mag / 2.4);
    $("[data-recover]").textContent = grabbing ? "giving" : (mag > 4 ? "recovering" : "held");
  }
  function svgPoint(e) {
    var b = swatchSvg.getBoundingClientRect();
    return { x: (e.clientX - b.left) / b.width * 400, y: (e.clientY - b.top) / b.height * 400 };
  }
  swatchSvg.addEventListener("pointerdown", function (e) {
    var p = svgPoint(e);
    A = { x: clamp(p.x, X0, X1), y: clamp(p.y, X0, X1) };
    D = { x: 0, y: 0 }; V = { x: 0, y: 0 };
    grabbing = true; swatchSvg.setPointerCapture(e.pointerId);
    $("[data-swatch-hint]").style.opacity = 0;
  });
  swatchSvg.addEventListener("pointermove", function (e) {
    if (!grabbing) return;
    var p = svgPoint(e), dx = p.x - A.x, dy = p.y - A.y, m = Math.hypot(dx, dy), lim = 110;
    var s = m > lim ? lim + (m - lim) * 0.25 : m; // resistance past the limit
    D = m ? { x: dx / m * s, y: dy / m * s } : { x: 0, y: 0 };
  });
  function release() { if (grabbing) { grabbing = false; idleT = 0; } }
  swatchSvg.addEventListener("pointerup", release);
  swatchSvg.addEventListener("pointercancel", release);

  // demo: pull right, up, left, down, letting it snap back each time
  var DEMO = [{ a: [340, 200], d: [80, 0] }, { a: [200, 60], d: [0, -80] }, { a: [60, 200], d: [-80, 0] }, { a: [200, 340], d: [0, 80] }];
  var demoI = 0, demoPhase = 0, demoT = 0, swatchVisible = false;
  if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { swatchVisible = en[0].isIntersecting; }, { threshold: 0.3 }).observe(swatch);

  function stepFabric(dt) {
    if (!swatchVisible) return;
    if (!grabbing) {
      idleT += dt;
      if (idleT > 2.2 && !reduce) {
        // automated pull
        demoT += dt;
        var dm = DEMO[demoI];
        if (demoPhase === 0) { A = { x: dm.a[0], y: dm.a[1] }; demoPhase = 1; demoT = 0; }
        if (demoPhase === 1) {
          var e = clamp(demoT / 0.9, 0, 1), k = 1 - Math.pow(1 - e, 3);
          D = { x: dm.d[0] * k, y: dm.d[1] * k }; V = { x: 0, y: 0 };
          if (e >= 1) { demoPhase = 2; demoT = 0; }
          drawWeave(); return;
        }
        if (demoPhase === 2 && demoT > 1.6) { demoPhase = 0; demoI = (demoI + 1) % DEMO.length; }
      }
      // spring back with a little overshoot: "snaps back"
      var K = 140, C = 9;
      V.x += (-K * D.x - C * V.x) * dt; V.y += (-K * D.y - C * V.y) * dt;
      D.x += V.x * dt; D.y += V.y * dt;
      if (Math.abs(D.x) < 0.05 && Math.abs(V.x) < 0.05) D.x = V.x = 0;
      if (Math.abs(D.y) < 0.05 && Math.abs(V.y) < 0.05) D.y = V.y = 0;
    } else { idleT = 0; demoPhase = 0; }
    drawWeave();
  }
  drawWeave();

  // blend ring + counters
  var C = 2 * Math.PI * 50, blendDone = false;
  $$(".blend__arc").forEach(function (a) {
    a.style.strokeDasharray = "0 " + C;
    a.style.strokeDashoffset = (-parseFloat(a.getAttribute("data-off")) / 100 * C).toFixed(2);
  });
  function runBlend() {
    if (blendDone) return; blendDone = true;
    $$(".blend__arc").forEach(function (a, i) {
      var len = parseFloat(a.getAttribute("data-arc")) / 100 * C;
      setTimeout(function () { a.style.strokeDasharray = len.toFixed(2) + " " + C; }, i * 260);
    });
    $$("[data-count-to]").forEach(function (b) {
      var to = +b.getAttribute("data-count-to"), t0 = performance.now();
      (function tick(now) { var e = clamp((now - t0) / 1500, 0, 1); b.textContent = Math.round(to * (1 - Math.pow(1 - e, 3))); if (e < 1) requestAnimationFrame(tick); })(t0);
    });
  }
  if ("IntersectionObserver" in window) new IntersectionObserver(function (en, ob) { if (en[0].isIntersecting) { runBlend(); ob.disconnect(); } }, { threshold: 0.4 }).observe($(".blend"));
  else runBlend();

  /* ------------------------------------------------------------------ */
  /* 5. Countdown as an analog clock                                      */
  /* ------------------------------------------------------------------ */
  (function buildClock() {
    var ns = "http://www.w3.org/2000/svg", ticks = $("[data-clock-ticks]"), nums = $("[data-clock-numerals]");
    var R = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
    for (var i = 0; i < 60; i++) {
      var a = i * 6 * Math.PI / 180, big = i % 5 === 0, r1 = big ? 162 : 168, r2 = 176;
      var l = document.createElementNS(ns, "line");
      l.setAttribute("x1", 200 + Math.sin(a) * r1); l.setAttribute("y1", 200 - Math.cos(a) * r1);
      l.setAttribute("x2", 200 + Math.sin(a) * r2); l.setAttribute("y2", 200 - Math.cos(a) * r2);
      l.setAttribute("class", "tick" + (big ? " tick--big" : ""));
      ticks.appendChild(l);
    }
    R.forEach(function (n, i) {
      var a = i * 30 * Math.PI / 180;
      if (i === 0) {
        var g = document.createElementNS(ns, "g");
        g.innerHTML = '<path d="M200 28v30M190 38h20" stroke="#d8b56d" stroke-width="1.4" fill="none" stroke-linecap="round"/>';
        nums.appendChild(g); return;
      }
      var t = document.createElementNS(ns, "text");
      t.setAttribute("x", (200 + Math.sin(a) * 138).toFixed(1)); t.setAttribute("y", (200 - Math.cos(a) * 138).toFixed(1));
      t.setAttribute("class", "numeral"); t.textContent = n;
      nums.appendChild(t);
    });
  })();
  var target = new Date("2026-12-19T09:00:00");
  while (target - Date.now() < 0) target = new Date(target.getTime() + 21 * 864e5);
  var hands = { d: $('[data-hand="d"]'), h: $('[data-hand="h"]'), m: $('[data-hand="m"]'), s: $('[data-hand="s"]') };
  var handAngle = { d: null, h: null, m: null, s: null };
  function setHand(k, deg) {
    // keep rotation continuous so the hand never spins the long way round
    if (handAngle[k] === null) handAngle[k] = deg;
    else { var d = ((deg - handAngle[k]) % 360 + 540) % 360 - 180; handAngle[k] += d; }
    hands[k].style.transform = "rotate(" + handAngle[k] + "deg)";
  }
  function tickClock() {
    var ms = Math.max(0, target - Date.now()), s = Math.floor(ms / 1000);
    var d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
    $('[data-cd="d"]').textContent = ("0" + d).slice(-2);
    $('[data-cd="h"]').textContent = ("0" + h).slice(-2);
    $('[data-cd="m"]').textContent = ("0" + m).slice(-2);
    $('[data-cd="s"]').textContent = ("0" + sec).slice(-2);
    setHand("s", sec * 6);
    setHand("m", (m + sec / 60) * 6);
    setHand("h", ((h % 12) + m / 60) * 30);
    setHand("d", (d / 30) * 360);
    $("[data-clock-sub]").textContent = d + " days to new colors";
  }
  tickClock(); setInterval(tickClock, 1000);

  $("[data-signup]").addEventListener("submit", function (e) {
    e.preventDefault();
    e.target.hidden = true;
    $("[data-signup-ok]").hidden = false;
  });

  /* ------------------------------------------------------------------ */
  /* 6. Side cart with tiered bundle + upsells                            */
  /* ------------------------------------------------------------------ */
  var ACC = [
    { id: "reel",  name: "Cross badge reel",           note: "Gold-tone, retractable",       price: 18, icon: '<svg width="18" height="28"><use href="#cross"/></svg>' },
    { id: "socks", name: "Phil 4:13 compression socks", note: "Made for 12-hour feet",        price: 24, icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M8 2h7v9l3 4a4 4 0 0 1-6 5l-4-4z"/><path d="M8 6h7"/></svg>' },
    { id: "jrnl",  name: "Shift prayer journal",        note: "Pocket-size, fits your scrubs", price: 16, icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="5" y="3" width="14" height="18" rx="1"/><path d="M12 7v6M9.5 9.5h5"/></svg>' }
  ];
  var cart = [], gift = false;
  try { var saved = JSON.parse(localStorage.getItem("ff_shift_cart") || "null"); if (saved) { cart = saved.items || []; gift = !!saved.gift; } } catch (e) {}
  function save() { try { localStorage.setItem("ff_shift_cart", JSON.stringify({ items: cart, gift: gift })); } catch (e) {} }

  var cartEl = $("[data-cart]"), scrim = $("[data-scrim]"), lastFocus = null;
  function openCart() {
    lastFocus = document.activeElement;
    cartEl.classList.add("open"); scrim.classList.add("on");
    cartEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setTimeout(function () { $(".cart__close").focus(); }, 300);
  }
  function closeCart() {
    cartEl.classList.remove("open"); scrim.classList.remove("on");
    cartEl.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  $$("[data-open-cart]").forEach(function (b) { b.addEventListener("click", openCart); });
  document.addEventListener("click", function (e) { if (e.target.closest("[data-close-cart]")) closeCart(); });
  scrim.addEventListener("click", closeCart);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && cartEl.classList.contains("open")) closeCart(); });

  function addSet(key, ln, sz) {
    var id = "set|" + key + "|" + ln + "|" + sz, f = cart.filter(function (x) { return x.id === id; })[0];
    if (f) f.qty++; else cart.push({ id: id, kind: "set", key: key, line: ln, size: sz, qty: 1 });
    var c = colorBy(key);
    toast("“" + c.word + "” added to your bag");
    afterAdd();
  }
  function addAcc(aid) {
    var id = "acc|" + aid, f = cart.filter(function (x) { return x.id === id; })[0];
    if (f) f.qty++; else cart.push({ id: id, kind: "acc", aid: aid, qty: 1 });
    afterAdd(true);
  }
  function afterAdd(quiet) {
    save(); renderCart();
    var b = $(".bag-btn"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
    if (!quiet && !cartEl.classList.contains("open")) setTimeout(openCart, 350);
  }
  function accBy(id) { for (var i = 0; i < ACC.length; i++) if (ACC[i].id === id) return ACC[i]; }
  function setsCount() { return cart.reduce(function (n, x) { return n + (x.kind === "set" ? x.qty : 0); }, 0); }

  function renderCart() {
    var n = setsCount(), items = cart.reduce(function (s, x) { return s + x.qty; }, 0);
    $$("[data-count]").forEach(function (el) { el.textContent = items; });
    $("[data-count-label]").textContent = "(" + items + ")";
    // lines
    $("[data-lines]").innerHTML = cart.map(function (x) {
      if (x.kind === "set") {
        var c = colorBy(x.key);
        return '<li class="line" data-id="' + x.id + '"><img class="line__img" src="' + photo(x.line, x.key) + '" alt="">' +
          '<div><p class="line__t"><em>' + c.word + "</em> set</p><p class=\"line__m\">" + (x.line === "m" ? "Men's" : "Women's") + " · " + c.color + " · " + x.size + "</p>" +
          '<div class="qty"><button data-q="-1" aria-label="Decrease">−</button><span>' + x.qty + '</span><button data-q="1" aria-label="Increase">+</button></div></div>' +
          '<div class="line__p">' + money(PRICE * x.qty) + '<button class="line__rm" data-rm>Remove</button></div></li>';
      }
      var a = accBy(x.aid);
      return '<li class="line" data-id="' + x.id + '"><div class="line__acc">' + a.icon + '</div><div><p class="line__t">' + a.name + '</p><p class="line__m">' + a.note + '</p>' +
        '<div class="qty"><button data-q="-1" aria-label="Decrease">−</button><span>' + x.qty + '</span><button data-q="1" aria-label="Increase">+</button></div></div>' +
        '<div class="line__p">' + money(a.price * x.qty) + '<button class="line__rm" data-rm>Remove</button></div></li>';
    }).join("");
    $("[data-empty]").hidden = cart.length > 0;

    // tier bar
    var msg = n === 0 ? "Add a set to start your week. <b>2 sets save 10%</b>, 3 save 15%."
      : n === 1 ? "Add <b>1 more set</b> and save 10% on both."
      : n === 2 ? "<b>10% off</b> unlocked. One more set takes it to <b>15%</b>."
      : "<b>15% off</b> unlocked. Your whole week is covered. 🤍";
    $("[data-tier-msg]").innerHTML = msg;
    $("[data-tier-fill]").style.width = (n === 0 ? 0 : n === 1 ? 8 : n === 2 ? 50 : 100) + "%";
    $$(".tier__steps li").forEach(function (li) { li.classList.toggle("on", n >= +li.getAttribute("data-step")); });

    // upsell sets: shades not in the bag yet, the first one framed as a pairing
    var inBag = cart.filter(function (x) { return x.kind === "set"; }).map(function (x) { return x.key; });
    var lastSet = cart.filter(function (x) { return x.kind === "set"; }).slice(-1)[0];
    var ln = lastSet ? lastSet.line : line, sz = lastSet ? lastSet.size : size;
    var ups = ALL.filter(function (c) { return inBag.indexOf(c.key) < 0; }).slice(0, 6);
    $("[data-ups-sets]").innerHTML = ups.map(function (c, i) {
      var tag = i === 0 && lastSet ? "Pairs with " + colorBy(lastSet.key).word : (n === 1 && i < 2 ? "Unlocks 10%" : (n === 2 && i < 2 ? "Unlocks 15%" : ""));
      return '<div class="up">' + (tag ? '<span class="up__tag">' + tag + "</span>" : "") +
        '<img class="up__img" src="' + photo(ln, c.key) + '" alt="" loading="lazy"><p class="up__w">' + c.word + '</p><p class="up__c">' + c.color + " · $" + PRICE + "</p>" +
        '<button class="up__add" data-up="' + c.key + '" data-ln="' + ln + '" data-sz="' + sz + '">+ Add ' + sz + "</button></div>";
    }).join("");
    $("[data-ups-acc]").innerHTML = ACC.map(function (a) {
      var has = inCart("acc|" + a.id);
      return '<div class="acc' + (has ? " added" : "") + '"><div class="acc__ic">' + a.icon + '</div><div><b>' + a.name + "</b><small>" + a.note + " · $" + a.price + '</small></div><button data-acc="' + a.id + '" aria-label="Add ' + a.name + '">' + (has ? "✓" : "+") + "</button></div>";
    }).join("");
    $("[data-gift]").checked = gift;

    // totals
    var setSub = n * PRICE, accSub = cart.reduce(function (s, x) { return s + (x.kind === "acc" ? accBy(x.aid).price * x.qty : 0); }, 0);
    var rate = n >= 3 ? 0.15 : n >= 2 ? 0.10 : 0, saveAmt = setSub * rate;
    var sub = setSub + accSub + (gift && cart.length ? 5 : 0);
    $("[data-sub]").textContent = money(sub);
    $("[data-save-row]").hidden = !saveAmt;
    $("[data-save]").textContent = "−" + money(saveAmt);
    $("[data-total]").textContent = money(sub - saveAmt);
  }
  function inCart(id) { return cart.some(function (x) { return x.id === id; }); }

  cartEl.addEventListener("click", function (e) {
    var li = e.target.closest(".line"), q = e.target.closest("[data-q]"), up = e.target.closest("[data-up]"), ac = e.target.closest("[data-acc]");
    if (q && li) {
      var it = cart.filter(function (x) { return x.id === li.getAttribute("data-id"); })[0];
      it.qty += +q.getAttribute("data-q");
      if (it.qty < 1) cart.splice(cart.indexOf(it), 1);
      save(); renderCart();
    } else if (e.target.closest("[data-rm]") && li) {
      cart = cart.filter(function (x) { return x.id !== li.getAttribute("data-id"); });
      save(); renderCart();
    } else if (up) {
      addSet(up.getAttribute("data-up"), up.getAttribute("data-ln"), up.getAttribute("data-sz"));
    } else if (ac) {
      if (!inCart("acc|" + ac.getAttribute("data-acc"))) addAcc(ac.getAttribute("data-acc"));
    }
  });
  $("[data-gift]").addEventListener("change", function (e) { gift = e.target.checked; save(); renderCart(); });
  $("[data-add-dial]").addEventListener("click", function () { addSet(COLORS[sel].key, line, size); });
  $(".cart__checkout").addEventListener("click", function () { toast(cart.length ? "Checkout is connected in the live store." : "Your bag is empty."); });

  var toastEl = $("[data-toast]"), toastT;
  function toast(m) { toastEl.textContent = m; toastEl.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove("on"); }, 2200); }

  /* ------------------------------------------------------------------ */
  /* loop + boot                                                         */
  /* ------------------------------------------------------------------ */
  var ticking = false;
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(function () { paintSky(); paintScenes(); ticking = false; }); } }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () { placeKnobs(); onScroll(); });

  var lastT = performance.now();
  (function loop(now) {
    var dt = Math.min(0.033, (now - lastT) / 1000); lastT = now;
    stepFabric(dt);
    requestAnimationFrame(loop);
  })(lastT);

  setRot(0); select(0, true); placeKnobs();
  heroImg.src = photo("w", "navy");
  renderCart(); paintSky(); paintScenes();

  // hero entrance
  if (window.gsap && !reduce) {
    gsap.from(".hero__copy > *", { y: 28, opacity: 0, duration: 1.1, stagger: 0.09, ease: "power3.out" });
    gsap.from(".hero__arch", { y: 40, opacity: 0, scale: 0.97, duration: 1.4, ease: "power3.out", delay: 0.15 });
    gsap.from(".arch-stitch path", { strokeDashoffset: 2000, duration: 2.4, ease: "power2.out", delay: 0.3 });
  }
})();
