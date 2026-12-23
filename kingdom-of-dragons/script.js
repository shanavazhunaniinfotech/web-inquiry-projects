(()=>{
const D=window.Dragon,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const store={get(k,d){try{return JSON.parse(localStorage.getItem('kod-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('kod-'+k,JSON.stringify(v))}catch{}}};

/* Edit names, quotes and genres here */
const H={
 earth:{n:'Earth',k:'地',d:'Garrund',t:'Patient, loyal, impossible to move.',g:'Adventure, historical, slice of life',q:'Sit down, traveler. Good stories take root slowly.'},
 wind:{n:'Wind',k:'風',d:'Sylvane',t:'Restless, curious, gone by morning.',g:'Poetry, comedy, coming of age',q:'You came! Quick, turn the page before it blows away.'},
 fire:{n:'Fire',k:'火',d:'Ignar',t:'Bold, stubborn, burning to prove it.',g:'Action, battle manga, sports',q:'Welcome, challenger. Show me the story that keeps you up at night.'},
 water:{n:'Water',k:'水',d:'Maresh',t:'Gentle on top, deep underneath.',g:'Romance, drama, family',q:'Come in slowly. The deep ones are worth the wait.'},
 light:{n:'Light',k:'光',d:'Solenne',t:'Warm, honest, first to forgive.',g:'Hopeful tales, all ages, faith',q:'There you are. I left a light on for you.'},
 dark:{n:'Darkness',k:'闇',d:'Umbrax',t:'Quiet, watchful, kinder than it looks.',g:'Horror, mystery, thriller',q:'Do not be afraid. Only the endings bite.'},
 aether:{n:'Aether',k:'空',d:'Ethrael',t:'Dreamer of worlds that do not exist yet.',g:'Fantasy, science fiction, epics',q:'I have read your story already. You are going to love it.'}};
const K=Object.keys(H),col=h=>D.HOUSES[h].bg,ci=h=>h==='dark'?'#fff':'#120f14',sty=h=>`--c:${col(h)};--ci:${ci(h)}`;

/* emblems: one dragon ring, seven hearts */
const mark={
 earth:'<path d="M15 44 28 21l7 11 4-6 11 18z"/><path d="M19 48h27l-5 4H24z"/>',
 wind:'<g fill="none" stroke="currentColor" stroke-width="4.4" stroke-linecap="round"><path d="M15 27h22a6 6 0 1 0-6-6"/><path d="M14 35h31a6.500 6.500 0 1 1-6 9"/><path d="M19 43h11a4 4 0 1 1-3 6.500"/></g>',
 fire:'<path d="M33 13c2 9 13 13 13 25a14 14 0 0 1-28 0c0-6 4-9 5-15 4 2 5 5 5 8 4-5 6-11 5-18zM32 50c5 0 7-3 7-7 0-5-5-6-6-11-3 4-8 6-8 11 0 4 3 7 7 7z" fill-rule="evenodd"/>',
 water:'<path d="M13 40c6-20 20-25 31-16-8-1-12 4-10 9 2 6 11 6 17 1-2 12-10 18-19 18-10 0-16-5-19-12z"/><circle cx="46" cy="21" r="2.600"/>',
 light:'<circle cx="32" cy="32" r="8.500"/><path d="M32 12l3.500 9h-7zM32 52l-3.500-9h7zM12 32l9-3.500v7zM52 32l-9 3.500v-7zM17.900 17.900l8.800 3.900-4.900 4.900zM46.100 46.100l-8.800-3.900 4.900-4.900zM46.100 17.900l-3.900 8.800-4.900-4.900zM17.900 46.100l3.900-8.800 4.900 4.900z"/>',
 dark:'<path d="M40 15a19 19 0 1 0 9 26 15 15 0 1 1-9-26z"/><path d="M41 25l2 5.500 5.500 2-5.500 2-2 5.500-2-5.500-5.500-2 5.500-2z"/>',
 aether:'<path d="M32 13l4.700 11.200L48.500 21l-6 10.500L52 39l-12 1.200L39.500 52 32 43l-7.500 9-.5-11.800L12 39l9.500-7.500-6-10.500 11.800 3.200z"/>'};
const emblem=h=>`<svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true"><path d="M49 8.500A29 29 0 1 0 60.500 26" fill="none" stroke="currentColor" stroke-width="3.400" stroke-linecap="round"/><path d="M47 1.500l5 2.500 5.500-1-1.500 4 5 5.500-7 1.500-4.500-1.500-5-1z"/><g transform="translate(6.400 6.400) scale(.8)">${mark[h]}</g></svg>`;

/* animation loop: only draws what is on screen */
const live=[];const seen=new IntersectionObserver(es=>es.forEach(e=>{const l=live.find(x=>x.el===e.target);if(l){l.on=e.isIntersecting;if(l.on)l.dirty=true}}));
const add=(el,f)=>{live.push({el,f,on:false,dirty:true});seen.observe(el)};
const size=c=>[c.clientWidth,c.clientHeight];
function tick(ms){for(const l of live)if(l.on&&(!still||l.dirty)){l.f(still?1:ms/1000);l.dirty=false}requestAnimationFrame(tick)}
addEventListener('resize',()=>live.forEach(l=>l.dirty=true));

/* current house colours the whole page */
let cur=store.get('house','fire');if(!H[cur])cur='fire';
$('#dock').innerHTML=K.map(h=>`<button data-h="${h}" style="${sty(h)}" aria-label="${H[h].n}">${emblem(h)}${H[h].n}</button>`).join('');
function setHouse(h,save){cur=h;const r=document.documentElement.style;r.setProperty('--h',col(h));r.setProperty('--hd',D.HOUSES[h].deep);r.setProperty('--hi',ci(h));
 $$('#dock button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.h===h));
 $('[data-emblem]').innerHTML=emblem(h);$('#bubName').textContent=`${H[h].d} of ${H[h].n}`;$('#bubText').textContent=H[h].q;
 const b=$('.bubble');b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');bits=[];live.forEach(l=>l.dirty=true);if(save)store.set('house',h);if(ready)renderCart()}
$('#dock').onclick=e=>{const b=e.target.closest('button');if(b)setHouse(b.dataset.h,true)};

/* hero dragon */
let bits=[],ptr={x:0,y:0},pt={x:0,y:0},ready=false;
addEventListener('pointermove',e=>{ptr={x:e.clientX/innerWidth-.5,y:e.clientY/innerHeight-.5}},{passive:true});
function particles(g,w,h,t){const P=D.HOUSES[cur];if(!bits.length)bits=Array.from({length:26},()=>({x:Math.random(),y:Math.random(),s:.4+Math.random(),r:Math.random()*6}));
 const up={fire:1,light:.5,aether:.25,earth:-.6,water:-.8,dark:.3,wind:.05}[cur];
 for(const b of bits){const y=(((b.y-t*.045*up*b.s)%1)+1)%1*h,x=(((b.x+(cur==='wind'?t*.09*b.s:Math.sin(t*.6+b.r)*.012))%1)+1)%1*w,s=9*b.s;g.save();g.translate(x,y);g.rotate(cur==='water'||cur==='fire'?0:b.r+t*.5*b.s);g.fillStyle=cur==='dark'?P.mane:cur==='water'?'#fff':P.mane;g.strokeStyle=P.ink;g.lineWidth=2;g.beginPath();
  if(cur==='fire'||cur==='water'){g.moveTo(0,-s*1.7);g.quadraticCurveTo(s*1.5,s,0,s);g.quadraticCurveTo(-s*1.5,s,0,-s*1.7)}
  else if(cur==='wind'||cur==='dark'){g.moveTo(-s*1.6,0);g.quadraticCurveTo(0,-s,s*1.6,0);g.quadraticCurveTo(0,s*.7,-s*1.6,0)}
  else if(cur==='earth'){g.moveTo(-s,-s*.4);g.lineTo(0,-s);g.lineTo(s,-s*.2);g.lineTo(s*.5,s*.8);g.lineTo(-s*.7,s*.6);g.closePath()}
  else for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?s*.4:s*1.4;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}
  g.closePath();g.fill();g.stroke();g.restore()}}
add($('#heroCv'),t=>{const c=$('#heroCv'),[w,h]=size(c),g=D.fit(c,w,h);pt.x+=(ptr.x-pt.x)*.06;pt.y+=(ptr.y-pt.y)*.06;
 const m=w<=860,S=(a,b,k)=>Math.sin(t*a+b)*k;particles(g,w,h,t);
 const X=v=>m?w*(.02+v*.96):w*.4+v*w*.6,Y=v=>m?h*v*.92-10:h*v,u=m?Math.min(w,470):Math.min(w*.6,h*1.25);
 const hx=X(m?.47:w>1600?.45:.4)+pt.x*50,hy=Y(m?.28:.37)+pt.y*46;
 const c1=m?[[1.12,.98],[.8,.9],[.3,.86],[.06,.62],[.4,.52],[.8,.6],[1,.4],[.8,.21]]:[[.62,1.08],[.3,.98],[.02,.8],[.2,.62],[.55,.72],[.86,.7],[.97,.42],[.78,.14],[.54,.16]];
 const ctrl=c1.map(([a,b],i)=>[X(a)+S(.8,i*1.1,u*.014),Y(b)+S(1,i*.9,u*.018)]);
 ctrl.push([hx+u*(m?.2:.13),hy-u*.045+S(1.1,2,4)],[hx,hy+S(1.1,1,6)]);
 D.draw(g,ctrl,cur,u*(m?.062:.062),{t,side:-1,head:1.62,legs:[.36,.7],look:Math.max(-1,Math.min(1,-pt.x*2)),nod:-pt.y*.25})});

/* seven panels */
let open=store.get('house','fire');if(!H[open])open='fire';
$('#panels').innerHTML=K.map(h=>`<article class="panel" data-h="${h}" style="${sty(h)}"><canvas aria-hidden="true"></canvas><span class="kj" aria-hidden="true">${H[h].k}</span><button class="p-btn" aria-label="Meet ${H[h].d}, dragon of ${H[h].n}"><span>${H[h].n}</span></button><div class="p-info"><div class="em">${emblem(h)}</div><div><h3>${H[h].d}, House of ${H[h].n}</h3><p>${H[h].t}<br><b>Keeps:</b> ${H[h].g}</p></div><a class="btn" href="#shop" data-shelf="${h}">See the shelf</a></div></article>`).join('');
const panels=$$('.panel');const openPanel=h=>{open=h;panels.forEach(p=>p.classList.toggle('on',p.dataset.h===h))};openPanel(open);
panels.forEach((p,i)=>{p.addEventListener('click',e=>{if(!e.target.closest('a'))openPanel(p.dataset.h)});const c=p.querySelector('canvas');let first=true;add(c,t=>{if(!first&&open!==p.dataset.h&&!still)return;first=false;D.portrait(D.fit(c,760,600),760,600,p.dataset.h,{t:t+i,x:.53,y:.36})})});

/* character test */
const Q=[
 ['You find a door in the forest that was not there yesterday.',[['Kick it open',{fire:3,wind:1}],['Knock, and wait',{earth:3,light:1}],['Study the markings first',{aether:3,dark:1}],['Put an ear to the wood and listen',{water:2,dark:2}]]],
 ['Your best friend is in trouble. You are the one who...',[['Gets there first',{wind:3,fire:1}],['Stays all night',{earth:2,water:3}],['Tells them the hard truth',{light:3,fire:1}],['Quietly deals with whoever caused it',{dark:3,earth:1}]]],
 ['Pick a scene to live in for one chapter.',[['A tournament final, crowd roaring',{fire:3,light:1}],['A rainy train platform at midnight',{water:2,dark:2}],['A rooftop above an unfamiliar city',{wind:3,aether:1}],['A floating library with no ceiling',{aether:3,light:1}]]],
 ['What scares you most?',[['Being forgotten',{light:2,aether:2}],['Standing still',{wind:3,fire:1}],['Losing the people I love',{water:3,earth:1}],['Nothing. I scare it back',{dark:3,fire:1}]]],
 ['The last page. How does your story end?',[['With a promise kept',{earth:3,light:1}],['With a sunrise',{light:3,wind:1}],['With one more fight ahead',{fire:3,earth:1}],['With a door to another world',{aether:3,wind:1}]]]];
let step=-1,score={};
const cracks=['M190 40l-16 52 30 34-20 40','M184 166l-46 26 12 38-54 26','M184 166l44 34-10 40 62 22','M150 230l24 46-28 44 20 46','M218 240l-8 50 34 40-16 48'];
function egg(n){const P=D.HOUSES[cur];let s='';for(let r=0;r<11;r++)for(let c=0;c<9;c++){const x=c*46-(r%2?23:0),y=r*42+20;s+=`<path d="M${x} ${y}q23 46 46 0"/>`}
 $('#egg').innerHTML=`<svg viewBox="0 0 380 470" role="img" aria-label="Dragon egg, ${n} of 5 cracks"><defs><clipPath id="ec"><path d="M190 14c92 0 166 150 166 262a166 166 0 0 1-332 0C24 164 98 14 190 14z"/></clipPath></defs><ellipse cx="196" cy="446" rx="150" ry="18" fill="#120f14"/><g clip-path="url(#ec)"><rect width="380" height="470" fill="#fff"/><path d="M256 0c60 150 50 330-110 470h240V0z" fill="${P.belly}"/><g fill="none" stroke="#120f14" stroke-width="3">${s}</g><g fill="none" stroke-linejoin="bevel">${cracks.slice(0,n).map(d=>`<path d="${d}" stroke="#120f14" stroke-width="17"/><path d="${d}" stroke="${cur==='dark'?'#e2284a':P.bg}" stroke-width="7"/>`).join('')}</g></g><path d="M190 14c92 0 166 150 166 262a166 166 0 0 1-332 0C24 164 98 14 190 14z" fill="none" stroke="#120f14" stroke-width="7"/></svg>`;
 if(n){const e=$('#egg');e.classList.remove('shake');void e.offsetWidth;e.classList.add('shake')}}
let hatched=null;
function hatchling(g,w,h,t){const u=w/560,P=D.HOUSES[hatched];g.save();g.beginPath();g.rect(0,0,w,450*u);g.clip();D.portrait(g,w,h*.94,hatched,{t,x:.56,y:.42,zoom:.86});g.restore();
 /* the broken shell it climbs out of */
 g.save();g.scale(u,u);g.beginPath();g.ellipse(262,540,190,14,0,0,7);g.fillStyle='#120f14';g.fill();
 const sh=()=>{g.beginPath();g.moveTo(62,372);[[96,404],[128,366],[168,410],[210,376],[248,414],[290,372],[330,408],[372,364],[408,402],[452,360]].forEach(p=>g.lineTo(...p));g.bezierCurveTo(462,470,376,544,258,544);g.bezierCurveTo(140,544,56,470,62,372);g.closePath()};
 sh();g.fillStyle='#fff';g.fill();g.save();g.clip();g.fillStyle=P.belly;g.beginPath();g.moveTo(460,340);g.quadraticCurveTo(400,500,240,560);g.lineTo(480,560);g.fill();g.strokeStyle='#120f14';g.lineWidth=3;for(let r=0;r<6;r++)for(let c=0;c<11;c++){const x=40+c*46-(r%2?23:0),y=350+r*38;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+23,y+44,x+46,y);g.stroke()}g.restore();
 sh();g.strokeStyle='#120f14';g.lineWidth=7;g.lineJoin='round';g.stroke();g.restore()}
function quiz(focus){const q=$('#quiz');
 if(step<0){hatched=null;$('#hatch').hidden=true;$('#egg').hidden=false;egg(0);q.innerHTML=`<h2>Something is waiting to hatch</h2><p class="lead">Answer five questions. Every answer cracks the shell a little more, and the dragon inside is the house you belong to.</p><button class="btn" data-go>Start the character test</button>`}
 else if(step<5){egg(step);q.innerHTML=`<p class="step"><span>Question ${step+1} of 5</span></p><h3 tabindex="-1">${Q[step][0]}</h3><div class="ans">${Q[step][1].map((a,i)=>`<button data-a="${i}">${a[0]}</button>`).join('')}</div>`}
 else{const s=K.map(h=>[h,score[h]||0]).sort((a,b)=>b[1]-a[1]).slice(0,3),tot=s.reduce((a,b)=>a+b[1],0),h=s[0][0];hatched=h;setHouse(h,true);openPanel(h);$('#egg').hidden=true;$('#hatch').hidden=false;if(focus)$('#test').scrollIntoView();
  let pc=s.map(x=>Math.round(x[1]/tot*100));pc[0]+=100-pc.reduce((a,b)=>a+b);const o=s.slice(1).filter(x=>x[1]).map(x=>H[x[0]].n);
  q.innerHTML=`<h2 tabindex="-1">You belong to House ${H[h].n}</h2><p class="lead">${H[h].d} is your guide. ${H[h].t} That is your foundation, and there is ${o.join(' and ')} in you too.</p><div class="bars">${s.map((x,i)=>x[1]?`<div style="${sty(x[0])}">${H[x[0]].n}<i><b style="width:${pc[i]}%"></b></i><span>${pc[i]}%</span></div>`:'').join('')}</div><div class="row"><a class="btn" href="#shop" data-shelf="${h}">See my house shelf</a><button class="btn line" data-again>Take it again</button></div>`}
 if(focus){const f=q.querySelector('[tabindex]');f&&f.focus({preventScroll:true})}}
$('#quiz').onclick=e=>{const b=e.target.closest('button');if(!b)return;if('go'in b.dataset){step=0;score={};quiz(1)}else if('again'in b.dataset){step=-1;quiz()}else if(b.dataset.a){const p=Q[step][1][b.dataset.a][1];for(const k in p)score[k]=(score[k]||0)+p[k];step++;quiz(1)}};
add($('#hatch'),t=>{if(!hatched)return;const c=$('#hatch'),[w,h]=size(c);if(w)hatchling(D.fit(c,w,h),w,h,t)});

/* genre braid */
const G={
 Romance:[['fire','Strong passion and desire'],['water','Love that ebbs and flows'],['earth','Steadfast ground to stand on']],
 'Dark fantasy':[['dark','The danger nobody names'],['aether','A world with its own laws'],['fire','The will to fight it']],
 Adventure:[['wind','The pull of the horizon'],['earth','Friends who hold the line'],['light','A reason to come home']],
 Mystery:[['dark','What somebody is hiding'],['water','Motives under the surface'],['light','The moment it all makes sense']],
 Poetry:[['wind','Rhythm and breath'],['water','Feeling, unguarded'],['aether','The words between words']],
 'Science fiction':[['aether','What if?'],['light','Discovery'],['dark','What it might cost']]};
let genre='Romance';
function setGenre(n){genre=n;$('#genres').innerHTML=Object.keys(G).map(x=>`<button aria-pressed="${x===n}">${x}</button>`).join('');$('#mix').innerHTML=G[n].map(([h,t])=>`<div style="${sty(h)}">${emblem(h)}<h3>${H[h].n}</h3><p>${t}</p></div>`).join('');live.forEach(l=>l.dirty=true)}
$('#genres').onclick=e=>{const b=e.target.closest('button');if(b){const n=b.textContent;setGenre(n);[...$$('#genres button')].find(x=>x.textContent===n).focus()}};setGenre(genre);
add($('#braid'),t=>{const c=$('#braid'),[w,h]=size(c),g=D.fit(c,w,h),sm=w<700,W=sm?21:34,A=h*(sm?.17:.24),len=Math.max(w*.72,330),all=[],heads=[];
 G[genre].forEach(([ho],j)=>{const ph=j*Math.PI*2/3,wl=Math.min(560,w*.8),ctrl=[],zs=[],end=w*(sm?.72:.86)-(j===1?0:W*2.6),n=Math.ceil((end+140)/28);
  for(let i=0;i<=n;i++){const x=-140+(end+140)*i/n,f0=Math.min(1,Math.max(0,(x-(end-wl*.7))/(wl*.6))),f=f0*f0*(3-2*f0),p=x/wl*Math.PI*2-t*.55+ph,ty=h/2+(j-1)*h*.27+h*.03;
   ctrl.push([x,(h/2+Math.sin(p)*A)*(1-f)+ty*f])}
  const pts=D.spine(ctrl,W*.3),ps=D.pieces(g,pts,ho,W,{t:t+j,side:1,head:sm?1.1:1.2,legs:[],pal:{body:ho==='dark'?'#2a2530':col(ho),belly:ho==='dark'?'#6a5f78':'#fff',ink:'#120f14',mane:D.HOUSES[ho].mane}});
  ps.forEach((d,i)=>{if(i===ps.length-1)heads.push(d);else all.push([Math.cos(pts[i][0]/wl*Math.PI*2-t*.55+ph)*(pts[i][0]>end-wl*.4?.2:1),d])})});
 all.sort((a,b)=>a[0]-b[0]).forEach(x=>x[1].draw());heads.forEach(d=>d.draw())});

/* works in progress */
const ST=['Story','Storyboard','Pencils','Inks','Tones','Ready'];
const WK=[
 {n:'Ashes of the Ninth Gate',k:'Manga, volume 2',h:'fire',p:'coil',s:3,pc:62,q:'Chapter four is on my desk. The ink is still wet, do not touch it.'},
 {n:'What the River Owed',k:'Graphic novel, one shot',h:'water',p:'rise',s:4,pc:84,q:'Almost ready to surface. We are down to the last few pages of tone.'},
 {n:'The Hollow Lantern',k:'Manhwa, season 2',h:'dark',p:'dive',s:2,pc:35,q:'It is taking shape in the pencils. You will not like what is behind the door.'}];
$('#works').innerHTML=WK.map((w,i)=>`<article class="work" style="${sty(w.h)};--p:${w.pc}%"><div class="art"><u></u><canvas data-w="${i}"></canvas><canvas class="inked" data-w="${i}" data-ink></canvas><hr></div><div class="w-in"><div class="w-top"><div><h3>${w.n}</h3><p>${w.k}, House of ${H[w.h].n}</p></div><span class="pc">${w.pc}%</span></div><ol class="stages"${w.h==="dark"?' style="--c:#ff6b84;--ci:#120f14"':""} aria-label="Progress">${ST.map((s,j)=>`<li class="${j<w.s?'done':j===w.s?'now':''}"${j===w.s?' aria-current="step"':''}>${s}</li>`).join('')}</ol><div class="says"><canvas data-face="${w.h}" aria-hidden="true"></canvas><p><b>${H[w.h].d}:</b> ${w.q}</p></div></div></article>`).join('');
$$('[data-w]').forEach(c=>{const w=WK[c.dataset.w],ink='ink'in c.dataset;D.pose(D.fit(c,260,330,2),260,330,w.h,w.p,ink?{t:1}:{t:1,pencil:true,paper:'#f4f2ee',pal:{ink:'#8d93a8'}})});
$$('[data-face]').forEach(c=>D.portrait(D.fit(c,76,76,2),76,76,c.dataset.face,{t:1,x:.55}));

/* shop: edit products here */
const PR=[
 {id:'ashes',n:'Ashes of the Ninth Gate',s:'Manga, volume 1',p:14,h:'fire',t:'Books',v:'book',a:'coil',e:'1'},
 {id:'tide',n:'Letters to the Tide',s:'Graphic novel',p:22,h:'water',t:'Books',v:'book',a:'rise'},
 {id:'tee',n:'House Aether tee',s:'Heavy cotton, unisex',p:32,h:'aether',t:'Merch',v:'tee'},
 {id:'lantern',n:'The Hollow Lantern',s:'Manhwa, season 1',p:18,h:'dark',t:'Books',v:'book',a:'dive',e:'1'},
 {id:'pin',n:'House Light enamel pin',s:'Hard enamel, 32 mm',p:12,h:'light',t:'Merch',v:'pin'},
 {id:'wander',n:'Wander, Softly',s:'Poetry collection',p:16,h:'wind',t:'Books',v:'book',a:'rise'},
 {id:'print',n:'Garrund at rest',s:'Art print, 12 x 16 in',p:24,h:'earth',t:'Merch',v:'poster',a:'coil'},
 {id:'firetee',n:'House Fire tee',s:'Heavy cotton, unisex',p:32,h:'fire',t:'Merch',v:'tee'},
 {id:'morning',n:'The Long Way to Morning',s:'Novel',p:17,h:'light',t:'Books',v:'book',a:'coil'},
 {id:'waterpin',n:'House Water enamel pin',s:'Hard enamel, 32 mm',p:12,h:'water',t:'Merch',v:'pin'},
 {id:'mountain',n:'What the Mountain Kept',s:'Comic, issue 1',p:8,h:'earth',t:'Books',v:'book',a:'dive'},
 {id:'darktee',n:'House Darkness tee',s:'Heavy cotton, unisex',p:32,h:'dark',t:'Merch',v:'tee'}];
const tee=(h)=>`<svg viewBox="0 0 200 210" aria-hidden="true"><g stroke="${h==='dark'?'#fff':'#120f14'}" stroke-width="4" stroke-linejoin="round"><path d="M70 14 28 32 4 84l34 16 8-16v112h108V84l8 16 34-16-24-52-42-18c-6 18-54 18-60 0z" fill="#120f14"/><path d="M70 14c6 26 54 26 60 0l-8-3c-6 15-38 15-44 0z" fill="#fff"/></g><g transform="translate(62 62) scale(1.19)" color="${h==='dark'?'#ff6b84':col(h)}">${emblem(h).replace('<svg','<svg width="64" height="64"')}</g><path d="M50 100v88M150 100v88" stroke="#fff" stroke-opacity=".25" stroke-width="2"/></svg>`;
const pic=p=>p.v==='tee'?tee(p.h):p.v==='pin'?`<div class="pin">${emblem(p.h)}</div>`:`<div class="book ${p.v}"><canvas data-art="${p.id}" style="background:${p.v==='poster'?'#fff':col(p.h)}"></canvas>${p.e?`<em>Vol. ${p.e}</em>`:''}${p.v==='book'?`<b>${p.n}</b>`:''}</div>`;
const by=id=>PR.find(p=>p.id===id),$m=n=>'$'+n.toFixed(2);
function art(root){root.querySelectorAll('[data-art]').forEach(c=>{const p=by(c.dataset.art);D.pose(D.fit(c,200,c.dataset.w2||270,2),200,c.dataset.w2||270,p.h,p.a,{t:2})})}
let filt='All';
function shop(){const o=['All','Books','Merch',...K.filter(h=>PR.some(p=>p.h===h)).map(h=>H[h].n)];
 $('#filters').innerHTML=o.map(x=>`<button aria-pressed="${x===filt}">${x}</button>`).join('');
 $('#goods').innerHTML=PR.filter(p=>filt==='All'||p.t===filt||H[p.h].n===filt).map(p=>`<article class="good" style="${sty(p.h)}"><div class="pic">${pic(p)}</div><h3>${p.n}</h3><p>${p.s}</p><button class="buy" data-add="${p.id}" aria-label="Add ${p.n} to cart, ${$m(p.p)}"><span>Add to cart</span><span>${$m(p.p)}</span></button></article>`).join('');art($('#goods'))}
$('#filters').onclick=e=>{const b=e.target.closest('button');if(b){filt=b.textContent;shop();$$('#filters button').find(x=>x.textContent===filt).focus()}};shop();
document.addEventListener('click',e=>{const s=e.target.closest('[data-shelf]');if(s){filt=H[s.dataset.shelf].n;shop()}const a=e.target.closest('[data-add]');if(a){const id=a.dataset.add;cart[id]=(cart[id]||0)+1;renderCart();if(!$('#cart').classList.contains('open'))openCart(a)}});

/* side cart */
const FREE=50;let cart=store.get('cart',{}),back=null;for(const k in cart)if(!by(k))delete cart[k];
const thumb=p=>`<div class="th" style="${sty(p.h)}">${p.a?`<canvas data-art="${p.id}" data-w2="240"></canvas>`:p.v==='tee'?tee(p.h):emblem(p.h)}</div>`;
function renderCart(){store.set('cart',cart);const ids=Object.keys(cart),n=ids.reduce((a,k)=>a+cart[k],0),sub=ids.reduce((a,k)=>a+cart[k]*by(k).p,0);
 $('#cartCount').textContent=n;$('#sub').textContent=$m(sub);$('#checkout').disabled=!n;$('#checkout').style.opacity=n?1:.4;
 $('#shipMsg').textContent=sub>=FREE?'Your order ships free.':`${$m(FREE-sub)} away from free shipping.`;$('#shipBar').style.width=Math.min(100,sub/FREE*100)+'%';
 $('#lines').innerHTML=n?ids.map(k=>{const p=by(k);return`<div class="ln">${thumb(p)}<div><h3>${p.n}</h3><small>${p.s}</small><div class="qty"><button data-q="${k}" data-d="-1" aria-label="One less ${p.n}">−</button><span>${cart[k]}</span><button data-q="${k}" data-d="1" aria-label="One more ${p.n}">+</button><button class="rm" data-q="${k}" data-d="0">Remove</button></div></div><strong>${$m(cart[k]*p.p)}</strong></div>`}).join(''):`<div class="empty"><h3>Nothing to guard yet</h3><p>${H[cur].d} suggests starting with one of these.</p></div>`;
 /* upsells: same house first, then the other kind of product */
 const hs=ids.map(k=>by(k).h),hasBook=ids.some(k=>by(k).t==='Books');
 const why=p=>hs.includes(p.h)?`From the same house, ${H[p.h].n}`:p.h===cur?`From your house, ${H[cur].n}`:p.t==='Merch'?'Goes with your books':'Something new to read';
 const u=PR.filter(p=>!cart[p.id]).map(p=>[p,(hs.includes(p.h)?4:0)+(p.h===cur?3:0)+((p.t==='Merch')===hasBook?2:0)-(p.p/100)]).sort((a,b)=>b[1]-a[1]).slice(0,3);
 $('#ups').innerHTML=u.length?`<h3>${n?'Complete the shelf':'Good first picks'}</h3>`+u.map(([p])=>`<div class="up">${thumb(p)}<div><h4>${p.n}</h4><p>${why(p)}<br><b>${$m(p.p)}</b></p></div><button data-add="${p.id}" aria-label="Add ${p.n}">Add</button></div>`).join(''):'';
 art($('#cart'));const c=$('#cartCv');D.portrait(D.fit(c,230,128,2),230,190,cur,{t:1,x:.5,y:.42})}
$('#lines').onclick=e=>{const b=e.target.closest('[data-q]');if(!b)return;const k=b.dataset.q,d=+b.dataset.d;cart[k]=d?cart[k]+d:0;if(cart[k]<1)delete cart[k];renderCart();($(`#lines [data-q="${k}"][data-d="${d}"]`)||$('#cartClose')).focus()};
function openCart(f){back=f||document.activeElement;$('#cart').inert=false;$('#cart').classList.add('open');$('#shade').hidden=false;document.body.style.overflow='hidden';$('#cartClose').focus()}
function closeCart(){$('#cart').classList.remove('open');$('#cart').inert=true;$('#shade').hidden=true;document.body.style.overflow='';back&&back.isConnected&&back.focus({preventScroll:true})}
$('#cartOpen').onclick=()=>openCart();$('#cartClose').onclick=$('#shade').onclick=closeCart;
addEventListener('keydown',e=>{if(!$('#cart').classList.contains('open'))return;if(e.key==='Escape')closeCart();if(e.key==='Tab'){const f=[...$('#cart').querySelectorAll('button:not(:disabled)')],a=f[0],z=f.at(-1);if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
$('#checkout').onclick=()=>$('#coMsg').textContent='In the finished site this opens the secure payment page.';

/* join */
$('#joinForm').onsubmit=e=>{e.preventDefault();$('#joinMsg').textContent=`${H[cur].d} will remember you. (Sample form, nothing was sent.)`;e.target.reset()};
add($('#joinCv'),t=>{const c=$('#joinCv'),[w,h]=size(c);D.portrait(D.fit(c,w,h),w,h,cur,{t,x:.55,y:.42})});
$('#menuBtn').onclick=()=>{const o=$('#nav').classList.toggle('open');$('#menuBtn').setAttribute('aria-expanded',o)};$('#nav').onclick=()=>{$('#nav').classList.remove('open');$('#menuBtn').setAttribute('aria-expanded',false)};

ready=true;setHouse(cur);quiz();requestAnimationFrame(tick);
})();
