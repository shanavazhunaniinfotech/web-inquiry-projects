/* Lagoon theme showcase: hover-to-scroll previews + store-type filter */
(function () {
  'use strict';
  var cards = Array.prototype.slice.call(document.querySelectorAll('.sc-card'));
  var touch = window.matchMedia('(hover: none)').matches;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* how far each screenshot scrolls inside its frame, and how long it takes (constant speed) */
  function measure(card) {
    var frame = card.querySelector('.sc-frame'), img = frame && frame.querySelector('img');
    if (!img) return;
    var h = img.getBoundingClientRect().height || (frame.clientWidth * img.getAttribute('height') / img.getAttribute('width'));
    var shift = Math.max(0, h - frame.clientHeight);
    img.style.setProperty('--shift', shift + 'px');
    /* about 220px a second: slow enough to read each section as it passes */
    img.style.setProperty('--dur', Math.max(5, shift / 220).toFixed(2) + 's');
    img.style.setProperty('--back', Math.min(1.8, Math.max(.8, shift / 2000)).toFixed(2) + 's');
  }
  function measureAll() { cards.forEach(measure); }
  measureAll();
  window.addEventListener('resize', measureAll);
  cards.forEach(function (c) { var img = c.querySelector('img'); if (img && !img.complete) img.addEventListener('load', function () { measure(c); }); });

  /* phones: no hover, so the page scrolls by itself while the card is in the middle of the screen */
  if (touch && !reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { e.target.classList.toggle('is-auto', e.isIntersecting); });
    }, { rootMargin: '-35% 0px -35% 0px' });
    cards.forEach(function (c) { io.observe(c); });
  }

  /* filter by store type (applies to every row) */
  var chips = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  var empty = document.querySelector('[data-empty]');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.dataset.filter;
      chips.forEach(function (c) { var on = c === chip; c.classList.toggle('is-active', on); c.setAttribute('aria-pressed', String(on)); });
      var shown = 0;
      cards.forEach(function (c) {
        var ok = f === 'all' || c.dataset.niche === f;
        c.hidden = !ok;
        if (ok && c.closest('.sc-grid--homes')) shown++;
      });
      if (empty) empty.hidden = shown > 0;
      measureAll();
    });
  });

  /* highlight the template tab for the section in view */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.sc-tabs a'));
  if (tabs.length && 'IntersectionObserver' in window) {
    var tio = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (!e.isIntersecting) return;
        tabs.forEach(function (t) { var on = t.getAttribute('href') === '#' + e.target.id; t.classList.toggle('is-active', on); if (on && t.parentNode.parentNode.scrollWidth > t.parentNode.parentNode.clientWidth) t.parentNode.parentNode.scrollLeft = t.offsetLeft - 16; });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    tabs.forEach(function (t) { var s = document.querySelector(t.getAttribute('href')); if (s) tio.observe(s); });
  }
})();
