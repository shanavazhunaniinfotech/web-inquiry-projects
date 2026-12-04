/* ScoopGL — a tiny raymarched, glossy, gently melting ice cream cone.
   One fragment shader, no libraries. Pauses when off screen. */
(function (global) {
  'use strict';

  var VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';

  var FRAG = [
    'precision highp float;',
    'uniform vec2 uRes;uniform float uTime;uniform vec2 uMouse;uniform float uDrop;uniform float uSpin;',
    'uniform vec3 uTop;uniform vec3 uBot;uniform vec3 uChipT;uniform vec3 uChipB;uniform float uHasT;uniform float uHasB;',
    'float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}',
    'mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}',
    'float hash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}',
    'float noise(vec3 x){vec3 i=floor(x);vec3 f=fract(x);f=f*f*(3.-2.*f);',
    ' return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),',
    '  mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}',
    'float sdCone(vec3 p,float h,float r1,float r2){vec2 q=vec2(length(p.xz),p.y);vec2 k1=vec2(r2,h);vec2 k2=vec2(r2-r1,2.*h);',
    ' vec2 ca=vec2(q.x-min(q.x,(q.y<0.)?r1:r2),abs(q.y)-h);vec2 cb=q-k1+k2*clamp(dot(k1-q,k2)/dot(k2,k2),0.,1.);',
    ' float s=(cb.x<0.&&ca.y<0.)?-1.:1.;return s*sqrt(min(dot(ca,ca),dot(cb,cb)));}',
    'float sdCap(vec3 p,vec3 a,vec3 b,float r){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-r;}',
    'float scoop(vec3 p,vec3 c,float r,float t){',
    ' vec3 q=p-c;float a=atan(q.z,q.x);',
    ' float s=length(q*vec3(1.,1.08,1.))-r;',
    ' s+=(sin(a*6.+q.y*7.+t*.6)*.018+sin(q.y*13.-a*3.)*.012);',
    ' vec3 l=q-vec3(0.,-r*.5,0.);float rr=r*.98+sin(a*9.)*.04+sin(a*4.+1.3)*.02;',
    ' float tor=length(vec2(length(l.xz)-rr,l.y))-r*.2;',
    ' s=smin(s,tor,.1);',
    ' for(int i=0;i<3;i++){float fi=float(i);float ang=fi*2.1+.6+c.y;',
    '  vec3 st=vec3(cos(ang)*rr,-r*.55,sin(ang)*rr);float len=.1+.09*(.5+.5*sin(t*.5+fi*1.7));',
    '  s=smin(s,sdCap(q,st,st+vec3(0.,-len,0.),.045+.015*fi),.07);}',
    ' return s;}',
    'vec2 map(vec3 p){',
    ' p.y+=sin(uTime*1.1)*.035;',
    ' p.xz*=rot(uTime*.32+uMouse.x*.9+uSpin);',
    ' p.yz*=rot(uMouse.y*.22);',
    ' float cone=sdCone(p-vec3(0.,-.86,0.),.72,.035,.47);',
    ' float s1=scoop(p,vec3(0.,.06,0.),.55,uTime);',
    ' float s2=scoop(p,vec3(0.,.72+uDrop,0.),.45,uTime+2.);',
    ' float sc=smin(s1,s2,.05);',
    ' float ch=length(p-vec3(.04,1.27+uDrop,.02))-.12;',
    ' vec2 r=vec2(cone,0.);',
    ' if(sc<r.x)r=vec2(sc,s2<s1?2.:1.);',
    ' if(ch<r.x)r=vec2(ch,3.);',
    ' return r;}',
    'vec3 calcN(vec3 p){vec2 e=vec2(1.,-1.)*.0015;return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);}',
    'vec3 objP(vec3 p){p.y+=sin(uTime*1.1)*.035;p.xz*=rot(uTime*.32+uMouse.x*.9+uSpin);p.yz*=rot(uMouse.y*.22);return p;}',
    'void main(){',
    ' vec2 uv=(gl_FragCoord.xy-.5*uRes)/uRes.y;',
    ' vec3 ro=vec3(0.,.05,4.3);vec3 rd=normalize(vec3(uv,-1.28));',
    ' float t=0.;vec2 h=vec2(0.);bool hit=false;',
    ' for(int i=0;i<96;i++){vec3 p=ro+rd*t;h=map(p);if(h.x<.0012){hit=true;break;}t+=h.x*.85;if(t>8.)break;}',
    ' if(!hit){gl_FragColor=vec4(0.);return;}',
    ' vec3 p=ro+rd*t;vec3 n=calcN(p);vec3 op=objP(p);',
    ' vec3 base;float gloss=.35;float shin=18.;',
    ' if(h.y<.5){',
    '  float a=atan(op.z,op.x);float g1=abs(fract(a*2.2+op.y*4.)-.5);float g2=abs(fract(a*2.2-op.y*4.)-.5);',
    '  float line=smoothstep(.06,.11,min(g1,g2));',
    '  base=mix(vec3(.62,.36,.14),vec3(.93,.66,.36),line);gloss=.12;shin=8.;',
    ' }else if(h.y<1.5){',
    '  base=uBot;float nz=noise(op*11.);',
    '  if(uHasB>.5&&nz>.74)base=uChipB;',
    ' }else if(h.y<2.5){',
    '  base=uTop;float nz=noise(op*11.+7.);',
    '  if(uHasT>.5&&nz>.74)base=uChipT;',
    ' }else{base=vec3(.86,.08,.16);gloss=.9;shin=60.;}',
    ' vec3 L=normalize(vec3(.55,.85,.65));',
    ' float dif=clamp(dot(n,L),0.,1.);dif=smoothstep(0.,.75,dif)*.75+dif*.25;',
    ' float amb=.55+.45*n.y;',
    ' float spec=pow(clamp(dot(reflect(-L,n),-rd),0.,1.),shin);',
    ' float fres=pow(1.-clamp(dot(n,-rd),0.,1.),3.);',
    ' float sss=pow(clamp(dot(rd,L)*.5+.5,0.,1.),2.)*.12;',
    ' vec3 col=base*(.42*amb+.72*dif)+base*sss;',
    ' col+=vec3(1.)*spec*gloss;',
    ' col+=mix(base,vec3(1.),.6)*fres*.28;',
    ' col=pow(col,vec3(.95));',
    ' gl_FragColor=vec4(col,1.);',
    '}'
  ].join('\n');

  function hex(h) {
    var n = parseInt(h.replace('#', ''), 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }

  function ScoopGL(canvas, opts) {
    opts = opts || {};
    this.canvas = canvas;
    this.ok = false;
    var gl = null;
    try { gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: false, antialias: false, powerPreference: 'low-power' }); } catch (e) {}
    if (!gl) return;
    var sh = function (type, src) {
      var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { if (window.console) console.warn(gl.getShaderInfoLog(s)); return null; }
      return s;
    };
    var vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    var pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var u = {};
    ['uRes', 'uTime', 'uMouse', 'uDrop', 'uSpin', 'uTop', 'uBot', 'uChipT', 'uChipB', 'uHasT', 'uHasB'].forEach(function (k) { u[k] = gl.getUniformLocation(pr, k); });
    this.gl = gl; this.u = u; this.ok = true;
    this.scale = opts.scale || 0.7;
    this.still = !!opts.still;
    this.cur = { top: hex('#f59ac0'), bot: hex('#f3e3c0'), chipT: hex('#3a2316'), chipB: hex('#3a2316'), hasT: 0, hasB: 0 };
    this.tgt = { top: this.cur.top.slice(), bot: this.cur.bot.slice(), chipT: this.cur.chipT.slice(), chipB: this.cur.chipB.slice() };
    this.drop = 0; this.dropV = 0; this.spin = 0; this.spinV = 0;
    this.mouse = [0, 0]; this.mouseT = [0, 0];
    this.visible = true; this.t0 = performance.now();
    var self = this;
    this.resize();
    if ('ResizeObserver' in window) new ResizeObserver(function () { self.resize(); }).observe(canvas);
    else window.addEventListener('resize', function () { self.resize(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { self.visible = es[0].isIntersecting; if (self.visible) self.loop(); }, { rootMargin: '100px' }).observe(canvas);
    }
    window.addEventListener('pointermove', function (e) {
      var r = canvas.getBoundingClientRect();
      self.mouseT = [Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width))), Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / r.height))];
    }, { passive: true });
    this.running = false;
    this.loop();
  }

  ScoopGL.prototype.resize = function () {
    var r = this.canvas.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2) * this.scale;
    this.canvas.width = Math.max(2, Math.round(r.width * dpr));
    this.canvas.height = Math.max(2, Math.round(r.height * dpr));
    if (this.gl) this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    if (this.still) this.frame(performance.now());
  };

  ScoopGL.prototype.set = function (top, bot, opts) {
    opts = opts || {};
    this.tgt.top = hex(top.c); this.tgt.bot = hex(bot.c);
    this.tgt.chipT = hex(top.chip || '#000000'); this.tgt.chipB = hex(bot.chip || '#000000');
    this.cur.hasT = top.chip ? 1 : 0; this.cur.hasB = bot.chip ? 1 : 0;
    if (opts.instant || this.still) {
      this.cur.top = this.tgt.top.slice(); this.cur.bot = this.tgt.bot.slice();
      this.cur.chipT = this.tgt.chipT.slice(); this.cur.chipB = this.tgt.chipB.slice();
    }
    if (opts.drop && !this.still) { this.cur.top = this.tgt.top.slice(); this.cur.chipT = this.tgt.chipT.slice(); this.drop = 1.4; this.dropV = 0; }
    if (opts.spin && !this.still) this.spinV += 0.35;
    if (this.still) this.frame(performance.now());
    else this.loop();
  };

  ScoopGL.prototype.loop = function () {
    if (this.running || !this.ok || this.still) return;
    this.running = true;
    var self = this;
    var tick = function (now) {
      if (!self.visible || document.hidden) { self.running = false; return; }
      self.frame(now);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  ScoopGL.prototype.frame = function (now) {
    if (!this.ok) return;
    var gl = this.gl, u = this.u, c = this.cur, t = this.tgt, k = 0.08;
    ['top', 'bot', 'chipT', 'chipB'].forEach(function (key) { for (var i = 0; i < 3; i++) c[key][i] += (t[key][i] - c[key][i]) * k; });
    // springy drop
    var f = -this.drop * 0.09 - this.dropV * 0.18; this.dropV += f; this.drop += this.dropV;
    this.spin += this.spinV; this.spinV *= 0.9;
    this.mouse[0] += (this.mouseT[0] - this.mouse[0]) * 0.06;
    this.mouse[1] += (this.mouseT[1] - this.mouse[1]) * 0.06;
    var time = this.still ? 1.2 : (now - this.t0) / 1000;
    gl.uniform2f(u.uRes, this.canvas.width, this.canvas.height);
    gl.uniform1f(u.uTime, time);
    gl.uniform2f(u.uMouse, this.still ? 0 : this.mouse[0], this.still ? 0 : this.mouse[1]);
    gl.uniform1f(u.uDrop, Math.max(-0.12, this.drop));
    gl.uniform1f(u.uSpin, this.spin);
    gl.uniform3fv(u.uTop, c.top); gl.uniform3fv(u.uBot, c.bot);
    gl.uniform3fv(u.uChipT, c.chipT); gl.uniform3fv(u.uChipB, c.chipB);
    gl.uniform1f(u.uHasT, c.hasT); gl.uniform1f(u.uHasB, c.hasB);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  global.ScoopGL = ScoopGL;
})(window);
