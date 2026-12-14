/* Norrvik Architects — Agency page, Version 2 */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;
  root.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const hasG = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  if (hasG) gsap.registerPlugin(ScrollTrigger);

  /* ---------- Smooth scroll ---------- */
  let lenis = null;
  if (!reduce && typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    if (hasG) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }
  const go = (target) => {
    const el = typeof target === 'string' ? $(target) : target;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -20, duration: 1.4 });
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const h = a.getAttribute('href');
    if (h === '#') { e.preventDefault(); return; }
    const t = $(h);
    if (!t) return;
    e.preventDefault();
    closeSheet();
    go(h === '#top' ? document.body : t);
  }));

  /* ---------- Intro ---------- */
  const intro = $('#intro');
  const startHero = () => {
    if (!hasG || reduce) return;
    gsap.from('.hero__title .ln > span', { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: .09 });
    gsap.from('.hero__content .tag, .hero__lede, .hero__ctas', { y: 24, opacity: 0, duration: 1, ease: 'expo.out', stagger: .08, delay: .3 });
    gsap.from('.hero__proof, .hero__slidebar', { y: 20, opacity: 0, duration: 1, ease: 'expo.out', delay: .55 });
    gsap.from('.hero__card', { scale: .96, borderRadius: 60, duration: 1.4, ease: 'expo.out' });
  };
  const seen = sessionStorage.getItem('nv2-intro');
  if (intro) {
    const t = seen || reduce ? 150 : 1500;
    setTimeout(() => { intro.classList.add('done'); startHero(); setTimeout(() => intro.remove(), 1100); }, t);
    sessionStorage.setItem('nv2-intro', '1');
  } else startHero();

  /* ---------- Nav ---------- */
  const nav = $('#nav'), hl = $('#navHl'), links = $$('.nav__links a');
  const moveHl = (a) => {
    if (!hl || !a) return;
    hl.style.left = a.offsetLeft + 'px';
    hl.style.width = a.offsetWidth + 'px';
    hl.style.opacity = 1;
  };
  const active = () => links.find(l => l.classList.contains('is-active'));
  links.forEach(a => {
    a.addEventListener('mouseenter', () => moveHl(a));
  });
  $('.nav__links')?.addEventListener('mouseleave', () => moveHl(active()));
  addEventListener('load', () => moveHl(active()));
  setTimeout(() => moveHl(active()), 300);
  addEventListener('resize', () => moveHl(active()));

  const secMap = [['#top', 0], ['#services', 1], ['#work', 2], ['#locations', 3]];
  let lastY = 0;
  const onScroll = () => {
    const y = scrollY;
    if (y < 600 || sheet.classList.contains('open')) { nav.classList.remove('hide'); lastY = y; }
    else if (y > lastY + 6) { nav.classList.add('hide'); lastY = y; }
    else if (y < lastY - 6) { nav.classList.remove('hide'); lastY = y; }
    // active link
    let cur = 0;
    secMap.forEach(([s, i]) => { const el = $(s); if (el && s !== '#top' && el.getBoundingClientRect().top < innerHeight * .4) cur = i; });
    if (!links[cur].classList.contains('is-active')) {
      links.forEach(l => l.classList.remove('is-active'));
      links[cur].classList.add('is-active');
      moveHl(links[cur]);
    }
    // fab
    const hero = $('#hero'), contact = $('#contact');
    const pastHero = hero.getBoundingClientRect().bottom < 0;
    const cr = contact.getBoundingClientRect();
    const atContact = cr.top < innerHeight && cr.bottom > 0;
    const foot = $('.foot').getBoundingClientRect().top < innerHeight;
    fab.classList.toggle('show', pastHero && !atContact && !foot);
  };

  /* ---------- Mobile sheet ---------- */
  const burger = $('#burger'), sheet = $('#sheet'), fab = $('#fab');
  function closeSheet() {
    if (!sheet?.classList.contains('open')) return;
    sheet.classList.remove('open'); sheet.setAttribute('aria-hidden', 'true');
    burger.setAttribute('aria-expanded', 'false'); lenis?.start();
  }
  burger?.addEventListener('click', () => {
    const open = !sheet.classList.contains('open');
    if (!open) return closeSheet();
    sheet.classList.add('open'); sheet.setAttribute('aria-hidden', 'false');
    burger.setAttribute('aria-expanded', 'true'); lenis?.stop();
  });

  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Hero slider ---------- */
  const slides = $$('.slide'), dots = $$('#slideDots button');
  let si = 0, sTimer;
  const setSlide = (n) => {
    si = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-on', i === si));
    dots.forEach((d, i) => {
      d.classList.remove('on', 'past');
      const bar = d.querySelector('i'); bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = '';
      if (i < si) d.classList.add('past');
      if (i === si) d.classList.add('on');
    });
    const s = slides[si];
    const nm = $('#slideName'), mt = $('#slideMeta');
    if (hasG && !reduce) {
      gsap.fromTo([mt, nm], { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: .7, ease: 'expo.out', stagger: .05 });
    }
    nm.textContent = s.dataset.name; mt.textContent = s.dataset.meta;
    clearTimeout(sTimer);
    if (!reduce) sTimer = setTimeout(() => setSlide(si + 1), 6000);
  };
  dots.forEach((d, i) => d.addEventListener('click', () => setSlide(i)));
  if (slides.length) setSlide(0);

  /* ---------- Statement word reveal ---------- */
  const state = $('#state');
  if (state) {
    const walk = (node) => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(' '));
            else { const s = document.createElement('span'); s.className = 'w'; s.textContent = part; frag.appendChild(s); }
          });
          n.replaceWith(frag);
        } else if (n.classList?.contains('pill')) n.classList.add('w');
      });
    };
    walk(state);
    const words = $$('.w', state);
    if (hasG && !reduce) {
      ScrollTrigger.create({
        trigger: state, start: 'top 85%', end: 'bottom 65%', scrub: true,
        onUpdate: self => { const k = Math.round(self.progress * words.length); words.forEach((w, i) => w.classList.toggle('on', i < k)); }
      });
      $$('.pill:not(.pill--lime)', state).forEach(p => gsap.from(p, { width: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: p, start: 'top 85%' } }));
    } else words.forEach(w => w.classList.add('on'));
  }

  /* ---------- Generic reveals ---------- */
  if (hasG && !reduce) {
    const groups = ['.head', '.b', '.proj', '.st', '.pc', '.rv', '.sv', '.acc details', '.loc__list li', '.promise__left > *', '.guide__copy > *', '.foot__top > *'];
    groups.forEach(sel => {
      ScrollTrigger.batch(sel, {
        start: 'top 90%', once: true,
        onEnter: els => gsap.fromTo(els, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: .07, overwrite: true, clearProps: 'transform' })
      });
    });
    gsap.from('.map', { scale: .94, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.map', start: 'top 85%' } });
    gsap.from('.contact__card', { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.contact__card', start: 'top 85%' } });
    gsap.from('.guide__card', { scale: .96, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.guide__card', start: 'top 90%' } });
    gsap.fromTo('.foot__word', { yPercent: 40 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.foot', start: 'top bottom', end: 'bottom bottom', scrub: true } });
    // parallax inside image tiles
    $$('.b--img img, .contact__bg').forEach(el => gsap.fromTo(el, { yPercent: -4, scale: 1.1 }, { yPercent: 4, scale: 1.1, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
    $$('.spark i').forEach((b, i) => gsap.from(b, { scaleY: 0, duration: 1, delay: i * .06, ease: 'expo.out', scrollTrigger: { trigger: '.spark', start: 'top 90%' } }));
  }

  /* ---------- Counters & ring ---------- */
  const count = (el) => {
    const to = +el.dataset.to, dur = 1800, t0 = performance.now();
    const step = (t) => { const p = Math.min(1, (t - t0) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(step); };
    if (reduce) el.textContent = to; else requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    if (e.target.classList.contains('count')) count(e.target);
    else e.target.classList.add('on');
  }), { threshold: .4 });
  $$('.count, .ring').forEach(el => io.observe(el));

  /* ---------- Promises switcher ---------- */
  const plist = $('#plist'), pimg = $('#pimg');
  if (plist) {
    const items = $$('li', plist);
    let pi = 0, pT;
    const setP = (n) => {
      pi = (n + items.length) % items.length;
      items.forEach((li, i) => {
        li.classList.toggle('is-on', i === pi);
        const bar = $('.plist__bar i', li); bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = '';
      });
      const src = items[pi].dataset.img;
      const cur = $('img', pimg);
      if (cur && cur.getAttribute('src') !== src) {
        const n2 = new Image(); n2.src = src; n2.alt = ''; n2.className = 'out';
        pimg.appendChild(n2);
        const show = () => requestAnimationFrame(() => { n2.classList.remove('out'); setTimeout(() => cur.remove(), 950); });
        n2.complete ? show() : (n2.onload = show, n2.onerror = show);
      }
      clearTimeout(pT);
      if (!reduce && inView) pT = setTimeout(() => setP(pi + 1), 6000);
    };
    let inView = false;
    new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      plist.classList.toggle('paused', !inView);
      if (inView) setP(pi); else clearTimeout(pT);
    }, { threshold: .3 }).observe(plist);
    items.forEach((li, i) => $('button', li).addEventListener('click', () => setP(i)));
    // preload
    items.forEach(li => { const im = new Image(); im.src = li.dataset.img; });
  }

  /* ---------- Work filters ---------- */
  const filters = $('#filters');
  filters?.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', filters).forEach(x => x.classList.toggle('on', x === b));
    const f = b.dataset.f;
    const projs = $$('#grid .proj');
    projs.forEach(p => {
      const show = f === 'all' || p.dataset.cat === f;
      p.classList.toggle('hidden', !show);
      p.classList.toggle('proj--wide', show && p.dataset.wide === '1' && f === 'all');
    });
    if (hasG && !reduce) gsap.fromTo(projs.filter(p => !p.classList.contains('hidden')), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .8, ease: 'expo.out', stagger: .06 });
    if (hasG) ScrollTrigger.refresh();
  });
  $$('#grid .proj--wide').forEach(p => p.dataset.wide = '1');

  /* ---------- Timeline fill ---------- */
  const tl = $('#tl'), steps = $$('.st');
  if (hasG && tl) {
    ScrollTrigger.create({
      trigger: tl, start: 'top 75%', end: 'bottom 55%', scrub: reduce ? false : .6,
      onUpdate: self => {
        const p = self.progress;
        $('#tlFill').style.transform = `scaleX(${p})`;
        steps.forEach((s, i) => s.classList.toggle('on', p >= i / (steps.length - 1) - .02 || (i === 0 && p > 0)));
      }
    });
  } else steps.forEach(s => s.classList.add('on'));

  /* ---------- Team carousel ---------- */
  const car = $('#carousel'), track = $('#ctrack');
  if (car && track) {
    let x = 0, tx = 0, down = false, sx = 0, sxv = 0, moved = 0;
    const max = () => Math.max(0, track.scrollWidth - car.clientWidth + parseFloat(getComputedStyle(car).paddingLeft) * 2);
    const clamp = v => Math.min(0, Math.max(-max(), v));
    const loop = () => { x += (tx - x) * .12; track.style.transform = `translate3d(${x}px,0,0)`; requestAnimationFrame(loop); };
    loop();
    car.addEventListener('pointerdown', e => { down = true; moved = 0; sx = e.clientX; sxv = tx; car.classList.add('drag'); });
    addEventListener('pointermove', e => { if (!down) return; const d = e.clientX - sx; moved = Math.abs(d); tx = clamp(sxv + d * 1.2); });
    addEventListener('pointerup', () => { down = false; car.classList.remove('drag'); });
    car.addEventListener('click', e => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
    const stepW = () => ($('.pc', track)?.offsetWidth || 300) + 16;
    $('#tNext')?.addEventListener('click', () => tx = clamp(tx - stepW()));
    $('#tPrev')?.addEventListener('click', () => tx = clamp(tx + stepW()));
    // touch: allow vertical scroll, horizontal drag
    car.style.touchAction = 'pan-y';
    addEventListener('resize', () => tx = clamp(tx));
  }

  /* ---------- Map <-> list ---------- */
  const lis = $$('#locList li'), pins = $$('.pin');
  const hlCity = (c) => {
    lis.forEach(l => l.classList.toggle('hl', l.dataset.c === c));
    pins.forEach(p => p.classList.toggle('hl', p.dataset.c === c));
  };
  [...lis, ...pins].forEach(el => {
    el.addEventListener('mouseenter', () => hlCity(el.dataset.c));
    el.addEventListener('mouseleave', () => hlCity(null));
  });
  if (hasG && !reduce) gsap.from('.pin', { scale: 0, opacity: 0, duration: .8, ease: 'back.out(2)', stagger: .07, scrollTrigger: { trigger: '.map', start: 'top 75%' } });

  /* ---------- Email forms ---------- */
  const okEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
  const mailForm = (form, ok, after) => {
    if (!form) return;
    form.addEventListener('submit', e => {
      e.preventDefault();
      const inp = $('input', form);
      if (!okEmail(inp.value)) {
        form.classList.remove('err'); void form.offsetWidth; form.classList.add('err');
        inp.focus(); inp.setAttribute('aria-invalid', 'true'); return;
      }
      form.classList.remove('err'); form.hidden = true; ok.hidden = false;
      sessionStorage.setItem('nv-lead', '1');
      after && after();
    });
  };
  mailForm($('#guideForm'), $('#guideOk'));
  mailForm($('#exitForm'), $('#exitOk'), () => setTimeout(closeExit, 1800));

  /* ---------- Wizard ---------- */
  const wiz = $('#wiz');
  if (wiz) {
    const sets = $$('.wz', wiz), lab = $$('#wzSteps li'), next = $('#wzNext'), back = $('#wzBack'), err = $('#wzErr');
    let step = 1;
    const show = (n) => {
      step = n;
      sets.forEach(s => s.classList.toggle('is-on', +s.dataset.step === n));
      lab.forEach((l, i) => { l.classList.toggle('on', i + 1 === n); l.classList.toggle('past', i + 1 < n); });
      back.hidden = n === 1 || n === 4;
      $('span', next).textContent = n === 3 ? 'Book my free call' : 'Continue';
      err.textContent = '';
      if (n === 4) wiz.classList.add('finished');
    };
    const val = () => {
      const fd = new FormData(wiz);
      if (step === 1 && !fd.get('type')) return 'Pick the option closest to your project.';
      if (step === 2 && !fd.get('budget')) return 'Choose a rough budget range.';
      if (step === 2 && !fd.get('when')) return 'Choose when you would like to start.';
      if (step === 3) {
        $$('.field input', wiz).forEach(i => i.classList.remove('bad'));
        const bad = (n) => { const i = wiz.elements[n]; i.classList.add('bad'); i.focus(); };
        if ((fd.get('name') || '').trim().length < 2) { bad('name'); return 'Please add your name.'; }
        if (!okEmail(fd.get('email') || '')) { bad('email'); return 'Please add a valid email.'; }
        if (!/^\d{5}$/.test((fd.get('zip') || '').trim())) { bad('zip'); return 'Please add a 5-digit zip code.'; }
      }
      return '';
    };
    next.addEventListener('click', () => {
      const m = val();
      if (m) { err.textContent = m; return; }
      if (step === 3) { sessionStorage.setItem('nv-lead', '1'); show(4); return; }
      show(step + 1);
    });
    back.addEventListener('click', () => show(Math.max(1, step - 1)));
    // auto-advance on step 1 choice
    $$('input[name="type"]', wiz).forEach(r => r.addEventListener('change', () => setTimeout(() => step === 1 && show(2), 350)));
    $$('input', wiz).forEach(i => i.addEventListener('input', () => { err.textContent = ''; i.classList.remove('bad'); }));
  }

  /* ---------- Exit intent ---------- */
  const exit = $('#exit');
  const t0 = Date.now();
  function closeExit() { if (exit) exit.hidden = true; lenis?.start(); }
  const openExit = () => {
    if (!exit || sessionStorage.getItem('nv-exit') || sessionStorage.getItem('nv-lead') || Date.now() - t0 < 12000) return;
    sessionStorage.setItem('nv-exit', '1');
    exit.hidden = false; lenis?.stop();
  };
  if (fine) document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY < 8) openExit(); });
  $('#exitX')?.addEventListener('click', closeExit);
  exit?.addEventListener('click', e => { if (e.target === exit) closeExit(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeExit(); closeSheet(); } });

  /* ---------- Cursor ---------- */
  const cursor = $('#cursor');
  if (fine && cursor) {
    const label = $('span', cursor);
    let cx = 0, cy = 0, tx2 = 0, ty2 = 0;
    addEventListener('mousemove', e => { tx2 = e.clientX; ty2 = e.clientY; });
    const loop = () => { cx += (tx2 - cx) * .2; cy += (ty2 - cy) * .2; cursor.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); };
    loop();
    $$('[data-cursor]').forEach(el => {
      el.addEventListener('mouseenter', () => { label.textContent = el.dataset.cursor; cursor.classList.add('big'); });
      el.addEventListener('mouseleave', () => cursor.classList.remove('big'));
    });
  }

  /* ---------- Why-this-layout notes ---------- */
  const nb = $('#notes');
  const panel = document.createElement('div');
  panel.className = 'npanel'; panel.setAttribute('aria-live', 'polite');
  document.body.appendChild(panel);
  const secs = $$('main section, footer').filter(s => $('.cro-note', s));
  let curSec = null;
  const updNote = () => {
    if (!root.classList.contains('notes-on')) return;
    let best = secs[0];
    secs.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .5) best = s; });
    if (best === curSec) return;
    curSec?.classList.remove('cur');
    curSec = best; best.classList.add('cur');
    const n = $('.cro-note', best);
    panel.innerHTML = n.innerHTML + `<p class="npanel__k">Section ${secs.indexOf(best) + 1} of ${secs.length} · scroll to see the next</p>`;
  };
  const setNotes = (on) => {
    root.classList.toggle('notes-on', on);
    nb.setAttribute('aria-pressed', on);
    $('em', nb).textContent = on ? 'Hide notes' : 'Why this layout';
    if (!on) { curSec?.classList.remove('cur'); curSec = null; }
    updNote();
  };
  nb?.addEventListener('click', () => setNotes(!root.classList.contains('notes-on')));
  addEventListener('scroll', updNote, { passive: true });
  if (new URLSearchParams(location.search).get('notes') === '1') setNotes(true);

  addEventListener('load', () => hasG && ScrollTrigger.refresh());
})();
