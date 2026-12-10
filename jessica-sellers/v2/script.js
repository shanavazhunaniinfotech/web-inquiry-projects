/* NWPMC Homes & Remodel — V2 interactions */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const G = typeof window.gsap !== 'undefined';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const anim = G && !reduce;

  if (!G) document.documentElement.classList.remove('js');
  $('#year').textContent = new Date().getFullYear();

  /* toast */
  const toastEl = $('#toast');
  let tT;
  const toast = (m) => { toastEl.textContent = m; toastEl.classList.add('is-show'); clearTimeout(tT); tT = setTimeout(() => toastEl.classList.remove('is-show'), 2600); };

  /* smooth scroll */
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    if (G) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    else { const r = (t) => { lenis.raf(t); requestAnimationFrame(r); }; requestAnimationFrame(r); }
  }
  const lock = () => { document.body.classList.add('is-locked'); lenis && lenis.stop(); };
  const unlock = () => { document.body.classList.remove('is-locked'); lenis && lenis.start(); };
  const goTo = (el) => {
    if (lenis) lenis.scrollTo(el, { offset: -90, duration: 1.4 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 90, behavior: reduce ? 'auto' : 'smooth' });
  };
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const t = $(id);
    if (!t) return;
    e.preventDefault();
    closeSheet();
    goTo(t);
  }));

  /* nav */
  const nav = $('#nav'), mbar = $('#mbar');
  let lastY = 0;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('is-stuck', y > 30);
    nav.classList.toggle('is-hidden', y > 800 && y > lastY + 2 && !document.body.classList.contains('is-locked'));
    if (y < lastY - 2) nav.classList.remove('is-hidden');
    mbar.classList.toggle('is-visible', y > 500);
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* mobile sheet */
  const burger = $('#burger'), sheet = $('#sheet');
  function closeSheet() {
    if (!sheet.classList.contains('is-open')) return;
    sheet.classList.remove('is-open'); burger.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false'); sheet.setAttribute('aria-hidden', 'true'); unlock();
  }
  burger.addEventListener('click', () => {
    if (sheet.classList.contains('is-open')) return closeSheet();
    sheet.classList.add('is-open'); burger.classList.add('is-open');
    burger.setAttribute('aria-expanded', 'true'); sheet.setAttribute('aria-hidden', 'false'); lock();
    if (anim) gsap.fromTo('.sheet nav a', { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.04, duration: 0.7, ease: 'expo.out' });
  });

  /* split words helper */
  const splitWords = (el, cls = 'w') => {
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span'); w.className = cls;
            const i = document.createElement('span'); i.textContent = p;
            w.appendChild(i); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !n.classList.contains('pill')) walk(n);
      });
    };
    walk(el);
  };

  /* live Pacific clock */
  const clock = $('#clock');
  const tick = () => {
    try { clock.textContent = new Date().toLocaleTimeString('en-US', { timeZone: 'America/Los_Angeles', hour: 'numeric', minute: '2-digit' }); } catch (e) { /* keep default */ }
  };
  tick(); setInterval(tick, 15000);

  /* =========================================================
     GSAP
     ========================================================= */
  if (G) {
    gsap.registerPlugin(ScrollTrigger);

    // counters
    $$('[data-count]').forEach((el) => {
      const end = parseFloat(el.dataset.count), dec = +(el.dataset.decimals || 0), o = { v: 0 };
      ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => gsap.to(o, { v: end, duration: reduce ? 0 : 2, ease: 'power3.out', onUpdate: () => (el.textContent = o.v.toFixed(dec)) }) });
    });

    if (anim) {
      /* hero intro */
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.from('.nav__pill', { y: -30, opacity: 0, duration: 1.1 }, 0)
        .from('.hero__meta > *', { y: 16, opacity: 0, duration: 1, stagger: 0.08 }, 0.1)
        .from('.hero__title .line > span', { yPercent: 115, duration: 1.4, stagger: 0.1 }, 0.15)
        .from('.hero__row > *', { y: 26, opacity: 0, duration: 1.1, stagger: 0.1 }, 0.55)
        .fromTo('.hero__frame', { clipPath: 'inset(14% 10% 0% 10% round 32px)' }, { clipPath: 'inset(0% 0% 0% 0% round 32px)', duration: 1.8, ease: 'expo.inOut' }, 0.3)
        .from('.hero__img', { scale: 1.3, duration: 2.4, ease: 'expo.out' }, 0.3)
        .from('.hero__chip', { y: 20, opacity: 0, scale: 0.9, duration: 1, stagger: 0.12, ease: 'back.out(1.6)' }, 1.4)
        .from('.ebar', { y: 40, opacity: 0, duration: 1.1 }, 1.2);

      gsap.to('.hero__img', { yPercent: 10, scale: 1.06, ease: 'none', scrollTrigger: { trigger: '.hero__frame', start: 'top 60%', end: 'bottom top', scrub: true } });

      /* titles */
      $$('.title, .cta__title').forEach((h) => {
        splitWords(h);
        gsap.from($$('.w > span', h), { yPercent: 115, duration: 1.2, stagger: 0.035, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } });
      });

      /* statement ink-in */
      const st = $('#statement');
      splitWords(st, 'sw');
      const sws = $$('.sw', st);
      gsap.set(sws, { opacity: 0.14 });
      gsap.to(sws, { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: st, start: 'top 80%', end: 'bottom 45%', scrub: true } });
      gsap.from('.pill', { width: 0, duration: 1.2, ease: 'expo.out', stagger: 0.15, scrollTrigger: { trigger: st, start: 'top 75%' } });
      gsap.from('.numbers > div', { y: 30, opacity: 0, duration: 1, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.numbers', start: 'top 88%' } });

      /* generic reveals */
      const rv = (sel, trig, opts = {}) => $$(sel).forEach((el) => gsap.from(el, { y: 50, opacity: 0, duration: 1.2, ease: 'expo.out', ...opts, scrollTrigger: { trigger: trig || el, start: 'top 88%' } }));
      rv('.head__sub'); rv('.em__lead'); rv('.com__lead'); rv('.seg');
      rv('.compare', null, { y: 80, scale: 0.97 });
      rv('.vs__col', null, { y: 70 });
      rv('.rev__stage'); rv('.area__map'); rv('.cform', null, { y: 80 });
      rv('.com__img', null, { scale: 0.92, y: 0 });
      gsap.from('.bento > *', { y: 60, opacity: 0, duration: 1.2, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: '.bento', start: 'top 82%' } });
      gsap.from('.em__steps li', { x: 40, opacity: 0, duration: 1, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.em__steps', start: 'top 82%' } });
      gsap.from('.sectors li', { x: -30, opacity: 0, duration: 1, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: '.sectors', start: 'top 85%' } });
      gsap.from('.faqs__list details', { y: 24, opacity: 0, duration: 0.9, stagger: 0.06, ease: 'expo.out', scrollTrigger: { trigger: '.faqs__list', start: 'top 85%' } });
      gsap.from('.cities li', { y: 16, opacity: 0, duration: 0.7, stagger: 0.03, ease: 'expo.out', scrollTrigger: { trigger: '.cities', start: 'top 90%' } });
      gsap.from('.em', { clipPath: 'inset(8% 4% 8% 4% round 36px)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: '.em', start: 'top 80%' } });
      gsap.fromTo('.cta__bg', { yPercent: -10 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.cta', start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.from('.footer__word', { yPercent: 50, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.footer__word', start: 'top 95%' } });

      /* stacked service cards */
      const cards = $$('.scard');
      cards.forEach((c, i) => {
        c.style.setProperty('--i', i);
        if (i < cards.length - 1) {
          gsap.to(c, { scale: 0.92 + i * 0.008, filter: 'brightness(.9)', ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top 90%', end: 'top 25%', scrub: true } });
        }
      });
    } else {
      $$('.scard').forEach((c, i) => c.style.setProperty('--i', i));
    }

    /* horizontal work gallery */
    const mm = gsap.matchMedia();
    mm.add('(min-width: 901px)', () => {
      const track = $('#workTrack');
      const dist = () => Math.max(0, track.scrollWidth - innerWidth);
      const tw = gsap.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: {
          trigger: '.work', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: (s) => { $('#workBar').style.width = s.progress * 100 + '%'; }
        }
      });
      if (anim) {
        $$('.wcard img').forEach((img) => {
          gsap.fromTo(img, { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: img.parentElement, containerAnimation: tw, start: 'left right', end: 'right 60%', scrub: true } });
        });
      }
      return () => gsap.set(track, { x: 0 });
    });

    /* process steps */
    const steps = $$('.pstep:not(.pstep--cta)');
    const imgs = $$('.proc__media img');
    steps.forEach((s, i) => {
      ScrollTrigger.create({
        trigger: s, start: 'top 62%', end: 'bottom 62%',
        onToggle: (self) => {
          if (!self.isActive) return;
          steps.forEach((x, j) => x.classList.toggle('is-active', j === i));
          imgs.forEach((x, j) => x.classList.toggle('is-active', j === i));
        }
      });
    });

    /* nav current section */
    $$('.nav__links a').forEach((a) => {
      const sec = $(a.getAttribute('href'));
      if (!sec) return;
      ScrollTrigger.create({ trigger: sec, start: 'top 50%', end: 'bottom 50%', onToggle: (s) => a.classList.toggle('is-current', s.isActive) });
    });

    addEventListener('load', () => ScrollTrigger.refresh());
  } else {
    $$('[data-count]').forEach((el) => (el.textContent = el.dataset.count));
    $$('.scard').forEach((c, i) => c.style.setProperty('--i', i));
  }

  /* magnetic */
  if (fine && anim) {
    $$('.magnetic').forEach((b) => {
      b.addEventListener('mousemove', (e) => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.2, y: (e.clientY - r.top - r.height / 2) * 0.3, duration: 0.5, ease: 'power3.out' }); });
      b.addEventListener('mouseleave', () => gsap.to(b, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1,0.4)' }));
    });
  }

  /* lightbox */
  const wcards = $$('.wcard');
  const lb = document.createElement('div');
  lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-label', 'Project photo');
  lb.innerHTML = `<button class="lb__btn lb__x" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  <button class="lb__btn lb__p" aria-label="Previous"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button>
  <button class="lb__btn lb__n" aria-label="Next"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>
  <div><img alt=""><div class="lb__cap"><strong></strong><em></em><div style="margin-top:16px"><button class="btn btn--ink btn--sm" data-lb-cta>Estimate a project like this</button></div></div></div>`;
  document.body.appendChild(lb);
  let li = 0;
  const showLb = (i) => {
    li = (i + wcards.length) % wcards.length;
    const c = wcards[li], img = $('img', c);
    $('img', lb).src = img.src.replace(/w=\d+/, 'w=1800'); $('img', lb).alt = img.alt;
    $('strong', lb).textContent = $('figcaption strong', c).textContent;
    $('em', lb).textContent = `${$('figcaption span', c).textContent} · ${$('figcaption em', c).textContent}`;
  };
  const closeLb = () => { lb.classList.remove('is-open'); unlock(); };
  wcards.forEach((c, i) => c.addEventListener('click', () => { showLb(i); lb.classList.add('is-open'); lock(); }));
  $('.lb__x', lb).addEventListener('click', closeLb);
  $('.lb__p', lb).addEventListener('click', () => showLb(li - 1));
  $('.lb__n', lb).addEventListener('click', () => showLb(li + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
  $('[data-lb-cta]', lb).addEventListener('click', () => {
    const map = { 'New build': 'New Construction', ADU: 'New Construction', Kitchen: 'Kitchen / Bath Remodel', Bath: 'Kitchen / Bath Remodel', Commercial: 'Commercial', Restoration: 'Restoration', Cabinetry: 'Cabinetry & Countertops' };
    const cat = $('figcaption span', wcards[li]).textContent;
    closeLb(); openDrawer(map[cat]);
  });

  /* before / after */
  const cmp = $('#compare'), rng = $('.compare__range', cmp);
  const setPos = (v) => { cmp.style.setProperty('--pos', v + '%'); rng.value = v; };
  rng.addEventListener('input', () => setPos(rng.value));
  if (anim) {
    ScrollTrigger.create({ trigger: cmp, start: 'top 65%', once: true, onEnter: () => {
      const o = { v: 50 };
      gsap.timeline().to(o, { v: 80, duration: 0.9, ease: 'power2.inOut', onUpdate: () => setPos(o.v) })
        .to(o, { v: 22, duration: 1.1, ease: 'power2.inOut', onUpdate: () => setPos(o.v) })
        .to(o, { v: 50, duration: 0.9, ease: 'power2.inOut', onUpdate: () => setPos(o.v) });
    } });
  }
  $$('.seg__btn').forEach((b) => b.addEventListener('click', () => {
    $$('.seg__btn').forEach((x) => x.classList.toggle('is-active', x === b));
    const a = $('.compare__after', cmp), bf = $('.compare__before img', cmp);
    const swap = () => { a.src = b.dataset.after; bf.src = b.dataset.before; $('#baMeta').textContent = b.dataset.meta; };
    if (anim) {
      gsap.to([a, bf], { opacity: 0, duration: 0.25, onComplete: () => { swap(); gsap.to([a, bf], { opacity: 1, duration: 0.5, delay: 0.1 }); } });
      const o = { v: +rng.value }; gsap.to(o, { v: 50, duration: 0.8, ease: 'expo.out', onUpdate: () => setPos(o.v) });
    } else swap();
  }));

  /* studio chips */
  $$('.chipbtn').forEach((c) => c.addEventListener('click', () => {
    $$('.chipbtn').forEach((x) => x.classList.toggle('is-active', x === c));
    const img = $('#studioImg');
    const upd = () => { img.src = c.dataset.img; $('#studioTag').textContent = c.dataset.tag; $('#studioTitle').textContent = c.dataset.title; $('#studioDesc').textContent = c.dataset.desc; };
    if (anim) {
      gsap.to(img, { opacity: 0, scale: 1.04, duration: 0.3, onComplete: () => { upd(); gsap.to(img, { opacity: 1, scale: 1, duration: 0.9, ease: 'expo.out' }); } });
      gsap.fromTo('.bento__cap', { y: 12, opacity: 0.5 }, { y: 0, opacity: 1, duration: 0.7, ease: 'expo.out' });
    } else upd();
  }));

  /* commercial sectors */
  const comImg = $('#comImg');
  const setSector = (li) => {
    if (li.classList.contains('is-active')) return;
    $$('#sectors li').forEach((x) => x.classList.toggle('is-active', x === li));
    if (anim) gsap.to(comImg, { opacity: 0, scale: 1.05, duration: 0.25, onComplete: () => { comImg.src = li.dataset.img; gsap.to(comImg, { opacity: 1, scale: 1, duration: 0.8, ease: 'expo.out' }); } });
    else comImg.src = li.dataset.img;
  };
  $$('#sectors li').forEach((li) => { li.addEventListener('mouseenter', () => setSector(li)); li.addEventListener('click', () => setSector(li)); });

  /* reviews */
  const quotes = $$('.rq');
  let qi = 0, qTween = null;
  const showQ = (i) => {
    qi = (i + quotes.length) % quotes.length;
    quotes.forEach((q, j) => q.classList.toggle('is-active', j === qi));
    $('#revCount').textContent = `${String(qi + 1).padStart(2, '0')} / ${String(quotes.length).padStart(2, '0')}`;
    if (anim) gsap.from($('p', quotes[qi]), { y: 20, opacity: 0, duration: 0.9, ease: 'expo.out' });
    if (G) {
      qTween && qTween.kill();
      qTween = gsap.fromTo('#revBar', { width: '0%' }, { width: '100%', duration: 7, ease: 'none', onComplete: () => showQ(qi + 1) });
    }
  };
  $('#revPrev').addEventListener('click', () => showQ(qi - 1));
  $('#revNext').addEventListener('click', () => showQ(qi + 1));
  $('#revStage').addEventListener('mouseenter', () => qTween && qTween.pause());
  $('#revStage').addEventListener('mouseleave', () => qTween && qTween.resume());
  if (G) ScrollTrigger.create({ trigger: '#revStage', start: 'top 80%', once: true, onEnter: () => showQ(0) });
  else showQ(0);

  /* =========================================================
     ESTIMATE DRAWER
     ========================================================= */
  const drawer = $('#drawer'), scrim = $('#scrim');
  const stepEls = $$('.dstep', drawer);
  const nextBtn = $('#drawerNext'), backBtn = $('#drawerBack');
  const svcIn = $$('input[name="svc"]', drawer), addIn = $$('input[name="addon"]', drawer);
  const titles = ['What are you planning?', 'Add popular upgrades', 'Timeline & budget', 'Where should we send it?', 'All set'];
  let cur = 1;

  const sel = () => ({
    svc: svcIn.filter((i) => i.checked).map((i) => i.value),
    add: addIn.filter((i) => i.checked && !i.closest('.addon').classList.contains('is-dim')).map((i) => i.value)
  });
  const render = () => {
    const { svc, add } = sel(), n = svc.length + add.length;
    $('#basketCount').textContent = `${n} item${n === 1 ? '' : 's'}`;
    const nc = $('#navCount'); nc.hidden = !n; nc.textContent = n;
    $('#basketList').innerHTML = n
      ? svc.map((v) => `<li>${v}<button type="button" data-rs="${v}" aria-label="Remove ${v}">×</button></li>`).join('') + add.map((v) => `<li class="is-add">+ ${v}<button type="button" data-ra="${v}" aria-label="Remove ${v}">×</button></li>`).join('')
      : '<li class="empty">Nothing selected yet</li>';
    $('#urgentNote').hidden = !svc.includes('Water Damage');
    $$('.addon').forEach((a) => {
      const f = a.dataset.for;
      a.classList.toggle('is-dim', !(f === '*' || !svc.length || f.split(',').some((x) => svc.includes(x))));
    });
  };
  $('#basketList').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const inp = b.dataset.rs ? svcIn.find((i) => i.value === b.dataset.rs) : addIn.find((i) => i.value === b.dataset.ra);
    if (inp) inp.checked = false; render();
  });
  [...svcIn, ...addIn].forEach((i) => i.addEventListener('change', () => {
    render();
    if (i.checked && i.name === 'addon') toast(`Added: ${i.value}`);
    if (i.checked && anim) gsap.fromTo('#basketCount', { scale: 1.3 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' });
  }));
  $('#basketToggle').addEventListener('click', (e) => {
    const t = e.currentTarget, open = t.getAttribute('aria-expanded') === 'true';
    t.setAttribute('aria-expanded', String(!open)); $('#basketList').classList.toggle('is-open', !open);
  });

  const go = (n) => {
    cur = n;
    stepEls.forEach((s) => s.classList.toggle('is-active', +s.dataset.step === n));
    $('#drawerProgress').style.width = Math.min(n, 4) * 25 + '%';
    $('#drawerTitle').textContent = titles[n - 1];
    $('#stepNum').textContent = n < 5 ? `Step ${n} of 4` : 'Complete';
    backBtn.hidden = n === 1 || n === 5;
    nextBtn.textContent = n === 4 ? 'Get my free estimate' : 'Continue';
    drawer.classList.toggle('is-done', n === 5);
    $('.drawer__body', drawer).scrollTop = 0;
    if (anim && n < 5) gsap.from($$(`.dstep[data-step="${n}"] .dopt, .dstep[data-step="${n}"] .addon:not(.is-dim)`, drawer), { y: 18, opacity: 0, duration: 0.6, stagger: 0.04, ease: 'expo.out' });
  };

  const validate = (scope) => {
    let ok = true;
    $$('[required]', scope).forEach((f) => {
      let v;
      if (f.type === 'radio') v = !!scope.querySelector(`input[name="${f.name}"]:checked`);
      else {
        v = f.value.trim() !== '';
        if (v && f.type === 'email') v = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value);
        if (v && f.type === 'tel') v = f.value.replace(/\D/g, '').length >= 10;
      }
      f.closest('.field').classList.toggle('is-error', !v);
      if (!v && ok) { if (f.type !== 'radio') f.focus(); ok = false; }
    });
    return ok;
  };

  nextBtn.addEventListener('click', () => {
    if (cur === 1 && !sel().svc.length) { toast('Pick at least one project type'); if (anim) gsap.fromTo('.dlist', { x: -8 }, { x: 0, duration: 0.5, ease: 'elastic.out(1,0.3)' }); return; }
    if (cur === 4) { if (!validate($('#drawerForm'))) { toast('Please complete the required fields'); return; } go(5); return; }
    go(cur + 1);
  });
  backBtn.addEventListener('click', () => go(Math.max(1, cur - 1)));

  function openDrawer(preset, opts = {}) {
    if (cur === 5) { [...svcIn, ...addIn].forEach((i) => (i.checked = false)); $('#drawerForm').reset(); go(1); }
    if (preset) { const inp = svcIn.find((i) => i.value === preset); if (inp) inp.checked = true; }
    if (opts.time) { const r = $(`input[name="dtime"][value="${opts.time}"]`, drawer); if (r) r.checked = true; }
    if (opts.zip) $('#dzip').value = opts.zip;
    render(); closeSheet();
    drawer.classList.add('is-open'); scrim.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false');
    nav.classList.remove('is-hidden'); lock();
    if (anim) gsap.from($$('.dstep.is-active .dopt, .dstep.is-active .addon:not(.is-dim)', drawer), { y: 22, opacity: 0, duration: 0.7, stagger: 0.05, delay: 0.25, ease: 'expo.out' });
    setTimeout(() => $('#drawerClose').focus({ preventScroll: true }), 350);
  }
  function closeDrawer() { drawer.classList.remove('is-open'); scrim.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true'); unlock(); }
  $$('[data-open-estimate]').forEach((b) => b.addEventListener('click', () => openDrawer(b.dataset.preset)));
  $('#drawerClose').addEventListener('click', closeDrawer);
  scrim.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (lb.classList.contains('is-open')) closeLb();
    else if (drawer.classList.contains('is-open')) closeDrawer();
    else closeSheet();
  });
  render();

  /* hero estimate bar → drawer (skips straight to upgrades) */
  $('#ebar').addEventListener('submit', (e) => {
    e.preventDefault();
    const svc = $('#ebarService').value;
    openDrawer(svc, { time: $('#ebarTime').value, zip: $('#ebarZip').value.trim() });
    go(2);
  });

  /* contact form */
  const cf = $('#contactForm');
  cf.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate(cf)) { toast('Please complete the required fields'); return; }
    const d = $('.cform__done', cf); d.hidden = false;
    if (anim) gsap.fromTo(d, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'expo.out' });
  });
  $$('.field input, .field textarea').forEach((f) => f.addEventListener('input', () => f.closest('.field').classList.remove('is-error')));
  $$('#cformTags input').forEach((r) => r.addEventListener('change', () => r.closest('.field').classList.remove('is-error')));
})();
