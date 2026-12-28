/* Tilleul, version 2: homepage concept. Availability is sample data standing in for the booking provider's API. */
(() => {
const root = document.documentElement;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const params = new URLSearchParams(location.search);

/* ---------- text ---------- */
const T = {
  fr: {
    guest: n => n + (n > 1 ? ' personnes' : ' personne'), g: n => n + ' pers.',
    today: 'Aujourd’hui', tomorrow: 'Demain', cta: 'Réserver', full: 'complet', few: n => 'reste ' + n,
    openNow: h => 'Ouvert, dernières commandes à ' + h, opens: w => 'Fermé pour l’instant, ouvre ' + w, at: ' à ',
    noSlot: 'Aucune table à ce service', other: 'Voir un autre jour',
    next: 'Prochaine table libre : ', cart: 'Votre table', cartSel: 'Votre sélection', sig: 'Signature',
    seat: { cour: 'La cour', salle: 'La salle', comptoir: 'Côté cuisine' }, seatL: 'Votre place',
    ups: { midi: 'Pour bien commencer', soir: 'Pour une belle soirée' }, add: 'Ajouter', added: 'Ajouté', remove: 'Retirer',
    gift: 'Bon cadeau', giftSub: 'Envoyé par e-mail', giftAdd: 'Offrir un bon de ',
    onsite: 'À régler sur place', now: 'À régler maintenant', free: 'Réservation sans frais', confirm: 'Confirmer ma table', pay: 'Payer ',
    addTable: 'Ajouter une table', rmTable: 'Retirer la table', empty: 'Votre sélection est vide.', forN: n => 'pour ' + n,
    prov: 'Ici s’ouvre le module de réservation du restaurant (Zenchef, TheFork, SevenRooms…), déjà rempli avec les choix du client.',
    name: 'Nom', mail: 'E-mail', tel: 'Téléphone', back: 'Modifier', finish: 'Valider (démo)', err: 'Merci d’indiquer votre nom et un e-mail valide.',
    done: 'À très vite !', doneT: 'Démonstration : aucune réservation n’a été envoyée. Le client recevrait ici sa confirmation par e-mail et SMS.', ics: 'Ajouter à mon agenda', close: 'Fermer',
    days: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'], closed: 'Fermé', langBtn: 'EN', langAria: 'Switch to English',
    noteOf: 'Pourquoi ce choix', noteNext: 'Suivant', notePrev: 'Précédent'
  },
  en: {
    guest: n => n + (n > 1 ? ' guests' : ' guest'), g: n => n + (n > 1 ? ' guests' : ' guest'),
    today: 'Today', tomorrow: 'Tomorrow', cta: 'Book', full: 'full', few: n => n + ' left',
    openNow: h => 'Open now, last orders at ' + h, opens: w => 'Closed for now, opens ' + w, at: ' at ',
    noSlot: 'No table left for this service', other: 'Try another day',
    next: 'Next free table: ', cart: 'Your table', cartSel: 'Your selection', sig: 'Signature',
    seat: { cour: 'Courtyard', salle: 'Dining room', comptoir: 'By the kitchen' }, seatL: 'Your seat',
    ups: { midi: 'A good way to start', soir: 'Make an evening of it' }, add: 'Add', added: 'Added', remove: 'Remove',
    gift: 'Gift voucher', giftSub: 'Sent by email', giftAdd: 'Give a voucher for ',
    onsite: 'Pay at the restaurant', now: 'Pay now', free: 'No booking fee', confirm: 'Confirm my table', pay: 'Pay ',
    addTable: 'Add a table', rmTable: 'Remove the table', empty: 'Your selection is empty.', forN: n => 'for ' + n,
    prov: 'The restaurant’s booking tool opens here (Zenchef, TheFork, SevenRooms…), already filled in with the guest’s choices.',
    name: 'Name', mail: 'Email', tel: 'Phone', back: 'Edit', finish: 'Confirm (demo)', err: 'Please enter your name and a valid email.',
    done: 'See you soon!', doneT: 'Demo only: no booking was sent. The guest would get a confirmation here, by email and text.', ics: 'Add to my calendar', close: 'Close',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], closed: 'Closed', langBtn: 'FR', langAria: 'Passer en français',
    noteOf: 'Why it is here', noteNext: 'Next', notePrev: 'Previous'
  }
};
let lang = root.lang;
const t = () => T[lang];
const L = o => o[lang];
const eur = n => lang === 'fr' ? n + ' €' : '€' + n;
const hour = h => lang === 'fr' ? h.replace(':', 'h') : h;
$$('[data-en]').forEach(e => e._fr = e.innerHTML);

/* ---------- dates, always in Paris time ---------- */
const HOURS = { midi: ['12:00', '12:15', '12:30', '13:00', '13:15', '13:30'], soir: ['19:00', '19:30', '20:00', '20:30', '21:00', '21:30'] };
const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date()).map(x => [x.type, x.value]));
const todayISO = `${p.year}-${p.month}-${p.day}`, clock = `${p.hour}:${p.minute}`;
const D = iso => new Date(iso + 'T12:00:00Z');
const plus = (iso, n) => { const d = D(iso); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const dow = iso => D(iso).getUTCDay();
const isOpen = (iso, s) => dow(iso) !== 1 && !(dow(iso) === 0 && s === 'soir');
const dayName = (iso, long) => {
  if (iso === todayISO) return t().today;
  if (iso === plus(todayISO, 1)) return t().tomorrow;
  const s = new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { weekday: long ? 'long' : 'short', day: 'numeric', month: long ? 'long' : 'short', timeZone: 'UTC' }).format(D(iso));
  return s[0].toUpperCase() + s.slice(1);
};
/* returns seats left: 0 = full. Replace with the provider's availability call. */
const left = (iso, time) => {
  if (iso === todayISO && time <= clock) return 0;
  let h = 7; for (const c of iso + time) h = (h * 31 + c.charCodeAt(0)) % 9973;
  const m = h % 11; return m < 2 ? 0 : m < 4 ? m : 9;
};
const daysFor = s => { const a = []; for (let i = 0; a.length < 14; i++) { const d = plus(todayISO, i); if (isOpen(d, s) && HOURS[s].some(h => left(d, h))) a.push(d); } return a; };
const pick = (iso, s) => { const best = s === 'midi' ? ['12:30', '13:00'] : ['20:00', '19:30', '20:30']; return [...best, ...HOURS[s]].find(h => left(iso, h)); };

