/* =========================================================
   OCEAN v5 — furniture home behaviours ("Lagoon")
   1. Room slider (hero): full-width crossfade with a slow zoom, autoplay,
      tabs, arrows, pause, swipe and keyboard. Pauses on hover/focus and
      when off screen. Respects reduced motion.
   2. Featured product: pick a fabric (photo changes) and a wood finish,
      then add that exact variant to the cart.
   3. Reveal-on-scroll for v5-only blocks.
   ========================================================= */
(function () {
  'use strict';
  var U = window.OceanUI || {};
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  /* ---------- 1. Room slider ---------- */
  var rh = $('[data-rh]');
  if (rh) {
    var slides = $$('.rh__slide', rh), tabs = $$('[data-rh-go]', rh), now = $('[data-rh-now]', rh);
    var playBtn = $('[data-rh-play]', rh), MS = +rh.dataset.ms || 6500;
    var i = 0, timer = null, playing = !reduce, held = false, visible = true;
    rh.style.setProperty('--rh-ms', MS + 'ms');

    function load(s) { var im = $('.rh__img', s); if (im && im.loading === 'lazy') im.loading = 'eager'; }
    function go(n, user) {
      n = (n + slides.length) % slides.length;
      if (n === i && !user) return;
      slides.forEach(function (s, k) {
        var on = k === n;
        s.classList.toggle('is-active', on);
        s.classList.toggle('is-leaving', k === i && !on);
        if (on) { s.removeAttribute('aria-hidden'); s.removeAttribute('inert'); } else { s.setAttribute('aria-hidden', 'true'); s.setAttribute('inert', ''); }
      });
      tabs.forEach(function (t, k) { var on = k === n; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
      i = n;
      if (now) now.textContent = ('0' + (n + 1)).slice(-2);
      load(slides[(n + 1) % slides.length]);
      restart();
    }
    function restart() {
      clearTimeout(timer);
      /* restart the tab progress animation */
      rh.classList.remove('is-running'); void rh.offsetWidth;
      if (playing && !held && visible) { rh.classList.add('is-running'); timer = setTimeout(function () { go(i + 1); }, MS); }
    }
    function setPlaying(p) {
      playing = p;
      rh.classList.toggle('is-paused', !p);
      if (playBtn) playBtn.setAttribute('aria-label', p ? 'Pause slideshow' : 'Play slideshow');
      restart();
    }
    slides.forEach(function (s, k) { if (k) s.setAttribute('inert', ''); });
    tabs.forEach(function (t, k) {
      t.tabIndex = k ? -1 : 0;
      t.addEventListener('click', function () { go(k, true); });
      t.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return; e.preventDefault(); go(i + d, true); tabs[i].focus();
      });
    });
    $$('[data-rh-step]', rh).forEach(function (b) { b.addEventListener('click', function () { go(i + +b.dataset.rhStep, true); }); });
    if (playBtn) playBtn.addEventListener('click', function () { setPlaying(!playing); });
    rh.addEventListener('mouseenter', function () { held = true; restart(); });
    rh.addEventListener('mouseleave', function () { held = false; restart(); });
    rh.addEventListener('focusin', function () { held = true; restart(); });
    rh.addEventListener('focusout', function (e) { if (!rh.contains(e.relatedTarget)) { held = false; restart(); } });
    var x0 = null;
    rh.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    rh.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1), true); x0 = null; });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; restart(); }, { threshold: 0.25 }).observe(rh);
    document.addEventListener('visibilitychange', function () { visible = !document.hidden; restart(); });
    rh.classList.add('is-ready');
    setPlaying(playing);
    load(slides[1]);
  }

  /* ---------- 2. Featured product: fabric + wood ---------- */
  var ffp = $('[data-ffp]');
  if (ffp) {
    var D = window.OCEAN, id = +ffp.dataset.id, p = D && D.PRODUCTS.filter(function (x) { return x.id === id; })[0];
    var sel = { fab: 'forest', wood: 'Natural oak' };
    var WOOD = { 'Natural oak': '#C9A274', 'Walnut': '#6B4A33', 'Black ash': '#2E2A27' };
    var qIn = $('[data-ffp-q]', ffp);
    function paint() {
      $$('[data-ffp-img]', ffp).forEach(function (im) { var on = im.dataset.ffpImg === sel.fab; im.classList.toggle('is-on', on); if (on && im.loading === 'lazy') im.loading = 'eager'; });
      $$('[data-ffp-fab]', ffp).forEach(function (b) { var on = b.dataset.ffpFab === sel.fab; b.classList.toggle('is-on', on); b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
      $$('[data-ffp-wood]', ffp).forEach(function (b) { var on = b.dataset.ffpWood === sel.wood; b.classList.toggle('is-on', on); b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
      var fabLabel = D && D.METALS[sel.fab] ? D.METALS[sel.fab].label : sel.fab;
      $$('[data-ffp-fab-label], [data-ffp-fab-name]', ffp).forEach(function (el) { el.textContent = fabLabel; });
      $$('[data-ffp-wood-label], [data-ffp-wood-name]', ffp).forEach(function (el) { el.textContent = sel.wood; });
      var fsw = $('[data-ffp-fab-sw]', ffp); if (fsw && D) fsw.style.background = D.METALS[sel.fab].hex;
      var wsw = $('[data-ffp-wood-sw]', ffp); if (wsw) wsw.style.setProperty('--wood', WOOD[sel.wood]);
    }
    function radios(attr, key) {
      var group = $$('[' + attr + ']', ffp);
      group.forEach(function (b, k) {
        b.addEventListener('click', function () { sel[key] = b.getAttribute(attr); paint(); });
        b.addEventListener('keydown', function (e) {
          var d = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : (e.key === 'ArrowLeft' || e.key === 'ArrowUp') ? -1 : 0;
          if (!d) return; e.preventDefault();
          var nb = group[(k + d + group.length) % group.length]; sel[key] = nb.getAttribute(attr); paint(); nb.focus();
        });
      });
    }
    radios('data-ffp-fab', 'fab'); radios('data-ffp-wood', 'wood');
    function clampQ() { var v = Math.max(1, Math.min(5, parseInt(qIn.value, 10) || 1)); qIn.value = v; return v; }
    $('[data-ffp-dec]', ffp).addEventListener('click', function () { qIn.value = clampQ() - 1; clampQ(); });
    $('[data-ffp-inc]', ffp).addEventListener('click', function () { qIn.value = clampQ() + 1; clampQ(); });
    qIn.addEventListener('change', clampQ);
    $('[data-ffp-add]', ffp).addEventListener('click', function () {
      if (U.addToCart && p) U.addToCart(p.id, clampQ(), { metal: sel.fab, size: sel.wood });
    });
    $('[data-ffp-samples]', ffp).addEventListener('click', function () {
      if (U.toast) U.toast('Free swatches ordered: Forest velvet, Rust weave and Cream leather');
    });
    paint();
  }

  /* ---------- 3. Reveal v5-only blocks ---------- */
  var rv = $$('.fcat__item, .ffp__stage, .ffp__info, .gtile');
  rv.forEach(function (el, k) { el.classList.add('reveal'); el.style.transitionDelay = ((k % 3) * 90) + 'ms'; });
  if (!('IntersectionObserver' in window) || reduce) { rv.forEach(function (el) { el.classList.add('is-in'); }); return; }
  var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('is-in'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
  rv.forEach(function (el) { io.observe(el); });
})();
