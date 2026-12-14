/* Access Training: course browser laid out like the live site (tabs, left-hand filters, "choose a sector" start) */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var SECT = window.VTH_SECTORS || [];
  var list = $('#aList'); if (!list) return;

  var FMT = ['Online', 'At your venue', 'Virtual'];
  var ALL = [];
  SECT.forEach(function (s) {
    s.topics.forEach(function (t, i) {
      FMT.forEach(function (f, k) {
        if (k && (i + k) % 2) return; // not every course runs in every format
        ALL.push({ id: s.slug + i + k, t: t, s: s, f: f, lvl: 'Level ' + (i % 3 + 1), free: f === 'Online' && i < 2, weekly: f === 'Online' && i === 2 });
      });
    });
  });

  var sel = $('#aSector');
  sel.innerHTML += SECT.map(function (s) { return '<option value="' + s.slug + '">' + esc(s.name) + '</option>'; }).join('');
  $('#aPicks').innerHTML = SECT.map(function (s) { return '<button type="button" class="chip" data-pick="' + s.slug + '">' + esc(s.name) + '</button>'; }).join('');

  var st = { f: 'all', fav: false }, favs = {};
  function matches(c, ignoreTab) {
    var q = $('#aQ').value.trim().toLowerCase(), lv = $('#aLevel').value, paid = ($('input[name="aPaid"]:checked') || {}).value || 'all';
    return (ignoreTab || st.f === 'all' || c.f === st.f) && (sel.value === 'all' || c.s.slug === sel.value) &&
      (!q || c.t.toLowerCase().indexOf(q) > -1 || c.s.name.toLowerCase().indexOf(q) > -1) &&
      (lv === 'all' || c.lvl === lv) && (paid === 'all' || (paid === 'free') === c.free) &&
      (!$('#aWeekly').checked || c.weekly) && (!st.fav || favs[c.id]);
  }
  function render() {
    var started = sel.value !== 'all' || $('#aQ').value.trim() || $('#aWeekly').checked || st.fav;
    var base = ALL.filter(function (c) { return matches(c, true); });
    $$('[data-c]').forEach(function (n) { var k = n.dataset.c; n.textContent = started ? '(' + base.filter(function (c) { return k === 'all' || c.f === k; }).length + ')' : '()'; });
    $('#aEmpty').hidden = !!started; $('#aMeta').hidden = !started;
    if (!started) { list.innerHTML = ''; return; }
    var res = ALL.filter(function (c) { return matches(c); });
    $('#aMeta').textContent = res.length + ' course' + (res.length === 1 ? '' : 's') + ' · example list for this preview';
    list.innerHTML = res.length ? res.map(function (c) {
      return '<li class="acard"><img src="../../img/logos/' + c.s.slug + '.svg" alt="" width="40" height="40"><div><b>' + esc(c.t) + '</b><small>' + esc(c.s.name) + ' · ' + c.lvl + ' · CPD accredited</small>' +
        '<p><span class="apill apill--' + c.f.split(' ')[0].toLowerCase() + '">' + c.f + '</span>' + (c.free ? '<span class="apill apill--free">Free</span>' : '') + (c.weekly ? '<span class="apill apill--free">Free this week</span>' : '') + '</p></div>' +
        '<button type="button" class="aheart" data-fav="' + c.id + '" aria-pressed="' + !!favs[c.id] + '" aria-label="Save ' + esc(c.t) + ' to favourites"><svg aria-hidden="true"><use href="#i-heart"/></svg></button></li>';
    }).join('') : '<li class="aempty-sm">No courses match these filters. We can build it for you free. <a href="../contact/">Ask us</a></li>';
  }
  $$('.atab').forEach(function (b) {
    b.addEventListener('click', function () { $$('.atab').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); }); st.f = b.dataset.f; render(); });
  });
  ['#aSector', '#aLevel', '#aCountry', '#aWeekly'].forEach(function (id) { $(id).addEventListener('change', render); });
  $('#aQ').addEventListener('input', render);
  $$('input[name="aPaid"]').forEach(function (r) { r.addEventListener('change', render); });
  $('#aFav').addEventListener('click', function () { st.fav = !st.fav; this.setAttribute('aria-pressed', String(st.fav)); render(); });
  $('#aClear').addEventListener('click', function () {
    sel.value = 'all'; $('#aQ').value = ''; $('#aLevel').value = 'all'; $('#aCountry').value = 'all'; $('#aWeekly').checked = false;
    $('input[name="aPaid"][value="all"]').checked = true; st.fav = false; $('#aFav').setAttribute('aria-pressed', 'false'); render();
  });
  $('#aPicks').addEventListener('click', function (e) { var b = e.target.closest('[data-pick]'); if (b) { sel.value = b.dataset.pick; render(); } });
  list.addEventListener('click', function (e) { var b = e.target.closest('[data-fav]'); if (!b) return; favs[b.dataset.fav] = !favs[b.dataset.fav]; b.setAttribute('aria-pressed', String(!!favs[b.dataset.fav])); if (st.fav) render(); });
  var pre = new URLSearchParams(location.search).get('s'); if (pre && $('option[value="' + pre + '"]', sel)) sel.value = pre;
  render();
})();
