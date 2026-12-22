/* Designs 1 to 5: the chat button steps back whenever it would touch a button, link or field. */
(function () {
  function start() {
    var l = document.querySelector('.wv-launch'), q = false; if (!l) return;
    function run() {
      q = false; var r = l.getBoundingClientRect(); if (!r.width) return;
      l.classList.toggle('dim-b', [].some.call(document.querySelectorAll('main button,main a,main input,main select,main textarea,footer button,footer a,footer input'), function (e) {
        var b = e.getBoundingClientRect();
        return b.width && b.bottom > r.top - 6 && b.top < r.bottom + 6 && b.right > r.left - 6 && b.left < r.right + 6 && getComputedStyle(e).visibility !== 'hidden';
      }));
    }
    function ask() { if (!q) { q = true; requestAnimationFrame(run); } }
    ['scroll', 'resize', 'click'].forEach(function (n) { addEventListener(n, ask, { passive: true }); });
    addEventListener('load', ask); if (document.fonts) document.fonts.ready.then(ask); ask();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(start, 0); }); else setTimeout(start, 0);
})();
