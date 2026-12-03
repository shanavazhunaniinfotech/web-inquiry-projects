/* Russell's Medical — Clinician portal concept */
(function () {
const { $, $$, esc, gbp, today, now, icon, badge, dot, tl3, btn, stat, card, table, kv, al, tabs, seg, prog, line, legend, toast, modal, closeModal, videoModal, render } = RM;

const MEDS = {
  tz25: { n: 'Tirzepatide 2.5mg', pack: '4 pre-filled pens', max: 1, every: 28, step: 'tz5' },
  tz5: { n: 'Tirzepatide 5mg', pack: '4 pre-filled pens', max: 1, every: 28, step: 'tz75', minPrev: 'tz25' },
  tz75: { n: 'Tirzepatide 7.5mg', pack: '4 pre-filled pens', max: 1, every: 28, minPrev: 'tz5' },
  sm05: { n: 'Semaglutide 0.5mg', pack: '1 pen (4 doses)', max: 1, every: 28 },
};
const S = {
  aSel: 'A-301', pSel: 'james', pTab: 'overview', fuF: 'due',
  assess: [
    { id: 'A-301', pt: 'Lucy Reid', age: 36, svc: 'Weight loss', light: 'green', sub: 'Today 08:14', bmi: 33.9, h: 165, w: 92.3, bp: '118/76', ans: [['Pregnant / breastfeeding', 'No'], ['Pancreatitis history', 'No'], ['MTC / MEN2 history', 'No'], ['Previous weight-loss medication', 'No'], ['Weight-related conditions', '—']], meds: ['Combined oral contraceptive'], flags: [['warn', 'Combined oral contraceptive: advise on reduced absorption for 4 weeks after starting and after each dose increase.']], st: 'New' },
    { id: 'A-300', pt: 'Tom Hale', age: 52, svc: 'Weight loss', light: 'amber', sub: 'Today 07:40', bmi: 28.6, h: 180, w: 92.7, bp: '146/92', ans: [['Pregnant / breastfeeding', 'N/A'], ['Pancreatitis history', 'No'], ['MTC / MEN2 history', 'No'], ['Previous weight-loss medication', 'Yes · semaglutide 0.5mg, stopped Aug 2026'], ['Weight-related conditions', 'Type 2 diabetes, high blood pressure']], meds: ['Gliclazide 80mg', 'Ramipril 5mg'], flags: [['warn', 'BMI 28.6 with type 2 diabetes: eligible at 27+ with a comorbidity.'], ['warn', 'Gliclazide: hypoglycaemia risk. Consider dose review with the GP.'], ['warn', 'BP 146/92 is raised: recheck before prescribing.']], st: 'New' },
    { id: 'A-298', pt: 'Nina Patel', age: 29, svc: 'Weight loss', light: 'red', sub: 'Yesterday', bmi: 26.1, h: 168, w: 73.6, bp: '120/78', ans: [['Pregnant / breastfeeding', 'Planning pregnancy'], ['Pancreatitis history', 'No'], ['MTC / MEN2 history', 'No'], ['Previous weight-loss medication', 'No'], ['Weight-related conditions', 'None']], meds: [], flags: [['bad', 'BMI 26.1 is below the threshold of 27.'], ['bad', 'Planning pregnancy: clinical blocker.']], st: 'New' },
  ],
  pts: {
    james: { n: 'James Okafor', age: 47, h: 178, start: 112.4, id: 'RM-PT-20418', w: [112.4, 111.2, 110.1, 109.5, 108.2, 107.6, 106.9, 106.1], bp: [[138, 88], [136, 86], [139, 89], [137, 87], [135, 86], [140, 90], [141, 90], [142, 91]], dose: [['04 Oct', 'tz25', 'Completed'], ['01 Nov', 'tz5', 'Active']], flags: [['warn', 'BP trending up over the last 3 readings']], next: '09 Dec · 10:30', ev: [['28 Nov', 'BP 142/91 logged by patient', 'Reading'], ['01 Nov', 'Dose increased to 5mg (Dr R. Hughes)', 'Prescribing'], ['04 Oct', 'Treatment started after video consultation', 'Consultation'], ['03 Oct', 'Assessment approved · green', 'Assessment']], docs: ['Photo ID (verified)', 'GP summary record', 'Consent form v3'], cond: 'Hypertension', meds: 'Ramipril 5mg', allergy: 'Penicillin' },
    mark: { n: 'Mark Davies', age: 54, h: 183, start: 121.0, id: 'RM-PT-20377', w: [121, 119.4, 118.1, 116.9, 116, 114.8, 113.9, 112.7, 111.8, 110.6], bp: [[132, 84], [130, 82], [129, 82], [128, 80], [127, 80], [126, 79], [126, 80], [125, 78], [124, 78], [123, 77]], dose: [['20 Sep', 'sm05', 'Active']], flags: [], next: '11 Dec · 14:00', ev: [['26 Nov', 'Weight 110.6kg (smart scale sync)', 'Reading'], ['18 Oct', 'Monthly review: continue', 'Consultation'], ['20 Sep', 'Treatment started', 'Prescribing']], docs: ['Photo ID (verified)', 'HbA1c result Oct 2026'], cond: 'Type 2 diabetes', meds: 'Metformin 500mg', allergy: 'None' },
    lucy: { n: 'Lucy Reid', age: 36, h: 165, start: 92.3, id: 'RM-PT-20455', w: [92.3, 91.6, 90.8, 90.5], bp: [[118, 76], [120, 77], [117, 75], [118, 76]], dose: [['08 Nov', 'tz25', 'Active']], flags: [['warn', 'Takes the combined oral contraceptive: absorption advice given']], next: '06 Dec · 09:15', ev: [['29 Nov', 'Reported mild nausea, managed with advice', 'Message'], ['08 Nov', 'Treatment started', 'Prescribing']], docs: ['Photo ID (verified)'], cond: '—', meds: 'Combined oral contraceptive', allergy: 'None' },
  },
  appts: [
    ['09:15', 'Lucy Reid', 'Monthly review', 'video', 'Waiting'], ['10:30', 'James Okafor', 'Monthly review · BP check', 'video', 'Booked'], ['11:30', 'Tom Hale', 'New patient consultation', 'video', 'Booked'], ['14:00', 'Mark Davies', 'Monthly review', 'phone', 'Booked'], ['15:30', 'Admin time', 'Sign repeat prescriptions', '', ''],
  ],
  fu: [
    { pt: 'James Okafor', k: 'Monthly check-in', due: 'Today', st: 'due', note: 'BP raised' }, { pt: 'Mark Davies', k: 'Monthly check-in', due: 'Tomorrow', st: 'due' }, { pt: 'Lucy Reid', k: '4-week review', due: '06 Dec', st: 'due' },
    { pt: 'Sophie Ward', k: 'Monthly check-in', due: '2 days ago', st: 'overdue', note: 'No reading logged' }, { pt: 'Ryan Moss', k: '3-month review', due: '5 days ago', st: 'overdue' },
    { pt: 'Ella Grant', k: 'Monthly check-in', due: '01 Dec', st: 'done' },
  ],
  rx: { pt: 'james', med: 'tz5', qty: 1, dir: 'Inject ONE dose ONCE weekly under the skin, on the same day each week.', signed: false, pin: '' },
  issued: [],
};
const bmiOf = (w, h) => w / Math.pow(h / 100, 2);

const V = {};
V.today = () => `<div class="row g4">${stat("Today's appointments", S.appts.filter(a => a[1] !== 'Admin time').length, 'Video & phone')}${stat('Assessments to review', S.assess.filter(a => a.st === 'New').length, '1 red · 1 amber', 'down')}${stat('Follow-ups due', S.fu.filter(f => f.st !== 'done').length, '2 overdue', 'down')}${stat('Flagged patients', Object.values(S.pts).filter(p => p.flags.length).length, 'Need attention')}</div>
  <div class="row g21">
    ${card('Schedule · Wed 03 Dec', table(['Time', 'Patient', 'Reason', 'Type', ''], S.appts.map(a => [`<b>${a[0]}</b>`, a[1], a[2], a[3] ? badge(a[3] === 'video' ? 'Video' : 'Phone', 'info') : '', a[3] === 'video' ? btn(a[4] === 'Waiting' ? 'Join now · patient waiting' : 'Start video', 'video', 'b--sm ' + (a[4] === 'Waiting' ? 'b--p' : ''), `data-v="${a[1]}"`) : a[3] ? btn('Call', 'toast', 'b--sm', 'data-v="Calling via secure line (demo)"') : btn('Open', 'go', 'b--sm', 'data-v="prescribe"')])), { flush: true })}
    ${card('Needs your attention', `${al('bad', '<b>A-298 Nina Patel</b>: red result, blocker found. <a class="link" href="#/assess">Review</a>')}${al('warn', '<b>James Okafor</b>: BP trending up. Dose increase is blocked until BP is reviewed.')}${al('warn', '<b>2 follow-ups overdue</b>. <a class="link" href="#/fu">View</a>')}`)}
  </div>`;

V.assess = () => {
  const a = S.assess.find(x => x.id === S.aSel) || S.assess[0];
  return `<div class="row g12">
    ${card('Assessments to review', table(['', 'Patient', 'Service', 'Submitted', 'Status'], S.assess.map(x => [tl3(x.light), `<b>${x.pt}</b>`, x.svc, x.sub, badge(x.st, x.st === 'New' ? 'info' : x.st === 'Approved' ? 'ok' : x.st === 'Declined' ? 'bad' : 'warn')]), { row: i => `class="clk ${S.assess[i].id === S.aSel ? 'is-sel' : ''}" data-act="asel" data-v="${S.assess[i].id}"` }) + `<div style="padding:12px 18px">${al('info', 'Medicinal cannabis assessments go to the partner clinic\'s specialists through the online doctor integration. Their prescriptions arrive in the pharmacy queue.')}</div>`, { flush: true })}
    <section class="card"><div class="card__h"><div class="flex">${tl3(a.light)}<div><h3>${a.id} · ${a.pt}, ${a.age}</h3><p>${a.svc} · submitted ${a.sub}</p></div></div>${badge(a.st, a.st === 'New' ? 'info' : 'ok')}</div><div class="card__b">
      <div class="row g3">${stat('BMI', a.bmi, `${a.h}cm · ${a.w}kg`)}${stat('Blood pressure', a.bp)}${stat('ID & GP', '✓', 'Verified · GP on file', 'up')}</div>
      <p class="lbl mt2">Answers</p><div class="mt">${kv(a.ans)}</div>
      <p class="lbl mt2">Current medicines</p><div class="chips mt">${a.meds.map(m => `<span class="chip">${m}</span>`).join('') || '<span class="muted small">None</span>'}</div>
      <p class="lbl mt2">Clinical checks</p><div class="mt">${a.flags.map(f => al(f[0], f[1])).join('') || al('ok', 'No concerns found')}</div>
      ${a.st === 'New' ? `<div class="flex mt2">${btn('Approve & prescribe', 'approve', 'b--p', a.light === 'red' ? 'disabled title="Blocked by a clinical blocker"' : '')}${btn('Request video consultation', 'req-video')}${btn('Ask for more information', 'req-info')}${btn('Decline', 'decline', 'b--danger')}</div>${a.light === 'red' ? `<p class="xs muted mt">Approval is disabled because a clinical blocker was found. Decline sends the patient a kind message advising them to see their GP.</p>` : ''}` : al('ok', `Outcome: <b>${a.st}</b> by Dr R. Hughes · ${a.when || today()}`)}
    </div></section>
  </div>`;
};

V.patients = () => {
  const p = S.pts[S.pSel], lw = p.w[p.w.length - 1], [sy, di] = p.bp[p.bp.length - 1], bmi = bmiOf(lw, p.h), hi = sy >= 140 || di >= 90;
  const cur = p.dose[p.dose.length - 1], m = MEDS[cur[1]];
  const tab = S.pTab;
  let body = '';
  if (tab === 'overview') body = `<div class="row g2"><div class="mcard"><small>Digital medical card</small><b>${p.n}</b><dl><dt>Patient ID</dt><dd>${p.id}</dd><dt>Age</dt><dd>${p.age}</dd><dt>Height</dt><dd>${p.h} cm</dd><dt>Treatment</dt><dd>${m.n} weekly</dd><dt>Allergies</dt><dd>${p.allergy}</dd><dt>Next review</dt><dd>${p.next}</dd></dl></div>
    <div class="stack">${p.flags.map(f => al(f[0], '<b>Alert:</b> ' + f[1])).join('') || al('ok', 'No active flags')}${kv([['Conditions', p.cond], ['Other medicines', p.meds], ['Start weight', p.start + ' kg'], ['Current weight', lw.toFixed(1) + ' kg'], ['BMI', bmi.toFixed(1)], ['Latest BP', `${sy}/${di}`]])}</div></div>`;
  if (tab === 'progress') body = `<div class="row g2"><div>${line([{ points: p.w, color: '#1F6B5A' }], p.w.map((_, i) => 'W' + (i + 1)), { unit: ' kg', label: 'Weight' })}<p class="xs muted">Weight (kg)</p></div><div>${line([{ points: p.bp.map(x => x[0]), color: '#C0362C' }, { points: p.bp.map(x => x[1]), color: '#1E5FAF' }], p.bp.map((_, i) => 'W' + (i + 1)), { lines: [{ v: 140, t: '140', color: '#C0362C' }], area: false, label: 'BP' })}${legend([['Systolic', '#C0362C'], ['Diastolic', '#1E5FAF']])}</div></div>
    <div class="f3 mt2" style="align-items:end"><div class="f"><label>Weight (kg)</label><input class="inp" id="cw" type="number" step="0.1" placeholder="${(lw - .6).toFixed(1)}"></div><div class="f"><label>Systolic</label><input class="inp" id="cs" type="number" placeholder="${sy}"></div><div class="f"><label>Diastolic</label><input class="inp" id="cd" type="number" placeholder="${di}"></div></div>${btn('Add reading to record', 'reading', 'b--p')}`;
  if (tab === 'treat') body = `${table(['Started', 'Medicine', 'Pack', 'Status'], p.dose.map(d => [d[0], `<b>${MEDS[d[1]].n}</b> weekly`, MEDS[d[1]].pack, badge(d[2], d[2] === 'Active' ? 'ok' : '')]))}
    ${hi ? al('warn', 'Dose increase is <b>blocked</b> while BP is at or above 140/90. Review BP first.') : ''}<div class="flex mt">${btn(m.step ? `Increase dose to ${MEDS[m.step].n}` : 'Maximum dose in this plan', 'stepup', 'b--p', hi || !m.step ? 'disabled' : '')}${btn('Continue current dose', 'cont')}${btn('Pause treatment', 'pause-tx', 'b--danger')}</div>`;
  if (tab === 'events') body = `${table(['Date', 'Event', 'Type'], p.ev.map(e => [e[0], e[1], badge(e[2], e[2] === 'Prescribing' ? 'cd' : e[2] === 'Reading' ? 'info' : '')]))}<div class="flex mt"><input class="inp" id="evIn" placeholder="Add a clinical note to the event log" style="flex:1">${btn('Add note', 'ev', 'b--p')}</div>`;
  if (tab === 'docs') body = `<ul class="lst">${p.docs.map(d => `<li><span>${icon('file').replace('<svg', '<svg style="width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:1.8;vertical-align:-3px;margin-right:6px"')}${d}</span>${btn('Open', 'toast', 'b--sm', `data-v="Opens ${d} (encrypted, demo)"`)}</li>`).join('')}</ul><div class="drop mt">Drag a file here to add it to ${p.n}'s record, or ${btn('Upload', 'upload', 'b--sm b--p')}</div>`;
  return `<div class="row g12">${card('My patients', table(['Patient', 'Next review', ''], Object.entries(S.pts).map(([k, x]) => [`<div class="tcell"><b>${x.n}</b><small>${MEDS[x.dose[x.dose.length - 1][1]].n}</small></div>`, `<span class="small">${x.next}</span>`, x.flags.length ? dot('amber') : dot('green')]), { row: i => `class="clk ${Object.keys(S.pts)[i] === S.pSel ? 'is-sel' : ''}" data-act="psel" data-v="${Object.keys(S.pts)[i]}"` }), { flush: true })}
    <section class="card"><div class="card__h"><div class="flex"><span class="av av--lg">${p.n.split(' ').map(x => x[0]).join('')}</span><div><h3 style="font-size:17px">${p.n}</h3><p>${p.id} · ${p.age} · −${(p.start - lw).toFixed(1)} kg since start</p></div></div><div class="flex">${btn('Start video', 'video', 'b--sm', `data-v="${p.n}"`)}${btn('Prescribe', 'rx-for', 'b--sm b--p', `data-v="${S.pSel}"`)}</div></div>
    ${tabs([['overview', 'Overview'], ['progress', 'Weight & BP'], ['treat', 'Treatment'], ['events', 'Event log'], ['docs', 'Documents']], tab, 'ptab')}<div class="card__b">${body}</div></section></div>`;
};

V.fu = () => {
  const list = S.fu.filter(f => f.st === S.fuF);
  return card('Follow-ups', `<div style="padding:14px 18px">${RM.seg([['due', `Due (${S.fu.filter(f => f.st === 'due').length})`], ['overdue', `Overdue (${S.fu.filter(f => f.st === 'overdue').length})`], ['done', 'Completed']], S.fuF, 'fuf')}</div>` +
    table(['Patient', 'Follow-up', 'Due', 'Note', ''], list.map(f => [`<b>${f.pt}</b>`, f.k, f.st === 'overdue' ? badge(f.due, 'bad') : f.due, f.note ? badge(f.note, 'warn') : '', f.st === 'done' ? badge('✓ Completed', 'ok') : `<div class="flex">${btn('Send reminder', 'remind', 'b--sm', `data-v="${f.pt}"`)}${btn('Review & complete', 'fu-done', 'b--sm b--p', `data-v="${f.pt}"`)}</div>`]), { empty: 'Nothing here' }) +
    `<div style="padding:14px 18px">${al('info', 'Reminders go out automatically by email, then SMS if there\'s no reply. Patients without a check-in can\'t receive their next order.')}</div>`, { flush: true });
};

V.prescribe = () => {
  const r = S.rx, p = S.pts[r.pt], m = MEDS[r.med], lw = p.w[p.w.length - 1], [sy, di] = p.bp[p.bp.length - 1];
  const curMed = p.dose[p.dose.length - 1][1];
  const checks = [
    [r.qty <= m.max, `Quantity within limit (max ${m.max} per ${m.every} days)`],
    [!m.minPrev || p.dose.some(d => d[1] === m.minPrev), m.minPrev ? `Dose escalation: patient has completed ${MEDS[m.minPrev].n}` : 'Starting dose is appropriate'],
    [!(sy >= 140 || di >= 90) || r.med === curMed, `Blood pressure ${sy}/${di}${sy >= 140 || di >= 90 ? ': dose increase blocked' : ': OK'}`],
    [true, 'No duplicate prescription in the last 28 days'],
    [!(p.meds.includes('contraceptive') && r.med.startsWith('tz')), p.meds.includes('contraceptive') && r.med.startsWith('tz') ? 'Contraceptive absorption advice must be given' : 'No incompatible medication found'],
  ];
  const ok = checks.every(c => c[0]) || (checks.filter(c => !c[0]).length === 1 && !checks[4][0]);
  return `<div class="row g32">${card('New prescription', `
    <div class="f2"><div class="f"><label>Patient</label><select class="inp" data-chg="rxpt">${Object.entries(S.pts).map(([k, x]) => `<option value="${k}" ${k === r.pt ? 'selected' : ''}>${x.n} · ${x.id}</option>`).join('')}</select></div>
    <div class="f"><label>Medicine</label><select class="inp" data-chg="rxmed">${Object.entries(MEDS).map(([k, x]) => `<option value="${k}" ${k === r.med ? 'selected' : ''}>${x.n}</option>`).join('')}</select></div></div>
    <div class="f2"><div class="f"><label>Quantity (packs)</label><input class="inp" type="number" min="1" value="${r.qty}" data-inp="rxqty"></div><div class="f"><label>Pack</label><input class="inp" value="${m.pack}" readonly></div></div>
    <div class="f"><label>Directions</label><textarea class="inp" rows="2" data-inp="rxdir">${esc(r.dir)}</textarea></div>
    <p class="lbl">Prescribing restrictions (checked automatically)</p><ul class="lst small mt">${checks.map(c => `<li><span>${c[1]}</span>${c[0] ? badge('✓ Pass', 'ok') : badge('✕ ' + (c === checks[4] ? 'Advice needed' : 'Blocked'), c === checks[4] ? 'warn' : 'bad')}</li>`).join('')}</ul>
    <p class="lbl mt2">Digital signature</p><canvas class="sigpad mt" id="sig" width="600" height="140" aria-label="Signature pad"></canvas>
    <div class="between mt"><span class="xs muted">Draw your signature above, then enter your 4-digit PIN.</span>${btn('Clear', 'sig-clear', 'b--sm b--ghost')}</div>
    <div class="flex mt"><input class="inp" id="pin" type="password" inputmode="numeric" maxlength="4" placeholder="PIN (demo: 1234)" style="width:170px">${btn('Sign & issue prescription', 'issue', 'b--p', ok ? '' : 'disabled')}</div>
    ${ok ? '' : al('bad', 'This prescription can\'t be issued until the blocked checks are resolved.')}`)}
    <div class="stack">${card('Preview', `<div class="label"><div class="label__t"><span>PRIVATE PRESCRIPTION</span><span>${today()}</span></div>Patient: <b>${p.n}</b> · ${p.id}<br><br><b>${m.n}</b> · ${m.pack}<br>Quantity: ${r.qty}<br>${esc(r.dir)}<br><br>Prescriber: Dr R. Hughes · Independent prescriber<br>GPhC No. 2219xxx<div class="label__w">Signature: ${S.sigDone ? '✓ captured' : '— not yet signed'}</div></div>`)}
    ${card('Issued today', S.issued.length ? `<ul class="lst">${S.issued.map(x => `<li><span>${x[0]} · ${x[1]}</span>${badge('Sent to pharmacy', 'ok')}</li>`).join('')}</ul>` : '<p class="muted small">Nothing issued yet. Signed prescriptions go straight into the pharmacy\'s prescription register and review queue.</p>')}</div></div>`;
};

/* signature pad */
function sigPad() {
  const c = $('#sig'); if (!c) return; const x = c.getContext('2d'); let d = false;
  x.lineWidth = 2.4; x.lineCap = 'round'; x.strokeStyle = '#0F1F1C';
  const pos = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * c.width / r.width, (e.clientY - r.top) * c.height / r.height]; };
  c.addEventListener('pointerdown', e => { d = true; x.beginPath(); x.moveTo(...pos(e)); c.setPointerCapture(e.pointerId); });
  c.addEventListener('pointermove', e => { if (!d) return; x.lineTo(...pos(e)); x.stroke(); S.sigDraw = true; });
  c.addEventListener('pointerup', () => { d = false; });
}

