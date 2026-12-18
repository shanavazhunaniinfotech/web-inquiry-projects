/* Tazzy Makeup — Individual Ingredient Cards
   Shared data + renderer used by the overview, print and template pages.
   Ingredient text is copied exactly as supplied by Tazzy: do not abbreviate,
   rearrange or remove anything. */
(function (global) {
  "use strict";

  var UNIVERSAL = {
    infoTitle: "Ingredient Information",
    infoLocation: "The ingredient declaration is printed on the reverse side of this card.",
    infoText: "A copy of the ingredient declaration will be mailed promptly upon request.",
    distributor: "Distributed by ampsandsound.com Inc.",
    address: "Aliso Viejo, CA 92656",
    website: "www.tazzymakeup.com",
    qrTitle: "Explore Our Ingredients",
    qrText: "Scan to view the complete Tazzy Makeup ingredient guide.",
    qrUrl: "https://tazzymakeup.com/pages/ingredients",
    tagline: ["Be Natural.", "Be Bold.", "Be You."],
    footnote: "*Certified Organic"
  };

  var CARDS = [
    {
      id: "cheek-tint", num: "01", name: "Cheek Tint", category: "Face",
      shades: ["Dawn", "Sunrise", "Blush"],
      ingredients: "*Ricinus Communis (Castor) Seed Oil, Isostearyl Palmitate, *Copernicia Cerifera (Carnauba) Wax, Zea Mays (Corn) Starch, *Glycerin, Xanthan Gum, Stearic Acid, *Helianthus Annuus (Sunflower) Seed Oil, *Vanilla Planifolia Fruit Extract, *Origanum Vulgare (Oregano) Leaf Extract, Thymus Vulgaris (Thyme) Extract, *Cinnamomum Zeylanicum (Cinnamon) Bark Extract, *Rosmarinus Officinalis (Rosemary) Leaf Extract, Lavandula Angustifolia (Lavender) Flower Extract, Hydrastis Canadensis (Goldenseal) Extract.",
      mayContain: "Mica (CI 77019), Iron Oxides (CI 77491, CI 77492, CI 77499), Titanium Dioxide (CI 77891)."
    },
    {
      id: "pressed-bronzer", num: "02", name: "Pressed Bronzer", category: "Face",
      shades: ["Endless Summer", "Touch of Sun"],
      ingredients: "*Oryza Sativa (Rice) Powder, Mica, Silica, *Simmondsia Chinensis (Jojoba) Seed Oil, Magnesium Stearate, *Vitis Vinifera (Grape) Seed Oil, Tocopherol (Vitamin E), *Origanum Vulgare (Oregano) Leaf Extract, Thymus Vulgaris (Thyme) Extract, *Olea Europaea (Olive) Leaf Extract, *Rosmarinus Officinalis (Rosemary) Leaf Extract, Lavandula Angustifolia (Lavender), Hydrastis Canadensis (Goldenseal) Extract.",
      mayContain: "Titanium Dioxide (CI 77891), Iron Oxides (CI 77491, CI 77492, CI 77499)."
    },
    {
      id: "liquid-concealer", num: "03", name: "Liquid Concealer", category: "Face",
      shades: ["Shell", "Khaki"],
      ingredients: "*Ricinus Communis (Castor) Seed Oil, *Cocos Nucifera (Coconut) Oil, *Theobroma Cacao (Cocoa) Seed Butter, Bis-Diglyceryl Polyacyladipate-2, Oryza Sativa (Rice) Bran Wax, Silica, *Simmondsia Chinensis (Jojoba) Seed Oil, Polyhydroxystearic Acid, Hydrogenated Coconut Oil, Hydroxystearic Acid, *Tocopherol (Vitamin E), *Helianthus Annuus (Sunflower) Seed Oil, Vanillin, *Olea Europaea (Olive) Oil, *Vanilla Planifolia Fruit Extract, *Origanum Vulgare (Oregano) Leaf Extract, *Thymus Vulgaris (Thyme) Leaf Extract, *Cinnamomum Cassia Leaf Extract, *Rosmarinus Officinalis (Rosemary) Flower Extract, *Lavandula Angustifolia (Lavender) Extract, *Hydrastis Canadensis (Goldenseal) Root Extract.",
      mayContain: "Titanium Dioxide (CI 77891), Iron Oxides (CI 77491, CI 77492, CI 77499)."
    },
    {
      id: "long-lash-mascara", num: "04", name: "Long Lash Mascara", category: "Eyes",
      shades: ["Black"],
      ingredients: "Water, Zea Mays (Corn) Starch, *Chamomilla Recutita (Matricaria) Flower Extract, Coffea Arabica (Coffee) Seed Oil, *Lecithin, Mica, *Copernicia Cerifera (Carnauba) Wax, *Oryza Sativa (Rice) Powder, *Helianthus Annuus (Sunflower) Seed Oil, Tocopherol (Vitamin E), *Vitis Vinifera (Grape) Seed Oil, *Vanilla Planifolia Fruit Extract, *Origanum Vulgare (Oregano) Leaf Extract, Thymus Vulgaris (Thyme) Extract, *Cinnamomum Zeylanicum (Cinnamon) Bark Extract, *Rosmarinus Officinalis (Rosemary) Flower Extract, Hydrastis Canadensis (Goldenseal) Extract, *Citrus Limon (Lemon) Peel Extract.",
      mayContain: "Titanium Dioxide (CI 77891), Iron Oxides (CI 77499, CI 77491, CI 77492)."
    },
    {
      id: "pressed-eyeshadow", num: "05", name: "Pressed Eyeshadow", category: "Eyes",
      shades: ["Cashmere", "Iced Mocha"],
      ingredients: "*Oryza Sativa (Rice) Powder, Mica, Silica, Magnesium Stearate, *Vitis Vinifera (Grape) Seed Oil, *Origanum Vulgare (Oregano) Leaf Extract, Thymus Vulgaris (Thyme) Extract, *Olea Europaea (Olive) Leaf Extract, *Rosmarinus Officinalis (Rosemary) Leaf Extract, Lavandula Angustifolia (Lavender) Flower Extract, Hydrastis Canadensis (Goldenseal) Extract, *Simmondsia Chinensis (Jojoba) Seed Oil, Tocopherol (Vitamin E).",
      mayContain: "Titanium Dioxide (CI 77891), Iron Oxides (CI 77491, CI 77492, CI 77499)."
    },
    {
      id: "lip-gloss", num: "06", name: "Lip Gloss", category: "Lips",
      shades: ["Wild Orchid", "No Way Rosé"],
      ingredients: "*Ricinus Communis (Castor) Seed Oil, *Cocos Nucifera (Coconut) Oil, *Helianthus Annuus (Sunflower) Seed Oil, *Theobroma Cacao (Cocoa) Seed Butter, *Vitis Vinifera (Grape) Seed Oil, Kaolin, *Butyrospermum Parkii (Shea) Butter, *Copernicia Cerifera (Carnauba) Wax, *Simmondsia Chinensis (Jojoba) Seed Oil, Tocopherol (Vitamin E), *Citrus Limon (Lemon) Peel Extract, *Vanilla Planifolia Fruit Extract, *Origanum Vulgare (Oregano) Leaf Extract, *Cinnamomum Zeylanicum (Cinnamon) Bark Extract, *Rosmarinus Officinalis (Rosemary) Leaf Extract, Lavandula Angustifolia (Lavender) Flower Extract, Hydrastis Canadensis (Goldenseal) Extract, *Daucus Carota Sativa (Carrot) Root Powder.",
      mayContain: "Mica (CI 77019), Titanium Dioxide (CI 77891), Iron Oxides (CI 77499, CI 77491, CI 77492)."
    },
    {
      id: "lipstick", num: "07", name: "Lipstick", category: "Lips",
      shades: ["Sweet Pea"],
      ingredients: "*Ricinus Communis (Castor) Seed Oil, *Cocos Nucifera (Coconut) Oil, *Copernicia Cerifera (Carnauba) Wax, *Glycerin, Euphorbia Cerifera (Candelilla) Wax, *Theobroma Cacao (Cocoa) Seed Butter, *Simmondsia Chinensis (Jojoba) Seed Oil, Mangifera Indica (Mango) Seed Butter, *Persea Gratissima (Avocado), Theobroma Grandiflorum (Cupuacu) Seed Butter, Tocopherol (Vitamin E), *Vitis Vinifera (Grape) Seed Oil, *Vanilla Planifolia Fruit Extract, *Origanum Vulgare (Oregano) Leaf Extract, Thymus Vulgaris (Thyme) Extract, *Cinnamomum Zeylanicum (Cinnamon) Bark Extract, *Rosmarinus Officinalis (Rosemary) Leaf Extract, Lavandula Angustifolia (Lavender) Flower Extract, Hydrastis Canadensis (Goldenseal) Extract.",
      mayContain: "Mica (CI 77019), Titanium Dioxide (CI 77891), Iron Oxides (CI 77491, CI 77492, CI 77499)."
    }
  ];

  var ACCENT = { Face: "face", Eyes: "eyes", Lips: "lips" };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* Card is horizontal: 5 × 3 in trim (480 × 288 px), 0.125 in bleed.
     opts: { logo, qr, showQr }. Two master versions: without the QR (default,
     used for print) and with it (showQr: true: the QR replaces the tagline and
     website in the front header), kept for later use. */
  var W = 480, H = 288;

  function shadeLine(c) {
    return (c.shades || []).filter(Boolean).map(esc).join('<i class="tc-dot"></i>');
  }

  function front(c, opts) {
    var accent = ACCENT[c.category] || "face";
    return '<div class="tc-card tc-front tc-' + accent + '">' +
      '<div class="tc-bg"></div>' +
      '<div class="tc-trim">' +
        '<div class="tc-head">' +
          '<img class="tc-logo" src="' + esc(opts.logo) + '" alt="Tazzy">' +
          '<div class="tc-prod"><h2 class="tc-name">' + esc(c.name || "Product Name") + '</h2><p class="tc-shade-line">' + shadeLine(c) + "</p></div>" +
          (opts.showQr ?
            '<div class="tc-qr"><div><p class="tc-qr-title">' + UNIVERSAL.qrTitle + "</p><p>" + UNIVERSAL.qrText + '</p></div><img src="' + esc(opts.qr) + '" alt="QR code: Tazzy ingredient guide"></div>'
          : '<div class="tc-brand"><p class="tc-tagline">' + UNIVERSAL.tagline[0] + " " + UNIVERSAL.tagline[1] + " <em>" + UNIVERSAL.tagline[2] + "</em></p><p class=\"tc-web\">" + UNIVERSAL.website + "</p></div>") +
        "</div>" +
        /* Required direct-mail notice (21 CFR 701.3(r)): set in capitals so every
           letter is at least 3/16 in tall. Never make this smaller. */
        '<div class="tc-notice">' +
          '<p class="tc-n-title">' + UNIVERSAL.infoTitle + "</p>" +
          "<p>" + UNIVERSAL.infoLocation + "</p>" +
          "<p>" + UNIVERSAL.infoText + "</p>" +
          "<p>" + UNIVERSAL.distributor + "<br>" + UNIVERSAL.address + "</p>" +
        "</div>" +
      "</div>" +
      '<div class="tc-guides" aria-hidden="true"><i class="g-trim"></i><i class="g-safe"></i></div>' +
    "</div>";
  }

  function keep(s) { return esc(s).replace(/CI (\d)/g, "CI&nbsp;$1").replace(/\(Vitamin E\)/g, "(Vitamin&nbsp;E)"); }

  function back(c, opts) {
    var accent = ACCENT[c.category] || "face";
    var showNote = c.footnote !== false;
    return '<div class="tc-card tc-back tc-' + accent + '">' +
      '<div class="tc-trim">' +
        '<div class="tc-back-head">' +
          '<h3>Ingredients</h3>' +
          '<p><b>' + esc(c.name || "Product Name") + "</b>" + (shadeLine(c) ? '<i class="tc-dot"></i>' + shadeLine(c) : "") + "</p>" +
        "</div>" +
        '<div class="tc-ing-wrap"><div class="tc-ing-inner">' +
          '<p class="tc-ing">' + keep(c.ingredients || "") + "</p>" +
          (c.mayContain ? '<p class="tc-ing tc-may"><b>May Contain (+/-):</b> ' + keep(c.mayContain) + "</p>" : "") +
          (showNote ? '<p class="tc-ing tc-note">' + esc(c.footnoteText || UNIVERSAL.footnote) + "</p>" : "") +
        "</div></div>" +
      "</div>" +
      '<div class="tc-guides" aria-hidden="true"><i class="g-trim"></i><i class="g-safe"></i></div>' +
    "</div>";
  }

  /* the front notice must never be cut off */
  function frontFits(frontEl) {
    var t = frontEl.querySelector(".tc-trim"), p = frontEl.querySelector(".tc-prod");
    return t.scrollHeight <= t.clientHeight + 0.5 && (!p || p.scrollWidth <= p.clientWidth + 0.5);
  }

  /* 4-up print sheet: US Letter landscape (11 × 8.5 in = 1056 × 816 px), four
     cards at full 5 × 3 in size in a 2 × 2 grid sharing cut lines, outer edges
     with bleed, crop marks in the margin. All four cards are the same product,
     so fronts and backs line up when printed double-sided. side: "front"|"back" */
  var SHEET = { w: 1056, h: 816, x0: 48, y0: 120, cols: 2, rows: 2, bleed: 12 };
  function sheet(c, side, opts) {
    var S = SHEET, html = "", r, k;
    var card = side === "back" ? back(c, opts) : front(c, opts);
    for (r = 0; r < S.rows; r++) for (k = 0; k < S.cols; k++) {
      var l = k === 0 ? S.bleed : 0, t = r === 0 ? S.bleed : 0;
      var rr = k === S.cols - 1 ? S.bleed : 0, b = r === S.rows - 1 ? S.bleed : 0;
      html += '<div class="sh-cell" style="left:' + (S.x0 + k * W - l) + "px;top:" + (S.y0 + r * H - t) + "px;width:" + (W + l + rr) + "px;height:" + (H + t + b) + 'px">' +
        '<div class="sh-card" style="left:' + (l - S.bleed) + "px;top:" + (t - S.bleed) + 'px">' + card + "</div></div>";
    }
    var marks = "", gx = S.x0 + S.cols * W, gy = S.y0 + S.rows * H, len = 24, gap = S.bleed + 6;
    for (k = 0; k <= S.cols; k++) {
      var x = S.x0 + k * W;
      marks += '<i class="sh-mark v" style="left:' + x + "px;top:" + (S.y0 - gap - len) + "px;height:" + len + 'px"></i>';
      marks += '<i class="sh-mark v" style="left:' + x + "px;top:" + (gy + gap) + "px;height:" + len + 'px"></i>';
    }
    for (r = 0; r <= S.rows; r++) {
      var y = S.y0 + r * H;
      marks += '<i class="sh-mark h" style="top:' + y + "px;left:" + (S.x0 - gap - len) + "px;width:" + len + 'px"></i>';
      marks += '<i class="sh-mark h" style="top:' + y + "px;left:" + (gx + gap) + "px;width:" + len + 'px"></i>';
    }
    var label = '<p class="sh-label" style="top:' + (gy + gap + len + 10) + 'px">Tazzy Makeup · ' + esc(c.name || "Product Name") + " · " + (side === "back" ? "Back (ingredients)" : "Front") +
      " · 4 cards, 5 × 3 in each · Print at 100% / Actual size on US Letter · Cut on the crop marks</p>";
    return '<div class="sh-page" data-side="' + side + '">' + html + marks + label + "</div>";
  }

  /* Never shrinks the ingredient text below its minimum size: only line spacing
     tightens. Returns true when everything fits. */
  function fits(backEl) {
    var wrap = backEl.querySelector(".tc-ing-wrap"), inner = backEl.querySelector(".tc-ing-inner");
    return !wrap || inner.offsetHeight <= wrap.clientHeight;
  }
  function fit(backEl) {
    backEl.classList.remove("tc-tight-1", "tc-tight-2");
    if (fits(backEl)) return true;
    backEl.classList.add("tc-tight-1");
    if (fits(backEl)) return true;
    backEl.classList.remove("tc-tight-1");
    backEl.classList.add("tc-tight-2");
    return fits(backEl);
  }
  /* how full the ingredient area is, 0–1+ */
  function fill(backEl) {
    var wrap = backEl.querySelector(".tc-ing-wrap"), inner = backEl.querySelector(".tc-ing-inner");
    return wrap ? inner.offsetHeight / wrap.clientHeight : 0;
  }

  global.TazzyCards = { CARDS: CARDS, UNIVERSAL: UNIVERSAL, W: W, H: H, front: front, back: back, sheet: sheet, SHEET: SHEET, fit: fit, fill: fill, frontFits: frontFits, esc: esc };
})(window);
