/* Sample data. Change names, prices and colors here. All prices are in Ghana cedis. */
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

const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const gh=v=>'GH₵'+Math.round(v).toLocaleString('en-US'),by=id=>P.find(p=>p.id===id),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const img=(p,c)=>`img/${p.id}-${(c||p.col[0])[0]}.webp`;
const S={need:'photos',max:4500,brand:'',cond:'',sort:'up',from:true,city:'Accra',credit:null,cart:[]};
const small=()=>innerWidth<=640;

/* smooth scroll */
let lenis;if(!calm&&window.Lenis&&matchMedia('(pointer:fine)').matches){lenis=new Lenis({lerp:.12,anchors:true});gsap.ticker.add(t=>lenis.raf(t*1e3));gsap.ticker.lagSmoothing(0)}
const goTo=s=>{const e=$(s);lenis?(lenis.resize(),lenis.scrollTo(e,{duration:1.1,force:true})):e.scrollIntoView({behavior:calm?'auto':'smooth'})};

/* hero line-up */
const line=$('#line');
line.innerHTML=P.map(p=>`<button class="up no" role="listitem" data-q="${p.id}" aria-label="${p.n}, ${gh(p.p)}. See options"><span class="in"><span class="pt">${p.n.replace('Infinix ','')}<b>${gh(p.p)}</b></span><img src="img/hero-${p.id}.webp" width="470" height="900" alt=""></span></button>`).join('');
const fits=p=>p.tags.includes(S.need)&&p.p<=S.max;
function lineup(first){
  const H=line.clientHeight,ups=$$('.up');let k=0;
  ups.forEach((u,i)=>{const ok=fits(P[i]);u.classList.toggle('no',!ok);u.tabIndex=ok?0:-1;u.toggleAttribute('aria-hidden',!ok);
    const wave=[.0,.09,.03,.12,.05][k%5];if(ok)k++;
    const y=ok?H*wave:H*(.8+.05*Math.sin(i*1.9));
    gsap.to($('.in',u),{y,duration:calm?0:(first?1.25:.8),delay:calm?0:i*(first?.06:.025),ease:'elastic.out(1,.72)',overwrite:true})});
  $('#show').textContent=k==1?'Show my 1 phone':`Show my ${k} phones`;if(small())line.scrollTo({left:0});
}
const NEED={photos:'great photos',battery:'long battery',gaming:'gaming',everyday:'everyday use'};
$('#need').onchange=e=>{S.need=e.target.value;$('#needT').textContent=NEED[S.need];S.from=true;lineup();grid()};
$('#max').onchange=e=>{S.max=+e.target.value;$('#maxT').textContent=e.target.selectedOptions[0].text;S.from=true;lineup();grid()};
let rz,lw=innerWidth;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(innerWidth!=lw||!small()){lw=innerWidth;lineup();size()}},150)});

