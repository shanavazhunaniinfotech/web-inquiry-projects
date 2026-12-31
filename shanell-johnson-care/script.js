/* Shanell Johnson, patient homepage. The booking flow is a demo: it never sends or stores anything. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const mouse = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1081px)');

  /* menu */
  const top = $('.top'), menu = $('#menu'), mb = $('.menu-b');
  const setMenu = o => { menu.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'Close' : 'Menu'; };
  mb.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', e => e.target.closest('a') && setMenu(false));
  top.addEventListener('focusout', e => { if (e.relatedTarget && !top.contains(e.relatedTarget)) setMenu(false); });
  document.addEventListener('click', e => { if (!top.contains(e.target)) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); mb.focus(); } });

  /* hero shapes follow the mouse a little, each at its own depth */
  const shapes = $$('.shapes img');
  $('.hero').addEventListener('pointermove', e => {
    if (calm.matches || !mouse.matches) return;
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    shapes.forEach(s => {
      const d = +s.dataset.d;
      s.style.setProperty('--x', `${x * d}px`); s.style.setProperty('--y', `${y * d}px`); s.style.setProperty('--rr', `${x * d * .35}deg`);
    });
  });

  /* scroll reveals */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target); e.target.classList.add('in'); setTimeout(() => e.target.classList.add('ok'), 1200);
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach(el => io.observe(el));

  /* journey path fills with scroll */
  const path = $('#path'), stops = $$('li', path);
  let tick = false;
  const walk = () => {
    tick = false;
    const r = path.getBoundingClientRect(), wide = innerWidth > 860;
    let p = wide ? (innerHeight * .88 - r.top) / (innerHeight * .5) : (innerHeight * .66 - r.top) / r.height;
    p = calm.matches ? 1 : Math.min(1, Math.max(0, p));
    path.style.setProperty('--go', `${p * 100}%`); path.style.setProperty('--gov', p);
    stops.forEach((s, i) => s.classList.toggle('on', p >= (wide ? .1 + i * .2 : i * .2 + .02)));
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(walk); } }, { passive: true });
  addEventListener('resize', walk); walk();

  /* ---- booking flow ---- */
  const flow = $('#book'), stage = $('#stage'), steps = $$('.step'), marks = $$('#track li');
  const data = { need: '', day: '', time: '', way: 'Online', name: '' };
  let now = 1;
  const out = () => {
    const when = `${data.day} at ${data.time}, ${data.way.toLowerCase()}`;
    $$('[data-out]').forEach(o => { o.textContent = o.dataset.out === 'when' ? when : data[o.dataset.out]; });
  };
  const show = (n, { focus = true } = {}) => {
    const from = stage.offsetHeight, back = n < now;
    now = n; out();
    steps.forEach((s, i) => {
      s.hidden = i + 1 !== n; s.classList.remove('fwd', 'rev');
      if (i + 1 === n) { void s.offsetWidth; s.classList.add(back ? 'rev' : 'fwd'); }
    });
    marks.forEach((m, i) => {
      m.classList.toggle('did', i + 1 < n);
      if (i + 1 === n) m.setAttribute('aria-current', 'step'); else m.removeAttribute('aria-current');
    });
    flow.style.setProperty('--bar', ['12%', '50%', '86%', '100%'][n - 1]);
    if (!calm.matches) stage.animate([{ height: from + 'px' }, { height: stage.offsetHeight + 'px' }], { duration: 450, easing: 'cubic-bezier(.22,.8,.25,1)' });
    if (focus) {
      $('h3', steps[n - 1]).focus({ preventScroll: true });
      const t = flow.getBoundingClientRect().top;
      if (t < 60 || t > innerHeight * .45) flow.scrollIntoView({ block: 'start' });
    }
    dock();
  };
  const choose = need => {
    data.need = need;
    $$('[data-need]').forEach(b => b.classList.toggle('sel', b.dataset.need === need));
    show(2);
  };
  $$('[data-need]').forEach(b => b.addEventListener('click', () => choose(b.dataset.need)));
  $$('[data-pick]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); choose(a.dataset.pick); }));
  $$('[data-back]').forEach(b => b.addEventListener('click', () => show(+b.dataset.back)));
  $$('[data-book]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault(); if (now === 4) reset();
    flow.scrollIntoView({ block: 'start' }); $('h3', steps[now - 1]).focus({ preventScroll: true });
  }));

  /* the next six weekdays, as example days */
  const d = new Date(), box = $('#days');
  for (let n = 0; n < 6;) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() % 6 === 0) continue;
    const l = document.createElement('label'), i = document.createElement('input'), s = document.createElement('span'), em = document.createElement('em');
    i.type = 'radio'; i.name = 'day'; i.value = d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    em.textContent = d.toLocaleDateString('en-US', { weekday: 'short' });
    s.append(em, d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
    l.append(i, s); box.append(l); n++;
  }
  const f2 = steps[1], f3 = steps[2];
  f2.addEventListener('change', e => { const x = $(`#e-${e.target.name}`); if (x) x.textContent = ''; });
  f2.addEventListener('submit', e => {
    e.preventDefault();
    const v = new FormData(f2), miss = ['day', 'time'].filter(k => !v.get(k));
    $('#e-day').textContent = v.get('day') ? '' : 'Please pick a day'; $('#e-time').textContent = v.get('time') ? '' : 'Please pick a time';
    if (miss.length) return $(`[name=${miss[0]}]`, f2).focus();
    ['day', 'time', 'way'].forEach(k => { data[k] = v.get(k); });
    show(3);
  });
  const need = $$('[required]', f3);
  const check = i => {
    const ok = i.checkValidity() && i.value.trim() !== '', er = $(`#${i.id}-e`);
    er.textContent = ok ? '' : i.dataset.m;
    if (ok) { i.removeAttribute('aria-invalid'); i.removeAttribute('aria-describedby'); }
    else { i.setAttribute('aria-invalid', 'true'); i.setAttribute('aria-describedby', er.id); }
    return ok;
  };
  need.forEach(i => i.addEventListener('input', () => i.hasAttribute('aria-invalid') && check(i)));
  f3.addEventListener('submit', e => {
    e.preventDefault();
    const bad = need.filter(i => !check(i));
    if (bad.length) return bad[0].focus();
    data.name = $('#n').value.trim().split(/\s+/)[0]; f3.reset(); show(4);
  });
  const reset = () => { f2.reset(); f3.reset(); $$('.sel').forEach(b => b.classList.remove('sel')); show(1); };
  $('[data-again]').addEventListener('click', reset);

  /* sticky phone button: always there, except while someone is filling in steps 2 and 3 */
  const stick = $('.stick');
  let flowSeen = true;
  function dock() { stick.classList.toggle('away', flowSeen && now > 1); }
  new IntersectionObserver(([e]) => { flowSeen = e.isIntersecting; dock(); }).observe(flow);
})();
