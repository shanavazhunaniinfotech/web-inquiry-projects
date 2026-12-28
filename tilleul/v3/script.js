/* Tilleul, version 3. Availability is sample data standing in for the booking provider's API. */
(() => {
const root = document.documentElement;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const phone = matchMedia('(max-width: 760px)').matches;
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
const DISH = { homard: { fr: 'Homard à la flamme', en: 'Lobster over flames', p: 39 }, boeuf: { fr: 'Bœuf charolais', en: 'Charolais beef', p: 32 }, truite: { fr: 'Truite saumonée', en: 'Salmon trout', p: 27 }, chocolat: { fr: 'Gâteau au chocolat', en: 'Warm chocolate cake', p: 11 } };
const st = { service: +p.hour >= 5 && +p.hour < 14 ? 'midi' : 'soir', guests: 2, date: '', time: '', seat: 'cour', table: false, extras: new Set(), gifts: [], amt: 100, step: 'edit', dish: '' };
const s0 = params.get('service'); if (s0 === 'midi' || s0 === 'soir') st.service = s0;
st.date = daysFor(st.service)[0]; st.time = pick(st.date, st.service);

/* ---------- booking render ---------- */
const slotHTML = s => HOURS[s].map(h => { const n = left(st.date, h); return `<button type="button" class="slot" data-time="${h}" aria-pressed="${h === st.time}" ${n ? '' : 'disabled'}>${hour(h)}${n === 0 ? `<small>${t().full}</small>` : n < 5 ? `<small>${t().few(n)}</small>` : ''}</button>`; }).join('');
const optG = () => [1, 2, 3, 4, 5, 6, 7].map(n => `<option value="${n}" ${n === st.guests ? 'selected' : ''}>${t().g(n)}</option>`).join('');
const optD = () => daysFor(st.service).map(d => `<option value="${d}" ${d === st.date ? 'selected' : ''}>${dayName(d)}</option>`).join('');
const svcName = s => ({ midi: { fr: 'Midi', en: 'Lunch' }, soir: { fr: 'Soir', en: 'Dinner' } })[s][lang];
function renderBook() {
  $('.dock [data-guests]').innerHTML = optG(); $('.dock [data-date]').innerHTML = optD();
  $('[data-timesel]').innerHTML = ['midi', 'soir'].filter(s => isOpen(st.date, s)).map(s => `<optgroup label="${svcName(s)}">${HOURS[s].map(h => `<option value="${h}" ${h === st.time ? 'selected' : ''} ${left(st.date, h) ? '' : 'disabled'}>${hour(h)}</option>`).join('')}</optgroup>`).join('');
  $('[data-next]').textContent = `${dayName(st.date, 1)}, ${svcName(st.service).toLowerCase()}, ${t().guest(st.guests)}.`;
  $('[data-lslots]').innerHTML = HOURS[st.service].map(h => `<button type="button" data-final="${h}" class="${h === st.time ? 'best' : ''}" ${left(st.date, h) ? '' : 'disabled'}>${hour(h)}</button>`).join('');
}
function renderStatus() {
  const el = $('[data-status]'), d = dow(todayISO), late = d === 0 ? '14:30' : '14:00';
  const mid = isOpen(todayISO, 'midi') && clock >= '12:00' && clock < late, eve = isOpen(todayISO, 'soir') && clock >= '19:00' && clock < '22:00';
  el.classList.toggle('open', mid || eve);
  if (mid || eve) { el.textContent = lang === 'fr' ? 'Ouvert maintenant' : 'Open now'; return; }
  let day = todayISO, h; for (let i = 0; !h; i++) { day = plus(todayISO, i); h = ['midi', 'soir'].filter(s => isOpen(day, s)).map(s => HOURS[s][0]).find(x => i || x > clock); }
  el.textContent = (lang === 'fr' ? 'Ouvre ' : 'Opens ') + dayName(day, 1).toLowerCase() + t().at + hour(h);
}
function renderHours() {
  const td = (dow(todayISO) + 6) % 7, a = hour('12:00'), b = hour('14:00');
  $('[data-hours]').innerHTML = '<tbody>' + t().days.map((n, i) => `<tr class="${i === td ? 'today' : ''}"><th scope="row">${n}</th><td>${i === 0 ? t().closed : i === 6 ? `${a} – ${hour('14:30')}` : `<span>${a} – ${b}</span> <span>${hour('19:00')} – ${hour('22:00')}</span>`}</td></tr>`).join('') + '</tbody>';
}
function renderGift() {
  $$('[data-amt]').forEach(b => { b.textContent = eur(b.dataset.amt); b.setAttribute('aria-pressed', +b.dataset.amt === st.amt); });
  $('[data-bon]').textContent = eur(st.amt); $('[data-gift]').textContent = t().giftAdd + eur(st.amt);
}
const VOICE = [
  { n: 7, fr: ['À deux', 'On venait pour une heure, on est restés trois. La cour, les lumières, le bœuf partagé. On a déjà réservé la prochaine.', 'Camille R., dîner en juin'], en: ['For two', 'We came for an hour and stayed for three. The courtyard, the lights, the beef we shared. We have already booked the next one.', 'Camille R., dinner in June'], set: { service: 'soir', guests: 2, seat: 'cour' } },
  { n: 12, fr: ['Au travail', 'Assis à 12h30, café à 13h15. Mes clients ont parlé de la truite pendant tout le trajet du retour.', 'Marc D., vient chaque mois'], en: ['For work', 'Seated at 12:30, coffee at 13:15. My clients talked about the trout all the way back.', 'Marc D., here every month'], set: { service: 'midi', guests: 4, seat: 'salle' } },
  { n: 3, fr: ['En famille', 'Les enfants ont eu leur menu, mes parents leur place à l’ombre, et moi un repas chaud. Un petit miracle.', 'Inès B., déjeuner du dimanche'], en: ['With family', 'The kids had their own menu, my parents had their spot in the shade, and I had a hot meal. A small miracle.', 'Inès B., Sunday lunch'], set: { service: 'midi', guests: 5, seat: 'cour' } },
  { n: 21, fr: ['Au comptoir', 'La meilleure place de la maison. On voit le feu, on goûte à tout, on ne regarde plus l’heure.', 'Théo L., habitué du jeudi'], en: ['At the counter', 'The best seat in the house. You see the fire, taste a bit of everything and lose track of time.', 'Théo L., here most Thursdays'], set: { service: 'soir', guests: 2, seat: 'comptoir' } }
];
function renderTickets() {
  $('[data-tickets]').innerHTML = VOICE.map((v, i) => { const x = L(v); return `<article class="tk"><header><span>Table ${v.n}</span><span>${t().g(v.set.guests)}, ${svcName(v.set.service).toLowerCase()}</span></header><h3>${x[0]}</h3><blockquote>${lang === 'fr' ? '« ' + x[1] + ' »' : '“' + x[1] + '”'}</blockquote><cite>${x[2]}</cite><button type="button" class="btn" data-preset="${i}">${lang === 'fr' ? 'La même table' : 'Book the same table'}</button></article>`; }).join('');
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
      <div class="svc" role="group" aria-label="Service">${['midi', 'soir'].map(s => `<button type="button" data-svcset="${s}" aria-pressed="${s === st.service}">${svcName(s)}</button>`).join('')}</div>
      <div class="tkt-f"><label><span>${lang === 'fr' ? 'Couverts' : 'Guests'}</span><select data-guests>${optG()}</select></label><label><span>${lang === 'fr' ? 'Jour' : 'Day'}</span><select data-date>${optD()}</select></label></div>
      <div class="times">${slotHTML(st.service)}</div>
      <div class="spots" role="group" aria-label="${t().seatL}">${Object.entries(t().seat).map(([k, v]) => `<button type="button" data-spot="${k}" aria-pressed="${k === st.seat}">${v}</button>`).join('')}</div>${st.dish && st.service === 'soir' ? `<div class="dish-p"><span>${lang === 'fr' ? 'Gardé pour vous : ' : 'Kept for you: '}${L(DISH[st.dish])}, ${eur(DISH[st.dish].p)}</span><button type="button" class="link" data-undish>${t().remove}</button></div>` : ''}</div>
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
function refresh() {
  const a = document.activeElement; let sel = '';
  if (a && a.dataset) for (const k of ['guests', 'date', 'timesel', 'time', 'svcset', 'spot', 'up']) if (a.dataset[k] !== undefined) sel = `[data-${k}${a.dataset[k] ? `="${a.dataset[k]}"` : ''}]`;
  const host = a && a.closest('[data-cart],[data-dock]');
  renderBook(); if (cart.open) renderCart();
  if (sel && host) { const n = $(sel, host); n && n !== document.activeElement && n.focus({ preventScroll: true }); }
}
function setService(s) {
  st.service = s; const ds = daysFor(s); if (!ds.includes(st.date)) st.date = ds[0];
  st.time = pick(st.date, s); refresh();
}
const ofService = h => HOURS.midi.includes(h) ? 'midi' : 'soir';

/* ---------- menu ---------- */
const peek = $('[data-peek]'); let tab = st.service;
function setTab(s, focus) {
  tab = s; $$('[data-tab]').forEach(b => { const on = b.dataset.tab === s; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); });
  $$('[data-list]').forEach(l => l.hidden = l.dataset.list !== s);
  if (window.gsap && !calm) gsap.fromTo(`[data-list=${s}] li`, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .05, ease: 'power3.out', clearProps: 'transform,opacity' });
  window.ScrollTrigger && ScrollTrigger.refresh();
}
$$('.list li').forEach(li => { const im = new Image(); im.loading = 'lazy'; im.alt = ''; im.width = im.height = 78; im.src = li.dataset.img; li.append(im); });
if (matchMedia('(hover: hover)').matches) {
  let x = 0, y = 0, px = 0, py = 0, on = false;
  const list = $('.menu');
  list.addEventListener('pointermove', e => {
    x = innerWidth * (.78 + e.clientX / innerWidth * .03) - 60; y = e.clientY; const li = e.target.closest('.list li');
    peek.classList.toggle('on', !!li);
    if (li && peek._s !== li.dataset.img) { peek._s = li.dataset.img; const im = new Image(); im.alt = ''; im.src = li.dataset.img; peek.append(im); while (peek.children.length > 2) peek.firstChild.remove(); }
    if (!on) { on = true; px = x; py = y; requestAnimationFrame(tick); }
  });
  list.addEventListener('pointerleave', () => { peek.classList.remove('on'); on = false; });
  addEventListener('scroll', () => peek.classList.remove('on'), { passive: true });
  const tick = () => { const vx = x - px; px += vx * .14; py += (y - py) * .14; peek.style.transform = `translate(${px + 60}px,${py}px) rotate(${Math.max(-14, Math.min(14, vx * .06))}deg)`; if (on) requestAnimationFrame(tick); };
}
const filt = new Set();

/* ---------- language ---------- */
function setLang(l) {
  lang = l; root.lang = l;
  $$('[data-en]').forEach(e => e.innerHTML = l === 'en' ? e.dataset.en : e._fr);
  $$('.hero-s b,.pass-h b').forEach(b => b.textContent = l === 'fr' ? '4,8' : '4.8');
  $$('[data-lang-btn]').forEach(b => { b.textContent = t().langBtn; b.setAttribute('aria-label', t().langAria); });
  $$('[data-p]').forEach(b => b.textContent = eur(b.dataset.p));
  $('[data-h1]').setAttribute('aria-label', l === 'fr' ? 'Tout passe par le feu' : 'Everything meets the fire');
  $$('[data-ver]').forEach(a => a.search = '?lang=' + l + (params.get('notes') !== null ? '&notes=1' : ''));
  document.title = l === 'fr' ? 'Tilleul, restaurant au feu de bois à Lyon 2e | Réserver une table' : 'Tilleul, wood-fired restaurant in Lyon 2e | Book a table';
  renderBook(); renderStatus(); renderHours(); renderGift(); renderTickets(); renderRail(); road(roadP); if (cart.open) renderCart(); if (noteBox) showNote(noteI);
  hang(); fit();
}

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const q = s => e.target.closest(s); let b;
  if (b = q('[data-svcset]')) return setService(b.dataset.svcset);
  if (b = q('[data-tab]')) return setTab(b.dataset.tab);
  if (q('[data-lang-btn]')) return setLang(lang === 'fr' ? 'en' : 'fr');
  if (b = q('[data-time]')) { st.time = b.dataset.time; return refresh(); }
  if (b = q('[data-final]')) { st.time = b.dataset.final; st.table = true; renderBook(); return openCart(); }
  if (b = q('[data-seat]')) { st.seat = b.dataset.seat; st.table = true; return openCart(); }
  if (b = q('[data-preset]')) { const s = VOICE[+b.dataset.preset].set; st.guests = s.guests; st.seat = s.seat; st.table = true; setService(s.service); return openCart(); }
  if (b = q('[data-book]')) { st.table = true; const s = b.dataset.dish ? 'soir' : b.dataset.svc; if (b.dataset.dish) st.dish = b.dataset.dish; if (s && s !== st.service) setService(s); if (b.dataset.add) st.extras.add(b.dataset.add); return openCart(); }
  if (q('[data-undish]')) { st.dish = ''; return renderCart(); }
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
  if (b = q('[data-filter]')) { const f = b.dataset.filter; filt.has(f) ? filt.delete(f) : filt.add(f); b.setAttribute('aria-pressed', filt.has(f)); $$('.list li').forEach(li => li.classList.toggle('off', [...filt].some(f => !(li.dataset.tags || '').split(' ').includes(f)))); return; }
  if (b = q('[data-go]')) return goAct(+b.dataset.go);
  if (q('[data-menu-open]')) { $('[data-menu]').showModal(); lenis && lenis.stop(); return; }
  if (b = q('[data-close]')) return b.closest('dialog').close();
  if (q('.sheet nav a')) $('[data-menu]').close();
  if (e.target === cart) cart.close();
});
document.addEventListener('change', e => {
  if (e.target.matches('[data-guests]')) { st.guests = +e.target.value; refresh(); }
  if (e.target.matches('[data-timesel]')) { st.time = e.target.value; st.service = ofService(st.time); refresh(); }
  if (e.target.matches('[data-date]')) { st.date = e.target.value; if (!left(st.date, st.time)) st.time = pick(st.date, st.service); refresh(); }
});
$('[data-dock]').addEventListener('submit', e => { e.preventDefault(); st.table = true; openCart(); });
body.addEventListener('input', e => { const l = e.target.closest('.bad'); if (l) { l.classList.remove('bad'); if (!$('.bad', body)) $('[data-err]').textContent = ''; } });
body.addEventListener('submit', e => { e.preventDefault(); finish(); });
$('.tabs').addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') setTab(tab === 'midi' ? 'soir' : 'midi', true); });
$$('dialog').forEach(d => d.addEventListener('close', () => { lenis && lenis.start(); if (d === cart && st.step === 'done') { st.step = 'edit'; st.table = false; st.gifts = []; st.extras.clear(); st.dish = ''; } }));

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

