/* Version 2. Same shop, prices and rules as version 1.
   Sample data. Change names, prices and colors here. All prices are in Ghana cedis. */
const P=[
 {id:'galaxy-a15',n:'Galaxy A15',b:'Samsung',c:'New',p:1650,why:'Two day battery for calls, WhatsApp and TikTok',tags:['battery','everyday'],mp:50,scr:6.5,bat:5000,st:[['128GB',0],['256GB',250]],col:[['yellow','Yellow','#efe07a','#fbf5cf'],['blue','Blue','#27406e','#d9e4f5']],as:'a big battery for the least money'},
 {id:'redmi-note-13',n:'Redmi Note 13',b:'Xiaomi',c:'New',p:1950,why:'Sharp 108MP photos on a small budget',tags:['photos','battery','everyday'],mp:108,scr:6.67,bat:5000,st:[['128GB',0],['256GB',300]],col:[['mint','Mint','#8fdcc0','#dcf5ec'],['blue','Ice blue','#6ea8dc','#dcebf9']],as:'sharp photos on a small budget'},
 {id:'note-40',n:'Infinix Note 40',b:'Infinix',c:'New',p:2350,why:'Smooth big screen for games, charges without a cable',tags:['photos','battery','gaming'],mp:108,scr:6.78,bat:5000,st:[['256GB',0]],col:[['gold','Gold','#cba970','#f6ecd9'],['green','Green','#3f6b57','#dcebe3']],as:'a big smooth screen and wireless charging'},
 {id:'camon-30',n:'Camon 30',b:'Tecno',c:'New',p:2650,why:'Clear selfies, and charges very fast',tags:['photos','battery','everyday'],mp:50,scr:6.78,bat:5000,st:[['256GB',0]],col:[['green','Green','#0f6b4d','#d5eee3'],['orange','Orange','#e8763a','#ffe3d3']],as:'clear selfies and very fast charging'},
 {id:'galaxy-a55',n:'Galaxy A55',b:'Samsung',c:'New',p:3900,why:'The best all rounder for the money',tags:['photos','battery','gaming','everyday'],mp:50,scr:6.6,bat:5000,st:[['128GB',0],['256GB',450]],col:[['lilac','Lilac','#c7b3ee','#e9e0fb'],['ice','Ice blue','#a9cdee','#d8eafa'],['navy','Navy','#17233f','#cdd7ea']],as:'a strong all round phone, brand new'},
 {id:'iphone-13',n:'iPhone 13',b:'Apple',c:'Like new',p:4300,why:'The lowest price for a great iPhone',tags:['photos','everyday','gaming'],mp:12,scr:6.1,bat:3240,st:[['128GB',0],['256GB',500]],col:[['blue','Blue','#24557d','#d5e5f2'],['pink','Pink','#f3cfc8','#fdeeea'],['midnight','Midnight','#1d242c','#dbe1e8']],as:'steady video and an easy to hold size'},
 {id:'galaxy-s24',n:'Galaxy S24',b:'Samsung',c:'Like new',p:5400,why:'Small, very fast, and zooms in close',tags:['photos','gaming'],mp:50,scr:6.2,bat:4000,st:[['128GB',0],['256GB',500]],col:[['violet','Violet','#6f6489','#e6e1f0'],['amber','Amber','#eedba9','#fbf4e0']],as:'top speed and real zoom in a small phone'},
 {id:'pixel-9',n:'Pixel 9',b:'Google',c:'Like new',p:5900,why:'Beautiful photos at night and of every skin tone',tags:['photos','everyday'],mp:50,scr:6.3,bat:4700,st:[['128GB',0],['256GB',600]],col:[['peony','Peony','#f0506e','#ffdfe5'],['mint','Mint','#cfe6c8','#eaf5e6']],as:'the best night photos'},
 {id:'iphone-15',n:'iPhone 15',b:'Apple',c:'Like new',p:7200,why:'48MP camera and the same USB-C cable as everyone',tags:['photos','battery','everyday','gaming'],mp:48,scr:6.1,bat:3349,st:[['128GB',0],['256GB',700]],col:[['pink','Pink','#f0bfc6','#fde8eb'],['yellow','Yellow','#ecdc93','#fbf6dd'],['blue','Blue','#b9ccd6','#e4edf2']],as:'a sharper camera and USB-C'},
 {id:'iphone-16-pro',n:'iPhone 16 Pro',b:'Apple',c:'New',p:12900,why:'For people who film, edit and post every day',tags:['photos','gaming','battery'],mp:48,scr:6.3,bat:3582,st:[['128GB',0],['256GB',900]],col:[['desert','Desert','#c0a18a','#f4e8df'],['black','Black','#35353a','#dcdde1']],as:'the best video you can buy here'}];
