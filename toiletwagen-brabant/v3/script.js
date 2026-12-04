/* Toiletwagen Brabant · home page v3 "Antraciet & Eiken" */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var eur = function (n) { return '€' + n.toLocaleString('nl-NL'); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var IMG = '../images/';
  var DRAIN = '5 meter afvoerslang (Ø110 mm), septictank bij te leveren';
  var BASE = { 'Stroom': '220V', 'Voorzien van': '2 fonteintjes met spiegel, 2 elektrische handdrogers en zeepautomaat', 'Geleverd met': 'Wc-papier, zonder meerprijs' };

  /* ---------- Product data (prices from the live WooCommerce store, ex btw) ---------- */
  var P = {
    'vip-hout': { name: 'VIP Hout', img: ['vip-hout-2.jpg', 'vip-hout.jpg', 'vip-hout-3.jpg'], day: 395, wk: 445, lay: { f: 3, m: 1, u: 3 }, cap: 300, dims: '5 × 2,2 × 2,9 m', drain: DRAIN, extra: { 'Beschikbaar': '6 identieke wagens, voor een uniforme uitstraling', 'Afwerking': 'Antraciet met houtlook, ledverlichting, design meubels, waterloze urinoirs' } },
    'vip-grijs': { name: 'VIP Grijs', img: ['vip-grijs.jpg'], day: 375, wk: 425, lay: { f: 3, m: 1, u: 3 }, cap: 300, dims: '5 × 2,2 × 2,9 m', drain: DRAIN, extra: { 'Afwerking': 'Antraciet, ledverlichting, design meubels, waterloze urinoirs' } },
    'miva': { name: 'MIVA Toilet', img: ['miva.jpg', 'miva-binnen.jpg'], day: null, lay: { a: 1 }, cap: 0, dims: '2,4 × 1,65 × 2,9 m', drain: 'Geen afvoer nodig', extra: { 'Toegang': 'Antislip oprijplaat voor rolstoelen', 'Veiligheid': 'Voldoet aan alle eisen anno 2025' } },
    'mini-grijs': { name: 'Mini Grijs', img: ['mini-grijs.jpg', 'interieur-wasbak.jpg'], day: 225, wk: 270, lay: { f: 1, m: 1 }, cap: 80, dims: '2,4 × 1,65 × 2,9 m', drain: DRAIN },
    'mini-hout': { name: 'Mini Hout', img: ['mini-hout.jpg', 'interieur-wasbak.jpg'], day: 250, wk: 290, lay: { f: 1, m: 1 }, cap: 80, dims: '2,4 × 1,65 × 2,9 m', drain: DRAIN },
    'mini-wit': { name: 'Mini Wit', img: ['mini-wit.jpg', 'interieur-wasbak.jpg'], day: 260, wk: 295, lay: { f: 1, m: 1 }, cap: 80, dims: '2,4 × 1,65 × 2,9 m', drain: DRAIN, extra: { 'Toiletten': 'Met vermalers' } },
    'mini-vacuum': { name: 'Mini Vacuüm', img: ['mini-vacuum.jpg'], day: null, lay: { f: 1, m: 1 }, cap: 80, dims: '2,4 × 1,65 × 2,9 m', drain: 'Geen afvoer nodig, alles compleet' },
    'plaszuil': { name: 'Plaszuil', img: ['plaszuil.png'], contain: true, day: 60, lay: { u: 4 }, cap: 0, dims: 'Mobiel urinoir', drain: 'Geen aansluiting nodig', noBase: true, extra: { 'Privacy': 'Hoge scheidingswanden', 'Gebruik': '4 heren tegelijk, kortere rijen, geen wildplassen' } },
    'type-a': { name: 'Type A', img: ['type-a.jpg'], day: 275, wk: 305, lay: { f: 2, m: 1, u: 2 }, cap: 200, dims: '3,6 × 2,2 × 2,9 m', drain: DRAIN, km: '€0,90' },
    'wit-type-a': { name: 'Wit Type A', img: ['wit-type-a.jpg'], day: 300, wk: 325, lay: { f: 2, m: 1, u: 2 }, cap: 200, dims: '3,6 × 2,2 × 2,9 m', drain: DRAIN },
    'type-a-grey': { name: 'Type A Grey Edition', img: ['type-a-grey.jpg'], day: 325, wk: 375, lay: { f: 2, m: 1, u: 2 }, cap: 200, dims: '3,6 × 2,5 × 2,9 m', drain: DRAIN },
    'type-b': { name: 'Type B Deluxe', img: ['type-b-deluxe.jpg'], day: 350, wk: 385, lay: { f: 3, m: 1, u: 3 }, cap: 300, dims: '5 × 2,2 × 2,9 m', drain: DRAIN },
    'event': { name: 'Event', img: ['event.jpg', 'event-2.jpg'], day: 450, wk: 495, lay: { f: 6, m: 3, u: 4 }, cap: 600, dims: '3,6 × 2,5 × 2,9 m', drain: DRAIN, extra: { 'Voorzien van': '4 fonteintjes met spiegel, 2 elektrische handdrogers en zeepautomaat' } }
  };
  Object.keys(P).forEach(function (k) { P[k].id = k; });

  /* The four hero services */
  var SVC = [
    { key: 'vip', vars: [['vip-hout', 'Hout'], ['vip-grijs', 'Grijs']], feat: true, badge: 'Meest gekozen', fits: ['300', 'big'],
      kicker: 'VIP serie', title: 'VIP Hout', tag: 'Hotelgevoel op uw feest. Antraciet, warm hout, led en design meubels.',
      ben: [['i-users', 'Tot 300 gasten'], ['i-led', 'Ledverlichting'], ['i-eco', 'Waterloze urinoirs'], ['i-sofa', 'Design interieur']],
      views: ['Interieur', 'Buiten', 'Wastafel'] },
    { key: 'miva', vars: [['miva', '']], badge: 'Nieuw 2025', fits: ['access'],
      kicker: 'Toegankelijk', title: 'MIVA Toilet', tag: 'Rolstoeltoegankelijk via een antislip oprijplaat. Geen afvoer nodig.',
      ben: [['i-wheel', 'Rolstoel&shy;toegankelijk'], ['i-drop', 'Geen afvoer nodig'], ['i-check', 'Eisen anno 2025']],
      views: ['Buiten', 'Binnen'] },
    { key: 'mini', vars: [['mini-grijs', 'Grijs'], ['mini-hout', 'Hout'], ['mini-wit', 'Wit'], ['mini-vacuum', 'Vacuüm']], fits: ['80'],
      kicker: 'Mini serie', title: 'Mini', tag: 'Compact en toch luxe. Perfect voor tuinfeesten en verjaardagen.',
      ben: [['i-users', 'Tot 80 gasten'], ['i-sofa', 'Dames &amp; heren'], ['i-drop', 'Vacuüm: zonder afvoer']],
      views: ['Buiten', 'Binnen'] },
    { key: 'plaszuil', vars: [['plaszuil', '']], fits: ['big', '300'], addon: true,
      kicker: 'Aanvulling', title: 'Plaszuil', tag: 'Vier heren tegelijk. Kortere rijen bij de toiletwagen en geen wildplassen.',
      ben: [['i-users', '4 tegelijk'], ['i-plug', 'Geen aansluiting'], ['i-eco', 'Zonder water']],
      views: [] }
  ];
  var MORE = ['type-a', 'wit-type-a', 'type-a-grey', 'type-b', 'vip-grijs', 'event'];

  function layHTML(lay) {
    var out = '', map = { f: ['i-f', 'dames'], m: ['i-m', 'heren'], u: ['i-u', 'urinoir'], a: ['i-a', 'MIVA'] };
    ['f', 'm', 'u', 'a'].forEach(function (k) { for (var i = 0; i < (lay[k] || 0); i++) out += '<i class="lay__' + k + '" title="' + map[k][1] + '"><svg><use href="#' + map[k][0] + '"/></svg></i>'; });
    return out;
  }
  function layText(lay) {
    var t = [];
    if (lay.f) t.push(lay.f + '× dames'); if (lay.m) t.push(lay.m + '× heren'); if (lay.u) t.push(lay.u + '× urinoir'); if (lay.a) t.push('1× MIVA');
    return t.join(' · ');
  }
  function spots(lay) { return (lay.f || 0) + (lay.m || 0) + (lay.u || 0) + (lay.a || 0); }
  function priceHTML(p) {
    return p.day ? '<small>Vanaf</small><b>' + eur(p.day) + '</b><em>per dag, ex btw</em>' : '<small>Prijs</small><b class="sm">Op aanvraag</b><em>vaste prijs in offerte</em>';
  }

  /* ---------- Render services ---------- */
  var grid = $('#svcGrid');
  grid.innerHTML = SVC.map(function (s, si) {
    var p = P[s.vars[s.start || 0][0]];
    var imgs = p.img.map(function (src, i) { return '<img src="' + IMG + src + '" alt="' + esc(p.name) + (i ? ' detail' : '') + '" loading="' + (si < 2 ? 'eager' : 'lazy') + '"' + (i ? ' class="alt"' : '') + '>'; }).join('');
    var views = s.views.length > 1 ? '<div class="sc__views" role="tablist">' + s.views.map(function (v, i) { return '<button type="button" class="' + (i ? '' : 'is-on') + '" data-view="' + i + '">' + v + '</button>'; }).join('') + '</div>' : '';
    var vars = s.vars.length > 1 ? '<div class="sc__vars"><span>Uitvoering</span>' + s.vars.map(function (v, i) { return '<button type="button" class="sw sw--' + v[1].toLowerCase().replace('ü', 'u') + ((s.start || 0) === i ? ' is-on' : '') + '" data-var="' + v[0] + '">' + v[1] + '</button>'; }).join('') + '</div>' : '';
    var capW = p.cap ? Math.min(100, Math.round(p.cap / 3)) : 0;
    return '<article class="sc' + (s.feat ? ' sc--feat' : '') + (s.addon ? ' sc--addon' : '') + '" data-key="' + s.key + '" data-fits="' + s.fits.join(' ') + '" data-id="' + p.id + '">' +
      '<div class="sc__media' + (p.contain ? ' sc__media--contain' : '') + '">' + imgs +
        (s.badge ? '<span class="sc__badge' + (s.feat ? ' sc__badge--gold' : '') + '">' + (s.feat ? '<svg><use href="#i-star"/></svg>' : '') + s.badge + '</span>' : '') +
        '<span class="sc__fit">Past bij u</span>' + views +
      '</div>' +
      '<div class="sc__body">' +
        '<p class="sc__kicker">' + s.kicker + '</p>' +
        '<div class="sc__top"><h3 class="sc__title">' + (s.key === 'mini' || s.key === 'vip' ? esc(p.name) : s.title) + '</h3><div class="sc__price">' + priceHTML(p) + '</div></div>' +
        '<p class="sc__tag">' + s.tag + '</p>' +
        '<ul class="sc__ben">' + s.ben.map(function (b) { return '<li><svg><use href="#' + b[0] + '"/></svg><span>' + b[1] + '</span></li>'; }).join('') + '</ul>' +
        '<div class="sc__plan"><span class="sc__planl">Indeling · <b>' + spots(p.lay) + '</b> ' + (spots(p.lay) === 1 ? 'plaats' : 'plaatsen') + '</span><div class="lay">' + layHTML(p.lay) + '</div>' +
          (p.cap ? '<div class="cap"><i style="width:' + capW + '%"></i></div><span class="cap__l">Capaciteit tot ca. <b>' + p.cap + '</b> gasten</span>' : '<span class="cap__l cap__l--alt">' + (s.key === 'miva' ? 'Naast elke andere wagen te combineren' : 'Ideaal naast een toiletwagen bij grote groepen') + '</span>') +
        '</div>' + vars +
        '<div class="sc__btns"><button type="button" class="btn btn--line" data-details>Details</button><button type="button" class="btn btn--oak" data-add-card>Offerte aanvragen</button></div>' +
      '</div></article>';
  }).join('');

  /* variant switch + view switch */
  grid.addEventListener('click', function (e) {
    var card = e.target.closest('.sc'); if (!card) return;
    var sw = e.target.closest('[data-var]');
    if (sw) {
      var p = P[sw.dataset.var];
      card.dataset.id = p.id;
      $$('[data-var]', card).forEach(function (b) { b.classList.toggle('is-on', b === sw); });
      var media = $('.sc__media', card);
      $$('img', media).forEach(function (im) { im.remove(); });
      media.insertAdjacentHTML('afterbegin', p.img.map(function (src, i) { return '<img src="' + IMG + src + '" alt="' + esc(p.name) + '"' + (i ? ' class="alt"' : '') + '>'; }).join(''));
      $$('[data-view]', card).forEach(function (b, i) { b.classList.toggle('is-on', !i); b.hidden = i >= p.img.length; });
      $('.sc__title', card).textContent = p.name;
      $('.sc__price', card).innerHTML = priceHTML(p);
      return;
    }
    var v = e.target.closest('[data-view]');
    if (v) {
      var n = +v.dataset.view, ims = $$('.sc__media img', card);
      ims.forEach(function (im, i) { im.classList.toggle('alt', i !== n); });
      $$('[data-view]', card).forEach(function (b) { b.classList.toggle('is-on', b === v); });
      return;
    }
    if (e.target.closest('[data-details]')) return openModal(card.dataset.id);
    if (e.target.closest('[data-add-card]')) { addToCart(card.dataset.id); openCart(); }
  });

  /* Fit filter */
  function setFit(f) {
    $$('[data-fit]').forEach(function (c) { c.classList.toggle('is-on', c.dataset.fit === f); });
    $$('.sc').forEach(function (c) {
      var hit = f === 'all' || c.dataset.fits.split(' ').indexOf(f) > -1;
      c.classList.toggle('is-dim', !hit); c.classList.toggle('is-hit', hit && f !== 'all');
    });
    $$('.mc').forEach(function (c) {
      var cap = +c.dataset.cap, hit = f === 'all' || (f === '80' && cap <= 200) || (f === '300' && cap >= 200 && cap <= 300) || (f === 'big' && cap >= 300);
      if (f === 'access') hit = false;
      c.classList.toggle('is-dim', !hit);
    });
  }
  $$('[data-fit]').forEach(function (c) { c.addEventListener('click', function () { setFit(c.dataset.fit); }); });

  /* More row */
  $('#moreRow').innerHTML = MORE.map(function (id) {
    var p = P[id];
    return '<article class="mc" data-cap="' + p.cap + '" data-id="' + id + '">' +
      '<button type="button" class="mc__img" data-mdet aria-label="Details ' + esc(p.name) + '"><img src="' + IMG + p.img[0] + '" alt="' + esc(p.name) + '" loading="lazy"></button>' +
      '<div class="mc__b"><h4>' + esc(p.name) + '</h4><p>' + spots(p.lay) + ' plaatsen · tot ca. ' + p.cap + ' gasten</p>' +
      '<div class="mc__f"><span><small>Vanaf</small> ' + eur(p.day) + '</span><button type="button" class="mc__add" data-madd aria-label="' + esc(p.name) + ' op offertelijst"><svg><use href="#i-plus"/></svg></button></div></div></article>';
  }).join('');
  $('#moreRow').addEventListener('click', function (e) {
    var c = e.target.closest('.mc'); if (!c) return;
    if (e.target.closest('[data-madd]')) { addToCart(c.dataset.id); openCart(); }
    else if (e.target.closest('[data-mdet]')) openModal(c.dataset.id);
  });

  /* ---------- Details modal ---------- */
  var modal = $('#modal'), lastFocus;
  function openModal(id) {
    var p = P[id]; lastFocus = document.activeElement;
    $('#mGal').innerHTML = '<div class="mg__main' + (p.contain ? ' mg__main--contain' : '') + '"><img id="mgImg" src="' + IMG + p.img[0] + '" alt="' + esc(p.name) + '"></div>' +
      (p.img.length > 1 ? '<div class="mg__th">' + p.img.map(function (s, i) { return '<button type="button" class="' + (i ? '' : 'is-on') + '" data-src="' + s + '"><img src="' + IMG + s + '" alt=""></button>'; }).join('') + '</div>' : '');
    var sp = { 'Indeling': layText(p.lay), 'Capaciteit': p.cap ? 'Tot ca. ' + p.cap + ' gasten' : (id === 'miva' ? 'Rolstoeltoegankelijk' : 'Aanvulling op een toiletwagen'), 'Afmetingen': p.dims, 'Afvoer': p.drain };
    if (!p.noBase) Object.keys(BASE).forEach(function (k) { sp[k] = BASE[k]; });
    if (p.extra) Object.keys(p.extra).forEach(function (k) { sp[k] = p.extra[k]; });
    sp['Vervoer'] = (p.km || '€1') + ' per gereden km vanaf Boxtel, ex btw';
    $('#mBody').innerHTML = '<p class="eyebrow">Toiletwagen</p><h3 id="mTitle">' + esc(p.name) + '</h3>' +
      '<div class="m__prices">' + (p.day ? '<div><small>Dagprijs</small><b>' + eur(p.day) + '</b></div><div><small>Weekendprijs</small><b>' + (p.wk ? eur(p.wk) : '–') + '</b></div>' : '<div><small>Prijs</small><b>Op aanvraag</b></div>') + '<p>Alle prijzen ex btw</p></div>' +
      '<div class="lay lay--lg">' + layHTML(p.lay) + '</div>' +
      '<dl class="m__spec">' + Object.keys(sp).map(function (k) { return '<div><dt>' + k + '</dt><dd>' + esc(sp[k]) + '</dd></div>'; }).join('') + '</dl>' +
      '<div class="m__btns"><button type="button" class="btn btn--oak btn--block" data-madd2="' + id + '">Zet op offertelijst <svg><use href="#i-arrow"/></svg></button><a class="btn btn--line btn--block" href="https://wa.me/31623392443?text=' + encodeURIComponent('Hallo, ik heb een vraag over de ' + p.name + '.') + '" target="_blank" rel="noopener"><svg><use href="#i-wa"/></svg>Vraag via WhatsApp</a></div>';
    modal.hidden = false; document.body.classList.add('lock');
    requestAnimationFrame(function () { modal.classList.add('is-open'); $('.modal__x', modal).focus(); });
  }
  function closeModal() { modal.classList.remove('is-open'); setTimeout(function () { modal.hidden = true; if (cart.hidden) document.body.classList.remove('lock'); }, 250); if (lastFocus) lastFocus.focus(); }
  modal.addEventListener('click', function (e) {
    if (e.target.closest('[data-close]')) return closeModal();
    var t = e.target.closest('[data-src]');
    if (t) { $('#mgImg').src = IMG + t.dataset.src; $$('[data-src]', modal).forEach(function (b) { b.classList.toggle('is-on', b === t); }); }
    var a = e.target.closest('[data-madd2]');
    if (a) { addToCart(a.dataset.madd2); closeModal(); setTimeout(openCart, 260); }
  });

  /* ---------- Quote list (side cart) ---------- */
  var cart = $('#cart'), items = [];
  try { items = JSON.parse(localStorage.getItem('twb3-cart') || '[]').filter(function (i) { return P[i.id]; }); } catch (e) { items = []; }
  var target = 150;
  function save() { try { localStorage.setItem('twb3-cart', JSON.stringify(items)); } catch (e) {} }
  function addToCart(id) {
    var it = items.filter(function (i) { return i.id === id; })[0];
    if (it) it.qty++; else items.push({ id: id, qty: 1 });
    save(); renderCart(); toast(P[id].name + ' staat op uw offertelijst');
  }
  function renderCart() {
    var n = items.reduce(function (a, i) { return a + i.qty; }, 0);
    $$('.js-count').forEach(function (b) { b.textContent = n; b.hidden = !n; });
    var total = 0, cap = 0, ask = false;
    $('#cartItems').innerHTML = items.length ? items.map(function (i) {
      var p = P[i.id]; if (p.day) total += p.day * i.qty; else ask = true; cap += p.cap * i.qty;
      return '<div class="ci" data-id="' + i.id + '"><div class="ci__img' + (p.contain ? ' ci__img--c' : '') + '"><img src="' + IMG + p.img[0] + '" alt=""></div>' +
        '<div class="ci__b"><b>' + esc(p.name) + '</b><small>' + layText(p.lay) + '</small><div class="ci__row"><div class="qty"><button type="button" data-q="-1" aria-label="Minder"><svg><use href="#i-minus"/></svg></button><span>' + i.qty + '</span><button type="button" data-q="1" aria-label="Meer"><svg><use href="#i-plus"/></svg></button></div><span class="ci__p">' + (p.day ? eur(p.day * i.qty) : 'Op aanvraag') + '</span></div></div>' +
        '<button type="button" class="ci__rm" data-rm aria-label="Verwijder"><svg><use href="#i-x"/></svg></button></div>';
    }).join('') : '<div class="cart__empty"><svg><use href="#i-list"/></svg><p>Uw offertelijst is nog leeg.</p><a href="#diensten" class="btn btn--line btn--sm" data-close-cart>Bekijk de toiletwagens</a></div>';
    $('#cartTotal').textContent = eur(total) + (ask ? ' +' : '');

    /* capacity meter vs expected guests */
    var pct = Math.min(100, Math.round(cap / target * 100));
    var msg = !items.length ? 'Kies een wagen en wij rekenen mee.' :
      cap >= target ? '<b>Goed geregeld.</b> Uw lijst dekt ca. ' + cap + ' gasten (u verwacht ' + target + ').' :
      'Nog ca. <b>' + (target - cap) + ' gasten</b> zonder toilet. Voeg een wagen of Plaszuil toe.';
    $('#cartMeter').innerHTML = '<div class="meter__t"><span>' + msg + '</span><label>Gasten <input type="number" id="cartGuests" min="1" value="' + target + '"></label></div><div class="meter"><i style="width:' + (items.length ? pct : 0) + '%" class="' + (cap >= target ? 'ok' : '') + '"></i></div>';

    /* upsells */
    var has = function (id) { return items.some(function (i) { return i.id === id; }); };
    var ups = [];
    if (!has('plaszuil')) ups.push(['plaszuil', 'Kortere rijen bij drukte']);
    if (!has('miva')) ups.push(['miva', 'Voor gasten in een rolstoel']);
    if (cap < target && !has('vip-hout')) ups.push(['vip-hout', 'Meest gekozen, tot 300 gasten']);
    else if (has('vip-hout')) ups.push(['vip-hout', 'Tweede identieke VIP Hout']);
    if (!has('mini-hout') && ups.length < 3) ups.push(['mini-hout', 'Extra wagen bij de dansvloer']);
    $('#cartUps').innerHTML = ups.slice(0, 3).map(function (u) {
      var p = P[u[0]];
      return '<div class="up"><div class="up__img' + (p.contain ? ' up__img--c' : '') + '"><img src="' + IMG + p.img[0] + '" alt=""></div><div class="up__b"><b>' + esc(p.name) + '</b><small>' + u[1] + '</small><span>' + (p.day ? '+ ' + eur(p.day) : 'Op aanvraag') + '</span></div><button type="button" class="up__add" data-up="' + u[0] + '" aria-label="' + esc(p.name) + ' toevoegen"><svg><use href="#i-plus"/></svg></button></div>';
    }).join('');
    renderPicked();
  }
  $('#cart').addEventListener('click', function (e) {
    if (e.target.closest('[data-close-cart]')) { closeCart(); return; }
    var ci = e.target.closest('.ci');
    var q = e.target.closest('[data-q]');
    if (q && ci) { items.forEach(function (i) { if (i.id === ci.dataset.id) i.qty = Math.max(1, i.qty + +q.dataset.q); }); save(); renderCart(); }
    if (e.target.closest('[data-rm]') && ci) { items = items.filter(function (i) { return i.id !== ci.dataset.id; }); save(); renderCart(); }
    var u = e.target.closest('[data-up]');
    if (u) addToCart(u.dataset.up);
  });
  $('#cart').addEventListener('change', function (e) {
    if (e.target.id === 'cartGuests') { target = Math.max(1, +e.target.value || 1); $('#fGuests').value = target; renderCart(); }
  });
  function openCart() { cart.hidden = false; document.body.classList.add('lock'); requestAnimationFrame(function () { cart.classList.add('is-open'); }); }
  function closeCart() { cart.classList.remove('is-open'); setTimeout(function () { cart.hidden = true; if (modal.hidden) document.body.classList.remove('lock'); }, 350); }
  $$('[data-open-cart]').forEach(function (b) { b.addEventListener('click', openCart); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (!modal.hidden) closeModal(); else if (!cart.hidden) closeCart(); } });

  /* Picked list inside quote form */
  function renderPicked() {
    var box = $('#qPicked');
    if (!items.length) { box.innerHTML = '<span class="qform__empty">Nog geen wagen gekozen. <a href="#diensten">Bekijk de toiletwagens</a> of laat ons adviseren.</span>'; return; }
    box.innerHTML = '<span class="qform__pl">Op uw lijst</span>' + items.map(function (i) { return '<span class="pill">' + (i.qty > 1 ? i.qty + '× ' : '') + esc(P[i.id].name) + '</span>'; }).join('') + '<button type="button" class="pill pill--edit" data-open-cart2>Wijzig</button>';
  }
  $('#qPicked').addEventListener('click', function (e) { if (e.target.closest('[data-open-cart2]')) openCart(); });

  /* ---------- Hero quick form ---------- */
  $('#quick').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, g = +f.guests.value;
    target = g; $('#fGuests').value = g; $('#fEvent').value = f.event.value; if (f.date.value) $('#fDate').value = f.date.value;
    setFit(g <= 80 ? '80' : g <= 300 ? '300' : 'big');
    renderCart();
    $('#diensten').scrollIntoView({ behavior: 'smooth' });
    toast('Ons advies voor ' + f.guests.options[f.guests.selectedIndex].text.toLowerCase() + ' gasten staat gemarkeerd');
  });

  /* Event type cards */
  $('#evGrid').addEventListener('click', function (e) {
    var c = e.target.closest('.evc'); if (!c) return;
    $('#fEvent').value = c.dataset.ev;
    var rec = c.dataset.rec;
    setFit(rec === 'mini' ? '80' : rec === 'plaszuil' ? 'big' : '300');
    $('#diensten').scrollIntoView({ behavior: 'smooth' });
    toast('Advies voor ' + c.dataset.ev.toLowerCase() + ' staat gemarkeerd');
  });

  /* Quote form */
  $('#qform').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, bad = $$('[required]', f).filter(function (i) { return !i.value.trim(); });
    $$('.fld', f).forEach(function (l) { l.classList.remove('is-err'); });
    if (bad.length) { bad.forEach(function (i) { i.closest('.fld').classList.add('is-err'); }); bad[0].focus(); return; }
    $('#qOk').hidden = false; f.classList.add('is-done');
  });
  $('#fGuests').addEventListener('change', function (e) { target = Math.max(1, +e.target.value || 150); renderCart(); });

  /* ---------- Toast ---------- */
  var tt;
  function toast(msg) { var t = $('#toast'); t.innerHTML = '<svg><use href="#i-check"/></svg>' + esc(msg); t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('is-on'); }, 2600); }

  /* ---------- Header ---------- */
  var hdr = $('#hdr');
  var onScroll = function () { hdr.classList.toggle('is-scrolled', window.scrollY > 10); document.body.classList.toggle('past-hero', window.scrollY > 520); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  var burger = $('.hdr__burger');
  burger.addEventListener('click', function () { var o = hdr.classList.toggle('nav-open'); burger.setAttribute('aria-expanded', o); });
  $$('#nav a').forEach(function (a) { a.addEventListener('click', function () { hdr.classList.remove('nav-open'); burger.setAttribute('aria-expanded', false); }); });

  /* ---------- Reveal ---------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    $$('.sec-head, .sc, .mc, .evc, .steps__list li, .revc, .luxe__list li, .incl, .faq details, .area__map').forEach(function (el, i) { el.classList.add('rv'); el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  }

  /* ---------- Service area map + checker ---------- */
  var CITY = {
    'Boxtel': [51.591, 5.329, 0], "'s-Hertogenbosch": [51.697, 5.304, 12], 'Den Bosch': [51.697, 5.304, 12], 'Vught': [51.653, 5.290, 9], 'Oisterwijk': [51.579, 5.195, 10], 'Sint-Michielsgestel': [51.642, 5.353, 8], 'Schijndel': [51.623, 5.432, 9], 'Best': [51.507, 5.390, 14], 'Eindhoven': [51.441, 5.478, 25], 'Tilburg': [51.556, 5.091, 22], 'Waalwijk': [51.683, 5.070, 25], 'Veghel': [51.617, 5.549, 18], 'Uden': [51.661, 5.619, 25], 'Oss': [51.765, 5.518, 28], 'Helmond': [51.481, 5.661, 35], 'Breda': [51.589, 4.776, 50], 'Nijmegen': [51.842, 5.853, 50], 'Venlo': [51.370, 6.172, 70], 'Arnhem': [51.985, 5.899, 70], 'Utrecht': [52.091, 5.122, 60], 'Roosendaal': [51.531, 4.465, 70], 'Bergen op Zoom': [51.495, 4.291, 80], 'Dordrecht': [51.813, 4.690, 65], 'Rotterdam': [51.924, 4.478, 85], 'Den Haag': [52.070, 4.300, 105], 'Amsterdam': [52.370, 4.895, 100], 'Maastricht': [50.851, 5.691, 105], 'Zwolle': [52.517, 6.083, 140], 'Groningen': [53.219, 6.567, 230], 'Antwerpen': [51.219, 4.402, 85], 'Turnhout': [51.322, 4.945, 50], 'Hasselt': [50.930, 5.338, 85], 'Brussel': [50.850, 4.352, 125], 'Gent': [51.054, 3.717, 140], 'Leuven': [50.880, 4.700, 115], 'Düsseldorf': [51.228, 6.774, 110], 'Keulen': [50.938, 6.960, 140], 'Aken': [50.776, 6.084, 125]
  };
  $('#cities').innerHTML = Object.keys(CITY).map(function (c) { return '<option value="' + esc(c) + '">'; }).join('');
  var map, hitMarker;
  function initMap() {
    if (!window.L || map) return;
    var home = [51.591, 5.329];
    map = L.map('map', { scrollWheelZoom: false, zoomControl: true, attributionControl: true }).setView([51.75, 5.4], 7);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>', maxZoom: 18 }).addTo(map);
    L.circle(home, { radius: 230000, color: '#b98a5a', weight: 1, opacity: .4, fillColor: '#d9b48a', fillOpacity: .10, dashArray: '4 6' }).addTo(map);
    L.circle(home, { radius: 130000, color: '#9c6b3c', weight: 1, opacity: .5, fillColor: '#c99665', fillOpacity: .14 }).addTo(map);
    L.circle(home, { radius: 50000, color: '#1f2124', weight: 1.5, fillColor: '#8a5a2e', fillOpacity: .22 }).addTo(map);
    var homeIcon = L.divIcon({ className: 'mk-home', html: '<span></span><b>Boxtel · depot</b>', iconSize: [16, 16], iconAnchor: [8, 8] });
    L.marker(home, { icon: homeIcon }).addTo(map);
    ['Eindhoven', 'Tilburg', 'Breda', 'Nijmegen', 'Utrecht', 'Rotterdam', 'Amsterdam', 'Antwerpen', 'Brussel', 'Düsseldorf', 'Keulen', 'Maastricht'].forEach(function (c) {
      L.circleMarker([CITY[c][0], CITY[c][1]], { radius: 3.5, color: '#1f2124', weight: 1, fillColor: '#fff', fillOpacity: 1 }).bindTooltip(c, { direction: 'top', offset: [0, -4] }).addTo(map);
    });
  }
  if ('IntersectionObserver' in window) {
    var mio = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { initMap(); mio.disconnect(); } }, { rootMargin: '300px' });
    mio.observe($('#map'));
  } else initMap();

  $('#check').addEventListener('submit', function (e) {
    e.preventDefault();
    var q = $('#checkIn').value.trim(), out = $('#checkOut');
    if (!q) return;
    var key = Object.keys(CITY).filter(function (c) { return c.toLowerCase() === q.toLowerCase(); })[0] ||
              Object.keys(CITY).filter(function (c) { return c.toLowerCase().indexOf(q.toLowerCase()) === 0; })[0];
    if (key) {
      var c = CITY[key];
      out.innerHTML = '<svg><use href="#i-check"/></svg><span><b>Ja, wij leveren in ' + esc(key) + '.</b> ' + (c[2] ? 'Ca. ' + c[2] + ' km vanaf ons depot in Boxtel. Vervoer: €1 per gereden km ex btw.' : 'Dit is onze thuisbasis.') + '</span>';
      $('#fCity').value = key;
      if (map) { if (hitMarker) map.removeLayer(hitMarker); hitMarker = L.marker([c[0], c[1]], { icon: L.divIcon({ className: 'mk-hit', html: '<span></span>', iconSize: [22, 22], iconAnchor: [11, 11] }) }).addTo(map); map.flyTo([c[0], c[1]], 9, { duration: .8 }); }
    } else {
      out.innerHTML = '<svg><use href="#i-pin"/></svg><span><b>Wij leveren in heel NL, BE en DE.</b> Vul ' + esc(q) + ' in bij uw offerte, dan rekenen wij de vervoerskosten voor u uit.</span>';
      $('#fCity').value = q;
    }
    out.classList.add('is-on');
  });

  renderCart();
})();