/* ---------- state ---------- */
const UP = {
  menu5: { s: 'soir', p: 62, per: 1, img: '../images/t-poisson.webp', fr: 'Menu du chef en 5 temps', en: 'Chef’s menu, 5 courses' },
  vins: { s: 'soir', p: 34, per: 1, img: '../images/t-vin.webp', fr: 'Accord mets et vins', en: 'Wine pairing' },
  coupe: { s: 'soir', p: 14, per: 1, img: '../images/t-coupe.webp', fr: 'Verre de bienvenue', en: 'Welcome glass of wine' },
  bougie: { s: 'soir', p: 18, per: 0, img: '../images/t-chocolat.webp', fr: 'Gâteau d’anniversaire, bougies', en: 'Birthday cake with candles' },
  formule: { s: 'midi', p: 31, per: 1, img: '../images/t-bavette.webp', fr: 'Formule complète, 3 plats', en: 'Full set lunch, 3 courses' },
  verre: { s: 'midi', p: 7, per: 1, img: '../images/t-vin.webp', fr: 'Verre de beaujolais', en: 'Glass of Beaujolais' },
  gourmand: { s: 'midi', p: 9, per: 1, img: '../images/t-fraises.webp', fr: 'Café gourmand', en: 'Coffee with mini desserts' }
};
const s0 = params.get('service');
const st = { service: s0 === 'midi' || s0 === 'soir' ? s0 : +p.hour >= 5 && +p.hour < 14 ? 'midi' : 'soir', guests: 2, date: '', time: '', seat: 'cour', table: false, extras: new Set(), gifts: [], amt: 100, step: 'edit' };
st.date = daysFor(st.service)[0]; st.time = pick(st.date, st.service);

