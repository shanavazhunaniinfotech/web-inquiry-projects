/* Design 7: menu, 3D tilt, cursor spotlight, scroll reveals */
(function () {
  var d = document, de = d.documentElement;
  var burger = d.querySelector('.burger'), menu = d.getElementById('menu');
  /* ../script.js opens and closes the menu; this keeps the button label in step */
  function label() { var o = menu.classList.contains('open'); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); }
  function close() { menu.classList.remove('open'); d.documentElement.classList.remove('wv-menu'); label(); }
  burger.addEventListener('click', function () { setTimeout(label, 0); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a,button')) close(); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var st = d.querySelector('[data-tilt]'), dash = st && st.querySelector('.dash');
  if (dash && !reduce && window.matchMedia('(hover:hover)').matches) {
    st.addEventListener('mousemove', function (e) {
      var r = st.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      dash.style.transform = 'rotateY(' + (-14 + x * 10) + 'deg) rotateX(' + (7 - y * 10) + 'deg) rotateZ(1deg)';
    });
    st.addEventListener('mouseleave', function () { dash.style.transform = ''; });
  }

  d.querySelectorAll('[data-spot]').forEach(function (c) {
    c.addEventListener('pointermove', function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  var items = d.querySelectorAll('.sh,.cell,.mod,.pgrid li,.steps li,.pts li,.two>div:first-child,.cta-sec .wrap');
  items.forEach(function (el, i) { el.classList.add('rv'); el.style.transitionDelay = ((i % 4) * 70) + 'ms'; });
  if (!('IntersectionObserver' in window) || reduce) { items.forEach(function (el) { el.classList.add('in'); }); d.querySelectorAll('.bars').forEach(function (b) { b.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); var b = e.target.querySelector('.bars'); if (b) b.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .15, rootMargin: '0px 0px -40px 0px' });
  items.forEach(function (el) { io.observe(el); });
})();
