(function () {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const EMAIL = 'julian@rotoruatroutguide.co.nz';
  const WA = '64273397468';
  const VIDEO = 'PgNeKhscEpI';
  const IMG = '../images/';
  const icon = id => `<svg class="ic"><use href="#i-${id}"/></svg>`;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ---------- Catalogue (real rates, NZD) ---------- */
  const TRIPS = {
    'fly-half':  { name: 'Guided Fly Fishing', short: 'Half day', variant: 'Half day · 4 hours', price: 800,  img: IMG + 'exp-fly.jpg',  max: 2, kind: 'fly' },
    'fly-full':  { name: 'Guided Fly Fishing', short: 'Full day', variant: 'Full day · 8 hours + lunch', price: 1400, img: IMG + 'exp-fly.jpg', max: 2, kind: 'fly' },
    'boat-3':    { name: 'Lake Boat Charter', short: '3 hours', variant: '3 hours', price: 650,  img: IMG + 'exp-boat.jpg', max: 3, kind: 'boat' },
    'boat-5':    { name: 'Lake Boat Charter', short: '5 hours', variant: '5 hours', price: 850,  img: IMG + 'exp-boat.jpg', max: 3, kind: 'boat' },
    'boat-full': { name: 'Lake Boat Charter', short: 'Full day', variant: 'Full day · 8 hours + lunch', price: 1300, img: IMG + 'exp-boat.jpg', max: 3, kind: 'boat' },
    'salt-full': { name: 'Saltwater Fly Fishing', short: 'Full day', variant: 'Full day · Tauranga flats', price: 1500, img: IMG + 'exp-salt.jpg', max: 2, kind: 'salt' },
    'heli':      { name: 'Heli Fly Fishing / Multi-day', short: 'Custom', variant: 'Custom itinerary', price: null, img: IMG + 'heli-sunrise.jpg', max: 4, kind: 'heli' }
  };
  const money = n => '$' + n.toLocaleString('en-NZ');

  /* ---------- Cart ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('rtg-trip') || '[]').filter(i => TRIPS[i.id]); } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem('rtg-trip', JSON.stringify(cart)); } catch (e) {} };
  function add(id, opts = {}) {
    const t = TRIPS[id]; if (!t) return;
    cart.push({ uid: Date.now() + Math.random(), id, date: opts.date || '', anglers: Math.min(opts.anglers || Math.min(2, t.max), t.max) });
    save(); render(); bump();
    toast(`${t.name}${t.price ? ' · ' + t.short : ''} added to your trip`);
  }
  const addOpen = (id, opts) => { add(id, opts); setTimeout(openDrawer, 250); };

  const drawer = $('#drawer'), scrim = $('#scrim');
  function openDrawer() { closeMenu(); drawer.classList.add('on'); scrim.classList.add('on'); drawer.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; }
  function closeDrawer() { drawer.classList.remove('on'); scrim.classList.remove('on'); drawer.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  $$('.trip-open').forEach(b => b.addEventListener('click', openDrawer));
  $('.drawer__x').addEventListener('click', closeDrawer);
  scrim.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeDrawer(); closeModal(); closeMenu(); } });

  function upsells() {
    const kinds = new Set(cart.map(i => TRIPS[i.id].kind));
    if (!cart.length) return [
      { id: 'fly-full', tag: 'Most booked', title: 'Full-day fly fishing', note: '8 hrs + lunch · $1,400' },
      { id: 'boat-5', tag: 'Family friendly', title: 'Lake boat charter · 5 hrs', note: 'Up to 3 guests · $850' },
      { id: 'salt-full', tag: 'Oct – May', title: 'Saltwater kingfish day', note: 'Tauranga flats · $1,500' }];
    const list = [];
    const first = cart.find(i => TRIPS[i.id].price);
    if (first) list.push({ id: first.id, tag: 'Fish two days', title: 'Add a second ' + TRIPS[first.id].name.replace('Guided ', '').toLowerCase() + ' day', note: 'See more water · ' + money(TRIPS[first.id].price) });
    if (!kinds.has('boat')) list.push({ id: 'boat-5', tag: 'Mix it up', title: 'Lake boat charter · 5 hrs', note: 'Great for partners & kids · $850' });
    if (!kinds.has('fly')) list.push({ id: 'fly-half', tag: 'Spring creeks', title: 'Half-day fly fishing', note: 'Sight fish trophy browns · $800' });
    if (!kinds.has('salt')) list.push({ id: 'salt-full', tag: 'Oct – May', title: 'Saltwater kingfish day', note: 'Tauranga flats · $1,500' });
    if (!kinds.has('heli')) list.push({ id: 'heli', tag: 'Bucket list', title: 'Heli fly fishing', note: 'Remote wilderness · quote' });
    return list.slice(0, 4);
  }

  function render() {
    const n = cart.length;
    $$('[data-count]').forEach(el => el.textContent = n);
    $('#dUnit').textContent = n === 1 ? 'experience' : 'experiences';
    $('#dEmpty').style.display = n ? 'none' : '';
    $('#dItems').innerHTML = cart.map(i => {
      const t = TRIPS[i.id];
      const ang = Array.from({ length: t.max }, (_, k) => `<option ${k + 1 === +i.anglers ? 'selected' : ''}>${k + 1}</option>`).join('');
      return `<div class="d-item" data-uid="${i.uid}">
        <img src="${t.img}" alt="">
        <div>
          <div class="d-item__top"><div><h5>${t.name}</h5><small>${t.variant}</small></div>
          <span class="d-item__price">${t.price ? money(t.price) : 'Quote'}</span></div>
          <div class="d-item__ctrl">
            <input type="date" value="${i.date}" data-f="date" aria-label="Preferred date">
            <select data-f="anglers" aria-label="Anglers">${ang}</select><small>${t.kind === 'boat' ? 'guests' : 'anglers'}</small>
            <button class="d-item__rm" type="button">Remove</button>
          </div>
        </div></div>`;
    }).join('');
    $('#dUpsell').innerHTML = upsells().map(u => `<div class="up">
      <img src="${TRIPS[u.id].img}" alt="">
      <div><span>${u.tag}</span><strong>${u.title}</strong><small>${u.note}</small>
      <button type="button" data-add="${u.id}">+ Add</button></div></div>`).join('');
    const total = cart.reduce((s, i) => s + (TRIPS[i.id].price || 0), 0);
    const hasQuote = cart.some(i => !TRIPS[i.id].price);
    $('#dTotal').textContent = money(total) + ' NZD' + (hasQuote ? ' + quote' : '');
    const dated = n && cart.every(i => i.date);
    let pct = 0, msg = 'Add a trip to start planning';
    if (n) { pct = 40; msg = '<b>Next:</b> pick your preferred dates so Julian can check the calendar'; }
    if (dated) { pct = 75; msg = '<b>Tip:</b> add a second day — multi-day guests fish more water'; }
    if (dated && n >= 2) { pct = 100; msg = '<b>Great plan.</b> Send it to Julian — no payment needed today'; }
    $('#meterBar').style.width = pct + '%';
    $('#meterText').innerHTML = msg;
    $('#meterText').className = 'meter-text';
    $('#dWa').href = `https://wa.me/${WA}?text=${encodeURIComponent(summary(true))}`;
  }
  function summary(short) {
    const lines = cart.map((i, k) => {
      const t = TRIPS[i.id];
      return `${k + 1}. ${t.name} — ${t.variant} — ${i.date || 'date flexible'} — ${i.anglers} ${t.kind === 'boat' ? 'guest(s)' : 'angler(s)'}${t.price ? ' — ' + money(t.price) + ' NZD' : ' — quote'}`;
    });
    const notes = ($('#dNotes') || {}).value || '';
    return `Kia ora Julian,\n\nI'd like to check availability for:\n${lines.join('\n') || '(nothing selected yet)'}\n${notes ? '\nNotes: ' + notes + '\n' : ''}${short ? '' : '\nThanks!'}`;
  }
  $('#dItems').addEventListener('change', e => {
    const row = e.target.closest('.d-item'); if (!row) return;
    const item = cart.find(i => String(i.uid) === row.dataset.uid); if (!item) return;
    item[e.target.dataset.f] = e.target.value; save(); render();
  });
  $('#dItems').addEventListener('click', e => {
    if (!e.target.classList.contains('d-item__rm')) return;
    const row = e.target.closest('.d-item');
    cart = cart.filter(i => String(i.uid) !== row.dataset.uid); save(); render();
  });
  $('#dNotes').addEventListener('input', () => { $('#dWa').href = `https://wa.me/${WA}?text=${encodeURIComponent(summary(true))}`; });
  drawer.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b) add(b.dataset.add); });
  $('#dSend').addEventListener('click', () => {
    if (!cart.length) { toast('Add an experience first'); return; }
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Trip enquiry — Rotorua Trout Guide')}&body=${encodeURIComponent(summary())}`;
  });
  function bump() { $$('.trip-count').forEach(c => { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }); }

  $$('.add-direct').forEach(b => b.addEventListener('click', () => addOpen(b.dataset.id)));
  $$('.add-custom').forEach(b => b.addEventListener('click', () => addOpen('heli')));
  $$('.add-opt').forEach(b => b.addEventListener('click', () => { const sel = $('input:checked', b.closest('.trip')); if (sel) addOpen(sel.value); }));

  /* ---------- Loader + entrance ---------- */
  const loader = $('#loader'), ln = $('#loaderN');
  let lc = 0, readyDone = false;
  const lt = setInterval(() => { lc = Math.min(100, lc + 7 + Math.random() * 12 | 0); ln.textContent = String(lc).padStart(2, '0'); if (lc >= 100) clearInterval(lt); }, 60);
  function ready() {
    if (readyDone) return; readyDone = true;
    clearInterval(lt); ln.textContent = '100';
    setTimeout(() => { loader.classList.add('done'); document.body.classList.add('ready'); startHero(); }, reduce ? 0 : 250);
    setTimeout(() => loader.remove(), 1600);
  }
  if (document.readyState === 'complete') setTimeout(ready, 500);
  else { window.addEventListener('load', () => setTimeout(ready, 300)); setTimeout(ready, 3200); }

  /* ---------- Live Rotorua time + what's open ---------- */
  const now = new Date();
  const month = +new Intl.DateTimeFormat('en-NZ', { timeZone: 'Pacific/Auckland', month: 'numeric' }).format(now) - 1;
  function clock() {
    $('#nzTime').textContent = new Intl.DateTimeFormat('en-NZ', { timeZone: 'Pacific/Auckland', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
  }
  clock(); setInterval(clock, 20000);

  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const WATERS = [
    { n: 'Spring creeks', c: 'c0', open: [0, 1, 2, 3, 4, 5, 11], note: '1 Dec – 30 Jun' },
    { n: 'Backcountry rivers', c: 'c1', open: [0, 1, 2, 3, 4, 5, 9, 10, 11], note: 'From 1 Oct' },
    { n: 'Rotorua lakes', c: 'c2', open: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], note: 'All year' },
    { n: 'Saltwater flats', c: 'c3', open: [0, 1, 2, 3, 4, 9, 10, 11], note: 'Oct – May' }
  ];
  const MONTH_INFO = [
    ['Peak dry fly. Cicadas on the water and trophy browns in the creeks.', 'fly-full', 'fishery-backcountry'],
    ['Long warm days, terrestrials and big fish looking up.', 'fly-full', 'exp-fly'],
    ['Settled weather and sight fishing at its very best.', 'fly-full', 'fishery-spring'],
    ['Autumn colour, and the spring creeks fish beautifully.', 'fly-half', 'catch-02'],
    ['Lacewing hatches and the last of the saltwater season.', 'fly-half', 'process-1'],
    ['Last month for the spring creeks. Lake fish are fat.', 'boat-5', 'fishery-spring'],
    ['Winter runs on the lakes. Unbeatable boat fly fishing.', 'boat-5', 'fishery-lakes'],
    ['Crisp mornings and fish moving into the stream mouths.', 'boat-5', 'exp-boat'],
    ['The last of the lake runs before the rivers open.', 'boat-full', 'boat-cast'],
    ['Backcountry rivers open and kingfish arrive on the flats.', 'fly-full', 'exp-heli'],
    ['Smelt runs on the lakes and fresh, unpressured river fish.', 'fly-full', 'fishery-backcountry'],
    ['Spring creeks open on 1 December — every water is fishing.', 'fly-full', 'fishery-spring']
  ];
  const openIn = m => WATERS.filter(w => w.open.includes(m));
  const op = openIn(month);
  $('#liveStatus').textContent = `${MONTHS[month]} · ${op.length} of 4 waters open now`;

  /* ---------- Hero: image card with numbered dots ---------- */
  const hImgs = $$('#heroMedia img'), hBtns = $$('#heroDots button');
  let hIdx = 0, hT;
  const HDUR = 6000;
  function setHero(k) {
    hIdx = (k + hImgs.length) % hImgs.length;
    hImgs.forEach((im, i) => im.classList.toggle('on', i === hIdx));
    hBtns.forEach((b, i) => { b.classList.remove('on'); b.setAttribute('aria-selected', i === hIdx); if (i === hIdx) { void b.offsetWidth; b.classList.add('on'); } });
    const cap = $('#heroCap');
    if (cap && cap.textContent !== hBtns[hIdx].dataset.n) { cap.classList.add('swap'); setTimeout(() => { cap.textContent = hBtns[hIdx].dataset.n; cap.classList.remove('swap'); }, 250); }
    clearTimeout(hT); hT = setTimeout(() => setHero(hIdx + 1), HDUR);
  }
  hBtns.forEach(b => b.addEventListener('click', () => setHero(+b.dataset.k)));
  function startHero() { setHero(0); }

  /* ---------- Header: capsule, nav indicator, scroll progress ---------- */
  const sw = $('.switch'), hd = $('.hd'), mbar = $('.mbar'), menu = $('.menu'), mbtn = $('.hd__menu');
  const nav = $('#hdNav'), ind = $('.hd__ind'), navLinks = $$('a', nav), prog = $('#hdProg');
  let lastY = window.scrollY, active = null;
  const moveInd = a => { if (!a) { ind.style.opacity = '0'; return; } ind.style.left = a.offsetLeft + 'px'; ind.style.width = a.offsetWidth + 'px'; ind.style.opacity = '1'; };
  navLinks.forEach(a => a.addEventListener('mouseenter', () => moveInd(a)));
  nav.addEventListener('mouseleave', () => moveInd(active));
  const spy = navLinks.map(a => $(a.getAttribute('href')));
  function onScroll() {
    const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
    document.body.classList.toggle('ann-off', y > 40);
    hd.classList.toggle('mini', y > 120);
    if (y > 700 && y > lastY + 6 && !menu.classList.contains('open')) hd.classList.add('hide');
    else if (y < lastY - 6 || y < 700) hd.classList.remove('hide');
    if (Math.abs(y - lastY) > 6) lastY = y;
    prog.style.width = (max > 0 ? y / max * 100 : 0) + '%';
    mbar.classList.toggle('on', y > innerHeight * .8);
    sw.classList.toggle('away', (innerWidth <= 640 || y > innerHeight * .8) && y < max - innerHeight * .6);
    let cur = null;
    spy.forEach((sec, i) => { if (sec && sec.getBoundingClientRect().top < innerHeight * .4) cur = navLinks[i]; });
    if (cur !== active) { navLinks.forEach(a => a.classList.toggle('act', a === cur)); active = cur; if (!nav.matches(':hover')) moveInd(active); }
  }
  window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', () => moveInd(active));
  onScroll();
  function closeMenu() { if (!menu.classList.contains('open')) return; menu.classList.remove('open'); mbtn.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  mbtn.addEventListener('click', () => {
    if (menu.classList.contains('open')) return closeMenu();
    menu.classList.add('open'); mbtn.setAttribute('aria-expanded', 'true'); menu.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
  });
  $$('a', menu).forEach(a => a.addEventListener('click', closeMenu));

  /* ---------- Ticker: seamless loop (never pauses) ---------- */
  const tk = $('#tickTrack'), tset = tk.innerHTML;
  tk.innerHTML = tset + tset.replace(/class="tick__set"/g, 'class="tick__set" aria-hidden="true"').repeat(3);

  /* ---------- Announcement bar: rotating messages ---------- */
  const annP = $$('#annMsgs p'); let annI = 0;
  if (annP.length > 1) setInterval(() => {
    const cur = annP[annI]; cur.classList.remove('on'); cur.classList.add('out');
    setTimeout(() => cur.classList.remove('out'), 700);
    annI = (annI + 1) % annP.length; annP[annI].classList.add('on');
  }, 4500);

  /* ---------- Trips: menu rows switch the stage ---------- */
  const tRows = $$('.tm__row'), tPanels = $$('.tp'), tStage = $('#tmStage');
  const nowM = new Date().getMonth();
  $$('.tm__months').forEach(ol => { const li = ol.children[nowM]; if (li) { li.classList.add('now'); li.title = 'This month'; } });
  function setTrip(i, user) {
    tRows.forEach((r, j) => { r.classList.toggle('on', j === i); r.setAttribute('aria-selected', j === i); });
    tPanels.forEach((p, j) => p.classList.toggle('on', j === i));
    if (user && innerWidth <= 1100) { const t = tStage.getBoundingClientRect().top; if (t > innerHeight * .5 || t < 0) window.scrollTo({ top: scrollY + t - 90, behavior: 'smooth' }); }
  }
  tRows.forEach((r, i) => {
    r.addEventListener('click', () => setTrip(i, true));
    r.addEventListener('keydown', e => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return; e.preventDefault();
      const n = (i + (e.key === 'ArrowDown' ? 1 : -1) + tRows.length) % tRows.length; tRows[n].focus(); setTrip(n);
    });
  });

  /* ---------- Trips: live price on the add button ---------- */
  $$('.tc').forEach(c => {
    const price = $('.tc__price', c);
    $$('input', c).forEach(inp => inp.addEventListener('change', () => { if (price && TRIPS[inp.value]) price.textContent = money(TRIPS[inp.value].price); }));
  });

  /* ---------- Waters map ---------- */
  const SPOTS = [
    { name: 'Spring creeks', tag: '1 Dec – 30 Jun', desc: 'Gin-clear water and big, wary brown trout. Technical sight fishing a short drive from Rotorua.', season: 'Dec – Jun', target: 'Brown trout', method: 'Sight fishing', trip: 'fly-full', cta: 'Add fly fishing' },
    { name: 'Backcountry', tag: 'Opens 1 Oct', desc: 'Wild rivers in native forest — by 4WD, on foot or by helicopter. Few anglers, big fish.', season: 'Oct – Jun', target: 'Wild rainbows & browns', method: 'Walk-in or heli', trip: 'fly-full', cta: 'Add fly fishing' },
    { name: 'Rotorua lakes', tag: 'Open all year', desc: 'Rotorua, Rotoiti, Tarawera and more. Fly, jig or harl from Julian\'s surveyed boat.', season: 'All year', target: 'Lake rainbows', method: 'Boat charter', trip: 'boat-5', cta: 'Add a lake charter' },
    { name: 'Tauranga flats', tag: 'Oct – May', desc: 'About an hour north: kingfish cruising behind stingrays across shallow sand flats.', season: 'Oct – May', target: 'Kingfish', method: 'Saltwater fly', trip: 'salt-full', cta: 'Add a saltwater day' }
  ];
  const mcBody = $('#mcBody'), mcImgs = $$('#mcImg img'), pins = $$('.pin'), routes = $$('.map__route');
  const ROUTE_OF = [1, 3, 2, 0];
  let wIdx = -1;
  function setWater(i) {
    i = (i + SPOTS.length) % SPOTS.length; if (i === wIdx) return;
    const first = wIdx < 0; wIdx = i; const s = SPOTS[i];
    pins.forEach((p, k) => { p.classList.toggle('on', k === i); p.setAttribute('aria-pressed', k === i); });
    routes.forEach((r, k) => r.classList.toggle('on', k === ROUTE_OF[i]));
    mcImgs.forEach((im, k) => im.classList.toggle('on', k === i));
    const fill = () => {
      mcBody.innerHTML = `<div class="mc__top"><span class="lbl lbl--light">${i + 1} / 4</span><span class="mc__tag">${s.tag}</span></div>
        <h3>${s.name}</h3><p>${s.desc}</p>
        <dl class="mc__dl"><div><dt>Season</dt><dd>${s.season}</dd></div><div><dt>Target</dt><dd>${s.target}</dd></div><div><dt>Style</dt><dd>${s.method}</dd></div></dl>
        <div class="mc__act"><button class="b b--fly" type="button" data-trip="${s.trip}">${s.cta} ${icon('plus')}</button>
        <button class="nav" type="button" data-d="-1" aria-label="Previous water">${icon('arrow').replace('class="ic"', 'class="ic flip"')}</button><button class="nav" type="button" data-d="1" aria-label="Next water">${icon('arrow')}</button></div>`;
      mcBody.classList.remove('fade');
    };
    if (first) fill(); else { mcBody.classList.add('fade'); setTimeout(fill, 250); }
  }
  pins.forEach(p => { p.addEventListener('click', () => setWater(+p.dataset.w)); if (fine) p.addEventListener('mouseenter', () => setWater(+p.dataset.w)); });
  mcBody.addEventListener('click', e => {
    const b = e.target.closest('[data-d]'); if (b) return setWater(wIdx + +b.dataset.d);
    const t = e.target.closest('[data-trip]'); if (t) addOpen(t.dataset.trip);
  });
  setWater(0);

  /* ---------- Julian: photo stack ---------- */
  const stack = $('#jdStack'), photos = $$('.ph', stack);
  let order = photos.map((_, i) => i), jT, busy = false;
  function layout() { order.forEach((pi, pos) => { const p = photos[pi]; p.style.setProperty('--o', pos); p.style.zIndex = String(10 - pos); }); }
  function nextPhoto() {
    if (busy) return; busy = true;
    const top = photos[order[0]];
    top.classList.add('out');
    setTimeout(() => {
      order.push(order.shift());
      top.classList.add('back'); top.classList.remove('out'); layout();
      void top.offsetWidth; top.classList.remove('back'); busy = false;
    }, 550);
    clearTimeout(jT); jT = setTimeout(nextPhoto, 4500);
  }
  layout();
  photos.forEach(p => p.addEventListener('click', nextPhoto));
  $('.jd__shuffle').addEventListener('click', nextPhoto);
  const jio = new IntersectionObserver(es => es.forEach(en => { clearTimeout(jT); if (en.isIntersecting) jT = setTimeout(nextPhoto, 3500); }), { threshold: .3 });
  jio.observe(stack);

  /* ---------- Reel: parallax on the dim background photos ---------- */
  const orbit = $$('.rl__orbit img'), reel = $('#reel');
  window.addEventListener('scroll', () => {
    const rr = reel.getBoundingClientRect();
    if (rr.bottom < 0 || rr.top > innerHeight) return;
    const rp = (rr.top + rr.height / 2 - innerHeight / 2) / innerHeight;
    orbit.forEach((im, i) => im.style.setProperty('--py', (rp * (i % 2 ? 80 : -60)).toFixed(1) + 'px'));
  }, { passive: true });

  /* ---------- Seasons: fishing calendar ---------- */
  const cal = $('#cal'), calD = $('#calDetail');
  const BANDS = [['Summer', 'sun', 2], ['Autumn', 'maple', 3], ['Winter', 'snow', 3], ['Spring', 'leaf', 3], ['Summer', 'sun', 1]];
  let html = '<div class="cal__corner">Season</div>' + BANDS.map(([n, ic, span]) => `<div class="cal__s" style="grid-column:span ${span}">${icon(ic)}${span > 1 ? n : ''}</div>`).join('');
  html += '<div class="cal__corner">Water</div>' + MONTHS.map((mn, k) => `<button class="cal__m${k === month ? ' now' : ''}" type="button" role="tab" data-m="${k}" aria-label="${mn}">${k === month ? '<span class="cal__now">Today</span>' : ''}${mn.slice(0, 3)}</button>`).join('');
  WATERS.forEach(w => {
    html += `<div class="cal__w"><i class="${w.c}"></i><div><strong>${w.n}</strong><small>${w.note}</small></div></div>`;
    html += MONTHS.map((_, k) => {
      const on = w.open.includes(k);
      if (!on) return `<div class="cal__c" data-m="${k}"></div>`;
      const s = !w.open.includes(k - 1) || k === 0 ? ' s' : '', e = !w.open.includes(k + 1) || k === 11 ? ' e' : '';
      return `<div class="cal__c" data-m="${k}"><b class="${w.c}${s}${e}" style="transition-delay:${k * 40}ms"></b></div>`;
    }).join('');
  });
  cal.innerHTML = html;
  let moIdx = -1;
  function setMonth(k) {
    if (k === moIdx) return; const first = moIdx < 0; moIdx = k;
    $$('[data-m]', cal).forEach(el => { el.classList.toggle('sel', +el.dataset.m === k); if (el.classList.contains('cal__m')) el.setAttribute('aria-selected', +el.dataset.m === k); });
    const [line, tripId, img] = MONTH_INFO[k], t = TRIPS[tripId], o = openIn(k);
    const fill = () => {
      calD.innerHTML = `<div class="cd__m"><span class="lbl">${k === month ? 'Fishing now' : 'You picked'}</span><h3>${MONTHS[k]}<em>.</em></h3></div>
        <div class="cd__mid"><p>${line}</p><div class="cd__open">${WATERS.map(w => `<span class="${o.includes(w) ? '' : 'off'}"><i class="${w.c}"></i>${w.n}</span>`).join('')}</div></div>
        <div class="cd__pick"><img src="${IMG}${img}.jpg" alt="" loading="lazy"><div><small>Julian's pick for ${MONTHS[k]}</small><strong>${t.name} · ${t.short}</strong><button class="b b--fly" type="button">Add · ${money(t.price)} ${icon('plus')}</button></div></div>`;
      $('.cd__pick .b', calD).addEventListener('click', () => addOpen(tripId));
      calD.classList.remove('fade');
    };
    if (first) fill(); else { calD.classList.add('fade'); setTimeout(fill, 220); }
  }
  cal.addEventListener('click', e => { const el = e.target.closest('[data-m]'); if (el) setMonth(+el.dataset.m); });
  cal.addEventListener('mouseover', e => { const el = e.target.closest('[data-m]'); const m = el ? el.dataset.m : null; $$('[data-m]', cal).forEach(c => c.classList.toggle('hov', c.dataset.m === m)); });
  cal.addEventListener('mouseleave', () => $$('.hov', cal).forEach(c => c.classList.remove('hov')));
  setMonth(month);
  new IntersectionObserver((es, o) => es.forEach(en => { if (en.isIntersecting) { cal.classList.add('in'); o.disconnect(); } }), { threshold: .25 }).observe(cal);
  // on small screens, scroll the calendar so the current month is in view
  const cs = $('.cal__scroll');
  if (cs.scrollWidth > cs.clientWidth) { const mb = $(`.cal__m[data-m="${month}"]`, cal); cs.scrollLeft = Math.max(0, mb.offsetLeft - cs.clientWidth / 2); }

  /* ---------- Saltwater: polarised lens ---------- */
  const lens = $('#lens');
  let lensIdle = true, lensT = 0;
  function setLens(x, y) { lens.style.setProperty('--lx', x + '%'); lens.style.setProperty('--ly', y + '%'); }
  function lensMove(e) {
    const b = lens.getBoundingClientRect(), pt = e.touches ? e.touches[0] : e;
    lensIdle = false; clearTimeout(lensT); lensT = setTimeout(() => { lensIdle = true; }, 2500);
    setLens(((pt.clientX - b.left) / b.width * 100).toFixed(2), ((pt.clientY - b.top) / b.height * 100).toFixed(2));
  }
  lens.addEventListener('mousemove', lensMove);
  lens.addEventListener('touchmove', lensMove, { passive: true });
  lens.addEventListener('touchstart', lensMove, { passive: true });
  let la = 0;
  (function idle() {
    if (lensIdle && !reduce) { la += .008; setLens((55 + Math.cos(la) * 18).toFixed(2), (52 + Math.sin(la * 1.3) * 16).toFixed(2)); }
    requestAnimationFrame(idle);
  })();

  /* ---------- Quick planner (trip pass) ---------- */
  const qp = $('#quickPlanner');
  const tmr = new Date(); tmr.setDate(tmr.getDate() + 1);
  qp.date.min = tmr.toISOString().slice(0, 10);
  $('#passNo').textContent = String(1000 + Math.floor((Date.now() / 864e5) % 9000)).padStart(4, '0');
  qp.addEventListener('submit', e => { e.preventDefault(); addOpen(qp.trip.value, { date: qp.date.value, anglers: +qp.anglers.value }); });
  qp.trip.addEventListener('change', () => {
    const max = TRIPS[qp.trip.value].max;
    $$('option', qp.anglers).forEach(o => o.disabled = +o.value > max);
    if (+qp.anglers.value > max) qp.anglers.value = String(max);
  });
  qp.trip.dispatchEvent(new Event('change'));

  /* ---------- Reel ---------- */
  const embed = () => `<iframe src="https://www.youtube-nocookie.com/embed/${VIDEO}?autoplay=1&rel=0&playsinline=1&modestbranding=1" title="Rotorua Trout Guide reel" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  $$('.reel-load').forEach(b => b.addEventListener('click', () => { $('#reelScreen').innerHTML = embed(); }));
  const modal = $('#reelModal');
  function closeModal() { modal.classList.remove('on'); $('#modalVideo').innerHTML = ''; }
  $$('.reel-open').forEach(b => b.addEventListener('click', () => { $('#modalVideo').innerHTML = embed(); modal.classList.add('on'); }));
  $('.modal__x').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  /* ---------- Catch log strip ---------- */
  const strip = $('#logStrip');
  const CAP = ['Spring creek brown', 'Lake rainbow', 'Backcountry brown', 'Tarawera rainbow', 'Dry fly eat', 'Release', 'Rotoiti jack', 'Kingfish', 'Wild rainbow', 'Trophy brown', 'Boat day', 'Smelt run', 'First fish', 'River brown', 'Evening rise', 'Lake hen'];
  strip.innerHTML = Array.from({ length: 16 }, (_, k) => {
    const n = String(k + 1).padStart(2, '0');
    return `<figure class="shot"><a href="https://www.instagram.com/rotorua_trout_guide_/" target="_blank" rel="noopener" draggable="false"><img src="${IMG}catch-${n}.jpg" alt="${CAP[k]} caught with Rotorua Trout Guide" loading="lazy"></a>
      <figcaption><span>${CAP[k]}</span><span>@rotorua_trout_guide_</span></figcaption></figure>`;
  }).join('');
  $$('.rbtn').forEach(b => b.addEventListener('click', () => strip.scrollBy({ left: +b.dataset.dir * Math.min(700, strip.clientWidth * .8), behavior: 'smooth' })));
  let dragX = 0, dragS = 0, dragging = false, moved = false;
  strip.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; dragging = true; moved = false; dragX = e.clientX; dragS = strip.scrollLeft; });
  window.addEventListener('pointermove', e => {
    if (!dragging) return; const dx = e.clientX - dragX;
    if (Math.abs(dx) > 4) { moved = true; strip.classList.add('drag'); }
    strip.scrollLeft = dragS - dx;
  });
  window.addEventListener('pointerup', () => { dragging = false; strip.classList.remove('drag'); });
  strip.addEventListener('click', e => { if (moved) { e.preventDefault(); moved = false; } }, true);

  /* ---------- Reviews: phrase wall ---------- */
  const REVIEWS = [
    { n: 'Perry Smith', i: 'PS', tag: 'Heli fly fishing', q: 'World-class fly fishing with a world-class guide.', t: 'He knew where the big browns and rainbows were and the helo trips were perfect. We fished hard and caught a lot of fish. It was <mark>world-class fly fishing with a world-class guide.</mark>' },
    { n: 'Jeff Thorp', i: 'JT', tag: 'Fly fishing', q: 'The eyes of an eagle.', t: 'Julian had <mark>the eyes of an eagle</mark> and the demeanor of one of your good friends. Even when I blew a shot at a 10lb fish he would never make you feel bad.' },
    { n: 'Jacen William Neale', i: 'JN', tag: 'River & lake', q: 'Second to none.', t: 'We have fished with several guides around NZ. The best trips we do are always with Julian — his knowledge and help improving our technique is <mark>second to none.</mark>' },
    { n: 'Eric Dudley', i: 'ED', tag: '2-day trip', q: 'Put me on some huge fish.', t: 'I spent 2 days fishing the Rotorua area with Julian and could not have had a better experience. He was extremely knowledgeable and <mark>put me on some huge fish.</mark>' },
    { n: 'Sarah Nairn', i: 'SN', tag: 'Boat charter', q: 'People on the wharf were asking who we fished with.', t: 'We caught a fantastic amount of fish — to the point where <mark>other people on the wharf were asking who we fished with</mark> and where.' },
    { n: 'Shanhua Fang', i: 'SF', tag: 'Beginner fly', q: 'Patient and responsive.', t: 'Julian is professional, <mark>patient and responsive.</mark> Under his guidance we not only improved our fly fishing skill, but also caught several rainbow trout.' }
  ];
  const wall = $('#rvWall'), full = $('#rvFull');
  wall.innerHTML = REVIEWS.map((r, k) => `<span class="rq" role="tab" tabindex="0" data-k="${k}">“${r.q}”<sup>${r.n.split(' ')[0]}</sup></span>`).join('<span class="rv__sep" aria-hidden="true"></span> ');
  full.innerHTML = `<span class="av" id="rvAv"></span><div class="rv__txt" id="rvTxt"></div>
    <div class="rv__nav"><button type="button" data-d="-1" aria-label="Previous review">${icon('arrow').replace('class="ic"', 'class="ic flip"')}</button><button type="button" data-d="1" aria-label="Next review">${icon('arrow')}</button></div><span class="rv__bar" id="rvBar"></span>`;
  const rqs = $$('.rq', wall), rvTxt = $('#rvTxt'), rvAv = $('#rvAv'), rvBar = $('#rvBar');
  const stars = `<div class="stars">${icon('star').repeat(5)}</div>`;
  let rv = -1, rvT, rvHold = false;
  function showRv(k) {
    k = (k + REVIEWS.length) % REVIEWS.length; const first = rv < 0; rv = k; const r = REVIEWS[k];
    rqs.forEach((q, i) => { q.classList.toggle('on', i === k); q.setAttribute('aria-selected', i === k); });
    const fill = () => { rvAv.textContent = r.i; rvTxt.innerHTML = `${stars}<blockquote>${r.t}</blockquote><small><b>${r.n}</b> · Google review · ${r.tag}</small>`; rvTxt.classList.remove('fade'); };
    if (first) fill(); else { rvTxt.classList.add('fade'); setTimeout(fill, 300); }
    rvBar.classList.remove('run'); void rvBar.offsetWidth;
    clearTimeout(rvT);
    if (!rvHold) { rvBar.classList.add('run'); rvT = setTimeout(() => showRv(rv + 1), 7000); }
  }
  rqs.forEach(q => {
    q.addEventListener('click', () => showRv(+q.dataset.k));
    q.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showRv(+q.dataset.k); } });
    if (fine) q.addEventListener('mouseenter', () => { if (+q.dataset.k !== rv) showRv(+q.dataset.k); });
  });
  full.addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) showRv(rv + +b.dataset.d); });
  const rvSec = $('#reviews');
  rvSec.addEventListener('mouseenter', () => { rvHold = true; clearTimeout(rvT); rvBar.classList.remove('run'); });
  rvSec.addEventListener('mouseleave', () => { rvHold = false; showRv(rv); });
  showRv(0);

  /* ---------- Explore: expanding panels ---------- */
  const exps = $$('.exp');
  const setExp = el => exps.forEach(x => x.classList.toggle('on', x === el));
  exps.forEach(x => {
    if (fine) x.addEventListener('mouseenter', () => setExp(x));
    x.addEventListener('click', () => setExp(x));
    x.addEventListener('focus', () => setExp(x));
  });

  /* ---------- Get in touch: chat with Julian ---------- */
  const log = $('#chatLog'), inp = $('#chatInput'), form = $('#enquiryForm');
  const ANS = {};
  const STEPS = [
    { q: 'Kia ora! I\'m Julian. What would you like to do?', key: 'trip', chips: ['Fly fishing', 'Lake boat charter', 'Saltwater fly', 'Heli / multi-day', 'Not sure yet'] },
    { q: 'Great choice. When are you thinking of coming?', key: 'dates', text: 'e.g. 12–14 Feb', chips: ['Dates are flexible'] },
    { q: 'How many people will be fishing?', key: 'group', chips: ['Just me', '2 people', '3 people', '4 or more'] },
    { q: 'Perfect. Last step — where should I send your plan?', key: 'contact' }
  ];
  let step = 0, chatStarted = false;
  const scrollLog = () => { log.scrollTop = log.scrollHeight; };
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function say(text, who = 'j', cls = '') { const m = document.createElement('div'); m.className = `msg msg--${who} ${cls}`; m.innerHTML = text; log.appendChild(m); scrollLog(); }
  function julian(text, then) {
    const t = document.createElement('div'); t.className = 'msg msg--j typing'; t.innerHTML = '<i></i><i></i><i></i>'; log.appendChild(t); scrollLog();
    setTimeout(() => { t.remove(); say(text); then && then(); }, reduce ? 0 : 700);
  }
  function ask() {
    const s = STEPS[step]; inp.innerHTML = '';
    julian(s.q, () => {
      if (s.key === 'contact') {
        inp.innerHTML = `<div class="cform"><input name="name" placeholder="Your name" required autocomplete="name"><input name="email" type="email" placeholder="Email" required autocomplete="email">
          <textarea name="message" rows="2" placeholder="Anything else? Experience, where you're staying… (optional)"></textarea>
          <button class="b b--fly" type="submit">Send to Julian ${icon('arrow')}</button></div>`;
        return;
      }
      let h = '';
      if (s.text) h += `<div class="crow" style="margin-bottom:10px"><input name="dates" placeholder="${s.text}" aria-label="Dates"><button class="csend" type="button" data-send aria-label="Send">${icon('arrow')}</button></div>`;
      h += `<div class="chips">${s.chips.map((c, i) => `<button class="chip" type="button" style="animation-delay:${i * 60}ms">${c}</button>`).join('')}</div>`;
      inp.innerHTML = h;
    });
  }
  function answer(v) {
    if (!v) return;
    ANS[STEPS[step].key] = v; say(esc(v), 'u'); step++; ask();
  }
  inp.addEventListener('click', e => {
    const c = e.target.closest('.chip'); if (c) return answer(c.textContent);
    if (e.target.closest('[data-send]')) answer($('input', inp).value.trim());
  });
  inp.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.name === 'dates') { e.preventDefault(); answer(e.target.value.trim()); } });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.elements.name, email = form.elements.email;
    if (!name || !name.value.trim()) { name && name.focus(); return; }
    if (!email.value.trim() || !email.checkValidity()) { email.focus(); toast('Please add a valid email'); return; }
    const msg = form.elements.message.value.trim();
    const body = `Kia ora Julian,\n\nName: ${name.value}\nEmail: ${email.value}\nExperience: ${ANS.trip}\nDates: ${ANS.dates}\nGroup: ${ANS.group}\n\n${msg}`;
    say(esc(`${name.value} · ${email.value}`), 'u');
    say(`Experience: ${esc(ANS.trip)}\nDates: ${esc(ANS.dates)}\nGroup: ${esc(ANS.group)}${msg ? '\nNote: ' + esc(msg) : ''}`, 'j', 'msg--sum');
    inp.innerHTML = `<p class="lbl" style="text-align:center;padding:14px 0">Your email app is opening with everything filled in</p>`;
    setTimeout(() => julian('Thanks! I\'ll check conditions and get back to you with a plan. 🎣'), 400);
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Fishing enquiry — ' + name.value)}&body=${encodeURIComponent(body)}`;
  });
  function startChat() { log.innerHTML = ''; step = 0; Object.keys(ANS).forEach(k => delete ANS[k]); ask(); }
  $('.chat__reset').addEventListener('click', startChat);
  new IntersectionObserver((es, o) => es.forEach(en => { if (en.isIntersecting && !chatStarted) { chatStarted = true; startChat(); o.disconnect(); } }), { threshold: .3 }).observe(form);

  /* ---------- Footer: rippling reflection ---------- */
  const wm = $('#wm'), ripD = $('#ripD');
  let rip = 10, ripTarget = 10, lastMX = 0;
  wm.addEventListener('mousemove', e => { ripTarget = Math.min(60, 18 + Math.abs(e.clientX - lastMX) * 1.4); lastMX = e.clientX; });
  wm.addEventListener('mouseleave', () => { ripTarget = 10; });
  (function rippleLoop() {
    rip += (ripTarget - rip) * .08; ripTarget += (10 - ripTarget) * .02;
    if (ripD) ripD.setAttribute('scale', rip.toFixed(1));
    requestAnimationFrame(rippleLoop);
  })();

  /* ---------- Custom cursor ---------- */
  const cur = $('#cursor'), curT = $('span', cur);
  let cx = -100, cy = -100, kx = -100, ky = -100;
  if (fine) {
    window.addEventListener('mousemove', e => { kx = e.clientX; ky = e.clientY; cur.classList.add('on'); }, { passive: true });
    document.addEventListener('mouseleave', () => cur.classList.remove('on'));
    const LABELS = [['.reel-load', 'Play'], ['#logStrip', 'Drag'], ['#lens', 'Look'], ['.ph', 'Next'], ['.exp:not(.on)', 'Open']];
    document.addEventListener('mouseover', e => {
      const hit = LABELS.find(([s]) => e.target.closest(s));
      if (hit) { curT.textContent = hit[1]; cur.classList.add('big'); } else cur.classList.remove('big');
    });
    (function loop() {
      cx += (kx - cx) * .22; cy += (ky - cy) * .22;
      cur.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- Reveal on scroll ---------- */
  const REV = '.sh, .tm__side, .tm__stage, .map__canvas, .map__card, .jd__stack, .jd__copy, .rl__copy, .phone, .rl__feats, .cal__scroll, .sw__copy, .lens, .rv__top, .rv__wall, .rv__full, .steps, .pass, .ex__panels, .fq__side, .fq__main, .fn__copy, .chat, .ft__cta, .ft__grid > *';
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: .08, rootMargin: '0px 0px -40px 0px' });
  $$(REV).forEach((el, i) => { el.classList.add('rv-in'); el.style.transitionDelay = (i % 3) * 80 + 'ms'; io.observe(el); });

  /* ---------- Toast ---------- */
  let toastT;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2400); }

  render();
})();
