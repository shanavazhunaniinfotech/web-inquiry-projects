(() => {
  const doc = document.documentElement;
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  doc.classList.add('js');

  /* Header: the badge logo hangs into the hero, then tucks in on scroll */
  const onScroll = () => doc.classList.toggle('scrolled', scrollY > 60);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Menus */
  const nav = document.getElementById('nav');
  const burger = document.querySelector('.burger');
  const drops = $$('.drop');
  const setDrop = (d, open) => {
    d.classList.toggle('open', open);
    d.querySelector('button').setAttribute('aria-expanded', open);
  };
  const setNav = open => {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
  };
  const closeAll = () => { drops.forEach(d => setDrop(d, false)); setNav(false); };
  const wide = matchMedia('(min-width: 861px)');

  drops.forEach(d => {
    const btn = d.querySelector('button');
    // Hover opens on desktop, so a mouse click there keeps the menu open instead of toggling it shut
    btn.addEventListener('click', e => {
      const mouse = e.detail > 0 && wide.matches && matchMedia('(hover: hover)').matches;
      const open = mouse || !d.classList.contains('open');
      drops.forEach(o => setDrop(o, o === d && open));
    });
    d.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && wide.matches) drops.forEach(o => setDrop(o, o === d)); });
    d.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && wide.matches) setDrop(d, false); });
    d.addEventListener('focusout', e => { if (wide.matches && e.relatedTarget && !d.contains(e.relatedTarget)) setDrop(d, false); });
  });
  burger.addEventListener('click', () => setNav(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) closeAll(); });
  document.addEventListener('click', e => { if (!e.target.closest('.header')) closeAll(); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const open = drops.find(d => d.classList.contains('open'));
    if (open) { setDrop(open, false); open.querySelector('button').focus(); }
    else if (nav.classList.contains('open')) { setNav(false); burger.focus(); }
  });

  /* Quote links: jump to the one form and fill in what we already know */
  const form = document.getElementById('quote');
  const [name, phone, service, city] = ['name', 'phone', 'service', 'city'].map(n => form.elements[n]);
  const fill = (input, value) => {
    if (!value) return;
    input.value = value;
    check(input);
    const field = input.closest('.field');
    field.classList.add('filled');
    setTimeout(() => field.classList.remove('filled'), 2600);
  };
  $$('a[href="#quote"]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    fill(service, a.dataset.service);
    fill(city, a.dataset.city);
    form.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
    name.focus({ preventScroll: true });
  }));

  /* Form: checks the fields, then stops. Connect a WordPress form here. */
  function valid(input) {
    const v = input.value.trim();
    return input === phone ? /^1?\d{10}$/.test(v.replace(/\D/g, '')) : v !== '';
  }
  function check(input) {
    const ok = valid(input);
    input.setAttribute('aria-invalid', !ok);
    document.getElementById('e-' + input.name).hidden = ok;
    return ok;
  }
  const inputs = [name, phone, service, city];
  const msg = form.querySelector('.form-msg');
  inputs.forEach(i => i.addEventListener('input', () => { msg.textContent = ''; if (i.getAttribute('aria-invalid') === 'true') check(i); }));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const bad = inputs.filter(i => !check(i));
    if (bad.length) { msg.textContent = ''; bad[0].focus(); return; }
    msg.textContent = 'This is a design preview, so nothing was sent. Once the site is live, your request will go straight to Carpet Daddy.';
  });
  // Keep the sticky bar out of the way of the on-screen keyboard
  form.addEventListener('focusin', () => doc.classList.add('typing'));
  form.addEventListener('focusout', () => doc.classList.remove('typing'));

  /* ---------- Before and after slider ---------- */
  const compare = document.querySelector('.compare');
  const grip = compare.querySelector('.grip');
  const split = { p: 50 };
  const paint = () => {
    const v = Math.round(split.p);
    compare.style.setProperty('--p', split.p + '%');
    grip.setAttribute('aria-valuenow', v);
    grip.setAttribute('aria-valuetext', `${v}% before, ${100 - v}% after`);
  };
  const setSplit = v => { split.p = Math.min(97, Math.max(3, v)); paint(); };
  const stopSplit = () => window.gsap && gsap.killTweensOf(split);
  const fromX = x => { const r = compare.getBoundingClientRect(); setSplit((x - r.left) / r.width * 100); };
  let dragging = false, from = null;
  compare.addEventListener('pointerdown', e => {
    if (e.button) return;
    dragging = true; stopSplit(); compare.setPointerCapture(e.pointerId);
    // On touch, wait for a sideways move so a vertical scroll never moves the slider
    from = e.pointerType === 'mouse' ? null : [e.clientX, e.clientY];
    if (!from) fromX(e.clientX);
  });
  compare.addEventListener('pointermove', e => {
    if (!dragging) return;
    if (from) {
      const dx = Math.abs(e.clientX - from[0]);
      if (dx < 6 || dx < Math.abs(e.clientY - from[1])) return;
      from = null;
    }
    fromX(e.clientX);
  });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => compare.addEventListener(t, () => { dragging = false; }));
  grip.addEventListener('keydown', e => {
    const step = { ArrowLeft: -4, ArrowDown: -4, ArrowRight: 4, ArrowUp: 4, PageDown: -15, PageUp: 15 }[e.key];
    if (step) setSplit(split.p + step);
    else if (e.key === 'Home') setSplit(0);
    else if (e.key === 'End') setSplit(100);
    else return;
    e.preventDefault(); stopSplit();
  });
  const sweep = () => {
    if (calm || !window.gsap) return setSplit(50);
    stopSplit();
    split.p = 97; paint();
    gsap.to(split, { p: 50, duration: 1.5, ease: 'power3.inOut', onUpdate: paint });
  };

  const alts = {
    carpet: ['a carpet with dark stains and dull patches', 'the same carpet looking clean and even'],
    upholstery: ['a light sofa seat with stains and dirt', 'the same sofa seat looking clean'],
    rug: ['a patterned rug that looks brown and faded', 'the same rug with its colors bright again']
  };
  const tabs = $$('[role=tab]');
  const pick = async tab => {
    tabs.forEach(t => { const on = t === tab; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
    document.getElementById('ba-panel').setAttribute('aria-labelledby', tab.id);
    const set = tab.dataset.set;
    const imgs = ['before', 'after'].map(s => { const i = new Image(); i.src = `assets/img/${set}-${s}.webp`; return i; });
    await Promise.all(imgs.map(i => i.decode().catch(() => {})));
    if (tab.getAttribute('aria-selected') !== 'true') return;
    ['before', 'after'].forEach((s, n) => {
      const el = compare.querySelector('.c-' + s);
      el.src = imgs[n].src;
      el.alt = `Sample image, ${s}: ${alts[set][n]}`;
    });
    sweep();
  };
  tabs.forEach((t, n) => {
    t.addEventListener('click', () => pick(t));
    t.addEventListener('keydown', e => {
      const to = { ArrowRight: n + 1, ArrowLeft: n - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      const next = tabs[(to + tabs.length) % tabs.length];
      next.focus(); pick(next);
    });
  });

  /* ---------- Hero room: the vacuum cleans the carpet ---------- */
  const scene = document.querySelector('.scene-in');
  const vac = scene.querySelector('.vac');
  const canvas = scene.querySelector('.l-clean');
  const small = matchMedia('(max-width: 1000px)');
  // Camera numbers from the 3D render, as fractions of the picture: box = vacuum picture, (ox, oy) = its spot on the floor
  const VIEW = {
    big: {"box": [0.4142, 0.5702, 0.1392, 0.3082], "ox": 0.5174, "oy": 0.8641, "horizon": 0.2843, "rows": [0.765, 0.945, 0.865], "ends": [-0.1, 1.1], "rest": {"x": 0.57, "y": 0.865}, "floor": "assets/img/room-floor.webp"},
    small: {"box": [0.336, 0.5627, 0.267, 0.3153], "ox": 0.5334, "oy": 0.8636, "horizon": 0.3617, "rows": [0.77, 0.94, 0.85], "ends": [-0.1, 1.1], "rest": {"x": 0.64, "y": 0.85}, "floor": "assets/img/room-m-floor.webp"}
  };
  let view, floor = new Image(), mask = document.createElement('canvas'), pos, raf = 0;
  const scaleAt = y => (y - view.horizon) / (view.oy - view.horizon);
  const placeVac = () => {
    const s = scaleAt(pos.y), W = scene.clientWidth, H = scene.clientHeight;
    vac.style.transform = `translate(${(pos.x - view.ox) * W}px,${(pos.y - view.oy) * H}px) scale(${s * pos.dir},${s})`;
  };
  const top = () => 1 - .34;
  const drawFloor = () => {
    raf = 0;
    if (!floor.complete || !floor.naturalWidth) return;
    const c = canvas.getContext('2d');
    c.globalCompositeOperation = 'source-over';
    c.clearRect(0, 0, canvas.width, canvas.height);
    c.drawImage(mask, 0, 0, canvas.width, canvas.height);
    c.globalCompositeOperation = 'source-in';
    c.drawImage(floor, 0, 0, canvas.width, canvas.height);
  };
  const queue = () => { raf = raf || requestAnimationFrame(drawFloor); };
  const wipe = (x0, x1, y) => {
    const m = mask.getContext('2d'), s = scaleAt(y);
    m.strokeStyle = '#fff'; m.lineCap = 'round'; m.lineWidth = mask.height * .36 * s;
    m.beginPath();
    const yy = (y - top()) / .34 * mask.height;
    m.moveTo(x0 * mask.width, yy); m.lineTo(x1 * mask.width + .01, yy); m.stroke();
    queue();
  };
  const cleanAll = a => { const m = mask.getContext('2d'); m.globalAlpha = a; m.fillStyle = '#fff'; m.fillRect(0, 0, mask.width, mask.height); m.globalAlpha = 1; queue(); };
  let show;
  const setScene = () => {
    view = small.matches ? VIEW.small : VIEW.big;
    Object.assign(vac.style, { left: view.box[0] * 100 + '%', top: view.box[1] * 100 + '%', width: view.box[2] * 100 + '%', height: view.box[3] * 100 + '%',
      transformOrigin: `${(view.ox - view.box[0]) / view.box[2] * 100}% ${(view.oy - view.box[1]) / view.box[3] * 100}%` });
    canvas.width = Math.min(1600, Math.round(scene.clientWidth * Math.min(devicePixelRatio, 2)));
    canvas.height = Math.round(canvas.width / scene.clientWidth * scene.clientHeight * .34);
    mask.width = 500; mask.height = Math.round(500 * canvas.height / canvas.width);
    floor = new Image(); floor.src = view.floor;
    if (show) show.kill();
    pos = { ...view.rest, dir: 1 };
    placeVac();
    floor.decode().then(() => {
      if (calm || !window.gsap) return cleanAll(1);
      const row = (x, y) => {
        let last;
        return { x, duration: 1.5, ease: 'sine.inOut', onStart() { pos.y = y; last = pos.x; }, onUpdate() { wipe(last, pos.x, y); last = pos.x; placeVac(); } };
      };
      const [a, b, c] = view.rows;
      pos.x = view.ends[0]; pos.y = a; placeVac();
      show = gsap.timeline({ delay: .5 })
        .to(pos, row(view.ends[1], a))
        .set(pos, { dir: -1, y: b })
        .to(pos, row(view.ends[0], b))
        .set(pos, { dir: 1, y: c })
        .to(pos, row(view.rest.x, c))
        .to({}, { duration: .7, onUpdate() { cleanAll(.12); } })
        .call(() => cleanAll(1));
    }).catch(() => {});
  };
  setScene();
  small.addEventListener('change', setScene);
  let w = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; placeVac(); } });

  /* ---------- Everything that moves with GSAP ---------- */
  const van = document.querySelector('.st-van');
  const road = document.getElementById('road-line');
  const stage = document.querySelector('.stage');
  const steps = $$('.steps li');
  const LEN = road.getTotalLength();
  const at = t => {
    const sx = stage.clientWidth / 1440, rh = stage.clientHeight * .42, sy = rh / 220;
    const p = road.getPointAtLength(LEN * t), q = road.getPointAtLength(LEN * t + 4);
    return { x: p.x * sx, y: stage.clientHeight - rh + (p.y - 20) * sy, a: Math.atan2((q.y - p.y) * sy, (q.x - p.x) * sx) * 180 / Math.PI };
  };
  const drive = t => {
    const p = at(t);
    van.style.transform = `translate(${p.x - van.clientWidth / 2}px,${p.y - van.clientHeight * .965}px) rotate(${p.a}deg)`;
  };
  const END = .6;
  const lines = $$('.road .ln');
  const ground = () => document.querySelector('.how').style.setProperty('--ground', (document.querySelector('.how').getBoundingClientRect().bottom - stage.getBoundingClientRect().bottom) + 'px');
  ground();
  addEventListener('resize', ground);
  document.fonts.ready.then(ground);

  if (calm || !window.gsap || !window.ScrollTrigger) {
    drive(END);
    steps.forEach(s => s.classList.add('on'));
    addEventListener('resize', () => drive(END));
  } else {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

    $$('.reveal').forEach(el => gsap.from(el, { y: 46, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
    $$('.covers').forEach(el => gsap.from(el.children, { scale: .7, opacity: 0, duration: .5, stagger: .07, ease: 'back.out(2)', scrollTrigger: { trigger: el, start: 'top 92%' } }));

    /* Hero depth: nearer layers move more */
    const mid = scene.querySelector('.l-mid');
    gsap.to('.hero-bubbles', { yPercent: -26, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    if (fine) {
      gsap.to('.hero .scene', { yPercent: 7, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      const mx = gsap.quickTo(mid, 'x', { duration: .9, ease: 'power3' });
      const bx = gsap.quickTo('.hero-bubbles', 'x', { duration: 1.2, ease: 'power3' });
      const tx = gsap.quickTo('.hero-copy', 'x', { duration: 1, ease: 'power3' });
      document.querySelector('.hero').addEventListener('pointermove', e => {
        const d = e.clientX / innerWidth - .5;
        mx(d * -12); bx(d * -46); tx(d * 8);
      });
    }

    /* 3D tilt: follows the cursor, or the scroll on touch screens */
    $$('[data-tilt]').forEach(el => {
      gsap.set(el, { transformPerspective: 1000 });
      const star = $$('.star', el), bands = el.querySelector('.bands,.blob');
      gsap.set(bands, { z: -26 }); gsap.set(star, { z: 80 });
      if (fine) {
        const rx = gsap.quickTo(el, 'rotationX', { duration: .7, ease: 'power3' }), ry = gsap.quickTo(el, 'rotationY', { duration: .7, ease: 'power3' });
        const area = el.closest('article, section');
        area.addEventListener('pointermove', e => {
          const r = el.getBoundingClientRect();
          const k = v => Math.max(-1, Math.min(1, v));
          ry(k((e.clientX - r.left - r.width / 2) / r.width) * 11); rx(k((e.clientY - r.top - r.height / 2) / r.height) * -9);
        });
        area.addEventListener('pointerleave', () => { rx(0); ry(0); });
      } else {
        gsap.fromTo(el, { rotationY: -9, rotationX: 5 }, { rotationY: 9, rotationX: -5, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: .6 } });
      }
      gsap.from(el, { scale: .88, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 84%' } });
    });

    /* Wipe clean: foam sweeps the dust off as the section arrives */
    gsap.timeline({ scrollTrigger: { trigger: '.ba', start: 'top 72%', end: 'top 4%', scrub: .5 } })
      .fromTo('.ba-clean', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', ease: 'none', duration: 1 }, 0)
      .set('.ba-foam', { opacity: 1 }, .001)
      .to('.ba-foam', { x: 100, duration: .1 }, 1)
      .fromTo('.ba-foam', { left: '0%' }, { left: '100%', ease: 'none', duration: 1 }, 0);
    ScrollTrigger.create({ trigger: '.compare', start: 'top 62%', once: true, onEnter: sweep });

    /* The drive */
    const mm = gsap.matchMedia();
    mm.add('(min-width: 861px)', () => {
      const d = { t: .1 };
      const go = () => {
        drive(d.t);
        const done = (d.t - .1) / (END - .1);
        steps.forEach((s, n) => s.classList.toggle('on', done >= [0, .45, .97][n]));
      };
      gsap.set(lines, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.timeline({ scrollTrigger: { trigger: '.stage', start: 'top 72%', end: 'bottom 62%', scrub: .8, onRefresh: go } })
        .to(d, { t: END, ease: 'none', onUpdate: go }, 0)
        .fromTo(lines, { strokeDashoffset: .9 }, { strokeDashoffset: 1 - END, ease: 'none' }, 0)
        .from('.st-clean .star', { scale: 0, opacity: 0, stagger: .04, duration: .12 }, .44);
      gsap.from('.st-phone', { yPercent: 40, opacity: 0, duration: .9, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.stage', start: 'top 78%' } });
      go();
    });
    mm.add('(max-width: 860px)', () => {
      const list = document.querySelector('.steps');
      ScrollTrigger.create({ trigger: list, start: 'top 70%', end: 'bottom 62%', onUpdate: s => {
        list.style.setProperty('--done', s.progress * 100 + '%');
        steps.forEach((li, n) => li.classList.toggle('on', s.progress > [.1, .46, .84][n]));
      }, onRefresh: s => list.style.setProperty('--done', s.progress * 100 + '%') });
      steps.forEach((li, n) => gsap.from(li.querySelector('.step-pic'), { x: n === 1 ? -150 : 0, y: n === 1 ? 0 : 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: li, start: 'top 82%' } }));
    });

    /* Valley: hills drift, and the van crosses */
    const v = { trigger: '.desert', start: 'top bottom', end: 'bottom top', scrub: .6 };
    gsap.fromTo('.sun', { yPercent: 26 }, { yPercent: -16, ease: 'none', scrollTrigger: v });
    gsap.fromTo('.h1', { xPercent: 1.6 }, { xPercent: -1.6, ease: 'none', scrollTrigger: { ...v } });
    gsap.fromTo('.h2', { xPercent: 3 }, { xPercent: -3, ease: 'none', scrollTrigger: { ...v } });
    gsap.fromTo('.v-van', { x: () => -innerWidth * .12 }, { x: () => innerWidth * .74, ease: 'none', scrollTrigger: { ...v, invalidateOnRefresh: true } });
    gsap.from('.signs li', { y: 40, scale: .8, opacity: 0, duration: .6, stagger: .06, ease: 'back.out(1.8)', scrollTrigger: { trigger: '.signs', start: 'top 86%' } });

    /* Final carpet: slow push in */
    gsap.fromTo('.final-bg', { scale: 1.14 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.final', start: 'top bottom', end: 'bottom bottom', scrub: .6 } });
    addEventListener('load', () => ScrollTrigger.refresh());
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
