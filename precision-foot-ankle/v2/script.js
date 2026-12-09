/* Precision Foot & Ankle — homepage concept B */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  document.documentElement.classList.add('js');
  let lenis = null;

  /* ---------- Data ---------- */
  const COND = [
    { img: '../img/hero-6.webp', k: 'Heel & arch', t: 'Heel & arch pain', d: 'That sharp first step in the morning is not something you have to live with. Most heel pain improves without surgery.', l: ['Plantar fasciitis', 'Flatfoot (adult & pediatric)', 'High arch (cavus) foot', '3D-scanned orthotics'], r: 'Heel or arch pain' },
    { img: '../img/approach.png', k: 'Deformity', t: 'Bunions & hammer toes', d: 'Today’s options, including Lapiplasty® 3D correction, fix the cause, not just the bump.', l: ['Bunions & Lapiplasty®', 'Hammer toes', 'Pediatric deformity', 'Adult reconstruction'], r: 'Bunion or toe deformity' },
    { img: '../img/hero-4.webp', k: 'Sports medicine', t: 'Sports injuries', d: 'Back to training safely, and help stop it happening again.', l: ['Ankle sprains & instability', 'Tendon & ligament tears', 'Stress fractures', 'Neuroma'], r: 'Ankle pain or sprain' },
    { img: '../img/philosophy.png', k: 'Same-day', t: 'Fractures & Achilles', d: 'Injured today? Same-day appointments for traumatic foot, ankle and lower-leg injuries.', l: ['Foot & ankle fractures', 'Pilon fractures', 'Achilles rupture', 'Same-day visits'], r: 'New injury / possible fracture', urgent: true },
    { img: '../img/hero-5.webp', k: 'Joints', t: 'Arthritis & gout', d: 'Guided injections, regenerative medicine and cartilage restoration keep you moving.', l: ['Degenerative arthritis', 'Gout', 'Guided injections', 'Cartilage restoration'], r: 'Arthritis or joint pain' },
    { img: '../img/care-team.webp', k: 'Skin & nails', t: 'Skin & nail conditions', d: 'Small but painful problems, usually treated quickly in the office.', l: ['Ingrown toenails', 'Toenail fungus', 'Plantar warts', 'Athlete’s foot'], r: 'Ingrown or fungal toenail' },
    { img: '../img/hero-3.webp', k: 'Diabetic care', t: 'Diabetic foot care', d: 'Regular checks and early care protect your feet and your independence.', l: ['Diabetic foot exams', 'Wound care', 'Nail & callus care', 'Protective footwear'], r: 'Diabetic foot care' }
  ];
  const TREAT = [
    { img: '../img/hero-3.webp', t: 'Lapiplasty<sup>®</sup>', s: 'Lapiplasty', tag: 'Surgical', d: 'Corrects the unstable joint behind a bunion in all three dimensions, fixing it at the root.', b: ['3D correction', 'Root-cause fix'], r: 'Bunion or toe deformity' },
    { img: '../img/approach.png', t: 'Minimally invasive surgery', s: 'minimally invasive surgery', tag: 'Surgical', d: 'Smaller incisions mean less pain, smaller scars and a faster return to normal life.', b: ['Less pain', 'Smaller scars'], r: 'Bunion or toe deformity' },
    { img: '../img/hero-6.webp', t: 'Regenerative medicine', s: 'regenerative medicine', tag: 'Non-surgical', d: 'Biologic treatments that help your body repair stubborn tendon and soft-tissue injuries.', b: ['Non-surgical', 'Tendon & fascia'], r: 'Heel or arch pain' },
    { img: '../img/care-team.webp', t: 'Ultrasound-guided injections', s: 'guided injections', tag: 'Non-surgical', d: 'Real-time ultrasound puts medication exactly where it’s needed for reliable relief.', b: ['Pinpoint accuracy', 'In-office'], r: 'Arthritis or joint pain' },
    { img: '../img/hero-4.webp', t: '3D-scanned orthotics', s: 'custom orthotics', tag: 'Non-surgical', d: 'A digital scan of your feet creates orthotics that fit precisely and take pressure off.', b: ['Digital scan', 'Precise fit'], r: 'Heel or arch pain' },
    { img: '../img/hero-5.webp', t: 'Cartilage restoration', s: 'cartilage restoration', tag: 'Surgical', d: 'Repairs damaged ankle cartilage so you can stay active and delay joint replacement.', b: ['Joint preserving', 'Stay active'], r: 'Arthritis or joint pain' }
  ];
  const REV = [
    ['Lizeth M.', 'Both feet', 'They took really good care of me! He helped me get my life going again because I had troubles with both feet and I can walk, run, and even wear shoes again!'],
    ['Nancy C.', 'Broken metatarsal', 'I visited Dr. Yang with a broken metatarsal. He was very open and honest about my options. He has been very helpful in educating me about proper care for recovery.'],
    ['Janine F.', 'Patient', 'Dr. Yang is efficient and listens to you, providing specific answers to your concerns.'],
    ['Joshua M.', 'Guided injections', 'Dr Yang is delightful. Very knowledgeable and willing to share it. He always uses an ultrasound to check the area out, especially when doing injections. Excellent.'],
    ['Robert P.', 'Patient', 'Great care and personal attention. I would (if I had to) go back any time. Lucky for me, they fixed me up.'],
    ['Francis Y.', 'Patient', 'Super friendly staff, Doctor is fantastic.'],
    ['John M.', 'Patient', 'Very competent. Friendly.']
  ];
  const OFFICES = [
    { n: 'Kansas City', a: '8919 Parallel Pkwy, Suite 555', z: 'Kansas City, KS 66112' },
    { n: 'Shawnee', a: '7255 Renner Rd', z: 'Shawnee, KS 66217', isNew: true },
    { n: 'Leavenworth', a: '3550 S. 4th St, #115', z: 'Leavenworth, KS 66048' }
  ];

  /* ---------- Header + menu ---------- */
  const hdr = $('#hdr'), burger = $('#burger'), mnav = $('#mnav'), mbar = $('#mbar');
  const onScroll = () => {
    const y = scrollY;
    hdr.classList.toggle('is-scrolled', y > 20);
    mbar.classList.toggle('is-on', y > innerHeight * .7);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const menu = on => { mnav.classList.toggle('is-on', on); burger.setAttribute('aria-expanded', String(on)); burger.setAttribute('aria-label', on ? 'Close menu' : 'Open menu'); };
  burger.addEventListener('click', () => menu(!mnav.classList.contains('is-on')));
  $$('a', mnav).forEach(a => a.addEventListener('click', () => menu(false)));

  /* ---------- Quick booking bar ---------- */
  $('#qbook').addEventListener('submit', e => { e.preventDefault(); openDrawer($('#qReason').value, $('#qOffice').value.replace(' (new)', '')); });

  /* ---------- Symptom checker ---------- */
  const QS = [
    { q: 'Where does it hurt?', k: 'where', o: [['heel', 'Heel', 'ph-footprints'], ['arch', 'Arch or flat feet', 'ph-wave-sine'], ['bunion', 'Big toe / bunion', 'ph-bone'], ['toes', 'Toes or toenails', 'ph-hand-pointing'], ['ankle', 'Ankle', 'ph-sneaker-move'], ['numb', 'Numbness or a slow-healing sore', 'ph-drop']] },
    { q: 'How did it start?', k: 'how', o: [['sudden', 'Suddenly', 'ph-lightning', 'An injury, fall or twist'], ['gradual', 'Gradually', 'ph-trend-up', 'Building over days or weeks'], ['long', 'A long time ago', 'ph-calendar', 'It’s been months or longer']] },
    { q: 'How much does it affect your day?', k: 'bad', o: [['mild', 'A little', 'ph-smiley', 'Annoying, but I manage'], ['mod', 'Quite a lot', 'ph-smiley-meh', 'It limits walking or exercise'], ['sev', 'A lot', 'ph-smiley-sad', 'I can barely put weight on it']] }
  ];
  const quizBody = $('#quizBody'), quizBack = $('#quizBack');
  let qi = 0; const ans = {};
  function quizRender() {
    $('#quizBar').style.width = ((qi + 1) / 4 * 100) + '%';
    quizBack.hidden = qi === 0;
    if (qi < QS.length) {
      const Q = QS[qi];
      $('#quizStep').textContent = `Question ${qi + 1} of 3`;
      quizBody.innerHTML = `<div class="qq"><h3>${Q.q}</h3><div class="opts${Q.o[0][3] ? ' opts--1' : ''}">${Q.o.map(o => `<button class="opt" data-v="${o[0]}"><i class="ph ${o[2]}"></i><span>${o[1]}${o[3] ? `<small>${o[3]}</small>` : ''}</span></button>`).join('')}</div></div>`;
    } else quizResult();
  }
  function quizResult() {
    $('#quizStep').textContent = 'Your result';
    $('#quizBar').style.width = '100%';
    const { where, how, bad } = ans;
    let c;
    if (how === 'sudden' && (bad === 'sev' || where === 'heel' || where === 'bunion' || where === 'toes')) c = 3;
    else if (where === 'heel' || where === 'arch') c = 0;
    else if (where === 'bunion') c = 1;
    else if (where === 'ankle') c = how === 'long' ? 4 : 2;
    else if (where === 'toes') c = 5;
    else c = 6;
    const C = COND[c];
    const urgent = c === 3 || (how === 'sudden' && bad === 'sev');
    const next = urgent ? ['ph-lightning', '<b>Call today.</b> This sounds like it may need a same-day visit for an injury.']
      : bad === 'mild' ? ['ph-calendar-check', '<b>Book a visit</b> before it gets worse. Most problems like this improve without surgery when treated early.']
      : ['ph-calendar-check', '<b>Book a visit this week.</b> Dr. Yang will examine it, explain the cause and walk you through every option.'];
    quizBody.innerHTML = `<div class="qres">
      <div class="qres__img"><img src="${C.img}" alt=""><span>${C.k}</span></div>
      <p class="qres__k">Most likely related to</p>
      <h3>${C.t}</h3>
      <p>${C.d}</p>
      <div class="qres__next${urgent ? ' is-urgent' : ''}"><i class="ph-fill ${next[0]}"></i><span>${next[1]}</span></div>
      <div class="row">${urgent ? `<a class="btn btn--cta" href="tel:9135963940"><i class="ph ph-phone"></i><span>Call 913-596-3940</span></a>` : `<button class="btn btn--cta" data-book="${C.r}"><span>Book for ${C.t.toLowerCase()}</span><i class="ph ph-arrow-up-right"></i></button>`}<button class="qres__redo" id="quizRedo"><i class="ph ph-arrow-counter-clockwise"></i> Start over</button></div>
      <p class="qres__fine">This is a guide, not a diagnosis. Dr. Yang will confirm at your visit.</p>
    </div>`;
  }
  quizBody.addEventListener('click', e => {
    const o = e.target.closest('.opt');
    if (o) { ans[QS[qi].k] = o.dataset.v; qi++; quizRender(); return; }
    if (e.target.closest('#quizRedo')) { qi = 0; quizRender(); }
  });
  quizBack.addEventListener('click', () => { if (qi > 0) { qi--; quizRender(); } });
  quizRender();

  /* ---------- Philosophy words ---------- */
  const philo = $('#philoT');
  [...philo.childNodes].forEach(n => {
    if (n.nodeType === 3) { const f = document.createDocumentFragment(); n.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) f.append(w); else { const s = document.createElement('span'); s.className = 'w'; s.textContent = w; f.append(s); } }); n.replaceWith(f); }
    else if (n.nodeType === 1) n.classList.add('w');
  });
  const pw = $$('.w', philo);
  const philoScroll = () => { const r = philo.getBoundingClientRect(); const p = Math.min(1, Math.max(0, (innerHeight * .85 - r.top) / (r.height + innerHeight * .3))); const n = Math.round(p * pw.length); pw.forEach((w, i) => w.classList.toggle('on', i < n)); };
  if (reduce) pw.forEach(w => w.classList.add('on')); else { addEventListener('scroll', philoScroll, { passive: true }); philoScroll(); }

  /* ---------- Conditions grid ---------- */
  $('#cgrid').innerHTML = COND.map(c => `
    <button class="ctile" data-book="${c.r}" aria-label="Book a visit for ${c.t.toLowerCase()}">
      <img src="${c.img}" alt="" loading="lazy">
      <span class="ctile__k${c.urgent ? ' is-urgent' : ''}">${c.k}</span>
      <span class="ctile__go"><i class="ph ph-arrow-right"></i></span>
      <span class="ctile__t">${c.t}</span>
      <span class="ctile__more"><span><span class="ctile__d" style="display:block">${c.d}</span><span class="ctile__list">${c.l.map(x => `<span>${x}</span>`).join('')}</span><span class="ctile__cta">${c.urgent ? 'Request a same-day visit' : 'Book a visit for this'} <i class="ph ph-arrow-up-right"></i></span></span></span>
    </button>`).join('');

  /* ---------- Treatments carousel ---------- */
  const tcar = $('#tcar');
  tcar.innerHTML = TREAT.map((x, i) => `
    <article class="tcard">
      <img src="${x.img}" alt="" loading="lazy" draggable="false">
      <span class="tcard__n">0${i + 1} / 0${TREAT.length}</span>
      <span class="tcard__tag${x.tag === 'Surgical' ? ' is-surg' : ''}">${x.tag}</span>
      <h3>${x.t}</h3>
      <p>${x.d}</p>
      <ul>${x.b.map(y => `<li>${y}</li>`).join('')}</ul>
      <button class="btn btn--cta btn--sm" data-book="${x.r}"><span>Ask about ${x.s}</span><i class="ph ph-arrow-up-right"></i></button>
    </article>`).join('');
  const tPrev = $('#tPrev'), tNext = $('#tNext'), tProg = $('#tProg');
  const step = () => $('.tcard', tcar).offsetWidth + 18;
  const tUpd = () => { const m = tcar.scrollWidth - tcar.clientWidth; const p = m > 0 ? tcar.scrollLeft / m : 1; tProg.style.width = (18 + p * 82) + '%'; tPrev.disabled = tcar.scrollLeft < 8; tNext.disabled = tcar.scrollLeft > m - 8; };
  tcar.addEventListener('scroll', tUpd, { passive: true }); addEventListener('resize', tUpd); tUpd();
  tPrev.addEventListener('click', () => tcar.scrollBy({ left: -step(), behavior: 'smooth' }));
  tNext.addEventListener('click', () => tcar.scrollBy({ left: step(), behavior: 'smooth' }));
  tcar.addEventListener('keydown', e => { if (e.key === 'ArrowRight') tNext.click(); if (e.key === 'ArrowLeft') tPrev.click(); });
  if (fine) {
    let down = false, sx = 0, sl = 0, moved = false;
    tcar.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.target.closest('button')) return; down = true; moved = false; sx = e.clientX; sl = tcar.scrollLeft; });
    addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) { moved = true; tcar.classList.add('is-drag'); } tcar.scrollLeft = sl - dx; });
    addEventListener('pointerup', () => { if (!down) return; down = false; tcar.classList.remove('is-drag'); if (moved) { const s = step(); tcar.scrollTo({ left: Math.round(tcar.scrollLeft / s) * s, behavior: 'smooth' }); } });
  }

  /* ---------- Reviews ---------- */
  const revQ = $('#revQ'), revPeople = $('#revPeople');
  revPeople.innerHTML = REV.map((r, i) => `<button role="tab" aria-selected="false" aria-label="Review from ${r[0]}" data-i="${i}">${r[0].split(' ').map(x => x[0]).join('')}</button>`).join('');
  let ri = 0, rTimer;
  const revSet = i => { ri = i; const r = REV[i]; revQ.innerHTML = `<p>“${r[2]}”</p><cite>${r[0]}<small>${r[1]} · Precision Foot &amp; Ankle patient</small></cite>`; $$('button', revPeople).forEach((b, j) => { b.classList.toggle('is-on', j === i); b.setAttribute('aria-selected', String(j === i)); }); };
  const revAuto = () => { clearInterval(rTimer); if (!reduce) rTimer = setInterval(() => revSet((ri + 1) % REV.length), 7000); };
  revPeople.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { revSet(+b.dataset.i); revAuto(); } });
  revSet(0); revAuto();

  /* ---------- Locations ---------- */
  const locCards = $('#locCards'), locMap = $('#locMap');
  locCards.innerHTML = OFFICES.map((o, i) => `
    <div class="lcard${i ? '' : ' is-on'}" data-i="${i}" role="button" tabindex="0" aria-pressed="${!i}">
      <span class="lcard__n">0${i + 1}</span>
      <b>${o.n}${o.isNew ? ' <em>New</em>' : ''}</b>
      <small>${o.a}, ${o.z}</small>
      <div class="lcard__act">
        <a class="btn btn--line btn--sm" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(o.a + ' ' + o.z)}"><i class="ph ph-navigation-arrow"></i><span>Directions</span></a>
        <button class="btn btn--cta btn--sm" data-book data-office="${o.n}"><span>Book here</span><i class="ph ph-arrow-up-right"></i></button>
      </div>
    </div>`).join('');
  const locSet = i => {
    $$('.lcard', locCards).forEach((c, j) => { c.classList.toggle('is-on', j === i); c.setAttribute('aria-pressed', String(j === i)); });
    const o = OFFICES[i]; locMap.title = `Map of the ${o.n} office`;
    locMap.src = `https://maps.google.com/maps?q=${encodeURIComponent(o.a + ' ' + o.z)}&z=14&output=embed`;
  };
  locCards.addEventListener('click', e => { const c = e.target.closest('.lcard'); if (c && !e.target.closest('a,button')) locSet(+c.dataset.i); });
  locCards.addEventListener('keydown', e => { const c = e.target.closest('.lcard'); if (c && e.target === c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); locSet(+c.dataset.i); } });

  /* ---------- Booking drawer ---------- */
  const drawer = $('#drawer'), scrim = $('#scrim'), drNext = $('#drNext'), drBack = $('#drBack');
  const st = { step: 1, reason: '', office: 'Kansas City', day: '', time: 'Morning' };
  let lastFocus = null;
  // next 6 weekdays
  const days = []; const d = new Date(); d.setDate(d.getDate() + 1);
  while (days.length < 6) { if (d.getDay() % 6) days.push(new Date(d)); d.setDate(d.getDate() + 1); }
  $('#drDays').innerHTML = days.map((x, i) => `<button type="button" data-d="${x.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}" class="${i ? '' : 'is-on'}"><small>${x.toLocaleDateString('en-US', { weekday: 'short' })}</small><b>${x.getDate()}</b></button>`).join('');
  st.day = $('#drDays button').dataset.d;
  const pick = (wrap, attr, key) => wrap.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('button', wrap).forEach(x => x.classList.toggle('is-on', x === b)); st[key] = b.dataset[attr]; sumUpd(); });
  pick($('#drOffice'), 'o', 'office'); pick($('#drDays'), 'd', 'day'); pick($('#drTime'), 't', 'time');
  const setReason = r => { st.reason = r; $$('#drReasons button').forEach(b => b.classList.toggle('is-on', b.dataset.r === r)); $('#drUrgent').hidden = r !== 'New injury / possible fracture'; sumUpd(); };
  $('#drReasons').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setReason(b.dataset.r); });
  const setOffice = o => { const b = $$('#drOffice button').find(x => x.dataset.o === o); if (b) b.click(); };
  $$('.addon input').forEach(i => i.addEventListener('change', sumUpd));
  function sumItems() { const a = [st.reason, st.office, st.step > 1 || st.day ? `${st.day} · ${st.time}` : ''].filter(Boolean); $$('.addon input:checked').forEach(i => a.push('+ ' + i.value)); return a; }
  function sumUpd() { $('#drSum').innerHTML = sumItems().map(x => `<span>${x}</span>`).join(''); }
  function goStep(n) {
    st.step = n;
    $$('.dstep').forEach(s => s.classList.toggle('is-on', +s.dataset.step === n));
    $('#drProg').style.width = Math.min(100, n / 3 * 100) + '%';
    $('#drStepTxt').textContent = n < 4 ? `Step ${n} of 3` : 'Done';
    drBack.hidden = n === 1 || n === 4;
    $('#drFoot').hidden = n === 4;
    $('span', drNext).textContent = n === 3 ? 'Request appointment' : 'Continue';
    $('.drawer__body').scrollTop = 0;
    sumUpd();
  }
  const phone = $('#drPhone');
  phone.addEventListener('input', () => { const v = phone.value.replace(/\D/g, '').slice(0, 10); phone.value = v.length > 6 ? `(${v.slice(0, 3)}) ${v.slice(3, 6)}-${v.slice(6)}` : v.length > 3 ? `(${v.slice(0, 3)}) ${v.slice(3)}` : v; phone.classList.remove('is-err'); });
  $('#drName').addEventListener('input', e => e.target.classList.remove('is-err'));
  drNext.addEventListener('click', () => {
    if (st.step === 1 && !st.reason) { const c = $('#drReasons'); c.classList.remove('is-err'); void c.offsetWidth; c.classList.add('is-err'); return; }
    if (st.step === 3) {
      const n = $('#drName'), okN = n.value.trim().length > 1, okP = phone.value.replace(/\D/g, '').length === 10;
      n.classList.toggle('is-err', !okN); phone.classList.toggle('is-err', !okP);
      if (!okN) { n.focus(); return; } if (!okP) { phone.focus(); return; }
      $('#doneName').textContent = n.value.trim().split(' ')[0];
      $('#doneSum').innerHTML = sumItems().concat($('#drIns').value).map(x => `<span>${x}</span>`).join('');
      goStep(4); return;
    }
    goStep(st.step + 1);
  });
  drBack.addEventListener('click', () => goStep(Math.max(1, st.step - 1)));
  function openDrawer(reason, office) {
    lastFocus = document.activeElement;
    if (st.step === 4) { $('#drForm').reset(); $$('.addon input').forEach(i => i.checked = false); st.reason = ''; setReason(''); }
    goStep(1);
    if (reason) setReason(reason);
    if (office) setOffice(office);
    scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add('is-on'));
    drawer.classList.add('is-on'); drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; lenis && lenis.stop();
    setTimeout(() => $('#drClose').focus(), 350);
  }
  function closeDrawer() {
    drawer.classList.remove('is-on'); drawer.setAttribute('aria-hidden', 'true'); scrim.classList.remove('is-on');
    setTimeout(() => { scrim.hidden = true; }, 400);
    document.body.style.overflow = ''; lenis && lenis.start();
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  $('#drClose').addEventListener('click', closeDrawer); scrim.addEventListener('click', closeDrawer);
  addEventListener('keydown', e => {
    if (!drawer.classList.contains('is-on')) return;
    if (e.key === 'Escape') closeDrawer();
    if (e.key === 'Tab') {
      const f = $$('button, a[href], input, select', drawer).filter(x => x.offsetParent !== null && !x.disabled);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-book]'); if (!b || drawer.contains(b)) return;
    e.preventDefault(); openDrawer(b.getAttribute('data-book') || null, b.dataset.office || null);
  });

  /* ---------- Design notes ---------- */
  const notesBtn = $('#notesBtn');
  $$('[data-note]').forEach(sec => { const n = document.createElement('div'); n.className = 'note'; n.innerHTML = `<i class="ph-fill ph-lightbulb"></i><span><b>Why it’s here</b>${sec.dataset.note}</span>`; sec.appendChild(n); });
  const setNotes = on => { document.body.classList.toggle('show-notes', on); notesBtn.setAttribute('aria-pressed', String(on)); $('span', notesBtn).textContent = on ? 'Hide notes' : 'Why this layout?'; window.ScrollTrigger && ScrollTrigger.refresh(); };
  notesBtn.addEventListener('click', () => setNotes(!document.body.classList.contains('show-notes')));
  if (/[?&]notes=1/.test(location.search)) setNotes(true);

  /* ---------- Reveal on scroll ---------- */
  const RV = ['.sec-head', '.ins__in', '.check__box', '.pillar', '.ctile', '.doc__media', '.doc__copy > *', '.cmp__row', '.cmp__cta', '.tcard', '.rev__side', '.rev__stage', '.step', '.bring', '.lcard', '.loc__map', '.faq__grid > div:first-child', '.qa', '.final__box', '.ftr__grid > div'];
  RV.forEach(sel => $$(sel).forEach((el, i) => { el.classList.add('rv'); el.style.setProperty('--d', i % 6); }));
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    $$('.rv').forEach(el => io.observe(el));
    // carousel cards are off-screen horizontally: reveal them with their section
    const tio = new IntersectionObserver(es => { if (es[0].isIntersecting) { $$('.tcard').forEach(c => c.classList.add('in')); tio.disconnect(); } }, { threshold: .15 });
    tio.observe(tcar);
  } else $$('.rv').forEach(el => el.classList.add('in'));

  /* ---------- Smooth scroll + parallax ---------- */
  addEventListener('load', () => {
    if (window.Lenis && !reduce && fine) {
      lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      if (window.gsap && window.ScrollTrigger) { gsap.registerPlugin(ScrollTrigger); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
      else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
    }
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href'); if (id.length < 2) return; const t = $(id); if (!t) return;
      e.preventDefault(); lenis ? lenis.scrollTo(t, { offset: -100 }) : t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    }));
    if (window.gsap && window.ScrollTrigger && !reduce) {
      gsap.registerPlugin(ScrollTrigger);
      gsap.to('.hero__photo img', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.fromTo('.arch img', { yPercent: -6 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: '.doc', start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.fromTo('.final__img img', { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.final', start: 'top bottom', end: 'center center', scrub: true } });
      gsap.to('.blob--a', { y: 160, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    }
  });
})();
