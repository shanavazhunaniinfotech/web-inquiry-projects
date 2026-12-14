/* ARC. Brow Science — Concept V1 "Clinical Lab" — shared JS (homepage + PDP) */
(function () {
  "use strict";

  /* ------------------------------------------------------------------
     1. SVG ART (product is drawn — no photography exists yet)
  ------------------------------------------------------------------ */
  var uidN = 0;
  function uid(p) { uidN += 1; return (p || "a") + uidN; }

  function bottleDefs(u) {
    return '' +
      '<linearGradient id="' + u + 'g" x1="0" x2="1" y1="0" y2="0">' +
        '<stop offset="0" stop-color="#bcc5ce"/><stop offset=".1" stop-color="#e6eaee"/><stop offset=".3" stop-color="#ffffff"/>' +
        '<stop offset=".58" stop-color="#f0f3f5"/><stop offset=".86" stop-color="#d2d9e0"/><stop offset="1" stop-color="#aeb8c2"/></linearGradient>' +
      '<linearGradient id="' + u + 'c" x1="0" x2="1" y1="0" y2="0">' +
        '<stop offset="0" stop-color="#5f3412"/><stop offset=".18" stop-color="#a8682f"/><stop offset=".38" stop-color="#f3cfa6"/>' +
        '<stop offset=".52" stop-color="#c98447"/><stop offset=".78" stop-color="#8a4f20"/><stop offset="1" stop-color="#4f2a0e"/></linearGradient>' +
      '<linearGradient id="' + u + 'b" x1="0" x2="1" y1="0" y2="0">' +
        '<stop offset="0" stop-color="#03070a"/><stop offset=".28" stop-color="#243240"/><stop offset=".42" stop-color="#55636f"/>' +
        '<stop offset=".58" stop-color="#1a2632"/><stop offset="1" stop-color="#03070a"/></linearGradient>' +
      '<linearGradient id="' + u + 'l" x1="0" x2="0" y1="0" y2="1">' +
        '<stop offset="0" stop-color="#e9c39c" stop-opacity=".0"/><stop offset=".25" stop-color="#e2b58a" stop-opacity=".35"/><stop offset="1" stop-color="#b87333" stop-opacity=".45"/></linearGradient>' +
      '<radialGradient id="' + u + 's" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#0f1a24" stop-opacity=".32"/><stop offset="1" stop-color="#0f1a24" stop-opacity="0"/></radialGradient>' +
      '<clipPath id="' + u + 'k"><path d="M44 198 C44 182 60 174 80 174 L120 174 C140 174 156 182 156 198 L156 402 C156 414 148 422 136 422 L64 422 C52 422 44 414 44 402 Z"/></clipPath>';
  }

  // one bottle drawn in a 200 x 440 box
  function bottleBody(u, o) {
    o = o || {};
    var ribs = "";
    for (var i = 0; i < 10; i++) ribs += '<rect x="' + (66 + i * 7) + '" y="110" width="1.4" height="44" fill="#000" opacity=".14"/>';
    var cap = o.noCap ? '' :
      '<path d="M71 106 L71 62 C71 22 129 22 129 62 L129 106 Z" fill="url(#' + u + 'b)"/>' +
      '<rect x="82" y="38" width="5" height="62" rx="2.5" fill="#fff" opacity=".22"/>' +
      '<path d="M71 92 H129" stroke="#000" stroke-opacity=".35"/>';
    var label = o.back ? backLabel() : frontLabel();
    return '' +
      '<ellipse cx="100" cy="426" rx="82" ry="10" fill="url(#' + u + 's)"/>' +
      cap +
      '<rect x="62" y="104" width="76" height="54" rx="5" fill="url(#' + u + 'c)"/>' + ribs +
      '<rect x="60" y="102" width="80" height="9" rx="3" fill="url(#' + u + 'c)"/>' +
      '<rect x="60" y="152" width="80" height="8" rx="3" fill="url(#' + u + 'c)"/>' +
      '<rect x="77" y="158" width="46" height="20" fill="url(#' + u + 'g)"/>' +
      '<path d="M44 198 C44 182 60 174 80 174 L120 174 C140 174 156 182 156 198 L156 402 C156 414 148 422 136 422 L64 422 C52 422 44 414 44 402 Z" fill="url(#' + u + 'g)" stroke="#0f1a24" stroke-opacity=".14"/>' +
      '<g clip-path="url(#' + u + 'k)"><rect x="40" y="330" width="120" height="100" fill="url(#' + u + 'l)"/>' +
        '<rect x="96" y="150" width="8" height="250" rx="4" fill="#fff" opacity=".35"/></g>' +
      label +
      '<rect x="51" y="192" width="7" height="206" rx="3.5" fill="#fff" opacity=".85"/>' +
      '<rect x="143" y="204" width="3" height="186" rx="1.5" fill="#fff" opacity=".55"/>' +
      '<path d="M58 182 C66 177 78 176 90 176" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8" fill="none"/>';
  }

  function frontLabel() {
    return '' +
      '<rect x="58" y="226" width="84" height="156" rx="3" fill="#fff" stroke="#0f1a24" stroke-opacity=".12"/>' +
      '<rect x="58" y="226" width="84" height="5" rx="2" fill="#0f1a24"/>' +
      '<text x="100" y="270" text-anchor="middle" font-family="Manrope, sans-serif" font-weight="800" font-size="29" fill="#0f1a24" letter-spacing="-1">ARC<tspan fill="#b87333">.</tspan></text>' +
      '<text x="100" y="284" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.4" fill="#5b6774" letter-spacing="2.2">BROW SCIENCE</text>' +
      '<rect x="78" y="294" width="44" height="1" fill="#b87333"/>' +
      '<text x="100" y="310" text-anchor="middle" font-family="Manrope, sans-serif" font-weight="800" font-size="7.6" fill="#0f1a24" letter-spacing=".6">LAMINATION</text>' +
      '<text x="100" y="320" text-anchor="middle" font-family="Manrope, sans-serif" font-weight="800" font-size="7.6" fill="#0f1a24" letter-spacing=".6">RECOVERY SERUM</text>' +
      '<text x="100" y="340" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="5.4" fill="#5b6774" letter-spacing=".8">FORMULA 01 · pH 5.5</text>' +
      '<text x="100" y="352" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="5.4" fill="#5b6774" letter-spacing=".8">10 ml ℮ 0.34 fl oz</text>' +
      '<rect x="68" y="361" width="64" height="12" rx="6" fill="none" stroke="#b87333" stroke-width=".8"/>' +
      '<text x="100" y="369.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="4.6" fill="#9a5d27" letter-spacing=".9">PROFESSIONAL USE</text>';
  }

  function backLabel() {
    var lines = ["AQUA, GLYCERIN, PANTHENOL,", "HYDROLYZED KERATIN,", "RICINUS COMMUNIS SEED OIL,", "ARGANIA SPINOSA KERNEL OIL,", "CERAMIDE NP, SODIUM", "HYALURONATE, LACTIC ACID…"];
    var t = "";
    lines.forEach(function (l, i) { t += '<text x="66" y="' + (290 + i * 9) + '" font-family="JetBrains Mono, monospace" font-size="4.6" fill="#5b6774">' + l + '</text>'; });
    var bars = "";
    var w = [2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 1, 2, 1, 3, 2, 1, 2];
    var x = 72;
    w.forEach(function (bw, i) { if (i % 2 === 0) bars += '<rect x="' + x + '" y="352" width="' + bw + '" height="16" fill="#0f1a24"/>'; x += bw + 1.4; });
    return '' +
      '<rect x="58" y="226" width="84" height="156" rx="3" fill="#fff" stroke="#0f1a24" stroke-opacity=".12"/>' +
      '<text x="66" y="246" font-family="Manrope, sans-serif" font-weight="800" font-size="12" fill="#0f1a24">ARC<tspan fill="#b87333">.</tspan></text>' +
      '<text x="134" y="246" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="5" fill="#9a5d27">F-01</text>' +
      '<text x="66" y="262" font-family="JetBrains Mono, monospace" font-size="5" fill="#0f1a24" letter-spacing=".6">DIRECTIONS</text>' +
      '<text x="66" y="271" font-family="Manrope, sans-serif" font-size="4.8" fill="#5b6774">Apply 1 drop post-setting lotion.</text>' +
      '<text x="66" y="281" font-family="JetBrains Mono, monospace" font-size="5" fill="#0f1a24" letter-spacing=".6">INGREDIENTS</text>' + t +
      bars +
      '<text x="66" y="376" font-family="JetBrains Mono, monospace" font-size="4.4" fill="#8a96a3">LOT 0001 · EXP 12/28</text>';
  }

  function bottleSVG(o) {
    var u = uid("bt");
    return '<svg viewBox="0 0 200 440" role="img" aria-label="ARC. Lamination Recovery Serum bottle"><defs>' + bottleDefs(u) + '</defs>' + bottleBody(u, o) + '</svg>';
  }

  // n bottles composed in one SVG
  function packSVG(n) {
    var u = uid("pk");
    var layouts = {
      1: { vb: "0 0 200 440", items: [[0, 0, 1]] },
      2: { vb: "0 0 330 440", items: [[130, 0, 1], [0, 0, 1]] },
      3: { vb: "0 0 420 440", items: [[220, 18, .92], [0, 18, .92], [100, 0, 1]] },
      6: { vb: "0 0 520 470", items: [[70, 0, .78], [190, 0, .78], [310, 0, .78], [0, 70, .86], [160, 70, .86], [320, 70, .86]] }
    };
    var L = layouts[n] || layouts[1];
    var g = "";
    L.items.forEach(function (it) {
      g += '<use href="#' + u + 'one" transform="translate(' + it[0] + ' ' + it[1] + ') scale(' + it[2] + ')"/>';
    });
    return '<svg viewBox="' + L.vb + '" role="img" aria-label="' + n + ' bottle' + (n > 1 ? 's' : '') + ' of ARC. serum"><defs>' + bottleDefs(u) +
      '<g id="' + u + 'one">' + bottleBody(u) + '</g></defs>' + g + '</svg>';
  }

  function dropperSVG() {
    var u = uid("dr");
    return '<svg viewBox="0 0 440 460" role="img" aria-label="Bottle with dropper removed showing serum"><defs>' + bottleDefs(u) +
      '<linearGradient id="' + u + 't" x1="0" x2="1"><stop offset="0" stop-color="#d9e0e6" stop-opacity=".9"/><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#c3ccd4" stop-opacity=".9"/></linearGradient>' +
      '<linearGradient id="' + u + 'd" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f1d2b0"/><stop offset="1" stop-color="#b87333"/></linearGradient></defs>' +
      '<g transform="translate(20 20)">' + bottleBody(u, { noCap: true }) + '</g>' +
      '<g transform="translate(300 40) rotate(14)">' +
        '<path d="M-29 66 L-29 22 C-29 -18 29 -18 29 22 L29 66 Z" fill="url(#' + u + 'b)"/>' +
        '<rect x="-38" y="64" width="76" height="40" rx="5" fill="url(#' + u + 'c)"/>' +
        '<rect x="-7" y="104" width="14" height="210" rx="6" fill="url(#' + u + 't)" stroke="#0f1a24" stroke-opacity=".15"/>' +
        '<rect x="-4" y="220" width="8" height="90" rx="4" fill="url(#' + u + 'd)" opacity=".75"/>' +
        '<path d="M-7 314 L0 330 L7 314 Z" fill="url(#' + u + 't)"/>' +
        '<path d="M0 346 C-7 356 -9 362 -9 367 A9 9 0 0 0 9 367 C9 362 7 356 0 346 Z" fill="url(#' + u + 'd)"/>' +
        '<circle cx="-3" cy="364" r="2" fill="#fff" opacity=".8"/>' +
      '</g></svg>';
  }

  function cartonSVG(withBottle) {
    var u = uid("ct");
    var bottle = withBottle ? '<g transform="translate(250 50) scale(.9)">' + bottleBody(u) + '</g>' : "";
    return '<svg viewBox="0 0 470 460" role="img" aria-label="ARC. carton' + (withBottle ? ' with bottle' : '') + '"><defs>' + bottleDefs(u) +
      '<linearGradient id="' + u + 'f" x1="0" x2="1"><stop offset="0" stop-color="#16232f"/><stop offset="1" stop-color="#0c151d"/></linearGradient></defs>' +
      '<ellipse cx="150" cy="430" rx="130" ry="12" fill="url(#' + u + 's)"/>' +
      '<path d="M60 70 L200 70 L236 50 L96 50 Z" fill="#2b3a48"/>' +
      '<path d="M200 70 L236 50 L236 404 L200 424 Z" fill="#070d13"/>' +
      '<rect x="60" y="70" width="140" height="354" fill="url(#' + u + 'f)"/>' +
      '<rect x="60" y="70" width="140" height="354" fill="none" stroke="#fff" stroke-opacity=".06"/>' +
      '<rect x="66" y="76" width="3" height="342" fill="#fff" opacity=".07"/>' +
      '<text x="130" y="170" text-anchor="middle" font-family="Manrope, sans-serif" font-weight="800" font-size="40" fill="#fff" letter-spacing="-1.5">ARC<tspan fill="#d39561">.</tspan></text>' +
      '<text x="130" y="190" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#aab5bf" letter-spacing="3">BROW SCIENCE</text>' +
      '<rect x="100" y="206" width="60" height="1" fill="#d39561"/>' +
      '<text x="130" y="232" text-anchor="middle" font-family="Manrope, sans-serif" font-weight="700" font-size="10" fill="#fff" letter-spacing="1">LAMINATION</text>' +
      '<text x="130" y="246" text-anchor="middle" font-family="Manrope, sans-serif" font-weight="700" font-size="10" fill="#fff" letter-spacing="1">RECOVERY SERUM</text>' +
      '<g stroke="#d39561" stroke-opacity=".55" fill="none" stroke-width=".8"><path d="M106 300 l12 -7 l12 7 v14 l-12 7 l-12 -7 z"/><path d="M130 300 l12 -7 l12 7 v14 l-12 7 l-12 -7 z"/><path d="M118 321 l12 7 v14 l-12 7"/></g>' +
      '<text x="130" y="390" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#aab5bf" letter-spacing="1.2">FORMULA 01 · 10 ml</text>' +
      '<text x="130" y="404" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6" fill="#d39561" letter-spacing="1.2">PROFESSIONAL USE ONLY</text>' +
      bottle + '</svg>';
  }

  function macroSVG() {
    var u = uid("mc");
    var hex = "";
    var pts = [[110, 120], [180, 160], [250, 120], [320, 160], [180, 240], [250, 280], [110, 280], [320, 240]];
    pts.forEach(function (p, i) {
      var x = p[0], y = p[1];
      hex += '<path d="M' + x + ' ' + (y - 30) + ' l26 15 v30 l-26 15 l-26 -15 v-30 z" fill="' + (i % 3 === 0 ? 'rgba(184,115,51,.08)' : 'none') + '" stroke="' + (i % 3 === 0 ? '#b87333' : '#8a96a3') + '" stroke-width="1.2"/>';
      hex += '<circle cx="' + x + '" cy="' + (y - 30) + '" r="3.4" fill="#0f1a24"/>';
    });
    return '<svg viewBox="0 0 430 430" role="img" aria-label="Molecular diagram of the formula"><defs>' +
      '<radialGradient id="' + u + 'r" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#f6e7d8"/><stop offset="1" stop-color="#e3b98f"/></radialGradient></defs>' +
      '<circle cx="215" cy="210" r="178" fill="#fff" stroke="#0f1a24" stroke-opacity=".08"/>' +
      '<circle cx="215" cy="210" r="140" fill="none" stroke="#b87333" stroke-opacity=".3" stroke-dasharray="3 6"/>' +
      hex +
      '<path d="M215 330 C196 356 190 370 190 382 A25 25 0 0 0 240 382 C240 370 234 356 215 330 Z" fill="url(#' + u + 'r)" stroke="#b87333" stroke-opacity=".5"/>' +
      '<text x="215" y="56" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#5b6774" letter-spacing="1.5">CERAMIDE · KERATIN · B5</text>' +
      '<text x="215" y="418" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#9a5d27" letter-spacing="1.5">pH 5.5 · LIGHTWEIGHT · NON-GREASY</text></svg>';
  }

  function cardsSVG() {
    var u = uid("cd");
    return '<svg viewBox="0 0 120 120" role="img" aria-label="Client aftercare cards (concept)"><defs><linearGradient id="' + u + '" x1="0" x2="1"><stop offset="0" stop-color="#16232f"/><stop offset="1" stop-color="#0c151d"/></linearGradient></defs>' +
      '<rect x="22" y="30" width="76" height="52" rx="4" fill="#e4e8ec" transform="rotate(-10 60 56)"/>' +
      '<rect x="22" y="34" width="76" height="52" rx="4" fill="#fff" stroke="#0f1a24" stroke-opacity=".15" transform="rotate(-4 60 60)"/>' +
      '<rect x="22" y="40" width="76" height="52" rx="4" fill="url(#' + u + ')"/>' +
      '<text x="32" y="60" font-family="Manrope, sans-serif" font-weight="800" font-size="12" fill="#fff">ARC<tspan fill="#d39561">.</tspan></text>' +
      '<rect x="32" y="68" width="40" height="2" rx="1" fill="#aab5bf" opacity=".6"/><rect x="32" y="74" width="52" height="2" rx="1" fill="#aab5bf" opacity=".6"/><rect x="32" y="80" width="30" height="2" rx="1" fill="#d39561"/></svg>';
  }

  function spoolieSVG() {
    var u = uid("sp");
    var br = "";
    for (var i = 0; i < 16; i++) { var x = 66 + i * 2.6; br += '<path d="M' + x + ' 30 l' + (i % 2 ? 1.5 : -1.5) + ' -12 M' + x + ' 34 l' + (i % 2 ? -1.5 : 1.5) + ' 12" stroke="#0f1a24" stroke-width="1.1" stroke-linecap="round"/>'; }
    return '<svg viewBox="0 0 120 120" role="img" aria-label="Pro spoolie set (concept)"><defs><linearGradient id="' + u + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f3cfa6"/><stop offset=".5" stop-color="#b87333"/><stop offset="1" stop-color="#6b3a14"/></linearGradient></defs>' +
      '<g transform="rotate(-35 60 60) translate(-8 28)">' +
      '<rect x="6" y="28" width="58" height="8" rx="4" fill="url(#' + u + ')"/>' +
      '<rect x="62" y="31" width="46" height="2" fill="#5b6774"/>' + br + '</g></svg>';
  }

  function strandSVG(state) {
    // brow hair cross-section macro for before/after (placeholder illustration)
    var u = uid("hs");
    var hairs = "";
    var n = 26;
    for (var i = 0; i < n; i++) {
      var x = 70 + i * 21;
      var c, w, op;
      if (state === "before") {
        var jitter = ((i * 37) % 17) - 8;
        var curl = ((i * 53) % 23) - 11;
        c = 'M' + x + ' 470 C ' + (x + jitter) + ' 360, ' + (x + curl * 3) + ' 260, ' + (x + 40 + curl * 2) + ' ' + (150 + ((i * 11) % 40));
        w = 3.2; op = .75;
        hairs += '<path d="' + c + '" stroke="#3b2a20" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + op + '"/>';
        hairs += '<path d="M' + (x + 40 + curl * 2) + ' ' + (150 + ((i * 11) % 40)) + ' l' + (curl > 0 ? 6 : -6) + ' -8 M' + (x + 40 + curl * 2) + ' ' + (150 + ((i * 11) % 40)) + ' l' + (curl > 0 ? -4 : 4) + ' -9" stroke="#3b2a20" stroke-width="1.4" opacity=".6"/>';
      } else {
        c = 'M' + x + ' 470 C ' + (x + 6) + ' 360, ' + (x + 30) + ' 250, ' + (x + 80) + ' ' + (160 + ((i * 7) % 14));
        w = 3.4; op = .92;
        hairs += '<path d="' + c + '" stroke="url(#' + u + 'h)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + op + '"/>';
        hairs += '<path d="' + c + '" stroke="#fff" stroke-width=".8" fill="none" stroke-linecap="round" opacity=".55" transform="translate(-1 0)"/>';
      }
    }
    var bg = state === "before" ? "#e9e3dd" : "#f3ebe3";
    return '<svg viewBox="0 0 640 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>' +
      '<linearGradient id="' + u + 'h" x1="0" x2="1"><stop offset="0" stop-color="#2a1b12"/><stop offset=".5" stop-color="#5a3c28"/><stop offset="1" stop-color="#2a1b12"/></linearGradient>' +
      '<radialGradient id="' + u + 'v" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="640" height="480" fill="' + bg + '"/><rect width="640" height="480" fill="url(#' + u + 'v)"/>' +
      '<g stroke="#0f1a24" stroke-opacity=".06">' + gridLines(640, 480, 40) + '</g>' + hairs + '</svg>';
  }
  function gridLines(w, h, s) {
    var g = "";
    for (var x = s; x < w; x += s) g += '<path d="M' + x + ' 0 V' + h + '"/>';
    for (var y = s; y < h; y += s) g += '<path d="M0 ' + y + ' H' + w + '"/>';
    return g;
  }

  var ART = {
    bottle: function () { return bottleSVG(); },
    back: function () { return bottleSVG({ back: true }); },
    dropper: dropperSVG,
    carton: function () { return cartonSVG(false); },
    cartonBottle: function () { return cartonSVG(true); },
    macro: macroSVG,
    cards: cardsSVG,
    spoolie: spoolieSVG,
    before: function () { return strandSVG("before"); },
    after: function () { return strandSVG("after"); },
    pack1: function () { return packSVG(1); },
    pack2: function () { return packSVG(2); },
    pack3: function () { return packSVG(3); },
    pack6: function () { return packSVG(6); }
  };
  function renderArt(root) {
    (root || document).querySelectorAll("[data-art]").forEach(function (el) {
      var f = ART[el.getAttribute("data-art")];
      if (f && !el.dataset.done) { el.innerHTML = f(); el.dataset.done = "1"; }
    });
  }

  /* ------------------------------------------------------------------
     2. CATALOG + CART STATE (localStorage, shared across pages)
  ------------------------------------------------------------------ */
  var UNIT = 29;
  var FREE_SHIP = 75;
  var KEY = "arc_v1_cart";
  var P_NAME = "ARC. Lamination Recovery Serum";
  var CATALOG = {
    single: { name: P_NAME, variant: "Single · 1 × 10 ml", short: "Single", price: 29, units: 1, art: "pack1", order: 1 },
    duo: { name: P_NAME, variant: "Duo · 2 × 10 ml", short: "Duo", price: 54, units: 2, art: "pack2", order: 2 },
    artist: { name: P_NAME, variant: "Artist Pack · 3 × 10 ml", short: "Artist Pack", price: 78, units: 3, art: "pack3", order: 3 },
    salon: { name: P_NAME, variant: "Salon Pack · 6 × 10 ml", short: "Salon Pack", price: 144, units: 6, art: "pack6", order: 4 },
    cards: { name: "Client aftercare cards", variant: "Pack of 50", price: 6, art: "cards", concept: true, order: 5 },
    spoolie: { name: "Pro spoolie set", variant: "Set of 25 disposable", price: 8, art: "spoolie", concept: true, order: 6 }
  };
  function money(n) { return "£" + (Math.round(n * 100) / 100).toFixed(n % 1 ? 2 : 0); }
  function compareAt(id) { var p = CATALOG[id]; return p.units ? p.units * UNIT : p.price; }

  var cart = load();
  function load() {
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(raw) ? raw.filter(function (l) { return CATALOG[l.id] && l.qty > 0; }) : [];
    } catch (e) { return []; }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) { /* private mode */ } }
  function find(id) { for (var i = 0; i < cart.length; i++) if (cart[i].id === id) return cart[i]; return null; }
  function add(id, qty) {
    qty = qty || 1;
    var l = find(id);
    if (l) l.qty = Math.min(99, l.qty + qty); else cart.push({ id: id, qty: qty });
    cart.sort(function (a, b) { return CATALOG[a.id].order - CATALOG[b.id].order; });
    commit();
  }
  function setQty(id, qty) {
    var l = find(id); if (!l) return;
    if (qty <= 0) cart = cart.filter(function (x) { return x.id !== id; }); else l.qty = Math.min(99, qty);
    commit();
  }
  function swap(fromId, toId) {
    var l = find(fromId); if (!l) return;
    if (l.qty > 1) l.qty -= 1; else cart = cart.filter(function (x) { return x.id !== fromId; });
    add(toId, 1);
  }
  function totals() {
    var sub = 0, cmp = 0, count = 0;
    cart.forEach(function (l) { sub += CATALOG[l.id].price * l.qty; cmp += compareAt(l.id) * l.qty; count += l.qty; });
    return { sub: sub, save: cmp - sub, count: count };
  }
  function commit() { save(); renderCart(); updateBadges(true); }

  /* ------------------------------------------------------------------
     3. SIDE CART UI (injected once per page)
  ------------------------------------------------------------------ */
  var ICON = {
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    flask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/></svg>'
  };

  var els = {};
  function buildCart() {
    var overlay = document.createElement("div");
    overlay.className = "cart-overlay"; overlay.setAttribute("data-close-cart", "");
    var aside = document.createElement("aside");
    aside.className = "cart"; aside.id = "cart";
    aside.setAttribute("role", "dialog"); aside.setAttribute("aria-modal", "true"); aside.setAttribute("aria-labelledby", "cart-title");
    aside.setAttribute("aria-hidden", "true");
    aside.innerHTML = '' +
      '<div class="cart__head">' +
        '<div class="cart__title"><h2 id="cart-title">Your cart <span class="mono" data-cart-n>(00)</span></h2>' +
        '<button class="cart__close" type="button" data-close-cart aria-label="Close cart">' + ICON.close + '</button></div>' +
        '<div class="ship" data-ship><div class="ship__msg"><span data-ship-msg></span><span class="mono" data-ship-pct>0%</span></div>' +
        '<div class="ship__track" role="progressbar" aria-label="Progress to free shipping" aria-valuemin="0" aria-valuemax="' + FREE_SHIP + '" aria-valuenow="0"><div class="ship__fill" data-ship-fill></div></div>' +
        '<div class="ship__ticks"><span>£0</span><span>£25</span><span>£50</span><span>£75 · FREE UK</span></div></div>' +
      '</div>' +
      '<div class="cart__body" data-cart-body></div>' +
      '<div class="cart__foot" data-cart-foot>' +
        '<div class="sum-row"><span>Pack savings vs singles</span><span class="save-v" data-cart-save>£0</span></div>' +
        '<div class="sum-row"><span>Shipping</span><span data-cart-ship>Calculated at checkout</span></div>' +
        '<div class="sum-row sum-row--total"><span>Subtotal</span><b data-cart-sub>£0</b></div>' +
        '<button class="btn btn--ink btn--block" type="button" data-checkout>' + ICON.lock + '<span>Secure checkout</span><span class="price-chip" data-cart-sub2></span></button>' +
        '<div class="cart__fine"><span>' + ICON.check + 'Pro account verified at checkout</span><span>' + ICON.truck + 'Dispatched in 24h</span></div>' +
      '</div>' +
      '<p class="sr-only" aria-live="polite" data-cart-live></p>';
    document.body.appendChild(overlay);
    document.body.appendChild(aside);
    var toast = document.createElement("div");
    toast.className = "toast"; toast.setAttribute("role", "status"); toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
    els = {
      overlay: overlay, cart: aside, toast: toast,
      body: aside.querySelector("[data-cart-body]"), foot: aside.querySelector("[data-cart-foot]"),
      n: aside.querySelector("[data-cart-n]"), ship: aside.querySelector("[data-ship]"),
      shipMsg: aside.querySelector("[data-ship-msg]"), shipPct: aside.querySelector("[data-ship-pct]"),
      shipFill: aside.querySelector("[data-ship-fill]"), track: aside.querySelector(".ship__track"),
      sub: aside.querySelector("[data-cart-sub]"), sub2: aside.querySelector("[data-cart-sub2]"),
      save: aside.querySelector("[data-cart-save]"), shipV: aside.querySelector("[data-cart-ship]"),
      live: aside.querySelector("[data-cart-live]")
    };
  }

  function lineHTML(l) {
    var p = CATALOG[l.id];
    var cmp = compareAt(l.id) * l.qty, price = p.price * l.qty;
    return '<div class="line" data-line="' + l.id + '">' +
      '<div class="line__art" data-art="' + p.art + '"></div>' +
      '<div><div class="line__top"><div><div class="line__name">' + p.name + '</div><div class="line__var">' + p.variant + '</div>' +
      (p.concept ? '<span class="tag line__concept" style="font-size:9.5px;padding:3px 7px">Placeholder concept</span>' : '') +
      '</div><div class="line__price">' + (cmp > price ? '<s>' + money(cmp) + '</s>' : '') + money(price) + '</div></div>' +
      '<div class="line__bottom"><div class="qty" role="group" aria-label="Quantity for ' + p.variant + '">' +
      '<button type="button" data-dec="' + l.id + '" aria-label="Decrease quantity">−</button><output aria-live="polite">' + l.qty + '</output>' +
      '<button type="button" data-inc="' + l.id + '" aria-label="Increase quantity">+</button></div>' +
      '<button type="button" class="line__rm" data-rm="' + l.id + '">Remove</button></div></div></div>';
  }

  function upsellHTML() {
    var h = "";
    var hasSalon = !!find("salon");
    var from = find("single") ? "single" : find("duo") ? "duo" : null;
    var upgrade = null;
    if (from) upgrade = { from: from, to: "artist" };
    else if (find("artist") && !hasSalon) upgrade = { from: "artist", to: "salon" };

    if (upgrade) {
      var f = CATALOG[upgrade.from], t = CATALOG[upgrade.to];
      var extra = t.price - f.price, saveVs = compareAt(upgrade.to) - t.price;
      h += '<div class="upgrade"><div class="upgrade__art" data-art="' + t.art + '"></div>' +
        '<div class="upgrade__txt"><span class="mono">Recommended upgrade</span><b>Swap ' + f.short + ' → ' + t.short + '</b>' +
        '<p>' + t.units + ' bottles at ' + money(t.price / t.units) + ' each · save ' + money(saveVs) + ' vs singles</p></div>' +
        '<button type="button" class="btn btn--copper" data-swap="' + upgrade.from + ':' + upgrade.to + '">Upgrade for +' + money(extra) + '</button></div>';
    }
    var cards = "";
    if (!hasSalon && !(upgrade && upgrade.to === "salon")) {
      cards += upcard("salon", "Salon Pack — 6 bottles", "£24 per bottle · best value", false);
    }
    if (!find("cards")) cards += upcard("cards", "Client aftercare cards (50)", "Send clients home with the routine", true);
    if (!find("spoolie")) cards += upcard("spoolie", "Pro spoolie set (25)", "Disposable, for in-chair application", true);
    if (cards) h += '<div class="ups__h" style="margin-top:' + (upgrade ? 18 : 0) + 'px"><h4>Complete the kit</h4></div>' + cards;
    return h ? '<div class="ups">' + (upgrade ? '<div class="ups__h"><h4>Save more</h4></div>' : '') + h + '</div>' : "";
  }
  function upcard(id, title, sub, concept) {
    var p = CATALOG[id];
    return '<div class="upcard"><div class="upcard__art" data-art="' + p.art + '"></div>' +
      '<div><b>' + title + (concept ? '<span class="concept">Concept</span>' : '') + '</b><small>' + sub + ' · ' + money(p.price) + '</small></div>' +
      '<button type="button" class="add-mini" data-add="' + id + '" data-silent aria-label="Add ' + title + ' to cart">+ Add</button></div>';
  }

  function renderCart() {
    if (!els.body) return;
    var t = totals();
    els.n.textContent = "(" + String(t.count).padStart(2, "0") + ")";
    if (!cart.length) {
      els.body.innerHTML = '<div class="cart-empty"><div class="em-art" data-art="bottle"></div><h3>Your cart is empty</h3>' +
        '<p>One formula. Built for the minutes after the setting lotion.</p>' +
        '<button type="button" class="btn btn--ink" data-add="artist" data-silent>Add Artist Pack · £78</button></div>';
      els.foot.style.display = "none";
    } else {
      els.body.innerHTML = cart.map(lineHTML).join("") + upsellHTML();
      els.foot.style.display = "";
    }
    renderArt(els.body);
    // shipping progress
    var pct = Math.min(100, Math.round((t.sub / FREE_SHIP) * 100));
    els.shipFill.style.width = pct + "%";
    els.shipPct.textContent = pct + "%";
    els.track.setAttribute("aria-valuenow", String(Math.min(t.sub, FREE_SHIP)));
    if (t.sub >= FREE_SHIP) {
      els.ship.classList.add("is-done");
      els.shipMsg.innerHTML = "You’ve unlocked <b>free tracked UK shipping</b>";
      els.shipV.textContent = "Free";
    } else {
      els.ship.classList.remove("is-done");
      els.shipMsg.innerHTML = "You’re <b>" + money(FREE_SHIP - t.sub) + "</b> away from free shipping";
      els.shipV.textContent = "Calculated at checkout";
    }
    els.sub.textContent = money(t.sub);
    els.sub2.textContent = "· " + money(t.sub);
    els.save.textContent = t.save > 0 ? "−" + money(t.save) : "£0";
    els.live.textContent = "Cart updated. " + t.count + " items, subtotal " + money(t.sub) + ".";
  }

  function updateBadges(bump) {
    var c = totals().count;
    document.querySelectorAll("[data-cart-count]").forEach(function (b) {
      b.textContent = c;
      b.setAttribute("data-empty", c ? "false" : "true");
      if (bump) { b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }
    });
    document.querySelectorAll("[data-open-cart]").forEach(function (b) {
      b.setAttribute("aria-label", "Open cart, " + c + " item" + (c === 1 ? "" : "s"));
    });
  }

  var lastFocus = null;
  function openCart() {
    lastFocus = document.activeElement;
    els.overlay.classList.add("is-open");
    els.cart.classList.add("is-open");
    els.cart.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    document.querySelectorAll("[data-open-cart]").forEach(function (b) { b.setAttribute("aria-expanded", "true"); });
    setTimeout(function () { var c = els.cart.querySelector(".cart__close"); if (c) c.focus(); }, 60);
  }
  function closeCart() {
    if (!els.cart.classList.contains("is-open")) return;
    els.overlay.classList.remove("is-open");
    els.cart.classList.remove("is-open");
    els.cart.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    document.querySelectorAll("[data-open-cart]").forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function isOpen() { return els.cart && els.cart.classList.contains("is-open"); }

  var toastTimer;
  function toast(msg) {
    els.toast.innerHTML = ICON.check + "<span>" + msg + "</span>";
    els.toast.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { els.toast.classList.remove("is-shown"); }, 3200);
  }

  /* ------------------------------------------------------------------
     4. GLOBAL EVENTS
  ------------------------------------------------------------------ */
  document.addEventListener("click", function (e) {
    var t = e.target.closest("button, a, [data-close-cart]");
    if (!t) return;
    if (t.hasAttribute("data-open-cart")) { e.preventDefault(); openCart(); return; }
    if (t.hasAttribute("data-close-cart")) { e.preventDefault(); closeCart(); return; }
    if (t.hasAttribute("data-add")) {
      e.preventDefault();
      var id = t.getAttribute("data-add");
      if (id === "@pdp") { id = PDP.pack; add(id, PDP.qty); }
      else add(id, parseInt(t.getAttribute("data-qty") || "1", 10));
      if (!t.hasAttribute("data-silent")) openCart();
      else toast(CATALOG[id].short ? CATALOG[id].short + " added" : CATALOG[id].name + " added");
      return;
    }
    if (t.hasAttribute("data-inc")) { var a = find(t.getAttribute("data-inc")); if (a) setQty(a.id, a.qty + 1); return; }
    if (t.hasAttribute("data-dec")) { var d = find(t.getAttribute("data-dec")); if (d) setQty(d.id, d.qty - 1); return; }
    if (t.hasAttribute("data-rm")) {
      var id2 = t.getAttribute("data-rm");
      var row = t.closest(".line");
      if (row) { row.classList.add("is-leaving"); setTimeout(function () { setQty(id2, 0); }, 280); } else setQty(id2, 0);
      return;
    }
    if (t.hasAttribute("data-swap")) {
      var pr = t.getAttribute("data-swap").split(":");
      swap(pr[0], pr[1]);
      toast("Upgraded to " + CATALOG[pr[1]].short);
      return;
    }
    if (t.hasAttribute("data-checkout")) {
      toast("Demo only — checkout will connect to Shopify with pro verification.");
      return;
    }
  });

  document.addEventListener("keydown", function (e) {
    if (!isOpen()) return;
    if (e.key === "Escape") { closeCart(); return; }
    if (e.key === "Tab") {
      var f = els.cart.querySelectorAll('button:not([disabled]), a[href], input, select, [tabindex]:not([tabindex="-1"])');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      else if (!els.cart.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    }
  });

  // keep tabs in sync
  window.addEventListener("storage", function (e) { if (e.key === KEY) { cart = load(); renderCart(); updateBadges(false); } });

  /* ------------------------------------------------------------------
     5. PAGE UI
  ------------------------------------------------------------------ */
  function initMenu() {
    var btn = document.querySelector("[data-menu]"), nav = document.querySelector(".mobile-nav");
    if (!btn || !nav) return;
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); }); });
  }

  function initReveal() {
    var items = document.querySelectorAll(".rv, [data-bars]");
    if (!("IntersectionObserver" in window)) { items.forEach(function (i) { i.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (i) { io.observe(i); });
  }

  function initBA() {
    document.querySelectorAll("[data-ba]").forEach(function (box) {
      var r = box.querySelector("input[type=range]"), after = box.querySelector(".ba__layer--after"), h = box.querySelector(".ba__handle");
      function set(v) { after.style.clipPath = "inset(0 0 0 " + v + "%)"; h.style.left = v + "%"; }
      r.addEventListener("input", function () { set(r.value); });
      set(r.value);
    });
  }

  function initForms() {
    document.querySelectorAll("form[data-demo]").forEach(function (f) {
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        toast(f.getAttribute("data-demo"));
        f.reset();
      });
    });
  }

  /* ---------------- PDP ---------------- */
  var PDP = { pack: "artist", qty: 1 };
  function initPDP() {
    var root = document.querySelector("[data-pdp]");
    if (!root) return;

    // gallery
    var slides = root.querySelectorAll(".slide"), thumbs = root.querySelectorAll(".thumb"), cap = root.querySelector("[data-cap]");
    var idx = 0;
    function go(i) {
      idx = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle("is-active", k === idx); s.setAttribute("aria-hidden", k === idx ? "false" : "true"); });
      thumbs.forEach(function (t, k) { t.setAttribute("aria-selected", k === idx ? "true" : "false"); t.tabIndex = k === idx ? 0 : -1; });
      if (cap) cap.textContent = String(idx + 1).padStart(2, "0") + " / " + String(slides.length).padStart(2, "0") + " · " + slides[idx].getAttribute("data-label");
    }
    thumbs.forEach(function (t, k) {
      t.addEventListener("click", function () { go(k); });
      t.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); go(idx + 1); thumbs[idx].focus(); }
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); go(idx - 1); thumbs[idx].focus(); }
      });
    });
    var prev = root.querySelector("[data-prev]"), next = root.querySelector("[data-next]");
    if (prev) prev.addEventListener("click", function () { go(idx - 1); });
    if (next) next.addEventListener("click", function () { go(idx + 1); });
    var main = root.querySelector(".gallery__main"), sx = null;
    if (main) {
      main.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
      main.addEventListener("touchend", function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1)); sx = null; });
    }
    go(0);

    // pack selector
    var opts = root.querySelectorAll(".pack-opt");
    var priceEl = root.querySelector("[data-price]"), cmpEl = root.querySelector("[data-compare]"), saveEl = root.querySelector("[data-save]"), unitEl = root.querySelector("[data-unit]");
    var atcPrice = document.querySelectorAll("[data-atc-price]");
    var stickySel = document.querySelector("[data-sticky-pack]"), stickyMeta = document.querySelector("[data-sticky-meta]");
    var qtyOut = root.querySelector("[data-qty-out]");
    function refresh() {
      var p = CATALOG[PDP.pack], cmp = compareAt(PDP.pack);
      opts.forEach(function (o) { var on = o.getAttribute("data-pack") === PDP.pack; o.setAttribute("aria-checked", on ? "true" : "false"); o.tabIndex = on ? 0 : -1; });
      priceEl.textContent = money(p.price);
      cmpEl.textContent = cmp > p.price ? money(cmp) : "";
      saveEl.style.display = cmp > p.price ? "" : "none";
      saveEl.textContent = "Save " + money(cmp - p.price);
      unitEl.textContent = money(p.price / p.units) + " per 10 ml bottle";
      atcPrice.forEach(function (a) { a.textContent = "· " + money(p.price * PDP.qty); });
      qtyOut.textContent = PDP.qty;
      if (stickySel) stickySel.value = PDP.pack;
      if (stickyMeta) stickyMeta.textContent = p.short + " · " + p.units + " × 10 ml";
    }
    opts.forEach(function (o, k) {
      o.addEventListener("click", function () { PDP.pack = o.getAttribute("data-pack"); refresh(); });
      o.addEventListener("keydown", function (e) {
        var dir = (e.key === "ArrowRight" || e.key === "ArrowDown") ? 1 : (e.key === "ArrowLeft" || e.key === "ArrowUp") ? -1 : 0;
        if (!dir) return;
        e.preventDefault();
        var n = opts[(k + dir + opts.length) % opts.length];
        PDP.pack = n.getAttribute("data-pack"); refresh(); n.focus();
      });
    });
    root.querySelector("[data-qty-inc]").addEventListener("click", function () { PDP.qty = Math.min(20, PDP.qty + 1); refresh(); });
    root.querySelector("[data-qty-dec]").addEventListener("click", function () { PDP.qty = Math.max(1, PDP.qty - 1); refresh(); });
    if (stickySel) stickySel.addEventListener("change", function () { PDP.pack = stickySel.value; refresh(); });
    document.querySelectorAll("[data-select-pack]").forEach(function (b) {
      b.addEventListener("click", function () { PDP.pack = b.getAttribute("data-select-pack"); refresh(); });
    });
    refresh();

    // sticky ATC
    var sticky = document.querySelector(".sticky-atc"), mainAtc = root.querySelector("[data-main-atc]"), footer = document.querySelector(".footer");
    if (sticky && mainAtc && "IntersectionObserver" in window) {
      var pastAtc = false, atFooter = false;
      var upd = function () { var show = pastAtc && !atFooter; sticky.classList.toggle("is-shown", show); sticky.setAttribute("aria-hidden", show ? "false" : "true"); };
      new IntersectionObserver(function (en) { pastAtc = !en[0].isIntersecting && en[0].boundingClientRect.top < 0; upd(); }).observe(mainAtc);
      if (footer) new IntersectionObserver(function (en) { atFooter = en[0].isIntersecting; upd(); }).observe(footer);
    }
  }

  /* ------------------------------------------------------------------
     6. BOOT
  ------------------------------------------------------------------ */
  function boot() {
    buildCart();
    renderArt();
    renderCart();
    updateBadges(false);
    initMenu();
    initReveal();
    initBA();
    initForms();
    initPDP();
    window.ARC = { open: openCart, close: closeCart, cart: function () { return cart.slice(); } };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
