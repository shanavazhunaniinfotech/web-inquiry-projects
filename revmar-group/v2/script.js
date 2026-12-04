// Concept B interactions: intro reveal, compounding bars, parallax panorama, scroll gauge.
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // staggered headline words
  document.querySelectorAll('.hero__title .w').forEach(function (w, i) {
    w.style.transitionDelay = (0.08 * i) + 's';
  });
  requestAnimationFrame(function () { setTimeout(function () { root.classList.add('is-ready'); }, 60); });

  var nav = document.getElementById('nav');
  var pano = document.getElementById('panoImg');
  var bars = document.getElementById('bars');

  // compounding bars: each grows in sequence
  if (bars) {
    bars.querySelectorAll('span').forEach(function (b, i) { b.style.transitionDelay = (0.06 * i) + 's'; });
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add(e.target === bars ? 'on' : 'in');
        io.unobserve(e.target);
      });
    }, { threshold: 0.2 });
    if (bars) io.observe(bars);
    document.querySelectorAll('.row-item').forEach(function (r) { io.observe(r); });
  } else {
    if (bars) bars.classList.add('on');
    document.querySelectorAll('.row-item').forEach(function (r) { r.classList.add('in'); });
  }

  // gauge tracks which stall point is in the middle of the viewport
  var rows = [].slice.call(document.querySelectorAll('.row-item'));
  var num = document.getElementById('gaugeNum');
  var segs = [].slice.call(document.querySelectorAll('#gauge i'));
  function updateGauge() {
    var mid = window.innerHeight * 0.5, cur = 1;
    rows.forEach(function (r) {
      var t = r.getBoundingClientRect().top;
      if (t < mid) cur = +r.dataset.i;
      r.classList.remove('active');
    });
    if (rows[cur - 1]) rows[cur - 1].classList.add('active');
    if (num) num.textContent = ('0' + cur).slice(-2);
    segs.forEach(function (s, i) { s.classList.toggle('on', i < cur); });
  }

  function onScroll() {
    var y = window.scrollY;
    if (nav) nav.classList.toggle('scrolled', y > 10);
    if (pano && !reduce) {
      var r = pano.parentNode.getBoundingClientRect();
      pano.style.transform = 'translate3d(0,' + (r.top * -0.12) + 'px,0)';
    }
    updateGauge();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
