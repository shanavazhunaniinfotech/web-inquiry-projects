/* Social Tap · creator account data shared by the creator pages, kept in this browser only.
   1. window.stCr: profile, photo, connected socials, payout methods, blocked brands, file picker and "are you sure" pop-up (QA, 31 Dec).
   2. The creator balance: one figure on Earnings, Overview and Settings, checked before a withdrawal (QA, 29 Dec).
   Can load before or after app.js. Every key starts with "st-", so Reset demo clears it. */
window.stCr = (function () {
  var IMG = new URL('../../img/', document.currentScript.src).href, DAY = '10 Dec 2026';
  var esc = function (t) { return String(t === undefined || t === null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function get(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v === null || v === undefined ? d : v; } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  var toast = function (m, w) { if (window.stToast) window.stToast(m, w); };
  var now = function () { return DAY + ', ' + new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); };

  // ---------- profile (st-cr-profile): only what the creator changed is stored
  function profile() { var p = get('st-cr-profile', {}); return p && typeof p === 'object' && !Array.isArray(p) ? p : {}; }
  function saveProfile(o) { var p = profile(); Object.keys(o).forEach(function (k) { p[k] = o[k]; }); return set('st-cr-profile', p); }
  function initials(n) { return String(n || 'Sarah M.').split(/\s+/).map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase(); }
  function photo() {
    var p = profile(); if (!p.photo) return IMG + 'ds-sarah.jpg'; if (p.photo !== 'none') return p.photo;
    return 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#FFE3F0"/><text x="50" y="52" text-anchor="middle" dominant-baseline="central" font-family="Archivo,Arial,sans-serif" font-weight="800" font-size="38" fill="#E31276">' + esc(initials(p.name)) + '</text></svg>');
  }
  // the photo and the name are the same in the menu, in the top bar and on the page
  function shell() {
    if (document.body.dataset.role !== 'creator' || (get('st-sx', {}) || {}).crAs && get('st-sx', {}).crAs !== 'sarah') return;
    var u = photo(), n = profile().name;
    document.querySelectorAll('img').forEach(function (i) { if (i.dataset.me !== undefined || /\/ds-sarah\.jpg$/.test(i.getAttribute('src') || '')) { i.dataset.me = ''; if (i.getAttribute('src') !== u) i.src = u; } });
    if (n) document.querySelectorAll('.acct > div > b, .top-acct .top-me > span, .co-hero h1 .pk').forEach(function (e) { var i = e.querySelector('i'); e.textContent = n; if (i) { e.append(' '); e.appendChild(i); } });
  }
  addEventListener('DOMContentLoaded', shell); if (document.readyState !== 'loading') shell();

  // ---------- connected socials (st-cr-social): on, and when they were last read
  var NET = [['instagram', 'Instagram', 'instagram-logo c-ig', '@sarahm_creates', '12.4K followers'], ['tiktok', 'TikTok', 'tiktok-logo c-tt', '@sarahmeats', '8.2K followers'], ['youtube', 'YouTube', 'youtube-logo c-yt', 'Sarah M. Eats', '2.1K subscribers'], ['facebook', 'Facebook', 'facebook-logo c-fb', 'Sarah M.', '0.8K followers'], ['linkedin', 'LinkedIn', 'linkedin-logo c-li', 'Sarah Mitchell', ''], ['pinterest', 'Pinterest', 'pinterest-logo c-pin', 'Sarah M. Eats', '']];
  function socials() {
    var s = get('st-cr-social', {});
    return NET.map(function (n, i) { var x = s[n[0]] || {}; return { id: n[0], name: n[1], ic: n[2], handle: n[3], count: n[4], on: x.on === undefined ? i < 4 : !!x.on, at: x.at || DAY + ', 08:00' }; });
  }
  function setSocial(id, o) { var s = get('st-cr-social', {}); s[id] = Object.assign({}, s[id], o); return set('st-cr-social', s); }

  // ---------- pop-ups: one at a time. ask() is the "are you sure" one
  function modal(id, html, wide) {
    var old = document.getElementById(id); if (old) old.remove();
    var m = document.createElement('div'); m.className = 'modal'; m.id = id; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', id + '-t');
    m.innerHTML = '<div class="modal-box"' + (wide ? ' style="width:min(' + wide + 'px,100%)"' : '') + '><button type="button" class="modal-x" data-close aria-label="Close"><i class="ph-bold ph-x"></i></button>' + html + '</div>';
    document.body.appendChild(m); return m;
  }
  function show(m) {
    var from = document.activeElement;
    document.querySelectorAll('.modal.is-on').forEach(function (x) { x.classList.remove('is-on'); });
    requestAnimationFrame(function () { m.classList.add('is-on'); var f = m.querySelector('[data-first]') || m.querySelector('.input, .select, .textarea') || m.querySelector('.modal-x'); setTimeout(function () { f.focus({ preventScroll: true }); }, 40); });
    new MutationObserver(function (l, o) { if (m.classList.contains('is-on') || !m._was) { m._was = 1; return; } o.disconnect(); setTimeout(function () { if (!document.querySelector('.modal.is-on') && from && from.isConnected) from.focus({ preventScroll: true }); }, 30); }).observe(m, { attributes: true, attributeFilter: ['class'] });
    return m;
  }
  var hide = function (m) { m.classList.remove('is-on'); };
  var H = function (id, t) { return '<h2 id="' + id + '-t" style="font-size:22px;font-weight:900">' + t + '</h2>'; };
  function ask(o, yes) {
    var under = document.querySelector('.modal.is-on');
    var m = modal('m-ask', '<div class="li-ic" style="background:' + (o.soft ? 'var(--pink-50);color:var(--pink)' : 'var(--red-50);color:var(--red)') + ';width:52px;height:52px;font-size:26px"><i class="ph-duotone ph-' + (o.ic || 'warning') + '"></i></div><h2 id="m-ask-t" class="mt-12" style="font-size:22px;font-weight:900">' + o.t + '</h2><p class="muted mt-8">' + o.p + '</p><div class="row wrap mt-16" style="justify-content:flex-end"><button type="button" class="btn btn-ghost" data-close data-first>' + (o.no || 'Cancel') + '</button><button type="button" class="btn ' + (o.soft ? 'btn-primary' : 'btn-danger') + '" data-yes>' + o.y + '</button></div>', 460);
    m.querySelector('[data-yes]').addEventListener('click', function () { hide(m); yes(); });
    show(m);
    if (under) m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('[data-close], [data-yes]')) setTimeout(function () { if (!document.querySelector('.modal.is-on')) under.classList.add('is-on'); }, 0); });
  }
  // red message under a field; no message clears it
  function fieldErr(i, msg) {
    var b = i.closest('.field, .pf-rate') || i.parentNode, e = b.querySelector('.field-err');
    if (!msg) { if (e) e.remove(); i.removeAttribute('aria-invalid'); i.removeAttribute('aria-describedby'); return true; }
    if (!e) { e = document.createElement('span'); e.className = 'field-err'; e.setAttribute('role', 'alert'); b.appendChild(e); }
    e.id = (i.id || 'f' + Math.random().toString(36).slice(2, 7)) + '-err'; e.textContent = msg; i.setAttribute('aria-invalid', 'true'); i.setAttribute('aria-describedby', e.id); return false;
  }

  // ---------- files: the real file window, and a small copy of the picture that fits in this browser
  function pick(accept, cb) {
    var i = document.createElement('input'); i.type = 'file'; i.accept = accept; i.hidden = true; i.dataset.pick = ''; document.body.appendChild(i);
    i.addEventListener('change', function () { var f = i.files[0]; i.remove(); if (f) cb(f); }); i.addEventListener('cancel', function () { i.remove(); }); i.click();
  }
  function draw(src, w, h, W, Hh) { var c = document.createElement('canvas'), k = Math.max(W / w, Hh / h); c.width = W; c.height = Hh; c.getContext('2d').drawImage(src, (W - w * k) / 2, (Hh - h * k) / 2, w * k, h * k); return c.toDataURL('image/jpeg', .82); }
  function picture(f, W, Hh, cb) {
    if (!/^image\/(jpe?g|png|webp|gif|avif)$/.test(f.type)) return toast('That file is not a picture. Choose a JPG, PNG or WebP.', 'warn');
    if (f.size > 15e6) return toast('That file is too big. Choose a picture under 15 MB.', 'warn');
    var u = URL.createObjectURL(f), i = new Image();
    i.onload = function () { var d = draw(i, i.naturalWidth, i.naturalHeight, W, Hh); URL.revokeObjectURL(u); cb(d); };
    i.onerror = function () { URL.revokeObjectURL(u); toast('That file could not be opened. Try another picture.', 'warn'); }; i.src = u;
  }
  function video(f, W, Hh, cb) {   // cb(poster, seconds)
    if (f.size > 500e6) return toast('That file is too big. Choose a video under 500 MB.', 'warn');
    var u = URL.createObjectURL(f), v = document.createElement('video'), done = false; v.muted = true; v.playsInline = true; v.preload = 'auto';
    var bad = function () { if (done) return; done = true; URL.revokeObjectURL(u); toast('That file could not be opened. Try an MP4 or MOV video.', 'warn'); };
    v.onerror = bad; setTimeout(bad, 15000);
    v.onloadeddata = function () { v.currentTime = Math.min(.5, (v.duration || 1) / 2); };
    v.onseeked = function () { if (done) return; done = true; var d = draw(v, v.videoWidth, v.videoHeight, W, Hh), s = Math.round(v.duration) || 0; URL.revokeObjectURL(u); cb(d, s); }; v.src = u;
  }
  var changePhoto = function (after) { pick('image/*', function (f) { picture(f, 320, 320, function (d) { if (!saveProfile({ photo: d })) return toast('That file could not be saved. This browser is out of space.', 'warn'); shell(); toast('Photo updated'); if (after) after(); }); }); };
  var removePhoto = function (after) { ask({ t: 'Remove your photo?', p: 'Brands will see your initials until you add a new one.', y: 'Remove photo', no: 'Keep it' }, function () { saveProfile({ photo: 'none' }); shell(); toast('Photo removed'); if (after) after(); }); };

  // ---------- payout methods (st-cr-payout): the same list and the same default on Settings and Earnings
  var PM0 = { def: 'bank', list: [{ id: 'bank', t: 'bank', l4: '4821', bank: 'Monzo', who: 'Sarah Mitchell' }, { id: 'paypal', t: 'paypal', mail: 's•••••@gmail.com' }] };
  function pay() { var p = get('st-cr-payout', null); return p && Array.isArray(p.list) && p.list.length ? p : JSON.parse(JSON.stringify(PM0)); }
  var label = function (m) { return m.t === 'paypal' ? 'PayPal' : 'Bank account •••• ' + m.l4; };
  var def = function () { var p = pay(); return p.list.filter(function (m) { return m.id === p.def; })[0] || p.list[0]; };
  var pmIc = function (m) { return m.t === 'paypal' ? '<i class="ph-fill ph-paypal-logo" style="color:#003087"></i>' : '<i class="ph-duotone ph-bank"></i>'; };
  function paintPay() {
    var p = pay(), d = def();
    document.querySelectorAll('[data-pm-list]').forEach(function (b) {
      b.innerHTML = p.list.map(function (m) {
        return '<div class="pm-row"><div class="li-ic">' + pmIc(m) + '</div><div class="li-main"><b>' + (m.t === 'paypal' ? 'PayPal' : 'Bank •••• ' + esc(m.l4)) + '</b><small>' + esc(m.t === 'paypal' ? m.mail : m.bank + ' · ' + m.who) + '</small></div><div class="pm-act">' + (m.id === d.id ? '<span class="badge b-pink no-dot">Default</span>' : '<button type="button" class="btn btn-xs btn-ghost" data-pm-def="' + m.id + '">Make default</button>') + '<button type="button" class="dots" data-pm-edit="' + m.id + '" aria-label="Edit ' + esc(label(m)) + '"><i class="ph-bold ph-pencil-simple"></i></button></div></div>';
      }).join('');
    });
    var to = document.querySelector('[data-wd-to]');
    if (to) to.innerHTML = [d].concat(p.list.filter(function (m) { return m !== d; })).map(function (m, i) { return '<button type="button" class="opt opt-sm' + (i ? '' : ' is-on') + '" data-m="' + m.id + '">' + pmIc(m).replace(/ style="[^"]*"/, '') + '<div><b>' + esc(label(m)) + '</b><span style="display:block">' + (m.t === 'paypal' ? '1–2 days · PayPal fees may apply' : '1–2 days · free') + '</span></div></button>'; }).join('');
    var s = (get('st-set-creator', {}) || {})['p-sched'] || '', note = document.querySelector('[data-pay-auto]');
    if (note) note.textContent = /^Only/.test(s) ? 'Automatic payouts are off. Money stays in Available until you withdraw it.' : /^Monthly/.test(s) ? 'Money you don\'t withdraw goes to ' + label(d) + ' automatically on the 1st of each month.' : /^As soon/.test(s) ? 'Money goes to ' + label(d) + ' automatically as soon as it\'s available.' : 'You can withdraw as soon as a brand approves. If you don\'t, the money goes to ' + label(d) + ' automatically 7 days after approval.';
  }
  function payForm(id) {
    var p = pay(), m = p.list.filter(function (x) { return x.id === id; })[0], t = m ? m.t : 'bank', f = function (k, l, a, v) { return '<div class="field"><label for="pm-' + k + '">' + l + '</label><input class="input" id="pm-' + k + '" autocomplete="off" value="' + esc(v || '') + '" ' + a + '></div>'; };
    var b = modal('m-method', H('m-method', m ? 'Edit ' + (t === 'paypal' ? 'PayPal' : 'bank account') : 'Add a payout method') + '<p class="muted mt-8">' + (m ? 'Type the new details. We check them before the next payout.' : 'Choose where your money should go. You can change it at any time.') + '</p>'
      + (m ? '' : '<div class="grid g-2 mt-16" data-single style="gap:10px"><button type="button" class="opt opt-sm is-on" data-t="bank"><i class="ph-duotone ph-bank"></i><b>UK bank account</b></button><button type="button" class="opt opt-sm" data-t="paypal"><i class="ph-fill ph-paypal-logo"></i><b>PayPal</b></button></div>')
      + '<div class="stack mt-16" style="gap:14px" data-for="bank">' + f('who', 'Name on the account', '', m ? m.who : '') + f('bank', 'Bank name', 'placeholder="e.g. Monzo"', m ? m.bank : '') + '<div class="grid g-2" style="gap:14px">' + f('sort', 'Sort code', 'inputmode="numeric" placeholder="00-00-00" maxlength="8"') + f('acc', 'Account number', 'inputmode="numeric" placeholder="8 digits" maxlength="10"') + '</div></div>'
      + '<div class="stack mt-16" data-for="paypal">' + f('mail', 'PayPal email', 'type="email" placeholder="name@example.com"') + '</div>'
      + '<div class="note mt-16"><i class="ph-duotone ph-shield-check"></i>Demo: use made-up details. Only the last 4 digits or a hidden email are kept, in this browser.</div>'
      + '<div class="row wrap mt-16" style="justify-content:flex-end">' + (m && p.list.length > 1 && def().id !== m.id ? '<button type="button" class="btn btn-ghost" data-pm-del style="margin-right:auto;color:var(--red)"><i class="ph-bold ph-trash"></i>Remove</button>' : '') + '<button type="button" class="btn btn-ghost" data-close>Cancel</button><button type="button" class="btn btn-primary" data-ok><i class="ph-bold ph-check"></i>' + (m ? 'Save changes' : 'Add method') + '</button></div>');
    var $ = function (s) { return b.querySelector(s); }, side = function () { b.querySelectorAll('[data-for]').forEach(function (x) { x.style.display = x.dataset.for === t ? '' : 'none'; }); };
    side();
    b.addEventListener('click', function (e) { var o = e.target.closest('[data-t]'); if (o) { t = o.dataset.t; side(); } });
    b.addEventListener('input', function (e) { if (e.target.hasAttribute('aria-invalid')) fieldErr(e.target, ''); if (e.target.id === 'pm-sort') { var d = e.target.value.replace(/\D/g, '').slice(0, 6); if (/^[\d-]*$/.test(e.target.value) && e.inputType !== 'deleteContentBackward') e.target.value = d.replace(/(\d{2})(?=\d)/g, '$1-'); } });
    b.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.matches('.input')) { e.preventDefault(); $('[data-ok]').click(); } });
    if ($('[data-pm-del]')) $('[data-pm-del]').addEventListener('click', function () { hide(b); ask({ t: 'Remove ' + esc(label(m)) + '?', p: 'We won\'t send money there any more. You can add it again later.', y: 'Remove', no: 'Keep it' }, function () { var q = pay(); q.list = q.list.filter(function (x) { return x.id !== id; }); set('st-cr-payout', q); paintPay(); toast('Payout method removed'); }); });
    $('[data-ok]').addEventListener('click', function () {
      var v = function (k) { return $('#pm-' + k).value.trim(); }, dig = function (k) { return v(k).replace(/[\s-]/g, ''); }, bad = [], chk = function (k, ok, msg) { if (!fieldErr($('#pm-' + k), ok ? '' : msg)) bad.push($('#pm-' + k)); };
      if (t === 'bank') { chk('who', /[A-Za-z]{2}/.test(v('who')) && !/\d/.test(v('who')), 'Enter the name on the account.'); chk('bank', v('bank').length > 1, 'Enter the bank name.'); chk('sort', /^\d{6}$/.test(dig('sort')), 'Enter a 6-digit sort code.'); chk('acc', /^\d{8}$/.test(dig('acc')), 'Enter an 8-digit account number.'); }
      else chk('mail', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('mail')), 'Enter a full email address, like name@example.com.');
      if (bad.length) return bad[0].focus();
      var q = pay(), n = t === 'bank' ? { t: t, l4: dig('acc').slice(-4), bank: v('bank'), who: v('who') } : { t: t, mail: v('mail').charAt(0) + '•••••' + v('mail').slice(v('mail').indexOf('@')) };
      n.id = m ? m.id : 'm' + Date.now(); q.list = m ? q.list.map(function (x) { return x.id === m.id ? n : x; }) : q.list.concat(n);
      set('st-cr-payout', q); paintPay(); hide(b); toast(m ? 'Payout details updated' : label(n) + ' added');
    });
    show(b);
  }
  document.addEventListener('click', function (e) {
    var d = e.target.closest('[data-pm-def]'), ed = e.target.closest('[data-pm-edit]');
    if (d) { var p = pay(); p.def = d.dataset.pmDef; set('st-cr-payout', p); paintPay(); toast(label(def()) + ' is now your default'); }
    else if (ed) payForm(ed.dataset.pmEdit);
    else if (e.target.closest('[data-pm-add]')) payForm();
  });
  var css = document.createElement('style');
  css.textContent = '.pm-row{display:flex;align-items:center;gap:12px;padding:14px 0;border-top:1px solid var(--line)}.pm-row:first-child{border-top:0;padding-top:0}.pm-row .li-ic{background:#F5F2F5;color:var(--ink)}.pm-row .li-main{flex:1;min-width:0}.pm-row .li-main b,.pm-row .li-main small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pm-row .li-main b{color:var(--ink);font-size:14.5px}.pm-row .li-main small{color:var(--muted);font-size:12.5px}.pm-act{display:flex;align-items:center;gap:4px;flex:none}'
    + '.er-pays .pm-row{flex-wrap:wrap;row-gap:8px;padding:14px;border:1px solid var(--line);border-radius:14px}.er-pays .pm-row+.pm-row{margin-top:10px}.er-pays .pm-row .li-main{flex:1 1 140px}.er-pays .pm-act{margin-left:auto}@media (max-width:400px){.pm-row{flex-wrap:wrap;row-gap:8px}.pm-row .li-main{flex:1 1 140px}.pm-act{margin-left:auto}}';
  document.head.appendChild(css);
  paintPay();

  return { IMG: IMG, DAY: DAY, esc: esc, get: get, set: set, toast: toast, now: now, profile: profile, saveProfile: saveProfile, photo: photo, shell: shell, socials: socials, setSocial: setSocial,
    modal: modal, show: show, hide: hide, H: H, ask: ask, fieldErr: fieldErr, pick: pick, picture: picture, video: video, changePhoto: changePhoto, removePhoto: removePhoto,
    pay: pay, def: def, label: label, paintPay: paintPay, payForm: payForm };
})();

