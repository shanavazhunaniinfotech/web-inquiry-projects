/* Russell's Medical — proposal + live prototype (demo data only) */
(() => {
'use strict';

/* ============================================================
   EDIT PRICING HERE — all figures in GBP, excl. VAT
============================================================ */
const COST = [
  { group: 'Core platform', note: 'always included', items: [
    { n: 'Discovery, compliance mapping & architecture', d: 'Workshops with your superintendent, signed-off spec, data model', lo: 3000, hi: 4500 },
    { n: 'UX/UI design', d: 'Patient site, account, pharmacy, clinician & admin screens', lo: 4500, hi: 6500 },
    { n: 'Patient website, accounts & dashboard', d: 'Registration, orders, prescriptions, documents, messages', lo: 6000, hi: 8500 },
    { n: 'Patient CRM, ID & SMS/email verification', d: 'AgeChecked / LexisNexis, blacklist, central patient record', lo: 3500, hi: 5000 },
    { n: 'Clinical assessment engine', d: 'Conditional questions, traffic light, blockers, limits, GP & medication lookup, BMI', lo: 5500, hi: 8000 },
    { n: 'Prescription workflow', d: 'Two-level review, e-prescription register, digital signature, validation', lo: 5500, hi: 8000 },
    { n: 'Controlled drug register & stock', d: 'Running balances, auto-deduction, bulk stock, import/export', lo: 4500, hi: 6500 },
    { n: 'Orders, payments, dispensing & courier', d: 'Basket, gateway, refunds, labels & printing, courier booking', lo: 5000, hi: 7000 },
    { n: 'Admin, roles, audit log & messaging centre', d: 'Role-based permissions, notifications, follow-ups', lo: 4000, hi: 6000 },
    { n: 'QA, security testing & launch', d: 'Automated tests, pen test, UAT with your team', lo: 3000, hi: 4500 },
  ]},
  { group: 'Service modules', note: 'recommended', items: [
    { n: 'Weight-management clinical module', d: 'Extended profiles, BMI/BP, tracking, treatment records, flags, medical cards, files', lo: 6000, hi: 9000, opt: true, on: true },
    { n: 'Video consultation integration', d: 'Wisebee (or similar), white-labelled, linked to patient record', lo: 2000, hi: 3500, opt: true, on: true },
  ]},
  { group: 'Optional growth modules', note: 'switch on / off', items: [
    { n: 'Subscriptions & recurring payments', d: 'Scheduling, pause, cancel, renewal, linked to clinical review', lo: 3000, hi: 4500, opt: true, on: true },
    { n: 'Reporting & business intelligence', d: 'Sales, VAT, profit, refunds, stock, prescription activity', lo: 3000, hi: 4500, opt: true, on: true },
    { n: 'Refer-a-friend programme', d: 'Links, tracking, conversion, rewards, fraud detection', lo: 2500, hi: 3500, opt: true, on: true },
    { n: 'Loyalty & store credit', d: 'Earn, redeem, admin adjustments, lifetime totals', lo: 2000, hi: 3000, opt: true, on: true },
    { n: 'PMR integration (Titan / RxWeb)', d: 'Only if you keep a PMR, subject to the vendor providing API access', lo: 3000, hi: 6000, opt: true, on: false },
  ]},
];

const GANTT = [
  { n: 'Discovery & compliance mapping', s: 0, l: 3, c: 'd', gate: 3 },
  { n: 'UX/UI design', s: 2, l: 4, c: 'b', gate: 6 },
  { n: 'Core platform', d: 'accounts, CRM, ID, roles, admin', s: 5, l: 8 },
  { n: 'Clinical engine & prescriptions', s: 8, l: 7 },
  { n: 'Pharmacy ops', d: 'CD register, stock, dispensing, courier', s: 11, l: 7 },
  { n: 'Testing & UAT: cannabis', s: 17, l: 3, c: 'c', gate: 19, ms: { w: 20, t: 'Cannabis live' } },
  { n: 'Weight management + video', s: 18, l: 6 },
  { n: 'Subscriptions, referrals, loyalty, BI', s: 20, l: 5, c: 'b' },
  { n: 'Final UAT & launch', s: 24, l: 3, c: 'c', gate: 26, ms: { w: 27, t: 'Full platform' } },
];
const WEEKS = 28;

/* ============================================================ helpers */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const gbp = n => '£' + Math.round(n).toLocaleString('en-GB');
const gbp2 = n => '£' + n.toFixed(2);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let toastT;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('is-on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-on'), 2800);
}
function modal(html) { $('#modalBody').innerHTML = html; $('#modal').hidden = false; $('.modal__x').focus(); }
function closeModal() { $('#modal').hidden = true; }
const today = () => new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });

/* ============================================================ PROPOSAL */
function renderGantt() {
  const el = $('#gantt'); if (!el) return;
  const pct = w => (w / WEEKS * 100) + '%';
  let h = '';
  GANTT.forEach((r, i) => {
    h += `<div class="g-row"><div class="g-row__lbl">${r.n}${r.d ? `<small>${r.d}</small>` : ''}</div><div class="g-track">
      <i class="g-bar ${r.c ? 'g-bar--' + r.c : ''}" style="left:${pct(r.s)};width:${pct(r.l)};animation-delay:${i * 70}ms"></i>
      ${r.gate != null ? `<span class="g-gate" style="left:${pct(r.gate)}" title="Superintendent sign-off">◆</span>` : ''}
      ${r.ms ? `<span class="g-ms" style="left:${pct(r.ms.w)}">${r.ms.t}</span>` : ''}
    </div></div>`;
  });
  let ax = '';
  for (let w = 0; w <= WEEKS; w += 4) ax += `<span style="left:${pct(w)}">wk ${w}</span>`;
  h += `<div class="g-axis"><span></span><div class="g-axis__t">${ax}</div></div>`;
  el.innerHTML = h;
}

function renderCost() {
  const el = $('#costTables'); if (!el) return;
  el.innerHTML = COST.map((g, gi) => `<div class="cost__group"><h3><span>${g.group}</span><span>${g.note}</span></h3>${
    g.items.map((it, ii) => `<div class="c-line ${it.opt && !it.on ? 'is-off' : ''}">
      <div class="c-toggle">${it.opt ? `<label class="sw"><input type="checkbox" data-cost="${gi}-${ii}" ${it.on ? 'checked' : ''} aria-label="Include ${esc(it.n)}"><i></i></label>` : ''}
      <div class="c-line__n">${it.n}<small>${it.d}</small></div></div>
      <div class="c-line__p">${gbp(it.lo)} – ${gbp(it.hi)}</div></div>`).join('')
  }</div>`).join('');
  updateCost();
}
function updateCost() {
  let lo = 0, hi = 0, off = 0;
  COST.forEach(g => g.items.forEach(it => { if (!it.opt || it.on) { lo += it.lo; hi += it.hi; } else off++; }));
  const txt = `${gbp(lo)} – ${gbp(hi)}`;
  $('#costTotal').textContent = txt;
  $('#glanceCost').textContent = txt + ' (indicative)';
  $('#costNote').textContent = `Excl. VAT and third-party licences.${off ? ` ${off} optional module${off > 1 ? 's' : ''} switched off.` : ' All modules included.'}`;
}

/* ============================================================ TABS */
function setTab(tab, role) {
  $$('.tabs__btn').forEach(b => { const on = b.dataset.tab === tab; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on); });
  $$('.tab').forEach(p => { const on = p.id === 'tab-' + tab; p.classList.toggle('is-on', on); p.hidden = !on; });
  if (tab === 'proto') { if (role) S.role = role; renderApp(); history.replaceState(null, '', '#prototype'); }
  else history.replaceState(null, '', location.pathname + location.search);
}

/* ============================================================ PROTOTYPE STATE */
const PRODUCTS = {
  flw20: { n: 'Cannabis flower T20:C<1 · 10g', type: 'CD', stock: 42, reorder: 15, limit: '60g / 30 days', unit: 'jar' },
  flw18: { n: 'Cannabis flower T18:C1 · 10g', type: 'CD', stock: 18, reorder: 10, limit: '60g / 30 days', unit: 'jar' },
  oil10: { n: 'Cannabis oil THC10:CBD10 · 30ml', type: 'CD', stock: 24, reorder: 8, limit: '2 bottles / 30 days', unit: 'bottle' },
  tz25: { n: 'Tirzepatide 2.5mg · 4 pens', type: 'POM', stock: 36, reorder: 12, limit: '1 pack / 28 days', unit: 'pack' },
  tz5: { n: 'Tirzepatide 5mg · 4 pens', type: 'POM', stock: 28, reorder: 12, limit: '1 pack / 28 days', unit: 'pack' },
  sm05: { n: 'Semaglutide 0.5mg · pen', type: 'POM', stock: 11, reorder: 15, limit: '1 pen / 28 days', unit: 'pen' },
};
const CD_INIT = {
  flw20: [['02 Nov', 'Receipt', 'Licensed wholesaler (demo) · inv W-88231', '—', 50, 0, 'S. Patel'], ['05 Nov', 'Supply', 'K. Lewis · RM-10380', 'Dr A. Mensah', 0, 2, 'S. Patel / A. Khan'], ['12 Nov', 'Supply', 'D. Osei · RM-10391', 'Dr A. Mensah', 0, 3, 'S. Patel / A. Khan'], ['20 Nov', 'Supply', 'R. Ahmed · RM-10402', 'Dr L. Byrne', 0, 1, 'S. Patel / A. Khan'], ['27 Nov', 'Supply', 'T. Wright · RM-10410', 'Dr A. Mensah', 0, 2, 'S. Patel / A. Khan']],
  flw18: [['03 Nov', 'Receipt', 'Licensed wholesaler (demo) · inv W-88302', '—', 30, 0, 'S. Patel'], ['10 Nov', 'Supply', 'M. Green · RM-10388', 'Dr L. Byrne', 0, 6, 'S. Patel / A. Khan'], ['19 Nov', 'Supply', 'F. Ali · RM-10399', 'Dr A. Mensah', 0, 4, 'S. Patel / A. Khan'], ['26 Nov', 'Supply', 'J. Price · RM-10408', 'Dr L. Byrne', 0, 2, 'S. Patel / A. Khan']],
  oil10: [['04 Nov', 'Receipt', 'Licensed wholesaler (demo) · inv W-88355', '—', 30, 0, 'S. Patel'], ['14 Nov', 'Supply', 'H. King · RM-10393', 'Dr A. Mensah', 0, 2, 'S. Patel / A. Khan'], ['21 Nov', 'Supply', 'B. Cole · RM-10404', 'Dr L. Byrne', 0, 3, 'S. Patel / A. Khan'], ['28 Nov', 'Supply', 'N. Shah · RM-10412', 'Dr A. Mensah', 0, 1, 'S. Patel / A. Khan']],
};

