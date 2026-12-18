(function () {
  "use strict";
  var T = window.TazzyCards;
  var opts = { logo: "../../logo.webp", qr: "../qr-ingredients.svg" };
  var form = document.querySelector("[data-form]");
  var start = document.querySelector("[data-start]");
  var viewF = document.querySelector("[data-view-front]"), viewB = document.querySelector("[data-view-back]");
  var fitBox = document.querySelector("[data-fit]");
  var printArea = document.querySelector("[data-print-area]");
  var KEY = "tazzy-card-template-v2";

  T.CARDS.forEach(function (c) {
    var o = document.createElement("option");
    o.value = c.id; o.textContent = "Copy of " + c.name;
    start.appendChild(o);
  });

  function read() {
    var f = form.elements;
    return {
      name: f.name.value.trim(),
      category: f.category.value,
      version: f.version.value,
      shades: f.shades.value.split(",").map(function (s) { return s.trim(); }).filter(Boolean),
      ingredients: f.ingredients.value.trim(),
      mayContain: f.mayContain.value.trim(),
      footnote: f.footnote.checked
    };
  }
  function write(c) {
    var f = form.elements;
    f.name.value = c.name || "";
    f.category.value = c.category || "Face";
    f.version.value = c.version || "";
    f.shades.value = (c.shades || []).join(", ");
    f.ingredients.value = c.ingredients || "";
    f.mayContain.value = c.mayContain || "";
    f.footnote.checked = c.footnote !== false;
  }

  function scale() {
    [viewF, viewB].forEach(function (v) {
      var w = v.parentElement.clientWidth;
      v.style.setProperty("--z", Math.min(1.1, w / T.W).toFixed(4));
    });
  }

  function render() {
    var c = read();
    var o = { logo: opts.logo, qr: opts.qr, showQr: c.version === "qr" };
    var shown = Object.assign({}, c, {
      name: c.name || "Product Name",
      shades: c.shades.length ? c.shades : ["Shade name"],
      ingredients: c.ingredients || "Paste the full ingredient declaration here, exactly as it appears on your formula sheet."
    });
    viewF.innerHTML = '<div class="tc-scale">' + T.front(shown, o) + "</div>";
    viewB.innerHTML = '<div class="tc-scale">' + T.back(shown, o) + "</div>";
    lastShown = shown; lastOpts = o;
    printArea.innerHTML = singleHTML(shown, o);
    scale();
    check();
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
  }

  var lastShown = null, lastOpts = null;
  function singleHTML(c, o) {
    return '<section class="page">' + T.front(c, o) + '</section><section class="page">' + T.back(c, o) + "</section>";
  }
  /* the print area is hidden on screen, so copy the preview's line-spacing fit to it */
  function copyTight(previewBack) {
    var cls = ["tc-tight-1", "tc-tight-2"].filter(function (k) { return previewBack.classList.contains(k); });
    printArea.querySelectorAll(".tc-back").forEach(function (b) {
      b.classList.remove("tc-tight-1", "tc-tight-2");
      cls.forEach(function (k) { b.classList.add(k); });
    });
  }

  function check() {
    var back = viewB.querySelector(".tc-back");
    var front = viewF.querySelector(".tc-front");
    if (!T.frontFits(front)) {
      fitBox.className = "fit bad";
      fitBox.innerHTML = "<i><b style=\"width:100%\"></b></i><span>The product name or shades are too long for the front. Please shorten them.</span>";
      return;
    }
    var ok = T.fit(back);
    copyTight(back);
    var pct = Math.round(T.fill(back) * 100);
    fitBox.className = "fit " + (!ok ? "bad" : pct > 92 ? "warn" : "ok");
    fitBox.innerHTML = '<i><b style="width:' + Math.min(100, pct) + '%"></b></i><span>' +
      (!ok ? "Too long for one card at the minimum text size (1/16 in). The text is never shrunk below that size, so please get in touch and I'll adjust the layout."
           : pct > 92 ? "Fits, but it's nearly full (" + pct + "% of the space)."
           : "Fits at the required text size: " + pct + "% of the ingredient space used.") + "</span>";
  }

  form.addEventListener("input", render);
  form.addEventListener("change", render);
  start.addEventListener("change", function () {
    var c = T.CARDS.filter(function (x) { return x.id === start.value; })[0];
    write(c ? c : { category: "Face" });
    render();
  });
  document.querySelector("[data-reset]").addEventListener("click", function () {
    start.value = ""; write({ category: "Face" }); render(); form.elements.name.focus();
  });
  document.querySelectorAll("[data-print]").forEach(function (b) {
    b.addEventListener("click", function () {
      var name = read().name || "new-product";
      var prev = document.title;
      document.title = "tazzy-ingredient-card-" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      window.print();
      setTimeout(function () { document.title = prev; }, 500);
    });
  });
  var sheetPage = document.createElement("style");
  sheetPage.textContent = "@page { size: 11in 8.5in; margin: 0; }";
  document.querySelectorAll("[data-print-sheet]").forEach(function (b) {
    b.addEventListener("click", function () {
      if (!lastShown) return;
      var name = read().name || "new-product";
      var prev = document.title;
      printArea.innerHTML = T.sheet(lastShown, "front", lastOpts) + T.sheet(lastShown, "back", lastOpts);
      copyTight(viewB.querySelector(".tc-back"));
      document.head.appendChild(sheetPage);
      document.title = "tazzy-print-sheet-4up-" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      window.print();
      setTimeout(function () {
        document.title = prev;
        sheetPage.remove();
        printArea.innerHTML = singleHTML(lastShown, lastOpts);
        copyTight(viewB.querySelector(".tc-back"));
      }, 500);
    });
  });
  window.addEventListener("resize", scale);

  var saved = null;
  try { saved = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
  write(saved || T.CARDS[0]);
  if (!saved) start.value = T.CARDS[0].id;
  render();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(check);
})();
