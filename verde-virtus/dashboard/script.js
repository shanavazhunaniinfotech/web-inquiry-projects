/* Verde Virtus — WordPress dashboard demo
   A working replica of the WordPress admin with WooCommerce, trade inquiries and the Bricks builder.
   All changes are stored in this browser and appear on the live site preview (../preview/). */
(function () {
  'use strict';
  var S = VV.load();
  var esc = VV.esc;
  var IMG = VV.IMG;
  var flash = null;
  var BX = null;
  var root = document.getElementById('wpbody-content');

  function ensureUI() {
    S.ui = S.ui || {};
    S.ui.closed = S.ui.closed || {};
    S.ui.hidden = S.ui.hidden || {};
    S.ui.guideDone = S.ui.guideDone || {};
    S.ui.mediaMeta = S.ui.mediaMeta || {};
    if (S.ui.welcome === undefined) S.ui.welcome = true;
    S.forms = S.forms || { to: S.settings.email, subject: 'New trade inquiry from {business}', autoReply: true, confirm: 'Thank you! Our team will send you trade pricing within one working day.' };
    S.emails = S.emails || [
      { id: 'inq_admin', name: 'New trade inquiry', to: S.settings.email, who: 'Verde Virtus team', on: true, desc: 'Sent to you when a business sends the “Request trade pricing” form or a quote list.' },
      { id: 'inq_customer', name: 'Inquiry received (auto-reply)', to: 'Customer', who: 'Customer', on: true, desc: 'Confirms to the business that you received their request.' },
      { id: 'new_order', name: 'New order', to: S.settings.email, who: 'Verde Virtus team', on: false, desc: 'Phase 2: sent when a trade customer places an online order.' },
      { id: 'processing', name: 'Processing order', to: 'Customer', who: 'Customer', on: false, desc: 'Phase 2: order confirmation for trade customers.' },
      { id: 'new_account', name: 'New trade account', to: 'Customer', who: 'Customer', on: true, desc: 'Login details when you approve a trade account.' }
    ];
  }
  ensureUI();

  function save() { VV.save(S); chrome(); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function now() { var d = new Date(); return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16); }
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function pd(iso) { var p = String(iso).split(/[-T:]/); return new Date(+p[0], +p[1] - 1, +p[2], +(p[3] || 0), +(p[4] || 0)); }
  function time12(d) { var h = d.getHours(), m = ('0' + d.getMinutes()).slice(-2); return (h % 12 || 12) + ':' + m + ' ' + (h < 12 ? 'am' : 'pm'); }
  function fmt(iso, t) { var d = pd(iso); return MONTHS[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear() + (t ? ' at ' + time12(d) : ''); }
  function short(iso) { var d = pd(iso); return MONTHS[d.getMonth()].slice(0, 3) + ' ' + d.getDate() + ', ' + d.getFullYear(); }
  function slash(iso) { var d = pd(iso); return d.getFullYear() + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + ('0' + d.getDate()).slice(-2) + ' at ' + time12(d); }
  function ago(iso) {
    var m = Math.round((Date.now() - pd(iso).getTime()) / 60000);
    if (m < 1) return 'just now'; if (m < 60) return m + ' min' + (m > 1 ? 's' : '') + ' ago';
    var h = Math.round(m / 60); if (h < 24) return h + ' hour' + (h > 1 ? 's' : '') + ' ago';
    var d = Math.round(h / 24); if (d < 30) return d + ' day' + (d > 1 ? 's' : '') + ' ago';
    return short(iso);
  }
  function slugify(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function log(t) { S.activity.unshift({ t: t, date: now() }); S.activity = S.activity.slice(0, 40); }
  function money(v) { return VV.money(S, v); }
  function newCount() { return S.inquiries.filter(function (i) { return i.status === 'new' && !i.trash; }).length; }
  function toast(t) { $('#toast-text').textContent = t; var el = $('#toast'); el.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(function () { el.classList.remove('show'); }, 2600); }
  function go(h) { if (location.hash === h) route(); else location.hash = h; }
  function qs(o) { var a = []; for (var k in o) if (o[k] !== '' && o[k] != null) a.push(encodeURIComponent(k) + '=' + encodeURIComponent(o[k])); return a.length ? '?' + a.join('&') : ''; }
  function notice(type, html) { return '<div class="notice notice-' + type + ' is-dismissible"><p>' + html + '</p><button type="button" class="notice-dismiss"><span class="screen-reader-text">Dismiss this notice.</span></button></div>'; }
  function takeFlash() { var f = flash; flash = null; return f ? notice(f[0], f[1]) : ''; }
  function box(id, title, body, extra) {
    var closed = S.ui.closed[id];
    return '<div class="postbox' + (closed ? ' closed' : '') + '" id="' + id + '"><div class="postbox-header"><h2 class="hndle">' + title + '</h2>' + (extra || '') + '<div class="handle-actions"><button type="button" class="toggle" data-toggle-box="' + id + '" aria-label="Toggle panel: ' + esc(String(title).replace(/<[^>]+>/g, '')) + '"></button></div></div><div class="inside">' + body + '</div></div>';
  }
  function di(n) { return '<span class="dashicons dashicons-' + n + '"></span>'; }
  function inquiryValue(inq) { return inq.items.reduce(function (s, it) { var p = VV.product(S, it.pid); return s + (p && p.type !== 'external' && p.price ? +p.price * it.qty : 0); }, 0); }

  /* ======================= Admin bar & menu ======================= */
  var MENU = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', href: '#/dashboard', sub: [['Home', '#/dashboard'], ['Updates <span class="update-plugins">2</span>', '#/updates']] },
    'sep',
    { id: 'posts', label: 'Posts', icon: 'admin-post', href: '#/posts', sub: [['All Posts', '#/posts'], ['Add New Post', '#/post-new']] },
    { id: 'media', label: 'Media', icon: 'admin-media', href: '#/media', sub: [['Library', '#/media'], ['Add New Media File', '#/media?upload=1']] },
    { id: 'pages', label: 'Pages', icon: 'admin-page', href: '#/pages', sub: [['All Pages', '#/pages'], ['Add New Page', '#/page-new']] },
    { id: 'comments', label: 'Comments', icon: 'admin-comments', href: '#/comments' },
    { id: 'inquiries', label: 'Inquiries', icon: 'email-alt', href: '#/inquiries', bubble: true, sub: [['All Inquiries', '#/inquiries'], ['New', '#/inquiries?status=new'], ['Form & Notifications', '#/form-settings']] },
    'sep',
    { id: 'woocommerce', label: 'WooCommerce', icon: 'cart', href: '#/wc-home', sub: [['Home', '#/wc-home'], ['Orders', '#/orders'], ['Customers', '#/customers'], ['Settings', '#/wc-settings']] },
    { id: 'products', label: 'Products', icon: 'archive', href: '#/products', sub: [['All Products', '#/products'], ['Add New Product', '#/product/new'], ['Categories', '#/product-cats']] },
    { id: 'bricks', label: 'Bricks', icon: 'layout', href: '#/bricks-home', sub: [['Getting Started', '#/bricks-home'], ['Templates', '#/bricks-templates']] },
    { id: 'seo', label: 'Rank Math SEO', icon: 'chart-area', href: '#/seo' },
    'sep',
    { id: 'appearance', label: 'Appearance', icon: 'admin-appearance', href: '#/themes', sub: [['Themes', '#/themes'], ['Menus', '#/menus']] },
    { id: 'plugins', label: 'Plugins', icon: 'admin-plugins', href: '#/plugins' },
    { id: 'users', label: 'Users', icon: 'admin-users', href: '#/users', sub: [['All Users', '#/users'], ['Add New User', '#/user-new'], ['Profile', '#/profile']] },
    { id: 'tools', label: 'Tools', icon: 'admin-tools', href: '#/tools' },
    { id: 'settings', label: 'Settings', icon: 'admin-settings', href: '#/settings', sub: [['General', '#/settings'], ['Reading', '#/settings-reading'], ['Permalinks', '#/permalinks']] }
  ];
  var ROUTE_MENU = { dashboard: 'dashboard', updates: 'dashboard', posts: 'posts', 'post-new': 'posts', media: 'media', pages: 'pages', 'page-new': 'pages', page: 'pages', bricks: 'pages', comments: 'comments', inquiries: 'inquiries', inquiry: 'inquiries', 'form-settings': 'inquiries', 'wc-home': 'woocommerce', orders: 'woocommerce', customers: 'woocommerce', 'wc-settings': 'woocommerce', products: 'products', product: 'products', 'product-cats': 'products', 'bricks-home': 'bricks', 'bricks-templates': 'bricks', seo: 'seo', themes: 'appearance', menus: 'appearance', plugins: 'plugins', users: 'users', 'user-new': 'users', profile: 'users', tools: 'tools', settings: 'settings', 'settings-reading': 'settings', permalinks: 'settings' };
  var currentHref = '#/dashboard', currentMenu = 'dashboard';

  function chrome() {
    var n = newCount();
    var ab = '<ul class="ab-left">' +
      '<li class="ab-menu-toggle"><button class="ab-item" id="menu-toggle" aria-label="Menu">' + di('menu') + '</button></li>' +
      '<li><a class="ab-item ab-wp" href="#/dashboard" aria-label="About WordPress">' + di('wordpress') + '</a><div class="ab-sub"><a href="https://wordpress.org/about/" target="_blank" rel="noopener">About WordPress</a><a href="https://wordpress.org/documentation/" target="_blank" rel="noopener">Documentation</a><a href="https://wordpress.org/support/forums/" target="_blank" rel="noopener">Support</a></div></li>' +
      '<li><a class="ab-item" href="../preview/" target="_blank">' + di('admin-home') + '<span class="ab-label">' + esc(S.settings.title) + '</span></a><div class="ab-sub"><a href="../preview/" target="_blank">Visit Site</a><a href="#/products">Products</a><a href="#/inquiries">Trade Inquiries</a></div></li>' +
      '<li class="ab-hide-mobile"><a class="ab-item" href="#/updates">' + di('update') + '<span class="ab-label">2</span></a></li>' +
      '<li><a class="ab-item" href="#/inquiries?status=new" title="New trade inquiries">' + di('email-alt') + '<span class="ab-count' + (n ? ' has' : '') + '">' + n + '</span></a></li>' +
      '<li><a class="ab-item" href="#/product/new">' + di('plus') + '<span class="ab-label">New</span></a><div class="ab-sub"><a href="#/product/new">Product</a><a href="#/product/new?type=external">Partner product (link)</a><a href="#/page-new">Page</a><a href="#/post-new">Post</a><a href="#/media?upload=1">Media</a><a href="#/user-new">User</a></div></li>' +
      '<li class="ab-hide-mobile"><a class="ab-item" href="#/bricks/home">' + di('edit') + '<span class="ab-label">Edit with Bricks</span></a></li>' +
      '</ul><ul class="ab-right"><li><a class="ab-item" href="#/profile"><span class="ab-label">Howdy, ' + esc(S.settings.user) + '</span><span class="avatar">' + esc(S.settings.user.charAt(0)) + '</span></a><div class="ab-sub"><div class="ab-howdy-card"><span class="big">' + esc(S.settings.user.charAt(0)) + '</span><div><b>' + esc(S.settings.user) + '</b><br><a href="#/profile" style="padding:0">Edit Profile</a><a href="#" data-logout style="padding:0">Log Out</a></div></div></div></li></ul>';
    $('#wpadminbar').innerHTML = ab;

    var m = '';
    MENU.forEach(function (it) {
      if (it === 'sep') { m += '<li class="wp-menu-separator" aria-hidden="true"></li>'; return; }
      var cur = it.id === currentMenu, hasSub = !!it.sub;
      var cls = 'menu-top' + (cur ? (hasSub ? ' wp-has-current-submenu' : ' current') : '') + (hasSub ? ' wp-has-submenu' : '');
      var label = it.label + (it.bubble ? ' <span class="awaiting-mod count-' + n + '">' + n + '</span>' : '') + (it.id === 'plugins' ? ' <span class="update-plugins">2</span>' : '');
      m += '<li class="' + cls + '"><a class="menu-top" href="' + it.href + '"><div class="wp-menu-image">' + di(it.icon) + '</div><div class="wp-menu-name">' + label + '</div></a>';
      if (hasSub) {
        m += '<ul class="wp-submenu"><li class="wp-submenu-head">' + it.label + '</li>' + it.sub.map(function (s) { return '<li class="' + (s[1] === currentHref ? 'current' : '') + '"><a href="' + s[1] + '">' + s[0] + '</a></li>'; }).join('') + '</ul>';
      }
      m += '</li>';
    });
    m += '<li><button type="button" id="collapse-menu" aria-label="Collapse Main menu"><span class="collapse-button-icon">' + di('admin-collapse') + '</span><span class="collapse-button-label">Collapse Menu</span></button></li>';
    $('#adminmenu').innerHTML = m;
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (t.closest('#collapse-menu')) { document.body.classList.toggle('folded'); return; }
    if (t.closest('#menu-toggle')) { document.body.classList.toggle('menu-expanded'); return; }
    if (t.closest('[data-logout]')) { e.preventDefault(); toast('This is a demo, so you stay logged in'); return; }
    if (t.closest('#adminmenu a') && window.innerWidth <= 782) document.body.classList.remove('menu-expanded');
    var nd = t.closest('.notice-dismiss'); if (nd) { nd.parentNode.remove(); return; }
    var tb = t.closest('[data-toggle-box]');
    if (tb) { var id = tb.getAttribute('data-toggle-box'); S.ui.closed[id] = !S.ui.closed[id]; VV.save(S); var pb = document.getElementById(id); if (pb) pb.classList.toggle('closed'); return; }
    var smt = t.closest('.screen-meta-toggle');
    if (smt) { var tgt = document.getElementById(smt.getAttribute('aria-controls')); $$('#screen-meta .sm-panel').forEach(function (p) { p.hidden = p.id !== smt.getAttribute('aria-controls'); }); var open = !smt.classList.contains('open'); $$('.screen-meta-toggle').forEach(function (b) { b.classList.remove('open'); }); $('#screen-meta').classList.toggle('open', open); if (open) smt.classList.add('open'); return; }
  });

  function screenMeta(opts, help) {
    return '<div id="screen-meta">' +
      (opts ? '<div class="sm-panel" id="screen-options-wrap" hidden>' + opts + '</div>' : '') +
      '<div class="sm-panel" id="contextual-help-wrap" hidden><h5>Help</h5>' + (help || '<p>This screen works exactly like the real WordPress admin. Everything you change is saved in this browser so you can try it out freely.</p>') + '</div></div>' +
      '<div id="screen-meta-links">' + (opts ? '<button type="button" class="screen-meta-toggle" aria-controls="screen-options-wrap">Screen Options</button>' : '') + '<button type="button" class="screen-meta-toggle" aria-controls="contextual-help-wrap">Help</button></div>';
  }

  /* ======================= Router ======================= */
  var VIEWS = {};
  function parse() {
    var h = location.hash.replace(/^#\/?/, '') || 'dashboard';
    var i = h.indexOf('?'), path = i < 0 ? h : h.slice(0, i), q = {};
    if (i >= 0) new URLSearchParams(h.slice(i + 1)).forEach(function (v, k) { q[k] = v; });
    var parts = path.split('/');
    return { name: parts[0], arg: parts[1], q: q, href: '#/' + h };
  }
  function route() {
    var r = parse();
    var v = VIEWS[r.name] || VIEWS.generic;
    currentMenu = ROUTE_MENU[r.name] || 'dashboard';
    currentHref = r.href.split('&')[0];
    if (r.name === 'product' && r.arg === 'new') currentHref = '#/product/new';
    if (r.name !== 'bricks' && BX) closeBricks(true);
    root.onclick = null;
    chrome();
    var title = v(r.arg, r.q, r) || 'Dashboard';
    document.title = title + ' ‹ ' + S.settings.title + ' — WordPress';
    window.scrollTo(0, 0);
    guide();
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('storage', function (e) {
    if (e.key !== VV.KEY) return;
    var before = S.inquiries.length;
    S = VV.load(); ensureUI();
    if (S.inquiries.length > before) toast('New trade inquiry received from the website');
    if (!BX) route(); else chrome();
  });

  /* ======================= Dashboard ======================= */
  VIEWS.dashboard = function () {
    var hid = S.ui.hidden;
    var pubP = S.products.filter(function (p) { return p.status === 'publish'; }).length;
    var pubPages = S.pages.filter(function (p) { return p.status === 'publish'; }).length;
    var inq = S.inquiries.filter(function (i) { return !i.trash; });
    var n = newCount();
    var widgets = [['dash-welcome', 'Welcome'], ['dash-glance', 'At a Glance'], ['dash-inquiries', 'Trade Inquiries'], ['dash-activity', 'Activity'], ['dash-search', 'Google Search Performance'], ['dash-draft', 'Quick Draft'], ['dash-health', 'Site Health Status']];
    var opts = '<h5>Screen elements</h5><p style="margin:0 0 6px">Some screen elements can be shown or hidden by using the checkboxes.</p>' + widgets.map(function (w) { return '<label><input type="checkbox" data-widget="' + w[0] + '"' + (hid[w[0]] ? '' : ' checked') + '>' + w[1] + '</label>'; }).join('');

    var welcome = S.ui.welcome && !hid['dash-welcome'] ? '<div class="welcome-panel" id="welcome-panel"><div class="welcome-panel-header"><button class="welcome-panel-close" data-close-welcome>Dismiss</button><h2>Welcome to your Verde Virtus dashboard</h2><p>Everything for your B2B website in one place: products, trade inquiries, pages and SEO. <a href="../preview/" target="_blank">View your site</a></p></div>' +
      '<div class="welcome-panel-column-container">' +
      '<div class="welcome-panel-column"><div class="welcome-panel-icon">' + di('archive') + '</div><div><h3>Manage your products</h3><p>Add matcha, granola and straws, change prices and photos, or paste a partner link for bar equipment.</p><a href="#/products">Go to products</a></div></div>' +
      '<div class="welcome-panel-column"><div class="welcome-panel-icon">' + di('email-alt') + '</div><div><h3>Answer trade inquiries</h3><p>Every request from cafés, hotels and restaurants lands here and in your email inbox.</p><a href="#/inquiries">' + (n ? n + ' new inquir' + (n > 1 ? 'ies' : 'y') + ' waiting' : 'View inquiries') + '</a></div></div>' +
      '<div class="welcome-panel-column"><div class="welcome-panel-icon">' + di('layout') + '</div><div><h3>Edit pages visually</h3><p>Change any text, image or section on your website with Bricks. Drag, click and type.</p><a href="#/bricks/home">Edit the homepage</a></div></div>' +
      '</div></div>' : '';

    var glance = box('dash-glance', 'At a Glance', '<ul><li><a href="#/products">' + di('archive') + pubP + ' Products</a></li><li><a href="#/pages">' + di('admin-page') + pubPages + ' Pages</a></li><li><a href="#/inquiries">' + di('email-alt') + inq.length + ' Trade Inquiries</a></li><li><a href="#/posts">' + di('admin-post') + S.posts.filter(function (p) { return p.status === 'publish'; }).length + ' Post</a></li><li><a href="#/users">' + di('admin-users') + S.users.filter(function (u) { return u.role === 'Trade customer'; }).length + ' Trade customers</a></li><li><a href="#/product-cats">' + di('category') + S.cats.length + ' Categories</a></li></ul><p class="site-meta">WordPress running <a href="#/themes">Bricks</a> theme. Search engines are <b>allowed</b> to index this site.</p>');
    var inqW = box('dash-inquiries', 'Trade Inquiries' + (n ? ' <span class="awaiting-mod">' + n + '</span>' : ''), '<ul class="dash-list">' + inq.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 5).map(function (i) {
      return '<li><div class="dl-main"><a href="#/inquiry/' + i.id + '">' + esc(i.business) + '</a> <span class="status-badge ' + i.status + '">' + statusLabel(i.status) + '</span><div class="dl-sub">' + esc(i.name) + ' · ' + esc(i.type) + ', ' + esc(i.city) + ' · ' + i.items.length + ' product' + (i.items.length > 1 ? 's' : '') + '</div></div><span class="dl-date">' + ago(i.date) + '</span></li>';
    }).join('') + '</ul><div class="dash-foot"><a href="#/inquiries">View all</a><a href="#/inquiries?status=new">New (' + n + ')</a><a href="#/form-settings">Email settings</a></div>');
    var act = box('dash-activity', 'Activity', '<div class="activity-block"><h3>Recently Published</h3><ul>' + S.products.filter(function (p) { return p.status === 'publish'; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 4).map(function (p) { return '<li><span>' + short(p.date) + '</span><a href="#/product/' + p.id + '">' + esc(p.name) + '</a></li>'; }).join('') + '</ul><h3>Recent changes</h3><ul>' + S.activity.slice(0, 6).map(function (a) { return '<li><span>' + ago(a.date) + '</span><div>' + a.t + '</div></li>'; }).join('') + '</ul></div>');
    var bars = [32, 41, 38, 52, 47, 60, 58, 71, 66, 80, 77, 92];
    var search = box('dash-search', 'Google Search Performance', '<div class="stat-row"><div class="stat"><b>2,418</b><span>Impressions</span><em>+38%</em></div><div class="stat"><b>186</b><span>Clicks</span><em>+24%</em></div><div class="stat"><b>8.3</b><span>Avg. position</span><em>+2.1</em></div></div><div class="spark">' + bars.map(function (b) { return '<i style="height:' + b + '%"></i>'; }).join('') + '</div><div class="spark-l"><span>12 weeks ago</span><span>This week</span></div><p style="margin:10px 0 0;color:#646970">Top searches: <b>wholesale matcha croatia</b>, <b>matcha veleprodaja</b>, <b>rice straws dubrovnik</b>. <i>(Sample data. This connects to Google Search Console once the site is live.)</i></p>');
    var draft = box('dash-draft', 'Quick Draft', '<form class="quick-draft" id="quick-draft"><label for="qd-title" style="display:block;margin-bottom:4px">Title</label><input type="text" id="qd-title" autocomplete="off"><label for="qd-content" style="display:block;margin-bottom:4px">Content</label><textarea id="qd-content" rows="3" placeholder="What’s on your mind?"></textarea><button class="button button-primary">Save Draft</button></form><div class="activity-block" style="margin-top:14px"><h3>Your Recent Drafts</h3><ul>' + S.posts.filter(function (p) { return p.status === 'draft'; }).slice(0, 3).map(function (p) { return '<li><span>' + short(p.date) + '</span><a href="#/posts">' + esc(p.title) + '</a></li>'; }).join('') + '</ul></div>');
    var health = box('dash-health', 'Site Health Status', '<div class="health-circle"><span class="ring"></span><div><b>Good</b><p style="margin:4px 0 0">Your site’s health is looking good. Daily backups, security and caching are all active.</p></div></div>');

    var map = { 'dash-glance': glance, 'dash-inquiries': inqW, 'dash-activity': act, 'dash-search': search, 'dash-draft': draft, 'dash-health': health };
    function col(ids) { return ids.filter(function (i) { return !hid[i]; }).map(function (i) { return map[i]; }).join(''); }
    root.innerHTML = screenMeta(opts, '<p>Your dashboard shows a summary of your website. Use Screen Options to show or hide boxes, and the arrows to collapse them.</p>') +
      '<div class="wrap"><h1>Dashboard</h1>' + takeFlash() + welcome +
      '<div id="dashboard-widgets"><div class="col">' + col(['dash-glance', 'dash-inquiries', 'dash-activity']) + '</div><div class="col">' + col(['dash-search', 'dash-draft', 'dash-health']) + '</div></div></div>';

    $$('[data-widget]').forEach(function (c) { c.onchange = function () { S.ui.hidden[c.getAttribute('data-widget')] = !c.checked; if (c.getAttribute('data-widget') === 'dash-welcome' && c.checked) S.ui.welcome = true; VV.save(S); VIEWS.dashboard(); $('#screen-meta').classList.add('open'); $('#screen-options-wrap').hidden = false; $('.screen-meta-toggle').classList.add('open'); }; });
    var cw = $('[data-close-welcome]'); if (cw) cw.onclick = function () { S.ui.welcome = false; S.ui.hidden['dash-welcome'] = true; VV.save(S); VIEWS.dashboard(); };
    $('#quick-draft') && ($('#quick-draft').onsubmit = function (e) {
      e.preventDefault(); var t = $('#qd-title').value.trim(); if (!t) { $('#qd-title').focus(); return; }
      S.posts.unshift({ id: S.nextId.post++, title: t, status: 'draft', date: now(), cat: 'News', content: $('#qd-content').value }); log('Draft <b>' + esc(t) + '</b> saved'); save(); flash = ['success', 'Draft saved. <a href="#/posts">Edit draft</a>']; VIEWS.dashboard();
    });
    return 'Dashboard';
  };

  VIEWS.updates = function () {
    root.innerHTML = '<div class="wrap"><h1>WordPress Updates</h1>' + takeFlash() + '<p>Last checked on ' + fmt(now(), true) + '. <a href="#/updates">Check again.</a></p><h2>You have the latest version of WordPress.</h2><p>Future security updates will be applied automatically.</p><h2>Plugins</h2><p>The following plugins have new versions available. Check the ones you want to update and then click “Update Plugins”.</p>' +
      '<table class="wp-list-table widefat striped plugins"><thead><tr><td class="check-column"><input type="checkbox" checked></td><th>Select All</th></tr></thead><tbody><tr><td class="check-column"><input type="checkbox" checked></td><td><b>WooCommerce</b><br>You have version 10.4 installed. Update to 10.4.1. Compatibility with WordPress: 100% (according to its author)</td></tr><tr><td class="check-column"><input type="checkbox" checked></td><td><b>Rank Math SEO</b><br>You have version 1.0 installed. Update to 1.0.1.</td></tr></tbody></table><p><button class="button" id="do-update">Update Plugins</button></p></div>';
    $('#do-update').onclick = function () { this.textContent = 'Updating…'; this.disabled = true; setTimeout(function () { flash = ['success', 'Plugins updated successfully.']; VIEWS.updates(); }, 900); };
    return 'WordPress Updates';
  };

  /* ======================= Products ======================= */
  function stockHtml(p) {
    if (p.type === 'external') return '<span class="status-badge external">Partner link</span>';
    var l = { instock: 'In stock', outofstock: 'Out of stock', onbackorder: 'On backorder' }[p.stock];
    return '<mark class="' + p.stock + '">' + l + '</mark>' + (p.manage && p.stock === 'instock' && p.qty !== '' ? ' (' + p.qty + ')' : '');
  }
  function priceHtml(p) {
    if (!p.price) return '<span style="color:#646970">On request</span>';
    if (p.sale) return '<del>' + money(p.price) + '</del> <ins style="text-decoration:none">' + money(p.sale) + '</ins>';
    return money(p.price);
  }
  VIEWS.products = function (arg, q) {
    var status = q.post_status || 'all';
    var base = S.products.filter(function (p) { return status === 'all' ? p.status !== 'trash' : p.status === status; });
    var list = base.filter(function (p) {
      if (q.product_cat && p.cat !== q.product_cat) return false;
      if (q.product_type && p.type !== q.product_type) return false;
      if (q.stock_status && (p.type === 'external' || p.stock !== q.stock_status)) return false;
      if (q.s) { var s = q.s.toLowerCase(); if ((p.name + ' ' + p.sku + ' ' + p.short).toLowerCase().indexOf(s) < 0) return false; }
      return true;
    });
    var ob = q.orderby || 'date', od = q.order || (ob === 'date' ? 'desc' : 'asc');
    list.sort(function (a, b) {
      var x, y;
      if (ob === 'name') { x = a.name.toLowerCase(); y = b.name.toLowerCase(); }
      else if (ob === 'price') { x = +a.price || 0; y = +b.price || 0; }
      else if (ob === 'sku') { x = a.sku; y = b.sku; }
      else { x = a.date + ('000' + a.id).slice(-4); y = b.date + ('000' + b.id).slice(-4); }
      return (x < y ? -1 : x > y ? 1 : 0) * (od === 'asc' ? 1 : -1);
    });
    var c = { all: 0, publish: 0, draft: 0, trash: 0 };
    S.products.forEach(function (p) { c[p.status] = (c[p.status] || 0) + 1; if (p.status !== 'trash') c.all++; });
    function sub(k, l) { if (k !== 'all' && !c[k]) return ''; return '<li><a href="#/products' + qs({ post_status: k === 'all' ? '' : k }) + '"' + (status === k ? ' class="current"' : '') + '>' + l + ' <span class="count">(' + c[k] + ')</span></a></li>'; }
    var subs = [sub('all', 'All'), sub('publish', 'Published'), sub('draft', 'Drafts'), sub('trash', 'Trash')].filter(Boolean).join(' | ');
    function sortTh(key, label, cls) {
      var active = ob === key, nextOrder = active && od === 'asc' ? 'desc' : 'asc';
      var arrow = active ? (od === 'asc' ? 'arrow-up' : 'arrow-down') : 'sort';
      return '<th class="' + cls + ' sortable"><a href="#/products' + qs(Object.assign({}, q, { orderby: key, order: nextOrder })) + '"><span>' + label + '</span><span class="dashicons dashicons-' + arrow + '" style="font-size:16px;width:16px;height:16px;color:#a7aaad;margin-left:4px"></span></a></th>';
    }
    var trash = status === 'trash';
    var bulk = '<select id="bulk-action"><option value="">Bulk actions</option>' + (trash ? '<option value="restore">Restore</option><option value="delete">Delete permanently</option>' : '<option value="publish">Set to Published</option><option value="draft">Set to Draft</option><option value="trash">Move to Trash</option>') + '</select><button class="button" id="bulk-apply">Apply</button>';
    var filters = '<select id="f-cat"><option value="">Select a category</option>' + S.cats.map(function (k) { return '<option value="' + k.id + '"' + (q.product_cat === k.id ? ' selected' : '') + '>' + esc(k.name) + ' (' + S.products.filter(function (p) { return p.cat === k.id && p.status !== 'trash'; }).length + ')</option>'; }).join('') + '</select>' +
      '<select id="f-type"><option value="">Filter by product type</option><option value="simple"' + (q.product_type === 'simple' ? ' selected' : '') + '>Simple product</option><option value="external"' + (q.product_type === 'external' ? ' selected' : '') + '>External/Affiliate product</option></select>' +
      '<select id="f-stock"><option value="">Filter by stock status</option><option value="instock"' + (q.stock_status === 'instock' ? ' selected' : '') + '>In stock</option><option value="onbackorder"' + (q.stock_status === 'onbackorder' ? ' selected' : '') + '>On backorder</option><option value="outofstock"' + (q.stock_status === 'outofstock' ? ' selected' : '') + '>Out of stock</option></select><button class="button" id="f-apply">Filter</button>';
    var head = '<tr><td class="check-column"><input type="checkbox" class="cb-all"></td><th class="column-thumb"><span class="dashicons dashicons-format-image" style="color:#646970"></span></th>' + sortTh('name', 'Name', 'column-name column-primary') + sortTh('sku', 'SKU', 'column-sku hide-mobile') + '<th class="column-is_in_stock hide-mobile">Stock</th>' + sortTh('price', 'Price', 'column-price') + '<th class="column-product_cat hide-mobile">Categories</th><th class="column-featured hide-mobile"><span class="dashicons dashicons-star-filled" style="color:#646970" title="Featured"></span></th>' + sortTh('date', 'Date', 'column-date hide-mobile') + '</tr>';
    var rows = list.map(function (p) {
      var k = VV.cat(S, p.cat);
      var states = (p.status === 'draft' ? ' — <span class="post-state">Draft</span>' : '') + (p.type === 'external' ? '<span class="type-ext">Espresso Coffee Shop</span>' : '');
      var actions = trash
        ? '<span class="untrash"><a href="#" data-act="restore" data-id="' + p.id + '">Restore</a> | </span><span class="delete"><a href="#" data-act="delete" data-id="' + p.id + '">Delete Permanently</a></span>'
        : '<span class="id">ID: ' + p.id + ' | </span><span class="edit"><a href="#/product/' + p.id + '">Edit</a> | </span><span class="inline"><a href="#" data-act="quick" data-id="' + p.id + '">Quick&nbsp;Edit</a> | </span><span class="trash"><a href="#" data-act="trash" data-id="' + p.id + '">Trash</a> | </span><span class="view"><a href="../preview/#cat-' + p.cat + '" target="_blank">' + (p.status === 'draft' ? 'Preview' : 'View') + '</a> | </span><span class="duplicate"><a href="#" data-act="dup" data-id="' + p.id + '">Duplicate</a></span>';
      return '<tr data-row="' + p.id + '"><th class="check-column"><input type="checkbox" class="cb" value="' + p.id + '"></th><td class="column-thumb">' + (p.img ? '<a href="#/product/' + p.id + '"><img src="' + esc(p.img) + '" alt=""></a>' : '') + '</td>' +
        '<td class="column-name column-primary"><strong><a class="row-title" href="#/product/' + p.id + '">' + esc(p.name) + '</a>' + states + '</strong><div class="row-actions">' + actions + '</div></td>' +
        '<td class="column-sku hide-mobile">' + (esc(p.sku) || '<span style="color:#a7aaad">–</span>') + '</td><td class="column-is_in_stock hide-mobile">' + stockHtml(p) + '</td><td class="column-price">' + priceHtml(p) + '</td>' +
        '<td class="column-product_cat hide-mobile"><a href="#/products' + qs({ product_cat: p.cat }) + '">' + esc(k.name) + '</a></td>' +
        '<td class="column-featured hide-mobile"><button class="wc-featured' + (p.featured ? ' is-featured' : '') + '" data-act="feat" data-id="' + p.id + '" title="Toggle featured">' + di(p.featured ? 'star-filled' : 'star-empty') + '</button></td>' +
        '<td class="column-date hide-mobile">' + (p.status === 'publish' ? 'Published' : p.status === 'draft' ? 'Last Modified' : 'Trashed') + '<br>' + slash(p.date.length > 10 ? p.date : p.date + 'T10:00') + '</td></tr>';
    }).join('') || '<tr class="no-items"><td colspan="9">No products found' + (trash ? ' in Trash' : '') + '.</td></tr>';

    root.innerHTML = screenMeta(null, '<p>Click a product name to edit it. Hover a row to see quick actions like Quick Edit, Trash and Duplicate. Partner products (marked “Espresso Coffee Shop”) link to the partner’s website.</p>') +
      '<div class="wrap"><h1 class="wp-heading-inline">Products</h1> <a href="#/product/new" class="page-title-action">Add New Product</a> <a href="#/product/new?type=external" class="page-title-action hide-sm">Add Partner Product</a> <a href="#" class="page-title-action hide-sm" data-act="export">Export</a>' + (q.s ? '<span class="subtitle">Search results for: <strong>' + esc(q.s) + '</strong></span>' : '') + '<hr class="wp-header-end">' + takeFlash() +
      '<ul class="subsubsub">' + subs + '</ul><form class="search-box" id="p-search"><input type="search" id="p-s" value="' + esc(q.s || '') + '" placeholder=""><button class="button">Search products</button></form>' +
      '<div class="tablenav top"><div class="actions bulkactions">' + bulk + '</div><div class="actions">' + filters + '</div>' + (trash && c.trash ? '<div class="actions"><button class="button" data-act="empty-trash">Empty Trash</button></div>' : '') + '<div class="tablenav-pages"><span class="displaying-num">' + list.length + ' item' + (list.length === 1 ? '' : 's') + '</span></div></div>' +
      '<table class="wp-list-table widefat fixed striped posts"><thead>' + head + '</thead><tbody id="the-list">' + rows + '</tbody><tfoot>' + head.replace('cb-all', 'cb-all2') + '</tfoot></table>' +
      '<div class="tablenav bottom"><div class="tablenav-pages"><span class="displaying-num">' + list.length + ' item' + (list.length === 1 ? '' : 's') + '</span></div></div></div>';

    function rerender() { VIEWS.products(arg, q); }
    $('#p-search').onsubmit = function (e) { e.preventDefault(); go('#/products' + qs(Object.assign({}, q, { s: $('#p-s').value.trim() }))); };
    $('#f-apply').onclick = function () { go('#/products' + qs({ post_status: q.post_status, s: q.s, product_cat: $('#f-cat').value, product_type: $('#f-type').value, stock_status: $('#f-stock').value })); };
    $$('.cb-all,.cb-all2').forEach(function (a) { a.onchange = function () { $$('.cb').forEach(function (c) { c.checked = a.checked; }); }; });
    $('#bulk-apply').onclick = function () {
      var act = $('#bulk-action').value, ids = $$('.cb:checked').map(function (c) { return +c.value; });
      if (!act || !ids.length) return;
      ids.forEach(function (id) {
        var p = VV.product(S, id);
        if (act === 'delete') S.products = S.products.filter(function (x) { return x.id !== id; });
        else if (act === 'restore') p.status = p.prev || 'draft';
        else if (act === 'trash') { p.prev = p.status; p.status = 'trash'; }
        else p.status = act;
      });
      var msg = { publish: 'published', draft: 'set to draft', trash: 'moved to the Trash', restore: 'restored from the Trash', delete: 'permanently deleted' }[act];
      flash = ['success', ids.length + ' product' + (ids.length > 1 ? 's' : '') + ' ' + msg + '.']; log(ids.length + ' product(s) ' + msg); save(); rerender();
    };
    root.onclick = function (e) {
      var a = e.target.closest('[data-act]'); if (!a || !root.contains(a)) return;
      var act = a.getAttribute('data-act'), id = +a.getAttribute('data-id'), p = VV.product(S, id);
      e.preventDefault();
      if (act === 'trash') { p.prev = p.status; p.status = 'trash'; flash = ['success', '1 product moved to the Trash. <a href="#" data-act="undo" data-id="' + id + '">Undo</a>']; log('Product <b>' + esc(p.name) + '</b> moved to Trash'); save(); rerender(); }
      else if (act === 'undo' || act === 'restore') { p.status = p.prev || 'draft'; flash = ['success', '1 product restored from the Trash.']; save(); rerender(); }
      else if (act === 'delete') { S.products = S.products.filter(function (x) { return x.id !== id; }); flash = ['success', '1 product permanently deleted.']; save(); rerender(); }
      else if (act === 'empty-trash') { S.products = S.products.filter(function (x) { return x.status !== 'trash'; }); flash = ['success', 'Trash emptied.']; save(); rerender(); }
      else if (act === 'feat') { p.featured = !p.featured; save(); rerender(); }
      else if (act === 'dup') { var d = clone(p); d.id = S.nextId.product++; d.name = p.name + ' (Copy)'; d.status = 'draft'; d.date = now(); d.sku = ''; S.products.push(d); log('Product <b>' + esc(p.name) + '</b> duplicated'); save(); go('#/product/' + d.id); flash = ['success', 'Product duplicated. You are now editing the copy (saved as a draft).']; }
      else if (act === 'quick') quickEdit(p);
      else if (act === 'export') exportCSV('products.csv', [['ID', 'Type', 'SKU', 'Name', 'Published', 'Category', 'Regular price', 'Stock status', 'MOQ', 'External URL']].concat(S.products.filter(function (x) { return x.status !== 'trash'; }).map(function (x) { return [x.id, x.type, x.sku, x.name, x.status === 'publish' ? 1 : 0, VV.cat(S, x.cat).name, x.price, x.stock, x.moq, x.url]; })));
    };
    function quickEdit(p) {
      var tr = $('[data-row="' + p.id + '"]');
      var ext = p.type === 'external';
      var row = document.createElement('tr'); row.className = 'quick-edit-row';
      row.innerHTML = '<td colspan="9"><div class="inline-edit-wrapper"><p class="inline-edit-legend">Quick Edit</p>' +
        '<label><span>Title</span><input type="text" id="qe-name" value="' + esc(p.name) + '"></label>' +
        '<label><span>SKU</span><input type="text" id="qe-sku" value="' + esc(p.sku) + '"></label>' +
        '<label><span>Price (€)</span><input type="text" id="qe-price" value="' + esc(p.price) + '" placeholder="Empty = on request"></label>' +
        '<label><span>Category</span><select id="qe-cat">' + S.cats.map(function (k) { return '<option value="' + k.id + '"' + (k.id === p.cat ? ' selected' : '') + '>' + esc(k.name) + '</option>'; }).join('') + '</select></label>' +
        '<label><span>Status</span><select id="qe-status"><option value="publish"' + (p.status === 'publish' ? ' selected' : '') + '>Published</option><option value="draft"' + (p.status === 'draft' ? ' selected' : '') + '>Draft</option></select></label>' +
        (ext ? '<label><span>Partner URL</span><input type="url" id="qe-url" value="' + esc(p.url) + '"></label>' : '<label><span>In stock?</span><select id="qe-stock"><option value="instock"' + (p.stock === 'instock' ? ' selected' : '') + '>In stock</option><option value="outofstock"' + (p.stock === 'outofstock' ? ' selected' : '') + '>Out of stock</option><option value="onbackorder"' + (p.stock === 'onbackorder' ? ' selected' : '') + '>On backorder</option></select></label>') +
        '<div class="inline-edit-save"><button class="button button-primary" id="qe-save">Update</button><button class="button" id="qe-cancel">Cancel</button></div></div></td>';
      tr.style.display = 'none'; tr.parentNode.insertBefore(row, tr.nextSibling);
      $('#qe-name').focus();
      $('#qe-cancel').onclick = function () { row.remove(); tr.style.display = ''; };
      $('#qe-save').onclick = function () {
        p.name = $('#qe-name').value.trim() || p.name; p.sku = $('#qe-sku').value.trim(); p.price = $('#qe-price').value.trim().replace(',', '.'); p.cat = $('#qe-cat').value; p.status = $('#qe-status').value;
        if (ext) p.url = $('#qe-url').value.trim(); else p.stock = $('#qe-stock').value;
        log('Product <b>' + esc(p.name) + '</b> updated (Quick Edit)'); save(); rerender(); toast('Product updated');
      };
    }
    return 'Products';
  };

  function exportCSV(name, rows) {
    var csv = rows.map(function (r) { return r.map(function (v) { v = String(v == null ? '' : v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(','); }).join('\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv' })); a.download = name; document.body.appendChild(a); a.click(); a.remove();
    toast('Exported ' + (rows.length - 1) + ' rows to ' + name);
  }

  /* ---------- Product editor ---------- */
  VIEWS.product = function (arg, q) {
    var isNew = arg === 'new';
    var src = isNew ? null : VV.product(S, arg);
    if (!isNew && !src) { root.innerHTML = '<div class="wrap"><h1>Product not found</h1><p>This product may have been deleted. <a href="#/products">Back to products</a></p></div>'; return 'Not found'; }
    var P = isNew ? { id: 0, name: '', cat: q.type === 'external' ? 'equipment' : 'matcha', type: q.type === 'external' ? 'external' : 'simple', status: 'draft', featured: false, sku: '', price: '', sale: '', stock: 'instock', qty: '', manage: false, moq: '', packs: '', lead: '2–3 working days', url: q.type === 'external' ? VV.PARTNER : '', btn: q.type === 'external' ? 'Buy at Espresso Coffee Shop' : '', short: '', desc: '', img: '', tags: '', date: now(), seoTitle: '', seoDesc: '', focus: '', upsells: [] } : clone(src);
    P.upsells = P.upsells || [];
    var tab = 'general', htmlMode = false;

    function field(id, label, input, desc, cls) { return '<p class="form-field ' + (cls || '') + '"><label for="' + id + '">' + label + '</label>' + input + (desc ? '<span class="description">' + desc + '</span>' : '') + '</p>'; }
    function inp(id, val, type, ph) { return '<input type="' + (type || 'text') + '" id="' + id + '" data-f="' + id.replace('_', '') + '" value="' + esc(val) + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : '') + '>'; }

    function render() {
      var ext = P.type === 'external';
      var head = isNew ? 'Add new product' : 'Edit product';
      var permalink = 'https://verdevirtus.hr/product/' + (slugify(P.name) || '…') + '/';
      var tabs = [['general', 'General', 'admin-tools'], ['inventory', 'Inventory', 'clipboard'], ['wholesale', 'Wholesale (B2B)', 'groups', ext], ['shipping', 'Shipping', 'car', ext], ['linked', 'Linked Products', 'admin-links'], ['advanced', 'Advanced', 'admin-generic']];
      if (ext && (tab === 'wholesale' || tab === 'shipping')) tab = 'general';
      var catOpts = S.cats.map(function (k) { return '<li><label><input type="radio" name="pcat" value="' + k.id + '"' + (k.id === P.cat ? ' checked' : '') + '> ' + esc(k.name) + '</label></li>'; }).join('');
      var tagList = (P.tags || '').split(',').map(function (t) { return t.trim(); }).filter(Boolean);

      var general = '<div class="wc-panel-pane' + (tab === 'general' ? ' active' : '') + '" data-pane="general"><div class="options_group">' +
        (ext ? field('_product_url', 'Product URL', inp('_url', P.url, 'url', 'https://'), '<span class="woocommerce-help-tip" title="The partner page customers are sent to."></span>') + field('_button_text', 'Button text', inp('_btn', P.btn, 'text', 'Buy product')) : '') +
        field('_regular_price', 'Regular price (€)', inp('_price', P.price, 'text', ext ? '' : 'Leave empty for “Price on request”')) +
        (ext ? '' : field('_sale_price', 'Sale price (€)', inp('_sale', P.sale), '<a href="#" onclick="return false">Schedule</a>')) +
        '</div>' + (ext ? '<div class="ext-note"><b>Partner product.</b> This item shows on your site with a <b>“' + esc(P.btn || 'Buy product') + '”</b> button. Customers buy it on Espresso Coffee Shop. Payment, stock and delivery are handled by the partner.</div>' : '') +
        '<div class="options_group">' + field('_tax_status', 'Tax status', '<select id="_tax"><option>Taxable</option><option>Shipping only</option><option>None</option></select>') + field('_tax_class', 'Tax class', '<select><option>Standard (PDV 25%)</option><option>Reduced rate (PDV 13%)</option><option>Reduced rate (PDV 5%)</option></select>') + '</div></div>';
      var inventory = '<div class="wc-panel-pane' + (tab === 'inventory' ? ' active' : '') + '" data-pane="inventory"><div class="options_group">' + field('_sku', 'SKU', inp('_sku', P.sku), '<span class="woocommerce-help-tip" title="Stock keeping unit"></span>') + '</div>' +
        (ext ? '' : '<div class="options_group">' + field('_manage_stock', 'Stock management', '<label style="display:flex;gap:6px;align-items:center;width:auto;padding:0"><input type="checkbox" id="_manage"' + (P.manage ? ' checked' : '') + '> Track stock quantity for this product</label>') +
          field('_stock', 'Quantity', inp('_qty', P.qty, 'number'), '', P.manage ? '' : 'hidden') +
          field('_stock_status', 'Stock status', '<select id="_stock"><option value="instock"' + (P.stock === 'instock' ? ' selected' : '') + '>In stock</option><option value="outofstock"' + (P.stock === 'outofstock' ? ' selected' : '') + '>Out of stock</option><option value="onbackorder"' + (P.stock === 'onbackorder' ? ' selected' : '') + '>On backorder / Made to order</option></select>') + '</div>') + '</div>';
      var wholesale = '<div class="wc-panel-pane' + (tab === 'wholesale' ? ' active' : '') + '" data-pane="wholesale"><div class="options_group">' +
        field('_moq', 'Minimum order', inp('_moq', P.moq, 'text', 'e.g. 2 kg or 5 boxes'), 'Shown on the product card') +
        field('_packs', 'Pack sizes', inp('_packs', P.packs, 'text', 'e.g. 100 g, 500 g, 1 kg')) +
        field('_lead', 'Lead time', inp('_lead', P.lead, 'text', 'e.g. 2–3 working days')) +
        '</div><div class="options_group">' + field('_quote', 'Quote list', '<label style="display:flex;gap:6px;align-items:center;width:auto;padding:0"><input type="checkbox" checked disabled> Show “Add to quote list” button</label>') +
        '<p style="margin:4px 12px 10px;color:#646970">Public price display is set in <a href="#/wc-settings?tab=products">WooCommerce › Settings › Products</a>. It is currently <b>' + (S.settings.showPrices ? 'showing prices' : 'hiding prices (“Trade price on request”)') + '</b>.</p></div></div>';
      var shipping = '<div class="wc-panel-pane' + (tab === 'shipping' ? ' active' : '') + '" data-pane="shipping"><div class="options_group">' + field('_weight', 'Weight (kg)', '<input type="text" placeholder="0">') + field('_dims', 'Dimensions (cm)', '<input type="text" placeholder="Length × Width × Height">') + '</div><div class="options_group">' + field('_ship_class', 'Shipping class', '<select><option>No shipping class</option><option>Pallet</option><option>Parcel</option></select>') + '</div></div>';
      var linked = '<div class="wc-panel-pane' + (tab === 'linked' ? ' active' : '') + '" data-pane="linked"><div class="options_group">' +
        field('_upsells', 'Upsells', '<select id="_upsells" multiple size="6" style="height:auto">' + S.products.filter(function (x) { return x.id !== P.id && x.status !== 'trash'; }).map(function (x) { return '<option value="' + x.id + '"' + (P.upsells.indexOf(x.id) > -1 ? ' selected' : '') + '>' + esc(x.name) + '</option>'; }).join('') + '</select>', 'Suggested in the quote list (“Often ordered together”). Hold Ctrl / ⌘ to pick several.') + '</div></div>';
      var advanced = '<div class="wc-panel-pane' + (tab === 'advanced' ? ' active' : '') + '" data-pane="advanced"><div class="options_group">' + field('_purchase_note', 'Purchase note', '<textarea placeholder="Optional note to send the customer"></textarea>') + '</div><div class="options_group">' + field('_menu_order', 'Menu order', '<input type="number" value="0">') + '</div></div>';

      var seo = seoBox();
      var catalogVis = '<div class="misc-pub-section">' + di('visibility') + 'Catalog visibility: <b>Shop and search results</b></div><div class="misc-pub-section"><label style="display:flex;align-items:center;gap:4px"><input type="checkbox" id="_featured"' + (P.featured ? ' checked' : '') + '> This is a featured product (Best seller tag)</label></div>';

      root.innerHTML = '<div class="wrap"><h1 class="wp-heading-inline">' + head + '</h1> <a href="#/product/new" class="page-title-action">Add New Product</a><hr class="wp-header-end">' + takeFlash() +
        '<div id="poststuff"><div class="columns-2"><div id="post-body-content">' +
        '<div id="titlediv"><input type="text" id="title" value="' + esc(P.name) + '" placeholder="Product name" autocomplete="off" spellcheck="true"><div id="edit-slug-box"><strong>Permalink:</strong> <span id="sample-permalink"><a href="../preview/#cat-' + P.cat + '" target="_blank">' + esc(permalink) + '</a></span></div></div>' +
        '<div class="wp-editor-wrap ' + (htmlMode ? 'html-active' : 'tmce-active') + '"><div class="wp-editor-tools"><div class="wp-media-buttons"><button type="button" class="button" id="add-media">' + di('admin-media') + 'Add Media</button></div><div class="wp-editor-tabs"><button type="button" class="wp-switch-editor switch-tmce' + (htmlMode ? '' : ' active') + '" data-mode="visual">Visual</button><button type="button" class="wp-switch-editor switch-html' + (htmlMode ? ' active' : '') + '" data-mode="text">Code</button></div></div>' +
        '<div class="wp-editor-container">' + (htmlMode ? '<textarea class="wp-editor-area text-mode" id="desc-html" rows="12">' + esc(P.desc) + '</textarea>' :
          '<div class="mce-toolbar"><select class="mce-format" id="mce-format"><option value="p">Paragraph</option><option value="h2">Heading 2</option><option value="h3">Heading 3</option></select>' + [['bold', 'editor-bold'], ['italic', 'editor-italic'], ['insertUnorderedList', 'editor-ul'], ['insertOrderedList', 'editor-ol'], ['formatBlock:blockquote', 'editor-quote'], ['justifyLeft', 'editor-alignleft'], ['justifyCenter', 'editor-aligncenter'], ['justifyRight', 'editor-alignright'], ['createLink', 'admin-links'], ['unlink', 'editor-unlink'], ['undo', 'undo'], ['redo', 'redo']].map(function (b) { return '<button type="button" class="mce-btn" data-cmd="' + b[0] + '" title="' + b[0] + '">' + di(b[1]) + '</button>'; }).join('') + '</div>' +
          '<div class="wp-editor-area" id="desc" contenteditable="true">' + (P.desc || '<p><br></p>') + '</div>') + '</div>' +
        '<div id="post-status-info"><span id="wc">Word count: ' + wordCount(P.desc) + '</span><span>' + (isNew ? '' : 'Last edited by ' + esc(S.settings.user) + ' on ' + fmt(P.date.length > 10 ? P.date : P.date + 'T10:00', true)) + '</span></div></div>' +
        '<div class="postbox" id="woocommerce-product-data"><div class="postbox-header"><h2>Product data — <select id="product-type"><option value="simple"' + (!ext ? ' selected' : '') + '>Simple product</option><option value="grouped">Grouped product</option><option value="external"' + (ext ? ' selected' : '') + '>External/Affiliate product</option><option value="variable">Variable product</option></select>' + (ext ? '' : '<label><input type="checkbox"> Virtual</label><label><input type="checkbox"> Downloadable</label>') + '</h2></div>' +
        '<div class="wc-panel"><ul class="wc-tabs">' + tabs.map(function (t) { return '<li class="' + (t[0] === tab ? 'active' : '') + (t[3] ? ' hidden' : '') + '"><a data-tab="' + t[0] + '">' + di(t[2]) + t[1] + '</a></li>'; }).join('') + '</ul><div class="wc-panel-body">' + general + inventory + wholesale + shipping + linked + advanced + '</div></div></div>' +
        box('postexcerpt', 'Product short description', '<textarea id="_short" rows="4" style="width:100%" data-f="short">' + esc(P.short) + '</textarea><p class="description">Shown on product cards on your website. Keep it to one or two sentences.</p>') +
        seo +
        '</div><div id="postbox-container-1">' +
        '<div class="postbox" id="submitdiv"><div class="postbox-header"><h2>Publish</h2></div><div class="inside"><div id="minor-publishing-actions">' + (P.status !== 'publish' ? '<button class="button" id="save-draft">Save Draft</button>' : '<span></span>') + '<a class="button" href="../preview/#cat-' + P.cat + '" target="_blank" id="preview-btn">Preview</a></div>' +
        '<div class="misc-pub-section">' + di('post-status') + 'Status: <select id="_status"><option value="publish"' + (P.status === 'publish' ? ' selected' : '') + '>Published</option><option value="draft"' + (P.status === 'draft' ? ' selected' : '') + '>Draft</option><option value="pending"' + (P.status === 'pending' ? ' selected' : '') + '>Pending Review</option></select></div>' +
        '<div class="misc-pub-section">' + di('visibility') + 'Visibility: <b>Public</b></div>' +
        '<div class="misc-pub-section">' + di('calendar-alt') + (P.status === 'publish' ? 'Published on: <b>' + short(P.date) + '</b>' : 'Publish <b>immediately</b>') + '</div>' + catalogVis +
        '<div id="major-publishing-actions">' + (isNew ? '<span></span>' : '<a class="submitdelete" href="#" id="trash-p">Move to Trash</a>') + '<button class="button button-primary button-large" id="publish">' + (isNew || P.status !== 'publish' ? 'Publish' : 'Update') + '</button></div></div></div>' +
        box('product_catdiv', 'Product categories', '<ul class="category-tabs"><li class="tabs"><a>All categories</a></li><li><a>Most Used</a></li></ul><div class="tabs-panel"><ul class="categorychecklist">' + catOpts + '</ul></div><p><a href="#" id="add-cat-toggle">+ Add new category</a></p><div id="add-cat" hidden><input type="text" id="new-cat" style="width:100%;margin-bottom:6px"><button class="button" id="add-cat-btn">Add new category</button></div>') +
        box('tagsdiv', 'Product tags', '<div style="display:flex;gap:4px"><input type="text" id="new-tag" style="flex:1" placeholder=""><button class="button" id="add-tag">Add</button></div><p class="description">Separate tags with commas</p><div class="tagchecklist">' + tagList.map(function (t, i) { return '<span><button type="button" data-rmtag="' + i + '" aria-label="Remove term"></button>' + esc(t) + '</span>'; }).join('') + '</div>') +
        box('postimagediv', 'Product image', '<div id="product-image-box">' + (P.img ? '<img src="' + esc(P.img) + '" alt="" id="set-img-preview" title="Click the image to edit or update"><p class="description" style="margin-bottom:8px">Click the image to edit or update</p><a href="#" id="remove-img" class="submitdelete">Remove product image</a>' : '<a href="#" id="set-img">Set product image</a>') + '</div>') +
        box('woocommerce-product-images', 'Product gallery', '<div class="gallery-thumbs">' + (P.img ? '<img src="' + esc(P.img) + '" alt="">' : '') + '</div><a href="#" id="add-gallery">Add product gallery images</a>') +
        '</div></div></div></div>';
      bind();
    }

    function wordCount(h) { var t = String(h || '').replace(/<[^>]+>/g, ' ').trim(); return t ? t.split(/\s+/).length : 0; }

    function seoBox() {
      var title = P.seoTitle || (P.name ? P.name + ' | Verde Virtus' : ''), desc = P.seoDesc || P.short || '';
      var r = seoScore();
      return box('rank-math-metabox', 'Rank Math SEO <span class="seo-score ' + r.cls + '" id="seo-score">' + r.score + ' / 100</span>',
        '<div class="seo-wrap"><div><div class="seo-field"><label>Focus keyword</label><input type="text" id="_focus" data-f="focus" value="' + esc(P.focus) + '" placeholder="e.g. wholesale matcha"></div>' +
        '<div class="seo-field"><label>SEO title <small id="t-len">' + title.length + ' / 60</small></label><input type="text" id="_seot" data-f="seoTitle" value="' + esc(P.seoTitle) + '" placeholder="' + esc(title) + '"><div class="seo-bar"><i id="t-bar"></i></div></div>' +
        '<div class="seo-field"><label>Meta description <small id="d-len">' + desc.length + ' / 160</small></label><textarea id="_seod" data-f="seoDesc" rows="3" placeholder="' + esc(desc) + '">' + esc(P.seoDesc) + '</textarea><div class="seo-bar"><i id="d-bar"></i></div></div></div>' +
        '<div><p style="margin:0 0 6px;color:#646970">Google preview</p><div class="serp"><div class="s-site"><span class="s-fav">V</span><div>Verde Virtus<div class="s-url">https://verdevirtus.hr › product › ' + esc(slugify(P.name) || '…') + '</div></div></div><div class="s-title" id="s-title">' + esc(title || 'Product name | Verde Virtus') + '</div><div class="s-desc" id="s-desc">' + esc(desc || 'Add a short description so Google can show it here.') + '</div></div><ul class="seo-checks" id="seo-checks">' + r.html + '</ul></div></div>');
    }
    function seoScore() {
      var title = (P.seoTitle || P.name + ' | Verde Virtus').toLowerCase(), desc = (P.seoDesc || P.short || '').toLowerCase(), k = (P.focus || '').toLowerCase().trim();
      var checks = [
        [!!k, 'Focus keyword is set'],
        [k && title.indexOf(k) > -1, 'Focus keyword in the SEO title'],
        [k && desc.indexOf(k) > -1, 'Focus keyword in the meta description'],
        [k && slugify(P.name).indexOf(slugify(k)) > -1, 'Focus keyword in the URL'],
        [title.length >= 30 && title.length <= 60, 'SEO title is 30–60 characters'],
        [desc.length >= 100 && desc.length <= 160, 'Meta description is 100–160 characters'],
        [!!P.img, 'Product has an image']
      ];
      var ok = checks.filter(function (c) { return c[0]; }).length, score = Math.round(ok / checks.length * 100);
      return { score: score, cls: score >= 80 ? '' : score >= 50 ? 'mid' : 'low', html: checks.map(function (c) { return '<li>' + di(c[0] ? 'yes-alt' : 'dismiss').replace('dashicons ', 'dashicons ' + (c[0] ? 'ok ' : 'no ')) + c[1] + '</li>'; }).join('') };
    }
    function refreshSeo() {
      var title = P.seoTitle || (P.name ? P.name + ' | Verde Virtus' : ''), desc = P.seoDesc || P.short || '';
      if (!$('#s-title')) return;
      $('#s-title').textContent = title || 'Product name | Verde Virtus'; $('#s-desc').textContent = desc || 'Add a short description so Google can show it here.';
      $('#t-len').textContent = title.length + ' / 60'; $('#d-len').textContent = desc.length + ' / 160';
      var tb = $('#t-bar'), db = $('#d-bar');
      tb.style.width = Math.min(100, title.length / 60 * 100) + '%'; tb.style.background = title.length > 60 ? '#d63638' : title.length < 30 ? '#dba617' : '#00a32a';
      db.style.width = Math.min(100, desc.length / 160 * 100) + '%'; db.style.background = desc.length > 160 ? '#d63638' : desc.length < 100 ? '#dba617' : '#00a32a';
      var r = seoScore(), sc = $('#seo-score'); sc.textContent = r.score + ' / 100'; sc.className = 'seo-score ' + r.cls; $('#seo-checks').innerHTML = r.html;
      $('#_seot').placeholder = P.name ? P.name + ' | Verde Virtus' : ''; $('#_seod').placeholder = P.short || '';
    }

    function syncDesc() { var d = $('#desc'); if (d) P.desc = d.innerHTML; var t = $('#desc-html'); if (t) P.desc = t.value; }

    function bind() {
      refreshSeo();
      $('#title').oninput = function () { P.name = this.value; $('#sample-permalink a').textContent = 'https://verdevirtus.hr/product/' + (slugify(P.name) || '…') + '/'; refreshSeo(); };
      if (isNew) setTimeout(function () { $('#title').focus(); }, 30);
      var map = { _url: 'url', _btn: 'btn', _price: 'price', _sale: 'sale', _sku: 'sku', _qty: 'qty', _moq: 'moq', _packs: 'packs', _lead: 'lead', _short: 'short', _focus: 'focus', _seot: 'seoTitle', _seod: 'seoDesc' };
      Object.keys(map).forEach(function (id) { var el = document.getElementById(id); if (el) el.oninput = function () { P[map[id]] = this.value; if (id === '_btn') { var n = $('.ext-note b:nth-of-type(2)'); if (n) n.textContent = '“' + (this.value || 'Buy product') + '”'; } refreshSeo(); }; });
      $$('[data-tab]').forEach(function (a) { a.onclick = function () { syncDesc(); tab = a.getAttribute('data-tab'); $$('.wc-tabs li').forEach(function (li) { li.classList.toggle('active', li.firstChild === a); }); $$('.wc-panel-pane').forEach(function (p) { p.classList.toggle('active', p.getAttribute('data-pane') === tab); }); }; });
      $('#product-type').onchange = function () {
        syncDesc(); var v = this.value;
        if (v === 'grouped' || v === 'variable') { toast('Not needed for Verde Virtus. Use Simple or External/Affiliate.'); this.value = P.type; return; }
        P.type = v; if (v === 'external') { if (!P.url) P.url = VV.PARTNER; if (!P.btn) P.btn = 'Buy at Espresso Coffee Shop'; } render();
      };
      var m = $('#_manage'); if (m) m.onchange = function () { P.manage = m.checked; $('#_qty').closest('.form-field').classList.toggle('hidden', !m.checked); };
      var st = $('#_stock'); if (st) st.onchange = function () { P.stock = st.value; };
      var up = $('#_upsells'); if (up) up.onchange = function () { P.upsells = $$('option', up).filter(function (o) { return o.selected; }).map(function (o) { return +o.value; }); };
      $('#_status').onchange = function () { P.status = this.value; $('#publish').textContent = this.value === 'publish' && !isNew && src.status === 'publish' ? 'Update' : this.value === 'publish' ? 'Publish' : 'Save'; };
      $('#_featured').onchange = function () { P.featured = this.checked; };
      $$('input[name=pcat]').forEach(function (r) { r.onchange = function () { P.cat = r.value; }; });
      $('#add-cat-toggle').onclick = function (e) { e.preventDefault(); var d = $('#add-cat'); d.hidden = !d.hidden; if (!d.hidden) $('#new-cat').focus(); };
      $('#add-cat-btn').onclick = function () { var n = $('#new-cat').value.trim(); if (!n) return; var id = slugify(n); if (!S.cats.some(function (k) { return k.id === id; })) S.cats.push({ id: id, name: n, slug: id, desc: '' }); P.cat = id; save(); syncDesc(); render(); };
      $('#add-tag').onclick = function () { var v = $('#new-tag').value.trim(); if (!v) return; P.tags = (P.tags ? P.tags + ', ' : '') + v; syncDesc(); render(); };
      $('#new-tag').onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); $('#add-tag').click(); } };
      $$('[data-rmtag]').forEach(function (b) { b.onclick = function () { var t = P.tags.split(',').map(function (x) { return x.trim(); }).filter(Boolean); t.splice(+b.getAttribute('data-rmtag'), 1); P.tags = t.join(', '); syncDesc(); render(); }; });
      function pick() { syncDesc(); mediaModal({ title: 'Product image', button: 'Set product image', selected: P.img, onSelect: function (m) { P.img = m.src; render(); refreshSeo(); } }); }
      var si = $('#set-img'); if (si) si.onclick = function (e) { e.preventDefault(); pick(); };
      var sp = $('#set-img-preview'); if (sp) sp.onclick = pick;
      var ri = $('#remove-img'); if (ri) ri.onclick = function (e) { e.preventDefault(); P.img = ''; syncDesc(); render(); };
      $('#add-gallery').onclick = function (e) { e.preventDefault(); syncDesc(); mediaModal({ title: 'Add images to product gallery', button: 'Add to gallery', onSelect: function () { toast('Image added to gallery'); } }); };
      $$('.wp-switch-editor').forEach(function (b) { b.onclick = function () { syncDesc(); htmlMode = b.getAttribute('data-mode') === 'text'; render(); }; });
      $('#add-media').onclick = function () { syncDesc(); mediaModal({ title: 'Add media', button: 'Insert into product', onSelect: function (m) { P.desc += '<p><img src="' + m.src + '" alt="' + esc(m.alt || '') + '" style="max-width:100%;height:auto"></p>'; render(); } }); };
      $$('.mce-btn').forEach(function (b) { b.onmousedown = function (e) { e.preventDefault(); }; b.onclick = function () { var c = b.getAttribute('data-cmd'); if (c === 'createLink') { var u = prompt('Paste the link URL', 'https://'); if (u) document.execCommand('createLink', false, u); } else if (c.indexOf('formatBlock') === 0) document.execCommand('formatBlock', false, c.split(':')[1]); else document.execCommand(c, false, null); syncDesc(); }; });
      var fmtSel = $('#mce-format'); if (fmtSel) fmtSel.onchange = function () { $('#desc').focus(); document.execCommand('formatBlock', false, fmtSel.value); syncDesc(); };
      var d = $('#desc'); if (d) d.oninput = function () { syncDesc(); $('#wc').textContent = 'Word count: ' + wordCount(P.desc); };
      var dh = $('#desc-html'); if (dh) dh.oninput = function () { syncDesc(); };
      function commit(forceStatus) {
        syncDesc();
        if (!P.name.trim()) { root.querySelector('.wp-header-end').insertAdjacentHTML('afterend', notice('error', 'Please enter a product name.')); $('#title').focus(); return; }
        if (P.type === 'external' && !/^https?:\/\//.test(P.url)) { tab = 'general'; render(); $('.wp-header-end').insertAdjacentHTML('afterend', notice('error', 'Please add the partner Product URL (it must start with https://).')); return; }
        if (forceStatus) P.status = forceStatus;
        P.price = String(P.price).replace(',', '.').trim();
        var wasPub = src && src.status === 'publish';
        if (isNew) { P.id = S.nextId.product++; P.date = now(); S.products.push(P); }
        else { for (var i = 0; i < S.products.length; i++) if (S.products[i].id === P.id) S.products[i] = P; if (P.status === 'publish' && !wasPub) P.date = now(); }
        var verb = P.status === 'publish' ? (isNew || !wasPub ? 'published' : 'updated') : 'saved as a draft';
        log('Product <b>' + esc(P.name) + '</b> ' + verb); save();
        S.ui.guideDone[P.type === 'external' ? 'ext' : 'edit'] = true; VV.save(S);
        flash = ['success', 'Product ' + verb + '. <a href="../preview/#cat-' + P.cat + '" target="_blank">' + (P.status === 'publish' ? 'View product' : 'Preview product') + '</a>'];
        if (isNew) go('#/product/' + P.id); else VIEWS.product(String(P.id), {});
        toast('Product ' + verb);
      }
      $('#publish').onclick = function () { commit(P.status === 'draft' && $('#publish').textContent === 'Publish' ? 'publish' : null); };
      var sd = $('#save-draft'); if (sd) sd.onclick = function () { commit('draft'); };
      var tp = $('#trash-p'); if (tp) tp.onclick = function (e) { e.preventDefault(); var p = VV.product(S, P.id); p.prev = p.status; p.status = 'trash'; log('Product <b>' + esc(p.name) + '</b> moved to Trash'); save(); flash = ['success', '1 product moved to the Trash. <a href="#" data-act="undo" data-id="' + p.id + '">Undo</a>']; go('#/products'); };
    }
    render();
    return isNew ? 'Add new product' : 'Edit product “' + P.name + '”';
  };

  VIEWS['product-cats'] = function (arg, q) {
    var editing = q.edit ? S.cats.filter(function (k) { return k.id === q.edit; })[0] : null;
    var rows = S.cats.map(function (k) {
      var n = S.products.filter(function (p) { return p.cat === k.id && p.status !== 'trash'; }).length;
      var img = (S.products.filter(function (p) { return p.cat === k.id && p.img; })[0] || {}).img;
      return '<tr><th class="check-column"><input type="checkbox"></th><td class="column-thumb">' + (img ? '<img src="' + esc(img) + '" alt="">' : '') + '</td><td class="column-primary"><strong><a class="row-title" href="#/product-cats?edit=' + k.id + '">' + esc(k.name) + '</a></strong><div class="row-actions"><span class="edit"><a href="#/product-cats?edit=' + k.id + '">Edit</a> | </span><span class="delete"><a href="#" data-delcat="' + k.id + '">Delete</a> | </span><span class="view"><a href="../preview/#cat-' + k.id + '" target="_blank">View</a></span></div></td><td class="hide-mobile">' + esc(k.desc || '—') + '</td><td class="hide-mobile">' + esc(k.slug) + '</td><td style="width:70px"><a href="#/products?product_cat=' + k.id + '">' + n + '</a></td></tr>';
    }).join('');
    root.innerHTML = '<div class="wrap"><h1 class="wp-heading-inline">Product categories</h1><hr class="wp-header-end">' + takeFlash() +
      '<p>Product categories group your products on the website. Each category is a section of the homepage and has its own page.</p>' +
      '<div style="display:grid;grid-template-columns:minmax(0,35%) minmax(0,1fr);gap:24px" class="cat-grid"><div><h2>' + (editing ? 'Edit category' : 'Add new category') + '</h2><form id="cat-form"><div class="form-field" style="display:block;padding:0"><label style="display:block;padding:0 0 4px;width:auto;font-size:13px">Name</label><input type="text" id="c-name" style="width:100%" value="' + esc(editing ? editing.name : '') + '" required><p class="description">The name is how it appears on your site.</p></div><div class="form-field" style="display:block;padding:0"><label style="display:block;padding:0 0 4px;width:auto;font-size:13px">Slug</label><input type="text" id="c-slug" style="width:100%" value="' + esc(editing ? editing.slug : '') + '"><p class="description">The URL-friendly version of the name.</p></div><div class="form-field" style="display:block;padding:0"><label style="display:block;padding:0 0 4px;width:auto;font-size:13px">Description</label><textarea id="c-desc" rows="4" style="width:100%">' + esc(editing ? editing.desc : '') + '</textarea></div><p class="submit" style="padding:0"><button class="button button-primary">' + (editing ? 'Update' : 'Add new category') + '</button>' + (editing ? ' <a href="#/product-cats" class="button">Cancel</a>' : '') + '</p></form></div>' +
      '<div><div class="tablenav top"><div class="tablenav-pages"><span class="displaying-num">' + S.cats.length + ' items</span></div></div><table class="wp-list-table widefat fixed striped"><thead><tr><td class="check-column"><input type="checkbox"></td><th class="column-thumb">Image</th><th class="column-primary">Name</th><th class="hide-mobile">Description</th><th class="hide-mobile">Slug</th><th style="width:70px">Count</th></tr></thead><tbody>' + rows + '</tbody></table></div></div></div>';
    if (window.innerWidth < 783) $('.cat-grid').style.gridTemplateColumns = '1fr';
    $('#c-name').oninput = function () { if (!editing) $('#c-slug').value = slugify(this.value); };
    $('#cat-form').onsubmit = function (e) {
      e.preventDefault(); var n = $('#c-name').value.trim(); if (!n) return;
      if (editing) { editing.name = n; editing.slug = $('#c-slug').value.trim() || slugify(n); editing.desc = $('#c-desc').value; flash = ['success', 'Category updated.']; }
      else { var id = slugify(n); if (S.cats.some(function (k) { return k.id === id; })) { flash = ['error', 'A category with that name already exists.']; } else { S.cats.push({ id: id, name: n, slug: $('#c-slug').value.trim() || id, desc: $('#c-desc').value }); flash = ['success', 'Category added.']; log('Category <b>' + esc(n) + '</b> added'); } }
      save(); go('#/product-cats');
    };
    $$('[data-delcat]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); var id = a.getAttribute('data-delcat'); if (S.products.some(function (p) { return p.cat === id && p.status !== 'trash'; })) { flash = ['error', 'This category still has products. Move them to another category first.']; VIEWS['product-cats']('', {}); return; } if (!confirm('You are about to permanently delete this category.')) return; S.cats = S.cats.filter(function (k) { return k.id !== id; }); flash = ['success', 'Category deleted.']; save(); VIEWS['product-cats']('', {}); }; });
    return 'Product categories';
  };

  /* ======================= Media ======================= */
  function mediaItems() { return VV.allMedia(S).map(function (m) { var o = S.ui.mediaMeta[m.id]; return o ? Object.assign({}, m, o) : m; }); }
  function readImage(file, cb) {
    var fr = new FileReader();
    fr.onload = function () { var img = new Image(); img.onload = function () { var max = 1000, r = Math.min(1, max / Math.max(img.width, img.height)); var c = document.createElement('canvas'); c.width = Math.round(img.width * r); c.height = Math.round(img.height * r); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); cb(c.toDataURL('image/jpeg', 0.82), img.width, img.height); }; img.onerror = function () { toast('That file is not an image'); }; img.src = fr.result; };
    fr.readAsDataURL(file);
  }
  function addUploads(files, done) {
    var left = files.length, added = [];
    Array.prototype.forEach.call(files, function (f) {
      readImage(f, function (src, w, h) {
        var m = { id: 'm' + (S.nextId.media++), src: src, title: f.name.replace(/\.[^.]+$/, ''), alt: '', date: now(), w: w, h: h, uploaded: true };
        S.media.unshift(m); added.push(m);
        if (--left === 0) { log(added.length + ' image(s) uploaded to the Media Library'); save(); done(added); }
      });
    });
  }
  VIEWS.media = function (arg, q) {
    var items = mediaItems();
    if (q.s) items = items.filter(function (m) { return (m.title + ' ' + m.alt).toLowerCase().indexOf(q.s.toLowerCase()) > -1; });
    root.innerHTML = '<div class="wrap"><h1 class="wp-heading-inline">Media Library</h1> <button class="page-title-action" id="up-toggle">Add New Media File</button><hr class="wp-header-end">' + takeFlash() +
      '<div class="upload-drop' + (q.upload ? ' open' : '') + '" id="drop"><h2>Drop files to upload</h2><p>or</p><label class="button button-large">Select Files<input type="file" id="file" accept="image/*" multiple hidden></label><p class="description" style="margin-top:12px">Maximum upload file size: 128 MB. Images are resized automatically for fast loading.</p></div>' +
      '<div class="media-toolbar"><div class="view-switch">' + di('grid-view') + '<span class="dashicons dashicons-list-view" style="color:#a7aaad"></span></div><select><option>All media items</option><option>Images</option><option>Unattached</option></select><select><option>All dates</option><option>December 2026</option><option>November 2026</option></select><button class="button">Bulk select</button><form class="search" id="m-search"><input type="search" placeholder="Search media" value="' + esc(q.s || '') + '" id="m-s"></form></div>' +
      '<ul class="attachments">' + items.map(function (m) { return '<li class="attachment" data-m="' + esc(m.id) + '" tabindex="0" title="' + esc(m.title) + '"><img src="' + esc(m.src) + '" alt="' + esc(m.alt) + '"></li>'; }).join('') + '</ul>' +
      (items.length ? '' : '<p>No media items found.</p>') + '<p style="color:#646970;margin-top:16px">Showing ' + items.length + ' of ' + items.length + ' media items</p></div>';
    $('#up-toggle').onclick = function () { $('#drop').classList.toggle('open'); };
    $('#file').onchange = function () { if (this.files.length) addUploads(this.files, function (a) { flash = ['success', a.length + ' file' + (a.length > 1 ? 's' : '') + ' uploaded.']; VIEWS.media('', {}); }); };
    var drop = $('#drop');
    drop.ondragover = function (e) { e.preventDefault(); drop.style.borderColor = '#2271b1'; };
    drop.ondragleave = function () { drop.style.borderColor = ''; };
    drop.ondrop = function (e) { e.preventDefault(); drop.style.borderColor = ''; addUploads(e.dataTransfer.files, function (a) { flash = ['success', a.length + ' file(s) uploaded.']; VIEWS.media('', {}); }); };
    $('#m-search').onsubmit = function (e) { e.preventDefault(); go('#/media' + qs({ s: $('#m-s').value })); };
    $$('.attachment').forEach(function (li) { li.onclick = function () { mediaDetails(li.getAttribute('data-m')); }; });
    return 'Media Library';
  };
  function mediaDetails(id) {
    var m = mediaItems().filter(function (x) { return x.id === id; })[0]; if (!m) return;
    var used = S.products.filter(function (p) { return p.img === m.src; });
    var html = '<div class="media-modal-backdrop"></div><div class="media-modal" role="dialog"><button class="media-modal-close" aria-label="Close dialog"></button><div class="media-frame-title"><h1>Attachment details</h1></div><div class="attachment-details-full"><div class="att-media"><img src="' + esc(m.src) + '" alt=""></div><div class="media-sidebar"><h2>Details</h2><div class="details"><b>Uploaded on:</b> ' + fmt(m.date.length > 10 ? m.date : m.date + 'T10:00') + '<br><b>Uploaded by:</b> ' + esc(S.settings.user) + '<br><b>File name:</b> ' + esc(m.uploaded ? m.title + '.jpg' : m.src.split('/').pop()) + '<br>' + (used.length ? '<b>Used in:</b> ' + used.map(function (p) { return '<a href="#/product/' + p.id + '">' + esc(p.name) + '</a>'; }).join(', ') : '') + '</div>' +
      '<label>Alternative Text</label><textarea id="md-alt" rows="2">' + esc(m.alt) + '</textarea><p class="description" style="font-size:12px">Describe the image for Google and screen readers.</p><label>Title</label><input type="text" id="md-title" value="' + esc(m.title) + '"><label>File URL</label><input type="text" readonly value="' + esc(m.uploaded ? 'https://verdevirtus.hr/wp-content/uploads/2026/12/' + slugify(m.title) + '.jpg' : 'https://verdevirtus.hr/wp-content/uploads/2026/11/' + m.src.split('/').pop()) + '"><p style="margin-top:16px;display:flex;justify-content:space-between"><button class="button button-primary" id="md-save">Save</button>' + (m.uploaded ? '<a href="#" class="button-link-delete" id="md-del">Delete permanently</a>' : '') + '</p></div></div></div>';
    var r = $('#modal-root'); r.innerHTML = html;
    function close() { r.innerHTML = ''; }
    $('.media-modal-close', r).onclick = close; $('.media-modal-backdrop', r).onclick = close;
    $('#md-save').onclick = function () {
      var meta = { title: $('#md-title').value, alt: $('#md-alt').value };
      if (m.uploaded) S.media.forEach(function (x) { if (x.id === id) { x.title = meta.title; x.alt = meta.alt; } }); else S.ui.mediaMeta[id] = meta;
      save(); close(); toast('Media details saved'); if (parse().name === 'media') VIEWS.media('', parse().q);
    };
    var del = $('#md-del'); if (del) del.onclick = function (e) { e.preventDefault(); if (!confirm('You are about to permanently delete this item from your site.')) return; S.media = S.media.filter(function (x) { return x.id !== id; }); save(); close(); VIEWS.media('', {}); };
  }
  function mediaModal(o) {
    var tab = 'library', sel = null;
    var r = $('#modal-root');
    function draw() {
      var items = mediaItems();
      var s = sel ? items.filter(function (m) { return m.id === sel; })[0] : null;
      r.innerHTML = '<div class="media-modal-backdrop"></div><div class="media-modal" role="dialog"><button class="media-modal-close" aria-label="Close dialog"></button><div class="media-frame-title"><h1>' + esc(o.title) + '</h1></div><div class="media-frame-router"><button class="' + (tab === 'upload' ? 'active' : '') + '" data-tab="upload">Upload files</button><button class="' + (tab === 'library' ? 'active' : '') + '" data-tab="library">Media Library</button></div>' +
        (tab === 'upload' ? '<div class="media-frame-content" style="display:flex;align-items:center;justify-content:center"><div class="upload-drop open" id="mm-drop" style="border:0;background:none"><h2>Drop files to upload</h2><p>or</p><label class="button button-large">Select Files<input type="file" id="mm-file" accept="image/*" multiple hidden></label><p class="description" style="margin-top:12px">Maximum upload file size: 128 MB.</p></div></div>' :
          '<div class="media-frame-content"><ul class="attachments">' + items.map(function (m) { return '<li class="attachment' + (m.id === sel ? ' selected' : '') + '" data-m="' + esc(m.id) + '"><img src="' + esc(m.src) + '" alt=""></li>'; }).join('') + '</ul><div class="media-sidebar">' + (s ? '<h2>Attachment details</h2><img src="' + esc(s.src) + '" alt=""><div class="details"><b>' + esc(s.title) + '</b><br>' + short(s.date.length > 10 ? s.date : s.date + 'T10:00') + '</div><label>Alt Text</label><textarea rows="2" readonly>' + esc(s.alt) + '</textarea>' : '<p style="color:#646970;margin-top:24px">Select an image to see its details.</p>') + '</div></div>') +
        '<div class="media-frame-toolbar"><button class="button button-primary button-large" id="mm-ok"' + (s ? '' : ' disabled style="opacity:.5"') + '>' + esc(o.button) + '</button></div></div>';
      $('.media-modal-close', r).onclick = close; $('.media-modal-backdrop', r).onclick = close;
      $$('[data-tab]', r).forEach(function (b) { b.onclick = function () { tab = b.getAttribute('data-tab'); draw(); }; });
      $$('.attachment', r).forEach(function (li) { li.onclick = function () { sel = li.getAttribute('data-m'); draw(); }; li.ondblclick = function () { sel = li.getAttribute('data-m'); $('#mm-ok').click(); }; });
      var f = $('#mm-file', r); if (f) f.onchange = function () { if (this.files.length) addUploads(this.files, function (a) { sel = a[0].id; tab = 'library'; draw(); }); };
      var dz = $('#mm-drop', r); if (dz) { dz.ondragover = function (e) { e.preventDefault(); }; dz.ondrop = function (e) { e.preventDefault(); addUploads(e.dataTransfer.files, function (a) { sel = a[0].id; tab = 'library'; draw(); }); }; }
      $('#mm-ok', r).onclick = function () { if (!s) return; close(); o.onSelect(s); };
    }
    function close() { r.innerHTML = ''; document.removeEventListener('keydown', esc_); }
    function esc_(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', esc_);
    var cur = mediaItems().filter(function (m) { return m.src === o.selected; })[0]; if (cur) sel = cur.id;
    draw();
  }

  /* ======================= Trade inquiries ======================= */
  function statusLabel(s) { return { new: 'New', read: 'Read', replied: 'Replied', quoted: 'Quote sent', closed: 'Closed' }[s] || s; }
  VIEWS.inquiries = function (arg, q) {
    var status = q.status || 'all';
    var all = S.inquiries.filter(function (i) { return !i.trash; });
    var list = all.filter(function (i) { return status === 'all' || i.status === status; });
    if (q.s) { var s = q.s.toLowerCase(); list = list.filter(function (i) { return (i.business + ' ' + i.name + ' ' + i.email + ' ' + i.city + ' ' + i.message).toLowerCase().indexOf(s) > -1; }); }
    list.sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    var c = { all: all.length }; all.forEach(function (i) { c[i.status] = (c[i.status] || 0) + 1; });
    var subs = ['all', 'new', 'read', 'replied', 'quoted', 'closed'].filter(function (k) { return k === 'all' || c[k]; }).map(function (k) { return '<li><a href="#/inquiries' + qs({ status: k === 'all' ? '' : k }) + '"' + (status === k ? ' class="current"' : '') + '>' + (k === 'all' ? 'All' : statusLabel(k)) + ' <span class="count">(' + (c[k] || 0) + ')</span></a></li>'; }).join(' | ');
    var head = '<tr><td class="check-column"><input type="checkbox" class="cb-all"></td><th class="column-primary">Business</th><th class="column-type hide-mobile">Type</th><th class="hide-mobile">Products requested</th><th class="column-city hide-mobile">City</th><th class="column-status">Status</th><th class="column-date hide-mobile">Received</th></tr>';
    var rows = list.map(function (i) {
      var prods = i.items.map(function (it) { var p = VV.product(S, it.pid); return p ? esc(p.name.split(' – ')[0]) + ' × ' + it.qty : ''; }).filter(Boolean).join(', ');
      return '<tr class="' + (i.status === 'new' ? 'unread' : '') + '"><th class="check-column"><input type="checkbox" class="cb" value="' + i.id + '"></th><td class="column-primary"><strong><a class="row-title" href="#/inquiry/' + i.id + '">' + esc(i.business) + '</a></strong><div style="color:#646970;font-weight:400">' + esc(i.name) + ' · ' + esc(i.email) + '</div><div class="row-actions"><span><a href="#/inquiry/' + i.id + '">View</a> | </span><span><a href="#" data-read="' + i.id + '">Mark as ' + (i.status === 'new' ? 'read' : 'unread') + '</a> | </span><span class="trash"><a href="#" data-trash="' + i.id + '">Trash</a></span></div></td><td class="column-type hide-mobile">' + esc(i.type) + '</td><td class="hide-mobile">' + prods + '</td><td class="column-city hide-mobile">' + esc(i.city) + '</td><td class="column-status"><span class="status-badge ' + i.status + '">' + statusLabel(i.status) + '</span></td><td class="column-date hide-mobile">' + ago(i.date) + '<br><span style="color:#a7aaad;font-weight:400">' + short(i.date) + '</span></td></tr>';
    }).join('') || '<tr class="no-items"><td colspan="7">No inquiries found.</td></tr>';
    root.innerHTML = screenMeta(null, '<p>Every “Request trade pricing” form and quote list sent from your website appears here. You also get each one by email. Click a business to see the details, reply and track its status.</p>') +
      '<div class="wrap"><h1 class="wp-heading-inline">Trade Inquiries</h1> <button class="page-title-action" id="exp">Export CSV</button> <a class="page-title-action" href="../preview/#quote" target="_blank">Test the form on the website</a><hr class="wp-header-end">' + takeFlash() +
      (c.new ? notice('info', '<b>You have ' + c.new + ' new inquir' + (c.new > 1 ? 'ies' : 'y') + '.</b> Businesses usually expect a reply within one working day.') : '') +
      '<ul class="subsubsub">' + subs + '</ul><form class="search-box" id="i-search"><input type="search" id="i-s" value="' + esc(q.s || '') + '"><button class="button">Search inquiries</button></form>' +
      '<div class="tablenav top"><div class="actions"><select id="i-bulk"><option value="">Bulk actions</option><option value="read">Mark as read</option><option value="replied">Mark as replied</option><option value="closed">Mark as closed</option><option value="trash">Move to Trash</option></select><button class="button" id="i-apply">Apply</button></div><div class="tablenav-pages"><span class="displaying-num">' + list.length + ' items</span></div></div>' +
      '<table class="wp-list-table widefat fixed striped"><thead>' + head + '</thead><tbody>' + rows + '</tbody></table></div>';
    $('#i-search').onsubmit = function (e) { e.preventDefault(); go('#/inquiries' + qs({ status: q.status, s: $('#i-s').value.trim() })); };
    $('.cb-all').onchange = function () { var v = this.checked; $$('.cb').forEach(function (c) { c.checked = v; }); };
    $('#i-apply').onclick = function () { var a = $('#i-bulk').value, ids = $$('.cb:checked').map(function (c) { return +c.value; }); if (!a || !ids.length) return; S.inquiries.forEach(function (i) { if (ids.indexOf(i.id) > -1) { if (a === 'trash') i.trash = true; else i.status = a; } }); save(); flash = ['success', ids.length + ' inquir' + (ids.length > 1 ? 'ies' : 'y') + ' updated.']; VIEWS.inquiries(arg, q); };
    $$('[data-read]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); var i = inquiry(a.getAttribute('data-read')); i.status = i.status === 'new' ? 'read' : 'new'; save(); VIEWS.inquiries(arg, q); }; });
    $$('[data-trash]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); var i = inquiry(a.getAttribute('data-trash')); i.trash = true; save(); flash = ['success', 'Inquiry moved to the Trash. <a href="#" id="undo-inq" data-id="' + i.id + '">Undo</a>']; VIEWS.inquiries(arg, q); var u = $('#undo-inq'); if (u) u.onclick = function (ev) { ev.preventDefault(); i.trash = false; save(); VIEWS.inquiries(arg, q); }; }; });
    $('#exp').onclick = function () { exportCSV('trade-inquiries.csv', [['ID', 'Date', 'Status', 'Business', 'Type', 'Contact', 'Email', 'Phone', 'City', 'Products', 'Volume', 'Message']].concat(all.map(function (i) { return [i.id, i.date.replace('T', ' '), statusLabel(i.status), i.business, i.type, i.name, i.email, i.phone, i.city, i.items.map(function (it) { var p = VV.product(S, it.pid); return (p ? p.name : '#' + it.pid) + ' x' + it.qty; }).join('; '), i.volume, i.message]; }))); };
    return 'Trade Inquiries';
  };
  function inquiry(id) { id = +id; return S.inquiries.filter(function (i) { return i.id === id; })[0]; }
  VIEWS.inquiry = function (arg) {
    var i = inquiry(arg);
    if (!i) { root.innerHTML = '<div class="wrap"><h1>Inquiry not found</h1><p><a href="#/inquiries">Back to inquiries</a></p></div>'; return 'Not found'; }
    if (i.status === 'new') { i.status = 'read'; save(); }
    var sorted = S.inquiries.filter(function (x) { return !x.trash; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    var idx = sorted.indexOf(i), prev = sorted[idx - 1], next = sorted[idx + 1];
    var value = inquiryValue(i);
    var items = i.items.map(function (it) { var p = VV.product(S, it.pid); if (!p) return ''; var ext = p.type === 'external'; return '<tr><td><img src="' + esc(p.img) + '" alt=""><a href="#/product/' + p.id + '">' + esc(p.name) + '</a>' + (ext ? '<span class="type-ext">Partner</span>' : '') + '</td><td>' + esc(p.moq || '—') + '</td><td>' + it.qty + '</td><td>' + (p.price ? money(p.price) : 'On request') + '</td><td>' + (p.price && !ext ? money(+p.price * it.qty) : '—') + '</td></tr>'; }).join('');
    var tmpl = 'Hi ' + i.name.split(' ')[0] + ',\n\nThank you for your interest in Verde Virtus! Here are our trade prices for ' + i.business + ':\n\n' + i.items.map(function (it) { var p = VV.product(S, it.pid); return p ? '• ' + p.name + ' × ' + it.qty + ': ' + (p.price ? money(p.price) + ' per unit (ex. VAT)' : 'price on request') : ''; }).join('\n') + '\n\nDelivery to ' + i.city + ' takes 2–3 working days. Let me know if you would like samples first.\n\nBest regards,\n' + S.settings.user + '\nVerde Virtus · Getaldićeva 12, Dubrovnik';
    root.innerHTML = '<div class="wrap"><h1 class="wp-heading-inline">Inquiry #' + i.id + ' · ' + esc(i.business) + '</h1> <a class="page-title-action" href="#/inquiries">Back to all inquiries</a><hr class="wp-header-end">' + takeFlash() +
      '<div style="display:flex;justify-content:space-between;margin-top:6px"><span>' + (prev ? '<a href="#/inquiry/' + prev.id + '">← Newer: ' + esc(prev.business) + '</a>' : '') + '</span><span>' + (next ? '<a href="#/inquiry/' + next.id + '">Older: ' + esc(next.business) + ' →</a>' : '') + '</span></div>' +
      '<div class="inq-detail"><div>' +
      box('inq-entry', 'Entry details', '<table class="entry-table"><tr><th>Business name</th><td>' + esc(i.business) + '</td></tr><tr><th>Business type</th><td>' + esc(i.type) + '</td></tr><tr><th>Contact person</th><td>' + esc(i.name) + '</td></tr><tr><th>Email</th><td><a href="mailto:' + esc(i.email) + '">' + esc(i.email) + '</a></td></tr><tr><th>Phone</th><td><a href="tel:' + esc(i.phone.replace(/\s/g, '')) + '">' + esc(i.phone) + '</a></td></tr><tr><th>City</th><td>' + esc(i.city) + '</td></tr><tr><th>Expected volume</th><td>' + esc(i.volume || '—') + '</td></tr><tr><th>Message</th><td>' + esc(i.message).replace(/\n/g, '<br>') + '</td></tr><tr><th>Source</th><td>' + esc(i.source) + '</td></tr><tr><th>Received</th><td>' + fmt(i.date, true) + '</td></tr></table>') +
      box('inq-items', 'Requested products', '<table class="req-items"><thead><tr><th>Product</th><th>MOQ</th><th>Qty</th><th>Unit price</th><th>Total</th></tr></thead><tbody>' + items + '</tbody></table>' + (value ? '<p style="text-align:right;margin:10px 0 0"><b>Estimated order value: ' + money(value) + '</b> <span style="color:#646970">ex. VAT</span></p>' : '')) +
      box('inq-reply', 'Reply to ' + esc(i.name), '<p style="margin-top:0"><b>To:</b> ' + esc(i.email) + '</p><p><input type="text" id="r-subject" style="width:100%" value="' + esc('Trade pricing for ' + i.business + ' · Verde Virtus') + '"></p><textarea id="r-body" rows="12" style="width:100%">' + esc(tmpl) + '</textarea><p style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><button class="button button-primary" id="r-send">Send reply</button><button class="button" id="r-quote">Send as quote</button><span class="description">The reply is sent from ' + esc(S.forms.to) + ' and saved in the notes.</span></p>') +
      '</div><div>' +
      box('inq-status', 'Inquiry status', '<p style="margin-top:0"><select id="i-status" style="width:100%">' + ['new', 'read', 'replied', 'quoted', 'closed'].map(function (s) { return '<option value="' + s + '"' + (i.status === s ? ' selected' : '') + '>' + statusLabel(s) + '</option>'; }).join('') + '</select></p><div style="display:flex;justify-content:space-between;align-items:center"><a href="#" class="submitdelete" id="i-trash">Move to Trash</a><button class="button button-primary" id="i-save">Update</button></div>') +
      box('inq-actions', 'Actions', '<p style="margin-top:0"><button class="button" id="i-account" style="width:100%">' + di('admin-users') + 'Create trade account</button></p><p><a class="button" style="width:100%;text-align:center" href="mailto:' + esc(i.email) + '">' + di('email') + 'Open in email app</a></p><p><button class="button" style="width:100%" onclick="window.print()">' + di('printer') + 'Print</button></p>') +
      box('inq-notes', 'Notes', '<ul class="notes">' + (i.notes.length ? i.notes.map(function (n) { return '<li><div class="note-content' + (n.reply ? ' reply' : '') + '">' + esc(n.t).replace(/\n/g, '<br>') + '</div><p class="meta">' + fmt(n.date, true) + ' by ' + esc(n.by || S.settings.user) + '</p></li>'; }).join('') : '<li style="color:#646970">No notes yet.</li>') + '</ul><div class="add-note"><textarea id="note" rows="3" placeholder="Add a private note for your team"></textarea><button class="button" id="add-note">Add note</button></div>') +
      '</div></div></div>';
    function rer() { VIEWS.inquiry(String(i.id)); }
    function send(status, label) { i.status = status; i.notes.unshift({ t: label + ': “' + $('#r-subject').value + '”\n\n' + $('#r-body').value, date: now(), by: S.settings.user, reply: true }); log((status === 'quoted' ? 'Quote' : 'Reply') + ' sent to <b>' + esc(i.business) + '</b>'); S.ui.guideDone.inq = true; save(); flash = ['success', (status === 'quoted' ? 'Quote' : 'Reply') + ' sent to ' + esc(i.email) + '. Status changed to “' + statusLabel(status) + '”.']; rer(); toast('Email sent to ' + i.email); }
    $('#r-send').onclick = function () { send('replied', 'Reply sent'); };
    $('#r-quote').onclick = function () { send('quoted', 'Quote sent'); };
    $('#i-save').onclick = function () { i.status = $('#i-status').value; save(); flash = ['success', 'Inquiry updated.']; rer(); };
    $('#i-trash').onclick = function (e) { e.preventDefault(); i.trash = true; save(); flash = ['success', 'Inquiry moved to the Trash.']; go('#/inquiries'); };
    $('#add-note').onclick = function () { var t = $('#note').value.trim(); if (!t) return; i.notes.unshift({ t: t, date: now(), by: S.settings.user }); save(); rer(); };
    $('#i-account').onclick = function () {
      if (S.users.some(function (u) { return u.email === i.email; })) { toast('A trade account already exists for this email'); return; }
      S.users.push({ id: S.nextId.user++, login: slugify(i.business).slice(0, 20), name: i.name + ' (' + i.business + ')', email: i.email, role: 'Trade customer', posts: 0 });
      i.notes.unshift({ t: 'Trade account created. Login details emailed to ' + i.email + '.', date: now(), by: S.settings.user }); log('Trade account created for <b>' + esc(i.business) + '</b>'); save();
      flash = ['success', 'Trade account created for ' + esc(i.business) + '. <a href="#/users">View users</a>']; rer();
    };
    return 'Inquiry #' + i.id;
  };
  VIEWS['form-settings'] = function () {
    var f = S.forms;
    root.innerHTML = '<div class="wrap"><h1>Form &amp; Notifications</h1>' + takeFlash() + '<p>Settings for the <b>Request trade pricing</b> form and the <b>quote list</b> on your website.</p>' +
      '<table class="form-table"><tr><th>Send inquiries to</th><td><input type="email" class="regular-text" id="f-to" value="' + esc(f.to) + '"><p class="description">Every new inquiry is emailed here. Separate several addresses with commas.</p></td></tr>' +
      '<tr><th>Email subject</th><td><input type="text" class="regular-text" id="f-sub" value="' + esc(f.subject) + '"><p class="description">You can use {business}, {name} and {city}.</p></td></tr>' +
      '<tr><th>Auto-reply to customer</th><td><label class="toggle"><input type="checkbox" id="f-auto"' + (f.autoReply ? ' checked' : '') + '><span></span></label> <span class="description" style="margin-left:8px">Send the business a confirmation email</span></td></tr>' +
      '<tr><th>Thank-you message</th><td><textarea class="large-text" rows="3" id="f-conf">' + esc(f.confirm) + '</textarea><p class="description">Shown on the website after the form is sent.</p></td></tr>' +
      '<tr><th>Form fields</th><td><p style="margin:0">Business name*, Business type*, Contact person*, Email*, Phone, City*, Expected volume, Message, Products from the quote list</p></td></tr>' +
      '<tr><th>Spam protection</th><td><label><input type="checkbox" checked> Turnstile anti-spam check (invisible to visitors)</label></td></tr></table>' +
      '<p class="submit"><button class="button button-primary" id="f-save">Save Changes</button></p></div>';
    $('#f-save').onclick = function () { f.to = $('#f-to').value; f.subject = $('#f-sub').value; f.autoReply = $('#f-auto').checked; f.confirm = $('#f-conf').value; save(); flash = ['success', 'Settings saved.']; VIEWS['form-settings'](); };
    return 'Form & Notifications';
  };

  /* ======================= Pages & Bricks ======================= */
  VIEWS.pages = function (arg, q) {
    var status = q.post_status || 'all';
    var list = S.pages.filter(function (p) { return status === 'all' ? p.status !== 'trash' : p.status === status; });
    var c = { all: 0 }; S.pages.forEach(function (p) { c[p.status] = (c[p.status] || 0) + 1; if (p.status !== 'trash') c.all++; });
    var subs = ['all', 'publish', 'draft', 'trash'].filter(function (k) { return k === 'all' || c[k]; }).map(function (k) { return '<li><a href="#/pages' + qs({ post_status: k === 'all' ? '' : k }) + '"' + (status === k ? ' class="current"' : '') + '>' + { all: 'All', publish: 'Published', draft: 'Drafts', trash: 'Trash' }[k] + ' <span class="count">(' + c[k] + ')</span></a></li>'; }).join(' | ');
    var rows = list.map(function (p) {
      var states = [];
      if (p.front) states.push('Front Page'); if (p.status === 'draft') states.push('Draft'); states.push('Bricks');
      var actions = p.status === 'trash' ? '<span><a href="#" data-pact="restore" data-id="' + p.id + '">Restore</a></span>' : '<span><a href="#/page/' + p.id + '">Edit</a> | </span><span><a href="#/bricks/' + p.id + '"><b>Edit with Bricks</b></a> | </span>' + (p.front ? '' : '<span class="trash"><a href="#" data-pact="trash" data-id="' + p.id + '">Trash</a> | </span>') + '<span><a href="../preview/' + (p.front ? '' : '?p=' + p.id) + '" target="_blank">View</a></span>';
      return '<tr><th class="check-column"><input type="checkbox"></th><td class="column-primary"><strong><a class="row-title" href="#/bricks/' + p.id + '">' + esc(p.title) + '</a> — <span class="post-state">' + states.join(', ') + '</span></strong><div class="row-actions">' + actions + '</div></td><td class="hide-mobile" style="width:14%">' + esc(S.settings.user) + '</td><td class="hide-mobile" style="width:8%"><span aria-hidden="true">—</span></td><td class="column-date hide-mobile">' + (p.status === 'publish' ? 'Published' : 'Last Modified') + '<br>' + slash(p.date.length > 10 ? p.date : p.date + 'T09:00') + '</td></tr>';
    }).join('');
    root.innerHTML = '<div class="wrap"><h1 class="wp-heading-inline">Pages</h1> <a href="#/page-new" class="page-title-action">Add New Page</a><hr class="wp-header-end">' + takeFlash() +
      '<ul class="subsubsub">' + subs + '</ul><form class="search-box"><input type="search"><button class="button" type="button">Search Pages</button></form>' +
      '<div class="tablenav top"><div class="actions"><select><option>Bulk actions</option><option>Edit</option><option>Move to Trash</option></select><button class="button">Apply</button></div><div class="tablenav-pages"><span class="displaying-num">' + list.length + ' items</span></div></div>' +
      '<table class="wp-list-table widefat fixed striped pages"><thead><tr><td class="check-column"><input type="checkbox"></td><th class="column-primary">Title</th><th class="hide-mobile" style="width:14%">Author</th><th class="hide-mobile" style="width:8%"><span class="dashicons dashicons-admin-comments" style="color:#646970"></span></th><th class="column-date hide-mobile">Date</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
    $$('[data-pact]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); var p = S.pages.filter(function (x) { return x.id === a.getAttribute('data-id'); })[0]; if (a.getAttribute('data-pact') === 'trash') { p.prev = p.status; p.status = 'trash'; flash = ['success', '1 page moved to the Trash.']; } else { p.status = p.prev || 'draft'; flash = ['success', '1 page restored.']; } save(); VIEWS.pages(arg, q); }; });
    return 'Pages';
  };
  VIEWS['page-new'] = function () {
    var id = 'page-' + Date.now().toString(36);
    S.pages.push({ id: id, title: '', slug: '', status: 'draft', date: now(), sections: [
      { id: 's-' + id + '-1', label: 'Page header', layout: 'stack', style: { bg: '#1f3524', fg: '#f3efe4', pad: 'm' }, els: [{ id: 'e' + (S.nextId.el++), type: 'heading', text: 'New page', tag: 'h1', size: 'xl', align: 'left' }, { id: 'e' + (S.nextId.el++), type: 'text', text: 'Introduce this page in one or two sentences.' }] },
      { id: 's-' + id + '-2', label: 'Content', layout: 'stack', style: { bg: '#ffffff', fg: '#1b241c', pad: 'm' }, els: [{ id: 'e' + (S.nextId.el++), type: 'heading', text: 'Section heading', tag: 'h2', size: 'l', align: 'left' }, { id: 'e' + (S.nextId.el++), type: 'text', text: 'Click any text in Bricks to edit it.' }] }
    ] });
    save(); location.replace('#/page/' + id); return 'Add New Page';
  };
  VIEWS.page = function (arg) {
    var p = S.pages.filter(function (x) { return x.id === arg; })[0];
    if (!p) { root.innerHTML = '<div class="wrap"><h1>Page not found</h1></div>'; return 'Not found'; }
    root.innerHTML = '<div class="wrap"><h1 class="wp-heading-inline">Edit Page</h1> <a href="#/page-new" class="page-title-action">Add New Page</a><hr class="wp-header-end">' + takeFlash() +
      '<div id="poststuff"><div class="columns-2"><div><div id="titlediv"><input type="text" id="title" value="' + esc(p.title) + '" placeholder="Add title"><div id="edit-slug-box"><strong>Permalink:</strong> <a href="../preview/' + (p.front ? '' : '?p=' + p.id) + '" target="_blank">https://verdevirtus.hr/' + esc(p.slug || slugify(p.title)) + (p.slug || p.title ? '/' : '') + '</a></div></div>' +
      '<div class="postbox"><div class="inside" style="text-align:center;padding:48px 20px"><div style="width:56px;height:56px;background:#ffd64f;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;font:800 28px Georgia,serif;color:#16181d;margin-bottom:12px">B</div><h2 style="margin:0 0 6px;font-weight:400">This page is built with Bricks</h2><p style="color:#646970;margin:0 auto 18px;max-width:460px">Open the visual builder to change text, images, colours and sections. What you see in the builder is exactly what visitors see.</p><a href="#/bricks/' + p.id + '" class="button button-primary button-large" style="font-size:14px;padding:0 20px">Edit with Bricks</a></div></div>' +
      '<div class="postbox"><div class="postbox-header"><h2>Page sections</h2></div><div class="inside"><ul style="margin:0;padding-left:18px">' + p.sections.map(function (s) { return '<li>' + esc(s.label) + ' <span style="color:#646970">(' + s.els.length + ' elements)</span></li>'; }).join('') + '</ul></div></div></div>' +
      '<div><div class="postbox" id="submitdiv"><div class="postbox-header"><h2>Publish</h2></div><div class="inside"><div class="misc-pub-section">' + di('post-status') + 'Status: <select id="pg-status"><option value="publish"' + (p.status === 'publish' ? ' selected' : '') + '>Published</option><option value="draft"' + (p.status === 'draft' ? ' selected' : '') + '>Draft</option></select></div><div class="misc-pub-section">' + di('visibility') + 'Visibility: <b>Public</b></div><div class="misc-pub-section">' + di('calendar-alt') + 'Published on: <b>' + short(p.date.length > 10 ? p.date : p.date + 'T09:00') + '</b></div><div id="major-publishing-actions"><span></span><button class="button button-primary button-large" id="pg-save">Update</button></div></div></div>' +
      box('pageparentdiv', 'Page Attributes', '<p style="margin-top:0"><b>Parent</b></p><select style="width:100%"><option>(no parent)</option></select><p><b>Template</b></p><select style="width:100%"><option>Bricks – Canvas</option><option>Default template</option></select>') + '</div></div></div></div>';
    $('#pg-save').onclick = function () { p.title = $('#title').value.trim() || 'Untitled'; if (!p.slug && !p.front) p.slug = slugify(p.title); p.status = $('#pg-status').value; log('Page <b>' + esc(p.title) + '</b> updated'); save(); flash = ['success', 'Page updated. <a href="../preview/' + (p.front ? '' : '?p=' + p.id) + '" target="_blank">View page</a>']; VIEWS.page(arg); };
    return 'Edit Page “' + p.title + '”';
  };
  VIEWS.bricks = function (arg) {
    VIEWS.pages('', {});
    openBricks(arg || 'home');
    return 'Bricks Builder';
  };
  VIEWS['bricks-home'] = function () {
    root.innerHTML = '<div class="wrap"><h1>Bricks · Getting Started</h1>' + takeFlash() +
      '<div class="welcome-panel"><div class="welcome-panel-header" style="background:#16181d"><h2>Build and edit your pages visually</h2><p>Click any page below to open it in the Bricks builder. Click on text to type, pick images from your Media Library, and press Save. Changes go live right away.</p></div>' +
      '<div class="welcome-panel-column-container">' + S.pages.filter(function (p) { return p.status !== 'trash'; }).map(function (p) { return '<div class="welcome-panel-column" style="grid-template-columns:40px 1fr"><div class="welcome-panel-icon" style="width:40px;height:40px;background:#ffd64f;color:#16181d">' + di('admin-page') + '</div><div><h3>' + esc(p.title || 'Untitled') + '</h3><p>' + p.sections.length + ' sections' + (p.front ? ' · Homepage' : '') + '</p><a href="#/bricks/' + p.id + '">Edit with Bricks →</a></div></div>'; }).join('') + '</div></div></div>';
    return 'Bricks';
  };
  VIEWS['bricks-templates'] = function () {
    root.innerHTML = '<div class="wrap"><h1 class="wp-heading-inline">Templates</h1> <a class="page-title-action" href="#">Add New</a><hr class="wp-header-end"><p>Templates control parts that repeat on every page, like the header and footer.</p><table class="wp-list-table widefat fixed striped"><thead><tr><th class="column-primary">Title</th><th>Type</th><th>Conditions</th></tr></thead><tbody><tr><td><strong><a class="row-title" href="#">Header</a></strong></td><td>Header</td><td>Entire website</td></tr><tr><td><strong><a class="row-title" href="#">Footer</a></strong></td><td>Footer</td><td>Entire website</td></tr><tr><td><strong><a class="row-title" href="#">Single product</a></strong></td><td>Single</td><td>All products</td></tr><tr><td><strong><a class="row-title" href="#">Product category archive</a></strong></td><td>Archive</td><td>All product categories</td></tr></tbody></table></div>';
    return 'Templates';
  };

  /* ---------- Bricks builder ---------- */
  var EL_TYPES = [
    ['heading', 'Heading', 'heading'], ['text', 'Basic Text', 'editor-paragraph'], ['button', 'Button', 'button'], ['image', 'Image', 'format-image'],
    ['eyebrow', 'Label', 'tag'], ['spacer', 'Spacer', 'image-flip-vertical'], ['products', 'Products', 'archive'], ['categories', 'Categories', 'category']
  ];
  var EL_ICON = { heading: 'heading', text: 'editor-paragraph', button: 'button', image: 'format-image', eyebrow: 'tag', spacer: 'image-flip-vertical', products: 'archive', categories: 'category' };
  var EL_NAME = { heading: 'Heading', text: 'Basic Text', button: 'Button', image: 'Image', eyebrow: 'Label', spacer: 'Spacer', products: 'Products (WooCommerce)', categories: 'Product Categories' };
  function newEl(type) {
    var d = { heading: { text: 'New heading', tag: 'h2', size: 'l', align: 'left' }, text: { text: 'Write something about your products here.' }, button: { text: 'Request trade pricing', link: '#quote', variant: 'dark' }, image: { src: IMG + 'shop.webp', alt: '' }, eyebrow: { text: 'Small label' }, spacer: {}, products: { cat: 'all', limit: 4 }, categories: {} }[type];
    var e = { id: 'e' + (S.nextId.el++), type: type }; for (var k in d) e[k] = d[k]; return e;
  }
  function openBricks(pageId) {
    var page = S.pages.filter(function (p) { return p.id === pageId; })[0] || S.pages[0];
    BX = { pageId: page.id, page: clone(page), sel: null, device: window.innerWidth <= 782 ? 'mobile' : 'desktop', hist: [], fut: [], dirty: false };
    document.body.classList.add('bricks-open');
    $('#bricks').classList.add('open');
    document.title = 'Bricks: ' + page.title + ' ‹ ' + S.settings.title;
    bxRender();
  }
  function closeBricks(silent) {
    if (!BX) return;
    if (!silent && BX.dirty && !confirm('You have unsaved changes. Leave the builder without saving?')) return false;
    BX = null; $('#bricks').classList.remove('open'); $('#bricks').innerHTML = ''; document.body.classList.remove('bricks-open');
    if (!silent && parse().name === 'bricks') location.hash = '#/pages';
    return true;
  }
  function bxFind(elId) { for (var i = 0; i < BX.page.sections.length; i++) { var s = BX.page.sections[i]; for (var j = 0; j < s.els.length; j++) if (s.els[j].id === elId) return { sec: s, si: i, el: s.els[j], ei: j }; } return null; }
  function bxSec(id) { for (var i = 0; i < BX.page.sections.length; i++) if (BX.page.sections[i].id === id) return { sec: BX.page.sections[i], si: i }; return null; }
  function snap() { BX.hist.push(JSON.stringify(BX.page)); if (BX.hist.length > 80) BX.hist.shift(); BX.fut = []; }
  function mut(fn) { snap(); fn(); BX.dirty = true; bxRender(); }
  function seg(name, val, opts) { return '<div class="bx-seg" data-seg="' + name + '">' + opts.map(function (o) { return '<button type="button" data-v="' + o[0] + '" class="' + (String(val) === String(o[0]) ? 'on' : '') + '" title="' + o[1] + '">' + o[1] + '</button>'; }).join('') + '</div>'; }
  var BG = ['#ffffff', '#f6f3ec', '#eef3e8', '#1f3524', '#14231a', '#b9d58f'];
  var FG = [['', 'Default'], ['#1f3524', 'Green'], ['#7fa650', 'Matcha'], ['#1b241c', 'Ink'], ['#f3efe4', 'Cream']];

  function bxPanel() {
    var s = BX.sel;
    if (s && s.el) {
      var f = bxFind(s.el); if (!f) { BX.sel = null; return bxPanel(); }
      var e = f.el, h = '';
      if (e.type === 'heading' || e.type === 'text' || e.type === 'eyebrow') h += '<div class="bx-field"><label>Text</label><textarea data-prop="text">' + esc(e.text) + '</textarea></div>';
      if (e.type === 'heading') h += '<div class="bx-field"><label>HTML tag</label>' + seg('tag', e.tag, [['h1', 'H1'], ['h2', 'H2'], ['h3', 'H3'], ['h4', 'H4']]) + '</div><div class="bx-field"><label>Size</label>' + seg('size', e.size, [['xl', 'XL'], ['l', 'L'], ['m', 'M']]) + '</div><div class="bx-field"><label>Color</label><div class="bx-colors">' + FG.map(function (c) { return '<button type="button" data-color="' + c[0] + '" title="' + c[1] + '" class="' + ((e.color || '') === c[0] ? 'on' : '') + '" style="background:' + (c[0] || 'linear-gradient(135deg,#fff 50%,#1b241c 50%)') + '"></button>'; }).join('') + '</div></div>';
      if (e.type === 'heading' || e.type === 'text' || e.type === 'eyebrow') h += '<div class="bx-field"><label>Text align</label>' + seg('align', e.align || 'left', [['left', 'Left'], ['center', 'Center'], ['right', 'Right']]) + '</div>';
      if (e.type === 'button') h += '<div class="bx-field"><label>Text</label><input type="text" data-prop="text" value="' + esc(e.text) + '"></div><div class="bx-field"><label>Link to</label><select data-prop="link">' + [['#quote', 'Request trade pricing form'], ['#products', 'Products section'], ['#cat-matcha', 'Matcha products'], ['#cat-granola', 'Granola products'], ['#cat-straws', 'Rice straws'], ['#cat-equipment', 'Bar equipment'], [VV.PARTNER, 'Espresso Coffee Shop (partner)']].map(function (o) { return '<option value="' + o[0] + '"' + (e.link === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></div><div class="bx-field"><label>Style</label>' + seg('variant', e.variant, [['dark', 'Dark'], ['light', 'Light'], ['ghost', 'Outline']]) + '</div>';
      if (e.type === 'image') h += '<div class="bx-field"><label>Image</label><div class="bx-imgpick">' + mediaItems().map(function (m) { return '<img src="' + esc(m.src) + '" data-img="' + esc(m.src) + '" class="' + (m.src === e.src ? 'on' : '') + '" alt="">'; }).join('') + '</div></div><div class="bx-field"><label>Alt text (for Google)</label><input type="text" data-prop="alt" value="' + esc(e.alt || '') + '"></div>';
      if (e.type === 'products') h += '<div class="bx-hint">Products come straight from <b>WooCommerce</b>. Edit them in Products and they update here automatically.</div><div class="bx-field"><label>Category</label><select data-prop="cat"><option value="all">All products</option>' + S.cats.map(function (k) { return '<option value="' + k.id + '"' + (e.cat === k.id ? ' selected' : '') + '>' + esc(k.name) + '</option>'; }).join('') + '</select></div><div class="bx-field"><label>Products to show</label>' + seg('limit', e.limit, [[4, '4'], [8, '8'], [12, '12']]) + '</div>';
      if (e.type === 'categories') h += '<div class="bx-hint">Shows every product category with its first product image. Manage categories in <b>Products › Categories</b>.</div>';
      if (e.type === 'spacer') h += '<div class="bx-hint">Adds vertical space between elements.</div>';
      h += '<button class="bx-btn" data-op="dup-el" style="width:100%;justify-content:center;background:#2b2f38;margin-top:6px">' + di('admin-page') + 'Duplicate</button><button class="bx-del" data-op="del-el">Delete element</button>';
      return { title: EL_NAME[e.type], sub: 'in ' + f.sec.label, body: h };
    }
    if (s && s.sec) {
      var r = bxSec(s.sec); if (!r) { BX.sel = null; return bxPanel(); }
      var sc = r.sec, st = sc.style || {};
      var b = '<div class="bx-field"><label>Section name</label><input type="text" data-sprop="label" value="' + esc(sc.label) + '"></div>' +
        '<div class="bx-field"><label>Layout</label>' + seg('layout', sc.layout, [['stack', 'Stacked'], ['split', 'Text + image']]) + '</div>' +
        '<div class="bx-field"><label>Background</label><div class="bx-colors">' + BG.map(function (c) { return '<button type="button" data-bg="' + c + '" class="' + (st.bg === c ? 'on' : '') + '" style="background:' + c + '"></button>'; }).join('') + '<input type="color" data-bgpick value="' + (st.bg || '#ffffff') + '" title="Custom colour"></div></div>' +
        '<div class="bx-field"><label>Text colour</label>' + seg('fg', st.fg === '#f3efe4' ? 'light' : 'dark', [['dark', 'Dark'], ['light', 'Light']]) + '</div>' +
        '<div class="bx-field"><label>Height</label>' + seg('pad', st.pad || 'm', [['m', 'Normal'], ['l', 'Full screen']]) + '</div>' +
        '<div class="bx-cat">Add element to this section</div><div class="bx-elements">' + EL_TYPES.map(function (t) { return '<button class="bx-element" data-add="' + t[0] + '">' + di(t[2]) + t[1] + '</button>'; }).join('') + '</div>' +
        '<div style="display:flex;gap:6px"><button class="bx-btn" data-op="sec-up" style="flex:1;justify-content:center;background:#2b2f38">' + di('arrow-up-alt2') + 'Up</button><button class="bx-btn" data-op="sec-down" style="flex:1;justify-content:center;background:#2b2f38">' + di('arrow-down-alt2') + 'Down</button><button class="bx-btn" data-op="sec-dup" style="flex:1;justify-content:center;background:#2b2f38">' + di('admin-page') + 'Copy</button></div><button class="bx-del" data-op="sec-del">Delete section</button>';
      return { title: 'Section', sub: sc.label, body: b };
    }
    return { title: 'Elements', sub: '', body: '<input type="search" class="bx-search" placeholder="Search elements" id="bx-search"><div class="bx-hint"><b>How to edit:</b> click any text on the page and type. Click a section to change its colours. Add elements from here, then press <b>Save</b>.</div><div class="bx-cat">Layout</div><div class="bx-elements"><button class="bx-element" data-add="section">' + di('align-wide') + 'Section</button><button class="bx-element" data-add="split">' + di('columns') + 'Text + Image</button></div><div class="bx-cat">Basic</div><div class="bx-elements">' + EL_TYPES.slice(0, 6).map(function (t) { return '<button class="bx-element" data-add="' + t[0] + '" data-name="' + t[1].toLowerCase() + '">' + di(t[2]) + t[1] + '</button>'; }).join('') + '</div><div class="bx-cat">WooCommerce</div><div class="bx-elements">' + EL_TYPES.slice(6).map(function (t) { return '<button class="bx-element" data-add="' + t[0] + '" data-name="' + t[1].toLowerCase() + '">' + di(t[2]) + t[1] + '</button>'; }).join('') + '</div>' };
  }
  function bxTree() {
    return '<ul class="bx-tree">' + BX.page.sections.map(function (s) {
      var on = BX.sel && BX.sel.sec === s.id && !BX.sel.el;
      return '<li><div class="node' + (on ? ' on' : '') + '" data-tsec="' + s.id + '">' + di('align-wide') + esc(s.label) + '<span class="ops"><button data-op="sec-up" data-sid="' + s.id + '" title="Move up">' + di('arrow-up-alt2') + '</button><button data-op="sec-down" data-sid="' + s.id + '" title="Move down">' + di('arrow-down-alt2') + '</button></span></div><ul class="bx-tree child">' + s.els.map(function (e) {
        var lab = e.text ? String(e.text).slice(0, 26) : EL_NAME[e.type];
        return '<li><div class="node' + (BX.sel && BX.sel.el === e.id ? ' on' : '') + '" data-tel="' + e.id + '" data-tsec="' + s.id + '">' + di(EL_ICON[e.type]) + esc(lab) + '<span class="ops"><button data-op="el-up" data-eid="' + e.id + '" title="Move up">' + di('arrow-up-alt2') + '</button><button data-op="el-down" data-eid="' + e.id + '" title="Move down">' + di('arrow-down-alt2') + '</button><button data-op="del-el" data-eid="' + e.id + '" title="Delete">' + di('trash') + '</button></span></div></li>';
      }).join('') + '</ul></li>';
    }).join('') + '</ul>';
  }
  function bxCanvas() {
    var c = $('#bx-canvas'); if (!c) return;
    c.className = 'bx-canvas vv-site ' + BX.device + (BX.device !== 'desktop' ? ' is-' + BX.device : '');
    c.innerHTML = VV.renderPage(S, BX.page, true);
    $$('[data-sec]', c).forEach(function (n) { var r = bxSec(n.getAttribute('data-sec')); n.insertAdjacentHTML('afterbegin', '<span class="bx-sec-label">' + esc(r ? r.sec.label : 'Section') + '</span>'); });
    if (BX.sel) {
      var sn = BX.sel.el ? c.querySelector('[data-el="' + BX.sel.el + '"]') : c.querySelector('[data-sec="' + BX.sel.sec + '"]');
      if (sn) {
        sn.classList.add('bx-sel');
        var f = BX.sel.el && bxFind(BX.sel.el);
        if (f && ['heading', 'text', 'eyebrow', 'button'].indexOf(f.el.type) > -1) {
          sn.setAttribute('contenteditable', 'true'); sn.spellcheck = false;
          var snapped = false;
          sn.onfocus = function () { if (!snapped) { snap(); snapped = true; } };
          sn.oninput = function () { f.el.text = sn.innerText.replace(/\n+$/, ''); BX.dirty = true; var ta = $('#bricks [data-prop="text"]'); if (ta) ta.value = f.el.text; bxMarkDirty(); };
          sn.onkeydown = function (e) { if (e.key === 'Enter' && f.el.type !== 'text') { e.preventDefault(); sn.blur(); } if (e.key === 'Escape') sn.blur(); };
          sn.onpaste = function (e) { e.preventDefault(); document.execCommand('insertText', false, (e.clipboardData || window.clipboardData).getData('text')); };
        }
      }
    }
  }
  function bxMarkDirty() { var b = $('#bx-save'); if (b) { b.classList.remove('saved'); b.innerHTML = di('saved') + 'Save'; } }
  function bxRender() {
    if (!BX) return;
    var wrap = $('.bx-canvas-wrap'), scroll = wrap ? wrap.scrollTop : 0;
    var p = bxPanel();
    $('#bricks').innerHTML = '<div class="bx-toolbar"><div class="grp"><span class="bx-logo">B</span><button class="bx-btn" data-op="elements" title="Elements">' + di('plus-alt2') + '<span class="bx-hide-sm">Elements</span></button><select id="bx-page" class="bx-hide-sm" style="background-color:#2b2f38;border-color:#3a3f4a;color:#fff;font-size:13px;min-height:30px;margin-left:6px">' + S.pages.filter(function (x) { return x.status !== 'trash'; }).map(function (x) { return '<option value="' + x.id + '"' + (x.id === BX.pageId ? ' selected' : '') + '>Page: ' + esc(x.title || 'Untitled') + '</option>'; }).join('') + '</select></div>' +
      '<div class="grp">' + [['desktop', 'desktop', 'Desktop'], ['tablet', 'tablet', 'Tablet'], ['mobile', 'smartphone', 'Mobile']].map(function (d) { return '<button class="bx-btn' + (BX.device === d[0] ? ' active' : '') + '" data-device="' + d[0] + '" title="' + d[2] + '">' + di(d[1]) + '</button>'; }).join('') + '</div>' +
      '<div class="grp"><button class="bx-btn" data-op="undo" title="Undo (Ctrl+Z)"' + (BX.hist.length ? '' : ' style="opacity:.4"') + '>' + di('undo') + '</button><button class="bx-btn" data-op="redo" title="Redo"' + (BX.fut.length ? '' : ' style="opacity:.4"') + '>' + di('redo') + '</button><a class="bx-btn bx-hide-sm" href="../preview/' + (BX.page.front ? '' : '?p=' + BX.pageId) + '" target="_blank" title="View on site" id="bx-view">' + di('visibility') + '</a><button class="bx-btn" data-op="exit" title="Back to WordPress">' + di('wordpress') + '<span class="bx-hide-sm">Exit</span></button><button class="bx-btn bx-save' + (BX.dirty ? '' : ' saved') + '" id="bx-save" data-op="save">' + di(BX.dirty ? 'saved' : 'yes') + (BX.dirty ? 'Save' : 'Saved') + '</button></div></div>' +
      '<div class="bx-body"><div class="bx-panel' + (BX.panelOpen ? ' open' : '') + '"><div class="bx-panel-head"><span>' + (BX.sel ? '<button class="bx-btn" data-op="back" style="height:24px;min-width:24px;padding:0;margin-right:4px" title="Back to elements">' + di('arrow-left-alt2') + '</button>' : '') + esc(p.title) + '</span><small>' + esc(p.sub) + '</small></div><div class="bx-panel-body">' + p.body + '</div></div>' +
      '<div class="bx-canvas-wrap"><div id="bx-canvas"></div></div>' +
      '<div class="bx-structure"><div class="bx-panel-head"><span>Structure</span><small>' + BX.page.sections.length + ' sections</small></div><div class="bx-panel-body" style="padding:0">' + bxTree() + '</div></div></div>';
    bxCanvas();
    var nw = $('.bx-canvas-wrap'); if (nw) nw.scrollTop = scroll;
    bxBind();
  }
  function bxSelect(sel) { BX.sel = sel; bxRender(); var n = sel && (sel.el ? $('#bx-canvas [data-el="' + sel.el + '"]') : $('#bx-canvas [data-sec="' + sel.sec + '"]')); if (n && n.scrollIntoViewIfNeeded) n.scrollIntoViewIfNeeded(); else if (n) n.scrollIntoView({ block: 'nearest' }); }
  function bxAdd(type) {
    mut(function () {
      if (type === 'section' || type === 'split') {
        var sid = 's-' + (S.nextId.el++);
        var sec = { id: sid, label: type === 'split' ? 'Text + image' : 'New section', layout: type === 'split' ? 'split' : 'stack', style: { bg: '#ffffff', fg: '#1b241c', pad: 'm' }, els: [newEl('heading'), newEl('text')] };
        if (type === 'split') { sec.els.push(newEl('button')); sec.els.push(newEl('image')); }
        var at = BX.sel ? bxSec(BX.sel.sec).si + 1 : BX.page.sections.length;
        BX.page.sections.splice(at, 0, sec); BX.sel = { sec: sid };
        return;
      }
      var e = newEl(type), target;
      if (BX.sel && BX.sel.el) { var f = bxFind(BX.sel.el); f.sec.els.splice(f.ei + 1, 0, e); target = f.sec; }
      else if (BX.sel && BX.sel.sec) { target = bxSec(BX.sel.sec).sec; target.els.push(e); }
      else { target = { id: 's-' + (S.nextId.el++), label: 'New section', layout: 'stack', style: { bg: '#ffffff', fg: '#1b241c', pad: 'm' }, els: [e] }; BX.page.sections.push(target); }
      BX.sel = { sec: target.id, el: e.id };
    });
    setTimeout(function () { var n = $('#bx-canvas .bx-sel'); if (n) n.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 30);
  }
  function bxSave() {
    for (var i = 0; i < S.pages.length; i++) if (S.pages[i].id === BX.pageId) { BX.page.date = now(); S.pages[i] = clone(BX.page); }
    log('Page <b>' + esc(BX.page.title) + '</b> updated in Bricks'); S.ui.guideDone.bricks = true; save();
    BX.dirty = false; bxRender(); toast('Saved. Your changes are live on the website.');
  }
  function bxBind() {
    var B = $('#bricks');
    B.onclick = function (e) {
      var t = e.target;
      var op = t.closest('[data-op]');
      if (op) {
        e.preventDefault(); e.stopPropagation();
        var o = op.getAttribute('data-op');
        if (o === 'save') return bxSave();
        if (o === 'exit') { if (closeBricks()) { } return; }
        if (o === 'back') return bxSelect(null);
        if (o === 'elements') { if (window.innerWidth <= 600) { BX.panelOpen = !BX.panelOpen; $('.bx-panel').classList.toggle('open', BX.panelOpen); if (BX.sel) bxSelect(null); return; } return bxSelect(null); }
        if (o === 'undo') { if (!BX.hist.length) return; BX.fut.push(JSON.stringify(BX.page)); BX.page = JSON.parse(BX.hist.pop()); BX.dirty = true; return bxRender(); }
        if (o === 'redo') { if (!BX.fut.length) return; BX.hist.push(JSON.stringify(BX.page)); BX.page = JSON.parse(BX.fut.pop()); BX.dirty = true; return bxRender(); }
        var eid = op.getAttribute('data-eid') || (BX.sel && BX.sel.el), sid = op.getAttribute('data-sid') || (BX.sel && BX.sel.sec);
        if (o === 'del-el') return mut(function () { var f = bxFind(eid); f.sec.els.splice(f.ei, 1); BX.sel = { sec: f.sec.id }; });
        if (o === 'dup-el') return mut(function () { var f = bxFind(eid); var c = clone(f.el); c.id = 'e' + (S.nextId.el++); f.sec.els.splice(f.ei + 1, 0, c); BX.sel = { sec: f.sec.id, el: c.id }; });
        if (o === 'el-up' || o === 'el-down') return mut(function () { var f = bxFind(eid), j = f.ei + (o === 'el-up' ? -1 : 1); if (j < 0 || j >= f.sec.els.length) return; f.sec.els.splice(f.ei, 1); f.sec.els.splice(j, 0, f.el); });
        if (o === 'sec-up' || o === 'sec-down') return mut(function () { var r = bxSec(sid), j = r.si + (o === 'sec-up' ? -1 : 1); if (j < 0 || j >= BX.page.sections.length) return; BX.page.sections.splice(r.si, 1); BX.page.sections.splice(j, 0, r.sec); });
        if (o === 'sec-dup') return mut(function () { var r = bxSec(sid), c = clone(r.sec); c.id = 's-' + (S.nextId.el++); c.label += ' (copy)'; c.els.forEach(function (x) { x.id = 'e' + (S.nextId.el++); }); BX.page.sections.splice(r.si + 1, 0, c); BX.sel = { sec: c.id }; });
        if (o === 'sec-del') { if (!confirm('Delete this section and everything in it?')) return; return mut(function () { var r = bxSec(sid); BX.page.sections.splice(r.si, 1); BX.sel = null; }); }
        return;
      }
      var add = t.closest('[data-add]'); if (add) { bxAdd(add.getAttribute('data-add')); if (window.innerWidth <= 600) BX.panelOpen = false; return; }
      var dv = t.closest('[data-device]'); if (dv) { BX.device = dv.getAttribute('data-device'); return bxRender(); }
      var sg = t.closest('.bx-seg button'); if (sg) {
        var name = sg.parentNode.getAttribute('data-seg'), v = sg.getAttribute('data-v');
        return mut(function () {
          if (BX.sel.el) { var f = bxFind(BX.sel.el); f.el[name] = name === 'limit' ? +v : v; }
          else { var r = bxSec(BX.sel.sec).sec; if (name === 'layout') r.layout = v; else if (name === 'fg') r.style.fg = v === 'light' ? '#f3efe4' : '#1b241c'; else r.style[name] = v; }
        });
      }
      var col = t.closest('[data-color]'); if (col) return mut(function () { bxFind(BX.sel.el).el.color = col.getAttribute('data-color'); });
      var bg = t.closest('[data-bg]'); if (bg) return mut(function () { var r = bxSec(BX.sel.sec).sec, c = bg.getAttribute('data-bg'); r.style.bg = c; r.style.fg = ['#1f3524', '#14231a'].indexOf(c) > -1 ? '#f3efe4' : '#1b241c'; });
      var im = t.closest('[data-img]'); if (im) return mut(function () { bxFind(BX.sel.el).el.src = im.getAttribute('data-img'); });
      var tn = t.closest('.bx-tree .node'); if (tn) return bxSelect(tn.getAttribute('data-tel') ? { sec: tn.getAttribute('data-tsec'), el: tn.getAttribute('data-tel') } : { sec: tn.getAttribute('data-tsec') });
      var cv = t.closest('#bx-canvas');
      if (cv) {
        var a = t.closest('a,button'); if (a) e.preventDefault();
        var en = t.closest('[data-el]'), sn = t.closest('[data-sec]');
        if (en) { if (BX.sel && BX.sel.el === en.getAttribute('data-el')) return; bxSelect({ sec: sn.getAttribute('data-sec'), el: en.getAttribute('data-el') }); var ed = $('#bx-canvas [contenteditable]'); if (ed) { ed.focus(); var rg = document.createRange(); rg.selectNodeContents(ed); rg.collapse(false); var sl = window.getSelection(); sl.removeAllRanges(); sl.addRange(rg); } return; }
        if (sn) { if (BX.sel && !BX.sel.el && BX.sel.sec === sn.getAttribute('data-sec')) return; return bxSelect({ sec: sn.getAttribute('data-sec') }); }
      }
    };
    $$('[data-prop]', B).forEach(function (inp) {
      var snapped = false;
      inp.addEventListener('focus', function () { if (!snapped) { snap(); snapped = true; } });
      inp.addEventListener(inp.tagName === 'SELECT' ? 'change' : 'input', function () { var f = bxFind(BX.sel.el); f.el[inp.getAttribute('data-prop')] = inp.value; BX.dirty = true; bxMarkDirty(); bxCanvas(); if (inp.tagName === 'SELECT') bxRender(); });
    });
    $$('[data-sprop]', B).forEach(function (inp) { inp.addEventListener('focus', function () { snap(); }, { once: true }); inp.addEventListener('input', function () { bxSec(BX.sel.sec).sec[inp.getAttribute('data-sprop')] = inp.value; BX.dirty = true; bxMarkDirty(); $('.bx-structure .bx-panel-body').innerHTML = bxTree(); }); });
    var bp = $('[data-bgpick]', B); if (bp) bp.addEventListener('change', function () { var v = bp.value; mut(function () { var r = bxSec(BX.sel.sec).sec; r.style.bg = v; var n = parseInt(v.substr(1, 2), 16) * 299 + parseInt(v.substr(3, 2), 16) * 587 + parseInt(v.substr(5, 2), 16) * 114; r.style.fg = n / 1000 < 128 ? '#f3efe4' : '#1b241c'; }); });
    var srch = $('#bx-search', B); if (srch) srch.oninput = function () { var v = srch.value.toLowerCase(); $$('.bx-element', B).forEach(function (b) { b.style.display = b.textContent.toLowerCase().indexOf(v) > -1 ? '' : 'none'; }); };
    var pg = $('#bx-page', B); if (pg) pg.onchange = function () { if (BX.dirty && !confirm('You have unsaved changes. Switch page without saving?')) { pg.value = BX.pageId; return; } var id = pg.value; BX = null; location.hash = '#/bricks/' + id; };
    var vw = $('#bx-view', B); if (vw) vw.onclick = function () { if (BX.dirty) toast('Tip: press Save first to see your latest changes on the site'); };
  }
  document.addEventListener('keydown', function (e) {
    if (!BX) return;
    var editing = document.activeElement && (document.activeElement.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName));
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); bxSave(); return; }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !editing) { e.preventDefault(); $('[data-op="' + (e.shiftKey ? 'redo' : 'undo') + '"]').click(); return; }
    if (editing) return;
    if (e.key === 'Escape') bxSelect(null);
    if ((e.key === 'Delete' || e.key === 'Backspace') && BX.sel && BX.sel.el) { e.preventDefault(); $('[data-op="del-el"]').click(); }
  });
  window.addEventListener('beforeunload', function (e) { if (BX && BX.dirty) { e.preventDefault(); e.returnValue = ''; } });

  /* ======================= WooCommerce ======================= */
  VIEWS['wc-home'] = function () {
    var inq = S.inquiries.filter(function (i) { return !i.trash; });
    var month = inq.filter(function (i) { return i.date.slice(0, 7) === now().slice(0, 7); });
    var val = month.reduce(function (s, i) { return s + inquiryValue(i); }, 0);
    var tasks = [[true, 'Add your products', 'Matcha, granola and rice straws are in the catalog.', '#/products'], [true, 'Connect partner links', 'Bar equipment links to Espresso Coffee Shop.', '#/products?product_type=external'], [true, 'Set up the inquiry form', 'Inquiries are emailed to ' + S.forms.to + '.', '#/form-settings'], [S.plugins.some(function (p) { return p.id === 'wholesale' && p.active; }), 'Trade customer accounts (phase 2)', 'Let approved businesses log in and see their prices.', '#/plugins'], [false, 'Online payments (phase 2)', 'Card and Apple Pay checkout for trade orders.', '#/wc-settings?tab=payments']];
    root.innerHTML = '<div class="wrap"><h1>WooCommerce Home</h1>' + takeFlash() +
      '<div id="dashboard-widgets"><div class="col">' + box('wc-perf', 'Performance · this month', '<div class="stat-row"><div class="stat"><b>' + month.length + '</b><span>Trade inquiries</span></div><div class="stat"><b>' + money(val || 0) + '</b><span>Requested value</span></div><div class="stat"><b>' + inq.filter(function (i) { return i.status === 'replied' || i.status === 'quoted'; }).length + '</b><span>Answered</span></div></div><div class="stat-row"><div class="stat"><b>' + S.products.filter(function (p) { return p.status === 'publish' && p.type === 'simple'; }).length + '</b><span>Own products</span></div><div class="stat"><b>' + S.products.filter(function (p) { return p.status === 'publish' && p.type === 'external'; }).length + '</b><span>Partner products</span></div><div class="stat"><b>' + S.users.filter(function (u) { return u.role === 'Trade customer'; }).length + '</b><span>Trade customers</span></div></div>') +
      box('wc-top', 'Most requested products', '<ul class="dash-list">' + topProducts().map(function (t) { return '<li><img src="' + esc(t.p.img) + '" alt="" style="width:36px;height:36px;object-fit:cover"><div class="dl-main"><a href="#/product/' + t.p.id + '">' + esc(t.p.name) + '</a><div class="dl-sub">' + t.n + ' inquir' + (t.n > 1 ? 'ies' : 'y') + ' · ' + t.q + ' units requested</div></div></li>'; }).join('') + '</ul>') + '</div>' +
      '<div class="col">' + box('wc-tasks', 'Store setup', '<ul class="dash-list">' + tasks.map(function (t) { return '<li><span class="dashicons dashicons-' + (t[0] ? 'yes-alt' : 'marker') + '" style="color:' + (t[0] ? '#00a32a' : '#a7aaad') + '"></span><div class="dl-main"><a href="' + t[3] + '">' + t[1] + '</a><div class="dl-sub" style="white-space:normal">' + t[2] + '</div></div></li>'; }).join('') + '</ul>') + '</div></div></div>';
    return 'WooCommerce Home';
  };
  function topProducts() {
    var m = {};
    S.inquiries.forEach(function (i) { if (i.trash) return; i.items.forEach(function (it) { m[it.pid] = m[it.pid] || { n: 0, q: 0 }; m[it.pid].n++; m[it.pid].q += it.qty; }); });
    return Object.keys(m).map(function (k) { return { p: VV.product(S, k), n: m[k].n, q: m[k].q }; }).filter(function (x) { return x.p; }).sort(function (a, b) { return b.n - a.n || b.q - a.q; }).slice(0, 5);
  }
  VIEWS.orders = function () {
    root.innerHTML = '<div class="wrap"><h1 class="wp-heading-inline">Orders</h1><hr class="wp-header-end">' + notice('info', 'Verde Virtus starts as a <b>catalog + inquiry</b> website. Businesses request prices and you reply, so no online payments are needed yet. When you are ready, trade customers can order and pay online here (phase 2).') +
      '<div class="empty-state">' + di('cart') + '<h2>When you receive a new order, it will appear here.</h2><p>Until then, all requests arrive in <a href="#/inquiries">Trade Inquiries</a>.</p><a class="button button-primary" href="#/inquiries">View trade inquiries</a></div></div>';
    return 'Orders';
  };
  VIEWS.customers = function () {
    var tc = S.users.filter(function (u) { return u.role === 'Trade customer'; });
    var businesses = {};
    S.inquiries.forEach(function (i) { if (!i.trash) { var b = businesses[i.email] = businesses[i.email] || { i: i, n: 0, last: i.date }; b.n++; if (i.date > b.last) b.last = i.date; } });
    root.innerHTML = '<div class="wrap"><h1 class="wp-heading-inline">Customers</h1><hr class="wp-header-end"><p>Every business that has contacted you. Businesses with a trade account are marked.</p><table class="wp-list-table widefat fixed striped"><thead><tr><th class="column-primary">Business</th><th class="hide-mobile">Contact</th><th class="hide-mobile">City</th><th>Inquiries</th><th class="hide-mobile">Last active</th><th>Account</th></tr></thead><tbody>' +
      Object.keys(businesses).map(function (k) { var b = businesses[k], has = tc.some(function (u) { return u.email === k; }); return '<tr><td class="column-primary"><strong><a class="row-title" href="#/inquiry/' + b.i.id + '">' + esc(b.i.business) + '</a></strong><div style="color:#646970">' + esc(b.i.type) + '</div></td><td class="hide-mobile">' + esc(b.i.name) + '<br><a href="mailto:' + esc(k) + '">' + esc(k) + '</a></td><td class="hide-mobile">' + esc(b.i.city) + '</td><td>' + b.n + '</td><td class="hide-mobile">' + ago(b.last) + '</td><td>' + (has ? '<span class="status-badge replied">Trade account</span>' : '<span class="status-badge closed">Guest</span>') + '</td></tr>'; }).join('') + '</tbody></table></div>';
    return 'Customers';
  };
  VIEWS['wc-settings'] = function (arg, q) {
    var tab = q.tab || 'general';
    var tabs = [['general', 'General'], ['products', 'Products'], ['emails', 'Emails'], ['payments', 'Payments'], ['shipping', 'Shipping'], ['advanced', 'Advanced']];
    var body = '';
    if (tab === 'general') body = '<h2>Store Address</h2><p>This is where your business is located.</p><table class="form-table"><tr><th>Address line 1</th><td><input type="text" class="regular-text" value="Getaldićeva 12"></td></tr><tr><th>City</th><td><input type="text" class="regular-text" value="Dubrovnik"></td></tr><tr><th>Country / State</th><td><select style="width:25em"><option>Croatia</option></select></td></tr><tr><th>Postcode / ZIP</th><td><input type="text" class="regular-text" value="20000"></td></tr></table><h2>Currency options</h2><table class="form-table"><tr><th>Currency</th><td><select style="width:25em"><option>Euro (€)</option></select></td></tr><tr><th>Currency position</th><td><select style="width:25em"><option>Left (€99.99)</option><option>Right with space (99,99 €)</option></select></td></tr></table>';
    if (tab === 'products') body = '<h2>Wholesale price display</h2><table class="form-table"><tr><th>Show prices on the website</th><td><label class="toggle"><input type="checkbox" id="show-prices"' + (S.settings.showPrices ? ' checked' : '') + '><span></span></label><p class="description">Off: product cards show “Trade price on request” and businesses ask for a quote.<br>On: everyone can see your trade prices.</p></td></tr><tr><th>Quote button text</th><td><input type="text" class="regular-text" value="Add to quote list"></td></tr><tr><th>Partner products</th><td><label><input type="checkbox" checked> Open partner links in a new tab</label><br><label><input type="checkbox" checked> Show “Partner · Espresso Coffee Shop” label</label></td></tr></table>';
    if (tab === 'emails') body = '<h2>Email notifications</h2><p>These emails are sent automatically. Click a toggle to turn one on or off.</p><table class="wp-list-table widefat fixed striped"><thead><tr><th style="width:60px">Enabled</th><th class="column-primary">Email</th><th class="hide-mobile">Content type</th><th>Recipient(s)</th></tr></thead><tbody>' + S.emails.map(function (m) { return '<tr><td><label class="toggle"><input type="checkbox" data-mail="' + m.id + '"' + (m.on ? ' checked' : '') + '><span></span></label></td><td class="column-primary"><strong>' + esc(m.name) + '</strong><div style="color:#646970">' + esc(m.desc) + '</div></td><td class="hide-mobile">text/html</td><td>' + esc(m.to) + '</td></tr>'; }).join('') + '</tbody></table><h2 style="margin-top:24px">Email sender options</h2><table class="form-table"><tr><th>“From” name</th><td><input type="text" class="regular-text" value="Verde Virtus"></td></tr><tr><th>“From” address</th><td><input type="email" class="regular-text" value="' + esc(S.settings.email) + '"></td></tr></table>';
    if (tab === 'payments') body = notice('info', 'Online payments are planned for <b>phase 2</b>, when trade customers can order directly. Card payments and Apple Pay would be handled by Stripe.') + '<table class="wp-list-table widefat fixed striped"><thead><tr><th class="column-primary">Method</th><th>Enabled</th><th class="hide-mobile">Description</th></tr></thead><tbody><tr><td class="column-primary"><strong>Stripe · Cards, Apple Pay, Google Pay</strong></td><td><label class="toggle"><input type="checkbox" disabled><span style="opacity:.5"></span></label></td><td class="hide-mobile">Visa, Mastercard, Maestro and digital wallets.</td></tr><tr><td class="column-primary"><strong>Bank transfer (virman)</strong></td><td><label class="toggle"><input type="checkbox" disabled><span style="opacity:.5"></span></label></td><td class="hide-mobile">For trade customers with payment terms.</td></tr></tbody></table>';
    if (tab === 'shipping') body = '<h2>Shipping zones</h2><table class="wp-list-table widefat fixed striped"><thead><tr><th class="column-primary">Zone name</th><th>Region(s)</th><th>Shipping method(s)</th></tr></thead><tbody><tr><td class="column-primary"><strong>Dubrovnik</strong></td><td>20000, 20207, 20236</td><td>Own delivery</td></tr><tr><td class="column-primary"><strong>Croatia</strong></td><td>Croatia</td><td>GLS / Overseas Express</td></tr></tbody></table>';
    if (tab === 'advanced') body = '<h2>Page setup</h2><table class="form-table"><tr><th>Terms and conditions</th><td><select style="width:25em"><option>Terms of Trade</option></select></td></tr></table>';
    root.innerHTML = '<div class="wrap"><h1 class="screen-reader-text">Settings</h1><nav class="nav-tab-wrapper">' + tabs.map(function (t) { return '<a class="nav-tab' + (t[0] === tab ? ' nav-tab-active' : '') + '" href="#/wc-settings?tab=' + t[0] + '">' + t[1] + '</a>'; }).join('') + '</nav>' + takeFlash() + body + '<p class="submit"><button class="button button-primary" id="wc-save">Save changes</button></p></div>';
    $('#wc-save').onclick = function () {
      var sp = $('#show-prices'); if (sp) S.settings.showPrices = sp.checked;
      $$('[data-mail]').forEach(function (c) { S.emails.forEach(function (m) { if (m.id === c.getAttribute('data-mail')) m.on = c.checked; }); });
      save(); flash = ['success', 'Your settings have been saved.']; VIEWS['wc-settings'](arg, q);
    };
    return 'WooCommerce settings';
  };

  /* ======================= SEO ======================= */
  VIEWS.seo = function () {
    function score(p) {
      var t = (p.seoTitle || p.name + ' | Verde Virtus').toLowerCase(), d = (p.seoDesc || p.short || '').toLowerCase(), k = (p.focus || '').toLowerCase();
      var c = [!!k, k && t.indexOf(k) > -1, k && d.indexOf(k) > -1, k && slugify(p.name).indexOf(slugify(k)) > -1, t.length >= 30 && t.length <= 60, d.length >= 100 && d.length <= 160, !!p.img];
      return Math.round(c.filter(Boolean).length / c.length * 100);
    }
    var list = S.products.filter(function (p) { return p.status === 'publish'; });
    var avg = Math.round(list.reduce(function (s, p) { return s + score(p); }, 0) / (list.length || 1));
    root.innerHTML = '<div class="wrap"><h1>Rank Math SEO · Dashboard</h1>' + takeFlash() +
      '<div id="dashboard-widgets"><div class="col">' + box('seo-overview', 'Site overview', '<div class="stat-row"><div class="stat"><b>' + avg + '</b><span>Average SEO score</span></div><div class="stat"><b>' + (list.length + S.pages.filter(function (p) { return p.status === 'publish'; }).length) + '</b><span>Indexed URLs</span></div><div class="stat"><b>' + list.filter(function (p) { return score(p) < 60; }).length + '</b><span>Need attention</span></div></div><p style="margin:0">Sitemap: <a href="#">verdevirtus.hr/sitemap_index.xml</a> · Google Search Console: <b style="color:#00a32a">Connected</b> <i style="color:#646970">(sample)</i></p>') + '</div>' +
      '<div class="col">' + box('seo-tips', 'How to rank higher on Google', '<ul style="margin:0;padding-left:18px;line-height:1.8"><li>Give each product a focus keyword, like <i>wholesale matcha</i>.</li><li>Use the keyword in the SEO title and description.</li><li>Add Croatian keywords too, like <i>matcha veleprodaja</i>.</li><li>Every product needs a clear photo with alt text.</li></ul>') + '</div></div>' +
      '<h2>Products</h2><table class="wp-list-table widefat fixed striped"><thead><tr><th class="column-primary">Product</th><th class="hide-mobile">Focus keyword</th><th style="width:120px">SEO score</th></tr></thead><tbody>' + list.map(function (p) { var s = score(p); return '<tr><td class="column-primary"><strong><a class="row-title" href="#/product/' + p.id + '">' + esc(p.name) + '</a></strong><div class="row-actions"><a href="#/product/' + p.id + '">Edit SEO</a></div></td><td class="hide-mobile">' + (esc(p.focus) || '<span style="color:#a7aaad">Not set</span>') + '</td><td><span class="seo-score ' + (s >= 80 ? '' : s >= 50 ? 'mid' : 'low') + '">' + s + ' / 100</span></td></tr>'; }).join('') + '</tbody></table></div>';
    return 'Rank Math SEO';
  };

  /* ======================= Posts / comments ======================= */
  VIEWS.posts = function () {
    root.innerHTML = '<div class="wrap"><h1 class="wp-heading-inline">Posts</h1> <a class="page-title-action" href="#/post-new">Add New Post</a><hr class="wp-header-end">' + takeFlash() + '<ul class="subsubsub"><li><a class="current">All <span class="count">(' + S.posts.length + ')</span></a></li></ul><div class="tablenav top"><div class="tablenav-pages"><span class="displaying-num">' + S.posts.length + ' items</span></div></div><table class="wp-list-table widefat fixed striped"><thead><tr><td class="check-column"><input type="checkbox"></td><th class="column-primary">Title</th><th class="hide-mobile">Author</th><th class="hide-mobile">Categories</th><th class="column-date">Date</th></tr></thead><tbody>' +
      S.posts.map(function (p) { return '<tr><th class="check-column"><input type="checkbox"></th><td class="column-primary"><strong><a class="row-title" href="#/posts">' + esc(p.title) + '</a>' + (p.status === 'draft' ? ' — <span class="post-state">Draft</span>' : '') + '</strong><div class="row-actions"><span><a href="#/posts">Edit</a> | </span><span class="trash"><a href="#" data-ptrash="' + p.id + '">Trash</a></span></div></td><td class="hide-mobile">' + esc(S.settings.user) + '</td><td class="hide-mobile">' + esc(p.cat) + '</td><td class="column-date">' + (p.status === 'publish' ? 'Published' : 'Last Modified') + '<br>' + slash(p.date.length > 10 ? p.date : p.date + 'T09:00') + '</td></tr>'; }).join('') + '</tbody></table></div>';
    $$('[data-ptrash]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); S.posts = S.posts.filter(function (p) { return p.id !== +a.getAttribute('data-ptrash'); }); save(); flash = ['success', '1 post moved to the Trash.']; VIEWS.posts(); }; });
    return 'Posts';
  };
  VIEWS['post-new'] = function () {
    root.innerHTML = '<div class="wrap"><h1>Add New Post</h1><div id="poststuff"><div class="columns-2"><div><div id="titlediv"><input type="text" id="title" placeholder="Add title"></div><textarea id="post-body" rows="14" style="width:100%;font-size:16px;padding:14px;font-family:Georgia,serif" placeholder="Start writing…"></textarea></div><div><div class="postbox" id="submitdiv"><div class="postbox-header"><h2>Publish</h2></div><div class="inside"><div class="misc-pub-section">' + di('post-status') + 'Status: <b>Draft</b></div><div id="major-publishing-actions"><button class="button" id="pd">Save Draft</button><button class="button button-primary" id="pp">Publish</button></div></div></div>' + box('categorydiv', 'Categories', '<ul class="categorychecklist"><li><label><input type="checkbox" checked> News</label></li><li><label><input type="checkbox"> Guides</label></li></ul>') + '</div></div></div></div>';
    function add(st) { var t = $('#title').value.trim(); if (!t) { $('#title').focus(); return; } S.posts.unshift({ id: S.nextId.post++, title: t, status: st, date: now(), cat: 'News' }); log('Post <b>' + esc(t) + '</b> ' + (st === 'publish' ? 'published' : 'saved as draft')); save(); flash = ['success', 'Post ' + (st === 'publish' ? 'published' : 'draft saved') + '.']; go('#/posts'); }
    $('#pd').onclick = function () { add('draft'); }; $('#pp').onclick = function () { add('publish'); };
    return 'Add New Post';
  };
  VIEWS.comments = function () {
    root.innerHTML = '<div class="wrap"><h1>Comments</h1><ul class="subsubsub"><li><a class="current">All <span class="count">(0)</span></a></li></ul><table class="wp-list-table widefat fixed striped" style="margin-top:12px"><thead><tr><th>Author</th><th>Comment</th><th>In response to</th><th>Submitted on</th></tr></thead><tbody><tr class="no-items"><td colspan="4">No comments found.</td></tr></tbody></table><p class="description" style="margin-top:10px">Comments are switched off for products. Businesses contact you through the trade inquiry form instead.</p></div>';
    return 'Comments';
  };

  /* ======================= Appearance / plugins / users / settings ======================= */
  VIEWS.themes = function () {
    root.innerHTML = '<div class="wrap"><h1 class="wp-heading-inline">Themes <span class="title-count" style="background:#dcdcde;border-radius:10px;padding:0 8px;font-size:14px;vertical-align:4px">2</span></h1> <a class="page-title-action" href="#">Add New Theme</a><hr class="wp-header-end"><div class="themes"><div class="theme active"><div class="theme-screenshot" style="background:#16181d;color:#ffd64f;font-weight:800">B</div><div class="theme-id"><span><span style="font-weight:400">Active:</span> Bricks</span><a class="button button-primary" href="#/bricks-home">Customize</a></div></div><div class="theme"><div class="theme-screenshot">Twenty Twenty-Five</div><div class="theme-id">Twenty Twenty-Five<button class="button" onclick="return false">Activate</button></div></div></div></div>';
    return 'Themes';
  };
  VIEWS.menus = function () {
    root.innerHTML = '<div class="wrap"><h1>Menus</h1><p>The main menu is edited in Bricks (Templates › Header). It currently links to:</p><ol>' + ['Matcha', 'Granola', 'Rice straws', 'Bar equipment', 'About', 'Request trade pricing'].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol><a class="button" href="#/bricks-templates">Edit header in Bricks</a></div>';
    return 'Menus';
  };
  VIEWS.plugins = function () {
    var act = S.plugins.filter(function (p) { return p.active; }).length;
    root.innerHTML = '<div class="wrap"><h1 class="wp-heading-inline">Plugins</h1> <a class="page-title-action" href="#" onclick="return false">Add New Plugin</a><hr class="wp-header-end">' + takeFlash() + '<ul class="subsubsub"><li><a class="current">All <span class="count">(' + S.plugins.length + ')</span></a> |</li> <li><a>Active <span class="count">(' + act + ')</span></a> |</li> <li><a>Inactive <span class="count">(' + (S.plugins.length - act) + ')</span></a> |</li> <li><a href="#/updates">Update Available <span class="count">(2)</span></a></li></ul>' +
      '<table class="wp-list-table widefat plugins" style="margin-top:12px"><thead><tr><td class="check-column"><input type="checkbox"></td><th class="column-primary" style="width:28%">Plugin</th><th>Description</th></tr></thead><tbody>' +
      S.plugins.map(function (p) { return '<tr class="' + (p.active ? 'active' : 'inactive') + '"><th class="check-column"><input type="checkbox"></th><td class="plugin-title column-primary"><strong>' + esc(p.name) + '</strong><div class="row-actions">' + (p.active ? '<a href="#" data-pl="' + p.id + '">Deactivate</a>' : '<a href="#" data-pl="' + p.id + '"><b>Activate</b></a> | <a href="#" style="color:#b32d2e">Delete</a>') + '</div></td><td>' + esc(p.desc) + '<div style="color:#646970;margin-top:6px">Version ' + p.ver + ' | <a href="#">View details</a></div></td></tr>'; }).join('') + '</tbody></table></div>';
    $$('[data-pl]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); var p = S.plugins.filter(function (x) { return x.id === a.getAttribute('data-pl'); })[0]; if (p.id === 'woo' && p.active) { flash = ['warning', 'WooCommerce powers your products, so it stays active in this demo.']; VIEWS.plugins(); return; } p.active = !p.active; save(); flash = ['success', 'Plugin <b>' + esc(p.name) + '</b> ' + (p.active ? 'activated' : 'deactivated') + '.']; VIEWS.plugins(); }; });
    return 'Plugins';
  };
  VIEWS.users = function (arg, q) {
    var role = q.role || 'all';
    var roles = {}; S.users.forEach(function (u) { roles[u.role] = (roles[u.role] || 0) + 1; });
    var list = S.users.filter(function (u) { return role === 'all' || u.role === role; });
    root.innerHTML = '<div class="wrap"><h1 class="wp-heading-inline">Users</h1> <a class="page-title-action" href="#/user-new">Add New User</a><hr class="wp-header-end">' + takeFlash() +
      '<ul class="subsubsub"><li><a href="#/users"' + (role === 'all' ? ' class="current"' : '') + '>All <span class="count">(' + S.users.length + ')</span></a></li>' + Object.keys(roles).map(function (r) { return ' | <li><a href="#/users?role=' + encodeURIComponent(r) + '"' + (role === r ? ' class="current"' : '') + '>' + esc(r) + ' <span class="count">(' + roles[r] + ')</span></a></li>'; }).join('') + '</ul>' +
      '<table class="wp-list-table widefat fixed striped" style="margin-top:12px"><thead><tr><td class="check-column"><input type="checkbox"></td><th class="column-primary">Username</th><th class="hide-mobile">Name</th><th class="hide-mobile">Email</th><th class="column-role">Role</th></tr></thead><tbody>' +
      list.map(function (u) { return '<tr><th class="check-column"><input type="checkbox"></th><td class="column-primary"><span style="display:inline-flex;width:32px;height:32px;background:' + (u.role === 'Trade customer' ? '#b9d58f' : '#1f3524') + ';color:' + (u.role === 'Trade customer' ? '#1f3524' : '#fff') + ';align-items:center;justify-content:center;font-weight:600;float:left;margin-right:10px">' + esc(u.name.charAt(0)) + '</span><strong><a href="#/users">' + esc(u.login) + '</a></strong><div class="row-actions"><span><a href="#/users">Edit</a>' + (u.id === 1 ? '' : ' | </span><span class="delete"><a href="#" data-udel="' + u.id + '">Delete</a>') + '</span></div></td><td class="hide-mobile">' + esc(u.name) + '</td><td class="hide-mobile"><a href="mailto:' + esc(u.email) + '">' + esc(u.email) + '</a></td><td class="column-role">' + esc(u.role) + '</td></tr>'; }).join('') + '</tbody></table></div>';
    $$('[data-udel]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); if (!confirm('Delete this user?')) return; S.users = S.users.filter(function (u) { return u.id !== +a.getAttribute('data-udel'); }); save(); flash = ['success', 'User deleted.']; VIEWS.users(arg, q); }; });
    return 'Users';
  };
  VIEWS['user-new'] = function () {
    root.innerHTML = '<div class="wrap"><h1>Add New User</h1><p>Create a brand new user and add them to this site.</p><table class="form-table"><tr><th>Username (required)</th><td><input type="text" class="regular-text" id="u-login"></td></tr><tr><th>Email (required)</th><td><input type="email" class="regular-text" id="u-email"></td></tr><tr><th>First Name</th><td><input type="text" class="regular-text" id="u-first"></td></tr><tr><th>Last Name</th><td><input type="text" class="regular-text" id="u-last"></td></tr><tr><th>Send User Notification</th><td><label><input type="checkbox" checked> Send the new user an email about their account</label></td></tr><tr><th>Role</th><td><select id="u-role"><option>Trade customer</option><option>Shop manager</option><option>Editor</option><option>Administrator</option></select><p class="description"><b>Shop manager</b> can edit products and inquiries but not settings. <b>Trade customer</b> can log in to see trade prices (phase 2).</p></td></tr></table><p class="submit"><button class="button button-primary" id="u-add">Add New User</button></p></div>';
    $('#u-add').onclick = function () { var l = $('#u-login').value.trim(), m = $('#u-email').value.trim(); if (!l || !m) { $('.wrap h1').insertAdjacentHTML('afterend', notice('error', '<b>Error:</b> Please enter a username and email address.')); return; } S.users.push({ id: S.nextId.user++, login: l, name: ($('#u-first').value + ' ' + $('#u-last').value).trim() || l, email: m, role: $('#u-role').value, posts: 0 }); log('User <b>' + esc(l) + '</b> added'); save(); flash = ['success', 'New user created.']; go('#/users'); };
    return 'Add New User';
  };
  VIEWS.profile = function () {
    root.innerHTML = '<div class="wrap"><h1>Profile</h1>' + takeFlash() + '<h2>Personal Options</h2><table class="form-table"><tr><th>Admin Color Scheme</th><td><label><input type="radio" checked> Default</label> <label><input type="radio"> Light</label> <label><input type="radio"> Modern</label></td></tr><tr><th>Toolbar</th><td><label><input type="checkbox" checked> Show Toolbar when viewing site</label></td></tr></table><h2>Name</h2><table class="form-table"><tr><th>Username</th><td><input type="text" class="regular-text" value="karla" disabled><p class="description">Usernames cannot be changed.</p></td></tr><tr><th>Display name</th><td><input type="text" class="regular-text" id="pf-name" value="' + esc(S.settings.user) + '"></td></tr></table><h2>Account Management</h2><table class="form-table"><tr><th>New Password</th><td><button class="button" onclick="return false">Set New Password</button></td></tr><tr><th>Two-factor login</th><td><span class="status-badge replied">Enabled</span></td></tr></table><p class="submit"><button class="button button-primary" id="pf-save">Update Profile</button></p></div>';
    $('#pf-save').onclick = function () { S.settings.user = $('#pf-name').value.trim() || S.settings.user; save(); flash = ['success', 'Profile updated.']; VIEWS.profile(); };
    return 'Profile';
  };
  VIEWS.tools = function () {
    root.innerHTML = '<div class="wrap"><h1>Tools</h1><div class="postbox" style="margin-top:16px"><div class="inside"><h2 style="margin-top:0">Backups</h2><p>UpdraftPlus backs up the whole website every night. Last backup: <b>' + fmt(now().slice(0, 10) + 'T03:00', true) + '</b>.</p><button class="button" id="bk">Back up now</button></div></div><div class="postbox"><div class="inside"><h2 style="margin-top:0">Export</h2><p>Download your products or inquiries as a spreadsheet (CSV).</p><a class="button" href="#/products">Export products</a> <a class="button" href="#/inquiries">Export inquiries</a></div></div><div class="postbox"><div class="inside"><h2 style="margin-top:0">Reset this demo</h2><p>Puts back all the sample products, inquiries and pages.</p><button class="button button-link-delete" id="reset" style="text-decoration:none">Reset demo data</button></div></div></div>';
    $('#bk').onclick = function () { this.textContent = 'Backing up…'; var b = this; setTimeout(function () { b.textContent = 'Back up now'; toast('Backup complete'); }, 1200); };
    $('#reset').onclick = resetDemo;
    return 'Tools';
  };
  VIEWS.settings = function () {
    var st = S.settings;
    root.innerHTML = '<div class="wrap"><h1>General Settings</h1>' + takeFlash() + '<table class="form-table"><tr><th><label for="s-title">Site Title</label></th><td><input type="text" class="regular-text" id="s-title" value="' + esc(st.title) + '"></td></tr><tr><th><label for="s-tag">Tagline</label></th><td><input type="text" class="regular-text" id="s-tag" value="' + esc(st.tagline) + '"><p class="description">In a few words, explain what this site is about.</p></td></tr><tr><th>Site Icon</th><td><span style="display:inline-flex;width:64px;height:64px;background:#1f3524;color:#b9d58f;font:400 36px Georgia,serif;align-items:center;justify-content:center;border-radius:12px">V</span></td></tr><tr><th>WordPress Address (URL)</th><td><input type="url" class="regular-text" value="https://verdevirtus.hr" disabled></td></tr><tr><th>Site Address (URL)</th><td><input type="url" class="regular-text" value="https://verdevirtus.hr" disabled></td></tr><tr><th><label for="s-email">Administration Email Address</label></th><td><input type="email" class="regular-text" id="s-email" value="' + esc(st.email) + '"><p class="description">This address is used for admin purposes.</p></td></tr><tr><th>Site Language</th><td><select><option>English (UK)</option><option>Hrvatski</option></select></td></tr><tr><th>Timezone</th><td><select><option>Zagreb</option></select><p class="description">Universal time is <code>' + new Date().toISOString().slice(0, 16).replace('T', ' ') + '</code>.</p></td></tr><tr><th>Date Format</th><td><label><input type="radio" name="df" checked> <span>' + fmt(now()) + '</span> <code>F j, Y</code></label><br><label><input type="radio" name="df"> <span>' + now().slice(0, 10) + '</span> <code>Y-m-d</code></label><br><label><input type="radio" name="df"> <span>' + now().slice(8, 10) + '.' + now().slice(5, 7) + '.' + now().slice(0, 4) + '.</span> <code>d.m.Y.</code></label></td></tr></table><p class="submit"><button class="button button-primary" id="s-save">Save Changes</button></p></div>';
    $('#s-save').onclick = function () { st.title = $('#s-title').value.trim() || st.title; st.tagline = $('#s-tag').value; st.email = $('#s-email').value; save(); flash = ['success', '<b>Settings saved.</b>']; VIEWS.settings(); };
    return 'General Settings';
  };
  VIEWS['settings-reading'] = function () {
    root.innerHTML = '<div class="wrap"><h1>Reading Settings</h1><table class="form-table"><tr><th>Your homepage displays</th><td><label><input type="radio" name="h"> Your latest posts</label><br><label><input type="radio" name="h" checked> A static page</label><br><span style="margin-left:24px">Homepage: <select><option>Home</option></select></span></td></tr><tr><th>Search engine visibility</th><td><label><input type="checkbox"> Discourage search engines from indexing this site</label><p class="description">Leave this unchecked so businesses can find you on Google.</p></td></tr></table><p class="submit"><button class="button button-primary" onclick="return false">Save Changes</button></p></div>';
    return 'Reading Settings';
  };
  VIEWS.permalinks = function () {
    root.innerHTML = '<div class="wrap"><h1>Permalink Settings</h1><p>Clean, readable links help with Google.</p><table class="form-table"><tr><th><label><input type="radio" name="pl"> Plain</label></th><td><code>https://verdevirtus.hr/?p=123</code></td></tr><tr><th><label><input type="radio" name="pl" checked> Post name</label></th><td><code>https://verdevirtus.hr/sample-post/</code></td></tr></table><h2>Product permalinks</h2><table class="form-table"><tr><th><label><input type="radio" checked> Shop base</label></th><td><code>https://verdevirtus.hr/product/ceremonial-grade-matcha-1-kg/</code></td></tr></table><p class="submit"><button class="button button-primary" onclick="return false">Save Changes</button></p></div>';
    return 'Permalink Settings';
  };
  VIEWS.generic = function (arg, q, r) {
    root.innerHTML = '<div class="wrap"><h1>' + esc((r && r.name) || 'Page') + '</h1><p>This screen works like standard WordPress.</p><p><a href="#/dashboard">Back to Dashboard</a></p></div>';
    return 'WordPress';
  };

  /* ======================= Demo guide ======================= */
  function resetDemo() { if (!confirm('Reset all demo data? This puts back the sample products, inquiries and pages.')) return; S = VV.reset(); ensureUI(); save(); flash = ['success', 'Demo data has been reset.']; if (BX) closeBricks(true); go('#/dashboard'); }
  function guide() {
    var g = $('#demo-guide'), d = S.ui.guideDone;
    var cur = parse().name;
    if (cur === 'dashboard') d.dash = true;
    var steps = [['dash', '#/dashboard', 'Your dashboard at a glance', 'New inquiries, recent changes and Google stats'], ['edit', '#/product/1', 'Edit a product', 'Change the price, photo, text and Google preview'], ['ext', '#/product/new?type=external', 'Add partner equipment', 'Paste an Espresso Coffee Shop link'], ['inq', '#/inquiries', 'Reply to a trade inquiry', 'See the request, reply and track status'], ['bricks', '#/bricks/home', 'Edit the homepage in Bricks', 'Click any text on the page and type'], ['site', '../preview/', 'See it on your website', 'Your changes appear instantly']];
    var min = S.ui.guideMin === undefined ? (cur !== 'dashboard' || window.innerWidth <= 782) : S.ui.guideMin;
    g.className = min ? 'min' : '';
    g.innerHTML = '<div class="dg-head" id="dg-toggle"><span class="dg-badge">DEMO</span><b>How your dashboard works</b>' + di(min ? 'arrow-up-alt2' : 'arrow-down-alt2') + '</div><div class="dg-body"><p>This is a working copy of your future WordPress dashboard. Try anything. Nothing here affects a real website.</p><ol class="dg-steps">' + steps.map(function (s) { return '<li><a href="' + s[1] + '"' + (s[0] === 'site' ? ' target="_blank" data-site' : '') + ' class="' + (d[s[0]] ? 'done' : '') + '"><span>' + s[2] + '<small>' + s[3] + '</small></span></a></li>'; }).join('') + '</ol><div class="dg-foot"><a href="#" id="dg-reset">Reset demo data</a><a href="#" id="dg-hide">Minimise</a></div></div>';
    $('#dg-toggle').onclick = function () { S.ui.guideMin = !min; VV.save(S); guide(); };
    $('#dg-hide').onclick = function (e) { e.preventDefault(); S.ui.guideMin = true; VV.save(S); guide(); };
    $('#dg-reset').onclick = function (e) { e.preventDefault(); resetDemo(); };
    var site = $('[data-site]', g); if (site) site.onclick = function () { S.ui.guideDone.site = true; VV.save(S); setTimeout(guide, 50); };
    VV.save(S);
  }

  route();
})();
