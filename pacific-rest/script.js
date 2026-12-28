(function () {
  'use strict';
  /* ---------- Content to edit ---------- */
  var SITE = 'https://australianbackpackers.com.au/';
  /* Partner offers. Set "link" to the partner's referral link once approved. */
  var KIT = {
    cover: { word: 'Cover', name: 'Travel and health cover', why: 'A working holiday visa does not automatically give you Medicare.', c: '#c8362b', cta: 'Compare cover', next: ['sim', 'bank'], link: '' },
    sim:   { word: 'SIM', name: 'Australian SIM card', why: 'You need a local number for employers, banks and hostels.', c: '#2467a8', cta: 'See SIM plans', next: ['bank', 'bed'], link: '' },
    bank:  { word: 'Bank', name: 'Australian bank account', why: 'Wages go in here. Some banks let you start before you fly.', c: '#17432f', cta: 'See accounts', next: ['sim', 'tax'], link: '' },
    bed:   { word: 'Bed', name: 'First nights in a hostel', why: 'Somewhere to sleep, and an address while you get set up.', c: '#7a3f8f', cta: 'Find a hostel', next: ['sim', 'cover'], link: '' },
    van:   { word: 'Van', name: 'Campervan hire', why: 'Get to the farm, then see the coast on the way back.', c: '#a8480f', cta: 'See campervans', next: ['cover', 'bed'], link: '' },
    tax:   { word: 'Tax', name: 'Tax return and super help', why: 'Check for a refund, and claim your super after you leave.', c: '#0e6e6e', cta: 'Get tax help', next: ['bank', 'van'], link: '' }
  };
  var STAGES = [
    { id: 'plan', tab: 'Still at home', img: 'trail', alt: 'Two backpackers on a coastal trail near the Twelve Apostles', h: 'Pick your visa, then book',
      p: 'Your passport decides whether you apply for subclass 417 or 462. Read the conditions before you pay for flights.',
      todo: ['Check if you need the 417 or the 462', 'Check if you need health cover', 'See if your bank lets you start online', 'Copy your passport and visa papers'],
      guide: ['Read the visa guide', 'specified-work-visa-rules/'], kit: ['cover', 'bed'] },
    { id: 'land', tab: 'Just landed', img: 'cafe', alt: 'Backpacker using a phone at a cafe beside Sydney Harbour', h: 'Get set up in your first week',
      p: 'Sort your phone first. The bank and most employers will want an Australian number.',
      todo: ['Get an Australian SIM card', 'Finish your bank identity check', 'Apply for your Tax File Number, it is free', 'Write an Australian-style resume'],
      guide: ['Read the arrival guide', 'australian-bank-account-arrival-checklist/'], kit: ['sim', 'bank'] },
    { id: 'work', tab: 'Ready to work', img: 'farm', alt: 'Farm worker carrying a crate of vegetables', h: 'Make sure the job counts',
      p: 'The postcode and the type of work both have to qualify. Check them before your first shift.',
      todo: ['Confirm the postcode of the farm itself', 'Confirm the work is on the approved list', 'Check the rules for your own subclass', 'Keep your contract and every payslip'],
      guide: ['Read the regional work guide', 'eligible-postcodes/'], kit: ['van', 'cover'] },
    { id: 'leave', tab: 'Heading home', img: 'tax', alt: 'Tax papers, a calculator and a laptop on a desk by the harbour', h: 'Take what is yours with you',
      p: 'Before you fly out, check your tax and find every super account your employers opened.',
      todo: ['Check your income statement in myGov', 'Find all of your super accounts', 'See if you need to lodge a tax return', 'Claim your super once your visa has ended'],
      guide: ['Read the tax and super guide', 'tfn-superannuation-guide/'], kit: ['tax', 'van'] }
  ];
  /* Campervans. Sample vans, prices and deals until rental partners are connected. */
  var PLACES = ['Cairns', 'Airlie Beach', 'Bundaberg', 'Brisbane', 'Byron Bay', 'Sydney', 'Melbourne']; /* north to south */
  var VANS = [
    { id: 'turtle', name: 'Pop-top campervan', sleeps: 2, rate: 69, note: 'Cheapest on fuel and easy to park', alt: 'Silver campervan with its roof raised beside a lake' },
    { id: 'pelican', name: 'High-top campervan', sleeps: 3, rate: 95, note: 'Stand up inside to cook and dress', alt: 'High-roof campervan with its side door open' },
    { id: 'goanna', name: '4WD with rooftop tent', sleeps: 4, rate: 139, note: 'For dirt roads and beach tracks', alt: 'White four-wheel drive with a yellow rooftop tent' },
    { id: 'dugong', name: 'Motorhome', sleeps: 4, rate: 159, note: 'Your own shower and toilet', alt: 'Motorhome parked near palm trees' }
  ];
  var DEALS = [
    { id: 'early', big: '10% off', t: 'Book 60 days ahead', d: 'Suits you if you already know your last day on the farm.' },
    { id: 'long', big: '15% off', t: 'Hire for 21 nights or more', d: 'Taken off the van price instead of the early deal.' },
    { id: 'south', big: '$0 fee', t: 'Cairns to anywhere south', d: 'No one-way fee when you drive the van back down the coast.' }
  ];
  var CITIES = [['Cairns', 'cairns', 'Coral reef and fish near Cairns'], ['Airlie Beach', 'airlie', 'Beach and blue water from above'], ['Bundaberg', 'bundaberg', 'Sea turtle swimming underwater'], ['Brisbane', 'brisbane', 'Brisbane skyline and river'], ['Byron Bay', 'byron', 'Surfer riding inside a wave'], ['Sydney', 'sydney', 'Sydney Opera House and Harbour Bridge']];
  /* Regional Australia list, from the Eligible Postcodes guide */
  var AREAS = [
    ['New South Wales', '2311-2312 2328-2411 2420-2490 2536-2551 2575-2594 2618-2739 2787-2898'],
    ['Norfolk Island', '2899'],
    ['Victoria', '3139 3211-3334 3340-3424 3430-3649 3658-3749 3753 3756 3758 3762 3764 3778-3781 3783 3797 3799 3810-3909 3921-3925 3945-3974 3979 3981-3996'],
    ['Queensland', '4124-4125 4133 4211 4270-4272 4275 4280 4285 4287 4307-4499 4510 4512 4515-4519 4522-4899'],
    ['South Australia', '5000-5799'],
    ['Western Australia', '6041-6044 6055-6056 6069 6076 6083-6084 6111 6121-6126 6200-6799'],
    ['Tasmania', '7000-7799'],
    ['the Northern Territory', '0800-0899']
  ];
  var SLIP = ["Employer's legal business name", "Employer's ABN", 'Your full name, as in your passport', 'Pay period start and end dates', 'Date of payment', 'Gross pay and net pay', 'Hourly rate and hours, or piece rate', 'Tax withheld', 'Super contribution and fund name', 'Work postcode, or a letter that shows it'];
  var NOTES = [
    ['.h-copy', 'Why this is first', 'Everyone doing regional work asks this question. Answering it straight away keeps people on the page, and it is a tool other sites and hostels can link to.', 'Earns through job clicks and email signups.'],
    ['.src-in > p', 'Why here', 'The site gives visa and tax information, so trust comes first. These are the real official sources your guides already link to.'],
    ['.v-top > div', 'Why here', 'This is the search from australianbackpackers.net, made simpler. People see the full trip price straight away, and a few good deals instead of 55.', 'Earns a commission on each booking. Likely the highest value offer on the site.'],
    ['#stages .top2', 'Why four stages', 'A visitor only sees what matters to them right now, instead of four equal guide boxes. The offer matches what they are doing that week.', 'Earns through partner offers. SIM cards, bank accounts and cover sit here.'],
    ['.rules .jump', 'Why here', 'The March 2027 change is urgent and people will be searching for it. A clear date gives them a reason to act now.', 'Brings Google visits.'],
    ['.post-in > div', 'Why a checker', 'Your postcode table is useful but hard to use on a phone. A checker gives the answer in one second and brings people back before each new job.', 'Leads straight to the jobs.'],
    ['#jobs .top2', 'Why here', 'People have just checked their days and a postcode, so they are ready for work.', 'Earns through featured spots paid by employers.'],
    ['#cities h2', 'Why city pages', 'The reference site has a page for each city, and people search for things like campervan hire Cairns. Each tile would open its own page.', 'Brings Google visits.'],
    ['.pay-in > div', 'Why a checklist', 'It uses your own payslip article. People gladly share an email for something they need every payday.', 'Builds a list you can send offers and jobs to.'],
    ['#news h2', 'Why lower down', 'Tools bring people in, and articles keep them reading. New articles go here for Google.'],
    ['.faq-r', 'Why last', 'It clears up the last doubts, and short answers like these can show up in Google results.']
  ];

  /* ---------- Helpers ---------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DAY = 864e5;
  function utc(y, m, d) { return Date.UTC(y, m, d); }
  var now = new Date(), today = utc(now.getFullYear(), now.getMonth(), now.getDate());
  var CUT = utc(2027, 1, 28);
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function say(t) { var d = new Date(t); return d.getUTCDate() + ' ' + MON[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); }
  function days(n) { return n + (n === 1 ? ' day' : ' days'); }
  function load(k, f) { try { return JSON.parse(localStorage.getItem('ab-' + k)) || f; } catch (e) { return f; } }
  function save(k, v) { try { localStorage.setItem('ab-' + k, JSON.stringify(v)); } catch (e) {} }

  /* ---------- Fruit tray ---------- */
  var range = $('#days'), tray = $('#tray'), wells = 0, filled = 0;
  function drawTray(n) {
    var cols = n > 120 ? 15 : 12, rows = Math.ceil(n / cols), s = 50, rh = 45, pad = 34;
    var w = cols * s + s / 2 + pad * 2, h = (rows - 1) * rh + s + pad * 2, a = '', b = '', i;
    for (i = 0; i < n; i++) {
      var r = Math.floor(i / cols), x = pad + s / 2 + (i % cols) * s + (r % 2 ? s / 2 : 0), y = pad + s / 2 + r * rh, k = i + 1;
      a += '<circle class="well' + (n === 120 && k > 88 ? ' ex' : '') + '" cx="' + x + '" cy="' + y + '" r="21.5"/>';
      var turn = (i * 47) % 360;
      b += '<g transform="translate(' + x + ' ' + y + ')"><g class="o"><circle class="sh" cx="2" cy="5" r="21"/><circle r="22" fill="url(#org)"/><circle r="22" fill="url(#pith)"/><g transform="rotate(' + turn + ')"><path d="M0-12.5l1.3 2.6 2.9.2-2.2 1.9.7 2.8L0-6.5l-2.7 1.5.7-2.8-2.2-1.9 2.9-.2z" fill="#4c6b2c"/></g>' +
        (k % 10 === 0 || k === 88 ? '<ellipse cx="0" cy="3" rx="14" ry="10.5" fill="' + (k === 88 ? '#17432f' : '#fff') + '"/><text y="7.5" fill="' + (k === 88 ? '#fff' : '#17432f') + '">' + k + '</text>' : '') + '</g></g>';
    }
    tray.innerHTML = '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Fruit tray with one orange for each day of work"><defs><radialGradient id="org" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#ffc069"/><stop offset=".45" stop-color="#f58a2c"/><stop offset="1" stop-color="#c9520f"/></radialGradient><radialGradient id="pith" cx=".32" cy=".24" r=".3"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="wl" cx=".5" cy=".65" r=".6"><stop offset="0" stop-color="#4a4796"/><stop offset="1" stop-color="#2a2863"/></radialGradient></defs>' +
      '<rect class="rim" x="3" y="3" width="' + (w - 6) + '" height="' + (h - 6) + '" rx="26"/><rect class="bed" x="13" y="13" width="' + (w - 26) + '" height="' + (h - 26) + '" rx="18"/>' + a + b + '</svg>';
    wells = n; filled = 0;
    $('svg', tray).addEventListener('click', function (e) {
      var p = this.getBoundingClientRect(), q = w / p.width, y = (e.clientY - p.top) * q, r = Math.max(0, Math.min(rows - 1, Math.round((y - pad - s / 2) / rh)));
      var c = Math.max(0, Math.min(cols - 1, Math.round(((e.clientX - p.left) * q - pad - s / 2 - (r % 2 ? s / 2 : 0)) / s)));
      if (range.disabled) return;
      range.value = Math.min(n, r * cols + c + 1); update();
    });
  }
  function fill(n) {
    var o = $$('.o', tray), lo = Math.min(n, filled), span = Math.abs(n - filled), step = calm || span < 4 ? 0 : Math.min(14, 600 / span);
    o.forEach(function (el, i) {
      var on = i < n;
      if (on === el.classList.contains('on')) return;
      el.style.transitionDelay = (on ? (i - lo) * step : 0) + 'ms';
      el.classList.toggle('on', on);
    });
    filled = n;
  }
  function pick(n) { return $('input[name=' + n + ']:checked').value; }
    function update() {
    var uk = pick('pp') === 'uk', third = pick('yr') === '3', max = third ? 179 : 120, d;
    if (wells !== max) { range.max = max; drawTray(max); void tray.offsetWidth; }
    d = Math.min(+range.value, max);
    range.disabled = uk; tray.classList.toggle('uk', uk);
    $('.slide').classList.toggle('off', uk);
    $('.key-l').style.visibility = uk || third ? 'hidden' : '';
    range.style.setProperty('--p', d / max * 100 + '%');
    $('#daysOut').textContent = uk ? 0 : d;
    fill(uk ? 0 : d);
    var big, txt;
    if (uk) { big = 'No farm days needed'; txt = 'UK passport holders do not have to do specified work for a second or third visa, and are exempt from the new invitation process.'; }
    else {
      var direct = third ? 179 : 88, rem = Math.max(0, direct - d), fin = today + Math.max(0, rem - 1) * DAY, open = today <= CUT;
      if (open && rem === 0) { big = 'You have your ' + direct + ' days'; txt = 'Lodge a valid application by 28 February 2027 to use the current process. Keep a few spare days in case one is questioned.'; }
      else if (open && fin <= CUT) { big = days(rem) + ' to go'; txt = 'Work full time from today and you reach ' + direct + ' on ' + say(fin) + '. You also have to apply by 28 February 2027.'; }
      else {
        var left = Math.max(0, max - d);
        big = left ? days(left) + ' to go' : 'You have your ' + max + ' days';
        txt = (open ? 'You would not reach ' + direct + ' by 28 February 2027, so the new process applies. ' : '') + (left ? 'You need ' + max + ' days in total, and an invitation. ' : 'You still need an invitation before you apply. ') + 'You can register now, before you finish.';
      }
    }
    $('#result').innerHTML = '<p class="r-big">' + big + '</p><p>' + txt + '</p>';
    $('#heroJob').textContent = uk ? 'Find casual work' : 'Find regional work';
  }
  range.addEventListener('input', update);
  $$('.seg input').forEach(function (i) { i.addEventListener('change', update); });
  update();

  /* ---------- Kit ---------- */
  var kit = load('kit', []).filter(function (k) { return KIT[k]; }), done = load('done', {}), trip = load('trip', '');
  function sticker(k, cls) { return '<span class="stk ' + (cls || '') + '" style="--c:' + KIT[k].c + '" aria-hidden="true"><span>' + KIT[k].word + '</span></span>'; }
  function addBtn(k) { var on = kit.indexOf(k) > -1; return '<button class="btn sm' + (on ? ' in' : '') + '" data-add="' + k + '" aria-label="' + (on ? 'Open my kit, it has ' : 'Add to my kit: ') + KIT[k].name + '">' + (on ? 'In my kit' : 'Add to my kit') + '</button>'; }
  function drawKit() {
    save('kit', kit); save('done', done); save('trip', trip);
    $$('.count').forEach(function (c) { c.textContent = kit.length; });
    var n = kit.filter(function (k) { return done[k]; }).length, h = '';
    if (!kit.length) h = '<p class="k-lead">Everything you need sorted, in one list. Start with these three.</p>';
    else h = '<div class="prog"><p>' + (n === kit.length ? 'All sorted. Enjoy the trip.' : n + ' of ' + kit.length + ' sorted') + '</p><i><b style="width:' + n / kit.length * 100 + '%"></b></i></div>';
    h += '<ul class="k-list">' + kit.map(function (k) {
      var v = KIT[k];
      return '<li class="' + (done[k] ? 'ok' : '') + '">' + sticker(k) + '<div><h3>' + v.name + '</h3><p>' + (k === 'van' && trip ? trip : v.why) + '</p><div class="k-act"><button class="btn sm" data-offer="' + k + '">' + v.cta + '</button><label><input type="checkbox" data-done="' + k + '"' + (done[k] ? ' checked' : '') + '>Sorted</label><button class="rm" data-rm="' + k + '" aria-label="Remove ' + v.name + '">Remove</button></div><p class="k-msg" role="status"></p></div></li>';
    }).join('') + '</ul>';
    var sug = [];
    (kit.length ? kit.slice().reverse() : []).forEach(function (k) { KIT[k].next.forEach(function (x) { if (kit.indexOf(x) < 0 && sug.indexOf(x) < 0) sug.push(x); }); });
    if (!kit.length) sug = ['sim', 'bank', 'cover'];
    sug = sug.slice(0, kit.length ? 2 : 3);
    if (sug.length) h += (kit.length ? '<h3 class="k-sub">Goes well with your kit</h3>' : '') + '<ul class="k-sug">' + sug.map(function (k) { return '<li>' + sticker(k) + '<div><h3>' + KIT[k].name + '</h3><p>' + KIT[k].why + '</p>' + addBtn(k) + '</div></li>'; }).join('') + '</ul>';
    $('#kitBody').innerHTML = h;
  }
  function drawFoot() {
    $('#kitFoot').innerHTML = '<form class="mail" data-done="On the finished site, this emails their list with your partner links in it."><label for="km">Email me my kit and my day count</label><div><input id="km" type="email" placeholder="you@email.com" autocomplete="email" required><button class="btn">Send it</button></div><p class="msg" role="status"></p></form><p class="fine">We may earn a commission from partner offers, at no extra cost to you.</p>';
  }
  var box = $('#kit'), shade = $('.shade'), back;
  function openKit() { if (!box.inert) return; back = document.activeElement; box.inert = false; shade.hidden = false; void shade.offsetWidth; document.documentElement.classList.add('kit-on'); $('.x', box).focus(); }
  function closeKit() { if (box.inert) return; box.inert = true; document.documentElement.classList.remove('kit-on'); setTimeout(function () { if (box.inert) shade.hidden = true; }, 350); if (back && back.isConnected) back.focus(); else $('.kit-btn').focus(); }
  shade.addEventListener('click', closeKit); $('.x', box).addEventListener('click', closeKit);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeKit(); menu(false); }
    if (e.key === 'Tab' && !box.inert) {
      var f = $$('button,input,a', box), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
  function fly(from, k, cb) {
    var to = $$('[data-kit]').filter(function (b) { return b.offsetParent || getComputedStyle(b).position === 'fixed'; })[0];
    if (calm || !from || !to || !from.animate) return cb();
    var a = from.getBoundingClientRect(), b = to.getBoundingClientRect(), g = from.cloneNode(true);
    g.classList.add('fly'); g.style.left = a.left + 'px'; g.style.top = a.top + 'px'; document.body.appendChild(g);
    var t = 'translate(' + (b.left + b.width / 2 - a.left - a.width / 2) + 'px,' + (b.top + b.height / 2 - a.top - a.height / 2) + 'px)';
    g.animate([{ transform: 'none' }, { transform: 'scale(1.25) rotate(-8deg)', offset: .3 }, { transform: t + ' scale(.25) rotate(20deg)' }], { duration: 560, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = function () { g.remove(); cb(); };
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-kit],[data-add],[data-rm],[data-offer],[data-pc]'); if (!t) return;
    var k;
    if (t.hasAttribute('data-kit')) return openKit();
    if ((k = t.dataset.add)) {
      if (kit.indexOf(k) > -1) return openKit();
      if (k === 'van') trip = '';
      kit.push(k);
      if (box.contains(t)) { drawKit(); drawOffers(); $('.x', box).focus(); return; }
      t.classList.add('in'); t.textContent = 'In my kit'; t.setAttribute('aria-label', 'Open my kit, it has ' + KIT[k].name);
      fly($('.stk', t.closest('li')), k, function () { drawKit(); openKit(); });
    } else if ((k = t.dataset.rm)) { kit.splice(kit.indexOf(k), 1); delete done[k]; drawKit(); drawOffers(); $('.x', box).focus(); }
    else if ((k = t.dataset.offer)) {
      if (KIT[k].link) window.open(KIT[k].link, '_blank', 'noopener');
      else $('.k-msg', t.closest('li')).textContent = 'Your partner link opens here once it is approved.';
    } else if ((k = t.dataset.pc)) { pc.value = k; checkPc(); }
  });
  box.addEventListener('change', function (e) { var k = e.target.dataset.done; if (k) { done[k] = e.target.checked; drawKit(); var i = $('[data-done="' + k + '"]', box); if (i) i.focus(); } });

  /* ---------- Campervans ---------- */
  var vF = $('#vFrom'), vT = $('#vTo'), vD = $('#vDate'), vN = $('#vN'), vP = $('#vP');
  var iso = function (t) { return new Date(t).toISOString().slice(0, 10); };
  vF.innerHTML = vT.innerHTML = PLACES.map(function (p) { return '<option>' + p + '</option>'; }).join('');
  vF.value = 'Cairns'; vT.value = 'Sydney'; vD.min = iso(today); vD.value = iso(today + 70 * DAY);
  function money(n) { return '$' + Math.round(n).toLocaleString('en-AU'); }
  function price(v) {
    var n = +vN.value, base = v.rate * n, ahead = (Date.parse(vD.value) - today) / DAY, on = [];
    var off = n >= 21 ? .15 : ahead >= 60 ? .1 : 0;
    if (off) on.push(n >= 21 ? 'long' : 'early');
    var oneWay = vF.value !== vT.value, south = vF.value === 'Cairns' && oneWay;
    if (south) on.push('south');
    var fee = oneWay && !south ? 165 : 0;
    return { full: base + fee, total: base * (1 - off) + fee, fee: fee, on: on };
  }
  function drawVans() {
    if (!vD.value || vD.value < vD.min) vD.value = vD.min;
    var ppl = +vP.value, list = VANS.filter(function (v) { return v.sleeps >= ppl; }), n = vN.value, on = price(VANS[0]).on;
    $('#vSum').textContent = list.length + (list.length === 1 ? ' van' : ' van types') + ', ' + vF.value + (vF.value === vT.value ? ' return' : ' to ' + vT.value) + ', ' + n + ' nights from ' + say(Date.parse(vD.value));
    $('#vList').innerHTML = list.map(function (v) {
      var q = price(v);
      return '<li><img src="img/van-' + v.id + '.webp" width="960" height="640" loading="lazy" alt="' + v.alt + '"><div><h3>' + v.name + '</h3><p>Sleeps ' + v.sleeps + '. ' + v.note + '.</p><p class="pr"><b>' + money(q.total) + '</b>' + (q.total < q.full ? ' <s>' + money(q.full) + '</s>' : '') + '<span>' + n + ' nights in total' + (q.fee ? ', with $165 one-way fee' : '') + '</span></p><button class="btn" data-van="' + v.id + '">Add to my kit</button></div></li>';
    }).join('');
    $('#deals').innerHTML = DEALS.map(function (d) { var y = on.indexOf(d.id) > -1; return '<li class="' + (y ? 'on' : '') + '"><b>' + d.big + '</b><div><h4>' + d.t + '</h4><p>' + d.d + '</p>' + (y ? '<em>Included in your prices</em>' : '<button class="use" data-deal="' + d.id + '">Use this deal</button>') + '</div></li>'; }).join('');
  }
  $('#vs').addEventListener('change', drawVans);
  $('#vs').addEventListener('submit', function (e) { e.preventDefault(); drawVans(); $('#vSum').scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); });
  $('#vList').addEventListener('click', function (e) {
    var b = e.target.closest('[data-van]'); if (!b) return;
    var v = VANS.filter(function (x) { return x.id === b.dataset.van; })[0];
    trip = v.name + ', ' + $('#vSum').textContent.split(', ').slice(1).join(', ') + '. ' + money(price(v).total) + ' in total.';
    if (kit.indexOf('van') < 0) kit.push('van');
    delete done.van; drawKit(); drawOffers(); openKit();
  });
  $('#deals').addEventListener('click', function (e) {
    var b = e.target.closest('[data-deal]'); if (!b) return; var d = b.dataset.deal;
    if (d === 'early') { vD.value = iso(today + 60 * DAY); if (+vN.value > 20) vN.value = '14'; }
    if (d === 'long') vN.value = '21';
    if (d === 'south') { vF.value = 'Cairns'; if (vT.value === 'Cairns') vT.value = 'Sydney'; }
    drawVans(); $('#vSum').scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
  });
  $('#cityList').innerHTML = CITIES.map(function (c) { return '<li><button data-city="' + c[0] + '"><img src="img/' + c[1] + '.webp" width="1300" height="900" loading="lazy" alt="' + c[2] + '"><span>' + c[0] + '</span></button></li>'; }).join('');
  $('#cityList').addEventListener('click', function (e) {
    var b = e.target.closest('[data-city]'); if (!b) return;
    vF.value = b.dataset.city; if (vT.value === vF.value) vT.value = vF.value === 'Sydney' ? 'Cairns' : 'Sydney';
    drawVans(); $('#vans').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  });
  drawVans();

  $('#planBtn').addEventListener('click', function () { openKit(); $('#km').focus(); });

  /* ---------- Stages ---------- */
  var tabs = $('.tabs'), panel = $('#panel'), cur = 1, ticks = load('ticks', {});
  tabs.innerHTML = STAGES.map(function (s, i) { return '<button role="tab" id="t-' + s.id + '" aria-controls="panel" data-i="' + i + '">' + s.tab + '</button>'; }).join('');
  function drawOffers() { var o = $('.offers', panel); if (o) o.innerHTML = STAGES[cur].kit.map(function (k) { return '<li>' + sticker(k, 'lg') + '<div><h4>' + KIT[k].name + '</h4><p>' + KIT[k].why + '</p>' + addBtn(k) + '</div></li>'; }).join(''); }
  function show(i) {
    var s = STAGES[cur = i];
    $$('button', tabs).forEach(function (b, j) { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; });
    panel.setAttribute('aria-labelledby', 't-' + s.id);
    panel.innerHTML = '<div class="p-img"><img src="img/' + s.img + '.webp" width="900" height="1200" alt="' + s.alt + '"></div><div class="p-main"><h3>' + s.h + '</h3><p>' + s.p + '</p><ul class="todo">' + s.todo.map(function (t, j) { var id = s.id + j; return '<li><label><input type="checkbox" data-tick="' + id + '"' + (ticks[id] ? ' checked' : '') + '><span>' + t + '</span></label></li>'; }).join('') + '</ul><a class="btn" href="' + SITE + s.guide[1] + '" target="_blank" rel="noopener">' + s.guide[0] + '</a></div><div class="p-off"><h3>Sort these now</h3><ul class="offers"></ul></div>';
    drawOffers();
  }
  tabs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) show(+b.dataset.i); });
  tabs.addEventListener('keydown', function (e) { var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); show((cur + d + 4) % 4); $$('button', tabs)[cur].focus(); } });
  panel.addEventListener('change', function (e) { var t = e.target.dataset.tick; if (t) { ticks[t] = e.target.checked; save('ticks', ticks); } });
  show(cur); drawKit(); drawFoot();

  /* ---------- Dates ---------- */
  var L = Math.round((CUT - today) / DAY);
  $('#left').textContent = L > 1 ? L + ' days left' : L === 1 ? '1 day left' : L === 0 ? 'Today' : 'Closed';
  $$('.tl li').forEach(function (li) { var p = li.dataset.d.split('-'); if (utc(p[0], p[1] - 1, +p[2]) <= today) li.classList.add('past'); });

  /* ---------- Postcode ---------- */
  var pc = $('#pc'), cells = $$('.boxes span');
  function checkPc() {
    var v = pc.value = pc.value.replace(/\D/g, '').slice(0, 4), out = $('#pcRes'), env = $('.env'), hit;
    cells.forEach(function (c, i) { c.textContent = v[i] || ''; c.classList.toggle('cur', i === Math.min(v.length, 3)); });
    env.classList.remove('yes', 'no');
    if (v.length < 4) { out.innerHTML = '<p>Type four numbers and the answer shows here.</p>'; return; }
    AREAS.forEach(function (a) { a[1].split(' ').forEach(function (r) { r = r.split('-'); if (+v >= +r[0] && +v <= +(r[1] || r[0])) hit = a[0]; }); });
    env.classList.add(hit ? 'yes' : 'no');
    out.innerHTML = hit
      ? '<p class="pc-big">' + v + ' is on the list</p><p>It is in ' + hit + ', part of Regional Australia. Now check that the job itself is approved work for your visa.</p><a class="btn" href="https://mybackpackerjobs.com.au/jobs/" target="_blank" rel="noopener">Find work nearby</a>'
      : '<p class="pc-big">' + v + ' is not on the list</p><p>It is not in the Regional Australia list. Some tourism and disaster recovery work has its own list, so check before you say no.</p><a class="btn" href="' + SITE + 'eligible-postcodes/" target="_blank" rel="noopener">See the other lists</a>';
  }
  pc.value = '4670'; checkPc();
  pc.addEventListener('focus', function () { pc.select(); });
  pc.addEventListener('input', checkPc);
  $('#pcForm').addEventListener('submit', function (e) { e.preventDefault(); checkPc(); });

  /* ---------- Payslip ---------- */
  $('#slip').innerHTML = SLIP.map(function (t) { return '<li><label><input type="checkbox"><span>' + t + '</span></label></li>'; }).join('');
  $('.more-b').addEventListener('click', function () { this.parentNode.classList.add('all'); $$('#slip input')[5].focus(); });
  $('#slip').addEventListener('change', function () { $('#score').textContent = $$('#slip :checked').length; });

  /* ---------- Forms, menu, notes ---------- */
  document.addEventListener('submit', function (e) { var f = e.target; if (!f.matches('.mail')) return; e.preventDefault(); $('.msg', f).textContent = f.dataset.done; });
  var bur = $('.burger');
  function menu(on) { document.documentElement.classList.toggle('menu', on); bur.setAttribute('aria-expanded', on); bur.textContent = on ? 'Close' : 'Menu'; }
  bur.addEventListener('click', function () { menu(!document.documentElement.classList.contains('menu')); });
  $('#nav').addEventListener('click', function () { menu(false); });
  var bar = $('.bar');
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { bar.classList.toggle('up', !e[0].isIntersecting); }).observe($('.hero'));
  if (/[?&]notes=1/.test(location.search)) NOTES.forEach(function (n) {
    var el = $(n[0]); if (!el) return;
    var d = document.createElement('div'); d.className = 'note'; d.innerHTML = '<b>' + n[1] + '</b> ' + n[2] + (n[3] ? ' <strong>' + n[3] + '</strong>' : '');
    if (el.matches('.top2,.jump')) el.parentNode.insertBefore(d, el); else if (/^H/.test(el.tagName)) el.insertAdjacentElement('afterend', d); else el.insertBefore(d, el.firstChild);
  });
})();
