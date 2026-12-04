/* Opalite Social — Home (updated). Plain JS, no scroll-jacking libraries. */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Mobile nav + dropdown ---------- */
  var burger = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  function closeNav() {
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
    document.body.style.overflow = '';
  }
  burger.addEventListener('click', function () {
    var open = !nav.classList.contains('open');
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeNav); });

  var dd = document.querySelector('.has-dd');
  var ddBtn = dd.querySelector('.dd-btn');
  ddBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = !dd.classList.contains('open');
    dd.classList.toggle('open', open);
    ddBtn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', function (e) {
    if (!dd.contains(e.target)) { dd.classList.remove('open'); ddBtn.setAttribute('aria-expanded', 'false'); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { dd.classList.remove('open'); ddBtn.setAttribute('aria-expanded', 'false'); if (nav.classList.contains('open')) closeNav(); }
  });

  /* ---------- Hero: Google / AI assistant / LinkedIn, each its own interface ---------- */
  var lookup = document.getElementById('lookup');
  var tabs = Array.prototype.slice.call(lookup.querySelectorAll('.lk-tab'));
  var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute('aria-controls')); });
  var current = 0, timer = null, paused = false;
  var DURATION = 6000;

  function show(i, focus) {
    current = (i + tabs.length) % tabs.length;
    tabs.forEach(function (t, n) {
      var on = n === current;
      t.classList.toggle('is-on', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      panels[n].hidden = !on;
      panels[n].classList.toggle('is-on', on);
    });
    if (focus) tabs[current].focus();
    restartBar();
  }
  function restartBar() {
    // retrigger the progress bar animation on the active tab
    lookup.classList.remove('is-playing');
    void lookup.offsetWidth;
    if (!paused && !reduce) lookup.classList.add('is-playing');
  }
  function schedule() {
    clearTimeout(timer);
    if (paused || reduce) return;
    timer = setTimeout(function () { show(current + 1); schedule(); }, DURATION);
  }
  tabs.forEach(function (t, n) {
    t.addEventListener('click', function () { show(n); schedule(); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { show(current + 1, true); schedule(); }
      if (e.key === 'ArrowLeft') { show(current - 1, true); schedule(); }
    });
  });
  lookup.addEventListener('mouseenter', function () { paused = true; clearTimeout(timer); lookup.classList.remove('is-playing'); });
  lookup.addEventListener('mouseleave', function () { paused = false; restartBar(); schedule(); });
  lookup.addEventListener('focusin', function () { paused = true; clearTimeout(timer); lookup.classList.remove('is-playing'); });
  lookup.addEventListener('focusout', function () { paused = false; restartBar(); schedule(); });
  show(0); schedule();

  /* ---------- Problem: result shows right under the cards ---------- */
  var pains = document.querySelectorAll('.pain');
  var result = document.getElementById('pain-result');
  var msg = document.getElementById('pain-msg');
  var painCta = document.getElementById('pain-cta');
  pains.forEach(function (p) {
    p.addEventListener('click', function () {
      p.setAttribute('aria-pressed', String(p.getAttribute('aria-pressed') !== 'true'));
      var n = document.querySelectorAll('.pain[aria-pressed="true"]').length;
      result.classList.toggle('has-picks', n > 0);
      painCta.hidden = n === 0;
      if (n === 0) msg.textContent = "Pick the ones that apply, and we'll tell you where to start.";
      else if (n === 1) msg.innerHTML = '<strong>1 gap</strong> picked. Even one can quietly cost you inquiries. The free audit shows how to fix it.';
      else msg.innerHTML = '<strong>' + n + ' gaps</strong> picked. The free audit tells you which one to fix first.';
    });
  });

  /* ---------- Resource filters ---------- */
  var filterBtns = document.querySelectorAll('.tab');
  var posts = document.querySelectorAll('.post');
  filterBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      filterBtns.forEach(function (x) { x.classList.remove('is-on'); x.setAttribute('aria-pressed', 'false'); });
      b.classList.add('is-on'); b.setAttribute('aria-pressed', 'true');
      var f = b.dataset.filter;
      posts.forEach(function (p) {
        p.hidden = f === 'all' ? !p.hasAttribute('data-featured') : p.dataset.cat !== f;
      });
    });
  });

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.acc-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.acc-item');
      var open = !item.classList.contains('is-open');
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  /* ---------- Forms (demo: validate + thank-you message) ---------- */
  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  document.querySelectorAll('.js-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var err = form.querySelector('.form-error');
      var bad = null;
      form.querySelectorAll('input[required]').forEach(function (inp) {
        var ok = inp.value.trim() !== '' && (inp.type !== 'email' || emailRe.test(inp.value.trim()));
        inp.classList.toggle('invalid', !ok);
        if (!ok && !bad) bad = inp;
      });
      if (bad) {
        err.textContent = bad.type === 'email' ? 'Please enter a valid email address.' : 'Please fill in every field.';
        bad.focus();
        return;
      }
      var done = document.createElement('p');
      done.className = 'form-success';
      done.setAttribute('role', 'status');
      done.textContent = form.dataset.success;
      form.replaceWith(done);
    });
  });

  /* ---------- Reveal + method timeline (fires once, never gets stuck) ---------- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  var steps = document.getElementById('steps');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
    io.observe(steps);
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
    steps.classList.add('in');
  }

  /* ---------- Mobile sticky CTA ---------- */
  var mcta = document.getElementById('mobile-cta');
  var audit = document.getElementById('audit');
  var hero = document.querySelector('.hero');
  function onScroll() {
    var y = window.scrollY;
    var pastHero = y > hero.offsetHeight * 0.6;
    var atAudit = audit.getBoundingClientRect().top < window.innerHeight;
    var show = pastHero && !atAudit;
    mcta.classList.toggle('show', show);
    mcta.setAttribute('aria-hidden', String(!show));
    mcta.querySelector('a').tabIndex = show ? 0 : -1;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  document.getElementById('year').textContent = new Date().getFullYear();
})();
