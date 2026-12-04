/* Navigator: homepage redesign */
(function () {
  document.documentElement.classList.add('js');
  var body = document.body;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGsap = typeof window.gsap !== 'undefined';

  /* ---------- Logo (animated, from Navigator's own Lottie file) ---------- */
  var brand = document.querySelector('.brand');
  if (window.lottie) {
    try {
      var logoAnim = lottie.loadAnimation({
        container: document.getElementById('logoLottie'),
        renderer: 'svg', loop: false, autoplay: false, path: 'assets/logo.json'
      });
      // Frame 0 = full "Navigator" wordmark; it folds into the "N." mark as you scroll, like the live site.
      var logoCollapsed = false;
      logoAnim.addEventListener('DOMLoaded', function () { logoAnim.goToAndStop(0, true); });
      logoAnim.addEventListener('data_failed', function () { brand.classList.add('no-lottie'); });
      window.addEventListener('scroll', function () {
        var c = window.scrollY > 120;
        if (c === logoCollapsed || !logoAnim.isLoaded) return;
        logoCollapsed = c;
        if (reduce) { logoAnim.goToAndStop(c ? logoAnim.totalFrames - 1 : 0, true); return; }
        logoAnim.setDirection(c ? 1 : -1); logoAnim.play();
      }, { passive: true });
    } catch (e) { brand.classList.add('no-lottie'); }
  } else { brand.classList.add('no-lottie'); }

  /* ---------- Region + language (preview of NZ / ES / Global sites) ---------- */
  var REGIONS = {
    nz: { flag: '🇳🇿', label: 'New Zealand', lang: 'en' },
    es: { flag: '🇪🇸', label: 'España', lang: 'es' },
    global: { flag: '🌐', label: 'Global', lang: 'en' }
  };
  var i18nEls = Array.prototype.slice.call(document.querySelectorAll('[data-es]'));
  i18nEls.forEach(function (el) { el.setAttribute('data-en', el.innerHTML); });

  function setLang(lang) {
    document.documentElement.lang = lang;
    i18nEls.forEach(function (el) { el.innerHTML = el.getAttribute(lang === 'es' ? 'data-es' : 'data-en'); });
    splitHeadings();
  }

  function orderStories(region) {
    var grid = document.getElementById('storiesGrid');
    var items = Array.prototype.slice.call(grid.children);
    var key = region === 'nz' ? 'orderNz' : 'orderEs';
    items.sort(function (a, b) { return a.dataset[key] - b.dataset[key]; });
    items.forEach(function (el, i) { el.classList.toggle('story--big', i === 0); grid.appendChild(el); });
  }

  function setRegion(r, save) {
    if (!REGIONS[r]) r = 'global';
    var cfg = REGIONS[r];
    body.dataset.region = r;
    document.querySelectorAll('[data-show]').forEach(function (el) {
      el.hidden = el.getAttribute('data-show').split(' ').indexOf(r) === -1;
    });
    document.getElementById('regionFlag').textContent = cfg.flag;
    document.getElementById('regionLabel').textContent = cfg.label;
    document.querySelectorAll('[data-set-region]').forEach(function (b) { b.setAttribute('aria-current', b.dataset.setRegion === r); });
    // local office first in the footer
    var nz = document.getElementById('office-nz'), es = document.getElementById('office-es');
    if (r === 'es') nz.parentNode.insertBefore(es, nz); else es.parentNode.insertBefore(nz, es);
    orderStories(r);
    setLang(cfg.lang);
    if (save) try { localStorage.setItem('nav-region', r); } catch (e) {}
    if (hasGsap && window.ScrollTrigger) ScrollTrigger.refresh();
  }

  function detectRegion() {
    var q = new URLSearchParams(location.search).get('region');
    if (q && REGIONS[q]) return q;
    try { var s = localStorage.getItem('nav-region'); if (s && REGIONS[s]) return s; } catch (e) {}
    var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    if (/Auckland|Chatham/.test(tz)) return 'nz';
    if (/Madrid|Canary|Ceuta/.test(tz) || /^es\b/i.test(navigator.language || '')) return 'es';
    return 'global';
  }

  var regionWrap = document.getElementById('region');
  var regionBtn = document.getElementById('regionBtn');
  regionBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = regionWrap.classList.toggle('is-open');
    regionBtn.setAttribute('aria-expanded', open);
  });
  document.addEventListener('click', function () { regionWrap.classList.remove('is-open'); regionBtn.setAttribute('aria-expanded', false); });
  document.querySelectorAll('[data-set-region]').forEach(function (b) {
    b.addEventListener('click', function () { setRegion(b.dataset.setRegion, true); });
  });

  /* ---------- Split headings into words for the reveal ---------- */
  function splitHeadings() {
    document.querySelectorAll('.split').forEach(function (h) {
      var nodes = Array.prototype.slice.call(h.childNodes);
      var out = document.createDocumentFragment();
      nodes.forEach(function (n) {
        if (n.nodeType === 3) {
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { out.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span'); w.className = 'w';
            var i = document.createElement('span'); i.textContent = part; w.appendChild(i); out.appendChild(w);
          });
        } else if (n.classList && n.classList.contains('w')) {
          out.appendChild(n);
        } else {
          var w2 = document.createElement('span'); w2.className = 'w';
          var i2 = document.createElement('span'); i2.appendChild(n); w2.appendChild(i2); out.appendChild(w2);
        }
      });
      h.innerHTML = ''; h.appendChild(out);
      if (h.dataset.shown && hasGsap) gsap.set(h.querySelectorAll('.w>span'), { yPercent: 0 });
    });
  }

  setRegion(detectRegion(), false);

  /* ---------- Live clocks ---------- */
  function tick() {
    document.querySelectorAll('.clock').forEach(function (c) {
      try { c.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: c.dataset.tz }).format(new Date()); } catch (e) {}
    });
  }
  tick(); setInterval(tick, 15000);

  /* ---------- Header state, active nav, mobile bar ---------- */
  var hdr = document.getElementById('hdr'), mbar = document.getElementById('mbar'), book = document.getElementById('book');
  function onScroll() {
    var y = window.scrollY;
    hdr.classList.toggle('is-stuck', y > 40);
    var bookTop = book.getBoundingClientRect().top;
    mbar.classList.toggle('is-on', y > 500 && bookTop > window.innerHeight * .6);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var navLinks = document.querySelectorAll('.nav a');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) navLinks.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['help', 'stories', 'simon', 'packages', 'faq'].forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  var burger = document.getElementById('burger'), mnav = document.getElementById('mnav');
  burger.addEventListener('click', function () {
    var open = mnav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open);
  });
  mnav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { mnav.classList.remove('is-open'); burger.setAttribute('aria-expanded', false); }); });

  /* ---------- Goal pre-select: cards → form ---------- */
  document.querySelectorAll('[data-goal]').forEach(function (a) {
    a.addEventListener('click', function () {
      var r = document.querySelector('#goalChips input[value="' + a.dataset.goal + '"]');
      if (r) r.checked = true;
    });
  });

  /* ---------- Package finder ---------- */
  var pkGrid = document.querySelector('.pk__grid');
  document.querySelectorAll('[data-pick]').forEach(function (b) {
    b.addEventListener('click', function () {
      var same = b.classList.contains('is-on');
      document.querySelectorAll('[data-pick]').forEach(function (x) { x.classList.remove('is-on'); });
      document.querySelectorAll('.pk').forEach(function (p) { p.classList.remove('is-pick'); });
      if (same) { pkGrid.classList.remove('has-pick'); return; }
      b.classList.add('is-on');
      pkGrid.classList.add('has-pick');
      var card = document.getElementById('pk-' + b.dataset.pick);
      card.classList.add('is-pick');
      if (window.innerWidth < 1100) card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    });
  });

  /* ---------- Accordions: one open at a time ---------- */
  document.querySelectorAll('.acc').forEach(function (acc) {
    acc.querySelectorAll('details').forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (d.open) acc.querySelectorAll('details').forEach(function (o) { if (o !== d) o.open = false; });
      });
    });
  });

  /* ---------- Lead form ---------- */
  var form = document.getElementById('leadForm');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    var chips = document.getElementById('goalChips');
    var goal = form.querySelector('input[name="goal"]:checked');
    chips.classList.toggle('is-err', !goal); if (!goal) ok = false;
    ['f-name', 'f-email'].forEach(function (id) {
      var f = document.getElementById(id);
      var bad = !f.value.trim() || (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value));
      f.parentNode.classList.toggle('is-err', bad); if (bad) ok = false;
    });
    if (!ok) { var first = form.querySelector('.is-err input, .is-err'); if (first && first.focus) first.focus(); return; }
    // TODO: connect to Simon's form handler (Webflow form / email service) before launch.
    var okBox = document.getElementById('formOk');
    okBox.hidden = false;
    if (hasGsap && !reduce) gsap.from(okBox.children, { y: 20, opacity: 0, stagger: .08, duration: .6, ease: 'power3.out' });
  });
  form.addEventListener('input', function (e) {
    var p = e.target.closest('.field, .chips'); if (p) p.classList.remove('is-err');
  });

  /* ---------- WhatsApp hint after a short delay ---------- */
  var wa = document.querySelector('.wa');
  setTimeout(function () { wa.classList.add('is-hint'); setTimeout(function () { wa.classList.remove('is-hint'); }, 4500); }, 6000);

  /* ---------- Design notes ("Why this layout?") ---------- */
  var notesBtn = document.getElementById('notesToggle');
  var notesBtnM = document.getElementById('notesToggleM');
  function toggleNotes(on) {
    body.classList.toggle('notes-on', on);
    notesBtn.setAttribute('aria-pressed', on); notesBtnM.setAttribute('aria-pressed', on);
    document.querySelectorAll('.note-pin').forEach(function (n) { n.remove(); });
    if (hasGsap && window.ScrollTrigger) setTimeout(function () { ScrollTrigger.refresh(); }, 50);
    if (!on) return;
    document.querySelectorAll('[data-note]').forEach(function (el, i) {
      var pin = document.createElement('aside');
      pin.className = 'note-pin';
      pin.innerHTML = '<div class="wrap note-pin__in"><span class="note-pin__n">' + (i + 1) + '</span><p><b>Why this is here</b>' + el.getAttribute('data-note') + '</p></div>';
      el.parentNode.insertBefore(pin, el);
    });
  }
  [notesBtn, notesBtnM].forEach(function (b) { b.addEventListener('click', function () { toggleNotes(!body.classList.contains('notes-on')); }); });
  if (new URLSearchParams(location.search).get('notes') === '1') toggleNotes(true);

  /* ---------- Motion (GSAP) ---------- */
  if (!hasGsap || reduce) {
    document.querySelectorAll('.reveal').forEach(function (el) { el.style.opacity = 1; el.style.transform = 'none'; });
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  if (window.MotionPathPlugin) gsap.registerPlugin(MotionPathPlugin);

  // headings: word-by-word rise
  document.querySelectorAll('.split').forEach(function (h) {
    var words = h.querySelectorAll('.w>span');
    gsap.set(words, { yPercent: 110 });
    ScrollTrigger.create({
      trigger: h, start: 'top 88%', once: true,
      onEnter: function () {
        h.dataset.shown = '1';
        gsap.to(h.querySelectorAll('.w>span'), { yPercent: 0, duration: 1, ease: 'expo.out', stagger: .045 });
      }
    });
  });


  // hero: plane along the route + floating chips
  if (window.MotionPathPlugin) {
    gsap.to('#plane', { duration: 6, repeat: -1, ease: 'power1.inOut', yoyo: true,
      motionPath: { path: '#routePath', align: '#routePath', alignOrigin: [0.5, 0.5], autoRotate: true } });
  }
  var draw = document.getElementById('routePath');
  gsap.fromTo(draw, { strokeDashoffset: 300 }, { strokeDashoffset: 0, duration: 6, repeat: -1, ease: 'none' });
  gsap.to('.simon-chip', { y: -10, duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  gsap.to('.story-chip', { y: 10, duration: 3.4, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: .4 });

  // magnetic primary button
  document.querySelectorAll('.magnetic').forEach(function (b) {
    b.addEventListener('mousemove', function (e) {
      var r = b.getBoundingClientRect();
      gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .18, y: (e.clientY - r.top - r.height / 2) * .25, duration: .4, ease: 'power3.out' });
    });
    b.addEventListener('mouseleave', function () { gsap.to(b, { x: 0, y: 0, duration: .6, ease: 'elastic.out(1,.4)' }); });
  });

  // stagger groups
  [['.routes__grid', '.rcard'], ['.steps__list', '.step'], ['.pk__grid', '.pk']].forEach(function (g) {
    var items = document.querySelectorAll(g[0] + ' ' + g[1]);
    items.forEach(function (el) { el.classList.remove('reveal'); });
    gsap.set(items, { opacity: 0, y: 40 });
    ScrollTrigger.create({ trigger: g[0], start: 'top 85%', once: true,
      onEnter: function () { gsap.to(items, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: .1, clearProps: 'transform' }); } });
  });

  // generic reveal
  gsap.utils.toArray('.reveal').forEach(function (el) {
    gsap.to(el, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });

})();
