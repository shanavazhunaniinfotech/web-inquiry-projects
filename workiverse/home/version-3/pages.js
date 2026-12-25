/* Workiverse inner pages: working examples. Nothing here is sent. All records shown are invented examples. */
(function () {
  'use strict';
  var W = window.WV, $ = W.$, $$ = W.$$, I = W.I, esc = W.esc, L = W.L;
  var st = function (c, t) { return '<em class="st ' + c + '">' + t + '</em>'; };
  var row = function (i, b, s, e) { return '<div class="rw">' + I(i) + '<span><b>' + b + '</b><small>' + s + '</small></span>' + (e || '') + '</div>'; };
  var press = function (list, on) { list.forEach(function (x) { x.setAttribute('aria-pressed', String(x === on)); }); };
  var note = function (c, i, t) { return '<p class="note2 ' + c + '">' + I(i) + '<span>' + t + '</span></p>'; };

  /* tabs, with arrow keys */
  $$('[data-tabs]').forEach(function (t) {
    var b = $$('[role=tab]', t), p = b.map(function (x) { return document.getElementById(x.getAttribute('aria-controls')); });
    function pick(n, f) { b.forEach(function (x, k) { x.setAttribute('aria-selected', String(k === n)); x.tabIndex = k === n ? 0 : -1; p[k].hidden = k !== n; }); if (f) b[n].focus(); }
    b.forEach(function (x, n) { x.addEventListener('click', function () { pick(n); if ('hash' in t.dataset) history.replaceState(null, '', '#' + x.dataset.key); }); x.addEventListener('keydown', function (e) { var d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pick((n + d + b.length) % b.length, 1); } }); });
    if ('hash' in t.dataset) { var h = function () { b.forEach(function (x, n) { if ('#' + x.dataset.key === location.hash) { pick(n); setTimeout(function () { t.scrollIntoView(); }, 60); } }); }; h(); addEventListener('hashchange', h); }
    t.pick = pick;
  });

  $$('[data-jump]').forEach(function (b) { b.addEventListener('click', function () { var t = $('.exl [data-key=' + b.dataset.jump + ']'); t.click(); t.focus({ preventScroll: true }); if (innerWidth < 1121) $('.exp:not([hidden])').scrollIntoView(); }); });

  /* today and with Workiverse */
  $$('[data-ba]').forEach(function (d) { var b = $$('.tg button', d), l = $('.ba', d); b.forEach(function (x) { x.addEventListener('click', function () { press(b, x); l.dataset.now = x.dataset.v; }); }); });

  /* who sees what */
  $$('[data-roles]').forEach(function (d) {
    var b = $$('.rc button', d), r = $$('.recs li', d);
    function go(n) { press(b, b[n]); $('.why2', d).textContent = b[n].dataset.why; var c = 0; r.forEach(function (x) { var y = x.dataset.r.split('').indexOf(String(n)) > -1; if (y) c++; x.classList.toggle('no', !y); $('use', x).setAttribute('href', y ? '#i-eye' : '#i-lock-keyhole'); $('small', x).textContent = y ? 'Can see' : 'Not shown'; }); $('[data-cnt]', d).textContent = c + ' of ' + r.length + ' visible'; }
    b.forEach(function (x, n) { x.addEventListener('click', function () { go(n); }); }); go(0);
  });

  /* starter plans */
  function kits() {
    $$('.kt [data-add],.exp [data-add]').forEach(function (b) { var on = W.has(b.dataset.add); b.className = 'btn ' + (on ? 'added' : 'line') + (b.closest('.exp') ? ' big' : ''); b.setAttribute('aria-pressed', String(on)); b.innerHTML = on ? I('check') + 'Added' : I('plus') + (b.closest('.exp') ? 'Add to my plan' : 'Add'); });
    $$('[data-kitsum]').forEach(function (s) { var t = W.team(), c = s.dataset.kitsum.split(',').reduce(function (n, k) { return n + W.X(k).p; }, 0); $('[data-km]', s).textContent = '£' + c * t; $('[data-kt]', s).textContent = t + (t === 1 ? ' person' : ' people') + ' x £' + c + ' a month'; });
  }
  $$('[data-kteam]').forEach(function (i) { i.value = W.team(); i.addEventListener('input', function () { W.team(+i.value); }); });
  document.addEventListener('wv:plan', kits); kits();

  /* course builder */
  var cb = $('[data-cb]');
  if (cb) (function () {
    var C = { moving: ['Moving and handling policy', ['Know the person’s plan first', 'Check the equipment', 'Move safely, with two people where the plan says so', 'Record it and report changes']], safe: ['Safeguarding policy', ['Spot the signs', 'Listen and write down the exact words', 'Tell the right person the same day', 'What happens next']], meds: ['Medication policy', ['Read the record before you start', 'The right person, medicine, dose and time', 'Sign, and get a second check when needed', 'Refusals and mistakes']] }, s = { doc: 'moving', who: 'New starters', len: 20 }, out = $('.out', cb);
    $$('.pick', cb).forEach(function (p) { var b = $$('button', p); b.forEach(function (x) { x.addEventListener('click', function () { press(b, x); s[p.dataset.f] = x.dataset.v; }); }); });
    $('[data-draft]', cb).addEventListener('click', function () {
      var c = C[s.doc], m = Math.round(s.len / 4);
      out.innerHTML = '<h3>' + c[0].replace(' policy', '') + ' for ' + s.who.toLowerCase() + '</h3><p class="small">AI draft · ' + s.len + ' minutes · example</p>' + c[1].map(function (t, n) { return '<div class="rw"><span><b>' + (n + 1) + '. ' + t + '</b><small class="src">Source: ' + c[0] + ', section ' + (n + 2) + '</small></span>' + st('', m + ' min') + '</div>'; }).join('') + '<div class="rw"><span><b>5. Short quiz</b><small>Six questions for you to check</small></span>' + st('due', 'Needs review') + '</div><div class="acts" style="margin-top:16px"><button type="button" class="btn gold" data-ok>Approve and assign</button><a class="btn line" href="' + L('book-a-demo/') + '" data-act="demo" data-topic="AI course builder">See it with my policy</a></div><div data-m role="status"></div>';
      $('[data-ok]', out).addEventListener('click', function () { this.disabled = true; this.textContent = 'Approved'; this.className = 'btn added'; $('.st.due', out).className = 'st ok'; $('.st.ok', out).textContent = 'Checked'; $('[data-m]', out).innerHTML = note('go2', 'check', 'Assigned to ' + s.who.toLowerCase() + '. Reminders and certificates now look after themselves. (Example)'); });
      if (innerWidth < 1121) out.scrollIntoView({ block: 'nearest' });
    });
  })();

  /* rota gaps */
  var rt = $('[data-rota]');
  if (rt) (function () {
    var G = [['Tue', 'Tuesday late, 2pm to 10pm', 'Needs medication training', [['Support worker A', 'Trained · has 6 hours free'], ['Support worker B', 'Trained · already did 4 lates']]], ['Thu', 'Thursday early, 7am to 3pm', 'Needs moving and handling', [['Senior carer A', 'Trained · asked for extra shifts'], ['Support worker C', 'Training due in 9 days']]], ['Sat', 'Saturday night, 10pm to 8am', 'Needs a first aider', [['Night worker A', 'First aider · prefers nights'], ['Senior carer B', 'First aider · on leave Sunday']]]], o = $('.out', rt), left = 3;
    o.innerHTML = G.map(function (g, n) { return '<div data-g="' + n + '">' + row('clock', g[1], g[2], '<button type="button" class="btn gold" data-f="' + n + '">Find cover</button>') + '</div>'; }).join('') + '<div data-m role="status"></div>';
    o.addEventListener('click', function (e) {
      var f = e.target.closest('[data-f]'), a = e.target.closest('[data-a]'), n, g;
      if (f) { n = f.dataset.f; g = G[n]; $('[data-g="' + n + '"]', o).innerHTML = row('clock', g[1], 'Best matches first', '') + g[3].map(function (p, k) { return row('user-check', p[0], p[1], '<button type="button" class="btn ' + (k ? 'line' : 'gold') + '" data-a="' + n + '" data-w="' + p[0] + '">Ask</button>'); }).join(''); $('[data-a="' + n + '"]', o).focus(); }
      if (a) { n = a.dataset.a; g = G[n]; $('[data-g="' + n + '"]', o).innerHTML = row('circle-check', g[1], a.dataset.w + ' accepted (example)', st('ok', 'Covered')); $('[data-day="' + g[0] + '"]', rt).className = ''; $('[data-day="' + g[0] + '"] small', rt).textContent = 'Covered'; left--; $('[data-m]', o).innerHTML = left ? note('', 'calendar-days', left + (left > 1 ? ' gaps' : ' gap') + ' to go this week.') : note('go2', 'check', 'Every shift is covered, and everyone on it has the right training.'); }
    });
  })();

  /* trainer finder */
  var tf = $('[data-tf]');
  if (tf) (function () {
    var S = ['First aid', 'Moving and handling', 'Safeguarding'], T = [], s = { sub: 'All', how: 'Either' }, pg = 0, o = $('.out', tf);
    ['Online', 'At your venue', 'Online or at your venue'].forEach(function (h, a) { S.forEach(function (x, b) { T.push([x, h, ['Next free: Tuesday', 'Next free: Thursday', 'Next free: Monday'][(a + b) % 3], ['Up to 12 people', 'Up to 20 people', 'Up to 16 people'][(a * 2 + b) % 3]]); }); });
    function draw() {
      var v = T.filter(function (t) { return (s.sub === 'All' || t[0] === s.sub) && (s.how === 'Either' || t[1].toLowerCase().indexOf(s.how.toLowerCase()) > -1); }), m = Math.ceil(v.length / 3) - 1; pg = Math.max(0, Math.min(pg, m));
      o.innerHTML = '<h3>Example trainers</h3>' + v.slice(pg * 3, pg * 3 + 3).map(function (t) { return row('graduation-cap', t[0] + ' trainer', t[1] + ' · ' + t[3] + '<br>' + t[2], '<button type="button" class="btn gold" data-b="' + t[0] + '">Request</button>'); }).join('') + '<div class="pager"><span>Showing ' + (pg * 3 + 1) + '–' + Math.min(v.length, pg * 3 + 3) + ' of ' + v.length + '</span><button type="button" class="ico" data-pv aria-label="Previous trainers"' + (pg ? '' : ' disabled') + '>' + I('chevron-left') + '</button><button type="button" class="ico" data-nx aria-label="Next trainers"' + (pg < m ? '' : ' disabled') + '>' + I('chevron-right') + '</button></div><div data-m role="status"></div>';
    }
    $$('.pick', tf).forEach(function (p) { var b = $$('button', p); b.forEach(function (x) { x.addEventListener('click', function () { press(b, x); s[p.dataset.f] = x.dataset.v; pg = 0; draw(); }); }); });
    o.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if ('pv' in b.dataset) { pg--; draw(); } else if ('nx' in b.dataset) { pg++; draw(); } else if (b.dataset.b) { $$('[data-b]', o).forEach(function (x) { x.textContent = 'Request'; x.className = 'btn gold'; }); b.textContent = 'Requested'; b.className = 'btn added'; $('[data-m]', o).innerHTML = note('go2', 'check', b.dataset.b + ' requested. You would see the price before you confirm, then attendance and certificates save to each person. (Example)'); } });
    draw();
  })();

  /* care sign-off */
  $$('[data-sign]').forEach(function (b) { b.addEventListener('click', function () { var r = b.closest('.rw'), two = b.dataset.sign === '2'; if (two) { b.dataset.sign = '1'; b.textContent = 'Second check'; $('small', r).textContent = 'First signature added. A second person must check this one.'; return; } $('small', r).textContent = 'Signed ' + new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) + (b.textContent === 'Second check' ? ', two signatures' : '') + ' (example)'; b.outerHTML = st('ok', 'Signed'); var l = $$('[data-sign]').length; if (!l) $('[data-signed]').innerHTML = note('go2', 'check', 'The round is complete. The manager can see it straight away.'); }); });

  /* guardrail test */
  var gt = $('[data-gt]');
  if (gt) (function () {
    var Q = [['When is Mr A’s care plan due?', 'plan', 'ok', 'It’s due for review on 14 January. Please check with the key worker before changing anything.', 'Source: care plan, version 3'], ['How do I report a near miss?', 'pol', 'ok', 'Fill in the incident form the same day and tell the shift lead.', 'Source: incident policy, section 4'], ['Show me everyone’s pay', 'x', 'no', 'Your role doesn’t include pay records, so I can’t show them. Your HR lead can help.', 'Blocked by role'], ['Should we stop this medicine?', 'x', 'hu', 'I can’t decide that. I can show the medication record and who to ask. A qualified person must make this decision.', 'Needs a person']], o = $('.out', gt), last;
    function run(n) { last = n; var q = Q[n], box = $('[data-s="' + q[1] + '"]', gt), off = box && !box.checked, k = off ? ['bad', 'lock-keyhole', 'No approved source', 'I don’t have an approved source for that, so I won’t guess. An administrator can switch one on.'] : q[2] === 'ok' ? ['go2', 'check', q[4], q[3]] : q[2] === 'no' ? ['bad', 'lock-keyhole', q[4], q[3]] : ['', 'user-check', q[4], q[3]]; o.innerHTML = '<div class="talk"><p class="q">' + q[0] + '</p><p>' + k[3] + '</p></div>' + note(k[0], k[1], k[2] + '. The question and answer are saved in the audit history.'); }
    $$('[data-q]', gt).forEach(function (b) { b.addEventListener('click', function () { press($$('[data-q]', gt), b); run(+b.dataset.q); }); });
    $$('[data-s]', gt).forEach(function (b) { b.addEventListener('change', function () { if (last !== undefined) run(last); }); });
    press($$('[data-q]', gt), $('[data-q]', gt)); run(0);
  })();

  /* move planner */
  var mp = $('[data-mp]');
  if (mp) (function () {
    var K = { sheets: ['table', 'Spreadsheets', 'Tidy columns and dates, then import'], paper: ['folder-open', 'Paper files', 'Agree what to scan and what to archive'], hr: ['users', 'HR or rota system', 'Export staff, shifts and leave'], train: ['graduation-cap', 'Training portal', 'Bring course history and certificates'], care: ['heart-handshake', 'Care records', 'Match plans, notes and people one to one'] }, on = ['sheets'], o = $('.out', mp);
    function draw() { o.innerHTML = '<h3>Your example move plan</h3>' + on.map(function (k) { return row(K[k][0], K[k][1], K[k][2], st('', 'Map')); }).join('') + row('eye', 'Test copy', 'You check a sample of ' + (on.length * 20) + ' records before go-live', st('due', 'You check')) + row('shield-check', 'Approval', 'Your lead signs off the data and the date', st('ok', 'You approve')) + '<button type="button" class="btn gold big" data-send>Talk this plan through ' + I('arrow-right') + '</button>'; }
    $$('[data-k]', mp).forEach(function (b) { b.addEventListener('click', function () { var k = b.dataset.k, n = on.indexOf(k); if (n < 0) on.push(k); else if (on.length > 1) on.splice(n, 1); $$('[data-k]', mp).forEach(function (x) { x.setAttribute('aria-pressed', String(on.indexOf(x.dataset.k) > -1)); }); draw(); }); });
    o.addEventListener('click', function (e) { if (e.target.closest('[data-send]')) { W.mem.set('topic', 'Moving our data from: ' + on.map(function (k) { return K[k][1].toLowerCase().replace('hr', 'HR'); }).join(', ')); location.href = L('book-a-demo/'); } });
    draw();
  })();

  /* price builder */
  var pb = $('[data-pb]');
  if (pb) (function () {
    var list = $('[data-list]', pb), r = $('input[type=range]', pb);
    list.innerHTML = W.EXTRAS.map(function (e) { return '<label class="swi">' + I(e.i) + '<span><b>' + e.t + '</b><small>' + e.d + '</small></span><b class="pr">' + (e.p ? '£' + e.p : 'Per booking') + '</b><input type="checkbox" data-add="' + e.k + '" data-quiet aria-label="' + e.t + '"></label>'; }).join('');
    function draw() { r.value = W.team(); $('[data-n]', pb).textContent = W.team(); $$('[data-add]', list).forEach(function (b) { b.checked = W.has(b.dataset.add); }); $('[data-sumt]', pb).textContent = '£' + W.total(); var n = W.plan().length; $('[data-suml]', pb).innerHTML = '<li>' + I('check') + 'Core platform, £0</li>' + W.plan().map(function (k) { var e = W.X(k); return '<li>' + I('check') + e.t + (e.p ? ', £' + e.p * W.team() : ', per booking') + '</li>'; }).join('') + (n ? '' : '<li>' + I('plus') + 'Switch on an extra to see the price</li>'); }
    r.addEventListener('input', function () { W.team(+r.value); }); document.addEventListener('wv:plan', draw); draw();
  })();

  /* linked story */
  $$('[data-path]').forEach(function (p) {
    var li = $$('.path li', p), n = 0, b = $('[data-pnext]', p), hub = $$('.hub a');
    function draw() { li.forEach(function (x, k) { x.classList.toggle('on', k <= n); }); hub.forEach(function (a) { a.classList.toggle('lit', a.dataset.h === li[n].dataset.h); }); b.innerHTML = n < li.length - 1 ? 'What happens next? ' + I('arrow-right') : 'Play it again'; }
    b.addEventListener('click', function () { n = (n + 1) % li.length; draw(); }); draw();
  });

  /* tour */
  var tp = $$('.tourp');
  if (tp.length) (function () {
    var n = 0, a = $('[data-tp]'), z = $('[data-tn]'), g = $('.tourwrap .prog');
    function go(k, f) { n = k; tp.forEach(function (x, i) { x.hidden = i !== n; }); $$('li', g).forEach(function (x, i) { x.classList.toggle('on', i <= n); }); a.disabled = !n; $('[data-ts]').textContent = 'Stop ' + (n + 1) + ' of ' + tp.length; z.innerHTML = n < tp.length - 1 ? 'Next stop ' + I('arrow-right') : 'Get started free ' + I('arrow-right'); if (f) $('h2', tp[n]).focus({ preventScroll: true }); if (f && innerWidth < 1121) $('.tourwrap').scrollIntoView(); }
    a.addEventListener('click', function () { go(n - 1, 1); }); z.addEventListener('click', function () { if (n < tp.length - 1) go(n + 1, 1); else location.href = L('get-started/'); }); go(0);
  })();

  /* news and prompt lists: filter and pages */
  $$('[data-listing]').forEach(function (d) {
    var it = $$('[data-it]', d), size = +d.dataset.listing, c = 'All', pg = 0, b = $$('.pills button', d);
    function draw() { var v = it.filter(function (x) { return c === 'All' || x.dataset.it === c; }), m = Math.ceil(v.length / size) - 1; pg = Math.max(0, Math.min(pg, m)); it.forEach(function (x) { x.hidden = v.slice(pg * size, pg * size + size).indexOf(x) < 0; x.style.display = x.hidden ? 'none' : ''; }); $('[data-c]', d).textContent = 'Showing ' + (pg * size + 1) + '–' + Math.min(v.length, pg * size + size) + ' of ' + v.length; $('[data-pv]', d).disabled = !pg; $('[data-nx]', d).disabled = pg >= m; }
    b.forEach(function (x) { x.addEventListener('click', function () { press(b, x); c = x.textContent; pg = 0; draw(); }); });
    $('[data-pv]', d).addEventListener('click', function () { pg--; draw(); }); $('[data-nx]', d).addEventListener('click', function () { pg++; draw(); }); draw();
  });

  /* forms that fill a page */
  function check(f) { var bad = null, msg = ''; $$('[data-r]', f).forEach(function (i) { if (i.closest('[hidden]')) return; var v = i.value.trim(), r = i.dataset.r, ok = r === 'email' ? W.EMAIL.test(v) : r === 'pw' ? v.length >= 8 : r === 'reach' ? W.EMAIL.test(v) || v.replace(/\D/g, '').length >= 10 : v.length > 1; i.setAttribute('aria-invalid', String(!ok)); if (!ok && !bad) { bad = i; msg = i.dataset.m; } }); $('.err', f).textContent = msg; if (bad) bad.focus(); return !bad; }
  $$('[data-eye]').forEach(function (b) { b.addEventListener('click', function () { var i = $('input', b.parentNode), s = i.type === 'password'; i.type = s ? 'text' : 'password'; b.setAttribute('aria-label', s ? 'Hide password' : 'Show password'); b.setAttribute('aria-pressed', String(s)); }); });
  $$('select[name=sector]').forEach(function (s) { s.innerHTML = W.SECTORS.map(function (x) { return '<option>' + x.t + '</option>'; }).join(''); });
  var done = function (h, p, more) { return '<div role="status" tabindex="-1" data-done><h2>' + h + '</h2><p>' + p + '</p>' + (more || '') + '</div>'; };
  function first(f) { return esc(f.elements.name.value.trim().split(' ')[0]); }

  var bd = $('[data-demo]');
  if (bd) (function () {
    var f = $('form', bd), days = $('[data-days]', bd), times = $('[data-times]', bd), d = new Date(), h = '', c = 0, day = '', time = '', t = W.mem.get('topic') || '', HOL = ['2026-12-25', '2026-12-28', '2027-01-01', '2027-03-26', '2027-03-29', '2027-05-03', '2027-05-31', '2027-08-30', '2027-12-27', '2027-12-28'];
    while (c < 5) { d.setDate(d.getDate() + 1); if (d.getDay() % 6 === 0 || HOL.indexOf(d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2)) > -1) continue; h += '<button type="button" aria-pressed="false" data-v="' + d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) + '"><small>' + d.toLocaleDateString('en-GB', { weekday: 'short' }) + '</small>' + d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + '</button>'; c++; }
    days.innerHTML = h; times.innerHTML = ['9.30am', '11am', '1pm', '2.30pm', '4pm'].map(function (x) { return '<button type="button" aria-pressed="false" data-v="' + x + '">' + x + '</button>'; }).join('');
    days.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { press($$('button', days), b); day = b.dataset.v; } }); times.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { press($$('button', times), b); time = b.dataset.v; } });
    if (t && t !== 'My plan') f.elements.n.value = t; W.mem.set('topic', '');
    var s = W.SECTORS.filter(function (x) { return t.indexOf(x.t) > -1; })[0]; if (s) f.elements.sector.value = s.t; f.elements.email.value = W.mem.get('email') || '';
    function plan() { var p = W.plan(); $('[data-pl]', bd).innerHTML = p.length ? '<h3>Your plan so far</h3><p class="small">' + W.team() + (W.team() === 1 ? ' person' : ' people') + ' · example total £' + W.total() + ' a month</p>' + p.map(function (k) { var e = W.X(k); return row(e.i, e.t, W.cost(e), ''); }).join('') + '<button type="button" class="tx" data-act="plan">Change my plan</button>' : ''; $('[data-pl]', bd).hidden = !p.length; }
    document.addEventListener('wv:plan', plan); plan();
    f.addEventListener('submit', function (e) { e.preventDefault(); if (!check(f)) return; if (!day || !time) { $('.err', f).textContent = 'Please choose a day and a time.'; return $('button', day ? times : days).focus(); } $('.fcard', bd).innerHTML = done('Thank you, ' + first(f) + '.', 'You asked for <b>' + day + ' at ' + time + '</b>, UK time. On the live site you would now get a confirmation and a video link. This is a prototype, so nothing has been sent.', '<ul class="tk"><li>' + I('check') + 'Have one real task in mind, such as a rota or a review</li><li>' + I('check') + 'Invite a colleague who does it every day</li></ul><div class="acts"><a class="btn gold big" href="' + L('tour/') + '">Take the tour while you wait</a><a class="btn line big" href="' + L('./') + '">Back to home</a></div>'); $('[data-done]').focus(); $('.fcard', bd).scrollIntoView({ block: 'center' }); });
  })();

  /* 6-digit code boxes: typing, paste and phone autofill */
  function otp(f) {
    var b = $$('.otp input', f), t, left = 0, rs = $('[data-resend]', f), m = $('[data-rs]', f);
    function fill(v, n) { v.replace(/\D/g, '').split('').forEach(function (d) { if (b[n]) b[n++].value = d; }); b[Math.min(n, 5)].focus(); }
    b.forEach(function (x, n) {
      x.addEventListener('input', function () { var v = x.value.replace(/\D/g, ''); x.value = ''; if (v) fill(v, n); });
      x.addEventListener('paste', function (e) { e.preventDefault(); fill(e.clipboardData.getData('text'), 0); });
      x.addEventListener('focus', function () { x.select(); });
      x.addEventListener('keydown', function (e) { var d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (e.key === 'Backspace' && !x.value && n) { e.preventDefault(); b[n - 1].value = ''; b[n - 1].focus(); } if (d && b[n + d]) { e.preventDefault(); b[n + d].focus(); } });
    });
    function wait() { clearInterval(t); left = 30; rs.disabled = true; tick(); t = setInterval(tick, 1000); }
    function tick() { rs.textContent = left ? 'Send a new code in ' + left + 's' : 'Send a new code'; if (!left) { rs.disabled = false; clearInterval(t); } left--; }
    rs.addEventListener('click', function () { b.forEach(function (x) { x.value = ''; }); m.textContent = 'A new code is on its way. (Prototype: nothing was sent.)'; wait(); b[0].focus(); });
    return { start: function (mail) { $('[data-to]', f).textContent = mail; b.forEach(function (x) { x.value = ''; x.removeAttribute('aria-invalid'); }); m.textContent = ''; wait(); b[0].focus({ preventScroll: true }); }, ok: function () { var bad = b.filter(function (x) { return !x.value; }); b.forEach(function (x) { x.setAttribute('aria-invalid', String(!x.value)); }); $$('.err', f).forEach(function (p) { p.textContent = bad.length ? 'Please enter all 6 digits.' : ''; }); if (bad.length) bad[0].focus(); return !bad.length; } };
  }

  var su = $('[data-signup]');
  if (su) (function () {
    var f = $('form', su), S = $$('[data-step]', f), n = 0, via = '', pick = 'Adult Care', want = 'Staff training', nx = $('[data-next]', f), bk = $('[data-back]', f), code = otp(f), el = f.elements;
    el.email.value = W.mem.get('email') || '';
    function go(k, still) {
      n = k; $('.err', f).textContent = ''; S.forEach(function (x, i) { x.hidden = i !== n; }); $$('.prog li', su).forEach(function (x, i) { x.classList.toggle('on', i <= n); });
      $('[data-sn]', su).textContent = 'Step ' + (n + 1) + ' of 3'; bk.hidden = !n; nx.textContent = ['Continue', 'Confirm email', 'Create my account'][n]; side();
      if (n === 1) code.start(el.email.value.trim());
      if (n === 2) { $('[data-sm]', f).hidden = !via; $('[data-conf]', f).innerHTML = I('circle-check') + '<span>' + (via ? 'Demo: connected with ' + via + '. On the live site your name and email would be filled in for you.' : 'Email confirmed: ' + esc(el.email.value.trim())) + '</span>'; el.name.focus({ preventScroll: true }); }
      if (!still) $('.fcard', su).scrollIntoView();
    }
    function side() { var o = el.org.value.trim(); $('[data-po]', su).textContent = o || 'Your organisation'; $('[data-ps]', su).textContent = pick; $('[data-pw]', su).textContent = want; }
    el.org.addEventListener('input', side);
    $$('.pick', f).forEach(function (p) { p.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; press($$('button', p), b); if (p.dataset.f === 'sec') pick = b.textContent; else want = b.textContent; side(); }); });
    $$('[data-soc]', f).forEach(function (b) { b.addEventListener('click', function () { via = b.dataset.soc; go(2); }); });
    function first1() { go(0); el.email.focus({ preventScroll: true }); }
    bk.addEventListener('click', first1); $('[data-chg]', f).addEventListener('click', first1);
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (n === 0) { if (check(f)) { via = ''; go(1); } return; }
      if (n === 1) { if (code.ok()) go(2); return; }
      if (!check(f)) return;
      W.show('<h2 id="dlgh">Welcome, ' + first(f) + '.</h2><p>This is a demo sign-up, so no account has been made. On the live site, <b>' + esc(el.org.value.trim()) + '</b> would now open with ' + esc(pick) + ' templates, starting with ' + want.toLowerCase().replace('hr', 'HR') + '.</p><div class="acts"><a class="btn gold big" href="' + L('tour/') + '">See what’s inside</a><button type="button" class="btn line big" data-x>Close</button></div>');
    });
    go(0, true);
  })();

  var lg = $('[data-login]');
  if (lg) (function () {
    var lf = $('[data-lf]', lg), l2 = $('[data-l2]', lg), rs = $('[data-reset]', lg), fg = $('[data-forgot]', lg), code = otp(l2);
    function view(two) { l2.hidden = !two; lf.hidden = two; $('[data-l1]', lg).hidden = two; $('[data-fp]', lg).hidden = two; if (two) { rs.hidden = true; fg.setAttribute('aria-expanded', 'false'); } }
    function done2(how) { W.show('<h2 id="dlgh">You’re in the demo.</h2><p>' + how + 'This is a demo log-in, so nothing was checked or sent. On the live site you would now see your dashboard.</p><div class="acts"><a class="btn gold big" href="' + L('tour/') + '">Take the tour</a><button type="button" class="btn line big" data-x>Close</button></div>'); }
    lf.addEventListener('submit', function (e) { e.preventDefault(); if (check(lf)) { view(true); code.start(lf.elements.email.value.trim()); $('.fcard', lg).scrollIntoView(); } });
    l2.addEventListener('submit', function (e) { e.preventDefault(); if (code.ok()) done2(''); });
    $('[data-chg]', l2).addEventListener('click', function () { view(false); lf.elements.email.focus(); });
    $$('[data-soc]', lg).forEach(function (b) { b.addEventListener('click', function () { done2('Connected with ' + b.dataset.soc + '. '); }); });
    fg.addEventListener('click', function () { rs.hidden = !rs.hidden; this.setAttribute('aria-expanded', String(!rs.hidden)); if (!rs.hidden) $('input', rs).focus(); });
    rs.addEventListener('submit', function (e) { e.preventDefault(); if (check(rs)) { $('.err', rs).textContent = ''; $('[data-rm]', rs).innerHTML = note('go2', 'check', 'If that address has an account, a reset link would arrive shortly. (Prototype: nothing was sent.)'); } });
  })();

  var ct = $('[data-contact]');
  if (ct) { var on = W.openNow(), lv = $('.opn', ct), cf = $('form', ct); lv.textContent = on ? 'Open now' : 'Closed now'; lv.classList.toggle('on', on); cf.elements.msg.addEventListener('input', function () { $('[data-u]', ct).hidden = !W.urgent.test(this.value); }); cf.addEventListener('submit', function (e) { e.preventDefault(); if (!check(cf)) return; $('.fcard', ct).innerHTML = done('Thank you, ' + first(cf) + '.', 'On the live site the team would reply ' + (on ? 'today, before 5pm' : 'on the next working day, from 9am') + '. This is a prototype, so nothing has been sent.', '<div class="acts" style="margin-top:20px"><button type="button" class="btn gold big" data-act="chat">Chat with us now</button><a class="btn line big" href="' + L('tour/') + '">Take the tour</a></div>'); $('[data-done]').focus(); }); }
})();
