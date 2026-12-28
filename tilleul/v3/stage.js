/* The fire stage: one WebGL quad that lights a dish with a moving flame and burns it into the next one. */
window.createStage = function (canvas, scenes, opts) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const VS = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
  const FS = `
precision highp float;
varying vec2 v;
uniform sampler2D A,B;uniform vec2 sA,sB,res,L;uniform float P,T,I,G,eA,eB;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
vec2 cover(vec2 u,vec2 s,float z){float r=res.x/res.y,q=s.x/s.y;vec2 k=r>q?vec2(1.,q/r):vec2(r/q,1.);return (u-.5)*k/z+.5;}
float lum(vec3 c){return dot(c,vec3(.3,.59,.11));}
float ember(vec2 u,float sc,float sp,float se){
  vec2 q=u*sc;q.y-=T*sp;q.x+=sin(T*.6+q.y*.7+se)*.35;vec2 c=floor(q),f=fract(q)-.5;float r=h(c+se);
  if(r<.72)return 0.;vec2 o=vec2(h(c+3.1+se)-.5,h(c+9.7+se)-.5)*.6;float d=length(f-o);
  return smoothstep(.055,.0,d)*(.4+.6*sin(T*(3.+r*6.)+r*40.))*smoothstep(1.05,.2,u.y);
}
void main(){
  float asp=res.x/res.y;vec2 u=v;vec2 a=vec2(u.x*asp,u.y);
  float haze=fbm(vec2(a.x*4.,a.y*3.-T*.9));
  float f=fbm(a*3.2)*.72+u.y*.42;
  float e=f-(P*1.24-.06);
  float on=step(.0001,P);
  float near=on*smoothstep(.16,0.,abs(e));
  vec2 w=vec2((haze-.5)*(.006+near*.05),(haze-.5)*(.004+near*.04))*(1.-u.y*.5);
  vec2 dl=vec2((u.x-L.x)*asp,u.y-L.y);
  float fl=.9+.1*sin(T*11.)*sin(T*7.3)+.09*(n(vec2(T*4.,1.))-.5);
  float li=exp(-dot(dl,dl)*2.6)*fl;
  vec2 ua=cover(u+w,sA,1.04+P*.12),ub=cover(u+w,sB,1.16-P*.12);
  vec3 ca=texture2D(A,ua).rgb,cb=texture2D(B,ub).rgb;ca=pow(ca,vec3(1.+(1.-eA)*.7))*eA;cb=pow(cb,vec3(1.+(1.-eB)*.7))*eB;
  float burnt=on*smoothstep(.004,-.004,e);
  vec3 c=mix(ca,cb,burnt);
  vec2 px=vec2(.0022);vec2 uu=mix(ua,ub,burnt);
  float lx=mix(lum(texture2D(A,uu+vec2(px.x,0)).rgb),lum(texture2D(B,uu+vec2(px.x,0)).rgb),burnt)-lum(c);
  float ly=mix(lum(texture2D(A,uu+vec2(0,px.y)).rgb),lum(texture2D(B,uu+vec2(0,px.y)).rgb),burnt)-lum(c);
  vec2 dir=normalize(-dl+.0001);
  float rel=clamp(dot(vec2(lx,ly),dir)*2.2,-.25,.35)*li;
  c*=mix(vec3(.5,.45,.44),vec3(1.32,1.1,.9),li);
  c+=c*rel*1.4+vec3(1.,.42,.12)*li*.035;
  float ch=on*smoothstep(.13,.0,e)*step(0.,e);
  c*=1.-ch*.92;
  float g1=on*smoothstep(.045,.0,abs(e)),g2=on*smoothstep(.014,.0,abs(e));
  c+=vec3(1.,.27,.03)*g1*1.25+vec3(1.,.78,.35)*g2*1.5;
  c+=vec3(1.,.35,.06)*near*.22;
  float em=ember(a,7.,.9,1.)+ember(a,12.,1.5,5.)*.8+ember(a+.3,18.,2.3,9.)*.6;
  c+=vec3(1.,.5,.16)*em*(.9+near);
  c*=1.-smoothstep(.42,-.06,u.y)*G;
  c*=1.-smoothstep(.78,1.08,u.y)*.55;
  float it=smoothstep(0.,1.,I);
  c*=mix(exp(-dot(dl,dl)*mix(60.,1.,it)),1.,it*it)*smoothstep(0.,.15,I);
  c+=(h(v*res+T)-.5)*.022;
  gl_FragColor=vec4(c,1.);
}`;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(o)); return null; } return o; };
  const vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
  if (!vs || !fs) return null;
  const pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.linkProgram(pr); gl.useProgram(pr);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const U = {}; ['A', 'B', 'sA', 'sB', 'res', 'L', 'P', 'T', 'I', 'G', 'eA', 'eB'].forEach(k => U[k] = gl.getUniformLocation(pr, k));
  gl.uniform1i(U.A, 0); gl.uniform1i(U.B, 1);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

  const tex = scenes.map(s => {
    const o = { t: gl.createTexture(), w: 16, h: 9, video: null, ready: false, s };
    gl.bindTexture(gl.TEXTURE_2D, o.t);
    for (const [k, x] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, x);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([8, 5, 4]));
    return o;
  });
  const up = (o, src, w, h) => { gl.bindTexture(gl.TEXTURE_2D, o.t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src); o.w = w; o.h = h; o.ready = true; };
  function load(i) {
    const o = tex[i]; if (!o || o.asked) return o && o.p; o.asked = true;
    const im = new Image(); im.src = o.s.img;
    return o.p = im.decode().then(() => { gl.activeTexture(gl.TEXTURE0); up(o, im, im.naturalWidth, im.naturalHeight); }).catch(() => {});
  }
  function film(i, play) {
    const o = tex[i]; if (!o || !o.s.video || opts.calm) return;
    if (!o.video) { if (!play) return; const m = o.video = document.createElement('video'); m.muted = true; m.loop = true; m.playsInline = true; m.setAttribute('playsinline', ''); m.preload = 'auto'; m.src = o.s.video; }
    if (play && o.video.paused) o.video.play().catch(() => {}); else if (!play && !o.video.paused) o.video.pause();
  }
  const st = { pos: 0, light: [.62, .55], intro: 0, grad: .85 };
  let W = 0, H = 0, q = 1, fr = 0, ft = 0;
  function size() {
    const d = Math.min(devicePixelRatio || 1, 1.5), k = Math.min(1, 1700 / (canvas.clientWidth * d));
    W = canvas.width = Math.round(canvas.clientWidth * d * k * q); H = canvas.height = Math.round(canvas.clientHeight * d * k * q); gl.viewport(0, 0, W, H);
  }
  let run = false, raf = 0; const t0 = performance.now();
  function draw(now) {
    raf = run ? requestAnimationFrame(draw) : 0;
    /* slower device: lower the resolution, keep the motion */
    if (now - ft < 200) { fr += now - ft; if (++draw.n >= 45) { if (fr / draw.n > 27 && q > .5) { q *= .8; size(); } draw.n = fr = 0; } } ft = now;
    const i = Math.min(Math.floor(st.pos), tex.length - 1), j = Math.min(i + 1, tex.length - 1), p = j === i ? 0 : st.pos - i;
    tex.forEach((o, k) => film(k, run && (k === i || (k === j && p > 0))));
    gl.activeTexture(gl.TEXTURE0);
    for (const k of p > 0 ? [i, j] : [i]) { const m = tex[k].video; if (m && m.readyState >= 2 && m.currentTime !== tex[k].ct) { tex[k].ct = m.currentTime; up(tex[k], m, m.videoWidth, m.videoHeight); } }
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex[i].t); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tex[j].t);
    gl.uniform2f(U.sA, tex[i].w, tex[i].h); gl.uniform2f(U.sB, tex[j].w, tex[j].h);
    gl.uniform2f(U.res, W, H); gl.uniform2f(U.L, st.light[0], st.light[1]);
    gl.uniform1f(U.eA, tex[i].s.exp || 1); gl.uniform1f(U.eB, tex[j].s.exp || 1); gl.uniform1f(U.P, p); gl.uniform1f(U.T, opts.calm ? 1 : (now - t0) / 1000 % 600); gl.uniform1f(U.I, st.intro); gl.uniform1f(U.G, st.grad);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  draw.n = 0;
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); run = false; canvas.style.display = 'none'; });
  size(); addEventListener('resize', size);
  return { st, load, play() { if (!run) { run = true; raf = requestAnimationFrame(draw); } }, pause() { run = false; cancelAnimationFrame(raf); tex.forEach((o, k) => film(k, false)); }, once() { draw(performance.now()); } };
};
