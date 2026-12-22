/* Design 4: header, rotating word and dashboard button */
(function () {
  var d = document, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function top() { d.documentElement.classList.toggle('at-top', scrollY < 40); }
  addEventListener('scroll', top, { passive: true }); top();
  var r = d.querySelector('.rotator'), w = [].slice.call(r.children), i = 0;
  function size() { r.style.width = 'calc(' + w[i].offsetWidth + 'px + .28em)'; }
  size(); if (d.fonts && d.fonts.ready) d.fonts.ready.then(size); addEventListener('resize', size);
  if (!reduce) setInterval(function () {
    var o = w[i]; o.classList.remove('is-on'); o.classList.add('is-out'); i = (i + 1) % w.length; w[i].classList.remove('is-out'); w[i].classList.add('is-on'); size(); setTimeout(function () { o.classList.remove('is-out'); }, 600);
  }, 2600);
  /* uses the shared booking basket: 3 places on Fire Safety Awareness */
  d.querySelector('[data-fire]').addEventListener('click', function () { var b = d.createElement('button'); b.dataset.add = 9; b.dataset.n = 3; b.hidden = true; d.body.appendChild(b); b.click(); b.remove(); });
})();
