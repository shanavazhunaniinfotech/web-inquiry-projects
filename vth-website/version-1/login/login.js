/* Log in (Sadik 17 Dec: password login must not show "Check your inbox").
   Same as the original vocationaltraininghub.com login:
   - "Login with password" (the default tab): Log In -> signed in; a wrong password shows an error above the form.
   - "Login with one-time code": Send one-time code -> "Check your inbox".
   Demo only: nothing is sent anywhere. A password under 8 characters can never be right (the sign-up rule is 8-50),
   so it shows the wrong-password error; any other password signs in. */
(function () {
  var d = document, $ = function (s, c) { return (c || d).querySelector(s); };
  var f = $('#lform'); if (!f) return;
  var card = f.closest('[data-card]'), user = $('#lu'), pw = $('#lp'), err = $('#lErr'), go = $('[data-go]', f);
  var pwTab = $('[data-tab="lpw"]');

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

  function done(which, who) {
    card.querySelectorAll('.formok').forEach(function (x) { x.hidden = x.getAttribute('data-ok') !== which; });
    if (which === 'pw') $('[data-who]', card).textContent = who ? ', ' + who : '';
    card.classList.add('is-sent');
    var ok = $('.formok[data-ok="' + which + '"]', card); ok.setAttribute('tabindex', '-1'); ok.focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  f.addEventListener('submit', function (e) {
    e.preventDefault(); showErr('');
    var u = user.value.trim();
    user.closest('.fld').classList.toggle('is-err', !u);
    if (!usingPw()) { if (!u) { user.focus(); return; } done('otp'); return; }
    $('#lpFld').classList.toggle('is-err', !pw.value);
    if (!u) { user.focus(); return; }
    if (!pw.value) { pw.focus(); return; }
    if (pw.value.length < 8) { showErr('The username or password you entered is incorrect. Please try again, or use Forgot password?'); pw.value = ''; pw.focus(); return; }
    done('pw', /@|^\+?\d[\d\s]+$/.test(u) ? '' : u);
  });

  /* Google / Facebook: on the original these sign you in with that account; here they land on the same signed-in screen */
  d.querySelectorAll('.oauth').forEach(function (b) {
    b.addEventListener('click', function () { done('pw', ''); $('.formok[data-ok="pw"] h3', card).textContent = 'You’re logged in with ' + b.textContent.trim(); });
  });
})();