/* ---------- render ---------- */
const SVC = { midi: { fr: 'Midi', en: 'Lunch' }, soir: { fr: 'Soir', en: 'Dinner' } };
const svcHTML = () => ['midi', 'soir'].map(s => `<button type="button" data-svcset="${s}" aria-pressed="${s === st.service}">${L(SVC[s])}</button>`).join('');
const slotHTML = s => HOURS[s].map(h => { const n = left(st.date, h); return `<button type="button" class="slot" data-time="${h}" aria-pressed="${h === st.time}" ${n ? '' : 'disabled'}><span>${hour(h)}</span>${n === 0 ? ` <small>${t().full}</small>` : n < 5 ? ` <small>${t().few(n)}</small>` : ''}</button>`; }).join('');
const optG = () => [1, 2, 3, 4, 5, 6, 7].map(n => `<option value="${n}" ${n === st.guests ? 'selected' : ''}>${t().g(n)}</option>`).join('');
const optD = () => daysFor(st.service).map(d => `<option value="${d}" ${d === st.date ? 'selected' : ''}>${dayName(d)}</option>`).join('');
const isOpenDay = d => ['midi', 'soir'].some(s => isOpen(d, s) && HOURS[s].some(h => left(d, h)));
const allDays = () => { const a = []; for (let i = 0; a.length < 14; i++) { const d = plus(todayISO, i); if (isOpenDay(d)) a.push(d); } return a; };
const dayText = d => { const x = dayName(d); return d <= plus(todayISO, 1) || lang === 'fr' ? x[0].toLowerCase() + x.slice(1) : x; };
function renderBook() {
  const f = $('[data-bk]');
  $('[data-guests]', f).innerHTML = optG(); $('[data-v=g]').textContent = st.guests;
  $('[data-date]', f).innerHTML = allDays().map(d => `<option value="${d}" ${d === st.date ? 'selected' : ''}>${dayName(d, 1)}</option>`).join(''); $('[data-v=d]').textContent = dayText(st.date);
  $('[data-timesel]').innerHTML = ['midi', 'soir'].filter(s => isOpen(st.date, s)).map(s => `<optgroup label="${L(SVC[s])}">${HOURS[s].map(h => `<option value="${h}" ${h === st.time ? 'selected' : ''} ${left(st.date, h) ? '' : 'disabled'}>${hour(h)}${left(st.date, h) ? '' : ', ' + t().full}</option>`).join('')}</optgroup>`).join(''); $('[data-v=t]').textContent = hour(st.time);
  $('[data-cta3]').textContent = `${t().cta} ${hour(st.time)}, ${t().g(st.guests)}`;
  $('[data-lslots]').innerHTML = HOURS[st.service].map(h => `<button type="button" data-final="${h}" ${left(st.date, h) ? '' : 'disabled'}>${hour(h)}</button>`).join('');
  $('[data-next]').textContent = `${dayName(st.date, 1)}, ${L(SVC[st.service]).toLowerCase()}, ${t().guest(st.guests)}`;
}
function renderStatus() {
  const d = dow(todayISO), late = d === 0 ? '14:30' : '14:00', fr = lang === 'fr';
  const open = (isOpen(todayISO, 'midi') && clock >= '12:00' && clock < late) || (isOpen(todayISO, 'soir') && clock >= '19:00' && clock < '22:00');
  let day = todayISO, h; if (!open) for (let i = 0; !h; i++) { day = plus(todayISO, i); h = ['midi', 'soir'].filter(s => isOpen(day, s)).map(s => HOURS[s][0]).find(x => i || x > clock); }
  $('[data-status]').textContent = open ? (fr ? 'Ouvert maintenant' : 'Open now') : (fr ? 'Ouvre ' : 'Opens ') + dayName(day, 1).toLowerCase() + t().at + hour(h);
}
const pct = h => { const [a, b] = h.split(':'); return ((+a + b / 60 - 11) / 12 * 100).toFixed(2); };
function renderHours() {
  const td = (dow(todayISO) + 6) % 7, r = (a, b) => hour(a) + ' – ' + hour(b);
  $('[data-hours]').innerHTML = '<tbody>' + t().days.map((n, i) => {
    const w = i === 0 ? [] : i === 6 ? [['12:00', '14:30']] : [['12:00', '14:00'], ['19:00', '22:00']], now = i === td && clock > '11:00' && clock < '23:00';
    return `<tr class="${i === td ? 'today' : ''}"><th scope="row">${n}</th><td><div class="bar" aria-hidden="true">${w.map(x => `<i style="left:${pct(x[0])}%;width:${pct(x[1]) - pct(x[0])}%"></i>`).join('')}${now ? `<u style="left:${pct(clock)}%"></u>` : ''}</div></td><td>${w.map(x => `<small>${r(x[0], x[1])}</small>`).join('') || t().closed}</td></tr>`;
  }).join('') + '</tbody>';
}
function renderGift() {
  $$('[data-amt]').forEach(b => { b.textContent = eur(b.dataset.amt); b.setAttribute('aria-pressed', +b.dataset.amt === st.amt); });
  $('[data-bon]').textContent = eur(st.amt);
  $('[data-gift]').textContent = t().giftAdd + eur(st.amt);
}

