/* Social Tap · creator balance: one figure on Earnings, Overview and Settings, checked before a withdrawal (QA, 29 Dec).
   Withdrawals are kept in this browser only ("st-wallet"); amounts are in pence so nothing is lost to rounding. */
(function () {
  var KEY = 'st-wallet', START = 124000, MIN = 100, $ = function (s) { return document.querySelector(s); };
  function load() { try { var a = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(a) ? a.filter(function (w) { return w && w.a > 0; }) : []; } catch (e) { return []; } }
  var out = load();
  function bal() { return Math.max(0, out.reduce(function (n, w) { return n - w.a; }, START)); }
  function num(p) { return (p / 100).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function paint() {
    var b = bal();
    document.querySelectorAll('[data-bal]').forEach(function (e) { e.textContent = '£' + num(b); });
    var o = $('[data-wd-open]'), l = $('[data-wd-list]'); if (o) o.disabled = b < MIN;
    if (l) { l.hidden = !out.length; l.innerHTML = out.map(function (w) { return '<div class="li"><div class="li-ic"><i class="ph-duotone ph-hand-coins"></i></div><div class="li-main"><b>£' + num(w.a) + ' · Withdrawal</b><small>To ' + (w.p ? 'PayPal · within minutes' : 'Bank account •••• 4821 · 1–2 working days') + '</small></div><span class="badge b-blue">On its way</span></div>'; }).join(''); }
    document.querySelectorAll('[data-amt]').forEach(function (c) { if (c.dataset.amt !== 'all') c.disabled = +c.dataset.amt * 100 > b; });
  }
  paint();
  var inp = $('#wd-amt'), err = $('#wd-err'), go = $('#wd-go'); if (!inp || !go) return;
  function say(m) { err.textContent = m; err.hidden = !m; if (m) inp.setAttribute('aria-invalid', 'true'); else inp.removeAttribute('aria-invalid'); }
  function chip(k) { document.querySelectorAll('[data-amt]').forEach(function (c) { c.classList.toggle('is-on', c.dataset.amt === k); }); }
  function all() { inp.value = num(bal()); chip('all'); say(''); }
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-wd-open]')) all();
    var c = e.target.closest('[data-amt]'); if (c) { inp.value = c.dataset.amt === 'all' ? num(bal()) : num(+c.dataset.amt * 100); say(''); }
  });
  inp.addEventListener('input', function () { chip(''); say(''); });
  inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go.click(); } });
  go.addEventListener('click', function () {
    out = load();   // another tab may have taken money out already
    var v = inp.value.replace(/[£\s]/g, ''), b = bal(), ok = /^(\d+|\d{1,3}(,\d{3})+)(\.\d{1,2})?$/.test(v), p = ok ? Math.round(+v.replace(/,/g, '') * 100) : 0;
    var m = !v ? 'Enter an amount.' : !ok ? 'Enter an amount in pounds, like 250.00.' : p < MIN ? 'The smallest amount you can withdraw is £' + num(MIN) + '.' : p > b ? 'You can withdraw up to £' + num(b) + '.' : '';
    say(m); if (m) { paint(); inp.focus(); return; }
    var pp = !!$('#m-withdraw .opt.is-on .ph-paypal-logo');
    out.push({ a: p, p: pp }); try { localStorage.setItem(KEY, JSON.stringify(out)); } catch (e) { /* private mode */ }
    paint(); $('#m-withdraw').classList.remove('is-on');
    window.stToast('£' + num(p) + ' withdrawal requested · arrives ' + (pp ? 'within minutes' : 'in 1–2 working days'));
  });
})();