/* shop grid */
const pickd={};const cfg=p=>pickd[p.id]??={c:0,s:0};
const sw=(p,i)=>p.col.map((c,k)=>`<button data-col="${k}" aria-pressed="${k==i}" aria-label="${c[1]}" title="${c[1]}"><i style="--c:${c[2]}"></i></button>`).join('');
const card=p=>{const o=cfg(p),c=p.col[o.c];return `<article class="card" data-id="${p.id}" style="--t:${c[3]}"><button class="pic" data-q="${p.id}" aria-label="See ${p.n} details"><span class="cond">${p.c}</span><img src="${img(p,c)}" width="840" height="900" alt="${p.n} in ${c[1].toLowerCase()}" loading="lazy"></button><h3>${p.n}</h3><p class="for">${p.why}</p><div class="row"><div class="sw" role="group" aria-label="Color">${sw(p,o.c)}</div><select class="st" aria-label="Storage for ${p.n}">${p.st.map((s,i)=>`<option value="${i}" ${i==o.s?'selected':''}>${s[0]}</option>`).join('')}</select></div><div class="row"><span class="price">${gh(p.p+p.st[o.s][1])}</span></div><button class="btn" data-add="${p.id}">Add to cart</button></article>`};
$('#brands').innerHTML=['All',...new Set(P.map(p=>p.b))].map(b=>`<button data-b="${b=='All'?'':b}">${b}</button>`).join('');
function grid(){
  let l=P.filter(p=>(!S.from||fits(p))&&(!S.brand||p.b==S.brand)&&(!S.cond||p.c==S.cond)).sort((a,b)=>S.sort=='up'?a.p-b.p:b.p-a.p);
  const money=S.max<9e4?` under ${gh(S.max)}`:'';
  $('#shopTitle').textContent=S.from?`Phones for ${NEED[S.need]}${money}`:'All phones in stock';
  $('#shopSub').innerHTML=S.from?`${l.length} of ${P.length} phones fit. <button data-clear style="text-decoration:underline;font-weight:700;min-height:44px">See all phones</button>`:`${l.length} phones, all tested and ready to send.`;
  $$('#brands button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.b==S.brand));$$('#conds button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c==S.cond));
  $('#grid').innerHTML=l.map(card).join('')+`<div class="aid"><div><h3>${l.length?'Not sure which one?':'Nothing fits that yet'}</h3><p>${l.length?'Tell us what you use your phone for and your budget. A person will reply with one or two choices, not ten.':'Try another brand or see all phones. You can also ask us to find one for you.'}</p></div>${l.length?'<button class="btn dark" data-wa>Ask on WhatsApp</button>':'<button class="btn dark" data-clear>See all phones</button>'}</div>`;
  if(!calm)gsap.from('#grid>*',{opacity:0,y:18,duration:.45,stagger:.03,ease:'power2.out',clearProps:'opacity,transform'});
}
const all=()=>{Object.assign(S,{from:false,brand:'',cond:''});grid()};
$('#brands').onclick=e=>{const b=e.target.closest('button');if(b){S.brand=b.dataset.b;S.from=false;grid()}};
$('#conds').onclick=e=>{const b=e.target.closest('button');if(b){S.cond=S.cond==b.dataset.c?'':b.dataset.c;S.from=false;grid()}};
$('#sort').onchange=e=>{S.sort=e.target.value;grid()};
$('#grid').addEventListener('change',e=>{if(e.target.matches('.st')){const a=e.target.closest('.card'),p=by(a.dataset.id);cfg(p).s=+e.target.value;$('.price',a).textContent=gh(p.p+p.st[cfg(p).s][1])}});
$('#grid').addEventListener('click',e=>{const b=e.target.closest('[data-col]');if(!b)return;const a=b.closest('.card'),p=by(a.dataset.id),c=p.col[cfg(p).c=+b.dataset.col];a.style.setProperty('--t',c[3]);$$('[data-col]',a).forEach(x=>x.setAttribute('aria-pressed',x==b));const i=$('.pic img',a);i.src=img(p,c);i.alt=`${p.n} in ${c[1].toLowerCase()}`});

/* quick view */
const dlg=$('#quick'),X='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>';
function quick(id){const p=by(id),o=cfg(p),c=p.col[o.c];dlg.dataset.id=id;
  $('#qBody').innerHTML=`<button class="x" data-x aria-label="Close">${X}</button><div class="qv" style="--t:${c[3]}"><div class="pic"><img src="${img(p,c)}" width="840" height="900" alt="${p.n} in ${c[1].toLowerCase()}"></div><div class="inf"><div><h2 id="qName">${p.n}</h2><p>${p.c}. ${p.why}.</p></div><fieldset><legend>Color: <b>${c[1]}</b></legend><div class="sw">${sw(p,o.c)}</div></fieldset><fieldset><legend>Storage</legend><div class="opts">${p.st.map((s,i)=>`<button data-st="${i}" aria-pressed="${i==o.s}">${s[0]}</button>`).join('')}</div></fieldset><ul><li>Main camera<b>${p.mp}MP</b></li><li>Screen<b>${p.scr} inch</b></li><li>Battery<b>${p.bat.toLocaleString('en-US')} mAh</b></li><li>Delivery to ${S.city}<b>${CITY[S.city][0]}</b></li></ul><div class="pay"><p><b>${gh(p.p+p.st[o.s][1])}</b></p><button class="btn" data-add="${id}">Add to cart</button></div></div></div>`;
  if(!dlg.open){dlg.showModal();lenis?.stop()}}
dlg.addEventListener('close',()=>{if(!document.body.classList.contains('open'))lenis?.start()});
dlg.addEventListener('click',e=>{const p=by(dlg.dataset.id),b=e.target.closest('button');if(e.target==dlg||b?.hasAttribute('data-x'))return dlg.close();if(!b)return;
  let k;if(b.dataset.col){cfg(p).c=+b.dataset.col;k=`[data-col="${b.dataset.col}"]`}else if(b.dataset.st){cfg(p).s=+b.dataset.st;k=`[data-st="${b.dataset.st}"]`}if(k){quick(p.id);$(k,dlg).focus();const o=$(`.card[data-id="${p.id}"]`);if(o)o.outerHTML=card(p)}});

/* pick of the week */
const W={p:by('galaxy-a55'),c:0,s:0},setP=A[0].p+A[1].p,setSave=30;
function week(){const {p}=W,c=p.col[W.c];$('#week').style.setProperty('--wk',c[3]);$('#wImg').src=img(p,c);$('#wImg').alt=`${p.n} in ${c[1].toLowerCase()}, back and front`;$('#wName').textContent=c[1];
  $('#wSw').innerHTML=sw(p,W.c);$('#wSt').innerHTML=p.st.map((s,i)=>`<button data-st="${i}" aria-pressed="${i==W.s}">${s[0]}</button>`).join('');
  const on=$('#wSet').checked,b=p.p+p.st[W.s][1];$('#wPrice').textContent=gh(b+(on?setP-setSave:0));$('#wOld').textContent=on?gh(b+setP):''}
$('#week').addEventListener('click',e=>{const b=e.target.closest('[data-col],[data-st]');if(!b)return;const k=b.dataset.col?'col':'st',v=b.dataset[k];W[k=='col'?'c':'s']=+v;week();$(`#week [data-${k}="${v}"]`).focus();if(k=='col'&&!calm)gsap.fromTo('#wImg',{x:-30,opacity:.3},{x:0,opacity:1,duration:.55,ease:'power3.out'})});
$('#wSet').onchange=week;
$('#wAdd').onclick=()=>{put({id:W.p.id,c:W.c,s:W.s});if($('#wSet').checked){put({id:'case'});put({id:'glass'})}open()};

/* compare */
const V=['camon-30','galaxy-a55'];
function versus(){const [a,b]=V.map(by),m=(k,f,hi)=>{const x=a[k],y=b[k],t=Math.max(x,y),w=hi==2?-1:hi?(x>y?0:y>x?1:-1):(x<y?0:y<x?1:-1);return [x,y].map((v,i)=>`<div class="val ${i?'':'l'} ${w==i?'win':''}"><i style="width:${v/t*52}%"></i><span>${f(v)}</span></div>`)};
  const R=[['Price',m('p',gh)],['Main camera',m('mp',v=>v+'MP',2)],['Screen',m('scr',v=>v+' inch',1)],['Battery',m('bat',v=>v.toLocaleString('en-US')+' mAh',1)]];
  const side=(p,i)=>`<div class="side"><div class="pic" style="--t:${p.col[0][3]}"><img src="${img(p)}" width="840" height="900" alt="${p.n}" loading="lazy"></div><select data-v="${i}" aria-label="Phone ${i+1}">${P.map(q=>`<option value="${q.id}" ${q==p?'selected':''} ${q.id==V[1-i]?'disabled':''}>${q.n}</option>`).join('')}</select></div>`;
  $('#vs').innerHTML=side(a,0)+'<div class="mid" aria-hidden="true">or</div>'+side(b,1)+R.map(r=>small()?`<div class="lab">${r[0]}</div>${r[1].join('')}`:`${r[1][0]}<div class="lab">${r[0]}</div>${r[1][1]}`).join('')+[a,b].map((p,i)=>`<div class="act"><button class="btn ${i?'':'dark'}" data-add="${p.id}">Add ${p.n}</button></div>`).join(small()?'':'<div></div>');
  const [lo,hi]=a.p<=b.p?[a,b]:[b,a];$('#verdict').textContent=`Get the ${lo.n} for ${lo.as}. Pay ${gh(hi.p-lo.p)} more for the ${hi.n} if you want ${hi.as}.`}
$('#vs').addEventListener('change',e=>{const i=+e.target.dataset.v;V[i]=e.target.value;versus();$(`[data-v="${i}"]`).focus()});
matchMedia('(max-width:640px)').addEventListener('change',versus);

/* trade in */
const T={m:0,s:0,c:0},TS=[['64GB',.9],['128GB',1],['256GB',1.12]],TC=[['Like new',1],['Some marks',.78],['Cracked',.42]];T.s=1;
$('#tm').innerHTML=TRADE.map((t,i)=>`<option value="${i}">${t[0]}</option>`).join('');
const worth=()=>Math.round(TRADE[T.m][1]*TS[T.s][1]*TC[T.c][1]/10)*10,num={v:0};
function trade(){[['#ts',TS,'s'],['#tc',TC,'c']].forEach(([q,l,k])=>$(q).innerHTML=l.map((x,i)=>`<button type="button" data-k="${k}" data-i="${i}" aria-pressed="${T[k]==i}">${x[0]}</button>`).join(''));
  gsap.to(num,{v:worth(),duration:calm?0:.5,ease:'power2.out',overwrite:true,onUpdate:()=>$('#tv').textContent=gh(num.v)});if(calm)$('#tv').textContent=gh(worth())}
$('#tm').onchange=e=>{T.m=+e.target.value;trade()};
$('#tform').onclick=e=>{const b=e.target.closest('[data-k]');if(b){T[b.dataset.k]=+b.dataset.i;trade();$(`[data-k="${b.dataset.k}"][data-i="${b.dataset.i}"]`).focus()}};
$('#tform').onsubmit=e=>{e.preventDefault();S.credit={n:TRADE[T.m][0],v:worth()};draw();if(S.cart.some(i=>by(i.id)))open();else{toast(`${gh(S.credit.v)} saved for your order. Now choose your new phone.`);all();goTo('#shop')}};

/* delivery */
function city(){$('#cities').innerHTML=Object.keys(CITY).map(c=>`<button data-city="${c}" aria-pressed="${c==S.city}">${c}</button>`).join('');const c=CITY[S.city];$('#eDay').textContent=c[0];$('#eTxt').textContent=`${c[2]} ${c[1]?`Delivery is ${gh(c[1])}, or free when you spend ${gh(FREE)}.`:'Delivery is free.'}`}
$('#cities').onclick=e=>{const b=e.target.closest('button');if(b){S.city=b.dataset.city;city();draw();$(`[data-city="${S.city}"]`).focus();if(!calm)gsap.from('#eDay',{y:24,opacity:0,duration:.45,ease:'power3.out'})}};

/* cart */
const key=i=>[i.id,i.c,i.s].join();
function put(i){const f=S.cart.find(x=>key(x)==key(i));f?f.q++:S.cart.push({...i,q:1});draw()}
function calc(){const ph=S.cart.filter(i=>by(i.id)),n=S.cart.reduce((a,i)=>a+i.q,0),hasPhone=ph.length>0;let sub=0;S.cart.forEach(i=>{const p=by(i.id);sub+=i.q*(p?p.p+p.st[i.s][1]:A.find(a=>a.id==i.id).p)});
  const acc=S.cart.filter(i=>!by(i.id)),aS=acc.reduce((s,i)=>s+i.q*A.find(a=>a.id==i.id).p,0),save=hasPhone?Math.round(aS*SETOFF):0,after=sub-save,ship=!n?0:after>=FREE?0:CITY[S.city][1],cr=hasPhone&&S.credit?Math.min(S.credit.v,after):0;return{n,sub,save,after,ship,cr,hasPhone,tot:after+ship-cr,ph}}
function draw(){const t=calc();$$('[data-count]').forEach(c=>c.textContent=t.n);const last=t.ph.at(-1),lp=last&&by(last.id);
  const left=FREE-t.after,free=left<=0||!CITY[S.city][1];
  const have=new Set(S.cart.map(i=>i.id)),ups=A.filter(a=>!have.has(a.id));
  const body=$('#cBody'),sc=body.scrollTop;
  if(!t.n){body.innerHTML=`<div class="none"><h3>It is empty for now</h3><p>${S.credit?`Your ${S.credit.n} is worth up to ${gh(S.credit.v)}. Add a phone to use it.`:'These three are easy places to start.'}</p>${['redmi-note-13','galaxy-a55','iphone-13'].map(id=>{const p=by(id);return`<div class="pop"><img src="${img(p)}" width="840" height="900" alt=""><div><b>${p.n}</b><br>${gh(p.p)}</div><button data-add="${id}" aria-label="Add ${p.n}">Add</button></div>`}).join('')}</div>`;$('#cSum').innerHTML='';$('#cSum').style.display='none';return}
  $('#cSum').style.display='';
  body.innerHTML=`<div class="prog">${free?`<b>Free delivery to ${S.city}.</b> ${CITY[S.city][0]=='Today'?'It can arrive today.':'It arrives '+CITY[S.city][0].toLowerCase()+'.'}`:`Add <b>${gh(left)}</b> more for free delivery to ${S.city}`}<i style="--w:${free?1:Math.min(1,t.after/FREE)}"></i></div>`+
  S.cart.map((i,k)=>{const p=by(i.id),a=!p&&A.find(x=>x.id==i.id),c=p&&p.col[i.c],nm=p?p.n:a.n;return`<div class="it" style="--t:${p?c[3]:'var(--mist)'}"><div class="th"><img src="${p?img(p,c):`img/acc-${a.id}.webp`}" width="840" height="900" alt=""></div><div><b>${nm}</b><small>${p?`${c[1]}, ${p.st[i.s][0]}, ${p.c.toLowerCase()}`:a.s}</small><br><span class="qty"><button data-d="-1" data-k="${k}" aria-label="${i.q>1?'One less':'Remove'} ${nm}">−</button><span>${i.q}</span><button data-d="1" data-k="${k}" aria-label="One more ${nm}">+</button></span></div><span class="p">${gh(i.q*(p?p.p+p.st[i.s][1]:a.p))}</span></div>`}).join('')+
  (ups.length?`<div class="more"><h3>${lp?`Goes with your ${lp.n}`:'Add to your order'}</h3><p>${lp?'15% off everything here because you are buying a phone.':'Get 15% off these when you add a phone.'}</p><div class="ups">${ups.map(a=>`<div class="up1"><img src="img/acc-${a.id}.webp" width="600" height="600" alt=""><b>${a.n}</b><p>${lp?`${gh(a.p*(1-SETOFF))}<s>${gh(a.p)}</s>`:gh(a.p)}</p><button data-acc="${a.id}" aria-label="Add ${a.n}">Add</button></div>`).join('')}</div></div>`:'');
  body.scrollTop=sc;
  $('#cSum').innerHTML=(t.save?`<p class="cr"><span>Accessory saving</span><span>−${gh(t.save)}</span></p>`:'')+(t.cr?`<p class="cr"><span>Your ${S.credit.n}<button data-nocredit>Remove</button></span><span>−${gh(t.cr)}</span></p>`:'')+`<p><span>Delivery to ${S.city}</span><span>${t.ship?gh(t.ship):'Free'}</span></p><p class="tot"><span>Total</span><span>${gh(t.tot)}</span></p><button class="btn" data-pay>Pay ${gh(t.tot)} with MoMo or card</button><small>12 months warranty. 7 days to return it.</small>`}
let back;const cart=$('#cart');
function open(){if(dlg.open)dlg.close();back=document.activeElement;document.body.classList.add('open');cart.inert=false;lenis?.stop();setTimeout(()=>$('header button',cart).focus(),60)}
function shut(){document.body.classList.remove('open');cart.inert=true;lenis?.start();back?.isConnected&&back.focus({preventScroll:true})}
addEventListener('keydown',e=>{if(!document.body.classList.contains('open'))return;if(e.key=='Escape')shut();if(e.key=='Tab'){const f=$$('button',cart),a=f[0],z=f.at(-1);if(e.shiftKey&&document.activeElement==a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement==z){e.preventDefault();a.focus()}}});
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3800)};

