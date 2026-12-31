/* Social Tap · campaigns agreed in Messages (QA round 2, 16 Dec)
   When either side accepts a campaign card in Messages it is stored in "st-direct-camps"
   ({ id, title, creator, fee, del, due }). This puts it where people look for it:
   brand Campaigns (Live) and brand Collaborations, and, for Sarah M.'s own ones, the creator's "Your brand work".
   Load after app.js and before dispute-lists.js (so the new rows get their Raise dispute button). */
(function () {
  var BRAND = /\/brand\//.test(location.pathname), path = location.pathname;
  var list = []; try { list = JSON.parse(localStorage.getItem('st-direct-camps') || '[]'); } catch (e) { list = []; }
  if (!Array.isArray(list) || !list.length) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var AV = { 'Sarah M.': 'ds-sarah', 'James R.': 'ds-james-r', 'James T.': 'ds-james-t', 'Aisha K.': 'ds-aisha', 'Amy L.': 'ds-amy', 'Chloe B.': 'ds-chloe', 'Daniel F.': 'ds-daniel', 'Matt T.': 'ds-matt' };
  var IMG = ['post6', 'post9', 'post3', 'feed1'];
  function day(d) { var x = new Date(d); return isNaN(x) ? d : x.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); }
  function left(d) { var n = Math.ceil((new Date(d) - (BRAND ? new Date(new Date().toDateString()) : window.stCollabs.today)) / 864e5); return isNaN(n) ? '' : n <= 0 ? 'Due today' : n + (n === 1 ? ' day left' : ' days left'); }
  function bump(sel, by) { var n = $(sel); if (n) n.textContent = (parseInt(n.textContent, 10) || 0) + by; }
  // keep the newest first, one per campaign card
  list = list.filter(function (c, i) { return list.findIndex(function (y) { return y.id === c.id; }) === i; });

  if (BRAND && /\/campaigns\//.test(path)) {
    var host = $('.cp-list'); if (!host) return;
    list.slice().reverse().forEach(function (c, i) {
      var a = document.createElement('article'); a.className = 'card cp-row cp-direct'; a.dataset.cat = 'live';
      a.innerHTML = '<a class="thumb" href="../collaborations/"><img src="../../../img/' + IMG[i % IMG.length] + '.jpg" alt=""></a>'
        + '<div class="cp-title"><h3><a href="../collaborations/">' + esc(c.title) + '</a></h3><p>Direct campaign with ' + esc(c.creator) + ', agreed in Messages.</p>'
        + '<div class="meta"><span class="badge b-green">Live</span><span class="badge b-purple no-dot"><i class="ph-bold ph-chat-circle-dots"></i>From Messages</span><span><i class="ph-bold ph-calendar-blank"></i>Due ' + esc(day(c.due)) + '</span></div></div>'
        + '<div class="cp-stats"><div><small>Applications</small><span class="num">–</span></div><div><small>Collaborations</small><span class="num">1</span></div>'
        + '<div class="cp-prog"><small>Content progress</small><b>0% · 0 of 1</b><div class="bar thin"><span style="--w:0%"></span></div></div><div><small>Spend</small><span class="num">£' + esc(c.fee) + '</span></div></div>'
        + '<div class="cp-acts"><a class="btn btn-sm btn-ghost" href="../collaborations/">View <i class="ph-bold ph-arrow-right"></i></a></div>';
      host.insertBefore(a, host.firstChild);
    });
    bump('[data-tabs="cp"] [data-tab="all"] .n', list.length); bump('[data-tabs="cp"] [data-tab="live"] .n', list.length);
  }

  if (BRAND && /\/collaborations\//.test(path)) {
    var tb = $('.cl-tbl tbody'); if (!tb) return;
    list.slice().reverse().forEach(function (c) {
      var tr = document.createElement('tr'); tr.dataset.cat = 'active'; tr.dataset.href = '../collaboration/?c=direct-' + encodeURIComponent(c.id); tr.className = 'cl-direct';
      tr.innerHTML = '<td>' + (window.stCollabs.person(c.creator) ? '<a class="who" href="../people/?person=' + window.stCollabs.person(c.creator) + '">' : '<a class="who" href="../people/">') + (AV[c.creator] ? '<img class="av" src="../../../img/' + AV[c.creator] + '.jpg" alt="">' : '<span class="av av-txt">' + esc(c.creator.charAt(0)) + '</span>') + '<div><b>' + esc(c.creator) + '</b><small>Agreed in Messages</small></div></a></td>'
        + '<td class="cl-camp"><b>' + esc(c.title) + '</b><span class="tag">Direct campaign</span></td>'
        + '<td><div class="cl-del"><span><i class="ph-bold ph-film-strip"></i>' + esc(c.del) + '</span></div></td>'
        + '<td class="cl-due"><b>' + esc(day(c.due)) + '</b><small>' + esc(left(c.due)) + '</small></td>'
        + '<td><span class="num">£' + esc(c.fee) + '</span></td>'
        + '<td><span class="cl-prot"><i class="ph-fill ph-shield-check"></i>Protected</span></td>'
        + '<td class="cl-prog"><span class="badge b-green">Active</span><small>Waiting for content (0 of 1)</small></td>'
        + '<td><a class="cl-go" href="' + tr.dataset.href + '" aria-label="Open collaboration"><i class="ph-bold ph-caret-right"></i></a></td>';
      tb.insertBefore(tr, tb.firstChild);
    });
    bump('[data-tabs="cl"] [data-tab="all"] .n', list.length); bump('[data-tabs="cl"] [data-tab="active"] .n', list.length);
  }

  if (!BRAND && /\/collaborations\//.test(path)) {
    var mine = list.filter(function (c) { return c.creator === 'Sarah M.'; }), rows = $('#cl-rows'); if (!mine.length || !rows) return;
    mine.slice().reverse().forEach(function (c) {
      var tr = document.createElement('tr'); tr.dataset.cat = 'active'; tr.dataset.href = '../collaboration/?c=direct-' + encodeURIComponent(c.id); tr.className = 'cl-direct';
      var all = Object.keys(window.stCollabs.sentOf('direct-' + c.id)).length >= (parseInt(c.del, 10) || 1); if (all) tr.dataset.cat = 'active awaiting';
      tr.innerHTML = '<td style="padding-left:22px"><div class="who"><span class="logo-mark" style="background:#4A2C1D">GRIND<br>&amp; CO.</span><div><b>Grind &amp; Co.</b><small>' + esc(c.title) + '</small></div></div></td>'
        + '<td><div class="cl-type"><i class="ph-bold ph-chat-circle-dots pk"></i>Direct<br>campaign</div></td>'
        + '<td>' + (all ? '<span class="badge b-blue">Awaiting approval</span>' : '<span class="badge b-pink">Active</span>') + '</td><td class="num">£' + esc((+c.fee || 0).toFixed(2)) + '</td>'
        + '<td>' + esc(day(c.due)) + '<small class="due">' + esc(left(c.due)) + '</small></td><td class="small">' + esc(c.del) + '</td>'
        + '<td><a class="btn btn-xs btn-' + (all ? 'ghost" href="' + tr.dataset.href + '">View details' : 'primary" href="' + tr.dataset.href + '#content">Submit content') + '</a></td>';
      rows.insertBefore(tr, rows.firstChild);
    });
    bump('[data-tabs="cl"] [data-tab="all"] .n', mine.length); bump('[data-tabs="cl"] [data-tab="active"] .n', mine.length);
  }
})();
