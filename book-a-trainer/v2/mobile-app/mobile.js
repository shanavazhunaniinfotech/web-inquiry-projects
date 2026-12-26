/* Book A Trainer mobile app: the frame, home screens and app-only screens.
   Every other screen is the web dashboard's own page (../app/), so features and example data always match the web app. */
(() => {
'use strict';
const { $, $$, esc, ic, F, btn, lnk, badge, card, note, page, to } = A, tr = A.tr;
const Q = new URLSearchParams(location.search), root = document.documentElement;
const os = Q.get('os') || (/android/i.test(navigator.userAgent) ? 'android' : 'ios'), framed = Q.has('frame');
root.classList.add(os, framed ? 'framed' : 'bareos'); if (Q.has('still')) root.classList.add('still');
document.body.insertAdjacentHTML('afterbegin', `<div class="m-sb" aria-hidden="true"><b>9:41</b><span><svg viewBox="0 0 20 14"><path fill="currentColor" d="M1 10h3v3H1zM6 7h3v6H6zM11 4h3v9h-3zM16 1h3v12h-3z"/></svg><svg viewBox="0 0 20 14"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M2 5c5-4.500 11-4.500 16 0M5 8.500c3-2.700 7-2.700 10 0"/><circle fill="currentColor" cx="10" cy="12" r="1.600"/></svg><svg viewBox="0 0 28 14"><rect x="1" y="1" width="22" height="12" rx="3.500" fill="none" stroke="currentColor" stroke-width="1.500"/><rect x="3.500" y="3.500" width="15" height="7" rx="1.500" fill="currentColor"/><path d="M25 5v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span></div><div class="m-hi" aria-hidden="true"></div>`);

/* ---------- bottom tabs ---------- */
const TABS = {
  organisation: [['Home', 'dashboard', 'home'], ['Training', 'my-teams-training', 'cal'], ['Create', 'create', 'plus', 1], ['Messages', 'messages', 'chat'], ['More', 'more', 'menu']],
  trainer: [['Home', 'dashboard', 'home'], ['Deliveries', 'deliveries', 'cal'], ['Find work', 'opportunities', 'star'], ['Messages', 'messages', 'chat'], ['More', 'more', 'menu']],
  member: [['Home', 'dashboard', 'home'], ['Deliveries', 'deliveries', 'cal'], ['Library', 'library', 'lib'], ['Messages', 'messages', 'chat'], ['More', 'more', 'menu']],
  learner: [['Home', 'dashboard', 'home'], ['My Training', 'my-training', 'book'], ['Community', 'community', 'globe'], ['Messages', 'messages', 'chat'], ['More', 'more', 'menu']],
  staff: [['Home', 'dashboard', 'home'], ['Sessions', 'sessions', 'cal'], ['Live chats', 'live-chats', 'phone'], ['Messages', 'messages', 'chat'], ['More', 'more', 'menu']]
};
A.TABS = TABS;
const un = slug => { const r = A.role, me = A.me(), d = A.db; return slug === 'messages' ? (r === 'staff' ? d.smsg.filter(x => x.un).length : d.threads.filter(t => t.un.includes(me)).length) : slug === 'live-chats' ? (d.chats || []).filter(c => c.st === 'Waiting').length : slug === 'my-teams-training' ? d.sessions.filter(s => s.conn === me && s.wait).length : slug === 'deliveries' ? (r === 'trainer' ? d.sessions.filter(s => s.req.some(q => q.t === me && q.st === 'Pending')).length : d.alloc.filter(a => a.m === me && a.st === 'Pending').length) : slug === 'disputes' ? d.disputes.filter(x => r === 'staff' ? x.st === 'Escalated' : x.wait === me).length : slug === 'connections' ? d.conns.filter(c => c.st === 'Pending in').length : slug === 'notifications' ? d.ntf[r].filter(n => n.un).length : slug === 'getting-started' && A.gsPct ? A.gsPct() + '%' : 0; };
const isRoot = () => TABS[A.role] && TABS[A.role].some(t => t[1] === A.slug && !t[3]) && !A.args.length;
const last = {};
const onTab = () => { const t = TABS[A.role].find(x => x[1] === A.slug); if (t) last[A.role] = t[1]; const UP = { session: ['my-teams-training', 'deliveries', 'my-training', 'sessions'], register: ['deliveries'] }[A.slug]; return t ? t[1] : (UP && TABS[A.role].find(x => UP.includes(x[1])) || [0, last[A.role] || 'more'])[1]; };
const tabs = () => { const on = onTab(); return `<nav class="m-tabs" aria-label="Main">${TABS[A.role].map(([l, s, i, big]) => { const c = s === 'more' ? un('disputes') + un('connections') : un(s); return `<a href="${to(s)}" class="${s === on ? 'on' : ''} ${big ? 'big' : ''}" ${s === on ? 'aria-current="page"' : ''}><i>${ic(i)}${c ? `<em>${c}</em>` : ''}</i><span>${tr(l)}</span></a>`; }).join('')}</nav>`; };

/* ---------- top bar ---------- */
const title = () => { const n = A.now; return typeof n.title === 'function' ? n.title(...A.args) : n.title; };
const me = () => A.role === 'organisation' ? A.av(A.nm(A.me())) : A.role === 'trainer' ? A.face(A.T('t1')) : A.av(A.meName());
const bell = () => `<a class="m-ib" href="${to('notifications')}" aria-label="Notifications, ${un('notifications')} unread">${ic('bell')}${un('notifications') ? `<em>${un('notifications')}</em>` : ''}</a>`;
const find = () => `<a class="m-ib" href="${to('search')}" aria-label="Search">${ic('search')}</a>`;
const ask = () => A.role === 'staff' ? '' : `<button type="button" class="m-ib" aria-label="AI Training Assistant" data-a="${A.fn(() => A.openChat())}">${ic('ai')}</button>`;
const top = () => { const h = new Date().getHours();
  if (A.slug === 'dashboard') return `<header class="m-top home"><a class="m-me" href="${to('more')}" aria-label="Your account">${me()}<span><small>Good ${h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening'}</small><b>${esc(A.meName())}</b></span></a><div>${A.role === 'staff' ? '' : `<a class="m-cr" href="${to('credits')}" aria-label="${A.ac().bal} credits">${ic('coin')}${A.ac().bal}</a>`}${bell()}</div></header>`;
  return `<header class="m-top"><div class="l">${isRoot() ? '' : `<button type="button" class="m-ib bk" aria-label="Back" data-back>${ic(os === 'ios' ? 'left' : 'aback')}</button>`}</div><b class="t">${esc(title())}</b><div>${isRoot() ? find() + bell() : A.slug === 'search' || A.slug === 'more' ? '' : ask()}</div></header>`; };

/* screens that need the whole display: tabs step out of the way */
const full = () => ['create', 'checkout', 'search'].includes(A.slug) || (A.slug === 'messages' && A.args.length) || (A.slug === 'live-chat') || (A.slug === 'live-chats' && A.args.length);

const hist = [], pos = {}; let dir = 'fade';
A.shell = pg => {
  const sh = $('#shell'); if (!sh.firstChild) sh.innerHTML = '<div id="top"></div><main id="main"></main><div id="side"></div>';
  const bare = !A.role || pg.bare, c = document.body.classList; c.toggle('a-full', !!bare); c.toggle('m-notabs', !!bare || full()); document.body.dataset.slug = A.slug || A.path.split('/')[0]; document.body.dataset.role = A.role; c.toggle('m-root', !bare && isRoot());
  A.within('s', () => { A.fill($('#top'), bare ? '' : top()); A.fill($('#side'), bare || full() ? '' : tabs()); });
};
/* after each redraw: filters become a sheet, wizards get a step sheet */
const draw = A.draw;
A.draw = () => { draw(); post(); };
const post = () => {
  const m = $('#main'); if (!m) return;
  $$('.a-fp', m).forEach(p => { if (p.querySelector('.m-fd')) return; const b = p.parentNode.querySelector('.a-fb.on'), n = p.parentNode.querySelector('.a-pg p'); p.insertAdjacentHTML('afterbegin', '<div class="m-fh"><b>Filters</b><button type="button" class="b-x" aria-label="Close filters">' + ic('x') + '</button></div>'); p.insertAdjacentHTML('beforeend', `<div class="m-fd"><button type="button" class="b-btn">${n ? 'Show ' + (/of (\d+)/.exec(n.textContent) || [0, ''])[1] + ' results' : 'Show results'}</button></div>`); $$('.m-fh button,.m-fd button', p).forEach(x => { x.onclick = e => { e.stopPropagation(); b && b.click(); }; }); if (!p.parentNode.querySelector('.m-fb')) { const v = document.createElement('div'); v.className = 'm-fb'; v.onclick = () => b && b.click(); p.before(v); } });
  root.classList.toggle('m-lock', !!m.querySelector('.a-fp')); bar();
};
const bar = () => { const h = $('#main h1'), t = $('.m-top:not(.home) .t'); if (t) { const r = h && h.getBoundingClientRect(); document.body.classList.toggle('m-sc', !h || r.bottom < $('#top').offsetHeight + 4 || !r.height); } };
addEventListener('scroll', bar, { passive: true });
const goBack = () => { const b = $('#main .a-back[href]'); if (hist.length > 1) { history.back(); return; } location.hash = b ? b.getAttribute('href') : to('dashboard'); };
document.addEventListener('click', e => { if (e.target.closest('[data-back]')) { e.preventDefault(); goBack(); } });
const route = A.route;
A.route = () => {
  const h = location.hash, m = $('#main'), old = hist[hist.length - 1]; if (old) pos[old] = scrollY;
  let back = 0; if (h === old) back = 0; else if (hist[hist.length - 2] === h) { hist.pop(); back = 1; dir = 'pop'; } else { hist.push(h); if (hist.length > 40) hist.shift(); dir = 'push'; }
  route(); post();
  if (isRoot() && !back) { dir = 'fade'; }
  if (m && !root.classList.contains('still') && old !== h) { m.classList.remove('a-push', 'a-pop', 'a-fade'); void m.offsetWidth; m.classList.add('a-' + dir); }
  if (back) window.scrollTo(0, pos[h] || 0);
};
A.start = () => { try { history.scrollRestoration = 'manual'; } catch (e) { } A.load(); addEventListener('hashchange', A.route); if (!location.hash) location.replace(location.pathname + location.search + '#/splash'); A.route(); };

/* ---------- home screens ---------- */
const S = () => A.db.sessions, live = s => s.st === 'Live' && !A.past(s), up = (a, b) => a.d < b.d ? -1 : 1;
const nextFor = r => { const my = A.me(); return S().filter(s => live(s) && (r === 'organisation' ? s.org === my || s.b.some(b => b.o === my) : r === 'trainer' ? s.t === my || A.booked(s) : r === 'member' ? A.db.alloc.some(a => a.s === s.id && a.m === my && a.st === 'Accepted') : A.booked(s))).sort(up); };
const when = s => { const n = Math.round((A.dt(s.d) - A.dt(A.today)) / 864e5); return n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : n < 7 ? A.d(s.d, { weekday: 'long' }) : A.ds(s.d); };
const role = { organisation: 'Next session', trainer: 'Next up', member: 'Next delivery', learner: 'Your next session' };
const heroS = s => `<a class="m-next" href="${to('session/' + s.id)}"><img src="${A.img(s.img)}" alt="" width="640" height="360"><span class="a-bd k">${when(s)}, ${s.time}</span><div><small>${role[A.role]}</small><h2>${esc(s.title)}</h2><p>${ic(s.fmt === 'Virtual' ? 'screen' : 'pin')}${A.place(s)} · ${A.durL(s.dur)}</p><p>${ic('team')}${A.taken(s)} of ${s.cap} places${s.t && A.role !== 'trainer' ? ' · ' + esc(A.nm(s.t)) : ''}</p></div><i>${ic('right')}</i></a>`;
const QA = {
  organisation: [['Find a trainer', 'trainers', 'search'], ['Compliance', 'compliance', 'chart'], ['Team', 'team', 'team'], ['Community', 'community', 'globe']],
  trainer: [['Create', 'create/offer', 'plus'], ['Registers', 'deliveries', 'list'], ['Reports', 'reports', 'chart'], ['Community', 'community', 'globe']],
  member: [['Deliveries', 'deliveries', 'cal'], ['Reports', 'reports', 'chart'], ['Library', 'library', 'lib'], ['Profile', 'profile', 'user']],
  learner: [['Find training', 'community', 'search'], ['Certificates', 'certificates', 'cert'], ['Compliance', 'compliance', 'chart'], ['Credits', 'credits', 'coin']],
  staff: [['Organisations', 'organisations', 'grid'], ['Trainers', 'trainers', 'user'], ['Finance', 'finance', 'pound'], ['Disputes', 'disputes', 'scale']]
};
const todo = () => { const r = A.role, my = A.me(), out = [], d = A.db, n = un('disputes'), a = n => n > 1;
  if (r === 'organisation') { const w = un('my-teams-training'); if (w) out.push(['cal', `${A.pl(w, 'session')} to approve`, 'From your connected trainers', 'my-teams-training']); const t = S().filter(s => s.org === my && live(s) && !s.t).length; if (t) out.push(['user', `${A.pl(t, 'session')} need${a(t) ? '' : 's'} a trainer`, 'Find someone to deliver', 'my-teams-training']); }
  if (r === 'trainer') { const w = S().filter(s => s.t === my && s.st === 'Live' && s.d <= A.today); if (w.length) out.push(['list', `${A.pl(w.length, 'register')} to complete`, 'Certificates go out when you sign off', 'register/' + w[0].id]); const c = un('connections'); if (c) out.push(['link', A.pl(c, 'connection request'), 'Reply to connect', 'connections']); }
  if (r === 'learner' && d.orgReq.length) out.push(['link', 'Connection request', `${A.nm(d.orgReq[0].o)} wants to connect`, 'my-organisations']);
  if (n) out.push(['scale', `${A.pl(n, 'dispute')} waiting`, r === 'staff' ? 'Ready for your decision' : 'Your reply is needed', 'disputes']);
  if (r === 'staff' && d.appl.length) out.push(['user', A.pl(d.appl.length, 'trainer activation request'), 'Check and approve', 'trainers']);
  const m = un('messages'); if (m) out.push(['chat', A.pl(m, 'new message'), 'Open your messages', 'messages']);
  return out.length ? `<section class="m-todo"><h2>Needs your attention <em>${out.length}</em></h2><div>${out.map(x => `<a href="${to(x[3])}">${ic(x[0])}<span><b>${x[1]}</b><small>${esc(x[2])}</small></span>${ic('right')}</a>`).join('')}</div></section>` : ''; };
Object.keys(TABS).forEach(r => { const p = A.pages[r + '/dashboard'], f = p.f; p.f = (...x) => { const n = r === 'staff' ? null : nextFor(r)[0];
  return `<h1 class="vh">Home</h1>` + (r === 'staff' ? `<a class="m-ask" href="${to('search')}">${ic('search')}<span>Find a record, session or page</span></a>` : `<button type="button" class="m-ask" data-a="${A.fn(() => A.openChat())}">${ic('ai')}<span>Ask your AI Training Assistant</span>${ic('right')}</button>`) + (n ? heroS(n) : '') + `<nav class="m-qa" aria-label="Quick actions">${QA[r].map(q => `<a href="${to(q[1])}"><i>${ic(q[2])}</i><span>${q[0]}</span></a>`).join('')}</nav>` + todo() + `<div class="m-web">${f(...x)}</div>`; }; });

/* ---------- more: everything else, one tap away ---------- */
const ROLES = Object.keys(TABS), line = (i, l, h, r = '') => typeof h === 'string' ? `<a href="${h}">${ic(i)}<span>${l}</span>${r}${ic('right')}</a>` : `<button type="button" data-a="${A.fn(h)}">${ic(i)}<span>${l}</span>${r}${ic('right')}</button>`;
page(ROLES, 'more', 'More', () => { const r = A.role, d = A.db, o = r === 'organisation', st = r === 'staff', tab = TABS[r].map(t => t[1]);
  const orgs = o ? `<section class="m-set"><h2>Your organisations</h2><div>${d.adminOf.map(x => `<button type="button" data-a="${A.fn(() => { d.nowOrg = x.o; A.vs = {}; A.toast('Switched to ' + A.nm(x.o)); })}">${A.av(A.nm(x.o))}<span>${esc(A.nm(x.o))}<small>${esc(x.role)}</small></span>${x.o === d.nowOrg ? badge('Current') : ic('right')}</button>`).join('')}${d.orgInv.map(v => `<div class="m-inv">${A.av(A.nm(v.o))}<span>${esc(A.nm(v.o))}<small>Invited you as ${esc(v.role.toLowerCase())} · by ${esc(v.by)}</small></span><div class="b-row">${btn('Decline', () => { d.orgInv = d.orgInv.filter(x => x !== v); A.toast('Invitation declined'); }, 'wh')}${btn('Accept', () => { d.orgInv = d.orgInv.filter(x => x !== v); d.adminOf.push({ o: v.o, role: v.role }); d.nowOrg = v.o; A.vs = {}; A.toast('You joined ' + A.nm(v.o)); })}</div></div>`).join('')}${line('plus', 'Add organisation', A.addOrg)}</div></section>` : '';
  return `<h1>More</h1><a class="m-pro" href="${st ? to('settings') : o ? to('org-profile/' + d.nowOrg) : to('profile')}">${me()}<span><b>${esc(o ? A.nm(A.me()) : A.meName())}</b><small>${esc(o ? A.meName() + ' · ' : '')}${A.ROLES[r]} · View profile</small></span>${ic('right')}</a>`
    + (st ? '' : `<div class="m-bal"><div>${ic('coin')}<span><b>${A.cr(A.ac().bal)}</b><small>worth ${A.gbp(A.ac().bal * A.cprice())}</small></span></div>${btn('Buy credits', to('credits'))}</div>`) + orgs
    + A.MENU[r].slice(1).map(g => `<section class="m-grp"><h2>${tr(g[0])}</h2><div>${g.slice(1).map(([l, s, i]) => `<a href="${to(s)}"><i>${ic(i)}</i><span>${tr(l)}</span>${un(s) ? `<em>${un(s)}</em>` : ''}</a>`).join('')}</div></section>`).join('')
    + (r === 'learner' ? `<div class="m-bec"><b>${d.act === 'approved' ? 'You are now a trainer' : d.act === 'pending' ? 'Trainer activation pending' : 'Become A Trainer'}</b><p>${d.act === 'approved' ? 'Your trainer dashboard is open, with the same login.' : d.act === 'pending' ? 'Our team is reviewing your request. We’ll tell you when it is approved or declined.' : 'Fancy delivering sessions yourself? Earn from your expertise on Book A Trainer.'}</p>${d.act === 'pending' ? '' : btn(d.act === 'approved' ? 'Open trainer dashboard' : 'See benefits &amp; criteria', d.act === 'approved' ? '#/trainer/dashboard' : to('become-a-trainer'))}</div>` : '')
    + `<section class="m-set"><h2>App</h2><div>${line('gear', 'Settings', to('settings'))}${line('phone', 'App settings', to('app-settings'))}${line('dl', 'Saved for offline', to('offline'))}${line('globe', 'Language', () => A.open({ t: 'Language', b: () => `<div class="m-pick">${Object.keys(A.LANGS).map(l => `<button type="button" lang="${l}" data-a="${A.fn(() => { A.setLang(l); A.close(); })}">${A.LANGS[l][0]}${l === A.lang() ? ic('check') : ''}</button>`).join('')}</div><p class="a-mu">New sessions you create use this language.</p>` }), `<small>${A.LANGS[A.lang()][0]}</small>`)}${st ? '' : line('ai', 'AI Training Assistant', () => A.openChat()) + line('mail', 'Raise a support ticket', A.ticket)}${line('lock', 'Lock app', '#/unlock')}${line('swap', 'Sign out', '#/welcome/in')}</div></section>`
    + `<section class="m-set"><h2>Prototype: open the app as</h2><div class="m-sw">${['organisation', 'trainer', 'member', 'learner', 'staff'].map(x => `<a href="#/${x}/dashboard" class="${x === r ? 'on' : ''}">${x === 'staff' ? 'Staff' : x === 'member' ? 'Trainer’s team member' : A.ROLES[x]}</a>`).join('')}<button type="button" data-a="${A.fn(() => { A.reset(); A.toast('Example content reset'); })}">Reset demo</button></div></section><p class="m-ver">Book A Trainer app · design prototype</p>`; });

/* ---------- search everything ---------- */
page(ROLES, 'search', 'Search', () => { const s = A.st, q = (s.q || '').trim().toLowerCase(), r = A.role, d = A.db, G = [];
  const pg = A.MENU[r].flatMap(g => g.slice(1)).concat([['Settings', 'settings', 'gear'], ['Notifications', 'notifications', 'bell']]);
  if (q.length > 1) { G.push(['Pages', pg.filter(p => (p[0] + ' ' + tr(p[0])).toLowerCase().includes(q)).map(p => A.li(to(p[1]), ic(p[2]), tr(p[0]), '', ic('right')))]);
    G.push(['Sessions', d.sessions.filter(x => x.title.toLowerCase().includes(q) && (r === 'staff' || A.mine(x) || A.booked(x) || (x.vis !== 'Internal' && live(x)))).slice(0, 8).map(x => A.li(to('session/' + x.id), A.dbox(x.d), esc(x.title), `${x.time} · ${A.place(x)}`, ic('right')))]);
    if (r === 'organisation' || r === 'staff') { G.push(['Trainers', d.trainers.filter(t => t.n.toLowerCase().includes(q)).slice(0, 5).map(t => A.li(to('trainer/' + t.id), A.face(t), esc(t.n), esc(t.subs[0] + ' · ' + t.loc), ic('right')))]); G.push(['Learners', d.learners.filter(t => t.n.toLowerCase().includes(q) && (r === 'staff' || t.o === A.me())).slice(0, 5).map(t => A.li(to('learner/' + t.id), A.av(t.n), esc(t.n), esc(t.job), ic('right')))]); }
    if (r === 'staff') G.push(['Organisations', d.orgs.filter(o => o.n.toLowerCase().includes(q)).slice(0, 5).map(o => A.li(to('organisation/' + o.id), A.av(o.n), esc(o.n), esc(o.loc), ic('right')))]); }
  const hit = G.filter(g => g[1].length);
  return `<h1 class="vh">Search</h1><label class="a-sr m-find">${ic('search')}<input type="search" data-b="q" data-live value="${esc(s.q || '')}" placeholder="Pages, sessions and people" aria-label="Search pages, sessions and people" autocomplete="off"></label>` + (q.length < 2 ? `<section class="m-set"><h2>Try searching for</h2></section><div class="a-chs">${['Safeguarding', 'First aid', 'Dementia', ...(r === 'organisation' || r === 'staff' ? ['Example trainer', 'Example learner'] : ['Moving'])].map(x => `<button type="button" data-a="${A.fn(() => { s.q = x; })}">${x}</button>`).join('')}</div><section class="m-set"><h2>Go to</h2><div>${pg.slice(1, 7).map(p => line(p[2], tr(p[0]), to(p[1]))).join('')}</div></section>` : hit.length ? hit.map(g => card(g[0], g[1].join(''), '', 's')).join('') : A.empty('Nothing found', 'Try another word, or ask the AI Training Assistant.', r === 'staff' ? '' : btn('Ask the assistant', () => A.openChat()))); });

/* ---------- app settings and offline ---------- */
const P = () => A.db.app = A.db.app || { face: true, push: true, sess: true, msg: true, cert: true, wifi: true, save: true, off: ['dt', 'cert'] };
page(ROLES, 'app-settings', 'App settings', () => { const p = P(), sw = (k, l, h) => F.sw(l, p[k], () => { p[k] = !p[k]; A.toast('Saved'); }, h);
  return A.head('App settings', 'These only affect this phone.') + card('Security', sw('face', os === 'ios' ? 'Unlock with Face ID' : 'Unlock with fingerprint', 'You can always use your password.') + A.row(btn('Lock app now', '#/unlock', 'wh'))) + card('Push notifications', sw('push', 'Allow push notifications', 'You can also turn them off in your phone’s settings.') + (p.push ? sw('sess', 'Session reminders', 'The day before and one hour before') + sw('msg', 'New messages', '') + sw('cert', 'Certificates and renewals', '') : '') + A.row(btn('Choose email and in-app alerts', to('settings/notifications'), 'wh'))) + card('Data', sw('save', 'Save my next sessions offline', 'Joining details, documents and certificates') + sw('wifi', 'Download on Wi-Fi only', '') + A.row(btn('See what is saved', to('offline'), 'wh'))) + note('Your account is the same on the web and in the app. Changes you make in one show in the other.', 'swap'); });
page(ROLES, 'offline', 'Saved for offline', () => { const l = A.role === 'staff' ? S().filter(live).sort(up).slice(0, 3) : nextFor(A.role).slice(0, 3), c = A.db.certs.filter(x => x.p === (A.role === 'learner' ? 'l1' : A.role === 'trainer' ? 't1' : 'none')).slice(0, 3), s = A.st;
  return A.head('Saved for offline', 'Open these without a signal, for example at a venue.') + `<div class="m-off">${ic(s.o ? 'warn' : 'check')}<span><b>${s.o ? 'You are offline' : 'You are online'}</b><small>${s.o ? 'Showing what is saved. Changes are sent when you reconnect.' : 'Last saved just now'}</small></span>${lnk(s.o ? 'Go back online' : 'Preview offline', () => { s.o = !s.o; })}</div>` + card('Sessions', l.map(x => A.li(to('session/' + x.id), A.dbox(x.d), esc(x.title), `${x.time} · ${A.place(x)}`, badge('Saved', 'g'))).join('') || '<p>No sessions to save yet.</p>') + (c.length ? card('Certificates', c.map(x => A.li(() => A.cert ? A.cert(x) : A.go(to('certificates')), ic('cert'), esc((A.S(x.s) || {}).title || 'Certificate'), x.code, badge('Saved', 'g'))).join('')) : '') + A.row(btn(s.sv ? 'Saving…' : 'Save again now', () => A.busyThen(s, 'sv', 700, () => A.toast('Everything is saved')), '', s.sv || s.o ? 'disabled' : '')); });

/* ---------- first open: splash, intro, permissions, unlock ---------- */
const auth = (slug, t, f) => page('auth', slug, t, f, { bare: 1 });
auth('splash', 'Book A Trainer', () => `<div class="m-spl"><img src="../../img/bat-logo.png" alt="Book A Trainer" width="230" height="84"><p>Great training starts with <b>the right trainer.</b></p>${btn('Get started', '#/intro/1')}${btn('I already have an account', '#/welcome/in', 'ol')}<small>Design prototype · example content</small></div>`);
const IN = [['7092613-l', 'Find the right trainer', 'Search trainers and sessions by subject, sector and place, then book from your phone.', '50% 20%'], ['8199166-m', 'Run the day from your pocket', 'Registers, joining details, documents and messages stay with each session.', '62% 50%'], ['8199133-l', 'Keep every certificate', 'See what is in date and what is due next, for you or your whole team.', '50% 30%']];
auth('intro', 'Welcome', (n = '1') => { const i = Math.min(3, Math.max(1, +n || 1)), x = IN[i - 1]; return `<div class="m-int"><div class="ph"><img src="${A.img(x[0])}" alt="" style="object-position:${x[3]}">${i < 3 ? '<a href="#/notify">Skip</a>' : ''}</div><div class="tx"><div class="m-dots" role="img" aria-label="Step ${i} of 3">${[1, 2, 3].map(k => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div><h1>${x[1]}</h1><p>${x[2]}</p>${btn(i < 3 ? 'Next' : 'Continue', i < 3 ? '#/intro/' + (i + 1) : '#/notify')}</div></div>`; });
const perm = (i, h, x, list, yes, no, href) => `<div class="m-per"><i>${ic(i)}</i><h1>${h}</h1><p>${x}</p><ul>${list.map(l => `<li>${ic('check')}${l}</li>`).join('')}</ul><div>${btn(yes, href)}${btn(no, href, 'ol')}</div></div>`;
auth('notify', 'Notifications', () => perm('bell', 'Stay up to date', 'We only send what helps you on the day. You can change this at any time.', ['Session reminders and joining details', 'New messages and booking requests', 'Certificates and renewal dates'], 'Allow notifications', 'Not now', '#/welcome'));
auth('faceid', 'Quick unlock', (r = 'organisation') => perm(os === 'ios' ? 'faceid' : 'finger', os === 'ios' ? 'Unlock with Face ID' : 'Unlock with your fingerprint', 'Open the app quickly and keep your records private.', ['Stays on this phone only', 'Your password still works', 'Turn it off in App settings'], os === 'ios' ? 'Use Face ID' : 'Use fingerprint', 'Not now', `#/${r}/dashboard`));
auth('unlock', 'Unlock', (r = 'organisation') => { const s = A.st; return `<div class="m-per lock"><img src="../../img/bat-logo.png" alt="Book A Trainer" width="180" height="66"><button type="button" class="m-bio ${s.w ? 'on' : ''}" aria-label="${os === 'ios' ? 'Use Face ID' : 'Use fingerprint'}" data-a="${A.fn(() => { s.w = 1; setTimeout(() => { s.w = 0; A.go(`#/${r}/dashboard`); }, 900); })}">${ic(s.w ? 'check' : os === 'ios' ? 'faceid' : 'finger')}</button><h1>${s.w ? 'Unlocked' : 'Welcome back'}</h1><p>${os === 'ios' ? 'Tap to unlock with Face ID.' : 'Touch the sensor to unlock.'}</p><div>${btn('Use password', '#/welcome/in', 'ol')}</div><small>Demo: your face or fingerprint is not used.</small></div>`; });
A.authTop = () => '';
})();