const A = {
  video: el => videoModal('Dr R. Hughes', el.dataset.v || 'Patient'),
  asel: el => { S.aSel = el.dataset.v; render(); },
  approve: () => { const a = S.assess.find(x => x.id === S.aSel); a.st = 'Approved'; a.when = today() + ' ' + now(); S.rx.pt = a.pt === 'Lucy Reid' ? 'lucy' : 'james'; S.rx.med = 'tz25'; location.hash = '/prescribe'; toast('Assessment approved. Now sign the prescription'); },
  'req-video': () => { const a = S.assess.find(x => x.id === S.aSel); a.st = 'Video requested'; render(); toast(`Booking link sent to ${a.pt} by email & SMS`); },
  'req-info': () => modal('Ask for more information', `<div class="f"><label>Message to patient</label><textarea class="inp" rows="4">Hi, thanks for your assessment. Before we can continue, please send a recent blood pressure reading taken at your pharmacy or GP surgery.</textarea></div>`, btn('Cancel', 'modal-close') + btn('Send', 'req-info-ok', 'b--p')),
  'req-info-ok': () => { S.assess.find(x => x.id === S.aSel).st = 'Info requested'; closeModal(); render(); toast('Message sent. Assessment on hold'); },
  decline: () => modal('Decline assessment', `<div class="f"><label>Reason (shared with the patient)</label><select class="inp"><option>Not clinically suitable for online treatment</option><option>BMI below the threshold</option><option>Contraindication found</option></select></div>${al('info', 'The patient gets a kind explanation and is advised to speak to their GP. Any payment is refunded automatically.')}`, btn('Cancel', 'modal-close') + btn('Decline', 'decline-ok', 'b--danger')),
  'decline-ok': () => { S.assess.find(x => x.id === S.aSel).st = 'Declined'; closeModal(); render(); toast('Declined. Patient notified and refund triggered'); },
  psel: el => { S.pSel = el.dataset.v; render(); },
  ptab: el => { S.pTab = el.dataset.v; render(); },
  reading: () => { const p = S.pts[S.pSel], w = +$('#cw').value, s = +$('#cs').value, d = +$('#cd').value; if (!w && !(s && d)) return toast('Enter a weight and/or BP');
    p.w.push(w || p.w[p.w.length - 1]); p.bp.push(s && d ? [s, d] : p.bp[p.bp.length - 1]); p.ev.unshift([today(), `${w ? 'Weight ' + w + 'kg ' : ''}${s && d ? 'BP ' + s + '/' + d : ''} recorded by clinician`, 'Reading']);
    if (s >= 140 || d >= 90) { if (!p.flags.some(f => f[1].startsWith('BP'))) p.flags.unshift(['warn', `BP ${s}/${d} at or above 140/90`]); } else if (s && d) p.flags = p.flags.filter(f => !f[1].startsWith('BP'));
    render(); toast('Reading added to the clinical record'); },
  stepup: () => { const p = S.pts[S.pSel], cur = p.dose[p.dose.length - 1]; S.rx.pt = S.pSel; S.rx.med = MEDS[cur[1]].step; location.hash = '/prescribe'; toast('Dose increase: review and sign the new prescription'); },
  cont: () => { const p = S.pts[S.pSel]; p.ev.unshift([today(), 'Monthly review: continue current dose', 'Consultation']); render(); toast('Logged: continue current dose'); },
  'pause-tx': () => { const p = S.pts[S.pSel]; p.dose[p.dose.length - 1][2] = 'Paused'; p.ev.unshift([today(), 'Treatment paused by clinician', 'Prescribing']); render(); toast('Treatment paused. Subscription paused automatically'); },
  ev: () => { const v = $('#evIn').value.trim(); if (!v) return; S.pts[S.pSel].ev.unshift([today(), v, 'Note']); render(); },
  upload: () => { S.pts[S.pSel].docs.push('Clinic letter ' + today() + '.pdf'); render(); toast('Document uploaded to the record'); },
  'rx-for': el => { S.rx.pt = el.dataset.v; S.rx.med = S.pts[el.dataset.v].dose.slice(-1)[0][1]; location.hash = '/prescribe'; },
  fuf: el => { S.fuF = el.dataset.v; render(); },
  remind: el => toast(`Reminder sent to ${el.dataset.v} by email & SMS`),
  'fu-done': el => { S.fu.find(f => f.pt === el.dataset.v && f.st !== 'done').st = 'done'; render(); toast('Follow-up completed and logged'); },
  rxpt: el => { S.rx.pt = el.value; render(); }, rxmed: el => { S.rx.med = el.value; render(); },
  rxqty: el => { S.rx.qty = +el.value || 1; clearTimeout(S.t); S.t = setTimeout(render, 400); }, rxdir: el => { S.rx.dir = el.value; },
  'sig-clear': () => { S.sigDraw = false; S.sigDone = false; render(); },
  issue: () => { if (!S.sigDraw) return toast('Please draw your signature first'); if ($('#pin').value !== '1234') return toast('Enter your PIN (demo: 1234)');
    const p = S.pts[S.rx.pt], m = MEDS[S.rx.med]; S.sigDone = true; S.issued.unshift([p.n, m.n]);
    const cur = p.dose[p.dose.length - 1]; if (cur[1] !== S.rx.med) { cur[2] = 'Completed'; p.dose.push([today(), S.rx.med, 'Active']); }
    p.ev.unshift([today(), `Prescription signed: ${m.n} ×${S.rx.qty}`, 'Prescribing']); S.sigDraw = false; render(); toast('Signed and sent to the pharmacy register and review queue'); },
};