const A=[{id:'case',n:'Soft grip case',p:120,s:'Made for your phone'},{id:'glass',n:'Screen glass',p:80,s:'Pack of three'},{id:'charger',n:'Fast charger and cable',p:220,s:'Two USB-C ports'},{id:'buds',n:'Wireless earbuds',p:450,s:'24 hour battery'}];
const TRADE=[['iPhone 13',2600],['iPhone 12',1900],['iPhone 11',1400],['iPhone XR',950],['Galaxy S23',2900],['Galaxy S21',1500],['Galaxy A54',1400],['Galaxy A14',550],['Camon 20',800],['Infinix Hot 30',500],['Redmi Note 12',650]];
const CITY={Accra:['Today',0,'Order before 2pm and a rider brings it this evening.',0],Tema:['Today',30,'Order before 2pm and a rider brings it this evening.',0],Kumasi:['Tomorrow',50,'It travels overnight and arrives the next afternoon.',1],'Cape Coast':['Tomorrow',50,'It travels overnight and arrives the next afternoon.',1],Takoradi:['In 2 days',60,'We call you before the rider comes.',2],Ho:['In 2 days',60,'We call you before the rider comes.',2],Sunyani:['In 2 days',70,'We call you before the rider comes.',2],Tamale:['In 3 days',80,'We call you before the rider comes.',3]};
const FREE=3000,SETOFF=.15; // free delivery from this amount; accessory discount with a phone

/* true size in cm: width, height, corner, screen edge */
const DIM={'iphone-13':[7.15,14.67,1.15,.3],'iphone-15':[7.16,14.76,1.2,.24],'iphone-16-pro':[7.15,14.96,1.3,.18],'galaxy-s24':[7.06,14.7,.95,.2],'galaxy-a55':[7.74,16.11,.98,.3],'galaxy-a15':[7.68,16.01,.9,.34],'pixel-9':[7.2,15.28,1.35,.25],'camon-30':[7.56,16.5,.95,.2],'note-40':[7.44,16.44,.9,.2],'redmi-note-13':[7.52,16.23,.8,.24]};
/* picture on the screen for each color */
const WALL={'iphone-13':['blue','pink','violet'],'iphone-15':['pink','dawn','blue'],'iphone-16-pro':['dawn','violet'],'galaxy-s24':['violet','dawn'],'galaxy-a55':['violet','blue','green'],'galaxy-a15':['green','blue'],'pixel-9':['pink','green'],'camon-30':['green','coral'],'note-40':['dawn','green'],'redmi-note-13':['green','blue']};
/* where each city sits on the map, and where its name goes */
const PIN={"Accra":[341.5,616.1,0,34,"middle"],"Tema":[362,608.5,16,6,"start"],"Kumasi":[187.3,497.3,-16,7,"end"],"Cape Coast":[227.2,669.5,10,27,"start"],"Takoradi":[172.2,692.3,-16,9,"end"],"Ho":[412.7,507.1,-16,7,"end"],"Sunyani":[110.7,426.5,2,-16,"middle"],"Tamale":[271.4,202.1,2,-16,"middle"]};

const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const gh=v=>'GH₵'+Math.round(v).toLocaleString('en-US'),by=id=>P.find(p=>p.id===id),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const img=(p,c)=>`../img/${p.id}-${(c||p.col[0])[0]}.webp`,cap=s=>s[0].toLowerCase()+s.slice(1);
const MAX=[2500,3000,4500,6000,7500,1/0],NEED={photos:'great photos',battery:'long battery',gaming:'gaming'};
const S={need:'',max:1/0,brand:'',cond:'',sort:'up',from:false,sel:'galaxy-a55',city:'Accra',credit:null,cart:[]};
const pickd={},cfg=p=>pickd[p.id]??={c:0,s:0},price=(p,s=cfg(p).s)=>p.p+p.st[s][1];
const sw=(p,i)=>p.col.map((c,k)=>`<button data-col="${k}" aria-pressed="${k==i}" aria-label="${c[1]}" title="${c[1]}"><i style="--k:${c[2]}"></i></button>`).join('');
const opt=(p,i)=>p.st.map((s,k)=>`<button data-st="${k}" aria-pressed="${k==i}">${s[0]}</button>`).join('');
const refocus=(root,k)=>$(k,root)?.focus({preventScroll:true});

/* smooth scroll */
let lenis;if(!calm&&window.Lenis&&matchMedia('(pointer:fine)').matches){lenis=new Lenis({lerp:.12,anchors:{offset:-70}});gsap.ticker.add(t=>lenis.raf(t*1e3));gsap.ticker.lagSmoothing(0)}
const goTo=s=>{const e=$(s);lenis?(lenis.resize(),lenis.scrollTo(e,{duration:1.1,force:true,offset:-70})):e.scrollIntoView({behavior:calm?'auto':'smooth'})};

