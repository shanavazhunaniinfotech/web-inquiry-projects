/* Live model of a Dublin terrace. The extension is built from separate pieces so
   scroll can lift it off, draw it, and put it back together. */
import * as T from './vendor/three.module.min.js';

const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const seg=(s,a,b)=>{const t=clamp((s-a)/(b-a));return t*t*(3-2*t)};
const mix=(a,b,t)=>a+(b-a)*t;

export function createScene(canvas){
  const R=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
  const small=innerWidth<700;
  R.setPixelRatio(Math.min(devicePixelRatio,small?1.6:1.75));
  R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
  R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.2;
  const S=new T.Scene(),cam=new T.PerspectiveCamera(26,1,1,200);

  const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.92,metalness:0,...o});
  const m={
    card:M('#f3f3f0'),card2:M('#e6e7e4'),slate:M('#b9c4ca'),slate2:M('#aab7be'),lawn:M('#a3b983'),pave:M('#d9dcda'),
    zinc:M('#2c3840',{roughness:.55,metalness:.35}),wood:M('#c07f42',{roughness:.75}),yolk:M('#f5b31a',{roughness:.6}),
    oak:M('#d9b78a'),dark:M('#1d262b'),
    glass:new T.MeshStandardMaterial({color:'#9fc0cc',roughness:.08,metalness:.3,transparent:true,opacity:.3,depthWrite:false}),
    pane:M('#7d929b',{roughness:.2,metalness:.3,emissive:'#ffc070',emissiveIntensity:0}),
    lamp:M('#fff3d6',{emissive:'#ffcf80',emissiveIntensity:.2})
  };
  const edgeMat=new T.LineBasicMaterial({color:'#51616a',transparent:true,opacity:.3});
  const add=(g,mat,parent,edge=true)=>{const o=new T.Mesh(g,mat);o.castShadow=mat!==m.glass;o.receiveShadow=mat!==m.glass;
    if(edge&&mat!==m.lamp)o.add(new T.LineSegments(new T.EdgesGeometry(g,25),edgeMat));parent.add(o);return o};
  const box=(x0,x1,y0,y1,z0,z1,mat,p,edge)=>{const g=new T.BoxGeometry(x1-x0,y1-y0,z1-z0);g.translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);return add(g,mat,p,edge)};
  /* wall facing the garden, with real openings */
  const wall=(x0,x1,y0,y1,z,th,holes,mat,p)=>{const s=new T.Shape();s.moveTo(x0,y0);s.lineTo(x1,y0);s.lineTo(x1,y1);s.lineTo(x0,y1);s.closePath();
    holes.forEach(([a,b,c,d])=>{const h=new T.Path();h.moveTo(a,c);h.lineTo(a,d);h.lineTo(b,d);h.lineTo(b,c);h.closePath();s.holes.push(h)});
    const g=new T.ExtrudeGeometry(s,{depth:th,bevelEnabled:false});g.translate(0,0,z-th);return add(g,mat,p)};
  /* profile in (z,y), pushed along x */
  const prof=(pts,x0,x1,mat,p)=>{const s=new T.Shape(pts.map(([z,y])=>new T.Vector2(z,y)));const g=new T.ExtrudeGeometry(s,{depth:x1-x0,bevelEnabled:false});g.rotateY(-Math.PI/2);g.translate(x1,0,0);return add(g,mat,p)};

  const site=new T.Group();S.add(site);
  /* ground */
  const gnd=new T.Mesh(new T.PlaneGeometry(160,160),new T.ShadowMaterial({opacity:.2}));gnd.rotation.x=-Math.PI/2;gnd.position.y=-.52;gnd.receiveShadow=true;S.add(gnd);
  box(-15.4,15.4,-.5,-.1,-11,14,m.card,site);
  for(let k=-2;k<=2;k++){box(k*6-2.9,k*6+2.9,-.1,0,0,13.4,m.lawn,site,false)}
  box(-15.4,15.4,-.1,0,-11,-9,m.pave,site,false);
  /* terrace */
  const E=5.7,RG=8.5,D=-9;
  for(let k=-2;k<=2;k++){
    const c=k*6,x0=c-3,x1=c+3,own=k===0,mat=k%2?m.card2:m.card;
    const up=[[c-2.2,c-1,3.4,5],[c+1,c+2.2,3.4,5]];
    const down=own?[[-2.3,2.3,.1,2.6]]:[[c-2.2,c-.9,.1,2.3],[c+.5,c+2.3,.9,2.3]];
    wall(x0,x1,0,E,0,.3,[...up,...down],mat,site);
    up.concat(own?[]:down).forEach(([a,b,y,t])=>{box(a,b,y,t,-.24,-.18,m.pane,site,false);box((a+b)/2-.03,(a+b)/2+.03,y,t,-.18,-.12,m.card,site,false);box(a-.08,b+.08,y-.12,y,-.1,.12,m.card,site,false)});
    box(x0,x1,0,E,D,D+.3,mat,site,false);
    prof([[D-.2,E-.12],[-4.5,RG],[.25,E-.12],[.25,E+.08],[-4.5,RG+.22],[D-.2,E+.08]],x0,x1,k%2?m.slate2:m.slate,site);
    box(x0-.3,x0+.3,RG-1.2,RG+1.5,-5.2,-3.8,mat,site);
    [-.35,.15].forEach(z=>box(x0-.14,x0+.14,RG+1.5,RG+1.95,-4.5+z,-4.2+z,m.card2,site,false));
    if(!own&&Math.abs(k)===1)box(c+.4,c+2.9,0,2.7,0,3,mat,site);
    if(k===2)box(x0-.1,x0+.1,0,1.25,0,13.4,m.card,site),box(x1-.1,x1+.1,0,1.25,0,13.4,m.card,site);
    else box(x0-.1,x0+.1,0,1.25,0,13.4,m.card,site);
  }
  [-15,-9,-3,3,9,15].forEach(x=>prof([[D+.1,0],[D+.1,E-.1],[-4.5,RG-.1],[-.1,E-.1],[-.1,0]],x-.12,x+.12,m.card,site));
  box(-3,3,2.75,2.95,D,-.2,m.card,site,false);
  /* trees and card people, like a real study model */
  const leaf=M('#e9ebe6',{flatShading:true}),leaf2=M('#aebb9d',{flatShading:true});
  const tree=(x,z,h,mt)=>{const t=new T.Mesh(new T.CylinderGeometry(.05,.08,h,6),m.oak);t.position.set(x,h/2,z);t.castShadow=true;site.add(t);
    [[0,h+.2,0,1.1],[.6,h-.3,.3,.75],[-.55,h-.2,-.3,.8]].forEach(([a,b,c,r])=>{const o=new T.Mesh(new T.IcosahedronGeometry(r,1),mt);o.position.set(x+a,b,z+c);o.castShadow=o.receiveShadow=true;site.add(o)})};
  tree(-7.3,8.6,2.7,leaf);tree(-12.6,5.4,3.3,leaf2);tree(7.4,9.6,2.5,leaf2);tree(13,7,3.4,leaf);tree(-1.9,11.6,2.2,leaf2);tree(10.4,11.8,1.9,leaf);
  const man=(x,z,h,p=site,r=0)=>{const g=new T.Group();const b=new T.Mesh(new T.CapsuleGeometry(h*.105,h*.6,3,8),m.dark);b.position.y=h*.41;b.scale.z=.45;const d=new T.Mesh(new T.SphereGeometry(h*.075,10,8),m.dark);d.position.y=h*.92;[b,d].forEach(o=>{o.castShadow=true;g.add(o)});g.position.set(x,0,z);g.rotation.y=r;p.add(g);return g};
  man(-.6,9.4,1.75);man(.05,9.7,1.15);man(-8.6,5.6,1.7);man(6.6,5.4,1.7);

  /* the extension, piece by piece: [object, order, drop height] */
  const ext=new T.Group();S.add(ext);const parts=[],roof=[];
  const P=(o,ord,drop=7)=>{parts.push({o,ord,drop});return o};
  const G=(ord,drop,f)=>{const g=new T.Group();ext.add(g);f(g);return P(g,ord,drop)};
  const W=2.75,Z=5.4,H=2.85;
  G(0,-2,g=>{box(-W,W,0,.14,0,Z,m.pave,g);box(-W,W,0,.07,Z,8.2,m.pave,g);[8.7,9.5,10.3].forEach(z=>box(.5,1.5,0,.05,z,z+.55,m.pave,g,false))});
  G(.12,6,g=>{box(-W,-W+.22,.14,H,0,Z,m.zinc,g)});
  G(.2,6,g=>{ /* yellow frame */
    [[-.35,-.23],[W-.14,W]].forEach(([a,b])=>box(a,b,.14,H,Z-.14,Z,m.yolk,g));box(-.35,W,H-.16,H,Z-.14,Z,m.yolk,g);
    box(W-.14,W,.14,H,2.6,2.74,m.yolk,g);box(W-.14,W,H-.16,H,0,Z,m.yolk,g);box(W-.14,W,.14,H,.02,.16,m.yolk,g)});
  for(let i=0;i<11;i++)G(.28+i*.022,5,g=>box(-W+.12+i*.222,-W+.2+i*.222,.14,H,Z-.05,Z+.24,m.wood,g));
  G(.6,3,g=>{box(-W+.2,-.35,.14,H,Z-.1,Z-.06,m.glass,g,false);box(W-.09,W-.05,.14,H,.1,Z-.1,m.glass,g,false)});
  G(.66,3,g=>{ /* folding doors, standing open */
    [0,1,2].forEach(i=>{const d=new T.Group(),w=.86;[[0,.07],[w-.07,w]].forEach(([a,b])=>box(a,b,.16,H-.18,-.03,.03,m.yolk,d));box(0,w,.16,.24,-.03,.03,m.yolk,d);box(0,w,H-.26,H-.18,-.03,.03,m.yolk,d);box(.07,w-.07,.24,H-.26,-.01,.01,m.glass,d,false);d.position.set(W-.1-i*.17,0,Z+.02);d.rotation.y=-Math.PI/2+.22;g.add(d)})});
  G(.7,2.5,g=>{ /* kitchen and table */
    box(-1.7,.5,.14,1.05,1.3,2.2,m.oak,g);box(-1.8,.6,1.05,1.12,1.2,2.3,m.card,g,false);box(-W+.24,-W+.85,.14,2.2,.3,3.4,m.card,g);
    box(-.1,1.9,.84,.92,3.35,4.35,m.oak,g);[[0,3.45],[1.8,3.45],[0,4.25],[1.8,4.25]].forEach(([x,z])=>box(x-.04,x+.04,.14,.84,z-.04,z+.04,m.dark,g,false));
    [[.4,3.05],[1.4,3.05],[.4,4.65],[1.4,4.65]].forEach(([x,z],i)=>{box(x-.2,x+.2,.55,.6,z-.2,z+.2,m.yolk,g,false);box(x-.2,x+.2,.6,1,i<2?z-.2:z+.16,i<2?z-.16:z+.2,m.yolk,g,false);box(x-.03,x+.03,.14,.55,z-.03,z+.03,m.dark,g,false)});
    man(-.7,2.75,1.7,g).position.y=.14});
  const bulbs=[];
  roof.push(G(.84,6,g=>{
    box(-W-.25,-1.2,H,H+.36,0,Z+.55,m.zinc,g);box(1.2,W+.25,H,H+.36,0,Z+.55,m.zinc,g);box(-1.2,1.2,H,H+.36,0,1.1,m.zinc,g);box(-1.2,1.2,H,H+.36,2.9,Z+.55,m.zinc,g);
    box(-1.2,1.2,H+.4,H+.46,1.1,2.9,m.glass,g,false);[[-1.28,-1.2],[1.2,1.28]].forEach(([a,b])=>box(a,b,H+.36,H+.5,1.02,2.98,m.yolk,g,false));box(-1.2,1.2,H+.36,H+.5,1.02,1.1,m.yolk,g,false);box(-1.2,1.2,H+.36,H+.5,2.9,2.98,m.yolk,g,false);
    for(let x=-W;x<=W;x+=.55)if(Math.abs(x)>1.3)box(x-.015,x+.015,H+.36,H+.42,0,Z+.55,m.zinc,g,false);
    [.4,1.4].forEach(x=>{box(x-.008,x+.008,2.05,H,3.84,3.86,m.dark,g,false);const b=new T.Mesh(new T.SphereGeometry(.13,16,12),m.lamp);b.position.set(x,1.98,3.85);g.add(b);bulbs.push(b)})}));
  G(.95,5,g=>{ /* attic box */
    box(-1.25,1.25,5.75,6.0,-2.9,.35,m.zinc,g);box(-1.25,1.25,7.85,8.1,-4,.35,m.zinc,g);box(-1.25,-1.05,6,7.85,-3.6,.35,m.zinc,g);box(1.05,1.25,6,7.85,-3.6,.35,m.zinc,g);
    box(-1.05,1.05,6,6.08,.05,.3,m.yolk,g,false);box(-1.05,1.05,7.77,7.85,.05,.3,m.yolk,g,false);box(-1.05,-.97,6,7.85,.05,.3,m.yolk,g,false);box(.97,1.05,6,7.85,.05,.3,m.yolk,g,false);
    box(-1.05,1.05,6,7.85,-.1,-.04,m.pane,g,false)});

  /* the same extension as a drawing */
  const pos=[];ext.updateMatrixWorld(true);const v=new T.Vector3();
  ext.traverse(o=>{if(!o.isMesh||o.geometry.type!=='BoxGeometry'||o.material===m.glass)return;const p=new T.EdgesGeometry(o.geometry).attributes.position;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);pos.push(v.x,v.y,v.z)}});
  const wg=new T.BufferGeometry();wg.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  const wire=new T.LineSegments(wg,new T.LineBasicMaterial({color:'#e08a00',transparent:true}));S.add(wire);
  const ghost=new T.Mesh(new T.BoxGeometry(5.5,3.1,5.4),new T.MeshBasicMaterial({color:'#f5b31a',transparent:true,opacity:0,depthWrite:false}));ghost.position.set(0,1.6,2.72);S.add(ghost);

  /* light */
  const hemi=new T.HemisphereLight('#eaf3fa','#d8d2c6',1.5);S.add(hemi);
  const sun=new T.DirectionalLight('#fff',3);sun.castShadow=true;sun.shadow.mapSize.set(small?1536:2560,small?1536:2560);
  Object.assign(sun.shadow.camera,{left:-20,right:20,top:18,bottom:-18,near:5,far:90});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;S.add(sun,sun.target);
  const inside=[[.9,2.1,3.6],[-1,2.3,1.6]].map(([x,y,z])=>{const l=new T.PointLight('#ffb35c',0,8.5,1.8);l.position.set(x,y,z);S.add(l);return l});
  const cNoon=new T.Color('#fff6e8'),cLow=new T.Color('#ff9d4d'),cMoon=new T.Color('#8fb0d8'),hDay=new T.Color('#eaf3fa'),hNight=new T.Color('#54708c');

  /* camera path, one stop per stage */
  const wide=[ // [x,y,z, tx,ty,tz]
    [16,13,43.5,-2.2,8.7,0],[-13,10,31,-3,3.2,0],[15,13.5,30,-4,2.9,1.5],[-15,12,28,-3.6,3.6,1.5],[7,18.5,25,-3.6,3,2],[8,6.6,28,-4.2,3.1,1]];
  const tall=[[13,14,59,-.1,5,0],[-13,14,44,0,-.6,1],[13,15,36,0,-1.6,1.5],[-13,14,36,0,-1.4,1.5],[6,22,34,0,-.4,2],[7,9,37,0,-.4,1.5]];
  const a=new T.Vector3(),b=new T.Vector3(),at=new T.Vector3();let W0=0,H0=0;
  function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||w===W0&&h===H0)return;W0=w;H0=h;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}

  /* s: scroll stage 0..5, hour: 6..22, px/py: pointer, intro 0..1 */
  function draw({s,hour,px=0,py=0,intro=1}){
    resize();
    const path=cam.aspect<1?tall:wide,i=Math.min(4,Math.floor(s)),t=seg(s-i,.12,.88),A=path[i],B=path[i+1];
    a.set(A[0],A[1],A[2]).lerp(b.set(B[0],B[1],B[2]),t);at.set(A[3],A[4],A[5]).lerp(b.set(B[3],B[4],B[5]),t);
    const fit=cam.aspect>=1?clamp(1.62/cam.aspect,.92,1.35):clamp(.5/cam.aspect,.85,1.2);
    a.sub(at);const an=px*.16+(1-intro)*.7;a.applyAxisAngle(T.Object3D.DEFAULT_UP,an);a.y+=py*1.6+(1-intro)*7;a.multiplyScalar(fit).add(at);
    cam.position.copy(a);cam.lookAt(at);
    /* pieces */
    const build=s<1.8?1-seg(s,.15,.95):clamp((s-2.15)/1.05);
    parts.forEach(({o,ord,drop})=>{const e=clamp((build*1.32-ord)/.32),k=1-Math.pow(1-e,3);const g=intro<1?clamp((intro*1.5-ord*.5)):1,q=Math.min(k,1-Math.pow(1-g,3));
      o.visible=q>.004;o.position.y=(1-q)*drop;const sc=.55+.45*q;o.scale.set(sc,q<.02?.02:sc,sc)});
    const lift=seg(s,3.35,3.9)*(1-seg(s,4.25,4.7));roof[0].position.y+=lift*4.6;
    /* drawing */
    const w=seg(s,1.1,1.8)*(1-seg(s,2.75,3.1));wire.visible=w>.01;wg.setDrawRange(0,Math.floor(pos.length/3*seg(s,1.1,1.9)/2)*2);wire.material.opacity=1-seg(s,2.75,3.1);
    ghost.visible=wire.visible;ghost.material.opacity=.13*w;
    /* sun: rises left, sets right, over the garden side */
    const d=clamp((hour-5.5)/15.2),az=mix(-1.45,1.45,d),el=Math.max(.07,Math.sin(d*Math.PI)*.95),low=1-clamp((el-.1)/.5),night=seg(hour,19.4,20.9);
    sun.position.set(Math.sin(az)*40*Math.cos(el),Math.sin(el)*40,Math.cos(az)*32*Math.cos(el)+6);
    sun.color.copy(cNoon).lerp(cLow,low*.85).lerp(cMoon,night);sun.intensity=mix(mix(4,3.7,low),.5,night);
    hemi.color.copy(hDay).lerp(hNight,night);hemi.intensity=mix(mix(1.15,.85,low),.6,night);
    gnd.material.opacity=mix(.24,.34,night);
    const on=night*(build>.9?1:0);inside.forEach(l=>l.intensity=on*12);m.pane.emissiveIntensity=night*.95;m.lamp.emissiveIntensity=.2+on*3.2;
    edgeMat.opacity=mix(.3,.16,night);
    R.render(S,cam);
  }
  let q=R.getPixelRatio();
  const lighter=()=>{if(q<=.8)return;q=Math.max(.8,q*.75);R.setPixelRatio(q);W0=0};
  return {draw,lighter};
}
