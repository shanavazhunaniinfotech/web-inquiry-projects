(() => {
  const doc = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  doc.classList.add('js');

  /* ---------- Header and menu ---------- */
  const nav = $('#nav');
  const burger = $('.burger');
  const setNav = open => {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
  };
  burger.addEventListener('click', () => setNav(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setNav(false); });
  document.addEventListener('click', e => { if (!e.target.closest('.header')) setNav(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setNav(false); burger.focus(); }
  });

  /* ---------- Scroll: header, and the vacuum that cleans the words ---------- */
  const bye = $('.bye-rug');
  const dust = $$('.crit', bye).map(el => ({ el, at: 0 }));
  const measure = () => dust.forEach(d => { d.at = (d.el.offsetLeft ?? 0) || (d.el.getBoundingClientRect().left + 30); });
  let last = 0, ticking = false;
  const onScroll = () => {
    ticking = false;
    doc.classList.toggle('scrolled', scrollY > 60);
    const r = bye.getBoundingClientRect();
    if (r.bottom < -200 || r.top > innerHeight + 200) return;
    // 0 when the rug enters, 1 when it is a little above the middle of the screen
    const from = innerHeight * .92, to = innerHeight * .5 - r.height * .5 - innerHeight * .12;
    const p = calm ? 1.2 : Math.max(0, Math.min(1.2, (from - r.top) / (from - to) * 1.2));
    bye.style.setProperty('--p', p.toFixed(4));
    bye.style.setProperty('--r', Math.max(-9, Math.min(9, (p - last) * 300)).toFixed(1));
    last = p;
    dust.forEach(d => d.el.classList.toggle('gone', p * r.width > d.at));
  };
  const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', () => { measure(); queue(); });
  measure();
  onScroll();

  /* ---------- Before and after slider ---------- */
  const compare = document.querySelector('.compare');
  const grip = compare.querySelector('.grip');
  const split = { p: 50 };
  let lean = 0;
  const paint = () => {
    const v = Math.round(split.p);
    compare.style.setProperty('--p', split.p + '%');
    grip.setAttribute('aria-valuenow', v);
    grip.setAttribute('aria-valuetext', `${v}% before, ${100 - v}% after`);
  };
  const setSplit = v => {
    const next = Math.min(97, Math.max(3, v));
    // The vacuum leans into the move, then stands up again
    grip.style.setProperty('--r', Math.max(-12, Math.min(12, (next - split.p) * 4)));
    clearTimeout(lean);
    lean = setTimeout(() => grip.style.setProperty('--r', 0), 90);
    split.p = next; paint();
  };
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
    stairs: ['red stair carpet that looks grey and stained', 'the same red stair carpet looking bright and clean'],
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

  /* ---------- One-time moments when something arrives on screen ---------- */
  const once = (el, run, amount = .2) => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); run(); } }, { threshold: amount });
    io.observe(el);
  };
  once(compare, sweep, .45);
  if (!calm) {
    const van = $('.s-van');
    van.classList.add('wait');
    once(van, () => van.classList.remove('wait'), .35);
    const groups = ['.head', '.film-head h2', '.how h2', '.count', '.rail li', '.promise > *', '.locs-copy > *', '.pin', '.qa', '.about h2, .about-copy, .photo', '.final .wrap > *'];
    groups.forEach(g => $$(g).forEach((el, n) => {
      // Wrappers that already rotate or translate get the class on their first child
      const t = el.matches('.rail li') ? el.firstElementChild : el;
      if (el.matches('.pin')) return;
      t.classList.add('rise');
      t.style.setProperty('--d', Math.min(n, 5) * .07 + 's');
      once(t, () => {
        t.classList.add('in');
        setTimeout(() => t.classList.remove('rise', 'in'), 1500);
      }, .12);
    }));
  }

  /* ---------- Characters look at the pointer ---------- */
  const crits = $$('.crit');
  if (!calm && matchMedia('(hover: hover)').matches) {
    addEventListener('pointermove', e => crits.forEach(c => {
      const r = c.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const a = Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2);
      $('.eyes', c).setAttribute('transform', `translate(${(Math.cos(a) * 4 - 2).toFixed(1)} ${(Math.sin(a) * 4 - 1).toFixed(1)})`);
    }), { passive: true });
  }

  /* ---------- Film ---------- */
  const screen = $('.screen'), film = $('video', screen);
  $('.play').addEventListener('click', () => {
    screen.classList.add('on');
    film.controls = true;
    film.play().catch(() => {});
    film.focus();
  });
  film.addEventListener('ended', () => { screen.classList.remove('on'); film.controls = false; film.load(); });

  /* ---------- FAQs: one open at a time ---------- */
  const qas = $$('.qa');
  qas.forEach(q => $('button', q).addEventListener('click', () => {
    const open = !q.classList.contains('open');
    qas.forEach(o => {
      o.classList.toggle('open', o === q && open);
      $('button', o).setAttribute('aria-expanded', o === q && open);
    });
  }));

  /* ---------- Reviews: drag with the mouse, swipe on touch ---------- */
  const rail = $('.rail');
  let grab = null;
  rail.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && !e.button) { grab = [e.clientX, rail.scrollLeft]; rail.classList.add('drag'); } });
  addEventListener('pointermove', e => { if (grab) rail.scrollLeft = grab[1] - (e.clientX - grab[0]); });
  addEventListener('pointerup', () => { grab = null; rail.classList.remove('drag'); });

  /* ---------- Booking ---------- */
  const form = $('#booker'), ticket = $('.ticket');
  const panes = $$('fieldset.pane', form), done = $('.done', form), dots = $$('.dots li', form);
  const next = $('[data-next]', form), back = $('[data-back]', form);
  const NAMES = { rooms: ['room', 'rooms'], halls: ['hallway', 'hallways'], stairs: ['set of stairs', 'sets of stairs'], rugs: ['area rug', 'area rugs'] };
  const counts = { rooms: 0, halls: 0, stairs: 0, rugs: 0 };
  let step = 0;

  // The next 14 days, in the visitor's own calendar
  const days = $('.days', form), today = new Date();
  for (let n = 1; n <= 14; n++) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + n);
    const part = o => d.toLocaleDateString('en-US', o);
    const label = document.createElement('label');
    const input = Object.assign(document.createElement('input'), { type: 'radio', name: 'day', value: part({ weekday: 'long', month: 'long', day: 'numeric' }) });
    input.setAttribute('aria-label', input.value);
    const num = document.createElement('b');
    num.textContent = d.getDate();
    label.append(input, part({ weekday: 'short' }), num, part({ month: 'short' }));
    days.append(label);
  }

  const val = n => (form.elements[n].value || '').trim();
  const extras = () => $$('[name=extra]:checked', form).map(i => i.value);
  const put = (k, v, empty) => { $(`[data-t=${k}]`).textContent = v || empty; };
  const draw = () => {
    Object.entries(counts).forEach(([k, n]) => {
      const out = $(`[data-out=${k}]`);
      out.textContent = n;
      out.closest('.count').classList.toggle('has', n > 0);
    });
    put('what', Object.entries(counts).filter(([, n]) => n).map(([k, n]) => `${n} ${NAMES[k][n > 1 ? 1 : 0]}`).join(', '), 'Nothing added yet');
    put('extra', extras().join(', '), 'None');
    put('when', [val('day'), val('time')].filter(Boolean).join(', '), 'Not chosen yet');
    put('city', val('city'), 'Not chosen yet');
  };
  const bump = () => { ticket.classList.remove('bump'); void ticket.offsetWidth; ticket.classList.add('bump'); };
  const add = (k, by) => {
    counts[k] = Math.max(0, Math.min(20, counts[k] + by));
    $('#e-what').hidden = true;
    draw(); bump();
  };
  $$('[data-inc]').forEach(b => b.addEventListener('click', () => add(b.dataset.inc, 1)));
  $$('[data-dec]').forEach(b => b.addEventListener('click', () => add(b.dataset.dec, -1)));

  const show = (n, focus = true) => {
    step = n;
    panes.forEach((p, i) => { p.hidden = i !== n; });
    done.hidden = n < panes.length;
    dots.forEach((d, i) => { d.classList.toggle('on', i <= n); if (i === n) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current'); });
    back.hidden = n === 0;
    next.parentElement.hidden = n >= panes.length;
    next.textContent = ['Choose a day', 'Your details', 'Send my booking'][n] || '';
    if (!focus) return;
    (n < panes.length ? $('legend', panes[n]) : done).focus({ preventScroll: true });
    if (form.getBoundingClientRect().top < 0) form.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
  };

  const RULES = { name: v => v !== '', phone: v => /^1?\d{10}$/.test(v.replace(/\D/g, '')), city: v => v !== '' };
  const check = n => {
    const ok = RULES[n](val(n));
    form.elements[n].setAttribute('aria-invalid', !ok);
    $('#e-' + n).hidden = ok;
    return ok;
  };
  const ready = [
    () => { const ok = Object.values(counts).some(Boolean) || extras().length > 0; $('#e-what').hidden = ok; return ok; },
    () => { const ok = !!(val('day') && val('time')); $('#e-when').hidden = ok; return ok; },
    () => { const bad = Object.keys(RULES).filter(n => !check(n)); if (bad.length) form.elements[bad[0]].focus(); return !bad.length; }
  ];
  form.addEventListener('submit', e => {
    e.preventDefault();
    // Connect the real booking system here, before the last step is shown
    if (step < panes.length && ready[step]()) show(step + 1);
  });
  back.addEventListener('click', () => show(step - 1));
  form.addEventListener('input', e => {
    const n = e.target.name;
    if (RULES[n] && e.target.getAttribute('aria-invalid') === 'true') check(n);
    if (n === 'extra') $('#e-what').hidden = true;
    if (val('day') && val('time')) $('#e-when').hidden = true;
    draw();
    if (['extra', 'day', 'time', 'city'].includes(n)) bump();
  });
  $('[data-again]').addEventListener('click', () => { form.reset(); Object.keys(counts).forEach(k => { counts[k] = 0; }); draw(); show(0); });

  // Service cards put their carpet straight into the booking
  $$('[data-add]').forEach(a => a.addEventListener('click', () => {
    const k = a.dataset.add;
    if (k in counts) { if (!counts[k]) counts[k] = 1; }
    else $(`[name=extra][value="${k === 'pets' ? 'Pet spots' : 'Stains'}"]`).checked = true;
    draw(); show(0, false);
    a.textContent = 'Added';
    a.classList.add('added');
    setTimeout(() => { a.textContent = 'Add to my booking'; a.classList.remove('added'); }, 2400);
  }));

  // Keep the sticky bar out of the way of the on-screen keyboard
  form.addEventListener('focusin', e => { if (e.target.matches('input:not([type=radio]):not([type=checkbox]),select')) doc.classList.add('typing'); });
  form.addEventListener('focusout', () => doc.classList.remove('typing'));
  draw();

  /* ---------- Locations: the van drives to the chosen city ---------- */
  const pins = $$('.pin'), mapVan = $('.m-van');
  const go = pin => {
    pins.forEach(p => p.setAttribute('aria-pressed', p === pin));
    const x = pin.style.getPropertyValue('--x');
    mapVan.classList.toggle('back', parseFloat(x) < parseFloat(mapVan.style.getPropertyValue('--x')));
    mapVan.style.setProperty('--x', x);
    mapVan.style.setProperty('--y', pin.style.getPropertyValue('--y'));
    $$('[data-spot]').forEach(s => { s.textContent = pin.dataset.city; });
  };
  pins.forEach(p => p.addEventListener('click', () => go(p)));
  $('[data-bookcity]').addEventListener('click', () => {
    form.elements.city.value = $('[data-spot]').textContent;
    if (form.elements.city.getAttribute('aria-invalid') === 'true') check('city');
    draw();
  });

  $('#year').textContent = new Date().getFullYear();
})();
