/* Social Tap · customer pages: bookings (brief §03 appointment, §04 business page, §09 calendar, §10 manage booking)
   book · booking confirmed / request received · manage my booking · business page (no website needed) */
(function () {
  'use strict';
  const S = window.SHOP;
  const { $, $$, IMG, esc, gbp, money, NOW, DAYS, MON, t12, dLong, dFull, ymd, fromYmd, ukZone, nyTime, store, qs, toast, modal, closeModal, field, sumRows, emailLink } = S;
  const main = () => $('main');

  /* ---------- Halo Hair Studio: services, team, locations, opening hours ---------- */
  const SV = {
    consult: { id: 'consult', name: 'Free consultation', mins: 20, price: 0, pay: 'none', confirm: 'auto', desc: 'Talk through colour ideas and have a quick patch test.' },
    cutfinish: { id: 'cutfinish', name: 'Cut & finish', mins: 45, price: 45, pay: 'venue', confirm: 'auto', desc: 'Wash, cut and blow-dry. Pay at the salon.' },
    cutcolour: { id: 'cutcolour', name: 'Cut & colour', mins: 90, price: 65, sat: 70, dep: 15, pay: 'deposit', confirm: 'auto', desc: 'Cut, all-over colour and finish. £15 deposit to book.' },
    balayage: { id: 'balayage', name: 'Balayage', mins: 180, price: 120, dep: 30, pay: 'deposit', confirm: 'manual', desc: 'Hand-painted highlights. Priya checks every request first.' }
  };
  const SV0 = JSON.parse(JSON.stringify(SV));   // bookings made before a change keep the price they were booked at
  // changes the salon saved in its catalogue (QA B-085)
  Object.entries({ 'S-01': 'cutcolour', 'S-02': 'balayage', 'S-04': 'consult' }).forEach(([id, k]) => {
    const e = S.catEdit(id), v = SV[k], f = e.f || {}, dep = /£([\d.]+) deposit/.exec(e.stock || '');
    if (e.name) v.name = e.name.replace(/ \(.*\)$/, '');
    if (e.price != null) { if (v.sat) v.sat = e.price + v.sat - v.price; v.price = e.price; if (v.pay === 'none' && e.price) v.pay = 'venue'; }
    if (e.stock) { v.dep = dep ? +dep[1] : 0; v.pay = v.dep ? 'deposit' : v.price ? 'venue' : 'none'; v.desc = v.desc.replace(/ £\d+ deposit to book\./, v.dep ? ' ' + money(v.dep) + ' deposit to book.' : ''); }
    if (v.pay === 'deposit' && v.dep > v.price) v.dep = v.price;
    if (!v.price) { v.pay = 'none'; delete v.sat; }
    if (f['e-dur']) v.mins = { '15 minutes': 15, '45 minutes': 45, '60 minutes': 60, '90 minutes': 90, '2.5 hours': 150 }[f['e-dur']] || v.mins;
    if (e.desc) v.desc = esc(e.desc);
  });
  const svOf = b => Object.assign({}, SV0[b.sv], b.svs || {});   // the service as this customer booked it
  const ST = {
    priya: { id: 'priya', name: 'Priya', role: 'Senior stylist', img: IMG + 'p7.jpg', locs: ['deansgate'] },
    jess: { id: 'jess', name: 'Jess', role: 'Colour specialist', img: IMG + 'p16.jpg', locs: ['deansgate', 'didsbury'] },
    tom: { id: 'tom', name: 'Tom', role: 'Stylist', img: IMG + 'p4.jpg', locs: ['didsbury'] }
  };
  const LOC = {
    deansgate: { id: 'deansgate', name: 'Deansgate', addr: '41 Deansgate, Manchester M3 2AY' },
    didsbury: { id: 'didsbury', name: 'Didsbury', addr: '12 Wilmslow Road, Didsbury M20 3BW' }
  };
  const CLOSED = ['2026-04-03', '2026-04-04'];   // Easter: Good Friday and Saturday
  const hours = d => { const w = d.getDay(); if (w === 0 || w === 1 || CLOSED.includes(ymd(d))) return null; return w === 4 ? [9, 20] : w === 6 ? [9, 17] : [9, 18]; };
  const priceOn = (sv, d) => sv.sat && d.getDay() === 6 ? sv.sat : sv.price;
  // taken slots: stable per day/person/time so the calendar looks real
  const FREE = ['2026-04-07priya140', '2026-04-10priya140', '2026-04-14priya140', '2026-04-10tom140'];   // demo times kept free
  const busy = (d, s, h, m) => { if (FREE.includes(ymd(d) + s + h + m)) return false; let x = 0; const k = ymd(d) + s + h + m; for (const c of k) x = (x * 31 + c.charCodeAt(0)) >>> 0; return x % 100 < 38; };
  const DEMO_TAKEN = {};                 // slots taken during this visit (two buyers, one slot)
  let moving = '';                       // the booking being changed: its own time stays free for itself
  // a time already booked on this device is not offered again (QA S-042)
  const booked = (d, s, from, mins) => { const all = store.get('bookings', {}), k = ymd(d); if (FREE.includes(k + s + Math.floor(from / 60) + from % 60)) return false;
    return Object.keys(all).some(r => { const b = all[r], a = b.h * 60 + b.m; return r !== moving && b.staff === s && b.date === k && b.status !== 'cancelled' && a < from + mins && from < a + svOf(b).mins; }); };
  function slots(day, sv, loc, staff) {
    const hr = hours(day); if (!hr) return [];
    const out = [], earliest = new Date(NOW.getTime() + 2 * 3600e3);
    for (let t = hr[0] * 60; t + sv.mins <= hr[1] * 60; t += 30) {
      const h = Math.floor(t / 60), m = t % 60, at = new Date(day.getFullYear(), day.getMonth(), day.getDate(), h, m);
      const who = (staff === 'any' ? Object.keys(ST) : [staff]).filter(s => ST[s].locs.includes(loc));
      const free = who.filter(s => !busy(day, s, h, m) && !booked(day, s, t, sv.mins) && !DEMO_TAKEN[ymd(day) + s + h + m]);
      out.push({ h, m, at, ok: at >= earliest && free.length > 0, staff: free[0] || who[0] });
    }
    return out;
  }
  const whenTxt = b => { const d = fromYmd(b.date); return dLong(d) + ', ' + t12(b.h, b.m); };
  const tzTxt = d => 'UK time (' + ukZone(d) + ')';

  /* ---------- bookings ---------- */
  const DEMO_BK = {
    'HH-2041': { ref: 'HH-2041', sv: 'cutcolour', loc: 'deansgate', staff: 'priya', date: '2026-04-10', h: 14, m: 0, old: 'Tue 7 Apr, 2:00pm', changes: 1, name: 'Amira Khan', first: 'Amira', email: 'amira.khan@example.com', tel: '07700 900456', paid: 15, status: 'confirmed', via: 'maya', token: 'k7Qp2' },
    'HH-2042': { ref: 'HH-2042', sv: 'cutfinish', loc: 'didsbury', staff: 'tom', date: '2026-04-09', h: 10, m: 30, name: 'Daniel Okafor', first: 'Daniel', email: 'daniel.o@example.com', tel: '', paid: 0, status: 'confirmed', repeat: 'Every 6 weeks', token: 'r2Lm9' }
  };
  // the business sees the same booking in its dashboard ("st-sx"), so a change on either side shows on both (QA W-095)
  const SXK = 'st-sx', sx = () => { try { return JSON.parse(localStorage.getItem(SXK)) || {}; } catch (e) { return {}; } };
  const fromBiz = b => {
    const r = (sx().rec || {})[b.ref]; if (!r) return b;
    const o = Object.assign({}, b), m = /(\d+) (\w{3}) (\d{4}), (\d+):(\d+)(am|pm)/.exec(r.date || ''), s = r.staff && ST[r.staff.toLowerCase()];
    if (m) { const d = new Date(+m[3], MON.indexOf(m[2]), +m[1]), h = +m[4] % 12 + (m[6] === 'pm' ? 12 : 0); if (ymd(d) !== b.date || h !== b.h || +m[5] !== b.m) Object.assign(o, { old: whenTxt(b), date: ymd(d), h, m: +m[5] }); }
    if (s) o.staff = s.id;
    if (r.st === 'cancelled') o.status = 'cancelled'; else if (r.st === 'confirmed') o.status = 'confirmed';
    return o;
  };
  const toBiz = (b, was) => {
    const x = sx(), d = fromYmd(b.date), moved = was && (was.date !== b.date || was.h !== b.h || was.m !== b.m), gone = b.status === 'cancelled';
    if (!moved && !gone) return;
    const p = moved ? { was: S.saleWhen(fromYmd(was.date), was.h, was.m), date: S.saleWhen(d, b.h, b.m), ts: S.saleTs(d), staff: ST[b.staff].name, list: priceOn(svOf(b), d), due: due(b), match: 'Moved by the customer with Manage my booking. Counted as one booking.' } : { st: 'cancelled', out: 'reversed', comm: 0, pay: b.refunded ? 'refunded' : b.paid ? 'paid' : 'none', match: 'Cancelled by the customer with Manage my booking.' };
    x.rec = x.rec || {}; x.rec[b.ref] = Object.assign(x.rec[b.ref] || {}, p);
    try { localStorage.setItem(SXK, JSON.stringify(x)); } catch (e) { /* private mode */ }
  };
  const allBk = () => { const a = Object.assign({}, DEMO_BK, store.get('bookings', {})); Object.keys(a).forEach(k => { a[k] = fromBiz(a[k]); }); return a; };
  const getBk = ref => allBk()[ref];
  const saveBk = b => { const was = getBk(b.ref); toBiz(b, was); const a = store.get('bookings', {}); a[b.ref] = b; store.set('bookings', a); };
  const due = b => { const sv = svOf(b); return priceOn(sv, fromYmd(b.date)) - b.paid; };
  function bkMail(b, extra) {
    const sv = svOf(b), d = fromYmd(b.date);
    return Object.assign({ to: b.name + ' <' + b.email + '>', from: 'Halo Hair Studio via Social Tap', seller: 'Halo Hair Studio', first: b.first, ref: b.ref, service: sv.name, when: whenTxt(b), time: t12(b.h, b.m), tz: ukZone(d),
      staff: ST[b.staff].name, where: 'Halo Hair Studio, ' + LOC[b.loc].addr, paid: gbp(b.paid), due: gbp(due(b)), price: gbp(priceOn(sv, d)), cutoff: dLong(new Date(d.getTime() - 2 * 864e5)) + ', ' + t12(b.h, b.m),
      deadline: 'Sat 21 Mar, 2:05pm', link: '../manage-booking/index.html?t=' + b.token, old: b.old || '' }, extra || {});
  }

  /* ---------- shared calendar picker (book + reschedule) ---------- */
  function picker(host, opts) {
    // opts: { sv, loc, staff, ny, start, onPick(slot, day) , sel: {date,h,m} }
    let week0 = new Date(opts.start || NOW); week0.setHours(0, 0, 0, 0); week0.setDate(week0.getDate() - ((week0.getDay() + 6) % 7));
    const minWeek = new Date(week0), maxDay = new Date(NOW.getTime() + 15 * 7 * 864e5);
    let day = opts.sel ? fromYmd(opts.sel.date) : null, chosen = opts.sel ? { h: opts.sel.h, m: opts.sel.m } : null;
    if (day) { week0 = new Date(day); week0.setDate(week0.getDate() - ((week0.getDay() + 6) % 7)); }
    function draw() {
      const days = [...Array(7)].map((_, i) => new Date(week0.getFullYear(), week0.getMonth(), week0.getDate() + i));
      const list = day ? slots(day, opts.sv, opts.loc, opts.staff()) : [];
      host.innerHTML = `<div class="sh-days"><button class="sh-iconbtn" data-wk="-1" aria-label="Previous week"${week0 <= minWeek ? ' disabled style="opacity:.35"' : ''}><i class="ph-bold ph-caret-left"></i></button>
        <div class="sh-days-track">${days.map(d => { const open = hours(d) && d >= new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate()) && d <= maxDay; const any = open && slots(d, opts.sv, opts.loc, opts.staff()).some(s => s.ok);
          return `<button class="sh-day${!any ? ' is-off' : ''}${day && ymd(d) === ymd(day) ? ' is-on' : ''}" data-day="${ymd(d)}"${!any ? ' aria-disabled="true"' : ''} aria-label="${dFull(d)}${!any ? ', no times' : ''}"><small>${DAYS[d.getDay()]}</small><b>${d.getDate()}</b><em>${!hours(d) ? (CLOSED.includes(ymd(d)) ? 'Holiday' : 'Closed') : !any ? 'Full' : MON[d.getMonth()]}</em></button>`; }).join('')}</div>
        <button class="sh-iconbtn" data-wk="1" aria-label="Next week"><i class="ph-bold ph-caret-right"></i></button></div>
        <p class="sh-small sh-muted sh-days-note">${days[0].getDate()} ${MON[days[0].getMonth()]} – ${days[6].getDate()} ${MON[days[6].getMonth()]} ${days[6].getFullYear()} · <span class="sh-tz"><i class="ph-bold ph-globe-hemisphere-west"></i>Times in ${day ? tzTxt(day) : 'UK time'}${opts.ny() ? ', with New York time underneath' : ''}</span>${day && ukZone(day) === 'BST' ? ' · UK clocks went forward on Sun 29 Mar' : ''}</p>
        ${!day ? '<div class="sh-empty sh-small">Choose a day to see times.</div>' : !list.some(s => s.ok) ? '<div class="sh-empty sh-small">No times left on this day. Try another day.</div>'
          : `<div class="sh-slots" role="radiogroup" aria-label="Times on ${dFull(day)}">${list.map(s => `<button class="sh-slot${!s.ok ? ' is-off' : ''}${chosen && chosen.h === s.h && chosen.m === s.m ? ' is-on' : ''}" data-h="${s.h}" data-m="${s.m}" role="radio" aria-checked="${!!(chosen && chosen.h === s.h && chosen.m === s.m)}"${!s.ok ? ' aria-disabled="true"' : ''}>${t12(s.h, s.m)}${opts.ny() ? `<small>${nyTime(day, s.h, s.m)} NY</small>` : ''}</button>`).join('')}</div>`}`;
    }
    host.addEventListener('click', e => {
      const w = e.target.closest('[data-wk]'); if (w && !w.disabled) { week0.setDate(week0.getDate() + 7 * w.dataset.wk); draw(); return; }
      const d = e.target.closest('[data-day]'); if (d && !d.classList.contains('is-off')) { day = fromYmd(d.dataset.day); chosen = null; draw(); opts.onPick(null); return; }
      const s = e.target.closest('[data-h]'); if (s && !s.classList.contains('is-off')) { chosen = { h: +s.dataset.h, m: +s.dataset.m }; draw(); const sl = slots(day, opts.sv, opts.loc, opts.staff()).find(x => x.h === chosen.h && x.m === chosen.m); opts.onPick(Object.assign({ date: ymd(day) }, sl)); }
    });
    draw();
    return { draw, set(sel) { day = fromYmd(sel.date); chosen = { h: sel.h, m: sel.m }; week0 = new Date(day); week0.setDate(week0.getDate() - ((week0.getDay() + 6) % 7)); draw(); }, reset() { chosen = null; draw(); }, get sv() { return opts.sv; }, setSv(v) { opts.sv = v; chosen = null; draw(); }, setLoc(l) { opts.loc = l; chosen = null; draw(); } };
  }

  /* ======================================================================
     P5 · Book an appointment (§09 B1, B3–B5, B8; T3, T9, T10)
     ====================================================================== */
  S.pages['book'] = function () {
    const via = qs.get('via');
    S.shell({ who: { seller: 'halo', home: '../halo-hair-studio/index.html' }, demo: `<label>Demo: I'm booking from <select id="demo-tz"><option value="uk">the UK</option><option value="ny">New York</option></select></label><label>Demo: when I book <select id="demo-slot"><option value="ok">the time is free</option><option value="taken">someone books my time first</option><option value="lost">my time is lost after I pay</option></select></label>` });
    const sel = { sv: SV[qs.get('s')] ? qs.get('s') : (via ? 'cutcolour' : ''), loc: 'deansgate', staff: 'any', slot: null };
    main().innerHTML = `<div class="sh-wrap">${via === 'maya' ? '<div class="sh-ad" role="note"><b>AD</b><span>Recommended by Maya R., who earns commission when you book through her link. You book with Halo Hair Studio.</span></div>' : via === 'sarah' ? '<div class="sh-ad" role="note"><b>AD</b><span>Recommended by Sarah M., who earns commission when you book through her link.</span></div>' : ''}
      <nav class="sh-crumbs"><a href="../halo-hair-studio/index.html">Halo Hair Studio</a><i class="ph-bold ph-caret-right"></i><span>Book</span></nav>
      <h1 class="sh-h1">Book at Halo <em>Hair Studio</em></h1>
      <div class="sh-main-side"><div>
        <section class="sh-card"><h2 class="sh-h2">1. Choose a service</h2><div class="sh-opts">${Object.values(SV).map(v => `<label class="sh-opt"><input type="radio" name="sv" value="${v.id}"><span><b>${v.name}</b><small>${v.mins} min · ${v.desc}</small></span><span class="sh-opt-r">${v.price ? money(v.price) : 'Free'}${v.sat ? '<small>Sat ' + money(v.sat) + '</small>' : ''}</span></label>`).join('')}</div></section>
        <section class="sh-card"><h2 class="sh-h2">2. Where and who</h2>
          <div class="sh-opts sh-opts--2 sh-opts--stack" style="margin-bottom:14px">${Object.values(LOC).map(l => `<label class="sh-opt"><input type="radio" name="loc" value="${l.id}"><span class="sh-opt-ic"><i class="ph-duotone ph-map-pin"></i></span><span><b>${l.name}</b><small>${l.addr}</small></span></label>`).join('')}</div>
          <div class="sh-opts sh-opts--2 sh-opts--stack" id="staff"></div></section>
        <section class="sh-card"><div class="sh-section-head" style="margin-bottom:10px"><h2 class="sh-h2">3. Choose a time</h2><button type="button" class="sh-link" id="demo-pick"><i class="ph-bold ph-magic-wand"></i>Demo: Tue 7 Apr, 2pm with Priya</button></div><div id="cal"></div>
          <div id="taken" class="sh-note sh-note--amber" hidden></div></section>
        <section class="sh-card" id="details"><h2 class="sh-h2">4. Your details</h2>
          <div class="sh-row2">${field('Full name', '<input class="sh-in" id="b-name" autocomplete="name" data-req>', 'Enter your name')}${field('Email', '<input class="sh-in" id="b-email" type="email" autocomplete="email" data-req>', 'Enter a valid email', 'for your confirmation')}</div>
          <div class="sh-row2">${field('Mobile', '<input class="sh-in" id="b-tel" type="tel" autocomplete="tel" data-fmt="tel" maxlength="20">', 'Enter a UK mobile number, like 07700 900456', 'for a reminder text')}${field('Anything we should know?', '<input class="sh-in" id="b-note">', '', 'optional')}</div>
          <button type="button" class="sh-link" id="b-fill"><i class="ph-bold ph-magic-wand"></i>Demo: fill example details</button>
          <div id="b-pay" class="sh-note" style="margin-top:14px"><i class="ph-duotone ph-credit-card"></i><p><b>Demo card ending 4242.</b> No card details needed in this demo.</p></div>
          <label class="sh-check"><input type="checkbox" id="b-terms" data-req><span>I agree to Halo's <button type="button" class="sh-link" id="b-see">booking and cancellation terms</button>.<span class="sh-err">Please tick to agree to the terms.</span></span></label></section>
      </div>
      <aside class="sh-side-sticky"><div class="sh-card"><h2 class="sh-h2">Your booking</h2><div id="sum"></div><button class="btn btn--pink btn--lg btn--block" id="go" style="margin-top:14px"></button><span class="sh-err" id="go-err"></span>
        <p class="sh-small sh-muted" style="margin:12px 0 0">Already booked? <a class="sh-link" href="../manage-booking/index.html">Manage my booking</a></p></div></aside></div></div>`;
    const ny = () => $('#demo-tz').value === 'ny';
    const cal = picker($('#cal'), { sv: SV[sel.sv || 'cutcolour'], loc: sel.loc, staff: () => sel.staff, ny, onPick: s => { sel.slot = s; $('#taken').hidden = true; paint(); } });
    function staffHTML() {
      const list = Object.values(ST).filter(s => s.locs.includes(sel.loc));
      if (!list.some(s => s.id === sel.staff)) sel.staff = 'any';
      $('#staff').innerHTML = `<label class="sh-opt${sel.staff === 'any' ? ' is-on' : ''}"><input type="radio" name="st" value="any"${sel.staff === 'any' ? ' checked' : ''}><span class="sh-opt-ic"><i class="ph-duotone ph-users-three"></i></span><span><b>Anyone available</b><small>Most choice of times</small></span></label>` +
        list.map(s => `<label class="sh-opt${sel.staff === s.id ? ' is-on' : ''}"><input type="radio" name="st" value="${s.id}"${sel.staff === s.id ? ' checked' : ''}><img src="${s.img}" alt=""><span><b>${s.name}</b><small>${s.role}</small></span></label>`).join('');
    }
    function paint() {
      $$('input[name=sv]').forEach(r => { r.checked = r.value === sel.sv; r.closest('.sh-opt').classList.toggle('is-on', r.checked); });
      $$('input[name=loc]').forEach(r => { r.checked = r.value === sel.loc; r.closest('.sh-opt').classList.toggle('is-on', r.checked); });
      const sv = SV[sel.sv], s = sel.slot, d = s ? fromYmd(s.date) : null, pr = sv && d ? priceOn(sv, d) : sv ? sv.price : 0;
      const payNow = !sv ? 0 : sv.pay === 'deposit' ? sv.dep : 0;
      $('#b-pay').hidden = !payNow;
      $('#sum').innerHTML = !sv ? '<p class="sh-muted sh-small">Choose a service to start.</p>' : sumRows([
        ['Service', sv.name], ['Length', sv.mins + ' min'], ['Where', 'Halo ' + LOC[sel.loc].name], ['With', s ? ST[s.staff].name + (sel.staff === 'any' ? ' (first free)' : '') : sel.staff === 'any' ? 'Anyone available' : ST[sel.staff].name],
        ['When', s ? whenTxt(s) + `<br><small class="sh-muted">${tzTxt(d)}${ny() ? ' · ' + nyTime(d, s.h, s.m) + ' in New York' : ''}</small>` : 'Choose a time'],
        ['Price', pr ? money(pr, true) + (sv.sat && d && d.getDay() === 6 ? ' (Saturday)' : '') : 'Free'],
        sv.pay === 'deposit' ? ['Deposit to pay now', gbp(payNow), 'is-total'] : ['To pay now', '£0.00', 'is-total'],
        sv.pay !== 'none' ? ['To pay at the salon', gbp(pr - payNow)] : null
      ].filter(Boolean)) + (sv ? `<div class="sh-note sh-small" style="margin-bottom:0"><i class="ph-duotone ph-info"></i><p>${sv.pay === 'none' ? 'Nothing to pay. ' : sv.pay === 'venue' ? 'Nothing to pay now; pay at the salon. ' : ''}${sv.confirm === 'manual' ? '<b>Request only:</b> Priya checks balayage requests and replies within 24 hours. Your deposit is refunded in full if she can\'t do it. ' : 'Confirmed straight away. '}Free changes and cancellation up to 48 hours before.${sv.pay === 'deposit' ? ' Later than that, the deposit is kept.' : ''}</p></div>` : '');
      $('#go').innerHTML = !sv ? 'Choose a service' : sv.confirm === 'manual' ? `Pay ${gbp(payNow)} deposit and send request` : payNow ? `Pay ${gbp(payNow)} deposit and book` : 'Confirm booking';
    }
    main().addEventListener('change', e => {
      if (e.target.name === 'sv') { sel.sv = e.target.value; sel.slot = null; cal.setSv(SV[sel.sv]); }
      if (e.target.name === 'loc') { sel.loc = e.target.value; sel.slot = null; staffHTML(); cal.setLoc(sel.loc); }
      if (e.target.name === 'st') { sel.staff = e.target.value; sel.slot = null; staffHTML(); cal.reset(); }
      paint();
    });
    $('#demo-tz').addEventListener('change', () => { cal.draw(); paint(); });
    $('#demo-pick').addEventListener('click', () => { sel.sv = 'cutcolour'; sel.loc = 'deansgate'; sel.staff = 'priya'; staffHTML(); cal.setSv(SV.cutcolour); cal.setLoc('deansgate'); const s = { date: '2026-04-07', h: 14, m: 0, staff: 'priya', ok: true }; cal.set(s); sel.slot = s; paint(); });
    $('#b-fill').addEventListener('click', () => { $('#b-name').value = 'Amira Khan'; $('#b-email').value = 'amira.khan@example.com'; $('#b-tel').value = '07700 900456'; $$('.is-bad').forEach(x => x.classList.remove('is-bad')); $$('.sh-err.is-on').forEach(x => x.classList.remove('is-on')); });
    $('#b-see').addEventListener('click', () => modal({ title: 'Booking terms', sub: 'Halo Hair Studio', body: '<ul class="sh-list"><li><i class="ph-fill ph-check-circle"></i>Change or cancel free of charge up to 48 hours before your appointment.</li><li><i class="ph-fill ph-check-circle"></i>Within 48 hours, or if you miss your appointment, the deposit is kept.</li><li><i class="ph-fill ph-check-circle"></i>The rest is paid at the salon on the day.</li><li><i class="ph-fill ph-check-circle"></i>If Halo has to cancel, your deposit is refunded in full.</li><li><i class="ph-fill ph-check-circle"></i>Think a fee is wrong? Ask from your booking page and we\'ll review it.</li></ul>', foot: '<button class="btn btn--pink btn--sm" data-x>Close</button>' }));
    $('#go').addEventListener('click', () => {
      const err = $('#go-err'); err.classList.remove('is-on');
      if (!sel.sv) { err.textContent = 'Choose a service first.'; err.classList.add('is-on'); return; }
      if (!sel.slot) { err.textContent = 'Choose a day and time first.'; err.classList.add('is-on'); $('#cal').scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
      if (!S.check($('#details'))) return;
      const mode = $('#demo-slot').value, s = sel.slot, d = fromYmd(s.date), sv = SV[sel.sv];
      if (mode !== 'ok') {
        DEMO_TAKEN[s.date + s.staff + s.h + s.m] = 1; $('#demo-slot').value = 'ok';
        const alt = slots(d, sv, sel.loc, sel.staff).filter(x => x.ok).slice(0, 3);
        const t = $('#taken'); t.hidden = false;
        t.innerHTML = `<i class="ph-duotone ph-warning-circle"></i><div><p><b>Sorry, ${whenTxt(s)} was just booked by someone else.</b> ${mode === 'taken' ? 'We haven\'t taken any money.' : `Your ${gbp(sv.dep || 0)} deposit was taken at the same moment, so it isn't lost: pick another time and it moves with you, or get a full refund. We won't charge you twice.`}</p>
          ${alt.length ? `<p>Nearest free times: ${alt.map(a => `<button type="button" class="sh-chip" data-alt="${a.h}:${a.m}">${t12(a.h, a.m)}</button>`).join(' ')}</p>` : '<p>No other times that day. Try another day.</p>'}${mode === 'lost' ? '<p><button type="button" class="sh-link" id="lost-refund">Get a full refund instead</button></p>' : ''}</div>`;
        sel.slot = null; cal.draw(); paint();
        t.addEventListener('click', e => { const a = e.target.closest('[data-alt]'); if (a) { const [h, m] = a.dataset.alt.split(':').map(Number); const sl = slots(d, sv, sel.loc, sel.staff).find(x => x.h === h && x.m === m); cal.set(Object.assign({ date: s.date }, sl)); sel.slot = Object.assign({ date: s.date }, sl); t.hidden = true; paint(); }
          if (e.target.closest('#lost-refund')) modal({ title: 'Full refund requested', sub: 'No booking was made', body: `<p class="sh-p">We've requested a full refund of ${gbp(sv.dep || 0)} to your Visa ending 4242. You'll see it within 5–10 working days.</p>`, foot: '<button class="btn btn--pink btn--sm" data-x>Done</button>' }); });
        t.scrollIntoView({ block: 'center', behavior: 'smooth' });
        return;
      }
      const name = $('#b-name').value.trim();
      const b = { ref: 'HH-' + S.nextId('bk', 2050), sv: sel.sv, svs: { name: sv.name, price: sv.price, sat: sv.sat, dep: sv.dep, mins: sv.mins, pay: sv.pay }, loc: sel.loc, staff: s.staff, date: s.date, h: s.h, m: s.m, name, first: name.split(' ')[0], email: $('#b-email').value.trim(), tel: $('#b-tel').value.trim(), paid: sv.pay === 'deposit' ? sv.dep : 0, status: sv.confirm === 'manual' ? 'requested' : 'confirmed', via: via || '', token: Math.random().toString(36).slice(2, 7), ny: ny() };
      saveBk(b);
      // connected demo: the new booking goes to Sales & Bookings (changes made later in Manage my booking keep this one record)
      const full = priceOn(sv, d);
      S.sale({ kind: 'appointment', biz: 'halo', ref: b.ref, item: sv.name, list: full, paid: b.paid, due: full - b.paid, value: full, buyer: name,
        when: S.saleWhen(d, s.h, s.m), ts: S.saleTs(d), staff: ST[s.staff].name, loc: LOC[sel.loc].name, st: b.status === 'requested' ? 'request' : 'confirmed', pay: b.paid ? 'paid' : sv.pay === 'venue' ? 'at-venue' : 'none' });
      $('#go').disabled = true; $('#go').innerHTML = '<i class="ph-bold ph-spinner-gap"></i> Booking…';
      setTimeout(() => location.href = '../booking-confirmed/index.html?ref=' + b.ref, 600);
    });
    // a time picked on the salon page comes along: ?d=2026-03-21&t=09:00 (QA S-042)
    const qd = /^\d{4}-\d\d-\d\d$/.test(qs.get('d') || '') && qs.get('d'), qt = /^(\d\d):(\d\d)$/.exec(qs.get('t') || '');
    if (qd && qt && sel.sv) { const sl = slots(fromYmd(qd), SV[sel.sv], sel.loc, sel.staff).find(x => x.ok && x.h === +qt[1] && x.m === +qt[2]); if (sl) { sel.slot = Object.assign({ date: qd }, sl); cal.set(sel.slot); } }
    staffHTML(); paint();
  };

  /* ======================================================================
     P6 · Booking confirmed / request received (§09 B5, B6)
     ====================================================================== */
  S.pages['booking-confirmed'] = function () {
    if (qs.get('ref') && !getBk(qs.get('ref'))) { S.shell({ who: { seller: 'halo', home: '../halo-hair-studio/index.html' } }); main().innerHTML = `<div class="sh-wrap"><div class="sh-card" style="text-align:center;padding:40px 20px"><div class="sh-big-ic sh-big-ic--amber"><i class="ph-duotone ph-magnifying-glass"></i></div><h1 class="sh-h1">Booking not found</h1><p class="sh-p">We can't find booking ${esc(qs.get('ref'))}. Check the reference in your confirmation email.</p><div class="sh-btns" style="justify-content:center;margin-top:14px"><a class="btn btn--pink" href="../manage-booking/index.html">Find my booking</a></div></div></div>`; return; }
    const b = getBk(qs.get('ref')) || DEMO_BK['HH-2041'], sv = svOf(b), d = fromYmd(b.date), req = b.status === 'requested';
    S.shell({ who: { seller: 'halo', home: '../halo-hair-studio/index.html' } });
    S.emailData = id => bkMail(b);
    const start = new Date(d.getFullYear(), d.getMonth(), d.getDate(), b.h, b.m), end = new Date(start.getTime() + sv.mins * 60e3);
    const ics = f => f.getUTCFullYear() + String(f.getUTCMonth() + 1).padStart(2, '0') + String(f.getUTCDate()).padStart(2, '0') + 'T' + String(f.getUTCHours()).padStart(2, '0') + String(f.getUTCMinutes()).padStart(2, '0') + '00Z';
    const cal = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(`BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Social Tap//Bookings//EN\r\nBEGIN:VEVENT\r\nUID:${b.ref}@socialtap\r\nDTSTAMP:${ics(NOW)}\r\nDTSTART:${ics(start)}\r\nDTEND:${ics(end)}\r\nSUMMARY:${sv.name} at Halo Hair Studio\r\nLOCATION:${LOC[b.loc].addr}\r\nEND:VEVENT\r\nEND:VCALENDAR`);
    main().innerHTML = `<div class="sh-narrow"><div class="sh-card sh-center"><div class="sh-big-ic sh-big-ic--${req ? 'amber' : 'green'}"><i class="ph-duotone ph-${req ? 'hourglass-medium' : 'calendar-check'}"></i></div>
      <h1 class="sh-h1">${req ? 'Request <em>received</em>' : 'You\'re <em>booked in</em>'}</h1>
      <p class="sh-p">${req ? `This isn't confirmed yet. Halo will reply by <b>Sat 21 Mar, 2:05pm</b>. If they can't do it, your ${gbp(b.paid)} deposit is refunded in full.` : `See you on <b>${dFull(d)} at ${t12(b.h, b.m)}</b>. We've emailed ${esc(b.email)}.`}</p>
      <p>${emailLink(req ? 'booking-request' : 'booking-confirmed')}</p></div>
      <div class="sh-card"><h2 class="sh-h2">Booking ${b.ref}</h2>${sumRows([['Service', sv.name + ' · ' + sv.mins + ' min'], ['When', whenTxt(b) + ` <small class="sh-muted">(${tzTxt(d)})</small>`], b.ny ? ['In New York', nyTime(d, b.h, b.m)] : null, ['With', ST[b.staff].name], ['Where', 'Halo ' + LOC[b.loc].name + ', ' + LOC[b.loc].addr], ['Paid', b.paid ? gbp(b.paid) + ' deposit' : 'Nothing yet'], sv.pay !== 'none' ? ['To pay at the salon', gbp(due(b)), 'is-total'] : null].filter(Boolean))}
        <div class="sh-btns" style="margin-top:16px"><a class="btn btn--pink btn--md" href="../manage-booking/index.html?t=${b.token}&ref=${b.ref}"><i class="ph-bold ph-calendar-check"></i>Manage my booking</a><a class="btn btn--ghost btn--md" href="${cal}" download="halo-${b.ref}.ics"><i class="ph-bold ph-calendar-plus"></i>Add to calendar</a></div>
        <div class="sh-note"><i class="ph-duotone ph-bell-ringing"></i><p>We'll send a reminder 24 hours before. ${emailLink('booking-reminder', 'See the reminder')}</p></div>
        <p class="sh-small sh-muted" style="margin:0">Your Manage booking link keeps working even after any promotion ends. Free changes until ${dLong(new Date(d.getTime() - 2 * 864e5))}, ${t12(b.h, b.m)}.</p></div></div>`;
  };

  /* ======================================================================
     P7 · Manage my booking (§10: find → review → change → costs → save → done; cancel; M1–M8)
     ====================================================================== */
  S.pages['manage-booking'] = function () {
    S.shell({ who: { seller: 'halo', sub: 'Manage my booking', home: '../halo-hair-studio/index.html' }, demo: `<label>Demo: today is <select id="demo-now"><option value="far">Fri 20 Mar (over 48h before)</option><option value="near">Thu 9 Apr, 3pm (within 48h)</option></select></label><label>Demo: when I save <select id="demo-save"><option value="ok">it works</option><option value="fail">the new time is taken</option></select></label>` });
    const CODE = '482913';
    let b = null, step = 'find', pick = null, scope = 'one', cal = null, msg = '';
    const near = () => $('#demo-now').value === 'near';
    const STEPS = ['Find', 'Review', 'Change', 'Costs', 'Save', 'Done'];
    S.emailData = id => id === 'booking-changed' ? bkMail(b, { old: b.old }) : id === 'booking-cancelled' ? bkMail(b, { refund: b.refundTxt || '' }) : bkMail(b);
    function stepsBar(n) { return `<ol class="sh-steps" aria-label="Steps">${STEPS.map((s, i) => `<li class="${i < n ? 'is-done' : i === n ? 'is-on' : ''}"${i === n ? ' aria-current="step"' : ''}><span>${i < n ? '<i class="ph-bold ph-check"></i>' : i + 1}</span>${s}</li>`).join('')}</ol>`; }
    function render() {
      const m = main();
      if (step === 'find' || step === 'code' || step === 'expired') {
        m.innerHTML = `<div class="sh-narrow"><h1 class="sh-h1">Manage my <em>booking</em></h1>${stepsBar(0)}
          ${step === 'expired' ? '<div class="sh-note sh-note--amber"><i class="ph-duotone ph-link-break"></i><p><b>This link has expired.</b> For your security, links stop working after 30 days or once used on a new device. Enter your booking reference and we\'ll send a fresh code to the email you booked with.</p></div>' : ''}
          <div class="sh-card" id="f"${step === 'code' ? ' hidden' : ''}><h2 class="sh-h2">Find your booking</h2>
            <div class="sh-row2">${field('Booking reference', '<input class="sh-in" id="m-ref" placeholder="e.g. HH-2041" autocomplete="off" data-req>', 'Enter your booking reference')}${field('Email you booked with', '<input class="sh-in" id="m-email" type="email" data-req>', 'Enter a valid email')}</div>
            <span class="sh-err" id="m-none">We can't find a booking with those details. Check your confirmation email.</span>
            <div class="sh-btns"><button class="btn btn--pink btn--md" id="m-go">Send me a code</button></div>
            <p class="sh-small" style="margin:12px 0 0">Demo: <button type="button" class="sh-link" data-demo="HH-2041">use HH-2041</button> <span class="sh-sep">·</span> <button type="button" class="sh-link" data-demo="HH-2042">use HH-2042 (repeat booking)</button></p>
            <p class="sh-small sh-muted" style="margin:10px 0 0">We only ever show you your own booking. The code goes to the email used when booking.</p></div>
          <div class="sh-card" id="c"${step === 'code' ? '' : ' hidden'}><h2 class="sh-h2">Enter your code</h2><p class="sh-p">We've sent a 6-digit code to <b>${b ? b.email[0] + '•••' + b.email.slice(b.email.indexOf('@')) : ''}</b>.</p>
            ${field('Code', '<input class="sh-in" id="m-code" inputmode="numeric" maxlength="6" data-req data-min="6" style="max-width:200px;letter-spacing:.3em;font-weight:700">', 'Enter the 6 digits')}<span class="sh-err" id="m-bad">That code doesn't match.</span>
            <div class="sh-btns"><button class="btn btn--pink btn--md" id="m-verify">Open my booking</button><button type="button" class="sh-link" id="m-dc"><i class="ph-bold ph-magic-wand"></i>Demo: the code is ${CODE}</button></div></div></div>`;
        m.querySelectorAll('[data-demo]').forEach(x => x.addEventListener('click', () => { const d = DEMO_BK[x.dataset.demo]; $('#m-ref').value = d.ref; $('#m-email').value = d.email; }));
        const go = $('#m-go'); if (go) go.addEventListener('click', () => {
          $('#m-none').classList.remove('is-on'); if (!S.check($('#f'))) return;
          const f = getBk($('#m-ref').value.trim().toUpperCase());
          if (!f || f.email.toLowerCase() !== $('#m-email').value.trim().toLowerCase()) { $('#m-none').classList.add('is-on'); return; }
          b = f; step = 'code'; render(); $('#m-code').focus();
        });
        const v = $('#m-verify'); if (v) { $('#m-dc').addEventListener('click', () => $('#m-code').value = CODE); v.addEventListener('click', () => { $('#m-bad').classList.remove('is-on'); if (!S.check($('#c'))) return; if ($('#m-code').value !== CODE) { $('#m-bad').classList.add('is-on'); return; } step = 'review'; render(); }); }
        return;
      }
      const sv = svOf(b), d = fromYmd(b.date), cutoff = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 2, b.h, b.m);
      const head = `<div class="sh-narrow"><h1 class="sh-h1">Manage my <em>booking</em></h1>${stepsBar({ review: 1, change: 2, costs: 3, done: 5, cancelled: 5 }[step])}`;
      if (step === 'review' || step === 'cancelled') {
        const cancelled = step === 'cancelled' || b.status === 'cancelled';
        m.innerHTML = head + `${msg}<div class="sh-card"><div class="sh-section-head"><h2 class="sh-h2">${sv.name} · ${b.ref}</h2><span class="sh-chip ${cancelled ? 'sh-chip--red' : b.status === 'requested' ? 'sh-chip--amber' : 'sh-chip--green'}">${cancelled ? 'Cancelled' : b.status === 'requested' ? 'Request received' : 'Confirmed'}</span></div>
          ${sumRows([['Business', 'Halo Hair Studio'], ['Where', 'Halo ' + LOC[b.loc].name + ', ' + LOC[b.loc].addr], ['With', ST[b.staff].name], ['When', whenTxt(b)], ['Time zone', tzTxt(d)], b.repeat ? ['Repeats', b.repeat] : null, ['Paid', gbp(b.paid)], sv.pay !== 'none' ? ['Still to pay', gbp(cancelled ? 0 : due(b))] : null, ['Free changes until', cancelled ? '–' : dLong(cutoff) + ', ' + t12(b.h, b.m)]].filter(Boolean))}
          ${cancelled ? `<p>${emailLink('booking-cancelled')}</p>` : near() ? `<div class="sh-note sh-note--amber"><i class="ph-duotone ph-clock-countdown"></i><p><b>Your appointment is within 48 hours, so it can't be moved online.</b> You can still cancel here, but the ${gbp(b.paid)} deposit is kept. To ask about a change, message Halo and they'll help if they can.</p></div>` : ''}
          ${cancelled ? '' : `<div class="sh-opts sh-opts--2 sh-opts--rows" style="margin-top:14px">
            <button class="sh-opt${near() ? ' is-off' : ''}" id="a-move"${near() ? ' aria-disabled="true"' : ''}><span class="sh-opt-ic"><i class="ph-duotone ph-calendar-dots"></i></span><span><b>Reschedule</b><small>${near() ? 'Not online within 48 hours' : 'Pick another day or time'}</small></span></button>
            <button class="sh-opt" id="a-edit"><span class="sh-opt-ic"><i class="ph-duotone ph-pencil-simple"></i></span><span><b>Edit my details</b><small>Name, mobile, notes</small></span></button>
            <button class="sh-opt" id="a-cancel"><span class="sh-opt-ic"><i class="ph-duotone ph-x-circle"></i></span><span><b>Cancel</b><small>See your refund first</small></span></button>
            <button class="sh-opt" data-chat="About my booking ${b.ref} at Halo Hair Studio"><span class="sh-opt-ic"><i class="ph-duotone ph-chat-circle-dots"></i></span><span><b>Message Halo</b><small>Usually replies within an hour</small></span></button></div>`}</div>
          <p class="sh-small sh-muted">This link works even after the promotion that brought you here has ended. ${b.via === 'maya' ? 'You booked through Maya R.\'s recommendation; changing your time doesn\'t change that.' : ''}</p></div>`;
        msg = '';
        if (cancelled) return;
        $('#a-move').addEventListener('click', () => { if (near()) return; if (b.repeat) askScope(); else { step = 'change'; pick = null; render(); } });
        $('#a-edit').addEventListener('click', editDetails);
        $('#a-cancel').addEventListener('click', cancel);
        return;
      }
      if (step === 'change') {
        m.innerHTML = head + `<div class="sh-card"><div class="sh-section-head" style="margin-bottom:6px"><h2 class="sh-h2">Pick a new time</h2><button type="button" class="sh-link" id="demo-fri"><i class="ph-bold ph-magic-wand"></i>Demo: Tue 14 Apr, 2pm</button></div>
          <p class="sh-p sh-small sh-muted">Now: ${whenTxt(b)} with ${ST[b.staff].name}${b.repeat ? ' · changing ' + (scope === 'one' ? 'this appointment only' : 'this and future appointments') : ''}. These times are live.</p>
          <div class="sh-field"><span>Who</span><select class="sh-in" id="ch-staff"><option value="${b.staff}">${ST[b.staff].name} (same as now)</option><option value="any">Anyone available</option>${Object.values(ST).filter(s => s.id !== b.staff && s.locs.includes(b.loc)).map(s => `<option value="${s.id}">${s.name}</option>`).join('')}</select></div>
          <div id="cal"></div><span class="sh-err" id="ch-err">Choose a new day and time.</span>
          <div class="sh-btns" style="margin-top:16px"><button class="btn btn--ghost btn--md" id="ch-back">Back</button><button class="btn btn--pink btn--md" id="ch-next">See costs</button></div></div></div>`;
        let staff = b.staff; moving = b.ref;
        cal = picker($('#cal'), { sv, loc: b.loc, staff: () => staff, ny: () => !!b.ny, start: d, onPick: s => { pick = s; $('#ch-err').classList.remove('is-on'); } });
        $('#ch-staff').addEventListener('change', e => { staff = e.target.value; pick = null; cal.reset(); });
        $('#demo-fri').addEventListener('click', () => { const s = { date: '2026-04-14', h: 14, m: 0, staff: b.staff, ok: true }; cal.set(s); pick = s; $('#ch-err').classList.remove('is-on'); });
        $('#ch-back').addEventListener('click', () => { step = 'review'; render(); });
        $('#ch-next').addEventListener('click', () => { if (!pick) { $('#ch-err').classList.add('is-on'); return; } step = 'costs'; render(); });
        return;
      }
      if (step === 'costs') {
        const nd = fromYmd(pick.date), oldP = priceOn(sv, d), newP = priceOn(sv, nd), diff = newP - oldP, nowDue = newP - b.paid;
        m.innerHTML = head + `<div class="sh-card"><h2 class="sh-h2">Check the costs</h2>
          <div class="sh-grid2" style="gap:12px;margin-bottom:14px"><div class="sh-card sh-card--soft" style="padding:14px"><small class="sh-muted">From</small><b style="display:block;color:var(--ink)">${whenTxt(b)}</b><small>${ST[b.staff].name}</small></div><div class="sh-card sh-card--soft" style="padding:14px;border-color:var(--pink)"><small class="sh-muted">To</small><b style="display:block;color:var(--ink)">${whenTxt(pick)}</b><small>${ST[pick.staff].name} · ${tzTxt(nd)}</small></div></div>
          ${sumRows([[sv.name + ' price', money(newP, true) + (diff ? ` <small class="sh-muted">(was ${money(oldP, true)})</small>` : ' (same price)')], b.paid ? ['Deposit already paid, carried over', '−' + gbp(b.paid), 'is-minus'] : null, ['Due at the salon on ' + dLong(nd), gbp(nowDue), 'is-total']].filter(Boolean))}
          ${diff > 0 ? `<div class="sh-note sh-note--amber"><i class="ph-duotone ph-currency-gbp"></i><p><b>Saturdays cost ${money(diff, true)} more.</b> Nothing is charged now; the extra ${money(diff, true)} is added to what you pay at the salon.</p></div>` : '<div class="sh-note sh-note--green"><i class="ph-duotone ph-check-circle"></i><p>No extra payment. Nothing is charged today.</p></div>'}
          <label class="sh-check"><input type="checkbox" id="acc" data-req><span>I accept: ${gbp(nowDue)} to pay at the salon on ${dLong(nd)}.<span class="sh-err">Please tick to accept the new cost.</span></span></label>
          <p class="sh-small sh-muted">Your old time stays booked until the new one is saved.</p>
          <div class="sh-btns"><button class="btn btn--ghost btn--md" id="co-back">Back</button><button class="btn btn--pink btn--md" id="co-save">Save change</button></div></div></div>`;
        $('#co-back').addEventListener('click', () => { step = 'change'; render(); if (pick) cal.set(pick); });
        $('#co-save').addEventListener('click', () => {
          if (!S.check(main())) return;
          if ($('#demo-save').value === 'fail') {
            $('#demo-save').value = 'ok'; DEMO_TAKEN[pick.date + pick.staff + pick.h + pick.m] = 1;
            msg = `<div class="sh-note sh-note--red"><i class="ph-duotone ph-warning-circle"></i><p><b>${whenTxt(pick)} was taken while we were saving.</b> Nothing has changed: your booking is still ${whenTxt(b)}. Please pick another time.</p></div>`;
            step = 'change'; pick = null; render(); $('.sh-card').insertAdjacentHTML('beforebegin', msg); msg = ''; return;
          }
          const btn = $('#co-save'); btn.disabled = true; btn.innerHTML = '<i class="ph-bold ph-spinner-gap"></i> Saving…';
          setTimeout(() => {
            b = Object.assign({}, b, { old: whenTxt(b), date: pick.date, h: pick.h, m: pick.m, staff: pick.staff, changes: (b.changes || 0) + 1 });
            saveBk(b); step = 'done'; render();
          }, 600);
        });
        return;
      }
      if (step === 'done') {
        m.innerHTML = head + `<div class="sh-card sh-center"><div class="sh-big-ic sh-big-ic--green"><i class="ph-duotone ph-calendar-check"></i></div><h2 class="sh-h2">Your booking is now ${whenTxt(b)}</h2>
          <p class="sh-p">With ${ST[b.staff].name} at Halo ${LOC[b.loc].name}. ${gbp(due(b))} to pay at the salon.</p><p>${emailLink('booking-changed')}</p></div>
          <div class="sh-card"><h2 class="sh-h3">What we've updated</h2><ul class="sh-list sh-small">
            <li><i class="ph-fill ph-check-circle"></i>Your old time, ${esc(b.old)}, has been released so someone else can book it. The first person on the waiting list has been offered it.</li>
            <li><i class="ph-fill ph-check-circle"></i>Halo's calendar and team have the new time.</li>
            <li><i class="ph-fill ph-check-circle"></i>Your reminder has moved to ${dLong(new Date(fromYmd(b.date).getTime() - 864e5))}.</li>
            <li><i class="ph-fill ph-check-circle"></i>It's still one booking, with the same reference (${b.ref}).${b.via === 'maya' ? ' Maya R. still gets the credit for recommending it.' : ''}</li></ul>
          <div class="sh-btns" style="margin-top:14px"><button class="btn btn--ghost btn--md" id="dn-back">Back to my booking</button></div></div></div>`;
        $('#dn-back').addEventListener('click', () => { step = 'review'; render(); });
      }
    }
    function askScope() {
      modal({ title: 'Change which appointments?', sub: b.repeat, body: `<div class="sh-opts"><label class="sh-opt is-on"><input type="radio" name="sc" value="one" checked><span><b>Just this one</b><small>${whenTxt(b)}</small></span></label><label class="sh-opt"><input type="radio" name="sc" value="future"><span><b>This and all future ones</b><small>Keeps the 6-week pattern from the new time</small></span></label></div>`,
        foot: '<button class="btn btn--ghost btn--sm" data-x>Cancel</button><button class="btn btn--pink btn--sm" id="sc-go">Continue</button>',
        after: m => { m.addEventListener('change', e => $$('.sh-opt', m).forEach(l => l.classList.toggle('is-on', l.contains(e.target)))); $('#sc-go', m).addEventListener('click', () => { scope = $('input[name=sc]:checked', m).value; closeModal(true); step = 'change'; pick = null; render(); }); } });
    }
    function editDetails() {
      modal({ title: 'Edit my details', sub: b.ref, body: field('Full name', `<input class="sh-in" id="e-name" value="${esc(b.name)}" data-req>`, 'Enter your name') + field('Mobile', `<input class="sh-in" id="e-tel" type="tel" data-fmt="tel" maxlength="20" value="${esc(b.tel || '')}">`, 'Enter a UK mobile number, like 07700 900456', 'for reminders') + field('Notes for Halo', '<textarea class="sh-in" id="e-note"></textarea>', '', 'optional') + '<p class="sh-small sh-muted">To use a different email, message Halo so they can check it\'s you.</p>',
        foot: '<button class="btn btn--ghost btn--sm" data-x>Cancel</button><button class="btn btn--pink btn--sm" id="e-go">Save</button>',
        after: m => $('#e-go', m).addEventListener('click', () => { if (!S.check(m)) return; b = Object.assign({}, b, { name: $('#e-name', m).value.trim(), tel: $('#e-tel', m).value.trim() }); saveBk(b); closeModal(); toast('Details saved. Halo can see the update.'); render(); }) });
    }
    function cancel() {
      const late = near(), refund = late ? 0 : b.paid;
      modal({ title: 'Cancel this booking?', sub: svOf(b).name + ', ' + whenTxt(b), body: `<div class="sh-card sh-card--soft" style="padding:14px">${sumRows([['Paid', gbp(b.paid)], ['Refund', gbp(refund), 'is-total']])}<p class="sh-small" style="margin:8px 0 0">${b.paid === 0 ? 'Nothing was paid, so there\'s nothing to refund.' : late ? 'Why: it\'s within 48 hours of your appointment, so under the booking terms the deposit is kept.' : 'Why: you\'re cancelling more than 48 hours before, so your deposit is refunded in full to your Visa ending 4242.'}</p></div>
        <div style="margin-top:14px">${field('Reason', '<select class="sh-in" id="cx-why" data-req><option value="">Choose a reason</option><option>I can\'t make it any more</option><option>I booked by mistake</option><option>I found another time elsewhere</option><option>Something else</option></select>', 'Choose a reason')}</div>
        ${late ? '<p class="sh-small">Think the fee is wrong? <button type="button" class="sh-link" data-chat="I\'d like to dispute a cancellation fee for ' + b.ref + '">Ask us to review it</button></p>' : ''}${b.repeat ? '<p class="sh-small sh-muted">This cancels only this appointment. Your future ones stay booked.</p>' : ''}`,
        foot: '<button class="btn btn--ghost btn--sm" data-x>Keep my booking</button><button class="btn btn--pink btn--sm" id="cx-go">Cancel booking</button>',
        after: m => $('#cx-go', m).addEventListener('click', () => {
          if (!S.check(m)) return;
          b = Object.assign({}, b, { status: 'cancelled', refunded: refund > 0, refundTxt: refund ? `We've requested a refund of ${gbp(refund)} to your Visa ending 4242.` : b.paid ? `Your ${gbp(b.paid)} deposit is kept under the 48-hour terms.` : 'There was nothing to pay.' });
          saveBk(b); closeModal(true);
          msg = `<div class="sh-note sh-note--green"><i class="ph-duotone ph-check-circle"></i><p><b>Cancelled.</b> ${b.refundTxt} The time has been released.</p></div>`;
          step = 'cancelled'; render();
        }) });
    }
    $('#demo-now').addEventListener('change', () => { if (step === 'review') render(); });
    const t = qs.get('t'), byTok = Object.values(allBk()).find(x => x.token === t && (!qs.get('ref') || x.ref === qs.get('ref')));
    if (t === 'expired') step = 'expired'; else if (byTok) { b = byTok; step = 'review'; }
    render();
  };

  /* ======================================================================
     P8 · Business page for a business without a website (§04 N6)
     ====================================================================== */
  S.pages['business'] = function () {
    S.shell({ who: { seller: 'halo', home: '#' } });
    const next = [];
    for (let i = 0; next.length < 3 && i < 30; i++) { const d = new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate() + i); const s = slots(d, SV.cutcolour, 'deansgate', 'any').find(x => x.ok); if (s) next.push([d, s]); }
    const REV = [['Amira K.', 5, 'Cut & colour', 'Priya listened properly and the colour is exactly what I asked for.', '2 weeks ago'], ['Ben T.', 5, 'Cut & finish', 'Quick, friendly and easy to book online. Changed my time myself with no fuss.', '1 month ago'], ['Chloe P.', 4, 'Balayage', 'Lovely result. Took a bit longer than planned, but worth it.', '1 month ago']];
    // 212 verified reviews, 3 per page (G3: every list is paged). Page 1 is the hand-written set; later pages are made from fixed pools so they never change between visits.
    const RN = ['Hannah W.', 'Sophie L.', 'Grace M.', 'Ruby D.', 'Ella J.', 'Megan S.', 'Lucy H.', 'Isla F.', 'Zara N.', 'Olivia B.', 'Aisha R.', 'Freya C.', 'Leah O.', 'Mia G.', 'Jade K.'];
    const RT = [['Cut & finish', 'Really easy to book and they were on time. Will be back.'], ['Cut & colour', 'Jess matched the colour to my old salon perfectly.'], ['Free consultation', 'Patch test done in ten minutes, no pressure to book.'], ['Balayage', 'Soft, natural result. They explained the aftercare clearly.'], ['Cut & finish', 'Tom gave me a great cut and good styling tips.'], ['Cut & colour', 'Moved my booking online with no fuss and the price stayed the same.']];
    const RA = ['1 month ago', '2 months ago', '3 months ago', '4 months ago', '5 months ago', '6 months ago'];
    const REV_TOTAL = 212, REV_PER = 3, REV_PAGES = Math.ceil(REV_TOTAL / REV_PER);
    const revAt = i => i < REV.length ? REV[i] : (() => { const t = RT[(i * 7) % RT.length]; return [RN[(i * 5) % RN.length], (i % 9 === 0) ? 4 : 5, t[0], t[1], RA[Math.min(RA.length - 1, Math.floor(i / 36))]]; })();
    const revRow = r => `<div style="padding:12px 0;border-bottom:1px solid var(--line)"><b style="color:var(--ink)">${r[0]}</b> <span class="sh-stars" aria-label="${r[1]} out of 5">${'★'.repeat(r[1])}${'☆'.repeat(5 - r[1])}</span><small class="sh-muted"> · ${r[2]} · ${r[4]}</small><p class="sh-p" style="margin:6px 0 0">${r[3]}</p></div>`;
    let revPage = 1;
    const paintRevs = () => {
      const a = (revPage - 1) * REV_PER, b = Math.min(REV_TOTAL, a + REV_PER), rows = [];
      for (let i = a; i < b; i++) rows.push(revRow(revAt(i)));
      $('#revs').innerHTML = rows.join('');
      $('#rev-pg').innerHTML = `<span class="sh-small sh-muted">Showing ${a + 1}–${b} of ${REV_TOTAL}</span><span class="sh-pager-btns"><button type="button" class="btn btn--ghost btn--sm" data-rp="-1" ${revPage === 1 ? 'disabled' : ''} aria-label="Previous reviews"><i class="ph-bold ph-caret-left"></i>Previous</button><span class="sh-small">Page ${revPage} of ${REV_PAGES}</span><button type="button" class="btn btn--ghost btn--sm" data-rp="1" ${revPage === REV_PAGES ? 'disabled' : ''} aria-label="Next reviews">Next<i class="ph-bold ph-caret-right"></i></button></span>`;
    };
    main().innerHTML = `<div class="sh-wrap">
      <section class="sh-hero"><div>
        <span class="sh-chip"><i class="ph-fill ph-star"></i>4.9 from 212 verified reviews</span>
        <h1 class="sh-h1" style="margin-top:12px">Halo Hair <em>Studio</em></h1>
        <p class="sh-p">Friendly, independent salon in Manchester city centre and Didsbury. Colour specialists, honest advice, and online booking you can change yourself.</p>
        <div class="sh-btns"><a class="btn btn--pink btn--md" href="../book/index.html"><i class="ph-bold ph-calendar-plus"></i>Book now</a><a class="btn btn--ghost btn--md" href="../manage-booking/index.html">Manage my booking</a><button class="btn btn--ghost btn--md" data-chat="I have a question for Halo Hair Studio"><i class="ph-bold ph-chat-circle-dots"></i>Message us</button></div></div>
        <div class="sh-gal sh-gal--trio">${['p9.jpg', 'p16.jpg', 'p15.jpg'].map((x, i) => `<div style="border-radius:20px;overflow:hidden;${i ? '' : 'grid-row:span 2'}"><img src="${IMG + x}" alt="Hair by Halo" style="width:100%;height:100%;object-fit:cover;object-position:center 20%"></div>`).join('')}</div></section>
      <div class="sh-main-side"><div>
        <section class="sh-card"><div class="sh-section-head"><h2 class="sh-h2">Services</h2><span class="sh-small sh-muted">Prices include VAT</span></div>
          <div class="sh-opts">${Object.values(SV).map(v => `<a class="sh-opt" href="../book/index.html?s=${v.id}"><span><b>${v.name}</b><small>${v.mins} min · ${v.desc}</small></span><span class="sh-opt-r">${v.price ? money(v.price) : 'Free'}<small class="sh-link">Book</small></span></a>`).join('')}</div></section>
        <section class="sh-card"><h2 class="sh-h2">Next free times</h2><p class="sh-small sh-muted">First free time on each of the next open days · Cut &amp; colour at Deansgate · ${tzTxt(NOW)}</p>
          <div class="sh-slots">${next.map(([d, s]) => `<a class="sh-slot" style="display:grid;place-items:center;height:56px" href="../book/index.html?s=cutcolour&d=${ymd(d)}&t=${String(s.h).padStart(2, '0')}:${String(s.m).padStart(2, '0')}" aria-label="Book ${dLong(d)}, ${t12(s.h, s.m)}">${t12(s.h, s.m)}<small>${dLong(d)}</small></a>`).join('')}</div></section>
        <section class="sh-card"><h2 class="sh-h2">Shop</h2><div class="sh-grid2">
          <a class="sh-prod" href="../voucher/index.html?tab=gift"><div class="sh-prod-img"><img src="${IMG}post4.jpg" alt=""></div><div class="sh-prod-body"><h3 class="sh-h3">Halo gift card</h3><div class="sh-price"><b>From £25</b></div></div></a>
          <a class="sh-prod" href="../product/index.html?p=serum"><div class="sh-prod-img"><img src="${IMG}post8.jpg" alt=""></div><div class="sh-prod-body"><h3 class="sh-h3">Halo repair serum, 30 ml</h3><div class="sh-price"><b>£18</b></div></div></a></div></section>
        <section class="sh-card"><div class="sh-section-head"><h2 class="sh-h2">Reviews</h2><span class="sh-chip sh-chip--green"><i class="ph-bold ph-seal-check"></i>Only from completed visits</span></div>
          <div id="revs"></div><div class="sh-pager" id="rev-pg"></div></section>
        <section class="sh-card"><h2 class="sh-h2">Questions</h2>${[['Do I need a patch test?', 'Yes, for any colour if you haven\'t had one with us in the last 6 months. Book a free consultation and we\'ll do it then.'], ['Can I change my booking?', 'Yes. Use Manage my booking: free changes and cancellation up to 48 hours before.'], ['Is there parking?', 'Deansgate: NCP Bridge Street, 3 minutes\' walk. Didsbury: free street parking on School Lane.']].map(f => `<details class="faq-item"><summary>${f[0]}<i class="ph-bold ph-plus"></i></summary><p>${f[1]}</p></details>`).join('')}</section>
      </div>
      <aside class="sh-side-sticky"><div class="sh-card"><h2 class="sh-h2">Find us</h2>${Object.values(LOC).map(l => `<div class="sh-loc"><div class="sh-map" aria-hidden="true"><i class="ph-fill ph-map-pin"></i></div><b>Halo ${l.name}</b><small class="sh-muted">${l.addr}</small><a class="sh-link sh-small" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.addr)}" target="_blank" rel="noopener">Get directions <i class="ph-bold ph-arrow-square-out"></i></a></div>`).join('')}
        <h3 class="sh-h3">Opening hours</h3><dl class="sh-kv sh-small"><dt>Tue, Wed, Fri</dt><dd>9am – 6pm</dd><dt>Thu</dt><dd>9am – 8pm</dd><dt>Sat</dt><dd>9am – 5pm</dd><dt>Sun, Mon</dt><dd>Closed</dd><dt>Easter</dt><dd>Closed Fri 3 &amp; Sat 4 Apr</dd></dl></div></aside></div></div>`;
    paintRevs();
    $('#rev-pg').addEventListener('click', e => { const b = e.target.closest('[data-rp]'); if (!b || b.disabled) return; revPage = Math.max(1, Math.min(REV_PAGES, revPage + Number(b.dataset.rp))); paintRevs(); });
  };

  S.HALO = { SV, ST, LOC, slots, priceOn };
})();
