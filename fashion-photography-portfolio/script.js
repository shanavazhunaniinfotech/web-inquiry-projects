/* Maison Obscura v2 — interactions */
(function () {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const body = document.body;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  initCart(); initClocks(); initMenu(); initChips();

  if (!window.gsap || !window.ScrollTrigger) {
    const a = $('.aperture'); if (a) a.remove();
    body.classList.remove('is-loading');
    $$('video').forEach((v) => { v.autoplay = true; v.play().catch(() => {}); });
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  /* ---------- Smooth scroll ---------- */
  let lenis = null;
  if (window.Lenis && !reduced) {
    lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }
  window.__lenis = lenis;
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    const t = id === '#top' ? 0 : $(id);
    if (t === null) return;
    e.preventDefault();
    body.classList.remove('menu-open');
    if (a.dataset.type) selectChip(a.dataset.type);
    if (lenis) lenis.scrollTo(t, { duration: 1.8 });
    else window.scrollTo({ top: t === 0 ? 0 : t.offsetTop, behavior: 'smooth' });
  }));

  /* ---------- Word splitting for focus-pull text ---------- */
  function splitWords(el) {
    const walk = (node) => {
      Array.from(node.childNodes).forEach((n) => {
        if (n.nodeType === 3) {
          const parts = n.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) frag.appendChild(document.createTextNode(' '));
            else { const s = document.createElement('span'); s.className = 'fw'; s.style.display = 'inline-block'; s.textContent = p; frag.appendChild(s); }
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
      });
    };
    walk(el);
    return $$('.fw', el);
  }
  const focusEls = $$('[data-focus]').map((el) => ({ el, words: splitWords(el) }));
  focusEls.forEach(({ words }) => gsap.set(words, { opacity: 0, filter: 'blur(14px)', yPercent: 18 }));
  const focusIn = (words, delay = 0) => gsap.to(words, { opacity: 1, filter: 'blur(0px)', yPercent: 0, duration: 1.5, ease: 'expo.out', stagger: 0.045, delay });

  /* ---------- Aperture loader + hero focus pull ---------- */
  const heroV = $('.hero__video');
  const heroWords = focusEls.filter((f) => f.el.closest('.hero')).flatMap((f) => f.words);
  gsap.set(heroV, { filter: 'blur(22px) brightness(1.7) saturate(.4)', scale: 1.18 });
  gsap.set('.hero__vf, .hero__meter, .eyebrow, .hero__ctas, .nav', { opacity: 0 });

  const stops = [22, 16, 11, 8, 5.6, 4, 2.8, 2, 1.4];
  const isos = [100, 200, 400, 800, 400];
  const ld = { f: 0, i: 0 };
  const intro = gsap.timeline({ paused: true });
  intro
    .fromTo('.aperture__ring', { scale: 0.4, rotate: -90, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 1.2, ease: 'expo.out' }, 0)
    .to(ld, { f: stops.length - 1, i: isos.length - 1, duration: 1.8, ease: 'power2.inOut', onUpdate: () => {
      $('.js-fstop').textContent = stops[Math.round(ld.f)];
      $('.js-iso').textContent = isos[Math.round(ld.i)];
    } }, 0.2)
    .to('.aperture', { '--r': '26px', duration: 0.9, ease: 'expo.out' }, 0.6)
    .to('.aperture__ring', { rotate: 120, duration: 2.2, ease: 'power2.inOut' }, 0.4)
    .to('.aperture__ring', { scale: 9, opacity: 0, duration: 1.4, ease: 'expo.in' }, 2.1)
    .to('.aperture__read', { opacity: 0, duration: 0.4 }, 2.2)
    .to('.aperture', { '--r': '150vmax', duration: 1.6, ease: 'expo.inOut' }, 2.25)
    .to(heroV, { filter: 'blur(0px) brightness(1) saturate(1)', scale: 1, duration: 2.6, ease: 'expo.out' }, 2.6)
    .add(() => focusIn(heroWords), 2.9)
    .to('.hero__vf, .hero__meter, .eyebrow, .hero__ctas, .nav', { opacity: 1, duration: 1.2, stagger: 0.08 }, 3.3)
    .from('.hc', { scale: 2.4, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: 0.05 }, 3.1)
    .add(() => { $('.aperture').remove(); body.classList.remove('is-loading'); if (lenis) lenis.start(); ScrollTrigger.refresh(); }, 3.9);

  let started = false;
  const go = () => { if (started) return; started = true; intro.play(); };
  if (heroV.readyState >= 2) go(); else { heroV.addEventListener('loadeddata', go, { once: true }); setTimeout(go, 2500); }
  heroV.play().catch(() => {});

  /* ---------- Hero viewfinder ---------- */
  const tc = $('.js-tc'); const t0 = performance.now();
  const fmtTC = (sec) => { const f = Math.floor((sec % 1) * 24); const s = Math.floor(sec) % 60; const m = Math.floor(sec / 60) % 60; const h = Math.floor(sec / 3600); return [h, m, s, f].map((n) => String(n).padStart(2, '0')).join(':'); };
  gsap.ticker.add(() => { tc.textContent = fmtTC((performance.now() - t0) / 1000); });

  const hero = $('.hero'), af = $('.hero__af'), vfBox = $('.hero__vf');
  const afx = gsap.quickTo(af, 'x', { duration: 0.9, ease: 'power3' });
  const afy = gsap.quickTo(af, 'y', { duration: 0.9, ease: 'power3' });
  const setAF = (x, y) => { const r = vfBox.getBoundingClientRect(); afx(gsap.utils.clamp(40, r.width - 40, x - r.left)); afy(gsap.utils.clamp(30, r.height - 30, y - r.top)); };
  setAF(innerWidth * 0.52, innerHeight * 0.42);
  const fs = ['1.4', '2.0', '2.8', '4.0', '5.6'], sh = ['1/1000', '1/500', '1/250', '1/125', '1/60'];
  hero.addEventListener('mousemove', (e) => {
    setAF(e.clientX, e.clientY);
    $('.js-h-f').textContent = fs[Math.min(4, Math.floor((e.clientX / innerWidth) * 5))];
    $('.js-h-sh').textContent = sh[Math.min(4, Math.floor((e.clientY / innerHeight) * 5))];
  });
  gsap.timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } })
    .to(heroV, { scale: 1.12, yPercent: 8, ease: 'none' }, 0)
    .to('.hero__content', { yPercent: -18, opacity: 0, filter: 'blur(10px)', ease: 'none' }, 0)
    .to('.hero__vf, .hero__meter', { opacity: 0, ease: 'none' }, 0);

  /* ---------- Generic focus-pull on scroll ---------- */
  focusEls.filter((f) => !f.el.closest('.hero')).forEach(({ el, words }) => {
    ScrollTrigger.create({ trigger: el, start: 'top 86%', once: true, onEnter: () => focusIn(words) });
  });
  $$('.kicker').forEach((k) => gsap.from(k, { opacity: 0, x: -20, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: k, start: 'top 90%' } }));

  /* ---------- Play videos only while visible ---------- */
  const autoVids = $$('.sw--video video, .wed__arch video, .bts video, .contact__video');
  const io = new IntersectionObserver((ents) => ents.forEach((en) => {
    const v = en.target;
    if (en.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
  }), { rootMargin: '120px' });
  autoVids.forEach((v) => io.observe(v));

  /* ---------- Disciplines: video-in-type ---------- */
  const rows = $$('.disc__row'), kv = $$('.knock__video'), word = $('.js-knock-word');
  let activeKey = 'swim', knockVisible = false, hoverLock = false;
  function setDisc(key) {
    if (key === activeKey) return;
    activeKey = key;
    const row = rows.find((r) => r.dataset.key === key);
    rows.forEach((r) => r.classList.toggle('is-active', r === row));
    kv.forEach((v) => {
      const on = v.dataset.key === key;
      v.classList.toggle('is-on', on);
      if (on) { v.preload = 'auto'; if (knockVisible) v.play().catch(() => {}); } else setTimeout(() => { if (!v.classList.contains('is-on')) v.pause(); }, 900);
    });
    gsap.timeline()
      .to(word, { filter: 'blur(18px)', opacity: 0, scale: 0.96, duration: 0.35, ease: 'power2.in' })
      .add(() => { word.textContent = row.dataset.word; })
      .to(word, { filter: 'blur(0px)', opacity: 1, scale: 1, duration: 0.9, ease: 'expo.out' });
  }
  rows.forEach((r) => {
    r.addEventListener('mouseenter', () => { hoverLock = true; setDisc(r.dataset.key); });
    r.addEventListener('mouseleave', () => { hoverLock = false; });
    r.addEventListener('click', () => setDisc(r.dataset.key));
  });
  ScrollTrigger.create({
    trigger: '.knock', start: 'top bottom', end: 'bottom top',
    onToggle: (s) => { knockVisible = s.isActive; const v = kv.find((x) => x.classList.contains('is-on')); if (v) s.isActive ? v.play().catch(() => {}) : v.pause(); }
  });
  const keys = rows.map((r) => r.dataset.key);
  setInterval(() => { if (knockVisible && !hoverLock) setDisc(keys[(keys.indexOf(activeKey) + 1) % keys.length]); }, 4800);
  gsap.fromTo('.knock__mask span', { letterSpacing: '0.04em', scale: 0.86 }, { letterSpacing: '-0.065em', scale: 1, ease: 'none', scrollTrigger: { trigger: '.knock', start: 'top bottom', end: 'center 55%', scrub: true } });
  gsap.fromTo('.knock', { clipPath: 'inset(0 8% 0 8%)' }, { clipPath: 'inset(0 0% 0 0%)', ease: 'none', scrollTrigger: { trigger: '.knock', start: 'top bottom', end: 'center 55%', scrub: true } });

  /* ---------- Sequence Nº 01 (pinned) ---------- */
  const seqV = $$('.seq__v'), caps = $$('.seq__cap'), seqTC = $('.js-seq-tc');
  let capI = 0;
  ScrollTrigger.create({ trigger: '.seq', start: 'top bottom', end: 'bottom top', onToggle: (s) => seqV.forEach((v) => s.isActive ? v.play().catch(() => {}) : v.pause()) });
  const seqTl = gsap.timeline({
    scrollTrigger: {
      trigger: '.seq', start: 'top top', end: () => '+=' + innerHeight * 3, pin: '.seq__pin', scrub: 1, anticipatePin: 1,
      onUpdate: (s) => {
        const p = s.progress;
        gsap.set('.js-seq-bar', { scaleX: p });
        seqTC.textContent = fmtTC(p * 18);
        const i = p < 0.4 ? 0 : p < 0.72 ? 1 : 2;
        if (i !== capI) { capI = i; caps.forEach((c, k) => c.classList.toggle('is-on', k === i)); }
      }
    }
  });
  seqTl
    .to('.seq__frame', { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut', duration: 0.3 }, 0)
    .fromTo('.seq__v--a', { scale: 1.25 }, { scale: 1, ease: 'none', duration: 0.4 }, 0)
    .from('.seq__title', { yPercent: 40, opacity: 0, filter: 'blur(12px)', duration: 0.15 }, 0.05)
    .to('.seq__v--b', { opacity: 1, duration: 0.06 }, 0.38)
    .fromTo('.seq__v--b', { scale: 1.15, filter: 'brightness(2.2)' }, { scale: 1, filter: 'brightness(1)', duration: 0.2, ease: 'none' }, 0.38)
    .to('.seq__v--c', { opacity: 1, duration: 0.06 }, 0.7)
    .fromTo('.seq__v--c', { scale: 1.2, filter: 'blur(10px)' }, { scale: 1, filter: 'blur(0px)', duration: 0.2, ease: 'none' }, 0.7)
    .to('.seq__frame', { clipPath: 'inset(6% 6% 6% 6%)', duration: 0.1, ease: 'power2.in' }, 0.9);

  /* ---------- Strip reveal ---------- */
  const N = 6;
  $$('[data-strips]').forEach((fig) => {
    const img = fig.querySelector('img');
    const wrap = document.createElement('div');
    wrap.className = 'strip-wrap';
    img.parentNode.insertBefore(wrap, img); wrap.appendChild(img);
    gsap.set(img, { opacity: 0 });
    ScrollTrigger.create({
      trigger: fig, start: 'top 92%', once: true, onEnter: () => {
        const clones = [];
        for (let k = 0; k < N; k++) {
          const c = img.cloneNode(); c.className = 'strip'; c.removeAttribute('loading'); c.alt = '';
          c.style.clipPath = `inset(0 ${100 - (k + 1) * (100 / N) - 0.2}% 0 ${k * (100 / N)}%)`;
          wrap.appendChild(c); clones.push(c);
        }
        gsap.timeline({ onComplete: () => { gsap.set(img, { opacity: 1 }); clones.forEach((c) => c.remove()); } })
          .fromTo(clones, { yPercent: (k) => (k % 2 ? -100 : 100), scale: 1.25 }, { yPercent: 0, scale: 1, duration: 1.25, ease: 'expo.inOut', stagger: { each: 0.05, from: 'center' } });
      }
    });
    gsap.to(wrap, { yPercent: -6, ease: 'none', scrollTrigger: { trigger: fig, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  $$('.sw figcaption').forEach((c) => gsap.from(c, { opacity: 0, y: 14, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: c, start: 'top 95%' } }));
  gsap.from('.sw--video', { clipPath: 'circle(0% at 50% 50%)', duration: 1.8, ease: 'expo.inOut', scrollTrigger: { trigger: '.sw--video', start: 'top 80%' } });

  /* ---------- Water-ripple hover ---------- */
  const disp = $('#ripple feDisplacementMap'), turb = $('#ripple feTurbulence');
  if (fine && disp) {
    const rp = { s: 0, f: 0.006 };
    let rpTween;
    $$('[data-ripple]').forEach((el) => {
      const img = () => el.querySelector('img:not(.strip)');
      el.addEventListener('mouseenter', () => {
        const i = img(); if (!i) return;
        i.style.filter = 'url(#ripple)';
        rpTween && rpTween.kill();
        rpTween = gsap.timeline({ onUpdate: () => { disp.setAttribute('scale', rp.s); turb.setAttribute('baseFrequency', `${rp.f} ${rp.f * 5}`); } })
          .fromTo(rp, { s: 0, f: 0.004 }, { s: 34, f: 0.009, duration: 0.5, ease: 'power2.out' })
          .to(rp, { s: 0, f: 0.004, duration: 1.4, ease: 'power3.out' });
      });
      el.addEventListener('mouseleave', () => { const i = img(); if (i) i.style.filter = ''; });
    });
  }

  /* ---------- Drag reel with inertia + focus ---------- */
  const vp = $('.reel__viewport'), track = $('.reel__track'), cards = $$('.rc'), rbar = $('.js-reel-bar');
  let x = 0, tx = 0, min = 0, down = false, sx = 0, stx = 0, vel = 0, lastX = 0, moved = 0;
  const bounds = () => { min = Math.min(0, vp.clientWidth - track.scrollWidth); tx = gsap.utils.clamp(min, 0, tx); };
  bounds(); window.addEventListener('resize', bounds);
  vp.addEventListener('pointerdown', (e) => { down = true; moved = 0; sx = e.clientX; stx = tx; lastX = e.clientX; vel = 0; vp.classList.add('is-grabbing'); });
  window.addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx));
    tx = gsap.utils.clamp(min - 80, 80, stx + dx * 1.2); vel = e.clientX - lastX; lastX = e.clientX;
  });
  window.addEventListener('pointerup', () => { if (!down) return; down = false; vp.classList.remove('is-grabbing'); tx = gsap.utils.clamp(min, 0, tx + vel * 14); });
  vp.addEventListener('wheel', (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); tx = gsap.utils.clamp(min, 0, tx - e.deltaX); } }, { passive: false });
  gsap.ticker.add(() => {
    x += (tx - x) * 0.09;
    gsap.set(track, { x });
    const p = min ? x / min : 0;
    rbar.style.transform = `translateX(${p * 400}%)`;
    const c = innerWidth / 2;
    cards.forEach((card) => {
      const r = card.getBoundingClientRect();
      const d = Math.min(1, Math.abs(r.left + r.width / 2 - c) / innerWidth);
      card.style.setProperty('--f', d.toFixed(3));
    });
  });
  const playCard = (card, on) => { const v = card.querySelector('video'); card.classList.toggle('is-playing', on); if (on) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); };
  if (fine) {
    cards.forEach((card) => { card.addEventListener('mouseenter', () => playCard(card, true)); card.addEventListener('mouseleave', () => playCard(card, false)); });
  } else {
    const rio = new IntersectionObserver((ents) => ents.forEach((en) => playCard(en.target, en.intersectionRatio > 0.6)), { threshold: [0, 0.6, 1] });
    cards.forEach((c) => rio.observe(c));
  }
  gsap.from(cards, { x: 260, duration: 1.8, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: '.reel', start: 'top 70%' } });

  /* ---------- Wedding ---------- */
  gsap.fromTo('.wed__arch', { clipPath: 'inset(100% 0 0 0 round 999px 999px 0 0)' }, { clipPath: 'inset(0% 0 0 0 round 999px 999px 0 0)', duration: 2, ease: 'expo.inOut', scrollTrigger: { trigger: '.wed__arch', start: 'top 80%' } });
  gsap.to('.wed__arch video', { scale: 1, ease: 'none', scrollTrigger: { trigger: '.wed__arch', start: 'top bottom', end: 'bottom top', scrub: true } });
  $$('[data-develop] img').forEach((im, k) => {
    gsap.fromTo(im, { filter: 'grayscale(1) sepia(.6) brightness(2.3) contrast(.45) blur(8px)' }, { filter: 'grayscale(0) sepia(0) brightness(1) contrast(1) blur(0px)', duration: 2.8, ease: 'power2.out', delay: (k % 4) * 0.18, scrollTrigger: { trigger: '.wed__row', start: 'top 80%' } });
  });
  gsap.from('.wed__facts li', { opacity: 0, x: 30, duration: 1, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.wed__facts', start: 'top 88%' } });

  /* ---------- Behind the lens: focus pull on scroll ---------- */
  gsap.fromTo('.bts__media video', { scale: 1.25, filter: 'blur(10px)' }, { scale: 1, filter: 'blur(0px)', ease: 'none', scrollTrigger: { trigger: '.bts__media', start: 'top bottom', end: 'center center', scrub: true } });
  $$('.steps li').forEach((li, k) => ScrollTrigger.create({ trigger: '.steps', start: 'top 85%', once: true, onEnter: () => setTimeout(() => li.classList.add('is-in'), k * 160) }));
  gsap.from('.steps li > *', { opacity: 0, y: 20, duration: 1, stagger: 0.05, ease: 'power3.out', scrollTrigger: { trigger: '.steps', start: 'top 85%' } });

  /* ---------- Prints & contact ---------- */
  gsap.from('.print__img', { clipPath: 'inset(50% 50% 50% 50%)', duration: 1.6, ease: 'expo.inOut', stagger: 0.12, scrollTrigger: { trigger: '.prints__row', start: 'top 82%' } });
  gsap.from('.print__img img', { scale: 1.4, duration: 2.2, ease: 'expo.out', stagger: 0.12, scrollTrigger: { trigger: '.prints__row', start: 'top 82%' } });
  gsap.fromTo('.contact__video', { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  gsap.from('.footer__word', { letterSpacing: '0.2em', opacity: 0, duration: 2, ease: 'expo.out', scrollTrigger: { trigger: '.footer', start: 'top 95%' } });

  /* ---------- Nav hide/show ---------- */
  let lastY = 0; const nav = $('.nav');
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => { const y = s.scroll(); nav.classList.toggle('is-hidden', y > 400 && y > lastY && !body.classList.contains('menu-open')); lastY = y; } });

  /* ---------- Viewfinder cursor ---------- */
  if (fine) {
    const vf = $('.vf'), lab = $('.vf__label');
    const cx = gsap.quickTo(vf, 'x', { duration: 0.35, ease: 'power3' }), cy = gsap.quickTo(vf, 'y', { duration: 0.35, ease: 'power3' });
    let shown = false;
    window.addEventListener('mousemove', (e) => { if (!shown) { shown = true; gsap.to(vf, { opacity: 1, duration: 0.4 }); } cx(e.clientX); cy(e.clientY); });
    document.addEventListener('mouseover', (e) => {
      vf.classList.remove('is-link', 'is-media', 'is-drag');
      const t = e.target;
      if (t.closest('.reel__viewport')) { vf.classList.add('is-drag'); lab.textContent = 'Drag'; }
      else if (t.closest('a, button, .disc__row, .chip')) vf.classList.add('is-link');
      else if (t.closest('[data-ripple], [data-develop], .sw--video, .wed__arch, .bts__media')) { vf.classList.add('is-media'); lab.textContent = t.closest('video, .sw--video, .wed__arch, .bts__media') ? 'Rolling' : 'Focus'; }
    });
    window.addEventListener('mousedown', () => vf.classList.add('is-down'));
    window.addEventListener('mouseup', () => vf.classList.remove('is-down'));
    document.addEventListener('mouseleave', () => gsap.to(vf, { opacity: 0, duration: 0.3 }));
    document.addEventListener('mouseenter', () => gsap.to(vf, { opacity: 1, duration: 0.3 }));
    const st = document.createElement('style'); st.textContent = 'html, a, button, .disc__row, .reel__viewport { cursor: none !important; }'; document.head.appendChild(st);
  }

  window.addEventListener('load', () => { bounds(); ScrollTrigger.refresh(); });

  /* ================= helpers ================= */
  function initMenu() {
    const b = $('.nav__burger'); b && b.addEventListener('click', () => body.classList.toggle('menu-open'));
    $$('.mmenu a').forEach((a) => a.addEventListener('click', () => body.classList.remove('menu-open')));
  }
  function selectChip(type) {
    $$('.chip').forEach((c) => c.classList.toggle('is-on', c.dataset.type === type));
    const m = $('.js-mail'); if (m) m.href = 'mailto:studio@maisonobscura.example?subject=' + encodeURIComponent(type + ' enquiry');
  }
  function initChips() { $$('.chip').forEach((c) => c.addEventListener('click', () => selectChip(c.dataset.type))); }
  function initClocks() {
    const fmt = (tz) => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz }).format(new Date());
    const tick = () => { [['.js-t-paris', 'Europe/Paris'], ['.js-t-ny', 'America/New_York'], ['.js-t-dxb', 'Asia/Dubai']].forEach(([s, tz]) => { const el = $(s); if (el) el.textContent = fmt(tz); }); };
    tick(); setInterval(tick, 15000);
  }
  function initCart() {
    const U = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=200&h=250&q=70`;
    const P = {
      p1: { name: 'Into the Swell', meta: '50 × 70 cm · Ed. 07/25', price: 680, img: 'media/s-ocean.jpg' },
      p2: { name: 'Blue Hour, Linen', meta: '60 × 80 cm · Ed. 12/25', price: 740, img: 'media/s-coast.jpg' },
      p3: { name: 'The Veil', meta: '50 × 70 cm · Ed. 03/25', price: 820, img: U('1537633552985-df8429e8048b') },
      u1: { name: 'Museum Frame', price: 240, img: 'media/s-sunset.jpg', frame: true, up: 'Hand-built oak, UV glass' },
      u2: { name: 'Overhead, the Float', price: 380, img: 'media/s-poolside.jpg', up: '30 × 40 cm companion print' },
      u3: { name: 'Archive Box', price: 60, img: 'media/s-mesa2.jpg', up: 'Signed certificate inside' },
      u4: { name: 'White-glove Hanging', price: 120, img: 'media/s-studio.jpg', up: 'Installed by our team' }
    };
    P.u1.meta = P.u1.up; P.u2.meta = 'Ed. 18/25 · 30 × 40 cm'; P.u3.meta = P.u3.up; P.u4.meta = 'Paris & London';
    const FREE = 1000;
    let cart = {}; try { cart = JSON.parse(localStorage.getItem('mo-cart-v2') || '{}'); } catch (e) { cart = {}; }
    const el = $('.cart'), items = $('.js-cart-items'), ups = $('.js-upsells'), toast = $('.toast');
    let tt; const say = (t) => { toast.textContent = t; toast.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('is-on'), 2200); };
    const eur = (n) => '€' + n.toLocaleString('en-US');
    const open = () => { body.classList.add('cart-open'); el.setAttribute('aria-hidden', 'false'); window.__lenis && window.__lenis.stop(); };
    const close = () => { body.classList.remove('cart-open'); el.setAttribute('aria-hidden', 'true'); window.__lenis && window.__lenis.start(); };
    $('.nav__bag').addEventListener('click', open); $('.cart__close').addEventListener('click', close); $('.cart-overlay').addEventListener('click', close);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    $('.cart__checkout').addEventListener('click', () => say('Demo store — checkout not connected'));
    const save = () => { localStorage.setItem('mo-cart-v2', JSON.stringify(cart)); render(); };
    const add = (id) => { cart[id] = (cart[id] || 0) + 1; save(); };
    $$('[data-add]').forEach((b) => b.addEventListener('click', () => { add(b.dataset.add); b.classList.add('is-added'); setTimeout(() => b.classList.remove('is-added'), 900); setTimeout(open, 250); }));
    function render() {
      const ids = Object.keys(cart).filter((k) => cart[k] > 0 && P[k]);
      const count = ids.reduce((a, k) => a + cart[k], 0), total = ids.reduce((a, k) => a + cart[k] * P[k].price, 0);
      $$('.js-cart-count').forEach((c) => (c.textContent = count));
      $('.js-cart-total').textContent = eur(total);
      el.classList.toggle('is-empty', !ids.length);
      items.innerHTML = ids.map((k) => `<div class="citem"><img src="${P[k].img}" alt="${P[k].name}"><div><h4>${P[k].name}</h4><span class="mono">${P[k].meta}</span><div class="citem__qty"><button data-dec="${k}" aria-label="Decrease">−</button><span>${cart[k]}</span><button data-inc="${k}" aria-label="Increase">+</button></div></div><div class="citem__right"><span class="citem__price">${eur(P[k].price * cart[k])}</span><button class="citem__remove" data-rm="${k}">Remove</button></div></div>`).join('');
      const left = FREE - total;
      $('.js-ship-msg').innerHTML = total === 0 ? 'Add a print to unlock complimentary insured shipping.' : left > 0 ? `You’re <b>${eur(left)}</b> away from complimentary insured shipping.` : '<b>Complimentary insured shipping</b> unlocked — worldwide.';
      $('.js-ship-bar').style.transform = `scaleX(${Math.min(1, total / FREE)})`;
      ups.innerHTML = ['u1', 'u2', 'u3', 'u4'].map((k) => `<div class="ups ${cart[k] ? 'is-in' : ''} ${P[k].frame ? 'ups--frame' : ''}"><img src="${P[k].img}" alt="${P[k].name}"><div><h5>${P[k].name}</h5><small>${P[k].up} · ${eur(P[k].price)}</small><button data-up="${k}">${cart[k] ? 'Added' : '+ Add'}</button></div></div>`).join('');
    }
    el.addEventListener('click', (e) => {
      const t = e.target.closest('button'); if (!t) return;
      if (t.dataset.inc) { cart[t.dataset.inc]++; save(); }
      if (t.dataset.dec) { cart[t.dataset.dec]--; if (cart[t.dataset.dec] <= 0) delete cart[t.dataset.dec]; save(); }
      if (t.dataset.rm) { delete cart[t.dataset.rm]; save(); }
      if (t.dataset.up) { add(t.dataset.up); say(P[t.dataset.up].name + ' added'); }
    });
    render();
  }
})();
