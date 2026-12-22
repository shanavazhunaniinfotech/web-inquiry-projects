/* Design 6: links such as #uc-leadership and #s-adult open that tab */
(function () {
  function open() {
    var t = /^#(uc|s)-/.test(location.hash) && document.getElementById(location.hash.slice(1));
    if (!t) return;
    t.click();
    var box = t.closest('.sec');
    window.scrollTo({ top: box.getBoundingClientRect().top + window.scrollY - 60 });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href*="#uc-"],a[href*="#s-"]');
    if (a && a.hash === location.hash && a.pathname === location.pathname) { e.preventDefault(); open(); }
  });
  window.addEventListener('hashchange', open);
  window.addEventListener('load', open);
})();
