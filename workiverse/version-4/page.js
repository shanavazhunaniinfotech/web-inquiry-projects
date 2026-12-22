/* Version 4: menu, prompt demo, particle network, reveals */
(function () {
  var d = document, reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var burger = d.querySelector('.burger'), menu = d.getElementById('menu');
  /* ../script.js opens and closes the menu; this keeps the button label in step */
  function label() { var o = menu.classList.contains('open'); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); }
  function close() { menu.classList.remove('open'); d.documentElement.classList.remove('wv-menu'); label(); }
  burger.addEventListener('click', function () { setTimeout(label, 0); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a,button')) close(); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  /* prompt demo (example answers only) */
  var A = {
    due: ['Learning', '6 people are due safeguarding training this month.', [['Amira K.', 'Due in 3 days'], ['Daniel O.', 'Due soon'], ['Priya S.', 'Overdue']], 'Send a reminder to all 6?', 'Send reminders'],
    course: ['AI learning', 'Fire safety course drafted: 4 modules, 12 quiz questions, about 25 minutes.', [['Recognising the signs', '3 pages'], ['Evacuation routes', '4 pages'], ['Using extinguishers', '3 pages']], 'AI draft ready. Check the details before saving.', 'Edit this course'],
    rota: ['Rota & time', 'Friday early shift has 1 gap. 3 colleagues are free and trained.', [['Jordan M.', 'Free · Medicines trained'], ['Sophie L.', 'Free · 28 hours this week'], ['Tariq H.', 'Free · Overtime']], 'Offer the shift to all 3?', 'Offer the shift'],
    book: ['Trainer booking', 'First aid at work: 2 sessions with places this month.', [['Tue 14 · 09:30', '8 places'], ['Thu 23 · 13:00', '3 places left'], ['Mon 27 · 10:00', '10 places']], 'Book the team onto Tuesday?', 'Book a trainer']
  };
  function pick(text) {
    var t = text.toLowerCase();
    return /fire|course|build/.test(t) ? 'course' : /rota|cover|shift|friday/.test(t) ? 'rota' : /book|trainer|first aid|session/.test(t) ? 'book' : 'due';
  }
  var ans = d.querySelector('[data-ans]'), q = d.getElementById('q'), sug = d.querySelectorAll('[data-q]'), tm;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function run(k) {
    var a = A[k]; clearTimeout(tm);
    sug.forEach(function (b) { b.classList.toggle('on', b.dataset.q === k); });
    ans.innerHTML = '<div class="think"><i></i><i></i><i></i><span>Looking through your workspace…</span></div>';
    tm = setTimeout(function () {
      ans.innerHTML = '<div class="res"><p class="lbl">' + esc(a[0]) + ' · Example answer</p><p class="sum">' + esc(a[1]) + '</p><ul>' +
        a[2].map(function (r) { return '<li><span>' + esc(r[0]) + '</span><small>' + esc(r[1]) + '</small></li>'; }).join('') +
        '</ul><p class="foot2"><em>AI draft</em> ' + esc(a[3]) + ' <button type="button" class="b gold sm" data-demo="learn">' + esc(a[4]) + '</button></p></div>';
    }, reduce ? 0 : 900);
  }
  sug.forEach(function (b) { b.addEventListener('click', function () { var k = b.dataset.q; q.value = b.textContent; run(k); }); });
  d.querySelector('[data-cmdform]').addEventListener('submit', function (e) { e.preventDefault(); if (q.value.trim()) run(pick(q.value)); });
  run('due');

  /* particle network */
  var cv = d.querySelector('.net');
  if (cv && !reduce) {
    var cx = cv.getContext('2d'), W, H, pts = [], raf, vis = true, dpr = Math.min(2, window.devicePixelRatio || 1);
    function size() { var r = cv.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); var n = Math.round(Math.min(70, W / 18)); pts = []; for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3 }); }
    function frame() {
      cx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i]; p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        cx.fillStyle = 'rgba(241,198,93,.8)'; cx.beginPath(); cx.arc(p.x, p.y, 1.6, 0, 6.3); cx.fill();
        for (var j = i + 1; j < pts.length; j++) { var o = pts[j], dx = p.x - o.x, dy = p.y - o.y, dist = dx * dx + dy * dy; if (dist < 16000) { cx.strokeStyle = 'rgba(241,198,93,' + (.22 * (1 - dist / 16000)) + ')'; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(o.x, o.y); cx.stroke(); } }
      }
      raf = vis ? requestAnimationFrame(frame) : 0;
    }
    size(); frame(); window.addEventListener('resize', size);
    new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis && !raf) frame(); }).observe(cv);
  }

  var items = d.querySelectorAll('.sh,.row,.pts li,.two>div:first-child,.cta-sec .wrap');
  items.forEach(function (el, i) { el.classList.add('rv'); el.style.transitionDelay = ((i % 3) * 90) + 'ms'; });
  if (!('IntersectionObserver' in window) || reduce) { items.forEach(function (el) { el.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  items.forEach(function (el) { io.observe(el); });
})();
