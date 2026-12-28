/* Small SVG carton renderer: orthographic, foldable, printable. No library needed. */
(function(){
const V=(a,b,s=1)=>[a[0]+b[0]*s,a[1]+b[1]*s,a[2]+b[2]*s],
 cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
 norm=a=>{const m=Math.hypot(...a)||1;return a.map(v=>v/m)},dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
 hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),
 shade=(h,f)=>{const c=hex(h);return 'rgb('+c.map(v=>Math.round(Math.max(0,Math.min(255,f>1?v+(255-v)*(f-1):v*f)))).join()+')'},
 esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const UP=[0,1,0],LIGHT=norm([-.35,.9,.62]);
/* o: l,w,h cm | maj,min flap angle 0 closed..PI | fold 0 flat..1 square | yaw,pitch | color | item[l,w,h] | xray | labels | text | ink | W,H,span */
window.drawCarton=function(svg,o){
 const f=(o.fold??1)*Math.PI/2,{l,w,h}=o,u=[1,0,0],v=[Math.cos(f),0,-Math.sin(f)];
 let P0=[0,0,0],P1=[l,0,0],P2=V(P1,v,w),P3=V(P0,v,w);const c=V(P0,P2,1).map(x=>x/2);
 [P0,P1,P2,P3]=[P0,P1,P2,P3].map(p=>[p[0]-c[0],-h/2,p[2]-c[2]]);
 const B=[P0,P1,P2,P3],T=B.map(p=>V(p,UP,h));
 const cy=Math.cos(o.yaw),sy=Math.sin(o.yaw),cp=Math.cos(o.pitch),sp=Math.sin(o.pitch);
 const rot=p=>{const x=p[0]*cy-p[2]*sy,z=p[0]*sy+p[2]*cy;return[x,p[1]*cp-z*sp,z*cp+p[1]*sp]};
 const vis=n=>rot(n)[2]>1e-4;
 const S=o.scale,ox=o.W/2,oy=o.cy??o.H/2,pj=p=>{const r=rot(p);return[ox+r[0]*S,oy-r[1]*S]};
 const pts=a=>a.map(p=>pj(p).map(n=>n.toFixed(1)).join()).join(' ');
 const lum=n=>.66+.42*Math.max(0,dot(n,LIGHT));
 const col=o.color,edge=shade(col,.52),inn=(k)=>shade(col,.8*k);
 const poly=(a,fill,x='')=>`<polygon points="${pts(a)}" fill="${fill}" stroke="${edge}" stroke-width="1.300" stroke-linejoin="round" ${x}/>`;
 const walls=[0,1,2,3].map(i=>{const j=(i+1)%4,d=norm(V(B[j],B[i],-1));return{i,j,n:cross(d,UP),a:[B[i],B[j],T[j],T[i]]}});
 const flaps=walls.map(q=>{const major=q.i%2===0,ang=major?o.maj:o.min,len=major?w/2:Math.min(w,l)/2*.98,d=V(q.n.map(x=>-x*Math.cos(ang)),UP,Math.sin(ang)),lift=major?.012*h:0,
   k=major?0:.03,a0=T[q.i],a1=T[q.j],e0=V(a0,V(a1,a0,-1),k),e1=V(a1,V(a0,a1,-1),k);
   let n=norm(cross(V(a1,a0,-1),d));if(n[1]<0&&ang<1.57)n=n.map(x=>-x);
   return{major,ang,front:vis(q.n),out:n,pts:[V(e0,UP,lift),V(e1,UP,lift),V(V(e1,d,len),UP,lift),V(V(e0,d,len),UP,lift)],dep:rot(V(a0,a1).map(x=>x/2))[2]}});
 const fc=F=>poly(F.pts,shade(col,.7+.38*Math.abs(dot(F.out,LIGHT))));
 let g='';
 /* ground shadow */
 if(f>.3){const sh=B.map(p=>[p[0]*1.07+.03*l,p[1],p[2]*1.07+.04*w]);g+=`<polygon points="${pts(sh)}" fill="#2b190c" opacity="${(o.shadow??.16)}" filter="url(#${svg.id}b)"/>`}
 g+=poly(B,inn(.86));
 walls.filter(q=>!vis(q.n)).forEach(q=>g+=poly(q.a,inn(.8+.2*lum(q.n))));
 const closed=o.maj<.02;
 flaps.filter(F=>!F.front&&!closed).sort((a,b)=>a.dep-b.dep).forEach(F=>g+=fc(F));
 if(o.item){const [a,b,c]=o.item,dl=norm(V(P1,P0,-1)),dw=norm(V(P3,P0,-1)),bs=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>V(V([0,-h/2+.02*h,0],dl,x*a/2),dw,y*b/2)),tp=bs.map(p=>V(p,UP,c)),ic=o.itemColor||'#E4801A';
   const ip=(q,k)=>`<polygon points="${pts(q)}" fill="${shade(ic,k)}" stroke="${shade(ic,.6)}" stroke-width="1.200" stroke-linejoin="round"/>`;
   [0,1,2,3].forEach(i=>{const j=(i+1)%4,n=cross(norm(V(bs[j],bs[i],-1)),UP);if(vis(n))g+=ip([bs[i],bs[j],tp[j],tp[i]],lum(n)*.95)});g+=ip(tp,1.12)}
 const x=o.xray||0;
 walls.filter(q=>vis(q.n)).forEach(q=>{g+=poly(q.a,shade(col,lum(q.n)),`fill-opacity="${(1-x*.74).toFixed(2)}"`);
   if(q.i===0&&o.text){const A=pj(T[0]),X=pj(V(T[0],norm(V(T[1],T[0],-1)),.1)),Y=pj(V(T[0],UP,-.1)),m=[X[0]-A[0],X[1]-A[1],Y[0]-A[0],Y[1]-A[1],A[0],A[1]].map(n=>n.toFixed(4)).join(' ');
     const n=[...o.text].length,fs=Math.min(h*.34,l*.8/(Math.max(n,3)*.58))*10;
     g+=`<g transform="matrix(${m})" fill="${o.ink}"><text x="${l*5}" y="${h*5+fs*.32}" font-size="${fs.toFixed(1)}" text-anchor="middle" font-family="Alexandria,sans-serif" font-weight="800">${esc(o.text)}</text><g stroke="${o.ink}" stroke-width="${h*.16}" fill="none" opacity=".85"><path d="M${l*10-h*2.1} ${h*8.8}v${-h*1.6}m${-h*.45} ${h*.5}l${h*.45} ${-h*.5}l${h*.45} ${h*.5}M${l*10-h*.95} ${h*8.8}v${-h*1.6}m${-h*.45} ${h*.5}l${h*.45} ${-h*.5}l${h*.45} ${h*.5}"/></g></g>`}});
 if(closed)flaps.filter(F=>!F.major).concat(flaps.filter(F=>F.major)).forEach(F=>g+=fc(F));
 else flaps.filter(F=>F.front).sort((a,b)=>a.dep-b.dep).forEach(F=>g+=fc(F));
 if(closed&&f>1.5){const m0=V(T[0],T[3]).map(x=>x/2),m1=V(T[1],T[2]).map(x=>x/2),t=Math.min(w*.16,2.6),dw=norm(V(P3,P0,-1)),up=.014*h,q=(p,s)=>V(V(p,dw,s*t),UP,up);
   g+=`<polygon points="${pts([q(m0,-1),q(m1,-1),q(m1,1),q(m0,1)])}" fill="#fff" fill-opacity=".42"/><polygon points="${pts([q(m1,-1),q(m1,1),V(V(m1,dw,t),UP,-h*.24),V(V(m1,dw,-t),UP,-h*.24)])}" fill="#fff" fill-opacity=".32"/>`}
 if(o.labels){const z=o.labelScale||1;const mid=(a,b)=>pj(V(a,b).map(x=>x/2)),L=mid(B[0],B[1]),W=mid(B[1],B[2]),H=mid(B[0],T[0]);
   const lab=(p,dx,dy,t)=>`<g transform="translate(${(p[0]+dx*z).toFixed(1)} ${(p[1]+dy*z).toFixed(1)}) scale(${z})"><rect x="-29" y="-14" width="58" height="28" rx="6" fill="#5D3A1A"/><text y="5.500" text-anchor="middle" font-size="15" font-weight="600" fill="#fff" font-family="IBM Plex Sans Arabic,sans-serif" direction="ltr">${t}</text></g>`;
   g+=lab(L,-14,27,o.labels[0])+lab(W,20,25,o.labels[1])+lab(H,-38,0,o.labels[2])}
 svg.innerHTML=`<defs><filter id="${svg.id}b" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="9"/></filter></defs>`+g;
};
/* scale that keeps an open carton inside a W x H view */
window.cartonScale=function(l,w,h,yaw,pitch,W,H,flap){
 const sx=l*Math.cos(yaw)+w*Math.sin(yaw)+w*flap*.55,sy=h*Math.cos(pitch)+(l*Math.sin(yaw)+w*Math.cos(yaw))*Math.sin(pitch)+w*flap*.62;
 return Math.min(W/sx,H/sy);
};
})();
