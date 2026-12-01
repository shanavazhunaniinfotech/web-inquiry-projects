/* East Coast Dehydrators · V3 */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var fmt = function (n) { return Math.round(n).toLocaleString('en-US'); };

  /* ---------- header ---------- */
  var hdr = $('.hdr');
  var onScroll = function () { hdr.classList.toggle('is-stuck', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  var burger = $('.hdr__burger'), nav = $('#nav');
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  $$('#nav a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }); });
  $('#yr').textContent = new Date().getFullYear();

  /* ---------- hero: clone trays so three run in sequence ---------- */
  var tray = $('.scene .tray');
  if (tray) {
    ['-3s', '-6s'].forEach(function (d) {
      var c = tray.cloneNode(true); c.style.setProperty('--d', d); tray.parentNode.appendChild(c);
    });
  }

  /* ---------- how it works: continuous loop (time-based, not scroll-based) ---------- */
  var steps = $$('#flowSteps .flow__step'), farmer = $('#flowFarmer'), fill = $('#flowFill');
  var cur = 0, paused = false, timer;
  function setStep(i) {
    steps.forEach(function (s, k) { s.classList.toggle('is-on', k === i); s.classList.toggle('is-done', k < i); });
    var pct = (i / (steps.length - 1)) * 100;
    farmer.classList.add('walking');
    farmer.style.left = pct + '%';
    fill.style.width = pct + '%';
    setTimeout(function () { farmer.classList.remove('walking'); }, 1300);
  }
  function tick() { cur = (cur + 1) % steps.length; setStep(cur); }
  function start() { clearInterval(timer); timer = setInterval(function () { if (!paused) tick(); }, 2600); }
  setStep(0); start();
  steps.forEach(function (s, k) { s.addEventListener('click', function () { cur = k; setStep(k); start(); }); });

  var mt = $('#motionToggle');
  mt.addEventListener('click', function () {
    paused = !paused;
    document.body.classList.toggle('motion-paused', paused);
    mt.setAttribute('aria-pressed', paused);
    $('[data-label]', mt).textContent = paused ? 'Play animation' : 'Pause animation';
  });

  /* ---------- equipment hotspots ---------- */
  var spotData = [
    ['Thermostatic temperature control', 'A set temperature for every product, held steady across the whole tunnel.'],
    ['Variable-speed fans', 'Airflow dialled up for dense vegetables and down for delicate fruit.'],
    ['Forced hot-air circulation', 'Heated air is pushed through every tray so the whole load dries evenly.']
  ];
  var card = $('#spotCard'), spotIdx = 0, spotTimer, spotUser = false;
  function showSpot(i) {
    spotIdx = i;
    $$('.spot').forEach(function (b) { b.classList.toggle('is-on', +b.dataset.spot === i); });
    $$('#equipList button').forEach(function (b) { b.classList.toggle('is-on', +b.dataset.spot === i); });
    $('strong', card).textContent = spotData[i][0];
    $('span', card).textContent = spotData[i][1];
    card.classList.add('show');
  }
  $$('[data-spot]').forEach(function (b) {
    b.addEventListener('click', function () { spotUser = true; showSpot(+b.dataset.spot); });
  });
  showSpot(0);
  spotTimer = setInterval(function () { if (!spotUser && !paused) showSpot((spotIdx + 1) % 3); }, 4000);

  /* ---------- capacity planner ---------- */
  var PER_TOWER = 24, TOWERS = 40, CYCLES_PER_DAY = 3;
  var w = $('#capWeight'), wr = $('#capRange'), lpt = $('#capLpt'), prod = $('#capProduct'), dt = $('#capDate');
  var towersEl = $('#towers');
  for (var i = 0; i < TOWERS; i++) towersEl.appendChild(document.createElement('i'));
  var tw = $$('i', towersEl);
  var days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function nextWorkday(d) { // drying runs Mon–Sat
    var n = new Date(d); n.setDate(n.getDate() + 1);
    if (n.getDay() === 0) n.setDate(n.getDate() + 1);
    return n;
  }
  function addDays(d, k) { var n = new Date(d); for (var j = 0; j < k; j++) n = nextWorkday(n); return n; }
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function nice(d) { return days[d.getDay()] + ' ' + d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); }

  var first = nextWorkday(new Date());
  dt.value = iso(first); dt.min = iso(new Date());

  function rangeFill(el) { el.style.setProperty('--p', ((el.value - el.min) / (el.max - el.min) * 100) + '%'); }
  var plan = {};
  function calc() {
    var weight = Math.max(0, +w.value || 0), per = +lpt.value;
    var trays = Math.ceil(weight / per), towers = Math.ceil(trays / PER_TOWER), cycles = Math.max(1, Math.ceil(towers / TOWERS));
    if (!weight) { trays = towers = 0; }
    $('#capLptOut').textContent = per;
    $('#outTrays').textContent = fmt(trays);
    $('#outTowers').textContent = fmt(towers);
    $('#outCycles').textContent = weight ? cycles : 0;
    $('#outHours').textContent = weight ? (cycles * 5) + '–' + (cycles * 8) : '0';
    var inFirst = Math.min(towers, TOWERS), trayRem = trays - (inFirst - 1) * PER_TOWER;
    tw.forEach(function (t, k) {
      t.className = '';
      t.style.removeProperty('--f');
      if (k < inFirst - 1 || (k === inFirst - 1 && towers > TOWERS)) t.className = 'on';
      else if (k === inFirst - 1) { var f = Math.round(trayRem / PER_TOWER * 100); t.className = f >= 100 ? 'on' : 'part'; t.style.setProperty('--f', f + '%'); }
    });
    $('#outFill').textContent = towers > TOWERS ? 'Full · +' + (cycles - 1) + ' more cycle' + (cycles > 2 ? 's' : '') : Math.round(trays / (PER_TOWER * TOWERS) * 100) + '% full';
    var drop = dt.value ? new Date(dt.value + 'T12:00') : first;
    var extraDays = Math.floor((cycles - 1) / CYCLES_PER_DAY);
    var pick = addDays(drop, 1 + extraDays);
    var msg = drop.getDay() === 0 ? 'We don\'t run on Sundays. Pick a Monday to Saturday drop-off.' :
      'Drop off ' + nice(drop) + ', pick up ' + nice(pick) + (extraDays ? ' (large load, ' + cycles + ' cycles).' : '. Next-day turnaround.');
    $('#outPick span').textContent = msg;
    rangeFill(wr); rangeFill(lpt);
    plan = { product: prod.options[prod.selectedIndex].text, weight: weight, trays: trays, towers: towers, cycles: cycles, date: dt.value };
  }
  w.addEventListener('input', function () { wr.value = Math.min(+wr.max, +w.value || 0); calc(); });
  wr.addEventListener('input', function () { w.value = wr.value; calc(); });
  prod.addEventListener('change', function () { lpt.value = prod.value; calc(); });
  [lpt, dt].forEach(function (el) { el.addEventListener('input', calc); });
  calc();

  /* ---------- harvest calendar ---------- */
  var M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  // [name, type, colour, available months (1-12), peak months]
  var crops = [
    ['Strawberries', 'fruit', '#E4573D', [5, 6, 7], [6]],
    ['Blueberries', 'fruit', '#4F5FA8', [6, 7, 8], [7]],
    ['Peaches', 'fruit', '#F29A4A', [7, 8, 9], [8]],
    ['Apples', 'fruit', '#C9433A', [8, 9, 10, 11], [9, 10]],
    ['Pears', 'fruit', '#B5B84A', [8, 9, 10], [9]],
    ['Tomatoes', 'veg', '#D2452F', [7, 8, 9, 10], [8, 9]],
    ['Peppers', 'veg', '#E47A2E', [7, 8, 9, 10], [8, 9]],
    ['Zucchini & squash', 'veg', '#7BAE4E', [6, 7, 8, 9], [7, 8]],
    ['Onions & garlic', 'veg', '#B08A5B', [7, 8, 9], [8]],
    ['Sweet potatoes', 'veg', '#C9733A', [9, 10, 11], [10]],
    ['Kale & greens', 'veg', '#3E7A44', [4, 5, 6, 9, 10, 11], [5, 10]],
    ['Herbs', 'other', '#6FA36B', [5, 6, 7, 8, 9, 10], [6, 7, 8]],
    ['Mushrooms', 'other', '#8C6A52', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], []],
    ['Frozen produce', 'other', '#6E9BB8', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], []]
  ];
  var cal = $('#cal'), nowM = new Date().getMonth() + 1;
  var head = '<div class="cal__row cal__row--head" role="row"><span role="columnheader" style="text-align:left">Product</span>' +
    M.map(function (m, k) { return '<span role="columnheader" class="' + (k + 1 === nowM ? 'now' : '') + '">' + m + '</span>'; }).join('') + '</div>';
  var rows = crops.map(function (c) {
    var cells = M.map(function (m, k) {
      var mo = k + 1, on = c[3].indexOf(mo) > -1, pk = c[4].indexOf(mo) > -1;
      var cls = 'cal__cell' + (pk ? ' peak' : on ? ' on' : '') + (mo === nowM ? ' now' : '');
      if (on && c[3].indexOf(mo - 1) < 0) cls += ' s';
      if (on && c[3].indexOf(mo + 1) < 0) cls += ' e';
      return '<span role="cell" class="' + cls + '" title="' + c[0] + ' · ' + m + (pk ? ' · peak' : on ? ' · available' : '') + '"></span>';
    }).join('');
    return '<div class="cal__row" role="row" data-type="' + c[1] + '"><span role="rowheader" class="cal__name"><i style="background:' + c[2] + '"></i>' + c[0] + '</span>' + cells + '</div>';
  }).join('');
  cal.innerHTML = head + rows;
  $$('[data-cal]').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('[data-cal]').forEach(function (x) { x.classList.toggle('is-on', x === b); });
      $$('.cal__row[data-type]').forEach(function (r) { r.classList.toggle('is-hidden', b.dataset.cal !== 'all' && r.dataset.type !== b.dataset.cal); });
    });
  });

  /* ---------- before / after ---------- */
  var ba = $('#ba'), baR = $('#baRange');
  baR.addEventListener('input', function () { ba.style.setProperty('--pos', baR.value + '%'); });

  /* ---------- side cart: drying plan ---------- */
  var ICON = {
    load: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9h16M4 14h16"/></svg>',
    test: '<svg viewBox="0 0 24 24"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/></svg>',
    slice: '<svg viewBox="0 0 24 24"><path d="M4 20L20 4M8 20h12M14 14l6 6"/></svg>',
    season: '<svg viewBox="0 0 24 24"><path d="M8 3h8l-1 5H9zM7 8h10v12a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z"/></svg>',
    mill: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2"/><path d="M12 4v4M12 16v4M4 12h4M16 12h4"/></svg>',
    retail: '<svg viewBox="0 0 24 24"><path d="M6 7h12l-1 13H7zM9 7a3 3 0 0 1 6 0M9 12h6"/></svg>',
    pallet: '<svg viewBox="0 0 24 24"><path d="M3 18h18M5 18v2M12 18v2M19 18v2M5 6h14v12H5zM12 6v12"/></svg>'
  };
  var UPSELLS = [
    { id: 'test', name: 'Test dry first', note: 'Dial in settings on a small batch' },
    { id: 'slice', name: 'Slicing', note: 'Even cuts for even drying' },
    { id: 'season', name: 'Seasoning', note: 'Apply your recipe before drying' },
    { id: 'mill', name: 'Mill to size or powder', note: 'Flakes, granules or fine powder' },
    { id: 'retail', name: 'Retail bag or bottle + label', note: 'Weighed, sealed and shelf-ready' },
    { id: 'pallet', name: 'Box for shipping & pallet wrap', note: 'Ready to load onto your truck' }
  ];
  var KEY = 'ecd-v3-plan';
  var state = { loads: [], extras: [] };
  try { var saved = JSON.parse(localStorage.getItem(KEY)); if (saved && saved.loads) state = saved; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  var cartEl = $('#cart');
  function openCart() { document.body.classList.add('cart-open'); cartEl.setAttribute('aria-hidden', 'false'); setTimeout(function () { $('.cart__x').focus(); }, 300); }
  function closeCart() { document.body.classList.remove('cart-open'); cartEl.setAttribute('aria-hidden', 'true'); }
  $$('[data-open-cart]').forEach(function (b) { b.addEventListener('click', openCart); });
  $$('[data-close-cart]').forEach(function (b) { b.addEventListener('click', closeCart); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeCart(); });

  function toast(t) { var el = $('#toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove('show'); }, 2400); }

  function render() {
    var list = $('#cartItems'), html = '';
    var totalW = 0, totalTowers = 0;
    state.loads.forEach(function (l, k) {
      totalW += l.weight; totalTowers += l.towers;
      html += '<li class="citem"><span class="citem__ico">' + ICON.load + '</span><div><strong>' + l.product + ' · ' + fmt(l.weight) + ' lbs</strong><small>' + fmt(l.trays) + ' trays · ' + l.towers + ' towers' + (l.date ? ' · drop-off ' + nice(new Date(l.date + 'T12:00')) : '') + '</small></div><button type="button" aria-label="Remove load" data-rm-load="' + k + '">×</button></li>';
    });
    state.extras.forEach(function (id) {
      var u = UPSELLS.filter(function (x) { return x.id === id; })[0]; if (!u) return;
      html += '<li class="citem"><span class="citem__ico">' + ICON[id] + '</span><div><strong>' + u.name + '</strong><small>Add-on service · quoted with your load</small></div><button type="button" aria-label="Remove ' + u.name + '" data-rm-extra="' + id + '">×</button></li>';
    });
    list.innerHTML = html;
    cartEl.classList.toggle('has-items', !!(state.loads.length || state.extras.length));
    $('#cartTotal').textContent = fmt(totalW) + ' lbs';
    var n = state.loads.length + state.extras.length;
    $$('[data-cart-count]').forEach(function (c) { c.textContent = n; });

    var cyc = totalTowers / TOWERS, bar = $('#cartBar');
    bar.style.width = Math.min(100, cyc / CYCLES_PER_DAY * 100) + '%';
    bar.classList.toggle('over', cyc > CYCLES_PER_DAY);
    var mt = $('#cartMeterText');
    if (!state.loads.length) mt.textContent = 'Add a load to see how it fits tomorrow\'s schedule';
    else if (cyc <= CYCLES_PER_DAY) {
      var left = Math.floor((CYCLES_PER_DAY * TOWERS - totalTowers) * PER_TOWER * 17.5);
      mt.textContent = 'Fits one 24-hour run. Room for about ' + fmt(left) + ' more lbs for next-day pick-up.';
    } else mt.textContent = 'Large plan: ' + cyc.toFixed(1) + ' cycles, so we\'ll split it over ' + Math.ceil(cyc / CYCLES_PER_DAY) + ' days.';

    $('#ups').innerHTML = UPSELLS.map(function (u) {
      var on = state.extras.indexOf(u.id) > -1;
      return '<div class="up' + (on ? ' added' : '') + '"><span class="up__ico">' + ICON[u.id] + '</span><div><strong>' + u.name + '</strong><small>' + u.note + '</small></div><button type="button" data-add-extra="' + u.id + '">' + (on ? 'Added' : '+ Add') + '</button></div>';
    }).join('');
    save();
  }
  cartEl.addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t) return;
    if (t.dataset.rmLoad != null) { state.loads.splice(+t.dataset.rmLoad, 1); render(); }
    if (t.dataset.rmExtra) { state.extras = state.extras.filter(function (x) { return x !== t.dataset.rmExtra; }); render(); }
    if (t.dataset.addExtra && state.extras.indexOf(t.dataset.addExtra) < 0) { state.extras.push(t.dataset.addExtra); render(); toast('Added to your drying plan'); }
  });
  function bump() { var b = $('.plan-btn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
  $('#capAdd').addEventListener('click', function () {
    if (!plan.weight) { toast('Enter a harvest weight first'); return; }
    state.loads.push({ product: plan.product, weight: plan.weight, trays: plan.trays, towers: plan.towers, date: plan.date });
    render(); bump(); openCart();
  });

  /* ---------- prefill the quote form ---------- */
  var qP = $('#qProduct'), qW = $('#qWeight'), qD = $('#qDate'), qN = $('#qNeeds');
  function fillFromPlan(useCart) {
    if (useCart && state.loads.length) {
      qP.value = state.loads.map(function (l) { return l.product; }).join(', ');
      qW.value = state.loads.reduce(function (a, l) { return a + l.weight; }, 0);
      qD.value = state.loads[0].date || '';
      var ex = state.extras.map(function (id) { return UPSELLS.filter(function (u) { return u.id === id; })[0].name; });
      if (ex.length) qN.value = 'Add-ons: ' + ex.join(', ') + (qN.value ? '\n' + qN.value : '');
    } else if (plan.weight) {
      qP.value = plan.product; qW.value = plan.weight; qD.value = plan.date;
    }
  }
  $('#capQuote').addEventListener('click', function () { fillFromPlan(false); });
  $('#cartQuote').addEventListener('click', function () {
    if (!state.loads.length && !state.extras.length) { toast('Add a load from the planner first'); return; }
    fillFromPlan(true); closeCart();
    setTimeout(function () { $('#quote').scrollIntoView({ behavior: 'smooth' }); }, 350);
  });
  $$('[data-prefill]').forEach(function (a) { a.addEventListener('click', function () { qN.value = a.dataset.prefill; }); });

  /* ---------- quote form ---------- */
  var form = $('#quoteForm'), msg = $('#qMsg');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    $$('[required]', form).forEach(function (f) {
      var bad = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value));
      f.closest('.qf').classList.toggle('err', bad); if (bad) ok = false;
    });
    if (!ok) { msg.className = 'qmsg bad'; msg.textContent = 'Please fill in the highlighted fields.'; return; }
    var d = new FormData(form);
    var body = ['Name: ' + d.get('name'), 'Company/farm: ' + d.get('company'), 'Email: ' + d.get('email'), 'Phone: ' + d.get('phone'),
      'Product: ' + d.get('product'), 'Estimated wet weight: ' + d.get('weight') + ' lbs', 'Preferred drop-off: ' + d.get('date'),
      'Packaging: ' + d.get('packaging'), 'Needs: ' + d.get('needs'), 'Test dry: ' + (d.get('test') ? 'Yes' : 'No')].join('\n');
    msg.className = 'qmsg ok';
    msg.textContent = 'Thanks, ' + d.get('name').split(' ')[0] + '. Your email app is opening with your request. We reply within one working day.';
    window.location.href = 'mailto:sam@eastcoastdehydrators.com?subject=' + encodeURIComponent('Drying quote: ' + d.get('product') + ' (' + d.get('company') + ')') + '&body=' + encodeURIComponent(body);
  });

  /* ---------- modals ---------- */
  $$('[data-modal]').forEach(function (b) { b.addEventListener('click', function () { $('#' + b.dataset.modal).showModal(); }); });
  $$('[data-close-modal]').forEach(function (b) { b.addEventListener('click', function () { b.closest('dialog').close(); }); });
  $$('dialog').forEach(function (d) { d.addEventListener('click', function (e) { if (e.target === d) d.close(); }); });

  render();
})();
