(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* Watches in the article (approximate Indian prices, Dec 2026, to be checked before posting) */
  var W = {
    bambino: { n: 'Bambino', b: 'Orient', p: 16500, dial: '#efe4cc', strap: '#4a2c1c', light: true },
    titan: { n: 'Skeletal Automatic', b: 'Titan', p: 14920, dial: '#24483a', strap: '#5a3520', light: false, skel: true },
    marlin: { n: 'Marlin Automatic', b: 'Timex', p: 19995, dial: '#efe9dc', strap: '#6b3e26', light: true },
    seiko5: { n: '5 Automatic SNKP17', b: 'Seiko', p: 22500, dial: '#1d2a3a', strap: '#9aa0a6', light: false },
    kamasu: { n: 'Kamasu', b: 'Orient', p: 27500, dial: '#7a1a24', bezel: '#7a1a24', strap: '#9aa0a6', light: false },
    srpd: { n: '5 Sports SRPD', b: 'Seiko', p: 29500, dial: '#13202e', bezel: '#0f1722', strap: '#9aa0a6', light: false }
  };
  var UPS = [
    { k: 'nato', n: 'Maroon NATO strap', p: 799, ico: 'strap' },
    { k: 'roll', n: 'Leather watch roll (2 slots)', p: 1499, ico: 'roll' },
    { k: 'winder', n: 'Single watch winder', p: 3999, ico: 'winder' },
    { k: 'kit', n: 'Strap change tool kit', p: 599, ico: 'tool' }
  ];
  var GOAL = 30000;

  function inr(p) { return '₹' + p.toLocaleString('en-IN'); }

  function dial(w) {
    var hand = w.light ? '#1a1a1a' : '#f3efe8', idx = w.light ? '#2a2a2a' : '#e9e4da';
    var s = '<svg viewBox="0 0 200 200" aria-hidden="true">';
    s += '<rect x="74" y="0" width="52" height="40" rx="6" fill="' + w.strap + '"/><rect x="74" y="160" width="52" height="40" rx="6" fill="' + w.strap + '"/>';
    s += '<rect x="168" y="92" width="10" height="16" rx="2" fill="#bfc3c7"/>';
    s += '<circle cx="100" cy="100" r="72" fill="#c9cdd1"/>';
    if (w.bezel) {
      s += '<circle cx="100" cy="100" r="70" fill="' + w.bezel + '"/>';
      for (var t = 0; t < 60; t += 5) { var a = t * 6 * Math.PI / 180; s += '<line x1="' + (100 + 63 * Math.sin(a)) + '" y1="' + (100 - 63 * Math.cos(a)) + '" x2="' + (100 + 68 * Math.sin(a)) + '" y2="' + (100 - 68 * Math.cos(a)) + '" stroke="#e9e4da" stroke-width="' + (t === 0 ? 4 : 2) + '"/>'; }
      s += '<circle cx="100" cy="100" r="58" fill="' + w.dial + '"/>';
    } else s += '<circle cx="100" cy="100" r="64" fill="' + w.dial + '"/>';
    if (w.skel) {
      s += '<circle cx="100" cy="122" r="22" fill="#141414" stroke="#c8a86b" stroke-width="1.5"/>';
      for (var g = 0; g < 12; g++) { var ga = g * 30 * Math.PI / 180; s += '<line x1="100" y1="122" x2="' + (100 + 20 * Math.sin(ga)) + '" y2="' + (122 - 20 * Math.cos(ga)) + '" stroke="#c8a86b" stroke-width="1" opacity=".7"/>'; }
      s += '<circle cx="100" cy="122" r="7" fill="#c8a86b"/>';
    }
    var R = w.bezel ? 52 : 57;
    for (var h = 0; h < 12; h++) {
      var an = h * 30 * Math.PI / 180, len = h % 3 === 0 ? 11 : 6, wd = h % 3 === 0 ? 4 : 2.4;
      s += '<line x1="' + (100 + R * Math.sin(an)) + '" y1="' + (100 - R * Math.cos(an)) + '" x2="' + (100 + (R - len) * Math.sin(an)) + '" y2="' + (100 - (R - len) * Math.cos(an)) + '" stroke="' + idx + '" stroke-width="' + wd + '" stroke-linecap="round"/>';
    }
    s += '<text x="100" y="76" fill="' + idx + '" font-size="8" font-family="Manrope,sans-serif" font-weight="700" letter-spacing="1.5" text-anchor="middle" opacity=".85">' + w.b.toUpperCase() + '</text>';
    function hnd(deg, l, wd2, col) { var a2 = deg * Math.PI / 180; return '<line x1="100" y1="100" x2="' + (100 + l * Math.sin(a2)) + '" y2="' + (100 - l * Math.cos(a2)) + '" stroke="' + col + '" stroke-width="' + wd2 + '" stroke-linecap="round"/>'; }
    s += hnd(305, R * 0.58, 5.5, hand) + hnd(60, R * 0.86, 3.6, hand) + hnd(200, R * 0.9, 1.4, '#c0392b');
    s += '<circle cx="100" cy="100" r="3.6" fill="' + hand + '"/></svg>';
    return s;
  }
  var ICO = {
    strap: '<svg viewBox="0 0 48 48"><rect x="18" y="2" width="12" height="44" rx="3" fill="#7d1f2f"/><rect x="18" y="20" width="12" height="3" fill="#b08a4a"/><rect x="18" y="26" width="12" height="3" fill="#b08a4a"/></svg>',
    roll: '<svg viewBox="0 0 48 48"><rect x="4" y="16" width="40" height="16" rx="8" fill="#5a3520"/><circle cx="16" cy="24" r="4" fill="#c9cdd1"/><circle cx="32" cy="24" r="4" fill="#c9cdd1"/></svg>',
    winder: '<svg viewBox="0 0 48 48"><rect x="8" y="8" width="32" height="34" rx="5" fill="#1d1715"/><circle cx="24" cy="24" r="10" fill="#c9cdd1"/><circle cx="24" cy="24" r="7" fill="#efe9dc"/></svg>',
    tool: '<svg viewBox="0 0 48 48"><rect x="10" y="21" width="28" height="6" rx="3" fill="#7d716a" transform="rotate(-35 24 24)"/><circle cx="35" cy="15" r="3" fill="#b08a4a"/></svg>'
  };

  /* Dials in the page */
  $$('[data-w]').forEach(function (el) { var w = W[el.getAttribute('data-w')]; if (w) el.insertAdjacentHTML('afterbegin', dial(w)); });

  /* Toast */
  var toastT;
  function toast(m) { var t = $('#toast'); if (!t) return; t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('on'); }, 2200); }

  /* Shortlist drawer (Phase 1 = saved watches with partner links; Phase 2 = same drawer becomes the bag) */
  var KEY = 'waw-shortlist';
  var st; try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { st = {}; }
  st.w = st.w || []; st.u = st.u || [];
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

  function render() {
    var drawer = $('#drawer'); if (!drawer) return;
    var n = st.w.length + st.u.length;
    $$('.count').forEach(function (c) { c.textContent = n; });
    var list = $('#items');
    if (!st.w.length && !st.u.length) {
      list.innerHTML = '<div class="empty-list">' + dial({ b: 'WAW', dial: '#efe9dc', strap: '#d8cbbb', light: true }) + '<p>Your shortlist is empty.<br>Tap “Save to shortlist” on any watch in the article.</p></div>';
    } else {
      list.innerHTML = st.w.map(function (k) { var w = W[k]; return '<div class="item">' + dial(w) + '<div><b>' + w.b + ' ' + w.n + '</b><small>approx. ' + inr(w.p) + '</small><br><button type="button" class="rm" data-rm="' + k + '">Remove</button></div><a class="btn btn--sm" href="#" data-partner>Check price</a></div>'; }).join('') +
        st.u.map(function (k) { var u = UPS.filter(function (x) { return x.k === k; })[0]; return '<div class="item"><div class="up"><div class="ico">' + ICO[u.ico] + '</div></div><div><b>' + u.n + '</b><small>' + inr(u.p) + '</small><br><button type="button" class="rm" data-rmu="' + k + '">Remove</button></div><span></span></div>'; }).join('');
    }
    var total = st.w.reduce(function (a, k) { return a + W[k].p; }, 0) + st.u.reduce(function (a, k) { return a + UPS.filter(function (x) { return x.k === k; })[0].p; }, 0);
    $('#total').textContent = inr(total);
    var left = GOAL - total, pct = Math.min(100, total / GOAL * 100);
    $('#goalTxt').innerHTML = total === 0 ? 'Set your budget: <b>' + inr(GOAL) + '</b>. We’ll keep track as you shortlist.' : (left >= 0 ? '<b>' + inr(left) + '</b> left in your ' + inr(GOAL) + ' budget' : 'You’re <b>' + inr(-left) + '</b> over your ' + inr(GOAL) + ' budget, compare before you buy');
    $('#goalBar').style.width = pct + '%';
    $('#ups').innerHTML = UPS.map(function (u) { var on = st.u.indexOf(u.k) > -1; return '<div class="up"><div class="ico">' + ICO[u.ico] + '</div><b>' + u.n + '</b><span>' + inr(u.p) + '</span><button type="button" data-up="' + u.k + '" aria-pressed="' + on + '">' + (on ? 'Added ✓' : '+ Add') + '</button></div>'; }).join('');
    $$('[data-save]').forEach(function (b) { var on = st.w.indexOf(b.getAttribute('data-save')) > -1; b.classList.toggle('saved', on); b.textContent = on ? 'Saved ✓' : 'Save to shortlist'; });
  }
  function openD() { document.body.classList.add('open'); $('#drawer').setAttribute('aria-hidden', 'false'); setTimeout(function () { $('#drawer .x').focus(); }, 50); }
  function closeD() { document.body.classList.remove('open'); $('#drawer').setAttribute('aria-hidden', 'true'); }
  function bump() { $$('.listbtn').forEach(function (b) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }); }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('button, a'); if (!t) return;
    if (t.hasAttribute('data-save')) {
      var k = t.getAttribute('data-save'), i = st.w.indexOf(k);
      if (i > -1) { st.w.splice(i, 1); toast('Removed from shortlist'); } else { st.w.push(k); bump(); openD(); }
      save(); render();
    } else if (t.hasAttribute('data-rm')) { st.w.splice(st.w.indexOf(t.getAttribute('data-rm')), 1); save(); render(); }
    else if (t.hasAttribute('data-rmu')) { st.u.splice(st.u.indexOf(t.getAttribute('data-rmu')), 1); save(); render(); }
    else if (t.hasAttribute('data-up')) { var u = t.getAttribute('data-up'), j = st.u.indexOf(u); if (j > -1) st.u.splice(j, 1); else { st.u.push(u); toast('Added, it pairs well'); } save(); render(); }
    else if (t.hasAttribute('data-open')) { e.preventDefault(); openD(); }
    else if (t.hasAttribute('data-close')) closeD();
    else if (t.hasAttribute('data-partner')) { e.preventDefault(); toast('In Phase 1 this opens a partner store link (affiliate)'); }
    else if (t.hasAttribute('data-review')) { e.preventDefault(); toast('Your YouTube review of this watch plays here'); }
    else if (t.hasAttribute('data-copy')) {
      var txt = $(t.getAttribute('data-copy')).innerText;
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { toast('Reel script copied'); }, function () { toast('Select the text to copy it'); });
    }
  });
  var scrim = $('.scrim'); if (scrim) scrim.addEventListener('click', closeD);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.body.classList.contains('open')) closeD(); });
  render();

  /* Table of contents highlight + reading progress */
  var tocLinks = $$('.toc a');
  if (tocLinks.length) {
    var secs = tocLinks.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
    var prog = $('.toc .prog i'), art = $('.prose');
    var onScroll = function () {
      var y = window.scrollY + 140, cur = 0;
      secs.forEach(function (s, i) { if (s && s.offsetTop <= y) cur = i; });
      tocLinks.forEach(function (a, i) { a.classList.toggle('on', i === cur); });
      var r = art.getBoundingClientRect(), p = Math.min(1, Math.max(0, (140 - r.top) / (r.height - window.innerHeight + 140)));
      prog.style.width = (p * 100) + '%';
    };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  /* Content plan filter */
  var fr = $('.filterrow');
  if (fr) fr.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    $$('button', fr).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    var f = b.getAttribute('data-f');
    $$('.plan > li').forEach(function (li) { li.hidden = f !== 'all' && li.getAttribute('data-t') !== f; });
  });
})();
