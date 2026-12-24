/* Version B: builds the service deck, the live wall, the ticker and the FAQ from shared data. */
(function (CV) {
  function build() {
    var deck = document.getElementById('deck');
    if (deck) deck.innerHTML = CV.modules.map(function (m, i) {
      return '<button type="button" class="b-dc" data-go="' + m.id + '" style="--c1:' + m.c1 + ';--c2:' + m.c2 + '"><span class="b-dn">0' + (i + 1) + '</span>' +
        '<span class="b-dp"><img src="' + CV.img(m.photo[0], m.photo[1], 500) + '" alt="" loading="lazy" width="500" height="380"></span>' +
        '<span class="b-di' + (m.dark ? ' dk' : '') + '">' + CV.icon(m.icon) + '</span><b>' + m.title + '</b><small>' + m.sub.replace(/&/g, '&amp;') + '</small>' +
        (m.id === 'competitions' ? '<em>Free entry route available</em>' : '') + (m.id === 'shared-ownership' ? '<em>Concept preview</em>' : '') + '</button>';
    }).join('');

    var t = document.getElementById('ticker');
    if (t) { var one = CV.comps.slice(0, 10).map(function (c) { return '<span>' + c.title + ' ' + c.grade + ' <b>£' + c.last.toLocaleString('en-GB') + '</b> <i class="' + (c.change >= 0 ? 'up' : 'dn') + '">' + (c.change >= 0 ? '▲ +' : '▼ ') + c.change + '%</i></span>'; }).join('') + '<span class="eg">Example data</span>'; t.innerHTML = one + one; }

    var live = CV.shows.filter(function (s) { return s.live; });
    var top = live.reduce(function (a, b) { return b.viewers > a.viewers ? b : a; }, live[0]);
    var rest = live.filter(function (s) { return s !== top; });
    var feat = document.getElementById('feat');
    if (feat) feat.innerHTML = '<button type="button" class="b-feat" data-open="watch:' + top.id + '"><img src="' + CV.img(top.img[0], top.img[1], 1000) + '" alt="" width="1000" height="640"><span class="cv-live">LIVE</span><span class="cv-view">' + CV.icon('eye') + ' ' + top.viewers + '</span><span class="b-feat-t"><small>' + top.kind + ' · ' + top.host + '</small><b>' + top.title + '</b><span class="b-joinbtn">Join Live ' + CV.icon('arrow') + '</span></span></button>';
    var per = 3, pg = 1, list = document.getElementById('side'), cnt = document.getElementById('side-c'), pv = document.getElementById('side-p'), nx = document.getElementById('side-n');
    function paint() {
      var pages = Math.ceil(rest.length / per); pg = Math.max(1, Math.min(pg, pages)); var a = (pg - 1) * per;
      list.innerHTML = rest.slice(a, a + per).map(function (s) {
        return '<li><button type="button" class="b-row" data-open="watch:' + s.id + '"><span class="b-rt"><img src="' + CV.img(s.img[0], s.img[1], 240) + '" alt="" loading="lazy" width="240" height="160"><span class="cv-live">LIVE</span></span><span class="b-rb"><b>' + s.title + '</b><small>' + s.kind + ' · ' + s.host + '</small><em>' + CV.icon('eye') + ' ' + s.viewers + ' watching</em></span><span class="b-rj">Join Live</span></button></li>';
      }).join('');
      cnt.textContent = 'Showing ' + (a + 1) + '–' + Math.min(rest.length, a + per) + ' of ' + rest.length; pv.disabled = pg <= 1; nx.disabled = pg >= pages;
    }
    if (list) { pv.addEventListener('click', function () { pg--; paint(); }); nx.addEventListener('click', function () { pg++; paint(); }); paint(); }

    var faq = document.getElementById('faq');
    if (faq) { faq.innerHTML = CV.faq.map(function (q, i) { return '<details' + (i === 0 ? ' open' : '') + '><summary><i>0' + (i + 1) + '</i>' + q[0] + '</summary><p>' + q[1] + '</p></details>'; }).join('');
      faq.addEventListener('toggle', function (e) { if (e.target.open) [].forEach.call(faq.querySelectorAll('details'), function (d) { if (d !== e.target) d.open = false; }); }, true); }
    window.dispatchEvent(new Event('resize'));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})(window.CV);