/* the circle of phones */
const fits=p=>(!S.need||p.tags.includes(S.need))&&p.p<=S.max;
let ring=null,fr='galaxy-a55';
const inRing=()=>P.filter(fits);
function now(){const p=by(fr),l=inRing(),o=cfg(p),c=p.col[o.c];$('#hero').style.setProperty('--t',c[3]);
  $('#now').innerHTML=`<div class="nm"><b>${p.n}</b><span>${p.c}. ${p.why}</span></div><div class="mid"><div class="sw" role="group" aria-label="Color">${sw(p,o.c)}</div><button class="turn" id="turn">Turn it round</button></div><div class="by"><b>${gh(price(p))}</b><button class="btn" data-add="${p.id}">Add to cart</button></div>`;
  $('#still').src=img(p,c);$('#ring').setAttribute('aria-label',`${l.length} phones fit. Showing ${p.n}, ${gh(price(p))}. Use the arrow buttons to turn the circle.`)}
function turnTo(d){const l=inRing();if(ring)return ring.next(d);fr=l[(l.findIndex(p=>p.id==fr)+d+l.length)%l.length].id;now()}
function refit(){const l=inRing();if(!l.some(p=>p.id==fr))fr=l.at(-1).id;now();ring?.set(l.map(p=>p.id),fr);const one=l.length<2;$('#prev').hidden=$('#next').hidden=one;S.from=!!S.need||S.max<1/0;S.brand=S.cond='';$('#cond').value='';if(!l.some(p=>p.id==S.sel))S.sel=fr;list()}
$('#prev').onclick=()=>turnTo(-1);$('#next').onclick=()=>turnTo(1);
$('#find').addEventListener('input',e=>{if(e.target.name=='need')S.need=e.target.value;else setMax(+e.target.value);refit()});
function setMax(i){S.max=MAX[i];$('#max').value=i;const t=i<5?gh(MAX[i]):'any price';$('#maxT').textContent=t;$('#max').setAttribute('aria-valuetext',t)}
$('#now').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const p=by(fr);if(b.id=='turn'){const f=ring?.turn();b.textContent=f?'See the back':'Turn it round'}else if(b.dataset.col){paintCol(p,+b.dataset.col);now();list();refocus($('#now'),`[data-col="${b.dataset.col}"]`)}});
function paintCol(p,k){cfg(p).c=k;ring?.color(p.id,p.col[k][2],WALL[p.id][k])}
$('#ring').addEventListener('keydown',e=>{if(e.key=='ArrowLeft'||e.key=='ArrowRight'){e.preventDefault();turnTo(e.key=='ArrowLeft'?-1:1)}});
(window.makeRing?makeRing:async()=>{throw Error('ring.js missing')})($('#cv'),{src:'phones.glb',wall:n=>`img/w-${n}.webp`,calm,phones:P.map(p=>({id:p.id,color:p.col[cfg(p).c][2],wall:WALL[p.id][cfg(p).c]})),onFront:id=>{if(id&&id!=fr){fr=id;now()}},onTap:()=>{const b=$('#turn');b.textContent=b.textContent=='Turn it round'?'See the back':'Turn it round'}})
 .then(r=>{const k=fr;r.set(inRing().map(p=>p.id),k);ring=r;P.forEach(p=>{if(cfg(p).c)paintCol(p,cfg(p).c)});r.intro(4);$('#ring').classList.add('ready')}).catch(e=>console.info('3D is not available here, showing pictures.',e.message));

