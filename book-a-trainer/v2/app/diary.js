/* Diary: everything booked in, as a list or a calendar. My work: everything that needs doing, worked out from the account. The Training Assistant Snapshot on each dashboard shows the top of both. */
(() => {
'use strict';
const { esc, ic, btn, lnk, badge, card, list, to, page, note, F } = A;
const is = r => A.role === r, D = () => A.db, me = () => A.me(), ROLES = ['organisation', 'trainer', 'learner', 'staff'];
const plus = (d, n) => A.iso(new Date(+A.dt(d) + n * 864e5)), byD = (a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : (a.tm || '') < (b.tm || '') ? -1 : 1;
const okS = s => !['Draft', 'Cancelled'].includes(s.st), live = s => s.st === 'Live' && !A.past(s), goS = s => to('session/' + s.id);
const when = d => d === A.today ? 'Today' : d === A.day(1) ? 'Tomorrow' : A.d(d);

/* ---------- everything booked in: also feeds the calendar on each dashboard ---------- */
const it = (s, k, g) => ({ id: s.id + g, s, d: s.d, tm: s.time, len: s.dur, loc: A.place(s), t: s.title, k, g, h: goS(s) });
A.dia = () => { const S = D().sessions, m = me();
  if (is('organisation')) return { items: [...S.filter(s => s.org === m && okS(s)).map(s => it(s, 0, 'mine')), ...S.filter(s => s.org !== m && okS(s) && s.b.some(b => b.o === m)).map(s => it(s, 1, 'bought'))], legend: ['Created by us', 'Places we bought'], groups: [['mine', 'Created by us'], ['bought', 'Places we bought']], all: 'All sessions', types: [['Sessions we created', 'Group and open sessions your organisation runs'], ['Places we bought', 'Sessions run by others that your team is on']] };
  if (is('trainer')) return { items: [...S.filter(s => A.dlv(s) && okS(s)).map(s => it(s, 1, 'del')), ...S.filter(s => A.booked(s) && okS(s)).map(s => it(s, 0, 'at')), ...S.filter(s => s.st === 'Live' && s.req.some(q => q.t === m && q.st === 'Pending')).map(s => it(s, 2, 'rq'))], legend: ['Training booked on', 'Sessions delivering', 'Requested, not yet accepted'], groups: [['at', 'Training booked on'], ['del', 'Sessions delivering'], ['rq', 'Requested to deliver']], all: 'All sessions', types: [['Sessions I am delivering', 'Everything you have accepted'], ['Training I am booked on', 'Sessions you attend as a learner'], ['Requests', 'Asked for, not accepted yet']] };
  if (is('learner')) return { items: S.filter(s => A.booked(s) && okS(s)).map(s => it(s, s.st === 'Completed' ? 1 : 0, s.st === 'Completed' ? 'done' : 'up')), legend: ['Training booked on', 'Completed'], groups: [['up', 'Booked on'], ['done', 'Completed']], all: 'All training', types: [['Training I am booked on', 'Every session you have a place on']] };
  return { items: [...S.filter(s => s.st === 'Live').map(s => it(s, 0, 's')), ...D().alerts.filter(a => !a.done).map(a => ({ id: a.id, d: a.d, t: A.nm(a.e) + ': ' + a.ty, x: a.x, k: 1, g: 'a', h: () => A.alertOpen(a) }))], legend: ['Live sessions', 'Alerts due'], groups: [['s', 'Sessions'], ['a', 'Alerts due']], all: 'Sessions and alerts', types: [['Sessions', 'Every live session'], ['Alerts due', 'Alerts assigned to you']] }; };

/* ---------- my work: late = overdue, go = to deliver or attend, do = to complete, look = to look at ---------- */
A.work = () => { const d = D(), S = d.sessions, m = me(), O = is('organisation'), T = is('trainer'), L = is('learner'), out = [];
  const add = (k, i, t, x, dd, h, cta) => out.push({ id: 'w' + out.length, k: dd && dd < A.today ? 'late' : k, i, t, x, d: dd || '', h, cta });
  if (is('staff')) {
    d.alerts.filter(a => !a.done && a.who === 'u1' && a.d <= A.day(14)).forEach(a => add('go', 'bell', `${A.nm(a.e)}: ${a.ty}`, a.x, a.d, () => A.alertOpen(a), 'Open'));
    d.disputes.filter(x => x.st === 'Escalated').forEach(x => add('do', 'scale', `Decide dispute ${x.ref}`, `${A.nm(x.by)} against ${A.nm(x.ag)}`, '', to('disputes/' + x.id), 'Decide'));
    d.appl.forEach(a => add('do', 'user', `Review ${A.nm(a.t)}`, `Asked to become a trainer on ${A.d(a.at)}`, '', to('activation/' + a.t), 'Review'));
    const ch = d.chats.filter(c => c.st === 'Waiting').length, un = d.smsg.filter(x => x.un).length, low = d.orgs.filter(o => o.cr < 50).length;
    if (ch) add('look', 'phone', `${A.pl(ch, 'live chat')} waiting`, 'A visitor asked to talk to the team', '', to('live-chats'), 'Open chats');
    if (un) add('look', 'chat', A.pl(un, 'unread message'), 'Waiting for the team', '', to('messages'), 'Read');
    if (low) add('look', 'coin', `${A.pl(low, 'organisation')} low on credits`, 'Fewer than 50 credits left', '', to('organisations'), 'View');
    A.ocWork(add);
    return sort(out);
  }
  /* sessions coming up in the next two weeks */
  S.filter(s => live(s) && s.d <= A.day(14)).forEach(s => { const dl = O ? s.org === m : T && A.dlv(s), at = O ? s.org !== m && s.b.some(b => b.o === m) : A.booked(s); if (dl || at) add('go', dl ? 'cal' : 'book', s.title, `${dl ? O ? 'Your session' : 'You are delivering' : O ? 'Your team is attending' : 'You are attending'} · ${s.time} · ${A.place(s)}`, s.d, goS(s), 'Open'); });
  if (T) {
    S.filter(s => s.st === 'Live' && A.dlv(s) && s.d <= A.today).forEach(s => add('do', 'list', `Take the register: ${s.title}`, 'Certificates go out when you sign off', s.d, to('register/' + s.id), 'Take register'));
    S.filter(s => s.st === 'Live' && A.dlv(s) && s.needDocs).forEach(s => add('do', 'doc', `Add documents: ${s.title}`, 'The organiser left these for you to add', s.d, () => A.addDocs(s), 'Add documents'));
    S.filter(s => s.st === 'Live' && s.req.some(q => q.t === m && q.st === 'Pending')).forEach(s => add('look', 'cal', `Reply to a booking request: ${s.title}`, `${A.nm(s.org)} · session on ${A.d(s.d)}`, '', goS(s), 'Reply'));
    d.alloc.filter(a => a.m === m && a.st === 'Pending' && live(A.S(a.s))).forEach(a => add('look', 'cal', `Accept or decline: ${A.S(a.s).title}`, `From ${A.nm(a.by)} · session on ${A.d(A.S(a.s).d)}`, '', to('deliveries'), 'Reply'));
    d.conns.filter(c => c.st === 'Pending in').forEach(c => add('look', 'link', `${A.nm(c.o)} wants to connect`, `Asked on ${A.d(c.at)}`, '', to('connections'), 'Reply'));
    A.oppAsk().forEach(p => add('look', 'star', `${p.n} asked for Opportunities`, 'Give access or decline', '', to('team'), 'Reply'));
  }
  if (O) {
    S.filter(s => s.org === m && live(s) && !s.t).forEach(s => { const n = s.apps.filter(a => a.st === 'New').length; add('do', 'user', n ? `Choose a trainer: ${s.title}` : `Find a trainer: ${s.title}`, n ? `${A.pl(n, 'trainer')} applied` : 'No trainer yet', s.d, goS(s), n ? 'Choose' : 'Find'); });
    S.filter(s => s.org === m && live(s) && s.proposal).forEach(s => add('look', 'cal', `New date suggested: ${s.title}`, `${A.nm(s.proposal.by)} suggested ${A.d(s.proposal.d)}`, '', goS(s), 'Reply'));
    S.filter(s => s.conn === m && s.wait).forEach(s => add('look', 'check', `Approve: ${s.title}`, `Offered to your team by ${A.nm(s.host)}`, '', goS(s), 'Review'));
    d.trainers.filter(t => t.conn === 'Pending in').forEach(t => add('look', 'link', `${t.n} wants to connect`, 'Accept or decline', '', to('trainers/connected'), 'Reply'));
    d.orgInv.forEach(v => add('look', 'mail', `${A.nm(v.o)} invited you to join`, `As ${v.role.toLowerCase()}`, '', () => { A.ss.acct = true; }, 'Reply'));
    const ids = A.team().map(l => l.id), c = d.comp.filter(x => ids.includes(x.l)), ex = c.filter(x => ['Expired', 'Missing'].includes(x.st)).length, so = c.filter(x => x.st === 'Due soon').length;
    if (ex) out.push({ id: 'wx', k: 'late', i: 'chart', t: `${A.pl(ex, 'training record')} expired or missing`, x: 'Training your team should already have', d: '', h: to('compliance'), cta: 'View' });
    if (so) add('do', 'chart', `${A.pl(so, 'training record')} due soon`, 'Book these before they expire', '', to('compliance'), 'View');
  }
  if (L) d.orgReq.forEach(r => add('look', 'link', `${A.nm(r.o)} wants to connect to your account`, `Asked on ${A.d(r.at)}`, '', to('my-organisations'), 'Reply'));
  A.ocWork(add);
  /* the same for everyone */
  if (!O) d.certs.filter(c => c.p === m && c.ren && c.ren <= A.day(60) && !d.certs.some(y => y.p === m && y.iss > c.iss && A.S(y.s).sub === A.S(c.s).sub)).forEach(c => add('do', 'cert', `Renew ${A.S(c.s).sub}`, 'Book again before your certificate expires', c.ren, to('community'), 'Find training'));
  if (!L) { S.filter(s => s.st === 'Draft' && (O ? s.org === m : s.host === m)).forEach(s => add('do', 'edit', `Finish your draft: ${s.title}`, 'Not live yet, so nobody can book', '', to('create/draft/' + s.id), 'Continue'));
    const aw = S.filter(s => s.st === 'Completed' && (O ? s.org === m : !s.org && s.host === m)).reduce((n, s) => n + s.b.filter(b => b.p && b.st === 'Attended' && !d.certs.some(c => c.p === b.p && c.s === s.id)).length, 0); if (aw) add('do', 'cert', `Award ${A.pl(aw, 'certificate')}`, 'These people attended and have no certificate yet', '', to('certificates/issued'), 'Award');
    d.lib.filter(b => b.o === m && !b.arch && b.rev && b.rev <= A.day(14)).forEach(b => add('do', 'doc', `Review document: ${b.t}`, 'Check it is still up to date', b.rev, to('library'), 'Open library')); }
  d.disputes.filter(x => x.wait === m && x.st !== 'Resolved').forEach(x => add('do', 'scale', `Reply to dispute ${x.ref}`, 'It comes to Book A Trainer if there is no reply in 7 days', plus(x.last, 7), to('dispute/' + x.id), 'Reply'));
  const un = d.threads.filter(t => t.un.includes(m)).length; if (un) add('look', 'chat', A.pl(un, 'unread message'), 'Open Messages to reply', '', to('messages'), 'Read');
  if (A.gsPct() < 100) add('look', 'ai', 'Finish your set-up guides', `${A.gsPct()}% done`, '', to('getting-started'), 'Continue');
  return sort(out); };
const RANK = { late: 0, do: 1, go: 2, look: 3 };
/* overdue first, then whatever has a date in the order it is due, then the rest */
const sort = l => l.sort((a, b) => (a.k !== 'late') - (b.k !== 'late') || (a.d || '9').localeCompare(b.d || '9') || RANK[a.k] - RANK[b.k]);
A.lateN = () => A.work().filter(w => w.k === 'late').length;
const goL = () => ({ learner: 'To attend', staff: 'Coming up' })[A.role] || 'To deliver or attend';
const dueB = w => w.k === 'late' ? badge(w.d ? `Overdue since ${A.ds(w.d)}` : 'Overdue', 'b') : w.d === A.today ? badge('Today', 'g') : w.d ? badge(w.d === A.day(1) ? 'Tomorrow' : (w.k === 'go' ? '' : 'Due ') + A.ds(w.d), 'o') : '';

/* ---------- the page ---------- */
const nav = on => A.navtabs([['Diary', to('diary')], ['My work', to('diary/work'), A.work().length]], to(on));
page(ROLES, 'diary', tab => tab === 'work' ? 'My work' : 'Diary', tab => { const X = A.st;
  if (tab === 'work') { const all = A.work(), B = [['late', 'Overdue', 'warn'], ['go', goL(), 'cal'], ['do', 'To complete', 'list'], ['look', 'To look at', 'eye']], on = B.find(b => b[0] === X.box), rows = on ? all.filter(w => w.k === X.box) : all;
    return A.head('Diary', 'Everything your Training Assistant thinks you should focus on. Open each one to work on it, and it leaves the list when it is done.') + nav('diary/work')
      + `<div class="a-ts a-tb4">${B.map(([k, l, i]) => `<button type="button" class="stat a-t ${X.box === k ? 'on' : ''}" aria-pressed="${X.box === k}" data-a="${A.fn(() => { X.box = X.box === k ? '' : k; X.wk_p = 1; })}"><i>${ic(i)}</i><b>${all.filter(w => w.k === k).length}</b><span>${l}</span><em>${X.box === k ? 'Show everything' : 'Show only these'}</em></button>`).join('')}</div>`
      + card(on ? on[1] : 'My work', list({ k: 'wk', rows, find: w => w.t + w.x, ph: 'Search my work', per: 10, card: w => `<div class="a-li a-dv a-wk ${w.k}"><i class="a-wi">${ic(w.i)}</i><span><b>${typeof w.h === 'string' ? `<a href="${w.h}">${esc(w.t)}</a>` : lnk(esc(w.t), w.h)}</b><small>${esc(w.x)}</small></span>${dueB(w)}<span class="a-row">${btn(w.cta, w.h, w.k === 'late' ? '' : 'wh')}</span></div>`, empty: 'Nothing to do here', emptySub: 'New work shows here on its own.' })); }
  const o = A.dia(), v = X.view || 'list', up = X.dv !== 'past', G = Object.fromEntries(o.groups), rows = o.items.filter(x => up ? x.d >= A.today : x.d < A.today).sort((a, b) => up ? byD(a, b) : byD(b, a)), sw = `<span class="a-tabs s" role="group" aria-label="View">${[['list', 'List'], ['cal', 'Calendar']].map(x => `<button type="button" class="${v === x[0] ? 'on' : ''}" aria-pressed="${v === x[0]}" data-a="${A.fn(() => { X.view = x[0]; })}">${x[1]}</button>`).join('')}</span>`;
  return A.head('Diary', is('staff') ? 'Every live session and every alert, in date order.' : 'Everything you have booked in, in one place.', sw) + nav('diary')
    + (v === 'cal' ? A.calCard(o) : card('Booked in', A.tabs('dv', [['up', 'Upcoming', o.items.filter(x => x.d >= A.today).length], ['past', 'Past', o.items.filter(x => x.d < A.today).length]]) + list({ k: 'di', rows, find: x => x.t + (x.loc || '') + (x.x || '') + (x.s ? A.nm(x.s.t) + A.prov(x.s) : ''), ph: 'Search by session, person or place', filters: [{ k: 'g', l: 'Show', o: o.groups }, { k: 'd', l: 'Date', t: 'date', back: up ? 0 : 1 }, { k: 'f', l: 'Where', o: [['Virtual', 'Online'], ['Venue', 'At a venue']], f: (x, y) => !!x.s && (x.s.fmt === 'Virtual') === (y === 'Virtual') }], per: 10, card: x => `<div class="a-li a-dv">${A.dbox(x.d)}<span><b>${typeof x.h === 'string' ? `<a href="${x.h}">${esc(x.t)}</a>` : lnk(esc(x.t), x.h)}</b><small>${x.s ? `${A.dl(x.d)}, ${x.tm} · ${esc(x.loc)}${x.s.t && !A.dlv(x.s) ? ' · ' + esc(A.nm(x.s.t)) : ''}` : `${A.dl(x.d)} · ${esc(x.x)}`}</small></span><span class="a-bds">${[A.today, A.day(1)].includes(x.d) ? badge(when(x.d), 'g') : ''}${badge(G[x.g], x.k === 1 ? 'k' : 'o')}</span><span class="a-row">${btn('Open', x.h, 'wh')}</span></div>`, empty: up ? 'Nothing booked in' : 'Nothing here yet', emptySub: up ? 'New bookings show here on their own.' : '' }))); });

/* ---------- Training Assistant Snapshot, top right of every dashboard ---------- */
A.snap = () => { const w = A.work(), day = A.dia().items.filter(x => x.d === A.today && x.g !== 'rq').sort(byD), rest = w.filter(x => !(x.k === 'go' && x.d === A.today)), late = w.filter(x => x.k === 'late').length;
  const r = [...day.slice(0, 2).map(x => ({ i: 'cal', t: x.t, x: x.tm ? `Today, ${x.tm} · ${x.loc}` : 'Due today', h: x.h })), ...rest.map(x => ({ i: x.i, t: x.t, x: x.k === 'late' ? 'Overdue' : x.d ? x.k === 'go' ? when(x.d) : 'Due ' + when(x.d).replace(/^T/, 't') : x.x, h: x.h, late: x.k === 'late' }))].slice(0, 5);
  return `<section class="card a-c a-snap" aria-label="Training Assistant Snapshot"><div class="a-snh"><i>${ic('ai')}</i><span><h2>Training Assistant Snapshot</h2><small>${is('staff') ? `${day.length || 'Nothing'} due today` : `${day.length || 'Nothing'} booked in today`}${late ? ` · <b>${late} overdue</b>` : ''}</small></span></div>${r.length ? `<div class="a-snl">${r.map(x => `<${typeof x.h === 'string' ? `a href="${x.h}"` : `button type="button" data-a="${A.fn(x.h)}"`} class="${x.late ? 'late' : ''}">${ic(x.i)}<span><b>${esc(x.t)}</b><small>${esc(x.x)}</small></span>${ic('right')}</${typeof x.h === 'string' ? 'a' : 'button'}>`).join('')}</div>` : '<p>You are all caught up.</p>'}<div class="a-snf">${btn(`Open my work${w.length ? ` (${w.length})` : ''}`, to('diary/work'))}${btn('Diary', to('diary'), 'wh')}</div></section>`; };
A.dashTop = sub => `<div class="a-dtop"><div class="h">${A.head(A.greet(), sub)}</div>${A.snap()}<div class="b">${A.banner()}</div></div>`;
})();
