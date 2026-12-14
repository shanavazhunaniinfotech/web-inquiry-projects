/* Tazzy Makeup — Individual Ingredient Cards
   Shared data + renderer used by the overview, print and template pages.
   Ingredient text is copied exactly as supplied by Tazzy: do not abbreviate,
   rearrange or remove anything. */
(function (global) {
  "use strict";

  var UNIVERSAL = {
    infoTitle: "Ingredient Information",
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
      id: "cheek-tint", num: "01", name: "Cheek Tint", category: "Face", icon: "jar",
      shades: ["Dawn", "Sunrise", "Blush"],
      ingredients: "*Ricinus Communis (Castor) Seed Oil, Isostearyl Palmitate, *Copernicia Cerifera (Carnauba) Wax, Zea Mays (Corn) Starch, *Glycerin, Xanthan Gum, Stearic Acid, *Helianthus Annuus (Sunflower) Seed Oil, *Vanilla Planifolia Fruit Extract, *Origanum Vulgare (Oregano) Leaf Extract, Thymus Vulgaris (Thyme) Extract, *Cinnamomum Zeylanicum (Cinnamon) Bark Extract, *Rosmarinus Officinalis (Rosemary) Leaf Extract, Lavandula Angustifolia (Lavender) Flower Extract, Hydrastis Canadensis (Goldenseal) Extract.",
      mayContain: "Mica (CI 77019), Iron Oxides (CI 77491, 77492, 77499), Titanium Dioxide (CI 77891)."
    },
    {
      id: "pressed-bronzer", num: "02", name: "Pressed Bronzer", category: "Face", icon: "compact",
      shades: ["Endless Summer", "Touch of Sun"],
      ingredients: "*Oryza Sativa (Rice) Powder, Mica, Silica, *Simmondsia Chinensis (Jojoba) Seed Oil, Magnesium Stearate, *Vitis Vinifera (Grape) Seed Oil, Tocopherol (Vitamin E), *Origanum Vulgare (Oregano) Leaf Extract, Thymus Vulgaris (Thyme) Extract, *Olea Europaea (Olive) Leaf Extract, *Rosmarinus Officinalis (Rosemary) Leaf Extract, Lavandula Angustifolia (Lavender), Hydrastis Canadensis (Goldenseal) Extract.",
      mayContain: "Titanium Dioxide (CI 77891), Iron Oxides (CI 77491, 77492, 77499)."
    },
    {
      id: "liquid-concealer", num: "03", name: "Liquid Concealer", category: "Face", icon: "wand",
      shades: ["Shell", "Khaki"],
      ingredients: "*Ricinus Communis (Castor) Seed Oil, *Cocos Nucifera (Coconut) Oil, *Theobroma Cacao (Cocoa) Seed Butter, Bis-Diglyceryl Polyacyladipate-2, Oryza Sativa (Rice) Bran Wax, Silica, *Simmondsia Chinensis (Jojoba) Seed Oil, Polyhydroxystearic Acid, Hydrogenated Coconut Oil, Hydroxystearic Acid, *Tocopherol (Vitamin E), *Helianthus Annuus (Sunflower) Seed Oil, Vanillin, *Olea Europaea (Olive) Oil, *Vanilla Planifolia Fruit Extract, *Origanum Vulgare (Oregano) Leaf Extract, *Thymus Vulgaris (Thyme) Leaf Extract, *Cinnamomum Cassia Leaf Extract, *Rosmarinus Officinalis (Rosemary) Flower Extract, *Lavandula Angustifolia (Lavender) Extract, *Hydrastis Canadensis (Goldenseal) Root Extract.",
      mayContain: "Titanium Dioxide (CI 77891), Iron Oxides (CI 77491, CI 77492, CI 77499)."
    },
    {
      id: "long-lash-mascara", num: "04", name: "Long Lash Mascara", category: "Eyes", icon: "mascara",
      shades: ["Black"],
      ingredients: "Water, Zea Mays (Corn) Starch, *Chamomilla Recutita (Matricaria) Flower Extract*, Coffea Arabica (Coffee) Seed Oil, *Lecithin, Mica, *Copernicia Cerifera (Carnauba) Wax, *Oryza Sativa (Rice) Powder, *Helianthus Annuus (Sunflower) Seed Oil, Tocopherol (Vitamin E), *Vitis Vinifera (Grape) Seed Oil, *Vanilla Planifolia Fruit Extract, *Origanum Vulgare (Oregano) Leaf Extract, Thymus Vulgaris (Thyme) Extract, *Cinnamomum Zeylanicum (Cinnamon) Bark Extract, *Rosmarinus Officinalis (Rosemary) Flower Extract, Hydrastis Canadensis (Goldenseal) Extract, *Citrus Limon (Lemon) Peel Extract*.",
      mayContain: "Titanium Dioxide (CI 77891), Iron Oxides (CI 77499, CI 77491, CI 77492)."
    },
    {
      id: "pressed-eyeshadow", num: "05", name: "Pressed Eyeshadow", category: "Eyes", icon: "shadow",
      shades: ["Cashmere", "Iced Mocha"],
      ingredients: "*Oryza Sativa (Rice) Powder, Mica, Silica, Magnesium Stearate, *Vitis Vinifera (Grape) Seed Oil, *Origanum Vulgare (Oregano) Leaf Extract, Thymus Vulgaris (Thyme) Extract, *Olea Europaea (Olive) Leaf Extract, *Rosmarinus Officinalis (Rosemary) Leaf Extract, Lavandula Angustifolia (Lavender) Flower Extract, Hydrastis Canadensis (Goldenseal) Extract, *Simmondsia Chinensis (Jojoba) Seed Oil, Tocopherol (Vitamin E).",
      mayContain: "Titanium Dioxide (CI 77891), Iron Oxides (CI 77491, 77492, 77499)."
    },
    {
      id: "lip-gloss", num: "06", name: "Lip Gloss", category: "Lips", icon: "gloss",
      shades: ["Wild Orchid", "No Way Rosé"],
      ingredients: "*Ricinus Communis (Castor) Seed Oil, *Cocos Nucifera (Coconut) Oil, *Helianthus Annuus (Sunflower) Seed Oil, *Theobroma Cacao (Cocoa) Seed Butter, *Vitis Vinifera (Grape) Seed Oil, Kaolin, *Butyrospermum Parkii (Shea) Butter, *Copernicia Cerifera (Carnauba) Wax, *Simmondsia Chinensis (Jojoba) Seed Oil, Tocopherol (Vitamin E), *Citrus Limon (Lemon) Peel Extract, *Vanilla Planifolia Fruit Extract, *Origanum Vulgare (Oregano) Leaf Extract, *Cinnamomum Zeylanicum (Cinnamon) Bark Extract, *Rosmarinus Officinalis (Rosemary) Leaf Extract, Lavandula Angustifolia (Lavender) Flower Extract, Hydrastis Canadensis (Goldenseal) Extract, *Daucus Carota Sativa (Carrot) Root Powder.",
      mayContain: "Mica (CI 77019), Titanium Dioxide (CI 77891), Iron Oxides (CI 77499, 77491, 77492)."
    },
    {
      id: "lipstick", num: "07", name: "Lipstick", category: "Lips", icon: "lipstick",
      shades: ["Sweet Pea"],
      ingredients: "*Ricinus Communis (Castor) Seed Oil, *Cocos Nucifera (Coconut) Oil, *Copernicia Cerifera (Carnauba) Wax, *Glycerin, Euphorbia Cerifera (Candelilla) Wax, *Theobroma Cacao (Cocoa) Seed Butter, *Simmondsia Chinensis (Jojoba) Seed Oil, Mangifera Indica (Mango) Seed Butter, *Persea Gratissima (Avocado), Theobroma Grandiflorum (Cupuacu) Seed Butter, Tocopherol (Vitamin E), *Vitis Vinifera (Grape) Seed Oil, *Vanilla Planifolia Fruit Extract, *Origanum Vulgare (Oregano) Leaf Extract, Thymus Vulgaris (Thyme) Extract, *Cinnamomum Zeylanicum (Cinnamon) Bark Extract, *Rosmarinus Officinalis (Rosemary) Leaf Extract, Lavandula Angustifolia (Lavender) Flower Extract, Hydrastis Canadensis (Goldenseal) Extract.",
      mayContain: "Mica (CI 77019), Titanium Dioxide (CI 77891), Iron Oxide (CI 77491, 77492, 77499)."
    }
  ];

  /* Simple line icons, one per product type (decorative). */
  var ICONS = {
    jar: '<rect x="17" y="18" width="30" height="10" rx="3"/><path d="M19 28h26v20a6 6 0 0 1-6 6H25a6 6 0 0 1-6-6V28Z"/><path d="M25 36c2 4 12 4 14 0"/>',
    compact: '<circle cx="32" cy="34" r="19"/><circle cx="32" cy="34" r="12"/><path d="M25 29c2-3 6-4 9-3"/>',
    wand: '<rect x="26" y="6" width="12" height="22" rx="5"/><rect x="24" y="27" width="16" height="31" rx="6"/><path d="M32 34v16"/>',
    mascara: '<rect x="27" y="5" width="10" height="24" rx="5"/><rect x="25" y="28" width="14" height="30" rx="6"/><path d="M29 12h6M29 16h6M29 20h6"/>',
    shadow: '<rect x="12" y="14" width="40" height="40" rx="10"/><circle cx="32" cy="34" r="11"/><path d="M27 30c2-2 5-3 8-2"/>',
    gloss: '<rect x="26" y="4" width="12" height="22" rx="4"/><path d="M24 26h16v26a8 8 0 0 1-16 0V26Z"/><path d="M29 34v12"/>',
    lipstick: '<rect x="22" y="36" width="20" height="22" rx="3"/><rect x="24" y="28" width="16" height="9" rx="2"/><path d="M26 28V18l12-7v17"/>'
  };

  var ACCENT = { Face: "face", Eyes: "eyes", Lips: "lips" };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function icon(key) {
    return '<svg class="tc-icon" viewBox="0 0 64 64" aria-hidden="true">' + (ICONS[key] || ICONS.jar) + "</svg>";
  }

  /* opts: { logo: "path/logo.webp", qr: "path/qr.svg" } */
  function front(c, opts) {
    var shades = (c.shades || []).filter(Boolean);
    var accent = ACCENT[c.category] || "face";
    return '<div class="tc-card tc-front tc-' + accent + '">' +
      '<div class="tc-bg"></div>' +
      '<div class="tc-mark" aria-hidden="true">' + icon(c.icon) + "</div>" +
      '<div class="tc-trim">' +
        '<div class="tc-top">' +
          '<img class="tc-logo" src="' + esc(opts.logo) + '" alt="Tazzy">' +
          '<div class="tc-badge">' + icon(c.icon) + "</div>" +
        "</div>" +
        '<p class="tc-kicker">Ingredient Card' + (c.category ? " · " + esc(c.category) : "") + "</p>" +
        '<h2 class="tc-name">' + esc(c.name || "Product Name") + "</h2>" +
        '<p class="tc-label">' + (shades.length === 1 ? "Shade" : "Shades") + "</p>" +
        '<ul class="tc-shades">' + shades.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>" +
        '<p class="tc-tagline">' + UNIVERSAL.tagline[0] + " " + UNIVERSAL.tagline[1] + " <em>" + UNIVERSAL.tagline[2] + "</em></p>" +
        '<div class="tc-qr">' +
          '<img src="' + esc(opts.qr) + '" alt="QR code: Tazzy ingredient guide">' +
          "<div><p class=\"tc-qr-title\">" + UNIVERSAL.qrTitle + "</p><p>" + UNIVERSAL.qrText + "</p></div>" +
        "</div>" +
        '<div class="tc-info">' +
          '<p class="tc-info-title">' + UNIVERSAL.infoTitle + "</p>" +
          "<p>" + UNIVERSAL.infoText + "</p>" +
          "<p>" + UNIVERSAL.distributor + "<br>" + UNIVERSAL.address + " · " + UNIVERSAL.website + "</p>" +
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
          '<p>' + esc(c.name || "Product Name") + "</p>" +
        "</div>" +
        '<div class="tc-ing-wrap"><div class="tc-ing-inner">' +
          '<p class="tc-ing">' + keep(c.ingredients || "") + "</p>" +
          (c.mayContain ? '<p class="tc-ing tc-may"><b>May Contain (+/-):</b> ' + keep(c.mayContain) + "</p>" : "") +
          (showNote ? '<p class="tc-ing tc-note">' + esc(c.footnoteText || UNIVERSAL.footnote) + "</p>" : "") +
        "</div></div>" +
        '<div class="tc-back-foot"><img src="' + esc(opts.logo) + '" alt=""><span>' + UNIVERSAL.website + "</span></div>" +
      "</div>" +
      '<div class="tc-guides" aria-hidden="true"><i class="g-trim"></i><i class="g-safe"></i></div>' +
    "</div>";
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

  global.TazzyCards = { CARDS: CARDS, UNIVERSAL: UNIVERSAL, front: front, back: back, fit: fit, fill: fill, esc: esc };
})(window);
