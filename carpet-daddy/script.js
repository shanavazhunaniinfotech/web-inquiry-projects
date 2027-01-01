(() => {
  const doc = document.documentElement;
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  doc.classList.add('js');

  /* Header: the badge logo hangs into the hero, then tucks in on scroll */
  const onScroll = () => doc.classList.toggle('scrolled', scrollY > 60);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Menus */
  const nav = document.getElementById('nav');
  const burger = document.querySelector('.burger');
  const drops = $$('.drop');
  const setDrop = (d, open) => {
    d.classList.toggle('open', open);
    d.querySelector('button').setAttribute('aria-expanded', open);
  };
  const setNav = open => {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
  };
  const closeAll = () => { drops.forEach(d => setDrop(d, false)); setNav(false); };
  const wide = matchMedia('(min-width: 861px)');

  drops.forEach(d => {
    const btn = d.querySelector('button');
    // Hover opens on desktop, so a mouse click there keeps the menu open instead of toggling it shut
    btn.addEventListener('click', e => {
      const mouse = e.detail > 0 && wide.matches && matchMedia('(hover: hover)').matches;
      const open = mouse || !d.classList.contains('open');
      drops.forEach(o => setDrop(o, o === d && open));
    });
    d.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && wide.matches) drops.forEach(o => setDrop(o, o === d)); });
    d.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && wide.matches) setDrop(d, false); });
    d.addEventListener('focusout', e => { if (wide.matches && e.relatedTarget && !d.contains(e.relatedTarget)) setDrop(d, false); });
  });
  burger.addEventListener('click', () => setNav(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) closeAll(); });
  document.addEventListener('click', e => { if (!e.target.closest('.header')) closeAll(); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const open = drops.find(d => d.classList.contains('open'));
    if (open) { setDrop(open, false); open.querySelector('button').focus(); }
    else if (nav.classList.contains('open')) { setNav(false); burger.focus(); }
  });

  /* Quote links: jump to the one form and fill in what we already know */
  const form = document.getElementById('quote');
  const [name, phone, service, city] = ['name', 'phone', 'service', 'city'].map(n => form.elements[n]);
  const fill = (input, value) => {
    if (!value) return;
    input.value = value;
    check(input);
    const field = input.closest('.field');
    field.classList.add('filled');
    setTimeout(() => field.classList.remove('filled'), 2600);
  };
  $$('a[href="#quote"]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    fill(service, a.dataset.service);
    fill(city, a.dataset.city);
    form.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
    name.focus({ preventScroll: true });
  }));

  /* Form: checks the fields, then stops. Connect a WordPress form here. */
  function valid(input) {
    const v = input.value.trim();
    return input === phone ? /^1?\d{10}$/.test(v.replace(/\D/g, '')) : v !== '';
  }
  function check(input) {
    const ok = valid(input);
    input.setAttribute('aria-invalid', !ok);
    document.getElementById('e-' + input.name).hidden = ok;
    return ok;
  }
  const inputs = [name, phone, service, city];
  const msg = form.querySelector('.form-msg');
  inputs.forEach(i => i.addEventListener('input', () => { msg.textContent = ''; if (i.getAttribute('aria-invalid') === 'true') check(i); }));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const bad = inputs.filter(i => !check(i));
    if (bad.length) { msg.textContent = ''; bad[0].focus(); return; }
    msg.textContent = 'This is a design preview, so nothing was sent. Once the site is live, your request will go straight to Carpet Daddy.';
  });
  // Keep the sticky bar out of the way of the on-screen keyboard
  form.addEventListener('focusin', () => doc.classList.add('typing'));
  form.addEventListener('focusout', () => doc.classList.remove('typing'));

  /* Play the carpet passes and the stripe once, when seen */
  const io = new IntersectionObserver(list => list.forEach(x => {
    if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
  }), { threshold: .2 });
  $$('.nap, .stripe').forEach(el => io.observe(el));

  /* Hero carpet: the cursor brushes the pile, and it slowly settles back */
  const hero = document.querySelector('.hero');
  const cv = hero.querySelector('.brush');
  if (!calm && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const ctx = cv.getContext('2d');
    let last = null, until = 0, running = false;
    const size = () => { cv.width = hero.clientWidth / 2; cv.height = hero.clientHeight / 2; };
    size();
    addEventListener('resize', size);
    const tick = now => {
      if (now > until) { ctx.clearRect(0, 0, cv.width, cv.height); running = false; return; }
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,.022)';
      ctx.fillRect(0, 0, cv.width, cv.height);
      requestAnimationFrame(tick);
    };
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      const p = [(e.clientX - r.left) / 2, (e.clientY - r.top) / 2];
      if (last) {
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 44; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(...last); ctx.lineTo(...p); ctx.stroke();
      }
      last = p;
      until = performance.now() + 3500;
      if (!running) { running = true; requestAnimationFrame(tick); }
    });
    hero.addEventListener('pointerleave', () => { last = null; });
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
