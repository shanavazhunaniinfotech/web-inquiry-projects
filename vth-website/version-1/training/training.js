/* Access Training (Neil 18 Dec: "Bold VTH Vocational Training Dashboard" layout, in our brand).
   - Hero + "Find my training" AI search. A search with no exact match saves a course request
     (localStorage vthCourseReqs) that the team sees in admin > Course requests.
   - Category tabs with live counts, keyword, sort, list/grid, "Refine your search" sidebar.
   - Course rows twice as tall as the old ones; favourites, outcomes pop-out, booking request, pagination.
   - Links: ?cat=all|vocational|wellbeing|life, ?s=<sector slug>, ?q=<course title>. */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var SECT = window.VTH_SECTORS || [];
  var list = $('#aList'); if (!list) return;
  var PER = 8, LS = window.localStorage;
  var S = window.VTH_SESSION, USER = S && S.user ? S.user : null;

  // Core subjects every hub carries (as on the live site), plus each hub's own topics, plus well-being and life-skills courses
  var CORE = ['Anaphylaxis (EpiPen)', 'Angelman Syndrome', 'Basic Life Support', 'Conflict Resolution', 'Equality, Diversity & Inclusion',
    'Fire Safety Awareness', 'Food Hygiene', 'GDPR & Information Governance', 'Health & Safety Awareness', 'Infection Prevention & Control',
    'Lone Working', 'Medication Awareness', 'Mental Health Awareness', 'Moving & Handling', 'Prevent Duty', 'Safeguarding Awareness'];
  var WELL = ['Stress Management & Resilience', 'Mindfulness at Work', 'Sleep & Wellbeing'];
  var LIFE = ['Budgeting & Money Skills', 'Time Management', 'Confident Communication'];
  var CAT = { vocational: 'Vocational', wellbeing: 'Well-being', life: 'Life Skills' };
  var PICS = ['slide1', 'slide2', 'slide3', 'mission1', 'mission2', 'mission3', 'mission4', 'mission5', 'experts', 'interactive', 'accessibility'];
  var ALL = [], ANY = { slug: 'all', name: 'All sectors' };
  /* each sector's own topics; the shared courses (core, well-being, life skills) are listed once and show for every sector */
  function add(t, s, i, cat, pic) {
    var n = ALL.length;
    ALL.push({
      id: 'c' + n, t: t, s: s, img: '../../img/hub/' + pic + '.jpg', cat: cat,
      lvl: 'Level ' + (i % 3 + 1), mins: [60, 90, 120, 45][n % 4], layers: 30 + (n * 7) % 40,
      venue: n % 5 !== 3, virtual: n % 4 !== 1, credits: 1 + (n % 3 === 2 ? 1 : 0),
      free: cat !== 'vocational' ? i === 0 : (s === ANY ? i > 12 : i < 2), weekly: s === ANY ? i === 3 : i === 2, comp: n % 3 !== 1
    });
  }
  SECT.forEach(function (s, k) { s.topics.forEach(function (t, i) { add(t, s, i, 'vocational', s.slug + '/' + PICS[(i + k) % PICS.length]); }); });
  var pic = function (i) { var s = SECT[i % SECT.length]; return s ? s.slug + '/' + PICS[(i * 3) % PICS.length] : ''; };
  CORE.forEach(function (t, i) { add(t, ANY, i, 'vocational', pic(i)); });
  WELL.forEach(function (t, i) { add(t, ANY, i, 'wellbeing', pic(i + 5)); });
  LIFE.forEach(function (t, i) { add(t, ANY, i, 'life', pic(i + 8)); });

  /* favourites: kept for signed-in users, for this visit only for guests (the banner invites them to sign up) */
  var favs = {};
  try { if (USER) favs = JSON.parse(LS.getItem('vthFavs') || '{}') || {}; } catch (e) { favs = {}; }
  function saveFavs() { if (USER) LS.setItem('vthFavs', JSON.stringify(favs)); }

  var sel = $('#aSector');
  sel.innerHTML += SECT.map(function (s) { return '<option value="' + s.slug + '">' + esc(s.name) + '</option>'; }).join('');
  var st = { cat: 'all', page: 1, view: 'list' };

  var STOP = /^(a|an|the|and|or|of|on|in|for|to|with|about|i|we|my|our|me|need|needs|want|looking|find|some|any|course|courses|training|train|staff|team|teams|learn|learning|level|please|help)$/;
  function words(q) {
    return String(q).toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/)
      .filter(function (w) { return w.length > 1 && !STOP.test(w); })
      .map(function (w) { return w.length > 4 ? w.replace(/(ing|s)$/, '') : w; });
  }
  function hay(c) { return (c.t + ' ' + c.s.name + ' ' + CAT[c.cat]).toLowerCase(); }
  function kwMatch(c, q) { var w = words(q); if (!w.length) return !q.trim() || hay(c).indexOf(q.trim().toLowerCase()) > -1; var h = hay(c); return w.every(function (x) { return h.indexOf(x) > -1; }); }
  var kw = function () { return $('#aQ').value.trim(); };
  function matches(c, ignoreCat) {
    var lv = $('#aLevel').value, dl = $('#aDel').value, paid = ($('input[name="aPaid"]:checked') || {}).value || 'all';
    return (ignoreCat || st.cat === 'all' || c.cat === st.cat) && (sel.value === 'all' || c.s === ANY || c.s.slug === sel.value) &&
      kwMatch(c, kw()) && (lv === 'all' || c.lvl === lv) && (paid === 'all' || (paid === 'free') === c.free) &&
      (dl === 'all' || dl === 'online' || (dl === 'virtual' && c.virtual) || (dl === 'venue' && c.venue)) &&
      (!$('#aWeekly').checked || c.weekly) && (!$('#aFav').checked || favs[c.id]);
  }
  function sorter() {
    var v = $('#aSort').value;
    return function (a, b) {
      if (v === 'za') return b.t.localeCompare(a.t);
      if (v === 'short') return a.mins - b.mins || a.t.localeCompare(b.t);
      if (v === 'level') return a.lvl.localeCompare(b.lvl) || a.t.localeCompare(b.t);
      return a.t.localeCompare(b.t);
    };
  }
  function outcomes(c) {
    return ['Explain what ' + c.t.toLowerCase() + ' means in ' + (c.s === ANY ? 'your' : (WHERE[c.s.slug] || c.s.name.toLowerCase())) + ' settings',
      'Recognise the key signs, risks and responsibilities involved',
      'Apply the relevant legislation, standards and good practice',
      'Know when and how to record, report and escalate concerns',
      'Reflect on your own practice and plan next steps'];
  }
  /* QA 2 (18 Dec): sector names read naturally in sentences ("for childminders", not "childminders teams") */
  var WHO = { 'adult-care': 'adult care teams', 'childminders': 'childminders', 'children-services': 'children\u2019s services teams', 'childrens-home': 'children\u2019s home teams',
    'early-years': 'early years teams', 'education': 'education staff', 'foster-care': 'foster carers', 'leaving-care': 'leaving care teams', 'social-work': 'social workers' };
  var WHERE = { 'adult-care': 'adult care', 'childminders': 'childminding', 'children-services': 'children\u2019s services', 'childrens-home': 'children\u2019s home',
    'early-years': 'early years', 'education': 'education', 'foster-care': 'foster care', 'leaving-care': 'leaving care', 'social-work': 'social work' };
  function blurb(c) {
    return c.cat === 'wellbeing' ? 'Practical tools to look after your own well-being and support the people around you.' :
      c.cat === 'life' ? 'Everyday skills that build confidence at work and at home.' :
      (c.s === ANY ? 'Practical, CPD-accredited training for every sector, with real scenarios from care and education settings.' : 'Practical, CPD-accredited training for ' + (WHO[c.s.slug] || c.s.name.toLowerCase() + ' teams') + ', with real scenarios from the sector.');
  }
  var I = function (d) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'; };
  var IC = {
    bars: I('M4 20v-4M9 20v-8M14 20V8M19 20V4'), pin: I('M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11zM12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z'),
    laptop: I('M4 5h16v10H4zM2 19h20'), video: I('M3 6h12v12H3zM15 10l6-3v10l-6-3'), users: I('M9 11a4 4 0 100-8 4 4 0 000 8zM2 21c0-4 3-6 7-6s7 2 7 6M17 3.5a4 4 0 010 7.5M22 21c0-3-1.5-5-4-5.7'),
    clock: I('M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2'), info: I('M12 21a9 9 0 100-18 9 9 0 000 18zM12 11v6M12 7.5h.01'),
    dl: I('M12 4v11M7 10l5 5 5-5M5 20h14'), coin: I('M12 21a9 9 0 100-18 9 9 0 000 18zM9.5 15.5h5M10.5 15.5v-6a2 2 0 013.6-1.2M9.5 12h4')
  };
  function card(c) {
    var book = c.venue || c.virtual;
    var del = '<li>' + IC.laptop + 'Online</li>' + (c.virtual ? '<li>' + IC.video + 'Virtual</li>' : '') + (c.venue ? '<li>' + IC.users + 'At Venue</li>' : '');
    return '<li class="ac2">' +
      '<div class="ac2__media"><img src="' + c.img + '" alt="" width="360" height="270">' +
        '<button type="button" class="ac__heart" data-fav="' + c.id + '" aria-pressed="' + !!favs[c.id] + '" aria-label="Save ' + esc(c.t) + ' to favourites"><svg aria-hidden="true"><use href="#i-heart"/></svg></button>' +
        (c.weekly ? '<span class="ac2__flag">Free this week</span>' : '') +
      '</div>' +
      '<div class="ac2__main">' +
        '<p class="ac2__tags"><span class="ac2__sec">' + esc(c.s.name) + '</span>' + (c.cat !== 'vocational' ? '<span class="ac2__cat ac2__cat--' + c.cat + '">' + CAT[c.cat] + '</span>' : '') + '</p>' +
        '<h3 class="ac2__t">' + esc(c.t) + '</h3>' +
        '<p class="ac2__d">' + esc(blurb(c)) + '</p>' +
        '<ul class="ac2__meta"><li>' + IC.bars + c.lvl + '</li><li class="ac2__mins">' + IC.clock + c.mins + ' mins (CPD)</li><li>' + IC.pin + 'England <i class="apl__plus" title="Also Scotland, Wales and Northern Ireland">+3</i></li>' + del + '</ul>' +
        '<p class="ac2__price">Online: <b>' + (c.free ? 'Free' : c.credits + ' credit' + (c.credits > 1 ? 's' : '')) + '</b>' + (book ? ' · Virtual &amp; at venue: price on request' : '') + '</p>' +
      '</div>' +
      '<div class="ac2__side">' +
        (c.comp ? '<span class="ac2__comp"><svg aria-hidden="true"><use href="#i-check"/></svg>Competency Assessment</span>' : '<span class="ac2__comp ac2__comp--no">Certificate on completion</span>') +
        '<span class="ac2__icons"><button type="button" class="ac2__ib" data-info="' + c.id + '" aria-haspopup="dialog" aria-label="Course details: ' + esc(c.t) + '" title="Course details">' + IC.info + '</button>' +
        '<button type="button" class="ac2__ib" data-dl="' + c.id + '" aria-label="Download the course outline: ' + esc(c.t) + '" title="Download course outline">' + IC.dl + '</button></span>' +
        (book ? '<button type="button" class="btn btn--primary btn--sm" data-book-request data-course="' + esc(c.t) + '">Book Virtual / At Venue <svg><use href="#i-arrow"/></svg></button>'
              : '<a class="btn btn--primary btn--sm" href="../signup/">Book this course online <svg><use href="#i-arrow"/></svg></a>') +
        '<button type="button" class="btn btn--white btn--sm" data-out="' + c.id + '" aria-haspopup="dialog">View Course Outcomes</button>' +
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
    var base = ALL.filter(function (c) { return matches(c, true); });
    $$('[data-n]').forEach(function (n) { var k = n.dataset.n; n.textContent = k === 'all' ? base.length : base.filter(function (c) { return c.cat === k; }).length; });
    var res = ALL.filter(function (c) { return matches(c); }).sort(sorter());
    var pages = Math.max(1, Math.ceil(res.length / PER)); if (st.page > pages) st.page = pages;
    var from = (st.page - 1) * PER;
    $('#aHeadN').textContent = res.length + ' course' + (res.length === 1 ? '' : 's');
    var secName = sel.value === 'all' ? 'All sectors' : sel.options[sel.selectedIndex].text;
    $('#aHeadS').textContent = secName + ' · ' + (st.cat === 'all' ? 'all categories' : CAT[st.cat]) + (kw() ? ' · “' + kw() + '”' : '');
    $('#aMeta').textContent = res.length ? 'Showing ' + (from + 1) + '–' + Math.min(from + PER, res.length) + ' of ' + res.length + ' · example list for this preview' : '';
    list.innerHTML = res.length ? res.slice(from, from + PER).map(card).join('') :
      '<li class="aempty-sm">No courses match these filters. Try clearing a filter, or ask <b>Find my training</b> above and we’ll create it for you.</li>';
    $('#aPager').innerHTML = pager(res.length);
    var on = [sel.value !== 'all', !!kw(), $('#aLevel').value !== 'all', $('#aCountry').value !== 'all', $('#aDel').value !== 'all', $('#aWeekly').checked, $('#aFav').checked,
      (($('input[name="aPaid"]:checked') || {}).value || 'all') !== 'all'].filter(Boolean).length;
    $('#afN').hidden = !on; $('#afN').textContent = on + ' on';
  }
  function setCat(cat) {
    if (!CAT[cat] && cat !== 'all') cat = 'all';
    st.cat = cat;
    $$('.atab2').forEach(function (x) { x.setAttribute('aria-selected', String(x.dataset.cat === cat)); x.tabIndex = x.dataset.cat === cat ? 0 : -1; });
    render();
  }
  function goList() { var top = $('#catalogue').getBoundingClientRect().top + window.scrollY - 90; window.scrollTo({ top: top, behavior: 'smooth' }); }

  /* ---- controls ---- */
  $$('.atab2').forEach(function (b) { b.addEventListener('click', function () { setCat(b.dataset.cat); }); });
  $('.atabs2').addEventListener('keydown', function (e) {   // arrow keys move between tabs
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    var t = $$('.atab2'), i = t.indexOf(document.activeElement); if (i < 0) return;
    var n = t[(i + (e.key === 'ArrowRight' ? 1 : t.length - 1)) % t.length]; n.focus(); n.click(); e.preventDefault();
  });
  ['#aSector', '#aLevel', '#aCountry', '#aDel', '#aWeekly', '#aFav', '#aSort'].forEach(function (id) { $(id).addEventListener('change', function () { render(); }); });
  function syncKw(from, to) { $(to).value = $(from).value; render(); }
  $('#aQ').addEventListener('input', function () { syncKw('#aQ', '#aQ2'); });
  $('#aQ2').addEventListener('input', function () { syncKw('#aQ2', '#aQ'); });
  $$('input[name="aPaid"]').forEach(function (r) { r.addEventListener('change', function () { render(); }); });
  $$('.atview button').forEach(function (b) {
    b.addEventListener('click', function () {
      st.view = b.dataset.view; list.classList.toggle('is-grid', st.view === 'grid');
      $$('.atview button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    });
  });
  $('#aClear').addEventListener('click', function () {
    sel.value = 'all'; $('#aQ').value = ''; $('#aQ2').value = ''; $('#aLevel').value = 'all'; $('#aCountry').value = 'all'; $('#aDel').value = 'all';
    $('#aWeekly').checked = false; $('#aFav').checked = false; $('input[name="aPaid"][value="all"]').checked = true; $('#aSort').value = 'az';
    setCat('all');
  });
  /* tablet and phone: "Refine your search" opens and closes so the courses stay near the top */
  $('#afTg').addEventListener('click', function () { var o = this.getAttribute('aria-expanded') !== 'true'; this.setAttribute('aria-expanded', String(o)); $('.afilters2').classList.toggle('is-open', o); });
  var guest = $('#atGuest'); if (guest) guest.addEventListener('click', function (e) { e.preventDefault(); goList(); });

  /* ---- toast (favourites for guests) ---- */
  var toast = document.createElement('div'); toast.className = 'atoast2'; toast.setAttribute('role', 'status'); toast.hidden = true; document.body.appendChild(toast);
  function say(t) { toast.innerHTML = t; toast.hidden = false; clearTimeout(say.t); say.t = setTimeout(function () { toast.hidden = true; }, 3600); }

  function byId(id) { return ALL.filter(function (x) { return x.id === id; })[0]; }
  function download(c) {
    var txt = c.t + '\n' + c.s.name + ' · ' + CAT[c.cat] + ' · ' + c.lvl + ' · ' + c.mins + ' CPD minutes\n\n' + blurb(c) + '\n\nBy the end of this course, learners will be able to:\n' +
      outcomes(c).map(function (o) { return '- ' + o; }).join('\n') + '\n\nDelivery: Online' + (c.virtual ? ', Virtual' : '') + (c.venue ? ', At your venue' : '') +
      '\nCountries: England, Scotland, Wales, Northern Ireland\n\nVocational Training Hub · vocationaltraininghub.com\n';
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/plain' }));
    a.download = c.t.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') + '-course-outline.txt';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    say('Downloaded the course outline for <b>' + esc(c.t) + '</b>.');
  }
  list.addEventListener('click', function (e) {
    var f = e.target.closest('[data-fav]');
    if (f) {
      favs[f.dataset.fav] = !favs[f.dataset.fav]; saveFavs(); f.setAttribute('aria-pressed', String(!!favs[f.dataset.fav]));
      if (favs[f.dataset.fav] && !USER) say('Saved for this visit. <a href="../signup/">Sign up free</a> to keep your favourites.');
      if ($('#aFav').checked) render(true);
      return;
    }
    var o = e.target.closest('[data-out]'); if (o) return openModal(o, 'out');
    var inf = e.target.closest('[data-info]'); if (inf) return openModal(inf, 'info');
    var dl = e.target.closest('[data-dl]'); if (dl) download(byId(dl.dataset.dl));
  });

  /* ---- pop-out: course outcomes (16 Dec) and course details (info button) ---- */
  var om = document.createElement('div');
  om.className = 'omodal'; om.hidden = true;
  om.innerHTML = '<div class="omodal__box" role="dialog" aria-modal="true" aria-labelledby="omTitle"><button type="button" class="vmodal__x" data-om-x aria-label="Close">×</button>' +
    '<p class="eyebrow" id="omK">Course outcomes</p><h2 class="omodal__t" id="omTitle"></h2><div id="omBody"></div><div class="omodal__foot" id="omFoot"></div></div>';
  document.body.appendChild(om);
  var omLast = null;
  function openModal(btn, mode) {
    var c = byId(btn.dataset.out || btn.dataset.info); if (!c) return;
    omLast = btn;
    $('#omK').textContent = mode === 'out' ? 'Course outcomes' : 'Course details';
    $('#omTitle').textContent = c.t;
    $('#omBody').innerHTML = mode === 'out' ?
      '<p class="omodal__lede">By the end of this course, learners will be able to:</p><ul class="ticks">' + outcomes(c).map(function (x) { return '<li><svg><use href="#i-check"/></svg>' + esc(x) + '</li>'; }).join('') + '</ul>' :
      '<p class="omodal__lede">' + esc(blurb(c)) + '</p><dl class="omodal__dl">' +
        '<dt>Sector</dt><dd>' + esc(c.s.name) + '</dd><dt>Category</dt><dd>' + CAT[c.cat] + '</dd><dt>Level</dt><dd>' + c.lvl + '</dd>' +
        '<dt>Length</dt><dd>' + c.mins + ' minutes (CPD)</dd><dt>Delivery</dt><dd>Online' + (c.virtual ? ', Virtual' : '') + (c.venue ? ', At your venue' : '') + '</dd>' +
        '<dt>Price</dt><dd>Online: ' + (c.free ? 'Free' : c.credits + ' credit' + (c.credits > 1 ? 's' : '')) + ((c.venue || c.virtual) ? '; virtual and at venue: price on request' : '') + '</dd>' +
        '<dt>Countries</dt><dd>England, Scotland, Wales, Northern Ireland</dd><dt>Assessment</dt><dd>' + (c.comp ? 'Competency Assessment and certificate' : 'Certificate on completion') + '</dd></dl>';
    $('#omFoot').innerHTML = (c.venue || c.virtual ? '<button type="button" class="btn btn--primary" data-book-request data-course="' + esc(c.t) + '">Book Virtual / At Venue</button>' : '<a class="btn btn--primary" href="../signup/">Book this course online</a>') +
      '<button type="button" class="btn btn--white" data-om-x>Close</button>';
    om.hidden = false; document.body.style.overflow = 'hidden';
    om.querySelector('[data-om-x]').focus();
  }
  function closeOut() { if (om.hidden) return; om.hidden = true; document.body.style.overflow = ''; if (omLast) omLast.focus(); }
  om.addEventListener('click', function (e) {
    if (e.target === om || e.target.closest('[data-om-x]')) { closeOut(); return; }
    var bk = e.target.closest('[data-book-request]');
    if (bk) {   /* hand over to the booking request; focus later returns to the card's own Book button */
      e.preventDefault(); e.stopPropagation(); om.hidden = true; document.body.style.overflow = '';
      var cardBk = omLast && omLast.closest('.ac2').querySelector('[data-book-request]');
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
    st.page = +b.dataset.page; render(true); goList();
  });

  /* ---- "Find my training" AI search (Neil 18 Dec): real matches show the courses; no exact match tells the team to create it ---- */
  var REQ = 'vthCourseReqs';
  function saveReq(q) {
    var r; try { r = JSON.parse(LS.getItem(REQ) || '[]') || []; } catch (e) { r = []; }
    var dup = r.filter(function (x) { return x.q.toLowerCase() === q.toLowerCase() && Date.now() - new Date(x.at) < 864e5; })[0];
    if (dup) return dup;
    var u = USER || {}, rec = { id: 'R' + Date.now().toString(36).toUpperCase(), q: q, who: u.first ? (u.first + ' ' + (u.last || '')).trim() : 'Visitor', email: u.email || '',
      sector: sel.value === 'all' ? 'All sectors' : sel.options[sel.selectedIndex].text, at: new Date().toISOString(), status: 'New' };
    r.push(rec); LS.setItem(REQ, JSON.stringify(r)); return rec;
  }
  $('#aiForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var q = $('#aiQ').value.trim(), out = $('#aiOut'), w = words(q);
    out.hidden = false; out.className = 'aif__out';
    if (!q || !w.length) { out.classList.add('is-hint'); out.innerHTML = 'Tell us the subject, e.g. “first aid for childminders” or “dementia awareness”.'; $('#aiQ').focus(); return; }
    var exact = ALL.filter(function (c) { return kwMatch(c, q); });
    if (exact.length) {
      $('#aQ').value = $('#aQ2').value = q; setCat('all');
      var n = ALL.filter(function (c) { return matches(c); }).length;
      out.classList.add('is-ok');
      out.innerHTML = '<svg aria-hidden="true"><use href="#i-check"/></svg><span>We found <b>' + n + ' course' + (n === 1 ? '' : 's') + '</b> for “' + esc(q) + '”. ' + (n ? 'They’re listed below.' : 'Clear a filter to see them.') + '</span>';
      setTimeout(goList, 250);
      return;
    }
    saveReq(q);
    var near = ALL.filter(function (c) { var h = hay(c); return w.some(function (x) { return x.length > 3 && h.indexOf(x) > -1; }); });
    var seen = {}; near = near.filter(function (c) { if (seen[c.t]) return false; seen[c.t] = 1; return true; }).slice(0, 3);
    out.classList.add('is-req');
    out.innerHTML = '<span class="aif__ri" aria-hidden="true">' + I('M12 3l2.2 5.6L20 9l-4.4 3.8L17 19l-5-3.2L7 19l1.4-6.2L4 9l5.8-.4z') + '</span><div><b>We don’t have a course on this yet. We’ve told our team to create it.</b>' +
      '<p>' + (USER && USER.email ? 'We’ll email <b>' + esc(USER.email) + '</b> when “' + esc(q) + '” is ready.' : 'Your request for “' + esc(q) + '” has been sent. <a href="../signup/">Sign up free</a> and we’ll tell you when it’s ready.') + '</p>' +
      (near.length ? '<p class="aif__near">Closest courses we have now: ' + near.map(function (c) { return '<button type="button" data-near="' + esc(c.t) + '">' + esc(c.t) + '</button>'; }).join('') + '</p>' : '') + '</div>';
  });
  $('#aiOut').addEventListener('click', function (e) {
    var b = e.target.closest('[data-near]'); if (!b) return;
    $('#aQ').value = $('#aQ2').value = b.dataset.near; setCat('all'); goList();
  });

  /* ---- links from the menu and other pages ---- */
  var P = new URLSearchParams(location.search);
  var pre = P.get('s'); if (pre && $('option[value="' + pre + '"]', sel)) sel.value = pre;
  var preQ = P.get('q'); if (preQ) $('#aQ').value = $('#aQ2').value = preQ.slice(0, 80);
  setCat(P.get('cat') || 'all');
  /* menu "Access Training" links on this page switch the tab without a reload */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href*="training/?cat="]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var u = new URL(a.href, location.href); if (u.pathname !== location.pathname) return;
    e.preventDefault(); history.replaceState(null, '', u.search + u.hash);
    var dd = a.closest('.nav__dd'); if (dd) { dd.classList.remove('is-open'); var bt = dd.querySelector('.nav__ddbtn'); if (bt) bt.setAttribute('aria-expanded', 'false'); }
    var m = $('#menu'), tg = $('.nav__toggle');
    if (m && m.classList.contains('is-open') && tg) tg.click();
    setCat(u.searchParams.get('cat')); goList();
  });
})();
