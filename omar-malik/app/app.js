/* Sufra app prototype — hash-routed screens: #splash #language #onboarding #home #search #restaurant #booking #extras #confirmed #bookings #notifications #profile */
(function () {
  var qs = new URLSearchParams(location.search);
  if (qs.get('embed')) document.body.classList.add('embed');
  var IMG = window.SUFRA_IMG, D = window.SUFRA_DATA, T = function (k) { return window.SufraI18n.t(k); };
  var S = { id: 'olivo', day: 0, party: 2, time: '20:15', area: 0, addons: ['cake'] };
  var screen = document.getElementById('screen');

  var I = {
    home: '<path d="M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1v-8.5Z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    back: '<path d="m15 5-7 7 7 7"/>', share: '<path d="M12 4v11M7 9l5-5 5 5M5 14v5h14v-5"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16ZM10 20.5a2 2 0 0 0 4 0"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>', pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/>',
    arrow: '<path d="M5 12h14m-5-5 5 5-5 5"/>', clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', nav: '<path d="m4 11 16-7-7 16-2-7-7-2Z"/>'
  };
  function ic(n, s, sw) { return '<svg width="' + (s || 20) + '" height="' + (s || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 1.9) + '" stroke-linecap="round" stroke-linejoin="round">' + I[n] + '</svg>'; }
  function sb(light) { return '<div class="sb' + (light ? ' light' : '') + '"><span>9:41</span><i><svg viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5" width="3" height="7" rx="1"/><rect x="10" y="2" width="3" height="10" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg><svg viewBox="0 0 26 12" fill="none" stroke="currentColor"><rect x=".5" y=".5" width="22" height="11" rx="3"/><rect x="2.5" y="2.5" width="16" height="7" rx="1.5" fill="currentColor"/></svg></i></div>'; }
  function tabs(on) {
    var t = [['home', 'home', 'nav.home'], ['search', 'search', 'nav.search'], ['bookings', 'cal', 'nav.bookings'], ['profile', 'user', 'nav.profile']];
    return '<nav class="tabbar">' + t.map(function (x) { return '<button data-go="' + x[0] + '" class="' + (on === x[0] ? 'on' : '') + '">' + ic(x[1], 23) + T(x[2]) + '</button>'; }).join('') + '</nav>';
  }
  function r() { return D.filter(function (x) { return x.id === S.id; })[0]; }
  var days = [['Fri', 18], ['Sat', 19], ['Sun', 20], ['Mon', 21], ['Tue', 22], ['Wed', 23]];
  function dayLabel() { return days[S.day][0] + ' ' + days[S.day][1] + ' Dec'; }
  function qr() { var q = '', seed = 11; function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; } for (var y = 0; y < 25; y++) for (var x = 0; x < 25; x++) { if ((x < 7 && y < 7) || (x > 17 && y < 7) || (x < 7 && y > 17)) continue; if (rnd() > .5) q += '<rect x="' + x + '" y="' + y + '" width="1" height="1"/>'; } [[0, 0], [18, 0], [0, 18]].forEach(function (p) { q += '<rect x="' + p[0] + '" y="' + p[1] + '" width="7" height="7"/><rect x="' + (p[0] + 1) + '" y="' + (p[1] + 1) + '" width="5" height="5" fill="#fff"/><rect x="' + (p[0] + 2) + '" y="' + (p[1] + 2) + '" width="3" height="3"/>'; }); return '<svg viewBox="0 0 25 25" fill="#1a1411" shape-rendering="crispEdges">' + q + '</svg>'; }

  var V = {};
  V.splash = function () {
    return '<div class="view splash">' + sb(true) + '<div><div class="mark">س</div><h1>Sufra</h1><p>Reserve the table · احجز طاولتك</p></div><div class="bottom"><button class="btn btn--brand" data-go="language">' + T('app.getStarted') + '</button></div></div>';
  };
  V.language = function () {
    return '<div class="view">' + sb() + '<div class="scroll pad"><div style="margin-top:20px" class="iconbtn">' + ic('globe') + '</div><h1 class="h1" style="margin-top:18px">' + T('app.chooseLang') + '</h1><p class="muted" style="margin-top:6px">You can change this anytime in your profile.</p><div class="langs">' +
      window.SUFRA_LANGS.map(function (l) { var sub = { en: 'English', ar: 'Arabic · right-to-left', fr: 'French', es: 'Spanish' }[l.code]; return '<button data-lang-btn="' + l.code + '"><span>' + l.short + '</span><div>' + l.label + '<small>' + sub + '</small></div><em></em></button>'; }).join('') +
      '</div></div><div style="padding:16px 20px 34px"><button class="btn btn--brand" data-go="onboarding">' + T('b.continue') + '</button></div></div>';
  };
  V.onboarding = function () {
    return '<div class="view onb">' + sb(true) + '<div class="onb__img"><img src="' + IMG('1552566626-52f8b828add9', 800) + '" alt=""></div><div class="onb__b"><div class="dots"><i class="on"></i><i></i><i></i></div><h1 class="h1">' + T('app.onb1') + '</h1><p>' + T('app.onb1t') + '</p><button class="btn btn--brand" data-go="home">' + T('b.continue') + '</button><button class="btn" style="color:#cdbfb1;height:44px;margin-top:6px" data-go="home">' + T('app.skip') + '</button></div></div>';
  };
  V.home = function () {
    var n = r();
    return '<div class="view">' + sb() + '<div class="scroll">' +
      '<div class="top"><div class="loc">' + T('app.hello') + '<b>' + ic('pin', 14) + ' Old Town</b></div><div style="display:flex;gap:8px"><button class="iconbtn" data-go="notifications" style="position:relative">' + ic('bell') + '<span style="position:absolute;top:9px;right:10px;width:8px;height:8px;border-radius:50%;background:var(--brand)"></span></button><img class="avatar" data-go="profile" src="' + IMG('1438761681033-6461ffad8d80', 120) + '" alt=""></div></div>' +
      '<h1 class="h1 pad" style="margin-top:16px">' + T('app.where') + '</h1>' +
      '<button class="sbar" data-go="search" style="width:calc(100% - 40px)">' + ic('search', 18) + '<span>' + T('search.where') + '</span><b>' + ic('filter', 16) + '</b></button>' +
      '<div class="chips"><button class="chip on">' + T('common.tonight') + '</button><button class="chip">2 ' + T('common.guests') + '</button><button class="chip">Terrace</button><button class="chip">Halal</button><button class="chip">Date night</button></div>' +
      '<div class="sechd"><b class="h2">' + T('app.upcoming') + '</b></div>' +
      '<button class="next" data-go="confirmed" style="width:calc(100% - 40px)"><img src="' + IMG(n.img, 200) + '" alt=""><div style="text-align:start"><small>In 4 days</small><b>' + n.name + '</b><span>Fri 18 Dec · 20:15 · 2 ' + T('common.guests') + '</span></div></button>' +
      '<div class="sechd"><b class="h2">' + T('sec.tonight') + '</b><a data-go="search">' + T('common.viewAll') + '</a></div>' +
      '<div class="hs">' + D.slice(0, 5).map(function (x) { return '<button class="card" data-go="restaurant" data-id="' + x.id + '"><div class="card__img"><img src="' + IMG(x.img, 600) + '" alt=""><em>' + x.badge + '</em><i>' + ic('heart', 16) + '</i></div><div class="card__b"><div class="row"><b>' + x.name + '</b><span class="rate">' + x.rating + '</span></div><small>' + x.cuisine + ' · ' + x.area + ' · ' + x.price + '</small><div class="slots">' + x.slots.slice(0, 3).map(function (s) { return '<span class="slot">' + s + '</span>'; }).join('') + '</div></div></button>'; }).join('') + '</div>' +
      '<div class="sechd"><b class="h2">' + T('sec.cuisines') + '</b></div><div class="cuis">' + window.SUFRA_CUISINES.slice(0, 8).map(function (c) { return '<button class="cui" data-go="search"><img src="' + IMG(c.img, 200) + '" alt="">' + c.n + '</button>'; }).join('') + '</div>' +
      '<div class="sechd"><b class="h2">' + T('sec.trending') + '</b></div><div class="list">' + D.slice(5).map(function (x) { return '<button class="li" data-go="restaurant" data-id="' + x.id + '"><img src="' + IMG(x.img, 300) + '" alt=""><div><div class="row"><b>' + x.name + '</b><span class="rate">' + x.rating + '</span></div><small>' + x.cuisine + ' · ' + x.area + '</small><div class="slots">' + x.slots.slice(0, 3).map(function (s) { return '<span class="slot">' + s + '</span>'; }).join('') + '</div></div></button>'; }).join('') + '</div>' +
      '</div>' + tabs('home') + '</div>';
  };
  V.search = function () {
    var pos = [[24, 30], [64, 42], [46, 24], [78, 30], [34, 46], [56, 54]];
    return '<div class="view">' + sb() + '<div class="mapv"><svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice"><rect width="390" height="844" fill="#ece5d7"/><path d="M-20 560 C 80 520, 160 600, 260 540 S 380 470, 420 500 L420 860 L-20 860Z" fill="#cfe0e6"/><rect x="40" y="160" width="110" height="90" rx="14" fill="#d9e4c9"/><g stroke="#fff" stroke-width="10" fill="none"><path d="M0 300 H390"/><path d="M0 450 C120 430 260 470 390 430"/><path d="M190 0 V560"/><path d="M80 0 L130 560"/><path d="M310 0 L290 520"/></g><circle cx="200" cy="360" r="9" fill="#2f5aa8" stroke="#fff" stroke-width="3"/><circle cx="200" cy="360" r="26" fill="#2f5aa8" opacity=".15"/></svg>' +
      D.slice(0, 6).map(function (x, i) { return '<button class="mpin' + (i === 0 ? ' on' : '') + '" data-go="restaurant" data-id="' + x.id + '" style="left:' + pos[i][0] + '%;top:' + pos[i][1] + '%">★ ' + x.rating + '</button>'; }).join('') + '</div>' +
      '<div class="float-top"><div class="sbar" style="margin-top:4px">' + ic('search', 18) + '<span style="color:var(--ink)">Italian · Tonight · 2</span><b>' + ic('filter', 16) + '</b></div><div class="chips"><button class="chip on">Italian</button><button class="chip">$$</button><button class="chip">4.5+</button><button class="chip">Outdoor</button><button class="chip">Open now</button></div></div>' +
      '<div class="sheet"><div class="pad row" style="margin-bottom:10px"><b class="h2">8 ' + T('f.results') + '</b><span class="muted" style="font-size:12.5px">' + T('f.sort') + '</span></div><div class="hs">' + D.slice(0, 4).map(function (x) { return '<button class="card" style="min-width:270px" data-go="restaurant" data-id="' + x.id + '"><div class="card__img" style="height:110px"><img src="' + IMG(x.img, 500) + '" alt=""><em>' + x.badge + '</em></div><div class="card__b"><div class="row"><b>' + x.name + '</b><span class="rate">' + x.rating + '</span></div><small>' + x.cuisine + ' · ' + x.area + '</small><div class="slots">' + x.slots.slice(0, 3).map(function (s) { return '<span class="slot">' + s + '</span>'; }).join('') + '</div></div></button>'; }).join('') + '</div><div style="height:14px"></div></div><div style="flex:1"></div>' + tabs('search') + '</div>';
  };
  V.restaurant = function () {
    var x = r();
    return '<div class="view"><div class="scroll" style="padding-top:0">' + sb(true) +
      '<div class="hero"><img src="' + IMG(x.img, 900) + '" alt=""><div class="acts"><button class="iconbtn" data-go="home">' + ic('back') + '</button><div><button class="iconbtn">' + ic('share', 18) + '</button><button class="iconbtn" style="color:var(--brand)">' + ic('heart', 18) + '</button></div></div><span class="count">1 / 48</span></div>' +
      '<div class="rbody"><span class="rate">' + x.rating + ' · ' + x.reviews.toLocaleString() + ' ' + T('common.reviews') + '</span><h1 class="h1" style="margin-top:10px">' + x.name + '</h1><div class="meta"><span>' + x.cuisine + '</span>·<span>' + x.area + '</span>·<span>' + x.price + '</span>·<span style="color:var(--ok);font-weight:700">' + T('common.open') + '</span></div>' +
      '<div class="facts"><div><b>1.2 km</b>Distance</div><div><b>~1h 45</b>Avg. stay</div><div><b>Free</b>Cancel</div></div>' +
      '<div class="seg"><button class="on">' + T('r.menu') + '</button><button>' + T('r.reviews') + '</button><button>' + T('r.about') + '</button></div>' +
      '<div class="dish"><img src="' + IMG(x.dish, 200) + '" alt=""><div><strong>Chef’s signature</strong><small>Most ordered this month</small></div><b>$18</b></div>' +
      '<div class="dish"><img src="' + IMG('1540189549336-e6e99c3679fe', 200) + '" alt=""><div><strong>Garden salad</strong><small>Fennel, citrus, pistachio</small></div><b>$12</b></div>' +
      '<div class="dish"><img src="' + IMG('1565958011703-44f9829ba187', 200) + '" alt=""><div><strong>House dessert</strong><small>Made fresh daily</small></div><b>$9</b></div>' +
      '<p class="lbl">' + T('r.facilities') + '</p><div class="chips" style="padding:0;flex-wrap:wrap">' + x.tags.concat(['Valet', 'Kids menu', 'Step-free']).map(function (t) { return '<span class="chip">' + t + '</span>'; }).join('') + '</div></div></div>' +
      '<div class="cta"><div><b>' + T('common.tonight') + '</b><small>' + x.slots.length + ' tables left</small></div><button class="btn btn--brand" data-go="booking">' + T('common.book') + '</button></div></div>';
  };
  function bookingBody() {
    var areas = [['Terrace', '1552566626-52f8b828add9'], ['Main room', '1555396273-367ea4eb4db5'], ['Window', '1587899897387-091ebd01a6b2'], ['Counter', '1600565193348-f74bd3c7ccdf']];
    var times = ['18:30', '19:00', '19:30', '20:00', '20:15', '20:45', '21:00', '21:30'];
    return '<div class="hdr">' + '<button class="iconbtn" data-go="restaurant">' + ic('back') + '</button><h2>' + T('b.title') + '</h2></div><div class="scroll" style="padding-top:0"><div class="pad">' +
      '<div class="mini"><img src="' + IMG(r().img, 200) + '" alt=""><div><b>' + r().name + '</b><small>' + r().cuisine + ' · ' + r().area + '</small></div></div>' +
      '<p class="lbl">' + T('search.date') + '</p><div class="days">' + days.map(function (d, i) { return '<button class="day' + (i === S.day ? ' on' : '') + '" data-day="' + i + '">' + d[0] + '<b>' + d[1] + '</b>Dec</button>'; }).join('') + '</div>' +
      '<p class="lbl">' + T('search.guests') + '</p><div class="party">' + [1, 2, 3, 4, 5, '6+'].map(function (p) { return '<button class="' + (p === S.party ? 'on' : '') + '" data-party="' + p + '">' + p + '</button>'; }).join('') + '</div>' +
      '<p class="lbl">' + T('search.time') + '</p><div class="times">' + times.map(function (t) { return '<button data-time="' + t + '" class="' + (t === S.time ? 'on' : '') + '"' + (t === '19:30' || t === '20:00' ? ' disabled' : '') + '>' + t + '</button>'; }).join('') + '</div>' +
      '<p class="lbl">' + T('b.s2') + '</p><div class="areas">' + areas.map(function (a, i) { return '<button class="area' + (i === S.area ? ' on' : '') + '" data-area="' + i + '"><img src="' + IMG(a[1], 300) + '" alt=""><span>' + a[0] + '</span></button>'; }).join('') + '</div><div style="height:20px"></div></div></div>' +
      '<div class="cta"><div><b>' + dayLabel() + '</b><small>' + S.time + ' · ' + S.party + ' ' + T('common.guests') + '</small></div><button class="btn btn--brand" data-go="extras">' + T('b.continue') + '</button></div>';
  }
  V.booking = function () { return '<div class="view">' + sb() + '<div style="height:50px;flex-shrink:0"></div>' + bookingBody() + '</div>'; };
  V.extras = function () {
    var n = S.addons.length, total = S.addons.reduce(function (s, id) { return s + window.SUFRA_ADDONS.filter(function (a) { return a.id === id; })[0].price; }, 0);
    return '<div class="view">' + sb() + '<div style="height:50px;flex-shrink:0"></div>' + bookingBody() + '<div class="dim" data-go="booking"></div><div class="bsheet"><div class="inner">' +
      '<div class="row"><b class="h2">' + T('b.summary') + '</b><span class="rate" style="background:#fff6e6">' + ic('clock', 12) + ' 9:41 held</span></div>' +
      '<div class="mini" style="margin-top:12px"><img src="' + IMG(r().img, 200) + '" alt=""><div><b>' + r().name + '</b><small>' + dayLabel() + ' · ' + S.time + ' · ' + S.party + ' ' + T('common.guests') + '</small></div></div>' +
      '<div class="prog">' + (n ? 'Welcome drink unlocked 🥂' : 'Add an extra to unlock a welcome drink') + '<i style="--p:' + Math.min(100, 34 + n * 22) + '%"></i></div>' +
      '<p class="lbl" style="margin-top:14px">' + T('b.addons') + '</p><div class="ups">' + window.SUFRA_ADDONS.map(function (a) { var on = S.addons.indexOf(a.id) > -1; return '<button class="up' + (on ? ' on' : '') + '" data-addon="' + a.id + '"><img src="' + IMG(a.img, 300) + '" alt=""><div><b>' + a.name + '</b><em>+$' + a.price + '</em><span>' + (on ? '✓ ' + T('b.added') : '+ ' + T('b.add')) + '</span></div></button>'; }).join('') + '</div>' +
      '<div style="margin-top:12px"><div class="sum"><span>' + T('b.occasion') + '</span><b>Anniversary</b></div><div class="sum"><span>' + T('b.s3') + '</span><b>$' + total + '</b></div><div class="sum" style="border:0"><span>Deposit</span><b>None</b></div></div></div>' +
      '<div style="padding:12px 20px 0"><button class="btn btn--brand" data-go="confirmed">' + T('b.confirm') + '</button></div></div></div>';
  };
  V.confirmed = function () {
    var x = r();
    return '<div class="view conf">' + sb(true) + '<div class="scroll"><div class="tick">✓</div><h1>' + T('b.done') + '</h1><p class="ref">Ref SF-48219 · sent by email & SMS</p>' +
      '<div class="tk"><div class="tk__top"><img src="' + IMG(x.img, 200) + '" alt=""><div><b>' + x.name + '</b><small class="muted">' + x.area + ' · 14 Vine Street</small></div></div><div class="tk__grid"><div><small>' + T('search.date') + '</small><b>' + dayLabel() + '</b></div><div><small>' + T('search.time') + '</small><b>' + S.time + '</b></div><div><small>' + T('search.guests') + '</small><b>' + S.party + '</b></div><div><small>' + T('b.s2') + '</small><b>Terrace · T4</b></div></div>' +
      '<div class="tk__qr">' + qr() + '<div><b>' + T('app.showQR') + '</b><p class="muted" style="font-size:12.5px;margin-top:4px">Reminder set for 3 hours before your table.</p></div></div></div>' +
      '<div class="qa"><button>' + ic('cal', 20) + T('b.calendar') + '</button><button>' + ic('nav', 20) + T('b.directions') + '</button><button data-go="bookings">' + ic('clock', 20) + T('b.manage') + '</button></div>' +
      '<div class="pad" style="padding-bottom:20px"><button class="btn btn--ghost" data-go="home">' + T('nav.home') + '</button></div></div></div>';
  };
  V.bookings = function () {
    var b = [['olivo', 'Fri 18 Dec · 20:15 · 2', 'Confirmed', ''], ['sakura', 'Sat 26 Dec · 20:00 · 4', 'Awaiting restaurant', 'p']];
    return '<div class="view">' + sb() + '<div class="scroll"><h1 class="h1 pad" style="margin:10px 0 14px">' + T('nav.bookings') + '</h1><div class="pad"><div class="seg"><button class="on">' + T('a.upcoming') + '</button><button>' + T('a.past') + '</button></div></div>' +
      b.map(function (x) { var d = D.filter(function (y) { return y.id === x[0]; })[0]; return '<div class="bk"><div class="bk__img"><img src="' + IMG(d.img, 600) + '" alt=""><em class="' + x[3] + '">' + x[2] + '</em></div><div class="bk__b"><b>' + d.name + '</b><small>' + x[1] + ' ' + T('common.guests') + '</small><div class="bk__a"><button class="p" data-go="confirmed">' + T('b.manage') + '</button><button data-go="booking">' + T('a.modify') + '</button><button style="color:var(--brand)">' + T('a.cancel') + '</button></div></div></div>'; }).join('') +
      '<div class="sechd"><b class="h2">' + T('a.past') + '</b></div><div class="list">' + ['layali', 'jardin'].map(function (id) { var d = D.filter(function (y) { return y.id === id; })[0]; return '<div class="li"><img src="' + IMG(d.img, 300) + '" alt=""><div><b>' + d.name + '</b><small>Completed · 5 Dec</small><div class="slots"><span class="slot">' + T('a.rebook') + '</span><span class="slot" style="background:var(--sand);color:var(--ink)">★ ' + T('a.review') + '</span></div></div></div>'; }).join('') + '</div></div>' + tabs('bookings') + '</div>';
  };
  V.notifications = function () {
    var n = [['🎉', '#e8f3ec', 'Reservation confirmed', 'Olivo Trattoria · Fri 18 Dec at 20:15 for 2. Your cake will be ready.', 'Just now', 1], ['⏰', '#fff6e6', 'Reminder', 'Your table at Olivo Trattoria is in 3 hours. Tap for directions.', 'Fri 17:15', 1], ['✉️', '#eaf0fb', 'Restaurant replied', 'Sakura Omakase: “We’ve noted the window seat request.”', '2h ago', 0], ['⭐', '#fbeceb', 'How was Layali Mezze?', 'Share a quick review and earn 50 points.', 'Yesterday', 0], ['%', '#f3eadb', 'Offer from a saved restaurant', 'Ember Grill: complimentary dessert Mon–Wed.', '2 days ago', 0]];
    return '<div class="view">' + sb() + '<div class="scroll" style="background:linear-gradient(#3b2a22 0,#3b2a22 170px,var(--cream) 170px)">' +
      '<div class="push"><span class="ap">س</span><div style="flex:1"><b>SUFRA <small>now</small></b>Your table at Olivo Trattoria is confirmed for Fri 20:15 · 2 guests ✓</div></div>' +
      '<div class="hdr" style="padding-top:14px"><button class="iconbtn" data-go="home">' + ic('back') + '</button><h2>' + T('app.notifs') + '</h2></div>' +
      n.map(function (x) { return '<div class="nt' + (x[5] ? ' new' : '') + '"><i style="background:' + x[1] + '">' + x[0] + '</i><div><b>' + x[2] + '</b><p>' + x[3] + '</p><small>' + x[4] + '</small></div></div>'; }).join('') + '</div>' + tabs('') + '</div>';
  };
  V.profile = function () {
    var cur = window.SUFRA_LANGS.filter(function (l) { return l.code === window.SUFRA_LANG; })[0];
    return '<div class="view">' + sb() + '<div class="scroll"><div class="pf"><img src="' + IMG('1438761681033-6461ffad8d80', 200) + '" alt=""><b class="h2">Sara Al Mansouri</b><p class="muted" style="font-size:13px">sara@example.com · +44 7700 900123</p></div>' +
      '<div class="tier"><small>Sufra Rewards</small><b>Gold · 1,240 pts</b><small>760 pts to Platinum — free dessert on every booking</small><i></i></div>' +
      '<div class="menu"><button data-go="language"><i>' + ic('globe', 18) + '</i>' + T('a.lang') + '<span>' + cur.label + '</span></button><button data-go="notifications"><i>' + ic('bell', 18) + '</i>' + T('a.notif') + '<span>Push · SMS · Email</span></button><button><i>' + ic('heart', 18) + '</i>' + T('a.favourites') + '<span>12</span></button><button><i>' + ic('cal', 18) + '</i>' + T('nav.bookings') + '<span>2 upcoming</span></button></div>' +
      '<div class="menu" style="margin-top:14px"><button>Face ID login<span class="tg on"></span></button><button>Dark mode<span class="tg"></span></button><button>Help & support</button><button style="color:var(--brand)">Sign out</button></div><div style="height:24px"></div></div>' + tabs('profile') + '</div>';
  };

  function render() {
    var name = (location.hash || '#' + (qs.get('screen') || 'splash')).slice(1);
    if (!V[name]) name = 'home';
    screen.innerHTML = V[name]();
    screen.querySelectorAll('[data-lang-btn]').forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-lang-btn') === window.SUFRA_LANG); });
  }
  screen.addEventListener('click', function (e) {
    var a;
    if ((a = e.target.closest('[data-day]'))) { S.day = +a.dataset.day; return render(); }
    if ((a = e.target.closest('[data-party]'))) { S.party = a.dataset.party === '6+' ? '6+' : +a.dataset.party; return render(); }
    if ((a = e.target.closest('[data-time]'))) { if (!a.disabled) { S.time = a.dataset.time; render(); } return; }
    if ((a = e.target.closest('[data-area]'))) { S.area = +a.dataset.area; return render(); }
    if ((a = e.target.closest('[data-addon]'))) { var id = a.dataset.addon, i = S.addons.indexOf(id); if (i > -1) S.addons.splice(i, 1); else S.addons.push(id); return render(); }
    if ((a = e.target.closest('.seg button'))) { a.parentNode.querySelectorAll('button').forEach(function (x) { x.classList.remove('on'); }); a.classList.add('on'); }
    if ((a = e.target.closest('.tg'))) { a.classList.toggle('on'); }
    if ((a = e.target.closest('[data-go]'))) { if (a.dataset.id) S.id = a.dataset.id; location.hash = a.dataset.go; }
  });
  window.addEventListener('hashchange', render);
  document.addEventListener('sufra:lang', render);
})();
