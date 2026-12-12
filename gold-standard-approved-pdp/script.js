/* Gold Standard — homepage concept engine
   Product data = snapshot of the live Shopify catalogue (goldstandardapproved.com/products.json).
   Variant IDs are real, so "Checkout" hands the cart to the client's own Shopify checkout. */
(function () {
  'use strict';

  var STORE = 'https://goldstandardapproved.com';
  var CDN = 'https://cdn.shopify.com/s/files/1/0582/2709/7787/';
  var FREE_SHIP = 20;
  var CART_KEY = 'gs_cart_' + (document.body.getAttribute('data-version') || 'v');

  function img(path, w) { return CDN + path + '?width=' + (w || 700); }

  /* ---------- Catalogue ---------- */
  var P = {
    vault: {
      name: 'Vault Sneaker Cleaner Kit', handle: 'premium-vault-sneaker-cleaner-kit',
      blurb: 'Protector, cleaner, hog hair brush, towel & 6 wipes. The complete system.',
      badge: 'Best value', imgs: ['products/main_a2771819-2364-4c78-bdc4-80f3e75d3ea2.jpg', 'products/DSC0743.jpg'],
      opts: [], v: [{ id: 40757716058299, o: [], p: 29.99, c: 40, a: 1 }]
    },
    kit3: {
      name: 'Premium Shoe Cleaner Kit', handle: 'premium-shoe-cleaner-kit-brush-microfiber-towel-and-solution',
      blurb: 'Hog hair brush, natural solution & microfiber towel.', reviews: 186,
      badge: 'Most reviewed', imgs: ['files/GS_1.jpg', 'files/gold_standard_3.jpg'],
      opts: [], v: [{ id: 46427987640507, o: [], p: 18, c: 20, a: 1 }]
    },
    protector: {
      name: 'Sneaker Protector Spray', handle: 'premium-sneaker-protector-spray',
      blurb: 'Water & stain barrier for every material in your rotation.',
      badge: 'Rain-ready', imgs: ['files/1_10.jpg', 'files/before-after-repel.jpg'],
      opts: ['Size'], v: [
        { id: 48146059526331, o: ['5 oz'], p: 16, c: 0, a: 1, img: 'files/1_10.jpg' },
        { id: 48146059559099, o: ['2-Pack'], p: 29.99, c: 32, a: 1, img: 'files/Artboard_2_copy_3.jpg' },
        { id: 68038682280123, o: ['+ Cleaner'], p: 29.99, c: 34, a: 1, img: 'files/Gold_Standard_shoe_care_bundle.png' }
      ]
    },
    deo: {
      name: 'Natural Shoe Deodorizer 6 oz', handle: 'gold-standard-natural-shoe-deodorizer-spray-6-oz-citrus-burst',
      blurb: 'Tea tree & essential oils kill odor at the source. 900+ sprays.',
      imgs: ['files/01.jpg', 'files/02.jpg'],
      opts: ['Scent'], v: [
        { id: 46210016477371, o: ['Citrus Burst'], p: 18, c: 20, a: 1, img: 'files/01.jpg', h: 'gold-standard-natural-shoe-deodorizer-spray-6-oz-citrus-burst' },
        { id: 44693988704443, o: ['Peppermint'], p: 18, c: 0, a: 1, img: 'files/Artboard4.jpg', h: 'gold-standard-natural-shoe-deodorizer-spray-6-oz-fresh-peppermint' }
      ]
    },
    wipes30: {
      name: 'Shoe Cleaning Wipes, 30-Pack', handle: 'premium-shoe-cleaning-wipes-30-pack',
      blurb: 'Individually sealed, dual-textured. Clean in under a minute.',
      badge: 'On the go', imgs: ['files/1.jpg', 'files/6.3_1.jpg'],
      opts: [], v: [{ id: 46210006220987, o: [], p: 24.95, c: 0, a: 1 }]
    },
    brush2: {
      name: 'Double Sided Cleaning Brush', handle: 'premium-double-sided-shoe-cleaning-brush',
      blurb: 'Medium side for uppers, stiff side for soles.',
      imgs: ['products/DSC0855.jpg', 'products/DSC0877.jpg'],
      opts: [], v: [{ id: 40757722775739, o: [], p: 12, c: 0, a: 1 }]
    },
    kit2: {
      name: 'Shoe Cleaner Kit: Brush + Solution', handle: 'premium-shoe-cleaner-kit-brush-and-solution',
      blurb: 'The two essentials. Hog hair brush & natural solution.',
      imgs: ['files/image_9.png', 'files/Brush-2nd.jpg'],
      opts: [], v: [{ id: 40757726347451, o: [], p: 18, c: 20, a: 1 }]
    },
    storage: {
      name: 'Sneaker Storage Case 2-Pack', handle: 'premium-sneaker-storage-shoe-display-case-2-pack',
      blurb: 'Stackable, drop-front, clear display. Fits up to US 13.',
      imgs: ['products/DSC1901.jpg', 'products/DSC1975.jpg'],
      opts: ['Color'], v: [
        { id: 41639599112379, o: ['Black'], p: 40, c: 0, a: 0, img: 'products/DSC1901.jpg' },
        { id: 41639599145147, o: ['Clear'], p: 40, c: 0, a: 0, img: 'products/DSC1832.jpg' }
      ]
    },
    hat: {
      name: 'OG Dad Hat', handle: 'og-dad-hat',
      blurb: 'Embroidered logo, unstructured fit, adjustable strap.',
      imgs: ['products/IMG_4908.jpg', 'products/IMG_0837.jpg'],
      opts: ['Color'], v: [
        { id: 40757724840123, o: ['White'], p: 20, c: 24, a: 1, img: 'products/IMG_4908.jpg' },
        { id: 40757724872891, o: ['Black'], p: 20, c: 24, a: 1, img: 'products/IMG_4917.jpg' }
      ]
    },
    solution8: {
      name: 'Shoe Cleaning Solution 8 oz', handle: 'premium-8oz-shoe-cleaning-solution',
      blurb: 'Our original best-selling formula, bigger bottle.',
      imgs: ['products/3-1.jpg', 'products/IMG_3851.jpg'],
      opts: [], v: [{ id: 40757717205179, o: [], p: 16, c: 18, a: 0 }]
    },
    softbrush: {
      name: 'Soft Bristle Hog Hair Brush', handle: 'premium-soft-bristle-shoe-cleaning-brush',
      blurb: 'For suede, nubuck & knit. Genuine hog hair.',
      imgs: ['products/main12.jpg', 'products/GoldStandard_29of37.jpg'],
      opts: [], v: [{ id: 40757718089915, o: [], p: 8, c: 0, a: 0 }]
    },
    wipes24: {
      name: 'Shoe Cleaning Wipes, 24-Pack', handle: 'premium-shoe-cleaning-wipes',
      blurb: 'Dual-textured wipes, individually packaged.',
      imgs: ['products/1.3.jpg', 'products/7.jpg'],
      opts: [], v: [{ id: 40757725757627, o: [], p: 18, c: 20, a: 0 }]
    },
    boxcotton: {
      name: 'Stretch Cotton Boxer Briefs 4-Pack', handle: 'premium-stretch-cotton-boxer-briefs-4-pack',
      blurb: 'Soft stretch blend that holds its shape.',
      imgs: ['products/Black_4pack.jpg', 'products/CottonModel_2of3.jpg'], opts: ['Color', 'Size'], v: []
    },
    boxperf: {
      name: 'Performance Boxer Briefs 4-Pack', handle: 'premium-performance-boxer-briefs-4-pack',
      blurb: '4-way stretch, moisture-wicking, flyless.',
      imgs: ['products/Black_4pack_47868da6-b16e-4400-99a2-c60c89a4cf4d.jpg', 'products/PerformanceModel_1of4.jpg'], opts: ['Color', 'Size'], v: []
    }
  };
  // Boxer variants (real IDs, availability from the live store)
  (function () {
    var sizes = ['S', 'M', 'L', 'XL', 'XXL'];
    var cotton = [['Black', 'products/Black_4pack.jpg', [42357884813499, 42357884846267, 42357884879035, 42357884911803, 42357884944571], [1, 0, 0, 0, 0]],
      ['Dark Grey', 'products/Gray_4pack.jpg', [42357884977339, 42357885010107, 42357885042875, 42357885075643, 42357885108411], [1, 0, 0, 0, 0]],
      ['Multi Navy', 'products/Black_gray_Navy_Burgundy_4pack.jpg', [42357885141179, 42357885173947, 42357885206715, 42357885239483, 42357885272251], [0, 0, 0, 0, 0]],
      ['Multi White', 'products/Black_gray_white_4pack.jpg', [42357885305019, 42357885337787, 42357885370555, 42357885403323, 42357885468859], [1, 0, 0, 0, 0]]];
    var perf = [['Black', 'products/Black_4pack_47868da6-b16e-4400-99a2-c60c89a4cf4d.jpg', [42357885731003, 42357885763771, 42357885796539, 42357885829307, 42357885862075]],
      ['Charcoal', 'products/Gray_4pack_4791e02e-6d77-4b44-80dd-5be94cd4b11a.jpg', [42357885894843, 42357885927611, 42357885960379, 42357885993147, 42357886025915]],
      ['Multi Royal', 'products/Black_gray_burgundy_royel_4pack.jpg', [42357886058683, 42357886091451, 42357886124219, 42357886156987, 42357886189755]],
      ['Multi Red', 'products/Black_charocal-gray_red_4pack.jpg', [42357886222523, 42357886288059, 42357886320827, 42357886353595, 42357886386363]]];
    cotton.forEach(function (c) { sizes.forEach(function (s, i) { P.boxcotton.v.push({ id: c[2][i], o: [c[0], s], p: 28, c: 0, a: c[3][i], img: c[1] }); }); });
    perf.forEach(function (c) { sizes.forEach(function (s, i) { P.boxperf.v.push({ id: c[2][i], o: [c[0], s], p: 28, c: 0, a: 0, img: c[1] }); }); });
  })();
  Object.keys(P).forEach(function (k) { P[k].key = k; });

  var SETS = {
    best: ['vault', 'kit3', 'protector', 'deo', 'wipes30', 'brush2', 'hat', 'storage'],
    clean: ['vault', 'kit3', 'kit2', 'wipes30', 'brush2', 'solution8', 'softbrush', 'wipes24'],
    protect: ['protector', 'vault'],
    refresh: ['deo', 'wipes30'],
    store: ['storage'],
    merch: ['hat', 'boxcotton', 'boxperf']
  };
  var UPSELL = {
    vault: ['deo', 'brush2', 'hat'], kit3: ['protector', 'deo', 'wipes30'], kit2: ['protector', 'deo', 'wipes30'],
    protector: ['kit3', 'deo', 'wipes30'], deo: ['wipes30', 'kit3', 'protector'], wipes30: ['deo', 'protector', 'kit3'],
    brush2: ['kit3', 'protector', 'deo'], hat: ['kit3', 'vault', 'deo'], boxcotton: ['hat', 'kit3', 'deo'], _: ['vault', 'kit3', 'protector', 'deo']
  };
  var NEEDS = {
    newpair: { t: 'Fresh out the box', d: 'Protect them before the first wear. Spray, let dry, step out with confidence.', k: ['protector', 'vault'] },
    stains: { t: 'Dirty, scuffed or stained', d: 'A natural, pH-balanced solution and a real hog hair brush lift dirt without bleaching colours.', k: ['kit3', 'vault'] },
    rain: { t: 'Rain, snow & spills', d: 'Our protector bonds to fibres to create a barrier against water, dirt and stains.', k: ['protector', 'vault'] },
    odor: { t: 'Odor after the gym', d: 'Tea tree and essential oils eliminate odor at the source, not just cover it.', k: ['deo', 'wipes30'] },
    onthego: { t: 'Quick clean on the go', d: '30 individually sealed wipes. No water, no brush, clean in under a minute.', k: ['wipes30', 'kit3'] },
    store: { t: 'Storing the collection', d: 'Stackable drop-front cases keep grails dust-free and on display.', k: ['storage', 'vault'] }
  };

  /* ---------- helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function money(n) { return '$' + (Math.round(n * 100) / 100).toFixed(2); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function avail(p) { return p.v.some(function (v) { return v.a; }); }
  function firstAvail(p) { return p.v.filter(function (v) { return v.a; })[0] || p.v[0]; }
  function findVariant(id) {
    for (var k in P) { for (var i = 0; i < P[k].v.length; i++) { if (P[k].v[i].id === id) return { p: P[k], v: P[k].v[i] }; } }
    return null;
  }
  function optValues(p, i) { var out = []; p.v.forEach(function (v) { if (out.indexOf(v.o[i]) < 0) out.push(v.o[i]); }); return out; }
  function vLabel(v) { return v.o.join(' / '); }
  function pct(v) { return v.c > v.p ? Math.round((1 - v.p / v.c) * 100) : 0; }
  function url(p, v) { return STORE + '/products/' + ((v && v.h) || p.handle); }

  /* ---------- product card ---------- */
  function card(key, opts) {
    var p = P[key]; opts = opts || {};
    var v = firstAvail(p), ok = avail(p), save = pct(v);
    var badge = !ok ? '<span class="pc-badge pc-badge--muted">Sold out</span>' : (save >= 10 ? '<span class="pc-badge">Save ' + save + '%</span>' : (p.badge ? '<span class="pc-badge pc-badge--alt">' + p.badge + '</span>' : ''));
    var options = '';
    p.opts.forEach(function (name, i) {
      var vals = optValues(p, i);
      options += '<div class="pc-opt" data-opt="' + i + '"><span class="pc-opt__label">' + name + '</span><div class="pc-pills">' +
        vals.map(function (val) {
          var any = p.v.some(function (x) { return x.o[i] === val && x.a; });
          return '<button type="button" class="pc-pill' + (val === v.o[i] ? ' is-on' : '') + (any ? '' : ' is-out') + '" data-val="' + esc(val) + '" aria-pressed="' + (val === v.o[i]) + '">' + esc(val) + '</button>';
        }).join('') + '</div></div>';
    });
    var rev = p.reviews ? '<div class="pc-rev">' + p.reviews + ' customer reviews</div>' : '';
    return '<article class="pc' + (ok ? '' : ' is-soldout') + '" data-key="' + key + '" data-vid="' + v.id + '">' +
      '<a class="pc-media" href="' + url(p, v) + '" target="_blank" rel="noopener" aria-label="' + esc(p.name) + '">' + badge +
      '<img class="pc-img" src="' + img(v.img || p.imgs[0], 600) + '" srcset="' + img(v.img || p.imgs[0], 400) + ' 400w, ' + img(v.img || p.imgs[0], 800) + ' 800w" sizes="(max-width:700px) 50vw, 25vw" alt="Gold Standard ' + esc(p.name) + '" loading="lazy" width="600" height="600">' +
      '<img class="pc-img pc-img--hover" src="' + img(p.imgs[1], 600) + '" alt="" loading="lazy" width="600" height="600" aria-hidden="true"></a>' +
      '<div class="pc-body">' + rev +
      '<h3 class="pc-title"><a href="' + url(p, v) + '" target="_blank" rel="noopener">' + esc(p.name) + '</a></h3>' +
      (opts.blurb === false ? '' : '<p class="pc-blurb">' + esc(p.blurb) + '</p>') +
      options +
      '<div class="pc-foot"><div class="pc-price"><strong data-price>' + money(v.p) + '</strong>' + (v.c > v.p ? ' <s data-compare>' + money(v.c) + '</s>' : ' <s data-compare hidden></s>') + '</div>' +
      '<button type="button" class="pc-add" data-card-add' + (v.a ? '' : ' disabled') + '>' + (v.a ? 'Add to cart' : 'Sold out') + '</button></div>' +
      '</div></article>';
  }

  function syncCard(el) {
    var p = P[el.getAttribute('data-key')];
    var chosen = $$('.pc-opt', el).map(function (o) { var on = $('.pc-pill.is-on', o); return on ? on.getAttribute('data-val') : null; });
    var v = p.v.filter(function (x) { return x.o.every(function (val, i) { return val === chosen[i]; }); })[0];
    if (!v) { // pick closest available match on first option
      v = p.v.filter(function (x) { return x.o[0] === chosen[0] && x.a; })[0] || p.v.filter(function (x) { return x.o[0] === chosen[0]; })[0] || p.v[0];
      $$('.pc-opt', el).forEach(function (o, i) { $$('.pc-pill', o).forEach(function (b) { var on = b.getAttribute('data-val') === v.o[i]; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); }); });
    }
    // second-option availability depends on first
    if (p.opts.length > 1) {
      $$('.pc-opt', el)[1] && $$('.pc-pill', $$('.pc-opt', el)[1]).forEach(function (b) {
        var ok = p.v.some(function (x) { return x.o[0] === v.o[0] && x.o[1] === b.getAttribute('data-val') && x.a; });
        b.classList.toggle('is-out', !ok);
      });
    }
    el.setAttribute('data-vid', v.id);
    $('[data-price]', el).textContent = money(v.p);
    var cmp = $('[data-compare]', el);
    if (v.c > v.p) { cmp.textContent = money(v.c); cmp.hidden = false; } else { cmp.hidden = true; }
    if (v.img) { var im = $('.pc-img', el); im.src = img(v.img, 600); im.removeAttribute('srcset'); }
    var btn = $('[data-card-add]', el);
    btn.disabled = !v.a; btn.textContent = v.a ? 'Add to cart' : 'Sold out';
    $$('a', el).forEach(function (a) { if (a.href.indexOf('/products/') > -1) a.href = url(p, v); });
  }

  function renderGrid(grid, set) {
    var keys = SETS[set] || SETS.best;
    grid.innerHTML = keys.map(function (k) { return card(k); }).join('');
    grid.setAttribute('data-set', set);
  }

  /* ---------- cart ---------- */
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { cart = []; }
  cart = cart.filter(function (l) { return findVariant(l.id); });
  function save() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} }
  function subtotal() { return cart.reduce(function (s, l) { return s + findVariant(l.id).v.p * l.q; }, 0); }
  function savings() { return cart.reduce(function (s, l) { var v = findVariant(l.id).v; return s + (v.c > v.p ? (v.c - v.p) * l.q : 0); }, 0); }
  function count() { return cart.reduce(function (s, l) { return s + l.q; }, 0); }

  function add(id, q) {
    var hit = cart.filter(function (l) { return l.id === id; })[0];
    if (hit) hit.q += q || 1; else cart.push({ id: id, q: q || 1 });
    save(); renderCart(); openCart();
  }
  function setQty(id, q) {
    cart = cart.map(function (l) { if (l.id === id) l.q = q; return l; }).filter(function (l) { return l.q > 0; });
    save(); renderCart();
  }

  function buildDrawer() {
    var d = document.createElement('div');
    d.innerHTML =
      '<div class="cd-scrim" data-close-cart hidden></div>' +
      '<aside class="cd" id="cart" role="dialog" aria-modal="true" aria-labelledby="cd-title" aria-hidden="true" tabindex="-1">' +
      '<header class="cd-head"><h2 id="cd-title">Your cart <span data-cd-count></span></h2><button type="button" class="cd-x" data-close-cart aria-label="Close cart">&times;</button></header>' +
      '<div class="cd-ship" data-cd-ship></div>' +
      '<div class="cd-scroll"><ul class="cd-lines" data-cd-lines></ul>' +
      '<div class="cd-empty" data-cd-empty><p>Your cart is empty.</p><p class="cd-empty__sub">Most sneakerheads start with the kit that does it all.</p></div>' +
      '<section class="cd-ups" data-cd-ups-wrap><h3>Complete your routine</h3><div class="cd-ups__row" data-cd-ups></div></section></div>' +
      '<footer class="cd-foot"><div class="cd-row"><span>Subtotal</span><strong data-cd-sub></strong></div>' +
      '<div class="cd-row cd-row--save" data-cd-save-row><span>You save</span><span data-cd-save></span></div>' +
      '<a class="cd-checkout" data-cd-checkout href="#">Secure checkout</a>' +
      '<ul class="cd-trust"><li>Free shipping over $20</li><li>30-day returns, free label</li><li>Shop Pay & cards</li></ul></footer></aside>';
    while (d.firstChild) document.body.appendChild(d.firstChild);
  }

  function renderCart() {
    var lines = $('[data-cd-lines]'), sub = subtotal(), n = count();
    $$('[data-cart-count]').forEach(function (el) { el.textContent = n; el.classList.toggle('is-zero', n === 0); });
    $('[data-cd-count]').textContent = n ? '(' + n + ')' : '';
    lines.innerHTML = cart.map(function (l) {
      var f = findVariant(l.id), p = f.p, v = f.v;
      return '<li class="cd-line"><img src="' + img(v.img || p.imgs[0], 200) + '" alt="" width="80" height="80">' +
        '<div class="cd-line__info"><a href="' + url(p, v) + '" target="_blank" rel="noopener">' + esc(p.name) + '</a>' +
        (v.o.length ? '<span class="cd-line__var">' + esc(vLabel(v)) + '</span>' : '') +
        '<div class="cd-qty"><button type="button" data-qty="' + l.id + '" data-d="-1" aria-label="Decrease quantity">−</button><span aria-live="polite">' + l.q + '</span><button type="button" data-qty="' + l.id + '" data-d="1" aria-label="Increase quantity">+</button></div></div>' +
        '<div class="cd-line__price"><strong>' + money(v.p * l.q) + '</strong>' + (v.c > v.p ? '<s>' + money(v.c * l.q) + '</s>' : '') +
        '<button type="button" class="cd-rm" data-rm="' + l.id + '">Remove</button></div></li>';
    }).join('');
    $('[data-cd-empty]').hidden = n > 0;
    // free shipping bar
    var left = FREE_SHIP - sub, pctDone = Math.min(100, sub / FREE_SHIP * 100);
    $('[data-cd-ship]').innerHTML = (n === 0 ? '<p>Free U.S. shipping on orders over <strong>$20</strong></p>' :
      left > 0 ? '<p>You\'re <strong>' + money(left) + '</strong> away from <strong>free shipping</strong></p>' : '<p><strong>You\'ve unlocked free shipping</strong></p>') +
      '<div class="cd-bar"><span style="width:' + pctDone + '%"></span></div>';
    // upsells
    var inCart = cart.map(function (l) { return findVariant(l.id).p.key; });
    var pool = [];
    (cart.length ? inCart : ['_']).forEach(function (k) { (UPSELL[k] || UPSELL._).forEach(function (u) { if (pool.indexOf(u) < 0) pool.push(u); }); });
    UPSELL._.forEach(function (u) { if (pool.indexOf(u) < 0) pool.push(u); });
    pool = pool.filter(function (k) { return inCart.indexOf(k) < 0 && avail(P[k]); });
    // when under threshold, float the item that best closes the gap
    if (left > 0 && n) pool.sort(function (a, b) { return (firstAvail(P[a]).p >= left ? 0 : 1) - (firstAvail(P[b]).p >= left ? 0 : 1); });
    pool = pool.slice(0, 3);
    $('[data-cd-ups-wrap]').hidden = !pool.length;
    $('[data-cd-ups]').innerHTML = pool.map(function (k) {
      var p = P[k], v = firstAvail(p);
      return '<div class="cd-up"><img src="' + img(v.img || p.imgs[0], 240) + '" alt="" width="120" height="120" loading="lazy">' +
        '<div class="cd-up__info"><span class="cd-up__name">' + esc(p.name) + '</span><span class="cd-up__price">' + money(v.p) + (v.c > v.p ? ' <s>' + money(v.c) + '</s>' : '') + '</span></div>' +
        '<button type="button" class="cd-up__add" data-add-id="' + v.id + '" aria-label="Add ' + esc(p.name) + '">+ Add</button></div>';
    }).join('');
    $('[data-cd-sub]').textContent = money(sub);
    var sv = savings();
    $('[data-cd-save-row]').hidden = sv <= 0;
    $('[data-cd-save]').textContent = '−' + money(sv);
    var co = $('[data-cd-checkout]');
    co.href = n ? STORE + '/cart/' + cart.map(function (l) { return l.id + ':' + l.q; }).join(',') : '#';
    co.classList.toggle('is-disabled', !n);
    co.textContent = n ? 'Secure checkout · ' + money(sub) : 'Secure checkout';
  }

  var lastFocus = null;
  function openCart() {
    var c = $('#cart'); lastFocus = document.activeElement;
    $('.cd-scrim').hidden = false;
    requestAnimationFrame(function () { document.documentElement.classList.add('cart-open'); c.setAttribute('aria-hidden', 'false'); c.focus(); });
  }
  function closeCart() {
    document.documentElement.classList.remove('cart-open');
    $('#cart').setAttribute('aria-hidden', 'true');
    setTimeout(function () { $('.cd-scrim').hidden = true; }, 350);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------- page modules ---------- */
  function initTabs() {
    $$('[data-tabs]').forEach(function (wrap) {
      var grid = $(wrap.getAttribute('data-tabs'));
      if (!grid) return;
      renderGrid(grid, grid.getAttribute('data-set') || 'best');
      $$('[data-tab]', wrap).forEach(function (t) {
        t.addEventListener('click', function () {
          $$('[data-tab]', wrap).forEach(function (x) { x.classList.toggle('is-on', x === t); x.setAttribute('aria-selected', x === t); });
          renderGrid(grid, t.getAttribute('data-tab'));
        });
      });
    });
    $$('[data-grid]').forEach(function (g) { if (!g.innerHTML.trim()) renderGrid(g, g.getAttribute('data-set') || 'best'); });
    $$('[data-cards]').forEach(function (g) { g.innerHTML = g.getAttribute('data-cards').split(',').map(function (k) { return card(k.trim()); }).join(''); });
  }

  function initFinder() {
    $$('[data-finder]').forEach(function (wrap) {
      var out = $('[data-finder-result]', wrap);
      function show(need) {
        var n = NEEDS[need]; if (!n) return;
        $$('[data-need]', wrap).forEach(function (b) { var on = b.getAttribute('data-need') === need; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
        out.innerHTML = '<div class="fx-copy"><h3>' + n.t + '</h3><p>' + n.d + '</p></div><div class="fx-cards">' + n.k.map(function (k) { return card(k, { blurb: false }); }).join('') + '</div>';
      }
      $$('[data-need]', wrap).forEach(function (b) { b.addEventListener('click', function () { show(b.getAttribute('data-need')); }); });
      show($$('[data-need]', wrap)[0].getAttribute('data-need'));
    });
  }

  function initBundle() {
    $$('[data-bundle]').forEach(function (wrap) {
      function upd() {
        var items = $$('input[type=checkbox]', wrap).filter(function (c) { return c.checked; });
        var tot = 0, was = 0;
        items.forEach(function (c) { var v = firstAvail(P[c.value]); tot += v.p; was += Math.max(v.c, v.p); });
        $('[data-bundle-total]', wrap).textContent = money(tot);
        var w = $('[data-bundle-was]', wrap); w.textContent = was > tot ? money(was) : '';
        var b = $('[data-bundle-add]', wrap); b.disabled = !items.length;
        b.textContent = items.length ? 'Add ' + items.length + ' to cart · ' + money(tot) : 'Select an item';
        $$('.bb-item', wrap).forEach(function (it) { it.classList.toggle('is-on', $('input', it).checked); });
      }
      $$('input[type=checkbox]', wrap).forEach(function (c) { c.addEventListener('change', upd); });
      $('[data-bundle-add]', wrap).addEventListener('click', function () {
        $$('input[type=checkbox]', wrap).filter(function (c) { return c.checked; }).forEach(function (c) {
          var v = firstAvail(P[c.value]); var hit = cart.filter(function (l) { return l.id === v.id; })[0];
          if (hit) hit.q++; else cart.push({ id: v.id, q: 1 });
        });
        save(); renderCart(); openCart();
      });
      upd();
    });
  }

  function initSticky() {
    var bar = $('[data-sticky]'), hero = $('[data-hero]');
    if (!bar || !hero || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (e) { bar.classList.toggle('is-show', !e[0].isIntersecting); }, { rootMargin: '0px 0px -40% 0px' }).observe(hero);
  }

  function initAnnounce() {
    $$('[data-rotate]').forEach(function (el) {
      var items = $$('span', el), i = 0;
      if (items.length < 2) return;
      items[0].classList.add('is-on');
      setInterval(function () { items[i].classList.remove('is-on'); i = (i + 1) % items.length; items[i].classList.add('is-on'); }, 3800);
    });
  }

  function initHeader() {
    var h = $('[data-header]'); if (!h) return;
    var on = function () { h.classList.toggle('is-scrolled', window.scrollY > 10); };
    on(); window.addEventListener('scroll', on, { passive: true });
    var t = $('[data-menu-toggle]'), m = $('[data-menu]');
    if (t && m) t.addEventListener('click', function () { var o = m.classList.toggle('is-open'); t.setAttribute('aria-expanded', o); document.documentElement.classList.toggle('menu-open', o); });
    $$('[data-menu] a').forEach(function (a) { a.addEventListener('click', function () { m.classList.remove('is-open'); document.documentElement.classList.remove('menu-open'); t && t.setAttribute('aria-expanded', 'false'); }); });
  }

  function initForms() {
    $$('[data-signup]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var m = $('[data-signup-msg]', f.parentNode) || $('[data-signup-msg]', f);
        f.classList.add('is-done');
        if (m) { m.hidden = false; m.textContent = 'You\'re on the list. Watch your inbox for drops and restocks.'; }
      });
    });
  }

  function initReveal() {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    $$('[data-reveal]').forEach(function (el) { el.classList.add('rv'); io.observe(el); });
  }

  function initCarousel() {
    $$('[data-carousel]').forEach(function (c) {
      var track = $('[data-track]', c), prev = $('[data-prev]', c), next = $('[data-next]', c);
      if (!track) return;
      function step(d) { track.scrollBy({ left: d * (track.firstElementChild.getBoundingClientRect().width + 20), behavior: 'smooth' }); }
      prev && prev.addEventListener('click', function () { step(-1); });
      next && next.addEventListener('click', function () { step(1); });
    });
  }

  function initQuoteSlider() {
    $$('[data-qslider]').forEach(function (w) {
      var slides = $$('.qs-slide', w), i = 0, timer, dots = $('[data-qs-dots]', w), cnt = $('[data-qs-count]', w);
      if (!slides.length) return;
      if (dots) dots.innerHTML = slides.map(function (_, k) { return '<button type="button" aria-label="Show quote ' + (k + 1) + '"></button>'; }).join('');
      function pad(n) { return (n < 10 ? '0' : '') + n; }
      function go(n) {
        i = (n + slides.length) % slides.length;
        slides.forEach(function (s, k) { s.classList.toggle('is-on', k === i); s.setAttribute('aria-hidden', k !== i); });
        if (dots) $$('button', dots).forEach(function (d, k) { d.classList.toggle('is-on', k === i); });
        if (cnt) cnt.textContent = pad(i + 1) + ' / ' + pad(slides.length);
      }
      function auto() { clearInterval(timer); timer = setInterval(function () { go(i + 1); }, 6500); }
      var p = $('[data-qs-prev]', w), n = $('[data-qs-next]', w);
      p && p.addEventListener('click', function () { go(i - 1); auto(); });
      n && n.addEventListener('click', function () { go(i + 1); auto(); });
      if (dots) $$('button', dots).forEach(function (d, k) { d.addEventListener('click', function () { go(k); auto(); }); });
      w.addEventListener('mouseenter', function () { clearInterval(timer); });
      w.addEventListener('mouseleave', auto);
      go(0); auto();
    });
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.nodeType === 1 ? e.target : e.target.parentNode;
    var el;
    if ((el = t.closest('.pc-pill'))) {
      var o = el.closest('.pc-opt');
      $$('.pc-pill', o).forEach(function (b) { b.classList.toggle('is-on', b === el); b.setAttribute('aria-pressed', b === el); });
      syncCard(el.closest('.pc')); return;
    }
    if ((el = t.closest('[data-card-add]'))) {
      var c = el.closest('.pc'); add(+c.getAttribute('data-vid'), 1);
      el.classList.add('is-added'); setTimeout(function () { el.classList.remove('is-added'); }, 900); return;
    }
    if ((el = t.closest('[data-add]'))) { e.preventDefault(); add(firstAvail(P[el.getAttribute('data-add')]).id, 1); return; }
    if ((el = t.closest('[data-add-id]'))) { add(+el.getAttribute('data-add-id'), 1); return; }
    if ((el = t.closest('[data-qty]'))) {
      var id = +el.getAttribute('data-qty'), line = cart.filter(function (l) { return l.id === id; })[0];
      if (line) setQty(id, line.q + +el.getAttribute('data-d')); return;
    }
    if ((el = t.closest('[data-rm]'))) { setQty(+el.getAttribute('data-rm'), 0); return; }
    if ((el = t.closest('[data-open-cart]'))) { e.preventDefault(); openCart(); return; }
    if ((el = t.closest('[data-close-cart]'))) { closeCart(); return; }
    if ((el = t.closest('[data-cd-checkout]')) && !cart.length) { e.preventDefault(); return; }
    if ((el = t.closest('[data-goto-tab]'))) {
      var tab = $('[data-tab="' + el.getAttribute('data-goto-tab') + '"]');
      if (tab) { e.preventDefault(); tab.click(); var sec = tab.closest('section'); sec && sec.scrollIntoView({ behavior: 'smooth' }); }
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.documentElement.classList.contains('cart-open')) closeCart();
    if (e.key === 'Tab' && document.documentElement.classList.contains('cart-open')) {
      var f = $$('#cart a[href], #cart button:not([disabled]), #cart input');
      f = f.filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* exposed for the product page module */
  window.SHOP = { add: add, P: P, money: money, open: openCart, count: count, subtotal: subtotal };
  buildDrawer();
  initTabs(); initFinder(); initBundle(); initSticky(); initAnnounce(); initHeader(); initForms(); initCarousel(); initQuoteSlider(); initReveal();
  renderCart();
  var yr = $('[data-year]'); if (yr) yr.textContent = new Date().getFullYear();
})();



