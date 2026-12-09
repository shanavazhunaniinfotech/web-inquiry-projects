/* Heaton MOT & Services – homepage concept */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const U = id => `https://images.unsplash.com/photo-${id}?w=200&h=200&q=60&auto=format&fit=crop`;

  /* ---------- data (prices are placeholders, editable in the admin panel) ---------- */
  const S = {
    mot:      { n: 'MOT test', p: 39, d: 'Free re-test included', img: U('1613214149922-f1809c99b414') },
    full:     { n: 'Full service', p: 199, d: 'Oil, filters & 60+ checks', img: U('1487754180451-c456f719a1fc') },
    interim:  { n: 'Interim service', p: 129, d: 'Oil & filter + safety checks', img: U('1625047509248-ec889cbff17f') },
    combo:    { n: 'MOT + Full service', p: 225, d: 'Combo · you save £13', img: U('1504222490345-c075b6008014') },
    clutch:   { n: 'Clutch replacement', p: 395, d: 'From price · confirmed by reg', img: U('1619642751034-765dfdf7c58e') },
    belt:     { n: 'Timing belt', p: 299, d: 'Belt, tensioner & water pump', img: U('1486262715619-67b85e0b08d3') },
    chain:    { n: 'Timing chain', p: 595, d: 'Diagnosed before any work', img: U('1530046339160-ce3e530c7d2f') },
    wet:      { n: 'Wet belt replacement', p: 549, d: 'EcoBoost / PureTech', img: null, tag: 'WET' },
    wetcheck: { n: 'Wet belt inspection', p: 0, d: 'Free visual check', img: null, tag: 'CHK' },
    diag:     { n: 'Diagnostics', p: 49, d: 'Warning light scan & report', img: null, tag: 'OBD' },
    aircon:   { n: 'Air-con regas', p: 59, d: 'Cold air for summer', img: null, tag: 'A/C' },
    brakef:   { n: 'Brake fluid change', p: 45, d: 'Every 2 years', img: null, tag: 'BRK' },
    wipers:   { n: 'Wiper blades fitted', p: 22, d: 'Front pair', img: null, tag: 'WIP' },
    winter:   { n: 'Winter safety check', p: 0, d: 'Battery, tyres, lights', img: null, tag: 'WIN' }
  };
  const UPSELLS = [
    ['aircon', '❄️'], ['brakef', '🛑'], ['wipers', '🌧️'], ['winter', '🔋'], ['diag', '🔧'], ['mot', '✅']
  ];
  const PICK = ['mot', 'full', 'interim', 'combo', 'clutch', 'belt', 'chain', 'wet', 'diag'];
  const COMBO_SAVE = S.mot.p + S.full.p - S.combo.p;

  const state = { items: [], reg: '', collect: false, date: null, slot: null };
  try { Object.assign(state, JSON.parse(localStorage.getItem('heatonBk') || '{}'), { date: null, slot: null }); } catch (e) {}
  const save = () => { try { localStorage.setItem('heatonBk', JSON.stringify({ items: state.items, reg: state.reg, collect: state.collect })); } catch (e) {} };
  const gbp = n => n === 0 ? 'Free' : '£' + n;
  const total = () => state.items.reduce((a, id) => a + (S[id] ? S[id].p : 0), 0);

  /* ---------- toast ---------- */
  let tt;
  const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2600); };

  /* ---------- reg plates ---------- */
  const fmtReg = v => {
    v = (v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 7);
    if (/^[A-Z]{2}[0-9]{2}[A-Z]{1,3}$/.test(v)) v = v.slice(0, 4) + ' ' + v.slice(4);
    return v;
  };
  const plateInputs = ['#regInput', '#regInput2', '#bkReg', '#remReg'].map(s => $(s)).filter(Boolean);
  plateInputs.forEach(inp => inp.addEventListener('input', () => {
    const pos = inp.value.length; inp.value = fmtReg(inp.value);
    if (inp.id === 'bkReg') { state.reg = inp.value; save(); renderSummary(); renderCart(); }
  }));
  $$('.upper').forEach(i => i.addEventListener('input', () => i.value = fmtReg(i.value)));
  const setReg = r => { state.reg = fmtReg(r); plateInputs.forEach(i => { if (i !== document.activeElement) i.value = state.reg; }); save(); renderSummary(); renderCart(); };
  const validReg = r => r.replace(/\s/g, '').length >= 2;

  /* ---------- cart ---------- */
  const cart = $('#cart'), scrim = $('#scrim');
  const openCart = () => { cart.classList.add('is-on'); scrim.classList.add('is-on'); cart.setAttribute('aria-hidden', 'false'); lenis && lenis.stop(); setTimeout(() => $('#cartClose').focus(), 300); };
  const closeCart = () => { cart.classList.remove('is-on'); scrim.classList.remove('is-on'); cart.setAttribute('aria-hidden', 'true'); lenis && lenis.start(); };
  $('#bagBtn').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  scrim.addEventListener('click', closeCart);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); closeModal(); $('#notePop').hidden = true; } });

  function add(id, { open = true, quiet = false } = {}) {
    if (!S[id]) return;
    let msg = `${S[id].n} added to your booking`;
    if (state.items.includes(id)) { if (open) openCart(); return; }
    if (id === 'mot' && state.items.includes('combo')) { toast('Your combo already includes the MOT'); if (open) openCart(); return; }
    if (id === 'full' && state.items.includes('combo')) { toast('Your combo already includes the full service'); if (open) openCart(); return; }
    if (id === 'combo') state.items = state.items.filter(x => x !== 'mot' && x !== 'full' && x !== 'interim');
    if (id === 'full') state.items = state.items.filter(x => x !== 'interim');
    if (id === 'interim') state.items = state.items.filter(x => x !== 'full');
    state.items.push(id);
    if (state.items.includes('mot') && state.items.includes('full')) {
      state.items = state.items.filter(x => x !== 'mot' && x !== 'full'); state.items.unshift('combo');
      msg = `Combined into MOT + Full service – you save £${COMBO_SAVE}`;
    }
    if (id === 'wet') state.items = state.items.filter(x => x !== 'wetcheck');
    save(); renderAll();
    const b = $('#bagBtn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
    if (!quiet) toast(msg);
    if (open) openCart();
  }
  function remove(id) { state.items = state.items.filter(x => x !== id); save(); renderAll(); }

  $$('.add').forEach(btn => btn.addEventListener('click', () => {
    add(btn.dataset.id);
    const old = btn.innerHTML; btn.classList.add('is-added'); btn.textContent = '✓ Added';
    setTimeout(() => { btn.classList.remove('is-added'); btn.innerHTML = old; }, 1600);
  }));

  function renderCart() {
    $('#cartCar').textContent = state.reg ? `For ${state.reg}` : 'Add your reg at the next step';
    const list = $('#cartItems');
    if (!state.items.length) {
      list.innerHTML = `<li class="cart__empty"><strong>Nothing booked yet</strong>Start with an MOT – it's the most booked job in Bolton this week.</li>`;
    } else {
      list.innerHTML = state.items.map(id => {
        const s = S[id];
        const media = s.img ? `<img src="${s.img}" alt="">` : (s.tag || '');
        return `<li class="ci"><div class="ci__img">${media}</div><div class="ci__t"><strong>${s.n}</strong><small>${s.d}</small></div><div class="ci__p"><strong>${gbp(s.p)}</strong><button data-rm="${id}">Remove</button></div></li>`;
      }).join('');
    }
    $$('[data-rm]', list).forEach(b => b.addEventListener('click', () => remove(b.dataset.rm)));

    // smart upgrade
    const up = $('#cartUpgrade');
    const hasMot = state.items.includes('mot'), hasFull = state.items.includes('full'), hasInt = state.items.includes('interim');
    if ((hasMot || hasFull || hasInt) && !state.items.includes('combo')) {
      up.hidden = false;
      const extra = S.combo.p - total() + (state.items.filter(x => !['mot', 'full', 'interim'].includes(x)).reduce((a, x) => a + S[x].p, 0));
      up.innerHTML = `<div><strong>Upgrade to MOT + Full service</strong>${extra > 0 ? `Just £${extra} more` : 'Same visit'} · save £${COMBO_SAVE} vs booking separately</div><button class="btn btn--y" data-upg>Upgrade</button>`;
      $('[data-upg]', up).addEventListener('click', () => add('combo', { open: false }));
    } else up.hidden = true;

    // meter
    const fill = $('#meterFill'), mt = $('#meterText');
    if (state.items.includes('combo')) { fill.style.width = '100%'; mt.innerHTML = `<b>Nice – you're saving £${COMBO_SAVE}</b> with the MOT + service combo`; }
    else if (hasMot) { fill.style.width = '55%'; mt.innerHTML = `Add a full service and <b>save £${COMBO_SAVE}</b>`; }
    else if (hasFull || hasInt) { fill.style.width = '55%'; mt.innerHTML = `Add your MOT to the same visit and <b>save £${COMBO_SAVE}</b>`; }
    else if (state.items.length) { fill.style.width = '25%'; mt.innerHTML = `Is your MOT due soon? Add it and we do both in one visit`; }
    else { fill.style.width = '0'; mt.innerHTML = `Add an MOT and a service together to save £${COMBO_SAVE}`; }

    // upsells
    const ups = UPSELLS.filter(([id]) => !(id === 'mot' && (state.items.includes('combo') || state.items.includes('mot')))).slice(0, 4);
    $('#ups').innerHTML = ups.map(([id, ic]) => {
      const s = S[id], inn = state.items.includes(id);
      return `<div class="up ${inn ? 'is-in' : ''}"><span class="up__ic">${ic}</span><strong>${s.n}</strong><small>${s.d}</small><div class="up__f"><b>${gbp(s.p)}</b><button data-up="${id}" aria-label="${inn ? 'Remove' : 'Add'} ${s.n}">${inn ? '✓' : '+'}</button></div></div>`;
    }).join('');
    $$('[data-up]').forEach(b => b.addEventListener('click', () => state.items.includes(b.dataset.up) ? remove(b.dataset.up) : add(b.dataset.up, { open: false })));

    $('#cartCollect').checked = state.collect;
    $('#cartTot').textContent = '£' + total();
    const n = state.items.length, c = $('#bagCount');
    c.textContent = n; c.classList.toggle('is-on', n > 0);
    $('#cartGo').textContent = n ? 'Choose date & time →' : 'Browse services →';
  }
  $('#cartCollect').addEventListener('change', e => { state.collect = e.target.checked; save(); syncHandover(); renderSummary(); });
  $('#cartGo').addEventListener('click', () => {
    closeCart();
    if (!state.items.length) { scrollTo('#services'); return; }
    goStep(validReg(state.reg) ? 2 : 1); scrollTo('#book');
  });

  /* ---------- booking ---------- */
  const pickList = $('#pickList');
  function renderPick() {
    pickList.innerHTML = PICK.map(id => `<button class="pk ${state.items.includes(id) ? 'is-on' : ''}" data-pk="${id}" aria-pressed="${state.items.includes(id)}"><span><strong>${S[id].n}</strong><small>${id === 'combo' ? `£${S[id].p} · save £${COMBO_SAVE}` : 'from ' + gbp(S[id].p)}</small></span><i>✓</i></button>`).join('');
    $$('[data-pk]', pickList).forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.pk; state.items.includes(id) ? remove(id) : add(id, { open: false });
    }));
  }
  function renderSummary() {
    const car = $('#sumCar');
    car.textContent = state.reg || 'No car added yet';
    car.classList.toggle('empty-car', !state.reg);
    $('#sumList').innerHTML = state.items.length ? state.items.map(id => `<li><span>${S[id].n}</span><span>${gbp(S[id].p)}</span></li>`).join('') : '<li class="empty">Nothing added yet</li>';
    if (state.collect) $('#sumList').insertAdjacentHTML('beforeend', '<li><span>Free collection &amp; return</span><span>Free</span></li>');
    $('#sumWhen').textContent = state.date && state.slot ? `${fmtDay(state.date)} at ${state.slot}` : 'Choose a date & time';
    $('#sumTot').textContent = '£' + total();
  }
  const renderAll = () => { renderCart(); renderPick(); renderSummary(); };

  let step = 1;
  function goStep(n) {
    step = n;
    $$('.pane').forEach(p => p.classList.toggle('is-on', +p.dataset.pane === n));
    $$('#steps li').forEach((li, i) => { li.classList.toggle('is-on', i + 1 === n); li.classList.toggle('is-done', i + 1 < n); });
    $('#steps').style.visibility = n === 4 ? 'hidden' : '';
  }
  $('#toStep2').addEventListener('click', () => {
    const hint = $('#s1hint');
    if (!validReg(state.reg)) { hint.textContent = 'Please enter your registration'; hint.classList.add('err'); $('#bkReg').closest('.plate').classList.add('shake'); setTimeout(() => $('.shake') && $('.shake').classList.remove('shake'), 500); $('#bkReg').focus(); return; }
    if (!state.items.length) { hint.textContent = 'Choose at least one service'; hint.classList.add('err'); return; }
    hint.classList.remove('err'); hint.textContent = ''; goStep(2);
  });
  $('#toStep3').addEventListener('click', () => {
    if (!state.date || !state.slot) { toast('Pick a day and a time first'); return; }
    goStep(3); $('#pcWrap span').textContent = state.collect ? 'Collection postcode' : 'Postcode (optional)';
  });
  $$('[data-back]').forEach(b => b.addEventListener('click', () => goStep(+b.dataset.back)));

  // availability (demo: deterministic pseudo-random "booked" slots)
  const WEEK = ['09:00', '09:30', '10:00', '11:00', '12:00', '13:30', '14:30', '15:30'];
  const SAT = ['09:00', '09:30', '10:30', '11:30', '12:30'];
  const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const ukNow = () => { const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', weekday: 'short', hour12: false }).formatToParts(new Date()); const o = {}; p.forEach(x => o[x.type] = x.value); return o; };
  const now = ukNow();
  const today = new Date(+now.year, +now.month - 1, +now.day);
  const nowMins = (+now.hour % 24) * 60 + +now.minute;
  const key = d => d.toISOString().slice(0, 10) + d.getDate();
  const slotsFor = d => {
    const dow = d.getDay(); if (dow === 0) return [];
    const base = dow === 6 ? SAT : WEEK;
    const isToday = d.getTime() === today.getTime();
    return base.map(t => {
      const [h, m] = t.split(':').map(Number);
      const past = isToday && h * 60 + m < nowMins + 60;
      const busy = past || hash(key(d) + t) % 100 < (isToday ? 70 : 42);
      return { t, busy };
    });
  };
  const days = Array.from({ length: 28 }, (_, i) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + i));
  const fmtDay = d => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
  let dayPage = 0;
  function renderDays() {
    const box = $('#days');
    const vis = days.slice(dayPage * 7, dayPage * 7 + 7);
    box.innerHTML = vis.map(d => {
      const s = slotsFor(d), free = s.filter(x => !x.busy).length;
      const lbl = d.getDay() === 0 ? 'Closed' : free === 0 ? 'Full' : free <= 2 ? `${free} left` : `${free} free`;
      const on = state.date && d.getTime() === state.date.getTime();
      return `<button class="day ${on ? 'is-on' : ''}" data-d="${d.getTime()}" ${free === 0 ? 'disabled' : ''}><small>${d.toLocaleDateString('en-GB', { weekday: 'short' })}</small><strong>${d.getDate()}</strong><em class="${free > 0 && free <= 2 ? 'few' : ''}">${lbl}</em></button>`;
    }).join('');
    $$('.day', box).forEach(b => b.addEventListener('click', () => { state.date = new Date(+b.dataset.d); state.slot = null; renderDays(); renderSlots(); renderSummary(); }));
    $('#dPrev').disabled = dayPage === 0; $('#dNext').disabled = dayPage >= 3;
  }
  function renderSlots() {
    const box = $('#slots');
    if (!state.date) { box.innerHTML = '<p class="hint">Choose a day to see free times.</p>'; return; }
    box.innerHTML = slotsFor(state.date).map(s => `<button class="slot ${state.slot === s.t ? 'is-on' : ''}" ${s.busy ? 'disabled aria-label="' + s.t + ' booked"' : ''} data-t="${s.t}">${s.t}</button>`).join('');
    $$('.slot:not(:disabled)', box).forEach(b => b.addEventListener('click', () => { state.slot = b.dataset.t; renderSlots(); renderSummary(); }));
  }
  $('#dPrev').addEventListener('click', () => { dayPage = Math.max(0, dayPage - 1); renderDays(); });
  $('#dNext').addEventListener('click', () => { dayPage = Math.min(3, dayPage + 1); renderDays(); });
  // first free slot for hero card
  (() => {
    for (const d of days) { const f = slotsFor(d).find(s => !s.busy); if (f) {
      const diff = Math.round((d - today) / 864e5);
      $('#nextSlot').textContent = `${diff === 0 ? 'Today' : diff === 1 ? 'Tomorrow' : d.toLocaleDateString('en-GB', { weekday: 'long' })} · ${f.t}`; break; } }
  })();

  // handover
  const syncHandover = () => { $$('#handover input').forEach(r => r.checked = (r.value === 'collect') === state.collect); };
  $$('#handover input').forEach(r => r.addEventListener('change', () => { state.collect = r.value === 'collect' && r.checked; save(); renderCart(); renderSummary(); }));

  // confirm
  $('#confirmBtn').addEventListener('click', () => {
    const name = $('#fName'), ph = $('#fPhone'), em = $('#fEmail'), pc = $('#fPost');
    let ok = true;
    [[name, name.value.trim().length > 1], [ph, /^[0-9 +()-]{10,}$/.test(ph.value.trim())], [em, !em.value || /\S+@\S+\.\S+/.test(em.value)], [pc, !state.collect || pc.value.trim().length >= 5]]
      .forEach(([el, v]) => { el.classList.toggle('bad', !v); if (!v) ok = false; });
    if (!ok) { toast('Please check the highlighted fields'); $('.in input.bad').focus(); return; }
    const ref = 'HMS-' + (hash(state.reg + Date.now()) % 90000 + 10000);
    $('#doneRef').textContent = ref;
    $('#doneText').innerHTML = `Thanks ${name.value.trim().split(' ')[0]}. <strong>${state.reg}</strong> is booked for <strong>${fmtDay(state.date)} at ${state.slot}</strong>${state.collect ? ' and we\'ll collect it from you' : ' at 105 Chorley Old Road'}. We've sent a confirmation by text${em.value ? ' and email' : ''}.`;
    goStep(4); window.__lastBooking = { ref, date: state.date, slot: state.slot, items: state.items.map(i => S[i].n).join(', '), reg: state.reg };
    sessionStorage.setItem('heatonBooked', '1');
  });
  $('#newBk').addEventListener('click', () => { state.items = []; state.date = null; state.slot = null; save(); renderAll(); renderDays(); renderSlots(); goStep(1); });
  $('#icsBtn').addEventListener('click', () => {
    const b = window.__lastBooking; if (!b) return;
    const [h, m] = b.slot.split(':').map(Number);
    const s = new Date(b.date); s.setHours(h, m);
    const e = new Date(s.getTime() + 60 * 60000);
    const f = d => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}00`;
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Heaton MOT//Booking//EN', 'BEGIN:VEVENT', `UID:${b.ref}@heatonmot`, `DTSTART;TZID=Europe/London:${f(s)}`, `DTEND;TZID=Europe/London:${f(e)}`, `SUMMARY:${b.items} – Heaton MOT (${b.reg})`, 'LOCATION:105 Chorley Old Road\\, Bolton BL1 3AS', `DESCRIPTION:Booking ref ${b.ref}. Call 01204 847415 to change.`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'heaton-mot-booking.ics'; a.click();
  });

  /* ---------- hero reg lookup (demo of DVSA MOT History API) ---------- */
  const CARS = [
    ['Ford', 'Fiesta 1.0 EcoBoost', 1], ['Peugeot', '208 1.2 PureTech', 1], ['Vauxhall', 'Corsa 1.4', 0], ['Volkswagen', 'Golf 1.6 TDI', 0],
    ['Nissan', 'Qashqai 1.5 dCi', 0], ['Toyota', 'Yaris 1.5 Hybrid', 0], ['Ford', 'Focus 1.0 EcoBoost', 1], ['Citroën', 'C3 1.2 PureTech', 1],
    ['Kia', 'Sportage 1.6 GDi', 0], ['BMW', '320d', 0], ['Hyundai', 'i20 1.2', 0], ['Audi', 'A3 1.4 TFSI', 0]
  ];
  const COLS = ['Blue', 'Silver', 'Black', 'White', 'Grey', 'Red'];
  function lookup(reg, box) {
    box.hidden = false;
    box.innerHTML = `<div class="lookup__loading"><span class="spin"></span>Checking DVSA records for <strong style="color:#fff">${reg}</strong>…</div>`;
    setTimeout(() => {
      const h = hash(reg.replace(/\s/g, ''));
      const [make, model, wet] = CARS[h % CARS.length];
      const ai = reg.match(/^[A-Z]{2}([0-9]{2})/), ad = ai ? +ai[1] : -1;
      const year = ad >= 2 && ad <= 26 ? 2000 + ad : ad >= 51 && ad <= 75 ? 1950 + ad : 2012 + (h >>> 4) % 10, col = COLS[(h >>> 8) % COLS.length];
      const daysLeft = 6 + (h >>> 3) % 300;
      const due = new Date(today.getTime() + daysLeft * 864e5);
      const pct = Math.max(6, 100 - daysLeft / 365 * 100);
      box.innerHTML = `
        <div class="lookup__row">
          <div class="lookup__car"><strong>${make} ${model}</strong><span>${year} · ${col} · ${reg}</span></div>
          <div class="lookup__due"><b>${daysLeft} days</b><small>MOT due ${due.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</small></div>
        </div>
        <div class="lookup__bar"><i></i></div>
        ${wet ? `<div class="lookup__wet">⚠ This engine uses a <strong>wet timing belt</strong>. We'll check it free with your MOT. <a href="#wetbelt">What does that mean?</a></div>` : ''}
        <div class="lookup__acts">
          <button class="btn btn--y" data-lk="book">Book my MOT</button>
          <button class="btn btn--ghost" style="color:#fff;border-color:rgba(255,255,255,.25)" data-lk="remind">Remind me nearer the time</button>
          <small>Demo data · the live site reads the real MOT date from the DVSA MOT History API</small>
        </div>`;
      requestAnimationFrame(() => setTimeout(() => $('.lookup__bar i', box).style.width = pct + '%', 50));
      $('[data-lk="book"]', box).addEventListener('click', () => { add('mot', { quiet: true }); if (wet) add('wetcheck', { open: true, quiet: true }); });
      $('[data-lk="remind"]', box).addEventListener('click', () => { $('#remReg').value = reg; scrollTo('#app'); setTimeout(() => $('#remContact').focus({ preventScroll: true }), 900); });
      window.__wetCar = wet ? make : null;
    }, 1100);
  }
  $('#plateForm').addEventListener('submit', e => {
    e.preventDefault();
    const inp = $('#regInput'), reg = fmtReg(inp.value);
    if (!validReg(reg)) { inp.closest('.plate').classList.add('shake'); setTimeout(() => inp.closest('.plate').classList.remove('shake'), 500); inp.focus(); return; }
    setReg(reg); lookup(reg, $('#lookup'));
  });
  $('#plateForm2').addEventListener('submit', e => {
    e.preventDefault();
    const inp = $('#regInput2'), reg = fmtReg(inp.value);
    if (!validReg(reg)) { inp.closest('.plate').classList.add('shake'); setTimeout(() => inp.closest('.plate').classList.remove('shake'), 500); inp.focus(); return; }
    setReg(reg); goStep(1); scrollTo('#book'); toast('Now choose what your car needs');
  });

  /* ---------- reminder forms ---------- */
  $('#remindForm').addEventListener('submit', e => { e.preventDefault(); const r = fmtReg($('#remReg').value); if (!validReg(r)) return; toast(`Done! We'll remind you before ${r}'s MOT is due`); e.target.reset(); });
  $('#exitForm').addEventListener('submit', e => { e.preventDefault(); closeModal(); toast("Reminder set – we'll text you a month before"); });

  /* ---------- wet belt checker ---------- */
  const ENG = {
    Ford: [['1.0 EcoBoost (petrol)', 'yes'], ['1.5 EcoBoost 3-cylinder (2018 on)', 'yes'], ['1.1 Ti-VCT (2017 on)', 'check'], ['1.25 / 1.4 / 1.6 Duratec', 'no'], ['Diesel (TDCi / EcoBlue)', 'check']],
    Peugeot: [['1.2 PureTech (petrol)', 'yes'], ['1.0 VTi (petrol)', 'yes'], ['1.5 BlueHDi (diesel)', 'check'], ['1.6 BlueHDi (diesel)', 'no']],
    'Citroën': [['1.2 PureTech (petrol)', 'yes'], ['1.0 VTi (petrol)', 'yes'], ['1.5 BlueHDi (diesel)', 'check'], ['1.6 BlueHDi (diesel)', 'no']],
    DS: [['1.2 PureTech (petrol)', 'yes'], ['BlueHDi (diesel)', 'check']],
    Vauxhall: [['1.2 Turbo / 1.2 (2019 on, PureTech-based)', 'yes'], ['1.0 / 1.4 Turbo (pre-2019)', 'check'], ['Other engines', 'check']],
    Other: [['Not sure / other engine', 'check']]
  };
  const RES = {
    yes: ['Yes – this engine uses a wet belt', 'Book a free inspection. We measure belt wear and check the oil pick-up.', 60],
    check: ['Possibly – best to check by reg', 'Some versions use one. Book the free check or call us with your reg.', 0],
    no: ['Unlikely – dry belt or chain', 'Your engine probably uses a standard timing belt or chain. We can still check its condition.', -60]
  };
  const mk = $('#ckMake'), en = $('#ckEngine'), res = $('#ckRes'), needle = $('#ckNeedle');
  mk.addEventListener('change', () => {
    const list = ENG[mk.value];
    en.disabled = !list;
    en.innerHTML = list ? '<option value="">Choose engine</option>' + list.map(([n, r]) => `<option value="${r}">${n}</option>`).join('') : '<option>Choose make first</option>';
    if (list && list.length === 1) { en.selectedIndex = 1; en.dispatchEvent(new Event('change')); }
  });
  en.addEventListener('change', () => {
    const r = RES[en.value]; if (!r) return;
    res.querySelector('p').innerHTML = `<strong>${r[0]}</strong>${r[1]}`;
    needle.style.transform = `translateX(-50%) rotate(${r[2]}deg)`;
    $('#ckBtn').textContent = en.value === 'no' ? 'Book a timing belt check' : 'Book a £0 wet belt inspection';
  });

  /* ---------- tabs ---------- */
  $$('.tab').forEach(t => t.addEventListener('click', () => {
    $$('.tab').forEach(x => { x.classList.toggle('is-on', x === t); x.setAttribute('aria-selected', x === t); });
    const f = t.dataset.filter;
    $$('.svc').forEach(c => c.classList.toggle('is-hidden', f !== 'all' && c.dataset.cat !== 'all' && c.dataset.cat !== f));
    window.ScrollTrigger && ScrollTrigger.refresh();
  }));

  /* ---------- open status (UK time) ---------- */
  (() => {
    const dow = new Date(today).getDay(), m = nowMins;
    const close = dow === 6 ? 14 * 60 : 17 * 60;
    const open = dow !== 0 && m >= 540 && m < close;
    $('#openDot').classList.toggle('is-closed', !open);
    const closeTxt = dow === 6 ? '2pm' : '5pm';
    if (open) $('#openText').textContent = `Open now · closes ${closeTxt}`;
    else if (dow !== 0 && m < 540) $('#openText').textContent = 'Opens today at 9am';
    else { const tomorrow = (dow + 1) % 7; $('#openText').textContent = tomorrow === 0 ? 'Closed · opens Monday 9am · book online 24/7' : 'Closed · opens tomorrow 9am · book online 24/7'; }
  })();

  /* ---------- header, mobile menu, mobile bar ---------- */
  const hdr = $('#hdr'), mbar = $('#mbar');
  const onScroll = () => {
    const y = window.scrollY;
    hdr.classList.toggle('is-scrolled', y > 10);
    const heroEnd = $('.hero').offsetTop + $('.hero').offsetHeight - 200;
    const nearBook = (() => { const r = $('#book').getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; })();
    mbar.classList.toggle('is-on', y > heroEnd && !nearBook);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = $('#burger'), mnav = $('#mnav');
  burger.addEventListener('click', () => { const o = mnav.classList.toggle('is-on'); burger.setAttribute('aria-expanded', o); });
  $$('#mnav a').forEach(a => a.addEventListener('click', () => { mnav.classList.remove('is-on'); burger.setAttribute('aria-expanded', false); }));

  /* ---------- smooth scroll (Lenis) ---------- */
  let lenis = null;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function scrollTo(sel) {
    const el = $(sel); if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -84, duration: 1.2 }); else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const h = a.getAttribute('href'); if (h.length < 2) return;
    if (!$(h)) return;
    e.preventDefault(); closeCart(); scrollTo(h);
    if (h === '#book' && step === 4) return;
  });

  /* ---------- reviews drag ---------- */
  (() => {
    const r = $('#revs'); let down = false, sx = 0, sl = 0, moved = false;
    r.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = r.scrollLeft; r.classList.add('drag'); });
    addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 3) moved = true; r.scrollLeft = sl - dx; });
    addEventListener('pointerup', () => { down = false; r.classList.remove('drag'); });
  })();

  /* ---------- phone ring + counters (IntersectionObserver) ---------- */
  const io = new IntersectionObserver(ents => ents.forEach(en => {
    if (!en.isIntersecting) return;
    const t = en.target;
    if (t.classList.contains('phone')) t.classList.add('is-in');
    if (t.id === 'stats' && !reduce) $$('[data-count]', t).forEach(el => {
      const end = +el.dataset.count, dur = 1400, st = performance.now();
      const tick = n => { const p = Math.min(1, (n - st) / dur); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
      el.textContent = 0; requestAnimationFrame(tick);
    });
    io.unobserve(t);
  }), { threshold: .35 });
  io.observe($('.phone')); io.observe($('#stats'));

  /* ---------- exit intent (desktop, once per session) ---------- */
  const modal = $('#exitModal');
  function closeModal() { modal.hidden = true; }
  $$('[data-close]', modal).forEach(b => b.addEventListener('click', closeModal));
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  const armed = Date.now();
  document.addEventListener('mouseout', e => {
    if (e.relatedTarget || e.clientY > 10) return;
    if (Date.now() - armed < 8000 || sessionStorage.getItem('heatonExit') || sessionStorage.getItem('heatonBooked') || state.items.length || document.body.classList.contains('show-notes') || innerWidth < 900) return;
    sessionStorage.setItem('heatonExit', '1'); modal.hidden = false; setTimeout(() => $('input', modal).focus(), 100);
  });

  /* ---------- design notes ---------- */
  const noteEls = $$('[data-note]');
  noteEls.forEach((el, i) => {
    const [t, p] = el.dataset.note.split('|');
    const b = document.createElement('button');
    b.className = 'npin'; b.textContent = i + 1; b.setAttribute('aria-label', 'Design note ' + (i + 1) + ': ' + t);
    b.addEventListener('click', ev => { ev.stopPropagation(); $('#notePopN').textContent = `Design note ${i + 1} of ${noteEls.length}`; $('#notePopT').textContent = t; $('#notePopP').textContent = p; $('#notePop').hidden = false; });
    el.prepend(b);
  });
  $('#notePopClose').addEventListener('click', () => $('#notePop').hidden = true);
  const nt = $('#notesToggle');
  const setNotes = on => { document.body.classList.toggle('show-notes', on); nt.setAttribute('aria-pressed', on); nt.lastChild.textContent = on ? ' Hide design notes' : ' Why this layout'; if (!on) $('#notePop').hidden = true; else toast('Tap the yellow numbers to see why each section is there'); };
  nt.addEventListener('click', () => setNotes(!document.body.classList.contains('show-notes')));
  if (/[?&]notes=1/.test(location.search)) setNotes(true);

  /* ---------- init ---------- */
  if (state.reg) setReg(state.reg);
  syncHandover(); renderAll(); renderDays(); renderSlots();

  /* ---------- GSAP / Lenis motion ---------- */
  window.addEventListener('load', () => {
    if (reduce) return;
    if (window.Lenis) {
      lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
      if (window.ScrollTrigger) lenis.on('scroll', ScrollTrigger.update);
    }
    if (!window.gsap) { document.documentElement.classList.add('no-gsap'); return; }
    gsap.registerPlugin(ScrollTrigger);
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hero .eyebrow', { y: 20, opacity: 0, duration: .6 })
      .from('.hero__h1 .line', { yPercent: 60, opacity: 0, duration: .9, stagger: .1 }, '-=.3')
      .from('.hero__sub, .plate-form, .hero__micro, .hero__proof', { y: 24, opacity: 0, duration: .7, stagger: .08 }, '-=.5')
      .from('.hero__img', { clipPath: 'inset(12% 12% 12% 12% round 28px)', opacity: 0, duration: 1.2 }, .2)
      .from('.float', { y: 30, opacity: 0, scale: .9, duration: .7, stagger: .15, ease: 'back.out(1.6)' }, .8);
    gsap.to('.hero__img img', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.float--notif', { y: -40, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.float--slot', { y: -80, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.float--notif', { y: '+=8', duration: 2.4, yoyo: true, repeat: -1, ease: 'sine.inOut' });

    const reveal = (sel, opts = {}) => $$(sel).forEach(el => gsap.from(el, { y: 40, opacity: 0, duration: .9, ease: 'power3.out', ...opts, scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
    reveal('.sec__head, .bundle__in, .wet__copy, .checker, .areas__copy, .map, .faq > div:first-child, .acc, .app__copy, .final__in, .ftr__grid');
    $$('.svc-grid, .bento, .revs, .area-list, .warn').forEach(g => gsap.from(g.children, { y: 40, opacity: 0, duration: .8, stagger: .07, ease: 'power3.out', scrollTrigger: { trigger: g, start: 'top 85%', once: true } }));
    gsap.from('.phone', { y: 80, rotate: 6, opacity: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.app', start: 'top 75%', once: true } });
    gsap.from('.booker', { y: 50, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.booker', start: 'top 85%', once: true } });
    gsap.fromTo('.ftr__word', { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: '.ftr', start: 'top bottom', end: 'bottom bottom', scrub: true } });
    // magnetic yellow CTAs
    if (matchMedia('(hover:hover)').matches) $$('.btn--y.btn--lg').forEach(b => {
      b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .18, y: (e.clientY - r.top - r.height / 2) * .3, duration: .4 }); });
      b.addEventListener('mouseleave', () => gsap.to(b, { x: 0, y: 0, duration: .6, ease: 'elastic.out(1,.4)' }));
    });
    ScrollTrigger.refresh();
  });
})();
