/* Joyance Partners · homepage interactions */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.dataLayer = window.dataLayer || [];
  function track(ev, data) { window.dataLayer.push(Object.assign({ event: ev }, data || {})); }

  /* ---------- Portfolio data (from joyancepartners.com/portfolio) ---------- */
  var PF = [
    ['Lark', 'Personal Health', 2018, 'US', "A 24/7 digital coach that helps people eat better, move more and stress less.", 1],
    ['Alba', 'Personal Health', 2023, 'EU', 'Microbiome science and AI that help families live healthier lives and prevent chronic disease.', 1],
    ['Elemind', 'Personal Health', 2019, 'US', 'Wearable neurotechnology for faster sleep, on demand.', 0],
    ['Mae', 'Personal Health', 2023, 'US', 'The leading maternal health solution, expanding access to doula support.', 0],
    ['Bubble', 'Beauty', 2019, 'US', 'Modern, affordable, science-backed skincare for young skin.', 1],
    ['Exponent Beauty', 'Beauty', 2023, 'US', 'Keeps anti-aging ingredients at peak potency, clinically proven to benefit skin.', 1],
    ['Dune', 'Beauty', 2023, 'US', 'Suncare clinically proven to "protect and perfect all skin tones."', 0],
    ['Luna Daily', 'Beauty', 2023, 'EU', 'Microbiome-balancing body care for all skin, even your most intimate.', 0],
    ['Mission Barns', 'Food & Drink', 2021, 'US', 'Makes meat, without the animal.', 1],
    ['ALTR', 'Food & Drink', 2023, 'US', 'Removes alcohol at a molecular level, keeping the drink and the ritual intact.', 1],
    ['Meati Foods', 'Food & Drink', 2019, 'US', 'Nutritious, clean, all-natural fungi-based proteins.', 0],
    ['Melati', 'Food & Drink', 2025, 'Asia', 'An alcohol-free aperitif blending 21 Asian botanicals and 700 years of healing.', 0],
    ['Kolibri', 'Techbio', 2023, 'EU', 'Plays music to cells to unlock the cell-culture revolution.', 1],
    ['Epicore Biosystems', 'Techbio', 2018, 'US', 'A proprietary sweat microfluidic sensing platform.', 1],
    ['Bloom', 'Techbio', 2020, 'US', 'Genetically optimized living medicines for neurology and oncology.', 0],
    ['Edifice', 'Techbio', 2021, 'US', 'Measures and improves inflammatory health.', 0],
    ['BioFluff', 'Sustainability', 2022, 'US', 'The first 100% plant-based fur, replacing animal and plastic fur.', 1],
    ['Electric Era', 'Sustainability', 2021, 'US', 'High-power energy storage for rapid, affordable EV fast-charging.', 1],
    ['Cellugy', 'Sustainability', 2024, 'EU', 'Biofabricated materials that replace fossil-based polymers.', 0],
    ['Faircraft', 'Sustainability', 2021, 'EU', 'Stem-cell grown, sustainable alternative to animal leather.', 0]
  ];
  var list = $('#pfList');
  if (list) {
    list.innerHTML = PF.map(function (c) {
      return '<li class="pf__item' + (c[5] ? '' : ' is-hidden') + '" data-sector="' + c[1] + '" data-feat="' + c[5] + '">' +
        '<span class="pf__name">' + c[0] + '</span><span class="pf__desc">' + c[4] + '</span>' +
        '<span class="pf__sec">' + c[1] + '</span><span class="pf__yr">' + c[2] + '</span><span class="pf__rg">' + c[3] + '</span></li>';
    }).join('');
    $$('.pf__filters button').forEach(function (b) {
      b.addEventListener('click', function () { filterPf(b.dataset.filter); });
    });
  }
  function filterPf(f) {
    $$('.pf__filters button').forEach(function (x) {
      var on = x.dataset.filter === f; x.classList.toggle('is-active', on); x.setAttribute('aria-selected', on);
    });
    var shown = $$('.pf__item').filter(function (li) {
      var show = f === 'all' ? li.dataset.feat === '1' : li.dataset.sector === f;
      li.classList.toggle('is-hidden', !show); return show;
    });
    if (window.gsap && !reduce) gsap.fromTo(shown, { opacity: 0, y: 14 }, { opacity: 1, y: 0, stagger: .05, duration: .5, ease: 'power3.out' });
    track('portfolio_filter', { sector: f });
  }

  /* ---------- Focus-area accordion ---------- */
  var cards = $$('.focus__card');
  function openCard(c) { cards.forEach(function (x) { x.classList.toggle('is-open', x === c); x.setAttribute('aria-expanded', x === c); }); }
  cards.forEach(function (c) {
    c.setAttribute('role', 'button');
    c.setAttribute('aria-expanded', c.classList.contains('is-open'));
    var desktop = window.matchMedia('(min-width: 961px) and (hover: hover)');
    c.addEventListener('mouseenter', function () { if (desktop.matches) openCard(c); });
    c.addEventListener('click', function () {
      if (c.classList.contains('is-open')) {
        filterPf(c.dataset.sector);
        var t = $('#portfolio'); scrollToEl(t);
      } else openCard(c);
    });
    c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.click(); } });
  });

  /* ---------- "Joy is…" rotator ---------- */
  var rot = $('.rotator');
  if (rot && !reduce) {
    var words = rot.dataset.words.split('|'), wi = 0;
    setInterval(function () {
      rot.classList.add('out');
      setTimeout(function () { wi = (wi + 1) % words.length; rot.textContent = words[wi]; rot.classList.remove('out'); }, 400);
    }, 3000);
  }

  /* ---------- Fit checker ---------- */
  var fit = { sector: '', stage: '', region: '' };
  var FOCUS = ['Personal Health', 'Beauty', 'Food & Drink', 'Techbio', 'Sustainability'];
  $$('#fitForm input[type=radio]').forEach(function (r) {
    r.addEventListener('change', function () { fit[r.name] = r.value; scoreFit(); });
  });
  function scoreFit() {
    var n = (fit.sector ? 1 : 0) + (fit.stage ? 1 : 0) + (fit.region ? 1 : 0);
    var meter = $('#fitMeter'), txt = $('#fitText'), cta = $('#fitCta');
    if (n < 3) { meter.style.width = (n * 22) + '%'; txt.innerHTML = (3 - n) + ' more to go…'; cta.disabled = true; return; }
    var s = 0;
    if (FOCUS.indexOf(fit.sector) > -1) s += 40; else s += 15;
    if (fit.stage !== 'Series B+') s += 40; else s += 5;
    if (fit.region !== 'Elsewhere') s += 20; else s += 8;
    meter.style.width = s + '%';
    cta.disabled = false;
    var msg;
    if (s >= 95) msg = '<b>Strong fit.</b> ' + fit.sector + ' at ' + fit.stage + ' is right in our sweet spot. Send us your deck today.';
    else if (fit.stage === 'Series B+') msg = '<b>Probably a little late for us.</b> We invest pre-seed to Series A, but we\'d still love to follow your journey. Tell us about it anyway.';
    else if (FOCUS.indexOf(fit.sector) < 0) msg = '<b>Possible fit.</b> You\'re outside our five core areas. If your company cultivates joy through science, make the case in your pitch.';
    else msg = '<b>Good fit.</b> We invest globally and have backed founders far from our hubs. Share your deck.';
    if (fit.region === 'Asia' && /Beauty|Food/.test(fit.sector)) msg += ' <b>Joyance Asia</b> will take a close look.';
    txt.innerHTML = msg;
    track('fit_check_complete', { score: s, sector: fit.sector, stage: fit.stage, region: fit.region });
  }

  /* ---------- Pitch drawer ---------- */
  var drawer = $('#drawer'), form = $('#pitchForm'), step = 1, lastFocus = null;
  var stepsEls = $$('.dstep', form), prog = $('#dProg'), next = $('#dNext'), back = $('#dBack'), err = $('#dErr');
  function openPitch(src) {
    lastFocus = document.activeElement;
    if (fit.sector) $('#pSector').value = fit.sector;
    if (fit.stage) $('#pStage').value = fit.stage;
    if (fit.region) $('#pRegion').value = fit.region;
    if (src && src.dataset && src.dataset.prefillRegion) $('#pRegion').value = src.dataset.prefillRegion;
    drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('drawer-open');
    if (window.__lenis) window.__lenis.stop();
    setTimeout(function () { var f = $('.dstep.is-on input', form); if (f) f.focus(); }, 450);
    track('pitch_open', { source: (src && src.textContent || '').trim().slice(0, 40) });
  }
  function closePitch() {
    drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('drawer-open');
    if (window.__lenis) window.__lenis.start();
    if (lastFocus) lastFocus.focus();
  }
  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-open-pitch]');
    if (o && !o.disabled) { e.preventDefault(); openPitch(o); closeMenu(); return; }
    var c = e.target.closest('[data-close-pitch]');
    if (c) {
      var href = c.getAttribute('href');
      closePitch();
      if (href && href.charAt(0) === '#') { e.preventDefault(); setTimeout(function () { scrollToEl($(href)); }, 300); }
    }
  });
  document.addEventListener('keydown', function (e) {
    if (!drawer.classList.contains('is-open')) return;
    if (e.key === 'Escape') closePitch();
    if (e.key === 'Tab') { // focus trap
      var f = $$('a[href],button:not([disabled]),input,select,textarea', $('.drawer__panel')).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  function showStep(n) {
    step = n;
    stepsEls.forEach(function (s) { s.classList.toggle('is-on', +s.dataset.step === n); });
    $$('#dSteps li').forEach(function (li, i) { li.classList.toggle('is-on', i < n); });
    prog.style.width = (n / 3 * 100) + '%';
    back.hidden = n === 1;
    next.innerHTML = n === 3 ? 'Submit pitch <span class="arr">→</span>' : 'Continue <span class="arr">→</span>';
    err.textContent = '';
    var f = $('.dstep.is-on input, .dstep.is-on select', form); if (f && drawer.classList.contains('is-open')) f.focus();
  }
  function validStep() {
    var ok = true, first = null;
    $$('[data-step="' + step + '"] [required]', form).forEach(function (el) {
      var bad = el.type === 'checkbox' ? !el.checked : !el.value.trim() || (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value));
      var fld = el.closest('.field'); if (fld) fld.classList.toggle('is-bad', bad);
      if (bad) { ok = false; first = first || el; }
    });
    if (!ok) { err.textContent = first.type === 'checkbox' ? 'Please accept the terms to continue.' : 'Please complete the highlighted fields.'; first.focus(); }
    return ok;
  }
  next.addEventListener('click', function () {
    if (!validStep()) return;
    track('pitch_step_complete', { step: step });
    if (step < 3) return showStep(step + 1);
    // Demo submit: wire to Webflow/HubSpot/Airtable endpoint on build
    next.disabled = true; next.textContent = 'Sending…';
    setTimeout(function () {
      $('#sName').textContent = ($('#pName').value.split(' ')[0] || 'founder');
      stepsEls.forEach(function (s) { s.classList.remove('is-on'); });
      $('.dsuccess', form).hidden = false;
      $('.dform__nav', form).hidden = true;
      $('.drawer__progress').style.opacity = 0; $('#dSteps').style.visibility = 'hidden';
      $('.drawer__more').hidden = true;
      err.textContent = '';
      track('pitch_submit', { sector: $('#pSector').value, stage: $('#pStage').value });
    }, 900);
  });
  back.addEventListener('click', function () { showStep(step - 1); });
  form.addEventListener('submit', function (e) { e.preventDefault(); next.click(); });
  form.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type !== 'checkbox') { e.preventDefault(); next.click(); } });
  form.addEventListener('input', function (e) { var f = e.target.closest('.field'); if (f) f.classList.remove('is-bad'); });

  /* ---------- Newsletter ---------- */
  var news = $('#newsForm');
  news.addEventListener('submit', function (e) {
    e.preventDefault();
    var em = $('#newsEmail'), msg = $('.news__msg', news);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value)) { msg.textContent = 'Please enter a valid email address.'; em.focus(); return; }
    msg.textContent = 'You\'re in! Watch your inbox for the next Joyance letter.';
    em.value = ''; track('newsletter_subscribe');
  });

  /* ---------- Testimonials ---------- */
  var qs = $$('#voices blockquote'), vi = 0, dots = $('#vdots'), vt;
  qs.forEach(function (_, i) {
    var d = document.createElement('button'); d.setAttribute('aria-label', 'Show quote ' + (i + 1));
    d.addEventListener('click', function () { showQ(i); }); dots.appendChild(d);
  });
  function showQ(i) {
    vi = (i + qs.length) % qs.length;
    qs.forEach(function (q, k) { q.classList.toggle('is-active', k === vi); });
    $$('button', dots).forEach(function (d, k) { d.classList.toggle('is-active', k === vi); });
    clearInterval(vt); if (!reduce) vt = setInterval(function () { showQ(vi + 1); }, 7000);
  }
  $$('[data-v]').forEach(function (b) { b.addEventListener('click', function () { showQ(vi + +b.dataset.v); }); });
  showQ(0);

  /* ---------- Header + mobile menu + mobile CTA ---------- */
  var header = $('#header'), lastY = 0, mcta = $('#mcta'), burger = $('.burger'), mnav = $('#mnav');
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 10);
    header.classList.toggle('is-hidden', y > 500 && y > lastY && mnav.hidden && !document.body.classList.contains('drawer-open'));
    lastY = y;
    var heroEnd = $('.hero').offsetTop + $('.hero').offsetHeight - 200;
    var nearEnd = y + window.innerHeight > $('#contact').offsetTop + 100;
    mcta.classList.toggle('is-on', y > heroEnd && !nearEnd);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function closeMenu() { mnav.hidden = true; burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () {
    var open = mnav.hidden; mnav.hidden = !open; burger.setAttribute('aria-expanded', open);
  });
  $$('#mnav a').forEach(function (a) { a.addEventListener('click', closeMenu); });

  // active nav
  var navLinks = $$('.nav a');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting) navLinks.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['thesis', 'portfolio', 'team', 'asia', 'insights'].forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }

  function scrollToEl(el) {
    if (!el) return;
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -70 });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a || a.hasAttribute('data-close-pitch')) return;
    var id = a.getAttribute('href'); if (id.length < 2) return;
    var t = $(id); if (!t) return;
    e.preventDefault(); scrollToEl(t);
  });

  /* ---------- Design-rationale annotations ---------- */
  $$('[data-note]').forEach(function (s) {
    var p = s.dataset.note.split('|'), n = document.createElement('div');
    n.className = 'note'; n.setAttribute('role', 'note');
    n.innerHTML = '<b>' + p[0] + '</b>' + p[1];
    s.appendChild(n);
  });
  var nt = $('#notesToggle');
  function setNotes(on) {
    document.body.classList.toggle('notes-on', on); nt.setAttribute('aria-pressed', on);
    $('.notes-toggle__lbl', nt).textContent = on ? 'Hide design rationale' : 'Show design rationale';
  }
  nt.addEventListener('click', function () { setNotes(!document.body.classList.contains('notes-on')); });
  if (/[?&]notes=1/.test(location.search)) setNotes(true);

  /* ---------- Counters (no-GSAP fallback included) ---------- */
  function runCount(el) {
    var to = +el.dataset.to, from = el.hasAttribute('data-plain') ? to - 9 : 0, t0 = null, d = 1600;
    if (reduce) { el.textContent = to; return; }
    function f(t) { t0 = t0 || t; var p = Math.min((t - t0) / d, 1), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(from + (to - from) * e); if (p < 1) requestAnimationFrame(f); }
    requestAnimationFrame(f);
  }
  var counters = $$('.count');
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { runCount(en.target); cio.unobserve(en.target); } }); }, { threshold: .6 });
    counters.forEach(function (c) { cio.observe(c); });
  } else counters.forEach(function (c) { c.textContent = c.dataset.to; });

  /* ---------- Motion (GSAP + Lenis), loaded deferred ---------- */
  window.addEventListener('load', function () {
    if (reduce || !window.gsap) { $$('.rv').forEach(function (e) { e.classList.remove('rv'); }); return; }
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis) {
      var lenis = new Lenis({ lerp: .1, smoothWheel: true });
      window.__lenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
    }

    // split headings into masked words
    $$('.split').forEach(function (h) {
      var walk = function (node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (ch) {
          if (ch.nodeType === 3) {
            var frag = document.createDocumentFragment();
            ch.textContent.split(/(\s+)/).forEach(function (w) {
              if (!w) return;
              if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
              var o = document.createElement('span'); o.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.08em;margin-bottom:-.08em';
              var i = document.createElement('span'); i.className = 'w'; i.style.display = 'inline-block'; i.textContent = w;
              o.appendChild(i); frag.appendChild(o);
            });
            node.replaceChild(frag, ch);
          } else if (ch.nodeType === 1 && !ch.classList.contains('joy')) walk(ch);
          else if (ch.nodeType === 1) { ch.style.display = 'inline-block'; ch.classList.add('w-joy'); }
        });
      };
      walk(h);
    });

    // hero intro
    var heroJoy = $('.hero .joy'); if (heroJoy) heroJoy.style.setProperty('--u', 0);
    var tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.from('.hero .eyebrow', { y: 20, opacity: 0, duration: .8 })
      .from('.hero h1 .w, .hero h1 .w-joy', { yPercent: 110, duration: 1.1, stagger: .06 }, '-=.5')
      .from('.hero .lead, .hero__ctas, .hero__trust', { y: 24, opacity: 0, duration: .9, stagger: .1 }, '-=.7')
      .from('.hero__mosaic .tile', { scale: .86, opacity: 0, duration: 1.2, stagger: .08, ease: 'expo.out' }, .2)
      .add(function () { if (heroJoy) heroJoy.style.setProperty('--u', 1); }, .9);

    // mosaic parallax
    gsap.utils.toArray('.hero__mosaic .tile img').forEach(function (img, i) {
      gsap.fromTo(img, { yPercent: 0, scale: 1.1 }, { yPercent: (i % 2 ? -6 : 6), ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    });

    // section headings
    $$('.section .split').forEach(function (h) {
      var joy = $('.joy', h); if (joy) joy.style.setProperty('--u', 0);
      gsap.from($$('.w, .w-joy', h), { yPercent: 110, duration: 1, stagger: .04, ease: 'power4.out',
        scrollTrigger: { trigger: h, start: 'top 85%', once: true, onEnter: function () { if (joy) setTimeout(function () { joy.style.setProperty('--u', 1); }, 500); } } });
    });

    // generic reveals
    var groups = ['.stats > div', '.focus__card', '.fit__card', '.spot__tile', '.help__card', '.steps li', '.person', '.post', '.news', '.routes a', '.asia__countries li', '.pf__foot', '.globe'];
    groups.forEach(function (sel) {
      var els = $$(sel); if (!els.length) return;
      ScrollTrigger.batch(els, { start: 'top 88%', once: true, onEnter: function (b) {
        gsap.from(b, { y: 40, opacity: 0, duration: 1, stagger: .08, ease: 'power3.out', clearProps: 'transform,opacity' });
      } });
    });
    gsap.from('.pf__item:not(.is-hidden)', { y: 16, opacity: 0, stagger: .05, duration: .6, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: '.pf__list', start: 'top 85%', once: true } });

    // process line draw
    var steps = $('.steps');
    if (steps) gsap.fromTo(steps, { '--p': 0 }, { '--p': 1, ease: 'none', scrollTrigger: { trigger: steps, start: 'top 80%', end: 'top 35%', scrub: true } });

    // final brackets breathe in
    gsap.from('.final__brackets i', { scale: .4, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: '.final', start: 'top 70%', once: true } });

    // magnetic primary buttons (desktop)
    if (window.matchMedia('(hover:hover)').matches) {
      $$('.btn--copper.btn--lg').forEach(function (b) {
        b.addEventListener('mousemove', function (e) { var r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .18, y: (e.clientY - r.top - r.height / 2) * .3, duration: .4 }); });
        b.addEventListener('mouseleave', function () { gsap.to(b, { x: 0, y: 0, duration: .6, ease: 'elastic.out(1,.4)' }); });
      });
    }
    ScrollTrigger.refresh();
  });
})();
