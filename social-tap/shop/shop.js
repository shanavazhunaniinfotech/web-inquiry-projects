/* Social Tap · customer pages engine (Sales & Bookings)
   Shared data, shell (demo bar, header, footer), modal, toast, QR, email previews and storage.
   Each page: <body class="shop" data-shop="<page>"> + shop.js + one page file that registers SHOP.pages[<page>]. */
(function () {
  'use strict';
  const cal = document.createElement('script'); cal.src = new URL('../date.js', document.currentScript.src).href; document.head.appendChild(cal);   // themed calendar (QA A-035)
  /* questions: open and close smoothly, one at a time, like the website (QA S-012, S-013) */
  const faqSet = (d, open) => {
    const from = d.offsetHeight, sum = d.querySelector('summary');
    if (d._a) d._a.cancel();
    if (open) d.open = true;
    d._want = open; d.classList.toggle('is-closing', !open);
    const done = () => { d._a = null; d.style.overflow = ''; if (!open) d.open = false; d.classList.remove('is-closing'); };
    if (!d.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) { done(); return; }
    const to = open ? d.offsetHeight : sum.offsetHeight;
    d.style.overflow = 'hidden';
    d._a = d.animate({ height: [from + 'px', to + 'px'] }, { duration: 280, easing: 'cubic-bezier(.4, 0, .2, 1)' });
    d._a.onfinish = done;
  };
  document.addEventListener('click', e => {
    const sum = e.target.closest('details.faq-item > summary'); if (!sum) return;
    e.preventDefault();
    const d = sum.parentNode, want = x => x._want === undefined ? x.open : x._want, open = !want(d);
    if (open) document.querySelectorAll('details.faq-item').forEach(o => { if (o !== d && want(o)) faqSet(o, false); });
    faqSet(d, open);
  });
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const R = '../../';                       // site root (pages live at shop/<slug>/)
  const IMG = R + 'img/';
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const money = (n, keep) => '£' + (Math.round(n * 100) / 100).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\.00$/, keep ? '.00' : '');
  const gbp = n => '£' + (Math.round(n * 100) / 100).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });   // always 2dp (money tables)

  /* ---------- demo clock: the prototype runs on Fri 20 Mar 2026, 2:05pm UK time (same as the dashboards) ---------- */
  const NOW = new Date(2026, 2, 20, 14, 5);
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const DAYS_L = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const t12 = (h, m) => { const ap = h >= 12 ? 'pm' : 'am'; const hh = h % 12 || 12; return hh + (m ? ':' + String(m).padStart(2, '0') : ':00') + ap; };
  const dLong = d => DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MON[d.getMonth()] + (d.getFullYear() !== 2026 ? ' ' + d.getFullYear() : '');
  const dFull = d => DAYS_L[d.getDay()] + ' ' + d.getDate() + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear();
  const dt = d => dLong(d) + ', ' + t12(d.getHours(), d.getMinutes());
  const addH = (d, h) => new Date(d.getTime() + h * 3600e3);
  const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const fromYmd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  // UK clocks go forward on Sun 29 Mar 2026 and back on Sun 25 Oct 2026 (GMT ↔ BST)
  const ukZone = d => (d >= new Date(2026, 2, 29) && d < new Date(2026, 9, 25)) ? 'BST' : 'GMT';
  // the same wall-clock UK time shown in New York (US clocks changed on 8 Mar 2026, three weeks before the UK)
  const nyTime = (day, h, m) => {
    const ukOff = ukZone(day) === 'BST' ? 1 : 0;
    const utc = Date.UTC(day.getFullYear(), day.getMonth(), day.getDate(), h - ukOff, m);
    return new Date(utc).toLocaleTimeString('en-GB', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit', hour12: true }).replace(' ', '').toLowerCase();
  };

  /* ---------- sellers, creators, catalogue ---------- */
  const SELLERS = {
    spring: { id: 'spring', name: 'Spring Edit', legal: 'Spring Edit Ltd', mark: 'SE', bg: '#0E0E12', where: 'Fashion · Manchester', addr: '14 King Street, Manchester M2 4LQ', page: 'maya-spring-edit', email: 'orders@springedit.co.uk' },
    halo: { id: 'halo', name: 'Halo Hair Studio', legal: 'Halo Hair Studio Ltd', mark: 'H', bg: '#E31276', where: 'Hair salon · Manchester', addr: '41 Deansgate, Manchester M3 2AY', page: 'halo-hair-studio', email: 'hello@halohair.co.uk' },
    grind: { id: 'grind', name: 'Grind & Co.', legal: 'Grind & Co. Coffee Ltd', mark: 'G&', bg: '#2A2A34', where: 'Coffee house · Manchester', addr: '14 Tib Street, Manchester M4 1SH', page: 'events', email: 'hello@grindandco.co.uk' }
  };
  const CREATORS = {
    maya: { id: 'maya', name: 'Maya R.', full: 'Maya Rose', img: IMG + 'p3.jpg', handle: '@maya.rose.style', code: 'MAYA10' },
    sarah: { id: 'sarah', name: 'Sarah M.', full: 'Sarah M.', img: IMG + 'ds-sarah.jpg', handle: '@sarahm_creates' },
    ben: { id: 'ben', name: 'Ben K.', full: 'Ben K.', img: IMG + 'p6.jpg', handle: '@benkfits' },
    aisha: { id: 'aisha', name: 'Aisha K.', full: 'Aisha K.', img: IMG + 'ds-aisha.jpg', handle: '@aishak_local' }
  };
  const PRODUCTS = {
    handbag: { id: 'handbag', seller: 'spring', name: 'Willow leather handbag', price: 100, ref: 'SE-WLH-01', imgs: ['goal-sales.jpg', 'pr-spring.webp'], pos: 'center 30%',
      desc: 'A soft, structured everyday bag in full-grain leather. Fits a 13" tablet, with an inside zip pocket and an adjustable strap.',
      opt: { label: 'Colour', list: [['Tan', 3], ['Black', 0], ['Stone', 7]] } },
    trainers: { id: 'trainers', seller: 'spring', name: 'Cloud runner trainers', price: 80, ref: 'SE-CRT-04', imgs: ['pr-trainers.webp', 'post5.jpg'], pos: 'center',
      desc: 'Light, cushioned trainers for everyday miles. Recycled knit upper and a grippy rubber sole.',
      opt: { label: 'Size', list: [['UK 4', 4], ['UK 5', 9], ['UK 6', 12], ['UK 7', 6], ['UK 8', 2], ['UK 9', 5], ['UK 10', 3], ['UK 11', 0]] } },
    jacket: { id: 'jacket', seller: 'spring', name: 'Harbour leather jacket', price: 150, ref: 'SE-HLJ-02', imgs: ['pr-jacket.webp', 'post10.jpg'], pos: 'center',
      desc: 'A relaxed biker jacket in buttery leather with a quilted lining. Black is in stock; Camel is a pre-order.',
      opt: { label: 'Colour', list: [['Black', 5], ['Camel', -1]] }, pre: { opt: 'Camel', ships: '17 Apr 2026' } },
    sample: { id: 'sample', seller: 'spring', name: 'Leather care sample', price: 0, ref: 'SE-SMP-01', imgs: ['feed5.jpg'], pos: 'center',
      desc: 'A free 30 ml leather balm so you can try it first. One per household, while stocks last.', sample: true, opt: null },
    serum: { id: 'serum', seller: 'halo', name: 'Halo repair serum, 30 ml', price: 18, ref: 'HH-SER-30', imgs: ['post8.jpg'], pos: 'center',
      desc: 'A light, non-greasy serum for colour-treated hair. The one we use in the salon.', opt: null },
    beans: { id: 'beans', seller: 'grind', name: 'House blend coffee beans, 250g', price: 9.5, ref: 'GC-HB-250', imgs: ['post6.jpg'], pos: 'center',
      desc: 'Our chocolatey house blend, roasted in Manchester every Tuesday.', opt: { label: 'Grind', list: [['Whole bean', 40], ['Espresso', 18], ['Filter', 22]] } }
  };
  // products a brand made in the builder ("Create a new page" in Create a campaign) live in the shared demo state
  if (window.stLink) window.stLink.pages().forEach(p => { if (p.prod && !PRODUCTS[p.id]) PRODUCTS[p.id] = { id: p.id, seller: p.biz, name: p.name, price: +p.prod.price || 0, ref: p.id.toUpperCase(), imgs: [p.img], pos: 'center', desc: p.prod.desc || 'New from ' + p.biz + '.', opt: null }; });
  // changes the brand saved in its catalogue (localStorage "st-cat", app/assets/sales-data.js) show here too (QA B-085)
  const CAT = (() => { try { return JSON.parse(localStorage.getItem('st-cat')) || {}; } catch (e) { return {}; } })();
  const catEdit = id => (CAT.edit || {})[id] || {};
  const PRICE0 = {}; Object.values(PRODUCTS).forEach(p => { PRICE0[p.id] = { price: p.price, name: p.name }; });   // orders placed before a change keep these
  // on Maya's own page a new price waits for Maya's approval, as the client's brief asks; everywhere else it is live at once
  const onMaya = /\/maya-spring-edit\//.test(location.pathname) || new URLSearchParams(location.search).get('via') === 'maya', mayaOk = (CAT.ok || {})['maya-spring'] || {};
  Object.entries({ 'P-01': 'handbag', 'P-02': 'trainers', 'P-03': 'jacket', 'P-06': 'sample' }).forEach(([id, k]) => {
    const e = catEdit(id), p = PRODUCTS[k];
    if (e.name) p.name = e.name; if (e.desc) p.desc = e.desc;
    if (e.price != null || mayaOk[id] != null) p.price = onMaya && k !== 'sample' ? (mayaOk[id] != null ? mayaOk[id] : p.price) : e.price != null ? e.price : p.price;
    if (k === 'sample' && p.price > 0) p.sample = false;
  });
  (CAT.add || []).filter(i => i.st === 'Live' && (i.type === 'product' || i.type === 'digital')).forEach(i => { PRODUCTS[i.id] = { id: i.id, seller: i.biz, name: i.name, price: +i.price || 0, ref: i.id, imgs: [i.img], pos: 'center', desc: i.desc, opt: null }; });
  const CODES = { MAYA10: { code: 'MAYA10', pct: 10, creator: 'maya', seller: 'spring', ends: '3 May 2026', status: 'Live' } };
  // codes a brand set in Create a campaign work at checkout once the campaign is published (approval/draft codes don't)
  const CAT2SHOP = { 'P-01': 'handbag', 'P-02': 'trainers', 'P-03': 'jacket' };
  try { if (window.stLink) window.stLink.camps().forEach(c => { const k = String(c.code || '').replace(/\s+/g, '').toUpperCase(); if (k && !CODES[k] && c.status !== 'approval' && c.status !== 'draft') CODES[k] = { code: k, pct: +c.disc || 0, creator: (c.creators || [])[0], seller: c.biz, ends: c.end || '19 Apr 2026', status: 'Live', camp: c.id, items: (c.items || []).map(i => CAT2SHOP[i]).filter(Boolean) }; }); } catch (e) { /* demo state unreadable */ }
  // the code that belongs to the tracking link this customer arrived on (if that campaign has one)
  function linkCode(seller) { try { const a = window.stLink && window.stLink.attr(); if (a && a.camp && a.camp.biz === seller) { const k = String(a.camp.code || '').replace(/\s+/g, '').toUpperCase(); if (CODES[k]) return CODES[k]; } } catch (e) { /* none */ } return null; }
  const SRC = 'Maya • MAYA10 • Spring Edit page • Instagram story';

  /* ---------- storage (orders, bookings, tickets…) ---------- */
  const KEY = 'st-shop';
  const store = {
    all() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } },
    get(k, d) { const a = store.all(); return a[k] === undefined ? d : a[k]; },
    set(k, v) { const a = store.all(); a[k] = v; try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) { /* private mode */ } }
  };
  const nextId = (k, base) => { const n = store.get('n-' + k, base) + 1; store.set('n-' + k, n); return n; };
  const qs = new URLSearchParams(location.search);

  /* ---------- toast ---------- */
  let tt;
  function toast(msg) {
    let t = $('.sh-toast');
    if (!t) { t = document.createElement('div'); t.className = 'sh-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 3200);
  }

  /* ---------- modal: one at a time (a new one replaces the old) · Esc / X / outside click close ---------- */
  let lastFocus = null;
  function modal({ title, sub = '', body = '', foot = '', wide = false, after }) {
    closeModal(true);
    const m = document.createElement('div');
    m.className = 'sh-modal is-on'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', title);
    m.innerHTML = `<div class="sh-modal-box${wide ? ' is-wide' : ''}"><div class="sh-modal-head"><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div>
      <button class="sh-iconbtn" data-x aria-label="Close"><i class="ph-bold ph-x"></i></button></div>
      <div class="sh-modal-body">${body}</div>${foot ? `<div class="sh-modal-foot">${foot}</div>` : ''}</div>`;
    lastFocus = document.activeElement;
    document.body.appendChild(m); document.body.classList.add('sh-lock');
    m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-x]')) closeModal(); });
    const f = $('input, select, textarea, button:not([data-x])', $('.sh-modal-body', m)) || $('[data-x]', m);
    setTimeout(() => f && f.focus(), 30);
    if (after) after(m);
    return m;
  }
  function closeModal(quiet) {
    const m = $('.sh-modal'); if (!m) return;
    m.remove(); document.body.classList.remove('sh-lock');
    if (!quiet && lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && $('.sh-modal')) { e.stopPropagation(); closeModal(); }
    if (e.key === 'Tab' && $('.sh-modal')) {
      const f = $$('.sh-modal button, .sh-modal a[href], .sh-modal input, .sh-modal select, .sh-modal textarea').filter(x => x.offsetParent && !x.disabled);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* ---------- QR (drawn, stable per text) ---------- */
  function qr(text, size = 25) {
    let h = 2166136261; for (const c of String(text)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
    const rnd = () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 1000) / 1000; };
    const finder = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7" fill="#0E0E12"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="#0E0E12"/>`;
    let cells = '';
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const inF = (x < 8 && y < 8) || (x >= size - 8 && y < 8) || (x < 8 && y >= size - 8);
      if (!inF && rnd() > .52) cells += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    }
    return `<svg viewBox="-1 -1 ${size + 2} ${size + 2}" role="img" aria-label="QR code for ${esc(text)}" shape-rendering="crispEdges"><rect x="-1" y="-1" width="${size + 2}" height="${size + 2}" fill="#fff"/><g fill="#0E0E12">${cells}</g>${finder(0, 0)}${finder(size - 7, 0)}${finder(0, size - 7)}</svg>`;
  }

  /* ---------- emails (in-flow "Email sent – view"; the admin Email templates list uses the same set) ---------- */
  const sumRows = rows => `<dl class="sh-sum">${rows.map(r => `<div class="${r[2] || ''}"><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl>`;
  const EMAILS = {
    'order-paid': { name: 'Order paid, awaiting seller', who: 'Buyer', subject: d => `Order ${d.id}: paid, waiting for ${d.seller} to accept`,
      body: d => `<h3>Thanks, ${esc(d.first)}. Your order is paid.</h3><p>${esc(d.seller)} must accept it by <b>${d.deadline}</b>. If they decline or don't respond, we'll automatically request a full refund of ${d.total} to your card.</p>
        <div class="em-box">${sumRows([[d.item, d.sub], d.disc ? ['Code ' + d.code, '−' + d.disc, 'is-minus'] : null, ['Delivery', d.del], ['Paid', d.total, 'is-total']].filter(Boolean))}</div>
        <a class="em-btn" href="${d.link}">Track your order</a><p>Order reference <b>${d.id}</b>. Questions? Reply to chat with ${esc(d.seller)} from the order page.</p>` },
    'sample-requested': { name: 'Free sample requested', who: 'Buyer', subject: d => `Sample ${d.id}: request sent to ${d.seller}`,
      body: d => `<h3>Thanks, ${esc(d.first)}. Your sample request is in.</h3><p>${esc(d.seller)} will confirm it by <b>${d.deadline}</b>. It's free, so there's nothing to pay. If they can't send it, we'll email you.</p>
        <div class="em-box">${sumRows([[d.item, 'Free'], ['Delivery', 'Free']])}</div>
        <a class="em-btn" href="${d.link}">Track your request</a><p>Reference <b>${d.id}</b>. Questions? Chat with ${esc(d.seller)} from the request page.</p>` },
    'order-new': { name: 'New order: accept or decline', who: 'Seller', subject: d => `New paid order ${d.id}: accept by ${d.deadline}`,
      body: d => `<h3>You have a new paid order.</h3><p>Please accept or decline <b>${d.id}</b> by <b>${d.deadline}</b>. If you don't respond, the buyer gets a full refund automatically.</p>
        <div class="em-box">${sumRows([['Item', d.item], ['Paid by buyer', d.total], ['Source', d.src || 'Direct']])}</div><a class="em-btn" href="${R}app/brand/sales-orders/">Open order inbox</a>` },
    'order-accepted': { name: 'Order accepted', who: 'Buyer', subject: d => `${d.seller} accepted order ${d.id}`,
      body: d => `<h3>Good news: your order is accepted.</h3><p>${esc(d.seller)} accepted <b>${d.id}</b> and is getting it ready. Estimated delivery: <b>${d.eta}</b>.</p><a class="em-btn" href="${d.link}">Track your order</a>` },
    'order-dispatched': { name: 'Order dispatched with tracking', who: 'Buyer', subject: d => `Order ${d.id} is on its way`,
      body: d => `<h3>Your order is on its way.</h3><p>Royal Mail Tracked 48 · tracking number <b>RM 4821 9930 6GB</b>. Estimated delivery: <b>${d.eta}</b>.</p><a class="em-btn" href="${d.link}">Track your order</a>` },
    'order-declined': { name: 'Declined or timed out: full refund requested', who: 'Buyer', subject: d => `Order ${d.id}: full refund requested`,
      body: d => `<h3>We've requested a full refund.</h3><p>${d.why} We've asked for a full refund of <b>${d.total}</b> (including delivery) to ${d.card}. Refund reference <b>${d.rf}</b>.</p><p>Most banks show it within 5–10 working days. We'll email you again when your bank confirms it.</p><a class="em-btn" href="${d.link}">See refund status</a>` },
    'refund-complete': { name: 'Refund complete', who: 'Buyer', subject: d => `Refund ${d.rf} complete`,
      body: d => `<h3>Your refund is complete.</h3><p>Your bank has confirmed the refund of <b>${d.total}</b> to ${d.card} for order ${d.id}.</p>` },
    'booking-request': { name: 'Booking request received', who: 'Customer', subject: d => `Request received: ${d.service} at ${d.seller}`,
      body: d => `<h3>We've sent your request to ${esc(d.seller)}.</h3><p>This isn't confirmed yet. ${esc(d.seller)} will reply by <b>${d.deadline}</b>. If they can't do it, your ${d.paid} deposit is refunded in full.</p>
        <div class="em-box">${sumRows([['Service', d.service], ['When', d.when], ['With', d.staff], ['Where', d.where]])}</div><a class="em-btn" href="${d.link}">Manage my booking</a>` },
    'booking-confirmed': { name: 'Booking confirmed (with Manage booking link)', who: 'Customer', subject: d => `Confirmed: ${d.service}, ${d.when}`,
      body: d => `<h3>You're booked in, ${esc(d.first)}.</h3><div class="em-box">${sumRows([['Service', d.service], ['When', d.when + ' (' + d.tz + ')'], ['With', d.staff], ['Where', d.where], ['Paid', d.paid], ['To pay at the salon', d.due]])}</div>
        <p>Need to change or cancel? Use your secure link. Free changes until ${d.cutoff}.</p><a class="em-btn" href="${d.link}">Manage my booking</a><p class="sh-small">Booking reference <b>${d.ref}</b></p>` },
    'booking-reminder': { name: 'Booking reminder (24 hours before)', who: 'Customer', subject: d => `Reminder: ${d.service} tomorrow at ${d.time}`,
      body: d => `<h3>See you tomorrow.</h3><p>${d.service} with ${d.staff} at ${d.time}, ${d.where}. ${d.due} to pay at the salon.</p><a class="em-btn" href="${d.link}">Manage my booking</a>` },
    'booking-changed': { name: 'Booking changed', who: 'Customer', subject: d => `Changed: your booking is now ${d.when}`,
      body: d => `<h3>Your booking has moved.</h3><p>Your ${d.service} is now <b>${d.when}</b> with ${d.staff}. Your old time (${d.old}) has been released.</p>
        <div class="em-box">${sumRows([['Price', d.price], ['Deposit carried over', d.paid], ['To pay at the salon', d.due, 'is-total']])}</div><a class="em-btn" href="${d.link}">Manage my booking</a>` },
    'booking-cancelled': { name: 'Booking cancelled with refund', who: 'Customer', subject: d => `Cancelled: ${d.service}, ${d.when}`,
      body: d => `<h3>Your booking is cancelled.</h3><p>${d.service} on ${d.when} has been cancelled. ${d.refund}</p><p>Think a fee is wrong? Reply from your booking page and we'll look at it.</p>` },
    'booking-noshow': { name: 'Missed appointment (no-show)', who: 'Customer', subject: d => `We missed you today`,
      body: d => `<h3>We missed you today.</h3><p>Your ${d.service} at ${d.time} was marked as missed. Under the booking terms, the ${d.paid} deposit isn't refunded. Think this is wrong? Open your booking to ask us to review it.</p><a class="em-btn" href="${d.link}">Open my booking</a>` },
    'waitlist-offer': { name: 'Waitlist place offered (with expiry)', who: 'Customer', subject: d => `A place is free: ${d.what}`,
      body: d => `<h3>Good news: a place has opened up.</h3><p>A place on <b>${d.what}</b> is yours if you claim it by <b>${d.until}</b>. After that, we'll offer it to the next person.</p><a class="em-btn" href="${d.link}">Claim my place</a>` },
    'ticket': { name: 'Tickets with check-in QR', who: 'Customer', subject: d => `Your tickets: ${d.what}`,
      body: d => `<h3>You're going to ${esc(d.what)}.</h3><div class="em-box">${sumRows([['When', d.when], ['Tickets', d.qty], ['Paid', d.total]])}</div><div class="sh-qr" style="margin:0 0 12px">${qr(d.ref)}</div><p>Show this code at the door. Reference <b>${d.ref}</b>.</p>` },
    'code-approved': { name: 'Code approved', who: 'Creator', subject: d => `Your code ${d.code} is approved`,
      body: d => `<h3>${d.code} is approved.</h3><p>${esc(d.seller)} approved your code for ${d.campaign}. It goes live once the store test checkout passes.</p><a class="em-btn" href="${R}app/creator/sales-codes/">Open my codes</a>` },
    'page-approved': { name: 'Page approved', who: 'Creator', subject: d => `Your page "${d.page}" is approved`,
      body: d => `<h3>Your page is approved.</h3><p>"${esc(d.page)}" is live at version ${d.v}. Your sharing pack has a link for each place you post.</p><a class="em-btn" href="${R}app/creator/sales-sharing/">Open sharing pack</a>` },
    'commission-available': { name: 'Creator: commission available', who: 'Creator', subject: d => `${d.amount} commission is ready to withdraw`,
      body: d => `<h3>${d.amount} is ready to withdraw.</h3><p>${d.ref} was delivered on ${d.delivered} and the ${d.period}-day period has ended. Your commission is now available.</p><a class="em-btn" href="${R}app/creator/sales-earnings/">View earnings</a>` },
    'daily-summary': { name: 'Daily summary (seller)', who: 'Seller', subject: () => 'Your Social Tap day: 4 orders, 3 bookings',
      body: () => `<h3>Yesterday at a glance</h3><div class="em-box">${sumRows([['Paid orders', '4'], ['Waiting for you to accept', '1'], ['Bookings', '3'], ['Cancellations', '0'], ['Net sales', '£342.00']])}</div><a class="em-btn" href="${R}app/brand/sales/">Open Sales &amp; Bookings</a>` }
  };
  function emailHTML(id, d) {
    const e = EMAILS[id]; if (!e) return '';
    return `<div class="em-wrap"><div class="em-meta"><span>To: <b>${esc(d.to || e.who)}</b></span><span>From: <b>${esc(d.from || 'Social Tap')}</b> &lt;no-reply@socialtap.co.uk&gt;</span><span>Subject: <b>${esc(e.subject(d))}</b></span></div>
      <div class="em"><div class="em-top"><img src="${IMG}logo-light.svg" alt="Social Tap"><span>${esc(d.seller || '')}</span></div><div class="em-body">${e.body(d)}</div>
      <div class="em-foot">Sent by Social Tap on behalf of ${esc(d.seller || 'Social Tap')}. You're getting this because of an order or booking you made. Social Tap Ltd, Manchester.</div></div></div>`;
  }
  function showEmail(id, d) { modal({ title: 'Email sent', sub: EMAILS[id].name, body: emailHTML(id, d), wide: true, foot: '<button class="btn btn--pink btn--sm" data-x>Close</button>' }); }
  const emailLink = (id, txt = 'Email sent – view') => `<button type="button" class="sh-link" data-email="${id}"><i class="ph-bold ph-envelope-simple"></i>${txt}</button>`;

  /* ---------- shell ---------- */
  /* ---------- connected demo (../../app/assets/st-link.js): who sent this customer, and the sale record ---------- */
  // the creator link this customer arrived through, if it was for one of the businesses on this page
  function cameFrom(biz) {
    try {
      const a = window.stLink && window.stLink.attr();
      if (!a || !a.camp || ![].concat(biz || []).includes(a.camp.biz)) return null;
      return a;
    } catch (e) { return null; }
  }
  // one call per thing a customer completes (order, booking, ticket, claim, enquiry); the ref keeps it to one record
  function sale(o) { try { return window.stLink ? window.stLink.sale(o) : null; } catch (e) { return null; } }
  // date text and number for the sales record: 'Tue 7 Apr 2026, 2:00pm' and 20260407
  const saleWhen = (d, h, m) => DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear() + (h == null ? '' : ', ' + t12(h, m || 0));
  const saleTs = d => d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();

  function shell({ who, links = 'default', demo = '', biz }) {
    const seller = who && who.seller ? SELLERS[who.seller] : null, cr = who && who.creator ? CREATORS[who.creator] : null;
    const mark = cr ? `<span class="sh-mark sh-mark--round"><img src="${cr.img}" alt=""></span>` : `<span class="sh-mark" style="background:${seller ? seller.bg : 'var(--ink)'}">${seller ? esc(seller.mark) : 'ST'}</span>`;
    const title = cr ? cr.name + (who.title ? ' · ' + who.title : '') : seller ? seller.name : 'Social Tap';
    const sub = who && who.sub ? who.sub : seller ? seller.where : cr ? cr.handle : '';
    const bar = document.createElement('div');
    bar.className = 'sh-demo';
    bar.innerHTML = `<span>Design demo · example data · set on an example day, <strong>Fri 20 Mar 2026</strong></span>${demo}`;
    const head = document.createElement('header');
    head.className = 'sh-head';
    head.innerHTML = `<div class="sh-wrap sh-head-in">${who && who.home && who.home !== '#' ? `<a class="sh-seller" href="${who.home}">` : '<div class="sh-seller">'}${mark}<span><b>${esc(title)}</b><small>${esc(sub)}</small></span>${who && who.home && who.home !== '#' ? '</a>' : '</div>'}
      <nav class="sh-head-links" aria-label="Customer links"><a href="../manage-booking/index.html"><i class="ph-bold ph-calendar-check"></i><span>Manage my booking</span></a>
      <a href="../help/index.html"><i class="ph-bold ph-package"></i><span>Help with an order</span></a>
      <span class="sh-by"><span>Powered by</span><img src="${IMG}logo.svg" alt="Social Tap" width="34" height="30"></span></nav></div>`;
    const foot = document.createElement('footer');
    foot.className = 'sh-foot';
    foot.innerHTML = `<div class="sh-wrap sh-foot-in"><span class="sh-foot-logo"><img src="${IMG}logo.svg" alt="Social Tap" width="34" height="30">Secure checkout and bookings by Social Tap</span>
      <nav aria-label="Footer"><a href="../manage-booking/index.html">Manage my booking</a><a href="../help/index.html">Help with an order</a><a href="${R}fees-payouts/index.html">How payments work</a><a href="#" data-chat="I need help with a purchase">Chat to us</a></nav></div>`;
    document.body.prepend(head); document.body.prepend(bar); document.body.appendChild(foot);
    const a = cameFrom(biz || (seller ? seller.id : ''));
    if (a) {
      const c = document.createElement('div');
      c.className = 'sh-credit'; c.setAttribute('role', 'note');
      c.innerHTML = `<div class="sh-wrap sh-credit-in"><i class="ph-bold ph-link-simple" aria-hidden="true"></i><span>You came from <b>${esc(a.name)}</b>'s link · ${esc(a.camp.title)} campaign</span></div>`;
      head.after(c);
    }
    return bar;
  }

  /* global clicks: emails, copy */
  document.addEventListener('click', e => {
    const em = e.target.closest('[data-email]');
    if (em) { e.preventDefault(); const d = (SHOP.emailData && SHOP.emailData(em.dataset.email, em)) || {}; showEmail(em.dataset.email, d); return; }
    const cp = e.target.closest('[data-copy]');
    if (cp) { e.preventDefault(); try { navigator.clipboard && navigator.clipboard.writeText(cp.dataset.copy).catch(function () { /* clipboard not allowed */ }); } catch (er) { /* blocked */ } toast('Copied: ' + cp.dataset.copy); }
  });

  /* inline field check (no alert): returns true if all good */
  function check(scope) {
    let ok = true, first = null;
    $$('[data-req], [data-fmt]', scope).forEach(inp => {
      const v = inp.type === 'checkbox' ? inp.checked : inp.value.trim();
      if (!v && !inp.hasAttribute('data-req')) { inp.classList.remove('is-bad'); const e0 = inp.closest('.sh-field') && inp.closest('.sh-field').querySelector('.sh-err'); if (e0) e0.classList.remove('is-on'); return; }
      let bad = !v;
      const f = inp.dataset.fmt;
      if (!bad && f === 'name') bad = !/[A-Za-zÀ-ɏ].*[A-Za-zÀ-ɏ]/.test(v) || /\d/.test(v);
      if (!bad && f === 'tel') bad = !/^(\+44|0044|0)7\d{9}$/.test(v.replace(/\(0\)/, '').replace(/[\s().-]/g, ''));   // UK mobiles only (QA W-097)
      if (!bad && f === 'postcode') bad = !/^(GIR ?0AA|[A-PR-UWYZ]([0-9]{1,2}|[A-HK-Y][0-9]([0-9]|[ABEHMNPRV-Y])?|[0-9][A-HJKPS-UW]) ?[0-9][ABD-HJLNP-UW-Z]{2})$/i.test(v);
      if (!bad && inp.type === 'date') { const d = new Date(v + 'T12:00:00'); bad = isNaN(d) || (inp.min && v < inp.min) || (inp.max && v > inp.max); }
      if (!bad && f === 'future') { const d = new Date(v + 'T23:59:59'); bad = isNaN(d) || d < NOW; }
      if (!bad && inp.type === 'email') bad = !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(inp.value.trim());
      if (!bad && inp.dataset.min) bad = inp.value.trim().length < +inp.dataset.min;
      inp.classList.toggle('is-bad', bad);
      const er = inp.closest('.sh-field, .sh-check') && inp.closest('.sh-field, .sh-check').querySelector('.sh-err');
      if (er) er.classList.toggle('is-on', bad);
      if (bad) { ok = false; first = first || inp; }
    });
    if (first) first.focus();
    return ok;
  }
  document.addEventListener('input', e => { if (e.target.classList && e.target.classList.contains('is-bad')) { e.target.classList.remove('is-bad'); const er = e.target.closest('.sh-field') && e.target.closest('.sh-field').querySelector('.sh-err'); if (er) er.classList.remove('is-on'); } });
  const field = (label, inner, err, sub) => `<label class="sh-field"><span>${label}${sub ? ' <small>' + sub + '</small>' : ''}</span>${inner}${err ? `<span class="sh-err">${err}</span>` : ''}</label>`;

  // tabs: the dark box slides, the new content fades in and the page changes height smoothly (QA S-025)
  function tabLine() {
    document.querySelectorAll('.sh-tabs').forEach(r => {
      const t = r.querySelector('.sh-tab.is-on'); if (!t) return;
      r.style.setProperty('--tx', t.offsetLeft + 'px'); r.style.setProperty('--ty', t.offsetTop + 'px'); r.style.setProperty('--th', t.offsetHeight + 'px'); r.style.setProperty('--tw', t.offsetWidth + 'px');
      if (!r.classList.contains('has-line')) { r.offsetWidth; r.classList.add('has-line'); }
    });
  }
  function switchTab(btn, key) {
    btn.parentNode.querySelectorAll('.sh-tab').forEach(b => { b.classList.toggle('is-on', b === btn); b.setAttribute('aria-selected', b === btn); });
    tabLine();
    const panes = [...document.querySelectorAll('[data-pane]')], was = panes.find(p => !p.hidden), now = panes.find(p => p.dataset.pane === key);
    if (!now || was === now) return;
    const from = was ? was.offsetHeight : 0;
    panes.forEach(p => { if (p._anim) p._anim.cancel(); p.hidden = p !== now; });
    if (!now.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const to = now.offsetHeight, o = { duration: 320, easing: 'cubic-bezier(.3,.7,.3,1)' };
    now.classList.add('is-moving');
    const a = now._anim = now.animate([{ height: from + 'px' }, { height: to + 'px' }], o);
    [...now.children].forEach(c => c.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], o));
    a.onfinish = a.oncancel = () => { if (now._anim === a) { now._anim = null; now.classList.remove('is-moving'); } };
  }

  const SHOP = window.SHOP = {
    $, $$, R, IMG, esc, money, gbp, NOW, DAYS, DAYS_L, MON, t12, dLong, dFull, dt, addH, ymd, fromYmd, ukZone, nyTime,
    SELLERS, CREATORS, PRODUCTS, PRICE0, catEdit, CODES, linkCode, SRC, store, nextId, qs, toast, modal, closeModal, qr, EMAILS, emailHTML, showEmail, emailLink,
    shell, check, field, sumRows, cameFrom, sale, saleWhen, saleTs, switchTab, pages: {}, emailData: null
  };

  document.addEventListener('DOMContentLoaded', () => {
    const p = document.body.dataset.shop;
    if (SHOP.pages[p]) SHOP.pages[p]();
    tabLine(); addEventListener('resize', tabLine); if (document.fonts) document.fonts.ready.then(tabLine);
  });
})();
