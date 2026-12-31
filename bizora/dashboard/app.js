(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const ic = n => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const money = n => '$' + Math.round(n).toLocaleString('en-US');
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const word = n => ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'][n] || n;
const sum = (a, f) => a.reduce((t, x) => t + f(x), 0);

/* ---------- dates: the demo always runs on the same day ---------- */
const DAY = 864e5, TODAY = '2026-12-30', MON = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
const t = d => Date.parse(d + 'T00:00:00Z'), days = d => Math.round((t(d) - t(TODAY)) / DAY);
const plus = n => new Date(t(TODAY) + n * DAY).toISOString().slice(0, 10);
const short = d => +d.slice(8) + ' ' + MON[+d.slice(5, 7) - 1];

/* ---------- sample data. Every total on screen is worked out from this. ---------- */
const CUSTOMERS = {
  HP: ['Harbour & Pine', 'Boutique hotel', 'Tom Hadley'], AD: ['Alder Dental', 'Dental clinic', 'Dr Ines Costa'],
  KC: ['Kestrel Coffee', 'Coffee roaster', 'Jonah Reed'], FG: ['Fieldhouse Gym', 'Fitness studio', 'Carla Munro'],
  ML: ['Marlow Legal', 'Law firm', 'Edwin Marlow'], TA: ['Tern Architects', 'Architecture practice', 'Sofia Lind'],
  CC: ['Cobalt Cycles', 'Bike shop', 'Amir Haddad'], MF: ['Moss & Fern', 'Plant shop', 'Beth Lowe'],
  OH: ['Oakline Homes', 'House builder', 'Grant Ellis'], LE: ['Lumen Eyewear', 'Eyewear brand', 'Nadia Frost'],
  JI: ['Juniper Interiors', 'Interior design', 'Hana Mori'], VA: ['Verity Accounting', 'Accountants', 'Paul Verity'],
  BS: ['Brightwater School', 'Private school', 'Ruth Adeyemi'], PB: ['Penrose Books', 'Bookshop', 'Felix Dunn'] };
/* customer, project, status, tasks done, tasks in total, due, lead, note */
const PROJECTS = [
  ['KC', 'Online store launch', 'risk', 9, 13, '2027-01-02', 'Leo Brandt', '4 tasks open, launches Saturday'],
  ['ML', 'Brand guidelines', 'wait', 11, 13, '2027-01-08', 'Priya Nair', 'Not approved for 5 days'],
  ['HP', 'Booking site redesign', 'ok', 8, 10, '2027-01-15', 'Priya Nair'], ['LE', 'Product pages', 'ok', 7, 9, '2027-01-22', 'Leo Brandt'],
  ['FG', 'Member booking app', 'ok', 11, 20, '2027-02-19', 'Maya Okafor'], ['AD', 'Local search campaign', 'ok', 6, 12, '2027-02-26', 'Priya Nair'],
  ['TA', 'Portfolio site', 'ok', 3, 9, '2027-03-05', 'Leo Brandt'], ['OH', 'Show home website', 'ok', 5, 14, '2027-03-12', 'Maya Okafor'],
  ['CC', 'Brand refresh', 'ok', 2, 10, '2027-03-26', 'Priya Nair']
].map(([c, name, status, done, total, due, lead, note]) => ({ c, name, status, done, total, due, lead, note }));
const MONTHS = ['2026-07', '2026-08', '2026-09', '2026-10', '2026-11', '2026-12'], NAMES = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], FULL = ['July', 'August', 'September', 'October', 'November', 'December'];
/* paid invoices: customer, amount, day of the month */
const PAID = [
  'HP 6400 3,AD 2450 7,FG 4800 9,ML 3200 14,TA 5200 20,OH 6150 24,BS 3000 30',
  'HP 4800 4,KC 3600 6,VA 2800 11,TA 4600 17,JI 5400 20,AD 2450 25,PB 6150 28',
  'HP 6400 2,OH 7200 8,LE 5300 11,FG 4800 16,ML 3200 21,BS 4200 24,KC 5400 29',
  'HP 4800 2,TA 6800 7,JI 5400 9,AD 2450 14,LE 6250 19,KC 7200 22,VA 2800 27,PB 4200 30',
  'HP 7200 3,OH 8400 6,FG 5200 10,ML 4600 13,BS 4800 17,KC 3600 20,AD 2450 24,LE 7150 27',
  'CC 9200 2,MF 4800 4,TA 6800 8,OH 8400 11,JI 5400 15,HP 4800 17,VA 2800 21,LE 6400 23'];
const OPEN = [[1042, 'HP', 4800, '2026-12-18', 'Booking site, stage 2'], [1047, 'AD', 2450, '2026-12-24', 'Search campaign, December'], [1051, 'KC', 3600, '2027-01-04', 'Online store, stage 2'], [1052, 'FG', 5200, '2027-01-08', 'Booking app, design'], [1053, 'ML', 2400, '2027-01-13', 'Brand guidelines']];
const JOINED = [8, 11, 12, 12, 12, 14], PROJECT_TREND = [5, 6, 6, 7, 8, 9], UNPAID_TREND = [9200, 11400, 8600, 12900, 14600];

