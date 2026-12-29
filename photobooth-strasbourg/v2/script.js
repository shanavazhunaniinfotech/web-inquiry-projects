const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- one central price table: every price on the page is read from here ---------- */
const PROMO = { code: 'FIESTA10', rate: .10 };
const M = {
  mirror: { name: 'Miroir Magique', img: 'miroir', tag: 'Photo en pied, écran 65″', f: [
    { n: '100 % digital', d: 'Photos illimitées, partage en ligne', p: 440, q: 0 }, { n: '200 impressions', d: 'Photos illimitées', p: 499, q: 200 },
    { n: '400 impressions', d: 'Photos illimitées', p: 599, q: 400 }, { n: 'Impressions illimitées', d: 'Pendant 6 heures', p: 899, q: 1e9 }] },
  box: { name: 'Box Selfie', img: 'box', tag: 'Compacte, écran 11″', f: [
    { n: '100 % digital', d: 'Photos illimitées, partage en ligne', p: 340, q: 0 }, { n: '200 impressions', d: 'Photos illimitées', p: 399, q: 200 },
    { n: '400 impressions', d: 'Photos illimitées', p: 499, q: 400 }, { n: 'Impressions illimitées', d: 'Pendant 6 heures', p: 699, q: 1e9 }] },
  v360: { name: 'Videobooth 360', img: 'video360', tag: 'Vidéo au ralenti, en musique', f: [
    { n: '2 h avec animatrice', d: 'Vidéos illimitées', p: 579 }, { n: '3 h avec animatrice', d: 'Vidéos illimitées', p: 619 },
    { n: '6 h avec animatrice', d: 'Vidéos illimitées', p: 739 }, { n: '1 jour en libre-service', d: 'Après une formation, caution 2 500 €', p: 1399 }] }
};
const EV = {
  mariage: { n: 'Mariage', m: 'mirror', g: 120, img: 'signature', t: 'Vos invités signent leur photo du doigt sur le miroir, et repartent avec vos prénoms et votre date.', p: ['Léa & Tom', '12 juin 2027, Strasbourg'], tpl: 'village' },
  entreprise: { n: 'Entreprise', m: 'mirror', g: 150, img: 'entreprise', t: 'Écrans et tirages à vos couleurs, avec votre logo. Une animation pour l’équipe, des images pour votre communication.', p: ['Soirée d’équipe', 'Votre logo ici'], tpl: 'fete' },
  prive: { n: 'Anniversaire, fête privée', m: 'box', g: 60, img: 'ballons', t: 'La Box Selfie se pose dans un coin du salon ou de la salle, et tout le monde s’en sert, des enfants aux grands-parents.', p: ['Camille a 30 ans', 'Merci d’être venus !'], tpl: 'leds' },
  sport: { n: 'Événement sportif', m: 'mirror', g: 200, img: 't-sig', t: 'Supporters et joueurs sur la même photo, comme lors du Fan Day de la SIG Strasbourg.', p: ['Allez Strasbourg', 'Fan Day 2027'], tpl: 'fete' },
  lancement: { n: 'Lancement de produit', m: 'v360', g: 150, img: 'confettis', t: 'Une vidéo au ralenti avec votre marque, que chacun partage dans la minute.', p: ['Lancement 2027', 'Votre marque ici'], tpl: 'leds' },
  salon: { n: 'Exposition ou foire', m: 'box', g: 300, img: 'salon', t: 'Une raison simple de s’arrêter sur votre stand et de repartir avec votre nom en main.', p: ['Merci de votre visite', 'Stand et salon 2027'], tpl: 'bande' }
};
const OPTS = { props: 'Accessoires et décors', brand: 'Écrans du Miroir à nos couleurs', mails: 'Collecte d’e-mails avec accord (RGPD)' };

