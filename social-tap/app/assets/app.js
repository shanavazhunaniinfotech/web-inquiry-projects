/* Social Tap · App prototype behaviour
   - Builds the sidebar + top bar for pages with <body data-role="brand|creator" data-page="key">
   - Tabs, chips, option cards, toggles, modals, toasts, step flows, charts, entrance animation
   Everything is sample data: no backend. */
(function () {
  const SELF = (document.currentScript && document.currentScript.src) || location.href;
  const S = document.currentScript;
  const APP = new URL('../', S.src).href;           // .../social-tap/app/
  const SITE = new URL('../../', S.src).href;       // .../social-tap/
  const IMG = SITE + 'img/';
  const cal = document.createElement('script'); cal.src = SITE + 'date.js'; document.head.appendChild(cal);   // themed calendar (QA A-035)
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const NAV = {
    brand: [
      ['overview', 'Overview', 'house'],
      ['people', 'Find my people', 'users-three'],
      ['campaigns', 'My campaigns', 'megaphone'],
      ['collaborations', 'My collaborations', 'handshake'],
      ['messages', 'Messages', 'chat-circle-dots', 3],
      ['library', 'Content library', 'folder-simple'],
      ['studio', 'Creative studio', 'magic-wand'],
      ['analytics', 'Analytics', 'chart-bar'],
      ['payments', 'Payments', 'credit-card'],
      ['training', 'Training', 'graduation-cap'],
      '-',
      // Sales & Bookings menu group (Neil's 18 Dec brief, Phase 2)
      ['@', 'Sales & Bookings'],
    ['sales', 'Overview', 'cash-register'],
    ['sales-catalogue', 'Catalogue & pages', 'tag'],
    ['sales-connections', 'Campaign connections', 'megaphone-simple'],
    ['sales-orders', 'Orders & bookings', 'package'],
    ['sales-customers', 'Customers', 'address-book'],
    ['sales-statements', 'Money & reports', 'wallet'],
    ['sales-locations', 'Sales settings', 'sliders-horizontal'],
    '-',
      ['profile', 'Brand profile', 'storefront'],
      ['settings', 'Settings', 'gear-six'],
    ],
    creator: [
      ['overview', 'Overview', 'house'],
      ['opportunities', 'Opportunities', 'megaphone-simple'],
      ['collaborations', 'My collaborations', 'handshake'],
      ['messages', 'Messages', 'chat-circle-dots', 3],
      ['library', 'Content library', 'images'],
      ['studio', 'Creator studio', 'magic-wand'],
      ['analytics', 'Analytics', 'chart-line-up'],
      ['earnings', 'Earnings', 'coins'],
      ['training', 'Training', 'graduation-cap'],
      '-',
      ['@', 'Sales & Bookings'],
      ['sales', 'Overview', 'cash-register'],
      ['sales-services', 'Sell with brands', 'storefront'],
      ['sales-performance', 'Sales & earnings', 'wallet'],
      ['sales-gifts', 'Gifts & my shop', 'gift'],
      '-',
      ['profile', 'My profile', 'user-circle'],
      ['settings', 'Settings', 'gear-six'],
    ],
    // Admin portal (Neil, 15 Dec). Counts are refreshed from the sample data by admin.js
    admin: [
      ['overview', 'Overview', 'house'],
      ['alerts', 'Alerts', 'bell-ringing', 0],
      ['tickets', 'Tickets', 'lifebuoy', 0],
      ['course-requests', 'Course requests', 'chalkboard-teacher', 0],
      ['messages', 'Messages', 'envelope-simple', 0],
      '-',
      ['brands', 'Brands', 'storefront'],
      ['creators', 'Creators', 'users-three'],
      ['verification', 'AI flags', 'flag', 0],
      ['campaigns', 'Campaigns', 'megaphone'],
      ['content', 'Content', 'images'],
      ['disputes', 'Disputes', 'scales', 0],
      ['payments', 'Payments', 'credit-card'],
      '-',
      ['@', 'Sales & Bookings'],
      ['sales', 'Overview', 'cash-register'],
      ['sales-refunds', 'Money & payouts', 'wallet'],
      ['sales-attribution', 'Trust & approvals', 'shield-check'],
      ['sales-emails', 'Email templates', 'envelope-open'],
      '-',
      ['reports', 'Reports', 'chart-bar'],
      ['prompts', 'Prompts', 'sparkle'],
      ['team', 'Team & roles', 'identification-badge'],
      ['activity', 'Activity log', 'clock-counter-clockwise'],
      ['settings', 'Settings', 'gear-six'],
    ],
  };
  // Where the Brand / Creator switch goes from each page
  const SWAP = {
    brand: { people: 'opportunities', campaigns: 'opportunities', 'campaign-new': 'opportunities', campaign: 'opportunities', 'campaign-results': 'opportunities', collaboration: 'collaborations', payments: 'earnings' },
    creator: { opportunities: 'people', earnings: 'payments' },
  };
  const ACCT = {
    brand: { name: 'Grind &amp; Co.', sub: 'Brand account', pic: '<span class="logo-mark" style="width:42px;height:42px;font-size:12px">GRIND<br>&amp; CO.</span>', mini: '<span class="logo-mark" style="width:32px;height:32px;font-size:9px">GRIND<br>&amp; CO.</span>' },
    admin: { name: 'Hannah C.', sub: 'Super admin', pic: '<span class="adm-ini" style="width:42px;height:42px">HC</span>', mini: '<span class="adm-ini" style="width:32px;height:32px;font-size:12px">HC</span>' },
    creator: { name: 'Sarah M. <i class="ph-fill ph-seal-check verified"></i>', sub: 'Creator account', pic: `<img src="${IMG}ds-sarah.jpg" alt="">`, mini: `<img src="${IMG}ds-sarah.jpg" alt="">` },
  };
  // the admin shell shows whoever is signed in to the admin portal (QA A-083)
  const AME = (window.ST_ADM && window.ST_ADM.me) || { id: 't1', s: 'Hannah C.', ini: 'HC', roleName: 'Super admin' };
  ACCT.admin.name = String(AME.s).replace(/[<>&"]/g, ''); ACCT.admin.sub = AME.roleName; ['pic', 'mini'].forEach(k => { ACCT.admin[k] = ACCT.admin[k].replace('>HC<', '>' + String(AME.ini).replace(/[<>&"]/g, '') + '<'); });
  // Demo: the creator shell follows the creator chosen in the demo ("Viewing as")
  const CR_AS = { sarah: ['Sarah M.', 'ds-sarah.jpg'], maya: ['Maya R.', 'p3.jpg'], ben: ['Ben K.', 'p6.jpg'], aisha: ['Aisha K.', 'ds-aisha.jpg'] };
  let crName = 'Sarah M.';
  try { const k = (JSON.parse(localStorage.getItem('st-sx') || '{}').crAs) || 'sarah'; const c = CR_AS[k]; if (c) { crName = c[0]; ACCT.creator.name = c[0] + ' <i class="ph-fill ph-seal-check verified"></i>'; ACCT.creator.pic = ACCT.creator.mini = `<img src="${IMG}${c[1]}" alt="">`; } } catch (e) { /* keep Sarah */ }
  // Sarah's own saved name and photo show on every page, not only on her profile (QA C-203, C-278)
  if (document.body.dataset.role === 'creator' && crName === 'Sarah M.') try {
    const p = JSON.parse(localStorage.getItem('st-cr-profile') || '{}') || {}, n = String(p.name || '').replace(/[<>&"]/g, '').trim();
    if (n) { crName = n; ACCT.creator.name = n + ' <i class="ph-fill ph-seal-check verified"></i>'; }
    const none = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#FFE3F0"/><text x="50" y="52" text-anchor="middle" dominant-baseline="central" font-family="Archivo,Arial,sans-serif" font-weight="800" font-size="38" fill="#E31276">' + crName.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase() + '</text></svg>');
    if (p.photo) ACCT.creator.pic = ACCT.creator.mini = `<img src="${p.photo === 'none' ? none : String(p.photo).replace(/"/g, '')}" alt="" data-me>`;
  } catch (e) { /* private mode */ }
  const PROMO = {
    brand: ['Need campaign ideas?', 'Tell our AI your goal and get a ready-to-go campaign in minutes.', 'campaign-new', 'Create with AI', '?route=ai#step-1'],
    creator: ['8 new matches this week', 'Our AI found brand opportunities that fit your audience.', 'opportunities', 'View matches'],
  };

  const role = document.body.dataset.role;
  // every screen lives in its own folder: app/<role>/<page>/index.html (Vercel serves it at .../<page>/)
  const L = (p, r = role) => APP + r + '/' + p + '/';
  const page = document.body.dataset.page;

  function buildShell() {
    const content = $('.content');
    if (!role || !content) return;
    const adm = role === 'admin';
    const sub = { collaboration: 'collaborations', 'campaign-new': 'campaigns', campaign: 'campaigns', 'campaign-results': 'campaigns', brand: 'brands', creator: 'creators', member: 'team' };
    // every Sales & Bookings screen lights up its menu item (data-sx-nav on <body> overrides)
    const sxNav = document.body.dataset.sxNav;
    if (sxNav) sub[page] = sxNav;
    const msLeft = n => n[0] === 'messages' && !adm ? Math.max(0, n[3] - msRead(role).length) : n[3];
    const nav = NAV[role].map(n => n === '-' ? '<div class="nav-sep"></div>' : n[0] === '@' ? `<div class="nav-group">${n[1]}</div>` :
      `<a href="${L(n[0])}" data-nav="${n[0]}" class="${n[0] === page || (sub[page] === n[0] && (adm || sxNav || page === 'collaboration' || page === 'campaign-new' || page === 'campaign' || page === 'campaign-results')) ? 'is-active' : ''}"><i class="ph-duotone ph-${n[2]}"></i>${n[1]}${n[3] !== undefined ? `<span class="count"${msLeft(n) ? '' : ' hidden'}>${msLeft(n)}</span>` : ''}</a>`).join('');
    if (adm) {
      const a = ACCT.admin;
      const side = `
      <aside class="side" id="side" aria-label="Main menu">
        <div class="side-logo"><a href="${L('overview')}" aria-label="Social Tap admin home"><img src="${IMG}logo.svg" alt="Social Tap"></a><button class="side-close" data-nav-close aria-label="Close menu"><i class="ph-bold ph-x"></i></button></div>
        <a class="acct" href="${L('member')}?id=${AME.id}">${a.pic}<div><b>${a.name}</b><small data-adm-me-role>${a.sub}</small></div><span class="badge b-ink no-dot" style="margin-left:auto;height:22px;font-size:11px">ADMIN</span></a>
        <div class="role-switch rs-side" role="group" aria-label="View as"><a href="${L(/^sales/.test(page) ? 'sales' : 'overview', 'brand')}"><i class="ph-bold ph-storefront"></i><span>Brand</span></a><a href="${L(/^sales/.test(page) ? 'sales' : 'overview', 'creator')}"><i class="ph-bold ph-user"></i><span>Creator</span></a><a href="${L(page)}" class="is-on" aria-current="page"><i class="ph-bold ph-shield-star"></i><span>Admin</span></a></div>
        <nav class="nav">${nav}</nav>
        <a class="side-out" href="${L('login')}" data-logout><i class="ph-bold ph-sign-out"></i>Log out</a>
      </aside>`;
      const top = `
      <header class="top">
        <button class="burger" data-nav-open aria-label="Open menu"><i class="ph-bold ph-list"></i></button>
        <a class="top-logo" href="${L('overview')}" aria-label="Social Tap"><img src="${IMG}logo.svg" alt="Social Tap"></a>
        <label class="top-search"><i class="ph-bold ph-magnifying-glass"></i><input type="search" placeholder="Search brands, creators, tickets…" aria-label="Search"><button type="button" class="top-sx" data-top-find-x aria-label="Close search"><i class="ph-bold ph-x"></i></button></label>
        <div class="top-right">
          <button type="button" class="icon-btn top-find" data-top-find aria-label="Search"><i class="ph-bold ph-magnifying-glass"></i></button>
          <a class="proto-link" href="${APP}" title="All prototype screens"><i class="ph-bold ph-squares-four"></i><span>All screens</span></a>
          <div class="role-switch adm-rs" role="group" aria-label="View as"><a href="${L(/^sales/.test(page) ? 'sales' : 'overview', 'brand')}" aria-label="Brand"><i class="ph-bold ph-storefront"></i><span>Brand</span></a><a href="${L(/^sales/.test(page) ? 'sales' : 'overview', 'creator')}" aria-label="Creator"><i class="ph-bold ph-user"></i><span>Creator</span></a><a href="${L(page)}" class="is-on" aria-label="Admin" aria-current="page"><i class="ph-bold ph-shield-star"></i><span>Admin</span></a></div>
          <label class="adm-viewas" title="Preview the portal as another role"><i class="ph-bold ph-eye"></i><span>Viewing as</span><select id="adm-viewas" aria-label="Viewing as"></select></label>
          <a class="icon-btn" href="${L('alerts')}" aria-label="Alerts"><i class="ph-bold ph-bell"></i><span class="dot"></span></a>
          <div class="top-me-wrap"><button type="button" class="top-me" aria-haspopup="menu" aria-expanded="false" aria-label="Account menu">${a.mini}<span>${a.name}</span><i class="ph-bold ph-caret-down"></i></button>
            <div class="top-menu" role="menu" hidden><a role="menuitem" href="${L('member')}?id=${AME.id}"><i class="ph-bold ph-user"></i>My profile</a><a role="menuitem" href="${L('login')}" data-logout><i class="ph-bold ph-sign-out"></i>Log out</a></div></div>
        </div>
      </header>`;
      const app = document.createElement('div');
      app.className = 'app app-admin';
      app.innerHTML = side + '<div class="main">' + top + '</div><div class="scrim" data-nav-close></div>';
      content.parentNode.insertBefore(app, content);
      $('.main', app).appendChild(content);
      app.appendChild($('.scrim', app));
      acctMenu(app);
      // log out: back to the login page, where the 6-digit code is asked again
      app.addEventListener('click', e => { if (e.target.closest('[data-logout]')) { try { localStorage.removeItem('st-adm-as'); localStorage.removeItem('st-adm-me'); localStorage.setItem('st-adm-out', '1'); sessionStorage.clear(); } catch (err) { /* private mode */ } } });
      return;
    }
    const a = ACCT[role], p = PROMO[role];
    const other = role === 'brand' ? 'creator' : 'brand';
    const target = (SWAP[role][page]) || (NAV[other].some(n => n[0] === page) ? page : /^sales/.test(page) ? 'sales' : 'overview');
    const sw = `<div class="role-switch" role="group" aria-label="View as">
            <a href="${role === 'brand' ? L(page) : L(target, 'brand')}" class="${role === 'brand' ? 'is-on' : ''}"><i class="ph-bold ph-storefront"></i><span>Brand</span></a>
            <a href="${role === 'creator' ? L(page) : L(target, 'creator')}" class="${role === 'creator' ? 'is-on' : ''}"><i class="ph-bold ph-user"></i><span>Creator</span></a>
            <a href="${L(/^sales/.test(page) ? 'sales' : 'overview', 'admin')}"><i class="ph-bold ph-shield-star"></i><span>Admin</span></a>
          </div>`;
    const side = `
      <aside class="side" id="side" aria-label="Main menu">
        <div class="side-logo"><a href="${L('overview')}" aria-label="Social Tap home"><img src="${IMG}logo.svg" alt="Social Tap"></a><button class="side-close" data-nav-close aria-label="Close menu"><i class="ph-bold ph-x"></i></button></div>
        <a class="acct" href="${L('profile')}">${a.pic}<div><b>${a.name}</b><small>${a.sub}</small></div><i class="ph-bold ph-caret-up-down muted" style="margin-left:auto"></i></a>
        ${sw.replace('class="role-switch"', 'class="role-switch rs-side"')}
        <nav class="nav">${nav}</nav>
        <div class="side-promo"><i class="ph-duotone ph-sparkle"></i><b>${p[0]}</b><p>${p[1]}</p><a class="btn btn-sm btn-ghost btn-block" href="${L(p[2])}${p[4] || ''}">${p[3]} <i class="ph-bold ph-arrow-right"></i></a></div>
        <a class="side-out" href="${APP}login/" data-logout><i class="ph-bold ph-sign-out"></i>Log out</a>
      </aside>`;
    const top = `
      <header class="top">
        <button class="burger" data-nav-open aria-label="Open menu"><i class="ph-bold ph-list"></i></button>
        <a class="top-logo" href="${L('overview')}" aria-label="Social Tap"><img src="${IMG}logo.svg" alt="Social Tap"></a>
        <label class="top-search"><i class="ph-bold ph-magnifying-glass"></i><input type="search" placeholder="${role === 'brand' ? 'Search people, campaigns, content…' : 'Search brands, opportunities, content…'}" aria-label="Search"><button type="button" class="top-sx" data-top-find-x aria-label="Close search"><i class="ph-bold ph-x"></i></button></label>
        <div class="top-right">
          <button type="button" class="icon-btn top-find" data-top-find aria-label="Search"><i class="ph-bold ph-magnifying-glass"></i></button>
          <a class="proto-link" href="${APP}" title="All prototype screens"><i class="ph-bold ph-squares-four"></i><span>All screens</span></a>
          ${sw}
          <div class="top-me-wrap st-bell-wrap"><button type="button" class="icon-btn" data-bell aria-haspopup="true" aria-expanded="false" aria-label="Notifications"><i class="ph-bold ph-bell"></i><span class="dot"></span></button><div class="top-menu st-bell" hidden></div></div>
          <div class="top-me-wrap top-acct"><button type="button" class="top-me" aria-haspopup="menu" aria-expanded="false" aria-label="Account menu">${a.mini}<span>${role === 'brand' ? 'Grind &amp; Co.' : crName}</span><i class="ph-bold ph-caret-down"></i></button>
            <div class="top-menu" role="menu" hidden><a role="menuitem" href="${L('profile')}"><i class="ph-bold ph-user"></i>My profile</a><a role="menuitem" href="${L('settings')}"><i class="ph-bold ph-gear-six"></i>Settings</a><a role="menuitem" href="${APP}login/" data-logout><i class="ph-bold ph-sign-out"></i>Log out</a></div></div>
        </div>
      </header>`;
    const app = document.createElement('div');
    app.className = 'app';
    app.innerHTML = side + '<div class="main">' + top + '</div><div class="scrim" data-nav-close></div>';
    content.parentNode.insertBefore(app, content);
    $('.main', app).appendChild(content);
    app.appendChild($('.scrim', app));
    { const sd = $('.side', app), on = $('.nav a.is-active, .nav a[aria-current]', sd); if (on) requestAnimationFrame(() => { const a = on.getBoundingClientRect(), b = sd.getBoundingClientRect(); if (a.bottom > b.bottom - 90) sd.scrollTop += a.bottom - b.bottom + 90; }); }   // the open page is always in view in the menu (QA C-219)
    bell(app);
    acctMenu(app);
  }

  // account menu at the top right: My profile, Log out
  function acctMenu(app) {
    const meB = $('button.top-me', app), meM = meB.nextElementSibling;
    const meSet = o => { meM.hidden = !o; meB.setAttribute('aria-expanded', String(o)); };
    meB.addEventListener('click', () => meSet(meM.hidden));
    ['click', 'focusin'].forEach(ev => document.addEventListener(ev, e => { if (!meB.parentNode.contains(e.target)) meSet(false); }));   // one menu open at a time (QA C-224)
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !meM.hidden) { meSet(false); meB.focus(); } });
  }

  // Notifications bell (brand and creator). In-app broadcasts from admin Messages → Broadcast land here (Neil, 15 Dec).
  // Prototype: same browser, read from st-adm-bc; a broadcast reaches this account if its audience, plan, town and category match.
  function bell(app) {
    const btn = $('[data-bell]', app), menu = $('.st-bell', app); if (!btn) return;
    const ME = role === 'brand' ? { aud: 'Brands', plan: 'Growth', town: 'Manchester', cat: 'Coffee shop' } : { aud: 'Creators', plan: '', town: 'Manchester', cat: 'Food & lifestyle' };
    const SEED = [{ id: 'BC-118', subj: 'Christmas opening hours', body: 'Our support team is off 25–26 Dec. Live chat with the AI assistant stays on.', at: '10 Dec, 09:00', aud: 'All' }]
      .concat(role === 'brand' ? [{ id: 'BC-117', subj: 'New: Broadcast campaigns', body: 'You can now send a campaign to every creator at once. Here\'s how it works.', at: '9 Dec, 09:30', aud: 'Brands', steps: ['Create a campaign and check your brief.', 'On the last step choose “Publish my opportunity”.', 'Every matching creator sees it and can apply. You choose who to work with.'], go: ['Create a campaign', 'brand/campaign-new/'] }]
        : [{ id: 'BC-116', subj: 'Get paid faster', body: 'Check that your bank details are up to date so your next payout isn\'t held up.', at: '9 Dec, 08:00', aud: 'Creators', go: ['Open payouts', 'creator/settings/?tab=payouts'] }]);
    // the creator's own work: what needs a reply comes first (QA C-226)
    if (role === 'creator') SEED.splice(1, 0,
      { id: 'cr-rev', subj: 'Grind & Co. asked for 2 changes', body: 'Send your revised Reel for Discover Our New Menu by 17 Dec.', at: 'Yesterday, 11:17', href: 'app/creator/collaboration/?c=grind' },
      { id: 'cr-inv', subj: '3 brands invited you', body: 'StyleHub, Peak Nutrition and Northwest Escapes are waiting for your answer.', at: 'Yesterday, 09:30', href: 'app/creator/opportunities/#invite' });
    if (role === 'creator') SEED.push(
      { id: 'cr-pay', subj: 'BrightBricks paid you £650.00', body: 'The money for Build & Create is in your earnings.', at: '2 Dec, 14:05', href: 'app/creator/earnings/' });
    const RK = 'st-bell-read-' + role;
    const read = () => { try { return JSON.parse(localStorage.getItem(RK) || '[]'); } catch (e) { return []; } };
    const items = () => {
      let bc = []; try { bc = JSON.parse(localStorage.getItem('st-adm-bc') || '[]'); } catch (e) { bc = []; }
      const due = b => b.st === 'Sent' || (b.st === 'Scheduled' && b.ts && b.ts <= Date.now());
      const mine = bc.filter(b => due(b) && /In-app/.test(b.ch) && (b.aud === 'All' || b.aud === ME.aud) && (!b.f || ((!b.f.plan || (role === 'brand' && b.f.plan === ME.plan)) && (!b.f.town || b.f.town === ME.town) && (!b.f.cat || b.f.cat === ME.cat))));
      // connected demo (st-link): campaign invites, sales and acceptances for this account
      let lk = []; try { lk = (JSON.parse(localStorage.getItem('st-link') || '{}').feed || []).filter(n => n.to === (role === 'brand' ? 'brand' : 'creator:' + ((JSON.parse(localStorage.getItem('st-sx') || '{}').crAs) || 'sarah'))); } catch (e) { lk = []; }
      const base = new URL('../../', document.querySelector('script[src*="assets/app.js"]').src).href;
      return lk.map(n => Object.assign({}, n, { url: n.href ? new URL(n.href, base).href : '' })).concat(mine, SEED.map(n => n.href ? Object.assign({}, n, { url: new URL(n.href, base).href }) : n));
    };
    const first = role === 'brand' ? 'Tom' : 'Sarah';
    const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const paint = () => { const r = read(), l = items(), unread = l.filter(b => !r.includes(b.id)).length; $('.dot', btn).hidden = !unread; btn.setAttribute('aria-label', unread ? `Notifications, ${unread} unread` : 'Notifications'); return { r, l }; };
    const open = on => {
      btn.setAttribute('aria-expanded', String(on)); menu.hidden = !on; if (!on) return;
      const { r, l } = paint();
      const n = l.filter(b => !r.includes(b.id)).length;
      menu.innerHTML = `<div class="st-bell-h"><b>Notifications</b><button type="button" class="link" data-bell-all${n ? '' : ' disabled'}>${n ? 'Mark all as read' : 'All read'}</button></div>` + (l.length ? l.slice(0, 5).map(b => item(b, r)).join('') + `<button type="button" class="link st-bell-more" data-bell-more>View all (${l.length})</button>` : '<p class="st-bell-i">You\'re all caught up.</p>');
    };
    const text = b => esc(b.body).replace(/\{\{first_name\}\}/g, first).replace(/\n/g, '<br>');
    const item = (b, r) => `<${b.url ? `a href="${esc(b.url)}"` : 'button type="button"'} class="st-bell-i${r.includes(b.id) ? '' : ' is-new'}" data-bell-id="${esc(b.id)}"><b>${esc(b.subj)}</b><p>${text(b)}</p><small>${esc(b.at)}</small></${b.url ? 'a' : 'button'}>`;
    const mark = ids => { try { localStorage.setItem(RK, JSON.stringify(Array.from(new Set(read().concat(items().map(b => b.id).filter(x => ids.map(String).includes(String(x)))))))); } catch (e) { /* private mode */ } paint(); };
    // every notification can be opened, marked as read and seen in one list (QA B-102)
    const show = id => {
      let m = document.getElementById('m-bell'); const l = items(), one = l.find(b => String(b.id) === id), r = read();
      if (!m) { m = document.createElement('div'); m.className = 'modal'; m.id = 'm-bell'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'm-bell-t'); document.body.appendChild(m); m.addEventListener('click', e => { const x = e.target.closest('[data-bell-id]'); if (x) { mark([x.dataset.bellId]); if (!x.href) show(x.dataset.bellId); } else if (e.target.closest('[data-bell-more]')) show(); }); }
      const base = new URL('../../', document.querySelector('script[src*="assets/app.js"]').src).href + 'app/';
      m.innerHTML = `<div class="modal-box" style="width:min(480px,100%)"><button class="modal-x" data-close aria-label="Close"><i class="ph-bold ph-x"></i></button>` + (one
        ? `<h2 id="m-bell-t" style="font-size:22px;font-weight:900;padding-right:40px">${esc(one.subj)}</h2><small class="muted">${esc(one.at)} · From Social Tap</small><p class="mt-12">${text(one)}</p>${one.steps ? '<ol class="mt-12" style="padding-left:20px;display:grid;gap:8px">' + one.steps.map(x => `<li>${esc(x)}</li>`).join('') + '</ol>' : ''}<div class="row-between wrap mt-16" style="gap:10px"><button type="button" class="btn btn-ghost" data-bell-more>All notifications</button>${one.go ? `<a class="btn btn-primary" href="${base + one.go[1]}">${esc(one.go[0])}</a>` : ''}</div>`
        : `<h2 id="m-bell-t" style="font-size:22px;font-weight:900">All notifications</h2><div class="st-bell-list mt-12">${l.map(b => item(b, r)).join('')}</div>`) + '</div>';
      m.classList.add('is-on'); m.querySelector('.modal-x').focus();
    };
    menu.addEventListener('click', e => {
      const x = e.target.closest('[data-bell-id]');
      if (x) { mark([x.dataset.bellId]); if (!x.href) { open(false); show(x.dataset.bellId); } }
      else if (e.target.closest('[data-bell-all]')) { e.stopPropagation(); mark(items().map(b => b.id)); open(true); }
      else if (e.target.closest('[data-bell-more]')) { open(false); show(); }
    });
    btn.addEventListener('click', e => { e.stopPropagation(); open(menu.hidden); });
    ['click', 'focusin'].forEach(ev => document.addEventListener(ev, e => { if (!menu.hidden && !e.target.closest('.st-bell-wrap')) open(false); }));
    addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { open(false); btn.focus(); } });
    addEventListener('storage', e => { if (e.key === 'st-adm-bc') paint(); });
    paint();
  }

  function wire() {
    // drawer
    document.addEventListener('click', e => {
      if (e.target.closest('[data-nav-open]')) document.body.classList.add('nav-open');
      if (e.target.closest('[data-nav-close]')) document.body.classList.remove('nav-open');
    });
    // Esc closes only the pop-up on top (QA: a player inside a pop-out); Tab never leaves the open pop-up
    const topModal = () => $$('.modal.is-on').pop();
    addEventListener('keydown', e => {
      if (e.key === 'Escape') { document.body.classList.remove('nav-open'); const m = topModal(); if (m) m.classList.remove('is-on'); return; }
      if (e.key !== 'Tab') return;
      const m = topModal(); if (!m) return;
      const f = $$('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', m).filter(x => x.offsetParent !== null || x.getClientRects().length);
      if (!f.length) return;
      const a = document.activeElement, first = f[0], last = f[f.length - 1];
      if (!m.contains(a)) { e.preventDefault(); first.focus(); }
      else if (e.shiftKey && a === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); }
    });
    const top = $('.top');
    if (top) addEventListener('scroll', () => top.classList.toggle('is-scrolled', scrollY > 4), { passive: true });

    // tabs: <div class="tabs" data-tabs="g"> <button class="tab" data-tab="k">  … <div data-pane-of="g" data-pane="k">
    //       optional data-filter=".selector" on the tab bar: shows children with data-cat containing the tab key ("all" shows all)
    $$('[data-tabs]').forEach(bar => {
      const g = bar.dataset.tabs;
      bar.addEventListener('click', e => {
        const t = e.target.closest('[data-tab]'); if (!t) return;
        $$('[data-tab]', bar).forEach(x => { x.classList.toggle('is-active', x === t); x.setAttribute('aria-selected', x === t); });
        const k = t.dataset.tab;
        const panes = $$(`[data-pane-of="${g}"]`);
        panes.forEach(p => p.hidden = p.dataset.pane !== k);
        if (bar.dataset.filter) $$(bar.dataset.filter).forEach(el => {
          el.hidden = !(k === 'all' || (el.dataset.cat || '').split(' ').includes(k));
        });
        const shown = panes.find(p => !p.hidden);
        if (shown && window.gsap && !reduced) gsap.from(shown.children, { y: 12, opacity: 0, duration: .35, stagger: .04, clearProps: 'all' });
      });
    });

    // the Saved tab follows the heart (QA B-070)
    const savedTab = (like, on) => {
      const row = like.closest('[data-cat]'), tab = row && $$('[data-filter] [data-tab="saved"]').find(t => row.matches(t.closest('[data-filter]').dataset.filter)); if (!tab) return;
      row.dataset.cat = row.dataset.cat.split(' ').filter(c => c && c !== 'saved').concat(on ? 'saved' : []).join(' ');
    };

    // chips (data-toggle) and option cards (.opt; parent [data-single] = only one)
    document.addEventListener('click', e => {
      const c = e.target.closest('.chip[data-toggle], .opt');
      if (c) {
        const grp = c.closest('[data-single]');
        if (grp) $$('.chip[data-toggle], .opt', grp).forEach(x => x.classList.toggle('is-on', x === c));
        else c.classList.toggle('is-on');
      }
      const v = e.target.closest('.view-toggle button');
      if (v) $$('button', v.parentNode).forEach(x => x.classList.toggle('is-on', x === v));
      const like = e.target.closest('[data-like]');
      if (like) { const i = $('i', like); const on = i.classList.toggle('ph-fill'); i.classList.toggle('ph-bold', !on); like.classList.toggle('pk', on); toast(on ? 'Saved' : 'Removed from saved'); savedTab(like, on); }
      const cn = e.target.closest('[data-connect]');
      if (cn && !cn.dataset.done) { e.preventDefault(); cn.dataset.done = 1; cn.className = 'badge b-green'; cn.innerHTML = 'Connected'; toast((cn.dataset.connect || 'Tool') + ' connected'); return; }
      const t = e.target.closest('[data-toast]');
      if (t) { e.preventDefault(); toast(t.dataset.toast); }
      const o = e.target.closest('[data-open]');
      if (o) { e.preventDefault(); const m = document.getElementById(o.dataset.open); if (m) m.classList.add('is-on'); }
      if (e.target.closest('[data-close]') || e.target.classList.contains('modal')) { const m = e.target.closest('.modal'); if (m) m.classList.remove('is-on'); }
      const conv = e.target.closest('.conv');
      if (conv) { $$('.conv', conv.parentNode).forEach(x => x.classList.toggle('is-on', x === conv)); readConv(conv); const ch = conv.closest('.chat'); if (ch) ch.classList.remove('show-list'); }
      if (e.target.closest('[data-chat-back]')) { const ch = e.target.closest('.chat'); if (ch) ch.classList.add('show-list'); }
      const send = e.target.closest('[data-send]');
      if (send) {
        const box = send.closest('.chat-thread'), inp = box && $('.composer input', box);
        if (inp && inp.value.trim()) {
          const m = document.createElement('div'); m.className = 'msg me';
          m.innerHTML = `<div class="bub">${inp.value.replace(/</g, '&lt;')}<time>${new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })} ✓</time></div>`;
          $('.msgs', box).appendChild(m); inp.value = ''; $('.msgs', box).scrollTop = 1e6;
        }
      }
    });
    $$('.composer input').forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Enter') { const b = $('[data-send]', i.closest('.composer')); if (b) b.click(); } }));

    // OTP boxes
    $$('.otp').forEach(o => {
      const ins = $$('input', o);
      ins.forEach((inp, i) => {
        inp.addEventListener('input', () => { inp.value = inp.value.replace(/\D/g, '').slice(-1); if (inp.value && ins[i + 1]) ins[i + 1].focus(); });
        inp.addEventListener('keydown', e => { if (e.key === 'Backspace' && !inp.value && ins[i - 1]) ins[i - 1].focus(); });
      });
    });

    // forms in the prototype never submit
    $$('form').forEach(f => f.addEventListener('submit', e => e.preventDefault()));
  }

  // videos: a photo with a play icon opens the player (QA C-004). Photos inside links and buttons keep their own action.
  function videos() {
    const PLAY = '.play, .bs-cx-play, .stc-play', BOX = '.thumb, .bs-cx-media, .stc-media, .st-cr .pics'; // J-008: every photo with a play icon
    const can = t => t && $(PLAY, t) && !$(PLAY, t).hidden && $('img', t) && !t.closest('a, button');
    const pic = t => t.matches('.pics') ? $$('img', t).pop() : $('img', t);
    const label = t => { if (t.matches('.bs-cx-media')) return $('#cx-h').textContent; if (t.matches('.stc-media')) return $('img', t).alt || 'Video'; if (t.matches('.pics')) return 'Video by ' + $('img', t).alt; const c = t.closest('article, .card, .lb-item'), h = c && $('h3', c); return (h && h.textContent.trim()) || $('img', t).alt || 'Video'; };
    $$('.thumb').filter(can).forEach(t => {
      t.removeAttribute('data-toast'); t.classList.add('vp-on'); t.tabIndex = 0;
      t.setAttribute('role', 'button'); t.setAttribute('aria-label', 'Play video: ' + label(t));
    });
    let m = null, timer = 0, at = 0, total = 0, last = 0, from = null, under = null;
    const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
    const paint = () => { $('.vp-bar span', m).style.width = at / total * 100 + '%'; $('.vp-time', m).textContent = mmss(at) + ' / ' + mmss(total); };
    function set(on) {
      clearInterval(timer); m.classList.toggle('is-playing', on);
      const b = $('.vp-pp', m); b.setAttribute('aria-label', on ? 'Pause video' : 'Play video'); b.innerHTML = `<i class="ph-fill ph-${on ? 'pause' : 'play'}"></i>`;
      if (!on) return;
      if (at >= total) at = 0;
      last = Date.now();
      timer = setInterval(() => { const n = Date.now(); at = Math.min(total, at + (n - last) / 1000); last = n; paint(); if (at >= total) set(false); }, 100);
    }
    function build() {
      m = document.createElement('div'); m.className = 'modal vp'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'vp-t');
      m.innerHTML = '<div class="modal-box vp-box"><button type="button" class="modal-x" data-close aria-label="Close video"><i class="ph-bold ph-x"></i></button><h2 id="vp-t"></h2><div class="vp-v"><img alt=""><div class="vp-ctl"><button type="button" class="vp-pp"></button><span class="vp-bar"><span></span></span><span class="vp-time"></span></div></div><p class="small muted mt-12">Demo preview: the real video plays here when the site is live.</p></div>';
      document.body.appendChild(m);
      $('.vp-pp', m).addEventListener('click', () => set(!m.classList.contains('is-playing')));
      new MutationObserver(() => {
        if (m.classList.contains('is-on') || !from) return;
        set(false); if (under) { delete under.dataset.vpUnder; under.classList.add('is-on'); }
        const f = from; from = under = null; setTimeout(() => f.focus({ preventScroll: true }), 30);
      }).observe(m, { attributes: true, attributeFilter: ['class'] });
    }
    function open(t) {
      if (!m) build();
      const d = /(\d+):(\d\d)/.exec(($('.dur', t) || {}).textContent || '');
      total = d ? +d[1] * 60 + +d[2] : 30; at = 0; from = t.matches('.thumb') ? t : $(PLAY, t);
      under = t.closest('.modal'); if (under) { under.dataset.vpUnder = '1'; under.classList.remove('is-on'); } // one pop-out at a time
      $('#vp-t', m).textContent = label(t); $('.vp-v img', m).src = pic(t).src;
      m.classList.add('is-on'); paint(); set(true); setTimeout(() => $('.vp-pp', m).focus({ preventScroll: true }), 30);
    }
    document.addEventListener('click', e => { const t = e.target.closest(BOX), b = e.target.closest('a, button'); if (can(t) && (!b || b.matches(PLAY))) open(t); });
    document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.thumb.vp-on')) { e.preventDefault(); open(e.target); } });
  }

  // step flows: <div data-flow> with .step-pane[data-step="1.."], .steps a[data-goto], [data-next], [data-prev], .flow-prog .bar span, [data-step-label]
  function flows() {
    $$('[data-flow]').forEach(flow => {
      const panes = $$('.step-pane', flow);
      const total = panes.length;
      const label = flow.dataset.flow || 'Step';
      const off = +flow.dataset.stepOffset || 0; // steps already done on another page (brand: the account on join/)
      let cur = 1;
      function go(n, scroll = true) {
        cur = Math.max(1, Math.min(total, n));
        panes.forEach(p => p.classList.toggle('is-on', +p.dataset.step === cur));
        $$('.steps a').forEach(a => { const s = +a.dataset.goto; a.classList.toggle('is-on', s === cur); a.classList.toggle('done', s < cur); });
        const on = $('.steps a.is-on'), bar = on && on.closest('.steps');
        if (bar && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: bar.scrollLeft + on.getBoundingClientRect().left - bar.getBoundingClientRect().left - (bar.clientWidth - on.offsetWidth) / 2, behavior: reduced ? 'auto' : 'smooth' });
        $$('[data-step-label]').forEach(l => l.textContent = `${label} ${cur + off} of ${total + off}`);
        $$('.flow-prog .bar > span').forEach(b => b.style.setProperty('--w', ((cur + off) / (total + off) * 100) + '%'));
        $$('[data-prev]').forEach(b => b.style.visibility = cur === 1 && !b.dataset.prevHref ? 'hidden' : 'visible');
        history.replaceState(null, '', '#step-' + (cur + off));
        if (scroll) scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
        const pane = panes[cur - 1];
        if (pane && window.gsap && !reduced) gsap.from($$('.card, .opt, .field, .chip, .li', pane).slice(0, 30), { y: 14, opacity: 0, duration: .4, stagger: .025, clearProps: 'all' });
      }
      document.addEventListener('click', e => {
        const nx = e.target.closest('[data-next]'), pv = e.target.closest('[data-prev]'), gt = e.target.closest('[data-goto]');
        if (nx) { e.preventDefault(); if (cur === total && nx.dataset.done) location.href = nx.dataset.done; else go(cur + 1); }
        else if (pv) { e.preventDefault(); if (cur === 1 && pv.dataset.prevHref) location.href = pv.dataset.prevHref; else go(cur - 1); }
        else if (gt) { e.preventDefault(); go(+gt.dataset.goto); }
      });
      const m = location.hash.match(/step-(\d+)/);
      go(m ? +m[1] - off : 1, false);
      addEventListener('hashchange', () => { const h = location.hash.match(/step-(\d+)/); if (h && +h[1] - off !== cur) go(+h[1] - off); });
    });
  }

  // line/area charts: <div class="chart" data-points="5,8,6,12" data-labels="1 May,8 May" data-peak="210,000 reach">
  function charts() {
    $$('.chart[data-points]').forEach(el => {
      function draw() {
        const pts = el.dataset.points.split(',').map(Number), labels = (el.dataset.labels || '').split(',').filter(Boolean); // read on every draw, so a page can change them (QA B-149)
        const W = el.clientWidth || 600, H = (el._h = el._h || el.clientHeight || 220) - (labels.length ? 24 : 0); // keep the first height: re-measuring made the chart flatter on every resize (QA B-004)
        const lo = el.dataset.min !== undefined ? +el.dataset.min : Math.min(0, Math.min(...pts)); const hi = Math.max(...pts); const max = el.dataset.max ? +el.dataset.max : hi + (hi - lo) * .15, min = lo;
        const x = i => 8 + i * (W - 16) / (pts.length - 1), y = v => 10 + (H - 20) * (1 - (v - min) / (max - min));
        let d = `M${x(0)},${y(pts[0])}`;
        for (let i = 1; i < pts.length; i++) { const cx = (x(i - 1) + x(i)) / 2; d += ` C${cx},${y(pts[i - 1])} ${cx},${y(pts[i])} ${x(i)},${y(pts[i])}`; }
        const area = d + ` L${x(pts.length - 1)},${H} L${x(0)},${H} Z`;
        const id = 'g' + Math.random().toString(36).slice(2, 7);
        const grid = [0, .25, .5, .75, 1].map(f => `<line x1="0" x2="${W}" y1="${10 + (H - 20) * f}" y2="${10 + (H - 20) * f}" stroke="#F1EAF0"/>`).join('');
        const pk = pts.indexOf(Math.max(...pts));
        const dots = pts.length <= 16 ? pts.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="#fff" stroke="#E31276" stroke-width="2.5"/>`).join('') : '';
        const lw = W < 700 ? el.dataset.peak && el.dataset.peak.length * 6 + 16 : 124, lh = W < 700 ? 20 : 24, lx = Math.min(W - lw, Math.max(0, x(pk) - lw / 2)), ly = Math.max(0, y(pts[pk]) - lh - 12); // smaller label on tablets and phones, always clear of the line
        const peak = el.dataset.peak ? `<g><circle cx="${x(pk)}" cy="${y(pts[pk])}" r="${W < 700 ? 5.5 : 7}" fill="#fff" stroke="#E31276" stroke-width="3"/><rect x="${lx}" y="${ly}" width="${lw}" height="${lh}" rx="${W < 700 ? 6 : 8}" fill="#E31276"/><text x="${lx + lw / 2}" y="${ly + lh / 2 + 4}" text-anchor="middle" fill="#fff" font-size="${W < 700 ? 10.5 : 12}" font-weight="700" font-family="Inter">${el.dataset.peak}</text></g>` : '';
        el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="${el.getAttribute('aria-label') || 'Chart'}"><defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#E31276" stop-opacity=".28"/><stop offset="1" stop-color="#E31276" stop-opacity="0"/></linearGradient></defs>${grid}<path d="${area}" fill="url(#${id})"/><path class="ln" d="${d}" fill="none" stroke="#E31276" stroke-width="3" stroke-linecap="round"/>${dots}${peak}</svg>` + (labels.length ? `<div class="x-labels">${labels.map(l => `<span>${l}</span>`).join('')}</div>` : '');
        const ln = $('.ln', el);
        if (ln && window.gsap && !reduced && !el.dataset.drawn) { const L = ln.getTotalLength(); gsap.fromTo(ln, { strokeDasharray: L, strokeDashoffset: L }, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.out', delay: .3 }); }
        el.dataset.drawn = 1;
      }
      el._draw = draw; draw();
      let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(draw, 150); });
    });
  }

  let tt;
  window.stToast = (m, w) => toast(m, w);
  // a message that asks for something shows a warning sign, not a tick (QA B-222)
  const WARN = /^(Write (a |your |something)|Choose (at least|photos or videos$|a file)|Pick (at least|something)|Please |Add (a link to your|your follower|at least)|Average .* must|Connect an account first|Finish the|First, |Tick |Tell us a|Upload your logo|Say (what|why)|Fill in|Enter |Type |Not saved|Blocked|That file|This browser|AI couldn|Messages .*are locked|You can add up to|Send .* a couple|There is nothing)/;
  function toast(msg, warn) {
    let t = $('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    msg = String(msg).replace(/([^.])\.\.(?!\.)/g, '$1.'); // no double full stop after names like "Sarah M."
    warn = warn === 'warn' || WARN.test(msg);
    t.classList.toggle('is-warn', warn);
    t.innerHTML = `<i class="ph-fill ph-${warn ? 'warning-circle' : 'check-circle'}"></i>${msg}`;
    t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), warn ? 4200 : 2400);
  }
  window.stToast = toast;
  // width of the page's scroll bar, measured just before a pop-up can open (QA B-281)
  const sbw = () => { if (!document.querySelector('.modal.is-on')) document.documentElement.style.setProperty('--sbw', Math.max(0, innerWidth - document.documentElement.clientWidth) + 'px'); };
  ['pointerdown', 'keydown'].forEach(t => document.addEventListener(t, sbw, true)); addEventListener('load', sbw); addEventListener('resize', sbw);
  // "Suggest a course": write the idea; it lands in Admin > Course requests (QA B-285)
  document.addEventListener('click', e => {
    if (!e.target.closest('[data-idea]')) return;
    const brand = /\/brand\//.test(location.pathname), old = document.getElementById('m-idea'); if (old) old.remove();
    const m = document.createElement('div'); m.className = 'modal'; m.id = 'm-idea'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'idea-h');
    m.innerHTML = `<div class="modal-box"><button class="modal-x" data-close aria-label="Close"><i class="ph-bold ph-x"></i></button><h2 id="idea-h" style="font-size:22px;font-weight:900">Suggest a course</h2><p class="muted mt-8">Tell us what you'd like to learn. Our training team reads every idea.</p>
      <div class="field mt-16"><label for="idea-t">What should the course cover?</label><textarea class="textarea" id="idea-t" maxlength="300" rows="4" placeholder="${brand ? 'e.g. How to promote a seasonal menu with local creators' : 'e.g. How to film food in low light with a phone'}"></textarea></div>
      <div class="row mt-16" style="justify-content:flex-end"><button class="btn btn-ghost" data-close>Cancel</button><button type="button" class="btn btn-primary" id="idea-go"><i class="ph-bold ph-paper-plane-tilt"></i>Send idea</button></div></div>`;
    document.body.appendChild(m); sbw(); m.classList.add('is-on'); const t = m.querySelector('#idea-t'); t.focus();
    const clear = () => { const x = m.querySelector('.field-err'); if (x) x.remove(); t.removeAttribute('aria-invalid'); t.removeAttribute('aria-describedby'); }; t.addEventListener('input', clear);
    m.querySelector('#idea-go').addEventListener('click', () => {
      clear(); const v = t.value.trim();
      if (v.length < 8) { t.setAttribute('aria-invalid', 'true'); t.setAttribute('aria-describedby', 'idea-err'); t.insertAdjacentHTML('afterend', '<span class="field-err" id="idea-err" role="alert">Write a few words about the course you\'d like.</span>'); t.focus(); return; }
      let l = []; try { l = JSON.parse(localStorage.getItem('st-course-reqs')) || []; } catch (x) { l = []; }
      const d = new Date(), who = brand ? { co: 'Grind & Co.', name: 'Neil D.', email: 'neil@grindandco.co.uk', who: 'Brand' } : { co: 'Sarah M.', name: 'Sarah M.', email: 'sarah@example.com', who: 'Creator' };
      l.unshift({ id: 'CR-' + String(Date.now()).slice(-5), at: d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) + ', ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }), q: v, st: 'New', ...who });
      try { localStorage.setItem('st-course-reqs', JSON.stringify(l.slice(0, 50))); } catch (x) { /* private mode */ }
      m.classList.remove('is-on'); toast('Thanks! Your idea has been sent to our team');
    });
  });
  // a file must be one of the types the box asks for (QA W-092)
  document.addEventListener('change', e => {
    const i = e.target; if (i.type !== 'file' || !i.accept) return;
    const ok = f => i.accept.split(',').some(a => { a = a.trim().toLowerCase(); const n = f.name.toLowerCase(), t = (f.type || '').toLowerCase(); return a[0] === '.' ? n.endsWith(a) : a.endsWith('/*') ? t.startsWith(a.slice(0, -1)) : t === a; });
    if ([...i.files].every(ok)) return;
    e.stopImmediatePropagation(); i.value = ''; toast('That file type doesn’t work here. Please choose another file');
  }, true);

  function entrance() {
    if (!window.gsap || reduced) return;
    const items = $$('.content > *, .auth-art > *, .auth-box > *');
    gsap.from(items, { y: 18, opacity: 0, duration: .55, stagger: .06, ease: 'power3.out', clearProps: 'transform,opacity' });
    $$('.bar > span').forEach(b => gsap.from(b, { width: 0, duration: 1, ease: 'power2.out', delay: .4, clearProps: 'width' }));
  }

  // open a tab from the URL, e.g. settings/#team (step-N hashes belong to flows)
  function hashTab() {
    const k = decodeURIComponent(location.hash.slice(1));
    if (!k || k.indexOf('step-') === 0) return;
    const t = $$('[data-tabs] [data-tab]').find(x => x.dataset.tab === k);
    if (t) { t.click(); window.stToTabs(t.closest('[data-tabs]')); }
  }
  // a link that opens one tab also shows it: when the tabs sit far down the page, start there (B-096)
  window.stToTabs = bar => requestAnimationFrame(() => {
    const go = () => { const y = bar.getBoundingClientRect().top; if (!bar.offsetHeight || y < innerHeight * .35) return; const head = $('.top'); scrollTo({ top: scrollY + y - (head ? head.offsetHeight : 0) - 12, behavior: 'instant' }); };
    go(); if (document.readyState !== 'complete') addEventListener('load', go, { once: true });
  });

  // pagination (Neil, 15 Dec: every list gets page numbers, prev/next and "Showing X–Y of Z")
  // <list data-paginate="9" data-noun="courses" [data-pg-search="#input"] [data-pg-compact]>
  // Works with the tab filters and searches: items they hide (hidden / display:none / .pg-nomatch) are left out,
  // and any change to them sends the list back to page 1.
  // singular for a single result: people → person, opportunities → opportunity, campaigns → campaign
  const one = n => n.replace(/\bpeople$/, 'person').replace(/ies$/, 'y').replace(/(?<!s)s$/, '');
  function pagers() {
    $$('[data-paginate]').forEach(list => {
      const base = +list.dataset.paginate || 9, noun = list.dataset.noun || 'items';
      // card grids: fill the last row before starting the next page, whatever the number of columns (QA B-021)
      let per = base;
      const perPage = () => { const c = getComputedStyle(list); if (!list.offsetParent) return per; if (c.display !== 'grid') return base + (list._more || 0); const n = c.gridTemplateColumns.split(' ').length; return n > 1 ? Math.ceil(base / n) * n : base; };
      const items = () => [...list.children];
      const host = list.closest('.tbl-wrap') || list;
      const pg = document.createElement('div');
      pg.className = 'pager' + (list.hasAttribute('data-pg-compact') ? ' pager--compact' : '');
      host.after(pg);
      // nothing matches a search or filter: say so instead of leaving a blank space (QA round 1)
      const none = list.hasAttribute('data-pg-noempty') ? null : document.createElement('p');
      if (none) { none.className = 'pg-empty'; none.hidden = true; none.innerHTML = `<i class="ph-duotone ph-magnifying-glass"></i>No ${noun} found. Try another word or clear the filters.`; pg.before(none); }
      let page = 1, busy = false, sig = '';
      const sigOf = () => items().map(el => ok(el) ? 1 : 0).join('');
      const ok = el => !el.hidden && el.style.display !== 'none' && !el.classList.contains('pg-nomatch') && !el.classList.contains('f-off');
      const nums = (n, cur) => {
        // A-080: phones and narrow boxes show at most five places, so the pages stay on one line inside the box
        if (n > 5 && (innerWidth <= 680 || (pg.clientWidth && pg.clientWidth < 340))) return cur <= 2 ? [1, 2, 3, '…', n] : cur >= n - 1 ? [1, '…', n - 2, n - 1, n] : [1, '…', cur, '…', n];
        if (n <= 7) return Array.from({ length: n }, (_, i) => i + 1);
        const out = [1]; const a = Math.max(2, cur - 1), b = Math.min(n - 1, cur + 1);
        if (a > 2) out.push('…'); for (let i = a; i <= b; i++) out.push(i); if (b < n - 1) out.push('…'); out.push(n); return out;
      };
      const render = () => {
        busy = true; per = perPage();
        const all = items(), vis = all.filter(ok), total = vis.length, pages = Math.max(1, Math.ceil(total / per));
        page = Math.min(Math.max(1, page), pages);
        all.forEach(el => el.classList.remove('pg-off'));
        vis.forEach((el, i) => el.classList.toggle('pg-off', i < (page - 1) * per || i >= page * per));
        const from = total ? (page - 1) * per + 1 : 0, to = Math.min(total, page * per);
        pg.hidden = !total;
        if (none) none.hidden = !!total || !all.length;
        pg.innerHTML = !total ? '' : `<p class="pager-info">Showing <b>${from}–${to}</b> of <b>${total}</b> ${total === 1 ? one(noun) : noun}</p>` + (pages > 1 ?
          `<nav class="pager-nav" aria-label="Pages"><button type="button" class="pg-btn pg-prev" ${page === 1 ? 'disabled' : ''} aria-label="Previous page"><i class="ph-bold ph-caret-left"></i><span>Previous</span></button><span class="pg-nums">` +
          nums(pages, page).map(n => n === '…' ? '<span class="pg-gap">…</span>' : `<button type="button" class="pg-num${n === page ? ' is-on' : ''}" ${n === page ? 'aria-current="page"' : ''} data-p="${n}" aria-label="Page ${n}">${n}</button>`).join('') +
          `</span><button type="button" class="pg-btn pg-next" ${page === pages ? 'disabled' : ''} aria-label="Next page"><span>Next</span><i class="ph-bold ph-caret-right"></i></button></nav>` : '');
        sig = sigOf(); mo.takeRecords(); busy = false;
      };
      pg.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b || b.disabled) return;
        page = b.dataset.p ? +b.dataset.p : page + (b.classList.contains('pg-next') ? 1 : -1);
        render();
        const top = (list.closest('.tbl-wrap') || list).getBoundingClientRect().top;
        if (top < 70) (list.closest('.card, .tbl-wrap, section') || list).scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      });
      const mo = new MutationObserver(() => { if (busy || sigOf() === sig) return; page = 1; render(); });
      mo.observe(list, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'style', 'class'] });
      const q = list.dataset.pgSearch && $(list.dataset.pgSearch);
      if (q) q.addEventListener('input', () => {
        const v = q.value.trim().toLowerCase();
        items().forEach(el => el.classList.toggle('pg-nomatch', !!v && !el.textContent.toLowerCase().includes(v)));
        page = 1; render();
      });
      matchMedia('(max-width: 680px)').addEventListener('change', render);
      list.addEventListener('pg-refresh', () => { page = 1; render(); });
      list.addEventListener('pg-more', render);
      render();
      if (window.ResizeObserver) new ResizeObserver(() => { if (perPage() !== per) render(); }).observe(list);
      // ?q=words from the top search
      const start = q && new URLSearchParams(location.search).get('q');
      if (start) { q.value = start; q.dispatchEvent(new Event('input', { bubbles: true })); setTimeout(() => q.scrollIntoView({ block: 'center' }), 60); }
    });
  }


  // tablet and phone: each table row becomes a card with its column names, so nothing is hidden at the side (QA B-194 to B-200, B-202)
  // dates, short names, codes and amounts in tables never break over two lines (QA A-061)
  function oneLine() {
    const IS = /^((Today|Yesterday|\d{1,2} [A-Z][a-z]{2,8})( \d{4})?((, ?| · | )\d{1,2}:\d{2})?|[A-Z][\w'-]+ [A-Z]\.|[-+]?£[\d,.]+|[A-Z]{1,4}-\d+)$/;
    const go = () => $$('.tbl td, .tbl td :is(b, span, small, time, a)').forEach(x => {
      if (x.classList.contains('nw')) return;
      if (!x.firstElementChild) { if (IS.test(x.textContent.trim())) x.classList.add('nw'); return; }
      [...x.childNodes].forEach(n => { if (n.nodeType !== 3 || !IS.test(n.data.trim())) return; const w = document.createElement('span'); w.className = 'nw'; n.replaceWith(w); w.append(n); });   // a date next to a badge
    });
    go(); new MutationObserver(go).observe($('.main') || document.body, { childList: true, subtree: true });
  }
  // tables never run off the side: cards on tablet and phone, and on wider screens tighter columns first, then cards (QA B-194, Admin A-062)
  function tableCards() {
    const fit = t => {
      const w = t.parentElement, n = t.tHead ? t.tHead.rows[0].cells.length : 0; if (!w.clientWidth) return;   // a closed tab is measured when it opens
      if (t._fw !== innerWidth) { t._fw = innerWidth; t._fm = 0; }
      const set = m => { t._fm = m; t.classList.toggle('is-slim', m === 1); t.classList.toggle('is-cards', m === 2); };
      const over = () => w.scrollWidth - w.clientWidth > 1;
      // as many columns as there are details, so they share the full width of the card (Admin A-079, A-083, A-086)
      const cols = () => { if (innerWidth <= 680) return; const W = w.clientWidth - 16, M = Math.max(1, Math.floor(W / 148)), LG = /^(Alert|Subject|Email|What they asked|Where it's used|What the AI flagged)$/;
        const rs = [...t.tBodies[0].rows].map(r => [...r.cells].slice(1).filter(c => c.dataset.th && c.dataset.th !== 'Why').map(c => role === 'admin' && LG.test(c.dataset.th) ? [2, 2] : [1, c.classList.contains('is-wide') ? 2 : 1]));
        const sum = (l, k) => l.reduce((n, x) => n + x[k], 0), most = Math.max(1, ...rs.map(l => sum(l, 0))), roomy = W / most >= 190, k = roomy ? 0 : 1, all = Math.max(1, ...rs.map(l => sum(l, k)));
        // the number of columns that leaves the least empty room at the end of a line
        const gap = n => rs.reduce((g, l) => { let x = 0; l.forEach(c => { const s = Math.min(c[k], n); if (x + s > n) { g += 3 * (n - x); x = 0; } x += s; }); return g + (l.length ? n - x + 2 * lines(l, n) : 0); }, 0), lines = (l, n) => { let x = 0, c = 1; l.forEach(d => { const s = Math.min(d[k], n); if (x + s > n) { c++; x = 0; } x += s; }); return c; };
        let best = Math.min(all, M); if (all > M) for (let n = M; n >= Math.max(2, Math.ceil(all / 3)); n--) if (gap(n) < gap(best)) best = n;
        t.classList.toggle('is-roomy', roomy); t.style.setProperty('--cn', best); };
      // short texts on one line, when the list still fits and gets no taller (Admin A-080, A-087)
      const tight = () => {
        const C = ['is-tight', 'is-tight2'], m = t._fm; t.classList.remove(...C); if (m === 2 || getComputedStyle(t).tableLayout === 'fixed') return; const h = t.offsetHeight;
        for (const c of C) for (const w1 of m ? [1] : [0, 1]) { set(w1); t.classList.add(c); if (!over() && t.offsetHeight < h) return; t.classList.remove(c); }
        set(m);
      };
      if (innerWidth <= (t.matches('.sx-mini, .adm-perm') ? 680 : 1000) && n > 3) { set(2); return cols(); }
      if (t._fm === 2) { set(2); return cols(); }                       // the same look on every page of the list
      set(t._fm); if (!t._fm && over()) set(1);
      if (t._fm === 1 && (over() || [...t.tBodies[0].rows].some(r => r.offsetHeight > 112))) { set(2); cols(); }
      tight();
    };
    const ro = new ResizeObserver(es => es.forEach(e => { const t = e.target.querySelector(':scope > .tbl'); if (t && t._fx !== e.target.clientWidth + '/' + innerWidth) { t._fx = e.target.clientWidth + '/' + innerWidth; fit(t); } }));
    // on phones two details share a line: one that would sit alone gets its own short line
    const LONG = role === 'admin' ? ['Alert', 'Subject', 'Email', 'What they asked', "Where it's used", 'What the AI flagged', 'Why', 'Subject (sample)', 'Decision'] : ['Why'];
    const solo = r => { let open = null; const alone = new Set(), cs = [...r.cells].slice(1).filter(c => c.dataset.th); cs.forEach(c => { if (c.classList.contains('is-wide') || LONG.includes(c.dataset.th)) { if (open) alone.add(open); open = null; } else open = open ? null : c; }); if (open) alone.add(open); cs.forEach(c => c.classList.toggle('is-solo', alone.has(c))); };
    const go = () => $$('.content .tbl-wrap > .tbl:not(.cl-tbl):not(.sx-hours)').forEach(t => {
      const h = $$('thead th', t).map(x => x.textContent.trim()); t.classList.toggle('is-sorts', $$('thead th button', t).length > 2);
      $$('tbody tr', t).forEach(r => { if (r.cells.length !== h.length) return; [...r.cells].forEach((c, i) => { if (c.dataset.th !== h[i]) c.dataset.th = h[i]; const b = i && c.querySelector(':scope > .badge'); c.classList.toggle('is-wide', !!b && b.textContent.trim().length > 16); const L = c.textContent.trim().length; c.classList.toggle('is-nw', L < 27); c.classList.toggle('is-nw2', L < 15); }); solo(r); });   // a long label gets room for one line
      if (t.tFoot) [...t.tFoot.rows].forEach(r => { let i = 0; [...r.cells].forEach((c, k) => { const l = k ? h[i] || '' : ''; i += c.colSpan; if (c.dataset.th !== l) c.dataset.th = l; }); });   // the totals row
      if (!t._ro) { t._ro = 1; ro.observe(t.parentElement); }
      fit(t);
    });
    go(); new MutationObserver(go).observe($('.main') || document.body, { childList: true, subtree: true });
    if (document.fonts) document.fonts.ready.then(() => { $$('.tbl').forEach(t => { t._fm = 0; }); go(); });
  }

  // cards side by side: no big empty area at the bottom of the shorter one (Brand B-307)
  // 1. a list with more pages shows more rows, 2. a small rest is shared between the rows, 3. otherwise the card ends after its content
  function fillCards() {
    const seen = e => e.offsetHeight > 0 && e.offsetWidth > 0, R = e => e.getBoundingClientRect();
    const empty = c => {   // from the last thing you can see to the end of the card
      const b = R(c).bottom; let m = R(c).top; const r = document.createRange(), w = document.createTreeWalker(c, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) { const t = w.currentNode; if (!t.data.trim() || !seen(t.parentElement)) continue; r.selectNodeContents(t); const q = r.getBoundingClientRect(); if (q.height) m = Math.max(m, Math.min(q.bottom, b)); }
      $$('img, svg, canvas, input, select, textarea, button, .btn, i, video', c).forEach(e => { const q = R(e); if (q.height) m = Math.max(m, Math.min(q.bottom, b)); });
      return b - m;
    };
    const REST = 44, rows = l => [...l.children].filter(seen);
    const run = () => {
      const cards = $$('.content .grid > .card');
      cards.forEach(c => { c.classList.remove('is-hug', 'is-fill'); $$('.is-spread', c).forEach(l => { l.classList.remove('is-spread'); [...l.children].forEach(x => { x.style.minHeight = ''; }); }); });
      if (innerWidth <= 680) { $$('[data-paginate]').forEach(l => { if (l._more) { l._more = 0; l.dispatchEvent(new Event('pg-more')); } }); return; }
      $$('.content .grid').forEach(g => {
        if (g.parentElement.closest('.grid > .card') || !seen(g)) return;
        [...g.children].filter(c => c.matches('.card') && seen(c)).forEach(c => {
          if (![...g.children].some(o => o !== c && seen(o) && Math.abs(R(o).top - R(c).top) < 4)) return;   // alone in its row
          const l = [...c.querySelectorAll('[data-paginate]')].filter(seen).pop();
          let e = empty(c) - REST;
          if (l && l._mw !== innerWidth && getComputedStyle(l).display !== 'grid') {
            l._mw = innerWidth; if (l._more) { l._more = 0; l.dispatchEvent(new Event('pg-more')); e = empty(c) - REST; }
            const v = rows(l), h = v.length ? Math.max(...v.map(x => x.offsetHeight)) : 0, left = l.children.length - v.length;
            const k = h ? Math.min(left, Math.floor((e + 14) / h)) : 0;
            if (k > 0) { l._more = k; l.dispatchEvent(new Event('pg-more')); e = empty(c) - REST; }
          }
          if (e < 16) return;
          const u = [...c.querySelectorAll('.list')].filter(x => seen(x) && getComputedStyle(x).display !== 'grid').pop(), v = u ? rows(u) : [];
          const three = g.matches('.cl-three, .co-three, .er-side');
          if (v.length > 1 && e / v.length <= (three ? 46 : 26)) { v.forEach(x => { x.style.minHeight = Math.floor(x.offsetHeight + e / v.length) + 'px'; }); u.classList.add('is-spread'); return; }
          if (three && e < 80 && c.children.length > 2 && ![...c.children].some(x => x.matches('.btn, a, button, span'))) { c.classList.add('is-fill'); return; }
          if (e > 20 && (three || g.matches('.g-main, .g-side, .g-2'))) c.classList.add('is-hug');
        });
      });
    };
    let t; const soon = d => { clearTimeout(t); t = setTimeout(run, d); };
    run(); soon(400); addEventListener('load', () => soon(60)); addEventListener('resize', () => soon(120));
    ['click', 'change', 'input'].forEach(n => document.addEventListener(n, () => soon(120)));
    if (document.fonts) document.fonts.ready.then(() => soon(60));
  }

  // ---------- settings: checked, saved in this browser and shown again (QA B-180, B-181) ----------
  const SK = 'st-set-' + role, saved = () => { try { return JSON.parse(localStorage.getItem(SK)) || {}; } catch (e) { return {}; } };
  function settingsPage() {
    const save = $('[data-save-settings]'); if (!save) return;
    const f = $$('.content input, .content select, .content textarea').filter(x => !/password|file|radio|search/.test(x.type) && x.id !== 'tf-tg' && !x.dataset.int && (x.id || x.getAttribute('aria-label') || x.dataset.say));
    const key = x => x.id || x.dataset.say || x.getAttribute('aria-label'), v = saved();
    f.forEach(x => { if (v[key(x)] === undefined) return; if (x.type === 'checkbox') x.checked = v[key(x)]; else { x.value = v[key(x)]; if (x.selectedIndex === -1) x.selectedIndex = 0; } });
    const RULE = {
      name: [x => x.trim().length > 1, 'Enter a name.'],
      email: [x => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(x.trim()), 'Enter a full email address, like name@example.com.'],
      phone: [x => /^[\d\s()+-]+$/.test(x) && x.replace(/\D/g, '').length > 8 && x.replace(/\D/g, '').length < 14, 'Enter a phone number with 9 to 13 digits, no letters.'],
      web: [x => !x.trim() || /^(https?:\/\/)?[^\s.]+(\.[^\s.]+)+$/.test(x.trim()), 'Enter a website, like www.example.co.uk.'],
      need: [x => x.trim().length > 1, 'Fill this in.'],
    };
    const checked = $$('[data-check]');
    const test = x => {
      const r = RULE[x.dataset.check], ok = r[0](x.value), box = x.closest('.field'); let e = $('.field-err', box);
      if (ok) { if (e) e.remove(); } else if (!e) { e = document.createElement('span'); e.className = 'field-err'; e.id = x.id + '-err'; e.setAttribute('role', 'alert'); e.textContent = r[1]; box.appendChild(e); }
      x.toggleAttribute('aria-invalid', !ok); if (ok) x.removeAttribute('aria-describedby'); else { x.setAttribute('aria-invalid', 'true'); x.setAttribute('aria-describedby', x.id + '-err'); }
      return ok;
    };
    checked.forEach(x => x.addEventListener('input', () => { if (x.hasAttribute('aria-invalid')) test(x); }));
    save.addEventListener('click', () => {
      const bad = checked.filter(x => !test(x));
      if (bad.length) { const p = bad[0].closest('[data-pane]'), t = p && $('[data-tabs] [data-tab="' + p.dataset.pane + '"]'); if (t) t.click(); bad[0].focus(); window.stToast(bad.length === 1 ? 'Not saved. Please check 1 field.' : 'Not saved. Please check ' + bad.length + ' fields.'); return; }
      const o = {}; f.forEach(x => { o[key(x)] = x.type === 'checkbox' ? x.checked : x.value; });
      try { localStorage.setItem(SK, JSON.stringify(o)); } catch (e) { /* private mode */ }
      looks(); window.stToast('Settings saved');
    });
  }
  // Display and Currency from Settings apply to every page of the account
  let euro;
  function looks() {
    if (!role || role === 'admin') return;
    const v = saved(), d = v.Display || '';
    document.documentElement.classList.toggle('st-dark', /^Dark/.test(d) || (/^Match/.test(d) && matchMedia('(prefers-color-scheme: dark)').matches));
    const on = /EUR/.test(v.Currency || '');
    if (on === !!euro) return;
    if (!on) { euro.disconnect(); euro = null; $$('.st-eur').forEach(x => x.replaceWith(x.textContent)); return; }
    // the pounds stay in the page (sums and downloads use them); only what you see is in euros, at an example rate
    const R = 1.15, P = /£\s?(\d[\d,]*)(\.\d+)?(k|m)?/g;
    const conv = t => t.replace(P, (m, a, b, k) => '€' + (parseFloat(a.replace(/,/g, '') + (b || '')) * R).toLocaleString('en-GB', k ? { maximumFractionDigits: 1 } : { minimumFractionDigits: b ? 2 : 0, maximumFractionDigits: b ? 2 : 0 }) + (k || ''));
    const walk = n => {
      const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT), l = []; while (w.nextNode()) l.push(w.currentNode); if (n.nodeType === 3) l.push(n);
      l.forEach(t => { const p = t.parentElement; if (!p || !/£\s?\d/.test(t.data) || p.closest('.st-eur, svg, script, style, option, textarea, [data-gbp]')) return;
        const s = document.createElement('span'); s.className = 'st-eur'; s.dataset.eur = conv(t.data); const i = document.createElement('span'); i.textContent = t.data; t.replaceWith(s); s.appendChild(i); });
    };
    walk(document.body);
    euro = new MutationObserver(l => l.forEach(m => m.type === 'characterData' ? (m.target.parentElement && m.target.parentElement.closest('.st-eur') ? m.target.parentElement.closest('.st-eur').dataset.eur = conv(m.target.data) : walk(m.target)) : m.addedNodes.forEach(n => { if (n.isConnected && (n.nodeType === 1 || n.nodeType === 3)) walk(n); })));
    euro.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  // ---------- top search (QA B-006): pages, people, campaigns, content; admin: brands, creators, campaigns, tickets ----------
  function topSearch() {
    const box = $('.top-search'), inp = box && $('input', box); if (!inp) return;
    // tablet and phone: the search opens over the header from its own button (QA B-188)
    const bar = box.closest('.top'), find = $('[data-top-find]', bar), full = o => { bar.classList.toggle('is-search', o); if (o) inp.focus(); else { inp.value = ''; inp.dispatchEvent(new Event('input')); find.focus(); } };
    find.addEventListener('click', () => full(true));
    $('[data-top-find-x]', bar).addEventListener('click', e => { e.preventDefault(); full(false); });
    inp.addEventListener('keydown', e => { if (e.key === 'Escape' && bar.classList.contains('is-search')) full(false); });
    const rows = $$('.nav a[data-nav]').map(a => ({ t: a.textContent.replace(/\d+$/, '').trim(), k: 'Page', i: 'arrow-square-out', h: a.getAttribute('href') }));
    const add = (kind, icon, list, href) => list.forEach(x => { const t = Array.isArray(x) ? x[0] : x; rows.push({ t, k: kind, i: icon, h: href(Array.isArray(x) ? x[1] : x) }); });
    const q = encodeURIComponent;
    let gone = ''; try { gone = localStorage.getItem('st-camps-gone') || ''; } catch (e) { /* private mode */ } // campaigns the brand deleted
    if (role === 'brand') {
      add('Person', 'user', [['Sarah M.', 'sarah'], ['James R.', 'james'], ['Aisha K.', 'aisha'], ['Matt T.', 'matt'], ['Chloe B.', 'chloe'], ['Daniel F.', 'daniel'], ['Amy L.', 'amy'], ['James T.', 'jamest'], ['Lily P.', 'lily'], ['Ravi S.', 'ravi'], ['Tom H.', 'tom'], ['Priya N.', 'priya'], ['Marcus D.', 'marcus'], ['Ella W.', 'ella'], ['Ben C.', 'ben']], x => L('people') + '?person=' + x);
      add('Campaign', 'megaphone-simple', ['Discover Our New Menu', 'Weekend Brunch Buzz', 'Local Coffee Lovers', 'Summer Tasting Series', 'Autumn Menu Launch', 'Sunday Roast Pop-up', 'Christmas Gift Cards', 'Student Loyalty Week', 'Oat Milk Swap', 'Barista Takeover', 'Pumpkin Spice Return', 'Dog-Friendly Café', 'Open Mic Night', 'New Year Detox Menu'].filter(x => !gone.includes('"' + x.toLowerCase().replace('é', 'e').replace(/[^a-z0-9]+/g, '-') + '"')), x => L('campaigns') + '?q=' + q(x));
      try { (JSON.parse(localStorage.getItem('st-camps')) || []).forEach(c => { if (c.title && !rows.some(r => r.k === 'Campaign' && r.t === c.title)) add('Campaign', 'megaphone-simple', [c.title], x => L('campaigns') + '?q=' + q(x)); }); } catch (e) { /* private mode */ }   // the brand's own campaigns and drafts
    } else if (role === 'creator') {
      add('My collaboration', 'handshake', [['Grind & Co. · Discover Our New Menu', 'grind'], ['GlowSkin · UGC Video Series', 'glowskin'], ['Local Gym · Open Day Campaign', 'localgym'], ['Travel Collective · Spring Escapes', 'travel']], x => L('collaboration') + '?c=' + x);   // QA C-223
      add('Brand', 'storefront', ['Grind & Co.', 'FitPulse', 'Manchester Winter Market', 'PureSkin', 'EcoHome', 'Manchester Eats', 'StyleHub', 'Bean There', 'Urban Yoga', 'Northern Cinema', 'Peak Nutrition', 'Northwest Escapes'], x => L('opportunities') + '?q=' + q(x));
      add('Opportunity', 'megaphone-simple', ['New Winter Menu', 'January Wellness Campaign', 'Visit & share the Winter Market', 'Skincare Product Review', 'Sustainable Living at Home', 'Top Brunch Spots Guide', 'Spring Fashion Collaboration', 'Plastic-Free Kitchen Swap', 'Winter Outfit Haul', 'Latte Art Weekend', 'First Class Free', 'Student Night Launch', 'Street Food Market Tour', 'Protein Bar Taste Test', 'Spring Cabin Breaks'], x => L('opportunities') + '?q=' + q(x));
      add('Content', 'images', ['Brunch Collection', 'Winter Skincare Range', 'Top Brunch Spots', 'Voiceover · Gym Promo', 'Campaign Script', 'Plastic-Free Kitchen', 'Street Food Tour', 'Yoga Class Promo', 'Student Night Story', 'Brunch Taste Test', 'Gift Card Reel'], x => L('library') + '?q=' + q(x));
    } else (window.stAdmFind || []).forEach(x => { if (rows.some(r => r.h === L(x.page))) rows.push({ t: x.t, k: x.k, i: x.i, h: L(x.to) + x.q, s: x.s }); });
    const more = role === 'brand' ? [['campaigns', 'campaigns'], ['library', 'content']] : role === 'creator' ? [['opportunities', 'opportunities'], ['library', 'your content']] : [];
    const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    const menu = document.createElement('div'); menu.className = 'top-menu ts-menu'; menu.id = 'ts-menu'; menu.hidden = true; menu.setAttribute('role', 'listbox'); menu.setAttribute('aria-label', 'Search results');
    box.after(menu); menu.parentNode.classList.add('has-ts');
    inp.setAttribute('role', 'combobox'); inp.setAttribute('aria-controls', 'ts-menu'); inp.setAttribute('aria-expanded', 'false'); inp.setAttribute('autocomplete', 'off');
    let on = 0;
    const links = () => $$('a', menu);
    const mark = n => { const l = links(); if (!l.length) return; on = (n + l.length) % l.length; l.forEach((a, i) => { a.classList.toggle('is-on', i === on); a.setAttribute('aria-selected', i === on); }); inp.setAttribute('aria-activedescendant', l[on].id); l[on].scrollIntoView({ block: 'nearest' }); };
    const show = o => { menu.hidden = !o; inp.setAttribute('aria-expanded', o); if (!o) inp.removeAttribute('aria-activedescendant'); };
    const place = () => { menu.style.left = box.offsetLeft + 'px'; menu.style.width = Math.max(box.offsetWidth, 300) + 'px'; };
    const draw = () => {
      const v = inp.value.trim().toLowerCase(); if (!v) { show(false); return; }
      const hit = rows.map(r => { const t = r.t.toLowerCase(), all = (r.t + ' ' + (r.s || '')).toLowerCase(); return [t.startsWith(v) ? 0 : t.includes(' ' + v) ? 1 : all.includes(v) ? 2 : 9, r]; }).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0]).slice(0, 7).map(x => x[1]);
      let h = hit.map(r => `<a href="${esc(r.h)}"><i class="ph-bold ph-${r.i}"></i><span>${esc(r.t)}</span><small>${r.k}</small></a>`).join('');
      if (!hit.length) h += `<p>Nothing called “${esc(inp.value.trim())}”.</p>`;
      h += more.map(m => `<a class="ts-all" href="${L(m[0])}?q=${q(inp.value.trim())}"><i class="ph-bold ph-magnifying-glass"></i><span>Search ${m[1]} for “${esc(inp.value.trim())}”</span></a>`).join('');
      menu.innerHTML = h; links().forEach((a, i) => { a.id = 'ts-' + i; a.setAttribute('role', 'option'); a.tabIndex = -1; });
      place(); show(true); mark(0);
    };
    inp.addEventListener('input', draw); inp.addEventListener('focus', draw);
    inp.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { if (menu.hidden) return; e.preventDefault(); mark(on + (e.key === 'ArrowDown' ? 1 : -1)); }
      else if (e.key === 'Enter') { const a = !menu.hidden && links()[on]; if (a) { e.preventDefault(); location.href = a.href; } }
      else if (e.key === 'Escape') show(false);
    });
    document.addEventListener('click', e => { if (!menu.contains(e.target) && !box.contains(e.target)) show(false); });
    inp.addEventListener('blur', () => setTimeout(() => { if (!menu.contains(document.activeElement)) show(false); }, 150));
    addEventListener('resize', () => { if (!menu.hidden) place(); });
  }
  // ---------- "Reset filters" beside the search and dropdowns of every list, shown once one of them is changed (QA B-073).
  // data-reset-more names an extra control to put back: a chip, or the button that clears a filter box
  $$('.toolbar').forEach(bar => {
    const sels = $$('.select', bar), q = $('input[type="search"]', bar); if (!sels.length || !q) return;
    const more = bar.dataset.resetMore && $(bar.dataset.resetMore), box = $('[data-open]', bar);
    const b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn-soft tb-reset'; b.hidden = true;
    b.innerHTML = '<i class="ph-bold ph-arrow-counter-clockwise"></i>Reset filters'; bar.appendChild(b);
    const extra = () => !!more && (more.matches('.chip') ? !more.classList.contains('is-on') : !!box && /\(\d+\)/.test(box.textContent));
    const paint = () => { b.hidden = !(q.value.trim() || sels.some(s => s.selectedIndex > 0) || extra()); };
    b.addEventListener('click', () => {
      sels.forEach(s => { if (s.selectedIndex > 0) { s.selectedIndex = 0; ['input', 'change'].forEach(t => s.dispatchEvent(new Event(t, { bubbles: true }))); } });
      if (q.value) { q.value = ''; q.dispatchEvent(new Event('input', { bubbles: true })); }
      const x = extra(); if (x) more.click();
      let p = bar.parentElement, tabs = null; for (let i = 0; i < 2 && p && !tabs; i++, p = p.parentElement) tabs = $('[data-tabs]', p);
      const all = tabs && $('[data-tab="all"]', tabs); if (all && !all.classList.contains('is-active')) all.click();
      paint(); sels[0].focus({ preventScroll: true }); if (!(x && box)) toast('Filters cleared');
    });
    ['input', 'change'].forEach(t => bar.addEventListener(t, paint));
    if (more && more.matches('.chip')) more.parentElement.addEventListener('click', () => setTimeout(paint, 0));
    if (box) new MutationObserver(paint).observe(box, { childList: true, characterData: true, subtree: true });
    setTimeout(paint, 0); addEventListener('pageshow', paint);
  });
  function msRead(who) { try { return JSON.parse(localStorage.getItem('st-ms-read-' + who)) || []; } catch (e) { return []; } }
  // ---------- opened chats count as read: the row, the Unread tab, the menu number and Overview agree (QA B-130)
  const mRole = /\/creator\//.test(location.pathname) ? 'creator' : 'brand', cid = c => c.dataset.id || c.dataset.k || c.dataset.name;
  function readConv(c) {
    if (!/\bunread\b/.test(c.dataset.cat || '')) return;
    const l = msRead(mRole); if (!l.includes(cid(c))) l.push(cid(c));
    try { localStorage.setItem('st-ms-read-' + mRole, JSON.stringify(l)); } catch (e) { /* private mode */ }
    showRead();
  }
  function showRead() {
    const l = msRead(mRole), left = Math.max(0, 3 - l.length);
    document.querySelectorAll('.conv').forEach(c => { if (l.includes(cid(c))) { c.dataset.cat = c.dataset.cat.replace(/\bunread\s*/, '').trim(); const u = c.querySelector('.unread'); if (u) u.remove(); } });
    const t = document.querySelector('[data-tabs="conv"] [data-tab="unread"], .chat [data-tab="unread"]');
    if (t) { const n = t.querySelector('.n'); if (n) { n.textContent = left; n.hidden = !left; } else t.textContent = left ? `Unread (${left})` : 'Unread'; if (t.classList.contains('is-active')) t.click(); }
    document.querySelectorAll('[data-nav="messages"] .count').forEach(x => { x.textContent = left; x.hidden = !left; });
    document.querySelectorAll('[data-unread]').forEach(x => { x.textContent = left ? left + ' unread message' + (left > 1 ? 's' : '') : 'No unread messages'; });
  }
  // a message you send shows in the list at once (QA B-131)
  document.addEventListener('click', e => {
    const b = e.target.closest('.chat [data-send]'); if (!b) return;
    const inp = b.closest('.chat').querySelector('.composer input'), text = inp ? inp.value.trim() : ''; if (!text) return;
    setTimeout(() => {
      const c = b.closest('.chat').querySelector('.conv.is-on'); if (!c || inp.value.trim()) return;   // still there: the message was stopped by the check
      (c.sent = c.sent || []).push([text, Date.now()]); const none = document.querySelector('.ms-empty'); if (none) none.remove();
      const all = sentAll(), nm = c.querySelector('.li-main b'); all[cid(c)] = { n: nm ? nm.textContent.trim() : '', m: c.sent };
      try { localStorage.setItem('st-ms-sent-' + mRole, JSON.stringify(all)); } catch (e) { /* private mode */ }
      sentRow(c); c.parentNode.prepend(c); c.parentNode.dispatchEvent(new Event('pg-refresh')); c.parentNode.scrollTop = 0;
    }, 0);
  }, true);
  const sentAll = () => { try { return JSON.parse(localStorage.getItem('st-ms-sent-' + mRole)) || {}; } catch (e) { return {}; } };
  const sentAt = t => { const d = new Date(t), hm = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); return d.toDateString() === new Date().toDateString() ? [hm, hm] : [d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }), d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + ', ' + hm]; };
  function sentRow(c) { const x = c.sent[c.sent.length - 1], p = [...c.querySelectorAll('.li-main small')].pop(), tm = c.querySelector('time'); if (p) p.textContent = 'You: ' + x[0]; if (tm) tm.textContent = sentAt(x[1])[0]; }
  function sentShow(c) {
    const box = c.closest('.chat').querySelector('.msgs'); if (!box || box.querySelector('[data-sent]')) return;
    c.sent.forEach(x => { const m = document.createElement('div'), b = document.createElement('div'), t = document.createElement('time'); m.className = 'msg me'; m.dataset.sent = '1'; b.className = 'bub'; b.textContent = x[0]; t.textContent = sentAt(x[1])[1] + ' ✓'; b.appendChild(t); m.appendChild(b); box.appendChild(m); });
    box.scrollTop = 1e6;
  }
  document.addEventListener('click', e => {   // and it's still there when you come back to the chat
    const c = e.target.closest('.chat .conv'); if (c && c.sent) setTimeout(() => sentShow(c), 40);
  });
  addEventListener('load', () => {   // or after a refresh
    const all = sentAll(), rows = [...document.querySelectorAll('.chat .conv')].filter(c => all[cid(c)]); if (!rows.length) return;
    rows.forEach(c => { c.sent = all[cid(c)].m; sentRow(c); });
    const last = c => c.sent[c.sent.length - 1][1]; rows.sort((a, b) => last(a) - last(b)).forEach(c => c.parentNode.prepend(c));
    rows[0].parentNode.dispatchEvent(new Event('pg-refresh'));
    const on = document.querySelector('.chat .conv.is-on'); if (on && on.sent) setTimeout(() => sentShow(on), 40);
  });
  {
    const go = () => { showRead(); const c = document.querySelector('.chat .conv.is-on'), th = document.querySelector('.chat .chat-thread'); if (c && th && th.offsetParent && document.querySelector('.chat .chat-list') && document.querySelector('.chat .chat-list').offsetParent) readConv(c); };   // on wide screens the first chat is already open
    if (document.readyState === 'complete') go(); else addEventListener('load', go);
  }

  // ---------- list filters and sort (QA B-008, B-009). Pages say how: stList(list, { test: row => bool, sort: () => compare or null })
  window.stList = (sel, o) => {
    const list = $(sel), order = new Map(); if (!list) return { apply() {}, count: () => 0 };
    [...list.children].forEach((r, i) => order.set(r, i));
    const at = r => order.has(r) ? order.get(r) : -1;
    return {
      count: () => [...list.children].filter(r => !r.hidden && !r.classList.contains('pg-nomatch') && o.test(r)).length, // inside the open tab and search
      apply() {
        const rows = [...list.children], cmp = o.sort && o.sort();
        rows.forEach(r => r.classList.toggle('f-off', !o.test(r)));
        rows.slice().sort((a, b) => (cmp ? cmp(a, b) : 0) || at(a) - at(b)).forEach(r => list.appendChild(r));
        list.dispatchEvent(new CustomEvent('st-order', { detail: !!cmp })); list.dispatchEvent(new Event('pg-refresh'));
      },
    };
  };

  if (/\/app\/(brand|admin)\//.test(location.pathname)) { const c = document.createElement('script'); c.src = new URL('people-links.js', SELF).href; document.body.appendChild(c); } // creators' names open their own profile
  // Live AI chat on every brand, creator and sign-in screen (GLOBAL-FEATURES.md, G1); not in the admin portal
  if (!/\/admin\//.test(location.pathname) && document.body.dataset.role !== 'admin') { const c = document.createElement('script'); c.src = new URL('../../chat.js', SELF).href; document.body.appendChild(c); }
  settingsPage();
  looks();
  buildShell();
  oneLine(); tableCards(); fillCards();
  if (innerWidth <= 680) $$('[data-ph-s]').forEach(i => { i.placeholder = i.dataset.phS; }); // shorter example text on phones (QA B-213)
  topSearch();
  wire();
  videos();
  hashTab();
  pagers();
  flows();
  charts();
  entrance();
})();
// Toggle buttons say which one is selected (aria-pressed), and a view toggle highlights the one clicked.
// Clicking the option that is already selected changes nothing, by design.
(function () {
  var SEL = '.view-toggle > button, .chip[data-toggle], .adm-folders button[data-folder], button.f[data-folder]';
  function sync() { document.querySelectorAll(SEL).forEach(function (b) { b.setAttribute('aria-pressed', b.classList.contains('is-on') ? 'true' : 'false'); }); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.view-toggle > button'); if (b) Array.prototype.forEach.call(b.parentNode.children, function (x) { x.classList.toggle('is-on', x === b); });
  }, true);
  var t = 0; new MutationObserver(function () { if (!t) t = requestAnimationFrame(function () { t = 0; sync(); }); }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
  sync();
})();
/* the numbers on list tabs (and the boxes that open a tab) always match the rows in the list (QA B-071).
   Messages are left out: their number counts messages, not conversations. */
