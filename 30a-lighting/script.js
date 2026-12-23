(() => {
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const wide=matchMedia('(min-width:900px)');

/* ---------- WebGL helper: photo-based light effects ---------- */
function gl(canvas,srcs,frag,uni){
  const g=canvas.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:false});
  if(!g)return Promise.reject();
  const mk=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o};
  const p=g.createProgram();
  g.attachShader(p,mk(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;uniform vec2 S,O;void main(){vec2 q=a*.5+.5;q.y=1.-q.y;v=q*S+O;gl_Position=vec4(a,0,1);}'));
  g.attachShader(p,mk(g.FRAGMENT_SHADER,'precision highp float;varying vec2 v;'+frag));
  g.linkProgram(p);g.useProgram(p);
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
  const a=g.getAttribLocation(p,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
  const L=n=>g.getUniformLocation(p,n);
  return Promise.all(srcs.map(s=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=s}))).then(im=>{
    im.forEach((m,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,m);
      for(const[k,x]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,x);
      g.uniform1i(L('t'+i),i)});
    const r=im[0].width/im[0].height,loc={};let see=false,raf=0;
    const size=()=>{const d=Math.min(devicePixelRatio||1,1.5),w=canvas.clientWidth,h=canvas.clientHeight;if(!w)return;canvas.width=w*d;canvas.height=h*d;g.viewport(0,0,canvas.width,canvas.height);
      const c=w/h,[px,py]=(getComputedStyle(canvas.previousElementSibling).objectPosition||'50% 50%').split(' ').map(x=>parseFloat(x)/100);let sx=1,sy=1;if(c>r)sy=r/c;else sx=c/r;
      g.uniform2f(L('S'),sx,sy);g.uniform2f(L('O'),(1-sx)*px,(1-sy)*(py??.5))};
    const draw=()=>{const u=uni(performance.now()/1000);for(const k in u){loc[k]??=L(k);const x=u[k];x.length?g.uniform3fv(loc[k],x):g.uniform1f(loc[k],x)}g.drawArrays(g.TRIANGLES,0,3);return u.live};
    const loop=()=>{raf=0;if(see&&draw())raf=requestAnimationFrame(loop)};
    const kick=()=>{if(!raf&&see)raf=requestAnimationFrame(loop)};
    new ResizeObserver(()=>{size();kick()}).observe(canvas);
    new IntersectionObserver(e=>{see=e[0].isIntersecting;kick()}).observe(canvas);
    size();return kick;
  });
}

/* ---------- Hero: the real photo, with its lights coming on ---------- */
const hs=$('#heroScene'),rb=$('#replay');let heroOn=true,h0=0,hFrom=0,hk=null;
const heroP=n=>{const k=Math.min(1,(n-h0)/(heroOn?3.2:1.1));return heroOn?hFrom+(1-hFrom)*k:hFrom*(1-k)};
const hc=document.createElement('canvas');
const setHero=on=>{const n=performance.now()/1000;hFrom=hk?heroP(n):0;h0=n;heroOn=on;hs.classList.toggle('off',!on);rb.textContent=on?'Switch the lights off':'Switch the lights on';hk&&hk()};
rb.onclick=()=>setHero(!heroOn);
if(calm)hs.classList.add('fb');
else{hs.append(hc);
  gl(hc,['images/wrapped-palms-lit-entry.webp'],`uniform sampler2D t0;uniform float p,n;
  float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
  void main(){vec3 c=texture2D(t0,v).rgb;float l=max(c.r,max(c.g,c.b));
  vec3 off=min(c,vec3(.45));off=pow(off,vec3(1.35))*vec3(.36,.42,.55)*.95;
  float d=distance(v*vec2(1.92,1.),vec2(.96,.72));
  float k=smoothstep(0.,.22,p*1.75-d-h(floor(v*vec2(48.,25.)))*.28);
  vec2 e=vec2(1.,1.92)*.0042;vec3 s=texture2D(t0,v+vec2(e.x,0.)).rgb+texture2D(t0,v-vec2(e.x,0.)).rgb+texture2D(t0,v+vec2(0.,e.y)).rgb+texture2D(t0,v-vec2(0.,e.y)).rgb;
  float pk=smoothstep(.1,.4,l-dot(s,vec3(.0833)))*smoothstep(.6,.9,l);
  float tw=.5+.5*sin(n*2.6+v.x*170.+sin(v.y*210.)*3.);
  vec3 on=c*(1.-.6*pk*tw);
  gl_FragColor=vec4(mix(off,on,k),1.);}`,n=>({p:heroP(n),n,live:heroOn||heroP(n)>0}))
  .then(k=>{hk=k;hFrom=0;h0=performance.now()/1000;heroOn=true;k()}).catch(()=>{hc.remove();hs.classList.add('fb')});
}

