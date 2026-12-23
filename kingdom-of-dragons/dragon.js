/* Ink dragon renderer. Every dragon on the page is drawn live from this file. */
(function(){
const INK='#120f14';
const HOUSES={
 earth:{bg:'#a3bd4a',deep:'#5f7a1c',ink:INK,body:'#fff',belly:'#d9e2b0',mane:'#5f7a1c'},
 wind:{bg:'#8fe0cf',deep:'#1f8f7c',ink:INK,body:'#fff',belly:'#cdf3ea',mane:'#1f8f7c'},
 fire:{bg:'#ff5a2e',deep:'#b81f05',ink:INK,body:'#fff',belly:'#ffd0bd',mane:'#ffc22e'},
 water:{bg:'#4aa3ff',deep:'#0c55b5',ink:INK,body:'#fff',belly:'#cfe5ff',mane:'#0c55b5'},
 light:{bg:'#ffd23d',deep:'#c98a00',ink:INK,body:'#fff',belly:'#fff0b8',mane:'#ff9d1f'},
 dark:{bg:'#2a2530',deep:'#0f0c13',ink:'#f5f1ea',body:'#120f14',belly:'#4a4155',mane:'#e2284a'},
 aether:{bg:'#f59ad8',deep:'#b0338b',ink:INK,body:'#fff',belly:'#ffdcf3',mane:'#3fd0d8'}
};
const lerp=(a,b,t)=>a+(b-a)*t;
/* smooth evenly spaced spine through control points */
function spine(c,step){
 const raw=[];const p=[c[0],...c,c[c.length-1]];
 for(let i=1;i<p.length-2;i++)for(let k=0;k<24;k++){const t=k/24,a=p[i-1],b=p[i],d=p[i+1],e=p[i+2];
  raw.push([0,1].map(j=>.5*(2*b[j]+(d[j]-a[j])*t+(2*a[j]-5*b[j]+4*d[j]-e[j])*t*t+(3*b[j]-a[j]-3*d[j]+e[j])*t*t*t)))}
 raw.push(c[c.length-1]);
 const out=[raw[0]];let acc=0;
 for(let i=1;i<raw.length;i++){let a=raw[i-1],b=raw[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);
  while(acc+l>=step){const t=(step-acc)/l;a=[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];out.push(a);l=Math.hypot(b[0]-a[0],b[1]-a[1]);acc=0}
  acc+=l}
 return out}
/* a curved, pointed ink shape: horn, flame, feather, claw */
function tongue(g,x,y,a,len,wid,curl,fill,line,lw){
 const ex=x+Math.cos(a+curl)*len,ey=y+Math.sin(a+curl)*len,nx=-Math.sin(a),ny=Math.cos(a),mx=x+Math.cos(a)*len*.55,my=y+Math.sin(a)*len*.55;
 g.beginPath();g.moveTo(x+nx*wid*.6,y+ny*wid*.6);
 g.quadraticCurveTo(mx+nx*wid*.75,my+ny*wid*.75,ex,ey);
 g.quadraticCurveTo(mx-nx*wid*.75,my-ny*wid*.75,x-nx*wid*.6,y-ny*wid*.6);
 g.closePath();if(fill){g.fillStyle=fill;g.fill()}g.strokeStyle=line;g.lineWidth=lw;g.stroke()}
const poly=(g,a,fill,line,lw)=>{g.beginPath();a.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(line){g.strokeStyle=line;g.lineWidth=lw;g.stroke()}};

function head(g,x,y,ang,sc,h,o){
 const P=o.pal,t=o.t||0,pen=o.pencil,L=P.ink,body=pen?o.paper:P.body,mane=pen?null:P.mane,horn=pen?o.paper:(h==='dark'?P.mane:P.deep),lw=2.6;
 const sw=k=>Math.sin(t*2+k)*.07;
 g.save();g.translate(x,y);g.rotate(ang);g.scale(sc,sc*(o.side||1));g.lineJoin='round';g.lineCap='round';
 const T=(a,b,c,d,e,f,F)=>tongue(g,a,b,c,d,e,f,F===undefined?mane:F,L,lw);
 const back=Math.PI;
 /* halo */
 if(h==='light'){g.lineWidth=5;g.strokeStyle=pen?L:P.mane;g.beginPath();g.arc(-18,-22,74,0,7);g.stroke();
  for(let i=0;i<16;i++){const a=i*Math.PI/8+t*.12;poly(g,[[-18+Math.cos(a-.08)*82,-22+Math.sin(a-.08)*82],[-18+Math.cos(a)*(i%2?100:116),-22+Math.sin(a)*(i%2?100:116)],[-18+Math.cos(a+.08)*82,-22+Math.sin(a+.08)*82]],mane,L,1.8)}}
 /* mane behind the skull */
 const M={fire:[7,74,24],water:[0],earth:[5,40,24],wind:[7,104,15],light:[6,60,18],dark:[8,70,15],aether:[5,62,16]}[h];
 for(let i=0;i<M[0];i++){const f=i/(M[0]-1);T(-34+f*-6,-30+f*58,back+.62-f*1.15+sw(i),M[1]*(1-.35*Math.abs(f-.4))*(i%2?.8:1),M[2],(h==='wind'?.32:.2)*(i%2?1:-1)+sw(i*2))}
 if(h==='water'){ /* fan fin */
  const r=[];for(let i=0;i<6;i++){const a=back+.85-i*.36+sw(i*.4);r.push([-26+Math.cos(a)*(88-Math.abs(i-2)*9),2+Math.sin(a)*(88-Math.abs(i-2)*9)])}
  g.beginPath();g.moveTo(-20,-30);r.forEach((q,i)=>{if(!i)g.lineTo(q[0],q[1]);else{const p=r[i-1];g.quadraticCurveTo((p[0]+q[0])/2+22,(p[1]+q[1])/2,q[0],q[1])}});g.lineTo(-20,30);g.closePath();if(mane){g.fillStyle=mane;g.fill()}g.strokeStyle=L;g.lineWidth=lw;g.stroke();
  g.strokeStyle=pen?L:'#fff';g.lineWidth=2;r.forEach(q=>{g.beginPath();g.moveTo(-28,2);g.lineTo(lerp(-28,q[0],.86),lerp(2,q[1],.86));g.stroke()})}
 /* horns */
 if(h==='earth'){g.beginPath();g.moveTo(-2,-40);g.bezierCurveTo(-30,-84,-92,-76,-86,-28);g.bezierCurveTo(-82,2,-46,2,-48,-22);g.bezierCurveTo(-56,-10,-68,-18,-66,-32);g.bezierCurveTo(-62,-56,-40,-48,-28,-28);g.closePath();g.fillStyle=horn;g.fill();g.strokeStyle=L;g.lineWidth=lw;g.stroke();
  g.lineWidth=2;[[-24,-62,-24,-40],[-46,-72,-42,-49],[-68,-66,-56,-48],[-85,-46,-65,-38],[-84,-20,-65,-26]].forEach(q=>{g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q[2],q[3]);g.stroke()})}
 else if(h==='wind'){T(-8,-38,back+.55,70,9,.35,horn)}
 else if(h==='light'){[[0,-38,-2.35,74,10,-.1],[-24,-62,-1.75,34,8,.1],[-38,-76,-2.9,30,8,.1]].forEach(q=>T(...q,horn))}
 else if(h==='dark'){T(-4,-38,back+.75,96,17,.55,horn);T(-22,-34,back+.4,66,13,.45,horn)}
 else if(h==='aether'){[[-2,-38,66,-2.2],[-18,-36,50,-2.55],[12,-38,36,-1.9]].forEach(([a,b,l,r])=>{const c=Math.cos(r),s=Math.sin(r);poly(g,[[a-s*7,b+c*7],[a+c*l*.75-s*9,b+s*l*.75+c*9],[a+c*l,b+s*l],[a+c*l*.75+s*5,b+s*l*.75-c*5],[a+s*7,b-c*7]],pen?o.paper:P.mane,L,lw);g.beginPath();g.moveTo(a,b);g.lineTo(a+c*l,b+s*l);g.lineWidth=1.5;g.stroke()})}
 else if(h==='water'){T(-6,-38,back+.5,52,12,-.5,horn)}
 else {T(-4,-38,back+.42,84,16,.28,horn);T(-20,-30,back+.2,54,12,.25,horn)}
 /* mouth interior + tongue */
 poly(g,[[6,6],[88,-2],[78,22],[14,20]],pen?o.paper:'#7c0f16');
 if(!pen){g.beginPath();g.moveTo(16,18);g.quadraticCurveTo(48,2,76,8+Math.sin(t*3)*2);g.quadraticCurveTo(52,14,34,24);g.closePath();g.fillStyle='#ff8d8d';g.fill()}
 /* lower jaw */
 g.beginPath();g.moveTo(-34,22);g.bezierCurveTo(-16,42,14,46,40,42);g.quadraticCurveTo(66,40,84,28);g.quadraticCurveTo(90,20,82,15);g.quadraticCurveTo(60,25,38,22);g.quadraticCurveTo(18,20,4,4);g.closePath();
 g.fillStyle=pen?o.paper:P.belly;g.fill();g.strokeStyle=L;g.lineWidth=lw;g.stroke();
 [[76,17,9],[64,21,6],[52,23,6]].forEach(q=>poly(g,[[q[0]-4,q[1]+1],[q[0]+1,q[1]-q[2]],[q[0]+4,q[1]]],'#fff',L,1.6));
 T(24,44,2.1,h==='earth'?22:26,9,.4);T(4,42,2.35,24,9,.35);
 /* skull */
 g.beginPath();g.moveTo(-40,20);g.lineTo(-58,24);g.lineTo(-47,8);g.lineTo(-64,2);g.lineTo(-48,-8);g.quadraticCurveTo(-46,-30,-22,-37);g.quadraticCurveTo(-2,-45,18,-42);g.lineTo(14,-49);g.quadraticCurveTo(30,-46,37,-31);g.quadraticCurveTo(48,-24,62,-26);g.quadraticCurveTo(66,-38,76,-42);g.quadraticCurveTo(76,-34,82,-31);g.quadraticCurveTo(94,-29,97,-17);g.quadraticCurveTo(103,-6,95,3);
 g.quadraticCurveTo(84,4,76,-1);g.quadraticCurveTo(58,8,42,4);g.quadraticCurveTo(24,2,8,10);g.bezierCurveTo(0,24,-18,28,-26,34);g.lineTo(-28,22);g.closePath();
 g.fillStyle=body;g.fill();g.strokeStyle=L;g.lineWidth=lw+.6;g.stroke();
 /* fangs */
 [[86,2,15],[70,1,8],[58,5,8],[46,5,7],[34,4,6]].forEach(q=>poly(g,[[q[0]-4.5,q[1]-1],[q[0]-1,q[1]+q[2]],[q[0]+4,q[1]-1]],'#fff',L,1.6));
 /* cheek plates, tone, snout lines */
 g.lineWidth=2;g.strokeStyle=L;[[-18,2,15],[-30,-6,12],[-30,10,10]].forEach(q=>{g.beginPath();g.arc(q[0],q[1],q[2],-1.1,1.4);g.stroke()});
 g.lineWidth=1.6;for(let i=0;i<5;i++){g.beginPath();g.moveTo(42+i*6,-20+i*.4);g.lineTo(39+i*6,-12);g.stroke()}
 if(!pen){g.globalAlpha=.9;g.fillStyle=P.belly;g.beginPath();g.moveTo(-44,18);g.quadraticCurveTo(-20,28,6,9);g.quadraticCurveTo(-14,17,-44,8);g.fill();g.globalAlpha=1}
 /* nostril */
 g.beginPath();g.ellipse(84,-19,5.5,3.2,-.5,0,7);g.fillStyle=L;g.fill();
 /* eye: heavy manga brow */
 g.beginPath();g.moveTo(4,-14);g.quadraticCurveTo(18,-27,34,-15);g.quadraticCurveTo(20,-6,4,-14);g.closePath();g.fillStyle=pen?o.paper:(h==='dark'?'#ffe14a':'#fff');g.fill();g.lineWidth=2;g.stroke();
 const lk=o.look||0;g.beginPath();g.ellipse(21+lk*4,-15.5,5.4,6,0,0,7);g.fillStyle=pen?L:P.deep;g.fill();g.beginPath();g.ellipse(22+lk*4,-15.5,1.8,5.2,0,0,7);g.fillStyle=INK;g.fill();g.beginPath();g.arc(24+lk*4,-18,1.6,0,7);g.fillStyle='#fff';g.fill();
 g.beginPath();g.moveTo(-6,-22);g.quadraticCurveTo(16,-39,40,-18);g.quadraticCurveTo(18,-29,-6,-22);g.closePath();g.fillStyle=L;g.fill();
 if(h==='aether'){poly(g,[[-10,-32],[-4,-37],[2,-32],[-4,-27]],pen?o.paper:P.mane,L,1.6)}
 /* whiskers */
 if(h!=='earth')[[88,-10,0],[80,-6,1]].forEach(([a,b,k])=>{for(const [c,wd] of [[L,5.4],[pen?o.paper:(h==='dark'?P.mane:body),2.2]]){g.beginPath();g.moveTo(a,b);g.bezierCurveTo(a+34,b+22+Math.sin(t*2+k)*8,a+4,b+58,a-24+Math.sin(t*1.6+k)*10-k*22,b+78+k*10);g.strokeStyle=c;g.lineWidth=wd;g.stroke()}});
 g.restore()}

function leg(g,x,y,a,w,o){
 const P=o.pal,s=o.side||1,L=P.ink,f=o.pencil?o.paper:P.body;g.save();g.translate(x,y);g.rotate(a);g.scale(w/30,w/30*s);g.lineCap='round';g.lineJoin='round';
 const k=Math.sin((o.t||0)*1.7+x*.01)*5;
 const paw=[58+k,60];
 [-.75,-.2,.35,.95].forEach(q=>tongue(g,paw[0],paw[1],q+.45,34,13,.35,o.pencil?o.paper:'#fff',L,2.4));
 for(const [c,wd] of [[L,31],[f,25]]){g.strokeStyle=c;g.lineWidth=wd;g.beginPath();g.moveTo(0,4);g.quadraticCurveTo(-4,46,22,46);g.stroke();g.lineWidth=wd*.72;g.beginPath();g.moveTo(22,46);g.lineTo(paw[0],paw[1]);g.stroke()}
 tongue(g,6,52,2.5,28,12,.4,o.pencil?null:P.mane,L,2.4);
 g.strokeStyle=L;g.lineWidth=2;[[-4,20],[0,32],[14,42]].forEach(q=>{g.beginPath();g.arc(q[0],q[1],7,-.6,1.6);g.stroke()});
 g.restore()}

/* returns drawable pieces, tail to head, so several dragons can be woven */
function pieces(g,pts,h,W,o){
 o=Object.assign({side:1,t:0,legs:[.4,.74],paper:'#fff'},o);o.pal=Object.assign({},HOUSES[h],o.pal);
 const P=o.pal,L=P.ink,n=pts.length,s=o.side,pen=o.pencil,out=[],lw=Math.max(1.2,W*.075);
 const nm=[],wd=[];
 for(let i=0;i<n;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;nm.push([(b[1]-a[1])/l*s,-(b[0]-a[0])/l*s,Math.atan2(b[1]-a[1],b[0]-a[0])]);
  const f=i/(n-1);wd.push(W*Math.min(1,.1+.9*Math.pow(f/(o.neck?.01:.5),.75))*(f>.7?1-.24*(f-.7)/.3:1))}
 const at=(i,k)=>[pts[i][0]+nm[i][0]*wd[i]*k,pts[i][1]+nm[i][1]*wd[i]*k];
 const legI=(o.legs||[]).map(f=>Math.round(f*(n-1)));
 for(let i=0;i<n-1;i++)out.push({i,draw(){
  const w=wd[i],a=nm[i][2],A=at(i,1),B=at(i+1,1),C=at(i+1,-1),D=at(i,-1);g.lineJoin='round';g.lineCap='round';
  /* tail tip */
  if(i===0&&!o.neck)for(let k=-2;k<=2;k++)tongue(g,pts[1][0],pts[1][1],a+Math.PI+k*.3+Math.sin(o.t*2+k)*.08,W*(2.1-Math.abs(k)*.35),W*.5,.25*s*(k%2?1:-1),pen?null:P.mane,L,lw);
  /* back ridge, a different one for each house */
  const every={earth:4,wind:2,fire:3,water:1,light:4,dark:3,aether:5}[h],up=a-Math.PI/2*s,bk=a+Math.PI;
  const q=at(i,.9),sw=Math.sin(o.t*2.4-i*.35)*.12;
  if(i%every===0&&i>1){
   if(h==='earth')poly(g,[at(Math.max(0,i-2),.85),[A[0]+Math.cos(up+.35*-s)*w*.75,A[1]+Math.sin(up+.35*-s)*w*.75],[B[0]+Math.cos(up)*w*.7,B[1]+Math.sin(up)*w*.7],at(Math.min(n-1,i+2),.85)],pen?null:P.mane,L,lw*.8);
   else if(h==='water'){const F=j=>{const r=.55+.3*Math.sin(j*.8-o.t*2);return[pts[j][0]+nm[j][0]*wd[j]*(1+r),pts[j][1]+nm[j][1]*wd[j]*(1+r)]};const e=F(i),f=F(i+1);poly(g,[q,e,f,at(i+1,.9)],pen?null:P.mane);g.strokeStyle=L;g.lineWidth=lw*.8;g.beginPath();g.moveTo(...e);g.lineTo(...f);if(i%3===0){g.moveTo(...q);g.lineTo(...e)}g.stroke()}
   else if(h==='aether'){const z=[q[0]+Math.cos(up)*w*.75,q[1]+Math.sin(up)*w*.75+Math.sin(o.t*2+i)*2],r=w*.42;poly(g,[[z[0]+Math.cos(up)*r*1.5,z[1]+Math.sin(up)*r*1.5],[z[0]+Math.cos(a)*r*.7,z[1]+Math.sin(a)*r*.7],[z[0]-Math.cos(up)*r,z[1]-Math.sin(up)*r],[z[0]-Math.cos(a)*r*.7,z[1]-Math.sin(a)*r*.7]],pen?null:P.mane,L,lw*.8)}
   else{const c={wind:[1.75,.42,.5],fire:[1.45,.72,.75],light:[.85,.5,.95],dark:[1.1,.5,.9]}[h];tongue(g,q[0],q[1],bk+c[2]*s+sw*s,w*c[0],w*c[1],.35*s,pen?null:P.mane,L,lw*.8)}
  }
  /* body */
  const e=at(i,1),ov=.35,ex=[(pts[i+1][0]-pts[i][0])*ov,(pts[i+1][1]-pts[i][1])*ov],X=(p,k)=>[p[0]+ex[0]*k,p[1]+ex[1]*k];
  poly(g,[X(A,-1),X(B,1),X(C,1),X(D,-1)],pen?o.paper:P.body);
  if(!pen)poly(g,[X(at(i,-.38),-1),X(at(i+1,-.38),1),X(C,1),X(D,-1)],P.belly);
  g.strokeStyle=L;g.lineWidth=lw*.55;
  g.beginPath();g.moveTo(...at(Math.max(0,i-1),-.38));g.lineTo(...at(i,-.38));g.lineTo(...at(i+1,-.38));
  if(i%3===0){g.moveTo(...at(i,-.38));g.lineTo(...at(i,-1))}g.stroke();
  /* scales */
  if(w>W*.3&&i%2===0){g.lineWidth=lw*.45;[.68,.28,-.1].forEach((k,j)=>{const p=at(Math.min(n-1,i+(j%2)),k);g.beginPath();g.arc(p[0],p[1],w*.2,a+Math.PI-1.25,a+Math.PI+1.25);g.stroke()})}
  /* inked shadow along the belly line */
  if(!pen&&w>W*.3){g.lineWidth=lw*.5;g.beginPath();g.moveTo(...at(i,-.38));g.lineTo(...at(i+1,-.2));g.stroke()}
  const z=Math.max(0,i-1);g.lineWidth=lw;g.beginPath();g.moveTo(...at(z,1));g.lineTo(...A);g.lineTo(...B);g.moveTo(...at(z,-1));g.lineTo(...D);g.lineTo(...C);g.stroke();
  if(legI.includes(i-3)&&i>3)leg(g,...at(i-3,-.35),nm[i-3][2],w*.92,o);
 }});
 out.push({i:n-1,draw(){const p=pts[n-1],a=nm[n-1][2],sc=wd[n-1]/27*(o.head||1);head(g,p[0]+Math.cos(a)*sc*24,p[1]+Math.sin(a)*sc*24,a+(o.nod||0),sc,h,o)}});
 return out}

function fit(cv,w,h,dpr){dpr=dpr||Math.min(2,devicePixelRatio||1);const W=Math.round(w*dpr),H=Math.round(h*dpr);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}const g=cv.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);return g}
function draw(g,ctrl,h,W,o){const p=spine(ctrl,W*.3);pieces(g,p,h,W,o).forEach(d=>d.draw())}
/* neck and head portrait inside w x h */
function portrait(g,w,h,house,o){o=o||{};const t=o.t||0,u=Math.min(w,h),b=Math.sin(t*1.1)*u*.012,cx=w*(o.x||.5),cy=h*(o.y||.46);
 draw(g,[[cx-u*.02,h+u*.22],[cx-u*.3,h*.5+cy*.5+u*.06],[cx-u*.36,cy+u*.12+b],[cx-u*.2,cy-u*.015+b],[cx-u*.05,cy+u*.0+b]],house,u*.115*(o.zoom||1),Object.assign({neck:true,legs:[],side:1,head:1.12},o))}
/* full body poses for covers and prints */
const POSES={
 coil:[[.1,.93],[.45,.98],[.88,.86],[.8,.66],[.42,.68],[.14,.58],[.26,.4],[.6,.46],[.82,.36],[.7,.2],[.5,.22]],
 rise:[[.86,.98],[.5,.93],[.18,.8],[.34,.62],[.72,.62],[.84,.44],[.56,.36],[.26,.36],[.22,.2],[.46,.16]],
 dive:[[.12,.06],[.5,.1],[.84,.22],[.7,.4],[.3,.4],[.16,.56],[.4,.68],[.62,.66]]};
function pose(g,w,h,house,name,o){draw(g,POSES[name].map(p=>[p[0]*w,p[1]*h]),house,Math.min(w,h)*.068,Object.assign({side:POSES[name].at(-1)[0]<POSES[name].at(-2)[0]?-1:1,head:1.5},o))}
window.Dragon={HOUSES,spine,pieces,draw,portrait,pose,fit};
})();