/* ---------- state ---------- */
const S = { event: 'mariage', m: 'mirror', f: 1, guests: 120, copies: 1, date: '', city: 'Strasbourg', promo: true, extra: null, opts: [], print: false, live: false };
const eur = n => n.toLocaleString('fr-FR', { maximumFractionDigits: 2, minimumFractionDigits: n % 1 ? 2 : 0 }) + ' €';
const cur = () => M[S.m].f[S.f];
const need = () => Math.round(S.guests * 1.5 * S.copies / 10) * 10;
const advise = () => { const n = need(); const i = M[S.m].f.findIndex(f => f.q >= n && f.q); return i < 0 ? 3 : i; };
const sums = () => { const sub = cur().p + (S.extra ? M[S.extra.m].f[S.extra.f].p : 0), off = S.promo ? Math.round(sub * PROMO.rate * 100) / 100 : 0; return { sub, off, tot: sub - off }; };
const inTown = () => /^\s*strasbourg\s*$/i.test(S.city) || !S.city.trim();
const dateFr = d => d ? new Date(d + 'T12:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Date à préciser';
const linesHtml = () => {
  const s = sums(); let h = `<p class="ln"><span>${M[S.m].name}<small>${cur().n}</small></span><b>${eur(cur().p)}</b></p>`;
  if (S.extra) h += `<p class="ln"><span>${M[S.extra.m].name}<small>${M[S.extra.m].f[S.extra.f].n}</small></span><b>${eur(M[S.extra.m].f[S.extra.f].p)}</b></p>`;
  h += `<p class="ln"><span>${inTown() ? 'Livraison à Strasbourg' : 'Livraison à ' + esc(S.city)}</span><b>${inTown() ? 'Offerte' : 'À confirmer'}</b></p>`;
  if (S.promo) h += `<p class="ln ok"><span>Code ${PROMO.code}<small>1re réservation</small></span><b>−${eur(s.off)}</b></p>`;
  return h;
};
const waText = () => `Bonjour, je prépare un événement (${EV[S.event].n}) le ${dateFr(S.date)} à ${S.city || 'Strasbourg'}. Je suis intéressé(e) par : ${M[S.m].name}, ${cur().n}${S.extra ? ' + ' + M[S.extra.m].name + ', ' + M[S.extra.m].f[S.extra.f].n : ''}. Total estimé : ${eur(sums().tot)}. La date est-elle disponible ?`;

/* ---------- build controls ---------- */
$$('[data-event]').forEach(e => e.innerHTML = Object.entries(EV).map(([k, v]) => `<option value="${k}">${v.n}</option>`).join(''));
$$('[data-machine]').forEach(e => e.innerHTML = Object.entries(M).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join(''));
$('#bento').innerHTML = ['mariage', 'entreprise', 'sport', 'prive', 'lancement', 'salon'].map(k => { const v = EV[k]; return `<button type="button" class="bt" data-goev="${k}"><img src="../images/${v.img}.webp" alt="" loading="lazy" width="640" height="480"><span><b>${v.n}</b><i>${v.t}</i><em>${M[v.m].name} dès ${M[v.m].f[0].p} €</em></span></button>`; }).join('');
$('#pt').innerHTML = Object.entries(M).map(([k, v]) => `<fieldset class="pc" data-pc="${k}"><legend><img src="../images/${v.img}.webp" alt="" loading="lazy" width="64" height="64"><span>${v.name}<small>${v.tag}</small></span></legend>${v.f.map((f, i) => `<button type="button" class="pr" data-mf="${k}:${i}"><span>${f.n}<small>${f.d}</small></span><b>${eur(f.p)}</b></button>`).join('')}</fieldset>`).join('');
const today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
$$('[data-date]').forEach(i => i.min = today.toISOString().slice(0, 10));

/* ---------- render ---------- */
function render() {
  const s = sums(), vid = S.m === 'v360', rec = vid ? -1 : advise();
  $$('select[data-event]').forEach(e => e.value = S.event); $$('[data-machine]').forEach(e => e.value = S.m); $$('[data-date]').forEach(e => { if (e.value !== S.date) e.value = S.date; });
  $('[data-from]').textContent = `${M[S.m].name} dès ${M[S.m].f[0].p} €`;
  if (document.activeElement !== $('#guests')) $('#guests').value = S.guests; $('#copies').value = S.copies;
  $('#estOut').innerHTML = `Pour ${S.guests} invités, comptez environ <b>${need()} tirages</b> si chacun passe 1 à 2 fois. C’est un repère, vous restez libre de choisir.`;
  $$('[data-pc]').forEach(c => c.classList.toggle('on', c.dataset.pc === S.m));
  $$('[data-mf]').forEach(b => { const [m, f] = b.dataset.mf.split(':'), on = m === S.m && +f === S.f; b.setAttribute('aria-pressed', on); b.classList.toggle('rec', m === S.m && +f === rec); });
  $$('[data-total]').forEach(e => { const t = eur(s.tot); if (e.textContent !== t) e.textContent = t; });
  $('[data-sub]').textContent = S.promo ? eur(s.sub) : '';
  $('[data-sel]').textContent = `${M[S.m].name}, ${cur().n}${S.extra ? ' + ' + M[S.extra.m].name : ''}`;
  $('[data-cond]').textContent = `${inTown() ? 'Livraison offerte à Strasbourg' : 'Livraison à ' + S.city + ' à confirmer'}${S.promo ? `, code ${PROMO.code} déduit` : ''}`;
  $('[data-total-short]').textContent = S.live ? eur(s.tot) : '';
  $('[data-bar-label]').textContent = S.live ? `${M[S.m].name}, ${cur().n}` : 'Location dès';
  $('#bar [data-total]').textContent = S.live ? eur(s.tot) : '340 €';
  $$('[data-wa]').forEach(a => a.href = 'https://wa.me/33669751584?text=' + encodeURIComponent(waText()));
  if (cart.open && !cartDone) renderCart();
  try { localStorage.pbs = JSON.stringify(S); } catch {}
}
const setMachine = (m, keep) => { S.live = true; S.m = m; if (S.extra?.m === m) S.extra = null; S.f = m === 'v360' ? 0 : advise(); cartDone = false; if (!keep) render(); };
const setEvent = e => { S.event = e; S.guests = EV[e].g; setMachine(EV[e].m, true); if (!P.touched) { [P.title, P.sub] = EV[e].p; P.tpl = EV[e].tpl; syncPrint(); } render(); };
const setGuests = n => { S.live = true; S.guests = Math.min(600, Math.max(10, n || 10)); if (S.m !== 'v360') S.f = advise(); cartDone = false; render(); };
const goQuote = () => $('#devis').scrollIntoView();

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset;
  if (d.mf) { const [m, f] = d.mf.split(':'); S.m = m; S.f = +f; if (S.extra?.m === m) S.extra = null; S.live = true; cartDone = false; render(); }
  else if (d.step) { setGuests(S.guests + +d.step); $('#guests').value = S.guests; }
  else if (d.pick) { setMachine(d.pick); goQuote(); }
  else if (d.goev) { setEvent(d.goev); goQuote(); }
  else if ('openQuote' in d) openCart();
  else if ('close' in d) cart.close();
  if (b.closest('#nav')) menu(false);
});
$('#quick').addEventListener('submit', e => { e.preventDefault(); S.live = true; render(); goQuote(); });
$$('select[data-event]').forEach(x => x.onchange = () => setEvent(x.value));
$('[data-machine]').onchange = e => setMachine(e.target.value);
$$('[data-date]').forEach(i => i.onchange = () => { S.date = i.value; render(); });
$('#guests').onchange = e => { setGuests(Math.round(+e.target.value)); e.target.value = S.guests; };
$('#copies').onchange = e => { S.copies = +e.target.value; setGuests(S.guests); };
$('#city').oninput = e => { S.city = e.target.value; render(); };
$('#cfg').onsubmit = e => e.preventDefault();
const burger = $('.burger'), menu = on => { $('#nav').classList.toggle('on', on); burger.setAttribute('aria-expanded', on); };
burger.onclick = () => menu(burger.getAttribute('aria-expanded') !== 'true');
addEventListener('keydown', e => e.key === 'Escape' && menu(false));
new IntersectionObserver(([x]) => $('#bar').classList.toggle('on', !x.isIntersecting && x.boundingClientRect.top < 0)).observe($('#quick'));
let tt; const toast = t => { const e = $('#toast'); (cart.open ? cart : document.body).append(e); e.textContent = t; void e.offsetWidth; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 2600); };

