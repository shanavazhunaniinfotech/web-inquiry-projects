/* ARC. Brow Science — V1 "Clinical Lab" — shared JS (homepage + PDP) */
(function () {
  "use strict";
  /* SVG ART (fallback bottle + pack imagery) */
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
      '<text x="100" y="270" text-anchor="middle" font-family="Inter Tight, sans-serif" font-weight="800" font-size="29" fill="#0f1a24" letter-spacing="-1">ARC<tspan fill="#b87333">.</tspan></text>' +
      '<text x="100" y="284" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.4" fill="#5b6774" letter-spacing="2.2">BROW SCIENCE</text>' +
      '<rect x="78" y="294" width="44" height="1" fill="#b87333"/>' +
      '<text x="100" y="310" text-anchor="middle" font-family="Inter Tight, sans-serif" font-weight="800" font-size="7.6" fill="#0f1a24" letter-spacing=".6">LAMINATION</text>' +
      '<text x="100" y="320" text-anchor="middle" font-family="Inter Tight, sans-serif" font-weight="800" font-size="7.6" fill="#0f1a24" letter-spacing=".6">RECOVERY SERUM</text>' +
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
      '<text x="66" y="246" font-family="Inter Tight, sans-serif" font-weight="800" font-size="12" fill="#0f1a24">ARC<tspan fill="#b87333">.</tspan></text>' +
      '<text x="134" y="246" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="5" fill="#9a5d27">F-01</text>' +
      '<text x="66" y="262" font-family="JetBrains Mono, monospace" font-size="5" fill="#0f1a24" letter-spacing=".6">DIRECTIONS</text>' +
      '<text x="66" y="271" font-family="Inter Tight, sans-serif" font-size="4.8" fill="#5b6774">Apply 1 drop post-setting lotion.</text>' +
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

  function cardsSVG() {
    var u = uid("cd");
    return '<svg viewBox="0 0 120 120" role="img" aria-label="Client aftercare cards (concept)"><defs><linearGradient id="' + u + '" x1="0" x2="1"><stop offset="0" stop-color="#16232f"/><stop offset="1" stop-color="#0c151d"/></linearGradient></defs>' +
      '<rect x="22" y="30" width="76" height="52" rx="4" fill="#e4e8ec" transform="rotate(-10 60 56)"/>' +
      '<rect x="22" y="34" width="76" height="52" rx="4" fill="#fff" stroke="#0f1a24" stroke-opacity=".15" transform="rotate(-4 60 60)"/>' +
      '<rect x="22" y="40" width="76" height="52" rx="4" fill="url(#' + u + ')"/>' +
      '<text x="32" y="60" font-family="Inter Tight, sans-serif" font-weight="800" font-size="12" fill="#fff">ARC<tspan fill="#d39561">.</tspan></text>' +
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


  function cardsArt() { return cardsSVG(); }
  function spoolieArt() { return spoolieSVG(); }
  var ART = {
    bottle: function () { return bottleSVG(); },
    pack1: function () { return packSVG(1); }, pack2: function () { return packSVG(2); },
    pack3: function () { return packSVG(3); }, pack6: function () { return packSVG(6); },
    cards: cardsArt, spoolie: spoolieArt
  };
  function renderArt(root) {
    (root || document).querySelectorAll("[data-art]").forEach(function (el) {
      if (el.dataset.drawn) return;
      var f = ART[el.dataset.art]; if (f) { el.innerHTML = f(); el.dataset.drawn = "1"; }
    });
  }

  /* ------------------------------------------------------------------
     ENV
  ------------------------------------------------------------------ */
  var doc = document, root = doc.documentElement, body = doc.body;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var G = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  var isHome = body.classList.contains("page-home");
  var isPDP = body.classList.contains("page-pdp");
  root.classList.add("js");
  if (G) gsap.registerPlugin(ScrollTrigger);
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var smooth = function (a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

  renderArt();

  /* ------------------------------------------------------------------
     CATALOG + CART
  ------------------------------------------------------------------ */
  var UNIT = 29, FREE_SHIP = 75, KEY = "arc_v1_cart_r2";
  var P_NAME = "Lamination Recovery Serum";
  var CATALOG = {
    single: { name: P_NAME, variant: "Single · 1 × 10 ml", short: "Single", price: 29, units: 1, art: "pack1", order: 1 },
    duo: { name: P_NAME, variant: "Duo · 2 × 10 ml", short: "Duo", price: 54, units: 2, art: "pack2", order: 2 },
    artist: { name: P_NAME, variant: "Artist Pack · 3 × 10 ml", short: "Artist Pack", price: 78, units: 3, art: "pack3", order: 3 },
    salon: { name: P_NAME, variant: "Salon Pack · 6 × 10 ml", short: "Salon Pack", price: 144, units: 6, art: "pack6", order: 4 },
    cards: { name: "Client aftercare cards", variant: "Pack of 50", price: 6, art: "cards", concept: true, order: 5 },
    spoolie: { name: "Pro spoolie set", variant: "25 disposable spoolies", price: 8, art: "spoolie", concept: true, order: 6 }
  };
  function money(n) { return "£" + (n % 1 ? n.toFixed(2) : String(n)); }
  function compareAt(id) { var p = CATALOG[id]; return p.units ? p.units * UNIT : p.price; }
  function load() {
    try { var raw = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(raw) ? raw.filter(function (l) { return CATALOG[l.id] && l.qty > 0; }) : []; }
    catch (e) { return []; }
  }
  var cart = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} }
  function find(id) { for (var i = 0; i < cart.length; i++) if (cart[i].id === id) return cart[i]; return null; }
  function add(id, qty) {
    var l = find(id); qty = qty || 1;
    if (l) l.qty = Math.min(99, l.qty + qty); else cart.push({ id: id, qty: qty });
    cart.sort(function (a, b) { return CATALOG[a.id].order - CATALOG[b.id].order; });
    commit(true);
  }
  function setQty(id, q) {
    var l = find(id); if (!l) return;
    if (q <= 0) cart = cart.filter(function (x) { return x.id !== id; }); else l.qty = Math.min(99, q);
    commit(false);
  }
  function totals() {
    var sub = 0, cmp = 0, count = 0, bottles = 0;
    cart.forEach(function (l) { var p = CATALOG[l.id]; sub += p.price * l.qty; cmp += compareAt(l.id) * l.qty; count += l.qty; if (p.units) bottles += p.units * l.qty; });
    return { sub: sub, cmp: cmp, save: cmp - sub, count: count, bottles: bottles };
  }
  function commit(bump) { save(); renderCart(); updateBadges(bump); syncShip(); }

  var els = {};
  function buildCart() {
    var ov = doc.createElement("div"); ov.className = "cart-ov"; ov.setAttribute("data-close-cart", "");
    var c = doc.createElement("aside");
    c.className = "cart"; c.id = "cart"; c.setAttribute("role", "dialog"); c.setAttribute("aria-modal", "true"); c.setAttribute("aria-labelledby", "cartT"); c.setAttribute("aria-hidden", "true");
    c.innerHTML =
      '<div class="cart__hd"><h2 id="cartT">Your bag <span class="mono" data-cart-items></span></h2><button class="cart__x" type="button" data-close-cart aria-label="Close bag">×</button></div>' +
      '<div class="cart__ship"><p data-cart-ship></p><div class="sbar"><i data-cart-bar></i></div><div class="sbar__m mono"><span>£0</span><span>Free UK shipping · £75</span></div></div>' +
      '<div class="cart__body" data-cart-body></div>' +
      '<div class="cart__ft" data-cart-ft></div>';
    body.appendChild(ov); body.appendChild(c);
    var t = doc.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.setAttribute("aria-live", "polite");
    body.appendChild(t);
    els = { ov: ov, cart: c, body: $("[data-cart-body]", c), ft: $("[data-cart-ft]", c), ship: $("[data-cart-ship]", c), bar: $("[data-cart-bar]", c), items: $("[data-cart-items]", c), toast: t };
  }
  function lineHTML(l) {
    var p = CATALOG[l.id], cmp = compareAt(l.id) * l.qty, tot = p.price * l.qty;
    return '<div class="line" data-line="' + l.id + '">' +
      '<div class="line__art">' + ART[p.art]() + '</div>' +
      '<div class="line__n"><b>' + (p.units ? "ARC. " : "") + p.name + '</b><span>' + p.variant + '</span>' + (p.concept ? '<em class="ph">concept</em>' : '') +
      '<div class="line__q"><button type="button" data-dec="' + l.id + '" aria-label="Decrease">−</button><output>' + l.qty + '</output><button type="button" data-inc="' + l.id + '" aria-label="Increase">+</button></div></div>' +
      '<div class="line__r"><b>' + money(tot) + '</b>' + (cmp > tot ? '<s>' + money(cmp) + '</s>' : '') + '<button type="button" class="line__rm" data-rm="' + l.id + '">Remove</button></div></div>';
  }
  function upgradeHTML() {
    var T = totals(), b = T.bottles;
    if (!b) return "";
    var packLines = cart.filter(function (l) { return CATALOG[l.id].units; });
    var packSpend = packLines.reduce(function (s, l) { return s + CATALOG[l.id].price * l.qty; }, 0);
    var onlyOne = packLines.length === 1 && packLines[0].qty === 1;
    var target = null;
    if (b <= 3 && !(onlyOne && packLines[0].id === "artist")) target = "artist";
    else if (b <= 6 && !(onlyOne && packLines[0].id === "salon")) target = "salon";
    if (!target) return "";
    var tp = CATALOG[target], diff = tp.price - packSpend, saveVs = tp.units * UNIT - tp.price;
    var label = diff <= 0 ? "Switch · save " + money(-diff) : "Upgrade +" + money(diff);
    return '<div class="upg"><div class="upg__art">' + ART[tp.art]() + '</div><div class="upg__t"><span class="mono">' + (diff <= 0 ? "Same bottles · pay less" : "Best per-bottle price") + '</span><b>Upgrade to ' + tp.short + ' — save ' + money(saveVs) + '</b><span>' + tp.units + ' bottles · ' + money(tp.price / tp.units) + ' each' + (tp.price >= FREE_SHIP ? ' · free shipping' : '') + '</span></div><button type="button" data-upgrade="' + target + '">' + label + '</button></div>';
  }
  function upsellHTML() {
    var list = ["salon", "cards", "spoolie"].filter(function (id) { return !find(id); });
    if (!list.length) return "";
    var subs = { salon: "6 × 10 ml · £24/bottle", cards: "50 cards · £6", spoolie: "25 pcs · £8" };
    return '<div class="ups"><div class="ups__h"><span class="mono">Artists also add</span><div class="ups__nav"><button type="button" data-ups="-1" aria-label="Previous">←</button><button type="button" data-ups="1" aria-label="Next">→</button></div></div><div class="ups__track">' +
      list.map(function (id) {
        var p = CATALOG[id];
        return '<div class="upc"><div class="upc__art">' + ART[p.art]() + '</div><div class="upc__t"><b>' + (id === "salon" ? "Salon Pack" : p.name) + '</b><span>' + subs[id] + '</span>' + (p.concept ? '<em class="ph">concept</em>' : '') + '</div><button type="button" data-add="' + id + '" data-nofly aria-label="Add ' + p.name + '">+</button></div>';
      }).join("") + '</div></div>';
  }
  var noteOpen = false, noteText = "";
  function renderCart() {
    if (!els.cart) return;
    var T = totals();
    els.items.textContent = T.count ? "(" + T.count + ")" : "";
    var left = FREE_SHIP - T.sub;
    els.ship.innerHTML = T.sub === 0 ? "Free UK shipping on orders over <b>£75</b>" : left > 0 ? "You're <b>" + money(left) + "</b> away from free UK shipping" : "<b>You've unlocked free UK shipping.</b> Nice.";
    els.bar.style.width = Math.min(100, T.sub / FREE_SHIP * 100) + "%";
    if (!cart.length) {
      els.body.innerHTML = '<div class="cart__empty"><div class="ea">' + bottleSVG() + '</div><h3>Your bag is empty</h3><p>Your next lamination deserves a recovery step.</p><button class="btn btn--cu" type="button" data-add="artist" data-nofly><span class="btn__t">Add Artist Pack — £78</span></button><a class="ulink" href="' + (isPDP ? "index.html" : "product/index.html") + '">Or view the serum</a></div>' + upsellHTML();
      els.ft.innerHTML = "";
      els.ft.style.display = "none";
      return;
    }
    els.ft.style.display = "";
    els.body.innerHTML = cart.map(lineHTML).join("") + upgradeHTML() + upsellHTML() +
      '<div class="note' + (noteOpen ? " is-open" : "") + '"><button type="button" class="note__tg" data-note-tg>' + (noteOpen ? "Hide order note" : "+ Add an order note") + '</button><textarea aria-label="Order note" placeholder="Delivery instructions, salon opening hours…" data-note-txt>' + noteText + '</textarea></div>';
    els.ft.innerHTML =
      '<div class="cart__row"><span>Subtotal</span><span>' + money(T.cmp) + '</span></div>' +
      (T.save > 0 ? '<div class="cart__row cart__row--save"><span>Pack savings</span><span>−' + money(T.save) + '</span></div>' : '') +
      '<div class="cart__row"><span>Shipping</span><span>' + (T.sub >= FREE_SHIP ? "Free" : "£3.95 · free over £75") + '</span></div>' +
      '<div class="cart__row cart__row--tot"><span>Total</span><span>' + money(T.sub + (T.sub >= FREE_SHIP ? 0 : 3.95)) + '</span></div>' +
      '<button class="btn btn--cu btn--full" type="button" data-checkout><span class="btn__t">Secure checkout · ' + money(T.sub) + '</span><span class="btn__i" aria-hidden="true">→</span></button>' +
      '<div class="cart__trust mono"><span>🔒 SSL secure</span><span>Dispatched in 24h</span><span>Love-it guarantee</span></div>' +
      '<ul class="pay"><li>VISA</li><li class="mc"><i></i><i></i></li><li>AMEX</li><li>Apple Pay</li><li>PayPal</li><li>Klarna.</li></ul>';
  }
  function updateBadges(bump) {
    var T = totals();
    $$("[data-cart-count]").forEach(function (b) {
      b.textContent = T.count;
      if (bump) { b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); }
    });
  }
  var lastFocus = null;
  function openCart() {
    if (!els.cart) return;
    lastFocus = doc.activeElement;
    els.cart.classList.add("is-open"); els.ov.classList.add("is-open");
    els.cart.setAttribute("aria-hidden", "false");
    body.classList.add("no-scroll"); if (lenis) lenis.stop();
    $$("[data-open-cart]").forEach(function (b) { b.setAttribute("aria-expanded", "true"); });
    if (G && !reduce) gsap.fromTo($$(".line, .upg, .ups, .cart__empty", els.body), { x: 40, opacity: 0 }, { x: 0, opacity: 1, stagger: .06, duration: .7, delay: .2, ease: "expo.out" });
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
  function fly(from, done) {
    var btn = $(".cartbtn");
    if (!from || !btn || reduce || !G) { done(); return; }
    var a = from.getBoundingClientRect(), b = btn.getBoundingClientRect();
    var f = doc.createElement("div"); f.className = "flyer"; f.innerHTML = bottleSVG();
    body.appendChild(f);
    var sx = a.left + a.width / 2 - 22, sy = a.top + a.height / 2 - 32, ex = b.left + b.width / 2 - 22, ey = b.top + b.height / 2 - 32;
    gsap.set(f, { x: sx, y: sy, scale: .6, rotation: -20 });
    var tl = gsap.timeline({ onComplete: function () { f.remove(); done(); } });
    tl.to(f, { x: ex, duration: .75, ease: "power2.inOut" }, 0)
      .to(f, { y: Math.min(sy, ey) - 120, duration: .35, ease: "power2.out" }, 0)
      .to(f, { y: ey, duration: .4, ease: "power2.in" }, .35)
      .to(f, { scale: .3, rotation: 20, duration: .75 }, 0)
      .to(f, { opacity: 0, duration: .15 }, .65);
  }
  function addFrom(id, qty, src, silent) {
    if (!CATALOG[id]) return;
    var go = function () { add(id, qty); if (!isOpen() && !silent) openCart(); };
    if (src && !src.hasAttribute("data-nofly") && !isOpen()) fly(src, go); else { go(); }
  }

  buildCart(); renderCart(); updateBadges(false);

  doc.addEventListener("click", function (e) {
    var t = e.target.closest("button, a, [data-close-cart]");
    if (!t) return;
    if (t.hasAttribute("data-open-cart")) { e.preventDefault(); openCart(); return; }
    if (t.hasAttribute("data-close-cart")) { closeCart(); return; }
    if (t.dataset.add) { e.preventDefault(); addFrom(t.dataset.add, 1, t); if (t.closest(".cart")) toast(CATALOG[t.dataset.add].name + " added"); return; }
    if (t.dataset.inc) { var l = find(t.dataset.inc); setQty(t.dataset.inc, l.qty + 1); updateBadges(true); return; }
    if (t.dataset.dec) { var l2 = find(t.dataset.dec); if (l2.qty <= 1) { removeLine(t.dataset.dec, t); } else setQty(t.dataset.dec, l2.qty - 1); return; }
    if (t.dataset.rm) { removeLine(t.dataset.rm, t); return; }
    if (t.hasAttribute("data-undo")) { if (undoFn) undoFn(); els.toast.classList.remove("is-shown"); return; }
    if (t.dataset.upgrade) {
      var target = t.dataset.upgrade;
      cart = cart.filter(function (x) { return !CATALOG[x.id].units; });
      cart.unshift({ id: target, qty: 1 });
      commit(true); toast("Upgraded to " + CATALOG[target].short);
      return;
    }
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
      toast(CATALOG[id].short ? CATALOG[id].short + " removed" : CATALOG[id].name + " removed", function () { cart.splice(Math.min(idx, cart.length), 0, removed); commit(true); });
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

  /* ------------------------------------------------------------------
     SMOOTH SCROLL + HEADER + MENU
  ------------------------------------------------------------------ */
  var lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    if (G) { lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add(function (t) { lenis.raf(t * 1000); }); gsap.ticker.lagSmoothing(0); }
    else { var raf = function (t) { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  }
  var hdr = $("#hdr"), burger = $(".burger"), nav = $("#nav");
  function closeMenu() { if (!nav) return; nav.classList.remove("is-open"); burger && burger.setAttribute("aria-expanded", "false"); }
  burger && burger.addEventListener("click", function () { var o = nav.classList.toggle("is-open"); burger.setAttribute("aria-expanded", o ? "true" : "false"); });
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href"); if (id.length < 2) return;
      var el = $(id); if (!el) return;
      e.preventDefault(); closeMenu();
      if (lenis) lenis.scrollTo(el, { offset: -40, duration: 1.5 }); else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    });
  });
  var lastY = 0, darkSecs = $$(".micro, .trade, .final, .foot");
  function onScroll() {
    var y = window.scrollY;
    if (hdr) {
      hdr.classList.toggle("is-solid", y > 40);
      var hb = hdr.offsetHeight * .5, dark = false;
      for (var i = 0; i < darkSecs.length; i++) { var r = darkSecs[i].getBoundingClientRect(); if (r.top <= hb && r.bottom >= hb) { dark = true; break; } }
      hdr.classList.toggle("is-dark", dark);
    }
    lastY = y;
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ------------------------------------------------------------------
     BUTTON ROLL + MAGNETIC + CURSOR
  ------------------------------------------------------------------ */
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
      var l = e.target.closest("[data-cursor]"), h = e.target.closest("a, button, label, summary, [role=slider], .spec");
      cur.classList.toggle("is-label", !!l); cur.classList.toggle("is-hover", !l && !!h);
      cur.classList.toggle("is-inv", !!e.target.closest(".micro, .trade, .final, .foot, .marquee"));
      if (l) lab.textContent = l.dataset.cursor;
    });
    $$(".magnetic").forEach(function (m) {
      m.addEventListener("mousemove", function (e) {
        var r = m.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        m.style.transform = "translate(" + x * .22 + "px," + y * .3 + "px)";
      });
      m.addEventListener("mouseleave", function () { m.style.transition = "transform .6s cubic-bezier(.22,1,.36,1)"; m.style.transform = ""; setTimeout(function () { m.style.transition = ""; }, 600); });
    });
  }

  /* ------------------------------------------------------------------
     SPLITTING
  ------------------------------------------------------------------ */
  $$("[data-chars]").forEach(function (el) {
    el.innerHTML = el.textContent.split("").map(function (c) { return '<span class="ch">' + (c === " " ? "&nbsp;" : c) + "</span>"; }).join("");
  });
  $$("[data-lines]").forEach(function (el) {
    el.innerHTML = el.innerHTML.split(/<br\s*\/?>/i).map(function (p) { return '<span class="line-mask"><span class="line-in">' + p.trim() + "</span></span>"; }).join("");
  });
  $$("[data-words]").forEach(function (el) {
    el.innerHTML = el.textContent.trim().split(/\s+/).map(function (w) { return '<span class="wd">' + w + "</span>"; }).join(" ");
  });

  /* ------------------------------------------------------------------
     3D BOTTLE (three.js)
  ------------------------------------------------------------------ */
  function hasGL() {
    try { var c = doc.createElement("canvas"); return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl"))); } catch (e) { return false; }
  }
  function labelCanvas() {
    var W = 2048, H = 860, c = doc.createElement("canvas"); c.width = W; c.height = H;
    var x = c.getContext("2d");
    x.fillStyle = "#FBFBFA"; x.fillRect(0, 0, W, H);
    // subtle paper grid
    x.strokeStyle = "rgba(11,22,34,.05)"; x.lineWidth = 2;
    for (var i = 0; i < W; i += 40) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke(); }
    for (var j = 0; j < H; j += 40) { x.beginPath(); x.moveTo(0, j); x.lineTo(W, j); x.stroke(); }
    x.fillStyle = "#0B1622"; x.fillRect(0, 0, W, 34); x.fillRect(0, H - 20, W, 20);
    var cx = W / 2;
    x.textAlign = "center"; x.textBaseline = "alphabetic";
    x.fillStyle = "#0B1622"; x.font = "800 250px 'Inter Tight', sans-serif";
    var arcW = x.measureText("ARC").width;
    x.fillText("ARC", cx - 30, 330);
    var g = x.createLinearGradient(cx + arcW / 2 - 40, 0, cx + arcW / 2 + 60, 0);
    g.addColorStop(0, "#8a4f20"); g.addColorStop(.5, "#E8B48A"); g.addColorStop(1, "#B87333");
    x.fillStyle = g; x.fillText(".", cx + arcW / 2 + 12, 330);
    x.fillStyle = "#3A4754"; x.font = "300 76px 'Inter Tight', sans-serif"; x.fillText("Brow Science", cx, 430);
    x.fillStyle = "#B87333"; x.fillRect(cx - 120, 478, 240, 4);
    x.fillStyle = "#0B1622"; x.font = "700 64px 'Inter Tight', sans-serif"; x.fillText("Lamination Recovery Serum", cx, 580);
    x.fillStyle = "#66727F"; x.font = "500 38px 'JetBrains Mono', monospace"; x.fillText("10 ml ℮  ·  FORMULA 01  ·  pH 5.5", cx, 650);
    x.strokeStyle = "#B87333"; x.lineWidth = 3; var pw = 560, ph = 66;
    x.beginPath(); if (x.roundRect) x.roundRect(cx - pw / 2, 700, pw, ph, 33); else x.rect(cx - pw / 2, 700, pw, ph); x.stroke();
    x.fillStyle = "#9A5D27"; x.font = "500 32px 'JetBrains Mono', monospace"; x.fillText("PROFESSIONAL USE ONLY", cx, 745);
    // side data
    x.textAlign = "left"; x.fillStyle = "#8C97A3"; x.font = "500 26px 'JetBrains Mono', monospace";
    ["LOT 0001", "EXP 12/28", "F-01"].forEach(function (t, k) { x.fillText(t, 70, 120 + k * 40); });
    x.textAlign = "right"; ["MADE IN UK", "VEGAN", "40+ TREATMENTS"].forEach(function (t, k) { x.fillText(t, W - 70, 120 + k * 40); });
    // barcode
    var bx = W - 330; for (var b = 0; b < 46; b++) { var w = (b * 7 % 5) + 2; if (b % 3 !== 1) { x.fillStyle = "#0B1622"; x.fillRect(bx, 640, w, 110); } bx += w + 3; }
    return c;
  }
  function shadowCanvas() {
    var c = doc.createElement("canvas"); c.width = c.height = 256; var x = c.getContext("2d");
    var g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, "rgba(11,22,34,.55)"); g.addColorStop(.45, "rgba(11,22,34,.18)"); g.addColorStop(1, "rgba(11,22,34,0)");
    x.fillStyle = g; x.fillRect(0, 0, 256, 256); return c;
  }
  var bottleState = { heroScroll: 0, mx: 0, my: 0 };
  function initBottle(host) {
    if (!host || !hasGL()) return;
    var mode = host.dataset.bottle3d;
    var fontsReady = doc.fonts && doc.fonts.load ? Promise.all([doc.fonts.load("800 100px 'Inter Tight'"), doc.fonts.load("300 100px 'Inter Tight'"), doc.fonts.load("700 100px 'Inter Tight'"), doc.fonts.load("500 30px 'JetBrains Mono'")]).catch(function () {}) : Promise.resolve();
    Promise.all([import("three"), import("three/addons/environments/RoomEnvironment.js"), fontsReady]).then(function (mods) {
      var THREE = mods[0], RoomEnvironment = mods[1].RoomEnvironment;
      var renderer;
      try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" }); } catch (e) { return; }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
      renderer.setClearColor(0x000000, 0);
      host.appendChild(renderer.domElement);
      renderer.domElement.setAttribute("aria-label", "Interactive 3D model of the ARC. serum bottle");
      renderer.domElement.setAttribute("role", "img");
      var scene = new THREE.Scene();
      var pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      var camera = new THREE.PerspectiveCamera(26, 1, .1, 100);
      camera.position.set(0, .35, mode === "pdp" ? 9.2 : 8.2); camera.lookAt(0, 0, 0);
      var key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(3, 4, 5); scene.add(key);
      var rim = new THREE.PointLight(0xE8B48A, 14, 12); rim.position.set(-2.5, 1.5, -2.5); scene.add(rim);
      scene.add(new THREE.AmbientLight(0xffffff, .25));

      var outer = new THREE.Group(); scene.add(outer);
      var grp = new THREE.Group(); outer.add(grp);
      var V = function (x, y) { return new THREE.Vector2(x, y); };
      // glass body
      var bodyPts = [V(0, -1.2), V(.5, -1.2), V(.6, -1.175), V(.645, -1.11), V(.655, -1.0), V(.655, .3), V(.64, .42), V(.58, .52), V(.45, .6), V(.32, .66), V(.28, .72), V(.28, .84)];
      var glass = new THREE.MeshPhysicalMaterial({ color: 0xF2F6FA, metalness: 0, roughness: .34, transmission: 1, thickness: 1.1, ior: 1.5, clearcoat: 1, clearcoatRoughness: .3, attenuationColor: new THREE.Color(0xDDE5EC), attenuationDistance: 3, envMapIntensity: 1.25, specularIntensity: 1 });
      var bodyM = new THREE.Mesh(new THREE.LatheGeometry(bodyPts, 96), glass); grp.add(bodyM);
      // liquid
      var liqPts = [V(0, -1.13), V(.52, -1.13), V(.585, -1.09), V(.6, -1.0), V(.6, .02), V(0, .02)];
      var liq = new THREE.Mesh(new THREE.LatheGeometry(liqPts, 64), new THREE.MeshPhysicalMaterial({ color: 0xE2A774, roughness: .18, metalness: 0, clearcoat: 1, emissive: 0x5a2c0c, emissiveIntensity: .18, sheen: .5, sheenColor: new THREE.Color(0xffd6b0) }));
      grp.add(liq);
      // pipette
      var pip = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, 1.78, 24), new THREE.MeshPhysicalMaterial({ color: 0xE7ECF0, roughness: .12, clearcoat: 1 }));
      pip.position.y = -.09; grp.add(pip);
      var tip = new THREE.Mesh(new THREE.ConeGeometry(.05, .14, 24), pip.material); tip.rotation.x = Math.PI; tip.position.y = -1.05; grp.add(tip);
      // label
      var lt = new THREE.CanvasTexture(labelCanvas()); lt.colorSpace = THREE.SRGBColorSpace; lt.anisotropy = 8;
      var thetaL = Math.PI * 1.18;
      var label = new THREE.Mesh(new THREE.CylinderGeometry(.661, .661, .98, 120, 1, true, -thetaL / 2, thetaL), new THREE.MeshPhysicalMaterial({ map: lt, roughness: .55, clearcoat: .2, side: THREE.FrontSide }));
      label.position.y = -.36; grp.add(label);
      // copper collar
      var cu = new THREE.MeshPhysicalMaterial({ color: 0xC07A3C, metalness: 1, roughness: .26, clearcoat: .6, clearcoatRoughness: .2, envMapIntensity: 1.4 });
      var colPts = [V(0, .78), V(.335, .78), V(.35, .80), V(.35, 1.17), V(.335, 1.2), V(.25, 1.215), V(0, 1.215)];
      var collar = new THREE.Mesh(new THREE.LatheGeometry(colPts, 96), cu); grp.add(collar);
      for (var r = 0; r < 14; r++) { var ring = new THREE.Mesh(new THREE.TorusGeometry(.351, .0055, 8, 96), cu); ring.rotation.x = Math.PI / 2; ring.position.y = .84 + r * .023; grp.add(ring); }
      // bulb
      var bPts = [V(0, 1.2), V(.235, 1.2), V(.25, 1.24), V(.245, 1.33), V(.225, 1.48), V(.2, 1.62), V(.165, 1.74), V(.11, 1.82), V(.05, 1.855), V(0, 1.86)];
      var bulb = new THREE.Mesh(new THREE.LatheGeometry(bPts, 80), new THREE.MeshPhysicalMaterial({ color: 0x0E1A26, roughness: .5, clearcoat: .5, clearcoatRoughness: .45, sheen: 1, sheenColor: new THREE.Color(0x52606e) }));
      grp.add(bulb);
      grp.position.y = -.33;
      // shadow
      var sh = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 2.8), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shadowCanvas()), transparent: true, depthWrite: false, opacity: .85 }));
      sh.rotation.x = -Math.PI / 2; sh.position.y = -1.545; outer.add(sh);
      grp.rotation.y = -.5;

      function size() {
        var w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
        renderer.setSize(w, h, false); camera.aspect = w / h;
        // keep bottle fitting in narrow hosts
        camera.fov = w / h < .8 ? 26 / Math.max(.62, w / h / .8) : 26;
        camera.updateProjectionMatrix();
      }
      size();
      if (window.ResizeObserver) new ResizeObserver(size).observe(host); else window.addEventListener("resize", size);

      var visible = true, t0 = performance.now();
      if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }, { rootMargin: "100px" }).observe(host);
      // drag (PDP + hero)
      var drag = { on: false, x: 0, y: 0, vx: 0, rotY: 0, rotX: 0 };
      host.addEventListener("pointerdown", function (e) { drag.on = true; drag.x = e.clientX; drag.y = e.clientY; drag.vx = 0; if (e.pointerType === "mouse") host.setPointerCapture(e.pointerId); });
      host.addEventListener("pointermove", function (e) {
        if (!drag.on) return;
        var dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY;
        drag.vx = dx * .012; drag.rotY += drag.vx; if (mode === "pdp") drag.rotX = clamp(drag.rotX + dy * .006, -.45, .45);
      });
      ["pointerup", "pointercancel", "pointerleave"].forEach(function (ev) { host.addEventListener(ev, function () { drag.on = false; }); });

      var cur = { ry: 0, rx: 0 };
      function frame() {
        requestAnimationFrame(frame);
        if (!visible || doc.hidden) return;
        var t = (performance.now() - t0) / 1000;
        if (!drag.on) { drag.rotY += drag.vx; drag.vx *= .94; }
        var idle = reduce ? 0 : t * (mode === "pdp" ? .18 : .28);
        var sp = mode === "hero" ? bottleState.heroScroll : 0;
        var tY = idle + drag.rotY + bottleState.mx * .45 + sp * Math.PI * 1.1 - .5;
        var tX = (mode === "pdp" ? drag.rotX : bottleState.my * .14) + sp * .25;
        cur.ry += (tY - cur.ry) * .08; cur.rx += (tX - cur.rx) * .08;
        grp.rotation.y = cur.ry; outer.rotation.x = cur.rx; outer.rotation.z = mode === "hero" ? -.08 + sp * .2 : 0;
        outer.position.y = (reduce ? 0 : Math.sin(t * 1.1) * .045) + sp * .5 + (mode === "pdp" ? .12 : 0);
        var s = 1 - sp * .18; outer.scale.setScalar(s);
        sh.material.opacity = .85 - sp * .6;
        renderer.render(scene, camera);
      }
      frame();
      host.classList.add("is-gl");
    }).catch(function (err) { if (window.console) console.warn("3D bottle fallback:", err && err.message); });
  }
  $$("[data-bottle3d]").forEach(initBottle);
  window.addEventListener("mousemove", function (e) { bottleState.mx = e.clientX / innerWidth * 2 - 1; bottleState.my = e.clientY / innerHeight * 2 - 1; }, { passive: true });

  /* ------------------------------------------------------------------
     HERO PARTICLES (molecular field)
  ------------------------------------------------------------------ */
  function initParticles() {
    var cv = $(".hero__particles"); if (!cv) return;
    var ctx = cv.getContext("2d"), dpr = Math.min(window.devicePixelRatio || 1, 2), W, H, pts = [], mouse = { x: -999, y: -999 }, on = true;
    function size() {
      W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(clamp(W * H / 15000, 30, 110)); pts = [];
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, r: Math.random() < .18 ? 3.2 : 1.6 + Math.random() * 1.2, cu: Math.random() < .22 });
    }
    size(); window.addEventListener("resize", size);
    var hero = $(".hero");
    hero.addEventListener("mousemove", function (e) { var r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    hero.addEventListener("mouseleave", function () { mouse.x = mouse.y = -999; });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { on = en[0].isIntersecting; }).observe(hero);
    function draw() {
      requestAnimationFrame(draw);
      if (!on || doc.hidden) return;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        if (!reduce) { p.x += p.vx; p.y += p.vy; }
        var dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 22000) { var f = (22000 - d2) / 22000 * .9; p.x += dx / Math.sqrt(d2 + 1) * f * 2; p.y += dy / Math.sqrt(d2 + 1) * f * 2; }
        if (p.x < -20) p.x = W + 20; if (p.x > W + 20) p.x = -20; if (p.y < -20) p.y = H + 20; if (p.y > H + 20) p.y = -20;
      }
      ctx.lineWidth = 1;
      for (var a = 0; a < pts.length; a++) {
        for (var b = a + 1; b < pts.length; b++) {
          var ex = pts[a].x - pts[b].x, ey = pts[a].y - pts[b].y, dd = ex * ex + ey * ey;
          if (dd < 13000) { ctx.strokeStyle = "rgba(11,22,34," + (.1 * (1 - dd / 13000)).toFixed(3) + ")"; ctx.beginPath(); ctx.moveTo(pts[a].x, pts[a].y); ctx.lineTo(pts[b].x, pts[b].y); ctx.stroke(); }
        }
      }
      for (var k = 0; k < pts.length; k++) {
        var q = pts[k];
        ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 6.283);
        if (q.cu) { ctx.fillStyle = "rgba(184,115,51,.75)"; ctx.fill(); }
        else { ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.fill(); ctx.strokeStyle = "rgba(11,22,34,.35)"; ctx.stroke(); }
      }
    }
    draw();
  }

  /* ------------------------------------------------------------------
     INGREDIENT SPEC CARDS
  ------------------------------------------------------------------ */
  var INGR = [
    { n: "Hydrolysed keratin", role: "Structural protein", inci: "Hydrolyzed Keratin", fn: "Film-former, fills cuticle gaps", phase: "Water", feel: "Weightless", why: "Small keratin fragments help <b>smooth the lifted cuticle</b> left by perm lotion.", m: 0 },
    { n: "Pro-vitamin B5", role: "Humectant", inci: "Panthenol", fn: "Binds water into the hair", phase: "Water", feel: "Silky", why: "Draws <b>moisture back in</b> where alkaline lotion pulled it out.", m: 1 },
    { n: "Ceramide complex", role: "Lipid barrier", inci: "Ceramide NP · AP", fn: "Replaces cell-membrane lipids", phase: "Emulsion", feel: "Soft", why: "Re-lays the <b>'mortar' between cuticle cells</b> so moisture stays put.", m: 2 },
    { n: "Castor + argan", role: "Gloss oils", inci: "Ricinus · Argania", fn: "Shine, slip, flexibility", phase: "Oil · 2%", feel: "Dry-touch", why: "Just enough oil for <b>gloss without dropping the set</b>.", m: 3 },
    { n: "Hyaluronic acid", role: "Moisture reservoir", inci: "Sodium Hyaluronate", fn: "Holds up to 1000× its weight", phase: "Water", feel: "Fresh", why: "A light <b>hydration film</b> that keeps fragile hairs flexible, not brittle.", m: 4 },
    { n: "pH system", role: "Acid balance", inci: "Lactic Acid · Na Lactate", fn: "Buffers to pH ≈ 5.5", phase: "Water", feel: "—", why: "Helps bring the surface <b>back toward natural pH</b> after the alkaline lift.", m: 5 }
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
    shapes.forEach(function (p, i) { atoms += '<circle class="atom' + (i % 3 === 0 ? " atom--cu" : "") + '" cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i % 3 === 0 ? 6 : 4.5) + '"/>'; });
    return '<svg viewBox="0 -10 170 120" aria-hidden="true">' + bonds + atoms + "</svg>";
  }
  function specHTML(d, i) {
    return '<article class="spec" tabindex="0" role="button" aria-pressed="false" aria-label="' + d.n + ' — show spec sheet"><div class="spec__in">' +
      '<div class="spec__f"><div class="spec__top mono"><span>' + String(i + 1).padStart(2, "0") + ' / 06</span><span>' + d.phase + '</span></div><div class="spec__mol">' + molSVG(d.m) + '</div><h3 class="spec__name">' + d.n + '</h3><p class="spec__role mono">' + d.role + '</p><span class="spec__flipi" aria-hidden="true">↻</span></div>' +
      '<div class="spec__b"><span class="mono">Spec sheet · ' + String(i + 1).padStart(2, "0") + '</span><h4>' + d.n + '</h4><div class="spec__tbl"><div><span>INCI</span><span>' + d.inci + '</span></div><div><span>Function</span><span>' + d.fn + '</span></div><div><span>Phase</span><span>' + d.phase + '</span></div><div><span>Feel</span><span>' + d.feel + '</span></div></div><p class="spec__why">' + d.why + '</p></div>' +
      "</div></article>";
  }
  var ftrack = $(".formula__track");
  if (ftrack) { var fc = doc.createElement("div"); fc.className = "formula__cards"; fc.innerHTML = INGR.map(specHTML).join("") + '<span class="spec__end"></span>'; ftrack.appendChild(fc); }
  var dg = $("[data-ingredients]"); if (dg) dg.innerHTML = INGR.map(specHTML).join("");
  $$(".spec").forEach(function (s) {
    var flip = function () { var on = s.classList.toggle("is-flip"); s.setAttribute("aria-pressed", on ? "true" : "false"); };
    s.addEventListener("click", flip);
    s.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
  });

  /* ------------------------------------------------------------------
     MICROSCOPE
  ------------------------------------------------------------------ */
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
      var cc = mk("circle", { r: 2.5 + rnd(q + 300) * 3, fill: q % 4 ? "#C98A4E" : "#F0C9A4" }, strand);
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
      scales.forEach(function (s) {
        var dx = L * (4 + s.r * 6);
        s.el.setAttribute("transform", "translate(" + dx.toFixed(2) + " 0)");
        s.el.setAttribute("stroke-opacity", (.35 + L * .5 - S * .2).toFixed(2));
      });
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

  /* ------------------------------------------------------------------
     BEFORE / AFTER
  ------------------------------------------------------------------ */
  function initBA() {
    var w = $(".baw"); if (!w) return;
    var h = $(".baw__h", w), dragging = false;
    function setP(v) { v = clamp(v, 2, 98); w.style.setProperty("--p", v + "%"); h.setAttribute("aria-valuenow", Math.round(v)); }
    function fromE(e) { var r = w.getBoundingClientRect(); setP((e.clientX - r.left) / r.width * 100); }
    w.addEventListener("pointerdown", function (e) { dragging = true; fromE(e); w.setPointerCapture(e.pointerId); });
    w.addEventListener("pointermove", function (e) { if (dragging) fromE(e); });
    w.addEventListener("pointerup", function () { dragging = false; });
    w.addEventListener("pointercancel", function () { dragging = false; });
    h.addEventListener("keydown", function (e) { var v = parseFloat(h.getAttribute("aria-valuenow")); if (e.key === "ArrowLeft") { setP(v - 5); e.preventDefault(); } if (e.key === "ArrowRight") { setP(v + 5); e.preventDefault(); } });
    if (G && !reduce) {
      var o = { v: 82 }; setP(82);
      gsap.to(o, { v: 38, duration: 1.6, ease: "power3.inOut", scrollTrigger: { trigger: w, start: "top 70%" }, onUpdate: function () { setP(o.v); }, yoyo: false });
    }
  }

  /* ------------------------------------------------------------------
     CALCULATOR
  ------------------------------------------------------------------ */
  function initCalc() {
    var w = $("#calcW"); if (!w) return;
    var p = $("#calcP"), btn = $("#cAdd");
    function fill(r) { r.style.setProperty("--v", ((r.value - r.min) / (r.max - r.min) * 100) + "%"); }
    function upd() {
      fill(w); fill(p);
      var wk = +w.value, price = +p.value;
      $("#calcWo").textContent = wk; $("#calcPo").textContent = "£" + price;
      var tm = Math.round(wk * 4.33), bm = Math.max(1, Math.ceil(tm / 40));
      var pack, qty = 1;
      if (bm <= 1) pack = "single"; else if (bm === 2) pack = "duo"; else if (bm === 3) pack = "artist"; else if (bm <= 6) pack = "salon"; else { pack = "salon"; qty = Math.ceil(bm / 6); }
      var P = CATALOG[pack], cpt = P.price / (P.units * 40);
      $("#cTm").textContent = tm; $("#cBm").textContent = bm;
      $("#cCpt").textContent = "£" + cpt.toFixed(2);
      $("#cPct").textContent = (cpt / price * 100).toFixed(1) + "%";
      $("#cRec").textContent = (qty > 1 ? qty + " × " : "") + P.short + " — " + (P.units * qty) + " × 10 ml";
      var sv = (P.units * UNIT - P.price) * qty;
      $("#cRecS").textContent = "Covers " + (P.units * qty * 40) + " treatments" + (sv ? " · save £" + sv : "") + (P.price * qty >= FREE_SHIP ? " · free shipping" : "");
      btn.dataset.add = pack; btn.dataset.qty = qty;
      setBtnText(btn, "Add — £" + P.price * qty);
    }
    w.addEventListener("input", upd); p.addEventListener("input", upd); upd();
    btn.addEventListener("click", function (e) { var q = +btn.dataset.qty; if (q > 1) { e.stopImmediatePropagation(); addFrom(btn.dataset.add, q, btn); } }, true);
  }

  /* ------------------------------------------------------------------
     FORMS, EXIT INTENT, MOBILE BAR
  ------------------------------------------------------------------ */
  function initTrade() {
    var f = $("#tradeForm"); if (!f) return;
    f.addEventListener("submit", function (e) {
      e.preventDefault(); var ok = true;
      $$("input[required]", f).forEach(function (i) {
        var v = i.type === "checkbox" ? i.checked : i.value.trim() && (i.type !== "email" || /.+@.+\..+/.test(i.value));
        var fl = i.closest(".fld"); if (fl) fl.classList.toggle("is-err", !v); if (!v) ok = false;
      });
      if (!ok) { toast("Please complete the highlighted fields"); return; }
      $(".trade__ok", f).hidden = false; $(".btn", f).style.display = "none";
    });
  }
  var exitEl = $("#exit");
  function closeExit() { if (exitEl && !exitEl.hidden) { exitEl.hidden = true; if (lenis) lenis.start(); } }
  function initExit() {
    if (!exitEl || !fine) return;
    var armed = false; setTimeout(function () { armed = true; }, 6000);
    doc.addEventListener("mouseout", function (e) {
      if (!armed || e.relatedTarget || e.clientY > 8 || isOpen()) return;
      try { if (sessionStorage.getItem("arc_exit")) return; sessionStorage.setItem("arc_exit", "1"); } catch (er) {}
      exitEl.hidden = false; if (lenis) lenis.stop();
      if (G && !reduce) gsap.fromTo(".exit__box", { y: 40, opacity: 0, scale: .96 }, { y: 0, opacity: 1, scale: 1, duration: .8, ease: "expo.out" });
      var inp = $("input", exitEl); inp && inp.focus();
    });
    $$("[data-exit-close]", exitEl).forEach(function (b) { b.addEventListener("click", closeExit); });
    $("#exitForm").addEventListener("submit", function (e) { e.preventDefault(); this.hidden = true; $(".exit__ok", exitEl).hidden = false; });
  }
  function initMbar() {
    var bar = $("#mbar"), hero = $(".hero"), foot = $(".foot"); if (!bar || !hero) return;
    var pastHero = false, footIn = false;
    var upd = function () { var on = pastHero && !footIn; bar.classList.toggle("is-on", on); bar.setAttribute("aria-hidden", on ? "false" : "true"); $(".btn", bar).tabIndex = on ? 0 : -1; };
    new IntersectionObserver(function (en) { pastHero = !en[0].isIntersecting; upd(); }).observe(hero);
    new IntersectionObserver(function (en) { footIn = en[0].isIntersecting; upd(); }).observe(foot);
  }

  /* ------------------------------------------------------------------
     PDP
  ------------------------------------------------------------------ */
  var pdpSel = "single", pdpQty = 1;
  function syncShip() {
    var hint = $("[data-ship-hint]"); if (!hint) return;
    var T = totals(), sel = CATALOG[pdpSel].price * pdpQty, tot = T.sub + sel, left = FREE_SHIP - tot;
    hint.innerHTML = left > 0 ? (T.sub ? "With your bag: " : "") + "add <b>" + money(left) + "</b> more for free UK shipping" : "<b>This order ships free</b> · UK tracked delivery";
    $("[data-ship-bar]").style.width = Math.min(100, tot / FREE_SHIP * 100) + "%";
  }
  function initPDP() {
    if (!isPDP) return;
    // gallery
    var views = $$(".gal__view"), thumbs = $$("[data-thumb]"), gi = 0;
    function show(i) { gi = (i + views.length) % views.length; views.forEach(function (v, k) { v.classList.toggle("is-on", k === gi); }); thumbs.forEach(function (t, k) { t.classList.toggle("is-on", k === gi); t.setAttribute("aria-selected", k === gi ? "true" : "false"); }); }
    thumbs.forEach(function (t) { t.addEventListener("click", function () { show(+t.dataset.thumb); }); });
    $$("[data-gal]").forEach(function (b) { b.addEventListener("click", function () { show(gi + +b.dataset.gal); }); });
    // options
    var priceEl = $("[data-pdp-price]"), wasEl = $("[data-pdp-was]"), perEl = $("[data-pdp-per]"), qtyEl = $("[data-qty]");
    function upd() {
      var P = CATALOG[pdpSel], tot = P.price * pdpQty, cmp = P.units * UNIT * pdpQty;
      priceEl.textContent = money(tot);
      wasEl.hidden = cmp <= tot; wasEl.textContent = money(cmp);
      perEl.textContent = money(+(P.price / (P.units * 40)).toFixed(2)) + " per client" + (cmp > tot ? " · save " + money(cmp - tot) : "");
      qtyEl.textContent = pdpQty;
      $$("[data-add-pdp]").forEach(function (b) { setBtnText(b, b.closest(".satc") ? "Add — " + money(tot) : "Add to bag — " + money(tot)); });
      var v = $("[data-satc-v]"); if (v) v.textContent = P.variant + (pdpQty > 1 ? " × " + pdpQty : "");
      var sp = $("[data-satc-price]"); if (sp) sp.textContent = money(tot);
      syncShip();
    }
    $$('input[name="pack"]').forEach(function (r) { r.addEventListener("change", function () { pdpSel = r.value; upd(); }); });
    $$("[data-q]").forEach(function (b) { b.addEventListener("click", function () { pdpQty = clamp(pdpQty + +b.dataset.q, 1, 20); upd(); }); });
    $$("[data-add-pdp]").forEach(function (b) { b.addEventListener("click", function () { addFrom(pdpSel, pdpQty, b); }); });
    upd();
    // ETA
    var eta = $("[data-eta]");
    if (eta) {
      var d = new Date(), add = 0, h = d.getHours();
      var isWk = function (x) { var w = x.getDay(); return w !== 0 && w !== 6; };
      var ship = new Date(d); if (!isWk(ship) || h >= 14) { do { ship.setDate(ship.getDate() + 1); } while (!isWk(ship)); }
      var arr = new Date(ship); var n = 0; while (n < 1) { arr.setDate(arr.getDate() + 1); if (isWk(arr)) n++; }
      var arr2 = new Date(arr); do { arr2.setDate(arr2.getDate() + 1); } while (!isWk(arr2));
      var fmt = function (x) { return x.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }); };
      eta.textContent = fmt(arr) + " – " + fmt(arr2);
    }
    // sticky ATC
    var satc = $("#satc"), main = $("[data-main-atc]");
    if (satc && main) new IntersectionObserver(function (en) {
      var on = !en[0].isIntersecting && en[0].boundingClientRect.top < 0;
      satc.classList.toggle("is-on", on); satc.setAttribute("aria-hidden", on ? "false" : "true"); $(".btn", satc).tabIndex = on ? 0 : -1;
    }).observe(main);
    // FBT
    var fb = $$("[data-fbt]"), ft = $("[data-fbt-total]");
    function fsum() { var s = 0; fb.forEach(function (c) { if (c.checked) s += +c.dataset.price; }); ft.textContent = money(s); }
    fb.forEach(function (c) { c.addEventListener("change", fsum); }); fsum();
    var fa = $("[data-fbt-add]");
    fa && fa.addEventListener("click", function () { fb.forEach(function (c) { if (c.checked) add(c.dataset.fbt, 1); }); fly(fa, function () { openCart(); }); });
  }

  /* ------------------------------------------------------------------
     CRO NOTES (?notes=1)
  ------------------------------------------------------------------ */
  var NOTES_HOME = {
    1: ["Hero: value prop in 5 seconds", "Who it's for (licensed artists), what it does (step 3 after lift & set) and the outcome. Primary CTA shows the price (no surprise), rating + review count sits right next to it, four trust chips answer the top objections. The 3D bottle is the attention anchor and makes a £29 product feel premium."],
    2: ["Social proof before the pitch", "Artist count, studio wordmarks and UGC-style cards with real-looking handles appear before any feature talk, so the rest of the page is read as 'what other pros already use'."],
    3: ["Problem → agitation → solution", "Frames the purchase around the artist's reputation and rebooks, not the product. The scrubbed statement forces a slow read of the core problem."],
    4: ["Mechanism story (pinned)", "Showing the cuticle lift and recovery justifies the price and differentiates from 'just an oil'. Live readouts give lab credibility. Long dwell time also lifts engagement signals."],
    5: ["Spec-sheet transparency", "Pro buyers want to know what's in it. Cards stay scannable; tap to flip for INCI and function. Placeholder formula flagged."],
    6: ["Remove the 'extra time' objection", "Shows ARC. fits the protocol they already do: 60 seconds, no rinse. Real studio imagery builds fit-for-my-salon recognition."],
    7: ["Visual proof", "Before/after drag invites interaction (micro-commitment). Stats beside it give numbers to quote. Clearly labelled as illustrative until real photos arrive."],
    8: ["Comparison vs substitutes", "Positions ARC. against what they already use (generic oil) and doing nothing; the dark column draws the eye to the winner."],
    9: ["Cost-per-client calculator", "Reframes £29 as ~£0.68 per client and under 2% of their service price. Recommends a pack and adds it in one click, which lifts average order value."],
    10: ["Pack anchoring + risk reversal", "Strikethrough single-bottle price, per-bottle & per-client cost, savings badges and a raised 'Most popular' Artist Pack (which also clears the £75 free-shipping line). Guarantee, SSL and payment marks sit right under the prices where anxiety peaks."],
    11: ["Pro-only trade capture", "Pro-only becomes exclusivity. The form captures B2B leads even from non-buyers; exit-intent on desktop offers 10% off a first trade order once per session."],
    12: ["FAQ objection handling", "Answers the real blockers (timing, will it drop my set, tinting, value, guarantee) right before the final CTA. Sticky mobile buy bar keeps the CTA one tap away throughout."]
  };
  var NOTES_PDP = {
    1: ["Above-the-fold buy box", "Rotatable 3D bottle + photo thumbnails, rating linked to reviews, benefit bullets in artist language, price with per-client cost. A sticky add-to-bag appears once the main button scrolls away."],
    2: ["Pack selector with anchoring", "Four cards with per-bottle price, savings badges and 'Most popular' / 'Best value' flags nudge to multi-packs. The CTA label updates with the live total."],
    3: ["Shipping + delivery certainty", "Free-shipping progress (includes what's already in the bag), computed delivery dates, stock/dispatch status and guarantee reduce last-second doubt."],
    4: ["Ingredient deep-dive", "Spec-sheet cards for professional buyers who check formulas."],
    5: ["Reviews with distribution", "Rating bars and photo reviews look credible (not all 5★). Placeholder samples flagged."],
    6: ["Bundle (AOV)", "'Frequently bought together' pre-ticks low-cost add-ons for an easy one-click AOV lift."],
    7: ["FAQ", "Short, objection-first answers on the PDP so buyers don't leave to find them."]
  };
  function initNotes() {
    if (!/[?&]notes=1/.test(location.search)) return;
    var N = isPDP ? NOTES_PDP : NOTES_HOME;
    var panel = doc.createElement("aside"); panel.className = "npanel"; panel.setAttribute("aria-label", "CRO notes");
    var items = "";
    $$("[data-note]").forEach(function (el) {
      var n = el.dataset.note, d = N[n]; if (!d) return;
      if (getComputedStyle(el).position === "static") el.style.position = "relative";
      var pin = doc.createElement("button"); pin.type = "button"; pin.className = "npin"; pin.textContent = n; pin.setAttribute("aria-label", "CRO note " + n);
      el.appendChild(pin);
      pin.addEventListener("click", function () { panel.classList.remove("is-min"); var li = $('[data-n="' + n + '"]', panel); $$("li", panel).forEach(function (x) { x.classList.remove("is-hl"); }); li.classList.add("is-hl"); li.scrollIntoView({ block: "nearest" }); });
      items += '<li data-n="' + n + '"><b><span>' + n + "</span>" + d[0] + "</b>" + d[1] + "</li>";
    });
    panel.innerHTML = '<div class="npanel__h"><b>CRO notes · ' + Object.keys(N).length + '</b><button type="button" data-nmin>Hide</button></div><ol>' + items + "</ol>";
    body.appendChild(panel);
    $("[data-nmin]", panel).addEventListener("click", function () { var m = panel.classList.toggle("is-min"); this.textContent = m ? "Show" : "Hide"; });
    $$("li", panel).forEach(function (li) { li.addEventListener("click", function () { var t = $('[data-note="' + li.dataset.n + '"]'); if (t) { if (lenis) lenis.scrollTo(t, { offset: -60 }); else t.scrollIntoView({ behavior: "smooth" }); } }); });
  }

  /* ------------------------------------------------------------------
     MOTION (GSAP)
  ------------------------------------------------------------------ */
  function countUp(el) {
    var to = +el.dataset.count, o = { v: 0 };
    if (!G || reduce) { el.textContent = to.toLocaleString("en-GB"); return; }
    gsap.to(o, { v: to, duration: 1.8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" }, onUpdate: function () { el.textContent = Math.round(o.v).toLocaleString("en-GB"); } });
  }
  function initMotion() {
    $$("[data-count]").forEach(countUp);
    // bars
    var bio = "IntersectionObserver" in window ? new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); bio.unobserve(e.target); } }); }, { threshold: .3 }) : null;
    $$("[data-bars]").forEach(function (b) { bio ? bio.observe(b) : b.classList.add("is-in"); });

    if (!G) { if (micro) micro.set(.95); return; }
    if (reduce) {
      if (micro) ScrollTrigger.create({ trigger: ".micro", start: "top top", end: "+=200%", pin: ".micro__pin", onUpdate: function (s) { micro.set(s.progress); } });
      return;
    }
    // headings
    $$("[data-lines]").forEach(function (el) {
      gsap.from($$(".line-in", el), { yPercent: 110, rotate: 2, duration: 1.2, ease: "expo.out", stagger: .1, scrollTrigger: { trigger: el, start: "top 88%" } });
    });
    // why words scrub
    var ws = $$(".why__state .wd");
    if (ws.length) ScrollTrigger.create({ trigger: ".why__state", start: "top 80%", end: "bottom 45%", scrub: true, onUpdate: function (s) { var n = s.progress * ws.length; ws.forEach(function (w, i) { w.style.opacity = clamp(.14 + (n - i) * .86, .14, 1); }); } });
    // generic reveals
    var rv = ".pas__c, .ugc__c, .logos li, .proto__steps li, .ba__stats li, .pack, .assure, .rev, .trade__perks li, .trade__form, .acc details, .calc__panel, .cmp__wrap, .revs__sum, .pproto__list li, .fbt__box, .deep__grid .spec, .revs__photos img";
    if ($(rv)) ScrollTrigger.batch(rv, { start: "top 90%", once: true, onEnter: function (b) { gsap.fromTo(b, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: .08, overwrite: true }); } });
    if ($(rv)) gsap.set(rv, { opacity: 0 });
    // clip reveal + parallax
    $$(".clipr").forEach(function (f) {
      gsap.fromTo(f, { clipPath: "inset(100% 0% 0% 0% round 14px)" }, { clipPath: "inset(0% 0% 0% 0% round 14px)", duration: 1.5, ease: "expo.inOut", scrollTrigger: { trigger: f, start: "top 85%" } });
      var img = $("img", f); gsap.fromTo(img, { yPercent: -12 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: f, start: "top bottom", end: "bottom top", scrub: true } });
    });
    if ($(".baw")) gsap.fromTo(".baw", { clipPath: "inset(10% 10% 10% 10% round 30px)" }, { clipPath: "inset(0% 0% 0% 0% round 14px)", ease: "none", scrollTrigger: { trigger: ".baw", start: "top 95%", end: "top 40%", scrub: true } });
    // final title
    if ($(".foot__word")) gsap.fromTo(".foot__word", { yPercent: 30 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".foot__word", start: "top bottom", end: "bottom bottom", scrub: true } });

    var mm = gsap.matchMedia();
    // hero bottle scroll reaction
    if ($(".hero")) {
      ScrollTrigger.create({ trigger: ".hero", start: "top top", end: "bottom top", scrub: true, onUpdate: function (s) { bottleState.heroScroll = s.progress; } });
      gsap.to(".hero__copy", { y: -80, opacity: .2, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".stage__ring", { scale: 1.4, opacity: 0, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    }
    // microscope pin
    if (micro) {
      var target = 0, cur = 0;
      ScrollTrigger.create({ trigger: ".micro", start: "top top", end: "+=260%", pin: ".micro__pin", pinSpacing: true, onUpdate: function (s) { target = s.progress; } });
      gsap.ticker.add(function () { cur += (target - cur) * .12; if (Math.abs(target - cur) < .0004) cur = target; micro.set(cur); });
      gsap.from(".lens", { scale: .7, opacity: 0, rotate: -30, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".micro", start: "top 70%" } });
    }
    // horizontal formula
    mm.add("(min-width: 641px)", function () {
      var track = $(".formula__track"); if (!track) return;
      var dist = function () { return Math.max(0, track.scrollWidth - innerWidth); };
      gsap.to(track, { x: function () { return -dist(); }, ease: "none", scrollTrigger: { trigger: ".formula", start: "top top", end: function () { return "+=" + dist(); }, pin: ".formula__pin", scrub: 1, invalidateOnRefresh: true } });
      $$(".formula .spec").forEach(function (s, i) { gsap.from(s, { y: i % 2 ? 60 : -30, rotate: i % 2 ? 2 : -2, ease: "none", scrollTrigger: { trigger: ".formula", start: "top top", end: function () { return "+=" + dist(); }, scrub: true } }); });
    });
    mm.add("(max-width: 640px)", function () { if ($(".formula__track")) gsap.set(".formula__track", { clearProps: "transform" }); });
    // marquee speed on scroll velocity
    var mq = $$(".marquee__t");
    if (mq.length) ScrollTrigger.create({ start: 0, end: "max", onUpdate: function (s) { var v = clamp(Math.abs(s.getVelocity()) / 1500, 0, 3); mq.forEach(function (m) { m.style.animationDuration = (40 / (1 + v)) + "s"; }); } });
    // pdp intro
    if (isPDP) {
      gsap.from(".gal__main", { clipPath: "inset(8% 8% 8% 8% round 40px)", opacity: 0, duration: 1.4, ease: "expo.out" });
      gsap.from(".buy > *", { y: 30, opacity: 0, stagger: .05, duration: 1, ease: "expo.out", delay: .15 });
    }
  }

  function heroIntro() {
    if (!G || reduce || !isHome) return;
    var tl = gsap.timeline();
    tl.from(".hero__title .ch", { yPercent: 120, rotate: 10, duration: 1.3, ease: "expo.out", stagger: .035 })
      .from(".eyebrow, .hero__sub, .hero__rate, .hero__cta, .chips", { y: 30, opacity: 0, duration: 1, ease: "expo.out", stagger: .08 }, .25)
      .from(".hero__stage", { scale: .85, opacity: 0, duration: 1.6, ease: "expo.out" }, .1)
      .from(".callout", { opacity: 0, x: function (i) { return i % 2 ? 30 : -30; }, duration: 1, ease: "expo.out", stagger: .1 }, .7)
      .from(".hdr__in > *", { y: -20, opacity: 0, duration: .8, ease: "expo.out", stagger: .06 }, .2);
  }

  /* ------------------------------------------------------------------
     LOADER + BOOT
  ------------------------------------------------------------------ */
  function boot() {
    initParticles(); initMicro(); initBA(); initCalc(); initTrade(); initExit(); initMbar(); initPDP(); initNotes(); initMotion();
    if (G) { if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { ScrollTrigger.refresh(); }); window.addEventListener("load", function () { ScrollTrigger.refresh(); }); }
  }
  var loader = $("#loader");
  if (loader && !reduce) {
    var phE = $("#loadPh"), nE = $("#loadN"), bar = $(".loader__bar span"), t0 = performance.now(), DUR = 1350;
    if (lenis) lenis.stop();
    boot();
    (function tick() {
      var k = clamp((performance.now() - t0) / DUR, 0, 1), e = 1 - Math.pow(1 - k, 3);
      bar.style.width = (e * 100) + "%"; nE.textContent = String(Math.round(e * 100)).padStart(3, "0"); phE.textContent = (9.2 - e * 3.7).toFixed(1);
      if (k < 1) requestAnimationFrame(tick);
      else setTimeout(function () {
        loader.classList.add("is-done"); heroIntro(); if (lenis) lenis.start();
        setTimeout(function () { loader.classList.add("is-gone"); }, 1000);
      }, 120);
    })();
  } else {
    if (loader) loader.classList.add("is-gone");
    boot();
  }
})();