const SHOP = [
  { id: 'scale', n: 'Smart body-composition scale', d: 'Syncs readings to your dashboard', p: 39, bg: '#DCEDE6', badge: 'Best seller', ic: 'scale' },
  { id: 'bpm', n: 'Digital blood pressure monitor', d: 'Validated upper-arm cuff', p: 32, bg: '#E6EEF9', badge: 'Pairs with tracking', ic: 'bpm' },
  { id: 'tape', n: 'Soft body tape measure', d: 'Waist & hip tracking', p: 4, bg: '#F6E7C6', ic: 'tape' },
  { id: 'sharps', n: 'Sharps bin · 1 litre', d: 'Safe pen-needle disposal', p: 6, bg: '#FBE3E1', ic: 'sharps' },
  { id: 'case', n: 'Insulated pen travel case', d: 'Keeps pens cool for 36h', p: 14, bg: '#EDE3FA', ic: 'case' },
  { id: 'protein', n: 'High-protein shake · 14 servings', d: 'Supports muscle while losing weight', p: 24, bg: '#F3E6DA', ic: 'tub' },
  { id: 'multi', n: 'Daily multivitamin · 90 tablets', d: 'Covers gaps on a smaller appetite', p: 12, bg: '#E2F3E8', ic: 'bottle' },
  { id: 'fibre', n: 'Gentle fibre supplement · 30 days', d: 'Helps digestive comfort', p: 11, bg: '#EAE6F5', ic: 'sachet' },
];
const UPSELL = { scale: ['tape', 'bpm'], bpm: ['scale'], tape: ['scale'], sharps: ['case'], case: ['sharps'], protein: ['multi', 'fibre'], multi: ['fibre', 'protein'], fibre: ['multi'] };
const ICONS = {
  scale: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 9a4 4 0 0 1 6 0"/><path d="M12 9.5l1.2-1.6"/>',
  bpm: '<rect x="3" y="7" width="12" height="11" rx="2"/><path d="M6 11h6M6 14h3"/><path d="M15 12h2a3 3 0 0 1 3 3v2"/><circle cx="20" cy="18.5" r="1.5"/>',
  tape: '<circle cx="10" cy="11" r="6"/><circle cx="10" cy="11" r="2"/><path d="M16 11h5v4h-5"/><path d="M18 11v2M20 11v2"/>',
  sharps: '<path d="M6 8h12l-1.2 12H7.2z"/><path d="M5 8h14M9 5h6v3H9z"/><path d="M10 12v5M14 12v5"/>',
  case: '<rect x="3" y="8" width="18" height="11" rx="3"/><path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>',
  tub: '<path d="M6 7h12v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z"/><path d="M5 4h14v3H5z"/><path d="M9 12h6"/>',
  bottle: '<path d="M8 8h8v11a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2z"/><path d="M9 4h6v4H9z"/><path d="M8 13h8"/>',
  sachet: '<path d="M6 3h12v18H6z"/><path d="M6 6h12M9 11h6M9 14h4"/>',
};
const svgIc = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>`;

const S = {
  role: 'patient',
  pView: 'start', step: 0, service: null,
  idv: 0, sms: 0, gp: '', gpQ: '',
  ans: {}, track: 0, patientOrderAdded: false,
  phView: 'queue', sel: 'RM-10421', cdProd: 'flw20',
  products: JSON.parse(JSON.stringify(PRODUCTS)),
  cd: Object.fromEntries(Object.entries(CD_INIT).map(([k, v]) => [k, v.map(r => ({ date: r[0], type: r[1], who: r[2], presc: r[3], inn: r[4], out: r[5], by: r[6] }))])),
  queue: [
    { id: 'RM-10421', pt: 'Sarah Thompson', dob: '14/03/1986', svc: 'Cannabis', prod: 'flw20', qty: 2, light: 'green', stage: 1, presc: 'Dr A. Mensah · partner clinic', rx: 'Original private CD prescription received & matched', flags: [] },
    { id: 'RM-10422', pt: 'James Okafor', dob: '02/09/1979', svc: 'Weight loss', prod: 'tz5', qty: 1, light: 'amber', stage: 1, presc: 'Dr R. Hughes · independent prescriber', rx: 'Electronic private prescription · signed', flags: [{ l: 'amber', t: 'BP 142/91 recorded on 28 Nov. The clinician has noted it, so continue and monitor.' }] },
    { id: 'RM-10423', pt: 'Priya Shah', dob: '21/07/1991', svc: 'Cannabis', prod: 'oil10', qty: 1, light: 'red', stage: 1, presc: 'Dr L. Byrne · partner clinic', rx: 'Original private CD prescription received & matched', flags: [{ l: 'red', t: 'Possible interaction: patient takes clobazam (benzodiazepine). Prescriber confirmation is required before release.' }], blocked: true },
    { id: 'RM-10418', pt: 'Mark Davies', dob: '30/11/1972', svc: 'Weight loss', prod: 'sm05', qty: 1, light: 'green', stage: 2, l1: 'S. Patel', presc: 'Dr R. Hughes · independent prescriber', rx: 'Electronic private prescription · signed', flags: [] },
    { id: 'RM-10417', pt: 'Ellie Brooks', dob: '08/05/1995', svc: 'Cannabis', prod: 'flw18', qty: 1, light: 'green', stage: 2, l1: 'S. Patel', presc: 'Dr A. Mensah · partner clinic', rx: 'Original private CD prescription received & matched', flags: [] },
  ],
  dispatched: [
    { id: 'RM-10414', pt: 'Tom Wright', item: 'Tirzepatide 2.5mg · 4 pens', trk: 'RM 4821 9930 5GB', when: 'Today 09:12' },
  ],
  clinSel: 'james',
  patients: {
    james: { n: 'James Okafor', age: 47, h: 178, start: 112.4, nhs: 'RM-PT-20418', w: [112.4, 111.2, 110.1, 109.5, 108.2, 107.6, 106.9, 106.1], bp: [[138, 88], [136, 86], [139, 89], [137, 87], [135, 86], [140, 90], [141, 90], [142, 91]], dose: [['04 Oct', 'Tirzepatide', '2.5mg weekly', 'Completed'], ['01 Nov', 'Tirzepatide', '5mg weekly', 'Active']], flags: [{ l: 'amber', t: 'BP trending up over the last 3 readings' }], consult: '09 Dec · 10:30', ev: [['28 Nov', 'BP 142/91 logged by patient'], ['01 Nov', 'Dose step-up approved to 5mg (Dr R. Hughes)'], ['04 Oct', 'Treatment started after video consultation']] },
    mark: { n: 'Mark Davies', age: 54, h: 183, start: 121.0, nhs: 'RM-PT-20377', w: [121, 119.4, 118.1, 116.9, 116, 114.8, 113.9, 112.7, 111.8, 110.6], bp: [[132, 84], [130, 82], [129, 82], [128, 80], [127, 80], [126, 79], [126, 80], [125, 78], [124, 78], [123, 77]], dose: [['20 Sep', 'Semaglutide', '0.25mg weekly', 'Completed'], ['18 Oct', 'Semaglutide', '0.5mg weekly', 'Active']], flags: [], consult: '11 Dec · 14:00', ev: [['26 Nov', 'Weight 110.6kg logged (smart scale sync)'], ['18 Oct', 'Dose step-up approved to 0.5mg'], ['20 Sep', 'Treatment started']] },
    lucy: { n: 'Lucy Reid', age: 36, h: 165, start: 92.3, nhs: 'RM-PT-20455', w: [92.3, 91.6, 90.8, 90.5], bp: [[118, 76], [120, 77], [117, 75], [118, 76]], dose: [['08 Nov', 'Tirzepatide', '2.5mg weekly', 'Active']], flags: [{ l: 'amber', t: 'Uses oral contraceptive. Advised on reduced absorption for 4 weeks after each dose increase.' }], consult: '06 Dec · 09:15', ev: [['29 Nov', 'Reported mild nausea, managed with advice'], ['08 Nov', 'Treatment started']] },
  },
  credits: { 'Alex Morgan': 15, 'Sarah Thompson': 30, 'James Okafor': 0, 'Priya Shah': 10 },
  creditLog: [],
  cart: [], useCredit: false, subStatus: 'Active',
};

/* ============================================================ ASSESSMENT RULES */
function bmiOf() { const h = +S.ans.height, w = +S.ans.weight; return h > 90 && w > 30 ? w / Math.pow(h / 100, 2) : null; }
function evaluate() {
  const a = S.ans, R = [];
  let complete = true;
  const need = k => { if (!a[k]) complete = false; };
  if (S.service === 'weight') {
    const b = bmiOf();
    if (!b) complete = false;
    else if (b < 27) R.push(['red', `BMI ${b.toFixed(1)} is below the 27 threshold`]);
    else if (b < 30) {
      const c = a.comorb || [];
      if (!c.length) complete = false;
      else if (c.includes('none')) R.push(['red', `BMI ${b.toFixed(1)} without a weight-related condition`]);
      else R.push(['amber', `BMI ${b.toFixed(1)} with ${c.join(', ')}: prescriber review`]);
    } else R.push(['green', `BMI ${b.toFixed(1)} meets the criteria`]);
    ['preg', 'panc', 'mtc', 'meds'].forEach(need);
    if (a.preg === 'yes') R.push(['red', 'Pregnant, breastfeeding or planning pregnancy']);
    if (a.panc === 'yes') R.push(['red', 'History of pancreatitis']);
    if (a.mtc === 'yes') R.push(['red', 'Medullary thyroid cancer / MEN2 history']);
    if (a.meds === 'yes') {
      const m = a.medsList || [];
      if (m.includes('insulin')) R.push(['amber', 'Insulin or sulfonylurea: hypoglycaemia risk, dose review']);
      if (m.includes('pill')) R.push(['amber', 'Oral contraceptive: absorption advice required']);
      if (m.includes('warfarin')) R.push(['amber', 'Warfarin: INR monitoring advised']);
    }
    const sy = +a.sys, di = +a.dia;
    if (sy && di) {
      if (sy >= 180 || di >= 110) R.push(['red', `BP ${sy}/${di} is very high. Refer to GP`]);
      else if (sy >= 140 || di >= 90) R.push(['amber', `BP ${sy}/${di} is raised. Clinician to review`]);
    }
  } else if (S.service === 'cannabis') {
    ['cond', 'tried2', 'records', 'psych', 'preg', 'drive', 'meds'].forEach(need);
    if (a.psych === 'no') need('famPsych');
    if (a.cond) R.push(['green', `Condition: ${a.cond}`]);
    if (a.tried2 === 'no') R.push(['red', 'At least two licensed treatments must have been tried first']);
    if (a.records === 'no') R.push(['amber', 'Specialist needs GP summary records before approval']);
    if (a.psych === 'yes') R.push(['red', 'Personal history of psychosis / schizophrenia']);
    if (a.famPsych === 'yes') R.push(['amber', 'Family history of psychosis: specialist to review']);
    if (a.preg === 'yes') R.push(['red', 'Pregnant, breastfeeding or planning pregnancy']);
    if (a.drive === 'yes') R.push(['green', 'Drives: medical-exemption guidance will be included']);
    if (a.meds === 'yes') {
      const m = a.medsList || [];
      if (m.includes('benzo')) R.push(['amber', 'Benzodiazepine: CNS depressant, dose review']);
      if (m.includes('opioid')) R.push(['amber', 'Opioid: CNS depressant, dose review']);
      if (m.includes('warfarin')) R.push(['amber', 'Warfarin: possible interaction, INR monitoring']);
    }
  }
  const level = R.some(r => r[0] === 'red') ? 'red' : !complete ? 'grey' : R.some(r => r[0] === 'amber') ? 'amber' : 'green';
  return { level, R, complete };
}

/* ============================================================ APP RENDER */
function renderApp() {
  $$('.role').forEach(b => b.classList.toggle('is-on', b.dataset.role === S.role));
  const m = $('#appMain');
  m.innerHTML = ({ patient: vPatient, pharmacy: vPharmacy, clinician: vClinician, admin: vAdmin })[S.role]();
  m.style.animation = 'none'; void m.offsetWidth; m.style.animation = '';
  if (S.role === 'patient' && S.pView === 'start' && S.step === 2) refreshAssessment();
}
const cartCount = () => S.cart.reduce((a, c) => a + c.q, 0);

/* ---------- PATIENT ---------- */
function vPatient() {
  const sub = [['start', 'Start a consultation'], ['account', 'My account'], ['shop', 'Health shop']];
  return `<div class="v-head"><div><h3>russellsmedical.co.uk</h3><p>Patient-facing website &amp; account</p></div>
    <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><div class="subnav">${sub.map(([k, t]) => `<button data-action="pview" data-v="${k}" class="${S.pView === k ? 'is-on' : ''}">${t}</button>`).join('')}</div>
    <button class="cart-btn" data-action="cart-open">Basket <b>${cartCount()}</b></button></div></div>
    <div class="v-body">${S.pView === 'start' ? pStart() : S.pView === 'account' ? pAccount() : pShop()}</div>`;
}
function pSteps() {
  const L = ['Service', 'You & ID', 'Assessment', 'Review', 'Tracking'];
  return `<div class="steps">${L.map((l, i) => `<span class="${i === S.step ? 'is-on' : i < S.step ? 'is-done' : ''}">${i < S.step ? '✓ ' : ''}${l}</span>`).join('')}</div>`;
}
function pStart() {
  if (S.step === 0) return pSteps() + `<h4 style="font-family:var(--serif);font-weight:400;font-size:30px;margin-bottom:14px">What can we help with?</h4>
    <div class="svc">
      <button class="svc__card" data-action="svc" data-v="cannabis"><span class="svc__ill"></span><b>Medicinal cannabis</b><p>Assessment and prescribing by our partner clinic's specialist doctors, then dispensed and delivered by our pharmacy.</p><span class="link">Check eligibility →</span></button>
      <button class="svc__card" data-action="svc" data-v="weight"><span class="svc__ill svc__ill--w"></span><b>Medical weight loss</b><p>A clinician-led programme with an online assessment, video reviews and ongoing monitoring.</p><span class="link">Check eligibility →</span></button>
    </div>
    <p class="hint" style="margin-top:14px">Treatments are only shown once a clinician approves them. The site never advertises prescription medicines.</p>`;

  if (S.step === 1) {
    const gpMatches = ['Riverside Medical Practice · M15 4FN', 'Riverside Health Centre · L8 7QE', 'Riverbank Surgery · B12 9LP', 'Rivermead GP Group · RG4 8BX'].filter(g => S.gpQ.length >= 2 && g.toLowerCase().includes(S.gpQ.toLowerCase()));
    return pSteps() + `<div class="grid2"><div>
      <div class="row2"><div class="field"><label for="f-n">Full name</label><input id="f-n" value="Alex Morgan"></div><div class="field"><label for="f-d">Date of birth</label><input id="f-d" value="12/04/1988"></div></div>
      <div class="row2"><div class="field"><label for="f-e">Email</label><input id="f-e" value="alex.morgan@example.com"></div><div class="field"><label for="f-p">Mobile</label><input id="f-p" value="07700 900123"></div></div>
      <div class="field"><label for="f-gp">Your GP practice <span class="cond">GP LOOKUP</span></label><input id="f-gp" data-gp placeholder="Start typing, e.g. 'River'" value="${esc(S.gp || S.gpQ)}" autocomplete="off"></div>
      <div id="gpList">${!S.gp && gpMatches.length ? `<div class="gp-list">${gpMatches.map(g => `<button data-action="gp" data-v="${esc(g)}">${g}</button>`).join('')}</div>` : ''}</div>
    </div><div>
      <div class="verify"><div><b>Identity &amp; age check</b><p class="hint">AgeChecked / LexisNexis</p></div>${S.idv === 2 ? '<span class="ok-txt">✓ Verified · not on blacklist</span>' : S.idv === 1 ? '<span class="spin"></span>' : '<button class="btn btn--xs btn--ink" data-action="idv">Verify me</button>'}</div>
      <div class="verify"><div><b>Mobile number</b><p class="hint">One-time SMS code</p></div>${S.sms === 2 ? '<span class="ok-txt">✓ Verified</span>' : S.sms === 1 ? '<span class="spin"></span>' : '<button class="btn btn--xs btn--ink" data-action="sms">Send code</button>'}</div>
      <div class="verify"><div><b>Email</b><p class="hint">Confirmation link</p></div><span class="ok-txt">✓ Verified</span></div>
      <p class="hint">The patient can't start the assessment until all three checks pass. Duplicate accounts are matched automatically.</p>
    </div></div>
    <div class="actions"><button class="btn btn--sm btn--ghost" data-action="step" data-v="0">← Back</button><button class="btn btn--sm btn--ink" data-action="step" data-v="2" ${S.idv === 2 && S.sms === 2 ? '' : 'disabled'}>Continue to assessment →</button></div>`;
  }

  if (S.step === 2) {
    return pSteps() + `<div class="grid2"><div id="qs">${S.service === 'weight' ? qWeight() : qCannabis()}</div><div id="lightBox"></div></div>
      <div class="actions"><button class="btn btn--sm btn--ghost" data-action="step" data-v="1">← Back</button><button class="btn btn--sm btn--ink" id="toReview" data-action="step" data-v="3">Review answers →</button></div>`;
  }

  if (S.step === 3) {
    const e = evaluate();
    return pSteps() + `<div class="grid2"><div>${lightHtml(e)}</div><div class="panel panel--tint">
      ${e.level === 'red'
        ? `<h4>We can't offer this treatment online</h4><p class="small">Based on your answers, it wouldn't be safe for us to prescribe this online. We recommend speaking to your GP. Your answers are saved to your record, and a clinician can follow up if you'd like.</p><div class="actions"><button class="btn btn--sm btn--ghost" data-action="step" data-v="2">← Edit answers</button><button class="btn btn--sm btn--ink" data-action="toast" data-v="Message sent to the clinical team">Ask a clinician</button></div>`
        : `<h4>Ready to submit</h4><p class="small">${e.level === 'amber' ? 'A few answers need a clinician to look at them more closely. You may be offered a short video consultation.' : 'Your answers meet the criteria. A prescriber will review them, usually within 24 hours.'}</p><div class="actions"><button class="btn btn--sm btn--ghost" data-action="step" data-v="2">← Edit</button><button class="btn btn--sm btn--acc" data-action="submit">Submit for clinical review</button></div>`}
    </div></div>`;
  }

  // tracking
  const W = S.service === 'weight';
  const T = [
    ['Assessment received', 'Confirmation sent by email + SMS'],
    [W ? 'Prescriber review' : 'Specialist consultation', W ? 'Independent prescriber reviews answers & BMI' : 'Partner clinic specialist (video)'],
    ['Prescription issued', W ? 'Digitally signed, added to prescription register' : 'Private CD prescription, original sent to pharmacy'],
    ['Payment taken', 'Card on file, or subscription started'],
    ['Pharmacist clinical check', 'Level 1 review in the pharmacy dashboard'],
    ['Accuracy check & dispensing', 'Level 2 by a second team member, label printed'],
    ['Dispatched', 'Royal Mail Tracked 24, discreet packaging'],
  ];
  return pSteps() + `<div class="grid2"><div><h4 style="font-size:16px;margin-bottom:10px">Order RM-10430 · ${W ? 'Medical weight loss' : 'Medicinal cannabis'}</h4>
    <ol class="track">${T.map((t, i) => `<li class="${i < S.track ? 'is-done' : i === S.track ? 'is-now' : ''}"><span class="track__dot">${i < S.track ? '✓' : i + 1}</span><div><b>${t[0]}</b><small>${t[1]}</small></div></li>`).join('')}</ol>
    <div class="actions">${S.track < T.length ? `<button class="btn btn--sm btn--ink" data-action="track">Simulate next step →</button>` : '<span class="ok-txt">✓ Delivered. The patient is invited to log progress</span>'}
    ${S.track >= 4 ? `<button class="btn btn--sm btn--ghost" data-action="goto-role" data-v="pharmacy">See it in the pharmacy queue</button>` : ''}</div></div>
    <div class="panel panel--tint"><h4>What the patient sees</h4><p class="small">Every step sends an email and SMS from the central messaging centre. The patient can message the pharmacy at any point, and the conversation stays on their record.</p></div></div>`;
}
const opts = (k, list) => `<div class="opts" data-group="${k}">${list.map(([v, t]) => `<button class="opt ${S.ans[k] === v ? 'is-on' : ''}" data-action="ans" data-k="${k}" data-v="${v}">${t}</button>`).join('')}</div>`;
const YN = [['yes', 'Yes'], ['no', 'No']];
const chks = (k, list) => `<div class="chk">${list.map(([v, t]) => `<label><input type="checkbox" data-multi="${k}" value="${v}" ${(S.ans[k] || []).includes(v) ? 'checked' : ''}> ${t}</label>`).join('')}</div>`;
function qWeight() {
  const a = S.ans;
  return `<div class="q"><div class="row2"><div class="field"><label for="q-h">Height (cm)</label><input id="q-h" type="number" inputmode="decimal" data-num="height" value="${a.height || ''}" placeholder="e.g. 170"></div><div class="field"><label for="q-w">Weight (kg)</label><input id="q-w" type="number" inputmode="decimal" data-num="weight" value="${a.weight || ''}" placeholder="e.g. 95"></div></div><div class="bmi" id="bmiBox"></div></div>
    <div class="q" data-show="comorb"><p class="q__t">Do you have any weight-related conditions? <span class="cond">SHOWN WHEN BMI 27–29.9</span></p>${chks('comorb', [['type 2 diabetes', 'Type 2 diabetes'], ['high blood pressure', 'High blood pressure'], ['high cholesterol', 'High cholesterol'], ['sleep apnoea', 'Sleep apnoea'], ['none', 'None of these']])}</div>
    <div class="q"><p class="q__t">Are you pregnant, breastfeeding or planning a pregnancy?</p>${opts('preg', YN)}</div>
    <div class="q"><p class="q__t">Have you ever had pancreatitis?</p>${opts('panc', YN)}</div>
    <div class="q"><p class="q__t">Any personal or family history of medullary thyroid cancer or MEN2?</p>${opts('mtc', YN)}</div>
    <div class="q"><p class="q__t">Do you take any regular medicines?</p>${opts('meds', YN)}</div>
    <div class="q" data-show="medsList"><p class="q__t">Which of these apply? <span class="cond">CONDITIONAL</span></p>${chks('medsList', [['insulin', 'Insulin / sulfonylurea'], ['pill', 'Oral contraceptive'], ['warfarin', 'Warfarin'], ['other', 'Something else']])}</div>
    <div class="q"><p class="q__t">Recent blood pressure (optional)</p><div class="row2"><div class="field"><input type="number" data-num="sys" value="${a.sys || ''}" placeholder="Systolic, e.g. 128" aria-label="Systolic"></div><div class="field"><input type="number" data-num="dia" value="${a.dia || ''}" placeholder="Diastolic, e.g. 82" aria-label="Diastolic"></div></div></div>`;
}
function qCannabis() {
  const conds = ['Chronic pain', 'Fibromyalgia', 'Generalised anxiety disorder', 'MS-related spasticity', 'Insomnia', 'Other'];
  return `<div class="q"><div class="field"><label for="q-c">Main condition</label><select id="q-c" data-sel="cond"><option value="">Choose…</option>${conds.map(c => `<option ${S.ans.cond === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div></div>
    <div class="q"><p class="q__t">Have you tried at least two licensed treatments for this condition?</p>${opts('tried2', YN)}</div>
    <div class="q"><p class="q__t">Can you share your GP summary care record?</p>${opts('records', YN)}</div>
    <div class="q"><p class="q__t">Have you ever been diagnosed with psychosis or schizophrenia?</p>${opts('psych', YN)}</div>
    <div class="q" data-show="famPsych"><p class="q__t">Does a close family member have a history of psychosis? <span class="cond">CONDITIONAL</span></p>${opts('famPsych', YN)}</div>
    <div class="q"><p class="q__t">Are you pregnant, breastfeeding or planning a pregnancy?</p>${opts('preg', YN)}</div>
    <div class="q"><p class="q__t">Do you drive?</p>${opts('drive', YN)}</div>
    <div class="q"><p class="q__t">Do you take any regular medicines?</p>${opts('meds', YN)}</div>
    <div class="q" data-show="medsList"><p class="q__t">Which of these apply? <span class="cond">CONDITIONAL</span></p>${chks('medsList', [['benzo', 'Benzodiazepines (e.g. diazepam, clobazam)'], ['opioid', 'Opioid painkillers'], ['warfarin', 'Warfarin'], ['other', 'Something else']])}</div>`;
}
function lightHtml(e) {
  const T = { grey: ['Assessment in progress', 'Answer the questions to see the clinical result.'], green: ['Green · suitable to review', 'No clinical concerns found.'], amber: ['Amber · clinician review', 'This can go ahead, but a clinician must look at it first.'], red: ['Red · blocked', 'A clinical blocker stops this order from going further.'] }[e.level];
  return `<div class="light light--${e.level}"><div class="light__lamps"><i></i><i></i><i></i></div><h4>${T[0]}</h4><p class="small">${T[1]}</p>${e.R.length ? `<ul>${e.R.map(r => `<li><span class="lamp lamp--${r[0]}"></span> ${r[1]}</li>`).join('')}</ul>` : ''}<p class="hint">Your superintendent can edit these rules in the admin without a developer.</p></div>`;
}
function refreshAssessment() {
  const b = bmiOf(), a = S.ans;
  const bb = $('#bmiBox');
  if (bb) bb.innerHTML = b ? `<span class="hint">BMI</span><b>${b.toFixed(1)}</b><span class="hint">${b < 18.5 ? 'Underweight' : b < 25 ? 'Healthy' : b < 30 ? 'Overweight' : b < 40 ? 'Obese' : 'Severely obese'}</span>` : '<span class="hint">Your BMI is calculated automatically</span>';
  const show = { comorb: b && b >= 27 && b < 30, medsList: a.meds === 'yes', famPsych: a.psych === 'no' };
  $$('[data-show]').forEach(el => { el.hidden = !show[el.dataset.show]; });
  const e = evaluate();
  const lb = $('#lightBox'); if (lb) lb.innerHTML = lightHtml(e);
  const btn = $('#toReview'); if (btn) btn.disabled = !(e.complete || e.level === 'red');
}

function pAccount() {
  const w = [104.2, 103.1, 102.4, 101.6, 100.9, 100.1, 99.4, 98.9, 98.2, 97.8];
  return `<h4 style="font-family:var(--serif);font-weight:400;font-size:30px;margin-bottom:16px">Good morning, Alex</h4>
  <div class="grid3" style="margin-bottom:16px">
    <div class="stat"><small>Weight change</small><b>−6.4kg</b> <em>↓ 6.1%</em></div>
    <div class="stat"><small>Next review</small><b>09 Dec</b> <em style="color:var(--ink-2)">10:30 · video</em></div>
    <div class="stat"><small>Store credit</small><b>${gbp2(S.credits['Alex Morgan'])}</b> <em style="color:var(--ink-2)">ready to use</em></div>
  </div>
  <div class="grid2">
    <div class="panel chart"><h4>Your progress <span class="tag">from smart scale + manual logs</span></h4>${lineChart(w.map((v, i) => ({ x: 'W' + (i + 1), y: v })), { unit: 'kg' })}
      <div class="actions"><button class="btn btn--xs btn--ink" data-action="toast" data-v="Reading saved. Your clinician can see it now">Log today's weight</button><button class="btn btn--xs btn--ghost" data-action="toast" data-v="Blood pressure saved to your record">Log blood pressure</button></div></div>
    <div style="display:flex;flex-direction:column;gap:14px">
      <div class="panel"><h4>Treatment plan <span class="tag ${S.subStatus === 'Active' ? 'tag--ok' : 'tag--warn'}">${S.subStatus}</span></h4><p class="small">Medical weight loss · month 3 · monthly subscription. The next order is created only after your check-in is reviewed.</p>
        <div class="actions"><button class="btn btn--xs btn--ghost" data-action="sub" data-v="${S.subStatus === 'Paused' ? 'Active' : 'Paused'}">${S.subStatus === 'Paused' ? 'Resume' : 'Pause'}</button><button class="btn btn--xs btn--ghost" data-action="sub" data-v="Cancelled">Cancel</button><button class="btn btn--xs btn--ink" data-action="video">Join 09 Dec review</button></div></div>
      <div class="panel"><h4>Refer a friend</h4><p class="small">Your friend gets £15 off their first consultation fee, and you get £15 store credit once their first order ships.</p><div class="ref"><input readonly value="russellsmedical.co.uk/r/ALEX15" aria-label="Referral link"><button class="btn btn--xs btn--ink" data-action="toast" data-v="Referral link copied">Copy</button></div></div>
    </div>
  </div>
  <div class="panel" style="margin-top:16px"><h4>Recent orders</h4><ul class="list">
    <li><span class="mono-c">RM-10388</span><span>Weight-loss plan · month 2</span><span class="tag tag--ok">Delivered 04 Nov</span></li>
    <li><span class="mono-c">RM-10301</span><span>Weight-loss plan · month 1</span><span class="tag tag--ok">Delivered 07 Oct</span></li>
    <li><span class="mono-c">RM-10299</span><span>Smart scale + tape measure</span><span class="tag tag--ok">Delivered 07 Oct</span></li>
  </ul></div>`;
}
function pShop() {
  return `<div class="shop-note"><span aria-hidden="true">ℹ</span><span>The health shop only sells non-prescription essentials that support treatment. Prescription medicines are never listed here and are only offered after a clinical assessment.</span></div>
  <div class="prods">${SHOP.map(p => `<article class="prod"><div class="prod__img" style="background:${p.bg}">${p.badge ? `<span class="prod__badge">${p.badge}</span>` : ''}${svgIc(p.ic)}</div>
    <div class="prod__b"><b>${p.n}</b><small>${p.d}</small><div class="prod__f"><span class="price">${gbp2(p.p)}</span><button class="btn btn--xs btn--ink" data-action="add" data-v="${p.id}">Add</button></div></div></article>`).join('')}</div>`;
}

/* ---------- PHARMACY ---------- */
function vPharmacy() {
  const sub = [['queue', `Review queue (${S.queue.length})`], ['cd', 'CD register'], ['stock', 'Stock'], ['sent', `Dispatched (${S.dispatched.length})`]];
  let body = '';
  if (S.phView === 'queue') body = phQueue();
  if (S.phView === 'cd') body = phCD();
  if (S.phView === 'stock') body = phStock();
  if (S.phView === 'sent') body = phSent();
  return `<div class="v-head"><div><h3>Pharmacy dashboard</h3><p>Signed in as S. Patel · Pharmacist · MFA ✓</p></div><div class="subnav">${sub.map(([k, t]) => `<button data-action="phview" data-v="${k}" class="${S.phView === k ? 'is-on' : ''}">${t}</button>`).join('')}</div></div><div class="v-body">${body}</div>`;
}
function phQueue() {
  if (!S.queue.length) return '<div class="empty">Queue clear. Every order has been reviewed and dispatched 🎉</div>';
  if (!S.queue.find(q => q.id === S.sel)) S.sel = S.queue[0].id;
  const o = S.queue.find(q => q.id === S.sel), p = S.products[o.prod];
  return `<div class="grid2"><div class="tbl-wrap"><table><thead><tr><th></th><th>Order</th><th>Patient</th><th>Item</th><th>Stage</th></tr></thead><tbody>
    ${S.queue.map(q => `<tr class="clk ${q.id === S.sel ? 'is-sel' : ''} ${q.isNew ? 'is-new' : ''}" data-action="sel" data-v="${q.id}"><td><span class="lamp lamp--${q.light}"></span></td><td class="mono-c">${q.id}</td><td>${q.pt}</td><td>${S.products[q.prod].n} ×${q.qty}${S.products[q.prod].type === 'CD' ? ' <span class="tag tag--cd">CD</span>' : ''}</td><td><span class="stage stage--${q.stage}">${q.stage === 1 ? 'Clinical check' : 'Accuracy check'}</span></td></tr>`).join('')}
  </tbody></table></div>
  <div class="panel detail"><h4>${o.id} <span class="stage stage--${o.stage}">Level ${o.stage} of 2</span></h4>
    <dl><dt>Patient</dt><dd>${o.pt} · ${o.dob}</dd><dt>Service</dt><dd>${o.svc}</dd><dt>Item</dt><dd>${p.n} ×${o.qty} ${p.type === 'CD' ? '<span class="tag tag--cd">Schedule 2 CD</span>' : '<span class="tag">POM</span>'}</dd><dt>Prescriber</dt><dd>${o.presc}</dd><dt>Prescription</dt><dd>${o.rx}</dd><dt>Stock</dt><dd>${p.stock} ${p.unit}s · limit ${p.limit}</dd></dl>
    ${o.flags.map(f => `<div class="flag flag--${f.l}">${f.l === 'red' ? '⛔' : f.l === 'amber' ? '⚠' : '✓'} ${f.t}</div>`).join('')}
    <div class="checks"><span>Identity verified · not on blacklist</span><span>Prescriber signature valid</span><span>Within prescribing &amp; ordering limits</span><span>No duplicate order in the last 28 days</span>${o.l1 ? `<span>Level 1 clinical check by ${o.l1}</span>` : ''}</div>
    ${o.stage === 1
      ? `<div class="actions"><button class="btn btn--sm btn--acc" data-action="l1" ${o.blocked ? 'disabled title="Resolve the red flag first"' : ''}>Approve clinical check</button>${o.blocked ? '<button class="btn btn--sm btn--ink" data-action="query">Query prescriber</button>' : ''}<button class="btn btn--sm btn--ghost" data-action="reject">Reject &amp; refund</button></div>`
      : `<p class="hint">Second check signed in as <b>A. Khan</b> (accuracy checking technician). The same person can't complete both levels, and the system enforces this.</p><div class="actions"><button class="btn btn--sm btn--acc" data-action="l2">Approve accuracy check &amp; dispense</button><button class="btn btn--sm btn--ghost" data-action="reject">Reject &amp; refund</button></div>`}
  </div></div>`;
}
function cdRows(k) {
  let bal = 0;
  return S.cd[k].map(r => { bal += r.inn - r.out; return { ...r, bal }; });
}
function phCD() {
  const cds = Object.entries(S.products).filter(([, p]) => p.type === 'CD');
  const rows = cdRows(S.cdProd), last = rows[rows.length - 1];
  return `<div style="display:flex;justify-content:space-between;align-items:end;gap:12px;flex-wrap:wrap;margin-bottom:14px">
    <div class="field" style="margin:0;min-width:260px"><label for="cdp">Drug, form &amp; strength</label><select id="cdp" data-cdp>${cds.map(([k, p]) => `<option value="${k}" ${k === S.cdProd ? 'selected' : ''}>${p.n}</option>`).join('')}</select></div>
    <div class="actions" style="margin:0"><button class="btn btn--xs btn--ghost" data-action="cd-receipt">Record receipt (+20)</button><button class="btn btn--xs btn--ink" data-action="cd-check">Run balance check</button></div></div>
  <div class="tbl-wrap"><table><thead><tr><th>Date</th><th>Entry</th><th>Supplied to / received from</th><th>Prescriber</th><th>In</th><th>Out</th><th>Balance</th><th>By</th></tr></thead><tbody>
    ${rows.slice().reverse().map((r, i) => `<tr class="${i === 0 && r.fresh ? 'is-new' : ''}"><td class="mono-c">${r.date}</td><td>${r.type === 'Receipt' ? '<span class="tag tag--ok">Receipt</span>' : '<span class="tag">Supply</span>'}</td><td>${r.who}</td><td>${r.presc}</td><td class="mono-c">${r.inn || ''}</td><td class="mono-c">${r.out || ''}</td><td class="mono-c"><b>${r.bal}</b></td><td class="small">${r.by}</td></tr>`).join('')}
  </tbody></table></div>
  <p class="hint" style="margin-top:12px">Running balance <b>${last.bal}</b> · system stock <b>${S.products[S.cdProd].stock}</b> ${last.bal === S.products[S.cdProd].stock ? '<span class="ok-txt">✓ match</span>' : ''}. Entries can't be edited or deleted. Corrections are added as new entries linked to the original.</p>`;
}
function phStock() {
  return `<div class="actions" style="margin:0 0 14px"><button class="btn btn--xs btn--ghost" data-action="toast" data-v="CSV import: 6 products validated, ready to apply">Import CSV</button><button class="btn btn--xs btn--ghost" data-action="toast" data-v="Stock export downloaded (demo)">Export</button><button class="btn btn--xs btn--ink" data-action="toast" data-v="Bulk stock adjustment logged to audit trail">Bulk adjust</button></div>
  <div class="tbl-wrap"><table><thead><tr><th>Product</th><th>Type</th><th>In stock</th><th>Level</th><th>Reorder at</th><th>Patient limit</th></tr></thead><tbody>
  ${Object.entries(S.products).map(([k, p]) => `<tr><td>${p.n}</td><td>${p.type === 'CD' ? '<span class="tag tag--cd">CD Sch 2</span>' : '<span class="tag">POM</span>'}</td><td class="mono-c"><b>${p.stock}</b></td><td><div class="stock-bar"><i class="${p.stock <= p.reorder ? 'low' : ''}" style="width:${Math.min(100, p.stock / 60 * 100)}%"></i></div></td><td class="mono-c">${p.reorder} ${p.stock <= p.reorder ? '<span class="tag tag--bad">Reorder</span>' : ''}</td><td class="small">${p.limit}</td></tr>`).join('')}
  </tbody></table></div><p class="hint" style="margin-top:12px">Stock is deducted automatically at dispensing. Below the reorder level, products alert the team and can be hidden from new prescriptions.</p>`;
}
function phSent() {
  return `<div class="tbl-wrap"><table><thead><tr><th>Order</th><th>Patient</th><th>Item</th><th>Tracking</th><th>When</th></tr></thead><tbody>
  ${S.dispatched.map(d => `<tr class="${d.fresh ? 'is-new' : ''}"><td class="mono-c">${d.id}</td><td>${d.pt}</td><td>${d.item}</td><td class="mono-c">${d.trk}</td><td class="small">${d.when}</td></tr>`).join('')}
  </tbody></table></div>`;
}
function labelHtml(o, trk) {
  const p = S.products[o.prod], cd = p.type === 'CD';
  return `<div class="label"><div class="label__top"><span>RUSSELL'S MEDICAL PHARMACY</span><span>${today()}</span></div>
    <b>${p.n} ×${o.qty}</b>${cd ? '<span class="label__cd">CD</span>' : ''}<br>
    ${cd ? 'Use as directed by your specialist. Do not exceed the prescribed dose.' : 'Inject ONE dose ONCE weekly under the skin, on the same day each week.'}<br>
    <b>${o.pt.toUpperCase()}</b><br>Rx: ${o.presc.split(' · ')[0]} · Ref ${o.id}
    <div class="label__warn">${cd ? 'Warning: may cause drowsiness. If affected, do not drive or operate machinery. Keep out of the reach and sight of children.' : 'Store in a refrigerator (2–8°C). Keep out of the reach and sight of children.'}</div></div>
    <p class="small">Courier booked: <b>Royal Mail Tracked 24</b> · <span class="mono-c">${trk}</span></p>`;
}

/* ---------- CLINICIAN ---------- */
function vClinician() {
  const P = S.patients, k = S.clinSel, p = P[k];
  const lw = p.w[p.w.length - 1], [sy, di] = p.bp[p.bp.length - 1], bmi = lw / Math.pow(p.h / 100, 2);
  const bpHigh = sy >= 140 || di >= 90;
  return `<div class="v-head"><div><h3>Clinician portal · weight management</h3><p>Signed in as Dr R. Hughes · Independent prescriber</p></div><span class="tag tag--ok">3 patients due this week</span></div>
  <div class="v-body"><div class="clin-grid">
    <div class="pt-list">${Object.entries(P).map(([id, x]) => `<button class="pt ${id === k ? 'is-on' : ''}" data-action="clin" data-v="${id}"><span><b>${x.n}</b><small>${x.consult}</small></span>${x.flags.length ? '<span class="lamp lamp--amber"></span>' : '<span class="lamp lamp--green"></span>'}</button>`).join('')}
      <div class="mcard" style="margin-top:10px"><small>DIGITAL MEDICAL CARD</small><b>${p.n}</b><small>Age ${p.age} · ${p.h}cm</small><p class="mono">${p.nhs}</p></div></div>
    <div style="display:flex;flex-direction:column;gap:14px;min-width:0">
      <div class="grid3"><div class="stat"><small>Weight now</small><b>${lw.toFixed(1)}kg</b> <em>−${(p.start - lw).toFixed(1)}kg</em></div><div class="stat"><small>BMI</small><b>${bmi.toFixed(1)}</b></div><div class="stat"><small>Latest BP</small><b style="color:${bpHigh ? 'var(--warn)' : 'inherit'}">${sy}/${di}</b></div></div>
      <div class="panel chart"><h4>Weight trend <span class="tag">weekly</span></h4>${lineChart(p.w.map((v, i) => ({ x: 'W' + (i + 1), y: v })), { unit: 'kg' })}
        <div class="inline-form" style="margin-top:12px"><div class="field"><label for="c-w">Weight (kg)</label><input id="c-w" type="number" step="0.1" placeholder="${(lw - 0.6).toFixed(1)}"></div><div class="field"><label for="c-s">Systolic</label><input id="c-s" type="number" placeholder="${sy}"></div><div class="field"><label for="c-d">Diastolic</label><input id="c-d" type="number" placeholder="${di}"></div><button class="btn btn--sm btn--ink" data-action="reading">Add reading</button></div></div>
      <div class="grid2 grid2--even">
        <div class="panel"><h4>Treatment record</h4><ul class="list">${p.dose.map(d => `<li><span class="mono-c">${d[0]}</span><span>${d[1]} ${d[2]}</span><span class="tag ${d[3] === 'Active' ? 'tag--ok' : ''}">${d[3]}</span></li>`).join('')}</ul>
          ${bpHigh ? '<div class="flag flag--amber" style="margin-top:10px">⚠ Dose step-up is blocked while BP is at or above 140/90. Review BP first.</div>' : ''}
          <div class="actions"><button class="btn btn--xs btn--acc" data-action="stepup" ${bpHigh ? 'disabled' : ''}>Approve dose step-up</button><button class="btn btn--xs btn--ghost" data-action="video">Start video review</button></div></div>
        <div class="panel"><h4>Flags &amp; alerts</h4>${p.flags.length ? p.flags.map(f => `<div class="flag flag--${f.l}">⚠ ${f.t}</div>`).join('') : '<div class="flag flag--green">✓ No active flags</div>'}
          <h4 style="margin-top:14px">Documents</h4><ul class="list"><li><span>Photo ID (verified)</span><span class="tag">PDF</span></li><li><span>GP summary record</span><span class="tag">PDF</span></li><li><span>Consent form v3</span><span class="tag">signed</span></li></ul></div>
      </div>
      <div class="panel"><h4>Clinical event log</h4><ul class="events">${p.ev.map(e => `<li><time>${e[0]}</time><span>${e[1]}</span></li>`).join('')}</ul></div>
    </div></div></div>`;
}

/* ---------- ADMIN ---------- */
function vAdmin() {
  const months = [['Jul', 9, 6, 1.2], ['Aug', 12, 9, 1.6], ['Sep', 15, 13, 2.1], ['Oct', 18, 17, 2.6], ['Nov', 21, 22, 3.1], ['Dec', 23, 24, 3.4]];
  const max = 52;
  const low = Object.values(S.products).filter(p => p.stock <= p.reorder);
  return `<div class="v-head"><div><h3>Admin &amp; reporting</h3><p>Signed in as Admin · Owner</p></div><div class="actions" style="margin:0"><button class="btn btn--xs btn--ghost" data-action="toast" data-v="VAT report exported: dispensed vs retail split (CSV)">Export VAT report</button><button class="btn btn--xs btn--ink" data-action="toast" data-v="Profit & revenue report exported (demo)">Export P&amp;L</button></div></div>
  <div class="v-body">
    <div class="kpis"><div class="stat"><small>Revenue (Dec MTD)</small><b>£50.4k</b> <em>↑ 12%</em></div><div class="stat"><small>Orders</small><b>612</b> <em>↑ 8%</em></div><div class="stat"><small>Active subscriptions</small><b>318</b> <em>↑ 21</em></div><div class="stat"><small>Refunds</small><b>£1.2k</b> <em style="color:var(--muted)">2.4%</em></div><div class="stat"><small>Referral conversion</small><b>31%</b> <em>↑ 4pt</em></div></div>
    <div class="grid2">
      <div class="panel"><h4>Revenue by service (£k) <span class="legend"><span><i style="background:var(--acc)"></i>Cannabis</span><span><i style="background:var(--gold)"></i>Weight loss</span><span><i style="background:#7E9C96"></i>Retail</span></span></h4>
        <div class="bars">${months.map(([m, a, b, c], i) => `<div class="bars__c"><div class="bars__s" style="height:${(a + b + c) / max * 100}%;animation-delay:${i * 80}ms"><i style="height:${a / (a + b + c) * 100}%;background:var(--acc)"></i><i style="height:${b / (a + b + c) * 100}%;background:var(--gold)"></i><i style="height:${c / (a + b + c) * 100}%;background:#7E9C96"></i></div><small>${m}</small></div>`).join('')}</div>
        <p class="hint" style="margin-top:10px">The VAT report separates dispensed prescription items (zero-rated where HMRC conditions are met) from 20% retail sales.</p></div>
      <div class="panel"><h4>Store credit</h4><div class="row2"><div class="field"><label for="cr-c">Customer</label><select id="cr-c">${Object.keys(S.credits).map(n => `<option>${n}</option>`).join('')}</select></div><div class="field"><label for="cr-a">Amount (£)</label><input id="cr-a" type="number" value="10"></div></div>
        <div class="actions" style="margin-top:0"><button class="btn btn--xs btn--acc" data-action="credit" data-v="1">Add credit</button><button class="btn btn--xs btn--ghost" data-action="credit" data-v="-1">Remove credit</button></div>
        <ul class="list" style="margin-top:10px">${Object.entries(S.credits).map(([n, v]) => `<li><span>${n}</span><span class="mono-c">${gbp2(v)}</span></li>`).join('')}</ul></div>
    </div>
    <div class="grid2" style="margin-top:16px">
      <div class="panel"><h4>Referral programme</h4><div class="tbl-wrap"><table><thead><tr><th>Referrer</th><th>Invites</th><th>Sign-ups</th><th>Orders</th><th>Reward</th><th>Status</th></tr></thead><tbody>
        <tr><td>Sarah Thompson</td><td>12</td><td>5</td><td>4</td><td>£60</td><td><span class="tag tag--ok">Paid</span></td></tr>
        <tr><td>Mark Davies</td><td>6</td><td>3</td><td>2</td><td>£30</td><td><span class="tag tag--ok">Paid</span></td></tr>
        <tr><td>K. Lewis</td><td>9</td><td>4</td><td>4</td><td>£60</td><td><span class="tag tag--bad" title="Same card & device as referred accounts">Held: fraud check</span></td></tr>
      </tbody></table></div><p class="hint" style="margin-top:8px">Rewards are held automatically if a referred account shares a payment card, device or address with the referrer.</p></div>
      <div class="panel"><h4>Alerts</h4>${low.length ? low.map(p => `<div class="flag flag--red">⛔ Low stock: ${p.n} (${p.stock} left)</div>`).join('') : '<div class="flag flag--green">✓ Stock healthy</div>'}
        <div class="flag flag--amber">⚠ 14 weight-loss check-ins are due for review this week</div><div class="flag flag--green">✓ CD register balance checks: all match (last run today)</div>
        <h4 style="margin-top:12px">Recent audit log</h4><ul class="events">${(S.creditLog.length ? S.creditLog : [[today(), 'Admin signed in (MFA)']]).slice(0, 4).map(e => `<li><time>${e[0]}</time><span>${e[1]}</span></li>`).join('')}</ul></div>
    </div>
  </div>`;
}

/* ---------- CHART ---------- */
function lineChart(pts, o = {}) {
  const W = 560, H = 200, pl = 40, pr = 12, pt = 14, pb = 26;
  const ys = pts.map(p => p.y), mn = Math.floor(Math.min(...ys) - 1), mx = Math.ceil(Math.max(...ys) + 1);
  const X = i => pl + (pts.length === 1 ? 0 : i * (W - pl - pr) / (pts.length - 1));
  const Y = v => pt + (mx - v) / (mx - mn) * (H - pt - pb);
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)},${Y(p.y).toFixed(1)}`).join('');
  const area = d + `L${X(pts.length - 1)},${H - pb}L${X(0)},${H - pb}Z`;
  let grid = '';
  for (let k = 0; k <= 3; k++) { const v = mn + (mx - mn) * k / 3, y = Y(v); grid += `<line x1="${pl}" x2="${W - pr}" y1="${y}" y2="${y}" stroke="#E8E3D7"/><text x="${pl - 6}" y="${y + 4}" text-anchor="end" font-size="10" fill="#6A7B77" font-family="JetBrains Mono">${v.toFixed(0)}</text>`; }
  const lbl = pts.map((p, i) => (i % Math.ceil(pts.length / 8) === 0 || i === pts.length - 1) ? `<text x="${X(i)}" y="${H - 8}" text-anchor="middle" font-size="10" fill="#6A7B77" font-family="JetBrains Mono">${p.x}</text>` : '').join('');
  const dots = pts.map((p, i) => `<circle cx="${X(i)}" cy="${Y(p.y)}" r="${i === pts.length - 1 ? 5 : 3}" fill="${i === pts.length - 1 ? '#2F7D6B' : '#fff'}" stroke="#2F7D6B" stroke-width="2"><title>${p.x}: ${p.y}${o.unit || ''}</title></circle>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Weight trend chart"><defs><linearGradient id="ga" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2F7D6B" stop-opacity=".22"/><stop offset="1" stop-color="#2F7D6B" stop-opacity="0"/></linearGradient></defs>${grid}<path d="${area}" fill="url(#ga)"/><path d="${d}" fill="none" stroke="#2F7D6B" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}${lbl}</svg>`;
}

/* ============================================================ CART */
function cartOpen() { renderCart(); const s = $('#scrim'); s.hidden = false; requestAnimationFrame(() => s.classList.add('is-on')); $('#cart').classList.add('is-on'); $('#cart').setAttribute('aria-hidden', 'false'); setTimeout(() => $('#cart .icon-btn').focus(), 50); }
function cartClose() { const s = $('#scrim'); s.classList.remove('is-on'); $('#cart').classList.remove('is-on'); $('#cart').setAttribute('aria-hidden', 'true'); setTimeout(() => { s.hidden = true; }, 300); }
function addToCart(id, open = true) {
  const l = S.cart.find(c => c.id === id); l ? l.q++ : S.cart.push({ id, q: 1 });
  renderCart(); if (S.role === 'patient') { const b = $('.cart-btn b'); if (b) b.textContent = cartCount(); }
  if (open) cartOpen();
}
function renderCart() {
  const FREE = 40, DEL = 3.95;
  const items = S.cart.map(c => ({ ...SHOP.find(p => p.id === c.id), q: c.q }));
  const sub = items.reduce((a, i) => a + i.p * i.q, 0);
  const n = cartCount();
  $('#cartTitle').textContent = n ? `${n} item${n > 1 ? 's' : ''}` : 'Empty';
  const left = Math.max(0, FREE - sub);
  $('#cartMeter').innerHTML = n ? (left > 0 ? `You're <b>${gbp2(left)}</b> away from free tracked delivery` : '🎉 You\'ve unlocked <b>free tracked delivery</b>') + `<div class="meter"><i style="width:${Math.min(100, sub / FREE * 100)}%"></i></div>` : 'Free tracked delivery on orders over £40';
  $('#cartBody').innerHTML = items.length ? items.map(i => `<div class="ci"><div class="ci__img" style="background:${i.bg}">${svgIc(i.ic)}</div><div><b>${i.n}</b><div class="qty"><button data-action="q" data-v="${i.id}" data-d="-1" aria-label="Decrease">−</button><span>${i.q}</span><button data-action="q" data-v="${i.id}" data-d="1" aria-label="Increase">+</button></div></div><div class="ci__r"><span class="price">${gbp2(i.p * i.q)}</span><button class="ci__rm" data-action="q" data-v="${i.id}" data-d="-99">Remove</button></div></div>`).join('')
    : `<div class="cart-empty"><p>Your basket is empty.</p><button class="btn btn--sm btn--ink" style="margin-top:12px" data-action="shop">Browse the health shop</button></div>`;
  // upsells
  const inCart = new Set(S.cart.map(c => c.id));
  let ups = [...new Set(S.cart.flatMap(c => UPSELL[c.id] || []))].filter(id => !inCart.has(id));
  if (ups.length < 3) ups = [...ups, ...['scale', 'bpm', 'multi', 'protein', 'sharps'].filter(id => !inCart.has(id) && !ups.includes(id))].slice(0, 4);
  $('#cartUps').innerHTML = `<h4>${items.length ? 'Pairs well with your basket' : 'Popular with patients'}</h4><div class="ups">${ups.map(id => { const p = SHOP.find(s => s.id === id); return `<div class="up"><div class="ci__img" style="background:${p.bg}">${svgIc(p.ic)}</div><div><b>${p.n}</b><span class="small">${gbp2(p.p)}</span> · <button data-action="add-up" data-v="${p.id}">+ Add</button></div></div>`; }).join('')}</div>`;
  const credit = S.credits['Alex Morgan'], useCr = S.useCredit && items.length ? Math.min(credit, sub) : 0;
  const del = !items.length || sub >= FREE ? 0 : DEL;
  $('#cartFoot').innerHTML = items.length ? `<label class="credit"><input type="checkbox" data-credit ${S.useCredit ? 'checked' : ''}> Use my store credit (${gbp2(credit)} available)</label>
    <div class="sumrow"><span>Subtotal</span><span>${gbp2(sub)}</span></div>${useCr ? `<div class="sumrow"><span>Store credit</span><span>−${gbp2(useCr)}</span></div>` : ''}<div class="sumrow"><span>Tracked delivery</span><span>${del ? gbp2(del) : 'Free'}</span></div>
    <div class="sumrow sumrow--t"><span>Total</span><span>${gbp2(sub - useCr + del)}</span></div>
    <button class="btn btn--ink" data-action="checkout">Secure checkout →</button><p class="hint" style="text-align:center;margin-top:8px">Delivered in discreet packaging · 30-day returns on unopened items</p>` : '';
}