(() => {
  document.querySelectorAll('[data-tabs][data-filter]').forEach(bar => {
    const rows = () => [...document.querySelectorAll(bar.dataset.filter)].filter(r => r.dataset.cat !== undefined && r.dataset.out === undefined), first = rows()[0];   // data-out: left out by a period filter (QA B-154)
    if (!first || first.matches('.conv')) return;
    const put = (el, v) => { if (el && el.textContent !== String(v)) el.textContent = v; };
    const count = () => {
      const l = rows();
      bar.querySelectorAll('[data-tab]').forEach(t => {
        const k = t.dataset.tab, v = k === 'all' ? l.length : l.filter(r => r.dataset.cat.split(' ').includes(k)).length;
        put(t.querySelector('.n'), v); document.querySelectorAll(`[data-tab-jump="${k}"] .stat-val`).forEach(x => put(x, v));
        if (k === 'saved') document.querySelectorAll('[data-saved-n]').forEach(x => put(x, v));
      });
    };
    document.addEventListener('click', e => {   // a number box opens its tab
      const j = e.target.closest('[data-tab-jump]'), t = j && bar.querySelector(`[data-tab="${j.dataset.tabJump}"]`);
      if (t) { t.click(); t.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    });
    new MutationObserver(count).observe(first.parentNode, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-cat', 'data-out'] });
    count();
  });
})();
/* rows of tabs that slide: start with the open tab in view (QA B-032) */
(() => {
  const SEL = '.sx-subnav, .tabs, .pills', seen = new WeakSet();
  const centre = (r, el, smooth) => {
    if (!el || r.scrollWidth <= r.clientWidth) return;
    const a = el.getBoundingClientRect(), b = r.getBoundingClientRect();
    r.scrollTo({ left: r.scrollLeft + a.left - b.left - (b.width - a.width) / 2, behavior: smooth ? 'smooth' : 'auto' });
  };
  const start = r => { if (!r.dataset.moved) centre(r, r.querySelector('.is-on, .is-active, [aria-selected="true"]')); };   // until the person moves the row
  // the bar under the row: how much is in view, and where you are
  // on tablets a row that would leave one tab alone on a second line gets smaller first, then two even lines (QA C-241 to C-244)
  const TAB = matchMedia('(min-width: 681px)');
  const fit = r => {
    const k = r.matches('.tabs, .content .sx-subnav') && !r.closest('.chat-list') ? [...r.children].filter(x => x.offsetWidth) : []; const w = [r.clientWidth, k.length, r.textContent.length, !document.fonts || document.fonts.status].join(); if (r._w === w) return;
    r._w = w; r.classList.remove('is-tight', 'is-even'); r.style.removeProperty('--tc'); if (!TAB.matches || k.length < 3) return;
    const lines = () => new Set(k.map(x => Math.round(x.getBoundingClientRect().top))).size;
    if (lines() > 1) r.classList.add('is-tight');
    if (lines() > 1) { r.classList.add('is-even'); r.style.setProperty('--tc', Math.ceil(k.length / 2)); }
  };
  const bar = r => {
    fit(r);
    const max = r.scrollWidth - r.clientWidth, on = max > 3 && getComputedStyle(r).overflowX === 'auto';
    const was = r.classList.contains('is-slide');
    r.classList.toggle('is-slide', on); if (!on) return;
    r.style.setProperty('--sw', (r.clientWidth / r.scrollWidth * 100).toFixed(1) + '%');
    r.style.setProperty('--sx', (r.scrollLeft / max * 100).toFixed(1) + '%');
    if (!was) start(r);
  };
  const ro = new ResizeObserver(es => es.forEach(e => bar(e.target)));
  const scan = () => document.querySelectorAll(SEL).forEach(r => {
    if (seen.has(r)) { bar(r); return; }
    seen.add(r); ro.observe(r);
    r.addEventListener('scroll', () => bar(r), { passive: true });
    ['pointerdown', 'touchstart', 'wheel', 'keydown'].forEach(ev => r.addEventListener(ev, () => { r.dataset.moved = '1'; }, { passive: true }));
    r.addEventListener('click', e => { const t = e.target.closest('.tab, a, button'); if (t && r.contains(t)) centre(r, t, true); });
  });
  let t = 0; new MutationObserver(() => { if (!t) t = requestAnimationFrame(() => { t = 0; scan(); }); }).observe(document.body, { childList: true, subtree: true });
  const settle = () => { document.querySelectorAll(SEL).forEach(r => { r._w = ''; }); scan(); document.querySelectorAll(SEL).forEach(start); };
  scan(); window.addEventListener('load', () => { settle(); if (document.fonts) document.fonts.ready.then(settle); });
})();
/* Date and money columns sort up and down on every table (QA A-064). One tap: lowest or oldest first; the next tap turns it round. */
(() => {
  const WHEN = /^(date|dates|when|raised|ends|joined|submitted|opened|created|due|deadline|pays on|since|latest|release|release date|month|last active|last edited|last sync)$/i;
  const MON = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
  const DAY = 864e5, today = /\/sales-/.test(location.pathname) ? Date.UTC(2026, 2, 20) : Date.UTC(2026, 11, 15);   // the demo's own "today"
  const text = (tr, i) => { const c = tr.cells[i]; return c ? c.innerText.replace(/\s+/g, ' ').trim() || c.textContent.replace(/\s+/g, ' ').trim() : ''; };
  const money = s => { const m = /^free$/i.test(s) ? [0, '', '0'] : /^([−–+-]?)\s*£([\d,]+(?:\.\d+)?)(k?)/.exec(s); return !m || / off\b/.test(s) ? null : (m[1] && m[1] !== '+' ? -1 : 1) * parseFloat(m[2].replace(/,/g, '')) * (m[3] ? 1000 : 1); };
  const date = s => {
    const t = /(\d{1,2})[:.](\d{2})\s*(am|pm)?/i.exec(s), at = t ? ((+t[1] % (t[3] ? 12 : 24)) + (/pm/i.test(t[3] || '') ? 12 : 0)) * 36e5 + t[2] * 6e4 : 0;
    const d = /(\d{1,2}) (jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?,?(?: (20\d\d))?/i.exec(s); if (d) return Date.UTC(+(d[3] || 2026), MON[d[2].toLowerCase()], +d[1]) + at;
    const m = /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]* (20\d\d)/i.exec(s); if (m) return Date.UTC(+m[2], MON[m[1].toLowerCase()], 1);
    if (/^(online )?now\b|^just now/i.test(s)) return today + DAY - 1;
    const a = /(\d+) (min|h(?:ou)?r|day|week|month)(?:ute)?s? ago/i.exec(s); if (a) return today + DAY - 2 - a[1] * { min: 6e4, hr: 36e5, hour: 36e5, day: DAY, week: 7 * DAY, month: 30 * DAY }[a[2].toLowerCase()];
    return /^today/i.test(s) ? today + at : /^yesterday/i.test(s) ? today - DAY + at : /^tomorrow/i.test(s) ? today + DAY + at : null;
  };
  const place = new WeakMap(), seen = new WeakMap(), kept = new Map(); let n = 0;
  const run = (tb, s) => {
    const rows = [...tb.rows], val = new Map(rows.map(r => [r, s.read(text(r, s.i))]));
    rows.sort((a, b) => { const x = val.get(a), y = val.get(b); return x === null || y === null ? (x === null) - (y === null) || place.get(a) - place.get(b) : (x - y) * s.dir || place.get(a) - place.get(b); });   // empty ones stay last
    rows.forEach(r => tb.appendChild(r)); tb.dispatchEvent(new Event('pg-refresh'));
  };
  const mark = (t, s) => t.querySelectorAll('th[aria-sort]').forEach(th => { const on = s && th.cellIndex === s.i; th.setAttribute('aria-sort', !on ? 'none' : s.dir > 0 ? 'ascending' : 'descending'); th.querySelector('.th-sort > i').className = 'ph-bold ph-caret-' + (!on ? 'up-down' : s.dir > 0 ? 'up' : 'down'); });
  const look = t => {
    const tb = t.tBodies[0], hr = t.tHead && t.tHead.rows[0]; if (!tb || !hr) return;
    const rows = [...tb.rows]; if (seen.get(t) === rows.length && rows.every(r => place.has(r))) return;
    seen.set(t, rows.length); if (rows.some(r => [...r.cells].some(c => c.colSpan > 1))) return;
    const fresh = rows.some(r => !place.has(r)); rows.forEach(r => { if (!place.has(r)) place.set(r, n++); });
    const key = [...hr.cells].map(c => c.textContent.trim()).join('|') + (t.closest('[id]') ? t.closest('[id]').id : '');
    if (rows.length > 1) [...hr.cells].forEach((th, i) => {
      if (th.querySelector('.th-sort')) return;
      const vals = rows.map(r => text(r, i)).filter(v => v && !/^[—–-]$/.test(v)), most = f => vals.length && vals.filter(v => f(v) !== null).length >= vals.length / 2;
      const read = most(money) ? money : WHEN.test(th.textContent.trim()) && most(date) ? date : null; if (!read) return;
      const b = document.createElement('button'); b.type = 'button'; b.className = 'th-sort'; b.append(...th.childNodes); b.insertAdjacentHTML('beforeend', '<i class="ph-bold ph-caret-up-down" aria-hidden="true"></i>');
      th.append(b); th.setAttribute('aria-sort', 'none'); th._read = read;
      b.addEventListener('click', () => { const was = kept.get(key), s = { i, read, dir: was && was.i === i ? -was.dir : 1 }; kept.set(key, s); run(t.tBodies[0], s); mark(t, s); });
    });
    if (!tb._so) { tb._so = 1; tb.addEventListener('st-order', e => { const s = kept.get(key); if (!s) return; if (e.detail) { kept.delete(key); mark(t, null); } else run(tb, s); }); }   // a filter keeps the order; the page's own sort list replaces it
    const s = kept.get(key); if (fresh && s && hr.cells[s.i] && hr.cells[s.i]._read) { run(tb, s); mark(t, s); }   // a redrawn list keeps the chosen order
  };
  const scan = () => document.querySelectorAll('table.tbl').forEach(look);
  let q = 0; new MutationObserver(() => { if (!q) q = requestAnimationFrame(() => { q = 0; scan(); }); }).observe(document.body, { childList: true, subtree: true });
  scan();
})();
/* Invoices, statements and payment lists download as real files (QA B-091). Everything is made in the browser from the page's own demo data.
   <button data-doc="inv:INV-004829"> · inv-all · view:INV-… · brand-statement · brand-csv · my-inv · my-inv-all:Nov 2026 · my-statement · my-summary · my-csv */
(() => {
  const INV = [['INV-004829', 'Discover Our New Menu', '4 Dec 2026', 150, 'Sarah M.', 1], ['INV-004821', 'Weekend Brunch Buzz', '3 Dec 2026', 180, 'James R.', 1], ['INV-004816', 'Weekend Brunch Buzz', '2 Dec 2026', 150, 'Amy L.', 1], ['INV-004803', 'Discover Our New Menu', '30 Nov 2026', 120, 'Aisha K.', 1], ['INV-004792', 'Weekend Brunch Buzz', '26 Nov 2026', 90, 'Matt T.', 0], ['INV-004755', 'Direct booking: coffee reel', '18 Nov 2026', 120, 'Chloe B.', 0], ['INV-004701', 'Direct booking: autumn bakes', '5 Nov 2026', 150, 'Amy R.', 0], ['INV-004688', 'Direct booking: Halloween menu', '30 Oct 2026', 180, 'James T.', 0], ['INV-004685', 'Christmas Gift Cards', '29 Oct 2026', 150, 'Priya N.', 1], ['INV-004682', 'Pumpkin Spice Return', '28 Oct 2026', 90, 'Ravi S.', 1], ['INV-004679', 'Sunday Roast Pop-up', '27 Oct 2026', 150, 'Matt T.', 1], ['INV-004418', 'Summer Tasting Series', '12 Jun 2026', 250, 'Chloe B.', 0], ['INV-004417', 'Summer Tasting Series', '12 Jun 2026', 150, 'Sarah M.', 0], ['INV-004416', 'Oat Milk Swap', '12 Jun 2026', 250, 'Tom H.', 0], ['INV-004415', 'New Year Detox Menu', '12 Jun 2026', 250, 'Daniel F.', 0], ['INV-004414', 'New Year Detox Menu', '12 Jun 2026', 90, 'Ben C.', 0], ['INV-004411', 'Summer Tasting Series', '11 Jun 2026', 120, 'James T.', 0], ['INV-004407', 'Summer Tasting Series', '10 Jun 2026', 120, 'Amy L.', 0], ['INV-004406', 'New Year Detox Menu', '10 Jun 2026', 180, 'Marcus D.', 0], ['INV-004402', 'Summer Tasting Series', '8 Jun 2026', 80, 'Matt T.', 0]]; // number, campaign, date, total with VAT, person, held at the start (the same list as on Payments)
  const GRIND = ['Grind & Co.', '14 Tib Street, Northern Quarter', 'Manchester M4 1SH', 'VAT number ' + ((() => { try { return (JSON.parse(localStorage.getItem('st-bill')) || {}).vat; } catch (e) { return ''; } })() || 'GB 123 4567 89')], SARAH = ['Sarah M.', 'Manchester', 'Not VAT registered'];
  const num = s => parseFloat(s.replace(/[^\d.]/g, '')) || 0, gbp = n => '£' + n.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const CODE = { '–': 150, '—': 151, '•': 149, '’': 146, '‘': 145, '“': 147, '”': 148, '−': 45, '€': 128 };
  const enc = s => [...s].map(c => { const n = CODE[c] || c.charCodeAt(0); return n > 255 ? '?' : (n === 40 || n === 41 || n === 92 ? '\\' : '') + String.fromCharCode(n); }).join('');
  const cx = document.createElement('canvas').getContext('2d'), wide = (s, z, b) => { cx.font = (b ? 'bold ' : '') + z + 'px Helvetica, Arial, sans-serif'; return cx.measureText(s).width; };
  const fit = (s, z, max, b) => { if (wide(s, z, b) <= max) return s; while (s && wide(s + '...', z, b) > max) s = s.slice(0, -1); return s + '...'; };
  const INK = '.07 .07 .08', GREY = '.42 .4 .44', PINK = '.9 .06 .47', LINE = '.9 .88 .9';
  // one page = a list of drawing commands; y counts down from the top of an A4 page (595 × 842)
  const page = () => { const o = []; const p = {
    t: (x, y, s, z = 10, b = 0, c = INK) => { o.push(`BT /F${b ? 2 : 1} ${z} Tf ${c} rg ${x.toFixed(1)} ${842 - y} Td (${enc(s)}) Tj ET`); return p; },
    r: (x, y, s, z = 10, b = 0, c = INK) => p.t(x - wide(s, z, b), y, s, z, b, c),
    box: (x, y, w, h, c) => { o.push(`${c} rg ${x} ${842 - y - h} ${w} ${h} re f`); return p; }, out: () => o.join('\n') }; return p; };
  const pdf = pages => {
    const ob = ['<< /Type /Catalog /Pages 2 0 R >>', `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_, i) => 5 + i * 2 + ' 0 R').join(' ')}] >>`, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'];
    pages.forEach((p, i) => { const s = p.out(); ob.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${6 + i * 2} 0 R >>`, `<< /Length ${s.length} >>\nstream\n${s}\nendstream`); });
    let f = '%PDF-1.4\n'; const at = ob.map((x, i) => { const n = f.length; f += `${i + 1} 0 obj\n${x}\nendobj\n`; return n; }), x = f.length;
    f += `xref\n0 ${ob.length + 1}\n0000000000 65535 f \n${at.map(n => String(n).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<< /Size ${ob.length + 1} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF`;
    return new Blob([Uint8Array.from(f, c => c.charCodeAt(0))], { type: 'application/pdf' });
  };
  const head = (title, right) => { const p = page().box(0, 0, 595, 8, PINK).t(48, 62, 'SOCIAL TAP', 20, 1).t(48, 78, 'socialtap.co.uk', 9, 0, GREY).r(547, 62, title, 20, 1, PINK); right.forEach((s, i) => p.r(547, 79 + i * 14, s, 9.5, 0, GREY)); return p; };
  const foot = p => p.box(48, 786, 499, .8, LINE).t(48, 802, 'Sample document from the Social Tap demo. It is not a real invoice or statement.', 8.5, 0, GREY);
  const party = (p, x, l, a) => { p.t(x, 142, l, 9, 1, GREY); a.forEach((s, i) => p.t(x, 160 + i * 15, s, i ? 10 : 11.5, i ? 0 : 1)); };
  const invoice = v => {   // { no, date, from, to, what, amt, note }
    let y = 0; const p = head(v.vat ? 'VAT INVOICE' : 'INVOICE', [v.no, v.date]); party(p, 48, 'FROM', v.from); party(p, 310, 'BILLED TO', v.to);
    p.box(48, 238, 499, 26, '.98 .95 .97').t(60, 255, 'Description', 9.5, 1).r(535, 255, 'Amount', 9.5, 1);
    p.t(60, 287, fit(v.what, 10.5, 360), 10.5).r(535, 287, v.net || v.amt, 10.5).box(48, 304, 499, .8, LINE);
    if (v.vat) { p.t(330, 326, 'Subtotal, before VAT', 10, 0, GREY).r(535, 326, v.net, 10).t(330, 344, 'VAT at 20%', 10, 0, GREY).r(535, 344, v.vat, 10); y = 40; }
    return foot(p.t(330, 332 + y, 'Total', 12, 1).r(535, 332 + y, v.amt, 14, 1).r(535, 350 + y, v.note, 9, 0, GREY).box(48, 322, v.held ? 88 : 52, 20, v.held ? '.99 .91 .95' : '.88 .97 .92').t(v.held ? 58 : 61, 336, v.held ? 'HELD SAFELY' : 'PAID', 10, 1, v.held ? PINK : '.04 .48 .29'));
  };
  const table = (title, sub, who, cols, rows, end) => {   // cols: [heading, x, width, right?]
    const out = []; let i = 0;
    do {
      const p = head(title, [sub, 'Page ' + (out.length + 1)]); p.t(48, 128, who, 11.5, 1).box(48, 144, 499, 24, '.98 .95 .97');
      cols.forEach(c => c[3] ? p.r(c[1], 160, c[0], 9, 1) : p.t(c[1], 160, c[0], 9, 1)); let y = 184;
      for (; i < rows.length && y < 720; i++, y += 24) { rows[i].forEach((s, k) => { const c = cols[k], v = fit(s, 9, c[2]); c[3] ? p.r(c[1], y, v, 9) : p.t(c[1], y, v, 9); }); p.box(48, y + 9, 499, .6, LINE); }
      if (i >= rows.length) end.forEach((e, k) => p.t(330, y + 14 + k * 18, e[0], 10.5, 1).r(535, y + 14 + k * 18, e[1], 11.5, 1));
      out.push(foot(p));
    } while (i < rows.length); return out;
  };
  const save = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); window.stToast(name + ' downloaded'); };
  const cell = (r, i, q) => { const c = r.cells[i], e = q ? c.querySelector(q) : c; return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; };
  const csv = (h, rows, name) => save(new Blob(['\ufeff' + [h, ...rows].map(r => r.map(v => '"' + (/^[=+@-]/.test(v) && !/^[+-]£/.test(v) ? "'" : '') + v.replace(/"/g, '""') + '"').join(',')).join('\r\n')], { type: 'text/csv' }), name);
  const shown = r => !r.hidden && r.style.display !== 'none' && !r.classList.contains('pg-nomatch') && !r.classList.contains('f-off');
  const SELF = ['Social Tap', '1 Sample Street', 'Manchester M1 1AA', 'VAT number GB 987 6543 21'];   // sample company details until the real ones are supplied (QA B-160)
  const held = v => { let a = []; try { a = JSON.parse(localStorage.getItem('st-approved')) || []; } catch (e) { /* private mode */ } return !!v[5] && !(a.includes(v[4]) && ['Sarah M.', 'James R.', 'Aisha K.'].includes(v[4])); };
  const brandInv = v => { const net = Math.round(v[3] / 1.2 * 100) / 100, h = held(v); return invoice({ no: v[0], date: v[2], from: SELF, to: GRIND, what: v[1] + ' · ' + v[4], amt: gbp(v[3]), net: gbp(net), vat: gbp(v[3] - net), held: h, note: h ? 'Released when you approve the content' : 'Released to ' + v[4] }); };
  const TX = () => [...document.querySelectorAll('.pay-tx tbody tr')], ER = () => [...document.querySelectorAll('.er-rows > tr')];
  const tx = r => [cell(r, 2), cell(r, 0, 'b'), cell(r, 0, 'small'), cell(r, 1), cell(r, 3), cell(r, 4)], er = r => [cell(r, 4), cell(r, 0, 'b'), cell(r, 1), cell(r, 2), cell(r, 3)];
  const myInv = r => { const d = er(r), t = new Date(d[0]); return { no: 'SM-' + t.getFullYear() + String(t.getMonth() + 1).padStart(2, '0') + String(t.getDate()).padStart(2, '0'), date: d[0], from: SARAH, to: [d[1], 'Paid through Social Tap'], what: d[2], amt: d[3], note: 'No VAT charged' }; };
  const paid = () => ER().filter(r => r.dataset.cat === 'paid'), ECOL = [['Date', 60, 95], ['Brand', 158, 92], ['Collaboration', 253, 147], ['Status', 405, 82], ['Amount', 535, 46, 1]], eRow = r => { const d = er(r); return [d[0], d[1], d[2], d[4], d[3]]; };
  const sum = rows => gbp(rows.reduce((n, r) => n + num(cell(r, 2)), 0));
  // every other Download button gives a real file too (QA S-045): the picture you see, or a sample document
  const FILES = '../../../files/', SAMPLE = [[/backup codes/i, 'codes'], [/agreement/i, 'page', 'Agreement'], [/^report/i, 'page', 'Campaign report'], [/assets/i, 'brand-assets.zip'], [/script/i, 'campaign-script.docx'], [/caption/i, 'social-captions.txt'], [/voiceover.*menu/i, 'voiceover-menu.mp3'], [/voiceover/i, 'voiceover-gym.mp3'], [/brunch (photo set|collection)/i, 'brunch-photos.zip'], [/brief/i, 'campaign-brief.pdf'], [/\.mp4/i, 'sample-reel.mp4']];
  const wrap = (s, z, max, b) => { const out = []; let l = ''; s.split(' ').forEach(w => { if (l && wide(l + ' ' + w, z, b) > max) { out.push(l); l = w; } else l = l ? l + ' ' + w : w; }); return l ? out.concat(l) : out; };
  // the words in a card or pop-up, as a clean A4 document
  const pagePdf = (box, title) => {
    const pages = [], start = () => { const p = head(title.toUpperCase(), ['Page ' + (pages.length + 1)]); pages.push(p); y = 124; return p; }; let y, p = start();
    box.querySelectorAll('h2, h3, p, li, .lbl, .co-sign > div, .cn-kv').forEach(e => {
      if (e.closest('button, .modal-x') || e.querySelector('button') || (e.parentElement.closest('p, li, .co-sign > div, .cn-kv') && box.contains(e.parentElement.closest('p, li, .co-sign > div, .cn-kv')))) return;
      const h = /^H[23]$/.test(e.tagName) || e.classList.contains('lbl'), z = e.tagName === 'H2' ? 15 : h ? 11.5 : 10.5, txt = (e.tagName === 'LI' ? '•  ' : '') + (e.matches('.cn-kv, .co-sign > div') ? [...e.children].map(x => x.textContent.trim()).join(e.matches('.cn-kv') ? ': ' : ' · ') : e.innerText).replace(/\s+/g, ' ').trim(); if (!txt) return;
      if (h) y += 10; wrap(txt, z, 499, h).forEach(l => { if (y > 765) { foot(p); p = start(); } p.t(48, y, l, z, h ? 1 : 0); y += z * 1.5; }); y += 3;
    });
    foot(p); return pdf(pages);
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-toast]'), msg = b && b.dataset.toast; if (!b || b.classList.contains('is-soon') || !/downloaded|^Downloading |^Download started/i.test(msg)) return;
    b.dataset.dl = msg; b.removeAttribute('data-toast');
  }, true);
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-dl]'); if (!b || b.disabled) return;
    const box = b.closest('.lb-card, .cd-sub, .modal-box, .card, .ms-file, .mg-file') || document.body, pv = b.closest('#m-prev');
    const name = (pv ? pv.querySelector('h2').textContent : b.dataset.dl.replace(/^Downloading /, '').replace(/ downloaded.*$/i, '').replace(/ \([\d.]+ ?[KMG]B\)$/, '')).trim(), hit = SAMPLE.find(x => x[0].test(name)), img = box.querySelector('.thumb img'), nice = n => n.replace(/[^\w.]+/g, '-').replace(/^-|-$/g, '');
    if (hit && hit[1] === 'codes') return save(new Blob(['Social Tap backup codes (sample)\r\nEach code works once. Keep them somewhere safe.\r\n\r\n' + Array.from({ length: 10 }, () => { const n = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1e8).padStart(8, '0'); return n.slice(0, 4) + ' ' + n.slice(4); }).join('\r\n') + '\r\n'], { type: 'text/plain' }), 'Social-Tap-backup-codes.txt');
    if (hit && hit[1] === 'page') return save(pagePdf(document.querySelector(hit[2] === 'Agreement' ? '.co-doc, .card:has(> .cd-terms)' : '#ci-report'), hit[2]), hit[2].replace(' ', '-') + '.pdf');
    if (/brief/i.test(name) && /\/collaboration\//.test(location.pathname)) return save(pagePdf(box, 'Campaign brief'), 'Campaign-brief.pdf');
    const video = !hit && box.querySelector('.play'), src = hit ? FILES + hit[1] : video ? FILES + 'sample-reel.mp4' : img ? img.src : '';
    if (!src) return window.stToast('This file can\'t be downloaded yet', 'warn');
    try { const r = await fetch(src); if (!r.ok) throw 0; save(await r.blob(), nice(name.replace(/\.\w{3,4}$/, '')) + src.match(/\.\w+(?=$|\?)/)[0]); }
    catch (x) { window.stToast('That file didn\'t download. Please try again', 'warn'); }
  });
  const DO = {
    inv: (b, id) => save(pdf([brandInv(INV.find(v => v[0] === id))]), id + '.pdf'),
    view: (b, id) => { const u = URL.createObjectURL(pdf([brandInv(INV.find(v => v[0] === id))])), w = window.open(u, '_blank'); if (!w) DO.inv(b, id); setTimeout(() => URL.revokeObjectURL(u), 60000); },
    'inv-all': () => save(pdf(INV.map(brandInv)), 'Social-Tap-invoices-2026.pdf'),
    'brand-statement': () => { const rows = TX().map(tx).filter(r => /Dec 2026/.test(r[0])); save(pdf(table('STATEMENT', 'December 2026', 'Grind & Co.', [['Date', 60, 70], ['Name', 135, 90], ['Details', 230, 160], ['Status', 395, 75], ['Amount', 535, 62, 1]], rows.map(r => [r[0], r[1], r[2], r[5], r[4]]), [['Added', gbp(rows.filter(r => /^\+/.test(r[4])).reduce((n, r) => n + num(r[4]), 0))], ['Payments', gbp(rows.filter(r => !/^\+/.test(r[4])).reduce((n, r) => n + num(r[4]), 0))]])), 'Social-Tap-statement-Dec-2026.pdf'); },
    'brand-csv': () => csv(['Date', 'Name', 'Details', 'Type', 'Amount', 'Status'], TX().filter(shown).map(tx), 'Social-Tap-transactions.csv'),
    'my-inv': b => { const v = myInv(b.closest('tr')); save(pdf([invoice(v)]), 'Invoice-' + v.no + '.pdf'); },
    'my-inv-all': (b, m) => save(pdf(paid().filter(r => cell(r, 4).endsWith(m)).map(r => invoice(myInv(r)))), 'Invoices-' + m.replace(' ', '-') + '.pdf'),
    'my-statement': () => { const rows = ER().filter(r => /Dec 2026/.test(cell(r, 4))); save(pdf(table('STATEMENT', 'December 2026', 'Sarah M.', ECOL, rows.map(eRow), [['Paid', sum(rows.filter(r => r.dataset.cat === 'paid'))], ['On its way', sum(rows.filter(r => r.dataset.cat !== 'paid'))]])), 'Statement-Dec-2026.pdf'); },
    'my-summary': () => save(pdf(table('EARNINGS SUMMARY', 'Tax year 2026/27', 'Sarah M.', ECOL, paid().map(eRow), [['Total paid', sum(paid())]])), 'Earnings-summary-2026-27.pdf'),
    'my-csv': () => csv(['Date', 'Brand', 'Collaboration', 'Amount', 'Status'], ER().filter(shown).map(er), 'Payments.csv'),
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-doc]'); if (!b) return; e.preventDefault(); const [k, ...a] = b.dataset.doc.split(':'); DO[k](b, a.join(':')); });
})();
// the brand's own logo, once changed in Brand profile or Settings, replaces the demo one on every page (QA B-302)
(() => {
  const src = () => { try { return (JSON.parse(localStorage.getItem('st-br-look')) || {}).logo; } catch (e) { return null; } };
  const isG = el => el.textContent.replace(/\s+/g, '').toUpperCase() === 'GRIND&CO.'; let mo, t = 0;
  const paint = () => {
    const u = src();
    document.querySelectorAll('.logo-mark').forEach(el => {
      const im = el.querySelector('img[data-own-logo]');
      if (!im) { if (!u || !isG(el)) return; el.dataset.own = el.innerHTML; el.innerHTML = '<img data-own-logo alt="Grind &amp; Co.">'; el.firstChild.src = u; }
      else if (!u) el.innerHTML = el.dataset.own; else if (im.src !== u) im.src = u;
    });
    if (u && !mo) { mo = new MutationObserver(() => { if (!t) t = requestAnimationFrame(() => { t = 0; paint(); }); }); mo.observe(document.body, { childList: true, subtree: true }); }
  };
  window.stBrandLogo = paint; paint();
})();
