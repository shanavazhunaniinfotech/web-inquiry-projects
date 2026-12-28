// Window light on a plaster wall. One small WebGL canvas per section, drawn at low resolution because light is soft.
(()=>{
const V='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const F=`precision highp float;uniform vec2 r;uniform float t,day,cx,cy,mx;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float leaf(vec2 p,vec2 c,float a,float s,float b){p-=c;float k=cos(a),q=sin(a);p=vec2(k*p.x+q*p.y,-q*p.x+k*p.y)/s;float w=.26*sqrt(max(0.,1.-p.x*p.x))*(1.-.35*p.x);return 1.-smoothstep(-b,b,abs(p.y)-w);}
void main(){vec2 u=(gl_FragCoord.xy-.5*r)/r.y;u.x-=cx*r.x/r.y;u.y-=cy;
 vec2 q=u;q.y+=q.x*.24;q.x+=q.y*.16-.05*sin(t*.05)-mx*.03;q*=mix(1.12,.86,day);
 float soft=.018+.03*smoothstep(-.5,.6,-u.y);
 vec2 g=q/vec2(.235,.285);vec2 id=floor(g+vec2(1.5,1.5));vec2 f=abs(fract(g+vec2(1.5,1.5))-.5);
 float sx=soft/.235,sy=soft/.285;
 float pane=(1.-smoothstep(.445-sx,.445+sx,f.x))*(1.-smoothstep(.455-sy,.455+sy,f.y));
 pane*=smoothstep(-.5-sx,-.5+sx,g.x+1.)*(1.-smoothstep(1.5-sx,1.5+sx,g.x))*smoothstep(-1.5-sy,-1.5+sy,g.y)*(1.-smoothstep(1.5-sy,1.5+sy,g.y));
 float sh=0.;for(int i=0;i<13;i++){float k=float(i);float s=.13+.07*h(vec2(k,2.));
  float sway=.05*sin(t*(.35+.1*h(vec2(k,5.)))+k);
  vec2 c=vec2(.42-.5*h(vec2(k,1.))*h(vec2(k,9.)),-.42+k*.068)+vec2(sway*.4,sway*.25);
  sh=max(sh,leaf(q,c,2.6+1.1*(h(vec2(k,3.))-.5)*2.+sway*2.,s,.09));}
 float L=pane*(1.-.82*sh);
 float grain=.94+.08*n(gl_FragCoord.xy*.11)+.05*n(gl_FragCoord.xy*.025);
 float halo=exp(-dot(u,u)*2.3);
 vec3 shade=mix(vec3(.105,.074,.052),vec3(.19,.125,.085),day)+vec3(.13,.075,.042)*halo;
 vec3 sun=mix(vec3(.78,.40,.20),vec3(1.0,.72,.44),day);
 vec3 c=shade*grain+sun*L*grain*(.62+.2*day)*(1.-.28*length(u));
 c+= (h(gl_FragCoord.xy+t)-.5)*.012;gl_FragColor=vec4(c,1.);}`;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('canvas.sun').forEach(cv=>{
  const gl=cv.getContext('webgl',{antialias:false,alpha:false});if(!gl)return;
  const mk=(y,s)=>{const o=gl.createShader(y);gl.shaderSource(o,s);gl.compileShader(o);return o};
  const P=gl.createProgram();gl.attachShader(P,mk(gl.VERTEX_SHADER,V));gl.attachShader(P,mk(gl.FRAGMENT_SHADER,F));gl.linkProgram(P);
  if(!gl.getProgramParameter(P,gl.LINK_STATUS))return;
  gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'p');const l=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  const U=k=>gl.getUniformLocation(P,k),u={r:U('r'),t:U('t'),day:U('day'),cx:U('cx'),cy:U('cy'),mx:U('mx')};
  let on=false,mx=0,tx=0,raf=0,last=0;const t0=performance.now(),base=+cv.dataset.day;
  const draw=now=>{
    raf=0;if(!on)return;
    if(now-last>30||still){last=now;const b=cv.getBoundingClientRect(),k=innerWidth<821?.7:.5;
      const w=Math.max(2,b.width*k|0),hh=Math.max(2,b.height*k|0);if(cv.width!==w||cv.height!==hh){cv.width=w;cv.height=hh;gl.viewport(0,0,w,hh)}
      mx+=(tx-mx)*.05;const s=Math.min(1,Math.max(0,-b.top/b.height));
      gl.uniform2f(u.r,w,hh);gl.uniform1f(u.t,still?8:(now-t0)/1000+8);gl.uniform1f(u.day,Math.min(1,base+s*.6));
      gl.uniform1f(u.cx,innerWidth<821?0:+cv.dataset.x);gl.uniform1f(u.cy,innerWidth<821&&cv.closest('.stage')?-.24:0);gl.uniform1f(u.mx,mx);gl.drawArrays(gl.TRIANGLES,0,3);cv.classList.add('ready')}
    if(!still)raf=requestAnimationFrame(draw)};
  new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on&&!raf)raf=requestAnimationFrame(draw)}).observe(cv);
  addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1},{passive:true});
  addEventListener('resize',()=>{if(!raf)raf=requestAnimationFrame(draw)});
});
})();
