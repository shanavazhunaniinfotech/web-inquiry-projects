(function () {
  'use strict';

  // ---------- reveal + progress + active nav ----------
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

  var bar = document.querySelector('.progress span');
  function onScroll() {
    var h = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.transform = 'scaleX(' + (h > 0 ? scrollY / h : 0) + ')';
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var navLinks = document.querySelectorAll('.top-nav a');
  var navIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      navLinks.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['see', 'earn', 'manage', 'when', 'decide'].forEach(function (id) {
    var el = document.getElementById(id); if (el) navIO.observe(el);
  });

  // ---------- earnings ----------
  // Own site: fee model fitted to the cost sheet ($4.69 kept of $5, $7.58 of $8): ~3.67% + ~$0.127 per payment.
  // Bandcamp: artist keeps about 80%.
  var PCT = 0.0367, FIXED = 0.127;
  function keepOwn(price) { return price - price * PCT - FIXED; }
  var rs = document.getElementById('r-single'), r5 = document.getElementById('r-five'), r10 = document.getElementById('r-ten');
  var money = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };
  function setFill(r) { r.style.setProperty('--fill', (r.value / r.max * 100) + '%'); }
  function calc() {
    var s = +rs.value, f = +r5.value, t = +r10.value;
    document.getElementById('o-single').textContent = s;
    document.getElementById('o-five').textContent = f;
    document.getElementById('o-ten').textContent = t;
    [rs, r5, r10].forEach(setFill);
    var own = s * keepOwn(1.29) + f * keepOwn(5) + t * keepOwn(8);
    // Same sales through Bandcamp: the artist keeps about 80% of the money.
    var gross = s * 1.29 + f * 5 + t * 8;
    var bc = gross * 0.80;
    document.getElementById('own').textContent = money(own);
    document.getElementById('bc').textContent = money(bc);
    document.getElementById('diff').textContent = money(Math.max(0, own - bc));
    document.getElementById('year').textContent = money(Math.max(0, own - bc) * 12);
  }
  [rs, r5, r10].forEach(function (r) { r.addEventListener('input', calc); });
  calc();

  // ---------- go-live timeline ----------
  var PHASES = [
    { days: 7, name: 'Design & main pages', cls: 'tl-1' },
    { days: 14, name: 'Music library, previews, bundles, checkout', cls: 'tl-2' },
    { days: 7, name: 'Blog, books, podcast, testing, handover', cls: 'tl-3' }
  ];
  var dateIn = document.getElementById('start-date');
  var fmt = function (d, opts) { return d.toLocaleDateString('en-US', opts || { weekday: 'short', month: 'short', day: 'numeric' }); };
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function isHoliday(d) { var m = d.getMonth(), day = d.getDate(); return (m === 11 && day >= 24) || (m === 0 && day <= 1); }

  // default: next Monday
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var start0 = new Date(today); start0.setDate(today.getDate() + ((8 - today.getDay()) % 7 || 7));
  dateIn.value = iso(start0);
  dateIn.min = iso(today);

  function renderTimeline() {
    if (!dateIn.value) return;
    var p = dateIn.value.split('-');
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    var runs = [], phase = 0, left = PHASES[0].days, guard = 0, last = null, breakDays = 0;
    while (phase < PHASES.length && guard++ < 400) {
      var key = isHoliday(d) ? 'break' : phase;
      var cur = runs[runs.length - 1];
      if (cur && cur.key === key) { cur.days++; cur.end = new Date(d); }
      else runs.push({ key: key, days: 1, start: new Date(d), end: new Date(d) });
      if (key === 'break') breakDays++;
      else { last = new Date(d); if (--left === 0) { phase++; if (phase < PHASES.length) left = PHASES[phase].days; } }
      d.setDate(d.getDate() + 1);
    }
    document.getElementById('launch-date').textContent = fmt(last, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    var tl = document.getElementById('timeline');
    tl.innerHTML = '';
    runs.forEach(function (r) {
      var seg = document.createElement('div');
      var isBreak = r.key === 'break';
      seg.className = 'tl-seg ' + (isBreak ? 'tl-break' : PHASES[r.key].cls);
      seg.style.flex = r.days;
      seg.innerHTML = '<b>' + (isBreak ? 'Holiday break' : 'Stage ' + (r.key + 1)) + '</b><span>' +
        (isBreak ? 'Time off, nothing waits on you' : PHASES[r.key].name) + '</span><span>' + fmt(r.start) + ' – ' + fmt(r.end) + '</span>';
      tl.appendChild(seg);
    });
    var note = document.getElementById('when-note');
    note.textContent = breakDays
      ? 'Includes a ' + breakDays + '-day holiday break. Each stage is reviewed and approved before the next one starts.'
      : 'Each stage is reviewed and approved before the next one starts.';
    updateAnswer();
  }
  dateIn.addEventListener('change', renderTimeline);

  // ---------- decisions -> copyable reply ----------
  var form = document.getElementById('decide-form');
  var out = document.getElementById('answer-text');
  function updateAnswer() {
    var pay = (form.querySelector('input[name="pay"]:checked') || {}).value || '—';
    var dom = (form.querySelector('input[name="domain"]:checked') || {}).value || '—';
    var name = document.getElementById('domain-name').value.trim();
    var ready = Array.prototype.map.call(form.querySelectorAll('input[name="ready"]:checked'), function (i) { return i.value; });
    var launch = document.getElementById('launch-date').textContent;
    out.textContent =
      'Here are our answers for the music website:\n\n' +
      '1. Payments: ' + pay + '\n' +
      '2. Domain: ' + dom + (name ? ' (' + name + ')' : '') + '\n' +
      '3. Ready to send: ' + (ready.length ? ready.join(', ') : 'nothing yet, placeholders are fine for now') + '\n\n' +
      'Preferred start: ' + (dateIn.value ? fmt(new Date(dateIn.value + 'T00:00:00'), { weekday: 'long', month: 'long', day: 'numeric' }) : '—') +
      ' (live by ' + launch + ')';
  }
  form.addEventListener('input', updateAnswer);
  form.addEventListener('change', updateAnswer);

  var copied = document.getElementById('copied');
  document.getElementById('copy-btn').addEventListener('click', function () {
    var text = out.textContent;
    var done = function () { copied.textContent = 'Copied. Paste it into your reply.'; setTimeout(function () { copied.textContent = ''; }, 3000); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
    function fallback() {
      var r = document.createRange(); r.selectNodeContents(out);
      var sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      try { document.execCommand('copy'); done(); } catch (e) { copied.textContent = 'Select the text above and copy it.'; }
    }
  });

  renderTimeline();
})();
