/* Russell's Medical — Home page concept V2 */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const gbp = n => '£' + n.toFixed(2);
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ART = window.RM_ART || {};

/* toast */
let tt;
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2800); };

/* header + mobile bar */
const hdr = $('#hdr'), mbar = $('#mbar'); let lastY = 0;
function onScroll() {
  const y = scrollY, menu = !$('#mnav').hidden;
  hdr.classList.toggle('is-hid', !menu && y > 500 && y > lastY + 4);
  if (y < lastY - 4) hdr.classList.remove('is-hid');
  lastY = y;
  const heroB = $('.hero').getBoundingClientRect().bottom, fin = $('.final').getBoundingClientRect().top;
  mbar.classList.toggle('is-on', heroB < 0 && fin > innerHeight * .7);
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const burger = $('#burger'), mnav = $('#mnav');
const setMenu = o => { mnav.hidden = !o; burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); document.body.style.overflow = o ? 'hidden' : ''; };
burger.addEventListener('click', () => setMenu(mnav.hidden));
$$('#mnav a').forEach(a => a.addEventListener('click', () => setMenu(false)));

/* reveal + counters */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target; el.classList.add('is-in');
  $$('[data-count]', el).forEach(count); if (el.dataset.count != null) count(el);
  $$('.ring', el).forEach(r => r.classList.add('go'));
  io.unobserve(el);
}), { threshold: .12, rootMargin: '0px 0px -30px 0px' });
$$('.up').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + 'ms'; io.observe(el); });
function count(el) {
  if (el.dataset.done) return; el.dataset.done = 1;
  const to = +el.dataset.count; if (RM || !to) { el.textContent = to; return; }
  const s = performance.now(), d = 1500;
  const f = n => { const p = Math.min(1, (n - s) / d); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f);
}

