/* Tilleul: homepage concept. Availability is sample data standing in for the booking provider's API. */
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
  menu5: { s: 'soir', p: 62, per: 1, img: 'images/plate-soir-s.webp', fr: 'Menu Tilleul en 5 temps', en: 'Tilleul menu, 5 courses' },
  vins: { s: 'soir', p: 34, per: 1, img: 'images/vin.webp', fr: 'Accord mets et vins', en: 'Wine pairing' },
  coupe: { s: 'soir', p: 14, per: 1, img: 'images/coupe.webp', fr: 'Verre de bienvenue', en: 'Welcome glass of wine' },
  bougie: { s: 'soir', p: 18, per: 0, img: 'images/t-chocolat.webp', fr: 'Gâteau d’anniversaire, bougies', en: 'Birthday cake with candles' },
  formule: { s: 'midi', p: 31, per: 1, img: 'images/plate-midi-s.webp', fr: 'Formule complète, 3 plats', en: 'Full set lunch, 3 courses' },
  verre: { s: 'midi', p: 7, per: 1, img: 'images/vin.webp', fr: 'Verre de beaujolais', en: 'Glass of Beaujolais' },
  gourmand: { s: 'midi', p: 9, per: 1, img: 'images/t-fraises.webp', fr: 'Café gourmand', en: 'Coffee with mini desserts' }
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
  $('[data-slots]').innerHTML = slotHTML(st.service);
  const c = `${t().cta} ${hour(st.time)}`;
  $('[data-cta]').textContent = c;
  $('[data-cta2]').textContent = c;
  $('[data-cta3]').textContent = `${c}, ${t().g(st.guests)}`;
  $('[data-next]').textContent = `${t().next}${dayName(st.date, 1).toLowerCase()}${t().at}${hour(st.time)}, ${t().guest(st.guests)}.`;
}
function placeSlots() {
  const s = $('[data-slots]'), bar = $('[data-bar]');
  if (small.matches) bar.insertBefore(s, $('[data-cta]')); else $('[data-dial]').append(s);
}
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

/* ---------- producers: tree rings, real bearings and distances from Lyon ---------- */
const PROD = [
  { fr: 'Légumes et herbes', en: 'Vegetables and herbs', pl: 'Monts du Lyonnais', x: -21, y: 11 },
  { fr: 'Poissons d’étang', en: 'Pond fish', pl: 'Dombes', x: 15, y: -27 },
  { fr: 'Truites', en: 'Trout', pl: 'Pilat', x: -18, y: 42 },
  { fr: 'Vins', en: 'Wine', pl: 'Beaujolais', x: -11, y: -48 },
  { fr: 'Volailles et cochon', en: 'Poultry and pork', pl: 'Bresse', x: 31, y: -49 },
  { fr: 'Fruits', en: 'Fruit', pl: 'Vallée du Rhône', x: 2, y: 76 },
  { fr: 'Bœuf', en: 'Beef', pl: 'Charolais', x: -43, y: -75 }
];
let prodOn = 0;
function renderTree() {
  const ring = (r, s) => { let d = ''; for (let i = 0; i <= 72; i++) { const a = i / 72 * Math.PI * 2, k = r * (1 + .022 * Math.sin(a * 3 + s * .35) + .014 * Math.sin(a * 5 - s * .5)); d += (i ? 'L' : 'M') + (Math.cos(a) * k).toFixed(2) + ' ' + (Math.sin(a) * k).toFixed(2); } return d + 'Z'; };
  let h = '';
  for (let i = 3; i <= 28; i++) { const r = i * 100 / 28; if ([25, 50, 75, 100].every(k => Math.abs(k - r) > 1)) h += `<path class="r" d="${ring(r, i * .3)}"/>`; }
  [25, 50, 75, 100].forEach((k, i) => h += `<path class="r k" d="${ring(k, i * 2)}"/><text class="km" x="${(k * .94).toFixed(1)}" y="${(k * .34 + 1.5).toFixed(1)}">${k} km</text>`);
  h += '<circle class="core" r="11"/><text class="core-t" y="1.700">Lyon</text>';
  PROD.forEach((o, i) => { const f = 13 / Math.hypot(o.x, o.y); h += `<g class="dot" data-prod-i="${i}"><line class="ray" x1="${o.x * f}" y1="${o.y * f}" x2="${o.x}" y2="${o.y}"/><circle cx="${o.x}" cy="${o.y}" r="3.200"/><text x="${o.x + (o.x < -5 ? -8 : 8)}" y="${o.y + 1.6}" text-anchor="${o.x < -5 ? 'end' : 'start'}">${o.pl}</text></g>`; });
  $('[data-tree]').innerHTML = h;
  $('[data-prod]').innerHTML = PROD.map((o, i) => `<li><button type="button" data-prod-i="${i}"><strong>${L(o)}</strong><b>${Math.round(Math.hypot(o.x, o.y))} km</b><span>${o.pl}</span></button></li>`).join('');
  setProd(prodOn);
}
function setProd(i) { prodOn = i; $$('[data-prod-i]').forEach(e => e.classList.toggle('on', +e.dataset.prodI === i)); }

