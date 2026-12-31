/* Shanell Johnson, version 5. The form is a demo: it never sends or stores anything. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* menu */
  const top = $('.top'), menu = $('#menu'), mb = $('.menu-b');
  const setMenu = o => { menu.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); };
  mb.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', e => e.target.closest('a') && setMenu(false));
  top.addEventListener('focusout', e => { if (e.relatedTarget && !top.contains(e.relatedTarget)) setMenu(false); });
  document.addEventListener('click', e => { if (!top.contains(e.target)) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); mb.focus(); } });

  /* reveals */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); e.target.classList.add('in'); } }), { rootMargin: '0px 0px -6% 0px' });
  $$('.rv').forEach(el => io.observe(el));

  /* services: one open at a time; the open one keeps its photo */
  const sv = $$('.sv > li');
  const paint = () => sv.forEach(li => { $('button', li).setAttribute('aria-expanded', li.classList.contains('on')); $('img', li).setAttribute('aria-hidden', !li.classList.contains('on')); });
  sv.forEach(li => $('button', li).addEventListener('click', () => { sv.forEach(x => x.classList.toggle('on', x === li)); paint(); }));
  paint();

  /* form */
  const form = $('#form'), done = $('#done'), send = $('[type=submit]', form);
  const setWho = who => {
    $(`[name=who][value=${who}]`).checked = true;
    $$('[data-for]').forEach(f => { f.hidden = f.dataset.for !== who; });
    $('#o').required = who === 'organization';
    send.textContent = who === 'organization' ? 'Contact our team' : 'Request a visit';
  };
  const reset = () => { form.reset(); setWho('patient'); form.hidden = false; done.hidden = true; };
  $$('[name=who]').forEach(r => r.addEventListener('change', () => setWho(r.value)));
  $$('[data-who],[data-program]').forEach(a => a.addEventListener('click', () => {
    if (form.hidden) reset();
    setWho(a.dataset.who || 'patient');
    if (a.dataset.program) $('#g1').value = a.dataset.program;
  }));
  const check = i => {
    const ok = i.value.trim() !== '' && i.checkValidity(), er = $(`#${i.id}-e`);
    er.textContent = ok ? '' : i.dataset.m;
    if (ok) { i.removeAttribute('aria-invalid'); i.removeAttribute('aria-describedby'); }
    else { i.setAttribute('aria-invalid', 'true'); i.setAttribute('aria-describedby', er.id); }
    return ok;
  };
  form.addEventListener('input', e => e.target.hasAttribute('aria-invalid') && check(e.target));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const bad = $$('[required]', form).filter(i => !check(i));
    if (bad.length) return bad[0].focus();
    $('h3 span', done).textContent = $('#n').value.trim().split(/\s+/)[0];
    form.hidden = true; done.hidden = false; $('h3', done).focus();
  });
  /* the finder in the first screen carries its answers to the booking form */
  $('#find').addEventListener('submit', e => {
    e.preventDefault();
    if (form.hidden) reset();
    setWho('patient');
    $('#g1').value = $('#fs').value; $('#g2').value = $('#fw').value;
    $('#book').scrollIntoView(); $('#n').focus({ preventScroll: true });
  });
  $('#again').addEventListener('click', () => { reset(); $('#n').focus(); });
})();