/* price list */
$('#brands').innerHTML=['All',...new Set(P.map(p=>p.b))].map(b=>`<button data-b="${b=='All'?'':b}">${b}</button>`).join('');
const row=p=>{const o=cfg(p),c=p.col[o.c],on=p.id==S.sel;return`<div class="row ${on?'on':''}" data-id="${p.id}" style="--rt:${c[3]}"><h3><button aria-expanded="${on}" data-row="${p.id}"><span>${p.n}<small>${p.c}</small></span><span class="price">${gh(price(p))}</span></button></h3><div class="fold"><div><div class="bd"><div class="pic"><img src="${img(p,c)}" width="840" height="900" alt="${p.n} in ${c[1].toLowerCase()}" loading="lazy"></div><p class="fx"><b>${p.why}.</b><br>${p.mp}MP camera, ${p.scr} inch screen, ${p.bat.toLocaleString('en-US')} mAh battery.<br>Reaches ${S.city} ${cap(CITY[S.city][0])}.</p><div class="ct"><div class="sw" role="group" aria-label="Color">${sw(p,o.c)}</div><div class="opts" role="group" aria-label="Storage">${opt(p,o.s)}</div><button class="btn" data-add="${p.id}">Add to cart</button></div></div></div></div></div>`};
let shown;
function view(){const p=by(S.sel),c=p.col[cfg(p).c],v=$('#view'),i=$('#vImg'),k=img(p,c);v.style.setProperty('--vt',c[3]);if(k!=shown){shown=k;i.src=k;i.alt=`${p.n} in ${c[1].toLowerCase()}, back and front`;if(!calm)gsap.fromTo(i,{x:46,opacity:0},{x:0,opacity:1,duration:.6,ease:'power3.out',overwrite:true})}}
function list(){const l=P.filter(p=>(!S.from||fits(p))&&(!S.brand||p.b==S.brand)&&(!S.cond||p.c==S.cond)).sort((a,b)=>S.sort=='up'?a.p-b.p:b.p-a.p);
  if(l.length&&!l.some(p=>p.id==S.sel))S.sel=l[0].id;
  $('#shopTitle').textContent=S.from?`Phones${S.need?' for '+NEED[S.need]:''}${S.max<1/0?' under '+gh(S.max):''}`:'Every phone, every price';
  $('#shopSub').innerHTML=S.from||S.brand||S.cond?`${l.length} of ${P.length} phones shown. <button data-all>See all phones</button>`:`${P.length} phones, all tested and ready to send.`;
  $$('#brands button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.b==S.brand));
  $('#list').innerHTML=l.length?l.map(row).join(''):`<div class="zero"><h3>Nothing fits that yet</h3><p>Try another brand, or ask us to find one for you.</p><button class="btn" data-all>See all phones</button></div>`;view()}
const all=()=>{Object.assign(S,{from:false,brand:'',cond:'',need:'',max:1/0});setMax(5);$('[name=need]').checked=true;refit()};
$('#brands').onclick=e=>{const b=e.target.closest('button');if(b){S.brand=b.dataset.b;S.from=false;list()}};
$('#cond').onchange=e=>{S.cond=e.target.value;S.from=false;list()};$('#sort').onchange=e=>{S.sort=e.target.value;list()};
$('#list').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const r=b.closest('.row');if(!r)return;const p=by(r.dataset.id),o=cfg(p);
  if(b.dataset.row){const same=r.classList.contains('on')&&innerWidth<=960;S.sel=p.id;$$('.row').forEach(x=>{const on=x==r&&!same;x.classList.toggle('on',on);$('[data-row]',x).setAttribute('aria-expanded',on)});view()}
  else if(b.dataset.col||b.dataset.st){let k;if(b.dataset.col){paintCol(p,+b.dataset.col);k=`[data-col="${b.dataset.col}"]`}else{o.s=+b.dataset.st;k=`[data-st="${b.dataset.st}"]`}
    const c=p.col[o.c];r.style.setProperty('--rt',c[3]);$('.price',r).textContent=gh(price(p));$('.sw',r).innerHTML=sw(p,o.c);$('.opts',r).innerHTML=opt(p,o.s);const i=$('.pic img',r);i.src=img(p,c);i.alt=`${p.n} in ${c[1].toLowerCase()}`;view();if(p.id==fr)now();refocus(r,k)}});

/* look inside */
const PART=[['Screen','Every corner tapped and swiped. No dead spots, no cheap copies.',6,[52,38]],['Cameras','Photo, video, focus and flash tested, front and back.',29,[21.6,79.5]],['Battery','At least 85% health on like new phones, or we fit a new one.',82,[55,64]],['Board and network','Unlocked and tested with MTN, Telecel and AT SIM cards.',78,[60.5,24.5]],['Body','Graded honestly. You see the condition before you pay.',100,[70,93]]];
const xw=$('#xray'),xi=$('#xr'),xs={v:0},setX=v=>{xs.v=v;xw.style.setProperty('--x',v+'%');xi.value=v};let part=-1;
$('#parts').innerHTML=PART.map((p,i)=>`<button data-part="${i}" aria-pressed="false"><b>${p[0]}</b>${p[1]}</button>`).join('');
function showPart(i){part=i;$$('#parts button').forEach((b,k)=>b.setAttribute('aria-pressed',k==i));const d=$('#dot');if(i<0){d.style.opacity=0;return}const p=PART[i];d.style.left=p[3][0]+'%';d.style.top=p[3][1]+'%';d.style.opacity=1;gsap.to(xs,{v:p[2],duration:calm?0:1,ease:'power3.inOut',overwrite:true,onUpdate:()=>setX(xs.v)});if(calm)setX(p[2])}
$('#parts').onclick=e=>{const b=e.target.closest('button');if(b){showPart(+b.dataset.part);const r=$('#parts');if(r.scrollWidth>r.clientWidth)r.scrollTo({left:b.offsetLeft-r.offsetLeft-(r.clientWidth-b.offsetWidth)/2,behavior:'smooth'})}};
xi.addEventListener('input',()=>{gsap.killTweensOf(xs);setX(+xi.value);showPartOff()});const showPartOff=()=>{part=-1;$('#dot').style.opacity=0;$$('#parts button').forEach(b=>b.setAttribute('aria-pressed','false'))};
if(calm)setX(55);else new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();gsap.to(xs,{v:62,duration:2.2,ease:'power3.inOut',onUpdate:()=>setX(xs.v)})}},{threshold:.45}).observe(xw);

