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

  // both sides must have sent 2 messages; the count is the one in Messages (QA B-268)
  function count(key) { var m = window.stCollabs.msgs(key); return Math.min(2, m.brand, m.creator); }
  function anyDispute(key) {
    if (key === 'demo') return get('st-collab-dispute', null);
    return get(LKEY, []).filter(function (x) { return x.key === key; })[0] || null;
  }
  function openDispute(key) { var d = anyDispute(key); return d && d.st !== 'Cancelled' ? d : null; }
  function label(key, pend) {
    if (pend) return { html: '<i class="ph-bold ph-lock-simple"></i><span>Raise dispute<small>Agreement not signed yet</small></span>', dis: true, pend: true };
    var d = openDispute(key);
    if (d) return { html: '<i class="ph-bold ph-scales"></i>' + (d.st === 'Resolved' ? 'Dispute resolved' : 'View dispute'), dis: false, open: d };
    var n = count(key);
    return n < 2 ? { html: '<i class="ph-bold ph-lock-simple"></i><span>Raise dispute<small>Message them first (' + n + '/2)</small></span>', dis: true } : { html: '<i class="ph-bold ph-scales"></i>Raise dispute', dis: false };
  }
  function lock(b, l, who) { if (l.dis) { b.setAttribute('aria-disabled', 'true'); b.title = l.pend ? 'You can raise a dispute once you and ' + who + ' have signed the agreement. Nothing is agreed or paid yet.' : 'You can raise a dispute once you and ' + who + ' have each sent 2 messages about this campaign.'; } else { b.removeAttribute('aria-disabled'); if (l.open) b.title = 'Dispute ' + l.open.id + ': ' + l.open.reason; else b.removeAttribute('title'); } }
  function pending(url) { if (!BRAND) return false; var c = (url.match(/[?&]c=([^&#]+)/) || [0, 'sarah'])[1], o = window.stCollabs.get(c); return !!o && o.stage === 'pending'; }
  function btn(key, meta) {
    var l = label(key, meta.pend), b = document.createElement('button');
    b.type = 'button'; b.className = 'btn btn-xs btn-ghost dl-btn'; b.innerHTML = l.html; lock(b, l, meta.with);
    b.dataset.key = key; b.dataset.with = meta.with; b.dataset.camp = meta.camp; b.dataset.url = meta.url; if (meta.pend) b.dataset.pend = '1';
    return b;
  }
  function refresh() { $$('.dl-btn').forEach(function (b) { if (b.dataset.pick) return; var l = label(b.dataset.key, b.dataset.pend); b.innerHTML = l.html; lock(b, l, b.dataset.with); }); if (cards) cards(); if (chat) chat(); }
  var cards = null, chat = null;

  // raising and following a dispute happen in one place: the collaboration's own page (QA B-271, B-274)
  var goTo = function (url) { location.href = url + (/\?/.test(url) ? '&' : '?') + 'dispute=1'; };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.dl-btn'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    if (b.getAttribute('aria-disabled') === 'true') { toast(b.title); return; }
    if (b.dataset.pick) return pick(b.dataset.camp, b.disabled);
    goTo(b.dataset.url);
  }, true);
  addEventListener('storage', function (e) { if (e.key === LKEY || /^st-msgs:|^st-collab-/.test(e.key || '')) refresh(); });
  addEventListener('pageshow', function (e) { if (e.persisted) refresh(); });

  // ---- brand Campaigns: which collaboration? ----
    // the same people as the brand Collaborations list (one source), plus campaigns agreed in Messages. Each person once:
    // where someone has a signed and an unsigned collaboration on a campaign, the signed one counts (QA B-270)
    var WHO = {};
    (window.stCollabs ? window.stCollabs.all() : []).map(function (o) { return { who: o.who, camp: o.camp, url: o.url, pend: o.stage === 'pending', what: o.del.join(', ') + ' · £' + o.fee }; })
      .concat(get('st-direct-camps', []).map(function (c) { return { who: c.creator, camp: c.title, url: '../collaboration/?c=direct-' + encodeURIComponent(c.id), pend: false, what: c.del + ' · £' + c.fee }; }))
      .forEach(function (o) { var l = WHO[o.camp] = WHO[o.camp] || [], i = l.map(function (x) { return x.who; }).indexOf(o.who); if (i < 0) l.push(o); else if (l[i].pend && !o.pend) l[i] = o; });
  // one key per collaboration on both sides: campaign + creator (the creator side is always Sarah M. in this demo)
  var keyOf = function (camp, who) { return camp === 'Discover Our New Menu' && (who === 'Sarah M.' || who === 'Grind & Co.') ? 'demo' : (camp + '|' + (BRAND ? who : 'Sarah M.')); };
  function pick(camp, none) {
    var ppl = none ? [] : (WHO[camp] || []);
    var old = $('#m-dlp'); if (old) old.remove();
    var m = document.createElement('div'); m.className = 'modal'; m.id = 'm-dlp'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'dlp-h');
    m.innerHTML = '<div class="modal-box"><button class="modal-x" data-close aria-label="Close"><i class="ph-bold ph-x"></i></button><h2 id="dlp-h" style="font-size:22px;font-weight:900">Which collaboration is it about?</h2><p class="muted mt-8">' + esc(camp) + (ppl.length > 1 ? ' has ' + ppl.length + ' creators. Pick the one the problem is with.' : '') + '</p>'
      + (ppl.length ? '<div class="dl-pick mt-16">' + ppl.map(function (o) { var p = o.who, k = keyOf(camp, p), l = label(k, o.pend), d = l.open; return '<div><b>' + esc(p) + (d ? ' <span class="badge ' + (d.st === 'Resolved' ? 'b-green' : 'b-amber') + '">Dispute ' + d.id + '</span>' : '') + '</b><small>' + esc(o.what) + '<br>' + (l.pend ? 'The agreement isn\'t signed yet, so there\'s nothing to dispute.' : l.dis ? 'You can raise a dispute after you\'ve each sent 2 messages.' : d ? (d.st === 'Resolved' ? 'Social Tap has settled this one.' : esc(d.reason) + '. Already with Social Tap.') : 'You\'ve both messaged about this campaign.') + '</small><button type="button" class="btn btn-sm ' + (l.dis || d ? 'btn-ghost' : 'btn-primary') + ' dl-btn" data-key="' + esc(k) + '" data-with="' + esc(p) + '" data-camp="' + esc(camp) + '" data-url="' + esc(o.url) + '"' + (o.pend ? ' data-pend="1"' : '') + '>' + l.html + '</button></div>'; }).join('') + '</div>'
        : '<p class="mt-16">No creators are working on this campaign yet, so there\'s nothing to dispute.</p>')
      + '<div class="row-between mt-16"><a class="btn btn-ghost" href="../messages/"><i class="ph-bold ph-chat-circle-dots"></i>Go to Messages</a><button class="btn btn-ghost" data-close>Close</button></div></div>';
    document.body.appendChild(m); refresh(); m.classList.add('is-on');
    $('[data-close]', m).focus();
    void 0;
  }
  if (BRAND && /\/campaigns\//.test(location.pathname)) {
    $$('.cp-row').forEach(function (card) {
      var a = $('h3 a', card), acts = $('.cp-acts', card); if (!a || !acts) return;
      var camp = a.textContent.trim(), st = (($('.meta .badge', card) || {}).textContent || '').trim(), ppl = /Submitted|Draft/.test(st) ? [] : (WHO[camp] || []);
      var b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn-sm btn-ghost dl-btn'; b.dataset.pick = '1'; b.dataset.camp = camp; b.dataset.key = 'pick:' + camp;
      b.innerHTML = '<i class="ph-bold ph-scales"></i>Raise dispute'; b.disabled = !ppl.length; if (!ppl.length) b.title = 'No creators are working on this campaign yet';
      acts.insertBefore(b, acts.firstChild);
    });
    // the card says it when one of its collaborations is in dispute (QA B-275)
    cards = function () {
      $$('.cp-row .dl-btn[data-pick]').forEach(function (b) {
        var camp = b.dataset.camp, n = b.disabled ? 0 : (WHO[camp] || []).filter(function (o) { var d = !o.pend && openDispute(keyOf(camp, o.who)); return d && d.st !== 'Resolved'; }).length, meta = $('.meta', b.closest('.cp-row')), g = $('.dl-badge', meta);
        b.innerHTML = '<i class="ph-bold ph-scales"></i>' + (n ? (n > 1 ? 'View disputes (' + n + ')' : 'View dispute') : 'Raise dispute');
        if (n && !g) { g = document.createElement('span'); g.className = 'badge b-amber dl-badge'; var f = $('.badge', meta); if (f) f.after(g); else meta.prepend(g); }
        if (g) { g.hidden = !n; g.textContent = n > 1 ? n + ' in dispute' : 'In dispute'; }
      });
    };
    cards();
  }
  // ---- Messages: an open dispute locks the chat on both sides and leads to the dispute (QA B-273) ----
  if (/\/messages\//.test(location.pathname) && $('.chat-thread .msgs')) {
    var th = $('.chat-thread'), box = $('.msgs', th), note = document.createElement('div'); note.className = 'st-dlock ms-dlock'; note.setAttribute('role', 'status'); note.hidden = true; box.before(note);
    var disputeWith = function (name) {
      var d = (BRAND ? name === 'Sarah M.' : name === 'Grind & Co.') ? openDispute('demo') : null;
      if (d && d.st !== 'Resolved') return { d: d, camp: 'Discover Our New Menu', url: '../collaboration/' };
      d = get(LKEY, []).filter(function (x) { return x.with === name && x.st !== 'Resolved' && x.st !== 'Cancelled' && (BRAND || /\|Sarah M\.$/.test(x.key)); })[0];
      return d ? { d: d, camp: d.camp, url: d.url || '../collaborations/' } : null;
    };
    var nameNow = function () { return (($('#t-name') || $('#mg-name')).textContent || '').trim(); };
    chat = function () {
      var who = nameNow(), x = disputeWith(who);
      note.hidden = !x;
      if (x) note.innerHTML = '<i class="ph-duotone ph-lock-simple"></i><span><b>This chat is locked.</b> Dispute ' + esc(x.d.id) + ' on "' + esc(x.camp) + '" is open, so you and ' + esc(who) + ' can\'t message each other until it\'s sorted. <a class="link" href="' + esc(x.url) + (/\?/.test(x.url) ? '&' : '?') + 'dispute=1">View dispute</a></span>';
      $$('.composer input, .composer button', th).forEach(function (el) { el.disabled = !!x; });
      var bar = $('.mc-bar', th); if (bar) bar.hidden = !!x;
      $$('.conv').forEach(function (c) { var n = $('.li-main b', c), y = n && disputeWith(n.textContent.trim()), t = $('.dl-badge', c); if (y && !t) { t = document.createElement('span'); t.className = 'badge b-amber dl-badge'; t.textContent = 'In dispute'; n.after(t); } if (t) t.hidden = !y; });
    };
    document.addEventListener('click', function (e) {
      if (e.target.closest('.conv')) setTimeout(chat, 60);
      // a message sent here counts towards the 2 messages each side needs
      var s = e.target.closest('[data-send]'); if (!s || !th.contains(s)) return;
      var inp = $('.composer input', th), who = nameNow(), camp = ($('#t-camp') || {}).textContent; if (!inp.value.trim()) return;
      setTimeout(function () { if (inp.value.trim()) return; if (BRAND) { if (who === 'Sarah M.') window.stCollabs.bump('demo', 'brand'); else if (camp && camp !== 'Direct message') window.stCollabs.bump(camp + '|' + who, 'brand'); } else { var w = window.stCollabs.work().filter(function (o) { return o.who === who; })[0]; if (w) window.stCollabs.bump(w.id === 'grind' ? 'demo' : w.camp + '|Sarah M.', 'creator'); } }, 0);
    }, true);
    setTimeout(chat, 120);
  }
  // ---- brand Collaborations list ----
  if (BRAND && /\/collaborations\//.test(location.pathname)) {
    $$('tbody tr[data-href]').forEach(function (tr, i) {
      var who = ($('.who b', tr) || {}).textContent, camp = ($('.cl-camp b', tr) || {}).textContent; if (!who) return;
      who = who.trim(); camp = (camp || '').trim();
      var cell = tr.lastElementChild; cell.classList.add('dl-cell');
      cell.insertBefore(btn(keyOf(camp, who), { with: who, camp: camp, url: tr.dataset.href, pend: pending(tr.dataset.href) }), cell.firstChild);
    });
  }
  // ---- creator "Your brand work" list ----
  if (!BRAND && /\/collaborations\//.test(location.pathname)) {
    $$('tbody tr[data-href]').forEach(function (tr, i) {
      var who = ($('.who b', tr) || {}).textContent, camp = ($('.who small', tr) || {}).textContent; if (!who) return;
      who = who.trim(); camp = (camp || '').trim();
      var cell = tr.lastElementChild; cell.classList.add('dl-cell');
      cell.appendChild(btn(keyOf(camp, who), { with: who, camp: camp, url: tr.dataset.href }));
    });
  }
})();