function fresh() {
  const taken = new Set(OPEN.map(o => o[0])); let no = 1003;
  const paid = PAID.flatMap((m, i) => m.split(',').map(x => { const [c, a, d] = x.split(' '); do no++; while (taken.has(no)); return { no, c, a: +a, paid: `${MONTHS[i]}-${d.padStart(2, '0')}`, w: 'Project work' }; }));
  return { v: 2, goal: 45000, setup: [1, 1, 1, 0, 0], helped: {}, recent: ['CC', 'MF', 'FG', 'ML'], inv: [...paid, ...OPEN.map(([no, c, a, due, w]) => ({ no, c, a, due, w }))] };
}
const KEY = 'bizora-demo';
const load = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); return s && s.v === 2 && Array.isArray(s.inv) ? s : null; } catch { return null; } };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* private mode: the demo still works until reload */ } };
let S = load() || fresh();

/* ---------- worked-out numbers ---------- */
const open = () => S.inv.filter(i => !i.paid), late = i => !i.paid && days(i.due) < 0, overdue = () => S.inv.filter(late).sort((a, b) => days(a.due) - days(b.due));
const revenue = () => MONTHS.map(m => sum(S.inv.filter(i => i.paid && i.paid.startsWith(m)), i => i.a));
const total = (list) => sum(list, i => i.a);
const owed = c => total(open().filter(i => i.c === c)), paidBy = c => total(S.inv.filter(i => i.c === c && i.paid));
const custState = c => { const o = open().filter(i => i.c === c); return o.some(late) ? 'late' : o.length ? 'due' : 'paid'; };
const project = c => PROJECTS.find(p => p.c === c);
const change = (a, b) => Math.round((b - a) / a * 100);

/* ---------- small pieces ---------- */
const PILL = { late: ['bad', 'Overdue'], due: ['plain', 'Unpaid'], paid: ['good', 'Paid up'], ok: ['good', 'On track'], wait: ['warn', 'Waiting on client'], risk: ['bad', 'At risk'] };
const pill = (k, text) => `<span class="pill ${PILL[k][0]}">${text || PILL[k][1]}</span>`;
const avatar = c => `<span class="av" aria-hidden="true">${c}</span>`;
const who = c => `<span class="who">${avatar(c)}<span><button class="namebtn" data-do="customer" data-c="${c}" data-k="c${c}">${esc(CUSTOMERS[c][0])}</button><small>${CUSTOMERS[c][1]}</small></span></span>`;
const invState = i => i.paid ? pill('paid', 'Paid') : late(i) ? pill('late', plural(-days(i.due), 'day') + ' overdue') : pill('due');
const invWhen = i => { if (i.paid) return 'Paid ' + short(i.paid); const d = days(i.due); return d < 0 ? `${plural(-d, 'day')} overdue` : `Due ${short(i.due)}`; };
const invActions = i => i.paid ? '' : (late(i) || i.reminded ? (i.reminded ? `<span class="sent">${ic('check')}Reminded</span>` : `<button class="btn sm line" data-do="remind" data-no="${i.no}" data-k="r${i.no}" aria-label="Send reminder for INV-${i.no}">Send reminder</button>`) : '') + `<button class="btn sm ${i.reminded || !late(i) ? 'line' : 'soft'}" data-do="paid" data-no="${i.no}" data-k="p${i.no}" aria-label="Mark INV-${i.no} as paid">Mark as paid</button>`;
const bar = (p, tone = '') => `<span class="meter ${tone}" role="img" aria-label="${p}% done"><i style="--w:${p}%"></i></span>`;
const seg = (name, items, on) => `<div class="seg" role="group" aria-label="${name}">${items.map(([v, l, n]) => `<button data-do="filter" data-v="${v}" data-k="f${v}" aria-pressed="${v === on}">${l}${n === undefined ? '' : ` <em>${n}</em>`}</button>`).join('')}</div>`;
const num = (key, v, pre = '') => `<span data-n="${key}" data-v="${v}" data-pre="${pre}">${pre}${v.toLocaleString('en-US')}</span>`;
const head = (title, sub) => `<header class="head"><div><h1 tabindex="-1">${title}</h1><p>${sub}</p></div><button class="btn hot new" data-do="new" data-k="new">${ic('plus')}New invoice</button></header>`;

function curve(p) { /* smooth line that never overshoots the real values */
  const n = p.length, dx = p[1][0] - p[0][0], s = p.slice(1).map((q, i) => (q[1] - p[i][1]) / dx);
  const m = p.map((_, i) => i === 0 ? s[0] : i === n - 1 ? s[n - 2] : s[i - 1] * s[i] <= 0 ? 0 : 2 * s[i - 1] * s[i] / (s[i - 1] + s[i]));
  const f = x => x.toFixed(1);
  return `M${f(p[0][0])} ${f(p[0][1])}` + p.slice(1).map((q, i) => `C${f(p[i][0] + dx / 3)} ${f(p[i][1] + m[i] * dx / 3)} ${f(q[0] - dx / 3)} ${f(q[1] - m[i + 1] * dx / 3)} ${f(q[0])} ${f(q[1])}`).join('');
}
function spark(v) {
  const lo = Math.min(...v), hi = Math.max(...v), p = v.map((x, i) => [4 + i * 16, 30 - (x - lo) / (hi - lo || 1) * 24]), d = curve(p), e = p[p.length - 1];
  return `<svg class="spark" viewBox="0 0 88 36" aria-hidden="true"><path class="sa" d="${d}L${e[0]} 36L4 36Z"/><path class="sl" pathLength="1" d="${d}"/><circle cx="${e[0]}" cy="${e[1].toFixed(1)}" r="4"/></svg>`;
}

/* ---------- views ---------- */
let view = 'overview', filter = { customers: 'all', projects: 'all', invoices: 'open' }, query = { customers: '', invoices: '' }, shownRows = 10;

