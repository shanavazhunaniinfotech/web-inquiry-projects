/* Sufra website — shared behaviour (header, footer, cards, reservation drawer) */
(function () {
  var body = document.body;
  var ROOT = body.getAttribute('data-root') || './';
  var PAGE = body.getAttribute('data-page') || '';
  var IMG = window.SUFRA_IMG, DATA = window.SUFRA_DATA, ADD = window.SUFRA_ADDONS;
  var t = function (k) { return window.SufraI18n.t(k); };

  /* ---------- icons ---------- */
  var P = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a5.5 5.5 0 0 1 3.5 6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16ZM10 20.5a2 2 0 0 0 4 0"/>',
    star: '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9L12 3.5Z"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    arrow: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    gift: '<rect x="3.5" y="9" width="17" height="11" rx="2"/><path d="M12 9v11M3.5 13h17M12 9S10.5 4 8 4.5 7.5 9 12 9Zm0 0s1.5-5 4-4.5S16.5 9 12 9Z"/>'
  };
  function ic(n, s) { return '<svg width="' + (s || 18) + '" height="' + (s || 18) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[n] || '') + '</svg>'; }
  window.SufraIc = ic;
  function icons(scope) { (scope || document).querySelectorAll('i[data-ic]').forEach(function (el) { el.outerHTML = ic(el.getAttribute('data-ic'), el.getAttribute('data-s')); }); }

  /* ---------- header & footer ---------- */
  function langMenu() {
    return '<div class="lang"><button class="lang__btn" type="button" aria-label="Language">' + ic('globe', 16) + '<span data-lang-current>EN</span></button><div class="lang__menu">' +
      window.SUFRA_LANGS.map(function (l) { return '<button type="button" data-lang-btn="' + l.code + '">' + l.label + '</button>'; }).join('') + '</div></div>';
  }
  var hdr = document.getElementById('hdr');
  if (hdr) {
    var on = function (p) { return PAGE === p ? ' class="on"' : ''; };
    hdr.outerHTML = '<header class="hdr"><div class="wrap hdr__in">' +
      '<a class="logo" href="' + ROOT + '"><i>س</i>Sufra <small>سُفرة</small></a>' +
      '<nav class="nav"><a' + on('discover') + ' href="' + ROOT + 'restaurants/" data-i18n="nav.discover">Discover</a><a href="' + ROOT + 'restaurants/" data-i18n="nav.offers">Offers</a><a' + on('owner') + ' href="' + ROOT + 'owner/" data-i18n="nav.owners">For restaurants</a><a' + on('account') + ' href="' + ROOT + 'account/" data-i18n="nav.bookings">My bookings</a></nav>' +
      '<div class="hdr__end">' + langMenu() + '<a class="btn btn--ghost btn--sm hide-t" href="' + ROOT + 'account/" data-i18n="nav.signin">Sign in</a><a class="btn btn--brand btn--sm" href="' + ROOT + 'restaurants/" data-i18n="common.book">Book a table</a><button class="burger" type="button" aria-label="Menu"><span></span><span></span><span></span></button></div>' +
      '</div></header><nav class="mnav"><a href="' + ROOT + 'restaurants/" data-i18n="nav.discover">Discover</a><a href="' + ROOT + 'restaurants/" data-i18n="nav.offers">Offers</a><a href="' + ROOT + 'owner/" data-i18n="nav.owners">For restaurants</a><a href="' + ROOT + 'account/" data-i18n="nav.bookings">My bookings</a><a href="' + ROOT + 'account/" data-i18n="nav.signin">Sign in</a></nav>';
  }
  var ftr = document.getElementById('ftr');
  if (ftr) {
    ftr.outerHTML = '<footer class="ftr"><div class="wrap"><div class="ftr__g">' +
      '<div><a class="logo" href="' + ROOT + '"><i>س</i>Sufra</a><p>Reserve the best tables in town, in English, العربية, Français and Español.</p></div>' +
      '<div><h4>Sufra</h4><ul><li data-i18n="ft.about">About Sufra</li><li>Careers</li><li>Press</li><li>Gift cards</li></ul></div>' +
      '<div><h4 data-i18n="ft.partners">Partners</h4><ul><li><a href="' + ROOT + 'owner/" data-i18n="nav.owners">For restaurants</a></li><li>Pricing</li><li>Restaurant login</li><li>API & POS</li></ul></div>' +
      '<div><h4 data-i18n="ft.help">Help centre</h4><ul><li>Manage a booking</li><li>Cancellation policy</li><li>Privacy</li><li>Terms</li></ul></div>' +
      '</div><div class="ftr__b"><span data-i18n="ft.rights">© 2026 Sufra. Concept prototype.</span><div class="ftr__langs">' +
      window.SUFRA_LANGS.map(function (l) { return '<button type="button" data-lang-btn="' + l.code + '">' + l.label + '</button>'; }).join('') + '</div></div></div></footer>';
  }
  document.addEventListener('click', function (e) {
    var lb = e.target.closest('.lang__btn');
    document.querySelectorAll('.lang').forEach(function (l) { if (!lb || l !== lb.parentNode) l.classList.remove('open'); });
    if (lb) lb.parentNode.classList.toggle('open');
    if (e.target.closest('.burger')) document.querySelector('.mnav').classList.toggle('open');
    var fav = e.target.closest('.rc__fav');
    if (fav) { e.preventDefault(); fav.classList.toggle('on'); toast(fav.classList.contains('on') ? 'Saved to favourites' : 'Removed from favourites'); }
  });

  /* ---------- cards ---------- */
  function card(r) {
    return '<article class="rc rv"><div class="rc__img"><a href="' + ROOT + 'restaurant/?id=' + r.id + '"><img loading="lazy" src="' + IMG(r.img, 700) + '" alt="' + r.name + '"></a><span class="rc__badge">' + r.badge + '</span><button class="rc__fav" type="button" aria-label="Save">' + ic('heart', 17) + '</button></div>' +
      '<div class="rc__body"><div class="rc__top"><a class="rc__name" href="' + ROOT + 'restaurant/?id=' + r.id + '">' + r.name + '</a><span class="rate">' + r.rating + '</span></div>' +
      '<div class="rc__meta">' + r.cuisine + ' · ' + r.area + ' · ' + r.price + '</div>' +
      '<div class="slots">' + r.slots.slice(0, 3).map(function (s) { return '<a class="slot" href="' + ROOT + 'reserve/?id=' + r.id + '&time=' + s + '">' + s + '</a>'; }).join('') + '</div></div></article>';
  }
  window.SufraCard = card;
  document.querySelectorAll('[data-cards]').forEach(function (el) {
    var spec = el.getAttribute('data-cards').split(',');
    el.innerHTML = spec.map(function (id) { return card(DATA.filter(function (r) { return r.id === id; })[0]); }).join('');
  });

  /* ---------- toast ---------- */
  var tEl;
  function toast(msg) {
    if (!tEl) { tEl = document.createElement('div'); tEl.className = 'toast'; body.appendChild(tEl); }
    tEl.textContent = msg; tEl.classList.add('show');
    clearTimeout(tEl._t); tEl._t = setTimeout(function () { tEl.classList.remove('show'); }, 2200);
  }
  window.SufraToast = toast;

  /* ---------- reservation drawer (side "cart" with upsells) ---------- */
  var state = { id: 'olivo', date: 'Fri 18 Dec', time: '20:15', guests: 2, area: 'Terrace', addons: [] };
  try { var saved = JSON.parse(sessionStorage.getItem('sufra-res') || 'null'); if (saved) state = Object.assign(state, saved); } catch (e) {}
  window.SufraState = state;
  function saveState() { try { sessionStorage.setItem('sufra-res', JSON.stringify(state)); } catch (e) {} document.dispatchEvent(new CustomEvent('sufra:state')); }
  window.SufraSave = saveState;
  function total() { return state.addons.reduce(function (s, id) { var a = ADD.filter(function (x) { return x.id === id; })[0]; return s + (a ? a.price : 0); }, 0); }
  window.SufraTotal = total;

  var drawer;
  function buildDrawer() {
    if (drawer) return;
    var d = document.createElement('div');
    d.innerHTML = '<div class="scrim" data-close></div><aside class="drawer" aria-label="Your reservation"><div class="drawer__h"><b data-i18n="b.summary">Your reservation</b><button class="drawer__x" type="button" data-close aria-label="Close">' + ic('x', 16) + '</button></div><div class="drawer__b"></div><div class="drawer__f"></div></aside>';
    while (d.firstChild) body.appendChild(d.firstChild);
    drawer = document.querySelector('.drawer');
  }
  var holdEnd = Date.now() + 9 * 60 * 1000 + 59000;
  function fmtHold() { var s = Math.max(0, Math.round((holdEnd - Date.now()) / 1000)); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  setInterval(function () { document.querySelectorAll('[data-hold]').forEach(function (h) { h.textContent = fmtHold(); }); }, 1000);
  window.SufraHold = fmtHold;

  function renderDrawer() {
    buildDrawer();
    var r = DATA.filter(function (x) { return x.id === state.id; })[0] || DATA[0];
    var n = state.addons.length, pct = Math.min(100, 34 + n * 22);
    var msg = n === 0 ? 'Add one extra to unlock a complimentary welcome drink' : n === 1 ? 'Nice! Welcome drink unlocked — add one more for priority seating' : 'You’ve unlocked a welcome drink + priority seating';
    drawer.querySelector('.drawer__b').innerHTML =
      '<div class="dres"><img src="' + IMG(r.img, 300) + '" alt=""><div><b>' + r.name + '</b><small>' + r.cuisine + ' · ' + r.area + '</small><em>' + ic('cal', 13) + state.date + ' · ' + state.time + ' · ' + state.guests + ' ' + t('common.guests') + '</em></div></div>' +
      '<div class="hold">' + ic('clock', 16) + '<span>We’re holding this table for you · <b data-hold>' + fmtHold() + '</b></span></div>' +
      '<div class="dprog">' + msg + '<i style="--p:' + pct + '%"></i></div>' +
      '<h5 data-i18n="b.addons">' + t('b.addons') + '</h5><div class="ups">' +
      ADD.map(function (a) { var on = state.addons.indexOf(a.id) > -1; return '<div class="up' + (on ? ' on' : '') + '"><img src="' + IMG(a.img, 400) + '" alt=""><div><b>' + a.name + '</b><em>+$' + a.price + '</em><button type="button" data-addon="' + a.id + '">' + (on ? '✓ ' + t('b.added') : '+ ' + t('b.add')) + '</button></div></div>'; }).join('') +
      '</div><h5>Details</h5><div class="dlist"><div class="sl"><span data-i18n="b.s2">Seating</span><b>' + state.area + '</b></div><div class="sl"><span>Deposit</span><b>None required</b></div><div class="sl"><span>Cancellation</span><b>Free until 2h before</b></div></div>';
    drawer.querySelector('.drawer__f').innerHTML = '<div class="sl"><span>Extras total</span><b>$' + total() + '</b></div><a class="btn btn--brand btn--block" href="' + ROOT + 'reserve/?id=' + r.id + '&time=' + state.time + '">' + t('b.continue') + ' ' + ic('arrow', 16) + '</a><small>Pay for extras at the restaurant · no card needed to reserve</small>';
  }
  window.SufraOpenDrawer = function () { renderDrawer(); requestAnimationFrame(function () { body.classList.add('drawer-open'); }); };
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-close]')) body.classList.remove('drawer-open');
    var ab = e.target.closest('[data-addon]');
    if (ab) {
      var id = ab.getAttribute('data-addon'), i = state.addons.indexOf(id);
      if (i > -1) state.addons.splice(i, 1); else { state.addons.push(id); toast('Added to your reservation'); }
      saveState();
      if (drawer && body.classList.contains('drawer-open')) renderDrawer();
    }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') body.classList.remove('drawer-open'); });
  document.addEventListener('sufra:lang', function () { if (drawer && body.classList.contains('drawer-open')) renderDrawer(); });

  /* ---------- reveal ---------- */
  function reveal() {
    var els = document.querySelectorAll('.rv:not(.in)');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (e) { io.observe(e); });
  }
  window.SufraReveal = reveal;
  icons();
  reveal();
  window.SufraIcons = icons;
})();
