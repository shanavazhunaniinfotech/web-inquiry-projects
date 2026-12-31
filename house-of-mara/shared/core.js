/* House of Mara: shared shop behaviour (cart, quick add, quick view, search, enquiry form, reveals, swipe tracks).
   Each version styles this markup in its own stylesheet. */
(function () {
  var L = window.MARA_PRODUCTS, M = {}, KEY = 'mara-cart', WK = 'mara-wish', FREE = 150, WRAP = 9;
  L.forEach(function (p) { M[p.id] = p; });
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var V2 = document.body.dataset.version === '2';
  var money = function (n) { return '$' + n.toFixed(2); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ic = {
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>',
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>'
  };
  var bag = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 9.500h15l-1.400 10.500H5.900zM8 9.500l2.600-5.500M16 9.500L13.400 4"/></svg>';
  var arr = '<span class="arr">' + ic.arrow + ic.arrow + '</span>';

  /* ---------- Product cards ---------- */
  function thumb(p) { if (p.items) return '<span class="th sq">' + media(p) + '</span>'; return V2 && p.cut ? '<span class="th cut t-' + p.tint + '"><img src="' + p.cut + '" alt=""></span>' : '<span class="th"><img src="' + p.img + '" alt=""></span>'; }
  var heart = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S4 15 4 9.300C4 6.700 6 5 8.200 5 10 5 11.300 6 12 7.400 12.700 6 14 5 15.800 5 18 5 20 6.700 20 9.300 20 15 12 20 12 20z"/></svg>';
  var wish = []; try { wish = (JSON.parse(localStorage.getItem(WK)) || []).filter(function (i) { return M[i]; }); } catch (e) {}
  function stars(p) { return '<p class="rate" aria-label="Placeholder rating: ' + p.rate.toFixed(1) + ' out of 5 from ' + p.count + ' reviews"><i class="st" style="--r:' + p.rate / 5 * 100 + '%"></i><span aria-hidden="true">' + p.rate.toFixed(1) + ' (' + p.count + ')</span></p>'; }
  function price(p) { return (p.value ? '<s>' + money(p.value) + '</s> ' : '') + money(p.price) + ' <small>AUD</small>'; }
  function media(p) {
    if (p.items) return '<span class="duo">' + p.items.map(function (i) { var x = M[i]; return V2 && x.cut ? '<span class="cutb t-' + x.tint + '"><img src="' + x.cut + '" alt="' + x.name + '" loading="lazy"></span>' : '<span><img src="' + x.img + '" alt="' + x.name + '" loading="lazy"></span>'; }).join('') + '<em aria-hidden="true">+</em></span>';
    var cut = V2 && p.cut;
    return '<img class="a" src="' + (cut ? p.cut : p.img) + '" alt="' + p.name + '" loading="lazy"><img class="b" src="' + (cut ? p.img : p.img2) + '" alt="" loading="lazy">';
  }
  function heartBtn(p) { var on = wish.indexOf(p.id) > -1; return '<button class="pc-w" data-wish="' + p.id + '" aria-pressed="' + on + '" aria-label="Save ' + p.name + ' to wishlist">' + heart + '</button>'; }
  function card(p) {
    return '<article class="pc' + (V2 && p.cut ? ' is-cut' : '') + (p.items ? ' is-set' : '') + '">' +
      '<div class="pc-media t-' + p.tint + '"><button class="pc-open" data-qv="' + p.id + '" aria-label="View ' + p.name + '">' + media(p) + '</button><span class="badge">' + p.badge + '</span>' + heartBtn(p) + '</div>' +
      '<div class="pc-info">' + stars(p) + '<h3><button data-qv="' + p.id + '">' + p.name + '</button></h3><p class="pc-mat">' + p.mat + '</p><p class="pc-price">' + price(p) + '</p>' +
      '<button class="btn atc" data-add="' + p.id + '" aria-label="Add ' + p.name + ' to cart"><span>Add to Cart</span></button></div></article>';
  }
  function fill(el, ids) { el.innerHTML = ids.map(function (i) { return card(M[i]); }).join(''); }
  $$('[data-products]').forEach(function (el) { fill(el, el.dataset.products.split(',').filter(Boolean)); });

  /* ---------- Cart ---------- */
  var cart = { items: {}, wrap: false, note: '' };
  try { var sv = JSON.parse(localStorage.getItem(KEY)); if (sv && sv.items) { cart = sv; Object.keys(cart.items).forEach(function (i) { if (!M[i]) delete cart.items[i]; }); } } catch (e) {}
  document.body.insertAdjacentHTML('beforeend',
    '<div class="scrim" data-close></div>' +
    '<aside class="cart" id="cart" role="dialog" aria-modal="true" aria-label="Your cart" inert>' +
    '<header class="cart-head"><h2>Your cart <span class="cart-n"></span></h2><button class="ib" data-close aria-label="Close cart">' + ic.x + '</button></header>' +
    '<div class="cart-ship"><p aria-live="polite"></p><div class="bar"><i></i></div></div>' +
    '<div class="cart-body"><div class="cart-items"></div><section class="ups"><div class="ups-h"><h3></h3><div><button class="ib" data-up="-1" aria-label="Previous suggestions">' + ic.arrow + '</button><button class="ib" data-up="1" aria-label="More suggestions">' + ic.arrow + '</button></div></div><div class="ups-t"></div></section>' +
    '<div class="cart-extra"><label class="wrap"><input type="checkbox"><span class="sw"></span><span class="wt"><b>Add gift wrapping</b><small>Recycled paper, cotton ribbon and a handwritten card</small></span><em>' + money(WRAP) + '</em></label><div class="note"><label for="gnote">Your card message</label><textarea id="gnote" rows="2" maxlength="180" placeholder="Happy new home! Love, us."></textarea></div></div></div>' +
    '<footer class="cart-foot"><p class="sub"><span>Subtotal</span><b></b></p><button class="btn" data-demo="Checkout opens Shopify\'s secure checkout in the finished store."><span>Checkout</span>' + arr + '</button><p class="fine">Prices in AUD, GST included. Placeholder prices and shipping offer.</p></footer></aside>' +
    '<dialog class="dlg qv" aria-label="Product details"></dialog>' +
    '<dialog class="dlg srch" aria-label="Search"><form method="dialog"><input type="search" placeholder="Try basket, candle or bowl" aria-label="Search products"><button class="ib" aria-label="Close search">' + ic.x + '</button></form><div class="srch-r"></div></dialog>' +
    '<dialog class="dlg srch wl" aria-label="Wishlist"><div class="wl-h"><h2>Your wishlist</h2><button class="ib" data-dlgx aria-label="Close wishlist">' + ic.x + '</button></div><div class="srch-r wl-r"></div></dialog>' +
    '<dialog class="dlg ws acc" aria-label="Account"><button class="ib dlg-x" data-dlgx aria-label="Close">' + ic.x + '</button><h2>Sign in or join</h2><p>Track orders, save your wishlist and check out faster. In the finished store this uses Shopify customer accounts.</p><form><label>Email<input required type="email" autocomplete="email"></label><button class="btn"><span>Continue</span></button></form></dialog>' +
    '<div class="shopbar"><button class="btn" data-cat="best"><span>Shop Best Sellers</span></button><button class="ib" data-cart aria-label="Open cart">' + bag + '<span data-count hidden></span></button></div>' +
    '<dialog class="dlg ws wsf"  aria-label="Wholesale enquiry"><button class="ib dlg-x" data-dlgx aria-label="Close">' + ic.x + '</button><h2>Tell us about your store</h2><p>We will come back with the trade range, minimums and lead times.</p><form><label>Your name<input required autocomplete="name" name="n"></label><label>Business name<input required autocomplete="organization" name="b"></label><label>Email<input required type="email" autocomplete="email" name="e"></label><label>What are you looking for?<textarea rows="3" name="m"></textarea></label><button class="btn"><span>Send enquiry</span>' + arr + '</button></form></dialog>' +
    '<div class="toast" role="status"></div>');
  var drawer = $('#cart'), scrim = $('.scrim'), upT = $('.ups-t'), lastFocus, toastT;

  function toast(t) { var e = $('.toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { e.classList.remove('on'); }, 3600); }
  function lock(on) { document.documentElement.style.overflow = on ? 'hidden' : ''; }
  function open(el) { closeAll(true); lastFocus = document.activeElement; el.inert = false; el.classList.add('on'); scrim.classList.add('on'); lock(true); setTimeout(function () { var b = $('[data-close]', el); if (b) b.focus({ preventScroll: true }); }, 60); }
  function closeAll(keep) { $$('.cart.on,.menu.on').forEach(function (e) { e.classList.remove('on'); e.inert = true; }); scrim.classList.remove('on'); lock(false); if (!keep && lastFocus) lastFocus.focus({ preventScroll: true }); }

  function render(fresh) {
    var ids = Object.keys(cart.items), n = 0, sub = 0;
    ids.forEach(function (i) { n += cart.items[i]; sub += cart.items[i] * M[i].price; });
    var goods = sub; if (cart.wrap && n) sub += WRAP;
    $$('[data-count]').forEach(function (e) { e.textContent = n; e.hidden = !n; if (fresh) { e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop'); } });
    $('.cart-n').textContent = n ? '(' + n + ')' : '';
    $('.cart-ship p').innerHTML = !n ? 'Free standard shipping on orders over ' + money(FREE) : goods >= FREE ? 'You have <b>free standard shipping</b>' : '<b>' + money(FREE - goods) + '</b> away from free standard shipping';
    $('.cart-ship i').style.transform = 'scaleX(' + Math.min(1, goods / FREE) + ')';
    drawer.classList.toggle('empty', !n); drawer.classList.toggle('free', goods >= FREE);
    $('.cart-items').innerHTML = n ? ids.map(function (i) {
      var p = M[i];
      return '<div class="ci' + (fresh === i ? ' new' : '') + '">' + thumb(p) + '<div><h4>' + p.name + '</h4><p>' + p.mat + '</p><div class="qty"><button data-q="' + i + '" data-d="-1" aria-label="Remove one ' + p.name + '">&minus;</button><span>' + cart.items[i] + '</span><button data-q="' + i + '" data-d="1" aria-label="Add one ' + p.name + '">+</button></div></div><div class="ci-r"><b>' + money(p.price * cart.items[i]) + '</b><button data-rm="' + i + '">Remove</button></div></div>';
    }).join('') : '<div class="ci-empty"><p>Nothing in here yet.</p><p>Start with one of these, or keep browsing.</p></div>';
    var seen = {}, ups = [];
    ids.slice().reverse().forEach(function (i) { (M[i].items || []).forEach(function (x) { seen[x] = 1; }); });
    ids.slice().reverse().concat(n ? [] : ['striped', 'candle']).forEach(function (i) { M[i].with.forEach(function (w) { if (!cart.items[w] && !seen[w]) { seen[w] = 1; ups.push(w); } }); });
    ups = ups.slice(0, 5);
    var last = ids[ids.length - 1];
    $('.ups h3').textContent = n ? 'Goes well with ' + M[last].name.split(',')[0] : 'A good place to start';
    $('.ups').hidden = !ups.length;
    upT.innerHTML = ups.map(function (i) { var p = M[i]; return '<div class="up"><button class="up-i" data-qv="' + i + '" aria-label="View ' + p.name + '">' + thumb(p) + '</button><div><h4>' + p.name + '</h4><p>' + money(p.price) + '</p></div><button class="up-a" data-add="' + i + '" aria-label="Add ' + p.name + ' to cart">' + ic.plus + '<span>Add</span></button></div>'; }).join('');
    $('.wrap input').checked = cart.wrap; $('.cart-extra').classList.toggle('open', cart.wrap); $('#gnote').value = cart.note || '';
    $('.sub b').textContent = money(sub);
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {}
  }
  function add(ids, quiet) { [].concat(ids).forEach(function (i) { var q = cart.items[i] || 0; delete cart.items[i]; cart.items[i] = q + 1; }); render([].concat(ids).pop()); upT.scrollLeft = 0; if (!quiet) { $$('dialog[open]').forEach(function (d) { d.close(); }); if (!drawer.classList.contains('on')) open(drawer); $('.cart-body').scrollTo({ top: 0, behavior: 'smooth' }); } }

  /* ---------- Quick view ---------- */
  function qv(id) {
    var p = M[id], d = $('.qv'), cut = V2 && p.cut;
    d.innerHTML = '<button class="ib dlg-x" data-dlgx aria-label="Close">' + ic.x + '</button><div class="qv-m"><div class="qv-big t-' + p.tint + (cut ? ' cut' : '') + '">' + (p.items ? media(p) : '<img src="' + (cut ? p.cut : p.img) + '" alt="' + p.name + '">') + '</div>' + (!p.items ? '<div class="qv-th">' + (cut ? [p.cut, p.img, p.img2] : [p.img, p.img2]).map(function (s, i) { return '<button data-src="' + s + '" class="' + (i ? '' : 'on') + (cut && !i ? ' cut t-' + p.tint : '') + '" aria-label="Photo ' + (i + 1) + '"><img src="' + s + '" alt=""></button>'; }).join('') + '</div>' : '') + '</div>' +
      '<div class="qv-i">' + stars(p) + '<h2>' + p.name + '</h2><p class="qv-p">' + price(p) + ' <span class="ph">Placeholder price and rating</span></p><p>' + p.text + '</p>' +
      '<dl><div><dt>Details</dt><dd>' + p.mat + '</dd></div>' + (p.items ? '<div><dt>Inside</dt><dd>' + p.items.map(function (i) { return M[i].name; }).join(', ') + '</dd></div>' : '') + '<div><dt>Origin</dt><dd>Maker and region to be confirmed <span class="ph">Placeholder</span></dd></div></dl>' +
      '<button class="btn" data-add="' + p.id + '"><span>Add to Cart</span></button><button class="tl qv-s" data-wish="' + p.id + '" aria-pressed="' + (wish.indexOf(p.id) > -1) + '">Save to wishlist</button><p class="qv-w">Pairs with ' + p.with.slice(0, 2).map(function (w) { return '<button data-qv="' + w + '">' + M[w].name + '</button>'; }).join(' and ') + '</p></div>';
    closeAll(true); if (!d.open) d.showModal(); d.scrollTop = 0;
  }

  /* ---------- Search ---------- */
  function search(q) {
    q = q.trim().toLowerCase(); var r = L.filter(function (p) { return !q ? ['lidded', 'zigzag', 'candle', 'bowls'].indexOf(p.id) > -1 : (p.name + p.cat + p.mat + p.text).toLowerCase().indexOf(q) > -1; }).slice(0, 6);
    $('.srch-r').innerHTML = '<p>' + (!q ? 'Popular right now' : r.length ? 'Products' : 'No match for that. Try basket, vase or cushion.') + '</p>' + r.map(function (p) { return '<button class="sr" data-qv="' + p.id + '">' + thumb(p) + '<b>' + p.name + '</b><span>' + money(p.price) + '</span></button>'; }).join('');
  }
  $('.srch input').addEventListener('input', function () { search(this.value); });

  $('.srch input').addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.preventDefault(); $('.srch').close(); } });

  /* ---------- Wishlist ---------- */
  function syncWish() {
    $$('[data-wish]').forEach(function (b) { var on = wish.indexOf(b.dataset.wish) > -1; b.setAttribute('aria-pressed', on); if (b.classList.contains('qv-s')) b.textContent = on ? 'Saved to wishlist' : 'Save to wishlist'; });
    $$('[data-wcount]').forEach(function (e) { e.textContent = wish.length; e.hidden = !wish.length; });
    try { localStorage.setItem(WK, JSON.stringify(wish)); } catch (e) {}
  }
  function toggleWish(id) { var i = wish.indexOf(id); if (i > -1) wish.splice(i, 1); else wish.push(id); syncWish(); if ($('.wl').open) { wlist(); $('.wl [data-dlgx]').focus(); } else toast(M[id].name + (i > -1 ? ' removed from your wishlist' : ' saved to your wishlist')); }
  function wlist() {
    $('.wl-r').innerHTML = wish.length ? wish.map(function (i) { var p = M[i]; return '<div class="wi">' + thumb(p) + '<div><button class="wi-n" data-qv="' + i + '">' + p.name + '</button><p>' + price(p) + '</p></div><button class="btn atc" data-add="' + i + '"><span>Add to Cart</span></button><button class="ib" data-wish="' + i + '" aria-label="Remove ' + p.name + ' from wishlist">' + ic.x + '</button></div>'; }).join('') : '<p class="wl-e">Tap the heart on any product to keep it here.</p>';
  }

  /* ---------- Category filter on the main product grid ---------- */
  var CATS = { baskets: 'Baskets and wall decor', table: 'Tableware', vases: 'Vases', textiles: 'Cushions', bags: 'Bags and beads', body: 'Candles and body', gifts: 'Gift sets', under: 'Everything under $100' };
  var grid = $('#grid'), gt = $('#shop-title'), gBase = grid.innerHTML, tBase = gt.textContent, back = $('#shop-all');
  function showCat(c) {
    var name = CATS[c]; closeAll(true); $$('.dd.open').forEach(function (d) { d.classList.remove('open'); $('button', d).setAttribute('aria-expanded', false); });
    if (name) fill(grid, L.filter(function (p) { return c === 'under' ? p.price < 100 && !p.items : p.cat === c; }).map(function (p) { return p.id; })); else { grid.innerHTML = gBase; syncWish(); }
    gt.textContent = name || tBase; back.hidden = !name;
    $$('[data-cat]').forEach(function (b) { b.classList.toggle('sel', !!name && b.dataset.cat === c); });
    document.dispatchEvent(new CustomEvent('mara:cat', { detail: name ? c : '' }));
    grid.classList.remove('swap'); void grid.offsetWidth; grid.classList.add('swap');
    $('#shop').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }

  /* ---------- Header dropdown: opens on mouse hover, tap or keyboard ---------- */
  $$('.dd').forEach(function (d) {
    var b = $('button', d), t, ptr = '';
    function set(on) { clearTimeout(t); d.classList.toggle('open', on); b.setAttribute('aria-expanded', on); }
    d.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') set(true); });
    d.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') t = setTimeout(function () { set(false); }, 180); });
    b.addEventListener('pointerdown', function (e) { ptr = e.pointerType; });
    b.addEventListener('click', function (e) { set(e.detail && ptr === 'mouse' ? true : !d.classList.contains('open')); ptr = ''; });
    d.addEventListener('focusout', function (e) { if (e.relatedTarget && !d.contains(e.relatedTarget)) set(false); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') { set(false); b.focus(); } });
    document.addEventListener('pointerdown', function (e) { if (!d.contains(e.target)) set(false); });
  });

  /* ---------- Announcement bar ---------- */
  var an = $$('.ann span'), ai = 0;
  if (an.length > 1 && !reduce) setInterval(function () { if ($('.ann').matches(':hover')) return; an[ai].classList.remove('on'); ai = (ai + 1) % an.length; an[ai].classList.add('on'); }, 4500);

  /* ---------- Clicks ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-wish],[data-wl],[data-acc],[data-cat],[data-add],[data-addall],[data-qv],[data-cart],[data-close],[data-menu],[data-search],[data-q],[data-rm],[data-up],[data-dlgx],[data-ws],[data-demo],[data-src],[data-step]');
    if (e.target.tagName === 'DIALOG') return e.target.close();
    if (!t) { var a = e.target.closest('.menu a'); if (a) closeAll(true); return; }
    var d = t.dataset;
    if (d.wish) toggleWish(d.wish);
    else if ('wl' in d) { closeAll(true); wlist(); $('.wl').showModal(); }
    else if ('acc' in d) { closeAll(true); $('.acc').showModal(); }
    else if (d.cat) { e.preventDefault(); showCat(d.cat); }
    else if (d.add) add(d.add); else if (d.addall) add(d.addall.split(','));
    else if (d.qv) { $$('dialog[open]:not(.qv)').forEach(function (x) { x.close(); }); qv(d.qv); }
    else if ('cart' in d) open(drawer); else if ('close' in d) closeAll();
    else if ('menu' in d) open($('.menu'));
    else if ('search' in d) { closeAll(true); search(''); $('.srch input').value = ''; $('.srch').showModal(); }
    else if (d.q) { cart.items[d.q] += +d.d; if (cart.items[d.q] < 1) delete cart.items[d.q]; render(); var again = $('[data-q="' + d.q + '"][data-d="' + d.d + '"]') || $('.cart [data-close]'); again.focus(); }
    else if (d.rm) { delete cart.items[d.rm]; render(); $('.cart [data-close]').focus(); }
    else if (d.up) upT.scrollBy({ left: d.up * 200, behavior: 'smooth' });
    else if ('dlgx' in d) t.closest('dialog').close();
    else if ('ws' in d) $('.wsf').showModal();
    else if (d.demo) { e.preventDefault(); toast(d.demo); }
    else if (d.src) { var b = $('.qv-big'); $('img', b).src = d.src; b.classList.toggle('cut', t.classList.contains('cut')); $$('.qv-th button').forEach(function (x) { x.classList.toggle('on', x === t); }); }
    else if (d.step) { var tr = $('#' + d.for); tr.scrollBy({ left: d.step * Math.max(260, tr.clientWidth * .7), behavior: reduce ? 'auto' : 'smooth' }); }
  });
  document.addEventListener('keydown', function (e) {
    var o = $('.cart.on,.menu.on'); if (!o) return;
    if (e.key === 'Escape') closeAll();
    if (e.key === 'Tab') { var f = $$('button,a,input,textarea', o).filter(function (x) { return x.offsetParent; }), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  });
  $('.wrap input').addEventListener('change', function () { cart.wrap = this.checked; render(); this.focus(); });
  $('#gnote').addEventListener('input', function () { cart.note = this.value; try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} });
  $('.acc form').addEventListener('submit', function (e) { e.preventDefault(); this.reset(); $('.acc').close(); toast('Preview only: no account was created and your email was not saved.'); });
  $('.wsf form').addEventListener('submit', function (e) { e.preventDefault(); this.reset(); $('.wsf').close(); toast('Preview only: the form works, but nothing has been sent.'); });
  $$('form[data-news]').forEach(function (f) { f.addEventListener('submit', function (e) { e.preventDefault(); f.reset(); toast('Preview only: your email was not saved. This will connect to Shopify Email or Klaviyo.'); }); });
  $$('a[href="#"]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); if (!a.dataset.demo) toast('This page comes with the full store build.'); }); });

  /* ---------- Swipe tracks: mouse drag plus arrow state ---------- */
  $$('.track').forEach(function (tr) {
    var down = false, x0, s0, moved;
    tr.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; down = true; moved = 0; x0 = e.clientX; s0 = tr.scrollLeft; });
    addEventListener('pointermove', function (e) { if (!down) return; moved = Math.abs(e.clientX - x0); if (moved > 5) { tr.classList.add('drag'); tr.scrollLeft = s0 - (e.clientX - x0); } });
    addEventListener('pointerup', function () { if (!down) return; down = false; setTimeout(function () { tr.classList.remove('drag'); moved = 0; }, 0); });
    tr.addEventListener('click', function (e) { if (moved > 5) { e.preventDefault(); e.stopPropagation(); } }, true);
    tr.addEventListener('dragstart', function (e) { e.preventDefault(); });
    var bs = $$('[data-for="' + tr.id + '"]');
    function st() { bs.forEach(function (b) { b.disabled = b.dataset.step < 0 ? tr.scrollLeft < 8 : tr.scrollLeft > tr.scrollWidth - tr.clientWidth - 8; }); }
    tr.addEventListener('scroll', st, { passive: true }); addEventListener('resize', st); st(); setTimeout(st, 600);
  });

  /* ---------- Reveals and header ---------- */
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -10% 0px', threshold: .08 });
  $$('.rv').forEach(function (e) { io.observe(e); });
  var hd = $('.hd'); function hs() { hd.classList.toggle('stuck', scrollY > hd.dataset.at); } hs(); addEventListener('scroll', hs, { passive: true });

  /* ---------- ?notes=1 labels every section with what can be edited in the Shopify theme editor ---------- */
  if (/[?&]notes=1/.test(location.search)) { document.body.classList.add('notes'); $$('[data-section]').forEach(function (s) { s.insertAdjacentHTML('afterbegin', '<div class="sn"><b>Shopify section: ' + s.dataset.section + '</b><span>Editable: ' + s.dataset.edit + '</span></div>'); }); }

  /* Sticky shop button on phones: appears after the opening section, steps aside while products or the footer are on screen */
  var bar = $('.shopbar'), opening = $('.opening');
  if (opening) { var seen = { o: true, s: false, f: false }, so = new IntersectionObserver(function (es) { es.forEach(function (e) { seen[e.target === opening ? 'o' : e.target.id === 'shop' ? 's' : 'f'] = e.isIntersecting; }); bar.classList.toggle('on', !seen.o && !seen.s && !seen.f); }, { rootMargin: '-90px 0px 0px' }); [opening, $('#shop'), $('.ft')].forEach(function (x) { so.observe(x); }); }

  render(); syncWish();
  window.MARA = { map: M, list: L, card: card, fill: fill, add: add, money: money, thumb: thumb, reduce: reduce, arr: arr, stars: stars, price: price };
})();