/* ---------- reviews by occasion ---------- */
const VOICE = [
  { fr: ['Un dîner à deux', 'On venait pour une heure, on est restés trois. La table dans la cour, les lumières, le bœuf partagé. On a déjà réservé la prochaine.', 'Camille R., dîner en juin', 'La cour, à la tombée du jour, pour deux.'], en: ['A dinner for two', 'We came for an hour and stayed for three. The courtyard table, the lights, the beef we shared. We have already booked the next one.', 'Camille R., dinner in June', 'The courtyard at dusk, for two.'], set: { service: 'soir', guests: 2, seat: 'cour' } },
  { fr: ['Un déjeuner de travail', 'Assis à 12h30, café à 13h15. Mes clients ont parlé de la truite pendant tout le trajet du retour.', 'Marc D., déjeune ici chaque mois', 'La salle, au calme, formule en 45 minutes.'], en: ['A working lunch', 'Seated at 12:30, coffee at 13:15. My clients talked about the trout all the way back.', 'Marc D., has lunch here every month', 'The dining room, quiet, set lunch in 45 minutes.'], set: { service: 'midi', guests: 4, seat: 'salle' } },
  { fr: ['Un repas en famille', 'Les enfants ont eu leur menu, mes parents leur place à l’ombre, et moi un repas chaud. Un petit miracle.', 'Inès B., déjeuner du dimanche', 'La cour, à midi, chaises hautes sur demande.'], en: ['A family meal', 'The kids had their own menu, my parents had their spot in the shade, and I had a hot meal. A small miracle.', 'Inès B., Sunday lunch', 'The courtyard at lunch, high chairs on request.'], set: { service: 'midi', guests: 5, seat: 'cour' } },
  { fr: ['Un verre et trois assiettes', 'Le comptoir est la meilleure place de la maison. On voit le feu, on goûte à tout, on ne regarde plus l’heure.', 'Théo L., habitué du jeudi', 'Le comptoir, le soir, face à la cuisine.'], en: ['A drink and a few plates', 'The counter is the best seat in the house. You see the fire, taste a bit of everything and lose track of time.', 'Théo L., here most Thursdays', 'The counter at night, facing the kitchen.'], set: { service: 'soir', guests: 2, seat: 'comptoir' } }
];
let vi = 0;
function renderVoice() {
  $('[data-vtabs]').innerHTML = VOICE.map((v, i) => `<button type="button" role="tab" aria-controls="v-panel" tabindex="${i === vi ? 0 : -1}" aria-selected="${i === vi}" data-v="${i}">${L(v)[0]}</button>`).join('');
  const v = VOICE[vi], x = L(v);
  $('[data-vbody]').innerHTML = `<blockquote>${lang === 'fr' ? '« ' + x[1] + ' »' : '“' + x[1] + '”'}<cite>${x[2]}</cite></blockquote><div class="v-side"><p>${x[3]}</p><button type="button" class="btn" data-preset="${vi}">${t().cta} ${lang === 'fr' ? 'pour' : 'for'} ${v.set.guests}</button></div>`;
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
  syncService(); refresh(); setPic();
}
function syncService() {
  metaC.content = st.service === 'midi' ? '#e3ead3' : '#0e1b14';
  $$('[data-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === st.service));
}
function setService(s) {
  if (s === st.service) return;
  if (calm || !document.startViewTransition || cart.open) { applyService(s); window.ScrollTrigger && ScrollTrigger.refresh(); return; }
  const r = $('[data-dial]').getBoundingClientRect(), vis = r.bottom > 0;
  root.style.setProperty('--vx', (vis ? r.left + r.width / 2 : innerWidth / 2) + 'px');
  root.style.setProperty('--vy', (vis ? r.top + r.height / 2 : 0) + 'px');
  const v = document.startViewTransition(() => { applyService(s); if (window.gsap && vis) gsap.fromTo('.plates', { rotation: -70 }, { rotation: 0, duration: 1.5, ease: 'power3.out' }); });
  v.ready.catch(() => {});
  v.finished.then(() => window.ScrollTrigger && ScrollTrigger.refresh());
}

/* ---------- menu photo ---------- */
const frame = $('[data-frame]');
let pic = '';
function setPic(li) {
  li = li || $(`.list.on-${st.service} .sig`);
  $$('.list li.cur').forEach(x => x.classList.remove('cur')); li.classList.add('cur');
  if (li.dataset.img === pic || small.matches) return; pic = li.dataset.img;
  const im = new Image(); im.alt = ''; im.src = `images/${pic}.webp`;
  const want = pic;
  im.decode().catch(() => {}).then(() => { if (want !== pic) return; frame.append(im); setTimeout(() => { while (frame.children.length > 1 && frame.lastElementChild === im) frame.firstElementChild.remove(); }, 720); });
}
$$('.list li').forEach(li => {
  const im = new Image(); im.loading = 'lazy'; im.alt = ''; im.width = im.height = 84; im.src = `images/${li.dataset.img}.webp`; if (small.matches) li.prepend(im);
  li.addEventListener('mouseenter', () => setPic(li));
});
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
  if (b = q('[data-prod-i]')) return setProd(+b.dataset.prodI);
  if (b = q('[data-v]')) { vi = +b.dataset.v; renderVoice(); $(`[data-v="${vi}"]`).focus(); return; }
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
$('[data-vtabs]').addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { vi = (vi + d + VOICE.length) % VOICE.length; renderVoice(); $(`[data-v="${vi}"]`).focus(); } });
['mouseover', 'focusin'].forEach(n => $('.rings').addEventListener(n, e => { const b = e.target.closest('[data-prod-i]'); b && setProd(+b.dataset.prodI); }));
$$('.seat').forEach(s => ['mouseenter', 'focus'].forEach(n => s.addEventListener(n, () => $$('.seat').forEach(x => x.classList.toggle('is-on', x === s)))));
$$('dialog').forEach(d => d.addEventListener('close', () => { lenis && lenis.start(); if (d === cart && st.step === 'done') { st.step = 'edit'; st.table = false; st.gifts = []; st.extras.clear(); } }));
small.addEventListener('change', () => { placeSlots(); $$('.list li').forEach(li => { if (small.matches && !$('img', li)) { const im = new Image(); im.alt = ''; im.src = `images/${li.dataset.img}.webp`; li.prepend(im); } }); setPic(); });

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
  { fr: ['Une assiette qui donne l’heure', 'Les horaires libres sont posés autour de l’assiette : le plat donne envie, l’heure est à côté. Le site s’ouvre sur le midi ou le soir selon l’heure de Paris, car un déjeuner de travail et un dîner à deux ne se vendent pas pareil.'], en: ['A plate that tells the time', 'Free times sit around the plate, so the dish creates the wish and the time is right beside it. The page opens on lunch or dinner depending on the time in Paris, because a working lunch and a dinner for two are not sold the same way.'] },
  { fr: ['Réserver sans chercher', 'Couverts, jour et heure sont déjà remplis avec la prochaine bonne table. Le bouton dit exactement ce qui va se passer. Juste dessous, l’annulation gratuite lève le dernier frein.'], en: ['Booking without searching', 'Guests, day and time are already filled in with the next good table. The button says exactly what will happen. Free cancellation just below removes the last worry.'] },
  { fr: ['Quatre preuves, tout de suite', 'Avis, rapidité, terrasse, produits locaux : les quatre questions qu’on se pose avant de choisir un restaurant, réglées avant le premier vrai défilement.'], en: ['Four proofs, straight away', 'Reviews, speed, outdoor seats, local produce: the four things people check before picking a restaurant, answered right after the hero.'] },
  { fr: ['La carte en texte, jamais en PDF', 'La carte est ce que l’on vient voir. En texte, elle se lit sur mobile, se référence sur Google et se modifie depuis l’admin. Prix visibles, filtres pour les régimes, et la formule mise en avant à la fin, quand l’appétit est là.'], en: ['The menu as text, never a PDF', 'The menu is what people come for. As text it reads well on a phone, ranks on Google and can be edited from the admin panel. Prices are clear, diets can be filtered, and the set menu comes last, when people are already hungry.'] },
  { fr: ['Choisir sa place, c’est déjà réserver', 'Au lieu d’une galerie passive, chaque photo est un choix. Un clic ouvre la réservation avec la place déjà sélectionnée.'], en: ['Choosing a seat is already booking', 'Instead of a passive gallery, each photo is a choice. One click opens the booking with that seat already selected.'] },
  { fr: ['Un seul grand moment', 'Une image plein écran, très peu de texte. C’est ici que le restaurant se distingue de ses voisins : le feu. Un seul grand effet suffit et la page reste rapide.'], en: ['One big moment', 'One full-screen picture and very few words. This is what sets the restaurant apart from its neighbours: the fire. One big effect is enough and keeps the page fast.'] },
  { fr: ['Les cernes du tilleul', 'Dire « produits locaux » ne prouve rien. Ici on voit d’où vient chaque produit et à quelle distance. Cela justifie les prix, et le dessin est propre à cette marque.'], en: ['The rings of the linden tree', 'Saying “local produce” proves nothing. Here people see where each product comes from and how far away it is. It supports the prices, and the drawing belongs to this brand only.'] },
  { fr: ['Des avis par occasion', 'On se fie à quelqu’un qui venait pour la même raison que soi. Chaque avis mène à une réservation déjà réglée pour cette occasion.'], en: ['Reviews by occasion', 'People trust someone who came for the same reason as them. Each review leads to a booking already set up for that occasion.'] },
  { fr: ['Deux ventes de plus', 'Le bon cadeau fait entrer de l’argent sans occuper de table. Les groupes ont leur propre chemin, pour ne pas bloquer le module de réservation avec de grandes tablées.'], en: ['Two extra sales', 'Gift vouchers bring in money without using a table. Groups get their own path, so large parties do not get stuck in the booking tool.'] },
  { fr: ['Les derniers doutes', 'Horaires du jour en gras, plan, téléphone, puis pluie, enfants, allergies, accès. Chaque réponse ici évite un appel au restaurant.'], en: ['The last doubts', 'Today’s hours in bold, a map, the phone number, then rain, children, allergies and access. Every answer here saves the restaurant a phone call.'] },
  { fr: ['Finir sur une table libre', 'Celui qui arrive en bas est intéressé. On lui propose une table précise, pas un simple « contactez-nous ». Sur mobile, la barre du bas garde appel, carte et réservation sous le pouce.'], en: ['End on a free table', 'Anyone who gets this far is interested. We offer a specific table, not just “contact us”. On phones, the bottom bar keeps call, menu and booking under the thumb.'] },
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
  new IntersectionObserver(([e]) => { lastIn = e.isIntersecting; upd(); }).observe($('.last'));
  if (calm || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  if (window.Lenis && matchMedia('(pointer:fine)').matches) {
    lenis = new Lenis({ anchors: { offset: -70 } });
    lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(x => lenis.raf(x * 1000)); gsap.ticker.lagSmoothing(0);
  }
  gsap.from('.plates', { rotation: -50, scale: .86, duration: 1.7, ease: 'power3.out' });
  gsap.from('.dial .slot', { opacity: 0, x: 40, duration: .7, stagger: .07, delay: .25, ease: 'power3.out', clearProps: 'opacity,transform' });
  gsap.to('.plate', { rotation: 38, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .6 } });
  gsap.fromTo('[data-fire]', { clipPath: 'inset(14% 12% 14% 12% round 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: '.fire', start: 'top 85%', end: 'top 5%', scrub: true } });
  gsap.fromTo('.fire-pic img', { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.fire', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  gsap.from('.tree', { scale: .55, rotation: -40, opacity: 0, transformOrigin: '50% 50%', ease: 'none', scrollTrigger: { trigger: '.tree', start: 'top 95%', end: 'center 60%', scrub: .5 } });
  addEventListener('load', () => ScrollTrigger.refresh());
}
function head() { $('.head').classList.toggle('stuck', scrollY > 20); }

placeSlots(); setLang(lang); syncService(); setPic(); motion();
if (params.get('notes') !== null) initNotes();
/* keep language and service when switching version */
document.addEventListener('click', e => { const a = e.target.closest('[data-ver]'); if (a) { const u = new URL(a.getAttribute('href'), location.href); u.search = new URLSearchParams({ lang, service: st.service, ...(params.has('notes') ? { notes: 1 } : {}) }); a.href = u; } });
})();