/* ---------- QUIZ ---------- */
function quiz(root) {
  const s = { svc: null, step: 0, a: null };
  const ic = k => `<span class="chooser__ic chooser__ic--${k}" aria-hidden="true"></span>`;
  function render() {
    let h = `<div class="q-in"><div class="q__top"><span>Eligibility check · ${s.step < 2 ? 'step ' + (s.step + 1) + ' of 2' : 'your result'}</span><span class="q__dots">${[0, 1, 2].map(i => `<i class="${i <= s.step ? 'on' : ''}"></i>`).join('')}</span></div>`;
    if (s.step === 0) h += `<h3 class="q__h">What can we help you with today?</h3><p class="q__s">Under a minute. No sign-up needed.</p>
      <div class="q__opts"><button class="q__o" data-q="svc" data-v="cannabis">${ic('c')}<span>Medicinal cannabis<small>Pain, anxiety, sleep &amp; more</small></span><i>→</i></button>
      <button class="q__o" data-q="svc" data-v="weight">${ic('w')}<span>Medical weight loss<small>Clinician-led, ongoing support</small></span><i>→</i></button></div>
      <p class="q__foot">🔒 Private &amp; secure · answers aren't stored</p>`;
    else if (s.step === 1 && s.svc === 'cannabis') h += `<h3 class="q__h">Have you tried at least two treatments for your condition?</h3><p class="q__s">For example, prescribed painkillers, physio or talking therapy.</p>
      <div class="q__chips"><button class="q__chip" data-q="a" data-v="ok">Yes, two or more</button><button class="q__chip" data-q="a" data-v="amber">Only one</button><button class="q__chip" data-q="a" data-v="no">Not yet</button></div>`;
    else if (s.step === 1) h += `<h3 class="q__h">Roughly, what's your BMI?</h3><p class="q__s">Not sure? Our calculator takes ten seconds.</p>
      <div class="q__chips"><button class="q__chip" data-q="a" data-v="ok">30 or over</button><button class="q__chip" data-q="a" data-v="amber">27 – 29.9</button><button class="q__chip" data-q="a" data-v="no">Under 27</button><button class="q__chip" data-q="calc">Work it out →</button></div>`;
    else {
      const C = s.svc === 'cannabis';
      const R = {
        ok: ['✓ Good news: you may be eligible', '', 'Next: a 5-minute assessment', C ? 'A specialist can review whether medicinal cannabis is right for you.' : 'A clinician can review whether weight-loss treatment is right for you.', 'Start my free assessment'],
        amber: ['You may still be eligible', 'q__badge--a', 'Next: a 5-minute assessment', C ? 'Specialists usually look for two tried treatments, but every case is reviewed individually.' : 'At this BMI, treatment may suit you if you have a weight-related condition.', 'Continue to full assessment'],
        no: [C ? 'Your GP is a great first step' : 'This may not be right just yet', 'q__badge--a', 'Thanks for checking', C ? 'UK specialists need to see licensed treatments tried first. We can send a short guide on what to ask your GP.' : 'Our health shop has everyday essentials that may still help.', C ? 'Email me the guide' : 'Visit the health shop'],
      }[s.a];
      h += `<div class="q__res"><span class="q__badge ${R[1]}">${R[0]}</span><h3 class="q__h">${R[2]}</h3><p class="q__s" style="margin:0">${R[3]}</p>
        ${s.a !== 'no' ? `<ul class="q__list"><li>✓ Free, no obligation</li><li>✓ Reviewed by a UK ${C ? 'specialist' : 'clinician'}</li><li>✓ Pay only if prescribed</li></ul>` : '<div style="height:18px"></div>'}
        <button class="btn ${s.a === 'no' ? 'btn--dk' : 'btn--mint'} btn--w" data-q="go" data-v="${s.a}">${R[4]} →</button><p class="q__fine">${s.a !== 'no' ? 'About 5 minutes · secure · UK team' : 'Friendly, no spam'}</p></div>`;
    }
    if (s.step > 0) h += `<button class="q__back" data-q="back">← Back</button>`;
    root.innerHTML = h + '</div>';
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-q]'); if (!b) return;
    const q = b.dataset.q, v = b.dataset.v;
    if (q === 'svc') { s.svc = v; s.step = 1; }
    else if (q === 'a') { s.a = v; s.step = 2; }
    else if (q === 'back') s.step--;
    else if (q === 'calc') { closeQuiz(); $('#bmi').scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); return; }
    else if (q === 'go') { if (v === 'no' && s.svc === 'weight') { closeQuiz(); $('#shop').scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); return; } toast(v === 'no' ? "Guide requested, we'll email it shortly (demo)" : `Opens the full ${s.svc === 'cannabis' ? 'medicinal cannabis' : 'weight-loss'} assessment (demo)`); return; }
    render();
  });
  render();
  return { set(v) { s.svc = v || null; s.step = v ? 1 : 0; s.a = null; render(); } };
}
quiz($('#heroQuiz'));
const mq = quiz($('#modalQuiz')), qm = $('#qm');
function openQuiz(v) { mq.set(v); qm.hidden = false; document.body.style.overflow = 'hidden'; setTimeout(() => $('.x', qm).focus(), 50); }
function closeQuiz() { if (qm.hidden) return; qm.hidden = true; document.body.style.overflow = ''; }
qm.addEventListener('click', e => { if (e.target === qm) closeQuiz(); });

