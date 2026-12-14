(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const body = document.body;
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  root.classList.add('js');

  /* ---------- Smooth scroll ---------- */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    if (hasGsap) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }
  const scrollTo = target => {
    const el = typeof target === 'string' ? $(target) : target;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -70 });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id.length < 2) { e.preventDefault(); return; }
    const el = $(id);
    if (!el) return;
    e.preventDefault();
    closeMenu();
    scrollTo(el);
  }));

  /* ---------- Loader + hero intro ---------- */
  const loader = $('#loader');
  const num = $('#loadNum');
  let n = 0;
  const tick = setInterval(() => {
    n = Math.min(100, n + Math.ceil(Math.random() * 14));
    num.textContent = n;
    if (n >= 100) { clearInterval(tick); setTimeout(finishLoad, 250); }
  }, 70);
  function finishLoad() {
    loader.classList.add('done');
    setTimeout(() => loader.remove(), 1100);
    heroIntro();
  }
  function heroIntro() {
    if (!hasGsap || reduce) return;
    gsap.from('.hero__title .row>span', { yPercent: 110, duration: 1.2, ease: 'power4.out', stagger: .08 });
    gsap.from(['.hero .eyebrow', '.hero__lede', '.hero__ctas', '.hero__trust'], { y: 30, opacity: 0, duration: 1, ease: 'power3.out', stagger: .08, delay: .3 });
    gsap.from('.hero__img', { clipPath: 'inset(100% 0 0 0)', duration: 1.4, ease: 'power4.inOut' });
    gsap.from('.hero__img img', { scale: 1.3, duration: 1.8, ease: 'power3.out' });
    gsap.from(['.hero__badge', '.hero__float'], { scale: .6, opacity: 0, duration: 1, ease: 'back.out(1.6)', stagger: .12, delay: .8 });
  }

  /* ---------- Header ---------- */
  const header = $('#header');
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 40);
    header.classList.toggle('hide', y > 600 && y > lastY && !body.classList.contains('menu-open'));
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const burger = $('#burger'), mmenu = $('#mmenu');
  function closeMenu() { mmenu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); body.classList.remove('menu-open'); }
  burger.addEventListener('click', () => {
    const open = !mmenu.classList.contains('open');
    mmenu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    body.classList.toggle('menu-open', open);
  });

  /* ---------- Manifesto split ---------- */
  const man = $('#manifesto');
  man.innerHTML = man.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');
  const words = $$('.w', man);

  /* ---------- Counters ---------- */
  const runCount = el => {
    const to = +el.dataset.to, suf = el.dataset.suffix || '';
    if (reduce) { el.textContent = to + suf; return; }
    const start = performance.now(), dur = 1800;
    const step = t => {
      const p = Math.min(1, (t - start) / dur);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 4))) + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  /* ---------- Scroll animations ---------- */
  if (hasGsap && !reduce) {
    gsap.registerPlugin(ScrollTrigger);

    // generic reveals
    const revealSel = ['.sec-head', '.why__card', '.proj', '.member', '.svc li', '.chips', '.awards li', '.acc details', '.story__cols', '.founders', '.midcta__copy > *', '.stat', '.reviews__side > *', '.footer__top'];
    revealSel.forEach(sel => {
      $$(sel).forEach((el, i) => {
        gsap.from(el, {
          y: 44, opacity: 0, duration: 1.1, ease: 'power3.out', delay: (i % 4) * .08,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true }
        });
      });
    });

    // image clip reveals
    $$('.story__img, .midcta__img, .reviews__video, .compare').forEach(el => {
      gsap.from(el, { clipPath: 'inset(12% 12% 12% 12% round 8px)', duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
    });

    // parallax
    gsap.to('.hero__img img', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    $$('.story__img img, .midcta__img img').forEach(img => {
      gsap.fromTo(img, { scale: 1.15, yPercent: -6 }, { scale: 1.15, yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.parentElement, scrub: true } });
    });

    // counters
    $$('.count').forEach(el => ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => runCount(el) }));

    // manifesto words
    ScrollTrigger.create({
      trigger: man, start: 'top 80%', end: 'bottom 45%', scrub: true,
      onUpdate: s => { const k = Math.round(s.progress * words.length); words.forEach((w, i) => w.classList.toggle('on', i < k)); }
    });

    // process steps
    const steps = $$('.step');
    steps.forEach(st => ScrollTrigger.create({ trigger: st, start: 'top 65%', end: 'bottom 35%', onToggle: s => s.isActive && st.classList.add('on') }));
    gsap.to('#procBar', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '#procList', start: 'top 65%', end: 'bottom 60%', scrub: true } });

    // footer word
    gsap.from('.footer__word', { yPercent: 40, opacity: 0, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: '.footer__word', start: 'top 95%', once: true } });

    addEventListener('load', () => ScrollTrigger.refresh());
  } else {
    // fallbacks
    words.forEach(w => w.classList.add('on'));
    $$('.step').forEach(s => s.classList.add('on'));
    const pb = $('#procBar'); if (pb) pb.style.transform = 'scaleX(1)';
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { runCount(e.target); io.unobserve(e.target); } }), { threshold: .5 });
    $$('.count').forEach(el => io.observe(el));
  }

  /* ---------- Compare slider ---------- */
  const compare = $('#compare'), range = $('#compareRange');
  const setPos = v => compare.style.setProperty('--pos', v + '%');
  range.addEventListener('input', () => setPos(range.value));
  setPos(50);
  if (!reduce) {
    // one-time hint animation when it enters view
    const hint = new IntersectionObserver(es => {
      if (!es[0].isIntersecting) return;
      hint.disconnect();
      let t0 = null;
      const anim = t => {
        if (!t0) t0 = t;
        const p = Math.min(1, (t - t0) / 1800);
        const v = 50 + Math.sin(p * Math.PI * 2) * 18 * (1 - p);
        if (!compare.dataset.touched) { setPos(v); range.value = v; }
        if (p < 1) requestAnimationFrame(anim);
      };
      setTimeout(() => requestAnimationFrame(anim), 700);
    }, { threshold: .5 });
    hint.observe(compare);
  }
  range.addEventListener('pointerdown', () => compare.dataset.touched = 1);

  /* ---------- Testimonials ---------- */
  const quotes = $$('.quote'), qCount = $('#qCount');
  let qi = 0, qTimer;
  const showQ = i => {
    qi = (i + quotes.length) % quotes.length;
    quotes.forEach((q, k) => q.classList.toggle('is-active', k === qi));
    qCount.textContent = String(qi + 1).padStart(2, '0') + ' / ' + String(quotes.length).padStart(2, '0');
  };
  const autoQ = () => { clearInterval(qTimer); qTimer = setInterval(() => showQ(qi + 1), 7000); };
  $('#qPrev').addEventListener('click', () => { showQ(qi - 1); autoQ(); });
  $('#qNext').addEventListener('click', () => { showQ(qi + 1); autoQ(); });
  autoQ();
  $('.play').addEventListener('click', e => { e.currentTarget.innerHTML = '<span class="mono" style="font-size:9px;text-align:center">Video<br>placeholder</span>'; });

  /* ---------- Services hover preview ---------- */
  const svcImgs = [
    'photo-1613490493576-7fde63acd811', 'photo-1600047509807-ba8f99d2cdde', 'photo-1570129477492-45c003edd2be',
    'photo-1600566753190-17f0baa2a6c3', 'photo-1534237710431-e2fc698436d0', 'photo-1503387762-592deb58ef4e'
  ].map(id => `https://images.unsplash.com/${id}?w=600&q=75&auto=format&fit=crop`);
  const prev = $('#svcPreview'), prevImg = $('img', prev);
  if (fine) {
    svcImgs.forEach(src => { const i = new Image(); i.src = src; });
    $$('#svcList li').forEach((li, i) => {
      li.addEventListener('mouseenter', () => { prevImg.src = svcImgs[i]; prev.classList.add('on'); });
      li.addEventListener('mouseleave', () => prev.classList.remove('on'));
    });
  }

  /* ---------- Cursor + magnetic ---------- */
  const cursor = $('#cursor'), cLabel = $('span', cursor);
  if (fine && !reduce) {
    let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
    addEventListener('mousemove', e => { cursor.classList.add('live'); mx = e.clientX; my = e.clientY; prev.style.left = mx + 'px'; prev.style.top = my + 'px'; });
    const loop = () => { cx += (mx - cx) * .2; cy += (my - cy) * .2; cursor.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); };
    loop();
    $$('[data-cursor]').forEach(el => {
      el.addEventListener('mouseenter', () => { cLabel.textContent = el.dataset.cursor; cursor.classList.add('big'); });
      el.addEventListener('mouseleave', () => cursor.classList.remove('big'));
    });
    $$('.magnetic').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${x * .18}px,${y * .3}px)`;
      });
      btn.addEventListener('mouseleave', () => btn.style.transform = '');
    });
  } else cursor.remove();

  /* ---------- Email forms ---------- */
  const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
  const emailForm = (formSel, okSel) => {
    const f = $(formSel), ok = $(okSel);
    f.addEventListener('submit', e => {
      e.preventDefault();
      const inp = $('input', f);
      if (!validEmail(inp.value)) { f.classList.remove('err'); void f.offsetWidth; f.classList.add('err'); inp.focus(); return; }
      f.hidden = true; ok.hidden = false;
      try { sessionStorage.setItem('nv-lead', 1); } catch (_) {}
    });
  };
  emailForm('#guideForm', '#guideOk');
  emailForm('#exitForm', '#exitOk');

  /* ---------- Multi-step form ---------- */
  const wiz = $('#wizard'), steps = $$('.wz', wiz);
  const nextBtn = $('#wzNext'), backBtn = $('#wzBack'), err = $('#wzErr'), bar = $('#wzBar'), lab = $('#wzStep');
  let cur = 1;
  const go = s => {
    cur = s;
    steps.forEach(f => f.classList.toggle('is-active', +f.dataset.step === s));
    bar.style.width = (Math.min(s, 3) / 3 * 100) + '%';
    lab.textContent = `Step ${Math.min(s, 3)} of 3`;
    backBtn.hidden = s === 1;
    $('span', nextBtn).textContent = s === 3 ? 'Request my free call' : 'Continue';
    err.textContent = '';
  };
  const check = () => {
    const f = steps[cur - 1];
    if (cur === 1 && !$('input[name=type]:checked', f)) return 'Please choose a project type.';
    if (cur === 2) {
      if (!$('input[name=budget]:checked', f)) return 'Please pick a rough budget.';
      if (!$('input[name=when]:checked', f)) return 'Please pick a timeframe.';
    }
    if (cur === 3) {
      const name = $('input[name=name]', f), email = $('input[name=email]', f);
      name.classList.toggle('bad', !name.value.trim());
      email.classList.toggle('bad', !validEmail(email.value));
      if (!name.value.trim()) { name.focus(); return 'Please add your name.'; }
      if (!validEmail(email.value)) { email.focus(); return 'Please add a valid email.'; }
    }
    return '';
  };
  nextBtn.addEventListener('click', () => {
    const m = check();
    if (m) { err.textContent = m; return; }
    if (cur < 3) go(cur + 1);
    else { go(4); wiz.classList.add('finished'); try { sessionStorage.setItem('nv-lead', 1); } catch (_) {} }
  });
  backBtn.addEventListener('click', () => go(cur - 1));
  // auto-advance step 1 on choose (fewer clicks)
  $$('input[name=type]', wiz).forEach(r => r.addEventListener('change', () => setTimeout(() => cur === 1 && go(2), 280)));
  $$('input', wiz).forEach(i => i.addEventListener('input', () => { err.textContent = ''; i.classList.remove('bad'); }));

  /* ---------- Floating CTA ---------- */
  const fc = $('#floatCta'), hero = $('.hero'), contact = $('#contact'), footer = $('.footer');
  let heroOut = false, contactIn = false;
  const upd = () => fc.classList.toggle('show', heroOut && !contactIn);
  new IntersectionObserver(([e]) => { heroOut = !e.isIntersecting; upd(); }).observe(hero);
  const ioC = new IntersectionObserver(es => { contactIn = es.some(e => e.isIntersecting) || [contact, footer].some(el => { const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }); upd(); }, { threshold: .05 });
  ioC.observe(contact); ioC.observe(footer);

  /* ---------- Exit intent (desktop, once per session, not for leads) ---------- */
  const exit = $('#exit');
  let armed = false;
  setTimeout(() => armed = true, 12000);
  const seen = () => { try { return sessionStorage.getItem('nv-exit') || sessionStorage.getItem('nv-lead'); } catch (_) { return false; } };
  const openExit = () => {
    if (!armed || seen() || body.classList.contains('notes-on')) return;
    try { sessionStorage.setItem('nv-exit', 1); } catch (_) {}
    exit.hidden = false; lenis && lenis.stop();
  };
  const closeExit = () => { exit.hidden = true; lenis && lenis.start(); };
  if (fine) document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY < 10) openExit(); });
  $('#exitX').addEventListener('click', closeExit);
  exit.addEventListener('click', e => { if (e.target === exit) closeExit(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeExit(); closeMenu(); } });

  /* ---------- Design notes ---------- */
  const nt = $('#notesToggle');
  const setNotes = on => {
    body.classList.toggle('notes-on', on);
    nt.setAttribute('aria-pressed', on);
    $('em', nt).textContent = on ? 'Hide notes' : 'Why this layout';
    if (hasGsap) setTimeout(() => ScrollTrigger.refresh(), 50);
  };
  nt.addEventListener('click', () => setNotes(!body.classList.contains('notes-on')));
  if (/[?&]notes=1/.test(location.search)) setNotes(true);
})();
