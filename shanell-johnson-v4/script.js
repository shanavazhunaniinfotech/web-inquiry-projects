/* Shanell Johnson, version 4. The form is a demo: it never sends or stores anything. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  /* menu */
  const top = $('.top'), menu = $('#menu'), mb = $('.menu-b');
  const setMenu = o => { menu.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); };
  mb.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', e => e.target.closest('a') && setMenu(false));
  top.addEventListener('focusout', e => { if (e.relatedTarget && !top.contains(e.relatedTarget)) setMenu(false); });
  document.addEventListener('click', e => { if (!top.contains(e.target)) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); mb.focus(); } });

  /* featured programs: moves only when the visitor asks */
  const people = $$('.who img'), texts = $$('.slides > div'), segs = $$('.seg i'), bloom = $('.bloom');
  let at = 0, turn = 0;
  $$('[data-go]').forEach(b => b.addEventListener('click', () => {
    const d = +b.dataset.go;
    at = (at + d + people.length) % people.length; turn += d * 72;
    people.forEach((p, i) => p.classList.toggle('on', i === at));
    texts.forEach((t, i) => { t.hidden = i !== at; t.classList.toggle('on', i === at); });
    segs.forEach((s, i) => s.classList.toggle('on', i === at));
    bloom.style.setProperty('--turn', `${turn}deg`);
  }));
  if (matchMedia('(hover: hover) and (min-width: 1081px)').matches) $('.hero').addEventListener('pointermove', e => {
    if (calm.matches) return;
    bloom.style.setProperty('--mx', `${(e.clientX / innerWidth - .5) * -26}px`);
    bloom.style.setProperty('--my', `${(e.clientY / innerHeight - .5) * -18}px`);
  });

  /* reveals */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); e.target.classList.add('in'); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach(el => io.observe(el));

  /* program filters */
  const cards = $$('.card');
  $$('[data-f]').forEach(b => b.addEventListener('click', () => {
    $$('[data-f]').forEach(x => x.setAttribute('aria-pressed', x === b));
    const f = b.dataset.f; let n = 0;
    cards.forEach(c => {
      const show = f === 'all' || c.dataset.c.split(' ').includes(f);
      c.hidden = !show;
      if (show) {
        c.classList.add('in');
        if (!calm.matches) c.animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 600, delay: n * 60, fill: 'backwards', easing: 'cubic-bezier(.2,.7,.2,1)' });
        n++;
      }
    });
    $('#count').textContent = `${n} programs shown`;
  }));

  /* care team rail */
  const rail = $('#rail'), tb = $$('[data-t]');
  const ends = () => { tb[0].disabled = rail.scrollLeft < 8; tb[1].disabled = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 8; };
  tb.forEach(b => b.addEventListener('click', () => rail.scrollBy({ left: b.dataset.t * 334 * 2, behavior: calm.matches ? 'auto' : 'smooth' })));
  rail.addEventListener('scroll', ends, { passive: true }); addEventListener('resize', ends); ends();

  /* form */
  const form = $('#form'), done = $('#done'), send = $('[type=submit]', form);
  const setWho = who => {
    $(`[name=who][value=${who}]`).checked = true;
    $$('[data-for]').forEach(f => { f.hidden = f.dataset.for !== who; });
    $('#o').required = who === 'organization';
    send.textContent = who === 'organization' ? 'Start a conversation' : 'Book a visit';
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
  $('#again').addEventListener('click', () => { reset(); $('#n').focus(); });
})();