/* ---------- PATHS ---------- */
const PATHS = {
  c: () => `<div class="path__c"><h3>When licensed treatments haven't helped.</h3><p>Our partner clinic's specialist doctors assess whether a cannabis-based medicine could be right for you. If it's prescribed, our pharmacy checks, dispenses and delivers it.</p>
    <ul class="inc"><li><b>Eligibility check</b><span>Short online questionnaire</span></li><li><b>Specialist consultation</b><span>Secure video call</span></li><li><b>Pharmacy dispensing</b><span>Two separate checks</span></li><li><b>Ongoing follow-ups</b><span>Easy repeat process</span></li></ul>
    <div class="path__cta"><button class="btn btn--dk" data-quiz="cannabis">Check my eligibility →</button><small>~5 min · free</small></div></div>
    <div class="path__v path__v--c" aria-hidden="true"><svg class="leafs" viewBox="0 0 400 400"><g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M200 380 C200 300 200 220 200 120"/><path d="M200 230 C170 200 120 190 70 200 C110 170 160 170 200 200"/><path d="M200 230 C230 200 280 190 330 200 C290 170 240 170 200 200"/><path d="M200 180 C180 140 150 100 110 70 C160 80 190 120 200 160"/><path d="M200 180 C220 140 250 100 290 70 C240 80 210 120 200 160"/><path d="M200 150 C195 110 198 70 200 30 C205 70 205 110 200 150"/></g></svg>
    <div class="cond"><span>Chronic pain</span><span>Fibromyalgia</span><span>Anxiety</span><span>MS spasticity</span><span>Insomnia</span><span>Migraine</span></div></div>`,
  w: () => `<div class="path__c"><h3>A medical programme, not a quick fix.</h3><p>Clinicians build your plan around your health, then stay with you through regular check-ins, progress tracking and adjustments when you need them.</p>
    <ul class="inc"><li><b>Online assessment</b><span>BMI, BP and history</span></li><li><b>Personal plan</b><span>If treatment is suitable</span></li><li><b>Progress dashboard</b><span>Smart-scale sync</span></li><li><b>Monthly check-ins</b><span>Video or message</span></li></ul>
    <div class="path__cta"><button class="btn btn--dk" data-quiz="weight">Check my eligibility →</button><small>~5 min · free</small></div></div>
    <div class="path__v path__v--w" aria-hidden="true"><div class="wchart"><small>12-week progress (example)</small><b>−6.4 kg</b><div class="wbars">${[92, 86, 80, 74, 70, 64, 60, 55, 52, 48].map((h, i) => `<i style="height:${h}%;animation-delay:${i * 60}ms"></i>`).join('')}</div></div></div>`,
};
let path = 'c';
function setPath(k) {
  path = k; $('#pathPanel').innerHTML = PATHS[k]();
  $$('.ptabs button').forEach(b => { const on = b.dataset.path === k; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on); });
  moveInk();
}
function moveInk() { const b = $(`.ptabs button[data-path="${path}"]`), ink = $('.ptabs__ink'); if (!b) return; ink.style.width = b.offsetWidth + 'px'; ink.style.transform = `translateX(${b.offsetLeft - 6}px)`; }
$$('.ptabs button').forEach(b => b.addEventListener('click', () => setPath(b.dataset.path)));
addEventListener('resize', moveInk);
setPath('c');

/* ---------- HOW: phone screens ---------- */
const SCREENS = [
  `<div class="hs"><p class="hs__t">Your assessment</p><div class="hs__q"><b>Have you tried other treatments?</b><span class="hs__o on">Yes, two or more</span><span class="hs__o">Not yet</span><div class="hs__bar"><i></i></div></div><div class="hs__c"><i>✓</i>ID verified</div><div class="hs__c"><i>✓</i>Mobile verified</div></div>`,
  `<div class="hs"><p class="hs__t"><span class="hs__live">Live</span> Video consultation</p><div class="hs__vid">AM<small>Specialist</small><span class="hs__self"></span></div><div class="hs__c"><i>✓</i>Notes saved to your record</div></div>`,
  `<div class="hs"><p class="hs__t">Pharmacy checks</p><div class="hs__c"><i>✓</i>Prescription validated</div><div class="hs__c"><i>✓</i>Clinical check · pharmacist</div><div class="hs__c"><i>✓</i>Accuracy check · second person</div><div class="hs__c off"><i>•</i>Packed &amp; sealed</div></div>`,
  `<div class="hs"><p class="hs__t">Out for delivery</p><div class="hs__box"></div><div class="hs__c" style="flex-direction:column;align-items:flex-start"><b>Arriving today</b><span style="color:var(--muted);font-weight:500">Plain packaging · Tracked 24</span><div class="hs__trk" style="width:100%"><i></i><i></i><i></i><i></i></div></div></div>`,
];
let curStep = -1;
function setStep(i) { if (i === curStep) return; curStep = i; $$('.step').forEach(s => s.classList.toggle('is-on', +s.dataset.s === i)); $('#howScreen').innerHTML = SCREENS[i]; }
$$('.step').forEach(s => s.addEventListener('click', () => setStep(+s.dataset.s)));
const sio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setStep(+e.target.dataset.s); }), { rootMargin: '-45% 0px -45% 0px' });
$$('.step').forEach(s => sio.observe(s));
setStep(0);

