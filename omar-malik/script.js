/* Presentation page behaviour */
(function () {
  var LANG = 'en';

  /* ---------- device frames: scale a real-width iframe into the frame ---------- */
  function fit(dev) {
    var w = +dev.dataset.w, h = +dev.dataset.h, vp = dev.querySelector('.dev__vp'), fr = vp.querySelector('iframe');
    var cw = vp.clientWidth; if (!cw) return;
    var s = cw / w;
    vp.style.height = (h * s) + 'px';
    fr.style.width = w + 'px'; fr.style.height = h + 'px'; fr.style.transform = 'scale(' + s + ')';
  }
  var devs = [].slice.call(document.querySelectorAll('.dev'));
  var ro = 'ResizeObserver' in window ? new ResizeObserver(function (en) { en.forEach(function (e) { fit(e.target.closest('.dev')); }); }) : null;
  function watch(d) { var vp = d.querySelector('.dev__vp'); if (ro) ro.observe(vp); fit(d); }
  devs.forEach(watch);
  window.addEventListener('resize', function () { document.querySelectorAll('.dev').forEach(fit); });

  /* lazy-load iframes with data-src when near the viewport */
  function withLang(src, l) {
    var hash = '', i = src.indexOf('#'); if (i > -1) { hash = src.slice(i); src = src.slice(0, i); }
    return src + (src.indexOf('?') > -1 ? '&' : '?') + 'lang=' + l + hash;
  }
  var lazyIO = new IntersectionObserver(function (en) {
    en.forEach(function (e) { if (!e.isIntersecting) return; var f = e.target; if (f.dataset.src && !f.getAttribute('src')) f.src = withLang(f.dataset.src, f.dataset.lang || LANG); lazyIO.unobserve(f); });
  }, { rootMargin: '400px' });
  function lazy(f) { lazyIO.observe(f); }
  document.querySelectorAll('iframe[data-src]').forEach(lazy);

  /* ---------- website showcase ---------- */
  var PAGES = [
    { k: 'home', t: 'Homepage', u: 'site/', url: 'sufra.com', d: 'The front door: a big search for restaurant, date, time and guests, then live “available tonight” tables, cuisines, collections and how it works.', l: ['Search by restaurant, cuisine or area', 'Live time slots on every card, booked in one tap', 'Cuisines, curated collections, trending', 'Sections for restaurant owners and the app download', 'Language switcher in the header and footer'] },
    { k: 'discover', t: 'Discover & search', u: 'site/restaurants/', url: 'sufra.com/restaurants', d: 'Search results with filters and a live map. Guests can narrow down by what matters to them and book straight from the list.', l: ['Filters: cuisine, price, rating, features, area', 'Live text search (try typing “sushi”)', 'Map pins highlight as you hover a result', 'Available times shown on every result', 'Mobile: swipeable filter chips'] },
    { k: 'restaurant', t: 'Restaurant profile', u: 'site/restaurant/?id=olivo', url: 'sufra.com/olivo-trattoria', d: 'Everything a guest needs to decide: photos, story, menu, facilities, reviews, location and hours, with booking always one tap away.', l: ['Photo gallery & highlights', 'Menu with dishes & prices', 'Rating breakdown & verified reviews', 'Map, address & opening hours', 'Sticky booking box with dates, guests & live times', 'Reservation side panel with optional extras'] },
    { k: 'reserve', t: 'Reservation flow', u: 'site/reserve/?id=olivo', url: 'sufra.com/reserve', d: 'A clear 5-step booking: date & time, seating, extras, details, and an optional card hold or deposit. A live summary and a 10-minute table hold stop anyone else taking the table.', l: ['Calendar with busy-day hints & live times', 'Choose an area or an exact table on the floor plan', 'Extras: cake, flowers, tasting menu, valet', 'Occasion & special requests (allergies)', 'Sign in with Apple / Google, or book as a guest'] },
    { k: 'done', t: 'Confirmation', u: 'site/reserve/?id=olivo&step=done', url: 'sufra.com/booking/SF-48219', d: 'Instant confirmation with a booking reference and QR code, plus one-tap calendar, directions and manage options.', l: ['Booking reference & QR check-in', 'Add to calendar & directions', 'Email, SMS and push sent automatically', 'Restaurant notified in real time'] },
    { k: 'account', t: 'My bookings', u: 'site/account/', url: 'sufra.com/account', d: 'The guest’s own space: upcoming and past bookings, a countdown to the next one, favourites, language and notification settings.', l: ['Upcoming & past reservations', 'Modify, cancel, book again, review', 'Favourites list', 'Language preference (used in emails/SMS)', 'Notification settings & rewards'] },
    { k: 'owner', t: 'Restaurant owner dashboard', u: 'site/owner/', url: 'business.sufra.com', d: 'Each restaurant runs its bookings from here: tonight’s list, requests to accept, a live floor plan, availability rules and reviews.', l: ['KPIs: covers, bookings, requests, no-shows', 'Accept / decline requests (try it)', 'Live floor plan by area', 'Availability, capacity & turn-time rules', 'Reviews, guest notes & insights'] },
    { k: 'admin', t: 'Admin panel', u: 'site/admin/', url: 'admin.sufra.com', d: 'Your control room for the whole platform: approve restaurants, manage owners and users, check translations and watch growth.', l: ['Platform KPIs & reservation trends', 'Approve or suspend restaurants (try it)', 'Bookings by language & translation coverage', 'Users, owners, reviews, offers', 'Roles, permissions & two-factor login'] }
  ];
  var cur = 0, mode = 'all';
  var stage = document.getElementById('stage');
  var sFrames = [].slice.call(stage.querySelectorAll('iframe'));
  function loadShow() {
    var p = PAGES[cur];
    document.querySelectorAll('#ptabs button').forEach(function (b, i) { b.classList.toggle('on', i === cur); b.setAttribute('aria-selected', i === cur); });
    document.getElementById('info-n').textContent = ('0' + (cur + 1)).slice(-2) + ' / 0' + PAGES.length;
    document.getElementById('info-t').textContent = p.t;
    document.getElementById('info-d').textContent = p.d;
    document.getElementById('info-l').innerHTML = p.l.map(function (x) { return '<li>' + x + '</li>'; }).join('');
    document.getElementById('info-open').href = withLang(p.u, LANG);
    document.getElementById('url').textContent = p.url + (LANG === 'en' ? '' : ' · /' + LANG + '/');
    sFrames.forEach(function (f) {
      f.dataset.src = p.u;
      if (f.getAttribute('src') || f.dataset.loaded) { f.src = withLang(p.u, LANG); }
    });
  }
  stage.querySelectorAll('iframe').forEach(function (f) { f.addEventListener('load', function () { f.dataset.loaded = 1; }); });
  document.getElementById('ptabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; cur = [].indexOf.call(this.children, b); loadShow(); });
  document.getElementById('prev').addEventListener('click', function () { cur = (cur + PAGES.length - 1) % PAGES.length; loadShow(); });
  document.getElementById('next').addEventListener('click', function () { cur = (cur + 1) % PAGES.length; loadShow(); });
  document.getElementById('dmode').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; mode = b.dataset.mode;
    this.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
    stage.dataset.mode = mode; stage.querySelectorAll('.dev').forEach(fit);
  });
  function setLang(l, scope) {
    LANG = l;
    document.querySelectorAll('#slang button, .lg__pick > button').forEach(function (b) { b.classList.toggle('on', b.dataset.l === l); });
    document.querySelectorAll('iframe').forEach(function (f) {
      f.dataset.lang = l;
      try { if (f.contentWindow && f.getAttribute('src')) f.contentWindow.postMessage({ type: 'sufra-lang', lang: l }, '*'); } catch (e) {}
    });
    document.getElementById('info-open').href = withLang(PAGES[cur].u, l);
    document.getElementById('url').textContent = PAGES[cur].url + (l === 'en' ? '' : ' · /' + l + '/');
    document.getElementById('lgurl').textContent = 'sufra.com/' + l + '/';
  }
  document.getElementById('slang').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) setLang(b.dataset.l); });
  document.querySelector('.lg__pick').addEventListener('click', function (e) { var b = e.target.closest('button[data-l]'); if (b) setLang(b.dataset.l); });
  loadShow();

  /* requirement cards → jump to the right place */
  var map = { home: 0, discover: 1, restaurant: 2, reserve: 3, account: 5, owner: 6, admin: 7 };
  document.getElementById('reqs').addEventListener('click', function (e) {
    var b = e.target.closest('[data-show]'); if (!b) return; var k = b.dataset.show, target;
    if (k in map) { cur = map[k]; loadShow(); target = document.getElementById('website'); }
    else if (k === 'lang') { target = document.getElementById('languages'); setTimeout(function () { setLang('ar'); }, 700); }
    else target = document.getElementById(k === 'notif' ? 'notif' : k === 'quality' ? 'quality' : 'app');
    target.scrollIntoView({ behavior: 'smooth' });
    var flashEl = k in map ? document.querySelector('.show__body') : target.querySelector('.head');
    setTimeout(function () { flashEl.classList.remove('flash'); void flashEl.offsetWidth; flashEl.classList.add('flash'); }, 600);
  });

  /* ---------- app gallery ---------- */
  var SCR = [
    ['splash', 'Splash', 'Brand moment while the app loads.'],
    ['language', 'Choose language', 'First launch: pick from the 4 languages. Arabic switches the whole app to right-to-left.'],
    ['onboarding', 'Onboarding', 'Three short intro slides, which can be skipped.'],
    ['home', 'Home', 'Greeting, search, next booking, live tables tonight, cuisines.'],
    ['search', 'Map search', 'Restaurants on a map with filters, plus a swipeable results sheet.'],
    ['restaurant', 'Restaurant', 'Photos, menu, reviews, facilities and a sticky Book button.'],
    ['booking', 'Book a table', 'Date, guests, live times and seating area on one screen.'],
    ['extras', 'Reservation summary', 'A bottom sheet with extras to make the visit special.'],
    ['confirmed', 'Confirmed', 'Ticket with QR, calendar, directions and manage options.'],
    ['bookings', 'My bookings', 'Upcoming and past bookings: modify, cancel, rebook, review.'],
    ['notifications', 'Notifications', 'Push alerts and an inbox for confirmations, reminders and replies.'],
    ['profile', 'Profile', 'Rewards, language, notification settings, Face ID.']
  ];
  var ph = document.getElementById('phones');
  ph.innerHTML = SCR.map(function (s, i) {
    return '<figure class="ph rv"><div class="dev dev--phone" data-w="390" data-h="844"><div class="dev__vp"><iframe title="' + s[1] + ' screen" loading="lazy" tabindex="-1" data-src="app/?embed=1#' + s[0] + '"></iframe></div></div><figcaption><span>' + ('0' + (i + 1)).slice(-2) + '</span><b>' + s[1] + '</b><p>' + s[2] + '</p></figcaption></figure>';
  }).join('');
  ph.querySelectorAll('.dev').forEach(watch);
  ph.querySelectorAll('iframe').forEach(lazy);
  document.getElementById('aprev').addEventListener('click', function () { ph.scrollBy({ left: -580, behavior: 'smooth' }); });
  document.getElementById('anext').addEventListener('click', function () { ph.scrollBy({ left: 580, behavior: 'smooth' }); });

  /* ---------- reveal, nav state, progress ---------- */
  var rio = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }); }, { rootMargin: '0px 0px -60px 0px' });
  document.querySelectorAll('.rv').forEach(function (el, i) { el.style.transitionDelay = (i % 5) * 60 + 'ms'; rio.observe(el); });
  var links = [].slice.call(document.querySelectorAll('#nav a'));
  var secs = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  var prog = document.getElementById('prog');
  function onScroll() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    prog.style.width = (y / h * 100) + '%';
    var idx = -1; secs.forEach(function (s, i) { if (s && s.offsetTop - 120 <= y) idx = i; });
    links.forEach(function (a, i) { a.classList.toggle('on', i === idx); });
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
})();
