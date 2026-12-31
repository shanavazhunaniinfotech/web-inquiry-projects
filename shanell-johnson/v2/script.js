/* Shanell Johnson, Version 2: Digital Health. The network sphere lives in sphere.js */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 981px)');

  /* menu */
  const nav = $('#nav'), menu = $('#menu'), burger = $('.burger');
  const setMenu = o => { menu.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', e => e.target.closest('a') && setMenu(false));
  nav.addEventListener('focusout', e => { if (e.relatedTarget && !nav.contains(e.relatedTarget)) setMenu(false); });
  document.addEventListener('click', e => { if (!nav.contains(e.target)) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); }
  });

  /* reveals */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target); e.target.classList.add('in');
    setTimeout(() => e.target.classList.add('done'), 1500);
  }), { rootMargin: '0px 0px -7% 0px' });
  $$('.rv').forEach(el => io.observe(el));

  /* one control for all looping motion */
  const pause = $('#pause');
  pause.addEventListener('click', () => {
    const p = root.classList.toggle('paused');
    pause.querySelector('span').textContent = p ? 'Play motion' : 'Pause motion';
  });

  /* hero panels move with the pointer */
  const floats = $$('.float');
  $('.hero').addEventListener('pointermove', e => {
    if (calm.matches || !fine.matches || root.classList.contains('paused')) return;
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    floats.forEach(f => {
      const d = +f.dataset.depth;
      f.style.setProperty('--px', `${x * -d}px`); f.style.setProperty('--py', `${y * -d}px`);
      f.style.setProperty('--my', `${x * 16}deg`); f.style.setProperty('--mx', `${y * -12}deg`);
    });
  });

  /* depth tilt + glow that follows the pointer */
  $$('[data-tilt]').forEach(c => c.addEventListener('pointermove', e => {
    if (!fine.matches) return;
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    c.style.setProperty('--gx', `${x * 100}%`); c.style.setProperty('--gy', `${y * 100}%`);
    if (calm.matches) return;
    const k = r.width > 800 ? 3 : 8;
    c.style.setProperty('--ty', `${(x - .5) * k}deg`); c.style.setProperty('--tx', `${(y - .5) * -k}deg`);
  }));

  /* process line fills as you scroll */
  const line = $('#line'), steps = $$('li', line);
  let tick = false;
  const fill = () => {
    tick = false;
    const r = line.getBoundingClientRect(), mark = innerHeight * .62;
    line.style.setProperty('--done', calm.matches ? 1 : Math.min(1, Math.max(0, (mark - r.top) / (r.height - 74))));
    steps.forEach(s => s.classList.toggle('on', calm.matches || s.getBoundingClientRect().top < mark));
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(fill); } }, { passive: true });
  addEventListener('resize', fill); fill();

  /* platform tabs */
  const tabs = $$('[role=tab]');
  const pick = (t, focus) => {
    tabs.forEach(o => {
      const on = o === t, p = document.getElementById(o.getAttribute('aria-controls'));
      o.setAttribute('aria-selected', on); o.tabIndex = on ? 0 : -1; p.hidden = !on; p.classList.toggle('swap', on);
    });
    if (focus) t.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => pick(t));
    t.addEventListener('keydown', e => {
      const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (n === undefined) return;
      e.preventDefault(); pick(tabs[(n + tabs.length) % tabs.length], true);
    });
  });

  /* sticky button on small screens */
  const dock = $('.dock'), seen = new Set();
  const so = new IntersectionObserver(es => {
    es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target));
    dock.hidden = seen.size > 0;
  });
  so.observe($('#hero-cta')); so.observe($('#demo-area'));

  /* demo form */
  const form = $('#demo-form'), sent = $('.sent'), need = $$('[required]', form);
  const check = f => {
    const ok = f.checkValidity() && f.value.trim() !== '', err = document.getElementById(f.id + '-e');
    if (ok) { f.removeAttribute('aria-invalid'); f.removeAttribute('aria-describedby'); }
    else { f.setAttribute('aria-invalid', 'true'); f.setAttribute('aria-describedby', err.id); }
    err.textContent = ok ? '' : f.dataset.msg;
    return ok;
  };
  need.forEach(f => f.addEventListener(f.tagName === 'SELECT' ? 'change' : 'input', () => f.hasAttribute('aria-invalid') && check(f)));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const bad = need.filter(f => !check(f));
    if (bad.length) return bad[0].focus();
    $('[data-name]').textContent = form.elements.name.value.trim().split(/\s+/)[0];
    form.hidden = true; sent.hidden = false; sent.focus();
  });
  $('[data-reset]').addEventListener('click', () => { form.reset(); form.hidden = false; sent.hidden = true; $('#d-name').focus(); });

  const dlg = $('dialog');
  $$('[data-open]').forEach(b => b.addEventListener('click', () => dlg.showModal()));
  $('[data-close]').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => e.target === dlg && dlg.close());
})();
