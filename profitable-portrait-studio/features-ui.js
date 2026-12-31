/* Interactions for the added screens. Runs after script.js. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var F = window.PPS, toast = F.toast, esc = function (s) { var d = document.createElement('i'); d.textContent = s; return d.innerHTML; };
  var copy = function (t) { if (navigator.clipboard) navigator.clipboard.writeText(t).catch(function () {}); };

  /* ---- shared clicks ---- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button,a'); if (!b) return;
    var d = b.dataset;
    if (d.say) toast(d.say);
    else if (d.t && b.parentNode.dataset.tabs) {
      var id = b.parentNode.dataset.tabs;
      $$('button', b.parentNode).forEach(function (x) { var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
      $$('[data-pane^="' + id + '-"]').forEach(function (p) { p.hidden = p.dataset.pane !== id + '-' + d.t; });
    }
    else if ('ask' in d) openAsk();
    else if ('pick' in d) { var on = b.classList.toggle('is-done'); b.textContent = on ? '✓ Picked' : '⭐ Pick'; b.closest('.piece').classList.toggle('sel', on); if (on) toast('Picked. Open its resources and make it yours.'); }
    else if ('volunteer' in d) { b.classList.add('is-done'); b.textContent = '✓ Reply posted'; toast('Posted. Agree on a time together.'); }
    else if ('pdone' in d) { var dn = b.classList.toggle('is-done'); b.textContent = dn ? '✓ Done' : '✅ Done'; if (dn) toast('Finished and saved. Upload it to today’s homework.'); }
    else if (d.slides) openSlides(d.slides);
    else if ('vote' in d) { var n = $('b', b), v = b.classList.toggle('on'); n.textContent = +n.textContent + (v ? 1 : -1); }
    else if (d.approve) { var row = b.closest('.reqrow,.appr'); row.classList.add('gone'); toast(d.approve); }
    else if (d.light) { $$('[data-light]').forEach(function (x) { x.classList.toggle('on', x === b); }); }
    else if ('publish' in d) { b.classList.add('is-done'); b.textContent = '✓ Published'; b.closest('li').classList.add('ok'); $('small', b.closest('li')).textContent = 'Members can see it'; toast('Homework is visible to members.'); }
    else if (b.classList.contains('sw')) { b.setAttribute('aria-checked', b.getAttribute('aria-checked') !== 'true'); }
    else if ('move' in d) { var s = $('small', b), st = ['Planned', 'In progress', 'Done'], i = (st.indexOf(s.textContent) + 1) % 3; s.textContent = st[i]; b.classList.toggle('done', i === 2); }
    else if (d.custom) openPrompt(d.custom);
    else if (b.closest('.fchips')) {
      var box = b.closest('.fchips'); $$('button', box).forEach(function (x) { x.classList.toggle('on', x === b); });
      if (box.id === 'libF') filterLib(); else $$('[data-kind]', $({ shF: '#shList', ciF: '#ciList' }[box.id])).forEach(function (c) { c.hidden = d.k !== 'All' && c.dataset.kind !== d.k; });
    }
  });

  /* ---- evaluation ---- */
  var ev = F.EV.map(function (e) { return { v: e[2], a: e[3].map(function (_, i) { return e[2] >= [30, 55, 80][i]; }) }; }), cur = 2;
  function evList() {
    $('#evList').innerHTML = ['Marketing', 'Sales', 'Artistic'].map(function (g) {
      return '<p class="eyebrow">' + g + '</p>' + F.EV.map(function (e, i) { return e[1] !== g ? '' : '<button type="button" data-ev="' + i + '" class="' + (i === cur ? 'on' : '') + '"><i class="tl tl--' + F.light(ev[i].v) + '"></i><span>' + e[0] + '</span><b>' + ev[i].v + '%</b></button>'; }).join('');
    }).join('');
    $('#evOverall').textContent = Math.round(ev.reduce(function (s, x) { return s + x.v; }, 0) / ev.length);
  }
  function evQ() {
    var e = F.EV[cur];
    $('#evQ').innerHTML = '<p class="eyebrow">' + e[1] + ' · Stage ' + (cur + 1) + ' of 10</p><h2 class="h2">' + e[4].replace('&', '&amp;') + '</h2><div class="ev-meter"><i style="--w:' + ev[cur].v + '%" class="' + F.light(ev[cur].v) + '"></i></div><p class="muted">Say what you have. Tick only what is in place in your studio today.</p><ul class="checks">' +
      e[3].map(function (q, i) { return '<li><label><input type="checkbox" data-evc="' + i + '"' + (ev[cur].a[i] ? ' checked' : '') + '><span></span><em class="ck">' + q + '</em></label></li>'; }).join('') +
      '</ul><label class="f-l">Link to your material <span class="muted">(optional)</span><input class="f-in" placeholder="Paste a link"></label><button type="button" class="drop" data-say="In the real site you can upload a file here.">Upload a file or a picture</button><ul class="checks two"><li><label><input type="checkbox"><span></span><em class="ck">Want David to cover this</em></label></li><li><label><input type="checkbox"><span></span><em class="ck">Ask for a private call</em></label></li></ul><div class="row-btns"><button type="button" class="btn btn--line" data-evs="-1"' + (cur ? '' : ' disabled') + '>Back</button><button type="button" class="btn btn--apricot" data-evs="1">' + (cur === 9 ? 'Finish' : 'Next stage') + ' <span class="arr">→</span></button></div>';
  }
  $('#evList').addEventListener('click', function (e) { var b = e.target.closest('[data-ev]'); if (b) { cur = +b.dataset.ev; evList(); evQ(); if (innerWidth < 980) $('#evQ').scrollIntoView({ behavior: 'smooth' }); } });
  $('#evQ').addEventListener('change', function (e) {
    var c = e.target.dataset.evc; if (c == null) return;
    ev[cur].a[c] = e.target.checked; ev[cur].v = [10, 45, 72, 95][ev[cur].a.filter(Boolean).length]; evList();
    var m = $('.ev-meter i'); m.style.setProperty('--w', ev[cur].v + '%'); m.className = F.light(ev[cur].v);
  });
  $('#evQ').addEventListener('click', function (e) {
    var b = e.target.closest('[data-evs]'); if (!b) return;
    if (cur === 9 && b.dataset.evs === '1') { toast('Evaluation finished. Your road is updated.'); location.hash = '#journey'; return; }
    cur += +b.dataset.evs; evList(); evQ(); $('#evQ').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
  evList(); evQ();

  /* ---- unit: one class at a time ---- */
  var C = F.CLASSES, cc = 3;
  function cls() {
    $('#clsTabs').innerHTML = C.map(function (c, i) { return '<button type="button" data-c="' + i + '" class="' + (i === cc ? 'on ' : '') + (c.past ? 'past' : '') + '"><small>Nov ' + c.d + '</small><strong>' + c.t + '</strong><em>' + (c.past ? '✓ Done' : i === 3 ? 'Next' : 'Coming up') + '</em></button>'; }).join('');
    var c = C[cc], list = function (a, done) { return '<ul class="checks">' + a.map(function (x) { return '<li><label><input type="checkbox"' + (done ? ' checked' : '') + '><span></span><em class="ck">' + x + '</em></label></li>'; }).join('') + '</ul>'; };
    $('#clsBody').innerHTML = '<article class="card"><p class="eyebrow">' + c.t + ' · November ' + c.d + '</p><h2 class="h2">' + c.n + '</h2><div class="row-btns">' +
      (c.past ? F.btn('▶ Class recording', 'In the real site the class recording opens here.', 'btn--pine') : F.btn('Join the call', 'In the real site this opens Zoom.', 'btn--apricot')) + (c.qa ? '' : '<button type="button" class="btn btn--line" data-slides="' + c.t + ' homework slides">Open the slides</button>') + '</div>' +
      '<div class="ba"><section><h4>Before class</h4>' + list(c.core, c.past) + (c.deep.length ? '<details class="qa"><summary>Want to dig deeper?</summary>' + list(c.deep) + '</details>' : '') + '</section>' +
      '<section><h4>After class</h4>' + (c.hw.length ? (c.past ? list(c.hw, 1) + '<a class="link" href="#homework">Submit your homework →</a>' : '<ul class="donelist donelist--p">' + c.hw.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><p class="hint">Opens when the class ends.</p>') : '<p class="muted">No homework for this one.</p>') + '</section></div>' +
      (c.out.length ? '<div class="out"><h4>Finished results</h4><ul class="donelist' + (c.past ? '' : ' donelist--p') + '">' + c.out.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' : '') +
      (c.res.length ? '<h4 class="h4">Resources</h4><div class="res-list">' + c.res.map(function (r) { return '<a class="res" href="#library"><span class="res__type res__type--pdf">File</span><div><strong>' + r + '</strong></div><span class="res__dl">→</span></a>'; }).join('') + '</div>' : '') + '</article>';
  }
  $('#clsTabs').addEventListener('click', function (e) { var b = e.target.closest('[data-c]'); if (b) { cc = +b.dataset.c; cls(); } });
  cls();

  /* ---- homework ---- */
  $$('.hw input').forEach(function (i) {
    i.addEventListener('change', function () {
      if (!i.checked) return; var li = i.closest('li'), t = $('.ck', li).textContent;
      setTimeout(function () { li.remove(); var n = document.createElement('li'); n.innerHTML = esc(t) + '<small>Today</small>'; $('#hwDone').prepend(n); $('#hwLeft').textContent = $$('.hw li').length; $('#hwDoneN').textContent = $$('#hwDone li').length + ' finished'; toast($$('.hw li').length ? 'Done. One step closer.' : 'Everything is done. Enjoy your evening.'); }, 350);
    });
  });
  $('[data-homework]').addEventListener('click', function () { F.celebrate(); toast('Submitted. David will see it.'); });

  /* ---- library / help / members search ---- */
  function filterLib() {
    var q = $('#libQ').value.toLowerCase(), k = $('#libF .on').dataset.k, n = 0;
    $$('#libList .lib__i').forEach(function (c) { var ok = (k === 'All' || c.dataset.kind === k) && c.textContent.toLowerCase().indexOf(q) > -1; c.hidden = !ok; n += ok; });
    $('#libNone').hidden = !!n;
  }
  $('#libQ').addEventListener('input', filterLib);
  $('#hdQ').addEventListener('input', function () { var q = this.value.toLowerCase(); $$('#hdList details').forEach(function (d) { d.hidden = d.textContent.toLowerCase().indexOf(q) < 0; }); });
  $('#cmQ').addEventListener('input', function () { var q = this.value.toLowerCase(); $$('#cmRows .mrow').forEach(function (d) { d.hidden = d.textContent.toLowerCase().indexOf(q) < 0; }); });

  /* ---- practice call (fixed sample replies) ---- */
  var OPEN = ['“Harbor Light, this is Laura. How can I help you?”', '“Tom speaking. I have about thirty seconds.”', '“Hello, Nadia here. Is this about a donation?”'];
  var REP = [
    ['“Oh, that is kind of you. How did you hear about us?”', '“We do have a gala in December. What would you give, exactly?”', '“That sounds lovely. Can you send me something in writing?”', '“Thursday at ten works for me. Thank you for calling.”'],
    ['“Okay. What is it about?”', '“An auction item? Who else have you worked with?”', '“Fine. Call me Tuesday and we can talk properly.”', '“Tuesday at two. Goodbye.”'],
    ['“We already have our donors for this year.”', '“I see. Maybe for next spring, then.”', '“You may send me an email about it.”', '“Yes, call me again in February.”']
  ], turn = 0, who = 0, on = false;
  var chat = $('#trChat'), say = function (c, t) { var p = document.createElement('div'); p.className = 'ct__m ct__m--' + c; p.textContent = t; chat.appendChild(p); chat.scrollTop = chat.scrollHeight; };
  $('#trStart').addEventListener('click', function () {
    who = $('#trWho').selectedIndex; turn = 0; on = true; chat.innerHTML = '<p class="ct__hint">The phone is ringing…</p>';
    setTimeout(function () { say('them', OPEN[who]); $('#trForm').hidden = $('#trEnd').hidden = false; $('#trIn').focus(); }, 800);
    this.textContent = 'Start again';
  });
  $('#trForm').addEventListener('submit', function (e) {
    e.preventDefault(); var i = $('#trIn'), t = i.value.trim(); if (!t || !on) return; say('me', t); i.value = '';
    var r = REP[who][turn++]; setTimeout(function () { if (r) say('them', r); if (turn >= 4) end(); }, 700);
  });
  function end() {
    if (!on) return; on = false; $('#trForm').hidden = $('#trEnd').hidden = true;
    var d = document.createElement('div'); d.className = 'ct__fb'; d.innerHTML = '<h4>Your feedback <span class="chip chip--sand">Sample</span></h4><p><i class="tl tl--green"></i><span>You opened warmly and said why you were calling.</span></p><p><i class="tl tl--amber"></i><span>Ask one question about their event before you explain your gift.</span></p><p><i class="tl tl--amber"></i><span>Offer two times to meet, so it is easy to say yes.</span></p>'; chat.appendChild(d); chat.scrollTop = chat.scrollHeight;
  }
  $('#trEnd').addEventListener('click', end);

  /* ---- event board ---- */
  var E = F.EVENTS, ST = ['Interested', 'Contacted', 'Applied', 'Confirmed', 'Completed'], XT = ['Declined', 'Cancelled', 'Expired', 'Borderline'];
  function board() {
    $('#evKan').innerHTML = ST.map(function (s) { var L = E.filter(function (x) { return x.s === s; }); return '<div class="kan__c"><h4>' + s + ' <span>' + L.length + '</span></h4>' + L.map(function (x) { return '<button type="button" class="kan__i" data-e="' + E.indexOf(x) + '"><small>' + x.d + ' · ' + x.w + '</small><strong>' + x.e + '</strong><span>' + x.n + '</span><em>' + x.next + '</em></button>'; }).join('') + '</div>'; }).join('');
    $('#evTable').innerHTML = '<table><thead><tr><th>Event</th><th>Date</th><th>Contact</th><th>Status</th><th>Next step</th></tr></thead><tbody>' + E.map(function (x, i) { return '<tr><td><button type="button" class="link lnk" data-e="' + i + '">' + x.e + '</button><small class="muted">' + x.n + '</small></td><td>' + x.d + '</td><td>' + x.c + '</td><td><span class="chip chip--sand">' + x.s + '</span></td><td>' + x.next + '</td></tr>'; }).join('') + '</tbody></table>';
    $('#evCal').innerHTML = '<article class="card"><div class="card__head"><h3>November 2026</h3><span class="muted">Your follow-ups</span></div><div class="cal">' + month(function (d) { return E.map(function (x, i) { return x.day === d && x.s !== 'Completed' && x.s !== 'Confirmed' ? '<button type="button" class="cal__e" data-e="' + i + '">' + x.next + '</button>' : ''; }).join(''); }) + '</div></article>';
  }
  function month(fn) {
    var h = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(function (d) { return '<b class="cal__h">' + d + '</b>'; }).join('');
    for (var d = 1; d <= 30; d++) h += '<div class="cal__d' + (d === 21 ? ' today' : '') + '"><i>' + d + '</i>' + fn(d) + '</div>';
    return h;
  }
  function modal(html, cls) {
    var m = $('#fmodal'); if (!m) { m = document.createElement('div'); m.id = 'fmodal'; m.className = 'modal'; document.body.appendChild(m); m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('.modal__x')) close(); }); }
    m.innerHTML = '<div class="modal__card modal__card--l ' + (cls || '') + '" role="dialog" aria-modal="true"><button class="modal__x" aria-label="Close">×</button>' + html + '</div>'; m.hidden = false; back = document.activeElement; $('.modal__x', m).focus(); return m;
  }
  var back; function close() { var m = $('#fmodal'); if (m && !m.hidden) { m.hidden = true; if (back && back.focus) back.focus(); } }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { close(); $('#ask').classList.remove('open'); } });
  window.addEventListener('hashchange', close);
  var NA = {
    Interested: ['Call to introduce the studio', 'Send the introduction email', 'Schedule a meeting'],
    Contacted: ['Schedule a meeting', 'Follow up with the organizer'],
    Applied: ['Confirm they received the application', 'Follow up with the organizer', 'Ask when they decide'],
    Confirmed: ['Deliver the certificate and display portrait', 'Confirm table, easel and delivery time', 'Prepare flyers and follow-up cards'],
    Completed: ['Send a thank-you card', 'Contact the winner to book the session', 'Record the results', 'Ask about next year']
  };
  function openSlides(t) {
    var S = [['Your homework', 'One small step at a time. Read a slide, do it, then go on.'], ['Before you start', 'Have your goal sheet and one real client in front of you.'], ['Say it out loud', 'Read the script for meaning first. Then say it out loud.'], ['You made it through the slides!', 'Tick the homework and submit it when it is ready.']], k = 0;
    modal('<p class="eyebrow">' + t + '</p><div class="slide" id="sl"></div><div class="row-btns"><button type="button" class="btn btn--line btn--sm" id="slB">Back</button><button type="button" class="btn btn--apricot btn--sm" id="slN">Next</button><small class="muted" id="slC"></small></div>');
    function sh() { $('#sl').innerHTML = '<h2>' + S[k][0] + '</h2><p>' + S[k][1] + '</p>'; $('#slC').textContent = (k + 1) + ' of ' + S.length; $('#slB').disabled = !k; $('#slN').textContent = k === S.length - 1 ? 'Mark completed' : 'Next'; }
    $('#slB').addEventListener('click', function () { k--; sh(); });
    $('#slN').addEventListener('click', function () { if (k === S.length - 1) { close(); toast('Marked completed.'); return; } k++; sh(); });
    sh();
  }
  function openEvent(i) {
    var x = E[i], first = x.c.split(' ')[0];
    var mail = 'Dear ' + first + ',\n\nI am Maya from Ellison Portrait Co. My own girls are the reason I care so much about what ' + x.n + ' does.\n\nI would love to give a portrait experience to your ' + x.e + '. Could we talk for ten minutes this week?\n\nWarmly,\nMaya';
    modal('<p class="eyebrow">' + x.n + ' · ' + x.d + '</p><h2 class="h2">' + x.e + '</h2><div class="evbar"><label class="f-l">Status<select class="f-in" id="evSt">' + ST.concat(XT).map(function (s) { return '<option' + (s === x.s ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select></label><p><small class="muted">Next step</small><b>' + x.next + '</b></p></div>' +
      F.tabs('evm', [
        ['Contacts', '<ul class="kv"><li><span>' + x.c + ', ' + x.r + '</span><b>(555) 010-0' + (160 + i) + '</b></li><li><span>Driving miles from studio</span><b>' + x.w + '</b></li></ul><label class="f-l">Why we want to help<textarea class="f-in" rows="2">My own girls are the reason I care so much about what they do.</textarea></label>' + F.btn('+ Add a contact', 'In the real site you can save more contacts here.')],
        ['Phone script', '<pre class="script">“Hi ' + esc(first) + ', this is Maya from Ellison Portrait Co.\nI love what you do for families here.\nI would like to give something special to your ' + esc(x.e) + '.\nMay I ask, how do you choose your auction items?”</pre><div class="row-btns"><a class="btn btn--pine btn--sm" href="#practice">Practise this call</a>' + F.btn('Log this call', 'Saved under Activity.') + F.btn('Set as next', 'This is your next step now.') + '</div>'],
        ['Email', '<pre class="script">' + esc(mail) + '</pre><div class="row-btns"><button type="button" class="btn btn--pine btn--sm" data-cp="mail">Copy email</button>' + F.btn('Open in my email', 'In the real site your email app opens with this text.') + F.btn('Copy AI refinement prompt', 'Prompt copied. Paste it into ChatGPT to make the email sound like you.') + '</div>'],
        ['Actions', '<p class="muted">Suggested for “' + x.s + '”</p><ul class="checks">' + (NA[x.s] || ['Send a thank-you note', 'Set a reminder for next year']).map(function (a) { return '<li><label><input type="checkbox"><span></span><em class="ck">' + a + '</em></label></li>'; }).join('') + '</ul><div class="f-2 f-2--t"><label class="f-l">Meeting date<input class="f-in" type="date" value="2026-12-02"></label><label class="f-l">Time<input class="f-in" type="time" value="10:00"></label></div><div class="row-btns">' + F.btn('Save the meeting', 'Meeting saved with this event.', 'btn--pine btn--sm') + F.btn('Add to my Google Calendar', 'In the real site your calendar opens with this meeting.') + '</div>'],
        ['Activity', '<ul class="donelist"><li>First email sent<small>Nov 10</small></li><li>Added from the gala scan<small>Nov 8</small></li></ul><label class="f-l">What happened?<input class="f-in" id="evLog" placeholder="Left a message"></label><button type="button" class="btn btn--pine btn--sm" id="evLogB">Save activity</button>'],
        ['Results', '<div class="f-3"><label class="f-l">Leads generated<input class="f-in" type="number" value="' + (x.s === 'Completed' ? 11 : 0) + '"></label><label class="f-l">Booked sessions<input class="f-in" type="number" value="' + (x.s === 'Completed' ? 4 : 0) + '"></label><label class="f-l">Sales $<input class="f-in" type="number" value="' + (x.s === 'Completed' ? 6800 : 0) + '"></label><label class="f-l">Event cost $<input class="f-in" type="number" value="' + (x.s === 'Completed' ? 240 : 0) + '"></label><label class="f-l">Would return?<select class="f-in"><option>Yes</option><option>No</option><option>Not sure</option></select></label></div>' + F.btn('Save results', 'Saved with this event.', 'btn--pine btn--sm')]
      ]));
    $('#evSt').addEventListener('change', function () { x.s = this.value; board(); toast('Moved to ' + x.s + '.' + (XT.indexOf(x.s) > -1 ? ' You find it under Prospects.' : '')); });
    $('[data-cp]').addEventListener('click', function () { copy(mail); toast('Email copied.'); });
    $('#evLogB').addEventListener('click', function () { var t = $('#evLog').value.trim(); if (!t) return; var li = document.createElement('li'); li.innerHTML = esc(t) + '<small>Today</small>'; $('#fmodal .donelist').prepend(li); $('#evLog').value = ''; });
  }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-e]'); if (b) openEvent(+b.dataset.e); });
  board();

  function openPrompt(n) {
    var t = 'You are helping Ellison Portrait Co., a portrait studio with a warm, calm and a little playful voice.\n\nCreate my own version of “' + n + '”.\nMy clients: families with young children.\nMy average sale: $1,940.\nKeep it short and personal.';
    modal('<p class="eyebrow">Made for your studio</p><h2 class="h2">' + n + '</h2><p class="muted">Your details come from your profile.</p><label class="f-l">Anything else?<input class="f-in" placeholder="For a children’s charity"></label><pre class="script">' + t + '</pre><div class="row-btns"><button type="button" class="btn btn--apricot" id="cpP">Copy my prompt</button><a class="btn btn--line" href="#profile">Change my details</a></div>');
    $('#cpP').addEventListener('click', function () { copy(t); this.classList.add('is-done'); this.textContent = '✓ Copied'; });
  }

  /* ---- goals ---- */
  var G = [['Family/Children', [['Family portrait', 40, 2200], ['Children', 18, 1500], ['Newborn', 8, 1450]]], ['Boudoir / Women’s Beauty', [['Portrait session', 12, 1900]]], ['Seniors', [['Senior session', 22, 1650]]], ['Artist Project / Influentials', [['Artist Project', 10, 1350]]], ['Invitational', [['Invitational', 8, 1350]]], ['Other', [['Other', 0, 0]]]], openG = 0;
  var money = function (v) { return '$' + Math.round(v).toLocaleString('en-US'); };
  function goals() {
    var T = 0, S = 0;
    $('#genres').innerHTML = G.map(function (g, i) {
      var s = 0, m = 0; g[1].forEach(function (r) { s += r[1]; m += r[1] * r[2]; }); T += m; S += s;
      return '<div class="genre' + (i === openG ? ' open' : '') + '"><button type="button" data-g="' + i + '" aria-expanded="' + (i === openG) + '"><span class="car">›</span><strong>' + g[0] + '</strong><small data-gs="' + i + '">' + s + ' sessions</small><b data-gm="' + i + '">' + money(m) + '</b></button><div class="genre__b">' + g[1].map(function (r, k) { return '<div class="grow"><span>' + r[0] + '</span><label># sessions<input type="number" min="0" value="' + r[1] + '" data-gi="' + i + ',' + k + ',1"></label><label>avg sale $<input type="number" min="0" value="' + r[2] + '" data-gi="' + i + ',' + k + ',2"></label></div>'; }).join('') + '</div></div>';
    }).join(''); tot(T, S);
  }
  function tot(T, S) { $('#gGoal').textContent = money(T); $('#gSess').textContent = S; $('#gPct').textContent = T ? Math.round(186200 / T * 100) + '%' : '0%'; }
  $('#genres').addEventListener('click', function (e) { var b = e.target.closest('[data-g]'); if (b) { openG = openG === +b.dataset.g ? -1 : +b.dataset.g; goals(); } });
  $('#genres').addEventListener('input', function (e) {
    var k = (e.target.dataset.gi || '').split(','); if (k.length < 3) return; G[k[0]][1][k[1]][k[2]] = +e.target.value || 0;
    var T = 0, S = 0; G.forEach(function (g, i) { var s = 0, m = 0; g[1].forEach(function (r) { s += r[1]; m += r[1] * r[2]; }); $('[data-gs="' + i + '"]').textContent = s + ' sessions'; $('[data-gm="' + i + '"]').textContent = money(m); T += m; S += s; }); tot(T, S);
  });
  goals();

  /* ---- play with your plan, booking rate calculator ---- */
  function kvs(a) { return a.map(function (x) { return '<li><span>' + x[0] + '</span><b>' + x[1] + '</b></li>'; }).join(''); }
  function val(b) { var o = {}; $$('[data-x]', $(b)).forEach(function (i) { o[i.dataset.x] = Math.max(0, +i.value || 0); }); return o; }
  function exp() { var v = val('#exp'), sales = v.inc + 126000, s = v.avg ? Math.ceil(sales / v.avg) : 0; $('#expOut').innerHTML = kvs([['Annual sales needed', money(sales)], ['Sessions needed at this average', s], ['Leads needed at this conversion', v.rate ? Math.ceil(s * 100 / v.rate) : '–'], ['Sessions / working week', (s / 48).toFixed(1)]]); }
  $('#exp').addEventListener('input', exp); exp();
  $('#expReset').addEventListener('click', function () { $$('#exp input').forEach(function (i) { i.value = i.defaultValue; }); exp(); });
  function calc() { var v = val('#calc'), d = v.q * (v.b - v.a) / 100, r = Math.round(d * 10) / 10; $('#calcOut').innerHTML = kvs([['Bookings at the starting rate', Math.round(v.q * v.a) / 100], ['Bookings in the scenario', Math.round(v.q * v.b) / 100], ['More bookings per month', (r > 0 ? '+' : '') + r], ['More sales per month', (d < 0 ? '−' : '+') + money(Math.abs(d * v.s))]]); }
  $('#calc').addEventListener('input', calc); calc();

  /* ---- phone board ---- */
  function pb() {
    var t = [0, 0, 0, 0], sg = function (n) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n); };
    $$('#pb tbody tr').forEach(function (r) { var v = $$('input', r).map(function (i) { return +i.value || 0; }); v.forEach(function (x, k) { t[k] += x; }); var d = v[0] + v[1] + v[2] - v[3], c = $('.pb__d', r); c.textContent = sg(d); c.className = 'pb__d ' + (d < 0 ? 'neg' : 'pos'); });
    var D = t[0] + t[1] + t[2] - t[3], f = $$('#pb tfoot td'); t.forEach(function (x, k) { f[k].textContent = x; }); f[4].textContent = sg(D);
    $('#pbNote').innerHTML = D >= 0 ? 'You booked <b>' + (t[0] + t[1] + t[2]) + ' consultations</b> against a goal of ' + t[3] + '. Goal reached.' : 'You booked <b>' + (t[0] + t[1] + t[2]) + ' consultations</b>. ' + -D + ' more and you reach your goal of ' + t[3] + '.';
  }
  $('#pb').addEventListener('input', pb); pb();

  /* ---- calendar ---- */
  var EV2 = { 3: ['Marketing', 'Fill all 12 months of your calendar', 0], 10: ['Sales', 'Practice David’s gala call', 0], 19: ['Artist Mastery', 'Design every event piece', 0], 24: ['Sales', 'Discovery calls that book', 1], 25: ['Open QA', 'Bring your questions to this call', 1], 27: ['Power Hour', 'Build one piece for your studio', 1] };
  $('#cal').innerHTML = month(function (d) { var x = EV2[d]; return x ? '<button type="button" class="cal__e' + (x[2] ? ' cal__e--n' : '') + '" data-day="' + d + '">' + x[0] + '</button>' : ''; });
  function day(d) { var x = EV2[d]; $('#calDay').innerHTML = '<p class="eyebrow">November ' + d + ' · 7:00 PM Eastern</p><h2 class="h2">' + x[1] + '</h2><p class="muted">' + x[0] + ' with David, on Zoom. Part of “Build the Annual Marketing Calendar”.</p><div class="row-btns">' + (x[2] ? F.btn('Join the call', 'In the real site this opens Zoom.', 'btn--apricot') : F.btn('▶ Class recording', 'In the real site the class recording opens here.', 'btn--pine')) + '<a class="btn btn--line" href="#unit">Go to this class</a></div>'; }
  $('#cal').addEventListener('click', function (e) { var b = e.target.closest('[data-day]'); if (b) { day(+b.dataset.day); if (innerWidth < 980) $('#calDay').scrollIntoView({ behavior: 'smooth' }); } });
  day(24);

  /* ---- coach ---- */
  $('#sendLight').addEventListener('click', function () { if (!$('[data-light].on')) { toast('Choose a light first.'); return; } this.classList.add('is-done'); this.textContent = '✓ Sent to Maya'; toast('Maya sees your light and your note now.'); });
  var TPL = [['Tuesday: discovery calls that book', 'Hi Maya,\n\nWe meet on Tuesday at 7 PM Eastern. Please bring your booking rate, and watch the short lesson first.\n\nSee you there,'], ['Your homework is ready', 'Hi Maya,\n\nThis week’s homework is on your page. It is one small step: use the script on five calls.\n\nI am curious how it goes,'], ['We miss you', 'Hi Maya,\n\nI have not seen you for a few days. Is there one thing I can help with?\n\nJust reply to this email,']];
  function pv() { $('#pvSub').textContent = $('#emSub').value; $('#pvMsg').textContent = $('#emMsg').value; }
  function tpl() { var t = TPL[+$('#emTpl').value]; $('#emSub').value = t[0]; $('#emMsg').value = t[1]; pv(); }
  $('#emTpl').addEventListener('change', tpl); $('#emSub').addEventListener('input', pv); $('#emMsg').addEventListener('input', pv); tpl();

  /* ---- Ask Studio Vision ---- */
  var A = [[/price|cost|much|budget/i, 'Start with the portrait, then the price. Ask who it is for and where it will hang. When the price question comes early, give a range and invite them to a planning consultation.', 'Handling Objections'], [/call|phone|script/i, 'Use the five questions in order. Who is it for? Where will it hang? What is the occasion? Why now? What would make it a success? Then offer two times.', 'SK600 Telephone Basic Script Structure'], [/gala|auction|event|charit/i, 'Choose a cause you truly care about and say why in your first sentence. Ask how they choose their auction items before you offer yours.', 'SK402 Charitable Organizations - Basics']];
  function openAsk() { $('#ask').classList.add('open'); $('#askIn').focus(); }
  function ask(q) {
    var L = $('#askLog'), a = A.filter(function (x) { return x[0].test(q); })[0], p = document.createElement('div'); p.className = 'ct__m ct__m--me'; p.textContent = q; L.appendChild(p);
    setTimeout(function () { var r = document.createElement('div'); r.className = 'ct__m ct__m--them'; r.innerHTML = a ? a[1] + '<a href="#library">Source: ' + a[2] + '</a>' : 'I could not find this in David’s material, so I will not guess. Would you like to send your question to the team?<a href="#howdoi">Send it to the team</a>'; L.appendChild(r); L.scrollTop = L.scrollHeight; }, 600); L.scrollTop = L.scrollHeight;
  }
  $('#askForm').addEventListener('submit', function (e) { e.preventDefault(); var i = $('#askIn'), q = i.value.trim(); if (q) { ask(q); i.value = ''; } });
  $('#ask').addEventListener('click', function (e) { if (e.target.closest('.ask__x') || e.target.closest('.ct__m a')) $('#ask').classList.remove('open'); var s = e.target.closest('[data-q]'); if (s) ask(s.textContent); });
})();
