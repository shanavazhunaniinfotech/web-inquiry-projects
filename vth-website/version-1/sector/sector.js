/* VTH V3 · sector hub page: fills the template from data.js (?s=slug) */
(function () {
  'use strict';
  var all = window.VTH_SECTORS || [];
  var slug = new URLSearchParams(location.search).get('s') || 'adult-care';
  var s = all.filter(function (x) { return x.slug === slug; })[0] || all[0];
  if (!s) return;
  window.VTH_CUR = s.slug; window.VTH_BASE = './'; window.VTH_IMG = '../../img/';
  var v1 = document.getElementById('v3v1'), v2 = document.getElementById('v3v2'); if (v1) v1.href = './?s=' + s.slug; if (v2) v2.href = '../../version-2/sector/?s=' + s.slug;

  var root = document.documentElement.style;
  root.setProperty('--violet', s.c1);
  root.setProperty('--violet-d', 'color-mix(in srgb,' + s.c1 + ' 78%,#000)');
  root.setProperty('--violet-l', 'color-mix(in srgb,' + s.c2 + ' 16%,#fff)');
  root.setProperty('--lav', 'color-mix(in srgb,' + s.c2 + ' 6%,#fff)');
  root.setProperty('--lav-2', 'color-mix(in srgb,' + s.c2 + ' 12%,#fff)');
  root.setProperty('--c1', s.c1); root.setProperty('--c2', s.c2);
  var tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.content = s.c1;
  document.title = s.hub + ' · Vocational Training Hub';

  var $ = function (id) { return document.getElementById(id); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var txt = function (id, v) { var e = $(id); if (e) e.textContent = v; };
  var src = function (id, v, alt) { var e = $(id); if (e) { e.src = v; if (alt !== undefined) e.alt = alt; } };
  var H = '../../img/hub/' + s.slug + '/';

  txt('secHub', s.hub); txt('secName', s.name); txt('secLead', s.topicsLead);
  txt('secCourses', s.courses); txt('secSpec', s.spec); txt('secEyebrow', s.head);
  txt('secW0', s.words[0]); txt('secWordsSr', s.words.join(' '));
  txt('secTopicsLead', s.topicsLead); txt('secWhy0', s.why0); txt('secCta', s.cta);
  txt('quizKick', 'Your ' + s.name + ' plan');
  txt('secQuote', '"' + s.quote + '"'); txt('secQby', s.qby); txt('secQrole', s.qrole); txt('secQav', s.qby.charAt(0));
  $('secDesc').textContent = s.desc;
  src('secLogo', '../../img/logos/' + s.slug + '.svg');
  src('secPhoto', H + 'mission1.jpg', 'A ' + s.name.toLowerCase() + ' professional at work');
  src('secMini', H + 'mission5.jpg'); src('secSlide', H + 'slide1.jpg', s.name + ' team training together');
  ['M1', 'M2', 'M3', 'M5'].forEach(function (k) { src('sec' + k, H + 'mission' + k.slice(1) + '.jpg'); });

  var maxLen = Math.max.apply(null, s.words.map(function (w) { return w.length; }));
  $('secWords').style.setProperty('--rs', Math.min(1, 13 / maxLen).toFixed(3));
  $('secWords').innerHTML = s.words.map(function (w, i) { return '<span class="rotator__word' + (i ? '' : ' is-on') + '">' + esc(w) + '</span>'; }).join('');
  $('secStats').innerHTML = s.st.map(function (x) { return '<li class="rv"><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></li>'; }).join('');

  var ICO = ['i-shield', 'i-heart', 'i-cert', 'i-star', 'i-bolt', 'i-book', 'i-check', 'i-sparkle'];
  $('secTopics').innerHTML = s.topics.map(function (t, i) {
    return '<li class="topic rv"><span class="topic__ico"><svg aria-hidden="true"><use href="#' + ICO[i % ICO.length] + '"/></svg></span><b>' + esc(t) + '</b>' +
      '<span class="topic__meta">' + (i < 2 ? '<em>Free</em>' : '<em class="cpd">CPD</em>') + 'Online · Virtual · Venue</span><svg class="topic__go" aria-hidden="true"><use href="#i-arrow"/></svg></li>';
  }).join('');

  var names = all.map(function (x) { return x.name; });
  var run = function (arr, cls) { return arr.map(function (n, i) { return '<span' + (cls ? ' class="' + cls + '"' : (i % 2 ? ' class="o"' : '')) + '>' + esc(n) + '</span>' + (cls ? '' : '<i>✦</i>'); }).join(''); };
  $('secMarqA').innerHTML = run(s.words.concat(s.words, [s.name]), '') + '<span aria-hidden="true" style="display:contents">' + run(s.words.concat(s.words, [s.name]), '') + '</span>';
  $('secMarqB').innerHTML = run(s.topics, 'pillw') + '<span aria-hidden="true" style="display:contents">' + run(s.topics, 'pillw') + '</span>';
  void names;
})();
