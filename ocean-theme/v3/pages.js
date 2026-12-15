/* =========================================================
   OCEAN — template scripts (collection, product, cart, search,
   blog, article, contact, account, password, gift card, states)
   ========================================================= */
(function () {
  'use strict';
  var D = window.OCEAN, U = window.OceanUI;
  if (!U) return;
  var R = U.R || '';
  var $ = U.$, $$ = U.$$, on = U.on, esc = U.esc, money = U.money;
  var body = document.body;
  var is = function (t) { return body.classList.contains('template-' + t); };
  var CHECK = '<svg width="12" height="12" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10.5l3 3 7-7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------- Generic form validation (contact, account, comments, password) ---------- */
  var RULES = {
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Enter a valid email address, like name@example.com.'; },
    required: function (v, el) { return v ? '' : (el.dataset.label || 'This field') + ' is required.'; },
    min8: function (v) { return v.length >= 8 ? '' : 'Use at least 8 characters.'; },
    match: function (v, el) { var o = document.getElementById(el.dataset.match); return o && o.value === v ? '' : 'Passwords don’t match.'; }
  };
  function validate(form) {
    var errors = [];
    $$('[data-rules]', form).forEach(function (el) {
      var v = el.type === 'checkbox' ? (el.checked ? 'on' : '') : el.value.trim(), msg = '';
      el.dataset.rules.split(' ').some(function (r) { msg = RULES[r](v, el); return !!msg; });
      var err = $('#' + el.id + '-error');
      el.setAttribute('aria-invalid', String(!!msg));
      if (err) { err.textContent = msg; err.hidden = !msg; }
      el.closest('.field') && el.closest('.field').classList.toggle('has-error', !!msg);
      if (msg) errors.push({ el: el, msg: msg });
    });
    var sum = $('[data-error-summary]', form);
    if (sum) {
      sum.hidden = !errors.length;
      if (errors.length) {
        sum.innerHTML = '<p><strong>Please fix ' + errors.length + ' error' + (errors.length > 1 ? 's' : '') + ':</strong></p><ul>' + errors.map(function (e) { return '<li><a href="#' + e.el.id + '">' + esc(e.msg) + '</a></li>'; }).join('') + '</ul>';
        sum.focus();
      }
    } else if (errors.length) errors[0].el.focus();
    return !errors.length;
  }
  function submitting(btn, fn) { btn.classList.add('is-loading'); btn.disabled = true; btn.setAttribute('aria-busy', 'true'); setTimeout(function () { btn.classList.remove('is-loading'); btn.disabled = false; btn.removeAttribute('aria-busy'); fn(); }, 900); }
  $$('form[data-validate]').forEach(function (f) {
    on(f, 'submit', function (e) {
      e.preventDefault();
      if (!validate(f)) return;
      var btn = $('button[type="submit"]', f);
      submitting(btn, function () {
        var custom = f.dataset.validate;
        if (custom === 'login' && $('#login-password', f).value !== 'ocean2026') {
          var s = $('[data-error-summary]', f); s.hidden = false; s.innerHTML = '<p><strong>Incorrect email or password.</strong> Check your details or reset your password. (Demo password: ocean2026)</p>'; s.focus(); return;
        }
        if (custom === 'password' && $('#store-password', f).value !== 'ocean') {
          var s2 = $('[data-error-summary]', f); s2.hidden = false; s2.innerHTML = '<p><strong>Wrong password.</strong> Try again. (Demo password: ocean)</p>'; s2.focus(); return;
        }
        var ok = $(f.dataset.success || '[data-form-success]', f.parentNode) || $('[data-form-success]', f);
        if (ok) { f.hidden = true; ok.hidden = false; ok.focus(); }
        else U.toast('Done');
      });
    });
  });

  /* =========================================================
     FACETED FILTERING (collection + search)
     ========================================================= */
  function Facets(root, baseList, opts) {
    opts = opts || {};
    var state = { avail: [], type: [], goal: [], rating: [], sale: [], tag: [], min: 0, max: 0, sort: root.dataset.defaultSort || 'featured', page: 1 };
    var PER = 9;
    var all = baseList.filter(function (p) { return !p.hidden; });
    var priceMax = Math.ceil(Math.max.apply(null, all.map(function (p) { return p.price; }).concat([100])) / 50) * 50;
    state.max = priceMax;
    var GROUPS = [
      { key: 'avail', label: 'Availability', values: function () { return [['in', 'In stock'], ['out', 'Out of stock']]; }, test: function (p, v) { return v === 'in' ? !U.isSoldOut(p) : U.isSoldOut(p); } },
      { key: 'price', label: 'Price' },
      { key: 'type', label: 'Format', values: function () { return ['Powders', 'Capsules', 'Gummies', 'Drops', 'Accessories'].map(function (t) { return [t, t]; }); }, test: function (p, v) { return p.type === v; } },
      { key: 'goal', label: 'Goal', values: function () { return (D.GOALS || []).map(function (g) { return [g.key, g.title]; }); }, test: function (p, v) { return (p.goals || []).indexOf(v) > -1; } },
      { key: 'rating', label: 'Customer rating', values: function () { return [['4.5', '4.5 ★ & up'], ['4', '4 ★ & up']]; }, test: function (p, v) { return (p.rating || 0) >= +v; } },
      { key: 'sale', label: 'Offers', values: function () { return [['sale', 'On sale'], ['subscribe', 'Subscribe & Save']]; }, test: function (p, v) { return v === 'sale' ? !!p.compare : !!p.sellingPlans; } },
      { key: 'tag', label: 'Collection', values: function () { return [['new', 'New in'], ['best', 'Best sellers']]; }, test: function (p, v) { return v === 'best' ? (p.reviews || 0) >= 400 : p.tags.indexOf(v) > -1; } }
    ];
    var grid = $('[data-results]', root), countEl = $$('[data-count-results]', root), chips = $('[data-active]', root);
    var side = $('[data-filters]', root), empty = $('[data-empty]', root), pager = $('[data-pager]', root);

    function passes(p, skip) {
      for (var i = 0; i < GROUPS.length; i++) {
        var g = GROUPS[i]; if (g.key === skip) continue;
        if (g.key === 'price') { if (p.price < state.min || p.price > state.max) return false; continue; }
        var sel = state[g.key]; if (sel.length && !sel.some(function (v) { return g.test(p, v); })) return false;
      }
      return true;
    }
    function sorted(list) {
      var l = list.slice();
      var s = state.sort;
      if (s === 'price-asc') l.sort(function (a, b) { return a.price - b.price; });
      else if (s === 'price-desc') l.sort(function (a, b) { return b.price - a.price; });
      else if (s === 'best') l.sort(function (a, b) { return b.reviews - a.reviews; });
      else if (s === 'az') l.sort(function (a, b) { return a.title.localeCompare(b.title); });
      else if (s === 'new') l.sort(function (a, b) { return (b.tags.indexOf('new') > -1) - (a.tags.indexOf('new') > -1) || b.id - a.id; });
      return l;
    }
    function renderFilters() {
      side.querySelector('[data-groups]').innerHTML = GROUPS.map(function (g, gi) {
        if (g.key === 'price') {
          return '<details class="fgroup" open><summary>Price</summary><div class="fgroup__body">' +
            '<div class="range" style="--a:' + (state.min / priceMax * 100) + '%;--b:' + (state.max / priceMax * 100) + '%"><input type="range" min="0" max="' + priceMax + '" step="10" value="' + state.min + '" aria-label="Minimum price" data-range="min"><input type="range" min="0" max="' + priceMax + '" step="10" value="' + state.max + '" aria-label="Maximum price" data-range="max"></div>' +
            '<div class="range__inputs"><label class="field field--sm"><span>From</span><input type="number" inputmode="numeric" min="0" max="' + priceMax + '" value="' + state.min + '" data-price="min"></label><span aria-hidden="true">–</span><label class="field field--sm"><span>To</span><input type="number" inputmode="numeric" min="0" max="' + priceMax + '" value="' + state.max + '" data-price="max"></label></div>' +
            '<p class="fgroup__note">The highest price is ' + money(priceMax) + '</p></div></details>';
        }
        var vals = g.values(), sel = state[g.key];
        if (g.chips) {
          return '<details class="fgroup"><summary>' + g.label + (sel.length ? ' <span class="fgroup__n">' + sel.length + '</span>' : '') + '</summary><div class="fgroup__body"><ul class="fsizes">' + vals.map(function (v) {
            var n = all.filter(function (p) { return passes(p, g.key) && g.test(p, v[0]); }).length, checked = sel.indexOf(v[0]) > -1, dis = !n && !checked, id = 'f-' + g.key + '-' + String(v[0]).replace(/\W/g, '');
            return '<li><input class="visually-hidden" type="checkbox" id="' + id + '" value="' + esc(v[0]) + '" data-group="' + g.key + '"' + (checked ? ' checked' : '') + (dis ? ' disabled' : '') + '><label class="fchip' + (dis ? ' is-disabled' : '') + '" for="' + id + '">' + esc(v[1]) + '</label></li>';
          }).join('') + '</ul></div></details>';
        }
        var items = vals.map(function (v) {
          var n = all.filter(function (p) { return passes(p, g.key) && g.test(p, v[0]); }).length;
          var checked = sel.indexOf(v[0]) > -1, dis = !n && !checked;
          var id = 'f-' + g.key + '-' + String(v[0]).replace(/\W/g, '');
          return '<li><label class="fcheck' + (dis ? ' is-disabled' : '') + '" for="' + id + '"><input type="checkbox" id="' + id + '" value="' + esc(v[0]) + '" data-group="' + g.key + '"' + (checked ? ' checked' : '') + (dis ? ' disabled' : '') + '>' +
            (g.swatch ? '<span class="fcheck__sw" style="--sw:' + D.METALS[v[0]].hex + '"></span>' : '<span class="fcheck__box" aria-hidden="true">' + CHECK + '</span>') +
            '<span class="fcheck__label">' + esc(v[1]) + '</span><span class="fcheck__count">(' + n + ')<span class="visually-hidden"> products</span></span></label></li>';
        }).join('');
        return '<details class="fgroup"' + (gi < 5 ? ' open' : '') + '><summary>' + g.label + (sel.length ? ' <span class="fgroup__n">' + sel.length + '</span>' : '') + '</summary><div class="fgroup__body"><ul class="fgroup__list">' + items + '</ul></div></details>';
      }).join('');
    }
    function renderChips() {
      var list = [];
      GROUPS.forEach(function (g) {
        if (g.key === 'price') { if (state.min > 0 || state.max < priceMax) list.push({ g: 'price', label: 'Price: ' + money(state.min) + '–' + money(state.max) }); return; }
        state[g.key].forEach(function (v) { var lab = g.values().filter(function (x) { return x[0] === v; })[0][1]; list.push({ g: g.key, v: v, label: g.label + ': ' + lab }); });
      });
      chips.innerHTML = list.map(function (c) { return '<li><button class="chip" data-remove-filter="' + c.g + '"' + (c.v ? ' data-value="' + esc(c.v) + '"' : '') + ' aria-label="Remove filter ' + esc(c.label) + '">' + esc(c.label) + ' <span aria-hidden="true">×</span></button></li>'; }).join('') +
        (list.length ? '<li><button class="chip chip--clear" data-clear-all>Clear all</button></li>' : '');
      chips.hidden = !list.length;
      $$('[data-filter-count]', root).forEach(function (b) { b.textContent = list.length ? '(' + list.length + ')' : ''; });
    }
    function renderGrid(withLoad) {
      var list = sorted(all.filter(function (p) { return passes(p); }));
      countEl.forEach(function (c) { c.textContent = list.length + ' product' + (list.length === 1 ? '' : 's'); });
      var pages = Math.max(1, Math.ceil(list.length / PER)); if (state.page > pages) state.page = pages;
      var slice = list.slice((state.page - 1) * PER, state.page * PER);
      function paint() {
        grid.removeAttribute('aria-busy');
        var cards = slice.map(U.cardHTML);
        grid.innerHTML = cards.join('');
        empty.hidden = list.length > 0; grid.hidden = !list.length;
        pager.innerHTML = pages > 1 ? '<button class="pager__btn" data-page="' + (state.page - 1) + '"' + (state.page === 1 ? ' disabled' : '') + ' aria-label="Previous page"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
          Array.apply(null, Array(pages)).map(function (_, i) { var n = i + 1; return '<button class="pager__btn' + (n === state.page ? ' is-current' : '') + '" data-page="' + n + '"' + (n === state.page ? ' aria-current="page"' : '') + ' aria-label="Page ' + n + '">' + n + '</button>'; }).join('') +
          '<button class="pager__btn" data-page="' + (state.page + 1) + '"' + (state.page === pages ? ' disabled' : '') + ' aria-label="Next page"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' : '';
        var showBtn = $('[data-show-results]', root); if (showBtn) showBtn.textContent = 'Show ' + list.length + ' result' + (list.length === 1 ? '' : 's');
      }
      if (withLoad) { grid.hidden = false; empty.hidden = true; grid.setAttribute('aria-busy', 'true'); grid.innerHTML = U.skeletonCards(Math.min(6, Math.max(3, slice.length))); setTimeout(paint, 380); }
      else paint();
    }
    function update(load) { renderFilters(); renderChips(); renderGrid(load !== false); }

    on(side, 'change', function (e) {
      var t = e.target;
      if (t.dataset.group) { var arr = state[t.dataset.group]; var i = arr.indexOf(t.value); if (t.checked && i < 0) arr.push(t.value); if (!t.checked && i > -1) arr.splice(i, 1); state.page = 1; var id = t.id; update(); var again = $('#' + id); if (again) again.focus(); }
      if (t.dataset.price) { var v = Math.max(0, Math.min(priceMax, +t.value || 0)); state[t.dataset.price] = v; if (state.min > state.max) { var x = state.min; state.min = state.max; state.max = x; } state.page = 1; update(); }
    });
    on(side, 'input', function (e) {
      var t = e.target; if (!t.dataset.range) return;
      state[t.dataset.range] = +t.value; if (state.min > state.max - 10) { if (t.dataset.range === 'min') state.min = state.max - 10; else state.max = state.min + 10; t.value = state[t.dataset.range]; }
      var r = t.parentNode; r.style.setProperty('--a', state.min / priceMax * 100 + '%'); r.style.setProperty('--b', state.max / priceMax * 100 + '%');
      $('[data-price="min"]', side).value = state.min; $('[data-price="max"]', side).value = state.max;
      clearTimeout(t._d); t._d = setTimeout(function () { state.page = 1; renderChips(); renderGrid(true); }, 250);
    });
    on(root, 'click', function (e) {
      var rm = e.target.closest('[data-remove-filter]');
      if (rm) { var g = rm.dataset.removeFilter; if (g === 'price') { state.min = 0; state.max = priceMax; } else state[g].splice(state[g].indexOf(rm.dataset.value), 1); update(); return; }
      if (e.target.closest('[data-clear-all]')) { GROUPS.forEach(function (g) { if (g.key !== 'price') state[g.key] = []; }); state.min = 0; state.max = priceMax; state.page = 1; update(); return; }
      var pg = e.target.closest('[data-page]'); if (pg && !pg.disabled) { state.page = +pg.dataset.page; renderGrid(true); root.scrollIntoView({ behavior: U.reduceMotion ? 'auto' : 'smooth' }); return; }
      var tg = e.target.closest('[data-filter-toggle]');
      if (tg) {
        openMobile(tg.dataset.focusGroup); return;
      }
      if (e.target.closest('[data-close-filters]') || e.target.closest('[data-show-results]')) closeMobile();
    });
    on($('[data-sort]', root), 'change', function (e) { state.sort = e.target.value; state.page = 1; renderGrid(true); });
    function openMobile(group) {
      side.classList.add('is-open'); body.classList.add('lock'); side.setAttribute('aria-modal', 'true'); side.setAttribute('role', 'dialog'); $$('[data-filter-toggle]', root).forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
      setTimeout(function () { var tgt = group ? $$('.fgroup summary', side).filter(function (s) { return s.textContent.indexOf(group) === 0; })[0] : $('[data-close-filters]', side); if (tgt) { if (tgt.parentNode.tagName === 'DETAILS') tgt.parentNode.open = true; tgt.focus(); } }, 60);
    }
    function closeMobile() { if (!side.classList.contains('is-open')) return; $$('[data-filter-toggle]', root).forEach(function (b) { b.setAttribute('aria-expanded', 'false'); }); side.classList.remove('is-open'); body.classList.remove('lock'); side.removeAttribute('aria-modal'); side.removeAttribute('role'); var b = $('[data-filter-toggle]', root); if (b) b.focus(); }
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMobile(); });
    document.addEventListener('ocean:refresh', function () { update(false); });
    update(false);
    if (U.qs('filters') === 'open') setTimeout(function () { openMobile(); }, 200);
    return { state: state, update: update };
  }

  /* ---------- Collection ---------- */
  if (is('collection')) {
    var handle = U.qs('c') || 'all';
    var col = D.COLLECTIONS.filter(function (c) { return c.handle === handle; })[0] || D.COLLECTIONS[0];
    var base = col.match ? D.PRODUCTS.filter(col.match) : D.PRODUCTS.slice();
    $('[data-col-title]').textContent = col.title;
    $('[data-col-crumb]').textContent = col.title;
    $('[data-col-desc]').textContent = col.desc;
    document.title = col.title + ' | Lagoon';
    var hero = $('[data-col-image]');
    var imgId = col.image || (base.filter(function (p) { return p.photo; })[0] || {}).photo;
    if (imgId) hero.innerHTML = '<img src="' + D.img(imgId, 1200, 700) + '" alt="" width="1200" height="700">'; else hero.hidden = true;
    $$('[data-col-nav] a').forEach(function (a) { if (a.dataset.handle === handle) a.setAttribute('aria-current', 'page'); });
    /* header extras: live stats + photo chips for sibling collections */
    var live = base.filter(function (x) { return !x.hidden; });
    var minP = live.length ? Math.min.apply(null, live.map(function (x) { return x.price; })) : 0;
    var copy = $('.chero__copy');
    if (copy && live.length) {
      var meta = document.createElement('ul'); meta.className = 'chero__meta';
      meta.innerHTML = '<li><strong>' + live.length + '</strong> products</li><li>From <strong data-money="' + minP + '">' + money(minP) + '</strong></li><li><strong>60-day</strong> promise</li><li>Ships in <strong>2 days</strong></li>';
      copy.insertBefore(meta, $('[data-col-nav]'));
    }
    $$('[data-col-nav] a').forEach(function (a) {
      var c = D.COLLECTIONS.filter(function (x) { return x.handle === a.dataset.handle; })[0];
      var ps = c && c.match ? D.PRODUCTS.filter(function (x) { return !x.hidden && c.match(x); }) : D.PRODUCTS.filter(function (x) { return !x.hidden; });
      var id = (c && c.image) || (ps.filter(function (x) { return x.photo; })[0] || {}).photo;
      if (id && !a.querySelector('img')) a.insertAdjacentHTML('afterbegin', '<img src="' + D.img(id, 96, 96) + '" alt="" width="32" height="32" loading="lazy">');
    });
    if (!base.length) {
      $('[data-facets]').hidden = true; $('[data-col-empty]').hidden = false;
    } else Facets($('[data-facets]'), base, {});
  }

  /* ---------- Collection list ---------- */
  if (is('list-collections')) {
    var listEl = $('[data-collection-list]');
    listEl.innerHTML = D.COLLECTIONS.filter(function (c) { var n = c.match ? D.PRODUCTS.filter(function (p) { return !p.hidden && c.match(p); }).length : 1; return n > 0; }).map(function (c, i) {
      var prods = c.match ? D.PRODUCTS.filter(function (p) { return !p.hidden && c.match(p); }) : D.PRODUCTS.filter(function (p) { return !p.hidden; });
      var imgId = c.image || (prods.filter(function (p) { return p.photo; })[0] || {}).photo;
      return '<li class="ccard' + (i === 0 ? ' ccard--wide' : '') + (imgId ? '' : ' ccard--noimg') + '"><a href="' + R + 'collection/?c=' + c.handle + '">' +
        '<div class="ccard__media">' + (imgId ? '<img src="' + D.img(imgId, 900, 1000) + '" alt="" width="450" height="500"' + (i < 2 ? ' fetchpriority="high"' : ' loading="lazy"') + '>' : '<span class="ccard__mono" aria-hidden="true">' + c.title.charAt(0) + '</span>') + '</div>' +
        '<div class="ccard__body"><div><h2>' + esc(c.title) + '</h2><p>' + prods.length + ' product' + (prods.length === 1 ? '' : 's') + (prods.length ? ' · from <span data-money="' + Math.min.apply(null, prods.map(function (x) { return x.price; })) + '">' + money(Math.min.apply(null, prods.map(function (x) { return x.price; }))) + '</span>' : '') + '</p></div>' +
        '<span class="ccard__thumbs" aria-hidden="true">' + prods.filter(function (x) { return x.photo; }).slice(0, 3).map(function (x) { return '<img src="' + D.img(x.photo, 80, 80, x.fp) + '" alt="" width="34" height="34" loading="lazy">'; }).join('') + '</span><span class="ccard__arrow" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div></a></li>';
    }).join('');
  }

  /* =========================================================
     PRODUCT
     ========================================================= */
  /* True-size view: the piece drawn at 1:1 against a millimetre ruler (96 CSS px per inch). */
  function trueSize(p) {
    if (!p.size) return '';
    var PX = 3.7795, mm = p.size.mm, W = 64, H = 34, cx = 32, cy = 18, sh = '';
    var f = 'var(--ts-metal)';
    if (p.size.shape === 'circle') sh = '<circle cx="' + cx + '" cy="' + cy + '" r="' + mm / 2 + '" fill="' + f + '"/>';
    if (p.size.shape === 'ring') sh = '<rect x="' + (cx - 15) + '" y="' + (cy - 1) + '" width="30" height="2" rx="1" fill="' + f + '"/><circle cx="' + cx + '" cy="' + cy + '" r="' + mm / 2 + '" fill="#F4F7FA" stroke="' + f + '" stroke-width="0.8"/>';
    if (p.size.shape === 'hoop') sh = '<circle cx="' + cx + '" cy="' + cy + '" r="' + (mm / 2 - 1.2) + '" fill="none" stroke="' + f + '" stroke-width="2.4"/>';
    if (p.size.shape === 'bar') sh = '<rect x="' + (cx - mm / 2) + '" y="2" width="' + mm + '" height="' + (H - 6) + '" rx="' + Math.min(1.5, mm / 3) + '" fill="' + f + '"/>';
    if (p.size.shape === 'band') sh = '<rect x="' + (cx - 10) + '" y="' + (cy - mm / 2) + '" width="20" height="' + mm + '" rx="' + mm / 2 + '" fill="' + f + '"/>';
    var ticks = '';
    for (var t = 0; t <= W; t++) ticks += '<line x1="' + t + '" y1="' + H + '" x2="' + t + '" y2="' + (H - (t % 10 === 0 ? 3 : t % 5 === 0 ? 2 : 1)) + '" stroke="#5B6463" stroke-width="0.15"/>' + (t % 10 === 0 ? '<text x="' + t + '" y="' + (H - 3.6) + '" font-size="2" text-anchor="middle" fill="#3E4645">' + t + '</text>' : '');
    return '<figure class="tsize"><svg class="tsize__svg" viewBox="0 0 ' + W + ' ' + H + '" width="' + Math.round(W * PX) + '" height="' + Math.round(H * PX) + '" role="img" aria-label="' + esc(p.title) + ' drawn at actual size: ' + esc(p.size.label) + '">' + sh + ticks + '<line x1="0" y1="' + H + '" x2="' + W + '" y2="' + H + '" stroke="#5B6463" stroke-width="0.25"/></svg>' +
      '<figcaption><strong>' + esc(p.size.label) + '</strong><span>Shown at actual size on most screens. Ruler in millimetres.</span></figcaption></figure>';
  }
  function wornWith(p) {
    var comp = D.PRODUCTS.filter(function (x) { return x.id !== p.id && !x.hidden && x.photo && x.type !== p.type && !U.isSoldOut(x); }).slice(0, 3);
    if (!comp.length) return '';
    return '<div class="worn"><p class="worn__title">Pairs well with</p><ul class="worn__list">' + comp.map(function (x) {
      return '<li class="worn__item"><a class="worn__img" href="' + R + 'product/?id=' + x.id + '" tabindex="-1" aria-hidden="true"><img src="' + D.img(x.photo, 300, 300, x.fp) + '" alt="" width="150" height="150" loading="lazy"></a>' +
        '<a class="worn__name" href="' + R + 'product/?id=' + x.id + '">' + esc(x.title) + '</a><p class="worn__price">' + U.priceHTML(x) + '</p>' +
        '<button class="worn__add" ' + (x.sizes.length > 1 || x.metals.length > 1 ? 'data-quick' : 'data-add') + '="' + x.id + '">' + (x.sizes.length > 1 || x.metals.length > 1 ? 'Choose' : 'Add') + '<span class="visually-hidden"> ' + esc(x.title) + '</span></button></li>';
    }).join('') + '</ul></div>';
  }
  function planPicker(p, sel) {
    if (!p.sellingPlans) return '';
    var opts = [{ id: '', name: 'One-time purchase', note: 'Ready to ship in 2 working days.', off: 0 }].concat(p.sellingPlans);
    return '<fieldset class="plans"><legend class="opt__label">Purchase options</legend>' + opts.map(function (o) {
      return '<label class="plan' + ((sel.plan || '') === o.id ? ' is-on' : '') + '"><input type="radio" name="p-plan" value="' + o.id + '"' + ((sel.plan || '') === o.id ? ' checked' : '') + '><span class="plan__dot" aria-hidden="true"></span><span class="plan__body"><strong>' + esc(o.name) + '</strong><span>' + esc(o.note) + '</span></span><span class="plan__price" data-money="' + p.price * (1 - o.off) + '">' + money(p.price * (1 - o.off)) + '</span>' + (o.off ? '<span class="plan__save">Save ' + Math.round(o.off * 100) + '%</span>' : '') + '</label>';
    }).join('') + '</fieldset>';
  }
  function planOff(p, sel) { var pl = sel.plan && p.sellingPlans ? p.sellingPlans.filter(function (x) { return x.id === sel.plan; })[0] : null; return pl ? pl.off : 0; }

  if (is('product')) {
    var p = U.byId(U.qs('id')) || U.byId(2);
    var firstAvail = p.sizes.filter(function (s) { return U.variantState(p, p.metals[0], s) === 'available'; })[0] || p.sizes[0];
    var sel = { metal: p.metals[0], size: firstAvail, qty: 1, plan: p.sellingPlans ? p.sellingPlans[0].id : '' };
    document.title = p.title + ' | Lagoon';
    $('[data-p-crumb-type]').textContent = p.giftCard ? 'Gift cards' : p.type; $('[data-p-crumb-type]').href = p.giftCard ? R + 'collections/' : R + 'collection/?c=' + p.type.toLowerCase();
    $('[data-p-crumb]').textContent = p.title;

    /* media column: gallery (images, video, 3D in mixed aspect ratios) | true size, then "worn with" */
    var gal = $('[data-gallery]'), list = U.mediaList(p);
    var images = list.filter(function (m) { return m.type === 'image'; });
    var galHTML;
    if (p.giftCard) galHTML = '<div class="pg__giftcard"><div class="gc__card gc__card--lg" role="img" aria-label="Lagoon gift card"><div class="gc__card-top"><span>LAGOON</span></div><p class="gc__card-amount">Gift card</p><p class="gc__card-foot">Never expires · Delivered by email</p></div></div>';
    else if (!list.length) galHTML = '<div class="pg__placeholder">' + U.PLACEHOLDER + '<p>Image coming soon</p></div>';
    else galHTML = '<ul class="pg__track" data-track>' + list.map(function (m, i) {
      var cls = 'pg__item pg__item--' + i + ' pg__item--' + m.type + (m.ratio > 1.1 ? ' is-wide' : m.ratio === 1 ? ' is-square' : '');
      var inner = m.type === 'image' ? '<button class="pg__zoom" data-zoom="' + images.indexOf(m) + '" aria-label="Open image ' + (images.indexOf(m) + 1) + ' of ' + images.length + ' in full screen">' + U.mediaHTML(p, m, i, { w: 1400 }) + '</button>' : U.mediaHTML(p, m, i, { w: 1400 });
      return '<li class="' + cls + '">' + inner + '</li>';
    }).join('') + '</ul><p class="pg__counter" aria-hidden="true"><span data-pg-n>1</span> / ' + list.length + '</p>';
    var ts = trueSize(p);
    gal.innerHTML = (ts ? '<div class="pg__tabs" role="tablist" aria-label="Media view"><button type="button" role="tab" class="pg__tab is-active" aria-selected="true" aria-controls="pg-media" id="pg-tab-media">Photos &amp; video</button><button type="button" role="tab" class="pg__tab" aria-selected="false" aria-controls="pg-size" id="pg-tab-size" tabindex="-1">True size</button></div>' : '') +
      '<div class="pg__panel" id="pg-media" role="tabpanel" aria-labelledby="pg-tab-media">' + galHTML + '</div>' +
      (ts ? '<div class="pg__panel" id="pg-size" role="tabpanel" aria-labelledby="pg-tab-size" hidden>' + ts + '</div>' : '') +
      (p.giftCard ? '' : wornWith(p));
    $$('.pg__tab', gal).forEach(function (t, i, all) {
      on(t, 'click', function () { all.forEach(function (x) { var o = x === t; x.classList.toggle('is-active', o); x.setAttribute('aria-selected', String(o)); x.tabIndex = o ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !o; }); });
      on(t, 'keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { var n = all[(i + (e.key === 'ArrowRight' ? 1 : all.length - 1)) % all.length]; n.focus(); n.click(); } });
    });
    var track = $('[data-track]', gal);
    on(track, 'scroll', function () { var n = Math.round(track.scrollLeft / track.clientWidth) + 1; $('[data-pg-n]', gal).textContent = n; }, { passive: true });
    var lb = $('#lightbox'), li = 0;
    var showLb = function (i) { li = (i + images.length) % images.length; $('[data-lb-img]').src = images[li].src(2000); $('[data-lb-img]').alt = images[li].alt; $('[data-lb-n]').textContent = (li + 1) + ' / ' + images.length; };
    on(gal, 'click', function (e) { var z = e.target.closest('[data-zoom]'); if (z) { showLb(+z.dataset.zoom); U.openLayer(lb, '[data-close-modal]'); } });
    on($('[data-lb-prev]'), 'click', function () { showLb(li - 1); });
    on($('[data-lb-next]'), 'click', function () { showLb(li + 1); });

    /* info column */
    var info = $('[data-pinfo]');
    function giftAmount() { return +String(sel.size).replace('$', ''); }
    function unitNow() { return p.giftCard ? giftAmount() : p.price * (1 - planOff(p, sel)); }
    function priceBlock() {
      if (p.giftCard) return '<strong data-money="' + giftAmount() + '">' + money(giftAmount()) + '</strong>';
      var off = planOff(p, sel);
      if (off) return '<strong data-money="' + unitNow() + '">' + money(unitNow()) + '</strong><s data-money="' + p.price + '">' + money(p.price) + '</s>';
      return U.priceHTML(p) + (p.compare ? '<span class="badge badge--sale">Save ' + Math.round((1 - p.price / p.compare) * 100) + '%</span>' : '');
    }
    function notice(st) {
      if (st === 'available') return p.giftCard ? '<p class="stock"><span></span>Delivered by email, usually within minutes</p>' : '<p class="stock"><span></span>In stock, ready to ship</p>';
      var what = 'Size ' + sel.size + ' in ' + D.METALS[sel.metal].label;
      var msg = U.isSoldOut(p) ? 'This product is sold out.' : (st === 'soldout' ? what + ' is sold out.' : what + ' isn’t made.');
      return '<div class="pnotice" role="status"><p><strong>' + msg + '</strong> ' + (U.isSoldOut(p) ? 'A fresh batch is on the way.' : 'Choose another option above.') + '</p></div>';
    }
    function deliveryLine() {
      var d = new Date(), add = 0, n = 0; while (n < 4) { add++; var t = new Date(d.getTime() + add * 864e5); if (t.getDay() % 6) n++; }
      var when = new Date(d.getTime() + add * 864e5).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      var h = 14 - d.getHours(), cut = h > 0 ? 'Order in the next <strong>' + h + 'h</strong> for' : 'Order now for';
      return '<p class="pinfo__eta"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="7" cy="18" r="1.6" fill="currentColor"/><circle cx="17" cy="18" r="1.6" fill="currentColor"/></svg><span>' + cut + ' delivery by <strong>' + when + '</strong></span></p>';
    }
    function renderInfo() {
      var st = U.variantState(p, sel.metal, sel.size), unit = unitNow();
      var gift = p.giftCard ? '<div class="giftto"><label class="fcheck" for="gift-send"><input type="checkbox" id="gift-send"' + (sel.gift ? ' checked' : '') + '><span class="fcheck__box" aria-hidden="true">' + CHECK + '</span><span class="fcheck__label">Send it to someone as a gift</span></label>' +
        '<div class="giftto__fields form-grid" data-gift-fields' + (sel.gift ? '' : ' hidden') + '>' +
          '<div class="field"><label for="g-email">Recipient email <span class="muted">(required)</span></label><input id="g-email" type="email" autocomplete="off" aria-describedby="g-email-error"' + (sel.gift ? ' required aria-required="true"' : '') + ' value="' + esc(sel.gEmail || '') + '"><p class="field__error" id="g-email-error" hidden></p></div>' +
          '<div class="field"><label for="g-name">Recipient name <span class="muted">(optional)</span></label><input id="g-name" autocomplete="off" value="' + esc(sel.gName || '') + '"></div>' +
          '<div class="field field--full"><label for="g-msg">Message <span class="muted">(optional)</span></label><textarea id="g-msg" rows="3" maxlength="200">' + esc(sel.gMsg || '') + '</textarea><span class="field__count"><span data-gmsg-n>' + (sel.gMsg || '').length + '</span>/200</span></div>' +
          '<div class="field"><label for="g-date">Send on <span class="muted">(optional)</span></label><input id="g-date" type="date" value="' + esc(sel.gDate || '') + '"></div>' +
        '</div></div>' : '';
      info.innerHTML =
        '<p class="eyebrow">' + (p.giftCard ? 'Gift card' : p.type + (p.stone !== 'None' ? ' · ' + p.stone : '')) + '</p>' +
        '<h1 class="pinfo__title">' + esc(p.title) + '</h1>' +
        (p.rating && p.reviews ? '<p class="pinfo__rating"><span class="stars" aria-hidden="true">★★★★★</span> ' + p.rating.toFixed(1) + ' out of 5 <span>(' + p.reviews + ' ratings)</span></p>' : '') +
        '<div class="pinfo__price" aria-live="polite" aria-atomic="true">' + priceBlock() + '</div>' +
        (p.giftCard ? '' : '<ul class="pinfo__hl"><li>' + esc(p.stone) + '</li><li>Third-party tested</li><li>Ships in 2 days</li></ul>') +
        (p.unitPer ? '<p class="pinfo__unit">Unit price ' + U.unitPrice(p) + '</p>' : '') +
        (p.giftCard ? '<p class="pinfo__tax">Delivered by email. No shipping needed.</p>' : '<p class="pinfo__tax">Tax included. <a href="' + R + 'page/#shipping">Shipping</a> calculated at checkout.</p>') +
        (p.giftCard ? '' : '<p class="pinfo__instal">Pay in 4 interest-free instalments of <strong>' + money(unit / 4) + '</strong> <span class="nowrap">with <span class="shop-pay-mark">shop<b>Pay</b></span></span></p>') +
        '<form class="pinfo__form" data-pform novalidate>' +
          U.optionHTML(p, sel, 'p') + planPicker(p, sel) + gift +
                    notice(st) + (st === 'available' && !p.giftCard ? deliveryLine() : '') +
          '<div class="pinfo__buy">' +
            '<div class="qty qty--lg" role="group" aria-label="Quantity"><button type="button" aria-label="Decrease quantity" data-pq="-1"' + (st !== 'available' ? ' disabled' : '') + '>−</button><input type="number" min="1" value="' + sel.qty + '" aria-label="Quantity" data-pq-input' + (st !== 'available' ? ' disabled' : '') + '><button type="button" aria-label="Increase quantity" data-pq="1"' + (st !== 'available' ? ' disabled' : '') + '>+</button></div>' +
            (st === 'available' ? '<button type="submit" class="btn btn--primary btn--lg pinfo__atc" data-atc>Add to bag · <span data-money="' + unit * sel.qty + '">' + money(unit * sel.qty) + '</span></button>' : '<button type="button" class="btn btn--primary btn--lg pinfo__atc" disabled data-atc>' + (st === 'soldout' ? 'Sold out' : 'Unavailable') + '</button>') +
          '</div>' +
          '<p class="form-msg is-error" role="alert" data-p-error hidden></p>' +
          (st === 'available' ? '<button type="button" class="accel__btn accel__btn--shop accel__btn--wide" aria-label="Buy with Shop Pay">Buy with <strong>shop</strong><em>Pay</em></button><button type="button" class="pinfo__more-pay" data-more-pay>More payment options</button>' : '') +
        '</form>' +
        (p.giftCard ? '' : '<div class="pickup"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10l8-6 8 6v10H4z M9 20v-6h6v6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg><div><p><strong>Pickup available at Lagoon Studio</strong></p><p class="muted">Usually ready in 24 hours</p><button type="button" class="link-btn" data-store-info>View store information</button></div></div>') +
        '<ul class="usps">' + (p.giftCard ? '<li><span class="usps__i">' + CHECK + '</span>Delivered by email on your date</li><li><span class="usps__i">' + CHECK + '</span>Never expires</li>' :
          '<li><span class="usps__i">' + CHECK + '</span>Free shipping over ' + money(50) + '</li><li><span class="usps__i">' + CHECK + '</span>60-day money-back promise</li><li><span class="usps__i">' + CHECK + '</span>Third-party tested, every batch</li><li><span class="usps__i">' + CHECK + '</span>Recyclable, plastic-light packaging</li>') + '</ul>' +
        '<div class="paccs">' +
          '<details open><summary>Description</summary><div><p>' + esc(p.desc) + '</p></div></details>' +
          (p.giftCard ? '' : (p.type === 'Accessories' ? '<details><summary>Materials &amp; care</summary><div><ul class="bullets"><li>' + esc(p.stone) + '</li><li>Hand wash with warm, soapy water</li><li>BPA-free and food safe</li></ul></div></details>' : '<details><summary>Ingredients &amp; how to use</summary><div><ul class="bullets"><li>Key ingredients: ' + esc(p.stone) + '</li><li>Take as directed on the label, ideally at the same time each day</li><li>Store in a cool, dry place, away from direct sunlight</li><li>Vegan, gluten-free and made in a GMP-certified facility</li></ul><p class="muted">*These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure or prevent any disease.</p></div></details>')) +
          (p.giftCard ? '<details><summary>How gift cards work</summary><div><p>Sent by email with a code to use at checkout. It never expires and can be spent on anything in the store, online or at our studio. Gift cards can’t be exchanged for cash.</p></div></details>' : '<details><summary>Shipping &amp; 60-day promise</summary><div><p>Free shipping over ' + money(50) + '. Orders ship within 2 working days. Not for you? Get your money back within 60 days, even on an empty pouch.</p></div></details>') +
          (p.sizes.length > 1 && /^(XS|S|M|L|XL)$/.test(p.sizes[0]) ? '<details><summary>Size guide</summary><div><table class="size-table"><caption class="visually-hidden">' + (p.gender === 'men' ? 'Men' : 'Women') + '’s sizes</caption><thead><tr><th scope="col">Size</th>' + (p.gender === 'men' ? '<th scope="col">Chest</th><th scope="col">Waist</th></tr></thead><tbody><tr><td>S</td><td>91–96 cm</td><td>76–81 cm</td></tr><tr><td>M</td><td>97–102 cm</td><td>82–87 cm</td></tr><tr><td>L</td><td>103–108 cm</td><td>88–93 cm</td></tr><tr><td>XL</td><td>109–114 cm</td><td>94–99 cm</td></tr>' : '<th scope="col">UK</th><th scope="col">Bust</th><th scope="col">Waist</th></tr></thead><tbody><tr><td>XS</td><td>6</td><td>80 cm</td><td>62 cm</td></tr><tr><td>S</td><td>8–10</td><td>84–88 cm</td><td>66–70 cm</td></tr><tr><td>M</td><td>12</td><td>92 cm</td><td>74 cm</td></tr><tr><td>L</td><td>14</td><td>97 cm</td><td>79 cm</td></tr><tr><td>XL</td><td>16</td><td>102 cm</td><td>84 cm</td></tr>') + '</tbody></table><p><a href="#size-guide" data-size-guide="' + (p.gender === 'men' ? 'men' : 'women') + '">Full size guide and how to measure</a></p></div></details>' : '') +
        '</div>' +
        '<div class="share"><span>Share</span><button type="button" class="share__btn" data-copy-link aria-label="Copy link"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg> Copy link</button></div>';
      U.bindOptions(info, p, sel, function () { saveGift(); renderInfo(); swapGallery(); });
      renderSticky(st);
    }
    /* the gallery follows the chosen colour (each colour has its own photo) */
    var galMetal = sel.metal;
    function swapGallery() {
      if (sel.metal === galMetal || !p.metalPhotos) return;
      galMetal = sel.metal;
      var nl = U.mediaList(p, sel.metal).filter(function (m) { return m.type === 'image'; });
      images.length = 0; nl.forEach(function (m) { images.push(m); });
      $$('.pg__track .pg__zoom img', gal).forEach(function (im, i) { if (!nl[i]) return; im.removeAttribute('srcset'); im.src = nl[i].src(1400); });
      var pi = $('.phl__media img'); if (pi) pi.src = nl[Math.min(2, nl.length - 1)].src(1200);
      $$('.pfocus__img img').forEach(function (im, i) { if (nl[i + 1]) im.src = nl[i + 1].src(900); });
    }
    function saveGift() { if (!p.giftCard) return; var g = function (id) { var el = $('#' + id); return el ? el.value : ''; }; sel.gEmail = g('g-email'); sel.gName = g('g-name'); sel.gMsg = g('g-msg'); sel.gDate = g('g-date'); }
    on(info, 'input', function (e) {
      if (e.target.id === 'engrave') { sel.engraving = e.target.value; $('[data-eng-count]').textContent = e.target.value.length + '/12'; }
      if (e.target.id === 'g-msg') $('[data-gmsg-n]').textContent = e.target.value.length;
    });
    on(info, 'click', function (e) {
      var q = e.target.closest('[data-pq]');
      if (q) { sel.qty = Math.max(1, sel.qty + +q.dataset.pq); $('[data-pq-input]').value = sel.qty; var a = $('[data-atc] [data-money]'); if (a) { a.setAttribute('data-money', unitNow() * sel.qty); a.textContent = money(unitNow() * sel.qty); } $('[data-p-error]').hidden = true; }
      if (e.target.closest('[data-copy-link]')) { try { navigator.clipboard.writeText(location.href); } catch (er) {} U.toast('Link copied'); }
      if (e.target.closest('[data-store-info]')) U.openLayer($('#store-info'), '[data-close-modal]');
      if (e.target.closest('[data-more-pay]')) { e.preventDefault(); U.toast('Shopify shows more payment options here'); }
      if (e.target.closest('.accel__btn')) U.toast('Accelerated checkout runs on Shopify');
    });
    on(info, 'change', function (e) {
      if (e.target.matches('[data-pq-input]')) sel.qty = Math.max(1, parseInt(e.target.value, 10) || 1);
      if (e.target.id === 'gift-send') { sel.gift = e.target.checked; $('[data-gift-fields]').hidden = !sel.gift; var gm = $('#g-email'); gm.required = sel.gift; if (sel.gift) { gm.setAttribute('aria-required', 'true'); gm.focus(); } else { gm.removeAttribute('aria-required'); gm.removeAttribute('aria-invalid'); $('#g-email-error').hidden = true; } }
    });
    function doAdd(btn) {
      var err = $('[data-p-error]');
      if (p.giftCard) {
        saveGift();
        var ge = $('#g-email'), gerr = $('#g-email-error');
        if (sel.gift && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sel.gEmail || '')) { ge.setAttribute('aria-invalid', 'true'); gerr.hidden = false; gerr.textContent = 'Enter the recipient’s email address.'; ge.focus(); return; }
        if (gerr) gerr.hidden = true;
      }
      btn.classList.add('is-loading'); btn.disabled = true;
      setTimeout(function () {
        btn.classList.remove('is-loading'); btn.disabled = false;
        var ok = U.addToCart(p.id, sel.qty, { metal: sel.metal, size: sel.size, engraving: sel.engraving, plan: sel.plan, price: p.giftCard ? giftAmount() : 0, recipient: p.giftCard && sel.gift ? (sel.gName || sel.gEmail) : '' });
        if (!ok && err) { err.hidden = false; err.textContent = 'You can only add ' + p.stock + ' of this item to your bag. Lower the quantity and try again.'; }
      }, 500);
    }
    on(info, 'submit', function (e) { e.preventDefault(); var b = $('[data-atc]', info); if (!b.disabled) doAdd(b); });

    /* sticky add to cart (theme setting) */
    var sticky = $('[data-sticky-atc]');
    function renderSticky(st) {
      sticky.innerHTML = '<div class="container sticky-atc__inner">' +
        (p.photo ? '<img src="' + U.primaryImg(p, 120, 120) + '" alt="" width="52" height="52">' : '<span class="sticky-atc__ph">' + (p.giftCard ? 'Lagoon' : U.PLACEHOLDER) + '</span>') +
        '<div class="sticky-atc__info"><p class="sticky-atc__title">' + esc(p.title) + '</p><p class="sticky-atc__opts">' + (p.giftCard ? 'Gift card' : p.sellingPlans ? (sel.plan ? 'Subscribe &amp; Save · every 30 days' : 'One-time purchase') : p.type) + '</p></div>' +
        '<p class="sticky-atc__price">' + priceBlock() + '</p>' +
        (st === 'available' ? '<button class="btn btn--primary" data-sticky-add>Add to bag</button>' : '<button class="btn btn--primary" disabled>' + (st === 'soldout' ? 'Sold out' : 'Unavailable') + '</button>') + '</div>';
      on($('[data-sticky-add]', sticky), 'click', function () { doAdd(this); });
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        var e = en[0]; var show = !e.isIntersecting && e.boundingClientRect.top < 0;
        sticky.classList.toggle('is-visible', show); sticky.setAttribute('aria-hidden', String(!show));
        $$('button', sticky).forEach(function (b) { b.tabIndex = show ? 0 : -1; });
      }, { threshold: 0 }).observe($('[data-atc-anchor]'));
    }
    renderInfo();

    /* Two theme sections any store can use: "Product highlights" (image + 4 quality points) and
       "Details in focus" (3-4 product images with captions). Content comes from the product, with
       per-type defaults; a merchant would fill these from metafields in the theme editor. */
    var extra = $('[data-p-extra]');
    if (extra && p.photo) {
      var ml = U.mediaList(p).filter(function (m) { return m.type === 'image'; });
      var PTS = {
        Powders: [['Mixes in seconds', 'Shake with water, milk or a smoothie: no clumps.'], ['Tastes good', 'Fresh, not grassy, with no added sugar.'], ['Full doses', 'Every ingredient and amount on the label.'], ['Lab tested', 'Every batch checked by an independent lab.']],
        Capsules: [['Easy to swallow', 'Small plant-based capsules, no fishy aftertaste.'], ['Gentle formula', 'Made to suit an everyday routine.'], ['Full doses', 'Every ingredient and amount on the label.'], ['Lab tested', 'Every batch checked by an independent lab.']],
        Gummies: [['Tastes great', 'Real fruit flavour with no added sugar.'], ['Plant-based', 'Pectin, not gelatine, so they are fully vegan.'], ['Easy habit', 'Two a day, wherever you are.'], ['Lab tested', 'Every batch checked by an independent lab.']],
        Drops: [['Fast and simple', 'Add to water or take straight from the dropper.'], ['Precise dose', 'Measured dropper for the same dose every day.'], ['Glass bottle', 'Recyclable amber glass that protects the formula.'], ['Lab tested', 'Every batch checked by an independent lab.']],
        Accessories: [['Everyday size', 'Fits in your bag, car or gym locker.'], ['Built to last', 'Durable, BPA-free materials.'], ['Easy to clean', 'Wide opening and simple parts.'], ['Made for your routine', 'Designed around Lagoon supplements.']]
      };
      var pts = p.highlights || PTS[p.type] || PTS.Powders;
      var ICONS = ['M4 12a8 8 0 1 0 2.3-5.7M4 4v4h4', 'M12 3l7 4v5c0 4.5-3 8-7 9-4-1-7-4.5-7-9V7z', 'M5 12l4 4 10-10', 'M6 3h12l3 6-9 12L3 9z M3 9h18'];
      var CAP = [['Real ingredients', 'Whole-food ingredients you can name, at full doses.'], ['Easy routine', 'Fits into the morning, the afternoon or the night.'], ['Lab tested', 'Every batch tested by an independent lab.'], ['Clean label', 'No artificial colours, flavours or sweeteners.']];
      extra.innerHTML =
        '<section class="section phl" data-section="Product highlights"><div class="container phl__grid">' +
          '<figure class="phl__media"><img src="' + ml[Math.min(2, ml.length - 1)].src(1200) + '" alt="' + esc(p.title) + ', close-up" width="1200" height="1500" loading="lazy"><figcaption class="phl__tag"><strong>' + (p.rating ? p.rating.toFixed(1) + '★' : 'New') + '</strong><span>' + (p.reviews ? p.reviews + ' reviews' : 'Just launched') + '</span></figcaption></figure>' +
          '<div class="phl__copy"><p class="eyebrow">Why you’ll love it</p><h2 class="h2">Clean formula,<br><em>every</em> day.</h2><p class="lead">' + esc(p.desc) + '</p>' +
          '<ul class="phl__list">' + pts.map(function (x, i) { return '<li><span class="phl__ic" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24"><path d="' + ICONS[i % 4] + '" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span><div><strong>' + esc(x[0]) + '</strong><span>' + esc(x[1]) + '</span></div></li>'; }).join('') + '</ul>' +
          '<div class="phl__cta"><a class="btn btn--primary" href="#main">Add to your routine</a><span class="muted">Free shipping over ' + money(50) + ' · 60-day promise</span></div></div>' +
        '</div></section>' +
        '<section class="section pfocus" data-section="Details in focus"><div class="container"><div class="section-head"><div><p class="eyebrow">Details in focus</p><h2 class="h2">Look closer.</h2></div><p class="muted section-head__side">Real photos of ' + esc(p.title) + ', up close. Tap any image to zoom.</p></div>' +
          '<ul class="pfocus__grid">' + ml.slice(1, 5).map(function (m, i) { return '<li class="pfocus__item"><button type="button" class="pfocus__img" data-zoom="' + (i + 1) + '" aria-label="Zoom: ' + esc(CAP[i][0]) + '"><img src="' + m.src(900) + '" alt="' + esc(m.alt) + '" width="900" height="1125" loading="lazy"></button><h3>' + CAP[i][0] + '</h3><p>' + CAP[i][1] + '</p></li>'; }).join('') + '</ul>' +
        '</div></section>';
      on(extra, 'click', function (e) { var z = e.target.closest('[data-zoom]'); if (z) { showLb(+z.dataset.zoom); U.openLayer(lb, '[data-close-modal]'); } });
    }

    var recs = D.PRODUCTS.filter(function (x) { return x.id !== p.id && !x.hidden && x.type === p.type; }).concat(D.PRODUCTS.filter(function (x) { return x.id !== p.id && !x.hidden && x.type !== p.type; })).slice(0, 4);
    $('[data-recs]').innerHTML = recs.map(U.cardHTML).join('');
    var rv = U.store.get('ocean-v3-recent', []).filter(function (id) { return id !== p.id && U.byId(id) && !U.byId(id).hidden; });
    var rvEl = $('[data-recent]');
    if (rv.length) { rvEl.innerHTML = rv.slice(0, 4).map(function (id) { var x = U.byId(id); return x ? U.cardHTML(x) : ''; }).join(''); } else $('[data-recent-wrap]').hidden = true;
    if (!p.hidden) U.store.set('ocean-v3-recent', [p.id].concat(rv).slice(0, 8));
    document.addEventListener('ocean:refresh', function () { renderInfo(); $('[data-recs]').innerHTML = recs.map(U.cardHTML).join(''); });

  }

  /* ---------- Featured product section (home) ---------- */
  var fpEl = $('[data-featured-product]');
  if (fpEl) {
    var fp = U.byId(fpEl.dataset.id), fsel = { metal: fp.metals[0], size: fp.sizes[0] };
    var fpRender = function () {
      var st = U.variantState(fp, fsel.metal, fsel.size);
      $('[data-fp-media]', fpEl).innerHTML = U.galleryHTML(fp, 'fp', fsel.metal);
      U.bindGallery($('[data-fp-media]', fpEl), fp, fsel.metal);
      var stock = fp.stock && fp.stock <= 12 ? 'Only ' + fp.stock + ' left' : 'In stock, ready to ship';
      $('[data-fp-info]', fpEl).innerHTML =
        '<div class="fp__head"><p class="eyebrow">Featured pick</p>' + (st === 'available' ? '<span class="fp__badge">' + stock + '</span>' : '') + '</div>' +
        '<h2 class="h2 fp__title">' + esc(fp.title) + '</h2>' +
        '<div class="fp__price-row"><p class="fp__price" aria-live="polite">' + U.priceHTML(fp) + '</p>' +
        (fp.rating && fp.reviews ? '<p class="fp__rating"><span class="stars" aria-hidden="true">★</span> ' + fp.rating.toFixed(1) + ' · ' + fp.reviews + ' reviews</p>' : '') + '</div>' +
        '<p class="fp__desc">' + esc(fp.desc) + '</p>' +
        U.optionHTML(fp, fsel, 'fp') +
        (st === 'available' ? '<button class="btn btn--primary btn--lg btn--block" data-fp-add>Add to bag · <span data-money="' + fp.price + '">' + money(fp.price) + '</span></button>' : '<button class="btn btn--primary btn--lg btn--block" disabled>Sold out</button>') +
        '<ul class="fp__perks"><li><strong>Free shipping</strong>On orders over <span data-money="50">' + money(50) + '</span></li><li><strong>60-day promise</strong>Money back, no questions</li><li><strong>Third-party tested</strong>Every single batch</li></ul>' +
        '<div class="fp__links"><span class="fp__ship">Order today, ships in 2 working days</span><a class="link-arrow" href="' + R + '#bundle">Build your routine <span aria-hidden="true">→</span></a></div>';
      U.bindOptions($('[data-fp-info]', fpEl), fp, fsel, fpRender);
      on($('[data-fp-add]', fpEl), 'click', function () { U.addToCart(fp.id, 1, { metal: fsel.metal, size: fsel.size }); });
    };
    fpRender();
    document.addEventListener('ocean:refresh', fpRender);
  }

  /* =========================================================
     CART PAGE
     ========================================================= */
  if (is('cart')) {
    var linesEl = $('[data-cartpage-lines]');
    U.bindLineControls(linesEl);
    var gift = $('[data-cp-gift]');
    on(gift, 'change', function () { U.setGiftWrap(gift.checked); });
    if (/[?&]discount=sample/.test(location.search) && !U.getCart().length) { U.addToCart(5, 1, { silent: true }); U.addToCart(4, 1, { silent: true }); }
    function renderCartPage() {
      var cart = U.getCart(), t = U.totals();
      $('[data-cp-empty]').hidden = cart.length > 0;
      $('[data-cp-full]').hidden = cart.length === 0;
      $('[data-cp-count]').textContent = t.count + ' item' + (t.count === 1 ? '' : 's');
      linesEl.innerHTML = cart.map(U.lineHTML).join('');
      linesEl.style.minHeight = '';
      $('[data-cp-sub]').textContent = money(t.sub);
      $('[data-cp-wrap-row]').hidden = true;
      $$('.cp-totals__disc').forEach(function (r) { r.remove(); });
      $('.cp-totals__total').insertAdjacentHTML('beforebegin', U.discountRowsHTML(t, 'cp-totals__disc'));
      $('[data-cp-total]').textContent = money(t.total);
      gift.checked = U.getGiftWrap();
      var left = Math.max(0, 100 - t.total);
      $('[data-cp-ship]').innerHTML = left > 0 ? 'Spend <strong>' + money(left) + '</strong> more for free express shipping' : '<strong>Free express shipping unlocked</strong>';
      $('[data-cp-bar]').style.width = Math.min(100, t.total) + '%';
      $('[data-cp-ups]').innerHTML = U.upsellList(4).map(U.cardHTML).join('');
    }
    document.addEventListener('ocean:cart-updated', renderCartPage);
    on($('[data-cp-checkout]'), 'click', function () { U.toast('Checkout is handled by Shopify'); });
    renderCartPage();
  }

  /* =========================================================
     SEARCH
     ========================================================= */
  if (is('search')) {
    var q = (U.qs('q') || '').trim();
    $('#search-page-input').value = q;
    var res = q ? U.searchProducts(q) : [];
    var arts = q ? D.ARTICLES.filter(function (a) { return (a.title + ' ' + a.tag + ' ' + a.excerpt).toLowerCase().indexOf(q.toLowerCase()) > -1; }) : [];
    var pages = q ? [{ t: 'Our ingredients', u: R + 'page/', k: 'ingredients testing lab quality' }, { t: 'Shipping & returns', u: R + 'page/#shipping', k: 'shipping returns delivery' }, { t: 'Contact us', u: R + 'contact/', k: 'contact help email' }].filter(function (x) { return (x.t + ' ' + x.k).toLowerCase().indexOf(q.toLowerCase()) > -1; }) : [];
    $('[data-sq]').textContent = q ? '“' + q + '”' : 'Search our store';
    $('[data-sq]').parentNode.classList.toggle('is-empty', !q);
    $('[data-s-summary]').textContent = q ? (res.length + arts.length + pages.length) + ' results' : 'Start typing to find greens, magnesium, protein and more.';
    $$('[data-stab-count]').forEach(function (el) { el.textContent = { products: res.length, articles: arts.length, pages: pages.length }[el.dataset.stabCount]; });
    $('[data-s-articles]').innerHTML = arts.map(function (a) { return '<li><a class="srow" href="' + R + 'article/?id=' + a.id + '"><img src="' + D.img(a.image, 200, 150) + '" alt="" width="100" height="75" loading="lazy"><div><p class="post__meta">' + a.tag + '</p><p class="srow__t">' + esc(a.title) + '</p></div></a></li>'; }).join('') || '<li class="muted">No articles match.</li>';
    $('[data-s-pages]').innerHTML = pages.map(function (x) { return '<li><a class="srow srow--page" href="' + x.u + '"><span class="srow__ic" aria-hidden="true">¶</span><p class="srow__t">' + x.t + '</p></a></li>'; }).join('') || '<li class="muted">No pages match.</li>';
    var hasAny = res.length || arts.length || pages.length;
    if (!q) { $('[data-s-results]').hidden = true; $('[data-s-start]').hidden = false; }
    else if (!hasAny) { $('[data-s-results]').hidden = true; $('[data-s-none]').hidden = false; $('[data-s-none-q]').textContent = q; }
    else if (res.length) Facets($('[data-facets]'), res);
    else $('[data-facets]').hidden = true;
    $$('[data-stab]').forEach(function (t) {
      on(t, 'click', function () {
        $$('[data-stab]').forEach(function (x) { var o = x === t; x.classList.toggle('is-active', o); x.setAttribute('aria-selected', String(o)); });
        $$('[data-spanel]').forEach(function (pn) { pn.hidden = pn.dataset.spanel !== t.dataset.stab; });
      });
    });
    var pop = D.PRODUCTS.filter(function (x) { return !x.hidden && !U.isSoldOut(x); }).sort(function (a, b) { return b.reviews - a.reviews; }).slice(0, 4).map(U.cardHTML).join('');
    $$('[data-s-popular]').forEach(function (el) { el.innerHTML = pop; });
  }

  /* =========================================================
     BLOG + ARTICLE
     ========================================================= */
  function postCard(a, big) {
    return '<li class="bpost' + (big ? ' bpost--feat' : '') + '"><a href="' + R + 'article/?id=' + a.id + '"><div class="bpost__img"><img src="' + D.img(a.image, big ? 1400 : 800, big ? 900 : 600) + '" alt="" width="' + (big ? 700 : 400) + '" height="' + (big ? 450 : 300) + '"' + (big ? ' fetchpriority="high"' : ' loading="lazy"') + '><span class="bpost__tag">' + a.tag + '</span></div>' +
      '<div class="bpost__body"><p class="bpost__meta">' + a.date + ' · ' + a.read + ' min read</p><h2>' + esc(a.title) + '</h2><p class="muted">' + esc(a.excerpt) + '</p><span class="bpost__more">Read article <span aria-hidden="true">→</span></span></div></a></li>';
  }
  if (is('blog')) {
    var tag = 'All';
    var renderBlog = function () {
      var list = D.ARTICLES.filter(function (a) { return tag === 'All' || a.tag === tag; });
      $('[data-blog-grid]').innerHTML = list.map(function (a, i) { return postCard(a, i === 0 && tag === 'All'); }).join('');
      $('[data-blog-empty]').hidden = list.length > 0;
    };
    $$('[data-btag]').forEach(function (b) {
      on(b, 'click', function () { tag = b.dataset.btag; $$('[data-btag]').forEach(function (x) { var o = x === b; x.classList.toggle('is-active', o); x.setAttribute('aria-pressed', String(o)); }); renderBlog(); });
    });
    renderBlog();
  }
  var BODIES = {
    1: ['The best routine is the one you actually do. Start with one product and tie it to something you already do every day, like your morning coffee or brushing your teeth.', 'Keep your supplements where you can see them: on the kitchen counter, not in a cupboard. A weekly pill case makes it easy to check if you have taken today’s dose.', 'Give it time. Most people need a few weeks before a new habit feels automatic, so set a reminder and be patient with yourself.'],
    2: ['Magnesium comes in many forms, and the name after “magnesium” tells you what it is bound to. That changes how it is absorbed and how it feels.', 'Glycinate is gentle on the stomach and popular in evening routines. Citrate is well absorbed and often used for general support. Oxide is common in cheaper products but is less easily absorbed.', 'Always check the label for the amount of elemental magnesium per serving, and speak to your doctor if you take other medication.'],
    3: ['One scoop of Daily Greens holds 40 whole-food ingredients: leafy greens like spirulina, wheatgrass and kale, plus fruit, prebiotic fibre and probiotics.', 'We list every ingredient and its exact amount on the label. No “proprietary blends”, so you always know what you are getting.', 'Greens powders are not a replacement for vegetables, but they are an easy way to add more plants to a busy day.'],
    4: ['On training days you lose water and electrolytes through sweat, especially in the heat or during long sessions.', 'Drink regularly through the day rather than all at once, and add electrolytes when you train for more than an hour or sweat a lot.', 'A simple check: pale yellow urine usually means you are well hydrated. Plan your bottle like you plan your workout.']
  };
  if (is('article')) {
    var a = D.ARTICLES.filter(function (x) { return x.id === +U.qs('id'); })[0] || D.ARTICLES[0];
    document.title = a.title + ' | The Lagoon Journal';
    $('[data-a-title]').textContent = a.title;
    $('[data-a-crumb]').textContent = a.title;
    $('[data-a-meta]').innerHTML = '<span class="bpost__tag bpost__tag--inline">' + a.tag + '</span> ' + a.date + ' · ' + a.read + ' min read · By ' + a.author;
    $('[data-a-hero]').innerHTML = '<img src="' + D.img(a.image, 1800, 900) + '" alt="" width="1800" height="900" fetchpriority="high">';
    $('[data-a-lead]').textContent = a.excerpt;
    if (BODIES[a.id]) $('[data-a-body]').innerHTML = BODIES[a.id].map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('');
    $('[data-a-related]').innerHTML = D.ARTICLES.filter(function (x) { return x.id !== a.id; }).slice(0, 3).map(function (x) { return postCard(x); }).join('');
    $('[data-a-products]').innerHTML = ({ 1: [1, 4, 9], 2: [7, 4, 2], 3: [6, 12, 3], 4: [1, 3, 7] }[a.id] || [1, 4, 9]).map(U.byId).map(U.cardHTML).join('');
    var bar = $('[data-read-progress]');
    if (bar) window.addEventListener('scroll', function () { var art = $('[data-a-body]').parentNode, r = art.getBoundingClientRect(); var pr = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))); bar.style.transform = 'scaleX(' + pr + ')'; }, { passive: true });
    on($('[data-copy-link]'), 'click', function () { try { navigator.clipboard.writeText(location.href); } catch (e) {} U.toast('Link copied'); });
  }

  /* =========================================================
     ACCOUNT, PASSWORD, GIFT CARD, 404
     ========================================================= */
  $$('[data-switch]').forEach(function (b) {
    on(b, 'click', function (e) {
      e.preventDefault();
      var target = b.dataset.switch;
      $$('[data-pane]').forEach(function (p) { p.hidden = p.dataset.pane !== target; });
      $$('[data-atab]').forEach(function (t) { var o = t.dataset.switch === target; t.classList.toggle('is-active', o); t.setAttribute('aria-selected', String(o)); });
      var pane = $('[data-pane="' + target + '"]'); var f = pane && $('input', pane); if (f) f.focus();
    });
  });
  $$('[data-toggle-pass]').forEach(function (b) {
    on(b, 'click', function () { var i = $('#' + b.getAttribute('aria-controls')); var show = i.type === 'password'; i.type = show ? 'text' : 'password'; b.setAttribute('aria-pressed', String(show)); b.textContent = show ? 'Hide' : 'Show'; });
  });
  on($('[data-reveal-password]'), 'click', function () { var f = $('[data-password-form]'); f.hidden = !f.hidden; this.setAttribute('aria-expanded', String(!f.hidden)); if (!f.hidden) $('input', f).focus(); });

  if (is('password') && U.qs('state') === 'error') {
    var pf = $('[data-password-form]'); pf.hidden = false; $('[data-reveal-password]').setAttribute('aria-expanded', 'true');
    var pin = $('#store-password'); pin.value = 'wrongpass'; pin.setAttribute('aria-invalid', 'true');
    var psum = $('[data-error-summary]', pf); psum.hidden = false; psum.innerHTML = '<p><strong>Wrong password.</strong> Check the password you were given and try again.</p>';
  }
  if (is('customers-addresses')) {
    var wrap = $('[data-addr-form-wrap]');
    var openForm = function (title) { $('[data-addr-form-title]').textContent = title; wrap.hidden = false; var f = $('form', wrap); f.hidden = false; $('[data-form-success]', wrap).hidden = true; $('#ad-first').focus(); };
    on($('[data-addr-new]'), 'click', function () { $('form', wrap).reset(); openForm('Add a new address'); });
    $$('[data-addr-edit]').forEach(function (b) { on(b, 'click', function () { var f = $('form', wrap); f.reset(); $('#ad-first').value = 'Maya'; $('#ad-last').value = 'Lund'; $('#ad-1').value = b.closest('.addr').querySelector('address').innerHTML.split('<br>')[1]; $('#ad-city').value = 'Bristol'; $('#ad-zip').value = 'BS1 4RD'; openForm('Edit address'); }); });
    $$('[data-addr-del]').forEach(function (b) { on(b, 'click', function () { if (window.confirm('Delete this address?')) { b.closest('.addr').remove(); U.toast('Address deleted'); } }); });
    $$('[data-addr-default]').forEach(function (b) { on(b, 'click', function () { U.toast('Default address updated'); }); });
    on($('[data-addr-cancel]'), 'click', function () { wrap.hidden = true; $('[data-addr-new]').focus(); });
  }
  if (is('gift-card')) {
    if (U.qs('state') === 'expired') {
      $('.gc').classList.add('is-expired'); $('[data-gc-expired]').hidden = false;
      $('.gc__title').textContent = 'This gift card has expired';
      var bal = $('.gc__balance'); if (bal) bal.innerHTML = '<div><dt>Balance</dt><dd>' + money(0) + '</dd></div><div><dt>Expired</dt><dd>1 Jan 2026</dd></div>';
      var cc = $('[data-copy-code]'); if (cc) { cc.disabled = true; cc.textContent = 'Code no longer valid'; }
      var ft = $('[data-gc-foot]'); if (ft) ft.textContent = 'Gift card · Expired 1 January 2026';
      var ins = $('[data-gc-instruction]'); if (ins) ins.textContent = 'Gift card code (expired)';
      var wb = $('[data-wallet]'); if (wb) wb.hidden = true;
      var amt = $('.gc__card-amount'); if (amt) { amt.setAttribute('data-money', '0'); amt.textContent = money(0); }
    }
    var code = 'LGN7 H2K9 QWX4 F3M8';
    on($('[data-copy-code]'), 'click', function () { try { navigator.clipboard.writeText(code.replace(/\s/g, '')); } catch (e) {} var b = this; b.textContent = 'Copied'; b.classList.add('is-done'); setTimeout(function () { b.textContent = 'Copy code'; b.classList.remove('is-done'); }, 2000); });
    on($('[data-print]'), 'click', function () { window.print(); });
    on($('[data-wallet]'), 'click', function () { U.toast('Adds the card to Apple Wallet on iOS'); });
    var qr = $('[data-qr]');
    document.addEventListener('DOMContentLoaded', function () { if (qr && window.QRCode) { qr.innerHTML = ''; new window.QRCode(qr, { text: code.replace(/\s/g, ''), width: 140, height: 140, colorDark: '#0D1422', colorLight: '#ffffff', correctLevel: window.QRCode.CorrectLevel.M }); var im = $('img', qr); if (im) im.alt = 'QR code for gift card ' + code; } });
  }

  if (is('404')) {
    $('[data-404-products]').innerHTML = D.PRODUCTS.filter(function (x) { return !x.hidden && !U.isSoldOut(x); }).sort(function (a, b) { return b.rating - a.rating; }).slice(0, 4).map(U.cardHTML).join('');
  }

  /* =========================================================
     STATES GALLERY
     ========================================================= */
  if (is('states')) {
    var put = function (sel, html) { var el = $(sel); if (el) el.innerHTML = html; };
    put('[data-st-hover]', U.cardHTML(U.byId(1)));
    put('[data-st-long]', U.cardHTML(U.byId(9)));
    put('[data-st-noimg]', U.cardHTML(Object.assign({}, U.byId(15), { photo: null, title: 'Travel Pill Case (no image yet)' })));
    put('[data-st-sold]', U.cardHTML(U.byId(11)));
    put('[data-st-noreviews]', U.cardHTML(Object.assign({}, U.byId(13), { rating: null, reviews: 0 })));
    put('[data-st-loading]', U.skeletonCards(2));
    var sp = U.byId(11), ssel = { metal: 'plain', size: '30-day' };
    var renderVar = function () {
      var st = U.variantState(sp, ssel.metal, ssel.size);
      $('[data-st-variant]').innerHTML = U.optionHTML(sp, ssel, 'st') + (st !== 'available' ? '<div class="pnotice" role="status"><p><strong>' + (st === 'soldout' ? sp.title + ' is sold out.' : 'This option isn’t available.') + '</strong> ' + (st === 'soldout' ? 'A fresh batch is on the way.' : 'Choose another option above.') + '</p></div>' : '') + (st === 'available' ? '<button class="btn btn--primary btn--block">Add to bag</button>' : '<button class="btn btn--primary btn--block" disabled>' + (st === 'soldout' ? 'Sold out' : 'Unavailable') + '</button>') + '<p class="st-note">Single-formula products show only purchase options. When a batch sells out the button turns to Sold out and the notice explains when it’s back.</p>';
      U.bindOptions($('[data-st-variant]'), sp, ssel, renderVar);
    };
    renderVar();
    var hc = $('[data-st-hover] .card'); if (hc) hc.classList.add('is-hover');
    var mg = $('[data-st-media]'); if (mg) { mg.innerHTML = U.galleryHTML(U.byId(1), 'st'); U.bindGallery(mg, U.byId(1)); }
    var mg3 = $('[data-st-media3d]'); if (mg3) { mg3.innerHTML = U.galleryHTML(U.byId(2), 'st3'); U.bindGallery(mg3, U.byId(2)); }
  }
  document.documentElement.classList.add('is-rendered');
})();
