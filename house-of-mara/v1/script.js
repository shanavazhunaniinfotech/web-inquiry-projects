/* Version 1: promotional hero slider with autoplay, pause, arrows, dots and swipe */
(function () {
  var box = document.querySelector('.slider'), sl = [].slice.call(box.querySelectorAll('.sl')), dots = [].slice.call(box.querySelectorAll('.dots button')), stop = document.querySelector('#slS');
  var cur = 0, timer, paused = MARA.reduce, x0 = null;
  function go(n) {
    cur = (n + sl.length) % sl.length;
    sl.forEach(function (s, i) { s.classList.toggle('on', i === cur); s.inert = i !== cur; });
    dots.forEach(function (d, i) { if (i === cur) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
    box.dataset.tone = sl[cur].classList.contains('dk') ? 'dk' : 'lt'; run();
  }
  function run() { clearInterval(timer); if (!paused) timer = setInterval(function () { if (!document.hidden && !box.matches(':hover,:focus-within') && scrollY < 600 && !document.querySelector('.cart.on,.menu.on,dialog[open]')) go(cur + 1); }, 6000); }
  function pause(on) { paused = on; box.classList.toggle('paused', on); stop.setAttribute('aria-label', on ? 'Play slides' : 'Pause slides'); run(); }
  document.querySelector('#slP').addEventListener('click', function () { go(cur - 1); }); document.querySelector('#slN').addEventListener('click', function () { go(cur + 1); });
  dots.forEach(function (d, i) { d.addEventListener('click', function () { go(i); }); });
  stop.addEventListener('click', function () { pause(!paused); });
  box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) { if (x0 === null) return; var d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 45) go(cur + (d < 0 ? 1 : -1)); });
  pause(paused); go(0);
})();
