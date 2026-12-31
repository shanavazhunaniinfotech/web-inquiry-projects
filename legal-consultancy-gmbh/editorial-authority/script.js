(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];

  // Mobile menu
  const burger = $('.burger'), nav = $('#nav');
  const menu = open => { nav.classList.toggle('is-open', open); burger.setAttribute('aria-expanded', open); document.body.style.overflow = open ? 'hidden' : ''; };
  burger.addEventListener('click', () => menu(!nav.classList.contains('is-open')));
  nav.addEventListener('click', e => e.target.closest('a') && menu(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { menu(false); burger.focus(); } });
  matchMedia('(min-width:901px)').addEventListener('change', () => menu(false));

  // Practice areas: hover on desktop, tap or keyboard everywhere
  const areas = $$('.area'), plates = $$('[data-plate]');
  const open = area => {
    areas.forEach(a => { a.classList.toggle('is-open', a === area); $('button', a).setAttribute('aria-expanded', a === area); });
    plates.forEach(p => p.classList.toggle('is-on', p.dataset.plate === area.dataset.img));
  };
  const hover = matchMedia('(hover:hover) and (min-width:901px)');
  areas.forEach(a => {
    let t;
    a.addEventListener('pointerenter', () => { if (hover.matches) t = setTimeout(() => open(a), 90); });
    a.addEventListener('pointerleave', () => clearTimeout(t));
    $('button', a).addEventListener('click', () => open(a));
  });

  // Consultation steps draw one arch each
  const steps = $$('.step'), arches = $$('[data-arch]');
  const setStep = n => {
    steps.forEach(s => s.classList.toggle('is-on', +s.dataset.step === n));
    arches.forEach(a => a.classList.toggle('is-drawn', +a.dataset.arch <= n));
  };
  const so = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setStep(+e.target.dataset.step)), { rootMargin: '-52% 0px -47% 0px' });
  steps.forEach(s => so.observe(s));

  // Reveal once
  const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.r').forEach(el => ro.observe(el));

  // Links that preselect the enquiry subject
  $$('[data-topic]').forEach(a => a.addEventListener('click', () => { $('#t').value = a.dataset.topic; }));

  // Form (preview only: replaced by the WordPress form)
  const form = $('.letter'), status = $('.status');
  const text = { name: 'Please enter your name.', email: 'Please enter a valid e-mail address.', message: 'Please describe the matter in a sentence or two.', privacy: 'Please confirm before sending.' };
  const check = el => { const ok = el.checkValidity(); el.setAttribute('aria-invalid', !ok); $('#' + el.id + '-e').textContent = ok ? '' : text[el.name]; return ok; };
  form.addEventListener('input', e => e.target.getAttribute('aria-invalid') === 'true' && check(e.target));
  form.addEventListener('submit', e => {
    e.preventDefault(); status.textContent = '';
    const bad = $$('[required]', form).filter(el => !check(el));
    if (bad.length) return bad[0].focus();
    form.reset(); status.textContent = 'This is a design preview, so nothing was sent. On the live site your enquiry would now be on its way.';
  });
})();
