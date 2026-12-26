/* Badges: each kind of account has its own set. People earn one the first time they use a feature. */
(() => {
'use strict';
const { esc, ic, btn, lnk, badge, card, page, to } = A;
const USERS = ['organisation', 'trainer', 'learner', 'member'];
/* key, name, what to do to earn it, icon, page that does it, what the feature is for */
const B = {
  organisation: [
    ['guide', 'First Steps', 'Watch your first set-up guide', 'play', 'getting-started', 'Short videos that show you round the platform.'],
    ['guides', 'Set-up Star', 'Watch every set-up guide for organisations', 'flag', 'getting-started', 'Finish the guides and your account is fully set up.'],
    ['ai', 'AI Explorer', 'Ask the AI Assistant for something', 'ai', 'community', 'Type what you need and AI finds sessions, trainers, people or messages.'],
    ['create', 'Session Creator', 'Publish a session', 'cal', 'create', 'Set up training for your own team or the community.'],
    ['trainer', 'Talent Scout', 'Send a booking request to a trainer', 'user', 'trainers', 'Find internal and freelance trainers, then ask them to deliver.'],
    ['book', 'Team Trainer', 'Book or enrol your team on a session', 'book', 'community', 'Buy the places you need on sessions run by others.'],
    ['group', 'Team Builder', 'Create or change a group in Team', 'team', 'team', 'Groups make it quick to enrol and message people.'],
    ['msg', 'Good Communicator', 'Send a message', 'chat', 'messages', 'Talk to trainers and learners in one place.'],
    ['doc', 'Library Keeper', 'Add a document to your Library', 'lib', 'library', 'Keep policies and workbooks ready to add to sessions.'],
    ['share', 'Great Sharer', 'Share a document, video or session', 'share', 'library', 'Send it by email, WhatsApp or to another person here.'],
    ['report', 'Compliance Champion', 'Run a compliance report', 'chart', 'compliance/reports', 'See who is up to date and who needs training.'],
    ['cert', 'Certificate Designer', 'Save your own certificate design', 'cert', 'certificates', 'Add your name, logo and signature.'],
    ['issue', 'Proud Awarder', 'Submit certificates from an AI report', 'medal', 'certificates/issued', 'Ask AI who should get a certificate, check it, then submit.'],
    ['buy', 'Credit Ready', 'Buy credits', 'coin', 'credits', 'Credits pay for places and extra sessions.'],
    ['fair', 'Fair Play', 'Settle a dispute between you', 'scale', 'disputes', 'Agree what happens next without needing us to decide.'],
    ['idea', 'Bright Idea', 'Suggest an improvement', 'star', 'getting-started', 'Tell us what would make Book A Trainer better for you.']],
  trainer: [
    ['guide', 'First Steps', 'Watch your first set-up guide', 'play', 'getting-started', 'Short videos that show you round the platform.'],
    ['guides', 'Set-up Star', 'Watch every set-up guide for trainers', 'flag', 'getting-started', 'Finish the guides and you are ready to deliver.'],
    ['profile', 'Shining Profile', 'Update your trainer profile', 'user', 'profile', 'A full profile helps organisations choose you.'],
    ['apply', 'Go-getter', 'Apply for an opportunity', 'star', 'opportunities', 'Find sessions that need a trainer.'],
    ['accept', 'Safe Hands', 'Accept a booking request', 'check', 'opportunities/direct', 'Say yes to an organisation that asked for you.'],
    ['register', 'Perfect Register', 'Sign off a register', 'edit', 'deliveries', 'Mark who came and certificates go out straight away.'],
    ['create', 'Session Host', 'List your own session', 'cal', 'create/offer', 'Sell places on your own training in the Community.'],
    ['doc', 'Library Keeper', 'Add a document to your Library', 'lib', 'library', 'Keep slides and workbooks ready for each session.'],
    ['share', 'Great Sharer', 'Share a document, video or session', 'share', 'library', 'Send it by email, WhatsApp or to another person here.'],
    ['conn', 'Well Connected', 'Connect with an organisation', 'link', 'connections', 'Connected organisations can book you faster.'],
    ['alloc', 'Team Leader', 'Allocate a session to a team member', 'team', 'team', 'Share deliveries across your own team.'],
    ['msg', 'Good Communicator', 'Send a message', 'chat', 'messages', 'Talk to organisations and learners in one place.'],
    ['ai', 'AI Explorer', 'Ask the AI Assistant for something', 'ai', 'community', 'Type what you need and AI finds it.'],
    ['buy', 'Credit Ready', 'Buy credits', 'coin', 'credits', 'Use credits for your own learning and extra listings.'],
    ['fair', 'Fair Play', 'Settle a dispute between you', 'scale', 'disputes', 'Agree what happens next without needing us to decide.'],
    ['idea', 'Bright Idea', 'Suggest an improvement', 'gift', 'getting-started', 'Tell us what would make Book A Trainer better for you.']],
  learner: [
    ['guide', 'First Steps', 'Watch your first set-up guide', 'play', 'getting-started', 'Short videos that show you round the platform.'],
    ['guides', 'Ready to Learn', 'Watch every set-up guide for learners', 'flag', 'getting-started', 'Finish the guides and you know where everything is.'],
    ['book', 'Booked In', 'Book a place on a session', 'book', 'community', 'Find open sessions and book with credits or card.'],
    ['gift', 'Kind Friend', 'Gift a place to someone', 'gift', 'community', 'Buy a place for a friend or co-worker.'],
    ['cert', 'Certificate Collector', 'Open one of your certificates', 'cert', 'certificates', 'View, download or share the certificates you earned.'],
    ['share', 'Proud Sharer', 'Share a certificate, video or badge', 'share', 'certificates', 'Show an employer what you have achieved.'],
    ['msg', 'Good Communicator', 'Send a message', 'chat', 'messages', 'Ask your trainer or the organisation a question.'],
    ['report', 'Record Keeper', 'Download your training report', 'chart', 'compliance', 'Keep a record of all your training.'],
    ['ai', 'AI Explorer', 'Ask the AI Assistant for something', 'ai', 'community', 'Say what you want to learn and AI finds sessions.'],
    ['buy', 'Credit Ready', 'Buy credits', 'coin', 'credits', 'Credits are a quick way to pay for places.'],
    ['trainer', 'Next Step', 'Ask to become a trainer', 'user', 'become-a-trainer', 'Share what you know and earn from it.'],
    ['idea', 'Bright Idea', 'Suggest an improvement', 'star', 'getting-started', 'Tell us what would make Book A Trainer better for you.']],
  member: [
    ['guide', 'First Steps', 'Watch your first set-up guide', 'play', 'getting-started', 'Short videos that show you round the platform.'],
    ['guides', 'Set-up Star', 'Watch every set-up guide', 'flag', 'getting-started', 'Finish the guides and you are ready to deliver.'],
    ['accept', 'Safe Hands', 'Accept a session allocated to you', 'check', 'dashboard', 'Say yes and it goes into My Deliveries.'],
    ['register', 'Perfect Register', 'Sign off a register', 'edit', 'deliveries', 'Mark who came and certificates go out straight away.'],
    ['doc', 'Library Keeper', 'Add a document to your Library', 'lib', 'library', 'Keep your notes and slides in one place.'],
    ['share', 'Great Sharer', 'Share a document or video', 'share', 'library', 'Send it by email, WhatsApp or to another person here.'],
    ['msg', 'Good Communicator', 'Send a message', 'chat', 'messages', 'Talk to trainers and organisations.'],
    ['ai', 'AI Explorer', 'Ask the AI Assistant for something', 'ai', 'messages', 'Use AI to find a message or a guide.'],
    ['idea', 'Bright Idea', 'Suggest an improvement', 'star', 'getting-started', 'Tell us what would make Book A Trainer better for you.']]
};
A.BADGES = B;
/* examples already earned in the prototype, as days ago */
A.badgeSeed = () => ({ organisation: { guide: A.day(-40), create: A.day(-38), book: A.day(-30), msg: A.day(-29), buy: A.day(-120) }, trainer: { guide: A.day(-60), apply: A.day(-52), register: A.day(-33), msg: A.day(-31), conn: A.day(-30) }, learner: { guide: A.day(-50), book: A.day(-46), buy: A.day(-70) }, member: { guide: A.day(-28), accept: A.day(-6) } });
const mine = () => { const d = A.db.bdg = A.db.bdg || A.badgeSeed(); return d[A.role] = d[A.role] || {}; };
const toast0 = A.toast, done0 = A.done, log0 = A.log, gain0 = A.gain;
A.did = k => { const b = (B[A.role] || []).find(x => x[0] === k); if (!b || mine()[k]) return; mine()[k] = A.today; A.tell(A.role, 'You earned a badge', `${b[1]}: ${b[2].toLowerCase()}.`, to('badges')); setTimeout(() => { const el = document.querySelector('.a-bpop') || document.body.appendChild(Object.assign(document.createElement('div'), { className: 'a-bpop' })); el.setAttribute('role', 'status'); el.innerHTML = `${art(b, A.role, 1)}<div><small>New badge</small><b>${esc(b[1])}</b><a href="${to('badges')}">See your badges</a></div>`; el.classList.add('on'); clearTimeout(A._bp); A._bp = setTimeout(() => el.classList.remove('on'), 6000); }, 500); };
/* most features already end with a message on screen, so the badge listens for that message */
const SAY = [[/^Group saved/, 'group'], [/^Document added|^Documents saved/, 'doc'], [/^Profile saved/, 'profile'], [/^Signed off\. Cert/, 'register'], [/^Accepted\. It is in/, 'accept'], [/^Dispute settled/, 'fair'], [/^Report downloaded/, 'report']], END = [[/^Shared|^Document shared|^Email sent/, 'share'], [/bought$|enrolled$|^You’re booked|^Enrolment confirmed/, 'book'], [/^Booking accepted/, 'accept'], [/^Applications? sent/, 'apply'], [/^Allocation sent/, 'alloc'], [/^Thank you$/, 'idea'], [/added to your Team$|links? sent$|^VTH connected/, 'group']];
const hear = (L, t) => { const h = L.find(x => x[0].test(String(t))); if (h) A.did(h[1]); };
A.toast = t => { hear(SAY, t); toast0(t); };
A.done = (t, ...x) => { hear(END, t); return done0(t, ...x); };
A.log = (s, t, w) => { if (/^Published/.test(t)) A.did('create'); return log0(s, t, w); };
A.gain = (c, t, k) => { if (!k || k === 'Purchased') A.did('buy'); return gain0(c, t, k); };

/* ---------- the badge itself: a different shape for each kind of account ---------- */
const SHAPE = { organisation: 'M60 6 104 22v34c0 28-18 48-44 58C34 104 16 84 16 56V22z', trainer: 'M60 4l13.500 11.500 17.500-2.500 6 16.600L113.500 36 111 53.500 122 67l-11 13.500L113.500 98 97 104.400 91 121l-17.500-2.500L60 130l-13.500-11.500L29 121l-6-16.600L6.500 98 9 80.500-2 67 9 53.500 6.500 36 23 29.600 29 13l17.500 2.500z', learner: 'M60 6a54 54 0 1 1 0 108A54 54 0 1 1 60 6z', member: 'M60 4 110 32v56L60 116 10 88V32z' };
const art = (b, r, on) => { const big = r === 'trainer', g = 'bdg' + r + (on ? 1 : 0); return `<span class="a-bg ${on ? 'on' : ''}" aria-hidden="true"><svg class="s" viewBox="${big ? '-6 0 132 134' : '0 0 120 120'}"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1">${on ? '<stop offset="0" stop-color="#FFF1C9"/><stop offset=".45" stop-color="#F1C65D"/><stop offset="1" stop-color="#C98F16"/>' : '<stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#E8E4DA"/>'}</linearGradient></defs><path d="${SHAPE[r]}" fill="${on ? '#0B0B0C' : '#B9B4A6'}"/><path d="${SHAPE[r]}" fill="url(#${g})" transform="translate(60 ${big ? 67 : 60}) scale(.9) translate(-60 ${big ? -67 : -60})"/><circle cx="60" cy="${big ? 67 : 58}" r="31" fill="${on ? '#0B0B0C' : '#fff'}" stroke="${on ? '#0B0B0C' : '#B9B4A6'}" stroke-width="2"/></svg><i>${ic(b[3])}</i>${on ? '' : `<u>${ic('lock')}</u>`}</span>`; };
A.badgeN = () => [Object.keys(mine()).filter(k => (B[A.role] || []).some(b => b[0] === k)).length, (B[A.role] || []).length];
const got = () => B[A.role].filter(b => mine()[b[0]]).sort((a, b) => mine()[a[0]] < mine()[b[0]] ? 1 : -1), next = () => B[A.role].filter(b => !mine()[b[0]]);
const one = b => { const on = mine()[b[0]]; A.open({ t: on ? 'Badge earned' : 'Badge to earn', b: () => `<div class="a-bo">${art(b, A.role, on)}<div><h3>${esc(b[1])}</h3><p>${on ? `Earned on ${A.d(on)}.` : 'Not earned yet.'}</p></div></div>${A.dl2([[on ? 'What you did' : 'What to do', b[2]], ['What it is for', b[5]]])}`, f: () => on ? btn(ic('share') + 'Share', () => { A.close(); A.shareIt({ t: `my ${b[1]} badge`, url: 'https://example.org/badge/' + A.role + '-' + b[0], x: 'I earned a badge on Book A Trainer: ' }); }, 'wh') + btn('Done', A.close) : btn('Not now', A.close, 'wh') + btn('Go there now', () => A.go(to(b[4]))) }); };
const tile = b => { const on = mine()[b[0]]; return `<button type="button" class="a-bc ${on ? 'on' : ''}" data-a="${A.fn(() => one(b))}">${art(b, A.role, on)}<b>${esc(b[1])}</b><small>${on ? 'Earned ' + A.d(on) : b[2]}</small></button>`; };
/* prominent strip on every dashboard */
A.badgeStrip = () => { const [n, of] = A.badgeN(), g = got(), x = next()[0]; return `<section class="a-bst" aria-label="Your badges"><div class="a-bsh"><small>Your badges</small><h2>${n} of ${of} earned</h2>${A.bar(n, of)}<a href="${to('badges')}">See all badges ${ic('right')}</a></div><div class="a-bsl">${g.slice(0, 5).map(tile).join('')}</div>${x ? `<div class="a-bsn"><small>Earn next</small>${tile(x)}</div>` : ''}</section>`; };
/* small tile beside the banner on the AI Assistant page */
A.badgeTile = () => { const [n, of] = A.badgeN(); return `<a class="a-st2" href="${to('badges')}"><small>Badges earned</small><b>${n} <i>of ${of}</i></b>${A.bar(n, of)}<span class="a-bsm">${got().slice(0, 4).map(b => art(b, A.role, 1)).join('')}</span><em>See your badges ${ic('right')}</em></a>`; };
page(USERS, 'badges', 'Badges', () => { const v = A.st.t || 'All', g = got(), x = next(), rows = v === 'Earned' ? g : v === 'Still to earn' ? x : [...g, ...x], [n, of] = A.badgeN(); return A.head('Your badges', 'You earn a badge the first time you use each feature. Choose one to see what it is for and where to earn it.', '', ['Back to Dashboard', to()]) + `<div class="card a-c a-bhd"><div><b>${n} of ${of}</b><span>badges earned</span></div>${A.bar(n, of)}${x[0] ? `<p>Next: <b>${esc(x[0][1])}</b>. ${x[0][2]}. ${lnk('Go there now', to(x[0][4]))}</p>` : '<p><b>You have every badge. Well done!</b></p>'}</div>` + A.tabs('t', [['All', 'All', of], ['Earned', 'Earned', n], ['Still to earn', 'Still to earn', of - n]]) + (rows.length ? A.list({ k: 'bd' + v.slice(0, 1), rows: rows.map(b => ({ id: b[0], b })), per: 12, c: 'a-bgd', card: r => tile(r.b) }) : A.empty(v === 'Earned' ? 'No badges yet' : 'Nothing left to earn', '')); });
})();
