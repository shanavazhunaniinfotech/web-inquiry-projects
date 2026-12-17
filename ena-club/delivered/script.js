(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var phone = $("[data-phone]");

  function dubai() { var d = new Date(); return new Date(d.getTime() + d.getTimezoneOffset() * 60000 + 4 * 3600000); }
  var h = dubai().getHours();
  $("[data-greet]").innerHTML = (h < 12 ? "Good morning." : h < 17 ? "Good afternoon." : "Good evening.") + "<br>Your day starts here.";

  function show(name) {
    $$(".scr", phone).forEach(function (s) { s.classList.toggle("is-on", s.dataset.scr === name); });
    var tab = name === "done" ? "book" : name;
    $$(".tabbar button", phone).forEach(function (b) { b.classList.toggle("is-on", b.dataset.tab === tab); });
  }
  $$("[data-tab]", phone).forEach(function (b) { b.addEventListener("click", function () { show(b.dataset.tab); }); });
  $$("[data-go]", phone).forEach(function (b) {
    b.addEventListener("click", function () {
      if (b.dataset.act) pick("act", b.dataset.act);
      show(b.dataset.go);
    });
  });

  /* dates */
  var days = $("[data-days]"), names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], now = dubai();
  for (var k = 0; k < 4; k++) {
    var d = new Date(now.getTime() + k * 864e5), b = document.createElement("button");
    b.type = "button"; b.textContent = k === 0 ? "Today" : k === 1 ? "Tomorrow" : names[d.getDay()] + " " + d.getDate();
    if (k === 1) b.className = "is-on"; days.appendChild(b);
  }

  /* chip groups */
  var titles = { "Padel court": "Book a court", "Studio class": "Book a class", "Massage": "Book a treatment", "Table for two": "Book a table" };
  function pick(group, label) {
    $$('[data-g="' + group + '"] button', phone).forEach(function (x) { x.classList.toggle("is-on", x.textContent === label); });
    if (group === "act") $("[data-book-title]").textContent = titles[label] || "Book";
  }
  $$("[data-g]", phone).forEach(function (g) {
    $$("button", g).forEach(function (b) { b.addEventListener("click", function () { if (!b.disabled) pick(g.dataset.g, b.textContent); }); });
  });
  function val(g) { var b = $('[data-g="' + g + '"] .is-on', phone); return b ? b.textContent : ""; }

  /* confirm */
  $("[data-confirm]").addEventListener("click", function () {
    var act = val("act"), day = val("day"), time = val("time"), dur = val("dur");
    $("[data-done-t]").textContent = act + " confirmed.";
    $("[data-done-s]").textContent = day + " · " + time + " · " + dur;
    var li = document.createElement("li");
    li.innerHTML = "<b>" + act + "</b><span>" + day + " · " + time + " · " + dur + "</span><em>Change or cancel</em>";
    $("[data-visits]").insertBefore(li, $("[data-visits]").firstChild);
    $("[data-next]").hidden = false;
    $("[data-next-t]").textContent = act;
    $("[data-next-s]").textContent = day + " at " + time;
    show("done");
  });

  /* concierge toast */
  var toast = $("[data-toast]");
  $("[data-toast-btn]").addEventListener("click", function () { toast.classList.add("on"); setTimeout(function () { toast.classList.remove("on"); }, 2400); });
})();
