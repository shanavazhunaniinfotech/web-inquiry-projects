/* VTH V4 · sector hub page: fills the template from data.js (?s=slug) */
(function () {
  'use strict';
  var all = window.VTH_SECTORS || [];
  var slug = new URLSearchParams(location.search).get('s') || 'adult-care';
  var s = all.filter(function (x) { return x.slug === slug; })[0] || all[0];
  if (!s) return;
  window.VTH_CUR = s.slug; window.VTH_BASE = './'; window.VTH_IMG = '../../img/';

  var r = document.documentElement.style;
  r.setProperty('--c1', s.c1); r.setProperty('--c2', s.c2);
  r.setProperty('--blue', s.c1);
  r.setProperty('--blue-100', 'color-mix(in srgb,' + s.c2 + ' 18%,#fff)');
  r.setProperty('--blue-50', 'color-mix(in srgb,' + s.c2 + ' 7%,#fff)');
  r.setProperty('--paper', 'color-mix(in srgb,' + s.c2 + ' 4%,#F7F7FA)');
  var tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.content = s.c1;
  document.title = s.hub + ' · Vocational Training Hub';

  var $ = function (id) { return document.getElementById(id); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var txt = function (id, v) { var e = $(id); if (e) e.textContent = v; };
  var src = function (id, v) { var e = $(id); if (e) e.src = v; };
  var H = '../../img/hub/' + s.slug + '/';
  var ini = function (t) { return t.replace(/[^A-Za-z ]/g, '').split(' ').filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join(''); };

  txt('sHub', s.hub); txt('sName', s.name + ' training.'); txt('sWords', s.words.join(' '));
  txt('sLead', s.topicsLead); txt('sCourses', s.courses); txt('sW0', s.words[0]); txt('sW1', s.words[s.words.length - 1]);
  txt('sT0', s.topics[0]); txt('sAv', ini(s.topics[0]));
  var why = s.why0.replace('Training created by', 'Created by'); txt('sWhy', why); txt('sWhy2', why);
  txt('sTopicsLead', s.topicsLead); txt('sHead', s.head); txt('sDesc', s.desc); txt('sCta', s.cta);
  src('sLogo', '../../img/logos/' + s.slug + '.svg'); src('sPhoto', H + 'slide1.jpg');
  src('sM1', H + 'mission1.jpg'); src('sM2', H + 'mission2.jpg'); src('sM3', H + 'mission3.jpg'); src('sFinal', H + 'slide3.jpg');

  $('sStats').innerHTML = s.st.map(function (x) { return '<div class="proof__item"><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></div>'; }).join('') +
    '<div class="proof__item"><b>' + esc(s.courses) + '</b><span>' + esc(s.name) + ' courses</span></div>' +
    '<div class="proof__badges"><p>Trusted &amp; recognised</p><ul><li class="forbes">Forbes</li><li><svg aria-hidden="true"><use href="#i-shield"/></svg>LA approved</li><li><svg aria-hidden="true"><use href="#i-cert"/></svg>CPD</li></ul></div>';

  var ICO = ['i-shield', 'i-heart', 'i-cert', 'i-star', 'i-bolt', 'i-book', 'i-users', 'i-target'];
  $('sTopics').innerHTML = s.topics.map(function (t, i) {
    return '<li class="tcard rv"><span class="tcard__ico"><svg aria-hidden="true"><use href="#' + ICO[i % ICO.length] + '"/></svg></span><b>' + esc(t) + '</b>' +
      '<span class="tcard__meta">' + (i < 2 ? '<em>Free</em>' : '<em class="cpd">CPD</em>') + 'Online · Virtual · Venue</span><svg class="tcard__go" aria-hidden="true"><use href="#i-arrow"/></svg></li>';
  }).join('');
})();