/* ---------- fire stage ---------- */
const m = phone ? '-m' : '';
const SC = [{ img: `images/grill${m}.webp`, video: `media/grill${m}.mp4`, exp: .6 }, { img: `images/homard${m}.webp`, video: `media/homard${m}.mp4`, exp: phone ? .78 : 1 }, { img: `images/boeuf${m}.webp`, video: `media/boeuf${m}.mp4`, exp: phone ? .72 : .86 }, { img: `images/truite${m}.webp` }, { img: `images/chocolat${m}.webp` }];
const stageEl = $('[data-stage]'), acts = $$('[data-act]'), flames = $('[data-flames]'), h1 = $('[data-h1]'), hint = $('[data-hint]');
const stage = window.createStage && window.createStage($('[data-gl]'), SC, { calm });
if (!stage) root.classList.add('nogl');
let act = 0;
function renderRail() { $('[data-rail]').innerHTML = acts.map((a, i) => `<button type="button" data-go="${i}" ${i === act ? 'aria-current="true"' : ''} aria-label="${i ? $('h2', a).textContent : 'Tilleul'}"></button>`).join(''); }
function setAct(i) { if (i === act) return; act = i; acts.forEach((a, k) => a.classList.toggle('on', k === i)); $$('[data-go]').forEach((b, k) => k === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); if (!stage) $('[data-still]').src = SC[i].img; }
const span = () => stageEl.offsetHeight - innerHeight;
/* each dish holds, then burns: 1 unit = 1 dish, plus a hold at the end */
const UNITS = SC.length - 1 + .55;
function goAct(i) { const y = stageEl.offsetTop + span() * Math.min(1, (i + (i ? .12 : 0)) / UNITS); lenis ? lenis.scrollTo(y, { duration: 1.6 }) : scrollTo({ top: y, behavior: calm ? 'auto' : 'smooth' }); }
function onStage() {
  const u = Math.max(0, Math.min(1, (scrollY - stageEl.offsetTop) / span())) * UNITS, i = Math.min(Math.floor(u), SC.length - 1), f = u - i;
  let b = i >= SC.length - 1 ? 0 : Math.max(0, (f - .42) / .58); if (calm) b = b > .5 ? 1 : 0;
  if (stage) { stage.st.pos = Math.min(i + b, SC.length - 1); stage.load(i); stage.load(i + 1); }
  setAct(b > .5 ? i + 1 : i);
  const k = i ? 1 : Math.min(1, f / .8);
  h1.style.transform = `translateY(${-k * 16}%) scale(${1 + k * .16})`; h1.style.opacity = 1 - Math.max(0, (k - .45) * 2.6);
  flames.style.transform = `scaleY(${1 + k * .55})`; flames.style.opacity = i ? 0 : k > .62 ? Math.max(0, 1 - (k - .62) * 3) * .7 : (flames._on ? .5 : 0);
  hint.classList.toggle('gone', u > .12);
}
function light() {
  if (!stage || calm) return;
  let tx = .6, ty = .58, last = -9e9;
  $('.pin').addEventListener('pointermove', e => { if (e.pointerType === 'touch' && !e.isPrimary) return; tx = e.clientX / innerWidth; ty = 1 - e.clientY / innerHeight; last = performance.now(); });
  const loop = n => { if (n - last > 2600) { tx = .5 + Math.sin(n / 2300) * .26; ty = .55 + Math.cos(n / 1700) * .16; } const L = stage.st.light; L[0] += (tx - L[0]) * .07; L[1] += (ty - L[1]) * .07; requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
}
const showFlames = () => { if (calm) return; flames._on = true; flames.play().catch(() => {}); onStage(); };

/* giant words always fit their space, in both languages */
function fit() {
  const wide = innerWidth > 900, W = innerWidth, g = parseFloat(getComputedStyle($('.wrap')).paddingLeft);
  const set = (el, max, probe) => { el.style.fontSize = ''; const w = probe(); if (w > max) el.style.fontSize = parseFloat(getComputedStyle(el).fontSize) * max / w * .985 + 'px'; };
  const inner = el => { const r = document.createRange(); r.selectNodeContents(el); const s = el.style.transform; el.style.transform = 'none'; const b = Math.max(...[...r.getClientRects()].map(x => x.width), 0); el.style.transform = s; return b; };
  set(h1, W - 2 * g - (wide ? 90 : 26), () => Math.max(...$$('.l>span', h1).map(inner)));
  acts.slice(1).forEach(a => { const h = $('h2', a), v = $('.act-t', a); set(h, wide ? v.offsetLeft - g - 34 : W - 2 * g - (W < 560 ? 26 : 60), () => inner(h)); });
  $$('.room').forEach(r => { const h = $('h2', r), v = $('div', r); set(h, wide ? v.offsetLeft - h.offsetLeft - 30 : r.offsetWidth - h.offsetLeft * 2, () => h.scrollWidth > h.clientWidth ? h.scrollWidth : inner(h)); });
  const tb = $('.tabs'); set(tb, W - 2 * g, () => tb.scrollWidth);
}

/* ---------- road ---------- */
const STOPS = [{ k: 0, pl: 'Lyon', fr: 'Notre foyer', en: 'Our hearth' }, { k: 24, pl: 'Monts du Lyonnais', fr: 'Légumes', en: 'Vegetables' }, { k: 46, pl: 'Pilat', fr: 'Truites', en: 'Trout' }, { k: 49, pl: 'Beaujolais', fr: 'Vins', en: 'Wine' }, { k: 58, pl: 'Bresse', fr: 'Volailles', en: 'Poultry' }, { k: 76, pl: 'Vallée du Rhône', fr: 'Fruits', en: 'Fruit' }, { k: 86, pl: 'Charolais', fr: 'Bœuf', en: 'Beef' }];
let roadP = 0;
function road(q) {
  roadP = q; const n = STOPS.length - 1, u = Math.min(n, q * (n + .6)), i = Math.min(Math.floor(u), n - 1), f = Math.max(0, Math.min(1, (u - i - .45) / .55));
  const km = STOPS[i].k + (STOPS[i + 1].k - STOPS[i].k) * f, s = STOPS[f > .5 ? i + 1 : i];
  $('[data-km]').textContent = Math.round(km); $('[data-stop]').textContent = L(s); $('[data-stop2]').textContent = s.pl;
  $('[data-tape]').style.transform = `translateX(${-km * 3.6}vw)`;
}
let swing = null;
function hang() { if (!window.gsap || calm) return; const a = $$('.tk'); [-2.4, 1.6, -1.2, 2.6].forEach((r, i) => gsap.set(a[i], { rotation: r })); swing = a.map((x, i) => gsap.quickTo(x, 'rotation', { duration: 1.1 + i * .16, ease: 'elastic.out(1,.32)' })); }

/* ---------- motion ---------- */
let lenis = null;
function motion() {
  const headEl = $('.head'), dock = $('[data-dock]'); let ly = 0;
  const onScroll = () => {
    const y = scrollY, past = y > stageEl.offsetTop + span();
    headEl.classList.toggle('solid', past); if (Math.abs(y - ly) > 6) { headEl.classList.toggle('up', y > ly && past); ly = y; }
    if (y < stageEl.offsetHeight + innerHeight) onStage();
    const r = $('[data-road]').getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) road(Math.max(0, Math.min(1, -r.top / (r.height - innerHeight))));
  };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll);
  new IntersectionObserver(([e]) => dock.classList.toggle('hide', e.isIntersecting), { rootMargin: '0px 0px -35% 0px' }).observe($('[data-last]'));
  if (stage) {
    new IntersectionObserver(([e]) => e.isIntersecting && !document.hidden ? stage.play() : stage.pause()).observe($('.pin'));
    document.addEventListener('visibilitychange', () => { const r = $('.pin').getBoundingClientRect(); document.hidden ? stage.pause() : r.bottom > 0 && stage.play(); });
    const go = () => { const s = performance.now(), d = calm ? 1 : 1900; const f = n => { const x = Math.min(1, (n - s) / d); stage.st.intro = 1 - Math.pow(1 - x, 2); if (x < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); setTimeout(showFlames, calm ? 0 : 700); };
    (stage.load(0) || Promise.resolve()).then(go);
  } else showFlames();
  const vio = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting && !calm) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); }), { rootMargin: '120px' });
  $$('[data-lazyv]').forEach(v => vio.observe(v));
  new IntersectionObserver(([e]) => { if (flames._on) e.isIntersecting ? flames.play().catch(() => {}) : flames.pause(); }).observe($('.act-0'));
  onScroll(); light(); fit(); document.fonts.ready.then(fit); addEventListener('resize', fit);
  if (calm || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  if (window.Lenis && matchMedia('(pointer:fine)').matches) { lenis = new Lenis({ anchors: true, lerp: .11 }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(x => lenis.raf(x * 1000)); gsap.ticker.lagSmoothing(0); }
  $$('.room').forEach((r, i, a) => {
    gsap.fromTo($('img', r), { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: r, start: 'top bottom', end: 'top top', scrub: true } });
    if (a[i + 1]) gsap.to(r, { scale: .9, opacity: .35, ease: 'none', scrollTrigger: { trigger: a[i + 1], start: 'top bottom', end: 'top top', scrub: true } });
  });
  let vel = 0; const rest = [-2.4, 1.6, -1.2, 2.6];
  ScrollTrigger.create({ trigger: '.pass', start: 'top bottom', end: 'bottom top', onUpdate: s => { vel = Math.max(-13, Math.min(13, s.getVelocity() / 170)); swing && swing.forEach((q, i) => q(rest[i] + vel * (i % 2 ? .8 : 1))); clearTimeout(ScrollTrigger._t); ScrollTrigger._t = setTimeout(() => swing && swing.forEach((q, i) => q(rest[i])), 90); } });
  gsap.from('.tk', { yPercent: -70, stagger: .09, duration: 1.1, ease: 'back.out(1.3)', scrollTrigger: { trigger: '.rail-t', start: 'top 72%' } });
  gsap.from('.last h2', { scale: .62, ease: 'none', scrollTrigger: { trigger: '.last', start: 'top bottom', end: 'top top', scrub: true } });
  const card = $('[data-card]'), rx = gsap.quickTo(card, 'rotationX', { duration: .7, ease: 'power3.out' }), ry = gsap.quickTo(card, 'rotationY', { duration: .7, ease: 'power3.out' });
  gsap.set(card, { rotationY: -14, rotationX: 7 });
  $('.gift').addEventListener('pointermove', e => { const r = card.getBoundingClientRect(); ry(Math.max(-20, Math.min(20, (e.clientX - r.left - r.width / 2) / r.width * 26))); rx(Math.max(-16, Math.min(16, -(e.clientY - r.top - r.height / 2) / r.height * 22))); });
  addEventListener('load', () => ScrollTrigger.refresh());
}

