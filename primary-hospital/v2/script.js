/* Primary Hospital — CRO homepage concept, Design 2 */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var IMG = function (id, w, h) { return 'https://images.unsplash.com/photo-' + id + '?w=' + (w || 700) + (h ? '&h=' + h : '') + '&q=70&auto=format&fit=crop'; };
  var money = function (n) { return '$' + (Math.round(n * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- catalog ---------- */
  var SERVICES = [
    { id: 'consult', name: 'General Consultation', price: 49, from: false, mins: 20, img: '1581056771107-24ca5f033842', cat: 'everyday', tag: 'Most booked', hot: true, desc: 'See a family doctor for any health concern — coughs, pains, rashes, prescriptions and advice.' },
    { id: 'check', name: 'Annual Health Check', price: 129, mins: 60, img: '1631815588090-d4bfec5b1ccb', cat: 'checks', tag: 'Best value', desc: 'Head-to-toe check with blood tests, heart and blood pressure, plus a clear action plan.' },
    { id: 'lab', name: 'Lab Tests & Blood Work', price: 29, from: true, mins: 10, img: '1579154204601-01588f351e67', cat: 'tests', desc: 'Quick, gentle blood draws in our own lab. Most results in your app within 24 hours.' },
    { id: 'vax', name: 'Vaccinations', price: 25, from: true, mins: 15, img: '1576765608535-5f04d1e3f289', cat: 'tests family', desc: 'Flu, travel, childhood and adult vaccines — with a digital vaccine record.' },
    { id: 'chronic', name: 'Chronic Care', price: 69, mins: 30, img: '1584982751601-97dcc096659c', cat: 'everyday', desc: 'Ongoing support for blood pressure, diabetes, asthma and thyroid — one doctor who knows you.' },
    { id: 'women', name: "Women's Health", price: 79, mins: 30, img: '1584515933487-779824d29309', cat: 'checks family', desc: 'Pap smears, contraception, pregnancy care and menopause advice in a private, calm setting.' },
    { id: 'child', name: 'Child & Family Visit', price: 45, mins: 20, img: '1532938911079-1b06ac7ceec7', cat: 'family everyday', desc: 'Gentle care for babies, kids and teens — growth checks, fevers, school forms and more.' },
    { id: 'imaging', name: 'X-ray & Ultrasound', price: 59, from: true, mins: 20, img: '1588776814546-1ffcf47267a5', cat: 'tests', desc: 'On-site imaging with same-day reports, so you don’t need a second trip somewhere else.' },
    { id: 'video', name: 'Video Visit', price: 35, mins: 15, img: '1576091160399-112ba8d25d1d', cat: 'online everyday', tag: 'From home', desc: 'Talk to a doctor from your phone in minutes. Prescriptions sent to your pharmacy.' }
  ];
  var EXTRA = {
    essential: { name: 'Essential Check', price: 99, mins: 45, img: '1631815588090-d4bfec5b1ccb' },
    complete: { name: 'Complete Health', price: 189, mins: 75, img: '1579154204601-01588f351e67' },
    executive: { name: 'Executive Plus', price: 349, mins: 120, img: '1588776814546-1ffcf47267a5' },
    member: { name: 'Primary Plus membership', price: 29, per: '/mo', img: '1631248055158-edec7a3c072b' },
    vitd: { name: 'Vitamin D test', price: 19, mins: 5, img: '1579154204601-01588f351e67', why: 'Low energy? Most common deficiency' },
    ecg: { name: 'ECG heart check', price: 35, mins: 10, img: '1584982751601-97dcc096659c', why: 'Recommended over age 40' },
    flu: { name: 'Flu shot', price: 25, mins: 5, img: '1576765608535-5f04d1e3f289', why: 'Flu season — protect yourself' },
    nutri: { name: 'Nutrition consult', price: 39, mins: 20, img: '1631217868264-e5b90bb7e133', why: 'Turn results into a plan' },
    thyroid: { name: 'Thyroid panel', price: 24, mins: 5, img: '1579154204601-01588f351e67', why: 'Done with the same blood draw' }
  };
  var CATALOG = {};
  SERVICES.forEach(function (s) { CATALOG[s.id] = s; });
  Object.keys(EXTRA).forEach(function (k) { EXTRA[k].id = k; CATALOG[k] = EXTRA[k]; });
  var UPSELL_ORDER = {
    consult: ['vitd', 'flu', 'ecg'], check: ['ecg', 'vitd', 'nutri'], lab: ['vitd', 'thyroid', 'consult'],
    vax: ['flu', 'consult', 'vitd'], essential: ['ecg', 'vitd', 'nutri'], complete: ['nutri', 'flu', 'member'],
    executive: ['nutri', 'flu', 'member'], video: ['lab', 'vitd', 'member'], 'default': ['vitd', 'ecg', 'flu', 'nutri', 'thyroid']
  };
  var GOAL = 150;
  var couple = false;

  /* ---------- render services (index list + preview) ---------- */
  var INC = {
    consult: ['20-min unhurried visit', 'Prescriptions sent to your pharmacy', 'Free message follow-up'],
    check: ['Full physical exam', 'Blood panel & heart check', 'Personal action plan'],
    lab: ['Gentle blood draw on site', 'Results in app in 24 hrs', 'Doctor reviews every result'],
    vax: ['Flu, travel & childhood vaccines', 'Digital vaccine record', 'Walk-ins welcome'],
    chronic: ['Same doctor every visit', 'Medication reviews', 'Home monitoring plan'],
    women: ['Private, calm room', 'Female doctors available', 'Contraception & pregnancy care'],
    child: ['Child-friendly room', 'Growth & development checks', 'School & sports forms'],
    imaging: ['On-site X-ray & ultrasound', 'Same-day report', 'No second trip needed'],
    video: ['See a doctor from home', 'Usually within 15 min', 'Prescriptions & sick notes']
  };
  var grid = $('#svcGrid');
  grid.innerHTML = SERVICES.map(function (s, i) {
    return '<li class="row' + (i === 0 ? ' is-active' : '') + '" data-cat="' + s.cat + '" data-id="' + s.id + '" tabindex="0">' +
      '<span class="row__n">' + String(i + 1).padStart(2, '0') + '</span>' +
      '<span class="row__name">' + s.name + (s.tag ? '<em>' + s.tag + '</em>' : '') + '</span>' +
      '<span class="row__min">' + s.mins + ' min</span>' +
      '<span class="row__price">' + (s.from ? '<small>from</small>' : '') + money(s.price) + '</span>' +
      '<button class="row__add" data-add="' + s.id + '" data-quiet aria-label="Add ' + s.name + ' to visit">+</button>' +
      '<div class="row__more"><img src="' + IMG(s.img, 700, 420) + '" alt="" loading="lazy"><p>' + s.desc + '</p><button class="btn btn--blue btn--sm" data-book data-svc="' + s.id + '">Book ' + s.name + '</button></div>' +
      '</li>';
  }).join('');
  var pvId = 'consult';
  function preview(id) {
    var s = CATALOG[id]; if (!s || id === pvId && $('#pvName').textContent === s.name) return;
    pvId = id;
    $$('.row', grid).forEach(function (r) { r.classList.toggle('is-active', r.dataset.id === id); });
    var img = $('#pvImg');
    var apply = function () {
      img.src = IMG(s.img, 900, 700);
      $('#pvName').textContent = s.name; $('#pvDesc').textContent = s.desc;
      $('#pvTag').textContent = (s.from ? 'from ' : '') + money(s.price) + ' · ' + s.mins + ' min';
      $('#pvInc').innerHTML = (INC[id] || []).map(function (t) { return '<li>' + t + '</li>'; }).join('');
      $('#pvAdd').dataset.add = id; $('#pvBook').dataset.svc = id;
      renderAdded();
    };
    if (window.gsap && !reduce) gsap.to('#svcPreview .sx__img img, #svcPreview .sx__body', { opacity: 0, y: 8, duration: .18, onComplete: function () { apply(); gsap.to('#svcPreview .sx__img img, #svcPreview .sx__body', { opacity: 1, y: 0, duration: .35 }); } });
    else apply();
  }
  $('#pvAdd').setAttribute('data-add', 'consult'); $('#pvBook').setAttribute('data-book', ''); $('#pvBook').dataset.svc = 'consult';
  grid.addEventListener('mouseover', function (e) { var r = e.target.closest('.row'); if (r && window.innerWidth > 900) preview(r.dataset.id); });
  grid.addEventListener('focusin', function (e) { var r = e.target.closest('.row'); if (r) preview(r.dataset.id); });
  grid.addEventListener('click', function (e) { var r = e.target.closest('.row'); if (r && !e.target.closest('button')) preview(r.dataset.id); });
  // set initial preview content
  (function () { var s = CATALOG.consult; $('#pvTag').textContent = money(s.price) + ' · ' + s.mins + ' min'; $('#pvDesc').textContent = s.desc; $('#pvInc').innerHTML = INC.consult.map(function (t) { return '<li>' + t + '</li>'; }).join(''); })();

  /* filters */
  $$('.filter').forEach(function (f) {
    f.addEventListener('click', function () {
      $$('.filter').forEach(function (b) { b.classList.remove('is-on'); b.setAttribute('aria-selected', 'false'); });
      f.classList.add('is-on'); f.setAttribute('aria-selected', 'true');
      var v = f.dataset.filter, first = null;
      $$('.row', grid).forEach(function (c) {
        var show = v === 'all' || c.dataset.cat.split(' ').indexOf(v) > -1;
        c.classList.toggle('is-hidden', !show);
        if (show && !first) first = c;
        if (show && window.gsap && !reduce) gsap.fromTo(c, { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: .45, ease: 'power3.out' });
      });
      if (first) preview(first.dataset.id);
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
  });

  /* ---------- cart ---------- */
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem('ph_cart') || '[]').filter(function (i) { return CATALOG[i.id]; }); } catch (e) { cart = []; }
  var cartEl = $('#cart'), scrim = $('#scrim'), lastFocus = null;

  function itemPrice(i) { return i.price; }
  function total() { return cart.reduce(function (s, i) { return s + itemPrice(i) * i.qty; }, 0); }
  function save() { try { localStorage.setItem('ph_cart', JSON.stringify(cart)); } catch (e) {} }

  function addItem(id, opts) {
    opts = opts || {};
    var base = CATALOG[id]; if (!base) return;
    var price = base.price, name = base.name, key = id;
    if (couple && ['essential', 'complete', 'executive'].indexOf(id) > -1) { price = Math.round(base.price * 2 * 0.85); name = base.name + ' · for two'; key = id + '-2'; }
    var ex = cart.filter(function (i) { return i.key === key; })[0];
    if (ex) ex.qty++; else cart.push({ key: key, id: id, name: name, price: price, qty: 1 });
    save(); renderCart();
    var btn = $('#cartOpen'); btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump');
    if (opts.silent) return;
    if (!opts.noOpen) openCart(); else toast(name + ' added');
  }

  function renderCart() {
    var list = $('#cartItems'), n = cart.reduce(function (s, i) { return s + i.qty; }, 0), t = total();
    list.innerHTML = cart.map(function (i) {
      var b = CATALOG[i.id];
      return '<li class="citem"><img src="' + IMG(b.img, 160, 160) + '" alt="">' +
        '<div><h4>' + i.name + '</h4><small>' + (b.mins ? b.mins + ' min · ' : '') + (b.per ? 'Billed monthly' : 'Pay online or at clinic') + '</small>' +
        '<div class="qty"><button aria-label="Fewer" data-q="-1" data-k="' + i.key + '">−</button><span>' + i.qty + '</span><button aria-label="More" data-q="1" data-k="' + i.key + '">+</button></div></div>' +
        '<div><p class="citem__price">' + money(i.price * i.qty) + (b.per || '') + '</p><button class="citem__rm" data-rm="' + i.key + '">Remove</button></div></li>';
    }).join('');
    $('#cartEmpty').hidden = cart.length > 0;
    $('#cartTotal').textContent = money(t);
    $('#cartSub').textContent = n ? n + ' item' + (n > 1 ? 's' : '') + ' · ' + money(t) : 'Nothing added yet';
    $('#cartCount').textContent = n;
    $('#cartOpen').classList.toggle('has-items', n > 0);
    $('#cartOpen').setAttribute('aria-label', 'Open your visit, ' + n + ' items');
    $('#cartCheckout').disabled = !n;
    var left = Math.max(0, GOAL - t), pct = Math.min(100, t / GOAL * 100);
    $('#progBar').style.width = pct + '%';
    $('#cartProgress').classList.toggle('is-done', left === 0);
    $('#progText').innerHTML = left === 0 ? '🎉 You’ve unlocked a <strong>free follow-up consult</strong> (worth $49)' : 'Add <strong>' + money(left) + '</strong> more for a <strong>free follow-up consult</strong>';

    // upsells: based on the last item added
    var last = cart.length ? cart[cart.length - 1].id : null;
    var order = (UPSELL_ORDER[last] || []).concat(UPSELL_ORDER['default']);
    var inCart = cart.map(function (i) { return i.id; });
    var picks = order.filter(function (id, ix) { return order.indexOf(id) === ix && inCart.indexOf(id) < 0; }).slice(0, 3);
    $('#upsell').hidden = !cart.length;
    $('#upsellList').innerHTML = picks.map(function (id) {
      var b = CATALOG[id];
      return '<li class="up"><img src="' + IMG(b.img, 360, 220) + '" alt=""><div class="up__txt"><b>' + b.name + '</b><small>' + (b.why || (b.mins ? b.mins + ' min' : 'Popular add-on')) + '</small></div><button class="up__add" data-add="' + id + '" data-quiet>Add · ' + money(b.price) + (b.per || '') + '</button></li>';
    }).join('');
    renderAdded();
  }
  function renderAdded() {
    var inCart = cart.map(function (i) { return i.id; });
    $$('[data-add]').forEach(function (b) {
      if (b.closest('.cart')) return;
      var on = inCart.indexOf(b.dataset.add) > -1;
      b.classList.toggle('is-added', on);
      if (b.classList.contains('row__add')) b.textContent = on ? '✓' : '+';
      else if (b.closest('.plan') || b.id === 'pvAdd') b.innerHTML = on ? '✓ Added' : 'Add to visit';
    });
  }

  function trap(container, e) {
    if (e.key !== 'Tab') return;
    var f = $$('button:not([disabled]),a[href],input,select,textarea', container).filter(function (x) { return x.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function openCart() {
    $('#toast').classList.remove('is-on');
    lastFocus = document.activeElement;
    scrim.hidden = false; requestAnimationFrame(function () { scrim.classList.add('is-on'); cartEl.classList.add('is-on'); });
    cartEl.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
    if (window.__lenis) window.__lenis.stop();
    setTimeout(function () { $('#cartClose').focus(); }, 60);
  }
  function closeCart() {
    scrim.classList.remove('is-on'); cartEl.classList.remove('is-on'); cartEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; if (window.__lenis) window.__lenis.start();
    setTimeout(function () { scrim.hidden = true; }, 400);
    if (lastFocus) lastFocus.focus();
  }
  $('#cartOpen').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  scrim.addEventListener('click', closeCart);
  cartEl.addEventListener('keydown', function (e) { trap(cartEl, e); });
  cartEl.addEventListener('click', function (e) {
    var q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]');
    if (q) { var it = cart.filter(function (i) { return i.key === q.dataset.k; })[0]; it.qty += +q.dataset.q; if (it.qty < 1) cart.splice(cart.indexOf(it), 1); save(); renderCart(); }
    if (rm) { cart = cart.filter(function (i) { return i.key !== rm.dataset.rm; }); save(); renderCart(); }
  });
  $('#cartCheckout').addEventListener('click', function () { closeCart(); setTimeout(function () { openBook({ step: 2 }); }, 250); });

  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-add]');
    if (a) { e.preventDefault(); addItem(a.dataset.add, { noOpen: a.hasAttribute('data-quiet') }); }
  });

  /* ---------- pricing toggle ---------- */
  var pill = $('.toggle__pill');
  function placePill() { var on = $('.toggle__btn.is-on'); if (!on) return; pill.style.width = on.offsetWidth + 'px'; pill.style.transform = 'translateX(' + (on.offsetLeft - 5) + 'px)'; }
  $$('.toggle__btn').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.toggle__btn').forEach(function (x) { x.classList.remove('is-on'); x.setAttribute('aria-pressed', 'false'); });
      b.classList.add('is-on'); b.setAttribute('aria-pressed', 'true'); placePill();
      couple = b.dataset.mode === 'couple';
      $$('[data-price]').forEach(function (el) {
        var base = +el.dataset.price, to = couple ? Math.round(base * 2 * 0.85) : base, from = +el.textContent;
        if (window.gsap && !reduce) { var o = { v: from }; gsap.to(o, { v: to, duration: .6, ease: 'power2.out', onUpdate: function () { el.textContent = Math.round(o.v); } }); }
        else el.textContent = to;
      });
      $$('[data-per]').forEach(function (el) { el.textContent = couple ? '/ two people' : '/ person'; });
    });
  });
  window.addEventListener('resize', placePill); placePill();
  if (document.fonts) document.fonts.ready.then(placePill);

  /* ---------- slots / time ---------- */
  var SLOT_TIMES = ['9:00', '9:45', '10:30', '11:15', '12:00', '13:30', '14:15', '15:00', '15:45', '16:30', '17:15', '18:00', '18:45', '19:30'];
  function fmt(t) { var p = t.split(':'), h = +p[0]; return (h > 12 ? h - 12 : h) + ':' + p[1] + (h >= 12 ? ' PM' : ' AM'); }
  function hoursFor(d) { var g = d.getDay(); return g === 0 ? [10, 14] : g === 6 ? [9, 17] : [8, 20]; }
  function slotsFor(d) {
    var now = new Date(), hrs = hoursFor(d), isToday = d.toDateString() === now.toDateString();
    return SLOT_TIMES.map(function (t, i) {
      var p = t.split(':'), h = +p[0], m = +p[1];
      var inHours = h >= hrs[0] && (h + m / 60) < hrs[1] - .25;
      var past = isToday && (h * 60 + m) <= now.getHours() * 60 + now.getMinutes() + 45;
      var taken = ((d.getDate() * 7 + i * 3) % 5) === 0;
      return { t: t, label: fmt(t), off: !inHours || past || taken, hide: !inHours };
    }).filter(function (s) { return !s.hide; });
  }
  function nextSlot() {
    var d = new Date();
    for (var k = 0; k < 7; k++) {
      var free = slotsFor(d).filter(function (s) { return !s.off; });
      if (free.length) return { day: k, label: (k === 0 ? 'Today' : k === 1 ? 'Tomorrow' : d.toLocaleDateString('en-US', { weekday: 'long' })) + ', ' + free[0].label, short: free[0].label, left: free.length };
      d.setDate(d.getDate() + 1);
    }
    return { day: 0, label: 'Today', short: '', left: 0 };
  }
  var ns = nextSlot();
  $('#nextSlot').textContent = ns.label;
  $('#mbarSlot').textContent = ns.day === 0 ? ns.short : (ns.day === 1 ? 'Tmrw ' : '') + ns.short;

  /* open status */
  (function () {
    var now = new Date(), h = hoursFor(now), cur = now.getHours() + now.getMinutes() / 60, open = cur >= h[0] && cur < h[1];
    var label = function (x) { return x + ':00'; };
    var st = $('#openStatus'); st.innerHTML = '<i class="dot"></i>' + (open ? 'Open until ' + label(h[1]) : 'Closed · book online'); st.classList.toggle('is-closed', !open);
    ['#openBadge', '#openBadge2'].forEach(function (id) { var b = $(id); if (!b) return; b.textContent = open ? 'Open now' : 'Closed now'; b.classList.toggle('is-closed', !open); });
    $$('#hoursList li').forEach(function (li) { if (li.dataset.days.split(',').indexOf(String(now.getDay())) > -1) li.classList.add('is-today'); });
  })();

  /* ---------- booking modal ---------- */
  var book = $('#book'), bstate = { svc: null, day: 0, slot: null, doc: null };
  function bookItems() {
    if (cart.length && !bstate.svc) return cart.map(function (i) { return { name: i.name + (i.qty > 1 ? ' ×' + i.qty : ''), price: i.price * i.qty }; });
    var s = CATALOG[bstate.svc || 'consult'];
    return [{ name: s.name, price: s.price }];
  }
  function renderBsvc() {
    var cur = bstate.svc || 'consult';
    $('#bsvc').innerHTML = SERVICES.slice(0, 6).concat([SERVICES[8]]).map(function (s) {
      return '<label><input type="radio" name="bsvc" value="' + s.id + '"' + (s.id === cur ? ' checked' : '') + '><span><b>' + s.name + '</b><small>' + s.mins + ' min</small></span><span class="p">' + (s.from ? 'from ' : '') + money(s.price) + '</span></label>';
    }).join('');
  }
  $('#bsvc').addEventListener('change', function (e) { bstate.svc = e.target.value; });
  function renderDays() {
    var d = new Date(), html = '';
    for (var k = 0; k < 7; k++) {
      var free = slotsFor(d).filter(function (s) { return !s.off; }).length;
      html += '<button type="button" class="day' + (k === bstate.day ? ' is-on' : '') + '" data-day="' + k + '"' + (free ? '' : ' disabled style="opacity:.4"') + '>' + (k === 0 ? 'Today' : d.toLocaleDateString('en-US', { weekday: 'short' })) + '<b>' + d.getDate() + '</b>' + free + ' free</button>';
      d.setDate(d.getDate() + 1);
    }
    $('#days').innerHTML = html;
    renderSlots();
  }
  function renderSlots() {
    var d = new Date(); d.setDate(d.getDate() + bstate.day);
    var s = slotsFor(d), free = s.filter(function (x) { return !x.off; }).length;
    $('#slots').innerHTML = s.map(function (x) { return '<button type="button" class="slot' + (bstate.slot === x.label ? ' is-on' : '') + '" data-slot="' + x.label + '"' + (x.off ? ' disabled' : '') + '>' + x.label + '</button>'; }).join('');
    $('#slotsLeft').textContent = free <= 6 ? 'Only ' + free + ' slot' + (free === 1 ? '' : 's') + ' left ' + (bstate.day === 0 ? 'today' : 'this day') : free + ' slots open — mornings fill up first';
    $('#toDetails').disabled = !bstate.slot;
  }
  $('#days').addEventListener('click', function (e) { var b = e.target.closest('[data-day]'); if (!b) return; bstate.day = +b.dataset.day; bstate.slot = null; renderDays(); });
  $('#slots').addEventListener('click', function (e) { var b = e.target.closest('[data-slot]'); if (!b) return; bstate.slot = b.dataset.slot; renderSlots(); });
  function dayLabel() { var d = new Date(); d.setDate(d.getDate() + bstate.day); return bstate.day === 0 ? 'Today' : bstate.day === 1 ? 'Tomorrow' : d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }); }
  function goStep(n) {
    $$('.bpane', book).forEach(function (p) { p.classList.toggle('is-on', +p.dataset.pane === n); });
    $$('.bsteps li', book).forEach(function (l) { var k = +l.dataset.bs; l.classList.toggle('is-on', k === n); l.classList.toggle('is-done', k < n); });
    $('.bsteps', book).hidden = n === 4;
    if (n === 2) renderDays();
    if (n === 3) {
      var items = bookItems(), t = items.reduce(function (s, i) { return s + i.price; }, 0);
      $('#bookSum').innerHTML = '<strong>' + items.map(function (i) { return i.name; }).join(', ') + '</strong><br>' + dayLabel() + ' at ' + bstate.slot + (bstate.doc ? ' · ' + bstate.doc : '') + ' · <strong>' + money(t) + '</strong>';
    }
    var first = $('.bpane.is-on input, .bpane.is-on button', book); if (first) setTimeout(function () { first.focus(); }, 50);
  }
  book.addEventListener('click', function (e) {
    var n = e.target.closest('[data-next]'); if (n) goStep(+n.dataset.next);
    if (e.target.closest('[data-close]') || e.target === book) closeModal(book);
  });
  book.addEventListener('keydown', function (e) { trap(book, e); });

  function openModal(m) {
    $('#toast').classList.remove('is-on');
    lastFocus = document.activeElement;
    m.hidden = false; requestAnimationFrame(function () { m.classList.add('is-on'); });
    document.body.style.overflow = 'hidden'; if (window.__lenis) window.__lenis.stop();
  }
  function closeModal(m) {
    m.classList.remove('is-on'); setTimeout(function () { m.hidden = true; }, 300);
    document.body.style.overflow = ''; if (window.__lenis) window.__lenis.start();
    if (lastFocus) lastFocus.focus();
  }
  function openBook(o) {
    o = o || {};
    bstate.svc = o.svc || null; bstate.doc = o.doc || null; bstate.slot = null;
    bstate.day = typeof o.day === 'number' ? o.day : ns.day;
    var doc = $('#bookDoc'); doc.hidden = !bstate.doc; if (bstate.doc) doc.textContent = 'With ' + bstate.doc;
    renderBsvc();
    openModal(book);
    var start = o.step || ((cart.length || bstate.svc) ? 2 : 1);
    goStep(start);
  }
  window.openBook = openBook;
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-book]'); if (!b) return;
    e.preventDefault(); closeMobileNav();
    openBook({ svc: b.dataset.svc, doc: b.dataset.doc, step: b.dataset.svc ? 2 : undefined });
  });

  // quick card
  $('#quickBook').addEventListener('submit', function (e) {
    e.preventDefault();
    var v = $('#quickService').value, w = +$('#quickWhen').value, dsel = $('#quickDoc').value;
    if (v === 'unsure') { var f = $('#finder'); scrollTo(f); return; }
    var day = w === 0 ? 0 : w === 1 ? 1 : 2;
    var d = new Date(); d.setDate(d.getDate() + day);
    if (!slotsFor(d).some(function (s) { return !s.off; })) day = ns.day;
    openBook({ svc: v, day: day, step: 2, doc: dsel || undefined });
  });

  // details form
  function validate(form) {
    var ok = true;
    $$('[required]', form).forEach(function (i) {
      var bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value));
      i.classList.toggle('is-bad', bad); if (bad && ok) { i.focus(); ok = false; }
    });
    return ok;
  }
  $('#detailsForm').addEventListener('submit', function (e) {
    e.preventDefault(); if (!validate(this)) return;
    var name = this.name.value.trim().split(' ')[0];
    $('#doneText').innerHTML = 'Thanks ' + name + '! See you <strong>' + dayLabel().toLowerCase().replace(/^\w/, function (c) { return c.toUpperCase(); }) + ' at ' + bstate.slot + '</strong>. We’ve sent the details to your email.';
    goStep(4); booked = true;
    if (cart.length && !bstate.svc) { cart = []; save(); renderCart(); }
    this.reset();
  });

  /* simple forms */
  ['#bizForm', '#contactForm', '#newsForm', '#exitForm'].forEach(function (sel) {
    var f = $(sel); if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault(); if (!validate(f)) return;
      var ok = $('.form__ok', f); if (ok) ok.hidden = false;
      $$('button[type=submit]', f).forEach(function (b) { b.disabled = true; });
      if (sel === '#exitForm') setTimeout(function () { closeModal($('#exitPop')); }, 1800);
    });
  });
  document.addEventListener('input', function (e) { if (e.target.classList && e.target.classList.contains('is-bad') && e.target.value.trim()) e.target.classList.remove('is-bad'); });

  /* ---------- quiz ---------- */
  var answers = {};
  var quiz = $('#quiz');
  function quizStep(n) {
    $$('.quiz__step', quiz).forEach(function (s) { s.classList.toggle('is-on', +s.dataset.step === n); });
    $('#quizBar').style.width = Math.min(100, n / 3 * 100) + '%';
  }
  var rec = null;
  quiz.addEventListener('click', function (e) {
    var o = e.target.closest('.opt'); if (!o) return;
    var step = +o.closest('.quiz__step').dataset.step;
    answers[step] = o.dataset.val;
    if (step < 3) return quizStep(step + 1);
    // recommend
    var who = answers[1], what = answers[2], how = answers[3];
    if (who === 'team') rec = { id: null, title: 'Office health package', text: 'On-site checks and vaccines for your team, with one monthly invoice. Get a free quote in 24 hours.', price: 'Team pricing' };
    else if (how === 'video' && what !== 'test') rec = { id: 'video', text: 'Talk to a doctor from home in minutes. If you need tests, we’ll book them for you.' };
    else if (who === 'child') rec = { id: what === 'test' ? 'vax' : 'child', text: 'Gentle, child-friendly care with our family doctors.' };
    else if (what === 'check') rec = { id: 'complete', text: 'Our most popular check-up: 38-marker blood panel, ECG, vitamins and a results call.' };
    else if (what === 'test') rec = { id: 'lab', text: 'Walk in for a quick blood draw. Most results in your app within 24 hours.' };
    else if (what === 'ongoing') rec = { id: 'chronic', text: 'Regular visits with one doctor who knows your history and keeps you on track.' };
    else rec = { id: 'consult', text: 'A 20-minute visit with a family doctor — same-day slots available.' };
    var c = rec.id ? CATALOG[rec.id] : null;
    $('#quizTitle').textContent = rec.title || c.name;
    $('#quizText').textContent = rec.text;
    $('#quizPrice').textContent = rec.price || ((c.from ? 'from ' : '') + money(c.price));
    $('#quizAdd').textContent = rec.id ? 'Add to visit & book' : 'Get a team quote';
    quizStep(4);
  });
  $('#quizRestart').addEventListener('click', function () { answers = {}; quizStep(1); });
  $('#quizAdd').addEventListener('click', function () {
    if (!rec || !rec.id) { scrollTo($('#business')); return; }
    addItem(rec.id, { silent: true }); openBook({ step: 2 });
  });

  /* ---------- reviews nav ---------- */
  var track = $('#docs');
  function slide(dir) { var card = $('.doc', track); track.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: reduce ? 'auto' : 'smooth' }); }
  $('#dPrev').addEventListener('click', function () { slide(-1); });
  $('#dNext').addEventListener('click', function () { slide(1); });

  /* ---------- header / nav ---------- */
  var header = $('#header'), mbar = $('#mbar'), hero = $('.hero');
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle('is-stuck', y > 40);
    mbar.classList.toggle('is-on', y > hero.offsetHeight * .6);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  var burger = $('#burger'), mnav = $('#mobileNav');
  function closeMobileNav() { mnav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () { var o = mnav.classList.toggle('is-open'); burger.setAttribute('aria-expanded', String(o)); });
  function scrollTo(el) {
    var off = header.offsetHeight + 10;
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -off });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - off, behavior: reduce ? 'auto' : 'smooth' });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]'); if (!a) return;
    var id = a.getAttribute('href'); if (id.length < 2) return;
    var el = $(id); if (!el) return;
    e.preventDefault(); closeMobileNav(); scrollTo(el);
  });
  // active nav
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) $$('.nav a').forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id); }); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(function (s) { io.observe(s); });
  }

  /* ---------- toast ---------- */
  var tt;
  function toast(msg) {
    var t = $('#toast');
    t.innerHTML = '<span>✓ ' + msg + '</span><button type="button">View visit</button>';
    $('button', t).onclick = function () { t.classList.remove('is-on'); openCart(); };
    t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('is-on'); }, 3200);
  }

  /* ---------- exit intent ---------- */
  var booked = false, exitShown = false;
  try { exitShown = sessionStorage.getItem('ph_exit') === '1'; } catch (e) {}
  var exitPop = $('#exitPop');
  function showExit() {
    if (exitShown || booked || !book.hidden || cartEl.classList.contains('is-on')) return;
    exitShown = true; try { sessionStorage.setItem('ph_exit', '1'); } catch (e) {}
    openModal(exitPop);
  }
  exitPop.addEventListener('click', function (e) { if (e.target.closest('[data-close]') || e.target === exitPop) closeModal(exitPop); });
  exitPop.addEventListener('keydown', function (e) { trap(exitPop, e); });
  var armed = false; setTimeout(function () { armed = true; }, 10000);
  document.addEventListener('mouseout', function (e) { if (armed && !e.relatedTarget && e.clientY < 10) showExit(); });
  var params = new URLSearchParams(location.search);
  if (params.get('popup') === '1') { exitShown = false; setTimeout(showExit, 900); }

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!book.hidden) closeModal(book); else if (!exitPop.hidden) closeModal(exitPop); else if (cartEl.classList.contains('is-on')) closeCart();
  });

  /* ---------- design notes ---------- */
  var notesBtn = $('#notesBtn');
  function setNotes(on) {
    notesBtn.setAttribute('aria-pressed', String(on));
    $$('.note-card').forEach(function (n) { n.remove(); });
    if (on) {
      $$('[data-note]').forEach(function (s) {
        var c = document.createElement('div'); c.className = 'note-card';
        c.innerHTML = '<i>' + s.dataset.note + '</i><b>' + s.dataset.noteTitle + '</b>' + s.dataset.noteText;
        s.insertBefore(c, s.firstElementChild);
      });
    }
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }
  notesBtn.addEventListener('click', function () { setNotes(notesBtn.getAttribute('aria-pressed') !== 'true'); });
  if (params.get('notes') === '1') setNotes(true);

  $('#yr').textContent = new Date().getFullYear();
  renderCart();

  /* ---------- motion ---------- */
  function countUp(el) {
    var to = +el.dataset.count, dec = +(el.dataset.dec || 0), k = el.dataset.format === 'k';
    var out = function (v) { return k ? Math.round(v / 1000) + 'k' : v.toFixed(dec); };
    if (!window.gsap || reduce) { el.textContent = out(to); return; }
    var o = { v: 0 }; gsap.to(o, { v: to, duration: 1.8, ease: 'power2.out', onUpdate: function () { el.textContent = out(o.v); } });
  }
  function initMotion() {
    var hasG = window.gsap && window.ScrollTrigger;
    if (!hasG || reduce) {
      document.documentElement.classList.remove('js');
      $$('[data-count]').forEach(countUp);
      var r = $('.ring'); if (r) r.classList.add('is-on');
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis && window.innerWidth > 1000) {
      var lenis = new Lenis({ lerp: .11 }); window.__lenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); }); gsap.ticker.lagSmoothing(0);
    }
    var tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.from('.hero__panel', { clipPath: 'inset(6% 4% 6% 4% round 48px)', duration: 1.4, ease: 'expo.out' }, 0)
      .from('.hero__bg', { scale: 1.18, duration: 2, ease: 'expo.out' }, 0)
      .to('.hero__title .ln>span', { y: 0, duration: 1.1, stagger: .1 }, .25)
      .to('.reveal-h', { opacity: 1, y: 0, duration: .9, stagger: .08 }, .55)
      .from('.search', { opacity: 0, y: 40, duration: 1 }, .7);
    gsap.to('.hero__bg', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.glass--slot', { y: -50, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.from('.how__phone .phone', { y: 80, rotate: 6, ease: 'none', scrollTrigger: { trigger: '.how', start: 'top bottom', end: 'center center', scrub: true } });
    gsap.from('.final__orb', { scale: .6, ease: 'none', scrollTrigger: { trigger: '.final', start: 'top bottom', end: 'bottom top', scrub: true } });
    ScrollTrigger.create({ trigger: '.ring', start: 'top 90%', once: true, onEnter: function () { $('.ring').classList.add('is-on'); } });
    ScrollTrigger.batch('.reveal', {
      start: 'top 90%', once: true,
      onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, duration: .9, ease: 'power3.out', stagger: .08, overwrite: true }); }
    });
    $$('[data-count]').forEach(function (el) { ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: function () { countUp(el); } }); });
    $$('.bars i').forEach(function (b) { b.style.setProperty('--s', 0); });
    ScrollTrigger.create({ trigger: '.bars', start: 'top 85%', once: true, onEnter: function () { $$('.bars i').forEach(function (b) { b.style.setProperty('--s', 1); }); } });
  }
  initMotion();
})();
