(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];

  // Mobile menu
  const burger = $('.burger'), nav = $('#nav');
  const menu = open => { nav.classList.toggle('is-open', open); burger.setAttribute('aria-expanded', open); document.body.style.overflow = open ? 'hidden' : ''; };
  burger.addEventListener('click', () => menu(!nav.classList.contains('is-open')));
  nav.addEventListener('click', e => e.target.closest('a') && menu(false));
  matchMedia('(min-width:901px)').addEventListener('change', () => menu(false));

  // Hero: the chosen card replaces the question with its answer.
  // Without JavaScript the same links work through the CSS :target selector.
  const ask = $('.ask'), hero = $('.hero');
  let from = null;
  const back = () => {
    const on = $('.answer.is-on'); if (!on) return;
    on.classList.remove('is-on'); ask.inert = false; ask.style.visibility = ''; from && from.focus({ preventScroll: true });
    scrollTo({ top: 0 });
  };
  $$('.card').forEach(c => c.addEventListener('click', e => {
    e.preventDefault(); from = c;
    const a = $('#answer-' + c.dataset.answer);
    a.classList.add('is-on'); ask.inert = true;
    scrollTo({ top: 0 }); a.focus({ preventScroll: true });
  }));
  $$('[data-back]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); back(); }));
  addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (nav.classList.contains('is-open')) { menu(false); burger.focus(); } else if (hero.contains(document.activeElement)) back();
  });

  // Cards and tiles carry their sentence down to the closing question
  const msg = $('#m'); let auto = '';
  $$('[data-pick]').forEach(a => a.addEventListener('click', () => {
    if (msg.value && msg.value !== auto) return; // never overwrite what someone typed
    msg.value = auto = a.dataset.pick + '. ';
  }));

  // Plain language switch
  const tabs = $$('[role=tab]');
  const pick = t => tabs.forEach(b => {
    const on = b === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1;
    const panel = $('#' + b.getAttribute('aria-controls')); panel.setAttribute('aria-hidden', !on); panel.classList.toggle('is-on', on);
  });
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => pick(t));
    t.addEventListener('keydown', e => { if (/^Arrow(Left|Right)$/.test(e.key)) { const n = tabs[(i + 1) % tabs.length]; pick(n); n.focus(); } });
  });
  pick(tabs[0]);

  // Reveal once
  const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.r').forEach(el => ro.observe(el));

  // Form (preview only: replaced by the WordPress form)
  const form = $('.close form'), status = $('.status');
  const text = { message: 'Please tell us in a sentence what this is about.', name: 'Please enter your name.', email: 'Please enter a valid e-mail address.', privacy: 'Please confirm before sending.' };
  const check = el => { const ok = el.checkValidity(); el.setAttribute('aria-invalid', !ok); $('#' + el.id + '-e').textContent = ok ? '' : text[el.name]; return ok; };
  form.addEventListener('input', e => e.target.getAttribute('aria-invalid') === 'true' && check(e.target));
  form.addEventListener('submit', e => {
    e.preventDefault(); status.textContent = '';
    const bad = $$('[required]', form).filter(el => !check(el));
    if (bad.length) return bad[0].focus();
    form.reset(); status.textContent = 'This is a design preview, so nothing was sent. On the live site your message would now be on its way.';
  });
})();
