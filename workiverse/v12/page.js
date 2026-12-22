/* Design 12: a field of points that forms the W, then a record, a graduation cap and a team. */
(function () {
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, cv = document.getElementById('cos'), sec = document.querySelector('.cos'), nav = [].slice.call(document.querySelectorAll('[data-c]')), cps = [].slice.call(document.querySelectorAll('.cp'));
  var N = innerWidth < 821 ? 5200 : 11000, gl = cv.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: false });
  function sample(draw) {
    var c = document.createElement('canvas'), S = 300; c.width = c.height = S; var x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = x.strokeStyle = '#fff'; x.lineCap = x.lineJoin = 'round'; draw(x);
    var d = x.getImageData(0, 0, S, S).data, a = [], o = new Float32Array(N * 3), i, p;
    for (i = 0; i < S * S; i++) if (d[i * 4 + 3] > 128) a.push(i);
    for (i = 0; i < N; i++) { if (i % 13 === 0) { var t = Math.random() * 6.283, r = 1.05 + Math.random() * 1.1; var q = Math.cos(t) * r * 1.2; o[i * 3] = q < -1.05 ? -q : q; o[i * 3 + 1] = Math.sin(t) * r * .8; o[i * 3 + 2] = (Math.random() - .5) * 1.6; continue; } p = a[Math.random() * a.length | 0]; o[i * 3] = ((p % S) + Math.random()) / S * 2 - 1; o[i * 3 + 1] = 1 - (p / S | 0) / S * 2; o[i * 3 + 2] = (Math.random() - .5) * .34; }
    return o;
  }
  var rr = function (x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); };
  var SH = [
    function (x) { x.translate(27, 66); x.scale(5.35, 5.35); x.lineWidth = 7.68; x.beginPath(); [[0, 0], [12.16, 30.72], [23.04, 8.32], [33.92, 30.72], [46.08, 0]].forEach(function (p, i) { x[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); x.stroke(); },
    function (x) { x.lineWidth = 13; rr(x, 62, 44, 176, 226, 18); x.stroke(); rr(x, 108, 24, 84, 40, 10); x.fill(); x.lineWidth = 12; [[112, 98, 206], [152, 98, 206], [192, 98, 170]].forEach(function (l) { x.beginPath(); x.moveTo(l[1], l[0]); x.lineTo(l[2], l[0]); x.stroke(); }); x.beginPath(); x.moveTo(98, 232); x.lineTo(114, 246); x.lineTo(142, 216); x.stroke(); },
    function (x) { x.beginPath(); x.moveTo(150, 62); x.lineTo(286, 124); x.lineTo(150, 186); x.lineTo(14, 124); x.closePath(); x.fill(); x.beginPath(); x.moveTo(72, 168); x.lineTo(72, 212); x.quadraticCurveTo(150, 262, 228, 212); x.lineTo(228, 168); x.lineTo(150, 204); x.closePath(); x.fill(); x.lineWidth = 9; x.beginPath(); x.moveTo(268, 136); x.lineTo(268, 216); x.stroke(); x.beginPath(); x.arc(268, 226, 11, 0, 7); x.fill(); },
    function (x) { [[150, 104, 34, 1], [62, 128, 25, .74], [238, 128, 25, .74]].forEach(function (p) { x.beginPath(); x.arc(p[0], p[1], p[2], 0, 7); x.fill(); x.beginPath(); var w = 60 * p[3], y = p[1] + p[2] + 14; x.moveTo(p[0] - w, y + 88 * p[3]); x.quadraticCurveTo(p[0] - w, y, p[0], y); x.quadraticCurveTo(p[0] + w, y, p[0] + w, y + 88 * p[3]); x.closePath(); x.fill(); }); }
  ];
  function mark(i) { nav.forEach(function (b, k) { b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', k === i); }); }
  nav.forEach(function (b, i) { b.addEventListener('click', function () { cps[i].scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }); }); });
  function pos() { var r = sec.getBoundingClientRect(), h = cps[0].offsetHeight; return Math.max(0, Math.min(3, -(r.top - 72) / h)); }
  addEventListener('scroll', function () { mark(Math.round(pos())); }, { passive: true }); mark(0);

  /* the workspace panel leans back, then settles flat as it reaches the reader */
  var ws = document.querySelector('.tl-b'), pan = ws.firstElementChild;
  function lean() { if (calm || innerWidth < 821) { pan.style.setProperty('--rx', '0deg'); pan.style.setProperty('--sc', 1); return; } var t = Math.max(0, Math.min(1, (ws.getBoundingClientRect().top - innerHeight * .28) / (innerHeight * .6))); pan.style.setProperty('--rx', t * 34 + 'deg'); pan.style.setProperty('--sc', 1 - t * .1); }
  addEventListener('scroll', lean, { passive: true }); addEventListener('resize', lean); lean();
  /* sector photos */
  document.querySelectorAll('.wd [data-pt]').forEach(function (b) { b.addEventListener('click', function () { document.querySelectorAll('.wd [data-bg]').forEach(function (d) { var was = d.classList.contains('on'), on = d.dataset.bg === b.dataset.pt; if (on && was) return; d.classList.toggle('was', was); d.classList.toggle('on', on); }); }); });

  if (!gl) { cv.style.display = 'none'; return; }
  var P = SH.map(sample), vs = 'attribute vec3 a;attribute vec3 b;attribute float s;uniform float m,t,z,d;uniform vec2 r,o,q;varying float v;void main(){float k=clamp(m*1.6-s*.6,0.,1.);k=k*k*(3.-2.*k);vec3 p=mix(a,b,k);float w=sin(k*3.1416);p+=vec3(sin(s*91.+t),cos(s*57.+t*.8),sin(s*33.))*(.012+w*.34);float c=cos(r.x),e=sin(r.x);p.xz=mat2(c,-e,e,c)*p.xz;c=cos(r.y);e=sin(r.y);p.yz=mat2(c,-e,e,c)*p.yz;float f=2.6/(2.6-p.z);vec2 x=p.xy*f*z;x+=o;vec2 g=(x-q)*vec2(d,1.);float l=length(g);x+=g/vec2(d,1.)/max(l,.001)*.13*smoothstep(.3,0.,l);gl_Position=vec4(x.x/d+o.x*0.,x.y,0.,1.);gl_PointSize=(1.5+fract(s*77.)*2.2)*f*%s;v=fract(s*13.);}', fs = 'precision mediump float;varying float v;void main(){vec2 c=gl_PointCoord-.5;if(dot(c,c)>.25)discard;vec3 g=v<.62?vec3(.945,.776,.365):v<.86?vec3(.639,.416,0.):vec3(1.);gl_FragColor=vec4(g,1.);}';
  vs = vs.replace('%s', 'S').replace('uniform float m', 'uniform float S,m');
  function sh(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; }
  var pg = gl.createProgram(); gl.attachShader(pg, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pg, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pg); gl.useProgram(pg);
  var U = {}; ['m', 't', 'z', 'd', 'r', 'o', 'q', 'S'].forEach(function (n) { U[n] = gl.getUniformLocation(pg, n); });
  var B = P.map(function (p) { var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, p, gl.STATIC_DRAW); return b; }), sd = new Float32Array(N); for (var i = 0; i < N; i++) sd[i] = Math.random();
  var sb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, sb); gl.bufferData(gl.ARRAY_BUFFER, sd, gl.STATIC_DRAW); var As = gl.getAttribLocation(pg, 's'), Aa = gl.getAttribLocation(pg, 'a'), Ab = gl.getAttribLocation(pg, 'b'); [As, Aa, Ab].forEach(function (x) { gl.enableVertexAttribArray(x); }); gl.vertexAttribPointer(As, 1, gl.FLOAT, false, 0, 0);
  var dpr, asp; function size() { dpr = Math.min(devicePixelRatio || 1, 2); cv.width = cv.clientWidth * dpr; cv.height = cv.clientHeight * dpr; asp = cv.width / cv.height; gl.viewport(0, 0, cv.width, cv.height); } addEventListener('resize', size); size();
  var mx = 9, my = 9, tx = 0, ty = 0, cur = pos(), vis = true;
  if (!calm) sec.addEventListener('pointermove', function (e) { if (e.pointerType === 'touch') return; var r = cv.getBoundingClientRect(); mx = ((e.clientX - r.left) / r.width * 2 - 1) * asp; my = 1 - (e.clientY - r.top) / r.height * 2; });
  sec.addEventListener('pointerleave', function () { mx = my = 9; });
  new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(sec);
  gl.clearColor(0, 0, 0, 0);
  function fr(n) {
    if (vis) {
      cur += (pos() - cur) * (calm ? 1 : .12); var a = Math.min(2, Math.floor(cur)), f = Math.max(0, Math.min(1, (cur - a - .22) / .56)), small = innerWidth < 821;
      if (Math.abs(mx) < 5) { tx += (mx / asp * .28 - tx) * .05; ty += (-my * .16 - ty) * .05; } var sway = calm ? 0 : Math.sin(n / 3200) * .22;
      gl.clear(gl.COLOR_BUFFER_BIT); gl.bindBuffer(gl.ARRAY_BUFFER, B[a]); gl.vertexAttribPointer(Aa, 3, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ARRAY_BUFFER, B[a + 1]); gl.vertexAttribPointer(Ab, 3, gl.FLOAT, false, 0, 0);
      gl.uniform1f(U.m, f); gl.uniform1f(U.t, calm ? 0 : n / 900); gl.uniform1f(U.d, asp); gl.uniform1f(U.S, dpr); gl.uniform1f(U.z, small ? Math.min(.42, asp * .8) : Math.min(.86, asp * .44)); gl.uniform2f(U.r, tx + sway, ty); gl.uniform2f(U.o, small ? 0 : asp * .43, small ? .5 : 0); gl.uniform2f(U.q, mx, my); gl.drawArrays(gl.POINTS, 0, N);
    }
    requestAnimationFrame(fr);
  }
  requestAnimationFrame(fr);
})();
