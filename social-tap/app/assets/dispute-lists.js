/* Social Tap · "Raise dispute" on every campaign (Neil, 15 Dec)
   Brand: Campaigns cards (asks which collaboration it's about) and the Collaborations list.
   Creator: the "Your brand work" list. Same rule as the collaboration page: it unlocks once both
   sides have sent at least 2 messages on that collaboration ("Message them first (n/2)" until then).
   The demo collaboration (Grind & Co. ↔ Sarah M.) uses the live message count and opens the full
   dispute flow on its collaboration page; the others use their prototype message history. */
(function () {
  var BRAND = /\/brand\//.test(location.pathname);
  var get = function (k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  var put = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var toast = function (t) { if (window.stToast) window.stToast(t); };
  var LKEY = 'st-list-disputes';

  // message count for a collaboration (both sides must reach 2)
  function count(key) {
    if (key === 'demo') { var c = get('st-collab-msgs', { brand: 0, creator: 0 }); return Math.min(2, c.brand, c.creator); }
    var KNOWN = { 'Weekend Brunch Buzz|James R.': 2, 'Discover Our New Menu|Lily P.': 2, 'Discover Our New Menu|Aisha K.': 1, 'Weekend Brunch Buzz|Matt T.': 2 };
    if (KNOWN[key] != null) return KNOWN[key];
    // agreed in Messages: both sides have already written to each other
    if (get('st-direct-camps', []).some(function (c) { return key === c.title + '|' + c.creator; })) return 2;
    var h = 0; for (var i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) % 997;
    return [2, 1, 0, 2, 2, 1][h % 6];
  }
  function openDispute(key) {
    if (key === 'demo') { var d = get('st-collab-dispute', null); return d ? d : null; }
    return get(LKEY, []).find(function (x) { return x.key === key; }) || null;
  }
  function label(key) {
    var d = openDispute(key);
    if (d) return { html: '<i class="ph-bold ph-scales"></i>Dispute ' + esc(d.id) + (d.st === 'Resolved' ? ' resolved' : ' open'), dis: false, open: true };
    var n = count(key);
    return n < 2 ? { html: '<i class="ph-bold ph-lock-simple"></i>Message them first (' + n + '/2)', dis: true } : { html: '<i class="ph-bold ph-scales"></i>Raise dispute', dis: false };
  }
  function btn(key, meta) {
    var l = label(key), b = document.createElement('button');
    b.type = 'button'; b.className = 'btn btn-xs btn-ghost dl-btn'; b.innerHTML = l.html; b.disabled = l.dis;
    b.dataset.key = key; b.dataset.with = meta.with; b.dataset.camp = meta.camp;
    if (l.dis) b.title = 'You can raise a dispute once you and ' + meta.with + ' have each sent at least 2 messages about this campaign.';
    return b;
  }
  function refresh() { $$('.dl-btn').forEach(function (b) { if (b.dataset.pick) return; var l = label(b.dataset.key); b.innerHTML = l.html; b.disabled = l.dis; }); }

  // ---- raise modal (for collaborations other than the demo one) ----
  function raise(key, who, camp) {
    var pk = $('#m-dlp'); if (pk) pk.classList.remove('is-on');
    if (key === 'demo') { location.href = '../collaboration/?dispute=1'; return; }
    var d = openDispute(key);
    if (d) { toast('Dispute ' + d.id + ' is ' + (d.st === 'Resolved' ? 'resolved' : 'open') + '. Social Tap replies within 1 working day'); return; }
    var old = $('#m-dl'); if (old) old.remove();
    var m = document.createElement('div'); m.className = 'modal'; m.id = 'm-dl'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'dl-h');
    m.innerHTML = '<div class="modal-box"><button class="modal-x" data-close aria-label="Close"><i class="ph-bold ph-x"></i></button><h2 id="dl-h" style="font-size:22px;font-weight:900">Raise a dispute</h2>'
      + '<p class="muted mt-8">About <b>' + esc(camp) + '</b> with <b>' + esc(who) + '</b>. Social Tap steps in and decides fairly. While it\'s open, you and ' + esc(who) + ' can\'t message each other on this campaign: you both talk to us instead.</p>'
      + '<div class="field mt-16"><label for="dl-r">What\'s wrong?</label><select id="dl-r" class="select"><option value="">Choose one</option>' + (BRAND ? ['Content doesn\'t match the brief', 'Content is late', 'Creator stopped replying', 'Something else'] : ['Brand won\'t approve finished content', 'Brand asked for extra work', 'Payment held for too long', 'Something else']).map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select></div>'
      + '<div class="field mt-12"><label for="dl-w">What happened?</label><textarea id="dl-w" class="textarea" placeholder="Short and factual helps us decide faster."></textarea></div>'
      + '<p class="st-d-err" role="alert"></p><div class="row-between mt-16"><button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" data-dl-go>Raise dispute</button></div></div>';
    document.body.appendChild(m); m.classList.add('is-on'); $('#dl-r', m).focus();
    $('[data-dl-go]', m).addEventListener('click', function () {
      var r = $('#dl-r', m).value, w = $('#dl-w', m).value.trim(), e = $('.st-d-err', m);
      if (!r) { e.textContent = 'Choose what\'s wrong.'; return; }
      if (w.length < 10) { e.textContent = 'Say what happened (at least 10 characters).'; return; }
      var l = get(LKEY, []), id = 'D-' + (1051 + l.length);
      l.push({ id: id, key: key, with: who, camp: camp, by: BRAND ? 'Brand' : 'Creator', reason: r, st: 'New', at: 'Today', props: [], thread: [[(BRAND ? 'Neil D. (Grind & Co.)' : 'Sarah M.') + ' · raised it', 'them', w, 'Today']] });
      put(LKEY, l); m.classList.remove('is-on'); refresh();
      toast('Dispute ' + id + ' raised. Messages with ' + who + ' on this campaign are locked until it\'s sorted');
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.dl-btn'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    if (b.dataset.pick) return pick(b.dataset.camp, b.disabled);
    raise(b.dataset.key, b.dataset.with, b.dataset.camp);
  }, true);
  addEventListener('storage', function (e) { if (e.key === LKEY || e.key === 'st-collab-msgs' || e.key === 'st-collab-dispute') refresh(); });

  // ---- brand Campaigns: which collaboration? ----
    // the same pairs as the brand Collaborations list (one source), plus campaigns agreed in Messages
    var COLLABS = [['Sarah M.', 'Discover Our New Menu'], ['James R.', 'Weekend Brunch Buzz'], ['Aisha K.', 'Discover Our New Menu'], ['Matt T.', 'Weekend Brunch Buzz'], ['Chloe B.', 'Summer Tasting Series'], ['Amy L.', 'Weekend Brunch Buzz'], ['James T.', 'Christmas Gift Cards'], ['Lily P.', 'Discover Our New Menu'], ['Ravi S.', 'Pumpkin Spice Return'], ['Tom H.', 'Oat Milk Swap'], ['Priya N.', 'Christmas Gift Cards'], ['Marcus D.', 'New Year Detox Menu'], ['Ella W.', 'Dog-Friendly Caf\u00e9'], ['Ben C.', 'New Year Detox Menu'], ['Daniel F.', 'Pumpkin Spice Return'], ['Matt T.', 'Sunday Roast Pop-up']];
    get('st-direct-camps', []).forEach(function (c) { COLLABS.push([c.creator, c.title]); });
    var WHO = {}; COLLABS.forEach(function (p) { (WHO[p[1]] = WHO[p[1]] || []).push(p[0]); });
  // one key per collaboration on both sides: campaign + creator (the creator side is always Sarah M. in this demo)
  var keyOf = function (camp, who) { return camp === 'Discover Our New Menu' && (who === 'Sarah M.' || who === 'Grind & Co.') ? 'demo' : (camp + '|' + (BRAND ? who : 'Sarah M.')); };
  function pick(camp, none) {
    var ppl = none ? [] : (WHO[camp] || []);
    var old = $('#m-dlp'); if (old) old.remove();
    var m = document.createElement('div'); m.className = 'modal'; m.id = 'm-dlp'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'dlp-h');
    m.innerHTML = '<div class="modal-box"><button class="modal-x" data-close aria-label="Close"><i class="ph-bold ph-x"></i></button><h2 id="dlp-h" style="font-size:22px;font-weight:900">Which collaboration is it about?</h2><p class="muted mt-8">' + esc(camp) + (ppl.length > 1 ? ' has ' + ppl.length + ' creators. Pick the one the problem is with.' : '') + '</p>'
      + (ppl.length ? '<div class="dl-pick mt-16">' + ppl.map(function (p) { var k = keyOf(camp, p), l = label(k); return '<div><b>' + esc(p) + '</b><small>' + (l.dis ? 'You can raise a dispute after you\'ve each sent 2 messages.' : l.open ? 'Already with Social Tap.' : 'You\'ve both messaged about this campaign.') + '</small><button type="button" class="btn btn-sm ' + (l.dis ? 'btn-ghost' : 'btn-primary') + ' dl-btn" data-key="' + esc(k) + '" data-with="' + esc(p) + '" data-camp="' + esc(camp) + '"' + (l.dis ? ' disabled' : '') + '>' + l.html + '</button></div>'; }).join('') + '</div>'
        : '<p class="mt-16">No creators are working on this campaign yet, so there\'s nothing to dispute.</p>')
      + '<div class="row-between mt-16"><a class="btn btn-ghost" href="../messages/"><i class="ph-bold ph-chat-circle-dots"></i>Go to Messages</a><button class="btn btn-ghost" data-close>Close</button></div></div>';
    document.body.appendChild(m); m.classList.add('is-on');
    $('[data-close]', m).focus();
    m.addEventListener('click', function (e) { if (e.target.closest('.dl-btn')) m.classList.remove('is-on'); });
  }
  if (BRAND && /\/campaigns\//.test(location.pathname)) {
    $$('.cp-row').forEach(function (card) {
      var a = $('h3 a', card), acts = $('.cp-acts', card); if (!a || !acts) return;
      var camp = a.textContent.trim(), st = (($('.meta .badge', card) || {}).textContent || '').trim(), ppl = /Submitted|Draft/.test(st) ? [] : (WHO[camp] || []);
      var b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn-sm btn-ghost dl-btn'; b.dataset.pick = '1'; b.dataset.camp = camp; b.dataset.key = 'pick:' + camp;
      b.innerHTML = '<i class="ph-bold ph-scales"></i>Raise dispute'; b.disabled = !ppl.length; if (!ppl.length) b.title = 'No creators are working on this campaign yet';
      acts.insertBefore(b, acts.firstChild);
    });
  }
  // ---- brand Collaborations list ----
  if (BRAND && /\/collaborations\//.test(location.pathname)) {
    $$('tbody tr[data-href]').forEach(function (tr, i) {
      var who = ($('.who b', tr) || {}).textContent, camp = ($('.cl-camp b', tr) || {}).textContent; if (!who) return;
      who = who.trim(); camp = (camp || '').trim();
      var cell = tr.lastElementChild; cell.classList.add('dl-cell');
      cell.insertBefore(btn(keyOf(camp, who), { with: who, camp: camp }), cell.firstChild);
    });
  }
  // ---- creator "Your brand work" list ----
  if (!BRAND && /\/collaborations\//.test(location.pathname)) {
    $$('tbody tr[data-href]').forEach(function (tr, i) {
      var who = ($('.who b', tr) || {}).textContent, camp = ($('.who small', tr) || {}).textContent; if (!who) return;
      who = who.trim(); camp = (camp || '').trim();
      var cell = tr.lastElementChild; cell.classList.add('dl-cell');
      cell.appendChild(btn(keyOf(camp, who), { with: who, camp: camp }));
    });
  }
})();
