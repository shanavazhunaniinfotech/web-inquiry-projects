/* Social Tap: brand content waiting for approval. One list for Overview, Content library, My collaborations and Payments,
   so the number is the same on every page and goes down everywhere after an approval (QA B-074).
   Prototype: approved names are kept in localStorage 'st-approved'; "Reset the demo" clears it. */
window.stApprovals = (function () {
  var KEY = 'st-approved', ALL = [{ who: 'Sarah M.', amt: 150, due: 20 }, { who: 'James R.', amt: 180, due: 22 }, { who: 'Aisha K.', amt: 120, due: 18 }];
  function done() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  // changes the brand asked for, and payments put on hold: the same on every page (QA B-233, B-248). Day of the demo: 10 Dec 2026
  var DAY = '10 Dec 2026';
  function get(k) { try { return JSON.parse(localStorage.getItem(k)) || []; } catch (e) { return []; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  function hit(k, who) { return get(k).filter(function (x) { return x.who === who && !x.part; })[0] || null; }
  function change(o) { o.at = DAY; put('st-changes', get('st-changes').concat(o)); paint(); }
  function hold(who, o) { put('st-holds', get('st-holds').filter(function (x) { return x.who !== who; }).concat(o ? { who: who, why: o.why, note: o.note, at: DAY } : [])); }
  function left() { var d = done(); return ALL.filter(function (x) { return d.indexOf(x.who) < 0 && !hit('st-changes', x.who); }); }
  function approve(who) { var d = done(); if (d.indexOf(who) < 0) { d.push(who); try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { /* private mode */ } } }
  function isDone(who) { return done().indexOf(who) > -1; }
  // <b data-appr="n"> and friends: small texts that follow the list
  function paint() {
    var l = left(), n = l.length, names = l.map(function (x) { return x.who; }), sum = l.reduce(function (s, x) { return s + x.amt; }, 0);
    var T = {
      n: n,
      due: n ? 'Next due ' + Math.min.apply(null, l.map(function (x) { return x.due; })) + ' Dec' : 'All done',
      posts: n ? n + (n === 1 ? ' post' : ' posts') + ' to approve' : 'No posts to approve',
      names: n ? (n > 1 ? names.slice(0, -1).join(', ') + ' and ' + names[n - 1] : names[0]) + ' sent content' : 'You have approved everything',
      pays: n ? n + (n === 1 ? ' payment' : ' payments') + ' ready to release' : 'No payments to release',
      sum: '£' + sum.toFixed(2) + ' in total'
    };
    document.querySelectorAll('[data-appr]').forEach(function (el) { el.textContent = T[el.dataset.appr]; });
  }
  paint();
  addEventListener('storage', function (e) { if (e.key === KEY || e.key === null) paint(); });
  addEventListener('pageshow', function (e) { if (e.persisted) location.reload(); });
  // approving pays the person, so it always asks first and shows the amount, as on the collaboration page (QA B-140)
  function ask(who, what, yes) {
    if (hit('st-holds', who)) { if (window.stToast) stToast('This payment is on hold. Remove the hold in Payments first.', 'warn'); return; }
    var x = ALL.filter(function (a) { return a.who === who; })[0], old = document.getElementById('m-appr'); if (old) old.remove();
    var m = document.createElement('div'), f = who.split(' ')[0]; m.className = 'modal'; m.id = 'm-appr'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'aq-t');
    m.innerHTML = '<div class="modal-box"><button class="modal-x" data-close aria-label="Close"><i class="ph-bold ph-x"></i></button><h2 id="aq-t" style="font-size:22px;font-weight:900">Approve and release £' + x.amt.toFixed(2) + '?</h2>'
      + '<p class="muted mt-8" id="aq-p"></p><div class="row-between mt-16" style="padding:14px 16px;border-radius:14px;background:var(--pink-50)"><span>Payment to ' + who + '</span><b class="num" style="font-size:20px">£' + x.amt.toFixed(2) + '</b></div>'
      + '<label class="mt-16" style="display:flex;gap:10px;align-items:flex-start;cursor:pointer"><input type="checkbox" id="aq-ok" style="width:20px;height:20px;flex:none;accent-color:var(--pink)"><span>I agree to the <a class="pk strong" href="../../../index.html" data-toast="Terms and conditions open on the live site">terms and conditions</a>, including 12 months of usage rights and releasing payment to ' + f + '.</span></label>'
      + '<div class="row-between mt-16"><button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" id="aq-go" disabled><i class="ph-bold ph-check"></i>Approve and release</button></div></div>';
    m.querySelector('#aq-p').textContent = what + '. Once approved, ' + f + ' can post it and the money leaves your protected funds. This can\'t be undone.';
    document.body.appendChild(m);
    var ok = m.querySelector('#aq-ok'), go = m.querySelector('#aq-go');
    ok.addEventListener('change', function () { go.disabled = !ok.checked; });
    go.addEventListener('click', function () { if (!ok.checked) return; m.classList.remove('is-on'); yes(); });
    m.offsetWidth; m.classList.add('is-on'); ok.focus({ preventScroll: true });
  }
  return { day: DAY, change: change, changed: function (w) { return isDone(w) ? null : hit('st-changes', w); }, hold: hold, held: function (w) { return isDone(w) ? null : hit('st-holds', w); }, ask: ask, left: left, isDone: isDone, approve: function (w) { approve(w); paint(); } };
})();