/* ---------- Day / night slider + light colors ---------- */
const cmp=$('#cmp'),range=$('#range');
let touched=false;const setX=x=>{cmp.style.setProperty('--x',x+'%');$('.tag.l',cmp).style.opacity=x>14?1:0;$('.tag.r',cmp).style.opacity=x<86?1:0};
range.oninput=()=>{touched=true;setX(+range.value)};
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();if(calm)return;const s=performance.now();
  const f=n=>{if(touched)return;const k=Math.min(1,(n-s)/2600),z=k*k*(3-2*k),x=100-66*z;range.value=x;setX(x);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)},{threshold:.45}).observe(cmp);

const S=[['Warm white','#ffb45e','#ffb45e','#ffcf87'],['Gulf water','#2fe0d0','#e8fbff','#7fe9dd'],['Fourth of July','#ff2f3d','#4b7bff','#ff9aa0'],['Game day','#ff7a1a','#3f6bff','#ffb27a'],['Halloween','#ff6a00','#9a35ff','#ffab66'],['Christmas','#ff2b2b','#22d45c','#ffa09a']];
const M=['Steady','Twinkle','Chase'];let sc=0,mode=0,hk2=null;
const rgb=h=>[1,3,5].map(i=>(parseInt(h.substr(i,2),16)/255)**2.2);
let ca=rgb(S[0][1]),cb=rgb(S[0][2]);
const bulbs=$('#string');const nB=48;for(let i=0;i<nB;i++)bulbs.append(document.createElement('i'));
const group=(el,list,html,fn)=>{list.forEach((x,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML=html(x);b.setAttribute('aria-pressed',i==0);b.onclick=()=>{$$('button',el).forEach(o=>o.setAttribute('aria-pressed',o==b));fn(i)};el.append(b)})};
const showNight=()=>{if(+range.value>45){touched=true;range.value=24;setX(24)}};
group($('#scenes'),S,x=>`<i style="--a:${x[1]};--b:${x[2]}"></i>${x[0]}`,i=>{sc=i;ca=rgb(S[i][1]);cb=rgb(S[i][2]);document.documentElement.style.setProperty('--glow',S[i][3]);$$('i',bulbs).forEach((b,j)=>i?b.style.setProperty('--c',S[i][1+(j>>0)%2]):b.style.removeProperty('--c'));showNight();hk2&&hk2()});
group($('#modes'),M,x=>x,i=>{mode=i;showNight();hk2&&hk2()});
const hv=$('#house');
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();
  gl(hv,['images/pool-dark.webp','images/pool-lights.webp'],`uniform sampler2D t0,t1;uniform vec3 a,b;uniform float m,n;
  vec3 un(vec3 c){c=pow(c,vec3(2.2));return c/(1.45-.62*c);}
  void main(){vec3 d=un(texture2D(t0,v).rgb);vec2 l=texture2D(t1,v).rg;l=pow(l,vec2(2.2));l=l/(1.-.62*min(l,vec2(1.)));
  float x=v.x*46.;vec2 g=vec2(1.);
  if(m>.5&&m<1.5)g=.35+.65*vec2(.5+.5*sin(n*2.3+x*1.7),.5+.5*sin(n*2.9+x*2.3+2.));
  if(m>1.5)g=.12+.88*vec2(smoothstep(.2,.8,.5+.5*sin(x*.55-n*4.)),smoothstep(.2,.8,.5+.5*sin(x*.55-n*4.+3.14)));
  vec3 r=d+a*l.x*g.x*1.25+b*l.y*g.y*1.25;
  r+=vec3(.25)*pow(max(l.x*g.x,l.y*g.y),3.)*.6;
  r=r*1.45/(1.+r*.62);gl_FragColor=vec4(pow(clamp(r,0.,1.),vec3(1./2.2)),1.);}`,
  n=>({a:ca,b:cb,m:mode,n,live:mode>0&&!calm}))
  .then(k=>{hk2=k;k();requestAnimationFrame(()=>hv.classList.add('on'))}).catch(()=>hv.remove());
},{rootMargin:'600px'}).observe(cmp);