/* ---------- Product detail page module (runs after the store engine) ----------
   Reads #pdp-data (real Shopify variant IDs) and drives: gallery + lightbox, option pickers,
   price/savings, add to cart / buy now, free-shipping nudge, sticky add-to-cart bar,
   frequently-bought-together builder, size guide and share. */
(function () {
  'use strict';
  var S = window.SHOP, node = document.getElementById('pdp-data');
  if (!S || !node) return;
  var D = JSON.parse(node.textContent);
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  var money = S.money, ADD = D.addLabel || 'Add to cart';
  var V = D.variants, nOpt = D.options.length;
  var sel = D.options.map(function (o, i) {
    if (o.require) return null;
    var first = V.filter(function (v) { return v.a; })[0] || V[0];
    return first.o[i];
  });
  var qty = 1;

  /* ---------- gallery ---------- */
  var track = $('[data-g-track]'), thumbs = $('[data-g-thumbs]'), counter = $('[data-g-count]'), current = [];
  function galleryFor() {
    if (D.galleryBy == null) return D.gallery._;
    return D.gallery[sel[D.galleryBy]] || D.gallery._ || D.gallery[Object.keys(D.gallery)[0]];
  }
  function drawGallery(force) {
    var list = galleryFor();
    if (!force && list === current) return;
    current = list;
    track.innerHTML = list.map(function (g, i) {
      return '<figure class="g-slide"><img src="' + g.src + '&width=1100" srcset="' + g.src + '&width=600 600w, ' + g.src + '&width=1100 1100w, ' + g.src + '&width=1600 1600w" sizes="(max-width: 900px) 100vw, 56vw" alt="' + g.alt + '" width="1100" height="1100"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + ' data-zoom="' + i + '"></figure>';
    }).join('');
    thumbs.innerHTML = list.map(function (g, i) {
      return '<button type="button" class="g-th' + (i ? '' : ' is-on') + '" data-g-go="' + i + '" aria-label="View image ' + (i + 1) + '"><img src="' + g.src + '&width=160" alt="" width="80" height="80" loading="lazy"></button>';
    }).join('');
    track.scrollLeft = 0; updCount(0);
  }
  function go(i) { var s = track.children[i]; if (s) track.scrollTo({ left: s.offsetLeft, behavior: 'smooth' }); }
  function idx() { return Math.round(track.scrollLeft / Math.max(1, track.clientWidth)); }
  function updCount(i) {
    if (counter) counter.textContent = (i + 1) + ' / ' + current.length;
    $$('.g-th', thumbs).forEach(function (t, k) { t.classList.toggle('is-on', k === i); if (k === i && thumbs.scrollWidth > thumbs.clientWidth + 2) t.scrollIntoView({ block: 'nearest', inline: 'nearest' }); });
  }
  var st; track.addEventListener('scroll', function () { clearTimeout(st); st = setTimeout(function () { updCount(idx()); }, 60); }, { passive: true });
  $('[data-g-prev]').addEventListener('click', function () { go(Math.max(0, idx() - 1)); });
  $('[data-g-next]').addEventListener('click', function () { go(Math.min(current.length - 1, idx() + 1)); });

  /* lightbox */
  var lb = $('[data-lb]'), lbImg = $('[data-lb-img]'), lbI = 0;
  function lbShow(i) { lbI = (i + current.length) % current.length; lbImg.src = current[lbI].src + '&width=2000'; lbImg.alt = current[lbI].alt; $('[data-lb-count]').textContent = (lbI + 1) + ' / ' + current.length; }
  function lbOpen(i) { lbShow(i); lb.hidden = false; document.documentElement.classList.add('lb-open'); $('[data-lb-close]').focus(); }
  function lbClose() { lb.hidden = true; document.documentElement.classList.remove('lb-open'); lbImg.classList.remove('is-zoom'); }
  lbImg.addEventListener('click', function (e) {
    var on = lbImg.classList.toggle('is-zoom');
    if (on) { var r = lbImg.getBoundingClientRect(); lbImg.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + '% ' + ((e.clientY - r.top) / r.height * 100) + '%'; }
  });

  /* ---------- options ---------- */
  function match(o) { return V.filter(function (v) { return o.every(function (x, i) { return x == null || v.o[i] === x; }); }); }
  function current_v() { return sel.indexOf(null) > -1 ? null : match(sel)[0] || null; }
  function drawOptions() {
    D.options.forEach(function (o, i) {
      var box = $('[data-po="' + i + '"]'); if (!box) return;
      var label = $('[data-po-val="' + i + '"]'); if (label) label.textContent = sel[i] || (o.require ? 'Select ' + o.name.toLowerCase() : '');
      $$('[data-pv]', box).forEach(function (b) {
        var val = b.getAttribute('data-pv');
        var probe = sel.slice(); probe[i] = val;
        // available if any variant with the other chosen options + this value is in stock
        var ok = match(probe).some(function (v) { return v.a; });
        var on = sel[i] === val;
        b.classList.toggle('is-on', on); b.setAttribute('aria-checked', on);
        b.classList.toggle('is-out', !ok);
        var sr = $('.sr-only', b); if (sr) sr.textContent = ok ? '' : ' (sold out)';
      });
    });
  }
  function altHint() {
    for (var i = 0; i < nOpt; i++) {
      var vals = []; V.forEach(function (v) { var p = sel.slice(); p[i] = v.o[i]; var m = match(p)[0]; if (m && m.a && vals.indexOf(v.o[i]) < 0 && v.o[i] !== sel[i]) vals.push(v.o[i]); });
      if (vals.length) return 'available in ' + vals.slice(0, 2).join(' or ');
    }
    return '';
  }
  function draw() {
    drawOptions(); drawGallery();
    var v = current_v(), any = v || match(sel)[0] || V[0];
    var price = any.p, was = any.c > any.p ? any.c : 0;
    $$('[data-p-price]').forEach(function (e) { e.textContent = money(price); });
    $$('[data-p-was]').forEach(function (e) { e.textContent = was ? money(was) : ''; e.hidden = !was; });
    $$('[data-p-save]').forEach(function (e) { e.textContent = was ? 'Save ' + Math.round((1 - price / was) * 100) + '%' : ''; e.hidden = !was; });
    var atc = $('[data-atc]'), sAtc = $('[data-s-atc]'), now = $('[data-buy-now]');
    var need = D.options.map(function (o, i) { return sel[i] == null ? o.name.toLowerCase() : null; }).filter(Boolean);
    var label;
    if (need.length) { label = 'Select ' + need.join(' & '); }
    else if (!v || !v.a) { label = 'Sold out'; }
    else { label = ADD + ' · ' + money(v.p * qty); }
    atc.querySelector('span').textContent = label;
    atc.classList.toggle('is-out', !!v && !v.a);
    if (sAtc) sAtc.textContent = need.length ? 'Select ' + need[0] : (!v || !v.a ? 'Sold out' : ADD + ' · ' + money(v.p * qty));
    now.href = v && v.a ? D.store + '/cart/' + v.id + ':' + qty : '#';
    now.classList.toggle('is-disabled', !(v && v.a));
    var stock = $('[data-stock]');
    if (stock) {
      if (need.length) { stock.innerHTML = '<i class="dot"></i>In stock: pick your ' + need.join(' & '); stock.className = 'stock'; }
      else if (v && v.a) { stock.innerHTML = '<i class="dot"></i>In stock, ready to ship'; stock.className = 'stock is-ok'; }
      else { var alt = altHint(); stock.innerHTML = '<i class="dot"></i>Sold out in this option' + (alt ? ' · ' + alt : ''); stock.className = 'stock is-out'; }
    }
    $$('[data-s-price]').forEach(function (e) { e.textContent = money(price); });
    $$('[data-s-var]').forEach(function (e) { e.textContent = sel.filter(Boolean).join(' · '); });
    var si = $('[data-s-img]'); if (si) si.src = galleryFor()[0].src + '&width=120';
    ship();
  }
  function ship() {
    var box = $('[data-ship-nudge]'); if (!box) return;
    // count the item on screen even before a size is picked, so the message matches the price shown
    var v = current_v() || match(sel)[0] || V[0];
    var total = S.subtotal() + v.p * qty, left = D.freeShip - total;
    var pc = Math.min(100, total / D.freeShip * 100);
    box.innerHTML = '<p>' + (left > 0 ? 'Add <strong>' + money(left) + '</strong> more for <strong>free U.S. shipping</strong>' : '<strong>This order ships free</strong> (U.S. orders over $' + D.freeShip + ')') + '</p><div class="nudge-bar"><span style="width:' + pc + '%"></span></div>';
  }

  /* ---------- add to cart ---------- */
  function addMain(from) {
    var v = current_v();
    if (!v) {
      var i = sel.indexOf(null), box = $('[data-po="' + i + '"]');
      if (from === 'sticky') { $('[data-buybox]').scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      box.classList.remove('is-shake'); void box.offsetWidth; box.classList.add('is-shake');
      var hint = $('[data-po-hint="' + i + '"]'); if (hint) hint.hidden = false;
      return;
    }
    if (!v.a) { if (from === 'sticky') $('[data-buybox]').scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    S.add(v.id, qty);
    var b = $('[data-atc]'); b.classList.add('is-added'); setTimeout(function () { b.classList.remove('is-added'); }, 1200);
    setTimeout(draw, 50);
  }

  /* ---------- frequently bought together ---------- */
  function fbt() {
    var w = $('[data-fbt]'); if (!w) return;
    var items = $$('[data-fbt-item]', w), tot = 0, was = 0, n = 0;
    items.forEach(function (it) {
      var on = $('input[type=checkbox]', it).checked, s = $('select', it);
      var id = it.getAttribute('data-main') ? (current_v() || match(sel)[0] || V[0]).id : +(s ? s.value : it.getAttribute('data-id'));
      var p = +(s ? s.selectedOptions[0].getAttribute('data-p') : it.getAttribute('data-p'));
      var c = +(s ? s.selectedOptions[0].getAttribute('data-c') : it.getAttribute('data-c')) || 0;
      if (it.getAttribute('data-main')) { var mv = current_v() || match(sel)[0] || V[0]; p = mv.p; c = mv.c; }
      it.classList.toggle('is-off', !on);
      if (on) { tot += p; was += Math.max(c, p); n++; }
    });
    $('[data-fbt-total]', w).textContent = money(tot);
    var ws = $('[data-fbt-was]', w); ws.textContent = was > tot ? money(was) : ''; ws.hidden = !(was > tot);
    $('[data-fbt-add]', w).textContent = n > 1 ? 'Add all ' + n + ' to cart' : n ? 'Add to cart' : 'Select an item';
    $('[data-fbt-add]', w).disabled = !n;
  }
  function fbtAdd() {
    var w = $('[data-fbt]'), its = $$('[data-fbt-item]', w).filter(function (it) { return $('input[type=checkbox]', it).checked; });
    // the main item needs its options first: send the shopper back to the picker before adding anything
    if (its.some(function (it) { return it.getAttribute('data-main'); }) && !(current_v() && current_v().a)) { addMain('sticky'); return; }
    its.forEach(function (it) {
      if (it.getAttribute('data-main')) { S.add(current_v().id, 1); return; }
      var s = $('select', it); S.add(+(s ? s.value : it.getAttribute('data-id')), 1);
    });
    setTimeout(draw, 50);
  }

  /* ---------- sticky bar ---------- */
  function sticky() {
    var bar = $('[data-sbar]'), anchor = $('[data-atc]'); if (!bar || !('IntersectionObserver' in window)) return;
    var foot = document.querySelector('footer');
    var seen = false, footIn = false;
    function upd() { bar.classList.toggle('is-on', seen && !footIn); }
    new IntersectionObserver(function (e) { seen = !e[0].isIntersecting && e[0].boundingClientRect.top < 0; upd(); }).observe(anchor);
    if (foot) new IntersectionObserver(function (e) { footIn = e[0].isIntersecting; upd(); }).observe(foot);
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.nodeType === 1 ? e.target : e.target.parentNode, el;
    if ((el = t.closest('[data-pv]'))) {
      var i = +el.closest('[data-po]').getAttribute('data-po'); sel[i] = el.getAttribute('data-pv');
      var h = $('[data-po-hint="' + i + '"]'); if (h) h.hidden = true;
      draw(); fbt(); return;
    }
    if ((el = t.closest('[data-g-go]'))) { go(+el.getAttribute('data-g-go')); return; }
    if ((el = t.closest('[data-zoom]'))) { lbOpen(+el.getAttribute('data-zoom')); return; }
    if ((el = t.closest('[data-lb-prev]'))) { lbShow(lbI - 1); return; }
    if ((el = t.closest('[data-lb-next]'))) { lbShow(lbI + 1); return; }
    if ((el = t.closest('[data-lb-close]')) || t === lb) { lbClose(); return; }
    if ((el = t.closest('[data-q]'))) { qty = Math.max(1, Math.min(10, qty + +el.getAttribute('data-q'))); $('[data-q-val]').textContent = qty; draw(); return; }
    if ((el = t.closest('[data-atc]'))) { addMain('main'); return; }
    if ((el = t.closest('[data-s-atc]'))) { addMain('sticky'); return; }
    if ((el = t.closest('[data-buy-now]')) && el.classList.contains('is-disabled')) { e.preventDefault(); addMain('main'); return; }
    if ((el = t.closest('[data-fbt-add]'))) { fbtAdd(); return; }
    if ((el = t.closest('[data-open-sg]'))) { e.preventDefault(); var dlg = $('[data-sg]'); if (dlg && dlg.showModal) dlg.showModal(); return; }
    if ((el = t.closest('[data-close-sg]'))) { $('[data-sg]').close(); return; }
    if ((el = t.closest('[data-share]'))) {
      var data = { title: document.title, url: location.href };
      if (navigator.share) navigator.share(data).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () { el.querySelector('span').textContent = 'Link copied'; setTimeout(function () { el.querySelector('span').textContent = 'Share'; }, 1800); });
      return;
    }
    if ((el = t.closest('[data-jump]'))) { e.preventDefault(); var d = $(el.getAttribute('data-jump')); if (d) { if (d.tagName === 'DETAILS') d.open = true; d.scrollIntoView({ behavior: 'smooth', block: 'start' }); } return; }
    // cart interactions change the subtotal -> refresh the nudge
    if (t.closest('#cart') || t.closest('[data-add-id]') || t.closest('[data-card-add]') || t.closest('[data-size-add]')) setTimeout(ship, 60);
  });
  document.addEventListener('change', function (e) { if (e.target.closest('[data-fbt]')) fbt(); });
  document.addEventListener('keydown', function (e) {
    if (lb && !lb.hidden) { if (e.key === 'Escape') lbClose(); if (e.key === 'ArrowLeft') lbShow(lbI - 1); if (e.key === 'ArrowRight') lbShow(lbI + 1); }
  });

  drawGallery(true); draw(); fbt(); sticky();
})();
