/* QA b43b8c0: after an admin logs out, admin pages go back to the admin log in until they log in again */
(function () { try { if (localStorage.getItem('st-adm-out') === '1' && document.body && document.body.dataset.page !== 'login' && /\/admin\//.test(location.pathname)) location.replace(new URL('../login/', location.href).href); } catch (e) { /* private mode */ } })();
/* Social Tap · Admin portal prototype (Neil, 15 Dec)
   Loaded BEFORE app.js on every admin page: it writes the page into <main class="content"> so app.js can then
   wire the shell, tabs, pagers (data-paginate), charts and modals as on the brand and creator dashboards.
   Sample data only. Changes are kept in this browser (localStorage). All AI is a mock. */
(function () {
  const body = document.body, PAGE = body.dataset.page, MAIN = document.querySelector('main.content');
  const IMG = '../../../img/';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const LS = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } },
  };
  const toast = m => window.stToast && window.stToast(m);
  const Q = new URLSearchParams(location.search);
  const now = () => { const d = new Date(); return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + ', ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); };

  /* ================= Team, roles and "Viewing as" ================= */
  const ROLES = {
    super: { n: 'Super admin', d: 'Everything, including team, prompts and settings.' },
    support: { n: 'Support', d: 'Tickets, messages, disputes, brand and creator accounts.' },
    moderator: { n: 'Content moderator', d: 'Campaigns, content, verification and reports from users.' },
    finance: { n: 'Finance', d: 'Payments, payouts, refunds, disputes and reports.' },
    verification: { n: 'Verification', d: 'AI flags and creator checks.' },
  };
  const ALL_PAGES = ['overview', 'alerts', 'tickets', 'course-requests', 'messages', 'brands', 'creators', 'verification', 'campaigns', 'content', 'disputes', 'payments', 'reports', 'prompts', 'team', 'activity', 'settings',
    // Sales & Bookings (Phase 3b)
    'sales', 'sales-orders', 'sales-support', 'sales-refunds', 'sales-payouts', 'sales-fees', 'sales-attribution', 'sales-approvals', 'sales-integrations', 'sales-emails'];
  const BASE = ['overview', 'alerts', 'tickets', 'messages', 'activity'];
  const PAGES = {
    super: ALL_PAGES,
    support: BASE.concat(['course-requests', 'brands', 'creators', 'campaigns', 'content', 'disputes', 'sales', 'sales-orders', 'sales-support', 'sales-emails']),
    moderator: BASE.concat(['brands', 'creators', 'verification', 'campaigns', 'content', 'sales-approvals']),
    finance: BASE.concat(['brands', 'creators', 'payments', 'disputes', 'reports', 'sales', 'sales-orders', 'sales-refunds', 'sales-payouts', 'sales-fees', 'sales-attribution', 'sales-integrations']),
    verification: BASE.concat(['brands', 'creators', 'verification']),
  };
  // actions: accounts (suspend, edit), moderate (campaigns, content), verify, money (refund, retry), disputes, admin (team, prompts, settings)
  const PERMS = {
    super: ['accounts', 'moderate', 'verify', 'money', 'disputes', 'admin'],
    support: ['accounts', 'disputes'],
    moderator: ['moderate', 'verify'],
    finance: ['money', 'disputes'],
    verification: ['verify'],
  };
  const PERM_ROWS = [
    ['See overview, alerts, tickets and messages', 'all'], ['Brands and creators: view', 'super support moderator finance verification'],
    ['Brands and creators: suspend or edit', 'super support'], ['Broadcast: send to many brands or creators', 'super support'], ['AI flags: review, ask for info, clear', 'super moderator verification'],
    ['Campaigns and content: approve, hide, flag', 'super moderator'], ['Disputes: reply, assign, resolve', 'super support finance'],
    ['Payments: refunds and payout retries', 'super finance'], ['Reports and exports', 'super finance'],
    ['Prompts', 'super'], ['Team and roles', 'super'], ['Platform settings', 'super'],
  ];
  const AS = ROLES[LS.get('st-adm-as', 'super')] ? LS.get('st-adm-as', 'super') : 'super';
  window.ST_ADM = { as: AS, name: ROLES[AS].n, pages: PAGES[AS] };
  const can = p => PERMS[AS].includes(p);
  (function permStyle() {
    const off = ['accounts', 'moderate', 'verify', 'money', 'disputes', 'admin'].filter(p => !can(p));
    if (!off.length) return;
    const st = document.createElement('style');
    st.textContent = off.map(p => `[data-perm="${p}"]`).join(',') + '{display:none !important}';
    document.head.appendChild(st);
  })();

  const TEAM = [
    { id: 't1', n: 'Hannah Cole', s: 'Hannah C.', ini: 'HC', c: 'pk', role: 'super', email: 'hannah@socialtap.co.uk', last: 'Online now', st: 'Active' },
    { id: 't2', n: 'Marcus Bell', s: 'Marcus B.', ini: 'MB', c: 'bl', role: 'support', email: 'marcus@socialtap.co.uk', last: '5 min ago', st: 'Active' },
    { id: 't3', n: 'Priya Nair', s: 'Priya N.', ini: 'PN', c: 'pu', role: 'support', email: 'priya@socialtap.co.uk', last: '20 min ago', st: 'Active' },
    { id: 't4', n: 'Owen Hughes', s: 'Owen H.', ini: 'OH', c: 'gr', role: 'moderator', email: 'owen@socialtap.co.uk', last: '1 hr ago', st: 'Active' },
    { id: 't5', n: 'Leah Morgan', s: 'Leah M.', ini: 'LM', c: 'am', role: 'moderator', email: 'leah@socialtap.co.uk', last: 'Yesterday', st: 'Active' },
    { id: 't6', n: 'Daniel Okafor', s: 'Daniel O.', ini: 'DO', c: '', role: 'finance', email: 'daniel@socialtap.co.uk', last: '2 hr ago', st: 'Active' },
    { id: 't7', n: 'Grace Lin', s: 'Grace L.', ini: 'GL', c: 'pk', role: 'finance', email: 'grace@socialtap.co.uk', last: '3 days ago', st: 'Active' },
    { id: 't8', n: 'Sam Patel', s: 'Sam P.', ini: 'SP', c: 'bl', role: 'verification', email: 'sam@socialtap.co.uk', last: '35 min ago', st: 'Active' },
    { id: 't9', n: 'Ella Wright', s: 'Ella W.', ini: 'EW', c: 'pu', role: 'verification', email: 'ella@socialtap.co.uk', last: 'Invited 14 Dec', st: 'Invited' },
  ];
  TEAM.push(...LS.get('st-adm-team', []));
  // the signed-in admin: the email typed on the log in page decides whose name, email and profile show on every page (QA A-083)
  const newMember = e => { const w = e.split('@')[0].replace(/[^a-z]+/gi, ' ').trim().split(' ').filter(Boolean).map(x => x[0].toUpperCase() + x.slice(1).toLowerCase()); if (!w.length) w.push('Admin');
    return { id: 't-me', n: w.join(' '), s: w[0] + (w[1] ? ' ' + w[1][0] + '.' : ''), ini: (w[1] ? w[0][0] + w[1][0] : w[0].slice(0, 2)).toUpperCase(), c: 'gr', role: 'super', email: e, last: 'Online now', st: 'Active' }; };
  const byEmail = e => TEAM.find(t => t.email.toLowerCase() === e);
  const SIGNED = String(LS.get('st-adm-me', '') || '').toLowerCase();
  if (SIGNED && !byEmail(SIGNED)) TEAM.unshift(newMember(SIGNED));
  const MINE = (SIGNED && byEmail(SIGNED)) || TEAM[0], ME = MINE.id, MY_ROLE = MINE.role, BY = MINE.s + ' (Social Tap)', FIRST = MINE.n.split(' ')[0];
  if (ME !== 't1') TEAM.find(t => t.id === 't1').last = '5 min ago';
  MINE.last = 'Online now'; MINE.st = 'Active';
  Object.assign(window.ST_ADM, { me: { id: ME, s: MINE.s, ini: MINE.ini, roleName: ROLES[MY_ROLE].n, role: MY_ROLE } });
  const tm = id => TEAM.find(t => t.id === id);
  const ini = (t, cls = 'sm') => t ? `<span class="adm-ini ${cls} ${t.c}" title="${esc(t.n)}">${t.ini}</span>` : '';
  const who = id => { const t = tm(id); return t ? `<span class="who">${ini(t)}<span>${esc(t.s)}</span></span>` : '<span class="muted">Unassigned</span>'; };
  const teamOpts = (sel, any) => (any ? '<option value="">Unassigned</option>' : '') + TEAM.filter(t => t.st === 'Active').map(t => `<option value="${t.id}" ${t.id === sel ? 'selected' : ''}>${esc(t.n)} · ${ROLES[t.role].n}</option>`).join('');

  /* ================= Sample data ================= */
  const BRANDS = [
    ['b1', 'Grind & Co.', 'Coffee shop', 'Manchester', 'Growth', 3, 480, 'Active', '2 Sep 2026', 'Neil D.', '#4A2C1D'],
    ['b2', 'FitPulse', 'Fitness', 'Leeds', 'Pro', 4, 2150, 'Active', '12 Jul 2026', 'Kerry Shaw', '#2F6BFF'],
    ['b3', 'Manchester Food Fest', 'Events', 'Manchester', 'Pro', 2, 1640, 'Active', '3 Jun 2026', 'Ade Bello', '#E31276'],
    ['b4', 'Bloom & Stem', 'Florist', 'Salford', 'Starter', 1, 90, 'Pending review', '11 Dec 2026', 'Rosie Fenn', '#12B76A'],
    ['b5', 'Northern Brew Co.', 'Brewery', 'Manchester', 'Growth', 2, 760, 'Active', '19 Aug 2026', 'Liam Carr', '#D98A00'],
    ['b6', 'Little Oak Nursery', 'Childcare', 'Stockport', 'Starter', 1, 120, 'Active', '7 Oct 2026', 'Jo Baines', '#8B3DFF'],
    ['b7', 'Revive Physio', 'Health', 'Altrincham', 'Starter', 1, 60, 'Suspended', '28 Sep 2026', 'Dr. Nina Ross', '#0E0E12'],
    ['b8', 'The Pasta Bar', 'Restaurant', 'Manchester', 'Growth', 2, 940, 'Active', '15 May 2026', 'Marco Lenti', '#C20A62'],
    ['b9', 'Kicks Lab', 'Retail', 'Manchester', 'Pro', 3, 3120, 'Active', '2 Apr 2026', 'Jay Moss', '#2B2B33'],
    ['b10', 'Halo Hair Studio', 'Beauty', 'Chorlton', 'Starter', 1, 210, 'Active', '9 Nov 2026', 'Sade Ola', '#E31276'],
    ['b11', 'Vinyl Corner', 'Retail', 'Stockport', 'Starter', 1, 0, 'Pending review', '13 Dec 2026', 'Pete Lowe', '#6B6B78'],
    ['b12', 'Peak Climbing', 'Fitness', 'Sheffield', 'Growth', 1, 380, 'Active', '21 Oct 2026', 'Hana Ito', '#12B76A'],
    ['b13', 'GreenCart Grocer', 'Grocery', 'Salford', 'Growth', 1, 450, 'Active', '30 Jun 2026', 'Femi Ade', '#0A8A50'],
    ['b14', 'Spin City Bikes', 'Retail', 'Manchester', 'Starter', 0, 0, 'Active', '14 Dec 2026', 'Ruth Kemp', '#2F6BFF'],
  ].map(a => ({ id: a[0], n: a[1], ind: a[2], city: a[3], plan: a[4], camps: a[5], spend: a[6], st: a[7], joined: a[8], contact: a[9], col: a[10] }));
  const br = id => BRANDS.find(b => b.id === id) || BRANDS[0];
  const bInit = b => b.n.replace(/[^A-Za-z ]/g, '').split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const blogo = (b, sz = 40) => b.id === 'b1' ? `<span class="logo-mark" style="width:${sz}px;height:${sz}px;font-size:${Math.round(sz / 4)}px">GRIND<br>&amp; CO.</span>` : `<span class="logo-mark" style="width:${sz}px;height:${sz}px;font-size:${Math.round(sz / 2.6)}px;background:${b.col}">${bInit(b)}</span>`;

  const CREATORS = [
    ['c1', 'Sarah M.', 'ds-sarah.jpg', 'Manchester', 'Food & lifestyle', 23.5, 88, 'Self-reported', 6, 740, 'Active', '14 Nov 2026'],
    ['c2', 'James R.', 'ds-james-r.jpg', 'Salford', 'Coffee & fitness', 11.1, 91, 'Verified', 9, 1180, 'Active', '2 Aug 2026'],
    ['c3', 'Aisha K.', 'ds-aisha.jpg', 'Manchester', 'Local events', 10.1, 84, 'Verified', 7, 860, 'Active', '19 Sep 2026'],
    ['c4', 'Amy L.', 'ds-amy.jpg', 'Didsbury', 'Parenting', 14.7, 72, 'Unverified', 2, 150, 'Active', '1 Dec 2026'],
    ['c5', 'Chloe B.', 'ds-chloe.jpg', 'Chorlton', 'Beauty', 53.2, 79, 'Self-reported', 4, 420, 'Active', '5 Oct 2026'],
    ['c6', 'Daniel O.', 'ds-daniel.jpg', 'Stockport', 'Gaming', 3.1, 58, 'Info requested', 1, 40, 'Under review', '10 Dec 2026'],
    ['c7', 'James T.', 'ds-james-t.jpg', 'Leeds', 'Fitness', 9, 86, 'Verified', 8, 990, 'Active', '22 Jun 2026'],
    ['c8', 'Matt H.', 'ds-matt.jpg', 'Bolton', 'Music', 22, 64, 'Unverified', 1, 60, 'Active', '8 Dec 2026'],
    ['c9', 'Lily P.', '', 'Altrincham', 'Fashion', 7, 77, 'Verified', 5, 610, 'Active', '30 Jul 2026'],
    ['c10', 'Ravi S.', '', 'Didsbury', 'Tech', 6.8, 69, 'Self-reported', 2, 180, 'Active', '17 Oct 2026'],
    ['c11', 'Tom W.', '', 'Sale', 'Sport', 1.9, 61, 'Unverified', 0, 0, 'Active', '12 Dec 2026'],
    ['c12', 'Priya D.', '', 'Manchester', 'Food', 7.3, 82, 'Verified', 6, 700, 'Active', '4 May 2026'],
    ['c13', 'Marcus J.', '', 'Salford', 'Fitness', 2.2, 55, 'Info requested', 0, 0, 'Under review', '11 Dec 2026'],
    ['c14', 'Ella N.', '', 'Stockport', 'Home & garden', 4.9, 74, 'Verified', 3, 330, 'Active', '26 Aug 2026'],
    ['c15', 'Ben A.', '', 'Bury', 'Comedy', 15.2, 80, 'Self-reported', 3, 520, 'Suspended', '3 Sep 2026'],
    ['c16', 'Zara Q.', '', 'Oldham', 'Student life', 1.2, 49, 'Unverified', 0, 0, 'Under review', '14 Dec 2026'],
  ].map((a, i) => ({ id: a[0], n: a[1], img: a[2], city: a[3], niche: a[4], fol: a[5], score: a[6], ver: a[7], collabs: a[8], earn: a[9], st: a[10], joined: a[11], c: ['pk', 'bl', 'pu', 'gr', 'am', ''][i % 6] }));
  // creators who only appear in Sales & Bookings: not in the Creators list, but their page opens (QA B-081)
  const SELLERS = [['c17', 'Maya R.', 'p3.jpg', 'Style & shopping', 18.6, 90, 16, 1240, 'pk'], ['c18', 'Ben K.', 'p6.jpg', 'Menswear', 9.7, 81, 9, 640, 'bl']]
    .map(a => ({ id: a[0], n: a[1], img: a[2], city: 'Manchester', niche: a[3], fol: a[4], score: a[5], ver: 'Verified', collabs: a[6], earn: a[7], st: 'Active', joined: '12 Jan 2026', c: a[8] }));
  const cr = id => CREATORS.concat(SELLERS).find(c => c.id === id) || CREATORS[0];
  const crLink = c => `<a class="ppl" href="../creator/?id=${c.id}">${esc(c.n)}</a>`;
  const cav = (c, cls = 'av-sm') => c.img ? `<img class="av ${cls}" src="${IMG}${c.img}" alt="">` : `<span class="adm-ini ${cls === 'av-sm' ? 'sm' : cls === 'av-xl' ? 'lg' : ''} ${c.c}">${c.n.replace(/[^A-Za-z ]/g, '').split(' ').map(w => w[0]).join('')}</span>`;
  const VB = { 'Verified': 'b-green', 'Self-reported': 'b-amber', 'Unverified': 'b-red', 'Info requested': 'b-blue' };
  const SB = { Active: 'b-green', Live: 'b-green', Paid: 'b-green', Approved: 'b-green', Resolved: 'b-green', Processed: 'b-green', Connected: 'b-green',
    'Pending review': 'b-amber', Pending: 'b-amber', Scheduled: 'b-blue', 'In progress': 'b-blue', 'Awaiting brand': 'b-blue', 'Info requested': 'b-blue', 'Pending reply': 'b-blue', Waiting: 'b-blue', Requested: 'b-blue', Invited: 'b-blue', Draft: 'b-purple',
    Cleared: 'b-green', Completed: 'b-green', 'Blocked: fix needed': 'b-red', Login: 'b-blue', Action: '', New: 'b-pink', Resubmitted: 'b-purple', 'Response needed': 'b-amber', Open: 'b-amber', 'Changes requested': 'b-amber', 'Under review': 'b-amber',
    Flagged: 'b-red', Failed: 'b-red', Suspended: 'b-red', Rejected: 'b-red', Reported: 'b-red', Overdue: 'b-red', Hidden: '', Ended: '', Refunded: '', Removed: 'b-red' };
  const badge = s => `<span class="badge ${SB[s] || ''}">${esc(s)}</span>`;
  const money = n => '£' + Number(n).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const k = n => n >= 1 ? n.toFixed(1).replace(/\.0$/, '') + 'k' : Math.round(n * 1000);

  const VERIF = [
    ['V-301', 'c1', 'Self-reported social', 'Snapchat · 1,200 followers', 'AI couldn\'t read Snapchat (no public stats). Creator added the numbers and ticked "true and accurate".', '15 Dec, 16:40', 'New', 't8'],
    ['V-302', 'c16', 'Age check', 'Date of birth 2008 · ID needed', 'Age entered as 18–24 but the birthday on her linked Instagram suggests 17.', '14 Dec, 18:05', 'New', 't8'],
    ['V-303', 'c4', 'Unverified social', 'Facebook · 5,100 followers', 'Connected, but the account is private so AI can\'t read the audience.', '14 Dec, 11:20', 'New', ''],
    ['V-304', 'c6', 'Self-reported social', 'Twitch · 3,100 followers', 'Screenshot doesn\'t match the profile link. Asked for a new screenshot on 12 Dec.', '12 Dec, 09:12', 'Info requested', 't9'],
    ['V-305', 'c5', 'Self-reported social', 'Pinterest · 4,400 monthly views', 'Pinterest stats are self-reported. Link works and the profile is public.', '11 Dec, 15:30', 'Resubmitted', 't8'],
    ['V-306', 'c10', 'Self-reported social', 'LinkedIn · 1,900 followers', 'AI read 1,640 followers. Creator reported 1,900 (16% higher).', '11 Dec, 10:02', 'New', ''],
    ['V-307', 'c13', 'Profile info', 'Occupation: "Personal trainer"', 'Says "qualified personal trainer". Brands in Fitness may ask for proof.', '10 Dec, 17:45', 'Info requested', 't8'],
    ['V-308', 'c15', 'Self-reported social', 'TikTok · 15,200 followers', 'Follower count jumped by 9,000 in 3 days. Possible bought followers.', '10 Dec, 08:30', 'Resubmitted', 't1'],
    ['V-309', 'c8', 'Unverified social', 'SoundCloud · 900 followers', 'SoundCloud isn\'t a supported network yet. Manual check needed.', '9 Dec, 14:12', 'New', 't9'],
    ['V-310', 'c11', 'Age check', 'Age 18–24 · no ID yet', 'New sign-up from a school email address.', '8 Dec, 19:00', 'Info requested', 't8'],
    ['V-311', 'c2', 'Self-reported social', 'Strava · 600 followers', 'Strava numbers match the screenshot.', '6 Dec, 12:40', 'Approved', 't8'],
    ['V-312', 'c9', 'Profile info', 'Business name "Lily P Styling"', 'Checked with Companies House.', '4 Dec, 10:10', 'Approved', 't9'],
    ['V-313', 'c3', 'Self-reported social', 'Facebook group · 5,000 members', 'Group admin rights confirmed by screenshot.', '3 Dec, 16:55', 'Rejected', 't8'],
  ].map(a => ({ id: a[0], cid: a[1], type: a[2], claim: a[3], note: a[4], at: a[5], st: a[6], as: a[7] }));

  const CAMPS = [
    ['k1', 'Discover Our New Menu', 'b1', 'Invite', 'Live', 150, 24, '20 Dec', 'post12.jpg'],
    ['k2', 'Weekend Brunch Buzz', 'b1', 'Invite', 'Live', 60, 11, '28 Dec', 'post6.jpg'],
    ['k3', 'Winter Warmers Week', 'b1', 'Broadcast', 'Pending review', 60, 0, '31 Jan', 'feed6.jpg'],
    ['k4', 'January Fitness Kick-off', 'b2', 'Broadcast', 'Live', 400, 58, '5 Jan', 'feed3.jpg'],
    ['k5', 'Food Fest Street Team', 'b3', 'Broadcast', 'Live', 120, 37, '10 Jan', 'post9.jpg'],
    ['k6', 'Valentine\'s Bouquets', 'b4', 'Invite', 'Blocked: fix needed', 80, 0, '14 Feb', 'post3.jpg', 'Contact details: "text Rosa on 07700 900123 to agree a price" takes the deal off Social Tap. Remove the number; creators message you here.'],
    ['k7', 'Taproom Tuesdays', 'b5', 'Broadcast', 'Flagged', 70, 12, '24 Jan', 'post7.jpg', 'Alcohol: needs an 18+ only audience and the "Drink responsibly" line.'],
    ['k8', 'Open Day Families', 'b6', 'Invite', 'Live', 50, 8, '18 Jan', 'feed2.jpg'],
    ['k9', 'Back Pain Myths', 'b7', 'Invite', 'Blocked: fix needed', 90, 0, '30 Dec', 'feed4.jpg', 'Misleading claim: "cures back pain in one session" is a health promise. Say what the session involves instead.'],
    ['k10', 'Pasta Night Launch', 'b8', 'Broadcast', 'Live', 75, 29, '9 Jan', 'post1.jpg'],
    ['k11', 'Sneaker Drop', 'b9', 'Invite', 'Ended', 300, 41, '1 Dec', 'feed7.jpg'],
    ['k12', 'New Year New Hair', 'b10', 'Broadcast', 'Live', 45, 16, '15 Jan', 'post4.jpg'],
    ['k13', 'Record Store Day', 'b11', 'Invite', 'Hidden', 40, 2, '20 Apr', 'feed8.jpg', 'Hidden by brand request until their account is checked.'],
    ['k14', 'Boulder Bash', 'b12', 'Broadcast', 'Pending review', 65, 0, '7 Feb', 'feed5.jpg'],
    ['k15', 'Veg Box Trial', 'b13', 'Invite', 'Live', 55, 13, '22 Jan', 'post10.jpg'],
  ].map(a => ({ id: a[0], t: a[1], bid: a[2], type: a[3], st: a[4], reward: a[5], apps: a[6], ends: a[7], img: a[8], flag: a[9] || '' }));
  // campaigns the Campaign check blocked on brand/campaign-new in this browser
  LS.get('st-camp-blocked', []).forEach((c, i) => CAMPS.unshift({ id: 'cb' + i, t: c.title, bid: 'b1', type: c.type || 'Invite', st: 'Blocked: fix needed', reward: parseInt(String(c.reward || '').replace(/\D/g, ''), 10) || 60, apps: 0, ends: '31 Jan', img: 'post12.jpg', flag: c.reasons.join(' '), fresh: true }));
  // broadcast campaigns launched from brand/campaign-new in this browser go to the review queue
  LS.get('st-broadcast', []).forEach((c, i) => CAMPS.unshift({ id: 'bc' + (c.cid || i), cid: c.cid, t: c.title, bid: 'b1', type: 'Broadcast', st: c.wait === false ? 'Live' : 'Pending review', reward: parseInt(String(c.reward).replace(/\D/g, ''), 10) || 60, apps: 0, ends: (c.due || '').replace('Ends ', ''), img: c.img || 'post12.jpg', flag: '', fresh: true }));

  const CONTENT = [
    ['n1', 'Flat white pour, slow-mo', 'c1', 'b1', 'k1', 'Reel', 'post12.jpg', '15 Dec', 96, [], 'Awaiting brand'],
    ['n2', 'Brunch board flat-lay', 'c2', 'b1', 'k2', 'Photo', 'post6.jpg', '15 Dec', 88, ['Logo is small in frame'], 'Awaiting brand'],
    ['n3', '5am workout with FitPulse', 'c7', 'b2', 'k4', 'TikTok', 'feed3.jpg', '14 Dec', 74, ['Missing #ad label', 'Promo code not shown'], 'Changes requested'],
    ['n4', 'Food Fest night market', 'c3', 'b3', 'k5', 'Reel', 'post9.jpg', '14 Dec', 92, [], 'Approved'],
    ['n5', 'Taproom pint pour', 'c15', 'b5', 'k7', 'Reel', 'post7.jpg', '13 Dec', 41, ['Missing #ad label', 'No "Drink responsibly" line', 'Shows someone who may be under 18'], 'Reported'],
    ['n6', 'Pasta night carbonara', 'c12', 'b8', 'k10', 'Photo', 'post1.jpg', '13 Dec', 90, [], 'Approved'],
    ['n7', 'Fresh fade reveal', 'c5', 'b10', 'k12', 'Story', 'post4.jpg', '12 Dec', 85, ['Tag @halohair'], 'Awaiting brand'],
    ['n8', 'Veg box unboxing', 'c14', 'b13', 'k15', 'Reel', 'post10.jpg', '12 Dec', 94, [], 'Approved'],
    ['n9', 'Sneaker try-on haul', 'c9', 'b9', 'k11', 'TikTok', 'feed7.jpg', '11 Dec', 81, ['Music may be copyrighted'], 'Approved'],
    ['n10', 'Nursery open day tour', 'c4', 'b6', 'k8', 'Photo', 'feed2.jpg', '11 Dec', 66, ['Children\'s faces shown without consent note'], 'Changes requested'],
    ['n11', 'Back pain "cure" stretch', 'c13', 'b7', 'k9', 'Reel', 'feed4.jpg', '10 Dec', 38, ['Health claim not allowed', 'Missing #ad label'], 'Reported'],
    ['n12', 'Latte art tutorial', 'c1', 'b1', 'k1', 'Reel', 'feed6.jpg', '9 Dec', 91, [], 'Approved'],
    ['n13', 'Street food crawl', 'c12', 'b3', 'k5', 'Story', 'post3.jpg', '9 Dec', 87, [], 'Approved'],
    ['n14', 'Leg day at FitPulse', 'c2', 'b2', 'k4', 'TikTok', 'feed5.jpg', '8 Dec', 79, ['Promo code not shown'], 'Awaiting brand'],
  ].map(a => ({ id: a[0], t: a[1], cid: a[2], bid: a[3], kid: a[4], type: a[5], img: a[6], at: a[7], score: a[8], issues: a[9], st: a[10] }));

  const DISPUTES = [
    ['D-1041', 'b2', 'c7', 'k4', 'Content not as briefed', 400, '15 Dec', 'New', '', ['Kerry (FitPulse)', 'them', 'The video doesn\'t show our promo code, which was the main ask. We don\'t want to pay the full £400.00.', '15 Dec, 09:10']],
    ['D-1040', 'b5', 'c15', 'k7', 'Brand rejected after posting', 70, '14 Dec', 'Response needed', 't2', ['Ben A.', 'them', 'I posted it on the day they approved and now they say it breaks the rules. I want to be paid.', '14 Dec, 18:32']],
    ['D-1039', 'b1', 'c2', 'k2', 'Late delivery', 60, '13 Dec', 'Pending reply', 't3', ['James R.', 'them', 'I was ill for two days and posted one day late. I told the brand on chat.', '13 Dec, 10:05']],
    ['D-1038', 'b9', 'c9', 'k11', 'Free product not sent', 300, '12 Dec', 'Response needed', 't1', ['Lily P.', 'them', 'The trainers never arrived, so I bought a pair to film. I want the cost back.', '12 Dec, 16:22']],
    ['D-1037', 'b3', 'c3', 'k5', 'Payment amount wrong', 120, '11 Dec', 'New', '', ['Aisha K.', 'them', 'I was paid £90.00, not £120.00. The brief said £120.00 for a Reel plus a Story.', '11 Dec, 12:01']],
    ['D-1036', 'b8', 'c12', 'k10', 'Content used after the end date', 75, '10 Dec', 'Pending reply', 't6', ['Priya D.', 'them', 'The Pasta Bar is still using my photo in paid ads. That wasn\'t in the deal.', '10 Dec, 09:40']],
    ['D-1035', 'b10', 'c5', 'k12', 'Brand asked for extra posts', 45, '9 Dec', 'New', 't3', ['Chloe B.', 'them', 'They now want 3 Stories, not 1, for the same reward.', '9 Dec, 19:15']],
    ['D-1034', 'b6', 'c4', 'k8', 'Content not as briefed', 50, '8 Dec', 'Response needed', 't2', ['Jo (Little Oak)', 'them', 'We asked for no children\'s faces. The photo shows two.', '8 Dec, 11:30']],
    ['D-1033', 'b13', 'c14', 'k15', 'Late delivery', 55, '6 Dec', 'Resolved', 't3', ['Femi (GreenCart)', 'them', 'Content came 4 days late.', '6 Dec, 08:12']],
    ['D-1032', 'b2', 'c2', 'k4', 'Payment amount wrong', 400, '4 Dec', 'Resolved', 't6', ['James R.', 'them', 'The fee was taken twice.', '4 Dec, 14:44']],
    ['D-1031', 'b12', 'c7', 'k14', 'No show at event', 65, '2 Dec', 'Pending reply', 't1', ['Hana (Peak Climbing)', 'them', 'He didn\'t come to Boulder Bash.', '2 Dec, 20:30']],
    ['D-1030', 'b9', 'c10', 'k11', 'Brand rejected after posting', 300, '28 Nov', 'Resolved', 't2', ['Ravi S.', 'them', 'They approved it then took it back.', '28 Nov, 10:00']],
  ].map(a => ({ id: a[0], bid: a[1], cid: a[2], kid: a[3], reason: a[4], amt: a[5], at: a[6], st: a[7], as: a[8], thread: [a[9]] }));

  // proposals either side made through Social Tap (Neil, 15 Dec): admin accepts or rejects them
  DISPUTES.forEach(d => { d.props = { 'D-1041': [{ id: 'pr1', from: 'Brand', amt: 200, note: 'Half, because the promo code was the main ask and isn\'t in the video.', st: 'Open', at: '15 Dec, 11:20' }], 'D-1038': [{ id: 'pr2', from: 'Creator', amt: 300, note: 'The full fee: I bought the trainers myself to film on time.', st: 'Open', at: '13 Dec, 09:05' }], 'D-1036': [{ id: 'pr3', from: 'Brand', amt: 40, note: 'A one-off usage fee for the photo in ads.', st: 'Rejected', at: '11 Dec, 15:40' }] }[d.id] || []; });
  const TX = [
    ['TX-8841', 'b1', 'Discover Our New Menu · creator fees', 150, '15 Dec', 'Paid'], ['TX-8840', 'b2', 'January Fitness Kick-off · top-up', 800, '15 Dec', 'Paid'],
    ['TX-8839', 'b3', 'Food Fest Street Team · creator fees', 360, '14 Dec', 'Paid'], ['TX-8838', 'b8', 'Pasta Night Launch · creator fees', 225, '14 Dec', 'Pending'],
    ['TX-8837', 'b9', 'Sneaker Drop · creator fees', 900, '13 Dec', 'Paid'], ['TX-8836', 'b5', 'Taproom Tuesdays · top-up', 280, '13 Dec', 'Paid'],
    ['TX-8835', 'b10', 'New Year New Hair · creator fees', 90, '12 Dec', 'Paid'], ['TX-8834', 'b1', 'Weekend Brunch Buzz · creator fees', 60, '12 Dec', 'Paid'],
    ['TX-8833', 'b13', 'Veg Box Trial · creator fees', 165, '11 Dec', 'Paid'], ['TX-8832', 'b6', 'Open Day Families · creator fees', 100, '10 Dec', 'Refunded'],
    ['TX-8831', 'b12', 'Boulder Bash · top-up', 380, '9 Dec', 'Paid'], ['TX-8830', 'b7', 'Back Pain Myths · creator fees', 90, '8 Dec', 'Pending'],
    ['TX-8829', 'b2', 'Plan upgrade · Pro (monthly)', 99, '1 Dec', 'Paid'], ['TX-8828', 'b9', 'Plan · Pro (monthly)', 99, '1 Dec', 'Paid'],
  ].map(a => ({ id: a[0], bid: a[1], d: a[2], amt: a[3], at: a[4], st: a[5] }));
  const PAYOUTS = [
    ['PO-5521', 'c1', 'Discover Our New Menu', 150, '22 Dec', 'Scheduled'], ['PO-5520', 'c3', 'Food Fest Street Team', 120, '15 Dec', 'Paid'],
    ['PO-5519', 'c7', 'January Fitness Kick-off', 400, '15 Dec', 'Failed', 'Bank details closed. Creator asked to update them.'], ['PO-5518', 'c12', 'Pasta Night Launch', 75, '14 Dec', 'Paid'],
    ['PO-5517', 'c2', 'Weekend Brunch Buzz', 60, '21 Dec', 'Scheduled'], ['PO-5516', 'c9', 'Sneaker Drop', 300, '13 Dec', 'Paid'],
    ['PO-5515', 'c5', 'New Year New Hair', 45, '13 Dec', 'Failed', 'Sort code doesn\'t match the account name.'], ['PO-5514', 'c14', 'Veg Box Trial', 55, '12 Dec', 'Paid'],
    ['PO-5513', 'c4', 'Open Day Families', 50, '20 Dec', 'Scheduled'], ['PO-5512', 'c15', 'Taproom Tuesdays', 70, '—', 'On hold', 'On hold while dispute D-1040 is open.'],
    ['PO-5511', 'c10', 'Sneaker Drop', 300, '10 Dec', 'Paid'], ['PO-5510', 'c3', 'Food Fest Street Team', 120, '9 Dec', 'Paid'],
    ['PO-5509', 'c2', 'January Fitness Kick-off', 400, '8 Dec', 'Paid'], ['PO-5508', 'c12', 'Street food crawl', 120, '6 Dec', 'Paid'],
  ].map(a => ({ id: a[0], cid: a[1], d: a[2], amt: a[3], at: a[4], st: a[5], why: a[6] || '' }));
  SB['On hold'] = 'b-amber';
  const FEES = TX.filter(t => t.st !== 'Refunded').slice(0, 12).map((t, i) => ({ id: 'FE-' + (3301 - i), tx: t.id, bid: t.bid, rate: t.d.includes('Plan') ? '—' : '10%', amt: t.d.includes('Plan') ? t.amt : Math.round(t.amt * 0.1), at: t.at, kind: t.d.includes('Plan') ? 'Subscription' : 'Platform fee' }));
  const REFUNDS = [
    ['RF-210', 'b6', 'TX-8832', 100, 'Campaign cancelled before any creator started', 't6', '10 Dec', 'Processed'],
    ['RF-209', 'b2', 'TX-8790', 400, 'Fee taken twice (dispute D-1032)', 't6', '5 Dec', 'Processed'],
    ['RF-208', 'b13', 'TX-8771', 25, 'Late delivery: part refund (dispute D-1033)', 't3', '7 Dec', 'Processed'],
    ['RF-207', 'b9', 'TX-8750', 150, 'Creator no-show', 't7', '30 Nov', 'Processed'],
    ['RF-206', 'b4', 'TX-8744', 90, 'Plan downgrade', 't7', '28 Nov', 'Processed'],
    ['RF-205', 'b8', 'TX-8721', 75, 'Duplicate payment', 't6', '22 Nov', 'Processed'],
    ['RF-204', 'b10', 'TX-8702', 45, 'Brand closed account', 't7', '18 Nov', 'Processed'],
    ['RF-203', 'b3', 'TX-8690', 120, 'Event cancelled', 't6', '12 Nov', 'Processed'],
    ['RF-202', 'b12', 'TX-8655', 65, 'Wrong plan charged', 't7', '3 Nov', 'Processed'],
  ].map(a => ({ id: a[0], bid: a[1], tx: a[2], amt: a[3], why: a[4], by: a[5], at: a[6], st: a[7] }));

  const TICKETS = [
    ['T-2215', 'Can\'t connect my TikTok', 'c4', 'Technical', 'Medium', '15 Dec, 16:02', 'Today 18:00', 'New', '', 0, 'It keeps saying "something went wrong" after I log in to TikTok.'],
    ['T-2214', 'Payout failed twice', 'c7', 'Payments', 'High', '15 Dec, 14:40', 'Today 16:40', 'In progress', 't6', 1, 'My £400.00 payout failed again. I changed banks last month.'],
    ['T-2213', 'How do Broadcast campaigns work?', 'b4', 'Campaign', 'Low', '15 Dec, 11:15', '17 Dec', 'New', '', 0, 'If we broadcast, who sees it? Can we limit it to Salford?'],
    ['T-2212', 'Account still pending', 'b11', 'Account', 'Medium', '14 Dec, 17:30', '15 Dec, 17:30', 'New', 't2', 1, 'We signed up two days ago and still can\'t launch anything.'],
    ['T-2211', 'Report: inappropriate DM', 'c5', 'Safety', 'High', '14 Dec, 22:10', '15 Dec, 10:10', 'In progress', 't1', 1, 'A brand contact sent me messages that made me uncomfortable. Screenshots attached.'],
    ['T-2210', 'Change our company name', 'b13', 'Account', 'Low', '14 Dec, 09:00', '18 Dec', 'Waiting', 't3', 0, 'We\'re now "GreenCart Grocers Ltd". Can you update it?'],
    ['T-2209', 'Invoice for November', 'b9', 'Payments', 'Medium', '13 Dec, 15:20', '16 Dec', 'In progress', 't7', 0, 'Please send a VAT invoice for November.'],
    ['T-2208', 'Video won\'t upload', 'c12', 'Technical', 'Medium', '13 Dec, 12:05', '14 Dec, 12:05', 'In progress', 't2', 1, 'My 2 GB video gets stuck at 90%.'],
    ['T-2207', 'Delete my account', 'c11', 'Account', 'Medium', '12 Dec, 19:48', '19 Dec', 'New', '', 0, 'Please delete my account and data.'],
    ['T-2206', 'Wrong follower count shown', 'c10', 'Technical', 'Low', '12 Dec, 10:30', '16 Dec', 'Waiting', 't3', 0, 'My LinkedIn shows 1,640 but I have 1,900.'],
    ['T-2205', 'Add a second team member', 'b3', 'Account', 'Low', '11 Dec, 14:00', '15 Dec', 'Resolved', 't2', 0, 'How do I add our marketing manager?'],
    ['T-2204', 'Brand ghosted me after posting', 'c9', 'Campaign', 'High', '11 Dec, 09:22', '12 Dec, 09:22', 'In progress', 't1', 1, 'Kicks Lab hasn\'t replied for 6 days and my payout is waiting.'],
    ['T-2203', 'Two-step code not arriving', 'b5', 'Technical', 'High', '10 Dec, 08:15', '10 Dec, 12:15', 'Resolved', 't2', 0, 'The email code never comes through.'],
    ['T-2202', 'Can I promote vapes?', 'b14', 'Campaign', 'Medium', '9 Dec, 16:40', '11 Dec', 'Resolved', 't4', 0, 'We sell e-bikes and want to add vapes to our shop. Can we promote them?'],
    ['T-2201', 'Refund for cancelled event', 'b3', 'Payments', 'Medium', '8 Dec, 11:00', '12 Dec', 'Resolved', 't6', 0, 'Our pop-up was cancelled. Can we get the £120.00 back?'],
  ].map(a => ({ id: a[0], t: a[1], from: a[2], type: a[3], pri: a[4], at: a[5], due: a[6], st: a[7], as: a[8], late: !!a[9], thread: [[a[2][0] === 'b' ? br(a[2]).n : cr(a[2]).n, 'them', a[10], a[5]]] }));
  // Course requests (Neil, 17 Dec 1:55 PM): asked on brand Training → "What do you need help with?" when no course matched.
  // Requests made in this browser (localStorage st-course-reqs) come first, then the sample ones.
  const CREQ_ST = ['New', 'Planned', 'Added', 'Notified'];
  const CREQS = LS.get('st-course-reqs', []).map(r => ({ id: r.id, at: r.at, bid: 'b1', co: r.co, name: r.name, email: r.email, q: r.q, st: r.st || 'New', who: r.who, live: true })).concat([
    ['CR-4126', '16 Dec 2026, 15:42', 'b8', 'marco@thepastabar.co.uk', 'How to run a tasting night with creators', 'New'],
    ['CR-4125', '16 Dec 2026, 10:05', 'b10', 'sade@halohair.co.uk', 'Before and after photos that follow the rules', 'New'],
    ['CR-4124', '15 Dec 2026, 18:20', 'b2', 'kerry@fitpulse.co.uk', 'Using TikTok ads alongside creator posts', 'New'],
    ['CR-4123', '15 Dec 2026, 09:31', 'b6', 'jo@littleoaknursery.co.uk', 'Getting parents to leave Google reviews', 'Planned'],
    ['CR-4122', '14 Dec 2026, 16:12', 'b5', 'liam@northernbrew.co.uk', 'Promoting alcohol responsibly with creators', 'Planned'],
    ['CR-4121', '13 Dec 2026, 13:48', 'b12', 'hana@peakclimbing.co.uk', 'Seasonal campaigns for winter', 'New'],
    ['CR-4120', '12 Dec 2026, 11:02', 'b3', 'ade@mcrfoodfest.co.uk', 'Selling event tickets through creators', 'Added'],
    ['CR-4119', '11 Dec 2026, 17:55', 'b13', 'femi@greencartgrocer.co.uk', 'Email marketing basics', 'Planned'],
    ['CR-4118', '10 Dec 2026, 14:30', 'b9', 'jay@kickslab.co.uk', 'Running a product drop with Instagram reels', 'Notified'],
    ['CR-4117', '9 Dec 2026, 10:18', 'b4', 'rosie@bloomandstem.co.uk', 'Valentine\'s Day campaign ideas', 'Notified'],
    ['CR-4116', '8 Dec 2026, 15:06', 'b14', 'ruth@spincitybikes.co.uk', 'Hiring local ambassadors', 'New'],
    ['CR-4115', '5 Dec 2026, 12:40', 'b11', 'pete@vinylcorner.co.uk', 'Pricing offers without losing money', 'Added'],
  ].map(a => ({ id: a[0], at: a[1], bid: a[2], co: br(a[2]).n, name: br(a[2]).contact, email: a[3], q: a[4], st: a[5] })));
  const CREQ_B = { New: 'b-pink', Planned: 'b-blue', Added: 'b-amber', Notified: 'b-green' };
  const fromName = id => id[0] === 'b' ? br(id).n : cr(id).n;
  const fromKind = id => id[0] === 'b' ? 'Brand' : 'Creator';
  const fromLink = id => id[0] === 'b' ? `../brand/?id=${id}` : `../creator/?id=${id}`;

  const MAILS = [
    ['m1', 'Kerry Shaw · FitPulse', 'Brand', 'January campaign: can we go bigger?', 'We\'d like to double the budget for January and broadcast to Leeds and Manchester. Can you help us set it up?', '16:48', 'new', 1, 0],
    ['m2', 'Sarah M.', 'Creator', 'My Snapchat numbers', 'I added my Snapchat numbers by hand because the AI couldn\'t read them. Do you need anything else from me?', '16:41', 'new', 0, 0],
    ['m3', 'Ade Bello · Manchester Food Fest', 'Brand', 'Invoice copy for Food Fest', 'Could you send a copy of the invoice for the December Street Team campaign? Our accounts team needs it.', '15:02', 'needs', 0, 1],
    ['m4', 'Lily P.', 'Creator', 'Kicks Lab never sent the trainers', 'Following up on my dispute. I\'ve attached the receipt for the pair I bought.', '13:30', 'needs', 0, 0],
    ['m5', 'Hana Ito · Peak Climbing', 'Brand', 'Boulder Bash approval', 'Our Broadcast campaign has been "Pending review" since Friday. When will it go live?', '11:12', 'needs', 1, 0],
    ['m6', 'Press: Manchester Evening News', 'Partner', 'Interview request', 'We\'re writing about local creator platforms and would love a quote from your team.', '10:05', 'new', 0, 0],
    ['m7', 'Marco Lenti · The Pasta Bar', 'Brand', 'Re: Photo used in ads', 'Thanks, we\'ve paused the ads. Can we agree a usage fee with Priya?', 'Yesterday', 'pending', 0, 0],
    ['m8', 'Aisha K.', 'Creator', 'Re: Payment amount', 'Thank you for looking into it. I\'ll wait to hear back.', 'Yesterday', 'pending', 0, 0],
    ['m9', 'Jo Baines · Little Oak Nursery', 'Brand', 'Consent forms for photos', 'Do you have a template consent form parents can sign?', 'Yesterday', 'needs', 0, 0],
    ['m10', 'Chloe B.', 'Creator', 'Halo want 3 Stories now', 'Is that allowed if the brief said 1?', '13 Dec', 'pending', 0, 0],
    ['m11', 'Neil D. · Grind & Co.', 'Brand', 'Guidelines updated', 'We\'ve uploaded new brand guidelines. Can the AI check use them from now on?', '13 Dec', 'done', 1, 0],
    ['m12', 'Ravi S.', 'Creator', 'LinkedIn follower count', 'Screenshot attached showing 1,900 followers.', '12 Dec', 'pending', 0, 0],
    ['m13', 'Jay Moss · Kicks Lab', 'Brand', 'Sneaker Drop results', 'Can you send the final numbers for the Sneaker Drop campaign?', '11 Dec', 'done', 0, 0],
    ['m14', 'Ben A.', 'Creator', 'Why is my account suspended?', 'I didn\'t buy followers. A video went viral.', '10 Dec', 'needs', 0, 0],
  ].map(a => ({ id: a[0], from: a[1], kind: a[2], subj: a[3], body: a[4], time: a[5], state: a[6], star: !!a[7], folder: 'inbox', team: !!a[8], thread: [[a[1], 'them', a[4], a[5]]] }));
  MAILS.forEach(m => { if (m.state === 'pending') m.thread.unshift(['Hannah C. (Social Tap)', 'me', 'Thanks for getting in touch. I\'m looking into this now and will come back to you.', 'Earlier']); });
  MAILS.push({ id: 'm15', from: 'To: Rosie Fenn · Bloom & Stem', kind: 'Brand', subj: 'Welcome to Social Tap', body: 'Your account is being checked. We\'ll let you know within 1 working day.', time: '11 Dec', state: 'done', star: false, folder: 'sent', thread: [['Hannah C. (Social Tap)', 'me', 'Your account is being checked. We\'ll let you know within 1 working day.', '11 Dec']] });
  MAILS.push({ id: 'm16', from: 'Spin City Bikes', kind: 'Brand', subj: 'Thanks!', body: 'All sorted, thank you.', time: '9 Dec', state: 'done', star: false, folder: 'archived', thread: [['Ruth Kemp · Spin City Bikes', 'them', 'All sorted, thank you.', '9 Dec']] });

  const ALERTS = [
    ['A-781', 'Payout failed: James T. (£400.00)', 'Bank details closed. Second failure this week.', 'Payments', 'High', '15 Dec, 14:38', 't6', 'Open', '../payments/#payouts'],
    ['A-780', 'Possible bought followers: Ben A.', 'TikTok followers jumped 9,000 in 3 days.', 'Safety', 'High', '15 Dec, 12:10', 't1', 'Open', '../verification/?open=V-308'],
    ['A-779', 'Under-18 risk: Zara Q.', 'Instagram birthday suggests 17. Account paused until ID check.', 'Verification', 'High', '14 Dec, 18:06', 't8', 'Open', '../verification/?open=V-302'],
    ['A-778', 'Guideline check failed: Taproom pint pour', 'AI score 41%. Alcohol rules not met.', 'Campaigns', 'Medium', '14 Dec, 17:20', 't4', 'Open', '../content/?open=n5'],
    ['A-777', 'Broadcast waiting over 48 hours: Boulder Bash', 'Peak Climbing are asking when it will go live.', 'Campaigns', 'Medium', '14 Dec, 09:00', 't1', 'Open', '../campaigns/?open=k14'],
    ['A-776', 'AI social fetch errors up 18%', 'Snapchat and Twitch fail most. Creators are sent to manual entry.', 'AI', 'Medium', '13 Dec, 22:00', 't1', 'Open', '../prompts/?open=p8'],
    ['A-775', 'Ticket overdue: Inappropriate DM report', 'Safety ticket past its 12 hour target.', 'Safety', 'High', '13 Dec, 10:10', 't1', 'Open', '../tickets/?open=T-2211'],
    ['A-774', 'Health claim flagged: Back Pain Myths', 'Campaign brief says "cures back pain".', 'Campaigns', 'Medium', '12 Dec, 15:44', 't5', 'Open', '../campaigns/?open=k9'],
    ['A-773', 'New brand waiting: Vinyl Corner', 'Business check needed before they can launch.', 'Verification', 'Low', '13 Dec, 09:30', 't2', 'Open', '../brands/?open=b11'],
    ['A-772', 'Dispute over 3 days old: D-1038', 'Lily P. vs Kicks Lab, £300.00.', 'Payments', 'Medium', '15 Dec, 08:00', 't1', 'Open', '../disputes/?open=D-1038'],
    ['A-771', 'Login from a new country: Grace L.', 'Admin login from Spain. Two-step passed.', 'System', 'Low', '12 Dec, 07:55', 't1', 'Resolved', '../team/'],
    ['A-770', 'AI cost over daily limit', 'Spent £41.00 of the £40.00 daily AI budget.', 'AI', 'Low', '11 Dec, 23:59', 't1', 'Resolved', '../reports/'],
    ['A-769', 'Payout failed: Chloe B. (£45.00)', 'Sort code doesn\'t match the account name.', 'Payments', 'Medium', '13 Dec, 14:02', 't7', 'Open', '../payments/#payouts'],
    ['A-768', 'Spam sign-ups blocked', '14 sign-ups from one IP address in 5 minutes.', 'System', 'Low', '10 Dec, 03:12', '', 'Resolved', '../activity/'],
    ['A-767', 'Banned industry attempt: vapes', 'Spin City Bikes asked to promote vapes.', 'Safety', 'Low', '9 Dec, 16:45', 't4', 'Resolved', '../tickets/?open=T-2202'],
  ].map(a => ({ id: a[0], t: a[1], d: a[2], type: a[3], sev: a[4], at: a[5], as: a[6], st: a[7], link: a[8] }));
  ALERTS.unshift(...LS.get('st-adm-alerts', []));   // alerts the team made themselves (QA A-063)

  // Live chats handed over from the chat widget (GLOBAL-FEATURES.md, G2). Seed + the ones made in this browser.
  const cm = (from, text, at, by) => ({ from, text, at, by });
  const CHAT_SEED = [
    ['LC-9F21', 'Priya Shah', 'priya@lunarbakes.co.uk', 'Visitor', 'Lunar Bakes', 'Brand help', false, '/brands/', '18:42', 'Today', 'New', '', [cm('ai', 'Hi! I\'m the Social Tap assistant. How can I help?', '18:41'), cm('me', 'Brand help', '18:41'), cm('ai', 'Brands post a campaign, we match you with local creators, and you only pay for approved work.', '18:41'), cm('me', 'Can I pay monthly instead of per post?', '18:42'), cm('ai', 'I\'m not sure about that one. I\'ll pass this to the team.', '18:42')]],
    ['LC-9F1E', 'Sarah M.', 'sarah.m@example.com', 'Creator', '', 'Something else', true, '/app/creator/messages/', '18:05', 'Today', 'New', '', [cm('me', 'A brand keeps messaging me late at night and it\'s making me uncomfortable', '18:04'), cm('ai', 'That sounds urgent, so I\'ll pass this to the team now and mark it as a priority.', '18:05')]],
    ['LC-9F1A', 'Neil D.', 'neil@grindandco.co.uk', 'Brand', 'Grind & Co.', 'Payments', false, '/app/brand/payments/', '17:20', 'Today', 'Open', 't6', [cm('me', 'Payments', '17:18'), cm('ai', 'Creators are paid automatically 7 days after the brand approves the content.', '17:18'), cm('me', 'I was charged twice for Winter Menu', '17:19'), cm('ai', 'I\'m not sure about that one. I\'ll pass this to the team.', '17:19'), cm('team', 'Hi Tom, I can see the second charge. I\'ve started a refund and will confirm here.', '17:31', 'Grace L. (Social Tap)')]],
    ['LC-9F16', 'Daniel O.', 'daniel.o@example.com', 'Creator', '', 'Creator help', false, '/app/creator/signup/', '16:02', 'Today', 'Waiting', 't8', [cm('me', 'AI can\'t read my Twitch', '16:01'), cm('ai', 'I\'ll pass this to the team.', '16:01'), cm('team', 'Hi Daniel, please add your numbers by hand on step 2 and a screenshot of your Twitch stats.', '16:20', 'Sam P. (Social Tap)')]],
    ['LC-9F11', 'Ollie Grant', 'ollie@peakclimbing.co.uk', 'Visitor', 'Peak Climbing', 'Brand help', false, '/pricing/', '14:47', 'Today', 'Open', 't1', [cm('me', 'Talk to a person', '14:46'), cm('ai', 'Sure. I\'ll pass this to the team.', '14:46')]],
    ['LC-9F0C', 'Amy L.', 'amy.l@example.com', 'Creator', '', 'Payments', false, '/app/creator/earnings/', '12:30', 'Today', 'Closed', 't6', [cm('me', 'When do I get paid for Brunch Story Set?', '12:29'), cm('ai', 'Creators are paid automatically 7 days after the brand approves the content.', '12:29'), cm('me', 'Talk to a person', '12:29'), cm('team', 'Hi Amy, it was approved on 10 Dec so it pays on 17 Dec.', '12:40', 'Grace L. (Social Tap)')]],
    ['LC-9F07', 'Jess Moran', 'jess.moran@example.com', 'Visitor', '', 'Creator help', true, '/community/', '10:15', 'Today', 'Waiting', 't2', [cm('me', 'I\'m 17, can I join?', '10:14'), cm('ai', 'That sounds urgent, so I\'ll pass this to the team now and mark it as a priority.', '10:14'), cm('team', 'Hi Jess, you need to be 18 or over to join. We\'d love to see you when you turn 18!', '10:30', 'Marcus B. (Social Tap)')]],
    ['LC-9EF9', 'Ravi S.', 'ravi.s@example.com', 'Creator', '', 'Something else', false, '/app/creator/profile/', '17:55', '14 Dec', 'Closed', 't3', [cm('me', 'How do I change my display name?', '17:54'), cm('ai', 'I\'ll pass this to the team.', '17:54'), cm('team', 'Settings → Profile → Display name. Done!', '18:10', 'Priya N. (Social Tap)')]],
    ['LC-9EF2', 'Bloom & Stem', 'hello@bloomandstem.co.uk', 'Brand', 'Bloom & Stem', 'Brand help', false, '/app/brand/campaign-new/', '15:12', '14 Dec', 'Open', 't2', [cm('me', 'How do Broadcast campaigns work?', '15:11'), cm('ai', 'Brands post a campaign, we match you with local creators, and you only pay for approved work.', '15:11'), cm('me', 'Talk to a person', '15:12')]],
    ['LC-9EE8', 'Kerry Shaw', 'kerry@fitpulse.co.uk', 'Brand', 'FitPulse', 'Payments', true, '/app/brand/payments/', '11:40', '14 Dec', 'New', '', [cm('me', 'I think our account was hacked, there are campaigns I didn\'t make', '11:39'), cm('ai', 'That sounds urgent, so I\'ll pass this to the team now and mark it as a priority.', '11:39')]],
    ['LC-9EDD', 'Mo Rahman', 'mo.r@example.com', 'Visitor', '', 'Something else', false, '/', '20:05', '13 Dec', 'Closed', 't1', [cm('me', 'Do you work outside Manchester?', '20:04'), cm('ai', 'I\'ll pass this to the team.', '20:04'), cm('team', 'Yes, anywhere in the UK and Ireland.', '09:05', 'Hannah C. (Social Tap)')]],
    ['LC-9ED0', 'Chloe B.', 'chloe.b@example.com', 'Creator', '', 'Creator help', false, '/app/creator/opportunities/', '13:22', '13 Dec', 'Closed', 't3', [cm('me', 'Can I apply to two campaigns from the same brand?', '13:21'), cm('ai', 'I\'ll pass this to the team.', '13:21'), cm('team', 'Yes, as long as the dates don\'t clash.', '13:40', 'Priya N. (Social Tap)')]],
  ];
  const PHONES = { 'LC-9F11': '07700 900184', 'LC-9F07': '07700 900362', 'LC-9EDD': '0161 496 0729' }; // visitors give a phone in the chat (Neil 15 Dec)
  const CHATS = LS.get('st-adm-chats', []).map(c => Object.assign({ live: true }, c)).concat(CHAT_SEED.map(a => ({ id: a[0], name: a[1], email: a[2], who: a[3], org: a[4], topic: a[5], priority: a[6], page: a[7], started: a[8], date: a[9], status: a[10], assignee: a[11], msgs: a[12], phone: PHONES[a[0]] || '' }))).map(c => Object.assign(c, { pri: c.priority ? 'Priority' : 'Normal' }));
  // Priority chats first (PM ruling), then newest
  CHATS.sort((a, b) => (b.priority && b.status !== 'Closed') - (a.priority && a.status !== 'Closed'));
  const PROMPTS_SEED = [
    ['p1', 'Brand profile draft', 'Brand onboarding', 'Brand sign-up · Step 2 (AI brand scan)', 'You are helping a UK small business set up its Social Tap brand profile.\nRead the website text and documents below and write: a one-line description, a 60-word "About us", 3 brand values and the industry.\nUse plain British English. Don\'t invent facts that aren\'t in the sources.\n\nBusiness name: {{brand_name}}\nWebsite text: {{website_text}}\nDocuments: {{documents}}', 4, 'Live', '12 Dec'],
    ['p2', 'AI goals', 'Campaigns', 'Create a campaign · Step 1', 'Turn the brand\'s goal into a campaign plan.\nGoal in their words: {{goal}}\nBrand: {{brand_name}} ({{industry}}, {{city}})\nBudget: {{budget}}\nReturn: campaign name, objective (Awareness, Footfall, Sales, Content or Event), 3 content ideas, suggested reward per person, and the people to target.', 3, 'Live', '10 Dec'],
    ['p3', 'Audience review', 'Brand onboarding', 'Brand sign-up · Audience step', 'Review the audience this brand described and suggest improvements.\nDescribed audience: {{audience}}\nLocation: {{city}} within {{radius}} miles\nSay what is missing (age, interests, where they spend time) and give a better one-paragraph audience in plain words.', 2, 'Live', '2 Dec'],
    ['p4', 'Values check', 'Brand onboarding', 'Brand sign-up · Values step', 'Check these brand values against Social Tap\'s rules.\nValues: {{values}}\nIndustry: {{industry}}\nBanned industries: {{banned_list}}\nReturn OK or Needs review, with a one-line reason for each value.', 2, 'Live', '28 Nov'],
    ['p5', 'Match ranking', 'Matching', 'Find my people · Brand', 'Rank these creators for the brand\'s campaign. Score 0–100 and give 2 reasons each.\nCampaign: {{campaign_brief}}\nBrand audience: {{audience}}\nCreators (JSON): {{creators}}\nWeigh: audience location 35%, interests 30%, engagement 20%, past results 15%.', 6, 'Live', '14 Dec'],
    ['p6', 'Guideline check', 'Content', 'Collaboration · content approval', 'Check this content against the brand\'s guidelines and UK advertising rules.\nGuidelines: {{guidelines}}\nCaption: {{caption}}\nTranscript: {{transcript}}\nImage description: {{image_labels}}\nReturn a score 0–100 and a list of issues. Always check for #ad or "Paid partnership", health claims and alcohol rules.', 5, 'Live', '13 Dec'],
    ['p7', 'Creator About You draft', 'Creator onboarding', 'Creator set-up · Step 1 About you', 'Write a creator\'s Social Tap profile from what they told us.\nTheir words: {{about_text}}\nDocuments: {{documents}}\nWrite a headline (max 60 characters), occupation if mentioned, and an "About me" of 100–300 characters in the first person. Keep their voice. Don\'t add facts.', 3, 'Live', '15 Dec'],
    ['p8', 'Social data fetch', 'Creator onboarding', 'Creator set-up · Step 2 Socials', 'From the connected account data below, return followers, average views, engagement rate and audience top city and age range.\nNetwork: {{network}}\nRaw data: {{api_data}}\nIf the data is missing or private, return "unavailable" so the creator is asked to add it by hand.', 2, 'Live', '13 Dec'],
    ['p9', 'Interests pick', 'Creator onboarding', 'Creator set-up · Step 4 Interests', 'Pick up to 6 interests and 4 communities for this creator from the lists provided, based on their last 90 days of posts.\nPost captions: {{captions}}\nInterest list: {{interests_list}}\nCommunity list: {{communities_list}}\nAlso check any interest the creator adds: {{new_interest}}. Reply "OK" or "Too vague" with a better suggestion.', 2, 'Live', '9 Dec'],
    ['p10', 'Services check', 'Creator onboarding', 'Creator set-up · Step 5 and My profile', 'A creator wants to offer this extra service to brands: {{service}}.\nIs it clear and something a brand could book? Reply OK, Too vague (with a better name) or Not allowed (banned list: {{banned_list}}).', 1, 'Live', '15 Dec'],
    ['p11', 'AI assessment', 'Creator onboarding', 'Creator set-up · Step 9 Review', 'Assess this creator profile before it goes live. For each section (About, Socials, Insights, Interests, Help, Content, Preferences, Rewards) say OK or Needs work, and give one line on how to improve it.\nProfile (JSON): {{profile}}\nReturn an overall score 0–100.', 2, 'Live', '15 Dec'],
    ['p12', 'Opportunity recommendations', 'Opportunities', 'Creator · Opportunities (AI matched)', 'Recommend open opportunities for this creator, best first, with a match % and one reason.\nCreator: {{creator_profile}}\nOpen campaigns (JSON): {{campaigns}}\nInclude every Broadcast ("Open to all") campaign. Never hide a campaign because of distance; just rank it lower.', 4, 'Live', '15 Dec'],
    ['p13', 'Pitch writer', 'Opportunities', 'Creator · Apply pop-up ("AI write my pitch")', 'Write a short, friendly pitch (max 80 words) from the creator to the brand.\nCreator: {{creator_profile}}\nCampaign: {{campaign_brief}}\nMention one relevant past post and why their audience fits.', 2, 'Live', '6 Dec'],
    ['p14', 'People search', 'Matching', 'Find my people · AI search box', 'Turn this search into filters for the creator database.\nSearch: {{query}}\nReturn JSON: location, radius_miles, interests[], communities[], follower_range, content_types[].', 1, 'Live', '1 Dec'],
    ['p16', 'Live chat assistant', 'Live chat', 'Live chat · every website page and the brand and creator dashboards', 'You are the Social Tap assistant on {{page}}. The person is a {{user_type}} ({{user_name}}).\nAnswer in 2 or 3 short sentences of plain British English, using only these help notes: {{help_notes}}.\nIf you are not sure, or they ask for a person, reply "I\'ll pass this to the team" and set handover=true.\nSet priority=true for urgent or safeguarding topics (harassment, scams, under-18s, hacked accounts).\nNever give legal or financial advice. Never ask for passwords or card numbers.', 3, 'Live', '15 Dec'],
    ['p17', 'Campaign check', 'Campaigns', 'Brand · New campaign · runs when the brand submits it', 'Check this campaign before it can go live.\nCampaign: {{campaign_title}} by {{brand_name}}\nBrief: {{brief}}\nReward: {{reward}}\nBlock it, with a short plain reason and a fix for each problem, if you find:\n1. Bad language: swearing, insults or hate speech.\n2. Contact details: email addresses, phone numbers, @handles to contact them, or links that would take the deal off Social Tap.\n3. Prohibited products: anything on the banned industries list ({{banned_industries}}).\n4. Misleading claims: health or money promises, "guaranteed" results or hidden costs.\nReply as JSON: {"pass": true or false, "problems": [{"rule": "…", "quote": "…", "fix": "…"}]}', 1, 'Live', '15 Dec'],
    ['p15', 'Caption generator', 'Studio', 'Creative studio and Creator studio', 'Write 3 caption options for this post in the brand\'s tone.\nBrand tone: {{tone}}\nPost: {{post_description}}\nAlways end with #ad. Max 150 characters each.', 3, 'Hidden', '20 Nov'],
  ];
  // older wording for seeded versions: each step back drops the last instruction line (prototype history)
  function oldText(t, back) { const l = t.split('\n'); return back ? l.slice(0, Math.max(2, l.length - back)).join('\n') : t; }
  let PROMPTS = LS.get('st-adm-prompts', null);
  if (!PROMPTS) PROMPTS = PROMPTS_SEED.slice().sort((a, b) => ((b[0] === 'p16') * 2 + (b[0] === 'p17')) - ((a[0] === 'p16') * 2 + (a[0] === 'p17'))).map(a => ({ id: a[0], n: a[1], feat: a[2], where: a[3], text: a[4], v: a[5], st: a[6], up: a[7], by: 't1', hist: Array.from({ length: a[5] }, (_, i) => ({ v: a[5] - i, text: oldText(a[4], i), note: i === a[5] - 1 ? 'First version' : ['Shorter output', 'Plain British English', 'Added UK ad rules', 'Better JSON format', 'Fewer made-up facts'][i % 5], by: i % 2 ? 't4' : 't1', at: i ? (a[5] - i) * 3 + ' Nov' : a[7] })) }));
  // the Live chat assistant prompt is always there (GLOBAL-FEATURES.md, G3), even in a saved list from before it existed
  if (!PROMPTS.some(x => x.n === 'Live chat assistant')) { const a = PROMPTS_SEED.find(x => x[0] === 'p16'); PROMPTS.unshift({ id: PROMPTS.some(x => x.id === 'p16') ? 'p16b' : 'p16', n: a[1], feat: a[2], where: a[3], text: a[4], v: a[5], st: a[6], up: a[7], by: 't1', hist: [3, 2, 1].map((v, i) => ({ v, text: oldText(a[4], i), note: ['Added priority for urgent topics', 'Hand over when unsure', 'First version'][i], by: 't1', at: ['15 Dec', '12 Dec', '9 Dec'][i] })) }); }
  else PROMPTS.forEach(x => x.hist.forEach((h, i) => { if (h.text == null) h.text = oldText(x.text, i); }));
  // Campaign check (Neil, 15 Dec) is built in too: add it to a saved list from before it existed, under the Live chat assistant
  // one row per ID (a bug used to add duplicated prompts twice), and the Campaign check gets a normal ID
  PROMPTS = PROMPTS.filter((x, i) => PROMPTS.findIndex(y => y.id === x.id) === i);
  { const c = PROMPTS.find(x => x.id === 'pcc'); if (c) c.id = PROMPTS.some(x => x.id === 'p17') ? 'p' + (Math.max(...PROMPTS.map(x => +String(x.id).replace(/\D/g, '') || 0)) + 1) : 'p17'; }
  if (!PROMPTS.some(x => x.n === 'Campaign check')) { const a = PROMPTS_SEED.find(x => x[0] === 'p17'); PROMPTS.splice(1, 0, { id: PROMPTS.some(x => x.id === 'p17') ? 'p' + (Math.max(...PROMPTS.map(x => +String(x.id).replace(/\D/g, '') || 0)) + 1) : 'p17', n: a[1], feat: a[2], where: a[3], text: a[4], v: 1, st: 'Live', up: a[7], by: 't1', hist: [{ v: 1, text: a[4], note: 'First version', by: 't1', at: '15 Dec' }] }); }
  const varsOf = t => Array.from(new Set((t.match(/\{\{\s*[\w]+\s*\}\}/g) || []).map(x => x.replace(/[{}\s]/g, ''))));
  const prHead = () => `${PROMPTS.filter(p => p.st === 'Live').length} of ${PROMPTS.length} prompts live across ${new Set(PROMPTS.map(p => p.feat)).size} features`;
  const savePrompts = () => { LS.set('st-adm-prompts', PROMPTS); const h = document.getElementById('pr-head'); if (h) h.textContent = prHead(); };

  const ACT_SEED = [
    ['15 Dec, 16:12', 't8', 'Asked for info', 'V-304 · Daniel O. (Twitch)', 'Verification'], ['15 Dec, 15:50', 't4', 'Flagged campaign', 'Taproom Tuesdays', 'Moderation'],
    ['15 Dec, 15:31', 't6', 'Retried payout', 'PO-5519 · James T.', 'Payments'], ['15 Dec, 14:02', 't1', 'Edited prompt (v3)', 'Creator About You draft', 'Prompts'],
    ['15 Dec, 12:44', 't2', 'Replied to ticket', 'T-2212 · Vinyl Corner', 'Support'], ['15 Dec, 11:20', 't1', 'Approved campaign', 'January Fitness Kick-off', 'Moderation'],
    ['15 Dec, 10:05', 't3', 'Assigned dispute', 'D-1039 → Priya N.', 'Disputes'], ['15 Dec, 09:40', 't7', 'Exported', 'Brand transactions (CSV)', 'Payments'],
    ['14 Dec, 18:10', 't8', 'Paused account', 'Zara Q. (age check)', 'Verification'], ['14 Dec, 17:25', 't5', 'Requested changes', 'Nursery open day tour', 'Moderation'],
    ['14 Dec, 16:00', 't1', 'Suspended brand', 'Revive Physio', 'Accounts'], ['14 Dec, 12:30', 't2', 'Resolved ticket', 'T-2205 · Manchester Food Fest', 'Support'],
    ['14 Dec, 11:11', 't6', 'Issued refund', 'RF-210 · Little Oak Nursery (£100.00)', 'Payments'], ['14 Dec, 09:02', 't1', 'Invited team member', 'Ella Wright (Verification)', 'Team'],
    ['13 Dec, 17:45', 't4', 'Hid campaign', 'Record Store Day', 'Moderation'], ['13 Dec, 15:15', 't1', 'Changed setting', 'Platform fee 12% → 10%', 'Settings'],
    ['13 Dec, 12:00', 't3', 'Resolved dispute', 'D-1033 · part refund £25.00', 'Disputes'], ['13 Dec, 10:30', 't8', 'Approved', 'V-311 · James R. (Strava)', 'Verification'],
    ['12 Dec, 18:20', 't1', 'Added banned industry', 'Vapes and e-cigarettes', 'Settings'], ['12 Dec, 16:45', 't2', 'Reset two-step', 'Northern Brew Co. owner', 'Accounts'],
    ['12 Dec, 09:15', 't1', 'Duplicated prompt', 'Match ranking → Match ranking (events)', 'Prompts'], ['11 Dec, 14:30', 't9', 'Approved', 'V-312 · Lily P. (business name)', 'Verification'],
  ].map((a, i) => ({ id: 'L' + (900 - i), at: a[0], by: a[1], act: a[2], target: a[3], type: a[4] }));
  const logs = () => LS.get('st-adm-log', []).concat(ACT_SEED);
  const log = (act, target, type) => { const l = LS.get('st-adm-log', []); l.unshift({ id: 'L' + Date.now(), at: now(), by: ME, act, target, type }); LS.set('st-adm-log', l.slice(0, 60)); };

  // saved changes from earlier visits: kind:id → fields
  const STATE = LS.get('st-adm-state', {});
  const hydrate = (kind, arr) => arr.forEach(r => { const s = STATE[kind + ':' + r.id]; if (s) Object.assign(r, s); });
  const save = (kind, r, patch) => { Object.assign(r, patch); STATE[kind + ':' + r.id] = Object.assign(STATE[kind + ':' + r.id] || {}, patch); LS.set('st-adm-state', STATE); if (window.__stNav) setTimeout(window.__stNav, 0); };
  [['creq', CREQS], ['brand', BRANDS], ['creator', CREATORS], ['creator', SELLERS], ['verif', VERIF], ['camp', CAMPS], ['content', CONTENT], ['dispute', DISPUTES], ['payout', PAYOUTS], ['ticket', TICKETS], ['mail', MAILS], ['chat', CHATS], ['alert', ALERTS], ['team', TEAM]].forEach(a => hydrate(a[0], a[1]));
  // Neil (15 Dec): nobody waits for a manual check. Brands and creators go live at sign-up;
  // AI checks run in the background and only flag issues for the team to look at.
  // names the top search can find (app.js)
  window.stAdmFind = BRANDS.map(b => ({ t: b.n, k: 'Brand', i: 'storefront', page: 'brands', to: 'brand', q: '?id=' + b.id, s: b.ind + ' ' + b.city + ' ' + b.contact }))
    .concat(CREATORS.map(c => ({ t: c.n, k: 'Creator', i: 'user', page: 'creators', to: 'creator', q: '?id=' + c.id, s: c.niche + ' ' + c.city })))
    .concat(CAMPS.map(c => ({ t: c.t, k: 'Campaign', i: 'megaphone-simple', page: 'campaigns', to: 'campaigns', q: '?open=' + c.id })))
    .concat(TICKETS.map(t => ({ t: t.id + ' · ' + t.t, k: 'Ticket', i: 'lifebuoy', page: 'tickets', to: 'tickets', q: '?open=' + t.id })));
  BRANDS.forEach(b => { if (b.st === 'Pending review') b.st = 'Active'; });
  CREATORS.forEach(c => { if (c.st === 'Under review') c.st = 'Active'; });
  VERIF.forEach(v => { if (v.st === 'Approved') v.st = 'Cleared'; });
  REFUNDS.unshift(...LS.get('st-adm-refunds', []));
  // a dispute raised from a collaboration page (brand or creator dashboard) in this browser
  const CD = LS.get('st-collab-dispute', null);
  if (CD && CD.id) DISPUTES.unshift({ id: CD.id, bid: 'b1', cid: 'c1', kid: 'k1', reason: CD.reason, amt: 150, at: 'Today', st: CD.st || 'New', as: CD.as || '', collab: true, thread: CD.thread || [], props: CD.props || [] });
  LS.get('st-list-disputes', []).forEach(x => DISPUTES.unshift({ id: x.id, bid: 'b1', cid: (CREATORS.find(c => c.n === x.with) || CREATORS.find(c => x.with && c.n.split(' ')[0] === x.with.split(' ')[0]) || { id: 'c1' }).id, kid: (CAMPS.find(k => k.t === x.camp) || { id: 'k1' }).id, reason: x.reason, amt: x.amt || 150, at: x.at, st: x.st, as: x.as || '', listd: true, thread: x.thread || [], props: x.props || [] }));
  const syncCD = d => { if (d.listd) { const l = LS.get('st-list-disputes', []), r = l.find(x => x.id === d.id); if (r) { Object.assign(r, { st: d.st, as: d.as, props: d.props, thread: d.thread }); LS.set('st-list-disputes', l); } return; } if (!d.collab) return; const r = LS.get('st-collab-dispute', null); if (r) LS.set('st-collab-dispute', Object.assign(r, { st: d.st, as: d.as, props: d.props, thread: d.thread }, d.toC != null ? { toC: d.toC, toB: d.toB } : {})); };
  PAYOUTS.unshift(...LS.get('st-adm-dpay', []));

  /* ================= Pop-out (modal) ================= */
  let MB = null;
  function modal(o) {
    if (!MB) { MB = document.createElement('div'); MB.className = 'modal adm-modal'; MB.id = 'adm-modal'; MB.setAttribute('role', 'dialog'); MB.setAttribute('aria-modal', 'true'); document.body.appendChild(MB); }
    const foot = (o.foot || []).filter(b => !b.perm || can(b.perm));
    MB.classList.toggle('is-wide', !!o.wide);
    MB.innerHTML = `<div class="modal-box"><button class="modal-x" data-close aria-label="Close"><i class="ph-bold ph-x"></i></button>
      <h2>${o.title}</h2>${o.sub ? `<p class="adm-msub">${o.sub}</p>` : ''}<div class="adm-mbody">${o.body || ''}</div>
      ${foot.length ? `<div class="adm-mfoot">${foot.map((b, i) => `<button type="button" class="btn ${b.c || 'btn-ghost'}" data-mb="${i}">${b.i ? `<i class="ph-bold ph-${b.i}"></i>` : ''}${b.l}</button>`).join('')}</div>` : ''}</div>`;
    MB.onclick = e => {
      const b = e.target.closest('[data-mb]'); if (!b) return;
      const f = foot[+b.dataset.mb];
      if (!f.fn || f.fn(MB) !== false) MB.classList.remove('is-on');
    };
    MB.classList.add('is-on');
    if (o.after) o.after(MB);
    const f = MB.querySelector('.modal-box'); if (f) f.scrollTop = 0;
    return MB;
  }
  // the chosen role is explained under the box (A-063)
  document.addEventListener('change', e => { if (e.target.matches('#ti-r, #mr-r')) e.target.closest('.field').querySelector('.hint').textContent = ROLES[e.target.value].d; });
  const field = (lbl, html, hint) => `<div class="field"><label>${lbl}</label>${html}${hint ? `<span class="hint">${hint}</span>` : ''}</div>`;
  const thread = t => `<div class="adm-thread">${t.map(m => `<div class="msg ${m[1]}"><div><div class="who-l">${esc(m[0])}</div><div class="bub">${esc(m[2])}<time>${esc(m[3])}</time></div></div></div>`).join('')}</div>`;

  /* ================= List: count boxes, tabs, search, filters, Export, pages ================= */
  const LISTS = [];
  function list(el, o) {
    el.classList.add('adm-pane');
    const st = { f: {}, box: null, tab: o.tabs ? 0 : null };
    const base = o.base || (() => true);
    const uniq = key => Array.from(new Set(o.rows.map(r => typeof key === 'function' ? key(r) : r[key]))).filter(v => v !== '' && v != null).sort();
    let h = '';
    if (o.boxes) h += `<div class="adm-boxes">${o.boxes.map((b, i) => `<button type="button" class="adm-box" data-box="${i}" aria-pressed="false"><span class="stat-ic ${b.c || ''}"><i class="ph-duotone ph-${b.i}"></i></span><div><b data-bn="${i}">0</b><small>${b.l}</small></div></button>`).join('')}</div>`;
    if (o.tabs) h += `<div class="tabs adm-tabs" role="tablist">${o.tabs.map((t, i) => `<button type="button" class="tab${i ? '' : ' is-active'}" data-atab="${i}" role="tab" aria-selected="${!i}">${t.l} <span class="n" data-tn="${i}">0</span></button>`).join('')}</div>`;
    h += `<div class="adm-bar">${o.search === false ? '' : `<label class="search"><i class="ph-bold ph-magnifying-glass"></i><input type="search" id="${o.id}-q" placeholder="${o.search || 'Search'}" aria-label="Search ${o.noun}"></label>`}`
      + (o.filters || []).map((f, i) => `<select class="select" data-fi="${i}" aria-label="${f.l}"><option value="">${f.l}: all</option>${(f.opts || uniq(f.k)).map(v => Array.isArray(v) ? `<option value="${esc(v[0])}">${esc(v[1])}</option>` : `<option>${esc(v)}</option>`).join('')}</select>`).join('')
      + `<button type="button" class="adm-clear" data-clear hidden><i class="ph-bold ph-x"></i>Clear filters</button>${o.extra || ''}`
      + (o.exp === false ? '' : `<button type="button" class="btn btn-ghost" data-export><i class="ph-bold ph-download-simple"></i>Export</button>`) + '</div>';
    h += `<div class="card adm-list-card"><div class="tbl-wrap"><table class="tbl" ${o.minw ? `style="min-width:${o.minw}px"` : ''}><thead><tr>${o.cols.map(c => `<th class="${c.cls || ''}">${c.h}</th>`).join('')}</tr></thead><tbody data-paginate="${o.per || 10}" data-noun="${o.noun}" data-pg-noempty data-pg-search="#${o.id}-q"></tbody></table></div><div class="adm-empty" hidden><i class="ph-duotone ph-magnifying-glass"></i>${o.rows.length ? 'Nothing matches. Try clearing the filters.' : 'Nothing here yet.'}</div></div>`;
    el.innerHTML = h;
    const tb = $('tbody', el), empty = $('.adm-empty', el);
    const rowHtml = r => o.cols.map(c => `<td class="${c.cls || ''}">${c.f(r)}</td>`).join('');
    const mk = r => { const tr = document.createElement('tr'); tr.dataset.id = r.id; if (o.open) tr.className = 'is-click'; tr.innerHTML = rowHtml(r); return tr; };
    o.rows.forEach(r => tb.appendChild(mk(r)));
    const get = (r, key) => typeof key === 'function' ? key(r) : r[key];
    const passF = r => base(r) && (o.filters || []).every((f, i) => !st.f[i] || String(get(r, f.k)) === st.f[i]) && (st.box == null || o.boxes[st.box].t(r));
    const pass = r => passF(r) && (st.tab == null || o.tabs[st.tab].t(r));
    function apply() {
      $$('tr', tb).forEach(tr => { const r = o.rows.find(x => x.id === tr.dataset.id); tr.classList.toggle('f-off', !r || !pass(r)); });
      (o.boxes || []).forEach((b, i) => { $(`[data-bn="${i}"]`, el).textContent = o.rows.filter(r => base(r) && b.t(r)).length; });
      // the numbers on the tabs follow the chosen box, filters and search (QA A-005)
      const missed = new Set($$('tr.pg-nomatch', tb).map(tr => tr.dataset.id));
      (o.tabs || []).forEach((t, i) => { $(`[data-tn="${i}"]`, el).textContent = o.rows.filter(r => !missed.has(r.id) && passF(r) && t.t(r)).length; });
      $('[data-clear]', el).hidden = !(Object.values(st.f).some(Boolean) || st.box != null);
      setTimeout(() => { empty.hidden = $$('tr', tb).some(tr => !tr.classList.contains('f-off') && !tr.classList.contains('pg-nomatch')); }, 0);
      if (o.onApply) o.onApply();
    }
    el.addEventListener('change', e => { const s = e.target.closest('[data-fi]'); if (s) { st.f[s.dataset.fi] = s.value; apply(); } });
    el.addEventListener('input', e => { if (e.target.type === 'search') setTimeout(apply, 0); });
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-box]');
      if (b) { const i = +b.dataset.box; st.box = st.box === i ? null : i; $$('[data-box]', el).forEach(x => { x.classList.toggle('is-on', +x.dataset.box === st.box); x.setAttribute('aria-pressed', +x.dataset.box === st.box); }); apply(); return; }
      const t = e.target.closest('[data-atab]');
      if (t) { st.tab = +t.dataset.atab; $$('[data-atab]', el).forEach(x => { x.classList.toggle('is-active', x === t); x.setAttribute('aria-selected', x === t); }); apply(); return; }
      if (e.target.closest('[data-clear]')) { st.f = {}; st.box = null; $$('[data-fi]', el).forEach(s => s.value = ''); $$('[data-box]', el).forEach(x => x.classList.remove('is-on')); apply(); return; }
      if (e.target.closest('[data-export]')) { exportCsv(); return; }
      const tr = e.target.closest('tbody tr');
      if (tr && o.open && !e.target.closest('a, button, select, input, label')) { const r = o.rows.find(x => x.id === tr.dataset.id); if (r) o.open(r, api); }
    });
    function exportCsv() {
      const cols = o.cols.filter(c => !c.noexp).flatMap(c => [c].concat(c.csvAdd || [])); // csvAdd: export-only columns after this one
      const vis = $$('tr', tb).filter(tr => !tr.classList.contains('f-off') && !tr.classList.contains('pg-nomatch')).map(tr => o.rows.find(x => x.id === tr.dataset.id)).filter(Boolean);
      const tmp = document.createElement('div');
      const txt = (c, r) => { if (c.csv) return c.csv(r); tmp.innerHTML = c.f(r); return tmp.textContent.replace(/\s+/g, ' ').trim(); };
      const q = v => /[",\n]/.test(v) ? `"${String(v).replace(/"/g, '""')}"` : v;
      const csv = [cols.map(c => q(c.h.replace(/<[^>]+>/g, ''))).join(',')].concat(vis.map(r => cols.map(c => q(String(txt(c, r)))).join(','))).join('\n');
      try {
        const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
        a.download = 'social-tap-' + o.id + '.csv'; document.body.appendChild(a); a.click(); a.remove();
      } catch (err) { /* blocked download */ }
      toast(`Exported ${vis.length} ${o.noun} to CSV`); log('Exported', `${o.title || o.noun} (CSV, ${vis.length} rows)`, 'Export');
    }
    const api = {
      o, el, rows: o.rows, apply,
      refresh(r) { const tr = $(`tr[data-id="${CSS.escape(r.id)}"]`, tb); if (tr) tr.innerHTML = rowHtml(r); apply(); },
      add(r) { o.rows.unshift(r); tb.insertBefore(mk(r), tb.firstChild); apply(); },
      insertAt(r, i) { o.rows.splice(i, 0, r); tb.insertBefore(mk(r), tb.children[i] || null); apply(); },
      remove(r) { const i = o.rows.indexOf(r); if (i > -1) o.rows.splice(i, 1); const tr = $(`tr[data-id="${CSS.escape(r.id)}"]`, tb); if (tr) tr.remove(); apply(); },
      setBox(i) { const b = $(`[data-box="${i}"]`, el); if (b) b.click(); },
    };
    apply(); LISTS.push(api);
    return api;
  }
  const mount = (id, o) => list(document.getElementById(id), Object.assign({ id }, o));
  const acts = html => `<div class="adm-acts">${html}</div>`;
  const xbtn = (l, a, cls = 'btn-ghost', perm) => `<button type="button" class="btn btn-xs ${cls}" data-act="${a}"${perm ? ` data-perm="${perm}"` : ''}>${l}</button>`;
  // row buttons: data-act="name" → handler(name, row, api)
  function onActs(api, fn) { api.el.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b) return; const tr = b.closest('tr'); const r = tr && api.rows.find(x => x.id === tr.dataset.id); if (r) fn(b.dataset.act, r, api, b); }); }

  /* ================= Page pieces ================= */
  const head = (eyebrow, title, p, actions = '') => `<div class="page-head"><div><span class="eyebrow">${eyebrow}</span><h1 class="mt-8">${title}</h1>${p ? `<p>${p}</p>` : ''}</div>${actions ? `<div class="actions">${actions}</div>` : ''}</div>`;
  const brandCell = b => `<a class="who" href="../brand/?id=${b.id}">${blogo(b, 38)}<div><b>${esc(b.n)}</b><small>${esc(b.city)}</small></div></a>`;
  const creatorCell = c => `<a class="who" href="../creator/?id=${c.id}">${cav(c)}<div><b>${esc(c.n)}</b><small>${esc(c.city)}</small></div></a>`;
  const scoreCell = s => `<span class="adm-score"><span class="bar thin ${s >= 70 ? 'green' : ''}"><span style="--w:${s}%;${s < 60 ? 'background:var(--red)' : s < 70 ? 'background:var(--amber)' : ''}"></span></span>${s}%</span>`;
  const sevDot = s => `<span class="row" style="gap:8px"><span class="adm-dot ${s === 'High' ? 'high' : s === 'Medium' ? 'med' : 'low'}"></span>${s}</span>`;
  const openT = t => t.st !== 'Resolved';
  // they wrote last and it's on us to answer (not New, not waiting on them)
  const respT = t => openT(t) && t.st !== 'New' && t.st !== 'Waiting' && t.thread.length && t.thread[t.thread.length - 1][1] !== 'me';
  const verifOpen = v => ['New', 'Info requested', 'Resubmitted'].includes(v.st);
  const dispOpen = d => d.st !== 'Resolved' && d.st !== 'Cancelled';

  const P = {};

  /* ---------- Overview ---------- */
  P.overview = () => {
    const hr = new Date().getHours(), g = hr < 12 ? 'morning' : hr < 18 ? 'afternoon' : 'evening';
    const date = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    const oT = TICKETS.filter(openT), oD = DISPUTES.filter(dispOpen), oV = VERIF.filter(verifOpen), rC = CAMPS.filter(c => c.st === 'Pending review' || c.st === 'Flagged' || c.st === 'Blocked: fix needed'), fP = PAYOUTS.filter(p => p.st === 'Failed');
    const canGo = href => PAGES[AS].includes(href.split('/')[1]);
    const stat = (href, ic, cls, l, v, foot) => !canGo(href) ? '' : `<a class="stat" href="${href}"><div class="stat-ic ${cls}"><i class="ph-duotone ph-${ic}"></i></div><div><div class="stat-label">${l}</div><div class="stat-val">${v}</div><div class="stat-foot">${foot}</div></div></a>`;
    const w = (ic, t, href, items) => `<div class="card adm-w"><div class="card-head"><h2><i class="ph-duotone ph-${ic}"></i>${t}</h2><a class="link" href="${href}">View all <i class="ph-bold ph-arrow-right"></i></a></div><div class="list">${items}</div></div>`;
    const al = ALERTS.filter(a => a.st === 'Open').slice(0, 5).map(a => `<a class="li" href="../alerts/?open=${a.id}"><span class="adm-dot ${a.sev === 'High' ? 'high' : a.sev === 'Medium' ? 'med' : 'low'}"></span><div class="li-main"><b>${esc(a.t)}</b><small>${a.type} · ${a.as ? tm(a.as).s : 'Unassigned'}</small></div><time>${a.at.split(',')[0]}</time></a>`).join('');
    const tk = oT.slice().sort((a, b) => (b.late - a.late) || (a.pri === 'High' ? -1 : 1)).slice(0, 5).map(t => `<a class="li" href="../tickets/?open=${t.id}"><div class="li-ic"><i class="ph-duotone ph-lifebuoy"></i></div><div class="li-main"><b>${esc(t.t)}</b><small>${t.id} · ${esc(fromName(t.from))} · ${t.pri}</small></div>${t.late ? '<span class="badge b-red">Overdue</span>' : badge(t.st)}</a>`).join('');
    const ms = MAILS.filter(m => m.folder === 'inbox' && m.state !== 'done').slice(0, 5).map(m => `<a class="li" href="../messages/?open=${m.id}"><div class="li-ic"><i class="ph-duotone ph-envelope-simple"></i></div><div class="li-main"><b>${esc(m.subj)}</b><small>${esc(m.from)}</small></div><span class="badge ${m.state === 'new' ? 'b-pink' : m.state === 'needs' ? 'b-amber' : 'b-blue'}">${m.state === 'new' ? 'New' : m.state === 'needs' ? 'Reply needed' : 'Pending reply'}</span></a>`).join('');
    const lc = CHATS.filter(c => c.status === 'New' || (c.priority && chatOpen(c))).sort((a, b) => !!b.priority - !!a.priority).slice(0, 5).map(c => `<a class="li" href="../messages/?view=chats&open=${c.id}"><div class="li-ic"><i class="ph-duotone ph-chats-circle"></i></div><div class="li-main"><b>${esc(c.name)} · ${esc(c.topic)}</b><small>Live chat · ${esc(c.who)} · ${esc(c.date)} ${esc(c.started)}</small></div>${c.priority ? '<span class="badge b-red">Priority</span>' : '<span class="badge b-pink">New</span>'}</a>`).join('') || '<p class="small muted">No live chats waiting.</p>';
    return head('Admin portal', `Good ${g}, <span class="pk">${esc(FIRST)}</span>`, `Here's what needs the team today, ${date}.`,
      (canGo('../reports/') ? `<a class="btn btn-ghost" href="../reports/"><i class="ph-bold ph-chart-bar"></i>Reports</a>` : '') + (canGo('../messages/') ? `<a class="btn btn-primary" href="../messages/?view=broadcast"><i class="ph-bold ph-megaphone-simple"></i>New broadcast</a>` : ''))
      + `<section class="grid g-4 adm-ov-stats">
        ${stat('../messages/?view=chats', 'chats-circle', 'green', 'Live chats', CHATS.filter(chatOpen).length, CHATS.filter(c => c.priority && chatOpen(c)).length + ' priority · open now')}
        ${stat('../reports/', 'user-plus', '', 'New sign-ups this week', REP.wb + REP.wc, `<span class="delta"><i class="ph-bold ph-arrow-up"></i>${REP.wb + REP.wc - REP.weeks[11]}</span> on last week · ${REP.wc} creators, ${REP.wb} brands`)}
        ${stat('../tickets/', 'lifebuoy', 'blue', 'Open tickets', oT.length, oT.filter(t => t.late).length + ' overdue')}
        ${stat('../tickets/?box=response-needed', 'arrow-bend-up-left', 'purple', 'Response needed', TICKETS.filter(respT).length, 'Tickets waiting on our reply')}
        ${stat('../disputes/', 'scales', 'amber', 'Open disputes', oD.length, money(oD.reduce((s, d) => s + d.amt, 0)) + ' on hold')}
        ${stat('../campaigns/', 'megaphone', '', 'Campaigns to review', rC.length, rC.filter(c => c.st === 'Blocked: fix needed').length + ' blocked by Campaign check')}
        ${stat('../payments/#payouts', 'warning-circle', 'amber', 'Failed payouts', fP.length, money(fP.reduce((s, p) => s + p.amt, 0)) + ' to retry')}
        ${stat('../messages/?view=chats&box=new', 'hourglass', 'purple', 'Live chats waiting', CHATS.filter(c => c.status === 'New').length, 'Not picked up yet')}
      </section>
      <section class="grid g-3">${w('bell-ringing', 'Alerts', '../alerts/', al)}${w('lifebuoy', 'Tickets', '../tickets/', tk)}${w('envelope-simple', 'Messages', '../messages/', ms)}</section>
      <section class="grid g-main">${w('chats-circle', 'Live chats to answer', '../messages/?view=chats', lc)}<div class="card"><div class="card-head"><h2><i class="ph-duotone ph-robot"></i>Live chat today</h2></div><div class="list adm-mini-list"><div class="li"><div class="li-main"><b>Chats with the AI assistant</b><small>On the website and dashboards</small></div><span class="num">64</span></div><div class="li"><div class="li-main"><b>Answered by AI</b><small>No person needed</small></div><span class="num">78%</span></div><div class="li"><div class="li-main"><b>Handed to a person</b><small>${CHATS.filter(c => c.priority && chatOpen(c)).length} marked priority</small></div><span class="num">${CHATS.filter(chatOpen).length}</span></div></div></div></section>
      <section class="grid g-main">
        <div class="card"><div class="card-head"><div><h2><i class="ph-duotone ph-chart-line-up"></i>Sign-ups</h2><p>Brands and creators, last 13 weeks</p></div>${canGo('../reports/') ? '<a class="link" href="../reports/">Full report <i class="ph-bold ph-arrow-right"></i></a>' : ''}</div>
          <div class="chart" data-points="${REP.weeks.join(',')}" data-labels="22 Sep,20 Oct,17 Nov,15 Dec" data-peak="${REP.weeks[12]} this week" aria-label="Sign-ups per week"></div></div>
        <div class="card"><div class="card-head"><h2><i class="ph-duotone ph-pulse"></i>Platform today</h2></div>
          <div class="list adm-mini-list">
            <div class="li"><div class="li-main"><b>Active brands</b><small>Approved and not suspended</small></div><span class="num">${BRANDS.filter(b => b.st === 'Active').length}</span></div>
            <div class="li"><div class="li-main"><b>Active creators</b><small>Approved and not suspended</small></div><span class="num">${CREATORS.filter(c => c.st === 'Active').length}</span></div>
            <div class="li"><div class="li-main"><b>Live campaigns</b><small>${CAMPS.filter(c => c.st === 'Live' && c.type === 'Broadcast').length} broadcast, ${CAMPS.filter(c => c.st === 'Live' && c.type === 'Invite').length} invite</small></div><span class="num">${CAMPS.filter(c => c.st === 'Live').length}</span></div>
            <div class="li"><div class="li-main"><b>Brand spend this month</b><small>Payouts sent: ${money(PAYOUTS.filter(p => p.st === 'Paid').reduce((s, p) => s + p.amt, 0))}</small></div><span class="num">${money(TX.filter(t => t.st !== 'Refunded').reduce((s, t) => s + t.amt, 0))}</span></div>
            <div class="li"><div class="li-main"><b>AI calls today</b><small>£3.70 of the £40.00 daily budget</small></div><span class="num">541</span></div>
          </div></div>
      </section>`;
  };

  /* ---------- Brands ---------- */
  P.brands = () => head('Admin · Accounts', 'Brands', 'Every business on Social Tap. Open one to see its full profile.') + '<div id="brands"></div>';
  P.brands.init = () => {
    const api = mount('brands', { noun: 'brands', title: 'Brands', search: 'Search brands, people, towns…', per: 10, rows: BRANDS,
      filters: [{ l: 'Industry', k: 'ind' }, { l: 'Plan', k: 'plan', opts: ['Starter', 'Growth', 'Pro'] }, { l: 'Status', k: 'st', opts: ['Active', 'Suspended'] }],
      cols: [{ h: 'Brand', f: brandCell, csv: b => b.n }, { h: 'Industry', f: b => esc(b.ind) }, { h: 'Contact', f: b => esc(b.contact) }, { h: 'Plan', f: b => esc(b.plan) }, { h: 'Campaigns', f: b => `<span class="num">${b.camps}</span>` }, { h: 'Spend', f: b => money(b.spend) }, { h: 'Status', f: b => badge(b.st), csv: b => b.st }, { h: 'Joined', f: b => b.joined },
        { h: '', noexp: 1, cls: 'r', f: b => acts((b.st === 'Pending review' ? xbtn('Approve', 'approve', 'btn-soft', 'accounts') : '') + `<a class="btn btn-xs btn-ghost" href="../brand/?id=${b.id}">View</a>`) }],
      open: b => { location.href = '../brand/?id=' + b.id; } });
    onActs(api, (a, b) => { if (a === 'approve') { save('brand', b, { st: 'Active' }); api.refresh(b); toast(b.n + ' approved. They can now launch campaigns'); log('Approved brand', b.n, 'Accounts'); } });
  };

  /* ---------- Profile helpers (Neil, 15 Dec): activity, public profile, direct messages, content ---------- */
  // logins and actions for a brand or creator account (prototype data, stable per account)
  const activityOf = (seed, people, kind) => {
    const acts = kind === 'brand'
      ? [['Logged in', 'Login'], ['Created a campaign', 'Action', 'Weekend Brunch Buzz'], ['Approved content', 'Action', 'Flat white pour, slow-mo'], ['Paid an invoice', 'Action', 'TX-8841 · £150.00'], ['Messaged a creator', 'Action', 'Sarah M.'], ['Logged in', 'Login'], ['Updated brand guidelines', 'Action', 'Brand guidelines 2026.pdf'], ['Invited a team member', 'Action', 'Sam Lee (Viewer)'], ['Requested changes', 'Action', 'Brunch board flat-lay'], ['Logged in', 'Login'], ['Downloaded a report', 'Action', 'November results'], ['Changed plan', 'Action', 'Starter → Growth']]
      : [['Logged in', 'Login'], ['Applied to a campaign', 'Action', 'Weekend Brunch Buzz'], ['Uploaded content', 'Action', 'Reel v2'], ['Updated their profile', 'Action', 'About you'], ['Logged in', 'Login'], ['Connected an account', 'Action', 'TikTok'], ['Messaged a brand', 'Action', 'Grind & Co.'], ['Changed bank details', 'Action', 'Ending 4471'], ['Logged in', 'Login'], ['Accepted an invite', 'Action', 'Discover Our New Menu']];
    const dev = ['Chrome on Mac · Manchester', 'Safari on iPhone · Manchester', 'Edge on Windows · Salford', 'Chrome on Android · Stockport'];
    const days = ['Today', 'Today', 'Today', 'Yesterday', 'Yesterday', '13 Dec', '12 Dec', '11 Dec', '10 Dec', '9 Dec', '8 Dec', '6 Dec', '5 Dec', '3 Dec', '2 Dec', '30 Nov', '28 Nov', '27 Nov'];
    return Array.from({ length: 26 }, (_, i) => { const a = acts[(i * 5 + seed) % acts.length], h = 18 - ((i * 3 + seed) % 10), mm = (i * 17 + seed * 7) % 60;
      return { id: 'ac' + i, at: days[Math.min(days.length - 1, Math.floor(i * .7))] + ', ' + String(h).padStart(2, '0') + ':' + String(mm).padStart(2, '0'), who: people[(i + seed) % people.length], act: a[0], type: a[1], det: a[1] === 'Login' ? dev[(i + seed) % dev.length] + ' · two-step passed' : a[2] }; });
  };
  const activityList = (id, rows) => mount(id, { noun: 'actions', title: 'Activity', search: 'Search activity…', per: 10, rows, minw: 760,
    tabs: [{ l: 'All', t: () => true }, { l: 'Logins', t: r => r.type === 'Login' }, { l: 'Actions', t: r => r.type === 'Action' }],
    filters: [{ l: 'Who', k: 'who' }],
    cols: [{ h: 'When', f: r => r.at }, { h: 'Who', f: r => `<b>${esc(r.who)}</b>` }, { h: 'What', f: r => esc(r.act) }, { h: 'Details', f: r => `<span class="muted">${esc(r.det)}</span>` }, { h: 'Type', f: r => badge(r.type), csv: r => r.type }] });
  // what other users see: the brand's or creator's public profile
  const WORK_PICS = ['post12', 'post6', 'feed6', 'post9', 'post1', 'feed3'];
  function publicProfile(kind, x) {
    const brand = kind === 'brand';
    const live = brand ? CAMPS.filter(c => c.bid === x.id && c.st === 'Live') : [];
    const soc = brand ? [] : socialsOf(x);
    modal({ title: 'Public profile', sub: `What ${brand ? 'creators' : 'brands'} see when they open ${esc(x.n)} on Social Tap`, wide: true,
      body: `<div class="adm-pub"><div class="adm-pub-top">${brand ? blogo(x, 72) : cav(x, 'av-xl')}<div><h2>${esc(x.n)} <i class="ph-fill ph-seal-check pk"></i></h2><p class="small muted">${brand ? esc(x.ind) : esc(x.niche)} · ${esc(x.city)} · on Social Tap since ${esc(x.joined)}</p>
          <div class="chips mt-8">${brand ? ['Local', 'Friendly', 'Quality'].map(v => `<span class="chip">${v}</span>`).join('') : soc.map(s => `<span class="chip"><i class="ph-fill ph-${s[1]} ${s[2]}"></i>${s[4].toLocaleString('en-GB')}</span>`).join('')}</div></div></div>
        <p class="small">${brand ? `An independent ${esc(x.ind.toLowerCase())} business in ${esc(x.city)} that wants local people to try it and talk about it.` : `${esc(x.n.split(' ')[0])} makes ${esc(x.niche.toLowerCase())} content around ${esc(x.city)}: honest reviews, short videos and Stories.`}</p>
        ${brand ? `<p class="lbl">Live campaigns</p><div class="list mt-8">${live.map(c => `<div class="li"><img class="adm-thumb" src="${IMG}${c.img}" alt="" onerror="this.remove()"><div class="li-main"><b>${esc(c.t)}</b><small>${c.type === 'Broadcast' ? 'Open to all' : 'Invite only'} · ${money(c.reward)} · ends ${c.ends}</small></div></div>`).join('') || '<p class="small muted">No live campaigns right now.</p>'}</div>`
          : `<p class="lbl">Recent work</p><div class="grid g-6 keep-2 mt-8" style="gap:8px">${WORK_PICS.map(p => `<div class="thumb sq"><img src="${IMG}${p}.jpg" alt="" loading="lazy"></div>`).join('')}</div><p class="lbl">Content</p><div class="mt-8" id="adm-pubc"></div>`}
        <p class="xs muted">Admin notes, earnings, AI flags and private details are never shown here.</p></div>`,
      foot: [{ l: 'Close' }] });
    if (!brand) { // Neil, 16 Dec: the member's public posts, 6 per page (shared with the brand dashboard)
      const go = () => window.stContent && stContent.render(document.getElementById('adm-pubc'), x.n, { exclude: WORK_PICS }); // never repeats a Recent work photo
      if (window.stContent) go(); else { const s = document.createElement('script'); s.src = '../../assets/creator-content.js'; s.onload = go; document.head.appendChild(s); }
    }
  }
  // one message in the reading pane (QA A-034): who wrote it, where they're from, when, and what they said
  const readMsg = t => { const me = t[1] === 'me', p = String(t[0]).replace(/^To: /, '').replace(' (Social Tap)', ' · Social Tap team').split(' · '); return `<div class="adm-read-msg${me ? ' me' : ''}"><span class="adm-ini${me ? ' pk' : ''}" aria-hidden="true">${esc(p[0].split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase())}</span><div class="row-between"><div><b class="strong">${esc(p[0])}</b>${p[1] ? `<small>${esc(p[1])}</small>` : ''}</div><span class="xs muted">${esc(t[3])}</span></div><p>${esc(t[2])}</p></div>`; };
  // the brand's own direct messages, laid out like the main inbox
  const miniInboxHtml = id => `<div class="adm-inbox adm-inbox-mini" id="${id}"><div class="adm-mlist"><label class="search"><i class="ph-bold ph-magnifying-glass"></i><input type="search" id="${id}-q" placeholder="Search messages" aria-label="Search messages"></label><div class="adm-mails" id="${id}-list" data-paginate="8" data-noun="messages" data-pg-search="#${id}-q" data-pg-compact></div></div><section class="adm-read" id="${id}-read" aria-live="polite"><div class="adm-empty" style="margin:auto"><i class="ph-duotone ph-envelope-open"></i>Choose a message to read it.</div></section></div>`;
  function miniInbox(id, msgs, to) {
    const IN = $('#' + id), L = $('#' + id + '-list'), R = $('#' + id + '-read');
    const lab = m => m.state === 'new' ? '<span class="badge b-pink">New</span>' : m.state === 'needs' ? '<span class="badge b-amber">Reply needed</span>' : m.state === 'pending' ? '<span class="badge b-blue">Pending reply</span>' : '';
    const row = m => `<button type="button" class="star${m.star ? ' on' : ''}" data-star aria-label="Star"><i class="ph-${m.star ? 'fill' : 'bold'} ph-star"></i></button><span class="s">${esc(m.from)}</span><time>${esc(m.time)}</time><span class="t">${esc(m.subj)} <span>— ${esc(m.thread[m.thread.length - 1][2])}</span></span><span class="tags">${lab(m)}</span>`;
    msgs.forEach(m => { const d = document.createElement('div'); d.className = 'adm-mail' + (m.state === 'new' ? ' is-unread' : ''); d.dataset.id = m.id; d.tabIndex = 0; d.setAttribute('role', 'button'); d.innerHTML = row(m); L.appendChild(d); });
    const empty = '<div class="adm-empty" style="margin:auto"><i class="ph-duotone ph-envelope-open"></i>Choose a message to read it.</div>';
    function read(m) {
      $$('.adm-mail', L).forEach(el => el.classList.toggle('is-on', el.dataset.id === m.id));
      if (m.state === 'new') { m.state = 'needs'; const el = $(`.adm-mail[data-id="${m.id}"]`, L); el.classList.remove('is-unread'); el.innerHTML = row(m); }
      IN.classList.add('reading');
      R.innerHTML = `<div class="adm-read-top"><button class="icon-btn adm-back" data-r="back" aria-label="Back to the list"><i class="ph-bold ph-arrow-left"></i></button><span style="margin-left:auto">${lab(m)}</span></div>
        <div class="adm-read-body"><div class="adm-read-head"><h2>${esc(m.subj)}</h2></div>${m.thread.map(readMsg).join('')}</div>
        <div class="adm-reply"><textarea class="textarea" id="${id}-r" aria-label="Reply" placeholder="Reply to ${esc(to)}"></textarea><div class="row wrap"><button class="btn btn-primary btn-sm" data-r="send"><i class="ph-bold ph-paper-plane-tilt"></i>Send</button><button class="btn btn-soft btn-sm" data-r="ai"><i class="ph-bold ph-sparkle"></i>AI draft</button></div></div>`;
      R.onclick = e => {
        const b = e.target.closest('[data-r]'); if (!b) return;
        if (b.dataset.r === 'back') { IN.classList.remove('reading'); R.innerHTML = empty; $$('.adm-mail', L).forEach(el => el.classList.remove('is-on')); return; }
        if (b.dataset.r === 'ai') { $('#' + id + '-r').value = `Hi ${to.split(' ')[0]},\n\nThanks for your message. I've looked into it and will come back to you by the end of today.\n\n${FIRST}\nSocial Tap`; return; }
        const v = $('#' + id + '-r').value.trim(); if (!v) { toast('Write a reply first'); return; }
        m.thread = m.thread.concat([[BY, 'me', v, 'Now']]); m.state = 'pending'; m.time = 'Now';
        $(`.adm-mail[data-id="${m.id}"]`, L).innerHTML = row(m); read(m); toast('Reply sent to ' + to); log('Replied to message', to + ' · ' + m.subj, 'Messages');
      };
    }
    L.addEventListener('click', e => { const el = e.target.closest('.adm-mail'); if (!el) return; const m = msgs.find(x => x.id === el.dataset.id); if (e.target.closest('[data-star]')) { m.star = !m.star; el.innerHTML = row(m); return; } read(m); });
    L.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.classList.contains('adm-mail')) e.target.click(); });
  }
  // content columns shared by the brand and creator profiles
  const contentCols = kind => [{ h: 'Content', f: x => `<span class="who"><img class="adm-thumb" src="${IMG}${x.img}" alt=""><span><b>${esc(x.t)}</b><span class="adm-sub">${x.type}</span></span></span>`, csv: x => x.t },
    { h: kind === 'brand' ? 'Creator' : 'Brand', f: x => esc(kind === 'brand' ? x.cn : x.bn) }, { h: 'Campaign', f: x => esc(x.camp) },
    { h: 'Created or used', f: x => `<span class="badge no-dot ${x.how.startsWith('Created') ? 'b-purple' : 'b-blue'}">${esc(x.how)}</span>`, csv: x => x.how },
    { h: 'AI check', f: x => x.score ? scoreCell(x.score) : '<span class="muted">—</span>', csv: x => x.score || '' }, { h: 'Date', f: x => x.at }, { h: 'Status', f: x => badge(x.st), csv: x => x.st }];
  const contentFilters = [{ l: 'Created or used', k: x => x.how.startsWith('Created') ? 'Created' : 'Used', opts: ['Created', 'Used'] }, { l: 'Type', k: 'type' }, { l: 'Status', k: 'st' }];

  /* ---------- Brand profile ---------- */
  P.brand = () => {
    const b = BRANDS.find(x => x.id === Q.get('id')) || BRANDS[0];
    body.dataset.bid = b.id;
    const tabs = [['details', 'Details'], ['campaigns', 'Campaigns'], ['content', 'Content'], ['connections', 'Connections'], ['guidelines', 'Guidelines'], ['payments', 'Payments'], ['messages', 'Messages'], ['team', 'Team'], ['activity', 'Activity']];
    return `<div class="crumbs"><a href="../brands/"><i class="ph-bold ph-arrow-left"></i>Brands</a><span>/ ${esc(b.n)}</span></div>
      <section class="card"><div class="adm-hero">${blogo(b, 88)}<div><h1>${esc(b.n)}</h1><div class="meta"><span><i class="ph-bold ph-storefront"></i>${esc(b.ind)}</span><span><i class="ph-bold ph-map-pin"></i>${esc(b.city)}</span><span><i class="ph-bold ph-calendar"></i>Joined ${b.joined}</span><span><i class="ph-bold ph-crown"></i>${b.plan} plan</span></div>
        <div class="row wrap mt-8" id="bp-badges">${badge(b.st)}<span class="badge b-green no-dot"><i class="ph-bold ph-check"></i>Email verified</span><span class="badge b-green no-dot"><i class="ph-bold ph-sparkle"></i>Business checked by AI</span></div>${b.st === 'Suspended' ? `<p class="adm-why"><i class="ph-bold ph-pause-circle"></i><span><b>Suspended:</b> ${esc(b.why || 'Campaign broke our health claims rules twice')}</span></p>` : ''}</div>
        <div class="actions"><button class="btn btn-ghost" data-bp="public"><i class="ph-bold ph-arrow-square-out"></i>View public profile</button><button class="btn btn-ghost" data-bp="msg"><i class="ph-bold ph-envelope-simple"></i>Message</button>${b.st === 'Pending review' ? '<button class="btn btn-primary" data-bp="approve" data-perm="accounts"><i class="ph-bold ph-check"></i>Approve brand</button>' : ''}<button class="btn ${b.st === 'Suspended' ? 'btn-primary' : 'btn-ghost'}" data-bp="suspend" data-perm="accounts"><i class="ph-bold ph-${b.st === 'Suspended' ? 'play' : 'pause'}"></i>${b.st === 'Suspended' ? 'Reactivate' : 'Suspend'}</button></div></div></section>
      <section class="grid g-4">
        <button type="button" class="stat adm-stat-btn" data-bp="go" data-go="campaigns"><div class="stat-ic"><i class="ph-duotone ph-megaphone"></i></div><div><div class="stat-label">Campaigns</div><div class="stat-val">${CAMPS.filter(c => c.bid === b.id).length}</div><div class="stat-foot">See the campaigns <i class="ph-bold ph-arrow-right"></i></div></div></button>
        <button type="button" class="stat adm-stat-btn" data-bp="go" data-go="connections"><div class="stat-ic purple"><i class="ph-duotone ph-users-three"></i></div><div><div class="stat-label">Connections</div><div class="stat-val">${6 + (+b.id.slice(1) % 5)}</div><div class="stat-foot">See the connections <i class="ph-bold ph-arrow-right"></i></div></div></button>
        <button type="button" class="stat adm-stat-btn" data-bp="spend" aria-label="Total spend ${money(b.spend)}: see the payments"><div class="stat-ic green"><i class="ph-duotone ph-wallet"></i></div><div><div class="stat-label">Total spend</div><div class="stat-val">${money(b.spend)}</div><div class="stat-foot">See the payments <i class="ph-bold ph-arrow-right"></i></div></div></button>
        <button type="button" class="stat adm-stat-btn" data-bp="go" data-go="disputes"><div class="stat-ic amber"><i class="ph-duotone ph-scales"></i></div><div><div class="stat-label">Disputes</div><div class="stat-val">${DISPUTES.filter(d => d.bid === b.id).length}</div><div class="stat-foot">See the disputes <i class="ph-bold ph-arrow-right"></i></div></div></button>
      </section>
      <div class="tabs" data-tabs="bp" role="tablist">${tabs.map((t, i) => `<button class="tab${i ? '' : ' is-active'}" data-tab="${t[0]}">${t[1]}</button>`).join('')}</div>
      <div data-pane-of="bp" data-pane="details"><div class="grid g-main">
        <div class="card"><div class="card-head"><h2><i class="ph-duotone ph-identification-card"></i>Business details</h2><button class="btn btn-sm btn-ghost is-soon" data-perm="accounts" aria-disabled="true" title="Editing business details is coming soon" data-toast="Editing business details is coming soon">Edit</button></div>
          <dl class="adm-kv is-pairs"><div><dt>Trading name</dt><dd>${esc(b.n)}</dd></div><div><dt>Main contact</dt><dd>${esc(b.contact)} (Owner)</dd></div><div><dt>Email</dt><dd>${esc(b.contact.split(' ')[0].toLowerCase())}@${b.n.toLowerCase().replace(/[^a-z]/g, '')}.co.uk</dd></div><div><dt>Phone</dt><dd>0161 496 0${(+b.id.slice(1) * 37) % 900 + 100}</dd></div><div><dt>Address</dt><dd>${12 + +b.id.slice(1)} High Street, ${esc(b.city)}</dd></div><div><dt>Website</dt><dd>www.${b.n.toLowerCase().replace(/[^a-z]/g, '')}.co.uk</dd></div><div><dt>Industry</dt><dd>${esc(b.ind)}</dd></div><div><dt>Plan</dt><dd>${b.plan} · renews 1 Jan</dd></div><div><dt>Two-step</dt><dd>On (email code)</dd></div></dl></div>
        <div class="card card-soft"><div class="card-head"><h2><i class="ph-duotone ph-sparkle"></i>AI brand profile</h2></div><p class="small">An independent ${esc(b.ind.toLowerCase())} business in ${esc(b.city)} that wants local people to try it and talk about it.</p>
          <p class="lbl mt-16">Values</p><div class="chips mt-8"><span class="chip">Local</span><span class="chip">Friendly</span><span class="chip">Quality</span></div>
          <p class="lbl mt-16">Audience</p><p class="small mt-8">People aged 20–40 within 5 miles who like food, coffee and days out.</p><p class="xs muted mt-12">Made by the "Brand profile draft" prompt (v4).</p></div></div></div>
      <div data-pane-of="bp" data-pane="campaigns" hidden><div id="bp-camps"></div></div>
      <div data-pane-of="bp" data-pane="content" hidden><div id="bp-content"></div></div>
      <div data-pane-of="bp" data-pane="connections" hidden><div id="bp-conn"></div></div>
      <div data-pane-of="bp" data-pane="guidelines" hidden><div class="grid g-main">
        <div class="card"><div class="card-head"><h2><i class="ph-duotone ph-folder-simple"></i>Guideline files</h2></div><div class="list">
          ${[['Brand guidelines 2026.pdf', '2.4 MB · uploaded 12 Dec', 'file-pdf'], ['Logo pack.zip', '8.1 MB · uploaded 2 Sep', 'file-zip'], ['Tone of voice.docx', '220 KB · uploaded 2 Sep', 'file-doc']].map(f => `<div class="li"><div class="li-ic"><i class="ph-duotone ph-${f[2]}"></i></div><div class="li-main"><b>${f[0]}</b><small>${f[1]}</small></div><button class="btn btn-xs btn-ghost" data-gfile="${f[0]}">Open</button></div>`).join('')}</div></div>
        <div class="card"><div class="card-head"><h2><i class="ph-duotone ph-sparkle"></i>What the AI checks</h2></div><div class="adm-checks">
          <div class="ok"><i class="ph-fill ph-check-circle"></i><div>Logo shown and not stretched</div></div><div class="ok"><i class="ph-fill ph-check-circle"></i><div>#ad or "Paid partnership" on every post</div></div>
          <div class="ok"><i class="ph-fill ph-check-circle"></i><div>Brand name spelt "${esc(b.n)}"</div></div><div class="warn"><i class="ph-fill ph-warning-circle"></i><div>Colours close to the brand palette<small>Advisory only</small></div></div></div>
          <p class="xs muted mt-12">Uses the "Guideline check" prompt (v5).</p></div></div></div>
      <div data-pane-of="bp" data-pane="payments" hidden><div id="bp-pay"></div></div>
      <div data-pane-of="bp" data-pane="messages" hidden>${miniInboxHtml('bpm')}</div>
      <div data-pane-of="bp" data-pane="team" hidden><div id="bp-team"></div></div>
      <div data-pane-of="bp" data-pane="activity" hidden><div id="bp-act"></div></div>`;
  };
  P.brand.init = () => {
    const b = br(body.dataset.bid);
    const camps = CAMPS.filter(c => c.bid === b.id);
    const capi = mount('bp-camps', { noun: 'campaigns', per: 8, rows: camps, filters: [{ l: 'Type', k: 'type', opts: ['Invite', 'Broadcast'] }], cols: campCols(false), open: campOpen });
    onActs(capi, (a, c) => campAct(a, c, capi));
    const conn = CREATORS.slice(0, 6 + (+b.id.slice(1) % 5)).map((c, i) => ({ id: 'cn' + c.id, c, st: i % 4 === 3 ? 'Requested' : 'Connected', since: (i + 2) + ' Dec', camp: camps[i % Math.max(1, camps.length)] ? camps[i % camps.length].t : '—' }));
    mount('bp-conn', { noun: 'connections', per: 8, rows: conn, filters: [{ l: 'Status', k: 'st', opts: ['Connected', 'Requested'] }],
      cols: [{ h: 'Creator', f: r => creatorCell(r.c), csv: r => r.c.n }, { h: 'Through', f: r => esc(r.camp) }, { h: 'Since', f: r => r.since }, { h: 'Status', f: r => badge(r.st), csv: r => r.st }] });
    const bTx = TX.filter(t => t.bid === b.id), paidSum = bTx.filter(t => t.st === 'Paid').reduce((s, t) => s + t.amt, 0);
    if (b.spend > paidSum) bTx.push({ id: 'TX-' + b.id.toUpperCase() + '-E', bid: b.id, d: 'Earlier campaigns · creator fees', amt: b.spend - paidSum, at: 'Before Dec', st: 'Paid' }); // so Total spend = the paid payments listed
    mount('bp-pay', { noun: 'transactions', per: 8, rows: bTx.concat(REFUNDS.filter(r => r.bid === b.id).map(r => ({ id: r.id, bid: r.bid, d: 'Refund: ' + r.why, amt: -r.amt, at: r.at, st: 'Refunded' }))),
      cols: [{ h: 'ID', f: t => t.id }, { h: 'What for', f: t => esc(t.d) }, { h: 'Amount', f: t => (t.amt < 0 ? '−' : '') + money(Math.abs(t.amt)) }, { h: 'Date', f: t => t.at }, { h: 'Status', f: t => badge(t.st), csv: t => t.st }] });
    // Content they created (through creators) or used (reused in their own ads)
    const bc = CONTENT.filter(x => x.bid === b.id);
    const bcRows = bc.map(x => ({ id: x.id, t: x.t, img: x.img, type: x.type, cn: cr(x.cid).n, camp: CAMPS.find(k => k.id === x.kid).t, how: 'Created for them', score: x.score, at: x.at, st: x.st }))
      .concat(bc.filter(x => x.st === 'Approved').map(x => ({ id: x.id + 'u', t: x.t, img: x.img, type: 'Paid ad', cn: cr(x.cid).n, camp: CAMPS.find(k => k.id === x.kid).t, how: 'Used in their ads', score: 0, at: x.at, st: 'Live' })))
      .concat([['Shop window poster', 'feed8.jpg', 'Photo'], ['Menu board video', 'post3.jpg', 'Reel']].map((y, i) => ({ id: 'own' + i, t: y[0], img: y[1], type: y[2], cn: '—', camp: 'Brand Studio', how: 'Created in Studio', score: 0, at: ['7 Dec', '2 Dec'][i], st: 'Approved' })));
    mount('bp-content', { noun: 'content items', title: b.n + ' content', search: 'Search content…', per: 8, rows: bcRows, minw: 880, filters: contentFilters, cols: contentCols('brand') });
    // Direct messages between the brand and Social Tap, laid out like the main inbox
    const mail = MAILS.filter(m => m.from.includes(b.n)).map(m => Object.assign({}, m, { thread: m.thread.slice() }));
    const dm = (id, subj, them, text, time, state, reply) => ({ id, subj, from: b.contact + ' · ' + b.n, time, state, star: false, thread: [[them ? b.contact : 'Hannah C. (Social Tap)', them ? 'them' : 'me', text, time]].concat(reply ? [['Hannah C. (Social Tap)', 'me', reply, time]] : []) });
    const msgs = mail.concat([
      dm('bm1', 'Question about Broadcast campaigns', 1, 'If we broadcast, who sees it? Can we keep it to creators near us?', '9 Dec', 'done', 'Broadcast goes to every creator. You can say in the brief that you\'d like people who live nearby.'),
      dm('bm2', 'Invoice for November', 1, 'Could you send the November invoice to our accounts email?', '2 Dec', 'done', 'Done: it\'s in your Payments tab too.'),
      dm('bm3', 'Can we pause a campaign?', 1, 'We\'re closed for a refit next week. Can we pause Weekend Brunch Buzz?', '28 Nov', 'done', 'Yes: Campaigns → the campaign → Pause. Creators are told automatically.'),
      dm('bm4', 'Two-step code', 1, 'Alex isn\'t getting the login code.', '20 Nov', 'done', 'We\'ve reset Alex\'s two-step. They\'ll set it up again at the next login.'),
      dm('bm5', 'Tips for your first campaign', 0, 'Here are three things that make creators apply: a clear reward, a short brief and a real photo of your place.', '5 Sep', 'done'),
      dm('bm6', 'Welcome to Social Tap', 0, `Welcome aboard, ${b.contact.split(' ')[0]}! Your account is live. Reply here any time.`, b.joined, 'done'),
      dm('bm7', 'Creator didn\'t turn up', 1, 'One creator didn\'t come to our tasting night. What can we do?', '14 Oct', 'done', 'You don\'t pay for content that wasn\'t made. If you want, open a dispute from the collaboration page.')]);
    const dk = t => { if (/today|now|:\d\d$/i.test(t) && !/\d{4}/.test(t)) return 9e12; const m = String(t).match(/(\d{1,2}) ([A-Z][a-z]{2})(?: (\d{4}))?/); if (!m) return 0; const mo = 'JanFebMarAprMayJunJulAugSepOctNovDec'.indexOf(m[2]) / 3; return new Date(+(m[3] || (mo > 5 ? 2026 : 2027)), mo, +m[1]).getTime(); };
    msgs.sort((x, y) => dk(y.time) - dk(x.time));
    miniInbox('bpm', msgs, b.contact);
    // Their team: click a member to see their full profile
    const team = [[b.contact, 'Owner', 'Today', b.joined], ['Alex Morgan', 'Editor', 'Yesterday', '14 Sep'], ['Sam Lee', 'Viewer', '3 Dec', '2 Oct']].map((u, i) => ({ id: 'u' + (i + 1), n: u[0], r: u[1], last: u[2], since: u[3], email: u[0].split(' ')[0].toLowerCase() + '@' + b.n.toLowerCase().replace(/[^a-z]/g, '') + '.co.uk', phone: '07700 9' + String(10000 + (+b.id.slice(1) * 311 + i * 97) % 89999).slice(0, 5) }));
    const bAct = activityOf(+b.id.slice(1), team.map(u => u.n), 'brand');
    mount('bp-team', { noun: 'team members', per: 8, exp: false, search: false, rows: team,
      cols: [{ h: 'Name', f: u => `<b>${esc(u.n)}</b><span class="adm-sub">${esc(u.email)}</span>` }, { h: 'Role', f: u => u.r }, { h: 'Two-step', f: () => '<span class="badge b-green">On</span>' }, { h: 'Last active', f: u => u.last }, { h: '', cls: 'r', f: () => acts(xbtn('View profile', 'view', 'btn-soft')) }],
      open: u => member(u) });
    $('#bp-team').addEventListener('click', e => { const v = e.target.closest('[data-act="view"]'); if (v) { e.stopPropagation(); member(team.find(u => u.id === v.closest('tr').dataset.id)); } }, true);
    function member(u) {
      const perms = { Owner: ['Everything, including billing and the team'], Editor: ['Create and edit campaigns', 'Approve content', 'Message creators'], Viewer: ['See campaigns, content and results'] }[u.r];
      const mine = bAct.filter(r => r.who === u.n).slice(0, 6);
      modal({ title: esc(u.n), sub: `${u.r} at ${esc(b.n)} · last active ${u.last}`, wide: true,
        body: `<div class="grid g-2" style="gap:18px"><div><dl class="adm-kv is-pairs"><div><dt>Email</dt><dd>${esc(u.email)}</dd></div><div><dt>Phone</dt><dd>${u.phone}</dd></div><div><dt>Role</dt><dd>${u.r}</dd></div><div><dt>Member since</dt><dd>${esc(u.since)}</dd></div><div><dt>Two-step</dt><dd>On (email code)</dd></div><div><dt>Last login</dt><dd>${mine.find(r => r.type === 'Login') ? esc(mine.find(r => r.type === 'Login').at + ' · ' + mine.find(r => r.type === 'Login').det) : esc(u.last)}</dd></div></dl>
          <p class="lbl mt-16">What they can do</p><div class="chips mt-8">${perms.map(p => `<span class="chip">${p}</span>`).join('')}</div></div>
          <div><p class="lbl">Recent activity</p><div class="list mt-8">${mine.map(r => `<div class="li"><div class="li-ic"><i class="ph-duotone ph-${r.type === 'Login' ? 'sign-in' : 'lightning'}"></i></div><div class="li-main"><b>${esc(r.act)}</b><small>${esc(r.det)}</small></div><time>${esc(r.at)}</time></div>`).join('') || '<p class="small muted">Nothing yet.</p>'}</div></div></div>`,
        foot: [{ l: 'Close' }, { l: 'Reset two-step', perm: 'accounts', fn: () => { toast(`Two-step reset for ${u.n}. They'll set it up again at next login`); log('Reset two-step', u.n + ' · ' + b.n, 'Accounts'); } }, { l: 'Message', c: 'btn-primary', i: 'envelope-simple', fn: () => { setTimeout(() => compose(u.n + ' · ' + b.n), 50); } }] });
    }
    // Activity: every login and action on the account
    activityList('bp-act', bAct);
    document.addEventListener('click', e => {
      const a = e.target.closest('[data-bp]'); if (!a) return;
      if (a.dataset.bp === 'msg') return compose(b.contact + ' · ' + b.n);
      if (a.dataset.bp === 'public') return publicProfile('brand', b);
      if (a.dataset.go === 'disputes') { location.href = '../disputes/?q=' + encodeURIComponent(b.n); return; }
      if (a.dataset.bp === 'spend' || a.dataset.bp === 'go') { const t = $('[data-tabs="bp"] [data-tab="' + (a.dataset.go || 'payments') + '"]'); if (t) { t.click(); t.scrollIntoView({ behavior: 'smooth', block: 'center' }); t.focus({ preventScroll: true }); } return; }
      if (a.dataset.bp === 'approve') { save('brand', b, { st: 'Active' }); log('Approved brand', b.n, 'Accounts'); toast(b.n + ' approved'); setTimeout(() => location.reload(), 900); }
      if (a.dataset.bp === 'suspend') {
        if (b.st === 'Suspended') { save('brand', b, { st: 'Active', why: '' }); log('Reactivated brand', b.n, 'Accounts'); toast(b.n + ' reactivated'); setTimeout(() => location.reload(), 900); return; }
        modal({ title: 'Suspend ' + esc(b.n) + '?', sub: 'Their live campaigns are paused and creators are told. Payouts already due still go out.', body: field('Reason (sent to the brand)', '<textarea class="textarea" id="sus-why" placeholder="e.g. Campaign broke our health claims rules twice"></textarea>') + '<p class="adm-err" id="sus-err"></p>',
          foot: [{ l: 'Cancel', c: 'btn-ghost' }, { l: 'Suspend brand', c: 'btn-danger', i: 'pause', fn: m => { const w = $('#sus-why', m).value.trim(); if (w.length < 5) { $('#sus-err', m).textContent = 'Add a reason so the brand knows why.'; return false; } save('brand', b, { st: 'Suspended', why: w }); log('Suspended brand', b.n + ' · ' + w, 'Accounts'); toast(b.n + ' suspended'); setTimeout(() => location.reload(), 900); } }] });
      }
    });
  };

  /* ---------- Creators ---------- */
  P.creators = () => head('Admin · Accounts', 'Creators', 'Every creator, their AI assessment score and how far their details are verified.') + '<div id="creators"></div>';
  const creatorCols = () => [{ h: 'Creator', f: creatorCell, csv: c => c.n }, { h: 'Niche', f: c => esc(c.niche) }, { h: 'Followers', f: c => `<span class="num">${k(c.fol)}</span>`, csv: c => Math.round(c.fol * 1000) }, { h: 'AI score', f: c => scoreCell(c.score), csv: c => c.score }, { h: 'Verification', f: c => `<span class="badge ${VB[c.ver]}">${c.ver}</span>`, csv: c => c.ver }, { h: 'Collabs', f: c => c.collabs }, { h: 'Earnings', f: c => money(c.earn) }, { h: 'Status', f: c => badge(c.st), csv: c => c.st }, { h: 'Joined', f: c => c.joined }, { h: '', noexp: 1, cls: 'r', f: c => `<a class="btn btn-xs btn-ghost" href="../creator/?id=${c.id}">View</a>` }];
  P.creators.init = () => mount('creators', { noun: 'creators', title: 'Creators', search: 'Search creators, towns, niches…', per: 10, rows: CREATORS,
    filters: [{ l: 'Verification', k: 'ver', opts: ['Verified', 'Self-reported', 'Unverified', 'Info requested'] }, { l: 'Town', k: 'city' }, { l: 'Status', k: 'st', opts: ['Active', 'Suspended'] }],
    cols: creatorCols(), open: c => { location.href = '../creator/?id=' + c.id; } });

  /* ---------- Creator profile ---------- */
  // followers per platform, the same as brands see in Find my people (QA B-108)
  const NET = { ig: ['Instagram', 'instagram-logo', 'c-ig'], tt: ['TikTok', 'tiktok-logo', 'c-tt'], yt: ['YouTube', 'youtube-logo', 'c-yt'], fb: ['Facebook', 'facebook-logo', 'c-fb'] };
  const FANS = { c2: { ig: 6800, yt: 3100, fb: 1200 }, c3: { ig: 4500, tt: 3600, fb: 2000 }, c4: { ig: 9600, fb: 5100 }, c5: { ig: 28700, tt: 18100, yt: 6400 }, c7: { ig: 5100, yt: 3900 }, c8: { tt: 14000, yt: 8000 }, c9: { ig: 5200, fb: 1800 }, c10: { tt: 4200, ig: 2600 }, c17: { ig: 12200, tt: 6400 }, c18: { ig: 6100, tt: 3600 } };
  const socialsOf = c => {
    if (c.id === 'c1') return [['Instagram', 'instagram-logo', 'c-ig', '@sarahm_creates', 12400, '4.9%', 'AI'], ['TikTok', 'tiktok-logo', 'c-tt', '@sarahm_mcr', 8200, '6.1%', 'AI'], ['YouTube', 'youtube-logo', 'c-yt', 'Sarah M. Eats', 2900, '3.2k views', 'AI'], ['Snapchat', 'snapchat-logo', 'c-snap', 'sarahm.mcr', 1200, '—', 'Self']];
    const f = Math.round(c.fol * 1000), self = c.ver === 'Self-reported' || c.ver === 'Info requested', fans = FANS[c.id];
    if (fans) return Object.keys(fans).map((n, i, a) => [...NET[n], '@' + c.n.toLowerCase().replace(/[^a-z]/g, '') + (i ? '' : '.mcr'), fans[n], (3 + (c.score + i) % 4) + '.' + (c.score + i) % 9 + '%', i < a.length - 1 ? 'AI' : self ? 'Self' : c.ver === 'Unverified' ? 'Pending' : 'AI']);
    return [['Instagram', 'instagram-logo', 'c-ig', '@' + c.n.toLowerCase().replace(/[^a-z]/g, '') + '.mcr', Math.round(f * .55), (3 + c.score % 4) + '.' + c.score % 9 + '%', 'AI'], ['TikTok', 'tiktok-logo', 'c-tt', '@' + c.n.toLowerCase().replace(/[^a-z]/g, ''), Math.round(f * .35), (4 + c.score % 3) + '.' + c.score % 7 + '%', c.ver === 'Unverified' ? 'Pending' : 'AI'], [self ? 'Snapchat' : 'YouTube', self ? 'snapchat-logo' : 'youtube-logo', self ? 'c-snap' : 'c-yt', c.n, f - Math.round(f * .55) - Math.round(f * .35), '—', self ? 'Self' : 'AI']];
  };
  P.creator = () => {
    const c = cr(Q.get('id'));
    body.dataset.cid = c.id;
    const soc = socialsOf(c), minor = c.id === 'c16';
    const secs = [['About you', c.score > 60, 'Bio is 40 characters. Aim for 100+: say what you post and where.'], ['Socials', !soc.some(s => s[6] !== 'AI'), soc.filter(s => s[6] !== 'AI').map(s => s[0]).join(', ') + ' not read by AI. Check the numbers or ask for a screenshot.'], ['AI insights', true], ['Interests & communities', true], ['How you can help', c.score > 55, 'Only 1 service. Brands book creators with 3 or more.'], ['Content', c.score > 70, 'Only 2 examples. Add 3 or more.'], ['Preferences', true], ['Rewards & pricing', c.score > 50, 'No rates set.']];
    const svc = (c.id === 'c1' ? LS.get('st-services', []) : []).concat(['Recipe development', 'Café takeovers', 'Product demos', 'Event hosting', 'Tasting nights', 'Copywriting', 'Menu photography']).filter((v, i, a) => a.indexOf(v) === i);
    return `<div class="crumbs"><a href="../creators/"><i class="ph-bold ph-arrow-left"></i>Creators</a><span>/ ${esc(c.n)}</span></div>
      <section class="card"><div class="adm-hero">${cav(c, 'av-xl')}<div><h1>${esc(c.n)}</h1><div class="meta"><span><i class="ph-bold ph-map-pin"></i>${esc(c.city)}</span><span><i class="ph-bold ph-sparkle"></i>${esc(c.niche)}</span><span><i class="ph-bold ph-users"></i>${k(c.fol)} followers${c.id === 'c1' ? ' (+1.2k to check)' : ''}</span><span><i class="ph-bold ph-calendar"></i>Joined ${c.joined}</span></div>
        <div class="row wrap mt-8">${badge(c.st)}<span class="badge ${VB[c.ver]}">${c.ver}</span><span class="badge ${minor ? 'b-red' : 'b-green'} no-dot"><i class="ph-bold ph-${minor ? 'warning' : 'check'}"></i>${minor ? 'Age 18+ not confirmed' : 'Age 18+ confirmed'}</span></div>${c.st === 'Suspended' ? `<p class="adm-why"><i class="ph-bold ph-pause-circle"></i><span><b>Suspended:</b> ${esc(c.why || 'Posted without the #ad label after two warnings')}</span></p>` : ''}</div>
        <div class="actions"><button class="btn btn-ghost" data-cp="public"><i class="ph-bold ph-arrow-square-out"></i>View public profile</button><button class="btn btn-ghost" data-cp="msg"><i class="ph-bold ph-envelope-simple"></i>Message</button><button class="btn btn-ghost" data-cp="suspend" data-perm="accounts"><i class="ph-bold ph-${c.st === 'Suspended' ? 'play' : 'pause'}"></i>${c.st === 'Suspended' ? 'Reactivate' : 'Suspend'}</button></div></div></section>
      <div class="tabs" data-tabs="cp" role="tablist">${[['profile', 'Profile'], ['campaigns', 'Campaigns'], ['content', 'Content'], ['activity', 'Activity']].map((t, i) => `<button class="tab${i ? '' : ' is-active'}" data-tab="${t[0]}">${t[1]}</button>`).join('')}</div>
      <div data-pane-of="cp" data-pane="profile"><div class="grid g-main">
        <div class="stack" style="gap:20px">
          <div class="card"><div class="card-head"><h2><i class="ph-duotone ph-share-network"></i>Socials</h2><p>"Self-reported" means the creator typed the numbers in. Brands see the same label.</p></div>
            <div id="cp-soc"></div></div>
          <div class="card"><div class="card-head"><h2><i class="ph-duotone ph-sparkle"></i>AI assessment</h2><p>Run when the creator activated. Red = needs work.</p></div>
            <div class="row" style="gap:18px;align-items:flex-start;flex-wrap:wrap"><div class="adm-ring" style="--p:${c.score}"><b>${c.score}%</b></div>
            <div class="adm-checks" style="flex:1;min-width:220px">${secs.map(s => s[1] ? `<div class="ok"><i class="ph-fill ph-check-circle"></i><div>${s[0]}</div></div>` : `<div class="bad"><i class="ph-fill ph-x-circle"></i><div>${s[0]}<small>${esc(s[2])}</small></div></div>`).join('')}</div></div></div>
          <div class="card"><div class="card-head"><h2><i class="ph-duotone ph-hand-heart"></i>Services</h2></div>
            <div class="chips">${['Share existing content', 'Create content only', 'Create and post content', 'Brand ambassador'].map(s => `<span class="chip">${s}</span>`).join('')}</div>
            <p class="lbl mt-16">Additional services <span class="muted small">(AI-checked)</span></p><div class="chips mt-8" id="cp-x">${svc.map((s, i) => `<span class="chip" ${i > 3 ? 'hidden' : ''}>${esc(s)}</span>`).join('')}</div>
            ${svc.length > 4 ? `<button class="link mt-8" id="cp-x-all" style="border:0;background:none;padding:0">View all ${svc.length}</button>` : ''}</div>
          <div class="card"><div class="card-head"><h2><i class="ph-duotone ph-images"></i>Content</h2></div>
            <p class="lbl">Content types</p><div class="chips mt-8">${['Short videos', 'Photos', 'Stories', 'Reviews'].map(s => `<span class="chip">${s}</span>`).join('')}</div>
            <p class="lbl mt-16">AI tools</p><div class="chips mt-8">${['CapCut', 'Canva AI', 'ChatGPT'].map(s => `<span class="chip">${s}</span>`).join('')}</div>
            <p class="lbl mt-16">Examples of previous work</p><div class="grid g-6 keep-2 mt-8" style="gap:8px">${['post12', 'post6', 'feed6', 'post9', 'post1', 'feed3'].map(p => `<div class="thumb sq"><img src="${IMG}${p}.jpg" alt="" loading="lazy"></div>`).join('')}</div></div>
          <div class="card"><div class="card-head"><h2><i class="ph-duotone ph-handshake"></i>Collaborations</h2></div><div id="cp-col"></div></div>
        </div>
        <div class="stack" style="gap:20px">
          <div class="card"><div class="card-head"><h2><i class="ph-duotone ph-sparkle"></i>AI checks</h2></div><p class="small muted" style="margin:-4px 0 12px">Live since sign-up. These run in the background and only raise a flag if something looks wrong.</p><div class="adm-checks">
            <div class="${minor ? 'bad' : 'ok'}"><i class="ph-fill ph-${minor ? 'x-circle' : 'check-circle'}"></i><div>Age 18+<small>${minor ? 'Instagram birthday suggests 17. Account paused until ID is checked.' : 'Confirmed at sign-up (18–24) and matches linked accounts'}</small></div></div>
            <div class="ok"><i class="ph-fill ph-check-circle"></i><div>Email<small>Verified with a 6-digit code</small></div></div>
            ${soc.map(s => `<div class="${s[6] === 'AI' ? 'ok' : 'warn'}"><i class="ph-fill ph-${s[6] === 'AI' ? 'check-circle' : 'warning-circle'}"></i><div>${s[0]}<small>${s[6] === 'AI' ? 'Read by AI from the connected account' : s[6] === 'Self' ? 'Self-reported: link given, numbers typed in' : 'Connected, not read yet'}</small></div></div>`).join('')}
          </div>
          ${(() => { const fl = VERIF.filter(v => v.cid === c.id && verifOpen(v)); return fl.length ? `<div class="row wrap mt-16">${fl.map(v => `<a class="btn btn-sm btn-soft" href="../verification/?open=${v.id}"><i class="ph-bold ph-flag"></i>Review flag ${v.id}</a>`).join('')}</div>` : '<p class="xs muted mt-12"><i class="ph-bold ph-check"></i> No open AI flags.</p>'; })()}</div>
          <div class="card"><div class="card-head"><h2><i class="ph-duotone ph-coins"></i>Earnings</h2><a class="link" href="../payments/#payouts">Payouts <i class="ph-bold ph-arrow-right"></i></a></div>
            <div class="grid g-2 keep-2" style="gap:12px"><div><div class="stat-label">All time</div><div class="stat-val">${money(c.earn)}</div></div><div><div class="stat-label">This month</div><div class="stat-val">${money(Math.round(c.earn * .3))}</div></div></div>
            <p class="small muted mt-12">Payouts go out automatically 7 days after the brand approves content.</p></div>
          <div class="card"><div class="card-head"><h2><i class="ph-duotone ph-note-pencil"></i>Admin notes</h2></div><textarea class="textarea" id="cp-note" placeholder="Only the admin team can see this">${esc(LS.get('st-adm-note-' + c.id, ''))}</textarea><button class="btn btn-sm btn-ghost mt-12" id="cp-note-save">Save note</button></div>
        </div>
      </div></div>
      <div data-pane-of="cp" data-pane="campaigns" hidden><div id="cp-camps"></div></div>
      <div data-pane-of="cp" data-pane="content" hidden><div id="cp-content"></div></div>
      <div data-pane-of="cp" data-pane="activity" hidden><div id="cp-act"></div></div>`;
  };
  P.creator.init = () => {
    const c = cr(body.dataset.cid);
    const cols = CONTENT.filter(x => x.cid === c.id).map(x => ({ id: x.id, t: CAMPS.find(k => k.id === x.kid).t, b: br(x.bid), st: x.st === 'Approved' ? 'Paid' : x.st, amt: CAMPS.find(k => k.id === x.kid).reward, at: x.at }));
    if (!cols.length) cols.push({ id: 'z', t: 'No collaborations yet', b: br('b1'), st: '—', amt: 0, at: '—' });
    mount('cp-col', { noun: 'collaborations', per: 8, search: false, rows: cols, cols: [{ h: 'Campaign', f: r => `<b>${esc(r.t)}</b><span class="adm-sub">${esc(r.b.n)}</span>` }, { h: 'Reward', f: r => money(r.amt) }, { h: 'Date', f: r => r.at }, { h: 'Status', f: r => badge(r.st), csv: r => r.st }] });
    // Socials, now with the standard pager
    mount('cp-soc', { noun: 'accounts', per: 8, search: false, rows: socialsOf(c).map((x, i) => ({ id: 's' + i, x })), minw: 560,
      cols: [{ h: 'Network', f: r => `<span class="row" style="gap:8px"><i class="ph-fill ph-${r.x[1]} ${r.x[2]}" style="font-size:20px"></i><span><b>${r.x[0]}</b><span class="adm-sub">${esc(r.x[3])}</span></span></span>`, csv: r => r.x[0] + ' ' + r.x[3] },
        { h: 'Followers', f: r => `<span class="num">${r.x[4].toLocaleString('en-GB')}</span>`, csv: r => r.x[4] }, { h: 'Engagement', f: r => r.x[5] },
        { h: 'Source', f: r => r.x[6] === 'AI' ? '<span class="adm-flag ok"><i class="ph-bold ph-sparkle"></i>AI data</span>' : r.x[6] === 'Self' ? '<span class="adm-flag"><i class="ph-bold ph-flag"></i>Self-reported</span>' : '<span class="adm-flag bad"><i class="ph-bold ph-clock"></i>Not checked</span>', csv: r => r.x[6] },
        { h: '', noexp: 1, cls: 'r', f: r => r.x[6] !== 'AI' ? `<a class="btn btn-xs btn-soft" href="../verification/" data-perm="verify">See flag</a>` : '' }] });
    // Campaigns: live, requested (applied) and completed
    const mineC = CONTENT.filter(x => x.cid === c.id);
    const cRows = Array.from(new Set(mineC.map(x => x.kid))).map(kid => { const kk = CAMPS.find(z => z.id === kid), xs = mineC.filter(x => x.kid === kid); return { id: 'cc' + kid, k: kk, st: kk.st === 'Ended' || xs.every(x => x.st === 'Approved') ? 'Completed' : 'Live', at: xs[0].at }; });
    const off = +c.id.slice(1) % 4;
    CAMPS.filter(kk => kk.st === 'Live' && !cRows.some(r => r.k.id === kk.id)).slice(off, off + 3).forEach((kk, i) => cRows.push({ id: 'cr' + kk.id, k: kk, st: 'Requested', at: ['14 Dec', '12 Dec', '10 Dec'][i] }));
    CAMPS.filter(kk => kk.st === 'Ended' && !cRows.some(r => r.k.id === kk.id)).slice(0, 1).forEach(kk => cRows.push({ id: 'ce' + kk.id, k: kk, st: 'Completed', at: '1 Dec' }));
    const noop = { refresh() {}, remove() {} };
    mount('cp-camps', { noun: 'campaigns', title: c.n + ' campaigns', search: 'Search campaigns or brands…', per: 8, rows: cRows, minw: 760,
      tabs: [{ l: 'All', t: () => true }, { l: 'Live', t: r => r.st === 'Live' }, { l: 'Requested', t: r => r.st === 'Requested' }, { l: 'Completed', t: r => r.st === 'Completed' }],
      filters: [{ l: 'Brand', k: r => br(r.k.bid).n }, { l: 'Type', k: r => r.k.type, opts: ['Invite', 'Broadcast'] }],
      cols: [{ h: 'Campaign', f: r => `<span class="who"><img class="adm-thumb" src="${IMG}${r.k.img}" alt=""><span><b>${esc(r.k.t)}</b><span class="adm-sub">${esc(br(r.k.bid).n)}</span></span></span>`, csv: r => r.k.t + ' (' + br(r.k.bid).n + ')' },
        { h: 'Type', f: r => r.k.type }, { h: 'Reward', f: r => money(r.k.reward) }, { h: 'Date', f: r => r.at }, { h: 'Status', f: r => badge(r.st), csv: r => r.st }],
      open: r => campOpen(r.k, noop) });
    // Content they created for brands, or used (shared existing posts)
    const ccRows = mineC.map(x => ({ id: x.id, t: x.t, img: x.img, type: x.type, bn: br(x.bid).n, camp: CAMPS.find(k => k.id === x.kid).t, how: 'Created for ' + br(x.bid).n, score: x.score, at: x.at, st: x.st }))
      .concat([['Morning routine Reel', 'post9.jpg', 'Reel'], ['Best brunch spots', 'feed6.jpg', 'Photo'], ['Weekend vlog', 'post1.jpg', 'TikTok']].map((y, i) => ({ id: 'sh' + i, t: y[0], img: y[1], type: y[2], bn: ['Grind & Co.', 'The Pasta Bar', 'Manchester Food Fest'][(i + off) % 3], camp: 'Shared existing content', how: 'Used (existing post)', score: 0, at: ['20 Nov', '12 Nov', '3 Nov'][i], st: 'Approved' })));
    mount('cp-content', { noun: 'content items', title: c.n + ' content', search: 'Search content…', per: 8, rows: ccRows, minw: 880, filters: contentFilters, cols: contentCols('creator') });
    // Activity and logins
    activityList('cp-act', activityOf(+c.id.slice(1) + 3, [c.n], 'creator'));
    const all = $('#cp-x-all');
    if (all) all.onclick = () => { const open = all.dataset.o !== '1'; all.dataset.o = open ? '1' : ''; $$('#cp-x .chip').forEach((x, i) => x.hidden = !open && i > 3); all.textContent = open ? 'Show less' : 'View all ' + $$('#cp-x .chip').length; };
    $('#cp-note-save').onclick = () => { LS.set('st-adm-note-' + c.id, $('#cp-note').value); toast('Note saved'); };
    document.addEventListener('click', e => {
      const a = e.target.closest('[data-cp]'); if (!a) return;
      const k2 = a.dataset.cp;
      if (k2 === 'msg') return compose(c.n);
      if (k2 === 'public') return publicProfile('creator', c);
      if (k2 === 'suspend') {
        if (c.st === 'Suspended') { save('creator', c, { st: 'Active', why: '' }); log('Reactivated creator', c.n, 'Accounts'); toast(c.n + ' reactivated'); setTimeout(() => location.reload(), 900); return; }
        modal({ title: 'Suspend ' + esc(c.n) + '?', sub: 'Their applications are paused and brands they work with are told. Payouts already due still go out.', body: field('Reason (sent to the creator)', '<textarea class="textarea" id="sus-why" placeholder="e.g. Posted without the #ad label after two warnings"></textarea>') + '<p class="adm-err" id="sus-err"></p>',
          foot: [{ l: 'Cancel', c: 'btn-ghost' }, { l: 'Suspend creator', c: 'btn-danger', i: 'pause', fn: m => { const w = $('#sus-why', m).value.trim(); if (w.length < 5) { $('#sus-err', m).textContent = 'Add a reason so the creator knows why.'; return false; } save('creator', c, { st: 'Suspended', why: w }); log('Suspended creator', c.n + ' · ' + w, 'Accounts'); toast(c.n + ' suspended. Their applications are paused'); setTimeout(() => location.reload(), 900); } }] });
      }
      if (k2 === 'approve') { save('creator', c, { ver: 'Verified', st: c.st === 'Under review' ? 'Active' : c.st }); log('Verified creator', c.n, 'Verification'); toast(c.n + ' verified'); setTimeout(() => location.reload(), 900); }
      if (k2 === 'ask' || k2 === 'reject') decide(k2, c.n, txt => { save('creator', c, { ver: k2 === 'ask' ? 'Info requested' : 'Unverified' }); log(k2 === 'ask' ? 'Asked for info' : 'Rejected verification', c.n, 'Verification'); setTimeout(() => location.reload(), 900); });
    });
  };
  // Guideline files open in a pop-up (QA A-073). Sample files: the real ones come from the brand's uploads
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-gfile]'); if (!b) return;
    const f = b.dataset.gfile, sw = c => `<span style="flex:1 1 70px;height:56px;border-radius:12px;background:${c};border:1px solid var(--line)"></span>`, page = h => `<div style="border:1px solid var(--line);border-radius:16px;padding:22px;background:#fff">${h}</div>`;
    const body = /zip$/.test(f) ? `<div class="list">${[['logo-full-colour.svg', '48 KB'], ['logo-white.svg', '46 KB'], ['logo-full-colour.png', '1.9 MB'], ['logo-white.png', '1.8 MB'], ['app-icon.png', '640 KB']].map(x => `<div class="li"><div class="li-ic"><i class="ph-duotone ph-image"></i></div><div class="li-main"><b>${x[0]}</b><small>${x[1]}</small></div></div>`).join('')}</div>`
      : /docx$/.test(f) ? page('<h3>Tone of voice</h3><p class="mt-8">Warm, local and to the point. We talk like a regular would.</p><p class="lbl mt-16">We say</p><p>"Pop in", "freshly made", "see you soon".</p><p class="lbl mt-16">We don\'t say</p><p>"Best in the world", "cheap", anything about health benefits.</p>')
      : page(`<h3>Brand guidelines 2026</h3><p class="mt-8">Keep clear space around the logo and never stretch it.</p><p class="lbl mt-16">Colours</p><div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:8px">${['#4A2C1D', '#C98B5A', '#F3E7DA', '#111113'].map(sw).join('')}</div><p class="lbl mt-16">Photos</p><p>Natural light, real people, the drink or dish in focus.</p><p class="lbl mt-16">Every paid post</p><p>Shows #ad or the "Paid partnership" label.</p>`);
    modal({ title: esc(f), sub: 'Preview of the file the brand uploaded (sample content)', body, foot: [{ l: 'Close' }] });
  });
  // Ask for info / Reject pop-out with a required message
  function decide(kind, name, done) {
    const ask = kind === 'ask';
    modal({ title: ask ? 'Ask ' + esc(name) + ' for more info' : 'Reject ' + esc(name) + '\'s details?', sub: ask ? 'They get an email and a task on their dashboard.' : 'The self-reported numbers are removed from their profile and they are told why.',
      body: field(ask ? 'Your message to ' + esc(name) : 'Reason (sent to the creator)', `<textarea class="textarea" id="dc-t" rows="5" aria-label="${ask ? 'Your message' : 'Reason'}" placeholder="${ask ? 'Write what you need from them' : 'Say why'}">${ask ? 'Please upload a screenshot of your account insights showing followers and views from the last 30 days.' : ''}</textarea>`, ask ? 'Type here. You can change this example or write your own; they get exactly these words.' : '') + '<p class="adm-err" id="dc-e"></p>',
      foot: [{ l: 'Cancel' }, { l: ask ? 'Send request' : 'Reject', c: ask ? 'btn-primary' : 'btn-danger', i: ask ? 'paper-plane-tilt' : 'x', fn: m => { const t = $('#dc-t', m).value.trim(); if (t.length < 8) { $('#dc-e', m).textContent = ask ? 'Say what you need from them.' : 'Add a reason so they know why.'; return false; } done(t); toast(ask ? 'Request sent to ' + name : name + '\'s details rejected. They\'ve been told why'); } }] });
  }
  function compose(to) {
    modal({ title: 'New message', body: field('To', `<input class="input" id="cm-to" value="${esc(to || '')}" placeholder="Brand or creator">`) + field('Subject', '<input class="input" id="cm-s" placeholder="Subject">') + field('Message', '<textarea class="textarea" id="cm-b" placeholder="Write your message"></textarea>') + '<p class="adm-err" id="cm-e"></p>',
      foot: [{ l: 'Cancel' }, { l: 'Send', c: 'btn-primary', i: 'paper-plane-tilt', fn: m => { const to2 = $('#cm-to', m).value.trim(), s = $('#cm-s', m).value.trim(), b = $('#cm-b', m).value.trim(); if (!to2 || !s || !b) { $('#cm-e', m).textContent = 'Fill in who it\'s to, a subject and the message.'; return false; } const sent = LS.get('st-adm-sent', []); sent.unshift({ id: 's' + Date.now(), from: 'To: ' + to2, kind: 'Sent', subj: s, body: b, time: 'Now', state: 'done', star: false, folder: 'sent', thread: [[BY, 'me', b, 'Now']] }); LS.set('st-adm-sent', sent); log('Sent message', to2 + ' · ' + s, 'Messages'); toast('Message sent to ' + to2); if (window.__inboxAdd) window.__inboxAdd(sent[0]); } }] });
  }

  /* ---------- Verification ---------- */
  P.verification = () => head('Admin · Trust', 'AI <span class="pk">flags</span>', 'Brands and creators go live as soon as they sign up. AI checks run in the background and only flag things that look wrong. Review a flag, then clear it or ask for more info. Nobody waits for a manual check.') + '<div id="verif"></div>';
  P.verification.init = () => {
    const api = mount('verif', { noun: 'flags', title: 'AI flags', search: 'Search creators or flags…', per: 10, rows: VERIF,
      boxes: [{ l: 'New flags', i: 'flag', c: '', t: v => v.st === 'New' }, { l: 'Info requested', i: 'chat-circle-dots', c: 'blue', t: v => v.st === 'Info requested' }, { l: 'Resubmitted', i: 'arrow-counter-clockwise', c: 'purple', t: v => v.st === 'Resubmitted' }],
      tabs: [{ l: 'Open', t: verifOpen }, { l: 'Assigned to me', t: v => v.as === ME && verifOpen(v) }, { l: 'Cleared', t: v => !verifOpen(v) }],
      filters: [{ l: 'Type', k: 'type', opts: ['Self-reported social', 'Unverified social', 'Age check', 'Profile info'] }, { l: 'Assigned', k: v => v.as ? tm(v.as).n : 'Unassigned' }],
      cols: [{ h: 'Creator', f: v => creatorCell(cr(v.cid)), csv: v => cr(v.cid).n }, { h: 'What the AI flagged', f: v => `<b>${esc(v.type)}</b><span class="adm-sub">${esc(v.claim)}</span>`, csv: v => v.type + ': ' + v.claim }, { h: 'Submitted', f: v => v.at }, { h: 'Assigned', f: v => who(v.as), csv: v => v.as ? tm(v.as).n : '' }, { h: 'Status', f: v => badge(v.st), csv: v => v.st },
        { h: '', noexp: 1, cls: 'r', f: v => acts(xbtn('Review', 'review', 'btn-soft') + (verifOpen(v) ? xbtn('Clear flag', 'approve', 'btn-ghost', 'verify') : '')) }],
      open: (v, a) => review(v, a) });
    onActs(api, (a, v) => { if (a === 'review') review(v, api); if (a === 'approve') setV(v, 'Cleared', api); });
    function setV(v, s, a) { save('verif', v, { st: s, as: v.as || ME }); if (s === 'Cleared') { const c0 = cr(v.cid); if (c0 && c0.id) save('creator', c0, { ver: 'Verified', st: c0.st === 'Under review' ? 'Active' : c0.st }); } a.refresh(v); toast(s === 'Cleared' ? `Flag ${v.id} cleared: ${cr(v.cid).n}` : `${v.id} ${s.toLowerCase()}: ${cr(v.cid).n}`); log(s === 'Cleared' ? 'Cleared AI flag' : s === 'Rejected' ? 'Rejected' : 'Asked for info', `${v.id} · ${cr(v.cid).n} (${v.claim})`, 'Verification'); }
    function review(v, a) {
      const c = cr(v.cid);
      modal({ title: esc(v.type) + ': ' + esc(c.n), sub: `${v.id} · submitted ${v.at} · ${badge(v.st)}`, wide: true,
        body: `<div class="grid g-2" style="gap:18px"><div class="stack"><div class="who">${cav(c, 'av-lg')}<div><b>${esc(c.n)}</b><small>${esc(c.city)} · ${esc(c.niche)} · AI score ${c.score}%</small></div></div>
          <dl class="adm-kv"><dt>Claim</dt><dd>${esc(v.claim)}</dd><dt>Profile link</dt><dd><a class="link" href="../creator/?id=${c.id}" target="_blank" rel="noopener">Open profile ↗</a></dd><dt>AI note</dt><dd>${esc(v.note)}</dd><dt>Ticked "true and accurate"</dt><dd>${v.type === 'Self-reported social' ? 'Yes' : '—'}</dd></dl>
          ${field('Assign to', `<select class="select" id="rv-as">${teamOpts(v.as, true)}</select>`)}</div>
          <div class="stack"><p class="lbl">Evidence</p><div class="grid g-2 keep-2 adm-evid" style="gap:8px"><div class="thumb tall"><img src="${IMG}feed${(+v.id.slice(-1) % 8) + 1}.jpg" alt="Screenshot from the creator"></div><div class="thumb tall"><img src="${IMG}post${(+v.id.slice(-1) % 12) + 1}.jpg" alt="Screenshot from the creator"></div></div><p class="xs muted">Screenshots the creator uploaded.</p></div></div>`,
        after: m => { $('#rv-as', m).onchange = e => { save('verif', v, { as: e.target.value }); a.refresh(v); toast('Assigned to ' + (e.target.value ? tm(e.target.value).n : 'nobody')); log('Assigned', v.id + ' → ' + (e.target.value ? tm(e.target.value).n : 'Unassigned'), 'Verification'); }; },
        foot: verifOpen(v) ? [{ l: 'Ask for info', c: 'btn-ghost', i: 'chat-circle-dots', perm: 'verify', fn: () => { setTimeout(() => decide('ask', c.n, () => setV(v, 'Info requested', a)), 50); } }, { l: 'Clear flag', c: 'btn-primary', i: 'check', perm: 'verify', fn: () => setV(v, 'Cleared', a) }] : [{ l: 'Close' }] });
    }
  };

  /* ---------- Campaigns ---------- */
  function campCols(showBrand = true) {
    return [{ h: 'Campaign', f: c => `<span class="who"><img class="adm-thumb" src="${IMG}${c.img}" alt=""><span><b>${esc(c.t)}</b>${c.fresh ? ' <span class="badge b-pink no-dot" style="height:20px;font-size:11px">New</span>' : ''}<span class="adm-sub">${showBrand ? esc(br(c.bid).n) : 'Ends ' + c.ends}</span></span></span>`, csv: c => c.t },
      ...(showBrand ? [{ h: 'Brand', f: c => esc(br(c.bid).n) }] : []),
      { h: 'Type', f: c => c.type === 'Broadcast' ? '<span class="badge b-green no-dot"><i class="ph-bold ph-broadcast"></i>Broadcast · Open to all</span>' : '<span class="badge b-purple no-dot"><i class="ph-bold ph-envelope-simple"></i>Invite</span>', csv: c => c.type },
      { h: 'Reward', f: c => money(c.reward) }, { h: 'Applicants', f: c => c.apps }, { h: 'Ends', f: c => /\d{4}/.test(c.ends) || !/^\d{1,2} [A-Z][a-z]{2}$/.test(c.ends) ? c.ends : c.ends + (/Jan|Feb|Mar|Apr|May|Jun/.test(c.ends) ? ' 2027' : ' 2026'), csv: c => c.ends }, { h: 'Status', f: c => badge(c.st) + (c.flag ? `<span class="adm-sub" style="max-width:220px">${esc(c.flag)}</span>` : ''), csv: c => c.st },
      { h: '', noexp: 1, cls: 'r', f: c => acts((c.st === 'Blocked: fix needed' ? xbtn('Clear block', 'clear', 'btn-soft', 'moderate') : '') + (c.st === 'Pending review' || c.st === 'Flagged' ? xbtn('Approve', 'approve', 'btn-soft', 'moderate') : '') + (c.st === 'Hidden' ? xbtn('Unhide', 'unhide', 'btn-ghost', 'moderate') : c.st !== 'Ended' ? xbtn('Hide', 'hide', 'btn-ghost', 'moderate') : '') + (c.st !== 'Flagged' && c.st !== 'Ended' && c.st !== 'Blocked: fix needed' ? xbtn('Flag', 'flag', 'btn-ghost', 'moderate') : '')) }];
  }
  // a campaign the brand sent in this browser: once approved, creators see it and the brand's page says Live (QA B-228)
  function goLive(c) {
    LS.set('st-broadcast', LS.get('st-broadcast', []).map(x => (c.cid ? x.cid === c.cid : x.title === c.t) ? { ...x, wait: false } : x));
    if (c.cid) LS.set('st-camps', LS.get('st-camps', []).map(x => x.id === c.cid ? { ...x, status: 'live' } : x));
  }
  function campAct(a, c, api) {
    const done = (st, msg, act) => { save('camp', c, { st, flag: st === 'Flagged' || st === 'Blocked: fix needed' ? c.flag : st === 'Hidden' ? (c.flag || 'Hidden by admin') : '' }); api.refresh(c); toast(msg); log(act, c.t, 'Moderation'); };
    if (a === 'approve') { if (c.fresh) goLive(c); done('Live', `"${c.t}" is live${c.type === 'Broadcast' ? ' and shows to every creator as Open to all' : ''}`, 'Approved campaign'); }
    if (a === 'clear') modal({ title: 'Clear the block on "' + esc(c.t) + '"?', sub: 'Only clear it if the Campaign check got it wrong. The brand is told it can go ahead.',
      body: `<div class="note" style="border-color:var(--red)"><i class="ph-duotone ph-shield-warning" style="color:var(--red)"></i><span>${esc(c.flag)}</span></div>` + field('Why are you clearing it?', '<textarea class="textarea" id="cb-why" placeholder="e.g. The number is our support line, not the brand\'s"></textarea>') + '<p class="adm-err" id="cb-e"></p>',
      foot: [{ l: 'Cancel' }, { l: 'Clear block', c: 'btn-primary', i: 'check', fn: m => { const w = $('#cb-why', m).value.trim(); if (w.length < 5) { $('#cb-e', m).textContent = 'Say why, so the log explains it.'; return false; } c.flag = ''; done(c.type === 'Broadcast' ? 'Pending review' : 'Live', `Block cleared. "${c.t}" ${c.type === 'Broadcast' ? 'moves to Pending review' : 'is live'}`, 'Cleared campaign block'); log('Cleared campaign block (reason)', c.t + ' · ' + w, 'Moderation'); } }] });
    if (a === 'hide') done('Hidden', `"${c.t}" is hidden from creators`, 'Hid campaign');
    if (a === 'unhide') done('Live', `"${c.t}" is visible again`, 'Unhid campaign');
    if (a === 'flag') modal({ title: 'Flag "' + esc(c.t) + '"', sub: 'Flagged campaigns stay live but the brand is asked to fix them within 48 hours.',
      body: field('Reason', `<select class="select" id="fl-r"><option>Health or medical claim</option><option>Alcohol or age-restricted</option><option>Banned industry</option><option>Misleading reward</option><option>Other</option></select>`) + field('Note to the brand', '<textarea class="textarea" id="fl-n" placeholder="What they need to change"></textarea>') + '<p class="adm-err" id="fl-e"></p>',
      foot: [{ l: 'Cancel' }, { l: 'Flag campaign', c: 'btn-danger', i: 'flag', fn: m => { const n = $('#fl-n', m).value.trim(); if (n.length < 5) { $('#fl-e', m).textContent = 'Tell the brand what to change.'; return false; } c.flag = $('#fl-r', m).value + ': ' + n; done('Flagged', `"${c.t}" flagged. ${br(c.bid).n} has been told`, 'Flagged campaign'); } }] });
  }
  function campOpen(c, api) {
    const b = br(c.bid);
    modal({ title: esc(c.t), sub: `${esc(b.n)} · ${c.type} · ${badge(c.st)}`, wide: true,
      body: `<div class="adm-camp-top"><div class="thumb wide"><img src="${IMG}${c.img}" alt=""></div><div class="stack">
        <dl class="adm-kv"><dt>Who can apply</dt><dd>${c.type === 'Broadcast' ? 'Everyone. Shows in every creator\'s Opportunities as "Open to all", with no area filter' : 'Only creators the brand invites (12 invited)'}</dd><dt>Reward</dt><dd>${money(c.reward)} per person</dd><dt>Applicants</dt><dd>${c.apps}</dd><dt>Ends</dt><dd>${c.ends}</dd></dl>
        ${c.flag ? `<div class="note" style="border-color:var(--red)"><i class="ph-duotone ph-flag" style="color:var(--red)"></i><span>${esc(c.flag)}</span></div>` : ''}</div></div>
        <div><p class="lbl">Brief</p><p class="small mt-8">Visit ${esc(b.n)}, try what's new and share it with your followers in a Reel or 3 Stories. Tag the brand and use #ad.</p></div>
        <div class="adm-camp-checks"><div><p class="lbl">Campaign check <span class="muted small">(runs when the brand submits)</span></p><div class="adm-checks mt-8">${CC_RULES.map(r => { const bad = c.st === 'Blocked: fix needed' && c.flag.startsWith(r[0].replace(/s$/, '')); return `<div class="${bad ? 'bad' : 'ok'}"><i class="ph-fill ph-${bad ? 'x-circle' : 'check-circle'}"></i><div>${r[0]}${bad ? `<small>${esc(c.flag)}</small>` : ''}</div></div>`; }).join('')}</div>
        ${c.st === 'Blocked: fix needed' ? '<p class="xs muted mt-8">The brand sees this reason on their campaign and can\'t launch until they edit it and it passes, or you clear the block.</p>' : ''}</div>
        <div><p class="lbl">Other AI checks</p><div class="adm-checks mt-8"><div class="${c.flag.includes('Alcohol') ? 'bad' : 'ok'}"><i class="ph-fill ph-${c.flag.includes('Alcohol') ? 'x-circle' : 'check-circle'}"></i><div>Not a banned or age-restricted industry</div></div><div class="${c.flag.includes('Health') ? 'bad' : 'ok'}"><i class="ph-fill ph-${c.flag.includes('Health') ? 'x-circle' : 'check-circle'}"></i><div>No health or money claims</div></div><div class="ok"><i class="ph-fill ph-check-circle"></i><div>Reward is clear and fair</div></div></div></div></div>`,
      foot: [{ l: 'Message brand', i: 'envelope-simple', fn: () => { setTimeout(() => compose(b.contact + ' · ' + b.n), 50); } }].concat(
        c.st === 'Hidden' ? [{ l: 'Unhide', perm: 'moderate', fn: () => campAct('unhide', c, api) }] : c.st === 'Ended' ? [] : [{ l: 'Hide', perm: 'moderate', fn: () => campAct('hide', c, api) }],
        c.st !== 'Flagged' && c.st !== 'Ended' && c.st !== 'Blocked: fix needed' ? [{ l: 'Flag', i: 'flag', perm: 'moderate', fn: () => { setTimeout(() => campAct('flag', c, api), 50); } }] : [],
        c.st === 'Blocked: fix needed' ? [{ l: 'Clear block', c: 'btn-primary', i: 'check', perm: 'moderate', fn: () => { setTimeout(() => campAct('clear', c, api), 50); } }] : [],
        c.st === 'Pending review' || c.st === 'Flagged' ? [{ l: 'Approve', c: 'btn-primary', i: 'check', perm: 'moderate', fn: () => campAct('approve', c, api) }] : []) });
  }
  const CC_RULES = [['Bad language', 'chat-centered-slash', 'Swearing, insults or hate speech in the title or brief.'], ['Contact details', 'address-book', 'Emails, phone numbers, @handles to contact them, or links that take the deal off Social Tap.'], ['Prohibited products', 'prohibit', 'Anything on the banned industries list in Settings, such as vapes, gambling or weight-loss pills.'], ['Misleading claims', 'warning-diamond', 'Health or money promises, "guaranteed" results or hidden costs.']];
  P.campaigns = () => head('Admin · Moderation', 'Campaigns &amp; <span class="pk">opportunities</span>', 'Every campaign, Invite or Broadcast. Broadcast campaigns need approval before every creator can see them.') + lkCamps() + `<section class="card adm-cc"><div class="card-head"><div><h2><i class="ph-duotone ph-shield-check"></i>Campaign check</h2><p>Runs on every campaign when the brand submits it. If it finds a problem, the campaign is blocked (<b>Blocked: fix needed</b>) and the brand sees the reason. It can't go live until they edit it and it passes, or an admin clears the block.</p></div><a class="link" href="../prompts/?open=pcc">Edit the prompt <i class="ph-bold ph-arrow-right"></i></a></div>
      <div class="adm-cc-grid">${CC_RULES.map(r => `<div><i class="ph-duotone ph-${r[1]}"></i><b>${r[0]}</b><small>${r[2]}</small></div>`).join('')}</div></section>` + '<div id="camps"></div>';
  P.campaigns.init = () => {
    const api = mount('camps', { noun: 'campaigns', title: 'Campaigns', search: 'Search campaigns or brands…', per: 10, rows: CAMPS, minw: 980,
      boxes: [{ l: 'Pending review', i: 'hourglass', c: 'amber', t: c => c.st === 'Pending review' }, { l: 'Blocked', i: 'shield-warning', c: '', t: c => c.st === 'Blocked: fix needed' }, { l: 'Flagged', i: 'flag', c: '', t: c => c.st === 'Flagged' }, { l: 'Live', i: 'broadcast', c: 'green', t: c => c.st === 'Live' }, { l: 'Hidden', i: 'eye-slash', c: 'ink', t: c => c.st === 'Hidden' }],
      tabs: [{ l: 'All', t: () => true }, { l: 'Invite', t: c => c.type === 'Invite' }, { l: 'Broadcast', t: c => c.type === 'Broadcast' }],
      filters: [{ l: 'Status', k: 'st', opts: ['Live', 'Pending review', 'Blocked: fix needed', 'Flagged', 'Hidden', 'Ended'] }, { l: 'Brand', k: c => br(c.bid).n }],
      cols: campCols(), open: campOpen });
    onActs(api, (a, c) => campAct(a, c, api));
  };

  /* ---------- Connected demo (ST1): notes and campaigns from app/assets/st-link.js, shared with Brand, Creator and Customer ---------- */
  const LK = window.stLink || null;
  const lkFeed = () => {
    const f = LK ? LK.feed('admin') : [];
    return `<section class="card adm-live" id="adm-live"><div class="card-head"><div><h2><i class="ph-duotone ph-lightning"></i>Live from the demo</h2><p>What brands, creators and customers just did in this browser, newest first.</p></div>${f.length ? `<span class="badge b-pink no-dot">${f.length} new</span>` : ''}</div>`
      + (f.length ? `<ul class="list">${f.map(n => `<li class="li"><div class="li-ic"><i class="ph-duotone ph-${/campaign/i.test(n.subj) ? 'megaphone-simple' : 'receipt'}"></i></div><div class="li-main"><b>${esc(n.subj)}</b><small>${esc(n.body)} · ${esc(n.at)}</small></div>${n.href ? `<a class="btn btn-xs btn-ghost" href="../../../${esc(n.href)}">Open</a>` : ''}</li>`).join('')}</ul>`
        : '<p class="small muted">Nothing yet. When a brand publishes a campaign or a customer buys or books through a creator\'s link, it shows here.</p>') + '</section>';
  };
  const lkCamps = () => {
    const cs = LK ? LK.camps().filter(c => !c.seed) : [];
    const st = { accepted: 'b-green', invited: 'b-amber', declined: 'b-red' }, stw = { accepted: 'Accepted', invited: 'Invited', declined: 'Declined' };
    return `<section class="card adm-live" id="adm-live-camps"><div class="card-head"><div><h2><i class="ph-duotone ph-lightning"></i>Published in the demo</h2><p>Campaigns brands have published in this browser, with the page each one is linked to and the creators invited.</p></div></div>`
      + (cs.length ? `<ul class="list">${cs.map(c => { const pg = c.page ? LK.page(c.page) : null; return `<li class="li" style="flex-wrap:wrap;row-gap:8px"><div class="li-ic"><i class="ph-duotone ph-megaphone-simple"></i></div><div class="li-main" style="flex:1 1 200px"><b>${esc(c.title)}</b><small>${esc(LK.BIZ[c.biz] || '')} · ${pg ? 'linked to ' + esc(pg.name) : 'not linked to a page yet'} · ${c.flat ? '£' + c.comm + ' per accepted enquiry' : c.comm ? c.comm + '% commission' : 'no commission'}</small></div><div class="row wrap" style="gap:6px">${(c.people || []).map(p => `<span class="badge ${st[p.st] || ''}">${esc(p.name)}: ${stw[p.st] || p.st}</span>`).join('') || '<span class="muted small">No creators invited</span>'}</div></li>`; }).join('')}</ul>`
        : '<p class="small muted">None yet. When a brand publishes a campaign in Create a campaign, it shows here.</p>') + '</section>';
  };

  /* ---------- Content ---------- */
  P.content = () => head('Admin · Moderation', 'Collaborations &amp; <span class="pk">content</span>', 'Everything creators have submitted, with the AI guideline check and the feedback between brand and creator.') + '<div id="content"></div>';
  P.content.init = () => {
    const api = mount('content', { noun: 'posts', title: 'Content', search: 'Search content, creators, brands…', per: 10, rows: CONTENT, minw: 960,
      boxes: [{ l: 'Reported', i: 'warning-octagon', c: '', t: x => x.st === 'Reported' }, { l: 'Failed AI check', i: 'sparkle', c: 'amber', t: x => x.score < 70 }, { l: 'Awaiting brand', i: 'hourglass', c: 'blue', t: x => x.st === 'Awaiting brand' }],
      filters: [{ l: 'Status', k: 'st', opts: ['Awaiting brand', 'Approved', 'Changes requested', 'Reported', 'Removed'] }, { l: 'Type', k: 'type' }, { l: 'Brand', k: x => br(x.bid).n }],
      cols: [{ h: 'Content', f: x => `<span class="who"><img class="adm-thumb" src="${IMG}${x.img}" alt=""><span><b>${esc(x.t)}</b><span class="adm-sub">${x.type}</span></span></span>`, csv: x => x.t },
        { h: 'Creator → Brand', f: x => `${crLink(cr(x.cid))} <i class="ph-bold ph-arrow-right muted"></i> ${esc(br(x.bid).n)}` }, { h: 'Campaign', f: x => esc(CAMPS.find(c => c.id === x.kid).t) },
        { h: 'AI guideline check', f: x => scoreCell(x.score) + (x.issues.length ? `<span class="adm-sub">${x.issues.length} issue${x.issues.length > 1 ? 's' : ''}</span>` : '<span class="adm-sub">No issues</span>'), csv: x => x.score + '% ' + x.issues.join('; ') },
        { h: 'Submitted', f: x => x.at }, { h: 'Status', f: x => badge(x.st), csv: x => x.st }, { h: '', noexp: 1, cls: 'r', f: () => acts(xbtn('Review', 'review', 'btn-soft')) }],
      open: (x, a) => openC(x, a) });
    onActs(api, (a, x) => { if (a === 'review') openC(x, api); });
    function openC(x, a) {
      const c = cr(x.cid), b = br(x.bid);
      const th = LS.get('st-adm-th-' + x.id, null) || [[b.contact + ' (' + b.n + ')', 'them', x.st === 'Changes requested' ? 'Please add #ad at the start of the caption and show the promo code on screen.' : 'Looks great, thanks!', x.at + ', 10:20'], [c.n, 'me', x.st === 'Changes requested' ? 'No problem, I\'ll send a new version tonight.' : 'Thank you!', x.at + ', 11:02']];
      modal({ title: esc(x.t), sub: `${crLink(c)} for ${esc(b.n)} · ${x.type} · ${badge(x.st)}`, wide: true,
        body: `<div class="grid g-2" style="gap:18px"><div class="thumb tall"><img src="${IMG}${x.img}" alt=""></div><div class="stack">
          <div class="row" style="gap:14px"><div class="adm-ring" style="--p:${x.score}"><b>${x.score}%</b></div><div><b class="strong">AI guideline check</b><p class="small muted">Brand guidelines + UK ad rules ("Guideline check" prompt v5)</p></div></div>
          <div class="adm-checks">${['#ad or "Paid partnership" label', 'Brand tagged', 'No health or money claims', 'Alcohol and age rules', 'Logo and brand name right'].map(chk => { const bad = x.issues.find(i => (chk.includes('#ad') && i.includes('#ad')) || (chk.includes('health') && i.includes('Health')) || (chk.includes('Alcohol') && (i.includes('Drink') || i.includes('18'))) || (chk.includes('tagged') && i.includes('Tag')) || (chk.includes('Logo') && i.includes('Logo'))); return `<div class="${bad ? 'bad' : 'ok'}"><i class="ph-fill ph-${bad ? 'x-circle' : 'check-circle'}"></i><div>${chk}${bad ? `<small>${esc(bad)}</small>` : ''}</div></div>`; }).join('')}
          ${x.issues.filter(i => !/#ad|Health|Drink|18|Tag|Logo/.test(i)).map(i => `<div class="warn"><i class="ph-fill ph-warning-circle"></i><div>${esc(i)}</div></div>`).join('')}</div></div></div>
          <div><p class="lbl">Feedback between brand and creator</p><div class="mt-8">${thread(th)}</div></div>`,
        foot: [{ l: 'Message both', i: 'envelope-simple', fn: () => { setTimeout(() => compose(c.n + ', ' + b.contact), 50); } }, ...(x.st !== 'Removed' ? [{ l: 'Remove content', c: 'btn-ghost', i: 'trash', perm: 'moderate', fn: () => { save('content', x, { st: 'Removed' }); a.refresh(x); toast('Content removed. Both sides have been told'); log('Removed content', x.t, 'Moderation'); } }] : []), ...(x.st === 'Reported' ? [{ l: 'Mark reviewed, keep it', c: 'btn-primary', i: 'check', perm: 'moderate', fn: () => { save('content', x, { st: 'Approved' }); a.refresh(x); toast('Marked as reviewed'); log('Reviewed report', x.t, 'Moderation'); } }] : [])] });
    }
  };

  /* ---------- Disputes ---------- */
  P.disputes = () => head('Admin · Support', 'Disputes', 'Disagreements between brands and creators. The payment is held until the dispute is resolved.') + '<div id="disputes"></div>';
  P.disputes.init = () => {
    const api = mount('disputes', { noun: 'disputes', title: 'Disputes', search: 'Search disputes, brands, creators…', per: 10, rows: DISPUTES, minw: 940,
      boxes: [{ l: 'New disputes', i: 'sparkle', c: '', t: d => d.st === 'New' }, { l: 'Response needed', i: 'arrow-bend-up-left', c: 'amber', t: d => d.st === 'Response needed' }, { l: 'Pending replies', i: 'hourglass', c: 'blue', t: d => d.st === 'Pending reply' }, { l: 'Completed', i: 'check-circle', c: 'green', t: d => !dispOpen(d) }],
      tabs: [{ l: 'All', t: () => true }, { l: 'Open', t: dispOpen }, { l: 'Assigned to me', t: d => d.as === ME && dispOpen(d) }],
      filters: [{ l: 'Reason', k: 'reason' }, { l: 'Assigned', k: d => d.as ? tm(d.as).n : 'Unassigned' }],
      cols: [{ h: 'ID', f: d => `<b>${d.id}</b>` }, { h: 'Brand vs creator', f: d => `<b>${esc(br(d.bid).n)}</b><span class="adm-sub">vs ${crLink(cr(d.cid))}</span>`, csv: d => br(d.bid).n + ' vs ' + cr(d.cid).n }, { h: 'Reason', f: d => esc(d.reason) }, { h: 'Amount held', f: d => money(d.amt) }, { h: 'Opened', f: d => d.at }, { h: 'Assigned', f: d => who(d.as), csv: d => d.as ? tm(d.as).n : '' }, { h: 'Status', f: d => badge(d.st) + ((d.props || []).some(p => p.st === 'Open') && dispOpen(d) ? '<span class="adm-sub">Proposal waiting</span>' : ''), csv: d => d.st }, { h: '', noexp: 1, cls: 'r', f: () => acts(xbtn('Open', 'open', 'btn-soft')) }],
      open: (d, a) => openD(d, a) });
    onActs(api, (a, d) => { if (a === 'open') openD(d, api); });
    function openD(d, a) {
      const b = br(d.bid), c = cr(d.cid), k3 = CAMPS.find(x => x.id === d.kid), open = dispOpen(d);
      const th = d.thread.length > 1 || d.collab ? d.thread : d.thread.concat([[d.thread[0][0].includes(c.n) ? b.contact + ' (' + b.n + ')' : c.n, 'them', d.thread[0][0].includes(c.n) ? 'We followed the brief. We\'re happy to talk it through.' : 'I did what was agreed in the chat.', d.at + ', 14:10']]);
      if (d.st === 'Cancelled') return modal({ title: `${d.id}: ${esc(d.reason)}`, sub: `${esc(b.n)} vs ${crLink(c)} · ${esc(k3 ? k3.t : '')} · ${badge(d.st)}`, wide: true, body: '<div class="note"><i class="ph-duotone ph-info"></i><span>The person who raised this dispute cancelled it. Their messages are open again and the money follows the normal steps.</span></div>' + thread(d.thread), foot: [{ l: 'Close' }] });
      const props = d.props || (d.props = []);
      const split = amt => `${money(amt)} to ${esc(c.n)}${amt < d.amt ? `, ${money(d.amt - amt)} back to ${esc(b.n)}` : ''}`;
      const propHtml = `<div><p class="lbl">Proposals made through Social Tap</p>${props.length ? `<div class="adm-props mt-8">${props.map(p => `<div class="adm-prop"><div><b>${p.from === 'Brand' ? esc(b.n) + ' proposes ' + split(p.amt) : esc(c.n) + ' asks for ' + money(p.amt) + (p.amt < d.amt ? ', ' + money(d.amt - p.amt) + ' back to ' + esc(b.n) : ' (the full amount)')}</b><small>"${esc(p.note)}" · ${esc(p.at)}</small></div>${p.st === 'Open' && open ? `<div class="row" data-perm="disputes"><button type="button" class="btn btn-xs btn-ghost" data-prop-no="${p.id}">Reject</button><button type="button" class="btn btn-xs btn-primary" data-prop-ok="${p.id}">Accept</button></div>` : badge(p.st)}</div>`).join('')}</div>` : '<p class="xs muted mt-8">None yet. Either side can propose an amount from the dispute on their collaboration page. You accept or reject it here.</p>'}</div>`;
      const lock = open ? `<div class="note"><i class="ph-duotone ph-lock-simple"></i><span>Direct messages between ${esc(b.n)} and ${esc(c.n)} on "${esc(k3 ? k3.t : 'this campaign')}" are locked while this dispute is open. Both sides see a notice and talk to Social Tap here instead.</span></div>` : '';
      modal({ title: `${d.id}: ${esc(d.reason)}`, sub: `${esc(b.n)} vs ${crLink(c)} · ${esc(k3 ? k3.t : '')} · ${money(d.amt)} held · ${badge(d.st)}`, wide: true,
        body: lock + thread(th) + propHtml + `<div class="grid g-2" style="gap:14px">${field('Assign to', `<select class="select" id="dp-as" data-perm="disputes">${teamOpts(d.as, true)}</select>`)}${field('Status', `<select class="select" id="dp-st" data-perm="disputes">${['New', 'Response needed', 'Pending reply', 'Resolved'].map(s => `<option ${s === d.st ? 'selected' : ''}>${s}</option>`).join('')}</select>`)}</div>`
          + `<div data-perm="disputes"><p class="lbl">Message</p><div class="adm-seg mt-8" id="dp-to" role="radiogroup" aria-label="Send the message to"><button type="button" role="radio" aria-checked="true" class="is-on" data-to="both"><i class="ph-bold ph-users"></i>Both sides</button><button type="button" role="radio" aria-checked="false" data-to="brand"><i class="ph-bold ph-storefront"></i>${esc(b.n)} only</button><button type="button" role="radio" aria-checked="false" data-to="creator"><i class="ph-bold ph-user"></i>${esc(c.n)} only</button></div>
            <textarea class="textarea mt-8" id="dp-r" aria-label="Message" placeholder="e.g. Thanks both. Please share the original brief and the posted link."></textarea>
            <p class="lbl mt-16">Resolve</p><div class="grid g-4 adm-dp-out mt-8" style="gap:10px" data-single id="dp-out"><div class="opt opt-sm" data-o="creator"><i class="ph-duotone ph-user"></i><b>Pay the creator</b></div><div class="opt opt-sm" data-o="brand"><i class="ph-duotone ph-storefront"></i><b>Refund the brand</b></div><div class="opt opt-sm" data-o="split"><i class="ph-duotone ph-scales"></i><b>Split 50 / 50</b></div><div class="opt opt-sm" data-o="custom"><i class="ph-duotone ph-currency-gbp"></i><b>Offer a custom amount</b></div></div>
            <div class="grid g-2 mt-12" id="dp-custom" style="gap:14px" hidden>${field('To ' + esc(c.n) + ' (£)', `<input class="input" id="dp-amt" inputmode="decimal" placeholder="e.g. ${Math.round(d.amt * .6)}">`, 'Between £0.00 and ' + money(d.amt))}<div><p class="lbl">Back to ${esc(b.n)}</p><p class="stat-val mt-8" id="dp-back">—</p></div></div>
            <p class="xs muted mt-8">Money moves automatically when you resolve: the payout or refund goes out the same day.</p><p class="adm-err" id="dp-e"></p></div>`,
        after: m => {
          $('#dp-as', m).onchange = e => { save('dispute', d, { as: e.target.value }); syncCD(d); a.refresh(d); toast(e.target.value ? 'Assigned to ' + tm(e.target.value).n : 'Unassigned'); log('Assigned dispute', d.id + ' → ' + (e.target.value ? tm(e.target.value).n : 'Unassigned'), 'Disputes'); };
          $('#dp-st', m).onchange = e => { save('dispute', d, { st: e.target.value }); syncCD(d); a.refresh(d); toast(d.id + ' is now ' + e.target.value); };
          $('#dp-to', m).addEventListener('click', e => { const t = e.target.closest('[data-to]'); if (!t) return; $$('#dp-to [data-to]', m).forEach(x => { x.classList.toggle('is-on', x === t); x.setAttribute('aria-checked', String(x === t)); }); $('#dp-r', m).placeholder = t.dataset.to === 'both' ? 'Write to both sides' : 'Only ' + (t.dataset.to === 'brand' ? b.n : c.n) + ' will see this'; });
          $('#dp-out', m).addEventListener('click', () => setTimeout(() => { const o = $('#dp-out .opt.is-on', m); $('#dp-custom', m).hidden = !(o && o.dataset.o === 'custom'); }, 0));
          $('#dp-amt', m).oninput = e => { const v = parseFloat(e.target.value); $('#dp-back', m).textContent = v >= 0 && v <= d.amt ? money(Math.round((d.amt - v) * 100) / 100) : '—'; if (v >= 0 && v <= d.amt) $('#dp-e', m).textContent = ''; };
          m.addEventListener('click', e => {
            const ok = e.target.closest('[data-prop-ok]'), no = e.target.closest('[data-prop-no]');
            if (!ok && !no) return;
            const p = props.find(x => x.id === (ok || no).dataset[ok ? 'propOk' : 'propNo']);
            const close = () => { const x = $('[data-close]', m); if (x) x.click(); };
            if (ok) { p.st = 'Accepted'; resolve(p.amt, `${p.from}'s proposal accepted: ` + split(p.amt).replace(/<[^>]+>/g, '')); close(); }
            else { p.st = 'Rejected'; d.thread = th.concat([[BY + ' → both sides', 'me', `We've looked at the proposal from ${p.from === 'Brand' ? b.n : c.n} (${money(p.amt)} to ${c.n}) and can't accept it as it stands. Either of you can send a new proposal.`, now()]]); save('dispute', d, { props, thread: d.thread, st: 'Pending reply' }); syncCD(d); a.refresh(d); toast('Proposal rejected. Both sides have been told'); log('Rejected dispute proposal', d.id + ' · ' + p.from + ' ' + money(p.amt), 'Disputes'); close(); setTimeout(() => openD(d, a), 80); }
          });
        },
        foot: [{ l: 'Close' }, { l: 'Send message', i: 'paper-plane-tilt', perm: 'disputes', fn: m => { const r = $('#dp-r', m).value.trim(); if (!r) { $('#dp-e', m).textContent = 'Write a message first.'; return false; } const to = $('#dp-to .is-on', m).dataset.to, toN = to === 'both' ? 'both sides' : to === 'brand' ? b.n : c.n; d.thread = th.concat([[BY + ' → ' + toN, 'me', r, now()]]); save('dispute', d, { st: d.st === 'Resolved' ? 'Resolved' : 'Pending reply', thread: d.thread, as: d.as || ME }); syncCD(d); a.refresh(d); toast('Message sent to ' + toN); log('Messaged in dispute', d.id + ' → ' + toN, 'Disputes'); } },
          { l: 'Resolve dispute', c: 'btn-primary', i: 'check', perm: 'disputes', fn: m => {
            const o = $('#dp-out .opt.is-on', m); if (!o) { $('#dp-e', m).textContent = 'Choose how to resolve it.'; return false; }
            let toC = { creator: d.amt, brand: 0, split: d.amt / 2 }[o.dataset.o];
            if (o.dataset.o === 'custom') { toC = parseFloat($('#dp-amt', m).value); if (!(toC >= 0) || toC > d.amt) { $('#dp-e', m).textContent = `Enter an amount between £0.00 and ${money(d.amt)}.`; return false; } toC = Math.round(toC * 100) / 100; }
            resolve(toC, { creator: `${money(d.amt)} paid to ${c.n}`, brand: `${money(d.amt)} refunded to ${b.n}`, split: `${money(d.amt / 2)} each to ${c.n} and ${b.n}`, custom: 'Custom amount: ' + split(toC).replace(/<[^>]+>/g, '') }[o.dataset.o]);
          } }] });
      // pay the creator toC, refund the rest to the brand; both rows show in Payments
      function resolve(toC, t) {
        const toB = Math.round((d.amt - toC) * 100) / 100;
        d.toC = toC; d.toB = toB; save('dispute', d, { st: 'Resolved', as: d.as || ME, props }); syncCD(d); a.refresh(d); toast('Resolved: ' + t);
        if (toC > 0) LS.set('st-adm-dpay', [{ id: 'PO-' + (5530 + LS.get('st-adm-dpay', []).length), cid: d.cid, d: 'Dispute ' + d.id + ': ' + d.reason, amt: toC, at: 'Today', st: 'Scheduled', why: 'Paid out from the held money' }].concat(LS.get('st-adm-dpay', [])));
        if (toB > 0) LS.set('st-adm-refunds', [{ id: 'RF-' + (211 + LS.get('st-adm-refunds', []).length), bid: d.bid, tx: d.id, amt: toB, why: 'Dispute ' + d.id + ' outcome', by: ME, at: 'Today', st: 'Pending' }].concat(LS.get('st-adm-refunds', [])));
        log('Resolved dispute', d.id + ' · ' + t, 'Disputes');
      }
    }
  };

  /* ---------- Payments ---------- */
  P.payments = () => head('Admin · Finance', 'Payments', 'Brand payments in, creator payouts out, platform fees and refunds.', '<button class="btn btn-primary" data-perm="money" id="rf-new"><i class="ph-bold ph-arrow-counter-clockwise"></i>Issue a refund</button>')
    + `<section class="grid g-4">
      <div class="stat adm-go"><i class="ph-bold ph-arrow-right adm-go-i" aria-hidden="true"></i><div class="stat-ic green"><i class="ph-duotone ph-wallet"></i></div><div><div class="stat-label"><a class="adm-go-a" href="#transactions">Brand payments (Dec)</a></div><div class="stat-val">${money(TX.filter(t => t.st !== 'Refunded').reduce((s, t) => s + t.amt, 0))}</div><div class="stat-foot">${TX.length} transactions</div></div></div>
      <div class="stat adm-go"><i class="ph-bold ph-arrow-right adm-go-i" aria-hidden="true"></i><div class="stat-ic "><i class="ph-duotone ph-coins"></i></div><div><div class="stat-label"><a class="adm-go-a" href="#payouts">Creator payouts sent</a></div><div class="stat-val">${money(PAYOUTS.filter(p => p.st === 'Paid').reduce((s, p) => s + p.amt, 0))}</div><div class="stat-foot">${PAYOUTS.filter(p => p.st === 'Scheduled').length} scheduled</div></div></div>
      <div class="stat adm-go"><i class="ph-bold ph-arrow-right adm-go-i" aria-hidden="true"></i><div class="stat-ic purple"><i class="ph-duotone ph-percent"></i></div><div><div class="stat-label"><a class="adm-go-a" href="#fees">Platform fees</a></div><div class="stat-val">${money(FEES.reduce((s, f) => s + f.amt, 0))}</div><div class="stat-foot">10% of creator fees + plans</div></div></div>
      <div class="stat adm-go"><i class="ph-bold ph-arrow-right adm-go-i" aria-hidden="true"></i><div class="stat-ic amber"><i class="ph-duotone ph-arrow-counter-clockwise"></i></div><div><div class="stat-label"><a class="adm-go-a" href="#refunds">Refunds</a></div><div class="stat-val" id="rf-total">${money(REFUNDS.reduce((s, r) => s + r.amt, 0))}</div><div class="stat-foot">${REFUNDS.length} this period</div></div></div></section>
      <div class="tabs" data-tabs="pay" role="tablist"><button class="tab is-active" data-tab="transactions">Brand transactions</button><button class="tab" data-tab="payouts">Creator payouts <span class="n">${PAYOUTS.filter(p => p.st === 'Failed').length} failed</span></button><button class="tab" data-tab="fees">Fees</button><button class="tab" data-tab="refunds">Refunds</button></div>
      <div data-pane-of="pay" data-pane="transactions"><div id="pay-tx"></div></div>
      <div data-pane-of="pay" data-pane="payouts" hidden><p class="note mb"><i class="ph-duotone ph-info"></i><span>Payouts are automatic: they go out 7 days after the brand approves the content, so there's no "Mark as paid". If one fails, the creator is asked to fix their bank details and it retries the next night. You can also press "Retry payout" to retry it straight away.</span></p><div id="pay-po" class="mt-16"></div></div>
      <div data-pane-of="pay" data-pane="fees" hidden><div id="pay-fee"></div></div>
      <div data-pane-of="pay" data-pane="refunds" hidden><div id="pay-rf"></div></div>`;
  P.payments.init = () => {
    // every row opens its details, and the boxes at the top open their tab (QA A-068)
    const goTab = k => { const t = $(`[data-tabs="pay"] [data-tab="${k}"]`); if (t) t.click(); };
    $$('.adm-go-a[href^="#"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const k = a.getAttribute('href').slice(1); goTab(k); history.replaceState(null, '', '#' + k); $('[data-tabs="pay"]').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }));
    const kv = rows => `<dl class="adm-kv is-pairs">${rows.filter(Boolean).map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl>`;
    const ref = id => TX.some(t => t.id === id) ? `<button type="button" class="link" data-pay-tx="${id}">${id}</button>` : id;
    const refs = m => $$('[data-pay-tx]', m).forEach(b => { b.onclick = () => payTx(TX.find(t => t.id === b.dataset.payTx)); });
    const brand = id => `<a class="link" href="../brand/?id=${id}">${esc(br(id).n)}</a>`;
    const method = t => t.d.includes('Plan') ? 'Direct Debit' : 'Card';
    function payTx(t) {
      const fee = FEES.find(f => f.tx === t.id), rs = REFUNDS.filter(r => r.tx === t.id), back = rs.reduce((x, r) => x + r.amt, 0), [what, kind] = t.d.split(' · ');
      modal({ title: `Transaction ${t.id}`, sub: `${badge(t.st)}`, wide: true,
        body: kv([['Amount', `<b>${money(t.amt)}</b>`], ['Date', t.at], ['Brand', brand(t.bid)], ['Paid by', method(t)], ['What for', esc(what)], kind && ['Type', esc(kind[0].toUpperCase() + kind.slice(1))], ['Platform fee', fee ? `${money(fee.amt)} (${fee.id})` : '—'], ['Refunded', back ? money(back) : 'Nothing refunded']])
          + (rs.length ? `<h3 class="adm-ph">Refunds</h3><ul class="list">${rs.map(r => `<li class="li"><div class="li-main"><b>${r.id} · ${money(r.amt)}</b><small>${esc(r.why)} · ${r.at}</small></div>${badge(r.st)}</li>`).join('')}</ul>` : ''),
        foot: [t.st === 'Paid' && back < t.amt ? { l: 'Issue a refund', i: 'arrow-counter-clockwise', perm: 'money', fn: () => { $('#rf-new').click(); $('#rf-tx').value = t.id; return false; } } : null, { l: 'Close', c: 'btn-primary' }].filter(Boolean) });
    }
    function payPo(p) {
      const retry = p.st === 'Failed';
      modal({ title: `Payout ${p.id}`, sub: badge(p.st), wide: true,
        body: kv([['Amount', `<b>${money(p.amt)}</b>`], [p.st === 'Paid' ? 'Paid on' : 'Pays on', p.at], ['Creator', `<a class="link" href="../creator/?id=${p.cid}">${esc(cr(p.cid).n)}</a>`], ['For', esc(p.d)], ['Sent to', 'Bank account'], ['How', 'Automatic, 7 days after approval']]) + (p.why ? `<p class="note mt-16"><i class="ph-duotone ph-info"></i><span>${esc(p.why)}</span></p>` : ''),
        foot: [retry ? { l: 'Retry payout', i: 'arrow-clockwise', perm: 'money', fn: () => { const b = $(`#pay-po tr[data-id="${p.id}"] [data-act="retry"]`); if (b) b.click(); } } : null, { l: 'Close', c: 'btn-primary' }].filter(Boolean) });
    }
    function payFee(f) { modal({ title: `Fee ${f.id}`, wide: true, body: kv([['Fee', `<b>${money(f.amt)}</b>`], ['Date', f.at], ['Brand', brand(f.bid)], ['Kind', f.kind], ['Rate', f.rate], ['From transaction', ref(f.tx)]]), foot: [{ l: 'Close', c: 'btn-primary' }], after: refs }); }
    function payRf(r) { modal({ title: `Refund ${r.id}`, sub: badge(r.st), wide: true, body: kv([['Amount', `<b>${money(r.amt)}</b>`], ['Date', r.at], ['Brand', brand(r.bid)], ['Transaction', ref(r.tx)], ['Reason', esc(r.why)], ['Issued by', esc(tm(r.by).n)]]), foot: [{ l: 'Close', c: 'btn-primary' }], after: refs }); }
    const tx = mount('pay-tx', { noun: 'transactions', title: 'Brand transactions', search: 'Search transactions…', rows: TX, filters: [{ l: 'Status', k: 'st', opts: ['Paid', 'Pending', 'Refunded'] }, { l: 'Brand', k: t => br(t.bid).n }],
      open: payTx,
      cols: [{ h: 'ID', f: t => `<button type="button" class="link adm-id" data-act="view" aria-label="View ${t.id}">${t.id}</button>` }, { h: 'Brand', f: t => esc(br(t.bid).n) }, { h: 'What for', f: t => esc(t.d) }, { h: 'Amount', f: t => `<span class="num">${money(t.amt)}</span>` }, { h: 'Method', f: t => t.d.includes('Plan') ? 'Direct Debit' : 'Card' }, { h: 'Date', f: t => t.at }, { h: 'Status', f: t => badge(t.st), csv: t => t.st }] });
    const po = mount('pay-po', { noun: 'payouts', title: 'Creator payouts', search: 'Search payouts, creators…', rows: PAYOUTS, filters: [{ l: 'Status', k: 'st', opts: ['Scheduled', 'Paid', 'Failed', 'On hold'] }],
      boxes: [{ l: 'Scheduled', i: 'calendar-check', c: 'blue', t: p => p.st === 'Scheduled' }, { l: 'Paid', i: 'check-circle', c: 'green', t: p => p.st === 'Paid' }, { l: 'Failed', i: 'warning-circle', c: '', t: p => p.st === 'Failed' }],
      open: payPo,
      cols: [{ h: 'ID', f: p => `<button type="button" class="link adm-id" data-act="view" aria-label="View ${p.id}">${p.id}</button>` }, { h: 'Creator', f: p => creatorCell(cr(p.cid)), csv: p => cr(p.cid).n }, { h: 'For', f: p => esc(p.d) }, { h: 'Amount', f: p => `<span class="num">${money(p.amt)}</span>` }, { h: 'Pays on', f: p => p.at }, { h: 'Status', f: p => badge(p.st) + (p.why ? `<span class="adm-sub" style="max-width:220px">${esc(p.why)}</span>` : ''), csv: p => p.st + (p.why ? ' (' + p.why + ')' : '') },
        { h: '', noexp: 1, cls: 'r', f: p => p.st === 'Failed' ? acts(xbtn('Retry payout', 'retry', 'btn-soft', 'money')) : '' }] });
    onActs(po, (a, p) => { if (a === 'retry') { save('payout', p, { st: 'Scheduled', at: 'Tonight', why: 'Retrying tonight with the updated bank details' }); po.refresh(p); toast(`${p.id} will retry tonight (${money(p.amt)} to ${cr(p.cid).n})`); log('Retried payout', p.id + ' · ' + cr(p.cid).n, 'Payments'); } });
    const fe = mount('pay-fee', { noun: 'fees', title: 'Fees', search: 'Search fees…', rows: FEES, filters: [{ l: 'Kind', k: 'kind' }],
      open: payFee,
      cols: [{ h: 'ID', f: f => `<button type="button" class="link adm-id" data-act="view" aria-label="View ${f.id}">${f.id}</button>` }, { h: 'From', f: f => f.tx }, { h: 'Brand', f: f => esc(br(f.bid).n) }, { h: 'Kind', f: f => f.kind }, { h: 'Rate', f: f => f.rate }, { h: 'Fee', f: f => `<span class="num">${money(f.amt)}</span>` }, { h: 'Date', f: f => f.at }] });
    const rf = mount('pay-rf', { noun: 'refunds', title: 'Refunds', search: 'Search refunds…', rows: REFUNDS, filters: [{ l: 'Status', k: 'st', opts: ['Processed', 'Pending'] }],
      open: payRf,
      cols: [{ h: 'ID', f: r => `<button type="button" class="link adm-id" data-act="view" aria-label="View ${r.id}">${r.id}</button>` }, { h: 'Brand', f: r => esc(br(r.bid).n) }, { h: 'Transaction', f: r => r.tx }, { h: 'Amount', f: r => `<span class="num">${money(r.amt)}</span>` }, { h: 'Reason', f: r => esc(r.why) }, { h: 'By', f: r => who(r.by), csv: r => tm(r.by).n }, { h: 'Date', f: r => r.at }, { h: 'Status', f: r => badge(r.st), csv: r => r.st }] });
    [[tx, payTx], [po, payPo], [fe, payFee], [rf, payRf]].forEach(([api, fn]) => onActs(api, (a, r) => { if (a === 'view') fn(r); }));
    const refunded = t => REFUNDS.filter(r => r.tx === t.id).reduce((x, r) => x + r.amt, 0), left = t => Math.max(0, t.amt - refunded(t));
    $('#rf-new').onclick = () => modal({ title: 'Issue a refund', sub: 'The money goes back to the brand\'s card automatically, usually in 3–5 working days.',
      body: `<div class="grid g-2" style="gap:14px">${field('Transaction', `<select class="select" id="rf-tx">${TX.filter(t => t.st === 'Paid' && left(t) > 0).map(t => `<option value="${t.id}">${t.id} · ${esc(br(t.bid).n)} · ${money(t.amt)}${refunded(t) ? ` (${money(left(t))} left)` : ''}</option>`).join('')}</select>`)}${field('Amount (£)', '<input class="input" id="rf-amt" inputmode="decimal" placeholder="e.g. 50">', 'Up to what\'s left on the transaction')}</div>` + field('Reason', '<textarea class="textarea" id="rf-why" placeholder="e.g. Creator didn\'t post. Agreed in dispute D-1041"></textarea>') + '<p class="adm-err" id="rf-e"></p>',
      foot: [{ l: 'Cancel' }, { l: 'Issue refund', c: 'btn-primary', i: 'arrow-counter-clockwise', fn: m => {
        const t = TX.find(x => x.id === $('#rf-tx', m).value), amt = parseFloat($('#rf-amt', m).value), why = $('#rf-why', m).value.trim();
        if (left(t) <= 0) { $('#rf-e', m).textContent = `${t.id} has already been refunded in full.`; return false; }
        if (!(amt >= 1) || amt > left(t)) { $('#rf-e', m).textContent = `Enter an amount between £1.00 and ${money(left(t))}.`; return false; }
        if (why.length < 5) { $('#rf-e', m).textContent = 'Add a reason.'; return false; }
        const r = { id: 'RF-' + (211 + LS.get('st-adm-refunds', []).length), bid: t.bid, tx: t.id, amt, why, by: ME, at: 'Today', st: 'Pending' };
        LS.set('st-adm-refunds', [r].concat(LS.get('st-adm-refunds', []))); rf.add(r);
        $('#rf-total').textContent = money(REFUNDS.reduce((s, x) => s + x.amt, 0));
        const tab = $('[data-tabs="pay"] [data-tab="refunds"]'); if (tab) tab.click();
        toast(`Refund of ${money(amt)} to ${br(t.bid).n} is on its way`); log('Issued refund', `${r.id} · ${br(t.bid).n} (${money(amt)})`, 'Payments');
      } }] });
  };

  /* ---------- Tickets ---------- */
  P.tickets = () => head('Admin · Support', 'Tickets', 'Help requests from brands and creators.') + '<div id="tickets"></div>';
  P.tickets.init = () => {
    const api = mount('tickets', { noun: 'tickets', title: 'Tickets', search: 'Search tickets, people…', per: 10, rows: TICKETS, minw: 960,
      boxes: [{ l: 'New', i: 'sparkle', c: '', t: t => t.st === 'New' }, { l: 'In progress', i: 'spinner-gap', c: 'blue', t: t => t.st === 'In progress' || t.st === 'Waiting' }, { l: 'Overdue', i: 'alarm', c: 'amber', t: t => t.late && openT(t) }, { l: 'Response needed', i: 'arrow-bend-up-left', c: 'purple', t: respT }],
      tabs: [{ l: 'All', t: () => true }, { l: 'Assigned to me', t: t => t.as === ME }],
      filters: [{ l: 'Priority', k: 'pri', opts: ['High', 'Medium', 'Low'] }, { l: 'Type', k: 'type' }, { l: 'Status', k: 'st', opts: ['New', 'In progress', 'Waiting', 'Resolved'] }],
      cols: [{ h: 'ID', f: t => `<b>${t.id}</b>` }, { h: 'Subject', f: t => `<b>${esc(t.t)}</b><span class="adm-sub">${esc(fromName(t.from))} · ${fromKind(t.from)}</span>`, csv: t => t.t + ' (' + fromName(t.from) + ')' }, { h: 'Type', f: t => t.type }, { h: 'Priority', f: t => sevDot(t.pri), csv: t => t.pri }, { h: 'Assigned', f: t => who(t.as), csv: t => t.as ? tm(t.as).n : '' }, { h: 'Due', f: t => t.due + (t.late && openT(t) ? '<span class="adm-sub" style="color:var(--red);font-weight:700">Overdue</span>' : '') }, { h: 'Status', f: t => badge(t.st), csv: t => t.st }, { h: '', noexp: 1, cls: 'r', f: () => acts(xbtn('Open', 'open', 'btn-soft')) }],
      open: (t, a) => openTk(t, a) });
    onActs(api, (a, t) => { if (a === 'open') openTk(t, api); });
    function openTk(t, a) {
      modal({ title: `${t.id}: ${esc(t.t)}`, sub: `${fromKind(t.from)}: <a class="link" href="${fromLink(t.from)}">${esc(fromName(t.from))}</a> · ${t.type} · ${t.pri} priority · opened ${t.at}`, wide: true,
        body: thread(t.thread) + `<div class="grid g-2" style="gap:14px">${field('Assign to', `<select class="select" id="tk-as">${teamOpts(t.as, true)}</select>`)}${field('Status', `<select class="select" id="tk-st">${['New', 'In progress', 'Waiting', 'Resolved'].map(s => `<option ${s === t.st ? 'selected' : ''}>${s}</option>`).join('')}</select>`)}</div>`
          + field('Reply', '<textarea class="textarea" id="tk-r" placeholder="Write a reply"></textarea>') + '<div class="row wrap"><button type="button" class="btn btn-sm btn-soft" id="tk-ai"><i class="ph-bold ph-sparkle"></i>AI draft a reply</button><span class="xs muted">Prototype: the AI is a mock.</span></div><p class="adm-err" id="tk-e"></p>',
        after: m => {
          $('#tk-as', m).onchange = e => { save('ticket', t, { as: e.target.value }); a.refresh(t); toast(e.target.value ? 'Assigned to ' + tm(e.target.value).n : 'Unassigned'); log('Assigned ticket', t.id + ' → ' + (e.target.value ? tm(e.target.value).n : 'Unassigned'), 'Support'); };
          $('#tk-st', m).onchange = e => { save('ticket', t, { st: e.target.value }); a.refresh(t); toast(t.id + ' is now ' + e.target.value); if (e.target.value === 'Resolved') log('Resolved ticket', t.id, 'Support'); };
          $('#tk-ai', m).onclick = () => { $('#tk-r', m).value = `Hi ${fromName(t.from).split(' ')[0]}, thanks for getting in touch. ${t.type === 'Payments' ? 'I\'ve checked your payout and it will retry tonight once your bank details are updated in Settings → Payments.' : t.type === 'Technical' ? 'Could you try logging out and in again, then reconnecting? If it still fails, send me a screenshot of the error.' : 'I\'m looking into this now and will update you by the end of today.'}\n\n${FIRST}, Social Tap`; };
        },
        foot: [{ l: 'Close' }, { l: 'Send reply', c: 'btn-primary', i: 'paper-plane-tilt', fn: m => { const r = $('#tk-r', m).value.trim(); if (!r) { $('#tk-e', m).textContent = 'Write a reply first, or use AI draft.'; return false; } t.thread = t.thread.concat([[BY, 'me', r, now()]]); const ch = $('#tk-st', m).value; save('ticket', t, { thread: t.thread, st: ch === 'Resolved' || ch === 'Waiting' ? ch : 'Waiting', as: t.as || ME, late: false }); a.refresh(t); toast('Reply sent to ' + fromName(t.from)); log('Replied to ticket', t.id + ' · ' + fromName(t.from), 'Support'); } }] });
    }
  };

  /* ---------- Course requests (Neil, 17 Dec 1:55 PM) ---------- */
  P['course-requests'] = () => head('Admin · Training', 'Course <span class="pk">requests</span>', 'Ideas brands and creators sent from their Training page for courses we don\'t have yet. Plan the course, add it, then let them know: we promise within 7 days.') + '<div id="creqs"></div>';
  P['course-requests'].init = () => {
    const syncLive = r => { if (!r.live) return; const l = LS.get('st-course-reqs', []), x = l.find(y => y.id === r.id); if (x) { x.st = r.st; LS.set('st-course-reqs', l); } };
    const setSt = (r, st, a) => { save('creq', r, { st }); syncLive(r); a.refresh(r); };
    const api = mount('creqs', { noun: 'requests', title: 'Course requests', search: 'Search brands, names, emails, requests…', per: 10, rows: CREQS, minw: 980,
      boxes: [{ l: 'New', i: 'sparkle', c: '', t: r => r.st === 'New' }, { l: 'Planned', i: 'calendar-check', c: 'blue', t: r => r.st === 'Planned' }, { l: 'Added, not told yet', i: 'books', c: 'amber', t: r => r.st === 'Added' }, { l: 'Notified', i: 'paper-plane-tilt', c: 'green', t: r => r.st === 'Notified' }],
      filters: [{ l: 'Status', k: 'st', opts: CREQ_ST }],
      cols: [{ h: 'Date', f: r => `<span style="white-space:nowrap">${esc(r.at)}</span>` },
        { h: 'From', f: r => r.who === 'Creator' ? `<div class="who"><img class="av" src="../../../img/ds-sarah.jpg" alt=""><div><b>${esc(r.co)}</b><small>Creator</small></div></div>` : `<a class="who" href="../brand/?id=${r.bid}">${blogo(br(r.bid), 34)}<div><b>${esc(r.co)}</b><small>${esc(br(r.bid).city)}</small></div></a>`, csv: r => r.co },
        { h: 'Name', f: r => `<span style="white-space:nowrap">${esc(r.name)}</span>`, csv: r => r.name }, { h: 'Email', f: r => `<a class="link" href="mailto:${esc(r.email)}">${esc(r.email)}</a>`, csv: r => r.email },
        { h: 'What they asked', f: r => `<b>${esc(r.q)}</b>${r.live ? '<span class="adm-sub">Asked in this browser</span>' : ''}`, csv: r => r.q },
        { h: 'Status', f: r => `<span class="badge ${CREQ_B[r.st] || ''}">${esc(r.st)}</span>`, csv: r => r.st },
        { h: '', noexp: 1, cls: 'r', f: r => acts(xbtn('Open', 'open', 'btn-soft')) }],
      open: (r, a) => openR(r, a) });
    onActs(api, (a, r) => { if (a === 'open') openR(r, api); });
    function openR(r, a) {
      modal({ title: `${r.id}: course request`, sub: `${esc(r.co)} · ${esc(r.name)} · <a class="link" href="mailto:${esc(r.email)}">${esc(r.email)}</a> · asked ${esc(r.at)}`, wide: true,
        body: `<div class="adm-thread"><div class="msg them"><div><div class="who-l">${esc(r.name)} asked the AI course helper</div><div class="bub">${esc(r.q)}<time>${esc(r.at)}</time></div></div></div></div>`
          + `<p class="small muted">No course matched, so the brand was told: "We don't have a course on this yet. We've sent your request to our team and we'll let you know when it's added – usually within 7 days." They were shown that we'll contact them at <b>${esc(r.email)}</b>.</p>`
          + field('Status', `<select class="select" id="cr-st">${CREQ_ST.map(s => `<option ${s === r.st ? 'selected' : ''}>${s}</option>`).join('')}</select>`, 'New → Planned (we\'ll make it) → Added (it\'s in the library) → Notified (we told the brand).'),
        after: m => { $('#cr-st', m).onchange = e => { setSt(r, e.target.value, a); toast(r.id + ' is now ' + e.target.value); log('Course request ' + e.target.value.toLowerCase(), r.id + ' · ' + r.co, 'Training'); }; },
        foot: [{ l: 'Close' }, { l: 'Tell the brand it\'s added', c: 'btn-primary', i: 'paper-plane-tilt', fn: m => { setSt(r, 'Notified', a); toast('Email sent to ' + r.email); log('Notified brand: course added', r.id + ' · ' + r.co, 'Training'); } }] });
    }
  };

  /* ---------- Messages (Gmail-style) ---------- */
  const chatOpen = c => c.status !== 'Closed';
  const msgSwitch = on => `<div class="tabs adm-tabs" role="tablist" aria-label="Messages"><a class="tab${on === 'inbox' ? ' is-active' : ''}" href="./" ${on === 'inbox' ? 'aria-current="page"' : ''}><i class="ph-bold ph-tray"></i> Inbox</a><a class="tab${on === 'chats' ? ' is-active' : ''}" href="./?view=chats" ${on === 'chats' ? 'aria-current="page"' : ''}><i class="ph-bold ph-chats-circle"></i> Live chats <span class="n">${CHATS.filter(c => c.status === 'New').length}</span></a><a class="tab${on === 'broadcast' ? ' is-active' : ''}" href="./?view=broadcast" ${on === 'broadcast' ? 'aria-current="page"' : ''}><i class="ph-bold ph-megaphone-simple"></i> Broadcast</a></div>`;
  P.messages = () => Q.get('view') === 'chats' ? P.chats() : Q.get('view') === 'broadcast' ? P.broadcast() : P.inbox();
  P.messages.init = () => Q.get('view') === 'chats' ? P.chats.init() : Q.get('view') === 'broadcast' ? P.broadcast.init() : P.inbox.init();

  /* ---------- Live chats (G2): chats handed over to a person ---------- */
  P.chats = () => head('Admin · Inbox', 'Messages', 'Live chats handed over from the AI assistant on the website and dashboards. Replies show in the person\'s chat.') + msgSwitch('chats') + '<div id="chats"></div>';
  P.chats.init = () => {
    const ST = ['New', 'Open', 'Waiting', 'Closed'];
    const last = c => { const m = c.msgs.filter(x => x.from !== 'sys').slice(-1)[0]; return m ? m.text : ''; };
    CHATS.sort((a, b) => (b.priority && b.status !== 'Closed') - (a.priority && a.status !== 'Closed'));
    const api = mount('chats', { noun: 'live chats', title: 'Live chats', search: 'Search names, emails, messages…', per: 10, rows: CHATS, minw: 980,
      boxes: [{ l: 'New', i: 'sparkle', c: '', t: c => c.status === 'New' }, { l: 'Open', i: 'chats-circle', c: 'blue', t: c => c.status === 'Open' }, { l: 'Waiting on them', i: 'hourglass', c: 'amber', t: c => c.status === 'Waiting' }, { l: 'Priority', i: 'warning-circle', c: 'amber', t: c => c.priority && chatOpen(c) }],
      tabs: [{ l: 'Open chats', t: chatOpen }, { l: 'Assigned to me', t: c => c.assignee === ME && chatOpen(c) }, { l: 'Closed', t: c => c.status === 'Closed' }, { l: 'All', t: () => true }],
      filters: [{ l: 'Topic', k: 'topic', opts: ['Brand help', 'Creator help', 'Payments', 'Something else'] }, { l: 'From', k: 'who', opts: ['Visitor', 'Brand', 'Creator'] }, { l: 'Priority', k: 'pri', opts: ['Priority', 'Normal'] }, { l: 'Status', k: 'status', opts: ST }],
      cols: [{ h: 'Person', f: c => `<b>${esc(c.name)}</b> <span class="badge no-dot ${c.who === 'Brand' ? 'b-purple' : c.who === 'Creator' ? 'b-blue' : ''}">${esc(c.who || 'Visitor')}</span>${c.live ? ' <span class="badge b-pink no-dot">This browser</span>' : ''}<span class="adm-sub">${esc(c.who)}${c.org ? ' · ' + esc(c.org) : ''} · ${esc(c.email)}${c.phone ? ' · ' + esc(c.phone) : ''}</span>`, csv: c => c.name, csvAdd: [{ h: 'Email', csv: c => /@/.test(c.email || '') ? c.email : '' }, { h: 'Phone', csv: c => /\d/.test(c.phone || '') ? c.phone : '' }] },
        { h: 'Topic', f: c => esc(c.topic) + (c.priority ? ' <span class="badge b-red no-dot">Priority</span>' : ''), csv: c => c.topic + (c.priority ? ' (Priority)' : '') },
        { h: 'Last message', f: c => `<span class="adm-sub" style="max-width:280px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--text)">${esc(last(c))}</span><span class="adm-sub">From ${c.page === "/" ? "the home page" : esc(c.page)}</span>`, csv: c => last(c) },
        { h: 'Started', f: c => `${esc(c.date)}<span class="adm-sub">${esc(c.started)}</span>`, csv: c => c.date + ' ' + c.started }, { h: 'Assigned', f: c => who(c.assignee), csv: c => c.assignee ? tm(c.assignee).n : '' },
        { h: 'Status', f: c => badge(c.status), csv: c => c.status }, { h: '', noexp: 1, cls: 'r', f: () => acts(xbtn('Open', 'open', 'btn-soft')) }],
      open: (c, a) => openChat(c, a) });
    onActs(api, (a, c) => { if (a === 'open') openChat(c, api); });
    // keep chats made in this browser in step with the visitor's widget
    function sync(c) {
      if (!c.live) return;
      const list = LS.get('st-adm-chats', []), i = list.findIndex(x => x.id === c.id);
      if (i > -1) { Object.assign(list[i], { status: c.status, assignee: c.assignee, msgs: c.msgs }); LS.set('st-adm-chats', list); }
    }
    const tr = c => `<div class="adm-thread">${c.msgs.map(m => m.from === 'sys' ? `<p class="xs muted" style="text-align:center">${esc(m.text)}</p>` : `<div class="msg ${m.from === 'team' ? 'me' : ''}"><div><div class="who-l">${m.from === 'ai' ? 'AI assistant' : m.from === 'team' ? esc(m.by || 'Social Tap team') : esc(c.name)}</div><div class="bub">${esc(m.text)}<time>${esc(m.at || '')}</time></div></div></div>`).join('')}</div>`;
    function openChat(c, a) {
      modal({ title: `${esc(c.name)} · live chat`, sub: `${c.id} · ${esc(c.who)}${c.org ? ' · ' + esc(c.org) : ''} · <a class="link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>${c.phone && /\d/.test(c.phone) ? ` · <a class="link" href="tel:${esc(c.phone.replace(/[^\d+]/g, ''))}">${esc(c.phone)}</a>` : c.phone ? ' · ' + esc(c.phone) : ''} · ${esc(c.topic)}${c.priority ? ' · <span class="badge b-red no-dot">Priority</span>' : ''}<br>Started ${esc(c.date)}, ${esc(c.started)} on ${c.page === "/" ? "the home page" : esc(c.page)}`, wide: true,
        body: '<p class="lbl">AI transcript and replies</p>' + tr(c) + `<div class="grid g-2" style="gap:14px">${field('Assign to', `<select class="select" id="lc-as">${teamOpts(c.assignee, true)}</select>`)}${field('Status', `<select class="select" id="lc-st">${ST.map(s => `<option ${s === c.status ? 'selected' : ''}>${s}</option>`).join('')}</select>`)}</div>`
          + field('Reply', '<textarea class="textarea" id="lc-r" placeholder="Reply in the chat. They also get it by email if they have left."></textarea>') + '<div class="row wrap"><button type="button" class="btn btn-sm btn-soft" id="lc-ai"><i class="ph-bold ph-sparkle"></i>AI draft a reply</button><label class="row xs" style="gap:6px"><input type="checkbox" id="lc-pri" ' + (c.priority ? 'checked' : '') + '> Priority</label><span class="xs muted">Prototype: the AI is a mock.</span></div><p class="adm-err" id="lc-e"></p>',
        after: m => {
          $('#lc-as', m).onchange = e => { save('chat', c, { assignee: e.target.value, status: c.status === 'New' && e.target.value ? 'Open' : c.status }); sync(c); a.refresh(c); toast(e.target.value ? 'Assigned to ' + tm(e.target.value).n : 'Unassigned'); log('Assigned live chat', c.id + ' · ' + c.name + ' → ' + (e.target.value ? tm(e.target.value).n : 'Unassigned'), 'Support'); };
          $('#lc-st', m).onchange = e => { save('chat', c, { status: e.target.value }); sync(c); a.refresh(c); toast(c.id + ' is now ' + e.target.value); log('Live chat ' + e.target.value.toLowerCase(), c.id + ' · ' + c.name, 'Support'); };
          $('#lc-pri', m).onchange = e => { save('chat', c, { priority: e.target.checked, pri: e.target.checked ? 'Priority' : 'Normal' }); sync(c); a.refresh(c); toast(e.target.checked ? 'Marked as priority' : 'Priority removed'); };
          $('#lc-ai', m).onclick = () => { $('#lc-r', m).value = `Hi ${c.name.split(' ')[0]}, thanks for waiting. ${c.topic === 'Payments' ? 'I\'ve checked your account and I\'ll confirm the payment details here within the hour.' : c.priority ? 'I\'m sorry this happened. I\'ve paused the account involved while we look into it, and I\'ll update you here today.' : 'Happy to help with this. Could you tell me a little more so I can sort it for you?'}`; };
        },
        foot: [{ l: 'Close' }, { l: 'Send reply', c: 'btn-primary', i: 'paper-plane-tilt', fn: m => {
          const r = $('#lc-r', m).value.trim(); if (!r) { $('#lc-e', m).textContent = 'Write a reply first, or use AI draft.'; return false; }
          const msgs = c.msgs.concat([{ id: 'tm' + Date.now(), from: 'team', by: BY, text: r, at: now().split(', ').pop() }]);
          save('chat', c, { msgs, status: 'Waiting', assignee: c.assignee || ME }); sync(c); a.refresh(c);
          toast(c.live ? 'Reply sent. It shows in their chat now' : 'Reply sent to ' + c.name); log('Replied to live chat', c.id + ' · ' + c.name, 'Support');
        } }] });
    }
  };

  /* ---------- Messages: Broadcast (Neil, 15 Dec) ---------- */
  // One message to many end users, by email, in-app or both, now or later. Every broadcast keeps its numbers.
  const BC_SEED = [
    ['BC-118', 'Christmas opening hours', 'Our support team is off 25–26 Dec. Live chat with the AI assistant stays on.', 'All', '', 'Email + In-app', '10 Dec, 09:00', 'Sent', 30, 30, 21, 9, 2],
    ['BC-117', 'New: Broadcast campaigns', 'You can now send a campaign to every creator at once. Here\'s how it works.', 'Brands', 'Growth and Pro', 'Email', '9 Dec, 09:30', 'Sent', 9, 9, 7, 4, 1],
    ['BC-116', 'Get paid faster', 'Check that your bank details are up to date so your next payout isn\'t held up.', 'Creators', '', 'In-app', '9 Dec, 08:00', 'Sent', 16, 16, 12, 8, 0],
    ['BC-115', 'Manchester creator meet-up', 'Join us at Ancoats on 18 Dec for mince pies and a Q&A.', 'Creators', 'Manchester', 'Email + In-app', '8 Dec, 17:00', 'Sent', 6, 6, 5, 3, 3],
    ['BC-114', 'UK ad rules: a quick reminder', 'Every paid post needs #ad at the start. The AI check now flags it.', 'Creators', '', 'Email', '5 Dec, 11:00', 'Sent', 16, 15, 11, 5, 1],
    ['BC-113', 'Your December report is ready', 'See which creators brought the most visits this month.', 'Brands', '', 'Email + In-app', '1 Dec, 08:00', 'Sent', 14, 14, 9, 6, 0],
    ['BC-112', 'Food & drink creators wanted', 'Three new restaurants are looking for food creators in Salford.', 'Creators', 'Food', 'In-app', '28 Nov, 13:15', 'Sent', 5, 5, 5, 4, 2],
    ['BC-111', 'Starter plan price freeze', 'Your Starter price stays the same for 2027.', 'Brands', 'Starter', 'Email', '25 Nov, 10:00', 'Sent', 5, 5, 4, 1, 1],
    ['BC-110', 'Black Friday campaign ideas', 'Five campaign ideas local brands used last year.', 'Brands', '', 'Email', '20 Nov, 09:00', 'Sent', 14, 13, 8, 3, 0],
    ['BC-109', 'Two-step login is now on for everyone', 'From today we ask for a 6-digit code when you log in.', 'All', '', 'Email + In-app', '15 Nov, 09:00', 'Sent', 30, 30, 26, 2, 4],
    ['BC-108', 'Creator of the month', 'Congrats to Aisha K. for the Food Fest Street Team content.', 'Creators', '', 'In-app', '10 Nov, 15:00', 'Sent', 16, 16, 13, 7, 0],
    ['BC-119', 'New Year, new campaigns', 'Plan your January campaign now: creators book up fast after Christmas.', 'Brands', '', 'Email + In-app', '2 Jan, 09:00', 'Scheduled', 14, 0, 0, 0, 0],
  ].map(a => ({ id: a[0], subj: a[1], body: a[2], aud: a[3], filt: a[4], ch: a[5], at: a[6], st: a[7], sent: a[8], del: a[9], open: a[10], click: a[11], rep: a[12] }));
  const pct = (n, d) => d ? Math.round(n / d * 100) + '%' : '—';
  P.broadcast = () => {
    const sel = (id, l) => field(l, `<select class="select" id="${id}" aria-label="${l}"></select>`);
    const all = BC_SEED.concat(LS.get('st-adm-bc', [])).filter(b => b.st === 'Sent');
    const t = all.reduce((x, b) => ({ s: x.s + b.sent, o: x.o + b.open, c: x.c + b.click, r: x.r + b.rep }), { s: 0, o: 0, c: 0, r: 0 });
    return head('Admin · Inbox', 'Messages', 'Send one message to many brands or creators, by email, in their dashboard, or both.') + msgSwitch('broadcast')
      + `<section class="grid g-main adm-bc">
        <div class="card"><div class="card-head"><h2><i class="ph-duotone ph-megaphone-simple"></i>New broadcast</h2></div>
          <p class="lbl">Send to</p><div class="adm-seg mt-8" id="bc-aud" role="radiogroup" aria-label="Send to">${['All', 'Brands', 'Creators'].map((a, i) => `<button type="button" role="radio" aria-checked="${!i}" class="${i ? '' : 'is-on'}" data-aud="${a}"><i class="ph-bold ph-${['users-four', 'storefront', 'user'][i]}"></i>${a === 'All' ? 'Everyone' : a}</button>`).join('')}</div>
          <div class="grid g-3 mt-16" style="gap:12px">${sel('bc-plan', 'Plan (brands)')}${sel('bc-town', 'Town')}${sel('bc-cat', 'Category')}</div>
          <div class="row wrap adm-bc-n"><p id="bc-n" aria-live="polite"></p><button type="button" class="link" id="bc-clear" hidden><i class="ph-bold ph-x"></i>Clear filters</button></div>
          ${field('Subject', '<input class="input" id="bc-s" maxlength="90" placeholder="e.g. Christmas opening hours">')}
          ${field('Message', '<textarea class="textarea" id="bc-b" maxlength="1200" placeholder="Write your message. Use {{first_name}} to greet each person by name."></textarea>', '<span id="bc-len">0</span> / 1,200 characters')}
          <div class="grid g-2 mt-8" style="gap:16px"><div><p class="lbl">Send by</p><div class="adm-checkrow mt-8"><label><input type="checkbox" id="bc-email" checked> Email</label><label><input type="checkbox" id="bc-app" checked> In-app</label></div></div>
            <div><p class="lbl">When</p><div class="adm-checkrow mt-8"><label><input type="radio" name="bc-when" value="now" checked> Send now</label><label><input type="radio" name="bc-when" value="later"> Schedule</label></div><input class="input mt-8" type="datetime-local" id="bc-at" aria-label="Send on" hidden></div></div>
          <p class="adm-err" id="bc-e"></p>
          <div class="row wrap mt-16"><button class="btn btn-primary" id="bc-go" data-perm="accounts"><i class="ph-bold ph-paper-plane-tilt"></i><span>Send broadcast</span></button><button class="btn btn-ghost" id="bc-ai"><i class="ph-bold ph-sparkle"></i>AI draft</button></div></div>
        <div class="stack" style="gap:20px"><div class="card card-soft"><div class="card-head"><h2><i class="ph-duotone ph-chart-bar"></i>Last 30 days</h2></div>
          <div class="grid g-2 keep-2" style="gap:14px"><div><div class="stat-label">Broadcasts sent</div><div class="stat-val">${all.length}</div></div><div><div class="stat-label">People reached</div><div class="stat-val">${t.s}</div></div><div><div class="stat-label">Open rate</div><div class="stat-val">${pct(t.o, t.s)}</div></div><div><div class="stat-label">Click rate</div><div class="stat-val">${pct(t.c, t.s)}</div></div></div></div>
          <div class="card"><div class="card-head"><h2><i class="ph-duotone ph-info"></i>Good to know</h2></div><ul class="adm-ul small"><li>In-app messages show in the bell menu on their dashboard straight away (or when a scheduled one is due).</li><li>Only Super admin and Support can send.</li><li>Emails come from hello@socialtap.co.uk with an unsubscribe link, except account and safety notices.</li><li>Replies land in the Inbox, labelled with the broadcast.</li></ul></div></div>
      </section>
      <section class="card"><div class="card-head"><div><h2><i class="ph-duotone ph-paper-plane-tilt"></i>Sent broadcasts</h2><p>Open one to see how it did.</p></div></div><div id="bc-list"></div></section>`;
  };
  P.broadcast.init = () => {
    const st = { aud: 'All' };
    const F = { plan: '#bc-plan', town: '#bc-town', cat: '#bc-cat' };
    const people = BRANDS.filter(x => x.st === 'Active').map(x => ({ k: 'b', plan: x.plan, town: x.city, cat: x.ind })).concat(CREATORS.filter(x => x.st === 'Active').map(x => ({ k: 'c', plan: '', town: x.city, cat: x.niche })));
    const val = () => ({ plan: $(F.plan).value, town: $(F.town).value, cat: $(F.cat).value });
    const pick = (v, skip) => people.filter(p => (st.aud === 'All' || (st.aud === 'Brands') === (p.k === 'b')) && Object.keys(F).every(f => f === skip || !v[f] || p[f] === v[f]));
    // each list shows how many people a choice reaches with the other filters on; a choice that reaches nobody can't be picked (QA A-072)
    const fill = () => {
      let v = val(); if (st.aud === 'Creators') v.plan = '';
      ['cat', 'town', 'plan'].forEach(f => { if (!pick(v).length) v[f] = ''; });
      Object.keys(F).forEach(f => {
        const all = f === 'plan' ? ['Starter', 'Growth', 'Pro'] : Array.from(new Set(pick({}).map(p => p[f]))).sort(), hit = pick(v, f);
        $(F[f]).innerHTML = '<option value="">Any</option>' + all.map(o => { const n = hit.filter(p => p[f] === o).length; return `<option value="${esc(o)}"${n ? '' : ' disabled'}${o === v[f] ? ' selected' : ''}>${esc(o)} (${n})</option>`; }).join('');
      });
      $('#bc-clear').hidden = !(v.plan || v.town || v.cat);
    };
    const who = () => { const v = val(), l = pick(v), b = l.filter(p => p.k === 'b').length; return { b, c: l.length - b, n: l.length, filt: [v.plan && v.plan + ' plan', v.town, v.cat].filter(Boolean).join(' · ') }; };
    const count = () => { const w = who(); $('#bc-n').innerHTML = `<i class="ph-bold ph-users"></i> Goes to <b>${w.n}</b> ${w.n === 1 ? 'person' : 'people'}: ${w.b} brand${w.b === 1 ? '' : 's'}, ${w.c} creator${w.c === 1 ? '' : 's'}. Suspended accounts are left out.`; $('#bc-plan').disabled = st.aud === 'Creators'; $('#bc-e').textContent = ''; };
    $('#bc-aud').addEventListener('click', e => { const b = e.target.closest('[data-aud]'); if (!b) return; st.aud = b.dataset.aud; $$('#bc-aud [data-aud]').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-checked', String(x === b)); }); fill(); count(); });
    Object.values(F).forEach(s => $(s).onchange = () => { fill(); count(); });
    $('#bc-clear').onclick = () => { Object.values(F).forEach(s => { $(s).value = ''; }); fill(); count(); $(F.plan).disabled ? $(F.town).focus() : $(F.plan).focus(); };
    $$('[name="bc-when"]').forEach(r => r.onchange = () => { const later = $('[name="bc-when"]:checked').value === 'later'; const at = $('#bc-at'); at.hidden = !later; if (later) { const iso = d => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 16), d = new Date(); at.min = iso(d); if (!at.value) { d.setDate(d.getDate() + 1); d.setHours(9, 0, 0, 0); at.value = iso(d); } } $('#bc-go span').textContent = later ? 'Schedule broadcast' : 'Send broadcast'; });
    $('#bc-ai').onclick = () => { if (!$('#bc-s').value) $('#bc-s').value = 'A quick update from Social Tap'; $('#bc-b').value = `Hi {{first_name}},\n\nWe've made a few changes to help you get more from Social Tap this month. Log in to see what's new, and reply to this message if you have any questions.\n\nThanks,\nThe Social Tap team`; };
    fill(); count();
    $('#bc-b').addEventListener('input', () => { $('#bc-len').textContent = $('#bc-b').value.length.toLocaleString('en-GB'); }); $('#bc-ai').addEventListener('click', () => setTimeout(() => $('#bc-b').dispatchEvent(new Event('input')), 0));
    // scheduled broadcasts whose time has come are sent now
    const saved = LS.get('st-adm-bc', []); let changed = 0;
    saved.forEach(b => { if (b.st === 'Scheduled' && b.ts && b.ts <= Date.now()) { b.st = 'Sent'; b.del = b.sent; changed++; } });
    if (changed) { LS.set('st-adm-bc', saved); toast(changed + ' scheduled broadcast' + (changed > 1 ? 's were' : ' was') + ' sent'); }
    const rows = saved.concat(BC_SEED);
    const api = mount('bc-list', { noun: 'broadcasts', title: 'Broadcasts', search: 'Search broadcasts…', per: 10, rows, minw: 980,
      filters: [{ l: 'Audience', k: b => b.aud === 'All' ? 'Everyone' : b.aud, opts: ['Everyone', 'Brands', 'Creators'] }, { l: 'Sent by', k: 'ch', opts: ['Email', 'In-app', 'Email + In-app'] }, { l: 'Status', k: 'st', opts: ['Sent', 'Scheduled'] }],
      cols: [{ h: 'Broadcast', f: b => `<b>${esc(b.subj)}</b><span class="adm-sub">${b.aud === 'All' ? 'Everyone' : b.aud}${b.filt ? ' · ' + esc(b.filt) : ''}</span>`, csv: b => b.subj }, { h: 'Sent by', f: b => b.ch }, { h: 'Date', f: b => b.at },
        { h: 'Sent', f: b => b.sent }, { h: 'Delivered', f: b => b.st === 'Sent' ? b.del : '—' }, { h: 'Opened', f: b => b.st === 'Sent' ? `${b.open} <span class="adm-sub">${pct(b.open, b.del)}</span>` : '—', csv: b => b.open }, { h: 'Clicked', f: b => b.st === 'Sent' ? `${b.click} <span class="adm-sub">${pct(b.click, b.del)}</span>` : '—', csv: b => b.click }, { h: 'Replies', f: b => b.st === 'Sent' ? b.rep : '—', csv: b => b.rep },
        { h: 'Status', f: b => badge(b.st), csv: b => b.st }],
      open: b => openB(b) });
    function openB(b) {
      const bar = (l, n) => `<div class="adm-funnel"><span>${l}</span><div class="bar"><span style="--w:${b.sent ? Math.round(n / b.sent * 100) : 0}%"></span></div><b>${n}</b><small>${pct(n, b.sent)}</small></div>`;
      modal({ title: esc(b.subj), sub: `${b.id} · ${b.aud === 'All' ? 'Everyone' : b.aud}${b.filt ? ' · ' + esc(b.filt) : ''} · ${b.ch} · ${b.at} · ${badge(b.st)}`, wide: true,
        body: `<div class="grid g-2" style="gap:18px"><div><p class="lbl">Message</p><div class="adm-code mt-8" style="font-family:inherit">${esc(b.body)}</div></div>
          <div><p class="lbl">How it did</p><div class="mt-8">${b.st === 'Scheduled' ? `<p class="small muted">Scheduled for ${esc(b.at)} to ${b.sent} people. Numbers show here once it's sent.</p>` : bar('Sent', b.sent) + bar('Delivered', b.del) + bar('Opened', b.open) + bar('Clicked', b.click) + bar('Replied', b.rep)}</div>
          ${b.st === 'Sent' && b.ch === 'Email + In-app' ? `<p class="xs muted mt-8">Email opened ${Math.round(b.open * .55)} · In-app opened ${b.open - Math.round(b.open * .55)}</p>` : ''}</div></div>`,
        foot: b.st === 'Scheduled' ? [{ l: 'Close' }, { l: 'Cancel broadcast', c: 'btn-danger', i: 'x', fn: () => { api.remove(b); LS.set('st-adm-bc', LS.get('st-adm-bc', []).filter(x => x.id !== b.id)); toast('Scheduled broadcast cancelled'); log('Cancelled broadcast', b.subj, 'Messages'); } }] : [{ l: 'Close' }].concat(b.del - b.open > 0 ? [{ l: `Send again to the ${b.del - b.open} who didn't open`, i: 'arrow-clockwise', perm: 'accounts', fn: () => { const n = b.del - b.open; setTimeout(() => { let sent = false; modal({ title: `Send "${esc(b.subj)}" again?`, sub: `It goes only to the ${n} people who didn't open it. ${b.ch}.`, body: `<p class="lbl">Preview</p><div class="adm-code mt-8" style="font-family:inherit"><b>${esc(b.subj)}</b><br><br>${esc(b.body)}</div>`, foot: [{ l: 'Back' }, { l: `Send to ${n} people`, c: 'btn-primary', i: 'paper-plane-tilt', perm: 'accounts', fn: () => { if (sent) return; sent = true; const r = Object.assign({}, b, { id: 'BC-' + (120 + LS.get('st-adm-bc', []).length), subj: b.subj + ' (resent)', at: now(), st: 'Sent', sent: n, del: n, open: 0, click: 0, rep: 0, ts: Date.now() }); LS.set('st-adm-bc', [r].concat(LS.get('st-adm-bc', []))); api.add(r); toast(`Resent to ${n} people`); log('Resent broadcast', b.subj + ' → ' + n + ' people', 'Messages'); } }] }); }, 60); } }] : []) });
    }
    $('#bc-go').onclick = () => {
      const s = $('#bc-s').value.trim(), body = $('#bc-b').value.trim(), em = $('#bc-email').checked, app = $('#bc-app').checked, later = $('[name="bc-when"]:checked').value === 'later', at = $('#bc-at').value, w = who(), e = $('#bc-e');
      if (!w.n) { e.textContent = 'Nobody matches those filters. Change them first.'; return; }
      if (s.length < 3) { e.textContent = 'Add a subject.'; return; }
      if (body.length < 10) { e.textContent = 'Write the message (at least 10 characters).'; return; }
      if (!em && !app) { e.textContent = 'Choose email, in-app or both.'; return; }
      if (later && (!at || new Date(at) < new Date())) { e.textContent = 'Pick a date and time in the future.'; return; }
      e.textContent = '';
      const when = later ? new Date(at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : now();
      const ch = em && app ? 'Email + In-app' : em ? 'Email' : 'In-app';
      const sample = st.aud === 'Creators' ? 'Sarah' : st.aud === 'Brands' ? 'Tom' : 'Sarah';
      modal({ title: later ? 'Schedule this broadcast?' : 'Send this broadcast now?', sub: `${w.n} ${w.n === 1 ? 'person' : 'people'} (${w.b} brand${w.b === 1 ? '' : 's'}, ${w.c} creator${w.c === 1 ? '' : 's'})${w.filt ? ' · ' + esc(w.filt) : ''} · ${ch} · ${later ? 'on ' + esc(when) : 'now'}`,
        body: `<p class="lbl">Preview for ${sample}</p><div class="adm-code mt-8" style="font-family:inherit"><b>${esc(s)}</b><br><br>${esc(body).replace(/\{\{first_name\}\}/g, sample).replace(/\n/g, '<br>')}</div><p class="xs muted mt-8">${later ? 'You can cancel it from Sent broadcasts until it goes out.' : 'This can\'t be unsent.'}</p>`,
        foot: [{ l: 'Back to edit' }, { l: later ? 'Schedule' : 'Send now', c: 'btn-primary', i: 'paper-plane-tilt', perm: 'accounts', fn: () => {
          const go = $('#bc-go'); if (go.disabled) return; go.disabled = true; setTimeout(() => { go.disabled = false; }, 1200);
          const r = { id: 'BC-' + (120 + LS.get('st-adm-bc', []).length), subj: s, body, aud: st.aud, filt: w.filt, f: { plan: $('#bc-plan').value, town: $('#bc-town').value, cat: $('#bc-cat').value }, ch, at: when, ts: later ? new Date(at).getTime() : Date.now(), st: later ? 'Scheduled' : 'Sent', sent: w.n, del: later ? 0 : w.n, open: 0, click: 0, rep: 0 };
          LS.set('st-adm-bc', [r].concat(LS.get('st-adm-bc', []))); api.add(r);
          toast(later ? `Scheduled for ${when} to ${w.n} people` : `Broadcast sent to ${w.n} people`); log(later ? 'Scheduled broadcast' : 'Sent broadcast', `${s} → ${r.aud}${r.filt ? ' (' + r.filt + ')' : ''}, ${w.n} people, ${r.ch}`, 'Messages');
          $('#bc-s').value = ''; $('#bc-b').value = '';
        } }] });
    };
  };


  /* ---------- Messages inbox (Gmail-style) ---------- */
  P.inbox = () => head('Admin · Inbox', 'Messages', 'Emails and in-app messages to the Social Tap team.') + msgSwitch('inbox')
    + `<div class="adm-boxes" id="mb-boxes"><button type="button" class="adm-box" data-mbox="new"><span class="stat-ic"><i class="ph-duotone ph-envelope-simple"></i></span><div><b data-mn="new">0</b><small>New</small></div></button><button type="button" class="adm-box" data-mbox="needs"><span class="stat-ic amber"><i class="ph-duotone ph-arrow-bend-up-left"></i></span><div><b data-mn="needs">0</b><small>Responses needed</small></div></button><button type="button" class="adm-box" data-mbox="pending"><span class="stat-ic blue"><i class="ph-duotone ph-hourglass"></i></span><div><b data-mn="pending">0</b><small>Pending reply</small></div></button></div>
    <div class="adm-inbox" id="inbox">
      <aside class="adm-folders"><button class="btn btn-primary" id="mb-compose"><i class="ph-bold ph-pencil-simple"></i>Compose</button>
        ${[['inbox', 'tray', 'Inbox'], ['starred', 'star', 'Starred'], ['sent', 'paper-plane-tilt', 'Sent'], ['archived', 'archive', 'Archived']].map((f, i) => `<button class="f${i ? '' : ' is-on'}" data-folder="${f[0]}"><i class="ph-duotone ph-${f[1]}"></i>${f[2]}<span data-fn="${f[0]}"></span></button>`).join('')}
        <div class="lbl">Labels</div>${[['Brand', 'storefront', 'Brands'], ['Creator', 'user', 'Creators'], ['Partner', 'newspaper', 'Press & partners']].map(f => `<button class="f" data-label="${f[0]}"><i class="ph-duotone ph-${f[1]}"></i>${f[2]}</button>`).join('')}</aside>
      <div class="adm-mlist"><label class="search"><i class="ph-bold ph-magnifying-glass"></i><input type="search" id="mb-q" placeholder="Search mail" aria-label="Search mail"></label>
        <div class="adm-mbar"><select class="select" id="mb-fk" aria-label="From"><option value="">From: all</option><option value="Brand">Brands</option><option value="Creator">Creators</option><option value="Partner">Press &amp; partners</option></select><select class="select" id="mb-fs" aria-label="Status"><option value="">Status: all</option><option value="new">New</option><option value="needs">Reply needed</option><option value="pending">Pending reply</option><option value="done">Done</option></select><button type="button" class="adm-clear" id="mb-clear" hidden><i class="ph-bold ph-x"></i>Clear filters</button><button type="button" class="btn btn-ghost btn-sm" id="mb-exp"><i class="ph-bold ph-download-simple"></i>Export</button></div>
        <div class="adm-mails" id="mb-list" data-paginate="10" data-noun="messages" data-pg-search="#mb-q" data-pg-compact></div></div>
      <section class="adm-read" id="mb-read" aria-live="polite"><div class="adm-empty" style="margin:auto"><i class="ph-duotone ph-envelope-open"></i>Choose a message to read it.</div></section>
    </div>`;
  P.inbox.init = () => {
    const all = LS.get('st-adm-sent', []).concat(MAILS); // newest sent first
    const st = { folder: 'inbox', label: '', box: '', fk: '', fs: '' };
    const L2 = $('#mb-list'), R = $('#mb-read'), IN = $('#inbox');
    const lab = m => m.state === 'new' ? '<span class="badge b-pink">New</span>' : m.state === 'needs' ? '<span class="badge b-amber">Reply needed</span>' : m.state === 'pending' ? '<span class="badge b-blue">Pending reply</span>' : '';
    const row = m => `<button type="button" class="star${m.star ? ' on' : ''}" data-star aria-label="Star"><i class="ph-${m.star ? 'fill' : 'bold'} ph-star"></i></button><span class="s">${esc(m.from)}</span><time>${esc(m.time)}</time><span class="t">${esc(m.subj)} <span>— ${esc(m.body)}</span></span><span class="tags"><span class="badge no-dot">${m.kind}</span>${lab(m)}</span>`;
    const mk = m => { const d = document.createElement('div'); d.className = 'adm-mail' + (m.state === 'new' ? ' is-unread' : ''); d.dataset.id = m.id; d.tabIndex = 0; d.setAttribute('role', 'button'); d.innerHTML = row(m); return d; };
    all.forEach(m => L2.appendChild(mk(m)));
    window.__inboxAdd = m => { all.unshift(m); L2.insertBefore(mk(m), L2.firstChild); apply(); };
    function inFolder(m) { if (st.folder === 'starred') return m.star && m.folder !== 'archived'; return m.folder === st.folder; }
    function apply() {
      $$('.adm-mail', L2).forEach(el => { const m = all.find(x => x.id === el.dataset.id); el.classList.toggle('f-off', !(inFolder(m) && (!st.label || m.kind === st.label) && (!st.box || m.state === st.box) && (!st.fk || m.kind === st.fk) && (!st.fs || (st.fs === 'done' ? !['new', 'needs', 'pending'].includes(m.state) : m.state === st.fs)))); });
      $('#mb-clear').hidden = !(st.fk || st.fs || st.box || st.label);
      $$('[data-mbox]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.mbox === st.box)));
      ['new', 'needs', 'pending'].forEach(s => $(`[data-mn="${s}"]`).textContent = all.filter(m => m.folder === 'inbox' && m.state === s).length);
      $('[data-fn="inbox"]').textContent = all.filter(m => m.folder === 'inbox' && m.state === 'new').length || '';
      $('[data-fn="starred"]').textContent = all.filter(m => m.star && m.folder !== 'archived').length || '';
    }
    // the open message closes when the chosen folder or filter no longer shows it (QA A-034)
    function tidy() { const on = $('.adm-mail.is-on', L2); if (!on || !on.classList.contains('f-off')) return; on.classList.remove('is-on'); R.innerHTML = '<div class="adm-empty" style="margin:auto"><i class="ph-duotone ph-envelope-open"></i>Choose a message to read it.</div>'; IN.classList.remove('reading'); }
    function upd(m, patch) { save('mail', m, patch); const el = $(`.adm-mail[data-id="${m.id}"]`, L2); if (el) { el.innerHTML = row(m); el.classList.toggle('is-unread', m.state === 'new'); } apply(); }
    function read(m) {
      $$('.adm-mail', L2).forEach(el => el.classList.toggle('is-on', el.dataset.id === m.id));
      if (m.state === 'new') upd(m, { state: m.folder === 'inbox' ? 'needs' : m.state });
      IN.classList.add('reading');
      R.innerHTML = `<div class="adm-read-top"><button class="icon-btn adm-back" data-r="back" aria-label="Back to the list"><i class="ph-bold ph-arrow-left"></i></button>
        <button class="icon-btn" data-r="archive" title="${m.folder === 'archived' ? 'Move to inbox' : 'Archive'}" aria-label="${m.folder === 'archived' ? 'Move to inbox' : 'Archive'}"><i class="ph-bold ph-${m.folder === 'archived' ? 'tray' : 'archive'}"></i></button>
        <button class="icon-btn" data-r="unread" title="Mark as unread" aria-label="Mark as unread"><i class="ph-bold ph-envelope-simple"></i></button>
        <button class="icon-btn" data-r="star" title="Star" aria-label="Star"><i class="ph-${m.star ? 'fill' : 'bold'} ph-star" ${m.star ? 'style="color:#F5B400"' : ''}></i></button>
        <span style="margin-left:auto">${lab(m)}</span></div>
        <div class="adm-read-body"><div class="adm-read-head"><h2>${esc(m.subj)}</h2><span class="badge no-dot">${m.kind}</span></div>${m.thread.map(readMsg).join('')}</div>
        <div class="adm-reply"><textarea class="textarea" id="mb-r" placeholder="Reply to ${esc(m.from.replace(/^To: /, ''))}"></textarea><div class="row wrap"><button class="btn btn-primary btn-sm" data-r="send"><i class="ph-bold ph-paper-plane-tilt"></i>Send</button><button class="btn btn-soft btn-sm" data-r="ai"><i class="ph-bold ph-sparkle"></i>AI draft</button></div></div>`;
      R.onclick = e => {
        const b = e.target.closest('[data-r]'); if (!b) return;
        const r = b.dataset.r;
        if (r === 'back') { IN.classList.remove('reading'); return; }
        if (r === 'archive') { upd(m, { folder: m.folder === 'archived' ? 'inbox' : 'archived' }); toast(m.folder === 'archived' ? 'Archived' : 'Moved to inbox'); R.innerHTML = '<div class="adm-empty" style="margin:auto"><i class="ph-duotone ph-envelope-open"></i>Choose a message to read it.</div>'; IN.classList.remove('reading'); return; }
        if (r === 'unread') { upd(m, { state: 'new' }); toast('Marked as unread'); return; }
        if (r === 'star') { upd(m, { star: !m.star }); read(m); return; }
        if (r === 'ai') { $('#mb-r').value = `Hi ${m.from.replace(/^To: /, '').split(/[ ·]/)[0]},\n\nThanks for your message. I've looked into it and will have an answer for you by the end of today.\n\n${FIRST}\nSocial Tap`; return; }
        if (r === 'send') { const v = $('#mb-r').value.trim(); if (!v) { toast('Write a reply first'); return; } m.thread = m.thread.concat([[BY, 'me', v, 'Now']]); upd(m, { thread: m.thread, state: 'pending' }); log('Replied to message', m.from + ' · ' + m.subj, 'Messages'); toast('Reply sent. Marked "Pending reply"'); read(m); }
      };
    }
    L2.addEventListener('click', e => {
      const el = e.target.closest('.adm-mail'); if (!el) return;
      const m = all.find(x => x.id === el.dataset.id);
      if (e.target.closest('[data-star]')) { upd(m, { star: !m.star }); return; }
      read(m);
    });
    L2.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.classList.contains('adm-mail')) e.target.click(); });
    $('.adm-folders').addEventListener('click', e => {
      const f = e.target.closest('[data-folder], [data-label]'); if (!f) return;
      if (f.dataset.folder) { st.folder = f.dataset.folder; st.label = ''; } else { st.label = st.label === f.dataset.label ? '' : f.dataset.label; st.folder = 'inbox'; }
      $$('.adm-folders .f').forEach(x => x.classList.toggle('is-on', x.dataset.folder ? x.dataset.folder === st.folder && !st.label : x.dataset.label === st.label));
      apply(); tidy();
      // phones: the folder row scrolls sideways, so bring the chosen folder into view
      const fc = $('.adm-folders'), on = $('.adm-folders .f.is-on');
      if (fc && on && fc.scrollWidth > fc.clientWidth) fc.scrollLeft += on.getBoundingClientRect().left - fc.getBoundingClientRect().left - (fc.clientWidth - on.offsetWidth) / 2;
    });
    // ?folder=sent (e.g. from Sales → Support cases) opens on that folder
    if (Q.get('folder')) setTimeout(() => { const fb = $(`.adm-folders [data-folder="${Q.get('folder')}"]`); if (fb) fb.click(); }, 0);
    $('#mb-boxes').addEventListener('click', e => { const b = e.target.closest('[data-mbox]'); if (!b) return; st.box = st.box === b.dataset.mbox ? '' : b.dataset.mbox; st.folder = 'inbox'; $$('[data-mbox]').forEach(x => x.classList.toggle('is-on', x.dataset.mbox === st.box)); $$('.adm-folders .f').forEach(x => x.classList.toggle('is-on', x.dataset.folder === 'inbox')); apply(); tidy(); });
    $('#mb-fk').onchange = e => { st.fk = e.target.value; apply(); tidy(); };
    $('#mb-fs').onchange = e => { st.fs = e.target.value; apply(); tidy(); };
    $('#mb-clear').onclick = () => { st.fk = st.fs = st.box = st.label = ''; $('#mb-fk').value = $('#mb-fs').value = ''; $$('[data-mbox]').forEach(x => x.classList.remove('is-on')); $$('.adm-folders .f').forEach(x => x.classList.toggle('is-on', x.dataset.folder === st.folder)); apply(); };
    $('#mb-exp').onclick = () => {
      const vis = $$('.adm-mail', L2).filter(el => !el.classList.contains('f-off') && !el.classList.contains('pg-nomatch')).map(el => all.find(x => x.id === el.dataset.id));
      const q = v => /[",\n]/.test(v) ? `"${String(v).replace(/"/g, '""')}"` : v;
      const csv = ['From,Subject,Type,Status,Folder,Time'].concat(vis.map(m => [m.from, m.subj, m.kind, { new: 'New', needs: 'Reply needed', pending: 'Pending reply' }[m.state] || 'Done', m.folder, m.time].map(v => q(String(v))).join(','))).join('\n');
      try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'social-tap-inbox.csv'; document.body.appendChild(a); a.click(); a.remove(); } catch (err) { /* blocked */ }
      toast(`Exported ${vis.length} messages to CSV`); log('Exported', `Inbox (CSV, ${vis.length} rows)`, 'Export');
    };
    $('#mb-compose').onclick = () => compose('');
    apply();
    const o = Q.get('open'); if (o) { const m = all.find(x => x.id === o); if (m) setTimeout(() => read(m), 50); }
  };

  /* ---------- Alerts ---------- */
  P.alerts = () => head('Admin · Alerts', 'Alerts', 'Things the system spotted, plus alerts your team adds, that need someone to look at them.', '<button type="button" class="btn btn-primary" id="al-new"><i class="ph-bold ph-plus"></i>Create alert</button>') + lkFeed() + '<div id="alerts"></div>';
  P.alerts.init = () => {
    const api = mount('alerts', { noun: 'alerts', title: 'Alerts', search: 'Search alerts…', per: 10, rows: ALERTS, minw: 900,
      boxes: [{ l: 'High', i: 'warning-octagon', c: '', t: a => a.sev === 'High' && a.st === 'Open' }, { l: 'Open', i: 'bell-ringing', c: 'amber', t: a => a.st === 'Open' }, { l: 'Unassigned', i: 'user-circle-dashed', c: 'blue', t: a => !a.as && a.st === 'Open' }],
      tabs: [{ l: 'All', t: () => true }, { l: 'Assigned to me', t: a => a.as === ME }],
      filters: [{ l: 'Type', k: 'type' }, { l: 'Severity', k: 'sev', opts: ['High', 'Medium', 'Low'] }, { l: 'Status', k: 'st', opts: ['Open', 'Resolved'] }],
      cols: [{ h: 'Severity', f: a => sevDot(a.sev), csv: a => a.sev }, { h: 'Alert', f: a => `<b>${esc(a.t)}</b><span class="adm-sub">${esc(a.d)}${a.own ? `${a.d ? ' · ' : ''}Added by ${esc(a.by)}` : ''}</span>`, csv: a => a.t + (a.d ? ': ' + a.d : '') }, { h: 'Type', f: a => a.type }, { h: 'Raised', f: a => a.at }, { h: 'Assigned', f: a => who(a.as), csv: a => a.as ? tm(a.as).n : '' }, { h: 'Status', f: a => badge(a.st), csv: a => a.st },
        { h: '', noexp: 1, cls: 'r', f: a => acts((a.link ? `<a class="btn btn-xs btn-ghost" href="${a.link}">Go to it</a>` : '') + (a.st === 'Open' ? xbtn('Resolve', 'resolve', 'btn-soft') : '')) }],
      open: (a, x) => openA(a, x) });
    onActs(api, (k4, a) => { if (k4 === 'resolve') { save('alert', a, { st: 'Resolved' }); api.refresh(a); toast('Alert resolved'); log('Resolved alert', a.t, 'Alerts'); } });
    // an alert the admin writes themselves (QA A-063)
    $('#al-new').onclick = () => {
      const pages = [['', 'No link'], ['brands', 'Brands'], ['creators', 'Creators'], ['campaigns', 'Campaigns'], ['content', 'Content'], ['tickets', 'Tickets'], ['disputes', 'Disputes'], ['payments', 'Payments'], ['messages', 'Messages']].filter(p => !p[0] || PAGES[AS].includes(p[0]));
      const opt = (a, on) => a.map(v => `<option${v === on ? ' selected' : ''}>${v}</option>`).join('');
      modal({ title: 'Create an alert', sub: 'It joins the list below, with the alerts the system raises.',
        body: field('What needs attention', '<input class="input" id="an-t" maxlength="90" placeholder="e.g. Check the refund for Spring Edit">')
          + field('Details (optional)', '<textarea class="textarea" id="an-d" maxlength="300" placeholder="Anything that helps the person who picks it up"></textarea>')
          + `<div class="grid g-2" style="gap:14px">${field('Type', `<select class="select" id="an-y">${opt(Array.from(new Set(ALERTS.map(a => a.type))).sort(), 'Campaigns')}</select>`)}${field('Severity', `<select class="select" id="an-s">${opt(['High', 'Medium', 'Low'], 'Medium')}</select>`)}${field('Assign to', `<select class="select" id="an-a">${teamOpts(ME, true)}</select>`)}${field('Link to a page', `<select class="select" id="an-l">${pages.map(p => `<option value="${p[0]}">${p[1]}</option>`).join('')}</select>`)}</div><p class="adm-err" id="an-e" role="alert"></p>`,
        after: m => { [['an-t', 'What needs attention'], ['an-d', 'Details'], ['an-y', 'Type'], ['an-s', 'Severity'], ['an-a', 'Assign to'], ['an-l', 'Link to a page']].forEach(f => $('#' + f[0], m).setAttribute('aria-label', f[1])); setTimeout(() => $('#an-t', m).focus(), 60); },
        foot: [{ l: 'Cancel' }, { l: 'Create alert', c: 'btn-primary', i: 'plus', fn: m => {
          const t = $('#an-t', m).value.trim(), l = $('#an-l', m).value;
          if (t.length < 3) { $('#an-e', m).textContent = 'Say what needs attention.'; $('#an-t', m).focus(); return false; }
          const a = { id: 'A-U' + Date.now(), own: true, by: tm(ME).n, t, d: $('#an-d', m).value.trim(), type: $('#an-y', m).value, sev: $('#an-s', m).value, at: now(), as: $('#an-a', m).value, st: 'Open', link: l ? '../' + l + '/' : '' };
          LS.set('st-adm-alerts', [a].concat(LS.get('st-adm-alerts', []))); api.add(a); if (window.__stNav) window.__stNav();
          toast('Alert created'); log('Created alert', a.t, 'Alerts');
        } }] });
    };
    function openA(a, x) {
      modal({ title: esc(a.t), sub: `${a.type} · ${a.sev} · raised ${a.at}${a.own ? ' by ' + esc(a.by) : ''} · ${badge(a.st)}`, body: (a.d ? `<p>${esc(a.d)}</p>` : '') + field('Assign to', `<select class="select" id="al-as">${teamOpts(a.as, true)}</select>`),
        after: m => { $('#al-as', m).onchange = e => { save('alert', a, { as: e.target.value }); x.refresh(a); toast(e.target.value ? 'Assigned to ' + tm(e.target.value).n : 'Unassigned'); log('Assigned alert', a.id + ' → ' + (e.target.value ? tm(e.target.value).n : 'Unassigned'), 'Alerts'); }; },
        foot: (a.own ? [{ l: 'Delete', c: 'btn-danger', i: 'trash', fn: () => { LS.set('st-adm-alerts', LS.get('st-adm-alerts', []).filter(y => y.id !== a.id)); x.remove(a); if (window.__stNav) window.__stNav(); toast('Alert deleted'); log('Deleted alert', a.t, 'Alerts'); } }] : []).concat(a.link ? [{ l: 'Go to it', i: 'arrow-right', fn: () => { location.href = a.link; } }] : []).concat(a.st === 'Open' ? [{ l: 'Resolve', c: 'btn-primary', i: 'check', fn: () => { save('alert', a, { st: 'Resolved' }); x.refresh(a); toast('Alert resolved'); log('Resolved alert', a.t, 'Alerts'); } }] : []) });
    }
  };

  /* ---------- Team & roles ---------- */
  P.team = () => head('Admin · Team', 'Team &amp; <span class="pk">roles</span>', 'Who works on Social Tap and what each role can do.', '<button class="btn btn-primary" id="tm-add" data-perm="admin"><i class="ph-bold ph-user-plus"></i>Invite a team member</button>')
    + '<div id="team"></div>'
    + `<section class="card"><div class="card-head"><div><h2><i class="ph-duotone ph-shield-check"></i>Roles and permissions</h2><p>Use "Viewing as" at the top of any page to see the portal as that role.</p></div></div>
      <div class="tbl-wrap"><table class="tbl adm-perm"><thead><tr><th>Permission</th>${Object.values(ROLES).map(r => `<th>${r.n}</th>`).join('')}</tr></thead><tbody>
      ${PERM_ROWS.map(p => `<tr><td>${p[0]}</td>${Object.keys(ROLES).map(r => `<td>${p[1] === 'all' || p[1].split(' ').includes(r) ? '<i class="ph-fill ph-check-circle" aria-label="Yes"></i>' : '<i class="ph-bold ph-minus" aria-label="No"></i>'}</td>`).join('')}</tr>`).join('')}
      </tbody></table></div></section>`;
  const assigned = id => TICKETS.filter(t => t.as === id && openT(t)).length + DISPUTES.filter(d => d.as === id && dispOpen(d)).length + VERIF.filter(v => v.as === id && verifOpen(v)).length + ALERTS.filter(a => a.as === id && a.st === 'Open').length;
  P.team.init = () => {
    const api = mount('team', { noun: 'team members', title: 'Team', search: 'Search the team…', per: 8, rows: TEAM, filters: [{ l: 'Role', k: t => ROLES[t.role].n, opts: Object.values(ROLES).map(r => r.n) }],
      cols: [{ h: 'Member', f: t => `<a class="who" href="../member/?id=${t.id}">${ini(t, '')}<div><b>${esc(t.n)}</b><small>${esc(t.email)}</small></div></a>`, csv: t => t.n }, { h: 'Role', f: t => `<span class="badge no-dot ${t.role === 'super' ? 'b-ink' : 'b-purple'}">${ROLES[t.role].n}</span>`, csv: t => ROLES[t.role].n }, { h: 'Open items', f: t => `<span class="num">${assigned(t.id)}</span>` }, { h: 'Two-step', f: t => t.st === 'Invited' ? '<span class="badge b-amber">Set up at first login</span>' : '<span class="badge b-green">On</span>' }, { h: 'Last active', f: t => t.last }, { h: 'Status', f: t => badge(t.st), csv: t => t.st }, { h: '', noexp: 1, cls: 'r', f: t => `<a class="btn btn-xs btn-ghost" href="../member/?id=${t.id}">View profile</a>` }],
      open: t => { location.href = '../member/?id=' + t.id; } });
    $('#tm-add').onclick = () => modal({ title: 'Invite a team member', sub: 'They get an email to set a password and two-step. Two-step is required for every admin.',
      body: `<div class="grid g-2" style="gap:14px">${field('Full name', '<input class="input" id="ti-n" placeholder="e.g. Alex Green">')}${field('Work email', '<input class="input" id="ti-e" type="email" placeholder="name@socialtap.co.uk">')}</div>` + field('Role', `<select class="select" id="ti-r">${Object.entries(ROLES).map(([k5, r]) => `<option value="${k5}" ${k5 === 'support' ? 'selected' : ''}>${r.n}</option>`).join('')}</select>`, ROLES.support.d) + '<p class="adm-err" id="ti-x"></p>',
      foot: [{ l: 'Cancel' }, { l: 'Send invite', c: 'btn-primary', i: 'paper-plane-tilt', fn: m => {
        const n = $('#ti-n', m).value.trim(), e = $('#ti-e', m).value.trim(), r = $('#ti-r', m).value;
        if (n.split(' ').length < 2) { $('#ti-x', m).textContent = 'Add their first name and surname.'; return false; }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) { $('#ti-x', m).textContent = 'Enter a valid email address.'; return false; }
        const t = { id: 't' + Date.now(), n, s: n.split(' ')[0] + ' ' + n.split(' ')[1][0] + '.', ini: n.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase(), c: 'gr', role: r, email: e, last: 'Invited today', st: 'Invited' };
        LS.set('st-adm-team', LS.get('st-adm-team', []).concat([t])); TEAM.push(t); api.rows.pop(); api.add(t);
        toast(`Invite sent to ${e}`); log('Invited team member', `${n} (${ROLES[r].n})`, 'Team');
      } }] });
  };

  /* ---------- Team member profile ---------- */
  P.member = () => {
    const t = tm(Q.get('id')) || MINE;
    body.dataset.tid = t.id;
    return `<div class="crumbs"><a href="../team/"><i class="ph-bold ph-arrow-left"></i>Team &amp; roles</a><span>/ ${esc(t.n)}</span></div>
      <section class="card"><div class="adm-hero">${ini(t, 'lg')}<div><h1>${esc(t.n)}</h1><div class="meta"><span><i class="ph-bold ph-envelope-simple"></i>${esc(t.email)}</span><span><i class="ph-bold ph-clock"></i>${esc(t.last)}</span><span><i class="ph-bold ph-shield-check"></i>Two-step ${t.st === 'Invited' ? 'not set up yet' : 'on (authenticator app)'}</span></div>
        <div class="row wrap mt-8"><span class="badge no-dot ${t.role === 'super' ? 'b-ink' : 'b-purple'}" id="mp-role">${ROLES[t.role].n}</span>${badge(t.st)}${t.id === ME ? '<span class="badge b-pink no-dot">You</span>' : ''}</div><p class="small muted mt-8">${ROLES[t.role].d}</p></div>
        <div class="actions"><button class="btn btn-ghost" data-mp="role" data-perm="admin"><i class="ph-bold ph-user-switch"></i>Change role</button><button class="btn btn-ghost" data-perm="admin" data-toast="Two-step reset. ${esc(t.s)} will set it up again at next login"><i class="ph-bold ph-key"></i>Reset two-step</button></div></div></section>
      <div class="adm-boxes">${[['lifebuoy', 'Tickets', TICKETS, openT, 'blue'], ['scales', 'Disputes', DISPUTES, dispOpen, 'amber'], ['seal-check', 'Verifications', VERIF, verifOpen, 'purple'], ['bell-ringing', 'Alerts', ALERTS, x => x.st === 'Open', '']].map((b, i) => { const all = b[2].filter(x => x.as === t.id), op = all.filter(b[3]).length; return `<button type="button" class="adm-box" data-mtab="${['tk', 'ds', 'vf', 'al'][i]}"><span class="stat-ic ${b[4]}"><i class="ph-duotone ph-${b[0]}"></i></span><div><b>${op}</b><small>Open ${b[1].toLowerCase()}</small><small class="adm-box-all">${all.length} in total${all.length > op ? `, ${all.length - op} done` : ''}</small></div></button>`; }).join('')}</div>
      <div class="tabs" data-tabs="mp" role="tablist"><button class="tab is-active" data-tab="tk">Tickets</button><button class="tab" data-tab="ds">Disputes</button><button class="tab" data-tab="vf">Verifications</button><button class="tab" data-tab="al">Alerts</button><button class="tab" data-tab="ac">Activity</button></div>
      <div data-pane-of="mp" data-pane="tk"><div id="mp-tk"></div></div><div data-pane-of="mp" data-pane="ds" hidden><div id="mp-ds"></div></div><div data-pane-of="mp" data-pane="vf" hidden><div id="mp-vf"></div></div><div data-pane-of="mp" data-pane="al" hidden><div id="mp-al"></div></div><div data-pane-of="mp" data-pane="ac" hidden><div id="mp-ac"></div></div>`;
  };
  P.member.init = () => {
    const t = tm(body.dataset.tid);
    // A-030: the box of the open tab keeps the selected border
    const tabs = $('[data-tabs="mp"]'), markBox = () => { const on = $('.tab.is-active', tabs); $$('[data-mtab]').forEach(x => { const y = !!on && x.dataset.mtab === on.dataset.tab; x.classList.toggle('is-on', y); x.setAttribute('aria-pressed', String(y)); }); };
    markBox(); new MutationObserver(markBox).observe(tabs, { subtree: true, attributes: true, attributeFilter: ['class'] });
    mount('mp-tk', { noun: 'tickets', per: 8, rows: TICKETS.filter(x => x.as === t.id), filters: [{ l: 'Status', k: 'st', opts: ['New', 'In progress', 'Waiting', 'Resolved'] }], cols: [{ h: 'ID', f: x => `<b>${x.id}</b>` }, { h: 'Subject', f: x => esc(x.t) }, { h: 'Priority', f: x => sevDot(x.pri), csv: x => x.pri }, { h: 'Status', f: x => badge(x.st), csv: x => x.st }, { h: '', noexp: 1, cls: 'r', f: x => `<a class="btn btn-xs btn-ghost" href="../tickets/?open=${x.id}">Open</a>` }] });
    mount('mp-ds', { noun: 'disputes', per: 8, rows: DISPUTES.filter(x => x.as === t.id), cols: [{ h: 'ID', f: x => `<b>${x.id}</b>` }, { h: 'Between', f: x => esc(br(x.bid).n) + ' vs ' + crLink(cr(x.cid)) }, { h: 'Amount', f: x => money(x.amt) }, { h: 'Status', f: x => badge(x.st), csv: x => x.st }, { h: '', noexp: 1, cls: 'r', f: x => `<a class="btn btn-xs btn-ghost" href="../disputes/?open=${x.id}">Open</a>` }] });
    mount('mp-vf', { noun: 'checks', per: 8, rows: VERIF.filter(x => x.as === t.id), cols: [{ h: 'ID', f: x => `<b>${x.id}</b>` }, { h: 'Creator', f: x => crLink(cr(x.cid)) }, { h: 'Check', f: x => esc(x.claim) }, { h: 'Status', f: x => badge(x.st), csv: x => x.st }, { h: '', noexp: 1, cls: 'r', f: x => `<a class="btn btn-xs btn-ghost" href="../verification/?open=${x.id}">Open</a>` }] });
    mount('mp-al', { noun: 'alerts', per: 8, rows: ALERTS.filter(x => x.as === t.id), cols: [{ h: 'Severity', f: x => sevDot(x.sev), csv: x => x.sev }, { h: 'Alert', f: x => esc(x.t) }, { h: 'Status', f: x => badge(x.st), csv: x => x.st }, { h: '', noexp: 1, cls: 'r', f: x => `<a class="btn btn-xs btn-ghost" href="../alerts/?open=${x.id}">Open</a>` }] });
    mount('mp-ac', { noun: 'actions', per: 10, rows: logs().filter(l => l.by === t.id), cols: [{ h: 'When', f: l => l.at }, { h: 'Action', f: l => `<b>${esc(l.act)}</b>` }, { h: 'On', f: l => esc(l.target) }, { h: 'Area', f: l => l.type }] });
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-mtab]'); if (b) { const tb = $(`[data-tabs="mp"] [data-tab="${b.dataset.mtab}"]`); if (tb) tb.click(); return; }
      if (e.target.closest('[data-mp="role"]')) modal({ title: 'Change ' + esc(t.n) + '\'s role', body: field('Role', `<select class="select" id="mr-r">${Object.entries(ROLES).map(([k6, r]) => `<option value="${k6}" ${k6 === t.role ? 'selected' : ''}>${r.n}</option>`).join('')}</select>`, ROLES[t.role].d),
        foot: [{ l: 'Cancel' }, { l: 'Save role', c: 'btn-primary', fn: m => { const r = $('#mr-r', m).value; save('team', t, { role: r }); $('#mp-role').textContent = ROLES[r].n; toast(t.n + ' is now ' + ROLES[r].n); log('Changed role', t.n + ' → ' + ROLES[r].n, 'Team'); } }] });
    });
  };

  /* ---------- AI prompts ---------- */
  const hl = t => esc(t).replace(/\{\{\s*(\w+)\s*\}\}/g, '<span class="v">{{$1}}</span>');
  P.prompts = () => head('Admin · AI', '<span class="pk">Prompts</span>', 'Every AI prompt Social Tap uses. They\'re built into the features, so you can edit them but not add new ones. Editing saves a new version; the live site always uses the latest Live version.')
    + `<section class="ai"><div class="ai-ic"><i class="ph-fill ph-sparkle"></i></div><div class="ai-txt"><h2 id="pr-head">${prHead()}</h2><p>Words in <b>{{double braces}}</b> are variables: the system fills them in (for example the brand's name) before the prompt is sent to the AI.</p></div></section>`
    + '<div id="prompts"></div>';
  P.prompts.init = () => {
    const api = mount('prompts', { noun: 'prompts', title: 'Prompts', search: 'Search prompts, features, text…', per: 10, rows: PROMPTS, minw: 940,
      filters: [{ l: 'Feature', k: 'feat' }, { l: 'Status', k: 'st', opts: ['Live', 'Draft', 'Hidden'] }],
      cols: [{ h: 'Prompt', f: p => `<b>${esc(p.n)}</b><span class="adm-sub">${p.id}</span>`, csv: p => p.n }, { h: 'Feature', f: p => `<span class="badge b-purple no-dot">${esc(p.feat)}</span>`, csv: p => p.feat }, { h: 'Where it\'s used', f: p => esc(p.where) }, { h: 'Variables', f: p => varsOf(p.text).length, csv: p => varsOf(p.text).join(' ') }, { h: 'Version', f: p => `<b>v${p.v}</b>` }, { h: 'Status', f: p => badge(p.st), csv: p => p.st }, { h: 'Last edited', f: p => `${p.up}<span class="adm-sub">${tm(p.by) ? esc(tm(p.by).s) : ''}</span>`, csv: p => p.up },
        { h: '', noexp: 1, cls: 'r', f: p => acts(xbtn('View', 'view', 'btn-soft') + xbtn('Edit', 'edit', 'btn-ghost', 'admin') + xbtn('Duplicate', 'dup', 'btn-ghost', 'admin') + xbtn(p.st === 'Hidden' ? 'Show' : 'Hide', 'hide', 'btn-ghost', 'admin')) }],
      open: (p, a) => view(p, a) });
    onActs(api, (a, p) => { if (a === 'view') view(p, api); if (a === 'edit') edit(p, api); if (a === 'dup') dup(p, api); if (a === 'hide') hide(p, api); });
    function view(p, a) {
      modal({ title: esc(p.n), sub: `${p.id} · ${esc(p.feat)} · v${p.v} · ${badge(p.st)}`, wide: true,
        body: `<dl class="adm-kv"><dt>Where it's used</dt><dd>${esc(p.where)}</dd><dt>Last changed</dt><dd>${p.up} by ${tm(p.by) ? tm(p.by).n : 'Hannah Cole'}</dd></dl>
          <div><p class="lbl">Prompt text</p><div class="adm-code mt-8">${hl(p.text)}</div></div>
          <div><p class="lbl">Variables</p><div class="adm-vars mt-8">${varsOf(p.text).map(v => `<code>{{${v}}}</code>`).join('') || '<span class="muted small">None</span>'}</div></div>
          <div><p class="lbl">Version history</p><div class="adm-hist mt-8">${p.hist.map((h, i) => `<div><b>v${h.v}</b><span>${esc(h.note)}<span class="adm-sub">${tm(h.by) ? tm(h.by).n : ''}</span></span><span class="xs muted">${esc(h.at)}</span>${i ? `<button type="button" class="btn btn-xs btn-ghost" data-restore="${h.v}" data-perm="admin"><i class="ph-bold ph-clock-counter-clockwise"></i>Restore</button>` : '<span class="badge b-green no-dot">Current</span>'}</div>`).join('')}</div></div>`,
        after: m => { m.addEventListener('click', e => { const b = e.target.closest('[data-restore]'); if (b) { const v = +b.dataset.restore; $('[data-close]', m) ? $('[data-close]', m).click() : null; setTimeout(() => restore(p, v, a), 60); } }); },
        foot: [{ l: p.st === 'Hidden' ? 'Show' : 'Hide', perm: 'admin', fn: () => hide(p, a) }, { l: 'Duplicate', i: 'copy', perm: 'admin', fn: () => dup(p, a) }, { l: 'Edit', c: 'btn-primary', i: 'pencil-simple', perm: 'admin', fn: () => { setTimeout(() => edit(p, a), 50); } }] });
    }
    const nextP = () => 'p' + (Math.max(...PROMPTS.map(x => +String(x.id).replace(/\D/g, '') || 0)) + 1);
    function edit(p, a) {
      const isNew = !p;
      modal({ title: isNew ? 'Add a prompt' : 'Edit "' + esc(p.n) + '"', sub: isNew ? 'It starts at version 1.' : `Saving creates v${p.v + 1}. The current v${p.v} stays in the history.`, wide: true,
        body: `<div class="grid g-2" style="gap:14px">${field('Name', `<input class="input" id="pe-n" value="${esc(p ? p.n : '')}" placeholder="e.g. Event recap writer">`)}${field('Feature', `<select class="select" id="pe-f">${Array.from(new Set(PROMPTS.map(x => x.feat))).map(f => `<option ${p && p.feat === f ? 'selected' : ''}>${esc(f)}</option>`).join('')}</select>`)}</div>
          <div class="grid g-2" style="gap:14px">${field('Where it\'s used', `<input class="input" id="pe-w" value="${esc(p ? p.where : '')}" placeholder="Page and step">`)}${field('Status', `<select class="select" id="pe-s">${['Draft', 'Live', 'Hidden'].map(s => `<option ${(p ? p.st : 'Draft') === s ? 'selected' : ''}>${s}</option>`).join('')}</select>`)}</div>
          ${field('Prompt text', `<textarea class="textarea adm-prompt" id="pe-t" placeholder="Write the instructions. Use {{variable_name}} for things the system fills in.">${esc(p ? p.text : '')}</textarea>`, 'Variables found: <span id="pe-v">' + (p ? varsOf(p.text).map(v => '{{' + v + '}}').join(', ') : 'none') + '</span>')}
          ${isNew ? '' : field('What changed? <span class="pk">*</span>', '<input class="input" id="pe-note" placeholder="e.g. Shorter output, added UK ad rules">', 'Saved in the version history')}
          <p class="adm-err" id="pe-e"></p>`,
        after: m => { $('#pe-t', m).oninput = e => { $('#pe-v', m).textContent = varsOf(e.target.value).map(v => '{{' + v + '}}').join(', ') || 'none'; }; },
        foot: [{ l: 'Cancel' }, { l: isNew ? 'Add prompt' : `Save as v${p.v + 1}`, c: 'btn-primary', i: 'floppy-disk', fn: m => {
          const n = $('#pe-n', m).value.trim(), f = $('#pe-f', m).value, w = $('#pe-w', m).value.trim(), s = $('#pe-s', m).value, t = $('#pe-t', m).value.trim(), note = isNew ? 'First version' : $('#pe-note', m).value.trim();
          if (!n || !w) { $('#pe-e', m).textContent = 'Add a name and where it\'s used.'; return false; }
          if (t.length < 20) { $('#pe-e', m).textContent = 'The prompt text is too short.'; return false; }
          if (!note) { $('#pe-e', m).textContent = 'Say what changed. It goes in the version history.'; return false; }
          if (isNew) { const np = { id: nextP(), n, feat: f, where: w, text: t, v: 1, st: s, up: 'Today', by: ME, hist: [{ v: 1, text: t, note, by: ME, at: 'Today' }] }; a.insertAt(np, 1); toast(`"${n}" added`); log('Added prompt', n, 'Prompts'); }
          else { const old = p.text; Object.assign(p, { n, feat: f, where: w, text: t, st: s, v: p.v + 1, up: 'Today', by: ME }); if (p.hist[0] && p.hist[0].text == null) p.hist[0].text = old; p.hist.unshift({ v: p.v, text: t, note, by: ME, at: 'Today' }); a.refresh(p); toast(`"${n}" saved as v${p.v}`); log(`Edited prompt (v${p.v})`, n + ': ' + note, 'Prompts'); }
          savePrompts();
        } }] });
    }
    // Restore a past version: its text comes back as a new version, so nothing is lost
    function restore(p, v, a) {
      const h = p.hist.find(x => x.v === v); if (!h) return;
      modal({ title: `Restore v${v} of "${esc(p.n)}"?`, sub: `It comes back as v${p.v + 1}. The current v${p.v} stays in the history.`, wide: true,
        body: `<div><p class="lbl">v${v} text</p><div class="adm-code mt-8">${hl(h.text || p.text)}</div></div>`,
        foot: [{ l: 'Cancel' }, { l: `Restore as v${p.v + 1}`, c: 'btn-primary', i: 'clock-counter-clockwise', perm: 'admin', fn: () => {
          if (p.hist[0] && p.hist[0].text == null) p.hist[0].text = p.text;
          Object.assign(p, { text: h.text || p.text, v: p.v + 1, up: 'Today', by: ME }); p.hist.unshift({ v: p.v, text: p.text, note: 'Restored v' + v, by: ME, at: 'Today' });
          savePrompts(); a.refresh(p); toast(`"${p.n}" restored from v${v} (now v${p.v})`); log(`Restored prompt (v${v} → v${p.v})`, p.n, 'Prompts');
        } }] });
    }
    function dup(p, a) { const np = Object.assign(JSON.parse(JSON.stringify(p)), { id: nextP(), n: p.n + ' (copy)', v: 1, st: 'Draft', up: 'Today', by: ME }); np.hist = [{ v: 1, text: p.text, note: 'Copied from ' + p.n + ' v' + p.v, by: ME, at: 'Today' }]; a.insertAt(np, 1); savePrompts(); toast(`Copied as "${np.n}" (Draft)`); log('Duplicated prompt', p.n + ' → ' + np.n, 'Prompts'); }
    function hide(p, a) { p.st = p.st === 'Hidden' ? 'Live' : 'Hidden'; savePrompts(); a.refresh(p); toast(p.st === 'Hidden' ? `"${p.n}" hidden. The feature uses its built-in fallback` : `"${p.n}" is live again`); log(p.st === 'Hidden' ? 'Hid prompt' : 'Showed prompt', p.n, 'Prompts'); }
  };

  /* ---------- Reports ---------- */
  // A-078: every number comes from the same records as the Brands, Creators, Campaigns and Payments pages
  const REP = (() => {
    const M = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], mon = d => M.indexOf(String(d).split(' ')[1]);
    const tx = TX.filter(t => t.st !== 'Refunded').reduce((x, t) => x + t.amt, 0), po = PAYOUTS.filter(p => p.st === 'Paid').reduce((x, p) => x + p.amt, 0);   // December, as on Payments and the Overview
    const spend = [240, 380, 520, 610, 690, 880, 1140, 2242, tx], pay = [0, 210, 380, 520, 640, 830, 1080, 1630, po], camp = [1, 1, 1, 1, 2, 1, 2, 5, 9], bc = [0, 0, 1, 0, 1, 0, 1, 2, 5];
    const upTo = (l, i) => l.filter(x => x.st === 'Active' && mon(x.joined) <= i).length;
    const rows = M.map((m, i) => ({ id: 'mo' + i, m: m + ' 2026', q: 'Q' + (2 + Math.floor(i / 3)), sb: BRANDS.filter(b => mon(b.joined) === i).length, sc: CREATORS.filter(c => mon(c.joined) === i).length, ab: upTo(BRANDS, i), ac: upTo(CREATORS, i), camp: camp[i], bc: bc[i], spend: spend[i], pay: pay[i] }));
    rows.forEach(r => { r.su = r.sb + r.sc; });
    // sign-ups per week, 13 weeks ending 15 December
    const end = Date.UTC(2026, 11, 15), day = 864e5, FULL = ['Jan', 'Feb', 'Mar'].concat(M), at = d => { const p = String(d).split(' '); return Date.UTC(+p[2], FULL.indexOf(p[1]), +p[0]); };
    const inWeek = (l, i) => l.filter(x => { const t = at(x.joined), e = end - (12 - i) * 7 * day; return t > e - 7 * day && t <= e; }).length;
    const weeks = Array.from({ length: 13 }, (_, i) => inWeek(BRANDS, i) + inWeek(CREATORS, i));
    return { rows, weeks, wb: inWeek(BRANDS, 12), wc: inWeek(CREATORS, 12) };
  })();
  P.reports = () => head('Admin · Insights', 'Reports', 'How Social Tap is doing. Export any table to CSV.', `<select class="select" id="rp-range" aria-label="Date range"><option value="1">This month</option><option value="3">Last 3 months</option><option value="9">Since launch (April)</option></select>`)
    + `<section class="grid g-3" id="rp-stats"></section>
      <section class="grid g-2">
        <div class="card"><div class="card-head"><div><h2><i class="ph-duotone ph-user-plus"></i>Sign-ups</h2><p>Brands and creators per week</p></div></div><div class="chart" data-points="${REP.weeks.join(',')}" data-labels="22 Sep,20 Oct,17 Nov,15 Dec" data-peak="${Math.max(...REP.weeks)}"></div></div>
        <div class="card"><div class="card-head"><div><h2><i class="ph-duotone ph-currency-gbp"></i>Brand spend</h2><p>£ per month</p></div></div><div class="chart" data-points="${REP.rows.map(r => r.spend).join(',')}" data-labels="Apr,Jun,Aug,Oct,Dec" data-peak="${money(REP.rows[8].spend)}"></div></div>
      </section>
      <section class="card"><div class="card-head"><div><h2><i class="ph-duotone ph-table"></i>Month by month</h2></div></div><div id="rp-month"></div></section>
      <section class="card"><div class="card-head"><div><h2><i class="ph-duotone ph-sparkle"></i>AI usage by feature</h2><p>Calls, speed, success and cost per prompt this month</p></div><a class="link" href="../prompts/">Manage prompts <i class="ph-bold ph-arrow-right"></i></a></div><div id="rp-ai"></div></section>`;
  P.reports.init = () => {
    const pl = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
    const draw = m => {
      const cut = REP.rows.slice(-m), sum = k => cut.reduce((x, r) => x + r[k], 0), prev = REP.rows.slice(-2 * m, -m), p0 = prev.length === m ? prev.reduce((x, r) => x + r.spend, 0) : 0, up = p0 ? Math.round((sum('spend') / p0 - 1) * 100) : 0;
      const s = [['user-plus', '', 'Sign-ups', sum('su'), `<a href="../brands/">${pl(sum('sb'), 'brand')}</a> · <a href="../creators/">${pl(sum('sc'), 'creator')}</a>`, '../creators/'], ['storefront', 'purple', 'Active brands', BRANDS.filter(b => b.st === 'Active').length, 'of ' + BRANDS.length + ' today', '../brands/?status=Active'], ['users-three', 'blue', 'Active creators', CREATORS.filter(c => c.st === 'Active').length, 'of ' + CREATORS.length + ' today', '../creators/?status=Active'], ['megaphone', 'amber', 'Campaigns created', sum('camp'), sum('bc') + ' broadcast · ' + (sum('camp') - sum('bc')) + ' invite', '../campaigns/'], ['wallet', 'green', 'Brand spend', money(sum('spend')), p0 ? (up >= 0 ? '+' : '') + up + '% on ' + (m === 1 ? 'last month' : 'the 3 months before') : 'Since April 2026', '../payments/#transactions'], ['coins', '', 'Creator payouts', money(sum('pay')), 'Paid out automatically', '../payments/#payouts']];
      $('#rp-stats').innerHTML = s.map(x => { const go = PAGES[AS].includes(x[5].split('/')[1]);   // QA A-066: each box opens its records, when the role can see them
        return `<div class="stat${go ? ' adm-go' : ''}"><div class="stat-ic ${x[1]}"><i class="ph-duotone ph-${x[0]}"></i></div><div><div class="stat-label">${go ? `<a class="adm-go-a" href="${x[5]}">${x[2]}</a>` : x[2]}</div><div class="stat-val">${x[3]}</div><div class="stat-foot"><span>${go ? x[4] : x[4].replace(/<[^>]+>/g, '')}</span></div></div>${go ? '<i class="ph-bold ph-arrow-right adm-go-i" aria-hidden="true"></i>' : ''}</div>`; }).join('');
    };
    draw(1);
    $('#rp-range').onchange = e => { draw(+e.target.value); toast('Showing ' + e.target.selectedOptions[0].text.toLowerCase()); };
    mount('rp-month', { noun: 'months', title: 'Monthly summary', search: 'Search months…', per: 10, rows: REP.rows.slice().reverse(), filters: [{ l: 'Quarter', k: 'q', opts: ['Q4', 'Q3', 'Q2'] }],
      cols: [{ h: 'Month', f: r => `<b>${r.m}</b>` }, { h: 'Sign-ups', f: r => r.su }, { h: 'Active brands', f: r => r.ab }, { h: 'Active creators', f: r => r.ac }, { h: 'Campaigns created', f: r => r.camp }, { h: 'Brand spend', f: r => money(r.spend) }, { h: 'Payouts', f: r => money(r.pay) }] });
    const ai = PROMPTS.map((p, i) => ({ id: 'ai' + p.id, n: p.n, feat: p.feat, calls: [420, 260, 180, 175, 1340, 610, 380, 520, 360, 140, 330, 2210, 690, 470, 0][i] || 50, ms: [2.1, 3.4, 1.8, 1.2, 2.9, 2.4, 1.9, 1.1, 1.3, .8, 2.6, 2.2, 1.5, 1.0, 1.7][i] || 1.5, ok: [99, 98, 99, 100, 97, 96, 99, 82, 98, 99, 97, 99, 99, 98, 0][i] || 95 }));
    mount('rp-ai', { noun: 'prompts', title: 'AI usage', search: 'Search features…', per: 10, rows: ai, filters: [{ l: 'Feature', k: 'feat' }],
      cols: [{ h: 'Prompt', f: r => `<b>${esc(r.n)}</b>` }, { h: 'Feature', f: r => esc(r.feat) }, { h: 'Calls', f: r => r.calls.toLocaleString('en-GB') }, { h: 'Avg. time', f: r => r.ms + 's' }, { h: 'Success', f: r => r.calls ? `<span class="${r.ok < 90 ? 'adm-flag bad' : ''}">${r.ok}%</span>` : '—', csv: r => r.ok + '%' }, { h: 'Cost', f: r => '£' + (r.calls * 0.004 * (1 + r.ms / 3)).toFixed(2) }] });
  };

  /* ---------- Settings ---------- */
  P.settings = () => {
    const sw = (id, on, dis) => `<label class="toggle"><input type="checkbox" id="${id}" ${on ? 'checked' : ''} ${dis ? 'disabled' : ''}><span></span></label>`;
    const S = LS.get('st-adm-settings', {});
    return head('Admin · Platform', 'Settings', 'Platform rules, categories and admin security. Only Super admins can change these.')
      + `<div class="adm-set"><nav class="adm-set-nav" aria-label="Settings sections"><a href="#set-platform"><i class="ph-duotone ph-sliders"></i>Platform</a><a href="#set-cats"><i class="ph-duotone ph-tag"></i>Categories</a><a href="#set-banned"><i class="ph-duotone ph-prohibit"></i>Banned industries</a><a href="#set-security"><i class="ph-duotone ph-shield-check"></i>Admin security</a></nav>
      <div class="stack" style="gap:20px">
        <section class="card" id="set-platform"><div class="card-head"><h2><i class="ph-duotone ph-sliders"></i>Platform</h2></div>
          <div class="adm-row"><div><b>Platform fee</b><small>Taken from what brands pay creators</small></div><select class="select" id="s-fee">${[8, 10, 12, 15].map(v => `<option ${(S.fee || 10) == v ? 'selected' : ''} value="${v}">${v}%</option>`).join('')}</select></div>
          <div class="adm-row"><div><b>Payout delay</b><small>Days after the brand approves content</small></div><select class="select" id="s-delay">${[3, 7, 14].map(v => `<option ${(S.delay || 7) == v ? 'selected' : ''} value="${v}">${v} days</option>`).join('')}</select></div>
          <div class="adm-row"><div><b>Minimum payout</b><small>Smaller amounts roll over to the next payout</small></div><input class="input" id="s-min" value="${S.min || '£10.00'}"></div>
          <div class="adm-row"><div><b>Broadcast campaigns need approval</b><small>An admin checks them before every creator can see them</small></div>${sw('s-bc', S.bc !== false)}</div>
          <div class="adm-row"><div><b>Creators must be 18+</b><small>Required by law for paid promotion</small></div>${sw('s-age', true, true)}</div>
          <div class="adm-row"><div><b>Self-reported numbers need a check</b><small>Adds them to the verification queue</small></div>${sw('s-self', S.self !== false)}</div>
          <div class="row mt-16"><button class="btn btn-primary" data-save="Platform settings" data-perm="admin"><i class="ph-bold ph-floppy-disk"></i>Save</button></div></section>
        <section class="card" id="set-cats"><div class="card-head"><div><h2><i class="ph-duotone ph-tag"></i>Categories</h2><p>The options brands and creators pick from</p></div></div>
          <div class="tabs" data-tabs="cat" role="tablist"><button class="tab is-active" data-tab="ind">Industries</button><button class="tab" data-tab="ct">Content types</button><button class="tab" data-tab="int">Interests</button></div>
          <div data-pane-of="cat" data-pane="ind" class="mt-16"><div id="cat-ind"></div></div><div data-pane-of="cat" data-pane="ct" class="mt-16" hidden><div id="cat-ct"></div></div><div data-pane-of="cat" data-pane="int" class="mt-16" hidden><div id="cat-int"></div></div></section>
        <section class="card" id="set-banned"><div class="card-head"><div><h2><i class="ph-duotone ph-prohibit"></i>Banned industries</h2><p>Brands in these can't sign up, and the AI checks campaigns against this list</p></div></div><div id="cat-ban"></div></section>
        <section class="card" id="set-security"><div class="card-head"><h2><i class="ph-duotone ph-shield-check"></i>Admin security</h2></div>
          <div class="adm-row"><div><b>Two-step for every admin</b><small>Always on. A code is asked for at every login</small></div>${sw('s-2fa', true, true)}</div>
          <div class="adm-row"><div><b>Two-step method</b><small>For new team members</small></div><select class="select" id="s-2m"><option>Authenticator app</option><option ${S.m === 'Email code' ? 'selected' : ''}>Email code</option></select></div>
          <div class="adm-row"><div><b>Sign out after</b><small>No activity for this long</small></div><select class="select" id="s-to">${['15 minutes', '30 minutes', '1 hour'].map(v => `<option ${(S.to || '30 minutes') === v ? 'selected' : ''}>${v}</option>`).join('')}</select></div>
          <div class="adm-row"><div><b>Alert on login from a new country</b><small>Raises an alert for the Super admin</small></div>${sw('s-geo', S.geo !== false)}</div>
          <div class="row mt-16"><button class="btn btn-primary" data-save="Admin security" data-perm="admin"><i class="ph-bold ph-floppy-disk"></i>Save</button></div></section>
      </div></div>`;
  };
  // Mock AI check for new categories (Neil, 15 Dec): duplicates, offensive words, too vague, not a real word
  const catCheck = (v, rows) => {
    const base = x => x.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim().replace(/ies$/, 'y').replace(/(?<!s)s$/, '');
    const dup = rows.find(r => base(r.n) === base(v));
    if (dup) return `"${dup.n}" is already on the list.`;
    if (/\b(fuck|shit|cunt|bitch|bastard|wank|twat|slag|whore|nazi|retard|porn|sex(y|ual)?|nude|racis|kill)/i.test(v)) return 'It could offend people, so it can\'t be a category.';
    if (/^(other|others|misc|miscellaneous|stuff|things?|general|various|n\/?a|none|test|any|anything|everything|random|etc|business|people|content|stuff and things)$/i.test(v) || v.replace(/[^a-z]/gi, '').length < 3) return 'Too vague: brands and creators wouldn\'t know what it means. Try something more specific.';
    if (v.length > 40) return 'Too long. Keep it under 40 characters.';
    if (v.split(/[\s&/-]+/).some(w => w.length > 3 && (!/[aeiouy]/i.test(w) || /[bcdfghjklmnpqrstvwxz]{5,}/i.test(w)))) return 'It doesn\'t look like a real word. Check the spelling.';
    return '';
  };
  // the menu marks the section on screen, or the one just picked, and stays in view (same way as the brand guide, QA A-082)
  const secMenu = nav => {
    const links = $$('a[href^="#"]', nav), secs = links.map(a => document.getElementById(a.getAttribute('href').slice(1)));
    let now = -1, aim = -1, busy = false;
    const mark = () => {
      busy = false; let k = 0; secs.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .4) k = i; });
      if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) k = secs.length - 1;
      if (aim > -1) k = aim;
      if (k === now) return;
      now = k; links.forEach((l, i) => { l.classList.toggle('is-on', i === k); if (i === k) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current'); });
      if (nav.scrollWidth > nav.clientWidth) { const n = nav.getBoundingClientRect(), r = links[k].getBoundingClientRect(); nav.scrollTo({ left: nav.scrollLeft + r.left + r.width / 2 - n.left - n.width / 2, behavior: 'smooth' }); }
    };
    const pick = (k, smooth) => { aim = k; mark(); secs[k].scrollIntoView({ block: 'start', behavior: smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto' }); };
    addEventListener('scroll', () => { if (!busy) { busy = true; requestAnimationFrame(mark); } }, { passive: true });
    addEventListener('resize', mark);
    nav.addEventListener('click', e => { const a = e.target.closest('a'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); history.replaceState(null, '', a.getAttribute('href')); pick(links.indexOf(a), true); });
    ['wheel', 'touchmove', 'keydown', 'pointerdown'].forEach(n => addEventListener(n, () => { aim = -1; }, { passive: true }));
    addEventListener('load', () => { const k = secs.findIndex(s => '#' + s.id === location.hash); if (k > -1) pick(k); });
    mark();
  };
  P.settings.init = () => {
    secMenu($('.adm-set-nav'));
    const cat = (id, title, items, noun, extra) => {
      const rows = items.map((n, i) => ({ id: id + i, n: Array.isArray(n) ? n[0] : n, x: Array.isArray(n) ? n[1] : ((i * 7) % 23) + 2 }));
      const a = mount(id, { noun, title, rows, per: 10, search: 'Search ' + noun + '…', filters: [id === 'cat-ban' ? { l: 'Why', k: 'x' } : { l: 'Used by', k: r => r.x >= 10 ? '10 or more accounts' : 'Under 10 accounts', opts: ['10 or more accounts', 'Under 10 accounts'] }],
        extra: `<span class="adm-add" style="margin:0;flex:1 1 260px" data-perm="admin"><input class="input" id="${id}-in" placeholder="Add ${extra || 'one'}"><button type="button" class="btn btn-ghost" data-add="${id}"><i class="ph-bold ph-plus"></i>Add</button></span><p class="adm-err adm-cat-err" id="${id}-err" aria-live="polite"></p>`,
        cols: [{ h: 'Name', f: r => `<b>${esc(r.n)}</b>${r.ai ? ' <span class="adm-flag ok"><i class="ph-bold ph-sparkle"></i>Checked by AI</span>' : ''}`, csv: r => r.n }, { h: id === 'cat-ban' ? 'Why' : 'Used by', f: r => id === 'cat-ban' ? esc(r.x) : r.x + ' accounts' }, { h: '', noexp: 1, cls: 'r', f: () => acts(xbtn('Remove', 'rm', 'btn-ghost', 'admin')) }] });
      onActs(a, (k7, r) => { if (k7 === 'rm') { a.remove(r); toast(`"${r.n}" removed`); log('Removed ' + (id === 'cat-ban' ? 'banned industry' : 'category'), r.n, 'Settings'); } });
      a.el.addEventListener('click', e => {
        if (!e.target.closest(`[data-add="${id}"]`)) return;
        const inp = $(`#${id}-in`), err = $(`#${id}-err`), btn = e.target.closest('[data-add]'), v = inp.value.trim().replace(/\s+/g, ' ');
        if (!v) { err.textContent = 'Type a name first.'; return; }
        btn.disabled = true; btn.innerHTML = '<i class="ph-bold ph-spinner-gap"></i>AI checking…'; err.textContent = '';
        setTimeout(() => {
          btn.disabled = false; btn.innerHTML = '<i class="ph-bold ph-plus"></i>Add';
          const why = catCheck(v, a.rows);
          if (why) { err.innerHTML = '<i class="ph-bold ph-sparkle"></i> Not added. ' + esc(why); log('AI check refused ' + (id === 'cat-ban' ? 'banned industry' : 'category'), v + ' · ' + why, 'Settings'); return; }
          a.add({ id: id + Date.now(), n: v, ai: true, x: id === 'cat-ban' ? 'Added by ' + MINE.s : 0 }); inp.value = '';
          toast(`"${v}" added. Checked by AI`); log('Added ' + (id === 'cat-ban' ? 'banned industry' : 'category') + ' (AI checked)', v, 'Settings');
        }, 700);
      });
    };
    cat('cat-ind', 'Industries', ['Coffee shop', 'Restaurant', 'Bar & pub', 'Brewery', 'Bakery', 'Fitness', 'Beauty', 'Hair & barber', 'Retail', 'Fashion', 'Grocery', 'Events', 'Childcare', 'Health', 'Florist', 'Home & garden', 'Travel', 'Education', 'Tech', 'Charity'], 'industries', 'an industry');
    cat('cat-ct', 'Content types', ['Short videos', 'Long videos', 'Photos', 'Stories', 'Voiceovers', 'UGC ads', 'Reviews', 'How-tos & recipes', 'Live streams', 'Blog posts', 'Podcasts', 'Graphics'], 'content types', 'a content type');
    cat('cat-int', 'Interests', ['Food & drink', 'Lifestyle', 'Travel', 'Fitness & wellbeing', 'Fashion', 'Technology', 'Gaming', 'Events', 'Home & garden', 'Parenting & family', 'Music', 'Sport', 'Beauty', 'Pets', 'Books', 'Vegan food', 'Local community', 'Student life'], 'interests', 'an interest');
    cat('cat-ban', 'Banned industries', [['Gambling and betting', 'UK ad rules and our values'], ['Vapes and e-cigarettes', 'Can\'t be promoted on social media'], ['Weapons', 'Our values'], ['Payday loans', 'Harmful to people on low incomes'], ['Adult content', 'Our values'], ['Crypto trading', 'High-risk financial promotion'], ['Weight-loss pills', 'Health claims rules'], ['Tobacco', 'Illegal to advertise in the UK']], 'banned industries', 'a banned industry');
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-save]'); if (!b) return;
      LS.set('st-adm-settings', { fee: $('#s-fee').value, delay: $('#s-delay').value, min: $('#s-min').value, bc: $('#s-bc').checked, self: $('#s-self').checked, m: $('#s-2m').value, to: $('#s-to').value, geo: $('#s-geo').checked });
      toast(b.dataset.save + ' saved'); log('Changed setting', b.dataset.save, 'Settings');
    });
  };

  /* ---------- Activity log ---------- */
  P.activity = () => head('Admin · Audit', 'Activity <span class="pk">log</span>', 'Who did what in the admin portal. It can\'t be edited or deleted.') + '<div id="activity"></div>';
  P.activity.init = () => mount('activity', { noun: 'actions', title: 'Activity log', search: 'Search actions…', per: 10, rows: logs(),
    filters: [{ l: 'Who', k: l => tm(l.by) ? tm(l.by).n : '' }, { l: 'Area', k: 'type' }],
    cols: [{ h: 'When', f: l => l.at }, { h: 'Who', f: l => who(l.by), csv: l => tm(l.by) ? tm(l.by).n : '' }, { h: 'Action', f: l => `<b>${esc(l.act)}</b>` }, { h: 'On', f: l => esc(l.target) }, { h: 'Area', f: l => `<span class="badge no-dot">${esc(l.type)}</span>`, csv: l => l.type }] });

  /* ---------- Login ---------- */
  P.login = () => `<div class="adm-login"><div class="adm-login-box">
    <a class="logo" href="../../"><img src="${IMG}logo.svg" alt="Social Tap"></a>
    <div id="al-1"><span class="eyebrow mt-16" style="margin-top:18px">Admin portal</span><h1>Team <span class="pk">log in</span></h1><p class="sub">For the Social Tap team only. Brands and creators log in <a class="link" href="../../login/">here</a>.</p>
      <form id="al-f" novalidate><div class="field"><label for="al-e">Work email</label><div class="input-ic"><i class="ph-bold ph-envelope-simple"></i><input class="input" id="al-e" type="email" autocomplete="username" placeholder="name@socialtap.co.uk"></div></div>
        <div class="field"><label for="al-p">Password</label><div class="input-ic"><i class="ph-bold ph-lock"></i><input class="input" id="al-p" type="password" autocomplete="current-password" placeholder="Your password"></div></div>
        <p class="adm-err" id="al-x" role="alert"></p><button class="btn btn-primary btn-lg btn-block" type="submit">Continue <i class="ph-bold ph-arrow-right"></i></button></form></div>
    <div id="al-2" hidden><span class="eyebrow" style="margin-top:18px">Two-step check</span><h1>Enter your <span class="pk">code</span></h1><p class="sub">Two-step is required for every admin. Open your authenticator app and enter the 6-digit code for <b class="strong" id="al-who"></b>.</p>
      <form id="al-g" novalidate><div class="otp">${'<input inputmode="numeric" maxlength="1" aria-label="Digit">'.repeat(6)}</div><p class="adm-err" id="al-y" role="alert"></p><p class="demo-code" data-demo-code><i class="ph-bold ph-info"></i><span>This is a demo, so no real code is sent. Type any 6 digits.</span></p>
        <button class="btn btn-primary btn-lg btn-block" type="submit"><i class="ph-bold ph-shield-check"></i>Verify and log in</button></form>
      <div class="adm-login-foot"><button type="button" id="al-fill"><i class="ph-bold ph-magic-wand"></i>Prototype: fill a code</button><button type="button" id="al-back"><i class="ph-bold ph-arrow-left"></i>Change email</button></div></div>
    <div class="adm-login-foot"><button type="button" id="al-demo"><i class="ph-bold ph-user"></i>Prototype: fill demo details</button><a href="../../"><i class="ph-bold ph-squares-four"></i>All screens</a></div>
  </div></div>`;
  P.login.init = () => {
    $('#al-demo').onclick = () => { $('#al-e').value = 'hannah@socialtap.co.uk'; $('#al-p').value = 'demo-only-123'; $('#al-x').textContent = ''; };
    $('#al-f').onsubmit = e => {
      e.preventDefault(); const em = $('#al-e').value.trim(), pw = $('#al-p').value;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { $('#al-x').textContent = 'Enter your work email.'; return; }
      if (pw.length < 8) { $('#al-x').textContent = 'Enter your password (8 or more characters).'; return; }
      $('#al-who').textContent = em; $('#al-1').hidden = true; $('#al-2').hidden = false; $('.otp input').focus();
    };
    $('#al-back').onclick = () => { $('#al-2').hidden = true; $('#al-1').hidden = false; };
    $('#al-fill').onclick = () => { '482917'.split('').forEach((d, i) => $$('.otp input')[i].value = d); $('#al-y').textContent = ''; };
    $('#al-g').onsubmit = e => { e.preventDefault(); const c = $$('.otp input').map(i => i.value).join(''); if (!/^\d{6}$/.test(c)) { $('#al-y').textContent = 'Enter all 6 digits.'; return; } const em = $('#al-e').value.trim().toLowerCase(), who2 = byEmail(em); LS.set('st-adm-me', em); LS.set('st-adm-as', who2 ? who2.role : 'super'); try { localStorage.removeItem('st-adm-out'); } catch (er) { /* private mode */ } location.href = '../overview/'; };
  };

  /* ================= Render ================= */
  const pageOf = { brand: 'brands', creator: 'creators', member: 'overview' };
  const allowed = PAGE === 'login' || PAGES[AS].includes(pageOf[PAGE] || PAGE);
  // a wrong ID in the address says "not found" instead of showing another record (QA W-093)
  const REC = { brand: ['Brand', 'brands', 'Brands', v => BRANDS.some(x => x.id === v)], creator: ['Creator', 'creators', 'Creators', v => CREATORS.concat(SELLERS).some(x => x.id === v)], member: ['Team member', 'team', 'Team &amp; roles', v => !!tm(v)] }[PAGE], RID = Q.get('id');
  if (MAIN && allowed && REC && RID && !REC[3](RID)) {
    MAIN.innerHTML = `<div class="page-head"><div><div class="crumbs"><a href="../${REC[1]}/"><i class="ph-bold ph-arrow-left"></i>${REC[2]}</a><span>/ Not found</span></div><h1 class="mt-8">${REC[0]} <span class="pk">not found</span></h1></div></div>
      <section class="card mt-16 st-nf"><i class="ph-duotone ph-magnifying-glass"></i><h2>We can't find “${esc(RID.slice(0, 40))}”</h2><p>The link may be old or mistyped. Check the ID, or pick one from the list.</p><a class="btn btn-primary" href="../${REC[1]}/">Back to ${REC[2]}</a></section>`;
  } else if (MAIN && P[PAGE]) {
    if (allowed) { MAIN.innerHTML = P[PAGE](); if (P[PAGE].init) P[PAGE].init(); }
    else MAIN.innerHTML = `<div class="card adm-noaccess"><i class="ph-duotone ph-lock-key"></i><h2>The ${ROLES[AS].n} role can't open this page</h2><p>${AS === MY_ROLE ? 'Ask a Super admin if you need it.' : `You're previewing the portal as ${ROLES[AS].n}. Switch "Viewing as" back to ${ROLES[MY_ROLE].n} to see it.`}</p>${AS === MY_ROLE ? '<a class="btn btn-primary" href="../overview/">Back to the overview</a>' : `<button class="btn btn-primary" data-viewas="${MY_ROLE}">Back to ${ROLES[MY_ROLE].n}</button>`}</div>`;
  }

  // after app.js has built the shell
  document.addEventListener('DOMContentLoaded', () => {
    const sel = $('#adm-viewas');
    if (sel) {
      sel.innerHTML = Object.entries(ROLES).map(([k8, r]) => `<option value="${k8}" ${k8 === AS ? 'selected' : ''} data-full="${r.n}" data-short="${({ super: 'Super', moderator: 'Moderator', mod: 'Moderator', content: 'Moderator' })[k8] || (r.n === 'Content moderator' ? 'Moderator' : r.n.split(' ')[0])}">${r.n}</option>`).join('');
      // QA 0cfc587: short role names on phones so the box never cuts the text off
      const mq = matchMedia('(max-width: 680px)'), fit = () => [...sel.options].forEach(o => o.textContent = mq.matches ? o.dataset.short : o.dataset.full); fit(); mq.addEventListener('change', fit);
      sel.onchange = () => { LS.set('st-adm-as', sel.value); location.reload(); };
      $$('.nav a[data-nav]').forEach(a => { if (!PAGES[AS].includes(a.dataset.nav)) a.hidden = true; });
      const navCounts = () => { const cnt = { alerts: ALERTS.filter(a => a.st === 'Open').length, tickets: TICKETS.filter(openT).length, 'course-requests': CREQS.filter(r => r.st === 'New').length, messages: MAILS.filter(m => m.folder === 'inbox' && m.state === 'new').length, verification: VERIF.filter(verifOpen).length, disputes: DISPUTES.filter(dispOpen).length };
      Object.entries(cnt).forEach(([k9, v]) => { const c = $(`.nav a[data-nav="${k9}"] .count`); if (c) { c.textContent = v; c.classList.toggle('is-zero', !v); } }); };
      navCounts(); window.__stNav = navCounts;
      if (AS !== MY_ROLE) {
        const b = document.createElement('div'); b.className = 'adm-preview';
        b.innerHTML = `<i class="ph-duotone ph-eye"></i><span>Viewing as <b>${ROLES[AS].n}</b>: ${ROLES[AS].d} Buttons they can't use are hidden.</span><button class="btn btn-sm btn-primary" data-viewas="${MY_ROLE}">Back to ${ROLES[MY_ROLE].n}</button>`;
        MAIN.insertBefore(b, MAIN.firstChild);
        const me = $('[data-adm-me-role]'); if (me) me.textContent = 'Previewing ' + ROLES[AS].n;
      }
    }
    document.addEventListener('click', e => { const v = e.target.closest('[data-viewas]'); if (v) { LS.set('st-adm-as', v.dataset.viewas); location.reload(); } });
    // ?open=ID opens that item's pop-out (links from the overview widgets and alerts)
    const o = Q.get('open');
    const qs = Q.get('q'); if (qs) setTimeout(() => { const i = LISTS[0] && document.getElementById(LISTS[0].o.id + '-q'); if (i) { i.value = qs; i.dispatchEvent(new Event('input', { bubbles: true })); } }, 60);
    const sv = Q.get('status'); if (sv) setTimeout(() => { const s = [...document.querySelectorAll('main select')].find(x => [...x.options].some(o => o.value === sv || o.text === sv)); if (s) { s.value = [...s.options].find(o => o.value === sv || o.text === sv).value; s.dispatchEvent(new Event('change', { bubbles: true })); } }, 60);
    const bx = Q.get('box'); if (bx) setTimeout(() => { for (const l of LISTS) { const i = (l.o.boxes || []).findIndex(b => b.l.toLowerCase().replace(/[^a-z]+/g, '-') === bx); if (i > -1) { l.setBox(i); break; } } }, 140);
    if (o && (PAGE !== 'messages' || ['chats', 'broadcast'].includes(Q.get('view')))) setTimeout(() => { for (const l of LISTS) { const r = l.rows.find(x => x.id === o); if (r && l.o.open) { l.o.open(r, l); break; } } }, 120);
  });
})();
