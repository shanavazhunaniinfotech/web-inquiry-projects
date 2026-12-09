/* VTH Thank You Spin · Version 2 (editorial) · client experience (design preview)
   Demo codes are handled in the browser so the client can try every state. */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- prize data (order = wheel order, clockwise from top) ---------- */
  const PRIZES = [
    { n: '£10 Learning Credit', l1: '£10', l2: 'Credit', d: '£10 credited towards any VTH course or session.', cat: 'credit', ic: 'coins', use: '12 months', how: 'Added to your account' },
    { n: 'Free 1:1 Coaching Session', l1: '1:1', l2: 'Coaching', d: 'A complimentary 45-minute one-to-one coaching call with a VTH specialist.', cat: 'learn', ic: 'chats-circle', use: '6 months', how: 'We book it with you' },
    { n: '5% Off Your Next Course', l1: '5% Off', l2: 'Next course', d: '5% discount applied to your next course booking.', cat: 'credit', ic: 'percent', use: '12 months', how: 'Applied at booking' },
    { n: 'Priority Booking', l1: 'Priority', l2: 'Booking', d: 'First access to new cohort dates for the next 6 months.', cat: 'perk', ic: 'lightning', use: '6 months', how: 'Switched on for you' },
    { n: '£25 Learning Credit', l1: '£25', l2: 'Credit', d: '£25 credited towards any VTH course or session.', cat: 'credit', ic: 'wallet', use: '12 months', how: 'Added to your account' },
    { n: 'Free Course Upgrade', l1: 'Upgrade', l2: 'Your course', d: 'Upgrade your next course to the premium tier at no cost.', cat: 'learn', ic: 'arrow-circle-up', use: '12 months', how: 'Applied at booking' },
    { n: 'Free Face-to-Face Session', l1: 'In person', l2: 'Session', d: 'A complimentary in-person session with a VTH specialist.', cat: 'learn', ic: 'users-three', use: '6 months', how: 'We book it with you' },
    { n: 'Bonus Learning Credits', l1: 'Bonus', l2: 'Credits', d: 'Surprise bonus credits added to your VTH account.', cat: 'credit', ic: 'sparkle', use: '12 months', how: 'Added to your account' },
    { n: 'Webinar VIP Pass', l1: 'VIP Pass', l2: 'Webinar', d: 'VIP access to VTH’s next live expert webinar, with a front-row Q&A seat.', cat: 'perk', ic: 'ticket', use: 'Next webinar', how: 'We email your invite' },
    { n: 'Free Certificate Print', l1: 'Framed', l2: 'Certificate', d: 'A framed, printed certificate for your next course completion.', cat: 'perk', ic: 'certificate', use: '12 months', how: 'Posted to you' },
    { n: '£50 Learning Credit', l1: '£50', l2: 'Credit', d: '£50 credited towards any VTH course or session.', cat: 'credit', ic: 'currency-gbp', use: '12 months', how: 'Added to your account' },
    { n: 'Extra Course Seat', l1: '+1 Seat', l2: 'Extra learner', d: 'An extra learner seat on your next course booking, free of charge.', cat: 'learn', ic: 'user-plus', use: '12 months', how: 'Applied at booking' }
  ];
  const CAT = { credit: 'Learning credit', learn: 'Learning & coaching', perk: 'VIP perk' };
  // segment skins: [fill, text, accent]
  const SKINS = [
    ['#192ac1', '#ffffff', '#ffb900'],
    ['#eef0ff', '#192ac1', '#192ac1'],
    ['#ffb900', '#0a0f3c', '#0a0f3c'],
    ['#fff7e0', '#8a5a00', '#d18f00'],
    ['#eb3939', '#ffffff', '#ffe27a'],
    ['#ffeaea', '#b42323', '#eb3939']
  ];
  const CARD = { credit: ['#192ac1', '#eef0ff'], learn: ['#eb3939', '#ffeeec'], perk: ['#d18f00', '#fff4d6'] };
  const SEG = 360 / PRIZES.length;

  /* ---------- demo code book ---------- */
  const CODES = {
    'VTH-7K2M-9QXA-W4TC': { name: 'Sarah', spins: 2 },
    'VTH-R8PL-2MNE-6VKD': { name: 'James', spins: 1 },
    'VTH-USED-0000-2026': { status: 'used' },
    'VTH-EXPD-0000-2026': { status: 'expired' }
  };
  const KEY = 'vthSpin:';

  /* ---------- elements ---------- */
  const codeCard = $('#codeCard'), form = $('#codeForm'), input = $('#codeInput'), field = $('#codeField');
  const meter = $('.code-meter'), msg = $('#codeMsg'), unlockBtn = $('#unlockBtn');
  const stage = $('#stage'), wheel = $('#wheel'), svg = $('#wheelSvg'), hub = $('#hub'), pointer = $('#pointer');
  const chip = $('#stageChip span'), chipIc = $('#stageChip i');
  const resModal = $('#resModal'), resCard = $('#resCard'), sheet = $('#sheet'), staffSheet = $('#staffSheet');
  const mbar = $('#mbar'), toastEl = $('#toast'), sr = $('#sr');

  let S = null;            // active code session
  let rot = 0;             // wheel rotation (deg)
  let spinning = false;
  let wrong = 0, lockUntil = 0;
  let sound = localStorage.getItem('vthSpinSound') !== 'off';

  /* ---------- wheel build ---------- */
  const NS = 'http://www.w3.org/2000/svg';
  const pt = (r, a) => [r * Math.sin(a * Math.PI / 180), -r * Math.cos(a * Math.PI / 180)];
  function el(tag, attrs, parent) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent && parent.appendChild(e); return e; }

  function buildWheel() {
    const R = 250;
    const defs = el('defs', {}, svg);
    const g1 = el('radialGradient', { id: 'shade', cx: '0', cy: '0', r: '250', gradientUnits: 'userSpaceOnUse' }, defs);
    el('stop', { offset: '.55', 'stop-color': '#000', 'stop-opacity': '0' }, g1);
    el('stop', { offset: '1', 'stop-color': '#0a0f3c', 'stop-opacity': '.06' }, g1);
    PRIZES.forEach((p, i) => {
      const [fill, tx, acc] = SKINS[i % SKINS.length];
      const a0 = i * SEG, a1 = a0 + SEG, c = a0 + SEG / 2;
      const g = el('g', { class: 'seg', 'data-i': i, tabindex: '-1' }, svg);
      const [x0, y0] = pt(R, a0), [x1, y1] = pt(R, a1);
      el('path', { class: 'seg-p', d: `M0 0 L${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1}Z`, fill, stroke: '#ffffff', 'stroke-width': '3' }, g);
      const right = c < 180;
      const lab = el('g', { transform: `rotate(${c}) translate(0 -142) rotate(${right ? -90 : 90})` }, g);
      const t1 = el('text', { class: 'seg-l1', x: '0', y: '-2', 'text-anchor': 'middle', fill: tx }, lab); t1.textContent = p.l1;
      const t2 = el('text', { class: 'seg-l2', x: '0', y: '16', 'text-anchor': 'middle', fill: tx, 'fill-opacity': '.85' }, lab); t2.textContent = p.l2;
      const ic = el('g', { transform: `rotate(${c}) translate(0 -214) rotate(${right ? -90 : 90})` }, g);
      const light = tx !== '#ffffff';
      el('circle', { r: '17', fill: light ? '#ffffff' : acc, 'fill-opacity': light ? '.9' : '.25' }, ic);
      const fo = el('foreignObject', { x: '-12', y: '-12', width: '24', height: '24' }, ic);
      const span = document.createElement('i');
      span.className = `ph-fill ph-${p.ic}`;
      span.style.cssText = `display:block;font-size:20px;line-height:24px;text-align:center;color:${light ? acc : tx}`;
      fo.appendChild(span);
    });
    el('circle', { r: '250', fill: 'url(#shade)', 'pointer-events': 'none' }, svg);
    // bulbs
    const bulbs = $('#bulbs');
    for (let i = 0; i < 24; i++) {
      const a = i * 15 * Math.PI / 180, b = document.createElement('i');
      b.style.left = (50 + 47.6 * Math.sin(a)) + '%';
      b.style.top = (50 - 47.6 * Math.cos(a)) + '%';
      bulbs.appendChild(b);
    }
  }

  /* ---------- prize grid ---------- */
  function buildGrid() {
    const grid = $('#prizeGrid');
    grid.innerHTML = PRIZES.map((p, i) => {
      const [c, cb] = CARD[p.cat];
      return `<button class="prize rv" type="button" data-i="${i}" data-cat="${p.cat}" style="--c:${c};--cb:${cb}">
        <span class="p-top"><span class="p-ic"><i class="ph-fill ph-${p.ic}" aria-hidden="true"></i></span><span class="p-odds">1 in 12</span></span>
        <h3>${p.n}</h3>
        <p>${p.d}</p>
        <span class="p-foot"><span>${CAT[p.cat]}</span><span class="p-go"><i class="ph-bold ph-arrow-up-right" aria-hidden="true"></i></span></span>
      </button>`;
    }).join('');
    grid.addEventListener('click', e => { const b = e.target.closest('.prize'); b && openSheet(+b.dataset.i); });
    const glider = $('.f-glider');
    const glide = () => { const b = $('.filters button[aria-selected="true"]'); if (b && glider) { glider.style.width = b.offsetWidth + 'px'; glider.style.transform = `translateX(${b.offsetLeft}px)`; } };
    glide(); addEventListener('resize', glide); document.fonts && document.fonts.ready.then(glide);
    $$('.filters button').forEach(b => b.addEventListener('click', () => {
      $$('.filters button').forEach(x => x.setAttribute('aria-selected', x === b));
      glide();
      const f = b.dataset.f;
      $$('.prize', grid).forEach(card => card.classList.toggle('hide', f !== 'all' && card.dataset.cat !== f));
    }));
  }

  /* ---------- sheet ---------- */
  let lastFocus = null;
  function openSheet(i) {
    const p = PRIZES[i], [c] = CARD[p.cat];
    $('#shTop').style.setProperty('--c', c); $('#shIc').style.setProperty('--c', c);
    $('#shIc').innerHTML = `<i class="ph-fill ph-${p.ic}" aria-hidden="true"></i>`;
    $('#shCat').textContent = CAT[p.cat];
    $('#shT').textContent = p.n;
    $('#shD').textContent = p.d;
    $('#shUse').textContent = p.use;
    $('#shHow').textContent = p.how;
    show(sheet);
  }
  function show(m) { lastFocus = document.activeElement; m.hidden = false; document.body.style.overflow = 'hidden'; setTimeout(() => ($('.x', m) || $('button', m)).focus({ preventScroll: true }), 50); }
  function hide(m) { m.hidden = true; if (resModal.hidden && sheet.hidden && staffSheet.hidden) document.body.style.overflow = ''; lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true }); }
  $$('[data-close-sheet]').forEach(b => b.addEventListener('click', () => { hide(sheet); hide(staffSheet); }));
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!sheet.hidden) hide(sheet);
    if (!staffSheet.hidden) hide(staffSheet);
    if (!resModal.hidden && resCard.classList.contains('is-voucher')) hide(resModal);
  });
  svg.addEventListener('click', e => { const g = e.target.closest('.seg'); if (g && !spinning) openSheet(+g.dataset.i); });
  $('#staffLink').addEventListener('click', e => { e.preventDefault(); show(staffSheet); });

  /* ---------- code input ---------- */
  function clean(v) {
    let s = v.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (s.startsWith('VTH') && s.length > 12) s = s.slice(3);
    return s.replace(/O/g, '0').replace(/I/g, '1').slice(0, 12);
  }
  function fmt(raw) { return raw.replace(/(.{4})(?=.)/g, '$1–'); }
  function setCode(v) {
    const raw = clean(v);
    input.value = fmt(raw);
    const bars = $$('i', meter);
    bars.forEach((b, i) => b.style.setProperty('--p', Math.max(0, Math.min(1, (raw.length - i * 4) / 4))));
    meter.classList.toggle('full', raw.length === 12);
    field.classList.remove('bad');
    field.classList.toggle('good', raw.length === 12);
    return raw;
  }
  input.addEventListener('input', () => {
    const before = input.value.toUpperCase();
    setCode(input.value);
    if (/[OI]/.test(before.replace(/^VTH/, ''))) tip('We swapped O for 0 and I for 1, since codes never use those letters.');
    if (!msg.hidden && !msg.classList.contains('lock')) msg.hidden = true;
  });
  $('#pasteBtn').addEventListener('click', async () => {
    try { const t = await navigator.clipboard.readText(); setCode(t); input.focus(); } catch { input.focus(); tip('Press and hold in the box to paste your code.'); }
  });
  $$('.demo button').forEach(b => b.addEventListener('click', () => { setCode(b.dataset.demo); input.focus({ preventScroll: true }); }));

  function showMsg(kind, title, body, icon) {
    msg.className = 'msg' + (kind === 'warn' ? ' warn' : '') + (kind === 'lock' ? ' warn lock' : '');
    msg.innerHTML = `<i class="ph-bold ph-${icon}" aria-hidden="true"></i><div><b>${title}</b>${body}</div>`;
    msg.hidden = false;
  }
  function bad() { field.classList.remove('bad'); void field.offsetWidth; field.classList.add('bad'); }

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (Date.now() < lockUntil) return;
    const raw = clean(input.value);
    if (raw.length < 12) {
      bad();
      showMsg('warn', 'Nearly there', `Your code has 12 letters and numbers. You’ve entered ${raw.length}.`, 'info');
      input.focus(); return;
    }
    const code = 'VTH-' + fmt(raw).replace(/–/g, '-');
    unlockBtn.classList.add('loading'); unlockBtn.disabled = true; msg.hidden = true;
    setTimeout(() => {
      unlockBtn.classList.remove('loading'); unlockBtn.disabled = false;
      const rec = CODES[code];
      if (!rec) return wrongCode();
      if (rec.status === 'used') { bad(); return showMsg('err', 'This code has already been used', 'Each code can only be used once. If you think this is a mistake, your VTH contact can check it for you.', 'seal-warning'); }
      if (rec.status === 'expired') { bad(); return showMsg('warn', 'This code expired on 2 December', 'Codes last 14 days. Ask your VTH contact and they’ll happily send you a fresh one.', 'hourglass-low'); }
      wrong = 0;
      start(code, rec);
    }, 850);
  });

  function wrongCode() {
    wrong++; bad();
    const left = 5 - wrong;
    if (left <= 0) {
      lockUntil = Date.now() + 30000; wrong = 0; unlockBtn.disabled = true;
      const tick = () => {
        const s = Math.ceil((lockUntil - Date.now()) / 1000);
        if (s <= 0) { unlockBtn.disabled = false; msg.hidden = true; return; }
        showMsg('lock', 'Let’s take a short pause', `Too many tries for now. You can try again in ${s} seconds.`, 'timer');
        setTimeout(tick, 1000);
      };
      return tick();
    }
    showMsg('err', 'We couldn’t find that code', `Check for typos, or ask your VTH contact to confirm it.${wrong >= 3 ? ` <br>${left} ${left === 1 ? 'try' : 'tries'} left before a short pause.` : ''}`, 'question');
  }

  /* ---------- session ---------- */
  function save() { if (S) { localStorage.setItem(KEY + S.code, JSON.stringify(S)); localStorage.setItem(KEY + 'last', S.code); } }
  function load(code) { try { return JSON.parse(localStorage.getItem(KEY + code)); } catch { return null; } }

  function start(code, rec) {
    const prev = load(code);
    S = prev || { code, name: rec.name, total: rec.spins, used: 0, status: 'ready', prize: null, first: null, ref: null, date: null };
    $$('[data-name]').forEach(n => (n.textContent = S.name));
    $$('[data-initial]').forEach(n => (n.textContent = S.name.charAt(0)));
    if (S.status === 'done') { toDone(false); toast('check-circle', `Welcome back, ${S.name}. Your prize is already claimed.`); return; }
    if (S.status === 'decide') {
      setReady(false);
      toast('floppy-disk', `Welcome back, ${S.name}! Your prize was saved. Pick up where you left off.`);
      setTimeout(() => { markWin(S.prize); openResult(); }, 500);
      return;
    }
    setReady(true);
  }

  function setReady(scroll) {
    codeCard.dataset.state = 'ready';
    stage.dataset.state = 'ready';
    hub.disabled = false; hub.setAttribute('aria-label', 'Spin the wheel');
    wheel.classList.remove('dim'); $$('.seg-win').forEach(s => s.classList.remove('seg-win'));
    $$('.orbit li.on').forEach(li => li.classList.remove('on'));
    const left = S.total - S.used;
    chipIc.className = 'ph-bold ph-lock-simple-open';
    chip.textContent = `Unlocked · ${left} ${left === 1 ? 'spin' : 'spins'} left`;
    $('#spinsLeft .pips').innerHTML = Array.from({ length: S.total }, (_, i) => `<i class="${i < S.used ? 'used' : ''}"></i>`).join('');
    $('#spinsLeft .sl-txt').textContent = S.total === 1 ? '1 spin on this code' : (S.used ? 'Last spin: this one is final' : '2 spins on this code');
    $('#ruleTxt').textContent = S.total === 1 ? 'Your prize is picked the moment the wheel stops. Every slice is a prize!' : (S.used ? `This spin replaces your ${S.first ? S.first : 'first prize'}. Whatever you land on is yours.` : 'After your first spin you can keep your prize or spin again. A second spin replaces the first prize.');
    $('#readyTxt').innerHTML = S.used ? 'Here goes your <strong>second spin</strong>. Fingers crossed!' : 'Your wheel is unlocked. Press <strong>Spin</strong> in the middle of the wheel. Good luck!';
    say(`Code verified. Welcome ${S.name}. Your wheel is unlocked.`);
    if (scroll) setTimeout(() => $('#wheelBox').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' }), 350);
    watchBar();
  }

  /* ---------- mobile bar ---------- */
  let io = null, hubVisible = true;
  function watchBar() {
    if (io) return;
    io = new IntersectionObserver(([en]) => { hubVisible = en.isIntersecting; syncBar(); }, { threshold: .35 });
    io.observe($('#wheelBox'));
  }
  function syncBar() {
    const on = stage.dataset.state === 'ready' && !hubVisible;
    mbar.classList.toggle('on', on); mbar.setAttribute('aria-hidden', !on);
    $('#spinBtn3').tabIndex = on ? 0 : -1;
  }

  /* ---------- audio ---------- */
  let ac = null;
  function audio() { if (!sound) return null; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; } catch { return null; } }
  function click(speed) {
    const a = audio(); if (!a) return;
    const o = a.createOscillator(), g = a.createGain();
    o.type = 'triangle'; o.frequency.value = 1500 + speed * 900;
    g.gain.setValueAtTime(.06, a.currentTime); g.gain.exponentialRampToValueAtTime(.0001, a.currentTime + .045);
    o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + .05);
  }
  function chime() {
    const a = audio(); if (!a) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + i * .1;
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.12, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .6);
      o.connect(g).connect(a.destination); o.start(t); o.stop(t + .65);
    });
  }
  const sndBtn = $('#sndBtn');
  function syncSnd() { sndBtn.setAttribute('aria-pressed', sound); sndBtn.setAttribute('aria-label', sound ? 'Sound on' : 'Sound off'); sndBtn.innerHTML = `<i class="ph-bold ph-speaker-${sound ? 'high' : 'slash'}" aria-hidden="true"></i>`; }
  sndBtn.addEventListener('click', () => { sound = !sound; localStorage.setItem('vthSpinSound', sound ? 'on' : 'off'); syncSnd(); });

  /* ---------- spin ---------- */
  function spin() {
    if (!S || S.status !== 'ready' || spinning) return;
    if (!hubVisible) {
      $('#wheelBox').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
      setTimeout(spin2, 550); return;
    }
    spin2();
  }
  function spin2() {
    if (spinning) return;
    spinning = true; audio();
    stage.dataset.state = 'spinning'; syncBar();
    hub.disabled = true;
    chipIc.className = 'ph-bold ph-spinner-gap'; chip.textContent = 'Spinning… good luck!';
    say('Spinning');
    let idx = Math.floor(Math.random() * PRIZES.length);
    if (S.prize != null && idx === S.prize) idx = (idx + 1 + Math.floor(Math.random() * 10)) % PRIZES.length;
    const c = idx * SEG + SEG / 2;
    const jitter = (Math.random() - .5) * (SEG - 8);
    const delta = (((360 - c - (rot % 360)) % 360) + 360) % 360;
    const from = rot, to = rot + 360 * (reduced ? 1 : 6) + delta + jitter;
    const wind = reduced ? 0 : 340, dur = reduced ? 900 : 5600;
    const t0 = performance.now();
    let lastSeg = Math.floor(from / SEG);
    const frame = now => {
      const t = now - t0;
      let r;
      if (t < wind) { const k = t / wind; r = from - 9 * Math.sin(k * Math.PI / 2); }
      else {
        const k = Math.min(1, (t - wind) / dur);
        const e = 1 - Math.pow(1 - k, 4.2);
        r = (from - 9) + (to - from + 9) * e;
      }
      wheel.style.transform = `rotate(${r}deg)`;
      const sNow = Math.floor((r + 0.0001) / SEG);
      if (sNow !== lastSeg && t >= wind) {
        lastSeg = sNow;
        const speed = Math.max(0, 1 - (t - wind) / dur);
        pointer.style.setProperty('--kick', `${-14 - speed * 12}deg`);
        setTimeout(() => pointer.style.setProperty('--kick', '0deg'), 60);
        click(speed);
        if (navigator.vibrate && speed < .5) navigator.vibrate(4);
      }
      if (t < wind + dur) requestAnimationFrame(frame);
      else { rot = to; done(idx); }
    };
    requestAnimationFrame(frame);
  }

  function markWin(idx) {
    $$('.seg-win').forEach(s => s.classList.remove('seg-win'));
    const g = $(`.seg[data-i="${idx}"]`, svg); g && g.classList.add('seg-win');
    wheel.classList.add('dim');
    stage.dataset.state = 'won';
    chipIc.className = 'ph-fill ph-confetti'; chip.textContent = PRIZES[idx].n;
    $$('.orbit li').forEach(li => li.classList.toggle('on', +li.dataset.i === idx));
  }
  function done(idx) {
    spinning = false;
    if (S.prize != null && S.used >= 1) S.first = PRIZES[S.prize].n;
    S.used++; S.prize = idx; S.status = 'decide'; S.ref = 'REF-' + rand(8);
    save();
    markWin(idx);
    stage.classList.remove('flash'); void stage.offsetWidth; stage.classList.add('flash');
    chime(); if (navigator.vibrate) navigator.vibrate([20, 40, 30]);
    confetti(220);
    say(`You won ${PRIZES[idx].n}`);
    setTimeout(openResult, reduced ? 200 : 750);
  }
  const rand = n => Array.from({ length: n }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)]).join('');

  /* ---------- result modal ---------- */
  function openResult() {
    const p = PRIZES[S.prize], [c] = CARD[p.cat], left = S.total - S.used;
    resCard.classList.remove('is-voucher');
    $('#winTop').style.setProperty('--c', c); $('#winIc').style.setProperty('--c', c);
    $('#winIc').innerHTML = `<i class="ph-fill ph-${p.ic}" aria-hidden="true"></i>`;
    $('#winK').textContent = S.first ? `Second spin, ${S.name}!` : `Congratulations, ${S.name}!`;
    $('#resTitle').textContent = p.n;
    $('#winD').textContent = p.d;
    $('#refCode').textContent = S.ref;
    $('#firstPrize').hidden = !S.first;
    if (S.first) $('#firstName').textContent = S.first;
    const canAgain = left > 0;
    $('#againBtn').hidden = !canAgain;
    $('#choiceBox').hidden = !canAgain;
    $('#acceptBtn span').textContent = canAgain ? 'Accept this prize' : 'Claim my prize';
    show(resModal);
    setTimeout(() => $('#acceptBtn').focus({ preventScroll: true }), 80);
  }
  $('#acceptBtn').addEventListener('click', () => {
    S.status = 'done'; S.date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    save(); toDone(true);
  });
  $('#againBtn').addEventListener('click', () => {
    S.status = 'ready'; save();
    hide(resModal);
    setReady(false);
    setTimeout(spin, 450);
  });
  $('#copyRef').addEventListener('click', async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(S.ref); } catch {}
    b.classList.add('ok'); b.querySelector('span').textContent = 'Copied'; b.querySelector('i').className = 'ph-bold ph-check';
    setTimeout(() => { b.classList.remove('ok'); b.querySelector('span').textContent = 'Copy'; b.querySelector('i').className = 'ph-bold ph-copy'; }, 1800);
  });
  $$('[data-close-res]').forEach(b => b.addEventListener('click', () => {
    if (S && S.status === 'decide') { toast('floppy-disk', 'Your prize is saved. Choose to accept it or spin again.'); return; }
    hide(resModal);
  }));
  $('#printBtn').addEventListener('click', () => window.print());
  $('#viewVoucher').addEventListener('click', () => { fillVoucher(); resCard.classList.add('is-voucher'); show(resModal); });

  function fillVoucher() {
    const p = PRIZES[S.prize];
    $('#vIc').style.background = CARD[p.cat][0];
    $('#vIc').innerHTML = `<i class="ph-fill ph-${p.ic}" aria-hidden="true"></i>`;
    $('#vT').textContent = p.n; $('#vD').textContent = p.d;
    $('#vRef').textContent = S.ref; $('#vDate').textContent = S.date || '';
  }
  function toDone(celebrate) {
    fillVoucher();
    $$('[data-prize-name]').forEach(n => (n.textContent = PRIZES[S.prize].n));
    codeCard.dataset.state = 'done';
    markWin(S.prize);
    stage.dataset.state = 'done';
    chipIc.className = 'ph-fill ph-check-circle'; chip.textContent = 'Prize claimed';
    hub.disabled = true; syncBar();
    if (celebrate) { resCard.classList.add('is-voucher'); if (resModal.hidden) show(resModal); confetti(120); say('Prize claimed. Your voucher is ready.'); }
  }

  /* ---------- reset ---------- */
  $$('[data-reset]').forEach(b => b.addEventListener('click', () => {
    Object.keys(localStorage).filter(k => k.startsWith(KEY)).forEach(k => localStorage.removeItem(k));
    S = null; hide(resModal);
    codeCard.dataset.state = 'enter'; stage.dataset.state = 'locked';
    wheel.classList.remove('dim'); $$('.seg-win').forEach(s => s.classList.remove('seg-win'));
    $$('.orbit li.on').forEach(li => li.classList.remove('on'));
    hub.disabled = true; chipIc.className = 'ph-bold ph-lock-simple'; chip.textContent = 'Locked · enter your code';
    setCode(''); msg.hidden = true; syncBar();
    $('#top').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    setTimeout(() => input.focus({ preventScroll: true }), 500);
  }));

  [hub, $('#spinBtn2'), $('#spinBtn3')].forEach(b => b.addEventListener('click', spin));

  /* ---------- toast / sr ---------- */
  let tt;
  function toast(icon, text) { toastEl.innerHTML = `<i class="ph-fill ph-${icon}" aria-hidden="true"></i><span>${text}</span>`; toastEl.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('on'), 4200); }
  function tip(text) { toast('lightbulb', text); }
  function say(t) { sr.textContent = ''; setTimeout(() => (sr.textContent = t), 30); }

  /* ---------- confetti ---------- */
  const cv = $('#confetti'), cx = cv.getContext('2d');
  let parts = [], raf = 0;
  function confetti(n) {
    if (reduced) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cols = ['#192ac1', '#eb3939', '#ffb900', '#ffd24d', '#ffffff', '#4ce3a6'];
    const ox = innerWidth / 2, oy = innerHeight * .42;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, v = 6 + Math.random() * 11;
      parts.push({ x: ox, y: oy, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 7, w: 6 + Math.random() * 8, h: 4 + Math.random() * 7, r: Math.random() * 6, vr: (Math.random() - .5) * .35, c: cols[i % cols.length], s: Math.random() < .25, life: 0 });
    }
    if (!raf) raf = requestAnimationFrame(drawC);
  }
  function drawC() {
    cx.clearRect(0, 0, innerWidth, innerHeight);
    parts.forEach(p => {
      p.life++; p.vy += .32; p.vx *= .985; p.vy *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.globalAlpha = Math.max(0, 1 - p.life / 190);
      cx.fillStyle = p.c;
      if (p.s) { cx.beginPath(); cx.arc(0, 0, p.w / 2.6, 0, Math.PI * 2); cx.fill(); }
      else cx.fillRect(-p.w / 2, -p.h / 2 * Math.abs(Math.cos(p.life / 6)), p.w, p.h * Math.abs(Math.cos(p.life / 6)) + 1);
      cx.restore();
    });
    parts = parts.filter(p => p.life < 190 && p.y < innerHeight + 40);
    raf = parts.length ? requestAnimationFrame(drawC) : (cx.clearRect(0, 0, innerWidth, innerHeight), 0);
  }

  /* ---------- page polish ---------- */
  const hdr = $('#hdr');
  addEventListener('scroll', () => hdr.classList.toggle('scrolled', scrollY > 8), { passive: true });
  const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), { threshold: .12 });
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const b = e.target, end = +b.dataset.count, t0 = performance.now();
    const step = n => { const k = Math.min(1, (n - t0) / 1400), v = Math.round(end * (1 - Math.pow(1 - k, 3))); b.textContent = v.toLocaleString('en-GB'); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step); cio.unobserve(b);
  }), { threshold: .6 });

  /* ---------- boot ---------- */
  buildWheel();
  buildGrid();
  syncSnd();
  $$('.rv').forEach((r, i) => { r.style.transitionDelay = (i % 4) * 70 + 'ms'; rio.observe(r); });
  $$('[data-count]').forEach(b => cio.observe(b));
  // returning visitor with an unfinished prize: prefill their code (fixes the "code already used" dead end)
  const last = localStorage.getItem(KEY + 'last'), lastS = last && load(last);
  if (lastS && lastS.status === 'decide') {
    setCode(last);
    setTimeout(() => toast('floppy-disk', `Welcome back, ${lastS.name}! Your prize is saved. Press Unlock to carry on.`), 700);
  } else if (lastS && lastS.status === 'done') {
    setCode(last);
  }
})();
