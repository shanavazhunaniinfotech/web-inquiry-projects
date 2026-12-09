/* Precision Foot & Ankle Specialists — homepage concept */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Open / closed (Central time, Mon–Fri 8:30–16:00) ---------- */
  function updateStatus() {
    const el = $('#openStatus'); if (!el) return;
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    const get = t => (parts.find(p => p.type === t) || {}).value;
    const day = get('weekday'); const h = parseInt(get('hour'), 10) % 24; const m = parseInt(get('minute'), 10);
    const mins = h * 60 + m; const weekday = !['Sat', 'Sun'].includes(day);
    const open = weekday && mins >= 510 && mins < 960;
    el.classList.toggle('is-open', open); el.classList.toggle('is-closed', !open);
    let txt;
    if (open) txt = 'Open now · until 4 PM';
    else if (weekday && mins < 510) txt = 'Opens today at 8:30 AM';
    else if (day === 'Fri' || day === 'Sat' || day === 'Sun') txt = 'Closed · opens Mon 8:30 AM';
    else txt = 'Closed · opens 8:30 AM';
    $('.status__txt', el).textContent = txt;
  }
  updateStatus(); setInterval(updateStatus, 60000);
  const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Header ---------- */
  const header = $('#header');
  const mbar = $('#mbar');
  const hero = $('.hero');
  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle('is-stuck', y > 40);
    if (mbar && hero) mbar.classList.toggle('is-on', y > hero.offsetHeight * 0.6);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Mobile nav ---------- */
  const mnav = $('#mnav'), burger = $('#burger');
  function setMnav(open) {
    mnav.classList.toggle('is-open', open);
    mnav.setAttribute('aria-hidden', String(!open));
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', () => setMnav(true));
  $$('[data-close-mnav]').forEach(b => b.addEventListener('click', () => setMnav(false)));
  mnav.addEventListener('click', e => { if (e.target === mnav) setMnav(false); });

  /* ---------- Pain map ---------- */
  const ZONES = {
    toenail: { name: 'Toes & toenails', conds: 'Ingrown toenail, toenail fungus, plantar warts, hammer toes', reason: 'Ingrown or fungal toenail', tab: 'skin' },
    bunion: { name: 'Big toe joint', conds: 'Bunions, big-toe arthritis, gout flare-ups', reason: 'Bunion or toe deformity', tab: 'bunion' },
    ball: { name: 'Ball of the foot', conds: 'Neuroma, stress fracture, hammer toes, ball-of-foot pain', reason: 'Ball of foot pain', tab: 'sports' },
    arch: { name: 'Arch', conds: 'Flatfoot, plantar fasciitis, tendon strain, high arches', reason: 'Heel or arch pain', tab: 'heel' },
    heel: { name: 'Heel', conds: 'Plantar fasciitis, Achilles problems, stress fracture', reason: 'Heel or arch pain', tab: 'heel' },
    ankle: { name: 'Ankle', conds: 'Sprains, chronic instability, ligament & tendon tears, arthritis', reason: 'Ankle pain or sprain', tab: 'sports' },
    injury: { name: 'New injury', conds: 'Possible fracture, sprain or Achilles rupture. Same-day appointments available', reason: 'New injury / possible fracture', tab: 'trauma', urgent: true },
    diabetic: { name: 'Diabetic foot', conds: 'Wounds, numbness, nail & skin care, preventive checks', reason: 'Diabetic foot care', tab: 'diabetic' }
  };
  const painResult = $('#painResult');
  $$('[data-zone]').forEach(btn => btn.addEventListener('click', () => {
    const z = ZONES[btn.dataset.zone];
    $$('.spot, .chip').forEach(b => b.classList.toggle('is-on', b.dataset.zone === btn.dataset.zone));
    painResult.innerHTML = `
      <div class="pm-res">
        <p class="pm-res__k">${z.name}: commonly</p>
        <p class="pm-res__t">${z.conds}</p>
        ${z.urgent
          ? `<a class="btn btn--primary btn--sm" href="tel:9135963940"><i class="ph ph-phone"></i> Call for a same-day visit</a>`
          : `<button class="btn btn--primary btn--sm" data-book="${z.reason}">Book a visit for this <i class="ph ph-arrow-right"></i></button>`}
      </div>`;
    if (!reduce && window.gsap) gsap.from(painResult.firstElementChild, { y: 10, opacity: 0, duration: .45, ease: 'power3.out' });
  }));

  /* ---------- Insurance check ---------- */
  const insBtn = $('#insCheckBtn'), insForm = $('#insCheck'), insSel = $('#insSel'), insRes = $('#insRes');
  insBtn.addEventListener('click', () => { insForm.hidden = !insForm.hidden; if (!insForm.hidden) insSel.focus(); });
  insForm.addEventListener('submit', e => e.preventDefault());
  const LISTED = ['Aetna', 'Blue Cross Blue Shield', 'United Healthcare', 'Health Net Federal Services', 'MultiPlan', 'GEHA'];
  insSel.addEventListener('change', () => {
    const v = insSel.value; if (!v) { insRes.textContent = ''; return; }
    if (LISTED.includes(v)) insRes.innerHTML = `<strong>Good news:</strong> ${v} is one of the plans we accept. <a href="#" data-book>Book your visit</a>`;
    else if (v.startsWith('No insurance')) insRes.innerHTML = `<strong>Self-pay is welcome.</strong> Ask our team about self-pay pricing. <a href="#" data-book>Request a visit</a>`;
    else insRes.innerHTML = `We accept many more plans than we can list. <a href="tel:9135963940">Call 913-596-3940</a> and we’ll check ${v === 'Other plan' ? 'yours' : v} in a minute.`;
    const d = $('#drawerIns'); if (d) d.value = [...d.options].some(o => o.text === v) ? v : (v.startsWith('No') ? 'Self-pay' : 'Other plan');
  });

  /* ---------- Conditions explorer ---------- */
  const COND = {
    heel: { img: 'img/hero-6.webp', title: 'Heel & arch pain', text: 'That sharp first step in the morning is not something you have to live with. Most heel pain gets better without surgery when it is diagnosed properly.', signs: ['Pain with first steps', 'Aching after standing', 'Tight calves', 'Flat or high arches'], reason: 'Heel or arch pain',
      items: [['ph-footprints', 'Plantar fasciitis', 'The most common cause of heel pain, treated with orthotics, injections and regenerative options.'], ['ph-sneaker', 'Adult & pediatric flatfoot', 'Collapsed arches that cause pain, fatigue or knee and back problems.'], ['ph-mountains', 'Cavus (high arch) foot', 'High arches that lead to ankle sprains and ball-of-foot pain.'], ['ph-scan', '3D-scanned orthotics', 'Custom support made from a digital scan of your feet.']] },
    bunion: { img: 'img/approach.png', title: 'Bunions & foot deformity', text: 'Bunions and hammer toes only get worse with time. Today’s options, including Lapiplasty® 3D correction, fix the cause, not just the bump.', signs: ['Bump at the big toe', 'Shoes don’t fit', 'Curled toes', 'Pain when walking'], reason: 'Bunion or toe deformity',
      items: [['ph-bone', 'Bunions', 'From padding and shoe advice to Lapiplasty® and minimally invasive correction.'], ['ph-hand-pointing', 'Hammer toes', 'Bent toes that rub and hurt in shoes.'], ['ph-baby', 'Pediatric deformity & clubfoot', 'Flatfoot, cavus foot and clubfoot casting for children.'], ['ph-ruler', 'Adult reconstruction', 'Complex deformity correction by a surgically trained specialist.']] },
    sports: { img: 'img/hero-4.webp', title: 'Sports injuries', text: 'Whether you’re a weekend runner or a competitive athlete, we get you back to training safely, and help keep it from happening again.', signs: ['Ankle keeps rolling', 'Pain during activity', 'Swelling', 'Numb or burning toes'], reason: 'Ankle pain or sprain',
      items: [['ph-sneaker-move', 'Ankle sprains & instability', 'Acute sprains and ankles that keep giving way, including arthroscopy.'], ['ph-link-break', 'Ligament & tendon tears', 'Accurate diagnosis with in-office ultrasound.'], ['ph-lightning', 'Stress fractures', 'Overuse bone injuries common in runners.'], ['ph-circles-three', 'Neuroma & ganglion cyst', 'Nerve pain between the toes and soft-tissue lumps.']] },
    trauma: { img: 'img/philosophy.png', title: 'Fractures & trauma', text: 'Injured today? We offer same-day appointments for traumatic injuries to the foot, ankle and lower leg, so you don’t have to wait days in a boot.', signs: ['Can’t put weight on it', 'Heard a pop', 'Bruising & swelling', 'Sudden heel-cord pain'], reason: 'New injury / possible fracture', urgent: true,
      items: [['ph-first-aid', 'Foot & ankle fractures', 'Casting, bracing or surgical fixation when needed.'], ['ph-warning-diamond', 'Pilon fractures', 'Complex fractures of the lower leg near the ankle.'], ['ph-pulse', 'Achilles rupture', 'Fast diagnosis and repair to protect your long-term strength.'], ['ph-clock-countdown', 'Same-day visits', 'Call before noon for the best chance of being seen today.']] },
    arthritis: { img: 'img/hero-5.webp', title: 'Arthritis & gout', text: 'Stiff, painful joints don’t have to mean giving up walks and activities. Guided injections, regenerative medicine and cartilage restoration can help.', signs: ['Morning stiffness', 'Swollen joints', 'Sudden red hot toe', 'Grinding feeling'], reason: 'Arthritis or joint pain',
      items: [['ph-hand-heart', 'Degenerative arthritis', 'Wear-and-tear arthritis of the ankle, midfoot and big toe.'], ['ph-fire', 'Gouty arthritis', 'Fast relief for painful flare-ups and prevention of new ones.'], ['ph-crosshair', 'Ultrasound-guided injections', 'We see exactly where the medicine goes.'], ['ph-plant', 'Cartilage restoration', 'Options that help repair damaged joint surfaces.']] },
    skin: { img: 'img/care-team.webp', title: 'Skin & nail conditions', text: 'Small problems can be surprisingly painful. Most nail and skin conditions are treated quickly in the office, often in a single visit.', signs: ['Red, sore nail edge', 'Thick or yellow nails', 'Itching or peeling', 'Painful spot on the sole'], reason: 'Ingrown or fungal toenail',
      items: [['ph-sparkle', 'Ingrown toenails', 'Quick in-office treatment that stops it from coming back.'], ['ph-drop-half', 'Toenail fungus', 'Treatments that clear thick, discolored nails.'], ['ph-virus', 'Plantar warts', 'Effective removal of painful warts on the sole.'], ['ph-wind', 'Athlete’s foot', 'Relief from itching, peeling and cracking skin.']] },
    diabetic: { img: 'img/hero-3.webp', title: 'Diabetic foot care', text: 'With diabetes, small foot problems can turn serious fast. Regular checks and early treatment protect your feet and your independence.', signs: ['Numbness or tingling', 'Slow-healing sores', 'Color changes', 'Thick nails or calluses'], reason: 'Diabetic foot care',
      items: [['ph-heartbeat', 'Diabetic foot exams', 'Circulation, nerve and skin checks to catch problems early.'], ['ph-bandaids', 'Wound care', 'Treatment for sores and ulcers before they get worse.'], ['ph-scissors', 'Nail & callus care', 'Safe trimming and care that you shouldn’t do at home.'], ['ph-sneaker', 'Footwear & orthotics', 'Protective shoes and custom inserts.']] }
  };
  const panel = $('#condPanel'), tabs = $$('.tab'), ink = $('.tabs__ink');
  function moveInk(t) { if (!t || !ink) return; ink.style.width = t.offsetWidth + 'px'; ink.style.transform = `translateX(${t.offsetLeft}px)`; }
  function renderCond(key, animate) {
    const c = COND[key]; if (!c) return;
    tabs.forEach(t => { const on = t.dataset.tab === key; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', String(on)); if (on) { moveInk(t); t.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: animate ? 'smooth' : 'auto' }); } });
    panel.classList.remove('is-swap');
    panel.innerHTML = `
      <div class="cond__main">
        <img src="${c.img}" alt="" loading="lazy">
        <h3>${c.title}</h3>
        <p>${c.text}</p>
        <div class="cond__signs">${c.signs.map(s => `<span>${s}</span>`).join('')}</div>
        ${c.urgent ? `<a class="btn btn--primary" href="tel:9135963940"><i class="ph ph-phone"></i> Call for a same-day visit</a>` : `<button class="btn btn--primary" data-book="${c.reason}"><i class="ph ph-calendar-check"></i> Book for ${c.title.toLowerCase()}</button>`}
      </div>
      <div class="cond__list">
        ${c.items.map(([ic, h, p]) => `<button class="citem" data-book="${h}"><span class="citem__ic"><i class="ph ${ic}"></i></span><span><h4>${h}</h4><p>${p}</p></span><span class="citem__go"><i class="ph ph-arrow-up-right"></i></span></button>`).join('')}
        <p class="cond__more">Don’t see your condition? <a href="tel:9135963940">Call us</a>. If it involves the foot or ankle, we treat it.</p>
      </div>`;
    if (animate) { void panel.offsetWidth; panel.classList.add('is-swap'); }
  }
  tabs.forEach(t => t.addEventListener('click', () => renderCond(t.dataset.tab, true)));
  $('.tabs').addEventListener('keydown', e => {
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    const i = tabs.findIndex(t => t.classList.contains('is-active'));
    const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    n.focus(); renderCond(n.dataset.tab, true);
  });
  renderCond('heel', false);
  window.addEventListener('resize', () => moveInk($('.tab.is-active')));
  window.addEventListener('load', () => moveInk($('.tab.is-active')));
  if (document.fonts) document.fonts.ready.then(() => moveInk($('.tab.is-active')));
  $$('[data-cat]').forEach(a => a.addEventListener('click', () => renderCond(a.dataset.cat, true)));

  /* ---------- Treatments rail ---------- */
  const rail = $('#treatRail'), prog = $('#treatProg');
  function railProg() { const max = rail.scrollWidth - rail.clientWidth; const p = max > 0 ? rail.scrollLeft / max : 1; prog.style.width = (25 + p * 75) + '%'; }
  rail.addEventListener('scroll', railProg, { passive: true }); railProg();
  $$('[data-rail]').forEach(b => b.addEventListener('click', () => { const card = $('.tcard', rail); rail.scrollBy({ left: (card.offsetWidth + 20) * +b.dataset.rail, behavior: 'smooth' }); }));
  let drag = null;
  rail.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; drag = { x: e.clientX, s: rail.scrollLeft, moved: false }; });
  window.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x; if (Math.abs(dx) > 4) { drag.moved = true; rail.classList.add('is-drag'); } rail.scrollLeft = drag.s - dx; });
  window.addEventListener('pointerup', () => { if (!drag) return; const moved = drag.moved; drag = null; rail.classList.remove('is-drag'); if (moved) { const c = $('.tcard', rail).offsetWidth + 20; rail.scrollTo({ left: Math.round(rail.scrollLeft / c) * c, behavior: 'smooth' }); rail.addEventListener('click', ev => ev.stopPropagation(), { capture: true, once: true }); } });

  /* ---------- Reviews (real testimonials from precisionfootks.com) ---------- */
  const REVIEWS = [
    ['Lizeth M.', 'May 2021', 'They took really good care of me! He helped me get my life going again because I had troubles with both feet and I can walk, run, and even wear shoes again! Thank you so much!!'],
    ['Nancy C.', 'Mar 2021', 'I visited Dr. Yang with a broken metatarsal. He was very open and honest about my options. I chose surgery which was good because he saw further breaks after x-rays. He has been very helpful in educating me about proper care for recovery.'],
    ['Janine F.', 'Apr 2021', 'Dr. Yang is efficient and listens to you, providing specific answers to your concerns.'],
    ['Joshua M.', 'Apr 2021', 'Dr Yang is delightful. Very knowledgeable and willing to share it. He always uses an ultrasound to check the area out, especially when doing injections. Everyone is very nice. If you have any foot issues please see Dr Yang. Excellent.'],
    ['Robert P.', 'Dec 2020', 'Great care and personal attention. I would (if I had to) go back any time. Lucky for me, they fixed me up and it isn’t a requirement anymore.'],
    ['Francis Y.', 'May 2021', 'Super friendly staff, Doctor is fantastic.'],
    ['John M.', 'May 2021', 'Very competent. Friendly.']
  ];
  const stage = $('#revStage');
  stage.innerHTML = REVIEWS.map(([n, d, t]) => `
    <article class="rcard" data-pos="hide">
      <div class="rcard__q">“</div>
      <p class="rcard__t">${t}</p>
      <div class="rcard__who"><span class="rcard__av">${n[0]}</span><span><strong>${n}</strong><span>Verified patient · ${d}</span></span><span class="stars">★★★★★</span></div>
    </article>`).join('');
  const rcards = $$('.rcard', stage); let ri = 0, rTimer;
  $('#revAll').textContent = REVIEWS.length;
  function showRev(i, dir) {
    const prev = ri; ri = (i + REVIEWS.length) % REVIEWS.length;
    rcards.forEach((c, k) => {
      const rel = (k - ri + REVIEWS.length) % REVIEWS.length;
      c.dataset.pos = rel < 3 ? String(rel) : 'hide';
      c.setAttribute('aria-hidden', rel === 0 ? 'false' : 'true');
    });
    if (dir === 1 && prev !== ri) rcards[prev].dataset.pos = 'out';
    $('#revNow').textContent = ri + 1;
  }
  showRev(0);
  $$('[data-rev]').forEach(b => b.addEventListener('click', () => { showRev(ri + +b.dataset.rev, +b.dataset.rev); restartRev(); }));
  function restartRev() { clearInterval(rTimer); if (!reduce) rTimer = setInterval(() => showRev(ri + 1, 1), 6500); }
  restartRev();
  stage.addEventListener('mouseenter', () => clearInterval(rTimer));
  stage.addEventListener('mouseleave', restartRev);
  let tx = null;
  stage.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', e => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) { showRev(ri + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); restartRev(); } tx = null; });

  /* ---------- Locations ---------- */
  const LOCS = [
    { k: 'Kansas City office', v: '8919 Parallel Pkwy, Suite 555', q: '8919 Parallel Pkwy Suite 555 Kansas City KS 66112', office: 'Kansas City' },
    { k: 'Shawnee office (new)', v: '7255 Renner Rd, Shawnee, KS 66217', q: '7255 Renner Rd Shawnee KS 66217', office: 'Shawnee' },
    { k: 'Leavenworth office', v: '3550 S. 4th St, #115, Leavenworth', q: '3550 S 4th St 115 Leavenworth KS 66048', office: 'Leavenworth' }
  ];
  let curLoc = 0;
  $$('.loc__item').forEach(b => b.addEventListener('click', () => {
    curLoc = +b.dataset.loc; const L = LOCS[curLoc];
    $$('.loc__item').forEach(x => { const on = x === b; x.classList.toggle('is-active', on); x.setAttribute('aria-selected', String(on)); });
    const map = $('#locMap');
    map.src = `https://maps.google.com/maps?q=${encodeURIComponent(L.q)}&z=14&output=embed`;
    map.title = 'Map of the ' + L.k;
    $('#locK').textContent = L.k; $('#locV').textContent = L.v;
    $('#locDir').href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(L.q)}`;
  }));
  $('#locBook').addEventListener('click', () => openDrawer(null, LOCS[curLoc].office));
  $('.topbar__link').addEventListener('click', () => { const b = $('.loc__item[data-loc="1"]'); if (b) b.click(); });

  /* ---------- Booking drawer ---------- */
  const drawer = $('#drawer'), form = $('#bookForm'), nextBtn = $('#nextBtn'), backBtn = $('#backBtn');
  const state = { step: 1, reason: '' };
  let lastFocus = null;

  // next 5 weekdays
  const dayWrap = $('#dayOpts'); const d = new Date(); let added = 0;
  const DN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  while (added < 5) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0 || d.getDay() === 6) continue;
    const label = `${DN[d.getDay()]} ${d.toLocaleString('en-US', { month: 'short' })} ${d.getDate()}`;
    dayWrap.insertAdjacentHTML('beforeend', `<label><input type="radio" name="day" value="${label}" ${added === 0 ? 'checked' : ''}><span>${DN[d.getDay()]}<b>${d.getDate()}</b>${d.toLocaleString('en-US', { month: 'short' })}</span></label>`);
    added++;
  }

  function setReason(r) {
    state.reason = r || '';
    $$('.rchip').forEach(c => c.classList.toggle('is-on', c.dataset.reason === r));
    $('#urgentNote').hidden = r !== 'New injury / possible fracture';
    updateSummary();
  }
  $$('.rchip').forEach(c => c.addEventListener('click', () => setReason(c.dataset.reason)));
  form.addEventListener('change', updateSummary);

  function updateSummary() {
    const bits = [];
    if (state.reason) bits.push(state.reason);
    const add = $$('input[name="addon"]:checked', form).length;
    if (add) bits.push(`+${add} add-on${add > 1 ? 's' : ''}`);
    if (state.step >= 2) { bits.push(form.office.value); const day = form.querySelector('input[name="day"]:checked'); if (day) bits.push(day.value); }
    $('#summaryV').textContent = bits.length ? bits.join(' · ') : 'Choose a reason to start';
  }

  function goStep(n) {
    state.step = n;
    $$('.dstep', form).forEach(s => s.classList.toggle('is-on', +s.dataset.step === n));
    $$('.drawer__steps li').forEach((li, i) => li.classList.toggle('is-on', i < n));
    $('#drawerProg').style.width = Math.min(100, n * 33.4) + '%';
    backBtn.hidden = n === 1 || n === 4;
    nextBtn.innerHTML = n === 3 ? 'Request appointment <i class="ph ph-check"></i>' : n === 4 ? 'Done' : 'Continue <i class="ph ph-arrow-right"></i>';
    $('#summary').style.display = n === 4 ? 'none' : '';
    $('.drawer__body').scrollTop = 0;
    updateSummary();
  }

  function validField(inp) {
    const wrap = inp.closest('.fl'); if (!wrap) return true;
    let ok = true; const v = inp.value.trim();
    if (inp.name === 'name') ok = v.length >= 2;
    else if (inp.name === 'phone') ok = v.replace(/\D/g, '').length >= 10;
    else if (inp.name === 'email') ok = !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    else return true;
    wrap.classList.toggle('is-valid', ok && !!v);
    return ok;
  }
  ['fName', 'fPhone', 'fEmail'].forEach(id => {
    const el = $('#' + id);
    el.addEventListener('input', () => { el.closest('.fl').classList.remove('is-error'); validField(el); });
    el.addEventListener('blur', () => { if (el.value && !validField(el)) el.closest('.fl').classList.add('is-error'); });
  });
  $('#fPhone').addEventListener('input', e => {
    const n = e.target.value.replace(/\D/g, '').slice(0, 10);
    e.target.value = n.length > 6 ? `(${n.slice(0, 3)}) ${n.slice(3, 6)}-${n.slice(6)}` : n.length > 3 ? `(${n.slice(0, 3)}) ${n.slice(3)}` : n;
    validField(e.target);
  });

  function shake(el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }

  nextBtn.addEventListener('click', () => {
    if (state.step === 1) {
      if (!state.reason) { shake($('#reasonGrid')); $('#summaryV').textContent = 'Please choose a reason'; return; }
      goStep(2);
    } else if (state.step === 2) goStep(3);
    else if (state.step === 3) {
      let bad = null;
      ['fName', 'fPhone', 'fEmail'].forEach(id => { const el = $('#' + id); if (!validField(el) || (el.required && !el.value.trim())) { el.closest('.fl').classList.add('is-error'); bad = bad || el; } });
      if (bad) { bad.focus(); shake(bad.closest('.fl')); return; }
      const addons = $$('input[name="addon"]:checked', form).map(i => i.value);
      const first = form.name.value.trim().split(' ')[0];
      $('#doneName').textContent = first ? ', ' + first : '';
      const rows = [['Reason', state.reason], ['Office', form.office.value], ['Preferred', `${form.querySelector('input[name="day"]:checked').value} · ${form.time.value}`]];
      if (addons.length) rows.push(['Also checking', addons.join(', ')]);
      if (form.insurance.value) rows.push(['Insurance', form.insurance.value]);
      $('#doneSum').innerHTML = rows.map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('');
      goStep(4);
    } else closeDrawer();
  });
  backBtn.addEventListener('click', () => goStep(Math.max(1, state.step - 1)));
  form.addEventListener('submit', e => { e.preventDefault(); nextBtn.click(); });

  function openDrawer(reason, office) {
    lastFocus = document.activeElement;
    if (state.step === 4) { form.reset(); $$('.fl').forEach(f => f.classList.remove('is-valid', 'is-error')); setReason(''); }
    if (reason) setReason(reason);
    if (office) { const r = form.querySelector(`input[name="office"][value="${office}"]`); if (r) r.checked = true; }
    goStep(1);
    if (mnav.classList.contains('is-open')) setMnav(false);
    drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => $('.drawer__panel .icon-btn').focus(), 350);
  }
  function closeDrawer() {
    drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  window.openDrawer = openDrawer;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-book]'); if (!b) return;
    e.preventDefault();
    const r = b.getAttribute('data-book');
    const known = $$('.rchip').map(c => c.dataset.reason);
    openDrawer(r && r.length ? r : null);
    if (r && !known.includes(r)) { state.reason = r; $$('.rchip').forEach(c => c.classList.remove('is-on')); updateSummary(); }
  });
  $$('[data-close-drawer]').forEach(b => b.addEventListener('click', closeDrawer));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (drawer.classList.contains('is-open')) closeDrawer(); else if (mnav.classList.contains('is-open')) setMnav(false); }
    if (e.key === 'Tab' && drawer.classList.contains('is-open')) {
      const f = $$('.drawer__panel button:not([hidden]), .drawer__panel a, .drawer__panel input, .drawer__panel select, .drawer__panel textarea', drawer).filter(x => x.offsetParent !== null || x.type === 'radio' || x.type === 'checkbox');
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Design notes ---------- */
  const notesBtn = $('#notesToggle');
  $$('[data-note]').forEach(sec => {
    const n = document.createElement('div'); n.className = 'note';
    n.innerHTML = `<i class="ph-fill ph-lightbulb"></i><span><b>Why it’s here</b>${sec.dataset.note}</span>`;
    sec.appendChild(n);
  });
  function setNotes(on) { document.body.classList.toggle('show-notes', on); notesBtn.setAttribute('aria-pressed', String(on)); $('span', notesBtn).textContent = on ? 'Hide design notes' : 'Show design notes'; }
  notesBtn.addEventListener('click', () => setNotes(!document.body.classList.contains('show-notes')));
  if (/[?&]notes=1/.test(location.search)) setNotes(true);

  /* ---------- Footer word ---------- */
  const word = $('.footer__word');
  if ('IntersectionObserver' in window && word) new IntersectionObserver(es => es.forEach(e => word.classList.toggle('is-lit', e.isIntersecting)), { threshold: .6 }).observe(word);

  /* ---------- Motion (GSAP, with graceful fallback) ---------- */
  function showAll() { $$('.reveal, .reveal-img').forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; el.style.clipPath = 'none'; }); }
  function motion() {
    if (reduce || !window.gsap) { showAll(); return; }
    if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
    gsap.to('.hero .reveal', { opacity: 1, y: 0, duration: 1, stagger: .09, ease: 'power3.out', delay: .1 });
    gsap.to('.hero .reveal-img', { clipPath: 'inset(0% 0% 0% 0% round 30px)', opacity: 1, duration: 1.4, ease: 'expo.out', delay: .15 });
    gsap.from('.float-card', { y: 20, opacity: 0, duration: .9, stagger: .15, delay: .8, ease: 'back.out(1.6)' });
    if (!window.ScrollTrigger) { showAll(); return; }
    $$('.doctor .reveal-img').forEach(el => gsap.to(el, { clipPath: 'inset(0% 0% 0% 0% round 0px)', opacity: 1, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 80%' } }));
    const groups = [['.sec__head', 0], ['.bento .bcard', .08], ['.tcard', .08], ['.step', .12], ['.bring', 0], ['.loc__item', .08], ['.qa', .06], ['.timeline li', .1], ['.footer__grid > div', .08]];
    groups.forEach(([sel, st]) => {
      const els = $$(sel); if (!els.length) return;
      ScrollTrigger.batch(els, { start: 'top 88%', once: true, onEnter: b => gsap.from(b, { y: 34, opacity: 0, duration: .9, stagger: st, ease: 'power3.out', clearProps: 'transform,opacity' }) });
    });
    gsap.to('.final__bg', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.final__card', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.to('.hero__blob--a', { y: 120, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }
  if (document.readyState === 'complete') motion(); else window.addEventListener('load', motion);
  setTimeout(() => { if (!window.gsap) showAll(); }, 2500);
})();
