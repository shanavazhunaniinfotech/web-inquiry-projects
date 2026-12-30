/* Social Tap: a creator's name or photo always opens that creator's own profile (QA B-080, B-081).
   Loaded by app.js on brand and admin screens. Names are matched in full, so customers and team members with a similar name stay as they are.
   Brand: Find my people opens the profile (?person=). Admin: the creator page (?id=). A new creator in the demo? Add them here. */
(function () {
  var path = location.pathname, admin = /\/app\/admin\//.test(path), brand = /\/app\/brand\//.test(path), page = (/\/app\/(?:brand|admin)\/([^/]+)/.exec(path) || [])[1] || '';
  var B = { 'Sarah M.': 'sarah', 'James R.': 'james', 'Aisha K.': 'aisha', 'Matt T.': 'matt', 'Chloe B.': 'chloe', 'Daniel F.': 'daniel', 'Amy L.': 'amy', 'James T.': 'jamest', 'Lily P.': 'lily', 'Ravi S.': 'ravi', 'Tom H.': 'tom', 'Priya N.': 'priya', 'Marcus D.': 'marcus', 'Ella W.': 'ella', 'Ben C.': 'ben',
    'Amy R.': 'amyr', 'Marcus O.': 'marcuso', 'Tom G.': 'tomg', 'Matt H.': 'matth', 'Maya R.': 'maya', 'Ben K.': 'benk' };
  var A = { 'Sarah M.': 'c1', 'James R.': 'c2', 'Aisha K.': 'c3', 'Amy L.': 'c4', 'Chloe B.': 'c5', 'Daniel O.': 'c6', 'James T.': 'c7', 'Matt H.': 'c8', 'Lily P.': 'c9', 'Ravi S.': 'c10', 'Tom W.': 'c11', 'Priya D.': 'c12', 'Marcus J.': 'c13', 'Ella N.': 'c14', 'Ben A.': 'c15', 'Zara Q.': 'c16', 'Maya R.': 'c17', 'Ben K.': 'c18' };
  var MAP = admin ? A : B, SELLERS = ['Maya R.', 'Ben K.', 'Sarah M.', 'Aisha K.'];   // Sales & Bookings screens: other names there are customers
  function url(name) { return !MAP[name] ? '' : admin ? '../creator/?id=' + MAP[name] : '../people/?person=' + MAP[name]; }
  window.stPeople = { url: url };
  // pages with their own profile pop-out, forms, team lists or a customer preview
  if (!(admin || brand) || /^(people|signup|campaign-new|settings|sales-team|sales-landing|team|login)$/.test(page)) return;
  var here = admin && page === 'creator' ? '../creator/?id=' + (new URLSearchParams(location.search).get('id') || 'c1') : '';
  var EL = 'b, strong, td, small, span, #cd-px h2', NOT = 'a, button, label, select, .conv, .badge, .chip, .sig, .thread, .bub, [role=button], [data-open], .top-menu, nav, aside.side';
  function link(el) {
    var t = null, n = 0;
    for (var c = el.firstChild; c; c = c.nextSibling) if (c.nodeType === 3 && c.data.trim()) { t = c; n++; }
    if (n !== 1) return;
    var name = t.data.trim(), u = url(name); if (!u || u === here || el.textContent.trim() !== name) return;
    if (/^sales/.test(page) && SELLERS.indexOf(name) < 0) return;
    if (el.closest(NOT)) return;
    var a = document.createElement('a'); a.className = 'ppl'; a.href = u; a.title = 'View ' + name + '\'s profile'; a.textContent = name;
    el.replaceChild(a, t);
    // the photo next to the name opens the same profile
    var box = el.closest('.who, .li, .ms-prof, .lb-info span'), img = box && box.querySelector('img.av') || (el.matches('.lb-info span') ? el.querySelector('img') : null);
    if (img && !img.closest('a, button')) { img.dataset.ppl = u; img.title = a.title; }
  }
  function scan() {
    var open = document.querySelector('#i-name'), u = open && url(open.textContent.trim());   // Messages: the buttons follow the open chat
    if (u) document.querySelectorAll('[data-prof]').forEach(function (a) { if (a.getAttribute('href') !== u) a.setAttribute('href', u); });
    document.querySelectorAll('main, .modal').forEach(function (r) { r.querySelectorAll(EL).forEach(link); }); }
  document.addEventListener('click', function (e) { var i = e.target.closest && e.target.closest('img[data-ppl]'); if (i) { e.preventDefault(); e.stopPropagation(); location.href = i.dataset.ppl; } }, true);
  var q = 0; new MutationObserver(function () { if (!q) q = requestAnimationFrame(function () { q = 0; scan(); }); }).observe(document.body, { childList: true, subtree: true });
  scan();
})();
