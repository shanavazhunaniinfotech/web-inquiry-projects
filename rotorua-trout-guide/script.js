/* Rotorua Trout Guide — homepage concept v2 interactions */
(function () {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const EMAIL = 'julian@rotoruatroutguide.co.nz';
  const WA = '64273397468';
  const VIDEO = 'PgNeKhscEpI';
  const icon = id => `<svg class="ic"><use href="#i-${id}"/></svg>`;

  /* ---------- Catalogue (real rates, NZD) ---------- */
  const TRIPS = {
    'fly-half':  { name: 'Guided Fly Fishing', short: 'Half day', variant: 'Half day · 4 hours', price: 800,  img: 'images/exp-fly.jpg',  max: 2, kind: 'fly' },
    'fly-full':  { name: 'Guided Fly Fishing', short: 'Full day', variant: 'Full day · 8 hours + lunch', price: 1400, img: 'images/exp-fly.jpg', max: 2, kind: 'fly' },
    'boat-3':    { name: 'Lake Boat Charter', short: '3 hours', variant: '3 hours', price: 650,  img: 'images/exp-boat.jpg', max: 3, kind: 'boat' },
    'boat-5':    { name: 'Lake Boat Charter', short: '5 hours', variant: '5 hours', price: 850,  img: 'images/exp-boat.jpg', max: 3, kind: 'boat' },
    'boat-full': { name: 'Lake Boat Charter', short: 'Full day', variant: 'Full day · 8 hours + lunch', price: 1300, img: 'images/exp-boat.jpg', max: 3, kind: 'boat' },
    'salt-full': { name: 'Saltwater Fly Fishing', short: 'Full day', variant: 'Full day · Tauranga flats', price: 1500, img: 'images/exp-salt.jpg', max: 2, kind: 'salt' },
    'heli':      { name: 'Heli Fly Fishing / Multi-day', short: 'Custom', variant: 'Custom itinerary', price: null, img: 'images/heli-sunrise.jpg', max: 4, kind: 'heli' }
  };
  const money = n => '$' + n.toLocaleString('en-NZ');

  /* ---------- Cart state ---------- */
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

  /* ---------- Drawer ---------- */
  const drawer = $('#drawer'), scrim = $('#scrim');
  function openDrawer() { drawer.classList.add('on'); scrim.classList.add('on'); drawer.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; }
  function closeDrawer() { drawer.classList.remove('on'); scrim.classList.remove('on'); drawer.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  $$('.trip-open').forEach(b => b.addEventListener('click', openDrawer));
  $('.drawer__x').addEventListener('click', closeDrawer);
  scrim.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeDrawer(); closeModal(); } });

  function upsells() {
    const kinds = new Set(cart.map(i => TRIPS[i.id].kind));
    const list = [];
    const first = cart.find(i => TRIPS[i.id].price);
    if (first) list.push({ id: first.id, tag: 'Fish two days', title: 'Add a second ' + TRIPS[first.id].name.replace('Guided ', '').toLowerCase() + ' day', note: 'See more water · ' + money(TRIPS[first.id].price) });
    if (!kinds.has('boat')) list.push({ id: 'boat-5', tag: 'Mix it up', title: 'Lake boat charter · 5 hrs', note: 'Great for partners & kids · $850' });
    if (!kinds.has('fly')) list.push({ id: 'fly-half', tag: 'Spring creeks', title: 'Half-day fly fishing', note: 'Sight fish trophy browns · $800' });
    if (!kinds.has('salt')) list.push({ id: 'salt-full', tag: 'Oct – May', title: 'Saltwater kingfish day', note: 'Tauranga flats · $1,500' });
    if (!kinds.has('heli')) list.push({ id: 'heli', tag: 'Bucket list', title: 'Heli fly fishing', note: 'Remote wilderness · quote' });
    if (!cart.length) return [
      { id: 'fly-full', tag: 'Most booked', title: 'Full-day fly fishing', note: '8 hrs + lunch · $1,400' },
      { id: 'boat-5', tag: 'Family friendly', title: 'Lake boat charter · 5 hrs', note: 'Up to 3 guests · $850' },
      { id: 'salt-full', tag: 'Oct – May', title: 'Saltwater kingfish day', note: 'Tauranga flats · $1,500' }];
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
    if (dated) { pct = 75; msg = '<b>Tip:</b> add a second day — multi-day guests fish more water and conditions'; }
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

  /* ---------- Choose your adventure (accordion) ---------- */
  const ADV = [
    { name: 'Fly Fishing', kicker: 'Guided fly fishing', badge: 'Most popular', desc: 'Sight-fish trophy browns in crystal spring creeks and wild rainbows on backcountry rivers.',
      opts: ['fly-half', 'fly-full'], def: 'fly-full',
      facts: [['users', 'Max 2 anglers'], ['car', 'Accommodation pickup'], ['boot', 'Simms waders included']] },
    { name: 'Lake Charters', kicker: 'Lake boat charters', badge: 'Great for families', desc: 'Jigging, harling and fly fishing from a purpose-built, Maritime NZ surveyed boat.',
      opts: ['boat-3', 'boat-5', 'boat-full'], def: 'boat-5',
      facts: [['users', 'Up to 3 guests · kids welcome'], ['anchor', 'Surveyed Quintrex'], ['rod', 'All gear provided']] },
    { name: 'Saltwater Fly', kicker: 'Saltwater fly fishing', badge: 'Oct – May', desc: 'Sight-cast to kingfish cruising behind stingrays on the shallow Tauranga flats.',
      opts: ['salt-full'], def: 'salt-full',
      facts: [['users', 'Max 2 anglers'], ['check', 'No licence needed'], ['pin', 'Cruise ship pickup']] }
  ];
  $$('.adv__inner').forEach(box => {
    const i = +box.dataset.i, a = ADV[i];
    box.innerHTML = `<p class="adv__desc">${a.desc}</p>
      <div class="adv__opts" role="radiogroup" aria-label="Trip length">${a.opts.map(id => `<label><input type="radio" name="advOpt${i}" value="${id}" ${id === a.def ? 'checked' : ''}><span>${TRIPS[id].short}<em>${money(TRIPS[id].price)}</em></span></label>`).join('')}</div>
      <ul class="adv__facts">${a.facts.map(([ic, t]) => `<li>${icon(ic)}${t}</li>`).join('')}</ul>
      <div class="adv__actions"><button class="btn btn--dark add-adv" type="button">Add to my trip ${icon('plus')}</button><span class="adv__total">Price is per trip, not per person</span></div>`;
    $('.add-adv', box).addEventListener('click', () => { const sel = $('input:checked', box); if (sel) addOpen(sel.value); });
  });
  let advIdx = 0;
  const accs = $$('.adv__acc'), advImgs = $$('.adv__imgs img'), advCap = $('.adv__cap');
  function setAdv(i) {
    if (i === advIdx && accs[i].classList.contains('active')) return;
    advIdx = i; const a = ADV[i];
    accs.forEach((el, k) => { el.classList.toggle('active', k === i); $('.adv__head', el).setAttribute('aria-expanded', k === i); });
    advImgs.forEach((im, k) => im.classList.toggle('active', k === i));
    advCap.classList.add('fade');
    setTimeout(() => {
      $('#advKicker').textContent = a.kicker; $('#advName').textContent = a.name;
      $('#advBadge').textContent = a.badge; $('#advNum').textContent = '0' + (i + 1);
      advCap.classList.remove('fade');
    }, 250);
  }
  accs.forEach((el, i) => {
    const head = $('.adv__head', el);
    head.addEventListener('click', () => setAdv(i));
    head.addEventListener('mouseenter', () => { if (matchMedia('(hover:hover) and (min-width:1101px)').matches) setAdv(i); });
  });

  /* ---------- Seasons: fishing year wheel ---------- */
  const now = new Date();
  const m = now.getMonth();
  const nowIdx = m >= 9 ? 0 : m <= 2 ? 1 : m <= 5 ? 2 : 3;
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const SEASONS = [
    { name: 'Spring', months: 'Oct – Dec', ic: 'leaf', col: '#6f9c5e', m: [9, 10, 11], img: 'images/process-1.jpg',
      line: 'Rivers open. Smelt runs. Cicadas arrive.', trip: 'fly-full',
      w: [['part', 'Spring creeks', 'From 1 Dec'], ['on', 'Backcountry rivers', 'From 1 Oct'], ['on', 'Rotorua lakes', 'Open'], ['on', 'Saltwater flats', 'From Oct']] },
    { name: 'Summer', months: 'Jan – Mar', ic: 'sun', col: '#c9a35b', m: [0, 1, 2], img: 'images/fishery-backcountry.jpg',
      line: 'Peak dry fly. Trophy browns in the creeks.', trip: 'fly-full',
      w: [['on', 'Spring creeks', 'Open'], ['on', 'Backcountry rivers', 'Open'], ['on', 'Rotorua lakes', 'Open'], ['on', 'Saltwater flats', 'Open']] },
    { name: 'Autumn', months: 'Apr – Jun', ic: 'maple', col: '#b5653c', m: [3, 4, 5], img: 'images/catch-02.jpg',
      line: 'Spring creeks at their best. Lacewing hatches.', trip: 'fly-half',
      w: [['on', 'Spring creeks', 'Until 30 Jun'], ['on', 'Backcountry rivers', 'Until Jun'], ['on', 'Rotorua lakes', 'Open'], ['part', 'Saltwater flats', 'Until May']] },
    { name: 'Winter', months: 'Jul – Sep', ic: 'snow', col: '#5b8a9c', m: [6, 7, 8], img: 'images/fishery-lakes.jpg',
      line: 'Lake runs. Unbeatable boat fly fishing.', trip: 'boat-5',
      w: [['off', 'Spring creeks', 'Closed'], ['off', 'Backcountry rivers', 'Closed'], ['on', 'Rotorua lakes', 'Prime time'], ['off', 'Saltwater flats', 'Closed']] }
  ];
  const seasonOf = mo => SEASONS.findIndex(s => s.m.includes(mo));
  const wheel = $('#seaWheel');
  const C = 200, R1 = 192, R0 = 136;
  const pt = (r, a) => [C + r * Math.cos(a), C + r * Math.sin(a)];
  const ang = k => (k / 12) * Math.PI * 2 - Math.PI / 2;
  let svg = '';
  MONTHS.forEach((mn, k) => {
    const a0 = ang(k) + 0.012, a1 = ang(k + 1) - 0.012;
    const [x0, y0] = pt(R1, a0), [x1, y1] = pt(R1, a1), [x2, y2] = pt(R0, a1), [x3, y3] = pt(R0, a0);
    const s = seasonOf(k);
    svg += `<path class="seg" data-s="${s}" fill="${SEASONS[s].col}" d="M${x0},${y0} A${R1},${R1} 0 0 1 ${x1},${y1} L${x2},${y2} A${R0},${R0} 0 0 0 ${x3},${y3} Z"/>`;
    const [lx, ly] = pt((R1 + R0) / 2, (a0 + a1) / 2);
    svg += `<text class="mlab" data-s="${s}" x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="central">${mn}</text>`;
  });
  for (let k = 0; k < 60; k++) { const a = (k / 60) * Math.PI * 2; const [a1x, a1y] = pt(R1 + 8, a), [a2x, a2y] = pt(R1 + (k % 5 ? 11 : 16), a); svg += `<line class="tick" x1="${a1x}" y1="${a1y}" x2="${a2x}" y2="${a2y}"/>`; }
  const daysIn = new Date(now.getFullYear(), m + 1, 0).getDate();
  const frac = (m + (now.getDate() - 1) / daysIn) / 12;
  const deg = frac * 360;
  svg += `<g class="needle" style="transform-origin:200px 200px;transform:rotate(${deg}deg)"><line x1="200" y1="${C - R0 + 4}" x2="200" y2="${C - R1 - 22}" stroke="#d4553f" stroke-width="2.5" stroke-linecap="round"/><circle cx="200" cy="${C - R1 - 26}" r="6" fill="#d4553f"/></g>`;
  svg += `<text x="${pt(R1 + 44, (deg - 90) * Math.PI / 180)[0]}" y="${pt(R1 + 44, (deg - 90) * Math.PI / 180)[1]}" text-anchor="middle" dominant-baseline="central" style="font:800 10px var(--sans);letter-spacing:.12em;fill:#d4553f">TODAY</text>`;
  wheel.innerHTML = svg;
  const detail = $('#seaDetail');
  let seaIdx = -1;
  function setSeason(i) {
    if (i === seaIdx) return; seaIdx = i; const s = SEASONS[i];
    $$('.seg, .mlab', wheel).forEach(el => el.classList.toggle('dim', +el.dataset.s !== i));
    $$('.sea__tabs button').forEach(b => { b.classList.toggle('active', +b.dataset.s === i); b.setAttribute('aria-selected', +b.dataset.s === i); });
    $('#seaCIcon').innerHTML = icon(s.ic); $('#seaCName').textContent = s.name; $('#seaCMonths').textContent = s.months;
    detail.classList.add('fade');
    setTimeout(() => {
      const t = TRIPS[s.trip];
      detail.innerHTML = `<div>
          <div class="sd__head"><h3>${s.name}</h3>${i === nowIdx ? '<span class="sd__now">Fishing now</span>' : ''}</div>
          <p class="sd__line">${s.line}</p>
          <ul class="sd__waters">${s.w.map(([st, n, note]) => `<li class="${st}"><i></i><span>${n}<small>${note}</small></span></li>`).join('')}</ul>
        </div>
        <div class="sd__img"><img src="${s.img}" alt="" loading="lazy"></div>
        <button class="sd__add" type="button" data-id="${s.trip}"><span><small>Best trip this season</small>${t.name} · ${t.short} · ${money(t.price)}</span>${icon('plus')}</button>`;
      $('.sd__add', detail).addEventListener('click', () => addOpen(s.trip));
      detail.classList.remove('fade');
    }, seaIdx === i && detail.innerHTML ? 220 : 0);
  }
  $$('.sea__tabs button').forEach(b => b.addEventListener('click', () => setSeason(+b.dataset.s)));
  wheel.addEventListener('click', e => { const g = e.target.closest('.seg'); if (g) setSeason(+g.dataset.s); });
  setSeason(nowIdx);

  /* ---------- Trust marquee ---------- */
  const trk = $('#trustTrack'), tset = trk.innerHTML;
  trk.innerHTML = tset + tset.replace(/class="trust__set"/g, 'class="trust__set" aria-hidden="true"').repeat(3);

  /* ---------- Explore: postcard deck ---------- */
  const cards = $$('.pc'), exBtns = $$('#exList button'), exSec = $('#explore');
  let exIdx = 0, exT;
  const POS = [
    'translate(-50%,-50%) rotate(-3deg)',
    'translate(-38%,-56%) rotate(5deg) scale(.94)',
    'translate(-27%,-62%) rotate(11deg) scale(.88)'
  ];
  function setDeck(k) {
    const n = cards.length, prev = exIdx; exIdx = (k + n) % n;
    cards.forEach((c, i) => {
      const off = (i - exIdx + n) % n;
      c.style.zIndex = String(n - off);
      if (off < 3) { c.style.transform = POS[off]; c.style.opacity = '1'; c.style.filter = off ? 'brightness(.96)' : 'none'; }
      else if (i === prev && prev !== exIdx) { c.style.transform = 'translate(-150%,-40%) rotate(-18deg)'; c.style.opacity = '0'; }
      else { c.style.transform = 'translate(-27%,-62%) rotate(11deg) scale(.82)'; c.style.opacity = '0'; }
    });
    exBtns.forEach((b, i) => { b.classList.remove('active'); if (i === exIdx) { void b.offsetWidth; b.classList.add('active'); } });
    clearTimeout(exT); exT = setTimeout(() => setDeck(exIdx + 1), 5000);
  }
  exBtns.forEach(b => b.addEventListener('click', () => setDeck(+b.dataset.k)));
  cards.forEach(c => c.addEventListener('click', () => setDeck(exIdx + 1)));
  $$('.deck__btn').forEach(b => b.addEventListener('click', () => setDeck(exIdx + +b.dataset.dir)));
  const deck = $('#deck');
  deck.addEventListener('mouseenter', () => { clearTimeout(exT); exSec.classList.add('paused'); });
  deck.addEventListener('mouseleave', () => { exSec.classList.remove('paused'); setDeck(exIdx); });
  setDeck(0);

  /* Quick planner (booking section) */
  const qp = $('#quickPlanner');
  const tmr = new Date(); tmr.setDate(tmr.getDate() + 1);
  qp.date.min = tmr.toISOString().slice(0, 10);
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

  /* ---------- Reviews (featured slider) ---------- */
  const REVIEWS = [
    { n: 'Perry Smith', i: 'PS', tag: 'Heli fly fishing', t: 'He knew where the big browns and rainbows were and the helo trips were perfect. We fished hard and caught a lot of fish. It was <mark>world-class fly fishing with a world-class guide.</mark>' },
    { n: 'Jeff Thorp', i: 'JT', tag: 'Fly fishing', t: 'Julian had <mark>the eyes of an eagle</mark> and the demeanor of one of your good friends. Even when I blew a shot at a 10lb fish he would never make you feel bad.' },
    { n: 'Jacen William Neale', i: 'JN', tag: 'River & lake', t: 'We have fished with several guides around NZ. The best trips we do are always with Julian — his knowledge and help improving our technique is <mark>second to none.</mark>' },
    { n: 'Eric Dudley', i: 'ED', tag: '2-day trip', t: 'I spent 2 days fishing the Rotorua area with Julian and could not have had a better experience. He was extremely knowledgeable and <mark>put me on some huge fish.</mark>' },
    { n: 'Sarah Nairn', i: 'SN', tag: 'Boat charter', t: 'We caught a fantastic amount of fish — to the point where <mark>other people on the wharf were asking who we fished with</mark> and where.' },
    { n: 'Shanhua Fang', i: 'SF', tag: 'Beginner fly', t: 'Julian is professional, <mark>patient and responsive.</mark> Under his guidance we not only improved our fly fishing skill, but also caught several rainbow trout.' }
  ];
  const slides = $('#rvSlides'), people = $('#rvPeople'), timer = $('#rvTimer');
  const stars = `<div class="stars">${icon('star').repeat(5)}</div>`;
  slides.innerHTML = REVIEWS.map(r => `<article class="rv-slide">${stars}<blockquote>${r.t}</blockquote>
    <footer><span class="av">${r.i}</span><div><strong>${r.n}</strong><small>Google review</small></div><span class="tag">${r.tag}</span></footer></article>`).join('');
  people.innerHTML = REVIEWS.map((r, k) => `<button type="button" aria-label="Review by ${r.n}" data-k="${k}">${r.i}</button>`).join('');
  let rv = 0, rvT;
  function showRv(k) {
    rv = (k + REVIEWS.length) % REVIEWS.length;
    $$('.rv-slide', slides).forEach((s, j) => s.classList.toggle('on', j === rv));
    $$('button', people).forEach((b, j) => b.classList.toggle('active', j === rv));
    $('#rvNum').textContent = String(rv + 1).padStart(2, '0');
    timer.classList.remove('run'); void timer.offsetWidth; timer.classList.add('run');
    clearTimeout(rvT); rvT = setTimeout(() => showRv(rv + 1), 7000);
  }
  $$('.rv-btn').forEach(b => b.addEventListener('click', () => showRv(rv + +b.dataset.dir)));
  people.addEventListener('click', e => { const b = e.target.closest('button'); if (b) showRv(+b.dataset.k); });
  const stage = $('.rv-stage');
  stage.addEventListener('mouseenter', () => { clearTimeout(rvT); timer.style.animationPlayState = 'paused'; });
  stage.addEventListener('mouseleave', () => { timer.style.animationPlayState = ''; showRv(rv); });
  showRv(0);

  /* ---------- Footer wordmark: cast a line ---------- */
  const wm = $('#wordmark');
  let ci = 0;
  wm.innerHTML = [...wm.textContent].map(c => c === ' ' ? '<span class="sp"> </span>' : `<span class="ch" aria-hidden="true" style="--i:${ci++};--r:${ci % 2 ? -5 : 5}">${c}</span>`).join('') + '<span class="wm__line" aria-hidden="true"></span>';
  const chars = $$('.ch', wm), line = $('.wm__line', wm);
  let raf = 0;
  wm.addEventListener('mousemove', e => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const box = wm.getBoundingClientRect(), x = e.clientX - box.left, y = e.clientY - box.top;
      wm.classList.add('on');
      line.style.left = x + 'px'; line.style.height = Math.max(0, y) + 'px';
      const reach = box.width * 0.12;
      chars.forEach(c => {
        const r = c.getBoundingClientRect(), cx = r.left + r.width / 2 - box.left;
        const p = Math.max(0, 1 - Math.abs(cx - x) / reach);
        c.style.setProperty('--p', (p * p * (3 - 2 * p)).toFixed(3));
      });
    });
  });
  wm.addEventListener('mouseleave', () => { cancelAnimationFrame(raf); wm.classList.remove('on'); chars.forEach(c => c.style.setProperty('--p', 0)); });

  /* ---------- Enquiry form ---------- */
  $('#enquiryForm').addEventListener('submit', e => {
    e.preventDefault(); const f = e.target;
    const body = `Kia ora Julian,\n\nName: ${f.name.value}\nEmail: ${f.email.value}\nExperience: ${f.trip.value}\nDates: ${f.dates.value || 'flexible'}\n\n${f.message.value}`;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Fishing enquiry — ' + f.name.value)}&body=${encodeURIComponent(body)}`;
  });

  /* ---------- Header / announce / mobile ---------- */
  const dsw = $('.dswitch'), header = $('.header'), mbar = $('.mbar'), hero = $('.hero');
  let lastY = window.scrollY;
  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle('solid', y > 30);
    if (y > 500 && y > lastY + 6 && !mnav.classList.contains('open')) header.classList.add('hide');
    else if (y < lastY - 6 || y < 500) header.classList.remove('hide');
    if (Math.abs(y - lastY) > 6) lastY = y;
    mbar.classList.toggle('on', y > hero.offsetHeight * .6);
    dsw.classList.toggle('away', y > hero.offsetHeight * .6 && y < document.documentElement.scrollHeight - innerHeight * 1.6);
  }
  const mnav = $('.mnav');
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  // sliding nav pill
  const nav = $('.nav'), pill = $('.nav__pill');
  const movePill = a => { if (!a) { pill.style.opacity = '0'; return; } pill.style.left = a.offsetLeft + 'px'; pill.style.width = a.offsetWidth + 'px'; pill.style.opacity = '1'; };
  $$('a', nav).forEach(a => a.addEventListener('mouseenter', () => movePill(a)));
  nav.addEventListener('mouseleave', () => movePill(null));
  // announcement rotator + live season
  $('#annSeason').textContent = m <= 5 || m === 11 ? 'Spring creeks open' : m <= 8 ? 'Lake season · prime' : 'Backcountry open';
  const ann = $$('#annRot span'); let ai = 0;
  setInterval(() => {
    const cur = ann[ai]; cur.classList.remove('on'); cur.classList.add('out');
    setTimeout(() => cur.classList.remove('out'), 700);
    ai = (ai + 1) % ann.length; ann[ai].classList.add('on');
  }, 3800);
  const burger = $('.burger');

  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', open); mnav.classList.toggle('open', open);
    mnav.setAttribute('aria-hidden', !open); document.body.style.overflow = open ? 'hidden' : '';
  });
  $$('a', mnav).forEach(a => a.addEventListener('click', () => burger.click()));

  /* ---------- Catch wall loop ---------- */
  $$('.catchwall__row').forEach(r => { const n = r.children.length; r.innerHTML += r.innerHTML; $$('img', r).slice(n).forEach(i => { i.alt = ''; i.setAttribute('aria-hidden', 'true'); }); });

  /* ---------- Reveal ---------- */
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 90 + 'ms'; io.observe(el); });

  /* ---------- Toast ---------- */
  let tt;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2400); }

  render();
})();