document.addEventListener('click',e=>{const b=e.target.closest('button,a,[data-close]');if(!b)return;const d=b.dataset;
  if('open'in d)open();else if('close'in d)shut();
  else if(d.q)quick(d.q);
  else if(d.add){const p=by(d.add),o=cfg(p);put({id:p.id,c:o.c,s:o.s});if(document.body.classList.contains('open'))$('header button',cart).focus();else open()}
  else if(d.acc){put({id:d.acc});$('header button',cart).focus()}
  else if(d.d){const i=S.cart[+d.k];i.q+=+d.d;if(i.q<1)S.cart.splice(+d.k,1);draw();($(`[data-k="${d.k}"][data-d="${d.d}"]`,cart)||$('header button',cart)).focus()}
  else if('nocredit'in d){S.credit=null;draw();$('header button',cart).focus()}
  else if('pay'in d)toast('This is a design preview. MoMo and card payment connect here.');
  else if('wa'in d)toast('Your WhatsApp chat opens here once we add your number.');
  else if(d.fb||d.fm){Object.assign(S,{from:false,brand:d.fb||'',cond:''});if(d.fm){S.from=true;S.need='everyday';S.max=+d.fm;$('#need').value=S.need;$('#max').value=d.fm;$('#needT').textContent=NEED[S.need];$('#maxT').textContent=gh(S.max);lineup()}grid();goTo('#shop')}
  else if('clear'in d||'all'in d){all();if('go'in d)goTo('#shop')}
});
$('#dform').onsubmit=e=>{e.preventDefault();e.target.reset();toast('Design preview. Numbers will be saved to your customer list.')};