/* one answer */
const W={p:by('galaxy-a55'),c:0,s:0},setP=A[0].p+A[1].p,setSave=30;
function week(){const{p}=W,c=p.col[W.c];$('#week').style.setProperty('--wk',c[3]);$('#wImg').src=img(p,c);$('#wImg').alt=`${p.n} in ${c[1].toLowerCase()}, back and front`;$('#wName').textContent=c[1];$('#wSw').innerHTML=sw(p,W.c);$('#wSt').innerHTML=opt(p,W.s);const on=$('#wSet').checked,b=price(p,W.s);$('#wPrice').textContent=gh(b+(on?setP-setSave:0));$('#wOld').textContent=on?gh(b+setP):''}
$('#week').addEventListener('click',e=>{const b=e.target.closest('[data-col],[data-st]');if(!b)return;const k=b.dataset.col?'col':'st',v=b.dataset[k];W[k=='col'?'c':'s']=+v;week();refocus($('#week'),`[data-${k}="${v}"]`);if(k=='col'&&!calm)gsap.fromTo('#wImg',{y:40,opacity:0},{y:0,opacity:1,duration:.6,ease:'power3.out'})});
$('#wSet').onchange=week;$('#wAdd').onclick=()=>{put({id:W.p.id,c:W.c,s:W.s});if($('#wSet').checked){put({id:'case'});put({id:'glass'})}open()};

/* true size */
const V=['iphone-13','galaxy-a55'];let lay=0;
['#va','#vb'].forEach((s,i)=>{$(s).onchange=e=>{V[i]=e.target.value;versus();$(s).focus()}});
function versus(){const pr=V.map(by),D=V.map(i=>DIM[i]),[a,b]=pr;
  ['#va','#vb'].forEach((s,i)=>$(s).innerHTML=P.map(q=>`<option value="${q.id}" ${q.id==V[i]?'selected':''} ${q.id==V[1-i]?'disabled':''}>${q.n}</option>`).join(''));
  const px=lay?[0,0,9]:[-7.8,.4,8.300],o=D[0][1]*D[0][0]>=D[1][1]*D[1][0]?[0,1]:[1,0];
  $('#bench').classList.toggle('over',!!lay);
  if($$('.flat').length<2)$('#bench').innerHTML='<div class="flat"></div><div class="flat"></div><div class="ccard">Bank<br>card</div>';
  $$('.flat').forEach((f,i)=>{const d=D[i],p=pr[i];f.style.cssText=`--w:${d[0]};--h:${d[1]};--r:${d[2]};--z:${(d[3]-.14).toFixed(2)};--k:${p.col[0][2]};--px:${px[i]};z-index:${o.indexOf(i)}`;f.innerHTML=`<em>${d[1].toFixed(1)} cm tall</em><i><img src="img/w-${WALL[p.id][0]}.webp" alt=""></i>`});
  $('.ccard').style.setProperty('--px',px[2]);
  const R=[['Price',p=>gh(p.p)],['Size',p=>DIM[p.id].slice(0,2).reverse().map(v=>v.toFixed(1)).join(' × ')+' cm'],['Main camera',p=>p.mp+'MP'],['Screen',p=>p.scr+' inch'],['Battery',p=>p.bat.toLocaleString('en-US')+' mAh']],sm=innerWidth<=640;
  $('#spec').innerHTML=R.map(([n,f])=>sm?`<div class="lb">${n}</div><div>${f(a)}</div><div class="r">${f(b)}</div>`:`<div>${f(a)}</div><div class="lb">${n}</div><div class="r">${f(b)}</div>`).join('')+`<div class="ac"><button class="btn" data-add="${a.id}">Add ${a.n}</button></div><div class="lb ac"></div><div class="ac r"><button class="btn" data-add="${b.id}">Add ${b.n}</button></div>`;
  const[lo,hi]=a.p<=b.p?[a,b]:[b,a];$('#verdict').textContent=`Get the ${lo.n} for ${lo.as}. Pay ${gh(hi.p-lo.p)} more for the ${hi.n} if you want ${hi.as}.`}
$$('[data-lay]').forEach(b=>b.onclick=()=>{lay=+b.dataset.lay;$$('[data-lay]').forEach(x=>x.setAttribute('aria-pressed',x==b));versus()});
matchMedia('(max-width:640px)').addEventListener('change',versus);

