/* ARC. Brow Science — V4 "Final" (clinical-luxe + lime) — shared JS for home, salon jar PDP and retail wand PDP */
(function () {
  "use strict";

  /* ==================================================================
     SVG ART (fallbacks, pack imagery, cart thumbnails)
  ================================================================== */
  var uidN = 0;
  function uid(p) { uidN += 1; return (p || "a") + uidN; }
  var LIME = "#DDF247", INK = "#111111";

  // jar drawn in a 200 x 176 box
  function jarDefs(u) {
    return '' +
      '<linearGradient id="' + u + 'gl" x1="0" x2="1"><stop offset="0" stop-color="#d9d6cf"/><stop offset=".12" stop-color="#f2f0ec"/><stop offset=".35" stop-color="#ffffff"/><stop offset=".7" stop-color="#f1efea"/><stop offset=".92" stop-color="#d8d4cb"/><stop offset="1" stop-color="#c8c3b9"/></linearGradient>' +
      '<linearGradient id="' + u + 'lid" x1="0" x2="1"><stop offset="0" stop-color="#d7d6d2"/><stop offset=".25" stop-color="#ffffff"/><stop offset=".6" stop-color="#f6f6f4"/><stop offset="1" stop-color="#cfcdc8"/></linearGradient>' +
      '<linearGradient id="' + u + 'lb" x1="0" x2="1"><stop offset="0" stop-color="#ddd5c6"/><stop offset=".3" stop-color="#F3EEE4"/><stop offset=".7" stop-color="#EFE9DE"/><stop offset="1" stop-color="#d8cfbf"/></linearGradient>' +
      '<radialGradient id="' + u + 'sh" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#111" stop-opacity=".28"/><stop offset="1" stop-color="#111" stop-opacity="0"/></radialGradient>';
  }
  function jarBody(u) {
    var ribs = "";
    for (var i = 0; i < 34; i++) ribs += '<rect x="' + (24 + i * 4.5) + '" y="16" width="1.2" height="44" fill="#000" opacity=".07"/>';
    return '' +
      '<ellipse cx="100" cy="166" rx="92" ry="9" fill="url(#' + u + 'sh)"/>' +
      '<rect x="14" y="58" width="172" height="104" rx="20" fill="url(#' + u + 'gl)" stroke="#111" stroke-opacity=".1"/>' +
      '<rect x="22" y="62" width="156" height="20" rx="8" fill="#fff" opacity=".9"/>' +
      '<rect x="14" y="88" width="172" height="56" fill="url(#' + u + 'lb)"/>' +
      '<text x="100" y="117" text-anchor="middle" font-family="Jost, sans-serif" font-weight="400" font-size="27" fill="#111" letter-spacing="-.5">ARC<tspan font-weight="800">.</tspan></text>' +
      '<text x="100" y="127" text-anchor="middle" font-family="Jost, sans-serif" font-weight="500" font-size="5.2" fill="#111" letter-spacing="2">BROW SCIENCE</text>' +
      '<text x="100" y="137.5" text-anchor="middle" font-family="Jost, sans-serif" font-weight="600" font-size="5.6" fill="#111" letter-spacing=".9">BROWPLEX CONDITIONER · 20 g</text>' +
      '<rect x="22" y="70" width="6" height="84" rx="3" fill="#fff" opacity=".7"/>' +
      '<rect x="18" y="8" width="164" height="54" rx="7" fill="url(#' + u + 'lid)" stroke="#111" stroke-opacity=".08"/>' + ribs +
      '<rect x="18" y="8" width="164" height="6" rx="3" fill="#fff"/>';
  }
  // tube drawn in a 70 x 300 box
  function tubeDefs(u) {
    return '<linearGradient id="' + u + 'tb" x1="0" x2="1"><stop offset="0" stop-color="#cfc7b8"/><stop offset=".22" stop-color="#F1ECE2"/><stop offset=".45" stop-color="#FBF8F2"/><stop offset=".8" stop-color="#E6DFD2"/><stop offset="1" stop-color="#c7bead"/></linearGradient>' +
      '<radialGradient id="' + u + 'ts" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#111" stop-opacity=".28"/><stop offset="1" stop-color="#111" stop-opacity="0"/></radialGradient>';
  }
  function tubeBody(u) {
    return '' +
      '<ellipse cx="35" cy="294" rx="34" ry="5" fill="url(#' + u + 'ts)"/>' +
      '<path d="M8 120 H62 V284 Q62 292 54 292 H16 Q8 292 8 284 Z" fill="url(#' + u + 'tb)" stroke="#111" stroke-opacity=".08"/>' +
      '<path d="M8 14 Q8 6 16 6 H54 Q62 6 62 14 V118 H8 Z" fill="url(#' + u + 'tb)" stroke="#111" stroke-opacity=".08"/>' +
      '<rect x="8" y="117.5" width="54" height="1.6" fill="#111" opacity=".16"/>' +
      '<text x="35" y="158" text-anchor="middle" font-family="Jost, sans-serif" font-weight="400" font-size="15" fill="#111">ARC<tspan font-weight="800">.</tspan></text>' +
      '<text x="35" y="165" text-anchor="middle" font-family="Jost, sans-serif" font-weight="500" font-size="3.2" fill="#111" letter-spacing="1.1">BROW SCIENCE</text>' +
      '<text x="35" y="184" text-anchor="middle" font-family="Jost, sans-serif" font-weight="600" font-size="4.1" fill="#111" letter-spacing=".5">BROW REPAIR</text>' +
      '<text x="35" y="190" text-anchor="middle" font-family="Jost, sans-serif" font-weight="600" font-size="4.1" fill="#111" letter-spacing=".5">CONDITIONER</text>' +
      '<rect x="27" y="196" width="16" height=".7" fill="#111"/>' +
      '<text x="35" y="206" text-anchor="middle" font-family="Jost, sans-serif" font-size="3.2" fill="#111" letter-spacing=".8">NOURISH · STRENGTHEN</text>' +
      '<text x="35" y="211" text-anchor="middle" font-family="Jost, sans-serif" font-size="3.2" fill="#111" letter-spacing=".8">PROTECT · RESTORE</text>' +
      '<text x="35" y="276" text-anchor="middle" font-family="Jost, sans-serif" font-size="3.4" fill="#111" letter-spacing=".6">8 ML ℮ 0.27 FL OZ</text>' +
      '<rect x="12" y="20" width="4" height="262" rx="2" fill="#fff" opacity=".55"/>';
  }
  function wandStick() {
    var br = "";
    for (var i = 0; i < 9; i++) { var y = 16 + i * 6; br += '<path d="M' + (24 - i * .3) + ' ' + y + ' l-5 -1 M' + (40 + i * .2) + ' ' + y + ' l5 -1" stroke="#e9e9e4" stroke-width="1.5" stroke-linecap="round"/>'; }
    return '<g><path d="M32 6 Q42 8 42 26 Q42 50 36 66 H28 Q22 50 22 26 Q22 8 32 6 Z" fill="#F7F7F3" stroke="#111" stroke-opacity=".12"/>' + br +
      '<rect x="29" y="64" width="6" height="120" rx="3" fill="#111"/></g>';
  }
  function svgWrap(vb, label, defs, inner) {
    return '<svg viewBox="' + vb + '" role="img" aria-label="' + label + '"><defs>' + defs + '</defs>' + inner + '</svg>';
  }
  function jarSVG() { var u = uid("j"); return svgWrap("0 0 200 176", "ARC. Browplex Conditioner 20 g jar", jarDefs(u), jarBody(u)); }
  function tubeSVG() { var u = uid("t"); return svgWrap("0 0 70 300", "ARC. Brow Repair Conditioner 8 ml", tubeDefs(u), tubeBody(u)); }
  function compose(items, vb, label) {
    var u = uid("c");
    var defs = jarDefs(u) + tubeDefs(u) + '<g id="' + u + 'J">' + jarBody(u) + '</g><g id="' + u + 'T">' + tubeBody(u) + '</g><g id="' + u + 'W">' + wandStick() + '</g>';
    var g = items.map(function (it) { return '<use href="#' + u + it[0] + '" transform="translate(' + it[1] + ' ' + it[2] + ') scale(' + it[3] + ')"/>'; }).join("");
    return svgWrap(vb, label, defs, g);
  }
  function cardsSVG() {
    return '<svg viewBox="0 0 120 120" role="img" aria-label="Client aftercare cards (concept)">' +
      '<rect x="22" y="30" width="76" height="52" rx="4" fill="#E4DED2" transform="rotate(-10 60 56)"/>' +
      '<rect x="22" y="34" width="76" height="52" rx="4" fill="#fff" stroke="#111" stroke-opacity=".15" transform="rotate(-4 60 60)"/>' +
      '<rect x="22" y="40" width="76" height="52" rx="4" fill="#111"/>' +
      '<text x="32" y="60" font-family="Jost, sans-serif" font-weight="400" font-size="12" fill="#fff">ARC<tspan font-weight="800" fill="' + LIME + '">.</tspan></text>' +
      '<rect x="32" y="68" width="40" height="2" rx="1" fill="#888"/><rect x="32" y="74" width="52" height="2" rx="1" fill="#888"/><rect x="32" y="80" width="30" height="3" rx="1.5" fill="' + LIME + '"/></svg>';
  }
  function spoolieSVG() {
    var br = "";
    for (var i = 0; i < 16; i++) { var x = 66 + i * 2.6; br += '<path d="M' + x + ' 30 l' + (i % 2 ? 1.5 : -1.5) + ' -12 M' + x + ' 34 l' + (i % 2 ? -1.5 : 1.5) + ' 12" stroke="#111" stroke-width="1.1" stroke-linecap="round"/>'; }
    return '<svg viewBox="0 0 120 120" role="img" aria-label="Disposable spoolies (concept)"><g transform="rotate(-35 60 60) translate(-8 28)">' +
      '<rect x="6" y="28" width="58" height="8" rx="4" fill="' + LIME + '" stroke="#111" stroke-width=".8"/><rect x="62" y="31" width="46" height="2" fill="#555"/>' + br + '</g></svg>';
  }
  var ART = {
    jar1: jarSVG,
    tube: tubeSVG,
    jar2: function () { return compose([["J", 120, 0, .92], ["J", 0, 10, 1]], "0 0 310 186", "2 jars"); },
    jar4: function () { return compose([["J", 70, 0, .82], ["J", 220, 0, .82], ["J", 0, 50, .9], ["J", 170, 50, .9]], "0 0 360 214", "4 jars"); },
    jar8: function () { return compose([["J", 20, 0, .7], ["J", 160, 0, .7], ["J", 300, 0, .7], ["J", 440, 0, .7], ["J", 0, 60, .78], ["J", 150, 60, .78], ["J", 300, 60, .78], ["J", 450, 60, .78]], "0 0 610 200", "8 jars"); },
    wand1: function () { return compose([["T", 0, 0, 1], ["W", 70, 96, 1]], "0 0 120 300", "Brow Repair Conditioner tube and wand"); },
    wand2: function () { return compose([["T", 50, 0, .96], ["T", 0, 12, 1]], "0 0 128 312", "2 Brow Repair Conditioner tubes"); },
    wand6: function () { var it = []; for (var i = 0; i < 6; i++) it.push(["T", i * 58, (i % 2) * 10, .95]); return compose(it, "0 0 356 300", "6 Brow Repair Conditioner tubes"); },
    kit: function () { return compose([["T", 40, 0, .8], ["T", 95, 0, .8], ["T", 150, 0, .8], ["T", 205, 0, .8], ["J", 0, 120, .95], ["J", 150, 120, .95]], "0 0 340 290", "Salon Retail Starter Kit"); },
    heroDuo: function () { return compose([["T", 30, 0, 1.25], ["J", 70, 236, 1.25]], "0 0 330 460", "ARC. Browplex Conditioner jar and Brow Repair Conditioner tube"); },
    cards: cardsSVG, spoolie: spoolieSVG
  };
  function renderArt(root) {
    (root || document).querySelectorAll("[data-art]").forEach(function (el) {
      if (el.dataset.drawn) return;
      var f = ART[el.dataset.art]; if (f) { el.innerHTML = f(); el.dataset.drawn = "1"; }
    });
  }

  /* ==================================================================
     ENV
  ================================================================== */
  var doc = document, root = doc.documentElement, body = doc.body;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var G = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  var isHome = body.classList.contains("page-home");
  var isPDP = body.classList.contains("page-pdp");
  var pdpLine = body.dataset.line || "";
  var REL = isPDP ? "../" : "";
  root.classList.add("js");
  if (G) gsap.registerPlugin(ScrollTrigger);
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var smooth = function (a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

  renderArt();

  /* ==================================================================
     CATALOG + CART
  ================================================================== */
  var CUR = "£";                       // switch currency symbol here
  var FREE_SHIP = 75, SHIP_FEE = 3.95, PER_JAR = 50, WHOLESALE = 12, RRP = 22;
  var KEY = "arc_v4_cart", TRADE_KEY = "arc_v4_trade";
  var JAR = "ARC. Browplex Conditioner", WAND = "ARC. Brow Repair Conditioner";
  var CATALOG = {
    jar1: { line: "jar", name: JAR, variant: "Single · 1 × 20 g", short: "Single jar", price: 32, jars: 1, cmp: 32, art: "jar1", order: 1 },
    jar2: { line: "jar", name: JAR, variant: "Duo · 2 × 20 g", short: "Duo", price: 58, jars: 2, cmp: 64, art: "jar2", order: 2 },
    jar4: { line: "jar", name: JAR, variant: "Salon 4-pack · 4 × 20 g", short: "Salon 4-pack", price: 108, jars: 4, cmp: 128, art: "jar4", order: 3 },
    jar8: { line: "jar", name: JAR, variant: "Salon 8-pack · 8 × 20 g", short: "Salon 8-pack", price: 200, jars: 8, cmp: 256, art: "jar8", order: 4 },
    wand1: { line: "wand", name: WAND, variant: "Single · 8 ml wand", short: "Single wand", price: 22, wands: 1, cmp: 22, art: "wand1", order: 5 },
    wand2: { line: "wand", name: WAND, variant: "2 for £38 · 2 × 8 ml", short: "2 for £38", price: 38, wands: 2, cmp: 44, art: "wand2", order: 6 },
    wand6: { line: "trade", name: WAND, variant: "Salon wholesale · 6 × 8 ml", short: "Wholesale 6-pack", price: 72, cmp: 72, rrp: 132, art: "wand6", order: 7 },
    kit: { line: "trade", name: "Salon Retail Starter Kit", variant: "2 jars + 12 wands + counter display", short: "Starter Kit", price: 229, cmp: 229, rrp: 264, art: "kit", order: 8 },
    cards: { line: "add", name: "Client aftercare cards", variant: "Pack of 50", short: "Aftercare cards", price: 6, cmp: 6, art: "cards", concept: true, order: 9 },
    spoolie: { line: "add", name: "Disposable spoolies", variant: "Pack of 50", short: "Spoolies", price: 8, cmp: 8, art: "spoolie", concept: true, order: 10 }
  };
  function money(n) { return CUR + (n % 1 ? n.toFixed(2) : String(n)); }
  function load() {
    try { var raw = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(raw) ? raw.filter(function (l) { return l && CATALOG[l.id] && l.qty > 0; }) : []; }
    catch (e) { return []; }
  }
  var cart = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} }
  function isTrade() { try { return localStorage.getItem(TRADE_KEY) === "1"; } catch (e) { return false; } }
  function setTrade() { try { localStorage.setItem(TRADE_KEY, "1"); } catch (e) {} }
  function find(id) { for (var i = 0; i < cart.length; i++) if (cart[i].id === id) return cart[i]; return null; }
  function sortCart() { cart.sort(function (a, b) { return CATALOG[a.id].order - CATALOG[b.id].order; }); }
  function add(id, qty) {
    var l = find(id); qty = qty || 1;
    if (l) l.qty = Math.min(99, l.qty + qty); else cart.push({ id: id, qty: qty });
    if (CATALOG[id].line === "jar" || CATALOG[id].line === "trade") setTrade();
    sortCart(); commit(true);
  }
  function setQty(id, q) {
    var l = find(id); if (!l) return;
    if (q <= 0) cart = cart.filter(function (x) { return x.id !== id; }); else l.qty = Math.min(99, q);
    commit(false);
  }
  function totals() {
    var sub = 0, cmp = 0, count = 0, jars = 0, wands = 0;
    cart.forEach(function (l) { var p = CATALOG[l.id]; sub += p.price * l.qty; cmp += p.cmp * l.qty; count += l.qty; if (p.jars) jars += p.jars * l.qty; if (p.wands) wands += p.wands * l.qty; });
    return { sub: sub, cmp: cmp, save: cmp - sub, count: count, jars: jars, wands: wands };
  }
  function has(id) { return !!find(id); }
  function hasLine(line) { return cart.some(function (l) { return CATALOG[l.id].line === line; }); }
  function commit(bump) { save(); renderCart(); updateBadges(bump); syncShip(); }

  var els = {};
  function buildCart() {
    var ov = doc.createElement("div"); ov.className = "cart-ov"; ov.setAttribute("data-close-cart", "");
    var c = doc.createElement("aside");
    c.className = "cart"; c.id = "cart"; c.setAttribute("role", "dialog"); c.setAttribute("aria-modal", "true"); c.setAttribute("aria-labelledby", "cartT"); c.setAttribute("aria-hidden", "true");
    c.innerHTML =
      '<div class="cart__hd"><h2 id="cartT">Your bag <span class="mono" data-cart-items></span></h2><button class="cart__x" type="button" data-close-cart aria-label="Close bag">×</button></div>' +
      '<div class="cart__ship"><p data-cart-ship></p><div class="sbar"><i data-cart-bar></i></div><div class="sbar__m mono"><span>' + CUR + '0</span><span>Free UK shipping · ' + money(FREE_SHIP) + '</span></div></div>' +
      '<div class="cart__body" data-cart-body></div>' +
      '<div class="cart__ft" data-cart-ft></div>';
    body.appendChild(ov); body.appendChild(c);
    var t = doc.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.setAttribute("aria-live", "polite");
    body.appendChild(t);
    els = { ov: ov, cart: c, body: $("[data-cart-body]", c), ft: $("[data-cart-ft]", c), ship: $("[data-cart-ship]", c), bar: $("[data-cart-bar]", c), items: $("[data-cart-items]", c), toast: t };
  }
  function lineHTML(l) {
    var p = CATALOG[l.id], cmp = p.cmp * l.qty, tot = p.price * l.qty;
    var extra = p.rrp ? '<span class="line__m mono">RRP value ' + money(p.rrp * l.qty) + ' · margin ' + money((p.rrp - (l.id === "kit" ? 144 : p.price)) * l.qty) + '</span>' : "";
    return '<div class="line" data-line="' + l.id + '">' +
      '<div class="line__art">' + ART[p.art]() + '</div>' +
      '<div class="line__n"><b>' + p.name + '</b><span>' + p.variant + '</span>' + extra + (p.concept ? '<em class="ph">concept</em>' : '') +
      '<div class="line__q"><button type="button" data-dec="' + l.id + '" aria-label="Decrease ' + p.short + '">−</button><output>' + l.qty + '</output><button type="button" data-inc="' + l.id + '" aria-label="Increase ' + p.short + '">+</button></div></div>' +
      '<div class="line__r"><b>' + money(tot) + '</b>' + (cmp > tot ? '<s>' + money(cmp) + '</s>' : '') + '<button type="button" class="line__rm" data-rm="' + l.id + '">Remove</button></div></div>';
  }
  // Upgrade card: never reduces product count
  function upgradeInfo() {
    var T = totals();
    var jarLines = cart.filter(function (l) { return CATALOG[l.id].line === "jar"; });
    if (T.jars) {
      var spend = jarLines.reduce(function (s, l) { return s + CATALOG[l.id].price * l.qty; }, 0);
      var only = jarLines.length === 1 && jarLines[0].qty === 1 ? jarLines[0].id : null;
      var target = null;
      if (T.jars <= 4 && only !== "jar4") target = "jar4";
      else if (T.jars <= 8 && only !== "jar8" && only !== "jar4") target = "jar8";
      else if (T.jars <= 8 && only === "jar4") target = "jar8";
      if (target) {
        var tp = CATALOG[target], diff = tp.price - spend;
        return { kind: "jar", target: target, title: "Upgrade to " + tp.short + " — save " + money(tp.cmp - tp.price), sub: tp.jars + " jars · " + money(tp.price / tp.jars) + " each" + (tp.price >= FREE_SHIP ? " · free shipping" : ""), btn: diff <= 0 ? "Switch · save " + money(-diff) : "Upgrade +" + money(diff), tag: diff <= 0 ? "Same jars · pay less" : "Best per-jar price", art: tp.art };
      }
    }
    var w1 = find("wand1");
    if (w1) {
      if (w1.qty === 1) return { kind: "wand", title: "Make it 2 for £38 — save £6", sub: "One for now, one for next month (or a friend)", btn: "Upgrade +" + money(CATALOG.wand2.price - CATALOG.wand1.price), tag: "Most clients take two", art: "wand2" };
      var pairs = Math.floor(w1.qty / 2);
      return { kind: "wand", title: "Switch to 2 for £38 deal", sub: "Same " + w1.qty + " wands · " + pairs + " × 2-for pack" + (w1.qty % 2 ? " + 1 single" : ""), btn: "Switch · save " + money(pairs * 6), tag: "Same wands · pay less", art: "wand2" };
    }
    return null;
  }
  function upgradeHTML() {
    var u = upgradeInfo(); if (!u) return "";
    return '<div class="upg"><div class="upg__art">' + ART[u.art]() + '</div><div class="upg__t"><span class="mono">' + u.tag + '</span><b>' + u.title + '</b><span>' + u.sub + '</span></div><button type="button" data-upgrade="' + u.kind + '"' + (u.target ? ' data-target="' + u.target + '"' : '') + '>' + u.btn + '</button></div>';
  }
  function doUpgrade(kind, target) {
    if (kind === "jar") {
      cart = cart.filter(function (x) { return CATALOG[x.id].line !== "jar"; });
      cart.push({ id: target, qty: 1 }); sortCart(); commit(true); toast("Upgraded to " + CATALOG[target].short);
    } else {
      var w1 = find("wand1"); if (!w1) return;
      var q = w1.qty;
      if (q === 1) { setQty("wand1", 0); add("wand2", 1); }
      else { var pairs = Math.floor(q / 2); cart = cart.filter(function (x) { return x.id !== "wand1"; }); if (q % 2) cart.push({ id: "wand1", qty: 1 }); var w2 = find("wand2"); if (w2) w2.qty += pairs; else cart.push({ id: "wand2", qty: pairs }); sortCart(); commit(true); }
      toast("Switched to the 2 for £38 deal");
    }
  }
  // Cross-sell: jar -> send clients home with wands; wand -> salon jars (trade only)
  function crossHTML() {
    var hasJar = hasLine("jar"), hasW6 = has("wand6") || has("kit");
    if (hasJar && !hasW6) {
      return '<div class="xs"><div class="xs__art">' + ART.wand6() + '</div><div class="xs__t"><span class="mono">Send clients home with aftercare</span><b>Add 6 wholesale wands — ' + money(72) + '</b><span>Sell at ' + money(RRP) + ' each · <u>' + money(60) + ' margin</u></span></div><button type="button" data-add="wand6" data-nofly>Add</button></div>';
    }
    if ((has("wand1") || has("wand2")) && !hasJar && isTrade()) {
      return '<div class="xs"><div class="xs__art">' + ART.jar1() + '</div><div class="xs__t"><span class="mono">For your treatment room</span><b>Add ' + JAR + ' — ' + money(32) + '</b><span>The in-chair step · ≈ 50 treatments</span></div><button type="button" data-add="jar1" data-nofly>Add</button></div>';
    }
    return "";
  }
  function upsellList() {
    var hasJar = hasLine("jar"), trade = isTrade();
    var list;
    if (hasJar || has("wand6") || has("kit")) list = ["kit", "wand6", "cards", "spoolie"];
    else if (has("wand1") || has("wand2")) list = (trade ? ["wand2", "jar1", "spoolie"] : ["wand2", "spoolie"]);
    else list = ["jar4", "wand2", "kit", "spoolie"];
    return list.filter(function (id) { return !find(id); });
  }
  function upsellHTML() {
    var list = upsellList();
    if (!list.length) return "";
    var subs = { jar4: "4 × 20 g · £27/jar", jar1: "20 g · in-chair step", wand2: "2 × 8 ml · save £6", wand6: "6 × 8 ml · £60 margin", kit: "2 jars + 12 wands + display", cards: "50 cards · £6", spoolie: "50 pcs · £8" };
    return '<div class="ups"><div class="ups__h"><span class="mono">' + (hasLine("jar") ? "Salons also add" : "You might also like") + '</span><div class="ups__nav"><button type="button" data-ups="-1" aria-label="Previous">←</button><button type="button" data-ups="1" aria-label="Next">→</button></div></div><div class="ups__track">' +
      list.map(function (id) {
        var p = CATALOG[id];
        return '<div class="upc"><div class="upc__art">' + ART[p.art]() + '</div><div class="upc__t"><b>' + (p.line === "add" || id === "kit" ? p.name : p.short) + '</b><span>' + subs[id] + '</span>' + (p.concept ? '<em class="ph">concept</em>' : '') + '</div><button type="button" data-add="' + id + '" data-nofly aria-label="Add ' + p.short + ' ' + money(p.price) + '">+</button></div>';
      }).join("") + '</div></div>';
  }
  var noteOpen = false, noteText = "";
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function renderCart() {
    if (!els.cart) return;
    var T = totals();
    els.items.textContent = T.count ? "(" + T.count + ")" : "";
    var left = FREE_SHIP - T.sub;
    els.ship.innerHTML = T.sub === 0 ? "Free UK shipping on orders over <b>" + money(FREE_SHIP) + "</b>" : left > 0 ? "You're <b>" + money(left) + "</b> away from free UK shipping" : "<b>You've unlocked free UK shipping.</b> Dispatched within 24h.";
    els.bar.style.width = Math.min(100, T.sub / FREE_SHIP * 100) + "%";
    els.cart.classList.toggle("is-free", T.sub >= FREE_SHIP);
    if (!cart.length) {
      els.body.innerHTML = '<div class="cart__empty"><div class="ea">' + ART.heroDuo() + '</div><h3>Your bag is empty</h3><p>Aftercare that finishes the lamination, for your salon or your sofa.</p><div class="cart__empty-cta"><a class="btn btn--lime btn--sm" href="' + REL + 'product/index.html"><span class="btn__t">For salons</span></a><a class="btn btn--ink btn--sm" href="' + REL + 'retail/index.html"><span class="btn__t">For home</span></a></div></div>' + upsellHTML();
      els.ft.innerHTML = ""; els.ft.style.display = "none";
      return;
    }
    els.ft.style.display = "";
    els.body.innerHTML = cart.map(lineHTML).join("") + crossHTML() + upgradeHTML() + upsellHTML() +
      '<div class="note' + (noteOpen ? " is-open" : "") + '"><button type="button" class="note__tg" data-note-tg>' + (noteOpen ? "Hide order note" : "+ Add an order note") + '</button><textarea aria-label="Order note" placeholder="Delivery instructions, salon opening hours…" data-note-txt>' + esc(noteText) + '</textarea></div>';
    var ship = T.sub >= FREE_SHIP ? 0 : SHIP_FEE;
    els.ft.innerHTML =
      '<div class="cart__row"><span>Subtotal</span><span>' + money(T.cmp) + '</span></div>' +
      (T.save > 0 ? '<div class="cart__row cart__row--save"><span>Pack savings</span><span>−' + money(T.save) + '</span></div>' : '') +
      '<div class="cart__row"><span>Shipping</span><span>' + (ship ? money(SHIP_FEE) + " · free over " + money(FREE_SHIP) : "Free") + '</span></div>' +
      '<div class="cart__row cart__row--tot"><span>Total</span><span>' + money(+(T.sub + ship).toFixed(2)) + '</span></div>' +
      '<button class="btn btn--lime btn--full" type="button" data-checkout><span class="btn__t">Secure checkout · ' + money(+(T.sub + ship).toFixed(2)) + '</span><span class="btn__i" aria-hidden="true">→</span></button>' +
      '<div class="cart__trust mono"><span>SSL secure</span><span>Dispatched in 24h</span><span>Love-it guarantee</span></div>' +
      '<ul class="pay"><li>VISA</li><li class="mc"><i></i><i></i></li><li>AMEX</li><li>Apple Pay</li><li>PayPal</li><li>Klarna.</li></ul>';
  }
  function updateBadges(bump) {
    var T = totals();
    $$("[data-cart-count]").forEach(function (b) {
      b.textContent = T.count;
      if (bump) { b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }
    });
  }
  var lastFocus = null, lenis = null;
  function openCart() {
    if (!els.cart) return;
    lastFocus = doc.activeElement;
    els.cart.classList.add("is-open"); els.ov.classList.add("is-open");
    els.cart.setAttribute("aria-hidden", "false");
    body.classList.add("no-scroll"); if (lenis) lenis.stop();
    $$("[data-open-cart]").forEach(function (b) { b.setAttribute("aria-expanded", "true"); });
    if (G && !reduce) gsap.fromTo($$(".line, .xs, .upg, .ups, .cart__empty", els.body), { x: 40, opacity: 0 }, { x: 0, opacity: 1, stagger: .06, duration: .7, delay: .2, ease: "expo.out" });
    setTimeout(function () { var x = $(".cart__x", els.cart); if (x) x.focus(); }, 80);
  }
  function closeCart() {
    if (!isOpen()) return;
    els.cart.classList.remove("is-open"); els.ov.classList.remove("is-open");
    els.cart.setAttribute("aria-hidden", "true");
    body.classList.remove("no-scroll"); if (lenis) lenis.start();
    $$("[data-open-cart]").forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function isOpen() { return els.cart && els.cart.classList.contains("is-open"); }
  var toastT, undoFn = null;
  function toast(msg, undo) {
    undoFn = undo || null;
    els.toast.innerHTML = "<span>" + msg + "</span>" + (undo ? '<button type="button" data-undo>Undo</button>' : "");
    els.toast.classList.add("is-shown");
    clearTimeout(toastT); toastT = setTimeout(function () { els.toast.classList.remove("is-shown"); undoFn = null; }, 4200);
  }
  function fly(from, id, done) {
    var btn = $(".cartbtn");
    if (!from || !btn || reduce || !G) { done(); return; }
    var a = from.getBoundingClientRect(), b = btn.getBoundingClientRect();
    var f = doc.createElement("div"); f.className = "flyer"; f.innerHTML = CATALOG[id] && CATALOG[id].line === "jar" ? ART.jar1() : CATALOG[id] && /wand|kit/.test(id) ? ART.tube() : ART.jar1();
    body.appendChild(f);
    var sx = a.left + a.width / 2 - 30, sy = a.top + a.height / 2 - 30, ex = b.left + b.width / 2 - 30, ey = b.top + b.height / 2 - 30;
    gsap.set(f, { x: sx, y: sy, scale: .9, rotation: -12 });
    var tl = gsap.timeline({ onComplete: function () { f.remove(); done(); } });
    tl.to(f, { x: ex, duration: .75, ease: "power2.inOut" }, 0)
      .to(f, { y: Math.min(sy, ey) - 120, duration: .35, ease: "power2.out" }, 0)
      .to(f, { y: ey, duration: .4, ease: "power2.in" }, .35)
      .to(f, { scale: .35, rotation: 18, duration: .75 }, 0)
      .to(f, { opacity: 0, duration: .15 }, .65);
  }
  function addFrom(id, qty, src, silent) {
    if (!CATALOG[id]) return;
    var go = function () { add(id, qty); if (!isOpen() && !silent) openCart(); };
    if (src && !src.hasAttribute("data-nofly") && !isOpen()) fly(src, id, go); else go();
  }
  function addMany(list, src) {
    var go = function () { list.forEach(function (x) { if (x[1] > 0) { var l = find(x[0]); if (l) l.qty = Math.min(99, l.qty + x[1]); else cart.push({ id: x[0], qty: x[1] }); } }); setTrade(); sortCart(); commit(true); if (!isOpen()) openCart(); };
    if (src) fly(src, list[0][0], go); else go();
  }

  buildCart(); renderCart(); updateBadges(false);

  doc.addEventListener("click", function (e) {
    var t = e.target.closest("button, a, [data-close-cart]");
    if (!t) return;
    if (t.hasAttribute("data-open-cart")) { e.preventDefault(); openCart(); return; }
    if (t.hasAttribute("data-close-cart")) { closeCart(); return; }
    if (t.dataset.add) { e.preventDefault(); addFrom(t.dataset.add, +(t.dataset.qty || 1), t); if (t.closest(".cart")) toast(CATALOG[t.dataset.add].short + " added"); return; }
    if (t.dataset.inc) { var l = find(t.dataset.inc); if (l) setQty(t.dataset.inc, l.qty + 1); updateBadges(true); return; }
    if (t.dataset.dec) { var l2 = find(t.dataset.dec); if (!l2) return; if (l2.qty <= 1) removeLine(t.dataset.dec, t); else setQty(t.dataset.dec, l2.qty - 1); return; }
    if (t.dataset.rm) { removeLine(t.dataset.rm, t); return; }
    if (t.hasAttribute("data-undo")) { if (undoFn) undoFn(); els.toast.classList.remove("is-shown"); return; }
    if (t.dataset.upgrade) { doUpgrade(t.dataset.upgrade, t.dataset.target); return; }
    if (t.dataset.ups) { var tr = $(".ups__track", els.cart); if (tr) tr.scrollBy({ left: +t.dataset.ups * tr.clientWidth * .75, behavior: "smooth" }); return; }
    if (t.hasAttribute("data-note-tg")) { noteOpen = !noteOpen; var n = t.parentNode; n.classList.toggle("is-open", noteOpen); t.textContent = noteOpen ? "Hide order note" : "+ Add an order note"; if (noteOpen) n.querySelector("textarea").focus(); return; }
    if (t.hasAttribute("data-checkout")) { toast("Demo store: checkout would open Shopify here"); return; }
  });
  doc.addEventListener("input", function (e) { if (e.target.hasAttribute && e.target.hasAttribute("data-note-txt")) noteText = e.target.value; });
  function removeLine(id, btn) {
    var idx = -1; cart.forEach(function (l, i) { if (l.id === id) idx = i; });
    if (idx < 0) return;
    var removed = { id: id, qty: cart[idx].qty };
    var row = btn && btn.closest(".line");
    var doIt = function () {
      setQty(id, 0);
      toast(CATALOG[id].short + " removed", function () { if (!find(id)) { cart.splice(Math.min(idx, cart.length), 0, removed); } commit(true); });
    };
    if (row) { row.classList.add("is-leaving"); setTimeout(doIt, 300); } else doIt();
  }
  doc.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { if (isOpen()) closeCart(); closeExit(); }
    if (e.key === "Tab" && isOpen()) {
      var f = $$("button, a[href], input, textarea, select", els.cart).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener("storage", function (e) { if (e.key === KEY) { cart = load(); renderCart(); updateBadges(false); syncShip(); } });

  /* ==================================================================
     SMOOTH SCROLL + HEADER + MENU
  ================================================================== */
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    if (G) { lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add(function (t) { lenis.raf(t * 1000); }); gsap.ticker.lagSmoothing(0); }
    else { var raf = function (t) { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  }
  var hdr = $("#hdr"), burger = $(".burger"), nav = $("#nav");
  function closeMenu() { if (!nav) return; nav.classList.remove("is-open"); body.classList.remove("menu-open"); burger && burger.setAttribute("aria-expanded", "false"); }
  burger && burger.addEventListener("click", function () { var o = nav.classList.toggle("is-open"); body.classList.toggle("menu-open", o); burger.setAttribute("aria-expanded", o ? "true" : "false"); });
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href"); if (id.length < 2) return;
      var el = $(id); if (!el) return;
      e.preventDefault(); closeMenu();
      if (lenis) lenis.scrollTo(el, { offset: -60, duration: 1.5 }); else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    });
  });
  $$("#nav a").forEach(function (a) { a.addEventListener("click", closeMenu); });
  var darkSecs = $$(".stock, .trade, .foot");
  function onScroll() {
    var y = window.scrollY;
    if (hdr) {
      hdr.classList.toggle("is-solid", y > 40);
      var hb = hdr.getBoundingClientRect().top + hdr.offsetHeight * .5, dark = false;
      for (var i = 0; i < darkSecs.length; i++) { var r = darkSecs[i].getBoundingClientRect(); if (r.top <= hb && r.bottom >= hb) { dark = true; break; } }
      hdr.classList.toggle("is-dark", dark);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ==================================================================
     BUTTON ROLL + MAGNETIC + CURSOR
  ================================================================== */
  function rollify(scope) {
    $$(".btn__t", scope).forEach(function (el) {
      if (el.dataset.rolled) return; el.dataset.rolled = "1";
      var t = el.dataset.t || el.textContent;
      el.innerHTML = '<span class="roll"><span>' + t + '</span><span aria-hidden="true">' + t + '</span></span>';
    });
  }
  rollify();
  function setBtnText(btn, text) { var t = $(".btn__t", btn); if (!t) return; t.dataset.t = text; t.dataset.rolled = ""; t.textContent = text; rollify(btn); }

  if (fine && !reduce) {
    root.classList.add("has-cursor");
    var cur = $(".cursor"), dot = $(".cursor__dot"), ring = $(".cursor__ring"), lab = $(".cursor__label");
    var mx = -100, my = -100, rx = -100, ry = -100;
    window.addEventListener("mousemove", function (e) { mx = e.clientX; my = e.clientY; }, { passive: true });
    (function loop() {
      rx += (mx - rx) * .18; ry += (my - ry) * .18;
      if (dot) dot.style.transform = "translate(" + mx + "px," + my + "px)";
      if (ring) ring.style.transform = "translate(" + rx + "px," + ry + "px)";
      requestAnimationFrame(loop);
    })();
    doc.addEventListener("mouseover", function (e) {
      if (!cur) return;
      var l = e.target.closest("[data-cursor]"), h = e.target.closest("a, button, label, summary, [role=slider], .spec");
      cur.classList.toggle("is-label", !!l); cur.classList.toggle("is-hover", !l && !!h);
      cur.classList.toggle("is-inv", !!e.target.closest(".stock, .trade, .foot, .announce"));
      if (l && lab) lab.textContent = l.dataset.cursor;
    });
    $$(".magnetic").forEach(function (m) {
      m.addEventListener("mousemove", function (e) {
        var r = m.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        m.style.transform = "translate(" + x * .2 + "px," + y * .28 + "px)";
      });
      m.addEventListener("mouseleave", function () { m.style.transition = "transform .6s cubic-bezier(.22,1,.36,1)"; m.style.transform = ""; setTimeout(function () { m.style.transition = ""; }, 600); });
    });
  }

  /* ==================================================================
     SPLITTING
  ================================================================== */
  $$("[data-lines]").forEach(function (el) {
    el.innerHTML = el.innerHTML.split(/<br\s*\/?>/i).map(function (p) { return '<span class="line-mask"><span class="line-in">' + p.trim() + "</span></span>"; }).join("");
  });
  $$("[data-words]").forEach(function (el) {
    el.innerHTML = el.textContent.trim().split(/\s+/).map(function (w) { return '<span class="wd">' + w + "</span>"; }).join(" ");
  });

  /* ==================================================================
     3D PRODUCTS (three.js) — jar + tube/wand
  ================================================================== */
  function hasGL() {
    try { var c = doc.createElement("canvas"); return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl"))); } catch (e) { return false; }
  }
  function dotText(x, text, cx, y, size, weight) {
    // draws "ARC" + heavy full stop, centred on cx
    x.font = weight + " " + size + "px Jost, sans-serif";
    var w = x.measureText(text).width, r = size * .085, total = w + r * 2.6;
    x.textAlign = "left"; x.fillText(text, cx - total / 2, y);
    x.beginPath(); x.arc(cx - total / 2 + w + r * 1.5, y - r * 1.05, r, 0, Math.PI * 2); x.fill();
  }
  function spaced(x, text, cx, y, font, ls) {
    x.font = font; x.textAlign = "left";
    var chars = text.split(""), w = 0;
    chars.forEach(function (c) { w += x.measureText(c).width + ls; }); w -= ls;
    var px = cx - w / 2;
    chars.forEach(function (c) { x.fillText(c, px, y); px += x.measureText(c).width + ls; });
  }
  function jarLabel() {
    var W = 2048, H = 500, c = doc.createElement("canvas"); c.width = W; c.height = H;
    var x = c.getContext("2d");
    x.fillStyle = "#F1ECE2"; x.fillRect(0, 0, W, H);
    x.fillStyle = "#111"; x.fillRect(0, 0, W, 5); x.fillRect(0, H - 5, W, 5);
    var cx = W / 2;
    x.fillStyle = "#111"; dotText(x, "ARC", cx, 210, 190, "400");
    spaced(x, "BROW SCIENCE", cx, 268, "500 34px Jost, sans-serif", 12);
    x.fillRect(cx - 50, 300, 100, 3);
    spaced(x, "BROWPLEX CONDITIONER", cx, 360, "600 38px Jost, sans-serif", 6);
    spaced(x, "20 g ℮ 0.70 oz  ·  PROFESSIONAL USE", cx, 420, "400 26px Jost, sans-serif", 5);
    // side panels
    x.fillStyle = "#6E6A62";
    spaced(x, "NOURISH · STRENGTHEN", 330, 230, "400 24px Jost, sans-serif", 5);
    spaced(x, "PROTECT · RESTORE", 330, 270, "400 24px Jost, sans-serif", 5);
    spaced(x, "LOT 0001 · EXP 12/28", W - 330, 230, "400 22px 'JetBrains Mono', monospace", 3);
    spaced(x, "MADE IN THE UK", W - 330, 270, "400 22px 'JetBrains Mono', monospace", 3);
    return c;
  }
  function tubeLabel() {
    var W = 640, H = 1720, c = doc.createElement("canvas"); c.width = W; c.height = H;
    var x = c.getContext("2d");
    x.fillStyle = "#ECE6DA"; x.fillRect(0, 0, W, H);
    var cx = W / 2; x.fillStyle = "#111";
    dotText(x, "ARC", cx, 430, 150, "400");
    spaced(x, "BROW SCIENCE", cx, 486, "500 30px Jost, sans-serif", 9);
    spaced(x, "BROW REPAIR", cx, 680, "600 46px Jost, sans-serif", 5);
    spaced(x, "CONDITIONER", cx, 740, "600 46px Jost, sans-serif", 5);
    x.fillRect(cx - 50, 790, 100, 3);
    ["NOURISH", "STRENGTHEN", "PROTECT", "RESTORE"].forEach(function (t, i) { spaced(x, t, cx, 870 + i * 52, "400 32px Jost, sans-serif", 7); });
    spaced(x, "8 ML ℮ 0.27 FL OZ", cx, 1560, "400 30px Jost, sans-serif", 5);
    return c;
  }
  function shadowCanvas() {
    var c = doc.createElement("canvas"); c.width = c.height = 256; var x = c.getContext("2d");
    var g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, "rgba(17,17,17,.5)"); g.addColorStop(.45, "rgba(17,17,17,.16)"); g.addColorStop(1, "rgba(17,17,17,0)");
    x.fillStyle = g; x.fillRect(0, 0, 256, 256); return c;
  }
  var sceneState = { heroP: 0, mx: 0, my: 0 };
  function initScene(host) {
    if (!host || !hasGL()) return;
    var mode = host.dataset.scene;
    var fontsReady = doc.fonts && doc.fonts.load ? Promise.all([doc.fonts.load("400 100px Jost"), doc.fonts.load("500 100px Jost"), doc.fonts.load("600 100px Jost"), doc.fonts.load("400 30px 'JetBrains Mono'")]).catch(function () {}) : Promise.resolve();
    Promise.all([import("three"), import("three/addons/environments/RoomEnvironment.js"), fontsReady]).then(function (mods) {
      var THREE = mods[0], RoomEnvironment = mods[1].RoomEnvironment;
      var renderer;
      try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" }); } catch (e) { return; }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.02;
      renderer.setClearColor(0x000000, 0);
      host.appendChild(renderer.domElement);
      renderer.domElement.setAttribute("role", "img");
      renderer.domElement.setAttribute("aria-label", mode === "tube" ? "Interactive 3D model of ARC. Brow Repair Conditioner" : mode === "jar" ? "Interactive 3D model of ARC. Browplex Conditioner jar" : "3D models of ARC. Browplex Conditioner and Brow Repair Conditioner");
      var scene = new THREE.Scene();
      var pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      var camera = new THREE.PerspectiveCamera(26, 1, .1, 100);
      var key = new THREE.DirectionalLight(0xffffff, 1.5); key.position.set(4, 7, 6); scene.add(key);
      var fill = new THREE.DirectionalLight(0xfff6e8, .5); fill.position.set(-5, 3, 4); scene.add(fill);
      var rimL = new THREE.PointLight(0xDDF247, 26, 14); rimL.position.set(-2.6, 2.6, -2.8); scene.add(rimL);
      scene.add(new THREE.AmbientLight(0xffffff, .22));
      var V = function (x, y) { return new THREE.Vector2(x, y); };
      var aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      var shTex = new THREE.CanvasTexture(shadowCanvas());
      function shadow(w, d, op) { var m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false, opacity: op })); m.rotation.x = -Math.PI / 2; m.position.y = .004; return m; }

      /* ---- JAR (radius 1, height ≈ 1.42) ---- */
      function makeJar() {
        var g = new THREE.Group();
        var glassPts = [V(0, 0), V(.86, 0), V(.95, .03), V(.995, .1), V(1, .2), V(1, .8), V(.985, .88), V(.94, .93), V(.9, .95), V(.9, 1.04), V(.86, 1.06), V(.83, 1.04), V(.83, .24), V(.8, .2), V(0, .2)];
        var glass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: .48, transmission: 1, thickness: .7, ior: 1.45, clearcoat: .35, clearcoatRoughness: .55, attenuationColor: new THREE.Color(0xF2EEE6), attenuationDistance: 2.4, envMapIntensity: 1.1 });
        g.add(new THREE.Mesh(new THREE.LatheGeometry(glassPts, 128), glass));
        var creamPts = [V(0, .2), V(.82, .2), V(.82, .86), V(.74, .92), V(.5, .97), V(.25, .99), V(0, .98)];
        var cream = new THREE.Mesh(new THREE.LatheGeometry(creamPts, 96), new THREE.MeshPhysicalMaterial({ color: 0xFCFBF7, roughness: .34, clearcoat: .4, clearcoatRoughness: .3, sheen: .6, sheenColor: new THREE.Color(0xffffff) }));
        g.add(cream);
        var lt = new THREE.CanvasTexture(jarLabel()); lt.colorSpace = THREE.SRGBColorSpace; lt.anisotropy = aniso;
        var th = 2.3;
        var label = new THREE.Mesh(new THREE.CylinderGeometry(1.006, 1.006, .54, 160, 1, true, -th / 2, th), new THREE.MeshPhysicalMaterial({ map: lt, roughness: .6, clearcoat: .1 }));
        label.position.y = .5; g.add(label);
        // lid
        var lid = new THREE.Group();
        var side = new THREE.CylinderGeometry(1.02, 1.02, .4, 240, 2, true);
        var p = side.attributes.position;
        for (var i = 0; i < p.count; i++) { var vx = p.getX(i), vz = p.getZ(i), a = Math.atan2(vx, vz), r = 1.0 + .016 * (.5 + .5 * Math.cos(a * 90)); p.setX(i, Math.sin(a) * r); p.setZ(i, Math.cos(a) * r); }
        side.computeVertexNormals();
        var white = new THREE.MeshPhysicalMaterial({ color: 0xF8F8F6, roughness: .36, clearcoat: .5, clearcoatRoughness: .3 });
        lid.add(new THREE.Mesh(side, white));
        var top = new THREE.Mesh(new THREE.LatheGeometry([V(0, .222), V(.9, .222), V(.985, .212), V(1.012, .19), V(1.018, .16)], 120), white);
        lid.add(top);
        var under = new THREE.Mesh(new THREE.CircleGeometry(1.0, 64), new THREE.MeshStandardMaterial({ color: 0xEDEDEA, roughness: .7, side: THREE.DoubleSide }));
        under.rotation.x = Math.PI / 2; under.position.y = -.2; lid.add(under);
        lid.position.y = 1.2;
        g.add(lid);
        g.add(shadow(3.2, 3.2, .75));
        return { g: g, lid: lid };
      }
      /* ---- TUBE (radius .34, height ≈ 3.9) + WAND ---- */
      function makeTube() {
        var g = new THREE.Group();
        var matte = new THREE.MeshPhysicalMaterial({ color: 0xECE6DA, roughness: .62, clearcoat: .12, clearcoatRoughness: .6, sheen: .4, sheenColor: new THREE.Color(0xffffff) });
        g.add(new THREE.Mesh(new THREE.LatheGeometry([V(0, 0), V(.27, 0), V(.325, .025), V(.34, .08), V(.34, 2.58), V(.3, 2.6), V(0, 2.6)], 96), matte));
        var lt = new THREE.CanvasTexture(tubeLabel()); lt.colorSpace = THREE.SRGBColorSpace; lt.anisotropy = aniso;
        var th = 2.4;
        var label = new THREE.Mesh(new THREE.CylinderGeometry(.3418, .3418, 2.3, 96, 1, true, -th / 2, th), new THREE.MeshPhysicalMaterial({ map: lt, roughness: .62, clearcoat: .12, clearcoatRoughness: .6 }));
        label.position.y = 1.3; g.add(label);
        var cap = new THREE.Group();
        var capM = new THREE.MeshPhysicalMaterial({ color: 0xEFE9DE, roughness: .58, clearcoat: .15, clearcoatRoughness: .6 });
        cap.add(new THREE.Mesh(new THREE.LatheGeometry([V(0, 0), V(.348, 0), V(.348, 1.22), V(.34, 1.29), V(.31, 1.33), V(.2, 1.345), V(0, 1.346)], 96), capM));
        var seam = new THREE.Mesh(new THREE.TorusGeometry(.347, .0045, 6, 96), new THREE.MeshBasicMaterial({ color: 0xB9AF9E })); seam.rotation.x = Math.PI / 2; cap.add(seam);
        // wand: black stem + silicone spatula tip with bristles
        var stem = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 1.55, 24), new THREE.MeshPhysicalMaterial({ color: 0x0d0d0d, roughness: .3, clearcoat: .8 }));
        stem.position.y = -.775; cap.add(stem);
        var tipPts = [V(0, -2.12), V(.05, -2.1), V(.1, -2.02), V(.125, -1.88), V(.12, -1.74), V(.09, -1.62), V(.06, -1.55), V(0, -1.54)];
        var sil = new THREE.MeshPhysicalMaterial({ color: 0xF7F7F3, roughness: .55, clearcoat: .3, sheen: .8, sheenColor: new THREE.Color(0xffffff) });
        var tip = new THREE.Mesh(new THREE.LatheGeometry(tipPts, 48), sil); tip.scale.z = .55; cap.add(tip);
        var bristle = new THREE.ConeGeometry(.013, .07, 6); bristle.translate(0, .035, 0);
        var N = 150, inst = new THREE.InstancedMesh(bristle, sil, N), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
        for (var b = 0; b < N; b++) {
          var t = b / N, yy = -2.06 + t * .46, rr = yy < -1.88 ? lerp(.07, .125, (yy + 2.06) / .18) : lerp(.125, .065, (yy + 1.88) / .3);
          var a2 = b * 2.399;
          var dir = new THREE.Vector3(Math.sin(a2), .15, Math.cos(a2) * .55).normalize();
          q.setFromUnitVectors(up, dir);
          m4.compose(new THREE.Vector3(Math.sin(a2) * rr, yy, Math.cos(a2) * rr * .55), q, new THREE.Vector3(1, 1, 1));
          inst.setMatrixAt(b, m4);
        }
        cap.add(inst);
        cap.position.y = 2.58;
        g.add(cap);
        g.add(shadow(1.4, 1.4, .8));
        return { g: g, cap: cap };
      }

      var rootG = new THREE.Group(); scene.add(rootG);
      var spin = new THREE.Group(); rootG.add(spin);
      var jar = null, tube = null, ring = null;
      var limeM = new THREE.MeshBasicMaterial({ color: 0xDDF247 });
      if (mode === "hero") {
        var ped = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.42, .34, 120), new THREE.MeshPhysicalMaterial({ color: 0xEDE8DE, roughness: .82, clearcoat: .08 }));
        ped.position.y = -.17; spin.add(ped);
        ring = new THREE.Mesh(new THREE.TorusGeometry(2.36, .028, 12, 160), limeM); ring.rotation.x = Math.PI / 2; ring.position.y = .0; spin.add(ring);
        jar = makeJar(); jar.g.position.set(.62, 0, .78); jar.g.rotation.y = -.25; spin.add(jar.g);
        tube = makeTube(); tube.g.position.set(-.9, 0, -.55); tube.g.rotation.y = .3; spin.add(tube.g);
      } else if (mode === "jar") {
        jar = makeJar(); spin.add(jar.g);
        ring = new THREE.Mesh(new THREE.TorusGeometry(1.62, .02, 10, 140), limeM); ring.rotation.x = Math.PI / 2; ring.position.y = .002; spin.add(ring);
      } else {
        tube = makeTube(); spin.add(tube.g);
        ring = new THREE.Mesh(new THREE.TorusGeometry(.78, .016, 10, 120), limeM); ring.rotation.x = Math.PI / 2; ring.position.y = .002; spin.add(ring);
      }
      // framing per mode
      var frame = mode === "hero" ? { h: 4.7, w: 5.6, cy: 1.75, el: .2 } : mode === "jar" ? { h: 2.7, w: 3.6, cy: .78, el: .34 } : { h: 6.6, w: 2.6, cy: 2.75, el: .12 };
      function size() {
        var w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
        renderer.setSize(w, h, false); camera.aspect = w / h;
        var tan = Math.tan(camera.fov * Math.PI / 360);
        var dist = Math.max(frame.h / 2 / tan, frame.w / 2 / (tan * camera.aspect)) * 1.08;
        camera.position.set(0, frame.cy + dist * Math.sin(frame.el), dist * Math.cos(frame.el));
        camera.lookAt(0, frame.cy, 0);
        camera.updateProjectionMatrix();
      }
      size();
      if (window.ResizeObserver) new ResizeObserver(size).observe(host); else window.addEventListener("resize", size);

      var visible = true, t0 = performance.now();
      if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }, { rootMargin: "120px" }).observe(host);
      var drag = { on: false, x: 0, vx: 0, rotY: 0 };
      host.addEventListener("pointerdown", function (e) { drag.on = true; drag.x = e.clientX; drag.vx = 0; if (e.pointerType === "mouse") host.setPointerCapture(e.pointerId); });
      host.addEventListener("pointermove", function (e) { if (!drag.on) return; var dx = e.clientX - drag.x; drag.x = e.clientX; drag.vx = dx * .012; drag.rotY += drag.vx; });
      ["pointerup", "pointercancel", "pointerleave"].forEach(function (ev) { host.addEventListener(ev, function () { drag.on = false; }); });
      var openT = 0, openC = 0;
      host.__setOpen = function (v) { openT = v ? 1 : 0; };
      var cr = { ry: 0, rx: 0 };
      function render() {
        requestAnimationFrame(render);
        if (!visible || doc.hidden) return;
        var t = (performance.now() - t0) / 1000;
        if (!drag.on) { drag.rotY += drag.vx; drag.vx *= .94; }
        var hp = mode === "hero" ? sceneState.heroP : 0;
        var idle = reduce ? 0 : (mode === "hero" ? Math.sin(t * .35) * .28 : t * .22);
        var tY = idle + drag.rotY + sceneState.mx * (mode === "hero" ? .35 : .15) + hp * 1.4;
        var tX = sceneState.my * .06;
        cr.ry += (tY - cr.ry) * .08; cr.rx += (tX - cr.rx) * .08;
        spin.rotation.y = cr.ry; rootG.rotation.x = cr.rx;
        rootG.position.y = reduce ? 0 : Math.sin(t * 1.1) * .03;
        // open states: hero driven by scroll, PDP by toggle
        var target = mode === "hero" ? smooth(.02, .5, hp) : openT;
        openC += (target - openC) * (mode === "hero" ? .14 : .07);
        if (jar) { jar.lid.position.y = 1.2 + openC * (mode === "hero" ? .5 : .95); jar.lid.rotation.z = openC * (mode === "hero" ? .12 : .18); jar.lid.position.x = openC * (mode === "hero" ? .2 : .55); }
        if (tube) { tube.cap.position.y = 2.58 + openC * 2.22; tube.cap.position.x = openC * (mode === "hero" ? .55 : .35); tube.cap.rotation.z = -openC * (mode === "hero" ? .32 : .2); }
        if (mode === "hero") { rootG.scale.setScalar(1 - hp * .1); rootG.position.y += -hp * .9; }
        if (ring) ring.material.color.setHSL(.19, .87, .6 + Math.sin(t * 2) * .03);
        renderer.render(scene, camera);
      }
      render();
      host.classList.add("is-gl");
    }).catch(function (err) { if (window.console) console.warn("3D fallback:", err && err.message); });
  }
  $$("[data-scene]").forEach(initScene);
  window.addEventListener("mousemove", function (e) { sceneState.mx = e.clientX / innerWidth * 2 - 1; sceneState.my = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  $$("[data-scene-toggle]").forEach(function (b) {
    b.addEventListener("click", function () {
      var host = $(b.dataset.sceneToggle), on = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", on ? "true" : "false");
      var l = $(".tgl__l", b); if (l) l.textContent = on ? b.dataset.on : b.dataset.off;
      if (host && host.__setOpen) host.__setOpen(on);
    });
  });

  /* ==================================================================
     INGREDIENT SPEC CARDS
  ================================================================== */
  var INGR = [
    { n: "Hydrolysed keratin", role: "Structural protein", inci: "Hydrolyzed Keratin", fn: "Film-former, fills cuticle gaps", phase: "Both", feel: "Weightless", why: "Small keratin fragments help <b>smooth the lifted cuticle</b> left by perm lotion.", m: 0 },
    { n: "Pro-vitamin B5", role: "Humectant", inci: "Panthenol", fn: "Binds water into the hair", phase: "Both", feel: "Silky", why: "Draws <b>moisture back in</b> where alkaline lotion pulled it out.", m: 1 },
    { n: "Ceramide complex", role: "Lipid barrier", inci: "Ceramide NP · AP", fn: "Replaces cuticle lipids", phase: "Both", feel: "Soft", why: "Re-lays the <b>'mortar' between cuticle cells</b> so moisture stays put.", m: 2 },
    { n: "Castor + argan", role: "Gloss oils", inci: "Ricinus · Argania", fn: "Shine, slip, flexibility", phase: "Jar · richer", feel: "Dry-touch", why: "Just enough oil for <b>gloss without dropping the set</b>.", m: 3 },
    { n: "Hyaluronic acid", role: "Moisture reservoir", inci: "Sodium Hyaluronate", fn: "Holds water at the surface", phase: "Wand · daily", feel: "Fresh", why: "A light <b>hydration film</b> that keeps fragile hairs flexible, not brittle.", m: 4 },
    { n: "pH system", role: "Acid balance", inci: "Lactic Acid · Na Lactate", fn: "Buffers toward pH ≈ 5.5", phase: "Both", feel: "—", why: "Helps bring the surface <b>back toward natural pH</b> after the alkaline lift.", m: 5 }
  ];
  function molSVG(k) {
    var shapes = [
      [[50, 20], [80, 37], [80, 72], [50, 90], [20, 72], [20, 37], [110, 20], [140, 37]],
      [[30, 50], [60, 30], [90, 50], [120, 30], [150, 50], [60, 0], [120, 80]],
      [[20, 40], [45, 25], [70, 40], [95, 25], [120, 40], [145, 25], [20, 80], [45, 95], [70, 80], [95, 95], [120, 80]],
      [[40, 60], [65, 40], [90, 60], [115, 40], [140, 60], [90, 95], [65, 10]],
      [[30, 30], [60, 45], [60, 80], [30, 95], [90, 30], [120, 45], [120, 80], [90, 95]],
      [[80, 20], [110, 40], [110, 75], [80, 95], [50, 75], [50, 40], [80, 0], [140, 95]]
    ][k];
    var bonds = "", atoms = "";
    for (var i = 0; i < shapes.length - 1; i++) { var a = shapes[i], b = shapes[i + 1]; var d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d < 75) bonds += '<line class="bond" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '"/>'; }
    if (k === 0 || k === 5) bonds += '<line class="bond" x1="' + shapes[5][0] + '" y1="' + shapes[5][1] + '" x2="' + shapes[0][0] + '" y2="' + shapes[0][1] + '"/>';
    shapes.forEach(function (p, i) { atoms += '<circle class="atom' + (i % 3 === 0 ? " atom--hl" : "") + '" cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i % 3 === 0 ? 7 : 4.5) + '"/>'; });
    return '<svg viewBox="0 -10 170 120" aria-hidden="true">' + bonds + atoms + "</svg>";
  }
  function specHTML(d, i) {
    return '<article class="spec" tabindex="0" role="button" aria-pressed="false" aria-label="' + d.n + ' — show spec sheet"><div class="spec__in">' +
      '<div class="spec__f"><div class="spec__top mono"><span>' + String(i + 1).padStart(2, "0") + ' / 06</span><span>' + d.phase + '</span></div><div class="spec__mol">' + molSVG(d.m) + '</div><h3 class="spec__name">' + d.n + '</h3><p class="spec__role mono">' + d.role + '</p><span class="spec__flipi" aria-hidden="true">↻</span></div>' +
      '<div class="spec__b"><span class="mono">Spec sheet · ' + String(i + 1).padStart(2, "0") + ' <em class="ph ph--inv">placeholder</em></span><h4>' + d.n + '</h4><div class="spec__tbl"><div><span>INCI</span><span>' + d.inci + '</span></div><div><span>Function</span><span>' + d.fn + '</span></div><div><span>In</span><span>' + d.phase + '</span></div><div><span>Feel</span><span>' + d.feel + '</span></div></div><p class="spec__why">' + d.why + '</p></div>' +
      "</div></article>";
  }
  $$("[data-ingredients]").forEach(function (dg) { dg.innerHTML = INGR.map(specHTML).join(""); });
  $$(".spec").forEach(function (s) {
    var flip = function () { var on = s.classList.toggle("is-flip"); s.setAttribute("aria-pressed", on ? "true" : "false"); };
    s.addEventListener("click", flip);
    s.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
  });

  /* ==================================================================
     MICROSCOPE
  ================================================================== */
  var micro = null;
  function initMicro() {
    var lens = $(".lens"); if (!lens) return;
    var NS = "http://www.w3.org/2000/svg";
    var mk = function (tag, attrs, parent) { var e = doc.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; };
    var grid = $(".lens__grid", lens);
    for (var gx = 0; gx <= 600; gx += 30) { mk("line", { x1: gx, y1: 0, x2: gx, y2: 600, "stroke-opacity": gx % 150 === 0 ? .14 : .06 }, grid); mk("line", { x1: 0, y1: gx, x2: 600, y2: gx, "stroke-opacity": gx % 150 === 0 ? .14 : .06 }, grid); }
    var sc = $(".strand__scales", lens), strand = $(".strand", lens);
    var scales = [], plates = [];
    var rnd = function (i) { var x = Math.sin(i * 91.17) * 43758.5453; return x - Math.floor(x); };
    for (var i = 0; i < 22; i++) {
      var x = -440 + i * 40;
      var s = mk("path", { d: "M" + x + ",-78 L" + (x + 46) + ",-78 Q" + (x + 58) + ",0 " + (x + 46) + ",78 L" + x + ",78 Q" + (x + 12) + ",0 " + x + ",-78 Z", fill: "url(#scaleG)", stroke: "#E9C9AC", "stroke-opacity": ".35", "stroke-width": "1.2" }, sc);
      scales.push({ el: s, x: x, r: rnd(i + 1) });
      var top = mk("path", { fill: "#7A5134", stroke: "#E9C9AC", "stroke-opacity": ".55", "stroke-width": "1" }, sc);
      var bot = mk("path", { fill: "#5A3922", stroke: "#E9C9AC", "stroke-opacity": ".45", "stroke-width": "1" }, sc);
      plates.push({ top: top, bot: bot, x: x, r: rnd(i + 7), r2: rnd(i + 13) });
    }
    var dull = mk("rect", { x: -420, y: -78, width: 840, height: 156, fill: "#D9CBB8", opacity: 0 }, strand);
    strand.insertBefore(dull, $(".strand__gloss", lens));
    var moist = [], cuP = [];
    for (var m = 0; m < 34; m++) {
      var ix = -360 + rnd(m + 30) * 720, iy = -55 + rnd(m + 60) * 110, side = rnd(m + 90) < .5 ? -1 : 1;
      var c = mk("circle", { r: 3 + rnd(m + 5) * 4, fill: "#8FC1E3", "fill-opacity": ".85", stroke: "#fff", "stroke-opacity": ".7" }, strand);
      moist.push({ el: c, ix: ix, iy: iy, ox: ix + (rnd(m + 120) - .5) * 160, oy: side * (130 + rnd(m + 150) * 170) });
    }
    for (var q = 0; q < 46; q++) {
      var sx = -400 + rnd(q + 200) * 800, sd = rnd(q + 260) < .5 ? -1 : 1;
      var cc = mk("circle", { r: 3 + rnd(q + 300) * 3, fill: "#DDF247", stroke: "#111", "stroke-width": ".8", "stroke-opacity": ".55" }, strand);
      cuP.push({ el: cc, sx: sx + (rnd(q + 330) - .5) * 300, sy: sd * (220 + rnd(q + 360) * 160), ex: sx, ey: sd * (82 + rnd(q + 390) * 10) });
    }
    var coat = $(".strand__coat", lens), gloss = $(".strand__gloss", lens);
    var ro = {}; $$("[data-ro]").forEach(function (e) { ro[e.dataset.ro] = e; });
    var rob = {}; $$("[data-rob]").forEach(function (e) { rob[e.dataset.rob] = e; });
    var steps = $$(".step"), prog = $(".micro__prog i"), stageL = $(".lens__stage");
    var cur = -1, shown = -1;
    function set(p) {
      if (Math.abs(p - cur) < .0005) return; cur = p;
      var L = smooth(.12, .4, p) * (1 - smooth(.6, .84, p));
      var S = smooth(.62, .9, p);
      scales.forEach(function (s) { var dx = L * (4 + s.r * 6); s.el.setAttribute("transform", "translate(" + dx.toFixed(2) + " 0)"); s.el.setAttribute("stroke-opacity", (.35 + L * .5 - S * .2).toFixed(2)); });
      plates.forEach(function (pl) {
        var h1 = L * (10 + pl.r * 22), h2 = L * (8 + pl.r2 * 22), x = pl.x;
        pl.top.setAttribute("d", "M" + x + ",-77 L" + (x + 48) + "," + (-78 - h1).toFixed(1) + " L" + (x + 50) + "," + (-72 - h1 * .6).toFixed(1) + " L" + (x + 12) + ",-72 Z");
        pl.bot.setAttribute("d", "M" + x + ",77 L" + (x + 48) + "," + (78 + h2).toFixed(1) + " L" + (x + 50) + "," + (72 + h2 * .6).toFixed(1) + " L" + (x + 12) + ",72 Z");
      });
      dull.setAttribute("opacity", (L * .28).toFixed(3));
      gloss.setAttribute("opacity", (.32 * (1 - L) + S * .55).toFixed(3));
      gloss.setAttribute("x", (-420 + S * 60).toFixed(1));
      coat.setAttribute("opacity", (S * .95).toFixed(3));
      moist.forEach(function (mm) { mm.el.setAttribute("cx", lerp(mm.ix, mm.ox, L).toFixed(1)); mm.el.setAttribute("cy", lerp(mm.iy, mm.oy, L).toFixed(1)); mm.el.setAttribute("fill-opacity", (.85 - L * .35).toFixed(2)); });
      cuP.forEach(function (c, k) {
        var e = clamp(S * 1.25 - (k % 6) * .04, 0, 1);
        c.el.setAttribute("cx", lerp(c.sx, c.ex, e).toFixed(1)); c.el.setAttribute("cy", lerp(c.sy, c.ey, e).toFixed(1));
        c.el.setAttribute("opacity", (Math.min(1, S * 2) * (1 - smooth(.94, 1, p) * .4)).toFixed(2));
      });
      var ph = 5.5 + 3.7 * L, mo = 72 - 41 * L + 14 * S, li = 2 + 36 * L + S, gl = 64 - 42 * L + 27 * S;
      if (ro.ph) { ro.ph.textContent = ph.toFixed(1); ro.moist.textContent = Math.round(mo); ro.lift.textContent = Math.round(li); ro.gloss.textContent = Math.round(gl); }
      if (rob.ph) { rob.ph.style.width = (ph / 14 * 100) + "%"; rob.moist.style.width = mo + "%"; rob.lift.style.width = (li / 45 * 100) + "%"; rob.gloss.style.width = gl + "%"; }
      var idx = p < .2 ? 0 : p < .66 ? 1 : 2;
      if (idx !== shown) { shown = idx; steps.forEach(function (s, k) { s.classList.toggle("is-on", k === idx); }); if (stageL) stageL.textContent = "STAGE 0" + (idx + 1); }
      if (prog) prog.style.width = (p * 100) + "%";
    }
    set(0);
    micro = { set: set };
  }

  /* ==================================================================
     BEFORE / AFTER, REVIEWS FILTER
  ================================================================== */
  function initBA() {
    $$(".baw").forEach(function (w) {
      var h = $(".baw__h", w), dragging = false;
      function setP(v) { v = clamp(v, 2, 98); w.style.setProperty("--p", v + "%"); h.setAttribute("aria-valuenow", Math.round(v)); }
      function fromE(e) { var r = w.getBoundingClientRect(); setP((e.clientX - r.left) / r.width * 100); }
      w.addEventListener("pointerdown", function (e) { dragging = true; fromE(e); w.setPointerCapture(e.pointerId); });
      w.addEventListener("pointermove", function (e) { if (dragging) fromE(e); });
      w.addEventListener("pointerup", function () { dragging = false; });
      w.addEventListener("pointercancel", function () { dragging = false; });
      h.addEventListener("keydown", function (e) { var v = parseFloat(h.getAttribute("aria-valuenow")); if (e.key === "ArrowLeft") { setP(v - 5); e.preventDefault(); } if (e.key === "ArrowRight") { setP(v + 5); e.preventDefault(); } });
      setP(50);
      if (G && !reduce) { var o = { v: 82 }; setP(82); gsap.to(o, { v: 40, duration: 1.6, ease: "power3.inOut", scrollTrigger: { trigger: w, start: "top 70%" }, onUpdate: function () { setP(o.v); } }); }
    });
  }
  function initRevFilter() {
    var bs = $$("[data-rf]"); if (!bs.length) return;
    bs.forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.dataset.rf;
        bs.forEach(function (x) { var on = x === b; x.classList.toggle("is-on", on); x.setAttribute("aria-selected", on ? "true" : "false"); });
        $$(".rev[data-kind]").forEach(function (r) { r.hidden = !(k === "all" || r.dataset.kind === k); if (!r.hidden) { r.style.opacity = 1; r.style.transform = "none"; } });
        if (G) ScrollTrigger.refresh();
      });
    });
  }

  /* ==================================================================
     CALCULATOR (salon: jars + retail profit)
  ================================================================== */
  function initCalc() {
    var w = $("#calcW"); if (!w) return;
    var p = $("#calcP"), r = $("#calcR"), btn = $("#cAdd"), rec = [];
    function fill(x) { x.style.setProperty("--v", ((x.value - x.min) / (x.max - x.min) * 100) + "%"); }
    function upd() {
      fill(w); fill(p); fill(r);
      var wk = +w.value, price = +p.value, ws = +r.value;
      $("#calcWo").textContent = wk; $("#calcPo").textContent = money(price); $("#calcRo").textContent = ws;
      var tm = Math.round(wk * 4.33), jm = Math.max(1, Math.ceil(tm / PER_JAR));
      var pack, qty = 1;
      if (jm <= 1) pack = "jar1"; else if (jm === 2) pack = "jar2"; else if (jm <= 4) pack = "jar4"; else if (jm <= 8) pack = "jar8"; else { pack = "jar8"; qty = Math.ceil(jm / 8); }
      var P = CATALOG[pack], cpt = P.price / (P.jars * PER_JAR);
      var wm = Math.round(ws * 4.33), wp = Math.ceil(wm / 6), profit = wm * (RRP - WHOLESALE);
      $("#cJm").textContent = jm;
      $("#cCpt").textContent = money(+cpt.toFixed(2));
      $("#cPct").textContent = (cpt / price * 100).toFixed(1) + "%";
      $("#cProfit").textContent = money(profit);
      $("#cRec").textContent = (qty > 1 ? qty + " × " : "") + P.short + (wp ? " + Wholesale 6-pack" + (wp > 1 ? " × " + wp : "") : "");
      $("#cRecS").textContent = "Covers " + (P.jars * qty * PER_JAR) + " treatments" + (wp ? " · " + wp * 6 + " wands to sell (" + money(wp * 6 * RRP) + " RRP)" : "");
      var total = P.price * qty + 72 * wp;
      rec = [[pack, qty], ["wand6", wp]];
      setBtnText(btn, "Add bundle — " + money(total));
    }
    [w, p, r].forEach(function (x) { x.addEventListener("input", upd); });
    upd();
    btn.addEventListener("click", function () { addMany(rec, btn); });
  }

  /* ==================================================================
     FORMS, EXIT INTENT, MOBILE BAR
  ================================================================== */
  function initTrade() {
    var f = $("#tradeForm"); if (!f) return;
    f.addEventListener("submit", function (e) {
      e.preventDefault(); var ok = true;
      $$("input[required]", f).forEach(function (i) {
        var v = i.type === "checkbox" ? i.checked : i.value.trim() && (i.type !== "email" || /.+@.+\..+/.test(i.value));
        var fl = i.closest(".fld") || i.closest(".chk"); if (fl) fl.classList.toggle("is-err", !v); if (!v) ok = false;
      });
      if (!ok) { toast("Please complete the highlighted fields"); return; }
      setTrade(); renderCart();
      $(".trade__ok", f).hidden = false; $(".btn", f).style.display = "none";
    });
  }
  var exitEl = $("#exit");
  function closeExit() { if (exitEl && !exitEl.hidden) { exitEl.hidden = true; if (lenis && !isOpen()) lenis.start(); } }
  function openExit() {
    if (!exitEl) return;
    exitEl.hidden = false; if (lenis) lenis.stop();
    if (G && !reduce) gsap.fromTo(".exit__box", { y: 40, opacity: 0, scale: .96 }, { y: 0, opacity: 1, scale: 1, duration: .8, ease: "expo.out" });
    var inp = $("input", exitEl); inp && inp.focus({ preventScroll: true });
  }
  function initExit() {
    if (!exitEl) return;
    $$("[data-exit-close]", exitEl).forEach(function (b) { b.addEventListener("click", closeExit); });
    $("#exitForm").addEventListener("submit", function (e) { e.preventDefault(); this.hidden = true; $(".exit__ok", exitEl).hidden = false; setTrade(); renderCart(); });
    if (/[?&]exit=1/.test(location.search)) { setTimeout(openExit, 400); return; }
    if (!fine) return;
    var armed = false; setTimeout(function () { armed = true; }, 6000);
    doc.addEventListener("mouseout", function (e) {
      if (!armed || e.relatedTarget || e.clientY > 8 || isOpen()) return;
      try { if (sessionStorage.getItem("arc_v4_exit")) return; sessionStorage.setItem("arc_v4_exit", "1"); } catch (er) {}
      openExit();
    });
  }
  function initMbar() {
    var bar = $("#mbar"), hero = $(".hero"), foot = $(".foot"); if (!bar || !hero) return;
    var pastHero = false, footIn = false;
    var upd = function () { var on = pastHero && !footIn; bar.classList.toggle("is-on", on); bar.setAttribute("aria-hidden", on ? "false" : "true"); $$("button", bar).forEach(function (b) { b.tabIndex = on ? 0 : -1; }); };
    new IntersectionObserver(function (en) { pastHero = !en[0].isIntersecting && en[0].boundingClientRect.top < 0; upd(); }).observe(hero);
    new IntersectionObserver(function (en) { footIn = en[0].isIntersecting; upd(); }).observe(foot);
  }

  /* ==================================================================
     PDP (jar or wand, configured by body[data-line])
  ================================================================== */
  var pdpSel = null, pdpQty = 1;
  function syncShip() {
    var hint = $("[data-ship-hint]"); if (!hint || !pdpSel) return;
    var T = totals(), sel = CATALOG[pdpSel].price * pdpQty, tot = T.sub + sel, left = FREE_SHIP - tot;
    hint.innerHTML = left > 0 ? (T.sub ? "With your bag: " : "") + "add <b>" + money(+left.toFixed(2)) + "</b> more for free UK shipping" : "<b>This order ships free</b> · UK tracked delivery";
    $("[data-ship-bar]").style.width = Math.min(100, tot / FREE_SHIP * 100) + "%";
  }
  function initPDP() {
    if (!isPDP) return;
    var views = $$(".gal__view"), thumbs = $$("[data-thumb]"), gi = 0;
    function show(i) { gi = (i + views.length) % views.length; views.forEach(function (v, k) { v.classList.toggle("is-on", k === gi); }); thumbs.forEach(function (t, k) { t.classList.toggle("is-on", k === gi); t.setAttribute("aria-selected", k === gi ? "true" : "false"); }); }
    thumbs.forEach(function (t) { t.addEventListener("click", function () { show(+t.dataset.thumb); }); });
    $$("[data-gal]").forEach(function (b) { b.addEventListener("click", function () { show(gi + +b.dataset.gal); }); });
    var radios = $$('input[name="pack"]');
    var chk = radios.filter(function (r) { return r.checked; })[0] || radios[0];
    pdpSel = chk ? chk.value : (pdpLine === "jar" ? "jar1" : "wand1");
    var priceEl = $("[data-pdp-price]"), wasEl = $("[data-pdp-was]"), perEl = $("[data-pdp-per]"), qtyEl = $("[data-qty]");
    function upd() {
      var P = CATALOG[pdpSel], tot = P.price * pdpQty, cmp = P.cmp * pdpQty;
      priceEl.textContent = money(tot);
      wasEl.hidden = cmp <= tot; wasEl.textContent = money(cmp);
      if (P.jars) perEl.textContent = money(+(P.price / (P.jars * PER_JAR)).toFixed(2)) + " per treatment" + (cmp > tot ? " · save " + money(cmp - tot) : "");
      else if (P.wands) perEl.textContent = money(+(P.price / P.wands).toFixed(2)) + " per wand" + (cmp > tot ? " · save " + money(cmp - tot) : "") + " · ≈ 3 months each";
      else perEl.textContent = "";
      qtyEl.textContent = pdpQty;
      $$("[data-add-pdp]").forEach(function (b) { setBtnText(b, b.closest(".satc") ? "Add — " + money(tot) : "Add to bag — " + money(tot)); });
      var v = $("[data-satc-v]"); if (v) v.textContent = P.variant + (pdpQty > 1 ? " × " + pdpQty : "");
      var sp = $("[data-satc-price]"); if (sp) sp.textContent = money(tot);
      syncShip();
    }
    radios.forEach(function (r) { r.addEventListener("change", function () { pdpSel = r.value; upd(); }); });
    $$("[data-q]").forEach(function (b) { b.addEventListener("click", function () { pdpQty = clamp(pdpQty + +b.dataset.q, 1, 20); upd(); }); });
    $$("[data-add-pdp]").forEach(function (b) { b.addEventListener("click", function () { addFrom(pdpSel, pdpQty, b); }); });
    upd();
    var eta = $("[data-eta]");
    if (eta) {
      var d = new Date(), h = d.getHours();
      var isWk = function (x) { var w = x.getDay(); return w !== 0 && w !== 6; };
      var ship = new Date(d); if (!isWk(ship) || h >= 14) { do { ship.setDate(ship.getDate() + 1); } while (!isWk(ship)); }
      var arr = new Date(ship); do { arr.setDate(arr.getDate() + 1); } while (!isWk(arr));
      var arr2 = new Date(arr); do { arr2.setDate(arr2.getDate() + 1); } while (!isWk(arr2));
      var fmt = function (x) { return x.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }); };
      eta.textContent = fmt(arr) + " – " + fmt(arr2);
    }
    var satc = $("#satc"), main = $("[data-main-atc]");
    if (satc && main) new IntersectionObserver(function (en) {
      var on = !en[0].isIntersecting && en[0].boundingClientRect.top < 0;
      satc.classList.toggle("is-on", on); satc.setAttribute("aria-hidden", on ? "false" : "true"); $$(".btn", satc).forEach(function (b) { b.tabIndex = on ? 0 : -1; });
    }).observe(main);
    var fb = $$("[data-fbt]"), ft = $("[data-fbt-total]"), fw = $("[data-fbt-was]");
    function fsum() { var s = 0, w = 0; fb.forEach(function (c) { if (c.checked) { s += +c.dataset.price; w += +(c.dataset.was || c.dataset.price); } }); if (ft) ft.textContent = money(s); if (fw) { fw.textContent = money(w); fw.hidden = w <= s; } }
    fb.forEach(function (c) { c.addEventListener("change", fsum); }); fsum();
    var fa = $("[data-fbt-add]");
    fa && fa.addEventListener("click", function () { addMany(fb.filter(function (c) { return c.checked; }).map(function (c) { return [c.dataset.fbt, 1]; }), fa); });
  }

  /* ==================================================================
     CRO NOTES (?notes=1)
  ================================================================== */
  var NOTES_HOME = {
    1: ["Hero: one line, two doors", "One message for the whole line, then two clearly labelled CTAs that route each audience (salon vs home) to the right PDP. Rating + review count sits next to the CTAs; trust chips answer shipping, dispatch and 'is it safe on my tint?' before the first scroll. Both products appear together in 3D so visitors instantly see it's a system."],
    2: ["Memorable brand moment (from the packaging)", "The box tagline becomes a giant scroll-driven type moment with a lime highlighter, ending in an image-filled ARC. mark. It's the 'wow' V3 delivered, rebuilt in the light palette, and it reinforces the four benefits at the same time."],
    3: ["Social proof before the pitch", "Artist count, studios and three hard numbers (including the £10 salon margin) set up the rest of the page as 'what other pros already use'."],
    4: ["Audience split", "Self-selection reduces confusion on a two-audience line: each card speaks in that person's words, names the right product and gives one CTA with the starting price."],
    5: ["Mechanism story (pinned)", "Shows why aftercare matters and explains both products in one visual: in-chair sealing + at-home top-ups. Live readouts give lab credibility and justify the price."],
    6: ["Protocol: two of five steps are ARC.", "A horizontal scroll with huge numerals makes the routine feel simple and positions both products inside a workflow artists already follow, with shop links on the ARC. steps."],
    7: ["Ingredient transparency", "Spec cards with INCI, function and which product each active lives in. Placeholder formula flagged."],
    8: ["Visual proof", "Before/after drag invites interaction (micro-commitment); stats beside it are quotable. Clearly labelled illustrative until real photos arrive."],
    9: ["Comparison vs substitutes", "Positions the system against generic oils and doing nothing, and adds a row competitors can't match: retail margin for the salon."],
    10: ["Shop with anchoring", "Jar packs show strikethrough single-jar price, per-jar and per-treatment cost, savings badges and a lime 'Most popular' 4-pack (which clears free shipping). Wands get a simple 2-for deal. Guarantee and payment marks sit right under prices."],
    11: ["Salon calculator", "Reframes the jar as pence per treatment and adds the retail upside: wands sold × £10 margin. Recommends a jar pack + wholesale wands and adds the bundle in one click (big AOV lever)."],
    12: ["Retail upsell for salons (hard-cut dark section)", "The one dark section creates a pause and frames ARC. as a revenue stream: £12 → £22 = £10 margin, wholesale 6-pack and a Starter Kit flagged 'Best for salons'."],
    13: ["Trade capture", "The form captures B2B leads even from non-buyers. Submitting it flags the visitor as trade so the side cart starts cross-selling jars. Exit intent (desktop, once per session) offers 10% off a first trade order."],
    14: ["Reviews from both sides of the chair", "Filterable artist vs client reviews with a realistic distribution and photo cards. Samples flagged."],
    15: ["FAQ objection handling", "Answers the real blockers (which product is which, will it drop the set, tint safety, can my salon sell it) right before the final CTA. Sticky mobile bar keeps both products one tap away."]
  };
  var NOTES_JAR = {
    1: ["Above-the-fold buy box", "Drag-to-rotate 3D jar with an 'open lid' toggle (shows the cream), real texture photo, rating linked to reviews, benefit bullets in artist language and price per treatment."],
    2: ["Pack selector with anchoring", "Four cards with per-jar price, savings and 'Most popular' / 'Best value' flags nudge to multi-packs. CTA label updates with the live total."],
    3: ["Delivery certainty", "Free-shipping progress (includes the bag), computed delivery dates, dispatch status and guarantee reduce last-second doubt."],
    4: ["Retail cross-sell", "'Send clients home with aftercare' bundles wholesale wands with the jar and shows the margin, lifting AOV and introducing the retail product to every salon buyer."],
    5: ["Ingredient deep-dive", "Spec-sheet cards for professional buyers who check formulas."],
    6: ["In-chair protocol", "Shows exactly where the jar fits (after the set, before tint), removing the 'extra time' objection."],
    7: ["Reviews with distribution", "Rating bars and photo reviews look credible (not all 5★). Samples flagged."],
    8: ["FAQ + sticky add-to-bag", "Objection-first answers keep buyers on the page; a sticky ATC appears once the main button scrolls away."]
  };
  var NOTES_WAND = {
    1: ["Consumer-first buy box", "3D tube with 'reveal the wand' toggle plus her concept render, five benefit icons from the box, and a simple single vs 2-for choice."],
    2: ["2 for £38 anchoring", "The duo is highlighted with strikethrough and per-wand price; most clients will share or stock up."],
    3: ["Delivery certainty", "Free-shipping progress, delivery dates and guarantee in the buy box."],
    4: ["Salon door", "A clear 'Are you a salon?' block routes trade buyers to wholesale wands (with margin) without confusing consumers."],
    5: ["How to use in 4 steps", "Short, visual routine answers 'when do I start / how often' and makes daily use (and reorders) feel easy."],
    6: ["Benefits as icons", "The box's benefit language becomes scannable icon cards: what it does, in the client's words."],
    7: ["Client reviews", "Social proof from people who had the same treatment. Samples flagged."],
    8: ["FAQ + sticky add-to-bag", "Answers safety questions (tint, sensitive skin) and keeps the CTA one tap away."]
  };
  function initNotes() {
    if (!/[?&]notes=1/.test(location.search)) return;
    var N = isPDP ? (pdpLine === "jar" ? NOTES_JAR : NOTES_WAND) : NOTES_HOME;
    var panel = doc.createElement("aside"); panel.className = "npanel"; panel.setAttribute("aria-label", "CRO notes");
    var items = "";
    $$("[data-note]").forEach(function (el) {
      var n = el.dataset.note, d = N[n]; if (!d) return;
      if (getComputedStyle(el).position === "static") el.style.position = "relative";
      var pin = doc.createElement("button"); pin.type = "button"; pin.className = "npin"; pin.textContent = n; pin.setAttribute("aria-label", "CRO note " + n);
      var host = $(".mega__pin, .micro__pin, .proto__pin", el) || el;
      host.appendChild(pin);
      pin.addEventListener("click", function () { panel.classList.remove("is-min"); var li = $('[data-n="' + n + '"]', panel); $$("li", panel).forEach(function (x) { x.classList.remove("is-hl"); }); li.classList.add("is-hl"); li.scrollIntoView({ block: "nearest" }); });
      items += '<li data-n="' + n + '"><b><span>' + n + "</span>" + d[0] + "</b>" + d[1] + "</li>";
    });
    panel.innerHTML = '<div class="npanel__h"><b>CRO notes · ' + Object.keys(N).length + '</b><button type="button" data-nmin>Hide</button></div><ol>' + items + "</ol>";
    body.appendChild(panel);
    if (innerWidth < 760) { panel.classList.add("is-min"); $("[data-nmin]", panel).textContent = "Show"; }
    $("[data-nmin]", panel).addEventListener("click", function () { var m = panel.classList.toggle("is-min"); this.textContent = m ? "Show" : "Hide"; });
    $$("li", panel).forEach(function (li) { li.addEventListener("click", function () { var t = $('[data-note="' + li.dataset.n + '"]'); if (t) { if (lenis) lenis.scrollTo(t, { offset: -60 }); else t.scrollIntoView({ behavior: "smooth" }); } }); });
  }

  /* ==================================================================
     MOTION (GSAP)
  ================================================================== */
  function countUp(el) {
    var to = +el.dataset.count, o = { v: 0 };
    if (!G || reduce) { el.textContent = to.toLocaleString("en-GB"); return; }
    gsap.to(o, { v: to, duration: 1.8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%" }, onUpdate: function () { el.textContent = Math.round(o.v).toLocaleString("en-GB"); } });
  }
  function initMotion() {
    $$("[data-count]").forEach(countUp);
    var bio = "IntersectionObserver" in window ? new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); bio.unobserve(e.target); } }); }, { threshold: .3 }) : null;
    $$("[data-bars], .hl:not(.hl--static)").forEach(function (b) { if (b.closest(".hero") && loader && !reduce && G) return; bio ? bio.observe(b) : b.classList.add("is-in"); });
    $$(".hl--static").forEach(function (b) { b.classList.add("is-in"); });

    if (!G) { if (micro) micro.set(.95); root.classList.add("no-gsap"); return; }
    if (reduce) {
      if (micro) ScrollTrigger.create({ trigger: ".micro", start: "top top", end: "+=200%", pin: ".micro__pin", onUpdate: function (s) { micro.set(s.progress); } });
      root.classList.add("no-gsap");
      return;
    }
    $$("[data-lines]").forEach(function (el) {
      gsap.from($$(".line-in", el), { yPercent: 110, rotate: 2, duration: 1.2, ease: "expo.out", stagger: .1, scrollTrigger: { trigger: el, start: "top 88%" } });
    });
    var ws = $$(".why__state .wd");
    if (ws.length) ScrollTrigger.create({ trigger: ".why__state", start: "top 80%", end: "bottom 45%", scrub: true, onUpdate: function (s) { var n = s.progress * ws.length; ws.forEach(function (w, i) { w.style.opacity = clamp(.16 + (n - i) * .84, .16, 1); }); } });
    var rv = ".pas__c, .logos li, .stats li, .aud, .ba__stats li, .pack, .assure, .rev, .trade__perks li, .trade__form, .acc details, .calc__panel, .cmp__wrap, .revs__sum, .tpack, .margin, .spec, .pproto li, .fbt__box, .benefit, .howto-step, .salonbox, .texture__specs > div, .stock__vis";
    if ($(rv)) { gsap.set(rv, { opacity: 0 }); ScrollTrigger.batch(rv, { start: "top 92%", once: true, onEnter: function (b) { gsap.fromTo(b, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: .08, overwrite: true }); } }); }
    $$(".clipr").forEach(function (f) {
      gsap.fromTo(f, { clipPath: "inset(100% 0% 0% 0% round 18px)" }, { clipPath: "inset(0% 0% 0% 0% round 18px)", duration: 1.5, ease: "expo.inOut", scrollTrigger: { trigger: f, start: "top 88%" } });
      var img = $("img.plx", f); if (img) gsap.fromTo(img, { yPercent: -10 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: f, start: "top bottom", end: "bottom top", scrub: true } });
    });
    $$(".baw").forEach(function (b) { gsap.fromTo(b, { clipPath: "inset(10% 10% 10% 10% round 30px)" }, { clipPath: "inset(0% 0% 0% 0% round 18px)", ease: "none", scrollTrigger: { trigger: b, start: "top 95%", end: "top 40%", scrub: true } }); });
    if ($(".stock__concept")) gsap.fromTo(".stock__concept", { rotate: 6, y: 40 }, { rotate: -3, y: -20, ease: "none", scrollTrigger: { trigger: ".stock", start: "top bottom", end: "bottom top", scrub: true } });

    // hero scroll -> 3D (cap lifts to reveal wand)
    if ($(".hero")) {
      ScrollTrigger.create({ trigger: ".hero", start: "top top", end: "bottom top", scrub: true, onUpdate: function (s) { sceneState.heroP = s.progress; } });
      gsap.to(".hero__copy", { y: -80, opacity: .15, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".hero__ghost", { yPercent: 30, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".callout", { opacity: 0, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "40% top", scrub: true } });
    }
    // MEGA type moment
    if ($(".mega")) {
      var mob = innerWidth < 760;
      var tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ".mega", start: "top top", end: mob ? "+=200%" : "+=260%", pin: ".mega__pin", scrub: .8, anticipatePin: 1, invalidateOnRefresh: true } });
      $$(".mega__w").forEach(function (w, i) {
        var dir = i % 2 ? 1 : -1;
        tl.fromTo(w, { xPercent: -50 - dir * 7, x: 0 }, { xPercent: -50 + dir * 7, x: 0, duration: 1 }, 0);
      });
      $$(".mega__hl").forEach(function (h, i) { tl.fromTo(h, { scaleX: 0 }, { scaleX: 1, duration: .14, ease: "power2.out" }, .08 + i * .18); });
      tl.to(".mega__lines", { opacity: 0, scale: .92, duration: .2 }, .9)
        .to(".mega__k", { opacity: 0, duration: .1 }, .9)
        .fromTo(".mega__mask", { opacity: 0, scale: 3.4 }, { opacity: 1, scale: 1, duration: .4, ease: "power2.out" }, .9)
        .fromTo(".mega__cap", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .14 }, 1.18)
        .to({}, { duration: .1 });
    }
    // microscope pin
    if (micro) {
      var target = 0, mc = 0;
      ScrollTrigger.create({ trigger: ".micro", start: "top top", end: "+=240%", pin: ".micro__pin", pinSpacing: true, anticipatePin: 1, onUpdate: function (s) { target = s.progress; } });
      gsap.ticker.add(function () { mc += (target - mc) * .12; if (Math.abs(target - mc) < .0004) mc = target; micro.set(mc); });
      gsap.from(".lens", { scale: .7, opacity: 0, rotate: -30, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".micro", start: "top 70%" } });
    }
    // horizontal protocol
    var track = $(".proto__track");
    if (track) {
      var dist = function () { return Math.max(0, track.scrollWidth - innerWidth); };
      var pb = $(".proto__prog b");
      gsap.to(track, { x: function () { return -dist(); }, ease: "none", scrollTrigger: { trigger: ".proto", start: "top top", end: function () { return "+=" + dist(); }, pin: ".proto__pin", scrub: .6, anticipatePin: 1, invalidateOnRefresh: true, onUpdate: function (s) { if (pb) pb.style.transform = "scaleX(" + s.progress + ")"; } } });
      $$(".pc__n", track).forEach(function (n) { gsap.fromTo(n, { yPercent: 18 }, { yPercent: -8, ease: "none", scrollTrigger: { trigger: ".proto", start: "top top", end: function () { return "+=" + dist(); }, scrub: true } }); });
    }
    if (isPDP) {
      gsap.from(".gal__main", { clipPath: "inset(8% 8% 8% 8% round 40px)", opacity: 0, duration: 1.4, ease: "expo.out" });
      gsap.from(".buy > *", { y: 30, opacity: 0, stagger: .05, duration: 1, ease: "expo.out", delay: .15 });
    }
  }
  function heroIntro() {
    if (!G || reduce || !isHome) return;
    var tl = gsap.timeline();
    tl.from(".hero__title .w", { yPercent: 115, rotate: 4, duration: 1.3, ease: "expo.out", stagger: .06 })
      .add(function () { var h = $(".hero__title .hl"); if (h) h.classList.add("is-in"); }, .7)
      .from(".eyebrow, .hero__sub, .hero__rate, .hero__cta, .chips", { y: 30, opacity: 0, duration: 1, ease: "expo.out", stagger: .08 }, .25)
      .from(".hero__stage", { scale: .86, opacity: 0, duration: 1.6, ease: "expo.out" }, .1)
      .from(".callout", { opacity: 0, x: function (i) { return i % 2 ? 30 : -30; }, duration: 1, ease: "expo.out", stagger: .1 }, .7)
      .from(".hdr__in > *", { y: -20, opacity: 0, duration: .8, ease: "expo.out", stagger: .06 }, .2);
  }

  /* ==================================================================
     LOADER + BOOT
  ================================================================== */
  function boot() {
    initMicro(); initBA(); initRevFilter(); initCalc(); initTrade(); initExit(); initMbar(); initPDP(); initNotes(); initMotion();
    if (G) { if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { ScrollTrigger.refresh(); }); window.addEventListener("load", function () { ScrollTrigger.refresh(); }); }
  }
  var loader = $("#loader");
  if (loader && !reduce) {
    var bar = $(".loader__bar span"), words = $$(".loader__words span"), t0 = performance.now(), DUR = 1300;
    if (lenis) lenis.stop();
    boot();
    (function tick() {
      var k = clamp((performance.now() - t0) / DUR, 0, 1), e = 1 - Math.pow(1 - k, 3);
      bar.style.width = (e * 100) + "%";
      words.forEach(function (w, i) { w.classList.toggle("is-on", e > i / 4); });
      if (k < 1) requestAnimationFrame(tick);
      else setTimeout(function () {
        loader.classList.add("is-done"); heroIntro(); if (lenis) lenis.start();
        setTimeout(function () { loader.classList.add("is-gone"); }, 1000);
      }, 120);
    })();
  } else {
    if (loader) loader.classList.add("is-gone");
    boot();
    var hh = $(".hero__title .hl"); if (hh) hh.classList.add("is-in");
  }
})();
