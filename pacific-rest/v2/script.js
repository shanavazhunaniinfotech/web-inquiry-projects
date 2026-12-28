(function () {
  'use strict';
  /* ---------- Content to edit ---------- */
  var SITE = 'https://australianbackpackers.com.au/';
  /* The trip, in the order people need it. Set "link" to the partner's referral link once approved. */
  var STEPS = [
    { id: 'cover', when: 'Before you fly', name: 'Travel and health cover', why: 'A working holiday visa does not automatically give you Medicare.', cta: 'Compare cover', link: '', i: 'M12 3l7 3v5.500c0 4.500-3 7.700-7 9.500-4-1.800-7-5-7-9.500V6zM12 8.500v6M9 11.500h6' },
    { id: 'bed', when: 'First week', name: 'Hostel for your first nights', why: 'A bed, and an address while you get set up.', cta: 'Find a hostel', link: '', i: 'M3 19V6M3 16h18v3M21 16v-2.500a3 3 0 0 0-3-3h-7V16M7 10.500a1.700 1.700 0 1 0 0 .1' },
    { id: 'sim', when: 'First week', name: 'Australian SIM card', why: 'Employers and banks will want a local number.', cta: 'See SIM plans', link: '', i: 'M6 3h8l4 4v14H6zM9 12h6v5.500H9zM12 12v5.500' },
    { id: 'bank', when: 'First week', name: 'Australian bank account', why: 'Where your wages go. Some banks let you start early.', cta: 'See accounts', link: '', i: 'M3 6h18v12H3zM3 10h18M6.500 14.500h4' },
    { id: 'van', when: 'After the farm', name: 'Campervan hire', why: 'See the coast once your days are done.', cta: 'See campervans', link: '', i: 'M3 17V7h11l5 5h2v5h-2.500M3 17h2M9.500 17h5M14 7v5h5M7.200 15a2 2 0 1 0 .1 0M16.700 15a2 2 0 1 0 .1 0' },
    { id: 'tax', when: 'Before you leave', name: 'Tax return and super help', why: 'Check for a refund and claim your super.', cta: 'Get tax help', link: '', i: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6' }
  ];
  var STAGES = [
    { tab: 'Before you go', img: '../img/trail', alt: 'Two backpackers on a coastal trail', h: 'Pick the right visa first', todo: ['See if you need the 417 or the 462', 'Check your health cover', 'Copy your passport and visa papers'], guide: ['Read the visa guide', 'specified-work-visa-rules/'], add: 'cover' },
    { tab: 'First week', img: '../img/cafe', alt: 'Backpacker using a phone at a cafe beside Sydney Harbour', h: 'Phone, bank, tax number', todo: ['Get an Australian SIM card', 'Finish your bank identity check', 'Apply for your free Tax File Number'], guide: ['Read the arrival guide', 'australian-bank-account-arrival-checklist/'], add: 'sim' },
    { tab: 'On the farm', img: 'img/picker', alt: 'Workers tipping apples into a bin in an orchard', h: 'Make every day count', todo: ['Use the postcode of the farm itself', 'Confirm the work is on the approved list', 'Keep every payslip and your contract'], guide: ['Read the regional work guide', 'eligible-postcodes/'], add: 'bank' },
    { tab: 'Going home', img: '../img/sydney', alt: 'Sydney Opera House and Harbour Bridge', h: 'Take your money with you', todo: ['Check your income statement in myGov', 'Find all of your super accounts', 'Claim your super once your visa has ended'], guide: ['Read the tax and super guide', 'tfn-superannuation-guide/'], add: 'tax' }
  ];
  /* Sample vans, prices and deals until rental partners are connected. */
  var PLACES = ['Cairns', 'Airlie Beach', 'Bundaberg', 'Brisbane', 'Byron Bay', 'Sydney', 'Melbourne'];
  var VANS = [
    { id: 'turtle', name: 'Pop-top campervan', sleeps: 2, rate: 69, note: 'cheapest on fuel', alt: 'Silver campervan with its roof raised beside a lake' },
    { id: 'pelican', name: 'High-top campervan', sleeps: 3, rate: 95, note: 'stand up inside', alt: 'High-roof campervan with its side door open' },
    { id: 'goanna', name: '4WD with rooftop tent', sleeps: 4, rate: 139, note: 'for dirt roads', alt: 'White four-wheel drive with a yellow rooftop tent' },
    { id: 'dugong', name: 'Motorhome', sleeps: 4, rate: 159, note: 'shower and toilet', alt: 'Motorhome parked near palm trees' }
  ];
  /* Regional Australia list, from the Eligible Postcodes guide */
  var AREAS = [
    ['New South Wales', '2311-2312 2328-2411 2420-2490 2536-2551 2575-2594 2618-2739 2787-2898'], ['Norfolk Island', '2899'],
    ['Victoria', '3139 3211-3334 3340-3424 3430-3649 3658-3749 3753 3756 3758 3762 3764 3778-3781 3783 3797 3799 3810-3909 3921-3925 3945-3974 3979 3981-3996'],
    ['Queensland', '4124-4125 4133 4211 4270-4272 4275 4280 4285 4287 4307-4499 4510 4512 4515-4519 4522-4899'],
    ['South Australia', '5000-5799'], ['Western Australia', '6041-6044 6055-6056 6069 6076 6083-6084 6111 6121-6126 6200-6799'],
    ['Tasmania', '7000-7799'], ['the Northern Territory', '0800-0899']
  ];
  var NOTES = [
    ['.copy', 'Why this is first', 'Backpackers search for things like fruit picking in January. The map answers it straight away, and each town can later have its own page for Google.', 'Earns through job clicks and featured farms.'],
    ['.days-h', 'Why here', 'Next they ask if the work will be enough for a visa. Four taps give a clear date and the days for each month.', 'Brings people back before March 2027.'],
    ['.post h2', 'Why one big number', 'It does one job, so it needs no instructions.'],
    ['.jobs-in > div + div', 'Why here', 'They know the season, the date and the postcode, so they are ready to apply.', 'Earns through featured jobs paid by farms.'],
    ['.vs', 'Why after jobs', 'The road trip is the reward. People see the full price, not just the night rate.', 'Earns a commission on each booking. Likely the highest value offer.'],
    ['.guides h2', 'Why four steps', 'Everyone can spot where they are in one look, and each step has one matching offer.', 'Earns through SIM, bank and insurance partners.'],
    ['.check > div', 'Why a free checklist', 'People gladly leave an email for something they need on the farm.', 'Brings them back for new jobs and offers.'],
    ['.end h2', 'Why last', 'A harvest alert is a real reason to leave an email.', 'Builds a list you can send jobs and offers to.']
  ];

  /* ---------- Helpers ---------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, DAY = 864e5, root = document.documentElement;
  var now = new Date(), today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()), CUT = Date.UTC(2027, 1, 28);
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function iso(t) { return new Date(t).toISOString().slice(0, 10); }
  function say(t, y) { var d = new Date(t); return d.getUTCDate() + ' ' + MON[d.getUTCMonth()] + (y ? ' ' + d.getUTCFullYear() : ''); }
  function money(n) { return '$' + Math.round(n).toLocaleString('en-AU'); }
  function load(k, f) { try { return JSON.parse(localStorage.getItem('ab2-' + k)) || f; } catch (e) { return f; } }
  function save(k, v) { try { localStorage.setItem('ab2-' + k, JSON.stringify(v)); } catch (e) {} }
  function and(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }

  /* ---------- Harvest map ---------- */
  function inSeason(r, m) { return r.split(' ').some(function (x) { x = x.split('-'); var a = +x[0], b = +x[1]; return a <= b ? m >= a && m <= b : m >= a || m <= b; }); }
  function crops(t, m) { return t[4].filter(function (c) { return inSeason(c[1], m); }).map(function (c) { return c[0]; }); }
  /* Towns to name first when the map is busy */
  var FIRST = ['Bundaberg', 'Mildura', 'Young', 'Darwin', 'Carnarvon', 'Huonville', 'Bowen', 'Kununurra', 'Katherine', 'Manjimup', 'Margaret River', 'Tully', 'Emerald', 'Moree', 'Renmark', 'Griffith', 'Coffs Harbour', 'Caboolture', 'Stanthorpe'];
  var month = now.getMonth() + 1, sel = -1, map = $('#map');
  map.innerHTML = '<svg viewBox="-20 -20 1040 ' + (LAND_H + 40) + '" role="img" aria-label="Map of Australia with a pin on each region that is in season"><defs><clipPath id="au"><path d="' + LAND + '"/></clipPath></defs><path class="reef r2" d="' + LAND + '"/><path class="reef" d="' + LAND + '"/><g clip-path="url(#au)"><image href="img/land.webp" x="-10" y="-10" width="1020" height="' + (LAND_H + 20) + '" preserveAspectRatio="xMidYMid slice"/></g></svg><div class="pins">' +
    TOWNS.map(function (t, i) { return '<button class="pin' + (t[2] > 770 ? ' l' : '') + '" data-t="' + i + '" style="left:' + (t[2] + 20) / 10.4 + '%;top:' + (t[3] + 20) / (LAND_H + 40) * 100 + '%"><i></i><span>' + t[0] + '</span></button>'; }).join('') + '</div>';
  var pins = $$('.pin', map);
  var counts = MON.map(function (_, m) { return TOWNS.filter(function (t) { return crops(t, m + 1).length; }).length; }), top = Math.max.apply(0, counts);
  $('#months').innerHTML = MON.map(function (n, i) { return '<button data-m="' + (i + 1) + '" aria-label="' + n + ', ' + counts[i] + ' regions in season"><i style="height:' + Math.round(counts[i] / top * 56) + 'px"></i><span>' + n.slice(0, 1) + '<em>' + n.slice(1, 3) + '</em></span></button>'; }).join('');
  function labels() {
    var used = [], base = map.getBoundingClientRect(), small = base.width < 560, n = 0;
    var ord = pins.map(function (p, i) { return i; }).filter(function (i) { return pins[i].classList.contains('on'); });
    ord.sort(function (a, b) { return rank(a) - rank(b); });
    function rank(i) { if (i === sel) return -1; var k = FIRST.indexOf(TOWNS[i][0]); return k < 0 ? 99 : k; }
    ord.forEach(function (i) { var d = $('i', pins[i]).getBoundingClientRect(); used.push([d.left, d.top, d.right, d.bottom, i]); });
    ord.forEach(function (i) {
      var r = $('span', pins[i]).getBoundingClientRect(), hit = r.left < 4 || r.right > root.clientWidth - 4 || used.some(function (u) { return u[4] !== i && r.left < u[2] + 3 && r.right > u[0] - 3 && r.top < u[3] + 1 && r.bottom > u[1] - 1; });
      var ok = i === sel || (!hit && n < (small ? 6 : 14));
      pins[i].classList.toggle('named', ok); if (ok) { n++; used.push([r.left, r.top, r.right, r.bottom, i]); }
    });
  }
  function drawTown() {
    var t = TOWNS[sel], c = crops(t, month);
    $('#town').innerHTML = '<div class="t-top"><h2>' + t[0] + '</h2><p>' + t[1] + '</p><button class="nxt" data-next>Next region</button></div><table><caption class="vh">Seasons in ' + t[0] + '</caption><tbody>' + t[4].map(function (x) {
      return '<tr class="' + (c.indexOf(x[0]) > -1 ? 'now' : '') + '"><th scope="row">' + x[0] + '</th><td><span class="vh">' + x[1].split(' ').map(function (r) { r = r.split('-'); return MON[r[0] - 1] + ' to ' + MON[r[1] - 1]; }).join(', ') + '</span><b aria-hidden="true">' + MON.map(function (_, m) { return '<i class="' + (inSeason(x[1], m + 1) ? 'y' : '') + (m + 1 === month ? ' c' : '') + '"></i>'; }).join('') + '</b></td></tr>';
    }).join('') + '</tbody></table><div class="t-act"><a class="btn" href="https://mybackpackerjobs.com.au/jobs/" target="_blank" rel="noopener">Find farm jobs</a><a class="btn line" href="#alerts" data-alert="' + sel + '">Get a harvest alert</a></div>';
  }
  function pick(i) { sel = i; pins.forEach(function (p, j) { p.classList.toggle('sel', j === i); p.setAttribute('aria-pressed', j === i); }); labels(); drawTown(); }
  function setMonth(m) {
    month = m; var tally = {}, live = [];
    TOWNS.forEach(function (t, i) { var c = crops(t, m), on = !!c.length; pins[i].classList.toggle('on', on); pins[i].disabled = !on; pins[i].setAttribute('aria-label', t[0] + ', ' + and(c)); if (on) live.push(i); c.forEach(function (x) { if (x !== 'Vegetables') tally[x] = (tally[x] || 0) + 1; }); });
    $$('#months button').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.m === m); });
    var best = Object.keys(tally).sort(function (a, b) { return tally[b] - tally[a]; }).slice(0, 3).map(function (x) { return x.toLowerCase(); });
    $('#mSay').innerHTML = '<b>' + MON[m - 1] + '</b> is good for ' + and(best) + '. Tap a pin to see what is in season there.';
    if (live.indexOf(sel) < 0) { sel = live[0]; FIRST.some(function (n) { return live.some(function (i) { if (TOWNS[i][0] === n) { sel = i; return true; } }); }); }
    pick(sel);
  }
  $('#months').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) setMonth(+b.dataset.m); });
  map.addEventListener('click', function (e) { var b = e.target.closest('.pin'); if (b) pick(+b.dataset.t); });
  $('#am').innerHTML = TOWNS.map(function (t, i) { return '<option value="' + i + '">' + t[0] + '</option>'; }).join('');
  $('#town').addEventListener('click', function (e) { var a = e.target.closest('[data-alert]'); if (a) $('#am').value = a.dataset.alert;
    if (e.target.closest('[data-next]')) { var i = sel; do i = (i + 1) % TOWNS.length; while (!pins[i].classList.contains('on')); pick(i); $('[data-next]').focus(); } });
  setMonth(month); addEventListener('resize', labels); if (document.fonts) document.fonts.ready.then(labels);

  /* Footer: small map and links to regions in season this month */
  var nowM = now.getMonth() + 1, nowT = FIRST.map(function (n) { return TOWNS.map(function (t) { return t[0]; }).indexOf(n); }).filter(function (i) { return crops(TOWNS[i], nowM).length; }).slice(0, 4);
  $('#fMon').textContent = 'In season in ' + MON[nowM - 1];
  $('#fNow').innerHTML = nowT.map(function (i) { return '<a href="#top" data-town="' + i + '">' + TOWNS[i][0] + '</a>'; }).join('');
  $('#fMap').innerHTML = '<svg viewBox="-20 -20 1040 ' + (LAND_H + 40) + '" aria-hidden="true"><path class="reef r2" d="' + LAND + '"/><path class="reef" d="' + LAND + '"/><g clip-path="url(#au)"><image href="img/land.webp" x="-10" y="-10" width="1020" height="' + (LAND_H + 20) + '" preserveAspectRatio="xMidYMid slice"/></g>' + nowT.map(function (i) { return '<circle cx="' + TOWNS[i][2] + '" cy="' + TOWNS[i][3] + '" r="17"/>'; }).join('') + '</svg>';
  $('#fNow').addEventListener('click', function (e) { var a = e.target.closest('[data-town]'); if (a) { setMonth(nowM); pick(+a.dataset.town); } });

  /* ---------- Visa days ---------- */
  var WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], val = function (n) { return $('[name=' + n + ']:checked').value; };
  var dn = $('#done'), st = $('#start'); st.min = iso(today); st.value = iso(Math.max(today + 7 * DAY, today));
  function days() {
    var uk = val('pp') === 'uk', third = val('yr') === '3', d = Math.min(200, +dn.value.replace(/\D/g, '') || 0), s = Date.parse(st.value), out = $('#ans');
    if (!s || s < today) s = today;
    $('#startSay').textContent = WD[new Date(s).getUTCDay()] + ' ' + say(s, 1);
    $('.q2').classList.toggle('off', uk); $$('.q2 input,.q2 button').forEach(function (e) { e.disabled = uk; });
    var guide = '<a class="btn ghost" href="' + SITE + 'working-holiday-visa-changes-second-third-visas/" target="_blank" rel="noopener">Read the visa guide</a>', job = '<a class="btn lite" href="https://mybackpackerjobs.com.au/jobs/" target="_blank" rel="noopener">Find farm work</a>';
    if (uk) { out.innerHTML = '<p class="tag ok">Exempt</p><p class="a-k">With a UK passport</p><p class="a-d">No farm days needed</p><p class="a-t">You do not have to do specified work for a second or third visa, and you do not need an invitation.</p><div class="a-b">' + guide + '</div>'; return; }
    var need = third ? 179 : 88, end = function () { return d >= need ? today : s + (need - d - 1) * DAY; }, fin = end(), late = fin > CUT;
    if (late && !third) { need = 120; fin = end(); }
    var ready = d >= need, cells = '';
    if (!ready) {
      var a = new Date(s), y = a.getUTCFullYear(), m = a.getUTCMonth(), t = Date.UTC(y, m, 1);
      while (t <= fin) {
        var nx = Date.UTC(y, ++m, 1), len = (nx - t) / DAY, from = Math.max(s, t), n = (Math.min(fin + DAY, nx) - from) / DAY;
        cells += '<li><i><b style="left:' + (from - t) / DAY / len * 100 + '%;width:' + n / len * 100 + '%"></b></i><span>' + MON[new Date(t).getUTCMonth()].slice(0, 3) + '</span><em>' + n + '</em></li>'; t = nx;
      }
    }
    out.innerHTML = '<p class="tag' + (late ? '' : ' ok') + '">' + (late ? 'New rules apply' : 'Current rules apply') + '</p><p class="a-k">' + (ready ? 'You can stop counting' : 'You reach ' + need + ' days on') + '</p><p class="a-d">' + (ready ? 'You have your ' + need + ' days' : say(fin, 1)) + '</p><p class="a-t">' + (late ? 'You will also need an invitation before you apply. You can register now.' : 'Apply by 28 February 2027 to use the current rules.') + '</p>' +
      (cells ? '<div class="cal"><p>Days to work each month, if you work full time every week</p><ul>' + cells + '</ul></div>' : '') + '<div class="a-b">' + (ready ? '' : job) + guide + '</div>';
  }
  $('#mad').addEventListener('input', days); $('#mad').addEventListener('change', function () { dn.value = Math.min(200, +dn.value.replace(/\D/g, '') || 0); if (st.value && st.value < st.min) st.value = st.min; days(); });
  $$('.step button').forEach(function (b) { b.addEventListener('click', function () { dn.value = Math.max(0, Math.min(200, (+dn.value || 0) + +b.dataset.s)); days(); }); });
  days();

  /* ---------- Postcode ---------- */
  var pc = $('#pc');
  function post() {
    var v = pc.value = pc.value.replace(/\D/g, '').slice(0, 4), hit, o = $('#pcRes');
    pc.className = '';
    if (v.length < 4) { o.innerHTML = '<p class="lead">Four numbers. Use the place you will work, not the head office.</p>'; return; }
    AREAS.forEach(function (a) { a[1].split(' ').forEach(function (r) { r = r.split('-'); if (+v >= +r[0] && +v <= +(r[1] || r[0])) hit = a[0]; }); });
    pc.className = hit ? 'yes' : 'no';
    o.innerHTML = hit ? '<h3>Yes, it is on the list</h3><p>' + v + ' is in ' + hit + ', part of Regional Australia. The job itself must also be approved work for your visa.</p>'
      : '<h3>No, it is not on the list</h3><p>Some tourism and disaster recovery work has its own list. <a href="' + SITE + 'eligible-postcodes/" target="_blank" rel="noopener">Check those areas</a> before you say no.</p>';
  }
  pc.addEventListener('focus', function () { pc.select(); }); pc.addEventListener('input', post); post();

  /* ---------- Trip drawer ---------- */
  var trip = load('trip', []).filter(function (k) { return step(k); }), ok = load('ok', {}), van = load('van', '');
  function step(k) { return STEPS.filter(function (s) { return s.id === k; })[0]; }
  function icon(s) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="' + s.i + '"/></svg>'; }
  function draw() {
    save('trip', trip); save('ok', ok); save('van', van);
    $$('.count').forEach(function (c) { c.textContent = trip.length; });
    var last = '', next = STEPS.filter(function (s) { return trip.indexOf(s.id) < 0; })[0];
    $('#dBody').innerHTML = '<p class="d-lead">' + (trip.length === 6 ? 'Everything is in your plan. Tick things off as you go.' : trip.length ? trip.length + ' of 6 in your plan. The empty steps are what is still missing.' : 'Six things to sort, in the order you will need them.') + '</p><ol class="tl">' + STEPS.map(function (s) {
      var on = trip.indexOf(s.id) > -1, w = s.when === last ? '' : '<h3>' + s.when + '</h3>'; last = s.when;
      return '<li class="' + (on ? 'on' : '') + (ok[s.id] ? ' ok' : '') + (s === next ? ' next' : '') + '">' + w + '<div class="card">' + icon(s) + '<div><h4>' + s.name + '</h4><p>' + (s.id === 'van' && on && van ? van : s.why) + '</p>' +
        (on ? '<div class="c-act"><button class="btn sm" data-go="' + s.id + '">' + s.cta + '</button><label><input type="checkbox" data-ok="' + s.id + '"' + (ok[s.id] ? ' checked' : '') + '>Done</label><button class="rm" data-rm="' + s.id + '" aria-label="Remove ' + s.name + '">Remove</button></div><p class="c-msg" role="status"></p>' : '<button class="btn sm ' + (s === next ? '' : 'line') + '" data-add="' + s.id + '" aria-label="Add ' + s.name + '">Add to my trip</button>') + '</div></div></li>';
    }).join('') + '</ol>';
    $$('.p-add').forEach(function (b) { var on = trip.indexOf(b.dataset.add) > -1; b.textContent = on ? 'In my trip' : 'Add to my trip'; b.setAttribute('aria-label', step(b.dataset.add).name + ', ' + b.textContent.toLowerCase()); b.classList.toggle('in', on); });
  }
  var box = $('#drawer'), shade = $('.shade'), back;
  function open() { if (!box.inert) return; back = document.activeElement; box.inert = false; shade.hidden = false; void shade.offsetWidth; root.classList.add('open'); $('.x').focus(); }
  function shut() { if (box.inert) return; box.inert = true; root.classList.remove('open'); setTimeout(function () { if (box.inert) shade.hidden = true; }, 350); (back && back.isConnected ? back : $('.trip-btn')).focus(); }
  shade.addEventListener('click', shut); $('.x').addEventListener('click', shut);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { shut(); menu(false); }
    if (e.key === 'Tab' && !box.inert) { var f = $$('button,input', box), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-trip],[data-add],[data-rm],[data-go]'), k; if (!b) return;
    if (b.hasAttribute('data-trip')) return open();
    if ((k = b.dataset.add)) { if (trip.indexOf(k) < 0) { trip.push(k); if (k === 'van') van = ''; } draw(); if (box.inert) open(); else ($('[data-go="' + k + '"]', box) || $('.x')).focus(); }
    else if ((k = b.dataset.rm)) { trip.splice(trip.indexOf(k), 1); delete ok[k]; draw(); $('[data-add="' + k + '"]', box).focus(); }
    else if ((k = b.dataset.go)) { if (step(k).link) window.open(step(k).link, '_blank', 'noopener'); else $('.c-msg', b.closest('li')).textContent = 'Your partner link opens here once it is approved.'; }
  });
  box.addEventListener('change', function (e) { var k = e.target.dataset.ok; if (k) { ok[k] = e.target.checked; e.target.closest('li').classList.toggle('ok', ok[k]); save('ok', ok); } });

  /* ---------- Campervans ---------- */
  var F = $('#vFrom'), T = $('#vTo'), D = $('#vDate'), N = $('#vN'), P = $('#vP');
  F.innerHTML = T.innerHTML = PLACES.map(function (p) { return '<option>' + p + '</option>'; }).join('');
  F.value = 'Cairns'; T.value = 'Sydney'; D.min = iso(today); D.value = iso(today + 70 * DAY);
  function vans() {
    if (!D.value || D.value < D.min) D.value = D.min;
    var n = +N.value, off = n >= 21 ? .15 : Date.parse(D.value) - today >= 60 * DAY ? .1 : 0, one = F.value !== T.value, free = one && F.value === 'Cairns', fee = one && !free ? 165 : 0, a = [];
    a.push(off === .15 ? '15% off is included for 21 nights or more.' : off ? '10% off is included for booking 60 days ahead.' : 'Book 60 days ahead for 10% off, or stay 21 nights for 15% off.');
    if (free) a.push('No one-way fee from Cairns.'); if (fee) a.push('A $165 one-way fee is included.');
    $('#deal').textContent = a.join(' ');
    $('#vans').innerHTML = VANS.filter(function (v) { return v.sleeps >= +P.value; }).map(function (v) {
      var full = v.rate * n + fee, tot = v.rate * n * (1 - off) + fee;
      return '<li><div class="ph"><img src="../img/van-' + v.id + '.webp" width="960" height="640" loading="lazy" alt="' + v.alt + '"></div><h3>' + v.name + '</h3><p>Sleeps ' + v.sleeps + ', ' + v.note + '</p><p class="pr"><b>' + money(tot) + '</b>' + (off ? ' <s>' + money(full) + '</s>' : '') + '</p><button class="btn line" data-van="' + v.id + '" data-p="' + money(tot) + '" aria-label="Add ' + v.name + ' to my trip">Add to my trip</button></li>';
    }).join('');
  }
  $('#vs').addEventListener('change', vans);
  $('#vs').addEventListener('submit', function (e) { e.preventDefault(); vans(); $('#deal').scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); });
  $('#vans').addEventListener('click', function (e) { var b = e.target.closest('[data-van]'); if (!b) return; var v = VANS.filter(function (x) { return x.id === b.dataset.van; })[0]; van = v.name + ', ' + F.value + (F.value === T.value ? ' return, ' : ' to ' + T.value + ', ') + N.value + ' nights from ' + say(Date.parse(D.value), 1) + '. ' + b.dataset.p + ' in total.'; if (trip.indexOf('van') < 0) trip.push('van'); draw(); open(); });
  vans();

  /* ---------- Guides ---------- */
  $('#fold').innerHTML = STAGES.map(function (s) {
    var o = step(s.add);
    return '<li><img src="' + s.img + '.webp" alt="' + s.alt + '" width="900" height="1200" loading="lazy"><div class="r-in"><h3>' + s.tab + '</h3><p>' + s.h + '</p><ul>' + s.todo.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul><a class="btn" href="' + SITE + s.guide[1] + '" target="_blank" rel="noopener">' + s.guide[0] + '</a></div><div class="r-off">' + icon(o) + '<b>' + o.name + '</b><button class="btn sm line p-add" data-add="' + s.add + '" aria-label="Add ' + o.name + ' to my trip"></button></div></li>';
  }).join('');
  draw();

  /* ---------- Forms, menu, notes ---------- */
  document.addEventListener('submit', function (e) { var f = e.target; if (!f.matches('.mail')) return; e.preventDefault(); $('.msg', f).textContent = f.dataset.done; });
  var bur = $('.burger');
  function menu(on) { root.classList.toggle('menu', on); bur.setAttribute('aria-expanded', on); bur.textContent = on ? 'Close' : 'Menu'; }
  bur.addEventListener('click', function () { menu(!root.classList.contains('menu')); }); $('#nav').addEventListener('click', function () { menu(false); });
  addEventListener('scroll', function () { $('.head').classList.toggle('solid', scrollY > 20); }, { passive: true });
  if (/[?&]notes=1/.test(location.search)) NOTES.forEach(function (n) { var el = $(n[0]); if (!el) return; var d = document.createElement('div'); d.className = 'note'; d.innerHTML = '<b>' + n[1] + '.</b> ' + n[2] + (n[3] ? ' <b>' + n[3] + '</b>' : ''); if (el.matches('h2,.vs')) el.insertAdjacentElement(el.matches('h2') ? 'afterend' : 'beforebegin', d); else el.appendChild(d); });
})();
