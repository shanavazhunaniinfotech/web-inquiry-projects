/* Social Tap: brand content waiting for approval. One list for Overview, Content library, My collaborations and Payments,
   so the number is the same on every page and goes down everywhere after an approval (QA B-074).
   Prototype: approved names are kept in localStorage 'st-approved'; "Reset the demo" clears it. */
window.stApprovals = (function () {
  var KEY = 'st-approved', ALL = [{ who: 'Sarah M.', amt: 150, due: 20 }, { who: 'James R.', amt: 180, due: 22 }, { who: 'Aisha K.', amt: 120, due: 18 }];
  function done() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function left() { var d = done(); return ALL.filter(function (x) { return d.indexOf(x.who) < 0; }); }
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
  return { left: left, isDone: isDone, approve: function (w) { approve(w); paint(); } };
})();
