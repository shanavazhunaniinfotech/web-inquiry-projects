/* Russell's Medical — Patient portal concept */
(function () {
const { $, $$, esc, gbp, today, now, icon, badge, tl3, btn, stat, card, table, kv, al, tabs, seg, prog, tln, line, toast, modal, closeModal, videoModal, render } = RM;

const S = {
  // consultation wizard
  step: 0, svc: null, idv: 0, sms: 0, gp: '', gpQ: '', ans: {}, meds: [], medQ: '', submitted: false,
  // progress
  wt: [104.2, 103.1, 102.4, 101.6, 100.9, 100.1, 99.4, 98.9, 98.2, 97.8],
  bp: [[134, 86], [133, 85], [131, 84], [132, 84], [130, 83], [129, 82], [128, 82], [128, 81], [127, 80], [126, 80]],
  height: 172,
  // appointments
  apptDay: 'Tue 09 Dec', apptSlot: null,
  appts: [{ d: 'Tue 09 Dec', t: '10:30', w: 'Dr R. Hughes', k: 'Monthly review', st: 'Upcoming' }],
  // orders
  orderSel: 'RM-10430',
  orders: [
    { id: 'RM-10430', d: '02 Dec', item: 'Weight-loss plan · month 3', total: 179, st: 4, trk: 'RM 4821 9930 5GB', courier: 'Royal Mail Tracked 24' },
    { id: 'RM-10388', d: '04 Nov', item: 'Weight-loss plan · month 2', total: 179, st: 7, trk: 'RM 3310 2288 1GB', courier: 'Royal Mail Tracked 24' },
    { id: 'RM-10301', d: '07 Oct', item: 'Weight-loss plan · month 1', total: 149, st: 7, trk: 'RM 1902 4410 7GB', courier: 'Royal Mail Tracked 24' },
    { id: 'RM-10299', d: '07 Oct', item: 'Smart scale + tape measure', total: 43, st: 7, trk: 'DPD 1550 2290 31', courier: 'DPD Next Day', refund: 'none' },
  ],
  // subscription
  sub: { st: 'Active', next: '30 Dec 2026', amount: 179 },
  // rewards
  credit: 15, earned: 45, redeemed: 30,
  refs: [['Jamie P.', '12 Nov', 'Ordered', '£15 earned'], ['Sam K.', '20 Nov', 'Signed up', 'Pending first order'], ['Chris L.', '28 Nov', 'Invited', '—']],
  // messages
  th: 'care',
  threads: {
    care: { n: 'Care team · Dr R. Hughes', m: [['them', 'Hi Alex, great progress this month. How are you finding the current dose?', '28 Nov 09:12'], ['me', 'Much better, only mild nausea in the first two days.', '28 Nov 10:03'], ['them', "That's normal and usually settles. Let's review on Tuesday.", '28 Nov 10:20']] },
    pharm: { n: 'Pharmacy team', m: [['them', 'Your order RM-10430 has passed both pharmacy checks and is on its way.', '02 Dec 11:40']] },
    orders: { n: 'Orders & delivery', m: [['them', 'Your parcel is out for delivery today. Plain packaging · signature not required.', '03 Dec 07:55']] },
  },
  docs: [['Photo ID (passport)', 'Verified by AgeChecked', '01 Oct'], ['GP summary care record', 'Shared with consent', '02 Oct'], ['Consent form v3', 'Signed digitally', '02 Oct'], ['Blood test results', 'Uploaded by you', '20 Nov']],
  // shop
  cart: [], useCredit: false,
};
const WL = { tz25: 'Tirzepatide 2.5mg', tz5: 'Tirzepatide 5mg' };

/* ---------------- helpers ---------------- */
const bmiOf = (w, h) => w / Math.pow(h / 100, 2);
const ORDER_STEPS = [['Assessment received', 'Email + SMS confirmation'], ['Clinician approved', 'Reviewed by an independent prescriber'], ['Prescription issued', 'Digitally signed'], ['Payment taken', 'Card on file'], ['Pharmacist clinical check', 'Level 1 review'], ['Accuracy check & dispensing', 'Level 2 by a second team member'], ['Dispatched', 'Plain packaging'], ['Delivered', 'Signed for at your door']];

/* ---------------- views ---------------- */
const V = {};

V.dash = () => {
  const o = S.orders[0];
  return `
  <div class="between"><div><h2 style="font-size:22px">Good morning, Alex</h2><p class="muted">Here's everything about your care in one place.</p></div>
    <div class="flex">${btn('Log a reading', 'go', '', 'data-v="progress"')}${btn('Start a new consultation', 'go', 'b--p', 'data-v="consult"')}</div></div>
  <div class="row g4">
    ${stat('Weight change', '−6.4 kg', '↓ 6.1% since starting', 'up')}
    ${stat('Next appointment', 'Tue 09 Dec', '10:30 · video with Dr Hughes')}
    ${stat('Store credit', gbp(S.credit), 'Use it in the health shop')}
    ${stat('Subscription', S.sub.st, 'Next payment ' + S.sub.next)}
  </div>
  <div class="row g21">
    ${card('Your latest order', `<div class="between" style="margin-bottom:14px"><div><b>${o.id}</b> · ${o.item}</div>${badge(ORDER_STEPS[o.st][0], 'info')}</div>${prog((o.st + 1) / ORDER_STEPS.length * 100)}<p class="small muted mt">${o.courier} · tracking <span class="num">${o.trk}</span></p><div class="flex mt">${btn('Track order', 'go', 'b--sm', 'data-v="orders"')}</div>`)}
    ${card('Account checks', `<ul class="lst">
      <li><span>Identity (AgeChecked)</span>${badge('✓ Verified', 'ok')}</li>
      <li><span>Email address</span>${badge('✓ Verified', 'ok')}</li>
      <li><span>Mobile number (SMS)</span>${badge('✓ Verified', 'ok')}</li>
      <li><span>GP practice</span><span class="small">Riverside Medical Practice</span></li></ul>`)}
  </div>
  <div class="row g3">
    ${card('To do', `<ul class="lst"><li><span>Monthly check-in: log your weight & BP</span>${btn('Do it now', 'go', 'b--sm b--p', 'data-v="progress"')}</li><li><span>Confirm your review appointment</span>${btn('View', 'go', 'b--sm', 'data-v="appts"')}</li></ul>`)}
    ${card('Messages', `<ul class="lst">${Object.entries(S.threads).map(([k, t]) => `<li><span>${t.n}</span><button class="link small" data-act="thread" data-v="${k}">Open</button></li>`).join('')}</ul>`)}
    ${card('Refer a friend', `<p class="small muted">Your friend gets £15 off their first consultation fee. You get £15 store credit when their first order ships.</p><div class="flex mt">${btn('Copy my link', 'copy', 'b--sm b--p')}${btn('Rewards', 'go', 'b--sm', 'data-v="rewards"')}</div>`)}
  </div>`;
};

/* ---------- consultation wizard ---------- */
function evaluate() {
  const a = S.ans, R = []; let complete = true;
  const need = k => { if (!a[k]) complete = false; };
  if (S.svc === 'weight') {
    const h = +a.h, w = +a.w, b = h > 120 && w > 30 ? bmiOf(w, h) : null;
    if (!b) complete = false;
    else if (b < 27) R.push(['red', `BMI ${b.toFixed(1)} is below the threshold of 27`]);
    else if (b < 30) { const c = a.comorb || []; if (!c.length) complete = false; else if (c.includes('None')) R.push(['red', `BMI ${b.toFixed(1)} without a weight-related condition`]); else R.push(['amber', `BMI ${b.toFixed(1)} with ${c.join(', ').toLowerCase()}: prescriber review`]); }
    else R.push(['green', `BMI ${b.toFixed(1)} meets the criteria`]);
    ['preg', 'panc', 'mtc', 'prev'].forEach(need);
    if (a.preg === 'yes') R.push(['red', 'Pregnant, breastfeeding or planning pregnancy']);
    if (a.panc === 'yes') R.push(['red', 'History of pancreatitis']);
    if (a.mtc === 'yes') R.push(['red', 'Medullary thyroid cancer / MEN2 history']);
    if (a.prev === 'yes') R.push(['amber', 'Previously used weight-loss medication: dose history needed']);
    if (+a.sys >= 180 || +a.dia >= 110) R.push(['red', `BP ${a.sys}/${a.dia} very high: refer to GP`]);
    else if (+a.sys >= 140 || +a.dia >= 90) R.push(['amber', `BP ${a.sys}/${a.dia} raised: clinician review`]);
  } else {
    ['cond', 'tried2', 'psych', 'preg'].forEach(need);
    if (a.cond) R.push(['green', 'Condition: ' + a.cond]);
    if (a.tried2 === 'no') R.push(['red', 'At least two licensed treatments must be tried first']);
    if (a.psych === 'yes') R.push(['red', 'History of psychosis or schizophrenia']);
    if (a.preg === 'yes') R.push(['red', 'Pregnant, breastfeeding or planning pregnancy']);
  }
  S.meds.forEach(m => { if (MEDS[m] && MEDS[m][S.svc]) R.push(['amber', `Medication check: ${m}. ${MEDS[m][S.svc]}`]); });
  const level = R.some(r => r[0] === 'red') ? 'red' : !complete ? 'grey' : R.some(r => r[0] === 'amber') ? 'amber' : 'green';
  return { level, R, complete };
}
const MEDS = {
  'Insulin': { weight: 'Hypoglycaemia risk, dose review needed' }, 'Gliclazide': { weight: 'Hypoglycaemia risk, dose review needed' },
  'Warfarin': { weight: 'INR monitoring advised', cannabis: 'Possible interaction with CBD, INR monitoring' },
  'Clobazam': { cannabis: 'CNS depressant, specialist to review dose' }, 'Diazepam': { cannabis: 'CNS depressant, specialist to review dose' },
  'Combined oral contraceptive': { weight: 'Absorption advice needed for tirzepatide' }, 'Sertraline': {}, 'Metformin': {}, 'Omeprazole': {}, 'Amitriptyline': { cannabis: 'Additive drowsiness, specialist to review' }, 'Codeine': { cannabis: 'CNS depressant, specialist to review dose' },
};
const GPS = ['Riverside Medical Practice · M15 4FN', 'Riverside Health Centre · L8 7QE', 'Riverbank Surgery · B12 9LP', 'Rivermead GP Group · RG4 8BX', 'Parkview Surgery · LS6 2AB', 'Parkside Medical Centre · NG7 1QR'];
const opt = (k, v, t) => `<button class="opt ${S.ans[k] === v ? 'is-on' : ''}" data-act="ans" data-k="${k}" data-v="${v}">${t}</button>`;
const yn = k => `<div class="opts">${opt(k, 'yes', 'Yes')}${opt(k, 'no', 'No')}</div>`;
const q = (label, body, cond) => `<div class="f" ${cond ? `data-show="${cond}"` : ''}><span class="lbl">${label}</span>${body}</div>`;
function lightCard(e) {
  const T = { grey: ['In progress', 'Answer the questions to see the result.'], green: ['Green · suitable for review', 'No clinical concerns found.'], amber: ['Amber · clinician review', 'Can go ahead, but a clinician must review first.'], red: ['Red · blocked', 'A clinical blocker stops the order. The patient is guided to their GP.'] }[e.level];
  return `<div class="flex" style="margin-bottom:10px">${tl3(e.level)}<b>${T[0]}</b></div><p class="small muted" style="margin-bottom:10px">${T[1]}</p>${e.R.length ? `<ul class="lst">${e.R.map(r => `<li style="justify-content:flex-start">${RM.dot(r[0])}<span class="small">${r[1]}</span></li>`).join('')}</ul>` : ''}<p class="xs muted mt">Rules are set by your superintendent pharmacist in Admin → Clinical rules.</p>`;
}
V.consult = () => {
  const L = ['Choose service', 'Account & verification', 'Medical assessment', 'Review & submit', 'Submitted'];
  const wz = `<div class="wz">${L.map((l, i) => `<span class="${i === S.step ? 'on' : i < S.step ? 'done' : ''}"><i>${i < S.step ? '✓' : i + 1}</i>${l}</span>`).join('')}</div>`;
  let b = '';
  if (S.step === 0) b = `<div class="row g2">
    ${['cannabis', 'weight'].map(k => card('', `<div class="stack"><span class="logo" style="width:44px;height:44px;background:${k === 'cannabis' ? 'var(--brand)' : 'var(--gold)'}">${icon(k === 'cannabis' ? 'heart' : 'scale').replace('<svg', '<svg style="width:22px;height:22px;stroke:#fff;fill:none;stroke-width:1.8"')}</span><h3 style="font-size:18px">${k === 'cannabis' ? 'Medicinal cannabis' : 'Medical weight loss'}</h3><p class="muted">${k === 'cannabis' ? 'For long-term conditions where licensed treatments haven\'t worked. Assessed and prescribed by our partner clinic\'s specialist doctors.' : 'A clinician-led programme: online assessment, personal treatment plan and ongoing monitoring.'}</p>${btn('Start assessment →', 'svc', 'b--p', `data-v="${k}"`)}</div>`)).join('')}
  </div>`;
  if (S.step === 1) {
    const m = S.gpQ.length > 1 && !S.gp ? GPS.filter(g => g.toLowerCase().includes(S.gpQ.toLowerCase())) : [];
    b = `<div class="row g2">${card('Your details', `
      <div class="f2"><div class="f"><label>Full name</label><input value="Alex Morgan"></div><div class="f"><label>Date of birth</label><input value="12/04/1988"></div></div>
      <div class="f2"><div class="f"><label>Email</label><input value="alex.morgan@example.com"></div><div class="f"><label>Mobile</label><input value="07700 900123"></div></div>
      <div class="f"><label>Home address</label><input value="14 Mill Lane, Manchester M15 4AB"></div>
      <div class="f"><label for="gp">GP practice <span class="bd bd--info">GP lookup</span></label><input id="gp" data-inp="gpq" placeholder="Start typing, e.g. 'River'" value="${esc(S.gp || S.gpQ)}" autocomplete="off"></div>
      <div id="gpSug">${m.length ? `<div class="sug">${m.map(g => `<button data-act="gp" data-v="${esc(g)}">${g}</button>`).join('')}</div>` : ''}</div>`)}
      ${card('Verification', `<ul class="lst">
        <li><div><b>Identity & age check</b><p class="xs muted">AgeChecked / LexisNexis · checked against blacklist</p></div>${S.idv === 2 ? badge('✓ Verified', 'ok') : S.idv === 1 ? badge('Checking…', 'info') : btn('Verify me', 'idv', 'b--sm b--p')}</li>
        <li><div><b>Mobile number</b><p class="xs muted">6-digit SMS code</p></div>${S.sms === 2 ? badge('✓ Verified', 'ok') : S.sms === 1 ? `<div class="flex"><input class="inp" style="width:100px" value="482913" aria-label="SMS code">${btn('Confirm', 'sms-ok', 'b--sm b--p')}</div>` : btn('Send code', 'sms', 'b--sm')}</li>
        <li><div><b>Email address</b><p class="xs muted">Confirmation link</p></div>${badge('✓ Verified', 'ok')}</li></ul>
        ${al('info', 'You can\'t continue until identity and mobile are verified. Duplicate accounts are matched automatically.')}`)}</div>
      <div class="flex">${btn('← Back', 'step', '', 'data-v="0"')}${btn('Continue to assessment →', 'step', 'b--p', `data-v="2" ${S.idv === 2 && S.sms === 2 && S.gp ? '' : 'disabled'}`)}${S.gp ? '' : '<span class="small muted">Choose your GP practice to continue</span>'}</div>`;
  }
  if (S.step === 2) {
    const a = S.ans, W = S.svc === 'weight';
    const medSug = S.medQ.length > 1 ? Object.keys(MEDS).filter(m => m.toLowerCase().includes(S.medQ.toLowerCase()) && !S.meds.includes(m)) : [];
    const qs = W ? `
      <div class="f2"><div class="f"><label>Height (cm)</label><input type="number" data-inp="num" data-k="h" value="${a.h || ''}" placeholder="e.g. 172"></div><div class="f"><label>Weight (kg)</label><input type="number" data-inp="num" data-k="w" value="${a.w || ''}" placeholder="e.g. 104"></div></div>
      <div class="al al--info" id="bmiBox" style="margin-bottom:14px">BMI is calculated automatically</div>
      ${q('Do you have any weight-related conditions? <span class="bd bd--info">Shown when BMI is 27–29.9</span>', `<div class="opts">${['Type 2 diabetes', 'High blood pressure', 'High cholesterol', 'Sleep apnoea', 'None'].map(c => `<button class="opt ${(a.comorb || []).includes(c) ? 'is-on' : ''}" data-act="multi" data-k="comorb" data-v="${c}">${c}</button>`).join('')}</div>`, 'comorb')}
      ${q('Are you pregnant, breastfeeding or planning a pregnancy?', yn('preg'))}
      ${q('Have you ever had pancreatitis?', yn('panc'))}
      ${q('Any personal or family history of medullary thyroid cancer or MEN2?', yn('mtc'))}
      ${q('Have you used weight-loss medication before?', yn('prev'))}
      ${q('Which one, and what was your last dose? <span class="bd bd--info">Conditional</span>', `<input class="inp" placeholder="e.g. Semaglutide 0.5mg, stopped Aug 2026">`, 'prevD')}
      <div class="f3"><div class="f"><label>Blood pressure: systolic</label><input type="number" data-inp="num" data-k="sys" value="${a.sys || ''}" placeholder="e.g. 128"></div><div class="f"><label>Diastolic</label><input type="number" data-inp="num" data-k="dia" value="${a.dia || ''}" placeholder="e.g. 82"></div></div>`
      : `
      ${q('Main condition <span class="bd bd--info">Condition lookup</span>', `<select class="inp" data-chg="sel" data-k="cond"><option value="">Choose…</option>${['Chronic pain', 'Fibromyalgia', 'Generalised anxiety disorder', 'MS-related spasticity', 'Insomnia', 'Migraine', 'PTSD'].map(c => `<option ${a.cond === c ? 'selected' : ''}>${c}</option>`).join('')}</select>`)}
      ${q('Have you tried at least two licensed treatments for this condition?', yn('tried2'))}
      ${q('Have you ever been diagnosed with psychosis or schizophrenia?', yn('psych'))}
      ${q('Are you pregnant, breastfeeding or planning a pregnancy?', yn('preg'))}`;
    b = `<div class="row g32">${card(W ? 'Medical weight loss assessment' : 'Medicinal cannabis assessment', qs + `
      <div class="f"><label>Current medicines <span class="bd bd--info">Medication lookup + incompatibility check</span></label><input class="inp" data-inp="medq" value="${esc(S.medQ)}" placeholder="Type a medicine, e.g. 'War' or 'Clob'"></div>
      <div id="medSug">${medSug.length ? `<div class="sug">${medSug.map(m => `<button data-act="med-add" data-v="${m}">${m}</button>`).join('')}</div>` : ''}</div>
      <div class="chips">${S.meds.map(m => `<span class="chip">${m}<button data-act="med-rm" data-v="${m}" aria-label="Remove">×</button></span>`).join('') || '<span class="small muted">No medicines added</span>'}</div>`)}
      <div class="stack" style="position:sticky;top:90px">${card('Clinical result (traffic light)', '<div id="light"></div>')}</div></div>
      <div class="flex">${btn('← Back', 'step', '', 'data-v="1"')}${btn('Review answers →', 'step', 'b--p', 'data-v="3" id="toReview"')}</div>`;
  }
  if (S.step === 3) {
    const e = evaluate();
    b = `<div class="row g2">${card('Clinical result', lightCard(e))}
      ${card(e.level === 'red' ? "We can't offer this treatment online" : 'Ready to submit', e.level === 'red'
        ? `<p class="muted">Based on your answers it wouldn't be safe to prescribe online. We recommend you speak to your GP. Your answers are saved to your record.</p><div class="flex mt">${btn('← Edit answers', 'step', '', 'data-v="2"')}${btn('Message a clinician', 'toast', '', 'data-v="Message sent to the clinical team"')}</div>`
        : `<p class="muted">${e.level === 'amber' ? 'Some answers need a closer look, so you may be offered a short video consultation.' : 'A prescriber usually reviews new assessments within 24 hours.'} You'll only pay if treatment is prescribed.</p>
           <label class="chk mt"><input type="checkbox" checked> I confirm my answers are true and complete</label>
           <label class="chk mt"><input type="checkbox" checked> Share treatment details with my GP</label>
           <div class="flex mt2">${btn('← Edit', 'step', '', 'data-v="2"')}${btn('Submit for clinical review', 'submit', 'b--p')}</div>`)}</div>`;
  }
  if (S.step === 4) b = card('', `<div class="stack" style="align-items:center;text-align:center;padding:20px 0"><span class="logo" style="width:56px;height:56px;border-radius:50%;font-size:24px">✓</span><h3 style="font-size:20px">Assessment submitted</h3><p class="muted" style="max-width:52ch">We've emailed and texted your confirmation. A ${S.svc === 'cannabis' ? "specialist from our partner clinic will contact you to book a video consultation" : 'prescriber will review your answers, usually within 24 hours'}. You can follow every step in Orders & tracking.</p><div class="flex">${btn('Track progress', 'go', 'b--p', 'data-v="orders"')}${btn('Start again', 'reset')}</div></div>`);
  return wz + b;
};

/* ---------- progress ---------- */
V.progress = () => {
  const w = S.wt, lw = w[w.length - 1], [sy, di] = S.bp[S.bp.length - 1], bmi = bmiOf(lw, S.height);
  const labels = w.map((_, i) => 'W' + (i + 1));
  return `<div class="row g4">${stat('Current weight', lw.toFixed(1) + ' kg', '−' + (w[0] - lw).toFixed(1) + ' kg since start', 'up')}${stat('BMI', bmi.toFixed(1), bmi >= 30 ? 'Obese range' : 'Overweight range')}${stat('Latest blood pressure', `${sy}/${di}`, sy >= 140 || di >= 90 ? 'Above target, clinician notified' : 'Within target', sy >= 140 || di >= 90 ? 'down' : 'up')}${stat('Treatment', 'Month 3', WL.tz5 + ' weekly')}</div>
  <div class="row g21">
    ${card('Weight', line([{ points: w, color: '#1F6B5A' }], labels, { unit: ' kg', label: 'Weight chart' }), { sub: 'From your smart scale and manual logs' })}
    ${card('Log a new reading', `<div class="f"><label>Weight (kg)</label><input class="inp" id="nw" type="number" step="0.1" placeholder="${(lw - .5).toFixed(1)}"></div><div class="f2"><div class="f"><label>Systolic</label><input class="inp" id="ns" type="number" placeholder="${sy}"></div><div class="f"><label>Diastolic</label><input class="inp" id="nd" type="number" placeholder="${di}"></div></div>${btn('Save reading', 'reading', 'b--p b--w')}<p class="xs muted mt">Your clinician sees new readings straight away. High BP readings raise an alert.</p>`)}
  </div>
  <div class="row g21">
    ${card('Blood pressure', line([{ points: S.bp.map(x => x[0]), color: '#C0362C' }, { points: S.bp.map(x => x[1]), color: '#1E5FAF' }], labels, { lines: [{ v: 140, t: 'Target 140', color: '#C0362C' }], area: false, label: 'Blood pressure chart' }) + RM.legend([['Systolic', '#C0362C'], ['Diastolic', '#1E5FAF']]))}
    <div class="stack">
      <div class="mcard"><small>Digital medical card</small><b>Alex Morgan</b><dl><dt>Patient ID</dt><dd>RM-PT-20512</dd><dt>DOB</dt><dd>12/04/1988</dd><dt>Treatment</dt><dd>Medical weight loss</dd><dt>Prescriber</dt><dd>Dr R. Hughes</dd><dt>Allergies</dt><dd>None recorded</dd></dl></div>
      ${card('Treatment plan', `<ul class="lst"><li><span>Oct · month 1</span><span class="small">${WL.tz25} weekly ${badge('Completed')}</span></li><li><span>Nov–Dec · months 2–3</span><span class="small">${WL.tz5} weekly ${badge('Active', 'ok')}</span></li></ul>`)}
    </div>
  </div>`;
};

/* ---------- appointments ---------- */
const DAYS = ['Mon 08 Dec', 'Tue 09 Dec', 'Wed 10 Dec', 'Thu 11 Dec', 'Fri 12 Dec'];
const SLOTS = ['09:00', '09:30', '10:30', '11:00', '14:00', '15:30', '16:00'];
V.appts = () => `
  <div class="row g21">
    ${card('Upcoming consultations', table(['Date', 'Time', 'Clinician', 'Type', 'Status', ''], S.appts.map(a => [a.d, a.t, a.w, a.k, badge(a.st, 'info'), `<div class="flex">${btn('Join video', 'video', 'b--sm b--p')}${btn('Reschedule', 'toast', 'b--sm', 'data-v="Pick a new slot on the right"')}</div>`])), { flush: true })}
    ${card('How video consultations work', `<ul class="lst"><li><span>Secure, encrypted video in your browser</span></li><li><span>Join from your phone or computer, no app needed</span></li><li><span>Notes and outcomes are saved to your record</span></li></ul>`)}
  </div>
  ${card('Book a follow-up consultation', `<p class="lbl">1. Choose a day</p><div class="opts" style="margin:8px 0 16px">${DAYS.map(d => `<button class="slot ${S.apptDay === d ? 'is-on' : ''}" data-act="day" data-v="${d}">${d}</button>`).join('')}</div>
    <p class="lbl">2. Choose a time with Dr R. Hughes</p><div class="opts" style="margin:8px 0 16px">${SLOTS.map((t, i) => `<button class="slot ${S.apptSlot === t ? 'is-on' : ''}" data-act="slot" data-v="${t}" ${(i + S.apptDay.length) % 4 === 0 ? 'disabled' : ''}>${t}</button>`).join('')}</div>
    <div class="flex">${btn('Confirm booking', 'book', 'b--p', S.apptSlot ? '' : 'disabled')}<span class="small muted">You'll get an email and SMS reminder 24 hours before.</span></div>`)}
  ${card('Past consultations', table(['Date', 'Clinician', 'Outcome'], [['04 Nov', 'Dr R. Hughes', 'Dose step-up approved to 5mg'], ['04 Oct', 'Dr R. Hughes', 'Treatment started after video consultation']]), { flush: true })}`;

/* ---------- orders ---------- */
V.orders = () => {
  const o = S.orders.find(x => x.id === S.orderSel);
  return `<div class="row g12">
    ${card('Your orders', table(['Order', 'Date', 'Status'], S.orders.map(x => [`<div class="tcell"><b>${x.id}</b><small>${x.item}</small></div>`, x.d, x.refund === 'requested' ? badge('Refund requested', 'warn') : x.st >= 7 ? badge('Delivered', 'ok') : badge(ORDER_STEPS[x.st][0], 'info')]), { row: i => `class="clk ${S.orders[i].id === S.orderSel ? 'is-sel' : ''}" data-act="order" data-v="${S.orders[i].id}"` }), { flush: true })}
    ${card(`${o.id} · ${o.item}`, `<div class="row g2"><div>${tln(ORDER_STEPS.map((s, i) => ({ t: s[0], d: s[1], state: i < o.st ? 'done' : i === o.st ? (o.st === 7 ? 'done' : 'now') : '' })))}</div>
      <div class="stack">${kv([['Order total', gbp(o.total)], ['Courier', o.courier], ['Tracking', `<span class="num">${o.trk}</span>`], ['Delivery', '14 Mill Lane, M15 4AB'], ['Packaging', 'Plain, unbranded']])}
      <div class="flex">${btn('Track with courier', 'toast', 'b--sm', `data-v="Opens ${o.courier} tracking for ${o.trk} (demo)"`)}${btn('Download invoice', 'toast', 'b--sm', 'data-v="Invoice PDF downloaded (demo)"')}${o.refund === 'none' ? btn('Request a refund', 'refund', 'b--sm b--danger') : ''}</div>
      ${o.refund === 'requested' ? al('warn', 'Refund requested. The pharmacy team will reply within one working day.') : ''}
      ${o.st < 7 ? btn('Simulate next step', 'next-step', 'b--sm b--ghost') : ''}</div></div>`)}
  </div>`;
};

/* ---------- prescriptions ---------- */
V.rx = () => card('Your prescriptions', table(['Prescription', 'Medicine', 'Prescriber', 'Issued', 'Status', ''], [
  ['RX-55120', WL.tz5 + ' · 4 pens', 'Dr R. Hughes (GPhC 2219xxx)', '01 Dec', badge('Dispensed', 'ok'), btn('View', 'rx-view', 'b--sm', 'data-v="RX-55120"')],
  ['RX-54871', WL.tz5 + ' · 4 pens', 'Dr R. Hughes', '01 Nov', badge('Dispensed', 'ok'), btn('View', 'rx-view', 'b--sm', 'data-v="RX-54871"')],
  ['RX-54410', WL.tz25 + ' · 4 pens', 'Dr R. Hughes', '04 Oct', badge('Completed'), btn('View', 'rx-view', 'b--sm', 'data-v="RX-54410"')],
]), { flush: true, sub: 'Every prescription is digitally signed and kept in the pharmacy\'s electronic prescription register' }) +
  al('info', 'Next repeat: your clinician reviews your monthly check-in before the next prescription is issued. <a class="link" href="#/progress">Log your check-in →</a>');

/* ---------- subscription ---------- */
V.sub = () => {
  const s = S.sub, A = s.st === 'Active';
  return `<div class="row g21">${card('Medical weight loss plan', `<div class="between"><div><p class="muted small">Monthly plan · includes medication, clinician reviews & delivery</p><p style="font-size:28px;font-weight:600" class="num">${gbp(s.amount)}<span class="small muted" style="font-weight:400"> / month</span></p></div>${badge(s.st, A ? 'ok' : s.st === 'Paused' ? 'warn' : 'bad')}</div>
    <div class="row g3 mt2">${stat('Next payment', A ? s.next : '—')}${stat('Payment method', 'Visa •• 4242')}${stat('Months completed', '3')}</div>
    <div class="flex mt2">${A ? btn('Skip next month', 'sub', '', 'data-v="skip"') + btn('Pause plan', 'sub', '', 'data-v="Paused"') : btn('Resume / renew plan', 'sub', 'b--p', 'data-v="Active"')}${btn('Update card', 'toast', '', 'data-v="Card update form opens via the payment gateway (demo)"')}${s.st !== 'Cancelled' ? btn('Cancel plan', 'sub', 'b--danger', 'data-v="Cancelled"') : ''}</div>
    ${al('info', 'Each month\'s payment is only taken after your clinician approves your check-in, so you never pay for medication you can\'t receive.')}`)}
    ${card('Payment schedule', `<ul class="lst">${['30 Dec 2026', '27 Jan 2027', '24 Feb 2027'].map((d, i) => `<li><span>${d}</span><span class="num">${A ? (i === 0 && s.skip ? badge('Skipped', 'warn') : gbp(s.amount)) : '—'}</span></li>`).join('')}</ul>`)}</div>
    ${card('Billing history', table(['Date', 'Description', '>Amount', 'Status'], [['02 Dec', 'Month 3', gbp(179), badge('Paid', 'ok')], ['04 Nov', 'Month 2', gbp(179), badge('Paid', 'ok')], ['07 Oct', 'Month 1 (starter price)', gbp(149), badge('Paid', 'ok')]]), { flush: true })}`;
};

/* ---------- rewards ---------- */
V.rewards = () => `<div class="row g4">${stat('Available credit', gbp(S.credit))}${stat('Lifetime earned', gbp(S.earned))}${stat('Lifetime redeemed', gbp(S.redeemed))}${stat('Friends referred', S.refs.length)}</div>
  <div class="row g2">
    ${card('Refer a friend', `<p class="muted small">Share your link. Your friend gets £15 off their first consultation fee, and you get £15 credit when their first order ships.</p>
      <div class="flex mt"><input class="inp" readonly value="russellsmedical.co.uk/r/ALEX15" style="flex:1" aria-label="Referral link">${btn('Copy', 'copy', 'b--p')}</div>
      <div class="f mt"><label>Or invite by email</label><div class="flex"><input class="inp" id="refEmail" placeholder="friend@example.com" style="flex:1">${btn('Send invite', 'invite')}</div></div>
      ${table(['Friend', 'Date', 'Status', 'Reward'], S.refs.map(r => [r[0], r[1], badge(r[2], r[2] === 'Ordered' ? 'ok' : r[2] === 'Signed up' ? 'info' : ''), r[3]]))}`)}
    ${card('Credit history', table(['Date', 'Activity', '>Amount'], [['02 Dec', 'Used on health shop order', '−£15.00'], ['15 Nov', 'Referral reward · Jamie P.', '+£15.00'], ['04 Nov', 'Loyalty: 5% back on month 2', '+£8.95'], ['07 Oct', 'Welcome credit', '+£10.00']]) + `<p class="xs muted mt">Credit can be used on consultation fees and health shop items.</p>`)}
  </div>`;

/* ---------- messages ---------- */
V.msgs = () => {
  const t = S.threads[S.th];
  return `<div class="row g12">${card('Conversations', `<ul class="lst">${Object.entries(S.threads).map(([k, x]) => `<li style="cursor:pointer;${k === S.th ? 'font-weight:600;color:var(--brand)' : ''}" data-act="thread" data-v="${k}"><span>${x.n}</span><span class="xs muted">${x.m[x.m.length - 1][2]}</span></li>`).join('')}</ul>`)}
    <section class="card"><div class="card__h"><h3>${t.n}</h3>${badge('Secure · on your record', 'ok')}</div><div class="thread" id="thread">${t.m.map(m => `<div class="msg ${m[0] === 'me' ? 'me' : ''}">${esc(m[1])}<small>${m[2]}</small></div>`).join('')}</div>
    <div class="compose"><input class="inp" id="msgIn" placeholder="Write a message…" data-act-enter="send">${btn('Send', 'send', 'b--p')}</div></section></div>`;
};

/* ---------- documents ---------- */
V.docs = () => `<div class="row g21">${card('Your documents', table(['Document', 'Status', 'Date', ''], S.docs.map(d => [`<b>${d[0]}</b>`, badge(d[1], d[1].startsWith('Verified') || d[1].startsWith('Signed') ? 'ok' : 'info'), d[2], btn('View', 'toast', 'b--sm', `data-v="Opens ${d[0]} (encrypted, demo)"`)])), { flush: true })}
  ${card('Upload a document', `<div class="drop">${icon('file').replace('<svg', '<svg style="width:28px;height:28px;stroke:currentColor;fill:none;stroke-width:1.6;margin:0 auto 8px;display:block"')}Drag a file here, or<br>${btn('Choose file', 'upload', 'b--sm b--p mt')}</div><p class="xs muted mt">PDF, JPG or PNG up to 10MB. Stored encrypted in the UK.</p>`)}</div>
  ${card('Identity verification', kv([['Method', 'AgeChecked · document + selfie match'], ['Result', badge('✓ Passed', 'ok')], ['Checked', '01 Oct 2026, 18:42'], ['Blacklist check', badge('Clear', 'ok')]]))}`;

/* ---------- shop + side cart ---------- */
const SHOP = [
  { id: 'scale', n: 'Smart body-composition scale', d: 'Syncs to your progress page', p: 39, bg: '#E7F3EF', ic: 'scale' },
  { id: 'bpm', n: 'Blood pressure monitor', d: 'Validated upper-arm cuff', p: 32, bg: '#EAF2FD', ic: 'heart' },
  { id: 'case', n: 'Insulated pen travel case', d: 'Keeps pens cool for 36h', p: 14, bg: '#F2EEFC', ic: 'box' },
  { id: 'sharps', n: 'Sharps bin · 1 litre', d: 'Safe needle disposal', p: 6, bg: '#FEF4E6', ic: 'shield' },
  { id: 'protein', n: 'High-protein shake', d: '14 servings', p: 24, bg: '#F5EFE6', ic: 'layers' },
  { id: 'multi', n: 'Daily multivitamin', d: '90 tablets', p: 12, bg: '#E6F4EE', ic: 'pill' },
  { id: 'fibre', n: 'Gentle fibre supplement', d: '30-day supply', p: 11, bg: '#F2F4F7', ic: 'tag' },
  { id: 'tape', n: 'Body tape measure', d: 'Track waist & hips', p: 4, bg: '#FDF2E9', ic: 'list' },
];
const UPS = { scale: ['tape', 'bpm'], bpm: ['scale'], case: ['sharps'], sharps: ['case'], protein: ['multi', 'fibre'], multi: ['fibre'], fibre: ['multi'], tape: ['scale'] };
const pimg = (p, size = 44) => `<span style="width:${size}px;height:${size}px;border-radius:10px;background:${p.bg};display:grid;place-items:center;flex:none">${icon(p.ic).replace('<svg', `<svg style="width:${size / 2}px;height:${size / 2}px;stroke:#1F6B5A;fill:none;stroke-width:1.7"`)}</span>`;
V.shop = () => `${al('info', '<b>Non-prescription items only.</b> Prescription treatments are never sold here. They\'re only supplied after a clinical assessment.')}
  <div class="row g4 keep2">${SHOP.map(p => `<section class="card"><div style="aspect-ratio:4/3;background:${p.bg};display:grid;place-items:center;border-radius:14px 14px 0 0">${icon(p.ic).replace('<svg', '<svg style="width:46px;height:46px;stroke:#1F6B5A;fill:none;stroke-width:1.4"')}</div><div class="card__b"><b>${p.n}</b><p class="small muted">${p.d}</p><div class="between mt"><span class="strong num">${gbp(p.p)}</span>${btn('Add', 'add', 'b--sm b--p', `data-v="${p.id}"`)}</div></div></section>`).join('')}</div>`;
function cartHtml() {
  const FREE = 40, items = S.cart.map(c => ({ ...SHOP.find(p => p.id === c.id), q: c.q })), sub = items.reduce((a, i) => a + i.p * i.q, 0);
  const cr = S.useCredit ? Math.min(S.credit, sub) : 0, del = !items.length || sub >= FREE ? 0 : 3.95, n = S.cart.reduce((a, c) => a + c.q, 0);
  const inC = new Set(S.cart.map(c => c.id));
  let ups = [...new Set(S.cart.flatMap(c => UPS[c.id] || []))].filter(i => !inC.has(i));
  ['scale', 'bpm', 'multi', 'protein'].forEach(i => { if (ups.length < 3 && !inC.has(i) && !ups.includes(i)) ups.push(i); });
  return `<div class="modal__h"><h3>Your basket (${n})</h3><button class="x" data-act="cart-close" aria-label="Close">✕</button></div>
  <div style="padding:14px 20px;border-bottom:1px solid var(--line-2)"><p class="small">${!n ? 'Free tracked delivery on orders over £40' : sub >= FREE ? '🎉 You\'ve unlocked <b>free tracked delivery</b>' : `Add <b>${gbp(FREE - sub)}</b> more for <b>free tracked delivery</b>`}</p><div class="mt">${prog(sub / FREE * 100)}</div></div>
  <div style="flex:1;overflow:auto;padding:4px 20px">${items.length ? items.map(i => `<div class="between" style="padding:14px 0;border-bottom:1px solid var(--line-2);flex-wrap:nowrap"><div class="flex" style="flex-wrap:nowrap">${pimg(i, 52)}<div><b class="small">${i.n}</b><div class="flex mt" style="gap:4px">${btn('−', 'q', 'b--sm', `data-v="${i.id}" data-d="-1" aria-label="Decrease"`)}<span class="num strong" style="min-width:20px;text-align:center">${i.q}</span>${btn('+', 'q', 'b--sm', `data-v="${i.id}" data-d="1" aria-label="Increase"`)}</div></div></div><span class="strong num">${gbp(i.p * i.q)}</span></div>`).join('') : '<p class="empty">Your basket is empty.</p>'}</div>
  <div style="padding:14px 20px;background:var(--soft);border-top:1px solid var(--line-2)"><p class="lbl" style="margin-bottom:8px">${items.length ? 'Pairs well with your basket' : 'Popular with patients'}</p><div class="stack" style="gap:8px">${ups.map(id => { const p = SHOP.find(s => s.id === id); return `<div class="between" style="flex-wrap:nowrap"><div class="flex" style="flex-wrap:nowrap">${pimg(p, 36)}<span class="small">${p.n} · <b class="num">${gbp(p.p)}</b></span></div>${btn('+ Add', 'add-up', 'b--sm', `data-v="${p.id}"`)}</div>`; }).join('')}</div></div>
  ${items.length ? `<div style="padding:16px 20px;border-top:1px solid var(--line)"><label class="chk" style="margin-bottom:10px"><input type="checkbox" data-chg="use-credit" ${S.useCredit ? 'checked' : ''}> Use store credit (${gbp(S.credit)} available)</label>
    <div class="between small"><span>Subtotal</span><span class="num">${gbp(sub)}</span></div>${cr ? `<div class="between small up"><span>Store credit</span><span class="num">−${gbp(cr)}</span></div>` : ''}<div class="between small"><span>Tracked delivery</span><span class="num">${del ? gbp(del) : 'Free'}</span></div>
    <div class="between mt" style="font-size:17px;font-weight:600"><span>Total</span><span class="num">${gbp(sub - cr + del)}</span></div>${btn('Secure checkout →', 'checkout', 'b--p b--lg b--w mt')}<p class="xs muted mt" style="text-align:center">🔒 Secure payment · discreet packaging · 30-day returns</p></div>` : ''}`;
}
function openCart() { let d = $('#cartD'); if (!d) { d = document.createElement('aside'); d.id = 'cartD'; d.setAttribute('aria-label', 'Basket'); d.style.cssText = 'position:fixed;top:0;right:0;bottom:0;width:min(420px,100%);background:#fff;z-index:95;display:flex;flex-direction:column;box-shadow:-20px 0 50px -20px rgba(15,31,28,.35);transform:translateX(105%);transition:transform .4s cubic-bezier(.2,.8,.2,1)'; document.body.appendChild(d); const s = document.createElement('div'); s.className = 'scrim'; s.id = 'cartS'; s.hidden = true; s.addEventListener('click', closeCart); document.body.appendChild(s); }
  d.innerHTML = cartHtml(); const s = $('#cartS'); s.hidden = false; requestAnimationFrame(() => { s.classList.add('is-on'); d.style.transform = 'none'; }); }
function closeCart() { const d = $('#cartD'), s = $('#cartS'); if (!d) return; d.style.transform = 'translateX(105%)'; s.classList.remove('is-on'); setTimeout(() => { s.hidden = true; }, 300); }
function refreshCart() { const d = $('#cartD'); if (d) d.innerHTML = cartHtml(); const b = $('#bagN'); if (b) b.textContent = S.cart.reduce((a, c) => a + c.q, 0); }
function addCart(id) { const l = S.cart.find(c => c.id === id); l ? l.q++ : S.cart.push({ id, q: 1 }); refreshCart(); }

/* ---------------- after hooks (partial updates) ---------------- */
function refreshAssessment() {
  if (S.step !== 2) return;
  const a = S.ans, h = +a.h, w = +a.w, b = h > 120 && w > 30 ? bmiOf(w, h) : null;
  const bb = $('#bmiBox'); if (bb) bb.innerHTML = b ? `Your BMI is <b>${b.toFixed(1)}</b> (${b < 25 ? 'healthy' : b < 30 ? 'overweight' : b < 40 ? 'obese' : 'severely obese'} range)` : 'BMI is calculated automatically';
  const show = { comorb: b && b >= 27 && b < 30, prevD: a.prev === 'yes' };
  $$('[data-show]').forEach(el => { el.hidden = !show[el.dataset.show]; });
  const e = evaluate(); const l = $('#light'); if (l) l.innerHTML = lightCard(e);
  const t = $('#toReview'); if (t) t.disabled = !(e.complete || e.level === 'red');
}

/* ---------------- actions ---------------- */
const A = {
  svc: el => { S.svc = el.dataset.v; S.ans = {}; S.meds = []; S.step = 1; render(); },
  step: el => { S.step = +el.dataset.v; render(); },
  reset: () => { S.step = 0; S.svc = null; S.ans = {}; S.meds = []; render(); },
  gpq: el => { S.gpQ = el.value; S.gp = ''; const m = S.gpQ.length > 1 ? GPS.filter(g => g.toLowerCase().includes(S.gpQ.toLowerCase())) : []; $('#gpSug').innerHTML = m.length ? `<div class="sug">${m.map(g => `<button data-act="gp" data-v="${esc(g)}">${g}</button>`).join('')}</div>` : ''; },
  gp: el => { S.gp = el.dataset.v; S.gpQ = ''; render(); toast('GP practice selected'); },
  idv: () => { S.idv = 1; render(); setTimeout(() => { S.idv = 2; if (RM.cur === 'consult') render(); toast('Identity verified · not on blacklist'); }, 1300); },
  sms: () => { S.sms = 1; render(); toast('SMS code sent to 07700 900123 (demo code 482913)'); },
  'sms-ok': () => { S.sms = 2; render(); toast('Mobile number verified'); },
  ans: el => { S.ans[el.dataset.k] = el.dataset.v; $$(`[data-act="ans"][data-k="${el.dataset.k}"]`).forEach(b => b.classList.toggle('is-on', b === el)); refreshAssessment(); },
  multi: el => { const k = el.dataset.k, v = el.dataset.v; let arr = S.ans[k] || []; if (v === 'None') arr = arr.includes('None') ? [] : ['None']; else { arr = arr.filter(x => x !== 'None'); arr = arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v]; } S.ans[k] = arr; $$(`[data-act="multi"][data-k="${k}"]`).forEach(b => b.classList.toggle('is-on', arr.includes(b.dataset.v))); refreshAssessment(); },
  num: el => { S.ans[el.dataset.k] = el.value; refreshAssessment(); },
  sel: el => { S.ans[el.dataset.k] = el.value; refreshAssessment(); },
  medq: el => { S.medQ = el.value; const m = S.medQ.length > 1 ? Object.keys(MEDS).filter(x => x.toLowerCase().includes(S.medQ.toLowerCase()) && !S.meds.includes(x)) : []; $('#medSug').innerHTML = m.length ? `<div class="sug">${m.map(x => `<button data-act="med-add" data-v="${x}">${x}</button>`).join('')}</div>` : ''; },
  'med-add': el => { S.meds.push(el.dataset.v); S.medQ = ''; render(); refreshAssessment(); const m = MEDS[el.dataset.v]; if (m && m[S.svc]) toast('Incompatibility check: ' + m[S.svc]); },
  'med-rm': el => { S.meds = S.meds.filter(m => m !== el.dataset.v); render(); refreshAssessment(); },
  submit: () => { S.step = 4; S.orders.unshift({ id: 'RM-10441', d: today(), item: S.svc === 'cannabis' ? 'Medicinal cannabis · new assessment' : 'Weight-loss plan · new assessment', total: 0, st: 0, trk: 'Booked after dispensing', courier: 'Royal Mail Tracked 24' }); S.orderSel = 'RM-10441'; render(); toast('Assessment submitted. Confirmation sent by email & SMS'); },
  reading: () => {
    const w = +$('#nw').value, s = +$('#ns').value, d = +$('#nd').value;
    if (!w && !(s && d)) return toast('Enter a weight and/or blood pressure');
    if (w) S.wt.push(w); if (s && d) S.bp.push([s, d]); else S.bp.push(S.bp[S.bp.length - 1]);
    if (!w) S.wt.push(S.wt[S.wt.length - 1]);
    render(); toast(s >= 140 || d >= 90 ? 'Saved. Your BP is above target, so your clinician has been alerted' : 'Reading saved and shared with your clinician');
  },
  video: () => videoModal('Dr R. Hughes', 'You'),
  day: el => { S.apptDay = el.dataset.v; S.apptSlot = null; render(); },
  slot: el => { S.apptSlot = el.dataset.v; render(); },
  book: () => { S.appts.push({ d: S.apptDay, t: S.apptSlot, w: 'Dr R. Hughes', k: 'Follow-up consultation', st: 'Booked' }); S.apptSlot = null; render(); toast('Booked. Confirmation sent by email & SMS'); },
  order: el => { S.orderSel = el.dataset.v; render(); },
  'next-step': () => { const o = S.orders.find(x => x.id === S.orderSel); if (o.st < 7) o.st++; render(); toast(ORDER_STEPS[o.st][0] + '. SMS sent'); },
  refund: () => modal('Request a refund', `<div class="f"><label>Reason</label><select class="inp" id="rr"><option>Item damaged</option><option>Item not as described</option><option>Changed my mind (unopened)</option></select></div><div class="f"><label>Details</label><textarea class="inp" rows="3" placeholder="Tell us what happened"></textarea></div>`, btn('Cancel', 'modal-close') + btn('Send request', 'refund-send', 'b--p')),
  'refund-send': () => { S.orders.find(x => x.id === S.orderSel).refund = 'requested'; closeModal(); render(); toast('Refund request sent to the pharmacy team'); },
  'rx-view': el => modal('Prescription ' + el.dataset.v, `<div class="label"><div class="label__t"><span>PRIVATE PRESCRIPTION</span><span>${el.dataset.v}</span></div>Patient: <b>Alex Morgan</b> · DOB 12/04/1988<br>14 Mill Lane, Manchester M15 4AB<br><br><b>${WL.tz5} solution for injection</b><br>Quantity: 4 pre-filled pens (28 days)<br>Directions: inject ONE dose ONCE weekly<br><br>Prescriber: Dr R. Hughes · Independent prescriber<br>GPhC No. 2219xxx<div class="label__w"><svg viewBox="0 0 200 40" style="width:160px;height:32px"><path d="M5 30c20-25 30-25 35-5s15-20 25-10 10 20 25 5 20-15 30-5 20 10 40-5" fill="none" stroke="#0F1F1C" stroke-width="2"/></svg><br>Digitally signed · 01 Dec 2026 09:14</div></div>`),
  sub: el => { const v = el.dataset.v; if (v === 'skip') { S.sub.skip = true; toast('Next month skipped. You won\'t be charged on 30 Dec'); } else { S.sub.st = v; toast(`Plan ${v === 'Active' ? 'resumed' : v.toLowerCase()}. Confirmation emailed`); } render(); },
  copy: () => { try { navigator.clipboard.writeText('https://russellsmedical.co.uk/r/ALEX15'); } catch (e) {} toast('Referral link copied'); },
  invite: () => { const e = $('#refEmail').value || 'friend@example.com'; S.refs.unshift([e, today(), 'Invited', '—']); render(); toast('Invitation sent to ' + e); },
  thread: el => { S.th = el.dataset.v; if (RM.cur !== 'msgs') location.hash = '/msgs'; else render(); },
  send: () => { const i = $('#msgIn'); if (!i.value.trim()) return; S.threads[S.th].m.push(['me', i.value.trim(), today() + ' ' + now()]); render(); const t = $('#thread'); t.scrollTop = t.scrollHeight; $('#msgIn').focus(); setTimeout(() => { S.threads[S.th].m.push(['them', 'Thanks Alex, we\'ve received your message and will reply shortly.', today() + ' ' + now()]); if (RM.cur === 'msgs') { render(); const t2 = $('#thread'); t2.scrollTop = t2.scrollHeight; } }, 1400); },
  upload: () => { S.docs.unshift(['Prescription letter.pdf', 'Uploaded by you', today()]); render(); toast('Uploaded and encrypted'); },
  add: el => { addCart(el.dataset.v); openCart(); },
  'add-up': el => { addCart(el.dataset.v); toast('Added to basket'); },
  q: el => { const l = S.cart.find(c => c.id === el.dataset.v); if (l) { l.q += +el.dataset.d; if (l.q <= 0) S.cart = S.cart.filter(c => c !== l); } refreshCart(); },
  'use-credit': el => { S.useCredit = el.checked; refreshCart(); },
  'cart-open': () => openCart(),
  'cart-close': () => closeCart(),
  checkout: () => toast('Secure checkout opens via the payment gateway (demo)'),
  search: el => toast(`Searching your account for "${el.value}" (demo)`),
};

RM.boot({
  role: 'patient', portal: 'Patient account', search: 'Search orders, messages…',
  user: { i: 'AM', n: 'Alex Morgan', r: 'Patient · RM-PT-20512' },
  headerExtra: `<button class="icon-b" data-act="cart-open" aria-label="Basket">${icon('cart')}<i id="bagN" style="background:var(--brand)">0</i></button>`,
  notifs: 3, notifList: [['Your order RM-10430 is out for delivery', 'Today 07:55'], ['New message from Dr R. Hughes', '28 Nov'], ['Review appointment reminder: Tue 09 Dec 10:30', '02 Dec']],
  nav: [
    { g: 'My care', items: [{ id: 'dash', t: 'Dashboard', ic: 'home' }, { id: 'consult', t: 'Start a consultation', ic: 'clip' }, { id: 'progress', t: 'My progress', ic: 'chart' }, { id: 'appts', t: 'Appointments', ic: 'video' }] },
    { g: 'Treatment', items: [{ id: 'orders', t: 'Orders & tracking', ic: 'truck' }, { id: 'rx', t: 'Prescriptions', ic: 'pill' }, { id: 'sub', t: 'Subscription', ic: 'repeat' }] },
    { g: 'Account', items: [{ id: 'rewards', t: 'Rewards & referrals', ic: 'gift' }, { id: 'msgs', t: 'Messages', ic: 'chat', cnt: 1 }, { id: 'docs', t: 'Documents & ID', ic: 'file' }, { id: 'shop', t: 'Health shop', ic: 'cart' }] },
  ],
  guides: {
    dash: ['The patient\'s home after signing in. It shows their next steps, latest order, verification status and quick links.', ['Patient registration & dashboard', 'Customer follow-up notifications']],
    consult: ['Walk through the full patient journey. Choose a service, verify ID and mobile, look up a GP, then answer the medical questions. Try BMI 27–29.9, a "Yes" answer or adding "Warfarin" to see the traffic light change.', ['Online medical assessments', 'Identity verification (AgeChecked / LexisNexis)', 'Email & SMS verification', 'GP lookup', 'Conditional questions', 'Traffic-light assessment', 'Clinical blockers', 'BMI calculator', 'Medication & condition lookup', 'Incompatible medication checks', 'Previous medication history']],
    progress: ['The weight-loss patient logs weight and blood pressure. Charts update instantly and high BP alerts the clinician.', ['Weight-loss tracking', 'BMI & blood pressure recording', 'Treatment management', 'Digital medical card']],
    appts: ['Join a video consultation or book a follow-up by picking a day and time.', ['Online video consultations (Wisebee)', 'Appointment scheduling', 'Follow-up consultations']],
    orders: ['Click any order to follow it through every stage, from assessment to delivery. Use "Simulate next step" to move it along, or request a refund.', ['Order tracking', 'Courier integration', 'Refund requests', 'Two-level pharmacy checks (patient view)']],
    rx: ['Every prescription the patient has received, each digitally signed. Click View to see one.', ['Prescription management', 'Digital prescriber signature']],
    sub: ['The patient manages their monthly plan: skip, pause, resume or cancel. Payments are only taken after a clinical check-in.', ['Recurring payments', 'Subscription management', 'Payment scheduling', 'Cancellation & renewal']],
    rewards: ['Store credit balance, lifetime totals, referral link sharing and referral status.', ['Refer-a-friend links & email invites', 'Referral tracking', 'Loyalty store credit', 'Lifetime earned & redeemed']],
    msgs: ['Secure conversations with the care team and pharmacy. Type a message and press Send.', ['Secure patient–clinician communication', 'Centralised messaging']],
    docs: ['Encrypted documents and the result of the identity check. Try uploading a file.', ['Patient document & file storage', 'Patient identification & verification']],
    shop: ['Non-prescription essentials. Add an item to open the premium side cart with upsells, a free-delivery bar and store credit.', ['Basket builder', 'Payment gateway checkout', 'Store credit redemption']],
  },
  views: V,
  after: { consult: refreshAssessment },
  actions: A,
  onEsc: closeCart,
});
})();
