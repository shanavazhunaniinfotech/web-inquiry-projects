/* Workiverse version 3: small motion only. Off when the visitor asks for reduced motion, or presses "Pause animations". */
(function () {
  'use strict';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var R = document.documentElement, $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  R.classList.add('fx');
  var still = function () { return R.classList.contains('still'); };

  /* order of arrival inside each group */
  ['.rail li', '.cc', '.pl>li', '.gr li', '.stats li', '.stp li', '.qs details', '.tk li', '.col img', '.bars i', '.sg li', '.kt li', '.fd li', '.nl li'].forEach(function (s) { $$(s).forEach(function (e) { e.style.setProperty('--n', [].indexOf.call(e.parentNode.children, e) % 5); }); });
  $$('.bars i').forEach(function (e, n) { e.style.setProperty('--n', n); });

  /* sparks in the hero, light on the ribbons, data rising into the cloud */
  var sp = document.createElement('div'); sp.className = 'sp'; sp.setAttribute('aria-hidden', 'true');
  for (var i = 0; i < 14; i++) { var z = 3 + i % 3; sp.innerHTML += '<i style="left:' + (44 + (i * 37) % 54) + '%;top:' + (28 + (i * 23) % 62) + '%;width:' + z + 'px;height:' + z + 'px;--k:' + ['#ffd98f', '#7fb0ff', '#b88cff'][i % 3] + ';--t:' + (7 + i % 5) + 's;--w:-' + (i * 1.3).toFixed(1) + 's"></i>'; }
  var hr = $('.hero'); if (hr) hr.insertBefore(sp, $('.hw'));
  if ($('.rib')) { var rib = $('.rib'), rv = rib.cloneNode(false), h = ''; [].forEach.call(document.querySelectorAll('.rib>g>path'), function (p, n) { ['w', ''].forEach(function (k) { h += '<path pathLength="1" class="gl ' + (n ? 'b ' : '') + k + '" d="' + p.getAttribute('d') + '"/>'; }); }); rv.innerHTML = h; rib.after(rv); }
  var up = document.createElement('div'); up.className = 'up1'; up.setAttribute('aria-hidden', 'true');
  [47, 52, 49.5, 45.5, 54].forEach(function (l, n) { up.innerHTML += '<i style="--l:' + l + '%;--w:-' + n * 0.72 + 's"></i>'; });
  if ($('.cl0')) $('.cl0').insertBefore(up, $('.cl0 p'));

  /* pause loops that are off screen */
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('away', !e.isIntersecting); }); }, { rootMargin: '80px' });
  $$('main>section').forEach(function (s) { io.observe(s); });

  /* the hero follows the pointer a little, and cards light up under it */
  if (hr && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var hero = $('.hero');
    hero.addEventListener('pointermove', function (e) { if (still()) return; var r = hero.getBoundingClientRect(); hero.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3)); hero.style.setProperty('--my', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3)); });
    hero.addEventListener('pointerleave', function () { hero.style.setProperty('--mx', 0); hero.style.setProperty('--my', 0); });
    $$('.cc,.glow').forEach(function (c) { c.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(); c.style.setProperty('--x', e.clientX - r.left + 'px'); c.style.setProperty('--y', e.clientY - r.top + 'px'); }); });
  }

  /* numbers count up once, then show exactly the original text */
  function count(b) {
    var t = b.textContent, m = t.match(/[\d,]+/); if (!m) return; var n = +m[0].replace(/,/g, ''), t0; if (!n) return;
    b.style.minWidth = b.getBoundingClientRect().width + 'px';
    (function f(ts) { t0 = t0 || ts; var k = Math.min(1, (ts - t0) / 1200 || 0); if (k >= 1 || still()) { b.textContent = t; b.style.minWidth = ''; return; } b.textContent = t.replace(m[0], Math.round(n * (1 - Math.pow(1 - k, 3))).toLocaleString('en-GB')); requestAnimationFrame(f); })(performance.now());
  }
  var co = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { co.unobserve(e.target); count(e.target); } }); }, { threshold: 0.6 });
  $$('.stats b,.pp b').forEach(function (b) { co.observe(b); });

  /* the question bar types examples until someone uses it */
  var q = $('#askq') || document.createElement('input'), P = ['Create a care plan', 'Set up staff training', 'Migrate our data', 'Book a trainer'], pi = 0, tm, used;
  q.dataset.full = P[0];
  function rest() { clearTimeout(tm); q.placeholder = q.dataset.full; }
  function type() { if (used || still()) return rest(); var s = P[pi = (pi + 1) % P.length], n = 0; q.dataset.full = s; (function f() { if (used || still()) return rest(); q.placeholder = s.slice(0, ++n); tm = setTimeout(n < s.length ? f : type, n < s.length ? 55 : 2600); })(); }
  if (q.id) tm = setTimeout(type, 2800);
  ['focus', 'input'].forEach(function (e) { q.addEventListener(e, function () { used = 1; rest(); }); });
  document.addEventListener('click', function (e) { if (e.target.closest('#ask')) { used = 1; rest(); } });

  /* small replies to clicks */
  function again(el, c, ms) { if (!el) return; el.classList.remove(c); void el.offsetWidth; el.classList.add(c); setTimeout(function () { el.classList.remove(c); }, ms); }
  document.addEventListener('click', function (e) {
    if (still()) return;
    if (e.target.closest('[data-st]')) again($('.cl0'), 'hit', 750);
    if (e.target.closest('[data-cat],[data-xp],[data-xn]') || e.target.closest('.pills')) { $$('.xc').forEach(function (c, n) { c.style.setProperty('--n', n); }); again($('.xs'), 'sw', 900); }
  });
  new MutationObserver(function () { if (!still()) again($('.plan'), 'bump', 520); }).observe($('[data-count]'), { childList: true });

  /* thin reading line under the menu */
  var hd = $('.hd'), wait; function line() { wait = 0; hd.style.setProperty('--sc', (scrollY / Math.max(1, R.scrollHeight - innerHeight)).toFixed(4)); }
  addEventListener('scroll', function () { if (!wait) wait = requestAnimationFrame(line); }, { passive: true }); line();

  /* pause button in the footer */
  var pz = $('.pz'); pz.addEventListener('click', function () { var s = R.classList.toggle('still'); pz.textContent = s ? 'Play animations' : 'Pause animations'; if (!s && !used && q.id) { clearTimeout(tm); tm = setTimeout(type, 1500); } });
})();
