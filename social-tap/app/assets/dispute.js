/* Social Tap · Raise dispute on a collaboration (Neil, 15 Dec)
   - "Raise dispute" on every collaboration, brand and creator side. It unlocks only after both sides
     have sent at least 2 messages here; until then it reads "Message them first (n/2)".
   - Once raised, direct messages on this campaign are locked on both sides, with a notice.
     Each side talks to Social Tap instead and can make a proposal; admin accepts or rejects it.
   Prototype: both sides share localStorage, so open the brand and creator pages in the same browser. */
(function () {
  var BRAND = /\/brand\//.test(location.pathname);
  var ME = BRAND ? 'Brand' : 'Creator', C = window.stCollab, THEM = C ? C.first : BRAND ? 'Sarah' : 'Grind & Co.', THEM_SIDE = BRAND ? 'creator' : 'brand';
  // C = the open collaboration when it isn't the demo one (QA B-076): its own messages and dispute, shared with the lists and admin
  var FEE = C ? C.fee : 150, MKEY = C ? 'st-msgs:' + C.key : 'st-collab-msgs', DKEY = C ? 'st-list-disputes' : 'st-collab-dispute';
  var get = function (k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  var put = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var toast = function (t) { if (window.stToast) window.stToast(t); };
  var money = function (n) { return '£' + (Math.round(n * 100) / 100).toLocaleString('en-GB', { minimumFractionDigits: n % 1 ? 2 : 0 }); };
  var now = function () { return new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); };

  var BR = BRAND ? 'Grind & Co.' : THEM;

  // ---- the messages pane: give the creator side a composer too ----
  var pane = $('[data-pane="messages"]');
  if (!pane) return;
  var thread = $('.chat-thread', pane) || pane;
  if (!$('.composer', thread)) {
    thread.classList.add('chat-thread');
    var comp = document.createElement('div');
    comp.className = 'composer mt-16';
    comp.innerHTML = '<input type="text" placeholder="Write a message…" aria-label="Message"><button class="btn btn-primary" data-send aria-label="Send"><i class="ph-bold ph-paper-plane-tilt"></i></button>';
    $('.msgs', thread).after(comp);
    $('input', comp).addEventListener('keydown', function (e) { if (e.key === 'Enter') $('[data-send]', comp).click(); });
  }
  var msgs = $('.msgs', thread);

  // ---- hero button ----
  var bar = $('.co-right') || $('.page-head .actions');
  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'btn btn-ghost st-dispute-btn';
  bar.appendChild(btn);

  var counts = function () { return C ? window.stCollabs.msgs(C.key) : get(MKEY, { brand: 0, creator: 0 }); };
  var n = function () { var c = counts(); return Math.min(2, c.brand, c.creator); };
  var D = function () { return C ? get(DKEY, []).filter(function (x) { return x.key === C.key; })[0] || null : get(DKEY, null); };
  var save = function (d) { if (!C) return put(DKEY, d); d.key = C.key; d.with = C.who; d.camp = C.camp; put(DKEY, get(DKEY, []).filter(function (x) { return x.key !== C.key; }).concat([d])); };
  var open = function () { var d = D(); return d && d.st !== 'Resolved'; };

  function paintBtn() {
    var d = D();
    if (d) { btn.removeAttribute('aria-disabled'); btn.innerHTML = '<i class="ph-bold ph-scales"></i>Dispute ' + d.id + (d.st === 'Resolved' ? ': resolved' : ': open'); btn.removeAttribute('title'); return; }
    var k = n();
    if (k < 2) btn.setAttribute('aria-disabled', 'true'); else btn.removeAttribute('aria-disabled');
    btn.innerHTML = k < 2 ? '<i class="ph-bold ph-lock-simple"></i><span>Raise dispute<small>Message them first (' + k + '/2)</small></span>' : '<i class="ph-bold ph-scales"></i>Raise dispute';
    if (k < 2) btn.title = 'You can raise a dispute once you and ' + THEM + ' have each sent at least 2 messages here. Most problems get sorted that way.'; else btn.removeAttribute('title');
  }

  // count messages sent here; the other side answers (prototype)
  var REPLIES = BRAND
    ? ['Thanks Neil, I\'ll take a look and come back to you today.', 'I hear you. I followed the brief as I understood it, can we talk it through?', 'Okay, noted.']
    : ['Thanks Sarah. We\'ll check and get back to you.', '' + (C ? 'We\'re not happy with the content as it is yet.' : 'We\'re not happy with the Reel as it is. It\'s missing the menu board.'), 'Noted.'];
  window.addEventListener('click', function (e) {
    var s = e.target.closest && e.target.closest('[data-send]');
    if (!s || !thread.contains(s)) return;
    if (open()) { e.preventDefault(); e.stopImmediatePropagation(); toast('Messages are locked while the dispute is open. Message Social Tap instead.'); return; }
    var inp = $('.composer input', thread); if (!inp || !inp.value.trim()) return;
    var c = counts(); c[BRAND ? 'brand' : 'creator']++; put(MKEY, c); paintBtn();
    setTimeout(function () {
      var c2 = counts(), i = c2[THEM_SIDE] % REPLIES.length; c2[THEM_SIDE]++; put(MKEY, c2);
      var m = document.createElement('div'); m.className = 'msg';
      m.innerHTML = '<div class="bub">' + esc(REPLIES[i]) + '<time>' + now() + '</time></div>';
      msgs.appendChild(m); msgs.scrollTop = 1e6; paintBtn();
    }, 1100);
  }, true);

  // ---- modals ----
  function modal(id, title, body, go, goLabel) {
    var old = document.getElementById(id); if (old) old.remove();
    var m = document.createElement('div');
    m.className = 'modal'; m.id = id; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', title);
    m.innerHTML = '<div class="modal-box"><button class="modal-x" data-close aria-label="Close"><i class="ph-bold ph-x"></i></button><h2 style="font-size:22px;font-weight:900">' + title + '</h2>' + body
      + '<p class="st-d-err" role="alert"></p><div class="row-between mt-16"><button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" data-go>' + goLabel + '</button></div></div>';
    document.body.appendChild(m);
    $('[data-go]', m).addEventListener('click', function () { var err = go(m); if (err) { $('.st-d-err', m).textContent = err; return; } m.classList.remove('is-on'); });
    m.classList.add('is-on'); var f = $('select, textarea, input', m); if (f) f.focus();
    return m;
  }
  btn.addEventListener('click', function () {
    var d = D();
    if (d) { var p = $('#st-dpanel'); if (p) p.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    if (n() < 2) { toast(btn.title); return; }
    modal('m-dispute', 'Raise a dispute',
      '<p class="muted mt-8">Social Tap steps in and decides fairly. While it\'s open, you and ' + THEM + ' can\'t message each other on this campaign: you both talk to us instead. The ' + money(FEE) + ' stays on hold until it\'s sorted.</p>'
      + '<div class="field mt-16"><label for="dsp-r">What\'s wrong?</label><select id="dsp-r" class="select"><option value="">Choose one</option>' + (BRAND ? ['Content doesn\'t match the brief', 'Content is late', 'Creator stopped replying', 'Something else'] : ['Brand won\'t approve finished content', 'Brand asked for extra work', 'Payment held for too long', 'Something else']).map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select></div>'
      + '<div class="field mt-12"><label for="dsp-w">What happened?</label><textarea id="dsp-w" class="textarea" placeholder="Short and factual helps us decide faster."></textarea></div>'
      + '<div class="field mt-12"><label for="dsp-o">What would put it right?</label><select id="dsp-o" class="select"><option>Pay the creator in full</option><option>Refund the brand</option><option>Split it 50 / 50</option><option>Something else</option></select></div>',
      function (m) {
        var r = $('#dsp-r', m).value, w = $('#dsp-w', m).value.trim();
        if (!r) return 'Choose what\'s wrong.';
        if (w.length < 10) return 'Say what happened (at least 10 characters).';
        var no = C ? 'D-' + (1051 + get(DKEY, []).length) : 'D-1050';
        save({ id: no, reason: r, by: ME, st: 'New', at: 'Today', as: '', props: [], thread: [[(BRAND ? 'Neil D. (Grind & Co.)' : 'Sarah M.') + ' · raised it', 'them', w + ' Wants: ' + $('#dsp-o', m).value + '.', 'Today, ' + now()]] });
        toast('Dispute ' + no + ' raised. Social Tap will reply within 1 working day'); paint(); return '';
      }, 'Raise dispute');
  });

  // ---- locked state + dispute panel ----
  var notice = document.createElement('div');
  notice.className = 'st-dlock'; notice.setAttribute('role', 'status');
  msgs.before(notice);
  var panel = document.createElement('section');
  panel.className = 'card st-dpanel'; panel.id = 'st-dpanel';
  (document.querySelector('.co-hero') || document.querySelector('.page-head') || bar).after(panel);

  function paint() {
    var d = D(), locked = open();
    paintBtn();
    notice.hidden = !locked;
    notice.innerHTML = '<i class="ph-duotone ph-lock-simple"></i><span><b>Messages are locked.</b> Dispute ' + (d ? d.id : '') + ' is open, so you and ' + THEM + ' can\'t message each other on this campaign until it\'s sorted. Use <b>Message Social Tap</b> instead.</span>';
    $$('.composer input, .composer [data-send]', thread).forEach(function (x) { x.disabled = locked; });
    $$('a[href="../messages/"]').forEach(function (a) { if (/Message (creator|brand)/.test(a.textContent)) { a.classList.toggle('is-locked', locked); a.setAttribute('aria-disabled', String(locked)); } });
    panel.hidden = !d;
    if (!d) return;
    // after Social Tap resolves it, the payment card shows the agreed split instead of "Protected"
    if (d.st === 'Resolved' && d.toC != null) $$('small, .badge').forEach(function (el) {
      if (el.textContent.trim() !== 'Protected' || el.closest('#st-dpanel')) return;
      var b = el.parentElement.querySelector('b');
      if (el.classList.contains('badge')) { el.className = 'badge b-blue'; el.textContent = 'Settled'; return; }
      if (b) b.textContent = money(d.toC);
      el.innerHTML = '<i class="ph-fill ph-scales" style="color:var(--blue,#2563eb)"></i> ' + (BRAND ? 'Paid after dispute ' + d.id + ', ' + money(d.toB) + ' refunded to you' : 'Paid to you after dispute ' + d.id + (d.toB ? ', ' + money(d.toB) + ' back to the brand' : ''));
    });
    if (d.st === 'Resolved' && d.toC != null) settled(d);
    var props = d.props || [];
    panel.innerHTML = '<div class="card-head"><div><h2><i class="ph-duotone ph-scales"></i>Dispute ' + d.id + ': ' + esc(d.reason) + '</h2><p>' + (d.st === 'Resolved' ? 'Social Tap has resolved this dispute. Messages are open again.' : 'Raised by the ' + d.by.toLowerCase() + ' · ' + money(FEE) + ' on hold · Social Tap replies within 1 working day.') + '</p></div><span class="badge ' + (d.st === 'Resolved' ? 'b-green' : 'b-amber') + '">' + esc(d.st) + '</span></div>'
      + (props.length ? '<p class="lbl">Proposals</p><div class="st-dprops">' + props.map(function (p) { return '<div><b>' + (p.from === ME ? 'You' : THEM) + ' proposed ' + money(p.amt) + ' to the creator' + (p.amt < FEE ? ', ' + money(FEE - p.amt) + ' back to the brand' : '') + '</b><small>"' + esc(p.note) + '" · ' + esc(p.at) + '</small><span class="badge ' + (p.st === 'Accepted' ? 'b-green' : p.st === 'Rejected' ? 'b-red' : 'b-blue') + '">' + (p.st === 'Open' ? 'Waiting for Social Tap' : p.st) + '</span></div>'; }).join('') + '</div>' : '')
      + ((d.thread || []).length > 1 ? '<p class="lbl mt-12">From Social Tap</p><div class="st-dprops">' + d.thread.filter(function (t) { return t[1] === 'me'; }).map(function (t) { return '<div><b>' + esc(t[0].replace(/ → .*/, '')) + '</b><small>' + esc(t[2]) + ' · ' + esc(t[3]) + '</small></div>'; }).join('') + '</div>' : '')
      + (d.st === 'Resolved' ? '' : '<div class="row wrap mt-16"><button class="btn btn-primary btn-sm" data-dp="prop"><i class="ph-bold ph-hand-coins"></i>Make a proposal</button><button class="btn btn-ghost btn-sm" data-dp="msg"><i class="ph-bold ph-chat-circle-dots"></i>Message Social Tap</button></div>');
  }
  panel.addEventListener('click', function (e) {
    var b = e.target.closest('[data-dp]'); if (!b) return;
    if (b.dataset.dp === 'prop') modal('m-dprop', 'Make a proposal',
      '<p class="muted mt-8">Suggest how the ' + money(FEE) + ' should be split. It goes to Social Tap, who accept or reject it. ' + THEM + ' is told either way.</p>'
      + '<div class="field mt-16"><label for="dp-a">To ' + esc(BRAND ? THEM : 'Sarah') + ' (the creator), in £</label><input id="dp-a" class="input" inputmode="decimal" placeholder="e.g. 100"><span class="hint" id="dp-b">The rest goes back to ' + esc(BR) + '.</span></div>'
      + '<div class="field mt-12"><label for="dp-n">Why is this fair?</label><textarea id="dp-n" class="textarea" placeholder="One or two sentences."></textarea></div>',
      function (m) {
        var a = parseFloat($('#dp-a', m).value), note = $('#dp-n', m).value.trim();
        if (!(a >= 0) || a > FEE) return 'Enter an amount between £0 and ' + money(FEE) + '.';
        if (note.length < 5) return 'Say briefly why it\'s fair.';
        var d = D(); d.props = (d.props || []).concat([{ id: 'pc' + Date.now(), from: ME, amt: Math.round(a * 100) / 100, note: note, st: 'Open', at: 'Today, ' + now() }]); if (d.st === 'Pending reply') d.st = 'Response needed'; save(d);
        toast('Proposal sent to Social Tap'); paint(); return '';
      }, 'Send proposal');
    if (b.dataset.dp === 'msg') modal('m-dmsg', 'Message Social Tap',
      '<p class="muted mt-8">Only the Social Tap team sees this, not ' + THEM + '.</p><div class="field mt-16"><label for="dm-t">Your message</label><textarea id="dm-t" class="textarea" placeholder="e.g. Here\'s the link to the posted Reel."></textarea></div>',
      function (m) {
        var t = $('#dm-t', m).value.trim(); if (!t) return 'Write a message first.';
        var d = D(); d.thread = (d.thread || []).concat([[(BRAND ? 'Neil D. (Grind & Co.)' : 'Sarah M.'), 'them', t, 'Today, ' + now()]]); if (d.st === 'Pending reply') d.st = 'Response needed'; save(d);
        toast('Sent to Social Tap'); paint(); return '';
      }, 'Send');
  });
  document.addEventListener('input', function (e) { if (e.target.id === 'dp-a') { var v = parseFloat(e.target.value), h = $('#dp-b'); h.textContent = v >= 0 && v <= FEE ? money(Math.round((FEE - v) * 100) / 100) + ' goes back to ' + BR + '.' : 'Between £0 and ' + money(FEE) + '.'; } });
  document.addEventListener('click', function (e) { var a = e.target.closest('a.is-locked'); if (a) { e.preventDefault(); toast('Messages with ' + THEM + ' are locked while the dispute is open. Message Social Tap instead.'); } }, true);
  // QA round 2: the Payments tab (brand) and the payment cards (creator) show the split, not "held / pending"
  function settled(d) {
    var to = money(d.toC), back = money(d.toB || 0), who = BRAND ? THEM : 'you';
    $$('[data-pay-card]').forEach(function (c) {
      if (c.dataset.settled === d.id) return; c.dataset.settled = d.id;
      var h = $('.card-head h2', c); if (h) h.innerHTML = '<i class="ph-duotone ph-scales"></i>' + (BRAND ? 'Payment · settled' : 'Payment settled');
      var bd = $('.card-head .badge', c); if (bd) { bd.className = 'badge b-blue no-dot'; bd.textContent = 'Settled by Social Tap'; }
      var vals = $$('.co-big', c);
      if (vals.length === 3) {
        vals[1].previousElementSibling.textContent = 'Paid to ' + THEM; vals[1].textContent = to;
        vals[2].previousElementSibling.textContent = 'Refunded to you'; vals[2].textContent = back;
      } else { var sv = $('.stat-val', c); if (sv) sv.textContent = to; }
      var bar = $('.bar > span', c); if (bar) bar.style.setProperty('--w', '100%');
      $$('small.muted, p.muted', c).forEach(function (m) { if (/Released (automatically|when)|Held safely/.test(m.textContent)) m.textContent = BRAND ? 'Dispute ' + d.id + ' resolved: ' + to + ' paid to ' + THEM + ', ' + back + ' refunded to you. Refunds reach your card in 3 to 5 working days.' : 'Dispute ' + d.id + ' resolved: ' + to + ' paid to you' + (d.toB ? ', ' + back + ' went back to the brand' : '') + '.'; });
      $$('.cd-steps > div', c).forEach(function (x) { x.className = 'on'; });
      $$('.li', c).forEach(function (li) {
        var b = $('.li-main b', li), sm = $('.li-main small', li), badge = $('.badge', li), num = $('.num', li); if (!b) return;
        if (/^Release to/.test(b.textContent)) { b.textContent = 'Paid to ' + THEM + ' after dispute ' + d.id; if (sm) sm.textContent = 'Today'; if (badge) badge.outerHTML = '<span class="num">' + to + '</span>'; li.insertAdjacentHTML('afterend', '<div class="li"><div class="li-ic"><i class="ph-duotone ph-arrow-u-up-left"></i></div><div class="li-main"><b>Refunded to you</b><small>Today · back to Visa ending 4242</small></div><span class="num">' + back + '</span></div>'); }
        if (/^Funds protected/.test(b.textContent) && sm) sm.textContent += ' · settled ' + d.id;
      });
    });
    // nothing left to release once Social Tap has paid it out
    $$('button, a.btn').forEach(function (x) { if (/^\s*Release payment\s*$/.test(x.textContent) && !x.dataset.settled) { x.dataset.settled = '1'; x.disabled = true; x.setAttribute('data-toast', 'Settled by Social Tap after the dispute'); x.innerHTML = '<i class="ph-bold ph-scales"></i>Settled by Social Tap'; } });
    $$('[data-pane="payments"] .tl-item').forEach(function (t) { t.classList.add('done'); t.classList.toggle('now', false); });
    // Overview "Protected funds" (brand) and the payout breakdown (creator) follow the outcome too
    var fu = $('[data-funds]');
    if (fu) { var fb = $('.badge', fu); if (fb) { fb.className = 'badge b-blue no-dot mt-8'; fb.innerHTML = '<i class="ph-fill ph-scales"></i>Settled'; } var fp = $('p', fu); if (fp) fp.textContent = 'Settled by Social Tap after dispute ' + d.id + ': ' + to + ' paid to ' + THEM + ', ' + back + ' refunded to you.'; $('small', fu).textContent = 'Funds'; }
    var fee = $('[data-pay-fee]');
    if (fee && !$('[data-pay-split]')) { var mm = $('.li-main', fee); mm.innerHTML = '<b>Collaboration fee</b><small>Agreed price</small>'; fee.insertAdjacentHTML('afterend', '<div class="li" data-pay-split><div class="li-main"><b>Settled after dispute ' + d.id + '</b><small>' + back + ' went back to the brand</small></div><span class="num">−' + back.replace(/^£(\d+)$/, '£$1.00') + '</span></div>'); }
    var get = $('[data-pay-get] .num'); if (get) get.textContent = to.replace(/^£(\d+)$/, '£$1.00');
    void who;
  }
  window.addEventListener('storage', function (e) { if (e.key === DKEY || e.key === MKEY) paint(); });
  paint();
  // arrived from "Raise dispute" on a campaign list
  if (/[?&]dispute=1/.test(location.search)) setTimeout(function () { if (D()) { panel.scrollIntoView({ block: 'center' }); toast(D().st === 'Resolved' ? 'Dispute ' + D().id + ' is already resolved. The outcome is shown below' : 'Dispute ' + D().id + ' is already open. Social Tap replies within 1 working day'); } else if (n() >= 2) btn.click(); else { btn.scrollIntoView({ block: 'center' }); toast('Send ' + THEM + ' a couple of messages first. You can raise a dispute once you\'ve each sent 2.'); } }, 300);
})();
