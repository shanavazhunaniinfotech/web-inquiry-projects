(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Sample data: change it here ---------- */
  var VANS = [
    { id: 'turtle', name: 'Turtle', alt: 'Silver campervan with its roof raised, parked beside a lake', inn: 'Flat double bed at the back of a campervan with windows on three sides', kind: 'Compact campervan', sleeps: 2, rate: 69, shower: 0, auto: 0, wd: 0, best: 'Cheapest way to go', specs: ['Double bed', 'Gas stove', 'Fridge', 'Manual'] },
    { id: 'pelican', name: 'Pelican', alt: 'High-roof campervan with its side door open on a forest track', inn: 'Table, bench seat and front seats inside a campervan', kind: 'High-top campervan', sleeps: 3, rate: 95, shower: 0, auto: 1, wd: 0, best: 'Stand up inside', specs: ['Double bed plus single', 'Stove and sink', 'Fridge', 'Automatic'] },
    { id: 'goanna', name: 'Goanna', alt: 'White four-wheel drive with a yellow rooftop tent beside a lake', inn: 'View out of a tent from the bed', kind: '4WD with rooftop tent', sleeps: 4, rate: 139, shower: 0, auto: 1, wd: 1, best: 'For sand and dirt roads', specs: ['Two double beds', 'Stove and fridge', 'Snorkel', 'Automatic'] },
    { id: 'dugong', name: 'Dugong', alt: 'Motorhome with an over-cab bed, parked near palm trees', inn: 'Bed with cushions beside a window in a motorhome', kind: 'Motorhome', sleeps: 4, rate: 159, shower: 1, auto: 1, wd: 0, best: 'Your own bathroom', specs: ['Double bed plus bunks', 'Full kitchen', 'Shower and toilet', 'Automatic'] },
    { id: 'humpback', name: 'Humpback', alt: 'Large motorhome parked at a campsite', inn: 'Dining table, sofa and kitchen bench inside a large motorhome', kind: 'Family motorhome', sleeps: 6, rate: 199, shower: 1, auto: 1, wd: 0, best: 'Room for the whole crew', specs: ['Three double beds', 'Full kitchen', 'Shower and toilet', 'Automatic'] }
  ];
  var EXTRAS = [
    { id: 'linen', name: 'Linen and towels', why: 'Made up and ready on day one', price: 45, freeAt: 7 },
    { id: 'chairs', name: 'Camp table and chairs', why: 'Dinner outside, every night', price: 35 },
    { id: 'snorkel', name: 'Snorkel set for two', why: 'You are driving past a reef', price: 30 },
    { id: 'seat', name: 'Child seat', why: 'Fitted before you arrive', price: 40 },
    { id: 'wifi', name: 'Wi-Fi hotspot, 50 GB', why: 'Maps and music between towns', price: 49 }
  ];
  /* km = approximate road distance from Sydney */
  var STOPS = [
    { n: 'Sydney', km: 0, depot: 1, img: 'sydney', t: 'Harbour to highway', d: 'Collect in the morning and be on the beach road north by lunch.' },
    { n: 'Byron Bay', km: 765, img: 'byron', t: 'Surf before breakfast', d: 'Walk to the lighthouse at sunrise, then find a wave at The Pass.' },
    { n: 'Brisbane', km: 930, depot: 1, img: 'brisbane', t: 'One night in the city', d: 'Riverside dinner, a proper coffee, then back on the road.' },
    { n: 'Noosa', km: 1070, img: 'noosa', t: 'Quiet coves on foot', d: 'Follow the coastal track through the national park and swim where you like.' },
    { n: 'Bundaberg', km: 1295, depot: 1, img: 'bundaberg', t: 'Turtles on the beach', d: 'From November to March, see turtles nest and hatch at Mon Repos.' },
    { n: 'Town of 1770', km: 1420, img: 'seventeen70', t: 'The end of the surf coast', d: 'Camp by the water and take a day boat out to the southern reef.' },
    { n: 'Airlie Beach', km: 2045, depot: 1, img: 'airlie', t: 'Gateway to the Whitsundays', d: 'Park for two nights and sail out to Whitehaven Beach.' },
    { n: 'Cairns', km: 2610, depot: 1, img: 'cairns', t: 'Reef on one side, rainforest on the other', d: 'Hand back the keys here, or turn around and do it again.' }
  ];
  var DEPOTS = STOPS.filter(function (s) { return s.depot; }).map(function (s) { return s.n; });
  var ONEWAY = 165, COVER = 29, DEPOSIT = .2;
  var DEALS = [
    { id: 'early', big: '10%', t: 'Book 60 days ahead', d: 'Plan early and take 10% off the nightly rate on any van.', cta: 'Use early dates' },
    { id: 'long', big: '15%', t: 'Stay 21 nights or more', d: 'Do the whole coast without rushing and pay less for every night.', cta: 'Plan 21 nights' },
    { id: 'south', big: '$0', t: 'Head south for free', d: 'Start in Cairns or Airlie Beach, finish further south, and skip the $165 one-way fee.', cta: 'Start in Cairns' }
  ];
  var NOTES = {
    hero: ['Search comes first', 'Most people arrive with dates in mind, so the search sits on the first screen, on phones too. The reference site does the same. We ask for five things only and fill them in already, so one tap shows real prices.'],
    facts: ['Answer the worries early', 'Hidden fees and kilometre limits are common worries when hiring a van. Answering them straight after the search keeps people reading.'],
    vans: ['Fewer vans, full trip price', 'The reference returned 83 vans for one search. A short list is easier to choose from. Each card shows the total for the chosen dates, and "Look inside" swaps to a photo of the interior. Your real photos will go here.'],
    price: ['Show the bond before checkout', 'The bond is usually the biggest surprise in van hire. Showing it here builds trust, and the cover choice is also your best upsell.'],
    route: ['For people still dreaming', 'Not every visitor has a plan. Dragging the van gives them a route, a number of nights and a button that fills in the search for them.'],
    deals: ['Three deals, not fifty-five', 'The reference has 55 deals in one slider. Three clear ones are quicker to read, and each button puts the deal straight into the search.'],
    steps: ['Make booking feel easy', 'First-time renters do not know what happens after they pay. Three short steps show how simple it is.'],
    reviews: ['Proof after the offer', 'Each review answers a different doubt: driving a big van, getting the bond back, and travelling with children. Your real Google reviews go here.'],
    depots: ['Every town is a way in', 'Each town can have its own page later, which helps people find you on Google. Choosing one here also sets the pick-up.'],
    faq: ['Remove the last doubts', 'Age, licence, bond and cancellation are answered beside the quote form, so nobody has to leave the page to check.'],
    quote: ['Catch people who are not ready', 'Many visitors need to talk to someone first. This short form means you still get a lead you can follow up.'],
    end: ['One last clear step', 'People who scroll this far are interested. One picture, one button, straight back to the search.']
  };

  /* ---------- State ---------- */
  var iso = function (d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
  var parse = function (s) { var p = s.split('-'); return new Date(+p[0], p[1] - 1, +p[2]); };
  var add = function (d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); };
  var gap = function (a, b) { return Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 864e5); };
  var now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  var S = { from: 'Bundaberg', to: 'Cairns', start: add(today, 70), end: add(today, 80), people: 2, van: null, extras: {}, cover: 'std', filter: 'all', sent: false };
  var money = function (n) { return '$' + Math.round(n).toLocaleString('en-AU'); };
  var day = function (d) { return d.toLocaleDateString('en-AU', { day: 'numeric', month: 'short' }); };
  var kmOf = function (n) { return STOPS.filter(function (s) { return s.n === n; })[0].km; };
  var vanBy = function (id) { return VANS.filter(function (v) { return v.id === id; })[0]; };

  function quote(v) {
    var n = gap(S.start, S.end), base = v.rate * n, pct = 0, why = '';
    if (gap(today, S.start) >= 60) { pct = .1; why = 'Booked 60 days ahead, 10% off'; }
    if (n >= 21) { pct = .15; why = '21 nights or more, 15% off'; }
    var off = Math.round(base * pct), way = S.from !== S.to ? ONEWAY : 0, free = way && kmOf(S.from) >= 2000 && kmOf(S.to) < 2000;
    var cover = S.cover === 'zero' ? COVER * n : 0, ex = 0, lines = [];
    EXTRAS.forEach(function (e) { if (S.extras[e.id]) { var p = e.freeAt && n >= e.freeAt ? 0 : e.price; ex += p; lines.push([e.name, p]); } });
    var hire = base - off + (free ? 0 : way), total = hire + cover + ex;
    return { n: n, base: base, off: off, why: why, way: way, free: free, cover: cover, lines: lines, hire: hire, total: total, dep: Math.round(total * DEPOSIT), bond: S.cover === 'zero' ? 250 : 3000 };
  }

  /* ---------- Search form ---------- */
  var opts = DEPOTS.map(function (d) { return '<option>' + d + '</option>'; }).join('');
  $('#f-from').innerHTML = opts; $('#f-to').innerHTML = opts;
  function fillForm() {
    $('#f-from').value = S.from; $('#f-to').value = S.to; $('#f-start').value = iso(S.start); $('#f-end').value = iso(S.end); $('#f-people').value = S.people;
    $('#f-start').min = iso(add(today, 1)); $('#f-end').min = iso(add(S.start, 3));
  }
  function readForm() {
    var a = $('#f-start').value, b = $('#f-end').value, e = '';
    if (!a || !b) e = 'Choose both dates to see prices.';
    else if (parse(a) <= today) e = 'Pick-up needs to be from tomorrow onwards.';
    else if (gap(parse(a), parse(b)) < 3) e = 'The shortest hire is 3 nights. Choose a later drop-off date.';
    $('#f-err').textContent = e;
    if (e) return false;
    S.start = parse(a); S.end = parse(b); S.from = $('#f-from').value; S.to = $('#f-to').value; S.people = +$('#f-people').value;
    if (S.van && vanBy(S.van).sleeps < S.people) S.van = null;
    return true;
  }
  $('#f-start').addEventListener('change', function () {
    if (!this.value) return;
    var keep = gap(S.start, S.end), s = parse(this.value), e = $('#f-end').value;
    if (!e || gap(s, parse(e)) < 3) $('#f-end').value = iso(add(s, keep));
    $('#f-end').min = iso(add(s, 3));
  });
  $('#search').addEventListener('change', function () { if (readForm()) render(); });
  $('#search').addEventListener('submit', function (e) { e.preventDefault(); if (readForm()) { render(); go('#vans'); } });
  function go(s) { $(s).scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' }); }

  /* ---------- Van cards ---------- */
  function pic(v, lazy) { return '<img class="ph" src="img/van-' + v.id + '.webp" width="960" height="640" alt="' + v.alt + '"' + (lazy ? ' loading="lazy"' : '') + '>'; }
  function shows(v) { var f = S.filter; return f === 'all' || (f === 'shower' && v.shower) || (f === 'auto' && v.auto) || (f === '4wd' && v.wd) || (f === 'cheap' && v.rate < 100); }
  function cards() {
    var fit = VANS.filter(function (v) { return v.sleeps >= S.people && shows(v); }), n = gap(S.start, S.end);
    $('#trip-line').textContent = S.from + (S.from === S.to ? ' and back' : ' to ' + S.to) + ', ' + day(S.start) + ' to ' + day(S.end) + ', ' + n + ' nights. ' + (fit.length === 1 ? '1 van fits' : fit.length + ' vans fit') + ' ' + (S.people === 1 ? '1 traveller.' : S.people + ' travellers.');
    $('#grid').innerHTML = fit.map(function (v) {
      var q = quote(v), full = q.base + q.way, on = S.van === v.id;
      return '<article class="card' + (on ? ' on' : '') + '"><div class="stage">' + pic(v, 1) + '<img class="ph inn" src="img/van-' + v.id + '-in.webp" width="960" height="640" loading="lazy" alt="' + v.inn + '"><span class="tag">' + v.best + '</span></div><div class="info"><div class="nm"><h3>' + v.name + '</h3><span>' + v.kind + ', sleeps ' + v.sleeps + '</span></div><ul>' + v.specs.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul><div class="buy"><p><b>' + money(q.hire) + '</b>' + (full > q.hire ? ' <s>' + money(full) + '</s>' : '') + '<span>' + q.n + ' nights in total, ' + money(v.rate) + ' a night before deals</span></p><button type="button" class="btn ' + (on ? 'line' : 'green') + '" data-van="' + v.id + '">' + (on ? 'In your trip' : 'Choose ' + v.name) + '</button></div></div></article>';
    }).join('') + '<article class="card help"><i aria-hidden="true">i</i><h3>' + (fit.length ? 'Not sure which one?' : 'No van matches that yet') + '</h3><p>' + (fit.length ? 'Tell us who is coming and where you are headed. We will suggest one van, with a price.' : 'Try fewer filters, or tell us what you need and we will help.') + '</p>' + (fit.length ? '' : '<button type="button" class="btn gold" data-f="all">Show all vans</button>') + '<a class="btn line-w" href="#quote">Ask us to pick</a></article>';
  }

  /* ---------- Receipt ---------- */
  function rows(q, v) {
    var r = [[v.name + ', ' + q.n + ' nights at ' + money(v.rate), money(q.base)]];
    if (q.off) r.push([q.why, '-' + money(q.off), 'good']);
    if (q.way) r.push(['One-way drop-off in ' + S.to, q.free ? 'Free' : money(q.way), q.free ? 'good' : '']);
    r.push([S.cover === 'zero' ? 'Relaxed cover' : 'Standard cover', q.cover ? money(q.cover) : 'Included']);
    q.lines.forEach(function (l) { r.push([l[0], l[1] ? money(l[1]) : 'Free', l[1] ? '' : 'good']); });
    return r.map(function (x) { return '<div class="' + (x[2] || '') + '"><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('');
  }
  function receipt() {
    var v = vanBy(S.van) || VANS.filter(function (x) { return x.sleeps >= S.people; })[S.people < 4 ? 1 : 0] || VANS[4], q = quote(v);
    $('#receipt').innerHTML = '<h3>' + (S.van ? 'Your trip' : 'Example trip') + '</h3><p>' + S.from + ' to ' + S.to + ', ' + day(S.start) + ' to ' + day(S.end) + '</p><dl>' + rows(q, v) + '<div><dt>Kilometres</dt><dd>Unlimited</dd></div><div><dt>Booking and card fees</dt><dd>$0</dd></div></dl><div class="tot"><span>Total</span><b>' + money(q.total) + '</b></div><div class="split"><p><b>' + money(q.dep) + '</b>today</p><p><b>' + money(q.total - q.dep) + '</b>30 days before</p><p><b>' + money(q.bond) + '</b>bond, given back</p></div><button type="button" class="btn green" ' + (S.van ? 'data-open-trip' : 'data-van="' + v.id + '"') + '>' + (S.van ? 'Review my trip' : 'Start with the ' + v.name) + '</button>';
  }

  /* ---------- Trip drawer ---------- */
  function drawer() {
    var v = vanBy(S.van), body = $('#dr-body'), foot = $('#dr-foot');
    $('#trip-count').textContent = v ? 1 + Object.keys(S.extras).filter(function (k) { return S.extras[k]; }).length : 0;
    if (S.sent) { return; }
    if (!v) {
      body.innerHTML = '<div class="empty">' + pic(VANS[0]) + '<h3>No van here yet</h3><p>Choose one and we will add up the whole trip for you.</p><button type="button" class="btn green" data-see-vans>See the vans</button></div>'; foot.innerHTML = ''; return;
    }
    var q = quote(v), left = 7 - q.n, bigger = VANS[VANS.indexOf(v) + 1];
    var up = bigger && !v.shower ? VANS.filter(function (x) { return x.shower && x.sleeps >= S.people; })[0] : null, diff = up ? quote(up).total - q.total : 0;
    var seats = EXTRAS.filter(function (e) { return e.id !== 'seat' || S.people > 2; });
    body.innerHTML = '<div class="dr-van">' + pic(v) + '</div><div class="dr-nm"><h3>' + v.name + '</h3><button type="button" class="link" data-remove>Remove</button></div><p class="dr-trip">' + S.from + ' to ' + S.to + '<br>' + day(S.start) + ' to ' + day(S.end) + ', ' + q.n + ' nights</p>' +
      '<div class="prog"><p>' + (left > 0 ? 'Add ' + left + (left === 1 ? ' night' : ' nights') + ' and linen is free' : 'Linen is free on this trip') + '</p><i><u style="width:' + Math.min(100, q.n / 7 * 100) + '%"></u></i>' + (left > 0 ? '<button type="button" class="link" data-add-nights="' + left + '">Extend to 7 nights</button>' : '') + '</div>' +
      '<h4>Make it more comfortable</h4><ul class="ex">' + seats.map(function (e) { var free = e.freeAt && q.n >= e.freeAt; return '<li><label><input type="checkbox" data-ex="' + e.id + '"' + (S.extras[e.id] ? ' checked' : '') + '><span><b>' + e.name + '</b>' + e.why + '</span><em>' + (free ? '<s>' + money(e.price) + '</s> Free' : money(e.price)) + '</em></label></li>'; }).join('') +
      '<li><label><input type="checkbox" data-zero' + (S.cover === 'zero' ? ' checked' : '') + '><span><b>Relaxed cover</b>Bond drops from $3,000 to $250</span><em>' + money(COVER * q.n) + '</em></label></li></ul>' +
      (up ? '<div class="up">' + pic(up) + '<p><b>Want your own bathroom?</b>Move up to the ' + up.name + ' for ' + money(diff / q.n) + ' more a night.</p><button type="button" class="btn line" data-van="' + up.id + '">Switch to ' + up.name + '</button></div>' : '') +
      '<details class="lines"><summary>See every line of the price</summary><dl>' + rows(q, v) + '</dl></details>';
    foot.innerHTML = '<div class="tot"><span>Total</span><b>' + money(q.total) + '</b></div><button type="button" class="btn gold" data-hold>Hold this van for ' + money(q.dep) + '</button><p>Free date changes up to 14 days before pick-up</p>';
  }
  function hold() {
    S.sent = true;
    var v = vanBy(S.van), q = quote(v);
    $('#dr-body').innerHTML = '<div class="empty">' + pic(v) + '<h3 tabindex="-1">This is where payment opens</h3><p>On the finished site, customers pay ' + money(q.dep) + ' here by secure checkout and get their confirmation by email. Nothing has been booked or charged in this preview.</p><button type="button" class="btn green" data-back>Back to the trip</button></div>';
    $('#dr-foot').innerHTML = ''; $('#dr-body h3').focus();
  }
  var last = null;
  function open() { last = document.activeElement; S.sent = false; drawer(); $('#shade').hidden = false; $('#drawer').inert = false; document.documentElement.classList.add('trip-open'); $('.x').focus(); }
  function close() { $('#drawer').inert = true; $('#shade').hidden = true; document.documentElement.classList.remove('trip-open'); if (last && document.contains(last)) last.focus({ preventScroll: true }); }
  $('#shade').addEventListener('click', close);
  document.addEventListener('keydown', function (e) {
    if (!document.documentElement.classList.contains('trip-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') { var f = $$('button,input,summary,a[href]', $('#drawer')).filter(function (x) { return x.offsetParent; }), a = document.activeElement; if (e.shiftKey && a === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } }
  });

  function bar() {
    var v = vanBy(S.van), q = v && quote(v);
    $('#bar-t').textContent = v ? v.name + ', ' + money(q.total) : 'From ' + money(Math.min.apply(null, VANS.map(function (x) { return x.rate; }))) + ' a night';
    $('#bar-s').textContent = v ? q.n + ' nights, everything included' : 'Unlimited kilometres';
    $('#bar-b').textContent = v ? 'Review trip' : 'Check dates';
  }
  $('#bar-b').addEventListener('click', function () { S.van ? open() : toSearch(); });
  function toSearch() { go('#top'); setTimeout(function () { $('#f-from').focus({ preventScroll: true }); }, calm ? 0 : 700); }

  function render() { fillForm(); cards(); receipt(); drawer(); bar(); deals(); $$('#cover input').forEach(function (i) { i.checked = i.value === S.cover; }); }

  /* ---------- Clicks ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('button,a'); if (!t) return;
    var d = t.dataset;
    if ('openTrip' in d) open();
    else if ('closeTrip' in d) close();
    else if (d.van) { if (S.van === d.van && !t.closest('.drawer')) { open(); return; } var inside = t.closest('.drawer'); S.van = d.van; S.sent = false; render(); if (!inside) open(); else { $('#dr-body').scrollTop = 0; $('.x').focus(); } }
    else if (d.f) { S.filter = d.f; $$('.filters [data-f]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.f === d.f); }); cards(); }
    else if ('remove' in d) { S.van = null; S.extras = {}; S.cover = 'std'; render(); $('.x').focus(); }
    else if ('hold' in d) hold();
    else if ('back' in d) { S.sent = false; drawer(); $('.x').focus(); }
    else if ('seeVans' in d) { close(); go('#vans'); }
    else if (d.addNights) { S.end = add(S.end, +d.addNights); render(); $('.x').focus(); }
    else if (d.deal) { deal(d.deal); }
    else if (d.depot) { S.from = d.depot; render(); toSearch(); }
    else if (d.plan) { var p = plan(); S.from = STOPS[start].n; S.to = p.to; S.end = add(S.start, p.nights); render(); go('#vans'); }
    else if ('toSearch' in d) { e.preventDefault(); toSearch(); }
  });
  document.addEventListener('change', function (e) {
    var d = e.target.dataset, id;
    if (d.ex) { S.extras[d.ex] = e.target.checked; id = '[data-ex="' + d.ex + '"]'; }
    else if ('zero' in d) { S.cover = e.target.checked ? 'zero' : 'std'; id = '[data-zero]'; }
    else if (e.target.name === 'cover') S.cover = e.target.value;
    else return;
    var y = $('#dr-body').scrollTop; render(); $('#dr-body').scrollTop = y; if (id && $(id)) $(id).focus({ preventScroll: true });
  });
  $('#inside').addEventListener('click', function () { var on = this.getAttribute('aria-pressed') !== 'true'; this.setAttribute('aria-pressed', on); this.textContent = on ? 'Show outside' : 'Look inside'; $('#grid').classList.toggle('peek', on); });

  /* ---------- Deals ---------- */
  function active(id) { var n = gap(S.start, S.end); return id === 'long' ? n >= 21 : id === 'early' ? n < 21 && gap(today, S.start) >= 60 : kmOf(S.from) >= 2000 && kmOf(S.to) < 2000; }
  function deals() { $('#deal-row').innerHTML = DEALS.map(function (d) { var on = active(d.id); return '<article class="deal"><b>' + d.big + '</b><div><h3>' + d.t + '</h3><p>' + d.d + '</p>' + (on ? '<span class="on">On your trip now</span>' : '<button type="button" class="link" data-deal="' + d.id + '">' + d.cta + '</button>') + '</div></article>'; }).join(''); }
  function deal(id) {
    var n = gap(S.start, S.end);
    if (id === 'early') { if (n >= 21) n = 10; if (gap(today, S.start) < 60) S.start = add(today, 70); S.end = add(S.start, n); }
    if (id === 'long') S.end = add(S.start, 21);
    if (id === 'south') { S.from = 'Cairns'; S.to = 'Bundaberg'; }
    render(); go('#vans');
  }

  /* ---------- Route: drag the van ---------- */
  var start = 4, dest = 4, rd = $('#rd'), len = rd.getTotalLength(), pos = { v: 4 }, bg = $('#route-bg');
  var at = function (i) { return rd.getPointAtLength(len * (.03 + .94 * i / 7)); };
  $('#rvan').innerHTML = '<g class="rv" transform="translate(-47 -47) scale(.23)">' + vanSVG('high', '#ffc629').replace(/<svg[^>]*>/, '').replace('</svg>', '') + '</g>';
  bg.innerHTML = STOPS.map(function (s) { return '<img data-src="img/' + s.img + '.webp" alt="" width="1300" height="900">'; }).join('');
  $('#road-names').innerHTML = STOPS.map(function (s, i) { var p = at(i); return '<span style="left:' + p.x / 12 + '%;top:' + p.y / 1.7 + '%">' + s.n + '</span>'; }).join('');
  function plan() {
    var a = STOPS[start], b = STOPS[dest], one = Math.abs(b.km - a.km), km = b.depot ? one : one * 2;
    return { km: km, to: b.depot ? b.n : a.n, nights: Math.max(4, Math.round(km / 150)), back: !b.depot };
  }
  function drawVan() {
    var p = at(pos.v), q = at(Math.min(7, pos.v + .08)), o = at(Math.max(0, pos.v - .08)), ang = Math.atan2(q.y - o.y, q.x - o.x) * 180 / Math.PI;
    $('#rvan').setAttribute('transform', 'translate(' + p.x + ' ' + p.y + ') rotate(' + ang + ')' + (dest < start ? ' scale(-1 1)' : ''));
    var a = Math.min(start, pos.v), b = Math.max(start, pos.v), s = ''; for (var i = 0; i <= 60; i++) { var c = at(a + (b - a) * i / 60); s += (i ? 'L' : 'M') + c.x.toFixed(1) + ' ' + c.y.toFixed(1); } $('#done').setAttribute('d', s);
  }
  function route() {
    var s = STOPS[dest], p = plan(), same = dest === start;
    $$('#road-names span').forEach(function (x, i) { x.className = (i === dest ? 'on' : '') + (i === start ? ' st' : ''); });
    $('#dots').innerHTML = STOPS.map(function (x, i) { var c = at(i); return '<circle cx="' + c.x + '" cy="' + c.y + '" r="6" fill="' + (i === start ? '#ffc629' : '#fff') + '"/>'; }).join('');
    $$('img', bg).forEach(function (im, i) { if (Math.abs(i - dest) < 2 && !im.src && bg.dataset.on) im.src = im.dataset.src; im.className = i === dest ? 'on' : ''; });
    $('#drive').setAttribute('aria-valuetext', s.n);
    $('#stop').innerHTML = '<h3>' + s.n + '</h3><b>' + s.t + '</b><p>' + s.d + '</p>' + (same ? '<p class="hint">You start here. Drag the van to see how far you could go.</p>' : '<dl><div><dt>' + (p.back ? 'There and back' : 'Distance') + '</dt><dd>' + p.km.toLocaleString('en-AU') + ' km</dd></div><div><dt>Good for</dt><dd>' + p.nights + ' nights</dd></div><div><dt>Drop off</dt><dd>' + p.to + '</dd></div></dl><button type="button" class="btn gold" data-plan="1">See vans for this trip</button>');
  }
  function drive(to) { dest = to; $('#drive').value = to; route(); if (window.gsap && !calm) gsap.to(pos, { v: to, duration: .7, ease: 'power2.out', overwrite: true, onUpdate: drawVan }); else { pos.v = to; drawVan(); } }
  $('#drive').addEventListener('input', function () { touched = true; drive(+this.value); });
  $$('[data-start]').forEach(function (b) { b.addEventListener('click', function () { touched = true; start = +b.dataset.start; $$('[data-start]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); drive(start === dest ? 7 : dest); }); });
  var touched = false;
  new IntersectionObserver(function (en, ob) { if (en[0].isIntersecting) { ob.disconnect(); bg.dataset.on = 1; route(); } }, { rootMargin: '600px' }).observe($('#route'));
  new IntersectionObserver(function (en, ob) { if (en[0].isIntersecting) { ob.disconnect(); if (!touched) drive(6); } }, { threshold: .5 }).observe($('#road'));

  /* ---------- Depots, footer, quote ---------- */
  $('#dist').innerHTML = DEPOTS.slice().reverse().map(function (d) { var k = Math.abs(kmOf(d) - kmOf('Bundaberg')); return '<button type="button" data-depot="' + d + '"><span>' + d + '</span><b>' + (k || 'Home') + '</b></button>'; }).join('');
  $('#foot-vans').innerHTML = VANS.map(function (v) { return '<a href="#vans">' + v.name + '</a>'; }).join('');
  $('#foot-depots').innerHTML = DEPOTS.map(function (d) { return '<a href="#depots">' + d + '</a>'; }).join('');
  $('#quote').addEventListener('submit', function (e) {
    e.preventDefault(); var m = $('.form-msg', this), n = this.elements.name, em = this.elements.email;
    [n, em].forEach(function (i) { i.removeAttribute('aria-invalid'); });
    if (!n.value.trim()) { n.setAttribute('aria-invalid', true); n.focus(); m.textContent = 'Add your name so we know who to reply to.'; return; }
    if (!/^\S+@\S+\.\S+$/.test(em.value)) { em.setAttribute('aria-invalid', true); em.focus(); m.textContent = 'Check the email address so our reply reaches you.'; return; }
    m.textContent = 'The form works. On the finished site this arrives in your inbox. Nothing was sent from this preview.';
  });

  /* ---------- Sticky bar and motion ---------- */
  new IntersectionObserver(function (en) { document.body.classList.toggle('past', !en[0].isIntersecting && en[0].boundingClientRect.top < 0); }).observe($('#search'));
  fillForm(); render(); route(); drawVan();
  if (window.gsap && window.ScrollTrigger && !calm) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.hero h1, .hero-sub', { y: 26, opacity: 0, duration: .9, stagger: .12, ease: 'power3.out' });
    gsap.from('.search', { y: 60, duration: .9, ease: 'power3.out' });
    gsap.to('.hero-pic img', { yPercent: 5, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.from('#grid .stage .ph:not(.inn)', { scale: 1.12, duration: 1.4, stagger: .08, ease: 'power3.out', clearProps: 'transform', scrollTrigger: { trigger: '#grid', start: 'top 80%', once: true } });
    gsap.from('.dist button', { rotationX: -80, opacity: 0, transformOrigin: 'top', duration: .6, stagger: .08, scrollTrigger: { trigger: '.dist', start: 'top 80%', once: true } });
  }

  /* ---------- Layout notes: add ?notes=1 to the link ---------- */
  if (new URLSearchParams(location.search).get('notes') === '1') {
    var i = 0;
    $$('[data-note]').forEach(function (s) {
      var n = NOTES[s.dataset.note], b = document.createElement('aside'); i++;
      b.className = 'note'; b.innerHTML = '<b>' + i + '</b><div><strong>' + n[0] + '</strong><p>' + n[1] + '</p></div>';
      if (s.id === 'quote') s.prepend(b); else s.before(b);
    });
    document.body.classList.add('notes');
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }
})();