function tasks() {
  return [...overdue().map(i => ({ c: i.c, icon: 'invoices', tone: 'bad', text: `<b>${money(i.a)}</b>, <span class="late">${plural(-days(i.due), 'day')} late</span>`, done: i.reminded && 'Reminder sent', btn: `<button class="btn sm line" data-do="remind" data-no="${i.no}" data-k="r${i.no}">Send reminder</button>`, after: `<button class="btn sm line" data-do="paid" data-no="${i.no}" data-k="p${i.no}">Mark as paid</button>` })),
    ...PROJECTS.filter(p => p.status !== 'ok').map(p => { const [a, b] = p.status === 'risk' ? ['Assign help', 'Help assigned'] : ['Nudge client', 'Nudge sent']; return { c: p.c, icon: p.status === 'risk' ? 'projects' : 'clock', tone: p.status === 'risk' ? 'bad' : 'warn', text: p.note, done: S.helped[p.c] && b, btn: `<button class="btn sm line" data-do="help" data-c="${p.c}" data-k="h${p.c}">${a}</button>`, after: '' }; })];
}
const kpi = (href, icon, label, n, note, trend) => `<a class="card kpi" href="#${href}"><span class="lab">${ic(icon)}${label}</span><span class="figure"><span class="num">${n}</span>${spark(trend)}</span><span class="note">${note}</span></a>`;
const delta = (n, vs) => `<span class="delta ${n < 0 ? 'dn' : 'up'}">${ic(n < 0 ? 'down' : 'up')}${Math.abs(n)}%</span> ${n < 0 ? 'down' : 'up'} on ${vs}`;

