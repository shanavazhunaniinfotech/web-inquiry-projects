/* Access Training: course browser laid out like the live site.
   Tabs (All / Online / At Your Venue / Virtual), left-hand filters, "choose a sector" start,
   long course cards with image + live-site icons, View Course Outcomes, 8 per page with pagination. */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var SECT = window.VTH_SECTORS || [];
  var list = $('#aList'); if (!list) return;
  var PER = 8;

  // Core subjects every hub carries (as on the live site), plus each hub's own specialist topics
  var CORE = ['Anaphylaxis (EpiPen)', 'Angelman Syndrome', 'Basic Life Support', 'Conflict Resolution', 'Equality, Diversity & Inclusion',
    'Fire Safety Awareness', 'Food Hygiene', 'GDPR & Information Governance', 'Health & Safety Awareness', 'Infection Prevention & Control',
    'Lone Working', 'Medication Awareness', 'Mental Health Awareness', 'Moving & Handling', 'Prevent Duty', 'Safeguarding Awareness'];
  var PICS = ['slide1', 'slide2', 'slide3', 'mission1', 'mission2', 'mission3', 'mission4', 'mission5', 'experts', 'interactive', 'accessibility'];
  var ALL = [];
  SECT.forEach(function (s) {
    s.topics.concat(CORE).forEach(function (t, i) {
      var n = ALL.length;
      ALL.push({
        id: 'c' + n, t: t, s: s, img: '../../img/hub/' + s.slug + '/' + PICS[i % PICS.length] + '.jpg',
        lvl: 'Level ' + (i % 3 + 1), mins: [60, 90, 120, 45][i % 4], layers: 30 + (n * 7) % 40,
        venue: i % 5 !== 3, virtual: i % 4 !== 1, credits: 1 + (i % 3 === 2 ? 1 : 0),
        free: i < 2 || CORE.indexOf(t) > 12, weekly: i === 2, comp: i % 3 !== 1
      });
    });
  });
  var has = { 'all': function () { return true; }, 'Online': function () { return true; },
    'At your venue': function (c) { return c.venue; }, 'Virtual': function (c) { return c.virtual; } };

  var sel = $('#aSector');
  sel.innerHTML += SECT.map(function (s) { return '<option value="' + s.slug + '">' + esc(s.name) + '</option>'; }).join('');
  $('#aPicks').innerHTML = SECT.map(function (s) { return '<button type="button" class="chip" data-pick="' + s.slug + '">' + esc(s.name) + '</button>'; }).join('');

  var st = { f: 'all', fav: false, page: 1, open: {} }, favs = {};
  function matches(c, ignoreTab) {
    var q = $('#aQ').value.trim().toLowerCase(), lv = $('#aLevel').value, paid = ($('input[name="aPaid"]:checked') || {}).value || 'all';
    return (ignoreTab || has[st.f](c)) && (sel.value === 'all' || c.s.slug === sel.value) &&
      (!q || c.t.toLowerCase().indexOf(q) > -1 || c.s.name.toLowerCase().indexOf(q) > -1) &&
      (lv === 'all' || c.lvl === lv) && (paid === 'all' || (paid === 'free') === c.free) &&
      (!$('#aWeekly').checked || c.weekly) && (!st.fav || favs[c.id]);
  }
  function outcomes(c) {
    return ['Explain what ' + c.t.toLowerCase() + ' means in ' + c.s.name.toLowerCase() + ' settings',
      'Recognise the key signs, risks and responsibilities involved',
      'Apply the relevant legislation, standards and good practice',
      'Know when and how to record, report and escalate concerns',
      'Reflect on your own practice and plan next steps'];
  }
  function card(c) {
    var o = !!st.open[c.id];
    return '<li class="ac">' +
      '<div class="ac__media"><img src="' + c.img + '" alt="" width="320" height="214">' +
        '<span class="ac__sec"><img src="../../img/logos/' + c.s.slug + '.svg" alt="" width="18" height="18">' + esc(c.s.name) + '</span>' +
        '<button type="button" class="ac__heart" data-fav="' + c.id + '" aria-pressed="' + !!favs[c.id] + '" aria-label="Save ' + esc(c.t) + ' to favourites"><svg aria-hidden="true"><use href="#i-heart"/></svg></button>' +
        '<span class="ac__layers"><svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 9"/></svg>' + c.layers + ' Educational Layers</span>' +
      '</div>' +
      '<div class="ac__body">' +
        '<h3 class="ac__t">' + esc(c.t) + '</h3>' +
        '<p class="ac__pills">' +
          '<span class="apl">' + c.lvl + '</span>' +
          '<span class="apl">Country: <b>England</b> <i class="apl__plus" title="Also Scotland, Wales and Northern Ireland">+</i></span>' +
          (c.venue ? '<span class="apl">At Your Venue: Price on Request</span>' : '') +
          (c.virtual ? '<span class="apl">Virtual: Price on Request</span>' : '') +
          '<span class="apl">Online: <i class="apl__coin" aria-hidden="true"></i> ' + (c.free ? 'Free' : c.credits + ' Credit' + (c.credits > 1 ? 's' : '')) + '</span>' +
          '<span class="apl apl--cpd">CPD Minutes: ' + c.mins + '</span>' +
          (c.comp ? '<span class="apl apl--comp"><svg aria-hidden="true"><use href="#i-check"/></svg>Competency Assessment</span>' : '') +
          (c.weekly ? '<span class="apl apl--free">Free this week</span>' : '') +
        '</p>' +
        '<div class="ac__foot">' +
          '<span class="ac__icons">' +
            '<i class="ac__i ac__i--y" title="Free subject handbook"><svg aria-hidden="true"><use href="#i-book"/></svg></i>' +
            '<i class="ac__i ac__i--g" title="Group and team learning"><svg aria-hidden="true"><use href="#i-users"/></svg></i>' +
            '<i class="ac__i ac__i--b" title="Certificate on completion"><svg aria-hidden="true"><use href="#i-cert"/></svg></i>' +
          '</span>' +
          (c.venue || c.virtual ? '<button type="button" class="btn btn--primary btn--sm" data-book-request data-course="' + esc(c.t) + '">Book At Your Venue or Virtual</button>' : '') +
          '<button type="button" class="btn btn--white btn--sm" data-out="' + c.id + '" aria-haspopup="dialog">View Course Outcomes</button>' +
        '</div>' +
      '</div></li>';
  }
  function pager(total) {
    var pages = Math.ceil(total / PER), p = st.page, nums = [];
    if (pages <= 1) return '';
    for (var i = 1; i <= pages; i++) if (i === 1 || i === pages || Math.abs(i - p) <= 1) nums.push(i); else if (nums[nums.length - 1] !== '…') nums.push('…');
    var b = function (to, lab, aria, dis) { return '<button type="button" class="apg__b" data-page="' + to + '" aria-label="' + aria + '"' + (dis ? ' disabled' : '') + '>' + lab + '</button>'; };
    return b(1, '«', 'First page', p === 1) + b(p - 1, '‹', 'Previous page', p === 1) +
      nums.map(function (n) { return n === '…' ? '<span class="apg__gap">…</span>' : '<button type="button" class="apg__b' + (n === p ? ' is-on' : '') + '" data-page="' + n + '"' + (n === p ? ' aria-current="page"' : '') + ' aria-label="Page ' + n + '">' + n + '</button>'; }).join('') +
      b(p + 1, '›', 'Next page', p === pages) + b(pages, '»', 'Last page', p === pages);
  }
  function render(keepPage) {
    if (!keepPage) st.page = 1;
    var started = sel.value !== 'all' || $('#aQ').value.trim() || $('#aWeekly').checked || st.fav;
    var base = ALL.filter(function (c) { return matches(c, true); });
    $$('[data-c]').forEach(function (n) { var k = n.dataset.c; n.textContent = started ? '(' + base.filter(has[k]).length + ')' : '()'; });
    $('#aEmpty').hidden = !!started; $('#aMeta').hidden = !started;
    var pg = $('#aPager');
    if (!started) { list.innerHTML = ''; pg.innerHTML = ''; return; }
    var res = ALL.filter(function (c) { return matches(c); });
    var pages = Math.max(1, Math.ceil(res.length / PER)); if (st.page > pages) st.page = pages;
    var from = (st.page - 1) * PER;
    $('#aMeta').textContent = 'Showing ' + (function (a, b) { return a === b ? b : a + '–' + b; })(res.length ? from + 1 : 0, Math.min(from + PER, res.length)) + ' of ' + res.length + ' course' + (res.length === 1 ? '' : 's') + ' · example list for this preview';
    list.innerHTML = res.length ? res.slice(from, from + PER).map(card).join('') : '<li class="aempty-sm">No courses match these filters. We can build it for you free. <a href="../contact/">Ask us</a></li>';
    pg.innerHTML = pager(res.length);
  }
  $$('.atab').forEach(function (b) {
    b.addEventListener('click', function () { $$('.atab').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); }); st.f = b.dataset.f; render(); });
  });
  ['#aSector', '#aLevel', '#aCountry', '#aWeekly'].forEach(function (id) { $(id).addEventListener('change', function () { render(); }); });
  $('#aQ').addEventListener('input', function () { render(); });
  $$('input[name="aPaid"]').forEach(function (r) { r.addEventListener('change', function () { render(); }); });
  $('#aFav').addEventListener('click', function () { st.fav = !st.fav; this.setAttribute('aria-pressed', String(st.fav)); render(); });
  $('#aClear').addEventListener('click', function () {
    sel.value = 'all'; $('#aQ').value = ''; $('#aLevel').value = 'all'; $('#aCountry').value = 'all'; $('#aWeekly').checked = false;
    $('input[name="aPaid"][value="all"]').checked = true; st.fav = false; $('#aFav').setAttribute('aria-pressed', 'false'); render();
  });
  $('#aPicks').addEventListener('click', function (e) { var b = e.target.closest('[data-pick]'); if (b) { sel.value = b.dataset.pick; render(); } });
  list.addEventListener('click', function (e) {
    var f = e.target.closest('[data-fav]');
    if (f) { favs[f.dataset.fav] = !favs[f.dataset.fav]; f.setAttribute('aria-pressed', String(!!favs[f.dataset.fav])); if (st.fav) render(true); return; }
    var o = e.target.closest('[data-out]');
    if (o) openOut(o);
  });
  /* 16 Dec (Neil): outcomes open in a pop-out, not inline. Title, outcomes and the Book button; Esc, the X or the backdrop close it. */
  var om = document.createElement('div');
  om.className = 'omodal'; om.hidden = true;
  om.innerHTML = '<div class="omodal__box" role="dialog" aria-modal="true" aria-labelledby="omTitle"><button type="button" class="vmodal__x" data-om-x aria-label="Close course outcomes">×</button>' +
    '<p class="eyebrow">Course outcomes</p><h2 class="omodal__t" id="omTitle"></h2><p class="omodal__lede">By the end of this course, learners will be able to:</p><ul class="ticks" id="omList"></ul><div class="omodal__foot" id="omFoot"></div></div>';
  document.body.appendChild(om);
  var omLast = null;
  function openOut(btn) {
    var c = ALL.filter(function (x) { return String(x.id) === btn.dataset.out; })[0]; if (!c) return;
    omLast = btn;
    $('#omTitle').textContent = c.t;
    $('#omList').innerHTML = outcomes(c).map(function (x) { return '<li><svg><use href="#i-check"/></svg>' + esc(x) + '</li>'; }).join('');
    $('#omFoot').innerHTML = (c.venue || c.virtual ? '<button type="button" class="btn btn--primary" data-book-request data-course="' + esc(c.t) + '">Book At Your Venue or Virtual</button>' : '<a class="btn btn--primary" href="../signup/">Book This Course Online</a>') +
      '<button type="button" class="btn btn--white" data-om-x>Close</button>';
    om.hidden = false; document.body.style.overflow = 'hidden';
    om.querySelector('[data-om-x]').focus();
  }
  function closeOut() { if (om.hidden) return; om.hidden = true; document.body.style.overflow = ''; if (omLast) omLast.focus(); }
  om.addEventListener('click', function (e) {
    if (e.target === om || e.target.closest('[data-om-x]')) { closeOut(); return; }
    var bk = e.target.closest('[data-book-request]');
    if (bk) {   /* hand over to the booking request; focus later returns to the card's own Book button */
      e.preventDefault(); e.stopPropagation(); om.hidden = true;
      var cardBk = omLast && omLast.parentNode.querySelector('[data-book-request]');
      if (window.VTH_openBooking) window.VTH_openBooking({ currentTarget: cardBk || bk });
    }
  });
  document.addEventListener('keydown', function (e) {
    if (om.hidden) return;
    if (e.key === 'Escape') closeOut();
    if (e.key === 'Tab') {
      var f = om.querySelectorAll('button, a[href]'), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  $('#aPager').addEventListener('click', function (e) {
    var b = e.target.closest('[data-page]'); if (!b || b.disabled) return;
    st.page = +b.dataset.page; render(true);
    var top = $('#catalogue').getBoundingClientRect().top + window.scrollY - 90; window.scrollTo({ top: top, behavior: 'smooth' });
  });
  var pre = new URLSearchParams(location.search).get('s'); if (pre && $('option[value="' + pre + '"]', sel)) sel.value = pre;
  /* ?q=<course title> (Regulators page "View course" links) opens the list on that course */
  var preQ = new URLSearchParams(location.search).get('q'); if (preQ) $('#aQ').value = preQ.slice(0, 80);
  render();
})();