/* ============================================================ EVENTS */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-tab],[data-role],[data-action]');
  if (!t) return;
  if (t.dataset.tab) {
    e.preventDefault();
    const was = $('#tab-' + t.dataset.tab).classList.contains('is-on');
    setTab(t.dataset.tab, t.dataset.role);
    if (t.dataset.jump) $('#' + t.dataset.jump).scrollIntoView({ behavior: 'smooth' });
    else if (!was || t.classList.contains('brand') || t.dataset.tab === 'proto') window.scrollTo({ top: 0 });
    return;
  }
  if (t.dataset.role && !t.dataset.action) { S.role = t.dataset.role; renderApp(); return; }
  const a = t.dataset.action, v = t.dataset.v;
  const q = () => S.queue.find(o => o.id === S.sel);
  switch (a) {
    case 'pview': S.pView = v; renderApp(); break;
    case 'svc': S.service = v; S.ans = {}; S.step = 1; renderApp(); break;
    case 'step': S.step = +v; renderApp(); break;
    case 'gp': S.gp = v; S.gpQ = ''; renderApp(); break;
    case 'idv': S.idv = 1; renderApp(); setTimeout(() => { S.idv = 2; if (S.role === 'patient') renderApp(); toast('Identity verified (demo)'); }, 1300); break;
    case 'sms': S.sms = 1; renderApp(); setTimeout(() => { S.sms = 2; if (S.role === 'patient') renderApp(); toast('SMS code 482913 confirmed (demo)'); }, 1100); break;
    case 'ans': S.ans[t.dataset.k] = v; $$(`[data-group="${t.dataset.k}"] .opt`).forEach(b => b.classList.toggle('is-on', b === t)); refreshAssessment(); break;
    case 'submit': S.step = 4; S.track = 1; renderApp(); toast('Assessment submitted. Email & SMS sent'); break;
    case 'track': {
      S.track++;
      if (S.track === 4 && !S.patientOrderAdded) {
        const W = S.service === 'weight', e2 = evaluate();
        S.queue.unshift({ id: 'RM-10430', pt: 'Alex Morgan', dob: '12/04/1988', svc: W ? 'Weight loss' : 'Cannabis', prod: W ? 'tz25' : 'flw20', qty: 1, light: e2.level === 'amber' ? 'amber' : 'green', stage: 1, presc: W ? 'Dr R. Hughes · independent prescriber' : 'Dr A. Mensah · partner clinic', rx: W ? 'Electronic private prescription · signed' : 'Original private CD prescription received & matched', flags: e2.R.filter(r => r[0] === 'amber').map(r => ({ l: 'amber', t: r[1] })), isNew: true });
        S.sel = 'RM-10430'; S.patientOrderAdded = true;
        toast('New order RM-10430 is now in the pharmacy queue');
      } else toast(['', 'Email + SMS: assessment received', 'SMS: your prescription has been issued', 'Payment confirmed', 'Pharmacist is checking your order', 'Your order is being dispensed', 'SMS: dispatched, here is your tracking link', 'Delivered'][S.track] || 'Updated');
      renderApp(); break;
    }
    case 'goto-role': S.role = v; S.phView = 'queue'; renderApp(); break;
    case 'sub': S.subStatus = v; renderApp(); toast(`Subscription ${v.toLowerCase()}`); break;
    case 'video': modal(`<h3>Video consultation</h3><p class="small muted">White-labelled Wisebee room, launched from the patient record. Notes are saved back to the record automatically.</p><div class="video"><div>Dr R. Hughes<span>Clinician</span></div><div>Patient<span>You</span></div></div><div class="actions"><button class="btn btn--sm btn--ink" data-action="modal-close">End call</button><button class="btn btn--sm btn--ghost" data-action="toast" data-v="Consultation notes saved to record">Save notes</button></div>`); break;
    case 'toast': toast(v); break;
    case 'add': addToCart(v); break;
    case 'add-up': addToCart(v, false); toast('Added to basket'); break;
    case 'q': { const l = S.cart.find(c => c.id === v); if (l) { l.q += +t.dataset.d; if (l.q <= 0) S.cart = S.cart.filter(c => c.id !== v); } renderCart(); const b = $('.cart-btn b'); if (b) b.textContent = cartCount(); break; }
    case 'cart-open': cartOpen(); break;
    case 'cart-close': cartClose(); break;
    case 'shop': cartClose(); setTab('proto', 'patient'); S.pView = 'shop'; renderApp(); break;
    case 'checkout': toast('Demo checkout: payment goes through your chosen gateway'); break;
    case 'modal-close': closeModal(); break;
    // pharmacy
    case 'phview': S.phView = v; renderApp(); break;
    case 'sel': S.sel = v; renderApp(); break;
    case 'query': { const o = q(); toast('Query sent to ' + o.presc.split(' · ')[0]); setTimeout(() => { o.blocked = false; o.light = 'amber'; o.flags = [{ l: 'amber', t: 'Prescriber confirmed: continue at the prescribed dose and advise the patient on drowsiness (Dr L. Byrne, today).' }]; if (S.role === 'pharmacy') renderApp(); toast('Prescriber replied. Order unblocked'); }, 1500); break; }
    case 'l1': { const o = q(); o.stage = 2; o.l1 = 'S. Patel'; o.isNew = false; renderApp(); toast('Level 1 approved. Passed to the accuracy check'); break; }
    case 'reject': { const o = q(); S.queue = S.queue.filter(x => x !== o); renderApp(); toast(`${o.id} rejected. Refund issued and patient notified`); break; }
    case 'l2': {
      const o = q(), p = S.products[o.prod], before = p.stock;
      p.stock -= o.qty;
      const trk = 'RM ' + Math.floor(1000 + Math.random() * 8999) + ' ' + Math.floor(1000 + Math.random() * 8999) + ' ' + Math.floor(1 + Math.random() * 8) + 'GB';
      let cdNote = '';
      if (p.type === 'CD') {
        Object.values(S.cd).forEach(l => l.forEach(r => { r.fresh = false; }));
        S.cd[o.prod].push({ date: today(), type: 'Supply', who: `${o.pt} · ${o.id}`, presc: o.presc.split(' · ')[0], inn: 0, out: o.qty, by: 'S. Patel / A. Khan', fresh: true });
        S.cdProd = o.prod;
        cdNote = `<div class="flag flag--green">✓ CD register entry written: balance ${before} → ${p.stock}</div>`;
      }
      S.dispatched.forEach(d => { d.fresh = false; });
      S.dispatched.unshift({ id: o.id, pt: o.pt, item: `${p.n} ×${o.qty}`, trk, when: 'Just now', fresh: true });
      S.queue = S.queue.filter(x => x !== o);
      renderApp();
      modal(`<h3>Dispensed: ${o.id}</h3><p class="small muted">All of this happened in one step and was written to the audit log.</p>
        <div class="flag flag--green" style="margin-top:12px">✓ Stock deducted: ${p.n} ${before} → ${p.stock}</div>${cdNote}
        ${labelHtml(o, trk)}<div class="actions"><button class="btn btn--sm btn--ink" data-action="toast" data-v="Label sent to printer (demo)">Print label</button>${p.type === 'CD' ? '<button class="btn btn--sm btn--ghost" data-action="see-cd">View CD register</button>' : ''}<button class="btn btn--sm btn--ghost" data-action="modal-close">Next order</button></div>`);
      break;
    }
    case 'see-cd': closeModal(); S.phView = 'cd'; renderApp(); break;
    case 'cd-receipt': Object.values(S.cd).forEach(l => l.forEach(r => { r.fresh = false; })); S.cd[S.cdProd].push({ date: today(), type: 'Receipt', who: 'Licensed wholesaler (demo) · inv W-' + Math.floor(89000 + Math.random() * 900), presc: '—', inn: 20, out: 0, by: 'S. Patel', fresh: true }); S.products[S.cdProd].stock += 20; renderApp(); toast('Receipt recorded. Balance and stock updated'); break;
    case 'cd-check': { const r = cdRows(S.cdProd); toast(r[r.length - 1].bal === S.products[S.cdProd].stock ? 'Balance check passed: register matches stock ✓' : 'Discrepancy found'); break; }
    // clinician
    case 'clin': S.clinSel = v; renderApp(); break;
    case 'reading': {
      const p = S.patients[S.clinSel], w = +$('#c-w').value, s = +$('#c-s').value, d = +$('#c-d').value;
      if (!w && !(s && d)) { toast('Enter a weight and/or a blood pressure reading'); break; }
      if (w) { p.w.push(w); p.ev.unshift([today(), `Weight ${w.toFixed(1)}kg recorded by clinician`]); }
      if (s && d) {
        p.bp.push([s, d]); p.ev.unshift([today(), `BP ${s}/${d} recorded`]);
        if (s >= 140 || d >= 90) { if (!p.flags.some(f => f.t.startsWith('BP'))) p.flags.unshift({ l: 'amber', t: `BP ${s}/${d}: at or above the 140/90 threshold` }); }
        else p.flags = p.flags.filter(f => !f.t.startsWith('BP'));
      }
      renderApp(); toast('Reading saved to clinical record'); break;
    }
    case 'stepup': { const p = S.patients[S.clinSel], cur = p.dose[p.dose.length - 1]; cur[3] = 'Completed'; const m = cur[2].match(/([\d.]+)mg/); const nx = m ? ({ '2.5': '5', '5': '7.5', '7.5': '10', '0.25': '0.5', '0.5': '1' }[m[1]] || m[1]) : ''; p.dose.push([today(), cur[1], `${nx}mg weekly`, 'Active']); p.ev.unshift([today(), `Dose step-up to ${nx}mg approved and signed (Dr R. Hughes)`]); renderApp(); toast('Step-up approved. New prescription sent to the pharmacy'); break; }
    // admin
    case 'credit': { const n = $('#cr-c').value, amt = Math.abs(+$('#cr-a').value || 0) * +v; S.credits[n] = Math.max(0, S.credits[n] + amt); S.creditLog.unshift([today(), `${amt > 0 ? 'Added' : 'Removed'} ${gbp2(Math.abs(amt))} credit · ${n} · by Admin`]); renderApp(); $('#cr-c').value = n; toast('Store credit updated and logged'); break; }
  }
});