const VOICE = [
  { fr: ['Dîner à deux', 'On venait pour une heure, on est restés trois. La cour, les lumières, la côte de cochon partagée. La prochaine est déjà réservée.', 'Camille R., juin'], en: ['Dinner for two', 'We came for an hour and stayed for three. The courtyard, the lights, the pork chop we shared. The next one is already booked.', 'Camille R., June'], set: { service: 'soir', guests: 2, seat: 'cour' } },
  { fr: ['Déjeuner de travail', 'Assis à 12h30, café à 13h15. Mes clients ont parlé de la bavette pendant tout le trajet du retour.', 'Marc D., vient chaque mois'], en: ['Working lunch', 'Seated at 12:30, coffee at 13:15. My clients talked about the steak all the way back.', 'Marc D., here every month'], set: { service: 'midi', guests: 4, seat: 'salle' } },
  { fr: ['Repas en famille', 'Les enfants ont eu leur menu, mes parents leur place à l’ombre, et moi un repas chaud. Un petit miracle.', 'Inès B., un dimanche midi'], en: ['Family lunch', 'The kids had their own menu, my parents had their spot in the shade, and I had a hot meal. A small miracle.', 'Inès B., Sunday lunch'], set: { service: 'midi', guests: 5, seat: 'cour' } }
];
const STARS = '<svg class="stars" viewBox="0 0 120 24" aria-hidden="true">' + [0, 1, 2, 3, 4].map(i => `<path transform="translate(${i * 24})" d="m12 2 3 6.300 6.900.900-5 4.800 1.200 6.900L12 17.600l-6.100 3.300 1.200-6.900-5-4.800 6.900-.900z"/>`).join('') + '</svg>';
const VIMG = [['../images/cochon.webp', 800, 600], ['../images/bavette.webp', 1100, 800], ['../images/famille.webp', 1100, 1000]];
let vi = 0;
function renderVoices() {
  const fr = lang === 'fr', v = VOICE[vi], x = L(v);
  $('[data-voices]').innerHTML = `<div class="v-q" id="v-panel" role="tabpanel"><blockquote>${fr ? '«\u00a0' + x[1] + '\u00a0»' : '“' + x[1] + '”'}</blockquote><div class="v-who"><p><strong>${x[2]}</strong><span>${x[0]}, ${t().guest(v.set.guests)}</span></p><button type="button" class="btn" data-preset="${vi}">${fr ? 'Réserver la même table' : 'Book the same table'}</button></div></div><div class="v-tabs" role="tablist" aria-label="${fr ? 'Avis' : 'Reviews'}">${VOICE.map((o, i) => `<button type="button" role="tab" aria-controls="v-panel" aria-selected="${i === vi}" tabindex="${i === vi ? 0 : -1}" data-vt="${i}"><img src="${VIMG[i][0]}" width="84" height="84" loading="lazy" alt="">${L(o)[0]}</button>`).join('')}</div>`;
}
let room = 'cour';
const ROOM = { cour: { fr: 'Verte, couverte et chauffée', en: 'Green, covered and heated' }, salle: { fr: 'Claire, avec de la place pour parler', en: 'Bright, with room to talk' }, comptoir: { fr: 'Animé, tout près des cuisiniers', en: 'Lively, close to the chefs' } };
function renderRooms() {
  $('[data-rooms]').innerHTML = Object.keys(ROOM).map(k => `<div class="r-tab ${k === room ? 'on' : ''}"><button type="button" data-room="${k}" aria-pressed="${k === room}">${t().seat[k]}</button><p>${L(ROOM[k])}</p><button type="button" class="btn btn-sun" data-seat="${k}">${lang === 'fr' ? 'Réserver ici' : 'Book this seat'}</button></div>`).join('');
  setRoom(room);
}
function setRoom(k) { room = k; $$('[data-ri]').forEach(i => i.classList.toggle('on', i.dataset.ri === k)); $$('.r-tab').forEach(d => { const b = $('[data-room]', d), on = b.dataset.room === k; d.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); }
const pic = $('[data-pic]');
function setPic(li) {
  const src = li && li.dataset.img; if (!src) return;
  $('span', pic).textContent = $('h4', li).textContent;
  if (pic._s === src) return; pic._s = src;
  const im = new Image(); im.alt = ''; im.src = src; pic.append(im);
  setTimeout(() => { const a = [...pic.querySelectorAll('img')]; if (a[a.length - 1] === im) a.slice(0, -1).forEach(x => x.remove()); }, 750);
}

/* ---------- cart ---------- */
const cart = $('[data-cart]'), body = $('[data-cart-body]'), foot = $('[data-cart-foot]');
const lineP = k => UP[k].p * (UP[k].per ? st.guests : 1);
const summary = () => `${dayName(st.date, 1)}${t().at}${hour(st.time)}, ${t().guest(st.guests)}, ${t().seat[st.seat].toLowerCase()}`;
const live = () => [...st.extras].filter(k => UP[k].s === st.service);
function renderCart() {
  const site = st.table ? live().reduce((a, k) => a + lineP(k), 0) : 0, now = st.gifts.reduce((a, b) => a + b, 0);
  $('[data-cart-title]').textContent = st.table && !st.gifts.length ? t().cart : t().cartSel;
  if (st.step === 'form') {
    body.innerHTML = `<div class="prov"><p>${t().prov}</p>${st.table ? `<p style="color:var(--blue);font-weight:600">${summary()}</p>` : ''}<form class="f-in" data-form novalidate><label><span>${t().name}</span><input name="name" autocomplete="name"></label><label><span>${t().mail}</span><input name="mail" type="email" autocomplete="email"></label><label><span>${t().tel}</span><input name="tel" type="tel" autocomplete="tel"></label><p class="err" role="alert" data-err></p></form></div><button type="button" class="link" data-back>${t().back}</button>`;
    foot.innerHTML = `<button type="button" class="btn" data-finish>${t().finish}</button>`; foot.hidden = false; return;
  }
  if (st.step === 'done') {
    body.innerHTML = `<div class="done"><svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="48"/><path d="m30 50 13 13 25-28"/></svg><h3>${t().done}</h3>${st.table ? `<p><strong>${summary()}</strong></p>` : ''}<p class="fine">${t().doneT}</p>${st.table ? `<button type="button" class="btn btn-line" data-ics>${t().ics}</button>` : ''}</div>`;
    foot.innerHTML = `<button type="button" class="btn" data-close>${t().close}</button>`; foot.hidden = false; return;
  }
  let h = '';
  if (st.table) {
    h += `<div class="tkt"><div class="tkt-t"><b>${hour(st.time)}</b><span>${dayName(st.date, 1)}, ${t().guest(st.guests)}</span></div>
      <div class="svc" role="group" aria-label="Service">${svcHTML()}</div>
      <div class="tkt-f"><label><span>${lang === 'fr' ? 'Couverts' : 'Guests'}</span><select data-guests>${optG()}</select></label><label><span>${lang === 'fr' ? 'Jour' : 'Day'}</span><select data-date>${optD()}</select></label></div>
      <div class="times">${slotHTML(st.service)}</div>
      <div class="spots" role="group" aria-label="${t().seatL}">${Object.entries(t().seat).map(([k, v]) => `<button type="button" data-spot="${k}" aria-pressed="${k === st.seat}">${v}</button>`).join('')}</div></div>
      <h3>${t().ups[st.service]}</h3>` +
      Object.entries(UP).filter(([, u]) => u.s === st.service).map(([k, u]) => { const on = st.extras.has(k); return `<div class="up"><img src="${u.img}" width="72" height="72" alt=""><div><strong>${L(u)}</strong><span>${eur(u.p)}${u.per ? (lang === 'fr' ? ' par pers.' : ' per guest') : ''}${on && u.per ? `, ${eur(lineP(k))} ${t().forN(st.guests)}` : ''}</span></div><button type="button" data-up="${k}" aria-pressed="${on}" aria-label="${on ? t().remove : t().add} : ${L(u)}">${on ? t().added : t().add}</button></div>`; }).join('');
  }
  if (st.gifts.length) h += `<h3>${t().gift}</h3>` + st.gifts.map((g, i) => `<div class="up"><div class="bonmini">${eur(g)}</div><div><strong>${t().gift}</strong><span>${t().giftSub}</span></div><button type="button" data-ungift="${i}">${t().remove}</button></div>`).join('');
  if (st.table && st.gifts.length) h += `<button type="button" class="link" data-untable>${t().rmTable}</button>`;
  if (!st.table) h += `<div class="empty">${st.gifts.length ? '' : `<p>${t().empty}</p>`}<button type="button" class="btn btn-line" data-retable>${t().addTable}</button></div>`;
  const y = body.scrollTop; body.innerHTML = h; body.scrollTop = y;
  foot.hidden = !st.table && !now;
  foot.innerHTML = `<div class="sum">${st.table ? (site ? `<p><span>${t().onsite}</span><b>${eur(site)}</b></p>` : `<p><span>${t().free}</span></p>`) : ''}${now ? `<p><span>${t().now}</span><b>${eur(now)}</b></p>` : ''}</div><button type="button" class="btn" data-next-step>${st.table ? t().confirm : t().pay + eur(now)}</button>`;
}
function openCart() { st.step = 'edit'; renderCart(); if (!cart.open) { cart.showModal(); } body.scrollTop = 0; }
/* re-render while keeping keyboard focus on the same control */
function refresh() {
  const a = document.activeElement; let sel = '';
  if (a && a.dataset) for (const k of ['guests', 'date', 'timesel', 'time', 'svcset', 'spot', 'up']) if (a.dataset[k] !== undefined) sel = `[data-${k}${a.dataset[k] ? `="${a.dataset[k]}"` : ''}]`;
  const host = a && a.closest('[data-cart],[data-bk]');
  renderBook(); if (cart.open) renderCart();
  if (sel && host) { const n = $(sel, host); n && n !== document.activeElement && n.focus({ preventScroll: true }); }
}
function setService(s) { st.service = s; const ds = daysFor(s); if (!ds.includes(st.date)) st.date = ds[0]; if (!HOURS[s].includes(st.time) || !left(st.date, st.time)) st.time = pick(st.date, s); refresh(); }

function finish() {
  const f = $('[data-form]'), n = f.elements.name, m = f.elements.mail, okN = n.value.trim(), okM = /^\S+@\S+\.\S+$/.test(m.value);
  n.parentNode.classList.toggle('bad', !okN); m.parentNode.classList.toggle('bad', !okM);
  if (!okN || !okM) { $('[data-err]').textContent = t().err; (okN ? m : n).focus(); return; }
  st.step = 'done'; renderCart();
}
function ics() {
  const d = st.date.replace(/-/g, ''), h = st.time.replace(':', '');
  const end = String(+h.slice(0, 2) + 2).padStart(2, '0') + h.slice(2);
  const s = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Tilleul//Demo//FR', 'BEGIN:VEVENT', `UID:${d}${h}@tilleul.example`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`, `DTSTART;TZID=Europe/Paris:${d}T${h}00`, `DTEND;TZID=Europe/Paris:${d}T${end}00`, `SUMMARY:Tilleul, ${t().guest(st.guests)}`, 'LOCATION:12 rue du Tilleul\\, 69002 Lyon', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([s], { type: 'text/calendar' })); a.download = 'tilleul.ics'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/* ---------- menu ---------- */
let tab = st.service; const filt = new Set();
function setTab(s, focus) {
  tab = s; $$('[data-tab]').forEach(b => { const on = b.dataset.tab === s; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); });
  $$('[data-list]').forEach(l => l.hidden = l.dataset.list !== s);
  setPic($(`[data-list=${s}] section:nth-child(2) li`));
  const mid = s === 'midi', fr = lang === 'fr';
  $('[data-deal]').innerHTML = mid ? (fr ? '<strong>Formule midi, 26&nbsp;€</strong><span>Entrée et plat, ou plat et dessert, servis en 45&nbsp;minutes.</span>' : '<strong>Set lunch, €26</strong><span>Starter and main, or main and dessert, served in 45 minutes.</span>') : (fr ? '<strong>Menu du chef, 62&nbsp;€</strong><span>Cinq temps, selon le marché du jour.</span>' : '<strong>Chef’s menu, €62</strong><span>Five courses from the day’s market.</span>');
  const b = $('[data-deal-btn]'); b.dataset.set = s; if (mid) delete b.dataset.add; else b.dataset.add = 'menu5';
  b.textContent = mid ? (fr ? 'Réserver pour midi' : 'Book for lunch') : (fr ? 'Réserver ce menu' : 'Book this menu');
}

/* ---------- language ---------- */
function setLang(l) {
  lang = l; root.lang = l; const fr = l === 'fr';
  $$('[data-en]').forEach(e => e.innerHTML = fr ? e._fr : e.dataset.en);
  $$('[data-lang-btn]').forEach(b => { b.textContent = t().langBtn; b.setAttribute('aria-label', t().langAria); });
  $('[data-lang-btn2]').textContent = fr ? 'English' : 'Français';
  $$('[data-fh]').forEach(b => b.textContent = b.dataset.fh.split(' ').map(hour).join(' – '));
  $$('[data-p]').forEach(b => b.textContent = eur(b.dataset.p));
  $('[data-rate]').textContent = fr ? '4,8 sur 5' : '4.8 out of 5'; $('[data-ratetxt]').innerHTML = `<b>${fr ? '4,8' : '4.8'}</b><span>${STARS}${fr ? 'sur 5, d’après 612 avis' : 'out of 5, from 612 reviews'}</span>`;
  document.title = fr ? 'Tilleul, bistrot à Lyon 2e | Réserver une table' : 'Tilleul, bistro in Lyon 2e | Book a table';
  renderBook(); renderStatus(); renderHours(); renderGift(); renderVoices(); renderRooms(); setTab(tab);
  $$('[data-ver]').forEach(a => a.search = '?lang=' + l + (params.has('notes') ? '&notes=1' : ''));
  if (cart.open) renderCart(); if (noteBox) showNote(noteI);
}

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const q = s => e.target.closest(s); let b;
  if (b = q('[data-svcset]')) return setService(b.dataset.svcset);
  if (b = q('[data-tab]')) return setTab(b.dataset.tab);
  if (q('[data-lang-btn],[data-lang-btn2]')) return setLang(lang === 'fr' ? 'en' : 'fr');
  if (b = q('[data-time]')) { st.time = b.dataset.time; return refresh(); }
  if (b = q('[data-room]')) return setRoom(b.dataset.room);
  if (b = q('[data-vt]')) { vi = +b.dataset.vt; renderVoices(); $(`[data-vt="${vi}"]`).focus({ preventScroll: true }); return; }
  if (b = q('[data-final]')) { st.time = b.dataset.final; st.table = true; renderBook(); return openCart(); }
  if (b = q('[data-seat]')) { st.seat = b.dataset.seat; st.table = true; return openCart(); }
  if (b = q('[data-preset]')) { const s = VOICE[+b.dataset.preset].set; st.guests = s.guests; st.seat = s.seat; st.table = true; setService(s.service); return openCart(); }
  if (b = q('[data-book]')) { st.table = true; if (b.dataset.set && b.dataset.set !== st.service) setService(b.dataset.set); if (b.dataset.add) st.extras.add(b.dataset.add); return openCart(); }
  if (b = q('[data-spot]')) { st.seat = b.dataset.spot; return refresh(); }
  if (b = q('[data-up]')) { const k = b.dataset.up; st.extras.has(k) ? st.extras.delete(k) : st.extras.add(k); return refresh(); }
  if (b = q('[data-ungift]')) { st.gifts.splice(+b.dataset.ungift, 1); return renderCart(); }
  if (q('[data-untable]')) { st.table = false; return renderCart(); }
  if (q('[data-retable]')) { st.table = true; return renderCart(); }
  if (b = q('[data-amt]')) { st.amt = +b.dataset.amt; return renderGift(); }
  if (q('[data-gift]')) { st.gifts.push(st.amt); return openCart(); }
  if (q('[data-next-step]')) { st.step = 'form'; renderCart(); body.scrollTop = 0; $('input', body).focus(); return; }
  if (q('[data-back]')) { st.step = 'edit'; return renderCart(); }
  if (q('[data-finish]')) return finish();
  if (q('[data-ics]')) return ics();
  if (b = q('[data-filter]')) { const f = b.dataset.filter; filt.has(f) ? filt.delete(f) : filt.add(f); b.setAttribute('aria-pressed', filt.has(f)); $$('.m-list li').forEach(li => li.classList.toggle('off', [...filt].some(f => !li.dataset.tags.split(' ').includes(f)))); return; }
  if (q('[data-menu-open]')) return $('[data-menu]').showModal();
  if (b = q('[data-close]')) return b.closest('dialog').close();
  if (q('.sheet nav a')) $('[data-menu]').close();
  if (b = q('[data-ng]')) return showNote(noteI + +b.dataset.ng, true);
  if (q('[data-nx]')) { noteBox.remove(); noteBox = null; return; }
  if (e.target === cart) cart.close();
});
document.addEventListener('change', e => {
  if (e.target.matches('[data-guests]')) { st.guests = +e.target.value; refresh(); }
  if (e.target.matches('[data-date]')) { st.date = e.target.value; if (!isOpen(st.date, st.service) || !HOURS[st.service].some(h => left(st.date, h))) st.service = st.service === 'midi' ? 'soir' : 'midi'; if (!HOURS[st.service].includes(st.time) || !left(st.date, st.time)) st.time = pick(st.date, st.service); refresh(); }
  if (e.target.matches('[data-timesel]')) { st.time = e.target.value; st.service = HOURS.midi.includes(st.time) ? 'midi' : 'soir'; refresh(); }
});
$('.m-list').addEventListener('pointerover', e => { const li = e.target.closest('li'); if (li) setPic(li); });
$('[data-voices]').addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d && e.target.matches('[data-vt]')) { e.preventDefault(); vi = (vi + d + VOICE.length) % VOICE.length; renderVoices(); $(`[data-vt="${vi}"]`).focus(); } });
addEventListener('scroll', () => $('.head').classList.toggle('past', scrollY > innerHeight * .5), { passive: true });
$('[data-bk]').addEventListener('submit', e => { e.preventDefault(); st.table = true; openCart(); });
body.addEventListener('input', e => { const l = e.target.closest('.bad'); if (l) { l.classList.remove('bad'); if (!$('.bad', body)) $('[data-err]').textContent = ''; } });
body.addEventListener('submit', e => { e.preventDefault(); finish(); });
$('.tools').addEventListener('keydown', e => { if (e.target.matches('[data-tab]') && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) setTab(tab === 'midi' ? 'soir' : 'midi', true); });
cart.addEventListener('close', () => { if (st.step === 'done') { st.step = 'edit'; st.table = false; st.gifts = []; st.extras.clear(); } });
new IntersectionObserver(([e]) => $('[data-dock]').classList.toggle('hide', e.isIntersecting)).observe($('[data-cta]'));
new IntersectionObserver(([e]) => $('[data-dock]').classList.toggle('low', e.isIntersecting)).observe($('[data-lslots]'));

