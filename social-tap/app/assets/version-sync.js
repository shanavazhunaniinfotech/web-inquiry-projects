/* Social Tap: a new content version sent from the creator's Library (feedback pop-out) shows everywhere,
   and survives a reload: creator collaboration + list, brand collaboration + list.
   Reads st-fb-state (written by creator/library). Only the Grind & Co. × Sarah M. collaboration is wired in this demo. */
(function () {
  if (window.stCollab) return; // another collaboration is open (QA B-076)
  var s = null; try { s = JSON.parse(localStorage.getItem('st-fb-state') || 'null'); } catch (e) { s = null; }
  var g = s && s.grind; if (!g || !g.sent || !g.hist || !g.hist.length) return;
  var top = g.hist[0], v = top[0], num = v.replace(/\D/g, ''), file = (top[1] || '').replace(/^New version uploaded: /, '');
  var $ = function (q, r) { return (r || document).querySelector(q); }, $$ = function (q, r) { return [].slice.call((r || document).querySelectorAll(q)); };
  var BRAND = /\/brand\//.test(location.pathname), path = location.pathname;
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  if (!BRAND && /\/collaboration\//.test(path)) {
    var head = $$('.page-head .badge, .row .badge').filter(function (b) { return /Revisions requested/.test(b.textContent); })[0];
    if (head) { head.className = 'badge b-blue'; head.style.marginLeft = 'auto'; head.textContent = 'Waiting for approval'; }
    var sub = $('.cd-sub');
    if (sub) {
      var h = $('h3', sub); if (h) h.textContent = 'Instagram Reel · version ' + num;
      var p = $('p.small.muted', sub); if (p) p.textContent = 'Uploaded today' + (file ? ' · ' + file : '') + ' · 1080 × 1920';
      var b = $('.badge', sub); if (b) { b.className = 'badge b-blue mt-8'; b.textContent = 'Waiting for approval'; }
      var q = $('p.small.mt-8', sub); if (q) q.textContent = 'Sent to Grind & Co. with the requested changes. They usually reply within 2 hours.';
      $$('.row .btn', sub).forEach(function (x) { if (/Upload v/.test(x.textContent)) x.textContent = 'Upload another version'; if (/Preview/.test(x.textContent)) x.dataset.toast = 'Playing Reel ' + v; });
    }
    var now = $('.tl-item.now'); if (now && /Revisions requested/.test(now.textContent)) { $('b', now).textContent = 'Version ' + num + ' sent'; $('small', now).textContent = 'Waiting for Grind & Co. to approve'; }
  }
  if (!BRAND && /\/overview\//.test(path)) {
    var pn = $('[data-await-n]'), gb = $('[data-grind-st]');
    if (pn) pn.textContent = 2;
    if (gb) { gb.className = 'badge b-blue mt-8'; gb.textContent = 'Awaiting approval'; }
  }
  if (!BRAND && /\/collaborations\//.test(path)) {
    $$('#cl-rows tr').forEach(function (tr) {
      if (!/Grind/.test(tr.textContent) || !/Discover Our New Menu/.test(tr.textContent)) return;
      var b = $('.badge', tr); if (b) { b.className = 'badge b-blue'; b.textContent = 'Awaiting approval'; }
      tr.dataset.cat = 'active awaiting'; // app.js counts the tabs again
      var a = $$('a.btn', tr).filter(function (x) { return /Submit content/.test(x.textContent); })[0]; if (a) { a.className = 'btn btn-xs btn-ghost'; a.textContent = 'View ' + v; }
    });
  }
  if (BRAND && /\/collaboration\//.test(path)) {
    var st = $('[data-pane="content"] [data-st="reel"]') || $('[data-st="reel"]');
    if (st) {
      $$('[data-st="reel"]').forEach(function (x) { x.className = 'badge b-blue'; x.textContent = 'New · ' + v; });
      var card = st.closest('.stack'), sm = card && $('small.muted', card);
      if (sm) sm.innerHTML = 'Version ' + num + ' with your changes' + (file ? ' · ' + esc(file) : '') + ' · sent today';
      var acts = $('[data-acts="reel"]'); if (acts) acts.style.display = '';
    }
  }
  if (BRAND && /\/collaborations\//.test(path)) {
    $$('tbody tr').forEach(function (tr) {
      if (!/Sarah M\./.test(tr.textContent) || !/Discover Our New Menu/.test(tr.textContent)) return;
      var pr = $('.cl-prog', tr); if (pr && !$('.vs-new', pr)) pr.insertAdjacentHTML('beforeend', '<small class="vs-new pk strong">Version ' + num + ' to review</small>');
    });
  }
})();