/* ---------- Services: photo follows the text ---------- */
const arts=$$('.items article'),shots=$$('.shots img');
const pick=i=>{arts.forEach((a,j)=>a.classList.toggle('on',i==j));shots.forEach((a,j)=>a.classList.toggle('on',i==j))};
arts.forEach((a,i)=>{a.onpointerenter=()=>wide.matches&&pick(i);a.onfocusin=()=>pick(i);new IntersectionObserver(e=>e[0].isIntersecting&&wide.matches&&pick(i),{rootMargin:'-46% 0px -46%'}).observe(a)});

/* ---------- Gallery drive-past, header, progress bulbs ---------- */
const drive=$('#projects'),track=$('#track');let run=0;
const measure=()=>{if(wide.matches&&!calm){run=track.scrollWidth-innerWidth;drive.style.setProperty('--dh',innerHeight+run+'px')}else{run=0;drive.style.setProperty('--dh','auto')}onS()};
let q=0;const onS=()=>{q||=requestAnimationFrame(()=>{q=0;$('#top').classList.toggle('solid',scrollY>60);
  const k=scrollY/(document.documentElement.scrollHeight-innerHeight||1),b=bulbs.children;for(let i=0;i<nB;i++)b[i].classList.toggle('on',i/nB<=k);
  if(run){const y=Math.min(1,Math.max(0,-drive.getBoundingClientRect().top/run));track.style.transform=`translate3d(${-y*run}px,0,0)`}})};
if(calm)track.style.cssText='width:auto;overflow-x:auto';
track.addEventListener('focusin',e=>{if(run&&e.target!=track)scrollTo({top:drive.offsetTop+run})});
addEventListener('scroll',onS,{passive:true});addEventListener('resize',measure);addEventListener('load',measure);measure();

/* ---------- My list: side cart with pairings ---------- */
const I={
 roofline:['Permanent roofline lights','Up all year, any color','white-farmhouse-roofline-lights',['palms','path','christmas']],
 landscape:['Landscape lighting','Trees, beds and paths','palm-tree-lighting-path',['roofline','entry','path']],
 christmas:['Christmas lights','Hung, taken down and stored','cottage-porch-lights',['roofline','trees','entry']],
 commercial:['Commercial lighting','Shops, restaurants, condos','restaurant-commercial-lighting',['roofline','path','trees']],
 palms:['Palm lighting','Uplights or wrapped trunks','wrapped-palms-lit-entry',['path','beds','roofline']],
 path:['Path and driveway lights','See where you\'re walking','landscape-lighting-garden-path',['beds','entry','roofline']],
 entry:['Front entry lighting','The first thing guests see','gable-lights-and-wreath',['path','roofline','palms']],
 beds:['Garden bed lights','A soft edge around planting','landscape-lighting-garden-path',['path','palms','trees']],
 trees:['Wrapped trees','Lit from trunk to tip','wrapped-trees-driveway',['beds','roofline','path']]};