/* machines: one opens, the others stay in view with their price */
$('#pan').addEventListener('click', e => { const b = e.target.closest('.pn-b'); if (!b) return; $$('.pn').forEach(p => { const on = p === b.parentNode; p.classList.toggle('on', on); $('.pn-b', p).setAttribute('aria-expanded', on); }); });

/* reviews */
const RV = [
  ['Nathan L.', 'Une soirée au top lors de ma présence à la Fan Day 2018 au club de basket pro de Strasbourg, la SIG. On s’est pris en photo avec les joueurs et les coachs. Une tuerie, ce miroir magique photo.'],
  ['Cathydja P.', 'Michael a été très réactif et présent pour notre soirée. Le Miroir est une super solution pour un photobooth qui change !'],
  ['Pierre DC.', 'Vraiment dynamique comme animation. Les collaborateurs de mon entreprise ont apprécié ces moments de délire devant ce fameux miroir photo magique. Merci !'],
  ['Mélanie C.', 'Très beau concept ! Équipe souriante, réactive, performante. Excellent moment, j’ai adoré pouvoir immortaliser ce moment ainsi.'],
  ['Alban K.', 'Facile d’usage, innovant, premium, tellement fun pour animer vos events ! Go Fotomax, go !'],
  ['Ombo M.', 'Vraiment un super service de photobooth avec leur magnifique miroir magique.']];
