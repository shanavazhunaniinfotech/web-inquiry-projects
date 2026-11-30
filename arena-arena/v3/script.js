/* Arena Legal Consulting — "Case File" (v3) */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- dates & refs ---------- */
  var now = new Date();
  var months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  var stampDate = String(now.getDate()).padStart(2, '0') + ' ' + months[now.getMonth()] + ' ' + now.getFullYear();
  $$('.js-today').forEach(function (el) { el.textContent = stampDate; });
  $$('.js-year').forEach(function (el) { el.textContent = now.getFullYear(); });
  var ref = 'AR-' + now.getFullYear() + '-' + String(Math.floor(1000 + Math.random() * 8999));
  $$('.js-ref').forEach(function (el) { el.textContent = ref; });

  /* ---------- mobile menu ---------- */
  var menuBtn = $('.menu-btn');
  var drawer = $('#drawer');
  function setMenu(open) {
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    drawer.hidden = !open;
  }
  menuBtn.addEventListener('click', function () { setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'); });
  $$('a', drawer).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !drawer.hidden) { setMenu(false); menuBtn.focus(); } });

  /* ---------- progress rule ---------- */
  var bar = $('.progress span');
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var h = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(scrollY / h, 1) : 0) + ')';
      ticking = false;
    });
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- current nav item ---------- */
  var navLinks = $$('.nav a');
  if ('IntersectionObserver' in window) {
    var secIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.toggle('is-current', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['statement', 'triage', 'proceedings', 'terms', 'counsel', 'questions'].forEach(function (id) { var s = document.getElementById(id); if (s) secIO.observe(s); });
  }

  /* =========================================================
     PRACTICE FILES (placeholders for a general advisory)
     ========================================================= */
  var FILES = {
    contracts: {
      img: '1455390582262-044cdead277a',
      ref: 'A·01', title: 'Contracts &amp; Commercial', status: 'Most requested',
      lead: 'We read it line by line, mark what matters, and tell you plainly what to sign, change or refuse.',
      instructions: ['Supplier, client and service agreements', 'Terms &amp; conditions, NDAs', 'Agency, distribution and licensing', 'Renegotiating or exiting a contract'],
      first: 'Send us the draft. Within one working day you get a marked-up copy with the five clauses that matter most.',
      bring: ['The contract or draft', 'Any emails about it', 'Your signing deadline'],
      fee: 'Fixed fee per review'
    },
    corporate: {
      img: '1462826303086-329426d1aef5',
      ref: 'A·02', title: 'Corporate &amp; Company', status: 'Formation to exit',
      lead: 'From the first shareholder agreement to the last share transfer, set up so it still makes sense in ten years.',
      instructions: ['Company formation and structure', 'Shareholder and partnership agreements', 'Investment rounds and share transfers', 'Restructuring and director duties'],
      first: 'A structuring call to map who owns what, who decides what, and what happens if someone leaves.',
      bring: ['Current articles or statutes', 'Cap table or ownership list', 'Any term sheet received'],
      fee: 'Fixed fee per transaction stage'
    },
    employment: {
      img: '1551135049-8a33b5883817',
      ref: 'A·03', title: 'Employment', status: 'Employers &amp; employees',
      lead: 'Employment problems are personal and time-sensitive. We act quickly, quietly and with a clear sense of the deadlines.',
      instructions: ['Contracts, handbooks and policies', 'Dismissals and settlement agreements', 'Disciplinary and grievance matters', 'Restrictive covenants and departures'],
      first: 'We confirm any statutory deadline on the first call, so nothing is lost while you decide.',
      bring: ['Employment contract', 'Relevant letters or notices', 'A short timeline of events'],
      fee: 'Fixed fee or capped hourly'
    },
    disputes: {
      img: '1505664063603-28e48ca204eb',
      ref: 'A·04', title: 'Disputes &amp; Recovery', status: 'Resolve before you litigate',
      lead: 'Most disputes end with a well-written letter, not a hearing. We start there, and escalate only when it pays.',
      instructions: ['Unpaid invoices and debt recovery', 'Breach of contract claims', 'Letters before action and responses', 'Mediation and settlement'],
      first: 'An honest view of your chances, the likely cost, and whether pursuing it is worth it at all.',
      bring: ['Invoices or the agreement', 'Correspondence with the other side', 'Amount in dispute'],
      fee: 'Fixed fee per stage'
    },
    property: {
      img: '1560520653-9e0e4c89eb11',
      ref: 'A·05', title: 'Property &amp; Leases', status: 'Commercial &amp; private',
      lead: 'Leases and purchases are long commitments written in short sentences. We make sure you know what they mean.',
      instructions: ['Commercial and residential leases', 'Purchase and sale contracts', 'Landlord and tenant disputes', 'Service charges and break clauses'],
      first: 'A review of the key terms: rent, term, break, repair and exit, summarised on a single page.',
      bring: ['Lease or heads of terms', 'Property address', 'Any notices received'],
      fee: 'Fixed fee per document'
    },
    compliance: {
      img: '1586281380349-632531db7ed4',
      ref: 'A·06', title: 'Regulatory &amp; Data', status: 'Clear, proportionate',
      lead: 'Compliance should fit the size of your business. We give you what you need, not a binder you will never open.',
      instructions: ['Data protection and privacy notices', 'Responding to regulator enquiries', 'Data subject access requests', 'Internal policies and training'],
      first: 'A short gap check: what you must have, what you should have, and what can safely wait.',
      bring: ['The letter or request received', 'Existing policies, if any', 'Response deadline'],
      fee: 'Fixed fee per workstream'
    }
  };

  var folder = $('#folder');
  var well = $('.cabinet__well');
  var sits = $$('.sit');
  var tabs = $$('.ftab');
  var current = 'contracts';
  var busy = false;

  function folderHTML(k) {
    var f = FILES[k];
    var li = function (arr) { return arr.map(function (x) { return '<li>' + x + '</li>'; }).join(''); };
    return '' +
      '<div class="folder__photo" aria-hidden="true" style="background-image:url(https://images.unsplash.com/photo-' + f.img + '?auto=format&fit=crop&w=1100&q=60)"></div>' +
      '<header class="folder__head">' +
        '<span class="folder__ref">Practice file ' + f.ref + '</span>' +
        '<h3 class="folder__title">' + f.title + '</h3>' +
        '<span class="folder__status">' + f.status + '</span>' +
      '</header>' +
      '<p class="folder__lead">' + f.lead + '</p>' +
      '<div class="folder__cols">' +
        '<div><h4>Typical instructions</h4><ul>' + li(f.instructions) + '</ul></div>' +
        '<div><h4>Your first step</h4><p>' + f.first + '</p>' +
          '<h4 style="margin-top:22px">Please have ready</h4><ul>' + li(f.bring) + '</ul></div>' +
      '</div>' +
      '<footer class="folder__foot">' +
        '<span class="folder__fee">Fee basis: <b>' + f.fee + '</b></span>' +
        '<a class="btn btn--ink" href="#open" data-open-file="' + k + '">Open this file <span aria-hidden="true">&rarr;</span></a>' +
      '</footer>';
  }

  function syncControls(k) {
    sits.forEach(function (b) { var on = b.dataset.file === k; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
    tabs.forEach(function (t) {
      var on = t.dataset.file === k;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (on) {
        folder.setAttribute('aria-labelledby', t.id);
        var strip = t.parentNode;
        if (strip.scrollWidth > strip.clientWidth) strip.scrollTo({ left: t.offsetLeft - 20, behavior: reduce ? 'auto' : 'smooth' });
      }
    });
  }

  function openFile(k) {
    if (!FILES[k] || k === current || busy) return;
    current = k;
    syncControls(k);
    var g = window.gsap;
    if (!g || reduce) { folder.innerHTML = folderHTML(k); return; }
    busy = true;
    well.style.minHeight = well.offsetHeight + 'px';
    g.to(folder, {
      yPercent: 105, duration: .42, ease: 'power2.in',
      onComplete: function () {
        folder.innerHTML = folderHTML(k);
        g.fromTo(folder, { yPercent: 105 }, {
          yPercent: 0, duration: .7, ease: 'power3.out',
          onComplete: function () { busy = false; well.style.minHeight = ''; }
        });
      }
    });
  }

  folder.innerHTML = folderHTML(current);
  addEventListener('load', function () {
    Object.keys(FILES).forEach(function (k) { var i = new Image(); i.src = 'https://images.unsplash.com/photo-' + FILES[k].img + '?auto=format&fit=crop&w=1100&q=60'; });
  });
  sits.forEach(function (b) { b.addEventListener('click', function () { openFile(b.dataset.file); }); });
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { openFile(t.dataset.file); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      var n = tabs[(i + d + tabs.length) % tabs.length];
      n.focus();
      openFile(n.dataset.file);
    });
  });

  /* "Open this file" pre-selects the intake form */
  var areaSelect = $('#f-area');
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-open-file]');
    if (a && areaSelect) areaSelect.value = a.getAttribute('data-open-file');
  });

  /* =========================================================
     INTAKE FORM (demo only, nothing is sent)
     ========================================================= */
  var form = $('#intake');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.elements.name, email = form.elements.email;
    var okName = name.value.trim().length > 1;
    var okMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    name.setAttribute('aria-invalid', String(!okName));
    email.setAttribute('aria-invalid', String(!okMail));
    $('.intake__err', form).hidden = okName && okMail;
    if (!(okName && okMail)) { (okName ? email : name).focus(); return; }
    form.classList.add('is-sent');
    var done = $('.intake__done', form);
    done.hidden = false;
    if (window.gsap && !reduce) {
      gsap.fromTo($('.stamp', done), { scale: 1.8, opacity: 0, rotate: -2 }, { scale: 1, opacity: .85, rotate: -9, duration: .45, ease: 'power4.in' });
    }
  });

  /* =========================================================
     EMBLEM DRAWING + COUNTERS (IntersectionObserver)
     ========================================================= */
  function countUp(el) {
    var to = +el.dataset.to;
    if (reduce || !to) { el.textContent = to; return; }
    var t0 = performance.now(), dur = 1400;
    (function step(t) {
      var p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        if (el.classList.contains('draw')) el.classList.add('is-drawn');
        if (el.classList.contains('count')) countUp(el);
        io.unobserve(el);
      });
    }, { threshold: .4 });
    $$('.draw, .count').forEach(function (el) { io.observe(el); });
    var photoIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); photoIO.unobserve(en.target); } });
    }, { threshold: .12, rootMargin: '0px 0px -5% 0px' });
    $$('.photo').forEach(function (el) { if (!el.closest('.hero')) photoIO.observe(el); });
  } else {
    $$('.draw').forEach(function (el) { el.classList.add('is-drawn'); });
    $$('.count').forEach(function (el) { el.textContent = el.dataset.to; });
    $$('.photo').forEach(function (el) { el.classList.add('is-in'); });
  }

  /* =========================================================
     MOTION (GSAP) — restrained, scroll-linked
     ========================================================= */
  var steps = $$('.step');
  var lineFill = $('.timeline__line span');

  function revealAll() {
    $$('.redact').forEach(function (r) { r.style.setProperty('--r', '0%'); r.classList.add('is-clear'); });
    steps.forEach(function (s) { s.classList.add('is-inked'); });
    if (lineFill) lineFill.style.setProperty('--p', 1);
    $$('.draw').forEach(function (el) { el.classList.add('is-drawn'); });
    $$('.photo').forEach(function (el) { el.classList.add('is-in'); });
  }

  function initMotion() {
    var g = window.gsap, ST = window.ScrollTrigger;
    if (reduce || !g || !ST) { revealAll(); return; }
    g.registerPlugin(ST);

    /* Hero: lines settle, then the redaction is lifted, then the stamp lands */
    var heroRedact = $('.redact--hero');
    var tl = g.timeline({ delay: .15 });
    tl.add(function () { $$('.hero .photo').forEach(function (p) { p.classList.add('is-in'); }); })
      .from('.hero__title .line', { yPercent: 18, opacity: 0, duration: 1, ease: 'power3.out', stagger: .09 }, .1)
      .from('.hero__meta, .hero__lede, .hero__actions, .docket', { opacity: 0, y: 12, duration: .8, ease: 'power2.out', stagger: .08 }, '-=.6')
      .from('.hero__inset', { opacity: 0, y: 24, duration: 1, ease: 'power3.out' }, '-=.7')
      .from('.hero__cap', { opacity: 0, duration: .9, ease: 'power2.out' }, '-=.6')
      .fromTo(heroRedact, { '--r': '100%' }, { '--r': '0%', duration: 1.15, ease: 'power2.inOut', onComplete: function () { heroRedact.classList.add('is-clear'); } }, '-=.4')
      .fromTo('.stamp--received', { scale: 1.7, opacity: 0 }, { scale: 1, opacity: .9, duration: .4, ease: 'power4.in' }, '-=.2');

    /* Body redactions wipe away with scroll */
    $$('.redact').forEach(function (r) {
      if (r === heroRedact) return;
      /* one-way: once lifted, a redaction stays lifted */
      var max = 0, setR = g.quickTo(r, '--r', { duration: .5, ease: 'power2.out', unit: '%' });
      g.set(r, { '--r': '100%' });
      ST.create({
        trigger: r, start: 'top 84%', end: 'top 58%',
        onUpdate: function (self) {
          if (self.progress <= max) return;
          max = self.progress;
          setR((1 - max) * 100);
          if (max > .98) r.classList.add('is-clear');
        },
        onLeave: function () { max = 1; setR(0); r.classList.add('is-clear'); }
      });
    });

    /* Proceedings: one line drawn, stamps pressed as it passes */
    var tlEl = $('.timeline');
    if (tlEl && lineFill) {
      ST.create({
        trigger: tlEl, start: 'top 72%', end: 'bottom 70%', scrub: .5,
        onUpdate: function (self) {
          var p = self.progress;
          lineFill.style.setProperty('--p', p.toFixed(4));
          steps.forEach(function (s, i) {
            var at = steps.length > 1 ? i / (steps.length - 1) : 0;
            s.classList.toggle('is-inked', p >= at - .02);
          });
        }
      });
    }

    /* Gentle entrance for section heads */
    $$('.sec__head, .exhibit, .clause, .ledger, .person').forEach(function (el) {
      g.from(el, { opacity: 0, y: 18, duration: .9, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });

    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ST.refresh(); });
  }

  if (document.readyState === 'complete') initMotion();
  else addEventListener('load', initMotion);
})();