(function () {
  var KEY = 'st-wallet', START = 124000, MIN = 100, $ = function (s) { return document.querySelector(s); }, C = window.stCr;
  function load() { try { var a = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(a) ? a.filter(function (w) { return w && w.a > 0; }) : []; } catch (e) { return []; } }
  var out = load();
  function bal() { return Math.max(0, out.reduce(function (n, w) { return n - w.a; }, START)); }
  function num(p) { return (p / 100).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function paint() {
    var b = bal();
    document.querySelectorAll('[data-bal]').forEach(function (e) { e.textContent = '£' + num(b); });
    var o = $('[data-wd-open]'), l = $('[data-wd-list]'); if (o) o.disabled = b < MIN;
    if (l) { l.hidden = !out.length; l.innerHTML = out.map(function (w) { return '<div class="li"><div class="li-ic"><i class="ph-duotone ph-hand-coins"></i></div><div class="li-main"><b>£' + num(w.a) + ' · Withdrawal</b><small>To ' + C.esc(w.l || (w.p ? 'PayPal' : 'Bank account •••• 4821')) + ' · arrives in 1–2 days</small></div><span class="badge b-blue">On its way</span></div>'; }).join(''); }
    document.querySelectorAll('[data-amt]').forEach(function (c) { if (c.dataset.amt !== 'all') c.disabled = +c.dataset.amt * 100 > b; });
  }
  paint();
  addEventListener('storage', function (e) { if (e.key === KEY) { out = load(); paint(); } if (e.key === 'st-cr-payout') C.paintPay(); });
  var inp = $('#wd-amt'), err = $('#wd-err'), go = $('#wd-go'); if (!inp || !go) return;
  function say(m) { err.textContent = m; err.hidden = !m; if (m) inp.setAttribute('aria-invalid', 'true'); else inp.removeAttribute('aria-invalid'); }
  function chip(k) { document.querySelectorAll('[data-amt]').forEach(function (c) { c.classList.toggle('is-on', c.dataset.amt === k); }); }
  function all() { inp.value = num(bal()); chip('all'); say(''); go.disabled = false; }
  // what is wrong with the amount in the box, and the amount in pence
  function read() {
    var v = inp.value.replace(/[£\s]/g, ''), b = bal(), ok = /^(\d+|\d{1,3}(,\d{3})+)(\.\d{1,2})?$/.test(v), p = ok ? Math.round(+v.replace(/,/g, '') * 100) : 0;
    return { p: p, over: p > b, m: !v ? 'Enter an amount.' : !ok ? 'Enter an amount in pounds, like 250.00.' : p < MIN ? 'The smallest amount you can withdraw is £' + num(MIN) + '.' : p > b ? 'You can withdraw up to £' + num(b) + '.' : '' };
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-wd-open]')) { C.paintPay(); all(); }
    var c = e.target.closest('[data-amt]'); if (c) { inp.value = c.dataset.amt === 'all' ? num(bal()) : num(+c.dataset.amt * 100); say(''); go.disabled = false; }
  });
  inp.addEventListener('input', function () { var r = read(); chip(''); say(r.over ? r.m : ''); go.disabled = r.over; });   // too much: said while typing (QA C-172)
  inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go.click(); } });
  go.addEventListener('click', function () {
    out = load();   // another tab may have taken money out already
    var r = read(); say(r.m); if (r.m) { paint(); inp.focus(); return; }
    var on = $('[data-wd-to] .opt.is-on'), d = C.pay().list.filter(function (m) { return on && m.id === on.dataset.m; })[0] || C.def();
    out.push({ a: r.p, p: d.t === 'paypal', l: C.label(d) }); try { localStorage.setItem(KEY, JSON.stringify(out)); } catch (e) { /* private mode */ }
    paint(); $('#m-withdraw').classList.remove('is-on');
    window.stToast('£' + num(r.p) + ' withdrawal requested · arrives in 1–2 days');
  });
})();
