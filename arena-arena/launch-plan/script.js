(function () {
  'use strict';

  // ---------- checklist with saved progress ----------
  var KEY = 'arena-launch-checks';
  var boxes = Array.prototype.slice.call(document.querySelectorAll('.js-check'));
  var countEl = document.querySelector('.js-count');
  var bar = document.querySelector('.js-meter');
  var meter = document.querySelector('.meter');
  var CIRC = 2 * Math.PI * 52;
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}

  function update() {
    var done = 0;
    boxes.forEach(function (b) {
      var item = b.closest('.check');
      if (b.checked) done++;
      if (item) item.classList.toggle('is-done', b.checked);
    });
    if (countEl) countEl.textContent = done;
    if (bar) bar.style.strokeDashoffset = CIRC * (1 - done / boxes.length);
    if (meter) meter.classList.toggle('is-done', done === boxes.length);
  }

  boxes.forEach(function (b) {
    b.checked = !!saved[b.dataset.key];
    b.addEventListener('change', function () {
      saved[b.dataset.key] = b.checked;
      try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
      update();
    });
  });
  if (bar) bar.style.strokeDasharray = CIRC;
  update();

  // ---------- save as PDF: open every item first ----------
  var details = Array.prototype.slice.call(document.querySelectorAll('.check details'));
  var openBefore = [];
  window.addEventListener('beforeprint', function () {
    openBefore = details.map(function (d) { return d.open; });
    details.forEach(function (d) { d.open = true; });
  });
  window.addEventListener('afterprint', function () {
    details.forEach(function (d, i) { d.open = openBefore[i]; });
  });
  var printBtn = document.querySelector('.js-print');
  if (printBtn) printBtn.addEventListener('click', function () { window.print(); });

  // ---------- active nav link ----------
  var links = Array.prototype.slice.call(document.querySelectorAll('.hdr__nav a'));
  if ('IntersectionObserver' in window) {
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle('is-on', a.getAttribute('href') === '#' + en.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) {
      var t = document.querySelector(a.getAttribute('href'));
      if (t) navIO.observe(t);
    });

    // ---------- gentle reveal ----------
    var targets = document.querySelectorAll('.sec__head, .host, .split, .avv__copy, .avv__table, .check, .tl, .close, .summary');
    var rvIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); rvIO.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    Array.prototype.forEach.call(targets, function (el, i) {
      el.classList.add('rv');
      el.style.transitionDelay = (i % 4) * 60 + 'ms';
      rvIO.observe(el);
    });
  }
})();
