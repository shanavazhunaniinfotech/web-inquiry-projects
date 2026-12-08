/* TutorIQ · Direction A v2 */
(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Nav ---------- */
  var nav = $('#nav'), toggle = $('.nav__toggle'), menu = $('#menu');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('is-open', open);
  }
  toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  var sticky = $('#sticky-cta'), hero = $('#hero'), finalSec = $('.final');
  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle('is-condensed', y > 40);
    var heroEnd = hero.offsetTop + hero.offsetHeight - 200;
    var finalTop = finalSec.getBoundingClientRect().top;
    sticky.classList.toggle('is-visible', y > heroEnd && finalTop > window.innerHeight * 0.6);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Hero light follows cursor ---------- */
  var mesh = $('.hero__mesh');
  if (finePointer && !reduce && mesh) {
    var tx = 72, ty = 30, cx = 72, cy = 30, raf = null;
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 100;
      ty = ((e.clientY - r.top) / r.height) * 100;
      if (!raf) raf = requestAnimationFrame(tick);
    });
    var tick = function () {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      mesh.style.setProperty('--mx', cx.toFixed(2) + '%');
      mesh.style.setProperty('--my', cy.toFixed(2) + '%');
      raf = (Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1) ? requestAnimationFrame(tick) : null;
    };
  }

  /* ---------- Finder ---------- */
  var form = $('#finder');
  var steps = $$('[data-step]', form);
  var dots = $$('.finder__progress li', form);
  var back = $('.finder__back', form);
  var current = 1;
  var TUTORS = [
    { name: 'Amira K.', img: 'photo-1573497019940-1c28c88b4f3e', tag: 'Top match' },
    { name: 'Daniel O.', img: 'photo-1507003211169-0a1dd7228f2d', tag: 'Great fit' },
    { name: 'Grace N.', img: 'photo-1531123897727-8f129e1688ce', tag: 'Great fit' }
  ];
  var NEED_REASON = {
    'ADHD': 'ADHD-trained, short focused bursts',
    'Autism': 'Autism-aware, calm and structured',
    'Dyslexia': 'Dyslexia-trained, multi-sensory style',
    'Anxiety': 'Gentle pace, builds confidence',
    'Exam nerves': 'Calm with exam nerves'
  };
  var EXTRA = ['Free on weekday evenings', 'Patient, upbeat style', 'Loves a challenge question'];

  function go(n) {
    current = n;
    steps.forEach(function (s) { s.classList.toggle('is-active', +s.dataset.step === n); });
    dots.forEach(function (d, i) { d.classList.toggle('is-on', i < Math.min(n, 3)); });
    back.hidden = n === 1;
    form.classList.toggle('is-done', n === 4);
  }
  function val(name) { var el = $('input[name="' + name + '"]:checked', form); return el ? el.value : ''; }

  $$('input[type="radio"]', form).forEach(function (input) {
    input.addEventListener('change', function () {
      var step = +input.closest('[data-step]').dataset.step;
      setTimeout(function () { go(step + 1); }, 260);
    });
  });
  // "Nothing extra" is exclusive
  $$('input[name="need"]', form).forEach(function (input) {
    input.addEventListener('change', function () {
      if (!input.checked) return;
      $$('input[name="need"]', form).forEach(function (o) {
        if (o !== input && (input.value === 'none' || o.value === 'none')) o.checked = false;
      });
    });
  });
  back.addEventListener('click', function () { go(Math.max(1, current - 1)); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var subject = val('subject') || 'Maths';
    var year = val('year') || 'Years 7–9';
    var needs = $$('input[name="need"]:checked', form).map(function (i) { return i.value; }).filter(function (v) { return v !== 'none'; });
    var list = $('#matches');
    list.innerHTML = '';
    TUTORS.forEach(function (t, i) {
      var reason = needs[i] ? NEED_REASON[needs[i]] : (needs[0] && i === 0 ? NEED_REASON[needs[0]] : EXTRA[i]);
      var li = document.createElement('li');
      li.className = 'match';
      li.innerHTML =
        '<img src="https://images.unsplash.com/' + t.img + '?w=96&h=96&q=70&auto=format&fit=crop&crop=faces" width="44" height="44" alt="">' +
        '<div><b>' + t.name + '</b><small>' + subject + ' · ' + year + '</small><small>' + reason + '</small></div>' +
        '<span class="match__fit">' + t.tag + '</span>';
      list.appendChild(li);
    });
    go(4);
    if (window.gsap && !reduce) {
      gsap.fromTo('#matches .match', { y: 24, opacity: 0, scale: .96 }, { y: 0, opacity: 1, scale: 1, duration: .7, stagger: .12, ease: 'expo.out' });
    }
  });

  $$('[data-focus-finder]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      if (current === 4) go(1);
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      setTimeout(function () { var first = $('.finder__step.is-active input', form); if (first) first.focus({ preventScroll: true }); }, reduce ? 0 : 650);
    });
  });

  /* ---------- How it works: sticky story ---------- */
  var storySteps = $$('.story__step');
  var screens = $$('.phone .screen');
  // Mobile: each step gets its own copy of the screen
  storySteps.forEach(function (step, i) {
    var shot = $('.story__shot', step);
    if (shot && screens[i]) { var c = screens[i].cloneNode(true); c.classList.add('is-active'); shot.appendChild(c); }
  });
  function activate(i) {
    storySteps.forEach(function (s, j) { s.classList.toggle('is-active', j === i); });
    screens.forEach(function (s, j) { s.classList.toggle('is-active', j === i); });
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) activate(+en.target.dataset.index); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    storySteps.forEach(function (s) { io.observe(s); });
  }
  var stepsWrap = $('.story__steps');
  function storyProgress() {
    if (!stepsWrap) return;
    var r = stepsWrap.getBoundingClientRect();
    var p = (window.innerHeight * 0.5 - r.top) / r.height;
    stepsWrap.style.setProperty('--p', Math.max(0, Math.min(1, p)).toFixed(3));
  }
  window.addEventListener('scroll', storyProgress, { passive: true });
  storyProgress();

  /* ---------- Hover tilt + magnetic buttons ---------- */
  if (finePointer && !reduce) {
    $$('[data-tilt]').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = 'perspective(1000px) rotateY(' + (x * 6) + 'deg) rotateX(' + (-y * 6) + 'deg) translateZ(0)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
    $$('.magnetic').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        el.style.transform = 'translate(' + x * 0.22 + 'px,' + y * 0.32 + 'px)';
      });
      el.addEventListener('pointerleave', function () {
        el.style.transition = 'transform .6s cubic-bezier(.22,1,.36,1)';
        el.style.transform = '';
        setTimeout(function () { el.style.transition = ''; }, 600);
      });
    });
  }

  /* ---------- GSAP motion ---------- */
  function initMotion() {
    var gsap = window.gsap, ST = window.ScrollTrigger;
    if (!gsap || !ST || reduce) { root.classList.remove('js'); return; }
    gsap.registerPlugin(ST);
    var stillHidden = root.classList.contains('js');

    // Lock initial states inline, then release the CSS gate
    gsap.set('[data-reveal]', { autoAlpha: 0, y: 48 });
    if (stillHidden) {
      gsap.set('.hero__title .line > span', { y: 0, yPercent: 105 });
      gsap.set('[data-hero]', { autoAlpha: 0, y: 24 });
      gsap.set('.finder', { autoAlpha: 0, y: 40 });
      gsap.set('.chip-float', { autoAlpha: 0, scale: .9 });
      gsap.set('[data-hero-photo]', { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 32px 32px)' });
    }
    root.classList.remove('js');

    if (stillHidden) {
      var tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: .1 });
      tl.to('[data-hero-photo]', { clipPath: 'inset(0% 0% 0% 0% round 999px 999px 32px 32px)', duration: 1.6, ease: 'expo.inOut' }, 0)
        .from('[data-hero-photo] img', { scale: 1.25, duration: 2.2, ease: 'expo.out' }, .2)
        .to('.hero__title .line > span', { yPercent: 0, duration: 1.3, stagger: .1 }, .25)
        .to('[data-hero]', { autoAlpha: 1, y: 0, duration: 1, stagger: .08 }, .6)
        .to('.finder', { autoAlpha: 1, y: 0, duration: 1.2 }, .9)
        .to('.chip-float', { autoAlpha: 1, scale: 1, duration: .9 }, 1.2);
    }

    ST.batch('[data-reveal]', {
      start: 'top 88%',
      once: true,
      onEnter: function (els) { gsap.to(els, { autoAlpha: 1, y: 0, duration: 1.1, stagger: .09, ease: 'expo.out', overwrite: true }); }
    });

    // Parallax layers
    $$('[data-parallax]').forEach(function (el) {
      var amt = parseFloat(el.dataset.parallax) || 8;
      gsap.fromTo(el, { yPercent: amt }, { yPercent: -amt, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    // Dashboard tilts into place
    gsap.fromTo('.dash', { rotateX: 22, y: 60, scale: .92 }, { rotateX: 0, y: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: '.dash-wrap', start: 'top 95%', end: 'top 35%', scrub: .6 } });
    gsap.from('.callout', { autoAlpha: 0, scale: .8, duration: .8, stagger: .15, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.dash-wrap', start: 'top 45%' } });

    // Progress chart draws itself
    var path = $('.tile__chart .draw');
    if (path) {
      var len = path.getTotalLength();
      gsap.fromTo(path, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut', scrollTrigger: { trigger: '.tile--progress', start: 'top 75%' } });
    }

    // Big footer wordmark drifts
    gsap.fromTo('.foot__word', { xPercent: 4 }, { xPercent: -4, ease: 'none', scrollTrigger: { trigger: '.foot', start: 'top bottom', end: 'bottom bottom', scrub: true } });

    // Hero photo slow zoom on scroll
    gsap.to('.hero__photo img', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    window.addEventListener('load', function () { ST.refresh(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initMotion);
  else initMotion();
})();

/* menu-v2: Resources dropdown (hover on desktop, tap anywhere) */
(function () {
  document.querySelectorAll('.nav__dd').forEach(function (dd) {
    var btn = dd.querySelector('.nav__ddbtn');
    function set(open) { dd.classList.toggle('is-open', open); btn.setAttribute('aria-expanded', String(open)); }
    btn.addEventListener('click', function (e) { e.stopPropagation(); set(!dd.classList.contains('is-open')); });
    document.addEventListener('click', function (e) { if (!dd.contains(e.target)) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { set(false); } });
  });
})();
