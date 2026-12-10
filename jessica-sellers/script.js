/* NWPMC Homes & Remodel — homepage interactions */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const hasGSAP = typeof window.gsap !== 'undefined';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const isMobile = () => window.innerWidth <= 720;

  if (!hasGSAP) document.documentElement.classList.remove('js');
  $('#year').textContent = new Date().getFullYear();

  /* ---------- toast ---------- */
  const toastEl = $('#toast');
  let toastT;
  const toast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('is-show'), 2600);
  };

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    if (hasGSAP) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }
  const scrollToEl = (target) => {
    const offset = -(parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 80) + 1;
    if (lenis) lenis.scrollTo(target, { offset, duration: 1.4 });
    else {
      const y = target.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const t = $(id);
      if (!t) return;
      e.preventDefault();
      closeMenu();
      scrollToEl(t);
    });
  });

  /* ---------- header ---------- */
  const header = $('#header');
  const floatCta = $('#floatCta');
  const mbar = $('#mbar');
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 40);
    const hide = y > 600 && y > lastY && !document.body.classList.contains('is-locked');
    header.classList.toggle('is-hidden', hide);
    const heroH = $('#hero').offsetHeight;
    floatCta.classList.toggle('is-visible', y > heroH * 0.8);
    mbar.classList.toggle('is-visible', y > 380);
    lastY = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  setTimeout(() => floatCta.classList.add('is-expanded'), 0);

  /* ---------- mobile menu ---------- */
  const burger = $('#burger');
  const mmenu = $('#mmenu');
  function closeMenu() {
    if (!mmenu.classList.contains('is-open')) return;
    mmenu.classList.remove('is-open');
    burger.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    mmenu.setAttribute('aria-hidden', 'true');
    unlock();
  }
  burger.addEventListener('click', () => {
    if (mmenu.classList.contains('is-open')) return closeMenu();
    mmenu.classList.add('is-open');
    burger.classList.add('is-open');
    burger.setAttribute('aria-expanded', 'true');
    mmenu.setAttribute('aria-hidden', 'false');
    lock();
    if (hasGSAP) gsap.fromTo('.mmenu__nav a', { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, duration: 0.7, delay: 0.2, ease: 'expo.out' });
  });

  function lock() { document.body.classList.add('is-locked'); lenis && lenis.stop(); }
  function unlock() { document.body.classList.remove('is-locked'); lenis && lenis.start(); }

  /* ---------- hero rotator ---------- */
  const words = $$('.rotator__word');
  let wi = 0;
  if (hasGSAP) gsap.set(words, { y: 0, yPercent: 0 });
  setInterval(() => {
    const cur = words[wi];
    wi = (wi + 1) % words.length;
    const next = words[wi];
    if (hasGSAP && !reduce) {
      gsap.to(cur, { yPercent: -100, opacity: 0, duration: 0.6, ease: 'expo.in', onComplete: () => cur.classList.remove('is-active') });
      gsap.fromTo(next, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, delay: 0.45, ease: 'expo.out', onStart: () => next.classList.add('is-active') });
    } else {
      cur.classList.remove('is-active');
      next.classList.add('is-active');
    }
  }, 2600);

  /* ---------- split headings into words ---------- */
  const splitWords = (el) => {
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const parts = n.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span');
            w.className = 'w';
            const i = document.createElement('span');
            i.textContent = p;
            w.appendChild(i);
            frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
      });
    };
    walk(el);
  };
  $$('.split').forEach(splitWords);

  /* ---------- GSAP animations ---------- */
  const intro = () => {
    if (!hasGSAP || reduce) return;
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.to('.hero__img', { scale: 1, duration: 2.4, ease: 'power2.out' }, 0)
      .from('.header__inner > *', { y: -20, opacity: 0, duration: 1, stagger: 0.08 }, 0.1)
      .from('.hero__title .split-line > span', { yPercent: 110, duration: 1.3, stagger: 0.12 }, 0.15)
      .fromTo('.hero .reveal-up', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.1 }, 0.4)
      .fromTo('.reveal-card', { y: 60, opacity: 0, rotateX: -10 }, { y: 0, opacity: 1, rotateX: 0, duration: 1.3 }, 0.6)
      .from('.quick__opt', { y: 20, opacity: 0, stagger: 0.05, duration: 0.8 }, 0.9);
  };

  const runLoader = () => {
    const loader = $('#loader');
    if (!hasGSAP || reduce || sessionStorage.getItem('nwpmc-loaded')) {
      loader.remove();
      if (hasGSAP && reduce) gsap.set('.reveal-up,.reveal-card', { opacity: 1 });
      intro();
      return;
    }
    sessionStorage.setItem('nwpmc-loaded', '1');
    const counter = { v: 0 };
    const tl = gsap.timeline();
    tl.to('.loader__logo', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
      .to(counter, {
        v: 100, duration: 1.2, ease: 'power2.inOut',
        onUpdate: () => {
          $('#loaderCount').textContent = Math.round(counter.v);
          $('#loaderBar').style.width = counter.v + '%';
        }
      }, 0.1)
      .to('.loader__inner', { opacity: 0, y: -20, duration: 0.5, ease: 'power2.in' })
      .to('.loader__panel--l', { xPercent: -100, duration: 1, ease: 'expo.inOut' }, '-=0.1')
      .to('.loader__panel--r', { xPercent: 100, duration: 1, ease: 'expo.inOut' }, '<')
      .add(intro, '-=0.75')
      .add(() => loader.remove());
  };

  if (hasGSAP) {
    gsap.registerPlugin(ScrollTrigger);

    if (!reduce) {
      // split headings
      $$('.split').forEach((h) => {
        if (h.closest('.hero')) return;
        gsap.from($$('.w > span', h), {
          yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.04,
          scrollTrigger: { trigger: h, start: 'top 86%' }
        });
      });
      // eyebrows
      $$('.section .eyebrow').forEach((e) => {
        gsap.from(e, { x: -20, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: e, start: 'top 90%' } });
      });
      // fade-ups
      ScrollTrigger.batch('.fade-up', {
        start: 'top 90%',
        onEnter: (b) => gsap.fromTo(b, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: 0.08 })
      });
      // service rows
      gsap.from('.svc__row', { y: 40, opacity: 0, duration: 1, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: '.svc', start: 'top 82%' } });
      // hero parallax
      gsap.to('.hero__media', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hero__inner', { yPercent: -8, opacity: 0.3, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'center center', end: 'bottom top', scrub: true } });
      // project cards
      ScrollTrigger.batch('.pcard', {
        start: 'top 92%',
        onEnter: (b) => gsap.fromTo(b, { y: 60, opacity: 0, clipPath: 'inset(12% 0 0 0 round 18px)' }, { y: 0, opacity: 1, clipPath: 'inset(0% 0 0 0 round 18px)', duration: 1.2, ease: 'expo.out', stagger: 0.08 })
      });
      // parallax imagery
      $$('.resto__bg img, .commercial__img img, .contact__bg img').forEach((img) => {
        gsap.fromTo(img, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: img.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      gsap.from('.commercial__img--b', { y: 80, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.commercial__media', start: 'top 75%' } });
      gsap.from('.commercial__badge', { scale: 0.6, opacity: 0, duration: 1.2, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.commercial__media', start: 'top 60%' } });
      // timeline
      gsap.from('.timeline li', { x: 40, opacity: 0, duration: 1, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '.timeline', start: 'top 80%' } });
      // steps
      gsap.from('.step', { y: 50, opacity: 0, duration: 1, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '.steps', start: 'top 82%' } });
      gsap.to('#stepsProgress', { width: '100%', ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 80%', end: 'bottom 55%', scrub: true } });
      // comparison table rows
      gsap.from('.ct__row:not(.ct__row--head)', { x: 30, opacity: 0, duration: 0.8, stagger: 0.06, ease: 'expo.out', scrollTrigger: { trigger: '.compare-table', start: 'top 78%' } });
      // reviews
      gsap.from('.review', { x: 80, opacity: 0, duration: 1.1, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.rtrack', start: 'top 85%' } });
      // studio
      gsap.from('.studio__preview', { clipPath: 'inset(0 100% 0 0 round 24px)', duration: 1.5, ease: 'expo.inOut', scrollTrigger: { trigger: '.studio', start: 'top 78%' } });
      gsap.from('.studio__panel', { y: 50, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.studio', start: 'top 75%' } });
      // compare sweep
      ScrollTrigger.create({
        trigger: '#compare', start: 'top 70%', once: true,
        onEnter: () => {
          const o = { v: 50 };
          gsap.timeline()
            .to(o, { v: 82, duration: 0.9, ease: 'power2.inOut', onUpdate: () => setPos(o.v) })
            .to(o, { v: 20, duration: 1.1, ease: 'power2.inOut', onUpdate: () => setPos(o.v) })
            .to(o, { v: 50, duration: 0.9, ease: 'power2.inOut', onUpdate: () => setPos(o.v) });
        }
      });
      // form
      gsap.from('.form', { y: 60, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.contact', start: 'top 70%' } });
      // footer mark
      gsap.from('.footer__mark', { yPercent: 40, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.footer__mark', start: 'top 98%' } });
    } else {
      gsap.set('.fade-up', { opacity: 1 });
    }

    // counters
    $$('[data-count]').forEach((el) => {
      const end = parseFloat(el.dataset.count);
      const dec = parseInt(el.dataset.decimals || '0', 10);
      const o = { v: 0 };
      ScrollTrigger.create({
        trigger: el, start: 'top 92%', once: true,
        onEnter: () => gsap.to(o, { v: end, duration: reduce ? 0 : 2.2, ease: 'power3.out', onUpdate: () => (el.textContent = o.v.toFixed(dec)) })
      });
    });

    window.addEventListener('load', () => ScrollTrigger.refresh());
  } else {
    $$('[data-count]').forEach((el) => (el.textContent = el.dataset.count));
  }
  runLoader();

  /* ---------- cursor ---------- */
  if (fine && hasGSAP && !reduce) {
    const cursor = $('.cursor');
    const dot = $('.cursor__dot');
    const ring = $('.cursor__ring');
    const xd = gsap.quickTo(dot, 'x', { duration: 0.1 }), yd = gsap.quickTo(dot, 'y', { duration: 0.1 });
    const xr = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' }), yr = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' });
    window.addEventListener('mousemove', (e) => { xd(e.clientX); yd(e.clientY); xr(e.clientX); yr(e.clientY); });
    document.addEventListener('mouseover', (e) => {
      const t = e.target;
      cursor.classList.toggle('is-view', !!t.closest('.pcard'));
      cursor.classList.toggle('is-hover', !t.closest('.pcard') && !!t.closest('a,button,label,.compare,summary'));
    });
    document.addEventListener('mouseleave', () => gsap.to([dot, ring], { opacity: 0 }));
    document.addEventListener('mouseenter', () => gsap.to([dot, ring], { opacity: 1 }));
  }

  /* ---------- magnetic buttons ---------- */
  if (fine && hasGSAP && !reduce) {
    $$('.magnetic').forEach((b) => {
      b.addEventListener('mousemove', (e) => {
        const r = b.getBoundingClientRect();
        gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.5, ease: 'power3.out' });
      });
      b.addEventListener('mouseleave', () => gsap.to(b, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1,0.4)' }));
    });
  }

  /* ---------- services hover image ---------- */
  const float = $('.svc__float');
  if (fine && hasGSAP && !reduce && float) {
    const fimg = $('img', float);
    const fx = gsap.quickTo(float, 'x', { duration: 0.6, ease: 'power3' });
    const fy = gsap.quickTo(float, 'y', { duration: 0.6, ease: 'power3' });
    $('#svcList').addEventListener('mousemove', (e) => { fx(e.clientX + 40); fy(e.clientY - 20); });
    $$('.svc__row').forEach((row) => {
      row.addEventListener('mouseenter', () => {
        fimg.src = row.dataset.img;
        gsap.to(float, { opacity: 1, scale: 1, rotate: -3, duration: 0.5, ease: 'expo.out', xPercent: 0, yPercent: -50 });
      });
      row.addEventListener('mouseleave', () => gsap.to(float, { opacity: 0, scale: 0.6, rotate: 0, duration: 0.4, ease: 'power3.out' }));
    });
    gsap.set(float, { xPercent: 0, yPercent: -50, x: -500, y: -500 });
  }

  /* ---------- project filters ---------- */
  const cards = $$('.pcard');
  $$('.filter').forEach((f) => {
    f.addEventListener('click', () => {
      $$('.filter').forEach((x) => x.classList.toggle('is-active', x === f));
      const cat = f.dataset.filter;
      const show = cards.filter((c) => cat === 'all' || c.dataset.cat === cat);
      const apply = () => {
        cards.forEach((c) => c.classList.toggle('is-hidden', !show.includes(c)));
        if (hasGSAP) {
          ScrollTrigger.refresh();
          gsap.fromTo(show, { opacity: 0, y: 30, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, clipPath: 'inset(0% 0 0 0 round 18px)', duration: 0.8, stagger: 0.06, ease: 'expo.out' });
        }
      };
      if (hasGSAP) gsap.to(cards.filter((c) => !c.classList.contains('is-hidden')), { opacity: 0, y: 20, duration: 0.25, stagger: 0.02, onComplete: apply });
      else apply();
    });
  });

  /* ---------- lightbox ---------- */
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-label', 'Project photo');
  lb.innerHTML = `<button class="lightbox__close" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    <button class="lightbox__arrow lightbox__arrow--p" aria-label="Previous"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button>
    <button class="lightbox__arrow lightbox__arrow--n" aria-label="Next"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>
    <div><img alt=""><div class="lightbox__cap"><strong></strong><em></em><div style="margin-top:18px"><button class="btn btn--gold btn--sm" data-lb-cta>Get an estimate for a project like this</button></div></div></div>`;
  document.body.appendChild(lb);
  let lbIdx = 0;
  const visibleCards = () => cards.filter((c) => !c.classList.contains('is-hidden'));
  const showLb = (i) => {
    const vc = visibleCards();
    lbIdx = (i + vc.length) % vc.length;
    const c = vc[lbIdx];
    const img = $('img', c);
    $('img', lb).src = img.src.replace(/w=\d+/, 'w=1800');
    $('img', lb).alt = img.alt;
    $('strong', lb).textContent = $('figcaption strong', c).textContent;
    $('em', lb).textContent = `${$('figcaption span', c).textContent} · ${$('figcaption em', c).textContent}`;
  };
  const openLb = (c) => { showLb(visibleCards().indexOf(c)); lb.classList.add('is-open'); lock(); };
  const closeLb = () => { lb.classList.remove('is-open'); unlock(); };
  cards.forEach((c) => c.addEventListener('click', () => openLb(c)));
  $('.lightbox__close', lb).addEventListener('click', closeLb);
  $('.lightbox__arrow--p', lb).addEventListener('click', () => showLb(lbIdx - 1));
  $('.lightbox__arrow--n', lb).addEventListener('click', () => showLb(lbIdx + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
  $('[data-lb-cta]', lb).addEventListener('click', () => {
    const cat = $('figcaption span', visibleCards()[lbIdx]).textContent;
    const map = { 'New Build': 'New Construction', Kitchen: 'Kitchen / Bath Remodel', Bath: 'Kitchen / Bath Remodel', Commercial: 'Commercial', Restoration: 'Restoration' };
    closeLb();
    openDrawer(map[cat]);
  });

  /* ---------- before / after ---------- */
  const compare = $('#compare');
  const range = $('.compare__range', compare);
  function setPos(v) { compare.style.setProperty('--pos', v + '%'); range.value = v; }
  range.addEventListener('input', () => setPos(range.value));
  $$('.ba__tab').forEach((t) => {
    t.addEventListener('click', () => {
      $$('.ba__tab').forEach((x) => x.classList.toggle('is-active', x === t));
      const a = $('.compare__after', compare), b = $('.compare__before img', compare);
      const swap = () => { a.src = t.dataset.after; b.src = t.dataset.before; $('#baMeta').textContent = t.dataset.meta; };
      if (hasGSAP) {
        gsap.to([a, b], { opacity: 0, duration: 0.25, onComplete: () => { swap(); gsap.to([a, b], { opacity: 1, duration: 0.5, delay: 0.1 }); } });
        const o = { v: parseFloat(range.value) };
        gsap.to(o, { v: 50, duration: 0.8, ease: 'expo.out', onUpdate: () => setPos(o.v) });
      } else swap();
    });
  });

  /* ---------- cabinetry studio ---------- */
  $$('.studio__tab').forEach((t) => {
    t.addEventListener('click', () => {
      $$('.studio__tab').forEach((x) => x.classList.toggle('is-active', x === t));
      $$('.studio__group').forEach((g) => g.classList.toggle('is-active', g.dataset.group === t.dataset.panel));
      const first = $(`.studio__group[data-group="${t.dataset.panel}"] .swatch`);
      first && first.click();
    });
  });
  $$('.swatch').forEach((s) => {
    s.addEventListener('click', () => {
      $$('.swatch').forEach((x) => x.classList.toggle('is-active', x === s));
      const img = $('#studioImg');
      const update = () => {
        img.src = s.dataset.img;
        $('#studioTag').textContent = s.dataset.tag;
        $('#studioTitle').textContent = s.dataset.title.replace(/&amp;/g, '&');
        $('#studioDesc').textContent = s.dataset.desc;
      };
      if (hasGSAP && !reduce) {
        gsap.to(img, { opacity: 0, scale: 1.04, duration: 0.3, onComplete: () => { update(); gsap.to(img, { opacity: 1, scale: 1, duration: 0.8, ease: 'expo.out' }); } });
        gsap.fromTo('.studio__caption', { y: 14, opacity: 0.4 }, { y: 0, opacity: 1, duration: 0.7, ease: 'expo.out' });
      } else update();
    });
  });

  /* ---------- reviews nav ---------- */
  const track = $('#rtrack');
  const step = () => ($('.review', track).offsetWidth + 20);
  $('#revPrev').addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  $('#revNext').addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));

  /* =========================================================
     ESTIMATE DRAWER — side panel with project "cart" + upsells
     ========================================================= */
  const drawer = $('#drawer');
  const overlay = $('#drawerOverlay');
  const stepsEls = $$('.dstep', drawer);
  const stepLabels = $$('#drawerSteps li');
  const nextBtn = $('#drawerNext');
  const backBtn = $('#drawerBack');
  const svcInputs = $$('input[name="svc"]', drawer);
  const addonInputs = $$('input[name="addon"]', drawer);
  const titles = ['Build your project', 'Add popular upgrades', 'Timeline & budget', 'Almost done', 'All set'];
  let current = 1;

  const selected = () => ({
    svc: svcInputs.filter((i) => i.checked).map((i) => i.value),
    add: addonInputs.filter((i) => i.checked && !i.closest('.addon').classList.contains('is-dim')).map((i) => i.value)
  });

  const renderSummary = () => {
    const { svc, add } = selected();
    const list = $('#summaryList');
    const total = svc.length + add.length;
    $('#summaryCount').textContent = `${total} item${total === 1 ? '' : 's'}`;
    const badge = $('#headerBadge');
    badge.hidden = total === 0;
    badge.textContent = total;
    if (!total) { list.innerHTML = '<li class="summary__empty">Nothing selected yet</li>'; }
    else {
      list.innerHTML = svc.map((v) => `<li>${v}<button type="button" data-rm-svc="${v}" aria-label="Remove ${v}">×</button></li>`).join('') +
        add.map((v) => `<li class="is-addon">+ ${v}<button type="button" data-rm-add="${v}" aria-label="Remove ${v}">×</button></li>`).join('');
    }
    $('#urgentNote').hidden = !svc.includes('Water Damage');
    // filter upsells to what's relevant
    $$('.addon').forEach((a) => {
      const f = a.dataset.for;
      const rel = f === '*' || !svc.length || f.split(',').some((x) => svc.includes(x));
      a.classList.toggle('is-dim', !rel);
    });
  };
  $('#summaryList').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const inp = b.dataset.rmSvc ? svcInputs.find((i) => i.value === b.dataset.rmSvc) : addonInputs.find((i) => i.value === b.dataset.rmAdd);
    if (inp) inp.checked = false;
    renderSummary();
  });
  [...svcInputs, ...addonInputs].forEach((i) => i.addEventListener('change', () => {
    renderSummary();
    if (i.checked && i.name === 'addon') toast(`Added: ${i.value}`);
    if (i.checked && hasGSAP) gsap.fromTo('#summaryCount', { scale: 1.3 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' });
  }));
  $('#summaryToggle').addEventListener('click', (e) => {
    const t = e.currentTarget;
    const open = t.getAttribute('aria-expanded') === 'true';
    t.setAttribute('aria-expanded', String(!open));
    $('#summaryList').classList.toggle('is-open', !open);
  });

  const goStep = (n) => {
    current = n;
    stepsEls.forEach((s) => s.classList.toggle('is-active', +s.dataset.step === n));
    stepLabels.forEach((l, i) => { l.classList.toggle('is-active', i + 1 === n); l.classList.toggle('is-done', i + 1 < n); });
    $('#drawerProgress').style.width = Math.min(n, 4) * 25 + '%';
    $('#drawerTitle').textContent = titles[n - 1];
    backBtn.hidden = n === 1 || n === 5;
    nextBtn.textContent = n === 4 ? 'Get my free estimate' : 'Continue';
    drawer.classList.toggle('is-done', n === 5);
    $('.drawer__body', drawer).scrollTop = 0;
  };

  const validate = (scope) => {
    let ok = true;
    $$('[required]', scope).forEach((f) => {
      let valid = f.value.trim() !== '';
      if (valid && f.type === 'email') valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value);
      if (valid && f.type === 'tel') valid = f.value.replace(/\D/g, '').length >= 10;
      f.closest('.field').classList.toggle('is-error', !valid);
      if (!valid && ok) { f.focus(); ok = false; }
    });
    return ok;
  };

  nextBtn.addEventListener('click', () => {
    if (current === 1 && !selected().svc.length) {
      toast('Pick at least one project type');
      if (hasGSAP) gsap.fromTo('.dcards', { x: -8 }, { x: 0, duration: 0.5, ease: 'elastic.out(1,0.3)' });
      return;
    }
    if (current === 4) {
      if (!validate($('#drawerForm'))) { toast('Please complete the required fields'); return; }
      goStep(5);
      return;
    }
    goStep(current + 1);
  });
  backBtn.addEventListener('click', () => goStep(Math.max(1, current - 1)));

  function openDrawer(preset) {
    if (current === 5) {
      // start fresh after a completed request
      [...svcInputs, ...addonInputs].forEach((i) => (i.checked = false));
      $('#drawerForm').reset();
      goStep(1);
    }
    if (preset) {
      const inp = svcInputs.find((i) => i.value === preset);
      if (inp) inp.checked = true;
    }
    renderSummary();
    closeMenu();
    drawer.classList.add('is-open');
    overlay.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    header.classList.remove('is-hidden');
    lock();
    if (hasGSAP && !reduce) gsap.fromTo($$('.dstep.is-active .dcard, .dstep.is-active .addon', drawer), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.05, delay: 0.25, ease: 'expo.out' });
    setTimeout(() => $('#drawerClose').focus({ preventScroll: true }), 350);
  }
  function closeDrawer() {
    drawer.classList.remove('is-open');
    overlay.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    unlock();
  }
  $$('[data-open-estimate]').forEach((b) => b.addEventListener('click', () => openDrawer(b.dataset.preset)));
  $$('[data-quick]').forEach((b) => b.addEventListener('click', () => {
    openDrawer(b.dataset.quick);
  }));
  $('#drawerClose').addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (lb.classList.contains('is-open')) closeLb();
    else if (drawer.classList.contains('is-open')) closeDrawer();
    else closeMenu();
  });
  renderSummary();

  /* ---------- contact form ---------- */
  const cform = $('#contactForm');
  cform.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate(cform)) { toast('Please complete the required fields'); return; }
    const s = $('.form__success', cform);
    s.hidden = false;
    if (hasGSAP) gsap.fromTo(s, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'expo.out' });
  });
  $$('.field input, .field select').forEach((f) => f.addEventListener('input', () => f.closest('.field').classList.remove('is-error')));
})();
