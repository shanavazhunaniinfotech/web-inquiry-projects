/* The Avalon Society: product page + wholesale order demo.
   Front-end prototype only. In Shopify, access comes from B2B company accounts,
   prices from the wholesale catalog, and the minimum from quantity rules. */
(function () {
  var DESIGNS = [
    ['Arles Bleu', '#b4c2cd'], ['Blue Citrine', '#a8baca'], ['Gilded Blossom', '#e0cc9e'], ['Hana Blush', '#e8cec3'],
    ['Honey Harvest', '#d8bd95'], ['Silvered Haze', '#c2cfd6'], ['Nordic Frost', '#d4dce0'], ['Terracotta Capri', '#cc9e8b']
  ];
  // sample prices: [size, use, wholesale, msrp]
  var SIZES = [
    ['16 x 24 in', 'Feeding corner', 14, 28], ['24 x 36 in', 'Litter box', 19, 38], ['36 x 48 in', 'Play pen', 27, 54],
    ['24 x 60 in', 'Runner', 24, 48], ['30 x 60 in', 'Large crate', 29, 58]
  ];
  var IMGS = ['pets-feeding.jpg', 'pets-litter.jpg', 'cat-rug.jpg', 'pets-peepad.jpg', 'pets-furniture.jpg'];
  var CASE = 5, SHIP = 10;

  var $ = function (s) { return document.querySelector(s); };
  var money = function (n) { return '$' + n.toLocaleString('en-US'); };
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem('avs-' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('avs-' + k, JSON.stringify(v)); } catch (e) {} }
  };

  var qs = new URLSearchParams(location.search);
  var state = {
    view: qs.get('as') || store.get('view', 'visitor'),
    rule: store.get('rule', 'each'),
    d: 0, s: 1, draft: {},
    cart: store.get('cart', [])
  };
  if (['visitor', 'pending', 'approved'].indexOf(state.view) < 0) state.view = 'visitor';

  /* ---------- gallery ---------- */
  var thumbs = $('#thumbs');
  IMGS.forEach(function (src, i) {
    var b = document.createElement('button');
    b.setAttribute('aria-pressed', i === 0);
    b.setAttribute('aria-label', 'Photo ' + (i + 1));
    b.innerHTML = '<img src="../img/' + src + '" alt="" loading="lazy">';
    b.onclick = function () {
      thumbs.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      var m = $('#mainImg'); m.style.opacity = 0;
      setTimeout(function () { m.src = '../img/' + src; m.style.opacity = 1; }, 180);
    };
    thumbs.appendChild(b);
  });

  /* ---------- design + size pickers ---------- */
  var dots = $('#dots');
  DESIGNS.forEach(function (d, i) {
    var b = document.createElement('button');
    b.style.setProperty('--c', d[1]);
    b.setAttribute('aria-label', d[0]);
    b.title = d[0];
    b.onclick = function () { setDesign(i); };
    dots.appendChild(b);
  });
  var sizePick = $('#sizePick');
  SIZES.forEach(function (s, i) {
    var b = document.createElement('button');
    b.textContent = s[0];
    b.onclick = function () { state.s = i; renderPickers(); };
    sizePick.appendChild(b);
  });

  function setDesign(i) {
    state.d = i; state.draft = {};
    renderPickers(); renderRows(); renderShelf();
  }
  function renderPickers() {
    var d = DESIGNS[state.d];
    $('#pName').textContent = d[0]; $('#dLbl').textContent = d[0]; $('#obDesign').textContent = d[0];
    $('#tint').style.background = d[1];
    dots.querySelectorAll('button').forEach(function (b, i) { b.setAttribute('aria-pressed', i === state.d); });
    sizePick.querySelectorAll('button').forEach(function (b, i) { b.setAttribute('aria-pressed', i === state.s); });
    $('#sLbl').textContent = SIZES[state.s][0];
  }

  /* ---------- quantity rules ---------- */
  // "each": a line is 0 or at least 5. "mix": any amount, cart total fills whole cases.
  function stepUp(q) { return state.rule === 'each' && q < CASE ? CASE : q + 1; }
  function stepDown(q) { return state.rule === 'each' && q <= CASE ? 0 : Math.max(0, q - 1); }
  function clean(q, cb) {
    q = Math.max(0, Math.min(999, parseInt(q, 10) || 0));
    if (state.rule === 'each' && q > 0 && q < CASE) { cb && cb(); return CASE; }
    return q;
  }

  function stepper(q, onSet, label) {
    var w = document.createElement('div');
    w.className = 'step';
    w.innerHTML = '<button type="button" aria-label="Fewer ' + label + '">−</button><input inputmode="numeric" aria-label="Quantity ' + label + '" value="' + q + '"><button type="button" aria-label="More ' + label + '">+</button>';
    var bs = w.querySelectorAll('button'), inp = w.querySelector('input');
    bs[0].disabled = q === 0;
    bs[0].onclick = function () { onSet(stepDown(q)); };
    bs[1].onclick = function () { onSet(stepUp(q)); };
    inp.onchange = function () {
      onSet(clean(inp.value, function () {
        w.classList.remove('err'); void w.offsetWidth; w.classList.add('err');
        flash('The minimum is ' + CASE + ' per design and size, so we rounded up to ' + CASE + '.');
      }));
    };
    inp.onfocus = function () { inp.select(); };
    return w;
  }

  var msgT;
  function flash(t) {
    var m = $('#obMsg'); m.textContent = t; m.classList.add('show');
    clearTimeout(msgT); msgT = setTimeout(function () { m.classList.remove('show'); }, 3800);
  }

  /* ---------- approved order grid ---------- */
  function renderRows() {
    var box = $('#qrows'); box.innerHTML = '';
    var units = 0, total = 0;
    SIZES.forEach(function (s, i) {
      var q = state.draft[i] || 0; units += q; total += q * s[2];
      var r = document.createElement('div');
      r.className = 'qrow' + (q ? ' hl' : '');
      r.innerHTML = '<div class="sz">' + s[0] + '<small>' + s[1] + '</small></div><div class="pr">' + money(s[2]) + '<s>MSRP ' + money(s[3]) + '</s></div><span class="slot"></span><div class="lt">' + (q ? money(q * s[2]) : '—') + '</div>';
      r.querySelector('.slot').replaceWith(stepper(q, function (v) { state.draft[i] = v; renderRows(); focusRow(i); }, s[0]));
      box.appendChild(r);
    });
    $('#obUnits').textContent = units + (units === 1 ? ' unit' : ' units') + (units ? ' · ' + money(total) : '');
    $('#obCases').textContent = units ? Math.ceil(units / CASE) + (Math.ceil(units / CASE) === 1 ? ' case' : ' cases') + ' · ' + money(Math.ceil(units / CASE) * SHIP) + ' shipping' : (state.rule === 'each' ? 'Tap + to start at 5 of any size' : 'Add any sizes, then fill cases of 5');
    $('#addBtn').disabled = !units;
    $('#ruleNote').textContent = state.rule === 'each'
      ? 'Minimum 5 per design and size. Shipping is $10 per case of 5.'
      : 'Mix any designs and sizes, in whole cases of 5. Shipping is $10 per case.';
  }
  function focusRow(i) {
    var b = $('#qrows').children[i]; if (b) { var x = b.querySelectorAll('.step button')[1]; x && x.focus({ preventScroll: true }); }
  }

  $('#addBtn').onclick = function () {
    var d = DESIGNS[state.d], n = 0;
    Object.keys(state.draft).forEach(function (i) {
      var q = state.draft[i]; if (!q) return;
      var s = SIZES[i];
      addLine({ key: 'p|' + state.d + '|' + i, name: d[0], v: 'Pets mat · ' + s[0], price: s[2], qty: q, img: IMGS[+i % IMGS.length], c: d[1] });
      n += q;
    });
    state.draft = {}; renderRows();
    toast(n + ' ' + d[0] + ' mats added to your order');
    var f = $('#cartFab'); f.classList.remove('bump'); void f.offsetWidth; f.classList.add('bump');
    setTimeout(openCart, 350);
  };

  /* ---------- cart ---------- */
  function addLine(l) {
    var ex = state.cart.filter(function (x) { return x.key === l.key; })[0];
    if (ex) ex.qty += l.qty; else state.cart.push(l);
    save(); renderCart();
  }
  function save() { store.set('cart', state.cart); }
  function totals() {
    var u = 0, sub = 0;
    state.cart.forEach(function (l) { u += l.qty; sub += l.qty * l.price; });
    var cases = Math.ceil(u / CASE);
    return { u: u, sub: sub, cases: cases, ship: cases * SHIP };
  }

  var UPS = [
    { key: 'c|2pack', name: 'Care 2-Pack', v: 'Care · two mats', price: 32, img: 'care-hero.jpg', c: '#e8e1d6', tag: 'Best seller' },
    { key: 'f|runner', name: 'Kitchen Runner', v: 'Floors · 24 x 60 in', price: 24, img: 'floors-kitchen.jpg', c: '#d8bd95', tag: 'New' },
    { key: 'f|bath', name: 'Bath Mat', v: 'Floors · 24 x 36 in', price: 19, img: 'floors-bath.jpg', c: '#c2cfd6', tag: 'Pairs well' }
  ];
  function upsells() {
    var inCart = {}; state.cart.forEach(function (l) { inCart[l.key] = 1; });
    var list = UPS.filter(function (u) { return !inCart[u.key]; });
    // suggest a second design in the most popular size
    var alt = (state.d + 3) % DESIGNS.length, ak = 'p|' + alt + '|0';
    if (!inCart[ak]) list.unshift({ key: ak, name: DESIGNS[alt][0], v: 'Pets mat · 16 x 24 in', price: 14, img: IMGS[0], c: DESIGNS[alt][1], tag: 'Top size' });
    return list.slice(0, 4);
  }
  function upQty() {
    if (state.rule === 'each') return CASE;
    var r = totals().u % CASE; return r ? CASE - r : CASE;
  }

  function renderCart() {
    var t = totals();
    $('#fabCount').textContent = t.u;
    // case progress
    var rem = t.u % CASE, filled = rem === 0 ? CASE : rem;
    var bar = '';
    for (var i = 0; i < CASE; i++) bar += '<i class="' + (t.u && i < filled ? 'on' : '') + '"></i>';
    var msg = !t.u ? 'Every case holds <b>5 mats</b> and ships for <b>$10</b>.'
      : rem === 0 ? '<b>' + t.cases + (t.cases === 1 ? ' full case' : ' full cases') + '.</b> Nicely packed, no empty space.'
      : 'Add <b>' + (CASE - rem) + ' more</b> to fill case ' + t.cases + '. It ships for the same $10.';
    $('#caseBox').innerHTML = msg + '<div class="bar">' + bar + '</div>';

    var L = $('#lines'); L.innerHTML = '';
    if (!t.u) L.innerHTML = '<div class="dr-empty">Your order is empty.<p>Pick a design and add 5 or more of any size.</p></div>';
    state.cart.forEach(function (l, idx) {
      var el = document.createElement('div'); el.className = 'line';
      el.innerHTML = '<div class="th"><img src="../img/' + l.img + '" alt=""><i style="background:' + l.c + '"></i></div><div><h4>' + l.name + '</h4><p class="v">' + l.v + ' · ' + money(l.price) + ' each</p><span class="slot"></span></div><div class="r"><span>' + money(l.qty * l.price) + '</span><button class="rm">Remove</button></div>';
      el.querySelector('.slot').replaceWith(stepper(l.qty, function (v) {
        if (!v) state.cart.splice(idx, 1); else l.qty = v;
        save(); renderCart();
      }, l.name));
      el.querySelector('.rm').onclick = function () { state.cart.splice(idx, 1); save(); renderCart(); };
      L.appendChild(el);
    });

    var U = $('#ups'); U.innerHTML = '';
    var uq = upQty();
    upsells().forEach(function (u) {
      var el = document.createElement('div'); el.className = 'up';
      el.innerHTML = '<div class="im"><img src="../img/' + u.img + '" alt="" loading="lazy"><i style="background:' + u.c + '"></i><em>' + u.tag + '</em></div><div class="bd"><h4>' + u.name + '</h4><p>' + u.v + ' · ' + money(u.price) + '</p><button>Add ' + uq + ' · ' + money(uq * u.price) + '</button></div>';
      el.querySelector('button').onclick = function () {
        var b = this; b.classList.add('added'); b.textContent = 'Added';
        setTimeout(function () { addLine({ key: u.key, name: u.name, v: u.v, price: u.price, qty: uq, img: u.img, c: u.c }); }, 300);
      };
      U.appendChild(el);
    });

    $('#tSub').textContent = money(t.sub);
    $('#tCasesL').textContent = 'Shipping' + (t.cases ? ' · ' + t.cases + (t.cases === 1 ? ' case' : ' cases') + ' x $10' : '');
    $('#tShip').textContent = money(t.ship);
    $('#tTot').textContent = money(t.sub + t.ship);
    var warn = '';
    if (state.rule === 'mix' && t.u % CASE) warn = 'Orders go out in whole cases. Add ' + (CASE - t.u % CASE) + ' more of any design to send.';
    $('#tWarn').hidden = !warn; $('#tWarn').textContent = warn;
    $('#sendBtn').disabled = !t.u || !!warn;
  }

  var drawer = $('#drawer');
  function openCart() {
    drawer.classList.remove('done'); $('#toast').classList.remove('show');
    document.body.classList.add('cart-open'); drawer.setAttribute('aria-hidden', 'false');
    setTimeout(function () { $('#drX').focus(); }, 300);
  }
  function closeCart() { document.body.classList.remove('cart-open'); drawer.setAttribute('aria-hidden', 'true'); }
  $('#cartFab').onclick = openCart;
  $('#drX').onclick = closeCart;
  $('#scrim').onclick = closeCart;
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeCart(); });
  $('#sendBtn').onclick = function () {
    $('#doneRef').textContent = 'Order AVS-' + (1040 + Math.floor(Math.random() * 60)) + ' · ' + money(totals().sub + totals().ship) + ' estimated';
    state.cart = []; save();
    drawer.classList.add('done'); renderCart();
  };
  $('#newOrder').onclick = function () { closeCart(); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  var toastT;
  function toast(t) { var el = $('#toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('show'); }, 2600); }

  /* ---------- shelf ---------- */
  function renderShelf() {
    var S = $('#shelf'); S.innerHTML = '';
    [1, 3, 5, 7].map(function (o) { return (state.d + o) % DESIGNS.length; }).forEach(function (i, k) {
      var d = DESIGNS[i], b = document.createElement('button');
      b.className = 'sh-card';
      b.innerHTML = '<div class="im"><img src="../img/' + IMGS[(k + 1) % IMGS.length] + '" alt="" loading="lazy"><i style="background:' + d[1] + '"></i></div><div class="bd"><h3>' + d[0] + '</h3><p>' + (state.view === 'approved' ? 'From $14 wholesale · 5 sizes' : '5 sizes · machine washable') + '</p></div>';
      b.onclick = function () { setDesign(i); window.scrollTo({ top: 0, behavior: 'smooth' }); };
      S.appendChild(b);
    });
  }

  /* ---------- views ---------- */
  function setView(v) {
    state.view = v; store.set('view', v);
    document.querySelectorAll('.pv-seg button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.as === v); });
    document.querySelectorAll('[data-view]').forEach(function (el) { el.hidden = el.dataset.view !== v; });
    document.body.classList.toggle('approved', v === 'approved');
    $('#sizeOpt').hidden = v === 'approved';
    if (v !== 'approved') closeCart();
    var u = new URL(location.href); u.searchParams.set('as', v); history.replaceState(null, '', u);
    renderShelf();
  }
  document.querySelectorAll('.pv-seg button').forEach(function (b) { b.onclick = function () { setView(b.dataset.as); }; });
  document.querySelectorAll('[data-go]').forEach(function (b) { b.onclick = function () { setView(b.dataset.go); toast('Signed in as Willow & Co'); }; });

  var rs = $('#ruleSel');
  rs.value = state.rule;
  rs.onchange = function () { state.rule = rs.value; store.set('rule', state.rule); state.draft = {}; renderRows(); renderCart(); };

  renderPickers(); renderRows(); renderCart(); setView(state.view);
})();
