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

  /* ---------- Buy box: own scroll + hint ---------- */
  var buyEl = $('.buy');
  function buyHint() { buyEl.classList.toggle('at-end', buyEl.scrollTop + buyEl.clientHeight >= buyEl.scrollHeight - 40); }
  buyEl.addEventListener('scroll', buyHint, { passive: true });
  window.addEventListener('resize', buyHint);
  buyHint();

  /* ---------- What's inside: expanding panels ---------- */
  var fxps = $$('.fxp'), fxI = 0, fxTimer, fxHover = false;
  function openFx(i) {
    fxI = i;
    fxps.forEach(function (p, k) { p.classList.toggle('is-open', k === i); p.setAttribute('aria-expanded', k === i ? 'true' : 'false'); });
    clearTimeout(fxTimer);
    fxTimer = setTimeout(function () { if (!fxHover) openFx((fxI + 1) % fxps.length); else openFx(fxI); }, 7000);
  }
  fxps.forEach(function (p, k) {
    p.addEventListener('click', function () { if (fxI !== k) openFx(k); });
    p.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openFx(k); } });
    p.addEventListener('mouseenter', function () { if (window.innerWidth > 900 && fxI !== k) openFx(k); });
  });
  var fxWrap = $('#fxPanels');
  fxWrap.addEventListener('mouseenter', function () { fxHover = true; });
  fxWrap.addEventListener('mouseleave', function () { fxHover = false; });
  openFx(0);

  /* ---------- Results: chart tabs ---------- */
  var RX = [
    { label: 'IIEF index · change after 4 weeks', v: 40 },
    { label: 'SDI score · change after 4 weeks', v: 45 }
  ];
  function setRx(k) {
    var d = RX[k];
    $$('#rxTabs button').forEach(function (b, i) { b.classList.toggle('is-active', i === k); });
    $('#rxLabel').textContent = d.label;
    $('#rxBig').textContent = d.v;
    $('#rxDelta').textContent = '+' + d.v + '%';
    $('#rxAfterVal').textContent = 100 + d.v;
    $('#rxAfter').style.setProperty('--h', Math.round(62 * (100 + d.v) / 100) + '%');
  }
  $$('#rxTabs button').forEach(function (b, i) { b.addEventListener('click', function () { setRx(i); }); });
  setRx(0);

  /* ---------- Fit check ---------- */
  var FIT = [
    ['Select what applies', "We'll tell you how well Damiana matches your needs."],
    ['A good match', 'Damiana is built for exactly this. Two capsules a day is all it takes.'],
    ['A great match', 'Damiana fits your priorities well — most men start with a 30-day subscription.'],
    ['A perfect match', 'Every box ticked. Damiana was designed for men exactly like you.']
  ];
  var fitOpts = $$('.fit-opt');
  fitOpts.forEach(function (o) {
    o.addEventListener('click', function () {
      o.setAttribute('aria-pressed', o.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
      var n = fitOpts.filter(function (x) { return x.getAttribute('aria-pressed') === 'true'; }).length;
      $('#fitScore').textContent = n + '/3';
      $('#fgFill').style.strokeDashoffset = 158 - 158 * n / 3;
      $('#fitTitle').textContent = FIT[n][0];
      $('#fitText').innerHTML = FIT[n][1] + (n ? '<br><a href="#buy" class="btn btn--dark btn--small">Shop Damiana →</a>' : '');
    });
  });

  /* ---------- Reviews (names & titles from the client's current product page) ---------- */
  var REV = [
    { n: 'Giorgio L.', s: 5, t: 'Excellent formula', b: 'The combination of ingredients is really well thought out. You can tell this is a serious, high-quality product.', d: '2026-11-24', h: 9, p: 'Subscription' },
    { n: 'Michele', s: 5, t: 'It works', b: 'I started to feel the effects after about one week of taking it every day.', d: '2026-11-21', h: 7, p: 'One-time' },
    { n: 'Alfredo', s: 5, t: 'No chemicals', b: "It's not Viagra — and that's exactly why I chose it. Natural support, no chemicals.", d: '2026-11-19', h: 12, p: 'Subscription' },
    { n: 'Luca B.', s: 4, t: 'It works, but it takes time', b: 'Give it a few weeks. It works, but you need to be consistent every day.', d: '2026-11-17', h: 10, p: 'Subscription' },
    { n: 'Vittorio S.', s: 5, t: 'A high-quality product', b: 'I like that the Damiana is standardized and tested. Quality I can trust.', d: '2026-11-15', h: 6, p: 'One-time' },
    { n: 'Davide', s: 5, t: 'More active', b: 'I feel more active, with more energy throughout the day.', d: '2026-11-12', h: 5, p: 'Subscription' },
    { n: 'Marco', s: 5, t: 'Noticed improvement', b: "I noticed an improvement and I'm already buying it again.", d: '2026-11-10', h: 4, p: 'Subscription' },
    { n: 'Anto', s: 4, t: 'Gradual', b: 'The improvement is gradual but steady. Consistency is the key.', d: '2026-11-08', h: 3, p: 'One-time' },
    { n: 'Claudio Z.', s: 5, t: 'I trusted it', b: 'After a week of use I already feel better. Glad I gave it a chance.', d: '2026-11-05', h: 6, p: 'One-time' },
    { n: 'Mattia R.', s: 4, t: 'Interesting', b: 'I was skeptical at first, but it is turning out to be an interesting, natural product.', d: '2026-11-02', h: 2, p: 'One-time' },
    { n: 'Francesco', s: 5, t: 'You can feel it!', b: 'I noticed a difference within a few days.', d: '2026-10-30', h: 3, p: 'Subscription' },
    { n: 'Angel', s: 4, t: 'A good experience', b: 'The benefits showed up after a couple of weeks of daily use.', d: '2026-10-27', h: 2, p: 'One-time' },
    { n: 'Albert', s: 5, t: 'Finally', b: 'Finally something that works for me. Very satisfied.', d: '2026-10-24', h: 4, p: 'Subscription' },
    { n: 'Pietro F.', s: 4, t: "It's worth it", b: "A positive experience overall. Worth trying if you're looking for something natural.", d: '2026-10-21', h: 1, p: 'One-time' },
    { n: 'Giovanni', s: 5, t: 'Surprised', b: 'Pleasantly surprised — I keep noticing the difference over time.', d: '2026-10-18', h: 2, p: 'Subscription' },
    { n: 'Carlo', s: 4, t: 'Honest', b: 'An honest product. I take it regularly as part of my morning routine.', d: '2026-10-15', h: 1, p: 'Subscription' },
    { n: 'Edo', s: 5, t: 'Good product', b: 'Good product. More energy.', d: '2026-10-11', h: 1, p: 'One-time' },
    { n: 'Luca', s: 4, t: 'Unlike others', b: "Unlike other products I've tried, here the difference is noticeable.", d: '2026-10-08', h: 2, p: 'One-time' },
    { n: 'Aldo', s: 4, t: 'Recommended', b: 'I recommend it. Easy to take every morning.', d: '2026-10-04', h: 0, p: 'Subscription' },
    { n: 'Marco R.', s: 4, t: 'Good product', b: 'More energy after a few weeks of use.', d: '2026-10-01', h: 1, p: 'Subscription' },
    { n: 'Tommaso', s: 3, t: 'Too early to say', b: "Only a few days in and I haven't noticed a change yet. I'll keep taking it.", d: '2026-09-27', h: 3, p: 'One-time' }
  ];
  var KW = { energy: /energ\w*/i, quality: /quality/i, week: /weeks?|week/i, natural: /natural|chemicals/i };
  var counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  REV.forEach(function (r) { counts[r.s]++; });
  var rv = { rating: 'all', kw: null, sort: 'recent', page: 1, per: 5 };
  $('#rvwHist').innerHTML = [5, 4, 3, 2, 1].map(function (s) {
    var pct = Math.round(counts[s] / REV.length * 100);
    return '<li><button data-s="' + s + '"' + (counts[s] ? '' : ' disabled') + '><span>' + s + ' ★</span><span class="bar"><i style="width:' + pct + '%"></i></span><span>' + pct + '% (' + counts[s] + ')</span></button></li>';
  }).join('');
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function fmtDate(s) { var p = s.split('-'); return +p[2] + ' ' + MONTHS[+p[1] - 1] + ' ' + p[0]; }
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function renderReviews() {
    var list = REV.filter(function (r) {
      return (rv.rating === 'all' || r.s === +rv.rating) && (!rv.kw || KW[rv.kw].test(r.b + ' ' + r.t));
    });
    list.sort(function (a, b) {
      if (rv.sort === 'high') return b.s - a.s || (a.d < b.d ? 1 : -1);
      if (rv.sort === 'low') return a.s - b.s || (a.d < b.d ? 1 : -1);
      if (rv.sort === 'helpful') return b.h - a.h;
      return a.d < b.d ? 1 : -1;
    });
    var pages = Math.max(1, Math.ceil(list.length / rv.per));
    if (rv.page > pages) rv.page = pages;
    var slice = list.slice((rv.page - 1) * rv.per, rv.page * rv.per);
    $('#rvwList').innerHTML = slice.length ? slice.map(function (r, i) {
      var body = esc(r.b);
      if (rv.kw) body = body.replace(new RegExp('(' + KW[rv.kw].source + ')', 'gi'), '<mark>$1</mark>');
      return '<article class="rv-item" style="animation-delay:' + i * 50 + 'ms">' +
        '<div class="rv-who"><span class="av">' + r.n[0] + '</span><div><b>' + r.n + '</b><span class="rv-ver">✓ Verified buyer</span><small>Italy</small></div></div>' +
        '<div class="rv-main"><div class="rv-top"><span class="stars">' + '★★★★★'.slice(0, r.s) + '<span style="color:#e0d3bd">' + '★★★★★'.slice(r.s) + '</span></span><time datetime="' + r.d + '">' + fmtDate(r.d) + '</time></div>' +
        '<h4>' + r.t + '</h4><p>' + body + '</p>' +
        '<div class="rv-meta"><span class="rv-for"><img src="../images/damiana.webp" alt="">Damiana · ' + r.p + '</span><span class="rv-help">Was this helpful? <button data-help="' + REV.indexOf(r) + '">👍 ' + r.h + '</button></span></div></div></article>';
    }).join('') : '<p class="rv-empty">No reviews match these filters yet.</p>';
    var pager = '<button data-pg="prev"' + (rv.page === 1 ? ' disabled' : '') + ' aria-label="Previous page">‹</button>';
    for (var i = 1; i <= pages; i++) pager += '<button data-pg="' + i + '"' + (i === rv.page ? ' class="is-active"' : '') + '>' + i + '</button>';
    pager += '<button data-pg="next"' + (rv.page === pages ? ' disabled' : '') + ' aria-label="Next page">›</button>';
    $('#rvwPager').innerHTML = pages > 1 ? pager : '';
    $$('#rvwHist button').forEach(function (b) { b.classList.toggle('is-active', b.dataset.s === String(rv.rating)); });
    $$('#rvwChips button').forEach(function (b) { b.classList.toggle('is-active', b.dataset.k === rv.kw); });
    $('#rvwRating').value = rv.rating;
  }
  $('#rvwHist').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    rv.rating = rv.rating === b.dataset.s ? 'all' : b.dataset.s; rv.page = 1; renderReviews();
  });
  $('#rvwChips').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    rv.kw = rv.kw === b.dataset.k ? null : b.dataset.k; rv.page = 1; renderReviews();
  });
  $('#rvwSort').addEventListener('change', function (e) { rv.sort = e.target.value; rv.page = 1; renderReviews(); });
  $('#rvwRating').addEventListener('change', function (e) { rv.rating = e.target.value; rv.page = 1; renderReviews(); });
  $('#rvwPager').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || b.disabled) return;
    rv.page = b.dataset.pg === 'prev' ? rv.page - 1 : b.dataset.pg === 'next' ? rv.page + 1 : +b.dataset.pg;
    renderReviews();
    $('#reviews').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  $('#rvwList').addEventListener('click', function (e) {
    var b = e.target.closest('[data-help]'); if (!b || b.classList.contains('voted')) return;
    REV[+b.dataset.help].h++; b.textContent = '👍 ' + REV[+b.dataset.help].h; b.classList.add('voted');
  });
  renderReviews();

  /* Write-a-review modal */
  var modal = $('#rModal');
  $('#writeReview').addEventListener('click', function () { modal.classList.add('is-open'); });
  modal.addEventListener('click', function (e) { if (e.target === modal || e.target.closest('[data-close]')) modal.classList.remove('is-open'); });
  $$('.rate button', modal).forEach(function (b, i, all) {
    b.addEventListener('click', function () { all.forEach(function (x, k) { x.classList.toggle('on', k <= i); }); });
  });
  $('#rForm').addEventListener('submit', function (e) { e.preventDefault(); e.target.reset(); modal.classList.remove('is-open'); toast('Thank you! Your review will appear after moderation.'); });

  /* ---------- Frequently bought together ---------- */
  var FBT = [
    { id: 'damiana', lock: true, note: 'This item' },
    { id: 'saw-palmetto', note: 'Prostate comfort' },
    { id: 'creatine', note: 'Strength & muscle tone' }
  ];
  var fbtOn = { damiana: true, 'saw-palmetto': true, creatine: true };
  function renderFbt() {
    $('#fbtList').innerHTML = FBT.map(function (f) {
      var p = byId[f.id];
      return '<li class="fbt-item' + (fbtOn[f.id] ? '' : ' is-off') + (f.lock ? ' is-locked' : '') + '" data-f="' + f.id + '" role="checkbox" aria-checked="' + !!fbtOn[f.id] + '" tabindex="0">' +
        '<span class="fit-box"></span><img src="' + p.img + '" alt=""><div><b>' + nm(p) + (f.lock ? '<em>This item</em>' : '') + '</b><small>' + (f.lock ? 'Energy, vitality & drive' : f.note) + '</small></div><span class="fbt-price">' + euro(p.price) + '</span></li>';
    }).join('');
    $('#fbtStack').innerHTML = [FBT[1], FBT[0], FBT[2]].map(function (f) {
      return '<img src="' + byId[f.id].img + '" alt=""' + (fbtOn[f.id] ? '' : ' class="is-off"') + '>';
    }).join('');
    var ids = FBT.filter(function (f) { return fbtOn[f.id]; }).map(function (f) { return f.id; });
    var was = ids.reduce(function (s, id) { return s + byId[id].price; }, 0);
    var disc = ids.length >= 2 ? 0.10 : 0;
    $('#fbtWas').textContent = euro(was);
    $('#fbtWas').style.display = disc ? '' : 'none';
    $('#fbtNow').textContent = euro(was * (1 - disc));
    $('#fbtAdd').textContent = ids.length >= 2 ? 'Add ' + ids.length + ' items · save 10%' : 'Add to cart';
  }
  $('#fbtList').addEventListener('click', function (e) {
    var li = e.target.closest('.fbt-item'); if (!li || li.classList.contains('is-locked')) return;
    fbtOn[li.dataset.f] = !fbtOn[li.dataset.f]; renderFbt();
  });
  $('#fbtList').addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('fbt-item')) { e.preventDefault(); e.target.click(); }
  });
  $('#fbtAdd').addEventListener('click', function () {
    var ids = FBT.filter(function (f) { return fbtOn[f.id]; }).map(function (f) { return f.id; });
    var disc = ids.length >= 2 ? 0.10 : 0;
    ids.forEach(function (id) { addItem(id, 1, disc, true); });
    openCart(); toast(ids.length >= 2 ? 'Vitality Stack added — 10% off' : 'Added to cart');
  });
  renderFbt();

  /* ---------- You may also like: tabbed grid ---------- */
  var META = {
    'saw-palmetto': { r: 4.8, n: 11, c: '#efe6d3', t: 'For him' }, 'creatine': { r: 4.7, n: 9, c: '#ece2d6', t: 'Strength' },
    'black-garlic': { r: 4.7, n: 8, c: '#e9e2dc', t: 'Heart' }, 'multivitamin': { r: 4.8, n: 16, c: '#f3e8cf', t: 'Essential' },
    'echinacea': { r: 4.8, n: 10, c: '#efe3dc', t: 'Immunity' }, 'lutein': { r: 4.8, n: 9, c: '#f2ead4', t: 'Vision' },
    'carob': { r: 4.7, n: 7, c: '#ebe1d4', t: 'Balance' }, 'bacopa': { r: 4.8, n: 12, c: '#e6e7d6', t: 'Focus' },
    'saffron': { r: 4.9, n: 18, c: '#f4e1cc', t: 'Top rated' }, 'melatonin': { r: 4.9, n: 13, c: '#e4e1e6', t: 'Sleep' },
    'boswellia': { r: 4.8, n: 15, c: '#efe4d2', t: 'Popular' }, 'damiana-her': { r: 4.8, n: 14, c: '#f3e0d8', t: 'For her' }
  };
  var TABS = {
    him: ['saw-palmetto', 'creatine', 'black-garlic', 'multivitamin'],
    daily: ['multivitamin', 'echinacea', 'lutein', 'carob'],
    mind: ['bacopa', 'saffron', 'melatonin', 'damiana-her'],
    body: ['boswellia', 'black-garlic', 'creatine', 'carob']
  };
  function renderXs(t) {
    $$('#xsTabs button').forEach(function (b) { b.classList.toggle('is-active', b.dataset.t === t); });
    $('#xsGrid').innerHTML = TABS[t].map(function (id, i) {
      var p = byId[id], m = META[id];
      return '<article class="xp" style="--c:' + m.c + ';animation-delay:' + i * 70 + 'ms"><div class="xp__media"><span class="xp__tag">' + m.t + '</span><img src="' + p.img + '" alt="Horizon 120 ' + p.name + '" loading="lazy">' +
        '<button class="btn btn--dark btn--block btn--small xp__quick" data-add="' + p.id + '">Quick add — ' + euro(p.price) + '</button></div>' +
        '<div class="xp__body"><span class="xp__area">' + p.area + '</span><h3>' + nm(p) + '</h3><p>' + p.benefit + '</p>' +
        '<div class="xp__foot"><div class="xp__price"><span class="xp__rating"><span class="stars">★★★★★</span> ' + m.r + ' (' + m.n + ')</span><b>' + euro(p.price) + '</b><small>or ' + euro(p.price * 0.85) + ' subscribed</small></div>' +
        '<button class="xp__add" data-add="' + p.id + '" aria-label="Add ' + p.name + ' to cart"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button></div></div></article>';
    }).join('');
  }
  $('#xsTabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) renderXs(b.dataset.t); });
  renderXs('him');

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
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeCart(); closeMenu(); $('#rModal').classList.remove('is-open'); } });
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
  $$('.fx__head, .rx__copy, .lab__copy, .path__head, .fit-check, .ritual, .rvw-summary, .fbt, .xs__head, .footer__cta').forEach(function (el) { el.classList.add('reveal'); });
  function countUp(el) {
    var end = +el.dataset.count, t0 = null; if (!end) return;
    el.textContent = '0';
    function step(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 1600); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  var watch = $$('.reveal, .rx-chart, .lab-report, .journey30');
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
