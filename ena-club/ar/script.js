(function () {
  "use strict";
  var html = document.documentElement;
  html.classList.remove("no-js");
  function dubai() { var d = new Date(); return new Date(d.getTime() + d.getTimezoneOffset() * 60000 + 4 * 3600000); }
  var h = dubai().getHours(), night = h >= 19 || h < 6;
  function set(n) { night = n; html.classList.toggle("is-night", n); html.classList.toggle("is-day", !n); }
  set(night);
  var open = h >= 6 && h < 23;
  document.querySelector("[data-status]").textContent = open ? "مفتوح الآن حتى 23:00" : "مغلق الآن · نفتح 06:00";
  document.querySelector("[data-mode]").addEventListener("click", function () { set(!night); });

  var f = document.querySelector("[data-form]");
  f.addEventListener("submit", function (e) {
    e.preventDefault(); var ok = true;
    Array.prototype.forEach.call(f.querySelectorAll("input[required]"), function (i) {
      var bad = !i.value.trim() || (i.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value));
      i.classList.toggle("err", bad); if (bad) ok = false;
    });
    if (ok) { document.querySelector("[data-ok]").hidden = false; f.reset(); }
  });
})();
