/* Eldest Daughter Matcha — product page template.
   One template for every product: edit the PRODUCTS data below.
   Open a product with ?p=<id>, for example product/?p=whisk
   Cart, prices and the side cart come from ../script.js (window.EDM). */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var EDM = window.EDM;
  if (!EDM || !$('[data-pdp-root]')) return;

  var U = 'https://images.unsplash.com/photo-';
  var img = function (id, extra) { return U + id + '?w=1200&q=72&auto=format&fit=crop' + (extra || ''); };
  var FLATLAY = '1582793988951-9aed5509eb97';
  var FREE_SHIP = 75;

  /* Flavour data per cultivar (placeholders until the client confirms) */
  var CULT = {
    Okumidori: { key: 'okumidori', swatch: '#5A1828', note: 'Creamy · umami', region: 'Uji, Kyoto', notes: 'Creamy, nutty, deep umami. Smooth enough to win over anyone.', best: 'First-timers, straight or in a latte', bars: [90, 65, 35] },
    Saemidori: { key: 'saemidori', swatch: '#173B35', note: 'Sweet · vivid', region: 'Kagoshima', notes: 'Vivid jade, sweet and gently floral. Bright, lively and very photogenic.', best: 'Drinking straight, usucha style', bars: [70, 90, 55] },
    Asahi: { key: 'asahi', swatch: '#EFE6D6', note: 'Rare · mellow', region: 'Uji, Kyoto · Reserve', notes: 'Rare, mellow and naturally sweet, with a long finish. The one we hide from guests.', best: 'High standards and special occasions', bars: [80, 85, 25] }
  };

  /* ---------- Product data: one entry per product ---------- */
  var PRODUCTS = {
    ceremonial: {
      cat: 'Matcha', eyebrow: 'Single-cultivar · First harvest',
      desc: 'Stone-milled from the first spring leaves of a single named cultivar. Choose your cultivar: each one tastes completely different.',
      highlights: ['Makes ~10 bowls per 30g tin', 'Shade-grown 21+ days', 'Smooth, never bitter'],
      details: '<p>100% first-harvest tencha from a single farm, stone-milled in small batches. Packed in an airtight, light-proof tin.</p><ul><li>Ingredients: matcha green tea. That\'s it.</li><li>Grade: ceremonial</li><li>Caffeine: about 100–130mg per 3–4g bowl</li></ul>',
      badge: ['Bestseller', 'dark'], stock: 'Low stock: only 9 tins left from this harvest',
      options: [
        { name: 'Cultivar', values: ['Okumidori', 'Saemidori', 'Asahi'] },
        { name: 'Size', values: ['30g', '100g'], notes: { '30g': '~10 bowls', '100g': '~33 bowls · Best value' } }
      ],
      variant: function (s) { return s.Cultivar + ' / ' + s.Size; },
      subscribe: true, flavour: true,
      gallery: function (s) { return [{ tin: CULT[s.Cultivar].key }, { src: img('1717603545758-88cc454db69b') }, { src: img(FLATLAY) }, { src: img('1515823064-d6e0c04616a7') }]; },
      unit: function (s, price) {
        var g = parseInt(s.Size, 10), small = EDM.priceOf('ceremonial', s.Cultivar + ' / 30g') / 30;
        var pct = Math.round((1 - (EDM.priceOf('ceremonial', s.Cultivar + ' / 100g') / 100) / small) * 100);
        return '$' + (price / g).toFixed(2) + ' per gram' + (g === 100 ? ' · ' + pct + '% less per gram than 30g' : '');
      },
      fbt: ['whisk', 'scoop'], related: ['latte', 'kit', 'whisk', 'holder']
    },
    latte: {
      cat: 'Matcha', eyebrow: 'Latte grade · Uji',
      desc: 'A bold, bright blend made to shine through milk. Your iced oat latte is about to get a serious upgrade.',
      highlights: ['Made for lattes', 'Bright green, no grit', 'Bold enough for oat milk'],
      details: '<p>A blend of first and second harvest leaves from Uji, stone-milled for a bold flavour that holds up to milk.</p><ul><li>Ingredients: matcha green tea</li><li>Grade: latte</li></ul>',
      badge: ['New harvest', ''],
      options: [{ name: 'Size', values: ['30g', '100g'], notes: { '30g': '~10 lattes', '100g': '~33 lattes · Best value' } }],
      variant: function (s) { return s.Size; },
      gallery: function () { return [{ tin: 'latte' }, { src: img('1536256263959-770b48d82b0a') }, { src: img('1515823064-d6e0c04616a7') }]; },
      unit: function (s, price) { return '$' + (price / parseInt(s.Size, 10)).toFixed(2) + ' per gram'; },
      fbt: ['whisk', 'scoop'], related: ['ceremonial', 'kit', 'whisk', 'scoop']
    },
    kit: {
      cat: 'Accessories', eyebrow: 'The Ritual Kit · Everything, done properly',
      desc: 'Our Okumidori plus the handmade tools to whisk it properly. The kit we\'d buy for ourselves, and do.',
      highlights: ['Okumidori 30g + 4 handmade tools', 'Gift box and tasting card', 'Free shipping included'],
      details: '<ul><li>Ceremonial Matcha, Okumidori 30g</li><li>100-prong bamboo whisk (chasen)</li><li>Handmade matcha bowl (chawan)</li><li>Ceramic whisk holder</li><li>Bamboo scoop (chashaku)</li><li>Cultivar tasting card + gift box</li></ul>',
      badge: ['Save $24', 'burgundy'], variant: function () { return 'Okumidori'; },
      gallery: function () { return [{ src: img(FLATLAY) }, { src: img('1515823064-d6e0c04616a7') }, { src: img('1717603545758-88cc454db69b') }]; },
      fbt: ['holder', 'latte'], related: ['ceremonial', 'latte', 'crewneck', 'whisk']
    },
    crewneck: {
      cat: 'Merchandise', eyebrow: 'Merchandise · Limited run',
      desc: 'Heavyweight 400gsm organic cotton, garment-dyed in our three house colours. Embroidered with 長女 (chōjo, eldest daughter) on the sleeve.',
      highlights: ['400gsm organic cotton', 'Boxy, relaxed fit', 'Embroidered sleeve'],
      details: '<ul><li>100% organic cotton, 400gsm</li><li>Garment-dyed, pre-shrunk</li><li>Model is 5\'7" and wears size M</li></ul>',
      badge: ['Limited', ''], stock: 'Only 6 left in M',
      options: [
        { name: 'Colour', values: ['Burgundy', 'Forest', 'Ivory'], swatches: { Burgundy: '#5A1828', Forest: '#173B35', Ivory: '#EFE6D6' } },
        { name: 'Size', values: ['XS', 'S', 'M', 'L', 'XL'], start: 'M' }
      ],
      variant: function (s) { return s.Colour + ' / ' + s.Size; },
      gallery: function () { return [{ src: img('1620799140408-edc6dcb6d633') }, { src: img('1717603545758-88cc454db69b') }]; },
      fbt: ['ceremonial', 'scoop'], related: ['ceremonial', 'kit', 'latte', 'whisk']
    },
    whisk: { cat: 'Accessories', eyebrow: 'Accessories · Handmade', desc: 'A 100-prong bamboo chasen, handmade in Japan. The secret to a thick, silky foam.', highlights: ['100 fine prongs', 'Handmade in Japan', 'Silky foam in 60 seconds'], details: '<p>Soak in warm water for a minute before use. Rinse, shake dry and store on a whisk holder.</p>', stock: 'Low stock: 9 left', gallery: function () { return [{ src: img(FLATLAY) }]; }, fbt: ['holder', 'ceremonial'], related: ['holder', 'scoop', 'kit', 'ceremonial'] },
    bowl: { cat: 'Accessories', eyebrow: 'Accessories · Mino, Japan', desc: 'A handmade chawan with a wide base for easy whisking. Each one is slightly different.', highlights: ['Handmade in Mino, Japan', 'Wide base for whisking', 'Each glaze is unique'], details: '<p>Hand wash only. Next batch arrives in March.</p>', soldout: true, stock: 'Sold out · next batch arrives in March', gallery: function () { return [{ src: img(FLATLAY) }]; }, fbt: ['whisk', 'holder'], related: ['whisk', 'holder', 'scoop', 'kit'] },
    holder: { cat: 'Accessories', eyebrow: 'Accessories · Ceramic', desc: 'A ceramic whisk holder (kusenaoshi) that keeps your whisk\'s shape and doubles its life.', highlights: ['Keeps the whisk in shape', 'Helps it dry properly', 'Glazed ceramic'], details: '<p>Place your damp whisk on the holder after rinsing.</p>', gallery: function () { return [{ svg: 'holder' }, { src: img(FLATLAY) }]; }, fbt: ['whisk', 'scoop'], related: ['whisk', 'scoop', 'kit', 'ceremonial'] },
    scoop: { cat: 'Accessories', eyebrow: 'Accessories · Bamboo', desc: 'A traditional bamboo chashaku. One scoop is about 1g, so a bowl is 3–4 scoops.', highlights: ['1 scoop ≈ 1g', 'Natural bamboo', 'Handmade'], details: '<p>Wipe clean with a dry cloth. Do not soak.</p>', gallery: function () { return [{ svg: 'scoop' }, { src: img(FLATLAY) }]; }, fbt: ['whisk', 'holder'], related: ['whisk', 'holder', 'kit', 'ceremonial'] }
  };

  var params = new URLSearchParams(window.location.search);
  var id = PRODUCTS[params.get('p')] ? params.get('p') : 'ceremonial';
  var D = PRODUCTS[id];
  var base = EDM.P[id];
  var state = { qty: 1, plan: 'once', sel: {}, img: 0 };
  (D.options || []).forEach(function (o) { state.sel[o.name] = o.start || o.values[0]; });

  function money(n) { return '$' + (n % 1 ? n.toFixed(2) : n); }
  function variantStr(withPlan) {
    var v = D.variant ? D.variant(state.sel) : '';
    if (withPlan && state.plan === 'sub' && D.subscribe) v += ' / Subscribe';
    return v;
  }
  function price() { return EDM.priceOf(id, variantStr(true)); }
  function basePrice() { return EDM.priceOf(id, variantStr(false)); }
  function compare() { return EDM.compareOf(id, variantStr(true)); }
  function varLabel() { return (D.options || []).map(function (o) { return state.sel[o.name]; }).join(' · '); }

  /* ---------- Static text ---------- */
  document.title = base.name + ' · Eldest Daughter Matcha';
  $('[data-p-title]').textContent = base.name;
  $('[data-crumb-name]').textContent = base.name;
  $('[data-crumb-cat]').textContent = D.cat;
  $('[data-p-eyebrow]').textContent = D.eyebrow;
  $('[data-p-rating]').textContent = base.rating.toFixed(1);
  $('[data-p-reviews]').textContent = '(' + base.reviews + ' reviews)';
  $('[data-rv-score]').textContent = base.rating.toFixed(1);
  $('[data-rv-count]').textContent = 'Based on ' + base.reviews + ' reviews';
  $('[data-p-desc]').textContent = D.desc;
  $('[data-p-details]').innerHTML = D.details;
  $('[data-p-highlights]').innerHTML = (D.highlights || []).map(function (h) { return '<li>' + h + '</li>'; }).join('');
  $('[data-satc-name]').textContent = base.name;
  if (!D.subscribe) $('[data-p-plans]').hidden = true;
  if (!D.flavour) $('[data-p-profile]').hidden = true;
  $('[data-badges]').innerHTML = D.badge ? '<span class="badge ' + (D.badge[1] ? 'badge--' + D.badge[1] : '') + '">' + D.badge[0] + '</span>' : '';
  if (D.soldout) {
    $('[data-main-cta]').hidden = true;
    $('[data-p-notify]').hidden = false;
    $('[data-p-notify]').setAttribute('data-notify-open', base.name);
    $('[data-satc-add]').textContent = 'Notify me';
    $('[data-satc-add]').setAttribute('data-notify-open', base.name);
  }

  /* SEO: Product structured data */
  var ld = $('[data-ld]');
  if (ld) ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Product', name: base.name, description: D.desc, brand: { '@type': 'Brand', name: 'Eldest Daughter Matcha' }, offers: { '@type': 'Offer', priceCurrency: 'USD', price: basePrice(), availability: D.soldout ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock' } });

  /* ---------- Options ---------- */
  var optWrap = $('[data-p-options]');
  function renderOptions() {
    optWrap.innerHTML = (D.options || []).map(function (o) {
      var isCult = o.name === 'Cultivar';
      var isSwatch = !!o.swatches;
      return '<div class="opt-group"><p class="opt-group__label">' + o.name + ': <b>' + state.sel[o.name] + '</b>' +
        (o.name === 'Size' && id === 'crewneck' ? ' <a href="#" class="opt__guide" data-toast="Size guide opens in a drawer on the live product page.">Size guide</a>' : '') + '</p>' +
        '<div class="opt-group__vals' + (isCult ? ' opt-group__vals--cards' : '') + (isSwatch ? ' opt-group__vals--swatch' : '') + '" role="radiogroup" aria-label="' + o.name + '">' +
        o.values.map(function (v) {
          var on = state.sel[o.name] === v;
          var attrs = ' role="radio" aria-checked="' + on + '" data-opt="' + o.name + '" data-val="' + v + '"';
          if (isSwatch) return '<button class="pdp-swatch' + (on ? ' is-on' : '') + '"' + attrs + ' style="--c:' + o.swatches[v] + '" aria-label="' + v + '"></button>';
          if (isCult) {
            var c = CULT[v];
            return '<button class="opt-card' + (on ? ' is-on' : '') + '"' + attrs + '><span class="opt-card__dot" style="background:' + c.swatch + '"></span><b>' + v + '</b><small>' + c.note + '</small></button>';
          }
          var note = o.notes && o.notes[v] ? '<small>' + o.notes[v] + '</small>' : '';
          return '<button class="opt-pill' + (on ? ' is-on' : '') + (note ? ' opt-pill--note' : '') + '"' + attrs + '><b>' + v + '</b>' + note + '</button>';
        }).join('') + '</div></div>';
    }).join('');
  }
  optWrap.addEventListener('click', function (e) {
    var t = e.target.closest('[data-toast]');
    if (t) { e.preventDefault(); EDM.toast(t.getAttribute('data-toast')); return; }
    var b = e.target.closest('[data-opt]');
    if (!b) return;
    state.sel[b.getAttribute('data-opt')] = b.getAttribute('data-val');
    if (b.getAttribute('data-opt') === 'Cultivar') state.img = 0;
    update();
  });

  /* ---------- Gallery ---------- */
  var track = $('[data-gallery-track]'), thumbs = $('[data-gallery-thumbs]'), dots = $('[data-gallery-dots]');
  function mediaHTML(m) {
    if (m.tin) return '<div class="gal-tin">' + EDM.tin(m.tin) + '</div>';
    if (m.svg) return '<div class="gal-tin">' + EDM.thumb(id) + '</div>';
    return '<img src="' + m.src + '" alt="' + base.name + '" loading="lazy">';
  }
  var gal = [];
  function renderGallery() {
    gal = D.gallery(state.sel);
    track.innerHTML = gal.map(function (m, i) { return '<div class="gallery__slide" data-i="' + i + '">' + mediaHTML(m) + '</div>'; }).join('');
    thumbs.innerHTML = gal.length > 1 ? gal.map(function (m, i) { return '<button class="gallery__thumb' + (i === state.img ? ' is-on' : '') + '" data-thumb="' + i + '" aria-label="Show image ' + (i + 1) + '">' + mediaHTML(m) + '</button>'; }).join('') : '';
    dots.innerHTML = gal.length > 1 ? gal.map(function (m, i) { return '<span class="' + (i === state.img ? 'is-on' : '') + '"></span>'; }).join('') : '';
    $$('.gallery__arrow').forEach(function (a) { a.hidden = gal.length < 2; });
    go(state.img, true);
  }
  function go(i, instant) {
    state.img = (i + gal.length) % gal.length;
    track.scrollTo({ left: track.clientWidth * state.img, behavior: instant ? 'auto' : 'smooth' });
    $$('[data-thumb]', thumbs).forEach(function (t, n) { t.classList.toggle('is-on', n === state.img); });
    $$('span', dots).forEach(function (t, n) { t.classList.toggle('is-on', n === state.img); });
  }
  thumbs.addEventListener('click', function (e) { var t = e.target.closest('[data-thumb]'); if (t) go(+t.getAttribute('data-thumb')); });
  $('[data-gal-prev]').addEventListener('click', function () { go(state.img - 1); });
  $('[data-gal-next]').addEventListener('click', function () { go(state.img + 1); });
  var scrollT;
  track.addEventListener('scroll', function () {
    clearTimeout(scrollT);
    scrollT = setTimeout(function () {
      var i = Math.round(track.scrollLeft / track.clientWidth);
      if (i !== state.img) { state.img = i; $$('[data-thumb]', thumbs).forEach(function (t, n) { t.classList.toggle('is-on', n === i); }); $$('span', dots).forEach(function (t, n) { t.classList.toggle('is-on', n === i); }); }
    }, 80);
  }, { passive: true });
  window.addEventListener('resize', function () { go(state.img, true); });

  /* ---------- Plans + qty ---------- */
  $$('input[name="plan"]').forEach(function (r) {
    r.addEventListener('change', function () {
      state.plan = r.value;
      $$('.plan').forEach(function (l) { l.classList.toggle('is-on', l.contains(r) ? r.checked : !r.checked); });
      update();
    });
  });
  $('[data-qty]').addEventListener('click', function (e) {
    var b = e.target.closest('[data-qty-step]'); if (!b) return;
    state.qty = Math.max(1, Math.min(10, state.qty + +b.getAttribute('data-qty-step')));
    $('[data-qty-val]').textContent = state.qty;
    update();
  });

  /* ---------- Update everything that depends on the variant ---------- */
  function update() {
    renderOptions();
    var p = price(), cmp = compare(), once = basePrice();
    $('[data-p-price]').textContent = money(p);
    var was = $('[data-p-compare]'), save = $('[data-p-save]');
    was.hidden = !cmp; save.hidden = !cmp;
    if (cmp) { was.textContent = money(cmp); save.textContent = 'Save ' + Math.round((1 - p / cmp) * 100) + '%'; }
    $('[data-p-add-price]').textContent = money(Math.round(p * state.qty * 100) / 100);
    $('[data-p-unit]').textContent = D.unit ? D.unit(state.sel, p) : '';
    if (D.subscribe) {
      $('[data-plan-once]').textContent = money(once);
      $('[data-plan-sub]').innerHTML = '<s>' + money(once) + '</s> ' + money(Math.round(once * 0.9 * 100) / 100);
    }
    var stock = $('[data-p-stock]');
    stock.textContent = D.stock || 'In stock, ships in 24h';
    stock.classList.toggle('is-low', !!D.stock);
    // Shipping bar for this item
    var total = p * state.qty, left = Math.max(0, FREE_SHIP - total);
    $('[data-p-ship-msg]').innerHTML = left > 0 ? 'Add <b>' + money(Math.round(left * 100) / 100) + '</b> more for free US shipping' : 'This order gets <b>free US shipping</b>';
    $('[data-p-ship-bar]').style.width = Math.min(100, total / FREE_SHIP * 100) + '%';
    // Flavour
    if (D.flavour) {
      var c = CULT[state.sel.Cultivar];
      $('[data-prof-notes]').textContent = c.notes;
      $('[data-prof-region]').textContent = c.region;
      $('[data-prof-region2]').textContent = c.region;
      $('[data-prof-best]').textContent = c.best;
      $('[data-prof-bars]').innerHTML = ['Umami', 'Sweetness', 'Vegetal'].map(function (n, i) { return '<div><dt>' + n + '</dt><dd><span style="--v:' + c.bars[i] + '%"></span></dd></div>'; }).join('');
    }
    // Sticky bar
    var extra = D.soldout ? 'Sold out' : (D.subscribe ? (state.plan === 'sub' ? 'Subscribe & save 10%' : 'One-time') : 'Ships in 24h');
    $('[data-satc-var]').textContent = (varLabel() ? varLabel() + ' · ' : '') + extra;
    $('[data-satc-price]').textContent = money(p);
    $('[data-satc-thumb]').innerHTML = EDM.thumb(id, variantStr(false));
    renderGallery();
  }

  /* ---------- Add to cart ---------- */
  function add(btn) {
    for (var i = 0; i < state.qty; i++) EDM.addToCart(id, variantStr(true), i === 0 ? btn : null);
  }
  $('[data-p-add]').addEventListener('click', function () { add(this); });
  $('[data-satc-add]').addEventListener('click', function () { if (!D.soldout) add(this); });

  /* ---------- Sticky add to cart: shows once the main button scrolls away ---------- */
  var satc = $('[data-satc]'), cta = $('[data-main-cta]'), notifyBtn = $('[data-p-notify]'), footer = $('.footer');
  function satcCheck() {
    var ref = D.soldout ? notifyBtn : cta;
    var past = ref.getBoundingClientRect().bottom < 0;
    var atFoot = footer.getBoundingClientRect().top < window.innerHeight - 40;
    var on = past && !atFoot;
    satc.classList.toggle('is-on', on);
    satc.setAttribute('aria-hidden', on ? 'false' : 'true');
  }
  window.addEventListener('scroll', satcCheck, { passive: true });

  /* ---------- Ships-today countdown (cut-off 2pm local time) ---------- */
  function cutoff() {
    var now = new Date(), end = new Date(now); end.setHours(14, 0, 0, 0);
    var el = $('[data-p-cutoff]');
    if (now.getDay() === 0 || now.getDay() === 6) { el.innerHTML = 'Order now and it ships <b>Monday</b>'; return; }
    if (now > end) { el.innerHTML = 'Order now and it ships <b>tomorrow morning</b>'; return; }
    var m = Math.floor((end - now) / 60000);
    el.innerHTML = 'Order within <b>' + Math.floor(m / 60) + 'h ' + (m % 60) + 'm</b> and it ships today';
  }
  cutoff(); setInterval(cutoff, 30000);

  /* ---------- Product accordion (smooth, one open at a time) ---------- */
  var accs = $$('[data-acc] details');
  function accSet(d, open) {
    var body = $('.acc__a', d);
    d.classList.toggle('is-open', open);
    if (open) { d.open = true; body.style.height = '0px'; requestAnimationFrame(function () { body.style.height = body.scrollHeight + 'px'; }); }
    else { body.style.height = body.scrollHeight + 'px'; requestAnimationFrame(function () { body.style.height = '0px'; }); }
    clearTimeout(d._t);
    d._t = setTimeout(function () { if (open) body.style.height = 'auto'; else d.open = false; }, 420);
  }
  accs.forEach(function (d) {
    if (d.open) d.classList.add('is-open'); else $('.acc__a', d).style.height = '0px';
    $('summary', d).addEventListener('click', function (e) {
      e.preventDefault();
      var willOpen = !d.classList.contains('is-open');
      accs.forEach(function (o) { if (o !== d && o.classList.contains('is-open')) accSet(o, false); });
      accSet(d, willOpen);
    });
  });

  /* ---------- Frequently bought together ---------- */
  var fbtIds = [id].concat(D.fbt || []);
  var fbtOn = fbtIds.map(function () { return true; });
  function fbtVar(pid) { return pid === id ? variantStr(false) : ({ ceremonial: 'Okumidori / 30g', latte: '30g', crewneck: 'Burgundy / M', kit: 'Okumidori' }[pid] || ''); }
  function renderFbt() {
    $('[data-fbt]').innerHTML = fbtIds.map(function (pid, i) {
      var p = EDM.P[pid];
      return (i ? '<span class="fbt__plus">+</span>' : '') +
        '<label class="fbt__item' + (fbtOn[i] ? ' is-on' : '') + '">' +
        '<input type="checkbox" data-fbt-i="' + i + '"' + (fbtOn[i] ? ' checked' : '') + (i === 0 ? ' disabled' : '') + '>' +
        '<span class="fbt__img">' + EDM.thumb(pid, fbtVar(pid)) + '</span>' +
        '<span class="fbt__name">' + (i === 0 ? 'This item: ' : '') + p.name + '</span>' +
        '<span class="fbt__price">' + money(EDM.priceOf(pid, fbtVar(pid))) + '</span></label>';
    }).join('');
    var sum = 0, n = 0;
    fbtIds.forEach(function (pid, i) { if (fbtOn[i]) { sum += EDM.priceOf(pid, fbtVar(pid)); n++; } });
    var all = n === fbtIds.length;
    $('[data-fbt-total]').textContent = money(Math.round(sum * (all ? 0.9 : 1) * 100) / 100);
    $('[data-fbt-was]').textContent = all ? money(sum) : '';
  }
  $('[data-fbt]').addEventListener('change', function (e) {
    var c = e.target.closest('[data-fbt-i]'); if (!c) return;
    fbtOn[+c.getAttribute('data-fbt-i')] = c.checked; renderFbt();
  });
  $('[data-fbt-add]').addEventListener('click', function () {
    var btn = this;
    fbtIds.forEach(function (pid, i) { if (fbtOn[i] && !(EDM.P[pid].soldout)) EDM.addToCart(pid, fbtVar(pid), i === 0 ? btn : null); });
  });
  if (D.soldout) $('[data-fbt-wrap]').hidden = true;

  /* ---------- You may also like ---------- */
  $('[data-related]').innerHTML = (D.related || []).map(function (pid) {
    var p = EDM.P[pid], v = fbtVar(pid);
    return '<article class="card"><a class="card__media" href="?p=' + pid + '">' + EDM.thumb(pid, v) + '</a>' +
      '<div class="card__top"><h3 class="card__name"><a href="?p=' + pid + '">' + p.name + '</a></h3><span class="card__price">' + money(EDM.priceOf(pid, v)) + '</span></div>' +
      '<div class="card__rating"><span class="stars">★★★★★</span> ' + p.rating.toFixed(1) + ' (' + p.reviews + ')</div>' +
      (p.soldout ? '<button class="btn btn--ghost btn--block" data-notify-open="' + p.name + '">Notify me</button>' : '<button class="btn btn--burgundy btn--block" data-add="' + pid + '" data-variant="' + v + '">Add to cart</button>') +
      '</article>';
  }).join('');

  update();
  renderFbt();
  satcCheck();
})();
