/* Workiverse version 11: the dotted waves, drawn live so they stay sharp on every screen */
(function () {
  'use strict';
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, R = document.documentElement, waves = [];
  function make(sec) {
    var c = document.createElement('canvas'), g = c.getContext('2d'), W, H, D, L, on = false, mx = -1, ml = 0, mt = 0; if (!g) return;
    c.className = 'wvc'; c.setAttribute('aria-hidden', 'true'); sec.insertBefore(c, sec.firstChild); sec.classList.add('live');
    function size() { W = sec.clientWidth; H = c.clientHeight; D = Math.min(devicePixelRatio || 1, 2); c.width = W * D; c.height = H * D; var s = W < 1000; L = s ? [[.22, .2, .56], [.88, .17, .48]] : [[.17, .135, .8], [.86, .105, .62]]; draw(waves.t || 0); }
    function bell(x, m, w) { var d = (x - m) / w; return Math.exp(-d * d / 1.7); }
    function top(x, t) {
      var a = L[0], b = L[1], h = a[2] * (1 + .07 * Math.sin(t * .5)) * bell(x, a[0] + .018 * Math.sin(t * .32), a[1]) + b[2] * (1 + .08 * Math.sin(t * .44 + 2)) * bell(x, b[0] + .018 * Math.sin(t * .28 + 1), b[1]);
      h += .022 * Math.sin(x * 17 - t * .9) + .014 * Math.sin(x * 31 + t * .7); if (ml) h += .13 * ml * bell(x, mx, .05);
      return H * (.955 - h);
    }
    function hue(x, a) { return x < .5 ? 'rgba(150,198,255,' + a + ')' : x < .66 ? 'rgba(130,180,255,' + a + ')' : 'rgba(255,218,150,' + a + ')'; }
    function draw(t) {
      g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H); var i, j, x, y, n = Math.ceil(W / 8), p = [];
      for (i = 0; i <= n; i++) p.push(top(i / n, t));
      /* ribbons in the air, kept away from the text */
      g.lineWidth = 1.4;
      (W < 1000 ? [] : [[.05, '255,206,130', 0, .16], [.8, '255,206,130', 1.7, .12]]).forEach(function (r) { var gr = g.createLinearGradient(W * r[0] - W * .08, 0, W * (r[0] + .4), 0); gr.addColorStop(0, 'rgba(' + r[1] + ',0)'); gr.addColorStop(.5, 'rgba(' + r[1] + ',.75)'); gr.addColorStop(1, 'rgba(' + r[1] + ',0)'); g.strokeStyle = gr; g.beginPath(); for (i = 0; i <= 60; i++) { x = r[0] - .08 + .48 * i / 60; y = H * (.3 - r[3] * Math.sin((i / 60) * 3.1 + .25 * Math.sin(t * .4 + r[2])) + .05 * Math.sin(i / 9 + t * .6 + r[2])); i ? g.lineTo(x * W, y) : g.moveTo(x * W, y); } g.stroke(); });
      /* body of the hills */
      g.beginPath(); g.moveTo(0, H); for (i = 0; i <= n; i++) g.lineTo(i / n * W, p[i]); g.lineTo(W, H); g.closePath();
      var f = g.createLinearGradient(0, H * .1, 0, H); f.addColorStop(0, 'rgba(46,104,230,.75)'); f.addColorStop(.4, 'rgba(20,50,128,.7)'); f.addColorStop(1, 'rgba(7,19,52,.5)'); g.fillStyle = f; g.fill();
      g.save(); g.clip(); var q = g.createRadialGradient(W * L[1][0], H * .22, 0, W * L[1][0], H * .22, W * .17); q.addColorStop(0, 'rgba(255,190,95,.6)'); q.addColorStop(.5, 'rgba(180,120,90,.26)'); q.addColorStop(1, 'rgba(180,120,90,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H); g.restore();
      /* dots flowing over the surface */
      var gap = W < 1000 ? 9 : 13, cols = Math.ceil(W / gap), rows = W < 1000 ? 9 : 15, move = (t * 9) % gap;
      for (j = 0; j < rows; j++) { var k = (j + .6) / rows, e = Math.pow(k, 1.45);
        for (i = -2; i <= cols + 2; i++) { var u = (i * gap + move) / W, m = u < .5 ? L[0][0] : L[1][0]; x = u + (u - m) * .3 * e; if (x < 0 || x > 1) continue;
          var tp = top(u, t); y = tp + (H * 1.02 - tp) * e + 3 * Math.sin(u * 40 + k * 7 - t * 1.3); if (H - tp < H * .1) continue;
          var sh = .5 + .5 * Math.sin(u * 23 - t * 1.5 + k * 5), a = (1 - k * .75) * (.3 + .7 * sh), z = 1.1 + 1.3 * k + sh * .7; g.fillStyle = hue(u, a.toFixed(2)); g.fillRect(x * W - z / 2, y - z / 2, z, z); } }
      /* glowing ridge */
      var r = g.createLinearGradient(0, 0, W, 0), a0 = L[0][0], b0 = Math.min(L[1][0], .98);
      [[0, '120,175,255', .5], [a0, '225,240,255', 1], [Math.min(a0 + .17, .45), '80,140,255', .8], [.5, '80,140,255', .12], [Math.max(b0 - .18, .56), '90,150,255', .5], [b0 - .05, '255,214,140', 1], [b0, '255,240,210', 1], [1, '240,170,80', .7]].forEach(function (s) { r.addColorStop(s[0], 'rgba(' + s[1] + ',' + s[2] + ')'); });
      g.strokeStyle = r; g.lineJoin = 'round'; g.globalCompositeOperation = 'lighter';
      [[22, .07], [12, .13], [6, .24], [1.8, 1]].forEach(function (w) { g.lineWidth = w[0]; g.globalAlpha = w[1]; g.beginPath(); for (i = 0; i <= n; i++) i ? g.lineTo(i / n * W, p[i]) : g.moveTo(0, p[0]); g.stroke(); });
      g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    }
    new IntersectionObserver(function (e) { on = e[e.length - 1].isIntersecting; }, { rootMargin: '60px' }).observe(c);
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) { sec.addEventListener('pointermove', function (e) { var b = c.getBoundingClientRect(); mx = (e.clientX - b.left) / W; mt = e.clientY > b.top - 40 ? 1 : 0; }); sec.addEventListener('pointerleave', function () { mt = 0; }); }
    addEventListener('resize', size); size();
    waves.push(function (t) { if (!on) return; ml += (mt - ml) * .08; if (ml < .003) ml = 0; draw(t); });
  }
  ['.safe', '.close'].forEach(function (s) { var e = document.querySelector(s); if (e) make(e); });
  if (calm) return;
  var last = 0; waves.t = 0;
  requestAnimationFrame(function loop(ts) { requestAnimationFrame(loop); var d = ts - last; if (d < 30) return; last = ts; if (R.classList.contains('still')) return; waves.t += Math.min(d, 60) / 1000; waves.forEach(function (f) { f(waves.t); }); });
})();