$('#rvn').innerHTML = RV.map((r, i) => `<button type="button" data-rv="${i}">${r[0]}</button>`).join('');
const showRv = i => { $$('[data-rv]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.rv === i)); const p = $('#rvq p'); p.textContent = `« ${RV[i][1]} »`; p.classList.remove('in'); void p.offsetWidth; p.classList.add('in'); };
$('#rvn').onclick = e => { const b = e.target.closest('[data-rv]'); if (b) showRv(+b.dataset.rv); }; showRv(0);

/* ---------- hero: a wheel of photos you can drag ---------- */
const wait = ms => new Promise(r => setTimeout(r, ms));
const wheel = $('#wheel'), arc = $('#arc'), PH = ['groupe', 't-racing', 'sombreros', 'box', 't-jeunes', 'video360', 'miroir', 'amis', 't-sig', 'confettis', 'signature', 'ballons'];
wheel.innerHTML = PH.map((n, i) => `<img src="images/a-${n}.webp" alt="" width="480" height="620" draggable="false" ${i > 3 && i < 9 ? 'loading="lazy"' : ''}>`).join('');
const cards = [...wheel.children]; let off = 0, vel = 0, drag = null, seen = true, spin = null, step = 10;
const place = () => { const span = PH.length * step; cards.forEach((c, i) => { let a = (i * step + off) % span; if (a > span / 2) a -= span; if (a < -span / 2) a += span; c.style.transform = `rotate(${a.toFixed(3)}deg)`; c.style.visibility = Math.abs(a) > 48 ? 'hidden' : ''; }); };
const size = () => { const c = cards[0], h = c.offsetHeight, R = innerWidth < 701 ? 800 : 1560; step = (c.offsetWidth + 16) / (R - h) * 57.3; place(); };
addEventListener('resize', size); size();
var busy = false;
let last = 0; (function tick(t) {
  const dt = Math.min(50, t - last || 16); last = t;
  if (seen && !document.hidden) {
    if (spin) { const k = Math.min(1, (t - spin.t) / spin.d), z = 1 - (1 - k) ** 4; off = spin.a + (spin.b - spin.a) * z; if (k === 1) { spin.done(); spin = null; } place(); }
    else if (!drag && !busy) { vel *= .95; if (!calm) off -= dt * .0016; off += vel; if (!calm || Math.abs(vel) > .002) place(); }
  }
  requestAnimationFrame(tick);
})(performance.now());
new IntersectionObserver(([x]) => seen = x.isIntersecting).observe(arc);
wheel.addEventListener('pointerdown', e => { if (busy) return; drag = { x: e.clientX, o: off }; vel = 0; wheel.setPointerCapture(e.pointerId); });
wheel.addEventListener('pointermove', e => { if (!drag) return; const n = drag.o + (e.clientX - drag.x) * .032; vel = (n - off) * .6; off = n; place(); });
['pointerup', 'pointercancel'].forEach(k => wheel.addEventListener(k, () => drag = null));
$('#shutter').onclick = async e => {
  const b = e.currentTarget, c = $('#count'), f = $('#flash'); b.disabled = busy = true; vel = 0;
  await new Promise(r => spin = { a: off, b: Math.round(off / step) * step, t: performance.now(), d: 350, done: r });
  for (const k of [3, 2, 1]) { c.textContent = k; c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop'); await wait(calm ? 300 : 600); }
  c.textContent = ''; f.classList.remove('on'); void f.offsetWidth; f.classList.add('on');
  await new Promise(r => spin = { a: off, b: off - step * 4, t: performance.now(), d: calm ? 1 : 1700, done: r });
  b.disabled = busy = false;
};

/* ---------- print studio (canvas) ---------- */
const TPL = { village: 'Village alsacien', fete: 'Grand rouge', leds: 'Miroir et LED', bande: 'Bande 3 poses' };
const COL = { rouge: '#E3182F', nuit: '#1B2A6B', sapin: '#0F5B46', prune: '#6B1D5A', noir: '#161616' };
const SAMPLES = { amis: [.44, .42], groupe: [.5, .45], sombreros: [.42, .4], signature: [.6, .5] };
const P = { title: 'Léa & Tom', sub: '12 juin 2027, Strasbourg', tpl: 'village', col: 'rouge', touched: false, imgs: [], focal: [.44, .42], key: 'amis', logo: null };
const cv = $('#cv'), g = cv.getContext('2d'), W = 1000, H = 1500;
const load = src => new Promise((r, j) => { const i = new Image(); i.onload = () => r(i); i.onerror = j; i.src = src; });
function cover(im, x, y, w, h, [fx, fy]) {
  const iw = im.width, ih = im.height, s = Math.max(w / iw, h / ih), sw = w / s, sh = h / s;
  const sx = Math.min(Math.max(iw * fx - sw / 2, 0), iw - sw), sy = Math.min(Math.max(ih * fy - sh / 2, 0), ih - sh);
  g.drawImage(im, sx, sy, sw, sh, x, y, w, h);
}
function text(t, y, size, font, color, max = 860, x = W / 2) {
  g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  do { g.font = font.replace('$', size); size -= 2; } while (g.measureText(t).width > max && size > 20);
  g.fillText(t, x, y);
}
const HEAVY = '800 semi-expanded $px Mona', TXT = '560 $px Mona', SERIF = '400 $px Italiana';
function brackets(x, y, w, h, l, c) { g.strokeStyle = c; g.lineWidth = 9; g.beginPath(); [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]].forEach(([a, b, i, j]) => { g.moveTo(a, b + l * j); g.lineTo(a, b); g.lineTo(a + l * i, b); }); g.stroke(); }
function village(c, base) { // half-timbered gables and the cathedral spire
  g.strokeStyle = g.fillStyle = c; g.lineWidth = 5; g.lineJoin = 'round';
  const house = (x, w, h, r) => {
    const t = base - h; g.beginPath(); g.moveTo(x, base); g.lineTo(x, t); g.lineTo(x + w / 2, t - r); g.lineTo(x + w, t); g.lineTo(x + w, base);
    g.moveTo(x, t); g.lineTo(x + w, t); g.moveTo(x + w / 2, t); g.lineTo(x + w / 2, t - r);
    g.moveTo(x + w * .25, t); g.lineTo(x + w / 2, t - r * .55); g.lineTo(x + w * .75, t);
    g.moveTo(x, t + h * .5); g.lineTo(x + w, t + h * .5); g.moveTo(x, t + h * .5); g.lineTo(x + w * .3, t); g.moveTo(x + w, t + h * .5); g.lineTo(x + w * .7, t); g.stroke();
    g.fillRect(x + w * .4, t + h * .14, w * .2, h * .24); g.fillRect(x + w * .16, t + h * .64, w * .18, h * .22); g.fillRect(x + w * .64, t + h * .64, w * .18, h * .22);
  };
  [[0, 118, 92, 74], [118, 100, 122, 66], [218, 128, 84, 88], [346, 96, 112, 62], [622, 104, 96, 74], [726, 124, 116, 82], [850, 150, 88, 92]].forEach(a => house(...a));
  g.beginPath(); g.rect(452, base - 176, 76, 176); g.rect(528, base - 128, 82, 128);
  g.moveTo(460, base - 176); g.lineTo(460, base - 236); g.lineTo(520, base - 236); g.lineTo(520, base - 176); g.moveTo(460, base - 236); g.lineTo(490, base - 348); g.lineTo(520, base - 236);
  g.moveTo(490, base - 348); g.lineTo(490, base - 372); g.moveTo(481, base - 362); g.lineTo(499, base - 362); g.moveTo(471, base - 275); g.lineTo(509, base - 275);
  g.moveTo(476, base - 118); g.lineTo(476, base - 158); g.quadraticCurveTo(490, base - 178, 504, base - 158); g.lineTo(504, base - 118); g.moveTo(550, base); g.lineTo(550, base - 44); g.quadraticCurveTo(569, base - 72, 588, base - 44); g.lineTo(588, base); g.stroke();
  g.beginPath(); g.arc(569, base - 96, 17, 0, 7); g.moveTo(552, base - 96); g.lineTo(586, base - 96); g.moveTo(569, base - 113); g.lineTo(569, base - 79); g.stroke();
}
function logo(x, y, w, h) { if (!P.logo) return false; const s = Math.min(w / P.logo.width, h / P.logo.height), a = P.logo.width * s, b = P.logo.height * s; g.drawImage(P.logo, x + (w - a) / 2, y + (h - b) / 2, a, b); return true; }
function draw() {
  const im = P.imgs; if (!im.length) return; const c = COL[P.col], t = P.title || ' ', s = P.sub || ' ';
  g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
  if (P.tpl === 'village') {
    cover(im[0], 60, 60, 880, 830, P.focal);
    text(t, 1022, 124, SERIF, c); if (!logo(330, 1046, 340, 74)) text(s, 1090, 34, TXT, '#333');
    village(c, 1500);
  } else if (P.tpl === 'fete') {
    g.fillStyle = c; g.fillRect(0, 0, W, H);
    text(t.toUpperCase(), 218, 132, HEAVY, '#fff', 880);
    g.fillStyle = '#fff'; g.fillRect(60, 280, 880, 930); cover(im[0], 78, 298, 844, 894, P.focal); brackets(104, 324, 792, 842, 80, '#fff');
    if (P.logo) { g.fillStyle = '#fff'; g.fillRect(60, 1250, 880, 190); logo(100, 1270, 800, 150); } else { text(s, 1322, 54, '680 $px Mona', '#fff'); text('Strasbourg', 1400, 34, TXT, 'rgba(255,255,255,.85)'); }
  } else if (P.tpl === 'leds') {
    g.fillStyle = '#121214'; g.fillRect(0, 0, W, H); cover(im[0], 110, 110, 780, 960, P.focal);
    const x = 68, y = 68, w = 864, h = 1044, n = 11, m = 13; g.shadowColor = c === '#161616' ? '#fff' : c; g.shadowBlur = 34; g.fillStyle = '#fff';
    const dot = (a, b) => { g.beginPath(); g.arc(a, b, 15, 0, 7); g.fill(); };
    for (let i = 0; i <= n; i++) { dot(x + w * i / n, y); dot(x + w * i / n, y + h); } for (let i = 1; i < m; i++) { dot(x, y + h * i / m); dot(x + w, y + h * i / m); }
    g.shadowBlur = 0; text(t, 1296, 118, SERIF, '#fff'); if (!logo(300, 1326, 400, 100)) text(s, 1378, 38, TXT, '#d8d8de');
  } else {
    g.fillStyle = c; g.fillRect(0, 0, W, H);
    [0, 1, 2].forEach(i => cover(im[i] || im[i % im.length], 60, 60 + i * 392, 880, 366, i && !im[1] ? P.focal : (im[i]?.f || P.focal)));
    text(t, 1345, 92, HEAVY, '#fff', 880); if (P.logo) { g.fillStyle = '#fff'; g.fillRect(330, 1372, 340, 96); logo(345, 1380, 310, 80); } else text(s, 1418, 38, TXT, 'rgba(255,255,255,.92)');
  }
  $$('[data-mini]').forEach(mini);
}
const mini = c => c.getContext('2d').drawImage(cv, 0, 0, c.width, c.height);
let feedT; const feed = () => { const p = $('#paper'); p.classList.remove('go'); void p.offsetWidth; p.classList.add('go'); clearTimeout(feedT); feedT = setTimeout(() => p.classList.remove('go'), 1600); };
const TH = {};
function thumbs() { const keep = P.tpl; for (const k in TPL) { P.tpl = k; draw(); TH[k].getContext('2d').drawImage(cv, 0, 0, 160, 240); } P.tpl = keep; draw(); }
let thT; const thumbsSoon = () => { clearTimeout(thT); thT = setTimeout(thumbs, 160); };
function syncPrint() {
  $('#pTitle').value = P.title; $('#pSub').value = P.sub; $('#stu').style.setProperty('--stu', COL[P.col]);
  $$('[data-tpl]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tpl === P.tpl)); $$('[data-col]').forEach(b => b.setAttribute('aria-pressed', b.dataset.col === P.col)); $$('[data-smp]').forEach(b => b.setAttribute('aria-pressed', b.dataset.smp === P.key));
  if (P.imgs.length) thumbs();
}
async function sample(k) {
  const main = await load(`../images/${k}.webp`); P.key = k; P.focal = SAMPLES[k]; P.imgs = [main]; main.f = SAMPLES[k];
  for (const r of Object.keys(SAMPLES).filter(x => x !== k).slice(0, 2)) { const i = await load(`../images/${r}.webp`); i.f = SAMPLES[r]; P.imgs.push(i); }
  syncPrint();
}
$('#tpl').innerHTML = Object.entries(TPL).map(([k, v]) => `<button type="button" data-tpl="${k}"><canvas width="160" height="240"></canvas><span>${v}</span></button>`).join('');
$$('[data-tpl]').forEach(b => TH[b.dataset.tpl] = $('canvas', b));
$('#sw').innerHTML = Object.entries(COL).map(([k, v]) => `<button type="button" data-col="${k}" style="background:${v}" aria-label="Couleur ${k}"></button>`).join('');
$('#samples').innerHTML = Object.keys(SAMPLES).map((k, i) => `<button type="button" data-smp="${k}" aria-label="Photo exemple ${i + 1}"><img src="../images/${k}.webp" alt="" loading="lazy" width="76" height="60"></button>`).join('');
$('#tirage').addEventListener('click', async e => {
  const d = e.target.closest('button')?.dataset; if (!d) return;
  if (d.tpl) { P.tpl = d.tpl; P.touched = true; syncPrint(); feed(); } else if (d.col) { P.col = d.col; P.touched = true; syncPrint(); } else if (d.smp) { await sample(d.smp); feed(); }
});
$('#pTitle').oninput = e => { P.title = e.target.value; P.touched = true; draw(); thumbsSoon(); };
$('#pSub').oninput = e => { P.sub = e.target.value; P.touched = true; draw(); thumbsSoon(); };
const file = async (inp, cb) => { const f = inp.files[0]; if (!f) return; try { cb(await load(URL.createObjectURL(f))); } catch { $('#camMsg').textContent = 'Cette image ne s’ouvre pas. Essayez un fichier JPG ou PNG.'; } inp.value = ''; };
$('#upPhoto').onchange = e => file(e.target, i => { P.imgs = [i]; P.focal = [.5, .4]; P.key = ''; syncPrint(); feed(); });
$('#upLogo').onchange = e => file(e.target, i => { P.logo = i; P.touched = true; draw(); feed(); toast('Votre logo est sur le tirage'); });
$('#camBtn').onclick = async e => {
  const msg = $('#camMsg'), v = $('#vid'), box = $('#cam'), n = $('#camCount'), btn = e.currentTarget; let st;
  btn.disabled = true;
  try { st = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1280 } } }); }
  catch { btn.disabled = false; msg.textContent = 'La caméra n’est pas accessible. Autorisez-la dans le navigateur, ou importez une photo.'; return; }
  try {
    box.hidden = false; v.srcObject = st; await v.play(); $('#paper').scrollIntoView({ block: 'center' }); msg.textContent = 'Souriez, la photo part à 1.';
    const out = [];
    for (let i = 0; i < (P.tpl === 'bande' ? 3 : 1); i++) {
      for (const k of [3, 2, 1]) { n.textContent = k; await wait(850); } n.textContent = '';
      const c = document.createElement('canvas'); c.width = v.videoWidth; c.height = v.videoHeight; const x = c.getContext('2d'); x.translate(c.width, 0); x.scale(-1, 1); x.drawImage(v, 0, 0); c.f = [.5, .45]; out.push(c);
    }
    P.imgs = out; P.focal = [.5, .45]; P.key = ''; syncPrint(); feed(); msg.textContent = 'Votre photo reste sur votre appareil, rien n’est envoyé.';
  } finally { st.getTracks().forEach(t => t.stop()); box.hidden = true; btn.disabled = false; }
};
$('#dlPrint').onclick = () => cv.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'mon-tirage-photobooth.jpg'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5e3); }, 'image/jpeg', .92);
$('#addPrint').onclick = () => { S.print = true; cartDone = false; render(); openCart(); };

