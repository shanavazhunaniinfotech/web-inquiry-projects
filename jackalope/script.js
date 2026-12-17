(function () {
  'use strict';
  var stage = document.querySelector('[data-stage]');
  var device = document.querySelector('.device');
  var screen = document.querySelector('.device__screen');
  var before = document.querySelector('[data-before]');
  var after = document.querySelector('[data-after]');
  var range = document.querySelector('[data-range]');
  var state = { page: 'home', view: 'desktop' };

  function load() {
    var base = 'img/compare/' + state.page + '-' + state.view + '-';
    before.src = base + 'before.jpg';
    after.src = base + 'after.jpg';
    device.dataset.device = state.view;
    screen.scrollTop = 0;
    // warm the cache for the other view of this page
    var other = state.view === 'desktop' ? 'mobile' : 'desktop';
    ['before', 'after'].forEach(function (s) { new Image().src = 'img/compare/' + state.page + '-' + other + '-' + s + '.jpg'; });
  }

  function setPos(pct) {
    pct = Math.max(0, Math.min(100, pct));
    stage.style.setProperty('--pos', pct + '%');
    range.value = Math.round(pct);
  }

  document.querySelectorAll('[data-page], [data-view]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.dataset.page ? 'page' : 'view';
      state[key] = btn.dataset[key];
      btn.parentNode.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-selected', b === btn ? 'true' : 'false'); });
      load();
    });
  });

  var dragging = false;
  function fromEvent(e) {
    var r = stage.getBoundingClientRect();
    setPos((e.clientX - r.left) / r.width * 100);
  }
  stage.addEventListener('pointerdown', function (e) {
    dragging = true;
    fromEvent(e);
    if (e.pointerType === 'mouse') stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove', function (e) { if (dragging) fromEvent(e); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (t) { stage.addEventListener(t, function () { dragging = false; }); });

  range.addEventListener('input', function () { setPos(+range.value); });
  screen.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      setPos(+range.value + (e.key === 'ArrowLeft' ? -5 : 5));
    }
  });

  load();
})();
