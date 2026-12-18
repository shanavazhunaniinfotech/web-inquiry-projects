(function () {
  "use strict";
  var T = window.TazzyCards;
  var opts = { logo: "../logo.webp", qr: "qr-ingredients.svg" };
  var grid = document.querySelector("[data-grid]");
  var pdfName = function (c) { return "pdf/tazzy-ingredient-card-" + c.num + "-" + c.id + ".pdf"; };

  grid.innerHTML = T.CARDS.map(function (c) {
    return '<article class="c-item" id="card-' + c.id + '">' +
      '<div class="c-head"><span class="c-num">' + c.num + '</span><h3 class="c-name">' + T.esc(c.name) + '</h3><span class="c-shades">' + T.esc(c.shades.join(", ")) + "</span></div>" +
      '<div class="c-sides">' +
        '<div class="c-side"><div class="tc-view"><div class="tc-scale">' + T.front(c, opts) + "</div></div><small>Front</small></div>" +
        '<div class="c-side"><div class="tc-view"><div class="tc-scale">' + T.back(c, opts) + "</div></div><small>Back</small></div>" +
      "</div>" +
      '<div class="c-foot"><span class="c-fill" data-fill>Ingredient space</span><a class="c-pdf" href="' + pdfName(c) + '" download>Download PDF ↓</a></div>' +
    "</article>";
  }).join("");

  /* scale each card to its column */
  function scaleAll() {
    document.querySelectorAll(".c-side").forEach(function (side) {
      var w = side.clientWidth;
      var z = Math.min(1.1, w / T.W);
      side.querySelector(".tc-view").style.setProperty("--z", z.toFixed(4));
    });
  }
  scaleAll();
  window.addEventListener("resize", scaleAll);
  if ("ResizeObserver" in window) new ResizeObserver(scaleAll).observe(grid);

  function measure() {
    document.querySelectorAll(".c-item").forEach(function (item) {
      var back = item.querySelector(".tc-back");
      var ok = T.fit(back) && T.frontFits(item.querySelector(".tc-front"));
      var pct = Math.round(T.fill(back) * 100);
      item.querySelector("[data-fill]").innerHTML = "Ingredient space used <i><b style=\"width:" + Math.min(100, pct) + "%\"></b></i> " + pct + "%" + (ok ? " ✓" : " ⚠");
    });
  }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(measure);

  /* print guides */
  var btn = document.querySelector("[data-guides]"), key = document.querySelector("[data-guides-key]");
  btn.addEventListener("click", function () {
    var on = document.body.classList.toggle("show-guides");
    btn.setAttribute("aria-pressed", String(on));
    key.hidden = !on;
  });

  /* file list */
  document.querySelector("[data-files]").innerHTML =
    '<li class="all"><a href="pdf/tazzy-ingredient-cards-all.pdf" download>All 7 cards (one PDF) <span>14 pages</span></a></li>' +
    T.CARDS.map(function (c) {
      return '<li><a href="' + pdfName(c) + '" download>' + c.num + " · " + T.esc(c.name) + " <span>PDF · front + back</span></a></li>";
    }).join("") +
    '<li class="all"><a href="pdf/tazzy-print-sheets-4up-all.pdf" download>Print sheets, 4 per page (US Letter) <span>all 7 · 14 pages</span></a></li>' +
    T.CARDS.map(function (c) {
      return '<li><a href="pdf/tazzy-print-sheet-4up-' + c.num + "-" + c.id + '.pdf" download>' + c.num + " · " + T.esc(c.name) + " <span>4 per page · front + back</span></a></li>";
    }).join("") +
    '<li><a href="pdf/tazzy-master-template.pdf" download>Master template, no QR <span>PDF</span></a></li>' +
    '<li><a href="pdf/tazzy-master-template-with-qr.pdf" download>Master template, with QR <span>PDF · for later</span></a></li>' +
    '<li><a href="template/">Editable card template <span>open in browser</span></a></li>';
})();
