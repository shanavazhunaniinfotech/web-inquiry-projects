/* Sign-up steps after "Continue" (Neil 16 Dec 9:10 PM: "the remaining sign up process is missing").
   Same order as the original vocationaltraininghub.com sign-up:
   1 name + email (pages.js demo form) -> 2 one-time code -> 3 "Which group do you belong to?" + sector (Neil 17 Dec 1:51 PM;
   the original offers Organisation / Individual, Trainer is Neil's addition) -> 4 account details (per group) -> 5 create password -> signed in.
   Demo only: nothing is sent anywhere. Any 6 digits verify, except 000000, which shows the wrong-code error. */
(function () {
  var d = document, $ = function (s, c) { return (c || d).querySelector(s); }, $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var flow = $('#sflow'); if (!flow) return;
  var card = flow.closest('[data-card]'), form1 = $('form[data-demo]', card);
  var fname = $('#sn'), lname = $('#sl'), email = $('#se');
  var RESEND = 30, timer = null, left = 0;

  /* ---- progress bar: 5 real steps ---- */
  var STEPS = ['Your details', 'Verify email', 'Your group', 'Account details', 'Password'];
  $$('.sprog', card).forEach(function (pg) {
    var n = +pg.getAttribute('data-n');
    pg.innerHTML = '<p class="sprog__k">Step ' + n + ' of ' + STEPS.length + '<span> \u00b7 ' + STEPS[n - 1] + '</span></p><ol class="sprog__bar" aria-hidden="true">' +
      STEPS.map(function (t, i) { return '<li class="' + (i + 1 < n ? 'is-done' : i + 1 === n ? 'is-on' : '') + '"></li>'; }).join('') + '</ol>';
  });

  function show(step) {
    if (step === 'email') {
      card.classList.remove('is-sent'); stopTimer();
      email.focus(); return;
    }
    $$('.sustep', flow).forEach(function (s) { s.hidden = s.getAttribute('data-step') !== step; });
    card.classList.toggle('is-wide', step === 'group' || step === 'details' || step === 'pw');
    var sec = $('[data-step="' + step + '"]', flow), h = $('h3', sec);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (step === 'code') { var f = $('.otp .inp', sec); if (f) f.focus(); } else if (h) h.focus();
  }

  /* ---- step 2: one-time code ---- */
  var boxes = $$('.otp .inp', flow), oFld = $('#sOtpFld'), oErr = $('#sOtpErr'), resendBtn = $('[data-resend]', flow), sent = $('.sustep__sent', flow);
  function code() { return boxes.map(function (b) { return b.value; }).join(''); }
  function otpErr(msg) { oErr.textContent = msg; oFld.classList.toggle('is-err', !!msg); }
  boxes.forEach(function (b, i) {
    b.addEventListener('input', function () {
      var v = b.value.replace(/\D/g, '');
      if (v.length > 1) { fill(v, i); return; }   /* autofill / typing fast */
      b.value = v; otpErr('');
      if (v && boxes[i + 1]) boxes[i + 1].focus();
    });
    b.addEventListener('keydown', function (e) {
      if (e.key === 'Backspace' && !b.value && boxes[i - 1]) { boxes[i - 1].focus(); boxes[i - 1].value = ''; e.preventDefault(); }
      else if (e.key === 'ArrowLeft' && boxes[i - 1]) boxes[i - 1].focus();
      else if (e.key === 'ArrowRight' && boxes[i + 1]) boxes[i + 1].focus();
      else if (e.key === 'Enter') verify();
    });
    b.addEventListener('paste', function (e) {
      var t = ((e.clipboardData || window.clipboardData).getData('text') || '').replace(/\D/g, '');
      if (t) { e.preventDefault(); fill(t, 0); }
    });
  });
  function fill(digits, from) {
    digits = digits.slice(0, 6 - from).split('');
    digits.forEach(function (c, k) { boxes[from + k].value = c; });
    otpErr('');
    (boxes[Math.min(from + digits.length, 5)]).focus();
  }
  function verify() {
    var c = code();
    if (!/^\d{6}$/.test(c)) { otpErr('Please enter all 6 digits.'); (boxes.filter(function (b) { return !b.value; })[0] || boxes[0]).focus(); return; }
    if (c === '000000') { otpErr('Invalid OTP Code. Please try again.'); boxes.forEach(function (b) { b.value = ''; }); boxes[0].focus(); return; }
    stopTimer(); show('group');
  }
  $('[data-verify]', flow).addEventListener('click', verify);

  function stopTimer() { if (timer) clearInterval(timer); timer = null; }
  function startTimer() {
    stopTimer(); left = RESEND; tick();
    timer = setInterval(function () { left--; tick(); if (left <= 0) stopTimer(); }, 1000);
  }
  function tick() {
    resendBtn.disabled = left > 0;
    resendBtn.textContent = left > 0 ? 'Resend in ' + left + ' second' + (left === 1 ? '' : 's') : 'Resend';
  }
  resendBtn.addEventListener('click', function () {
    if (left > 0) return;
    sent.textContent = 'We’ve sent a new code to ' + email.value.trim() + '.';
    boxes.forEach(function (b) { b.value = ''; }); otpErr(''); boxes[0].focus();
    startTimer();
  });

  /* start: pages.js has just validated step 1 and shown the flow */
  form1.addEventListener('submit', function () {
    if (!card.classList.contains('is-sent')) return;
    $$('[data-email]', flow).forEach(function (x) { x.textContent = email.value.trim(); });
    $$('[data-name]', flow).forEach(function (x) { x.textContent = fname.value.trim().split(' ')[0] || 'there'; });
    boxes.forEach(function (b) { b.value = ''; }); otpErr(''); sent.textContent = '';
    show('code'); startTimer();
  });
  flow.addEventListener('click', function (e) { var g = e.target.closest('[data-goto]'); if (g) show(g.getAttribute('data-goto')); });

  /* ---- step 4: account details ---- */
  var user = $('#sUser'), uFld = $('#sUserFld'), uMsg = $('#sUserMsg'), uSugg = $('#sUserSugg'), uOk = false, uTimer = null;
  var MIN = 8, MAX = 16;
  function slug(v) { return String(v || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }
  function suggestions() {
    var sur = slug(lname.value); if (!sur) return [];
    var fn = slug(fname.value), yr = String(new Date().getFullYear()), list = [], out = [];
    if (fn) list.push(fn.charAt(0) + sur, fn + sur);
    list.push(sur + '01', sur + yr);
    list.forEach(function (a) {
      if (a.length < MIN && a.indexOf(yr) === -1) a += yr;
      if (a.length >= MIN && a.length <= MAX && out.indexOf(a) === -1 && a !== user.value) out.push(a);
    });
    return out.slice(0, 3);
  }
  function uState(state, msg, sugg) {
    uFld.classList.toggle('is-err', state === 'bad');
    uFld.classList.toggle('is-ok', state === 'ok');
    uMsg.className = 'sustep__msg' + (state ? ' is-' + state : '');
    uMsg.textContent = msg;
    uSugg.innerHTML = sugg && sugg.length ? '<span>Try:</span>' + sugg.map(function (s) { return '<button type="button" class="fchip" data-u="' + s + '">' + s + '</button>'; }).join('') : '';
  }
  function checkUser(now) {
    clearTimeout(uTimer); uOk = false;
    var v = user.value = slug(user.value).slice(0, MAX), sur = slug(lname.value);
    if (!v) { uState('bad', 'Please choose a username.', suggestions()); return; }
    if (v.length < MIN) { uState('bad', 'Usernames need at least ' + MIN + ' characters. Add a few numbers or letters to the start or end.', suggestions()); return; }
    if (sur && v.indexOf(sur) === -1) { uState('bad', 'Your username needs to include your surname (' + sur + ').', suggestions()); return; }
    uState('wait', 'Checking availability…');
    uTimer = setTimeout(function () { uOk = true; uState('ok', 'Good news, this username is available.'); }, now ? 250 : 700);
  }
  user.addEventListener('input', function () { checkUser(false); });
  uSugg.addEventListener('click', function (e) { var b = e.target.closest('[data-u]'); if (b) { user.value = b.getAttribute('data-u'); checkUser(true); user.focus(); } });
  /* QA 17 Dec: the pre-filled username is not marked wrong before the user has done anything; show the rule as a neutral hint until they type or press Next step */
  function prepDetails() {
    if (!user.value) { user.value = slug(lname.value); }
    var v = slug(user.value), sur = slug(lname.value);
    if (v.length >= MIN && v.length <= MAX && (!sur || v.indexOf(sur) > -1)) { checkUser(true); return; }
    uOk = false; uState('', 'Add a few numbers or letters to make it at least ' + MIN + ' characters, or pick one below.', suggestions());
  }

  var mob = $('#sMob'), cc = $('#sCc'), noMob = $('#sNoMob'), mFld = $('#sMobFld'), mErr = $('#sMobErr');
  noMob.addEventListener('change', function () { mob.disabled = cc.disabled = noMob.checked; if (noMob.checked) { mob.value = ''; mFld.classList.remove('is-err'); } });
  function mobileMsg() {
    if (noMob.checked) return '';
    var raw = mob.value.trim(), n = raw.replace(/[\s()-]/g, '');
    if (!raw) return 'Please enter your mobile number, or tick “I don’t have a mobile number”.';
    if (!/^\+?\d+$/.test(n)) return 'Please enter only digits.';
    n = n.replace(/^\+/, '');
    if (cc.value === '44') { n = n.replace(/^44/, '').replace(/^0/, ''); return /^7\d{9}$/.test(n) ? '' : 'The number must begin with 7 and be followed by 9 more digits, for example 7700 900123.'; }
    return n.length >= 7 && n.length <= 15 ? '' : 'Please enter a valid phone number (7 to 15 digits).';
  }
  mob.addEventListener('input', function () { mFld.classList.remove('is-err'); });

  $('#sDet').addEventListener('submit', function (e) {
    e.preventDefault();
    var first = null;
    function bad(el, on) { if (on && !first) first = el; return on; }
    if (bad(user, !uOk)) { if (uMsg.className.indexOf('is-wait') === -1) checkUser(true); }
    var mm = mobileMsg(); mErr.textContent = mm; mFld.classList.toggle('is-err', bad(mob, !!mm));
    var bak = $('#sBak'), bv = bak.value.trim();
    var bakMsg = bv && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(bv) ? 'Please enter a valid email.' : (bv && bv.toLowerCase() === email.value.trim().toLowerCase() ? 'Your backup email needs to be different from your main email.' : '');
    $('#sBakErr').textContent = bakMsg; $('#sBakFld').classList.toggle('is-err', bad(bak, !!bakMsg));
    var org = $('#sOrg'); $('#sOrgFld').classList.toggle('is-err', bad(org, G === 'org' && !org.value.trim()));
    if (G === 'tr') {
      var ex = $('#sExp'); $('#sExpFld').classList.toggle('is-err', bad(ex, !ex.value.trim()));
      var rg = $$('#sRegs input:checked').length; $('#sRegFld').classList.toggle('is-err', bad($('#sRegs input'), !rg));
    }
    var ess = $('#sEss'); $('#sEssFld').classList.toggle('is-err', bad(ess, !ess.checked));
    if (first) { first.focus(); return; }
    show('pw');
  });


  /* ---- step 3: which group + sector ---- */
  var gForm = $('#sGrp'), gGo = $('#sGrpGo'), gHint = $('#sGrpHint'), sector = $('#sSector'), G = '';
  (window.VTH_SECTORS || []).forEach(function (x) { var o = d.createElement('option'); o.value = x.slug; o.textContent = x.name; sector.appendChild(o); });
  var GRP = {
    org: { intro: 'A few details to set up your organisation\u2019s account.', done: 'organisation account' },
    ind: { intro: 'Your email is verified. A few details to set up your account.', done: 'account' },
    tr: { intro: 'A few details to set up your trainer account, then tell us what and where you train.', done: 'trainer account' }
  };
  function grpState() {
    var r = $('input[name=grp]:checked', gForm);
    $$('.gcard', gForm).forEach(function (c) { c.classList.toggle('is-on', $('input', c).checked); });
    var ok = !!r && !!sector.value;
    gGo.disabled = !ok;
    gHint.textContent = ok ? '' : (!r && !sector.value ? 'Choose your group and sector to continue.' : !r ? 'Choose your group to continue.' : 'Now choose your sector.');
    $('#sSecFld').classList.toggle('is-next', !!r && !sector.value);
    $('#sSecFld').classList.toggle('is-on', !!sector.value);
    return ok;
  }
  gForm.addEventListener('change', grpState);
  /* the original passes ?role=company|individual (&sector=) into its sign-up; honour it, plus our trainer */
  (function () {
    var q = new URLSearchParams(location.search), r = { company: 'org', organisation: 'org', individual: 'ind', trainer: 'tr' }[(q.get('role') || '').toLowerCase()];
    if (r) $('input[value=' + r + ']', gForm).checked = true;
    var sc = q.get('sector'); if (sc && $('option[value="' + sc + '"]', sector)) sector.value = sc;
    grpState();
  })();
  gForm.addEventListener('submit', function (e) {
    e.preventDefault(); if (!grpState()) return;
    G = $('input[name=grp]:checked', gForm).value;
    var g = GRP[G];
    $('[data-grp-txt]', flow).textContent = g.intro;
    $('[data-org-lbl]', flow).innerHTML = G === 'org' ? 'Organisation name<span class="req">*</span>' : 'Company / organisation <small>(optional)</small>';
    $('#sOrgFld').classList.remove('is-err');
    $$('[data-for]', flow).forEach(function (x) { x.hidden = x.getAttribute('data-for') !== G; });
    $('[data-done-grp]', flow).textContent = g.done;
    $('[data-done-next]', flow).textContent = G === 'tr' ? 'We\u2019ll be in touch about face-to-face opportunities in your regions. Your free courses are waiting too.' : 'Your free courses are waiting.';
    prepDetails(); show('details');
  });

  /* trainer: face-to-face regions */
  var REGIONS = ['North East', 'North West', 'Yorkshire & the Humber', 'East Midlands', 'West Midlands', 'East of England', 'London', 'South East', 'South West', 'Wales', 'Scotland', 'Northern Ireland'];
  $('#sRegs').innerHTML = REGIONS.map(function (r, i) { return '<label class="sustep__chip"><input type="checkbox" value="' + r.replace('&', '&amp;') + '" id="sReg' + i + '"><span>' + r.replace('&', '&amp;') + '</span></label>'; }).join('');
  $('#sRegs').addEventListener('change', function () { $('#sRegFld').classList.remove('is-err'); });
  $('#sExp').addEventListener('input', function () { $('#sExpFld').classList.remove('is-err'); });
  $('#sOrg').addEventListener('input', function () { $('#sOrgFld').classList.remove('is-err'); });

  /* ---- step 5: create password ---- */
  var p1 = $('#sP1'), p2 = $('#sP2'), rules = $('#sRules');
  function ruleState() {
    var p = p1.value, r = { len: p.length >= 8 && p.length <= 50, low: /[a-z]/.test(p), up: /[A-Z]/.test(p), num: /[0-9]/.test(p) };
    $$('li', rules).forEach(function (li) { li.classList.toggle('is-ok', r[li.getAttribute('data-r')]); });
    return r.len && r.low && r.up && r.num;
  }
  p1.addEventListener('input', function () { ruleState(); $('#sPwErr').classList.remove('is-on'); });
  p2.addEventListener('input', function () { $('#sP2Fld').classList.remove('is-err'); });
  $$('[data-eye]', flow).forEach(function (b) {
    b.addEventListener('click', function () {
      var inp = $('#' + b.getAttribute('data-eye')), on = inp.type === 'password';
      inp.type = on ? 'text' : 'password'; b.textContent = on ? 'Hide' : 'Show'; b.setAttribute('aria-pressed', String(on));
    });
  });
  $('#sPw').addEventListener('submit', function (e) {
    e.preventDefault();
    var okRules = ruleState(), match = p2.value !== '' && p1.value === p2.value;
    $('#sPwErr').classList.toggle('is-on', !okRules);
    $('#sP2Err').textContent = p2.value ? 'Passwords don’t match.' : 'Please repeat your password.';
    $('#sP2Fld').classList.toggle('is-err', okRules && !match);
    if (!okRules) { p1.focus(); return; }
    if (!match) { p2.focus(); return; }
    $$('[data-user]', flow).forEach(function (x) { x.textContent = user.value; });
    // signed in (session.js mock): "Continue to your courses" lands on Training signed in
    if (window.VTH_SESSION) window.VTH_SESSION.signIn({
      first: fname.value.trim().split(' ')[0], last: lname.value.trim(), user: user.value, email: email.value.trim(),
      type: { org: 'Organisation', ind: 'Learner', tr: 'Trainer' }[G] || 'Learner', sector: sector.value, org: $('#sOrg').value.trim(),
      mobile: $('#sNoMob').checked ? '' : ('+' + $('#sCc').value + ' ' + $('#sMob').value.trim())
    });
    show('done');
    var r = flow.getBoundingClientRect(); if (window.VTH_burst) window.VTH_burst(r.left + r.width / 2, r.top + 40);
  });
})();
