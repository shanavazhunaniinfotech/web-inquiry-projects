/* Social Tap · campaigns started from a conversation (Neil, 15 Dec, 8:13 PM)
   - A brand can start a direct campaign to the creator they're talking to.
   - A creator can draft a campaign on behalf of the brand; the brand edits or accepts it.
   - Both show as campaign cards in the thread, with Accept / Edit / Decline for the other side.
   - Enquiries a brand sent from sign-up ("Send Enquiry" / "Send My Campaign") reach the creator here
     with the brand's profile, so the creator can review it and reply.
   Prototype: brand ↔ creator pages share localStorage. The brand's chat with Sarah M. is the creator's
   chat with Grind & Co. (key "k1"); other chats keep their cards on one side. */
(function () {
  var BRAND = /\/brand\//.test(location.pathname);
  var msgs = document.querySelector('.chat-thread .msgs'); if (!msgs) return;
  var KEY = 'st-msg-camps', EKEY = 'st-enquiries';
  var get = function (k) { try { return JSON.parse(localStorage.getItem(k) || '[]'); } catch (e) { return []; } };
  var put = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var toast = function (t) { if (window.stToast) window.stToast(t); };
  var ME = BRAND ? 'brand' : 'creator';
  var DEL = ['1 Instagram Reel', '1 Reel + 3 Stories', '3 Instagram Stories', '1 TikTok video', '1 TikTok + 1 Reel', 'Photo set (5 photos)'];

  // which conversation is open, as a shared key
  function conv() {
    var c = $('.conv.is-on');
    if (BRAND) { var id = c ? c.dataset.id : 'sarah'; return id === 'sarah' ? 'k1' : 'b-' + id; }
    var k = c ? (c.dataset.k || c.dataset.name) : 'grind'; return k === 'grind' ? 'k1' : 'c-' + k;
  }
  function other() {
    if (BRAND) { var n = $('#t-name'); return n ? n.textContent.trim() : 'the creator'; }
    var m = $('#mg-name'); return m ? m.textContent.trim() : 'the brand';
  }
  var MY_NAME = BRAND ? 'Grind & Co.' : 'Sarah M.';

  // seed: James R. drafted a campaign on Grind & Co.'s behalf (shows on the brand side)
  if (BRAND && !localStorage.getItem('st-msg-camps-seeded')) { localStorage.setItem('st-msg-camps-seeded', '1'); put(KEY, get(KEY).filter(function (c) { return c.id !== 'mc1'; }).concat([{ id: 'mc1', conv: 'b-james', from: 'creator', fromN: 'James R.', title: 'Coffee & Kettlebells Morning', del: '1 Reel + 3 Stories', fee: 140, due: '2027-01-24', brief: 'A 7am workout-then-coffee Reel at your Northern Quarter shop, showing the oat flat white and the new protein bites.', st: 'Waiting', at: '14 Dec, 18:20', v: 1 }])); }

  // ---------- the "start a campaign" button ----------
  var comp = $('.chat-thread .composer');
  var bar = document.createElement('div'); bar.className = 'mc-bar';
  bar.innerHTML = '<button type="button" class="btn btn-sm btn-soft" data-mc-new><i class="ph-bold ph-megaphone-simple"></i><span>' + (BRAND ? 'Start a campaign with them' : 'Propose a campaign for this brand') + '</span></button><small>' + (BRAND ? 'A direct campaign just for this creator. They accept, edit or decline it here.' : 'Draft it on the brand\'s behalf. They edit or accept it, then it goes live.') + '</small>';
  comp.parentNode.insertBefore(bar, comp);

  // ---------- render cards for the open conversation ----------
  function card(c) {
    var last = c.last || c.from, mine = last === ME, waitingOnMe = (c.st === 'Waiting' || c.st === 'Changes proposed') && !mine, own = c.from === ME;
    var who = c.from === 'brand' ? (own ? 'You' : c.fromN) + ' started a direct campaign' : (own ? 'Your proposal' : c.fromN.split(' ')[0] + '\'s proposal') + (c.from === 'creator' ? ' for ' + (BRAND ? 'you' : other()) : '');
    if (c.last && c.last !== c.from) who += ' · edited by ' + (c.last === ME ? 'you' : c.lastN);
    var badge = { Waiting: ['b-amber', mine ? 'Waiting for ' + other() : 'Needs your answer'], 'Changes proposed': ['b-blue', mine ? 'Changes sent to ' + other() : 'Changes to review'], Accepted: ['b-green', BRAND ? 'Accepted · live in Campaigns' : 'Accepted'], Declined: ['b-red', 'Declined'], 'Blocked: fix needed': ['b-red', 'Blocked: fix needed'] }[c.st];
    var d = new Date(c.due); var due = isNaN(d) ? c.due : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    return '<div class="mc-card' + (mine ? ' is-mine' : '') + '" data-mc="' + c.id + '">'
      + '<div class="mc-top"><span class="mc-ic"><i class="ph-duotone ph-megaphone-simple"></i></span><div><small>' + esc(who) + (c.v > 1 ? ' · version ' + c.v : '') + '</small><b>' + esc(c.title) + '</b></div><span class="badge ' + badge[0] + '">' + esc(badge[1]) + '</span></div>'
      + '<div class="mc-kv"><span><i class="ph-bold ph-film-strip"></i>' + esc(c.del) + '</span><span><i class="ph-bold ph-currency-gbp"></i>£' + esc(c.fee) + ' to the creator</span><span><i class="ph-bold ph-calendar-blank"></i>Due ' + esc(due) + '</span></div>'
      + '<p>' + esc(c.brief) + '</p>'
      + (c.block ? '<p class="mc-block"><i class="ph-fill ph-shield-warning"></i>' + esc(c.block) + '</p>' : '')
      + (waitingOnMe ? '<div class="mc-act"><button type="button" class="btn btn-sm btn-primary" data-mc-ok><i class="ph-bold ph-check"></i>Accept</button><button type="button" class="btn btn-sm btn-ghost" data-mc-edit><i class="ph-bold ph-pencil-simple"></i>Edit</button><button type="button" class="btn btn-sm btn-ghost" data-mc-no><i class="ph-bold ph-x"></i>Decline</button></div>'
        : (mine && (c.st === 'Waiting' || c.st === 'Changes proposed' || c.st === 'Blocked: fix needed') ? '<div class="mc-act"><button type="button" class="btn btn-sm btn-ghost" data-mc-edit><i class="ph-bold ph-pencil-simple"></i>Edit</button><button type="button" class="btn btn-sm btn-ghost" data-mc-no><i class="ph-bold ph-arrow-u-up-left"></i>Withdraw</button></div>' : ''))
      + '<time>' + esc(c.at) + '</time></div>';
  }
  function enquiryCard(q) {
    return '<div class="mc-card mc-enq" data-enq="' + q.id + '"><div class="mc-top"><span class="logo-mark" style="width:40px;height:40px;font-size:9px;background:#4A2C1D">GRIND<br>&amp; CO.</span><div><small>' + (q.camp ? 'Grind &amp; Co. sent you their campaign' : 'New enquiry from Grind &amp; Co.') + '</small><b>' + (q.camp ? esc(q.camp.title) : 'Grind &amp; Co. would like to work with you') + '</b></div><span class="badge b-pink no-dot">' + (q.camp ? 'Campaign' : 'Enquiry') + '</span></div>'
      + '<p>Independent coffee shop in the Northern Quarter, Manchester. Wants local people to try the new winter menu and share it.' + (q.camp ? ' Offer: <b>' + esc(q.camp.reward) + '</b> per creator.' : '') + '</p>'
      + '<div class="mc-kv"><span><i class="ph-bold ph-map-pin"></i>Manchester M4</span><span><i class="ph-bold ph-coffee"></i>Coffee shop</span><span><i class="ph-bold ph-seal-check"></i>Business checked by AI</span></div>'
      + '<div class="mc-act"><button type="button" class="btn btn-sm btn-ghost" data-enq-prof><i class="ph-bold ph-storefront"></i>View brand profile</button><button type="button" class="btn btn-sm btn-primary" data-enq-reply><i class="ph-bold ph-chat-circle-dots"></i>Reply</button></div><time>' + esc(q.at) + '</time></div>';
  }
  function paint() {
    $$('.mc-card', msgs).forEach(function (x) { x.remove(); });
    var k = conv();
    if (!BRAND && k === 'k1') get(EKEY).filter(function (q) { return q.to === 'sarah'; }).forEach(function (q) { msgs.insertAdjacentHTML('beforeend', enquiryCard(q)); });
    get(KEY).filter(function (c) { return c.conv === k; }).forEach(function (c) { msgs.insertAdjacentHTML('beforeend', card(c)); });
    msgs.scrollTop = 1e6;
  }
  document.addEventListener('click', function (e) { if (e.target.closest('.conv')) setTimeout(paint, 30); });
  addEventListener('storage', function (e) { if (e.key === KEY || e.key === EKEY) paint(); });

  // ---------- the form (new or edit) ----------
  function form(c) {
    var old = $('#m-mc'); if (old) old.remove();
    var m = document.createElement('div'); m.className = 'modal'; m.id = 'm-mc'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'mc-h');
    var NOW = BRAND ? Date.now() : +window.stCollabs.today + 432e5, dueDef = new Date(NOW + 21 * 864e5).toISOString().slice(0, 10);
    m.innerHTML = '<div class="modal-box"><button class="modal-x" data-close aria-label="Close"><i class="ph-bold ph-x"></i></button>'
      + '<h2 id="mc-h" style="font-size:22px;font-weight:900">' + (c ? 'Edit the campaign' : BRAND ? 'Start a campaign with ' + esc(other()) : 'Propose a campaign for ' + esc(other())) + '</h2>'
      + '<p class="muted mt-8">' + (c ? 'Your changes go back to ' + esc(other()) + ' to accept.' : BRAND ? 'Only ' + esc(other()) + ' sees it. Money is held safely by Social Tap once they accept.' : esc(other()) + ' sees it as a draft from you. They can edit it, accept it (it goes live and is paid through Social Tap) or decline it.') + '</p>'
      + '<div class="field mt-16"><label for="mc-t">Campaign name</label><input id="mc-t" class="input" maxlength="60" value="' + esc(c ? c.title : '') + '" placeholder="e.g. Winter Menu Taste Test"></div>'
      + '<div class="grid g-2 mt-12" style="gap:12px"><div class="field"><label for="mc-d">What you\'ll ' + (BRAND ? 'get' : 'make') + '</label><select id="mc-d" class="select">' + DEL.map(function (d) { return '<option' + (c && c.del === d ? ' selected' : '') + '>' + d + '</option>'; }).join('') + '</select></div>'
      + '<div class="field"><label for="mc-f">Fee to the creator (£)</label><input id="mc-f" class="input" inputmode="numeric" value="' + esc(c ? c.fee : '') + '" placeholder="e.g. 150"></div></div>'
      + '<div class="field mt-12"><label for="mc-due">Content due</label><input id="mc-due" class="input" type="date" value="' + esc(c ? c.due : dueDef) + '"></div>'
      + '<div class="field mt-12"><label for="mc-b">Brief</label><textarea id="mc-b" class="textarea" maxlength="600" placeholder="What should the content show, and what\'s the key message?">' + esc(c ? c.brief : '') + '</textarea></div>'
      + '<p class="mc-err" role="alert"></p><div class="row-between mt-16"><button class="btn btn-ghost" data-close>Cancel</button><button class="btn btn-primary" data-mc-save><i class="ph-bold ph-paper-plane-tilt"></i>' + (c ? 'Send changes' : 'Send to ' + esc(other())) + '</button></div></div>';
    document.body.appendChild(m); m.classList.add('is-on'); $('#mc-t', m).focus();
    if (window.stUkDate) window.stUkDate($('#mc-due', m)); // creator page: 20 Dec 2026, not month first (QA C-128)
    $('[data-mc-save]', m).addEventListener('click', function () {
      var fv = $('#mc-f', m).value.replace(/[£,\s]/g, ''), t = $('#mc-t', m).value.trim(), f = /^\d+$/.test(fv) ? parseInt(fv, 10) : NaN, due = $('#mc-due', m).value, b = $('#mc-b', m).value.trim(), err = $('.mc-err', m);
      if (!BRAND) { // every mistake at once, in red under its own field (QA C-129)
        $$('.field-err', m).forEach(function (x) { x.remove(); }); $$('[aria-invalid]', m).forEach(function (x) { x.removeAttribute('aria-invalid'); }); err.textContent = '';
        var l = [];
        if (t.length < 3) l.push(['#mc-t', 'Give the campaign a name.']);
        if (/^\d+\.\d*$/.test(fv)) l.push(['#mc-f', 'Enter the fee in whole pounds, e.g. 150.']); else if (!(f >= 10) || f > 10000) l.push(['#mc-f', 'Enter a fee between £10 and £10,000.']);
        if (!due || due < new Date(NOW).toISOString().slice(0, 10)) l.push(['#mc-due', 'Pick a due date from today on.']);
        if (b.length < 15) l.push(['#mc-b', 'Write a short brief (at least 15 characters).']);
        l.forEach(function (x) { var el = $(x[0], m), s = document.createElement('span'); s.className = 'field-err'; s.id = el.id + '-err'; s.setAttribute('role', 'alert'); s.textContent = x[1]; el.closest('.field').appendChild(s); el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', s.id); el.addEventListener('input', function () { s.remove(); el.removeAttribute('aria-invalid'); }, { once: true }); });
        if (l.length) { $(l[0][0], m).focus(); return; }
      }
      if (t.length < 3) { err.textContent = 'Give the campaign a name.'; return; }
      if (/^\d+\.\d*$/.test(fv)) { err.textContent = 'Enter the fee in whole pounds, e.g. 150.'; return; }
      if (!(f >= 10) || f > 10000) { err.textContent = 'Enter a fee between £10 and £10,000.'; return; }
      if (BRAND && (!due || new Date(due) < new Date(new Date().toDateString()))) { err.textContent = 'Pick a due date from today on.'; return; }
      if (b.length < 15) { err.textContent = 'Write a short brief (at least 15 characters).'; return; }
      var probs = window.stCampaignCheck ? window.stCampaignCheck(t + '\n' + b) : [];
      if (probs.length) { err.innerHTML = '<b>Blocked: fix needed.</b> ' + probs.map(function (p) { return esc(p.rule) + ': "' + esc(p.quote) + '". ' + esc(p.fix); }).join(' '); return; }
      var l = get(KEY), now = new Date().toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
      if (c) { var x = l.find(function (y) { return y.id === c.id; }), wasMine = (x.last || x.from) === ME; Object.assign(x, { title: t, del: $('#mc-d', m).value, fee: f, due: due, brief: b, at: now, v: (x.v || 1) + 1, last: ME, lastN: MY_NAME, st: wasMine ? 'Waiting' : 'Changes proposed', block: '' }); }
      else l.push({ id: 'mc' + Date.now(), conv: conv(), from: ME, fromN: MY_NAME, title: t, del: $('#mc-d', m).value, fee: f, due: due, brief: b, st: 'Waiting', at: now, v: 1 });
      put(KEY, l); m.classList.remove('is-on'); paint();
      toast((c ? 'Changes sent to ' : 'Campaign sent to ') + other().replace(/\.$/, '') + (c ? '' : '. They can accept, edit or decline it'));
    });
  }

  // ---------- actions ----------
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-mc-new]')) return form(null);
    var el = e.target.closest('[data-mc]');
    if (el) {
      var l = get(KEY), c = l.find(function (y) { return y.id === el.dataset.mc; }); if (!c) return;
      if (e.target.closest('[data-mc-edit]')) return form(c);
      if (e.target.closest('[data-mc-ok]')) {
        c.st = 'Accepted'; put(KEY, l); paint();
        var cl = get('st-direct-camps').filter(function (y) { return y.id !== c.id; }); cl.unshift({ id: c.id, title: c.title, creator: BRAND ? other() : MY_NAME, fee: c.fee, del: c.del, due: c.due }); put('st-direct-camps', cl.slice(0, 10));
        toast(BRAND ? '"' + c.title + '" accepted. It\'s live in Campaigns and Collaborations, and £' + c.fee + ' is held safely until you approve the content' : 'Accepted. "' + c.title + '" is now in Your brand work');
        return;
      }
      if (e.target.closest('[data-mc-no]')) {
        var withdraw = (c.last || c.from) === ME; c.st = 'Declined'; if (withdraw) c.block = 'Withdrawn by ' + (BRAND ? 'Grind & Co.' : 'Sarah M.'); put(KEY, l); paint();
        toast(withdraw ? 'Campaign withdrawn' : 'Declined. ' + other().replace(/\.$/, '') + ' has been told');
        return;
      }
    }
    var q = e.target.closest('[data-enq]');
    if (q) {
      if (e.target.closest('[data-enq-reply]')) { var inp = $('.chat-thread .composer input'); inp.value = 'Hi Grind & Co., thanks for getting in touch! What would you like me to create, and when do you need it?'; inp.focus(); }
      if (e.target.closest('[data-enq-prof]')) { var own = !BRAND && $('#mg-info [data-bprof]'); if (own) own.click(); else brandProfile(); }
    }
  });
  function brandProfile() {
    var old = $('#m-bprof'); if (old) old.remove();
    var m = document.createElement('div'); m.className = 'modal'; m.id = 'm-bprof'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'Grind & Co. brand profile');
    m.innerHTML = '<div class="modal-box mc-bprof"><button class="modal-x" data-close aria-label="Close"><i class="ph-bold ph-x"></i></button>'
      + '<div class="mc-bp-cover"><img src="../../../img/post12.jpg" alt=""></div><div class="mc-bp-top"><span class="logo-mark" style="width:72px;height:72px;font-size:16px;background:#4A2C1D">GRIND<br>&amp; CO.</span><div><h2>Grind &amp; Co. <i class="ph-fill ph-seal-check pk"></i></h2><p class="small muted">Coffee shop · Northern Quarter, Manchester · on Social Tap since Sep 2026</p></div></div>'
      + '<p>Independent coffee shop roasting in small batches. Known for latte art, a cosy space and seasonal menus. Wants honest, local content that gets people through the door.</p>'
      + '<div class="mc-bp-grid"><div><small>Looking for</small><b>Food, coffee and lifestyle creators near Manchester</b></div><div><small>Usually pays</small><b>£60–£150 per creator</b></div><div><small>Values</small><b>Local · Friendly · Quality</b></div><div><small>Past collaborations</small><b>12, rated 4.9 by creators</b></div></div>'
      + '<p class="lbl">Recent campaigns</p><div class="grid g-3 keep-2 mt-8" style="gap:8px">' + ['post12', 'post2', 'post6'].map(function (p) { return '<div class="thumb sq"><img src="../../../img/' + p + '.jpg" alt="" loading="lazy"></div>'; }).join('') + '</div>'
      + '<div class="row-between mt-16"><button class="btn btn-ghost" data-close>Close</button><button class="btn btn-primary" data-close data-enq-reply-now><i class="ph-bold ph-chat-circle-dots"></i>Reply in Messages</button></div></div>';
    document.body.appendChild(m); m.classList.add('is-on');
    $('[data-enq-reply-now]', m).addEventListener('click', function () { var b = $('[data-enq-reply]'); if (b) b.click(); });
  }

  // creator side: an enquiry from sign-up puts Grind & Co. at the top as unread
  if (!BRAND && get(EKEY).some(function (q) { return q.to === 'sarah'; })) {
    var g = $('.conv[data-k="grind"]');
    if (g) { g.classList.add('mc-new-enq'); var tm = $('time', g), q0 = get(EKEY).filter(function (q) { return q.to === 'sarah'; })[0]; if (tm && q0 && q0.at) tm.textContent = q0.at; var s = $('small', g); if (s) s.textContent = get(EKEY).some(function (q) { return q.to === 'sarah' && q.camp; }) ? 'Sent you their campaign' : 'New enquiry: view their profile'; }
  }
  paint();
})();