/* ---------- design notes (?notes=1) ---------- */
const NOTES = [
  { fr: ['Le titre réserve la table', 'La phrase la plus grande de la page est aussi le formulaire. On la lit, on touche un mot, on réserve. Rien à chercher, rien à remplir.'], en: ['The headline books the table', 'The biggest sentence on the page is also the form. Read it, tap a word, book. Nothing to look for, nothing to fill in.'] },
  { fr: ['Quatre réponses rapides', 'Note, durée du déjeuner, cour, ouverture : ce que l’on vérifie avant de choisir.'], en: ['Four quick answers', 'Rating, lunch time, courtyard, opening: what people check before choosing.'] },
  { fr: ['Deux clients, deux envies', 'Le panneau que l’on regarde s’ouvre. Midi vend la rapidité, le soir vend le temps, chacun avec son prix et son bouton.'], en: ['Two guests, two moods', 'The panel you look at opens up. Lunch sells speed, dinner sells time, each with its own price and button.'] },
  { fr: ['Une carte qui se lit d’un trait', 'Une seule colonne, de grands noms, des prix alignés. La photo suit le plat survolé. Du vrai texte, donc visible sur Google et modifiable depuis l’admin.'], en: ['A menu you read in one go', 'One column, large names, aligned prices. The photo follows the dish you point at. Real text, so Google can read it and the admin panel can edit it.'] },
  { fr: ['On se projette', 'La salle remplit l’écran. On change de pièce d’un clic, puis on réserve cette place précise.'], en: ['Picture yourself there', 'The room fills the screen. Switch rooms in one click, then book that exact seat.'] },
  { fr: ['Les distances à l’échelle', 'La ligne est dessinée à l’échelle : on voit que tout vient de près. Cela justifie les prix mieux qu’un slogan.'], en: ['Distances drawn to scale', 'The line is drawn to scale, so people see that everything comes from nearby. It supports the prices better than a slogan.'] },
  { fr: ['Un avis à la fois', 'Une seule citation, en grand, se lit vraiment. On choisit l’occasion qui nous ressemble et on réserve la même table.'], en: ['One review at a time', 'A single large quote actually gets read. People pick the occasion that fits them and book the same table.'] },
  { fr: ['Deux ventes de plus', 'Le bon cadeau se voit avant de s’acheter. Les groupes ont leur propre chemin.'], en: ['Two extra sales', 'People see the voucher before they buy it. Groups get their own path.'] },
  { fr: ['Les horaires en un coup d’œil', 'Des barres plutôt qu’un tableau : aujourd’hui est en jaune, l’heure actuelle est marquée. Les questions en face évitent des appels.'], en: ['Hours at a glance', 'Bars instead of a table: today is yellow and the current time is marked. The questions beside it save phone calls.'] },
  { fr: ['Finir sur une heure précise', 'De vraies heures libres, en grand. Après le choix, le panneau propose vin, menu ou gâteau, puis l’outil tiers (Zenchef, TheFork…) prend le relais.'], en: ['End on an exact time', 'Real free times, in large type. After that, the panel suggests wine, a menu or a cake, then the third-party tool (Zenchef, TheFork…) takes over.'] }
];
let noteBox = null, noteI = 0;
function showNote(i, go) {
  noteI = (i + NOTES.length) % NOTES.length;
  if (!noteBox) { noteBox = document.createElement('aside'); noteBox.className = 'notes'; document.body.append(noteBox); }
  const n = L(NOTES[noteI]);
  noteBox.innerHTML = `<button type="button" class="x" data-nx aria-label="${t().close}"></button><small>${t().noteOf}, ${noteI + 1}/${NOTES.length}</small><h3>${n[0]}</h3><p>${n[1]}</p><div><button type="button" data-ng="-1">${t().notePrev}</button><button type="button" data-ng="1">${t().noteNext}</button></div>`;
  if (go) noteI < 1 ? scrollTo(0, 0) : $(`[data-note="${noteI + 1}"]`).scrollIntoView();
}

setLang(lang);
if (params.has('notes')) showNote(0);
})();
