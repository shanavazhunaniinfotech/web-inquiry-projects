/* Precision Foot & Ankle — Homepage v3 */
(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* Year */
  var yr = $('#yr');
  if (yr) yr.textContent = new Date().getFullYear();

  /* Toast */
  var toast = $('#toast'), tt;
  function say(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(tt);
    tt = setTimeout(function () { toast.classList.remove('is-on'); }, 2800);
  }

  /* Sticky header shadow */
  var hdr = $('.hdr');
  function onScroll() { if (hdr) hdr.classList.toggle('is-stuck', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  var btn = $('#menuBtn'), nav = $('#nav');
  function setMenu(open) {
    if (!btn || !nav) return;
    if (open) doc.style.setProperty('--navtop', Math.max(0, hdr.getBoundingClientRect().bottom) + 'px');
    nav.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (btn) btn.addEventListener('click', function () { setMenu(btn.getAttribute('aria-expanded') !== 'true'); });
  $$('#nav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 900) setMenu(false); });

  /* Locations: pick an office to show it on the map */
  var map = $('#map');
  var locs = $$('.loc');
  function pick(loc) {
    locs.forEach(function (l) {
      var on = l === loc;
      l.classList.toggle('is-active', on);
      var b = $('.loc__pick', l);
      if (b) b.setAttribute('aria-pressed', String(on));
    });
    if (map) {
      var src = 'https://maps.google.com/maps?q=' + encodeURIComponent(loc.getAttribute('data-map')) + '&z=13&output=embed';
      if (map.getAttribute('src') !== src) map.setAttribute('src', src);
    }
  }
  locs.forEach(function (l) {
    var b = $('.loc__pick', l);
    if (b) b.addEventListener('click', function () { pick(l); });
  });

  /* "Location details" pages are planned; for now select the office and say so */
  $$('[data-soon]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var l = a.closest('.loc');
      if (l) pick(l);
      say('Dedicated page for this office, with its treatments, comes next.');
    });
  });

  /* FAQ links to offices select them */
  $$('.qa a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function () {
      var l = document.getElementById(a.getAttribute('href').slice(1));
      if (l && l.classList.contains('loc')) pick(l);
    });
  });

  /* Active nav item */
  var links = $$('.nav a[href^="#"]');
  if ('IntersectionObserver' in window) {
    var secIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('is-cur', a.getAttribute('href') === '#' + e.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) {
      var s = document.getElementById(a.getAttribute('href').slice(1));
      if (s) secIO.observe(s);
    });
  }

  /* Reveal on scroll */
  var rv = $$('.head, .loc, .locs__map, .about__media, .about__copy, .card, .tx, .doc__media, .doc__copy, .rev, .ins, .faq__side, .qa, .contact__copy, .form');
  rv.forEach(function (el) { el.classList.add('rv'); });
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, sibs = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
        el.style.transitionDelay = Math.min(sibs, 5) * 70 + 'ms';
        el.classList.add('in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(function (el) { io.observe(el); });
  } else {
    rv.forEach(function (el) { el.classList.add('in'); });
  }

  /* Call-back form (front-end only until connected to the practice's email/CRM) */
  var form = $('#callback');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      ['name', 'phone'].forEach(function (n) {
        var f = form.elements[n];
        var bad = n === 'phone' ? f.value.replace(/\D/g, '').length < 10 : !f.value.trim();
        f.classList.toggle('is-bad', bad);
        f.setAttribute('aria-invalid', String(bad));
        if (bad && ok) { f.focus(); ok = false; }
      });
      if (!ok) { say('Please add your name and a 10-digit phone number.'); return; }
      $('.form__ok', form).hidden = false;
      form.reset();
    });
  }
})();
