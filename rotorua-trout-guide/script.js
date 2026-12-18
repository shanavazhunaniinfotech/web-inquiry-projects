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

  /* ---------- Choose your adventure ---------- */
  const ADV = [
    { kicker: 'Guided fly fishing', badge: 'Most popular', desc: 'Sight-fish trophy browns in crystal spring creeks and wild rainbows on backcountry rivers.',
      opts: ['fly-half', 'fly-full'], def: 'fly-full',
      facts: [['users', 'Max 2 anglers'], ['car', 'Accommodation pickup'], ['boot', 'Simms waders included']] },
    { kicker: 'Lake boat charters', badge: 'Great for families', desc: 'Jigging, harling and fly fishing from a purpose-built, Maritime NZ surveyed boat.',
      opts: ['boat-3', 'boat-5', 'boat-full'], def: 'boat-5',
      facts: [['users', 'Up to 3 guests · kids welcome'], ['anchor', 'Surveyed Quintrex'], ['rod', 'All gear provided']] },
    { kicker: 'Saltwater fly fishing', badge: 'Oct – May', desc: 'Sight-cast to kingfish cruising behind stingrays on the shallow Tauranga flats.',
      opts: ['salt-full'], def: 'salt-full',
      facts: [['users', 'Max 2 anglers'], ['check', 'No licence needed'], ['pin', 'Cruise ship pickup']] }
  ];
  let advIdx = 0;
  const advItems = $$('.adv__item'), advImgs = $$('.adv__imgs img'), advCard = $('.adv__card');
  function setAdv(i, instant) {
    advIdx = i; const a = ADV[i];
    advItems.forEach((b, k) => { b.classList.toggle('active', k === i); b.setAttribute('aria-selected', k === i); });
    advImgs.forEach((im, k) => im.classList.toggle('active', k === i));
    const paint = () => {
      $('#advKicker').textContent = a.kicker;
      $('#advBadge').textContent = a.badge;
      $('#advDesc').textContent = a.desc;
      $('#advOpts').innerHTML = a.opts.map(id => `<label><input type="radio" name="advOpt" value="${id}" ${id === a.def ? 'checked' : ''}><span>${TRIPS[id].short}<em>${money(TRIPS[id].price)}</em></span></label>`).join('');
      $('#advFacts').innerHTML = a.facts.map(([ic, t]) => `<li>${icon(ic)}${t}</li>`).join('');
      advCard.classList.remove('fade');
    };
    if (instant) return paint();
    advCard.classList.add('fade'); setTimeout(paint, 220);
  }
  advItems.forEach((b, i) => { b.addEventListener('click', () => setAdv(i)); b.addEventListener('mouseenter', () => { if (matchMedia('(hover:hover)').matches && advIdx !== i) setAdv(i); }); });
  $('.add-adv').addEventListener('click', () => { const sel = $('#advOpts input:checked'); if (sel) addOpen(sel.value); });
  $$('.hero__index a').forEach(a => a.addEventListener('click', () => setAdv(+a.dataset.go, true)));
  setAdv(0, true);

  /* ---------- Waters accordion ---------- */
  const waters = $$('.water');
  const setWater = w => waters.forEach(x => x.classList.toggle('active', x === w));
  waters.forEach(w => {
    w.addEventListener('click', () => setWater(w));
    w.addEventListener('mouseenter', () => { if (matchMedia('(hover:hover) and (min-width:861px)').matches) setWater(w); });
    w.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setWater(w); } });
  });

  /* ---------- Seasons ---------- */
  const now = new Date();
  const m = now.getMonth();
  const nowIdx = m >= 9 ? 0 : m <= 2 ? 1 : m <= 5 ? 2 : 3;
  $$('.scard').forEach(c => c.classList.toggle('is-now', +c.dataset.s === nowIdx));
  $$('.scard__add').forEach(b => b.addEventListener('click', () => addOpen(b.dataset.id)));
  const daysIn = new Date(now.getFullYear(), m + 1, 0).getDate();
  const frac = (m + (now.getDate() - 1) / daysIn) / 12;
  $("#calToday").style.setProperty("--f", frac.toFixed(4));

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

  /* ---------- Footer wordmark: letter-by-letter hover ---------- */
  const wm = $('#wordmark');
  wm.innerHTML = [...wm.textContent].map(c => c === ' ' ? '<span class="sp"> </span>' : `<span class="ch" aria-hidden="true">${c}</span>`).join('');
  const chars = $$('.ch', wm);
  chars.forEach((c, i) => c.addEventListener('mouseenter', () => {
    chars.forEach((o, j) => { const d = Math.abs(i - j); o.classList.toggle('hot', d === 0); o.classList.toggle('near', d === 1); });
  }));
  wm.addEventListener('mouseleave', () => chars.forEach(o => o.classList.remove('hot', 'near')));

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
