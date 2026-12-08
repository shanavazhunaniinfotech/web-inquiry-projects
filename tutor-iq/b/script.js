/* TutorIQ · Direction B "Safe hands" */
(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = !root.classList.contains('motion');
  var finePointer = window.matchMedia('(pointer: fine)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Nav: condense + mobile menu ---------- */
  var nav = $('#nav');
  var toggle = $('.nav__toggle');
  var menu = $('#menu');
  function onScrollNav() { nav.classList.toggle('is-condensed', window.scrollY > 30); }
  window.addEventListener('scroll', onScrollNav, { passive: true });
  onScrollNav();

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('is-open', open);
    nav.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 1280) setMenu(false); });

  /* ---------- Find my tutor ---------- */
  var finder = $('#find');
  var state = { subject: null, year: null, support: [] };
  var panels = $$('[data-panel]', finder);
  var bar = $('[data-bar]', finder);
  var stepLabel = $('[data-step-label]', finder);
  var tutors = [
    { name: 'Daniel K.', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&q=70&auto=format&fit=crop&crop=faces' },
    { name: 'Amara O.', img: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=120&h=120&q=70&auto=format&fit=crop&crop=faces' },
    { name: 'Sophie W.', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&q=70&auto=format&fit=crop&crop=faces' }
  ];
  var supportReason = {
    'ADHD': 'ADHD-aware, short focused tasks',
    'Autism': 'Experienced with autistic learners',
    'Dyslexia': 'Dyslexia-trained',
    'Anxiety': 'Calm, patient style',
    'Not sure': 'Happy to explore what works'
  };

  function goTo(n) {
    panels.forEach(function (p) {
      var on = +p.getAttribute('data-panel') === n;
      p.hidden = !on;
      p.classList.toggle('is-active', on);
    });
    bar.style.width = Math.min(n, 3) / 3 * 100 + '%';
    stepLabel.textContent = n < 4 ? 'Step ' + n + ' of 3' : 'Your matches';
    var first = $('[data-panel="' + n + '"] button, [data-panel="' + n + '"] a', finder);
    if (first && document.activeElement && finder.contains(document.activeElement)) first.focus({ preventScroll: true });
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function renderMatches() {
    var label = (state.year || 'GCSE') + ' ' + (state.subject || 'Maths');
    $('[data-summary]', finder).textContent = label;
    var needs = state.support.filter(function (s) { return s !== 'None'; }).map(function (s) { return supportReason[s]; });
    var exam = /GCSE|A-level/.test(state.year || '');
    var sets = [
      [needs[0] || (label + ' specialist'), 'Free on weekday evenings'],
      [label + ' specialist', needs[1] || needs[0] || (exam ? 'Patient with exam nerves' : 'Makes learning fun')],
      [exam ? 'Exam technique coach' : 'Builds confidence fast', 'Weekend slots']
    ];
    var html = tutors.map(function (t, i) {
      var why = sets[i].map(function (r) { return '<span><svg class="ico"><use href="#i-check"/></svg>' + esc(r) + '</span>'; }).join('');
      return '<li class="match"><img src="' + t.img + '" alt="" width="44" height="44">' +
        '<div><p class="match__name">' + esc(t.name) + '</p><p class="match__why">' + why + '</p></div>' +
        '<span class="verified"><svg class="ico"><use href="#i-shield"/></svg>Verified</span></li>';
    }).join('');
    $('[data-matches]', finder).innerHTML = html;
  }

  finder.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.hasAttribute('data-subject')) {
      state.subject = b.getAttribute('data-subject');
      $$('[data-subject]', finder).forEach(function (c) { c.classList.toggle('is-picked', c === b); });
      setTimeout(function () { goTo(2); }, 180);
    } else if (b.hasAttribute('data-year')) {
      state.year = b.getAttribute('data-year');
      $$('[data-year]', finder).forEach(function (c) { c.classList.toggle('is-picked', c === b); });
      setTimeout(function () { goTo(3); }, 180);
    } else if (b.hasAttribute('data-support')) {
      var v = b.getAttribute('data-support');
      var on = b.getAttribute('aria-pressed') !== 'true';
      if (v === 'None' && on) {
        $$('[data-support]', finder).forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
      } else if (on) {
        $('[data-support="None"]', finder).setAttribute('aria-pressed', 'false');
      }
      b.setAttribute('aria-pressed', String(on));
      state.support = $$('[data-support][aria-pressed="true"]', finder).map(function (c) { return c.getAttribute('data-support'); });
    } else if (b.hasAttribute('data-show')) {
      renderMatches();
      goTo(4);
    } else if (b.hasAttribute('data-back')) {
      var cur = +$('.finder__panel.is-active', finder).getAttribute('data-panel');
      goTo(Math.max(1, cur - 1));
    } else if (b.hasAttribute('data-restart')) {
      state = { subject: null, year: null, support: [] };
      $$('.chip', finder).forEach(function (c) { c.classList.remove('is-picked'); if (c.hasAttribute('aria-pressed')) c.setAttribute('aria-pressed', 'false'); });
      goTo(1);
    }
  });

  /* ---------- Hero verification loop ---------- */
  var verify = $('[data-verify]');
  if (verify && !reduce) {
    var items = $$('.verify__list li', verify);
    var status = $('[data-verify-status]', verify);
    var i = 0;
    var resetAll = function () {
      items.forEach(function (li) { li.classList.remove('is-done', 'is-checking'); });
      status.textContent = 'Running checks…';
      status.classList.add('is-checking');
      i = 0;
    };
    var tickNext = function () {
      if (i > 0) { items[i - 1].classList.remove('is-checking'); items[i - 1].classList.add('is-done'); }
      if (i < items.length) {
        items[i].classList.add('is-checking');
        i++;
        setTimeout(tickNext, 1100);
      } else {
        status.textContent = 'Checks complete · Approved';
        status.classList.remove('is-checking');
        setTimeout(function () { resetAll(); setTimeout(tickNext, 700); }, 4200);
      }
    };
    setTimeout(function () { resetAll(); setTimeout(tickNext, 500); }, 1400);
  }

  /* ---------- Safeguarding story (sticky card + steps) ---------- */
  var vcard = $('[data-vcard]');
  var vsteps = $$('[data-vstep]');
  var vprog = $('[data-vprogress]');
  var vbadge = $('[data-vbadge-text]');
  var ssteps = $$('[data-sstep]');
  function setStory(n) {
    vcard.setAttribute('data-step', n);
    vsteps.forEach(function (li, idx) {
      var k = idx + 1;
      li.classList.toggle('is-done', k < n || (n === 4 && k === 4));
      li.classList.toggle('is-checking', k === n && n !== 4);
      li.querySelector('em').textContent = (k < n || (n === 4 && k === 4)) ? 'Passed' : (k === n ? 'Checking' : 'Pending');
    });
    ssteps.forEach(function (s) { s.classList.toggle('is-active', +s.getAttribute('data-sstep') === n); });
    vprog.style.width = (n === 4 ? 100 : Math.max(0, n - 1) / 3 * 100 + 8) + '%';
    vbadge.textContent = n === 4 ? 'Approved to teach' : 'Checking…';
  }
  if ('IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) setStory(+en.target.getAttribute('data-sstep')); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    ssteps.forEach(function (s) { so.observe(s); });
    setStory(1);
  } else { setStory(4); }

  /* ---------- Sticky mobile CTA ---------- */
  var mcta = $('[data-mcta]');
  var hero = $('.hero');
  var finalSec = $('.final');
  var heroVisible = true, finalVisible = false;
  function updateMcta() {
    var show = !heroVisible && !finalVisible;
    mcta.classList.toggle('is-shown', show);
    mcta.setAttribute('aria-hidden', String(!show));
    $('a', mcta).tabIndex = show ? 0 : -1;
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { heroVisible = en[0].isIntersecting; updateMcta(); }, { threshold: 0.05 }).observe(hero);
    new IntersectionObserver(function (en) { finalVisible = en[0].isIntersecting; updateMcta(); }).observe(finalSec);
  }

  /* ---------- Accordion: smooth open/close ---------- */
  $$('.accordion details').forEach(function (d) {
    var sum = $('summary', d), body = $('.acc__body', d);
    sum.addEventListener('click', function (e) {
      if (reduce || !body.animate) return;
      e.preventDefault();
      if (d.open) {
        var h = body.offsetHeight;
        d.classList.add('closing');
        body.animate([{ height: h + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = function () { d.open = false; d.classList.remove('closing'); };
      } else {
        d.open = true;
        var t = body.offsetHeight;
        body.animate([{ height: '0px', opacity: 0 }, { height: t + 'px', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' });
      }
    });
  });

  /* ---------- Typed lesson summary ---------- */
  var typed = $('[data-typed]');
  function runTyped() {
    if (!typed || typed.dataset.done) return;
    typed.dataset.done = '1';
    var full = typed.getAttribute('data-typed'), n = 0;
    typed.textContent = '';
    typed.classList.add('is-typing');
    (function step() {
      n += 2;
      typed.textContent = full.slice(0, n);
      if (n < full.length) setTimeout(step, 28); else setTimeout(function () { typed.classList.remove('is-typing'); }, 1600);
    })();
  }

  /* ---------- Magnetic buttons ---------- */
  if (finePointer && !reduce) {
    $$('.magnetic').forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * 0.22;
        var y = (e.clientY - r.top - r.height / 2) * 0.3;
        el.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      });
      el.addEventListener('mouseleave', function () {
        el.style.transition = 'transform .5s cubic-bezier(.2,.8,.2,1), background .25s, box-shadow .25s';
        el.style.transform = '';
        setTimeout(function () { el.style.transition = ''; }, 500);
      });
    });
  }

  /* ---------- GSAP motion ---------- */
  var gsap = window.gsap, ST = window.ScrollTrigger;
  if (reduce || !gsap || !ST) {
    if (!reduce) root.classList.add('gsap-failed');
    if (typed && 'IntersectionObserver' in window && !reduce) {
      new IntersectionObserver(function (en, o) { if (en[0].isIntersecting) { runTyped(); o.disconnect(); } }, { threshold: 0.5 }).observe(typed);
    }
    return;
  }
  gsap.registerPlugin(ST); gsap.config({ nullTargetWarn: false });
  var ease = 'expo.out';

  // Hero intro
  var tl = gsap.timeline({ defaults: { ease: ease } });
  tl.to('.hero__title .line__in', { y: 0, duration: 1.3, stagger: 0.12 }, 0.15)
    .to('[data-hero-media]', { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 36px)', duration: 1.6, ease: 'expo.inOut' }, 0)
    .to('[data-hero-fade]', { opacity: 1, y: 0, duration: 1.1, stagger: 0.09 }, 0.45)
    .from('.hero__media .chip-float, .verify', { y: 24, opacity: 0, duration: 1, stagger: 0.12 }, 0.9)
    .from('.nav__inner > *', { y: -16, opacity: 0, duration: 0.9, stagger: 0.08, clearProps: 'opacity,transform' }, 0.1)
    .add(function () { $('[data-hero-media]').style.clipPath = 'none'; });
  // Safety net: never leave the hero hidden (e.g. throttled background tabs)
  setTimeout(function () { if (tl.progress() < 1) tl.progress(1); }, 3200);

  // Hero image parallax
  gsap.to('[data-parallax-hero]', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // Split headings into lines and reveal
  function splitLines(el) {
    var original = el.innerHTML;
    var words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map(function (w) { return '<span class="sw" style="display:inline-block">' + esc(w) + '</span>'; }).join(' ');
    // keep <em> styling for final title
    var emText = (original.match(/<em>(.*?)<\/em>/) || [])[1];
    var spans = $$('.sw', el), lines = [], top = null;
    spans.forEach(function (s) {
      if (emText && s.textContent === emText) s.innerHTML = '<em>' + esc(emText) + '</em>';
      var t = s.offsetTop;
      if (top === null || Math.abs(t - top) > 4) { lines.push([]); top = t; }
      lines[lines.length - 1].push(s.outerHTML);
    });
    el.innerHTML = lines.map(function (l) { return '<span class="split-line"><span class="split-line__in">' + l.join(' ') + '</span></span>'; }).join('');
    return original;
  }
  $$('[data-split]').forEach(function (el) {
    var original = splitLines(el);
    gsap.from($$('.split-line__in', el), {
      yPercent: 110, duration: 1.2, ease: ease, stagger: 0.1,
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      onComplete: function () { el.innerHTML = original; }
    });
  });

  // Generic reveals
  gsap.set('[data-reveal]', { opacity: 0 });
  ST.batch('[data-reveal]', {
    start: 'top 88%', once: true,
    onEnter: function (batch) { gsap.fromTo(batch, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: ease, stagger: 0.1, overwrite: true }); }
  });

  // Image parallax
  $$('[data-parallax]').forEach(function (img) {
    gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // Statement words scrub
  var st = $('[data-words]');
  if (st) {
    st.innerHTML = st.textContent.trim().split(/\s+/).map(function (w) { return '<span class="w">' + esc(w) + '</span>'; }).join(' ');
    gsap.fromTo($$('.w', st), { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: st, start: 'top 80%', end: 'bottom 45%', scrub: true } });
  }

  // How rail
  gsap.to('[data-rail]', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.how__steps', start: 'top 85%', end: 'bottom 60%', scrub: true } });
  gsap.from('.how__n', { scale: 0.4, opacity: 0, duration: 0.9, ease: 'back.out(2)', stagger: 0.15, scrollTrigger: { trigger: '.how__steps', start: 'top 85%', once: true } });

  // Bars
  gsap.from('.spark span', { scaleY: 0, duration: 1.2, ease: ease, stagger: 0.06, scrollTrigger: { trigger: '.spark', start: 'top 90%', once: true } });
  gsap.from('.dbars span', { scaleY: 0, duration: 1.2, ease: ease, stagger: 0.07, scrollTrigger: { trigger: '.dbars', start: 'top 90%', once: true } });

  // Typed summary
  ST.create({ trigger: typed, start: 'top 85%', once: true, onEnter: runTyped });

  // Dashboard tilt
  gsap.fromTo('[data-device]', { rotateX: 24, scale: 0.88, y: 40 }, { rotateX: 0, scale: 1, y: 0, ease: 'none', scrollTrigger: { trigger: '.stage', start: 'top 95%', end: 'top 30%', scrub: true } });
  gsap.from('[data-callout]', { opacity: 0, y: 30, scale: 0.9, duration: 1, ease: 'back.out(1.6)', stagger: 0.18, scrollTrigger: { trigger: '.stage', start: 'top 45%', once: true } });

  // Tiles hover-ish entrance for comparison checks
  gsap.from('.yes', { scale: 0, duration: 0.6, ease: 'back.out(2.5)', stagger: 0.07, scrollTrigger: { trigger: '.ctable', start: 'top 75%', once: true } });

  // Footer wordmark
  gsap.from('.foot__word', { yPercent: 40, opacity: 0, duration: 1.4, ease: ease, scrollTrigger: { trigger: '.foot__word', start: 'top 95%', once: true } });

  window.addEventListener('load', function () { ST.refresh(); });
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
