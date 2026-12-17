/* Regulators finder (Neil 16 Dec 10:22 PM, VTH-Regulators-Design-Brief.pdf).
   Country + sector -> the bodies for that setting (all 36 combinations, regulators.json, from Neil's Sectors.csv)
   + our real VTH courses for that sector (data.js topics, linked to the Training page).
   Extra questions: English childminders (who registers you), Northern Ireland Trust routes (Trust area),
   Early Years outside England (setting type). States: first visit, field errors, loading, one body,
   several bodies + "All bodies" filter + 5 courses a page, no verified match, loading failure.
   Valid choices, filter and page are kept in the URL so a shared link or Back restores the result. */
(function () {
  'use strict';
  var d = document, $ = function (s, c) { return (c || d).querySelector(s); }, $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var form = $('#rgForm'); if (!form) return;
  var cSel = $('#rgCountry'), sSel = $('#rgSector'), extra = $('#rgExtra'), go = $('#rgGo'), live = $('#rgLive');
  var res = $('#rgRes'), resH = $('#rgResH'), resB = $('#rgResBody');
  var SECT = window.VTH_SECTORS || [], PER = 5;
  var DATA = null, busy = false, st = { body: 'all', page: 1 };

  /* Country and sector lists are known up front, so the form works before the data loads */
  var COUNTRIES = [['england', 'England'], ['scotland', 'Scotland'], ['wales', 'Wales'], ['northern-ireland', 'Northern Ireland']];
  var SECTORS = [['adult-care', 'Adult Care'], ['early-years', 'Early Years'], ['childminders', 'Childminders'], ['education', 'Education'], ['fostering', 'Fostering'], ['childrens-homes', 'Children’s Homes'], ['leaving-care', 'Leaving Care'], ['childrens-services', 'Children’s Services'], ['social-workers', 'Social Workers']];
  cSel.insertAdjacentHTML('beforeend', COUNTRIES.map(function (c) { return '<option value="' + c[0] + '">' + c[1] + '</option>'; }).join(''));
  sSel.insertAdjacentHTML('beforeend', SECTORS.map(function (s) { return '<option value="' + s[0] + '">' + esc(s[1]) + '</option>'; }).join(''));
  var nameOf = function (list, id) { for (var i = 0; i < list.length; i++) if (list[i][0] === id) return list[i][1]; return ''; };

  var TRUSTS = [['trust-belfast', 'Belfast'], ['trust-northern', 'Northern'], ['trust-south-eastern', 'South Eastern'], ['trust-southern', 'Southern'], ['trust-western', 'Western']];
  var TRUST_ROUTES = ['early-years', 'childminders', 'fostering', 'leaving-care', 'childrens-services'];

  /* ---- the extra question for this country + sector (none for most) ---- */
  function question(c, s) {
    if (c === 'england' && s === 'childminders') return { k: 'reg', legend: 'Who are you registered with?', type: 'radio',
      opts: [['ofsted', 'Ofsted'], ['agency', 'A childminder agency'], ['unsure', 'I’m not sure']], err: 'Choose who you’re registered with' };
    if (c === 'northern-ireland' && TRUST_ROUTES.indexOf(s) > -1) return { k: 'trust', legend: 'Which Health and Social Care Trust area are you in?', type: 'select',
      opts: TRUSTS.map(function (t) { return [t[0], t[1] + ' Trust']; }), err: 'Choose your Trust area',
      help: 'https://www.nidirect.gov.uk/contacts/health-and-social-care-trusts' };
    if (s === 'early-years' && c && c !== 'england') return { k: 'setting', legend: 'What type of setting are you?', type: 'radio',
      opts: [['funded', 'Nursery or pre-school with funded early education'], ['childcare', 'Childcare only (no funded early education)'], ['unsure', 'I’m not sure']], err: 'Choose your setting type' };
    return null;
  }
  var answers = {};
  function drawExtra() {
    var c = cSel.value, s = sSel.value, q = question(c, s);
    extra.innerHTML = ''; extra.hidden = !q;
    if (!q) return;
    var id = 'rgQ_' + q.k, html;
    if (q.type === 'radio') {
      html = '<fieldset class="rg-q fld" id="' + id + 'Fld" aria-describedby="' + id + 'Err"><legend class="lbl">' + esc(q.legend) + '</legend><div class="rg-q__opts">' +
        q.opts.map(function (o) { return '<label class="rg-radio"><input type="radio" name="' + q.k + '" value="' + o[0] + '"' + (answers[q.k] === o[0] ? ' checked' : '') + '><span>' + esc(o[1]) + '</span></label>'; }).join('') +
        '</div><p class="ferr" id="' + id + 'Err">' + esc(q.err) + '</p></fieldset>';
    } else {
      html = '<div class="rg-q fld" id="' + id + 'Fld"><label class="lbl" for="' + id + '">' + esc(q.legend) + '</label><div class="rg-q__row"><select class="sel" id="' + id + '" name="' + q.k + '" aria-describedby="' + id + 'Err"><option value="">Choose a Trust area</option>' +
        q.opts.map(function (o) { return '<option value="' + o[0] + '"' + (answers[q.k] === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') +
        '</select><a class="btn btn--white rg-help" href="' + q.help + '" target="_blank" rel="noopener">Help me find it <svg aria-hidden="true"><use href="#i-ext"/></svg><span class="sr-only"> (opens nidirect in a new tab)</span></a></div><p class="ferr" id="' + id + 'Err">' + esc(q.err) + '</p></div>';
    }
    extra.innerHTML = html;
  }
  extra.addEventListener('change', function (e) {
    var t = e.target; if (!t.name) return;
    answers[t.name] = t.value; var f = t.closest('.fld'); if (f) f.classList.remove('is-err');
    clearResults();
  });

  /* On change: remove outdated results and clear dependent questions; keep the other valid choice */
  function onMainChange(e) {
    e.target.closest('.fld').classList.remove('is-err');
    answers = {}; st = { body: 'all', page: 1 };
    drawExtra(); clearResults();
  }
  cSel.addEventListener('change', onMainChange);
  sSel.addEventListener('change', onMainChange);
  function clearResults() { res.hidden = true; resB.innerHTML = ''; live.textContent = ''; }

  /* ---- validation ---- */
  function validate() {
    var first = null;
    [[cSel, '#rgCountryFld'], [sSel, '#rgSectorFld']].forEach(function (p) {
      var bad = !p[0].value; $(p[1]).classList.toggle('is-err', bad); if (bad && !first) first = p[0];
    });
    var q = question(cSel.value, sSel.value);
    if (q && !first) {
      var f = $('#rgQ_' + q.k + 'Fld'), bad = !answers[q.k];
      f.classList.toggle('is-err', bad);
      if (bad) first = q.type === 'radio' ? $('input', f) : $('select', f);
    }
    if (first) first.focus();
    return !first;
  }

  /* ---- data ---- */
  function load() {
    if (DATA) return Promise.resolve(DATA);
    return fetch('regulators.json', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (j) { DATA = j; return j; });
  }

  function entries() {
    var c = cSel.value, s = sSel.value, list = (DATA.matrix[c + '|' + s] || []).slice();
    if (answers.reg && answers.reg !== 'unsure') list = list.filter(function (x) { return !x.reg || x.reg === answers.reg; });
    if (answers.setting === 'childcare') list = list.filter(function (x) { return !x.edu; });
    return list.map(function (x) {
      var id = x.b === 'TRUST' ? answers.trust : x.b, b = DATA.bodies[id] || {};
      return { id: id, name: b.name, short: b.short, logo: b.logo, url: x.url || b.url, link: x.link || b.link, role: x.role, remit: x.remit };
    });
  }
  function courses(bodies) {
    var slug = (DATA.sectors.filter(function (x) { return x[0] === sSel.value; })[0] || [])[2];
    var hub = SECT.filter(function (x) { return x.slug === slug; })[0];
    if (!hub) return [];
    return hub.topics.map(function (t) {
      return { t: t, href: '../training/?s=' + slug + '&q=' + encodeURIComponent(t), sector: hub.name, bodies: bodies.map(function (b) { return b.id; }) };
    });
  }

  /* ---- render ---- */
  /* Neil's zip only has these logos in white (made for dark backgrounds), so their tile is navy (PM 17 Dec) */
  var DARK_LOGOS = ['cqc', 'scw', 'trust-northern', 'trust-south-eastern'];
  function bodyCard(b, unclear, pick) {
    var logo = b.logo ? '<span class="rg-body__logo' + (DARK_LOGOS.indexOf(b.logo) > -1 ? ' rg-body__logo--dark' : '') + '"><img src="../img/regulators/' + b.logo + '.png" alt="" loading="lazy"></span>' : '<span class="rg-body__logo rg-body__logo--icon"><svg aria-hidden="true"><use href="#i-home"/></svg></span>';
    return '<article class="rg-body' + (unclear ? ' rg-body--tbc' : '') + (pick ? (pick === b.id ? ' is-picked' : ' is-dim') : '') + '" data-body="' + esc(b.id) + '">' + logo +
      '<p class="rg-body__role">' + esc(b.role) + '</p><h3 class="rg-body__name">' + esc(b.name) + '</h3><p class="rg-body__remit">' + esc(b.remit) + '</p>' +
      (b.url ? '<a class="btn rg-body__go" href="' + esc(b.url) + '" target="_blank" rel="noopener">' + esc(b.link) + ' <svg aria-hidden="true"><use href="#i-ext"/></svg><span class="sr-only"> for ' + esc(b.name) + ' (opens in a new tab)</span></a>' : '') +
      '</article>';
  }
  function render(focus) {
    var c = cSel.value, s = sSel.value, key = c + '|' + s, unclear = DATA.unclear.indexOf(key) > -1;
    var bodies = entries(), list = unclear ? [] : courses(bodies);
    var sector = nameOf(SECTORS, s), country = nameOf(COUNTRIES, c);
    if (st.body !== 'all' && (unclear || bodies.length < 2 || !bodies.some(function (b) { return b.id === st.body; }))) st.body = 'all';
    /* QA 17 Dec: a body chip visibly focuses the results on that body (its card highlighted, the others dimmed,
       count + "Relevant to" name only that body). Courses are shared by every body for the sector, so none are hidden. */
    var pick = st.body === 'all' ? '' : st.body, pickB = pick ? bodies.filter(function (b) { return b.id === pick; })[0] : null;
    resH.textContent = sector + ' in ' + country;
    var html = (s === 'social-workers' ? '<p class="rg-kicker">Professional registration</p>' : '') + '<div class="rg-res__grid"><div class="rg-bodies">' + bodies.map(function (b) { return bodyCard(b, unclear, pick); }).join('') + '</div><div class="rg-courses">';
    if (!list.length) {
      html += '<div class="rg-empty" role="status"><p class="rg-empty__k">No course match yet</p><h3>We haven’t published a course match for this selection yet.</h3>' +
        '<p>' + (unclear ? 'We’re confirming which body reviews these services in Northern Ireland. The official links on the left are verified.' : 'The official links on the left are verified.') + ' Our team can tell you which of our courses other ' + esc(sector.toLowerCase()) + ' teams use.</p>' +
        '<div class="rg-empty__go"><a class="btn btn--primary" href="../contact/">Ask our team <svg aria-hidden="true"><use href="#i-arrow"/></svg></a><button type="button" class="btn btn--white" data-change>Change selection</button></div></div>';
    } else {
      if (st.body !== 'all' && !bodies.some(function (b) { return b.id === st.body; })) st.body = 'all';
      var shown = list.filter(function (x) { return st.body === 'all' || x.bodies.indexOf(st.body) > -1; });
      var pages = Math.max(1, Math.ceil(shown.length / PER)); st.page = Math.min(Math.max(1, st.page), pages);
      var from = (st.page - 1) * PER, part = shown.slice(from, from + PER);
      var both = bodies.map(function (x) { return x.name; }), bothTxt = both.length > 2 ? both.slice(0, -1).join(', ') + ' and ' + both[both.length - 1] : both.join(' and ');
      html += '<div class="rg-courses__head"><div class="rg-courses__title">' +
        (pickB ? '<h3 class="rg-courses__h">Courses for ' + esc(pickB.name) + '</h3><p class="rg-shared">These courses support ' + (both.length > 2 ? 'all of ' : 'both ') + esc(bothTxt) + ' requirements.</p>' : '') +
        '<p class="rg-count" id="rgCount">Showing ' + (from + 1) + '–' + (from + part.length) + ' of ' + shown.length + ' ' + esc(sector) + ' courses</p></div>';
      if (bodies.length > 1) html += '<div class="rg-filter" role="group" aria-label="Filter courses by body"><button type="button" class="rg-chip" data-fb="all" aria-pressed="' + (st.body === 'all') + '">All bodies</button>' +
        bodies.map(function (b) { return '<button type="button" class="rg-chip" data-fb="' + esc(b.id) + '" aria-pressed="' + (st.body === b.id) + '">' + esc(b.short) + '</button>'; }).join('') + '</div>';
      html += '</div><ul class="rg-clist" aria-describedby="rgCount">' + part.map(function (x) {
        var src = bodies.filter(function (b) { return x.bodies.indexOf(b.id) > -1 && b.url && (st.body === 'all' || b.id === st.body); })[0];
        return '<li class="rg-course"><p class="rg-course__k">Course</p><h3>' + esc(x.t) + '</h3><p class="rg-course__meta">For ' + esc(x.sector) + ' teams · Online, virtual or at your venue</p>' +
          '<p class="rg-course__for">Relevant to: ' + bodies.filter(function (b) { return x.bodies.indexOf(b.id) > -1 && (!pick || b.id === pick); }).map(function (b) { return '<span>' + esc(b.short) + '</span>'; }).join('') + '</p>' +
          '<p class="rg-course__go"><a href="' + esc(x.href) + '">View course <svg aria-hidden="true"><use href="#i-arrow"/></svg><span class="sr-only">: ' + esc(x.t) + '</span></a>' +
          (src ? '<a href="' + esc(src.url) + '" target="_blank" rel="noopener">Read the standards <svg aria-hidden="true"><use href="#i-ext"/></svg><span class="sr-only"> from ' + esc(src.name) + ' (opens in a new tab)</span></a>' : '') + '</p></li>';
      }).join('') + '</ul>';
      if (pages > 1) html += '<nav class="rg-pager" aria-label="Course pages"><button type="button" class="btn btn--white" data-pg="' + (st.page - 1) + '"' + (st.page === 1 ? ' disabled' : '') + '><svg class="flip" aria-hidden="true"><use href="#i-arrow"/></svg>Previous</button><span>Page ' + st.page + ' of ' + pages + '</span><button type="button" class="btn btn--white" data-pg="' + (st.page + 1) + '"' + (st.page === pages ? ' disabled' : '') + '>Next<svg aria-hidden="true"><use href="#i-arrow"/></svg></button></nav>';
    }
    html += '</div></div>';
    resB.innerHTML = html; res.hidden = false;
    live.textContent = 'Showing results for ' + sector + ' in ' + country + (pickB ? ', courses for ' + pickB.name : '') + '.';
    saveUrl();
    if (focus) { resH.focus({ preventScroll: true }); scrollToRes(); }
  }
  function renderError() {
    resH.textContent = nameOf(SECTORS, sSel.value) + ' in ' + nameOf(COUNTRIES, cSel.value);
    resB.innerHTML = '<div class="rg-fail" role="alert"><span class="rg-fail__ico"><svg aria-hidden="true"><use href="#i-alert"/></svg></span><div><h3>We couldn’t load these results. Please try again.</h3><p>Your choices are kept. Check your connection, then try again.</p><button type="button" class="btn btn--primary" data-retry>Try again</button></div></div>';
    res.hidden = false; live.textContent = 'We couldn’t load these results.';
    resH.focus({ preventScroll: true }); scrollToRes();
  }
  function scrollToRes() { var y = res.getBoundingClientRect().top + window.scrollY - 100; window.scrollTo({ top: y, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }

  /* ---- submit (no duplicate clicks; announce while finding) ---- */
  function run(focus) {
    if (busy) return; busy = true;
    go.disabled = true; go.setAttribute('aria-busy', 'true'); go.classList.add('is-busy');
    live.textContent = 'Finding relevant standards…';
    var t0 = Date.now();
    load().then(function () {
      setTimeout(function () { done(); render(focus); }, Math.max(0, 350 - (Date.now() - t0)));
    }, function () { done(); renderError(); });
    function done() { busy = false; go.disabled = false; go.removeAttribute('aria-busy'); go.classList.remove('is-busy'); }
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault(); if (busy) return;
    if (!validate()) { clearResults(); return; }
    st = { body: 'all', page: 1 }; run(true);
  });
  resB.addEventListener('click', function (e) {
    var t = e.target.closest('[data-fb],[data-pg],[data-change],[data-retry]'); if (!t) return;
    if (t.hasAttribute('data-retry')) { run(true); return; }
    if (t.hasAttribute('data-change')) { cSel.focus(); window.scrollTo({ top: form.getBoundingClientRect().top + window.scrollY - 110, behavior: 'smooth' }); return; }
    if (t.hasAttribute('data-fb')) { st.body = t.getAttribute('data-fb'); st.page = 1; render(false); var nb = $('[data-fb="' + st.body + '"]', resB); if (nb) nb.focus(); return; }
    if (t.hasAttribute('data-pg') && !t.disabled) { st.page = +t.getAttribute('data-pg'); render(false); var c = $('#rgCount'); if (c) { c.setAttribute('tabindex', '-1'); c.focus({ preventScroll: true }); } var top = $('.rg-courses', resB).getBoundingClientRect().top + window.scrollY - 110; if (top < window.scrollY) window.scrollTo({ top: top, behavior: 'smooth' }); }
  });

  /* ---- URL: save valid choices + filter + page; restore on load / Back ---- */
  function saveUrl() {
    var p = new URLSearchParams();
    p.set('country', cSel.value); p.set('sector', sSel.value);
    Object.keys(answers).forEach(function (k) { if (answers[k]) p.set(k, answers[k]); });
    if (st.body !== 'all') p.set('body', st.body);
    if (st.page > 1) p.set('page', st.page);
    history.replaceState(null, '', location.pathname + '?' + p.toString() + '#results');
  }
  function restore() {
    var p = new URLSearchParams(location.search); if (!p.has('country') && !p.has('sector')) return;
    var c = p.get('country') || '', s = p.get('sector') || '', okC = !c || !!nameOf(COUNTRIES, c), okS = !s || !!nameOf(SECTORS, s);
    if (okC) cSel.value = c; if (okS) sSel.value = s;
    var msgs = [];
    if (!okC) { $('#rgCountryErr').textContent = 'The country in your link isn’t available. Choose a country.'; $('#rgCountryFld').classList.add('is-err'); msgs.push(cSel); }
    if (!okS) { $('#rgSectorErr').textContent = 'The sector in your link isn’t available. Choose a sector.'; $('#rgSectorFld').classList.add('is-err'); msgs.push(sSel); }
    var q = question(cSel.value, sSel.value);
    if (q) { var v = p.get(q.k); if (v && q.opts.some(function (o) { return o[0] === v; })) answers[q.k] = v; else if (v) msgs.push('q'); }
    drawExtra();
    if (q && msgs.indexOf('q') > -1) { var f = $('#rgQ_' + q.k + 'Fld'); f.classList.add('is-err'); $('.ferr', f).textContent = 'The answer in your link isn’t available. ' + q.err + '.'; }
    var first = msgs.filter(function (m) { return m !== 'q'; })[0];
    if (first) { first.focus(); return; }
    if (!cSel.value || !sSel.value || (q && !answers[q.k])) { if (q && !answers[q.k]) { var ff = $('#rgQ_' + q.k + 'Fld'); if (msgs.indexOf('q') > -1) { var inp = $('input,select', ff); if (inp) inp.focus(); } } return; }
    st.body = p.get('body') || 'all'; st.page = Math.max(1, parseInt(p.get('page'), 10) || 1);
    run(true);
  }
  // reset the Country/Sector error texts back to the brief's wording whenever the field changes
  [[cSel, '#rgCountryErr', 'Choose a country'], [sSel, '#rgSectorErr', 'Choose a sector']].forEach(function (x) { x[0].addEventListener('change', function () { $(x[1]).textContent = x[2]; }); });

  /* Mobile: review steps collapse (brief p.2); desktop keeps all three open */
  var mq = matchMedia('(max-width:640px)');
  function steps() { $$('.rg-step details').forEach(function (dt) { dt.open = !mq.matches; }); }
  steps(); if (mq.addEventListener) mq.addEventListener('change', steps);
  $$('.rg-step summary').forEach(function (sm) { sm.addEventListener('click', function (e) { if (!mq.matches) e.preventDefault(); }); });

  drawExtra();
  restore();
})();