const cart=$('#cart');let list=[];try{list=JSON.parse(sessionStorage.bn30a||'[]').filter(k=>I[k])}catch{}
const li=(k,b)=>`<li><img src="images/${I[k][2]}.webp" alt=""><div><b>${I[k][0]}</b><small>${I[k][1]}</small></div>${b}</li>`;
const render=()=>{try{sessionStorage.bn30a=JSON.stringify(list)}catch{}
  $$('[data-count]').forEach(e=>e.textContent=list.length);$('#empty').hidden=list.length>0;
  $('#items').innerHTML=list.map(k=>li(k,`<button type="button" data-rm="${k}" aria-label="Remove ${I[k][0]}">Remove</button>`)).join('');
  const up=[...new Set([...list].reverse().flatMap(k=>I[k][3]).concat('roofline','landscape','path'))].filter(k=>!list.includes(k)).slice(0,3);
  $('#ups').hidden=!up.length;$('#ups h3').textContent=list.length?'Goes well with this':'Good places to start';$('#upl').innerHTML=up.map(k=>li(k,`<button type="button" data-up="${k}" aria-label="Add ${I[k][0]}">Add</button>`)).join('');
  $$('[data-add]').forEach(b=>{const on=list.includes(b.dataset.add);b.classList.toggle('in',on);b.textContent=on?'On your list':'Add to my list'});
  $$('[data-spot]').forEach(b=>{const on=list.includes(b.dataset.spot);b.classList.toggle('in',on);b.setAttribute('aria-pressed',on)});
  $('#tapmsg').textContent=list.length?`On your list: ${list.map(k=>I[k][0].toLowerCase()).join(', ')}.`:'Nothing on your list yet.';
  const p=$('#picked');p.hidden=!list.length;p.textContent='Quoting: '+list.map(k=>I[k][0]).join(', ')};
const add=k=>{list.includes(k)||list.push(k);render()},rm=k=>{list=list.filter(x=>x!=k);render()},open=()=>cart.open||cart.showModal();
[['Roofline','roofline',66,20,''],['Wrapped trees','trees',72,38,'lft'],['Front entry','entry',59,48,'lft'],['Palms','palms',36,58,'lft'],['Garden beds','beds',74,80,''],['Path','path',41,86,'']].forEach(([t,k,x,y,c])=>{const b=document.createElement('button');b.type='button';b.dataset.spot=k;b.className=c;b.style.cssText=`left:${x}%;top:${y}%`;b.textContent=t;b.onclick=()=>list.includes(k)?rm(k):add(k);$('#spots').append(b)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-add],[data-up],[data-rm],[data-open],[data-close]');if(e.target==cart)return cart.close();if(!b)return;const d=b.dataset;
  if(d.add){add(d.add);open()}else if(d.up){add(d.up);$('.cscroll').scrollTo({top:0,behavior:'smooth'});$('.chead button').focus({preventScroll:true})}else if(d.rm){rm(d.rm);$('.chead button').focus()}else if('open'in d)open();else cart.close()});
render();

/* ---------- Towns + form ---------- */
const T=['Santa Rosa Beach','Seaside','Miramar Beach','Destin','Fort Walton Beach','Niceville','Crestview','DeFuniak Springs'],sel=$('#town');
T.forEach(t=>{sel.add(new Option(t));const l=document.createElement('li'),a=document.createElement('a');a.href='#quote';a.textContent=t;a.onclick=()=>{sel.value=t;$$('#towns a').forEach(x=>x.classList.toggle('lit',x==a))};l.append(a);$('#towns').append(l)});
sel.add(new Option('Somewhere else nearby','other'));
$$('[data-town]').forEach(a=>a.onclick=()=>{sel.value=a.dataset.town;$$('#towns a').forEach(x=>x.classList.toggle('lit',x.textContent==sel.value))});

/* Footer name lights up letter by letter */
const mark=$('#mark');mark.innerHTML=[...'Bright Nights'].map((c,i)=>`<span style="--i:${i}">${c}</span>`).join('');
new IntersectionObserver(e=>mark.classList.toggle('on',e[0].isIntersecting),{threshold:.35}).observe(mark);
$('#form').onsubmit=e=>{e.preventDefault();const bad=$$('[required]',e.target).filter(f=>{const b=!f.value.trim()||!f.checkValidity();f.setAttribute('aria-invalid',b);return b});
  if(bad.length){$('#err').textContent='Please check the highlighted boxes so we can reach you.';bad[0].focus();return}
  e.target.hidden=true;const d=$('#done');d.hidden=false;d.focus()};
})();
