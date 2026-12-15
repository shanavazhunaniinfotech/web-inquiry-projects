/* =========================================================
   LAGOON — 2027 refresh: home behaviours
   Category rail: endless loop. No auto-scroll; arrows and swipe
   move through the cards and wrap seamlessly from the last back to the first.
   ========================================================= */
(function () {
  'use strict';
  var track = document.getElementById('concern-track');
  if (!track) return; /* home only */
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
  var moving = false, moveTimer = null;
  function progress() { if (bar) bar.style.setProperty('--rp', ((track.scrollLeft % SW) / SW * 455).toFixed(1) + '%'); }
  /* keep the strip inside the first copy of the set; skipped while an arrow is moving it, so the jump cannot cancel the move */
  function wrap() {
    if (!moving) {
      if (track.scrollLeft >= SW) track.scrollLeft -= SW;
      else if (track.scrollLeft < 0) track.scrollLeft += SW;
    }
    progress();
  }
  track.addEventListener('scroll', wrap, { passive: true });

  /* Arrows: step one card in either direction, wrapping seamlessly. Runs before the theme's generic scroller. */
  document.querySelectorAll('[data-scroll="#concern-track"]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopImmediatePropagation(); e.preventDefault();
      var dir = +btn.dataset.dir, step = track.children[1].offsetLeft - track.children[0].offsetLeft;
      moving = true; clearTimeout(moveTimer);
      /* jump to the matching card in the other copy first, so there is always room to move */
      if (dir < 0 && track.scrollLeft < step + 2) track.scrollLeft += SW;
      if (dir > 0 && track.scrollLeft > SW - step - 2) track.scrollLeft -= SW;
      var to = Math.round(track.scrollLeft / step) * step + dir * step;
      track.scrollTo({ left: to, behavior: reduce ? 'auto' : 'smooth' });
      moveTimer = setTimeout(function () { moving = false; wrap(); }, reduce ? 0 : 700);
    }, true);
  });
})();

/* =========================================================
   Size guide pop-up (any page): opens from every "Size guide" link.
   Native <dialog> for focus trapping, Esc to close and backdrop click.
   ========================================================= */
(function () {
  'use strict';
  var dlg = null;
  var RINGS = [['4', 'H½', '47', '14.9', '46.8'], ['5', 'J½', '49', '15.7', '49.3'], ['6', 'L½', '52', '16.5', '51.9'], ['7', 'N½', '54', '17.3', '54.4'], ['8', 'P½', '57', '18.2', '57.0'], ['9', 'R½', '59', '19.0', '59.5'], ['10', 'T½', '62', '19.8', '62.1']];
  var CHAINS = [['40 cm', 'Choker to collarbone', '16″'], ['42 cm', 'Sits on the collarbone', '16.5″'], ['45 cm', 'Just below the collarbone', '18″'], ['50 cm', 'Above the neckline', '20″']];
  function build() {
    dlg = document.createElement('dialog');
    dlg.className = 'sg';
    dlg.setAttribute('aria-labelledby', 'sg-title');
    dlg.innerHTML =
      '<div class="sg__head"><div><p class="eyebrow">Find your fit</p><h2 class="sg__title" id="sg-title">Size guide</h2></div><button type="button" class="sg__x" data-sg-close aria-label="Close size guide"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div>' +
      '<div class="sg__tabs" role="tablist"><button type="button" role="tab" class="sg__tab is-on" aria-selected="true" data-sg-tab="rings">Rings</button><button type="button" role="tab" class="sg__tab" aria-selected="false" data-sg-tab="chains">Necklaces</button><button type="button" role="tab" class="sg__tab" aria-selected="false" data-sg-tab="measure">How to measure</button></div>' +
      '<div class="sg__panel" data-sg-panel="rings"><div class="sg__table-wrap"><table class="sg__table"><caption class="visually-hidden">Ring size conversion</caption><thead><tr><th scope="col">US</th><th scope="col">UK</th><th scope="col">EU</th><th scope="col">Diameter (mm)</th><th scope="col">Circumference (mm)</th></tr></thead><tbody>' +
        RINGS.map(function (r) { return '<tr><td><strong>' + r[0] + '</strong></td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td><td>' + r[4] + '</td></tr>'; }).join('') + '</tbody></table></div>' +
        '<p class="sg__tip"><strong>Between sizes?</strong> Go up half a size for wide bands. Resizing is free within 60 days.</p></div>' +
      '<div class="sg__panel" data-sg-panel="chains" hidden><ul class="sg__chains">' + CHAINS.map(function (c, i) { return '<li><span class="sg__len" style="--w:' + (40 + i * 18) + '%"></span><div><strong>' + c[0] + ' <span>(' + c[2] + ')</span></strong><p>' + c[1] + '</p></div></li>'; }).join('') + '</ul><p class="sg__tip">Every chain has an extra ring at 2 cm shorter, so you get two lengths in one.</p></div>' +
      '<div class="sg__panel" data-sg-panel="measure" hidden><ol class="sg__steps"><li><strong>Wrap</strong><p>Wrap a strip of paper around the base of your finger.</p></li><li><strong>Mark</strong><p>Mark where the paper overlaps, then measure the length in mm.</p></li><li><strong>Match</strong><p>Find that number in the circumference column of the ring chart.</p></li></ol><p class="sg__tip">Measure at the end of the day when fingers are warm. <a href="' + (document.querySelector('link[href$="refresh.css"]').getAttribute('href').replace('refresh.css', '')) + 'page/#size-guide">Read the full guide</a></p></div>' +
      '<div class="sg__foot"><span>Not sure? We’ll send a free ring sizer.</span><button type="button" class="btn btn--primary" data-sg-close>Got it</button></div>';
    document.body.appendChild(dlg);
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg || e.target.closest('[data-sg-close]')) { dlg.close(); return; }
      var t = e.target.closest('[data-sg-tab]'); if (!t) return;
      dlg.querySelectorAll('[data-sg-tab]').forEach(function (x) { var on = x === t; x.classList.toggle('is-on', on); x.setAttribute('aria-selected', String(on)); });
      dlg.querySelectorAll('[data-sg-panel]').forEach(function (pn) { pn.hidden = pn.dataset.sgPanel !== t.dataset.sgTab; });
    });
  }
  function open(tab) {
    if (!dlg) build();
    var t = dlg.querySelector('[data-sg-tab="' + (tab || 'rings') + '"]'); if (t) t.click();
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('.opt__guide, [data-size-guide]');
    if (!a) return;
    e.preventDefault();
    open(a.dataset.sizeGuide || (/cm/.test((a.closest('.opt') || document.body).textContent) ? 'chains' : 'rings'));
  });
  window.LagoonSizeGuide = open;
})();

