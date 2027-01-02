/* VTH LMS reskin prototype · L1 shell data
   Menus follow the read-only study of the 4 live accounts (VTH-LMS-FULL-INVENTORY.md, VTH-LMS-PAGES.md).
   People and companies below are sample data for the prototype. */
/* Sector label as the live LMS shows it (live3): LMS pages only, the shared data.js is untouched */
(window.VTH_SECTORS || []).forEach(function (s) { if (s.slug === 'social-work') s.name = 'Social Worker Children'; });
window.LMS = (function () {
  function p(t, u, o) { return Object.assign({ t: t, u: u }, o || {}); }
  /* J21 M-001 / M-018: the live menu opens these two in a new tab */
  var TICKET = 'https://support.vocationaltraininghub.com/hc/en-us/requests/new', WHATSAPP = 'https://www.whatsapp.com/channel/0029VbARrZVHLHQPf2iYNn0A';

  var ROLES = {
    master: {
      key: 'master', label: 'Master User', short: 'Master',
      name: 'Sarah Collins', email: 'sarah.collins@brightwood.co.uk', org: 'Brightwood Care Group', orgNote: 'Master account', initials: 'SC',
      menu: [
        p('Dashboard', '/dashboard', { i: 'home' }),
        p('Getting Started', '/onboarding', { i: 'rocket' }),
        { g: 'Learners', i: 'users', items: [p('Edit Learner Account Details', '/edit-learner-details'), p('User Unique Codes', '/user-unique-codes')] },
        { g: 'Certificates', i: 'award', items: [p('Access Certificates', '/certificates/access-certificates'), p('Verify Training', '/certificates/verify-training'), p('Switch Off Certificates', '/certificates/switch-off')] },
        { g: 'Courses', i: 'book', items: [p('Courses', '/en/course-cat/all')] },
        { g: 'Accounts', i: 'building', items: [p('Edit Master Account', '/settings'), p('Add a New Sub Account', '/add-new-sub-master'), p('Edit a Sub Account', '/sub-master-list'), p('View All Sub Account Learners', '/learners-list'), p('View All Learners', '/view-all-learners')] },
        { g: 'Shop', i: 'bag', items: [p('Shop', '/shop'), p('Purchase Log', '/shop/purchase-log/credits'), p('Buy Online Bundle', '/buy-credits'), p('Invoices', '/invoices'), p('Training Requirement Calculator', '/training-requirement-calculator')] },
        { g: 'Session Requests', i: 'calendar', items: [p('F2F Requests', '/f2f-requests/new')] },
        { g: 'Reports', i: 'chart', items: [p('Overview', '/reports'), p('Organisation Reports', '/reports/organisation'), p('Learner Lookup', '/reports/learner-lookup'), p('Course Lists', '/reports/course-lists'), p('My Requests', '/reports/requests')] },
        p('Download Zips', '/en/header-download', { i: 'file' }), /* J21 M-011 / M-026 / M-041: own menu items, as live */
        { g: 'System', i: 'cog', items: [p('Background Process', '/task-job-logs'), p('Recent Updates', '/recent-updates'), p('Master Company Online Profile', '/user-profile'), p('Master Account History', '/user-profile/transfer-history'), p('Transfer Sub Company Ownership', '/user-profile/change-owner/account')] },
        { g: 'Tools', i: 'tool', items: [p('Quick Report', '/download-reports'), p('Overall Activity', '/activity')] },
        p('Policies & Procedures', '/policies', { i: 'shield' })
      ],
      extra: [{ t: 'Book A Call', pop: 'bookcall', i: 'phone', after: 'Shop' /* J47 M-069: right after Shop, as live */ }, { t: 'Raise A Ticket', url: TICKET, i: 'ticket' }, { t: 'Receive Updates', url: WHATSAPP, i: 'chat' }]
    },
    sub: {
      key: 'sub', label: 'Sub Account', short: 'Sub Account',
      name: 'James Patel', email: 'james.patel@brightwood.co.uk', org: 'Brightwood North', orgNote: 'Sub account of Brightwood Care Group', initials: 'JP',
      menu: [
        p('Dashboard', '/dashboard', { i: 'home' }),
        p('Onboarding', '/onboarding', { i: 'rocket' }),
        { g: 'Learners', i: 'users', items: [p('Learners', '/unique-code-search'), p('Add Learner', '/student-registration/adult_learner'), p('Import Learners', '/company-import-learners'), p('Course Request', '/student-course-request'), p('Expired courses', '/expired-courses'), p('Edit Learner Account Details', '/edit-learner-details'), p('Groups', '/company-learner-groups'), p('Add New Learner Group', '/add-new-company-learner-group'), p('Learners Course Status', '/learner-courses-status/not-started'), p('User Unique Codes', '/user-unique-codes'), p('Mass Remove Learners from Courses', '/mass-remove-learners-from-courses')] },
        { g: 'Certificates', i: 'award', items: [p('Access Certificates', '/certificates/access-certificates'), p('Verify Training', '/certificates/verify-training'), p('Switch Off Certificates', '/certificates/switch-off'), p('Certificate Generator', '/certificates/generator')] },
        { g: 'Courses', i: 'book', items: [p('Courses', '/en/course-cat/all'), p('Allocate Multiple Courses', '/allocate-multiple-courses'), p('Internal Courses', '/my-course'), p('Add Internal Course', '/my-course-add'), p('Monthly Reports', '/monthly-reports')] },
        { g: 'Session Requests', i: 'calendar', items: [p('F2F Requests', '/f2f-requests/new'), p('Requested / Draft', '/f2f-requests/list'), p('Saved Templates', '/f2f-requests/saved-template')] },
        { g: 'Shop', i: 'bag', items: [p('Shop', '/shop'), p('Purchase Log', '/shop/purchase-log/credits'), p('Manage Purchased Bundles', '/shop/manage-bundles/subscriptions'), p('Buy Online Bundle', '/buy-credits'), p('Buy Mandatory Bundle', '/buy-mandatory-credits'), p('Buy Mix Bundle', '/buy-mix-bundles'), p('Invoices', '/invoices'), p('Proposals', '/proposals'), p('Credit History', '/free-credits-history'), p('Product Used', '/product-used-history'), p('Retrieve Credits', '/retrieve-credits-back'), p('Training Requirement Calculator', '/training-requirement-calculator')] },
        p('Calendar', '/training-calendar', { i: 'calendar' }), /* J24 S-028 / S-031 / S-035 / S-038: Calendar, Download Zips, Data & Privacy, Library, Messages and Policies are their own menu items, in live order */
        { g: 'Reports', i: 'chart', items: [p('Overview', '/reports'), p('Organisation Reports', '/reports/organisation'), p('Learner Lookup', '/reports/learner-lookup'), p('Course Lists', '/reports/course-lists'), p('Connected Accounts', '/reports/connected-accounts'), p('My Requests', '/reports/requests')] },
        p('Download Zips', '/en/header-download', { i: 'file' }),
        { g: 'System', i: 'cog', items: [p('Learner One Page Profile', '/learner-one-page-profile'), p('Free Course Access', '/free-course-access'), p('Custom Allocation', '/reset-course'), p('Auto-allocation Audit', '/auto-allocation-audit'), p('Magic Link History', '/magic-link-history'), p('Disabled Learners Access to Profile', '/profile-permission'), p('Edit Sub Company Account Details', '/settings'), p('Sub Company Account History', '/mycred-history'), p('Edit Notifications', '/edit-notifications'), p('Sub Company Online Profile', '/user-profile'), p('Third Party Sub Account Users', '/add-third-party-user'), p('Course Time Limit', '/course-delay-settings'), p('Edit Certificate Details', '/certificate-details'), p('Key APIs', '/apps'), p('Charms API', '/charms'), p('LIEF Care API', '/lief'), p('Recent Updates', '/recent-updates')] },
        { g: 'Tools', i: 'tool', items: [p('Learning Paths', '/learning-path'), p('Overall Activity', '/activity')] },
        { g: 'Data & Privacy', i: 'shield', items: [p('My Data & Requests', '/data-privacy'), p('Delete My Account', '/data-privacy/delete-account'), p('Incoming Transfers', '/data-privacy/incoming-transfers'), p('Outgoing Transfers', '/data-privacy/outgoing-transfers'), p('Departure Requests', '/data-privacy/departure-requests')] },
        p('Library', '/library', { i: 'book', mb: 1 }),
        p('Messages', '/messages', { i: 'chat', badge: 3 }),
        p('Policies & Procedures', '/policies', { i: 'file' })
      ],
      extra: [{ t: 'Book A Call', pop: 'bookcall', i: 'phone' }, { t: 'Raise A Ticket', url: TICKET, i: 'ticket' }]
    },
    company: {
      key: 'company', label: 'Company Learner', short: 'Company Learner',
      name: 'Amira Khan', email: 'amira.khan@brightwood.co.uk', user: 'amira.khan', org: 'Brightwood North', orgNote: 'Learner at Brightwood North', initials: 'AK',
      menu: null, extra: [{ t: 'Raise A Ticket', url: TICKET, i: 'ticket' }, { t: 'Receive Updates', url: WHATSAPP, i: 'chat' }]
    },
    individual: {
      key: 'individual', label: 'Individual Learner', short: 'Individual Learner',
      name: 'Tom Reid', email: 'tom.reid@example.co.uk', org: 'Individual account', orgNote: 'Individual learner', initials: 'TR',
      menu: null, extra: [{ t: 'Raise a Ticket', url: TICKET, i: 'ticket' }, { t: 'Receive Updates', url: WHATSAPP, i: 'chat' }]
    }
  };

  /* Learner menu: one list; items marked c:1 are Company Learner only (hidden for the Individual Learner). */
  /* Learner menus = the live site exactly (Individual: live4, read 18 Dec, VTH-LMS-LIVE4-SIDEBAR.md).
     c:1 = Company Learner only, placed as live3 (VTH-LMS-LIVE3-SIDEBAR.md, read 18 Dec). sub:1 = indented under the item above. */
  var LEARNER = [
    p('Dashboard', '/dashboard', { i: 'home' }),
    p('Onboarding', '/onboarding', { i: 'rocket' }),
    { g: 'Courses', i: 'book', items: [p('My Learning Paths', '/my-learning-path', { c: 1 }), p('My Courses', '/learner-course'), p('Vocational - Company Allocated', '/learner-course/vocational-company-allocated', { c: 1, sub: 1 }), p('Vocational - Self Allocated', '/learner-course/vocational-self-allocated', { c: 1, sub: 1 }), p('Well-Being Allocated', '/learner-course/well-being-allocated', { c: 1, sub: 1 }), p('Young People Courses', '/learner-course/young-adult-allocated', { c: 1, sub: 1 }), p('Available Courses', '/en/course-cat/all'), p('Directly Purchased Courses', '/my-added-course'), p('Monthly Reports', '/monthly-reports')] },
    { g: 'Session Requests', i: 'calendar', items: [p('F2F Requests', '/f2f-requests/new')] },
    { g: 'Shop', i: 'bag', items: [p('Shop', '/shop'), p('Invoices', '/invoices')] },
    p('Calendar', '/training-calendar', { i: 'calendar', c: 1 }),
    { g: 'Reports', i: 'chart', items: [p('Certificates & documents', '/learner-course/access-certificate'), p('Activity', '/activity'), p('Reports', '/learner-course/report'), p('Share My Training', '/learner-course/share-training'), p('My Employer', '/learner-course/my-employer')] },
    p('Download Zips', '/en/header-download', { i: 'file' }),
    { g: 'System', i: 'cog', items: [p('One Page Profile', '/settings?tab=onepage', { c: 1 }), p('Magic Link History', '/magic-link-history'), p('Edit Account', '/settings'), p('Edit Notifications', '/edit-notifications', { c: 1 }), p('Recent Updates', '/recent-updates'), p('Courses Status', '/my-courses-status'), p('Training Data', '/training-data')] },
    { g: 'Data & Privacy', i: 'shield', items: [p('My Data & Requests', '/data-privacy'), p('Transfer Employer', '/data-privacy/transfer-employer'), p('Delete My Account', '/data-privacy/delete-account')] },
    p('Messages', '/messages', { i: 'chat', c: 1, badge: 3 }),
    p('Policies & Procedures', '/policies', { i: 'file', c: 1 })
  ];
  function strip(list, company) {
    return list.filter(function (x) { return company || !x.c; }).map(function (x) {
      return x.items ? Object.assign({}, x, { items: x.items.filter(function (y) { return company || !y.c; }) }) : x;
    });
  }
  ROLES.company.menu = strip(LEARNER, true);
  ROLES.individual.menu = strip(LEARNER, false);

  /* Pages reached from the profile menu or the dashboard, not the sidebar */
  var HIDDEN = [p('GDPR & Privacy', '/gdpr-privacy'), p('Make a Difference', '/make-a-difference'), p('Checkout', '/shop/checkout'), p('Offers', '/offers'), p('Verify Certificate', '/verify-certificate'), p('Profile Settings', '/settings')];

  /* J69: every notification opens its page; a learner's own ones are about courses they really finished */
  var LNOTES = [
    { t: 'Credits low', d: 'Your Online Bundle has {credits} left. Top up when you need more.', when: '1 h ago', g: 'Today', ic: 'bag', unread: 1, u: 'shop.html' },
    { t: 'F2F request approved', d: 'First Aid at Work, 14 Jan, Leeds venue: confirmed.', when: 'Yesterday', g: 'Yesterday', ic: 'calendar', unread: 1, u: 'f2f-requests-list.html?open=r2' },
    { t: 'New course live', d: 'MND - Motor Neurone Disease is now in the catalogue.', when: '2 days ago', g: 'Last 7 days', ic: 'spark', u: 'l-course.html?c=mnd-motor-neurone-disease&t=MND%20-%20Motor%20Neurone%20Disease' },
    { t: 'Course completed', d: 'You completed Epilepsy Awareness.', when: '{done}', g: 'Earlier', ic: 'award', unread: 1, u: 'l-course.html?c=epilepsy-awareness' },
    { t: 'Certificate ready', d: 'Your Epilepsy Awareness certificate can be downloaded.', when: '{done}', g: 'Earlier', ic: 'file', u: 'l-learner-course-access-certificate.html?q=Epilepsy%20Awareness' }
  ];
  /* J69: one short name for September everywhere (some browsers write Sept) */
  (function () { var f = Date.prototype.toLocaleDateString; if (f.j69) return; Date.prototype.toLocaleDateString = function () { return f.apply(this, arguments).replace(/\bSept\b/, 'Sep'); }; Date.prototype.toLocaleDateString.j69 = 1; })();
  var NOTES = [
    /* J76 C-165: each one opens the exact learner, balance, request, course or certificate it is about */
    { t: 'Course completed', d: 'Owen Davies completed Safeguarding Children Level 2.', when: '12 min ago', g: 'Today', ic: 'award', unread: 1, u: 'edit-learner-details.html?learner=owendavies' },
    { t: 'Certificate ready', d: 'Owen Davies’s Safeguarding Children Level 2 certificate can be downloaded.', when: '12 min ago', g: 'Today', ic: 'file', u: 'certificates-access-certificates.html?learner=owendavies' },
    { t: 'Credits low', d: 'You have {f2f} left. Top up to keep booking sessions.', when: '1 h ago', g: 'Today', ic: 'bag', unread: 1, u: 'shop.html?type=f2f-credits' },
    { t: 'F2F request approved', d: 'First Aid at Work, 14 Jan, Leeds venue: confirmed.', when: 'Yesterday', g: 'Yesterday', ic: 'calendar', unread: 1, u: 'f2f-requests-list.html?open=r2' },
    { t: 'New course live', d: 'Oral Health in Care is now in the catalogue.', when: '2 days ago', g: 'Last 7 days', ic: 'spark', u: 'l-course.html?c=oral-health-in-care&t=Oral%20Health%20in%20Care' }
  ];

  var CART = [
    { id: 'c1', t: 'Online Bundle: 50 credits', d: 'Vocational courses · credits never expire', price: 100, q: 1, k: 'credits', n: 50 },
    { id: 'c2', t: 'F2F Credits: 2 sessions', d: 'Face-to-face training at your venue', price: 400, q: 1, k: 'f2f-credits', n: 2 }
  ];

  var ACCOUNTS = [
    { role: 'master', t: 'Brightwood Care Group', s: 'Master account · Sarah Collins' },
    { role: 'sub', t: 'Brightwood North', s: 'Sub account · James Patel' },
    { role: 'company', t: 'Amira Khan', s: 'Company learner · Brightwood North' },
    { role: 'individual', t: 'Tom Reid', s: 'Individual learner' }
  ];

  /* ---------- page files ----------
     File = live path with the leading "/" (and "en/") removed and "/" or "_" turned into "-", + ".html". The query string is kept.
     Learner accounts (company, individual) open "l-<file>" (built by the learner builder), EXCEPT the paths in SHARED,
     which are one page for every account (built by the VTH Website builder, showing each account's differences). */
  var SHARED = ['/onboarding', '/en/course-cat/all', '/monthly-reports', '/f2f-requests/new', '/f2f-requests/list', '/f2f-requests/saved-template', '/training-calendar',
    '/shop', '/buy-credits', '/shop/purchase-log/credits', '/shop/purchase-log/f2f-credits', '/shop/manage-bundles/subscriptions', '/shop/checkout', '/invoices', '/activity', '/en/header-download',
    '/magic-link-history', '/edit-notifications', '/recent-updates', '/data-privacy', '/data-privacy/delete-account', '/gdpr-privacy', '/make-a-difference'];
  function slug(u) { return u.split('?')[0].replace(/^\/(en\/)?/, '').replace(/[\/_]/g, '-') || 'dashboard'; }
  function fileOf(u, role) {
    var base = u.split('?')[0], q = u.indexOf('?') > -1 ? '?' + u.split('?')[1] : '';
    var learner = role === 'company' || role === 'individual';
    return (learner && SHARED.indexOf(base) < 0 ? 'l-' : '') + slug(base) + '.html' + q;
  }

  /* In-page files that no menu links to (listed on sitemap.html). {f, t, u, as, g} */
  var EXTRA_PAGES = [
    { f: 'l-course.html?c=safeguarding-adults-level-2', t: 'Course page', u: '/en/course/{slug}', as: 'company', g: 'My Courses' },
    /* LMS1 course player (learner builder's l-course-player.html) */
    { f: 'l-course-player.html?c=fire-safety-awareness', t: 'Course player: lesson', u: '/en/course/{slug}/learn', as: 'company', g: 'My Courses' },
    { f: 'l-course-player.html?c=fire-safety-awareness&v=quiz', t: 'Course player: final quiz', u: '/en/course/{slug}/learn?quiz', as: 'company', g: 'My Courses' },
    { f: 'l-course-player.html?c=moving-and-handling&v=done', t: 'Course player: complete + certificate', u: '/en/course/{slug}/learn?done', as: 'individual', g: 'My Courses' },
    { f: 'shop-checkout.html', t: 'Checkout', u: '/shop/checkout', as: 'sub', g: 'Shop' },
    { f: 'listing.html', t: 'Saved Calculations', u: '/listing', as: 'sub', g: 'Shop' },
    { f: 'third-party-users.html', t: 'Third Party Users', u: '/third-party-users', as: 'sub', g: 'System' },
    { f: 'allocate-learner-to-third-party.html', t: 'Allocate Learners to Third Party', u: '/allocate-learner-to-third-party', as: 'sub', g: 'System' },
    { f: 'public-api-document.html', t: 'API Documentation', u: '/public-api/document', as: 'sub', g: 'System' },
    { f: 'learning-path-create.html', t: 'Create Learning Path', u: '/learning-path/create', as: 'sub', g: 'Tools' },
    { f: 'messages-learner-group.html', t: 'Messages: Learner Groups', u: '/messages/learner-group', as: 'sub', g: 'Messages' },
    { f: 'messages-templates.html', t: 'Messages: Templates', u: '/messages/templates', as: 'sub', g: 'Messages' },
    { f: 'policies-add.html', t: 'Add Policy', u: '/policies/add', as: 'sub', g: 'Policies & Procedures' },
    { f: 'learner-setting.html?learner=amiraevans', t: 'Learner Setting', u: '/settings/{username}', as: 'master', g: 'Learners' }, /* J19 M48 */
    { f: 'l-verify-certificate.html', t: 'Verify Certificate (public)', u: '/verify-certificate', as: 'individual', g: 'In-page' }
  ];
  return { TICKET: TICKET, WHATSAPP: WHATSAPP, EXTRA_PAGES: EXTRA_PAGES, SHARED: SHARED, slug: slug, fileOf: fileOf, ROLES: ROLES, HIDDEN: HIDDEN, NOTES: NOTES, LNOTES: LNOTES, CART: CART, ACCOUNTS: ACCOUNTS, ORDER: ['master', 'sub', 'company', 'individual'] };
})();

/* J19 S14 (PM 23 Dec): Sub compliance is worked out from the sample rows, never typed in. Compliance = completed / allocated courses (live's own Learn More text).
   The Sub dashboard Compliance Overview and Reports overview both read it, so the figure agrees on every page. */
window.LMS_SUB_COMP = function (D) { var lrn = D.people.slice(0, 30), rows = [];
  lrn.forEach(function (p, i) { for (var k = 0; k < 3; k++) { var st = ['Completed', 'In Progress', 'Not Started'][(i + k) % 3]; rows.push({ id: i * 3 + k, name: p.name, p: p, course: D.courses[(i * 3 + k) % 30], alloc: D.date(i + k, 4), st: st, done: st === 'Completed' ? D.date(i + k, 2) : '' }); } });
  var n = function (st) { return rows.filter(function (r) { return r.st === st; }).length; };
  return { lrn: lrn, rows: rows, done: n('Completed'), prog: n('In Progress'), ns: n('Not Started'), total: rows.length, pct: Math.round(n('Completed') / rows.length * 100) }; };
