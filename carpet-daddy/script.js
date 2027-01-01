(() => {
  const doc = document.documentElement;
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  doc.classList.add('js');

  /* Header: clear over the rug, solid after scrolling */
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
  let sweepId = 0;
  const stopSplit = () => cancelAnimationFrame(sweepId);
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
  // One slow wipe from dirty to half clean, as a hint that the handle moves
  const sweep = () => {
    stopSplit();
    if (calm) return setSplit(50);
    const t0 = performance.now(), ms = 1400;
    const tick = now => {
      const t = Math.min(1, Math.max(0, (now - t0) / ms)), k = 1 - (1 - t) ** 4;
      setSplit(97 - 47 * k);
      if (t < 1) sweepId = requestAnimationFrame(tick);
    };
    sweepId = requestAnimationFrame(tick);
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

  /* ---------- Hero: swap the lanes for one picture when the last lane is done ---------- */
  const rug = document.querySelector('.rug');
  const passes = $$('i', rug).flatMap(i => i.getAnimations()).map(a => a.finished);
  Promise.all(passes).then(() => rug.classList.add('done')).catch(() => {});

  /* ---------- Services: one panel open at a time ---------- */
  const panels = $$('.panel');
  const openPanel = p => panels.forEach(o => {
    o.classList.toggle('open', o === p);
    o.querySelector('button').setAttribute('aria-expanded', o === p);
  });
  panels.forEach(p => p.addEventListener('click', e => { if (!e.target.closest('a')) openPanel(p); }));
  $$('a[href^="#"]').forEach(a => {
    const p = panels.find(o => '#' + o.id === a.getAttribute('href'));
    if (p) a.addEventListener('click', () => openPanel(p));
  });

  /* ---------- One-time moments when a section arrives ---------- */
  const once = (el, run, amount) => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); run(); } }, { threshold: amount });
    io.observe(el);
  };
  once(compare, sweep, .45);
  const van = document.querySelector('.s-van');
  if (!calm) {
    van.classList.add('wait');
    once(van, () => van.classList.remove('wait'), .35);
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
