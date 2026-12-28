(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const wide = matchMedia('(min-width:981px)');

  // Mobile menu
  const burger = $('.burger'), nav = $('#nav');
  const menu = open => { burger.setAttribute('aria-expanded', open); nav.classList.toggle('open', open); };
  burger.addEventListener('click', () => menu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => e.target.closest('a') && menu(false));
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus(); }
  });

  // Header line, and the mobile action bar (hidden on the hero and the form)
  const top = $('.top'), mbar = $('.mbar'), contact = $('#contact'), hero = $('.hero');
  const onScroll = () => {
    top.classList.toggle('on', scrollY > 8);
    const past = hero.getBoundingClientRect().bottom < 0;
    const atForm = contact.getBoundingClientRect().top < innerHeight * .7;
    mbar.classList.toggle('on', past && !atForm);
    mbar.inert = !(past && !atForm);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Services: a selector on desktop, an accordion below 981px
  const tabs = $$('#tabs > button');
  const openTab = (btn, toggle) => {
    const close = toggle && !wide.matches && btn.getAttribute('aria-expanded') === 'true';
    tabs.forEach(b => b.setAttribute('aria-expanded', b === btn && !close));
  };
  tabs.forEach(b => b.addEventListener('click', () => openTab(b, true)));
  wide.addEventListener('change', () => {
    if (wide.matches && !tabs.some(b => b.getAttribute('aria-expanded') === 'true')) openTab(tabs[0]);
  });
  $$('[data-tab]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const btn = document.getElementById(a.dataset.tab);
    const box = $('#tabs');
    box.classList.add('jump'); // skip the open animation so the scroll target is exact
    openTab(btn);
    (wide.matches ? $('#services') : btn).scrollIntoView();
    btn.focus({ preventScroll: true });
    setTimeout(() => box.classList.remove('jump'), 100);
  }));

  // FAQ
  const qs = $$('.qa button');
  qs.forEach(b => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') === 'true';
    qs.forEach(q => q.setAttribute('aria-expanded', q === b && !open));
  }));

  // Basin list and map highlight each other
  $$('[data-b]').forEach(el => {
    const set = on => $$(`[data-b="${el.dataset.b}"]`).forEach(n => n.classList.toggle('on', on));
    el.addEventListener('pointerenter', () => set(true));
    el.addEventListener('pointerleave', () => set(false));
  });

  // Buttons carry their topic into the form
  const form = $('#form'), need = $('#need'), note = $('#note');
  $$('[data-need]').forEach(a => a.addEventListener('click', () => { need.value = a.dataset.need; }));

  // Form: check it, then hand a complete email to the visitor's mail app
  const rules = {
    name: v => v ? '' : 'Enter your name.',
    email: v => /^\S+@\S+\.\S+$/.test(v) ? '' : 'Enter an email like name@company.com.',
    msg: v => v ? '' : 'Add a line about the tract or the deal.'
  };
  const check = id => {
    const el = form.elements[id], m = rules[id](el.value.trim());
    el.setAttribute('aria-invalid', !!m);
    $('#e-' + id).textContent = m;
    return !m;
  };
  Object.keys(rules).forEach(id => form.elements[id].addEventListener('input', () => {
    if (form.elements[id].getAttribute('aria-invalid') === 'true') check(id);
  }));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const bad = Object.keys(rules).filter(id => !check(id));
    if (bad.length) { form.elements[bad[0]].focus(); return; }
    const d = Object.fromEntries(new FormData(form));
    const body = `${d.msg}\n\nNeed: ${d.need}\nTimeline: ${d.when}\nI represent: ${d.rep}\n\n${d.name}\n${d.company ? d.company + '\n' : ''}${d.email}`;
    location.href = `mailto:rsbirdwell@redrock-resources.com?subject=${encodeURIComponent(d.need + ' from ' + d.name)}&body=${encodeURIComponent(body)}`;
    note.textContent = 'Your email app should now be open with the inquiry filled in. Press send there to finish. If nothing opened, email rsbirdwell@redrock-resources.com.';
  });
})();
