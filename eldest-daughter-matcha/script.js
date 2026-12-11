/* Eldest Daughter Matcha — homepage concept */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var money = function (n) { return '$' + n.toFixed(2); };
  var IMG = 'https://images.unsplash.com/photo-';
  var FLATLAY = IMG + '1582793988951-9aed5509eb97?w=900&q=70&auto=format&fit=crop';
  var SWEAT = IMG + '1620799140408-edc6dcb6d633?w=700&q=70&auto=format&fit=crop';
  var FREE_SHIP = 75;

  /* ---------- Branded tin (SVG packaging concept) ---------- */
  var tinN = 0;
  function tin(o) {
    var id = 'tg' + (++tinN);
    return '<svg class="tin" viewBox="0 0 120 172" role="img" aria-label="' + o.name + ' tin">' +
      '<defs><linearGradient id="' + id + '" x1="0" x2="1">' +
      '<stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".22" stop-color="#fff" stop-opacity=".18"/>' +
      '<stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient></defs>' +
      '<rect x="14" y="30" width="92" height="138" rx="6" fill="' + o.body + '"/>' +
      '<rect x="14" y="62" width="92" height="74" fill="' + o.label + '"/>' +
      '<text x="60" y="76" text-anchor="middle" font-family="Archivo,Arial" font-weight="700" font-size="5.6" letter-spacing="1.6" fill="' + o.ink + '">ELDEST DAUGHTER</text>' +
      '<text x="60" y="101" text-anchor="middle" font-family="Instrument Serif,Georgia,serif" font-size="' + (o.name.length > 9 ? 15 : 18) + '" fill="' + o.ink + '" font-style="italic">' + o.name + '</text>' +
      '<line x1="40" x2="80" y1="109" y2="109" stroke="' + o.ink + '" stroke-width=".5" opacity=".6"/>' +
      '<text x="60" y="119" text-anchor="middle" font-family="Archivo,Arial" font-size="5" letter-spacing="1.2" fill="' + o.ink + '">' + o.sub + '</text>' +
      '<text x="60" y="129" text-anchor="middle" font-family="Archivo,Arial" font-size="4.4" letter-spacing="1" fill="' + o.ink + '" opacity=".7">' + o.no + '</text>' +
      '<text x="60" y="154" text-anchor="middle" font-family="Instrument Serif,Georgia,serif" font-size="13" fill="' + o.label + '" opacity=".85">長女</text>' +
      '<rect x="10" y="8" width="100" height="26" rx="5" fill="' + o.lid + '"/>' +
      '<rect x="10" y="30" width="100" height="4" fill="#000" opacity=".18"/>' +
      '<rect x="14" y="30" width="92" height="138" rx="6" fill="url(#' + id + ')"/>' +
      '<rect x="10" y="8" width="100" height="26" rx="5" fill="url(#' + id + ')"/>' +
      '</svg>';
  }
  var TINS = {
    okumidori: { name: 'Okumidori', sub: 'CEREMONIAL · UJI', no: 'NO. 01 · FIRST HARVEST', body: '#5A1828', lid: '#3D0F1B', label: '#F4EDE1', ink: '#3D0F1B' },
    saemidori: { name: 'Saemidori', sub: 'CEREMONIAL · KAGOSHIMA', no: 'NO. 02 · FIRST HARVEST', body: '#173B35', lid: '#0E2723', label: '#F4EDE1', ink: '#0E2723' },
    asahi: { name: 'Asahi', sub: 'CEREMONIAL · UJI', no: 'NO. 03 · RESERVE', body: '#EFE6D6', lid: '#5A1828', label: '#5A1828', ink: '#F4EDE1' },
    latte: { name: 'Daily Latte', sub: 'LATTE GRADE · UJI', no: 'NO. 04 · BLEND', body: '#93AE5B', lid: '#173B35', label: '#F4EDE1', ink: '#173B35' }
  };
  function tinFor(key) { return tin(TINS[key]); }

  var scoopTpl = '<svg viewBox="0 0 120 120" class="illus" aria-hidden="true"><defs><linearGradient id="bamUID" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D9B27C"/><stop offset="1" stop-color="#A47A47"/></linearGradient></defs><ellipse cx="60" cy="98" rx="42" ry="4" fill="#000" opacity=".08"/><path d="M14 90 C 44 82, 74 62, 96 34 L 101 37 C 80 67, 48 88, 16 95 Z" fill="url(#bamUID)"/><path d="M96 34 C 100 26, 108 22, 112 26 C 114 30, 108 36, 101 37 Z" fill="#C79A60"/><path d="M58 70 l5 -3" stroke="#7a5630" stroke-width="2.2" stroke-linecap="round"/><path d="M99 33 c3 -3 7 -5 10 -4" stroke="#7a5630" stroke-width=".8" fill="none" opacity=".6"/><circle cx="104" cy="30" r="2.2" fill="#7FA34A"/></svg>';
  var holderTpl = '<svg viewBox="0 0 120 120" class="illus" aria-hidden="true"><defs><radialGradient id="glzUID" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="#EFE6D6"/><stop offset="1" stop-color="#CFC2AC"/></radialGradient></defs><ellipse cx="60" cy="104" rx="30" ry="4" fill="#000" opacity=".1"/><path d="M40 102 h40 c0 -8 -5 -12 -9 -16 c11 -10 15 -27 9 -42 c-4 -11 -11 -18 -20 -18 s-16 7 -20 18 c-6 15 -2 32 9 42 c-4 4 -9 8 -9 16z" fill="url(#glzUID)"/><path d="M40 102 h40 c0 -5 -2 -8 -4 -10 h-32 c-2 2 -4 5 -4 10z" fill="#5A1828" opacity=".9"/><path d="M48 40 c2 -6 6 -10 10 -11" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".8"/></svg>';

  var uid = 0;
  function scoopSVG() { uid++; return scoopTpl.replace(/UID/g, uid); }
  function holderSVG() { uid++; return holderTpl.replace(/UID/g, uid); }

  /* ---------- Catalogue ---------- */
  var CULTIVARS = [
    { key: 'okumidori', label: 'Okumidori', price: { '30g': 38, '100g': 98 }, note: 'Creamy · umami' },
    { key: 'saemidori', label: 'Saemidori', price: { '30g': 42, '100g': 108 }, note: 'Sweet · vivid' },
    { key: 'asahi', label: 'Asahi', price: { '30g': 48, '100g': 124 }, note: 'Rare · nutty' }
  ];
  var P = {
    ceremonial: { name: 'Ceremonial Matcha', cat: 'matcha', type: 'cultivar', rating: 4.9, reviews: 812, badge: ['Bestseller', 'dark'] },
    latte: { name: 'Daily Latte Grade', cat: 'matcha', price: { '30g': 26, '100g': 64 }, rating: 4.8, reviews: 304, badge: ['New harvest', ''], media: function () { return tinFor('latte'); }, thumb: function () { return tinFor('latte'); }, note: 'Bold enough for oat milk' },
    kit: { name: 'The Ritual Kit', cat: 'tools', price: 118, compare: 142, rating: 5.0, reviews: 168, badge: ['Save $24', 'burgundy'], media: function () { return '<img src="' + FLATLAY + '" alt="The Ritual Kit" loading="lazy">'; }, thumb: function () { return '<img src="' + FLATLAY + '" alt="">'; }, note: 'Matcha, whisk, bowl, holder, scoop' },
    crewneck: { name: 'The Eldest Crewneck', cat: 'merch', price: 78, rating: 4.9, reviews: 96, badge: ['Limited', ''], media: function () { return '<div class="tintbox" style="--tint:#5A1828"><img src="' + SWEAT + '" alt="Eldest Crewneck sweatshirt" loading="lazy"></div>'; }, thumb: function (v) { var c = /Forest/.test(v || '') ? '#173B35' : /Ivory/.test(v || '') ? '#EFE6D6' : '#5A1828'; return '<div class="tintbox" style="--tint:' + c + '"><img src="' + SWEAT + '" alt=""></div>'; }, note: '400gsm · 3 colours · XS–XL' },
    whisk: { name: 'Bamboo Whisk', cat: 'tools', price: 28, rating: 4.9, reviews: 410, media: function () { return '<div class="ph" style="background-image:url(' + FLATLAY + ');background-size:290%;background-position:72% 96%"></div>'; }, thumb: function () { return '<div class="ph" style="background-image:url(' + FLATLAY + ');background-size:290%;background-position:72% 96%"></div>'; }, note: '100-prong chasen · handmade' },
    bowl: { name: 'Matcha Bowl', cat: 'tools', price: 46, rating: 4.9, reviews: 221, soldout: true, badge: ['Sold out', 'dark'], media: function () { return '<div class="ph" style="background-image:url(' + FLATLAY + ');background-size:420%;background-position:92% 0%"></div>'; }, thumb: function () { return '<div class="ph" style="background-image:url(' + FLATLAY + ');background-size:420%;background-position:92% 0%"></div>'; }, note: 'Handmade chawan · Mino, Japan' },
    holder: { name: 'Whisk Holder', cat: 'tools', price: 18, rating: 4.8, reviews: 133, media: holderSVG, thumb: holderSVG, note: 'Keeps your whisk\'s shape' },
    scoop: { name: 'Bamboo Scoop', cat: 'tools', price: 12, rating: 4.8, reviews: 98, media: scoopSVG, thumb: scoopSVG, note: 'Chashaku · 1 scoop = 1g' }
  };

  function priceOf(id, variant) {
    var p = P[id];
    if (p.type === 'cultivar') {
      var parts = (variant || 'Okumidori / 30g').split(' / ');
      var c = CULTIVARS.filter(function (x) { return x.label === parts[0]; })[0] || CULTIVARS[0];
      var base = c.price[parts[1] || '30g'];
      return /Subscribe/.test(variant) ? Math.round(base * 0.9 * 100) / 100 : base;
    }
    if (typeof p.price === 'object') return p.price[(variant || '30g').split(' / ')[0]] || p.price['30g'];
    return p.price;
  }
  function compareOf(id, variant) {
    var p = P[id];
    if (p.compare) return p.compare;
    if (p.type === 'cultivar' && /Subscribe/.test(variant)) {
      var parts = variant.split(' / ');
      var c = CULTIVARS.filter(function (x) { return x.label === parts[0]; })[0];
      return c.price[parts[1]];
    }
    return 0;
  }
  function thumbOf(id, variant) {
    if (P[id].type === 'cultivar') {
      var c = CULTIVARS.filter(function (x) { return x.label === (variant || '').split(' / ')[0]; })[0] || CULTIVARS[0];
      return tinFor(c.key);
    }
    if (id === 'kit') return '<img src="' + FLATLAY + '" alt="">';
    return P[id].thumb(variant);
  }
  function stars(r) { return '<span class="stars">★★★★★</span> ' + r.toFixed(1); }

  /* ---------- Product grid ---------- */
  var grid = $('[data-product-grid]');
  var ORDER = ['ceremonial', 'latte', 'kit', 'crewneck', 'whisk', 'bowl', 'holder', 'scoop'];
  function cardHTML(id) {
    var p = P[id];
    var badge = p.badge ? '<div class="card__badges"><span class="badge ' + (p.badge[1] ? 'badge--' + p.badge[1] : '') + '">' + p.badge[0] + '</span></div>' : '';
    if (p.type === 'cultivar') {
      return '<article class="card" data-cat="' + p.cat + '" data-card="ceremonial">' +
        '<div class="card__media" data-media>' + badge + tinFor('okumidori') +
        '<div class="card__quick"><button class="btn btn--burgundy" data-card-add>Add to cart · <span data-card-price>$38</span></button></div></div>' +
        '<div class="card__top"><h3 class="card__name">' + p.name + '</h3><span class="card__price" data-card-price-top>$38</span></div>' +
        '<p class="card__meta" data-card-note>Okumidori · Creamy · umami</p>' +
        '<div class="card__chips" role="radiogroup" aria-label="Cultivar">' +
        CULTIVARS.map(function (c, i) { return '<button class="chip' + (i ? '' : ' is-on') + '" data-cultivar="' + c.label + '">' + c.label + '</button>'; }).join('') + '</div>' +
        '<div class="card__chips" role="radiogroup" aria-label="Size"><button class="chip is-on" data-size="30g">30g</button><button class="chip" data-size="100g">100g · best value</button></div>' +
        '<label class="card__sub"><input type="checkbox" data-sub> Subscribe &amp; save 10% · skip anytime</label>' +
        '<div class="card__rating">' + stars(p.rating) + ' (' + p.reviews + ')</div>' +
        '</article>';
    }
    var sizes = typeof p.price === 'object' ? '<div class="card__chips" role="radiogroup" aria-label="Size"><button class="chip is-on" data-size="30g">30g</button><button class="chip" data-size="100g">100g</button></div>' : '';
    var priceTxt = (p.compare ? '<s>' + money(p.compare).replace('.00', '') + '</s>' : '') + '$' + priceOf(id);
    var btn = p.soldout
      ? '<button class="btn btn--ivory" data-notify-open="' + p.name + '">Notify me when back</button>'
      : (id === 'crewneck' ? '<a class="btn btn--burgundy" href="#merch">Choose colour &amp; size</a>' : '<button class="btn btn--burgundy" data-card-add>Add to cart · <span data-card-price>$' + priceOf(id) + '</span></button>');
    var mediaCls = id === 'crewneck' ? ' card__media--burgundy' : '';
    var stock = id === 'whisk' ? '<p class="card__stock">Low stock: 9 left</p>' : (p.soldout ? '<p class="card__stock">Next batch arrives in March</p>' : '');
    return '<article class="card' + (p.soldout ? ' card--soldout' : '') + '" data-cat="' + p.cat + '" data-card="' + id + '">' +
      '<div class="card__media' + mediaCls + '">' + badge + p.media() + '<div class="card__quick">' + btn + '</div></div>' +
      '<div class="card__top"><h3 class="card__name">' + p.name + '</h3><span class="card__price" data-card-price-top>' + priceTxt + '</span></div>' +
      '<p class="card__meta">' + p.note + '</p>' + sizes +
      '<div class="card__rating">' + stars(p.rating) + ' (' + p.reviews + ')</div>' + stock +
      '</article>';
  }
  if (grid) {
    grid.innerHTML = ORDER.map(cardHTML).join('');
    $$('[data-card]', grid).forEach(function (card) {
      var id = card.getAttribute('data-card');
      var state = { cultivar: 'Okumidori', size: '30g', sub: false };
      function variant() {
        if (id === 'ceremonial') return state.cultivar + ' / ' + state.size + (state.sub ? ' / Subscribe' : '');
        if (typeof P[id].price === 'object') return state.size;
        return '';
      }
      function refresh() {
        var price = priceOf(id, variant());
        var txt = '$' + (price % 1 ? price.toFixed(2) : price);
        $$('[data-card-price]', card).forEach(function (el) { el.textContent = txt; });
        var top = $('[data-card-price-top]', card);
        if (top && !P[id].compare) top.innerHTML = (state.sub ? '<s>$' + priceOf(id, state.cultivar + ' / ' + state.size) + '</s>' : '') + txt;
        if (id === 'ceremonial') {
          var c = CULTIVARS.filter(function (x) { return x.label === state.cultivar; })[0];
          var media = $('[data-media]', card);
          var old = $('svg.tin', media);
          var wrap = document.createElement('div'); wrap.innerHTML = tinFor(c.key);
          media.replaceChild(wrap.firstChild, old);
          $('[data-card-note]', card).textContent = c.label + ' · ' + c.note;
        }
      }
      card.addEventListener('click', function (e) {
        var t = e.target.closest('button, input');
        if (!t) return;
        if (t.hasAttribute('data-cultivar')) { state.cultivar = t.getAttribute('data-cultivar'); setOn(t); refresh(); }
        else if (t.hasAttribute('data-size')) { state.size = t.getAttribute('data-size'); setOn(t); refresh(); }
        else if (t.hasAttribute('data-sub')) { state.sub = t.checked; refresh(); }
        else if (t.hasAttribute('data-card-add')) { addToCart(id, variant(), t); }
      });
    });
  }
  function setOn(btn) {
    $$('button', btn.parentNode).forEach(function (b) { b.classList.toggle('is-on', b === btn); b.setAttribute('aria-checked', b === btn); });
  }

  /* Filter tabs */
  $$('.tabs button').forEach(function (tab) {
    tab.addEventListener('click', function () {
      var f = tab.getAttribute('data-filter');
      $$('.tabs button').forEach(function (b) { b.setAttribute('aria-selected', b === tab); });
      $$('[data-card]').forEach(function (c) {
        var show = f === 'all' || c.getAttribute('data-cat') === f;
        c.classList.toggle('is-hidden', !show);
      });
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
  });
  $$('.cat').forEach(function (cat) {
    cat.addEventListener('click', function () {
      var f = cat.getAttribute('data-cat');
      var tab = $('.tabs [data-filter="' + f + '"]');
      if (tab && f !== 'merch') tab.click();
    });
  });

  /* Hero card tin + quiz tins */
  $$('[data-tin]').forEach(function (el) { el.innerHTML = tinFor(el.getAttribute('data-tin')); });

  /* ---------- Cart ---------- */
  var cartEl = $('[data-cart]');
  var overlay = $('[data-cart-overlay]');
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem('edm-cart') || '[]'); } catch (e) { cart = []; }
  cart = cart.filter(function (l) { return P[l.id]; });
  var delivery = 'ship';
  var lastFocus = null;

  function save() { try { localStorage.setItem('edm-cart', JSON.stringify(cart)); } catch (e) {} }
  function addToCart(id, variant, srcBtn) {
    variant = variant || '';
    var key = id + '|' + variant;
    var line = cart.filter(function (l) { return l.key === key; })[0];
    if (line) line.qty++;
    else cart.push({ key: key, id: id, variant: variant, qty: 1 });
    save(); renderCart();
    if (srcBtn) {
      var orig = srcBtn.innerHTML;
      srcBtn.innerHTML = 'Added ✓';
      setTimeout(function () { srcBtn.innerHTML = orig; }, 1200);
    }
    var cc = $('[data-cart-count]'); cc.classList.remove('bump'); void cc.offsetWidth; cc.classList.add('bump');
    openCart();
  }
  window.addEventListener('click', function (e) {
    var t = e.target.closest('[data-add]');
    if (!t) return;
    e.preventDefault();
    addToCart(t.getAttribute('data-add'), t.getAttribute('data-variant') || defaultVariant(t.getAttribute('data-add')), t);
  });
  function defaultVariant(id) {
    if (id === 'ceremonial') return 'Okumidori / 30g';
    if (id === 'latte') return '30g';
    if (id === 'crewneck') return 'Burgundy / M';
    return '';
  }

  var UPSELL = [
    { id: 'whisk', why: 'The secret to a silky foam' },
    { id: 'holder', why: 'Doubles the life of your whisk' },
    { id: 'scoop', why: 'Perfect 1g scoops, every time' },
    { id: 'latte', why: 'Bolder blend for iced lattes' },
    { id: 'ceremonial', why: 'Our most-loved cultivar' },
    { id: 'crewneck', why: 'Wear the club. Limited run.' }
  ];
  function renderCart() {
    var items = $('[data-cart-items]');
    var count = cart.reduce(function (a, l) { return a + l.qty; }, 0);
    var sub = cart.reduce(function (a, l) { return a + priceOf(l.id, l.variant) * l.qty; }, 0);
    var saved = cart.reduce(function (a, l) { var c = compareOf(l.id, l.variant); return a + (c ? (c - priceOf(l.id, l.variant)) * l.qty : 0); }, 0);
    $$('[data-cart-count]').forEach(function (el) { el.textContent = count; });
    $('[data-cart-count-label]').textContent = '(' + count + ')';
    $('[data-cart-empty]').style.display = cart.length ? 'none' : '';
    items.innerHTML = cart.map(function (l) {
      var p = P[l.id], price = priceOf(l.id, l.variant), cmp = compareOf(l.id, l.variant);
      var label = p.type === 'cultivar' ? 'Ceremonial · ' + l.variant.split(' / ')[0] : p.name;
      var v = p.type === 'cultivar' ? l.variant.split(' / ').slice(1).join(' · ').replace('Subscribe', 'Every 30 days, save 10%') : l.variant.replace(' / ', ' · ');
      return '<li class="ci" data-key="' + l.key + '">' +
        '<div class="ci__img">' + thumbOf(l.id, l.variant) + '</div>' +
        '<div><p class="ci__name">' + label + '</p><p class="ci__var">' + (v || p.note) + '</p>' +
        '<div class="qty"><button data-q="-1" aria-label="Decrease quantity">−</button><span>' + l.qty + '</span><button data-q="1" aria-label="Increase quantity">+</button></div></div>' +
        '<div class="ci__right"><span class="ci__price">' + (cmp ? '<s>' + money(cmp * l.qty) + '</s>' : '') + money(price * l.qty) + '</span><button class="ci__rm" data-rm>Remove</button></div>' +
        '</li>';
    }).join('');
    // Shipping progress
    var left = Math.max(0, FREE_SHIP - sub);
    var msg = $('[data-ship-msg]');
    var bar = $('[data-ship-bar]');
    var hasKit = cart.some(function (l) { return l.id === 'kit'; });
    if (delivery === 'pickup') { msg.innerHTML = '<b>Free local pickup</b> selected. Ready today in Sarasota.'; bar.style.width = '100%'; }
    else if (left === 0 || hasKit) { msg.innerHTML = 'You\'ve unlocked <b>free shipping</b>. Your order ships in 24h.'; bar.style.width = '100%'; }
    else { msg.innerHTML = 'You\'re <b>' + money(left) + '</b> away from free shipping'; bar.style.width = Math.min(100, (sub / FREE_SHIP) * 100) + '%'; }
    $('[data-subtotal]').textContent = money(sub);
    var sv = $('[data-savings]');
    sv.hidden = !saved;
    $('[data-savings-amt]').textContent = '−' + money(saved);
    // Upsells
    var inCart = cart.map(function (l) { return l.id; });
    var ups = UPSELL.filter(function (u) {
      if (inCart.indexOf(u.id) > -1) return false;
      if (hasKit && (u.id === 'whisk' || u.id === 'holder' || u.id === 'scoop' || u.id === 'ceremonial')) return false;
      return true;
    }).slice(0, 4);
    if (left > 0 && left < 30 && delivery === 'ship') {
      ups.sort(function (a, b) { return Math.abs(priceOf(a.id, defaultVariant(a.id)) - left) - Math.abs(priceOf(b.id, defaultVariant(b.id)) - left); });
    }
    $('[data-upsell-wrap]').style.display = ups.length ? '' : 'none';
    $('.cart__upsell-t', $('[data-upsell-wrap]')).textContent = cart.length ? (left > 0 && delivery === 'ship' ? 'Add ' + money(left) + ' more for free shipping' : 'Complete your set') : 'Customers also love';
    $('[data-upsell]').innerHTML = ups.map(function (u) {
      var v = defaultVariant(u.id);
      var name = u.id === 'ceremonial' ? 'Okumidori, 30g' : P[u.id].name;
      return '<div class="up"><div class="up__img">' + thumbOf(u.id, v) + '</div><span class="up__name">' + name + '</span>' +
        '<span class="up__why">' + u.why + '</span>' +
        '<div class="up__row"><span>$' + priceOf(u.id, v) + '</span><button class="up__add" data-add="' + u.id + '" data-variant="' + v + '">+ Add</button></div></div>';
    }).join('');
  }
  $('[data-cart-items]').addEventListener('click', function (e) {
    var li = e.target.closest('.ci'); if (!li) return;
    var line = cart.filter(function (l) { return l.key === li.getAttribute('data-key'); })[0]; if (!line) return;
    if (e.target.closest('[data-q]')) { line.qty += +e.target.closest('[data-q]').getAttribute('data-q'); if (line.qty < 1) cart.splice(cart.indexOf(line), 1); }
    if (e.target.closest('[data-rm]')) cart.splice(cart.indexOf(line), 1);
    save(); renderCart();
  });
  $$('input[name="delivery"]').forEach(function (r) { r.addEventListener('change', function () { delivery = r.value; renderCart(); }); });

  function openCart() {
    if (cartEl.classList.contains('is-open')) return;
    lastFocus = document.activeElement;
    overlay.hidden = false;
    requestAnimationFrame(function () { overlay.classList.add('is-on'); cartEl.classList.add('is-open'); });
    cartEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(function () { $('[data-close-cart]').focus(); }, 300);
  }
  function closeCart() {
    overlay.classList.remove('is-on'); cartEl.classList.remove('is-open');
    cartEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(function () { overlay.hidden = true; }, 400);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  $$('[data-open-cart]').forEach(function (b) { b.addEventListener('click', openCart); });
  $('[data-close-cart]').addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);
  $$('[data-checkout]').forEach(function (b) {
    b.addEventListener('click', function () {
      toast(cart.length ? 'Concept preview: this opens Shopify\'s secure checkout.' : 'Add something to your bag first.');
    });
  });
  renderCart();

  /* ---------- Toast ---------- */
  var toastEl = $('[data-toast-el]'), toastT;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2800);
  }
  $$('[data-toast]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); toast(b.getAttribute('data-toast')); }); });

  /* ---------- Merch ---------- */
  var merch = { color: 'Burgundy', size: 'M' };
  var STOCK = { XS: 14, S: 11, M: 6, L: 9, XL: 3 };
  var TINT = { Burgundy: '#5A1828', Forest: '#173B35', Ivory: '#EFE6D6' };
  $$('.swatch').forEach(function (s) {
    s.addEventListener('click', function () {
      merch.color = s.getAttribute('data-color');
      $$('.swatch').forEach(function (x) { x.classList.toggle('is-on', x === s); x.setAttribute('aria-checked', x === s); });
      $('[data-merch-color]').textContent = merch.color;
      $('[data-merch-media]').style.setProperty('--tint', TINT[merch.color]);
    });
  });
  $$('.sizes button').forEach(function (s) {
    s.addEventListener('click', function () {
      merch.size = s.textContent.trim();
      setOn(s);
      $('[data-merch-size]').textContent = merch.size;
      var n = STOCK[merch.size];
      $('[data-merch-stock]').textContent = n < 10 ? 'Only ' + n + ' left in ' + merch.size : 'In stock, ships in 24h';
    });
  });
  var mAdd = $('[data-merch-add]');
  if (mAdd) mAdd.addEventListener('click', function () { addToCart('crewneck', merch.color + ' / ' + merch.size, mAdd); });

  /* ---------- Quiz ---------- */
  var quiz = $('[data-quiz]');
  if (quiz) {
    var answers = [], step = 0, result = null;
    var bar = $('[data-quiz-bar]', quiz);
    function show(n) {
      step = n;
      $$('.quiz__step', quiz).forEach(function (s) { s.classList.toggle('is-on', +s.getAttribute('data-step') === n); });
      bar.style.width = (n >= 3 ? 100 : 10 + n * 30) + '%';
    }
    function decide() {
      var how = answers[0], lvl = answers[1], flav = answers[2];
      if (how === 'latte') return { id: 'latte', v: '30g', name: 'Daily Latte Grade', tin: 'latte', why: 'Bold, bright and made to shine through milk. Your iced oat latte is about to get a serious upgrade.' };
      if (lvl === 'new') return { id: 'kit', v: 'Okumidori', name: 'The Ritual Kit', tin: 'okumidori', why: 'Everything you need for a perfect first bowl, with our creamy Okumidori. Foolproof, and you save $24.' };
      if (flav === 'bright') return { id: 'ceremonial', v: 'Saemidori / 30g', name: 'No. 02 Saemidori', tin: 'saemidori', why: 'Vivid jade, sweet and gently floral. A bright, lively bowl for mornings that need a lift.' };
      if (flav === 'sweet' || lvl === 'pro') return { id: 'ceremonial', v: 'Asahi / 30g', name: 'No. 03 Asahi', tin: 'asahi', why: 'Our rare reserve cultivar: mellow, nutty and naturally sweet. A connoisseur\'s bowl.' };
      return { id: 'ceremonial', v: 'Okumidori / 30g', name: 'No. 01 Okumidori', tin: 'okumidori', why: 'Creamy, rich umami with zero bitterness. The bowl most of our customers fall for first.' };
    }
    quiz.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a]');
      if (b) {
        answers[step] = b.getAttribute('data-a');
        if (step < 2) show(step + 1);
        else {
          result = decide();
          $('[data-quiz-name]', quiz).textContent = result.name;
          $('[data-quiz-why]', quiz).textContent = result.why + ' $' + priceOf(result.id, result.v) + '.';
          $('[data-quiz-tin]', quiz).innerHTML = result.id === 'kit' ? '<img src="' + FLATLAY + '" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:6px">' : tinFor(result.tin);
          show(3);
        }
      }
      if (e.target.closest('[data-quiz-add]') && result) addToCart(result.id, result.v, e.target.closest('[data-quiz-add]'));
      if (e.target.closest('[data-quiz-reset]')) { answers = []; show(0); }
    });
  }

  /* ---------- Notify me ---------- */
  var notify = $('[data-notify]');
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-notify-open]');
    if (!b) return;
    $('[data-notify-name]').textContent = b.getAttribute('data-notify-open');
    $('[data-notify-form]').hidden = false; $('.modal__ok', notify).hidden = true;
    notify.hidden = false;
    setTimeout(function () { $('input', notify).focus(); }, 50);
  });
  $('[data-close-notify]').addEventListener('click', function () { notify.hidden = true; });
  notify.addEventListener('click', function (e) { if (e.target === notify) notify.hidden = true; });
  $('[data-notify-form]').addEventListener('submit', function (e) {
    e.preventDefault();
    var i = $('input', this);
    if (!/^\S+@\S+\.\S+$/.test(i.value)) { i.focus(); return; }
    this.hidden = true; $('.modal__ok', notify).hidden = false;
  });

  /* ---------- Email signup ---------- */
  var join = $('[data-join]');
  join.addEventListener('submit', function (e) {
    e.preventDefault();
    var i = $('input', join);
    if (!/^\S+@\S+\.\S+$/.test(i.value)) { i.classList.add('is-err'); i.focus(); return; }
    i.classList.remove('is-err');
    $('.join__ok', join).hidden = false; $('.join__fine', join).hidden = true;
    i.value = '';
  });

  /* ---------- Announcement ---------- */
  var msgs = $$('.announce__msg'), mi = 0;
  setInterval(function () {
    var cur = msgs[mi]; mi = (mi + 1) % msgs.length; var nx = msgs[mi];
    cur.classList.remove('is-on'); cur.classList.add('is-out');
    nx.classList.remove('is-out'); nx.classList.add('is-on');
    setTimeout(function () { cur.classList.remove('is-out'); }, 700);
  }, 4200);

  /* ---------- Header / mobile nav / sticky CTA ---------- */
  var header = $('.header'), sticky = $('[data-sticky-cta]'), hero = $('.hero'), foot = $('.footer');
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 10);
    var past = hero.getBoundingClientRect().bottom < 0;
    var nearFoot = foot.getBoundingClientRect().top < window.innerHeight;
    sticky.classList.toggle('is-on', past && !nearFoot);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var mnav = $('#mnav'), menuBtn = $('.header__menu');
  function closeMenu() { mnav.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
  menuBtn.addEventListener('click', function () { mnav.hidden = false; menuBtn.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; });
  mnav.addEventListener('click', function (e) { if (e.target === mnav || e.target.closest('a') || e.target.closest('.mnav__close')) closeMenu(); });

  /* ---------- CRO notes ---------- */
  var NOTES = {
    announce: ['Announcement bar', 'Answers the two biggest first-visit worries (shipping cost and speed) before anyone asks, and quietly pushes basket size with a $75 free-shipping goal. The local-pickup line speaks to Sarasota customers.', 'Higher AOV'],
    header: ['Sticky header + mega menu', 'Shop, How to Matcha and Our Why mirror your brief. The logo sits centred like a fashion house. Cart and the "Find your matcha" shortcut stay one tap away while people scroll.', 'Fewer dead ends'],
    hero: ['Editorial hero with a product card', '"Matcha, with standards." leads with the product and the brand\'s confidence, and the glass product card shows a real product, a price and an Add button straight away. Two CTAs split visitors: people who want to browse the cultivars, and people who\'d rather "trust the eldest daughter" and take the quiz. Star rating and the 30-day promise sit right under the buttons to lower risk.', 'Above-fold conversions'],
    marquee: ['Quality proof strip', 'Six fast proof points (first harvest, stone-milled, lab-tested) explain the premium price before people even see it.', 'Price justification'],
    featured: ['Best sellers with quick add', 'Products come right after the hero because most shoppers want to see what you sell first. Cultivar and size chips, live prices, Subscribe & Save, stock notes and a sold-out "Notify me" are all built in: these are native Shopify features, no paid apps.', 'Add-to-cart rate'],
    cultivars: ['Meet the cultivars', 'The heart of a product-led brand: each cultivar gets its region, tasting notes, a flavour profile and "best for" so customers learn the differences and pick with confidence. It builds curiosity and trust, and encourages trying all three. Each card is a simple editable block in the theme editor.', 'Education + AOV'],
    intro: ['Brand story (Our Why)', '"Good taste is a given." Once people have seen the products, sourcing and standards make the case: named cultivars, named regions, every harvest tasted. The numbers back up the quality claim.', 'Brand trust'],
    cats: ['Shop by category', 'Three clear doors (Matcha, Accessories, Merch) match your Shop menu, so browsers who aren\'t ready to buy can find their own way in.', 'Navigation depth'],
    kit: ['Ritual Kit bundle', '"Consider yourself spoiled." The single biggest lever for order value: one click adds a full setup, and the crossed-out price shows the $24 saving. It doubles as the go-to gift.', 'AOV +60–90%'],
    ritual: ['How to Matcha teaser', 'Teaching removes the "I don\'t know how to make it" objection, and each step links to the tool it uses with a one-tap add. It leads into the full How to Matcha page and future video.', 'Objection handling'],
    quiz: ['Cultivar quiz', '"Trust the eldest daughter." Three questions turn an overwhelmed first-timer into a confident buyer with one clear pick and an Add button. No email gate, so nothing slows them down.', 'New-visitor conversion'],
    merch: ['Merch spotlight', 'The crewneck gets its own stage with live colour swatches, sizes and low-stock cues. It makes the brand feel like a lifestyle label, not just a tea shop.', 'Lifestyle positioning'],
    reviews: ['Reviews', 'Social proof placed after the main offers and before the final push. Each review names the product it\'s about, which helps people decide. (Placeholder reviews, to swap for real ones.)', 'Trust'],
    compare: ['Comparison table', 'Shows in seconds why this matcha costs more than café powder, and stops shoppers leaving to compare prices elsewhere.', 'Price objection'],
    insta: ['Instagram feed', 'Real-life photos as proof, linked to your Instagram as requested. Each tile can become "Shop the look".', 'Social proof'],
    journal: ['Journal (blog)', 'Your 3 launch posts, led by cultivars, regions and recipes. They build trust and SEO, and give your Flodesk emails something to link to. Posts are managed in Shopify\'s built-in blog, and this section always shows the latest 3. (Titles and photos are placeholders for your posts.)', 'SEO + education'],
    join: ['Email signup (Flodesk)', '10% off the first order captures people who aren\'t ready today, so Flodesk can follow up and bring them back later.', 'List growth'],
    faq: ['FAQ', 'Answers caffeine, grades, shipping, pickup and returns in one place, the last worries before checkout.', 'Fewer exits'],
    footer: ['Footer', 'Contact, policies and payment badges. Everything a careful buyer checks before trusting a new brand.', 'Trust']
  };
  var list = $('[data-cro-list]');
  var secs = $$('[data-cro]');
  list.innerHTML = secs.map(function (s, i) {
    var n = NOTES[s.getAttribute('data-cro')]; if (!n) return '';
    s.setAttribute('data-cro-n', String(i + 1).padStart(2, '0') + ' · ' + n[0]);
    return '<li data-go="' + i + '"><h4><span>' + String(i + 1).padStart(2, '0') + '</span>' + n[0] + '</h4><p>' + n[1] + '</p><span class="kpi">Goal: ' + n[2] + '</span></li>';
  }).join('') + '<li><h4><span>+</span>Side cart</h4><p>The cart slides in instead of leaving the page. It has a free-shipping progress bar, smart add-ons that change with what\'s in the cart (and point to items that get people over $75), a ship-or-free-pickup choice, gift wrap, and Shop Pay / Apple Pay / Google Pay buttons. Every part is native to Shopify.</p><span class="kpi">Goal: AOV + checkout rate</span></li>' +
    '<li><h4><span>+</span>Mobile</h4><p>A sticky "Add to cart" bar appears once the hero scrolls away, reviews swipe sideways, and every tap target is thumb-sized. Most matcha shoppers buy on their phone.</p><span class="kpi">Goal: Mobile conversion</span></li>';
  var croPanel = $('[data-cro-panel]');
  $('[data-cro-open]').addEventListener('click', function () { croPanel.classList.add('is-open'); croPanel.setAttribute('aria-hidden', 'false'); });
  $('[data-cro-close]').addEventListener('click', function () { croPanel.classList.remove('is-open'); croPanel.setAttribute('aria-hidden', 'true'); });
  $('[data-cro-labels]').addEventListener('change', function () { document.body.classList.toggle('show-cro', this.checked); });
  list.addEventListener('click', function (e) {
    var li = e.target.closest('[data-go]'); if (!li) return;
    var s = secs[+li.getAttribute('data-go')];
    if (window.innerWidth < 700) { croPanel.classList.remove('is-open'); }
    window.scrollTo({ top: s.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (cartEl.classList.contains('is-open')) closeCart();
    if (!notify.hidden) notify.hidden = true;
    if (!mnav.hidden) closeMenu();
    croPanel.classList.remove('is-open');
  });

  /* ---------- Motion (GSAP) ---------- */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function counters() {
    $$('[data-count]').forEach(function (el) { el.textContent = el.getAttribute('data-count'); });
  }
  window.addEventListener('load', function () {
    if (!window.gsap || reduce) { counters(); return; }
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.hero__title .line > span', { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: .09 });
    gsap.from('.hero__copy .eyebrow, .hero__sub, .hero__ctas, .hero__proof', { y: 24, opacity: 0, duration: .9, ease: 'power3.out', stagger: .08, delay: .35 });
    gsap.from('.hero__img img', { scale: 1.15, duration: 1.8, ease: 'expo.out' });
    gsap.from('.hero__card', { y: 40, opacity: 0, duration: 1, ease: 'expo.out', delay: .7 });
    gsap.to('.hero__img img', { yPercent: -8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.intro__img img', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.intro', start: 'top bottom', end: 'bottom top', scrub: true } });

    $$('.section-head, .reviews__head, .intro__copy, .kit__copy, .quiz__intro, .merch__copy, .join__grid > div, .faq__grid > div:first-child').forEach(function (el) {
      gsap.from(el.children, { y: 34, opacity: 0, duration: .9, ease: 'power3.out', stagger: .07, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });
    [['.grid-products .card', '.grid-products'], ['.cat', '.cats__grid'], ['.step', '.steps'], ['.review', '.reviews__track'], ['.compare__row', '.compare__table'], ['.insta__item', '.insta__grid'], ['.faq__list details', '.faq__list'], ['.post', '.journal__grid']].forEach(function (p) {
      gsap.from(p[0], { y: 40, opacity: 0, duration: .9, ease: 'power3.out', stagger: .08, scrollTrigger: { trigger: p[1], start: 'top 88%', once: true } });
    });
    ['.intro__img', '.kit__media', '.merch__media'].forEach(function (s) {
      gsap.from(s, { clipPath: 'inset(12% 12% 12% 12%)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: s, start: 'top 85%', once: true } });
    });
    gsap.from('.quiz__box', { y: 50, opacity: 0, rotate: 1.5, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.quiz', start: 'top 75%' } });
    $$('[data-count]').forEach(function (el) {
      var o = { v: 0 }, end = +el.getAttribute('data-count');
      gsap.to(o, { v: end, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: function () { el.textContent = Math.round(o.v); } });
    });
    gsap.from('.footer__mega', { yPercent: 40, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.footer', start: 'top 80%' } });
  });
})();
