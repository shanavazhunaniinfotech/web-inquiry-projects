/* Social Tap · Campaign connections (Neil's ST3, 19 Dec) and the shared "Link to a page" picker (ST2).
   Campaign connections: every campaign with the page it sends people to; connect, change or disconnect a page;
   each creator's tracking link (copy, QR, open). Uses the shared demo state in st-link.js.
   window.stPagePicker is also used by Create a campaign (campaign-sales.js, campaign-wizard.js).
   Load after sales-core.js and st-link.js, before sales-screens-c.js (which runs the screen). */
(function () {
  var X = window.SX, K = window.stLink; if (!X || !K) return;
  var D = X.D, esc = X.esc, $ = X.$, $$ = X.$$, L = X.L, IMG = X.IMG;
  var GOAL = { buy: 'Buy', book: 'Book', register: 'Register', claim: 'Claim', enquire: 'Enquire', signup: 'Sign up', content: 'Content' };
  // what a brand can build when they choose "Create a new page": catalogue type → editor screen and sample item
  var NEWP = [
    ['product', 'Product page', 'package', 'sales-product', 'P-01'], ['bundle', 'Shop page (a collection)', 'stack', 'sales-bundle', 'B-01'],
    ['service', 'Booking page', 'scissors', 'sales-service', 'S-01'], ['reservation', 'Table booking', 'fork-knife', 'sales-service', 'R-01'],
    ['event', 'Event or class tickets', 'calendar-star', 'sales-event', 'E-01'], ['voucher', 'Offer or gift card', 'gift', 'sales-voucher', 'V-01'],
    ['enquiry', 'Enquiry form', 'chat-circle-text', 'sales-service', 'Q-01']
  ];
  function bizName(b) { return (D.BIZ[b] || {}).name || K.BIZ[b] || ''; }
  function thumb(p, cls) { return '<img class="' + (cls || 'cx-thumb') + '" src="' + IMG + esc(p.img || 'post12.jpg') + '" alt="">'; }
  function pageUrl(p) { return K.url(p.path); }

  // ------------------------------------------------------------------ picker: choose one of the brand's pages, or create a new one
  // o: { biz (filter to start on, 'all' allowed), lock (only this business), current, title, sub, onPick(page), returnTo, camp }
  function picker(o) {
    var f = o.lock || (o.biz && o.biz !== 'all' ? o.biz : 'all');
    var list = function () { return K.pages(f === 'all' ? '' : f); };
    var rows = function () {
      var l = list();
      return l.length ? l.map(function (p) { return '<label class="cx-pick"><input type="radio" name="cx-pg" value="' + esc(p.id) + '"' + (p.id === o.current ? ' checked' : '') + '>' + thumb(p) + '<span><b>' + esc(p.name) + '</b><small>' + esc(p.type) + ' · ' + esc(bizName(p.biz)) + (p.mine ? ' · made by you' : '') + '</small></span></label>'; }).join('') : '<p class="small muted">No pages for this business yet. Create one below.</p>';
    };
    var chips = o.lock ? '' : '<div class="chips mb-12" id="cx-pf">' + [['all', 'All businesses']].concat(Object.keys(D.BIZ).map(function (k) { return [k, D.BIZ[k].name]; })).map(function (c) { return '<button type="button" class="chip' + (c[0] === f ? ' is-on' : '') + '" data-pf="' + c[0] + '" aria-pressed="' + (c[0] === f) + '">' + esc(c[1]) + '</button>'; }).join('') + '</div>';
    var b = X.open({ tag: 'Link to a page', title: o.title || 'Which page should customers land on?', wide: true,
      body: '<p class="small muted mb-12">' + (o.sub || 'Pages you\'ve built in Catalogue &amp; pages. Creators\' tracking links open the page you pick.') + '</p>' + chips + '<div class="cx-picks" id="cx-picks" role="radiogroup" aria-label="Your pages">' + rows() + '</div>' +
        '<button type="button" class="cx-pick cx-pick--new" id="cx-new"><i class="ph-duotone ph-plus-circle"></i><span><b>Create a new page</b><small>Opens the page builder. When you publish it, you come straight back here with it linked.</small></span></button><span class="field-err" id="cx-pick-err" hidden></span>',
      foot: '<button type="button" class="btn btn-ghost" data-close>Cancel</button><button type="button" class="btn btn-primary" id="cx-pick-go"><i class="ph-bold ph-link"></i>Link this page</button>' });
    b.addEventListener('click', function (e) {
      var c = e.target.closest('[data-pf]'); if (c) { f = c.dataset.pf; $$('[data-pf]', b).forEach(function (x) { var on = x === c; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', String(on)); }); $('#cx-picks', b).innerHTML = rows(); }
    });
    $('#cx-new', b).addEventListener('click', function () { create({ biz: o.lock || (f !== 'all' ? f : ''), returnTo: o.returnTo, camp: o.camp, t: o.t, before: o.beforeCreate }); });
    $('#cx-pick-go', b).addEventListener('click', function () {
      var r = $('input[name="cx-pg"]:checked', b), er = $('#cx-pick-err', b);
      if (!r) { er.hidden = false; er.textContent = 'Pick a page, or create a new one.'; return; }
      X.close(); o.onPick(K.page(r.value));
    });
  }
  // "Create a new page": choose the kind and business, then open the right builder with ?return=…
  function create(o) {
    var b = X.open({ tag: 'Create a new page', title: 'What kind of page?', wide: true,
      body: '<div class="sx-form"><div class="field"><label for="cx-nb">Business</label><select class="select" id="cx-nb">' + Object.keys(D.BIZ).map(function (k) { return '<option value="' + k + '"' + (k === (o.biz || 'grind') ? ' selected' : '') + '>' + esc(D.BIZ[k].name) + '</option>'; }).join('') + '</select></div>' +
        '<fieldset class="field"><legend class="sxc-legend">Customers will…</legend><div class="cx-kinds">' + NEWP.map(function (n, i) { return '<label class="cx-pick"><input type="radio" name="cx-nk" value="' + n[0] + '"' + (i === 0 ? ' checked' : '') + '><i class="ph-duotone ph-' + n[2] + '"></i><span><b>' + n[1] + '</b></span></label>'; }).join('') + '</div></fieldset>' +
        '<p class="note"><i class="ph-duotone ph-info"></i>You\'ll build it in the page editor. Publish it there and you come back here with the new page linked.</p></div>',
      foot: '<button type="button" class="btn btn-ghost" data-close>Cancel</button><button type="button" class="btn btn-primary" id="cx-nk-go">Open the page builder<i class="ph-bold ph-arrow-right"></i></button>' });
    $('#cx-nk-go', b).addEventListener('click', function () {
      var k = $('input[name="cx-nk"]:checked', b).value, n = NEWP.filter(function (x) { return x[0] === k; })[0], biz = $('#cx-nb', b).value;
      if (o.before) o.before();
      location.href = L(n[3], '?new=1&id=' + n[4] + '&cat=' + k + '&biz=' + biz + '&return=' + encodeURIComponent(o.returnTo || 'campaign-new') + (o.camp ? '&camp=' + encodeURIComponent(o.camp) : '') + (o.t ? '&t=' + encodeURIComponent(o.t) : ''));
    });
  }
  window.stPagePicker = picker;
  window.stPageCreate = create;

  // ------------------------------------------------------------------ Campaign connections screen
  var Q = X.Q, focus = Q.get('camp'), extraT = Q.get('t');
  // one entry per campaign: an invite on a sample campaign stores an updated copy, so the latest copy wins
  function uniq(l) { var m = {}, seen = {}; l.forEach(function (c) { m[c.id] = c; }); return l.filter(function (c) { if (seen[c.id]) return false; seen[c.id] = 1; return true; }).map(function (c) { return m[c.id]; }); }
  function list() { return uniq(K.camps(X.biz())); }
  function cmp(id) { return uniq(K.camps()).filter(function (c) { return c.id === id; })[0] || null; }
  function camp(c) {
    var p = c.page ? K.page(c.page) : null, on = focus === c.id;
    var acc = c.people.filter(function (x) { return x.st === 'accepted'; }).length;
    return '<section class="card cx-camp' + (on ? ' is-hl' : '') + '" id="cx-' + esc(c.id) + '" data-camp="' + esc(c.id) + '">' +
      '<div class="cx-head"><img class="cx-cimg" src="' + IMG + esc(c.img || 'post12.jpg') + '" alt=""><div class="cx-ht"><h2>' + esc(c.title) + '</h2><small>' + esc(bizName(c.biz)) + ' · ' + esc(GOAL[c.goal] || 'Sales') + (c.comm ? ' · ' + (c.flat ? '£' + c.comm + ' per qualified enquiry' : c.comm + '% commission') : '') + ' · ' + (c.win || 7) + '-day link credit window</small></div>' +
      '<span class="badge ' + (c.status === 'live' ? 'b-green' : '') + '">' + (c.status === 'live' ? 'Live' : esc(c.status || 'Draft')) + '</span></div>' +
      (p ? '<div class="cx-page"><span class="cx-lbl">Linked page</span>' + thumb(p) + '<div class="cx-pm"><b>' + esc(p.name) + '</b><small>' + esc(p.type) + ' · ' + esc(bizName(p.biz)) + '</small></div>' +
        '<div class="cx-acts"><a class="btn btn-sm btn-ghost" href="' + esc(pageUrl(p)) + '" target="_blank" rel="noopener"><i class="ph-bold ph-arrow-square-out"></i>Open page</a><button type="button" class="btn btn-sm btn-ghost" data-cx-change="' + esc(c.id) + '"><i class="ph-bold ph-swap"></i>Change page</button><button type="button" class="btn btn-sm btn-ghost cx-danger" data-cx-off="' + esc(c.id) + '"><i class="ph-bold ph-link-break"></i>Disconnect</button></div></div>'
        : '<div class="cx-page cx-page--none"><i class="ph-duotone ph-link-break"></i><div class="cx-pm"><b>Not linked to a page yet</b><small>Creators\' links show a holding message until you connect a shop or booking page.</small></div><div class="cx-acts"><button type="button" class="btn btn-sm btn-primary" data-cx-change="' + esc(c.id) + '"><i class="ph-bold ph-link"></i>Connect a page</button></div></div>') +
      '<div class="cx-ppl"><div class="row-between"><h3 class="sx-mini-h">Creators and tracking links <span class="muted">· ' + acc + ' of ' + c.people.length + ' accepted</span></h3><button type="button" class="btn btn-xs btn-ghost" data-cx-inv="' + esc(c.id) + '"><i class="ph-bold ph-user-plus"></i>Invite a creator</button></div>' +
      (c.people.length ? '<ul class="cx-list">' + c.people.map(function (x) { return person(c, x, p); }).join('') + '</ul>' : '<p class="small muted">No creators yet. Invite one to get a tracking link.</p>') + '</div></section>';
  }
  function person(c, x, p) {
    var st = x.st === 'accepted' ? ['Accepted', 'b-green'] : x.st === 'declined' ? ['Declined', 'b-red'] : ['Invited', 'b-amber'];
    var fc = K.FACES[x.id], who = D.CREATORS[x.id] ? X.who(x.id, D.CREATORS[x.id].handle) : fc ? '<div class="who"><img class="av av-sm" src="' + IMG + fc[1] + '" alt=""><div><b>' + esc(fc[0]) + '</b><small>' + esc(fc[2]) + '</small></div></div>' : '<b>' + esc(x.name) + '</b>';
    if (x.st !== 'accepted') return '<li class="cx-row"><div class="cx-who">' + who + '</div><span class="badge ' + st[1] + '">' + st[0] + '</span><p class="small muted cx-note">' + (x.st === 'declined' ? 'They said no to this campaign.' : 'Their tracking link appears here once they accept.') + '</p></li>';
    var u = K.trackUrl(c.id, x.id), lb = K.trackLabel(c.id, x.id), n = K.clicks(c.id, x.id);
    return '<li class="cx-row"><div class="cx-who">' + who + '</div><span class="badge ' + st[1] + '">' + st[0] + '</span>' +
      '<div class="cx-link"><button type="button" class="cx-qr" data-qr="' + esc(lb) + '" data-qr-url="' + esc(lb) + '" aria-label="Show QR code for ' + esc(x.name) + '\'s link">' + X.qr(lb, 48) + '</button><div class="cx-lt"><code>' + esc(lb) + '</code><small>' + n + ' click' + (n === 1 ? '' : 's') + (p ? ' · opens ' + esc(p.name) : ' · shows a holding message (no page linked)') + '</small></div>' +
      '<div class="cx-acts"><button type="button" class="btn btn-xs btn-ghost" data-copy="' + esc(u) + '"><i class="ph-bold ph-copy"></i>Copy</button><a class="btn btn-xs btn-ghost" data-cx-open href="' + esc(u) + '" target="_blank" rel="noopener"><i class="ph-bold ph-arrow-square-out"></i>Open link</a></div></div></li>';
  }
  function body() {
    var l = list(), linked = l.filter(function (c) { return !!c.page; }).length, clicks = l.reduce(function (a, c) { return a + K.clicks(c.id); }, 0);
    var extra = focus && extraT && !cmp(focus) ? '<section class="card cx-camp is-hl" id="cx-' + esc(focus) + '"><div class="cx-head"><div class="cx-ht"><h2>' + esc(extraT) + '</h2><small>From My campaigns</small></div></div><div class="cx-page cx-page--none"><i class="ph-duotone ph-link-break"></i><div class="cx-pm"><b>Not linked to a page yet</b><small>Connect a shop or booking page so people who see the content can buy or book.</small></div><div class="cx-acts"><button type="button" class="btn btn-sm btn-primary" data-cx-new="' + esc(focus) + '"><i class="ph-bold ph-link"></i>Connect a page</button></div></div></section>' : '';
    return '<div class="grid g-3 mt-16 cx-stats"><div class="stat"><div class="stat-ic"><i class="ph-duotone ph-megaphone-simple"></i></div><div><div class="stat-label">Campaigns</div><div class="stat-val">' + l.length + '</div></div></div><div class="stat"><div class="stat-ic green"><i class="ph-duotone ph-link"></i></div><div><div class="stat-label">Linked to a page</div><div class="stat-val">' + linked + '</div><div class="stat-foot">' + (l.length - linked) + ' still to connect</div></div></div><div class="stat"><div class="stat-ic blue"><i class="ph-duotone ph-cursor-click"></i></div><div><div class="stat-label">Tracking link clicks</div><div class="stat-val">' + clicks + '</div></div></div></div>' +
      '<div class="stack mt-16">' + extra + (l.length ? l.map(camp).join('') : X.empty('megaphone-simple', 'No campaigns for this business yet. <a class="link" href="' + L('campaign-new') + '">Create a campaign</a>')) + '</div>';
  }
  X.R['sales-connections'] = function () {
    return X.head({ sec: 'campaigns', title: 'Campaign <span class="pk">connections</span>', sub: 'Connect the pages you\'ve built to your campaigns. When someone sees a creator\'s post, their tracking link takes them straight to the right shop or booking page, and the creator is credited.', actions: '<a class="btn btn-primary" href="' + L('campaign-new') + '"><i class="ph-bold ph-plus"></i>Create a campaign</a>' }) +
      '<div id="cx-body">' + body() + '</div>';
  };
  function paint() { $('#cx-body').innerHTML = body(); }
  X.AFTER['sales-connections'] = function () {
    if (focus) setTimeout(function () { var el = document.getElementById('cx-' + focus); if (el) { el.scrollIntoView({ block: 'center' }); el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); } }, 120);
    document.addEventListener('click', function (e) {
      var ch = e.target.closest('[data-cx-change]'); if (ch) {
        var c = cmp(ch.dataset.cxChange);
        picker({ lock: c.biz, current: c.page, camp: c.id, returnTo: 'sales-connections', title: (c.page ? 'Change the page for ' : 'Connect a page to ') + esc(c.title),
          onPick: function (p) { K.connect(c.id, p.id); X.log('campaign', '"' + c.title + '" now links to ' + p.name + '.', ''); focus = c.id; paint(); X.toast('Connected: ' + c.title + ' → ' + p.name); } });
        return;
      }
      var nw = e.target.closest('[data-cx-new]'); if (nw) {
        var id = nw.dataset.cxNew;
        picker({ biz: X.biz(), camp: id, t: extraT, returnTo: 'sales-connections', title: 'Connect a page to ' + esc(extraT),
          onPick: function (p) { K.publish({ id: id, title: extraT, biz: p.biz, goal: 'content', page: p.id, creators: [] }); X.toast('Connected: ' + extraT + ' → ' + p.name); setTimeout(function () { location.href = L('sales-connections', '?camp=' + encodeURIComponent(id)); }, 500); } });
        return;
      }
      var off = e.target.closest('[data-cx-off]'); if (off) {
        var c2 = cmp(off.dataset.cxOff), p2 = K.page(c2.page);
        var b = X.open({ tag: 'Disconnect', title: 'Disconnect ' + esc(p2 ? p2.name : 'the page') + '?', body: '<p>Creators\' tracking links for <b>' + esc(c2.title) + '</b> will show a holding message instead of the page until you connect another one. Their posts don\'t need changing. Sales already made are kept.</p>', foot: '<button type="button" class="btn btn-ghost" data-close>Keep it</button><button type="button" class="btn btn-primary" id="cx-off-go">Disconnect</button>' });
        $('#cx-off-go', b).addEventListener('click', function () { K.connect(c2.id, ''); X.log('campaign', '"' + c2.title + '" disconnected from its page.', ''); X.close(); focus = c2.id; paint(); X.toast('Disconnected. Creators have been told.'); });
        return;
      }
      var iv = e.target.closest('[data-cx-inv]'); if (iv) {
        var c3 = cmp(iv.dataset.cxInv), opts = Object.keys(K.CREATORS).filter(function (k) { return (c3.creators || []).indexOf(k) < 0; });
        if (!opts.length) { X.toast('Every creator is already on this campaign'); return; }
        var b2 = X.open({ tag: 'Invite', title: 'Invite a creator to ' + esc(c3.title), body: '<div class="field"><label for="cx-ic">Creator</label><select class="select" id="cx-ic">' + opts.map(function (k) { return '<option value="' + k + '">' + esc(K.CREATORS[k]) + '</option>'; }).join('') + '</select></div><p class="small muted mt-8">They get a notification. Once they accept, their tracking link shows here.</p>', foot: '<button type="button" class="btn btn-ghost" data-close>Cancel</button><button type="button" class="btn btn-primary" id="cx-ic-go">Send invite</button>' });
        $('#cx-ic-go', b2).addEventListener('click', function () { var k = $('#cx-ic', b2).value; K.invite(c3.id, k); X.close(); focus = c3.id; paint(); X.toast('Invite sent to ' + K.CREATORS[k]); });
      }
    });
  };
})();
