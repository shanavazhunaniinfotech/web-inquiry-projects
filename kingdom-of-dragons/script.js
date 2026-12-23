(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,small=()=>innerWidth<=860;
const store={get(k,d){try{return JSON.parse(localStorage.getItem('kod2-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('kod2-'+k,JSON.stringify(v))}catch{}}};

/* ---------- Edit house names, quotes, genres and art here ----------
   fx: horizontal focus, y0 to y1: how far the picture travels while you scroll */
const H={
 fire:{n:'Fire',d:'Ignar',c:'#ff7a66',q:'Show me the story that keeps you up at night.',t:'Bold, stubborn, burning to prove it.',g:'Action, battle manga and sports.',fx:.62,y:[.36,.5]},
 water:{n:'Water',d:'Maresh',c:'#62c1c9',q:'Come in slowly. The deep ones are worth the wait.',t:'Gentle on top, deep underneath.',g:'Romance, drama and family.',fx:.1,y:[.1,.42],rt:1},
 earth:{n:'Earth',d:'Garrund',c:'#c3c86a',q:'Sit down, traveler. Good stories take root slowly.',t:'Patient, loyal, impossible to move.',g:'Adventure, historical and slice of life.',fx:.33,y:[.5,.5],pan:.3},
 wind:{n:'Wind',d:'Sylvane',c:'#e6c9a0',q:'Quick, turn the page before it blows away.',t:'Restless, curious, gone by morning.',g:'Poetry, comedy and coming of age.',fx:.72,y:[.3,.62]},
 light:{n:'Light',d:'Solenne',c:'#f5b06a',q:'There you are. I left a light on for you.',t:'Warm, honest, first to forgive.',g:'Hopeful tales, all ages and faith.',fx:.4,y:[.16,.4]},
 dark:{n:'Darkness',d:'Umbrax',c:'#d5d9b8',q:'Do not be afraid. Only the endings bite.',t:'Quiet, watchful, kinder than it looks.',g:'Horror, mystery and thriller.',fx:.55,y:[.22,.62]},
 aether:{n:'Aether',d:'Ethrael',c:'#e8d46a',q:'I have read your story already. You will love it.',t:'Dreamer of worlds that do not exist yet.',g:'Fantasy, science fiction and epics.',fx:.2,y:[.55,1],my:1,rt:1}};
const K=Object.keys(H),art=h=>`art/${h}.webp`,sm=h=>`art/s/${h}.webp`;
const near=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('near');near.unobserve(e.target)}}),{rootMargin:'900px 0px'});$$('.houses,.shop,.blend,.join').forEach(s=>near.observe(s));

/* ---------- crests, drawn in the style of Japanese family crests ---------- */
const rot=(n,p,o=0)=>Array.from({length:n},(_,i)=>`<g transform="rotate(${o+i*360/n})">${p}</g>`).join('');
const star=(x,y,r)=>`<path d="M${x} ${y-r}Q${x+r*.12} ${y-r*.12} ${x+r} ${y}Q${x+r*.12} ${y+r*.12} ${x} ${y+r}Q${x-r*.12} ${y+r*.12} ${x-r} ${y}Q${x-r*.12} ${y-r*.12} ${x} ${y-r}z"/>`;
const pt=(k,r)=>{const a=k*2*Math.PI/7-Math.PI/2;return`${(Math.cos(a)*r).toFixed(1)} ${(Math.sin(a)*r).toFixed(1)}`};
const M={
 earth:rot(3,'<path d="M-17-11-6-35 0-26 5-31 17-11z"/><path d="M-3-29l3 5 2.500-3 3 9-5-4-4 5-4-3z" fill="var(--cut,#14120f)"/>')+'<circle r="5"/>',
 wind:'<g fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round">'+rot(3,'<path d="M0-3C13-9 17-26 4-33-9-38-18-25-10-18-4-14 2-20-2-25"/>')+'</g>',
 fire:rot(5,'<path d="M0-9C13-14 12-26 1-38 2-29-5-26-8-19-10-13-6-10 0-9z"/><path d="M1-14C6-17 5-22 2-27 1-22-4-20-3-16-2-14 0-13 1-14z" fill="var(--cut,#14120f)"/>')+'<circle r="5"/>',
 water:rot(3,'<path d="M-18-8C-17-28 1-39 17-31 6-32 1-24 5-19 8-15 15-17 14-22 20-11 9-5 0-6-7-7-13-5-18-8z"/>'),
 light:rot(16,'<path d="M-2.800-15-5-32A5 5 0 0 1 5-32L2.800-15z"/>')+'<circle r="10"/>',
 dark:'<path d="M12-35A37 37 0 1 0 35 12 29 29 0 1 1 12-35z"/>'+star(12,-11,17),
 aether:'<g fill="none" stroke="currentColor" stroke-width="3.400" stroke-linejoin="miter">'+`<path d="M${[0,3,6,2,5,1,4].map(k=>pt(k,35)).join('L')}z"/></g><circle r="5.500"/>`+Array.from({length:7},(_,k)=>`<circle r="2.600" cx="${pt(k+.5,33).split(' ')[0]}" cy="${pt(k+.5,33).split(' ')[1]}"/>`).join('')};
const em=h=>`<svg viewBox="-50 -50 100 100" fill="currentColor" aria-hidden="true"><circle r="46.500" fill="none" stroke="currentColor" stroke-width="4"/><circle r="41.500" fill="none" stroke="currentColor" stroke-width="1"/>${M[h]}</svg>`;
$$('[data-em]').forEach(e=>e.innerHTML=em(e.dataset.em));

/* ---------- small WebGL helper ---------- */
const VS='#version 300 es\nin vec2 p;out vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0,1);}';
const NOISE='float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}';
function GL(cv,fs){const g=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false});if(!g)return null;
 const pr=g.createProgram();for(const [t,s] of [[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,'#version 300 es\nprecision highp float;in vec2 v;out vec4 o;'+NOISE+fs]]){const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS)){console.warn(g.getShaderInfoLog(x));return null}g.attachShader(pr,x)}
 g.linkProgram(pr);g.useProgram(pr);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(pr,'p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
 const U={};return{g,u:(k,...a)=>{const q=U[k]??(U[k]=g.getUniformLocation(pr,k));g['uniform'+a.length+'f'](q,...a)},i:(k,a)=>g.uniform1i(g.getUniformLocation(pr,k),a),
 tex(img,pre){const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!pre);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,img);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);for(const w of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,w,g.CLAMP_TO_EDGE);return t},
 bind(n,t){g.activeTexture(g.TEXTURE0+n);g.bindTexture(g.TEXTURE_2D,t)},size(max=1.5){const d=Math.min(max,devicePixelRatio||1),w=Math.round(cv.clientWidth*d),h=Math.round(cv.clientHeight*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;g.viewport(0,0,w,h)}return[w,h]},draw(){g.drawArrays(g.TRIANGLES,0,3)}}}
