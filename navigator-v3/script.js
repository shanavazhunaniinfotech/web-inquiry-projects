/* Navigator v3 */
(function () {
  var d = document, body = d.body, html = d.documentElement;
  html.classList.add('js');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var G = window.gsap, ST = window.ScrollTrigger;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var desktop = function () { return innerWidth > 900; };

  /* ---------- clocks ---------- */
  function tick() {
    $$('.clock').forEach(function (c) {
      try { c.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: c.dataset.tz }).format(new Date()); } catch (e) {}
    });
  }
  tick(); setInterval(tick, 15000);

  /* ---------- smooth scroll ---------- */
  var lenis = null;
  if (G && ST) G.registerPlugin(ST);
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    if (G && ST) {
      lenis.on('scroll', ST.update);
      G.ticker.add(function (t) { lenis.raf(t * 1000); });
      G.ticker.lagSmoothing(0);
    } else (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })();
  }
  function goTo(t) {
    if (!t) return;
    if (lenis) lenis.scrollTo(t, { offset: -90, duration: 1.3 });
    else { var y = t.getBoundingClientRect().top + scrollY - 90; scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' }); }
  }
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href'); if (id.length < 2) return;
      var t = $(id); if (!t) return;
      e.preventDefault(); closeMenu(); goTo(t);
    });
  });

  /* ---------- logo ---------- */
  var brand = $('.brand'), logo = null, collapsed = false;
  if (window.lottie) {
    try {
      logo = lottie.loadAnimation({ container: $('#logoLottie'), renderer: 'svg', loop: false, autoplay: false, path: 'assets/logo.json' });
      logo.addEventListener('DOMLoaded', function () { logo.goToAndStop(0, true); });
      logo.addEventListener('data_failed', function () { brand.classList.add('no-lottie'); });
    } catch (e) { brand.classList.add('no-lottie'); }
  } else brand.classList.add('no-lottie');

  /* ---------- header, sticky bar, active nav ---------- */
  var hdr = $('#hdr'), mbar = $('#mbar'), book = $('#book');
  var navLinks = $$('.nav a'), secs = navLinks.map(function (a) { return $(a.getAttribute('href')); });
  function onScroll() {
    var y = scrollY;
    hdr.classList.toggle('is-stuck', y > 30);
    var bt = book.getBoundingClientRect();
    mbar.classList.toggle('is-on', y > innerHeight * .7 && (bt.top > innerHeight * .6 || bt.bottom < 0));
    if (logo && logo.isLoaded) {
      var c = y > 140;
      if (c !== collapsed) {
        collapsed = c;
        if (reduce) logo.goToAndStop(c ? logo.totalFrames - 1 : 0, true);
        else { logo.setDirection(c ? 1 : -1); logo.play(); }
      }
    }
    var cur = -1;
    secs.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < innerHeight * .4) cur = i; });
    if (cur > -1 && secs[cur].getBoundingClientRect().bottom < 0) cur = -1;
    navLinks.forEach(function (a, i) { a.classList.toggle('is-active', i === cur); });
  }
  addEventListener('scroll', onScroll, { passive: true });

  /* ---------- mobile menu ---------- */
  var mnav = $('#mnav'), burger = $('#burger');
  function closeMenu() { mnav.classList.remove('is-open'); burger.setAttribute('aria-expanded', false); }
  burger.addEventListener('click', function () { burger.setAttribute('aria-expanded', mnav.classList.toggle('is-open')); });

  /* ---------- region + language ---------- */
  var REG = { nz: { f: '🇳🇿', l: 'New Zealand', lang: 'en' }, es: { f: '🇪🇸', l: 'España', lang: 'es' }, global: { f: '🌐', l: 'Global', lang: 'en' } };
  var i18n = $$('[data-es]');
  i18n.forEach(function (el) { el.setAttribute('data-en', el.innerHTML); });
  function setRegion(r, save) {
    if (!REG[r]) r = 'global';
    var c = REG[r]; body.dataset.region = r;
    $$('[data-show]').forEach(function (el) { el.hidden = el.dataset.show.split(' ').indexOf(r) < 0; });
    $('#regionFlag').textContent = c.f; $('#regionLabel').textContent = c.l;
    $$('[data-set-region]').forEach(function (b) { b.setAttribute('aria-current', b.dataset.setRegion === r); });
    var nz = $('#office-nz'), es = $('#office-es');
    if (r === 'es') nz.parentNode.insertBefore(es, nz); else es.parentNode.insertBefore(nz, es);
    html.lang = c.lang;
    i18n.forEach(function (el) { el.innerHTML = el.getAttribute(c.lang === 'es' ? 'data-es' : 'data-en'); });
    // stories: show the most relevant client first
    var tabs = $('#stTabs'), key = r === 'nz' ? 'orderNz' : 'orderEs';
    var bs = $$('[data-story]', tabs).sort(function (a, b) { return a.dataset[key] - b.dataset[key]; });
    bs.forEach(function (b) { tabs.appendChild(b); });
    showStory(+bs[0].dataset.story, true);
    if (save) try { localStorage.setItem('nav3-region', r); } catch (e) {}
    requestAnimationFrame(moveGlider);
    if (ST) setTimeout(function () { ST.refresh(); }, 50);
  }
  function detect() {
    var q = new URLSearchParams(location.search).get('region'); if (REG[q]) return q;
    try { var s = localStorage.getItem('nav3-region'); if (REG[s]) return s; } catch (e) {}
    var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    if (/Auckland|Chatham/.test(tz)) return 'nz';
    if (/Madrid|Canary|Ceuta/.test(tz) || /^es\b/i.test(navigator.language || '')) return 'es';
    return 'global';
  }
  var region = $('#region'), rBtn = $('#regionBtn');
  rBtn.addEventListener('click', function (e) { e.stopPropagation(); rBtn.setAttribute('aria-expanded', region.classList.toggle('is-open')); });
  d.addEventListener('click', function () { region.classList.remove('is-open'); rBtn.setAttribute('aria-expanded', false); });
  $$('[data-set-region]').forEach(function (b) { b.addEventListener('click', function () { setRegion(b.dataset.setRegion, true); }); });

  /* ---------- services: expanding columns ---------- */
  var xcs = $$('.xc');
  function openXc(x) { xcs.forEach(function (o) { o.classList.toggle('is-open', o === x); }); }
  xcs.forEach(function (x) {
    x.addEventListener('pointerenter', function (e) { if (desktop() && e.pointerType === 'mouse') openXc(x); });
    x.addEventListener('click', function (e) { if (!x.classList.contains('is-open') && !e.target.closest('a')) openXc(x); });
    x.setAttribute('tabindex', '0');
    x.addEventListener('focusin', function () { openXc(x); });
  });

  /* ---------- stories: tabs with auto-rotate ---------- */
  var tabsWrap = $('#stTabs'), panels = $$('.sp'), storyIdx = 0, storyTween = null, DUR = 7;
  function showStory(i, silent) {
    storyIdx = i;
    $$('[data-story]').forEach(function (b) {
      var on = +b.dataset.story === i;
      b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1;
      var bar = $('i', b); bar.style.transition = 'none'; bar.style.transform = 'scaleX(0)';
    });
    panels.forEach(function (p) { p.classList.toggle('is-on', +p.dataset.panel === i); });
    runBar();
  }
  function runBar() {
    if (storyTween) storyTween.kill();
    var bar = $('[data-story="' + storyIdx + '"] i');
    if (!G || reduce || !bar) return;
    storyTween = G.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: DUR, ease: 'none', paused: !storyVisible, onComplete: function () {
      var order = $$('[data-story]', tabsWrap), pos = order.findIndex(function (b) { return +b.dataset.story === storyIdx; });
      showStory(+order[(pos + 1) % order.length].dataset.story);
    } });
  }
  var storyVisible = false;
  $$('[data-story]').forEach(function (b) { b.addEventListener('click', function () { showStory(+b.dataset.story); }); });
  var st = $('#st');
  st.addEventListener('pointerenter', function () { if (storyTween) storyTween.pause(); });
  st.addEventListener('pointerleave', function () { if (storyTween && storyVisible) storyTween.resume(); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (en) {
    storyVisible = en[0].isIntersecting;
    if (storyTween) storyVisible ? storyTween.resume() : storyTween.pause();
  }, { threshold: .35 }).observe(st);

  /* ---------- packages: segmented picker ---------- */
  var seg = $('#seg'), glider = $('#segGlider'), pkg = $('#pkg');
  function moveGlider() {
    var on = $('[data-pick].is-on', seg);
    if (!on) { glider.style.opacity = 0; return; }
    glider.style.opacity = 1;
    glider.style.width = on.offsetWidth + 'px';
    glider.style.transform = 'translateX(' + (on.offsetLeft - 5) + 'px)';
  }
  $$('[data-pick]', seg).forEach(function (b) {
    b.addEventListener('click', function () {
      var same = b.classList.contains('is-on');
      $$('[data-pick]', seg).forEach(function (x) { x.classList.remove('is-on'); x.setAttribute('aria-pressed', false); });
      $$('.pk', pkg).forEach(function (p) { p.classList.remove('is-pick'); });
      pkg.classList.toggle('has-pick', !same);
      if (!same) {
        b.classList.add('is-on'); b.setAttribute('aria-pressed', true);
        var c = $('#pk-' + b.dataset.pick); c.classList.add('is-pick');
        if (innerWidth <= 1120) goTo(c);
      }
      moveGlider();
    });
  });
  addEventListener('resize', moveGlider);

  /* ---------- FAQ: one open at a time ---------- */
  var faqs = $$('#acc details');
  faqs.forEach(function (dt) {
    dt.addEventListener('toggle', function () {
      if (dt.open) faqs.forEach(function (o) { if (o !== dt) o.open = false; });
      if (ST) setTimeout(function () { ST.refresh(); }, 60);
    });
  });

  /* ---------- goal → form ---------- */
  var form = $('#form');
  $$('[data-goal]').forEach(function (a) {
    a.addEventListener('click', function () {
      var r = $('input[name="goal"][value="' + a.dataset.goal + '"]', form); if (r) r.checked = true;
      $('#goal').classList.remove('is-err');
    });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true, first = null;
    var goalOk = !!$('input[name="goal"]:checked', form);
    $('#goal').classList.toggle('is-err', !goalOk);
    if (!goalOk) { ok = false; first = $('input[name="goal"]', form); }
    [['f-name', function (v) { return v.trim().length > 1; }], ['f-email', function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); }]].forEach(function (f) {
      var el = $('#' + f[0]), bad = !f[1](el.value);
      el.parentNode.classList.toggle('is-err', bad); el.setAttribute('aria-invalid', bad);
      if (bad) { ok = false; first = first || el; }
    });
    if (!ok) { first.focus({ preventScroll: true }); return; }
    // TODO before launch: send to Simon's form handler (Webflow form / email service).
    var okEl = $('#formOk'); okEl.hidden = false;
    if (G && !reduce) G.from(okEl.children, { y: 20, opacity: 0, stagger: .08, duration: .8, ease: 'expo.out' });
  });
  form.addEventListener('input', function (e) { var f = e.target.closest('.fld'); if (f) f.classList.remove('is-err'); });
  form.addEventListener('change', function (e) { if (e.target.name === 'goal') $('#goal').classList.remove('is-err'); });

  /* ---------- "why this layout?" notes ---------- */
  var nBtn = $('#notesToggle');
  function notes(on) {
    body.classList.toggle('notes-on', on); nBtn.setAttribute('aria-pressed', on);
    $$('.note-pin').forEach(function (n) { n.remove(); });
    if (on) $$('[data-note]').forEach(function (el, i) {
      var p = d.createElement('aside'); p.className = 'note-pin';
      p.innerHTML = '<div class="note-pin__in"><span class="note-pin__n">' + (i + 1) + '</span><p><b>Why this is here</b>' + el.dataset.note + '</p></div>';
      el.parentNode.insertBefore(p, el);
    });
    if (ST) setTimeout(function () { ST.refresh(); }, 60);
  }
  nBtn.addEventListener('click', function () { notes(!body.classList.contains('notes-on')); });
  $('#notesMenu').addEventListener('click', function () { closeMenu(); notes(!body.classList.contains('notes-on')); });

  setRegion(detect(), false);

  /* ---------- motion ---------- */
  var steps = $('.steps');
  if (!G || !ST || reduce) {
    if (steps) steps.classList.add('is-in');
    onScroll(); return;
  }
  // hero intro
  G.set('.h1 em', { '--hl': 0 });
  var tl = G.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('.h1 .rl>*', { yPercent: 110, duration: 1.2, stagger: .1 })
    .to('.h1 em', { '--hl': 1, duration: 1, ease: 'power3.inOut' }, '-=.6')
    .from('.badge, .lead, .hero__ctas, .ticks-row', { y: 24, opacity: 0, duration: 1, stagger: .07 }, .25)
    .from('.bh', { y: 40, opacity: 0, scale: .97, duration: 1.2, stagger: .08 }, .3)
    .from('.hdr__in > *', { y: -16, opacity: 0, duration: .9, stagger: .06 }, .1);

  // section reveals (class based, so they never fight hover/pick states)
  var groups = ['.sh > *', '.trust', '.xc', '.bt', '.steps li', '.st__tabs button', '.st__panels',
    '.simon__img', '.simon__copy > *', '.seg', '.pk', '.faq__grid > div:first-child > *', '.acc details',
    '.book__card', '.ftr__top > *'];
  var rvs = [];
  groups.forEach(function (sel) {
    var els = $$(sel);
    els.forEach(function (el) {
      var sib = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.classList.add('rv'); el.style.transitionDelay = Math.min(sib, 6) * 0.08 + 's'; rvs.push(el);
    });
  });
  var io = new IntersectionObserver(function (en) {
    en.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target; io.unobserve(el); el.classList.add('in');
      setTimeout(function () { el.classList.remove('rv', 'in'); el.style.transitionDelay = ''; }, 1700);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  rvs.forEach(function (el) { io.observe(el); });
  if (steps) ST.create({ trigger: steps, start: 'top 80%', once: true, onEnter: function () { steps.classList.add('is-in'); } });
  // gentle parallax on Simon
  G.fromTo('.simon__img img', { yPercent: -6 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.simon__img', start: 'top bottom', end: 'bottom top', scrub: true } });
  // route draw in the "why" hero tile
  var rp = $('.bt__route path');
  if (rp && rp.getTotalLength) {
    var L = rp.getTotalLength();
    G.fromTo(rp, { strokeDashoffset: L * 2 }, { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut', scrollTrigger: { trigger: '.bt--a', start: 'top 80%', once: true } });
  }
  onScroll();
  addEventListener('load', function () { ST.refresh(); });
})();
