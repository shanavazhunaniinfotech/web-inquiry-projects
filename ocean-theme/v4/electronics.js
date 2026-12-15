/* =========================================================
   OCEAN v4 — electronics preset ("Lagoon"): home sections
   Each block checks for its own markup, so removing a section in
   the HTML never breaks the others.
   1. Hero product slider
   2. Shop by category: live product counts
   3. Featured product (colours, quantity, add to cart)
   4. Product technology: compact feature tabs (auto-advance)
   5. Build your bundle (device + accessory + charger)
   6. Deal of the week countdown
   7. Compare products table
   8. Big animated numbers
   9. FAQ smooth open / close
   ========================================================= */
(function () {
  'use strict';
  var D = window.OCEAN, U = window.OceanUI;
  if (!D || !U) return;
  var $ = U.$, $$ = U.$$, on = U.on, esc = U.esc, money = U.money;
  var reduce = U.reduceMotion;
  function inView(el, fn, margin) {
    if (!('IntersectionObserver' in window)) { fn(); return; }
    var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); fn(); } }, { rootMargin: margin || '0px 0px -12% 0px' });
    io.observe(el);
  }
  function colourPhoto(p, c) { return (p.metalPhotos && p.metalPhotos[c]) || p.photo; }

  /* ---------- 1. Hero product slider ---------- */
  var hero = $('[data-nx-hero]');
  if (hero) {
    var slides = $$('.nx-slide', hero), dots = $$('.nx-dot', hero), num = $('[data-hero-num]', hero);
    var SLIDE_MS = 6500, si = 0, timer = null, paused = reduce;
    hero.style.setProperty('--slide-ms', SLIDE_MS + 'ms');
    var schedule = function () { clearTimeout(timer); if (!paused) timer = setTimeout(function () { go(si + 1); }, SLIDE_MS); };
    var go = function (n) {
      si = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) { var a = i === si; s.classList.toggle('is-active', a); s.setAttribute('aria-hidden', String(!a)); s.inert = !a; });
      dots.forEach(function (d, i) {
        d.classList.remove('is-active'); void d.offsetWidth; /* restart the progress bar */
        d.classList.toggle('is-active', i === si); d.classList.toggle('is-done', i < si);
        d.setAttribute('aria-selected', String(i === si));
      });
      if (num) num.textContent = ('0' + (si + 1)).slice(-2);
      schedule();
    };
    var setPaused = function (v) {
      paused = v; hero.classList.toggle('is-paused', v);
      var b = $('[data-hero-pause]', hero); if (b) b.setAttribute('aria-label', v ? 'Play slideshow' : 'Pause slideshow');
      schedule();
    };
    dots.forEach(function (d) { on(d, 'click', function () { go(+d.dataset.go); }); });
    $$('[data-hero-step]', hero).forEach(function (b) { on(b, 'click', function () { go(si + +b.dataset.heroStep); }); });
    on($('[data-hero-pause]', hero), 'click', function () { setPaused(!paused); });
    on(hero, 'keydown', function (e) { if (e.target.closest('.nx-hero__dots') && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { go(si + (e.key === 'ArrowRight' ? 1 : -1)); dots[si].focus(); } });
    /* pause while the pointer or keyboard focus is inside, so nobody loses their place */
    on(hero, 'mouseenter', function () { if (!paused) clearTimeout(timer); });
    on(hero, 'mouseleave', schedule);
    var x0 = null;
    on(hero, 'touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    on(hero, 'touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(si + (dx < 0 ? 1 : -1)); x0 = null; });
    setPaused(paused);
    go(0);
  }

  /* ---------- 2. Shop by category: live product counts ---------- */
  $$('[data-cat-count]').forEach(function (el) {
    var k = el.dataset.catCount;
    var n = D.PRODUCTS.filter(function (p) { return !p.hidden && (p.goals || []).indexOf(k) > -1; }).length;
    el.textContent = n + ' product' + (n === 1 ? '' : 's');
  });

  /* ---------- 3. Featured product ---------- */
  var fp = $('[data-nx-fp]');
  if (fp) {
    var fpP = U.byId(+fp.dataset.id), fpSel = { metal: fpP.metals[0], qty: 1 };
    var main = $('[data-fp-main]', fp);
    var renderFp = function (swap) {
      var c = fpSel.metal, name = D.METALS[c].label;
      $('[data-fp-colour]', fp).textContent = name;
      $('[data-fp-swatches]', fp).innerHTML = fpP.metals.map(function (m) {
        return '<button type="button" class="nx-sw" role="radio" aria-checked="' + (m === c) + '" data-fp-c="' + m + '" style="--sw:' + D.METALS[m].hex + '" aria-label="' + D.METALS[m].label + '" title="' + D.METALS[m].label + '"></button>';
      }).join('');
      $('[data-fp-swatches]', fp).setAttribute('role', 'radiogroup');
      $('[data-fp-swatches]', fp).setAttribute('aria-label', 'Colour');
      $('[data-fp-thumbs]', fp).innerHTML = fpP.metals.map(function (m) {
        return '<button type="button" class="nx-fp__thumb' + (m === c ? ' is-on' : '') + '" data-fp-c="' + m + '" aria-label="Show ' + D.METALS[m].label + '"' + (m === c ? ' aria-current="true"' : '') + '><img src="' + D.img(colourPhoto(fpP, m), 160, 160) + '" alt="" width="78" height="78" loading="lazy"></button>';
      }).join('');
      $('[data-fp-total]', fp).textContent = money(fpP.price * fpSel.qty);
      $('[data-fp-qty] span', fp).textContent = fpSel.qty;
      var src = D.img(colourPhoto(fpP, c), 1000, 1000);
      if (swap && main.getAttribute('src') !== src) {
        main.classList.add('is-swapping');
        setTimeout(function () { main.src = src; main.alt = fpP.title + ' in ' + name; main.classList.remove('is-swapping'); }, reduce ? 0 : 200);
      }
      $('[data-fp-stock]', fp).textContent = fpP.stock <= 12 ? 'Only ' + fpP.stock + ' left' : 'In stock · ships today';
    };
    on(fp, 'click', function (e) {
      var c = e.target.closest('[data-fp-c]');
      if (c) { fpSel.metal = c.dataset.fpC; renderFp(true); var again = $('.nx-sw[data-fp-c="' + fpSel.metal + '"]', fp); if (again && c.classList.contains('nx-sw')) again.focus(); return; }
      var q = e.target.closest('[data-q]');
      if (q) { fpSel.qty = Math.max(1, Math.min(fpP.stock, fpSel.qty + +q.dataset.q)); renderFp(false); return; }
      var add = e.target.closest('[data-fp-add]');
      if (add) U.addToCart(fpP.id, fpSel.qty, { metal: fpSel.metal });
    });
    on(fp, 'keydown', function (e) {
      var b = e.target.closest('.nx-sw'); if (!b || ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].indexOf(e.key) < 0) return;
      e.preventDefault(); var i = fpP.metals.indexOf(fpSel.metal) + (e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 1);
      fpSel.metal = fpP.metals[(i + fpP.metals.length) % fpP.metals.length]; renderFp(true); $('.nx-sw[data-fp-c="' + fpSel.metal + '"]', fp).focus();
    });
    renderFp(false);
    document.addEventListener('ocean:refresh', function () { renderFp(false); });
  }

  /* ---------- 4. Product technology: compact tabs that auto-advance while the section is on screen ---------- */
  var tech = $('[data-nx-tech]');
  if (tech) {
    var feats = $$('.nx-feature', tech), imgs = $$('.nx-tech__media img', tech), label = $('[data-tech-label]', tech);
    var TECH_MS = +tech.dataset.ms || 5500, ti = 0, tTimer = null, tVisible = false, tHold = false;
    tech.style.setProperty('--tech-ms', TECH_MS + 'ms');
    var tSchedule = function () { clearTimeout(tTimer); if (tVisible && !tHold && !reduce) tTimer = setTimeout(function () { setTech(ti + 1); }, TECH_MS); };
    var setTech = function (i) {
      ti = (i + feats.length) % feats.length;
      feats.forEach(function (f, n) {
        var a = n === ti; f.classList.remove('is-active'); void f.offsetWidth; /* restart the progress bar */
        f.classList.toggle('is-active', a); f.setAttribute('aria-selected', String(a)); f.tabIndex = a ? 0 : -1;
      });
      imgs.forEach(function (im, n) { im.classList.toggle('is-active', n === ti); });
      if (label) label.textContent = $('.nx-feature__title', feats[ti]).textContent;
      tSchedule();
    };
    feats.forEach(function (f, n) { on(f, 'click', function () { setTech(n); }); });
    on($('.nx-tech__list', tech), 'keydown', function (e) {
      var k = e.key, d = k === 'ArrowDown' || k === 'ArrowRight' ? 1 : k === 'ArrowUp' || k === 'ArrowLeft' ? -1 : 0;
      if (!d) return; e.preventDefault(); setTech(ti + d); feats[ti].focus();
    });
    /* hovering or focusing the section holds the current feature */
    on(tech, 'mouseenter', function () { tHold = true; tech.classList.add('is-held'); clearTimeout(tTimer); });
    on(tech, 'mouseleave', function () { tHold = false; tech.classList.remove('is-held'); setTech(ti); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { tVisible = en[0].isIntersecting; tech.classList.toggle('is-playing', tVisible && !reduce); if (tVisible) setTech(ti); else clearTimeout(tTimer); }, { threshold: .35 }).observe(tech);
    }
    setTech(0);
  }

  /* ---------- 5. Build your bundle ---------- */
  var bundle = $('[data-nx-bundle]');
  if (bundle) {
    var OFF = +bundle.dataset.off || 0.15;
    var steps = $$('[data-step]', bundle).map(function (el) { return { el: el, key: el.dataset.step, ids: el.dataset.ids.split(',').map(Number) }; });
    var picked = {}; picked[steps[0].key] = steps[0].ids[0]; /* start with the first device chosen */
    var renderBundle = function () {
      var full = 0, n = 0;
      steps.forEach(function (s) {
        s.el.classList.toggle('is-done', !!picked[s.key]);
        $('.nx-step__n', s.el).textContent = picked[s.key] ? '✓' : steps.indexOf(s) + 1;
        $('.nx-step__opts', s.el).innerHTML = s.ids.map(function (id) {
          var p = U.byId(id), on = picked[s.key] === id;
          return '<button type="button" class="nx-opt" aria-pressed="' + on + '" data-pick="' + s.key + ':' + id + '">' +
            '<img src="' + U.primaryImg(p, 160, 160) + '" alt="" width="64" height="64" loading="lazy">' +
            '<span><strong>' + esc(p.title) + '</strong><small>' + esc(p.stone) + '</small><span class="nx-opt__price">' + money(p.price) + '</span></span>' +
            '<span class="nx-opt__check" aria-hidden="true"></span></button>';
        }).join('');
      });
      $('[data-bundle-picked]', bundle).innerHTML = steps.map(function (s, i) {
        var p = picked[s.key] ? U.byId(picked[s.key]) : null;
        if (!p) return '<li aria-label="Step ' + (i + 1) + ' empty">' + (i + 1) + '</li>';
        full += p.price; n++;
        return '<li><img src="' + U.primaryImg(p, 120, 120) + '" alt="' + esc(p.title) + '" width="56" height="56"></li>';
      }).join('');
      var done = n === steps.length, left = steps.length - n;
      $('[data-bundle-count]', bundle).textContent = n + '/' + steps.length;
      $('[data-bundle-meter]', bundle).style.width = (n / steps.length * 100) + '%';
      $('[data-bundle-full]', bundle).textContent = done ? money(full) : '';
      $('[data-bundle-total]', bundle).textContent = money(done ? full * (1 - OFF) : full);
      $('[data-bundle-msg]', bundle).innerHTML = done ? 'Bundle complete: you save <b>' + money(full * OFF) + '</b>' : 'Choose ' + left + ' more to unlock ' + Math.round(OFF * 100) + '% off';
      $('[data-bundle-add]', bundle).disabled = !done;
    };
    on(bundle, 'click', function (e) {
      var b = e.target.closest('[data-pick]');
      if (b) {
        var parts = b.dataset.pick.split(':'); picked[parts[0]] = +parts[1]; renderBundle();
        var again = $('[data-pick="' + b.dataset.pick + '"]', bundle); if (again) again.focus();
        return;
      }
      if (e.target.closest('[data-bundle-add]')) {
        /* each item is added at its bundle price, so the saving shows in the cart */
        steps.forEach(function (s) { var p = U.byId(picked[s.key]); U.addToCart(p.id, 1, { bundle: true, silent: true, price: Math.round(p.price * (1 - OFF) * 100) / 100 }); });
        U.toast('Bundle added: you saved ' + money(steps.reduce(function (a, s) { return a + U.byId(picked[s.key]).price; }, 0) * OFF));
        U.openCart();
      }
    });
    renderBundle();
    document.addEventListener('ocean:refresh', renderBundle);
  }

  /* ---------- 6. Deal of the week countdown (ends Sunday 23:59:59 local time, then restarts) ---------- */
  var deal = $('[data-nx-deal]');
  if (deal) {
    var endOfWeek = function () {
      var d = new Date(); d.setHours(23, 59, 59, 999);
      d.setDate(d.getDate() + ((7 - d.getDay()) % 7)); /* 0 = Sunday */
      return d;
    };
    var end = endOfWeek(), parts = {};
    $$('[data-t]', deal).forEach(function (b) { parts[b.dataset.t] = b; });
    var endTxt = $('[data-deal-end]', deal);
    if (endTxt) endTxt.textContent = 'Deal ends Sunday ' + end.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ' at 23:59.';
    var pad = function (v) { return (v < 10 ? '0' : '') + v; };
    var tick = function () {
      var ms = end - new Date();
      if (ms <= 0) { end = new Date(end.getTime() + 7 * 864e5); ms = end - new Date(); }
      var s = Math.floor(ms / 1000), vals = { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
      Object.keys(vals).forEach(function (k) {
        var el = parts[k], v = pad(vals[k]); if (!el || el.textContent === v) return;
        el.textContent = v;
        if (!reduce) { el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick'); }
      });
    };
    tick(); setInterval(tick, 1000);
  }

  /* ---------- 7. Compare products: rows come from each product's specs in data.js ---------- */
  var cmp = $('[data-nx-compare]');
  if (cmp) {
    var ids = cmp.dataset.ids.split(',').map(Number), cprods = ids.map(U.byId);
    var FLAGS = { 1: 'Best seller', 2: 'Best sound', 3: 'Most portable' };
    var pick = +(cmp.dataset.pick || ids[0]);
    var ICON = {
      type: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
      battery: '<rect x="3" y="7" width="16" height="10" rx="2.5"/><path d="M21 10.5v3M6.5 10.5v3M9.5 10.5v3M12.5 10.5v3"/>',
      charge: '<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>',
      anc: '<path d="M3 12h2M7 8v8M11 5v14M15 8v8M19 10.5v3"/>',
      driver: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/>',
      bt: '<path d="M7 7.5l10 9-5 4.5V3l5 4.5-10 9"/>',
      water: '<path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5z"/>',
      weight: '<path d="M6.5 9h11l2 11h-15z"/><circle cx="12" cy="6" r="2.5"/>',
      rating: '<path d="M12 3.5l2.6 5.5 5.9.7-4.4 4 1.2 5.9L12 16.7l-5.3 2.9 1.2-5.9-4.4-4 5.9-.7z"/>'
    };
    var ROWS = [
      { key: 'type', label: 'Type', get: function (p) { return p.type === 'Earbuds' ? 'In-ear, true wireless' : 'Over-ear'; } },
      { key: 'battery', label: 'Battery life', best: 'max' },
      { key: 'charge', label: 'Fast charge' },
      { key: 'anc', label: 'Noise cancelling' },
      { key: 'driver', label: 'Driver size', best: 'max' },
      { key: 'bt', label: 'Connectivity' },
      { key: 'water', label: 'Water resistance' },
      { key: 'weight', label: 'Weight' },
      { key: 'rating', label: 'Rating', get: function (p) { return p.rating.toFixed(1) + ' / 5'; }, num: function (p) { return p.rating; }, best: 'max' }
    ];
    var icon = function (k) { return '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + ICON[k] + '</svg>'; };
    var numOf = function (v) { var m = String(v).match(/[\d.]+/); return m ? parseFloat(m[0]) : NaN; };
    var stars = function (r) { return '<span class="nx-stars" style="--r:' + (r / 5 * 100) + '%" aria-hidden="true"></span>'; };
    var renderCmp = function () {
      var col = function (p) { return p.id === pick ? ' class="is-pick"' : ''; };
      var head = '<thead><tr><th scope="col" class="nx-table__corner"><span class="visually-hidden">Feature</span><p class="nx-table__intro"><b>' + cprods.length + ' models</b>side by side</p><p class="nx-table__legend"><span class="nx-best">Best</span> best in this row</p></th>' + cprods.map(function (p) {
        var dots = '<span class="nx-cmp__dots" aria-label="' + p.metals.length + ' colours">' + p.metals.map(function (m) { return '<i style="--sw:' + D.METALS[m].hex + '" title="' + esc(D.METALS[m].label) + '"></i>'; }).join('') + '</span>';
        return '<td' + col(p) + '><div class="nx-cmp">' + (p.id === pick ? '<span class="nx-cmp__ribbon">Our pick</span>' : '') +
          '<a class="nx-cmp__img" href="#quick-' + p.id + '" aria-label="Quick view ' + esc(p.title) + '"><img src="' + U.primaryImg(p, 480, 360) + '" alt="' + esc(p.title) + '" width="240" height="180" loading="lazy">' + (FLAGS[p.id] ? '<span class="nx-cmp__flag">' + FLAGS[p.id] + '</span>' : '') + '</a>' +
          '<p class="nx-cmp__name">' + esc(p.title) + '</p>' + dots +
          '<p class="nx-cmp__price">' + money(p.price) + (p.compare ? '<s>' + money(p.compare) + '</s>' : '') + '</p>' +
          '<button type="button" class="btn ' + (p.id === pick ? 'btn--primary' : 'btn--ghost') + '" ' + (p.metals.length > 1 ? 'data-quick="' + p.id + '"' : 'data-add="' + p.id + '"') + ' aria-label="Add ' + esc(p.title) + ' to cart">Add to cart</button></div></td>';
      }).join('') + '</tr></thead>';
      var body = '<tbody>' + ROWS.map(function (r) {
        var vals = cprods.map(function (p) { return r.get ? r.get(p) : (p.specs && p.specs[r.key]) || '—'; });
        var nums = cprods.map(function (p, i) { return r.num ? r.num(p) : numOf(vals[i]); });
        var bestI = -1;
        if (r.best && nums.every(function (n) { return !isNaN(n); })) {
          var target = r.best === 'max' ? Math.max.apply(null, nums) : Math.min.apply(null, nums);
          if (nums.filter(function (n) { return n === target; }).length === 1) bestI = nums.indexOf(target);
        }
        var diff = vals.some(function (v) { return v !== vals[0]; });
        /* on phones the label sits on its own row above the values, so all three products fit without scrolling */
        return '<tr class="nx-table__lbl' + (diff ? ' is-diff' : '') + '" aria-hidden="true"><td colspan="' + (cprods.length + 1) + '"><span class="nx-rowlabel">' + icon(r.key) + r.label + '</span></td></tr>' +
          '<tr' + (diff ? ' class="is-diff"' : '') + '><th scope="row"><span class="nx-rowlabel">' + icon(r.key) + r.label + '</span></th>' + vals.map(function (v, i) {
          var same = vals.filter(function (x) { return x === v; }).length;
          var odd = diff && (same === 1 || same < vals.length / 2);
          var p = cprods[i], cls = [p.id === pick ? 'is-pick' : '', i === bestI ? 'is-best' : '', odd ? 'is-odd' : ''].filter(Boolean).join(' ');
          var inner = (r.key === 'rating' ? stars(p.rating) : '') + '<span>' + esc(v) + '</span>' + (i === bestI ? '<span class="nx-best">Best</span>' : '');
          return '<td' + (cls ? ' class="' + cls + '"' : '') + '><span class="nx-val">' + inner + '</span></td>';
        }).join('') + '</tr>';
      }).join('') + '</tbody>';
      $('[data-compare-table]', cmp).innerHTML = '<caption class="visually-hidden">Compare ' + cprods.map(function (p) { return p.title; }).join(', ') + '</caption>' + head + body;
    };
    on($('[data-compare-diff]', cmp), 'change', function () { cmp.classList.toggle('show-diff', this.checked); });
    renderCmp();
    document.addEventListener('ocean:refresh', renderCmp);
  }

  /* ---------- 8. Big animated numbers ---------- */
  $$('[data-count]').forEach(function (el) {
    var to = +el.dataset.count, dec = +(el.dataset.dec || 0);
    var fmt = function (v) { return dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US'); };
    el.textContent = fmt(reduce ? to : 0);
    if (reduce) return;
    inView(el, function () {
      var t0 = null, dur = 1800;
      var step = function (t) {
        if (!t0) t0 = t;
        var x = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - x, 3);
        el.textContent = fmt(to * e);
        if (x < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  });

  /* ---------- 9. FAQ: smooth open and close ---------- */
  $$('.faq__list details').forEach(function (d) {
    var s = $('summary', d), anim = null;
    on(s, 'click', function (e) {
      if (reduce || !d.animate) return;
      e.preventDefault();
      if (anim) anim.cancel();
      var start = d.offsetHeight, end;
      d.style.overflow = 'hidden';
      if (!d.open) { d.open = true; end = d.offsetHeight; }
      else { end = s.offsetHeight; d.classList.add('is-closing'); }
      anim = d.animate({ height: [start + 'px', end + 'px'] }, { duration: 340, easing: 'cubic-bezier(.2,.7,.1,1)' });
      anim.onfinish = function () { if (d.classList.contains('is-closing')) { d.open = false; d.classList.remove('is-closing'); } d.style.overflow = ''; anim = null; };
      anim.oncancel = function () { d.classList.remove('is-closing'); d.style.overflow = ''; };
    });
  });
})();
