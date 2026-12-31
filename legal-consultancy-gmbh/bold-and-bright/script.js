(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];

  // Mobile menu
  const burger = $('.burger'), nav = $('#nav');
  const menu = o => { nav.classList.toggle('is-open', o); burger.setAttribute('aria-expanded', o); };
  burger.addEventListener('click', () => menu(!nav.classList.contains('is-open')));
  nav.addEventListener('click', e => e.target.closest('a') && menu(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { menu(false); burger.focus(); } });
  document.addEventListener('click', e => { if (!e.target.closest('.head')) menu(false); });

  // Reveal once, and pause floating pieces while the hero is off screen
  const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } }), { rootMargin: '0px 0px -7% 0px' });
  $$('.r').forEach(el => ro.observe(el));
  const po = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('paused', !e.isIntersecting)));
  $$('.stage,.meter,.prom__s,.box__t').forEach(el => po.observe(el));

  // Mascots look towards the pointer (mouse only)
  if (matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) {
    let q = false;
    addEventListener('pointermove', e => {
      if (q) return; q = true;
      requestAnimationFrame(() => { q = false;
        $$('.para').forEach(s => {
          const b = s.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight || !b.width) return;
          const a = Math.atan2(e.clientY - b.top - b.height * .14, e.clientX - b.left - b.width / 2);
          $$('.pu', s).forEach(p => p.setAttribute('transform', `translate(${(Math.cos(a) * 5 - 3).toFixed(1)} ${(Math.sin(a) * 5 - 1).toFixed(1)})`));
        });
      });
    }, { passive: true });
  }

  // Sign-or-wait check
  const meter = $('.meter'), boxes = $$('.cks input'), segs = $$('.gs path');
  const T = [['Sleep on it.', 'Start ticking. With nothing confirmed yet, the pen can wait.'],
    ['Sleep on it.', 'There are still big gaps. Ask the other side for a few days, which is a normal thing to do.'],
    ['Not today.', 'You know some of it. The missing points are the ones that tend to get expensive.'],
    ['Getting there.', 'More than half is clear. Close the open points before you commit.'],
    ['Nearly ready.', 'One open point left. Clear it up in writing and you’re in good shape.'],
    ['Looking good.', 'You’ve covered the basics. For a big deal, a final read is still worth it.']];
  const score = () => {
    const n = boxes.filter(b => b.checked).length;
    meter.dataset.mood = n < 3 ? 0 : n < 5 ? 1 : 2;
    meter.style.setProperty('--deg', (n * 34.4 - 86) + 'deg');
    segs.forEach((s, i) => { s.style.stroke = i < n ? (n === 5 ? 'var(--blue)' : 'var(--yel)') : ''; });
    $('.meter__n b').textContent = n; $('.meter__h').textContent = T[n][0]; $('.meter__t').textContent = T[n][1];
  };
  boxes.forEach(b => b.addEventListener('change', score)); score();

  // Cards preselect the topic in the form
  $$('[data-pick]').forEach(a => a.addEventListener('click', () => { $(`[name=topic][value=${a.dataset.pick}]`).checked = true; }));

  // Form (preview only: replaced by the WordPress form)
  const form = $('form'), status = $('.status');
  const text = { name: 'Please enter your name.', email: 'Please enter a valid e-mail address.', message: 'Please tell us in a line or two what this is about.', privacy: 'Please confirm before sending.' };
  const check = el => { const ok = el.checkValidity(); el.setAttribute('aria-invalid', !ok); $('#' + el.id + '-e').textContent = ok ? '' : text[el.name]; return ok; };
  form.addEventListener('input', e => e.target.getAttribute('aria-invalid') === 'true' && check(e.target));
  form.addEventListener('submit', e => {
    e.preventDefault(); status.textContent = '';
    const bad = $$('[required]', form).filter(el => !check(el));
    if (bad.length) return bad[0].focus();
    form.reset(); status.textContent = 'This is a design preview, so nothing was sent. On the live site your message would now be on its way.';
  });
})();