/* =========================================================
   Other sliders (reviews and similar): arrows move one card at a time
   and loop from the last card back to the first, and the other way round.
   ========================================================= */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-scroll]');
    if (!btn || btn.dataset.scroll === '#concern-track') return;
    var track = document.querySelector(btn.dataset.scroll);
    if (!track || track.children.length < 2) return;
    e.stopImmediatePropagation(); e.preventDefault();
    var dir = +btn.dataset.dir;
    var step = track.children[1].offsetLeft - track.children[0].offsetLeft;
    var max = track.scrollWidth - track.clientWidth;
    var to;
    if (dir > 0 && track.scrollLeft >= max - 4) to = 0;
    else if (dir < 0 && track.scrollLeft <= 4) to = max;
    else to = Math.max(0, Math.min(max, Math.round(track.scrollLeft / step) * step + dir * step));
    track.scrollTo({ left: to, behavior: reduce ? 'auto' : 'smooth' });
  }, true);
})();

/* =========================================================
   FAQ lists (any page): only one answer open at a time,
   with a smooth open and close. Runs before the older handlers.
   ========================================================= */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EASE = 'cubic-bezier(.2,.7,.1,1)', MS = 360;
  function group(d) { return d.parentElement ? Array.prototype.filter.call(d.parentElement.children, function (x) { return x.tagName === 'DETAILS' && x !== d; }) : []; }
  function animate(d, open) {
    var s = d.querySelector('summary');
    if (d._anim) d._anim.cancel();
    if (reduce || !d.animate) { d.open = open; return; }
    var start = d.offsetHeight, end;
    d.style.overflow = 'hidden';
    if (open) { d.open = true; end = d.offsetHeight; }
    else { end = s.offsetHeight + (d.offsetHeight - d.clientHeight); d.classList.add('is-closing'); }
    var a = d._anim = d.animate({ height: [start + 'px', end + 'px'] }, { duration: MS, easing: EASE });
    a.onfinish = function () { if (!open) d.open = false; d.classList.remove('is-closing'); d.style.overflow = ''; d._anim = null; };
    a.oncancel = function () { d.classList.remove('is-closing'); d.style.overflow = ''; d._anim = null; };
  }
  document.addEventListener('click', function (e) {
    var s = e.target.closest && e.target.closest('summary');
    if (!s) return;
    var d = s.parentElement;
    if (!d || d.tagName !== 'DETAILS' || !d.closest('[class*="faq"]')) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var opening = !d.open || d.classList.contains('is-closing');
    if (opening) group(d).forEach(function (x) { if (x.open && !x.classList.contains('is-closing')) animate(x, false); });
    animate(d, opening);
  }, true);
  /* start with at most one answer open */
  document.querySelectorAll('[class*="faq"] details[open]').forEach(function (d) { group(d).forEach(function (x) { if (x.open) x.open = false; }); });
})();
