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

/* hero: live preview stage that cycles through every demo */
(function () {
  'use strict';
  var hero = document.querySelector('.sc-hero'), stage = document.querySelector('[data-stage]');
  if (!hero || !stage) return;
  var btns = Array.prototype.slice.call(hero.querySelectorAll('[data-pick]'));
  var homes = stage.querySelectorAll('.sc-stage__browser .sc-stage__img');
  var phones = stage.querySelectorAll('.sc-stage__phone .sc-stage__img');
  var link = stage.querySelector('[data-stage-link]'), url = stage.querySelector('[data-stage-url]');
  var name = stage.querySelector('[data-stage-name]'), font = stage.querySelector('[data-stage-font]'), sw = stage.querySelector('[data-stage-swatch]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SLIDE = 5000, current = 0, timer = null, paused = false;
  hero.style.setProperty('--slide', SLIDE / 1000 + 's');

  function show(i) {
    current = (i + btns.length) % btns.length;
    var b = btns[current], d = b.dataset;
    btns.forEach(function (x, n) { var on = n === current; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', String(on)); });
    [homes, phones].forEach(function (list) {
      Array.prototype.forEach.call(list, function (img, n) {
        img.classList.remove('is-on');
        if (n === current) { void img.offsetWidth; img.classList.add('is-on'); }
      });
    });
    homes[current].alt = d.name + ' home page preview';
    link.href = d.key + '/';
    link.setAttribute('aria-label', 'Open the live ' + d.name + ' demo');
    url.textContent = d.url; name.textContent = d.name; font.textContent = d.font;
    var cols = d.colors.split(','), dots = sw.children;
    for (var k = 0; k < dots.length; k++) dots[k].style.background = cols[k] || cols[0];
    stage.style.setProperty('--stage', cols[0]);
  }
  function play() {
    clearInterval(timer);
    if (reduce || paused) { hero.classList.remove('is-playing'); return; }
    hero.classList.remove('is-playing'); void hero.offsetWidth; hero.classList.add('is-playing');
    timer = setInterval(function () { show(current + 1); hero.classList.remove('is-playing'); void hero.offsetWidth; hero.classList.add('is-playing'); }, SLIDE);
  }
  btns.forEach(function (b, n) {
    b.addEventListener('click', function () { show(n); paused = true; play(); });
  });
  /* pause while the visitor looks at the preview, resume when they move away */
  stage.addEventListener('mouseenter', function () { paused = true; play(); });
  stage.addEventListener('mouseleave', function () { paused = false; play(); });
  /* stop when the hero is off screen */
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { if (en[0].isIntersecting) { if (!paused) play(); } else { clearInterval(timer); hero.classList.remove('is-playing'); } }).observe(hero);
  } else play();

  /* count the stat numbers up once */
  var nums = hero.querySelectorAll('[data-count]');
  if (!reduce && nums.length && 'IntersectionObserver' in window) {
    var sio = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (!e.isIntersecting) return; sio.unobserve(e.target);
        var el = e.target, end = +el.dataset.count, t0 = null;
        (function step(t) { t0 = t0 || t; var p = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); })(performance.now());
      });
    }, { threshold: .6 });
    Array.prototype.forEach.call(nums, function (n) { sio.observe(n); });
  }
})();
