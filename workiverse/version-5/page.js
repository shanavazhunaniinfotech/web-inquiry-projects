/* Version 5: menu, auto-rotating tabs, 3D stack tilt, count-up, reveals */
(function () {
  var d = document, reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var burger = d.querySelector('.burger'), menu = d.getElementById('menu');
  /* ../script.js opens and closes the menu; this keeps the button label in step */
  function label() { var o = menu.classList.contains('open'); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); }
  function close() { menu.classList.remove('open'); d.documentElement.classList.remove('wv-menu'); label(); }
  burger.addEventListener('click', function () { setTimeout(label, 0); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a,button')) close(); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  /* tabs */
  var box = d.querySelector('[data-tabs]'), tabs = [].slice.call(box.querySelectorAll('[role=tab]')), timer, cur = 0, stopped = reduce;
  function show(i, user) {
    cur = i;
    tabs.forEach(function (t, j) {
      var on = j === i; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
      var p = d.getElementById(t.getAttribute('aria-controls')); p.hidden = !on;
    });
    if (user) { stopped = true; box.classList.add('paused'); clearTimeout(timer); }
    else { var s = tabs[i]; s.style.animation = 'none'; void s.offsetWidth; s.style.animation = ''; }
  }
  function loop() { clearTimeout(timer); if (stopped) return; timer = setTimeout(function () { show((cur + 1) % tabs.length); loop(); }, 7000); }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { show(i, true); });
    t.addEventListener('keydown', function (e) {
      var n = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0; if (!n) return;
      e.preventDefault(); var k = (i + n + tabs.length) % tabs.length; show(k, true); tabs[k].focus();
    });
  });
  if (stopped) box.classList.add('paused');
  box.addEventListener('pointerenter', function () { clearTimeout(timer); });
  box.addEventListener('pointerleave', loop);
  box.addEventListener('focusin', function () { stopped = true; box.classList.add('paused'); clearTimeout(timer); });
  var started = false;
  new IntersectionObserver(function (es) { if (es[0].isIntersecting && !started) { started = true; loop(); } }, { threshold: .4 }).observe(box);

  /* stack tilt */
  var st = d.querySelector('[data-stack]');
  if (st && !reduce && window.matchMedia('(hover:hover) and (min-width:641px)').matches) {
    var ls = st.querySelectorAll('.lay');
    st.addEventListener('mousemove', function (e) {
      var r = st.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      ls.forEach(function (l, i) { l.style.transform = 'rotateX(' + (8 - y * 12) + 'deg) rotateY(' + (-16 + x * 14) + 'deg) translateZ(' + (i * 65) + 'px)'; });
    });
    st.addEventListener('mouseleave', function () { ls.forEach(function (l) { l.style.transform = ''; }); });
  }

  /* reveals and counters */
  var items = d.querySelectorAll('.sh,.cards li,.stats li,.box,.conv,.two>div:first-child,.tabs');
  items.forEach(function (el, i) { el.classList.add('rv'); el.style.transitionDelay = ((i % 4) * 80) + 'ms'; });
  function count(el) {
    var to = +el.dataset.count, suf = el.dataset.suf || '', t0 = performance.now();
    (function f(t) { var p = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(to * e) + suf; if (p < 1) requestAnimationFrame(f); })(t0);
  }
  if (!('IntersectionObserver' in window) || reduce) { items.forEach(function (el) { el.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (!e.isIntersecting) return; e.target.classList.add('in'); var c = e.target.querySelector('[data-count]'); if (c) count(c); io.unobserve(e.target); });
  }, { threshold: .15, rootMargin: '0px 0px -40px 0px' });
  items.forEach(function (el) { io.observe(el); });
})();
