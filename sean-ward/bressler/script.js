/* Bressler Ward – homepage concept */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var U = function (id, w, h) { if (id.indexOf('real/') === 0) return 'assets/' + id; return 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=' + (w || 900) + (h ? '&h=' + h : '') + '&q=72'; };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Data (sample homes, to be replaced with Sean's real listings) ---------- */
  var HOMES = [
    { id: 'diceman', name: '8922 Diceman', area: 'Little Forest Hills', status: 'ready', label: 'For sale now', price: 1620000, beds: 5, baths: 5, sqft: 4000,
      tag: 'A Bressler + Ward home · tour this week', imgs: ['real/diceman.svg', 'real/diceman.svg'],
      feat: ['Contemporary Mediterranean + Dutch design', 'White oak floors throughout', 'Chef\'s kitchen, white oak cabinets, natural stone', 'Upstairs game room with vaulted ceilings', 'Minutes to White Rock Lake and the Arboretum'] },
    { id: 'sanfernando', name: '8714 San Fernando', area: 'Little Forest Hills', status: 'sold', label: 'Sold', priceLabel: 'Sold', price: 0, beds: 4, baths: 4, sqft: 3663,
      tag: 'A Bressler + Ward home · want one like it?', imgs: ['real/sf-front-dusk.jpg', 'real/sf-kitchen.jpg', 'real/sf-great-room.jpg', 'real/sf-stair.jpg', 'real/sf-bath.jpg', 'real/sf-rear-dusk.jpg'],
      feat: ['Contemporary Cape Dutch design', 'White oak floors throughout', 'Chef\'s kitchen, white oak cabinets, natural stone', 'Upstairs game room with vaulted ceilings', 'Near White Rock Lake and the Arboretum'] },
    { id: 'mercer', name: 'The Mercer', area: 'Preston Hollow', status: 'building', price: 1685000, beds: 5, baths: 5.5, sqft: 4600,
      tag: 'Choose your finishes until Jan 15', ready: 'Est. completion Spring 2027', imgs: ['1600566753190-17f0baa2a6c3', '1600573472550-8090b5e0745e', '1600566752355-35792bedcfea'],
      feat: ['Half-acre tree-lined lot', 'Two-story great room with glass wall', 'Guest suite with private entrance', 'Pool-ready backyard'] },
    { id: 'whitley', name: 'The Whitley', area: 'Lake Highlands', status: 'building', price: 879000, beds: 4, baths: 3, sqft: 2980,
      tag: 'Framing now · est. April 2027', ready: 'Est. completion April 2027', imgs: ['1605276374104-dee2a0ed3cd6', '1484154218962-a197022b5858', '1600047508788-786f3865b4b9'],
      feat: ['Open kitchen and family room', 'Upstairs media loft', 'Mudroom with drop zone', 'Quiet cul-de-sac street'] },
    { id: 'kessler', name: 'The Kessler', area: 'Kessler Park', status: 'soon', price: 0, beds: 4, baths: 4, sqft: 3500,
      tag: 'List members see it first', imgs: ['1583608205776-bfd35f0d9f83', '1590725140246-20acdee442be'],
      feat: ['Hillside lot with downtown views', 'Modern farmhouse design', 'Plans available to list members'] },
    { id: 'bluffview', name: 'The Bluffview', area: 'Bluffview', status: 'soon', price: 0, beds: 5, baths: 4.5, sqft: 4100,
      tag: 'Breaking ground early 2027', imgs: ['1570129477492-45c003edd2be', '1600566753086-00f18fb6b3ea'],
      feat: ['Creek-side lot with mature oaks', 'Wraparound front porch', 'Plans available to list members'] }
  ];
  var STATUS = { ready: 'Move-in ready', building: 'Under construction', soon: 'Coming soon', sold: 'Sold' };
  var lab = function (h) { return h.label || STATUS[h.status]; };
  var uniq = function (a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); };
  var noTour = function (h) { return h.status === 'soon' || h.status === 'sold'; };
  var byId = function (id) { return HOMES.filter(function (h) { return h.id === id; })[0]; };
  var money = function (n) { return n ? '$' + n.toLocaleString('en-US') : 'Pricing soon'; };

  /* ---------- Render homes ---------- */
  var grid = $('[data-homes]');
  grid.innerHTML = HOMES.map(function (h) {
    var soon = noTour(h), sold = h.status === 'sold';
    return '<article class="home" data-reveal data-id="' + h.id + '" data-status="' + h.status + '" data-area="' + h.area + '" data-beds="' + h.beds + '">' +
      '<div class="home__media" data-quick="' + h.id + '" role="button" tabindex="0" aria-label="View details for ' + h.name + '">' +
        '<img src="' + U(h.imgs[0], 900, 680) + '" alt="' + h.name + ' exterior in ' + h.area + '" loading="lazy">' +
        '<img src="' + U(h.imgs[1], 900, 680) + '" alt="" loading="lazy">' +
        '<span class="status"><i class="dot dot--' + h.status + '"></i>' + lab(h) + '</span>' +
        '<span class="home__tag">' + h.tag + '</span>' +
      '</div>' +
      '<button class="heart" type="button" data-save="' + h.id + '" aria-pressed="false" aria-label="Save ' + h.name + '"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9.2-9A5.2 5.2 0 0 1 12 5.6 5.2 5.2 0 0 1 21.2 11C19 15.6 12 20 12 20z"/></svg></button>' +
      '<div class="home__body">' +
        '<div class="home__top"><h3 class="home__name">' + h.name + '</h3><span class="home__price">' + (h.priceLabel || money(h.price)) + '</span></div>' +
        '<p class="home__area">' + h.area + ', Dallas' + (h.ready ? ' · ' + h.ready : '') + '</p>' +
        '<ul class="home__specs"><li><strong>' + h.beds + '</strong>Beds</li><li><strong>' + h.baths + '</strong>Baths</li><li><strong>' + h.sqft.toLocaleString('en-US') + '</strong>Sq ft</li></ul>' +
        '<div class="home__btns">' +
          (soon ? '<a class="btn btn--dark" href="#first-look" data-notify="' + h.area + '">' + (sold ? 'Build me one like it' : 'Get first look') + '</a>'
                : '<button class="btn btn--dark" type="button" data-tour="' + h.id + '">Book a tour</button>') +
          '<button class="btn btn--line" type="button" data-quick="' + h.id + '">Details</button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }).join('') +
  '<article class="home home--cta" data-reveal data-cta-card><p class="eyebrow eyebrow--light">Not seeing the one?</p><h3>Our next homes go to the first-look list before anyone else.</h3><p>Tell us what you need and we\'ll let you know the moment a match starts.</p><a class="btn btn--light" href="#first-look">Join the first-look list</a></article>';

  /* ---------- Filters ---------- */
  var current = { status: 'all', area: 'all', beds: 0 };
  var note = $('[data-filter-note]');
  function applyFilters() {
    var shown = 0;
    $$('.home[data-id]', grid).forEach(function (el) {
      var ok = (current.status === 'all' || el.dataset.status === current.status) &&
               (current.area === 'all' || el.dataset.area === current.area) &&
               (+el.dataset.beds >= current.beds);
      el.classList.toggle('is-hidden', !ok);
      if (ok) shown++;
    });
    $$('[data-filter]').forEach(function (b) {
      var on = b.dataset.filter === current.status;
      b.classList.toggle('is-active', on); b.setAttribute('aria-selected', on);
    });
    var extra = current.area !== 'all' || current.beds;
    if (extra) {
      note.hidden = false;
      note.innerHTML = (shown ? 'Showing ' + shown + ' home' + (shown > 1 ? 's' : '') : 'No exact matches yet, but new homes start often. ') +
        (current.area !== 'all' ? ' in ' + current.area : '') + (current.beds ? ' with ' + current.beds + '+ beds' : '') +
        '. <button type="button" data-clear>Show all homes</button>';
    } else note.hidden = true;
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }
  $$('[data-filter]').forEach(function (b) {
    b.addEventListener('click', function () { current.status = b.dataset.filter; applyFilters(); });
  });
  note.addEventListener('click', function (e) {
    if (e.target.closest('[data-clear]')) { current = { status: 'all', area: 'all', beds: 0 }; applyFilters(); }
  });
  $$('[data-filter-link]').forEach(function (a) {
    a.addEventListener('click', function () { current = { status: a.dataset.filterLink, area: 'all', beds: 0 }; applyFilters(); });
  });

  /* Hero finder */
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
    var f = finder.elements;
    current = { status: f.status.value, area: f.area.value, beds: +f.beds.value };
    applyFilters();
    scrollToEl($('#homes'));
  });

  /* ---------- Smooth scroll ---------- */
  var lenis = null;
  function scrollToEl(el) {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -80, duration: 1.3 });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a || a.hasAttribute('data-quick') || a.hasAttribute('data-close')) return;
    var id = a.getAttribute('href');
    if (id === '#') return;
    var t = $(id);
    if (!t) return;
    e.preventDefault();
    closeAll();
    closeMenu();
    scrollToEl(t);
  });

  /* ---------- Toast ---------- */
  var toastEl = $('[data-toast]'), toastT;
  function toast(html) {
    toastEl.innerHTML = html; toastEl.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('is-on'); }, 3800);
  }
  toastEl.addEventListener('click', function (e) { if (e.target.closest('[data-open-saved]')) { toastEl.classList.remove('is-on'); openDrawer(); } });

  /* ---------- Saved homes (side drawer with suggestions) ---------- */
  var KEY = 'bw-saved';
  var saved = [];
  try { saved = JSON.parse(localStorage.getItem(KEY) || '[]').filter(byId); } catch (e) { saved = []; }
  var drawer = $('[data-drawer]'), scrim = $('[data-scrim]');

  function persist() { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {} }
  function toggleSave(id) {
    var i = saved.indexOf(id), h = byId(id);
    if (i > -1) { saved.splice(i, 1); toast(h.name + ' removed from saved homes'); }
    else { saved.push(id); toast('♥ ' + h.name + ' saved <button type="button" data-open-saved>View shortlist</button>'); var nb = $('.nav__saved'); nb.classList.remove('bump'); void nb.offsetWidth; nb.classList.add('bump'); }
    persist(); renderSaved();
  }
  function suggestions() {
    var areas = saved.map(function (id) { return byId(id).area; });
    var statuses = saved.map(function (id) { return byId(id).status; });
    return HOMES.filter(function (h) { return saved.indexOf(h.id) < 0; })
      .map(function (h) { return { h: h, s: (areas.indexOf(h.area) > -1 ? 2 : 0) + (statuses.indexOf(h.status) > -1 ? 1 : 0) + (!noTour(h) ? 1 : 0) }; })
      .sort(function (a, b) { return b.s - a.s; }).slice(0, 2).map(function (x) { return x.h; });
  }
  function renderSaved() {
    var n = saved.length;
    $$('[data-saved-count]').forEach(function (b) { b.textContent = n; b.hidden = !n; });
    $('[data-saved-count-text]').textContent = '(' + n + ')';
    $$('[data-save]').forEach(function (b) {
      var on = saved.indexOf(b.dataset.save) > -1;
      b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on);
    });
    $('[data-saved-empty]').hidden = !!n;
    $('[data-drawer-foot]').hidden = !n;
    $('[data-extras]').hidden = !n;
    $('[data-saved-list]').innerHTML = saved.map(function (id) {
      var h = byId(id);
      return '<li><img src="' + U(h.imgs[0], 240, 180) + '" alt=""><div><strong>' + h.name + '</strong><small>' + h.area + ' · ' + lab(h) + '</small><small>' + h.beds + ' bd · ' + h.baths + ' ba · ' + h.sqft.toLocaleString('en-US') + ' sf</small></div>' +
        '<div style="text-align:right"><em>' + (h.priceLabel || money(h.price)) + '</em><br><button class="rm" type="button" data-save="' + h.id + '">Remove</button></div></li>';
    }).join('');
    var prog = $('[data-tour-progress]');
    prog.hidden = !n;
    if (n) {
      $('[data-progress-text]').textContent = n === 1 ? 'Save one more home and we\'ll tour both back-to-back in a single visit.' : 'Nice. We can show all ' + n + ' homes in one private visit.';
      $('[data-progress-bar]').style.width = Math.min(100, n * 50) + '%';
    }
    var sug = suggestions();
    $('[data-upsell]').hidden = !sug.length;
    $('[data-upsell-list]').innerHTML = sug.map(function (h) {
      return '<li><img src="' + U(h.imgs[0], 200, 150) + '" alt=""><div><strong>' + h.name + '</strong><small>' + h.area + ' · ' + (h.priceLabel || money(h.price)) + '</small></div><button class="add" type="button" data-save="' + h.id + '">+ Save</button></li>';
    }).join('');
  }
  document.addEventListener('click', function (e) {
    var s = e.target.closest('[data-save]');
    if (s) { e.preventDefault(); toggleSave(s.dataset.save); }
    if (e.target.closest('[data-open-saved]') && !e.target.closest('[data-toast]')) openDrawer();
  });

  var lastFocus = null;
  function lockScroll(on) { document.body.style.overflow = on ? 'hidden' : ''; if (lenis) on ? lenis.stop() : lenis.start(); }
  function openDrawer() {
    lastFocus = document.activeElement;
    scrim.hidden = false; requestAnimationFrame(function () { scrim.classList.add('is-on'); drawer.classList.add('is-open'); });
    drawer.setAttribute('aria-hidden', 'false'); lockScroll(true);
    setTimeout(function () { $('.x', drawer).focus(); }, 50);
  }
  function closeDrawer() {
    if (!drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open'); scrim.classList.remove('is-on'); drawer.setAttribute('aria-hidden', 'true');
    setTimeout(function () { scrim.hidden = true; }, 400); lockScroll(false);
    if (lastFocus) lastFocus.focus();
  }
  scrim.addEventListener('click', closeAll);

  /* ---------- Modals ---------- */
  function openModal(name) {
    closeDrawer();
    $$('.modal').forEach(function (m) { m.hidden = true; });
    var m = $('[data-modal="' + name + '"]');
    lastFocus = lastFocus || document.activeElement;
    m.hidden = false; lockScroll(true);
    setTimeout(function () { var f = $('select, input, button:not(.x)', m); if (f) f.focus(); }, 60);
    return m;
  }
  function closeAll() {
    var any = false;
    $$('.modal').forEach(function (m) { if (!m.hidden) { m.hidden = true; any = true; } });
    if (any) { lockScroll(false); if (lastFocus) lastFocus.focus(); lastFocus = null; }
    closeDrawer();
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-close]')) { e.preventDefault(); var href = e.target.closest('[data-close]').getAttribute('href'); closeAll(); if (href && href[0] === '#') scrollToEl($(href)); }
    if (e.target.classList && e.target.classList.contains('modal')) closeAll();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeAll(); closeMenu(); }
    if (e.key === 'Enter' && e.target.matches('.home__media')) e.target.click();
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
    var q = e.target.closest('[data-quick]');
    if (!q) return;
    e.preventDefault();
    var h = byId(q.dataset.quick); if (!h) return;
    var soon = noTour(h), sold = h.status === 'sold';
    $('[data-qv]').innerHTML =
      '<div class="qv__gal">' + uniq(h.imgs).map(function (id, i) { return '<img src="' + U(id, 1200, 900) + '" alt="' + h.name + ' photo ' + (i + 1) + '" class="' + (i ? '' : 'is-on') + '">'; }).join('') +
      '<div class="qv__thumbs">' + uniq(h.imgs).map(function (id, i) { return '<button type="button" class="' + (i ? '' : 'is-on') + '" data-thumb="' + i + '" aria-label="Photo ' + (i + 1) + '"><img src="' + U(id, 140, 100) + '" alt=""></button>'; }).join('') + '</div></div>' +
      '<div class="qv__info"><span class="status"><i class="dot dot--' + h.status + '"></i>' + lab(h) + '</span>' +
      '<h3>' + h.name + '</h3><p class="home__area">' + h.area + ', Dallas' + (h.ready ? ' · ' + h.ready : '') + '</p>' +
      '<p class="qv__price">' + (h.priceLabel || money(h.price)) + '</p>' +
      '<ul class="home__specs"><li><strong>' + h.beds + '</strong>Beds</li><li><strong>' + h.baths + '</strong>Baths</li><li><strong>' + h.sqft.toLocaleString('en-US') + '</strong>Sq ft</li></ul>' +
      '<ul class="feat">' + h.feat.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul>' +
      '<div class="qv__btns">' + (soon ? '<a class="btn btn--dark btn--lg" href="#first-look" data-close data-notify="' + h.area + '">' + (sold ? 'Build me one like it' : 'Get first look at ' + h.name) + '</a>'
        : '<button class="btn btn--dark btn--lg" type="button" data-tour="' + h.id + '">Book a private tour</button>') +
      '<button class="btn btn--line" type="button" data-save="' + h.id + '">' + (saved.indexOf(h.id) > -1 ? '♥ Saved' : '♡ Save this home') + '</button></div></div>';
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
  var tourForm = $('[data-form="tour"]');
  var tourHome = $('[data-tour-home]');
  var tourSaved = [];
  tourHome.innerHTML = '<option value="">Not sure yet, show me what fits</option>' + HOMES.filter(function (h) { return !noTour(h); }).map(function (h) {
    return '<option value="' + h.id + '">' + h.name + ' · ' + h.area + ' · ' + (h.priceLabel || money(h.price)) + '</option>';
  }).join('');
  $('[data-home-select]').innerHTML += HOMES.map(function (h) { return '<option value="' + h.id + '">' + h.name + ' (' + h.area + ')</option>'; }).join('');
  (function days() {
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
    $('.form__ok', tourForm).hidden = true;
  }
  function openTour(id, multi) {
    resetTour();
    tourSaved = multi ? saved.slice() : [];
    tourHome.value = id && byId(id) && !noTour(byId(id)) ? id : (multi && saved.length ? (saved.filter(function (s) { return !noTour(byId(s)); })[0] || '') : '');
    openModal('tour');
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tour]');
    if (t) { e.preventDefault(); openTour(t.dataset.tour); }
    if (e.target.closest('[data-tour-saved]')) openTour(null, true);
  });
  $('[data-next]', tourForm).addEventListener('click', function () {
    var f = tourForm.elements, h = byId(f.home.value);
    var what = tourSaved.length > 1 ? 'your ' + tourSaved.length + ' saved homes (' + tourSaved.map(function (id) { return byId(id).name; }).join(', ') + ')' : (h ? h.name + ' in ' + h.area : 'a few homes that fit you');
    $('[data-tour-summary]').innerHTML = '<strong>' + f.day.value + ' at ' + f.time.value + '</strong><br>Touring ' + what;
    $('[data-tstep="1"]', tourForm).hidden = true; $('[data-tstep="2"]', tourForm).hidden = false;
    f.name.focus();
  });
  $('[data-back]', tourForm).addEventListener('click', resetTour);

  /* ---------- Forms (demo only: validate + thank-you state) ---------- */
  function valid(form) {
    var ok = true;
    $$('input[required]', form).forEach(function (i) {
      if (i.offsetParent === null) return;
      var bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)) || (i.type === 'tel' && i.value.replace(/\D/g, '').length < 10);
      var wrap = i.closest('.field') || i;
      wrap.classList.toggle('is-error', bad);
      if (bad && ok) { i.focus(); ok = false; }
    });
    return ok;
  }
  $$('form[data-form]').forEach(function (form) {
    form.addEventListener('input', function (e) { var w = e.target.closest('.is-error'); if (w) w.classList.remove('is-error'); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!valid(form)) return;
      var name = form.dataset.form;
      if (name === 'tour') {
        var f = form.elements, first = (f.name.value.trim().split(' ')[0] || 'there');
        $('[data-tour-ok]').textContent = 'Thanks ' + first + '. We\'ll text ' + f.phone.value + ' to confirm ' + f.day.value + ' at ' + f.time.value + '.';
        $$('[data-tstep]', form).forEach(function (s) { s.hidden = true; });
      } else {
        $$(':scope > *:not(.form__ok)', form).forEach(function (c) { c.hidden = true; });
      }
      $('.form__ok', form).hidden = false;
      if (name === 'first-look' || name === 'exit') { try { localStorage.setItem('bw-list', '1'); } catch (er) {} }
    });
  });

  /* Contact type prefill from Agents / Land cards */
  document.addEventListener('click', function (e) {
    var c = e.target.closest('[data-contact-type]'); if (!c) return;
    var r = $('[data-seg] input[value="' + c.dataset.contactType + '"]'); if (r) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
  });
  $('[data-seg]').addEventListener('change', function () {
    var v = $('[data-seg] input:checked').value;
    $('[data-home-field]').hidden = !(v === 'Home buyer' || v === 'Agent');
    var ta = $('[data-form="contact"] textarea');
    ta.placeholder = v === 'Land seller' ? 'Property address, lot size, timeline…' : v === 'Partner' ? 'Tell us how you\'d like to work together…' : v === 'Agent' ? 'Your buyer\'s needs, preferred showing times…' : 'Timeline, must-haves, questions…';
  });

  $('[data-portal]').addEventListener('click', function (e) { e.preventDefault(); toast('Partner portal: this will link to your internal site'); });
  $('[data-year]').textContent = new Date().getFullYear();

  /* ---------- Hotspots ---------- */
  var SPOTS = [
    ['8-foot arched windows', 'Low-E, argon-filled glass lets in daylight while blocking Texas heat. The arch is a nod to the Bressler Ward logo.'],
    ['Site-finished white oak floors', 'Real hardwood, sanded and sealed in place. Unlike engineered planks, it can be refinished for decades.'],
    ['Exposed cedar beams', 'Real timber, not foam. The kind of character that costs a fortune to add after the fact.'],
    ['Gas fireplace, tiled to the ceiling', 'Full-height surround, built-in from day one, with a dedicated TV niche and hidden wiring.'],
    ['Closed-cell spray-foam insulation', 'Seals every gap in the roof and walls. Quieter rooms, steadier temperatures and lower energy bills.']
  ];
  var card = $('[data-spot-card]');
  function showSpot(i) {
    $$('.spot').forEach(function (s) { s.classList.toggle('is-active', +s.dataset.spot === i); });
    $$('[data-spec-list] li').forEach(function (s) { s.classList.toggle('is-active', +s.dataset.spot === i); });
    $('strong', card).textContent = SPOTS[i][0]; $('p', card).textContent = SPOTS[i][1];
    card.hidden = false; card.style.animation = 'none'; void card.offsetWidth; card.style.animation = '';
  }
  $$('[data-spot]').forEach(function (el) { el.addEventListener('click', function () { showSpot(+el.dataset.spot); }); });
  showSpot(0);

  /* ---------- Nav ---------- */
  var nav = $('#nav'), burger = $('[data-burger]'), mnav = $('[data-mnav]'), mbar = $('[data-mbar]'), hero = $('.hero');
  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle('is-solid', y > 40 || !mnav.hidden);
    mbar.classList.toggle('is-on', y > hero.offsetHeight * .6);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function closeMenu() { if (mnav.hidden) return; mnav.hidden = true; burger.setAttribute('aria-expanded', 'false'); onScroll(); }
  burger.addEventListener('click', function () {
    var open = mnav.hidden; mnav.hidden = !open; burger.setAttribute('aria-expanded', open); onScroll();
  });
  mnav.addEventListener('click', function (e) { if (e.target.closest('button')) closeMenu(); });
  if ('IntersectionObserver' in window) {
    var links = $$('.nav__links a');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) links.forEach(function (l) { l.classList.toggle('is-current', l.getAttribute('href') === '#' + en.target.id); }); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (l) { var t = $(l.getAttribute('href')); if (t) io.observe(t); });
  }

  /* ---------- Exit intent (desktop, once per visitor) ---------- */
  var notesMode = /[?&]notes\b/.test(location.search);
  var exitShown = false;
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

  renderSaved();
  applyFilters();

  /* ---------- Motion (GSAP + Lenis, loaded from CDN) ---------- */
  function motion() {
    if (window.Lenis && !reduce) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      function raf(t) { lenis.raf(t); requestAnimationFrame(raf); }
      requestAnimationFrame(raf);
      if (window.ScrollTrigger) lenis.on('scroll', ScrollTrigger.update);
    }
    if (!window.gsap || reduce) { $$('[data-reveal]').forEach(function (el) { el.style.opacity = 1; el.style.transform = 'none'; }); if (reduce) $('[data-reveal-mark]').style.clipPath = 'none'; return; }
    gsap.registerPlugin(ScrollTrigger);

    var tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hero__media img', { scale: 1.12, duration: 2.2 })
      .from('.hero .eyebrow', { y: 16, opacity: 0, duration: 1 }, 0.2)
      .from('.hero__title .line > span', { yPercent: 110, duration: 1.3, stagger: 0.12 }, 0.25)
      .from('.hero__lede, .hero__ctas, .hero__trust', { y: 24, opacity: 0, duration: 1.1, stagger: 0.1 }, 0.7)
      .from('.finder', { y: 40, opacity: 0, duration: 1.2 }, 0.8)
      .from('.hero__feature, .hero__scroll', { y: 20, opacity: 0, duration: 1 }, 1.1);

    gsap.to('.hero__media img', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 88%', once: true,
      onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.1, overwrite: true }); }
    });

    $$('.sec__head, .standard__copy, .story__copy, .faq__grid > div:first-child, .contact__info, .firstlook__grid > div:first-child').forEach(function (el) {
      gsap.from(el.children, { y: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
    });
    gsap.from('.compare__row', { y: 20, opacity: 0, duration: .8, stagger: .06, ease: 'power3.out', scrollTrigger: { trigger: '.compare', start: 'top 80%', once: true } });
    gsap.from('.step', { y: 30, opacity: 0, duration: .9, stagger: .12, ease: 'expo.out', scrollTrigger: { trigger: '.steps', start: 'top 85%', once: true } });
    gsap.from('.review, .pcard, .proof__item', { y: 30, opacity: 0, duration: .9, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: '.reviews__grid', start: 'top 88%', once: true } });
    gsap.from('.hotspots', { clipPath: 'inset(12% 12% 12% 12% round 10px)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.hotspots', start: 'top 85%', once: true } });
    gsap.from('.story__media > img', { clipPath: 'inset(100% 0 0 0)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: '.story__media', start: 'top 80%', once: true } });

    /* Logo house "builds" itself with scroll */
    gsap.to('[data-reveal-mark]', { clipPath: 'inset(0% 0 0 0)', ease: 'none', scrollTrigger: { trigger: '.pdb', start: 'top 70%', end: 'center 45%', scrub: 0.6 } });
    gsap.from('.pdb__step', { x: 30, opacity: 0, duration: 1, stagger: .15, ease: 'expo.out', scrollTrigger: { trigger: '.pdb__steps', start: 'top 75%', once: true } });

    /* Count up */
    $$('[data-count]').forEach(function (el) {
      var o = { v: 0 }, end = +el.dataset.count;
      gsap.to(o, { v: end, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true }, onUpdate: function () { el.textContent = Math.round(o.v); } });
    });
  }
  motion();
})();
