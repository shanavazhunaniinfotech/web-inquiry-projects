/* Interactive network sphere in plain WebGL (no library, so it stays a few KB).
   Phones get fewer points, no labels and a lower pixel ratio. */
(() => {
  const orb = document.getElementById('orb'), cv = document.getElementById('sphere'), labels = orb.querySelector('.orb-labels');
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)');
  const small = matchMedia('(max-width: 980px)').matches;
  const gl = cv.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true });
  if (!gl) return orb.classList.add('fallback');

  const N = small ? 240 : 620, SEG = small ? 80 : 170, D = 3.2, R = .78, F = R * Math.sqrt(D * D - 1);

  /* ---- geometry ---- */
  const pts = [];
  for (let i = 0; i < N; i++) {
    const y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), a = i * 2.399963;
    pts.push([Math.cos(a) * r, y, Math.sin(a) * r]);
  }
  const node = [], link = [], arc = [], done = new Set();
  pts.forEach((p, i) => {
    node.push(...p, (i * 7919 % 100) / 100);
    pts.map((q, j) => [(p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2, j])
      .sort((a, b) => a[0] - b[0]).slice(1, 4).forEach(([, j]) => {
        const k = i < j ? i * N + j : j * N + i;
        if (!done.has(k)) { done.add(k); link.push(...p, 0, ...pts[j], 0); }
      });
  });
  const names = ['Scheduling', 'Care plans', 'Messaging', 'Records', 'Video visits', 'Reporting'];
  const hubs = [.2, .33, .47, .6, .72, .84].map((f, i) => pts[Math.floor(f * N) + i * 3]);
  const slerp = (a, b, t) => {
    const w = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))), s = Math.sin(w) || 1;
    const x = Math.sin((1 - t) * w) / s, y = Math.sin(t * w) / s, h = 1 + .24 * Math.sin(Math.PI * t) * Math.min(1, w);
    return a.map((v, i) => (v * x + b[i] * y) * h);
  };
  let k = 0;
  for (let i = 0; i < hubs.length; i++) for (let j = i + 1; j < hubs.length; j++) {
    if ((i + j) % 2 === 0 && small) continue;
    for (let s = 0; s <= SEG; s++) arc.push(...slerp(hubs[i], hubs[j], s / SEG), s / SEG * .999 + k);
    k++;
  }
  const hub = hubs.flatMap((h, i) => [...h, i / hubs.length]);

  /* ---- programs ---- */
  const HEAD = `precision mediump float;`;
  const VS = `${HEAD}attribute vec4 a;uniform mat3 m;uniform float t,px,mode;uniform vec2 mouse;varying float vz,va,vk;
  void main(){vec3 p=m*a.xyz;float w=${D.toFixed(1)}-p.z;vec2 c=p.xy*${F.toFixed(4)}/w;gl_Position=vec4(c,0.,1.);
    vz=smoothstep(-1.,1.,p.z);vk=a.w;va=1.;
    float hide=(p.z<0.&&length(c)<${R.toFixed(2)})?.14:1.;
    float near=smoothstep(.34,0.,distance(c,mouse))*step(0.,p.z);
    if(mode<.5){gl_PointSize=px*(1.6+2.6*vz+5.*near);va=.18+.82*vz+near;}
    else if(mode<1.5){va=.05+.42*vz*vz+.5*near;gl_PointSize=1.;}
    else{float q=fract(t*.35+a.w);gl_PointSize=px*(14.+30.*q);va=hide;vk=q;}
  }`;
  const FS = `${HEAD}uniform float mode;varying float vz,va,vk;
  void main(){vec2 u=gl_PointCoord*2.-1.;float r=length(u);vec3 blue=vec3(.38,.58,1.),mint=vec3(.37,.92,.83);
    if(mode<.5){float d=smoothstep(1.,.35,r);vec3 c=mix(blue,mint,step(.72,vk));c=mix(c,vec3(1.),vz*.35);float o=min(1.,d*va);gl_FragColor=vec4(c*o,o*.6);}
    else if(mode<1.5){float o=min(1.,va);gl_FragColor=vec4(blue*o,o*.25);}
    else{float size=mix(14.,44.,vk);float core=smoothstep(7./size,4./size,r);float ring=smoothstep(.12,0.,abs(r-.86))*(1.-vk);
      float o=(core+ring*.9)*va;gl_FragColor=vec4(mix(mint,vec3(1.),core*.5)*o,o);}
  }`;
  const AVS = `${HEAD}attribute vec4 a;uniform mat3 m;uniform float t,px;varying float va;
  void main(){float s=fract(a.w),off=floor(a.w)*.37;vec3 p=m*a.xyz;float w=${D.toFixed(1)}-p.z;vec2 c=p.xy*${F.toFixed(4)}/w;gl_Position=vec4(c,0.,1.);
    float hide=(p.z<0.&&length(c)<${R.toFixed(2)})?.12:1.;float d=fract(t*.16+off-s);float e=exp(-d*8.);
    va=(.13+e)*hide;gl_PointSize=px*(1.7+4.2*e);}`;
  const AFS = `${HEAD}varying float va;void main(){float d=smoothstep(1.,.2,length(gl_PointCoord*2.-1.));float o=d*va;gl_FragColor=vec4(vec3(.37,.92,.83)*o,o*.7);}`;
  const QVS = `attribute vec4 a;varying vec2 u;void main(){u=a.xy;gl_Position=vec4(a.xy,0.,1.);}`;
  const QFS = `${HEAD}varying vec2 u;void main(){float r=length(u)/${R.toFixed(2)};
    if(r<1.){float z=sqrt(1.-r*r);vec3 n=vec3(u/${R.toFixed(2)},z);float f=pow(1.-z,2.4);float l=max(0.,dot(n,normalize(vec3(-.45,.7,.55))));
      float sp=pow(max(0.,dot(n,normalize(vec3(-.35,.62,.8)))),26.);
      vec3 c=mix(vec3(.018,.07,.16),vec3(.05,.2,.5),l)+vec3(.19,.46,1.)*f*.95+vec3(.37,.92,.83)*f*f*.45*l+vec3(.5,.7,1.)*sp*.22;
      float e=smoothstep(1.,.985,r);gl_FragColor=vec4(c,1.)*e*.93;}
    else{float e=(r-1.);float h=exp(-e*13.)*.42*smoothstep(1.27,1.1,r);gl_FragColor=vec4(vec3(.18,.42,1.)*h,h*.35);}}`;
  const make = (v, f) => {
    const p = gl.createProgram();
    [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(([t, s]) => {
      const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o));
      gl.attachShader(p, o);
    });
    gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p);
    const u = {}; ['m', 't', 'px', 'mode', 'mouse'].forEach(n => { u[n] = gl.getUniformLocation(p, n); });
    return { p, u };
  };
  const buf = d => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); return { b, n: d.length / 4 }; };
  let net, comet, core;
  try { net = make(VS, FS); comet = make(AVS, AFS); core = make(QVS, QFS); }
  catch (e) { return orb.classList.add('fallback'); }
  const B = { node: buf(node), link: buf(link), arc: buf(arc), hub: buf(hub), quad: buf([-1, -1, 0, 0, 1, -1, 0, 0, -1, 1, 0, 0, 1, 1, 0, 0]) };
  gl.enableVertexAttribArray(0); gl.enable(gl.BLEND);

  /* ---- state ---- */
  let W = 0, dpr = 1, ry = .4, rx = .28, vy = 0, vx = 0, time = 0, last = 0, drag = null, turn = 0, seen = false, dirty = true, raf = 0;
  const mouse = [9, 9];
  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, small ? 1.5 : 2); W = orb.clientWidth;
    cv.width = cv.height = Math.round(W * dpr); gl.viewport(0, 0, cv.width, cv.height); dirty = true; wake();
  };
  const tags = small ? [] : hubs.map((h, i) => { const s = document.createElement('span'); s.textContent = names[i]; labels.append(s); return s; });
  const draw = (o, prog, mode, type) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, o.b); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
    if (prog.u.mode) gl.uniform1f(prog.u.mode, mode);
    gl.drawArrays(type, 0, o.n);
  };
  const frame = now => {
    raf = 0;
    if (!seen || document.hidden) return;
    const dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
    const still = calm.matches || root.classList.contains('paused');
    if (!still) { time += dt; if (!drag) ry += dt * .13; }
    if (turn) { const s = turn * Math.min(1, dt * 6); ry += s; turn = Math.abs(turn) < .004 ? 0 : turn - s; dirty = true; }
    if (!drag && (Math.abs(vx) + Math.abs(vy)) > .0004) { ry += vy; rx += vx; vy *= .94; vx *= .94; dirty = true; }
    rx = Math.max(-1, Math.min(1, rx));
    if (!still || dirty || drag) render();
    dirty = false; raf = requestAnimationFrame(frame);
  };
  const wake = () => { if (!raf && seen && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const render = () => {
    const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
    const m = [cy, sx * sy, -cx * sy, 0, cx, sx, sy, -sx * cy, cx * cy];
    const px = dpr * W / 620;
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(core.p); draw(B.quad, core, 0, gl.TRIANGLE_STRIP);
    gl.useProgram(net.p); gl.uniformMatrix3fv(net.u.m, false, m); gl.uniform1f(net.u.t, time); gl.uniform1f(net.u.px, px); gl.uniform2fv(net.u.mouse, mouse);
    draw(B.link, net, 1, gl.LINES); draw(B.node, net, 0, gl.POINTS);
    gl.useProgram(comet.p); gl.uniformMatrix3fv(comet.u.m, false, m); gl.uniform1f(comet.u.t, time); gl.uniform1f(comet.u.px, px);
    draw(B.arc, comet, 0, gl.POINTS);
    gl.useProgram(net.p); draw(B.hub, net, 3, gl.POINTS);
    tags.forEach((s, i) => {
      const [a, b, c] = hubs[i], X = m[0] * a + m[3] * b + m[6] * c, Y = m[1] * a + m[4] * b + m[7] * c, Z = m[2] * a + m[5] * b + m[8] * c;
      const w = D - Z, o = Math.max(0, Math.min(1, (Z - .12) * 4));
      s.style.opacity = o;
      s.style.transform = `translate(${(X * F / w * .5 + .5) * W + 14}px,${(.5 - Y * F / w * .5) * W - 14}px)`;
    });
  };

  /* ---- interaction ---- */
  const at = e => { const r = orb.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2]; };
  orb.addEventListener('pointerdown', e => { if (e.button) return; drag = [e.clientX, e.clientY]; vx = vy = 0; orb.setPointerCapture(e.pointerId); });
  orb.addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse') { [mouse[0], mouse[1]] = at(e); dirty = true; }
    if (!drag) return;
    vy = (e.clientX - drag[0]) * .006; vx = (e.clientY - drag[1]) * (e.pointerType === 'mouse' ? .005 : 0);
    ry += vy; rx += vx; drag = [e.clientX, e.clientY];
  });
  const end = () => { drag = null; if (calm.matches) vx = vy = 0; dirty = true; };
  orb.addEventListener('pointerup', end); orb.addEventListener('pointercancel', end);
  orb.addEventListener('pointerleave', () => { mouse[0] = mouse[1] = 9; dirty = true; });
  document.querySelectorAll('[data-turn]').forEach(b => b.addEventListener('click', () => {
    if (calm.matches) ry += b.dataset.turn * .6; else turn += b.dataset.turn * .9;
    dirty = true; wake();
  }));
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); seen = false; orb.classList.add('fallback'); cv.hidden = true; labels.hidden = true; });
  document.addEventListener('visibilitychange', wake);
  new ResizeObserver(size).observe(orb);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; dirty = true; wake(); }).observe(orb);
})();
