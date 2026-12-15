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
      if (dir < 0 && track.scrollLeft < step + 2) track.scrollLeft += SW;
      if (dir > 0 && track.scrollLeft > SW - step - 2) track.scrollLeft -= SW;
      var to = Math.round(track.scrollLeft / step) * step + dir * step;
      track.scrollTo({ left: to, behavior: reduce ? 'auto' : 'smooth' });
      moveTimer = setTimeout(function () { moving = false; wrap(); }, reduce ? 0 : 700);
    }, true);
  });
})();


/* =========================================================
   Clothing size guide pop-up: opens from every "Size guide" link
   ([data-size-guide="women" | "men"]). Native <dialog> for focus
   trapping, Esc to close and backdrop click.
   Edit the size tables below.
   ========================================================= */
(function () {
  'use strict';
  var dlg = null;
  /* size, UK, US, EU, bust/chest cm, waist cm, hips cm */
  var WOMEN = [['XS', '6', '2', '34', '80–83', '62–65', '87–90'], ['S', '8', '4', '36', '84–87', '66–69', '91–94'], ['M', '10', '6', '38', '88–91', '70–73', '95–98'], ['L', '12', '8', '40', '92–96', '74–78', '99–103'], ['XL', '14', '10', '42', '97–101', '79–83', '104–108']];
  /* size, chest cm, waist cm, neck cm */
  var MEN = [['S', '88–94', '74–80', '37–38'], ['M', '95–101', '81–87', '39–40'], ['L', '102–108', '88–94', '41–42'], ['XL', '109–115', '95–101', '43–44']];
  var X = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  function table(caption, head, rows) {
    return '<div class="sg__table-wrap"><table class="sg__table"><caption class="visually-hidden">' + caption + '</caption><thead><tr>' +
      head.map(function (h) { return '<th scope="col">' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td>' + (i ? c : '<strong>' + c + '</strong>') + '</td>'; }).join('') + '</tr>'; }).join('') +
      '</tbody></table></div>';
  }
  function build() {
    dlg = document.createElement('dialog');
    dlg.className = 'sg';
    dlg.setAttribute('aria-labelledby', 'sg-title');
    dlg.innerHTML =
      '<div class="sg__head"><div><p class="eyebrow">Find your fit</p><h2 class="sg__title" id="sg-title">Size guide</h2></div><button type="button" class="sg__x" data-sg-close aria-label="Close size guide">' + X + '</button></div>' +
      '<div class="sg__tabs" role="tablist"><button type="button" role="tab" class="sg__tab is-on" aria-selected="true" data-sg-tab="women">Women</button><button type="button" role="tab" class="sg__tab" aria-selected="false" data-sg-tab="men">Men</button><button type="button" role="tab" class="sg__tab" aria-selected="false" data-sg-tab="measure">How to measure</button></div>' +
      '<div class="sg__panel" data-sg-panel="women">' + table('Women’s sizes', ['Size', 'UK', 'US', 'EU', 'Bust (cm)', 'Waist (cm)', 'Hips (cm)'], WOMEN) +
        '<p class="sg__tip"><strong>Between sizes?</strong> Size up for a relaxed fit, down for a closer fit. Jeans use your waist size in inches (25–29).</p></div>' +
      '<div class="sg__panel" data-sg-panel="men" hidden>' + table('Men’s sizes', ['Size', 'Chest (cm)', 'Waist (cm)', 'Neck (cm)'], MEN) +
        '<p class="sg__tip"><strong>Fit note:</strong> Shirts and tees are a relaxed fit. If you like a slim fit, take one size down.</p></div>' +
      '<div class="sg__panel" data-sg-panel="measure" hidden><ol class="sg__steps"><li><strong>Bust / chest</strong><p>Measure around the fullest part, keeping the tape level under your arms.</p></li><li><strong>Waist</strong><p>Measure around your natural waist, the narrowest part of your body.</p></li><li><strong>Hips</strong><p>Stand with feet together and measure around the fullest part of your hips.</p></li></ol><p class="sg__tip">Measure over light clothing and keep the tape snug but not tight.</p></div>' +
      '<div class="sg__foot"><span>Wrong size? Exchanges are free within 30 days.</span><button type="button" class="btn btn--primary" data-sg-close>Got it</button></div>';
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
    var t = dlg.querySelector('[data-sg-tab="' + (tab || 'women') + '"]'); if (t) t.click();
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('.opt__guide, [data-size-guide]');
    if (!a) return;
    e.preventDefault();
    open(a.dataset.sizeGuide || 'women');
  });
  window.LagoonSizeGuide = open;
})();

/* =========================================================
   Demo 2 is home-page only for now, so links stay on this page:
   #quick-ID  → opens the product quick view
   #shop-KEY  → filters "Best sellers" (women, men, dresses, tops, bottoms, accessories, new, all)
   Other links point to sections (#featured, #story, #journal, #faq …).
   ========================================================= */
(function () {
  'use strict';
  var U = window.OceanUI; if (!U) return;
  function closeOpenLayers() { if (document.querySelector('.drawer:not([hidden]), .search-modal:not([hidden]), .modal:not([hidden])')) U.closeAll(); }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#quick-"], a[href^="#shop-"]');
    if (!a) return;
    e.preventDefault();
    var h = a.getAttribute('href');
    if (h.indexOf('#quick-') === 0) { closeOpenLayers(); U.openQuick(+h.slice(7)); return; }
    closeOpenLayers();
    U.showTab(h.slice(6));
    var grid = document.getElementById('featured');
    if (grid) grid.scrollIntoView({ behavior: U.reduceMotion ? 'auto' : 'smooth', block: 'start' });
  });
})();

