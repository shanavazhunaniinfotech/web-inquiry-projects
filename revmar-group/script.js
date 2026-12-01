// Reveal-on-scroll + draws the compound curve when the hero visual enters view.
(function () {
  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('is-in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  els.forEach(function (el, i) {
    if (el.classList.contains('stall')) el.style.transitionDelay = (i % 3) * 0.08 + 's';
    io.observe(el);
  });

  // subtle parallax on the hero photo
  var photo = document.querySelector('.hero__photo');
  if (photo && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('scroll', function () {
      var y = Math.min(window.scrollY, 900);
      photo.style.translate = '0 ' + (y * 0.08) + 'px';
    }, { passive: true });
  }
})();