/* ---------- design notes (?notes=1) ---------- */
const NOTES = [
  { fr: ['Le feu fait le spectacle', 'La première image vend l’idée du restaurant en une seconde. La lumière suit la souris, puis chaque plat brûle pour laisser place au suivant. Personne ne fait défiler sans regarder, et chaque plat a son propre bouton de réservation.'], en: ['The fire is the show', 'The first screen sells the idea of the restaurant in one second. The light follows the mouse, then each dish burns away into the next. Nobody scrolls without looking, and every dish has its own booking button.'] },
  { fr: ['Réserver, toujours sous la main', 'La barre reste visible sur toute la page. Couverts, jour et heure sont déjà remplis avec la prochaine bonne table : il reste un seul geste.'], en: ['Booking is always within reach', 'The bar stays visible on the whole page. Guests, day and time are already filled in with the next good table, so only one tap is left.'] },
  { fr: ['Une carte qui se lit de loin', 'De vrais textes, pas un PDF : lisible sur mobile, visible sur Google, modifiable depuis l’admin. La photo n’apparaît qu’au survol, pour garder une page calme et rapide.'], en: ['A menu you can read from afar', 'Real text, not a PDF: easy on a phone, visible on Google, editable from the admin panel. Photos only appear on hover, which keeps the section calm and fast.'] },
  { fr: ['Entrer pièce par pièce', 'Chaque salle occupe tout l’écran, comme si l’on y entrait. Le bouton réserve directement cette place : l’envie devient une réservation.'], en: ['Walk in, room by room', 'Each room fills the screen, as if you were walking in. The button books that exact seat, so the wish becomes a booking.'] },
  { fr: ['Les avis en bons de commande', 'Les avis sont accrochés comme des bons en cuisine. On choisit celui qui nous ressemble et on réserve la même table, déjà réglée.'], en: ['Reviews as kitchen tickets', 'Reviews hang like orders in a kitchen. People pick the one that looks like them and book the same table, already set up.'] },
  { fr: ['La distance, en vrai', '« Produits locaux » ne prouve rien. Un compteur de kilomètres se comprend sans lire, et il justifie les prix.'], en: ['Distance you can feel', '“Local produce” proves nothing. A kilometre counter is understood without reading, and it supports the prices.'] },
  { fr: ['Deux ventes de plus', 'Le bon cadeau rapporte sans occuper de table. Les groupes ont leur propre chemin, pour ne pas bloquer le module de réservation.'], en: ['Two extra sales', 'Gift vouchers bring in money without using a table. Groups have their own path, so they do not get stuck in the booking tool.'] },
  { fr: ['Les derniers doutes', 'Adresse, horaires du jour en gras, pluie, enfants, allergies, accès. Chaque réponse ici évite un appel.'], en: ['The last doubts', 'Address, today’s hours in bold, rain, children, allergies, access. Every answer here saves a phone call.'] },
  { fr: ['Finir sur une heure précise', 'Qui arrive ici est convaincu. On lui montre les vraies heures libres en grand : un geste, et la table est choisie.'], en: ['End on an exact time', 'Anyone who gets here is convinced. We show the free times in large type: one tap and the table is chosen.'] },
  { fr: ['Le panneau de réservation', 'Vins, menu et gâteau sont proposés une fois la table choisie : c’est là que le ticket moyen augmente. Le module tiers (Zenchef, TheFork…) prend ensuite le relais.'], en: ['The booking panel', 'Wine, set menu and cake are offered once the table is chosen, which is the best moment to raise the average bill. The third-party tool (Zenchef, TheFork…) then takes over.'] }
];
let noteBox = null, noteI = 0;
function showNote(i, go) {
  noteI = (i + NOTES.length) % NOTES.length;
  if (!noteBox) { noteBox = document.createElement('aside'); noteBox.className = 'notes'; document.body.append(noteBox); }
  const n = L(NOTES[noteI]);
  noteBox.innerHTML = `<button type="button" class="x" data-nx aria-label="${t().close}"></button><small>${t().noteOf}, ${noteI + 1}/${NOTES.length}</small><h3>${n[0]}</h3><p>${n[1]}</p><div><button type="button" data-ng="-1">${t().notePrev}</button><button type="button" data-ng="1">${t().noteNext}</button></div>`;
  const g = $(`[data-note="${noteI + 1}"]`);
  if (go && g && noteI !== 1) lenis ? lenis.scrollTo(g) : g.scrollIntoView();
}
function initNotes() {
  showNote(0);
  document.addEventListener('click', e => { const g = e.target.closest('[data-ng]'); if (g) showNote(noteI + +g.dataset.ng, true); if (e.target.closest('[data-nx]')) { noteBox.remove(); noteBox = null; } });
}

$('.menu').classList.add('light'); $('.visit').classList.add('light');
setLang(lang); setTab(tab); motion();
if (params.get('notes') !== null) initNotes();
})();
