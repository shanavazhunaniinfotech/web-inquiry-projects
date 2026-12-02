/* =========================================================
   LAGOON — 2027 refresh: home behaviours
   Category rail: continuous, seamless loop. It drifts on its own,
   pauses on hover, focus or touch, and arrows still step through it.
   Stays still for visitors who prefer reduced motion.
   ========================================================= */
(function () {
  'use strict';
  var track = document.getElementById('concern-track');
  if (!track) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var originals = Array.prototype.slice.call(track.children);
  if (originals.length < 2) return;

  /* Clone the set once so the strip can wrap without a visible jump. Clones are hidden from assistive tech. */
  originals.forEach(function (li) {
    var c = li.cloneNode(true);
    c.setAttribute('aria-hidden', 'true');
    c.classList.remove('reveal'); c.classList.add('is-in'); c.style.transitionDelay = '';
    c.querySelectorAll('a, button').forEach(function (el) { el.setAttribute('tabindex', '-1'); });
    c.querySelectorAll('img').forEach(function (im) { im.removeAttribute('loading'); });
    track.appendChild(c);
  });
  track.classList.add('is-looping');
  setTimeout(function () { originals.forEach(function (li) { li.classList.add('is-in'); }); }, 1200);

  function setWidth() { return track.children[originals.length].offsetLeft - track.children[0].offsetLeft; }
  var SW = setWidth();
  window.addEventListener('resize', function () { SW = setWidth(); }, { passive: true });

  var bar = document.querySelector('[data-rail-progress]');
  function wrap() {
    if (track.scrollLeft >= SW) track.scrollLeft -= SW;
    else if (track.scrollLeft < 0) track.scrollLeft += SW;
    if (bar) bar.style.setProperty('--rp', ((track.scrollLeft % SW) / SW * 455).toFixed(1) + '%');
  }
  track.addEventListener('scroll', wrap, { passive: true });

  /* Drift */
  var paused = reduce, resumeT = null, last = 0, acc = 0, SPEED = 28; /* px per second */
  function pause() { paused = true; clearTimeout(resumeT); }
  function resumeLater(ms) { if (reduce) return; clearTimeout(resumeT); resumeT = setTimeout(function () { paused = false; last = 0; }, ms || 1600); }
  function tick(t) {
    if (!paused && !document.hidden && inView) {
      if (last) {
        acc += SPEED * Math.min(64, t - last) / 1000;
        if (acc >= 1) { var px = Math.floor(acc); acc -= px; track.scrollLeft += px; }
      }
      last = t;
    } else last = 0;
    requestAnimationFrame(tick);
  }
  var inView = true;
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { inView = e[0].isIntersecting; }).observe(track);
  requestAnimationFrame(tick);

  track.addEventListener('mouseenter', pause);
  track.addEventListener('mouseleave', function () { resumeLater(600); });
  track.addEventListener('focusin', pause);
  track.addEventListener('focusout', function () { resumeLater(1200); });
  track.addEventListener('touchstart', pause, { passive: true });
  track.addEventListener('touchend', function () { resumeLater(2200); }, { passive: true });
  track.addEventListener('wheel', function () { pause(); resumeLater(2000); }, { passive: true });

  /* Arrows: step one card in either direction, wrapping seamlessly. Runs before the theme's generic scroller. */
  document.querySelectorAll('[data-scroll="#concern-track"]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopImmediatePropagation(); e.preventDefault();
      pause();
      var dir = +btn.dataset.dir, step = track.children[1].offsetLeft - track.children[0].offsetLeft;
      if (dir < 0 && track.scrollLeft < step) track.scrollLeft += SW;
      if (dir > 0 && track.scrollLeft > SW - step) track.scrollLeft -= SW;
      track.scrollBy({ left: dir * step, behavior: reduce ? 'auto' : 'smooth' });
      resumeLater(3500);
    }, true);
  });
})();
