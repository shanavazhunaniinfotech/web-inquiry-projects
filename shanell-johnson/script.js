/* Shanell Johnson, Version 1: Human Care */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 981px)');

  /* header line, menu */
  const header = $('.site-header'), menu = $('#menu'), menuBtn = $('.menu-btn');
  new IntersectionObserver(([e]) => header.classList.toggle('stuck', !e.isIntersecting)).observe($('.switch'));
  const setMenu = open => { menu.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); };
  menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', e => e.target.closest('a') && setMenu(false));
  header.addEventListener('focusout', e => { if (e.relatedTarget && !header.contains(e.relatedTarget)) setMenu(false); });
  document.addEventListener('click', e => { if (!header.contains(e.target)) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
  });

  /* fade-up on scroll */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
    setTimeout(() => e.target.classList.add('settled'), 1200);
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rise').forEach(el => io.observe(el));

  /* hero parallax: photo drifts one way, cards the other */
  const stage = $('[data-parallax]'), photo = $('.hero-photo img');
  $('.hero').addEventListener('pointermove', e => {
    if (calm.matches || !fine.matches) return;
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    photo.style.setProperty('--px', `${x * -14}px`); photo.style.setProperty('--py', `${y * -10}px`);
    $$('.glass', stage).forEach(c => {
      const d = +c.dataset.depth;
      c.style.setProperty('--px', `${x * d}px`); c.style.setProperty('--py', `${y * d * .7}px`);
      c.style.setProperty('--my', `${x * 12}deg`); c.style.setProperty('--mx', `${y * -9}deg`);
    });
  });

  /* card tilt */
  $$('[data-tilt]').forEach(c => {
    c.addEventListener('pointermove', e => {
      if (calm.matches || !fine.matches) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty('--ty', `${((e.clientX - r.left) / r.width - .5) * 7}deg`);
      c.style.setProperty('--tx', `${((e.clientY - r.top) / r.height - .5) * -6}deg`);
    });
    c.addEventListener('pointerleave', () => { c.style.removeProperty('--tx'); c.style.removeProperty('--ty'); });
  });

  /* slow drift on the large benefits photo */
  const ben = $('.benefits'), benImg = $('.ben-photo img');
  let tick = false;
  const drift = () => {
    tick = false;
    if (calm.matches) return benImg.style.removeProperty('--sy');
    const r = ben.getBoundingClientRect(), p = (innerHeight - r.top) / (innerHeight + r.height);
    if (p > -.1 && p < 1.1) benImg.style.setProperty('--sy', `${-Math.min(1, Math.max(0, p)) * 13}%`);
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(drift); } }, { passive: true });
  drift();

  /* tabs */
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
      const n = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (n === undefined) return;
      e.preventDefault(); pick(tabs[(n + tabs.length) % tabs.length], true);
    });
  });

  /* choosing a solution pre-fills the form topic */
  $$('[data-topic]').forEach(a => a.addEventListener('click', () => { $('#f-topic').value = a.dataset.topic; }));

  /* sticky button on small screens: hidden while the hero button or form is on screen */
  const bar = $('.sticky-cta'), seen = new Set();
  const so = new IntersectionObserver(es => {
    es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target));
    bar.hidden = seen.size > 0;
  });
  so.observe($('#hero-cta')); so.observe($('.form-card'));

  /* booking form */
  const form = $('#book-form'), done = $('#book-done');
  const check = f => {
    const ok = f.checkValidity() && f.value.trim() !== '', err = document.getElementById(f.id + '-e');
    if (ok) { f.removeAttribute('aria-invalid'); f.removeAttribute('aria-describedby'); }
    else { f.setAttribute('aria-invalid', 'true'); f.setAttribute('aria-describedby', err.id); }
    err.textContent = ok ? '' : f.dataset.msg;
    return ok;
  };
  const need = $$('[required]', form);
  need.forEach(f => f.addEventListener(f.tagName === 'SELECT' ? 'change' : 'input', () => f.hasAttribute('aria-invalid') && check(f)));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const bad = need.filter(f => !check(f));
    if (bad.length) return bad[0].focus();
    $('[data-name]', done).textContent = form.elements.name.value.trim().split(/\s+/)[0];
    form.hidden = true; done.hidden = false; done.focus();
  });
  $('[data-reset]').addEventListener('click', () => { form.reset(); form.hidden = false; done.hidden = true; $('#f-name').focus(); });

  /* privacy dialog */
  const dlg = $('#privacy');
  $$('[data-open]').forEach(b => b.addEventListener('click', () => dlg.showModal()));
  $('[data-close]').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => e.target === dlg && dlg.close());
})();
