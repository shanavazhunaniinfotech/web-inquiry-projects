/* Social Tap: a new content version sent from the creator's Library (feedback pop-out) shows everywhere,
   and survives a reload: creator collaboration + list, brand collaboration + list.
   Reads st-fb-state (written by creator/library and by "Upload content" on the creator's collaboration page) and st-cr-sent (the other pieces). Only the Grind & Co. × Sarah M. collaboration is wired in this demo. */
(function () {
  if (window.stCollab) return; // another collaboration is open (QA B-076)
  var s = null; try { s = JSON.parse(localStorage.getItem('st-fb-state') || 'null'); } catch (e) { s = null; }
  var g = s && s.grind, sent = null; try { sent = (JSON.parse(localStorage.getItem('st-cr-sent')) || {}).grind; } catch (e) { sent = null; }
  if (!g || !g.sent || !g.hist || !g.hist.length) g = null;
  var BRAND = /\/brand\//.test(location.pathname), path = location.pathname, s3 = !BRAND && sent && sent.s3;
  if (!g && !s3) return;
  var top = g ? g.hist[0] : ['', ''], v = top[0], num = v.replace(/\D/g, ''), file = (top[1] || '').replace(/^New version uploaded: /, '');
  var $ = function (q, r) { return (r || document).querySelector(q); }, $$ = function (q, r) { return [].slice.call((r || document).querySelectorAll(q)); };
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // the creator's own collaboration page: status, progress, pieces, timeline and dates follow what was sent (QA C-111)
  if (!BRAND && /\/collaboration\//.test(path)) {
    var WAIT = function (b, x) { if (b) { b.className = 'badge b-blue' + (x || ''); b.textContent = 'Awaiting approval'; } };
    var row = function (id, name, info) {
      var d = $('[data-del="' + id + '"]'), c = $('[data-sub="' + id + '"]');
      if (d) { WAIT($('.badge', d)); $('small', d).textContent = info; }
      if (c) { $('h3', c).textContent = name; $('p.small.muted', c).textContent = info; WAIT($('.badge', c), ' mt-8'); }
      return c;
    };
    if (g) {
      var c = row('reel', 'Instagram Reel · version ' + num, 'Uploaded today' + (file ? ' · ' + file : ''));
      if (c) {
        $$('[data-note]', c).forEach(function (x) { x.remove(); }); $('[data-said]', c).textContent = 'Sent to Grind & Co. with the changes they asked for.';
        var dur = $('.dur', c); if (dur) { if (g.dur) dur.textContent = Math.floor(g.dur / 60) + ':' + ('0' + g.dur % 60).slice(-2); else dur.remove(); }
        $('[data-up="reel"]', c).textContent = 'Upload another version';
      }
      WAIT($('.cd-hero .badge')); $('.cd-hero .badge').style.marginLeft = 'auto';
      var r = $('[data-rev]'); if (r) r.innerHTML = '<div class="card-head"><h2><i class="ph-duotone ph-hourglass-medium"></i>Version ' + esc(num) + ' sent</h2><small class="muted">Today</small></div><p>Your revised Reel is with Grind &amp; Co. They will approve it or ask for more changes within 7 days.' + (s3 ? ' You have sent everything, so there is nothing to do now.' : ' Story 3 is still to do, by 20 Dec 2026.') + '</p><div class="row wrap mt-16">' + (s3 ? '' : '<button class="btn btn-primary btn-sm" data-open="m-upload" data-up="s3"><i class="ph-bold ph-upload-simple"></i>Upload Story 3</button>') + '<a class="btn btn-ghost btn-sm" href="../messages/?with=grind&amp;name=Grind%20%26%20Co."><i class="ph-bold ph-chat-circle-dots"></i>Message brand</a></div>';
      var now = $('[data-tl="rev"]'); if (now) { now.className = 'tl-item done'; now.insertAdjacentHTML('afterend', '<div class="tl-item now"><span class="tl-dot"><i class="ph-bold ph-upload-simple"></i></span><div><b>Version ' + esc(num) + ' sent</b><small>Waiting for Grind &amp; Co. to approve</small></div><small class="muted">Today</small></div>'); }
      $$('[data-tl="reel-due"], [data-kd="reel"]').forEach(function (x) { x.remove(); });
    }
    if (s3) { var c3 = row('s3', 'Story 3 · Your visit', 'Uploaded today · ' + s3.file); if (c3) { $('.thumb', c3).innerHTML = '<i class="ph-duotone ph-hourglass-medium" style="font-size:34px;color:var(--pink)"></i>'; var acts = $('.row', c3); acts.innerHTML = '<button class="btn btn-sm btn-ghost" data-open="m-upload" data-up="s3">Upload another version</button>'; } var fd = $('[data-tl="final"] small'); if (fd && !g) fd.textContent = 'Revised Reel'; }
    var pr = $('[data-prog-n]'), nw = (g ? 1 : 0) + (s3 ? 1 : 0); if (pr) pr.textContent = nw + ' waiting for approval';
    if (g && s3) { $$('.page-head [data-open="m-upload"], .card-head [data-open="m-upload"], [data-tl="final"]').forEach(function (x) { x.remove(); }); var dd = $('[data-due]'); if (dd) dd.innerHTML = '<small>Brand replies by</small><b>17 Dec 2026</b><br><small>Nothing for you to do</small>'; }
  }
  if (!g) return;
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
      var a = $$('a.btn', tr).filter(function (x) { return /Submit content/.test(x.textContent); })[0]; if (a) { a.className = 'btn btn-xs btn-ghost'; a.textContent = 'View details'; a.setAttribute('href', '../collaboration/'); }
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