/* ---------- WHY: decrypt effect ---------- */
const enc = $('.enc');
if (enc && !RM) {
  const CH = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';
  const run = () => $$('[data-scr]', enc).forEach((el, k) => {
    const mask = el.dataset.mask || (el.dataset.mask = el.textContent), t = el.dataset.scr; let f = 0;
    const iv = setInterval(() => { f++; const n = f >> 1; el.textContent = t.split('').map((c, i) => i < n ? c : c === ' ' ? ' ' : CH[Math.random() * CH.length | 0]).join(''); if (n >= t.length) { clearInterval(iv); setTimeout(() => { el.textContent = mask; }, 1600); } }, 30 + k * 8);
  });
  new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) run(); }), { threshold: .6 }).observe(enc);
  enc.addEventListener('mouseenter', run);
}

/* ---------- BMI ---------- */
const hR = $('#hR'), wR = $('#wR'); let unit = 'm';
const fill = r => r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%');
function bmi() {
  const h = +hR.value, w = +wR.value, b = w / Math.pow(h / 100, 2); fill(hR); fill(wR);
  if (unit === 'm') { $('#hV').textContent = h + ' cm'; $('#wV').textContent = w + ' kg'; }
  else { const inch = h / 2.54, ft = inch / 12 | 0, lb = w * 2.20462, st = lb / 14 | 0; $('#hV').textContent = `${ft}′ ${Math.round(inch - ft * 12)}″`; $('#wV').textContent = `${st} st ${Math.round(lb - st * 14)} lb`; }
  $('#bmiV').textContent = b.toFixed(1);
  $('#pin').style.left = Math.max(1, Math.min(99, b / 50 * 100)) + '%';
  const v = $('#verdict'), c = $('#bmiCta');
  if (b >= 30) { v.className = 'verdict'; v.textContent = '✓ You may be eligible for our programme'; c.dataset.quiz = 'weight'; c.textContent = 'Start my free assessment →'; }
  else if (b >= 27) { v.className = 'verdict amber'; v.textContent = 'You may be eligible with a weight-related condition'; c.dataset.quiz = 'weight'; c.textContent = 'Check with a clinician →'; }
  else { v.className = 'verdict no'; v.textContent = 'The programme is unlikely to suit you at this BMI'; c.dataset.quiz = ''; c.textContent = 'Ask our pharmacy team →'; }
}
[hR, wR].forEach(r => r.addEventListener('input', bmi));
$$('[data-unit]').forEach(b => b.addEventListener('click', () => { unit = b.dataset.unit; $$('[data-unit]').forEach(x => x.classList.toggle('is-on', x === b)); bmi(); }));
bmi();

