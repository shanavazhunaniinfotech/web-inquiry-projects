/* Signed-in mock (Sadik 17 Dec: after log in / sign up, land on Training signed in).
   Nothing leaves the browser: the "account" is kept in localStorage (vthUser) and read by every version-1 page.
   Load this before pages.js / script.js / chat.js: it swaps the header's Log in + Sign up for an account dropdown
   (a normal .nav__dd, so the existing one-menu-at-a-time and mobile-menu behaviour applies) and sets
   window.VTH_USER so the live chat skips name, email and phone (G1 logged-in rule). */
(function () {
  var KEY = 'vthUser', PROFILES = 'vthProfiles', LS = window.localStorage, d = document;
  var me = d.currentScript && d.currentScript.src, ROOT = me ? me.replace(/session\.js(\?.*)?$/, '') : '';

  function read(k, dflt) { try { return JSON.parse(LS.getItem(k)) || dflt; } catch (e) { return dflt; } }
  function write(k, v) { try { LS.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase(); }

  /* A login only gives us what was typed: reuse the profile from sign-up when it matches, otherwise make a name from it */
  function fromLogin(id, via) {
    id = String(id || '').trim();
    /* Google / Facebook give the site a name and email; the demo uses a sample account for each (QA 2 FIX 1) */
    if (!id && via) {
      var v = String(via).toLowerCase();
      return { first: 'Alex', last: 'Morgan', user: 'amorgan', email: 'alex.morgan@' + (v === 'facebook' ? 'example.org' : 'example.com'), type: 'Learner', via: via };
    }
    var all = read(PROFILES, {}), hit = all[id.toLowerCase()];
    if (hit) return hit;
    /* first name: split on dots, underscores, dashes, spaces and digits ("neil.degg" -> Neil, "neil_d2026" -> Neil);
       with no separator the whole username, capitalised ("neildegg" -> Neildegg). The email stays unknown unless one was typed. */
    var email = /@/.test(id) ? id : '', base = email ? id.split('@')[0] : id;
    var parts = base.split(/[._\-\s\d]+/).map(function (x) { return x.replace(/[^a-zA-Z]/g, ''); }).filter(Boolean);
    var first = cap(parts[0] || '') || 'Learner';
    return { first: first, last: '', user: email ? base : id, email: email, type: 'Learner' };
  }
  function signIn(p) {
    write(KEY, p);
    var all = read(PROFILES, {});
    [p.user, p.email].forEach(function (k) { if (k) all[String(k).toLowerCase()] = p; });
    write(PROFILES, all);
  }
  function signOut() {
    try { LS.removeItem(KEY); LS.removeItem('vthChat'); } catch (e) {}
  }
  var user = read(KEY, null);
  window.VTH_SESSION = { user: user, root: ROOT, signIn: signIn, signOut: signOut, fromLogin: fromLogin };

  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-logout]'); if (!a) return;
    e.preventDefault(); signOut(); if (a.hasAttribute('data-stay')) location.reload(); else location.href = ROOT;
  });
  if (!user) return;

  var full = (user.first + ' ' + (user.last || '')).trim();
  window.VTH_USER = { name: full, email: user.email || '', type: user.type || 'Learner', org: user.org || '', mobile: user.mobile || '' };
  d.documentElement.classList.add('is-signedin');

  /* /login/ and /signup/ while signed in: a small card instead of step 1 (PM 17 Dec) */
  var box = /\/(login|signup)\/(index\.html)?$/.test(location.pathname) && d.querySelector('.auth__box[data-card]');
  if (box) {
    var signup = /signup/.test(location.pathname);
    Array.prototype.forEach.call(box.children, function (c) { c.hidden = true; c.style.display = 'none'; });
    var card = d.createElement('div');
    card.className = 'formok asigned'; card.setAttribute('role', 'region'); card.setAttribute('aria-labelledby', 'asH');
    card.innerHTML = '<span class="ico"><svg><use href="#i-check"/></svg></span>' +
      '<h1 id="asH" tabindex="-1">You’re signed in as ' + String(user.first).replace(/[&<>"]/g, '') + '</h1>' +
      '<p>' + (signup ? 'To create another account, log out first.' : 'To log in as someone else, log out first.') + '</p>' +
      '<p class="asigned__go"><a class="btn btn--primary btn--lg" href="' + ROOT + 'training/">Go to your courses <svg><use href="#i-arrow"/></svg></a>' +
      '<a class="btn btn--white" href="' + location.pathname + '" data-logout data-stay>' + (signup ? 'Log out to create another account' : 'Log out') + '</a></p>';
    box.appendChild(card);
  }

  var menu = d.getElementById('menu'); if (!menu) return;
  var login = menu.querySelector('.nav__login'), join = menu.querySelector('a.btn[href$="signup/"]');
  var ini = ((user.first || '').charAt(0) + (user.last || '').charAt(0)).toUpperCase() || 'U';
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var dd = d.createElement('div');
  dd.className = 'nav__dd nav__dd--me';
  dd.innerHTML = '<button type="button" class="nav__ddbtn nav__me" aria-expanded="false" aria-haspopup="true" aria-label="Your account: ' + esc(full) + '">' +
    '<span class="nav__ava" aria-hidden="true">' + esc(ini) + '</span><span class="nav__mename">' + esc(user.first) + '</span>' +
    '<svg class="nav__ddcaret" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
    '<div class="nav__ddmenu"><p class="nav__mewho"><b>' + esc(full) + '</b><small>' + esc(user.email || user.user || '') + '</small></p>' +
    '<a href="' + ROOT + 'training/#me">My account</a><a href="' + ROOT + 'training/#me">My certificates</a>' +
    '<a href="' + ROOT + '" data-logout>Log out</a></div>';
  if (login) login.parentNode.replaceChild(dd, login); else menu.appendChild(dd);
  if (join) join.remove();

  /* Training page: small "Welcome back" strip with two example courses in progress */
  var strip = d.getElementById('me');
  if (strip) {
    var sec = (window.VTH_SECTORS || []).filter(function (x) { return x.slug === user.sector; })[0];
    var hub = ROOT + '../img/hub/' + (sec ? sec.slug : 'adult-care') + '/';
    var C = [{ t: 'Safeguarding Awareness', p: 60, img: 'slide1' }, { t: 'Moving & Handling', p: 25, img: 'mission2' }];
    strip.innerHTML = '<div class="wrap me__in"><div class="me__hi"><span class="nav__ava me__ava" aria-hidden="true">' + esc(ini) + '</span><div>' +
      '<h2 id="me-h">Welcome back, ' + esc(user.first) + '</h2><p>Continue where you left off' + (sec ? ' \u00b7 ' + esc(sec.name) : '') + '</p></div></div>' +
      '<ul class="me__list">' + C.map(function (c) {
        return '<li><img src="' + hub + c.img + '.jpg" alt="" width="56" height="56"><div class="me__c"><b>' + esc(c.t) + '</b>' +
          '<span class="me__bar" role="progressbar" aria-label="' + esc(c.t) + ' progress" aria-valuenow="' + c.p + '" aria-valuemin="0" aria-valuemax="100"><i style="width:' + c.p + '%"></i></span>' +
          '<small>' + c.p + '% done</small></div><a class="btn btn--primary btn--sm" href="?q=' + encodeURIComponent(c.t) + '#catalogue">Continue<span class="sr-only"> ' + esc(c.t) + '</span></a></li>';
      }).join('') + '</ul>' +
      '<p class="me__note">Your account settings and certificates open in the learning platform.</p></div>';
    strip.hidden = false;
  }
})();
