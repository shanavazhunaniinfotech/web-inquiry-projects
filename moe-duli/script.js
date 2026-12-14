(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const body = document.body, root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const isDesk = () => innerWidth > 900;
  const G = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  root.classList.add('js');

  /* ---------- Button text roll ---------- */
  $$('.btn__t').forEach(el => {
    const t = el.dataset.t || el.textContent;
    el.innerHTML = `<span class="roll"><span>${t}</span><span aria-hidden="true">${t}</span></span>`;
  });

  /* ---------- Smooth scroll ---------- */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    if (G) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    else { const r = t => { lenis.raf(t); requestAnimationFrame(r); }; requestAnimationFrame(r); }
  }
  const goTo = el => { if (!el) return; lenis ? lenis.scrollTo(el, { offset: el.id === 'top' ? 0 : -60, duration: 1.6 }) : el.scrollIntoView({ behavior: 'smooth' }); };
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    e.preventDefault();
    if (id.length < 2) return;
    closeMenu(); goTo($(id));
  }));

  /* ---------- Fit text ---------- */
  const fit = (el, box) => {
    if (!el) return;
    el.style.fontSize = '100px';
    const w = el.scrollWidth, target = box.clientWidth;
    el.style.fontSize = (100 * target / w) + 'px';
  };
  const l1 = $('.hero__l1 .split');
  const doFit = () => {
    if (l1) { const wrap = $('.hero__l1'); l1.style.fontSize = ''; wrap.style.fontSize = '100px'; const r = wrap.clientWidth / l1.scrollWidth; wrap.style.fontSize = (100 * r * .995) + 'px'; }
    const fw = $('.foot__word');
    if (fw) { fw.style.fontSize = '100px'; let sum = 0; $$('span', fw).forEach(s => sum += s.offsetWidth); fw.style.fontSize = (100 * fw.clientWidth / sum * .98) + 'px'; }
  };
  // split hero word into chars
  if (l1) l1.innerHTML = l1.textContent.split('').map(c => `<span class="ch">${c}</span>`).join('');
  doFit();
  document.fonts && document.fonts.ready.then(() => { doFit(); G && ScrollTrigger.refresh(); });
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { doFit(); G && ScrollTrigger.refresh(); }, 200); });

  /* ---------- Loader ---------- */
  const loader = $('#loader'), num = $('#loadNum');
  let n = 0;
  const lt = setInterval(() => {
    n = Math.min(100, n + 3 + Math.round(Math.random() * 9));
    num.textContent = String(n).padStart(3, '0');
    if (n >= 100) { clearInterval(lt); setTimeout(endLoad, 350); }
  }, 60);
  function endLoad() {
    loader.classList.add('done');
    setTimeout(() => loader.remove(), 1200);
    if (G && !reduce) {
      gsap.from('.hero__l1 .ch', { yPercent: 110, duration: 1.3, ease: 'expo.out', stagger: .035, delay: .25 });
      gsap.from('.hero__l2', { yPercent: 60, opacity: 0, duration: 1.3, ease: 'expo.out', delay: .55 });
      gsap.from('.hero__frame', { clipPath: 'inset(50% 50% 50% 50% round 6px)', duration: 1.6, ease: 'expo.inOut', delay: .1, clearProps: 'clipPath' });
      gsap.from(['.hero__meta', '.hero__copy', '.hero__trust li', '.hero__dim'], { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .07, delay: .8 });
    }
  }

  /* ---------- Header ---------- */
  const hdr = $('#hdr');
  let lastY = 0;
  const onScroll = () => {
    const y = scrollY;
    hdr.classList.toggle('scrolled', y > 30);
    hdr.classList.toggle('hide', y > 500 && y > lastY + 2 && !body.classList.contains('menu-open'));
    if (y < lastY - 2) hdr.classList.remove('hide');
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = $('#burger'), menu = $('#menu');
  function closeMenu() { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); body.classList.remove('menu-open'); menu.setAttribute('aria-hidden', 'true'); lenis && lenis.start(); }
  burger.addEventListener('click', () => {
    const open = !menu.classList.contains('open');
    if (!open) return closeMenu();
    menu.classList.add('open'); burger.setAttribute('aria-expanded', 'true'); body.classList.add('menu-open'); menu.setAttribute('aria-hidden', 'false'); lenis && lenis.stop();
  });

  /* ---------- Splits ---------- */
  const man = $('#manifesto');
  man.innerHTML = man.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');
  const words = $$('.w', man);
  $$('.q blockquote').forEach(bq => {
    bq.innerHTML = bq.innerHTML.split(/(<em>.*?<\/em>)/).map(part => {
      if (part.startsWith('<em>')) return `<em>${part.slice(4, -5).split(' ').map((w, i) => `<span class="qw">${w}</span>`).join(' ')}</em>`;
      return part.split(' ').map(w => w ? `<span class="qw">${w}</span>` : '').join(' ');
    }).join('');
    $$('.qw', bq).forEach((w, i) => w.style.transitionDelay = (i * 0.025) + 's');
  });

  /* ---------- DTB mobile list ---------- */
  const stage = $('#dtbStage');
  const cos = $$('.co');
  const list = document.createElement('div'); list.className = 'dtb__list';
  const placeCos = () => {
    if (!isDesk()) { if (!list.parentNode) stage.after(list); cos.forEach(c => list.appendChild(c)); }
    else { cos.forEach(c => stage.appendChild(c)); list.remove(); }
  };
  placeCos();

  /* ---------- Counters ---------- */
  const count = el => {
    const to = +el.dataset.to;
    if (reduce) { el.textContent = to; return; }
    const s = performance.now();
    const f = t => { const p = Math.min(1, (t - s) / 2000); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  };

  /* ---------- GSAP choreography ---------- */
  if (G && !reduce) {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add('(min-width: 901px)', () => {
      // HERO expand
      const htl = gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: '+=130%', pin: '.hero__pin', scrub: .8, anticipatePin: 1 } });
      htl.to(['.hero__bottom', '.hero__meta', '.hero__dim', '.hero__cols'], { opacity: 0, y: -30, duration: .25, ease: 'none' }, 0)
         .to('.hero__frame', { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1, ease: 'power2.inOut' }, 0)
         .to('.hero__frame img', { scale: 1, duration: 1, ease: 'power2.inOut' }, 0)
         .to('.hero__shade', { opacity: 1, duration: .6 }, .4)
         .to('.hero__l1', { yPercent: -18, duration: 1, ease: 'none' }, 0)
         .to('.hero__l2', { xPercent: 12, opacity: 0, duration: .5, ease: 'none' }, .1)
         .to('#heroReveal', { opacity: 1, y: 0, duration: .3 }, .75)
         .from('#heroReveal', { y: 30, duration: .3 }, .75);

      // DRAWN → BUILT
      const paths = (sel) => $$(`#dtbSvg ${sel} path`);
      const dtl = gsap.timeline({ scrollTrigger: { trigger: '.dtb', start: 'top top', end: '+=280%', pin: '.dtb__pin', scrub: 1, anticipatePin: 1 } });
      dtl.to(paths('.g-grid'), { strokeDashoffset: 0, duration: .6, ease: 'none' }, 0)
         .to(paths('.g-main'), { strokeDashoffset: 0, duration: 1, stagger: .12, ease: 'none' }, .2)
         .to(paths('.g-hatch'), { strokeDashoffset: 0, duration: .6, ease: 'none' }, 1.4)
         .to(paths('.g-dim'), { strokeDashoffset: 0, duration: .5, stagger: .15, ease: 'none' }, 1.6)
         .to('#dtbSvg .g-txt', { opacity: 1, duration: .3 }, 2)
         .to('.co--1', { opacity: 1, y: 0, duration: .3 }, .7)
         .to('.co--2', { opacity: 1, y: 0, duration: .3 }, 1.2)
         .to('.co--3', { opacity: 1, y: 0, duration: .3 }, 1.7)
         .to('.co--4', { opacity: 1, y: 0, duration: .3 }, 2.2)
         .to('#dtbScan', { opacity: 1, duration: .1 }, 2.7)
         .to('#dtbScan', { left: '100%', duration: 1.1, ease: 'power1.inOut' }, 2.7)
         .to('#dtbPhoto', { clipPath: 'inset(0 0% 0 0)', duration: 1.1, ease: 'power1.inOut' }, 2.7)
         .to('#dtbSvg', { opacity: .12, duration: 1.1 }, 2.7)
         .to('.co', { opacity: 0, y: -10, duration: .3, stagger: .05 }, 3.3)
         .to('#dtbScan', { opacity: 0, duration: .1 }, 3.8)
         .to('#dtbProg', { scaleX: 1, duration: 3.9, ease: 'none' }, 0);

      // WORK horizontal
      const track = $('#workTrack');
      const dist = () => { const last = track.lastElementChild; return Math.max(0, last.offsetLeft + last.offsetWidth + parseFloat(getComputedStyle(track).paddingLeft) - innerWidth); };
      const idx = $('#workIdx'), cards = $$('.pcard', track);
      gsap.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: {
          trigger: '.work', start: 'top top', end: () => '+=' + dist(), pin: '.work__pin', scrub: .8, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: s => { const i = Math.min(5, Math.max(1, Math.round(s.progress * (cards.length - 1)) + 1)); idx.textContent = String(Math.min(i, 5)).padStart(2, '0'); }
        }
      });
      cards.forEach(c => {
        const img = $('img', c); if (!img) return;
        gsap.fromTo(img, { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: '.work', start: 'top top', end: () => '+=' + dist(), scrub: true, invalidateOnRefresh: true } });
      });

      // Story parallax
      $$('.story__img img').forEach(img => gsap.fromTo(img, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: img.parentElement, scrub: true } }));
      gsap.fromTo('.story__img--b', { y: 120 }, { y: -60, ease: 'none', scrollTrigger: { trigger: '.story__grid', scrub: true } });
    });

    mm.add('(max-width: 900px)', () => {
      const p = $$('#dtbSvg path');
      const tl = gsap.timeline({ scrollTrigger: { trigger: '#dtbStage', start: 'top 75%', once: true } });
      tl.to(p, { strokeDashoffset: 0, duration: 1.6, stagger: .04, ease: 'power2.inOut' })
        .to('#dtbSvg .g-txt', { opacity: 1, duration: .4 }, '-=.4')
        .to('#dtbPhoto', { clipPath: 'inset(0 0% 0 0)', duration: 1.2, ease: 'power2.inOut' }, '+=.3')
        .to('#dtbSvg', { opacity: .12, duration: 1 }, '<');
      cos.forEach(c => gsap.to(c, { opacity: 1, y: 0, duration: .8, ease: 'expo.out', scrollTrigger: { trigger: c, start: 'top 90%', once: true } }));
    });

    // Shared
    // manifesto words
    ScrollTrigger.create({ trigger: man, start: 'top 80%', end: 'bottom 40%', scrub: true, onUpdate: s => { const k = Math.round(s.progress * words.length); words.forEach((w, i) => w.classList.toggle('on', i < k)); } });
    // counters
    $$('.count').forEach(el => ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => count(el) }));
    // h2 reveal
    $$('.h2').forEach(h => {
      if (h.closest('.dtb') || h.closest('.work')) { gsap.from(h, { y: 60, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: h.closest('section'), start: 'top 75%', once: true } }); return; }
      gsap.from(h, { y: 70, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
    });
    // generic reveals
    ['.stat', '.story__text > *', '.process__head p', '.guide__list li', '.tlist li', '.svc li', '.cities li', '.awards li', '.acc details', '.ticks li', '.score', '.reviews__right', '.foot__cols > div', '.services__head .ulink'].forEach(sel => {
      $$(sel).forEach((el, i) => gsap.from(el, { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', delay: (i % 5) * .06, scrollTrigger: { trigger: el, start: 'top 92%', once: true } }));
    });
    // image clip reveals
    $$('.story__img--a, .vid, .wiz').forEach(el => gsap.from(el, { clipPath: 'inset(16% 16% 16% 16% round 14px)', opacity: 0, duration: 1.5, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true }, clearProps: 'clipPath' }));
    // process stacking
    const sc = $$('.scard');
    sc.forEach((c, i) => {
      c.style.setProperty('--i', i);
      if (i === sc.length - 1) return;
      gsap.to(c, { scale: .9 + i * .015, filter: 'brightness(.82)', ease: 'none', scrollTrigger: { trigger: sc[i + 1], start: 'top bottom', end: 'top 30%', scrub: true } });
    });
    // book
    gsap.from('.book__3d', { rotateY: -70, y: 80, opacity: 0, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: '.guide', start: 'top 70%', once: true } });
    // footer letters
    gsap.from('.foot__word span', { yPercent: 100, duration: 1.4, ease: 'expo.out', stagger: .06, scrollTrigger: { trigger: '.foot__word', start: 'top 95%', once: true } });
    gsap.from('.foot__big', { y: 60, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.foot', start: 'top 85%', once: true } });

    addEventListener('load', () => ScrollTrigger.refresh());
  } else {
    words.forEach(w => w.classList.add('on'));
    $$('#dtbSvg path').forEach(p => p.style.strokeDashoffset = 0);
    $$('.co, #dtbSvg .g-txt').forEach(e => { e.style.opacity = 1; e.style.transform = 'none'; });
    $('#dtbPhoto').style.clipPath = 'inset(0)'; $('#dtbSvg').style.opacity = .12;
    $$('.scard').forEach((c, i) => c.style.setProperty('--i', i));
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { count(e.target); io.unobserve(e.target); } }), { threshold: .4 });
    $$('.count').forEach(el => io.observe(el));
  }

  /* ---------- Quotes ---------- */
  const qs = $$('.q'), bars = $$('#qbars button');
  let qi = 0, qt;
  const showQ = i => {
    qi = (i + qs.length) % qs.length;
    qs.forEach((q, k) => q.classList.toggle('is-on', k === qi));
    bars.forEach((b, k) => { b.classList.remove('on', 'past'); if (k < qi) b.classList.add('past'); });
    void bars[qi].offsetWidth; bars[qi].classList.add('on');
    clearTimeout(qt); qt = setTimeout(() => showQ(qi + 1), 7000);
  };
  bars.forEach((b, k) => b.addEventListener('click', () => showQ(k)));
  $('#qPrev').addEventListener('click', () => showQ(qi - 1));
  $('#qNext').addEventListener('click', () => showQ(qi + 1));
  showQ(0);
  $('.vid__play').addEventListener('click', e => { e.currentTarget.innerHTML = '<span class="mono" style="font-size:9px;text-align:center;line-height:1.3">Video<br>placeholder</span>'; });

  /* ---------- Cursor, team float, magnetic ---------- */
  const cur = $('#cursor'), cl = $('span', cur), tf = $('#tfloat'), tfi = $('img', tf);
  if (fine && !reduce) {
    let mx = -100, my = -100, cx = mx, cy = my, tx = mx, ty = my;
    addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cur.classList.add('live'); });
    const loop = () => {
      cx += (mx - cx) * .22; cy += (my - cy) * .22; tx += (mx - tx) * .1; ty += (my - ty) * .1;
      cur.style.transform = `translate(${cx}px,${cy}px)`;
      tf.style.left = tx + 'px'; tf.style.top = ty + 'px';
      requestAnimationFrame(loop);
    };
    loop();
    $$('[data-cursor]').forEach(el => {
      el.addEventListener('mouseenter', () => { cl.textContent = el.dataset.cursor; cur.classList.add('big'); });
      el.addEventListener('mouseleave', () => cur.classList.remove('big'));
    });
    $$('#tlist li').forEach(li => {
      const pre = new Image(); pre.src = li.dataset.img;
      li.addEventListener('mouseenter', () => { tfi.src = li.dataset.img; tf.classList.add('on'); });
      li.addEventListener('mouseleave', () => tf.classList.remove('on'));
    });
    $$('.magnetic').forEach(b => {
      b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .2}px,${(e.clientY - r.top - r.height / 2) * .35}px)`; });
      b.addEventListener('mouseleave', () => b.style.transform = '');
    });
  } else cur.remove();

  /* ---------- Email forms ---------- */
  const okMail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
  const mark = () => { try { sessionStorage.setItem('nv-lead', 1); } catch (_) {} };
  [['#guideForm', '#guideOk'], ['#exitForm', '#exitOk']].forEach(([f, o]) => {
    const form = $(f), ok = $(o);
    form.addEventListener('submit', e => {
      e.preventDefault();
      const i = $('input', form);
      if (!okMail(i.value)) { form.classList.remove('err'); void form.offsetWidth; form.classList.add('err'); i.focus(); return; }
      form.hidden = true; ok.hidden = false; mark();
    });
  });

  /* ---------- Wizard ---------- */
  const wiz = $('#wiz'), steps = $$('.wz', wiz), next = $('#wzNext'), back = $('#wzBack'), err = $('#wzErr'), bar = $('#wzBar'), lab = $('#wzLab');
  let st = 1;
  const setLabel = t => { const r = $('.roll', next); if (r) r.innerHTML = `<span>${t}</span><span aria-hidden="true">${t}</span>`; };
  const go = s => {
    st = s;
    steps.forEach(f => f.classList.toggle('is-on', +f.dataset.step === s));
    bar.style.width = (Math.min(s, 3) / 3 * 100) + '%';
    lab.textContent = `Step ${Math.min(s, 3)} of 3`;
    back.hidden = s === 1;
    setLabel(s === 3 ? 'Request my free call' : 'Continue');
    err.textContent = '';
  };
  const check = () => {
    const f = steps[st - 1];
    if (st === 1 && !$('input[name=type]:checked', f)) return 'Choose a project type to continue.';
    if (st === 2) { if (!$('input[name=budget]:checked', f)) return 'Pick a rough budget.'; if (!$('input[name=when]:checked', f)) return 'Pick a timeframe.'; }
    if (st === 3) {
      const nm = $('input[name=name]', f), em = $('input[name=email]', f);
      nm.classList.toggle('bad', !nm.value.trim()); em.classList.toggle('bad', !okMail(em.value));
      if (!nm.value.trim()) { nm.focus(); return 'Please add your name.'; }
      if (!okMail(em.value)) { em.focus(); return 'Please add a valid email.'; }
    }
    return '';
  };
  next.addEventListener('click', () => {
    const m = check(); if (m) { err.textContent = m; return; }
    if (st < 3) go(st + 1); else { go(4); wiz.classList.add('finished'); mark(); }
  });
  back.addEventListener('click', () => go(st - 1));
  $$('input[name=type]', wiz).forEach(r => r.addEventListener('change', () => setTimeout(() => st === 1 && go(2), 320)));
  $$('input[name=when]', wiz).forEach(r => r.addEventListener('change', () => setTimeout(() => st === 2 && $('input[name=budget]:checked', wiz) && go(3), 320)));
  $$('input', wiz).forEach(i => i.addEventListener('input', () => { err.textContent = ''; i.classList.remove('bad'); }));

  /* ---------- Floating CTA ---------- */
  const fc = $('#fcta');
  const fcUpd = () => {
    const h = $('.hero').getBoundingClientRect(), c = $('#contact').getBoundingClientRect(), f = $('.foot').getBoundingClientRect();
    const past = h.bottom < innerHeight * .2 || scrollY > innerHeight * 1.2;
    const nearEnd = c.top < innerHeight && f.bottom > 0 && (c.top < innerHeight * .9 || f.top < innerHeight);
    fc.classList.toggle('show', past && !nearEnd);
  };
  addEventListener('scroll', fcUpd, { passive: true }); fcUpd();

  /* ---------- Exit intent ---------- */
  const exit = $('#exit');
  let armed = false; setTimeout(() => armed = true, 12000);
  const seen = () => { try { return sessionStorage.getItem('nv-exit') || sessionStorage.getItem('nv-lead'); } catch (_) { return true; } };
  const openExit = () => { if (!armed || seen() || body.classList.contains('notes-on')) return; try { sessionStorage.setItem('nv-exit', 1); } catch (_) {} exit.hidden = false; lenis && lenis.stop(); };
  const closeExit = () => { if (exit.hidden) return; exit.hidden = true; lenis && lenis.start(); };
  if (fine) document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY < 8) openExit(); });
  $('#exitX').addEventListener('click', closeExit);
  exit.addEventListener('click', e => { if (e.target === exit) closeExit(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeExit(); closeMenu(); } });

  /* ---------- Responsive re-place ---------- */
  let wasDesk = isDesk();
  addEventListener('resize', () => { if (isDesk() !== wasDesk) { wasDesk = isDesk(); placeCos(); } });

  /* ---------- "Why this layout" notes ---------- */
  const nb = $('#notes');
  const panel = document.createElement('div'); panel.className = 'npanel'; panel.setAttribute('aria-live', 'polite'); body.appendChild(panel);
  const secs = $$('main > section');
  let curSec = null;
  const updNote = () => {
    if (!body.classList.contains('notes-on')) return;
    const mid = innerHeight * .5;
    let found = secs[0];
    secs.forEach(s => { const r = s.getBoundingClientRect(); if (r.top <= mid && r.bottom >= mid) found = s; });
    const spacer = found.parentElement && found.parentElement.classList.contains('pin-spacer') ? found.parentElement : null;
    if (found === curSec) return;
    curSec && curSec.classList.remove('cur');
    curSec = found; found.classList.add('cur');
    const note = $('.cro-note', found);
    panel.innerHTML = (note ? note.innerHTML : '') + '<p class="npanel__k">Scroll to see the reasoning for each section</p>';
  };
  addEventListener('scroll', updNote, { passive: true });
  const setNotes = on => {
    body.classList.toggle('notes-on', on); nb.setAttribute('aria-pressed', on);
    $('em', nb).textContent = on ? 'Hide notes' : 'Why this layout';
    curSec && curSec.classList.remove('cur'); curSec = null; updNote();
  };
  nb.addEventListener('click', () => setNotes(!body.classList.contains('notes-on')));
  if (/[?&]notes=1/.test(location.search)) setNotes(true);
})();