/* ---------- SHOP ---------- */
const P = {
  scale: { n: 'Smart body-composition scale', d: 'Syncs to your dashboard', p: 39, bg: '#E3F5EE', art: 'scale', tag: 'Best seller' },
  bpm: { n: 'Blood pressure monitor', d: 'Validated upper-arm cuff', p: 32, bg: '#EBEEFF', art: 'bpm', tag: 'Clinician pick' },
  case: { n: 'Insulated pen travel case', d: 'Cool for 36 hours', p: 14, bg: '#EEF1EF', art: 'case' },
  protein: { n: 'High-protein shake', d: '14 servings · vanilla', p: 24, bg: '#FFF4EC', art: 'tub', tag: 'New' },
  multi: { n: 'Daily multivitamin', d: '90 tablets', p: 12, bg: '#FFF1E6', art: 'bottle' },
  fibre: { n: 'Gentle fibre supplement', d: '30-day supply', p: 11, bg: '#F1EEFF', art: 'sachet' },
  tape: { n: 'Body tape measure', d: 'Waist & hip tracking', p: 4, bg: '#FFF7E0', art: 'tape' },
  sharps: { n: 'Sharps bin · 1 litre', d: 'Safe needle disposal', p: 6, bg: '#FFF6D6', art: 'sharps' },
  kit: { n: 'The starter kit', d: 'Scale + BP monitor + tape measure', p: 63.75, was: 75, bg: '#1C4A40', art: 'kit' },
};
const UP = { scale: ['tape', 'bpm'], bpm: ['scale', 'tape'], case: ['sharps', 'protein'], protein: ['multi', 'fibre'], multi: ['fibre'], fibre: ['multi'], tape: ['scale'], sharps: ['case'], kit: ['protein', 'multi', 'case'] };
const card = id => { const p = P[id]; return `<article class="pc ${id === 'kit' ? 'pc--kit' : ''}"><div class="pc__img" style="background:${id === 'kit' ? 'transparent' : p.bg}">${p.tag ? `<span class="pc__tag">${p.tag}</span>` : ''}${id === 'kit' ? '<span class="pc__tag" style="background:var(--sun)">Bundle · save 15%</span>' : ''}${ART[p.art] || ''}</div><div class="pc__b"><div><b>${p.n}</b><small>${p.d}</small><div class="pc__p">${gbp(p.p)}${p.was ? ` <s style="opacity:.6;font-weight:500">${gbp(p.was)}</s><span class="save">−£11.25</span>` : ''}</div></div><button class="pc__add" data-add="${id}" aria-label="Add ${p.n} to basket">+</button></div></article>`; };
$('#rail').innerHTML = ['scale', 'kit', 'bpm', 'case', 'protein', 'multi', 'fibre'].map(card).join('');
$$('[data-rail]').forEach(b => b.addEventListener('click', () => $('#rail').scrollBy({ left: +b.dataset.rail * 320, behavior: RM ? 'auto' : 'smooth' })));

/* ---------- CART ---------- */
const FREE = 40, DEL = 3.95; let cart = [];
const cnt = () => cart.reduce((a, c) => a + c.q, 0);
const cartEl = $('#cart'), scrim = $('#scrim');
function openCart() { renderCart(); scrim.hidden = false; requestAnimationFrame(() => scrim.classList.add('is-on')); cartEl.classList.add('is-on'); cartEl.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; setTimeout(() => $('.x', cartEl).focus(), 60); }
function closeCart() { if (!cartEl.classList.contains('is-on')) return; scrim.classList.remove('is-on'); cartEl.classList.remove('is-on'); cartEl.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; setTimeout(() => { scrim.hidden = true; }, 350); }
function add(id, open = true) {
  if (id === 'kit') cart = cart.filter(c => !['scale', 'bpm', 'tape'].includes(c.id));
  const l = cart.find(c => c.id === id); l ? l.q++ : cart.push({ id, q: 1 });
  const b = $('#bagN'); b.textContent = cnt(); b.classList.add('pop'); setTimeout(() => b.classList.remove('pop'), 300);
  renderCart(); open ? openCart() : toast('Added to basket');
}
function renderCart() {
  const items = cart.map(c => ({ id: c.id, ...P[c.id], q: c.q })), sub = items.reduce((a, i) => a + i.p * i.q, 0), n = cnt();
  $('#bagN').textContent = n; $('#cartT').textContent = n ? `${n} item${n > 1 ? 's' : ''}` : 'Empty';
  const left = Math.max(0, FREE - sub);
  $('#cartM').innerHTML = (n ? (left ? `You're <b>${gbp(left)}</b> away from <b>free tracked delivery</b>` : '🎉 <b>Free tracked delivery</b> unlocked') : 'Free tracked delivery over <b>£40</b>') + `<div class="meter"><i style="width:${Math.min(100, sub / FREE * 100)}%"></i></div>`;
  $('#cartB').innerHTML = items.length ? items.map(i => `<div class="ci"><div class="ci__img" style="background:${i.bg}">${ART[i.art] || ''}</div><div><b>${i.n}</b><span class="qty"><button data-qty="${i.id}" data-d="-1" aria-label="Decrease">−</button><span>${i.q}</span><button data-qty="${i.id}" data-d="1" aria-label="Increase">+</button></span></div><div class="ci__r">${gbp(i.p * i.q)}<button data-qty="${i.id}" data-d="-99">Remove</button></div></div>`).join('') : `<div class="empty"><p>Your basket is empty.</p><button class="btn btn--dk btn--sm" style="margin-top:12px" data-go="#shop">Browse the shop</button></div>`;
  const ids = new Set(cart.map(c => c.id)), kitPart = ['scale', 'bpm', 'tape'];
  $('#cartK').innerHTML = !ids.has('kit') && kitPart.some(x => ids.has(x)) ? `<div class="ci__img">${ART.kit || ''}</div><div><b>Upgrade to the starter kit</b><small>Scale + BP monitor + tape · save 15%</small></div><button data-up="kit">Upgrade</button>` : '';
  let ups = [...new Set(cart.flatMap(c => UP[c.id] || []))].filter(i => !ids.has(i) && !(ids.has('kit') && kitPart.includes(i)));
  ['scale', 'protein', 'multi', 'case', 'bpm'].forEach(i => { if (ups.length < 4 && !ids.has(i) && !ups.includes(i) && !(ids.has('kit') && kitPart.includes(i))) ups.push(i); });
  $('#cartU').innerHTML = `<h4>${items.length ? 'Complete your routine' : 'Patient favourites'}</h4><div class="ups">${ups.map(i => { const p = P[i]; return `<div class="upc"><div class="ci__img" style="background:${p.bg}">${ART[p.art] || ''}</div><div><b>${p.n}</b><small>${gbp(p.p)}</small><button data-up="${i}">+ Add</button></div></div>`; }).join('')}</div>`;
  const del = !items.length || sub >= FREE ? 0 : DEL, save = items.reduce((a, i) => a + (i.was ? (i.was - i.p) * i.q : 0), 0);
  $('#cartF').innerHTML = items.length ? `<div class="row"><span>Subtotal</span><span>${gbp(sub)}</span></div>${save ? `<div class="row" style="color:var(--em)"><span>Bundle savings</span><span>−${gbp(save)}</span></div>` : ''}<div class="row"><span>Tracked delivery</span><span>${del ? gbp(del) : 'Free'}</span></div><div class="row row--t"><span>Total</span><span>${gbp(sub + del)}</span></div>
    <button class="btn btn--dk btn--w" data-checkout>Secure checkout →</button><div class="xpay"><button data-checkout>Apple Pay</button><button data-checkout>G Pay</button></div><p class="secure">🔒 Secure · discreet packaging · 30-day returns</p>` : '';
}
renderCart();