const load=s=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=s});

/* only animate what is on screen */
const live=[],io=new IntersectionObserver(es=>es.forEach(e=>{const l=live.find(x=>x.el===e.target);if(l)l.on=e.isIntersecting}));
const add=(el,f)=>{live.push({el,f,on:false});io.observe(el)};
let last=0;const loop=ms=>{for(const l of live)if(l.on)l.f(still?2:ms/1000);last=ms;requestAnimationFrame(loop)};

/* ---------- hero: the print breathes, the mane glows, the pointer is a lantern ---------- */
let mx=0,my=0,sx=0,sy=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
(async()=>{try{const cv=$('#heroCv'),G=GL(cv,`uniform sampler2D a;uniform float t;uniform vec2 m;
 void main(){vec2 u=v;float w=.0065*(1.-smoothstep(.9,1.,abs(u.y-.5)*2.));
 u.x+=sin(u.y*6.5-t*1.05)*w+(n(u*5.+t*.35)-.5)*.006;u.y+=sin(u.x*5.5-t*.9)*w*.8;
 vec4 c=texture(a,u);if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)c=vec4(0);
 float mane=smoothstep(.16,.42,c.r-c.b);float fl=.5+.5*sin(u.y*16.-t*2.6+n(u*7.)*5.);
 c.rgb+=c.a*mane*vec3(.55,.2,.02)*fl*.55;
 float d=length((v-m)*vec2(.87,1.));c.rgb+=c.a*smoothstep(.34,0.,d)*c.rgb*.75;
 vec2 e=(v-vec2(.545,.555))*vec2(.87,1.);c.rgb+=c.a*vec3(.25,.75,.85)*smoothstep(.045,0.,length(e))*(.35+.3*sin(t*1.7));
 c.rgb*=mix(.82,1.12,smoothstep(1.,.1,v.y));o=c;}`);if(!G)return;
 const T=G.tex(await load('art/dragon.webp'),true);G.bind(0,T);G.i('a',0);let first=1;
 add(cv,t=>{sx+=(mx-sx)*.06;sy+=(my-sy)*.06;const b=$('#beast');if(!still){b.style.setProperty('--px',(-sx*34).toFixed(1)+'px');b.style.setProperty('--py',(-sy*26+(small()?0:scrollY*.12)).toFixed(1)+'px')}
  G.size(1.5);const r=cv.getBoundingClientRect();G.u('t',t);G.u('m',((sx+.5)*innerWidth-r.left)/r.width,((sy+.5)*innerHeight-r.top)/r.height);G.draw();if(first){first=0;b.classList.add('gl')}})}catch(e){console.warn(e)}})();
