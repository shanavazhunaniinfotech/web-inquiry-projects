(function () {
  "use strict";
  var html = document.documentElement;
  html.classList.remove("no-js"); html.classList.add("js");

  /* Dubai time (UTC+4) decides day or night */
  function dubai() { var d = new Date(); return new Date(d.getTime() + d.getTimezoneOffset() * 60000 + 4 * 3600000); }
  function tick() {
    var t = dubai(), h = t.getHours(), night = h >= 19 || h < 6;
    html.classList.toggle("is-night", night); html.classList.toggle("is-day", !night);
    document.querySelector("[data-clock]").textContent = ("0" + h).slice(-2) + ":" + ("0" + t.getMinutes()).slice(-2);
    document.querySelector("[data-mode]").textContent = h < 6 ? "Night" : h < 12 ? "Morning" : h < 17 ? "Afternoon" : h < 19 ? "Golden hour" : "Evening";
  }
  tick(); setInterval(tick, 30000);

  requestAnimationFrame(function () { setTimeout(function () { html.classList.add("ready"); }, 120); });

  /* flip + tilt */
  var card = document.querySelector("[data-card]"), inner = document.querySelector("[data-inner]"), shine = document.querySelector("[data-shine]");
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  card.addEventListener("click", function () { card.classList.toggle("is-flipped"); inner.style.transform = ""; });
  if (!reduce && matchMedia("(hover: hover)").matches) {
    card.addEventListener("mousemove", function (e) {
      var r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      var flip = card.classList.contains("is-flipped") ? 180 : 0;
      inner.style.transition = "transform .15s ease-out";
      inner.style.transform = "rotateY(" + (flip + (x - .5) * 18) + "deg) rotateX(" + ((.5 - y) * 14) + "deg)";
      shine.style.setProperty("--sx", (x * 100) + "%"); shine.style.setProperty("--sy", (y * 100) + "%");
    });
    card.addEventListener("mouseleave", function () { inner.style.transition = ""; inner.style.transform = ""; });
  }
  /* gentle float on touch devices */
  if (!reduce && !matchMedia("(hover: hover)").matches) {
    setTimeout(function () { card.classList.add("is-flipped"); setTimeout(function () { card.classList.remove("is-flipped"); }, 1600); }, 1800);
  }
})();
