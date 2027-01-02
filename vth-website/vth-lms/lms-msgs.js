/* J24 (24 Dec): shared by the Sub Account pages Messages, Learner Groups and Saved Template.
   One small store, kept in this browser tab only (sessionStorage), so a group or template made on one page is there on the next. Nothing is ever sent. */
var MG = (function () {
  'use strict';
  var KEY = 'j24Msgs', D = UI.data, esc = UI.esc, N = 60, S = null, P = {};
  var now = function () { var d = new Date(); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); };
  function seed() {
    var g = ['Night staff', 'New starters Dec 2026', 'Leeds team', 'Senior carers', 'Bank staff', 'Dementia unit', 'Kitchen staff'].map(function (t, i) { return { id: 'g' + i, g: t, m: Array.from({ length: 5 + i * 7 }, function (_, k) { return (i * 9 + k) % N; }), last: D.date(i, 3) }; });
    var L = ['Thanks, done!', 'Can I swap my course?', 'Certificate attached', 'See you Wednesday', 'Is the quiz timed?'];
    var c = D.people.slice(0, 26).map(function (p, i) { return { id: 'c' + i, k: 'Direct Messages', n: p.name, m: [i], un: i < 3 ? 1 : 0, at: (9 + i % 8) + ':' + (10 + i * 3 % 49), msgs: [['me', 'Hi ' + p.first + ', how is your training going?'], [i, L[i % 5]]] }; });
    c[3].msgs = [[3, 'Hi James, can I swap Moving and Handling for the practical session?'], ['me', 'Yes, I’ve requested a F2F session for 21 January.'], [3, 'Brilliant, thank you!']];
    var grp = [['Night staff', 0, 'Rota for next week', [['me', 'The rota for next week is ready. Please check your shifts.'], [1, 'Got it, thank you.'], [2, 'I can cover Friday if needed.']]], ['Leeds team', 2, 'Training day', [['me', 'Our next training day is at Brightwood Lodge.'], [20, 'What time does it start?']]]].map(function (x, i) { return { id: 'q' + i, k: 'Groups', n: x[0], s: x[2], m: g[x[1]].m, at: '8:' + (40 + i), msgs: x[3] }; });
    var br = [['Lone Working policy updated', 'The Lone Working policy has been updated. Please read it in Policies & Procedures.', 26], ['Welcome to the winter courses', 'New free courses are now in your account.', 12]].map(function (x, i) { return { id: 'b' + i, k: 'Broadcasts', n: x[0], s: x[0], m: Array.from({ length: x[2] }, function (_, k) { return k; }), at: '8:' + (20 + i), msgs: [['me', x[1]]] }; });
    var a = D.people.slice(48, 60).map(function (p, i) { return { id: 'a' + i, k: 'Direct Messages', n: p.name, m: [48 + i], arch: 1, at: D.date(i, 9), msgs: [[48 + i, ['Thank you', 'All sorted now', 'OK, will do', 'Got it'][i % 4]]] }; });
    return { can: true, groups: g, chats: c.slice(0, 3).concat(grp, br, c.slice(3), a),
      tpl: [['Course reminder', 'Hi {first_name}, {course} is due on Friday.'], ['Welcome', 'Welcome to Brightwood, {first_name}!'], ['Certificate ready', 'Well done! Your {course} certificate is ready.'], ['F2F booked', 'You’re booked on {course}.'], ['Overdue', '{course} is now overdue. Please finish it this week.']].map(function (r, i) { return { id: 't' + i, n: r[0], b: r[1] }; }) };
  }
  try { S = JSON.parse(sessionStorage.getItem(KEY)); } catch (e) {}
  if (!S || !S.chats) S = seed();
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(S)); sessionStorage.setItem('lmsUnsub', S.chats.filter(function (c) { return c.un && !c.arch; }).length); } catch (e) {} badge(); }
  function badge() { var n = S.chats.filter(function (c) { return c.un && !c.arch; }).length, b = document.querySelector('#sbNav a[href*="messages.html"] .sb__badge'); if (b) { b.textContent = n; b.hidden = !n; b.setAttribute('aria-label', n + ' unread'); } }
  function by(l, id) { return l.filter(function (x) { return String(x.id) === String(id); })[0]; }
  var young = function (i) { return i % 9 === 4; }, who = function (i) { return D.people[i] || D.people[0]; };

  /* ---- learner picker (live: Compose New Message and Create Group) ---- */
  function pick(o) { P = { sel: {}, q: '', g: '', ad: true, yo: true, o: o || {} }; (o.sel || []).forEach(function (i) { P.sel[i] = true; });
    return '<div class="mgp"><div class="mgp__f">' + (o.groups ? '<label class="sr-only" for="mgpG">Filter by group</label><select id="mgpG"><option value="">All Groups</option>' + S.groups.map(function (g) { return '<option value="' + esc(g.id) + '">' + esc(g.g) + '</option>'; }).join('') + '</select>' : '') +
      '<label class="sr-only" for="mgpQ">Search learners</label><input id="mgpQ" type="search" placeholder="' + (o.groups ? 'Search' : 'Search learners…') + '" autocomplete="off"></div>' +
      (o.groups ? '<div class="mgp__a"><label class="chk"><input type="checkbox" id="mgpA" checked> Adult Learners</label><label class="chk"><input type="checkbox" id="mgpY" checked> Young Learners</label></div>' : '') +
      '<div class="mgp__n"><span aria-live="polite"><b data-mgpn></b> <span class="muted" data-mgps></span></span><span><button type="button" class="lnk" data-mgpall="1">Select All</button> <button type="button" class="lnk" data-mgpall="0">' + (o.groups ? 'Clear' : 'Deselect All') + '</button></span></div>' +
      '<div class="mgp__l" data-mgpl tabindex="0" role="group" aria-label="Learners"></div></div>'; }
  function shown() { var g = P.g && by(S.groups, P.g), q = P.q.trim().toLowerCase(); return D.people.slice(0, N).map(function (p, i) { return i; }).filter(function (i) { var p = who(i); return (!g || g.m.indexOf(i) > -1) && (young(i) ? P.yo : P.ad) && (!q || (p.name + ' ' + p.user).toLowerCase().indexOf(q) > -1); }); }
  function picked() { return Object.keys(P.sel).filter(function (k) { return P.sel[k]; }).map(Number); }
  function draw() { var l = document.querySelector('[data-mgpl]'); if (!l) return; var a = shown(), n = picked().length;
    l.innerHTML = a.length ? a.map(function (i) { var p = who(i); return '<label class="mgp__i' + (P.sel[i] ? ' is-on' : '') + '"><input type="checkbox" data-mgpi="' + i + '"' + (P.sel[i] ? ' checked' : '') + '>' + UI.person(p, p.user) + '<span class="bdge bdge--grey">' + (young(i) ? 'Young Learner' : 'Adult Learner') + '</span></label>'; }).join('') : '<p class="muted mgp__e">No Learner found</p>';
    count(a.length); }
  function count(a) { var n = picked().length, e = document.querySelector('[data-mgpn]'); if (!e) return; e.textContent = P.o.groups ? n + ' Selected' : n + (n === 1 ? ' Learner' : ' Learners'); if (a != null) document.querySelector('[data-mgps]').textContent = P.o.groups ? 'of ' + a + ' shown' : ''; }
  document.addEventListener('input', function (e) { if (e.target.id === 'mgpQ') { P.q = e.target.value; draw(); } });
  document.addEventListener('change', function (e) { var t = e.target;
    if (t.id === 'mgpG') { P.g = t.value; draw(); } if (t.id === 'mgpA') { P.ad = t.checked; draw(); } if (t.id === 'mgpY') { P.yo = t.checked; draw(); }
    if (t.dataset && t.dataset.mgpi != null) { if (t.checked && P.o.one && P.o.one()) { P.sel = {}; [].forEach.call(document.querySelectorAll('[data-mgpi]'), function (x) { if (x !== t) { x.checked = false; x.parentNode.classList.remove('is-on'); } }); } P.sel[t.dataset.mgpi] = t.checked; t.parentNode.classList.toggle('is-on', t.checked); count(); if (P.o.change) P.o.change(); } });
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-mgpall]'); if (!b) return; if (b.dataset.mgpall === '1') { if (P.o.one && P.o.one()) { LMSAPP.toast('1-to-1 goes to one learner. Choose Broadcast or Group Chat for more.'); return; } shown().forEach(function (i) { P.sel[i] = true; }); } else P.sel = {}; draw(); if (P.o.change) P.o.change(); });

  /* ---- page top: live order = learners switch, then the three tabs ---- */
  function top(on, acts) { return UI.head({ eyebrow: 'Messages', title: 'Messages', acts: acts }) +
      '<section class="card blk msgperm"><label class="swt" style="flex:1"><span>My Learners Can Send/Reply Message : <b data-msgcan>' + (S.can ? 'YES' : 'NO') + '</b><small>You can prevent your learners from sending or replying to messages. Even if you restrict this, you can still send messages, and your learners will receive them; they simply will not be able to reply or send new messages.</small></span><input type="checkbox" role="switch" id="msgCan"' + (S.can ? ' checked' : '') + '><i aria-hidden="true"></i></label></section>' +
      '<nav class="secnav" aria-label="Messages sections">' + [['Messages', 'messages.html'], ['Learner Groups', 'messages-learner-group.html'], ['Saved Template', 'messages-templates.html']].map(function (x, i) { return '<a href="' + x[1] + '"' + (i === on ? ' aria-current="page"' : '') + '>' + x[0] + '</a>'; }).join('') + '</nav>'; }
  function can(v) { S.can = v; save(); var s = document.getElementById('msgCan'), t = document.querySelector('[data-msgcan]'); if (s) s.checked = v; if (t) t.textContent = v ? 'YES' : 'NO'; }
  document.addEventListener('change', function (e) { if (e.target.id === 'msgCan') { can(e.target.checked); LMSAPP.toast(S.can ? 'Learners can send and reply to messages.' : 'Learners can no longer send or reply to messages.'); } });

  /* ---- saved templates in a message box ---- */
  function tplPick(to) { return S.tpl.length ? '<label class="fld" for="mgTpl"><span class="fld__l">Use a saved template</span><select id="mgTpl" data-to="' + to + '"><option value="">None</option>' + S.tpl.map(function (t) { return '<option value="' + esc(t.id) + '">' + esc(t.n) + '</option>'; }).join('') + '</select></label>' : ''; }
  document.addEventListener('change', function (e) { if (e.target.id !== 'mgTpl') return; var t = by(S.tpl, e.target.value), b = document.getElementById(e.target.dataset.to); if (b) { b.value = t ? t.b : ''; b.classList.remove('is-bad'); b.removeAttribute('aria-invalid'); } });
  /* marks a field and says what is missing */
  function bad(id, msg) { var x = document.getElementById(id), er = document.getElementById('mgErr'); if (x) { x.classList.add('is-bad'); x.setAttribute('aria-invalid', 'true'); x.focus(); } if (er) { er.hidden = false; er.textContent = msg; } return false; }
  function clear() { [].forEach.call(document.querySelectorAll('#popBox .is-bad'), function (x) { x.classList.remove('is-bad'); x.removeAttribute('aria-invalid'); }); var er = document.getElementById('mgErr'); if (er) { er.classList.add('is-bad'); er.hidden = true; } }
  document.addEventListener('input', function (e) { if (e.target.closest && e.target.closest('#popBox') && document.getElementById('mgErr')) clear(); });
  /* template words: the learner's first name when it goes to one learner; no course is picked here, so {course} reads 'your course' */
  function fill(t, k, m) { return t.replace(/\{first_name\}/g, k === 'Direct Messages' ? who(m[0]).first : 'there').replace(/(your )?\{course\}/gi, function (x) { return /^Y/.test(x) ? 'Your course' : 'your course'; }); }
  function send(k, name, subj, m, text, file) { text = fill(text, k, m);  var c = { id: 'n' + Date.now(), k: k, n: name, s: subj, m: m, at: now(), msgs: [['me', text, file || '']] }; S.chats.unshift(c); save(); return c; }
  setTimeout(function () { save(); }, 0);
  return { S: S, save: save, by: by, who: who, pick: pick, draw: draw, picked: picked, count: count, top: top, can: can, tplPick: tplPick, bad: bad, clear: clear, send: send, now: now };
})();