const VIEWS = {
  overview() {
    const r = revenue(), dec = r[5], best = dec >= Math.max(...r), od = overdue(), un = total(open()), todo = tasks(), left = todo.filter(x => !x.done).length, waiting = od.filter(i => !i.reminded).length;
    const next = !od.length ? 'Nothing is overdue.' : waiting ? `${word(waiting)} overdue invoice${waiting === 1 ? ' needs' : 's need'} chasing.` : 'All overdue invoices have been chased.';
    const gap = dec - S.goal;
    return `<header class="head"><div><p>Wednesday 30 December</p><h1 tabindex="-1">${best ? 'December is your best month in six.' : `${money(dec)} in so far this month.`} <span class="${waiting ? 'todo' : ''}">${next}</span></h1></div><button class="btn hot new" data-do="new" data-k="new">${ic('plus')}New invoice</button></header>
    <section class="kpis" aria-label="Key numbers">
     ${kpi('analytics', 'analytics', 'Revenue this month', num('rev', dec, '$'), delta(change(r[4], dec), 'November'), r)}
     ${kpi('customers', 'customers', 'Active customers', num('cust', 14), '<span class="delta up">' + ic('up') + '2 new</span> this month', JOINED)}
     ${kpi('projects', 'projects', 'Active projects', num('proj', 9), '<b>7</b> on track, <b>1</b> waiting, <b>1</b> at risk', PROJECT_TREND)}
     ${kpi('invoices', 'invoices', 'Unpaid invoices', num('unpaid', un, '$'), od.length ? `<span class="late">${money(total(od))} overdue</span>, ${open().length} open` : `${open().length} open, none overdue`, [...UNPAID_TREND, un])}
    </section>
    <div class="duo">
     <section class="card chart"><div class="cardhead"><div><h2>Revenue, last 6 months</h2><p>${num('six', sum(r, x => x), '$')} collected since July</p></div>${pill(gap >= 0 ? 'paid' : 'due', gap >= 0 ? `${money(gap)} over goal` : `${money(-gap)} to goal`)}</div><div class="plot" data-line></div></section>
     <section class="card attention" id="attention"><div class="cardhead"><h2>Needs attention</h2>${left ? `<span class="todo-count">${left} to do</span>` : pill('paid', 'All done')}</div>
      ${todo.length ? `<ul>${todo.map(x => `<li class="${x.done ? 'handled' : ''}"><span class="tile ${x.done ? 'good' : x.tone}">${ic(x.done ? 'check' : x.icon)}</span><div><button class="namebtn" data-do="customer" data-c="${x.c}">${esc(CUSTOMERS[x.c][0])}</button><p>${x.done || x.text}</p></div>${x.done ? x.after : x.btn}</li>`).join('')}</ul>` : `<p class="empty">${ic('check')}Nothing needs you right now.</p>`}</section>
    </div>
    <section class="card recent"><div class="cardhead"><h2>Recent customers</h2><a class="more" href="#customers">See all 14${ic('right')}</a></div>
     <table class="list"><thead class="vh"><tr><th>Customer</th><th>Project</th><th>Payments</th><th>Unpaid</th></tr></thead><tbody>${S.recent.slice(0, 4).map(c => custRow(c, true)).join('')}</tbody></table></section>`;
  },
  customers() {
    const all = Object.keys(CUSTOMERS), n = k => all.filter(c => match(c, k)).length;
    return head('Customers', `${plural(all.length, 'active customer')}, ${n('owes')} with money to pay`) + `<section class="card"><div class="tools"><label class="search">${ic('search')}<span class="vh">Search customers</span><input type="search" placeholder="Search customers" value="${esc(query.customers)}" data-k="q"></label>${seg('Filter customers', [['all', 'All', all.length], ['owes', 'Unpaid', n('owes')], ['late', 'Overdue', n('late')], ['paid', 'Paid up', n('paid')]], filter.customers)}</div><div data-list></div></section>`;
  },
  projects() {
    const n = k => PROJECTS.filter(p => k === 'all' || p.status === k).length;
    return head('Projects', '7 on track, 1 waiting on a client, 1 at risk') + `<div class="tools bare">${seg('Filter projects', [['all', 'All', n('all')], ['ok', 'On track', n('ok')], ['wait', 'Waiting', n('wait')], ['risk', 'At risk', n('risk')]], filter.projects)}</div><div data-list></div>`;
  },
  invoices() {
    const od = overdue(), o = open(), r = revenue(), n = { all: S.inv.length, open: o.length, late: od.length, paid: S.inv.length - o.length };
    const stat = (l, key, v, note, cls = '') => `<div class="card stat ${cls}"><span class="lab">${l}</span><span class="num">${num(key, v, '$')}</span><span class="note">${note}</span></div>`;
    return head('Invoices', o.length ? `${plural(o.length, 'invoice')} still to be paid` : 'Every invoice is paid') + `<section class="stats three" aria-label="Invoice totals">${stat('Unpaid', 'unpaid', total(o), plural(o.length, 'open invoice'))}${stat('Overdue', 'over', total(od), od.length ? `<span class="late">${plural(od.length, 'invoice')} past the due date</span>` : 'Nothing is late')}${stat('Paid in December', 'rev', r[5], plural(S.inv.filter(i => i.paid && i.paid.startsWith(MONTHS[5])).length, 'invoice'))}</section>
    <section class="card"><div class="tools"><label class="search">${ic('search')}<span class="vh">Search invoices</span><input type="search" placeholder="Search invoices" value="${esc(query.invoices)}" data-k="q"></label>${seg('Filter invoices', [['open', 'Unpaid', n.open], ['late', 'Overdue', n.late], ['paid', 'Paid', n.paid], ['all', 'All', n.all]], filter.invoices)}</div><div data-list></div></section>`;
  },
  analytics() {
    const r = revenue(), all = sum(r, x => x), hit = r.filter(x => x >= S.goal).length, best = r.indexOf(Math.max(...r)), paid = S.inv.filter(i => i.paid), max = Math.max(...r, S.goal) * 1.14;
    const top = Object.keys(CUSTOMERS).map(c => [c, paidBy(c)]).sort((a, b) => b[1] - a[1]), rest = top.slice(6), m = top[0][1];
    const stat = (l, v, note) => `<div class="card stat"><span class="lab">${l}</span><span class="num">${v}</span><span class="note">${note}</span></div>`;
    return head('Analytics', 'July to December 2026') + `<section class="stats" aria-label="Summary">${stat('Collected since July', num('six', all, '$'), plural(paid.length, 'paid invoice'))}${stat('Average month', num('avg', Math.round(all / 6), '$'), `Your goal is ${money(S.goal)}`)}${stat('Best month', FULL[best], money(r[best]))}${stat('Average invoice', num('ainv', Math.round(all / paid.length), '$'), 'Across all customers')}</section>
    <div class="duo even"><section class="card"><div class="cardhead"><div><h2>Each month against your goal</h2><p>${hit ? `${plural(hit, 'month')} reached ${money(S.goal)}` : `No month has reached ${money(S.goal)} yet`}</p></div></div>
     <div class="cols" role="img" aria-label="Revenue by month: ${r.map((x, i) => `${FULL[i]} ${money(x)}`).join(', ')}. Goal ${money(S.goal)}."><span class="goal" style="bottom:${S.goal / max * 100}%"><em>Goal ${money(S.goal)}</em></span>${r.map((x, i) => `<span class="col ${x >= S.goal ? 'hit' : ''}" style="--h:${x / max * 100}%;--i:${i}"><i><b>$${(x / 1000).toFixed(1)}K</b></i><small>${NAMES[i]}</small><span class="tip"><b>${money(x)}</b>${x >= S.goal ? `${money(x - S.goal)} over goal` : `${money(S.goal - x)} under goal`}</span></span>`).join('')}</div></section>
     <section class="card"><div class="cardhead"><div><h2>Who the money comes from</h2><p>Paid since July</p></div></div><ul class="rank">${top.slice(0, 6).map(([c, v], i) => `<li><button class="namebtn" data-do="customer" data-c="${c}" data-k="c${c}">${esc(CUSTOMERS[c][0])}</button><span class="hbar"><i style="--w:${v / m * 100}%;--i:${i}"></i></span><b>${money(v)}</b></li>`).join('')}<li class="rest"><span>Other ${rest.length} customers</span><span></span><b>${money(sum(rest, x => x[1]))}</b></li></ul></section></div>`;
  },
  settings() {
    const steps = [['Add your logo to invoices'], ['Import your customers'], ['Create your first project'], ['Turn on automatic reminders', 'Chases late invoices for you', 'Turn on'], ['Connect your bank', 'Matches payments to invoices', 'Connect']], n = sum(S.setup, x => x);
    return head('Settings', 'Your studio, your goal and this demo') + `<div class="settings"><section class="card setup"><div class="cardhead"><div><h2>${n === 5 ? 'You are all set up' : 'Finish setting up'}</h2><p>${n} of 5 done</p></div></div>${bar(n * 20)}<ul>${steps.map(([l, s, b], i) => `<li class="${S.setup[i] ? 'done' : ''}"><span class="tick">${ic('check')}</span><div><b>${l}</b>${s && !S.setup[i] ? `<small>${s}</small>` : ''}</div>${S.setup[i] ? '<span class="vh">Done</span>' : `<button class="btn sm line" data-do="step" data-i="${i}" data-k="s${i}">${b}</button>`}</li>`).join('')}</ul></section>
     <div class="stack"><form class="card goalform"><h2>Monthly revenue goal</h2><p>The dashed line on your charts.</p><div class="inline"><span class="money"><i aria-hidden="true">$</i><input name="goal" type="number" min="1000" max="500000" step="500" inputmode="numeric" value="${S.goal}" required aria-label="Monthly revenue goal in dollars"></span><button class="btn dark" data-k="goal">Save goal</button></div></form>
      <section class="card"><h2>Team</h2><ul class="team">${[['MO', 'Maya Okafor', 'Owner'], ['PN', 'Priya Nair', 'Project lead'], ['LB', 'Leo Brandt', 'Project lead']].map(([a, b, c]) => `<li><span class="av">${a}</span><b>${b}</b><small>${c}</small></li>`).join('')}</ul></section>
      <section class="card"><h2>Demo data</h2><p>Your changes are saved in this browser only. Reset to start again.</p><button class="btn line" data-do="reset" data-k="reset">${ic('reset')}Reset demo</button></section></div></div>`;
  }
};
const match = (c, k) => k === 'all' || (k === 'owes' ? owed(c) > 0 : custState(c) === k);
function custRow(c, small) {
  const p = project(c), o = open().filter(i => i.c === c).sort((a, b) => days(a.due) - days(b.due))[0], u = owed(c);
  return `<tr data-row="${c}"><td>${who(c)}</td>${small ? '' : `<td class="contact">${CUSTOMERS[c][2]}</td>`}<td class="proj">${p ? p.name : '<span class="mute">No open project</span>'}</td><td class="st">${pill(custState(c))}</td>${small ? '' : `<td class="r since"><span class="cap">Paid since July</span>${money(paidBy(c))}</td>`}<td class="r owe"><b>${money(u)}</b><small class="${o && late(o) ? 'late' : ''}">${o ? invWhen(o) : 'Nothing to pay'}</small></td></tr>`;
}
const none = what => `<div class="empty big">${ic('search')}<b>No ${what} found</b><span>Try another word or clear the filter.</span><button class="btn sm line" data-do="clear">Clear search and filter</button></div>`;
function lists() {
  const box = $('[data-list]'); if (!box) return;
  const q = (query[view] || '').trim().toLowerCase(), f = filter[view];
  if (view === 'customers') {
    const rows = Object.keys(CUSTOMERS).filter(c => match(c, f) && CUSTOMERS[c].concat(project(c)?.name || '').join(' ').toLowerCase().includes(q)).sort((a, b) => ({ late: 0, due: 1, paid: 2 }[custState(a)] - { late: 0, due: 1, paid: 2 }[custState(b)]) || CUSTOMERS[a][0].localeCompare(CUSTOMERS[b][0]));
    box.innerHTML = rows.length ? `<table class="list full"><thead><tr><th>Customer</th><th>Contact</th><th>Project</th><th>Payments</th><th class="r">Paid since July</th><th class="r">Unpaid</th></tr></thead><tbody>${rows.map(c => custRow(c)).join('')}</tbody></table><p class="tally" role="status">Showing ${rows.length} of 14</p>` : none('customers');
  } else if (view === 'invoices') {
    const rows = S.inv.filter(i => (f === 'all' || (f === 'open' ? !i.paid : f === 'late' ? late(i) : i.paid)) && `inv-${i.no} ${CUSTOMERS[i.c][0]} ${i.w}`.toLowerCase().includes(q)).sort((a, b) => !!a.paid - !!b.paid || (a.paid ? b.paid.localeCompare(a.paid) || b.no - a.no : a.due.localeCompare(b.due) || a.no - b.no));
    const cut = rows.slice(0, shownRows);
    box.innerHTML = rows.length ? `<table class="list inv"><thead><tr><th>Customer</th><th>Invoice</th><th>Status</th><th class="r">Amount</th><th><span class="vh">Actions</span></th></tr></thead><tbody>${cut.map(i => `<tr data-row="${i.c}"><td>${who(i.c)}</td><td class="proj">INV-${i.no}<small>${esc(i.w)}</small></td><td class="st">${invState(i)}<small>${i.paid ? invWhen(i) : 'Due ' + short(i.due)}</small></td><td class="r owe"><b>${money(i.a)}</b></td><td class="acts">${invActions(i)}</td></tr>`).join('')}</tbody></table><p class="tally" role="status">Showing ${cut.length} of ${rows.length}, ${money(total(rows))} in total</p>${rows.length > cut.length ? '<button class="btn sm line center" data-do="morerows" data-k="mr">Show 10 more</button>' : ''}`
      : q || f === 'all' ? none('invoices') : `<div class="empty big">${ic('check')}<b>${f === 'late' ? 'Nothing is overdue' : 'Nothing is unpaid'}</b><span>You are up to date.</span></div>`;
  } else if (view === 'projects') {
    box.className = 'projects';
    box.innerHTML = PROJECTS.filter(p => f === 'all' || p.status === f).map((p, i) => { const pc = Math.round(p.done / p.total * 100), d = days(p.due), help = p.status === 'ok' ? '' : S.helped[p.c] ? `<span class="sent">${ic('check')}${p.status === 'risk' ? 'Help assigned' : 'Nudge sent'}</span>` : `<button class="btn sm line" data-do="help" data-c="${p.c}" data-k="h${p.c}">${p.status === 'risk' ? 'Assign help' : 'Nudge client'}</button>`;
      return `<article class="card proj-card" style="--i:${i}"><div class="ptop">${pill(p.status)}<span class="${d < 7 ? 'late' : 'mute'}">${d < 7 ? plural(d, 'day') + ' left' : 'Due ' + short(p.due)}</span></div><h2>${p.name}</h2><button class="namebtn sub" data-do="customer" data-c="${p.c}" data-k="c${p.c}">${esc(CUSTOMERS[p.c][0])}</button><div class="pbar"><span>${p.done} of ${p.total} tasks done</span><b>${pc}%</b></div>${bar(pc, p.status === 'risk' ? 'bad' : p.status === 'wait' ? 'warn' : '')}<div class="pfoot"><span class="lead"><span class="av xs" aria-hidden="true">${p.lead.split(' ').map(x => x[0]).join('')}</span>${p.lead}</span>${help}</div></article>`; }).join('');
  }
}

