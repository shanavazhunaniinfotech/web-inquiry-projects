/* Social Tap demo start page (ST1): links for each end user, the end-to-end path and Reset demo.
   Shared demo state: app/assets/st-link.js. */
(function () {
  var K = window.stLink;
  var $ = function (q) { return document.querySelector(q); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function sx() { try { return JSON.parse(localStorage.getItem('st-sx')) || {}; } catch (e) { return {}; } }
  function setAs(id) { var s = sx(); s.crAs = id; try { localStorage.setItem('st-sx', JSON.stringify(s)); } catch (e) { /* private mode */ } }

  // customer links: one tracking link per creator
  var LINKS = [['spring-edit', 'maya', 'Buy from Spring Edit'], ['halo-spring-slots', 'sarah', 'Book at Halo Hair Studio'], ['weekend-brunch', 'aisha', 'Book a brunch table at Grind & Co.']];
  function custLinks() {
    if (!K) return;
    $('#sd-cust').innerHTML = LINKS.map(function (l) {
      return '<li><a href="../' + esc(K.trackPath(l[0], l[1])) + '"><b>' + esc(l[2]) + '</b><small>' + esc(K.CREATORS[l[1]]) + '\'s link · ' + esc(K.trackLabel(l[0], l[1])) + '</small></a></li>';
    }).join('');
  }
  function status() {
    if (!K) { $('#sd-status').textContent = ''; return; }
    var cs = K.camps().filter(function (c) { return !c.seed; }).length, sales = 0;
    try { sales = ((JSON.parse(localStorage.getItem('st-sx')) || {}).extra || []).filter(function (r) { return r.live; }).length; } catch (e) { sales = 0; }
    $('#sd-status').innerHTML = '<i class="ph-bold ph-pulse"></i><span>So far in this browser: <b>' + cs + '</b> campaign' + (cs === 1 ? '' : 's') + ' published and <b>' + sales + '</b> order' + (sales === 1 ? '' : 's') + ' or booking' + (sales === 1 ? '' : 's') + ' made in the demo.</span>';
  }
  custLinks(); status();
  var cur = sx().crAs || 'sarah';
  Array.prototype.forEach.call(document.querySelectorAll('[data-as]'), function (b) { b.setAttribute('aria-pressed', b.dataset.as === cur ? 'true' : 'false'); });

  // step 4: open the newest campaign link a creator has accepted, else Maya's Spring Edit link
  var s4 = $('#sd-step4');
  function step4() {
    if (!K || !s4) return;
    var pick = null;
    K.camps().filter(function (c) { return !c.seed && c.page; }).some(function (c) { var p = (c.people || []).filter(function (x) { return x.st === 'accepted'; })[0]; if (p) { pick = [c.id, p.id]; return true; } return false; });
    pick = pick || ['spring-edit', 'maya'];
    s4.href = '../' + K.trackPath(pick[0], pick[1]);
    s4.title = K.CREATORS[pick[1]] + '\'s link';
  }
  step4();

  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-as]');
    if (a) { setAs(a.dataset.as); location.href = '../app/creator/sales/'; return; }
    if (e.target.closest('[data-admin]')) { try { localStorage.removeItem('st-adm-out'); } catch (er) { /* private mode */ } }
  });
  // Reset asks once: the button turns into a confirm step, and the result shows next to it
  var armed = false, btn = $('#sd-reset'), label = btn.innerHTML;
  function disarm() { armed = false; btn.innerHTML = label; btn.classList.remove('is-armed'); var k = $('#sd-keep'); if (k) k.remove(); }
  btn.addEventListener('click', function () {
    if (!armed) {
      armed = true; btn.classList.add('is-armed'); btn.innerHTML = '<i class="ph-bold ph-warning"></i>Yes, clear everything';
      $('#sd-msg').textContent = 'This clears all campaigns, orders and accounts made in this browser. Click again to confirm.';
      btn.insertAdjacentHTML('afterend', '<button type="button" class="sd-btn" id="sd-keep">Keep my demo</button>');
      $('#sd-keep').addEventListener('click', function () { disarm(); $('#sd-msg').textContent = 'Nothing was cleared.'; btn.focus(); });
      return;
    }
    disarm();
    if (K) K.reset();
    try { localStorage.removeItem('st-adm-out'); } catch (er) { /* private mode */ }
    $('#sd-msg').textContent = 'Demo reset. Everything is back to the start, so you can try it again from step 1.';
    custLinks(); status(); step4();
    $('#sd-msg').scrollIntoView({ block: 'center', behavior: 'smooth' });
  });
})();
