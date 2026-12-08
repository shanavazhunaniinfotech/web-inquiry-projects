/* =========================================================
   OCEAN v3 — supplement preset: home sections
   Each block checks for its own markup, so removing a section in
   the HTML never breaks the others.
   1. Featured product (one-time / Subscribe & Save, pack sizes)
   2. Ingredients tabs
   3. What is inside (hotspots)
   4. Big animated numbers
   5. Results timeline reveal
   6. FAQ smooth open / close
   7. Shop by goal: live product counts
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

  /* ---------- 1. Featured product ---------- */
  var fp = $('[data-fp3]');
  if (fp) {
    var p = U.byId(+fp.dataset.id);
    var plan = p.sellingPlans && p.sellingPlans[0];
    var st = { metal: p.metals[0], size: p.sizes[1] || p.sizes[0], sub: !!plan, qty: 1 };
    var SIZE_NOTE = { 0: '', 1: 'Most popular', 2: 'Best value' };
    var servings = function (s) { return parseInt(s, 10) || 1; };
    var base = function (s) { return (p.packPrices && p.packPrices[s]) || p.price; };
    var unit = function (s, sub) { return base(s) * (sub && plan ? 1 - plan.off : 1); };
    var mainImg = $('[data-fp3-main]', fp);
    var media = function () {
      var list = [{ src: function (w) { return D.img((p.metalPhotos && p.metalPhotos[st.metal]) || p.photo, w, Math.round(w * 1.25)); }, alt: p.title + ', ' + D.METALS[st.metal].label }];
      (p.gallery || []).forEach(function (g) { list.push({ src: function (w) { return D.img(g, w, Math.round(w * 1.25)); }, alt: p.title + ', lifestyle photo' }); });
      list.push({ src: function (w) { return D.img('1498837167922-ddd27525d352', w, Math.round(w * 1.25)); }, alt: 'The fruit and vegetables inside ' + p.title });
      return list;
    };
    var shown = 0;
    var renderMedia = function () {
      var list = media();
      $('[data-fp3-thumbs]', fp).innerHTML = list.map(function (m, i) {
        return '<button type="button" role="listitem" class="fp3__thumb' + (i === shown ? ' is-on' : '') + '" data-fp3-img="' + i + '" aria-label="Show image ' + (i + 1) + ' of ' + list.length + '"' + (i === shown ? ' aria-current="true"' : '') + '><img src="' + m.src(160) + '" alt="" width="80" height="100"></button>';
      }).join('');
      var m = list[shown] || list[0];
      mainImg.classList.add('is-swapping');
      setTimeout(function () { mainImg.src = m.src(900); mainImg.alt = m.alt; mainImg.classList.remove('is-swapping'); }, reduce ? 0 : 160);
    };
    var renderOpts = function () {
      var h = '';
      if (p.metals.length > 1) {
        h += '<fieldset class="fp3__opt"><legend>Flavour: <strong>' + D.METALS[st.metal].label + '</strong></legend><div class="fp3__flav">' + p.metals.map(function (m) {
          return '<label class="flav"><input type="radio" name="fp3-flav" value="' + m + '"' + (m === st.metal ? ' checked' : '') + '><span class="flav__sw" style="--sw:' + D.METALS[m].hex + '"></span><span>' + D.METALS[m].label + '</span></label>';
        }).join('') + '</div></fieldset>';
      }
      h += '<fieldset class="fp3__opt"><legend>Purchase type</legend><div class="fp3__plans">';
      if (plan) {
        h += '<label class="plan3' + (st.sub ? ' is-on' : '') + '"><input type="radio" name="fp3-plan" value="sub"' + (st.sub ? ' checked' : '') + '>' +
          '<span class="plan3__radio" aria-hidden="true"></span><span class="plan3__body"><span class="plan3__top"><strong>Subscribe &amp; Save</strong><span class="plan3__save">Save ' + Math.round(plan.off * 100) + '%</span></span>' +
          '<span class="plan3__list"><span>Delivered every 30 days</span><span>Skip, pause or cancel any time</span></span></span>' +
          '<span class="plan3__price"><s>' + money(base(st.size)) + '</s><strong>' + money(unit(st.size, true)) + '</strong></span></label>';
      }
      h += '<label class="plan3' + (!st.sub ? ' is-on' : '') + '"><input type="radio" name="fp3-plan" value="once"' + (!st.sub ? ' checked' : '') + '>' +
        '<span class="plan3__radio" aria-hidden="true"></span><span class="plan3__body"><span class="plan3__top"><strong>One-time purchase</strong></span><span class="plan3__list"><span>Buy once, no commitment</span></span></span>' +
        '<span class="plan3__price"><strong>' + money(unit(st.size, false)) + '</strong></span></label></div></fieldset>';
      if (p.sizes.length > 1) h += '<fieldset class="fp3__opt"><legend>Pack size</legend><div class="fp3__packs">' + p.sizes.map(function (s, i) {
        var per = unit(s, st.sub) / servings(s), save = i ? Math.round((1 - base(s) / (base(p.sizes[0]) * servings(s) / servings(p.sizes[0]))) * 100) : 0;
        return '<label class="pack3' + (s === st.size ? ' is-on' : '') + '"><input type="radio" name="fp3-size" value="' + esc(s) + '"' + (s === st.size ? ' checked' : '') + '>' +
          (SIZE_NOTE[i] ? '<span class="pack3__flag">' + SIZE_NOTE[i] + '</span>' : '') +
          '<span class="pack3__n">' + servings(s) + '</span><span class="pack3__lab">servings</span>' +
          '<span class="pack3__price">' + money(unit(s, st.sub)) + '</span><span class="pack3__per">' + money(per) + ' / serving' + (save > 0 ? ' · save ' + save + '%' : '') + '</span></label>';
      }).join('') + '</div></fieldset>';
      $('[data-fp3-opts]', fp).innerHTML = h;
      $('[data-fp3-total]', fp).textContent = money(unit(st.size, st.sub) * st.qty);
    };
    on(fp, 'change', function (e) {
      var r = e.target; if (!r.name || r.type !== 'radio') return;
      if (r.name === 'fp3-flav') { st.metal = r.value; shown = 0; renderMedia(); }
      if (r.name === 'fp3-plan') st.sub = r.value === 'sub';
      if (r.name === 'fp3-size') st.size = r.value;
      renderOpts();
      var again = $('input[name="' + r.name + '"][value="' + r.value + '"]', fp); if (again) again.focus();
    });
    on(fp, 'click', function (e) {
      var t = e.target.closest('[data-fp3-img]');
      if (t) { shown = +t.dataset.fp3Img; renderMedia(); var b = $('[data-fp3-img="' + shown + '"]', fp); if (b) b.focus(); return; }
      var q = e.target.closest('[data-q]');
      if (q) { st.qty = Math.max(1, Math.min(9, st.qty + +q.dataset.q)); $('[data-fp3-qty] span', fp).textContent = st.qty; renderOpts(); return; }
      if (e.target.closest('[data-fp3-add]')) U.addToCart(p.id, st.qty, { metal: st.metal, size: st.size, plan: st.sub && plan ? plan.id : '' });
    });
    renderMedia(); renderOpts();
    document.addEventListener('ocean:refresh', renderOpts);
  }

  /* ---------- 2. Ingredients tabs (click, or arrow keys) ---------- */
  var ingr = $('[data-ingredients]');
  if (ingr) {
    var tabs = $$('[data-ingr]', ingr);
    var show = function (i, focus) {
      tabs.forEach(function (t, k) {
        var onT = k === i, panel = document.getElementById(t.getAttribute('aria-controls'));
        t.classList.toggle('is-active', onT); t.setAttribute('aria-selected', String(onT)); t.tabIndex = onT ? 0 : -1;
        panel.hidden = !onT; panel.classList.toggle('is-active', onT);
      });
      if (focus) tabs[i].focus();
    };
    tabs.forEach(function (t, i) {
      on(t, 'click', function () { show(i); });
      on(t, 'keydown', function (e) {
        var k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (k) { e.preventDefault(); show((i + k + tabs.length) % tabs.length, true); }
        else if (e.key === 'Home') { e.preventDefault(); show(0, true); }
        else if (e.key === 'End') { e.preventDefault(); show(tabs.length - 1, true); }
      });
    });
  }

  /* ---------- 3. What is inside: hotspots around the product ---------- */
  var inside = $('[data-inside]');
  if (inside) {
    /* name, amount, bar (0–1, relative size in the scoop), what it is */
    var BLENDS = [
      ['Greens blend', '4.2 g', 1, 'Spirulina, wheatgrass, chlorella, spinach and kale: the leafy, plant-rich base of every scoop.'],
      ['Fruit & vegetables', '2.1 g', 0.5, 'Acerola, beetroot, carrot and blueberry powders for a fresh taste and natural vitamin C.'],
      ['Probiotics', '5 billion CFU', 0.12, 'Two well-researched strains, L. acidophilus and B. lactis, in a shelf-stable form.'],
      ['Prebiotic fibre', '2.5 g', 0.6, 'Inulin and apple fibre, which feed the friendly bacteria already in your gut.'],
      ['Adaptogens', '1.1 g', 0.26, 'Ashwagandha, rhodiola and turmeric with black pepper, traditionally used to stay balanced.'],
      ['Vitamins & minerals', '12 nutrients', 0.18, 'Including B12, C and zinc. Vitamin B12 contributes to the reduction of tiredness and fatigue.']
    ];
    var hots = $$('[data-hot]', inside), detail = $('[data-inside-detail]', inside), bars = $('[data-inside-bars]', inside);
    bars.innerHTML = BLENDS.map(function (b, i) {
      return '<li><button type="button" class="ibar" data-hot-bar="' + i + '"><span class="ibar__name">' + esc(b[0]) + '</span><span class="ibar__amt">' + esc(b[1]) + '</span><span class="ibar__track"><span style="--w:' + (b[2] * 100) + '%"></span></span></button></li>';
    }).join('');
    var pick = function (i) {
      var b = BLENDS[i];
      hots.forEach(function (h, k) { h.classList.toggle('is-on', k === i); h.setAttribute('aria-expanded', String(k === i)); });
      $$('[data-hot-bar]', inside).forEach(function (h, k) { h.classList.toggle('is-on', k === i); h.setAttribute('aria-pressed', String(k === i)); });
      detail.classList.remove('is-in'); void detail.offsetWidth;
      detail.innerHTML = '<p class="inside__num">0' + (i + 1) + '</p><div><h3>' + esc(b[0]) + ' <span>' + esc(b[1]) + '</span></h3><p>' + esc(b[3]) + '</p></div>';
      detail.classList.add('is-in');
    };
    on(inside, 'click', function (e) {
      var h = e.target.closest('[data-hot], [data-hot-bar]'); if (!h) return;
      pick(+(h.dataset.hot || h.dataset.hotBar));
    });
    pick(0);
    inside.classList.add('inside--anim');
    inView(inside, function () { inside.classList.add('is-in'); });
  }

  /* ---------- 4. Big animated numbers ---------- */
  $$('[data-count]').forEach(function (el) {
    var to = +el.dataset.count, dec = +(el.dataset.dec || 0), k = el.dataset.format === 'k';
    var fmt = function (v) { if (k) v = v / 1000; return dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US'); };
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

  /* ---------- 5. Results timeline: the line draws in, then each week appears ---------- */
  var tl = $('[data-timeline]');
  if (tl) { tl.classList.add('tl--anim'); inView(tl, function () { tl.classList.add('is-in'); }); }

  /* ---------- 6. FAQ: smooth open and close ---------- */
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

  /* ---------- 7. Shop by goal: live product counts ---------- */
  $$('[data-goal-count]').forEach(function (el) {
    var g = el.dataset.goalCount, n = D.PRODUCTS.filter(function (p) { return !p.hidden && !U.isSoldOut(p) && (p.goals || []).indexOf(g) > -1; }).length;
    el.textContent = n + ' product' + (n === 1 ? '' : 's');
  });

  /* Product page on phones: show "Pairs well with" after the buy box, not above the price */
  (function () {
    var worn = document.querySelector('.template-product .worn'), form = document.querySelector('.template-product .pinfo__form');
    if (!worn || !form) return;
    var home = worn.parentNode, next = worn.nextSibling, mq = window.matchMedia('(max-width: 989px)');
    function place() { if (mq.matches) form.parentNode.insertBefore(worn, form.nextSibling); else home.insertBefore(worn, next); }
    place(); mq.addEventListener ? mq.addEventListener('change', place) : mq.addListener(place);
  })();
})();
