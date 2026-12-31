/* Version 1: slow parallax on the three large photographs */
(function () {
  document.querySelectorAll('.gift').forEach(function (g, i) { g.style.setProperty('--i', i); });
  if (!window.gsap || MARA.reduce) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.to('.hero-i', { yPercent: 9, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  [['.story-i img', '.story-i'], ['.whole-i', '.whole']].forEach(function (p) {
    gsap.fromTo(p[0], { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: p[1], start: 'top bottom', end: 'bottom top', scrub: true } });
  });
})();