/* trade in */
const T={n:'galaxy-s24',m:0,s:1,c:0},TS=[['64GB',.9],['128GB',1],['256GB',1.12]],TC=[['Like new',1],['Some marks',.78],['Cracked',.42]];
$('#tm').innerHTML=TRADE.map((t,i)=>`<option value="${i}">${t[0]}</option>`).join('');$('#tn').innerHTML=P.map(p=>`<option value="${p.id}" ${p.id==T.n?'selected':''}>${p.n}</option>`).join('');
const worth=()=>Math.round(TRADE[T.m][1]*TS[T.s][1]*TC[T.c][1]/10)*10,num={a:0,b:0,c:0};
function trade(){[['#ts',TS,'s'],['#tc',TC,'c']].forEach(([q,l,k])=>$(q).innerHTML=l.map((x,i)=>`<button type="button" data-k="${k}" data-i="${i}" aria-pressed="${T[k]==i}">${x[0]}</button>`).join(''));
  const a=by(T.n).p,b=Math.min(worth(),a),put=()=>{$('#tnP').textContent=gh(num.a);$('#tv').textContent=gh(num.b);$('#tp').textContent=gh(num.c)};
  if(calm){Object.assign(num,{a,b,c:a-b});put()}else gsap.to(num,{a,b,c:a-b,duration:.6,ease:'power2.out',overwrite:true,onUpdate:put})}
$('#tm').onchange=e=>{T.m=+e.target.value;trade()};$('#tn').onchange=e=>{T.n=e.target.value;trade()};
$('#tform').onclick=e=>{const b=e.target.closest('[data-k]');if(b){T[b.dataset.k]=+b.dataset.i;trade();refocus($('#tform'),`[data-k="${b.dataset.k}"][data-i="${b.dataset.i}"]`)}};
$('#tform').onsubmit=e=>{e.preventDefault();S.credit={n:TRADE[T.m][0],v:worth()};if(!S.cart.some(i=>i.id==T.n))put({id:T.n,c:0,s:0});draw();open()};

/* delivery map */
$('#pins').innerHTML=Object.entries(PIN).map(([n,[x,y,dx,dy,an]])=>`<g data-pin="${n}"><circle cx="${x}" cy="${y}" r="6"/><text x="${x+dx}" y="${y+dy}" text-anchor="${an}">${n}</text><circle class="hot" cx="${x}" cy="${y}" r="${n=='Accra'||n=='Tema'?12:26}"/></g>`).join('');
const van={t:0};
function city(first){$('#cities').innerHTML=Object.keys(CITY).map(c=>`<button data-city="${c}" aria-pressed="${c==S.city}">${c}</button>`).join('');const c=CITY[S.city];$('#eDay').textContent=c[0];$('#eTxt').textContent=`${c[2]} ${c[1]?`Delivery is ${gh(c[1])}, or free when you spend ${gh(FREE)}.`:'Delivery is free.'}`;
  $$('#pins g').forEach(g=>g.classList.toggle('on',g.dataset.pin==S.city||g.dataset.pin=='Accra'));
  const[x0,y0]=PIN.Accra,[x,y]=PIN[S.city],r=$('#rt'),v=$('#van'),q=Math.hypot(x-x0,y-y0);r.setAttribute('d',`M${x0} ${y0}Q${(x0+x)/2+(y-y0)*.22} ${(y0+y)/2-(x-x0)*.22-(q>150?20:0)} ${x} ${y}`);const L=q<1?0:r.getTotalLength();r.style.strokeDasharray=L||1;
  const at=()=>{const p=L?r.getPointAtLength(L*van.t):{x:x0,y:y0};v.setAttribute('cx',p.x);v.setAttribute('cy',p.y);r.style.strokeDashoffset=L*(1-van.t)};r.style.opacity=L?1:0;
  gsap.killTweensOf(van);if(calm||!L||first){van.t=1;at()}else{van.t=0;gsap.to(van,{t:1,duration:1.2,ease:'power2.inOut',onUpdate:at})}
  if(!first&&!calm)gsap.from('#eDay',{y:26,opacity:0,duration:.5,ease:'power3.out',overwrite:true})}
const setCity=n=>{S.city=n;city();draw();list()};
$('#cities').onclick=e=>{const b=e.target.closest('button');if(b){setCity(b.dataset.city);refocus($('#cities'),`[data-city="${S.city}"]`)}};
$('#pins').addEventListener('click',e=>{const g=e.target.closest('g');if(g)setCity(g.dataset.pin)});

/* price alert */
$('#ds').innerHTML=P.map(p=>`<option value="${p.id}">${p.n}</option>`).join('');$('#ds').value='camon-30';
const alertP=()=>{const p=by($('#ds').value);$('#dT').textContent=p.n;$('#drop').style.setProperty('--dt',p.col[0][3])};$('#ds').onchange=alertP;
$('#dform').onsubmit=e=>{e.preventDefault();$('#dn').value='';toast('Design preview. Numbers will be saved to your customer list.')};

