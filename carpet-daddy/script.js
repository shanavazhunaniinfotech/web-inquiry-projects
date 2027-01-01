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

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* ---------- Headlines split into words and letters ---------- */
  const letters = (el, each) => {
    const text = el.textContent;
    el.innerHTML = text.split(' ').map(w => `<span>${[...w].map(c => `<i>${c}</i>`).join('')}</span>`).join(' ');
    $$('i', el).forEach((i, n) => i.style.setProperty('--n', n + (each || 0)));
  };
  const h1 = $('.hero h1');
  h1.setAttribute('aria-label', h1.textContent.trim());
  $$('.line', h1).forEach((l, n) => { letters(l, n * 9); l.setAttribute('aria-hidden', 'true'); });
  $$('[data-letters]').forEach(h => { h.setAttribute('aria-label', h.textContent); letters(h); $$('span', h).forEach(x => x.setAttribute('aria-hidden', 'true')); });
  $$('[data-words]').forEach(h => { h.innerHTML = h.textContent.split(' ').map((w, n) => `<span><i style="--n:${n}">${w}</i></span>`).join(' '); });
  /* ---------- Smooth scroll ---------- */
  const lenis = !calm && window.Lenis ? new Lenis({ lerp: .11, wheelMultiplier: 1.05, anchors: true }) : null;
  const scrollToY = top => lenis ? lenis.scrollTo(top) : scrollTo({ top, behavior: calm ? 'auto' : 'smooth' });

  /* ---------- Everything that follows the scroll ---------- */
  const hero = $('.hero'), services = $('.services'), doors = $$('.door');
  const film = $('.film'), steps = $$('.step'), happy = $('.happy'), final = $('.final'), stage3d = $('.stage3d');
  const arrive = [$('.ba'), $('.book'), $('.locs')], drift = [$('.reviews'), $('.about')];
  const ticker = $('.ticker-in');
  const story = $('.story');
  const words = [];
  [...story.childNodes].forEach(node => {
    if (node.nodeType === 1) return words.push(node);
    const bits = document.createDocumentFragment();
    node.textContent.split(/(\s+)/).forEach(t => {
      if (!t.trim()) return bits.append(t);
      const w = Object.assign(document.createElement('span'), { className: 'w', textContent: t });
      words.push(w); bits.append(w);
    });
    node.replaceWith(bits);
  });
  const through = el => { const r = el.getBoundingClientRect(); return [clamp(-r.top / (r.height - innerHeight)), r]; };
  const near = r => r.bottom > -200 && r.top < innerHeight + 200;
  const ease = t => t * t * (3 - 2 * t);
  const set = (el, k, v) => el.style.setProperty(k, v.toFixed(4));
  const open = n => doors.forEach((d, i) => {
    d.classList.toggle('on', i === n);
    $('.door-side', d).setAttribute('aria-expanded', i === n);
  });
  let ticking = false, goal = -1;   // goal: the door a click is scrolling to

  const onScroll = () => {
    ticking = false;
    doc.classList.toggle('scrolled', scrollY > 40);
    const vh = innerHeight;

    if (scrollY < vh * 1.3) set(hero, '--go', calm ? 0 : clamp(scrollY / vh));

    const [sp, sr] = through(services);
    const n = Math.min(doors.length - 1, Math.floor(sp * doors.length));
    if (n === goal) goal = -1;
    if (near(sr) && goal < 0) open(n);

    if (!calm) arrive.forEach(el => { const r = el.getBoundingClientRect(); if (near(r)) set(el, '--in', 1 - (1 - clamp((vh - r.top) / (vh * .78))) ** 2); });
    const ur = stage3d.getBoundingClientRect();
    if (near(ur)) set(stage3d, '--up', calm ? 1 : ease(clamp((vh * 1.05 - ur.top) / (vh * .62))));

    const [fp, fr] = through(film);
    if (near(fr)) set(film, '--g', ease(clamp(fp / .82)));

    if (!calm) steps.forEach((li, n) => {
      const r = li.getBoundingClientRect();
      if (!near(r)) return;
      set(li, '--z', clamp((vh - r.top) / (vh * .9)));
      const after = steps[n + 1]?.getBoundingClientRect();
      if (after) set(li, '--k', clamp(1 - (after.top - r.top - 20) / r.height));
    });
    if (!calm) drift.forEach(el => { const r = el.getBoundingClientRect(); if (near(r)) set(el, '--run', clamp((vh - r.top) / (vh + r.height))); });

    const [hp, hr] = through(happy);
    if (near(hr)) set(happy, '--go', calm ? 1 : clamp(hp * 1.15 + clamp(1 - hr.top / vh) * .12));

    const tr = story.getBoundingClientRect();
    if (near(tr)) { const k = calm ? 1 : clamp((vh * .88 - tr.top) / (vh * .42 + tr.height * .5)); words.forEach((el, n) => el.classList.toggle('lit', n < k * words.length)); }

    const [lp, lr] = through(final);
    if (near(lr)) set(final, '--go', calm ? 1 : ease(clamp(clamp(1 - lr.top / vh) * .55 + lp * .9)));
  };
  const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  onScroll();

  // One loop for the smooth scroll and for the ticker, which speeds up and turns with the page
  if (!calm) {
    let x = 0, pace = 1, old = scrollY, before = performance.now();
    const loop = now => {
      const dt = Math.min(50, now - before); before = now;
      lenis?.raf(now);
      const v = scrollY - old; old = scrollY;
      pace += ((v ? Math.sign(v) * (1 + Math.min(9, Math.abs(v) * .22)) : Math.sign(pace) || 1) - pace) * .08;
      if (scrollY < innerHeight * 2.2) {
        const w = ticker.scrollWidth / 3;
        x = ((x - pace * dt * .07) % w - w) % w;
        ticker.style.transform = `translate3d(${x}px,0,0)`;
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  // A click on a closed door scrolls to the place where it is open
  doors.forEach((d, n) => $('.door-side', d).addEventListener('click', () => {
    const r = services.getBoundingClientRect();
    scrollToY(scrollY + r.top + (r.height - innerHeight) * (n + .5) / doors.length);
    open(goal = n);
    setTimeout(() => { goal = -1; }, 1600);
    $('.door-face a', d).focus({ preventScroll: true });
  }));

  /* ---------- Pointer: the first photo leans, buttons pull a little ---------- */
  if (!calm && matchMedia('(hover: hover)').matches) {
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      set(hero, '--mx', (e.clientX - r.left) / r.width * 2 - 1);
    }, { passive: true });
    $$('.btn').forEach(b => {
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .12}px ${(e.clientY - r.top - r.height / 2) * .2}px`; });
      b.addEventListener('pointerleave', () => { b.style.translate = ''; });
    });
  }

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
  const setSplit = v => {
split.p = Math.min(97, Math.max(3, v)); paint();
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
    carpet: ['a living room rug with brown stains', 'the same rug looking soft, grey and clean'],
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
      const to = { ArrowDown: n + 1, ArrowUp: n - 1, ArrowRight: n + 1, ArrowLeft: n - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      const next = tabs[(to + tabs.length) % tabs.length];
      next.focus(); pick(next);
    });
  });

  /* ---------- One-time moments when something arrives on screen ---------- */
  const once = (el, run, amount = .2) => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); run(); } }, { threshold: amount });
    io.observe(el);
  };
  once(compare, sweep, .45);
  $$('.roads path, .casing path').forEach(p => p.setAttribute('pathLength', 1));
  const map = $('.map');
  once(map, () => map.classList.add('in'), .3);
  $$('[data-words],[data-letters]').forEach(h => calm ? h.classList.add('in') : once(h, () => h.classList.add('in'), .25));
  if (!calm) $$('.qa').forEach((q, n) => {
    if (q.getBoundingClientRect().top < innerHeight) return;
    q.classList.add('far');
    once(q.parentElement, () => setTimeout(() => q.classList.remove('far'), (n % 3) * 110), .1);
  });

  /* ---------- Menu shows where you are ---------- */
  const links = $$('.nav a');
  const spy = new IntersectionObserver(list => list.forEach(e => {
    const a = links.find(l => l.hash === '#' + e.target.id);
    a.classList.toggle('here', e.isIntersecting);
  }), { rootMargin: '-50% 0px -50%' });
  links.forEach(l => spy.observe($(l.hash)));

  /* ---------- Film: plays quietly in view, button starts it over with controls ---------- */
  const screen = $('.screen'), clip = $('video', screen);
  new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) clip.pause();
    else if (!calm && !screen.classList.contains('on')) clip.play().catch(() => {});
  }, { threshold: .2 }).observe(screen);
  $('.play').addEventListener('click', () => {
    screen.classList.add('on');
    clip.controls = true; clip.currentTime = 0;
    clip.play().catch(() => {}); clip.focus();
    const [, r] = through(film);
    scrollToY(scrollY + r.top + (r.height - innerHeight) * .9);
  });

  /* ---------- FAQs: one open at a time ---------- */
  const qas = $$('.qa');
  qas.forEach(q => $('button', q).addEventListener('click', () => {
    const open = !q.classList.contains('open');
    qas.forEach(o => {
      o.classList.toggle('open', o === q && open);
      $('button', o).setAttribute('aria-expanded', o === q && open);
    });
  }));

  /* ---------- Booking ---------- */
  const form = $('#booker');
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
  const put = (k, v, empty) => {
    const el = $(`[data-t=${k}]`), text = v || empty;
    if (el.textContent === text) return;
    el.textContent = text;
    el.classList.remove('new'); void el.offsetWidth; el.classList.add('new');
  };
  const draw = () => {
    Object.entries(counts).forEach(([k, n]) => {
      $$(`[data-out=${k}]`).forEach(out => {
        out.textContent = n;
        out.closest('.count')?.classList.toggle('has', n > 0);
      });
    });
    put('what', Object.entries(counts).filter(([, n]) => n).map(([k, n]) => `${n} ${NAMES[k][n > 1 ? 1 : 0]}`).join(', '), 'Nothing added yet');
    put('extra', extras().join(', '), 'None');
    put('when', [val('day'), val('time')].filter(Boolean).join(', '), 'Not chosen yet');
    put('city', val('city'), 'Not chosen yet');
  };
  const add = (k, by) => {
    counts[k] = Math.max(0, Math.min(20, counts[k] + by));
    $('#e-what').hidden = true;
    draw();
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
    if (form.getBoundingClientRect().top < 0) scrollToY(scrollY + form.getBoundingClientRect().top - 100);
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
    if (n === 'city') quickCity.value = val('city');
    draw();
  });
  $('[data-again]').addEventListener('click', () => { form.reset(); Object.keys(counts).forEach(k => { counts[k] = 0; }); draw(); show(0); });

  // Service cards put their carpet straight into the booking
  $$('[data-add]').forEach(a => a.addEventListener('click', () => {
    const k = a.dataset.add;
    if (k in counts) { if (!counts[k]) counts[k] = 1; }
    else $(`[name=extra][value="${k === 'pets' ? 'Pet spots' : 'Stains'}"]`).checked = true;
    draw(); show(0, false);
    a.textContent = 'Added';
    setTimeout(() => { a.textContent = 'Add to my booking'; }, 2400);
  }));

  // Keep the sticky bar out of the way of the on-screen keyboard
  form.addEventListener('focusin', e => { if (e.target.matches('input:not([type=radio]):not([type=checkbox]),select')) doc.classList.add('typing'); });
  form.addEventListener('focusout', () => doc.classList.remove('typing'));
  draw();

  // The short form in the first screen is the same booking
  const quickCity = $('#h-city');
  const setCity = c => {
    form.elements.city.value = quickCity.value = c;
    if (form.elements.city.getAttribute('aria-invalid') === 'true') check('city');
    draw();
  };
  quickCity.addEventListener('change', () => setCity(quickCity.value));
  $('[data-quick]').addEventListener('click', () => show(ready[0]() ? 1 : 0, false));

  /* ---------- Locations: list and map work together ---------- */
  const cityButtons = $$('.cities button'), points = $$('.pt'), way = $('.way'), glow = $('.glow');
  const go = city => {
    cityButtons.forEach(b => b.setAttribute('aria-pressed', b.dataset.city === city));
    points.forEach(p => p.classList.toggle('on', p.dataset.city === city));
    $$('[data-spot]').forEach(s => { s.textContent = city; });
    const from = points[0].dataset, { x, y } = points.find(p => p.dataset.city === city).dataset;
    glow.style.setProperty('--x', x + 'px'); glow.style.setProperty('--y', y + 'px');
    const mx = (+from.x + +x) / 2 + (y - from.y) * .22, my = (+from.y + +y) / 2 - (x - from.x) * .22;
    way.setAttribute('d', city === from.city ? '' : `M${from.x} ${from.y}Q${mx} ${my} ${x} ${y}`);
    if (city === from.city || calm) return;
    const len = way.getTotalLength();
    way.animate([{ strokeDasharray: len, strokeDashoffset: len }, { strokeDasharray: len, strokeDashoffset: 0 }], { duration: 900, easing: 'cubic-bezier(.4,0,.2,1)' });
  };
  [...cityButtons, ...points].forEach(el => el.addEventListener('click', () => go(el.dataset.city)));
  $('[data-bookcity]').addEventListener('click', () => setCity($('[data-spot]').textContent));

  $('#year').textContent = new Date().getFullYear();
})();