/* phone opens as you scroll */
const FN=48,cv=$('#cv'),cx=cv.getContext('2d'),fr=[],sec=$('#checked'),steps=$$('#steps li'),tag=$('#tag');let pts=null,cur=-1,asked=false;
const load=()=>{if(asked)return;asked=true;fetch('img/open/points.json').then(r=>r.json()).then(j=>{pts=j;paint(true)});const order=[...Array(FN).keys()].sort((a,b)=>(a%6?1:0)-(b%6?1:0));order.forEach(i=>{const m=new Image;m.onload=()=>{fr[i]=m;paint(true)};m.src=`img/open/${String(i).padStart(2,'0')}.webp`})};
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){load();o.disconnect()}},{rootMargin:'1800px'}).observe(sec);
const near=f=>{for(let d=0;d<FN;d++){if(fr[f-d])return fr[f-d];if(fr[f+d])return fr[f+d]}};
const SP=[['disp','Screen'],['bat','Battery'],['pcb','Board'],['cam','Cameras'],['back','Back']];
let stageW=0,stageH=0,ox=0,oy=0;
function size(){const r=cv.getBoundingClientRect(),k=Math.min(r.width/1000,r.height/800);stageW=1000*k;stageH=800*k;ox=(r.width-stageW)/2;oy=(r.height-stageH)/2;paint(true)}
function paint(force){const r=sec.getBoundingClientRect(),q=Math.max(0,Math.min(1,-r.top/(r.height-innerHeight)));
  /* opens early, holds while the five checks run, closes at the end */
  const t=q<.22?q/.22*.56:q<.86?.56+(q-.22)/.64*.24:.8+(q-.86)/.14*.2,f=Math.round((calm?.62:t)*(FN-1));
  if(f!=cur||force){cur=f;const m=near(f);if(m){cx.clearRect(0,0,1000,800);cx.drawImage(m,0,0,1000,800)}}
  const z=(q-.16)/.68*5,s=Math.floor(z);steps.forEach((l,i)=>{l.classList.toggle('on',i==Math.max(0,Math.min(4,s)));l.classList.toggle('done',z>=i+1);l.style.setProperty('--p',Math.max(0,Math.min(1,z-i)))});
  const on=z>=0&&z<5&&pts;tag.style.opacity=on?1:0;if(on){const [k,n]=SP[s],p=pts[f][k];tag.style.transform=`translate(${ox+p[0]*stageW}px,${oy+p[1]*stageH}px)`;$('span',tag).textContent=n}}
