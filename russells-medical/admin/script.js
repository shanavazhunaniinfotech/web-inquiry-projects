/* Russell's Medical — Admin portal concept */
(function () {
const { $, $$, esc, gbp, gbp0, today, now, icon, badge, dot, btn, stat, card, table, kv, al, tabs, seg, sw, prog, hbar, line, bars, legend, toast, modal, closeModal, render } = RM;
const G = '#1F6B5A', Au = '#C99A3B', Gr = '#98A2B3';
const MONTHS = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const REV = { can: [9.2, 12.1, 15.4, 18.0, 21.3, 23.1], wl: [6.1, 9.4, 13.2, 17.5, 22.4, 24.0], ret: [1.2, 1.6, 2.1, 2.6, 3.1, 3.4] };
const S = {
  range: '6m', salesTab: 'service', vatP: 'Q4 2026',
  credits: [['Alex Morgan', 15, 45, 30], ['Sarah Thompson', 30, 60, 30], ['James Okafor', 0, 10, 10], ['Priya Shah', 10, 10, 0], ['Mark Davies', 22.5, 42.5, 20]],
  creditLog: [['02 Dec', 'Alex Morgan', '−£15.00', 'Redeemed on order RM-10433', 'System']],
  earn: { pct: 5, ref: 15, friend: 15 },
  refs: [
    { n: 'Sarah Thompson', inv: 12, su: 5, buy: 4, rew: 60, st: 'Paid' }, { n: 'Mark Davies', inv: 6, su: 3, buy: 2, rew: 30, st: 'Paid' },
    { n: 'K. Lewis', inv: 9, su: 4, buy: 4, rew: 60, st: 'Held', why: 'Same card & device as 3 referred accounts' }, { n: 'Alex Morgan', inv: 3, su: 2, buy: 1, rew: 15, st: 'Paid' },
    { n: 'R. Ahmed', inv: 14, su: 7, buy: 1, rew: 15, st: 'Held', why: '6 sign-ups from the same IP address within an hour' },
  ],
  subs: [['Alex Morgan', 'Weight loss · monthly', 179, '30 Dec', 'Active'], ['James Okafor', 'Weight loss · monthly', 179, '29 Dec', 'Active'], ['Mark Davies', 'Weight loss · monthly', 159, '18 Dec', 'Active'], ['Lucy Reid', 'Weight loss · monthly', 149, '08 Dec', 'Active'], ['Sarah Thompson', 'Cannabis · monthly', 170, '02 Jan', 'Paused'], ['Tom Wright', 'Weight loss · monthly', 149, '—', 'Payment failed']],
  users: [['S. Patel', 'Superintendent pharmacist', 'Pharmacist'], ['A. Khan', 'Accuracy checking technician', 'Dispenser'], ['Dr R. Hughes', 'Independent prescriber', 'Prescriber'], ['Dr A. Mensah', 'Partner clinic specialist', 'Partner clinician'], ['L. Jones', 'Customer support', 'Support'], ['Kyro Coles', 'Owner', 'Admin']],
  roleSel: 'Pharmacist',
  perms: {
    Admin: [1, 1, 1, 1, 1, 1, 1, 1], Pharmacist: [1, 1, 1, 1, 1, 0, 1, 0], Dispenser: [1, 0, 1, 0, 1, 0, 0, 0], Prescriber: [1, 0, 0, 1, 0, 0, 1, 0], 'Partner clinician': [1, 0, 0, 1, 0, 0, 0, 0], Support: [1, 0, 0, 0, 0, 1, 1, 0],
  },
  rulesSvc: 'weight',
  blockers: {
    weight: [['BMI below 27', 'Block', true], ['BMI 27–29.9 without a weight-related condition', 'Block', true], ['Pregnant, breastfeeding or planning pregnancy', 'Block', true], ['History of pancreatitis', 'Block', true], ['Medullary thyroid cancer / MEN2', 'Block', true], ['BP ≥ 140/90', 'Amber: clinician review', true], ['Insulin or sulfonylurea', 'Amber: clinician review', true]],
    cannabis: [['Fewer than two licensed treatments tried', 'Block', true], ['History of psychosis or schizophrenia', 'Block', true], ['Pregnant or breastfeeding', 'Block', true], ['Family history of psychosis', 'Amber: specialist review', true], ['Benzodiazepine or opioid use', 'Amber: specialist review', true], ['Under 18', 'Block', true]],
  },
  limits: [['Cannabis flower (all strains)', '60g', '30 days'], ['Cannabis oil', '2 bottles', '30 days'], ['Tirzepatide (any strength)', '1 pack', '28 days'], ['Semaglutide (any strength)', '1 pen', '28 days']],
  pending: false,
  ints: [
    ['ID verification', 'AgeChecked', 'Connected', 'Last check 2 min ago'], ['ID verification (backup)', 'LexisNexis', 'Connected', 'Standby'],
    ['Video consultations', 'Wisebee (white-label)', 'Connected', '4 rooms today'], ['Payments', 'Card payment gateway', 'Connected', '99.9% success, 30 days'],
    ['Recurring billing', 'Subscription billing', 'Connected', '318 active plans'], ['Courier', 'Royal Mail Click & Drop', 'Connected', 'Collection booked 16:00'],
    ['Courier', 'DPD', 'Connected', '—'], ['SMS', 'Twilio', 'Connected', '1,204 sent this month'], ['Email', 'Postmark', 'Connected', '98.7% delivered'],
    ['Online doctor', 'Partner clinic API', 'Connected', '12 prescriptions received this week'], ['PMR', 'Titan / RxWeb', 'Not connected', 'Optional · subject to vendor API access'],
  ],
  audit: [['03 Dec 09:31', 'A. Khan', 'Pharmacy', 'Accuracy check approved · RM-10416'], ['03 Dec 09:14', 'S. Patel', 'Pharmacy', 'Clinical check approved · RM-10416'], ['03 Dec 08:52', 'S. Patel', 'CD register', 'Receipt of 20 × Cannabis oil THC10:CBD10'], ['03 Dec 08:40', 'S. Patel', 'Pharmacy', 'Prescriber query sent · RM-10423'], ['03 Dec 08:14', 'System', 'Assessment', 'A-301 submitted · green'], ['02 Dec 17:02', 'Kyro Coles', 'Settings', 'Role permission changed: Support can view refunds'], ['02 Dec 11:40', 'Dr R. Hughes', 'Prescribing', 'Signed RX-55120'], ['02 Dec 10:05', 'L. Jones', 'Patients', 'Viewed record RM-PT-20512']],
  auditF: 'all',
};
const PERM_COLS = ['View patients', 'Approve clinical check', 'Dispense', 'Prescribe', 'CD register', 'Refunds', 'Messaging', 'Settings'];

const V = {};
V.dash = () => `<div class="row g5 keep2">${stat('Revenue (Dec, to date)', '£50.5k', '↑ 12% vs Nov', 'up')}${stat('Orders', '612', '↑ 8%', 'up')}${stat('Active subscriptions', '318', '↑ 21 this month', 'up')}${stat('New patients', '144', '↑ 17%', 'up')}${stat('Refund rate', '2.4%', '↓ 0.3pt', 'up')}</div>
  <div class="row g21">${card('Revenue by service (£k)', bars(MONTHS.map((m, i) => ({ label: m, segs: [{ v: REV.can[i], c: G }, { v: REV.wl[i], c: Au }, { v: REV.ret[i], c: Gr }] })), { fmt: v => '£' + v.toFixed(1) + 'k' }) + legend([['Medicinal cannabis', G], ['Weight loss', Au], ['Health shop', Gr]]))}
    ${card('Orders by status', ['Awaiting clinical check|14|#1E5FAF', 'Awaiting accuracy check|6|#6941C6', 'Ready to dispatch|9|#C99A3B', 'In transit|38|#1F6B5A', 'Delivered (Dec)|545|#12805C'].map(s => { const [a, b, c] = s.split('|'); return hbar(a, Math.min(100, b / 545 * 100 + 4), b, c); }).join(''))}</div>
  <div class="row g3">${card('Top products (Dec)', table(['Product', '>Units', '>Revenue'], [['Tirzepatide 5mg', '96', '£17,184'], ['Cannabis flower T20', '84', '£7,140'], ['Tirzepatide 2.5mg', '71', '£10,579'], ['Smart scale', '48', '£1,872']]), { flush: true })}
    ${card('Funnel this month', hbar('Assessments started', 100, '1,020') + hbar('Completed', 78, '796') + hbar('Approved', 58, '592') + hbar('Paid', 55, '561') + hbar('Delivered', 53, '545'))}
    ${card('Alerts', al('warn', '<b>2 referral rewards held</b> for fraud review') + al('warn', '<b>1 subscription payment failed</b>: Tom Wright') + al('bad', '<b>Low stock:</b> Semaglutide 0.5mg') + al('info', '<b>Clinical rule change</b> waiting for superintendent approval'))}</div>`;

V.sales = () => {
  const n = S.range === '3m' ? 3 : 6, ms = MONTHS.slice(-n);
  const tot = i => REV.can[i] + REV.wl[i] + REV.ret[i];
  const rows = [['Tirzepatide 5mg', 'Weight loss', 412, 73748, 52210], ['Tirzepatide 2.5mg', 'Weight loss', 388, 57812, 40080], ['Cannabis flower T20', 'Cannabis', 520, 44200, 26520], ['Cannabis oil THC10:CBD10', 'Cannabis', 180, 21600, 12960], ['Semaglutide 0.5mg', 'Weight loss', 140, 22260, 15030], ['Health shop (all)', 'Retail', 610, 14010, 6720]];
  return `<div class="between">${seg([['3m', 'Last 3 months'], ['6m', 'Last 6 months']], S.range, 'range')}${btn('Export report (CSV)', 'toast', 'b--sm', 'data-v="Sales report exported (demo)"')}</div>
  <div class="row g4">${stat('Revenue', '£' + ms.reduce((a, _, i) => a + tot(MONTHS.length - n + i), 0).toFixed(1) + 'k', 'Selected period')}${stat('Gross profit', '£' + (ms.reduce((a, _, i) => a + tot(MONTHS.length - n + i), 0) * .31).toFixed(1) + 'k', '31% margin')}${stat('Orders', n === 6 ? '2,948' : '1,734')}${stat('Average order value', '£' + (n === 6 ? '81.40' : '84.10'))}</div>
  <div class="row g21">${card('Revenue vs cost (£k)', line([{ points: ms.map((_, i) => +tot(MONTHS.length - n + i).toFixed(1)), color: G }, { points: ms.map((_, i) => +(tot(MONTHS.length - n + i) * .69).toFixed(1)), color: '#C0362C', dash: true }], ms, { fmt: v => '£' + v.toFixed(0) + 'k', area: true, label: 'Revenue vs cost' }) + legend([['Revenue', G], ['Cost of sales', '#C0362C']]))}
    ${card('Order statistics', kv([['Orders per day (avg)', n === 6 ? '16.1' : '18.8'], ['Repeat order rate', '71%'], ['Subscription share', '64% of revenue'], ['Assessment approval rate', '74%'], ['Avg. time to dispatch', '1.4 days']]))}</div>
  ${card('Profit & revenue by product', table(['Product', 'Service', '>Units', '>Revenue', '>Cost', '>Profit', '>Margin'], rows.map(r => [`<b>${r[0]}</b>`, r[1], r[2], gbp0(r[3]), gbp0(r[4]), gbp0(r[3] - r[4]), Math.round((r[3] - r[4]) / r[3] * 100) + '%'])), { flush: true })}`;
};

V.vat = () => `<div class="between">${seg([['Q3 2026', 'Q3 2026'], ['Q4 2026', 'Q4 2026 (to date)']], S.vatP, 'vatp')}<div class="flex">${btn('Export for accountant (CSV)', 'toast', 'b--sm', 'data-v="VAT report exported (demo)"')}${btn('Print', 'toast', 'b--sm', 'data-v="Sent to printer (demo)"')}</div></div>
  ${al('info', 'Dispensed prescription items can be zero-rated when HMRC conditions are met. Retail and consultation fees are standard-rated. Your accountant confirms the final treatment.')}
  ${card(`VAT summary · ${S.vatP}`, table(['Category', '>Net sales', 'VAT rate', '>VAT due'], (S.vatP === 'Q4 2026' ? [['Dispensed prescriptions (zero-rated)', 118420, '0%', 0], ['Consultation & service fees', 9850, '20%', 1970], ['Health shop retail', 8240, '20%', 1648], ['Delivery charges', 1310, '20%', 262]] : [['Dispensed prescriptions (zero-rated)', 96210, '0%', 0], ['Consultation & service fees', 8120, '20%', 1624], ['Health shop retail', 6230, '20%', 1246], ['Delivery charges', 1090, '20%', 218]]).map(r => [r[0], gbp(r[1]), r[2], gbp(r[3])])) + `<div class="between" style="padding:14px 18px;font-weight:600"><span>Total output VAT</span><span class="num">${S.vatP === 'Q4 2026' ? gbp(3880) : gbp(3088)}</span></div>`, { flush: true })}`;

V.refrep = () => `<div class="row g4">${stat('Refunds (Dec)', '£1,240', '2.4% of revenue')}${stat('Refund requests', '17')}${stat('Avg. time to resolve', '6.2 h')}${stat('Auto-created (clinical)', '9', 'From declined assessments')}</div>
  <div class="row g2">${card('Refunds by reason', hbar('Declined by clinician', 53, '9', G) + hbar('Rejected at pharmacy check', 18, '3', '#6941C6') + hbar('Damaged item', 12, '2', Au) + hbar('Changed mind (retail)', 12, '2', Gr) + hbar('Delivery issue', 6, '1', '#C0362C'))}
    ${card('Refunds over time (£)', line([{ points: [820, 960, 1110, 1040, 1310, 1240], color: '#C0362C' }], MONTHS, { label: 'Refunds', pad: 100 }))}</div>
  ${card('Recent refunds', table(['Date', 'Order', 'Patient', 'Reason', '>Amount', 'By'], [['03 Dec', 'RM-10350', 'Ben Cole', 'Rejected at clinical check', '£85.00', 'S. Patel'], ['02 Dec', 'RM-10372', 'Laura King', 'Declined by clinician', '£179.00', 'Auto'], ['01 Dec', 'RM-10299', 'Alex Morgan', 'Damaged item', '£43.00', 'L. Jones']]), { flush: true })}`;

V.invrep = () => `<div class="row g4">${stat('Stock value (cost)', '£38,420')}${stat('Products below reorder', '2', 'Semaglutide 0.5mg, BP monitor', 'down')}${stat('Stock turnover', '4.2×', 'Last 90 days')}${stat('CD balance checks', '3 / 3 match', 'Last run today', 'up')}</div>
  ${card('Stock movement (December)', table(['Product', 'Type', '>Opening', '>Received', '>Dispensed', '>Adjusted', '>Closing'], [['Cannabis flower T20 · 10g', badge('CD', 'cd'), 50, 0, 8, 0, 42], ['Cannabis flower T18 · 10g', badge('CD', 'cd'), 30, 0, 12, 0, 18], ['Cannabis oil THC10:CBD10', badge('CD', 'cd'), 30, 0, 6, 0, 24], ['Tirzepatide 5mg', badge('POM', 'info'), 60, 40, 72, 0, 28], ['Semaglutide 0.5mg', badge('POM', 'info'), 25, 0, 14, 0, 11], ['Blood pressure monitor', badge('GSL'), 20, 0, 11, 0, 9]]), { flush: true })}`;

V.activity = () => `<div class="row g4">${stat('New patients (Dec)', '144', '↑ 17%', 'up')}${stat('Assessments completed', '796')}${stat('Prescriptions issued', '592', '74% approval rate')}${stat('Repeat prescriptions', '402', '68% of total')}</div>
  <div class="row g2">${card('Prescriptions issued per week', line([{ points: [98, 112, 120, 131, 140, 146, 152, 160], color: G }, { points: [60, 66, 70, 78, 80, 84, 90, 96], color: Au }], ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'], { label: 'Prescriptions', pad: 10 }) + legend([['Weight loss', G], ['Medicinal cannabis', Au]]))}
    ${card('Assessment outcomes', hbar('Green · approved', 62, '494', '#12805C') + hbar('Amber · approved after review', 12, '98', '#C99A3B') + hbar('Amber · more info requested', 8, '62', '#1E5FAF') + hbar('Red · declined', 18, '142', '#C0362C'))}</div>
  ${card('Customer activity', table(['Metric', '>This month', '>Last month', '>Change'], [['Active patients', '1,284', '1,152', badge('↑ 11%', 'ok')], ['Patients with an open subscription', '318', '297', badge('↑ 7%', 'ok')], ['Average check-in completion', '91%', '88%', badge('↑ 3pt', 'ok')], ['Churned subscriptions', '14', '19', badge('↓ 26%', 'ok')]]), { flush: true })}`;

V.refs = () => {
  const t = S.refs.reduce((a, r) => ({ inv: a.inv + r.inv, su: a.su + r.su, buy: a.buy + r.buy, rew: a.rew + (r.st === 'Paid' ? r.rew : 0) }), { inv: 0, su: 0, buy: 0, rew: 0 });
  return `<div class="row g5 keep2">${stat('Invites & link shares', t.inv)}${stat('Registrations', t.su)}${stat('First purchases', t.buy)}${stat('Conversion', Math.round(t.buy / t.inv * 100) + '%', 'Invite → purchase')}${stat('Rewards paid', gbp(t.rew))}</div>
  ${card('Referrers', table(['Referrer', '>Invites', '>Sign-ups', '>Purchases', '>Conversion', '>Reward', 'Status', ''], S.refs.map((r, i) => [`<b>${r.n}</b>${r.why ? `<br><span class="xs" style="color:var(--bad)">⚠ ${r.why}</span>` : ''}`, r.inv, r.su, r.buy, Math.round(r.buy / r.inv * 100) + '%', gbp(r.rew), badge(r.st === 'Held' ? 'Held · fraud check' : r.st, r.st === 'Paid' ? 'ok' : r.st === 'Blocked' ? 'bad' : 'warn'), r.st === 'Held' ? `<div class="flex">${btn('Release', 'ref-ok', 'b--sm', `data-v="${i}"`)}${btn('Block', 'ref-block', 'b--sm b--danger', `data-v="${i}"`)}</div>` : ''])), { flush: true })}
  ${card('Fraud detection rules', table(['Rule', 'Action', 'On'], [['Same payment card as the referrer', 'Hold reward', sw(true, 'toast')], ['Same device or browser fingerprint', 'Hold reward', sw(true, 'toast')], ['Same delivery address', 'Hold reward', sw(true, 'toast')], ['More than 3 sign-ups from one IP in 24h', 'Hold reward', sw(true, 'toast')], ['Referred order refunded within 30 days', 'Reverse reward', sw(true, 'toast')]]), { flush: true })}`;
};

V.loyalty = () => `<div class="row g4">${stat('Credit outstanding', gbp(S.credits.reduce((a, c) => a + c[1], 0)))}${stat('Earned (all time)', gbp(S.credits.reduce((a, c) => a + c[2], 0)))}${stat('Redeemed (all time)', gbp(S.credits.reduce((a, c) => a + c[3], 0)))}${stat('Earn rate', S.earn.pct + '%', 'Of each purchase')}</div>
  <div class="row g21">${card('Customer credit', table(['Customer', '>Available', '>Lifetime earned', '>Lifetime redeemed'], S.credits.map(c => [`<b>${c[0]}</b>`, gbp(c[1]), gbp(c[2]), gbp(c[3])])), { flush: true })}
    ${card('Add or remove credit', `<div class="f"><label>Customer</label><select class="inp" id="cc">${S.credits.map(c => `<option>${c[0]}</option>`).join('')}</select></div><div class="f2"><div class="f"><label>Amount (£)</label><input class="inp" id="ca" type="number" value="10"></div><div class="f"><label>Reason</label><select class="inp" id="cr"><option>Goodwill gesture</option><option>Delivery delay</option><option>Correction</option></select></div></div><div class="flex">${btn('Add credit', 'credit', 'b--p', 'data-v="1"')}${btn('Remove credit', 'credit', 'b--danger', 'data-v="-1"')}</div>`)}</div>
  <div class="row g2">${card('Programme rules', `<div class="f3"><div class="f"><label>% back on purchases</label><input class="inp" type="number" value="${S.earn.pct}" data-inp="earn" data-k="pct"></div><div class="f"><label>Referrer reward (£)</label><input class="inp" type="number" value="${S.earn.ref}" data-inp="earn" data-k="ref"></div><div class="f"><label>Friend discount (£)</label><input class="inp" type="number" value="${S.earn.friend}" data-inp="earn" data-k="friend"></div></div>${btn('Save rules', 'toast', 'b--p', 'data-v="Loyalty rules saved and logged"')}<p class="xs muted mt">Credit can be used on consultation fees and health shop items.</p>`)}
    ${card('Credit adjustments log', table(['Date', 'Customer', '>Amount', 'Reason', 'By'], S.creditLog), { flush: true })}</div>`;

V.subs = () => `<div class="row g4">${stat('Active', S.subs.filter(s => s[4] === 'Active').length + 314)}${stat('Paused', S.subs.filter(s => s[4] === 'Paused').length + 11)}${stat('Failed payments', S.subs.filter(s => s[4] === 'Payment failed').length, 'Retry scheduled', 'down')}${stat('Monthly recurring revenue', '£54.2k', '↑ 9%', 'up')}</div>
  ${card('Subscriptions', table(['Patient', 'Plan', '>Amount', 'Next payment', 'Status', ''], S.subs.map((s, i) => [`<b>${s[0]}</b>`, s[1], gbp(s[2]), s[3], badge(s[4], s[4] === 'Active' ? 'ok' : s[4] === 'Paused' ? 'warn' : 'bad'), `<div class="flex">${s[4] === 'Payment failed' ? btn('Retry payment', 'sub-retry', 'b--sm b--p', `data-v="${i}"`) : s[4] === 'Paused' ? btn('Resume', 'sub-set', 'b--sm', `data-v="${i}" data-s="Active"`) : btn('Pause', 'sub-set', 'b--sm', `data-v="${i}" data-s="Paused"`)}${btn('Cancel', 'sub-set', 'b--sm b--danger', `data-v="${i}" data-s="Cancelled"`)}</div>`])), { flush: true })}
  ${al('info', 'Each monthly payment is only taken after the clinician approves the patient\'s check-in. Failed payments retry after 3 days, and the patient is notified each time.')}`;

V.users = () => `<div class="row g12">${card('Team', table(['Name', 'Role'], S.users.map(u => [`<div class="tcell"><b>${u[0]}</b><small>${u[1]}</small></div>`, badge(u[2], 'info')])) + `<div style="padding:14px 18px">${btn('Invite team member', 'invite', 'b--p b--sm')}</div>`, { flush: true })}
  ${card('Role permissions', `<div style="padding:14px 18px">${seg(Object.keys(S.perms).map(r => [r, r]), S.roleSel, 'role')}</div>` + table(['Permission', 'Allowed'], PERM_COLS.map((c, i) => [c, sw(S.perms[S.roleSel][i], 'perm', i)])) + `<div style="padding:14px 18px">${al('info', 'Everyone signs in with multi-factor authentication. Permission changes are written to the audit log.')}</div>`, { flush: true })}</div>`;

V.rules = () => `${S.pending ? al('warn', '<b>Changes waiting for approval.</b> Clinical rule changes go live only after the superintendent pharmacist approves them. ' + btn('Approve as superintendent', 'approve-rules', 'b--sm b--p')) : ''}
  <div class="between">${seg([['weight', 'Medical weight loss'], ['cannabis', 'Medicinal cannabis']], S.rulesSvc, 'rsvc')}${btn('Edit question set', 'qset', 'b--sm')}</div>
  <div class="row g2">${card('Clinical blockers & traffic-light rules', table(['Rule', 'Result', 'On'], S.blockers[S.rulesSvc].map((b, i) => [b[0], badge(b[1], b[1] === 'Block' ? 'bad' : 'warn'), sw(b[2], 'blk', i)])), { flush: true })}
    ${card('Prescribing & ordering limits', table(['Medicine', 'Max quantity', 'Per'], S.limits.map((l, i) => [l[0], `<input class="inp" style="width:110px" value="${l[1]}" data-inp="lim" data-v="${i}">`, l[2]])), { flush: true })}</div>
  ${card('Version history', table(['Version', 'Changed by', 'Approved by', 'Date'], [['v3.2', 'Kyro Coles', 'S. Patel (superintendent)', '28 Nov'], ['v3.1', 'S. Patel', 'S. Patel (superintendent)', '04 Nov'], ['v3.0', 'Dr R. Hughes', 'S. Patel (superintendent)', '01 Oct']]), { flush: true })}`;

V.ints = () => `<div class="row g3">${S.ints.map((x, i) => card('', `<div class="between"><div><p class="xs muted">${x[0]}</p><b style="font-size:15px">${x[1]}</b></div>${badge(x[2] === 'Connected' ? '● Connected' : 'Not connected', x[2] === 'Connected' ? 'ok' : '')}</div><p class="small muted mt">${x[3]}</p><div class="flex mt">${x[2] === 'Connected' ? btn('Test connection', 'test', 'b--sm', `data-v="${i}"`) + btn('Settings', 'toast', 'b--sm', `data-v="Opens ${x[1]} settings (demo)"`) : btn('Connect', 'connect', 'b--sm b--p', `data-v="${i}"`)}</div>`)).join('')}</div>`;

V.audit = () => {
  const rows = S.audit.filter(a => S.auditF === 'all' || a[2] === S.auditF);
  return card('Audit log', `<div class="between" style="padding:14px 18px">${seg([['all', 'All'], ['Pharmacy', 'Pharmacy'], ['CD register', 'CD register'], ['Prescribing', 'Prescribing'], ['Settings', 'Settings']], S.auditF, 'auditf')}${btn('Export', 'toast', 'b--sm', 'data-v="Audit log exported (demo)"')}</div>` + table(['Time', 'User', 'Area', 'Action'], rows.map(a => [`<span class="num">${a[0]}</span>`, a[1], badge(a[2]), a[3]])) + `<div style="padding:14px 18px">${al('info', 'The audit log is append-only. Nobody, including admins, can edit or delete entries.')}</div>`, { flush: true });
};

const log = (area, action) => S.audit.unshift([today() + ' ' + now(), 'Kyro Coles', area, action]);
const A = {
  range: el => { S.range = el.dataset.v; render(); },
  vatp: el => { S.vatP = el.dataset.v; render(); },
  'ref-ok': el => { const r = S.refs[+el.dataset.v]; r.st = 'Paid'; r.why = ''; render(); toast(`Reward released to ${r.n}`); },
  'ref-block': el => { const r = S.refs[+el.dataset.v]; r.st = 'Blocked'; render(); toast(`Rewards blocked for ${r.n}. Accounts flagged for review`); },
  credit: el => { const n = $('#cc').value, amt = Math.abs(+$('#ca').value || 0) * +el.dataset.v, c = S.credits.find(x => x[0] === n); c[1] = Math.max(0, c[1] + amt); if (amt > 0) c[2] += amt; S.creditLog.unshift([today(), n, (amt > 0 ? '+' : '−') + gbp(Math.abs(amt)), $('#cr').value, 'Kyro Coles']); log('Loyalty', `${amt > 0 ? 'Added' : 'Removed'} ${gbp(Math.abs(amt))} credit · ${n}`); render(); $('#cc').value = n; toast('Credit updated, customer notified and logged'); },
  earn: el => { S.earn[el.dataset.k] = +el.value; },
  'sub-retry': el => { S.subs[+el.dataset.v][4] = 'Active'; S.subs[+el.dataset.v][3] = '03 Jan'; render(); toast('Payment retried successfully'); },
  'sub-set': el => { S.subs[+el.dataset.v][4] = el.dataset.s; render(); toast(`Subscription ${el.dataset.s.toLowerCase()}. Patient notified`); },
  role: el => { S.roleSel = el.dataset.v; render(); },
  perm: el => { S.perms[S.roleSel][+el.dataset.v] = el.checked ? 1 : 0; log('Settings', `${S.roleSel}: ${PERM_COLS[+el.dataset.v]} ${el.checked ? 'allowed' : 'removed'}`); toast('Permission updated and logged'); },
  invite: () => modal('Invite team member', `<div class="f"><label>Name</label><input class="inp" placeholder="Full name"></div><div class="f"><label>Email</label><input class="inp" placeholder="name@russellsmedical.co.uk"></div><div class="f"><label>Role</label><select class="inp">${Object.keys(S.perms).map(r => `<option>${r}</option>`).join('')}</select></div><div class="f"><label>GPhC / GMC number (clinical roles)</label><input class="inp" placeholder="Checked against the public register"></div>`, btn('Cancel', 'modal-close') + btn('Send invite', 'invite-ok', 'b--p')),
  'invite-ok': () => { closeModal(); toast('Invite sent. MFA set-up is required on first sign-in'); },
  rsvc: el => { S.rulesSvc = el.dataset.v; render(); },
  blk: el => { S.blockers[S.rulesSvc][+el.dataset.v][2] = el.checked; S.pending = true; render(); toast('Change saved as a draft, waiting for superintendent approval'); },
  lim: el => { S.limits[+el.dataset.v][1] = el.value; if (!S.pending) { S.pending = true; render(); } },
  'approve-rules': () => { S.pending = false; log('Settings', 'Clinical rules v3.3 approved by superintendent'); render(); toast('Approved by superintendent: rules v3.3 are live'); },
  qset: () => modal('Question set · ' + (S.rulesSvc === 'weight' ? 'Medical weight loss' : 'Medicinal cannabis'), table(['#', 'Question', 'Type', 'Shown when'], (S.rulesSvc === 'weight' ? [['1', 'Height and weight', 'Number → BMI', 'Always'], ['2', 'Weight-related conditions', 'Multi-choice', 'BMI 27–29.9'], ['3', 'Pregnant / breastfeeding?', 'Yes / No', 'Always'], ['4', 'Pancreatitis history?', 'Yes / No', 'Always'], ['5', 'Previous medication + last dose', 'Text', 'Q4 = Yes']] : [['1', 'Main condition', 'Lookup', 'Always'], ['2', 'Tried two licensed treatments?', 'Yes / No', 'Always'], ['3', 'Psychosis history?', 'Yes / No', 'Always'], ['4', 'Family history of psychosis?', 'Yes / No', 'Q3 = No']])), btn('Add question', 'toast', '', 'data-v="Question editor opens (demo)"') + btn('Close', 'modal-close', 'b--p'), true),
  test: el => toast(`${S.ints[+el.dataset.v][1]}: connection OK (142ms)`),
  connect: el => modal('Connect ' + S.ints[+el.dataset.v][1], `${al('info', 'The PMR connection depends on the vendor providing API access. We confirm this during discovery. Without it, the platform\'s own records cover everything.')}<div class="f mt"><label>API endpoint</label><input class="inp" placeholder="https://api.vendor.example/v1"></div><div class="f"><label>API key</label><input class="inp" type="password" placeholder="Stored encrypted"></div>`, btn('Cancel', 'modal-close') + btn('Save & test', 'toast', 'b--p', 'data-v="Waiting for vendor credentials (demo)"')),
  auditf: el => { S.auditF = el.dataset.v; render(); },
};

RM.boot({
  role: 'admin', portal: 'Admin & reporting', search: 'Search reports, users…',
  user: { i: 'KC', n: 'Kyro Coles', r: 'Owner · Admin' },
  notifList: [['2 referral rewards held for fraud review', 'Today'], ['Subscription payment failed: Tom Wright', '08:02'], ['Clinical rule change waiting for approval', 'Yesterday']],
  nav: [
    { g: 'Overview', items: [{ id: 'dash', t: 'Dashboard', ic: 'home' }] },
    { g: 'Reports', items: [{ id: 'sales', t: 'Sales, profit & revenue', ic: 'chart' }, { id: 'vat', t: 'VAT report', ic: 'file' }, { id: 'refrep', t: 'Refunds report', ic: 'refund' }, { id: 'invrep', t: 'Stock & inventory', ic: 'box' }, { id: 'activity', t: 'Customer & prescription activity', ic: 'users' }] },
    { g: 'Growth', items: [{ id: 'refs', t: 'Referral programme', ic: 'gift', cnt: () => S.refs.filter(r => r.st === 'Held').length, cntW: true }, { id: 'loyalty', t: 'Loyalty & store credit', ic: 'tag' }, { id: 'subs', t: 'Subscriptions', ic: 'repeat' }] },
    { g: 'Settings', items: [{ id: 'users', t: 'Users & roles', ic: 'shield' }, { id: 'rules', t: 'Clinical rules', ic: 'clip' }, { id: 'ints', t: 'Integrations', ic: 'plug' }, { id: 'audit', t: 'Audit log', ic: 'list' }] },
  ],
  guides: {
    dash: ['The owner\'s overview: revenue by service, orders by status, top products, the patient funnel and alerts.', ['Dashboard analytics', 'Sales & order statistics']],
    sales: ['Switch the period. See revenue against cost, order statistics, and profit and margin for each product.', ['Sales & order statistics', 'Profit & revenue reports']],
    vat: ['Choose a quarter to split zero-rated dispensed items from standard-rated sales, then export it for your accountant.', ['VAT reports']],
    refrep: ['Refunds by reason, over time, and the most recent ones.', ['Refund reporting']],
    invrep: ['Stock value, low-stock items, CD balance checks and each product\'s movement for the month.', ['Stock & inventory reporting']],
    activity: ['New patients, assessment outcomes and prescriptions issued over time.', ['Customer & prescription activity']],
    refs: ['Referral performance and conversion. Rewards that match a fraud rule are held. Try Release or Block.', ['Referral tracking (registrations & purchases)', 'Conversion rate monitoring', 'Referral reward tracking', 'Fraudulent activity detection', 'Administrative referral dashboard']],
    loyalty: ['Every customer\'s credit with lifetime totals. Add or remove credit by hand, then check the log.', ['Manual add / remove credit', 'Lifetime rewards earned & redeemed', 'Credit used against purchases']],
    subs: ['Every recurring plan. Retry a failed payment, or pause, resume or cancel a plan.', ['Recurring payments', 'Subscription management', 'Cancellation & renewal']],
    users: ['Team members and what each role can do. Pick a role and switch permissions on or off.', ['Role-based access permissions', 'Clinician & prescriber management']],
    rules: ['Edit blockers and limits without a developer. Changes wait for the superintendent pharmacist to approve them before going live.', ['Clinical assessment forms with conditional questions', 'Clinical blockers & prescribing restrictions', 'Medicine prescribing & ordering limits']],
    ints: ['Every third-party service and its status. Test a connection, or see how the optional PMR is connected.', ['ID verification (AgeChecked / LexisNexis)', 'Video consultations (Wisebee)', 'Payment gateway', 'Courier integration', 'Email & SMS services', 'PMR integration (Titan / RxWeb)']],
    audit: ['Every important action by every user, which can\'t be edited. Filter by area.', ['Activity logs', 'Secure patient data management']],
  },
  views: V, actions: A,
});
})();
