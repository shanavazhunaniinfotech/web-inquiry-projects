/* The organization: rings of standing blades around one leader. Raw WebGL2, no library. */
window.SLSScene = function (canvas, opts) {
  const gl = canvas.getContext('webgl2', { antialias: true, stencil: true, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!opts.keep });
  if (!gl) return null;

  const COMMON = `#version 300 es
  precision highp float;
  uniform mat4 uVP; uniform vec3 uEye; uniform vec2 uOff; uniform float uT, uAlign, uLift; uniform vec3 uPtr; uniform float uFar;
  const vec3 L = vec3(-.46,.62,.64);
  vec3 bg = vec3(.165,.024,.070);`;
  const BLADE = `
  layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in vec4 inst; // x, z, random, ring distance
  float ease(float x){ x = clamp(x,0.,1.); return x*x*(3.-2.*x); }
  out vec3 vN, vW; out float vY, vR, vK, vRand;
  void place(){
    float r = inst.w, rnd = inst.z; bool lead = r < .1;
    float cycle = 7.5, ph = mod(uT, cycle), front = ph * 7.5 - 1.;
    float k = ease((uAlign * 40. - r) / 5. + (lead ? 1. : 0.));
    float yaw = mix(rnd * 6.2832 + sin(uT*.35 + rnd*40.) * .25, -.42, k);
    float flip = ease((front - r) / 3.4); yaw += 3.14159 * flip * k;                 // the wave: the leader turns, then each ring
    float bump = flip * (1. - flip) * 4. * k;
    float d = distance(inst.xy, uPtr.xz), near = uPtr.y * exp(-d*d / 7.);
    yaw += near * 1.3;
    float h = lead ? 2.7 : 1.02 + fract(rnd * 7.31) * .42;
    h *= 1. + bump * .34 + near * .42;
    vec3 s = lead ? vec3(.46, h, .13) : vec3(.36, h, .085);
    vec3 q = vec3(p.x * s.x, (p.y + .5) * s.y, p.z * s.z);
    float c = cos(yaw), si = sin(yaw);
    vW = vec3(c*q.x + si*q.z + inst.x, q.y, -si*q.x + c*q.z + inst.y);
    vN = vec3(c*n.x + si*n.z, n.y, -si*n.x + c*n.z);
    vY = p.y + .5; vR = r; vK = bump; vRand = rnd;
  }`;
  const FOG = `
  float fogAt(vec3 w){ return smoothstep(uFar * .42, uFar, distance(w, uEye)); }`;

  const mk = (vs, fs) => {
    const p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([t, s]) => { const o = gl.createShader(t); gl.shaderSource(o, COMMON + s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); });
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
    const u = {}; for (let i = 0, c = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < c; i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); }
    return { p, u };
  };
  const blades = mk(BLADE + `void main(){ place(); gl_Position = uVP * vec4(vW,1.); gl_Position.xy += uOff * gl_Position.w; }`,
    FOG + `in vec3 vN, vW; in float vY, vR, vK, vRand; out vec4 o;
    void main(){
      vec3 N = normalize(vN), V = normalize(uEye - vW), H = normalize(normalize(L) + V);
      float dif = max(dot(N, normalize(L)), 0.), spec = pow(max(dot(N, H), 0.), 26.), rim = pow(1. - max(dot(N, V), 0.), 3.);
      bool lead = vR < .1;
      vec3 base = mix(vec3(.42,.09,.17), vec3(.62,.19,.25), vRand);
      vec3 c = base * (.20 + .34 * vY) + vec3(1.,.64,.55) * dif * (.22 + .78 * vY) * .74 + vec3(1.,.86,.76) * spec * .75 + vec3(.72,.82,1.) * rim * .16;
      float glow = exp(-vR * .42);
      c += vec3(1.,.60,.16) * glow * (.42 + .5 * max(dot(N, normalize(vec3(-vW.x, .6, -vW.z) + 1e-4)), 0.)) * (1. - vY * .35);
      c += vec3(1.,.66,.30) * vK * .42;                                             // the wave carries the leader's light
      if (lead) c = vec3(1.,.62,.17) * (.62 + .30 * vY + dif * .55) + vec3(1.,.9,.7) * spec * .5;
      o = vec4(mix(c, bg, fogAt(vW)), 1.);
    }`);
  const shadow = mk(BLADE + `void main(){ place(); vec3 l = normalize(L); vec3 w = vW - l * (vW.y / l.y); w.y = .004; vW = w; gl_Position = uVP * vec4(w,1.); gl_Position.xy += uOff * gl_Position.w; }`,
    FOG + `in vec3 vN, vW; in float vY, vR, vK, vRand; out vec4 o; void main(){ o = vec4(bg * .32, .62 * (1. - fogAt(vW))); }`);
  const floor = mk(`layout(location=0) in vec3 p; out vec3 vW; void main(){ vW = vec3(p.x * 160., 0., p.y * 160.); gl_Position = uVP * vec4(vW,1.); gl_Position.xy += uOff * gl_Position.w; }`,
    FOG + `in vec3 vW; out vec4 o; void main(){
      float r = length(vW.xz); vec3 c = vec3(.30,.055,.12) + vec3(.20,.06,.07) * exp(-r * .06) + vec3(1.,.56,.14) * exp(-r * .95) * .8 + vec3(.55,.22,.10) * exp(-r * .30) * .55;
      float ph = mod(uT, 7.5) * 7.5 - 2.6; c += vec3(1.,.55,.25) * exp(-pow((r - ph) * .55, 2.)) * .17 * uAlign * exp(-r * .05);
      o = vec4(mix(c, bg, fogAt(vW)), 1.); }`);

  /* geometry */
  const box = []; [[0, 0, 1], [0, 0, -1], [1, 0, 0], [-1, 0, 0], [0, 1, 0]].forEach(n => {
    const u = n[1] ? [1, 0, 0] : [-n[2] || 0, 0, n[0]].map(v => -v), v = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]];
    [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => box.push(...[0, 1, 2].map(i => (n[i] + u[i] * a + v[i] * b) / 2), ...n));
  });
  const inst = [0, 0, .5, 0]; const RINGS = opts.rings || 26;
  for (let r = 1; r <= RINGS; r++) { const rad = r * 1.08, m = r === 1 ? 7 : Math.round(rad * 5.6); for (let i = 0; i < m; i++) { const a = (i + (r % 2) * .5) / m * Math.PI * 2; inst.push(Math.cos(a) * rad, Math.sin(a) * rad, Math.abs(Math.sin(r * 91.7 + i * 47.3) * 9871.13) % 1, rad); } }
  const count = inst.length / 4;
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(box), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(inst), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(2, 1);
  const fvao = gl.createVertexArray(); gl.bindVertexArray(fvao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, 1, 1, 0, -1, 1, 0]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);

  /* camera */
  const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], norm = a => { const l = Math.hypot(...a); return a.map(v => v / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  let basis;
  const viewProj = (eye, at, fov, asp) => {
    const f = norm(sub(at, eye)), s = norm(cross(f, [0, 1, 0])), u = cross(s, f), t = 1 / Math.tan(fov / 2), n = .1, fr = 220; basis = { f, s, u, t, asp };
    const V = [s[0], u[0], -f[0], 0, s[1], u[1], -f[1], 0, s[2], u[2], -f[2], 0, -dot(s, eye), -dot(u, eye), dot(f, eye), 1];
    const P = [t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (fr + n) / (n - fr), -1, 0, 0, 2 * fr * n / (n - fr), 0], M = [];
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) M.push([0, 1, 2, 3].reduce((a, k) => a + P[k * 4 + r] * V[c * 4 + k], 0));
    return M;
  };
  const api = {
    count,
    resize(max) { const d = Math.min(devicePixelRatio || 1, max || 1.75), w = Math.round(canvas.clientWidth * d), h = Math.round(canvas.clientHeight * d); if (w && h && (canvas.width !== w || canvas.height !== h)) { canvas.width = w; canvas.height = h; } },
    // pointer (0..1) to a point on the ground
    ground(x, y, s) { if (!basis) return null; const nx = (x * 2 - 1 - s.off[0]) * basis.asp / basis.t, ny = (1 - y * 2 - s.off[1]) / basis.t, d = [0, 1, 2].map(i => basis.f[i] + basis.s[i] * nx + basis.u[i] * ny); if (d[1] > -.02) return null; const k = -s.eye[1] / d[1]; return [s.eye[0] + d[0] * k, s.eye[2] + d[2] * k]; },
    draw(s) { // s: eye, at, fov, off, align, t, ptr, far
      const vp = viewProj(s.eye, s.at, s.fov, canvas.width / canvas.height);
      gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(.165, .024, .070, 1); gl.clearStencil(0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT); gl.enable(gl.DEPTH_TEST);
      const use = o => { gl.useProgram(o.p); const u = o.u; gl.uniformMatrix4fv(u.uVP, false, vp); gl.uniform3fv(u.uEye, s.eye); gl.uniform2fv(u.uOff, s.off); gl.uniform1f(u.uT, s.t); gl.uniform1f(u.uAlign, s.align); gl.uniform3fv(u.uPtr, s.ptr); gl.uniform1f(u.uFar, s.far); };
      gl.disable(gl.BLEND); use(floor); gl.bindVertexArray(fvao); gl.drawArrays(gl.TRIANGLES, 0, 6);
      gl.bindVertexArray(vao); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.enable(gl.STENCIL_TEST); gl.stencilFunc(gl.EQUAL, 0, 255); gl.stencilOp(gl.KEEP, gl.KEEP, gl.INCR); gl.depthMask(false);
      gl.disable(gl.DEPTH_TEST); use(shadow); gl.drawArraysInstanced(gl.TRIANGLES, 0, box.length / 6, count);
      gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.STENCIL_TEST); gl.disable(gl.BLEND);
      use(blades); gl.drawArraysInstanced(gl.TRIANGLES, 0, box.length / 6, count);
    }
  };
  return api;
};
