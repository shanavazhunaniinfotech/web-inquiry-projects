/* Bressler Ward – homepage concept, Version 2 */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var U = function (id, w, h) { if (id.indexOf('real/') === 0) return '../assets/' + id; return 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=' + (w || 900) + (h ? '&h=' + h : '') + '&q=72'; };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isDesk = function () { return window.matchMedia('(min-width: 761px)').matches; };

  /* ---------- Sample homes (to be replaced with Sean's real listings) ---------- */
  var HOMES = [
    { id: 'diceman', name: '8922 Diceman', area: 'Little Forest Hills', status: 'ready', label: 'For sale now', price: 1620000, beds: 5, baths: 5, sqft: 4000,
      tag: 'A Bressler + Ward home · tour this week', imgs: ['real/diceman.svg', 'real/diceman.svg'],
      feat: ['Contemporary Mediterranean + Dutch design', 'White oak floors throughout', 'Chef\'s kitchen, white oak cabinets, natural stone', 'Upstairs game room with vaulted ceilings', 'Minutes to White Rock Lake and the Arboretum'] },
    { id: 'sanfernando', name: '8714 San Fernando', area: 'Little Forest Hills', status: 'sold', label: 'Sold', priceLabel: 'Sold', price: 0, beds: 4, baths: 4, sqft: 3663,
      tag: 'A Bressler + Ward home · want one like it?', imgs: ['real/sf-front-dusk.jpg', 'real/sf-kitchen.jpg', 'real/sf-great-room.jpg', 'real/sf-stair.jpg', 'real/sf-bath.jpg', 'real/sf-rear-dusk.jpg'],
      feat: ['Contemporary Cape Dutch design', 'White oak floors throughout', 'Chef\'s kitchen, white oak cabinets, natural stone', 'Upstairs game room with vaulted ceilings', 'Near White Rock Lake and the Arboretum'] },
    { id: 'mercer', name: 'The Mercer', area: 'Preston Hollow', status: 'building', price: 1685000, beds: 5, baths: 5.5, sqft: 4600,
      tag: 'Choose finishes until Jan 15', ready: 'Est. Spring 2027', imgs: ['1600566753190-17f0baa2a6c3', '1600573472550-8090b5e0745e', '1600566752355-35792bedcfea'],
      feat: ['Half-acre tree-lined lot', 'Two-story great room with glass wall', 'Guest suite with private entrance', 'Pool-ready backyard'] },
    { id: 'whitley', name: 'The Whitley', area: 'Lake Highlands', status: 'building', price: 879000, beds: 4, baths: 3, sqft: 2980,
      tag: 'Framing now', ready: 'Est. April 2027', imgs: ['1605276374104-dee2a0ed3cd6', '1484154218962-a197022b5858', '1600047508788-786f3865b4b9'],
      feat: ['Open kitchen and family room', 'Upstairs media loft', 'Mudroom with drop zone', 'Quiet cul-de-sac street'] },
    { id: 'kessler', name: 'The Kessler', area: 'Kessler Park', status: 'soon', price: 0, beds: 4, baths: 4, sqft: 3500,
      tag: 'List members see it first', imgs: ['1583608205776-bfd35f0d9f83', '1590725140246-20acdee442be'],
      feat: ['Hillside lot with downtown views', 'Modern farmhouse design', 'Plans available to list members'] },
    { id: 'bluffview', name: 'The Bluffview', area: 'Bluffview', status: 'soon', price: 0, beds: 5, baths: 4.5, sqft: 4100,
      tag: 'Breaking ground 2027', imgs: ['1570129477492-45c003edd2be', '1600566753086-00f18fb6b3ea'],
      feat: ['Creek-side lot with mature oaks', 'Wraparound front porch', 'Plans available to list members'] }
  ];
  var STATUS = { ready: 'Move-in ready', building: 'Under construction', soon: 'Coming soon', sold: 'Sold' };
  var lab = function (h) { return h.label || STATUS[h.status]; };
  var uniq = function (a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); };
  var noTour = function (h) { return h.status === 'soon' || h.status === 'sold'; };
  var byId = function (id) { return HOMES.filter(function (h) { return h.id === id; })[0]; };
  var money = function (n) { return n ? '$' + n.toLocaleString('en-US') : 'Pricing soon'; };
  var heartSvg = '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9.2-9A5.2 5.2 0 0 1 12 5.6 5.2 5.2 0 0 1 21.2 11C19 15.6 12 20 12 20z"/></svg>';

  /* ---------- Render homes ---------- */
  var track = $('[data-homes]');
  track.innerHTML = HOMES.map(function (h) {
    var soon = noTour(h), sold = h.status === 'sold';
    return '<article class="hcard" data-id="' + h.id + '" data-status="' + h.status + '" data-area="' + h.area + '" data-beds="' + h.beds + '">' +
      '<div class="hcard__media" data-quick="' + h.id + '" role="button" tabindex="0" aria-label="View details for ' + h.name + '">' +
        '<img src="' + U(h.imgs[0], 900, 1170) + '" alt="' + h.name + ' in ' + h.area + '" loading="lazy">' +
        '<img src="' + U(h.imgs[1], 900, 1170) + '" alt="" loading="lazy">' +
      '</div>' +
      '<span class="status"><i class="dot dot--' + h.status + '"></i>' + lab(h) + '</span>' +
      '<button class="heart" type="button" data-save="' + h.id + '" aria-pressed="false" aria-label="Save ' + h.name + '">' + heartSvg + '</button>' +
      '<div class="hcard__body">' +
        '<span class="hcard__tag">' + h.tag + '</span>' +
        '<div class="hcard__top"><h3>' + h.name + '</h3><span class="hcard__price">' + (h.priceLabel || money(h.price)) + '</span></div>' +
        '<p class="hcard__meta">' + h.area + ', Dallas' + (h.ready ? ' · ' + h.ready : '') + '</p>' +
        '<ul class="hcard__specs"><li><b>' + h.beds + '</b>bd</li><li><b>' + h.baths + '</b>ba</li><li><b>' + h.sqft.toLocaleString('en-US') + '</b>sq ft</li></ul>' +
        '<div class="hcard__btns">' +
          (soon ? '<a class="btn btn--light" href="#first-look" data-notify="' + h.area + '">' + (sold ? 'Build me one like it' : 'Get first look') + '</a>'
                : '<button class="btn btn--light" type="button" data-tour="' + h.id + '">Book a tour</button>') +
          '<button class="btn btn--ghost" type="button" data-quick="' + h.id + '">Details</button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }).join('') +
  '<article class="hcard hcard--cta"><img src="../assets/mark-green.svg" alt=""><div><h3>Not seeing the one?</h3><p>Our next homes go to the first-look list before anyone else. Tell us what you need.</p><a class="btn btn--dark" href="#first-look">Join the first-look list</a></div></article>';

  /* ---------- Filters ---------- */
  var current = { status: 'all', area: 'all', beds: 0 };
  var note = $('[data-filter-note]');
  var ink = $('[data-tabs-ink]');
  function moveInk() {
    var a = $('[data-filters] .is-active'); if (!a) return;
    ink.style.width = a.offsetWidth + 'px'; ink.style.transform = 'translateX(' + a.offsetLeft + 'px)';
  }
  function applyFilters(fromUser) {
    var shown = 0;
    $$('.hcard[data-id]', track).forEach(function (el) {
      var ok = (current.status === 'all' || el.dataset.status === current.status) &&
               (current.area === 'all' || el.dataset.area === current.area) && (+el.dataset.beds >= current.beds);
      el.classList.toggle('is-hidden', !ok); if (ok) shown++;
    });
    $$('[data-filter]').forEach(function (b) { var on = b.dataset.filter === current.status; b.classList.toggle('is-active', on); b.setAttribute('aria-selected', on); });
    moveInk();
    $('[data-homes-count]').textContent = ('0' + shown).slice(-2);
    var extra = current.area !== 'all' || current.beds;
    note.hidden = !extra;
    if (extra) note.innerHTML = (shown ? 'Showing ' + shown + ' home' + (shown > 1 ? 's' : '') : 'No exact match yet, but new homes start often') +
      (current.area !== 'all' ? ' in ' + current.area : '') + (current.beds ? ' with ' + current.beds + '+ beds' : '') + '. <button type="button" data-clear>Show all</button>';
    var vp = $('[data-homes-viewport]'); vp.scrollLeft = 0;
    if (window.ScrollTrigger) ScrollTrigger.refresh();
    if (fromUser && homesST) scrollTo(homesST.start + 1, 0.6);
  }
  $$('[data-filter]').forEach(function (b) { b.addEventListener('click', function () { current.status = b.dataset.filter; applyFilters(true); }); });
  note.addEventListener('click', function (e) { if (e.target.closest('[data-clear]')) { current = { status: 'all', area: 'all', beds: 0 }; applyFilters(true); } });
  $$('[data-filter-link]').forEach(function (a) { a.addEventListener('click', function () { current = { status: a.dataset.filterLink, area: 'all', beds: 0 }; applyFilters(); }); });
  window.addEventListener('resize', moveInk);

  var finder = $('[data-finder]');
  function finderCount() {
    var f = finder.elements, n = HOMES.filter(function (h) {
      return (f.status.value === 'all' || h.status === f.status.value) && (f.area.value === 'all' || h.area === f.area.value) && h.beds >= +f.beds.value;
    }).length;
    $('[data-finder-count]').textContent = n + ' home' + (n === 1 ? '' : 's');
  }
  finder.addEventListener('change', finderCount);
  finder.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = finder.elements; current = { status: f.status.value, area: f.area.value, beds: +f.beds.value };
    applyFilters(); scrollToEl($('#homes'));
  });

  /* ---------- Smooth scroll helpers ---------- */
  var lenis = null, homesST = null;
  function scrollTo(y, d) { if (lenis) lenis.scrollTo(y, { duration: d || 1.2 }); else window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' }); }
  function scrollToEl(el) {
    if (!el) return;
    if (el.id === 'homes' && homesST) return scrollTo(homesST.start + 1);
    if (lenis) lenis.scrollTo(el, { offset: -20, duration: 1.3 }); else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a || a.hasAttribute('data-close') || a.hasAttribute('data-quick')) return;
    var id = a.getAttribute('href'); if (id === '#') return;
    var t = $(id); if (!t) return;
    e.preventDefault(); closeAll(); closeMenu(); scrollToEl(t);
  });

  /* Homes arrows */
  function step(dir) {
    var c = $('.hcard:not(.is-hidden)', track); var w = c ? c.offsetWidth + 24 : 400;
    if (homesST && isDesk()) scrollTo(Math.min(homesST.end, Math.max(homesST.start + 1, window.scrollY + dir * w)), 0.9);
    else $('[data-homes-viewport]').scrollBy({ left: dir * w, behavior: 'smooth' });
  }
  $('[data-hprev]').addEventListener('click', function () { step(-1); });
  $('[data-hnext]').addEventListener('click', function () { step(1); });
  $('[data-homes-viewport]').addEventListener('scroll', function () {
    if (homesST && isDesk()) return;
    var v = this, p = v.scrollLeft / Math.max(1, v.scrollWidth - v.clientWidth);
    $('[data-homes-bar]').style.width = (p * 100) + '%';
  }, { passive: true });

  /* ---------- Toast ---------- */
  var toastEl = $('[data-toast]'), toastT;
  function toast(html) { toastEl.innerHTML = html; toastEl.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('is-on'); }, 3800); }
  toastEl.addEventListener('click', function (e) { if (e.target.closest('[data-open-saved]')) { toastEl.classList.remove('is-on'); openDrawer(); } });

  /* ---------- Saved homes drawer ---------- */
  var KEY = 'bw-saved', saved = [];
  try { saved = JSON.parse(localStorage.getItem(KEY) || '[]').filter(byId); } catch (e) { saved = []; }
  var drawer = $('[data-drawer]'), scrim = $('[data-scrim]');
  function persist() { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {} }
  function toggleSave(id) {
    var i = saved.indexOf(id), h = byId(id);
    if (i > -1) { saved.splice(i, 1); toast(h.name + ' removed'); }
    else {
      saved.push(id); toast('♥ ' + h.name + ' saved <button type="button" data-open-saved>View shortlist</button>');
      $$('[data-open-saved]').forEach(function (b) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); });
    }
    persist(); renderSaved();
  }
  function suggestions() {
    var areas = saved.map(function (id) { return byId(id).area; }), sts = saved.map(function (id) { return byId(id).status; });
    return HOMES.filter(function (h) { return saved.indexOf(h.id) < 0; })
      .map(function (h) { return { h: h, s: (areas.indexOf(h.area) > -1 ? 2 : 0) + (sts.indexOf(h.status) > -1 ? 1 : 0) + (!noTour(h) ? 1 : 0) }; })
      .sort(function (a, b) { return b.s - a.s; }).slice(0, 2).map(function (x) { return x.h; });
  }
  function renderSaved() {
    var n = saved.length;
    $$('[data-saved-count]').forEach(function (b) { b.textContent = n; b.hidden = !n; });
    $('[data-saved-count-text]').textContent = '(' + n + ')';
    $$('[data-save]').forEach(function (b) { var on = saved.indexOf(b.dataset.save) > -1; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
    $('[data-saved-empty]').hidden = !!n; $('[data-drawer-foot]').hidden = !n; $('[data-extras]').hidden = !n;
    $('[data-saved-list]').innerHTML = saved.map(function (id) {
      var h = byId(id);
      return '<li><img src="' + U(h.imgs[0], 240, 190) + '" alt=""><div><strong>' + h.name + '</strong><small>' + h.area + ' · ' + lab(h) + '</small><small>' + h.beds + ' bd · ' + h.baths + ' ba · ' + h.sqft.toLocaleString('en-US') + ' sf</small></div>' +
        '<div style="text-align:right"><em>' + (h.priceLabel || money(h.price)) + '</em><br><button class="rm" type="button" data-save="' + h.id + '">Remove</button></div></li>';
    }).join('');
    $('[data-tour-progress]').hidden = !n;
    if (n) {
      $('[data-progress-text]').textContent = n === 1 ? 'Save one more and we\'ll tour both back-to-back in one visit.' : 'We can show all ' + n + ' homes in one private visit.';
      $('[data-progress-bar]').style.width = Math.min(100, n * 50) + '%';
    }
    var sug = suggestions();
    $('[data-upsell]').hidden = !sug.length;
    $('[data-upsell-list]').innerHTML = sug.map(function (h) {
      return '<li><img src="' + U(h.imgs[0], 360, 200) + '" alt=""><div><strong>' + h.name + '</strong><small>' + h.area + ' · ' + (h.priceLabel || money(h.price)) + '</small></div><button class="add" type="button" data-save="' + h.id + '">+ Add to shortlist</button></li>';
    }).join('');
  }
  document.addEventListener('click', function (e) {
    var s = e.target.closest('[data-save]'); if (s) { e.preventDefault(); toggleSave(s.dataset.save); }
    if (e.target.closest('[data-open-saved]') && !e.target.closest('[data-toast]')) openDrawer();
  });

  var lastFocus = null;
  function lockScroll(on) { document.body.style.overflow = on ? 'hidden' : ''; if (lenis) { if (on) lenis.stop(); else lenis.start(); } }
  function openDrawer() {
    lastFocus = document.activeElement; scrim.hidden = false;
    requestAnimationFrame(function () { scrim.classList.add('is-on'); drawer.classList.add('is-open'); });
    drawer.setAttribute('aria-hidden', 'false'); lockScroll(true);
    setTimeout(function () { $('.x', drawer).focus(); }, 60);
  }
  function closeDrawer() {
    if (!drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open'); scrim.classList.remove('is-on'); drawer.setAttribute('aria-hidden', 'true');
    setTimeout(function () { scrim.hidden = true; }, 400); lockScroll(false);
    if (lastFocus) lastFocus.focus();
  }
  scrim.addEventListener('click', function () { closeAll(); });

  /* ---------- Modals ---------- */
  function openModal(name) {
    closeDrawer();
    $$('.modal').forEach(function (m) { m.hidden = true; });
    var m = $('[data-modal="' + name + '"]');
    lastFocus = lastFocus || document.activeElement; m.hidden = false; lockScroll(true);
    setTimeout(function () { var f = $('select, input, button:not(.x)', m); if (f) f.focus(); }, 60);
  }
  function closeAll() {
    var any = false;
    $$('.modal').forEach(function (m) { if (!m.hidden) { m.hidden = true; any = true; } });
    if (any) { lockScroll(false); if (lastFocus) lastFocus.focus(); lastFocus = null; }
    closeDrawer();
  }
  document.addEventListener('click', function (e) {
    var c = e.target.closest('[data-close]');
    if (c) { e.preventDefault(); var href = c.getAttribute('href'); closeAll(); if (href && href[0] === '#') scrollToEl($(href)); }
    if (e.target.classList && e.target.classList.contains('modal')) closeAll();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeAll(); closeMenu(); }
    if (e.key === 'Enter' && e.target.matches('.hcard__media')) e.target.click();
    if (e.key === 'Tab') {
      var box = $('.modal:not([hidden]) .modal__box') || (drawer.classList.contains('is-open') ? drawer : null);
      if (!box) return;
      var f = $$('a[href], button:not([disabled]), input, select, textarea', box).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* Quick view */
  document.addEventListener('click', function (e) {
    var q = e.target.closest('[data-quick]'); if (!q) return;
    e.preventDefault();
    var h = byId(q.dataset.quick); if (!h) return;
    var soon = noTour(h), sold = h.status === 'sold';
    $('[data-qv]').innerHTML =
      '<div class="qv__gal">' + uniq(h.imgs).map(function (id, i) { return '<img src="' + U(id, 1400, 1100) + '" alt="' + h.name + ' photo ' + (i + 1) + '" class="' + (i ? '' : 'is-on') + '">'; }).join('') +
      '<div class="qv__thumbs">' + uniq(h.imgs).map(function (id, i) { return '<button type="button" class="' + (i ? '' : 'is-on') + '" data-thumb="' + i + '" aria-label="Photo ' + (i + 1) + '"><img src="' + U(id, 140, 100) + '" alt=""></button>'; }).join('') + '</div></div>' +
      '<div class="qv__info"><span class="status"><i class="dot dot--' + h.status + '"></i>' + lab(h) + '</span>' +
      '<h3>' + h.name + '</h3><p class="qv__meta">' + h.area + ', Dallas' + (h.ready ? ' · ' + h.ready : '') + '</p><p class="qv__price">' + (h.priceLabel || money(h.price)) + '</p>' +
      '<div class="qv__specs"><div><b>' + h.beds + '</b>Beds</div><div><b>' + h.baths + '</b>Baths</div><div><b>' + h.sqft.toLocaleString('en-US') + '</b>Sq ft</div></div>' +
      '<ul>' + h.feat.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul>' +
      '<div class="qv__btns">' + (soon ? '<a class="btn btn--dark btn--lg" href="#first-look" data-close data-notify="' + h.area + '">' + (sold ? 'Build me one like it' : 'Get first look') + '</a>'
        : '<button class="btn btn--dark btn--lg" type="button" data-tour="' + h.id + '">Book a private tour</button>') +
      '<button class="btn btn--line" type="button" data-save="' + h.id + '">' + (saved.indexOf(h.id) > -1 ? '♥ Saved' : '♡ Save to shortlist') + '</button></div></div>';
    openModal('quick');
  });
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-thumb]'); if (!t) return;
    var gal = t.closest('.qv__gal'), i = +t.dataset.thumb;
    $$(':scope > img', gal).forEach(function (im, k) { im.classList.toggle('is-on', k === i); });
    $$('[data-thumb]', gal).forEach(function (b, k) { b.classList.toggle('is-on', k === i); });
  });
  document.addEventListener('click', function (e) {
    var n = e.target.closest('[data-notify]'); if (!n) return;
    var sel = $('[data-form="first-look"] select');
    $$('option', sel).forEach(function (o) { if (o.textContent === n.dataset.notify) sel.value = o.value; });
  });

  /* ---------- Tour booking ---------- */
  var tourForm = $('[data-form="tour"]'), tourHome = $('[data-tour-home]'), tourSaved = [];
  tourHome.innerHTML = '<option value="">Not sure yet, show me what fits</option>' + HOMES.filter(function (h) { return !noTour(h); }).map(function (h) {
    return '<option value="' + h.id + '">' + h.name + ' · ' + h.area + ' · ' + (h.priceLabel || money(h.price)) + '</option>';
  }).join('');
  $('[data-home-select]').innerHTML += HOMES.map(function (h) { return '<option value="' + h.id + '">' + h.name + ' (' + h.area + ')</option>'; }).join('');
  (function () {
    var out = '', d = new Date(), names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    for (var i = 1, c = 0; c < 8; i++) {
      var x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i);
      if (x.getDay() === 0) continue;
      out += '<label><input type="radio" name="day" value="' + names[x.getDay()] + ', ' + mon[x.getMonth()] + ' ' + x.getDate() + '"' + (c ? '' : ' checked') + '><span>' + names[x.getDay()] + '<b>' + x.getDate() + '</b>' + mon[x.getMonth()] + '</span></label>';
      c++;
    }
    $('[data-days]').innerHTML = out;
  })();
  function resetTour() {
    $$('[data-tstep]', tourForm).forEach(function (s) { s.hidden = s.dataset.tstep !== '1'; });
    $('.form__ok', tourForm).hidden = true; $('[data-step2-ind]').classList.remove('is-on'); $('.tour__steps').hidden = false;
  }
  function openTour(id, multi) {
    resetTour(); tourSaved = multi ? saved.slice() : [];
    var first = saved.filter(function (s) { return !noTour(byId(s)); })[0] || '';
    tourHome.value = id && byId(id) && !noTour(byId(id)) ? id : (multi ? first : '');
    openModal('tour');
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tour]'); if (t) { e.preventDefault(); openTour(t.dataset.tour); }
    if (e.target.closest('[data-tour-saved]')) openTour(null, true);
  });
  $('[data-next]', tourForm).addEventListener('click', function () {
    var f = tourForm.elements, h = byId(f.home.value);
    var what = tourSaved.length > 1 ? 'your ' + tourSaved.length + ' saved homes (' + tourSaved.map(function (id) { return byId(id).name; }).join(', ') + ')' : (h ? h.name + ' in ' + h.area : 'a few homes that fit you');
    $('[data-tour-summary]').innerHTML = '<strong>' + f.day.value + ' at ' + f.time.value + '</strong><br>Touring ' + what;
    $('[data-tstep="1"]', tourForm).hidden = true; $('[data-tstep="2"]', tourForm).hidden = false; $('[data-step2-ind]').classList.add('is-on');
    f.name.focus();
  });
  $('[data-back]', tourForm).addEventListener('click', resetTour);

  /* ---------- Forms (demo: validate + thank-you) ---------- */
  function valid(form) {
    var ok = true;
    $$('input[required]', form).forEach(function (i) {
      if (i.offsetParent === null) return;
      var bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)) || (i.type === 'tel' && i.value.replace(/\D/g, '').length < 10);
      var w = i.closest('.field') || i.closest('.inline') || i;
      w.classList.toggle('is-error', bad);
      if (bad && ok) { i.focus(); ok = false; }
    });
    return ok;
  }
  $$('form[data-form]').forEach(function (form) {
    form.addEventListener('input', function (e) { var w = e.target.closest('.is-error'); if (w) w.classList.remove('is-error'); });
    form.addEventListener('submit', function (e) {
      e.preventDefault(); if (!valid(form)) return;
      var name = form.dataset.form;
      if (name === 'tour') {
        var f = form.elements, first = f.name.value.trim().split(' ')[0] || 'there';
        $('[data-tour-ok]').textContent = 'Thanks ' + first + '. We\'ll text ' + f.phone.value + ' to confirm ' + f.day.value + ' at ' + f.time.value + '.';
        $$('[data-tstep]', form).forEach(function (s) { s.hidden = true; }); $('.tour__steps').hidden = true;
      } else {
        $$(':scope > *:not(.form__ok)', form).forEach(function (c) { c.hidden = true; });
      }
      $('.form__ok', form).hidden = false;
      if (name === 'first-look' || name === 'exit') { try { localStorage.setItem('bw-list', '1'); } catch (er) {} }
    });
  });
  document.addEventListener('click', function (e) {
    var c = e.target.closest('[data-contact-type]'); if (!c) return;
    var r = $('[data-seg] input[value="' + c.dataset.contactType + '"]'); if (r) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
  });
  $('[data-seg]').addEventListener('change', function () {
    var v = $('[data-seg] input:checked').value;
    $('[data-home-field]').hidden = !(v === 'Home buyer' || v === 'Agent');
    $('[data-msg-label]').textContent = v === 'Land seller' ? 'Property address, lot size, timeline' : v === 'Partner' ? 'How would you like to work together?' : v === 'Agent' ? 'Your buyer\'s needs, showing times' : 'Timeline, must-haves, questions (optional)';
  });
  $('[data-portal]').addEventListener('click', function (e) { e.preventDefault(); toast('Partner portal: will link to your internal site'); });
  $('[data-year]').textContent = new Date().getFullYear();

  /* ---------- Compare toggle ---------- */
  var ROWS = ['Time to move in', 'Price you see is what you pay', 'Big repairs, first 10 years', 'Builder warranty', 'Energy bills', 'See it before you buy'];
  var US = [['y', 'About 30 days'], ['y', 'Fixed list price'], ['y', 'None expected'], ['y', '1 / 2 / 10-year coverage'], ['y', 'Spray-foam, low-E, high-SEER'], ['y', 'Walk the real home']];
  var THEM = {
    resale: { t: 'Resale home', r: [['m', '30–60 days'], ['m', 'Plus inspection repairs'], ['n', 'Roof, HVAC, foundation'], ['n', 'Usually none'], ['n', 'Often 30–40% higher'], ['y', 'Yes']] },
    custom: { t: 'Custom build', r: [['n', '12–18 months'], ['n', 'Often 10–20% over'], ['y', 'None expected'], ['y', 'Varies by builder'], ['y', 'Depends on spec'], ['n', 'Drawings & renderings only']] }
  };
  var icon = { y: '✓', n: '–', m: '~' };
  var li = function (r, i) { return '<li data-label="' + ROWS[i] + '"><i class="' + r[0] + '">' + icon[r[0]] + '</i><span>' + r[1] + '</span></li>'; };
  $('[data-cmp-us]').innerHTML = US.map(li).join('');
  $('[data-cmp-labels]').innerHTML = ROWS.map(function (r) { return '<li>' + r + '</li>'; }).join('');
  function setVs(k, animate) {
    var cmp = $('[data-cmp]');
    $$('[data-vs]').forEach(function (b) { var on = b.dataset.vs === k; b.classList.toggle('is-active', on); b.setAttribute('aria-selected', on); });
    var draw = function () { $('[data-cmp-them]').innerHTML = THEM[k].r.map(li).join(''); $('[data-cmp-them-title]').textContent = THEM[k].t; };
    if (!animate) return draw();
    cmp.classList.add('is-swap'); setTimeout(function () { draw(); cmp.classList.add('is-swap'); requestAnimationFrame(function () { requestAnimationFrame(function () { cmp.classList.remove('is-swap'); }); }); }, 280);
  }
  $$('[data-vs]').forEach(function (b) { b.addEventListener('click', function () { setVs(b.dataset.vs, true); }); });
  setVs('resale');

  /* ---------- Hotspots ---------- */
  var SPOTS = [
    ['8-foot arched windows', 'Low-E, argon-filled glass lets in daylight while blocking Texas heat. The arch echoes the Bressler Ward logo.'],
    ['Site-finished white oak floors', 'Real hardwood, sanded and sealed in place, that can be refinished for decades.'],
    ['Exposed cedar beams', 'Real timber, not foam. Character that costs a fortune to add later.'],
    ['Gas fireplace, tiled to the ceiling', 'Full-height surround with a TV niche and hidden wiring, built in from day one.'],
    ['Closed-cell spray-foam insulation', 'Seals every gap in the roof and walls: quieter rooms, steadier temperatures, lower bills.']
  ];
  var card = $('[data-spot-card]');
  function showSpot(i) {
    $$('[data-spot]').forEach(function (s) { s.classList.toggle('is-active', +s.dataset.spot === i); });
    $('[data-spot-n]').textContent = '0' + (i + 1);
    $('strong', card).textContent = SPOTS[i][0]; $('p', card).textContent = SPOTS[i][1];
    card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap');
  }
  $$('[data-spot]').forEach(function (el) { el.addEventListener('click', function () { showSpot(+el.dataset.spot); }); });
  showSpot(0);

  /* ---------- Nav ---------- */
  var nav = $('#nav'), burger = $('[data-burger]'), mnav = $('[data-mnav]'), mbar = $('[data-mbar]'), lastY = 0;
  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle('is-hidden', y > 600 && y > lastY + 4 && mnav.hidden && !document.body.classList.contains('show-notes'));
    if (y < lastY - 4 || y < 600) nav.classList.remove('is-hidden');
    mbar.classList.toggle('is-on', y > 500);
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function closeMenu() { if (mnav.hidden) return; mnav.hidden = true; burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () { var open = mnav.hidden; mnav.hidden = !open; burger.setAttribute('aria-expanded', open); });
  mnav.addEventListener('click', function (e) { if (e.target.closest('button')) closeMenu(); });
  if ('IntersectionObserver' in window) {
    var links = $$('.nav__links a');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) links.forEach(function (l) { l.classList.toggle('is-current', l.getAttribute('href') === '#' + en.target.id); }); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (l) { var t = $(l.getAttribute('href')); if (t) io.observe(t); });
  }

  /* ---------- Exit intent (desktop, once) ---------- */
  var notesMode = /[?&]notes\b/.test(location.search), exitShown = false;
  try { exitShown = !!sessionStorage.getItem('bw-exit') || !!localStorage.getItem('bw-list'); } catch (e) {}
  var armed = false; setTimeout(function () { armed = true; }, 15000);
  document.addEventListener('mouseout', function (e) {
    if (notesMode || exitShown || !armed || e.relatedTarget || e.clientY > 10) return;
    if ($('.modal:not([hidden])') || drawer.classList.contains('is-open')) return;
    exitShown = true; try { sessionStorage.setItem('bw-exit', '1'); } catch (er) {}
    openModal('exit');
  });

  /* ---------- Design notes ---------- */
  if (notesMode) {
    var tog = $('[data-notes-toggle]'); tog.hidden = false;
    $$('[data-note]').forEach(function (el) {
      if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
      var pin = document.createElement('div'); pin.className = 'note-pin';
      pin.innerHTML = '<button type="button" class="note-pin__btn" aria-expanded="false"><b>' + el.dataset.note + '</b>Why this is here</button><div class="note-pin__body" hidden><strong></strong><p style="margin:0"></p></div>';
      $('strong', pin).textContent = el.dataset.noteTitle; $('p', pin).textContent = el.dataset.noteText;
      $('button', pin).addEventListener('click', function (e) { e.stopPropagation(); var b = $('.note-pin__body', pin); b.hidden = !b.hidden; this.setAttribute('aria-expanded', !b.hidden); });
      el.appendChild(pin);
    });
    tog.addEventListener('click', function () {
      var on = document.body.classList.toggle('show-notes');
      $('[data-notes-label]').textContent = on ? 'Hide design notes' : 'Show design notes';
    });
  }

  renderSaved(); applyFilters(); finderCount();

  /* ---------- Split quote into words ---------- */
  function splitWords(el) {
    var walk = function (node) {
      $$(':scope > *', node).forEach(walk);
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType !== 3 || !n.textContent.trim()) return;
        var frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function (w) {
          if (!w) return;
          if (/^\s+$/.test(w)) frag.appendChild(document.createTextNode(w));
          else { var s = document.createElement('span'); s.className = 'w'; s.textContent = w; frag.appendChild(s); }
        });
        node.replaceChild(frag, n);
      });
    };
    walk(el); return $$('.w', el);
  }

  /* ---------- Motion ---------- */
  (function motion() {
    if (window.Lenis && !reduce) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      var raf = function (t) { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
      if (window.ScrollTrigger) lenis.on('scroll', ScrollTrigger.update);
    }
    if (!window.gsap || !window.ScrollTrigger || reduce) { $$('[data-reveal]').forEach(function (el) { el.style.opacity = 1; el.style.transform = 'none'; }); return; }
    gsap.registerPlugin(ScrollTrigger);

    gsap.timeline({ defaults: { ease: 'expo.out' } })
      .from('.hero__pill', { y: 16, opacity: 0, duration: 1 }, 0.1)
      .from('.hero__title .line > span', { yPercent: 110, duration: 1.4, stagger: 0.12 }, 0.15)
      .from('.hero__sub', { y: 24, opacity: 0, duration: 1.1 }, 0.6)
      .from('.hero__frame', { y: 80, opacity: 0, duration: 1.6 }, 0.5)
      .from('.hero__frame img', { scale: 1.2, duration: 2.4 }, 0.5)
      .from('.search', { y: 30, opacity: 0, duration: 1.1 }, 1.0);

    var mm = gsap.matchMedia();
    mm.add('(min-width: 761px)', function () {
      /* Hero image widens to full bleed */
      gsap.fromTo('[data-hero-frame]', { width: function () { return Math.min(1320, window.innerWidth - 56); }, borderRadius: 28 },
        { width: function () { return window.innerWidth; }, borderRadius: 0, ease: 'none', scrollTrigger: { trigger: '[data-hero-stage]', start: 'top 80%', end: 'top 5%', scrub: true, invalidateOnRefresh: true } });
      gsap.to('[data-hero-frame] img', { yPercent: 8, scale: 1.08, ease: 'none', scrollTrigger: { trigger: '[data-hero-stage]', start: 'top bottom', end: 'bottom top', scrub: true } });

      /* Homes: pinned horizontal gallery */
      var tr = $('[data-homes]');
      var dist = function () { return Math.max(0, tr.scrollWidth - window.innerWidth); };
      var tw = gsap.to(tr, { x: function () { return -dist(); }, ease: 'none',
        scrollTrigger: { trigger: '.homes', start: 'top top', end: function () { return '+=' + dist(); }, pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: function (s) { $('[data-homes-bar]').style.width = (s.progress * 100) + '%'; } } });
      homesST = tw.scrollTrigger;
      return function () { homesST = null; };
    });

    ScrollTrigger.batch('[data-reveal]', { start: 'top 88%', once: true, onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1, overwrite: true }); } });

    $$('.why__head, .standard__head, .pdb__intro, .reviews__head, .faq__side, .cbox__info, .foot__cta, .fl__body').forEach(function (el) {
      gsap.from(el.children, { y: 34, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
    });
    gsap.from('.cmp__col, .cmp__labels', { y: 50, opacity: 0, duration: 1.2, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '.cmp', start: 'top 82%', once: true } });
    gsap.from('.room', { clipPath: 'inset(8% 8% 8% 8% round 28px)', duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.room', start: 'top 85%', once: true } });
    gsap.from('.room > img', { scale: 1.2, duration: 2, ease: 'expo.out', scrollTrigger: { trigger: '.room', start: 'top 85%', once: true } });
    gsap.from('.spot', { scale: 0, duration: .7, stagger: .08, ease: 'back.out(2)', scrollTrigger: { trigger: '.room', start: 'top 60%', once: true } });
    gsap.from('.feat-tabs button', { y: 20, opacity: 0, duration: .8, stagger: .06, ease: 'expo.out', scrollTrigger: { trigger: '.feat-tabs', start: 'top 92%', once: true } });

    /* Stacking cards: earlier cards recede as the next one arrives */
    var cards = $$('.pcard');
    cards.forEach(function (c, i) {
      if (i === cards.length - 1) return;
      gsap.to(c, { scale: 0.94, filter: 'brightness(.92)', ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 30%', scrub: true } });
    });
    cards.forEach(function (c) { gsap.from($('img', c), { scale: 1.25, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'top 20%', scrub: true } }); });

    /* Timeline fills as you read */
    gsap.to('[data-tl-fill]', { height: '100%', ease: 'none', scrollTrigger: { trigger: '[data-tl]', start: 'top 65%', end: 'bottom 65%', scrub: true } });
    $$('[data-tl] li').forEach(function (l) { ScrollTrigger.create({ trigger: l, start: 'top 66%', onEnter: function () { l.classList.add('is-on'); }, onLeaveBack: function () { l.classList.remove('is-on'); } }); });

    /* Quote lights up word by word */
    var words = splitWords($('[data-split]'));
    gsap.fromTo(words, { opacity: 0.14 }, { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: '[data-split]', start: 'top 80%', end: 'bottom 45%', scrub: true } });
    gsap.from('.story__img', { clipPath: 'inset(0 0 100% 0 round 28px)', duration: 1.5, ease: 'expo.inOut', scrollTrigger: { trigger: '.story__grid', start: 'top 80%', once: true } });
    gsap.from('.fl__img img', { scale: 1.25, ease: 'none', scrollTrigger: { trigger: '.fl', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.tile, .acc details', { y: 30, opacity: 0, duration: .9, stagger: .06, ease: 'expo.out', scrollTrigger: { trigger: '.faq__grid', start: 'top 80%', once: true } });
    gsap.from('.foot__word img', { yPercent: 40, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.foot__word', start: 'top 95%', once: true } });

    window.addEventListener('load', function () { ScrollTrigger.refresh(); moveInk(); });
  })();
})();