/* =========================================================
   Shop the look: keep each numbered pin on its item at any screen size.
   Pins carry image coordinates (data-ix / data-iy, 0–1 of the photo);
   this maps them through object-fit: cover + object-position.
   ========================================================= */
(function () {
  'use strict';
  var media = document.querySelector('.look__media');
  var img = media && media.querySelector(':scope > img');
  if (!img) return;
  function place() {
    if (!img.naturalWidth) return;
    var cw = media.clientWidth, ch = media.clientHeight;
    var s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight), dw = img.naturalWidth * s, dh = img.naturalHeight * s;
    var pos = getComputedStyle(img).objectPosition.split(' ').map(function (v) { return parseFloat(v) / 100; });
    var ox = (cw - dw) * (isNaN(pos[0]) ? 0.5 : pos[0]), oy = (ch - dh) * (isNaN(pos[1]) ? 0.5 : pos[1]);
    media.querySelectorAll('.pin[data-ix]').forEach(function (p) {
      var x = Math.min(cw - 24, Math.max(24, ox + +p.dataset.ix * dw)), y = Math.min(ch - 24, Math.max(24, oy + +p.dataset.iy * dh));
      p.style.setProperty('--x', x + 'px'); p.style.setProperty('--y', y + 'px');
    });
  }
  if (img.complete) place(); else img.addEventListener('load', place);
  window.addEventListener('resize', place, { passive: true });
  if (window.ResizeObserver) new ResizeObserver(place).observe(media);
})();

/* =========================================================
   Other sliders (reviews and similar): arrows move one card at a time,
   smoothly, and switch off only at the first and last card.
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
    var to = Math.max(0, Math.min(max, Math.round(track.scrollLeft / step) * step + dir * step));
    track.scrollTo({ left: to, behavior: reduce ? 'auto' : 'smooth' });
  }, true);
  /* arrows switch off only at the very start or end of their slider */
  function states(track) {
    var max = track.scrollWidth - track.clientWidth;
    document.querySelectorAll('[data-scroll="#' + track.id + '"]').forEach(function (b) {
      var off = max <= 4 || (+b.dataset.dir < 0 ? track.scrollLeft <= 4 : track.scrollLeft >= max - 4);
      b.disabled = off; b.setAttribute('aria-disabled', String(off));
    });
  }
  function setup() {
    var seen = {};
    document.querySelectorAll('[data-scroll]').forEach(function (b) {
      var id = b.dataset.scroll; if (id === '#concern-track' || seen[id]) return; seen[id] = 1;
      var track = document.querySelector(id); if (!track || track._arrows) return; track._arrows = 1;
      var raf = 0;
      track.addEventListener('scroll', function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(function () { states(track); }); }, { passive: true });
      window.addEventListener('resize', function () { states(track); }, { passive: true });
      if (window.MutationObserver) new MutationObserver(function () { states(track); }).observe(track, { childList: true });
      states(track);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup); else setup();
  window.addEventListener('load', setup);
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
