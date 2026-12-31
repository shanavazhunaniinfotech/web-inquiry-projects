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

  /* programs dropdown */
  const dd = $('.dd'), db = $('button', dd), wide = matchMedia('(min-width: 1081px) and (hover: hover)');
  const setDd = o => { dd.classList.toggle('open', o); db.setAttribute('aria-expanded', o); };
  db.addEventListener('click', () => setDd(!dd.classList.contains('open')));
  dd.addEventListener('pointerenter', () => wide.matches && setDd(true));
  dd.addEventListener('pointerleave', () => wide.matches && setDd(false));
  dd.addEventListener('focusout', e => { if (e.relatedTarget && !dd.contains(e.relatedTarget)) setDd(false); });
  dd.addEventListener('keydown', e => { if (e.key === 'Escape' && dd.classList.contains('open')) { e.stopPropagation(); setDd(false); db.focus(); } });
  document.addEventListener('click', e => { if (!dd.contains(e.target) || e.target.closest('#dd a')) setDd(false); });

  /* featured programs: photo, glass flower and title trade places on every slide */
  const hero = $('.hero'), title = $('.ti'), play = $('.play');
  const photos = $$('.ph img'), blooms = $$('.fl img'), texts = $$('.ti > div'), tabs = $$('.tabs button');
  let at = 0, seen = true;
  const show = n => {
    at = (n + photos.length) % photos.length;
    hero.dataset.at = 'abcd'[at];
    photos.forEach((p, i) => { p.classList.toggle('on', i === at); if (i === at) p.removeAttribute('aria-hidden'); else p.setAttribute('aria-hidden', 'true'); });
    blooms.forEach((b, i) => b.classList.toggle('on', i === at));
    texts.forEach((t, i) => t.classList.toggle('on', i === at));
    tabs.forEach((t, i) => { t.firstChild.classList.toggle('on', i === at); if (i === at) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current'); });
  };
  const auto = on => {
    hero.classList.toggle('auto', on); play.classList.toggle('off', !on);
    play.setAttribute('aria-label', on ? 'Pause slides' : 'Play slides');
    title.setAttribute('aria-live', on ? 'off' : 'polite');
  };
  const hold = () => hero.classList.toggle('hold', !seen || document.hidden || hero.matches(':hover') || !!$(':focus-visible', hero));
  $('.tabs').addEventListener('animationend', () => show(at + 1));
  $$('[data-go]').forEach(b => b.addEventListener('click', () => { auto(false); show(at + +b.dataset.go); }));
  tabs.forEach((t, i) => t.addEventListener('click', () => { auto(false); show(i); }));
  play.addEventListener('click', () => auto(!hero.classList.contains('auto')));
  ['pointerenter', 'pointerleave', 'focusin', 'focusout'].forEach(t => hero.addEventListener(t, () => setTimeout(hold)));
  document.addEventListener('visibilitychange', hold);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; hold(); }, { threshold: .3 }).observe(hero);
  show(0); auto(!calm.matches);
  calm.addEventListener('change', () => auto(!calm.matches));
  hero.addEventListener('pointermove', e => {
    if (calm.matches || !wide.matches) return;
    hero.style.setProperty('--mx', `${(e.clientX / innerWidth - .5) * 24}px`);
    hero.style.setProperty('--my', `${(e.clientY / innerHeight - .5) * 18}px`);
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

  /* a filtered-out card must be back before we jump to it */
  $$('a[href^="#p-"]').forEach(a => a.addEventListener('click', () => $('[data-f=all]').click()));

  /* care team rail */
  const rail = $('#rail'), tb = $$('[data-t]');
  const ends = () => { $('.prog').style.setProperty('--sx', `${rail.scrollLeft / Math.max(1, rail.scrollWidth - rail.clientWidth) * 150}%`); tb[0].disabled = rail.scrollLeft < 8; tb[1].disabled = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 8; };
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
