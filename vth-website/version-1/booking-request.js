/* "Book at your venue or virtual" pop-up, laid out like the live site's booking request:
   Login / Sign Up (recommended) / Request Without Sign Up / Book A Time To Discuss + Sign Up Benefits.
   Open it with any element that has [data-book-request] (optional data-course="Course name"). */
(function () {
  'use strict';
  var me = document.currentScript || document.querySelector('script[src$="booking-request.js"]');
  var ROOT = me ? me.getAttribute('src').replace(/booking-request\.js.*$/, '') : '';
  

  var I = {
    login: '<path d="M10 17l5-5-5-5M15 12H3M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>',
    user: '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-7 7-7s7 3 7 7M19 8v6M16 11h6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>',
    redo: '<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/>',
    team: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-3.5 3.2-6 6.5-6s6 2.5 6.5 6M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2 .8 3.3 3 3.5 6"/>',
    laptop: '<rect x="4" y="5" width="16" height="11" rx="2"/><path d="M2 19h20"/>',
    book: '<path d="M12 6c-2-1.5-5-2-8-1.5V19c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V4.5C17 4 14 4.5 12 6zM12 6v14"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
    head: '<path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14v3a2 2 0 0 0 2 2h1v-6H6a2 2 0 0 0-2 1zM20 14v3a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 1z"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>'
  };
  function ico(n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[n] + '</svg>'; }

  var OPTS = [
    { k: 'login', i: 'login', t: 'Login Before Requesting', d: 'Already with us? Sign in and your details are filled in for you.', go: 'Log in to request', href: ROOT + 'login/' },
    { k: 'signup', i: 'user', t: 'Sign Up Before Requesting', d: 'Create a free account and unlock everything below.', go: 'Create free account', href: ROOT + 'signup/', rec: true },
    { k: 'request', i: 'arrow', t: 'Request Without Sign Up', d: 'Send your request now and set up an account later.', go: 'Continue to request', href: ROOT + 'face-to-face/#request-form' },
    { k: 'call', i: 'cal', t: 'Book A Time To Discuss', d: 'Pick a slot with our team to talk it through.', go: 'Book A Call', href: ROOT + 'contact/' }
  ];
  var BEN = [
    ['cal', 'Manage sessions in one place', 'Your face-to-face sessions sit alongside your online training.'],
    ['redo', "Missed a session? It's covered", 'If a learner misses a session, they get the online version free.'],
    ['team', 'Access 3000+ trainers', 'A vetted national network, ready when you are.'],
    ['laptop', 'Virtual & at venue', 'Choose the delivery format that suits each team.'],
    ['book', '3000+ vocational online courses', 'Full library included with your account.'],
    ['shield', 'Free core mandatory online courses', 'Core compliance training at no cost.'],
    ['heart', '200+ free well-being courses', 'Support your team beyond compliance.'],
    ['head', 'Free live support', 'Real people, on hand whenever you need them.']
  ];

  var m = document.createElement('div');
  m.className = 'breq'; m.hidden = true;
  m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'breqTitle');
  m.innerHTML =
    '<div class="breq__box">' +
      '<button type="button" class="breq__x" data-breq-close aria-label="Close">' + ico('x') + '</button>' +
      '<div class="breq__main">' +
        '<p class="breq__eyebrow">Booking request</p>' +
        '<h2 class="breq__title" id="breqTitle">Book at your venue or virtual</h2>' +
        '<p class="breq__course" id="breqCourse" hidden></p>' +
        '<div class="breq__opts" role="radiogroup" aria-label="How would you like to book?">' +
          OPTS.map(function (o) {
            return '<button type="button" role="radio" class="breq__opt" data-k="' + o.k + '" aria-checked="' + !!o.rec + '">' +
              '<span class="breq__oi">' + ico(o.i) + '</span>' +
              '<span class="breq__ot"><b>' + o.t + (o.rec ? ' <em class="breq__rec">Recommended</em>' : '') + '</b><small>' + o.d + '</small></span>' +
              '<span class="breq__oa">' + ico('arrow') + ico('check') + '</span></button>';
          }).join('') +
        '</div>' +
        '<a class="btn btn--primary breq__go" id="breqGo" href="' + OPTS[1].href + '">' + OPTS[1].go + ' ' + ico('arrow') + '</a>' +
      '</div>' +
      '<aside class="breq__side">' +
        '<p class="breq__eyebrow">Sign up benefits</p>' +
        '<h3 class="breq__sh">Free to join. Everything below comes with your account.</h3>' +
        '<ul class="breq__ben">' + BEN.map(function (b) { return '<li><span>' + ico(b[0]) + '</span><div><b>' + b[1] + '</b><small>' + b[2] + '</small></div></li>'; }).join('') + '</ul>' +
        '<p class="breq__foot">' + ico('lock') + 'No card needed. Cancel any time.</p>' +
      '</aside>' +
    '</div>';
  document.body.appendChild(m);

  var go = m.querySelector('#breqGo'), last = null, cur = 'signup';
  function pick(k) {
    cur = k;
    var o = OPTS.filter(function (x) { return x.k === k; })[0];
    Array.prototype.forEach.call(m.querySelectorAll('.breq__opt'), function (b) { b.setAttribute('aria-checked', String(b.dataset.k === k)); });
    go.innerHTML = o.go + ' ' + ico('arrow');
    go.href = o.href;
  }
  function open(e) {
    last = e && e.currentTarget || null;
    var c = last && last.getAttribute('data-course'), p = m.querySelector('#breqCourse');
    p.hidden = !c; if (c) p.textContent = 'Course: ' + c;
    pick('signup');
    m.hidden = false; document.body.style.overflow = 'hidden';
    m.querySelector('.breq__opt[aria-checked="true"]').focus();
  }
  function close() { m.hidden = true; document.body.style.overflow = ''; if (last && last.focus) last.focus(); }

  m.addEventListener('click', function (e) {
    if (e.target === m || e.target.closest('[data-breq-close]')) { close(); return; }
    var b = e.target.closest('.breq__opt'); if (b) pick(b.dataset.k);
  });
  go.addEventListener('click', function (e) {
    // On the face-to-face page, "Request Without Sign Up" opens the request form right here
    if (cur === 'request' && window.VTH_openForm) { e.preventDefault(); close(); window.VTH_openForm(); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !m.hidden) close(); });
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-book-request]'); if (!t) return;
    e.preventDefault(); open({ currentTarget: t });
  });
  window.VTH_openBooking = open;
})();