const bar=$('#mbar'),hd=$('.top'),shop=$('#shop');
const onS=()=>{const y=scrollY;hd.classList.toggle('off',y>innerHeight*.75);const s=shop.getBoundingClientRect();bar.classList.toggle('on',y>innerHeight*.8&&(s.bottom<innerHeight*.4));const r=sec.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)paint()};
addEventListener('scroll',onS,{passive:true});

/* footer: the line-up comes back behind the name */
const fl=$('#fline'),fw=$('#fword');
fl.innerHTML=P.map(p=>`<i><img src="img/hero-${p.id}.webp" width="470" height="900" alt="" loading="lazy"></i>`).join('');
const fi=$$('img',fl),FH=[.38,.2,.5,.26,.56,.14,.44,.22,.54,.32],fit=()=>{fw.style.fontSize='100px';const w=fw.getBoundingClientRect().width;fw.style.fontSize=100.9*fl.clientWidth/w+'px'};
const frest=(d,e)=>fi.forEach((m,i)=>gsap.to(m,{y:()=>FH[i]*fl.clientHeight*.45,duration:calm?0:d,delay:calm?0:i*.05,ease:e,overwrite:true}));
fit();document.fonts.ready.then(fit);addEventListener('resize',()=>{fit();frest(0,'none')});
if(!calm)gsap.set(fi,{y:()=>fl.clientHeight});
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){frest(1.3,'elastic.out(1,.7)');o.disconnect()}},{threshold:.35}).observe(fl);
if(!calm&&matchMedia('(hover:hover)').matches){$('#fmark').addEventListener('pointermove',e=>{const r=fl.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*fi.length-.5;fi.forEach((m,i)=>{const k=Math.max(0,1-Math.abs(i-x)/2.2);gsap.to(m,{y:FH[i]*r.height*.45*(1-k),duration:.5,ease:'power3.out',overwrite:true})})});$('#fmark').addEventListener('pointerleave',()=>frest(.9,'elastic.out(1,.7)'))}

/* design notes */
$$('[data-note]').forEach(s=>{const [h,t]=s.dataset.note.split('|'),d=document.createElement('div');d.className='note';d.innerHTML=`<b>${h}</b>${t}`;(s.id=='checked'?$('.stick',s):s).prepend(d)});
const why=$('#why'),notes=v=>{document.body.classList.toggle('notes',v);why.setAttribute('aria-pressed',v);why.textContent=v?'Hide notes':'Why this layout?';lineup();size()};
why.onclick=()=>notes(!document.body.classList.contains('notes'));

week();versus();trade();city();draw();grid();size();onS();
gsap.set('.up .in',{y:line.clientHeight+80});
Promise.race([Promise.all($$('.up img').map(i=>i.decode().catch(()=>{}))),new Promise(r=>setTimeout(r,1800))]).then(()=>lineup(true));
if(new URLSearchParams(location.search).get('notes')=='1')notes(true);
