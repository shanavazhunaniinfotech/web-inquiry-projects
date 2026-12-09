(() => {
  const els = document.querySelectorAll('.head, .gantt, .mile, .revs article, .map, .hand__list li, .card, .price__big');
  els.forEach(el => el.classList.add('rise'));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .15 });
  els.forEach(el => io.observe(el));
  const g = document.querySelector('.gantt');
  if (g) new IntersectionObserver(([e], o) => { if (e.isIntersecting) { g.classList.add('is-in'); o.disconnect(); } }, { threshold: .3 }).observe(g);
})();
