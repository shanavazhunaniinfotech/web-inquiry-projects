/* Tilleul: homepage concept, version 2. Availability is sample data standing in for the booking provider's API. */
(() => {
const root = document.documentElement;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = matchMedia('(max-width: 900px)');
const params = new URLSearchParams(location.search);

/* ---------- text ---------- */
const T = {
  fr: {
    guest: n => n + (n > 1 ? ' personnes' : ' personne'), g: n => n + ' pers.',
    today: 'Aujourd’hui', tomorrow: 'Demain', cta: 'Réserver', full: 'complet', few: n => 'reste ' + n,
    openNow: h => 'Ouvert, dernières commandes à ' + h, opens: w => 'Fermé pour l’instant, ouvre ' + w, at: ' à ',
    noSlot: 'Aucune table à ce service', other: 'Voir un autre jour',
    next: 'Prochaine table libre : ', cart: 'Votre table', cartSel: 'Votre sélection', sig: 'Signature',
    seat: { cour: 'La cour', salle: 'La salle', comptoir: 'Le comptoir' }, seatL: 'Votre place',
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
    seat: { cour: 'Courtyard', salle: 'Dining room', comptoir: 'Counter' }, seatL: 'Your seat',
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
  menu5: { s: 'soir', p: 62, per: 1, img: '../images/plate-soir-s.webp', fr: 'Menu Tilleul en 5 temps', en: 'Tilleul menu, 5 courses' },
  vins: { s: 'soir', p: 34, per: 1, img: '../images/vin.webp', fr: 'Accord mets et vins', en: 'Wine pairing' },
  coupe: { s: 'soir', p: 14, per: 1, img: '../images/coupe.webp', fr: 'Verre de bienvenue', en: 'Welcome glass of wine' },
  bougie: { s: 'soir', p: 18, per: 0, img: '../images/t-chocolat.webp', fr: 'Gâteau d’anniversaire, bougies', en: 'Birthday cake with candles' },
  formule: { s: 'midi', p: 31, per: 1, img: '../images/plate-midi-s.webp', fr: 'Formule complète, 3 plats', en: 'Full set lunch, 3 courses' },
  verre: { s: 'midi', p: 7, per: 1, img: '../images/vin.webp', fr: 'Verre de beaujolais', en: 'Glass of Beaujolais' },
  gourmand: { s: 'midi', p: 9, per: 1, img: '../images/t-fraises.webp', fr: 'Café gourmand', en: 'Coffee with mini desserts' }
};
const st = { service: root.dataset.service, guests: 2, date: '', time: '', seat: 'cour', table: false, extras: new Set(), gifts: [], amt: 100, step: 'edit' };
st.date = daysFor(st.service)[0]; st.time = pick(st.date, st.service);

/* ---------- render ---------- */
function slotHTML(s) {
  return HOURS[s].map((h, i) => {
    const n = left(st.date, h), on = h === st.time;
    return `<button type="button" class="slot" style="--i:${i};--n:${HOURS[s].length}" data-time="${h}" aria-pressed="${on}" ${n ? '' : 'disabled'}>${hour(h)}${n === 0 ? `<small>${t().full}</small>` : n < 5 ? `<small>${t().few(n)}</small>` : ''}</button>`;
  }).join('');
}
const optG = () => [1, 2, 3, 4, 5, 6, 7].map(n => `<option value="${n}" ${n === st.guests ? 'selected' : ''}>${t().g(n)}</option>`).join('');
const optD = () => daysFor(st.service).map(d => `<option value="${d}" ${d === st.date ? 'selected' : ''}>${dayName(d)}</option>`).join('');

function renderBook() {
  $('[data-bar] [data-guests]').innerHTML = optG();
  $('[data-bar] [data-date]').innerHTML = optD();
  renderTimes();
  const c = `${t().cta} ${hour(st.time)}`;
  $('[data-cta]').textContent = c;
  $('[data-cta2]').textContent = c;
  $('[data-cta3]').textContent = c;
  $('[data-dock-s]').textContent = `${dayName(st.date)}, ${t().guest(st.guests)}`;
  $('[data-next]').textContent = `${t().next}${dayName(st.date, 1).toLowerCase()}${t().at}${hour(st.time)}, ${t().guest(st.guests)}.`;
}
/* each bookable time is a photo of what is on the table at that moment */
const SCENE = {
  midi: [['veloute', 'Velouté de petits pois', 'Green pea velouté'], ['tartine', 'Tartine de tomates', 'Tomato tartine'], ['truite', 'Truite grillée', 'Grilled trout'], ['salade', 'Grande salade du jardin', 'Big garden salad'], ['cochon', 'Côte de cochon', 'Wood-fired pork chop'], ['fraises', 'Crème et fraises', 'Cream and strawberries']],
  soir: [['toast', 'Un verre pour commencer', 'A glass to start'], ['tartine', 'Tomates au feu', 'Fire-kissed tomatoes'], ['boeuf', 'Bœuf à la braise', 'Beef over embers'], ['poisson', 'Poisson du jour', 'Catch of the day'], ['tagliatelles', 'Tagliatelles fraîches', 'Fresh tagliatelle'], ['chocolat', 'Gâteau chaud au chocolat', 'Warm chocolate cake']]
};
const list = $('[data-slots]'), shot = $('[data-shot]');
let listKey = '', shown = '';
const sceneAt = h => SCENE[st.service][HOURS[st.service].indexOf(h)];
const dish = s => lang === 'fr' ? s[1] : s[2];
function show(h) {
  const s = sceneAt(h), key = s[0] + lang; if (key === shown) return; shown = key;
  const f = document.createElement('figure'), im = new Image(), c = document.createElement('figcaption');
  im.alt = ''; im.width = 1700; im.height = 900; im.src = `images/w-${s[0]}.webp`; c.textContent = dish(s); f.append(im, c);
  const add = () => { if (key !== shown) return; shot.append(f); setTimeout(() => { while (shot.lastElementChild === f && shot.children.length > 1) shot.firstElementChild.remove(); }, 850); };
  shot.children.length ? im.decode().catch(() => {}).then(add) : add();
}
function renderTimes() {
  const key = st.service + st.date + lang;
  if (key !== listKey) {
    listKey = key;
    list.innerHTML = HOURS[st.service].map(h => { const n = left(st.date, h); return `<button type="button" class="t-row" data-time="${h}" ${n ? '' : 'disabled'}><b>${hour(h)}</b><em>${dish(sceneAt(h))}</em>${n === 0 ? `<small>${t().full}</small>` : n < 5 ? `<small>${t().few(n)}</small>` : ''}</button>`; }).join('');
  }
  $$('.t-row').forEach(b => b.setAttribute('aria-pressed', b.dataset.time === st.time));
  show(st.time);
}
if (matchMedia('(hover:hover)').matches) {
  list.addEventListener('mouseover', e => { const b = e.target.closest('.t-row:not(:disabled)'); b && show(b.dataset.time); });
  list.addEventListener('mouseleave', () => show(st.time));
}
addEventListener('load', () => HOURS[st.service].forEach(h => { new Image().src = `images/w-${sceneAt(h)[0]}.webp`; }));
function renderStatus() {
  const el = $('[data-status]'), d = dow(todayISO), late = d === 0 ? '14:30' : '14:00';
  const mid = isOpen(todayISO, 'midi') && clock >= '12:00' && clock < late, eve = isOpen(todayISO, 'soir') && clock >= '19:00' && clock < '22:00';
  el.classList.toggle('open', mid || eve);
  if (mid || eve) { el.textContent = t().openNow(hour(eve ? '21:45' : d === 0 ? '14:15' : '13:45')); return; }
  let day = todayISO, h;
  for (let i = 0; !h; i++) { day = plus(todayISO, i); h = ['midi', 'soir'].filter(s => isOpen(day, s)).map(s => HOURS[s][0]).find(x => i || x > clock); }
  el.textContent = t().opens(dayName(day, 1).toLowerCase() + t().at + hour(h));
}
function renderHours() {
  const td = (dow(todayISO) + 6) % 7, a = hour('12:00'), b = hour('14:00');
  $('[data-hours]').innerHTML = '<tbody>' + t().days.map((n, i) => `<tr class="${i === td ? 'today' : ''}"><th scope="row">${n}${i === td ? ` (${t().today.toLowerCase()})` : ''}</th><td>${i === 0 ? t().closed : i === 6 ? `${a} – ${hour('14:30')}` : `<span>${a} – ${b}</span> <span>${hour('19:00')} – ${hour('22:00')}</span>`}</td></tr>`).join('') + '</tbody>';
}
function renderGift() {
  $$('[data-amt]').forEach(b => { b.textContent = eur(b.dataset.amt); b.setAttribute('aria-pressed', +b.dataset.amt === st.amt); });
  $('[data-bon]').textContent = eur(st.amt);
  $('[data-gift]').textContent = t().giftAdd + eur(st.amt);
}

/* ---------- producers: real bearings and distances from Lyon ---------- */
const PROD = [
  { fr: 'Légumes et herbes', en: 'Vegetables and herbs', pl: 'Monts du Lyonnais', x: -21, y: 11 },
  { fr: 'Poissons d’étang', en: 'Pond fish', pl: 'Dombes', x: 15, y: -27 },
  { fr: 'Truites', en: 'Trout', pl: 'Pilat', x: -18, y: 42 },
  { fr: 'Vins', en: 'Wine', pl: 'Beaujolais', x: -11, y: -48 },
  { fr: 'Volailles et cochon', en: 'Poultry and pork', pl: 'Bresse', x: 31, y: -49 },
  { fr: 'Fruits', en: 'Fruit', pl: 'Vallée du Rhône', x: 2, y: 76 },
  { fr: 'Bœuf', en: 'Beef', pl: 'Charolais', x: -43, y: -75 }
];
function renderTree() {
  $('[data-prod]').innerHTML = PROD.map(o => { const k = Math.round(Math.hypot(o.x, o.y)); return `<li style="--k:${k}"><strong>${L(o)}</strong><span>${o.pl}</span><i><b>${k} km</b></i></li>`; }).join('');
}

/* ---------- reviews by occasion ---------- */
const VOICE = [
  { fr: ['Un dîner à deux', 'On venait pour une heure, on est restés trois. La table dans la cour, les lumières, le bœuf partagé. On a déjà réservé la prochaine.', 'Camille R., dîner en juin', 'La cour, à la tombée du jour, pour deux.'], en: ['A dinner for two', 'We came for an hour and stayed for three. The courtyard table, the lights, the beef we shared. We have already booked the next one.', 'Camille R., dinner in June', 'The courtyard at dusk, for two.'], set: { service: 'soir', guests: 2, seat: 'cour' } },
  { fr: ['Un déjeuner de travail', 'Assis à 12h30, café à 13h15. Mes clients ont parlé de la truite pendant tout le trajet du retour.', 'Marc D., déjeune ici chaque mois', 'La salle, au calme, formule en 45 minutes.'], en: ['A working lunch', 'Seated at 12:30, coffee at 13:15. My clients talked about the trout all the way back.', 'Marc D., has lunch here every month', 'The dining room, quiet, set lunch in 45 minutes.'], set: { service: 'midi', guests: 4, seat: 'salle' } },
  { fr: ['Un repas en famille', 'Les enfants ont eu leur menu, mes parents leur place à l’ombre, et moi un repas chaud. Un petit miracle.', 'Inès B., déjeuner du dimanche', 'La cour, à midi, chaises hautes sur demande.'], en: ['A family meal', 'The kids had their own menu, my parents had their spot in the shade, and I had a hot meal. A small miracle.', 'Inès B., Sunday lunch', 'The courtyard at lunch, high chairs on request.'], set: { service: 'midi', guests: 5, seat: 'cour' } },
  { fr: ['Un verre et trois assiettes', 'Le comptoir est la meilleure place de la maison. On voit le feu, on goûte à tout, on ne regarde plus l’heure.', 'Théo L., habitué du jeudi', 'Le comptoir, le soir, face à la cuisine.'], en: ['A drink and a few plates', 'The counter is the best seat in the house. You see the fire, taste a bit of everything and lose track of time.', 'Théo L., here most Thursdays', 'The counter at night, facing the kitchen.'], set: { service: 'soir', guests: 2, seat: 'comptoir' } }
];
function renderVoice() {
  $('[data-vbody]').innerHTML = VOICE.map((v, i) => { const x = L(v); return `<article><h3>${x[0]}</h3><blockquote>${lang === 'fr' ? '« ' + x[1] + ' »' : '“' + x[1] + '”'}</blockquote><cite>${x[2]}</cite><button type="button" class="btn" data-preset="${i}">${t().cta} ${lang === 'fr' ? 'pour' : 'for'} ${v.set.guests}</button></article>`; }).join('');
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
    body.innerHTML = `<div class="prov"><p>${t().prov}</p>${st.table ? `<p style="color:var(--ink);font-weight:600">${summary()}</p>` : ''}<form class="f-in" data-form novalidate><label><span>${t().name}</span><input name="name" autocomplete="name"></label><label><span>${t().mail}</span><input name="mail" type="email" autocomplete="email"></label><label><span>${t().tel}</span><input name="tel" type="tel" autocomplete="tel"></label><p class="err" role="alert" data-err></p></form></div><button type="button" class="link" data-back>${t().back}</button>`;
    foot.innerHTML = `<button type="button" class="btn" data-finish>${t().finish}</button>`; foot.hidden = false; return;
  }
  if (st.step === 'done') {
    body.innerHTML = `<div class="done"><svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="48"/><path d="m30 50 13 13 25-28"/></svg><h3>${t().done}</h3>${st.table ? `<p><strong>${summary()}</strong></p>` : ''}<p class="fine">${t().doneT}</p>${st.table ? `<button type="button" class="btn btn-line" data-ics>${t().ics}</button>` : ''}</div>`;
    foot.innerHTML = `<button type="button" class="btn" data-close>${t().close}</button>`; foot.hidden = false; return;
  }
  let h = '';
  if (st.table) {
    h += `<div class="tkt"><div class="tkt-t"><b>${hour(st.time)}</b><span>${dayName(st.date, 1)}<br>${t().guest(st.guests)}</span></div>
      <div class="svc" role="group" aria-label="Service">${['midi', 'soir'].map(s => $(`.head .svc [data-set=${s}]`).outerHTML).join('')}</div>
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
function openCart() { st.step = 'edit'; renderCart(); if (!cart.open) { cart.showModal(); lenis && lenis.stop(); } body.scrollTop = 0; }
/* re-render while keeping keyboard focus on the same control */
function refresh() {
  const a = document.activeElement; let sel = '';
  if (a && a.dataset) for (const k of ['guests', 'date', 'time', 'set', 'spot', 'up']) if (a.dataset[k] !== undefined) sel = `[data-${k}${a.dataset[k] ? `="${a.dataset[k]}"` : ''}]`;
  const host = a && a.closest('[data-cart],[data-bar],[data-dial]');
  renderBook(); if (cart.open) renderCart();
  if (sel && host) { const n = $(sel, host); n && n !== document.activeElement && n.focus({ preventScroll: true }); }
}

/* ---------- lunch / dinner ---------- */
const metaC = $('meta[name=theme-color]');
function applyService(s) {
  st.service = s; root.dataset.service = s;
  const ds = daysFor(s); if (!ds.includes(st.date)) st.date = ds[0];
  st.time = pick(st.date, s);
  syncService(); refresh();
}
function syncService() {
  metaC.content = st.service === 'midi' ? '#ffffff' : '#25060f';
  $$('[data-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === st.service));
}
function setService(s) {
  if (s === st.service) return;
  if (calm || !document.startViewTransition || cart.open) { applyService(s); window.ScrollTrigger && ScrollTrigger.refresh(); return; }
  const v = document.startViewTransition(() => applyService(s));
  v.ready.catch(() => {});
  v.finished.then(() => window.ScrollTrigger && ScrollTrigger.refresh());
}

/* ---------- menu filters ---------- */
const filt = new Set();
function applyFilter() { $$('.list li').forEach(li => li.classList.toggle('off', [...filt].some(f => !(li.dataset.tags || '').split(' ').includes(f)))); }

/* ---------- language ---------- */
function setLang(l) {
  lang = l; root.lang = l;
  $$('[data-en]').forEach(e => e.innerHTML = l === 'en' ? e.dataset.en : e._fr);
  $$('[data-lang-btn]').forEach(b => { b.textContent = t().langBtn; b.setAttribute('aria-label', t().langAria); });
  $$('[data-p]').forEach(b => b.textContent = eur(b.dataset.p));
  $$('.sig h4').forEach(h => h.dataset.sig = t().sig);
  document.title = l === 'fr' ? 'Tilleul, restaurant au feu de bois à Lyon 2e | Réserver une table' : 'Tilleul, wood-fired restaurant in Lyon 2e | Book a table';
  renderBook(); renderStatus(); renderHours(); renderGift(); renderTree(); renderVoice(); if (cart.open) renderCart(); if (noteBox) showNote(noteI);
}

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const q = s => e.target.closest(s); let b;
  if (b = q('[data-set]')) return setService(b.dataset.set);
  if (q('[data-swap]')) { setService(st.service === 'midi' ? 'soir' : 'midi'); return; }
  if (q('[data-lang-btn]')) return setLang(lang === 'fr' ? 'en' : 'fr');
  if (b = q('[data-time]')) { st.time = b.dataset.time; return refresh(); }
  if (b = q('[data-seat]')) { st.seat = b.dataset.seat; st.table = true; return openCart(); }
  if (b = q('[data-preset]')) { const s = VOICE[+b.dataset.preset].set; st.guests = s.guests; st.seat = s.seat; st.table = true; if (s.service !== st.service) applyService(s.service); renderBook(); return openCart(); }
  if (b = q('[data-book]')) { st.table = true; if (b.dataset.add) st.extras.add(b.dataset.add); return openCart(); }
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
  if (b = q('[data-filter]')) { const f = b.dataset.filter; filt.has(f) ? filt.delete(f) : filt.add(f); b.setAttribute('aria-pressed', filt.has(f)); return applyFilter(); }
  if (q('[data-menu-open]')) { $('[data-menu]').showModal(); lenis && lenis.stop(); return; }
  if (b = q('[data-close]')) return b.closest('dialog').close();
  if (q('.sheet nav a')) $('[data-menu]').close();
  if (e.target === cart) cart.close();
});
document.addEventListener('change', e => {
  if (e.target.matches('[data-guests]')) { st.guests = +e.target.value; refresh(); }
  if (e.target.matches('[data-date]')) { st.date = e.target.value; if (!left(st.date, st.time)) st.time = pick(st.date, st.service); refresh(); }
});
$('[data-bar]').addEventListener('submit', e => { e.preventDefault(); st.table = true; openCart(); });
body.addEventListener('input', e => { const l = e.target.closest('.bad'); if (l) { l.classList.remove('bad'); if (!$('.bad', body)) $('[data-err]').textContent = ''; } });
body.addEventListener('submit', e => { e.preventDefault(); finish(); });
$$('.seat').forEach(s => ['mouseenter', 'focus'].forEach(n => s.addEventListener(n, () => $$('.seat').forEach(x => x.classList.toggle('is-on', x === s)))));
$$('dialog').forEach(d => d.addEventListener('close', () => { lenis && lenis.start(); if (d === cart && st.step === 'done') { st.step = 'edit'; st.table = false; st.gifts = []; st.extras.clear(); } }));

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

/* ---------- design notes (?notes=1) ---------- */
const NOTES = [
  { fr: ['Chaque heure est une photo', 'Une grande photo et, à côté, la liste claire des heures avec un plat et les places restantes. Passer sur une heure change la photo, cliquer met le bouton à jour. Tout est lisible sans rien ouvrir.'], en: ['Every time slot is a photo', 'One large photo and, beside it, a clear list of times with a dish and the seats left. Moving over a time changes the photo, clicking updates the button. Everything is readable without opening anything.'] },
  { fr: ['Réserver en haut à droite', 'Couverts, jour et heure sont déjà remplis avec la prochaine bonne table. Le bouton dit l’heure exacte, et l’annulation gratuite est écrite juste dessous.'], en: ['Booking at the top right', 'Guests, day and time are already filled in with the next good table. The button gives the exact time, and free cancellation is written just below.'] },
  { fr: ['Quatre preuves en un coup d’œil', 'Note, rapidité, terrasse, produits locaux. Chaque réponse a son grand chiffre et son image, donc on comprend sans vraiment lire.'], en: ['Four proofs at a glance', 'Rating, speed, outdoor seats, local produce. Each answer has its own big number and visual, so people understand without really reading.'] },
  { fr: ['Une carte qui se regarde', 'Chaque plat a sa photo, son prix et ses filtres. On voit toute la carte sans cliquer ni télécharger de PDF. La formule arrive à la fin, quand le choix est mûr.'], en: ['A menu you can see', 'Every dish has its photo, price and filters. The full menu is visible with no click and no PDF to download. The set menu comes last, once people are ready to choose.'] },
  { fr: ['Choisir sa place, c’est déjà réserver', 'La photo change en passant sur chaque lieu. Un clic ouvre la réservation avec la place déjà sélectionnée.'], en: ['Choosing a seat is already booking', 'The photo changes as you move over each place. One click opens the booking with that seat already selected.'] },
  { fr: ['Un mot que l’on retient', 'Le feu est ce qui distingue ce restaurant. Le mot est rempli de vraies flammes : une seule idée forte, sans vidéo lourde, donc la page reste rapide.'], en: ['One word people remember', 'Fire is what sets this restaurant apart. The word is filled with real flames: one strong idea with no heavy video, so the page stays fast.'] },
  { fr: ['Des distances, pas des promesses', 'Dire « produits locaux » ne prouve rien. Des lignes à l’échelle montrent d’où vient chaque produit. Cela soutient les prix.'], en: ['Distances, not promises', 'Saying “local produce” proves nothing. Lines drawn to scale show where each product comes from. That supports the prices.'] },
  { fr: ['Quatre raisons de venir', 'Tous les avis sont visibles d’un coup. Chacun parle d’une occasion précise et mène à une réservation déjà réglée pour elle.'], en: ['Four reasons to come', 'All the reviews are visible at once. Each one is about a specific occasion and leads to a booking already set up for it.'] },
  { fr: ['Deux ventes de plus', 'Le bon cadeau fait entrer de l’argent sans occuper de table. Les groupes ont leur propre chemin, pour ne pas bloquer le module de réservation.'], en: ['Two extra sales', 'Gift vouchers bring in money without using a table. Groups get their own path, so they do not get stuck in the booking tool.'] },
  { fr: ['Les derniers doutes', 'Horaires, plan et questions côte à côte. Chaque réponse ici évite un appel au restaurant.'], en: ['The last doubts', 'Hours, map and questions side by side. Every answer here saves the restaurant a phone call.'] },
  { fr: ['Finir sur une table libre', 'Celui qui arrive en bas est intéressé. On lui propose une table précise. Une barre de réservation le suit aussi pendant tout le défilement, sur ordinateur comme sur mobile.'], en: ['End on a free table', 'Anyone who gets this far is interested, so we offer a specific table. A booking bar also follows them down the page, on computer and phone.'] },
  { fr: ['Le panneau de réservation', 'Tout se règle au même endroit, sans quitter la page. Vins, menu et gâteau sont proposés une fois la table choisie : c’est là que le ticket moyen augmente. Le module tiers (Zenchef, TheFork…) prend ensuite le relais.'], en: ['The booking panel', 'Everything is set in one place without leaving the page. Wine, set menu and cake are offered once the table is chosen, which is the best moment to raise the average bill. The third-party tool (Zenchef, TheFork…) then takes over.'] }
];

let noteBox = null, noteI = 0;
function showNote(i, go) {
  noteI = (i + NOTES.length) % NOTES.length;
  if (!noteBox) { noteBox = document.createElement('aside'); noteBox.className = 'notes'; document.body.append(noteBox); }
  const n = L(NOTES[noteI]);
  noteBox.innerHTML = `<button type="button" class="x" data-nx aria-label="${t().close}"></button><small>${t().noteOf}, ${noteI + 1}/${NOTES.length}</small><h3>${n[0]}</h3><p>${n[1]}</p><div><button type="button" data-ng="-1">${t().notePrev}</button><button type="button" data-ng="1">${t().noteNext}</button></div>`;
  const target = $(`[data-note="${noteI + 1}"]`);
  if (go && target) lenis ? lenis.scrollTo(noteI < 2 ? 0 : target, { offset: -70 }) : target.scrollIntoView();
}
function initNotes() {
  $$('[data-note]').forEach(s => { if (s.dataset.note === '2') return; const b = document.createElement('button'); b.type = 'button'; b.className = 'pin-n'; b.textContent = s.dataset.note; if (getComputedStyle(s).position === 'static') s.style.position = 'relative'; if (s.dataset.note === '3') b.style.top = '10px'; b.onclick = () => showNote(+s.dataset.note - 1); s.append(b); });
  showNote(0);
  document.addEventListener('click', e => { const g = e.target.closest('[data-ng]'); if (g) showNote(noteI + +g.dataset.ng, true); if (e.target.closest('[data-nx]')) { noteBox.remove(); noteBox = null; } });
}

/* ---------- motion ---------- */
let lenis = null;
function motion() {
  addEventListener('scroll', head, { passive: true }); head();
  const dock = $('[data-dock]');
  let barIn = true, lastIn = false; const upd = () => dock.classList.toggle('show', !barIn && !lastIn);
  new IntersectionObserver(([e]) => { barIn = e.isIntersecting || e.boundingClientRect.top > 0; upd(); }).observe($('[data-bar]'));
  const ends = new Set(), endIO = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? ends.add(e.target) : ends.delete(e.target)); lastIn = ends.size > 0; upd(); });
  $$('.last, .foot').forEach(e => endIO.observe(e));
  if (calm || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  if (window.Lenis && matchMedia('(pointer:fine)').matches) {
    lenis = new Lenis({ anchors: { offset: -70 } });
    lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(x => lenis.raf(x * 1000)); gsap.ticker.lagSmoothing(0);
  }
  gsap.from('.shot', { clipPath: 'inset(0% 100% 0% 0% round 22px)', duration: 1.1, ease: 'power4.out', clearProps: 'clipPath' });
  gsap.from('.t-row', { opacity: 0, x: 24, duration: .6, stagger: .05, delay: .2, ease: 'power3.out', clearProps: 'opacity,transform' });
  gsap.from('.arc', { strokeDasharray: '0 100', duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: '.facts', start: 'top 75%' } });
  gsap.fromTo('.fire h2', { '--fz': '190%' }, { '--fz': '112%', ease: 'none', scrollTrigger: { trigger: '.fire', start: 'top bottom', end: 'bottom 40%', scrub: true } });
  gsap.fromTo('.road', { '--grow': 0 }, { '--grow': 1, ease: 'none', scrollTrigger: { trigger: '.road', start: 'top 90%', end: 'top 25%', scrub: .4 } });
  gsap.fromTo('.seats', { clipPath: 'inset(0% 7% 0% 7% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', ease: 'none', scrollTrigger: { trigger: '.seats', start: 'top bottom', end: 'top 15%', scrub: true } });
  gsap.fromTo('.last-p img', { yPercent: -9 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.last-p', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  const tilt = $('[data-tilt]'), card = $('.bon');
  if (matchMedia('(pointer:fine)').matches) {
    const rx = gsap.quickTo(card, 'rotationX', { duration: .6, ease: 'power3' }), ry = gsap.quickTo(card, 'rotationY', { duration: .6, ease: 'power3' });
    tilt.addEventListener('pointermove', e => { const r = tilt.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - .5) * 26); rx(((e.clientY - r.top) / r.height - .5) * -22); });
    tilt.addEventListener('pointerleave', () => { rx(0); ry(0); });
  }
  addEventListener('load', () => ScrollTrigger.refresh());
}
function head() { $('.head').classList.toggle('stuck', scrollY > 20); }

setLang(lang); syncService(); motion();
if (params.get('notes') !== null) initNotes();
/* keep language and service when switching version */
document.addEventListener('click', e => { const a = e.target.closest('[data-ver]'); if (a) { const u = new URL(a.getAttribute('href'), location.href); u.search = new URLSearchParams({ lang, service: st.service, ...(params.has('notes') ? { notes: 1 } : {}) }); a.href = u; } });
})();