/* cart: same rules as version 1 */
const key=i=>[i.id,i.c,i.s].join();
function put(i){const f=S.cart.find(x=>key(x)==key(i));f?f.q++:S.cart.push({...i,q:1});draw()}
function calc(){const ph=S.cart.filter(i=>by(i.id)),n=S.cart.reduce((a,i)=>a+i.q,0),hasPhone=ph.length>0;let sub=0;S.cart.forEach(i=>{const p=by(i.id);sub+=i.q*(p?price(p,i.s):A.find(a=>a.id==i.id).p)});
  const aS=S.cart.filter(i=>!by(i.id)).reduce((s,i)=>s+i.q*A.find(a=>a.id==i.id).p,0),save=hasPhone?Math.round(aS*SETOFF):0,after=sub-save,ship=!n?0:after>=FREE?0:CITY[S.city][1],cr=hasPhone&&S.credit?Math.min(S.credit.v,after):0;return{n,sub,save,after,ship,cr,tot:after+ship-cr,ph}}
const qty=(i,k,nm)=>`<span class="qty"><button data-d="-1" data-k="${k}" aria-label="${i.q>1?'One less':'Remove'} ${nm}">−</button><span>${i.q}</span><button data-d="1" data-k="${k}" aria-label="One more ${nm}">+</button></span>`;
function draw(){const t=calc();$$('[data-count]').forEach(c=>c.textContent=t.n);const last=t.ph.at(-1),lp=last&&by(last.id),body=$('#cBody'),sc=body.scrollTop,sum=$('#cSum');
  body.style.setProperty('--t2',lp?lp.col[last.c][3]:'#ececec');
  if(!t.n){body.innerHTML=`<div class="none"><h3>It is empty for now</h3><p>${S.credit?`Your ${S.credit.n} is worth up to ${gh(S.credit.v)}. Add a phone to use it.`:'These three are easy places to start.'}</p>${['redmi-note-13','galaxy-a55','iphone-13'].map(id=>{const p=by(id);return`<div class="pop" style="--t2:${p.col[0][3]}"><img src="${img(p)}" width="840" height="900" alt=""><div><b>${p.n}</b><br>${gh(p.p)}</div><button class="btn" data-add="${id}" aria-label="Add ${p.n}">Add</button></div>`}).join('')}</div>`;sum.innerHTML='';sum.style.display='none';return}
  sum.style.display='';const left=FREE-t.after,free=left<=0||!CITY[S.city][1];
  const extra=S.cart.filter(i=>!A.some(a=>a.id==i.id&&i.q==1)); /* single add-ons live in the switches below */
  body.innerHTML=extra.map(i=>{const k=S.cart.indexOf(i),p=by(i.id);if(!p){const a=A.find(x=>x.id==i.id);return`<div class="sm1"><img src="../img/acc-${a.id}.webp" width="600" height="600" alt=""><div><b>${a.n}</b><small>${a.s}</small></div>${qty(i,k,a.n)}<span class="p">${gh(i.q*a.p)}</span></div>`}const c=p.col[i.c];return i==last?`<div class="main it" style="--t2:${c[3]}"><div class="im"><img src="${img(p,c)}" width="840" height="900" alt=""></div><div class="ln1"><b>${p.n}</b><strong>${gh(i.q*price(p,i.s))}</strong><small>${c[1]}, ${p.st[i.s][0]}, ${p.c.toLowerCase()}</small>${qty(i,k,p.n)}</div></div>`:`<div class="sm1 it"><img src="${img(p,c)}" width="840" height="900" alt=""><div><b>${p.n}</b><small>${c[1]}, ${p.st[i.s][0]}</small></div>${qty(i,k,p.n)}<span class="p">${gh(i.q*price(p,i.s))}</span></div>`}).join('')+
  `<div class="free">${free?`<b>Free delivery to ${S.city}.</b> ${CITY[S.city][0]=='Today'?'It can arrive today.':'It arrives '+cap(CITY[S.city][0])+'.'}`:`Add <b>${gh(left)}</b> more for free delivery to ${S.city}`}<i style="--w:${free?1:Math.min(1,t.after/FREE)}"></i></div>`+
  `<div class="kit"><h3>${lp?`Finish your ${lp.n}`:'Add to your order'}</h3><p>${lp?'15% off all of these because you are buying a phone.':'Get 15% off these when you add a phone.'}</p>${A.map(a=>{const h=S.cart.find(i=>i.id==a.id);if(h&&h.q>1)return'';return`<label class="ad"><span class="im"><img src="../img/acc-${a.id}.webp" width="600" height="600" alt=""></span><span><b>${a.n}</b><span>${lp?`${gh(a.p*(1-SETOFF))}<s>${gh(a.p)}</s>`:gh(a.p)}</span></span><span class="tog"><input type="checkbox" data-acc="${a.id}" ${h?'checked':''} aria-label="Add ${a.n}"><i></i></span></label>`}).join('')}</div>`;
  body.scrollTop=sc;
  sum.innerHTML=(t.save?`<p><span>You save on accessories</span><span>−${gh(t.save)}</span></p>`:'')+(t.cr?`<p><span>Your ${S.credit.n}<button data-nocredit>Remove</button></span><span>−${gh(t.cr)}</span></p>`:'')+`<p><span>Delivery to ${S.city}</span><span>${t.ship?gh(t.ship):'Free'}</span></p><p class="tot"><span>Total</span><span>${gh(t.tot)}</span></p><button class="btn" data-pay>Pay ${gh(t.tot)} with MoMo or card</button><small>12 months warranty. 7 days to return it.</small>`}
