// Mobile menu
const header = document.querySelector('.header');
const burger = document.querySelector('.burger');
burger.addEventListener('click', () => {
  const open = header.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', open);
});
document.querySelectorAll('.mobile-menu a').forEach(a =>
  a.addEventListener('click', () => { header.classList.remove('is-open'); burger.setAttribute('aria-expanded', false); })
);

// Scroll reveal (Squarespace equivalent: Site Styles → Animations → Fade/Rise)
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Project filter (Squarespace equivalent: portfolio categories / gallery filtering)
document.querySelectorAll('.filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.project').forEach(p => {
      p.classList.toggle('is-hidden', f !== 'all' && p.dataset.region !== f);
    });
  });
});

// Accordion: one open at a time
document.querySelectorAll('.accordion details').forEach(d => {
  d.addEventListener('toggle', () => {
    if (d.open) document.querySelectorAll('.accordion details').forEach(o => { if (o !== d) o.open = false; });
  });
});

// Consultation form (demo only — on Squarespace this is a native Form Block)
const form = document.getElementById('consultForm');
form.addEventListener('submit', e => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll('[required]').forEach(i => {
    const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value));
    i.classList.toggle('is-invalid', bad);
    if (bad) ok = false;
  });
  if (!ok) return;
  form.querySelector('button[type=submit]').textContent = 'Request Sent ✓';
  form.querySelector('.form__success').hidden = false;
  form.reset();
});