/* ---------- main chart ---------- */
let lineVals = null, stopLine = () => {};
function lineChart(first) {
  const el = $('[data-line]'); if (!el) return;
  const to = revenue(), from = first || !lineVals ? to : lineVals; lineVals = to; stopLine();
  el.innerHTML = `<svg tabindex="0" role="img" aria-label="Revenue by month: ${to.map((x, i) => `${FULL[i]} ${money(x)}`).join(', ')}. Goal ${money(S.goal)}. Use the left and right arrow keys to read each month."></svg><div class="tip" aria-live="polite"></div>`;
  const svg = $('svg', el), tip = $('.tip', el); let geo, on = -1;
  function paint(v) {
    const W = el.clientWidth, H = el.clientHeight; if (!W || !H) return;
    const L = 44, R = 28, T = 24, B = 28, step = Math.max(...to, S.goal) > 6e4 ? 25000 : 20000, max = Math.max(3 * step, Math.ceil(Math.max(...to, S.goal) * 1.02 / step) * step);
    const y = n => T + (H - T - B) * (1 - n / max), p = v.map((n, i) => [L + 16 + i * (W - L - R - 16) / 5, y(n)]), d = curve(p), e = p[5]; geo = { p, v, W };
    const ticks = Array.from({ length: Math.round(max / step) + 1 }, (_, i) => i * step), up = e[1] > T + 8;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#FF5A1F" stop-opacity=".24"/><stop offset="1" stop-color="#FF5A1F" stop-opacity="0"/></linearGradient></defs>${ticks.map(n => `<line class="gl" x1="${L}" x2="${W}" y1="${y(n)}" y2="${y(n)}"/><text class="ax" x="${L - 12}" y="${y(n) + 4}" text-anchor="end">${n ? '$' + n / 1000 + 'K' : '0'}</text>`).join('')}
     <path class="ar" d="${d}L${e[0]} ${y(0)}L${p[0][0]} ${y(0)}Z" fill="url(#g)"/><line class="go" x1="${L}" x2="${W}" y1="${y(S.goal)}" y2="${y(S.goal)}"/><text class="gt" x="${L + 4}" y="${y(S.goal) - 8}">Goal ${money(S.goal)}</text>
     <path class="ln" pathLength="1" d="${d}"/><line class="cx" y1="${T}" y2="${y(0)}"/>${p.map((q, i) => `<text class="ax ${i === 5 ? 'now' : ''}" x="${q[0]}" y="${H - 4}" text-anchor="middle">${NAMES[i]}</text>${i < 5 ? `<circle class="dot" cx="${q[0]}" cy="${q[1]}" r="3.5"/>` : ''}`).join('')}<circle class="halo" cx="${e[0]}" cy="${e[1]}" r="12"/><circle class="end" cx="${e[0]}" cy="${e[1]}" r="6"/><text class="vl" x="${Math.min(e[0] + 26, W)}" y="${up ? e[1] - 16 : e[1] + 28}" text-anchor="end">${money(v[5])}</text>`;
  }
  const show = i => { on = i; el.classList.toggle('on', i >= 0); if (i < 0) return; const [x, y] = geo.p[i], c = $('.cx', svg); c.setAttribute('x1', x); c.setAttribute('x2', x); $$('.dot,.end', svg).forEach((q, k) => q.classList.toggle('hit', k === i));
    tip.innerHTML = `<b>${money(to[i])}</b><span>${FULL[i]}${i ? `, ${Math.abs(change(to[i - 1], to[i]))}% ${to[i] < to[i - 1] ? 'down' : 'up'}` : ''}</span><span>${to[i] >= S.goal ? `${money(to[i] - S.goal)} over goal` : `${money(S.goal - to[i])} under goal`}</span>`;
    const w = tip.offsetWidth; tip.style.transform = `translate(${Math.max(0, Math.min(geo.W - w, x - w / 2))}px,${y > tip.offsetHeight + 16 ? y - tip.offsetHeight - 16 : y + 16}px)`; };
  svg.addEventListener('pointermove', e => { if (!geo) return; const x = e.clientX - svg.getBoundingClientRect().left; let b = 0; geo.p.forEach((q, i) => { if (Math.abs(q[0] - x) < Math.abs(geo.p[b][0] - x)) b = i; }); if (b !== on) show(b); });
  svg.addEventListener('pointerleave', () => show(-1)); svg.addEventListener('blur', () => show(-1));
  svg.addEventListener('keydown', e => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k) { e.preventDefault(); show(on < 0 ? 5 : Math.max(0, Math.min(5, on + k))); } else if (e.key === 'Escape') show(-1); });
  el.classList.toggle('draw', !!first && !calm.matches);
  paint(from);
  const same = from.every((x, i) => x === to[i]), stop = same ? () => {} : tween(700, k => paint(from.map((x, i) => x + (to[i] - x) * k)));
  let w = el.clientWidth, h = el.clientHeight;
  const ro = new ResizeObserver(() => { if (el.clientWidth !== w || el.clientHeight !== h) { w = el.clientWidth; h = el.clientHeight; el.classList.remove('draw'); show(-1); paint(to); } }); ro.observe(el);
  stopLine = () => { stop(); ro.disconnect(); };
}

/* ---------- motion ---------- */
function tween(ms, fn) { /* ends on the exact value, even if the tab is hidden */
  if (calm.matches || document.hidden) { fn(1); return () => {}; }
  let id, start, live = true; const end = setTimeout(() => { if (live) { live = false; cancelAnimationFrame(id); fn(1); } }, ms + 120);
  const go = now => { if (!live) return; start ??= now; const k = Math.min(1, (now - start) / ms); fn(1 - (1 - k) ** 4); if (k < 1) id = requestAnimationFrame(go); else { live = false; clearTimeout(end); } };
  id = requestAnimationFrame(go); return () => { live = false; clearTimeout(end); cancelAnimationFrame(id); };
}
const seen = {}; let stops = [];
function counts() {
  stops.forEach(f => f()); stops = []; const next = {};
  $$('[data-n]').forEach(el => { const k = el.dataset.n, to = +el.dataset.v, from = seen[k] ?? 0; next[k] = to; if (from === to) return;
    stops.push(tween(700, p => { el.textContent = el.dataset.pre + Math.round(from + (to - from) * p).toLocaleString('en-US'); })); });
  Object.assign(seen, next);
}

/* ---------- render ---------- */
const main = $('#view'), firstTime = new Set();
function render(enter) {
  const k = main.contains(document.activeElement) && document.activeElement.dataset.k, had = main.contains(document.activeElement);
  main.innerHTML = VIEWS[view](); lists();
  main.className = 'v-' + view + (enter ? ' enter' : '');
  const od = overdue().length; $$('[data-overdue]').forEach(b => { b.hidden = !od; b.textContent = od; b.setAttribute('aria-label', od + ' overdue'); });
  $$('[data-nav]').forEach(a => a.dataset.nav === view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  $('[data-more]').classList.toggle('cur', view === 'analytics' || view === 'settings');
  mark(); counts(); lineChart(enter && !firstTime.has(view)); firstTime.add(view);
  if (!enter && had) ((k && $(`[data-k="${k}"]`, main)) || $('h1', main)).focus({ preventScroll: true });
  if ($('#customer').open) customer($('#customer').dataset.c);
}
function mark() { const a = $('.side [aria-current]'), m = $('.mark'); if (a) { m.style.transform = `translateY(${a.offsetTop}px)`; m.style.height = a.offsetHeight + 'px'; } }
const ALIAS = { top: 'overview', attention: 'overview', revenue: 'analytics', unpaid: 'invoices', setup: 'settings', view: 'overview' };
function route(first) {
  const h = location.hash.slice(1), v = ALIAS[h] || (VIEWS[h] ? h : 'overview'), moved = v !== view; view = v;
  $$('dialog[open]').forEach(d => d.close());
  if (first === true || moved) { shownRows = 10; document.title = v[0].toUpperCase() + v.slice(1) + ' | Bizora'; render(true); scrollTo(0, 0); if (first !== true) $('h1', main).focus({ preventScroll: true }); }
  if (h === 'attention') { const el = $('#attention'); el.classList.add('ping'); if (first === true) requestAnimationFrame(() => el.scrollIntoView({ block: 'nearest' })); }
}

/* ---------- side panels ---------- */
function sheet(id) { const d = $(id); if (!d.open) d.showModal(); }
function customer(c) {
  const d = $('#customer'), [name, type, contact] = CUSTOMERS[c], p = project(c), list = S.inv.filter(i => i.c === c).sort((a, b) => !!a.paid - !!b.paid || (a.paid ? b.paid.localeCompare(a.paid) : a.due.localeCompare(b.due))), pc = p && Math.round(p.done / p.total * 100);
  const act = document.activeElement?.dataset?.k, inside = d.contains(document.activeElement); d.dataset.c = c;
  const toastIn = d.contains(toast) && toast; if (toastIn) document.body.append(toast);
  d.innerHTML = `<div class="sheethead"><span class="who">${avatar(c)}<span><h2 id="cust-t">${esc(name)}</h2><small>${type}, ${contact}</small></span></span><button class="icon-btn" data-do="close" aria-label="Close">${ic('close')}</button></div>
  <div class="sheetbody"><div class="pair"><div><span class="lab">Paid since July</span><b>${money(paidBy(c))}</b></div><div class="${custState(c) === 'late' ? 'bad' : ''}"><span class="lab">Unpaid</span><b>${money(owed(c))}</b></div></div>
  <h3>Project</h3>${p ? `<div class="mini"><div class="ptop"><b>${p.name}</b>${pill(p.status)}</div>${bar(pc, p.status === 'risk' ? 'bad' : p.status === 'wait' ? 'warn' : '')}<small>${p.done} of ${p.total} tasks done, due ${short(p.due)}</small></div>` : '<p class="mute">No open project.</p>'}
  <h3>Invoices</h3><ul class="invlist">${list.map(i => `<li><div><b>${money(i.a)}</b><small>INV-${i.no}, <span class="${late(i) ? 'late' : ''}">${invWhen(i).replace(/^[PD]/, x => x.toLowerCase())}</span></small></div>${i.paid ? invState(i) : `<div class="acts">${invActions(i)}</div>`}</li>`).join('')}</ul></div>
  <div class="sheetfoot"><button class="btn dark wide" data-do="new" data-c="${c}">${ic('plus')}New invoice for ${esc(name)}</button></div>`;
  if (toastIn) d.append(toast);
  sheet('#customer'); if (inside) ((act && $(`[data-k="${act}"]`, d)) || $('[data-do=close]', d)).focus({ preventScroll: true });
}
const form = $('#invoice form'), after = () => { $('[data-after]').textContent = money(total(open()) + (Math.max(0, Math.round(+form.a.value)) || 0)); };
function newInvoice(c) {
  form.reset(); form.c.innerHTML = Object.entries(CUSTOMERS).sort((a, b) => a[1][0].localeCompare(b[1][0])).map(([k, v]) => `<option value="${k}">${esc(v[0])}</option>`).join('');
  form.c.value = c || S.recent[0]; after(); $('#customer').close(); sheet('#invoice'); if (c) form.w.focus();
}
form.addEventListener('input', after);
form.addEventListener('submit', e => {
  e.preventDefault(); const c = form.c.value, a = Math.round(+form.a.value), no = Math.max(...S.inv.map(i => i.no)) + 1, w = form.w.value.trim() || 'Project work', due = plus(+form.d.value);
  $('#invoice').close();
  act(`INV-${no} created: ${money(a)} for ${CUSTOMERS[c][0]}`, () => { S.inv.push({ no, c, a, due, w }); touch(c); });
});

/* ---------- actions. Each one saves, redraws everything and can be undone. ---------- */
const toast = $('.toast'); let timer, before;
function say(msg, undo) { clearTimeout(timer); ($('dialog[open]') || document.body).append(toast); $('span', toast).textContent = msg; $('button', toast).hidden = !undo; requestAnimationFrame(() => toast.classList.add('on')); timer = setTimeout(() => toast.classList.remove('on'), 5000); }
const touch = c => { S.recent = [c, ...S.recent.filter(x => x !== c)]; };
function act(msg, fn) { before = JSON.stringify(S); fn(); save(); render(); say(msg, true); }
const DO = {
  new: b => newInvoice(b.dataset.c), menu: () => sheet('#menu'), close: b => b.closest('dialog').close(), customer: b => customer(b.dataset.c),
  remind(b) { const i = S.inv.find(x => x.no === +b.dataset.no); act(`Demo reminder sent to ${CUSTOMERS[i.c][0]}. No real email was sent.`, () => { i.reminded = TODAY; }); },
  paid(b) { const i = S.inv.find(x => x.no === +b.dataset.no); act(`${money(i.a)} from ${CUSTOMERS[i.c][0]} marked as paid`, () => { i.paid = TODAY; touch(i.c); }); },
  help(b) { const c = b.dataset.c; act(project(c).status === 'risk' ? `Priya will help with ${CUSTOMERS[c][0]} (demo)` : `Demo nudge sent to ${CUSTOMERS[c][0]}`, () => { S.helped[c] = 1; }); },
  step(b) { const i = +b.dataset.i; act(i === 3 ? 'Automatic reminders are on (demo)' : 'Bank connected (demo, no real account)', () => { S.setup[i] = 1; }); },
  filter(b) { filter[view] = b.dataset.v; shownRows = 10; $$('.seg button', main).forEach(x => x.setAttribute('aria-pressed', x === b)); lists(); },
  clear() { query[view] = ''; filter[view] = 'all'; render(); $('.search input', main)?.focus(); },
  morerows() { shownRows += 10; lists(); ($('[data-k=mr]') || $('.tally')).focus?.(); },
  reset() { $$('dialog[open]').forEach(d => d.close()); act('Demo reset to the starting numbers', () => { S = fresh(); query = { customers: '', invoices: '' }; filter = { customers: 'all', projects: 'all', invoices: 'open' }; }); },
  undo() { if (!before) return; S = JSON.parse(before); before = null; save(); render(); say('Undone'); }
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-do]'); if (b) { DO[b.dataset.do](b); return; }
  if (e.target.matches('dialog')) { e.target.close(); return; }
  if (e.target.closest('.menu a')) $('#menu').close();
  if (e.target.closest('[data-skip]')) { e.preventDefault(); main.focus(); return; }
  const row = e.target.closest('[data-row]'); if (row && !getSelection().toString()) customer(row.dataset.row);
});
document.addEventListener('input', e => { if (e.target.matches('.search input')) { query[view] = e.target.value; shownRows = 10; lists(); } });
document.addEventListener('submit', e => { if (!e.target.matches('.goalform')) return; e.preventDefault(); const g = Math.round(+e.target.goal.value); act(`Goal set to ${money(g)}`, () => { S.goal = g; }); });
$$('dialog').forEach(d => d.addEventListener('close', () => { if (d.contains(toast)) document.body.append(toast); }));
addEventListener('hashchange', route); addEventListener('resize', mark); document.fonts?.ready.then(mark);
route(true);
})();