let back;const cart=$('#cart');
$('#cBody').addEventListener('change',e=>{const id=e.target.dataset.acc;if(!id)return;const k=S.cart.findIndex(i=>i.id==id);k<0?S.cart.push({id,q:1}):S.cart.splice(k,1);draw();refocus(cart,`[data-acc="${id}"]`)});
function open(){if(document.body.classList.contains('open'))return;back=document.activeElement;document.body.classList.add('open');cart.inert=false;$('#cBody').scrollTop=0;lenis?.stop();setTimeout(()=>$('header button',cart).focus(),60)}
function shut(){document.body.classList.remove('open');cart.inert=true;lenis?.start();back?.isConnected&&back.focus({preventScroll:true})}
addEventListener('keydown',e=>{if(!document.body.classList.contains('open'))return;if(e.key=='Escape')shut();if(e.key=='Tab'){const f=$$('button,input',cart),a=f[0],z=f.at(-1);if(e.shiftKey&&document.activeElement==a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement==z){e.preventDefault();a.focus()}}});
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3800)};

document.addEventListener('click',e=>{const b=e.target.closest('button,a,[data-close]');if(!b)return;const d=b.dataset;
  if('open'in d)open();else if('close'in d)shut();
  else if(d.add){const p=by(d.add),o=cfg(p);put({id:p.id,c:o.c,s:o.s});open();$('#cBody').scrollTop=0}
  else if(d.d){const i=S.cart[+d.k];i.q+=+d.d;if(i.q<1)S.cart.splice(+d.k,1);draw();($(`[data-k="${d.k}"][data-d="${d.d}"]`,cart)||$('header button',cart)).focus()}
  else if('nocredit'in d){S.credit=null;draw();$('header button',cart).focus()}
  else if('pay'in d)toast('This is a design preview. MoMo and card payment connect here.');
  else if('wa'in d)toast('Your WhatsApp chat opens here once we add your number.');
  else if(d.fm){S.need='';$('[name=need]').checked=true;setMax(+d.fm);refit();goTo('#shop')}
  else if(d.fb){all();S.brand=d.fb;list();goTo('#shop')}
  else if('all'in d){all();if(b.closest('footer'))goTo('#shop')}});

/* footer name in the ten phone colors */
$('#word').innerHTML=[...'kasafone'].map((l,i)=>`<i style="--k:${['#f3e676','#8fdcc0','#f0506e','#6ea8dc','#c7b3ee','#e8763a','#cba970','#f0bfc6'][i]}" aria-hidden="true">${l}</i>`).join('');
if(!calm&&matchMedia('(hover:hover)').matches){const w=$$('#word i');$('#word').addEventListener('pointermove',e=>w.forEach(i=>{const r=i.getBoundingClientRect(),k=Math.max(0,1-Math.abs(e.clientX-r.left-r.width/2)/(r.width*1.6));i.style.transform=`translateY(${-14*k}%)`}));$('#word').addEventListener('pointerleave',()=>w.forEach(i=>i.style.transform=''))}

/* header, mobile bar, notes */
const hd=$('.top'),bar=$('#mbar'),hero=$('#hero'),shop=$('#shop'),onS=()=>{const h=hero.getBoundingClientRect().bottom;hd.classList.toggle('off',h<76);bar.classList.toggle('on',h<0&&shop.getBoundingClientRect().bottom<innerHeight*.4)};addEventListener('scroll',onS,{passive:true});
$$('[data-note]').forEach(s=>{const[h,t]=s.dataset.note.split('|'),d=document.createElement('div');d.className='note';d.innerHTML=`<b>${h}</b>${t}`;s.prepend(d)});
const why=$('#why'),notes=v=>{document.body.classList.toggle('notes',v);why.setAttribute('aria-pressed',v);why.textContent=v?'Hide notes':'Why this layout?'};why.onclick=()=>notes(!document.body.classList.contains('notes'));document.body.classList.add('showwhy');

now();list();week();versus();trade();city(true);alertP();draw();onS();
if(new URLSearchParams(location.search).get('notes')=='1')notes(true);
