/* Social Tap · customer pages: other templates (brief §03 T2, T4–T8, §19)
   event / class tickets · table reservation · enquiry, quote, survey, competition · voucher, gift card, download, membership */
(function () {
  'use strict';
  const S = window.SHOP;
  const { $, $$, IMG, esc, gbp, money, NOW, DAYS, MON, t12, dLong, dFull, ymd, fromYmd, store, qs, toast, modal, closeModal, field, sumRows, emailLink, qr } = S;
  const main = () => $('main');
  const adFor = () => qs.get('via') === 'sarah' ? '<div class="sh-ad" role="note"><b>AD</b><span>Recommended by Sarah M., who earns commission through her link.</span></div>' : '';
  const demoCard = '<div class="sh-note"><i class="ph-duotone ph-credit-card"></i><p><b>Demo card ending 4242.</b> No card details needed in this demo.</p></div>';
  const contact = (id, who = 'Your') => `<div class="sh-row2">${field(who + ' name', `<input class="sh-in" id="${id}-name" autocomplete="name" data-req data-fmt="name" maxlength="80">`, 'Enter a name, at least 2 letters')}${field('Email', `<input class="sh-in" id="${id}-email" type="email" autocomplete="email" data-req>`, 'Enter a valid email')}</div>`;
  const fill = (id, n = 'Amira Khan', e = 'amira.khan@example.com') => `<button type="button" class="sh-link" data-fill="${id}|${n}|${e}"><i class="ph-bold ph-magic-wand"></i>Demo: fill example details</button>`;
  document.addEventListener('click', e => { const f = e.target.closest('[data-fill]'); if (!f) return; const [id, n, em] = f.dataset.fill.split('|'); const a = $('#' + id + '-name'), b = $('#' + id + '-email'), c = $('#' + id + '-from'); if (a) a.value = n; if (b) b.value = em; if (c) c.value = 'Sarah Jones'; [a, b, c].forEach(x => { if (!x) return; x.classList.remove('is-bad'); const er = x.closest('.sh-field') && x.closest('.sh-field').querySelector('.sh-err'); if (er) er.classList.remove('is-on'); }); });
  const tabs = (list, on) => `<div class="sh-tabs" role="tablist">${list.map(t => `<button class="sh-tab${t[0] === on ? ' is-on' : ''}" role="tab" aria-selected="${t[0] === on}" data-tab="${t[0]}">${t[1]}</button>`).join('')}</div>`;
  function bindTabs(onSwitch) {
    main().addEventListener('click', e => { const t = e.target.closest('[data-tab]'); if (!t) return; S.switchTab(t, t.dataset.tab); if (onSwitch) onSwitch(t.dataset.tab); });
  }
  const done = (ic, title, body, extra = '') => `<div class="sh-card sh-center"><div class="sh-big-ic sh-big-ic--green"><i class="ph-duotone ph-${ic}"></i></div><h2 class="sh-h2">${title}</h2><p class="sh-p">${body}</p>${extra}</div>`;

  /* ======================================================================
     P11 · Event / class tickets (T5): sessions, capacity, tiers, quantity, check-in QR, waitlist
     ====================================================================== */
  S.pages['events'] = function () {
    S.shell({ who: { seller: 'grind', home: '#' } });
    const SES = [['2026-04-11', 10, 0, 12, 7], ['2026-04-18', 10, 0, 12, 11], ['2026-04-25', 10, 0, 12, 12], ['2026-04-30', 18, 30, 10, 2]];
    // name, price and words the café saved in its catalogue; the pair and kit tickets move with the standard price (QA B-085)
    const E1 = S.catEdit('E-01'), EVN = E1.name || 'Latte art masterclass', EP = E1.price != null ? E1.price : 35, SAVE = Math.min(10, EP);
    const TIERS = [['std', 'Standard ticket', EP, 1, '2-hour class, coffee and pastries'], ['duo', 'Bring a friend (2 people)', 2 * EP - SAVE, 2, SAVE ? 'Two places, save ' + money(SAVE) : 'Two places'], ['kit', 'Class + barista kit', EP + 20, 1, 'Take home a milk jug and latte art pen']];
    let s = 0, q = { std: 1, duo: 0, kit: 0 };
    const left = i => SES[i][3] - SES[i][4], places = () => TIERS.reduce((a, t) => a + q[t[0]] * t[3], 0), total = () => TIERS.reduce((a, t) => a + q[t[0]] * t[2], 0);
    main().innerHTML = `<div class="sh-wrap">${adFor()}<div class="sh-main-side"><div>
      <div style="border-radius:22px;overflow:hidden;aspect-ratio:16/7;margin-bottom:18px"><img src="${IMG}post12.jpg" alt="Grind & Co. coffee bar" style="width:100%;height:100%;object-fit:cover"></div>
      <span class="sh-chip"><i class="ph-fill ph-coffee"></i>Class · 2 hours</span><h1 class="sh-h1" style="margin-top:10px">${esc(EVN.replace(/ ?\S+$/, ''))} <em>${esc(EVN.split(' ').pop())}</em></h1>
      <p class="sh-p">${E1.desc ? esc(E1.desc) : 'Learn to steam milk properly and pour hearts, tulips and rosettas with our head barista. Small groups, all equipment provided. Ages 16+.'}</p>
      <section class="sh-card"><h2 class="sh-h2">1. Choose a session</h2><div class="sh-opts" id="ses"></div></section>
      <section class="sh-card" id="tiers-card"><h2 class="sh-h2">2. Tickets</h2><div id="tiers"></div></section>
      <section class="sh-card" id="who-card"><h2 class="sh-h2">3. Your details</h2>${contact('ev')}${fill('ev')}${demoCard}</section></div>
      <aside class="sh-side-sticky"><div class="sh-card" id="side"></div></aside></div></div>`;
    function paint() {
      $('#ses').innerHTML = SES.map((x, i) => { const d = fromYmd(x[0]), l = left(i); return `<label class="sh-opt${i === s ? ' is-on' : ''}"><input type="radio" name="ses" value="${i}"${i === s ? ' checked' : ''}><span><b>${dFull(d)}, ${t12(x[1], x[2])}</b><small>Grind & Co., 14 Tib Street · UK time (${S.ukZone(d)})</small></span><span class="sh-opt-r">${l ? `<span class="sh-chip ${l <= 2 ? 'sh-chip--amber' : 'sh-chip--green'}">${l} of ${x[3]} left</span>` : '<span class="sh-chip sh-chip--red">Sold out</span>'}</span></label>`; }).join('');
      const full = !left(s);
      $('#tiers-card').hidden = full; $('#who-card').hidden = full;
      $('#tiers').innerHTML = TIERS.map(t => `<div class="sh-item"><div><b>${t[1]} · ${money(t[2])}</b><small>${t[4]}</small></div><div style="margin-left:auto;display:flex;align-items:center;gap:8px"><button class="sh-iconbtn" data-q="${t[0]}" data-d="-1" aria-label="Fewer ${t[1]}"${q[t[0]] ? '' : ' disabled style="opacity:.35"'}><i class="ph-bold ph-minus"></i></button><b style="min-width:18px;text-align:center">${q[t[0]]}</b><button class="sh-iconbtn" data-q="${t[0]}" data-d="1" aria-label="More ${t[1]}"${places() + t[3] > left(s) ? ' disabled style="opacity:.35"' : ''}><i class="ph-bold ph-plus"></i></button></div></div>`).join('') + `<p class="sh-small sh-muted" style="margin:6px 0 0">${places()} of ${left(s)} places left on this session.</p>`;
      const d = fromYmd(SES[s][0]);
      $('#side').innerHTML = full ? `<h2 class="sh-h2">This session is full</h2><p class="sh-p">Join the waiting list. If a place frees up, we'll email you and hold it for 2 hours.</p>${contact('wl')}${fill('wl')}<button class="btn btn--pink btn--md btn--block" id="wl-go">Join the waiting list</button><div id="wl-out"></div>`
        : `<h2 class="sh-h2">Your tickets</h2>${sumRows([['Session', dLong(d) + ', ' + t12(SES[s][1], SES[s][2])], ...TIERS.filter(t => q[t[0]]).map(t => [t[1] + ' × ' + q[t[0]], gbp(t[2] * q[t[0]])]), ['Total', gbp(total()), 'is-total']])}
          <p class="sh-small sh-muted">Confirmed straight away. Free refunds up to 7 days before; after that you can pass your ticket to a friend.</p><button class="btn btn--pink btn--lg btn--block" id="ev-go"${places() ? '' : ' disabled'}>${places() ? 'Pay ' + gbp(total()) : 'Choose a ticket'}</button>`;
    }
    main().addEventListener('change', e => { if (e.target.name === 'ses') { s = +e.target.value; q = { std: left(s) ? 1 : 0, duo: 0, kit: 0 }; paint(); } });
    main().addEventListener('click', e => {
      const b = e.target.closest('[data-q]'); if (b && !b.disabled) { q[b.dataset.q] = Math.max(0, q[b.dataset.q] + +b.dataset.d); paint(); }
      if (e.target.closest('#ev-go')) {
        if (!S.check($('#who-card'))) return;
        const ref = 'GC-E' + S.nextId('ev', 310), d = fromYmd(SES[s][0]), n = places();
        SES[s][4] += n;
        S.sale({ kind: 'ticket', biz: 'grind', ref, item: EVN + ' · ' + TIERS.filter(t => q[t[0]]).map(t => t[1] + (q[t[0]] > 1 ? ' × ' + q[t[0]] : '')).join(', '), list: total(), paid: total(), value: total(), buyer: $('#ev-name').value.trim(), when: S.saleWhen(d, SES[s][1], SES[s][2]), ts: S.saleTs(d) });
        const evTo = $('#ev-name').value.trim(), evPaid = gbp(total());   // kept now: the form is gone when the email opens (S-028)
        S.emailData = () => ({ to: evTo, seller: 'Grind & Co.', what: EVN, when: dLong(d) + ', ' + t12(SES[s][1], SES[s][2]), qty: n + ' place' + (n > 1 ? 's' : ''), total: evPaid, ref });
        main().innerHTML = `<div class="sh-narrow">${done('ticket', 'You\'re going!', `${n} place${n > 1 ? 's' : ''} on ${dFull(d)}, ${t12(SES[s][1], SES[s][2])}. We've emailed your tickets.`, `<div class="sh-qr" style="margin:0 auto 10px">${qr(ref)}</div><p class="sh-small sh-muted">Show this at the door to check in · ${ref}</p><p>${emailLink('ticket')}</p>`)}</div>`;
      }
      if (e.target.closest('#wl-go')) {
        if (!S.check($('#side'))) return;
        const d = fromYmd(SES[s][0]);
        const wlTo = $('#wl-name') ? $('#wl-name').value.trim() : 'You';
        S.emailData = () => ({ to: wlTo, seller: 'Grind & Co.', what: EVN + ', ' + dLong(d), until: 'Mon 23 Mar, 4:05pm', link: '#' });
        $('#wl-out').innerHTML = `<div class="sh-note sh-note--green"><i class="ph-duotone ph-check-circle"></i><p><b>You're on the list, number 3.</b> We'll email you if a place frees up.</p></div><button type="button" class="sh-link" id="wl-demo"><i class="ph-bold ph-magic-wand"></i>Demo: a place frees up</button>`;
        $('#wl-go').disabled = true;
      }
      if (e.target.closest('#wl-demo')) {
        $('#wl-out').innerHTML = `<div class="sh-note sh-note--pink"><i class="ph-duotone ph-bell-ringing"></i><div><p><b>A place is free and it's held for you until Mon 23 Mar, 4:05pm.</b> After that it goes to the next person.</p><p>${emailLink('waitlist-offer')}</p><button class="btn btn--pink btn--sm" id="wl-claim" style="margin-top:8px">Claim and pay £35</button></div></div>`;
      }
      if (e.target.closest('#wl-claim')) { SES[s][4]--; q = { std: 1, duo: 0, kit: 0 }; paint(); $('#ev-name').value = $('#wl-name') ? '' : ''; toast('Place held for you. Add your details to pay.'); $('#who-card').scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    });
    paint();
  };

  /* ======================================================================
     P12 · Table reservation (T4): party size, seating capacity, time, optional deposit
     ====================================================================== */
  S.pages['table'] = function () {
    S.shell({ who: { seller: 'grind', home: '../events/index.html' } });
    let size = 2, day = null, time = null, seat = 'inside';
    const days = [...Array(20)].map((_, i) => new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate() + i));   // 4 full rows, past Easter Sunday
    const closed = d => ['2026-04-05'].includes(ymd(d));   // Easter Sunday
    const tablesLeft = (d, h, m) => { let x = 0; for (const c of ymd(d) + h + m + seat) x = (x * 33 + c.charCodeAt(0)) >>> 0; return x % 5; };
    const dep = () => size >= 6 ? size * 5 : 0;
    main().innerHTML = `<div class="sh-wrap"><h1 class="sh-h1">Book a table at <em>Grind &amp; Co.</em></h1><p class="sh-p sh-muted">14 Tib Street, Manchester · open 8am–5pm, closed Easter Sunday 5 Apr</p>
      <div class="sh-main-side"><div>
        <section class="sh-card"><h2 class="sh-h2">1. How many people?</h2><div class="sh-swatch" id="size">${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<button class="sh-sw" data-size="${n}">${n}</button>`).join('')}</div><p class="sh-small sh-muted" style="margin:10px 0 0">More than 8? <button type="button" class="sh-link" data-chat="I'd like to book a table for a large group at Grind & Co.">Message us</button> and we'll arrange it.</p></section>
        <section class="sh-card"><h2 class="sh-h2">2. Where would you like to sit?</h2><div class="sh-opts sh-opts--3">${[['inside', 'Inside', 'Sofas and tables'], ['window', 'Window bar', 'Up to 2 people'], ['terrace', 'Terrace', 'Closed until May']].map(x => `<label class="sh-opt${x[0] === 'terrace' ? ' is-off' : ''}"><input type="radio" name="seat" value="${x[0]}"${x[0] === 'terrace' ? ' disabled' : ''}><span><b>${x[1]}</b><small>${x[2]}</small></span></label>`).join('')}</div></section>
        <section class="sh-card"><h2 class="sh-h2">3. When?</h2><div class="sh-days-track sh-days-track--gutter" id="tdays" style="grid-template-columns:repeat(5,minmax(0,1fr))"></div><div id="ttimes" style="margin-top:14px"></div></section>
        <section class="sh-card" id="tw"><h2 class="sh-h2">4. Your details</h2>${contact('tb')}${fill('tb')}<div id="tdep"></div></section></div>
      <aside class="sh-side-sticky"><div class="sh-card" id="tside"></div></aside></div></div>`;
    function paint() {
      $$('[data-size]').forEach(b => b.classList.toggle('is-on', +b.dataset.size === size));
      if (seat === 'window' && size > 2) seat = 'inside';
      $$('input[name=seat]').forEach(r => { r.checked = r.value === seat; r.closest('.sh-opt').classList.toggle('is-on', r.checked); const off = r.value === 'terrace' || (r.value === 'window' && size > 2); r.disabled = off; r.closest('.sh-opt').classList.toggle('is-off', off); });
      $('#tdays').innerHTML = days.map(d => `<button class="sh-day${closed(d) ? ' is-off' : ''}${day && ymd(d) === ymd(day) ? ' is-on' : ''}" data-tday="${ymd(d)}"${closed(d) ? ' aria-disabled="true"' : ''}><small>${DAYS[d.getDay()]}</small><b>${d.getDate()}</b><em>${closed(d) ? 'Closed' : MON[d.getMonth()]}</em></button>`).join('');
      const ts = []; if (day) for (let t = 8 * 60; t <= 15 * 60 + 30; t += 30) { const h = Math.floor(t / 60), m = t % 60, past = ymd(day) === ymd(NOW) && (h * 60 + m) < (NOW.getHours() * 60 + NOW.getMinutes() + 30); ts.push({ h, m, n: past ? 0 : tablesLeft(day, h, m) }); }
      $('#ttimes').innerHTML = !day ? '<p class="sh-small sh-muted">Choose a day to see times.</p>' : `<div class="sh-slots">${ts.map(x => `<button class="sh-slot${!x.n ? ' is-off' : ''}${time && time.h === x.h && time.m === x.m ? ' is-on' : ''}" data-th="${x.h}:${x.m}"${!x.n ? ' aria-disabled="true"' : ''}>${t12(x.h, x.m)}<small>${x.n ? x.n + ' table' + (x.n > 1 ? 's' : '') + ' left' : 'Full'}</small></button>`).join('')}</div>`;
      $('#tdep').innerHTML = dep() ? `<div class="sh-note sh-note--amber"><i class="ph-duotone ph-currency-gbp"></i><p><b>Groups of 6 or more pay a £5 deposit per person (${gbp(dep())}).</b> It comes off your bill on the day, and it's refunded if you cancel more than 24 hours before.</p></div>${demoCard}` : '';
      $('#tside').innerHTML = `<h2 class="sh-h2">Your table</h2>${sumRows([['People', size], ['Seating', { inside: 'Inside', window: 'Window bar' }[seat]], ['When', day && time ? dLong(day) + ', ' + t12(time.h, time.m) : 'Choose a time'], ['Table for', '90 minutes'], ['To pay now', dep() ? gbp(dep()) + ' deposit' : '£0.00', 'is-total']])}<button class="btn btn--pink btn--lg btn--block" id="tgo">${dep() ? 'Pay ' + gbp(dep()) + ' and book' : 'Book table'}</button><span class="sh-err" id="terr">Choose a day and time first.</span>`;
    }
    main().addEventListener('click', e => {
      const z = e.target.closest('[data-size]'); if (z) { size = +z.dataset.size; time = null; paint(); }
      const d = e.target.closest('[data-tday]'); if (d && !d.classList.contains('is-off')) { day = fromYmd(d.dataset.tday); time = null; paint(); }
      const t = e.target.closest('[data-th]'); if (t && !t.classList.contains('is-off')) { const [h, m] = t.dataset.th.split(':').map(Number); time = { h, m }; paint(); }
      if (e.target.closest('#tgo')) {
        if (!day || !time) { $('#terr').classList.add('is-on'); return; }
        if (!S.check($('#tw'))) return;
        const ref = 'GC-T' + S.nextId('tb', 520);
        S.sale({ kind: 'reservation', biz: 'grind', ref, item: 'Table for ' + size + ' · ' + { inside: 'Inside', window: 'Window bar' }[seat], list: dep(), paid: dep(), value: dep(), buyer: $('#tb-name').value.trim(), when: S.saleWhen(day, time.h, time.m), ts: S.saleTs(day), pay: dep() ? 'paid' : 'at-venue' });
        const tbTo = $('#tb-name').value.trim();
        S.emailData = () => ({ to: tbTo, from: 'Grind & Co. via Social Tap', seller: 'Grind & Co.', first: tbTo.split(' ')[0], ref, service: 'Table for ' + size, when: dLong(day) + ', ' + t12(time.h, time.m), tz: S.ukZone(day), staff: 'Grind & Co. team', where: 'Grind & Co., 14 Tib Street, Manchester', paid: gbp(dep()), due: 'Your bill on the day', cutoff: 'the day before', link: '../manage-booking/index.html' });
        main().innerHTML = `<div class="sh-narrow">${done('armchair', 'Table booked', `A table for ${size} on ${dFull(day)} at ${t12(time.h, time.m)}. Show this code when you arrive so we can check you in.`, `<div class="sh-qr" style="margin:0 auto 10px">${qr(ref)}</div><p class="sh-small sh-muted">${ref}</p><p>${emailLink('booking-confirmed')}</p><a class="btn btn--ghost btn--sm" href="../manage-booking/index.html">Manage my booking</a>`)}</div>`;
      }
    });
    main().addEventListener('change', e => { if (e.target.name === 'seat') { seat = e.target.value; time = null; paint(); } });
    paint();
  };

  /* ======================================================================
     P13 · Enquiry, quote, survey or competition (T6): fields, eligibility, closing date, permissions, review rules
     ====================================================================== */
  S.pages['enquire'] = function () {
    const tab = ['quote', 'comp', 'survey'].includes(qs.get('tab')) ? qs.get('tab') : 'quote';
    // the quote form belongs to the business whose creator link brought the customer here (Grind & Co. office catering), otherwise Halo bridal hair
    const came = S.cameFrom(['grind']), cater = qs.get('k') === 'office-catering' || !!(came && came.page && /shop\/enquire\//.test(came.page.path));
    const QB = cater ? { biz: 'grind', mark: 'G&amp;', bg: '#2A2A34', name: 'Grind &amp; Co.', who: 'Grind &amp; Co.', title: esc(S.catEdit('Q-01').name || 'Office catering quote') + ' · Grind &amp; Co.', date: 'Date you need it', n: ['Up to 10', '11–25', '26–50', 'More than 50'], nq: 'How many people?', where: ['Delivered to our office (Greater Manchester)', 'Collected from 14 Tib Street'], ph: 'Dietary needs, timings, drinks?', what: 'Office catering' }
      : { biz: 'halo', mark: 'H', bg: '#E31276', name: 'Halo Hair Studio', who: 'Halo', title: 'Bridal hair quote · Halo Hair Studio', date: 'Wedding date', n: ['1 (just me)', '2–3', '4–6', '7 or more'], nq: 'How many people need styling?', where: ['At the salon', 'At my venue (Greater Manchester)'], ph: 'Style ideas, timings, trial needed?', what: 'Bridal hair' };
    S.shell({ who: { sub: 'Requests and entries' }, biz: [QB.biz, 'spring', 'grind'] });
    const perms = id => `<div class="sh-field"><span>Keep in touch? <small>optional, untick any time</small></span><label class="sh-check"><input type="checkbox" id="${id}-p1"><span>Email me offers from this business</span></label><label class="sh-check"><input type="checkbox" id="${id}-p2"><span>Email me news from Social Tap</span></label></div>`;
    const P3 = ['handbag', 'trainers', 'jacket'].map(k => S.PRODUCTS[k]);
    main().innerHTML = `<div class="sh-narrow"><h1 class="sh-h1">Ask, enter or <em>tell us</em></h1><p class="sh-p sh-muted">Three examples of what a creator's link can lead to.</p>
      ${tabs([['quote', 'Request a quote'], ['comp', 'Enter a competition'], ['survey', 'Quick survey']], tab)}
      <section data-pane="quote"${tab === 'quote' ? '' : ' hidden'}><div class="sh-card" id="q">
        <div style="display:flex;gap:12px;align-items:center;margin-bottom:12px"><span class="sh-mark" style="background:${QB.bg}">${QB.mark}</span><div><h2 class="sh-h2" style="margin:0">${QB.title}</h2><small class="sh-muted">${QB.who} replies within 2 working days</small></div></div>
        ${contact('q')}<div class="sh-row2">${field(QB.date, '<input class="sh-in" id="q-date" type="date" min="2026-04-03" data-req>', 'Choose a date from Fri 3 Apr 2026')}${field(QB.nq, `<select class="sh-in" id="q-n" data-req><option value="">Choose</option>${QB.n.map(o => `<option>${o}</option>`).join('')}</select>`, 'Choose a number')}</div>
        <div class="sh-row2">${field('Where?', `<select class="sh-in" id="q-where" data-req><option value="">Choose</option>${QB.where.map(o => `<option>${o}</option>`).join('')}</select>`, 'Choose where')}${field('Budget', '<select class="sh-in" id="q-b"><option>Not sure yet</option><option>Under £150</option><option>£150–£300</option><option>£300+</option></select>')}</div>
        ${field('Anything else?', '<textarea class="sh-in" id="q-msg" placeholder="' + QB.ph + '"></textarea>', '', 'optional')}${perms('q')}${fill('q')}
        <div class="sh-note"><i class="ph-duotone ph-info"></i><p>${QB.who} reviews every request. They'll accept it and send a quote, or explain why they can't help (for example, the date is fully booked).</p></div>
        <button class="btn btn--pink btn--md" data-send="q">Send request</button><span class="sh-err" data-dup="q">You've already sent a request with this email. ${QB.who} will reply to that one.</span></div></section>
      <section data-pane="comp"${tab === 'comp' ? '' : ' hidden'}><div class="sh-card" id="c">
        <div style="border-radius:16px;overflow:hidden;aspect-ratio:16/6;margin-bottom:14px"><img src="${IMG}post10.jpg" alt="" style="width:100%;height:100%;object-fit:cover"></div>
        <h2 class="sh-h2">Win the Spring Edit wardrobe, worth ${money(P3.reduce((a, p) => a + p.price, 0))}</h2><p class="sh-p">${S.catEdit('P-01').name || S.catEdit('P-02').name || S.catEdit('P-03').name ? P3.map(p => esc(p.name)).join(', ').replace(/, ([^,]*)$/, ' and $1') : 'The Willow handbag, Cloud runner trainers and Harbour jacket'}. Closes <b>Sun 3 May 2026 at 11:59pm UK time</b>. Winner picked at random on 6 May.</p>
        <ul class="sh-list sh-small" style="margin-bottom:14px"><li><i class="ph-fill ph-check-circle"></i>UK residents aged 18 or over.</li><li><i class="ph-fill ph-check-circle"></i>One entry per person. Free to enter, no purchase needed.</li><li><i class="ph-fill ph-check-circle"></i>Promoted by Spring Edit Ltd. <button type="button" class="sh-link" id="c-tc">Full terms</button></li></ul>
        ${contact('c')}${field('Which piece would you wear first?', '<select class="sh-in" id="c-a" data-req><option value="">Choose one</option>' + P3.map(p => '<option>' + esc(p.name) + '</option>').join('') + '</select>', 'Choose an answer')}
        <label class="sh-check"><input type="checkbox" id="c-18" data-req><span>I'm 18 or over and live in the UK.<span class="sh-err">You must be 18+ and in the UK to enter.</span></span></label>${perms('c')}${fill('c', 'Sarah Jones', 'sarah.jones@example.com')}
        <div><button class="btn btn--pink btn--md" data-send="c">Enter competition</button></div><span class="sh-err" data-dup="c">This email has already entered. It's one entry per person, so your first entry stands.</span></div></section>
      <section data-pane="survey"${tab === 'survey' ? '' : ' hidden'}><div class="sh-card" id="v">
        <h2 class="sh-h2">3 quick questions for Grind &amp; Co.</h2><p class="sh-p">Takes about a minute. Get £2 off your next coffee as a thank you.</p>
        ${field('How often do you visit?', '<select class="sh-in" id="v-1" data-req><option value="">Choose</option><option>First time</option><option>Once a month</option><option>Every week</option><option>Most days</option></select>', 'Choose an answer')}
        <div class="sh-field"><span>How likely are you to recommend us?</span><div class="sh-swatch" id="v-2">${[...Array(11)].map((_, i) => `<button type="button" class="sh-sw" data-nps="${i}" style="min-width:40px;padding:0 6px">${i}</button>`).join('')}</div><span class="sh-err" id="v-2e">Choose a score.</span></div>
        ${field('One thing we could do better?', '<textarea class="sh-in" id="v-3"></textarea>', '', 'optional')}${contact('v')}${fill('v')}
        <button class="btn btn--pink btn--md" data-send="v">Send answers</button><span class="sh-err" data-dup="v">You've already answered this survey. Thank you!</span></div></section></div>`;
    bindTabs();
    let nps = null;
    main().addEventListener('click', e => {
      const n = e.target.closest('[data-nps]'); if (n) { nps = +n.dataset.nps; $$('[data-nps]').forEach(b => b.classList.toggle('is-on', b === n)); $('#v-2e').classList.remove('is-on'); }
      if (e.target.closest('#c-tc')) modal({ title: 'Competition terms', sub: 'Spring Edit Ltd', body: '<ul class="sh-list sh-small"><li><i class="ph-fill ph-check-circle"></i>Open to UK residents aged 18+, except Spring Edit and Social Tap staff.</li><li><i class="ph-fill ph-check-circle"></i>Closes 3 May 2026, 11:59pm UK time. Late entries don\'t count.</li><li><i class="ph-fill ph-check-circle"></i>One entry per person; extra entries with the same email are ignored.</li><li><i class="ph-fill ph-check-circle"></i>One winner, picked at random on 6 May 2026 and emailed within 7 days.</li><li><i class="ph-fill ph-check-circle"></i>Prize as described, no cash alternative.</li></ul>', foot: '<button class="btn btn--pink btn--sm" data-x>Close</button>' });
      const sb = e.target.closest('[data-send]'); if (!sb) return;
      const id = sb.dataset.send, box = $('#' + id), dup = $(`[data-dup="${id}"]`); dup.classList.remove('is-on');
      let ok = S.check(box);
      if (id === 'v' && nps === null) { $('#v-2e').classList.add('is-on'); ok = false; }
      if (!ok) return;
      const email = $('#' + id + '-email').value.trim().toLowerCase(), seen = store.get('entries', {});
      if (seen[id + email]) { dup.classList.add('is-on'); return; }
      seen[id + email] = 1; store.set('entries', seen);
      const ref = { q: QB.biz === 'grind' ? 'GC-Q' : 'HH-Q', c: 'SE-C', v: 'GC-S' }[id] + S.nextId('entry', 840), buyer = $('#' + id + '-name').value.trim();
      // connected demo: a quote request is an enquiry; a competition entry and the survey reward are free claims
      if (id === 'q') S.sale({ kind: 'enquiry', biz: QB.biz, ref, item: QB.what + ' quote request · ' + $('#q-n').value + ' · ' + $('#q-where').value, buyer });
      if (id === 'c') S.sale({ kind: 'enquiry', biz: 'spring', ref, item: 'Competition entry: Spring Edit wardrobe', buyer });
      if (id === 'v') S.sale({ kind: 'claim', biz: 'grind', ref, item: 'Survey reward: £2 off next coffee', buyer, st: 'confirmed' });
      box.innerHTML = id === 'q' ? done('paper-plane-tilt', 'Request sent to ' + QB.who, `Reference ${ref}. ${QB.who} will reply by email within 2 working days, with a quote or a reason if they can't help.`)
        : id === 'c' ? done('confetti', 'You\'re entered!', `Reference ${ref}. Good luck: the winner is picked on 6 May 2026 and we'll email you if it's you.`)
        : done('gift', 'Thanks for your answers', 'Here\'s £2 off your next coffee. Show this at the till.', `<div class="sh-qr" style="margin:0 auto 10px">${qr(ref)}</div><p class="sh-small sh-muted">${ref} · valid until 3 May 2026</p>`);
    });
  };

  /* ======================================================================
     P14 · Voucher claim, gift card, digital download, membership trial (T2, T7, T8)
     ====================================================================== */
  S.pages['voucher'] = function () {
    const tab = ['claim', 'gift', 'download', 'member'].includes(qs.get('tab')) ? qs.get('tab') : 'claim', gs = qs.get('s') === 'grind' ? 'grind' : 'halo';
    const D1 = S.catEdit('D-01'), DLN = (D1.name || 'Spring styling guide').replace(/ \(PDF\)$/, ''), DLP = D1.price != null ? D1.price : 5, M1 = S.catEdit('M-01'), MBP = M1.price != null ? M1.price : 12;
    S.shell({ who: { sub: 'Vouchers, gift cards and more' }, biz: ['grind', 'halo', 'spring'] });
    main().innerHTML = `<div class="sh-narrow">${adFor()}<h1 class="sh-h1">Vouchers, gift cards <em>and more</em></h1><p class="sh-p sh-muted">Four more things a creator's link can lead to.</p>
      ${tabs([['claim', 'Claim a voucher'], ['gift', 'Buy a gift card'], ['download', 'Digital download'], ['member', 'Membership trial']], tab)}
      <section data-pane="claim"${tab === 'claim' ? '' : ' hidden'}><div class="sh-card" id="cl">
        <div style="display:flex;gap:12px;align-items:center;margin-bottom:12px"><span class="sh-mark" style="background:#2A2A34">G&amp;</span><div><h2 class="sh-h2" style="margin:0">£5 off your first visit to Grind &amp; Co.</h2><small class="sh-muted">Free to claim · 14 Tib Street, Manchester</small></div></div>
        <ul class="sh-list sh-small" style="margin-bottom:14px"><li><i class="ph-fill ph-check-circle"></i>Spend £10 or more. One voucher per person, first visit only.</li><li><i class="ph-fill ph-check-circle"></i>Use by Sun 3 May 2026. Show the code at the till.</li><li><i class="ph-fill ph-check-circle"></i>It counts once, when you use it in store.</li></ul>
        ${contact('cl')}${fill('cl')}<button class="btn btn--pink btn--md" id="cl-go">Claim my voucher</button><span class="sh-err" id="cl-dup">You've already claimed this voucher. We've emailed it to you again.</span></div></section>
      <section data-pane="gift"${tab === 'gift' ? '' : ' hidden'}><div class="sh-card" id="gf">
        <h2 class="sh-h2">${gs === 'grind' ? 'Grind &amp; Co.' : 'Halo Hair Studio'} gift card</h2><p class="sh-p sh-small sh-muted">Sent by email on the date you choose. Valid for 12 months; can be used across more than one visit.</p>
        <div class="sh-field"><span>Amount</span><div class="sh-opts sh-opts--4" id="gf-amt">${(gs === 'grind' ? [10, 25, 50, 75] : [25, 50, 75, 100]).map((a, i) => `<label class="sh-opt${i === 1 ? ' is-on' : ''}"><input type="radio" name="amt" value="${a}"${i === 1 ? ' checked' : ''}><span><b>£${a}</b></span></label>`).join('')}</div></div>
        ${contact('gf', 'Their')}<div class="sh-row2">${field('Send it on', '<input class="sh-in" id="gf-on" type="date" min="2026-03-20" value="2026-04-05" data-req>', 'Choose a date from today')}${field('From', '<input class="sh-in" id="gf-from" data-req>', 'Add your name')}</div>
        ${field('Message', '<textarea class="sh-in" id="gf-msg" maxlength="200" placeholder="Happy Easter!"></textarea>', '', 'optional, up to 200 characters')}${fill('gf', 'Lily Khan', 'lily.khan@example.com')}${demoCard}
        <button class="btn btn--pink btn--md" id="gf-go">Pay £${gs === 'grind' ? 25 : 50}</button></div></section>
      <section data-pane="download"${tab === 'download' ? '' : ' hidden'}><div class="sh-card" id="dl">
        <div class="sh-dl"><img src="${IMG}post10.jpg" alt=""><div><h2 class="sh-h2">${esc(DLN)}</h2><small class="sh-muted">PDF · 24 pages · no delivery needed</small><div class="sh-price"><b>${money(DLP)}</b></div><small class="sh-muted">Sold by Spring Edit Ltd</small></div></div>
        <p class="sh-p">${S.catEdit('D-01').desc ? esc(S.catEdit('D-01').desc) : 'Maya\'s 24-page guide to building a capsule wardrobe from 12 pieces. Download straight away; we also email you the link.'}</p>
        ${contact('dl')}${fill('dl', 'Sarah Jones', 'sarah.jones@example.com')}${demoCard}<button class="btn btn--pink btn--md" id="dl-go">${DLP ? 'Pay ' + money(DLP) + ' and download' : 'Download for free'}</button></div></section>
      <section data-pane="member"${tab === 'member' ? '' : ' hidden'}><div class="sh-card" id="mb">
        <h2 class="sh-h2">Grind &amp; Co. Coffee Club: first month free</h2><p class="sh-p">A free drink every week and 10% off beans. Free for 1 month, then ${money(MBP)} a month. Cancel any time.</p>
        <ul class="sh-list sh-small" style="margin-bottom:14px"><li><i class="ph-fill ph-check-circle"></i>We'll remind you 3 days before your first payment on Mon 20 Apr 2026.</li><li><i class="ph-fill ph-check-circle"></i>Your sign-up counts once you confirm your email.</li></ul>
        ${contact('mb')}${fill('mb')}${demoCard}<button class="btn btn--pink btn--md" id="mb-go">Start my free month</button></div></section></div>`;
    bindTabs();
    let mbName = '';
    main().addEventListener('change', e => { if (e.target.name === 'amt') { $$('#gf-amt .sh-opt').forEach(l => l.classList.toggle('is-on', l.contains(e.target))); $('#gf-go').textContent = 'Pay £' + e.target.value; } });
    main().addEventListener('click', e => {
      if (e.target.closest('#cl-go')) {
        if (!S.check($('#cl'))) return;
        const em = $('#cl-email').value.trim().toLowerCase(), seen = store.get('claims', {});
        if (seen[em]) { $('#cl-dup').classList.add('is-on'); return; }
        const code = 'GC5-' + Math.random().toString(36).slice(2, 6).toUpperCase(); seen[em] = code; store.set('claims', seen);
        S.sale({ kind: 'claim', biz: 'grind', ref: code, item: '£5 off first visit voucher', buyer: $('#cl-name').value.trim(), st: 'confirmed' });
        $('#cl').innerHTML = done('ticket', 'Your £5 voucher', 'Show this at the till at Grind &amp; Co. It works once, on a spend of £10 or more, until 3 May 2026.', `<div class="sh-qr" style="margin:0 auto 10px">${qr(code)}</div><p><span class="sh-chip sh-chip--ink" style="font-size:1rem">${code}</span></p><p class="sh-small sh-muted">This code is unique to you.</p>`);
      }
      if (e.target.closest('#gf-go')) {
        if (!S.check($('#gf'))) return;
        const amt = $('input[name=amt]:checked').value, code = 'GIFT-' + Math.random().toString(36).slice(2, 8).toUpperCase(), on = fromYmd($('#gf-on').value);
        S.sale({ kind: 'order', biz: gs, ref: code, item: (gs === 'grind' ? 'Grind & Co.' : 'Halo Hair Studio') + ' gift card, £' + amt + ' (sent ' + S.saleWhen(on) + ')', list: +amt, paid: +amt, value: +amt, buyer: $('#gf-from').value.trim(), st: 'accepted' });
        $('#gf').innerHTML = done('gift', 'Gift card paid', `£${amt} for ${esc($('#gf-name').value)}. We'll email it to them on ${dFull(on)}. You'll get a copy too.`, `<p class="sh-small sh-muted">Gift card ${code} · expires ${on.getDate()} ${MON[on.getMonth()]} ${on.getFullYear() + 1}</p>`);
      }
      if (e.target.closest('#dl-go')) {
        if (!S.check($('#dl'))) return;
        S.sale({ kind: 'order', biz: 'spring', ref: 'SE-D' + S.nextId('dl', 410), item: DLN + ' (PDF download)', list: DLP, paid: DLP, value: DLP, buyer: $('#dl-name').value.trim(), st: 'delivered' });
        $('#dl').innerHTML = done('download-simple', 'Your guide is ready', (DLP ? 'Paid ' + gbp(DLP) + '. ' : '') + 'Your download link works 3 times over the next 30 days, and it\'s in your email too.', '<button class="btn btn--pink btn--md" id="dl-file"><i class="ph-bold ph-file-pdf"></i>Download the guide</button><p class="sh-small sh-muted" id="dl-left" style="margin-top:10px">3 downloads left · until 19 Apr 2026</p>');
      }
      if (e.target.closest('#dl-file')) { const l = $('#dl-left'), n = +(l.dataset.n || 3) - 1; l.dataset.n = n; l.textContent = n > 0 ? n + ' download' + (n > 1 ? 's' : '') + ' left · until 19 Apr 2026' : 'No downloads left. Message Spring Edit if you need it again.'; if (n <= 0) $('#dl-file').disabled = true; const a = document.createElement('a'); a.href = '../../files/spring-styling-guide.pdf'; a.download = 'Spring-styling-guide.pdf'; document.body.appendChild(a); a.click(); a.remove(); toast('Spring-styling-guide.pdf downloaded'); }
      if (e.target.closest('#mb-go')) {
        if (!S.check($('#mb'))) return;
        mbName = $('#mb-name').value.trim();
        $('#mb').innerHTML = done('envelope-simple-open', 'Check your email', `We've sent a link to ${esc($('#mb-email').value)}. Click it to start your free month.`, '<button type="button" class="sh-link" id="mb-ok"><i class="ph-bold ph-magic-wand"></i>Demo: I clicked the link</button>');
      }
      if (e.target.closest('#mb-ok')) S.sale({ kind: 'claim', biz: 'grind', ref: 'GC-M' + S.nextId('mb', 260), item: 'Coffee Club: first month free', buyer: mbName, st: 'confirmed' });
      if (e.target.closest('#mb-ok')) $('#mb').innerHTML = done('coffee', 'Welcome to the Coffee Club', 'Your free month has started. Show your membership QR at the till for your weekly drink. First payment of ' + money(MBP) + ' on Mon 20 Apr 2026, with a reminder 3 days before.', `<div class="sh-qr" style="margin:0 auto 10px">${qr('club-' + Date.now())}</div><p class="sh-small sh-muted">Cancel any time from your account.</p>`);
    });
  };
})();
