(function () {
  'use strict';

  var P = [
    { id: 'damiana', name: 'Damiana', area: 'Male vitality', price: 32, img: '../images/damiana.webp', benefit: 'Energy, vitality & natural drive', url: './' },
    { id: 'saw-palmetto', name: 'Saw Palmetto', area: 'Prostate', price: 34, img: '../images/saw-palmetto.webp', benefit: 'Prostate & urinary comfort' },
    { id: 'creatine', name: 'Creatine', area: 'Muscles & strength', price: 24, img: '../images/creatine.webp', benefit: 'Maintains strength & muscle tone' },
    { id: 'multivitamin', name: 'Multivitamin', area: 'Essential integration', price: 54, img: '../images/multivitamin.webp', benefit: 'Everyday energy & cellular vitality' },
    { id: 'black-garlic', name: 'Black Garlic', area: 'Heart', price: 39, img: '../images/black-garlic.webp', benefit: 'Heart & circulation support' },
    { id: 'bacopa', name: 'Bacopa', area: 'Memory & focus', price: 59, img: '../images/bacopa.webp', benefit: 'Memory & concentration' },
    { id: 'saffron', name: 'Saffron', area: 'Mood', price: 42, img: '../images/saffron.webp', benefit: 'Mental well-being & balanced mood' },
    { id: 'boswellia', name: 'Boswellia', area: 'Joints', price: 44, img: '../images/boswellia.webp', benefit: 'Flexible, comfortable joints' },
    { id: 'melatonin', name: 'Melatonin + Valerian + Magnesium', short: 'Sleep Formula', area: 'Sleep', price: 29, img: '../images/melatonin.webp', benefit: 'Fall asleep faster, wake refreshed' },
    { id: 'echinacea', name: 'Echinacea', area: 'Immune system', price: 30, img: '../images/echinacea.webp', benefit: 'Natural immune defences' },
    { id: 'lutein', name: 'Lutein + Zeaxanthin', area: 'Vision', price: 37, img: '../images/lutein.webp', benefit: 'Supports healthy vision' },
    { id: 'carob', name: 'Carob', area: 'Blood sugar', price: 35, img: '../images/carob.webp', benefit: 'Healthy glucose balance' },
    { id: 'damiana-her', name: 'Damiana for Her', area: 'Female vitality', price: 32, img: '../images/damiana-her.webp', benefit: 'Balance, energy & feminine vitality' }
  ];
  var byId = {};
  P.forEach(function (p) { byId[p.id] = p; });
  var AREA_ICONS = {};

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var euro = function (n) { return '€' + n.toFixed(2).replace('.', ','); };
  var nm = function (p) { return p.short || p.name; };
  var STAR = '★★★★★';

  /* ---------- Header (always solid on product page) ---------- */
  $('#header').classList.add('is-solid');
  $('#megaList').innerHTML = P.map(function (p) {
    return '<a href="' + (p.url || '../#areas') + '"><i><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/></svg></i>' + p.area + '</a>';
  }).join('');
  $('#mnavAreas').innerHTML = P.map(function (p) { return '<a href="' + (p.url || '../#areas') + '">' + p.area + '</a>'; }).join('');
  var mf = $('.mega__feature'); if (mf) mf.href = './';

  var ann = $$('#announceTrack p'), ai = 0;
  setInterval(function () {
    var cur = ann[ai]; cur.classList.remove('is-active'); cur.classList.add('is-out');
    setTimeout(function () { cur.classList.remove('is-out'); }, 600);
    ai = (ai + 1) % ann.length; ann[ai].classList.add('is-active');
  }, 4000);

  var mnav = $('#mnav');
  function closeMenu() { mnav.classList.remove('is-open'); mnav.setAttribute('aria-hidden', 'true'); document.body.classList.remove('no-scroll'); }
  $('#menuOpen').addEventListener('click', function () { mnav.classList.add('is-open'); mnav.setAttribute('aria-hidden', 'false'); document.body.classList.add('no-scroll'); });
  $('#menuClose').addEventListener('click', closeMenu);
  mnav.addEventListener('click', function (e) { if (e.target === mnav || e.target.closest('a')) closeMenu(); });

  /* ---------- Gallery dots (mobile) ---------- */
  var gTrack = $('#gTrack'), tiles = $$('.g-tile', gTrack), gDots = $('#gDots');
  gDots.innerHTML = tiles.map(function (_, i) { return '<button aria-label="Image ' + (i + 1) + '"' + (i === 0 ? ' class="is-active"' : '') + '></button>'; }).join('');
  gTrack.addEventListener('scroll', function () {
    var i = Math.round(gTrack.scrollLeft / (tiles[0].offsetWidth + 10));
    $$('button', gDots).forEach(function (d, k) { d.classList.toggle('is-active', k === i); });
  }, { passive: true });
  gDots.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var i = $$('button', gDots).indexOf(b);
    gTrack.scrollTo({ left: tiles[i].offsetLeft - 16, behavior: 'smooth' });
  });

  /* ---------- Buy box pricing ---------- */
  var qty = 1;
  function isSub() { return $('input[name="plan"]:checked').value === 'sub'; }
  function qtyDisc() { return qty === 2 ? 0.05 : qty === 3 ? 0.10 : 0; }
  function priceNow() { return 32 * qty * (1 - qtyDisc()) * (isSub() ? 0.85 : 1); }
  function updateBuy() {
    $$('.plan2').forEach(function (p) { p.classList.toggle('is-selected', $('input', p).checked); });
    var was = 32 * qty, now = priceNow();
    $('[data-was]').textContent = euro(was);
    $('[data-now]').textContent = euro(32 * qty * (1 - qtyDisc()) * 0.85);
    $('[data-once]').textContent = euro(32 * qty * (1 - qtyDisc()));
    $('#buyWas').textContent = euro(was);
    $('#buyWas').style.display = now < was - 0.001 ? '' : 'none';
    $('#buyNow').textContent = euro(now);
    $('#pbarPrice').textContent = euro(now) + (isSub() ? ' · subscription' : ' · one-time');
    $$('.pbar__toggle button').forEach(function (b) { b.classList.toggle('is-active', (b.dataset.plan === 'sub') === isSub()); });
  }
  $$('input[name="plan"]').forEach(function (r) { r.addEventListener('change', updateBuy); });
  $$('.qt').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.qt').forEach(function (x) { x.classList.remove('is-selected'); });
      b.classList.add('is-selected'); qty = +b.dataset.qty; updateBuy();
    });
  });
  function addMain() { state.sub = isSub(); addItem('damiana', qty, qtyDisc()); }
  $('#buyAdd').addEventListener('click', addMain);
  $('#pbarAdd').addEventListener('click', addMain);
  $$('.pbar__toggle button').forEach(function (b) {
    b.addEventListener('click', function () {
      $('input[name="plan"][value="' + b.dataset.plan + '"]').checked = true; updateBuy();
    });
  });

  /* ---------- Complete your routine ---------- */
  $('#routineList').innerHTML = ['saw-palmetto', 'creatine', 'multivitamin'].map(function (id) {
    var p = byId[id];
    return '<div class="rt"><div class="rt__img"><img src="' + p.img + '" alt=""></div><div><b>' + nm(p) + '</b><small>' + p.benefit + '</small><span class="rt__price">' + euro(p.price) + '</span></div>' +
      '<button class="btn btn--outline" data-rt="' + p.id + '">+ Add</button></div>';
  }).join('');
  $('#routineList').addEventListener('click', function (e) {
    var b = e.target.closest('[data-rt]'); if (!b) return;
    addItem(b.dataset.rt, 1, 0, true);
    b.textContent = '✓ Added'; b.classList.add('added');
    toast(nm(byId[b.dataset.rt]) + ' added to your routine');
    setTimeout(function () { b.textContent = '+ Add'; b.classList.remove('added'); }, 2200);
  });

  /* ---------- Ingredient explorer ---------- */
  var ingBtns = $$('.ing'), ingCards = $$('.ing-card'), ingI = 0, ingTimer;
  function setIng(i) {
    ingI = i;
    ingBtns.forEach(function (b, k) { b.classList.toggle('is-active', k === i); });
    ingCards.forEach(function (c, k) { c.classList.toggle('is-active', k === i); });
    clearTimeout(ingTimer);
    ingTimer = setTimeout(function () { setIng((ingI + 1) % ingBtns.length); }, 6500);
  }
  ingBtns.forEach(function (b, k) { b.addEventListener('click', function () { setIng(k); }); });
  setIng(0);

  /* ---------- Reviews (from the client's current product page) ---------- */
  var REV = [
    { n: 'Giorgio L.', s: 5, t: 'Excellent formula', b: 'The combination of ingredients is really well thought out. You can tell this is a serious product.' },
    { n: 'Michele', s: 5, t: 'It works', b: 'I started to feel the effects after about one week of taking it every day.' },
    { n: 'Alfredo', s: 5, t: 'No chemicals', b: "It's not Viagra — and that's exactly why I chose it. Natural support, no chemicals." },
    { n: 'Luca B.', s: 4, t: 'It works, but it takes time', b: 'Give it a few weeks. It works, but you need to be consistent.' },
    { n: 'Vittorio S.', s: 5, t: 'A high-quality product', b: 'I like that the Damiana is standardized and tested. Quality I can trust.' },
    { n: 'Davide', s: 5, t: 'More active', b: 'I feel more active, with more energy throughout the day.' },
    { n: 'Marco', s: 5, t: 'Noticed improvement', b: "I noticed an improvement and I'm already buying it again." },
    { n: 'Anto', s: 4, t: 'Gradual', b: 'The improvement is gradual but steady. Consistency is the key.' },
    { n: 'Claudio Z.', s: 5, t: 'I trusted it', b: 'After a week of use I already feel better. Glad I gave it a chance.' },
    { n: 'Mattia R.', s: 4, t: 'Interesting', b: 'I was skeptical at first, but it is turning out to be an interesting product.' },
    { n: 'Francesco', s: 5, t: 'You can feel it!', b: 'I noticed a difference within a few days.' },
    { n: 'Angel', s: 4, t: 'A good experience', b: 'The benefits showed up after a couple of weeks of daily use.' },
    { n: 'Albert', s: 5, t: 'Finally', b: 'Finally something that works for me. Very satisfied.' },
    { n: 'Pietro F.', s: 4, t: "It's worth it", b: "A positive experience overall. Worth trying if you're looking for something natural." },
    { n: 'Giovanni', s: 5, t: 'Surprised', b: 'Pleasantly surprised — I keep noticing the difference over time.' },
    { n: 'Carlo', s: 4, t: 'Honest', b: 'An honest product. I take it regularly as part of my morning routine.' },
    { n: 'Edo', s: 5, t: 'Good product', b: 'Good product. More energy.' },
    { n: 'Luca', s: 4, t: 'Unlike others', b: "Unlike other products I've tried, here the difference is noticeable." },
    { n: 'Aldo', s: 4, t: 'Recommended', b: 'I recommend it. Easy to take every morning.' },
    { n: 'Marco R.', s: 4, t: 'Good product', b: 'More energy after a few weeks of use.' },
    { n: 'Tommaso', s: 3, t: 'Too early to say', b: "Only a few days in and I haven't noticed a change yet. I'll keep taking it." }
  ];
  var counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  REV.forEach(function (r) { counts[r.s]++; });
  $('#prBars').innerHTML = [5, 4, 3, 2, 1].map(function (s) {
    var pct = Math.round(counts[s] / REV.length * 100);
    return '<li><span>' + s + ' ★</span><span class="bar"><i style="width:' + pct + '%"></i></span><span>' + counts[s] + '</span></li>';
  }).join('');
  var rvFilter = 'all', rvShown = 6;
  function renderReviews() {
    var list = REV.filter(function (r) { return rvFilter === 'all' || r.s === +rvFilter; });
    $('#prList').innerHTML = list.slice(0, rvShown).map(function (r, i) {
      return '<article class="prc" style="animation-delay:' + (i % 6) * 60 + 'ms"><div class="prc__top"><span class="stars">' + STAR.slice(0, r.s) + '<span style="color:#e0d3bd">' + STAR.slice(r.s) + '</span></span><small>Damiana · 60 caps</small></div>' +
        '<h4>' + r.t + '</h4><p>' + r.b + '</p>' +
        '<div class="prc__who"><span class="av">' + r.n[0] + '</span><b>' + r.n + '</b><span class="ver">✓ Verified buyer</span></div></article>';
    }).join('');
    $('.pr-more').classList.toggle('is-hidden', rvShown >= list.length);
  }
  $('#prFilter').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    $$('#prFilter button').forEach(function (x) { x.classList.toggle('is-active', x === b); });
    rvFilter = b.dataset.f; rvShown = 6; renderReviews();
  });
  $('#prMore').addEventListener('click', function () { rvShown += 6; renderReviews(); });
  renderReviews();

  /* Write-a-review modal */
  var modal = $('#rModal');
  $('#writeReview').addEventListener('click', function () { modal.classList.add('is-open'); });
  modal.addEventListener('click', function (e) { if (e.target === modal || e.target.closest('[data-close]')) modal.classList.remove('is-open'); });
  $$('.rate button', modal).forEach(function (b, i, all) {
    b.addEventListener('click', function () { all.forEach(function (x, k) { x.classList.toggle('on', k <= i); }); });
  });
  $('#rForm').addEventListener('submit', function (e) { e.preventDefault(); e.target.reset(); modal.classList.remove('is-open'); toast('Thank you! Your review will appear after moderation.'); });

  /* ---------- You may also like ---------- */
  $('#alsoTrack').innerHTML = P.filter(function (p) { return p.id !== 'damiana'; }).map(function (p) {
    return '<article class="ac"><div class="ac__media"><img src="' + p.img + '" alt="Horizon 120 ' + p.name + '" loading="lazy"></div><div class="ac__body"><span class="ac__area">' + p.area + '</span><h3>' + nm(p) + '</h3><p>' + p.benefit + '</p>' +
      '<div class="ac__foot"><b>' + euro(p.price) + '</b><button class="btn btn--dark" data-add="' + p.id + '">Add to cart</button></div></div></article>';
  }).join('');
  $$('[data-scroll]').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = document.getElementById(b.dataset.scroll);
      t.scrollBy({ left: Number(b.dataset.dir) * t.clientWidth * 0.7, behavior: 'smooth' });
    });
  });

  /* ---------- Cart (shared with homepage via localStorage) ---------- */
  var STORE = 'h120-cart';
  var state = { lines: [], sub: false };
  try { var saved = JSON.parse(localStorage.getItem(STORE)); if (saved && saved.lines) state = saved; } catch (e) {}
  state.lines = state.lines.filter(function (l) { return byId[l.id]; });
  function save() { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {} }

  var cartEl = $('#cart'), overlay = $('#overlay');
  function openCart() { cartEl.classList.add('is-open'); overlay.classList.add('is-open'); cartEl.setAttribute('aria-hidden', 'false'); document.body.classList.add('no-scroll'); }
  function closeCart() { cartEl.classList.remove('is-open'); overlay.classList.remove('is-open'); cartEl.setAttribute('aria-hidden', 'true'); document.body.classList.remove('no-scroll'); }
  $('#cartOpen').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeCart(); closeMenu(); modal.classList.remove('is-open'); } });
  cartEl.addEventListener('click', function (e) { if (e.target.closest('[data-close-cart]')) closeCart(); });

  function addItem(id, q, disc, silent) {
    q = q || 1; disc = disc || 0;
    var l = state.lines.filter(function (x) { return x.id === id && x.disc === disc; })[0];
    if (l) l.qty += q; else state.lines.push({ id: id, qty: q, disc: disc });
    save(); renderCart();
    if (!silent) openCart();
    var c = $('#cartCount'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
    setTimeout(function () { c.classList.remove('bump'); }, 300);
  }
  function linePrice(l) {
    var base = byId[l.id].price * l.qty;
    return { base: base, after: base * (1 - l.disc) * (state.sub ? 0.85 : 1) };
  }
  var PAIRS = ['saw-palmetto', 'creatine', 'multivitamin', 'black-garlic', 'bacopa', 'saffron'];
  function renderCart() {
    var count = 0, sub = 0, full = 0;
    $('#cartItems').innerHTML = state.lines.map(function (l, i) {
      var p = byId[l.id], pr = linePrice(l);
      count += l.qty; sub += pr.after; full += pr.base;
      var note = [];
      if (l.disc) note.push('Bundle −' + Math.round(l.disc * 100) + '%');
      if (state.sub) note.push('Subscription −15%');
      return '<li class="ci"><div class="ci__img"><img src="' + p.img + '" alt=""></div>' +
        '<div><h5>' + nm(p) + '</h5><small>' + p.area + ' · 30-day supply</small>' +
        (note.length ? '<small class="sub-note">' + note.join(' · ') + '</small>' : '') +
        '<div class="qty"><button data-q="-1" data-i="' + i + '" aria-label="Decrease">−</button><span>' + l.qty + '</span><button data-q="1" data-i="' + i + '" aria-label="Increase">+</button></div></div>' +
        '<div class="ci__right"><div>' + (pr.after < pr.base ? '<s>' + euro(pr.base) + '</s>' : '') + '<b>' + euro(pr.after) + '</b></div><button class="ci__rm" data-rm="' + i + '">Remove</button></div></li>';
    }).join('');
    $('#cartCount').textContent = count;
    $('#cartHeadCount').textContent = '(' + count + ')';
    cartEl.classList.toggle('is-empty', count === 0);
    $('#cartSubtotal').textContent = euro(sub);
    $('#cartSavings').textContent = euro(full - sub);
    $('#savingsRow').classList.toggle('show', full - sub > 0.001);
    $('#subToggle').checked = state.sub;
    var pct = sub >= 90 ? 100 : sub >= 60 ? 66.6 + (sub - 60) / 30 * 33.4 : sub / 60 * 66.6;
    $('#shipBar').style.width = pct + '%';
    var meter = $('.ship-meter');
    meter.classList.toggle('done', sub >= 60);
    meter.classList.toggle('done2', sub >= 90);
    $('#shipMsg').innerHTML = sub >= 90 ? '🎉 You unlocked <b>free shipping</b> + a <b>free gift</b>!'
      : sub >= 60 ? '✓ <b>Free shipping</b> unlocked! Add <b>' + euro(90 - sub) + '</b> for a free gift'
      : 'You\'re <b>' + euro(60 - sub) + '</b> away from <b>free shipping</b>';
    var inCart = state.lines.map(function (l) { return l.id; });
    $('#upsellTrack').innerHTML = PAIRS.filter(function (id) { return inCart.indexOf(id) < 0; }).slice(0, 6).map(function (id) {
      var p = byId[id];
      return '<div class="uc"><img src="' + p.img + '" alt=""><b>' + nm(p) + '</b><small>' + p.benefit + '</small>' +
        '<div class="uc__foot"><span>' + euro(p.price) + '</span><button data-up="' + p.id + '" aria-label="Add ' + p.name + '">+</button></div></div>';
    }).join('');
    $('#bundleOffer').classList.toggle('is-hidden', inCart.indexOf('multivitamin') >= 0 && inCart.indexOf('bacopa') >= 0);
  }
  cartEl.addEventListener('click', function (e) {
    var q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]'), up = e.target.closest('[data-up]');
    if (q) {
      var l = state.lines[+q.dataset.i]; l.qty += +q.dataset.q;
      if (l.qty < 1) state.lines.splice(+q.dataset.i, 1);
      save(); renderCart();
    } else if (rm) {
      state.lines.splice(+rm.dataset.rm, 1); save(); renderCart();
    } else if (up) {
      addItem(up.dataset.up, 1, 0, true); toast(nm(byId[up.dataset.up]) + ' added to your routine');
    }
  });
  $('#subToggle').addEventListener('change', function (e) { state.sub = e.target.checked; save(); renderCart(); });
  $('#bundleAdd').addEventListener('click', function () {
    addItem('multivitamin', 1, 0.15, true); addItem('bacopa', 1, 0.15, true); toast('50+ Essentials duo added — 15% off');
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-add]');
    if (!b || cartEl.contains(b)) return;
    e.preventDefault(); addItem(b.dataset.add, 1, 0);
  });

  /* ---------- Sticky buy bar ---------- */
  var pbar = $('#pbar'), cta = $('#buyAdd'), footer = $('.footer');
  function onScroll() {
    var r = cta.getBoundingClientRect(), f = footer.getBoundingClientRect();
    pbar.classList.toggle('is-visible', r.bottom < 0 && f.top > window.innerHeight);
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Forms, toast ---------- */
  var fn = $('#footNews'); if (fn) fn.addEventListener('submit', function (e) { e.preventDefault(); e.target.reset(); toast('Welcome! Your 10% code is on its way ✉️'); });
  var tt;
  function toast(msg) {
    var t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }

  /* ---------- Reveal + counters ---------- */
  $$('.inside__list, .ing-stage, .results__head, .liboost__visual, .liboost__copy, .expect__head, .tl, .ideal__card, .pr-summary, .footer__cta').forEach(function (el) { el.classList.add('reveal'); });
  function countUp(el) {
    var end = +el.dataset.count, t0 = null; if (!end) return;
    el.textContent = '0';
    function step(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 1600); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  var watch = $$('.reveal, .ring, .lb-frame, .timeline');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        var c = en.target.querySelector('[data-count]'); if (c) countUp(c);
        io.unobserve(en.target);
      });
    }, { threshold: 0.2 });
    watch.forEach(function (el) { io.observe(el); });
  } else {
    watch.forEach(function (el) { el.classList.add('in'); });
  }

  updateBuy();
  renderCart();
})();