/* ---------- side cart ---------- */
const cart = $('#cart'), body = $('#cartBody'); let cartDone = false; const who = { nom: '', mail: '', tel: '' };
function upsells() {
  const u = [];
  if (S.m !== 'v360' && S.f < 3) { const n = M[S.m].f[S.f + 1]; u.push({ img: 'signature', t: S.f === 2 ? 'Impressions illimitées pendant 6 h' : `Passez à ${n.n}`, s: ['Vos invités repartent avec une photo papier', 'De la marge pour une longue soirée', 'Plus besoin de compter les tirages'][S.f], p: n.p - cur().p, a: 'up' }); }
  if (S.m === 'v360' && S.f < 2) { const n = M.v360.f[S.f + 1]; u.push({ img: 'confettis', t: `Passez à ${n.n}`, s: 'Tout le monde a le temps de passer', p: n.p - cur().p, a: 'up' }); }
  if (!S.extra) u.push(S.m === 'v360' ? { img: 'box', t: 'Ajoutez la Box Selfie, 200 impressions', s: 'La vidéo à partager, et une photo à garder', p: 399, a: 'box' } : { img: 'video360', t: 'Ajoutez le Videobooth 360, 2 h', s: 'Avec animatrice, pour le temps fort de la soirée', p: 579, a: 'v360' });
  return u;
}
function renderCart() {
  const s = sums(), u = upsells(), item = (k, f, rm) => `<div class="ci"><img src="../images/${M[k].img}.webp" alt="" width="84" height="84"><p><b>${M[k].name}</b><small>${M[k].f[f].n}</small>${rm ? '<button type="button" class="rm" data-act="rmx">Retirer</button>' : '<button type="button" class="rm" data-act="edit">Modifier</button>'}</p><b>${eur(M[k].f[f].p)}</b></div>`;
  body.innerHTML = item(S.m, S.f) + (S.extra ? item(S.extra.m, S.extra.f, 1) : '') +
    (S.print ? `<div class="ci"><canvas width="168" height="252" data-mini></canvas><p><b>Votre tirage personnalisé</b><small>${TPL[P.tpl]}, ${esc(P.title)}</small><button type="button" class="rm" data-act="rmp">Retirer</button></p><b>Joint</b></div>` : '') +
    `<div class="up"><h3>Pour aller avec votre ${EV[S.event].n === 'Mariage' ? 'mariage' : 'événement'}</h3>${u.map(x => `<div class="up-i"><img src="../images/${x.img}.webp" alt="" width="72" height="72"><p>${x.t}<small>${x.s}</small></p><button type="button" data-act="${x.a}" aria-label="${x.t}, plus ${x.p} euros">+ ${x.p} €</button></div>`).join('')}
      <div>${Object.entries(OPTS).filter(([k]) => k !== 'brand' || S.m === 'mirror').map(([k, v]) => `<label class="opt"><input type="checkbox" data-opt="${k}" ${S.opts.includes(k) ? 'checked' : ''}>${v}<small>à chiffrer</small></label>`).join('')}</div></div>
    <div><p class="ln"><span>${inTown() ? 'Livraison à Strasbourg' : 'Livraison à ' + esc(S.city)}</span><b>${inTown() ? 'Offerte' : 'À confirmer'}</b></p>
      <p class="ln"><span>${S.promo ? `Code ${PROMO.code} <button type="button" class="lnk" data-act="promo">Retirer</button><small>Pour une 1re réservation</small>` : `Première réservation ? <button type="button" class="lnk" data-act="promo">Appliquer ${PROMO.code}</button>`}</span><b>${S.promo ? '−' + eur(s.off) : ''}</b></p>
      <p class="tk-total"><span>Total estimé</span><strong>${eur(s.tot)}</strong></p></div>
    <form id="lead" novalidate><h3>Où envoyer votre devis&nbsp;?</h3>
      <label class="f"><span>Nom</span><input name="nom" autocomplete="name" required value="${esc(who.nom)}"></label>
      <label class="f"><span>E-mail</span><input name="mail" type="email" inputmode="email" autocomplete="email" required value="${esc(who.mail)}"></label>
      <div class="two"><label class="f"><span>Téléphone (facultatif)</span><input name="tel" type="tel" autocomplete="tel" value="${esc(who.tel)}"></label><label class="f"><span>Date</span><input type="date" name="date" value="${S.date}" min="${$('[data-date]').min}"></label></div>
      <button class="btn" type="submit">Recevoir mon devis</button><p class="hint">Sans engagement ni paiement en ligne. Nous vérifions d’abord votre date.</p></form>`;
  $$('[data-mini]', body).forEach(mini);
}
function openCart() { if (!S.live) { S.live = true; render(); } renderCart(); cartDone = false; if (!cart.open) cart.showModal(); body.scrollTop = 0; }
cart.addEventListener('click', e => {
  if (e.target === cart) return cart.close();
  const a = e.target.closest('[data-act]')?.dataset.act; if (!a) return; const y = body.scrollTop;
  if (a === 'up') { S.f++; toast('Formule mise à jour'); } else if (a === 'v360') S.extra = { m: 'v360', f: 0 }; else if (a === 'box') S.extra = { m: 'box', f: 1 };
  else if (a === 'rmx') S.extra = null; else if (a === 'rmp') S.print = false; else if (a === 'promo') S.promo = !S.promo;
  else if (a === 'edit') { cart.close(); return goQuote(); } else if (a === 'pdf') return pdf();
  render(); body.scrollTop = y; (a === 'v360' || a === 'box') && (body.scrollTop = 0, toast(M[S.extra.m].name + ' ajouté'));
  if (!cart.contains(document.activeElement)) $('[data-close]').focus();
});
cart.addEventListener('input', e => { if (e.target.name in who) { who[e.target.name] = e.target.value; if (e.target.getAttribute('aria-invalid')) check(e.target); } });
cart.addEventListener('change', e => {
  const o = e.target.dataset.opt; if (o) S.opts = e.target.checked ? [...S.opts, o] : S.opts.filter(x => x !== o);
  if (e.target.name === 'date') { S.date = e.target.value; const y = body.scrollTop; render(); body.scrollTop = y; $('#lead [name=date]')?.focus(); }
});
const check = i => {
  const bad = !i.value.trim() ? (i.name === 'nom' ? 'Indiquez votre nom.' : 'Indiquez votre e-mail pour recevoir le devis.') : i.type === 'email' && !/^\S+@\S+\.\S{2,}$/.test(i.value) ? 'Cet e-mail semble incomplet, vérifiez-le.' : '';
  i.nextElementSibling?.remove(); if (bad) { i.setAttribute('aria-invalid', 'true'); i.insertAdjacentHTML('afterend', `<em class="err" style="font-style:normal">${bad}</em>`); } else i.removeAttribute('aria-invalid'); return !bad;
};
cart.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target, bad = [f.nom, f.mail].filter(i => !check(i)); if (bad.length) return bad[0].focus();
  cartDone = true;
  body.innerHTML = `<div class="done"><canvas width="380" height="570" data-mini></canvas><h3>${esc(who.nom.split(' ')[0])}, votre devis est prêt</h3>
    <p>${M[S.m].name}, ${cur().n}${S.extra ? '<br>' + M[S.extra.m].name + ', ' + M[S.extra.m].f[S.extra.f].n : ''}<br>${dateFr(S.date)}, ${esc(S.city || 'Strasbourg')}</p><p class="tk-total"><span>Total estimé</span><strong>${eur(sums().tot)}</strong></p>
    <button type="button" class="btn" data-act="pdf">Télécharger le devis en PDF</button><a class="btn-g dark" target="_blank" rel="noopener" href="https://wa.me/33669751584?text=${encodeURIComponent(waText())}"><svg><use href="#i-wa"/></svg>Demander la date sur WhatsApp</a>
    <p class="hint">Maquette de démonstration : sur le site final, ce devis part aussi par e-mail et arrive dans votre tableau de bord.</p></div>`;
  $$('[data-mini]', body).forEach(mini); body.scrollTop = 0;
});
function pdf() {
  $('#sheet').innerHTML = `<header><img src="../images/logo.webp" alt="Photobooth Strasbourg"><p>3 rue Pertois, 67100 Strasbourg<br>06 69 75 15 84<br>contact@photobooth-strasbourg.com</p></header><h1>Devis estimatif</h1><p>Établi le ${new Date().toLocaleDateString('fr-FR')} pour ${esc(who.nom)}, ${esc(who.mail)}${who.tel ? ', ' + esc(who.tel) : ''}</p>
    <div class="g"><div><p><b>${EV[S.event].n}</b><br>${dateFr(S.date)}, ${esc(S.city || 'Strasbourg')}</p><table><tr><td>${M[S.m].name}<br>${cur().n}, ${cur().d.toLowerCase()}</td><td>${eur(cur().p)}</td></tr>${S.extra ? `<tr><td>${M[S.extra.m].name}<br>${M[S.extra.m].f[S.extra.f].n}</td><td>${eur(M[S.extra.m].f[S.extra.f].p)}</td></tr>` : ''}<tr><td>Livraison</td><td>${inTown() ? 'Offerte' : 'À confirmer'}</td></tr>${S.opts.map(o => `<tr><td>${OPTS[o]}</td><td>À chiffrer</td></tr>`).join('')}${S.promo ? `<tr><td>Code ${PROMO.code}, 1re réservation</td><td>−${eur(sums().off)}</td></tr>` : ''}<tr class="t"><td>Total estimé</td><td>${eur(sums().tot)}</td></tr></table></div><div><img src="${cv.toDataURL('image/jpeg', .85)}" alt=""></div></div><footer>Estimation sans engagement. La réservation est confirmée après vérification de la disponibilité de la date.</footer>`;
  Promise.all($$('#sheet img').map(i => i.decode().catch(() => {}))).then(() => print());
}

