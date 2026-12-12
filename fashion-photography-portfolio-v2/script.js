/* Maison Obscura — Vol. II · The Bleu Issue */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const isTouch = matchMedia('(hover: none)').matches;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const body = document.body;

  if (!window.gsap || !window.ScrollTrigger) {
    body.classList.remove('is-loading');
    const l = $('.loader'); if (l) l.style.display = 'none';
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  /* ---------------- Smooth scroll ---------------- */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }
  const lock = () => lenis && lenis.stop();
  const unlock = () => lenis && lenis.start();
  const goTo = (hash) => {
    const el = $(hash);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { duration: 1.6, force: true });
    else el.scrollIntoView({ behavior: 'smooth' });
  };

  /* ---------------- Lazy video playback ---------------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) {
        if (v.preload === 'none') v.preload = 'auto';
        const p = v.play(); if (p && p.catch) p.catch(() => {});
      } else v.pause();
    });
  }, { rootMargin: '200px 0px' });
  $$('.js-lazyplay').forEach((v) => { v.muted = true; io.observe(v); });

  /* ---------------- Toast ---------------- */
  const toastEl = $('.js-toast');
  let toastT;
  const toast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('is-on'), 2600);
  };

  /* ---------------- Cursor ---------------- */
  if (!isTouch) {
    const cur = $('.cursor');
    const ring = $('.cursor__ring', cur);
    const label = $('.js-cursor-label');
    const xy = $('.js-cursor-xy');
    const h = $('.cursor__h', cur), v = $('.cursor__v', cur);
    gsap.set(label, { xPercent: -50, yPercent: -50 });
    const rx = gsap.quickTo(ring, 'x', { duration: .45, ease: 'power3' });
    const ry = gsap.quickTo(ring, 'y', { duration: .45, ease: 'power3' });
    const lx = gsap.quickTo(label, 'x', { duration: .45, ease: 'power3' });
    const ly = gsap.quickTo(label, 'y', { duration: .45, ease: 'power3' });
    let shown = false;
    const pad = (n) => String(Math.round(n)).padStart(4, '0');
    window.addEventListener('mousemove', (e) => {
      if (!shown) { shown = true; gsap.to(cur, { opacity: 1, duration: .4 }); }
      rx(e.clientX); ry(e.clientY); lx(e.clientX); ly(e.clientY);
      gsap.set(h, { y: e.clientY }); gsap.set(v, { x: e.clientX });
      gsap.set(xy, { x: e.clientX + 20, y: e.clientY + 18 });
      xy.textContent = `x ${pad(e.clientX)} · y ${pad(e.clientY)}`;
    });
    document.addEventListener('mouseleave', () => { shown = false; gsap.to(cur, { opacity: 0, duration: .3 }); });
    document.addEventListener('mouseover', (e) => {
      const t = e.target.closest('[data-cursor]');
      if (t) { label.textContent = t.dataset.cursor; cur.classList.add('is-label'); }
      else cur.classList.remove('is-label');
    });
  }

  /* ---------------- Loader + intro ---------------- */
  const letters = $$('.cover__title span');
  const loaderTl = gsap.timeline({ delay: .1 });
  const count = { v: 0 };
  const cnt = $('.js-load-count');
  gsap.set('.loader', { clipPath: 'inset(0% 0% 0% 0%)' });
  loaderTl
    .from('.loader__word span', { yPercent: 100, duration: 1.1, ease: 'expo.out' }, 0)
    .to(count, {
      v: 100, duration: 1.7, ease: 'power2.inOut',
      onUpdate() { cnt.textContent = String(Math.round(count.v)).padStart(3, '0'); gsap.set('.js-load-bar', { scaleX: count.v / 100 }); }
    }, 0)
    .to('.loader__word span', { yPercent: -100, duration: .7, ease: 'expo.in' }, '-=.15')
    .to('.loader', { clipPath: 'inset(0% 0% 100% 0%)', duration: 1, ease: 'expo.inOut' }, '-=.2')
    .add(() => { body.classList.remove('is-loading'); unlock(); }, '-=.5')
    .from(letters, { yPercent: 115, duration: 1.3, stagger: .055, ease: 'expo.out' }, '-=.55')
    .fromTo('.cover__title', { '--w': 62 }, { '--w': 125, duration: 1.8, ease: 'expo.out' }, '<')
    .from('.cover__frame', { yPercent: 70, duration: 1.5, ease: 'expo.out' }, '<')
    .from('.cover__top', { clipPath: 'inset(0% 100% 0% 0%)', duration: 1.2, ease: 'expo.inOut' }, '<.2')
    .from('.cover__lines li, .cover__side > *, .cover__barcode > *, .cover__scroll > *', { y: 24, opacity: 0, duration: .9, stagger: .06, ease: 'power3.out' }, '<.3')
    .add(() => $('.loader').style.display = 'none');

  /* ---------------- Cover (pinned zoom-out) ---------------- */
  gsap.timeline({
    scrollTrigger: { trigger: '.cover', start: 'top top', end: '+=130%', pin: true, scrub: 1, invalidateOnRefresh: true }
  })
    .to('.js-cover-frame', { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', duration: 1 }, 0)
    .to('.js-cover-frame video', { scale: 1, ease: 'none', duration: 1 }, 0)
    .to(letters, { x: (i) => (i - 3) * window.innerWidth * .11, rotation: (i) => (i - 3) * 4, opacity: 0, ease: 'power1.in', duration: .7 }, 0)
    .to('.js-cover-lines', { opacity: 0, y: -40, ease: 'none', duration: .35 }, 0)
    .to('.cover__top', { opacity: 0, duration: .3 }, 0)
    .to('.cover__inside', { opacity: 1, duration: .25 }, .62)
    .from('.cover__inside p', { yPercent: 40, duration: .3 }, .62)
    .to('.cover__frame-cap', { opacity: 1, duration: .25 }, .7);

  /* ---------------- Editor's letter: word scrub ---------------- */
  const wordsEl = $('.js-words');
  if (wordsEl) {
    const frag = document.createDocumentFragment();
    [...wordsEl.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(' '));
          else { const s = document.createElement('span'); s.className = 'w'; s.textContent = part; frag.appendChild(s); }
        });
      } else { n.classList && n.classList.add('w'); frag.appendChild(n); }
    });
    wordsEl.innerHTML = ''; wordsEl.appendChild(frag);
    gsap.fromTo($$('.w', wordsEl), { opacity: .12 }, {
      opacity: 1, stagger: .1, ease: 'none',
      scrollTrigger: { trigger: wordsEl, start: 'top 82%', end: 'bottom 50%', scrub: true }
    });
    gsap.from($$('.pill', wordsEl), {
      scale: .2, ease: 'none', stagger: .2,
      scrollTrigger: { trigger: wordsEl, start: 'top 82%', end: 'bottom 50%', scrub: true }
    });
  }
  $$('.js-num').forEach((el) => {
    const to = +el.dataset.to; const o = { v: to > 1000 ? to - 40 : 0 };
    gsap.to(o, { v: to, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true }, onUpdate: () => el.textContent = Math.round(o.v) });
  });


  /* ---------------- Salt: horizontal story ---------------- */
  const salt = $('.salt');
  const track = $('.js-salt-track');
  const dist = () => Math.max(0, track.scrollWidth - salt.clientWidth);
  const hTween = gsap.to(track, {
    x: () => -dist(), ease: 'none',
    scrollTrigger: {
      trigger: salt, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true,
      onUpdate: (s) => gsap.set('.js-salt-bar', { scaleX: s.progress })
    }
  });
  $$('.js-hmedia', salt).forEach((m) => {
    gsap.fromTo(m, { clipPath: 'inset(0% 0% 0% 100%)' }, {
      clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
      scrollTrigger: { trigger: m, containerAnimation: hTween, start: 'left 100%', end: 'left 50%', scrub: true }
    });
    gsap.fromTo($('video', m), { xPercent: -7 }, {
      xPercent: 7, ease: 'none',
      scrollTrigger: { trigger: m, containerAnimation: hTween, start: 'left right', end: 'right left', scrub: true }
    });
  });
  gsap.from('.salt__quote', { xPercent: 40, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.salt__fig--b', containerAnimation: hTween, start: 'left 95%', end: 'left 40%', scrub: true } });
  gsap.fromTo('.salt__num', { '--w': 62 }, { '--w': 125, ease: 'none', scrollTrigger: { trigger: salt, start: 'top 80%', end: 'top top', scrub: true } });

  /* ---------------- Velocity skew ---------------- */
  let vel = 0;
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => { vel = s.getVelocity(); } });
  const skewers = $$('.js-skew').map((el) => {
    const inSalt = !!el.closest('.salt');
    return { inSalt, to: gsap.quickTo(el, inSalt ? 'skewX' : 'skewY', { duration: .6, ease: 'power3' }) };
  });
  gsap.ticker.add(() => {
    vel *= .9;
    const s = gsap.utils.clamp(-7, 7, vel / 220);
    skewers.forEach((o) => o.to(o.inSalt ? -s : s * .45));
  });

  /* ---------------- Homme / Femme ---------------- */
  $$('.js-row').forEach((r) => {
    const dir = +r.dataset.dir;
    gsap.fromTo(r, { xPercent: dir < 0 ? 0 : -28 }, { xPercent: dir < 0 ? -28 : 0, ease: 'none', scrollTrigger: { trigger: '.mode', start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  $$('.tile').forEach((t) => {
    const sp = parseFloat(t.dataset.speed) || 0;
    gsap.fromTo(t, { y: () => -sp * window.innerHeight * .6 }, { y: () => sp * window.innerHeight * .6, ease: 'none', scrollTrigger: { trigger: t, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true } });
    const m = $('.media', t);
    gsap.fromTo(m, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: t, start: 'top 88%', once: true } });
    gsap.fromTo($('video', m), { scale: 1.45 }, { scale: 1, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: t, start: 'top 88%', once: true } });
  });
  $$('.lens').forEach((l) => {
    const setPos = (e) => {
      const r = l.getBoundingClientRect();
      l.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      l.style.setProperty('--my', (e.clientY - r.top) + 'px');
    };
    if (!isTouch) {
      l.addEventListener('pointerenter', (e) => { setPos(e); gsap.to(l, { '--r': '150px', duration: .7, ease: 'expo.out' }); });
      l.addEventListener('pointermove', setPos);
      l.addEventListener('pointerleave', () => gsap.to(l, { '--r': '0px', duration: .6, ease: 'expo.inOut' }));
    } else {
      l.addEventListener('click', (e) => {
        setPos(e);
        const open = l.classList.toggle('is-open');
        gsap.to(l, { '--r': open ? '900px' : '0px', duration: 1, ease: 'expo.inOut' });
      });
    }
  });
  gsap.from('.mode__big', { xPercent: -30, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.mode__big', start: 'top bottom', end: 'center center', scrub: true } });

  /* ---------------- Deep End ---------------- */
  const tc = $('.js-tc');
  gsap.set('.js-deep-b', { clipPath: 'polygon(130% 0%, 130% 0%, 100% 100%, 100% 100%)' });
  gsap.timeline({
    scrollTrigger: {
      trigger: '.deep', start: 'top top', end: '+=230%', pin: true, scrub: 1,
      onUpdate: (s) => {
        const f = Math.floor(s.progress * 24 * 38);
        const ss = Math.floor(f / 24), ff = f % 24;
        tc.textContent = `00:00:${String(ss).padStart(2, '0')}:${String(ff).padStart(2, '0')}`;
      }
    }
  })
    .to('.deep__blinds i', { scaleY: 0, stagger: .05, duration: .5, ease: 'power2.inOut' }, 0)
    .fromTo('.deep__layer--a video', { scale: 1.25 }, { scale: 1, duration: 1.1, ease: 'none' }, 0)
    .fromTo('.deep__w--1', { xPercent: -70 }, { xPercent: 0, duration: .9, ease: 'none' }, 0)
    .fromTo('.deep__w--2', { xPercent: 70 }, { xPercent: 0, duration: .9, ease: 'none' }, 0)
    .to('.js-deep-b', { clipPath: 'polygon(0% 0%, 130% 0%, 100% 100%, -30% 100%)', duration: .9, ease: 'power2.inOut' }, 1.05)
    .to('.deep__cap--2', { opacity: 0, duration: .2 }, 1.05)
    .to('.deep__cap--3', { opacity: 1, duration: .2 }, 1.5)
    .to('.deep__w--1', { yPercent: -120, duration: .6, ease: 'power2.in' }, 1.55)
    .to('.deep__w--2', { yPercent: 120, duration: .6, ease: 'power2.in' }, 1.55);

  /* ---------------- Elsewhere ---------------- */
  $$('.else__list strong').forEach((s) => {
    gsap.from(s, { yPercent: 105, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: s, start: 'top 92%', once: true } });
  });
  const fl = $('.else__float');
  if (fl && !isTouch && window.innerWidth > 900) {
    const fv = $('video', fl), lab = $('.js-else-label');
    gsap.set(fl, { scale: .7, xPercent: -50, yPercent: -50 });
    const fx = gsap.quickTo(fl, 'x', { duration: .7, ease: 'power3' });
    const fy = gsap.quickTo(fl, 'y', { duration: .7, ease: 'power3' });
    const fr = gsap.quickTo(fl, 'rotation', { duration: .8, ease: 'power3' });
    let lastX = 0;
    const list = $('.js-else');
    list.addEventListener('mousemove', (e) => {
      fx(e.clientX + 60); fy(e.clientY);
      fr(gsap.utils.clamp(-14, 14, (e.clientX - lastX) * .8));
      lastX = e.clientX;
    });
    $$('li', list).forEach((li) => {
      li.addEventListener('mouseenter', () => {
        if (fv.getAttribute('src') !== li.dataset.vid) { fv.src = li.dataset.vid; }
        const p = fv.play(); if (p && p.catch) p.catch(() => {});
        lab.textContent = $('strong', li).textContent + ' — ' + $('em', li).textContent;
        gsap.fromTo($('.else__float-in', fl), { clipPath: 'inset(0% 0% 100% 0% round 160px 160px 0px 0px)' }, { clipPath: 'inset(0% 0% 0% 0% round 160px 160px 0px 0px)', duration: .7, ease: 'expo.out', overwrite: true });
      });
    });
    list.addEventListener('mouseenter', () => gsap.to(fl, { opacity: 1, scale: 1, duration: .5, ease: 'expo.out', overwrite: 'auto' }));
    list.addEventListener('mouseleave', () => { gsap.to(fl, { opacity: 0, scale: .7, duration: .4, ease: 'power2.in', overwrite: 'auto' }); fv.pause(); });
  }

  /* ---------------- Vows ---------------- */
  gsap.timeline({
    scrollTrigger: { trigger: '.js-vows', start: 'top top', end: '+=200%', pin: true, scrub: 1, invalidateOnRefresh: true }
  })
    .to('.js-iris', { clipPath: 'circle(75% at 50% 50%)', duration: 1, ease: 'power2.in' }, 0)
    .to('.js-iris video', { scale: 1, duration: 1, ease: 'none' }, 0)
    .to('.vows__i', { x: () => -window.innerWidth * .42, rotation: -8, duration: 1, ease: 'power1.in' }, 0)
    .to('.vows__do', { x: () => window.innerWidth * .42, rotation: 8, duration: 1, ease: 'power1.in' }, 0)
    .to('.vows__words', { opacity: 0, duration: .25 }, .75)
    .to('.js-vows-line', { opacity: 1, duration: .25 }, .85);
  gsap.fromTo('.vows__couple .media', { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut', scrollTrigger: { trigger: '.vows__after', start: 'top 80%', once: true } });
  gsap.from('.vows__ring', { yPercent: 40, rotation: -10, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.vows__after', start: 'top 70%', end: 'bottom 70%', scrub: true } });
  gsap.from('.vows__copy > *', { y: 40, opacity: 0, stagger: .1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.vows__copy', start: 'top 80%', once: true } });

  /* ---------------- Editions ---------------- */
  $$('.obj').forEach((o) => {
    const img = $('.obj__img', o);
    gsap.fromTo(img, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: o, start: 'top 88%', once: true }, onComplete: () => gsap.set(img, { clearProps: 'clipPath' }) });
    gsap.from($$('.obj__meta > *', o), { y: 30, opacity: 0, stagger: .08, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: o, start: 'top 80%', once: true } });
  });
  if (!isTouch) {
    $$('.js-tilt').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        gsap.to(el, { rotationY: x * 14, rotationX: -y * 14, transformPerspective: 900, duration: .6, ease: 'power3' });
      });
      el.addEventListener('pointerleave', () => gsap.to(el, { rotationY: 0, rotationX: 0, duration: 1, ease: 'elastic.out(1, .5)' }));
    });
  }

  /* ---------------- Contact marquee ---------------- */
  const row = $('.js-marq');
  if (row) {
    let mx = 0, dir = -1;
    gsap.ticker.add(() => {
      const third = row.scrollWidth / 3;
      if (!third) return;
      if (vel > 30) dir = -1; else if (vel < -30) dir = 1;
      mx += dir * (1.1 + Math.min(Math.abs(vel) / 120, 14));
      if (mx <= -third) mx += third;
      if (mx > 0) mx -= third;
      gsap.set(row, { x: mx });
    });
  }
  gsap.fromTo('.contact__row', { '--w': 125 }, { '--w': 62, ease: 'none', scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'top 20%', scrub: true } });

  /* ---------------- Chapters, folio, themes ---------------- */
  const chapterEl = $('.js-chapter'), folioEl = $('.js-folio');
  let current = null;
  const setSection = (sec) => {
    if (current === sec) return;
    current = sec;
    body.dataset.theme = sec.dataset.theme || 'light';
    folioEl.textContent = sec.dataset.folio || '01';
    gsap.fromTo(chapterEl, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .5, ease: 'power3.out', overwrite: true, onStart: () => { chapterEl.textContent = sec.dataset.chapter; } });
  };
  $$('.main section[data-theme]').forEach((sec) => {
    const trg = sec.parentElement.classList.contains('pin-spacer') ? sec.parentElement : sec;
    ScrollTrigger.create({ trigger: trg, start: 'top 50%', end: 'bottom 50%', onToggle: (s) => s.isActive && setSection(sec) });
  });

  /* ---------------- Kinetic width on titles (after pins) ---------------- */
  $$('.js-wdth').forEach((t) => {
    gsap.fromTo(t, { '--w': 125 }, { '--w': 62, ease: 'none', scrollTrigger: { trigger: t, start: 'top bottom', end: 'top 35%', scrub: true } });
  });
  gsap.fromTo('.salt__title', { '--w': 125 }, { '--w': 62, ease: 'none', scrollTrigger: { trigger: salt, start: 'top 90%', end: 'top top', scrub: true } });

  /* ---------------- Index overlay ---------------- */
  const idx = $('.index');
  const idxBtn = $('.js-index-open');
  const pv = $('.index__preview video');
  const itl = gsap.timeline({ paused: true })
    .set(idx, { visibility: 'visible' })
    .to('.index__panel', { clipPath: 'inset(0% 0% 0% 0%)', duration: .9, ease: 'expo.inOut' })
    .from('.index__list a', { yPercent: 110, stagger: .045, duration: .8, ease: 'expo.out' }, '-=.35')
    .to('.index__head', { opacity: 1, duration: .4 }, '-=.7')
    .to('.index__preview', { clipPath: 'inset(0% 0% 0% 0%)', duration: .9, ease: 'expo.inOut' }, '-=.8');
  let idxOpen = false;
  const openIndex = () => {
    idxOpen = true; itl.timeScale(1).play(); lock();
    idx.setAttribute('aria-hidden', 'false'); idxBtn.setAttribute('aria-expanded', 'true');
    if (!pv.getAttribute('src')) { pv.src = 'media/beach.mp4'; }
    const p = pv.play(); if (p && p.catch) p.catch(() => {});
  };
  const closeIndex = () => {
    if (!idxOpen) return;
    idxOpen = false; itl.timeScale(1.7).reverse(); unlock(); pv.pause();
    idx.setAttribute('aria-hidden', 'true'); idxBtn.setAttribute('aria-expanded', 'false');
  };
  idxBtn.addEventListener('click', () => (idxOpen ? closeIndex() : openIndex()));
  $('.js-index-close').addEventListener('click', closeIndex);
  $$('.index__list a').forEach((a) => a.addEventListener('mouseenter', () => {
    if (pv.getAttribute('src') !== a.dataset.vid) {
      pv.src = a.dataset.vid; const p = pv.play(); if (p && p.catch) p.catch(() => {});
      gsap.fromTo(pv, { scale: 1.25 }, { scale: 1, duration: 1, ease: 'expo.out' });
    }
  }));

  /* ---------------- Anchors ---------------- */
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const h = a.getAttribute('href');
    if (h.length < 2 || !$(h)) return;
    e.preventDefault();
    const wasOpen = idxOpen || body.classList.contains('bag-open');
    closeIndex(); closeBag();
    setTimeout(() => goTo(h), wasOpen ? 450 : 0);
  }));

  /* ---------------- Bag (side cart) ---------------- */
  const P = {
    vol2:   { name: 'Vol. II — The Bleu Issue', meta: 'Printed issue · 196 pp', price: 24, img: 'media/beach.jpg', kind: 'mag' },
    salt3:  { name: 'Salt, No. 3', meta: 'Giclée · 50×70 · Ed. of 25', price: 420, img: 'media/underwater.jpg', kind: 'print' },
    homme:  { name: 'Homme, Last Light', meta: 'Silver gelatin · 40×50', price: 360, img: 'media/rooftop.jpg', kind: 'print' },
    floatp: { name: 'Afloat, Casa Azul', meta: 'Giclée · 60×40 · Ed. of 30', price: 380, img: 'media/float.jpg', kind: 'print' },
    frame:  { name: 'Cobalt oak frame', meta: 'Hand-stained · museum mount', price: 140, sw: 'frame', tag: 'Most added', kind: 'acc' },
    glass:  { name: 'Museum glass', meta: '99% UV · anti-glare', price: 60, sw: 'glass', kind: 'acc' },
    box:    { name: 'Linen archive box', meta: 'Holds ten prints', price: 48, sw: 'box', kind: 'acc' },
    slip:   { name: 'Signed slipcase', meta: 'For Vol. II · numbered', price: 35, sw: 'case', tag: 'Pairs with Vol. II', kind: 'acc' },
    vol1:   { name: 'Vol. I — The Noir Issue', meta: 'Back issue · 172 pp', price: 22, img: 'media/fog.jpg', kind: 'mag' },
    ringp:  { name: 'Vows, detail', meta: 'Giclée · 30×40', price: 180, img: 'media/ring.jpg', kind: 'print' }
  };
  const KEY = 'mo-v2-bag';
  let state = { items: {}, gift: false };
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.items) state = s; } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };
  const eur = (n) => '€' + n.toLocaleString('en-US');
  const FREE = 300;
  const bag = $('.bag');
  const thumb = (p) => p.img ? `<img src="${p.img}" alt="" loading="lazy" />` : `<span class="sw sw--${p.sw}"></span>`;

  const upsells = () => {
    const ids = Object.keys(state.items);
    const has = (k) => ids.some((id) => P[id].kind === k);
    let order = [];
    if (has('print')) order.push('frame', 'glass', 'box');
    if (ids.includes('vol2')) order.push('slip', 'vol1');
    order.push('vol2', 'frame', 'salt3', 'ringp', 'slip', 'vol1', 'glass', 'box');
    order = [...new Set(order)].filter((id) => !state.items[id]).slice(0, 5);
    const note = has('print') ? 'Picked for your prints' : ids.length ? 'Picked for your bag' : 'Collectors start here';
    return { order, note };
  };

  const render = () => {
    const ids = Object.keys(state.items);
    const n = ids.reduce((a, id) => a + state.items[id], 0);
    const sub = ids.reduce((a, id) => a + P[id].price * state.items[id], 0);
    const total = sub + (state.gift && n ? 15 : 0);
    $$('.js-cart-count').forEach((c) => c.textContent = n);
    $('.js-bag-items').innerHTML = ids.map((id) => {
      const p = P[id];
      return `<div class="bag-item" data-id="${id}">
        <div class="bag-item__img">${thumb(p)}</div>
        <div><h4>${p.name}</h4><p class="mono">${p.meta}</p>
          <div class="qty"><button data-q="-1" aria-label="Decrease">−</button><span>${state.items[id]}</span><button data-q="1" aria-label="Increase">+</button></div></div>
        <div class="bag-item__right"><b>${eur(p.price * state.items[id])}</b><button class="bag-item__rm" data-rm>Remove</button></div>
      </div>`;
    }).join('');
    bag.classList.toggle('is-empty', !n);
    const left = Math.max(0, FREE - sub);
    $('.js-ship-msg').innerHTML = !n ? `Free insured shipping over <b>${eur(FREE)}</b>` : left ? `Add <b>${eur(left)}</b> for free insured shipping` : `<b>Free insured shipping</b> unlocked ✦`;
    $('.js-ship-bar').style.width = Math.min(100, (sub / FREE) * 100) + '%';
    $('.js-total').textContent = eur(total);
    $('.js-checkout').disabled = !n;
    $('.js-gift').checked = !!state.gift;
    const u = upsells();
    $('.js-ups-note').textContent = u.note;
    $('.js-ups').innerHTML = u.order.map((id) => {
      const p = P[id];
      return `<div class="ups"><div class="ups__img">${thumb(p)}${p.tag ? `<span class="ups__tag mono">${p.tag}</span>` : ''}</div>
        <h5>${p.name}</h5><span class="mono" style="opacity:.55;font-size:9px">${p.meta}</span>
        <div class="ups__row"><b>${eur(p.price)}</b><button data-ups="${id}" aria-label="Add ${p.name}">+</button></div></div>`;
    }).join('');
  };

  const bump = () => $$('.rail__bag b').forEach((b) => { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); });
  const add = (id, open = true) => {
    if (!P[id]) return;
    state.items[id] = (state.items[id] || 0) + 1;
    save(); render(); bump();
    toast(`Added — ${P[id].name}`);
    if (open) openBag();
  };
  function openBag() { body.classList.add('bag-open'); bag.setAttribute('aria-hidden', 'false'); lock(); }
  function closeBag() { if (!body.classList.contains('bag-open')) return; body.classList.remove('bag-open'); bag.setAttribute('aria-hidden', 'true'); if (!idxOpen) unlock(); }

  document.addEventListener('click', (e) => {
    const a = e.target.closest('.js-add'); if (a) { add(a.dataset.id, !a.closest('.bag')); return; }
    const u = e.target.closest('[data-ups]'); if (u) { add(u.dataset.ups, false); return; }
    const item = e.target.closest('.bag-item');
    if (item) {
      const id = item.dataset.id;
      const q = e.target.closest('[data-q]');
      if (q) { state.items[id] += +q.dataset.q; if (state.items[id] <= 0) delete state.items[id]; save(); render(); }
      if (e.target.closest('[data-rm]')) { delete state.items[id]; save(); render(); }
    }
  });
  $('.js-bag-open').addEventListener('click', openBag);
  $$('.js-bag-close').forEach((b) => b.addEventListener('click', closeBag));
  $('.js-gift').addEventListener('change', (e) => { state.gift = e.target.checked; save(); render(); });
  $('.js-checkout').addEventListener('click', () => toast('Demo store — checkout is disabled'));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeBag(); closeIndex(); } });
  render();

  /* ---------------- Contact form ---------------- */
  $$('.chip').forEach((c) => c.addEventListener('click', () => c.classList.toggle('is-on')));
  $('.js-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const em = $('input[type=email]', e.target);
    if (!/^\S+@\S+\.\S+$/.test(em.value)) { toast('Please add a valid email'); em.focus(); return; }
    toast('Brief received — we reply within 48 h');
    e.target.reset();
  });

  /* ---------------- Refresh ---------------- */
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