document.addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.num) { S.ans[t.dataset.num] = t.value; refreshAssessment(); }
  if (t.dataset.gp !== undefined) {
    S.gpQ = t.value; S.gp = '';
    const m = ['Riverside Medical Practice · M15 4FN', 'Riverside Health Centre · L8 7QE', 'Riverbank Surgery · B12 9LP', 'Rivermead GP Group · RG4 8BX'].filter(g => t.value.length >= 2 && g.toLowerCase().includes(t.value.toLowerCase()));
    $('#gpList').innerHTML = m.length ? `<div class="gp-list">${m.map(g => `<button data-action="gp" data-v="${esc(g)}">${g}</button>`).join('')}</div>` : '';
  }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.multi) {
    const k = t.dataset.multi; let arr = S.ans[k] || [];
    if (t.checked) { if (t.value === 'none') { arr = ['none']; $$(`[data-multi="${k}"]`).forEach(c => { if (c.value !== 'none') c.checked = false; }); } else { arr = arr.filter(x => x !== 'none').concat(t.value); const n = $(`[data-multi="${k}"][value="none"]`); if (n) n.checked = false; } }
    else arr = arr.filter(x => x !== t.value);
    S.ans[k] = arr; refreshAssessment();
  }
  if (t.dataset.sel) { S.ans[t.dataset.sel] = t.value; refreshAssessment(); }
  if (t.dataset.cdp !== undefined) { S.cdProd = t.value; renderApp(); }
  if (t.dataset.credit !== undefined) { S.useCredit = t.checked; renderCart(); }
  if (t.dataset.cost) { const [g, i] = t.dataset.cost.split('-').map(Number); COST[g].items[i].on = t.checked; t.closest('.c-line').classList.toggle('is-off', !t.checked); updateCost(); }
});
$('#scrim').addEventListener('click', cartClose);
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); cartClose(); } });

/* ============================================================ INIT */
renderGantt();
renderCost();
renderCart();
if (location.hash === '#prototype') setTab('proto');
})();
