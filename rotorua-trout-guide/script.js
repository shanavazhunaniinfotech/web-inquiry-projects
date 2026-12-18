/* Rotorua Trout Guide — homepage concept interactions */
(function () {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const EMAIL = 'julian@rotoruatroutguide.co.nz';
  const WA = '64273397468';
  const VIDEO = 'PgNeKhscEpI';

  /* ---------- Catalogue (real rates, NZD) ---------- */
  const TRIPS = {
    'fly-half':  { name: 'Guided Fly Fishing', variant: 'Half day · 4 hours', price: 800,  img: 'images/exp-fly.jpg',  max: 2, kind: 'fly' },
    'fly-full':  { name: 'Guided Fly Fishing', variant: 'Full day · 8 hours + lunch', price: 1400, img: 'images/exp-fly.jpg', max: 2, kind: 'fly' },
    'boat-3':    { name: 'Lake Boat Charter', variant: '3 hours', price: 650,  img: 'images/exp-boat.jpg', max: 3, kind: 'boat' },
    'boat-5':    { name: 'Lake Boat Charter', variant: '5 hours', price: 850,  img: 'images/exp-boat.jpg', max: 3, kind: 'boat' },
    'boat-full': { name: 'Lake Boat Charter', variant: 'Full day · 8 hours + lunch', price: 1300, img: 'images/exp-boat.jpg', max: 3, kind: 'boat' },
    'salt-full': { name: 'Saltwater Fly Fishing', variant: 'Full day · Tauranga flats', price: 1500, img: 'images/exp-salt.jpg', max: 2, kind: 'salt' },
    'heli':      { name: 'Heli Fly Fishing / Multi-day', variant: 'Custom itinerary', price: null, img: 'images/exp-heli.jpg', max: 4, kind: 'heli' }
  };
  const money = n => '$' + n.toLocaleString('en-NZ');

  /* ---------- State ---------- */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('rtg-trip') || '[]').filter(i => TRIPS[i.id]); } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem('rtg-trip', JSON.stringify(cart)); } catch (e) {} };

  function add(id, opts = {}) {
    const t = TRIPS[id]; if (!t) return;
    cart.push({ uid: Date.now() + Math.random(), id, date: opts.date || '', anglers: Math.min(opts.anglers || Math.min(2, t.max), t.max) });
    save(); render(); bump();
    toast(`${t.name}${t.price ? ' · ' + t.variant.split(' ·')[0] : ''} added to your trip`);
  }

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
    if (!cart.length) list.splice(0, list.length,
      { id: 'fly-full', tag: 'Most booked', title: 'Full-day fly fishing', note: '8 hrs + lunch · $1,400' },
      { id: 'boat-5', tag: 'Family friendly', title: 'Lake boat charter · 5 hrs', note: 'Up to 3 guests · $850' },
      { id: 'salt-full', tag: 'Oct – May', title: 'Saltwater kingfish day', note: 'Tauranga flats · $1,500' });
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

    // Planner meter: experience → dates → multi-day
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

  /* ---------- Add buttons ---------- */
  $$('.add-trip').forEach(b => b.addEventListener('click', () => {
    const card = b.closest('.trip');
    const sel = $('input[type=radio]:checked', card);
    add(sel.value); setTimeout(openDrawer, 250);
  }));
  $$('.add-direct').forEach(b => b.addEventListener('click', () => { add(b.dataset.id); setTimeout(openDrawer, 250); }));
  $$('.add-custom').forEach(b => b.addEventListener('click', () => { add('heli'); setTimeout(openDrawer, 250); }));

  /* Quick planner */
  const qp = $('#quickPlanner');
  const today = new Date(); today.setDate(today.getDate() + 1);
  qp.date.min = today.toISOString().slice(0, 10);
  qp.addEventListener('submit', e => {
    e.preventDefault();
    add(qp.trip.value, { date: qp.date.value, anglers: +qp.anglers.value });
    setTimeout(openDrawer, 250);
  });
  qp.trip.addEventListener('change', () => {
    const max = TRIPS[qp.trip.value].max;
    $$('option', qp.anglers).forEach(o => o.disabled = +o.value > max);
    if (+qp.anglers.value > max) qp.anglers.value = String(max);
  });
  qp.trip.dispatchEvent(new Event('change'));

  /* ---------- Seasons ---------- */
  const SEASONS = [
    { t: 'Spring · Oct – Dec', img: 'images/process-1.jpg', trip: 'fly-full', best: 'Full-day backcountry fly fishing',
      text: 'The backcountry rivers open on 1 October with excellent nymph and dry-fly fishing through mayfly and caddis hatches. The lakes fire up as trout chase smelt, and from December the spring creeks open as cicadas start to emerge.',
      chips: ['Backcountry rivers open', 'Smelt fishing on the lakes', 'Spring creeks from 1 Dec', 'Cicada season begins'] },
    { t: 'Summer · Jan – Mar', img: 'images/fishery-backcountry.jpg', trip: 'fly-full', best: 'Spring creek sight fishing — full day',
      text: 'Peak dry-fly fishing across the backcountry, outstanding sight fishing for trophy browns in the spring creeks, and rainbows stacking up at the Lake Rotorua stream mouths. Jigging peaks on the lakes as the thermocline forms.',
      chips: ['Terrestrial dry flies', 'Trophy brown trout', 'Lake jigging peak', 'Stream-mouth rainbows'] },
    { t: 'Autumn · Apr – Jun', img: 'images/catch-02.jpg', trip: 'fly-half', best: 'Half-day spring creek session',
      text: 'The spring creeks hit their seasonal best as winter runs push more trout in. Lacewing hatches carry backcountry dry-fly fishing into April, and rainbows gather along the lake edges.',
      chips: ['Spring creeks at their best', 'Lacewing hatches', 'Boat fly fishing', 'Fewer crowds'] },
    { t: 'Winter · Jul – Sep', img: 'images/fishery-lakes.jpg', trip: 'boat-5', best: '5-hour lake boat charter',
      text: 'Winter centres on the lakes, with big numbers of rainbows at the edges and stream mouths on their spawning runs. From September, sight fishing for lake-edge browns begins — boat fly fishing is unbeatable.',
      chips: ['Spawning-run rainbows', 'Harling & boat fly', 'Lake-edge browns from Sep'] }
  ];
  const m = new Date().getMonth(); // 0 = Jan
  const nowIdx = m >= 9 ? 0 : m <= 2 ? 1 : m <= 5 ? 2 : 3;
  let sIdx = nowIdx;
  const tabs = $$('.tabs button');
  tabs[nowIdx].classList.add('now');
  function showSeason(i) {
    sIdx = i; const s = SEASONS[i];
    tabs.forEach((b, k) => { b.classList.toggle('active', k === i); b.setAttribute('aria-selected', k === i); });
    const img = $('#seasonImg'); img.classList.add('swap');
    setTimeout(() => { img.src = s.img; img.alt = s.t; img.onload = () => img.classList.remove('swap'); }, 220);
    $('#seasonTitle').textContent = s.t;
    $('#seasonText').textContent = s.text;
    $('#seasonChips').innerHTML = s.chips.map(c => `<span>${c}</span>`).join('');
    $('#seasonTrip').textContent = s.best + ' · ' + money(TRIPS[s.trip].price);
    $('.season').classList.toggle('is-now', i === nowIdx);
  }
  tabs.forEach((b, i) => b.addEventListener('click', () => showSeason(i)));
  $('.add-season').addEventListener('click', () => { add(SEASONS[sIdx].trip); setTimeout(openDrawer, 250); });
  showSeason(nowIdx);

  /* ---------- Reel ---------- */
  const embed = (autoplay) => `<iframe src="https://www.youtube-nocookie.com/embed/${VIDEO}?autoplay=${autoplay}&rel=0&playsinline=1&modestbranding=1" title="Rotorua Trout Guide reel" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  $$('.reel-load').forEach(b => b.addEventListener('click', () => { $('#reelScreen').innerHTML = embed(1); }));
  const modal = $('#reelModal');
  function closeModal() { modal.classList.remove('on'); $('#modalVideo').innerHTML = ''; }
  $$('.reel-open').forEach(b => b.addEventListener('click', () => { $('#modalVideo').innerHTML = embed(1); modal.classList.add('on'); }));
  $('.modal__x').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  /* ---------- Reviews ---------- */
  const track = $('#rvTrack'), bar = $('#rvBar');
  function rvUpdate() {
    const max = track.scrollWidth - track.clientWidth;
    const vis = track.clientWidth / track.scrollWidth;
    bar.style.width = (vis * 100) + '%';
    bar.style.transform = `translateX(${max ? (track.scrollLeft / max) * ((1 - vis) / vis) * 100 : 0}%)`;
  }
  $$('.rv-btn').forEach(b => b.addEventListener('click', () => {
    const card = $('.rv', track); const step = card.offsetWidth + 22;
    track.scrollBy({ left: step * +b.dataset.dir, behavior: 'smooth' });
  }));
  track.addEventListener('scroll', rvUpdate, { passive: true });
  window.addEventListener('resize', rvUpdate); rvUpdate();

  /* ---------- Enquiry form ---------- */
  $('#enquiryForm').addEventListener('submit', e => {
    e.preventDefault(); const f = e.target;
    const body = `Kia ora Julian,\n\nName: ${f.name.value}\nEmail: ${f.email.value}\nExperience: ${f.trip.value}\nDates: ${f.dates.value || 'flexible'}\n\n${f.message.value}`;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Fishing enquiry — ' + f.name.value)}&body=${encodeURIComponent(body)}`;
  });

  /* ---------- Header / mobile ---------- */
  const header = $('.header'), mbar = $('.mbar'), hero = $('.hero');
  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle('solid', y > 40);
    mbar.classList.toggle('on', y > hero.offsetHeight * .6);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const burger = $('.burger'), mnav = $('.mnav');
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', open); mnav.classList.toggle('open', open);
    mnav.setAttribute('aria-hidden', !open); document.body.style.overflow = open ? 'hidden' : '';
  });
  $$('a', mnav).forEach(a => a.addEventListener('click', () => { burger.click(); }));

  /* ---------- Reveal ---------- */
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 90 + 'ms'; io.observe(el); });

  /* ---------- Catch wall loop ---------- */
  $$('.catchwall__row').forEach(r => { r.innerHTML += r.innerHTML; $$('img', r).slice(r.children.length / 2).forEach(i => i.setAttribute('aria-hidden', 'true')); });

  /* ---------- Toast ---------- */
  let tt;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2400); }

  render();
})();
