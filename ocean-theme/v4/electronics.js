/* =========================================================
   OCEAN v4 — electronics preset ("Nexora"): home sections
   Each block checks for its own markup, so removing a section in
   the HTML never breaks the others.
   1. Hero product slider
   2. Shop by category: live product counts
   3. Featured product (colours, quantity, add to cart)
   4. Product technology: features light up on scroll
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

  /* ---------- 4. Product technology: features light up as they reach the middle of the screen ---------- */
  var tech = $('[data-nx-tech]');
  if (tech) {
    var feats = $$('.nx-feature', tech), imgs = $$('.nx-tech__media img', tech), label = $('[data-tech-label]', tech);
    var setTech = function (i) {
      feats.forEach(function (f, n) { f.classList.toggle('is-active', n === i); });
      imgs.forEach(function (im, n) { im.classList.toggle('is-active', n === i); });
      if (label) label.textContent = $('h3', feats[i]).textContent + ' · active';
    };
    if ('IntersectionObserver' in window) {
      var tio = new IntersectionObserver(function (en) {
        en.forEach(function (x) { if (x.isIntersecting) setTech(feats.indexOf(x.target)); });
      }, { rootMargin: '-45% 0px -45% 0px' });
      feats.forEach(function (f) { tio.observe(f); });
    } else feats.forEach(function (f) { f.classList.add('is-active'); });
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
    var ROWS = [
      { label: 'Type', get: function (p) { return p.type === 'Earbuds' ? 'In-ear, true wireless' : 'Over-ear'; } },
      { label: 'Battery life', key: 'battery', best: 'max' },
      { label: 'Fast charge', key: 'charge' },
      { label: 'Noise cancelling', key: 'anc' },
      { label: 'Driver size', key: 'driver', best: 'max' },
      { label: 'Connectivity', key: 'bt' },
      { label: 'Water resistance', key: 'water' },
      { label: 'Weight', key: 'weight' },
      { label: 'Rating', get: function (p) { return p.rating.toFixed(1) + ' ★ (' + p.reviews.toLocaleString('en-US') + ')'; }, num: function (p) { return p.rating; }, best: 'max' }
    ];
    var numOf = function (v) { var m = String(v).match(/[\d.]+/); return m ? parseFloat(m[0]) : NaN; };
    var renderCmp = function () {
      var head = '<thead><tr><th scope="col"><span class="visually-hidden">Feature</span><p class="muted" style="font-size:14px;font-weight:500">' + cprods.length + ' models compared</p></th>' + cprods.map(function (p) {
        return '<td><div class="nx-cmp"><a class="nx-cmp__img" href="#quick-' + p.id + '"><img src="' + U.primaryImg(p, 480, 360) + '" alt="' + esc(p.title) + '" width="240" height="180" loading="lazy">' + (FLAGS[p.id] ? '<span class="nx-cmp__flag">' + FLAGS[p.id] + '</span>' : '') + '</a>' +
          '<p class="nx-cmp__name">' + esc(p.title) + '</p><p class="nx-cmp__price">' + money(p.price) + (p.compare ? '<s>' + money(p.compare) + '</s>' : '') + '</p>' +
          '<button type="button" class="btn btn--primary" ' + (p.metals.length > 1 ? 'data-quick="' + p.id + '"' : 'data-add="' + p.id + '"') + ' aria-label="Add ' + esc(p.title) + ' to cart">Add to cart</button></div></td>';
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
        return '<tr' + (diff ? ' class="is-diff"' : '') + '><th scope="row">' + r.label + '</th>' + vals.map(function (v, i) { return '<td' + (i === bestI ? ' class="is-best"' : '') + '>' + esc(v) + '</td>'; }).join('') + '</tr>';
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