RM.boot({
  role: 'clinician', portal: 'Clinician portal', search: 'Search patients…',
  user: { i: 'RH', n: 'Dr R. Hughes', r: 'Independent prescriber' },
  notifList: [['Lucy Reid is waiting in the video room', '09:14'], ['New assessment A-301 submitted', '08:14'], ['James Okafor logged BP 142/91', '28 Nov']],
  nav: [
    { g: 'Today', items: [{ id: 'today', t: 'Schedule', ic: 'cal' }] },
    { g: 'Clinical', items: [{ id: 'assess', t: 'Assessments to review', ic: 'clip', cnt: () => S.assess.filter(a => a.st === 'New').length }, { id: 'patients', t: 'Patient records', ic: 'users' }, { id: 'fu', t: 'Follow-ups', ic: 'repeat', cnt: () => S.fu.filter(f => f.st === 'overdue').length, cntW: true }] },
    { g: 'Prescribing', items: [{ id: 'prescribe', t: 'Prescribe & sign', ic: 'sign' }] },
  ],
  guides: {
    today: ["The clinician's day: video and phone appointments, plus the items that need attention. Click \"Join now\" to open the white-labelled video room.", ['Clinician scheduling & appointments', 'Online video consultations (Wisebee)', 'Patient flags & alerts']],
    assess: ['Click an assessment to see answers, BMI, BP, medicines and automatic checks. Approve and prescribe a green one, or see how the red one is blocked.', ['Clinical assessment review', 'Traffic-light system', 'Clinical blockers', 'Incompatible medication checks', 'Previous medication history']],
    patients: ['Choose a patient, then use the tabs: medical card, weight & BP charts (add a reading), treatment records with a dose-increase blocker, event log and documents.', ['Extended patient health profiles', 'Clinical event logs', 'Treatment & medication records', 'Patient flags & alerts', 'Weight-loss tracking', 'Blood pressure monitoring', 'Digital medical cards', 'Patient document storage']],
    fu: ['Due and overdue check-ins. Send a reminder or complete the review.', ['Follow-up consultations', 'Ongoing patient monitoring', 'Patient follow-up management']],
    prescribe: ['Choose a patient and medicine. Prescribing limits are checked live. Draw a signature, enter PIN 1234 and issue: it goes straight to the pharmacy.', ['Digital prescriber signature', 'Prescribing restrictions', 'Medicine prescribing limits', 'Electronic private prescription register']],
  },
  views: V, actions: A,
  after: { prescribe: sigPad },
});
})();
