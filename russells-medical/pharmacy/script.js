/* Russell's Medical — Pharmacy portal concept */
(function () {
const { $, $$, esc, gbp, today, now, icon, badge, dot, btn, stat, card, table, kv, al, tabs, seg, sw, prog, hbar, line, bars, legend, toast, modal, closeModal, render } = RM;

const P = {
  flw20: { n: 'Cannabis flower T20:C<1 · 10g', type: 'CD', stock: 42, reorder: 15, limit: '60g / 30 days', unit: 'jar', price: 85, on: true },
  flw18: { n: 'Cannabis flower T18:C1 · 10g', type: 'CD', stock: 18, reorder: 10, limit: '60g / 30 days', unit: 'jar', price: 80, on: true },
  oil10: { n: 'Cannabis oil THC10:CBD10 · 30ml', type: 'CD', stock: 24, reorder: 8, limit: '2 bottles / 30 days', unit: 'bottle', price: 120, on: true },
  tz25: { n: 'Tirzepatide 2.5mg · 4 pens', type: 'POM', stock: 36, reorder: 12, limit: '1 pack / 28 days', unit: 'pack', price: 149, on: true, cold: true },
  tz5: { n: 'Tirzepatide 5mg · 4 pens', type: 'POM', stock: 28, reorder: 12, limit: '1 pack / 28 days', unit: 'pack', price: 179, on: true, cold: true },
  sm05: { n: 'Semaglutide 0.5mg · pen', type: 'POM', stock: 11, reorder: 15, limit: '1 pen / 28 days', unit: 'pen', price: 159, on: true, cold: true },
  scale: { n: 'Smart body-composition scale', type: 'GSL', stock: 64, reorder: 20, limit: '—', unit: 'unit', price: 39, on: true },
  bpm: { n: 'Blood pressure monitor', type: 'GSL', stock: 9, reorder: 10, limit: '—', unit: 'unit', price: 32, on: true },
};
const CDI = {
  flw20: [['02 Nov', 'Receipt', 'Licensed wholesaler · inv W-88231', '—', 50, 0, 'S. Patel'], ['05 Nov', 'Supply', 'K. Lewis · RM-10380', 'Dr A. Mensah', 0, 2, 'S. Patel / A. Khan'], ['12 Nov', 'Supply', 'D. Osei · RM-10391', 'Dr A. Mensah', 0, 3, 'S. Patel / A. Khan'], ['20 Nov', 'Supply', 'R. Ahmed · RM-10402', 'Dr L. Byrne', 0, 1, 'S. Patel / A. Khan'], ['27 Nov', 'Supply', 'T. Wright · RM-10410', 'Dr A. Mensah', 0, 2, 'S. Patel / A. Khan']],
  flw18: [['03 Nov', 'Receipt', 'Licensed wholesaler · inv W-88302', '—', 30, 0, 'S. Patel'], ['10 Nov', 'Supply', 'M. Green · RM-10388', 'Dr L. Byrne', 0, 6, 'S. Patel / A. Khan'], ['19 Nov', 'Supply', 'F. Ali · RM-10399', 'Dr A. Mensah', 0, 4, 'S. Patel / A. Khan'], ['26 Nov', 'Supply', 'J. Price · RM-10408', 'Dr L. Byrne', 0, 2, 'S. Patel / A. Khan']],
  oil10: [['04 Nov', 'Receipt', 'Licensed wholesaler · inv W-88355', '—', 30, 0, 'S. Patel'], ['14 Nov', 'Supply', 'H. King · RM-10393', 'Dr A. Mensah', 0, 2, 'S. Patel / A. Khan'], ['21 Nov', 'Supply', 'B. Cole · RM-10404', 'Dr L. Byrne', 0, 3, 'S. Patel / A. Khan'], ['28 Nov', 'Supply', 'N. Shah · RM-10412', 'Dr A. Mensah', 0, 1, 'S. Patel / A. Khan']],
};
const S = {
  sel: 'RM-10421', cdProd: 'flw20', regF: 'all', stockF: 'all', ptSel: 'p1', ptTab: 'overview', th: 't1', printSel: new Set(),
  cd: Object.fromEntries(Object.entries(CDI).map(([k, v]) => [k, v.map(r => ({ date: r[0], type: r[1], who: r[2], presc: r[3], inn: r[4], out: r[5], by: r[6] }))])),
  queue: [
    { id: 'RM-10421', pt: 'Sarah Thompson', pid: 'p1', svc: 'Cannabis', prod: 'flw20', qty: 2, light: 'green', stage: 1, presc: 'Dr A. Mensah', reg: 'GMC 7012xxx · Specialist Register', rx: 'Private CD prescription · original received & matched', flags: [] },
    { id: 'RM-10422', pt: 'James Okafor', pid: 'p2', svc: 'Weight loss', prod: 'tz5', qty: 1, light: 'amber', stage: 1, presc: 'Dr R. Hughes', reg: 'GPhC 2219xxx · Independent prescriber', rx: 'Electronic private prescription · digitally signed', flags: [['warn', 'BP 142/91 recorded on 28 Nov. Prescriber has noted it: continue and monitor.']] },
    { id: 'RM-10423', pt: 'Priya Shah', pid: 'p3', svc: 'Cannabis', prod: 'oil10', qty: 1, light: 'red', stage: 1, presc: 'Dr L. Byrne', reg: 'GMC 6934xxx · Specialist Register', rx: 'Private CD prescription · original received & matched', flags: [['bad', 'Incompatible medication: patient takes clobazam (benzodiazepine). Prescriber confirmation is required before release.']], blocked: true },
    { id: 'RM-10418', pt: 'Mark Davies', pid: 'p4', svc: 'Weight loss', prod: 'sm05', qty: 1, light: 'green', stage: 2, l1: 'S. Patel', presc: 'Dr R. Hughes', reg: 'GPhC 2219xxx · Independent prescriber', rx: 'Electronic private prescription · digitally signed', flags: [] },
    { id: 'RM-10417', pt: 'Ellie Brooks', pid: 'p5', svc: 'Cannabis', prod: 'flw18', qty: 1, light: 'green', stage: 2, l1: 'S. Patel', presc: 'Dr A. Mensah', reg: 'GMC 7012xxx · Specialist Register', rx: 'Private CD prescription · original received & matched', flags: [] },
  ],
  ships: [
    { id: 'RM-10414', pt: 'Tom Wright', item: 'Tirzepatide 2.5mg · 4 pens', c: 'Royal Mail Tracked 24', trk: 'RM 4821 9930 5GB', st: 'In transit', cold: true },
    { id: 'RM-10410', pt: 'T. Wright', item: 'Cannabis flower T20 · 10g ×2', c: 'Royal Mail Special Delivery', trk: 'SD 1188 2034 9GB', st: 'Delivered' },
    { id: 'RM-10408', pt: 'J. Price', item: 'Cannabis flower T18 · 10g ×2', c: 'DPD Next Day', trk: 'DPD 1550 2290 31', st: 'Delivered' },
  ],
  register: [
    ['RX-55120', '01 Dec', 'Alex Morgan', 'Dr R. Hughes · GPhC 2219xxx', 'Tirzepatide 5mg · 4 pens', 'POM', 'Dispensed'],
    ['RX-55118', '01 Dec', 'Sarah Thompson', 'Dr A. Mensah · GMC 7012xxx', 'Cannabis flower T20 · 10g ×2', 'CD2', 'In review'],
    ['RX-55117', '30 Nov', 'Priya Shah', 'Dr L. Byrne · GMC 6934xxx', 'Cannabis oil THC10:CBD10 ×1', 'CD2', 'On hold'],
    ['RX-55109', '29 Nov', 'James Okafor', 'Dr R. Hughes · GPhC 2219xxx', 'Tirzepatide 5mg · 4 pens', 'POM', 'In review'],
    ['RX-55102', '28 Nov', 'Mark Davies', 'Dr R. Hughes · GPhC 2219xxx', 'Semaglutide 0.5mg ×1', 'POM', 'In review'],
    ['RX-55094', '27 Nov', 'T. Wright', 'Dr A. Mensah · GMC 7012xxx', 'Cannabis flower T20 · 10g ×2', 'CD2', 'Dispensed'],
  ],
  pts: {
    p1: { n: 'Sarah Thompson', dob: '14/03/1986', e: 'sarah.t@example.com', ph: '07700 900456', addr: 'Leeds LS6 2AB', gp: 'Parkview Surgery', svc: 'Medicinal cannabis', idv: true, bl: false, orders: 6, ltv: 1020, cond: 'Chronic pain (fibromyalgia)', meds: 'Amitriptyline 10mg', notes: ['Prefers SMS updates'] },
    p2: { n: 'James Okafor', dob: '02/09/1979', e: 'j.okafor@example.com', ph: '07700 900789', addr: 'Birmingham B12 9LP', gp: 'Riverbank Surgery', svc: 'Medical weight loss', idv: true, bl: false, orders: 3, ltv: 507, cond: 'BMI 35.5 · hypertension', meds: 'Ramipril 5mg', notes: [] },
    p3: { n: 'Priya Shah', dob: '21/07/1991', e: 'priya.s@example.com', ph: '07700 900111', addr: 'Leicester LE2 1AA', gp: 'Highfields Medical', svc: 'Medicinal cannabis', idv: true, bl: false, orders: 2, ltv: 240, cond: 'Generalised anxiety disorder', meds: 'Clobazam 10mg', notes: ['Interaction query sent 03 Dec'] },
    p4: { n: 'Mark Davies', dob: '30/11/1972', e: 'mark.d@example.com', ph: '07700 900222', addr: 'Cardiff CF10 1AA', gp: 'Canton Health', svc: 'Medical weight loss', idv: true, bl: false, orders: 4, ltv: 636, cond: 'BMI 33.0 · type 2 diabetes', meds: 'Metformin 500mg', notes: [] },
    p5: { n: 'Ellie Brooks', dob: '08/05/1995', e: 'ellie.b@example.com', ph: '07700 900333', addr: 'Bristol BS1 4DJ', gp: 'Clifton Practice', svc: 'Medicinal cannabis', idv: true, bl: false, orders: 5, ltv: 800, cond: 'Insomnia', meds: '—', notes: [] },
    p6: { n: 'Daniel Reeve', dob: '19/01/1990', e: 'd.reeve@example.com', ph: '07700 900999', addr: 'London E1 6AN', gp: '—', svc: 'Medicinal cannabis', idv: false, bl: true, blr: 'ID mismatch on two attempts · possible duplicate account', orders: 0, ltv: 0, cond: '—', meds: '—', notes: ['Blacklisted 18 Nov by S. Patel'] },
  },
  refunds: [
    { id: 'RF-2041', o: 'RM-10299', pt: 'Alex Morgan', amt: 43, why: 'Item damaged (smart scale)', st: 'Pending' },
    { id: 'RF-2038', o: 'RM-10372', pt: 'Laura King', amt: 179, why: 'Prescription declined by clinician', st: 'Pending', auto: true },
    { id: 'RF-2031', o: 'RM-10350', pt: 'Ben Cole', amt: 85, why: 'Order rejected at clinical check', st: 'Refunded' },
  ],
  threads: {
    t1: { n: 'Sarah Thompson', s: 'Delivery question', m: [['them', 'Hi, will my order arrive before Friday?', '09:12']] },
    t2: { n: 'James Okafor', s: 'Side effects', m: [['them', "I've had mild nausea since the dose increase. Is that normal?", 'Yesterday']] },
    t3: { n: 'Dr L. Byrne (partner clinic)', s: 'RM-10423 interaction query', m: [['me', 'Patient takes clobazam 10mg. Please confirm you are happy to proceed with the cannabis oil.', '08:40']] },
  },
  autos: [['Order dispatched', 'SMS + email', true], ['Monthly check-in reminder (weight loss)', 'Email, then SMS after 3 days', true], ['Prescription expiring in 7 days', 'Email', true], ['Follow-up review due', 'SMS', true], ['Abandoned assessment', 'Email after 24h', false]],
};
const cdRows = k => { let b = 0; return S.cd[k].map(r => { b += r.inn - r.out; return { ...r, bal: b }; }); };
const typeBadge = t => t === 'CD' || t === 'CD2' ? badge('CD · Schedule 2', 'cd') : t === 'POM' ? badge('POM', 'info') : badge('GSL');
const lightDot = l => dot(l === 'green' ? 'green' : l === 'amber' ? 'amber' : 'red');
const trk = () => 'RM ' + (1000 + Math.random() * 8999 | 0) + ' ' + (1000 + Math.random() * 8999 | 0) + ' ' + (1 + Math.random() * 8 | 0) + 'GB';

const V = {};
V.dash = () => {
  const l1 = S.queue.filter(q => q.stage === 1).length, l2 = S.queue.filter(q => q.stage === 2).length, red = S.queue.filter(q => q.blocked).length;
  const low = Object.values(P).filter(p => p.stock <= p.reorder);
  return `<div class="row g5 keep2">${stat('Awaiting clinical check', l1, 'Level 1')}${stat('Awaiting accuracy check', l2, 'Level 2')}${stat('Blocked (red flag)', red, red ? 'Needs prescriber' : 'None', red ? 'down' : 'up')}${stat('Dispatched today', S.ships.filter(s => s.st === 'In transit').length, 'Couriers booked')}${stat('Low stock items', low.length, low.length ? 'Reorder needed' : 'All fine', low.length ? 'down' : 'up')}</div>
  <div class="row g21">
    ${card('Orders processed this week', bars(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d, i) => ({ label: d, segs: [{ v: [18, 22, 25, 19, 27, 12][i], c: '#1F6B5A' }, { v: [11, 14, 12, 16, 15, 8][i], c: '#C99A3B' }] }))) + legend([['Medicinal cannabis', '#1F6B5A'], ['Weight loss', '#C99A3B']]), { actions: btn('Open review queue', 'go', 'b--sm b--p', 'data-v="queue"') })}
    ${card('Needs attention', `${red ? al('bad', `<b>${red} order blocked</b>: incompatible medication. <a class="link" href="#/queue">Review</a>`) : ''}${low.map(p => al('warn', `<b>Low stock:</b> ${p.n} (${p.stock} left)`)).join('')}${al('info', '<b>CD balance check</b> due for Cannabis oil THC10:CBD10 this week')}${al('info', '<b>3 patient messages</b> waiting for a reply')}`)}
  </div>
  ${card('Recent activity (audit log)', table(['Time', 'User', 'Action'], [['09:31', 'A. Khan', 'Accuracy check approved · RM-10416'], ['09:14', 'S. Patel', 'Clinical check approved · RM-10416'], ['08:52', 'S. Patel', 'CD register: receipt of 20 × Cannabis oil THC10:CBD10'], ['08:40', 'S. Patel', 'Prescriber query sent · RM-10423'], ['08:02', 'System', 'Courier collection booked · Royal Mail']]), { flush: true })}`;
};

V.queue = () => {
  if (!S.queue.length) return card('', '<div class="empty">Queue clear. Every order has been reviewed 🎉</div>');
  if (!S.queue.find(q => q.id === S.sel)) S.sel = S.queue[0].id;
  const o = S.queue.find(q => q.id === S.sel), p = P[o.prod], pt = S.pts[o.pid];
  return `<div class="row g32">
    ${card('Review queue', table(['', 'Order', 'Patient', 'Item', 'Stage'], S.queue.map(q => [lightDot(q.light), `<b>${q.id}</b>`, q.pt, `${P[q.prod].n} ×${q.qty} ${P[q.prod].type === 'CD' ? badge('CD', 'cd') : ''}`, q.stage === 1 ? badge('1 · Clinical check', 'info') : badge('2 · Accuracy check', 'cd')]), { row: i => `class="clk ${S.queue[i].id === S.sel ? 'is-sel' : ''} ${S.queue[i].isNew ? 'flash' : ''}" data-act="sel" data-v="${S.queue[i].id}"` }), { flush: true, sub: 'Click an order to review it' })}
    ${card(`${o.id} · Level ${o.stage} of 2`, `${kv([['Patient', `${pt.n} · DOB ${pt.dob}`], ['Service', o.svc], ['Item', `${p.n} ×${o.qty} ${typeBadge(p.type)}`], ['Prescriber', `${o.presc} · ${o.reg}`], ['Prescription', o.rx], ['Stock', `${p.stock} ${p.unit}s · limit ${p.limit}`]])}
      <div class="mt">${o.flags.map(f => al(f[0], f[1])).join('')}</div>
      <p class="lbl mt">Automatic checks</p><ul class="lst small mt">
        <li><span>Identity verified · not on blacklist</span>${badge('✓ Pass', 'ok')}</li>
        <li><span>Prescription valid (signature, prescriber registration, date)</span>${badge('✓ Pass', 'ok')}</li>
        <li><span>Within prescribing & ordering limits</span>${badge('✓ Pass', 'ok')}</li>
        <li><span>Incompatible medication check</span>${o.blocked ? badge('✕ Flagged', 'bad') : o.flags.some(f => f[1].startsWith('Prescriber confirmed')) ? badge('✓ Confirmed', 'ok') : badge('✓ Pass', 'ok')}</li>
        <li><span>No duplicate order in the last 28 days</span>${badge('✓ Pass', 'ok')}</li>
        ${o.l1 ? `<li><span>Level 1 clinical check</span>${badge('✓ ' + o.l1, 'ok')}</li>` : ''}</ul>
      ${o.stage === 1 ? `<div class="flex mt2">${btn('Approve clinical check', 'l1', 'b--p', o.blocked ? 'disabled title="Resolve the red flag first"' : '')}${o.blocked ? btn('Query prescriber', 'query', 'b--dk') : ''}${btn('Reject & refund', 'reject', 'b--danger')}</div>`
        : `${al('info', 'Signed in as <b>A. Khan</b> (accuracy checking technician). The same person can\'t do both checks, and the system enforces this.')}<div class="flex mt">${btn('Approve accuracy check & dispense', 'l2', 'b--p')}${btn('Send back to level 1', 'back1')}</div>`}`)}
  </div>`;
};

V.register = () => {
  const rows = S.register.filter(r => S.regF === 'all' || (S.regF === 'cd' ? r[5] === 'CD2' : r[5] === 'POM'));
  return card('Electronic private prescription register', `<div class="between" style="padding:14px 18px">${seg([['all', 'All'], ['cd', 'Controlled drugs'], ['pom', 'POM']], S.regF, 'regf')}<div class="flex">${btn('Export CSV', 'toast', 'b--sm', 'data-v="Register exported (CSV, demo)"')}${btn('Print', 'toast', 'b--sm', 'data-v="Register sent to printer (demo)"')}</div></div>` +
    table(['Rx no.', 'Date', 'Patient', 'Prescriber', 'Item', 'Type', 'Signature', 'Status', ''], rows.map(r => [`<b>${r[0]}</b>`, r[1], r[2], `<span class="small">${r[3]}</span>`, r[4], typeBadge(r[5]), badge('✓ Digital', 'ok'), badge(r[6], r[6] === 'Dispensed' ? 'ok' : r[6] === 'On hold' ? 'warn' : 'info'), btn('View', 'rx-view', 'b--sm', `data-v="${r[0]}"`)])), { flush: true, sub: 'Every private prescription received, with prescriber details and digital signature. Entries are permanent.' });
};

V.cd = () => {
  const rows = cdRows(S.cdProd), last = rows[rows.length - 1], p = P[S.cdProd];
  return `<div class="row g4 keep2">${Object.entries(P).filter(([, x]) => x.type === 'CD').map(([k, x]) => `<button class="stat" style="text-align:left;${k === S.cdProd ? 'border-color:var(--brand);box-shadow:0 0 0 3px var(--brand-2)' : ''}" data-act="cdp" data-v="${k}"><small>${x.n}</small><b>${cdRows(k).slice(-1)[0].bal}</b><span class="up">✓ Matches stock</span></button>`).join('')}${stat('Last balance check', 'Today', 'By S. Patel')}</div>
  ${card(`${p.n} · register`, `<div class="flex" style="padding:14px 18px">${btn('Record receipt', 'cd-receipt', 'b--sm b--p')}${btn('Run balance check', 'cd-check', 'b--sm')}${btn('Add correction (linked entry)', 'cd-corr', 'b--sm')}${btn('Export', 'toast', 'b--sm', 'data-v="CD register exported for inspection (demo)"')}</div>` +
    table(['Date', 'Entry', 'Supplied to / received from', 'Prescriber', '>In', '>Out', '>Balance', 'By'], rows.slice().reverse().map(r => [r.date, r.type === 'Receipt' ? badge('Receipt', 'ok') : r.type === 'Correction' ? badge('Correction', 'warn') : badge('Supply'), r.who, r.presc, r.inn || '', r.out || '', `<b>${r.bal}</b>`, `<span class="small">${r.by}</span>`]), { row: i => i === 0 && rows[rows.length - 1].fresh ? 'class="flash"' : '' }) +
    `<div style="padding:14px 18px">${al(last.bal === p.stock ? 'ok' : 'bad', `Running balance <b>${last.bal}</b> · system stock <b>${p.stock}</b> ${last.bal === p.stock ? '· ✓ Match' : '· Discrepancy'}. Entries can't be edited or deleted. Corrections are added as new entries linked to the original.`)}</div>`, { flush: true })}`;
};

V.stock = () => {
  const list = Object.entries(P).filter(([, p]) => S.stockF === 'all' || (S.stockF === 'low' ? p.stock <= p.reorder : p.type === S.stockF));
  return card('Products & stock', `<div class="between" style="padding:14px 18px">${seg([['all', 'All'], ['CD', 'Controlled'], ['POM', 'POM'], ['GSL', 'Retail'], ['low', 'Low stock']], S.stockF, 'stockf')}<div class="flex">${btn('Import CSV', 'import', 'b--sm')}${btn('Export', 'toast', 'b--sm', 'data-v="Product list exported (CSV, demo)"')}${btn('Bulk stock update', 'bulk', 'b--sm b--p')}</div></div>` +
    table(['Product', 'Type', '>In stock', 'Level', 'Reorder at', 'Patient limit', 'Available'], list.map(([k, p]) => [`<b>${p.n}</b>${p.cold ? ' ' + badge('Fridge', 'info') : ''}`, typeBadge(p.type), `<b>${p.stock}</b>`, `<div style="min-width:90px">${prog(p.stock / 60 * 100, p.stock <= p.reorder ? '#C0362C' : '')}</div>`, `${p.reorder} ${p.stock <= p.reorder ? badge('Reorder', 'bad') : ''}`, `<span class="small">${p.limit}</span>`, sw(p.on, 'avail', k)])), { flush: true, sub: 'Stock is deducted automatically when an order is dispensed. Turning off "Available" hides a product from new prescriptions.' });
};

V.print = () => {
  const ready = S.ships.filter(s => s.st === 'Label ready');
  return `<div class="row g21">${card('Print queue', table(['', 'Order', 'Patient', 'Documents'], ready.map(s => [`<input type="checkbox" class="chk" data-chg="psel" data-v="${s.id}" ${S.printSel.has(s.id) ? 'checked' : ''} aria-label="Select ${s.id}">`, `<b>${s.id}</b>`, s.pt, 'Dispensing label · bag label · delivery note' + (s.cd ? ' · CD record copy' : '')]), { empty: 'Nothing waiting. Dispense an order in the review queue and it appears here.' }) + `<div class="flex" style="padding:14px 18px">${btn(`Print selected (${S.printSel.size})`, 'print', 'b--p', S.printSel.size ? '' : 'disabled')}${btn('Print all', 'print-all', '', ready.length ? '' : 'disabled')}</div>`, { flush: true })}
    ${card('Label preview', `<div class="label"><div class="label__t"><span>RUSSELL'S MEDICAL PHARMACY</span><span>${today()}</span></div><b>Tirzepatide 5mg · 4 pens ×1</b><br>Inject ONE dose ONCE weekly under the skin, on the same day each week.<br><b>JAMES OKAFOR</b><br>Rx: Dr R. Hughes · Ref RM-10422<div class="label__w">Store in a refrigerator (2–8°C). Keep out of the reach and sight of children.</div></div><p class="xs muted mt">Labels print to a thermal label printer. A4 delivery notes go to the office printer.</p>`)}</div>
    ${card('Printer settings', kv([['Label printer', 'Zebra ZD421 · 102 × 76mm ' + badge('Online', 'ok')], ['Document printer', 'HP LaserJet · A4 ' + badge('Online', 'ok')], ['Auto-print on dispense', 'On']]))}`;
};

V.ship = () => card('Deliveries', `<div class="flex" style="padding:14px 18px">${btn('Book courier collection', 'toast', 'b--sm b--p', 'data-v="Royal Mail collection booked for 16:00 today"')}${btn('Download manifest', 'toast', 'b--sm', 'data-v="Courier manifest downloaded (demo)"')}</div>` +
  table(['Order', 'Patient', 'Item', 'Courier', 'Tracking', 'Status', ''], S.ships.map(s => [`<b>${s.id}</b>`, s.pt, `${s.item}${s.cold ? ' ' + badge('Cold chain', 'info') : ''}`, s.c, `<span class="num small">${s.trk}</span>`, badge(s.st, s.st === 'Delivered' ? 'ok' : s.st === 'In transit' ? 'info' : 'warn'), s.st === 'Label ready' ? btn('Mark collected', 'collected', 'b--sm', `data-v="${s.id}"`) : btn('Track', 'toast', 'b--sm', `data-v="Opens ${s.c} tracking (demo)"`)])) +
  `<div style="padding:14px 18px">${al('info', 'Couriers are booked through Royal Mail and DPD APIs. Tracking links go to the patient by email and SMS automatically. Controlled drugs use signed-for services.')}</div>`, { flush: true });

V.patients = () => {
  const p = S.pts[S.ptSel];
  const hist = [['RM-10421', '02 Dec', 'In review'], ['RM-10380', '05 Nov', 'Delivered'], ['RM-10331', '06 Oct', 'Delivered']];
  return `<div class="row g12">${card('Patients', table(['Patient', 'Service', 'Status'], Object.entries(S.pts).map(([k, x]) => [`<div class="tcell"><b>${x.n}</b><small>${x.e}</small></div>`, `<span class="small">${x.svc}</span>`, x.bl ? badge('Blacklisted', 'bad') : x.idv ? badge('Verified', 'ok') : badge('Unverified', 'warn')]), { row: i => `class="clk ${Object.keys(S.pts)[i] === S.ptSel ? 'is-sel' : ''}" data-act="pt" data-v="${Object.keys(S.pts)[i]}"` }), { flush: true })}
    <section class="card"><div class="card__h"><div class="flex"><span class="av av--lg">${p.n.split(' ').map(x => x[0]).join('')}</span><div><h3 style="font-size:17px">${p.n}</h3><p>${p.svc} · DOB ${p.dob}</p></div></div><div class="flex">${p.bl ? btn('Remove from blacklist', 'bl-off', 'b--sm') : btn('Add to blacklist', 'bl-on', 'b--sm b--danger')}${btn('Message', 'go', 'b--sm', 'data-v="msgs"')}</div></div>
    ${tabs([['overview', 'Overview'], ['health', 'Health profile'], ['orders', 'Order history'], ['assess', 'Assessments'], ['notes', 'Notes']], S.ptTab, 'pttab')}
    <div class="card__b">${p.bl ? al('bad', `<b>Blacklisted:</b> ${p.blr}. New orders and accounts that match these details are blocked automatically.`) : ''}
    ${S.ptTab === 'overview' ? `<div class="row g2"><div>${kv([['Email', p.e + ' ' + badge('✓', 'ok')], ['Mobile', p.ph + ' ' + badge('✓', 'ok')], ['Address', p.addr], ['GP practice', p.gp], ['Identity', p.idv ? badge('✓ AgeChecked · passed', 'ok') : badge('Not verified', 'warn')]])}</div><div>${kv([['Orders', p.orders], ['Lifetime value', gbp(p.ltv)], ['Subscription', p.svc.includes('weight') ? 'Active · monthly' : '—'], ['Store credit', '£15.00']])}</div></div>` : ''}
    ${S.ptTab === 'health' ? kv([['Condition', p.cond], ['Current medicines', p.meds], ['Allergies', 'None recorded'], ['Previous medication', p.svc.includes('weight') ? 'Orlistat (2023)' : 'Pregabalin, duloxetine'], ['Latest BMI / BP', p.svc.includes('weight') ? '35.5 · 142/91' : '—']]) : ''}
    ${S.ptTab === 'orders' ? table(['Order', 'Date', 'Status'], hist.map(h => [h[0], h[1], badge(h[2], h[2] === 'Delivered' ? 'ok' : 'info')])) : ''}
    ${S.ptTab === 'assess' ? table(['Date', 'Service', 'Result', 'Reviewer'], [['01 Oct', p.svc, `${RM.tl3('green')}`, p.svc.includes('weight') ? 'Dr R. Hughes' : 'Dr A. Mensah'], ['02 Dec', 'Repeat check-in', `${RM.tl3(p.n.startsWith('James') ? 'amber' : 'green')}`, 'Pending']]) : ''}
    ${S.ptTab === 'notes' ? `<ul class="lst">${p.notes.map(n => `<li><span>${n}</span></li>`).join('') || '<li class="muted">No notes yet</li>'}</ul><div class="flex mt"><input class="inp" id="note" placeholder="Add a note (visible to staff only)" style="flex:1">${btn('Add note', 'note', 'b--p')}</div>` : ''}
    </div></section></div>`;
};

V.refunds = () => card('Refund requests', table(['Ref', 'Order', 'Patient', 'Reason', '>Amount', 'Status', ''], S.refunds.map(r => [`<b>${r.id}</b>`, r.o, r.pt, `${r.why}${r.auto ? ' ' + badge('Auto-created', 'info') : ''}`, gbp(r.amt), badge(r.st, r.st === 'Refunded' ? 'ok' : r.st === 'Declined' ? 'bad' : 'warn'), r.st === 'Pending' ? `<div class="flex">${btn('Full refund', 'refund', 'b--sm b--p', `data-v="${r.id}" data-full="1"`)}${btn('Partial', 'refund-part', 'b--sm', `data-v="${r.id}"`)}${btn('Decline', 'refund-dec', 'b--sm b--danger', `data-v="${r.id}"`)}</div>` : ''])) + `<div style="padding:14px 18px">${al('info', 'Refunds go back to the original card through the payment gateway, and the patient is notified automatically. Orders rejected at a clinical check create a refund request automatically.')}</div>`, { flush: true });

V.msgs = () => {
  const t = S.threads[S.th];
  return `<div class="row g12">${card('Inbox', `<ul class="lst">${Object.entries(S.threads).map(([k, x]) => `<li style="cursor:pointer" data-act="thread" data-v="${k}"><div class="tcell"><b style="${k === S.th ? 'color:var(--brand)' : ''}">${x.n}</b><small>${x.s}</small></div><span class="xs muted">${x.m[x.m.length - 1][2]}</span></li>`).join('')}</ul>`)}
    <section class="card"><div class="card__h"><div><h3>${t.n}</h3><p>${t.s}</p></div><div class="flex">${seg([['app', 'In-app'], ['sms', 'SMS'], ['email', 'Email']], S.chan || 'app', 'chan')}</div></div><div class="thread" id="thread">${t.m.map(m => `<div class="msg ${m[0] === 'me' ? 'me' : ''}">${esc(m[1])}<small>${m[2]}</small></div>`).join('')}</div>
    <div class="compose"><select class="inp" style="width:170px" data-chg="tpl" aria-label="Template"><option value="">Templates…</option><option>Your order has been dispatched</option><option>Please complete your monthly check-in</option><option>We need a little more information</option></select><input class="inp" id="msgIn" placeholder="Write a reply…" data-act-enter="send">${btn('Send', 'send', 'b--p')}</div></section></div>
    ${card('Automatic follow-up notifications', table(['Trigger', 'Channel', 'On'], S.autos.map((a, i) => [a[0], a[1], sw(a[2], 'auto', i)])), { flush: true })}`;
};

function dispense(o) {
  const p = P[o.prod], before = p.stock; p.stock -= o.qty;
  let cdn = '';
  if (p.type === 'CD') { Object.values(S.cd).forEach(l => l.forEach(r => { r.fresh = false; })); S.cd[o.prod].push({ date: today(), type: 'Supply', who: `${o.pt} · ${o.id}`, presc: o.presc, inn: 0, out: o.qty, by: 'S. Patel / A. Khan', fresh: true }); S.cdProd = o.prod; cdn = al('ok', `✓ CD register entry written: balance ${before} → ${p.stock}`); }
  const t = trk(); S.ships.unshift({ id: o.id, pt: o.pt, item: `${p.n} ×${o.qty}`, c: p.type === 'CD' ? 'Royal Mail Special Delivery' : 'Royal Mail Tracked 24', trk: t, st: 'Label ready', cold: p.cold, cd: p.type === 'CD' });
  S.register.forEach(r => { if (r[2] === o.pt && r[6] === 'In review') r[6] = 'Dispensed'; });
  S.queue = S.queue.filter(x => x !== o); render();
  modal(`Dispensed · ${o.id}`, `<p class="muted small" style="margin-bottom:12px">All of this happened in one step and was written to the audit log.</p>${al('ok', `✓ Stock deducted automatically: ${p.n} ${before} → ${p.stock}`)}${cdn}${al('ok', `✓ Courier booked: ${p.type === 'CD' ? 'Royal Mail Special Delivery' : 'Royal Mail Tracked 24'} · ${t}`)}${al('ok', '✓ Patient notified by email and SMS')}
  <div class="label mt"><div class="label__t"><span>RUSSELL'S MEDICAL PHARMACY</span><span>${today()}</span></div><b>${p.n} ×${o.qty}</b>${p.type === 'CD' ? ' <b>[CD]</b>' : ''}<br>${p.type === 'CD' ? 'Use as directed by your specialist. Do not exceed the prescribed dose.' : 'Inject ONE dose ONCE weekly under the skin.'}<br><b>${o.pt.toUpperCase()}</b><br>Rx: ${o.presc} · Ref ${o.id}<div class="label__w">${p.type === 'CD' ? 'Warning: may cause drowsiness. If affected, do not drive or operate machinery.' : 'Store in a refrigerator (2–8°C).'} Keep out of the reach and sight of children.</div></div>`,
    btn('Print label', 'toast', '', 'data-v="Label sent to Zebra ZD421"') + (p.type === 'CD' ? btn('View CD register', 'go', '', 'data-v="cd"') : '') + btn('Next order', 'modal-close', 'b--p'));
}

const A = {
  sel: el => { S.sel = el.dataset.v; render(); },
  l1: () => { const o = S.queue.find(q => q.id === S.sel); o.stage = 2; o.l1 = 'S. Patel'; render(); toast('Clinical check approved. Passed to the accuracy check'); },
  back1: () => { const o = S.queue.find(q => q.id === S.sel); o.stage = 1; o.l1 = null; render(); toast('Sent back to level 1 with a note'); },
  l2: () => { closeModal(); dispense(S.queue.find(q => q.id === S.sel)); },
  query: () => { const o = S.queue.find(q => q.id === S.sel); toast('Query sent to ' + o.presc + ' via the partner clinic'); setTimeout(() => { o.blocked = false; o.light = 'amber'; o.flags = [['warn', `Prescriber confirmed: continue at the prescribed dose and advise the patient about drowsiness (${o.presc}, ${now()}).`]]; if (RM.cur === 'queue') render(); toast('Prescriber replied. Order unblocked'); }, 1600); },
  reject: () => { const o = S.queue.find(q => q.id === S.sel); S.queue = S.queue.filter(x => x !== o); S.refunds.unshift({ id: 'RF-' + (2042 + S.refunds.length), o: o.id, pt: o.pt, amt: P[o.prod].price * o.qty, why: 'Order rejected at clinical check', st: 'Pending', auto: true }); render(); toast(`${o.id} rejected. Refund request created and patient notified`); },
  regf: el => { S.regF = el.dataset.v; render(); },
  'rx-view': el => { const r = S.register.find(x => x[0] === el.dataset.v); modal('Prescription ' + r[0], `<div class="label"><div class="label__t"><span>PRIVATE PRESCRIPTION${r[5] === 'CD2' ? ' · CONTROLLED DRUG' : ''}</span><span>${r[0]}</span></div>Patient: <b>${r[2]}</b><br>Item: <b>${r[4]}</b><br>Date: ${r[1]} 2026<br>Prescriber: ${r[3]}<div class="label__w"><svg viewBox="0 0 200 40" style="width:160px;height:32px"><path d="M5 30c20-25 30-25 35-5s15-20 25-10 10 20 25 5 20-15 30-5 20 10 40-5" fill="none" stroke="#0F1F1C" stroke-width="2"/></svg><br>Digital signature verified ✓</div></div>`); },
  cdp: el => { S.cdProd = el.dataset.v; render(); },
  'cd-receipt': () => modal('Record a CD receipt', `<div class="f"><label>Product</label><input class="inp" value="${P[S.cdProd].n}" readonly></div><div class="f2"><div class="f"><label>Quantity received</label><input class="inp" id="rq" type="number" value="20"></div><div class="f"><label>Invoice no.</label><input class="inp" value="W-${89000 + Math.random() * 900 | 0}"></div></div><div class="f"><label>Supplier</label><input class="inp" value="Licensed wholesaler (demo)"></div>`, btn('Cancel', 'modal-close') + btn('Record receipt', 'cd-receipt-ok', 'b--p')),
  'cd-receipt-ok': () => { const q = +$('#rq').value || 20; Object.values(S.cd).forEach(l => l.forEach(r => { r.fresh = false; })); S.cd[S.cdProd].push({ date: today(), type: 'Receipt', who: 'Licensed wholesaler · new delivery', presc: '—', inn: q, out: 0, by: 'S. Patel', fresh: true }); P[S.cdProd].stock += q; closeModal(); render(); toast('Receipt recorded. Balance and stock updated'); },
  'cd-check': () => { const r = cdRows(S.cdProd); toast(r[r.length - 1].bal === P[S.cdProd].stock ? 'Balance check passed: register matches physical stock ✓' : 'Discrepancy found'); },
  'cd-corr': () => modal('Add a correction', `${al('info', 'Original entries can never be edited. A correction is added as a new entry, linked to the entry it corrects, with a reason.')}<div class="f mt"><label>Entry to correct</label><select class="inp">${S.cd[S.cdProd].map(r => `<option>${r.date} · ${r.type} · ${r.who}</option>`).join('')}</select></div><div class="f"><label>Reason</label><input class="inp" placeholder="e.g. Quantity entered incorrectly"></div>`, btn('Cancel', 'modal-close') + btn('Save correction', 'toast', 'b--p', 'data-v="Correction saved and linked (demo)"')),
  stockf: el => { S.stockF = el.dataset.v; render(); },
  avail: el => { P[el.dataset.v].on = el.checked; toast(`${P[el.dataset.v].n} ${el.checked ? 'available' : 'hidden from new prescriptions'}`); },
  import: () => modal('Import products (CSV)', `<div class="drop">Drop a CSV here, or ${btn('Choose file', '', 'b--sm')}</div><p class="lbl mt">Preview: 3 rows checked</p>${table(['SKU', 'Product', '>Qty', 'Result'], [['CB-T22-10', 'Cannabis flower T22:C1 · 10g', '20', badge('New product', 'info')], ['TZ-7.5', 'Tirzepatide 7.5mg · 4 pens', '15', badge('New product', 'info')], ['BPM-01', 'Blood pressure monitor', '+12', badge('Stock update', 'ok')]])}`, btn('Cancel', 'modal-close') + btn('Import 3 rows', 'imported', 'b--p'), true),
  imported: () => { P.bpm.stock += 12; closeModal(); render(); toast('Imported: 2 new products, 1 stock update'); },
  bulk: () => modal('Bulk stock update', `<p class="small muted" style="margin-bottom:12px">Adjust several products at once. A reason is required and is logged.</p>${['tz5', 'sm05', 'bpm'].map(k => `<div class="f2"><div class="f"><label>${P[k].n}</label><input class="inp" value="${P[k].stock}" disabled></div><div class="f"><label>Add / remove</label><input class="inp" type="number" data-bulk="${k}" value="${k === 'sm05' ? 20 : 0}"></div></div>`).join('')}<div class="f"><label>Reason</label><select class="inp"><option>Delivery received</option><option>Stock take adjustment</option><option>Damaged / expired</option></select></div>`, btn('Cancel', 'modal-close') + btn('Apply', 'bulk-ok', 'b--p')),
  'bulk-ok': () => { $$('[data-bulk]').forEach(i => { P[i.dataset.bulk].stock += +i.value || 0; }); closeModal(); render(); toast('Stock updated and logged'); },
  psel: el => { el.checked ? S.printSel.add(el.dataset.v) : S.printSel.delete(el.dataset.v); render(); },
  print: () => { S.ships.forEach(s => { if (S.printSel.has(s.id)) s.st = 'Awaiting collection'; }); toast(`Printed documents for ${S.printSel.size} order(s)`); S.printSel.clear(); render(); },
  'print-all': () => { let n = 0; S.ships.forEach(s => { if (s.st === 'Label ready') { s.st = 'Awaiting collection'; n++; } }); render(); toast(`Printed documents for ${n} order(s)`); },
  collected: el => { S.ships.find(s => s.id === el.dataset.v).st = 'In transit'; render(); toast('Marked as collected. Tracking sent to the patient'); },
  pt: el => { S.ptSel = el.dataset.v; render(); },
  pttab: el => { S.ptTab = el.dataset.v; render(); },
  'bl-on': () => modal('Add to blacklist', `<div class="f"><label>Reason (required)</label><select class="inp" id="blr"><option>Suspected fraud or identity mismatch</option><option>Abusive behaviour</option><option>Attempted to obtain medicines inappropriately</option></select></div>${al('warn', 'New orders, and new accounts that match this email, phone, address, card or device, will be blocked.')}`, btn('Cancel', 'modal-close') + btn('Blacklist patient', 'bl-ok', 'b--danger')),
  'bl-ok': () => { const p = S.pts[S.ptSel]; p.bl = true; p.blr = $('#blr').value; p.notes.unshift(`Blacklisted ${today()} by S. Patel`); closeModal(); render(); toast('Patient blacklisted and logged'); },
  'bl-off': () => { const p = S.pts[S.ptSel]; p.bl = false; p.notes.unshift(`Removed from blacklist ${today()} by S. Patel`); render(); toast('Removed from blacklist'); },
  note: () => { const v = $('#note').value.trim(); if (!v) return; S.pts[S.ptSel].notes.unshift(`${v} · ${today()} S. Patel`); render(); },
  refund: el => { const r = S.refunds.find(x => x.id === el.dataset.v); r.st = 'Refunded'; render(); toast(`${gbp(r.amt)} refunded to the original card. Patient notified`); },
  'refund-part': el => { const r = S.refunds.find(x => x.id === el.dataset.v); modal('Partial refund · ' + r.id, `<div class="f"><label>Amount (max ${gbp(r.amt)})</label><input class="inp" id="pa" type="number" value="${(r.amt / 2).toFixed(2)}"></div>`, btn('Cancel', 'modal-close') + btn('Refund', 'refund-part-ok', 'b--p', `data-v="${r.id}"`)); },
  'refund-part-ok': el => { const r = S.refunds.find(x => x.id === el.dataset.v), v = +$('#pa').value; r.st = 'Refunded'; r.amt = v; closeModal(); render(); toast(`Partial refund of ${gbp(v)} processed`); },
  'refund-dec': el => { S.refunds.find(x => x.id === el.dataset.v).st = 'Declined'; render(); toast('Refund declined. Patient notified with the reason'); },
  thread: el => { S.th = el.dataset.v; render(); },
  chan: el => { S.chan = el.dataset.v; render(); },
  tpl: el => { if (el.value) $('#msgIn').value = el.value + '.'; },
  send: () => { const i = $('#msgIn'); if (!i.value.trim()) return; S.threads[S.th].m.push(['me', i.value.trim(), now()]); render(); const t = $('#thread'); t.scrollTop = t.scrollHeight; toast(`Sent by ${{ app: 'in-app message', sms: 'SMS', email: 'email' }[S.chan || 'app']}`); },
  auto: el => { S.autos[+el.dataset.v][2] = el.checked; toast(`Automation ${el.checked ? 'on' : 'off'}: ${S.autos[+el.dataset.v][0]}`); },
};

RM.boot({
  role: 'pharmacy', portal: 'Pharmacy dashboard', search: 'Search orders, patients, Rx no…',
  user: { i: 'SP', n: 'S. Patel', r: 'Pharmacist · MFA ✓' },
  notifList: [['RM-10423 blocked: incompatible medication', '08:40'], ['Low stock: Semaglutide 0.5mg (11 left)', '08:00'], ['3 new patient messages', 'Today']],
  nav: [
    { g: 'Overview', items: [{ id: 'dash', t: 'Dashboard', ic: 'home' }] },
    { g: 'Prescriptions', items: [{ id: 'queue', t: 'Order review queue', ic: 'clip', cnt: () => S.queue.length }, { id: 'register', t: 'Prescription register', ic: 'book' }, { id: 'cd', t: 'Controlled drug register', ic: 'lock' }] },
    { g: 'Inventory', items: [{ id: 'stock', t: 'Stock & products', ic: 'box', cnt: () => Object.values(P).filter(p => p.stock <= p.reorder).length, cntW: true }] },
    { g: 'Fulfilment', items: [{ id: 'print', t: 'Labels & printing', ic: 'print', cnt: () => S.ships.filter(s => s.st === 'Label ready').length }, { id: 'ship', t: 'Deliveries', ic: 'truck' }] },
    { g: 'Patients & finance', items: [{ id: 'patients', t: 'Patients (CRM)', ic: 'users' }, { id: 'refunds', t: 'Refunds', ic: 'refund', cnt: () => S.refunds.filter(r => r.st === 'Pending').length, cntW: true }, { id: 'msgs', t: 'Messaging centre', ic: 'chat', cnt: 3 }] },
  ],
  guides: {
    dash: ["The pharmacy team's start-of-day view: work waiting at each stage, alerts and recent activity.", ['Dashboard', 'Activity logs']],
    queue: ['Click an order on the left. Approve the clinical check (level 1), then the accuracy check (level 2) to dispense. Try the red order RM-10423: "Query prescriber" unblocks it.', ['Two-level order review workflow', 'Online doctor integration', 'Prescription validation', 'Incompatible medication checks', 'Medicine prescribing & ordering limits', 'Clinical blockers', 'Automated stock deduction', 'Dispensing labels']],
    register: ['Every private prescription received, with prescriber registration and digital signature. Filter by type, or click View.', ['Electronic private prescription register', 'Digital prescriber signature']],
    cd: ['Choose a product at the top to see its register. Record a receipt, run a balance check, or add a linked correction. Dispensing a CD in the queue adds an entry here automatically.', ['Electronic controlled drug register', 'Cannabis stock management', 'Audit history']],
    stock: ['Filter products, switch availability on or off, import a CSV or run a bulk update.', ['Inventory management', 'Bulk stock control', 'Product import & export', 'Medicine limits & availability', 'Automated stock deduction']],
    print: ['Orders dispensed in the queue appear here ready to print. Select them and print labels, bag labels and delivery notes.', ['Printing functionality', 'Dispensing labels']],
    ship: ['Every parcel with courier, tracking and status. Book a collection or mark parcels as collected.', ['Courier integration (Royal Mail / DPD)', 'Customer follow-up notifications']],
    patients: ['Choose a patient to see contact and verification details, health profile, order history, assessments and notes. Try "Add to blacklist".', ['Centralised patient records', 'Contact details & verification', 'Links to order history', 'Patient health profiles', 'Clinical assessment history', 'Blacklist functionality']],
    refunds: ['Approve a full or partial refund, or decline it. Refunds go back through the payment gateway.', ['Refund processing', 'Payment gateway integration']],
    msgs: ['One inbox for every patient and prescriber conversation. Pick a channel, use a template, or switch automatic follow-ups on or off.', ['Centralised messaging centre', 'Email & SMS services', 'Customer follow-up notifications']],
  },
  views: V, actions: A,
});
})();
