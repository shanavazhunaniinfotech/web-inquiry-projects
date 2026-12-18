/* Rotorua Trout Guide — homepage concept, Design B interactions */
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

  /* ---------- Loader + hero entrance ---------- */
  const loader = $('#loader'), ln = $('#loaderN');
  let lc = 0;
  const lt = setInterval(() => { lc = Math.min(100, lc + 7 + Math.random() * 12 | 0); ln.textContent = String(lc).padStart(2, '0'); if (lc >= 100) clearInterval(lt); }, 60);
  function ready() {
    clearInterval(lt); ln.textContent = '100';
    setTimeout(() => { loader.classList.add('done'); document.body.classList.add('ready'); }, reduce ? 0 : 250);
    setTimeout(() => loader.remove(), 1600);
  }
  if (document.readyState === 'complete') setTimeout(ready, 500);
  else { window.addEventListener('load', () => setTimeout(ready, 300)); setTimeout(ready, 3200); }

  /* ---------- Live Rotorua time + status ---------- */
  const now = new Date();
  const month = +new Intl.DateTimeFormat('en-NZ', { timeZone: 'Pacific/Auckland', month: 'numeric' }).format(now) - 1;
  function tick() {
    const d = new Date();
    $('#nzTime').textContent = new Intl.DateTimeFormat('en-NZ', { timeZone: 'Pacific/Auckland', hour: '2-digit', minute: '2-digit', hour12: false }).format(d);
    const z = new Intl.DateTimeFormat('en-NZ', { timeZone: 'Pacific/Auckland', timeZoneName: 'short' }).formatToParts(d).find(p => p.type === 'timeZoneName');
    $('#nzZone').textContent = z ? z.value.replace('GMT+13', 'NZDT').replace('GMT+12', 'NZST') : 'NZT';
  }
  tick(); setInterval(tick, 20000);

  /* ---------- Waters by month (shared by status + ribbon) ---------- */
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const WATERS = [
    { n: 'Spring creeks', c: 'c0', open: [0, 1, 2, 3, 4, 5, 11], note: '1 Dec – 30 Jun' },
    { n: 'Backcountry rivers', c: 'c1', open: [0, 1, 2, 3, 4, 5, 9, 10, 11], note: 'Opens 1 Oct' },
    { n: 'Rotorua lakes', c: 'c2', open: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], note: 'Open all year' },
    { n: 'Saltwater flats', c: 'c3', open: [0, 1, 2, 3, 4, 9, 10, 11], note: 'Oct – May' }
  ];
  const MONTH_INFO = [
    ['Peak dry fly. Cicadas on the water and trophy browns in the creeks.', 'fly-full', 'fishery-backcountry'],
    ['Long warm days. Terrestrials and big fish looking up.', 'fly-full', 'exp-fly'],
    ['Settled weather and sight fishing at its best.', 'fly-full', 'fishery-spring'],
    ['Autumn colour. Spring creeks fish beautifully.', 'fly-half', 'catch-02'],
    ['Lacewing hatches and the last of the salt season.', 'fly-half', 'process-1'],
    ['Last month for spring creeks. Lake fish getting fat.', 'boat-5', 'fishery-spring'],
    ['Winter runs on the lakes. Unbeatable boat fly fishing.', 'boat-5', 'fishery-lakes'],
    ['Crisp mornings and fish moving into the stream mouths.', 'boat-5', 'exp-boat'],
    ['Last of the lake runs before the rivers open.', 'boat-full', 'boat-cast'],
    ['Backcountry rivers open. Kingfish arrive on the flats.', 'fly-full', 'exp-heli'],
    ['Smelt runs on the lakes. Fresh, unpressured river fish.', 'fly-full', 'fishery-backcountry'],
    ['Spring creeks open on 1 December. Every water is fishing.', 'fly-full', 'fishery-spring']
  ];
  const openIn = m => WATERS.filter(w => w.open.includes(m));
  $('#liveStatus').textContent = 'Open this month: ' + openIn(month).map(w => w.n).join(' · ');

  /* ---------- Header + menu + mobile bar ---------- */
  const sw = $('.switch'), hd = $('.hd'), mbar = $('.mbar'), menu = $('.menu'), mbtn = $('.hd__menu');
  let lastY = window.scrollY;
  function onScroll() {
    const y = window.scrollY;
    hd.classList.toggle('solid', y > 40);
    if (y > 600 && y > lastY + 6 && !menu.classList.contains('open')) hd.classList.add('hide');
    else if (y < lastY - 6 || y < 600) hd.classList.remove('hide');
    if (Math.abs(y - lastY) > 6) lastY = y;
    mbar.classList.toggle('on', y > innerHeight * .8);
    sw.classList.toggle('away', y > innerHeight * .8 && y < document.documentElement.scrollHeight - innerHeight * 1.6);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function closeMenu() { if (!menu.classList.contains('open')) return; menu.classList.remove('open'); mbtn.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  mbtn.addEventListener('click', () => {
    if (menu.classList.contains('open')) return closeMenu();
    menu.classList.add('open'); mbtn.setAttribute('aria-expanded', 'true'); menu.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
  });
  $$('a', menu).forEach(a => a.addEventListener('click', closeMenu));

  /* ---------- Ticker: duplicate for a seamless loop (never pauses) ---------- */
  const tk = $('#tickTrack'), tset = tk.innerHTML;
  tk.innerHTML = tset + tset.replace(/class="tick__set"/g, 'class="tick__set" aria-hidden="true"').repeat(3);

  /* ---------- Intro: words light up on scroll ---------- */
  const intro = $('#introTxt');
  [...intro.childNodes].forEach(node => {
    if (node.nodeType !== 3) return;
    const frag = document.createDocumentFragment();
    node.textContent.split(/(\s+)/).forEach(part => {
      if (!part) return;
      if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(part));
      else { const s = document.createElement('span'); s.className = 'wd'; s.textContent = part; frag.appendChild(s); }
    });
    node.replaceWith(frag);
  });
  const words = $$('.wd', intro);

  /* ---------- Scroll-driven effects ---------- */
  const rFrame = $('#revealFrame'), rBox = $('#revealImg');
  const hz = $('#trips'), hzTrack = $('#hzTrack'), hzBar = $('#hzBar'), hzStick = $('.hz__stick');
  const hzOn = () => innerWidth > 960;
  let hzDist = 0;
  function sizeHz() {
    if (!hzOn()) { hz.style.height = ''; hzTrack.style.transform = ''; return; }
    hzDist = Math.max(0, hzTrack.scrollWidth - innerWidth);
    hz.style.height = (hzStick.offsetHeight + hzDist + 75) + 'px';
  }
  const orbit = $$('.rl__orbit img'), reel = $('#reel');
  function frame() {
    const vh = innerHeight;
    // hero image expands to full bleed
    const rb = rBox.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -rb.top / (rBox.offsetHeight - vh) || 0));
    rFrame.style.setProperty('--p', (1 - Math.pow(1 - p, 2)).toFixed(4));
    // intro words
    const ib = intro.getBoundingClientRect();
    const ip = Math.min(1, Math.max(0, (vh * .85 - ib.top) / (ib.height + vh * .35)));
    const lit = Math.round(ip * words.length);
    words.forEach((w, i) => w.classList.toggle('on', i < lit));
    // horizontal trips
    if (hzOn() && hzDist) {
      const hb = hz.getBoundingClientRect();
      const range = hz.offsetHeight - vh;
      const hp = Math.min(1, Math.max(0, -hb.top / range));
      hzTrack.style.transform = `translate3d(${-hp * hzDist}px,0,0)`;
      hzBar.style.width = (hp * 100) + '%';
    }
    // reel orbit parallax
    const rr = reel.getBoundingClientRect();
    if (rr.bottom > 0 && rr.top < vh) {
      const rp = (rr.top + rr.height / 2 - vh / 2) / vh;
      orbit.forEach((im, i) => im.style.setProperty('--py', (rp * (i % 2 ? 80 : -60)).toFixed(1) + 'px'));
    }
  }
  let ticking = false;
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; frame(); }); } };
  window.addEventListener('scroll', req, { passive: true });
  window.addEventListener('resize', () => { sizeHz(); req(); });
  window.addEventListener('load', () => { sizeHz(); req(); });
  sizeHz(); frame();

  /* ---------- Waters map ---------- */
  const SPOTS = [
    { name: 'Spring creeks', tag: '1 Dec – 30 Jun', img: 'fishery-spring', desc: 'Gin-clear water and big, wary brown trout. Technical sight fishing a short drive from Rotorua.', fish: 'Brown trout · sight fishing' },
    { name: 'Backcountry', tag: 'Opens 1 Oct', img: 'fishery-backcountry', desc: 'Wild rivers in native forest, by 4WD, on foot or by helicopter. Few anglers, big fish.', fish: 'Wild rainbows & browns' },
    { name: 'Rotorua lakes', tag: 'Open all year', img: 'fishery-lakes', desc: 'Rotorua, Rotoiti, Tarawera and more — fly, jig or harl from Julian\'s surveyed Quintrex.', fish: 'Lake-run rainbows' },
    { name: 'Tauranga flats', tag: 'Oct – May', img: 'salt-kingfish', desc: 'An hour north: kingfish cruising behind stingrays across shallow sand flats.', fish: 'Kingfish on the fly' }
  ];
  const mapCard = $('#mapCard'), pins = $$('.pin');
  let wIdx = -1;
  function setWater(i) {
    i = (i + SPOTS.length) % SPOTS.length; if (i === wIdx) return;
    const first = wIdx < 0; wIdx = i; const s = SPOTS[i];
    pins.forEach((p, k) => { p.classList.toggle('on', k === i); p.setAttribute('aria-pressed', k === i); });
    const fill = () => {
      mapCard.innerHTML = `<div class="mc__img"><img src="${IMG}${s.img}.jpg" alt="${s.name}"></div>
        <div class="mc__body">
          <div class="mc__top"><span class="lbl lbl--light">0${i + 1} / 04</span><span class="mc__tag">${s.tag}</span></div>
          <h3>${s.name}</h3><p>${s.desc}</p>
          <span class="lbl lbl--light">${s.fish}</span>
          <div class="mc__nav"><button type="button" data-d="-1" aria-label="Previous water">${icon('arrow').replace('class="ic"', 'class="ic flip"')}</button><button type="button" data-d="1" aria-label="Next water">${icon('arrow')}</button></div>
        </div>`;
      mapCard.classList.remove('fade');
    };
    if (first) fill(); else { mapCard.classList.add('fade'); setTimeout(fill, 250); }
  }
  pins.forEach(p => { p.addEventListener('click', () => setWater(+p.dataset.w)); if (fine) p.addEventListener('mouseenter', () => setWater(+p.dataset.w)); });
  mapCard.addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) setWater(wIdx + +b.dataset.d); });
  setWater(0);

  /* ---------- Julian: floating photo tilt ---------- */
  const jf = $('#jdFloat'), jm = $('.jd__media');
  if (fine) {
    jm.addEventListener('mousemove', e => {
      const b = jm.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
      jf.style.transform = `perspective(800px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translate(${x * 18}px,${y * 18}px)`;
    });
    jm.addEventListener('mouseleave', () => { jf.style.transform = ''; });
  }

  /* ---------- Seasons: month ribbon ---------- */
  const ribbon = $('#moRibbon'), moD = $('#moDetail');
  ribbon.innerHTML = MONTHS.map((mn, k) => `<button class="mo__m" type="button" role="tab" data-m="${k}" aria-label="${mn}">
    ${k === month ? '<span class="mo__now">Now</span>' : ''}<b>${mn.slice(0, 3)}</b>
    <span class="mo__bars">${WATERS.map(w => `<i class="${w.c}${w.open.includes(k) ? ' on' : ''}"></i>`).join('')}</span></button>`).join('');
  let moIdx = -1;
  function setMonth(k) {
    if (k === moIdx) return; const first = moIdx < 0; moIdx = k;
    $$('.mo__m', ribbon).forEach((b, i) => { b.classList.toggle('on', i === k); b.setAttribute('aria-selected', i === k); });
    const [line, tripId, img] = MONTH_INFO[k], t = TRIPS[tripId];
    const fill = () => {
      moD.innerHTML = `<div class="md__name"><div><span class="lbl">${k === month ? 'Fishing now' : 'Month ' + String(k + 1).padStart(2, '0')}</span>
          <h3>${MONTHS[k].slice(0, 3)}<em>.</em></h3></div><p>${line}</p></div>
        <ul class="md__waters">${WATERS.map(w => { const o = w.open.includes(k); return `<li class="${o ? '' : 'off'}"><i class="${w.c}"></i>${w.n}<small>${o ? 'Open' : 'Closed'}</small></li>`; }).join('')}</ul>
        <div class="md__trip"><img src="${IMG}${img}.jpg" alt="" loading="lazy"><span class="lbl lbl--light">Best trip in ${MONTHS[k]}</span>
          <strong>${t.name} · ${t.short}</strong><button class="b b--fly" type="button">Add · ${money(t.price)} ${icon('plus')}</button></div>`;
      $('.md__trip .b', moD).addEventListener('click', () => addOpen(tripId));
      moD.classList.remove('fade');
    };
    if (first) fill(); else { moD.classList.add('fade'); setTimeout(fill, 220); }
  }
  ribbon.addEventListener('click', e => { const b = e.target.closest('.mo__m'); if (b) setMonth(+b.dataset.m); });
  setMonth(month);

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

  /* ---------- Reviews: two moving columns ---------- */
  const REVIEWS = [
    { n: 'Perry Smith', i: 'PS', tag: 'Heli fly fishing', t: 'He knew where the big browns and rainbows were and the helo trips were perfect. It was <mark>world-class fly fishing with a world-class guide.</mark>' },
    { n: 'Jeff Thorp', i: 'JT', tag: 'Fly fishing', t: 'Julian had <mark>the eyes of an eagle</mark> and the demeanor of one of your good friends. He would never make you feel bad.' },
    { n: 'Jacen William Neale', i: 'JN', tag: 'River & lake', t: 'We have fished with several guides around NZ. The best trips are always with Julian — his knowledge is <mark>second to none.</mark>' },
    { n: 'Eric Dudley', i: 'ED', tag: '2-day trip', t: 'I spent 2 days fishing the Rotorua area with Julian. He was extremely knowledgeable and <mark>put me on some huge fish.</mark>' },
    { n: 'Sarah Nairn', i: 'SN', tag: 'Boat charter', t: 'We caught so many fish that <mark>other people on the wharf were asking who we fished with.</mark>' },
    { n: 'Shanhua Fang', i: 'SF', tag: 'Beginner fly', t: 'Julian is professional, <mark>patient and responsive.</mark> We improved our fly fishing and caught several rainbow trout.' }
  ];
  const stars = `<div class="stars">${icon('star').repeat(5)}</div>`;
  const card = (r, dark) => `<article class="rcard${dark ? ' rcard--dark' : ''}">${stars}<blockquote>${r.t}</blockquote>
    <footer><span class="av">${r.i}</span><div><strong>${r.n}</strong><small>Google · ${r.tag}</small></div></footer></article>`;
  $$('.rv__run').forEach(run => {
    const col = +run.dataset.col;
    const set = REVIEWS.filter((_, k) => k % 2 === col).map((r, k) => card(r, k === 1)).join('');
    run.innerHTML = set + set.replace(/<article class="rcard/g, '<article aria-hidden="true" class="rcard');
  });

  /* ---------- Catch log strip ---------- */
  const strip = $('#logStrip');
  const CAP = ['Spring creek brown', 'Lake rainbow', 'Backcountry brown', 'Tarawera rainbow', 'Dry fly eat', 'Release', 'Rotoiti jack', 'Kingfish', 'Wild rainbow', 'Trophy brown', 'Boat day', 'Smelt run', 'First fish', 'River brown', 'Evening rise', 'Lake hen'];
  strip.innerHTML = Array.from({ length: 16 }, (_, k) => {
    const n = String(k + 1).padStart(2, '0');
    return `<figure class="shot"><a href="https://www.instagram.com/rotorua_trout_guide_/" target="_blank" rel="noopener" draggable="false"><img src="${IMG}catch-${n}.jpg" alt="${CAP[k]} caught with Rotorua Trout Guide" loading="lazy"></a>
      <figcaption><span>No. ${n}</span><span>${CAP[k]}</span></figcaption></figure>`;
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

  /* ---------- Explore: cursor-follow preview ---------- */
  const exF = $('#exFloat'), exImg = $('img', exF);
  let fx = 0, fy = 0, tx = 0, ty = 0, exOn = false;
  if (fine) {
    $$('#exList li').forEach(li => {
      li.addEventListener('mouseenter', () => { exImg.src = li.dataset.img; exF.classList.add('on'); exOn = true; });
      li.addEventListener('mouseleave', () => { exF.classList.remove('on'); exOn = false; });
    });
    $('#exList').addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; if (!exOn) { fx = tx; fy = ty; } });
  }

  /* ---------- Custom cursor ---------- */
  const cur = $('#cursor'), curT = $('span', cur);
  let cx = -100, cy = -100, kx = -100, ky = -100;
  if (fine) {
    window.addEventListener('mousemove', e => { kx = e.clientX; ky = e.clientY; cur.classList.add('on'); }, { passive: true });
    document.addEventListener('mouseleave', () => cur.classList.remove('on'));
    const LABELS = [['.reel-load, .reel-open', 'Play'], ['#logStrip', 'Drag'], ['#lens', 'Look'], ['.pin', 'View'], ['#tide', '']];
    document.addEventListener('mouseover', e => {
      const hit = LABELS.find(([s]) => e.target.closest(s));
      if (hit && hit[1]) { curT.textContent = hit[1]; cur.classList.add('big'); }
      else cur.classList.remove('big');
    });
  }
  (function loop() {
    if (fine) {
      cx += (kx - cx) * .22; cy += (ky - cy) * .22;
      cur.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      fx += (tx - fx) * .14; fy += (ty - fy) * .14;
      exF.style.left = fx + 'px'; exF.style.top = fy + 'px';
    }
    requestAnimationFrame(loop);
  })();

  /* ---------- Footer: raise the tide ---------- */
  const tide = $('#tide');
  tide.addEventListener('mouseenter', () => tide.classList.add('on'));
  tide.addEventListener('mouseleave', () => tide.classList.remove('on'));
  tide.addEventListener('click', () => tide.classList.toggle('on'));
  if (!fine) {
    const tio = new IntersectionObserver(es => es.forEach(en => tide.classList.toggle('on', en.isIntersecting)), { threshold: .8 });
    tio.observe(tide);
  }

  /* ---------- Enquiry form ---------- */
  $('#enquiryForm').addEventListener('submit', e => {
    e.preventDefault(); const f = e.target;
    const body = `Kia ora Julian,\n\nName: ${f.name.value}\nEmail: ${f.email.value}\nExperience: ${f.trip.value}\nDates: ${f.dates.value || 'flexible'}\n\n${f.message.value}`;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Fishing enquiry — ' + f.name.value)}&body=${encodeURIComponent(body)}`;
  });

  /* ---------- Reveal on scroll ---------- */
  const REV = '.sh, .map, .jd__media, .jd__copy, .rl__copy, .phone, .rl__feats, .mo__ribbon, .sw__copy, .lens, .steps, .pass, .rv__side, .ex__list li, .acc, .fn__grid > *, .ft__grid > *, .intro__foot';
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: .1, rootMargin: '0px 0px -40px 0px' });
  $$(REV).forEach((el, i) => { el.classList.add('rv-in'); el.style.transitionDelay = (i % 3) * 80 + 'ms'; io.observe(el); });

  /* ---------- Toast ---------- */
  let toastT;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2400); }

  render();
})();
