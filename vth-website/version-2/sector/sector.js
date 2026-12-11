/* VTH · Version 2 · sector hub page: fills the template from ?s=<slug> */
(function () {
  var S = window.VTH_SECTORS || [];
  var q = new URLSearchParams(location.search).get('s');
  var s = S.filter(function (x) { return x.slug === q; })[0] || S[0];
  var IMG = '../../img/';
  window.VTH_CUR = s; window.VTH_BASE = './'; window.VTH_IMG = IMG;
  var $ = function (x, r) { return (r || document).querySelector(x); };
  var $$ = function (x, r) { return Array.prototype.slice.call((r || document).querySelectorAll(x)); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  document.title = s.hub + ' · Vocational Training Hub';
  var root = document.documentElement.style;
  root.setProperty('--c1', s.c1); root.setProperty('--c2', s.c2);
  var tc = $('meta[name=theme-color]'); if (tc) tc.content = s.c1;

  var vals = { t0: s.topics[0], hub: s.hub, head: s.head, desc: s.desc, courses: s.courses, topicsLead: s.topicsLead, name: s.name, why0: s.why0 + '.', st0: s.st[0][0], st0l: s.st[0][1] };
  $$('[data-k]').forEach(function (el) { var v = vals[el.dataset.k]; if (v != null) el.textContent = v; });
  $$('[data-logo]').forEach(function (el) { el.src = IMG + 'logos/' + s.slug + '.svg'; });
  $$('[data-hub]').forEach(function (el) { el.src = IMG + 'hub/' + s.slug + '/' + el.dataset.hub + '.jpg'; });

  /* Rotating sector words */
  var sw = $('#sWords');
  if (sw) {
    var w = s.words, i = 0;
    sw.textContent = w[0];
    if (w.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(function () {
      i = (i + 1) % w.length; sw.classList.add('is-sw');
      setTimeout(function () { sw.textContent = w[i]; sw.classList.remove('is-sw'); }, 260);
    }, 2600);
  }

  /* Syllabus builder: tick topics to build a plan */
  var list = $('#sylList');
  if (list) {
    var freeN = 3;
    list.innerHTML = s.topics.map(function (t, n) {
      var on = n < freeN;
      return '<li><button type="button" class="syl__it" aria-pressed="' + on + '"><span class="syl__n">' + String(n + 1).padStart(2, '0') + '</span><span class="syl__t">' + esc(t) +
        '<small>' + (n < freeN ? 'Free · mandatory' : (n % 2 ? 'Online · 2–3 hrs' : 'Live virtual · half day')) + '</small></span><span class="syl__box" aria-hidden="true"><svg><use href="#i-check"/></svg></span></button></li>';
    }).join('');
    var upd = function () {
      var on = $$('.syl__it[aria-pressed=true]', list);
      $('#sylN').textContent = on.length;
      var paid = on.filter(function (b) { return !/Free/.test(b.textContent); }).length;
      $('#sylFree').textContent = on.length === 0 ? 'Tick a topic to start' : paid ? (on.length - paid) + ' free · ' + paid + ' with credits' : 'All free to start';
    };
    $$('.syl__it', list).forEach(function (b) { b.addEventListener('click', function () { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); upd(); }); });
    upd();
  }

  /* Numbers */
  var nums = $('#nums');
  if (nums) {
    var ph = ['mission1', 'mission2', 'mission3'], ic = ['ic--y', 'ic--p', 'ic--m'];
    nums.innerHTML = s.st.map(function (x, n) {
      return '<figure class="numc rv"><div class="numc__ph"><img src="' + IMG + 'hub/' + s.slug + '/' + ph[n] + '.jpg" alt="" loading="lazy" width="600" height="600"></div>' +
        '<figcaption><b class="' + ic[n] + '">' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></figcaption></figure>';
    }).join('');
  }

  /* Sector imagery in shared sections */
  var pol = $$('.polc img'), hp = ['interactive', 'experts', 'accessibility'];
  pol.forEach(function (im, n) { im.src = IMG + 'hub/' + s.slug + '/' + hp[n] + '.jpg'; });
  var sp = $('.story__ph img'); if (sp) { sp.src = IMG + 'hub/' + s.slug + '/mission4.jpg'; sp.alt = ''; }
  var p1 = $('.pcard__ph img'); if (p1) p1.src = IMG + 'hub/' + s.slug + '/mission5.jpg';

  /* Other hubs heading, final band, version links */
  var sh = $('#sec-title'); if (sh) sh.innerHTML = 'More hubs. <span class="mark">Same care.</span>';
  var sk = $('#sectors .kicker'); if (sk) sk.innerHTML = '<i></i>Our other hubs';
  var fc = $('#finalCta'); if (fc) fc.textContent = s.cta;
  var v = $$('.vsw a');
  if (v[0]) v[0].href = '../../version-1/sector/?s=' + s.slug;
  if (v[1]) v[1].href = './?s=' + s.slug;
})();
