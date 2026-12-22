/* Workiverse brand guide designs: workspace, note writer and plan drawer. Runs after script.js. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var I = function (p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
  var IC = {
    home: I('<path d="M4 11 12 4l8 7M6 10v10h12V10"/>'), care: I('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.5h6V4M9 10h6M9 14h6M9 18h3"/>'),
    learn: I('<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>'), hr: I('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.500 6.500-5.500s5.900 1.900 6.500 5.500M16 4.600a3.500 3.500 0 0 1 0 6.800M18 14.800c2 .7 3.200 2.400 3.500 5.200"/>'),
    rep: I('<path d="M5 20v-6M12 20V5M19 20v-9"/>'), rota: I('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>'), book: I('<rect x="3" y="4.500" width="18" height="16" rx="2.500"/><path d="M3 9.500h18M8 2.500v4M16 2.500v4M9 15l2 2 4-4"/>'),
    ai: I('<path d="M12 3l1.6 4.6L18 9.200l-4.400 1.600L12 15.500l-1.600-4.700L6 9.200l4.400-1.600z"/>'), x: I('<path d="M6 6l12 12M18 6 6 18"/>'), arrow: I('<path d="M7 17 17 7M8 7h9v9"/>'), plus: I('<path d="M12 5v14M5 12h14"/>')
  };
  var MARK = '<svg class="mk" viewBox="-4 -4 54.08 38.72" aria-hidden="true"><path d="M0 0 12.16 30.72 23.04 8.32 33.92 30.72 46.08 0" fill="none" stroke="currentColor" stroke-width="7.68" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ST = { over: 'Overdue', due: 'Due soon', draft: 'Draft', done: 'Complete' };

  /* ---- workspace: [task, area, status, action, what it opens] ---- */
  var ROWS = {
    home: [['Review handover', 'Care records', 'over', 'Open record', 'The night team left one note for you to read before the shift starts.'], ['Safeguarding refresher', 'Learning', 'due', 'Resume course', 'You have two short lessons left. It takes about 15 minutes.'], ['Annual leave request', 'People & HR', 'draft', 'Edit request', 'Enter an end date before you send your leave request.']],
    care: [['Review handover', 'Night shift', 'over', 'Open record', 'The night team left one note for you to read before the shift starts.'], ['Medicines check', 'Morning round', 'due', 'Start check', 'The morning round is ready to check and sign.'], ['Daily note', 'Art group', 'draft', 'Finish note', 'AI draft ready. Check the details before saving.'], ['Home safety check', 'Kitchen', 'done', 'View check', 'All checks recorded this morning.']],
    learn: [['Moving and handling', 'Renewal', 'over', 'Book a place', 'Your certificate has run out. The next in-person session is on Thursday.'], ['Safeguarding refresher', 'Online course', 'due', 'Resume course', 'You have two short lessons left. It takes about 15 minutes.'], ['Fire safety awareness', 'Online course', 'done', 'View certificate', 'You completed this course. Your certificate is saved to your record.']],
    hr: [['Read the lone working policy', 'Policies', 'due', 'Read policy', 'Read the updated policy, then confirm that you understand it.'], ['Annual leave request', 'Leave', 'draft', 'Edit request', 'Enter an end date before you send your leave request.'], ['One-to-one with your manager', 'Reviews', 'done', 'View notes', 'Your notes and next steps are saved.']]
  };
  var TITLE = { home: ['Your day', 'Monday, 11 January / Morning shift'], care: ['Care records', 'Four items for this shift'], learn: ['Learning', 'Your courses and certificates'], hr: ['People & HR', 'Leave, policies and reviews'], rep: ['Reports', 'Training up to date, by team'] };
  function row(r, k, i, cls) { return '<div class="ws-r' + (cls || '') + '"><div><b>' + esc(r[0]) + '</b><small>' + esc(r[1]) + '</small></div><span class="st ' + r[2] + '">' + ST[r[2]] + '</span><button type="button" class="tl" data-row="' + k + ',' + i + '">' + esc(r[3]) + '</button></div>'; }
  function workspace(w) {
    var cur = 'home', fresh = -1, nav = [['home', 'Overview'], ['care', 'Care records'], ['learn', 'Learning'], ['hr', 'People & HR'], ['rep', 'Reports']];
    w.innerHTML = '<div class="ws-n"><span class="logo">' + MARK + 'Workiverse</span>' + nav.map(function (n) { return '<button type="button" data-v="' + n[0] + '">' + IC[n[0]] + esc(n[1]) + '</button>'; }).join('') + '</div><div class="ws-m"><div class="ws-h"><div><h3></h3><p></p></div><button type="button" class="wv-btn sm" data-addnote>' + IC.plus + 'Add daily note</button></div><div class="ws-t" aria-live="polite"></div><p class="ws-x">Example workspace. Pick a section or open a task.</p></div>';
    function draw() {
      $$('[data-v]', w).forEach(function (b) { var o = b.dataset.v === cur; b.classList.toggle('on', o); b.setAttribute('aria-pressed', o); });
      $('.ws-h h3', w).textContent = TITLE[cur][0]; $('.ws-h p', w).textContent = TITLE[cur][1];
      $('.ws-t', w).innerHTML = cur === 'rep' ? '<ul class="bars">' + [['Night team', 96], ['Day team', 88], ['Kitchen', 74], ['New starters', 61]].map(function (b) { return '<li><span>' + b[0] + '</span><i style="--v:' + b[1] + '%"></i><b>' + b[1] + '%</b></li>'; }).join('') + '</ul>' : '<div class="ws-r hd"><span>Task</span><span>Status</span><span>Action</span></div>' + ROWS[cur].map(function (r, i) { return row(r, cur, i, i === fresh ? ' new' : ''); }).join('');
      fresh = -1;
    }
    w.addEventListener('click', function (e) {
      var v = e.target.closest('[data-v]'); if (v) { cur = v.dataset.v; draw(); return; }
      var r = e.target.closest('[data-row]');
      if (r) { var p = r.dataset.row.split(','), d = ROWS[p[0]][p[1]]; window.WV.modal(esc(d[0]), '<p><span class="st ' + d[2] + '">' + ST[d[2]] + '</span></p><p>' + esc(d[4]) + '</p><p class="wv-sm">Example task. In Workiverse, this opens the full record.</p><div class="wv-row"><button type="button" class="wv-btn" data-demo>See it in a demo ' + IC.arrow + '</button></div>'); return; }
      if (e.target.closest('[data-addnote]')) {
        var b = window.WV.modal('Add a daily note', '<form class="wv-form" novalidate><label>Daily note<textarea name="note" rows="4">Sam asked to read outside after lunch. We agreed to check the weather together.</textarea></label><p class="wv-err" hidden role="alert"></p><div class="wv-row"><button type="submit" class="wv-btn">Save draft</button></div><p class="wv-sm">Prototype: your note stays on this page and is not stored.</p></form>');
        $('form', b).addEventListener('submit', function (ev) {
          ev.preventDefault(); var t = this.elements.note.value.trim(), er = $('.wv-err', b);
          if (t.length < 3) { er.hidden = false; er.textContent = 'Write a short note before you save.'; this.elements.note.focus(); return; }
          ROWS.home = ROWS.home.slice(0, 3); ROWS.home.push(['Daily note', t.length > 46 ? t.slice(0, 44) + '…' : t, 'draft', 'Finish note', t]); window.WV.closeModal(); cur = 'home'; fresh = 3; draw();
        });
      }
    });
    draw();
  }

  /* ---- note writer: spoken note becomes "said" and "observed" ---- */
  var NOTES = {
    lunch: ['Sam told me he wanted to read outside after lunch, it looked like rain so we checked the forecast together, he seemed relaxed.', 'Sam said he would like to read outside after lunch.', 'It looked like rain. Sam and staff checked the forecast together. Sam was smiling and chatting.'],
    start: ['Sam wouldn’t start the session, he said give me five minutes, then he came back and joined in.', 'Sam said, “I’d like five minutes before we start.”', 'Sam left the room, came back five minutes later and joined the session.'],
    art: ['Sam went to art group today, first time in a while, said it was better than he thought, stayed for the whole thing.', 'Sam said art group was “better than I thought”.', 'Sam chose to join the art group and stayed until the end.']
  };
  function notes(w) {
    w.innerHTML = '<div class="wv-chips" role="group" aria-label="Pick a spoken note"><button type="button" data-n="lunch">After lunch</button><button type="button" data-n="start">Before a session</button><button type="button" data-n="art">Art group</button></div><div class="nw-s"><small>Spoken note</small><span></span></div><div class="nw-g" aria-live="polite"><div class="nw-c"><small>What Sam said</small><p></p></div><div class="nw-c"><small>What staff saw</small><p></p></div></div><div class="nw-f"><p role="status"></p><button type="button" class="wv-btn sm" data-ns>Save draft</button></div>';
    var sp = $('.nw-s span', w), cs = $$('.nw-c', w), msg = $('.nw-f p', w), sv = $('[data-ns]', w), t;
    w.classList.add('nw');
    function go(k) {
      clearInterval(t); var n = NOTES[k], i = 0; $$('[data-n]', w).forEach(function (b) { b.classList.toggle('on', b.dataset.n === k); b.setAttribute('aria-pressed', b.dataset.n === k); });
      cs.forEach(function (c, j) { c.classList.remove('in'); $('p', c).textContent = n[j + 1]; }); sv.disabled = true; msg.textContent = 'Listening…'; sp.className = 'cur';
      function end() { sp.textContent = n[0]; sp.className = ''; cs.forEach(function (c) { c.classList.add('in'); }); msg.textContent = 'AI draft ready. Check the details before saving.'; sv.disabled = false; }
      if (CALM) return end();
      t = setInterval(function () { i += 2; sp.textContent = n[0].slice(0, i); if (i >= n[0].length) { clearInterval(t); end(); } }, 24);
    }
    w.addEventListener('click', function (e) { var b = e.target.closest('[data-n]'); if (b) go(b.dataset.n); else if (e.target.closest('[data-ns]')) { msg.textContent = 'Draft saved. A manager can now review it. (Example)'; sv.disabled = true; } });
    new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { o.disconnect(); go('lunch'); } }, { threshold: .3 }).observe(w);
  }

  /* ---- plan drawer ---- */
  var M = { care: ['Care records', 'Notes, incidents, medicines and reports', 4], learn: ['Learning', 'Courses, AI tutor and certificates', 3], hr: ['People & HR', 'Staff records, policies and leave', 3], rota: ['Rota & time', 'Shifts, clock-in and cover', 2], book: ['Trainer booking', 'Live sessions, pay per booking', 0], ai: ['AI assistant', 'Answers and first drafts', 1] }, KEYS = Object.keys(M);
  var WHY = { care: 'Links notes to the staff who wrote them', learn: 'Books training around renewal dates', hr: 'One staff record for every part', rota: 'Checks training before a shift is given', book: 'For practical sessions such as first aid', ai: 'Drafts notes and answers questions' };
  var sel = [], team = 40, dr, last;
  function band() { return team <= 25 ? '1–25' : team <= 50 ? '26–50' : team <= 150 ? '51–150' : team <= 500 ? '151–500' : '500+'; }
  function total() { return sel.reduce(function (a, k) { return a + M[k][2]; }, 0) * team; }
  function money(n) { return '£' + n.toLocaleString('en-GB'); }
  function sync() {
    $$('[data-pcnt]').forEach(function (e) { e.textContent = sel.length; });
    $$('[data-padd]').forEach(function (b) { var o = sel.indexOf(b.dataset.padd) > -1; b.setAttribute('aria-pressed', o); b.classList.toggle('on', o); var l = $('[data-pl]', b); if (l) l.textContent = o ? 'Added' : 'Add'; });
    $$('[data-ptot]').forEach(function (e) { e.textContent = money(total()); }); $$('[data-pteam]').forEach(function (e) { e.textContent = team; }); $$('[data-prange]').forEach(function (e) { e.value = team; });
    $$('[data-plist]').forEach(function (e) { e.textContent = sel.length ? sel.map(function (k) { return M[k][0]; }).join(', ') : 'Nothing added yet'; });
    $$('[data-pgo2]').forEach(function (e) { e.disabled = !sel.length; });
    if (!dr) return;
    var up = KEYS.filter(function (k) { return sel.indexOf(k) < 0; }).sort(function (a, b) { return (b === 'ai') - (a === 'ai'); }).slice(0, 2);
    $('.pd-h p', dr).textContent = sel.length ? sel.length + (sel.length === 1 ? ' part' : ' parts') + ' for ' + team + ' people' : 'Add the parts you need';
    $('.pd-c', dr).innerHTML = (sel.length ? '<ul class="pd-l">' + sel.map(function (k) { return '<li><span class="pd-i">' + IC[k] + '</span><span><b>' + esc(M[k][0]) + '</b><small>' + (M[k][2] ? '£' + M[k][2] + ' a person, a month' : 'Pay per booking') + '</small></span><button type="button" data-prem="' + k + '" aria-label="Remove ' + esc(M[k][0]) + '">Remove</button></li>'; }).join('') + '</ul>' : '<p class="pd-e">Your plan is empty. Most teams start with care records or learning.</p>') +
      (up.length ? '<div class="pd-u"><h3>' + (sel.length ? 'Works well with your plan' : 'Start with one of these') + '</h3><ul>' + up.map(function (k) { return '<li><span class="pd-i">' + IC[k] + '</span><span><b>' + esc(M[k][0]) + '</b><small>' + WHY[k] + '</small></span><button type="button" data-pup="' + k + '" aria-label="Add ' + esc(M[k][0]) + '">Add</button></li>'; }).join('') + '</ul></div>' : '');
  }
  function toggle(k, on) { var i = sel.indexOf(k); if (on === undefined) on = i < 0; if (on && i < 0) sel.push(k); if (!on && i > -1) sel.splice(i, 1); sync(); }
  function open() { last = document.activeElement; dr.classList.add('on'); dr.removeAttribute('inert'); document.documentElement.classList.add('wv-lock'); setTimeout(function () { $('.wv-x', dr).focus({ preventScroll: true }); }, 60); }
  function close() { if (!dr.classList.contains('on')) return; dr.classList.remove('on'); dr.setAttribute('inert', ''); document.documentElement.classList.remove('wv-lock'); if (last) last.focus({ preventScroll: true }); }
  function drawer() {
    dr = document.createElement('div'); dr.className = 'pd-o'; dr.setAttribute('inert', '');
    dr.innerHTML = '<div class="pd" role="dialog" aria-modal="true" aria-label="Your plan"><div class="pd-h blk"><div><h2>Your plan</h2><p></p></div><button type="button" class="wv-x" aria-label="Close your plan">' + IC.x + '</button></div><div class="pd-b"><div class="pd-c"></div><div class="pd-r"><label for="pd-t">People in your team<span data-pteam></span></label><input id="pd-t" type="range" min="5" max="500" step="5" data-prange></div></div><div class="pd-f"><div><span>Example monthly price</span><b data-ptot></b></div><button type="button" class="wv-btn" data-pgo2>Continue to demo ' + IC.arrow + '</button><p>Example prices. Final prices are confirmed in your demo.</p></div></div>';
    document.body.appendChild(dr);
    document.addEventListener('mousedown', function (e) { if (e.target === dr) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); if (e.key === 'Tab' && dr.classList.contains('on')) { var f = $$('button:not(:disabled),input', dr), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } } });
    document.addEventListener('input', function (e) { if (e.target.matches('[data-prange]')) { team = +e.target.value; sync(); } });
    document.addEventListener('click', function (e) {
      var t = e.target, b;
      if (t.closest('[data-plan]')) return open();
      if ((b = t.closest('[data-padd]'))) return toggle(b.dataset.padd);
      if ((b = t.closest('[data-prem]'))) { toggle(b.dataset.prem, false); return $('.wv-x', dr).focus({ preventScroll: true }); }
      if ((b = t.closest('[data-pup]'))) { toggle(b.dataset.pup, true); return $('.wv-x', dr).focus({ preventScroll: true }); }
      if (t.closest('.pd .wv-x')) return close();
      if (t.closest('[data-pgo2]')) { close(); window.WV.demoModal(sel.slice(), band()); }
    });
    sync();
  }

  /* menu starts under the real header height */
  function menuTop() { var h = $('header.site'), m = $('#menu'); $('.burger').addEventListener('click', function () { m.style.setProperty('--mt', Math.round(h.getBoundingClientRect().bottom) + 'px'); }); }
  /* the chat button also steps back whenever it would touch a control */
  function clear() {
    var l = $('.wv-launch'), q = false; if (!l) return;
    function run() { q = false; var r = l.getBoundingClientRect(); if (!r.width) return; l.classList.toggle('dim-b', $$('main button,main a,main input,main select,main textarea,footer button,footer a,footer input').some(function (e) { var b = e.getBoundingClientRect(); return b.width && b.bottom > r.top - 6 && b.top < r.bottom + 6 && b.right > r.left - 6 && b.left < r.right + 6 && getComputedStyle(e).visibility !== 'hidden'; })); }
    function ask() { if (!q) { q = true; requestAnimationFrame(run); } }
    ['scroll', 'resize', 'click'].forEach(function (n) { addEventListener(n, ask, { passive: true }); }); addEventListener('load', ask); if (document.fonts) document.fonts.ready.then(ask); ask();
  }
  /* panels can grow while the page is scrolling, so line the section up again once it settles */
  function settle() {
    var tid, off = function () { clearInterval(tid); };
    ['wheel', 'touchmove', 'keydown', 'pointerdown'].forEach(function (n) { addEventListener(n, off, { passive: true }); });
    document.addEventListener('click', function (e) {
      var a = e.target.closest('[data-sector],a[href^="#"]'); if (!a) return;
      var t = a.hasAttribute('data-sector') ? $('#sectors') : document.getElementById(a.getAttribute('href').slice(1)); if (!t) return;
      var last = -1, n = 0; off();
      tid = setInterval(function () {
        if (++n > 40) return off(); var y = Math.round(scrollY); if (y !== last) { last = y; return; }
        var d = t.getBoundingClientRect().top - $('header.site').offsetHeight; if (Math.abs(d) < 24 || innerHeight + y >= document.documentElement.scrollHeight - 4) { if (n > 12) off(); return; }
        window.scrollTo({ top: y + d, behavior: 'smooth' });
      }, 150);
    });
  }
  function init() { settle(); setTimeout(clear, 0); $$('[data-ws]').forEach(function (w) { w.classList.add('ws'); workspace(w); }); $$('[data-notes]').forEach(notes); drawer(); menuTop(); }
  if (window.WV) init(); else document.addEventListener('DOMContentLoaded', init);
})();
