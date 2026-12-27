/* Hobby Index prototype: shared behaviour (pop-ups, inner screens, pagination, carousel, chart, chat, menus). */
(function (CV) {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var gbp = function (n) { return '£' + Number(n).toLocaleString('en-GB'); };
  var ic = CV.icon;
  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])';

  /* ---------- toast ---------- */
  var toastT;
  function toast(msg) {
    var t = $('#cv-toast');
    if (!t) { t = document.createElement('div'); t.id = 'cv-toast'; t.className = 'cv-toast'; t.setAttribute('role', 'status'); t.setAttribute('aria-live', 'polite'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('on'); clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove('on'); }, 3200);
  }
  CV.toast = toast;

  /* ---------- auth state ---------- */
  function user() { return store.get('cv_user'); }
  function paintAuth() {
    var u = user();
    document.body.classList.toggle('cv-in', !!u);
    $$('[data-user-initial]').forEach(function (e) { e.textContent = u ? (u.name || u.email || 'U').charAt(0).toUpperCase() : ''; });
    $$('[data-user-name]').forEach(function (e) { e.textContent = u ? u.name : ''; });
  }
  function signIn(name, email) {
    var nm = name || (email ? email.split('@')[0].replace(/[._\d]+/g, ' ').trim() : 'Collector');
    nm = nm.charAt(0).toUpperCase() + nm.slice(1);
    store.set('cv_user', { name: nm, email: email || '' }); paintAuth();
  }
  function signOut() { try { localStorage.removeItem('cv_user'); } catch (e) {} paintAuth(); toast('You have signed out (demo).'); }

  /* ---------- overlay manager ---------- */
  var stack = [], lastFocus = [];
  function lockScroll() { document.body.classList.toggle('cv-ov', stack.length > 0 || document.body.classList.contains('menu-open')); }
  function mountOverlay(el, opener) {
    lastFocus.push(opener || document.activeElement);
    el.style.zIndex = 1000 + stack.length * 10;
    document.body.appendChild(el); stack.push(el); lockScroll();
    requestAnimationFrame(function () { el.classList.add('on'); var f = $('[data-autofocus]', el) || $(FOCUSABLE, el); if (f) f.focus(); });
  }
  function closeTop() {
    var el = stack.pop(); if (!el) return false;
    el.classList.remove('on'); var f = lastFocus.pop();
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 160);
    lockScroll(); if (f && f.focus && document.contains(f)) f.focus();
    if (el.classList.contains('cv-screen') && /^#\//.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
    return true;
  }
  function closeAll() { while (stack.length) closeTop(); }
  CV.closeAll = closeAll;

  function modal(html, cls, opener) {
    var w = document.createElement('div'); w.className = 'cv-modal ' + (cls || '');
    w.innerHTML = '<div class="cv-dialog" role="dialog" aria-modal="true" tabindex="-1">' + html + '</div>';
    var d = $('.cv-dialog', w); var lab = $('h2', w); if (lab) { lab.id = 'cvh' + Math.random().toString(36).slice(2, 7); d.setAttribute('aria-labelledby', lab.id); }
    w.addEventListener('mousedown', function (e) { if (e.target === w) closeTop(); });
    mountOverlay(w, opener); return w;
  }
  var X = '<button class="cv-x" data-close aria-label="Close">' + ic('x') + '</button>';

  /* ---------- pagination ---------- */
  function pager(total, page, per) {
    var pages = Math.max(1, Math.ceil(total / per)); page = Math.min(page, pages);
    var a = total ? (page - 1) * per + 1 : 0, b = Math.min(total, page * per);
    var nums = [], i;
    for (i = 1; i <= pages; i++) if (i === 1 || i === pages || Math.abs(i - page) <= 1) nums.push(i); else if (nums[nums.length - 1] !== '…') nums.push('…');
    var h = '<div class="cv-pager"><p class="cv-count">Showing ' + a + '–' + b + ' of ' + total + '</p><nav aria-label="Pagination"><button class="pg" data-page="' + (page - 1) + '"' + (page <= 1 ? ' disabled' : '') + ' aria-label="Previous page">' + ic('left') + '<span>Prev</span></button>';
    nums.forEach(function (n) { h += n === '…' ? '<span class="pg gap">…</span>' : '<button class="pg' + (n === page ? ' cur' : '') + '" data-page="' + n + '"' + (n === page ? ' aria-current="page"' : '') + ' aria-label="Page ' + n + '">' + n + '</button>'; });
    h += '<button class="pg" data-page="' + (page + 1) + '"' + (page >= pages ? ' disabled' : '') + ' aria-label="Next page"><span>Next</span>' + ic('right') + '</button></nav></div>';
    return h;
  }
  CV.pager = pager;

  /* ---------- cards ---------- */
  var ITEMS = {};
  function reg(list) { list.forEach(function (x) { ITEMS[x.id] = x; }); }
  CV.auctions = CV.listings.filter(function (x, i) { return i % 2 === 0; }).map(function (x, i) { return Object.assign({}, x, { id: 'A' + i, type: 'auction', ends: ['2h 14m', '5h 40m', '1d 3h', '38m', '2d 6h', '9h 05m'][i % 6], bids: 3 + (i * 4) % 17 }); });
  [CV.listings, CV.auctions, CV.ripships, CV.breaks, CV.competitions, CV.comps].forEach(reg);
  var TYPE = { fixed: 'Buy now', auction: 'Auction', offers: 'Open to offers' };

  function card(x, kind) {
    var im = x.img ? '<img src="' + CV.img(x.img[0], x.img[1], 480) + '" alt="' + esc(CV.alt(x.img[0], x.img[1])) + '" loading="lazy" width="480" height="360">' : '';
    var badge = '', meta = '', price = '';
    if (kind === 'listing') { badge = x.type === 'auction' ? ic('clock') + ' ' + x.ends : TYPE[x.type]; meta = esc(x.grade) + ' · ' + esc(x.seller); price = gbp(x.price) + (x.type === 'auction' ? '<small>' + x.bids + ' bids</small>' : ''); }
    if (kind === 'rip') { badge = x.window; meta = 'Host: ' + esc(x.host) + ' · ' + x.spots + ' packs left'; price = gbp(x.price) + '<small>per pack</small>'; }
    if (kind === 'break') { badge = esc(x.format); meta = 'Host: ' + esc(x.host) + ' · ' + (x.left ? x.left + ' of ' + x.spots + ' spots left' : 'Full'); price = gbp(x.price) + '<small>per spot</small>'; }
    if (kind === 'comp') { badge = esc(x.kind); meta = 'Closes in ' + x.closes + ' · ' + x.entries + ' entries'; price = 'Free entry route<small>available</small>'; }
    if (kind === 'comps') { badge = esc(x.grade); meta = x.sales + ' sales in 30 days'; price = gbp(x.last) + '<small class="' + (x.change >= 0 ? 'up' : 'dn') + '">' + (x.change >= 0 ? '▲ +' : '▼ ') + x.change + '%</small>'; }
    return '<button type="button" class="cv-card" data-open="item:' + x.id + '"><span class="cv-card-img">' + im + '<span class="cv-badge">' + badge + '</span></span><span class="cv-card-b"><strong>' + esc(x.title) + '</strong><span class="cv-meta">' + meta + '</span><span class="cv-price">' + price + '</span></span></button>';
  }
  function showCard(s) {
    return '<button type="button" class="cv-card cv-show" data-open="watch:' + s.id + '"><span class="cv-card-img"><img src="' + CV.img(s.img[0], s.img[1], 480) + '" alt="' + esc(CV.alt(s.img[0], s.img[1])) + '" loading="lazy" width="480" height="360">' +
      (s.live ? '<span class="cv-live">LIVE</span><span class="cv-view">' + ic('eye') + ' ' + s.viewers + '</span>' : '<span class="cv-soon">' + esc(s.when) + '</span>') + '</span><span class="cv-card-b"><strong>' + esc(s.title) + '</strong><span class="cv-meta">' + esc(s.kind) + ' · ' + esc(s.host) + '</span><span class="cv-price cv-join">' + (s.live ? 'Join Live' : 'Set reminder') + '</span></span></button>';
  }
  CV.showCard = showCard;

  /* ---------- inner screens ---------- */
  var SCREENS = {
    marketplace: { m: 'marketplace', list: function () { return CV.listings; }, kind: 'listing', per: 6, filters: [['all', 'All'], ['fixed', 'Buy now'], ['auction', 'Auctions'], ['offers', 'Open to offers']], fkey: 'type', search: true },
    auctions: { m: 'auctions', list: function () { return CV.auctions; }, kind: 'listing', per: 6, filters: [['all', 'All'], ['PSA 10', 'PSA 10'], ['PSA 9', 'PSA 9'], ['BGS 9.5', 'BGS 9.5']], fkey: 'grade', search: true },
    'live-shows': { m: 'live-shows', list: function () { return CV.shows; }, kind: 'show', per: 6, filters: [['all', 'All'], ['live', 'Live now'], ['soon', 'Upcoming'], ['Rip & Ship', 'Rip & Ship'], ['Break', 'Breaks'], ['Auction', 'Auctions']], search: true },
    'rip-and-ship': { m: 'rip-and-ship', list: function () { return CV.ripships; }, kind: 'rip', per: 6, search: true },
    breaks: { m: 'breaks', list: function () { return CV.breaks; }, kind: 'break', per: 6, filters: [['all', 'All'], ['Pick your team', 'Pick your team'], ['Random team', 'Random team'], ['Random spot', 'Random spot'], ['Hit draft', 'Hit draft']], fkey: 'format', search: true },
    competitions: { m: 'competitions', list: function () { return CV.competitions; }, kind: 'comp', per: 6, filters: [['all', 'All'], ['Free prize draw', 'Free prize draws'], ['Prize competition', 'Skill competitions']], fkey: 'kind', search: true,
      note: '<strong>Free entry route available on every competition.</strong> Entrants must be 18+. Competitions are free prize draws or skill competitions only, with the rules shown before you enter.' },
    comps: { m: 'comps', list: function () { return CV.comps; }, kind: 'comps', per: 8, filters: [['all', 'All'], ['PSA 10', 'PSA 10'], ['PSA 9', 'PSA 9'], ['BGS 9.5', 'BGS 9.5'], ['CGC 9', 'CGC 9']], fkey: 'grade', search: true, extra: 'history' },
    community: { m: 'community', title: 'Community', sub: 'Talk cards with collectors', icon: 'users', list: function () { return CV.topics; }, kind: 'topic', per: 6, search: true,
      intro: 'Share pulls, ask questions and meet other collectors. Be kind; posts can be reported.', steps: ['Follow collectors and topics you like', 'Post, reply and share your pulls', 'Report anything that breaks the rules'] },
    notifications: { m: null, title: 'Notifications', sub: 'Everything in one place', icon: 'bell', list: function () { return CV.notifications.concat(CV.notifications.map(function (n) { return [n[0].replace('just went', 'went'), 'Last week', n[2]]; })); }, kind: 'note', per: 6, intro: 'Alerts, offers, bids and live shows.', steps: [] },
    account: { m: null, title: 'Your account', sub: 'Profile, orders and settings', icon: 'user', intro: 'Your profile, orders, offers, alerts and settings will live here.', steps: ['Orders and tracking', 'Offers, bids and alerts', 'Selling, payouts and settings'], none: true },
    'shared-ownership': { m: 'shared-ownership', none: true, note: '<strong>Please read:</strong> Shared Ownership is not an investment. We do not promise or suggest any return, and the value of a card can go down as well as up. This is a concept preview only, subject to UK regulatory checks before anything is offered.' },
    'super-offers': { m: 'super-offers', none: true }
  };
  CV.go = function (id) { if (SCREENS[id]) location.hash = '#/' + id; };

  var S = null; // current screen state
  function modOf(id) { var c = SCREENS[id]; var m = c.m ? CV.modules.filter(function (x) { return x.id === c.m; })[0] : null; return Object.assign({ title: c.title, sub: c.sub, icon: c.icon, intro: c.intro, steps: c.steps || [], c1: '#7155e3', c2: '#c2379f' }, m || {}); }
  function filtered(c) {
    var l = c.list ? c.list() : [], q = (S.q || '').toLowerCase();
    if (S.f && S.f !== 'all') l = l.filter(function (x) {
      if (S.f === 'live') return x.live; if (S.f === 'soon') return !x.live;
      if (c.fkey) return x[c.fkey] === S.f; return x.kind === S.f;
    });
    if (q) l = l.filter(function (x) { return (Array.isArray(x) ? x.join(' ') : [x.title, x.seller, x.host, x.grade, x.kind, x.format].join(' ')).toLowerCase().indexOf(q) > -1; });
    return l;
  }
  function renderList(root) {
    var c = SCREENS[S.id], l = filtered(c), per = c.per, pages = Math.max(1, Math.ceil(l.length / per)); S.page = Math.min(S.page, pages);
    var part = l.slice((S.page - 1) * per, S.page * per), html = '';
    if (!l.length) html = '<div class="cv-empty">' + ic('search') + '<p><strong>No matches found.</strong></p><p>Try a different word or clear the filters.</p><button class="cv-btn ghost" data-reset>Clear search and filters</button></div>';
    else if (c.kind === 'topic') html = '<ul class="cv-rows">' + part.map(function (t) { return '<li><button type="button" class="cv-row" data-toast="Thread pages are coming next (demo)."><span class="cv-row-i">' + ic('chat') + '</span><span><strong>' + esc(t[0]) + '</strong><small>by ' + esc(t[1]) + ' · ' + t[2] + ' replies</small></span><span class="cv-tag">' + esc(t[3]) + '</span></button></li>'; }).join('') + '</ul>';
    else if (c.kind === 'note') html = '<ul class="cv-rows">' + part.map(function (t) { return '<li><button type="button" class="cv-row" data-toast="Opens the related page in the full build (demo)."><span class="cv-row-i">' + ic('bell') + '</span><span><strong>' + esc(t[0]) + '</strong><small>' + esc(t[1]) + '</small></span></button></li>'; }).join('') + '</ul>';
    else html = '<div class="cv-grid">' + part.map(function (x) { return c.kind === 'show' ? showCard(x) : card(x, c.kind); }).join('') + '</div>';
    $('[data-list]', root).innerHTML = html;
    $('[data-pager]', root).innerHTML = l.length ? pager(l.length, S.page, per) : '';
    $$('[data-f]', root).forEach(function (b) { var on = b.getAttribute('data-f') === (S.f || 'all'); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  }
  function openScreen(id) {
    var c = SCREENS[id]; if (!c) return;
    if (S && S.root && S.root.parentNode) { var old = S.root; stack.splice(stack.indexOf(old), 1); lastFocus.pop(); old.parentNode.removeChild(old); }
    var m = modOf(id); S = { id: id, q: '', f: 'all', page: 1 };
    var root = document.createElement('div'); root.className = 'cv-screen'; S.root = root;
    var h = '<div class="cv-scr-top"><button class="cv-back" data-close>' + ic('left') + '<span>Back to home</span></button><span class="cv-pill">Prototype preview: this screen is coming next</span></div>' +
      '<div class="cv-dialog cv-scr" role="dialog" aria-modal="true" aria-labelledby="scr-h" tabindex="-1">' +
      '<header class="cv-scr-h" style="--c1:' + m.c1 + ';--c2:' + m.c2 + '"><span class="cv-scr-ic">' + ic(m.icon) + '</span><div><h2 id="scr-h">' + esc(m.title) + '</h2><p>' + esc(m.intro) + '</p></div></header>';
    if (c.note) h += '<p class="cv-note">' + c.note + '</p>';
    if (m.steps && m.steps.length) h += '<ol class="cv-steps">' + m.steps.map(function (s, i) { return '<li><b>' + (i + 1) + '</b><span>' + esc(s) + '</span></li>'; }).join('') + '</ol>';
    if (!c.none) {
      h += '<div class="cv-tools">' + (c.search ? '<label class="cv-sr"><span class="cv-sr-l">Search this list</span><span class="cv-sr-w">' + ic('search') + '<input type="search" data-q placeholder="Search…" autocomplete="off"></span></label>' : '');
      if (c.filters) h += '<div class="cv-chips" role="group" aria-label="Filters">' + c.filters.map(function (f) { return '<button type="button" class="cv-chip" data-f="' + esc(f[0]) + '" aria-pressed="false">' + esc(f[1]) + '</button>'; }).join('') + '</div>';
      h += '</div><div data-list></div><div data-pager></div>';
    }
    if (id === 'comps') h += '<section class="cv-hist"><h3>Price history: Example Card, PSA 10</h3><div data-hist></div><div data-hist-pager></div></section>';
    if (id === 'shared-ownership') h += '<div class="cv-box"><h3>What a shared card could look like</h3><p>Example only: a card is held safely, and the co-owners decide together when to display, trade or sell it. There is no promise of any gain. If this goes ahead, it will have clear rules, a plain-English risk summary and a UK regulatory review first.</p><div class="cv-cta-row"><button class="cv-btn" data-chat>Ask us about it</button><button class="cv-btn ghost" data-open="signup">Create a free account</button></div></div>';
    if (id === 'super-offers') h += '<div class="cv-box"><h3>Example Super Offer</h3><div class="cv-so"><div><b>3 collectors</b><span>combine 14 cards</span></div><div><b>1 listing</b><span>one price, one payment</span></div><div><b>Held safely</b><span>until every card arrives</span></div></div><div class="cv-cta-row"><button class="cv-btn" data-open="signup">Start a Super Offer</button><button class="cv-btn ghost" data-chat>Ask us how it works</button></div></div>';
    if (id === 'account') h += '<div class="cv-box"><div class="cv-cta-row"><button class="cv-btn ghost" data-signout>Sign out</button></div></div>';
    h += '<p class="cv-foot">Sample data only. Names, prices and users are examples for this prototype.</p></div>';
    root.innerHTML = h; mountOverlay(root);
    if (!c.none) renderList(root); if (id === 'comps') renderHist(root, 1);
    root.addEventListener('input', function (e) { if (e.target.matches('[data-q]')) { S.q = e.target.value; S.page = 1; renderList(root); } });
  }
  function renderHist(root, p) {
    var per = 6, part = CV.history.slice((p - 1) * per, p * per);
    $('[data-hist]', root).innerHTML = '<table class="cv-tbl"><thead><tr><th>Date</th><th>Sale type</th><th>Price</th></tr></thead><tbody>' + part.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + gbp(r[2]) + '</td></tr>'; }).join('') + '</tbody></table>';
    $('[data-hist-pager]', root).innerHTML = pager(CV.history.length, p, per).replace(/data-page=/g, 'data-hpage=');
  }

  /* ---------- modals ---------- */
  function need(msg, after) { var m = login(msg); m._after = after; return m; }
  function signup(msg, opener) {
    var w = modal(X + '<h2>Join Hobby Index free</h2><p class="cv-sub">' + (msg || 'Buy, sell, rip, trade, watch live and track real market prices. It takes about a minute.') + '</p>' +
      '<div class="cv-social"><button type="button" class="cv-btn ghost" data-social="Google">Continue with Google</button><button type="button" class="cv-btn ghost" data-social="Apple">Continue with Apple</button><button type="button" class="cv-btn ghost" data-social="Facebook">Continue with Facebook</button></div><p class="cv-or"><span>or use your email</span></p>' +
      '<form class="cv-form" novalidate data-form="signup"><label>Email<input type="email" name="email" autocomplete="email" required data-autofocus></label><p class="cv-err" data-e="email" role="alert"></p>' +
      '<label>Password<span class="cv-pw"><input type="password" name="pw" autocomplete="new-password" minlength="8" required><button type="button" class="cv-eye" data-eye aria-label="Show password">' + ic('eye') + '</button></span></label><p class="cv-err" data-e="pw" role="alert"></p>' +
      '<label class="cv-ck"><input type="checkbox" name="age" required><span>I am 18 or over and agree to the <button type="button" class="cv-lnk" data-open="legal:Terms of use">Terms</button> and <button type="button" class="cv-lnk" data-open="legal:Privacy notice">Privacy notice</button>.</span></label><p class="cv-err" data-e="age" role="alert"></p>' +
      '<button class="cv-btn lg" type="submit">Create free account</button></form><p class="cv-demo">Demo: any email and an 8+ character password will work.</p><p class="cv-alt">Already a member? <button type="button" class="cv-lnk" data-open="login">Log in</button></p>', 'cv-auth', opener);
    return w;
  }
  function login(msg, opener) {
    return modal(X + '<h2>Welcome back</h2><p class="cv-sub">' + (msg || 'Log in to bid, buy, chat and set alerts.') + '</p>' +
      '<form class="cv-form" novalidate data-form="login"><label>Email<input type="email" name="email" autocomplete="email" required data-autofocus></label><p class="cv-err" data-e="email" role="alert"></p>' +
      '<label>Password<span class="cv-pw"><input type="password" name="pw" autocomplete="current-password" required><button type="button" class="cv-eye" data-eye aria-label="Show password">' + ic('eye') + '</button></span></label><p class="cv-err" data-e="pw" role="alert"></p>' +
      '<button class="cv-btn lg" type="submit">Log in</button></form><p class="cv-demo">Demo: any email and password will work.</p>' +
      '<p class="cv-alt"><button type="button" class="cv-lnk" data-toast="Password reset is coming next (demo).">Forgotten your password?</button></p><p class="cv-alt">New here? <button type="button" class="cv-lnk" data-open="signup">Join free</button></p>', 'cv-auth', opener);
  }
  /* six numbers sent by email: the last check before an account is made */
  CV.otp = function (box, to, done, back) {
    box.innerHTML = '<form class="cv-form cv-otp" novalidate><h2>Enter your code</h2><p class="cv-sub">We sent 6 numbers to <b>' + esc(to) + '</b>.</p><label>Your code<input name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000" aria-describedby="otp-e"></label><p class="cv-err" id="otp-e" role="alert"></p><button class="cv-btn lg" type="submit">Confirm</button><p class="cv-alt"><button type="button" class="cv-lnk" data-again>Send a new code</button><button type="button" class="cv-lnk" data-other>Change my email</button></p><p class="cv-demo">Demo: any 6 numbers work. No email is sent.</p></form>';
    var f = $('form', box), i = f.elements.code, er = $('.cv-err', f), ag = $('[data-again]', f), t;
    i.addEventListener('input', function () { i.value = i.value.replace(/\D/g, ''); er.textContent = ''; });
    f.addEventListener('submit', function (e) { e.preventDefault(); e.stopPropagation(); if (i.value.length < 6) { er.textContent = i.value ? 'The code has 6 numbers. Please check it.' : 'Please enter the code we sent you.'; i.focus(); return; } clearInterval(t); done(); });
    ag.addEventListener('click', function () { var n = 30; toast('New code sent (demo).'); ag.disabled = true; ag.textContent = 'Send again in 30s'; t = setInterval(function () { n--; ag.textContent = n ? 'Send again in ' + n + 's' : 'Send a new code'; if (!n) { clearInterval(t); ag.disabled = false; } }, 1000); i.focus(); });
    $('[data-other]', f).addEventListener('click', function () { clearInterval(t); back(); }); i.focus();
  };
  function codeStep(dlg, em) {
    var d = $('.cv-dialog', dlg); d.innerHTML = X + '<div></div>';
    CV.otp(d.lastChild, em, function () { signIn(/@/.test(em) ? null : 'Collector', em); $('.cv-dialog', dlg).innerHTML = X + '<h2>You\'re in, ' + esc(user().name) + '!</h2><p class="cv-sub">Welcome to Hobby Index. Here\'s what to try first:</p><ol class="cv-steps"><li><b>1</b><span>Join a live show</span></li><li><b>2</b><span>Make an offer in the Marketplace</span></li><li><b>3</b><span>Set a price alert in Comps</span></li></ol><div class="cv-cta-row"><button class="cv-btn" data-go="live-shows">Explore live shows</button><button class="cv-btn ghost" data-close>Close</button></div>'; var b = $('button', dlg); if (b) b.focus(); }, function () { closeTop(); signup(); });
  }
  function simple(title, body, extra, cls, opener) { return modal(X + '<h2>' + title + '</h2>' + body + (extra || ''), cls, opener); }
  var LEGAL = { 'Terms of use': 'The full terms of use will be added here before launch. This is a prototype.', 'Privacy notice': 'The full privacy notice will be added here before launch. This prototype stores only a demo sign-in and chat history in your own browser.', 'Cookie settings': 'This prototype does not use tracking cookies. Cookie choices will be added here before launch.', 'Accessibility': 'We aim to make Hobby Index usable with a keyboard and screen reader, with readable contrast. A full accessibility statement will be added before launch.', 'Fees': 'Joining is free. Selling fees will be shown clearly before you list anything. The fee levels have not been set yet.', 'About Hobby Index': 'Hobby Index is a UK collector hub for buying, selling, ripping, trading, watching live and tracking real market prices, all in one place. This prototype shows the homepage and the services coming next.' };

  function openModal(spec, opener) {
    var p = spec.split(':'), n = p[0], arg = p.slice(1).join(':');
    if (n === 'signup') return signup(null, opener);
    if (n === 'login') return login(null, opener);
    if (n === 'how') return simple('How Hobby Index works', '<div class="cv-poster"><img src="' + CV.img('live', 1, 900) + '" alt="' + esc(CV.alt('live', 1)) + '"><button type="button" class="cv-playbig" data-toast="The demo video is coming next." aria-label="Play demo video">' + ic('play') + '</button></div><ol class="cv-steps">' +
      ['<b>1</b><span>Join free in about a minute.</span>', '<b>2</b><span>Find cards, join live shows, enter competitions, or sell your own.</span>', '<b>3</b><span>Pay safely. Your payment is held until your cards arrive.</span>'].map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>', '<div class="cv-cta-row"><button class="cv-btn" data-open="signup">Get Started Free</button></div>', 'cv-wide', opener);
    if (n === 'raffle') return simple('Create a Raffle', '<p class="cv-sub">Run your own prize draw in compliant formats. <strong>Free entry route available</strong> on every one.</p><ul class="cv-opts"><li><b>Free prize draw</b><span>Everyone enters free. Winner drawn on a recorded, verified draw.</span></li><li><b>Prize competition</b><span>Entrants answer a skill question. A free entry route is always available.</span></li></ul><p class="cv-note">Entrants must be 18+. Paid-ticket raffles are not offered.</p>', '<div class="cv-cta-row"><button class="cv-btn" data-open="signup">Start a free draw</button><button class="cv-btn ghost" data-go="competitions">See live competitions</button></div>', '', opener);
    if (n === 'shared') return simple('Sell a % of Your Card', '<p class="cv-sub">Share ownership, trade your % or buy from other holders.</p><p class="cv-note"><strong>Not an investment.</strong> We do not promise or suggest any return. The value of a card can go down as well as up. This is a concept preview, subject to UK regulatory checks.</p>', '<div class="cv-cta-row"><button class="cv-btn" data-go="shared-ownership">Learn more</button><button class="cv-btn ghost" data-chat>Ask us about it</button></div>', '', opener);
    if (n === 'super') return simple('Build a Super Offer', '<p class="cv-sub">Combine your cards with others for a bigger, better listing.</p><ol class="cv-steps">' + CV.modules[7].steps.map(function (s, i) { return '<li><b>' + (i + 1) + '</b><span>' + esc(s) + '</span></li>'; }).join('') + '</ol>', '<div class="cv-cta-row"><button class="cv-btn" data-open="signup">Start a Super Offer</button><button class="cv-btn ghost" data-go="super-offers">Learn more</button></div>', '', opener);
    if (n === 'alert') {
      return simple('Set an alert', '<p class="cv-sub">Example Card, PSA 10. We will tell you when:</p><div class="cv-chips" role="group" aria-label="Alert type"><button class="cv-chip on" data-pick aria-pressed="true">Price rises 5%</button><button class="cv-chip" data-pick aria-pressed="false">Price falls 5%</button><button class="cv-chip" data-pick aria-pressed="false">New listing</button></div><p class="cv-sub sm">Tell me by</p><div class="cv-chips" role="group" aria-label="Alert method"><button class="cv-chip on" data-pick aria-pressed="true">In the app</button><button class="cv-chip" data-pick aria-pressed="false">Email</button></div>', '<div class="cv-cta-row"><button class="cv-btn" data-make-alert>Create alert</button></div>', '', opener);
    }
    if (n === 'notifications') return simple('Notifications', '<ul class="cv-rows tight">' + CV.notifications.slice(0, 4).map(function (t) { return '<li><button type="button" class="cv-row" data-toast="Opens the related page in the full build (demo)."><span class="cv-row-i">' + ic('bell') + '</span><span><strong>' + esc(t[0]) + '</strong><small>' + esc(t[1]) + '</small></span></button></li>'; }).join('') + '</ul>', '<div class="cv-cta-row"><button class="cv-btn ghost" data-go="notifications">View all</button><button class="cv-btn ghost" data-toast="All marked as read (demo).">Mark all read</button></div>', '', opener);
    if (n === 'contact') return simple('Contact details', '<p class="cv-sub">The quickest way to reach us is the live chat.</p><p><strong>Email:</strong> hello@hobbyindex.example <span class="cv-demo">(demo address)</span></p><p><strong>Hours:</strong> Monday to Friday, 9am to 5pm (UK time)</p>', '<div class="cv-cta-row"><button class="cv-btn" data-chat>Chat with us now</button></div>', '', opener);
    if (n === 'credits') return simple('Image credits', '<p>' + CV.credits + '</p><p class="cv-sub">The Hobby Index character and logo are from the Hobby Index concept design.</p>', '', '', opener);
    if (n === 'legal') return simple(esc(arg), '<p>' + esc(LEGAL[arg] || 'Coming next.') + '</p><p class="cv-demo">Prototype text.</p>', '', '', opener);
    if (n === 'item') return itemModal(arg, opener);
    if (n === 'watch') return watchModal(+arg, opener);
  }
  function itemModal(id, opener) {
    var x = ITEMS[id]; if (!x) return;
    var comps = x.last !== undefined, comp = x.closes !== undefined, rip = x.window, brk = x.format;
    var price = comps ? gbp(x.last) : comp ? 'Free entry route available' : gbp(x.price);
    var rows = [];
    if (comps) rows = [['Grade', x.grade], ['30-day change', (x.change >= 0 ? '+' : '') + x.change + '%'], ['Sales in 30 days', x.sales]];
    else if (comp) rows = [['Type', x.kind], ['Closes in', x.closes], ['Entries so far', x.entries], ['Prize value (approx.)', gbp(x.value)], ['Entrants', '18+ only']];
    else if (rip) rows = [['Host', x.host], ['Purchase window', x.window], ['Packs left', x.spots]];
    else if (brk) rows = [['Host', x.host], ['Format', x.format], ['Spots left', x.left + ' of ' + x.spots]];
    else rows = [['Grade', x.grade], ['Seller', x.seller], ['Type', TYPE[x.type]], x.type === 'auction' ? ['Ends in', x.ends + ' (' + x.bids + ' bids)'] : ['Postage', 'Tracked, UK']];
    var act = comps ? '<button class="cv-btn" data-open="alert">Set Alert</button><button class="cv-btn ghost" data-go="marketplace">Find Listings</button>' :
      comp ? '<button class="cv-btn" data-need="Log in to enter. A free entry route is available." data-toast-after="You are entered (demo).">Enter now</button><button class="cv-btn ghost" data-toast="Free entry details will be shown here in the full build (demo).">Free entry route</button>' :
        rip ? '<button class="cv-btn" data-need="Log in to buy a pack." data-toast-after="Pack added (demo).">Buy a pack</button>' :
          brk ? '<button class="cv-btn" data-need="Log in to buy a spot." data-toast-after="Spot reserved (demo).">Buy a spot</button>' :
            x.type === 'auction' ? '<button class="cv-btn" data-need="Log in to place a bid." data-toast-after="Bid placed (demo).">Place a bid</button>' : '<button class="cv-btn" data-need="Log in to buy." data-toast-after="Added to your basket (demo).">Buy now</button><button class="cv-btn ghost" data-need="Log in to make an offer." data-toast-after="Offer sent (demo).">Make an offer</button>';
    return modal(X + '<div class="cv-item"><div class="cv-item-img"><img src="' + CV.img(x.img[0], x.img[1], 800) + '" alt="' + esc(CV.alt(x.img[0], x.img[1])) + '"></div><div><h2>' + esc(x.title) + '</h2><p class="cv-bigprice">' + price + '</p><dl class="cv-dl">' + rows.map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('') + '</dl><div class="cv-cta-row">' + act + '</div>' +
      (!comp && !comps ? '<p class="cv-note sm">' + ic('shield') + ' Payment is held until you are both happy.</p>' : '') + '<button class="cv-lnk" data-close>← Back to the list</button></div></div>', 'cv-wide', opener);
  }
  function watchModal(id, opener) {
    var s = CV.shows.filter(function (x) { return x.id === id; })[0]; if (!s) return;
    return modal(X + '<div class="cv-item"><div class="cv-item-img cv-watch"><img src="' + CV.img(s.img[0], s.img[1], 900) + '" alt="' + esc(CV.alt(s.img[0], s.img[1])) + '">' + (s.live ? '<span class="cv-live">LIVE</span><span class="cv-view">' + ic('eye') + ' ' + s.viewers + '</span>' : '<span class="cv-soon">' + esc(s.when) + '</span>') + '</div><div><h2>' + esc(s.title) + '</h2><p class="cv-meta">' + esc(s.kind) + ' · hosted by ' + esc(s.host) + '</p>' +
      (s.live ? '<div class="cv-chat-prev" aria-label="Example chat"><p><b>NorthernPulls</b> that pull is huge</p><p><b>HoloHaven</b> bidding £60 on the next lot</p><p><b>MintCondition</b> shipping to the UK is quick</p></div>' : '<p class="cv-note">This show has not started yet.</p>') +
      '<div class="cv-cta-row">' + (s.live ? '<button class="cv-btn" data-need="Log in to chat and bid in the show." data-toast-after="You are in the show (demo).">Join the chat</button><button class="cv-btn ghost" data-need="Log in to place a bid." data-toast-after="Bid placed (demo).">Place a bid</button>' : '<button class="cv-btn" data-need="Log in to set a reminder." data-toast-after="Reminder set (demo).">Set reminder</button>') + '<button class="cv-btn ghost" data-go="live-shows">View all live shows</button></div><button class="cv-lnk" data-close>← Back</button></div></div>', 'cv-wide', opener);
  }

  /* ---------- chart ---------- */
  CV.chart = function (svg, key) {
    var pts = CV.series[key] || CV.series['30D'], W = 600, H = 200, p = 14, lo = Math.min.apply(0, pts), hi = Math.max.apply(0, pts), rg = hi - lo || 1;
    var xy = pts.map(function (v, i) { return [p + i * (W - 2 * p) / (pts.length - 1), H - p - (v - lo) / rg * (H - 2 * p - 10)]; });
    var d = xy.map(function (a, i) { return (i ? 'L' : 'M') + a[0].toFixed(1) + ' ' + a[1].toFixed(1); }).join(' ');
    var last = xy[xy.length - 1];
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.innerHTML = '<defs><linearGradient id="cvg' + key + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".35"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>' +
      [0.25, 0.5, 0.75].map(function (g) { return '<line x1="0" x2="' + W + '" y1="' + (H * g) + '" y2="' + (H * g) + '" stroke="currentColor" stroke-opacity=".12"/>'; }).join('') +
      '<path d="' + d + ' L' + last[0] + ' ' + H + ' L' + xy[0][0] + ' ' + H + 'Z" fill="url(#cvg' + key + ')"/><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="' + last[0] + '" cy="' + last[1] + '" r="5" fill="currentColor"/>';
    svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'Price chart, last ' + key + ': from ' + gbp(pts[0]) + ' to ' + gbp(pts[pts.length - 1]));
  };

  /* ---------- carousel ---------- */
  function carousel(root) {
    var tr = $('[data-track]', root), st = $('[data-status]', root), prev = $('[data-prev]', root), next = $('[data-next]', root);
    if (!tr) return;
    function upd() {
      var kids = tr.children, n = kids.length; if (!n) return;
      var w = kids[0].getBoundingClientRect().width, gap = parseFloat(getComputedStyle(tr).columnGap || getComputedStyle(tr).gap) || 0, step = w + gap;
      var first = Math.round(tr.scrollLeft / step), vis = Math.max(1, Math.round((tr.clientWidth + gap) / step));
      var a = Math.min(first + 1, n), b = Math.min(n, first + vis);
      if (st) st.textContent = 'Showing ' + a + '–' + b + ' of ' + n;
      if (prev) prev.disabled = tr.scrollLeft <= 2; if (next) next.disabled = tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 2;
    }
    function by(dir) { var k = tr.children[0]; var step = k.getBoundingClientRect().width + (parseFloat(getComputedStyle(tr).columnGap) || 0); var vis = Math.max(1, Math.floor(tr.clientWidth / step)); tr.scrollBy({ left: dir * vis * step, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
    if (prev) prev.addEventListener('click', function () { by(-1); }); if (next) next.addEventListener('click', function () { by(1); });
    tr.addEventListener('scroll', function () { clearTimeout(tr._t); tr._t = setTimeout(upd, 60); }); window.addEventListener('resize', upd); upd(); setTimeout(upd, 600);
  }

  /* ---------- live chat (global feature G1) ---------- */
  var chat = { el: null, st: null };
  var CHIPS = ['How do fees work?', 'Rip & Ship and Breaks', 'Competitions and free entry', 'Delivery and payment protection'];
  var ANS = [[/fee|cost|price to|charge/, 'Joining is free. Selling fees are shown clearly before you list, so there are no surprises.'], [/ship|deliver|post|protect|payment|safe/, 'Sellers post tracked, and your payment is held until you and the seller are both happy. If anything is wrong you can raise a dispute from your order.'],
    [/raffle|compet|prize|draw|free entry/, 'Competitions run as free prize draws or skill competitions, and a free entry route is available on every one. Entrants must be 18+.'], [/own|share|%|invest/, 'Shared Ownership is a concept preview. It is not an investment and no returns are promised or suggested.'],
    [/rip|break|live|show|stream/, 'Live shows, Rip & Ship and Breaks are in the Live Shows area. You can watch without an account; chatting, bidding and buying need a free account.'], [/sign|account|join|log|register/, 'You can create a free account with the Sign up button at the top of the page. It takes about a minute.'],
    [/comps|sales data|alert|trend/, 'Comps shows recent sales by grade, the 30-day trend, and lets you set price alerts.'], [/hello|hi\b|hey/, 'Hello! Ask me about fees, live shows, competitions or delivery.']];
  function ukOpen() {
    try { var f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'short', hour: 'numeric', hour12: false }).formatToParts(new Date()), o = {}; f.forEach(function (p) { o[p.type] = p.value; });
      var h = parseInt(o.hour, 10) % 24; return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].indexOf(o.weekday) > -1 && h >= 9 && h < 17; } catch (e) { return true; }
  }
  var HOURS = 'Monday to Friday, 9am to 5pm (UK time)', HELLO = 'Hi! I\'m the Hobby Index assistant. How can I help?';
  var URGENT = /urgent|emergency|asap|right now|immediately|hack|scam|fraud|stolen|charged twice|double charged|paid twice|(can.?t|cannot) (log|sign) ?in|locked out|(site|website|payment|checkout|app)s?\s*(is |are )?(down|not working|broken)/i;
  var HARM = /gambl|addict|can.?t stop (spending|playing)|self.?harm|suicid/i;
  function chatStatus() { var o = ukOpen(); $('.cv-chat-st', chat.el).innerHTML = '<i class="' + (o ? 'on' : '') + '"></i>' + (o ? 'Team online now' : 'Team offline. We reply next working day'); }
  function chatStart() { return [{ f: 'bot', t: HELLO }, { f: 'bot', t: 'Team hours: ' + HOURS + '.' }]; }
  function chatReset() { chat.st = { msgs: chatStart(), step: 'chat', visitor: {}, open: true }; chatSave(); chatPaint(); }
  function chatSave() { store.set('cv_chat2', chat.st); }
  function chatPaint() {
    var box = $('.cv-msgs', chat.el); box.innerHTML = chat.st.msgs.map(function (m) { return '<div class="cv-m ' + m.f + '">' + (m.p ? '<b class="cv-pri">Priority</b>' : '') + esc(m.t) + '</div>'; }).join('') + (chat.typing ? '<div class="cv-m bot typing" aria-label="Assistant is typing"><i></i><i></i><i></i></div>' : '');
    var chips = $('.cv-qchips', chat.el); chips.innerHTML = (chat.st.step === 'chat' && !chat.st.msgs.some(function (m) { return m.f === 'me'; })) ? CHIPS.concat(['Talk to a person']).map(function (c) { return '<button type="button" class="cv-qc" data-q="' + esc(c) + '">' + esc(c) + '</button>'; }).join('') : chat.st.step === 'phone' ? '<button type="button" class="cv-qc" data-q="Skip">Skip</button>' : chat.st.step === 'done' && !chat.typing ? '<button type="button" class="cv-qc" data-creset>Start again</button>' : '';
    var ta = $('textarea', chat.el); ta.setAttribute('inputmode', chat.st.step === 'phone' ? 'tel' : chat.st.step === 'email' ? 'email' : 'text');
    ta.placeholder = { name: 'Your name', email: 'Your email address', phone: 'Your phone number' }[chat.st.step] || 'Type your message…';
    box.scrollTop = box.scrollHeight;
  }
  function say(t, f, delay, pri) {
    return new Promise(function (res) { chat.typing = f !== 'me'; chatPaint(); setTimeout(function () { chat.typing = false; chat.st.msgs.push({ f: f || 'bot', t: t, p: pri ? 1 : 0 }); chatSave(); chatPaint(); res(); }, f === 'me' ? 0 : (delay || 800)); });
  }
  function firstName(n) { return String(n).trim().split(/\s+/)[0]; }
  function finishHandover() {
    var nm = firstName(chat.st.visitor.name || (user() && user().name) || 'there');
    chat.st.step = 'done'; chatSave();
    var pr = chat.st.urgent ? ' Your message is marked as priority.' : '';
    return say(ukOpen() ? 'Thanks, ' + nm + '.' + pr + ' A member of the team will reply here.' : 'Thanks, ' + nm + '.' + pr + ' We\'re offline now. We\'ll reply by email and here. Team hours: ' + HOURS + '.');
  }
  function handover() {
    var u = CV.chat.me || user(); chat.st.visitor = chat.st.visitor || {};
    if (u) { chat.st.visitor = { name: u.name, email: u.email }; return say('I\'ll pass this to the team.').then(finishHandover); }
    chat.st.step = 'name'; chatSave(); return say('I\'ll pass this to the team. First, what\'s your name?');
  }
  function chatInput(text) {
    text = text.trim(); if (!text) return; var st = chat.st.step; chat.st.at = Date.now();
    if (chat.st.team) { say(text, 'me'); return; } /* a person has joined, so the assistant stays quiet */
    say(text, 'me').then(function () {
      if (st === 'name') { if (!/^[A-Za-z][A-Za-z' .-]*[A-Za-z.]$/.test(text) || /\d/.test(text) || text.replace(/[^A-Za-z]/g, '').length < 2) return say('Please enter your name (at least 2 letters, no numbers).'); chat.st.visitor.name = text; chat.st.step = 'email'; chatSave(); return say('Thanks, ' + firstName(text) + '. What\'s your email address?'); }
      if (st === 'email') { if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text)) return say('That email doesn\'t look right. Please check it and try again.'); chat.st.visitor.email = text; chat.st.step = 'phone'; chatSave(); return say('Would you like a call back? Type your phone number, or skip this.'); }
      if (st === 'phone') { if (/^(skip|no|no thanks)$/i.test(text)) return finishHandover(); var d = text.replace(/\D/g, ''); if (!/^\+?[\d\s()-]+$/.test(text) || d.length < 10 || d.length > 13) return say('Please enter a phone number with 10 to 13 digits.'); chat.st.visitor.phone = text; return finishHandover(); }
      if (HARM.test(text)) return say('Thank you for telling us. You can talk to someone free, day or night, at the National Gambling Helpline on 0808 8020 133. If you are in danger, call 999.', 'bot', 800, true).then(function () { if (st !== 'done') return handover(); });
      if (URGENT.test(text) && !chat.st.urgent) { chat.st.urgent = true; return say('This sounds urgent, so I\'ve marked it for the team to see first.', 'bot', 800, true).then(function () { if (st !== 'done') return handover(); }); }
      if (st === 'done') return say('A member of the team will reply here.');
      if (/person|human|agent|someone|talk to/i.test(text)) return handover();
      for (var i = 0; i < ANS.length; i++) if (ANS[i][0].test(text.toLowerCase())) return say(ANS[i][1]);
      return handover();
    });
  }
  function chatOpen() {
    closeAll(); if (document.body.classList.contains('menu-open')) menuToggle(false);
    chat.el.classList.add('open'); chat.st.open = true; chatStatus(); chatSave(); chatPaint(); document.body.classList.toggle('cv-chat-lock', window.innerWidth < 600);
    $('.cv-chat-launch', chat.el.parentNode).setAttribute('aria-expanded', 'true'); setTimeout(function () { $('textarea', chat.el).focus(); }, 50);
  }
  function chatClose(ret) {
    chat.el.classList.remove('open'); chat.st.open = false; chatSave(); document.body.classList.remove('cv-chat-lock');
    var l = $('.cv-chat-launch'); l.setAttribute('aria-expanded', 'false'); if (ret !== false) l.focus();
  }
  /* the chat button steps back whenever it would sit on text, a link, a button or a field */
  function chatGuard(l) {
    var tick = 0, PAD = 6;
    function near(q, r) { return q.width > 1 && q.right > r.left - PAD && q.left < r.right + PAD && q.bottom > r.top - PAD && q.top < r.bottom + PAD; }
    function hits(r) {
      if ($$('main a,main button,main input,main select,main textarea,main summary,footer a,footer button').some(function (e) { return near(e.getBoundingClientRect(), r) && getComputedStyle(e).visibility !== 'hidden'; })) return true;
      var seen = [], at = [0, .14, .28, .42, .56, .7, .85, 1];
      l.style.visibility = 'hidden';
      at.forEach(function (x) { at.forEach(function (y) { document.elementsFromPoint(r.left - PAD + (r.width + 2 * PAD) * x, r.top - PAD + (r.height + 2 * PAD) * y).forEach(function (e) { if (seen.indexOf(e) < 0) seen.push(e); }); }); });
      l.style.visibility = '';
      return seen.some(function (e) {
        if (e === document.body || e === document.documentElement || e.closest('.cv-chat,.cv-sticky,[aria-hidden="true"]')) return false;
        return [].some.call(e.childNodes, function (n) { if (n.nodeType !== 3 || !n.nodeValue.trim()) return false; var g = document.createRange(); g.selectNodeContents(n); return [].some.call(g.getClientRects(), function (q) { return near(q, r); }); });
      });
    }
    function run() { tick = 0; var r = l.getBoundingClientRect(); if (r.width) l.classList.toggle('dim', !chat.st.open && !document.body.classList.contains('cv-stick') && hits(r)); }
    function askRun() { if (!tick) tick = requestAnimationFrame(run); }
    ['scroll', 'resize'].forEach(function (v) { window.addEventListener(v, askRun, { passive: true }); });
    document.addEventListener('click', function () { setTimeout(askRun, 80); }); window.addEventListener('load', askRun);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(askRun);
    if ('ResizeObserver' in window) new ResizeObserver(askRun).observe(document.body);
    new MutationObserver(askRun).observe(document.body, { attributes: true, attributeFilter: ['class'] }); askRun();
  }
  CV.chat = { open: function () { chatOpen(); }, close: chatClose, state: function () { return chat.st; },
    /* the team inbox writes here; other open tabs pick it up through the storage event */
    staff: function (t, who) { if (!chat.st.team) chat.st.msgs.push({ f: 'bot', t: who + ' from the team has joined.' }); chat.st.team = who; chat.st.step = 'done'; chat.st.msgs.push({ f: 'bot', t: t, s: who }); chatSave(); chatPaint(); },
    done: function () { chat.st.msgs.push({ f: 'bot', t: 'This chat was closed by the team. Write again any time.' }); chat.st.team = ''; chat.st.step = 'chat'; chat.st.closed = Date.now(); chatSave(); chatPaint(); } };
  window.addEventListener('storage', function (e) { if (e.key !== 'cv_chat2' || !e.newValue || !chat.el) return; var o = chat.st.open; chat.st = JSON.parse(e.newValue); chat.st.open = o; chatPaint(); });
  function chatInit() {
    var saved = store.get('cv_chat2');
    chat.st = saved && saved.msgs ? saved : { msgs: [], step: 'chat', visitor: {}, open: false }; if (innerWidth < 700) chat.st.open = false; /* on a phone the chat fills the screen, so a new page starts with it closed */
    if (!chat.st.msgs.length) chat.st.msgs = chatStart();
    var w = document.createElement('div'); w.className = 'cv-chat';
    w.innerHTML = '<button type="button" class="cv-chat-launch" aria-label="Open chat" aria-expanded="false">' + ic('chat') + '<i class="cv-dot" aria-hidden="true"></i></button>' +
      '<section class="cv-chat-panel" role="dialog" aria-label="Hobby Index Assistant chat" tabindex="-1"><header><div><strong>Hobby Index Assistant</strong><span class="cv-chat-st"></span></div><button type="button" data-cmin aria-label="Minimise chat">' + ic('min') + '</button><button type="button" data-cx aria-label="Close chat">' + ic('x') + '</button></header>' +
      '<div class="cv-msgs" aria-live="polite"></div><div class="cv-qchips"></div><form class="cv-comp"><label class="cv-sr-only" for="cvmsg">Message</label><textarea id="cvmsg" rows="1" placeholder="Type your message…"></textarea><button type="submit" aria-label="Send message">' + ic('send') + '</button></form><p class="cv-chat-note">Prototype chat. Messages are not sent.</p></section>';
    document.body.appendChild(w); chat.el = $('.cv-chat-panel', w);
    $('.cv-chat-launch', w).addEventListener('click', function () { chat.el.classList.contains('open') ? chatClose() : chatOpen(); });
    $('[data-cx]', w).addEventListener('click', function () { chatClose(); }); $('[data-cmin]', w).addEventListener('click', function () { chatClose(); });
    var ta = $('textarea', w);
    $('form', w).addEventListener('submit', function (e) { e.preventDefault(); var v = ta.value; ta.value = ''; ta.style.height = ''; chatInput(v); });
    ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('form', w).requestSubmit(); } });
    ta.addEventListener('input', function () { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 96) + 'px'; });
    w.addEventListener('click', function (e) { var q = e.target.closest('[data-q]'); if (q) chatInput(q.getAttribute('data-q')); if (e.target.closest('[data-creset]')) chatReset(); });
    chat.el.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); chatClose(); } });
    chatStatus(); chatGuard($('.cv-chat-launch', w)); chatPaint(); if (chat.st.open) { chat.el.classList.add('open'); document.body.classList.toggle('cv-chat-lock', window.innerWidth < 600); }
  }

  /* ---------- menus ---------- */
  function menuToggle(force) {
    var b = $('[data-menu-toggle]'), m = $('#mobile-menu'); if (!m) return;
    var on = typeof force === 'boolean' ? force : !document.body.classList.contains('menu-open');
    if (on) { closeAll(); if (chat.el && chat.el.classList.contains('open')) chatClose(false); closeDD(); }
    document.body.classList.toggle('menu-open', on); m.hidden = !on; if (b) { b.setAttribute('aria-expanded', on); b.setAttribute('aria-label', on ? 'Close menu' : 'Open menu'); }
    lockScroll(); if (on) { var f = $(FOCUSABLE, m); if (f) f.focus(); } else if (b) b.focus();
  }
  function closeDD(except) { $$('[data-dd][aria-expanded="true"]').forEach(function (b) { if (b !== except) { b.setAttribute('aria-expanded', 'false'); var p = b.parentNode.querySelector('[data-dd-panel]'); if (p) p.hidden = true; } }); }

  /* ---------- global events ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target;
    var dd = t.closest('[data-dd]');
    if (dd) { var open = dd.getAttribute('aria-expanded') !== 'true'; closeDD(dd); dd.setAttribute('aria-expanded', open); var p = dd.parentNode.querySelector('[data-dd-panel]'); if (p) p.hidden = !open; return; }
    if (!t.closest('[data-dd-panel]')) closeDD();
    var el;
    if ((el = t.closest('[data-menu-toggle]'))) { menuToggle(); return; }
    if ((el = t.closest('[data-close]'))) { if (chat.el && chat.el.contains(el)) return; closeTop(); return; }
    if ((el = t.closest('[data-chat]'))) { e.preventDefault(); if (document.body.classList.contains('menu-open')) menuToggle(false); chatOpen(); return; }
    if ((el = t.closest('[data-go]'))) { e.preventDefault(); closeDD(); if (document.body.classList.contains('menu-open')) menuToggle(false); var id = el.getAttribute('data-go'); if (S && stack.indexOf(S.root) > -1 && location.hash === '#/' + id) return; while (stack.length && !stack[stack.length - 1].classList.contains('cv-screen')) closeTop(); if (stack.length && S && S.id === id) return; location.hash = '#/' + id; return; }
    if ((el = t.closest('[data-open]'))) { e.preventDefault(); closeDD(); if (document.body.classList.contains('menu-open')) menuToggle(false); if (chat.el && chat.el.classList.contains('open')) chatClose(false); var sp = el.getAttribute('data-open'); if (/^(signup|login)$/.test(sp)) { while (stack.length && stack[stack.length - 1].classList.contains('cv-auth')) closeTop(); } openModal(sp, el); return; }
    if ((el = t.closest('[data-need]'))) { var after = el.getAttribute('data-toast-after'); if (user()) { toast(after || 'Done (demo).'); return; } var w = login(el.getAttribute('data-need'), el); w._after = after; return; }
    if ((el = t.closest('[data-toast]'))) { toast(el.getAttribute('data-toast')); return; }
    if ((el = t.closest('[data-social]'))) { codeStep(el.closest('.cv-modal'), 'your ' + el.getAttribute('data-social') + ' email'); return; }
    if ((el = t.closest('[data-eye]'))) { var inp = el.parentNode.querySelector('input'); var show = inp.type === 'password'; inp.type = show ? 'text' : 'password'; el.setAttribute('aria-label', show ? 'Hide password' : 'Show password'); return; }
    if ((el = t.closest('[data-signout]'))) { signOut(); closeAll(); return; }
    if ((el = t.closest('[data-pick]'))) { $$('[data-pick]', el.parentNode).forEach(function (b) { b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); }); el.classList.add('on'); el.setAttribute('aria-pressed', 'true'); return; }
    if ((el = t.closest('[data-make-alert]'))) { if (user()) { closeTop(); toast('Alert created (demo).'); } else { var w2 = login('Log in to set alerts.', el); w2._after = 'Alert created (demo).'; } return; }
    if ((el = t.closest('[data-reset]'))) { S.q = ''; S.f = 'all'; S.page = 1; var qi = $('[data-q]', S.root); if (qi) qi.value = ''; renderList(S.root); return; }
    if ((el = t.closest('[data-f]')) && S && S.root.contains(el)) { S.f = el.getAttribute('data-f'); S.page = 1; renderList(S.root); return; }
    if ((el = t.closest('[data-page]')) && S && S.root.contains(el)) { var pg = +el.getAttribute('data-page'); if (pg > 0) { S.page = pg; renderList(S.root); var top = $('.cv-tools', S.root); if (top) top.scrollIntoView({ block: 'nearest' }); } return; }
    if ((el = t.closest('[data-hpage]')) && S) { renderHist(S.root, +el.getAttribute('data-hpage')); return; }
    if ((el = t.closest('[data-range]'))) { var k = el.getAttribute('data-range'); $$('[data-range]', el.parentNode).forEach(function (b) { b.classList.toggle('on', b === el); b.setAttribute('aria-pressed', b === el); }); $$('[data-chart]').forEach(function (s) { CV.chart(s, k); }); return; }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (chat.el && chat.el.classList.contains('open')) return;
      if (stack.length) { closeTop(); return; }
      if (document.body.classList.contains('menu-open')) { menuToggle(false); return; }
      var openDD = $('[data-dd][aria-expanded="true"]'); if (openDD) { closeDD(); openDD.focus(); }
    }
    if (e.key === 'Tab' && stack.length) {
      var top = stack[stack.length - 1], f = $$(FOCUSABLE, top).filter(function (x) { return x.offsetParent !== null; }); if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  document.addEventListener('submit', function (e) {
    var f = e.target.closest('[data-form]'); if (f) {
      e.preventDefault(); var kind = f.getAttribute('data-form'), em = f.email.value.trim(), pw = f.pw.value, ok = true;
      function err(n, m) { var p = $('[data-e="' + n + '"]', f); if (p) p.textContent = m || ''; }
      err('email'); err('pw'); err('age');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) { err('email', 'Please enter a valid email address.'); ok = false; }
      if (kind === 'signup' && pw.length < 8) { err('pw', 'Use at least 8 characters.'); ok = false; } else if (kind === 'login' && !pw) { err('pw', 'Please enter your password.'); ok = false; }
      if (kind === 'signup' && !f.age.checked) { err('age', 'Please confirm you are 18 or over.'); ok = false; }
      if (!ok) { var bad = $('.cv-err:not(:empty)', f); if (bad) { var inp = bad.previousElementSibling && bad.previousElementSibling.querySelector('input'); if (inp) inp.focus(); } return; }
      var dlg = f.closest('.cv-modal'), after = dlg && dlg._after; if (kind === 'signup') { codeStep(dlg, em); return; } signIn(null, em);
      closeTop(); toast(after || 'Welcome back, ' + user().name + ' (demo).');
    }
    var s = e.target.closest('[data-search]'); if (s) { e.preventDefault(); var i = $('input', s); var q = i.value.trim(); closeAll(); if (document.body.classList.contains('menu-open')) menuToggle(false); location.hash = '#/marketplace'; setTimeout(function () { if (S) { S.q = q; var qi = $('[data-q]', S.root); if (qi) qi.value = q; renderList(S.root); } }, 30); }
  });
  function route() { var m = /^#\/([\w-]+)/.exec(location.hash); if (m && SCREENS[m[1]]) { if (!S || !S.root || stack.indexOf(S.root) < 0 || S.id !== m[1]) openScreen(m[1]); } else if (S && S.root && stack.indexOf(S.root) > -1) { while (stack.length && stack.indexOf(S.root) > -1) closeTop(); } }
  window.addEventListener('hashchange', route);

  /* ---------- mobile sticky join bar (CRO) ---------- */
  function stickyInit() {
    if (document.querySelector('.cv-sticky')) return;
    var b = document.createElement('div'); b.className = 'cv-sticky'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Join Hobby Index');
    b.innerHTML = '<button type="button" class="cv-btn" data-open="signup">Join free</button><button type="button" class="cv-btn ghost" data-go="live-shows">Watch live</button>';
    document.body.appendChild(b);
    function chk() { var on = window.innerWidth <= 900 && window.scrollY > 700 && !document.body.classList.contains('cv-in') && !document.body.classList.contains('cv-ov') && !document.body.classList.contains('menu-open'); document.body.classList.toggle('cv-stick', on); }
    window.addEventListener('scroll', chk, { passive: true }); window.addEventListener('resize', chk);
    new MutationObserver(chk).observe(document.body, { attributes: true, attributeFilter: ['class'] }); chk();
  }

  CV.init = function () {
    paintAuth(); chatInit();
    $$('[data-carousel]').forEach(carousel);
    $$('[data-chart]').forEach(function (s) { CV.chart(s, '30D'); });
    $$('[data-year]').forEach(function (e) { e.textContent = new Date().getFullYear(); });
    $$('[data-img]').forEach(function (i) { var p = i.getAttribute('data-img').split(','); i.src = CV.img(p[0], +p[1], +(p[2] || 640)); if (!i.alt) i.alt = i.hasAttribute('data-decor') ? '' : CV.alt(p[0], +p[1]); });
    $$('[data-bg]').forEach(function (e) { var p = e.getAttribute('data-bg').split(','); e.style.backgroundImage = 'url("' + CV.img(p[0], +p[1], +(p[2] || 800)) + '")'; });
    $$('[data-show-cards]').forEach(function (t) { t.innerHTML = CV.shows.filter(function (s) { return s.live; }).map(showCard).join(''); });
    $$('[data-featured]').forEach(function (t) { t.innerHTML = CV.listings.slice(0, 12).map(function (x) { return card(x, 'listing'); }).join(''); });
    $$('[data-testi]').forEach(function (t) { t.innerHTML = CV.testimonials.map(function (r) { return '<figure class="cv-testi"><div class="cv-stars" role="img" aria-label="5 out of 5 stars">★★★★★</div><blockquote>' + esc(r[3]) + '</blockquote><figcaption><span class="cv-av" aria-hidden="true">' + esc(r[0].charAt(0)) + '</span><span><b>' + esc(r[0]) + '</b><small>' + esc(r[1]) + ' · ' + esc(r[2]) + '</small></span></figcaption></figure>'; }).join(''); });
    stickyInit();
    route(); window.dispatchEvent(new Event('resize'));
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', CV.init); else CV.init();
})(window.CV);
