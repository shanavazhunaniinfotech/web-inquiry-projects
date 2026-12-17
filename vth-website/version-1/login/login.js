/* Log in, as the original vocationaltraininghub.com login (Sadik 17 Dec):
   - "Login with password" (the default tab): Log In -> signed in; a wrong password shows an error above the form.
   - "Login with one-time code": Send one-time code -> "Check your inbox" with the 6-box code entry -> Verify -> signed in.
   - Google / Facebook (on the original they sign in with that account) -> signed in.
   Signed in = the session.js mock, then the Training page (Sadik's decision).
   Demo only: nothing is sent anywhere. A password under 8 characters can never be right (the sign-up rule is 8-50), so it
   shows the wrong-password error; any other password works. Any 6-digit code works except 000000. */
(function () {
  var d = document, $ = function (s, c) { return (c || d).querySelector(s); }, $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var f = $('#lform'); if (!f) return;
  var card = f.closest('[data-card]'), user = $('#lu'), pw = $('#lp'), err = $('#lErr'), go = $('[data-go]', f);
  var pwTab = $('[data-tab="lpw"]'), S = window.VTH_SESSION;

  function usingPw() { return pwTab.getAttribute('aria-selected') === 'true'; }
  function label() { go.textContent = usingPw() ? 'Log In' : 'Send one-time code'; }
  function showErr(msg) { err.textContent = msg; err.hidden = !msg; }
  $('[data-tabs]').addEventListener('click', function () { setTimeout(function () { label(); showErr(''); }, 0); });
  label();

  $('[data-eye]', f).addEventListener('click', function (e) {
    var on = pw.type === 'password';
    pw.type = on ? 'text' : 'password'; e.currentTarget.textContent = on ? 'Hide' : 'Show'; e.currentTarget.setAttribute('aria-pressed', String(on));
  });
  user.addEventListener('input', function () { user.closest('.fld').classList.remove('is-err'); showErr(''); });
  pw.addEventListener('input', function () { $('#lpFld').classList.remove('is-err'); showErr(''); });

  function signIn(id, via) {
    if (S) S.signIn(S.fromLogin(id, via));
    location.href = '../training/';
  }

  f.addEventListener('submit', function (e) {
    e.preventDefault(); showErr('');
    var u = user.value.trim();
    user.closest('.fld').classList.toggle('is-err', !u);
    if (!usingPw()) { if (!u) { user.focus(); return; } openCode(u); return; }
    $('#lpFld').classList.toggle('is-err', !pw.value);
    if (!u) { user.focus(); return; }
    if (!pw.value) { pw.focus(); return; }
    if (pw.value.length < 8) { showErr('The username or password you entered is incorrect. Please try again, or use Forgot password?'); pw.value = ''; pw.focus(); return; }
    signIn(u);
  });

  $$('.oauth').forEach(function (b) {
    b.addEventListener('click', function () { signIn('', b.textContent.trim()); });
  });

  /* ---- one-time code ---- */
  var box = $('.formok[data-ok="otp"]', card), boxes = $$('.otp .inp', box), oFld = $('#lOtpFld'), oErr = $('#lOtpErr');
  var resendBtn = $('[data-resend]', box), sent = $('.sustep__sent', box), RESEND = 30, timer = null, left = 0, who = '';
  function otpErr(msg) { oErr.textContent = msg; oFld.classList.toggle('is-err', !!msg); }
  function code() { return boxes.map(function (b) { return b.value; }).join(''); }
  function fill(digits, from) {
    digits = digits.slice(0, 6 - from).split('');
    digits.forEach(function (c, k) { boxes[from + k].value = c; });
    otpErr(''); boxes[Math.min(from + digits.length, 5)].focus();
  }
  boxes.forEach(function (b, i) {
    b.addEventListener('input', function () {
      var v = b.value.replace(/\D/g, '');
      if (v.length > 1) { fill(v, i); return; }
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
      var t = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '');
      if (t) { e.preventDefault(); fill(t, i); }
    });
  });
  function tick() {
    resendBtn.disabled = left > 0;
    resendBtn.textContent = left > 0 ? 'Resend in ' + left + ' second' + (left === 1 ? '' : 's') : 'Resend code';
  }
  function stopTimer() { if (timer) clearInterval(timer); timer = null; }
  function startTimer() { stopTimer(); left = RESEND; tick(); timer = setInterval(function () { left--; tick(); if (left <= 0) stopTimer(); }, 1000); }
  resendBtn.addEventListener('click', function () {
    boxes.forEach(function (b) { b.value = ''; }); otpErr('');
    sent.textContent = 'We’ve sent you a new code.'; startTimer(); boxes[0].focus();
  });
  function verify() {
    var c = code();
    if (!/^\d{6}$/.test(c)) { otpErr('Please enter all 6 digits.'); (boxes.filter(function (b) { return !b.value; })[0] || boxes[0]).focus(); return; }
    if (c === '000000') { otpErr('Invalid OTP Code. Please try again.'); boxes.forEach(function (b) { b.value = ''; }); boxes[0].focus(); return; }
    stopTimer(); signIn(who);
  }
  $('[data-verify]', box).addEventListener('click', verify);
  $('[data-back]', box).addEventListener('click', function () {
    stopTimer(); card.classList.remove('is-sent'); box.hidden = true; user.focus();
  });
  function openCode(u) {
    who = u;
    $('[data-to]', box).textContent = /@/.test(u) ? u : 'the email on your account';
    boxes.forEach(function (b) { b.value = ''; }); otpErr(''); sent.textContent = '';
    box.hidden = false; card.classList.add('is-sent');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    startTimer(); boxes[0].focus();
  }
})();
