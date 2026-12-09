/* Precision Foot & Ankle Specialists — homepage concept v2 */
(function () {
  'use strict';
  const root = document.documentElement;
  root.classList.add('js');
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const isDesk = () => innerWidth > 1080;
  let lenis = null;

  /* ---------- Preloader (first visit per session only) ---------- */
  const loader = $('#loader');
  let seen = false;
  try { seen = sessionStorage.getItem('pf-loaded') === '1'; sessionStorage.setItem('pf-loaded', '1'); } catch (e) {}
  function runLoader(done) {
    if (seen || reduce) { root.classList.add('no-loader'); done(); return; }
    const num = $('#loadNum'); const t0 = performance.now(); const D = 1100;
    (function step(t) {
      const p = Math.min(1, (t - t0) / D);
      num.textContent = Math.round((1 - Math.pow(1 - p, 3)) * 100);
      if (p < 1) requestAnimationFrame(step);
      else { loader.classList.add('is-done'); setTimeout(done, 250); setTimeout(() => loader.remove(), 1200); }
    })(t0);
  }

  /* ---------- Open / closed (Central time) ---------- */
  function updateStatus() {
    const el = $('#openStatus'); if (!el) return;
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    const g = t => (parts.find(p => p.type === t) || {}).value;
    const day = g('weekday'), mins = (parseInt(g('hour'), 10) % 24) * 60 + parseInt(g('minute'), 10);
    const wk = !['Sat', 'Sun'].includes(day), open = wk && mins >= 510 && mins < 960;
    el.classList.toggle('is-open', open); el.classList.toggle('is-closed', !open);
    $('.status__txt', el).textContent = open ? 'Open now' : (wk && mins < 510 ? 'Opens 8:30 AM' : (['Fri', 'Sat', 'Sun'].includes(day) ? 'Opens Mon 8:30' : 'Opens 8:30 AM'));
  }
  updateStatus(); setInterval(updateStatus, 60000);
  $('#yr').textContent = new Date().getFullYear();

  /* ---------- Header: hide on scroll down, light/dark by section ---------- */
  const header = $('#header'), mbar = $('#mbar'), hero = $('.hero');
  const darkSecs = $$('.hero, .conds, .treat, .reviews, .final, .footer');
  let lastY = 0;
  function onScroll() {
    const y = scrollY;
    const menuOpen = $('#menu').classList.contains('is-open');
    header.classList.toggle('is-hidden', !menuOpen && y > 400 && y > lastY + 2);
    if (y < lastY - 2 || y < 400) header.classList.remove('is-hidden');
    lastY = y;
    const probe = 46;
    const overDark = darkSecs.some(s => { const r = s.getBoundingClientRect(); return r.top <= probe && r.bottom >= probe; });
    header.classList.toggle('is-light', !overDark && !menuOpen);
    if (mbar && hero) mbar.classList.toggle('is-on', y > hero.offsetHeight * .55);
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Menu ---------- */
  const menu = $('#menu'), menuBtn = $('#menuBtn');
  function setMenu(open) {
    menu.classList.toggle('is-open', open); menu.setAttribute('aria-hidden', String(!open));
    menuBtn.setAttribute('aria-expanded', String(open)); menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    header.classList.toggle('is-light', false);
    if (lenis) open ? lenis.stop() : lenis.start(); else document.body.style.overflow = open ? 'hidden' : '';
    if (!open) onScroll();
  }
  menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  $$('[data-menu-close]').forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ---------- Anchor links via Lenis ---------- */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const t = $(id); if (!t) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(t, { offset: id === '#top' ? 0 : -10, duration: 1.4 }); else t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ---------- Rotating words ---------- */
  const words = $$('.rot__w'); let wi = 0;
  if (!reduce) setInterval(() => {
    const cur = words[wi]; cur.classList.remove('is-on'); cur.classList.add('is-out');
    setTimeout(() => cur.classList.remove('is-out'), 600);
    wi = (wi + 1) % words.length; words[wi].classList.add('is-on');
  }, 2300);

  /* ---------- Pressure scan / pain finder ---------- */
  const ZONES = {
    toenail: { k: 'Toes & toenails', t: 'Ingrown toenail, fungus or a wart?', c: 'Also hammer toes. Most nail and skin problems are treated quickly in the office.', reason: 'Ingrown or fungal toenail' },
    bunion: { k: 'Big toe joint', t: 'Likely a bunion or big-toe arthritis.', c: 'Gout flare-ups hit here too. Ask about Lapiplasty® 3D bunion correction.', reason: 'Bunion or toe deformity' },
    ball: { k: 'Ball of foot', t: 'Could be a neuroma or stress fracture.', c: 'Burning, numbness or a “pebble in the shoe” feeling are common signs.', reason: 'Ball of foot pain' },
    arch: { k: 'Arch', t: 'Flatfoot, plantar fasciitis or tendon strain.', c: 'Often helped by 3D-scanned custom orthotics and targeted treatment.', reason: 'Heel or arch pain' },
    outer: { k: 'Ankle & outer foot', t: 'Sprain, instability or a tendon tear.', c: 'An ankle that keeps rolling needs a proper diagnosis, not just a brace.', reason: 'Ankle pain or sprain' },
    heel: { k: 'Heel', t: 'Most often plantar fasciitis.', c: 'That sharp first step in the morning? It usually gets better without surgery.', reason: 'Heel or arch pain' },
    injury: { k: 'New injury', t: 'Possible fracture or sprain?', c: 'We offer same-day appointments for foot, ankle and lower-leg injuries.', urgent: true },
    diabetic: { k: 'Diabetic foot', t: 'Protect your feet early.', c: 'Exams, wound care, nail & callus care and protective footwear.', reason: 'Diabetic foot care' }
  };
  const panel = $('#scanPanel'); const panelHTML = panel.innerHTML;
  function showZone(key) {
    const z = ZONES[key];
    $$('.hs, .schip').forEach(b => b.classList.toggle('is-on', b.dataset.zone === key));
    panel.innerHTML = `<div class="sres">
      <p class="sres__k">● ${z.k}</p><p class="sres__t">${z.t}</p><p class="sres__c">${z.c}</p>
      ${z.urgent ? `<a class="btn btn--cta" href="tel:9135963940"><i class="ph ph-phone"></i><span>Call for a same-day visit</span></a>` : `<button class="btn btn--cta" data-book="${z.reason}"><span>Book a visit for this</span><i class="ph ph-arrow-up-right"></i></button>`}
      <button class="sres__back" data-scan-reset>Check another spot</button></div>`;
    if (window.gsap && !reduce) gsap.from('.sres > *', { y: 14, opacity: 0, duration: .5, stagger: .05, ease: 'power3.out' });
  }
  document.addEventListener('click', e => {
    const z = e.target.closest('[data-zone]'); if (z) { showZone(z.dataset.zone); return; }
    if (e.target.closest('[data-scan-reset]')) { panel.innerHTML = panelHTML; $$('.hs').forEach(b => b.classList.remove('is-on')); }
  });
  const scanStage = $('.scan__stage'), coord = $('#scanCoord');
  scanStage.addEventListener('mousemove', e => { const r = scanStage.getBoundingClientRect(); coord.textContent = `X ${((e.clientX - r.left) / r.width * 100).toFixed(1).padStart(5, '0')} · Y ${((e.clientY - r.top) / r.height * 100).toFixed(1).padStart(5, '0')}`; });

  /* ---------- Insurance ---------- */
  const insSel = $('#insSel'), insRes = $('#insRes');
  const LISTED = ['Aetna', 'Blue Cross Blue Shield', 'United Healthcare', 'Health Net Federal Services', 'MultiPlan', 'GEHA'];
  insSel.addEventListener('change', () => {
    const v = insSel.value; if (!v) { insRes.textContent = ''; return; }
    if (LISTED.includes(v)) insRes.innerHTML = `✓ <strong>${v}</strong> is on our accepted list. <a href="#" data-book>Book your visit</a>`;
    else if (v.startsWith('No insurance')) insRes.innerHTML = `<strong>Self-pay is welcome.</strong> <a href="#" data-book>Request a visit</a>`;
    else insRes.innerHTML = `We accept many plans not listed here. <a href="tel:9135963940">Call 913-596-3940</a> and we’ll check in a minute.`;
    const d = $('#drawerIns'); d.value = [...d.options].some(o => o.text === v) ? v : (v.startsWith('No') ? 'Self-pay' : 'Other plan');
  });

  /* ---------- Statement (split words) ---------- */
  const st = $('#statementText');
  st.innerHTML = st.textContent.trim().split(/\s+/).map(w => `<span class="w${/^(back|give|real|doctor,|plan)/i.test(w) ? ' hl' : ''}">${w}</span>`).join(' ');
  const stWords = $$('.w', st);
  function statementScroll() {
    const r = st.getBoundingClientRect(); const vh = innerHeight;
    const p = Math.min(1, Math.max(0, (vh * .85 - r.top) / (r.height + vh * .35)));
    const n = Math.round(p * stWords.length);
    stWords.forEach((w, i) => { w.style.opacity = i < n ? 1 : ''; });
  }
  if (reduce) stWords.forEach(w => w.style.opacity = 1); else { addEventListener('scroll', statementScroll, { passive: true }); statementScroll(); }

  /* ---------- Conditions ---------- */
  const COND = [
    { img: 'img/hero-6.webp', k: 'Heel & arch', t: 'Heel & arch pain', d: 'That sharp first step in the morning is not something you have to live with. Most heel pain improves without surgery once it’s properly diagnosed.', s: ['Pain with first steps', 'Aching after standing', 'Tight calves'], l: ['Plantar fasciitis', 'Adult & pediatric flatfoot', 'Cavus (high arch) foot', '3D-scanned orthotics'], reason: 'Heel or arch pain' },
    { img: 'img/approach.png', k: 'Deformity', t: 'Bunions & hammer toes', d: 'Bunions only get worse with time. Today’s options, including Lapiplasty® 3D correction, fix the cause, not just the bump.', s: ['Bump at the big toe', 'Shoes don’t fit', 'Curled toes'], l: ['Bunions & Lapiplasty®', 'Hammer toes', 'Clubfoot & pediatric deformity', 'Adult reconstruction'], reason: 'Bunion or toe deformity' },
    { img: 'img/hero-4.webp', k: 'Sports medicine', t: 'Sports injuries', d: 'Weekend runner or competitive athlete, we get you back to training safely and help stop it happening again.', s: ['Ankle keeps rolling', 'Pain during activity', 'Burning toes'], l: ['Ankle sprains & instability', 'Ligament & tendon tears', 'Stress fractures', 'Neuroma & ganglion cyst'], reason: 'Ankle pain or sprain' },
    { img: 'img/philosophy.png', k: 'Trauma', t: 'Fractures & Achilles', d: 'Injured today? We offer same-day appointments for traumatic injuries to the foot, ankle and lower leg.', s: ['Can’t bear weight', 'Heard a pop', 'Swelling & bruising'], l: ['Foot & ankle fractures', 'Pilon fractures', 'Achilles rupture', 'Same-day visits'], urgent: true },
    { img: 'img/hero-5.webp', k: 'Joints', t: 'Arthritis & gout', d: 'Stiff, painful joints don’t have to end your walks. Guided injections, regenerative medicine and cartilage restoration can help.', s: ['Morning stiffness', 'Swollen joints', 'Red, hot toe'], l: ['Degenerative arthritis', 'Gouty arthritis', 'Ultrasound-guided injections', 'Cartilage restoration'], reason: 'Arthritis or joint pain' },
    { img: 'img/care-team.webp', k: 'Skin & nails', t: 'Skin & nail conditions', d: 'Small problems can be surprisingly painful. Most are treated quickly in the office, often in a single visit.', s: ['Sore nail edge', 'Thick, yellow nails', 'Painful spot on sole'], l: ['Ingrown toenails', 'Toenail fungus', 'Plantar warts', 'Athlete’s foot'], reason: 'Ingrown or fungal toenail' },
    { img: 'img/hero-3.webp', k: 'Diabetic care', t: 'Diabetic foot care', d: 'With diabetes, small foot problems can turn serious fast. Regular checks and early care protect your feet and independence.', s: ['Numbness or tingling', 'Slow-healing sores', 'Color changes'], l: ['Diabetic foot exams', 'Wound care', 'Nail & callus care', 'Protective footwear'], reason: 'Diabetic foot care' }
  ];
  const track = $('#condTrack');
  track.innerHTML = COND.map((c, i) => `
    <article class="ccard">
      <div class="ccard__img"><img src="${c.img}" alt="" loading="lazy"><span class="ccard__num">0${i + 1}</span></div>
      <div class="ccard__body">
        <p class="mono">${c.k}</p>
        <h3>${c.t}</h3>
        <p>${c.d}</p>
        <div class="ccard__signs">${c.s.map(x => `<span>${x}</span>`).join('')}</div>
        <ul class="ccard__list">${c.l.map(x => `<li>${x}</li>`).join('')}</ul>
        <div class="ccard__cta">${c.urgent
          ? `<a class="btn btn--cta" href="tel:9135963940"><i class="ph ph-phone"></i><span>Call for same-day</span></a><button class="btn btn--glass" data-book="New injury / possible fracture"><span>Request a visit</span></button>`
          : `<button class="btn btn--cta" data-book="${c.reason}"><span>Book for ${c.t.toLowerCase()}</span><i class="ph ph-arrow-up-right"></i></button>`}</div>
      </div>
    </article>`).join('');
  const condNow = $('#condNow'), condBar = $('#condBar');
  function condProg(p) { const i = Math.min(COND.length - 1, Math.round(p * (COND.length - 1))); condNow.textContent = '0' + (i + 1); condBar.style.width = (14 + p * 86) + '%'; }

  /* ---------- Treatments hover image ---------- */
  const tf = $('#treatFloat'), tfImg = $('img', tf);
  let mx = 0, my = 0, fx = 0, fy = 0;
  if (fine) {
    $$('.trow').forEach(r => {
      r.addEventListener('mouseenter', () => { tfImg.src = r.dataset.img; tf.classList.add('is-on'); });
      r.addEventListener('mouseleave', () => tf.classList.remove('is-on'));
    });
  }

  /* ---------- Reviews wall (real testimonials) ---------- */
  const REV = [
    ['Lizeth M.', 'They took really good care of me! He helped me get my life going again because I had troubles with both feet and I can walk, run, and even wear shoes again!'],
    ['Nancy C.', 'I visited Dr. Yang with a broken metatarsal. He was very open and honest about my options. He has been very helpful in educating me about proper care for recovery.'],
    ['Janine F.', 'Dr. Yang is efficient and listens to you, providing specific answers to your concerns.'],
    ['Joshua M.', 'Dr Yang is delightful. Very knowledgeable and willing to share it. He always uses an ultrasound to check the area out, especially when doing injections. Excellent.'],
    ['Robert P.', 'Great care and personal attention. I would (if I had to) go back any time. Lucky for me, they fixed me up.'],
    ['Francis Y.', 'Super friendly staff, Doctor is fantastic.'],
    ['John M.', 'Very competent. Friendly.']
  ];
  const card = ([n, t]) => `<article class="rcard"><span class="stars">★★★★★</span><p>“${t}”</p><div class="rcard__who"><span class="rcard__av">${n[0]}</span><span><strong>${n}</strong><span>Patient testimonial</span></span></div></article>`;
  const colA = [0, 2, 4, 6].map(i => REV[i]), colB = [1, 3, 5].map(i => REV[i]);
  $('#revWall').innerHTML = `<div class="rcol">${(colA.map(card).join('')).repeat(2)}</div><div class="rcol rcol--down">${(colB.map(card).join('')).repeat(2)}</div>`;
  $$('.rcol').forEach((c, i) => { $$('.rcard', c).forEach((el, k) => { if (k >= (i ? colB : colA).length) el.setAttribute('aria-hidden', 'true'); }); });

  /* ---------- Locations ---------- */
  const LOCS = [
    { k: 'Kansas City office', v: '8919 Parallel Pkwy, Suite 555', q: '8919 Parallel Pkwy Suite 555 Kansas City KS 66112', o: 'Kansas City' },
    { k: 'Shawnee office · new', v: '7255 Renner Rd, Shawnee, KS 66217', q: '7255 Renner Rd Shawnee KS 66217', o: 'Shawnee' },
    { k: 'Leavenworth office', v: '3550 S. 4th St, #115, Leavenworth', q: '3550 S 4th St 115 Leavenworth KS 66048', o: 'Leavenworth' }
  ];
  let curLoc = 0;
  function setLoc(i) {
    curLoc = i; const L = LOCS[i];
    $$('.ltab').forEach(t => { const on = +t.dataset.loc === i; t.classList.toggle('is-on', on); t.setAttribute('aria-selected', String(on)); });
    const m = $('#locMap'); m.src = `https://maps.google.com/maps?q=${encodeURIComponent(L.q)}&z=14&output=embed`; m.title = 'Map of the ' + L.k;
    $('#locK').textContent = L.k; $('#locV').textContent = L.v;
    $('#locDir').href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(L.q)}`;
  }
  $$('.ltab').forEach(t => t.addEventListener('click', () => setLoc(+t.dataset.loc)));
  $$('[data-loc-jump]').forEach(a => a.addEventListener('click', () => setLoc(+a.dataset.locJump)));
  $('#locBook').addEventListener('click', () => openDrawer(null, LOCS[curLoc].o));

  /* ---------- Booking drawer ---------- */
  const drawer = $('#drawer'), form = $('#bookForm'), nextBtn = $('#nextBtn'), backBtn = $('#backBtn');
  const state = { step: 1, reason: '' }; let lastFocus = null;
  const dayWrap = $('#dayOpts'); const dd = new Date(); let added = 0; const DN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  while (added < 5) {
    dd.setDate(dd.getDate() + 1); if (dd.getDay() === 0 || dd.getDay() === 6) continue;
    const mo = dd.toLocaleString('en-US', { month: 'short' });
    dayWrap.insertAdjacentHTML('beforeend', `<label><input type="radio" name="day" value="${DN[dd.getDay()]} ${mo} ${dd.getDate()}" ${added ? '' : 'checked'}><span>${DN[dd.getDay()]}<b>${dd.getDate()}</b>${mo}</span></label>`);
    added++;
  }
  const knownReasons = $$('.rchip').map(c => c.dataset.reason);
  function setReason(r) {
    state.reason = r || '';
    $$('.rchip').forEach(c => c.classList.toggle('is-on', c.dataset.reason === r));
    $('#urgentNote').hidden = r !== 'New injury / possible fracture';
    updateSummary();
  }
  $$('.rchip').forEach(c => c.addEventListener('click', () => setReason(c.dataset.reason)));
  form.addEventListener('change', updateSummary);
  function updateSummary() {
    const b = []; if (state.reason) b.push(state.reason);
    const a = $$('input[name="addon"]:checked', form).length; if (a) b.push(`+${a} add-on${a > 1 ? 's' : ''}`);
    if (state.step >= 2) { b.push(form.office.value); const d = $('input[name="day"]:checked', form); if (d) b.push(d.value); }
    $('#summaryV').textContent = b.length ? b.join(' · ') : 'Choose a reason to start';
  }
  function goStep(n) {
    state.step = n;
    $$('.dstep', form).forEach(s => s.classList.toggle('is-on', +s.dataset.step === n));
    $$('.drawer__steps span').forEach((s, i) => s.classList.toggle('is-on', i < n));
    $('#drawerProg').style.width = Math.min(100, n * 33.4) + '%';
    backBtn.hidden = n === 1 || n === 4;
    nextBtn.innerHTML = n === 3 ? '<span>Request appointment</span><i class="ph ph-check"></i>' : n === 4 ? '<span>Done</span>' : '<span>Continue</span><i class="ph ph-arrow-right"></i>';
    $('#summary').style.display = n === 4 ? 'none' : '';
    $('.drawer__body').scrollTop = 0; updateSummary();
  }
  function validField(inp) {
    const w = inp.closest('.fl'); const v = inp.value.trim(); let ok = true;
    if (inp.name === 'name') ok = v.length >= 2; else if (inp.name === 'phone') ok = v.replace(/\D/g, '').length >= 10; else if (inp.name === 'email') ok = !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); else return true;
    w.classList.toggle('is-valid', ok && !!v); return ok;
  }
  ['fName', 'fPhone', 'fEmail'].forEach(id => { const el = $('#' + id); el.addEventListener('input', () => { el.closest('.fl').classList.remove('is-error'); validField(el); }); el.addEventListener('blur', () => { if (el.value && !validField(el)) el.closest('.fl').classList.add('is-error'); }); });
  $('#fPhone').addEventListener('input', e => { const n = e.target.value.replace(/\D/g, '').slice(0, 10); e.target.value = n.length > 6 ? `(${n.slice(0, 3)}) ${n.slice(3, 6)}-${n.slice(6)}` : n.length > 3 ? `(${n.slice(0, 3)}) ${n.slice(3)}` : n; validField(e.target); });
  const shake = el => { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); };
  nextBtn.addEventListener('click', () => {
    if (state.step === 1) { if (!state.reason) { shake($('#reasonGrid')); $('#summaryV').textContent = 'Please choose a reason'; return; } goStep(2); }
    else if (state.step === 2) goStep(3);
    else if (state.step === 3) {
      let bad = null;
      ['fName', 'fPhone', 'fEmail'].forEach(id => { const el = $('#' + id); if (!validField(el) || (el.required && !el.value.trim())) { el.closest('.fl').classList.add('is-error'); bad = bad || el; } });
      if (bad) { bad.focus(); shake(bad.closest('.fl')); return; }
      const adds = $$('input[name="addon"]:checked', form).map(i => i.value);
      const first = form.name.value.trim().split(' ')[0]; $('#doneName').textContent = first ? ', ' + first : '';
      const rows = [['Reason', state.reason], ['Office', form.office.value], ['Preferred', `${$('input[name="day"]:checked', form).value} · ${form.time.value}`]];
      if (adds.length) rows.push(['Add-ons', adds.join(', ')]); if (form.insurance.value) rows.push(['Insurance', form.insurance.value]);
      $('#doneSum').innerHTML = rows.map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('');
      goStep(4);
    } else closeDrawer();
  });
  backBtn.addEventListener('click', () => goStep(Math.max(1, state.step - 1)));
  form.addEventListener('submit', e => { e.preventDefault(); nextBtn.click(); });
  function openDrawer(reason, office) {
    lastFocus = document.activeElement;
    if (state.step === 4) { form.reset(); $$('.fl').forEach(f => f.classList.remove('is-valid', 'is-error')); setReason(''); }
    if (reason) { setReason(knownReasons.includes(reason) ? reason : ''); if (!knownReasons.includes(reason)) { state.reason = reason; updateSummary(); } }
    if (office) { const r = $(`input[name="office"][value="${office}"]`, form); if (r) r.checked = true; }
    goStep(1);
    if (menu.classList.contains('is-open')) setMenu(false);
    drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false');
    if (lenis) lenis.stop(); document.body.style.overflow = 'hidden';
    setTimeout(() => $('.drawer__panel .iconbtn').focus(), 400);
  }
  function closeDrawer() {
    drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true');
    if (lenis) lenis.start(); document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-book]'); if (!b) return;
    e.preventDefault(); openDrawer(b.getAttribute('data-book') || null);
  });
  $$('[data-close-drawer]').forEach(b => b.addEventListener('click', closeDrawer));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (drawer.classList.contains('is-open')) closeDrawer(); else if (menu.classList.contains('is-open')) setMenu(false); }
    if (e.key === 'Tab' && drawer.classList.contains('is-open')) {
      const f = $$('button:not([hidden]), a, input, select, textarea', $('.drawer__panel')).filter(x => x.offsetParent !== null || ['radio', 'checkbox'].includes(x.type));
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Design notes ---------- */
  const notesBtn = $('#notesToggle');
  $$('[data-note]').forEach(sec => { const n = document.createElement('div'); n.className = 'note'; n.innerHTML = `<i class="ph-fill ph-lightbulb"></i><span><b>Why it’s here</b>${sec.dataset.note}</span>`; (sec.classList.contains('conds') ? $('.conds__pin', sec) : sec).appendChild(n); });
  function setNotes(on) { document.body.classList.toggle('show-notes', on); notesBtn.setAttribute('aria-pressed', String(on)); $('span', notesBtn).textContent = on ? 'Hide notes' : 'Why this layout?'; if (window.ScrollTrigger) ScrollTrigger.refresh(); }
  notesBtn.addEventListener('click', () => setNotes(!document.body.classList.contains('show-notes')));
  if (/[?&]notes=1/.test(location.search)) setNotes(true);

  /* ---------- Cursor + magnetic ---------- */
  const cur = $('#cursor'), curLbl = $('#cursorLabel');
  let cx = 0, cy = 0, px = 0, py = 0;
  if (fine && !reduce) {
    addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cur.classList.add('is-on'); });
    document.addEventListener('mouseleave', () => cur.classList.remove('is-on'));
    document.addEventListener('mouseover', e => {
      const row = e.target.closest('.trow');
      const hov = e.target.closest('a, button, select, label, summary');
      cur.classList.toggle('is-label', !!row); curLbl.textContent = row ? 'Book' : '';
      cur.classList.toggle('is-hover', !!hov && !row);
    });
    $$('.magnetic').forEach(el => {
      el.addEventListener('mousemove', e => { const r = el.getBoundingClientRect(); const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; el.style.transform = `translate(${x * .25}px, ${y * .3}px)`; });
      el.addEventListener('mouseleave', () => { el.style.transition = 'transform .6s cubic-bezier(.22,1,.36,1)'; el.style.transform = ''; setTimeout(() => el.style.transition = '', 600); });
    });
    (function loop() {
      cx += (mx - cx) * .2; cy += (my - cy) * .2; cur.style.transform = `translate(${cx}px, ${cy}px)`;
      fx += (mx - fx) * .12; fy += (my - fy) * .12; tf.style.left = (fx + 24) + 'px'; tf.style.top = (fy - 110) + 'px';
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- Motion ---------- */
  function heroIntro() {
    if (!window.gsap || reduce) return;
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hero__title .line__in', { yPercent: 115, duration: 1.3, stagger: .1 })
      .from('.hero__new, .hero__rot, .hero__lead, .hero__cta, .hero__trust', { y: 30, opacity: 0, duration: 1, stagger: .07 }, '-=1')
      .from('.scan__hud', { y: 60, opacity: 0, scale: .96, duration: 1.4 }, '-=1.1')
      .from('.foot-outline', { strokeDasharray: 1400, strokeDashoffset: 1400, duration: 2, ease: 'power2.inOut' }, '-=1.2')
      .from('.hs', { scale: 0, opacity: 0, duration: .6, stagger: .08, ease: 'back.out(2)' }, '-=1.2')
      .from('.scan__float', { y: 30, opacity: 0, duration: 1, stagger: .15 }, '-=.9')
      .from('.hero__ticker', { opacity: 0, duration: 1 }, '-=.8');
  }

  function scrollMotion() {
    if (!window.gsap || !window.ScrollTrigger || reduce) {
      track.addEventListener('scroll', () => { const m = track.scrollWidth - track.clientWidth; condProg(m > 0 ? track.scrollLeft / m : 0); }, { passive: true });
      return;
    }
    gsap.registerPlugin(ScrollTrigger);

    if (window.Lenis && !reduce) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    // generic reveals
    const groups = ['.mono', '.h2', '.lead', '.statement__sig', '.doc__stats > div', '.doc__cred li', '.doc__act', '.trow', '.journey__steps li', '.bring', '.ltab', '.loc__map', '.qa', '.faq__help', '.final__row', '.footer__grid > div', '.ins__in > *'];
    groups.forEach(sel => {
      const els = $$(sel).filter(el => !el.closest('.hero') && !el.closest('.drawer') && !el.closest('.menu'));
      if (!els.length) return;
      ScrollTrigger.batch(els, { start: 'top 90%', once: true, onEnter: b => gsap.from(b, { y: 40, opacity: 0, duration: 1, stagger: .08, ease: 'power3.out', clearProps: 'transform,opacity' }) });
    });

    // conditions: pinned horizontal scroll on desktop
    ScrollTrigger.matchMedia({
      '(min-width: 1081px)': function () {
        const dist = () => track.scrollWidth - innerWidth + 40;
        const tw = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.conds', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, onUpdate: s => condProg(s.progress) } });
        $$('.ccard__img img').forEach(img => gsap.fromTo(img, { xPercent: -5 }, { xPercent: 5, ease: 'none', scrollTrigger: { trigger: img.closest('.ccard'), containerAnimation: tw, start: 'left right', end: 'right left', scrub: true } }));
      },
      '(max-width: 1080px)': function () {
        const h = () => { const m = track.scrollWidth - track.clientWidth; condProg(m > 0 ? track.scrollLeft / m : 0); };
        track.addEventListener('scroll', h, { passive: true });
      }
    });

    // stacking cards scale down as the next one arrives
    const wc = $$('.wcard');
    wc.forEach((c, i) => { if (i === wc.length - 1) return; gsap.to(c, { scale: .92 + i * .015, ease: 'none', scrollTrigger: { trigger: wc[i + 1], start: 'top 85%', end: 'top 30%', scrub: true } }); });

    // parallax
    gsap.fromTo('.doc__img', { yPercent: -8 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.doc', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.final__media img', { yPercent: -15 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.final', start: 'top bottom', end: 'bottom top', scrub: true } });
    const onView = (sel, fn) => { const el = $(sel); if (!el) return; const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { fn(); io.disconnect(); } }, { threshold: .2 }); io.observe(el); };
    onView('.final__t', () => gsap.from('.final__t span', { yPercent: 60, opacity: 0, duration: 1.2, stagger: .12, ease: 'expo.out' }));
    gsap.to('#journeyFill', { width: '100%', ease: 'none', scrollTrigger: { trigger: '.journey__steps', start: 'top 85%', end: 'bottom 60%', scrub: true } });
    onView('.footer__word', () => gsap.from('.footer__word span', { yPercent: 100, opacity: 0, duration: 1.2, stagger: .05, ease: 'expo.out' }));
    gsap.to('.hero__glow--a', { y: 200, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    addEventListener('load', () => ScrollTrigger.refresh());
    if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
  }

  function boot() {
    scrollMotion();
    runLoader(heroIntro);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  // safety: never leave the loader up
  setTimeout(() => { if (loader && loader.isConnected) { loader.classList.add('is-done'); setTimeout(() => loader.remove(), 1200); } }, 4000);
})();
