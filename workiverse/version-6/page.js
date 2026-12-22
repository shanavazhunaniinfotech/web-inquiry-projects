/* Version 6: the stacked W from the brand guide cover opens into three layers as you scroll. */
(function () {
  var sec = document.querySelector('.stack'), w = document.querySelector('.w3'), sps = [].slice.call(document.querySelectorAll('.sp')), nav = [].slice.call(document.querySelectorAll('[data-go]')), D = 'M0 0 12.16 30.72 23.04 8.32 33.92 30.72 46.08 0', N = 20, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // back to front: deep gold, logo gold, champagne gold; the second colour is the edge
  var C = [['#805300', '#5a3a00'], ['#A36A00', '#6f4800'], ['#F1C65D', '#b88a24']];
  C.forEach(function (c) { var l = document.createElement('div'), h = ''; l.className = 'lay'; for (var i = 0; i < N; i++) h += '<svg viewBox="-4 -4 54.08 38.72" style="transform:translateZ(' + i * 3 + 'px)"><path d="' + D + '" fill="none" style="stroke:var(' + (i === N - 1 ? '--t' : '--e') + ')" stroke-width="7.68" stroke-linecap="round" stroke-linejoin="round"/></svg>'; l.innerHTML = h; w.appendChild(l); });
  var L = [].slice.call(w.children), K = [11, 11, 12], rgb = function (h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }, mix = function (h, t) { return 'rgb(' + rgb(h).map(function (v, i) { return Math.round(v + (K[i] - v) * t); }) + ')'; }, mx = 0, my = 0, cur = 0, tx = 0, ty = 0, step = -1;
  // layer order when open: care on top, learning in the middle, HR at the bottom
  var ease = function (t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
  function prog() { var r = sec.getBoundingClientRect(), h = sec.offsetHeight - innerHeight; return Math.max(0, Math.min(1, -(r.top - 72) / h)); }
  function paint(p) {
    var open = ease((p - .1) / .14) * (1 - ease((p - .8) / .12)), s = p < .13 ? 0 : p < .36 ? 1 : p < .59 ? 2 : p < .82 ? 3 : 4;
    w.style.transform = 'translateY(' + (innerWidth < 821 ? open * 70 : 0) + 'px) rotateX(' + (open * 58 + ty * 7) + 'deg) rotateY(' + (tx * 10 * (1 - open)) + 'deg) rotateZ(' + (open * -32 + tx * 5 * open) + 'deg) scale(' + (1 + open * .04) + ')';
    L.forEach(function (l, i) {
      var act = open * (s === 3 - i ? 1 : 0), k = l._k = (l._k || 0) + (act - (l._k || 0)) * (calm ? 1 : .12);
      l.style.transform = 'translateY(' + ((i - 1) * 83 * (1 - open)) + 'px) translateZ(' + ((i - 1) * (4 + open * 180) + k * 34) + 'px) translateX(' + k * 40 + 'px)';
      var dim = open * .62 * (s > 0 && s < 4 ? 1 - k : 0); l.style.setProperty('--t', mix(C[i][0], dim)); l.style.setProperty('--e', mix(C[i][1], dim));
    });
    if (s !== step) { step = s; sps.forEach(function (e, i) { e.classList.toggle('on', i === s); e.toggleAttribute('inert', i !== s); }); nav.forEach(function (b, i) { b.classList.toggle('on', i === s); b.setAttribute('aria-pressed', i === s); }); }
  }
  var vis = true; new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(sec);
  function loop() { if (vis) { var p = prog(); cur += (p - cur) * (calm ? 1 : .16); tx += (mx - tx) * .07; ty += (my - ty) * .07; paint(cur); } requestAnimationFrame(loop); }
  if (!calm) sec.addEventListener('pointermove', function (e) { if (e.pointerType === 'touch') return; mx = e.clientX / innerWidth * 2 - 1; my = -(e.clientY / innerHeight * 2 - 1); });
  nav.forEach(function (b, i) { b.addEventListener('click', function () { var at = [0, .25, .48, .7, 1][i], h = sec.offsetHeight - innerHeight; scrollTo({ top: sec.offsetTop - 72 + h * at + 2, behavior: calm ? 'auto' : 'smooth' }); }); });
  loop();
})();
