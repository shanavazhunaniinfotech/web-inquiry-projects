/* Version A: renders the nine service cards and the FAQ from shared data. */
(function (CV) {
  function build() {
    var mods = document.getElementById('mods');
    if (mods) mods.innerHTML = CV.modules.map(function (m, i) {
      return '<li><button type="button" class="a-mod" data-go="' + m.id + '" style="--c1:' + m.c1 + ';--c2:' + m.c2 + '">' +
        '<img src="' + CV.img(m.photo[0], m.photo[1], 640) + '" alt="" loading="lazy" width="640" height="480">' +
        '<span class="a-mod-ov"></span><span class="a-mod-ic' + (m.dark ? ' dk' : '') + '">' + CV.icon(m.icon) + '</span>' +
        '<span class="a-mod-t"><b>' + m.title + '</b><small>' + m.sub.replace(/&/g, '&amp;') + '</small>' + (m.id === 'competitions' ? '<em>Free entry route available</em>' : '') + (m.id === 'shared-ownership' ? '<em>Concept preview</em>' : '') + '</span></button></li>';
    }).join('');
    var faq = document.getElementById('faq');
    if (faq) faq.innerHTML = CV.faq.map(function (q, i) {
      return '<details' + (i === 0 ? ' open' : '') + '><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>';
    }).join('');
    // one FAQ item open at a time
    if (faq) faq.addEventListener('toggle', function (e) { if (e.target.open) [].forEach.call(faq.querySelectorAll('details'), function (d) { if (d !== e.target) d.open = false; }); }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})(window.CV);