/* sparks */
{const cv=$('#embers'),g=cv.getContext('2d'),P=Array.from({length:46},()=>({x:Math.random(),y:Math.random(),s:Math.random(),r:Math.random()*6}));
if(!still)add(cv,t=>{const w=cv.clientWidth,h=cv.clientHeight;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}g.clearRect(0,0,w,h);for(const p of P){const y=(((p.y-t*(.02+p.s*.05))%1)+1)%1,x=p.x+Math.sin(t*.7+p.r)*.02+(1-y)*.05;g.globalAlpha=Math.min(1,y*3)*(.45+.55*Math.sin(t*4+p.r*9)**2);g.fillStyle=p.s>.5?'#ffd9a0':'#ff9d5c';g.save();g.translate(x*w,y*h);g.rotate(p.r+t*(p.s-.5)*2);const q=1.5+p.s*3.500;g.fillRect(-q,-q*.35,q*2,q*.7);g.restore()}})}

/* ---------- seven houses: scroll dissolves one masterpiece into the next ---------- */
let hi=-1;const sec=$('#houses');
$('#rail').innerHTML=K.map(h=>`<button data-h="${h}" style="--c:${H[h].c}" aria-label="House of ${H[h].n}" title="${H[h].n}">${em(h)}</button>`).join('');
const pos=()=>{const r=sec.getBoundingClientRect();return clamp(-r.top/(r.height-innerHeight))*6.999};
function slab(i){if(i===hi)return;hi=i;const h=K[i],o=H[h];$('#slab').style.setProperty('--c',o.c);$('#slab').classList.toggle('rt',!!o.rt);$('#slab').innerHTML=`<div class="in"><div class="em">${em(h)}</div><h2>House of ${o.n}</h2><p class="q">“${o.q}”</p><p><b>${o.d}.</b> ${o.t}<br>Keeps ${o.g[0].toLowerCase()+o.g.slice(1)}</p><a class="btn bone" href="#shop" data-shelf="${h}">See the ${o.n} shelf</a></div>`;
 $$('#rail button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));$('#fall').style.backgroundImage=`url(${art(h)})`}
slab(0);
function goHouse(i){const r=sec.getBoundingClientRect();scrollTo({top:scrollY+r.top+(r.height-innerHeight)*(i+.25)/6.999,behavior:still?'auto':'smooth'})}
$('#rail').onclick=e=>{const b=e.target.closest('button');if(b)goHouse(K.indexOf(b.dataset.h))};
addEventListener('scroll',()=>{const f=pos();slab(Math.min(6,Math.floor(f)+(f%1>.8&&f<6?1:0)));$('#top').classList.toggle('solid',scrollY>innerHeight*.75);
 const t=$('#test').getBoundingClientRect(),j=$('#join').getBoundingClientRect(),s=sec.getBoundingClientRect();$('#stick').classList.toggle('show',t.bottom<0&&j.top>innerHeight&&s.bottom<0)},{passive:true});
const boot=new IntersectionObserver(async es=>{if(!es[0].isIntersecting)return;boot.disconnect();try{const cv=$('#houseCv'),G=GL(cv,`uniform sampler2D a,b;uniform float p,t,ia,ib,za,zb;uniform vec2 fa,fb,r;uniform vec3 c;
 vec2 cov(vec2 u,float i,vec2 f,float z){float s=r.x/r.y;vec2 k=s>i?vec2(1.,i/s):vec2(s/i,1.);k/=z;return f*(1.-k)+u*k;}
 void main(){vec2 q=v+(vec2(fbm(v*3.+t*.08),fbm(v*3.+9.-t*.07))-.5)*.012;float s=r.x/r.y;
 float f=fbm(v*vec2(s,1.)*3.2)*.72+fbm(v*vec2(s,1.)*14.)*.2+v.y*.12;float e=p*1.25-.12;float k=smoothstep(e+.02,e-.02,f);float band=smoothstep(e+.17,e+.02,f)*(1.-k)*step(.001,p);
 vec2 push=vec2(0.,band*.05);vec3 A=texture(a,cov(q-push,ia,fa,za)).rgb,B=texture(b,cov(q+push*.3,ib,fb,zb)).rgb;
 A=mix(A,vec3(.05,.04,.035),band*.96);A+=c*smoothstep(.028,0.,abs(f-e-.012))*step(.001,p)*.9;
 vec3 x=mix(A,B,k);x*=1.-.28*pow(length(v-.5)*1.25,3.);x+=(h(v*r+t)-.5)*.035;o=vec4(x,1);}`);if(!G)return;G.i('a',0);G.i('b',1);
 const T={},want=i=>{if(i<0||i>6||T[i])return;T[i]={};load(art(K[i])).then(m=>{T[i]={t:G.tex(m),r:m.width/m.height}})};want(0);want(1);
 add(cv,t=>{const f=pos(),i=Math.floor(f),u=f-i;want(i);want(i+1);want(i-1);const j=Math.min(6,i+1),X=T[i],Y=T[j]?.t?T[j]:X;if(!X?.t){cv.style.opacity=0;return}cv.style.opacity=1;
  const [w,h]=G.size(small()?1.25:1),q=clamp((u-.6)/.4),p=j===i?0:q*q*(3-2*q),F=(k,l)=>{const o=H[K[k]],s=clamp(l);return[o.fx+(o.pan||0)*s,small()?o.my??(o.y[0]+o.y[1])/2:o.y[0]+(o.y[1]-o.y[0])*s]};
  G.bind(0,X.t);G.bind(1,Y.t);G.u('p',p);G.u('t',t);G.u('ia',X.r);G.u('ib',Y.r);G.u('r',w,h);G.u('fa',...F(i,u));G.u('fb',...F(j,u-1));G.u('za',1.02+u*.08);G.u('zb',1.02);const c=parseInt(H[K[j]].c.slice(1),16);G.u('c',(c>>16)/255,(c>>8&255)/255,(c&255)/255);G.draw()})}catch(e){console.warn(e)}},{rootMargin:'100% 0px'});boot.observe(sec);

/* ---------- products: edit titles, prices and covers here ----------
   l: cover layout, z/p: size and position of the art, f: cover color */
const PR=[
 {id:'ashes',n:'Ashes of the Ninth Gate',s:'Manga, volume 1',p:14,h:'fire',t:'Books',l:'a',i:'fire',z:'165%',o:'78% 47%',f:'#1d1a16',e:1,x:'A gatekeeper who cannot burn. A city that already has. The first volume of our opening series, from the House of Fire.'},
 {id:'tide',n:'Letters to the Tide',s:'Graphic novel',p:22,h:'water',t:'Books',l:'b',i:'water',z:'390%',o:'1% 2%',f:'#123f4c',bg:'#8fc3c4'},
 {id:'lantern',n:'The Hollow Lantern',s:'Manhwa, season 1',p:18,h:'dark',t:'Books',l:'d',f:'#d9a53a',tc:'#14120f',e:1,bg:'#2b2823'},
 {id:'set',n:'House starter set',s:'Two books and an enamel pin',p:39,h:'fire',t:'Goods',v:'set',bg:'#e4a13a'},
 {id:'wander',n:'Wander, Softly',s:'Poetry collection',p:16,h:'wind',t:'Books',l:'c',i:'wind',z:'330%',o:'79% 66%',f:'#efe6d3',tc:'#14120f',bg:'#a9947c'},
 {id:'print',n:'The Sea Dragon',s:'Art print, 18 x 12 in',p:28,h:'water',t:'Goods',v:'frame',bg:'#cfd8cf'},
 {id:'morning',n:'The Long Way to Morning',s:'Novel',p:17,h:'light',t:'Books',l:'b',i:'light',z:'190%',o:'20% 22%',f:'#a8341f',bg:'#4d5b66'},
 {id:'pin',n:'House of Light pin',s:'Hard enamel, gold finish',p:12,h:'light',t:'Goods',v:'pin',bg:'#c4301c'},
 {id:'mountain',n:'What the Mountain Kept',s:'Comic, issue 1',p:8,h:'earth',t:'Books',l:'c',i:'earth',z:'520%',o:'27% 38%',f:'#4c5622',bg:'#c9c49a'},
 {id:'seven',n:'Seven Names for Heaven',s:'Novel',p:18,h:'aether',t:'Books',l:'b',i:'aether',z:'215%',o:'4% 96%',f:'#14120f',bg:'#7c8a4a'},
 {id:'deck',n:'The Seven, card deck',s:'Seven art cards in a box',p:20,h:'aether',t:'Goods',v:'deck',bg:'#20383a'}];
const by=id=>PR.find(p=>p.id===id),$m=n=>'$'+n.toFixed(2);
const cov=p=>`<div class="cv ${p.l}" style="--f:${p.f};--z:${p.z||'cover'};--p:${p.o||'50%'};--t:${p.tc||'#fff'};${p.i?`--i:url(${sm(p.i)})`:''}"><b>${p.n}</b><small>Kingdom of Dragons</small>${p.e?`<em>${p.e}</em>`:''}</div>`;
const bk=p=>`<div class="bk"><div>${cov(p)}</div></div>`,pin=h=>`<div class="pin" style="--cut:#d9b454">${em(h)}</div>`;
const pic=p=>p.v==='set'?`<div class="set">${bk(by('ashes'))}${bk(by('lantern'))}${pin('fire')}</div>`:p.v==='frame'?`<div class="frame" style="background-image:url(${sm('water')})"></div>`:p.v==='pin'?pin(p.h):p.v==='deck'?`<div class="deck">${['wind','light','fire','aether'].map((h,n)=>`<i style="--n:${n};background-image:url(${sm(h)});background-position:50% ${h==='aether'?22:40}%"></i>`).join('')}</div>`:bk(p);
const thumb=p=>`<div class="th" style="--s:${p.bg||'#c4301c'}">${p.l?cov(p):pic(p)}</div>`;
let filt='All';
function shop(){const o=['All','Books','Goods',...K.map(h=>H[h].n)];$('#filters').innerHTML=o.map(x=>`<button aria-pressed="${x===filt}">${x}</button>`).join('');
 $('#goods').innerHTML=PR.filter(p=>filt==='All'||p.t===filt||H[p.h].n===filt).map(p=>{const btn=`<button class="buy" data-add="${p.id}" aria-label="Add ${p.n} to cart, ${$m(p.p)}"><span>Add to cart</span><span>${$m(p.p)}</span></button>`;return p.id==='ashes'?`<article class="good big"><div class="pic">${pic(p)}</div><div class="txt"><h3>${p.n}</h3><p>${p.x}</p>${btn.replace('"buy"','"buy" style="width:100%"')}</div></article>`:`<article class="good" style="--s:${p.bg}"><div class="pic">${pic(p)}</div><h3>${p.n}</h3><p>${p.s}</p>${btn}</article>`}).join('')+(filt==='All'?`<div class="lead2"><div class="ems" aria-hidden="true">${K.map(em).join('')}</div><h3>Not sure where to start?</h3><p>Five questions, and your dragon picks the first book for you.</p><a class="btn bone" href="#test">Take the character test</a></div>`:'')}
$('#filters').onclick=e=>{const b=e.target.closest('button');if(b){filt=b.textContent;shop();$$('#filters button').find(x=>x.textContent===filt).focus()}};shop();
{const p=by('ashes');$('#now').innerHTML=`${cov(p)}<p>Out now</p><h2>${p.n}</h2><button data-add="ashes">Add to cart, ${$m(p.p)}</button>`}

/* ---------- character test ---------- */
const crop={fire:['190%','75% 48%'],water:['420%','2% 3%'],earth:['620%','31% 40%'],wind:['400%','78% 62%'],light:['240%','30% 18%'],dark:['230%','52% 74%'],aether:['260%','4% 92%'],sea:['330%','60% 92%'],claw:['330%','8% 32%'],goddess:['300%','78% 26%'],leaf:['520%','74% 70%'],storm:['320%','2% 95%']};
const from={sea:'water',claw:'dark',goddess:'aether',leaf:'earth',storm:'wind'};
const Q=[
 ['You find a door in the forest that was not there yesterday.',[['Kick it open',{fire:3,wind:1},'fire'],['Knock, and wait',{earth:3,light:1},'leaf'],['Study the markings first',{aether:3,dark:1},'dark'],['Put an ear to the wood and listen',{water:2,dark:2},'storm']]],
 ['Your best friend is in trouble. You are the one who...',[['Gets there first',{wind:3,fire:1},'wind'],['Stays all night',{water:3,earth:2},'goddess'],['Tells them the hard truth',{light:3,fire:1},'light'],['Quietly deals with whoever caused it',{dark:3,earth:1},'claw']]],
 ['Pick a scene to live in for one chapter.',[['The final battle, everyone watching',{fire:3,light:1},'sea'],['A storm rolling in at midnight',{water:2,dark:2},'storm'],['The sky above an unfamiliar country',{wind:3,aether:1},'light'],['A garden where the plants are awake',{earth:3,aether:1},'earth']]],
 ['What scares you most?',[['Being forgotten',{light:2,aether:2},'aether'],['Standing still',{wind:3,fire:1},'wind'],['Losing the people I love',{water:3,earth:1},'water'],['Nothing. I scare it back',{dark:3,fire:1},'dark']]],
 ['The last page. How does your story end?',[['With a promise kept',{earth:3,light:1},'goddess'],['With a sunrise',{light:3,wind:1},'light'],['With one more fight ahead',{fire:3,dark:1},'fire'],['With a door to another world',{aether:3,wind:1},'aether']]]];
let step=-1,score={},mine=store.get('house',null);if(!H[mine])mine=null;
function quiz(f){const q=$('#quiz');
 if(step<0)q.innerHTML=`<div class="t0"><div><h2>Which dragon keeps your story?</h2><p>Five questions, about a minute. You leave with your house, the two others you carry in you, and the first book to read.</p><button class="btn red" data-go>Begin the character test</button></div><div class="wheel" aria-hidden="true"><div>${K.map((h,n)=>`<i style="--n:${n};--c:var(--b)">${em(h)}</i>`).join('')}</div><img src="art/dragon.webp" alt=""></div></div>`;
 else if(step<5){q.innerHTML=`<div class="bar" role="img" aria-label="Question ${step+1} of 5">${Q.map((_,i)=>`<i class="${i<=step?'on':''}"></i>`).join('')}</div><h2 class="ask" tabindex="-1">${Q[step][0]}</h2><div class="ans">${Q[step][1].map((a,i)=>`<button class="rise" style="animation-delay:${i*.07}s" data-a="${i}"><i style="background-image:url(${sm(from[a[2]]||a[2])});--z:${crop[a[2]][0]};--p:${crop[a[2]][1]}"></i><span>${a[0]}</span></button>`).join('')}</div>`}
 else{const s=K.map(h=>[h,score[h]||0]).sort((a,b)=>b[1]-a[1]).slice(0,3),tot=s.reduce((a,b)=>a+b[1],0),h=s[0][0],o=H[h],pc=s.map(x=>Math.floor(x[1]/tot*100));pc[0]+=100-pc.reduce((a,b)=>a+b);mine=h;store.set('house',h);renderCart();
  const b=PR.find(p=>p.h===h&&p.l),z=s.slice(1).filter(x=>x[1]).map(x=>H[x[0]].n);
  q.innerHTML=`<div class="res" style="--c:${o.c}"><div class="pic rise" style="background-image:url(${art(h)});background-position:${o.fx*100}% ${o.y[1]*100}%"><div>${em(h)}</div></div><div><h2 tabindex="-1">You belong to the House of ${o.n}</h2><p class="lead">${o.d} is your guide. ${o.t} That is your foundation, and you carry ${z.join(' and ')} with you too.</p><div class="bars">${s.map((x,i)=>x[1]?`<div style="--c:${H[x[0]].c}">${H[x[0]].n}<i><b style="width:${pc[i]}%"></b></i><span>${pc[i]}%</span></div>`:'').join('')}</div><div class="pick">${cov(b)}<div><p>Your first book</p><h3>${b.n}</h3><p>${b.s}, ${$m(b.p)}</p></div><button class="btn red" data-add="${b.id}">Add to cart</button></div><div class="row"><a class="btn bone" href="#shop" data-shelf="${h}">See my shelf</a><button class="link" data-again>Take it again</button></div></div></div>`}
 if(f){const e=$('[tabindex]',q);e&&e.focus({preventScroll:true});const r=$('#test').getBoundingClientRect();if(r.top<-20||small())scrollTo({top:scrollY+r.top,behavior:still?'auto':'smooth'})}}
$('#quiz').onclick=e=>{const b=e.target.closest('button');if(!b)return;if('go'in b.dataset){step=0;score={};quiz(1)}else if('again'in b.dataset){step=-1;quiz()}else if(b.dataset.a){const p=Q[step][1][b.dataset.a][1];for(const k in p)score[k]=(score[k]||0)+p[k];step++;quiz(1)}};

/* ---------- genres ---------- */
const GN={
 Romance:[['fire','Strong passion and desire'],['water','Love that ebbs and flows'],['earth','Steadfast ground to stand on']],
 'Dark fantasy':[['dark','The danger nobody names'],['aether','A world with its own laws'],['fire','The will to fight it']],
 Adventure:[['wind','The pull of the horizon'],['earth','Friends who hold the line'],['light','A reason to come home']],
 Mystery:[['dark','What somebody is hiding'],['water','Motives under the surface'],['light','The moment it makes sense']],
 Poetry:[['wind','Rhythm and breath'],['water','Feeling, unguarded'],['aether','The words between words']],
 'Science fiction':[['aether','What if?'],['light','Discovery'],['dark','What it might cost']]};
const tp={fire:'70% 46%',water:'6% 50%',earth:'27% 50%',wind:'80% 50%',light:'38% 26%',dark:'50% 60%',aether:'30% 30%'};
$('#genres').innerHTML=Object.keys(GN).map(x=>`<button>${x}</button>`).join('');
function genre(n){$$('#genres button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===n));$('#tri').innerHTML=GN[n].map(([h,t],i)=>`<article style="--c:${H[h].c};--n:${i}"><i style="background-image:url(${sm(h)});background-position:${tp[h]}"></i><div>${em(h)}<h3>${H[h].n}</h3><p>${t}</p></div></article>`).join('')}
$('#genres').onclick=e=>{const b=e.target.closest('button');if(b)genre(b.textContent)};genre('Romance');

/* ---------- works in progress ---------- */
const WK=[
 {n:'The Boatman and the Beast',k:'Manga, one shot',h:'water',a:'w1',v:64,s:2,o:'40% 55%',q:'The boat scene is inked. Color begins this week. Do not lean over the side.'},
 {n:'A Song for the Black Pine',k:'Graphic novel',h:'earth',a:'w2',v:82,s:3,o:'50% 90%',q:'Nearly grown. The last pages are drying.'},
 {n:'Smoke Over the Pass',k:'Manhwa, season 1',h:'wind',a:'w3',v:34,s:1,o:'20% 50%',q:'Still in pencil. It keeps changing its mind, and so do I.'}];
$('#works').innerHTML=WK.map(w=>`<article class="work"><div class="rv" style="--v:${w.v};--o:${w.o}"><img loading="lazy" src="art/${w.a}p.webp" alt=""><img loading="lazy" class="i" src="art/${w.a}i.webp" alt=""><img loading="lazy" class="c" src="art/${w.a}c.webp" alt="Page from ${w.n}"><u><svg viewBox="0 0 24 24" fill="none" stroke-width="2.500"><path d="M8 6l-5 6 5 6M16 6l5 6-5 6"/></svg></u><input type="range" min="0" max="124" value="${w.v}" aria-label="Reveal the page of ${w.n}, from pencils to color"></div><div><h3>${w.n}</h3><p>${w.k}, House of ${H[w.h].n}</p><ol class="st">${['Story','Pencils','Ink','Color','Ready'].map((x,i)=>`<li class="${i<w.s?'on':i===w.s?'now2':''}"${i===w.s?' aria-current="step"':''}>${x}</li>`).join('')}</ol><p class="q">${H[w.h].d}: “${w.q}”</p></div></article>`).join('');
$('#works').oninput=e=>e.target.parentNode.style.setProperty('--v',e.target.value);

/* ---------- side cart ---------- */
const FREE=50;let cart=store.get('cart',{}),back=null;for(const k in cart)if(!by(k))delete cart[k];
function renderCart(){store.set('cart',cart);const ids=Object.keys(cart),n=ids.reduce((a,k)=>a+cart[k],0),sub=ids.reduce((a,k)=>a+cart[k]*by(k).p,0);
 $('#cartCount').textContent=n;$('#sub').textContent=$m(sub);$('#checkout').disabled=!n;$('#checkout').style.opacity=n?1:.45;$('#shipMsg').textContent=sub>=FREE?'Your order ships free.':`${$m(FREE-sub)} away from free shipping`;$('#shipBar').style.width=Math.min(100,sub/FREE*100)+'%';
 $('#lines').innerHTML=n?ids.map(k=>{const p=by(k);return`<div class="ln">${thumb(p)}<div><h3>${p.n}</h3><small>${p.s}</small><div class="qty"><button data-q="${k}" data-d="-1" aria-label="One less ${p.n}">−</button><span>${cart[k]}</span><button data-q="${k}" data-d="1" aria-label="One more ${p.n}">+</button><button class="rm" data-q="${k}" data-d="0">Remove</button></div></div><strong>${$m(cart[k]*p.p)}</strong></div>`}).join(''):`<div class="empty"><h3>Nothing to guard yet</h3><p>Every hoard starts somewhere. These are good first picks.</p></div>`;
 const hs=ids.map(k=>by(k).h),book=ids.some(k=>by(k).t==='Books');
 const why=p=>hs.includes(p.h)?`Also from the House of ${H[p.h].n}`:p.h===mine?`From your house, ${H[p.h].n}`:sub<FREE&&sub+p.p>=FREE&&n?'Gets you free shipping':p.t==='Goods'?'Goes with your books':'Something new to read';
 const u=PR.filter(p=>!cart[p.id]&&!(p.id==='set'&&(cart.ashes||cart.lantern))).map(p=>[p,(hs.includes(p.h)?4:0)+(p.h===mine?3:0)+(n&&sub<FREE&&sub+p.p>=FREE?1.5:0)+((p.t==='Goods')===book?2:0)-p.p/100]).sort((a,b)=>b[1]-a[1]).slice(0,3);
 $('#ups').innerHTML=u.length?`<h3>${n?'Pairs well with':'Start here'}</h3>`+u.map(([p])=>`<div class="up">${thumb(p)}<div><h4>${p.n}</h4><p>${why(p)}<br><b>${$m(p.p)}</b></p></div><button data-add="${p.id}" aria-label="Add ${p.n}">Add</button></div>`).join(''):''}
$('#lines').onclick=e=>{const b=e.target.closest('[data-q]');if(!b)return;const k=b.dataset.q,d=+b.dataset.d;cart[k]=d?cart[k]+d:0;if(cart[k]<1)delete cart[k];renderCart();($(`#lines [data-q="${k}"][data-d="${d}"]`)||$('#cartClose')).focus()};
document.addEventListener('click',e=>{const s=e.target.closest('[data-shelf]');if(s){filt=H[s.dataset.shelf].n;shop()}const a=e.target.closest('[data-add]');if(a){const id=a.dataset.add;cart[id]=(cart[id]||0)+1;renderCart();$('#cart').classList.contains('open')?$('#cartClose').focus():openCart(a)}});
function openCart(f){back=f||document.activeElement;$('#cart').inert=false;$('#cart').classList.add('open');$('#shade').hidden=false;document.body.style.overflow='hidden';$('#cartClose').focus()}
function closeCart(){$('#cart').classList.remove('open');$('#cart').inert=true;$('#shade').hidden=true;document.body.style.overflow='';back&&back.isConnected&&back.focus({preventScroll:true})}
$('#cartOpen').onclick=()=>openCart();$('#cartClose').onclick=$('#shade').onclick=closeCart;
addEventListener('keydown',e=>{if(!$('#cart').classList.contains('open'))return;if(e.key==='Escape')closeCart();if(e.key==='Tab'){const f=$$('button:not(:disabled)',$('#cart')),a=f[0],z=f.at(-1);if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
$('#checkout').onclick=()=>$('#coMsg').textContent='In the finished site this opens the secure payment page.';
$('#joinForm').onsubmit=e=>{e.preventDefault();$('#joinMsg').textContent='Welcome in. (Sample form, nothing was sent.)';e.target.reset()};
$('#menuBtn').onclick=()=>{const o=$('#nav').classList.toggle('open');$('#menuBtn').setAttribute('aria-expanded',o);$('#top').classList.toggle('solid',o||scrollY>innerHeight*.75)};$('#nav').onclick=()=>{$('#nav').classList.remove('open');$('#menuBtn').setAttribute('aria-expanded',false)};
renderCart();quiz();requestAnimationFrame(loop);
})();
