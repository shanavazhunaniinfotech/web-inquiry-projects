/* Tazzy Ingredient Guide concept
   All product names, prices and ingredient lists are SAMPLE data for the layout. */
(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var money = function (n) { return "$" + n.toFixed(2); };
  // asset base (works from /tazzy-ingredient-guide/ and its sub-pages)
  var BASE = (document.currentScript && document.currentScript.src || "").replace(/script\.js[^/]*$/, "");
  var LOGO = '<img class="logo-img" src="' + BASE + 'logo.webp" alt="Tazzy" width="640" height="358">';

  /* ------------------------------------------------------------------
     SAMPLE DATA
  ------------------------------------------------------------------ */
  var PRODUCTS = [
    { id: "oil", num: "01", name: "Glow Lip Oil", short: "Lip Oil", type: "oil", color: "#F4A07A", price: 16, wt: "4 ml / 0.13 fl oz",
      meta: "Lips · 4 shades",
      ing: ["Hydrogenated Polyisobutene", "Ricinus Communis (Castor) Seed Oil", "Simmondsia Chinensis (Jojoba) Seed Oil", "Squalane", "Prunus Armeniaca (Apricot) Kernel Oil", "Tocopheryl Acetate", "Tocopherol", "Flavor (Aroma)", "Benzyl Alcohol"],
      may: ["Mica", "Titanium Dioxide (CI 77891)", "Iron Oxides (CI 77491)"],
      tip: "Swipe it over the tint for a <b>juicy</b> two-step lip.", pairs: ["tint", "balm", "mist"] },
    { id: "tint", num: "02", name: "Cheek + Lip Tint", short: "Tint", type: "tint", color: "#D9577F", price: 18, wt: "8 ml / 0.27 fl oz",
      meta: "Cheeks + lips · 3 shades",
      ing: ["Aqua (Water)", "Glycerin", "Propanediol", "Butylene Glycol", "Betaine", "Hydroxyethylcellulose", "Rosa Damascena Flower Water", "Sodium Hyaluronate", "Phenoxyethanol", "Ethylhexylglycerin"],
      may: ["Iron Oxides (CI 77491)", "Mica"],
      tip: "Dab on cheeks, blend with fingers. <b>Survives volleyball practice.</b>", pairs: ["oil", "balm", "brow"] },
    { id: "mascara", num: "03", name: "Lash Lift Mascara", short: "Mascara", type: "mascara", color: "#3A2E33", price: 20, wt: "7 ml / 0.24 fl oz",
      meta: "Eyes · Jet black",
      ing: ["Aqua (Water)", "Copernicia Cerifera (Carnauba) Wax", "Glyceryl Stearate", "Stearic Acid", "Acacia Senegal Gum", "Hydroxyethylcellulose", "Panthenol", "Aminomethyl Propanediol", "Phenoxyethanol", "Ethylhexylglycerin", "Iron Oxides (CI 77499)"],
      may: null,
      tip: "Wiggle at the root, then pull up. <b>That's it.</b>", pairs: ["brow", "mist", "balm"] },
    { id: "brow", num: "04", name: "Clear Brow Gel", short: "Brow Gel", type: "brow", color: "#CDB8A2", price: 12, wt: "6 ml / 0.2 fl oz",
      meta: "Brows · Clear",
      ing: ["Aqua (Water)", "Glycerin", "PVP", "Hydroxyethylcellulose", "Panthenol", "Polysorbate 20", "Aloe Barbadensis Leaf Juice", "Phenoxyethanol", "Ethylhexylglycerin"],
      may: null,
      tip: "Brush up, then out. <b>Messy on purpose</b> looks best.", pairs: ["mascara", "tint", "mist"] },
    { id: "balm", num: "05", name: "Inner Glow Highlighter Balm", short: "Highlighter", type: "balm", color: "#E9C38E", price: 22, wt: "5 g / 0.17 oz",
      meta: "Face · 2 shades",
      ing: ["Caprylic/Capric Triglyceride", "Ricinus Communis (Castor) Seed Oil", "Euphorbia Cerifera (Candelilla) Wax", "Butyrospermum Parkii (Shea) Butter", "Silica", "Squalane", "Tocopherol"],
      may: ["Mica", "Titanium Dioxide (CI 77891)", "Iron Oxides (CI 77491, CI 77492)"],
      tip: "Tap on cheekbones before a walk with Tahoe. <b>Instant glow.</b>", pairs: ["oil", "mist", "tint"] },
    { id: "mist", num: "06", name: "Soft Focus Setting Mist", short: "Mist", type: "mist", color: "#BBA8F5", price: 14, wt: "60 ml / 2 fl oz",
      meta: "Face · Unscented",
      ing: ["Aqua (Water)", "Glycerin", "Propanediol", "Aloe Barbadensis Leaf Juice", "Niacinamide", "Rosa Damascena Flower Water", "Panthenol", "Sodium Hyaluronate", "Phenoxyethanol", "Ethylhexylglycerin"],
      may: null,
      tip: "Two sprays after makeup, or <b>whenever my skin feels oily.</b>", pairs: ["balm", "oil", "brow"] }
  ];
  var SET = { id: "set", name: "The Glow Set", short: "Glow Set", type: "set", color: "#F4A07A", price: 46, meta: "Lip Oil + Highlighter + Mist" };
  var byId = {}; PRODUCTS.forEach(function (p) { byId[p.id] = p; }); byId.set = SET;

  var GLOSSARY = {
    "Hydrogenated Polyisobutene": ["Cushion gloss", "Gives that smooth, glassy shine without the sticky feeling."],
    "Ricinus Communis (Castor) Seed Oil": ["Castor seed oil", "A plant oil that adds rich shine and helps color glide on evenly."],
    "Simmondsia Chinensis (Jojoba) Seed Oil": ["Jojoba seed oil", "A light plant oil that's very similar to the oils your skin makes naturally."],
    "Squalane": ["Squalane", "A plant-derived moisture booster that keeps skin and lips soft without feeling greasy."],
    "Prunus Armeniaca (Apricot) Kernel Oil": ["Apricot kernel oil", "A soft, nourishing oil pressed from apricot seeds."],
    "Tocopheryl Acetate": ["Vitamin E (stable form)", "Helps condition skin and keeps the formula fresh."],
    "Tocopherol": ["Vitamin E", "An antioxidant that protects the oils in the formula from going off."],
    "Flavor (Aroma)": ["Flavor", "Gives a light, sweet taste. Totally normal for lip products."],
    "Benzyl Alcohol": ["Preservative", "Keeps the product safe from bacteria once it's open."],
    "Aqua (Water)": ["Water", "The base that makes water-based formulas light and fresh."],
    "Glycerin": ["Glycerin", "A classic hydrator that draws moisture into the skin."],
    "Propanediol": ["Propanediol", "A plant-derived (corn) hydrator that helps the formula feel silky."],
    "Butylene Glycol": ["Butylene glycol", "Helps the formula spread evenly and hold onto moisture."],
    "Betaine": ["Betaine", "A gentle hydrator that comes from sugar beets."],
    "Hydroxyethylcellulose": ["Plant cellulose", "A plant-based thickener that gives gels their bouncy texture."],
    "Rosa Damascena Flower Water": ["Rose water", "Soothing and fresh, with a soft natural scent."],
    "Sodium Hyaluronate": ["Hyaluronic acid", "Holds water like a sponge, for plump, hydrated skin."],
    "Phenoxyethanol": ["Preservative", "Keeps water-based products safe from mold and bacteria."],
    "Ethylhexylglycerin": ["Preservative helper", "Helps the preservative work better, so less of it is needed."],
    "Copernicia Cerifera (Carnauba) Wax": ["Carnauba wax", "A plant wax from palm leaves that builds lash volume."],
    "Glyceryl Stearate": ["Texture helper", "Helps oil and water blend into a smooth, creamy formula."],
    "Stearic Acid": ["Fatty acid", "Gives the formula body so it coats each lash evenly."],
    "Acacia Senegal Gum": ["Acacia gum", "A natural tree gum that helps lashes hold their curl."],
    "Panthenol": ["Vitamin B5", "Conditions lashes, brows and skin."],
    "Aminomethyl Propanediol": ["pH balancer", "Keeps the formula at a skin-friendly pH."],
    "Iron Oxides (CI 77499)": ["Black mineral pigment", "Gives mascara its deep black color."],
    "PVP": ["Flexible hold", "Forms a light, invisible film that keeps brows in place all day."],
    "Polysorbate 20": ["Mixing helper", "Helps the ingredients blend so the gel stays clear."],
    "Aloe Barbadensis Leaf Juice": ["Aloe vera", "Cooling and calming, straight from the aloe leaf."],
    "Caprylic/Capric Triglyceride": ["Coconut-derived oil", "A light, silky oil that helps the balm melt onto skin."],
    "Euphorbia Cerifera (Candelilla) Wax": ["Candelilla wax", "A plant wax that gives balms their shape."],
    "Butyrospermum Parkii (Shea) Butter": ["Shea butter", "A rich, creamy butter that softens skin."],
    "Silica": ["Silica", "A fine mineral powder that blurs and softens the finish."],
    "Niacinamide": ["Vitamin B3", "Helps skin look more even and less shiny over time."],
    "Mica": ["Mica", "A natural mineral that gives shimmer and glow."],
    "Titanium Dioxide (CI 77891)": ["White mineral pigment", "Brightens shades and makes them more opaque."],
    "Iron Oxides (CI 77491)": ["Red mineral pigment", "A mineral pigment for warm shades. A mineral, not a dye."],
    "Iron Oxides (CI 77491, CI 77492)": ["Mineral pigments", "Mineral pigments that create the golden and rosy tones."]
  };
  var gl = function (inci) { return GLOSSARY[inci] || [inci, "A carefully chosen ingredient in this formula."]; };

  /* ------------------------------------------------------------------
     PRODUCT ART (inline SVG)
  ------------------------------------------------------------------ */
  var uid = 0;
  function art(type, c) {
    var id = "g" + (++uid);
    var defs = '<defs><linearGradient id="' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".85" stop-color="#000" stop-opacity=".12"/></linearGradient></defs>';
    var label = function (x, y, rot) { return '<text x="' + x + '" y="' + y + '" transform="rotate(' + (rot || 0) + ' ' + x + ' ' + y + ')" font-family="Playfair Display, Georgia, serif" font-style="italic" font-weight="700" font-size="7" fill="#fff" fill-opacity=".9" text-anchor="middle">tazzy</text>'; };
    var ink = "#1C1518", s = "";
    if (type === "oil") {
      s = '<rect x="21" y="6" width="18" height="40" rx="6" fill="' + ink + '"/><rect x="18" y="44" width="24" height="70" rx="9" fill="' + c + '"/><rect x="18" y="44" width="24" height="70" rx="9" fill="url(#' + id + ')"/>' + label(30, 86, -90);
    } else if (type === "tint") {
      s = '<rect x="21" y="18" width="18" height="40" rx="5" fill="' + ink + '"/><rect x="13" y="54" width="34" height="60" rx="12" fill="' + c + '"/><rect x="13" y="54" width="34" height="60" rx="12" fill="url(#' + id + ')"/>' + label(30, 90, 0);
    } else if (type === "mascara") {
      s = '<rect x="21" y="4" width="18" height="44" rx="8" fill="#E9DCCF"/><rect x="20" y="46" width="20" height="68" rx="9" fill="' + c + '"/><rect x="20" y="46" width="20" height="3" fill="#FF6FA8"/><rect x="20" y="46" width="20" height="68" rx="9" fill="url(#' + id + ')"/>' + label(30, 82, -90);
    } else if (type === "brow") {
      s = '<rect x="22" y="4" width="16" height="46" rx="7" fill="' + ink + '"/><rect x="21" y="48" width="18" height="66" rx="8" fill="' + c + '" fill-opacity=".85"/><rect x="25" y="54" width="10" height="54" rx="5" fill="#fff" fill-opacity=".35"/><rect x="21" y="48" width="18" height="66" rx="8" fill="url(#' + id + ')"/>' + label(30, 82, -90);
    } else if (type === "balm") {
      s = '<rect x="6" y="58" width="48" height="20" rx="8" fill="' + ink + '"/><rect x="8" y="74" width="44" height="40" rx="10" fill="' + c + '"/><rect x="8" y="74" width="44" height="40" rx="10" fill="url(#' + id + ')"/><circle cx="20" cy="88" r="2" fill="#fff" fill-opacity=".7"/><circle cx="40" cy="98" r="1.4" fill="#fff" fill-opacity=".7"/>' + label(30, 100, 0);
    } else if (type === "mist") {
      s = '<rect x="20" y="10" width="20" height="18" rx="4" fill="' + ink + '"/><rect x="25" y="26" width="10" height="14" fill="#E9DCCF"/><rect x="13" y="38" width="34" height="76" rx="13" fill="' + c + '"/><rect x="13" y="38" width="34" height="76" rx="13" fill="url(#' + id + ')"/>' + label(30, 82, 0);
    }
    return '<svg viewBox="0 0 60 120" aria-hidden="true" focusable="false">' + defs + s + "</svg>";
  }
  function setArt() { return art("oil", byId.oil.color) + art("balm", byId.balm.color) + art("mist", byId.mist.color); }
  function artFor(p) { return p.type === "set" ? '<span style="display:flex">' + setArt() + "</span>" : art(p.type, p.color); }

  /* ------------------------------------------------------------------
     RENDER: INSERT FRONT + BACK, TRI-FOLD
  ------------------------------------------------------------------ */
  $('[data-render="front-index"]').innerHTML = PRODUCTS.map(function (p) {
    return '<li><b>' + p.num + '</b><span class="swatch" style="--c:' + p.color + '"></span>' + esc(p.name) + "</li>";
  }).join("");

  $('[data-render="back-grid"]').innerHTML = PRODUCTS.map(function (p) {
    return '<div class="bb" style="--c:' + p.color + '">' +
      '<div class="bb-head"><span class="bb-num">' + p.num + '</span><span class="bb-name">' + esc(p.name) + '</span><span class="bb-wt">' + p.wt + "</span></div>" +
      '<div class="bb-bar"></div>' +
      '<p class="bb-ing">' + esc(p.ing.join(", ")) + ".</p>" +
      (p.may ? '<p class="bb-may">(+/−) May contain: ' + esc(p.may.join(", ")) + ".</p>" : "") +
      "</div>";
  }).join("");

  function tfBlock(list) {
    return list.map(function (p) {
      return '<div class="tf-prod"><b><span class="swatch" style="--c:' + p.color + '"></span>' + p.num + " " + esc(p.name) + '</b><p>' + esc(p.ing.join(", ")) + "." + (p.may ? " (+/−) " + esc(p.may.join(", ")) + "." : "") + "</p></div>";
    }).join("");
  }
  $('[data-render="tf-a"]').innerHTML = tfBlock(PRODUCTS.slice(0, 3));
  $('[data-render="tf-b"]').innerHTML = tfBlock(PRODUCTS.slice(3));

  /* clones of the insert faces (format A fan + zoom) */
  function cloneFace(which) {
    var src = $(".face-" + which + " > .face-inner");
    var c = src.cloneNode(true);
    $$("img", c).forEach(function (i) { i.alt = ""; });
    return c;
  }
  $$("[data-clone]").forEach(function (host) { host.appendChild(cloneFace(host.getAttribute("data-clone"))); });

  /* ------------------------------------------------------------------
     FIT 500×700 artboards to their containers
  ------------------------------------------------------------------ */
  var fitRO = "ResizeObserver" in window ? new ResizeObserver(function (entries) {
    entries.forEach(function (e) { fit(e.target); });
  }) : null;
  function fit(el) {
    var w = el.clientWidth;
    if (w) el.style.setProperty("--s", (w / 500).toFixed(4));
  }
  function observeFit(el) { fit(el); if (fitRO) fitRO.observe(el); }
  $$(".insert-fit").forEach(observeFit);
  window.addEventListener("resize", function () { $$(".insert-fit").forEach(fit); });

  /* ------------------------------------------------------------------
     STAGE CONTROLS: flip, guides, magnifier, zoom
  ------------------------------------------------------------------ */
  var stage = $("[data-stage]");
  var insert = $("[data-insert]");
  var flipBtn = $("[data-flip]");
  var flipped = false;

  flipBtn.addEventListener("click", function () {
    flipped = !flipped;
    insert.classList.toggle("is-flipped", flipped);
    flipBtn.setAttribute("aria-pressed", String(flipped));
    $("[data-flip-label]").textContent = flipped ? "Flip to front" : "Flip to back";
    refreshLoupe();
  });

  var guidesBtn = $("[data-guides]");
  guidesBtn.addEventListener("click", function () {
    var on = stage.classList.toggle("show-guides");
    guidesBtn.setAttribute("aria-pressed", String(on));
  });

  var loupe = $("[data-loupe]"), loupeInner = $("[data-loupe-inner]");
  var loupeBtn = $("[data-loupe-toggle]");
  var loupeOn = false;
  function refreshLoupe() {
    loupeInner.innerHTML = "";
    loupeInner.appendChild(cloneFace(flipped ? "back" : "front"));
  }
  loupeBtn.addEventListener("click", function () {
    loupeOn = !loupeOn;
    stage.classList.toggle("loupe-on", loupeOn);
    loupeBtn.setAttribute("aria-pressed", String(loupeOn));
    if (loupeOn) { refreshLoupe(); toast("Move over the card to read the fine print"); }
    else loupe.classList.remove("is-visible");
  });
  stage.addEventListener("mousemove", function (e) {
    if (!loupeOn) return;
    var fitEl = $(".insert-fit", stage);
    var r = fitEl.getBoundingClientRect();
    var sr = stage.getBoundingClientRect();
    var inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    loupe.classList.toggle("is-visible", inside);
    if (!inside) return;
    var s = r.width / 500;
    var px = (e.clientX - r.left) / s, py = (e.clientY - r.top) / s;
    var z = s * 2.4, R = 100;
    loupe.style.left = (e.clientX - sr.left - R) + "px";
    loupe.style.top = (e.clientY - sr.top - R) + "px";
    loupeInner.style.transform = "translate(" + (R - px * z) + "px," + (R - py * z) + "px) scale(" + z + ")";
  });
  stage.addEventListener("mouseleave", function () { loupe.classList.remove("is-visible"); });

  var zoomModal = $("[data-zoom-modal]"), zoomSheet = $("[data-zoom-sheet]");
  var lastFocus = null;
  $("[data-zoom]").addEventListener("click", function () {
    lastFocus = document.activeElement;
    zoomSheet.innerHTML = "";
    ["front", "back"].forEach(function (w) {
      var f = document.createElement("div"); f.className = "insert-fit";
      var h = document.createElement("div"); h.className = "clone-host";
      h.appendChild(cloneFace(w)); f.appendChild(h); zoomSheet.appendChild(f);
    });
    zoomModal.hidden = false;
    document.body.classList.add("no-scroll");
    $$(".insert-fit", zoomSheet).forEach(observeFit);
    $("[data-zoom-close]").focus();
  });
  function closeZoom() {
    if (zoomModal.hidden) return;
    zoomModal.hidden = true;
    document.body.classList.remove("no-scroll");
    $$(".insert-fit", zoomSheet).forEach(function (el) { if (fitRO) fitRO.unobserve(el); });
    if (lastFocus) lastFocus.focus();
  }
  $("[data-zoom-close]").addEventListener("click", closeZoom);
  zoomModal.addEventListener("click", function (e) { if (e.target === zoomModal || e.target.classList.contains("zoom-scroll")) closeZoom(); });

  /* ------------------------------------------------------------------
     FORMAT TABS
  ------------------------------------------------------------------ */
  var tabs = $$("[data-tab]");
  var foldOpenedOnce = false;
  function selectTab(btn, focus) {
    tabs.forEach(function (t) {
      var on = t === btn;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute("aria-controls"));
      panel.hidden = !on;
      panel.classList.toggle("is-active", on);
    });
    if (focus) btn.focus();
    $$(".insert-fit").forEach(fit);
    if (btn.getAttribute("data-tab") === "fold" && !foldOpenedOnce) {
      foldOpenedOnce = true;
      setTimeout(function () { setFold(true); }, reduce ? 0 : 700);
    }
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { selectTab(t); });
    t.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      selectTab(tabs[(i + d + tabs.length) % tabs.length], true);
    });
  });

  /* tri-fold */
  var trifold = $("[data-trifold]"), foldBtn = $("[data-fold-toggle]");
  function setFold(open) {
    trifold.classList.toggle("is-open", open);
    foldBtn.textContent = open ? "Fold it back" : "Unfold it";
    foldBtn.setAttribute("aria-pressed", String(open));
  }
  foldBtn.addEventListener("click", function () { setFold(!trifold.classList.contains("is-open")); });
  trifold.addEventListener("click", function () { setFold(!trifold.classList.contains("is-open")); });

  /* mini book */
  var pages = [
    '<div class="bp-cover"><div class="tf-orb"></div><span class="ins-wordmark" style="font-size:30px">' + LOGO + '</span><div style="position:relative"><p class="tf-cover-title" style="font-size:38px">The<br><em>Ingredient</em><br>Book</p></div><p class="tf-mono" style="position:relative;margin:0">Vol. 01 · 6 products inside</p></div>',
    '<p class="bp-num"><span>Hi, I’m Kenzie</span><span>p. 1</span></p><p class="bp-note">If I wouldn’t use something <em>myself,</em> I don’t want to make it.</p><p class="bp-small">One page per product: what’s in it, what it does, and how I actually use it. I have really oily skin, so I read the back of everything.</p><p class="tf-sign" style="margin-top:18px">♡ Kenzie</p>'
  ].concat(PRODUCTS.map(function (p, i) {
    return '<p class="bp-num"><span>' + p.num + " · " + esc(p.short) + "</span><span>p. " + (i + 2) + "</span></p>" +
      '<div class="bp-art" style="--c:' + p.color + '">' + art(p.type, p.color) + "</div>" +
      '<p class="bp-name">' + esc(p.name) + "</p>" +
      '<p class="bp-ing">' + esc(p.ing.join(", ")) + "." + (p.may ? " (+/−) " + esc(p.may.join(", ")) + "." : "") + "</p>" +
      '<p class="bp-tip">Kenzie’s tip: ' + p.tip + "</p>";
  })).concat([
    '<div class="bp-back"><img src="' + BASE + 'qr.svg" alt=""><p>Scan for the always up-to-date list<br>and what every ingredient does.</p><span class="ins-wordmark" style="font-size:22px">' + LOGO + '</span></div>'
  ]);
  var page = 0, bookPage = $("[data-book-page]"), dotsWrap = $("[data-book-dots]"), turning = false;
  dotsWrap.innerHTML = pages.map(function (_, i) { return '<button type="button" aria-label="Go to page ' + (i + 1) + '"></button>'; }).join("");
  var dots = $$("button", dotsWrap);
  function paint() {
    bookPage.innerHTML = pages[page];
    dots.forEach(function (d, i) { d.classList.toggle("on", i === page); d.setAttribute("aria-current", i === page ? "true" : "false"); });
    $("[data-book-prev]").disabled = page === 0;
    $("[data-book-next]").disabled = page === pages.length - 1;
  }
  function goPage(n) {
    if (turning || n === page || n < 0 || n >= pages.length) return;
    var back = n < page;
    if (reduce) { page = n; paint(); return; }
    turning = true;
    bookPage.className = "book-page turn-out" + (back ? " back" : "");
    setTimeout(function () {
      page = n; paint();
      bookPage.className = "book-page turn-in" + (back ? " back" : "");
      setTimeout(function () { bookPage.className = "book-page"; turning = false; }, 400);
    }, 320);
  }
  $("[data-book-prev]").addEventListener("click", function () { goPage(page - 1); });
  $("[data-book-next]").addEventListener("click", function () { goPage(page + 1); });
  dots.forEach(function (d, i) { d.addEventListener("click", function () { goPage(i); }); });
  $("[data-book]").addEventListener("click", function () { goPage(page === pages.length - 1 ? 0 : page + 1); });
  paint();

  /* ------------------------------------------------------------------
     INGREDIENTS PAGE (demo)
  ------------------------------------------------------------------ */
  var chipsWrap = $("[data-chips]"), list = $("[data-prod-list]"), search = $("[data-search]"), resultLine = $("[data-result-line]");
  var defPanel = $("[data-def-panel]");
  var filter = "all", query = "";

  chipsWrap.innerHTML = '<button type="button" data-chip="all" aria-pressed="true">All products</button>' +
    PRODUCTS.map(function (p) { return '<button type="button" data-chip="' + p.id + '" aria-pressed="false"><span class="swatch" style="--c:' + p.color + '"></span>' + esc(p.short) + "</button>"; }).join("");

  list.innerHTML = PRODUCTS.map(function (p) {
    var pills = p.ing.map(function (n) { return '<button type="button" class="pill" data-ing="' + esc(n) + '">' + esc(n) + "</button>"; });
    if (p.may) pills = pills.concat(p.may.map(function (n) { return '<button type="button" class="pill is-color" data-ing="' + esc(n) + '" title="May contain, varies by shade">+/− ' + esc(n) + "</button>"; }));
    return '<article class="prod" data-prod="' + p.id + '" style="--c:' + p.color + '">' +
      '<div class="prod-art">' + art(p.type, p.color) + "</div>" +
      '<div><div class="prod-top"><div><h4 class="prod-name">' + esc(p.name) + '</h4><p class="prod-meta">' + p.num + " · " + esc(p.meta) + " · " + p.wt + "</p></div>" +
      '<div class="prod-buy"><span class="prod-price">$' + p.price + '</span><button type="button" class="add-btn" data-add="' + p.id + '">Add to bag</button></div></div>' +
      '<div class="pills">' + pills.join("") + "</div></div></article>";
  }).join("");

  var allIng = {};
  PRODUCTS.forEach(function (p) { p.ing.concat(p.may || []).forEach(function (n) { allIng[n] = 1; }); });
  var ingCount = Object.keys(allIng).length;

  function matches(inci, q) {
    if (!q) return false;
    var g = gl(inci);
    return (inci + " " + g[0]).toLowerCase().indexOf(q) > -1;
  }
  function highlight(text, q) {
    var i = text.toLowerCase().indexOf(q);
    if (!q || i < 0) return esc(text);
    return esc(text.slice(0, i)) + "<mark>" + esc(text.slice(i, i + q.length)) + "</mark>" + esc(text.slice(i + q.length));
  }
  function apply() {
    var shown = 0;
    $$(".prod", list).forEach(function (card) {
      var id = card.getAttribute("data-prod");
      var hits = 0;
      $$(".pill", card).forEach(function (pill) {
        var inci = pill.getAttribute("data-ing");
        var prefix = pill.classList.contains("is-color") ? "+/− " : "";
        var hit = matches(inci, query);
        if (hit) hits++;
        pill.classList.toggle("is-hit", hit);
        pill.classList.toggle("is-dim", !!query && !hit);
        pill.innerHTML = esc(prefix) + (hit ? highlight(inci, query) : esc(inci));
      });
      var visible = (filter === "all" || filter === id) && (!query || hits > 0);
      card.hidden = !visible;
      if (visible) shown++;
    });
    if (query) {
      resultLine.textContent = shown ? shown + (shown === 1 ? " product contains" : " products contain") + " “" + query + "”" : "No products contain “" + query + "”. Try “mica” or “glycerin”.";
    } else if (filter !== "all") {
      resultLine.textContent = "Showing " + byId[filter].name;
    } else {
      resultLine.textContent = PRODUCTS.length + " products · " + ingCount + " ingredients · nothing hidden";
    }
  }
  chipsWrap.addEventListener("click", function (e) {
    var b = e.target.closest("[data-chip]"); if (!b) return;
    filter = b.getAttribute("data-chip");
    $$("[data-chip]", chipsWrap).forEach(function (c) { c.setAttribute("aria-pressed", String(c === b)); });
    apply();
  });
  search.addEventListener("input", function () { query = search.value.trim().toLowerCase(); apply(); });

  list.addEventListener("click", function (e) {
    var pill = e.target.closest(".pill");
    if (pill) {
      var inci = pill.getAttribute("data-ing"), g = gl(inci);
      $$(".pill", list).forEach(function (p) { p.classList.toggle("is-active", p.getAttribute("data-ing") === inci); });
      var found = PRODUCTS.filter(function (p) { return p.ing.indexOf(inci) > -1 || (p.may || []).indexOf(inci) > -1; });
      defPanel.innerHTML = '<p class="eyebrow">' + esc(inci) + '</p><h4 class="def-name">' + esc(g[0]) + '</h4><p class="def-text">' + esc(g[1]) + '</p><p class="def-found">Found in: ' + found.map(function (p) { return "<b>" + esc(p.name) + "</b>"; }).join(", ") + "</p>";
      defPanel.classList.remove("pop"); void defPanel.offsetWidth; defPanel.classList.add("pop");
      if (window.innerWidth <= 1060) defPanel.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
      return;
    }
    var add = e.target.closest("[data-add]");
    if (add) {
      cartAdd(add.getAttribute("data-add"), 1);
      add.classList.add("added"); add.textContent = "Added ✓";
      setTimeout(function () { add.classList.remove("added"); add.textContent = "Add to bag"; }, 1600);
      openCart(add);
    }
  });
  apply();

  /* ------------------------------------------------------------------
     SIDE CART
  ------------------------------------------------------------------ */
  var cartEl = $("[data-cart]"), scrim = $("[data-cart-scrim]");
  var linesEl = $("[data-cart-lines]"), emptyEl = $("[data-cart-empty]"), bundleEl = $("[data-bundle]"), upsEl = $("[data-upsells]");
  var REWARD = 35;
  var cart = []; // [{id, qty}]
  var lastAdded = "oil";
  var cartOpener = null;
  $("[data-bundle-art]").innerHTML = setArt();

  function cartAdd(id, n) {
    var line = cart.filter(function (l) { return l.id === id; })[0];
    if (line) line.qty += n; else cart.push({ id: id, qty: n });
    if (id !== "set") lastAdded = id;
    renderCart(true);
  }
  function cartSet(id, qty) {
    cart = cart.map(function (l) { if (l.id === id) l.qty = qty; return l; }).filter(function (l) { return l.qty > 0; });
    renderCart(false);
  }
  function totals() {
    return cart.reduce(function (a, l) { a.qty += l.qty; a.sum += byId[l.id].price * l.qty; return a; }, { qty: 0, sum: 0 });
  }
  function renderCart(bump) {
    var t = totals();
    linesEl.innerHTML = cart.map(function (l) {
      var p = byId[l.id];
      return '<li class="line" style="--c:' + p.color + '"><div class="line-art">' + artFor(p) + '</div><div><p class="line-name">' + esc(p.name) + '</p><p class="line-sub">' + esc(p.meta) + '</p>' +
        '<div class="qty"><button type="button" data-qty="' + l.id + '" data-d="-1" aria-label="Decrease ' + esc(p.name) + '">−</button><span>' + l.qty + '</span><button type="button" data-qty="' + l.id + '" data-d="1" aria-label="Increase ' + esc(p.name) + '">+</button></div></div>' +
        '<div class="line-right"><span class="line-price">' + money(p.price * l.qty) + '</span><button type="button" class="line-remove" data-remove="' + l.id + '">Remove</button></div></li>';
    }).join("");
    emptyEl.hidden = cart.length > 0;
    bundleEl.hidden = cart.some(function (l) { return l.id === "set"; });

    // upsells: complements of the last added item first, then the rest, skipping what's in the bag
    var inBag = {}; cart.forEach(function (l) { inBag[l.id] = 1; });
    var order = (byId[lastAdded].pairs || []).concat(PRODUCTS.map(function (p) { return p.id; }));
    var seen = {}, picks = [];
    order.forEach(function (id) { if (!seen[id] && !inBag[id] && id !== lastAdded && picks.length < 4) { seen[id] = 1; picks.push(byId[id]); } });
    if (!cart.length) picks = PRODUCTS.slice(0, 4);
    upsEl.innerHTML = picks.map(function (p) {
      return '<div class="up" style="--c:' + p.color + '"><div class="up-art">' + art(p.type, p.color) + '</div><p class="up-name">' + esc(p.name) + '</p><div class="up-row"><b>$' + p.price + '</b><button type="button" class="up-add" data-up="' + p.id + '" aria-label="Add ' + esc(p.name) + '">+</button></div></div>';
    }).join("");
    upsEl.parentElement.hidden = picks.length === 0;

    // reward
    var left = Math.max(0, REWARD - t.sum);
    $("[data-reward-text]").textContent = left > 0 ? "Add " + money(left) + " more for a free Kenzie sticker sheet ✦" : "You unlocked a free Kenzie sticker sheet ✦";
    $("[data-reward-fill]").style.width = Math.min(100, (t.sum / REWARD) * 100) + "%";
    $(".reward").classList.toggle("done", left === 0);

    $("[data-subtotal]").textContent = money(t.sum);
    $("[data-cart-count]").textContent = "(" + t.qty + ")";
    $$("[data-bag-count]").forEach(function (b) {
      b.textContent = t.qty;
      b.classList.toggle("has", t.qty > 0);
      if (bump && !reduce) { var btn = b.parentElement; btn.classList.remove("bump"); void btn.offsetWidth; btn.classList.add("bump"); }
    });
  }

  function openCart(opener) {
    cartOpener = opener || document.activeElement;
    scrim.hidden = false;
    requestAnimationFrame(function () { scrim.classList.add("is-open"); cartEl.classList.add("is-open"); });
    cartEl.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    setTimeout(function () { $("[data-close-cart]").focus(); }, 60);
  }
  function closeCart() {
    if (!cartEl.classList.contains("is-open")) return;
    cartEl.classList.remove("is-open"); scrim.classList.remove("is-open");
    cartEl.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    setTimeout(function () { scrim.hidden = true; }, 400);
    if (cartOpener && cartOpener.focus) cartOpener.focus();
  }
  $$("[data-open-cart]").forEach(function (b) { b.addEventListener("click", function () { openCart(b); }); });
  $("[data-close-cart]").addEventListener("click", closeCart);
  scrim.addEventListener("click", closeCart);

  cartEl.addEventListener("click", function (e) {
    var q = e.target.closest("[data-qty]");
    if (q) { var id = q.getAttribute("data-qty"); var l = cart.filter(function (x) { return x.id === id; })[0]; cartSet(id, l.qty + Number(q.getAttribute("data-d"))); return; }
    var r = e.target.closest("[data-remove]");
    if (r) { cartSet(r.getAttribute("data-remove"), 0); return; }
    var u = e.target.closest("[data-up]");
    if (u) { cartAdd(u.getAttribute("data-up"), 1); toast(byId[u.getAttribute("data-up")].name + " added"); return; }
    if (e.target.closest("[data-add-bundle]")) { cartAdd("set", 1); toast("The Glow Set added. You saved $6"); return; }
    if (e.target.closest("[data-checkout]")) { toast(totals().qty ? "Demo only. Real checkout runs through Shopify." : "Your bag is empty. Add something first ✦"); }
  });
  $("[data-gift]").addEventListener("change", function (e) { toast(e.target.checked ? "Kenzie note card added ✦" : "Note card removed"); });

  // focus trap inside the open cart
  cartEl.addEventListener("keydown", function (e) {
    if (e.key !== "Tab") return;
    var f = $$("button, input, [href]", cartEl).filter(function (el) { return !el.disabled && el.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeCart(); closeZoom(); } });
  renderCart(false);

  /* ------------------------------------------------------------------
     TOAST, REVEAL, NAV
  ------------------------------------------------------------------ */
  var toastEl = $("[data-toast]"), toastT;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove("show"); }, 2400);
  }

  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach(function (el) { io.observe(el); });

    var navLinks = $$(".topnav a").filter(function (a) { return a.getAttribute("href").charAt(0) === "#"; });
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.toggle("is-current", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["guide", "formats", "scan"].forEach(function (id) { navIO.observe(document.getElementById(id)); });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  }

  var topbar = $(".topbar");
  window.addEventListener("scroll", function () { topbar.classList.toggle("is-stuck", window.scrollY > 10); }, { passive: true });

  // arriving from the QR code: make sure the demo page is visible
  if (location.hash === "#ingredients-page") {
    $$(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  }
})();