/* ---------- start ---------- */
try { const o = JSON.parse(localStorage.pbs || '{}'); if (M[o.m]?.f[o.f] && EV[o.event]) { Object.assign(S, o, { print: false }); [P.title, P.sub] = EV[S.event].p; P.tpl = EV[S.event].tpl; if (S.date < $('[data-date]').min) S.date = ''; $('#city').value = S.city; } } catch {}
render(); syncPrint();
new IntersectionObserver(async (x, o) => {
  if (!x[0].isIntersecting) return; o.disconnect();
  await Promise.all(['400 40px Italiana', '800 40px Mona', '560 40px Mona'].map(f => document.fonts.load(f))).catch(() => {});
  await sample('amis');
  new IntersectionObserver((y, q) => { if (y[0].isIntersecting) { q.disconnect(); feed(); } }, { threshold: .25 }).observe($('#paper'));
}, { rootMargin: '900px' }).observe($('#tirage'));

/* ---------- design notes for the presentation: open the page with ?notes=1 ---------- */
if (new URLSearchParams(location.search).has('notes')) {
  $$('.ver a').forEach(a => a.search = '?notes=1');
  const N = [
    ['#accueil', 'One line to a price', 'The headline says what you do and where, which is what people type into Google. Under it, three fields lead straight to a price, in the same shape as a hotel or flight search, so nobody has to learn it. Instant Event asks for a long form first.'],
    ['#arc', 'Your parties are the decoration', 'The page is white so your own photos bring all the colour. Visitors can drag the wheel, or press the button for 3, 2, 1, flash. It shows the machines, the guests and the real prints in one look.'],
    ['.refs', 'Proof right after the promise', 'Racing, Eurométropole, EDQM and Merck. On the current site these names sit near the bottom, where few people see them.'],
    ['#bornes', 'One machine opens, the others keep their price in view', 'Visitors read one machine at a time without losing the other two. You cannot win on lowest price against a 180 € booth, but you have a 65-inch mirror and a 360 video booth, so these get the space.'],
    ['#tirage', 'Visitors make something, so they stay', 'All four designs update with the visitor’s own names, and the whole stage takes their colour. Companies can add their logo. The design is attached to the quote, which saves you emails later.'],
    ['#devis', 'Every price on one screen', 'All twelve prices are visible, with no "contact us". The guest count marks the best package, using the method from your own November article. The total stays at the bottom of the section with the button beside it. All prices come from one table in the code, as your brief asks.'],
    ['.tot', 'The quote opens in a side panel that sells more', 'It suggests the next print package and a second machine at real prices (+100 €, +579 €). Then name and email, the only two required fields. The PDF and WhatsApp buttons work.'],
    ['#evenements', 'Each visitor finds their own event', 'One tap on a photo opens the prices with the right machine already chosen. In the full site each tile links to its own local SEO page.'],
    ['#deroule', 'It removes the fear of extra work', 'The main worry is "who sets it up?". Four short steps show that you handle it.'],
    ['#avis', 'One review at a time, large', 'People read one big quote more than six small ones. All six are real reviews from your site, one tap away.'],
    ['#alsace', 'Real photos and real places', 'Barr, McDonald’s, Canal+: this shows Google and visitors that you work here.'],
    ['#faq', 'The last doubts, answered', 'Price, prints, space, delivery and staff, taken from your own pages.'],
    ['.end', 'One last clear action', 'Same action as the first screen, plus WhatsApp. On mobile, the total and "Mon devis" stay at the bottom of the screen.']
  ];
  const b = document.createElement('aside'); b.className = 'notes'; b.setAttribute('aria-label', 'Design notes'); document.body.append(b);
  const show = (i, go) => {
    const [q, t, d] = N[i];
    b.innerHTML = `<button class="ico n-x" type="button" aria-label="Close notes"><svg><use href="#i-x"/></svg></button><h4>${t}</h4><p>${d}</p><div class="n-a"><button type="button" ${i ? '' : 'disabled style="opacity:.35"'}>Back</button><button type="button" ${i < N.length - 1 ? '' : 'disabled style="opacity:.35"'}>Next</button><small style="margin:auto 0 auto auto">${i + 1} of ${N.length}</small></div>`;
    $('.n-x', b).onclick = () => b.remove(); const [p, n] = $$('.n-a button', b); p.onclick = () => show(i - 1, 1); n.onclick = () => show(i + 1, 1);
    if (go) $(q).scrollIntoView({ block: q === '.tot' ? 'center' : 'start' });
  };
  show(0);
}