/* ---------- FAQ filter ---------- */
$$('[data-fc]').forEach(b => b.addEventListener('click', () => { $$('[data-fc]').forEach(x => x.classList.toggle('is-on', x === b)); $$('#acc details').forEach(d => { d.hidden = !(b.dataset.fc === 'all' || d.dataset.c === b.dataset.fc); }); }));

/* ---------- clicks ---------- */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (a && a.getAttribute('href').length > 1) { const el = $(a.getAttribute('href')); if (el) { e.preventDefault(); setMenu(false); el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); } return; }
  const t = e.target.closest('[data-quiz],[data-add],[data-up],[data-qty],[data-act],[data-toast],[data-checkout],[data-go]'); if (!t) return;
  if (t.hasAttribute('data-quiz')) { if (t.id === 'bmiCta' && !t.dataset.quiz) return toast('Opens secure chat with the pharmacy team (demo)'); setMenu(false); return openQuiz(t.dataset.quiz); }
  if (t.dataset.add) add(t.dataset.add);
  else if (t.dataset.up) add(t.dataset.up, false);
  else if (t.dataset.qty) { const l = cart.find(c => c.id === t.dataset.qty); if (l) { l.q += +t.dataset.d; if (l.q <= 0) cart = cart.filter(c => c !== l); } renderCart(); }
  else if (t.dataset.act === 'cart-open') openCart();
  else if (t.dataset.act === 'cart-close') closeCart();
  else if (t.dataset.act === 'quiz-close') closeQuiz();
  else if (t.hasAttribute('data-checkout')) toast('Secure checkout opens via the payment gateway (demo)');
  else if (t.dataset.go) { closeCart(); setTimeout(() => $(t.dataset.go).scrollIntoView({ behavior: 'smooth' }), 300); }
  else if (t.dataset.toast) { e.preventDefault(); toast(t.dataset.toast); }
});
scrim.addEventListener('click', closeCart);
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); closeQuiz(); setMenu(false); } });
})();
