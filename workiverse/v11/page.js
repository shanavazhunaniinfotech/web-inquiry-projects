/* Design 11: the day dial, the connected flow and the sector rows. */
(function () {
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var DAY = [["07:00", "Read the handover", "The night team’s notes are waiting, with anything urgent at the top.", "7551646", [["Review handover", "Care records", "over"], ["Medicines check", "Care records", "due"], ["Clock in", "Rota & time", "done"]]], ["09:30", "Fit in some training", "A short lesson picks up where you left off, between other jobs.", "3769021", [["Safeguarding refresher", "Learning", "due"], ["Fire safety awareness", "Learning", "done"], ["Read the lone working policy", "People & HR", "due"]]], ["12:30", "Write the note while it’s fresh", "Speak it after lunch. Check the draft, then save it.", "bat-support-worker", [["Daily note: lunch", "Care records", "draft"], ["Medicines round", "Care records", "done"], ["Shopping receipts", "Care records", "draft"]]], ["15:30", "Follow up after school", "Homework, activities and contact go in one record.", "3769981", [["Homework session", "Care records", "draft"], ["Contact visit note", "Care records", "due"], ["Book first aid places", "Trainer booking", "due"]]], ["18:00", "Sort tomorrow’s cover", "See who is free and trained before you offer the shift.", "3184360", [["Open shift: Saturday night", "Rota & time", "over"], ["Annual leave request", "People & HR", "draft"], ["Timesheets", "Rota & time", "done"]]], ["21:30", "Hand over and go home", "The night team sees what changed and what still needs doing.", "6964336", [["Write handover", "Care records", "draft"], ["Evening medicines", "Care records", "done"], ["Home safety check", "Care records", "done"]]]], ALT = {"7551646": "A care worker and an older man going through some notes at a table", "3769021": "A smiling woman sitting at her desk", "bat-support-worker": "Two people sharing a snack with a wheelchair user in a kitchen", "3769981": "A woman and a boy reading together at a kitchen table", "3184360": "Colleagues working together around a table in a staff room", "6964336": "A woman writing notes at a kitchen worktop"};
  var ST = { over: 'Overdue', due: 'Due soon', draft: 'Draft', done: 'Complete' }, box = $('[data-day]'), dial = $('#dial'), cur = -1, used = false, timer;
  var esc = function (s) { return s.replace(/&/g, '&amp;'); };
  var clock = $('.d-c'); clock.innerHTML = '00:00'.split('').map(function (c) { return c === ':' ? '<b>:</b>' : '<span><i>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].join('<br>') + '</i></span>'; }).join('');
  $('.d-i').innerHTML = DAY.map(function (d) { return '<img src="../img/' + d[3] + '-l.jpg" alt="' + ALT[d[3]] + '">'; }).join('');
  $('.d-m').innerHTML = DAY.map(function (d, i) { return '<button type="button" data-t="' + i + '">' + d[0] + '</button>'; }).join('');
  function show(i) {
    if (i === cur) return; var d = DAY[i], im = $$('.d-i img'), dg = d[0].replace(':', '').split('');
    $$('i', clock).forEach(function (e, k) { e.style.transform = 'translateY(' + (-dg[k] * 10) + '%)'; });
    $('.d-h').textContent = d[1]; $('.d-p').textContent = d[2];
    $('.d-r').innerHTML = d[4].map(function (r) { return '<div><span><b>' + r[0] + '</b><small>' + esc(r[1]) + '</small></span><span class="st ' + r[2] + '">' + ST[r[2]] + '</span></div>'; }).join('');
    im.forEach(function (e, k) { e.classList.toggle('was', k === cur); e.classList.toggle('on', k === i); e.setAttribute('aria-hidden', k !== i); });
    $$('.d-m button').forEach(function (b, k) { b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', k === i); });
    dial.value = i; dial.setAttribute('aria-valuetext', d[0] + ', ' + d[1]); $('.d-tk').style.setProperty('--p', i * 20 + '%'); cur = i;
  }
  function stop() { used = true; clearInterval(timer); }
  dial.addEventListener('input', function () { stop(); show(+dial.value); });
  box.addEventListener('click', function (e) { var b = e.target.closest('[data-t]'); if (b) { stop(); show(+b.dataset.t); } });
  box.addEventListener('focusin', stop); box.addEventListener('pointerenter', stop);
  show(0); if (!calm) timer = setInterval(function () { if (used || scrollY > 700) return; if (cur === 5) return stop(); show(cur + 1); }, 4200);

  var FLOW = {
    new: ['Add their name, role and start date once.', 'Induction courses are assigned and the due dates are set.', 'They can only be given shifts they’re trained for.', 'They see the records their role allows.', 'You get one checklist, with anything missing at the top.'],
    sick: ['The absence is logged with a return date.', 'Any session they’ll miss is flagged.', 'The shift opens to people who are free and trained.', 'Their handover goes to whoever takes the shift.', 'You approve the cover. Nothing changes until you do.'],
    cert: ['The renewal date sits on the staff record.', 'A place on the next course is suggested.', 'Shifts that need the certificate are marked.', 'Tasks that need it move to someone trained.', 'You see who is affected and choose what happens.']
  };
  var fw = $('[data-flow]'), fl = $('.fl'), lis = $$('li', fl), ts = [];
  function flow(k) {
    ts.forEach(clearTimeout); ts = []; $$('[data-e]', fw).forEach(function (b) { b.classList.toggle('on', b.dataset.e === k); b.setAttribute('aria-pressed', b.dataset.e === k); });
    fl.classList.remove('go'); lis.forEach(function (l, i) { l.classList.remove('on'); $('p', l).textContent = FLOW[k][i]; }); void fl.offsetWidth; fl.classList.add('go');
    lis.forEach(function (l, i) { if (calm) l.classList.add('on'); else ts.push(setTimeout(function () { l.classList.add('on'); }, i * 540 + 80)); });
  }
  fw.addEventListener('click', function (e) { var b = e.target.closest('[data-e]'); if (b) flow(b.dataset.e); });
  new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { o.disconnect(); flow('new'); } }, { threshold: .3 }).observe(fl);
  $$('#sectors [data-pt]').forEach(function (b) { b.addEventListener('click', function () { $$('#sectors [data-pt]').forEach(function (x) { x.setAttribute('aria-expanded', x === b); x.removeAttribute('aria-selected'); }); }); });
})();
